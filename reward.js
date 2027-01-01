/* 遊戲獎勵共用程式：金幣、今日解鎖、練習/遊戲紀錄、防改檢查。
   規則（2026-12-17 更正）：必須完成一整個單元全部題目，以全部題目為分母，
   累積首次獨立答對率（猜答/提示不算）達 80% 以上才發金幣並解鎖當日遊戲；
   單一回合達標不發。80–89% 10、90–99% 15、100% 25；同一單元同一天只發一次；
   整單元完成但 <80% 不發，必須整個單元重新挑戰（清除累積從頭作答）達 80% 才補發；
   單元結算後鎖定累積，單回合重做不改變結算，下一次賺金幣也要整單元重挑戰。
   每題保存最新一次首次作答結果，重做回合可更新該題結果。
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
  function fresh() { return { coins: 0, practice: [], games: [], paid: {}, units: {} }; }
  var tampered = false;
  function bodyOf(data) {
    return JSON.stringify({ coins: data.coins, practice: data.practice, games: data.games,
                            paid: data.paid, units: data.units || {} });
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      var data = JSON.parse(raw);
      if (!data || typeof data.coins !== 'number' || !Array.isArray(data.practice) ||
          !Array.isArray(data.games) || typeof data.paid !== 'object' || data.paid === null) {
        tampered = true; return fresh();
      }
      if (data.units === undefined) {
        /* 舊版資料相容：先用舊格式驗 checksum，通過才遷移加 units，金幣/紀錄保留 */
        var oldBody = JSON.stringify({ coins: data.coins, practice: data.practice, games: data.games, paid: data.paid });
        if (data.checksum !== hash(SALT + oldBody)) { tampered = true; return fresh(); }
        data.units = {};
        return data;
      }
      if (typeof data.units !== 'object' || data.units === null || Array.isArray(data.units)) {
        tampered = true; return fresh();
      }
      if (data.checksum !== hash(SALT + bodyOf(data))) { tampered = true; return fresh(); }
      return data;
    } catch (e) { tampered = true; return fresh(); }
  }
  function save(data) {
    if (!data.units) data.units = {};
    data.checksum = hash(SALT + bodyOf(data));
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
    /* 只有整單元結算（type:'unit'）達 80% 才解鎖；舊版紀錄（無 type）相容保留當日解鎖 */
    return data.practice.some(function (r) {
      return r.date === t && r.accuracy >= 80 && (r.type === 'unit' || r.type === undefined);
    });
  }
  function unitStats(unit) {
    var ids = Object.keys(unit.answers || {});
    var correct = ids.filter(function (k) { return unit.answers[k]; }).length;
    return { answered: ids.length, correct: correct, total: unit.total,
             cumulativeAccuracy: ids.length ? Math.round(correct / ids.length * 1000) / 10 : 0,
             finalAccuracy: unit.total ? Math.round(correct / unit.total * 1000) / 10 : 0,
             complete: unit.total > 0 && ids.length >= unit.total };
  }

  /* 記錄一回合的每題首次作答結果，累積到整個單元；全部題目完成才結算發金幣。
     opts: {unitId, unitLabel, roundLabel, total, results:{題號:是否獨立答對}, durationSec}
     回傳 {complete, answered, total, correct, cumulativeAccuracy, finalAccuracy,
           accuracy, coins, alreadyPaid, unlocked, balance, unitLabel, roundLabel} */
  function recordRound(opts) {
    var data = load();
    var now = new Date();
    var date = todayStr(now);
    var unit = data.units[opts.unitId] || { label: opts.unitLabel, total: opts.total, answers: {} };
    if (unit.locked) {
      /* 已結算（達標或未達標）：單回合重做不改變累積，必須整單元重新挑戰 */
      var lst = unitStats(unit);
      data.practice.push({
        type: 'round', date: date,
        time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
        unitId: opts.unitId, unit: opts.unitLabel, round: opts.roundLabel || '',
        answered: lst.answered, total: lst.total, correct: lst.correct,
        cumulativeAccuracy: lst.cumulativeAccuracy, accuracy: lst.finalAccuracy,
        durationSec: Math.max(0, Math.round(opts.durationSec || 0)), coins: 0
      });
      save(data);
      return { complete: true, locked: true, needsRestart: true, answered: lst.answered,
               total: lst.total, correct: lst.correct,
               cumulativeAccuracy: lst.cumulativeAccuracy, finalAccuracy: lst.finalAccuracy,
               accuracy: lst.finalAccuracy, coins: 0, alreadyPaid: false,
               unlocked: unlockedToday(data, date), balance: data.coins,
               unitLabel: opts.unitLabel, roundLabel: opts.roundLabel || '' };
    }
    unit.label = opts.unitLabel;
    if (opts.total > 0) unit.total = opts.total;
    var results = opts.results || {};
    Object.keys(results).forEach(function (k) { unit.answers[k] = !!results[k]; });
    data.units[opts.unitId] = unit;
    var st = unitStats(unit);
    if (st.complete) unit.locked = true;
    var earned = 0, alreadyPaid = false;
    if (st.complete && st.finalAccuracy >= 80) {
      var payKey = date + '|' + opts.unitId;
      if (data.paid[payKey]) alreadyPaid = true;
      else { earned = coinsFor(st.finalAccuracy); data.paid[payKey] = true; data.coins += earned; }
    }
    data.practice.push({
      type: st.complete ? 'unit' : 'round',
      date: date,
      time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      unitId: opts.unitId, unit: opts.unitLabel, round: opts.roundLabel || '',
      answered: st.answered, total: st.total, correct: st.correct,
      cumulativeAccuracy: st.cumulativeAccuracy,
      accuracy: st.complete ? st.finalAccuracy : st.cumulativeAccuracy,
      durationSec: Math.max(0, Math.round(opts.durationSec || 0)),
      coins: earned
    });
    save(data);
    return { complete: st.complete, locked: !!unit.locked, needsRestart: st.complete && st.finalAccuracy < 80,
             answered: st.answered, total: st.total, correct: st.correct,
             cumulativeAccuracy: st.cumulativeAccuracy, finalAccuracy: st.finalAccuracy,
             accuracy: st.complete ? st.finalAccuracy : st.cumulativeAccuracy,
             coins: earned, alreadyPaid: alreadyPaid,
             unlocked: unlockedToday(data, date), balance: data.coins,
             unitLabel: opts.unitLabel, roundLabel: opts.roundLabel || '' };
  }
  /* 舊版介面相容：單回合正確率不再發金幣/解鎖（必須整單元累積），只留紀錄。
     新 adapter 一律用 recordRound。 */
  function recordPractice(opts) {
    var data = load();
    var now = new Date();
    var date = todayStr(now);
    var accuracy = Math.round(opts.accuracy * 10) / 10;
    data.practice.push({
      type: 'round', date: date,
      time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'),
      unitId: opts.unitId, unit: opts.unitLabel, round: '',
      accuracy: accuracy, cumulativeAccuracy: accuracy,
      durationSec: Math.max(0, Math.round(opts.durationSec || 0)), coins: 0
    });
    save(data);
    return { complete: false, accuracy: accuracy, cumulativeAccuracy: accuracy,
             coins: 0, alreadyPaid: false, unlocked: unlockedToday(data, date),
             balance: data.coins, unitLabel: opts.unitLabel, roundLabel: '' };
  }
  /* 整個單元重新挑戰：只清該單元累積，不動金幣、歷史紀錄、其他單元與已領紀錄 */
  function resetUnit(unitId) {
    var data = load();
    delete data.units[unitId];
    save(data);
    return { ok: true, balance: data.coins };
  }
  function unitProgress(unitId) {
    var data = load();
    var unit = data.units[unitId];
    if (!unit) return null;
    var st = unitStats(unit);
    st.label = unit.label;
    return st;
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
    var head, body, ok = false, showRetry = false;
    if (!result.complete) {
      head = '📚 ' + esc(result.unitLabel || '') + '進度：已完成 ' + result.answered + '/' + result.total + ' 題';
      body = '目前累積答對率 ' + result.cumulativeAccuracy + '%。全部回合完成、整個單元累積答對率達 80% 以上，就能賺金幣玩遊戲。繼續下一回吧！';
    } else if (result.finalAccuracy >= 80 && result.locked && !result.unlocked) {
      showRetry = true;
      head = '整個單元累積答對率 ' + result.finalAccuracy + '%（上次結算）';
      body = '今天要再賺金幣，必須整個單元重新挑戰：清除本單元進度、從第一回合重新累積，達 80% 才發金幣。';
    } else if (result.finalAccuracy >= 80) {
      ok = true;
      head = '🎉 整個單元完成！累積答對率 ' + result.finalAccuracy + '%，達標了！';
      body = result.coins > 0
        ? '得到 ' + result.coins + ' 金幣（餘額 ' + result.balance + '），今天的遊戲區已解鎖！'
        : '今天的遊戲區已解鎖！（這個單元今天已發過金幣，不重複給）';
    } else {
      showRetry = true;
      head = '整個單元完成，累積答對率 ' + result.finalAccuracy + '%，還差一點到 80%！';
      body = '沒達到 80% 必須整個單元重新挑戰：清除本單元進度、從第一回合重新作答，全部回合累積達 80% 以上才補發金幣。先看下面錯題訂正，再重新挑戰。';
    }
    return '<div id="reward-banner" style="background:' + (ok ? '#fff7e0' : '#eef4ff') +
      ';border:2px solid ' + (ok ? '#e6a817' : '#7aa2e6') +
      ';border-radius:16px;padding:16px 18px;margin:14px 0;text-align:left">' +
      '<b style="font-size:19px">' + head + '</b><p style="margin:6px 0 10px">' + body + '</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      (ok
        ? '<a href="index.html#games" style="background:#e6a817;color:#fff;font-weight:800;padding:10px 20px;border-radius:999px;text-decoration:none">🎮 去玩遊戲</a>'
        : showRetry
          ? '<button id="reward-retry" style="background:#3b6fd4;color:#fff;font-weight:800;padding:10px 20px;border:none;border-radius:999px;cursor:pointer;font-size:16px">整個單元重新挑戰</button>'
          : '') +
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
        ? '🔒 今天還不能玩<br>先完成一整個單元的全部回合，累積答對率達 80% 以上，遊戲區才會解鎖。'
        : '🪙 金幣不足<br>' + g.name + ' 需要 ' + g.price + ' 金幣，你現在有 ' + check.balance + ' 金幣。去練習賺金幣吧！';
      overlay.innerHTML = '<div style="font-size:22px;font-weight:800">' + msg + '</div>' +
        '<a href="index.html" style="background:#ffd23f;color:#1a1a2e;font-weight:800;padding:14px 34px;border-radius:999px;text-decoration:none;font-size:18px">回練習首頁</a>';
    } else {
      overlay.innerHTML = '<div style="font-size:24px;font-weight:800">🎮 ' + g.name + '</div>' +
        '<div>開始遊戲扣 ' + g.price + ' 金幣（餘額 ' + check.balance + '）<br>每局最長 7 分鐘</div>' +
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


  /* ---------- 全站手動備份／還原 ----------
     只收集本站已知 key（精確清單＋本站命名規則），避免同網域其他專案資料混入。 */
  var BACKUP_EXACT_KEYS = {
    'hist-recall-v1-5': 1, 'hist-recall-v1-6': 1,
    'civics7-unit5-quick-quiz-v1': 1, 'civics7-unit6-quick-quiz-v1': 1,
    'geo7.tw.weather.chapter5.round36.v1': 1,
    'geo7.tw.hydro.chapter6.round36.v1': 1,
    'bio51.tw.30.v1': 1, 'bio51.recall.12.v1': 1,
    'bio52.tw.30.v1': 1, 'bio52.recall.12.v1': 1,
    'bio53.tw.30.v1': 1, 'bio53.recall.12.v1': 1,
    'bio61.tw.18.v1': 1, 'bio61.recall.18.v1': 1,
    'bio62.tw.18.v1': 1, 'bio62.recall.18.v1': 1,
    'bio63.tw.18.v1': 1, 'bio63.recall.18.v1': 1,
    'bio64.tw.12.v1': 1, 'bio64.recall.12.v1': 1,
    'reward-v1': 1, 'paperProgressV1': 1,
    'bubbleHigh': 1, 'tetrisHigh': 1, 'kartBest': 1, 'kartBestByTrack': 1,
    'kartHeroAnimal': 1, 'gameCharColor': 1,
    'raceCoins': 1, 'raceOwned': 1, 'raceSel': 1
  };
  var BACKUP_KEY_PATTERNS = [
    /^hist-recall-v1-\d+$/,
    /^civics7-unit\d+-quick-quiz-v1$/,
    /^geo7\.tw\.[A-Za-z0-9_.-]+\.v1$/,
    /^bio\d+\.(?:tw|recall)\.\d+\.v1$/
  ];
  var BACKUP_PLAIN_KEYS = {
    'bubbleHigh': 1, 'tetrisHigh': 1, 'kartHeroAnimal': 1,
    'gameCharColor': 1, 'raceCoins': 1, 'raceSel': 1
  };

  function isBackupKey(key) {
    if (typeof key !== 'string') return false;
    if (BACKUP_EXACT_KEYS[key]) return true;
    return BACKUP_KEY_PATTERNS.some(function (re) { return re.test(key); });
  }
  function collectBackupData(storage) {
    storage = storage || localStorage;
    var data = {};
    for (var i = 0; i < storage.length; i++) {
      var key = storage.key(i);
      if (key && isBackupKey(key)) data[key] = storage.getItem(key);
    }
    return data;
  }
  function canonicalBackupData(data) {
    var out = {};
    Object.keys(data).sort().forEach(function (k) { out[k] = data[k]; });
    return out;
  }
  function backupDataHash(data) {
    return hash(SALT + '-backup-' + JSON.stringify(canonicalBackupData(data)));
  }
  function createBackup(now) {
    var data = canonicalBackupData(collectBackupData());
    return {
      format: 'history-practice-backup',
      version: 1,
      exportedAt: (now || new Date()).toISOString(),
      data: data,
      checksum: backupDataHash(data)
    };
  }
  function validateRewardRaw(raw) {
    try {
      var data = JSON.parse(raw);
      if (!data || typeof data.coins !== 'number' || !Array.isArray(data.practice) ||
          !Array.isArray(data.games) || typeof data.paid !== 'object' || data.paid === null ||
          Array.isArray(data.paid)) return false;
      if (data.units === undefined) {
        var oldBody = JSON.stringify({ coins: data.coins, practice: data.practice,
                                       games: data.games, paid: data.paid });
        return data.checksum === hash(SALT + oldBody);
      }
      if (typeof data.units !== 'object' || data.units === null || Array.isArray(data.units)) return false;
      return data.checksum === hash(SALT + bodyOf(data));
    } catch (e) { return false; }
  }
  function validateBackup(obj) {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      return { ok: false, error: '備份檔格式不正確。' };
    }
    if (obj.format !== 'history-practice-backup' || obj.version !== 1 ||
        !obj.data || typeof obj.data !== 'object' || Array.isArray(obj.data) ||
        typeof obj.checksum !== 'string') {
      return { ok: false, error: '這不是本站的備份檔，或版本不支援。' };
    }
    var keys = Object.keys(obj.data);
    if (keys.length > 200) return { ok: false, error: '備份檔內容異常（項目過多）。' };
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i], value = obj.data[key];
      if (!isBackupKey(key)) return { ok: false, error: '備份檔含有不屬於本站的資料，已擋下。' };
      if (typeof value !== 'string' || value.length > 5000000) {
        return { ok: false, error: '備份檔內容異常，已擋下。' };
      }
      if (!BACKUP_PLAIN_KEYS[key]) {
        try { JSON.parse(value); }
        catch (e) { return { ok: false, error: '備份檔中「' + key + '」資料損壞，已擋下。' }; }
      }
    }
    if (obj.checksum !== backupDataHash(obj.data)) {
      return { ok: false, error: '備份檔檢查碼不通過，檔案可能損壞或被改過，已擋下。' };
    }
    if (obj.data[KEY] !== undefined && !validateRewardRaw(obj.data[KEY])) {
      return { ok: false, error: '備份檔的金幣／紀錄檢查不通過，已擋下。' };
    }
    return { ok: true, data: canonicalBackupData(obj.data), exportedAt: obj.exportedAt || '' };
  }
  function restoreBackup(obj, storage) {
    storage = storage || localStorage;
    var checked = validateBackup(obj);
    if (!checked.ok) return checked;
    var before = collectBackupData(storage);
    try {
      Object.keys(before).forEach(function (k) { storage.removeItem(k); });
      Object.keys(checked.data).forEach(function (k) { storage.setItem(k, checked.data[k]); });
    } catch (e) {
      try {
        Object.keys(collectBackupData(storage)).forEach(function (k) { storage.removeItem(k); });
        Object.keys(before).forEach(function (k) { storage.setItem(k, before[k]); });
      } catch (rollbackError) { /* 盡力回復；原錯誤仍回報 */ }
      return { ok: false, error: '還原寫入失敗，已回復原有資料。' };
    }
    return { ok: true, count: Object.keys(checked.data).length, exportedAt: checked.exportedAt };
  }

  window.Reward = {
    GAMES: GAMES,
    load: load, save: save, todayStr: todayStr, coinsFor: coinsFor,
    unlockedToday: function () { return unlockedToday(load()); },
    balance: function () { return load().coins; },
    recordPractice: recordPractice, recordRound: recordRound, unitProgress: unitProgress, resetUnit: resetUnit,
    canPlay: canPlay, spend: spend,
    recordGame: recordGame, showBanner: showBanner, guardGame: guardGame,
    esc: esc, tamperNotice: tamperNotice,
    backup: {
      isBackupKey: isBackupKey, collect: collectBackupData, create: createBackup,
      validate: validateBackup, restore: restoreBackup
    },
    _hash: hash, _fresh: fresh
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tamperNotice);
  else tamperNotice();
})();
