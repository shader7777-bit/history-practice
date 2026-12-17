/* 遊戲獎勵共用程式：金幣、今日解鎖、練習/遊戲紀錄、防改檢查。
   規則：正確率 <80% 不解鎖 0 金幣；80–89% 10、90–99% 15、100% 25；
   同一單元同一天只發一次金幣；當天任一單元達 80% 以上遊戲區解鎖；
   泡泡龍/方塊 10 金幣、卡丁車 15 金幣，開始遊戲時扣一次。 */
(function () {
  'use strict';
  var KEY = 'reward-v1';
  var SALT = 'practice-reward-2026';
  var GAMES = {
    bubble: { name: '泡泡龍', price: 10, href: 'bubble.html' },
    tetris: { name: '俄羅斯方塊', price: 10, href: 'tetris.html' },
    kart: { name: '卡丁車', price: 15, href: 'kart.html' }
  };

  function hash(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function todayStr(d) {
    d = d || new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function fresh() { return { coins: 0, practice: [], games: [], paid: {} }; }
  var tampered = false;
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      var data = JSON.parse(raw);
      if (!data || typeof data.coins !== 'number' || !Array.isArray(data.practice) ||
          !Array.isArray(data.games) || typeof data.paid !== 'object' || data.paid === null) {
        tampered = true; return fresh();
      }
      var body = JSON.stringify({ coins: data.coins, practice: data.practice, games: data.games, paid: data.paid });
      if (data.checksum !== hash(SALT + body)) { tampered = true; return fresh(); }
      return data;
    } catch (e) { tampered = true; return fresh(); }
  }
  function save(data) {
    var body = JSON.stringify({ coins: data.coins, practice: data.practice, games: data.games, paid: data.paid });
    data.checksum = hash(SALT + body);
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* 儲存失敗不中斷練習 */ }
  }

  function coinsFor(accuracy) {
    if (accuracy >= 100) return 25;
    if (accuracy >= 90) return 15;
    if (accuracy >= 80) return 10;
    return 0;
  }
  function unlockedToday(data, dateStr) {
    var t = dateStr || todayStr();
    return data.practice.some(function (r) { return r.date === t && r.accuracy >= 80; });
  }

  /* 記錄一次練習挑戰。回傳 {accuracy, coins, alreadyPaid, unlocked, balance} */
  function recordPractice(opts) {
    var data = load();
    var now = new Date();
    var date = todayStr(now);
    var accuracy = Math.round(opts.accuracy * 10) / 10;
    var earned = coinsFor(accuracy);
    var payKey = date + '|' + opts.unitId;
    var alreadyPaid = false;
    if (earned > 0) {
      if (data.paid[payKey]) { alreadyPaid = true; earned = 0; }
      else { data.paid[payKey] = true; data.coins += earned; }
    }
    data.practice.push({
      date: date,
      time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      unitId: opts.unitId, unit: opts.unitLabel,
      accuracy: accuracy,
      durationSec: Math.max(0, Math.round(opts.durationSec || 0)),
      coins: earned
    });
    save(data);
    return { accuracy: accuracy, coins: earned, alreadyPaid: alreadyPaid,
             unlocked: unlockedToday(data, date), balance: data.coins };
  }

  function canPlay(gameId) {
    var data = load();
    var g = GAMES[gameId];
    if (!g) return { ok: false, reason: 'unknown' };
    if (!unlockedToday(data)) return { ok: false, reason: 'locked', balance: data.coins, price: g.price };
    if (data.coins < g.price) return { ok: false, reason: 'coins', balance: data.coins, price: g.price };
    return { ok: true, balance: data.coins, price: g.price };
  }
  /* 開始遊戲時扣金幣（扣一次）。回傳 {ok, balance} 或 {ok:false, reason} */
  function spend(gameId) {
    var check = canPlay(gameId);
    if (!check.ok) return check;
    var data = load();
    data.coins -= GAMES[gameId].price;
    save(data);
    return { ok: true, balance: data.coins, price: GAMES[gameId].price };
  }
  function recordGame(gameId, resultText) {
    var data = load();
    var now = new Date();
    data.games.push({
      date: todayStr(now),
      time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      gameId: gameId, game: GAMES[gameId] ? GAMES[gameId].name : gameId,
      result: String(resultText || ''), coins: GAMES[gameId] ? GAMES[gameId].price : 0
    });
    save(data);
  }

  /* ---------- 畫面輔助 ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bannerHTML(result) {
    var acc = result.accuracy;
    var head, body;
    if (acc >= 80) {
      head = '🎉 正確率 ' + acc + '%，達標了！';
      body = result.coins > 0
        ? '得到 ' + result.coins + ' 金幣（餘額 ' + result.balance + '），今天的遊戲區已解鎖！'
        : '今天的遊戲區已解鎖！（這個單元今天已發過金幣，不重複給）';
    } else {
      head = '正確率 ' + acc + '%，還差一點！';
      body = '再挑戰一次，達 80% 就能玩遊戲。先看下面錯題訂正，再挑戰會更好。';
    }
    return '<div id="reward-banner" style="background:' + (acc >= 80 ? '#fff7e0' : '#eef4ff') +
      ';border:2px solid ' + (acc >= 80 ? '#e6a817' : '#7aa2e6') +
      ';border-radius:16px;padding:16px 18px;margin:14px 0;text-align:left">' +
      '<b style="font-size:19px">' + head + '</b><p style="margin:6px 0 10px">' + body + '</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      (acc >= 80
        ? '<a href="index.html#games" style="background:#e6a817;color:#fff;font-weight:800;padding:10px 20px;border-radius:999px;text-decoration:none">🎮 去玩遊戲</a>'
        : '<button id="reward-retry" style="background:#3b6fd4;color:#fff;font-weight:800;padding:10px 20px;border:none;border-radius:999px;cursor:pointer;font-size:16px">再挑戰一次</button>') +
      '<a href="index.html" style="background:#fff;border:1px solid #c8d6ce;color:#105951;font-weight:700;padding:10px 20px;border-radius:999px;text-decoration:none">回練習首頁</a>' +
      '</div></div>';
  }
  /* 在容器最上方插入結算橫幅；retryFn 為再挑戰要執行的函式（可省略） */
  function showBanner(container, result, retryFn) {
    if (!container) return;
    var old = document.getElementById('reward-banner');
    if (old) old.remove();
    var div = document.createElement('div');
    div.innerHTML = bannerHTML(result);
    container.insertBefore(div.firstChild, container.firstChild);
    var btn = document.getElementById('reward-retry');
    if (btn && retryFn) btn.onclick = retryFn;
    else if (btn) btn.style.display = 'none';
    var b = document.getElementById('reward-banner');
    if (b) b.scrollIntoView({ block: 'nearest' });
  }

  /* 遊戲頁守門：未解鎖/金幣不足擋住並提示回首頁練習；
     可玩時顯示確認扣金幣，扣成功才放行。onReady 在放行後呼叫。 */
  function guardGame(gameId, onReady) {
    var g = GAMES[gameId];
    var check = canPlay(gameId);
    var overlay = document.createElement('div');
    overlay.id = 'reward-guard';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(10,16,32,.92);' +
      'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;' +
      'color:#fff;font:17px/1.6 system-ui,"Noto Sans TC",sans-serif;text-align:center;padding:24px';
    var blockKeys = function (e) { e.stopPropagation(); e.preventDefault(); };
    document.addEventListener('keydown', blockKeys, true);
    function release() {
      document.removeEventListener('keydown', blockKeys, true);
      overlay.remove();
      if (onReady) onReady();
    }
    if (!check.ok) {
      var msg = check.reason === 'locked'
        ? '🔒 今天還不能玩<br>先完成一個單元練習，正確率達 80% 以上，遊戲區才會解鎖。'
        : '🪙 金幣不足<br>' + g.name + ' 需要 ' + g.price + ' 金幣，你現在有 ' + check.balance + ' 金幣。去練習賺金幣吧！';
      overlay.innerHTML = '<div style="font-size:22px;font-weight:800">' + msg + '</div>' +
        '<a href="index.html" style="background:#ffd23f;color:#1a1a2e;font-weight:800;padding:14px 34px;border-radius:999px;text-decoration:none;font-size:18px">回練習首頁</a>';
    } else {
      overlay.innerHTML = '<div style="font-size:24px;font-weight:800">🎮 ' + g.name + '</div>' +
        '<div>開始遊戲扣 ' + g.price + ' 金幣（餘額 ' + check.balance + '）<br>每局最長 5 分鐘</div>' +
        '<button id="reward-start" style="background:#ffd23f;color:#1a1a2e;font-weight:800;padding:14px 38px;border:none;border-radius:999px;cursor:pointer;font-size:19px">開始遊戲（扣 ' + g.price + ' 金幣）</button>' +
        '<a href="index.html" style="color:#c7d2fe">先不玩，回首頁</a>';
    }
    document.body.appendChild(overlay);
    var startBtn = document.getElementById('reward-start');
    if (startBtn) startBtn.onclick = function () {
      var r = spend(gameId);
      if (r.ok) release();
      else location.href = 'index.html#games';
    };
    return check;
  }

  function tamperNotice() {
    if (!tampered) return;
    var div = document.createElement('div');
    div.style.cssText = 'background:#fdecea;border:1px solid #e57373;color:#7a1f1f;padding:10px 14px;' +
      'border-radius:12px;margin:12px auto;max-width:720px;font:15px/1.5 system-ui,"Noto Sans TC",sans-serif';
    div.textContent = '⚠️ 金幣紀錄檢查不通過，已歸零重新計算。認真練習就可以再賺回來！';
    document.body.insertBefore(div, document.body.firstChild);
    tampered = false;
    save(load());
  }

  window.Reward = {
    GAMES: GAMES,
    load: load, save: save, todayStr: todayStr, coinsFor: coinsFor,
    unlockedToday: function () { return unlockedToday(load()); },
    balance: function () { return load().coins; },
    recordPractice: recordPractice, canPlay: canPlay, spend: spend,
    recordGame: recordGame, showBanner: showBanner, guardGame: guardGame,
    esc: esc, tamperNotice: tamperNotice,
    _hash: hash, _fresh: fresh
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tamperNotice);
  else tamperNotice();
})();
