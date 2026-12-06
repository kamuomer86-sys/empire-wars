// === الجزء 1 (أ): مكتبة الأعلام SVG وتحديث الأيقونات ===
const ONLINE_CONFIG = {
  enabled: true,
  databaseURL: 'https://empire-wars-dbcf4-default-rtdb.firebaseio.com/',
  waitSeconds: 12
};
const FLAGS_DATA = {
  TR: { t: 'tr', c: ['#e30a17'] },
  SA: { t: 'sa', c: ['#006c35'] },
  EG: { t: 'h3', c: ['#ce1126', '#ffffff', '#000000'], s: '#c09300' },
  IQ: { t: 'h3', c: ['#ce1126', '#ffffff', '#000000'], s: '#007a3d' },
  JO: { t: 'tri', c: ['#000000', '#ffffff', '#007a3d'], tr: '#ce1126', st: true },
  PS: { t: 'tri', c: ['#000000', '#ffffff', '#007a3d'], tr: '#ce1126', st: false },
  LB: { t: 'lb', c: ['#ed1c24', '#ffffff', '#ed1c24'] },
  AE: { t: 'ae', c: ['#00732f', '#ffffff', '#000000'], v: '#ff0000' },
  KW: { t: 'kw', c: ['#007a3d', '#ffffff', '#ce1126'] },
  QA: { t: 'qa', c: ['#8d1b3d'] },
  YE: { t: 'h3', c: ['#ce1126', '#ffffff', '#000000'] },
  MA: { t: 'ma', c: ['#c1272d'] },
  DZ: { t: 'dz', c: ['#006233', '#ffffff'] },
  TN: { t: 'tn', c: ['#e70013'] },
  LY: { t: 'ly', c: ['#e70013', '#000000', '#239e46'] },
  SD: { t: 'tri', c: ['#d21034', '#ffffff', '#000000'], tr: '#007229', st: false },
  SY: { t: 'sy', c: ['#007a3d', '#ffffff', '#000000'] },
  DE: { t: 'h3', c: ['#000000', '#dd0000', '#ffce00'] },
  FR: { t: 'v3', c: ['#002395', '#ffffff', '#ed2939'] },
  RU: { t: 'h3', c: ['#ffffff', '#0039a6', '#d52b1e'] },
  UA: { t: 'h2', c: ['#0057b7', '#ffd700'] },
  US: { t: 'us', c: ['#b22234', '#ffffff', '#3c3b6e'] },
  GB: { t: 'gb', c: ['#012169', '#ffffff', '#c8102e'] },
  AZ: { t: 'h3', c: ['#00b5e2', '#ef3340', '#509e2f'], s: '#ffffff' }
};
const FLAGS_SVG = FLAGS_DATA;

function renderFlagToCanvas(cvs, code) {
  const f = FLAGS_DATA[code];
  if (!f || !cvs) return;
  const w = cvs.width, h = cvs.height, g = cvs.getContext('2d');
  g.clearRect(0, 0, w, h);
  if (f.t === 'h3' || f.t === 'tri' || f.t === 'sy' || f.t === 'ae' || f.t === 'kw') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h / 3);
    g.fillStyle = f.c[1]; g.fillRect(0, h / 3, w, h / 3);
    g.fillStyle = f.c[2]; g.fillRect(0, (h * 2) / 3, w, h / 3);
    if (f.s) { g.fillStyle = f.s; g.beginPath(); g.arc(w / 2, h / 2, h * 0.12, 0, Math.PI * 2); g.fill(); }
    if (f.t === 'tri') { g.fillStyle = f.tr; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.42, h / 2); g.lineTo(0, h); g.fill(); }
    if (f.t === 'ae') { g.fillStyle = f.v; g.fillRect(0, 0, w * 0.25, h); }
    if (f.t === 'kw') { g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w * 0.3, h / 3); g.lineTo(w * 0.3, (h * 2) / 3); g.lineTo(0, h); g.fill(); }
    if (f.t === 'sy') {
      g.fillStyle = '#ce1126';
      [0.25, 0.5, 0.75].forEach(px => { g.beginPath(); g.arc(w * px, h / 2, h * 0.1, 0, Math.PI * 2); g.fill(); });
    }
  } else if (f.t === 'h2') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h / 2);
    g.fillStyle = f.c[1]; g.fillRect(0, h / 2, w, h / 2);
  } else if (f.t === 'v3') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w / 3, h);
    g.fillStyle = f.c[1]; g.fillRect(w / 3, 0, w / 3, h);
    g.fillStyle = f.c[2]; g.fillRect((w * 2) / 3, 0, w / 3, h);
  } else if (f.t === 'tr' || f.t === 'tn') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h);
    const cx = f.t === 'tr' ? w * 0.38 : w * 0.5;
    g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, h / 2, h * 0.26, 0, Math.PI * 2); g.fill();
    g.fillStyle = f.c[0]; g.beginPath(); g.arc(cx + h * 0.07, h / 2, h * 0.21, 0, Math.PI * 2); g.fill();
    g.fillStyle = f.t === 'tr' ? '#fff' : f.c[0]; g.beginPath(); g.arc(cx + h * 0.24, h / 2, h * 0.08, 0, Math.PI * 2); g.fill();
  } else if (f.t === 'sa') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.fillRect(w * 0.2, h * 0.35, w * 0.6, h * 0.14); g.fillRect(w * 0.25, h * 0.65, w * 0.5, h * 0.08);
  } else if (f.t === 'lb') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h * 0.25); g.fillRect(0, h * 0.75, w, h * 0.25);
    g.fillStyle = '#fff'; g.fillRect(0, h * 0.25, w, h * 0.5);
    g.fillStyle = '#00a651'; g.beginPath(); g.moveTo(w / 2, h * 0.3); g.lineTo(w * 0.36, h * 0.68); g.lineTo(w * 0.64, h * 0.68); g.fill();
  } else if (f.t === 'qa') {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w * 0.35, h);
    g.fillStyle = f.c[0]; g.fillRect(w * 0.32, 0, w * 0.68, h);
  } else if (f.t === 'ma') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#006233'; g.lineWidth = 1.5; g.strokeRect(w * 0.38, h * 0.3, w * 0.24, h * 0.4);
  } else if (f.t === 'dz') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w / 2, h);
    g.fillStyle = '#fff'; g.fillRect(w / 2, 0, w / 2, h);
    g.fillStyle = '#d21034'; g.beginPath(); g.arc(w / 2, h / 2, h * 0.25, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2 + h * 0.07, h / 2, h * 0.2, 0, Math.PI * 2); g.fill();
  } else if (f.t === 'ly') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h * 0.25);
    g.fillStyle = '#000'; g.fillRect(0, h * 0.25, w, h * 0.5);
    g.fillStyle = f.c[2]; g.fillRect(0, h * 0.75, w, h * 0.25);
    g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, h / 2, h * 0.16, 0, Math.PI * 2); g.fill();
  } else if (f.t === 'us') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.fillRect(0, h * 0.2, w, h * 0.15); g.fillRect(0, h * 0.5, w, h * 0.15); g.fillRect(0, h * 0.8, w, h * 0.15);
    g.fillStyle = f.c[2]; g.fillRect(0, 0, w * 0.45, h * 0.55);
  } else if (f.t === 'gb') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.fillRect(w * 0.42, 0, w * 0.16, h); g.fillRect(0, h * 0.38, w, h * 0.24);
    g.fillStyle = f.c[2]; g.fillRect(w * 0.45, 0, w * 0.1, h); g.fillRect(0, h * 0.43, w, h * 0.14);
  }
}

const FLAG_IMGS = {};
function getFlagDataUrl(code) {
  if (!FLAGS_DATA[code]) return '';
  const c = document.createElement('canvas');
  c.width = 36; c.height = 24;
  renderFlagToCanvas(c, code);
  return c.toDataURL('image/png');
}
Object.keys(FLAGS_DATA).forEach(code => {
  const c = document.createElement('canvas');
  c.width = 36; c.height = 24;
  renderFlagToCanvas(c, code);
  FLAG_IMGS[code] = c;
});


function refreshFlagIcons() {
  const code = localStorage.getItem('tp_player_flag') || '';
  const url = getFlagDataUrl(code);
  const lobbyBtn = document.getElementById('lobby-flag-btn');
  if (lobbyBtn) {
    lobbyBtn.innerHTML = url
      ? `<img src="${url}" style="width:22px;height:15px;border-radius:2px;"> <span>تغيير العلم</span>`
      : `🏳️ <span>اختر علم الدولة</span>`;
  }
  const commsBtn = document.getElementById('btn-open-comms');
  if (commsBtn) {
    commsBtn.innerHTML = url
      ? `<img src="${url}" style="width:24px;height:16px;border-radius:2px;pointer-events:none;">`
      : '🏳️';
  }
}
// === الجزء 1 (ب): واجهة اللوبي والأزرار الأساسية ===
(function buildMissingUI() {
  const savedName = localStorage.getItem('tp_player_name') || 'user';
  const nameInput = document.getElementById('inp-name');
  if (nameInput) {
    nameInput.value = savedName;
    nameInput.placeholder = 'user';
    nameInput.addEventListener('input', () => {
      localStorage.setItem('tp_player_name', nameInput.value.trim() || 'user');
    });
  }

  if (nameInput && nameInput.parentElement && !document.getElementById('lobby-flag-btn')) {
    const fWrap = document.createElement('div');
    fWrap.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;';
    const fBtn = document.createElement('button');
    fBtn.id = 'lobby-flag-btn';
    fBtn.type = 'button';
    fBtn.style.cssText = 'padding:6px 14px;background:#081826;border:1px solid #38bdf8;border-radius:6px;color:#fff;font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;';

    const fGrid = document.createElement('div');
    fGrid.id = 'lobby-flag-grid';
    fGrid.className = 'hidden';
    fGrid.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:8px;padding:8px;background:#05101a;border:1px solid #1e4d6b;border-radius:8px;max-height:130px;overflow-y:auto;';

    const clrItem = document.createElement('button');
    clrItem.type = 'button'; clrItem.textContent = '🧹';
    clrItem.style.cssText = 'background:#334155;border:1px solid #64748b;border-radius:4px;padding:4px;font-size:14px;';
    clrItem.addEventListener('click', () => {
      playerFlag = ''; localStorage.removeItem('tp_player_flag');
      refreshFlagIcons(); fGrid.classList.add('hidden');
    });
    fGrid.appendChild(clrItem);

    Object.keys(FLAGS_SVG).forEach(code => {
      const item = document.createElement('button');
      item.type = 'button';
      item.style.cssText = 'background:#0f2940;border:1px solid #1e4d6b;border-radius:4px;padding:4px;display:flex;justify-content:center;align-items:center;';
      item.innerHTML = `<img src="${getFlagDataUrl(code)}" style="width:24px;height:16px;">`;
      item.addEventListener('click', () => {
        playerFlag = code;
        localStorage.setItem('tp_player_flag', code);
        refreshFlagIcons();
        fGrid.classList.add('hidden');
      });
      fGrid.appendChild(item);
    });
    fBtn.addEventListener('click', () => fGrid.classList.toggle('hidden'));
    fWrap.appendChild(fBtn);
    nameInput.parentElement.append(fWrap, fGrid);
  }

  const mini = document.querySelector('.mini-stats');
  if (mini) {
    mini.innerHTML = '';
    const d1 = document.createElement('div');
    const s1 = document.createElement('span'); s1.id = 'lbl-ctrl'; s1.textContent = 'السيطرة: ';
    const b1 = document.createElement('strong'); b1.id = 'hud-pct'; b1.textContent = '0.0%';
    d1.append(s1, b1);

    const d2 = document.createElement('div');
    const s2 = document.createElement('span'); s2.id = 'lbl-enem'; s2.textContent = 'الأعداء: ';
    const b2 = document.createElement('strong'); b2.id = 'hud-bots'; b2.textContent = '0';
    d2.append(s2, b2);
    mini.append(d1, d2);
  }

  const zBox = document.createElement('div');
  zBox.id = 'zoom-box'; zBox.className = 'hidden';
  const zIn = document.createElement('button'); zIn.className = 'z-btn'; zIn.id = 'z-in'; zIn.textContent = '+';
  const zOut = document.createElement('button'); zOut.className = 'z-btn'; zOut.id = 'z-out'; zOut.textContent = '−';
  zBox.append(zIn, zOut);

  const sMsg = document.createElement('div');
  sMsg.id = 'spawn-msg'; sMsg.className = 'hidden';
  const tSp = document.createElement('div'); tSp.id = 'txt-spawn'; tSp.textContent = 'اختر موقع البداية على الخريطة!';
  const bSt = document.createElement('button'); bSt.id = 'btn-start-now'; bSt.className = 'hidden'; bSt.textContent = 'بدء اللعب الآن ▶';
  sMsg.append(tSp, bSt);
  document.body.append(zBox, sMsg);
})();
// === الجزء 1 (ج): القائمة الذكية حسب نوع الأرض والشريط السفلي ===
(function buildCommsAndBars() {
  const dBar = document.createElement('div');
  dBar.id = 'diplo-bar'; dBar.className = 'hidden';
  dBar.style.cssText = 'position:fixed;bottom:108px;left:50%;transform:translateX(-50%);width:92vw;max-width:380px;background:rgba(8,20,32,0.97);border:1px solid #38bdf8;border-radius:12px;padding:10px;z-index:92;box-shadow:0 8px 30px rgba(0,0,0,0.92);';

  const topRow = document.createElement('div');
  topRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px solid #1e4d6b;padding-bottom:6px;';
  const dName = document.createElement('span'); dName.id = 'diplo-target-name'; dName.textContent = '';
  dName.style.cssText = 'font-weight:bold;color:#38bdf8;font-size:13px;';
  const bCl = document.createElement('button'); bCl.id = 'btn-close-diplo';
  bCl.style.cssText = 'background:#c0392b;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-weight:bold;'; bCl.textContent = '✕';
  topRow.append(dName, bCl);

  const dynBody = document.createElement('div');
  dynBody.id = 'diplo-dynamic-body';
  dynBody.style.cssText = 'max-height:165px;overflow-y:auto;';
  dBar.append(topRow, dynBody);

  const bBar = document.createElement('div');
  bBar.id = 'bottom-bar'; bBar.className = 'hidden';
  const bEx = document.createElement('button'); bEx.className = 'bar-side-btn'; bEx.id = 'btn-exit'; bEx.textContent = '🚪';
  const bMn = document.createElement('button'); bMn.className = 'bar-side-btn'; bMn.id = 'btn-pct-minus'; bMn.textContent = '−';
  const trk = document.createElement('div'); trk.id = 'slider-track';
  const fil = document.createElement('div'); fil.id = 'slider-fill';
  const stx = document.createElement('span'); stx.id = 'slider-text'; stx.textContent = '68 (11%)';
  trk.append(fil, stx);
  const bPl = document.createElement('button'); bPl.className = 'bar-side-btn'; bPl.id = 'btn-pct-plus'; bPl.textContent = '+';
  bBar.append(bEx, bMn, trk, bPl);

  const goMod = document.createElement('div');
  goMod.id = 'gameover-modal'; goMod.className = 'hidden';
  const goCard = document.createElement('div'); goCard.className = 'lobby-card'; goCard.style.textAlign = 'center';
  const goT = document.createElement('h1'); goT.id = 'go-title'; goT.style.cssText = 'color:#f1c40f;margin-bottom:8px;';
  const goD = document.createElement('p'); goD.id = 'go-desc'; goD.style.cssText = 'color:#bdc3c7;margin-bottom:14px;';
  const goB = document.createElement('button'); goB.id = 'btn-go-lobby'; goB.textContent = 'العودة للوبي';
  goB.style.cssText = 'width:100%;padding:10px;background:#2ecc71;border:none;border-radius:6px;font-weight:bold;font-size:15px;';
  goCard.append(goT, goD, goB);
  goMod.append(goCard);

  document.body.append(dBar, bBar, goMod);
  refreshFlagIcons();
})();

// === الجزء 2: المتغيرات الأساسية، اللغات، والصعوبة ===
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const pieCanvas = document.getElementById('pieCanvas');
const pieCtx = pieCanvas.getContext('2d');

const MAP_W = 720, MAP_H = 960, SEA = 0, LAND = 1;
let mapGrid = new Uint8Array(MAP_W * MAP_H);
let ownerGrid = new Int16Array(MAP_W * MAP_H);
let totalLandTiles = 0;

let mapCanvas = document.createElement('canvas');
mapCanvas.width = MAP_W; mapCanvas.height = MAP_H;
let mapCtx = mapCanvas.getContext('2d');
let baseImgData = null;

let cam = { x: 0, y: 0, zoom: 1, minZoom: 0.4, maxZoom: 10 };
let gameState = 'MENU';
let playerColor = '#2ecc71';
let playerName = localStorage.getItem('tp_player_name') || 'user';
let playerFlag = localStorage.getItem('tp_player_flag') || '';
let gameMode = 'br', selectedMapType = 'arab', difficulty = 'easy';
let spawnPoint = null, attackPercent = 11;

let factions = [], factionMap = new Map(), ships = [], emotes = [];
let selectedTargetId = 0, currentLang = 'auto';

const I18N = {
  ar: {
    dir: 'rtl', modeLbl: 'نمط المباراة:', mapLbl: 'الخريطة الجغرافية:', diffLbl: 'مستوى الذكاء:',
    br: '⚔️ 10 ألوان (BR)', teams2: '👥 فريقين (2)', teams3: '🔱 3 فرق', teams4: '🛡️ 4 فرق',
    zombie: '🧟 أبيض ضد أسود', m1v1: '🥊 1 ضد 1',
    med: '🌊 البحر المتوسط', cau: '⛰️ القوقاز', wor: '🌍 العالم', eur: '🌲 أوروبا', ara: '🏜️ الوطن العربي',
    easy: 'سهل', medium: 'متوسط', hard: 'صعب 🔥', vhard: 'صعب جداً 🔥🔥', extreme: 'مستحيل 💀',
    play: 'دخول المعركة ⚔️', lb: 'جدول الصدارة', ctrl: 'السيطرة:', enem: 'الأعداء:',
    spawn: 'اختر موقع البداية على الخريطة!', startNow: 'بدء اللعب الآن ▶',
    all: 'الجميع', win: '👑 انتصار ملكي!', lose: '💀 تمت هزيمتك!', lobby: 'العودة للوبي'
  },
  tr: {
    dir: 'ltr', modeLbl: 'Oyun Modu:', mapLbl: 'Harita Seçimi:', diffLbl: 'Zorluk Seviyesi:',
    br: '⚔️ 10 Renk (BR)', teams2: '👥 2 Takım', teams3: '🔱 3 Takım', teams4: '🛡️ 4 Takım',
    zombie: '🧟 Beyaz vs Siyah', m1v1: '🥊 1 vs 1',
    med: '🌊 Akdeniz', cau: '⛰️ Kafkasya', wor: '🌍 Dünya', eur: '🌲 Avrupa', ara: '🏜️ Orta Doğu',
    easy: 'Kolay', medium: 'Orta', hard: 'Zor 🔥', vhard: 'Çok Zor 🔥🔥', extreme: 'İmkansız 💀',
    play: 'Savaşa Gir ⚔️', lb: 'LİDER TABLOSU', ctrl: 'Kontrol:', enem: 'Düşman:',
    spawn: 'Haritada başlangıç noktası seç!', startNow: 'Oyuna Başla ▶',
    all: 'Herkes', win: '👑 ZAFER!', lose: '💀 YENİLDİN!', lobby: 'Lobiye Dön'
  },
  en: {
    dir: 'ltr', modeLbl: 'Game Mode:', mapLbl: 'Select Map:', diffLbl: 'Difficulty:',
    br: '⚔️ 10 Colors (BR)', teams2: '👥 2 Teams', teams3: '🔱 3 Teams', teams4: '🛡️ 4 Teams',
    zombie: '🧟 White vs Black', m1v1: '🥊 1 vs 1',
    med: '🌊 Mediterranean', cau: '⛰️ Caucasia', wor: '🌍 World', eur: '🌲 Europe', ara: '🏜️ Arab World',
    easy: 'Easy', medium: 'Medium', hard: 'Hard 🔥', vhard: 'Very Hard 🔥🔥', extreme: 'Extreme 💀',
    play: 'Enter Battle ⚔️', lb: 'LEADERBOARD', ctrl: 'Territory:', enem: 'Enemies:',
    spawn: 'Tap land to choose spawn!', startNow: 'Start Battle ▶',
    all: 'Everyone', win: '👑 VICTORY!', lose: '💀 DEFEATED!', lobby: 'Back to Lobby'
  }
};

function getLangCode() {
  if (currentLang !== 'auto') return currentLang;
  const sys = (navigator.language || 'ar').slice(0, 2).toLowerCase();
  return I18N[sys] ? sys : 'en';
}
function t(key) { return I18N[getLangCode()][key] || I18N.en[key] || key; }

(function injectExtraDifficulties() {
  const hardBtn = document.getElementById('d-hard') || document.querySelector('[data-diff="hard"]');
  if (hardBtn && hardBtn.parentElement && !document.getElementById('d-vhard')) {
    const parent = hardBtn.parentElement;
    const btn4 = hardBtn.cloneNode(true); btn4.id = 'd-vhard'; btn4.dataset.diff = 'vhard'; btn4.classList.remove('active'); btn4.textContent = t('vhard');
    const btn5 = hardBtn.cloneNode(true); btn5.id = 'd-extreme'; btn5.dataset.diff = 'extreme'; btn5.classList.remove('active'); btn5.textContent = t('extreme');
    parent.append(btn4, btn5);
  }
})();

function applyLanguage() {
  const dict = I18N[getLangCode()];
  document.documentElement.dir = dict.dir;
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('lbl-mode', dict.modeLbl); setTxt('lbl-map', dict.mapLbl); setTxt('lbl-diff', dict.diffLbl);
  setTxt('m-br', dict.br); setTxt('m-teams2', dict.teams2); setTxt('m-teams3', dict.teams3);
  setTxt('m-teams4', dict.teams4); setTxt('m-zombie', dict.zombie); setTxt('m-1v1', dict.m1v1);
  setTxt('map-med', dict.med); setTxt('map-cau', dict.cau); setTxt('map-wor', dict.wor);
  setTxt('map-eur', dict.eur); setTxt('map-ara', dict.ara);
  setTxt('d-easy', dict.easy); setTxt('d-medium', dict.medium); setTxt('d-hard', dict.hard);
  setTxt('d-vhard', dict.vhard); setTxt('d-extreme', dict.extreme);
  setTxt('btn-play', dict.play); setTxt('lb-head', dict.lb);
  setTxt('lbl-ctrl', dict.ctrl); setTxt('lbl-enem', dict.enem);
  setTxt('txt-spawn', dict.spawn); setTxt('btn-start-now', dict.startNow);
  setTxt('btn-go-lobby', dict.lobby);
}

const DIFFICULTY_CFG = {
  easy:    { botGrowthMult: 0.55, aiIntervalMin: 2200, aiIntervalRand: 1500, sendPctMin: 10, sendPctMax: 14, shipChance: 0.25, aggression: 0.35, defendChance: 0.40, targetPlayerBonus: 0 },
  medium:  { botGrowthMult: 0.80, aiIntervalMin: 1600, aiIntervalRand: 1200, sendPctMin: 12, sendPctMax: 16, shipChance: 0.45, aggression: 0.55, defendChance: 0.60, targetPlayerBonus: 100 },
  hard:    { botGrowthMult: 1.00, aiIntervalMin: 1100, aiIntervalRand: 900,  sendPctMin: 14, sendPctMax: 18, shipChance: 0.65, aggression: 0.72, defendChance: 0.78, targetPlayerBonus: 300 },
  vhard:   { botGrowthMult: 1.18, aiIntervalMin: 850,  aiIntervalRand: 700,  sendPctMin: 16, sendPctMax: 21, shipChance: 0.80, aggression: 0.85, defendChance: 0.88, targetPlayerBonus: 550 },
  extreme: { botGrowthMult: 1.35, aiIntervalMin: 650,  aiIntervalRand: 500,  sendPctMin: 18, sendPctMax: 24, shipChance: 0.92, aggression: 0.95, defendChance: 0.96, targetPlayerBonus: 850 }
};

function hexToRgb(hex) {
  const num = parseInt(hex.replace('#', ''), 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; centerCamera(); }
window.addEventListener('resize', resizeCanvas);
function centerCamera() {
  cam.zoom = Math.min(canvas.width / MAP_W, canvas.height / MAP_H) * 0.94;
  cam.minZoom = cam.zoom * 0.6;
  cam.x = (canvas.width - MAP_W * cam.zoom) / 2;
  cam.y = (canvas.height - MAP_H * cam.zoom) / 2;
}
function pList(str) { return str.split(',').map(Number); }
// === الجزء 3: الخرائط الجغرافية وتوليد التضاريس ===
const REAL_MAPS = {
  arab: [
    pList('82,360,115,342,148,345,185,332,218,325,235,348,255,368,288,365,305,382,342,380,378,378,388,392,396,385,405,392,394,412,418,455,442,498,465,532,502,535,515,552,475,585,462,618,435,612,418,582,398,585,385,548,355,545,325,522,282,518,242,495,185,495,145,515,95,512,55,532,32,515,38,472,58,435,65,395'),
    pList('406,382,422,362,432,340,455,338,482,352,508,378,518,395,505,408,522,425,545,432,568,452,588,468,575,495,545,515,502,528,468,538,452,522,438,488,418,448,402,412'),
    pList('522,416,527,416,527,426,522,426'),
    pList('542,542,554,542,552,548,542,547')
  ],
  mediterranean: [
    pList('0,0,720,0,720,335,655,328,595,335,545,342,505,332,485,355,468,382,448,372,435,345,412,325,385,318,358,342,375,385,392,418,372,428,352,395,328,355,312,322,285,312,255,325,225,322,195,345,165,368,125,362,108,335,142,295,175,265,145,215,85,205,0,195'),
    pList('282,345,296,345,295,368,282,368'),
    pList('278,375,296,375,295,408,278,408'),
    pList('342,425,368,425,362,442,342,436'),
    pList('462,415,495,415,495,424,462,424'),
    pList('565,395,592,392,588,404,565,404'),
    pList('0,382,112,368,175,365,228,358,252,382,288,385,312,415,358,425,415,428,478,425,528,428,588,422,612,392,625,345,720,345,720,960,0,960')
  ],
  caucasia: [pList('0,0,720,0,720,960,0,960')],
  europe: [
    pList('115,645,165,642,215,585,265,535,315,465,385,415,485,365,585,285,685,215,720,215,720,745,585,735,535,795,495,785,485,695,435,695,455,795,415,815,385,695,315,685,255,755,155,755,135,695'),
    pList('325,395,355,235,435,145,515,165,495,325,445,345,425,255,375,395'),
    pList('185,475,235,465,245,555,175,565'),
    pList('135,505,168,495,168,545,135,545'),
    pList('85,215,145,210,150,255,85,255')
  ],
  world: [
    pList('25,245,145,215,235,275,205,405,155,475,115,415,65,345'),
    pList('225,135,305,130,295,215,235,210'),
    pList('175,515,245,535,285,645,225,815,195,805,165,635'),
    pList('325,255,425,235,445,345,335,355'),
    pList('335,375,425,385,445,425,475,515,425,695,385,690,355,525,315,475'),
    pList('435,365,485,375,505,435,465,445'),
    pList('445,215,665,235,695,395,595,485,515,455,445,355'),
    pList('585,575,675,580,670,670,585,660')
  ]
};

function drawPolygon(pts) {
  if (!pts || pts.length < 4) return;
  mapCtx.beginPath();
  mapCtx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) mapCtx.lineTo(pts[i], pts[i + 1]);
  mapCtx.closePath();
  mapCtx.fill();
}

function generateMap() {
  mapGrid.fill(SEA); ownerGrid.fill(0); factions = []; factionMap.clear();
  ships = []; emotes = []; selectedTargetId = 0; totalLandTiles = 0;

  mapCtx.fillStyle = '#081b2e'; mapCtx.fillRect(0, 0, MAP_W, MAP_H);
  mapCtx.fillStyle = '#ffffff'; mapCtx.lineJoin = 'round';
  const list = REAL_MAPS[selectedMapType] || REAL_MAPS.arab;
  for (let pts of list) drawPolygon(pts);

  if (selectedMapType === 'caucasia') {
    mapCtx.fillStyle = '#081b2e';
    drawPolygon(pList('0,290,230,330,250,560,0,580'));
    drawPolygon(pList('530,220,720,240,720,740,545,710,515,490'));
  }

  const raw = mapCtx.getImageData(0, 0, MAP_W, MAP_H).data;
  baseImgData = mapCtx.createImageData(MAP_W, MAP_H);
  const data = baseImgData.data;

  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      const idx = y * MAP_W + x, p = idx * 4, isLand = raw[p] > 200;
      const ridge = (Math.sin(x * 0.025 + y * 0.018) + Math.cos(x * 0.015 - y * 0.028)) * 7;

      if (!isLand) {
        mapGrid[idx] = SEA;
        const nearLand = (x > 3 && raw[(idx - 3) * 4] > 200) || (x < MAP_W - 4 && raw[(idx + 3) * 4] > 200) ||
                         (y > 3 && raw[(idx - MAP_W * 3) * 4] > 200) || (y < MAP_H - 4 && raw[(idx + MAP_W * 3) * 4] > 200);
        data[p] = nearLand ? 24 : 10; data[p + 1] = nearLand ? 78 : 32; data[p + 2] = nearLand ? 118 : 56;
      } else {
        mapGrid[idx] = LAND; totalLandTiles++;
        const isCoast = (x > 1 && raw[(idx - 1) * 4] < 200) || (x < MAP_W - 2 && raw[(idx + 1) * 4] < 200) ||
                        (y > 1 && raw[(idx - MAP_W) * 4] < 200) || (y < MAP_H - 2 && raw[(idx + MAP_W) * 4] < 200);
        if (isCoast) {
          data[p] = 138; data[p + 1] = 128; data[p + 2] = 96;
        } else if (selectedMapType === 'arab') {
          const isFertile = (y < 385 && x > 380 && x < 480) || (y > 375 && y < 445 && x > 385 && x < 410);
          data[p] = (isFertile ? 74 : 204) + ridge; data[p + 1] = (isFertile ? 122 : 174) + ridge; data[p + 2] = isFertile ? 66 : 116;
        } else {
          data[p] = 56 + ridge; data[p + 1] = 108 + ridge; data[p + 2] = 62;
        }
      }
      data[p + 3] = 255;
    }
  }
  mapCtx.putImageData(baseImgData, 0, 0);
}
// === الجزء 4: نظام الفرق والفصائل + غرفة انتظار الأونلاين ===
const TEAM_PALETTES = {
  br10: ['#2ecc71', '#27ae60', '#e74c3c', '#c0392b', '#3498db', '#2980b9', '#f1c40f', '#f39c12', '#9b59b6', '#8e44ad', '#1abc9c', '#16a085', '#e67e22', '#d35400', '#e84393', '#fd79a8', '#00cec9', '#0984e3', '#6c5ce7', '#fdcb6e'],
  teams2: ['#2ecc71', '#e74c3c'],
  teams3: ['#2ecc71', '#e74c3c', '#3498db'],
  teams4: ['#2ecc71', '#e74c3c', '#3498db', '#f1c40f'],
  whiteShades: ['#ffffff', '#f5f6fa', '#dcdde1', '#ecf0f1', '#dfe4ea'],
  blackShades: ['#1e272e', '#2f3640', '#192a56', '#2c3e50', '#111111']
};

const BOT_NAMES = ['Bursa', 'Ankara', 'Ottoman', 'Byzantium', 'Macedonia', 'Sparta', 'Rome', 'Carthage', 'Valkyrie', 'Viking', 'Normandy', 'Caucasus', 'Kuban', 'Crimea', 'Anatolia', 'Levant', 'Babylon', 'Persia', 'Andalus', 'Sicily', 'Crete', 'Cyprus', 'Atlas', 'Nile'];

function createFaction(id, name, color, teamId, x, y, isBot, isMinor, flagCode = '') {
  const f = {
    id, name, color, teamId, rgb: hexToRgb(color),
    flag: id === 1 ? playerFlag : flagCode,
    troops: isMinor ? (120 + Math.floor(Math.random() * 100)) : 624,
    lastGain: 0, tiles: 0, frontier: [],
    inFrontier: new Uint8Array(MAP_W * MAP_H),
    attackTroops: 0, targetId: 0, lastAttackerId: 0,
    attackedAt: 0, allies: new Set(),
    centerX: x, centerY: y, sumX: 0, sumY: 0,
    isBot, isMinor,
    aiTimer: isMinor ? (2200 + Math.random() * 2500) : (600 + Math.random() * 1000)
  };
  factions.push(f); factionMap.set(id, f);

  const r = isMinor ? 2 : 3;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy <= r * r) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H) {
          const idx = ny * MAP_W + nx;
          if (mapGrid[idx] === LAND && ownerGrid[idx] === 0) assignTile(f, nx, ny);
        }
      }
    }
  }
  return f;
}

function addToFrontier(f, idx) {
  if (f.inFrontier[idx] === 0) { f.inFrontier[idx] = 1; f.frontier.push(idx); }
}

function assignTile(f, x, y) {
  const idx = y * MAP_W + x;
  const prevOwner = ownerGrid[idx];
  if (prevOwner === f.id) return;

  if (prevOwner > 0) {
    const enemy = factionMap.get(prevOwner);
    if (enemy && enemy.tiles > 0) {
      enemy.tiles--; enemy.sumX -= x; enemy.sumY -= y;
      enemy.inFrontier[idx] = 0; enemy.lastAttackerId = f.id; enemy.attackedAt = performance.now();
      if (enemy.tiles > 0) { enemy.centerX = enemy.sumX / enemy.tiles; enemy.centerY = enemy.sumY / enemy.tiles; }
      const dxList = [1, -1, 0, 0], dyList = [0, 0, 1, -1];
      for (let d = 0; d < 4; d++) {
        const ex = x + dxList[d], ey = y + dyList[d];
        if (ex >= 0 && ex < MAP_W && ey >= 0 && ey < MAP_H) {
          const eIdx = ey * MAP_W + ex;
          if (ownerGrid[eIdx] === enemy.id) addToFrontier(enemy, eIdx);
        }
      }
    }
  }
  ownerGrid[idx] = f.id; f.tiles++; f.sumX += x; f.sumY += y;
  f.centerX = f.sumX / f.tiles; f.centerY = f.sumY / f.tiles;
  addToFrontier(f, idx);
}

function findRandomLand(minDistFromSpawn) {
  for (let tries = 0; tries < 300; tries++) {
    const rx = 25 + Math.floor(Math.random() * (MAP_W - 50));
    const ry = 25 + Math.floor(Math.random() * (MAP_H - 50));
    if (mapGrid[ry * MAP_W + rx] === LAND && ownerGrid[ry * MAP_W + rx] === 0) {
      if (!spawnPoint || Math.hypot(rx - spawnPoint.x, ry - spawnPoint.y) > minDistFromSpawn) return { x: rx, y: ry };
    }
  }
  return null;
}

function initBattle(remotePlayers = []) {
  factions = []; factionMap.clear(); ships = []; emotes = []; selectedTargetId = 0; ownerGrid.fill(0);
  const savedCol = localStorage.getItem('tp_player_color') || playerColor;
  let pTeam = 1, pCol = gameMode === 'zombie' ? '#ffffff' : savedCol;

  createFaction(1, playerName, pCol, pTeam, spawnPoint.x, spawnPoint.y, false, false, playerFlag);
  let nextId = 2;

  remotePlayers.forEach(rp => {
    const pt = rp.spawn || findRandomLand(30);
    if (pt) createFaction(nextId++, rp.name || 'Player', rp.color || '#3498db', rp.teamId || nextId, pt.x, pt.y, false, false, rp.flag || '');
  });

  const humanCount = 1 + remotePlayers.length;

  if (gameMode === '1v1') {
    if (humanCount < 2) {
      const pt = findRandomLand(120);
      if (pt) createFaction(nextId++, 'Grand Bot', '#e74c3c', 2, pt.x, pt.y, true, false);
    }
  } else if (gameMode === 'zombie') {
    const whiteNeeded = Math.max(0, 7 - humanCount);
    for (let i = 0; i < whiteNeeded; i++) {
      const pt = findRandomLand(20);
      if (pt) createFaction(nextId++, 'White Guard ' + (i + 1), TEAM_PALETTES.whiteShades[i % 5], 1, pt.x, pt.y, true, false);
    }
    for (let i = 0; i < 18; i++) {
      const pt = findRandomLand(45);
      if (pt) createFaction(nextId++, 'Dark Bot', TEAM_PALETTES.blackShades[i % 5], 2, pt.x, pt.y, true, false);
    }
  } else if (gameMode.startsWith('teams')) {
    const pal = [...TEAM_PALETTES[gameMode]];
    const conflictIdx = pal.indexOf(pCol);
    if (conflictIdx > 0) pal[conflictIdx] = pal[0];
    pal[0] = pCol;
    const botsNeeded = Math.max(0, 24 - humanCount);
    for (let i = 0; i < botsNeeded; i++) {
      const tIdx = (i + 1) % pal.length;
      const pt = findRandomLand(30);
      if (pt) createFaction(nextId++, BOT_NAMES[i % BOT_NAMES.length], pal[tIdx], tIdx + 1, pt.x, pt.y, true, false);
    }
  } else {
    const botsNeeded = Math.max(0, 25 - humanCount);
    for (let i = 0; i < botsNeeded; i++) {
      const pt = findRandomLand(32);
      if (pt) createFaction(nextId++, BOT_NAMES[i % BOT_NAMES.length], TEAM_PALETTES.br10[i % 20], nextId, pt.x, pt.y, true, false);
    }
  }

  if (gameMode !== '1v1') {
    for (let i = 0; i < 140; i++) {
      const pt = findRandomLand(12);
      if (pt) createFaction(nextId++, 'Bot', '#7f8c8d', 999 + i, pt.x, pt.y, true, true);
    }
  }

  for (let a of factions) {
    for (let b of factions) {
      if (a.id !== b.id && !a.isMinor && !b.isMinor && a.teamId === b.teamId) a.allies.add(b.id);
    }
  }
  updateMapVisuals();
}
// === الجزء 5 (أ): اللمس والإنزال البحري الذكي ===
function screenToMap(sx, sy) {
  const rect = canvas.getBoundingClientRect();
  return { x: Math.floor((sx - rect.left - cam.x) / cam.zoom), y: Math.floor((sy - rect.top - cam.y) / cam.zoom) };
}

let isDragging = false, lastTouch = { x: 0, y: 0 }, startTouch = { x: 0, y: 0 };
let initialPinchDist = 0, initialZoom = 1, wasPinching = false;

canvas.addEventListener('touchstart', (e) => {
  if (e.touches.length === 1) {
    isDragging = true; wasPinching = false;
    const t = e.touches.item(0);
    lastTouch = { x: t.clientX, y: t.clientY }; startTouch = { x: t.clientX, y: t.clientY };
  } else if (e.touches.length === 2) {
    isDragging = false; wasPinching = true;
    const t1 = e.touches.item(0), t2 = e.touches.item(1);
    initialPinchDist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
    initialZoom = cam.zoom;
  }
}, { passive: true });

canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  if (e.touches.length === 1 && isDragging && !wasPinching) {
    const t = e.touches.item(0);
    cam.x += t.clientX - lastTouch.x; cam.y += t.clientY - lastTouch.y;
    lastTouch = { x: t.clientX, y: t.clientY };
  } else if (e.touches.length === 2) {
    wasPinching = true;
    const t1 = e.touches.item(0), t2 = e.touches.item(1);
    const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
    if (initialPinchDist > 10) {
      const midX = (t1.clientX + t2.clientX) / 2, midY = (t1.clientY + t2.clientY) / 2;
      const newZoom = Math.min(cam.maxZoom, Math.max(cam.minZoom, initialZoom * (dist / initialPinchDist)));
      cam.x = midX - (midX - cam.x) * (newZoom / cam.zoom);
      cam.y = midY - (midY - cam.y) * (newZoom / cam.zoom);
      cam.zoom = newZoom;
    }
  }
}, { passive: false });

canvas.addEventListener('touchend', (e) => {
  if (e.touches.length === 0 && !wasPinching) {
    if (Math.hypot(lastTouch.x - startTouch.x, lastTouch.y - startTouch.y) < 22) {
      const pos = screenToMap(startTouch.x, startTouch.y);
      if (pos.x >= 0 && pos.x < MAP_W && pos.y >= 0 && pos.y < MAP_H) {
        if (gameState === 'SPAWN' && mapGrid[pos.y * MAP_W + pos.x] === LAND) {
          spawnPoint = pos;
          const bStart = document.getElementById('btn-start-now');
          if (bStart) bStart.classList.remove('hidden');
        } else if (gameState === 'PLAYING') handleMapTap(pos.x, pos.y);
      }
    }
  }
  if (e.touches.length === 0) { isDragging = false; wasPinching = false; }
});

function spawnEmote(x, y, text) { emotes.push({ x, y, text, born: performance.now() }); }

function selectTargetForComms(targetId) {
  selectedTargetId = targetId;
  const lbl = document.getElementById('diplo-target-name');
  if (lbl) {
    const tName = targetId > 0 ? (factionMap.get(targetId)?.name || t('all')) : t('all');
    lbl.textContent = `الهدف: ${tName}`;
  }
}

function isBorderingTarget(f, targetId) {
  const dxList = [1, -1, 0, 0], dyList = [0, 0, 1, -1];
  for (let i = 0; i < f.frontier.length; i++) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) continue;
    const cx = idx % MAP_W, cy = Math.floor(idx / MAP_W);
    for (let d = 0; d < 4; d++) {
      const nx = cx + dxList[d], ny = cy + dyList[d];
      if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H) {
        const nIdx = ny * MAP_W + nx;
        if (mapGrid[nIdx] === LAND && ownerGrid[nIdx] === targetId) return true;
      }
    }
  }
  return false;
}

function findSmartLandingAndCoast(player, rawTx, rawTy) {
  let tx = rawTx, ty = rawTy;
  if (mapGrid[ty * MAP_W + tx] === SEA) {
    let bestLand = null, bestD = 26;
    for (let dy = -25; dy <= 25; dy++) {
      for (let dx = -25; dx <= 25; dx++) {
        const nx = tx + dx, ny = ty + dy;
        if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H) {
          const idx = ny * MAP_W + nx;
          if (mapGrid[idx] === LAND && ownerGrid[idx] !== player.id) {
            const d = Math.hypot(dx, dy);
            if (d < bestD) { bestD = d; bestLand = { x: nx, y: ny }; }
          }
        }
      }
    }
    if (!bestLand) return null;
    tx = bestLand.x; ty = bestLand.y;
  }

  const coasts = [];
  for (let y = 1; y < MAP_H - 1; y += 2) {
    for (let x = 1; x < MAP_W - 1; x += 2) {
      const idx = y * MAP_W + x;
      if (ownerGrid[idx] !== player.id) continue;
      if (mapGrid[idx - 1] === SEA || mapGrid[idx + 1] === SEA || mapGrid[idx - MAP_W] === SEA || mapGrid[idx + MAP_W] === SEA) {
        coasts.push({ x, y, dist: Math.hypot(tx - x, ty - y) });
      }
    }
  }
  if (coasts.length === 0) return null;
  coasts.sort((a, b) => a.dist - b.dist);

  for (let i = 0; i < Math.min(coasts.length, 150); i++) {
    const c = coasts[i], dx = tx - c.x, dy = ty - c.y, steps = Math.ceil(Math.hypot(dx, dy));
    let enteredSea = false, hitOwnLand = false;
    for (let s = 1; s <= steps; s++) {
      const px = Math.round(c.x + (dx * s) / steps), py = Math.round(c.y + (dy * s) / steps);
      if (px < 0 || px >= MAP_W || py < 0 || py >= MAP_H) { hitOwnLand = true; break; }
      const pIdx = py * MAP_W + px, cell = mapGrid[pIdx];
      if (cell === SEA) enteredSea = true;
      else if (enteredSea && cell === LAND) {
        if (ownerGrid[pIdx] === player.id) { hitOwnLand = true; break; }
        return { coast: { x: c.x, y: c.y }, landing: { x: px, y: py } };
      }
    }
    if (!hitOwnLand && enteredSea) return { coast: { x: c.x, y: c.y }, landing: { x: tx, y: ty } };
  }
  return { coast: { x: coasts[0].x, y: coasts[0].y }, landing: { x: tx, y: ty } };
}
function executeAttackAt(tx, ty) {
  const player = factionMap.get(1);
  if (!player || player.tiles === 0) return;
  const clickedType = mapGrid[ty * MAP_W + tx];
  const clickedOwner = ownerGrid[ty * MAP_W + tx];
  const sendAmount = Math.floor(player.troops * (attackPercent / 100));
  if (sendAmount < 2) return;
  
  if (clickedType === LAND && clickedOwner > 1 && player.allies.has(clickedOwner)) {
    const allyObj = factionMap.get(clickedOwner);
    if (allyObj && allyObj.teamId !== player.teamId) {
      player.allies.delete(clickedOwner);
      allyObj.allies.delete(1);
      spawnEmote(allyObj.centerX, allyObj.centerY, '💔 إلغاء التحالف!');
    }
  }
  
  if (clickedType === LAND && isBorderingTarget(player, clickedOwner)) {
    player.troops -= sendAmount;
    if (player.targetId === clickedOwner && player.attackTroops > 0) player.attackTroops += sendAmount;
    else {
      if (player.attackTroops > 0) player.troops += Math.floor(player.attackTroops * 0.85);
      player.attackTroops = sendAmount;
      player.targetId = clickedOwner;
    }
    return;
  }
  
  const naval = findSmartLandingAndCoast(player, tx, ty);
  if (naval) {
    const targetOwner = ownerGrid[naval.landing.y * MAP_W + naval.landing.x];
    if (targetOwner > 0 && player.allies.has(targetOwner)) {
      const allyObj = factionMap.get(targetOwner);
      if (allyObj && allyObj.teamId !== player.teamId) {
        player.allies.delete(targetOwner);
        allyObj.allies.delete(1);
        spawnEmote(allyObj.centerX, allyObj.centerY, '💔 إلغاء التحالف!');
      } else return;
    } else if (targetOwner > 0 && factionMap.get(targetOwner)?.teamId === player.teamId) {
      return;
    }
    player.troops -= sendAmount;
    ships.push({ ownerId: 1, color: player.color, troops: sendAmount, x: naval.coast.x, y: naval.coast.y, tx: naval.landing.x, ty: naval.landing.y });
  }
}

function buildSignalsGrid(targetX, targetY) {
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:6px;';
  ['🔥', '⚔️', '🛡️', '🏹', '💣', '💥', '⬆️', '⬇️', '⬅️', '➡️', '🎯', '🆘'].forEach(sig => {
    const sb = document.createElement('button');
    sb.textContent = sig;
    sb.style.cssText = 'background:#0f2940;border:1px solid #1e4d6b;border-radius:6px;padding:6px;font-size:18px;';
    sb.addEventListener('click', () => {
      spawnEmote(targetX, targetY, sig);
      document.getElementById('diplo-bar').classList.add('hidden');
    });
    grid.appendChild(sb);
  });
  return grid;
}

function openContextMenu(mode, tx, ty, targetId) {
  const dBar = document.getElementById('diplo-bar');
  const dName = document.getElementById('diplo-target-name');
  const body = document.getElementById('diplo-dynamic-body');
  const player = factionMap.get(1);
  if (!dBar || !body || !player) return;

  body.innerHTML = '';
  dBar.classList.remove('hidden');

  if (mode === 'SELF') {
    dName.textContent = `🏳️ بلدي (${player.name})`;
    const tabs = document.createElement('div');
    tabs.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;';
    const tFlags = document.createElement('button'); tFlags.textContent = '🏳️ الأعلام';
    const tFaces = document.createElement('button'); tFaces.textContent = '😀 تعابير الوجه';
    tFlags.style.cssText = 'padding:6px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:12px;';
    tFaces.style.cssText = 'padding:6px;background:#0f2940;color:#fff;border:1px solid #1e4d6b;border-radius:6px;font-weight:bold;font-size:12px;';

    const pFlags = document.createElement('div');
    pFlags.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:6px;';
    const clr = document.createElement('button'); clr.textContent = '🧹';
    clr.style.cssText = 'background:#334155;border:1px solid #64748b;border-radius:6px;padding:6px;';
    clr.addEventListener('click', () => {
      playerFlag = ''; localStorage.removeItem('tp_player_flag'); player.flag = '';
      refreshFlagIcons(); updateUI(); dBar.classList.add('hidden');
    });
    pFlags.appendChild(clr);

    Object.keys(FLAGS_SVG).forEach(code => {
      const fb = document.createElement('button');
      fb.style.cssText = 'background:#0f2940;border:1px solid #1e4d6b;border-radius:6px;padding:5px;display:flex;align-items:center;justify-content:center;';
      fb.innerHTML = `<img src="${getFlagDataUrl(code)}" style="width:24px;height:16px;border-radius:2px;">`;
      fb.addEventListener('click', () => {
        playerFlag = code; localStorage.setItem('tp_player_flag', code); player.flag = code;
        refreshFlagIcons(); updateUI(); dBar.classList.add('hidden');
      });
      pFlags.appendChild(fb);
    });

    const pFaces = document.createElement('div');
    pFaces.style.cssText = 'display:none;grid-template-columns:repeat(6,1fr);gap:6px;';
    ['😀', '😂', '😎', '😡', '😭', '😱', '🤔', '🥳', '😈', '💀', '👑', '❤️'].forEach(em => {
      const eb = document.createElement('button'); eb.textContent = em;
      eb.style.cssText = 'background:#0f2940;border:1px solid #1e4d6b;border-radius:6px;padding:6px;font-size:18px;';
      eb.addEventListener('click', () => {
        spawnEmote(player.centerX, player.centerY, em);
        dBar.classList.add('hidden');
      });
      pFaces.appendChild(eb);
    });

    tFlags.addEventListener('click', () => {
      tFlags.style.background = '#0284c7'; tFaces.style.background = '#0f2940';
      pFlags.style.display = 'grid'; pFaces.style.display = 'none';
    });
    tFaces.addEventListener('click', () => {
      tFaces.style.background = '#0284c7'; tFlags.style.background = '#0f2940';
      pFaces.style.display = 'grid'; pFlags.style.display = 'none';
    });

    tabs.append(tFlags, tFaces);
    body.append(tabs, pFlags, pFaces);
    return;
  }
  if (mode === 'EMPTY') {
    dName.textContent = '🏜️ أرض فارغة (اضغط ثانية للهجوم المباشر)';
    const bAtk = document.createElement('button');
    bAtk.textContent = `⚔️ هجوم (${attackPercent}%)`;
    bAtk.style.cssText = 'width:100%;padding:10px;background:#dc2626;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:14px;';
    bAtk.addEventListener('click', () => {
      executeAttackAt(tx, ty);
      dBar.classList.add('hidden');
      lastTapInfo.ownerId = -1;
    });
    body.appendChild(bAtk);
    return;
  }

  const target = factionMap.get(targetId);
  if (!target) return;

  if (mode === 'ENEMY') {
    dName.textContent = `⚔️ العدو: ${target.name}`;
    const list = document.createElement('div');
    list.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    const bAtk = document.createElement('button');
    bAtk.textContent = `1️⃣ ⚔️ هجوم (${attackPercent}%)`;
    bAtk.style.cssText = 'padding:9px;background:#dc2626;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;';
    bAtk.addEventListener('click', () => {
      executeAttackAt(tx, ty);
      dBar.classList.add('hidden');
      lastTapInfo.ownerId = -1;
    });

    const bAlly = document.createElement('button');
    bAlly.textContent = '2️⃣ 🤝 إرسال طلب تحالف';
    bAlly.style.cssText = 'padding:9px;background:#16a34a;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;';
    bAlly.addEventListener('click', () => {
      if ((player.troops / (target.troops + 1)) >= 0.65 && Math.random() < 0.75) {
        player.allies.add(target.id); target.allies.add(1);
        spawnEmote(target.centerX, target.centerY, '🤝 تم التحالف');
      } else {
        spawnEmote(target.centerX, target.centerY, '❌ رفض التحالف');
      }
      dBar.classList.add('hidden');
    });

    const bSig = document.createElement('button');
    bSig.textContent = '3️⃣ 🔥 قائمة إشارات';
    bSig.style.cssText = 'padding:9px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;';
    const sigBox = buildSignalsGrid(target.centerX, target.centerY);
    sigBox.style.display = 'none';
    bSig.addEventListener('click', () => {
      sigBox.style.display = sigBox.style.display === 'none' ? 'grid' : 'none';
    });

    list.append(bAtk, bAlly, bSig, sigBox);
    body.appendChild(list);
    return;
  }

  if (mode === 'FRIEND') {
    dName.textContent = `🤝 صديق / حليف: ${target.name}`;
    const list = document.createElement('div');
    list.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    const bSup = document.createElement('button');
    bSup.textContent = `1️⃣ 💰 إرسال دعم (${attackPercent}%)`;
    bSup.style.cssText = 'padding:9px;background:#d97706;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;';
    bSup.addEventListener('click', () => {
      const gift = Math.floor(player.troops * (attackPercent / 100));
      if (gift >= 5 && player.troops > gift) {
        player.troops -= gift; target.troops += gift;
        spawnEmote(target.centerX, target.centerY, `💰+${gift}`);
        updateUI();
      } else {
        spawnEmote(player.centerX, player.centerY, '⚠️ جنود غير كافين');
      }
      dBar.classList.add('hidden');
    });

    const bSig = document.createElement('button');
    bSig.textContent = '2️⃣ 🔥 قائمة إشارات';
    bSig.style.cssText = 'padding:9px;background:#0284c7;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;';
    const sigBox = buildSignalsGrid(target.centerX, target.centerY);
    sigBox.style.display = 'none';
    bSig.addEventListener('click', () => {
      sigBox.style.display = sigBox.style.display === 'none' ? 'grid' : 'none';
    });

      if (target.teamId !== player.teamId) {
      const bBreak = document.createElement('button');
      bBreak.textContent = `3️⃣ ⚔️ هجوم وإلغاء التحالف (${attackPercent}%)`;
      bBreak.style.cssText = 'padding:9px;background:#dc2626;color:#fff;border:none;border-radius:6px;font-weight:bold;font-size:13px;';
      bBreak.addEventListener('click', () => {
        executeAttackAt(tx, ty);
        dBar.classList.add('hidden');
        lastTapInfo.ownerId = -1;
      });
      list.append(bSup, bSig, sigBox, bBreak);
    } else {
      list.append(bSup, bSig, sigBox);
    }

    body.appendChild(list);
  }
}
function handleMapTap(tx, ty) {
  const player = factionMap.get(1);
  if (!player || player.tiles === 0) return;

  const clickedType = mapGrid[ty * MAP_W + tx];
  const clickedOwner = ownerGrid[ty * MAP_W + tx];
  const dBar = document.getElementById('diplo-bar');
  const isMenuOpen = dBar && !dBar.classList.contains('hidden');
  const now = performance.now();

  if (clickedType === LAND && clickedOwner === 1) {
    if (player.attackTroops > 0) {
      player.troops += Math.floor(player.attackTroops * 0.9);
      player.attackTroops = 0; player.targetId = 0;
    }
    lastTapInfo = { type: 'SELF', ownerId: 1, x: tx, y: ty, time: now };
    openContextMenu('SELF', tx, ty, 1);
    return;
  }

  if (clickedType === LAND && clickedOwner === 0) {
    const isFastDouble = isMenuOpen && lastTapInfo.type === 'EMPTY' && (now - lastTapInfo.time < 4000);
    if (isFastDouble) {
      executeAttackAt(tx, ty);
      dBar.classList.add('hidden');
      lastTapInfo.ownerId = -1;
    } else {
      lastTapInfo = { type: 'EMPTY', ownerId: 0, x: tx, y: ty, time: now };
      openContextMenu('EMPTY', tx, ty, 0);
    }
    return;
  }

  if (clickedType === LAND && clickedOwner > 1) {
    const target = factionMap.get(clickedOwner);
    if (!target) return;
    const isFriend = player.allies.has(clickedOwner) || target.teamId === player.teamId;

    if (isFriend) {
      const isFastDouble = isMenuOpen && lastTapInfo.type === 'FRIEND' && lastTapInfo.ownerId === clickedOwner && (now - lastTapInfo.time < 4000);
      if (isFastDouble) {
        const gift = Math.floor(player.troops * (attackPercent / 100));
        if (gift >= 5 && player.troops > gift) {
          player.troops -= gift; target.troops += gift;
          spawnEmote(target.centerX, target.centerY, `💰+${gift}`);
          updateUI();
        }
        dBar.classList.add('hidden');
        lastTapInfo.ownerId = -1;
      } else {
        lastTapInfo = { type: 'FRIEND', ownerId: clickedOwner, x: tx, y: ty, time: now };
        openContextMenu('FRIEND', tx, ty, clickedOwner);
      }
    } else {
      const isFastDouble = isMenuOpen && lastTapInfo.type === 'ENEMY' && lastTapInfo.ownerId === clickedOwner && (now - lastTapInfo.time < 4000);
      if (isFastDouble) {
        executeAttackAt(tx, ty);
        dBar.classList.add('hidden');
        lastTapInfo.ownerId = -1;
      } else {
        lastTapInfo = { type: 'ENEMY', ownerId: clickedOwner, x: tx, y: ty, time: now };
        openContextMenu('ENEMY', tx, ty, clickedOwner);
      }
    }
    return;
  }

  if (clickedType === SEA) {
    const isFastDouble = isMenuOpen && lastTapInfo.type === 'SEA' && (now - lastTapInfo.time < 4000);
    if (isFastDouble) {
      executeAttackAt(tx, ty);
      dBar.classList.add('hidden');
      lastTapInfo.ownerId = -1;
    } else {
      lastTapInfo = { type: 'SEA', ownerId: 0, x: tx, y: ty, time: now };
      openContextMenu('EMPTY', tx, ty, 0);
    }
  }
}

document.getElementById('btn-close-diplo').addEventListener('click', () => {
  document.getElementById('diplo-bar').classList.add('hidden');
  lastTapInfo.ownerId = -1;
});

// === الجزء 6: الذكاء الاصطناعي وتوسع الحدود ===
function updateBotAI(f, dt) {
  if (!f.isBot || f.tiles === 0) return;
  f.aiTimer -= dt;
  if (f.aiTimer > 0) return;

  const cfg = DIFFICULTY_CFG[difficulty] || DIFFICULTY_CFG.easy;
  f.aiTimer = f.isMinor ? (2400 + Math.random() * 2000) : (cfg.aiIntervalMin + Math.random() * cfg.aiIntervalRand);

  if (!f.isMinor && (f.teamId === 1 || f.allies.has(1))) {
    const player = factionMap.get(1);
    if (player && player.tiles > 0 && player.troops < player.tiles * 6 && f.troops > f.tiles * 14 && Math.random() < 0.22) {
      const aid = Math.floor(f.troops * 0.15);
      if (aid >= 25) { f.troops -= aid; player.troops += aid; spawnEmote(player.centerX, player.centerY, '💰+' + aid); return; }
    }
  }

  const minTroops = f.isMinor ? 95 : 150;
  if (f.troops < minTroops || f.attackTroops > f.troops * 0.30) return;

  const pctRange = cfg.sendPctMax - cfg.sendPctMin + 1;
  let pct = f.isMinor ? (6 + Math.floor(Math.random() * 4)) : (cfg.sendPctMin + Math.floor(Math.random() * pctRange));
  if (!f.isMinor && f.troops > f.tiles * 35) pct = Math.max(pct, 25);

  const sendAmount = Math.floor(f.troops * (pct / 100));
  if (sendAmount < 5) return;

  if (!f.isMinor && f.lastAttackerId > 0 && Math.random() < cfg.defendChance) {
    const attacker = factionMap.get(f.lastAttackerId);
    if (attacker && attacker.tiles > 0 && !f.allies.has(attacker.id) && attacker.teamId !== f.teamId) {
      f.troops -= sendAmount; f.attackTroops += sendAmount; f.targetId = attacker.id; f.lastAttackerId = 0; return;
    }
  }

  const neighbors = new Set();
  let hasEmpty = false;
  const dxList = [1, -1, 0, 0], dyList = [0, 0, 1, -1];

  for (let i = 0; i < f.frontier.length; i += 2) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) continue;
    const cx = idx % MAP_W, cy = Math.floor(idx / MAP_W);
    for (let d = 0; d < 4; d++) {
      const nx = cx + dxList[d], ny = cy + dyList[d];
      if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H) {
        const nIdx = ny * MAP_W + nx;
        if (mapGrid[nIdx] === LAND) {
          const own = ownerGrid[nIdx];
          if (own === 0) hasEmpty = true;
          else if (own !== f.id) neighbors.add(own);
        }
      }
    }
  }

  if (hasEmpty) {
    f.troops -= sendAmount; f.attackTroops += sendAmount; f.targetId = 0;
  } else if (neighbors.size > 0) {
    let bestTarget = null, bestScore = -Infinity;
    neighbors.forEach(nid => {
      const enemy = factionMap.get(nid);
      if (enemy && enemy.tiles > 0 && !f.allies.has(nid) && enemy.teamId !== f.teamId) {
        let score = (f.troops - enemy.troops) + (enemy.isMinor ? 800 : 0);
        if (!f.isMinor && enemy.id === 1) score += (cfg.targetPlayerBonus || 0);
        if (score > bestScore) { bestScore = score; bestTarget = enemy; }
      }
    });
    if (bestTarget && (bestTarget.isMinor || f.troops > bestTarget.troops * 1.4 || Math.random() < cfg.aggression)) {
      f.troops -= sendAmount; f.attackTroops += sendAmount; f.targetId = bestTarget.id;
    }
  } else if (!f.isMinor && Math.random() < cfg.shipChance) {
    const pt = findRandomLand(20);
    if (pt && ownerGrid[pt.y * MAP_W + pt.x] !== f.id) {
      const naval = findSmartLandingAndCoast(f, pt.x, pt.y);
      if (naval) {
        f.troops -= sendAmount;
        ships.push({ ownerId: f.id, color: f.color, troops: sendAmount, x: naval.coast.x, y: naval.coast.y, tx: naval.landing.x, ty: naval.landing.y });
      }
    }
  }
}

function expandBorders(f) {
  if (f.attackTroops < 1 || f.tiles === 0) { f.attackTroops = 0; return; }
  const maxSteps = Math.min(Math.ceil(f.attackTroops * 0.50), 75);
  let stepsDone = 0;
  const dxList = [1, -1, 0, 0], dyList = [0, 0, 1, -1];
  const newFrontier = [];

  for (let i = 0; i < f.frontier.length; i++) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) { f.inFrontier[idx] = 0; continue; }

    const cx = idx % MAP_W, cy = Math.floor(idx / MAP_W);
    let hasValidNeighbor = false;

    for (let d = 0; d < 4; d++) {
      const nx = cx + dxList[d], ny = cy + dyList[d];
      if (nx < 0 || nx >= MAP_W || ny < 0 || ny >= MAP_H) continue;
      const nIdx = ny * MAP_W + nx;
      if (mapGrid[nIdx] !== LAND) continue;

      const targetOwner = ownerGrid[nIdx];
      if (targetOwner === f.id) continue;
      hasValidNeighbor = true;

      if (stepsDone < maxSteps && f.attackTroops >= 1) {
        const canAttack = (f.targetId === 0 && targetOwner === 0) || (f.targetId > 0 && targetOwner === f.targetId);
        if (canAttack) {
          if (targetOwner === 0) {
            assignTile(f, nx, ny); f.attackTroops -= 1; stepsDone++;
          } else {
            const enemy = factionMap.get(targetOwner);
            if (enemy && !f.allies.has(enemy.id) && enemy.teamId !== f.teamId) {
              const enemyDensity = enemy.troops / Math.max(enemy.tiles, 1);
              const cost = Math.max(1.0, Math.min(enemyDensity * 0.18, 2.2));
              if (f.attackTroops >= cost) {
                f.attackTroops -= cost;
const dmg = Math.max(cost * 3.5, enemy.troops / Math.max(enemy.tiles, 1));
enemy.troops = Math.max(0, enemy.troops - dmg);

                assignTile(f, nx, ny); stepsDone++;
              } else { f.attackTroops = 0; }
            }
          }
        }
      }
    }
    if (hasValidNeighbor) newFrontier.push(idx);
    else f.inFrontier[idx] = 0;
  }
  f.frontier = newFrontier;
  if (stepsDone === 0) { f.troops += Math.floor(f.attackTroops * 0.8); f.attackTroops = 0; f.targetId = 0; }
}
// === الجزء 7: حلقة التحديث، الفائدة الذكية، وتلوين الخريطة ===
let growthTickTimer = 0;

function updateGame(dt) {
  if (gameState !== 'PLAYING') return;
  const cfg = DIFFICULTY_CFG[difficulty] || DIFFICULTY_CFG.easy;

  for (let i = ships.length - 1; i >= 0; i--) {
    const s = ships[i];
    const dx = s.tx - s.x, dy = s.ty - s.y, dist = Math.hypot(dx, dy);
    if (dist < 1.8) {
      const lx = Math.floor(s.tx), ly = Math.floor(s.ty);
      if (lx >= 0 && lx < MAP_W && ly >= 0 && ly < MAP_H && mapGrid[ly * MAP_W + lx] === LAND) {
        const f = factionMap.get(s.ownerId);
        if (f && f.tiles > 0) {
          const targetOwner = ownerGrid[ly * MAP_W + lx];
          if (targetOwner === 0) { assignTile(f, lx, ly); f.attackTroops += s.troops; f.targetId = 0; }
          else if (targetOwner !== f.id) {
            const enemy = factionMap.get(targetOwner);
            if (enemy && !f.allies.has(enemy.id) && enemy.teamId !== f.teamId) {
              assignTile(f, lx, ly); f.attackTroops += s.troops; f.targetId = enemy.id;
            } else f.troops += s.troops;
          } else f.troops += s.troops;
        }
      }
      ships.splice(i, 1);
    } else {
      const speed = 0.026 * dt;
      s.x += (dx / dist) * speed; s.y += (dy / dist) * speed;
    }
  }

  growthTickTimer += dt;
  const shouldGrow = growthTickTimer >= 650;
  if (shouldGrow) growthTickTimer = 0;

  for (let f of factions) {
    if (f.tiles === 0) continue;
    if (shouldGrow) {
      const savingsBonus = f.troops > f.tiles * 12 ? 1.25 : 1.0;
      const baseGrowth = Math.max(2, Math.floor((f.tiles * 0.14 + f.troops * 0.024) * savingsBonus));
      const finalGrowth = f.isMinor
        ? Math.max(1, Math.floor(baseGrowth * 0.35))
        : (f.isBot ? Math.max(1, Math.floor(baseGrowth * cfg.botGrowthMult)) : baseGrowth);
      const maxCap = Math.max(2500, f.tiles * 120);
      f.troops = Math.min(f.troops + finalGrowth, maxCap);
      f.lastGain = finalGrowth;
    }
    updateBotAI(f, dt);
    if (f.attackTroops > 0) expandBorders(f);
  }
}

function updateMapVisuals() {
  if (!baseImgData) return;
  const imgData = mapCtx.createImageData(MAP_W, MAP_H);
  const dst = imgData.data, src = baseImgData.data;

  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      const idx = y * MAP_W + x, p = idx * 4, own = ownerGrid[idx];
      if (own === 0) {
        dst[p] = src[p]; dst[p + 1] = src[p + 1]; dst[p + 2] = src[p + 2]; dst[p + 3] = 255;
      } else {
        const f = factionMap.get(own);
        if (!f) continue;
        const isBorder = (x > 0 && ownerGrid[idx - 1] !== own && mapGrid[idx - 1] === LAND) ||
                         (x < MAP_W - 1 && ownerGrid[idx + 1] !== own && mapGrid[idx + 1] === LAND) ||
                         (y > 0 && ownerGrid[idx - MAP_W] !== own && mapGrid[idx - MAP_W] === LAND) ||
                         (y < MAP_H - 1 && ownerGrid[idx + MAP_W] !== own && mapGrid[idx + MAP_W] === LAND);
        const isCoast = (x > 0 && mapGrid[idx - 1] === SEA) || (x < MAP_W - 1 && mapGrid[idx + 1] === SEA) ||
                        (y > 0 && mapGrid[idx - MAP_W] === SEA) || (y < MAP_H - 1 && mapGrid[idx + MAP_W] === SEA);

        if (isBorder || isCoast) {
          dst[p] = Math.floor(f.rgb.r * 0.42); dst[p + 1] = Math.floor(f.rgb.g * 0.42); dst[p + 2] = Math.floor(f.rgb.b * 0.42);
        } else {
          dst[p] = Math.floor(src[p] * 0.35 + f.rgb.r * 0.65); dst[p + 1] = Math.floor(src[p + 1] * 0.35 + f.rgb.g * 0.65); dst[p + 2] = Math.floor(src[p + 2] * 0.35 + f.rgb.b * 0.65);
        }
        dst[p + 3] = 255;
      }
    }
  }
  mapCtx.putImageData(imgData, 0, 0);
}
// === الجزء 8: الرسم الهندسي، الأعلام، والاسم الصغير في البداية ===
function formatTroops(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(2) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return Math.floor(n).toString();
}

function render() {
  ctx.fillStyle = '#040d17';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(cam.x, cam.y);
  ctx.scale(cam.zoom, cam.zoom);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(mapCanvas, 0, 0);

  if (gameState === 'SPAWN' && spawnPoint) {
    ctx.beginPath(); ctx.arc(spawnPoint.x, spawnPoint.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f1c40f'; ctx.fill();
    ctx.lineWidth = 1.2; ctx.strokeStyle = '#000'; ctx.stroke();
  }

  for (let s of ships) {
    ctx.beginPath(); ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = s.color; ctx.fill();
    ctx.lineWidth = 0.7; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let f of factions) {
    if (f.tiles < 15 && f.id !== 1) continue;
    if (f.tiles === 0) continue;

    // حساب حجم النص بحيث يظهر اسمك صغيراً وواضحاً من بداية اللعبة
    const radius = Math.sqrt(f.tiles / Math.PI);
    let fontSize = Math.max(3.5, Math.min(radius * 0.42, 22));
    if (f.id === 1 && f.tiles < 60) fontSize = 4.2;
    if (fontSize * cam.zoom < 4.5 && f.id !== 1) continue;

    const showTag = (f.id === 1 || !f.isMinor);
    const numY = showTag ? f.centerY + fontSize * 0.62 : f.centerY;

      if (showTag) {
      const myPower = f.tiles * 10 + f.troops;
      let isLeader = true;
      for (let other of factions) {
        if (other.id !== f.id && other.tiles > 0) {
          const otherPower = other.tiles * 10 + other.troops;
          if (otherPower > myPower) { isLeader = false; break; }
        }
      }

      ctx.font = `900 ${fontSize}px sans-serif`;
      const nameY = f.centerY - fontSize * 0.48;
      ctx.lineWidth = Math.max(0.5, fontSize * 0.14);
      ctx.strokeStyle = 'rgba(0,0,0,0.92)';
      ctx.strokeText(f.name, f.centerX, nameY);
      ctx.fillStyle = f.id === 1 ? '#ffeaa7' : '#ffffff';
      ctx.fillText(f.name, f.centerX, nameY);

      let topOffset = nameY - fontSize * 0.65;

      if (f.flag && FLAG_IMGS[f.flag]) {
        const fw = fontSize * 1.45, fh = fontSize * 0.96;
        const fy = topOffset - fh;
        ctx.drawImage(FLAG_IMGS[f.flag], f.centerX - fw / 2, fy, fw, fh);
        ctx.lineWidth = 0.35; ctx.strokeStyle = '#000';
        ctx.strokeRect(f.centerX - fw / 2, fy, fw, fh);
        topOffset = fy - fontSize * 0.25;
      }

      if (isLeader) {
        ctx.font = `${Math.max(5.5, fontSize * 1.15)}px sans-serif`;
        ctx.fillText('👑', f.centerX, topOffset - fontSize * 0.45);
      }
    }


    const numFont = fontSize * (showTag ? 0.85 : 1.0);
    ctx.font = `700 ${numFont}px monospace`;
    const numStr = formatTroops(f.troops);
    ctx.lineWidth = Math.max(0.45, numFont * 0.14);
    ctx.strokeStyle = 'rgba(0,0,0,0.92)';
    ctx.strokeText(numStr, f.centerX, numY);
    ctx.fillStyle = f.id === 1 ? '#55efc4' : '#e0f7fa';
    ctx.fillText(numStr, f.centerX, numY);
  }

  const now = performance.now();
  for (let i = emotes.length - 1; i >= 0; i--) {
    const em = emotes[i], age = now - em.born;
    if (age > 2600) { emotes.splice(i, 1); continue; }
    ctx.globalAlpha = 1 - (age / 2600);
    ctx.font = 'bold 11px sans-serif';
    ctx.lineWidth = 2; ctx.strokeStyle = '#000';
    ctx.strokeText(em.text, em.x, em.y - (age * 0.014));
    ctx.fillStyle = '#fff';
    ctx.fillText(em.text, em.x, em.y - (age * 0.014));
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
// === الجزء 9: واجهة المعلومات وجدول الصدارة بالأعلام ===
function updateUI() {
  const player = factionMap.get(1);
  if (!player) return;

  const pct = totalLandTiles > 0 ? ((player.tiles / totalLandTiles) * 100).toFixed(1) : '0.0';
  const elPct = document.getElementById('hud-pct');
  if (elPct) elPct.textContent = pct + '%';

  const sendCount = Math.floor(player.troops * (attackPercent / 100));
  const elSlTxt = document.getElementById('slider-text');
  if (elSlTxt) elSlTxt.textContent = `${formatTroops(sendCount)} (${attackPercent}%)`;

  const elSlFill = document.getElementById('slider-fill');
  if (elSlFill) elSlFill.style.width = attackPercent + '%';

  const elTrk = document.getElementById('hud-troops');
  if (elTrk) elTrk.textContent = `${formatTroops(player.troops)} (+${formatTroops(player.lastGain)})`;

  const activeFactions = factions.filter(f => f.tiles > 0).sort((a, b) => b.tiles - a.tiles);
  const enemiesCount = activeFactions.filter(f => f.id !== 1 && f.teamId !== player.teamId && !player.allies.has(f.id)).length;
  const elBots = document.getElementById('hud-bots');
  if (elBots) elBots.textContent = enemiesCount;

  const lbList = document.getElementById('lb-list');
  if (lbList) {
    lbList.innerHTML = '';
    activeFactions.slice(0, 5).forEach((f, idx) => {
      const fPct = totalLandTiles > 0 ? ((f.tiles / totalLandTiles) * 100).toFixed(1) : '0.0';
      const row = document.createElement('div');
      row.className = 'lb-row';
      row.style.color = f.id === 1 ? '#f1c40f' : '#ffffff';

      const nameSpan = document.createElement('span');
      nameSpan.style.cssText = 'display:flex;align-items:center;gap:4px;overflow:hidden;';
      if (f.flag && FLAGS_SVG[f.flag]) {
        const fImg = document.createElement('img');
        fImg.src = getFlagDataUrl(f.flag);
        fImg.style.cssText = 'width:15px;height:10px;border-radius:1px;flex-shrink:0;';
        nameSpan.appendChild(fImg);
      }
      const txtNode = document.createElement('span');
      txtNode.textContent = `${idx + 1}. ${f.name.slice(0, 9)}`;
      nameSpan.appendChild(txtNode);

      const pctSpan = document.createElement('span');
      pctSpan.textContent = fPct + '%';
      row.append(nameSpan, pctSpan);
      lbList.appendChild(row);
    });
  }

  if (pieCtx) {
    pieCtx.clearRect(0, 0, 44, 44);
    let startAngle = -Math.PI / 2;
    const topSlice = activeFactions.slice(0, 10);
    let usedTiles = 0;

    topSlice.forEach(f => {
      const sliceAngle = (f.tiles / Math.max(totalLandTiles, 1)) * Math.PI * 2;
      pieCtx.beginPath(); pieCtx.moveTo(22, 22);
      pieCtx.arc(22, 22, 20, startAngle, startAngle + sliceAngle);
      pieCtx.closePath(); pieCtx.fillStyle = f.color; pieCtx.fill();
      startAngle += sliceAngle; usedTiles += f.tiles;
    });

    const remTiles = Math.max(0, totalLandTiles - usedTiles);
    if (remTiles > 0) {
      const remAngle = (remTiles / Math.max(totalLandTiles, 1)) * Math.PI * 2;
      pieCtx.beginPath(); pieCtx.moveTo(22, 22);
      pieCtx.arc(22, 22, 20, startAngle, startAngle + remAngle);
      pieCtx.closePath(); pieCtx.fillStyle = '#34495e'; pieCtx.fill();
    }
  }

    if (gameState === 'PLAYING') {
    const numPct = parseFloat(pct);
    if (player.tiles === 0) endGame(false);
    else if ((enemiesCount === 0 && activeFactions.length > 0) || numPct >= 98.0) endGame(true);
  }
}

function endGame(isWin) {
  gameState = 'GAMEOVER';
  const modal = document.getElementById('gameover-modal');
  const title = document.getElementById('go-title');
  const desc = document.getElementById('go-desc');
  const player = factionMap.get(1);
  if (title) { title.textContent = isWin ? t('win') : t('lose'); title.style.color = isWin ? '#2ecc71' : '#e74c3c'; }
  if (desc) {
    const pct = player && totalLandTiles > 0 ? ((player.tiles / totalLandTiles) * 100).toFixed(1) : '0.0';
    desc.textContent = `${t('ctrl')} ${pct}%`;
  }
  if (modal) modal.classList.remove('hidden');
}
// === الجزء 10: أزرار التحكم، تقريب الكاميرا، وحلقة التشغيل ===
function focusCameraOnSpawn(pt) {
  if (!pt) return;
  cam.zoom = Math.min(cam.maxZoom, Math.max(cam.minZoom, 3.2));
  cam.x = (canvas.width / 2) - (pt.x * cam.zoom);
  cam.y = (canvas.height / 2) - (pt.y * cam.zoom);
}

function showBattleControls(show) {
  const ids = ['hud', 'zoom-box', 'bottom-bar', 'btn-open-comms'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', !show);
  });
  const dBar = document.getElementById('diplo-bar');
  if (dBar && !show) dBar.classList.add('hidden');
}

function beginActualMatch(remotePlayers = []) {
  const sMsg = document.getElementById('spawn-msg');
  if (sMsg) sMsg.classList.add('hidden');
  initBattle(remotePlayers);
  gameState = 'PLAYING';
  showBattleControls(true);
  refreshFlagIcons();
  focusCameraOnSpawn(spawnPoint);
  updateUI();
}

async function startMatchFlow() {
  if (!spawnPoint) return;
  if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) {
    beginActualMatch([]);
    return;
  }

  const txt = document.getElementById('txt-spawn');
  const btn = document.getElementById('btn-start-now');
  if (btn) btn.classList.add('hidden');

  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const roomKey = `${gameMode}_${selectedMapType}`;
  const myId = 'p_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
  const myData = {
    id: myId,
    name: playerName,
    color: localStorage.getItem('tp_player_color') || playerColor,
    flag: playerFlag || '',
    spawn: spawnPoint,
    ts: Date.now()
  };

  try {
    await fetch(`${dbUrl}/rooms/${roomKey}/${myId}.json`, {
      method: 'PUT',
      body: JSON.stringify(myData)
    });
  } catch (e) {
    beginActualMatch([]);
    return;
  }

  let left = ONLINE_CONFIG.waitSeconds || 12;
  let foundPlayers = [];

  const timer = setInterval(async () => {
    if (left % 2 === 0) {
      try {
        const res = await fetch(`${dbUrl}/rooms/${roomKey}.json`);
        const data = await res.json();
        if (data) {
          const now = Date.now();
          foundPlayers = Object.values(data).filter(
            p => p && p.id !== myId && (now - p.ts) < 25000
          );
        }
      } catch (e) {}
    }

    if (txt) {
      const countText = foundPlayers.length > 0 ? ` | تم العثور على ${foundPlayers.length} لاعب!` : '';
      txt.textContent = `جاري البحث عن لاعبين أونلاين... (${left}s)${countText}`;
    }

    left--;
    if (left < 0) {
      clearInterval(timer);
      fetch(`${dbUrl}/rooms/${roomKey}/${myId}.json`, { method: 'DELETE' }).catch(() => {});
      beginActualMatch(foundPlayers);
    }
  }, 1000);
}


document.querySelectorAll('.color-btn, [data-color]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.color-btn, [data-color]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    playerColor = btn.dataset.color || '#2ecc71';
    localStorage.setItem('tp_player_color', playerColor);
  });
});

document.querySelectorAll('[data-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameMode = btn.dataset.mode || 'br';
  });
});

document.querySelectorAll('[data-map]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-map]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedMapType = btn.dataset.map || 'arab';
  });
});

document.querySelectorAll('[data-diff]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    difficulty = btn.dataset.diff || 'easy';
  });
});

const langSel = document.getElementById('sel-lang');
if (langSel) {
  langSel.addEventListener('change', () => { currentLang = langSel.value; applyLanguage(); });
}

const btnPlay = document.getElementById('btn-play');
if (btnPlay) {
  btnPlay.addEventListener('click', () => {
    const inp = document.getElementById('inp-name');
    playerName = (inp && inp.value.trim()) ? inp.value.trim() : 'user';
    localStorage.setItem('tp_player_name', playerName);
    generateMap();
    centerCamera();
    spawnPoint = null;
    gameState = 'SPAWN';

    const lobby = document.getElementById('lobby-screen') || document.getElementById('lobby');
    if (lobby) lobby.classList.add('hidden');
    showBattleControls(false);

    const zBox = document.getElementById('zoom-box');
    if (zBox) zBox.classList.remove('hidden');

    const sMsg = document.getElementById('spawn-msg');
    const bStart = document.getElementById('btn-start-now');
    if (sMsg) sMsg.classList.remove('hidden');
    if (bStart) bStart.classList.add('hidden');
  });
}

const btnStartNow = document.getElementById('btn-start-now');
if (btnStartNow) btnStartNow.addEventListener('click', startMatchFlow);

const zIn = document.getElementById('z-in');
if (zIn) zIn.addEventListener('click', () => {
  const nz = Math.min(cam.maxZoom, cam.zoom * 1.35);
  cam.x = canvas.width / 2 - (canvas.width / 2 - cam.x) * (nz / cam.zoom);
  cam.y = canvas.height / 2 - (canvas.height / 2 - cam.y) * (nz / cam.zoom);
  cam.zoom = nz;
});

const zOut = document.getElementById('z-out');
if (zOut) zOut.addEventListener('click', () => {
  const nz = Math.max(cam.minZoom, cam.zoom / 1.35);
  cam.x = canvas.width / 2 - (canvas.width / 2 - cam.x) * (nz / cam.zoom);
  cam.y = canvas.height / 2 - (canvas.height / 2 - cam.y) * (nz / cam.zoom);
  cam.zoom = nz;
});

const sliderTrack = document.getElementById('slider-track');
if (sliderTrack) {
  const setPctFromEvent = (clientX) => {
    const rect = sliderTrack.getBoundingClientRect();
    let ratio = (clientX - rect.left) / rect.width;
    if (document.documentElement.dir === 'rtl') ratio = 1 - ratio;
    attackPercent = Math.max(1, Math.min(100, Math.round(ratio * 100)));
    updateUI();
  };
  sliderTrack.addEventListener('touchstart', (e) => setPctFromEvent(e.touches[0].clientX), { passive: true });
  sliderTrack.addEventListener('touchmove', (e) => setPctFromEvent(e.touches[0].clientX), { passive: true });
  sliderTrack.addEventListener('click', (e) => setPctFromEvent(e.clientX));
}

const btnMinus = document.getElementById('btn-pct-minus');
if (btnMinus) btnMinus.addEventListener('click', () => { attackPercent = Math.max(1, attackPercent - 5); updateUI(); });

const btnPlus = document.getElementById('btn-pct-plus');
if (btnPlus) btnPlus.addEventListener('click', () => { attackPercent = Math.min(100, attackPercent + 5); updateUI(); });

function backToLobby() {
  gameState = 'MENU';
  showBattleControls(false);
  const sMsg = document.getElementById('spawn-msg'); if (sMsg) sMsg.classList.add('hidden');
  const goMod = document.getElementById('gameover-modal'); if (goMod) goMod.classList.add('hidden');
  const lobby = document.getElementById('lobby-screen') || document.getElementById('lobby');
  if (lobby) lobby.classList.remove('hidden');
}

const btnExit = document.getElementById('btn-exit');
if (btnExit) btnExit.addEventListener('click', backToLobby);

const btnGoLobby = document.getElementById('btn-go-lobby');
if (btnGoLobby) btnGoLobby.addEventListener('click', backToLobby);

let lastFrameTime = performance.now(), visualTimer = 0;
function gameLoop(now) {
  const dt = Math.min(now - lastFrameTime, 100);
  lastFrameTime = now;

  if (gameState === 'PLAYING') {
    updateGame(dt);
    visualTimer += dt;
    if (visualTimer >= 90) {
      visualTimer = 0;
      updateMapVisuals();
      updateUI();
    }
  }
  render();
  requestAnimationFrame(gameLoop);
}

resizeCanvas();
applyLanguage();
requestAnimationFrame(gameLoop);
// === ذكاء البطل (90ث) الأصلي ===
(function setupChampionAI() {
  let autoActive = false, autoEndTime = 0, shipCooldown = 0;

  const btnAuto = document.createElement('button');
  btnAuto.id = 'btn-autopilot';
  btnAuto.textContent = '👑 ذكاء البطل (90ث)';
  btnAuto.style.cssText = 'position:fixed;top:68px;left:12px;z-index:9998;padding:6px 12px;background:#1e272e;color:#f1c40f;border:1.5px solid #f1c40f;border-radius:8px;font-weight:bold;font-size:13px;display:none;box-shadow:0 3px 10px rgba(0,0,0,0.6);';
  document.body.appendChild(btnAuto);

  btnAuto.addEventListener('click', () => {
    autoActive = !autoActive;
    if (autoActive) {
      autoEndTime = performance.now() + 90000;
      btnAuto.style.background = '#27ae60'; btnAuto.style.color = '#ffffff';
    } else {
      btnAuto.style.background = '#1e272e'; btnAuto.style.color = '#f1c40f'; btnAuto.textContent = '👑 ذكاء البطل (90ث)';
    }
  });

  function findBackdoorNavalTarget(player) {
    let bestPt = null, maxDist = -1;
    for (let i = 0; i < 80; i++) {
      const rx = 15 + Math.floor(Math.random() * (MAP_W - 30));
      const ry = 15 + Math.floor(Math.random() * (MAP_H - 30));
      const idx = ry * MAP_W + rx;
      if (mapGrid[idx] !== LAND) continue;
      const own = ownerGrid[idx];
      if (own === player.id) continue;
      if (own === 0) return { x: rx, y: ry };
      const enemy = factionMap.get(own);
      if (enemy && enemy.tiles > 0 && !player.allies.has(own) && enemy.teamId !== player.teamId) {
        const d = Math.hypot(rx - player.centerX, ry - player.centerY);
        if (d > maxDist) { maxDist = d; bestPt = { x: rx, y: ry }; }
      }
    }
    return bestPt;
  }

  setInterval(() => {
    if (gameState !== 'PLAYING') { btnAuto.style.display = 'none'; autoActive = false; return; }
    btnAuto.style.display = 'block';
    if (!autoActive) return;

    const now = performance.now(), remaining = Math.ceil((autoEndTime - now) / 1000);
    if (remaining <= 0) {
      autoActive = false; btnAuto.style.background = '#1e272e'; btnAuto.style.color = '#f1c40f';
      btnAuto.textContent = '👑 ذكاء البطل (90ث)'; return;
    }
    btnAuto.textContent = `👑 البطل (${remaining}ث)`;

    const player = factionMap.get(1);
    if (!player || player.tiles === 0 || player.attackTroops > player.troops * 0.18) return;

    let hasEmpty = false, minorTarget = null, weakestMajor = null;
    const neighbors = new Set(), dxList = [1, -1, 0, 0], dyList = [0, 0, 1, -1];

    for (let i = 0; i < player.frontier.length; i++) {
      const idx = player.frontier[i];
      if (ownerGrid[idx] !== 1) continue;
      const cx = idx % MAP_W, cy = Math.floor(idx / MAP_W);
      for (let d = 0; d < 4; d++) {
        const nx = cx + dxList[d], ny = cy + dyList[d];
        if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H) {
          const nIdx = ny * MAP_W + nx;
          if (mapGrid[nIdx] === LAND) {
            const own = ownerGrid[nIdx];
            if (own === 0) hasEmpty = true;
            else if (own !== 1) {
              neighbors.add(own);
              const enemy = factionMap.get(own);
              if (enemy && enemy.tiles > 0 && !player.allies.has(own) && enemy.teamId !== player.teamId) {
                if (enemy.isMinor) { if (!minorTarget || enemy.troops < minorTarget.troops) minorTarget = enemy; }
                else { if (!weakestMajor || enemy.troops < weakestMajor.troops) weakestMajor = enemy; }
              }
            }
          }
        }
      }
    }

    if (hasEmpty && player.troops > 65) {
      const send = Math.floor(player.troops * 0.19);
      player.troops -= send; player.attackTroops += send; player.targetId = 0; return;
    }

    if (minorTarget && player.troops > minorTarget.troops * 1.8 && player.troops > player.tiles * 7) {
      const send = Math.floor(player.troops * 0.18);
      player.troops -= send; player.attackTroops += send; player.targetId = minorTarget.id; return;
    }

    const activeEnemiesCount = factions.filter(f => f.tiles > 0 && !f.isMinor && f.teamId !== player.teamId).length;
    if (gameMode === 'br' && activeEnemiesCount > 2 && player.allies.size < 2) {
      for (let nid of neighbors) {
        const nb = factionMap.get(nid);
        if (nb && !nb.isMinor && !player.allies.has(nid) && nb.troops >= player.troops * 0.9) {
          player.allies.add(nid); nb.allies.add(1); spawnEmote(nb.centerX, nb.centerY, '🤝'); break;
        }
      }
    } else if (activeEnemiesCount <= 1 && player.allies.size > 0) player.allies.clear();

    if (weakestMajor) {
      const maxCap = Math.max(2500, player.tiles * 120);
      const isOverwhelming = player.troops > weakestMajor.troops * 1.35 && player.troops > player.tiles * 13;
      const isEndgamePush = player.troops > maxCap * 0.70;
      if (isOverwhelming || isEndgamePush) {
        const send = Math.floor(player.troops * 0.32);
        player.troops -= send; player.attackTroops += send; player.targetId = weakestMajor.id; return;
      }
    }

    if (now > shipCooldown && ships.length < 3 && player.troops > player.tiles * 14) {
      const backTarget = findBackdoorNavalTarget(player);
      if (backTarget) {
        const naval = findSmartLandingAndCoast(player, backTarget.x, backTarget.y);
        if (naval) {
          const send = Math.floor(player.troops * 0.16);
          if (send >= 40) {
            player.troops -= send;
            ships.push({ ownerId: 1, color: player.color, troops: send, x: naval.coast.x, y: naval.coast.y, tx: naval.landing.x, ty: naval.landing.y });
            shipCooldown = now + 3500;
          }
        }
      }
    }
  }, 340);
})();
document.querySelectorAll('[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentLang = btn.dataset.lang || 'auto';
    applyLanguage();
  });
});
// === تحسين شكل ومكان زر بدء اللعب الآن ===
(function styleSpawnUI() {
  const sMsg = document.getElementById('spawn-msg');
  const bSt = document.getElementById('btn-start-now');
  if (sMsg) {
    sMsg.style.cssText = 'position:fixed;bottom:28px;top:auto;left:50%;transform:translateX(-50%);width:88vw;max-width:360px;background:rgba(8,22,36,0.95);border:1.5px solid #38bdf8;border-radius:14px;padding:12px;text-align:center;z-index:95;box-shadow:0 8px 25px rgba(0,0,0,0.85);';
  }
  if (bSt) {
    bSt.style.cssText = 'margin-top:10px;width:100%;padding:12px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#ffffff;border:none;border-radius:10px;font-weight:900;font-size:16px;box-shadow:0 4px 15px rgba(34,197,94,0.45);cursor:pointer;';
  }
})();
// === تحسين شكل ومكان زر بدء اللعب الآن ===
(function styleSpawnUI() {
  const sMsg = document.getElementById('spawn-msg');
  const bSt = document.getElementById('btn-start-now');
  if (sMsg) {
    sMsg.style.cssText = 'position:fixed;bottom:28px;top:auto;left:50%;transform:translateX(-50%);width:88vw;max-width:360px;background:rgba(8,22,36,0.95);border:1.5px solid #38bdf8;border-radius:14px;padding:12px;text-align:center;z-index:95;box-shadow:0 8px 25px rgba(0,0,0,0.85);';
  }
    if (bSt) {
    bSt.style.cssText = 'margin-top:10px;width:100%;padding:12px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#ffffff;border:none;border-radius:10px;font-weight:900;font-size:16px;box-shadow:0 4px 15px rgba(34,197,94,0.45);cursor:pointer;';
  }
})();
// === تثبيت اتجاه الشريط السفلي (LTR) ورفعه فوق مساحة الإعلانات ===
(function fixBottomBarAndAdsSpace() {
  const bBar = document.getElementById('bottom-bar');
  const dBar = document.getElementById('diplo-bar');
  const sMsg = document.getElementById('spawn-msg');
  const track = document.getElementById('slider-track');

  if (bBar) {
    bBar.style.bottom = '65px';
    bBar.style.direction = 'ltr';
  }
  if (dBar) {
    dBar.style.bottom = '165px';
  }
  if (sMsg) {
    sMsg.style.bottom = '75px';
  }

  if (track) {
    const newTrack = track.cloneNode(true);
    track.parentNode.replaceChild(newTrack, track);
    const updateFromTouch = (clientX) => {
      const rect = newTrack.getBoundingClientRect();
      const ratio = (clientX - rect.left) / rect.width;
      attackPercent = Math.max(1, Math.min(100, Math.round(ratio * 100)));
      updateUI();
    };
    newTrack.addEventListener('touchstart', (e) => updateFromTouch(e.touches[0].clientX), { passive: true });
    newTrack.addEventListener('touchmove', (e) => updateFromTouch(e.touches[0].clientX), { passive: true });
    newTrack.addEventListener('click', (e) => updateFromTouch(e.clientX));
  }
})();
// === إصلاح التمرير بالوضع الأفقي + دخول المعركة + ترجمة زر العلم بأمان ===
try {
  const menuEl = document.querySelector('.overlay, #lobby-screen, #lobby');
  if (menuEl) {
    menuEl.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
  }

  document.getElementById('btn-play')?.addEventListener('click', () => {
    document.querySelectorAll('.overlay').forEach(el => el.classList.add('hidden'));
  });
  document.getElementById('btn-exit')?.addEventListener('click', () => {
    document.querySelectorAll('.overlay').forEach(el => el.classList.remove('hidden'));
  });
  document.getElementById('btn-go-lobby')?.addEventListener('click', () => {
    document.querySelectorAll('.overlay').forEach(el => el.classList.remove('hidden'));
  });

  const translateFlagBtn = () => {
    const span = document.querySelector('#lobby-flag-btn span');
    if (!span) return;
    const lang = (typeof getLangCode === 'function' ? getLangCode() : 'ar');
    const hasFlag = !!localStorage.getItem('tp_player_flag');
    if (lang === 'tr') span.textContent = hasFlag ? 'Bayrağı Değiştir' : 'Ülke Bayrağı Seç';
    else if (lang === 'en') span.textContent = hasFlag ? 'Change Flag' : 'Choose Country Flag';
    else span.textContent = hasFlag ? 'تغيير العلم' : 'اختر علم الدولة';
  };

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(translateFlagBtn, 30));
  });
  setTimeout(translateFlagBtn, 50);
} catch (e) {}
// === السحب العمودي الصحيح (من الأسفل للأعلى) + الشفافية التلقائية بعد 3 ثوانٍ ===
try {
  const bBar = document.getElementById('bottom-bar');
  let fadeTimer = null;
  const wakeBar = () => {
    if (!bBar) return;
    bBar.classList.add('bar-active');
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => bBar.classList.remove('bar-active'), 3000);
  };

  if (bBar) {
    bBar.addEventListener('touchstart', wakeBar, { passive: true });
    bBar.addEventListener('click', wakeBar);
  }

  const vTrack = document.getElementById('slider-track');
  if (vTrack) {
    const cleanTrack = vTrack.cloneNode(true);
    vTrack.parentNode.replaceChild(cleanTrack, vTrack);

    const updateVerticalSlider = (clientY) => {
      wakeBar();
      const rect = cleanTrack.getBoundingClientRect();
      // حساب النسبة من الأسفل (0%) إلى الأعلى (100%)
      const ratio = (rect.bottom - clientY) / rect.height;
      attackPercent = Math.max(1, Math.min(100, Math.round(ratio * 100)));
      updateUI();
    };

    cleanTrack.addEventListener('touchstart', (e) => { e.stopPropagation(); updateVerticalSlider(e.touches[0].clientY); }, { passive: true });
    cleanTrack.addEventListener('touchmove', (e) => { e.stopPropagation(); updateVerticalSlider(e.touches[0].clientY); }, { passive: true });
    cleanTrack.addEventListener('click', (e) => { e.stopPropagation(); updateVerticalSlider(e.clientY); });
  }

  const origUpdateUI = updateUI;
  updateUI = function() {
    origUpdateUI();
    const fill = document.getElementById('slider-fill');
    if (fill) {
      fill.style.top = 'auto';
      fill.style.bottom = '0px';
      fill.style.width = '100%';
      fill.style.height = attackPercent + '%';
    }
  };
  updateUI();
} catch (err) {}
// === نظام الرتب الأسبوعي وعرض أبطال الأسبوع الماضي لجميع اللاعبين ===
try {
  (function setupWeeklyChampions() {
    const DB_URL = (ONLINE_CONFIG && ONLINE_CONFIG.databaseURL ? ONLINE_CONFIG.databaseURL : 'https://firebaseio.com').replace(/\/$/, '');

    // حساب معرف الأسبوع الحالي والأسبوع الماضي بتوقيت UTC
    function getWeekKeys() {
      const now = new Date();
      const getKey = (d) => {
        const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
        const dayNum = date.getUTCDay() || 7;
        date.setUTCDate(date.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
        const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
        return `${date.getUTCFullYear()}_W${String(weekNo).padStart(2, '0')}`;
      };
      const prev = new Date(now.getTime() - 7 * 86400000);
      return { current: getKey(now), last: getKey(prev) };
    }

    // معرف فريد لكل لاعب محفوظ على جهازه
    let uid = localStorage.getItem('ew_player_uid');
    if (!uid) {
      uid = 'u_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
      localStorage.setItem('ew_player_uid', uid);
    }

    const TITLES = {
      ar: {
        header: '🏆 أبطال الأسبوع الماضي',
        curBtn: '📊 ترتيب هذا الأسبوع',
        empty: 'لا يوجد أبطال مسجلون للأسبوع الماضي بعد — كن أولهم!',
        pts: 'نقطة',
        ranks: ['🥇 الإمبراطور الأعلى', '🥈 السلطان الفاتح', '🥉 القائد المارشال']
      },
      tr: {
        header: '🏆 Geçen Haftanın Şampiyonları',
        curBtn: '📊 Bu Haftanın Sıralaması',
        empty: 'Geçen hafta için kayıtlı şampiyon yok — ilk sen ol!',
        pts: 'Puan',
        ranks: ['🥇 Yüce İmparator', '🥈 Büyük Fatih', '🥉 Savaş Mareşali']
      },
      en: {
        header: '🏆 Last Week Champions',
        curBtn: '📊 This Week Ranking',
        empty: 'No champions recorded for last week yet — be the first!',
        pts: 'pts',
        ranks: ['🥇 Supreme Emperor', '🥈 Grand Conqueror', '🥉 War Marshal']
      }
    };

    let showingLastWeek = true;
    let cachedLast = [], cachedCurrent = [];

    // إنشاء صندوق عرض الأبطال في اللوبي أسفل زر الدخول
    const playBtn = document.getElementById('btn-play');
    if (playBtn && playBtn.parentElement && !document.getElementById('weekly-champions-box')) {
      const box = document.createElement('div');
      box.id = 'weekly-champions-box';
      box.style.cssText = 'margin-top:14px;padding:10px;background:rgba(6,18,30,0.92);border:1.5px solid #f1c40f;border-radius:10px;text-align:center;';

      const topRow = document.createElement('div');
      topRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;';

      const titleEl = document.createElement('div');
      titleEl.id = 'wc-title';
      titleEl.style.cssText = 'color:#f1c40f;font-weight:900;font-size:13px;';

      const toggleBtn = document.createElement('button');
      toggleBtn.id = 'wc-toggle';
      toggleBtn.type = 'button';
      toggleBtn.style.cssText = 'padding:4px 8px;background:#0f2940;color:#38bdf8;border:1px solid #38bdf8;border-radius:6px;font-size:11px;font-weight:bold;cursor:pointer;';
      toggleBtn.addEventListener('click', () => {
        showingLastWeek = !showingLastWeek;
        renderChampionsList();
      });

      topRow.append(titleEl, toggleBtn);
      const listEl = document.createElement('div');
      listEl.id = 'wc-list';
      listEl.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

      box.append(topRow, listEl);
      playBtn.parentElement.appendChild(box);
    }

    function renderChampionsList() {
      const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
      const dict = TITLES[lang] || TITLES.en;
      const titleEl = document.getElementById('wc-title');
      const toggleBtn = document.getElementById('wc-toggle');
      const listEl = document.getElementById('wc-list');
      if (!listEl) return;

      if (titleEl) titleEl.textContent = showingLastWeek ? dict.header : dict.curBtn;
      if (toggleBtn) toggleBtn.textContent = showingLastWeek ? dict.curBtn : dict.header;

      const items = (showingLastWeek ? cachedLast : cachedCurrent).slice(0, 3);
      listEl.innerHTML = '';

      if (items.length === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.style.cssText = 'color:#94a3b8;font-size:12px;padding:6px;';
        emptyDiv.textContent = dict.empty;
        listEl.appendChild(emptyDiv);
        return;
      }

      const borderColors = ['#f1c40f', '#cbd5e1', '#d97706'];
      items.forEach((p, i) => {
        const row = document.createElement('div');
        row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:#0b2236;border-left:3px solid ${borderColors[i]};border-radius:6px;font-size:12px;`;

        const left = document.createElement('div');
        left.style.cssText = 'display:flex;align-items:center;gap:6px;overflow:hidden;';
        if (p.flag && typeof getFlagDataUrl === 'function' && FLAGS_DATA[p.flag]) {
          const img = document.createElement('img');
          img.src = getFlagDataUrl(p.flag);
          img.style.cssText = 'width:20px;height:13px;border-radius:2px;flex-shrink:0;';
          left.appendChild(img);
        }
        const info = document.createElement('div');
        info.style.cssText = 'text-align:start;line-height:1.25;';
        info.innerHTML = `<div style="color:#fff;font-weight:bold;">${(p.name || 'Player').slice(0, 14)}</div><div style="color:${borderColors[i]};font-size:10px;">${dict.ranks[i]}</div>`;
        left.appendChild(info);

        const right = document.createElement('div');
        right.style.cssText = 'color:#55efc4;font-weight:bold;font-family:monospace;white-space:nowrap;';
        right.textContent = `${p.score || 0} ${dict.pts}`;

        row.append(left, right);
        listEl.appendChild(row);
      });
    }

    async function loadChampionsData() {
      const weeks = getWeekKeys();
      try {
        const [resLast, resCur] = await Promise.all([
          fetch(`${DB_URL}/weekly_ranks/${weeks.last}.json`),
          fetch(`${DB_URL}/weekly_ranks/${weeks.current}.json`)
        ]);
        const dataLast = await resLast.json();
        const dataCur = await resCur.json();
        cachedLast = dataLast ? Object.values(dataLast).sort((a, b) => (b.score || 0) - (a.score || 0)) : [];
        cachedCurrent = dataCur ? Object.values(dataCur).sort((a, b) => (b.score || 0) - (a.score || 0)) : [];
      } catch (e) {}
      renderChampionsList();
    }

    async function submitWinScore() {
      const weeks = getWeekKeys();
      const diffPoints = { easy: 10, medium: 25, hard: 50, vhard: 100, extreme: 200 };
      const earned = diffPoints[difficulty] || 15;
      try {
        const url = `${DB_URL}/weekly_ranks/${weeks.current}/${uid}.json`;
        const res = await fetch(url);
        const existing = await res.json();
        const newScore = ((existing && existing.score) ? existing.score : 0) + earned;
        await fetch(url, {
          method: 'PUT',
          body: JSON.stringify({
            name: playerName || 'user',
            flag: playerFlag || '',
            score: newScore,
            updatedAt: Date.now()
          })
        });
        loadChampionsData();
      } catch (e) {}
    }

    // ربط تسجيل النقاط تلقائياً عند الفوز في نهاية المعركة
    const origEndGame = endGame;
    endGame = function(isWin) {
      origEndGame(isWin);
      if (isWin) submitWinScore();
    };

    document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setTimeout(renderChampionsList, 40)));
    loadChampionsData();
  })();
} catch (err) {}
// === ترجمة جميع نصوص المعركة الداخلية وقائمة التفاعل للتركية والإنجليزية والعربية ===
try {
  (function translateBattleTexts() {
    const DICT = {
      ar: {
        searching: (s, c) => `جاري البحث عن لاعبين أونلاين... (${s}s)${c > 0 ? ` | تم العثور على ${c} لاعب!` : ''}`,
        aiIdle: '👑 ذكاء البطل (90ث)',
        aiRun: (s) => `👑 البطل (${s}ث)`,
        myLand: (n) => `🏳️ بلدي (${n})`,
        tabFlags: '🏳️ الأعلام',
        tabFaces: '😀 تعابير الوجه',
        emptyLand: '🏜️ أرض فارغة (اضغط ثانية للهجوم)',
        atkBtn: (p) => `⚔️ هجوم (${p}%)`,
        enemyTitle: (n) => `⚔️ العدو: ${n}`,
        allyBtn: '🤝 إرسال طلب تحالف',
        sigBtn: '🔥 قائمة إشارات',
        friendTitle: (n) => `🤝 صديق / حليف: ${n}`,
        supBtn: (p) => `💰 إرسال دعم (${p}%)`,
        breakBtn: (p) => `⚔️ هجوم وإلغاء التحالف (${p}%)`,
        allyOk: '🤝 تم التحالف',
        allyNo: '❌ رفض التحالف',
        allyBreak: '💔 إلغاء التحالف!',
        lowTroops: '⚠️ جنود غير كافين'
      },
      tr: {
        searching: (s, c) => `Çevrimiçi oyuncu aranıyor... (${s}s)${c > 0 ? ` | ${c} oyuncu bulundu!` : ''}`,
        aiIdle: '👑 Şampiyon AI (90s)',
        aiRun: (s) => `👑 Şampiyon (${s}s)`,
        myLand: (n) => `🏳️ Ülkem (${n})`,
        tabFlags: '🏳️ Bayraklar',
        tabFaces: '😀 İfadeler',
        emptyLand: '🏜️ Boş Arazi (Saldırmak için tekrar dokun)',
        atkBtn: (p) => `⚔️ Saldır (${p}%)`,
        enemyTitle: (n) => `⚔️ Düşman: ${n}`,
        allyBtn: '🤝 İttifak Teklifi Gönder',
        sigBtn: '🔥 İşaretler',
        friendTitle: (n) => `🤝 Müttefik: ${n}`,
        supBtn: (p) => `💰 Destek Gönder (${p}%)`,
        breakBtn: (p) => `⚔️ İttifakı Boz ve Saldır (${p}%)`,
        allyOk: '🤝 İttifak Kuruldu',
        allyNo: '❌ İttifak Reddedildi',
        allyBreak: '💔 İttifak Bozuldu!',
        lowTroops: '⚠️ Yetersiz Asker'
      },
      en: {
        searching: (s, c) => `Searching online players... (${s}s)${c > 0 ? ` | Found ${c} player(s)!` : ''}`,
        aiIdle: '👑 Champion AI (90s)',
        aiRun: (s) => `👑 Champion (${s}s)`,
        myLand: (n) => `🏳️ My Land (${n})`,
        tabFlags: '🏳️ Flags',
        tabFaces: '😀 Emotes',
        emptyLand: '🏜️ Empty Land (Tap again to attack)',
        atkBtn: (p) => `⚔️ Attack (${p}%)`,
        enemyTitle: (n) => `⚔️ Enemy: ${n}`,
        allyBtn: '🤝 Send Alliance Request',
        sigBtn: '🔥 Signals',
        friendTitle: (n) => `🤝 Ally: ${n}`,
        supBtn: (p) => `💰 Send Support (${p}%)`,
        breakBtn: (p) => `⚔️ Break Alliance & Attack (${p}%)`,
        allyOk: '🤝 Allied',
        allyNo: '❌ Alliance Rejected',
        allyBreak: '💔 Alliance Broken!',
        lowTroops: '⚠️ Not Enough Troops'
      }
    };

    const L = () => DICT[typeof getLangCode === 'function' ? getLangCode() : 'ar'] || DICT.en;

    // 1. ترجمة زر البوت الأوتوماتيكي تلقائياً كل لحظة
    setInterval(() => {
      const btn = document.getElementById('btn-autopilot');
      if (!btn || btn.style.display === 'none') return;
      const m = btn.textContent.match(/\((\d+)/);
      const sec = m ? parseInt(m[1], 10) : 90;
      if (btn.style.background.includes('39, 174, 96') || btn.style.background === '#27ae60') {
        btn.textContent = L().aiRun(sec);
      } else {
        btn.textContent = L().aiIdle;
      }
    }, 300);

    // 2. مراقب ذكي يترجم رسالة البحث وقائمة التفاعل فور ظهورها باللغة المختارة
    const observer = new MutationObserver(() => {
      const d = L();
      const sTxt = document.getElementById('txt-spawn');
      if (sTxt && sTxt.textContent.includes('جاري البحث')) {
        const secM = sTxt.textContent.match(/\((\d+)s\)/);
        const cntM = sTxt.textContent.match(/على\s+(\d+)/);
        sTxt.textContent = d.searching(secM ? secM[1] : '10', cntM ? parseInt(cntM[1], 10) : 0);
      }

      const dBar = document.getElementById('diplo-bar');
      if (dBar && !dBar.classList.contains('hidden')) {
        // تثبيت اتجاه القائمة ليكون مرتباً دائماً
        dBar.style.display = 'block';
        const dName = document.getElementById('diplo-target-name');
        if (dName) {
          const raw = dName.textContent;
          if (raw.includes('بلدي')) dName.textContent = d.myLand(raw.replace(/^.*?\(|\)$/g, ''));
          else if (raw.includes('أرض فارغة')) dName.textContent = d.emptyLand;
          else if (raw.includes('العدو:')) dName.textContent = d.enemyTitle(raw.split(':')[1]?.trim() || '');
          else if (raw.includes('صديق / حليف:')) dName.textContent = d.friendTitle(raw.split(':')[1]?.trim() || '');
        }

        dBar.querySelectorAll('button').forEach(b => {
          const txt = b.textContent;
          if (txt.includes('الأعلام')) b.textContent = d.tabFlags;
          else if (txt.includes('تعابير الوجه')) b.textContent = d.tabFaces;
          else if (txt.includes('إلغاء التحالف')) b.textContent = d.breakBtn(attackPercent);
          else if (txt.includes('هجوم')) b.textContent = d.atkBtn(attackPercent);
          else if (txt.includes('طلب تحالف')) b.textContent = d.allyBtn;
          else if (txt.includes('قائمة إشارات')) b.textContent = d.sigBtn;
          else if (txt.includes('إرسال دعم')) b.textContent = d.supBtn(attackPercent);
        });
      }
    });

    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  })();
} catch (err) {}
// === منع وميض زر البوت الأوتوماتيكي + تثبيت ترجمة زر العلم بعد انتهاء المعركة ===
try {
  const fixAllLangSync = () => {
    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';

    // 1. تثبيت ترجمة زر العلم عند كل تحديث
    const flagSpan = document.querySelector('#lobby-flag-btn span');
    if (flagSpan) {
      const hasFlag = !!localStorage.getItem('tp_player_flag');
      if (lang === 'tr') flagSpan.textContent = hasFlag ? 'Bayrağı Değiştir' : 'Ülke Bayrağı Seç';
      else if (lang === 'en') flagSpan.textContent = hasFlag ? 'Change Flag' : 'Choose Country Flag';
      else flagSpan.textContent = hasFlag ? 'تغيير العلم' : 'اختر علم الدولة';
    }

    // 2. ترجمة فورية لزر البوت الأوتوماتيكي فور تغيّر نصه
    const aiBtn = document.getElementById('btn-autopilot');
    if (aiBtn) {
      const txt = aiBtn.textContent;
      if (txt.includes('ذكاء البطل')) {
        aiBtn.textContent = lang === 'tr' ? '👑 Şampiyon AI (90s)' : (lang === 'en' ? '👑 Champion AI (90s)' : txt);
      } else if (txt.includes('البطل (')) {
        const m = txt.match(/\((\d+)/);
        const s = m ? m[1] : '90';
        aiBtn.textContent = lang === 'tr' ? `👑 Şampiyon (${s}s)` : (lang === 'en' ? `👑 Champion (${s}s)` : txt);
      }
    }
  };

  // ربط الترجمة بدالة refreshFlagIcons الأصلية لمنع عودة النص العربي نهائياً
  if (typeof refreshFlagIcons === 'function') {
    const origRefresh = refreshFlagIcons;
    refreshFlagIcons = function() {
      origRefresh();
      fixAllLangSync();
    };
  }

  // مراقبة زر البوت فور تغيّر أي حرف فيه لمنع الوميض تماماً
  const aiBtnEl = document.getElementById('btn-autopilot');
  if (aiBtnEl) {
    new MutationObserver(fixAllLangSync).observe(aiBtnEl, { childList: true, characterData: true, subtree: true });
  }
  fixAllLangSync();
} catch (err) {}
// === نظام الأيقونات الدائرية العائمة (محمي ضد التجمّد والحلقة اللانهائية) ===
try {
  (function setupFloatingActionCircles() {
    window.ewHelpFlags = window.ewHelpFlags || {};
    let expandedMore = false;
    let isTransforming = false;

    // رسم شارة طلب المساعدة (💰) فوق اسم اللاعب الذي طلب الدعم
    setInterval(() => {
      try {
        const cvs = document.getElementById('game-canvas');
        if (!cvs || typeof nations === 'undefined' || typeof camera === 'undefined') return;
        const ctx = cvs.getContext('2d');
        nations.forEach(n => {
          if (n && n.alive && window.ewHelpFlags[n.id]) {
            const sx = (n.cx - camera.x) * camera.zoom + cvs.width / 2;
            const sy = (n.cy - camera.y) * camera.zoom + cvs.height / 2 - 28;
            ctx.save();
            ctx.fillStyle = '#f1c40f';
            ctx.beginPath();
            ctx.arc(sx, sy, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = '#000';
            ctx.font = 'bold 13px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('💰', sx, sy + 1);
            ctx.restore();
          }
        });
      } catch (e) {}
    }, 100);

    function transformDiploToCircles() {
      if (isTransforming) return;
      const body = document.getElementById('diplo-dynamic-body');
      const title = document.getElementById('diplo-target-name');
      if (!body || !title) return;

      const origBtns = Array.from(body.querySelectorAll('button:not(.ew-circle-btn):not(.ew-strip-item)'));
      if (origBtns.length === 0) return;

      isTransforming = true;
      try {
        const oldBox = document.createElement('div');
        oldBox.style.display = 'none';
        origBtns.forEach(b => oldBox.appendChild(b));

        const findOrig = (kw) => origBtns.find(b => b.textContent.includes(kw));
        const atkBtn = findOrig('هجوم') || findOrig('Saldır') || findOrig('Attack');
        const allyBtn = findOrig('تحالف') || findOrig('İttifak') || findOrig('Alliance');
        const supBtn = findOrig('دعم') || findOrig('Destek') || findOrig('Support');
        const sigBtn = findOrig('إشارات') || findOrig('İşaretler') || findOrig('Signals');
        const flagTab = findOrig('الأعلام') || findOrig('Bayraklar') || findOrig('Flags');

        const tText = title.textContent;
        const isMyLand = tText.includes('بلدي') || tText.includes('Ülkem') || tText.includes('My Land');
        const isAlly = tText.includes('حليف') || tText.includes('Müttefik') || tText.includes('Ally');

        body.innerHTML = '';
        body.appendChild(oldBox);

        const makeCircle = (icon, bg, onClick) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ew-circle-btn';
          btn.style.background = bg;
          btn.textContent = icon;
          btn.onclick = (e) => { e.stopPropagation(); onClick(); };
          return btn;
        };

        const row = document.createElement('div');
        row.className = 'ew-circle-row';

        if (isMyLand && !expandedMore) {
          const strip = document.createElement('div');
          strip.className = 'ew-quick-strip';
          const quickItems = [
            { txt: 'HELP', bg: '#111827', fs: '9px', fn: () => { if (typeof playerNation !== 'undefined' && playerNation) window.ewHelpFlags[playerNation.id] = true; document.getElementById('btn-close-diplo')?.click(); } },
            { txt: '💰', bg: '#ca8a04', fs: '16px', fn: () => { if (typeof playerNation !== 'undefined' && playerNation) window.ewHelpFlags[playerNation.id] = true; document.getElementById('btn-close-diplo')?.click(); } },
            { txt: '😊', bg: '#2563eb', fs: '17px', fn: () => { origBtns[2]?.click(); } },
            { txt: '🤝', bg: '#16a34a', fs: '16px', fn: () => { origBtns[3]?.click(); } },
            { txt: '⬆️', bg: '#0284c7', fs: '16px', fn: () => { origBtns[4]?.click(); } },
            { txt: '⬇️', bg: '#0284c7', fs: '16px', fn: () => { origBtns[5]?.click(); } },
            { txt: '👍', bg: '#334155', fs: '16px', fn: () => { origBtns[6]?.click(); } },
            { txt: 'MORE', bg: '#15803d', fs: '9px', fn: () => { expandedMore = true; oldBox.style.display = 'block'; strip.remove(); } }
          ];
          quickItems.forEach(item => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ew-strip-item';
            b.style.background = item.bg;
            b.style.fontSize = item.fs;
            b.textContent = item.txt;
            b.onclick = (e) => { e.stopPropagation(); item.fn(); };
            strip.appendChild(b);
          });
          body.appendChild(strip);
        } else {
          expandedMore = false;
          if (supBtn) {
            row.appendChild(makeCircle('💰', '#22c55e', () => {
              if (typeof selectedTargetNation !== 'undefined' && selectedTargetNation) delete window.ewHelpFlags[selectedTargetNation.id];
              supBtn.click();
            }));
          }
          if (atkBtn) row.appendChild(makeCircle('⚔️', isAlly ? '#ef4444' : '#22c55e', () => atkBtn.click()));
          if (allyBtn) row.appendChild(makeCircle('🤝', '#16a34a', () => allyBtn.click()));
          if (sigBtn || flagTab) {
            row.appendChild(makeCircle('😊', '#eab308', () => {
              if (sigBtn) sigBtn.click();
              else { oldBox.style.display = 'block'; row.remove(); }
            }));
          }
          body.appendChild(row);
        }
      } finally {
        setTimeout(() => { isTransforming = false; }, 50);
      }
    }

    const dBar = document.getElementById('diplo-bar');
    if (dBar) {
      new MutationObserver(() => {
        if (!dBar.classList.contains('hidden')) transformDiploToCircles();
      }).observe(dBar, { attributes: true, attributeFilter: ['class'], childList: true });
    }
  })();
} catch (err) {}
