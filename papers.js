
/* ============================================================
   考卷進度：資料陣列在最上方，每日更新只要換 PAPERS 這段。
   id 是穩定英文 id（勾選 key，換版檔案也保留勾選，不要改 id）。
   欄位：id / subject / short（簡稱）/ name（完整檔名）/ date（生成或更新日）
         url（學生卷 Drive 連結）/ answerUrl、answerName（有分開答案檔才有）
   ============================================================ */
var PAPERS = [
  {
    "id": "chinese-7",
    "subject": "國文",
    "short": "國文7",
    "name": "七上國文第7課_學生卷 (1).pdf",
    "date": "2026-12-27",
    "url": "https://drive.google.com/file/d/1hhR9xyluqZtBXeSgKTM5csMM5S0MLct5/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1TxG4q1BFTNyPm1lXVqs2DoCenng6p7vq/view?usp=drivesdk",
    "answerName": "七上國文第7課_答案詳解.pdf"
  },
  {
    "id": "chinese-8",
    "subject": "國文",
    "short": "國文8",
    "name": "七上國文第8課_折衷42題_學生卷.pdf",
    "date": "2026-12-24",
    "url": "https://drive.google.com/file/d/1sanMoXbUd1KtgC660ssEYeZkChfV5sw7/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1Pi4ayh1A9mmbDx9RiHWdOrdubhXQrOec/view?usp=drivesdk",
    "answerName": "七上國文第8課_折衷42題_答案詳解.pdf"
  },
  {
    "id": "chinese-9",
    "subject": "國文",
    "short": "國文9",
    "name": "七上國文第9課_折衷42題_學生卷.pdf",
    "date": "2026-12-31",
    "url": "https://drive.google.com/file/d/1eVFszM3147mjSmLWoOMNzwL3pFsqOU3_/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1EAW8IKXsi9x8RQl3ExJptJ3ijPA2YSlt/view?usp=drivesdk",
    "answerName": "七上國文第9課_折衷42題_答案詳解.pdf"
  },
  {
    "id": "chinese-10",
    "subject": "國文",
    "short": "國文10",
    "name": "七上國文第10課_折衷42題_學生卷.pdf",
    "date": "2026-12-31",
    "url": "https://drive.google.com/file/d/1E6ocJYlwHALIQUYcA7SxAI0kVJPacsz7/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1PjrRUicm1Rq0fqnnsq34GJErhboVSaS5/view?usp=drivesdk",
    "answerName": "七上國文第10課_折衷42題_答案詳解.pdf"
  },
  {
    "id": "english-grammar",
    "subject": "英文",
    "short": "英文文法",
    "name": "第三次段考_康軒七上_L5_L6_C類文法選擇題_兩回24題_附答案解析.pdf",
    "date": "2026-12-31",
    "url": "https://drive.google.com/file/d/1ExlIFxyTXF6CMG-lO9sueF7gZMKufI2Y/view?usp=drivesdk"
  },
  {
    "id": "english-l5-core",
    "subject": "英文",
    "short": "英文L5核心",
    "name": "康軒七上_L5_每日核心練習卷_兩回合_附答案解析.pdf",
    "date": "2026-12-27",
    "url": "https://drive.google.com/file/d/1HM_GVbAEApO9MyasmiAbfnVfJeGgMraS/view?usp=drivesdk"
  },
  {
    "id": "english-diag-a",
    "subject": "英文",
    "short": "英文診斷A",
    "name": "L5_L6_早自修文法診斷_A_學校原題小改.pdf",
    "date": "2026-12-11",
    "url": "https://drive.google.com/file/d/1XiU8_gw5OV-M8lek-FRB9BFwmepmQ8Wn/view?usp=drivesdk"
  },
  {
    "id": "english-diag-b",
    "subject": "英文",
    "short": "英文診斷B",
    "name": "L5_L6_早自修文法診斷_B_新情境變式.pdf",
    "date": "2026-12-11",
    "url": "https://drive.google.com/file/d/1kB5udgvUWvsIJy3rq4Uvxyfkq0RwZy7w/view?usp=drivesdk"
  },
  {
    "id": "english-wrong",
    "subject": "英文",
    "short": "英文錯題",
    "name": "20261217_允祈_三段英文_錯題紀錄彙整_含A卷.docx",
    "date": "2026-12-17",
    "url": "https://docs.google.com/document/d/19vOo8R5QqeUKxiIS8dDT148_zy16Xf1I/edit?usp=drivesdk&ouid=106375694947599432143&rtpof=true&sd=true"
  },
  {
    "id": "math-star",
    "subject": "數學",
    "short": "數學星號",
    "name": "20261227_允祈_三段數學_一元一次方程式應用題_星號題彙整.docx",
    "date": "2026-12-30",
    "url": "https://docs.google.com/document/d/1xITvLH4p0Zo2lKd8W2pUFIeoxmxkyElB/edit?usp=drivesdk&ouid=106375694947599432143&rtpof=true&sd=true"
  },
  {
    "id": "math-self",
    "subject": "數學",
    "short": "數學自修",
    "name": "20261226_允祈_三段數學_自修_v3.docx",
    "date": "2026-12-26",
    "url": "https://docs.google.com/document/d/1sAbq7z23uQ_Pdv78o9QKictR90IzQwUJ/edit?usp=drivesdk&ouid=106375694947599432143&rtpof=true&sd=true"
  },
  {
    "id": "math-morning",
    "subject": "數學",
    "short": "數學早自修",
    "name": "國一數學_一元一次方程式_兩日早自修練習卷附詳解.pdf",
    "date": "2026-12-23",
    "url": "https://drive.google.com/file/d/1QUWmGAuh8aZ_uVTYtWBCcoumOTm85dqe/view?usp=drivesdk"
  },
  {
    "id": "math-mixed",
    "subject": "數學",
    "short": "數學混合",
    "name": "國一數學_三段自修_第二週三日混合練習_附詳解.pdf",
    "date": "2026-12-13",
    "url": "https://drive.google.com/file/d/1aLUb-XvRkXD75xg0yP40oR2vty_yLDD1/view?usp=drivesdk"
  },
  {
    "id": "bio-6-1",
    "subject": "生物",
    "short": "生物6-1記憶",
    "name": "七上生物_6-1_核心觀念與記憶測驗_附詳解.pdf",
    "date": "2026-12-21",
    "url": "https://drive.google.com/file/d/1Bj8IV5KJscG4BVix-J22eSyRo-qabiPc/view?usp=drivesdk"
  },
  {
    "id": "bio-6-2",
    "subject": "生物",
    "short": "生物6-2記憶",
    "name": "七上生物_6-2_核心觀念與記憶測驗_附詳解.pdf",
    "date": "2026-12-27",
    "url": "https://drive.google.com/file/d/1vXBzWvYLHjt7DOZRcIcU_MzS8v9bUjZS/view?usp=drivesdk"
  },
  {
    "id": "bio-6-3",
    "subject": "生物",
    "short": "生物6-3記憶",
    "name": "七上生物_6-3_核心觀念與記憶測驗_附詳解.pdf",
    "date": "2026-12-29",
    "url": "https://drive.google.com/file/d/1wMVA1GFCOPauJ1gYy9Jucw1LDz37yFcl/view?usp=drivesdk"
  },
  {
    "id": "bio-6-4",
    "subject": "生物",
    "short": "生物6-4記憶",
    "name": "七上生物_6-4_核心觀念與記憶測驗_附詳解.pdf",
    "date": "2026-12-29",
    "url": "https://drive.google.com/file/d/1LXlkiS8j8HEt-CU9s2aYntiEN5hMxAEH/view?usp=drivesdk"
  },
  {
    "id": "history-5-review",
    "subject": "歷史",
    "short": "歷史5複習",
    "name": "七上歷史第五單元_20題考前複習卷_學生卷.pdf",
    "date": "2026-12-30",
    "url": "https://drive.google.com/file/d/1Il9Uz5Brh2d9N533BQFvCSGvxzIRzND3/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1P5bzU8McOqsHPWVcrjNWg5PAeglQ8AsA/view?usp=drivesdk",
    "answerName": "七上歷史第五單元_20題考前複習卷_答案與詳解.pdf"
  },
  {
    "id": "history-5-paper",
    "subject": "歷史",
    "short": "歷史5卷",
    "name": "七上歷史第五單元_33題學生卷.pdf",
    "date": "2026-12-20",
    "url": "https://drive.google.com/file/d/1yDbbr_fEzJt4b-N-SwAfNirq5dpIDPe5/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1sQsC0FCXorfykpy-V0iAeQmXr6uqR-_c/view?usp=drivesdk",
    "answerName": "七上歷史第五單元_答案與詳解.pdf"
  },
  {
    "id": "history-6-paper",
    "subject": "歷史",
    "short": "歷史6卷",
    "name": "七上歷史第六單元_30題學生卷_追加5題.pdf",
    "date": "2027-01-01",
    "url": "https://drive.google.com/file/d/1nNyI67NAf9c4H2m6sovNvGf7CCHwHPKb/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1rMEEGW-Uk0lNpnyQo6LsCxkBBZ1j3Y3P/view?usp=drivesdk",
    "answerName": "七上歷史第六單元_30題答案詳解_追加5題.pdf"
  },
  {
    "id": "history-5-recall",
    "subject": "歷史",
    "short": "歷史5回想",
    "name": "歷史_第五單元_核心觀念與主動回想_附詳解.pdf",
    "date": "2026-12-12",
    "url": "https://drive.google.com/file/d/1ATSt6edqZ7HBQSKSlO4WnvdqPahDpYJa/view?usp=drivesdk"
  },
  {
    "id": "history-6-recall",
    "subject": "歷史",
    "short": "歷史6回想",
    "name": "歷史_第六單元_核心觀念與主動回想_附詳解.pdf",
    "date": "2026-12-12",
    "url": "https://drive.google.com/file/d/1Mdbvdgu6uEP86_9bjF0CNNBMGAYV_4ms/view?usp=drivesdk"
  },
  {
    "id": "history-wrong",
    "subject": "歷史",
    "short": "歷史錯題",
    "name": "20270101_允祈_七上歷史_三段錯題追蹤_16題.docx",
    "date": "2027-01-01",
    "url": "https://docs.google.com/document/d/1p-3uChiNQLrPMztmBWq8GWTr40aR9GRQ/edit?usp=drivesdk&ouid=106375694947599432143&rtpof=true&sd=true"
  },
  {
    "id": "geo-l5-review",
    "subject": "地理",
    "short": "地理L5複習",
    "name": "七上地理_L5_段考前素養複習20題_附答案詳解.pdf",
    "date": "2026-12-30",
    "url": "https://drive.google.com/file/d/1rCKAjN_eiSMhLgbIWOwTkN_9zV3CNxi2/view?usp=drivesdk"
  },
  {
    "id": "geo-l5-wrong",
    "subject": "地理",
    "short": "地理L5錯題",
    "name": "七上地理_L5_錯題強化再練習_20題_識圖素養版.pdf",
    "date": "2026-12-25",
    "url": "https://drive.google.com/file/d/1BWCsN_jJt1a0ed-TpjlFiFgR4XzDQ9GY/view?usp=drivesdk"
  },
  {
    "id": "geo-l5-core",
    "subject": "地理",
    "short": "地理L5核心",
    "name": "七上地理_L5_核心40題_兩回合_附答案詳解.pdf",
    "date": "2026-12-25",
    "url": "https://drive.google.com/file/d/1--Z2GvmssrtrmhqT-X_mK_JZ-A89D_1I/view?usp=drivesdk"
  },
  {
    "id": "geo-l6-paper",
    "subject": "地理",
    "short": "地理L6卷",
    "name": "七上地理_L6_35題單回合核心補強卷_附答案詳解.pdf",
    "date": "2026-12-24",
    "url": "https://drive.google.com/file/d/1S2IWOPqf2AbD_4sSTvyhLXVRGHIu9kOz/view?usp=drivesdk"
  },
  {
    "id": "geo-5-recall",
    "subject": "地理",
    "short": "地理5回想",
    "name": "七上地理_第五單元_核心觀念與主動回想_附詳解.pdf",
    "date": "2026-12-17",
    "url": "https://drive.google.com/file/d/1v5KQje1HTSyoo1Wv00Z_PGiuXxzY526X/view?usp=drivesdk"
  },
  {
    "id": "geo-6-recall",
    "subject": "地理",
    "short": "地理6回想",
    "name": "七上地理_第六單元_核心觀念與主動回想_附詳解.pdf",
    "date": "2026-12-17",
    "url": "https://drive.google.com/file/d/1GkbElQ5DA3zGQlpyasHLNUF3BIcrm0eP/view?usp=drivesdk"
  },
  {
    "id": "geo-wrong",
    "subject": "地理",
    "short": "地理錯題",
    "name": "20261225_國一地理第3至5章_錯題彙整_新增第5章9題錯題.docx",
    "date": "2026-12-25",
    "url": "https://docs.google.com/document/d/109HETRhcPG4Q3nisHZJae9WctImND0Pe/edit?usp=drivesdk&ouid=106375694947599432143&rtpof=true&sd=true"
  },
  {
    "id": "civics-5-review",
    "subject": "公民",
    "short": "公民5複習",
    "name": "七上公民第五單元_20題考前複習卷_學生卷.pdf",
    "date": "2026-12-31",
    "url": "https://drive.google.com/file/d/1qLZO9JtxwA1xeShD5NoETFQSAbX7jQ5K/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1lFTib_rgs8ez17QyAIp0Dj3AcknCNgl5/view?usp=drivesdk",
    "answerName": "七上公民第五單元_20題考前複習卷_答案與詳解.pdf"
  },
  {
    "id": "civics-6-review",
    "subject": "公民",
    "short": "公民6複習",
    "name": "七上公民第六單元_20題考前複習卷_學生卷.pdf",
    "date": "2026-12-31",
    "url": "https://drive.google.com/file/d/1pAdkt4P6fw-F-rCDIjO2BR8aG72bNFEz/view?usp=drivesdk",
    "answerUrl": "https://drive.google.com/file/d/1jpHurVpRJMRvEsxhOw9jQIy-6reiSwwG/view?usp=drivesdk",
    "answerName": "七上公民第六單元_20題考前複習卷_答案與詳解.pdf"
  },
  {
    "id": "civics-5-recall",
    "subject": "公民",
    "short": "公民5回想",
    "name": "七上公民_第五單元_核心觀念與主動回想_課內精簡版.pdf",
    "date": "2026-12-15",
    "url": "https://drive.google.com/file/d/1aL4hM7IPWuDUWgWoWPt84n32TQXyVT9u/view?usp=drivesdk"
  },
  {
    "id": "civics-6-recall",
    "subject": "公民",
    "short": "公民6回想",
    "name": "七上公民_第六單元_核心觀念與主動回想_課內精簡版.pdf",
    "date": "2026-12-15",
    "url": "https://drive.google.com/file/d/15a0pl7luJuESSThs1dm1WAsBM8aE_cbv/view?usp=drivesdk"
  },
  {
    "id": "civics-wrong",
    "subject": "公民",
    "short": "公民錯題",
    "name": "20270101_允祈_七上公民_第3、5、6單元錯題彙整_18題.docx",
    "date": "2027-01-01",
    "url": "https://docs.google.com/document/d/1WaaGShEIcpsB7LGzzfwq02e9XBMFaXu8/edit?usp=drivesdk&ouid=106375694947599432143&rtpof=true&sd=true"
  }
];

(function () {
  'use strict';
  var SUBJECTS = ['國文', '英文', '數學', '生物', '歷史', '地理', '公民'];
  var STATE_KEY = 'paperProgressV1';
  var CODE_KEY = 'paperSyncCode';
  var PREF_KEY = 'paperViewPrefs';
  // Firebase 公開 web config（同全民英檢專案）；同步碼不在檔案裡，
  // 來自 URL fragment #sync=<code> 後存 localStorage。
  var SYNC_CONFIG = { projectId: 'gept-practice', apiKey: 'AIzaSyAwSru2RdnZOzFY7KkAt7WCGnnwP91zrK8' };

  var root = document.getElementById('papers-section');
  if (!root) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  // ---------- state ----------
  function loadState() {
    try {
      var p = JSON.parse(lsGet(STATE_KEY) || 'null');
      if (p && p.papers && typeof p.papers === 'object') return { version: 1, papers: p.papers };
    } catch (e) { /* corrupted: start fresh */ }
    return { version: 1, papers: {} };
  }
  var state = loadState();
  function saveState() { lsSet(STATE_KEY, JSON.stringify(state)); }
  function entry(id) { return state.papers[id] || { printed: false, done: false, updatedAt: 0 }; }

  // pure merge: per paper, latest updatedAt wins (cloud wins ties)
  function mergePapers(local, cloud) {
    var merged = {}, keys = {};
    Object.keys(local || {}).forEach(function (k) { keys[k] = true; });
    Object.keys(cloud || {}).forEach(function (k) { keys[k] = true; });
    Object.keys(keys).forEach(function (k) {
      var l = (local || {})[k], c = (cloud || {})[k];
      if (l && c) merged[k] = ((c.updatedAt || 0) >= (l.updatedAt || 0)) ? c : l;
      else merged[k] = l || c;
    });
    return merged;
  }

  // ---------- prefs ----------
  var prefs = { subject: '全部', sort: 'subject' };
  try {
    var pp = JSON.parse(lsGet(PREF_KEY) || 'null');
    if (pp) {
      if (pp.subject === '全部' || SUBJECTS.indexOf(pp.subject) >= 0) prefs.subject = pp.subject;
      if (pp.sort === 'subject' || pp.sort === 'time') prefs.sort = pp.sort;
    }
  } catch (e) { /* ignore */ }
  function savePrefs() { lsSet(PREF_KEY, JSON.stringify(prefs)); }

  // ---------- sync ----------
  var syncStatus = '';
  var debounce = null, pendingPush = false, uploading = false;
  function getCode() {
    var m = /[#&]sync=([^&]+)/.exec(window.location.hash || '');
    if (m) { var code = decodeURIComponent(m[1]); lsSet(CODE_KEY, code); return code; }
    return lsGet(CODE_KEY) || '';
  }
  function syncEnabled() { return !!(SYNC_CONFIG.projectId && SYNC_CONFIG.apiKey && getCode()); }
  function setStatus(t) {
    syncStatus = t;
    var el = document.getElementById('papers-sync-status');
    if (el) el.textContent = t;
  }
  function idleStatus() {
    if (!getCode()) setStatus('尚未設定同步碼（僅本機紀錄）');
    else setStatus('已同步');
  }
  function docUrl() {
    return 'https://firestore.googleapis.com/v1/projects/' +
      encodeURIComponent(SYNC_CONFIG.projectId) +
      '/databases/(default)/documents/syncStates/' +
      encodeURIComponent(getCode()) + '?key=' + encodeURIComponent(SYNC_CONFIG.apiKey);
  }
  function upload() {
    if (!syncEnabled()) { idleStatus(); return Promise.resolve(false); }
    var stateJson = JSON.stringify(state);
    if (stateJson.length > 900 * 1024) { setStatus('紀錄太大，無法同步'); return Promise.resolve(false); }
    var body = { fields: {
      version: { integerValue: '1' },
      updatedAt: { integerValue: String(Date.now()) },
      stateJson: { stringValue: stateJson }
    } };
    uploading = true; pendingPush = false; setStatus('同步中…');
    return fetch(docUrl() + '&updateMask.fieldPaths=version&updateMask.fieldPaths=updatedAt&updateMask.fieldPaths=stateJson', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body), keepalive: true
    }).then(function (res) {
      uploading = false;
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setStatus('已同步');
      if (pendingPush) schedulePush();
      return true;
    }).catch(function () {
      uploading = false; pendingPush = true;
      setStatus('離線，稍後自動同步');
      return false;
    });
  }
  function schedulePush() {
    if (!syncEnabled()) { idleStatus(); return; }
    pendingPush = true;
    if (debounce) clearTimeout(debounce);
    debounce = setTimeout(function () { if (pendingPush && !uploading) upload(); }, 1200);
  }
  function pull() {
    if (!syncEnabled()) { idleStatus(); return Promise.resolve(false); }
    setStatus('同步中…');
    return fetch(docUrl()).then(function (res) {
      if (res.status === 404) return upload();
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json().then(function (doc) {
        var cloud = {};
        var sj = doc && doc.fields && doc.fields.stateJson && doc.fields.stateJson.stringValue;
        if (sj) {
          try { var parsed = JSON.parse(sj); if (parsed && parsed.papers) cloud = parsed.papers; }
          catch (e) { /* malformed cloud state: treat as empty */ }
        }
        var merged = mergePapers(state.papers, cloud);
        var changed = JSON.stringify(merged) !== JSON.stringify(state.papers);
        state = { version: 1, papers: merged };
        saveState();
        setStatus('已同步');
        if (changed) render();
        if (JSON.stringify(merged) !== JSON.stringify(cloud)) return upload();
        return true;
      });
    }).catch(function () { setStatus('離線，稍後自動同步'); return false; });
  }
  window.addEventListener('online', function () { if (pendingPush) upload(); });

  // ---------- render ----------
  var style = document.createElement('style');
  style.textContent =
    '.papers{background:#fff;border:2px solid #b7d3c4;border-radius:16px;padding:16px;margin:14px 0}' +
    '.papers h2{margin:0 0 2px}' +
    '.papers .papers-summary{color:#526862;margin:2px 0 10px}' +
    '.papers .papers-bar{position:sticky;top:0;background:#fff;padding:8px 0;z-index:5;border-bottom:1px solid #e4ebe6}' +
    '.papers .chips{display:flex;flex-wrap:wrap;gap:6px}' +
    '.papers .chip{border:1px solid #9db9a8;background:#f3f4ee;color:#193b39;border-radius:999px;padding:6px 12px;font:700 14px system-ui,"Noto Sans TC",sans-serif;cursor:pointer}' +
    '.papers .chip.on{background:#105951;color:#fff;border-color:#105951}' +
    '.papers .chip.zero{opacity:.45}' +
    '.papers .sortrow{margin-top:8px;color:#526862;font-size:14px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}' +
    '.papers h3{font-size:16px;margin:16px 0 4px;color:#105951}' +
    '.papers .row{display:flex;gap:10px;align-items:flex-start;padding:9px 2px;border-bottom:1px solid #e4ebe6}' +
    '.papers .row:last-child{border-bottom:none}' +
    '.papers .checks{display:flex;gap:8px;flex:none;padding-top:2px}' +
    '.papers .checks label{font-size:14px;white-space:nowrap;cursor:pointer}' +
    '.papers .checks input{width:18px;height:18px;vertical-align:-3px}' +
    '.papers .name{flex:1;min-width:0;word-break:break-all}' +
    '.papers .name a{color:#193b39;text-decoration:none}' +
    '.papers .name a:hover{text-decoration:underline}' +
    '.papers .full{color:#7a8a84;font-size:13px}' +
    '.papers .date{color:#7a8a84;font-size:13px;white-space:nowrap}' +
    '.papers .ans{font-size:13px;color:#2456a6 !important;white-space:nowrap}' +
    '.papers details{margin-top:14px;border-top:1px solid #e4ebe6;padding-top:10px}' +
    '.papers summary{cursor:pointer;font-weight:700;color:#526862}' +
    '.papers .done-name{color:#7a8a84}' +
    '.papers .sync{color:#7a8a84;font-size:13px;margin-top:10px}' +
    '.papers .empty2{color:#526862;padding:14px 2px}';
  document.head.appendChild(style);

  function visible(p) { return prefs.subject === '全部' || p.subject === prefs.subject; }
  function counts() {
    var toPrint = 0, toTest = 0, per = {};
    SUBJECTS.forEach(function (s) { per[s] = 0; });
    PAPERS.forEach(function (p) {
      var e = entry(p.id);
      if (e.done) return;
      per[p.subject]++;
      if (!e.printed) toPrint++; else toTest++;
    });
    return { toPrint: toPrint, toTest: toTest, per: per };
  }
  function rowHtml(p) {
    var e = entry(p.id);
    return '<div class="row" data-paper="' + esc(p.id) + '">' +
      '<div class="checks">' +
      '<label><input type="checkbox" data-act="printed"' + (e.printed ? ' checked' : '') + '>已印</label>' +
      '<label><input type="checkbox" data-act="done"' + (e.done ? ' checked' : '') + '>完成</label>' +
      '</div>' +
      '<div class="name' + (e.done ? ' done-name' : '') + '">' +
      '<a href="' + esc(p.url) + '" target="_blank" rel="noopener"><b>' + esc(p.short) + '</b>' +
      ' <span class="full">- ' + esc(p.name) + '</span></a>' +
      (p.answerUrl ? ' <a class="ans" href="' + esc(p.answerUrl) + '" target="_blank" rel="noopener">答案</a>' : '') +
      '</div>' +
      '<div class="date">' + esc(p.date) + '</div></div>';
  }
  function render() {
    var c = counts();
    var pending = PAPERS.filter(function (p) { return visible(p) && !entry(p.id).done; });
    var done = PAPERS.filter(function (p) { return visible(p) && entry(p.id).done; });
    var chips = ['全部'].concat(SUBJECTS).map(function (s) {
      var n = s === '全部' ? c.toPrint + c.toTest : c.per[s];
      return '<button type="button" class="chip' + (prefs.subject === s ? ' on' : '') +
        (n === 0 ? ' zero' : '') + '" data-subject="' + esc(s) + '">' + esc(s) + ' ' + n + '</button>';
    }).join('');
    var list = '';
    if (!pending.length) {
      list = '<div class="empty2">這個範圍的卷都完成了 🎉</div>';
    } else if (prefs.sort === 'time') {
      list = pending.slice().sort(function (a, b) {
        if (a.date !== b.date) return a.date < b.date ? 1 : -1;
        return SUBJECTS.indexOf(a.subject) - SUBJECTS.indexOf(b.subject);
      }).map(rowHtml).join('');
    } else {
      SUBJECTS.forEach(function (s) {
        var items = pending.filter(function (p) { return p.subject === s; });
        if (!items.length) return;
        list += '<h3>' + esc(s) + '</h3>' + items.map(rowHtml).join('');
      });
    }
    root.innerHTML =
      '<div class="papers">' +
      '<h2>考卷進度</h2>' +
      '<p class="papers-summary">待印 <b>' + c.toPrint + '</b> 份・待測 <b>' + c.toTest + '</b> 份</p>' +
      '<div class="papers-bar"><div class="chips">' + chips + '</div>' +
      '<div class="sortrow">排序：' +
      '<button type="button" class="chip' + (prefs.sort === 'subject' ? ' on' : '') + '" data-sort="subject">科目單元</button>' +
      '<button type="button" class="chip' + (prefs.sort === 'time' ? ' on' : '') + '" data-sort="time">生成時間</button>' +
      '</div></div>' +
      list +
      '<details id="papers-done"><summary>▶ 已完成（' + done.length + ' 份）</summary>' +
      (done.length ? done.map(rowHtml).join('') : '<div class="empty2">還沒有完成的卷。</div>') +
      '</details>' +
      '<div class="sync" id="papers-sync-status">' + esc(syncStatus) + '</div>' +
      '</div>';
  }

  root.addEventListener('click', function (ev) {
    var t = ev.target;
    if (t.dataset && t.dataset.subject) { prefs.subject = t.dataset.subject; savePrefs(); render(); }
    else if (t.dataset && t.dataset.sort) { prefs.sort = t.dataset.sort; savePrefs(); render(); }
  });
  root.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t.dataset || !t.dataset.act) return;
    var row = t.closest ? t.closest('[data-paper]') : null;
    if (!row) return;
    var id = row.getAttribute('data-paper');
    var e = entry(id);
    e[t.dataset.act] = !!t.checked;
    e.updatedAt = Date.now();
    state.papers[id] = e;
    saveState();
    var wasOpen = document.getElementById('papers-done');
    var open = wasOpen && wasOpen.open;
    render();
    if (open) { var d = document.getElementById('papers-done'); if (d) d.open = true; }
    schedulePush();
  });

  render();
  idleStatus();
  pull();

  // exposed for tests
  window.PapersProgress = {
    data: PAPERS,
    getState: function () { return state; },
    _mergePapers: mergePapers,
    _render: render
  };
})();
