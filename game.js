// === الجزء 1: مكتبة الأعلام وتحديث الأيقونات ===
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
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h / 2); g.fillStyle = f.c[1]; g.fillRect(0, h / 2, w, h / 2);
  } else if (f.t === 'v3') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w / 3, h); g.fillStyle = f.c[1]; g.fillRect(w / 3, 0, w / 3, h); g.fillStyle = f.c[2]; g.fillRect((w * 2) / 3, 0, w / 3, h);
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
    g.fillStyle = '#fff'; g.fillRect(0, 0, w * 0.35, h); g.fillStyle = f.c[0]; g.fillRect(w * 0.32, 0, w * 0.68, h);
  } else if (f.t === 'ma') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h); g.strokeStyle = '#006233'; g.lineWidth = 1.5; g.strokeRect(w * 0.38, h * 0.3, w * 0.24, h * 0.4);
  } else if (f.t === 'dz') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w / 2, h); g.fillStyle = '#fff'; g.fillRect(w / 2, 0, w / 2, h);
    g.fillStyle = '#d21034'; g.beginPath(); g.arc(w / 2, h / 2, h * 0.25, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2 + h * 0.07, h / 2, h * 0.2, 0, Math.PI * 2); g.fill();
  } else if (f.t === 'ly') {
    g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h * 0.25); g.fillStyle = '#000'; g.fillRect(0, h * 0.25, w, h * 0.5);
    g.fillStyle = f.c[2]; g.fillRect(0, h * 0.75, w, h * 0.25); g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2, h / 2, h * 0.16, 0, Math.PI * 2); g.fill();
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
  const c = document.createElement('canvas'); c.width = 36; c.height = 24;
  renderFlagToCanvas(c, code); return c.toDataURL('image/png');
}
Object.keys(FLAGS_DATA).forEach(code => {
  const c = document.createElement('canvas'); c.width = 36; c.height = 24;
  renderFlagToCanvas(c, code); FLAG_IMGS[code] = c;
});

function refreshFlagIcons() {
  const code = localStorage.getItem('tp_player_flag') || '';
  const url = getFlagDataUrl(code);
  const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
  const lbl = url
    ? (lang === 'tr' ? 'Bayrağı Değiştir' : lang === 'en' ? 'Change Flag' : 'تغيير العلم')
    : (lang === 'tr' ? 'Ülke Bayrağı Seç' : lang === 'en' ? 'Choose Country Flag' : 'اختر علم الدولة');
  const lobbyBtn = document.getElementById('lobby-flag-btn');
  if (lobbyBtn) lobbyBtn.innerHTML = url ? `<img src="${url}" style="width:22px;height:15px;border-radius:2px;"> <span>${lbl}</span>` : `🏳️ <span>${lbl}</span>`;
  const commsBtn = document.getElementById('btn-open-comms');
  if (commsBtn) commsBtn.innerHTML = url ? `<img src="${url}" style="width:24px;height:16px;border-radius:2px;pointer-events:none;">` : '🏳️';
}
// === الجزء 2: بناء واجهة اللوبي والأزرار والشريط السفلي ===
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
    fBtn.id = 'lobby-flag-btn'; fBtn.type = 'button';
    fBtn.style.cssText = 'padding:6px 14px;background:#081826;border:1px solid #38bdf8;border-radius:6px;color:#fff;font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;';

    const fGrid = document.createElement('div');
    fGrid.id = 'lobby-flag-grid'; fGrid.className = 'hidden';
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
        playerFlag = code; localStorage.setItem('tp_player_flag', code);
        refreshFlagIcons(); fGrid.classList.add('hidden');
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

  const zBox = document.createElement('div'); zBox.id = 'zoom-box'; zBox.className = 'hidden';
  const zIn = document.createElement('button'); zIn.className = 'z-btn'; zIn.id = 'z-in'; zIn.textContent = '+';
  const zOut = document.createElement('button'); zOut.className = 'z-btn'; zOut.id = 'z-out'; zOut.textContent = '−';
  zBox.append(zIn, zOut);

  const sMsg = document.createElement('div'); sMsg.id = 'spawn-msg'; sMsg.className = 'hidden';
  sMsg.style.cssText = 'position:fixed;bottom:75px;top:auto;left:50%;transform:translateX(-50%);width:88vw;max-width:360px;background:rgba(8,22,36,0.95);border:1.5px solid #38bdf8;border-radius:14px;padding:12px;text-align:center;z-index:95;box-shadow:0 8px 25px rgba(0,0,0,0.85);';
  const tSp = document.createElement('div'); tSp.id = 'txt-spawn'; tSp.textContent = 'اختر موقع البداية على الخريطة!';
  const bSt = document.createElement('button'); bSt.id = 'btn-start-now'; bSt.className = 'hidden'; bSt.textContent = 'بدء اللعب الآن ▶';
  bSt.style.cssText = 'margin-top:10px;width:100%;padding:12px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#ffffff;border:none;border-radius:10px;font-weight:900;font-size:16px;box-shadow:0 4px 15px rgba(34,197,94,0.45);cursor:pointer;';
  sMsg.append(tSp, bSt);

  const dBar = document.createElement('div'); dBar.id = 'diplo-bar'; dBar.className = 'hidden';
  dBar.style.cssText = 'position:fixed;bottom:165px;left:50%;transform:translateX(-50%);width:92vw;max-width:380px;background:rgba(8,20,32,0.97);border:1px solid #38bdf8;border-radius:12px;padding:10px;z-index:92;box-shadow:0 8px 30px rgba(0,0,0,0.92);';
  const topRow = document.createElement('div');
  topRow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px solid #1e4d6b;padding-bottom:6px;';
  const dName = document.createElement('span'); dName.id = 'diplo-target-name'; dName.textContent = '';
  dName.style.cssText = 'font-weight:bold;color:#38bdf8;font-size:13px;';
  const bCl = document.createElement('button'); bCl.id = 'btn-close-diplo'; bCl.textContent = '✕';
  bCl.style.cssText = 'background:#c0392b;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-weight:bold;';
  topRow.append(dName, bCl);
  const dynBody = document.createElement('div'); dynBody.id = 'diplo-dynamic-body';
  dynBody.style.cssText = 'max-height:165px;overflow-y:auto;';
  dBar.append(topRow, dynBody);

  const bBar = document.createElement('div'); bBar.id = 'bottom-bar'; bBar.className = 'hidden';
  bBar.style.cssText = 'bottom:65px;direction:ltr;';
  const bEx = document.createElement('button'); bEx.className = 'bar-side-btn'; bEx.id = 'btn-exit'; bEx.textContent = '🚪';
  const bMn = document.createElement('button'); bMn.className = 'bar-side-btn'; bMn.id = 'btn-pct-minus'; bMn.textContent = '−';
  const trk = document.createElement('div'); trk.id = 'slider-track';
  const fil = document.createElement('div'); fil.id = 'slider-fill';
  const stx = document.createElement('span'); stx.id = 'slider-text'; stx.textContent = '68 (11%)';
  trk.append(fil, stx);
  const bPl = document.createElement('button'); bPl.className = 'bar-side-btn'; bPl.id = 'btn-pct-plus'; bPl.textContent = '+';
  bBar.append(bPl, trk, bMn, bEx);

  const goMod = document.createElement('div'); goMod.id = 'gameover-modal'; goMod.className = 'hidden';
  const goCard = document.createElement('div'); goCard.className = 'lobby-card'; goCard.style.textAlign = 'center';
  const goT = document.createElement('h1'); goT.id = 'go-title'; goT.style.cssText = 'color:#f1c40f;margin-bottom:8px;';
  const goD = document.createElement('p'); goD.id = 'go-desc'; goD.style.cssText = 'color:#bdc3c7;margin-bottom:14px;';
  const goB = document.createElement('button'); goB.id = 'btn-go-lobby'; goB.textContent = 'العودة للوبي';
  goB.style.cssText = 'width:100%;padding:10px;background:#2ecc71;border:none;border-radius:6px;font-weight:bold;font-size:15px;';
  goCard.append(goT, goD, goB); goMod.append(goCard);

  document.body.append(zBox, sMsg, dBar, bBar, goMod);
  const fixStyle = document.createElement('style');
    fixStyle.textContent = `
    .lobby-card, #lobby-screen > div { padding: 8px 12px !important; max-height: 96vh !important; overflow-y: auto !important; }
        #diplo-bar { position: fixed !important; left: 50% !important; top: 55% !important; bottom: auto !important; transform: translate(-50%, -50%) !important; background: transparent !important; border: none !important; box-shadow: none !important; display: flex !important; flex-direction: column !important; align-items: center !important; width: auto !important; max-width: 90vw !important; padding: 0 !important; pointer-events: none !important; z-index: 95 !important; }
    #diplo-bar.hidden { display: none !important; }
    #diplo-bar > div:first-child, #btn-close-diplo, #diplo-target-name { display: none !important; }
    #diplo-dynamic-body { width: auto !important; max-height: none !important; overflow: visible !important; pointer-events: auto !important; }
    .circle-sub-grid { display: grid !important; grid-template-columns: repeat(6, 1fr) !important; gap: 6px !important; width: auto !important; max-height: 92px !important; overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; touch-action: pan-y !important; justify-items: center !important; padding: 4px !important; background: transparent !important; pointer-events: auto !important; }
    .circle-sub-grid.hidden-grid { display: none !important; }

    #spawn-msg { top: 12px !important; bottom: auto !important; padding: 8px 14px !important; width: 88vw !important; max-width: 340px !important; border-radius: 12px !important; }
    #spawn-msg #btn-start-now { margin-top: 6px !important; padding: 8px !important; font-size: 14px !important; }
    #bottom-bar { position: fixed !important; left: 6px !important; right: auto !important; top: 46% !important; bottom: auto !important; transform: translateY(-50%) !important; flex-direction: column !important; width: 24px !important; height: auto !important; max-height: none !important; padding: 4px 2px !important; gap: 4px !important; opacity: 0.35 !important; transition: opacity 0.25s ease !important; z-index: 90 !important; border-radius: 10px !important; }
    #bottom-bar.bar-active { opacity: 0.96 !important; }
    #bottom-bar #slider-track { width: 18px !important; height: 235px !important; min-height: 235px !important; max-height: none !important; flex: none !important; position: relative !important; overflow: hidden !important; border-radius: 6px !important; }
    #bottom-bar #slider-text { writing-mode: vertical-rl !important; transform: rotate(180deg) !important; font-size: 9.5px !important; white-space: nowrap !important; }
    #bottom-bar .bar-side-btn { width: 20px !important; height: 22px !important; flex: none !important; padding: 0 !important; font-size: 12px !important; line-height: 1 !important; }
    #zoom-box { right: 8px !important; top: 52% !important; transform: translateY(-50%) !important; display: flex !important; flex-direction: column !important; gap: 68px !important; }
    #zoom-box.hidden { display: none !important; }
    @media (orientation: landscape) {
      .lobby-card, #lobby-screen > div { max-height: 94vh !important; padding: 6px 12px !important; }
      #bottom-bar { top: 41% !important; }
      #bottom-bar #slider-track { height: 132px !important; min-height: 132px !important; }
      #zoom-box { top: 44% !important; gap: 32px !important; }
      #diplo-bar { bottom: 6px !important; max-width: 380px !important; padding: 6px 10px !important; }
    }
  `;
  document.head.appendChild(fixStyle);
})();

// === الجزء 3: المتغيرات الأساسية، اللغات، والمستويات الإضافية ===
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
let selectedTargetId = 0;
var currentLang = 'auto';
let lastTapInfo = { type: '', ownerId: -1, x: 0, y: 0, time: 0 };

var I18N = {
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
  if (typeof currentLang !== 'undefined' && currentLang !== 'auto') return currentLang;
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
  refreshFlagIcons();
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
// === الجزء 4: الخرائط الجغرافية والفرق والفصائل ===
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
  mapCtx.beginPath(); mapCtx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) mapCtx.lineTo(pts[i], pts[i + 1]);
  mapCtx.closePath(); mapCtx.fill();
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
        if (isCoast) { data[p] = 138; data[p + 1] = 128; data[p + 2] = 96; }
        else if (selectedMapType === 'arab') {
          const isFertile = (y < 385 && x > 380 && x < 480) || (y > 375 && y < 445 && x > 385 && x < 410);
          data[p] = (isFertile ? 74 : 204) + ridge; data[p + 1] = (isFertile ? 122 : 174) + ridge; data[p + 2] = isFertile ? 66 : 116;
        } else { data[p] = 56 + ridge; data[p + 1] = 108 + ridge; data[p + 2] = 62; }
      }
      data[p + 3] = 255;
    }
  }
  mapCtx.putImageData(baseImgData, 0, 0);
}

const TEAM_PALETTES = {
  br10: ['#2ecc71', '#27ae60', '#e74c3c', '#c0392b', '#3498db', '#2980b9', '#f1c40f', '#f39c12', '#9b59b6', '#8e44ad', '#1abc9c', '#16a085', '#e67e22', '#d35400', '#e84393', '#fd79a8', '#00cec9', '#0984e3', '#6c5ce7', '#fdcb6e'],
  teams2: ['#2ecc71', '#e74c3c'], teams3: ['#2ecc71', '#e74c3c', '#3498db'], teams4: ['#2ecc71', '#e74c3c', '#3498db', '#f1c40f'],
  whiteShades: ['#ffffff', '#f5f6fa', '#dcdde1', '#ecf0f1', '#dfe4ea'],
  blackShades: ['#1e272e', '#2f3640', '#192a56', '#2c3e50', '#111111']
};
const BOT_NAMES = ['Emre', 'Mehmet', 'Burak', 'Kerem', 'Deniz', 'Mert', 'Omar', 'Tariq', 'Zaid', 'Kareem', 'Sami', 'Youssef', 'Liam', 'Noah', 'Mason', 'Logan', 'Tyler', 'Ethan', 'Lukas', 'Matteo', 'Hugo', 'Leon', 'Enzo', 'Felix'];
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
  const idx = y * MAP_W + x, prevOwner = ownerGrid[idx];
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
      if (pt) createFaction(nextId++, BOT_NAMES[0], '#e74c3c', 2, pt.x, pt.y, true, false);
    }
  } else if (gameMode === 'zombie') {
    for (let i = 0; i < Math.max(0, 7 - humanCount); i++) {
      const pt = findRandomLand(20);
      if (pt) createFaction(nextId++, 'Guard ' + (i + 1), TEAM_PALETTES.whiteShades[i % 5], 1, pt.x, pt.y, true, false);
    }
    for (let i = 0; i < 18; i++) {
      const pt = findRandomLand(45);
      if (pt) createFaction(nextId++, 'Shadow ' + (i + 1), TEAM_PALETTES.blackShades[i % 5], 2, pt.x, pt.y, true, false);
    }
  } else if (gameMode.startsWith('teams')) {
    const pal = [...TEAM_PALETTES[gameMode]];
    const conflictIdx = pal.indexOf(pCol);
    if (conflictIdx > 0) pal[conflictIdx] = pal[0];
    pal[0] = pCol;
    for (let i = 0; i < Math.max(0, 24 - humanCount); i++) {
      const tIdx = (i + 1) % pal.length, pt = findRandomLand(30);
      if (pt) createFaction(nextId++, BOT_NAMES[i % BOT_NAMES.length], pal[tIdx], tIdx + 1, pt.x, pt.y, true, false);
    }
  } else {
    for (let i = 0; i < Math.max(0, 25 - humanCount); i++) {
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
// === الجزء 6: اللمس، الإنزال البحري، والدوائر العائمة بالأيقونات ===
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

function spawnEmote(x, y, text, ownerId = 0) {
  // إذا لم يُمرر رقم الدولة، نبحث عن أقرب دولة لموقع الإشارة
  let targetOwner = ownerId;
  if (!targetOwner) {
    let bestD = 999999;
    for (let f of factions) {
      if (f.tiles > 0) {
        const d = Math.hypot(f.centerX - x, f.centerY - y);
        if (d < bestD) { bestD = d;
          targetOwner = f.id; }
      }
    }
  }
  // حذف أي سمايل أو إشارة سابقة لنفس الدولة فوراً ليحل الجديد مكانه
  if (targetOwner > 0) {
    emotes = emotes.filter(e => e.ownerId !== targetOwner);
  }
  emotes.push({ x, y, text, ownerId: targetOwner, born: performance.now() });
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
  const clickedType = mapGrid[ty * MAP_W + tx], clickedOwner = ownerGrid[ty * MAP_W + tx];
  const sendAmount = Math.floor(player.troops * (attackPercent / 100));
  if (sendAmount < 2) return;

  if (clickedType === LAND && clickedOwner > 1 && player.allies.has(clickedOwner)) {
    const allyObj = factionMap.get(clickedOwner);
    if (allyObj && allyObj.teamId !== player.teamId) {
      player.allies.delete(clickedOwner); allyObj.allies.delete(1);
      spawnEmote(allyObj.centerX, allyObj.centerY, '💔');
    }
  }
  if (clickedType === LAND && isBorderingTarget(player, clickedOwner)) {
    player.troops -= sendAmount;
    if (player.targetId === clickedOwner && player.attackTroops > 0) player.attackTroops += sendAmount;
    else {
      if (player.attackTroops > 0) player.troops += Math.floor(player.attackTroops * 0.85);
      player.attackTroops = sendAmount; player.targetId = clickedOwner;
    }
    return;
  }
  const naval = findSmartLandingAndCoast(player, tx, ty);
  if (naval) {
    const targetOwner = ownerGrid[naval.landing.y * MAP_W + naval.landing.x];
    if (targetOwner > 0 && player.allies.has(targetOwner)) {
      const allyObj = factionMap.get(targetOwner);
      if (allyObj && allyObj.teamId !== player.teamId) {
        player.allies.delete(targetOwner); allyObj.allies.delete(1);
        spawnEmote(allyObj.centerX, allyObj.centerY, '💔');
      } else return;
    } else if (targetOwner > 0 && factionMap.get(targetOwner)?.teamId === player.teamId) return;
    player.troops -= sendAmount;
    ships.push({ ownerId: 1, color: player.color, troops: sendAmount, x: naval.coast.x, y: naval.coast.y, tx: naval.landing.x, ty: naval.landing.y });
  }
}

function buildSignalsGrid(targetX, targetY) {
  const grid = document.createElement('div');
  grid.className = 'circle-sub-grid hidden-grid';
  grid.style.cssText = 'grid-template-columns:repeat(6,1fr);gap:6px;margin-top:8px;justify-items:center;';
  ['🔥', '⚔️', '🛡️', '🏹', '💣', '💥', '⬆️', '⬇️', '⬅️', '➡️', '🎯', '🆘'].forEach(sig => {
    const sb = document.createElement('button');
    sb.type = 'button'; sb.className = 'circle-item-btn'; sb.textContent = sig;
    sb.style.cssText = 'width:35px;height:35px;border-radius:50%;border:1.5px solid #38bdf8;background:#0f2940;color:#fff;font-size:16px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;';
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
  const body = document.getElementById('diplo-dynamic-body');
  const player = factionMap.get(1);
  if (!dBar || !body || !player) return;

  body.innerHTML = '';
  dBar.classList.remove('hidden');

  const sx = Math.min(window.innerWidth - 95, Math.max(95, tx * cam.zoom + cam.x));
  const sy = Math.min(window.innerHeight - 110, Math.max(95, ty * cam.zoom + cam.y));
  dBar.style.left = sx + 'px';
  dBar.style.top = sy + 'px';

  const mainBtnStyle = 'width:46px;height:46px;border-radius:50%;border:2.5px solid #ffffff;color:#fff;font-size:21px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 4px 12px rgba(0,0,0,0.85);';
  const subBtnStyle = 'width:36px;height:36px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.85);color:#fff;font-size:17px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 3px 8px rgba(0,0,0,0.85);';

  if (mode === 'SELF') {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:center;gap:12px;';

    const bMainFace = document.createElement('button');
    bMainFace.type = 'button'; bMainFace.className = 'circle-main-btn'; bMainFace.textContent = '😊';
    bMainFace.style.cssText = mainBtnStyle + 'background:#f59e0b;';

    const subChoiceRow = document.createElement('div');
    subChoiceRow.style.cssText = 'display:none;justify-content:center;gap:12px;margin-top:8px;';

    const tFlags = document.createElement('button');
    tFlags.type = 'button'; tFlags.className = 'circle-main-btn'; tFlags.textContent = '🏳️';
    tFlags.style.cssText = mainBtnStyle + 'background:#0284c7;';

    const tFaces = document.createElement('button');
    tFaces.type = 'button'; tFaces.className = 'circle-main-btn'; tFaces.textContent = '😀';
    tFaces.style.cssText = mainBtnStyle + 'background:#16a34a;';

    const pFlags = document.createElement('div');
    pFlags.className = 'circle-sub-grid hidden-grid';

    const clr = document.createElement('button');
    clr.type = 'button'; clr.className = 'circle-item-btn'; clr.textContent = '🧹';
    clr.style.cssText = subBtnStyle + 'background:#334155;';
    clr.addEventListener('click', () => {
      playerFlag = ''; localStorage.removeItem('tp_player_flag'); player.flag = '';
      refreshFlagIcons(); updateUI(); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
    });
    pFlags.appendChild(clr);

    Object.keys(FLAGS_SVG).forEach(code => {
      const fb = document.createElement('button');
      fb.type = 'button'; fb.className = 'circle-item-btn';
      fb.style.cssText = subBtnStyle + 'background:#0f2940;';
      fb.innerHTML = `<img src="${getFlagDataUrl(code)}" style="width:22px;height:14px;border-radius:2px;pointer-events:none;">`;
      fb.addEventListener('click', () => {
        playerFlag = code; localStorage.setItem('tp_player_flag', code); player.flag = code;
        refreshFlagIcons(); updateUI(); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
      });
      pFlags.appendChild(fb);
    });

    const pFaces = document.createElement('div');
    pFaces.className = 'circle-sub-grid hidden-grid';
    ['😀', '😂', '😎', '😡', '😭', '😱', '🤔', '🥳', '😈', '💀', '👑', '❤️'].forEach(em => {
      const eb = document.createElement('button');
      eb.type = 'button'; eb.className = 'circle-item-btn'; eb.textContent = em;
      eb.style.cssText = subBtnStyle + 'background:#0f2940;';
      eb.addEventListener('click', () => {
        spawnEmote(player.centerX, player.centerY, em);
        dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
      });
      pFaces.appendChild(eb);
    });

    bMainFace.addEventListener('click', () => {
      subChoiceRow.style.display = subChoiceRow.style.display === 'none' ? 'flex' : 'none';
      pFlags.classList.add('hidden-grid'); pFaces.classList.add('hidden-grid');
    });
    tFlags.addEventListener('click', () => { pFlags.classList.remove('hidden-grid'); pFaces.classList.add('hidden-grid'); });
    tFaces.addEventListener('click', () => { pFaces.classList.remove('hidden-grid'); pFlags.classList.add('hidden-grid'); });

    subChoiceRow.append(tFlags, tFaces); row.appendChild(bMainFace);
    body.append(row, subChoiceRow, pFlags, pFaces);
    return;
  }
  if (mode === 'EMPTY') {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:center;';
    const bAtk = document.createElement('button');
    bAtk.type = 'button'; bAtk.className = 'circle-main-btn'; bAtk.textContent = '⚔️';
    bAtk.style.cssText = mainBtnStyle + 'background:#22c55e;';
    bAtk.addEventListener('click', () => { executeAttackAt(tx, ty); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1; });
    row.appendChild(bAtk); body.appendChild(row);
    return;
  }

  const target = factionMap.get(targetId);
  if (!target) return;

  if (mode === 'ENEMY') {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:center;gap:12px;';

    const bAtk = document.createElement('button');
    bAtk.type = 'button'; bAtk.className = 'circle-main-btn'; bAtk.textContent = '⚔️';
    bAtk.style.cssText = mainBtnStyle + 'background:#dc2626;';
    bAtk.addEventListener('click', () => { executeAttackAt(tx, ty); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1; });

    const bAlly = document.createElement('button');
    bAlly.type = 'button'; bAlly.className = 'circle-main-btn'; bAlly.textContent = '🤝';
    bAlly.style.cssText = mainBtnStyle + 'background:#16a34a;';
    bAlly.addEventListener('click', () => {
      if ((player.troops / (target.troops + 1)) >= 0.65 && Math.random() < 0.75) {
        player.allies.add(target.id); target.allies.add(1); spawnEmote(target.centerX, target.centerY, '🤝');
      } else spawnEmote(target.centerX, target.centerY, '❌');
      dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
    });

    const bSig = document.createElement('button');
    bSig.type = 'button'; bSig.className = 'circle-main-btn'; bSig.textContent = '😊';
    bSig.style.cssText = mainBtnStyle + 'background:#f59e0b;';
    const sigBox = buildSignalsGrid(target.centerX, target.centerY);
    bSig.addEventListener('click', () => { sigBox.classList.toggle('hidden-grid'); });

    row.append(bAtk, bAlly, bSig); body.append(row, sigBox);
    return;
  }

  if (mode === 'FRIEND') {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:center;gap:12px;';

    const bSup = document.createElement('button');
    bSup.type = 'button'; bSup.className = 'circle-main-btn'; bSup.textContent = '💰';
    bSup.style.cssText = mainBtnStyle + 'background:#d97706;';
    bSup.addEventListener('click', () => {
      const gift = Math.floor(player.troops * (attackPercent / 100));
      if (gift >= 5 && player.troops > gift) {
        player.troops -= gift; target.troops += gift; spawnEmote(target.centerX, target.centerY, `💰+${gift}`); updateUI();
      } else spawnEmote(player.centerX, player.centerY, '⚠️');
      dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
    });

    const bSig = document.createElement('button');
    bSig.type = 'button'; bSig.className = 'circle-main-btn'; bSig.textContent = '😊';
    bSig.style.cssText = mainBtnStyle + 'background:#f59e0b;';
    const sigBox = buildSignalsGrid(target.centerX, target.centerY);
    bSig.addEventListener('click', () => { sigBox.classList.toggle('hidden-grid'); });

    row.append(bSup, bSig);
    if (target.teamId !== player.teamId) {
      const bBreak = document.createElement('button');
      bBreak.type = 'button'; bBreak.className = 'circle-main-btn'; bBreak.textContent = '💔';
      bBreak.style.cssText = mainBtnStyle + 'background:#dc2626;';
      bBreak.addEventListener('click', () => { executeAttackAt(tx, ty); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1; });
      row.appendChild(bBreak);
    }
    body.append(row, sigBox);
  }
}


function handleMapTap(tx, ty) {
  const player = factionMap.get(1);
  if (!player || player.tiles === 0) return;
  const clickedType = mapGrid[ty * MAP_W + tx], clickedOwner = ownerGrid[ty * MAP_W + tx];
  const dBar = document.getElementById('diplo-bar');
  const isMenuOpen = dBar && !dBar.classList.contains('hidden');
  const now = performance.now();

  if (clickedType === LAND && clickedOwner === 1) {
    if (player.attackTroops > 0) { player.troops += Math.floor(player.attackTroops * 0.9); player.attackTroops = 0; player.targetId = 0; }
    lastTapInfo = { type: 'SELF', ownerId: 1, x: tx, y: ty, time: now };
    openContextMenu('SELF', tx, ty, 1); return;
  }
  if (clickedType === LAND && clickedOwner === 0) {
    if (isMenuOpen && lastTapInfo.type === 'EMPTY' && (now - lastTapInfo.time < 4000)) {
      executeAttackAt(tx, ty); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
    } else { lastTapInfo = { type: 'EMPTY', ownerId: 0, x: tx, y: ty, time: now }; openContextMenu('EMPTY', tx, ty, 0); }
    return;
  }
  if (clickedType === LAND && clickedOwner > 1) {
    const target = factionMap.get(clickedOwner);
    if (!target) return;
    const isFriend = player.allies.has(clickedOwner) || target.teamId === player.teamId;
    if (isFriend) {
      if (isMenuOpen && lastTapInfo.type === 'FRIEND' && lastTapInfo.ownerId === clickedOwner && (now - lastTapInfo.time < 4000)) {
        const gift = Math.floor(player.troops * (attackPercent / 100));
        if (gift >= 5 && player.troops > gift) { player.troops -= gift; target.troops += gift; spawnEmote(target.centerX, target.centerY, `💰+${gift}`); updateUI(); }
        dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
      } else { lastTapInfo = { type: 'FRIEND', ownerId: clickedOwner, x: tx, y: ty, time: now }; openContextMenu('FRIEND', tx, ty, clickedOwner); }
    } else {
      if (isMenuOpen && lastTapInfo.type === 'ENEMY' && lastTapInfo.ownerId === clickedOwner && (now - lastTapInfo.time < 4000)) {
        executeAttackAt(tx, ty); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
      } else { lastTapInfo = { type: 'ENEMY', ownerId: clickedOwner, x: tx, y: ty, time: now }; openContextMenu('ENEMY', tx, ty, clickedOwner); }
    }
    return;
  }
  if (clickedType === SEA) {
    if (isMenuOpen && lastTapInfo.type === 'SEA' && (now - lastTapInfo.time < 4000)) {
      executeAttackAt(tx, ty); dBar.classList.add('hidden'); lastTapInfo.ownerId = -1;
    } else { lastTapInfo = { type: 'SEA', ownerId: 0, x: tx, y: ty, time: now }; openContextMenu('EMPTY', tx, ty, 0); }
  }
}

document.getElementById('btn-close-diplo').addEventListener('click', () => {
  document.getElementById('diplo-bar').classList.add('hidden');
  lastTapInfo.ownerId = -1;
});
(function enableDiploTouchScroll() {
  const dBar = document.getElementById('diplo-bar');
  if (!dBar) return;
  let startY = 0,
    activeGrid = null;
  dBar.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    activeGrid = e.target.closest('.circle-sub-grid');
    if (activeGrid && e.touches.length === 1) startY = e.touches[0].clientY;
  }, { passive: true });
  dBar.addEventListener('touchmove', (e) => {
    e.stopPropagation();
    if (activeGrid && e.touches.length === 1) {
      const curY = e.touches[0].clientY;
      activeGrid.scrollTop += (startY - curY);
      startY = curY;
    }
  }, { passive: true });
})();
// === الجزء 8 ب: الذكاء الاصطناعي وتوسع الحدود ===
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

  // 1. تصادم الهجمات المباشر: يموت من جنودك بقدر ما أرسله العدو لصدك
  if (f.targetId > 0) {
    const targetEnemy = factionMap.get(f.targetId);
    if (targetEnemy && targetEnemy.attackTroops > 0 && targetEnemy.targetId === f.id) {
      const clash = Math.min(f.attackTroops, targetEnemy.attackTroops);
      f.attackTroops -= clash;
      targetEnemy.attackTroops -= clash;
      if (targetEnemy.attackTroops <= 0) { targetEnemy.attackTroops = 0; targetEnemy.targetId = 0; }
      if (f.attackTroops <= 0) { f.attackTroops = 0; f.targetId = 0; return; }
    }
  }

  // 2. حساب السرعة الطردية المباشرة حسب عدد الجنود المتبقي في الهجوم (f.attackTroops)
  let maxSteps = Math.min(Math.ceil(f.attackTroops * 0.45), 80); // للأراضي الفارغة
  if (f.targetId > 0) {
    const enemy = factionMap.get(f.targetId);
    if (enemy && enemy.tiles > 0) {
      // تناسب طردي مباشر: 200 ألف تعطي ضعف سرعة 100 ألف، وتنخفض فوراً إذا أصبحت 150 ألف
      const directPowerRatio = f.attackTroops / Math.max(50, enemy.troops * 0.45);
      const dynamicSteps = (enemy.tiles / 576) * directPowerRatio;
      maxSteps = Math.max(1, Math.min(Math.ceil(dynamicSteps), 350));
    }
  }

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
              const enemyPerTile = enemy.troops / Math.max(enemy.tiles, 1);
              const cost = Math.max(1.0, enemyPerTile * 0.55);

              if (f.attackTroops >= cost) {
                f.attackTroops -= cost;
                const enemyLoss = Math.min(enemy.troops, enemyPerTile * 0.85);
                enemy.troops = Math.max(0, enemy.troops - enemyLoss);
                assignTile(f, nx, ny);
                stepsDone++;
              } else {
                f.attackTroops = 0;
              }
            }
          }
        }
      }
    }
    if (hasValidNeighbor) newFrontier.push(idx);
    else f.inFrontier[idx] = 0;
  }
  f.frontier = newFrontier;
  if (stepsDone === 0) { f.troops += Math.floor(f.attackTroops * 0.85); f.attackTroops = 0; f.targetId = 0; }
}

// === الجزء 8 ج: حلقة التحديث وتلوين الخريطة والرسم الهندسي ===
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

function formatTroops(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(2) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return Math.floor(n).toString();
}

function render() {
  ctx.fillStyle = '#040d17';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save(); ctx.translate(cam.x, cam.y); ctx.scale(cam.zoom, cam.zoom);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(mapCanvas, 0, 0);

  if (gameState === 'SPAWN' && spawnPoint) {
    ctx.beginPath(); ctx.arc(spawnPoint.x, spawnPoint.y, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f1c40f'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#000'; ctx.stroke();
  }
  for (let s of ships) {
    ctx.beginPath(); ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
    ctx.fillStyle = s.color; ctx.fill(); ctx.lineWidth = 0.7; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let f of factions) {
    if ((f.tiles < 15 && f.id !== 1) || f.tiles === 0) continue;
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
        if (other.id !== f.id && other.tiles > 0 && (other.tiles * 10 + other.troops) > myPower) { isLeader = false; break; }
      }
      ctx.font = `900 ${fontSize}px sans-serif`;
      const nameY = f.centerY - fontSize * 0.48;
      ctx.lineWidth = Math.max(0.5, fontSize * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.92)';
      ctx.strokeText(f.name, f.centerX, nameY);
      ctx.fillStyle = f.id === 1 ? '#ffeaa7' : '#ffffff'; ctx.fillText(f.name, f.centerX, nameY);

      let topOffset = nameY - fontSize * 0.65;
      if (f.flag && FLAG_IMGS[f.flag]) {
        const fw = fontSize * 1.45, fh = fontSize * 0.96, fy = topOffset - fh;
        ctx.drawImage(FLAG_IMGS[f.flag], f.centerX - fw / 2, fy, fw, fh);
        ctx.lineWidth = 0.35; ctx.strokeStyle = '#000'; ctx.strokeRect(f.centerX - fw / 2, fy, fw, fh);
        topOffset = fy - fontSize * 0.25;
      }
      if (isLeader) { ctx.font = `${Math.max(5.5, fontSize * 1.15)}px sans-serif`; ctx.fillText('👑', f.centerX, topOffset - fontSize * 0.45); }
    }
    const numFont = fontSize * (showTag ? 0.85 : 1.0);
    ctx.font = `700 ${numFont}px monospace`;
    const numStr = formatTroops(f.troops);
    ctx.lineWidth = Math.max(0.45, numFont * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.92)';
    ctx.strokeText(numStr, f.centerX, numY);
    ctx.fillStyle = f.id === 1 ? '#55efc4' : '#e0f7fa'; ctx.fillText(numStr, f.centerX, numY);
  }

    const now = performance.now();
  for (let i = emotes.length - 1; i >= 0; i--) {
    const em = emotes[i], age = now - em.born;
    // البقاء لمدة 10 ثوانٍ (10000 مللي ثانية)
    if (age > 10000) { emotes.splice(i, 1); continue; }

    let drawX = em.x, drawY = em.y, emSize = 11;
    const owner = em.ownerId ? factionMap.get(em.ownerId) : null;

    if (owner && owner.tiles > 0) {
      // حساب حجم السمايل طردياً مع مساحة الدولة (مثل الاسم تماماً)
      const radius = Math.sqrt(owner.tiles / Math.PI);
      let fontSize = Math.max(3.5, Math.min(radius * 0.42, 22));
      if (owner.id === 1 && owner.tiles < 60) fontSize = 4.2;

      emSize = Math.max(5.5, fontSize * 1.35);
      drawX = owner.centerX;

      // وضعه فوق الاسم والعلم والتاج مباشرة
      const nameY = owner.centerY - fontSize * 0.48;
      let topY = nameY - fontSize * 0.85;
      if (owner.flag && FLAG_IMGS[owner.flag]) topY -= fontSize * 1.15;

      const myPower = owner.tiles * 10 + owner.troops;
      let isLeader = true;
      for (let other of factions) {
        if (other.id !== owner.id && other.tiles > 0 && (other.tiles * 10 + other.troops) > myPower) {
          isLeader = false; break;
        }
      }
      if (isLeader) topY -= fontSize * 1.15;
      drawY = topY - emSize * 0.35;
    }

    // يظل واضحاً بالكامل لمدة 9 ثوانٍ ثم يتلاشى في الثانية الأخيرة
    ctx.globalAlpha = age > 9000 ? 1 - ((age - 9000) / 1000) : 1;
    ctx.font = `bold ${emSize}px sans-serif`;
    ctx.lineWidth = Math.max(0.6, emSize * 0.14);
    ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText(em.text, drawX, drawY);
    ctx.fillStyle = '#fff';
    ctx.fillText(em.text, drawX, drawY);
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}
// === الجزء 8 د: واجهة المعلومات وجدول الصدارة والأونلاين والأزرار ===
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
  if (elSlFill) {
    elSlFill.style.top = 'auto'; elSlFill.style.bottom = '0px';
    elSlFill.style.width = '100%'; elSlFill.style.height = attackPercent + '%';
  }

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
      row.className = 'lb-row'; row.style.color = f.id === 1 ? '#f1c40f' : '#ffffff';
      const nameSpan = document.createElement('span');
      nameSpan.style.cssText = 'display:flex;align-items:center;gap:4px;overflow:hidden;';
      if (f.flag && FLAGS_SVG[f.flag]) {
        const fImg = document.createElement('img'); fImg.src = getFlagDataUrl(f.flag);
        fImg.style.cssText = 'width:15px;height:10px;border-radius:1px;flex-shrink:0;'; nameSpan.appendChild(fImg);
      }
      const txtNode = document.createElement('span'); txtNode.textContent = `${idx + 1}. ${f.name.slice(0, 9)}`;
      nameSpan.appendChild(txtNode);
      const pctSpan = document.createElement('span'); pctSpan.textContent = fPct + '%';
      row.append(nameSpan, pctSpan); lbList.appendChild(row);
    });
  }

  if (pieCtx) {
    pieCtx.clearRect(0, 0, 44, 44);
    let startAngle = -Math.PI / 2, usedTiles = 0;
    activeFactions.slice(0, 10).forEach(f => {
      const sliceAngle = (f.tiles / Math.max(totalLandTiles, 1)) * Math.PI * 2;
      pieCtx.beginPath(); pieCtx.moveTo(22, 22); pieCtx.arc(22, 22, 20, startAngle, startAngle + sliceAngle);
      pieCtx.closePath(); pieCtx.fillStyle = f.color; pieCtx.fill(); startAngle += sliceAngle; usedTiles += f.tiles;
    });
    const remTiles = Math.max(0, totalLandTiles - usedTiles);
    if (remTiles > 0) {
      const remAngle = (remTiles / Math.max(totalLandTiles, 1)) * Math.PI * 2;
      pieCtx.beginPath(); pieCtx.moveTo(22, 22); pieCtx.arc(22, 22, 20, startAngle, startAngle + remAngle);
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
  if (gameState === 'GAMEOVER') return;
  gameState = 'GAMEOVER';
  const title = document.getElementById('go-title'), desc = document.getElementById('go-desc'), player = factionMap.get(1);
  if (title) { title.textContent = isWin ? t('win') : t('lose'); title.style.color = isWin ? '#2ecc71' : '#e74c3c'; }
  if (desc) {
    const pct = player && totalLandTiles > 0 ? ((player.tiles / totalLandTiles) * 100).toFixed(1) : '0.0';
    desc.textContent = `${t('ctrl')} ${pct}%`;
  }
  if (player && totalLandTiles > 0) {
    const pct = (player.tiles / totalLandTiles) * 100;
    const mult = difficulty === 'extreme' ? 3.0 : difficulty === 'vhard' ? 2.2 : difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.2 : 1.0;
    const earned = Math.round((pct * 10 + (isWin || pct >= 98 ? 500 : 0)) * mult);
    if (earned > 15 && typeof window.saveWeeklyPoints === 'function') window.saveWeeklyPoints(earned);
  }
  document.getElementById('gameover-modal')?.classList.remove('hidden');
}
function focusCameraOnSpawn(pt) {
  if (!pt) return;
  cam.zoom = Math.min(cam.maxZoom, Math.max(cam.minZoom, 3.2));
  cam.x = (canvas.width / 2) - (pt.x * cam.zoom); cam.y = (canvas.height / 2) - (pt.y * cam.zoom);
}

function showBattleControls(show) {
  ['hud', 'zoom-box', 'bottom-bar', 'btn-open-comms'].forEach(id => document.getElementById(id)?.classList.toggle('hidden', !show));
  if (!show) document.getElementById('diplo-bar')?.classList.add('hidden');
}

function beginActualMatch(remotePlayers = []) {
  document.getElementById('spawn-msg')?.classList.add('hidden');
  initBattle(remotePlayers); gameState = 'PLAYING';
  showBattleControls(true); refreshFlagIcons(); focusCameraOnSpawn(spawnPoint); updateUI();
}

async function startMatchFlow() {
  if (!spawnPoint) return;
  if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) { beginActualMatch([]); return; }
  const txt = document.getElementById('txt-spawn');
  document.getElementById('btn-start-now')?.classList.add('hidden');
  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, ''), roomKey = `${gameMode}_${selectedMapType}`;
  const myId = 'p_' + Date.now() + '_' + Math.floor(Math.random() * 9999);
  const myData = { id: myId, name: playerName, color: localStorage.getItem('tp_player_color') || playerColor, flag: playerFlag || '', spawn: spawnPoint, ts: Date.now() };
  try { await fetch(`${dbUrl}/rooms/${roomKey}/${myId}.json`, { method: 'PUT', body: JSON.stringify(myData) }); } catch (e) {}

  let left = ONLINE_CONFIG.waitSeconds || 12, foundPlayers = [];
  const timer = setInterval(async () => {
    if (left % 2 === 0) {
      try {
        const res = await fetch(`${dbUrl}/rooms/${roomKey}.json`), data = await res.json();
        if (data) foundPlayers = Object.values(data).filter(p => p && p.id !== myId && (Date.now() - p.ts) < 25000);
      } catch (e) {}
    }
    if (txt) {
      const lang = getLangCode();
      txt.textContent = lang === 'tr'
        ? `Çevrimiçi oyuncu aranıyor... (${left}s) | ${foundPlayers.length} oyuncu`
        : lang === 'en' ? `Searching online players... (${left}s) | ${foundPlayers.length} player(s)`
        : `جاري البحث عن لاعبين أونلاين... (${left}s) | ${foundPlayers.length} لاعب`;
    }
    if (--left < 0) {
      clearInterval(timer);
      fetch(`${dbUrl}/rooms/${roomKey}/${myId}.json`, { method: 'DELETE' }).catch(() => {});
      beginActualMatch(foundPlayers);
    }
  }, 1000);
}
// === الجزء 8 هـ: أزرار التحكم، السحب العمودي، وحلقة التشغيل ===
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
    btn.classList.add('active'); gameMode = btn.dataset.mode || 'br';
  });
});

document.querySelectorAll('[data-map]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-map]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); selectedMapType = btn.dataset.map || 'arab';
  });
});

document.querySelectorAll('[data-diff]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); difficulty = btn.dataset.diff || 'easy';
  });
});

document.querySelectorAll('[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active'); currentLang = btn.dataset.lang || 'auto'; applyLanguage();
  });
});

document.getElementById('sel-lang')?.addEventListener('change', (e) => {
  currentLang = e.target.value; applyLanguage();
});

document.getElementById('btn-play')?.addEventListener('click', () => {
  const inp = document.getElementById('inp-name');
  playerName = (inp && inp.value.trim()) ? inp.value.trim() : 'user';
  localStorage.setItem('tp_player_name', playerName);
  generateMap(); centerCamera(); spawnPoint = null; gameState = 'SPAWN';
  document.querySelectorAll('.overlay, #lobby-screen, #lobby').forEach(el => el.classList.add('hidden'));
  showBattleControls(false);
  document.getElementById('zoom-box')?.classList.remove('hidden');
  document.getElementById('spawn-msg')?.classList.remove('hidden');
  document.getElementById('btn-start-now')?.classList.add('hidden');
});

document.getElementById('btn-start-now')?.addEventListener('click', startMatchFlow);

document.getElementById('z-in')?.addEventListener('click', () => {
  const nz = Math.min(cam.maxZoom, cam.zoom * 1.35);
  cam.x = canvas.width / 2 - (canvas.width / 2 - cam.x) * (nz / cam.zoom);
  cam.y = canvas.height / 2 - (canvas.height / 2 - cam.y) * (nz / cam.zoom); cam.zoom = nz;
});

document.getElementById('z-out')?.addEventListener('click', () => {
  const nz = Math.max(cam.minZoom, cam.zoom / 1.35);
  cam.x = canvas.width / 2 - (canvas.width / 2 - cam.x) * (nz / cam.zoom);
  cam.y = canvas.height / 2 - (canvas.height / 2 - cam.y) * (nz / cam.zoom); cam.zoom = nz;
});
(function setupBottomBarControls() {
  const bBar = document.getElementById('bottom-bar');
  let fadeTimer = null;
  const wakeBar = () => {
    if (!bBar) return;
    bBar.classList.add('bar-active');
    clearTimeout(fadeTimer);
  };
  const sleepBar = () => {
    if (!bBar) return;
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => bBar.classList.remove('bar-active'), 400);
  };
  if (bBar) {
    bBar.addEventListener('touchstart', wakeBar, { passive: true });
    bBar.addEventListener('touchend', sleepBar, { passive: true });
    bBar.addEventListener('touchcancel', sleepBar, { passive: true });
  }

  const vTrack = document.getElementById('slider-track');
  if (vTrack) {
    const updateVerticalSlider = (clientY) => {
      wakeBar();
      const rect = vTrack.getBoundingClientRect();
      const ratio = (rect.bottom - clientY) / rect.height;
      attackPercent = Math.max(1, Math.min(100, Math.round(ratio * 100)));
      updateUI();
    };
    vTrack.addEventListener('touchstart', (e) => { e.stopPropagation(); updateVerticalSlider(e.touches[0].clientY); }, { passive: true });
    vTrack.addEventListener('touchmove', (e) => { e.stopPropagation(); updateVerticalSlider(e.touches[0].clientY); }, { passive: true });
    vTrack.addEventListener('touchend', (e) => { e.stopPropagation(); sleepBar(); }, { passive: true });
    vTrack.addEventListener('click', (e) => { e.stopPropagation(); updateVerticalSlider(e.clientY); sleepBar(); });
  }
  document.getElementById('btn-pct-minus')?.addEventListener('click', () => { wakeBar(); attackPercent = Math.max(1, attackPercent - 5); updateUI(); sleepBar(); });
  document.getElementById('btn-pct-plus')?.addEventListener('click', () => { wakeBar(); attackPercent = Math.min(100, attackPercent + 5); updateUI(); sleepBar(); });
})();

function backToLobby() {
  gameState = 'MENU'; showBattleControls(false);
  document.getElementById('spawn-msg')?.classList.add('hidden');
  document.getElementById('gameover-modal')?.classList.add('hidden');
  document.querySelectorAll('.overlay, #lobby-screen, #lobby').forEach(el => el.classList.remove('hidden'));
}
document.getElementById('btn-exit')?.addEventListener('click', backToLobby);
document.getElementById('btn-go-lobby')?.addEventListener('click', backToLobby);
document.querySelector('.overlay, #lobby-screen, #lobby')?.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });

let lastFrameTime = performance.now(), visualTimer = 0;
function gameLoop(now) {
  const dt = Math.min(now - lastFrameTime, 100); lastFrameTime = now;
  if (gameState === 'PLAYING') {
    updateGame(dt); visualTimer += dt;
    if (visualTimer >= 90) { visualTimer = 0; updateMapVisuals(); updateUI(); }
  }
  render(); requestAnimationFrame(gameLoop);
}
resizeCanvas(); applyLanguage(); requestAnimationFrame(gameLoop);
// === الجزء 8 و: ذكاء البطل (90ث) الأصلي ===
(function setupChampionAI() {
  let autoActive = false, autoEndTime = 0, shipCooldown = 0;

  const getAiLabel = (sec) => {
    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    if (sec === null) return lang === 'tr' ? '👑 Şampiyon AI (90s)' : lang === 'en' ? '👑 Champion AI (90s)' : '👑 ذكاء البطل (90ث)';
    return lang === 'tr' ? `👑 Şampiyon (${sec}s)` : lang === 'en' ? `👑 Champion (${sec}s)` : `👑 البطل (${sec}ث)`;
  };

  const btnAuto = document.createElement('button');
  btnAuto.id = 'btn-autopilot';
  btnAuto.textContent = getAiLabel(null);
  btnAuto.style.cssText = 'position:fixed;top:64px;right:8px;left:auto;z-index:9998;padding:4px 8px;background:rgba(30,39,46,0.9);color:#f1c40f;border:1px solid #f1c40f;border-radius:7px;font-weight:bold;font-size:11px;display:none;box-shadow:0 2px 8px rgba(0,0,0,0.5);';

  document.body.appendChild(btnAuto);

  btnAuto.addEventListener('click', () => {
    autoActive = !autoActive;
    if (autoActive) {
      autoEndTime = performance.now() + 90000;
      btnAuto.style.background = '#27ae60'; btnAuto.style.color = '#ffffff';
    } else {
      btnAuto.style.background = '#1e272e'; btnAuto.style.color = '#f1c40f';
      btnAuto.textContent = getAiLabel(null);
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
    if (!autoActive) { btnAuto.textContent = getAiLabel(null); return; }

    const now = performance.now(), remaining = Math.ceil((autoEndTime - now) / 1000);
    if (remaining <= 0) {
      autoActive = false; btnAuto.style.background = '#1e272e'; btnAuto.style.color = '#f1c40f';
      btnAuto.textContent = getAiLabel(null); return;
    }
    btnAuto.textContent = getAiLabel(remaining);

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
      if ((player.troops > weakestMajor.troops * 1.35 && player.troops > player.tiles * 13) || player.troops > maxCap * 0.70) {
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
// === الجزء 8 و - 2: قائمة بطل الأسبوع ومركز اللاعب (ضمن أفضل 1000) ===
(function setupWeeklyChampion() {
  const getWeekId = () => {
  const d = new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}_W${String(weekNo).padStart(2, '0')}`;
};
    
    const getLangTexts = () => {
      const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
      if (lang === 'tr') return { btn: '🏆 Haftanın Şampiyonu', title: '🏆 En İyi 1000 Sıralaması', empty: 'Henüz puan yok! İlk sen ol!', pts: 'Puan', close: 'Kapat', myRank: 'Sıran', unranked: 'Henüz sıralamada değilsin', top1000: '🔥 İlk 1000 İçindesin!' };
      if (lang === 'en') return { btn: '🏆 Weekly Champion', title: '🏆 Top 1000 Leaderboard', empty: 'No scores yet! Be the first!', pts: 'Pts', close: 'Close', myRank: 'Your Rank', unranked: 'Play to get ranked!', top1000: '🔥 You are in Top 1000!' };
      return { btn: '🏆 بطل الأسبوع', title: '🏆 قائمة أفضل 1000 لاعب', empty: 'لا توجد نقاط بعد! كن أول الأبطال!', pts: 'نقطة', close: 'إغلاق', myRank: 'مركزك', unranked: 'العب لدخول التصنيف!', top1000: '🔥 أنت ضمن أفضل 1000 لاعب!' };
    };
    
    let scoreSavedForMatch = false,
      cachedRankText = '';
    
    const wrapBottom = document.createElement('div');
    wrapBottom.id = 'weekly-bottom-wrap';
    wrapBottom.style.cssText = 'margin-top:10px;display:flex;flex-direction:column;align-items:center;gap:5px;width:100%;';
    
    const btnChamp = document.createElement('button');
    btnChamp.id = 'btn-weekly-champ';
    btnChamp.style.cssText = 'padding:8px 20px;background:linear-gradient(135deg,#f1c40f,#d35400);color:#000;border:none;border-radius:20px;font-weight:bold;font-size:14px;box-shadow:0 4px 12px rgba(0,0,0,0.6);cursor:pointer;';
    
    const myBadge = document.createElement('div');
    myBadge.id = 'my-rank-badge';
    myBadge.style.cssText = 'background:rgba(8,22,36,0.92);border:1px solid #38bdf8;color:#e0f7fa;padding:4px 14px;border-radius:14px;font-size:12px;font-weight:bold;box-shadow:0 2px 8px rgba(0,0,0,0.5);';
    wrapBottom.append(btnChamp, myBadge);
    
    const modal = document.createElement('div');
    modal.id = 'champ-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(4,13,23,0.92);z-index:10000;display:none;align-items:center;justify-content:center;padding:16px;';
    modal.innerHTML = `<div style="background:#0a1929;border:1.5px solid #f1c40f;border-radius:14px;width:100%;max-width:360px;padding:16px;color:#fff;text-align:center;">
    <h2 id="champ-title" style="color:#f1c40f;margin:0 0 10px;font-size:18px;"></h2>
    <div id="champ-list" style="max-height:240px;overflow-y:auto;text-align:start;margin-bottom:10px;"></div>
    <div id="champ-my-box" style="background:rgba(56,189,248,0.15);border:1px solid #38bdf8;border-radius:10px;padding:8px;margin-bottom:12px;font-size:13px;font-weight:bold;color:#fff;"></div>
    <button id="champ-close" style="width:100%;padding:9px;background:#e74c3c;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:14px;"></button>
  </div>`;
      const playBtn = document.getElementById('btn-play');
  if (playBtn && playBtn.parentElement) {
    playBtn.parentElement.style.maxHeight = '92vh';
    playBtn.parentElement.style.overflowY = 'auto';
    playBtn.parentElement.appendChild(wrapBottom);
  } else document.body.appendChild(wrapBottom);
  document.body.appendChild(modal);
    
    const getMySafeKey = () => {
      const curName = (document.getElementById('inp-name')?.value.trim()) || playerName || 'user';
      const curFlag = localStorage.getItem('tp_player_flag') || playerFlag || 'XX';
      return (curName + '_' + curFlag).replace(/[.#$\[\]\/]/g, '_');
    };
      const getFirebaseUid = () => localStorage.getItem('ew_uid') || localStorage.getItem('userId') || '';

  async function saveOnlineScore(points) {
    if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL || points <= 0) return;
    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, ''), weekId = getWeekId();
    const url = `${dbUrl}/weekly_ranks/${weekId}/${getMySafeKey()}.json`;
    try {
      const res = await fetch(url), prev = await res.json();
      const newPts = Number((prev && prev.score) || 0) + Number(points);
      await fetch(url, {
        method: 'PUT',
        body: JSON.stringify({ name: playerName, flag: playerFlag || '', score: newPts, updatedAt: Date.now() })
      });
      fetchMyHomeRank();
    } catch (e) {}
  }
window.saveWeeklyPoints = saveOnlineScore;

  async function fetchMyHomeRank() {
    const txt = getLangTexts();
    if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) { cachedRankText = `🏅 ${txt.myRank}: -- | 0 ${txt.pts}`; return; }
    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, ''), weekId = getWeekId(), myKey = getFirebaseUid();
    try {
      const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`), data = await res.json();
      if (!data) { cachedRankText = `🏅 ${txt.myRank}: -- | 0 ${txt.pts}`; return; }
      const entries = Object.entries(data).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
      const idx = entries.findIndex(([k]) => k === myKey);
      if (idx >= 0) {
        const myPts = entries[idx][1].score || 0;
        const rankNum = idx + 1;
        cachedRankText = rankNum <= 1000
          ? `🏅 ${txt.myRank}: #${rankNum} (Top 1000) | ${myPts} ${txt.pts}`
          : `🏅 ${txt.myRank}: #${rankNum} | ${myPts} ${txt.pts}`;
      } else {
        cachedRankText = `🏅 ${txt.myRank}: -- | 0 ${txt.pts}`;
      }
    } catch (e) {}
  }
  async function loadWeeklyLeaderboard() {
    const txt = getLangTexts(), listEl = document.getElementById('champ-list'), myBox = document.getElementById('champ-my-box');
    document.getElementById('champ-title').textContent = txt.title;
    document.getElementById('champ-close').textContent = txt.close;
    listEl.innerHTML = '<div style="text-align:center;color:#aaa;padding:15px;">⏳ ...</div>';
    myBox.textContent = cachedRankText || txt.unranked;
    if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) { listEl.innerHTML = `<div style="text-align:center;color:#aaa;">${txt.empty}</div>`; return; }
    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, ''), weekId = getWeekId(), myKey = getFirebaseUid();
    try {
      const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`), data = await res.json();
      if (!data) { listEl.innerHTML = `<div style="text-align:center;color:#aaa;padding:15px;">${txt.empty}</div>`; return; }
      const entries = Object.entries(data).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
      const myIdx = entries.findIndex(([k]) => k === myKey);
      if (myIdx >= 0) {
        const myPts = entries[myIdx][1].score || 0, rNum = myIdx + 1;
        myBox.innerHTML = rNum <= 1000
          ? `<div style="color:#2ecc71;">${txt.top1000}</div><div>🏅 ${txt.myRank}: <strong>#${rNum}</strong> | <strong>${myPts}</strong> ${txt.pts}</div>`
          : `<div>🏅 ${txt.myRank}: <strong>#${rNum}</strong> | <strong>${myPts}</strong> ${txt.pts}</div>`;
      } else {
        myBox.textContent = txt.unranked;
      }
      listEl.innerHTML = '';
      entries.slice(0, 1000).forEach(([k, p], idx) => {
        const isMe = k === myKey;
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
        const flagHtml = (p.flag && typeof getFlagDataUrl === 'function' && getFlagDataUrl(p.flag))
          ? `<img src="${getFlagDataUrl(p.flag)}" style="width:18px;height:12px;border-radius:2px;vertical-align:middle;margin:0 5px;">` : '';
        const row = document.createElement('div');
        row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:7px 10px;margin-bottom:5px;border-radius:8px;background:${isMe ? 'rgba(56,189,248,0.28)' : idx === 0 ? 'rgba(241,196,15,0.18)' : 'rgba(255,255,255,0.05)'};border:1px solid ${isMe ? '#38bdf8' : idx === 0 ? '#f1c40f' : 'transparent'};`;
        row.innerHTML = `<span><strong>${medal}</strong> ${flagHtml} ${p.name}</span><span style="color:#2ecc71;font-weight:bold;">${p.score} ${txt.pts}</span>`;
        listEl.appendChild(row);
      });
    } catch (e) { listEl.innerHTML = `<div style="text-align:center;color:#aaa;">${txt.empty}</div>`; }
  }

  btnChamp.addEventListener('click', () => { modal.style.display = 'flex'; loadWeeklyLeaderboard(); });
  document.getElementById('champ-close').addEventListener('click', () => { modal.style.display = 'none'; });
  document.getElementById('inp-name')?.addEventListener('change', fetchMyHomeRank);
  fetchMyHomeRank();

  setInterval(() => {
    const txt = getLangTexts();
    btnChamp.textContent = txt.btn;
    myBadge.textContent = cachedRankText || `🏅 ${txt.myRank}: -- | 0 ${txt.pts}`;
    wrapBottom.style.display = (gameState === 'MENU') ? 'flex' : 'none';
    if (gameState === 'PLAYING') scoreSavedForMatch = false;
    else if (gameState === 'GAMEOVER' && !scoreSavedForMatch) {
      scoreSavedForMatch = true;
      const player = factionMap.get(1);
      if (player && totalLandTiles > 0) {
        const pct = (player.tiles / totalLandTiles) * 100;
        const mult = difficulty === 'extreme' ? 3.0 : difficulty === 'vhard' ? 2.2 : difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.2 : 1.0;
        const earned = Math.round((pct * 10 + (pct >= 98 ? 500 : 0)) * mult);
        if (earned > 15) saveOnlineScore(earned);
      }
    }
  }, 600);
})();
// === الجزء 9: التحديث الشامل لمحاكاة واجهة وتجربة اللعبة الأصلية ===
(function setupProTerritorialUI() {
  let isMatchPanelOpen = true;
  let globalOnlineCount = 1;
  let activeLobbyPlayers = [];
  let previewBotDots = [];
  let isWaitingRoom = false;

  const oldLb = document.getElementById('leaderboard');
  if (oldLb) oldLb.style.display = 'none';

  const proStyle = document.createElement('style');
  proStyle.textContent = `
    #lobby-global-online {
      margin: 10px auto 2px auto;
      padding: 5px 16px;
      background: rgba(8, 22, 36, 0.85);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(56, 189, 248, 0.5);
      border-radius: 999px;
      color: #e0f2fe;
      font-size: 12.5px;
      font-weight: bold;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
    }

    #pro-leaderboard {
      position: fixed;
      left: 8px;
      top: 8px;
      width: 205px;
      z-index: 95;
      background: rgba(12, 20, 28, 0.82);
      backdrop-filter: blur(5px);
      border: 1.5px solid rgba(255, 255, 255, 0.25);
      border-radius: 6px;
      overflow: hidden;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.65);
      font-family: 'Segoe UI', Tahoma, sans-serif;
      transition: width 0.2s ease;
    }

    #pro-leaderboard.hidden { display: none !important; }
    #pro-leaderboard.collapsed { width: auto; min-width: 115px; }

    #pro-lb-header {
      background: linear-gradient(180deg, #24476e, #16304d);
      color: #ffffff;
      font-weight: 800;
      font-size: 12.5px;
      padding: 5px 9px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      letter-spacing: 0.4px;
    }

    #pro-leaderboard.collapsed #pro-lb-header { border-bottom: none; }
    #pro-leaderboard.collapsed #pro-lb-body { display: none; }

    .pro-lb-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 3.5px 8px;
      font-size: 11.5px;
      color: #f1f5f9;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }

    .pro-lb-row.is-me {
      background: rgba(22, 163, 74, 0.78);
      color: #ffffff;
      font-weight: bold;
      border-top: 1px solid rgba(74, 222, 128, 0.5);
    }

    .pro-lb-left {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      max-width: 140px;
    }

    .pro-real-dot {
      width: 7px;
      height: 7px;
      min-width: 7px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 6px #22c55e;
      display: inline-block;
    }

    .pro-lb-score {
      font-family: monospace;
      font-weight: bold;
      font-size: 11.5px;
      color: #fde047;
    }

    #bottom-bar {
      top: 58% !important;
    }
    #bottom-bar #slider-track {
      height: 185px !important;
      min-height: 185px !important;
    }

    #active-attack-hud {
      position: fixed;
      top: 102px;
      right: 8px;
      width: 175px;
      height: 26px;
      z-index: 94;
      background: rgba(15, 23, 32, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 5px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.7);
    }

    #active-attack-hud.hidden { display: none !important; }

    #atk-cancel-btn, #atk-boost-btn {
      width: 26px;
      height: 100%;
      border: none;
      font-weight: 900;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      padding: 0;
    }

    #atk-cancel-btn {
      background: rgba(220, 38, 38, 0.9);
      color: #ffffff;
    }

    #atk-boost-btn {
      background: rgba(22, 163, 74, 0.9);
      color: #ffffff;
    }

    #atk-progress-fill {
      position: absolute;
      left: 26px;
      top: 0;
      bottom: 0;
      width: 50%;
      background: #2ecc71;
      opacity: 0.75;
      transition: width 0.1s linear;
      z-index: 1;
    }

    #atk-troops-label {
      position: relative;
      z-index: 2;
      font-family: monospace;
      font-weight: 900;
      font-size: 12px;
      color: #ffffff;
      text-shadow: 0 1px 3px #000;
      pointer-events: none;
    }

    #spawn-msg {
      top: 10px !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      width: 92vw !important;
      max-width: 390px !important;
      background: rgba(8, 20, 34, 0.92) !important;
      border: 1.5px solid #38bdf8 !important;
      border-radius: 14px !important;
      padding: 10px 14px !important;
      flex-direction: column !important;
      gap: 8px !important;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.85) !important;
    }

    #wait-progress-wrap {
      width: 100%;
      height: 6px;
      background: rgba(255, 255, 255, 0.12);
      border-radius: 999px;
      overflow: hidden;
      display: none;
    }

    #wait-progress-bar {
      height: 100%;
      width: 100%;
      background: linear-gradient(90deg, #38bdf8, #22c55e);
      transition: width 0.25s linear;
    }

    #wait-players-pills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 5px;
      max-height: 54px;
      overflow-y: auto;
    }

    .wait-pill {
      background: rgba(34, 197, 94, 0.18);
      border: 1px solid rgba(34, 197, 94, 0.6);
      color: #dcfce7;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: bold;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    #map-intel-card {
      position: fixed;
      right: 10px;
      bottom: 72px;
      z-index: 90;
      background: rgba(10, 18, 26, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 7px 10px;
      color: #e2e8f0;
      font-size: 11px;
      text-align: end;
      pointer-events: none;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6);
    }
    #map-intel-card.hidden { display: none !important; }
  `;
  document.head.appendChild(proStyle);

  function getProTexts() {
    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    if (lang === 'tr') {
      return {
        globalOnline: `${globalOnlineCount} Çevrimiçi Oyuncu`,
        lbTitle: 'LİDER TABLOSU',
        onlineOnly: 'Çevrimiçi',
        waitTitle: 'Savaş Başlıyor...',
        joined: 'Katılan Oyuncular',
        mapSize: 'Harita Boyutu',
        realHumans: 'Gerçek Oyuncu'
      };
    }
    if (lang === 'en') {
      return {
        globalOnline: `${globalOnlineCount} Players Online`,
        lbTitle: 'LEADERBOARD',
        onlineOnly: 'Online',
        waitTitle: 'Battle Starting...',
        joined: 'Players Joined',
        mapSize: 'Map Size',
        realHumans: 'Real Players'
      };
    }
    return {
      globalOnline: `${globalOnlineCount} لاعب أونلاين`,
      lbTitle: 'جدول الصدارة',
      onlineOnly: 'أونلاين',
      waitTitle: 'تبدأ المعركة خلال',
      joined: 'المنضمون للمعركة',
      mapSize: 'أبعاد الخريطة',
      realHumans: 'لاعبون حقيقيون'
    };
  }

  const lobbyBadge = document.createElement('div');
  lobbyBadge.id = 'lobby-global-online';
  const playBtn = document.getElementById('btn-play');
  if (playBtn && playBtn.parentElement) {
    const weeklyWrap = document.getElementById('weekly-bottom-wrap');
    if (weeklyWrap) playBtn.parentElement.insertBefore(lobbyBadge, weeklyWrap);
    else playBtn.parentElement.appendChild(lobbyBadge);
  }

  const proLb = document.createElement('div');
  proLb.id = 'pro-leaderboard';
  proLb.className = 'hidden';
  proLb.innerHTML = `
    <div id="pro-lb-header">
      <span id="pro-lb-title">جدول الصدارة</span>
      <span id="pro-lb-arrow">▲</span>
    </div>
    <div id="pro-lb-body"></div>
  `;
  document.body.appendChild(proLb);

  proLb.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  proLb.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
  document.getElementById('pro-lb-header').addEventListener('click', (e) => {
    e.stopPropagation();
    isMatchPanelOpen = !isMatchPanelOpen;
    proLb.classList.toggle('collapsed', !isMatchPanelOpen);
    document.getElementById('pro-lb-arrow').textContent = isMatchPanelOpen ? '▲' : '▼';
    updateProLeaderboard();
  });

  const atkHud = document.createElement('div');
  atkHud.id = 'active-attack-hud';
  atkHud.className = 'hidden';
  atkHud.innerHTML = `
    <button id="atk-cancel-btn" type="button">✕</button>
    <div id="atk-progress-fill"></div>
    <span id="atk-troops-label">0</span>
    <button id="atk-boost-btn" type="button">+</button>
  `;
  document.body.appendChild(atkHud);

  let initialAttackBatch = 1;
  document.getElementById('atk-cancel-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const player = factionMap.get(1);
    if (player && player.attackTroops > 0) {
      player.troops += Math.floor(player.attackTroops * 0.92);
      player.attackTroops = 0;
      player.targetId = 0;
      atkHud.classList.add('hidden');
      if (typeof updateUI === 'function') updateUI();
    }
  });

  document.getElementById('atk-boost-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const player = factionMap.get(1);
    if (player && player.attackTroops > 0 && player.troops > 10) {
      const extra = Math.floor(player.troops * (attackPercent / 100));
      if (extra >= 2) {
        player.troops -= extra;
        player.attackTroops += extra;
        initialAttackBatch += extra;
      }
    }
  });

  const spawnMsg = document.getElementById('spawn-msg');
  const waitProgWrap = document.createElement('div');
  waitProgWrap.id = 'wait-progress-wrap';
  waitProgWrap.innerHTML = `<div id="wait-progress-bar"></div>`;
  const waitPills = document.createElement('div');
  waitPills.id = 'wait-players-pills';
  if (spawnMsg) spawnMsg.append(waitProgWrap, waitPills);

  const mapIntel = document.createElement('div');
  mapIntel.id = 'map-intel-card';
  mapIntel.className = 'hidden';
  document.body.appendChild(mapIntel);

  function generatePreviewDots() {
    previewBotDots = [];
    if (typeof mapGrid === 'undefined') return;
    for (let i = 0; i < 130; i++) {
      const rx = 25 + Math.floor(Math.random() * (MAP_W - 50));
      const ry = 25 + Math.floor(Math.random() * (MAP_H - 50));
      if (mapGrid[ry * MAP_W + rx] === LAND) previewBotDots.push({ x: rx, y: ry });
    }
  }

  const origRender = window.render;
  if (typeof origRender === 'function') {
    window.render = function () {
      origRender();
      if (gameState === 'SPAWN') {
        ctx.save();
        ctx.translate(cam.x, cam.y);
        ctx.scale(cam.zoom, cam.zoom);

        for (let d of previewBotDots) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(203, 213, 225, 0.45)';
          ctx.fill();
        }

        const pulse = 3.8 + Math.sin(performance.now() * 0.008) * 1.1;
        activeLobbyPlayers.forEach(rp => {
          if (rp && rp.spawn) {
            ctx.beginPath();
            ctx.arc(rp.spawn.x, rp.spawn.y, pulse, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(rp.spawn.x, rp.spawn.y, 2.8, 0, Math.PI * 2);
            ctx.fillStyle = '#facc15';
            ctx.fill();
          }
        });
        ctx.restore();
      }
    };
  }

  window.handleMapTap = function (tx, ty) {
    const player = factionMap.get(1);
    if (!player || player.tiles === 0) return;
    const clickedType = mapGrid[ty * MAP_W + tx];
    const clickedOwner = ownerGrid[ty * MAP_W + tx];

    if (player.attackTroops > 0 && clickedOwner > 1 && player.targetId === clickedOwner) {
      executeAttackAt(tx, ty);
      return;
    }

    if (clickedType === LAND && clickedOwner === 1) {
      openContextMenu('SELF', tx, ty, 1);
    } else if (clickedType === LAND && clickedOwner === 0) {
      openContextMenu('EMPTY', tx, ty, 0);
    } else if (clickedType === LAND && clickedOwner > 1) {
      const target = factionMap.get(clickedOwner);
      if (!target) return;
      const isFriend = player.allies.has(clickedOwner) || target.teamId === player.teamId;
      openContextMenu(isFriend ? 'FRIEND' : 'ENEMY', tx, ty, clickedOwner);
    } else if (clickedType === SEA) {
      openContextMenu('EMPTY', tx, ty, 0);
    }
  };

  function updateProLeaderboard() {
    const txt = getProTexts();
    lobbyBadge.textContent = txt.globalOnline;

    if (gameState === 'SPAWN') {
      mapIntel.classList.remove('hidden');
      const onlineInRoom = 1 + activeLobbyPlayers.length;
      mapIntel.innerHTML = `<div style="color:#38bdf8;font-weight:bold;">${txt.mapSize}: ${MAP_W}x${MAP_H}</div><div style="color:#22c55e;font-weight:bold;">🟢 ${txt.realHumans}: ${onlineInRoom}</div>`;
    } else {
      mapIntel.classList.add('hidden');
    }

    if (gameState !== 'PLAYING') {
      proLb.classList.add('hidden');
      atkHud.classList.add('hidden');
      return;
    }

    proLb.classList.remove('hidden');
    const active = factions.filter(f => f.tiles > 0).sort((a, b) => (b.tiles * 10 + b.troops) - (a.tiles * 10 + a.troops));
    const realPlayersCount = active.filter(f => !f.isBot).length;

    const headerTitle = document.getElementById('pro-lb-title');
    if (!isMatchPanelOpen) {
      headerTitle.textContent = `🟢 ${realPlayersCount} ${txt.onlineOnly}`;
    } else {
      headerTitle.textContent = `${txt.lbTitle} (${realPlayersCount})`;
      const bodyEl = document.getElementById('pro-lb-body');
      const top5 = active.slice(0, 5);
      const myRankIdx = active.findIndex(f => f.id === 1);
      const listToShow = [...top5];
      if (myRankIdx >= 5) listToShow.push(active[myRankIdx]);

      bodyEl.innerHTML = listToShow.map((f) => {
        const rank = active.findIndex(x => x.id === f.id) + 1;
        const isMe = f.id === 1;
        const isReal = !f.isBot;
        const crown = rank === 1 ? '👑 ' : '';
        const dot = isReal ? `<span class="pro-real-dot"></span>` : '';
        const flagHtml = (f.flag && typeof getFlagDataUrl === 'function' && getFlagDataUrl(f.flag))
          ? `<img src="${getFlagDataUrl(f.flag)}" style="width:15px;height:10px;border-radius:1px;">` : '';
        const score = typeof formatTroops === 'function' ? formatTroops(f.troops) : Math.floor(f.troops);

        return `<div class="pro-lb-row ${isMe ? 'is-me' : ''}"><div class="pro-lb-left"><span>${rank}.</span> ${crown}${dot}${flagHtml} <span>${f.name}</span></div><span class="pro-lb-score">${score}</span></div>`;
      }).join('');
    }

    const player = factionMap.get(1);
    if (player && player.attackTroops > 0) {
      if (player.attackTroops > initialAttackBatch) initialAttackBatch = player.attackTroops;
      atkHud.classList.remove('hidden');
      const fillEl = document.getElementById('atk-progress-fill');
      const lblEl = document.getElementById('atk-troops-label');
      const pct = Math.max(4, Math.min(100, (player.attackTroops / Math.max(1, initialAttackBatch)) * 100));
      fillEl.style.width = `calc(${pct}% - 52px)`;
      fillEl.style.background = player.color || '#2ecc71';
      lblEl.textContent = typeof formatTroops === 'function' ? formatTroops(player.attackTroops) : Math.floor(player.attackTroops);
    } else {
      initialAttackBatch = 1;
      atkHud.classList.add('hidden');
    }
  }

  const oldStartBtn = document.getElementById('btn-start-now');
  if (oldStartBtn) {
    const newStartBtn = oldStartBtn.cloneNode(true);
    oldStartBtn.parentNode.replaceChild(newStartBtn, oldStartBtn);
    newStartBtn.addEventListener('click', async () => {
      if (!spawnPoint || isWaitingRoom) return;
      isWaitingRoom = true;
      newStartBtn.classList.add('hidden');
      waitProgWrap.style.display = 'block';

      if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) {
        isWaitingRoom = false;
        waitProgWrap.style.display = 'none';
        beginActualMatch([]);
        return;
      }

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
        await fetch(`${dbUrl}/rooms/${roomKey}/${myId}.json`, { method: 'PUT', body: JSON.stringify(myData) });
      } catch (e) {}

      const totalWait = ONLINE_CONFIG.waitSeconds || 12;
      let left = totalWait;
      activeLobbyPlayers = [];

      const timer = setInterval(async () => {
        const txt = getProTexts();
        const progBar = document.getElementById('wait-progress-bar');
        if (progBar) progBar.style.width = `${Math.max(0, (left / totalWait) * 100)}%`;

        if (left % 2 === 0) {
          try {
            const res = await fetch(`${dbUrl}/rooms/${roomKey}.json`);
            const data = await res.json();
            if (data) {
              activeLobbyPlayers = Object.values(data).filter(p => p && p.id !== myId && (Date.now() - p.ts) < 25000);
            }
          } catch (e) {}
        }

        const txtEl = document.getElementById('txt-spawn');
        if (txtEl) {
          txtEl.innerHTML = `⏳ ${txt.waitTitle} <strong style="color:#facc15;font-size:15px;">${left}s</strong>`;
        }

        const allJoined = [{ name: playerName, flag: playerFlag }, ...activeLobbyPlayers];
        waitPills.innerHTML = allJoined.map(p => {
          const fImg = (p.flag && typeof getFlagDataUrl === 'function' && getFlagDataUrl(p.flag))
            ? `<img src="${getFlagDataUrl(p.flag)}" style="width:14px;height:10px;border-radius:1px;">` : '';
          return `<span class="wait-pill">🟢 ${fImg} ${p.name}</span>`;
        }).join('');

        if (--left < 0) {
          clearInterval(timer);
          isWaitingRoom = false;
          waitProgWrap.style.display = 'none';
          waitPills.innerHTML = '';
          const joinedToStart = [...activeLobbyPlayers];
          activeLobbyPlayers = [];
          fetch(`${dbUrl}/rooms/${roomKey}/${myId}.json`, { method: 'DELETE' }).catch(() => {});
          beginActualMatch(joinedToStart);
        }
      }, 1000);
    });
  }

  document.getElementById('btn-play')?.addEventListener('click', () => {
    setTimeout(generatePreviewDots, 50);
  });

  const sessionKey = 'u_' + Date.now() + '_' + Math.floor(Math.random() * 99999);
  async function syncGlobalPresence() {
    lobbyBadge.textContent = getProTexts().globalOnline;
    if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) return;
    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
    try {
      await fetch(`${dbUrl}/presence/${sessionKey}.json`, {
        method: 'PUT',
        body: JSON.stringify({ ts: Date.now() })
      });
      const res = await fetch(`${dbUrl}/presence.json`);
      const data = await res.json();
      if (data) {
        const now = Date.now();
        let activeCount = 0;
        Object.entries(data).forEach(([k, val]) => {
          if (val && (now - val.ts) < 25000) activeCount++;
          else if (val && (now - val.ts) > 60000) fetch(`${dbUrl}/presence/${k}.json`, { method: 'DELETE' }).catch(() => {});
        });
        globalOnlineCount = Math.max(1, activeCount);
        lobbyBadge.textContent = getProTexts().globalOnline;
      }
    } catch (e) {}
  }

  document.querySelectorAll('[data-lang], #sel-lang').forEach(el => {
    el.addEventListener('click', () => setTimeout(updateProLeaderboard, 50));
    el.addEventListener('change', () => setTimeout(updateProLeaderboard, 50));
  });

  syncGlobalPresence();
  setInterval(syncGlobalPresence, 8000);
  setInterval(updateProLeaderboard, 150);
})();
// === الجزء 10: قواعد الهجوم البري والبحري الدقيقة ومنع القوائم في البحر ===
(function fixLobbyAndSmartCombatRules() {
  const lobbyFixStyle = document.createElement('style');
  lobbyFixStyle.textContent = `
    .overlay, #lobby-screen, #lobby {
      overflow-y: auto !important;
      padding: 12px 10px 110px 10px !important;
      align-items: flex-start !important;
    }
    .overlay .tactical-panel, .overlay .lobby-card,
    #lobby-screen .tactical-panel, #lobby-screen .lobby-card {
      padding: 14px 12px !important;
      margin-bottom: 40px !important;
    }
    #lobby-global-online {
      margin: 6px auto 2px auto !important;
      padding: 4px 14px !important;
      font-size: 12px !important;
    }
    #weekly-bottom-wrap {
      margin-top: 6px !important;
      gap: 4px !important;
    }
    #btn-weekly-champ {
      padding: 6px 18px !important;
      font-size: 13px !important;
    }
  `;
  document.head.appendChild(lobbyFixStyle);

  function hasSeaAccess(ownerId, nearX = -1, nearY = -1) {
    if (ownerId > 0) {
      const f = factionMap.get(ownerId);
      if (!f || f.tiles === 0) return false;
      for (let i = 0; i < f.frontier.length; i++) {
        const idx = f.frontier[i];
        if (ownerGrid[idx] !== ownerId) continue;
        const x = idx % MAP_W, y = Math.floor(idx / MAP_W);
        if ((x > 0 && mapGrid[idx - 1] === SEA) ||
            (x < MAP_W - 1 && mapGrid[idx + 1] === SEA) ||
            (y > 0 && mapGrid[idx - MAP_W] === SEA) ||
            (y < MAP_H - 1 && mapGrid[idx + MAP_W] === SEA)) {
          return true;
        }
      }
      return false;
    } else if (nearX >= 0 && nearY >= 0) {
      for (let dy = -35; dy <= 35; dy++) {
        for (let dx = -35; dx <= 35; dx++) {
          const nx = nearX + dx, ny = nearY + dy;
          if (nx > 0 && nx < MAP_W - 1 && ny > 0 && ny < MAP_H - 1) {
            const idx = ny * MAP_W + nx;
            if (mapGrid[idx] === LAND && ownerGrid[idx] === 0) {
              if (mapGrid[idx - 1] === SEA || mapGrid[idx + 1] === SEA ||
                  mapGrid[idx - MAP_W] === SEA || mapGrid[idx + MAP_W] === SEA) {
                return true;
              }
            }
          }
        }
      }
      return false;
    }
    return false;
  }

  function findCoastalTargetPoint(targetOwnerId, clickX, clickY) {
    let bestPt = null;
    let bestDist = Infinity;

    if (targetOwnerId > 0) {
      const target = factionMap.get(targetOwnerId);
      if (!target) return null;
      for (let i = 0; i < target.frontier.length; i++) {
        const idx = target.frontier[i];
        if (ownerGrid[idx] !== targetOwnerId) continue;
        const x = idx % MAP_W, y = Math.floor(idx / MAP_W);
        const isCoast = (x > 0 && mapGrid[idx - 1] === SEA) ||
                        (x < MAP_W - 1 && mapGrid[idx + 1] === SEA) ||
                        (y > 0 && mapGrid[idx - MAP_W] === SEA) ||
                        (y < MAP_H - 1 && mapGrid[idx + MAP_W] === SEA);
        if (isCoast) {
          const d = Math.hypot(x - clickX, y - clickY);
          if (d < bestDist) {
            bestDist = d;
            bestPt = { x, y };
          }
        }
      }
    } else {
      for (let dy = -45; dy <= 45; dy++) {
        for (let dx = -45; dx <= 45; dx++) {
          const x = clickX + dx, y = clickY + dy;
          if (x > 0 && x < MAP_W - 1 && y > 0 && y < MAP_H - 1) {
            const idx = y * MAP_W + x;
            if (mapGrid[idx] === LAND && ownerGrid[idx] === 0) {
              const isCoast = mapGrid[idx - 1] === SEA || mapGrid[idx + 1] === SEA ||
                              mapGrid[idx - MAP_W] === SEA || mapGrid[idx + MAP_W] === SEA;
              if (isCoast) {
                const d = Math.hypot(dx, dy);
                if (d < bestDist) {
                  bestDist = d;
                  bestPt = { x, y };
                }
              }
            }
          }
        }
      }
    }
    return bestPt;
  }
  window.executeAttackAt = function (tx, ty) {
    const player = factionMap.get(1);
    if (!player || player.tiles === 0) return;

    const clickedType = mapGrid[ty * MAP_W + tx];
    if (clickedType !== LAND) return;

    const clickedOwner = ownerGrid[ty * MAP_W + tx];
    if (clickedOwner === 1) return;

    const sendAmount = Math.floor(player.troops * (attackPercent / 100));
    if (sendAmount < 2) return;

    if (clickedOwner > 1 && player.allies.has(clickedOwner)) {
      const allyObj = factionMap.get(clickedOwner);
      if (allyObj && allyObj.teamId !== player.teamId) {
        player.allies.delete(clickedOwner);
        allyObj.allies.delete(1);
        spawnEmote(allyObj.centerX, allyObj.centerY, '💔');
      } else {
        return;
      }
    }

    if (isBorderingTarget(player, clickedOwner)) {
      player.troops -= sendAmount;
      if (player.targetId === clickedOwner && player.attackTroops > 0) {
        player.attackTroops += sendAmount;
      } else {
        if (player.attackTroops > 0) player.troops += Math.floor(player.attackTroops * 0.85);
        player.attackTroops = sendAmount;
        player.targetId = clickedOwner;
      }
      return;
    }

    if (hasSeaAccess(1) && hasSeaAccess(clickedOwner, tx, ty)) {
      const coastalLanding = findCoastalTargetPoint(clickedOwner, tx, ty);
      if (coastalLanding) {
        const naval = findSmartLandingAndCoast(player, coastalLanding.x, coastalLanding.y);
        if (naval) {
          const targetObj = clickedOwner > 0 ? factionMap.get(clickedOwner) : null;
          if (targetObj && targetObj.teamId === player.teamId) return;
          player.troops -= sendAmount;
          ships.push({
            ownerId: 1,
            color: player.color,
            troops: sendAmount,
            x: naval.coast.x,
            y: naval.coast.y,
            tx: naval.landing.x,
            ty: naval.landing.y
          });
          return;
        }
      }
    }

    spawnEmote(tx, ty, '🚫', 1);
  };

  let lastTapRecord = { x: -1, y: -1, time: 0, owner: -1 };

  window.handleMapTap = function (tx, ty) {
    const player = factionMap.get(1);
    if (!player || player.tiles === 0) return;

    const clickedType = mapGrid[ty * MAP_W + tx];
    const dBar = document.getElementById('diplo-bar');

    if (clickedType === SEA) {
      if (dBar) dBar.classList.add('hidden');
      lastTapRecord = { x: -1, y: -1, time: 0, owner: -1 };
      return;
    }

    const clickedOwner = ownerGrid[ty * MAP_W + tx];
    const now = performance.now();
    const isDoubleTap = (now - lastTapRecord.time < 650) &&
                        (Math.hypot(tx - lastTapRecord.x, ty - lastTapRecord.y) < 35);

    if (clickedOwner === 1) {
      lastTapRecord = { x: tx, y: ty, time: now, owner: 1 };
      openContextMenu('SELF', tx, ty, 1);
      return;
    }

    if (isDoubleTap) {
      if (dBar) dBar.classList.add('hidden');
      lastTapRecord = { x: -1, y: -1, time: 0, owner: -1 };

      if (clickedOwner > 1) {
        const target = factionMap.get(clickedOwner);
        if (target && (player.allies.has(clickedOwner) || target.teamId === player.teamId)) {
          const gift = Math.floor(player.troops * (attackPercent / 100));
          if (gift >= 5 && player.troops > gift) {
            player.troops -= gift;
            target.troops += gift;
            spawnEmote(target.centerX, target.centerY, `💰+${gift}`);
            if (typeof updateUI === 'function') updateUI();
          }
          return;
        }
      }

      executeAttackAt(tx, ty);
      return;
    }

    lastTapRecord = { x: tx, y: ty, time: now, owner: clickedOwner };

    if (clickedOwner === 0) {
      openContextMenu('EMPTY', tx, ty, 0);
    } else if (clickedOwner > 1) {
      const target = factionMap.get(clickedOwner);
      if (!target) return;
      const isFriend = player.allies.has(clickedOwner) || target.teamId === player.teamId;
      openContextMenu(isFriend ? 'FRIEND' : 'ENEMY', tx, ty, clickedOwner);
    }
  };
})();
// === الجزء 11: عداد الأونلاين العلوي + إظهار أسفل القائمة العربية + شاشة نهاية ملكية ===
(function polishLobbyAndVictoryModal() {
  // 1. نقل عداد الأونلاين للزاوية اليسرى العليا وضغط ارتفاع اللوبي ليظهر كاملاً بالعربية
  const finalUiStyle = document.createElement('style');
  finalUiStyle.textContent = `
    /* شارة الأونلاين في الزاوية اليسرى العليا من القائمة الرئيسية */
    #lobby-global-online {
      position: fixed !important;
      top: 10px !important;
      left: 10px !important;
      right: auto !important;
      margin: 0 !important;
      z-index: 150 !important;
      padding: 5px 12px !important;
      background: linear-gradient(135deg, rgba(10, 28, 46, 0.92), rgba(6, 18, 30, 0.95)) !important;
      backdrop-filter: blur(8px) !important;
      border: 1px solid rgba(56, 189, 248, 0.6) !important;
      border-radius: 10px !important;
      color: #e0f2fe !important;
      font-size: 11.5px !important;
      font-weight: 800 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.65), inset 0 0 8px rgba(56, 189, 248, 0.15) !important;
    }

    /* ضبط ارتفاع عناصر القائمة الرئيسية لتظهر كاملة بدون قص في اللغة العربية */
    .overlay, #lobby-screen, #lobby {
      padding: 36px 10px 75px 10px !important;
      overflow-y: auto !important;
    }
    .overlay .tactical-panel, .overlay .lobby-card,
    #lobby-screen .tactical-panel, #lobby-screen .lobby-card {
      padding: 10px 12px !important;
    }
    .overlay h1, #lobby-screen h1, #lobby h1 {
      font-size: 21px !important;
      margin: 4px 0 !important;
    }
    .overlay .input-group, #lobby-screen .input-group {
      margin-bottom: 8px !important;
    }
    .overlay button, #lobby-screen button {
      padding-top: 6px !important;
      padding-bottom: 6px !important;
    }
    #btn-play {
      padding: 10px !important;
      margin-top: 6px !important;
      font-size: 15px !important;
    }
    #weekly-bottom-wrap {
      margin-top: 8px !important;
      gap: 4px !important;
    }
    #btn-weekly-champ {
      padding: 7px 18px !important;
      font-size: 13px !important;
    }
    #my-rank-badge {
      padding: 3px 12px !important;
      font-size: 11.5px !important;
    }

    /* تصميم نافذة نهاية المباراة الملكية */
    #gameover-modal {
      background: radial-gradient(circle at center, rgba(8, 22, 38, 0.88), rgba(2, 8, 16, 0.96)) !important;
      backdrop-filter: blur(6px) !important;
      z-index: 9999 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    #gameover-modal.hidden {
      display: none !important;
    }
    #gameover-modal .lobby-card {
      background: linear-gradient(160deg, rgba(13, 33, 54, 0.98), rgba(6, 16, 28, 0.99)) !important;
      border: 2px solid #f1c40f !important;
      border-radius: 18px !important;
      padding: 20px 18px !important;
      max-width: 330px !important;
      width: 88vw !important;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.9), 0 0 25px rgba(241, 196, 15, 0.25) !important;
    }
    .go-crown-hero {
      font-size: 52px;
      line-height: 1.1;
      margin-bottom: 6px;
      filter: drop-shadow(0 0 14px rgba(250, 204, 21, 0.75));
      animation: crownFloat 2s ease-in-out infinite;
    }
    @keyframes crownFloat {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-5px) scale(1.06); }
    }
    .go-stats-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin: 12px 0 16px 0;
    }
    .go-stat-box {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 10px;
      padding: 8px 6px;
    }
    .go-stat-lbl {
      font-size: 11px;
      color: #94a3b8;
      margin-bottom: 3px;
    }
    .go-stat-val {
      font-size: 16px;
      font-weight: 900;
      color: #38bdf8;
      font-family: monospace;
    }
    .go-stat-box.points-box {
      border-color: rgba(250, 204, 21, 0.55);
      background: rgba(250, 204, 21, 0.08);
    }
    .go-stat-box.points-box .go-stat-val {
      color: #facc15;
    }
  `;
  document.head.appendChild(finalUiStyle);

  // 2. إظهار شارة الأونلاين العلوية فقط في القائمة الرئيسية وإخفاؤها أثناء اللعب
  const badgeEl = document.getElementById('lobby-global-online');
  if (badgeEl) {
    document.body.appendChild(badgeEl);
    setInterval(() => {
      badgeEl.style.display = (typeof gameState !== 'undefined' && gameState === 'MENU') ? 'inline-flex' : 'none';
    }, 250);
  }

  // 3. تحديث نافذة نهاية المباراة بتصميم ملكي مع التاج والنقاط المكتسبة
  window.endGame = function (isWin) {
    if (gameState === 'GAMEOVER') return;
    gameState = 'GAMEOVER';

    const modal = document.getElementById('gameover-modal');
    const card = modal ? modal.querySelector('.lobby-card') : null;
    const player = factionMap.get(1);

    const rawPct = (player && totalLandTiles > 0) ? (player.tiles / totalLandTiles) * 100 : 0;
    const pctStr = rawPct.toFixed(1) + '%';
    const mult = difficulty === 'extreme' ? 3.0 : difficulty === 'vhard' ? 2.2 : difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.2 : 1.0;
    const earned = Math.round((rawPct * 10 + (isWin || rawPct >= 98 ? 500 : 0)) * mult);

    if (earned > 15 && typeof window.saveWeeklyPoints === 'function') {
      window.saveWeeklyPoints(earned);
    }

    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    const labels = lang === 'tr'
      ? { win: 'KRALİYET ZAFERİ!', lose: 'SAVAŞ SONA ERDİ', ctrl: 'Hakimiyet', pts: 'Kazanılan Puan', lobby: 'Lobiye Dön 🏠' }
      : lang === 'en'
      ? { win: 'ROYAL VICTORY!', lose: 'BATTLE ENDED', ctrl: 'Territory', pts: 'Points Earned', lobby: 'Back to Lobby 🏠' }
      : { win: 'انتصار ملكي عظيم!', lose: 'انتهت المعركة!', ctrl: 'نسبة السيطرة', pts: 'النقاط المكتسبة', lobby: 'العودة للوبي 🏠' };

    if (card) {
      const heroIcon = isWin ? '👑' : '⚔️';
      const titleColor = isWin ? '#facc15' : '#f87171';
      card.style.borderColor = isWin ? '#f1c40f' : '#ef4444';

      card.innerHTML = `
        <div class="go-crown-hero">${heroIcon}</div>
        <h1 style="color:${titleColor};font-size:21px;margin:0 0 4px 0;text-shadow:0 2px 10px rgba(0,0,0,0.8);">${isWin ? labels.win : labels.lose}</h1>
        <div style="color:#cbd5e1;font-size:13px;font-weight:bold;">${playerName}</div>
        <div class="go-stats-grid">
          <div class="go-stat-box">
            <div class="go-stat-lbl">${labels.ctrl}</div>
            <div class="go-stat-val">${pctStr}</div>
          </div>
          <div class="go-stat-box points-box">
            <div class="go-stat-lbl">${labels.pts}</div>
            <div class="go-stat-val">+${earned} 🏆</div>
          </div>
        </div>
        <button id="btn-go-lobby-pro" type="button" style="width:100%;padding:11px;background:linear-gradient(135deg,#22c55e,#15803d);color:#fff;border:1px solid #86efac;border-radius:10px;font-weight:900;font-size:15px;box-shadow:0 4px 15px rgba(34,197,94,0.45);cursor:pointer;">${labels.lobby}</button>
      `;

      document.getElementById('btn-go-lobby-pro')?.addEventListener('click', () => {
        if (typeof backToLobby === 'function') backToLobby();
      });
    }

    if (modal) modal.classList.remove('hidden');
  };
})();
// === الجزء 12: محاذاة شريط الهجوم للأعلى وتصغيره 75% وتحريك زر التكبير للأسفل ===
(function adjustHudPositions() {
  const hudPosStyle = document.createElement('style');
  hudPosStyle.textContent = `
    /* 1. رفع شريط الهجوم النشط للأعلى بمحاذات أونلاين وتصغير عرضه إلى 75% */
    #active-attack-hud {
      top: 10px !important;
      right: 8px !important;
      width: 132px !important; /* 75% من العرض السابق 175px */
      height: 24px !important;
      z-index: 96 !important;
    }

    #atk-cancel-btn, #atk-boost-btn {
      width: 22px !important;
      font-size: 12px !important;
    }

    #atk-troops-label {
      font-size: 11px !important;
    }

    /* إزاحة شارة البطل للأسفل قليلاً حتى لا تتداخل مع شريط الهجوم العلوي */
    #hero-badge, .hero-badge, #ai-hero-badge {
      top: 42px !important;
    }

    /* 2. تحريك أزرار التكبير (+) والتصغير (-) للأسفل قليلاً */
    #zoom-controls, .zoom-controls {
      top: auto !important;
      bottom: 85px !important;
      right: 8px !important;
    }
    #btn-zoom-in {
      margin-top: 35px !important;
    }
  `;
  document.head.appendChild(hudPosStyle);

  // ضبط موضع شارة البطل وأزرار الزوم برمجياً في حال كانت محددة بـ style مباشر
  setInterval(() => {
    const atkHud = document.getElementById('active-attack-hud');
    if (atkHud && !atkHud.classList.contains('hidden')) {
      const fill = document.getElementById('atk-progress-fill');
      if (fill && fill.style.width) {
        fill.style.left = '22px';
        fill.style.maxWidth = 'calc(100% - 44px)';
      }
    }

    // تحريك زر + و - للأسفل إذا كانا عنصرين منفصلين
    const zIn = document.getElementById('btn-zoom-in');
    const zOut = document.getElementById('btn-zoom-out');
    if (zIn && zOut) {
      zIn.style.top = '56%';
      zOut.style.top = '66%';
    }
  }, 300);
})();
// === الجزء 13: تحريك زر تكبير الخريطة (+) للأسفل بدقة ===
(function moveMapZoomInDown() {
  function applyZoomPosition() {
    const buttons = document.querySelectorAll('button, div');
    buttons.forEach(el => {
      if (el.id === 'atk-boost-btn' || el.children.length > 0) return;
      const txt = (el.textContent || '').trim();
      const rect = el.getBoundingClientRect();
      // استهداف زر (+) الموجود في النصف الأيمن من الشاشة فقط
      if (txt === '+' && rect.width > 20 && rect.left > window.innerWidth * 0.7) {
        el.style.setProperty('transform', 'translateY(38px)', 'important');
      }
    });
  }

  applyZoomPosition();
  setInterval(applyZoomPosition, 500);
})();
// === الجزء 14: جعل زري تكبير وتصغير الخريطة (+ و -) شفافين مثل شريط الجنود ===
(function makeZoomButtonsTransparent() {
  function styleZoomButtons() {
    const elements = document.querySelectorAll('button, div');
    elements.forEach(el => {
      // استبعاد أزرار شريط الهجوم العلوي وأزرار شريط الجنود الأيسر
      if (el.id === 'atk-boost-btn' || el.id === 'atk-cancel-btn' || el.closest('#bottom-bar')) return;
      if (el.children.length > 0) return;

      const txt = (el.textContent || '').trim();
      const rect = el.getBoundingClientRect();

      // استهداف زري (+) و (-) الموجودين في يمين الشاشة فقط
      if ((txt === '+' || txt === '-' || txt === '−') && rect.width > 20 && rect.left > window.innerWidth * 0.7) {
        el.style.setProperty('background', 'rgba(8, 20, 32, 0.35)', 'important');
        el.style.setProperty('backdrop-filter', 'blur(4px)', 'important');
        el.style.setProperty('-webkit-backdrop-filter', 'blur(4px)', 'important');
        el.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.22)', 'important');
        el.style.setProperty('color', 'rgba(255, 255, 255, 0.85)', 'important');
        el.style.setProperty('box-shadow', '0 2px 8px rgba(0, 0, 0, 0.25)', 'important');
      }
    });
  }

  styleZoomButtons();
  setInterval(styleZoomButtons, 500);
})();
// === الجزء 15: ربط حفظ نقاط شاشة النهاية بالدالة الأصلية في Firebase ===
(function fixWeeklyScoreSaving() {
  window.saveWeeklyPoints = function (pts) {
    if (typeof saveOnlineScore === 'function') {
      saveOnlineScore(pts);
    }
  };
})();
// === الجزء 16: محاذاة شريط الهجوم وزر البوت وإخفاؤه خارج المعركة ===
(function alignAttackAndBotButtons() {
  const alignStyle = document.createElement('style');
  alignStyle.textContent = `
    /* 1. شريط أمر الهجوم في الزاوية اليمنى العليا */
    #active-attack-hud {
      top: 8px !important;
      right: 8px !important;
      width: 136px !important;
      height: 25px !important;
      border-radius: 6px !important;
      z-index: 9999 !important;
    }

    /* 2. زر ذكاء البطل تحته مباشرة (مخفي افتراضياً) */
    #btn-autopilot {
      top: 39px !important;
      right: 8px !important;
      left: auto !important;
      width: 136px !important;
      height: 25px !important;
      padding: 0 6px !important;
      border-radius: 6px !important;
      font-size: 11px !important;
      align-items: center !important;
      justify-content: center !important;
      box-sizing: border-box !important;
      z-index: 9998 !important;
      display: none;
    }

    /* يظهر فقط عندما يمتلك كلاس القتال النشط */
    #btn-autopilot.in-battle {
      display: flex !important;
    }
  `;
  document.head.appendChild(alignStyle);

  // إظهار الزر حصراً أثناء حالة PLAYING وإخفاؤه في MENU و SPAWN و GAMEOVER
  setInterval(() => {
    const botBtn = document.getElementById('btn-autopilot');
    if (!botBtn) return;
    const isPlaying = (typeof gameState !== 'undefined' && gameState === 'PLAYING');
    botBtn.classList.toggle('in-battle', isPlaying);
    botBtn.style.setProperty('display', isPlaying ? 'flex' : 'none', 'important');
  }, 150);
})();
// === الجزء 17: تصنيف النقاط حسب معرف الجهاز (Device ID) وإصلاح الحفظ والتحديث ===
(function setupDeviceBasedLeaderboard() {
  // 1. إنشاء أو جلب معرف فريد وثابت للجهاز
  function getOrCreateDeviceId() {
    let devId = localStorage.getItem('ew_device_id');
    if (!devId) {
      const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
      const timePart = Date.now().toString(36).slice(-4).toUpperCase();
      devId = `DEV-${timePart}${rand}`;
      localStorage.setItem('ew_device_id', devId);
    }
    return devId;
  }

  const MY_DEVICE_ID = getOrCreateDeviceId();
  const SHORT_DEVICE_TAG = MY_DEVICE_ID.replace('DEV-', '#');

  function getWeekIdPro() {
    const d = new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}_W${String(weekNo).padStart(2, '0')}`;
  }

  function getUiTexts() {
    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    if (lang === 'tr') {
      return { title: '🏆 En İyi 1000 Sıralaması', empty: 'Henüz puan yok! İlk sen ol!', pts: 'Puan', close: 'Kapat', myRank: 'Sıran', unranked: 'Henüz sıralamada değilsin', top1000: '🔥 İlk 1000 İçindesin!' };
    }
    if (lang === 'en') {
      return { title: '🏆 Top 1000 Leaderboard', empty: 'No scores yet! Be the first!', pts: 'Pts', close: 'Close', myRank: 'Your Rank', unranked: 'Play to get ranked!', top1000: '🔥 You are in Top 1000!' };
    }
    return { title: '🏆 قائمة أفضل 1000 لاعب', empty: 'لا توجد نقاط بعد! كن أول الأبطال!', pts: 'نقطة', close: 'إغلاق', myRank: 'مركزك', unranked: 'العب لدخول التصنيف!', top1000: '🔥 أنت ضمن أفضل 1000 لاعب!' };
  }

  // 2. دالة حفظ النقاط المعتمدة كلياً على معرف الجهاز + تحديث الاسم الحالي
  async function saveScoreByDevice(points) {
    if (!ONLINE_CONFIG || !ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL || points <= 0) return;
    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
    const weekId = getWeekIdPro();
    const url = `${dbUrl}/weekly_ranks/${weekId}/${MY_DEVICE_ID}.json`;

    const curName = (document.getElementById('inp-name')?.value.trim()) || localStorage.getItem('tp_player_name') || 'user';
    const curFlag = localStorage.getItem('tp_player_flag') || '';

    try {
      const res = await fetch(url);
      const prev = await res.json();
      const newPts = Number((prev && prev.score) || 0) + Number(points);

      await fetch(url, {
        method: 'PUT',
        body: JSON.stringify({
          deviceId: MY_DEVICE_ID,
          shortId: SHORT_DEVICE_TAG,
          name: curName,
          flag: curFlag,
          score: newPts,
          updatedAt: Date.now()
        })
      });
      await refreshDeviceRankBadge();
    } catch (e) {}
  }

  // ربط دالة الحفظ العامة لإصلاح الجزء 15
  window.saveWeeklyPoints = saveScoreByDevice;
  window.saveOnlineScore = saveScoreByDevice;

  // 3. تحديث الاسم والعلم في Firebase عند تعديلهما من اللوبي دون المساس بالنقاط
  async function syncProfileMetadata() {
    if (!ONLINE_CONFIG || !ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) return;
    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
    const weekId = getWeekIdPro();
    const url = `${dbUrl}/weekly_ranks/${weekId}/${MY_DEVICE_ID}.json`;
    const curName = (document.getElementById('inp-name')?.value.trim()) || localStorage.getItem('tp_player_name') || 'user';
    const curFlag = localStorage.getItem('tp_player_flag') || '';

    try {
      const res = await fetch(url);
      const prev = await res.json();
      if (prev && typeof prev.score === 'number') {
        await fetch(url, {
          method: 'PATCH',
          body: JSON.stringify({ name: curName, flag: curFlag, shortId: SHORT_DEVICE_TAG, updatedAt: Date.now() })
        });
      }
      refreshDeviceRankBadge();
    } catch (e) {}
  }

  // 4. تحديث الشارة السفلية في القائمة الرئيسية (الاسم + رقم الجهاز + المركز)
  async function refreshDeviceRankBadge() {
    const badge = document.getElementById('my-rank-badge');
    if (!badge) return;
    const txt = getUiTexts();
    const curName = (document.getElementById('inp-name')?.value.trim()) || localStorage.getItem('tp_player_name') || 'user';

    if (!ONLINE_CONFIG || !ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) {
      badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 ${txt.myRank}: --`;
      return;
    }

    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
    const weekId = getWeekIdPro();

    try {
      const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`);
      const data = await res.json();
      if (!data) {
        badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 ${txt.myRank}: -- | 0 ${txt.pts}`;
        return;
      }

      const entries = Object.entries(data).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
      const idx = entries.findIndex(([k]) => k === MY_DEVICE_ID);

      if (idx >= 0) {
        const myPts = entries[idx][1].score || 0;
        const rankNum = idx + 1;
        badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 <strong>#${rankNum}</strong> | <span style="color:#2ecc71;">${myPts} ${txt.pts}</span>`;
      } else {
        badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 ${txt.myRank}: -- | 0 ${txt.pts}`;
      }
    } catch (e) {}
  }

  // 5. إعادة ربط زر "بطل الأسبوع" لعرض القائمة المصنفة بمعرف الجهاز
  const oldChampBtn = document.getElementById('btn-weekly-champ');
  if (oldChampBtn) {
    const newChampBtn = oldChampBtn.cloneNode(true);
    oldChampBtn.parentNode.replaceChild(newChampBtn, oldChampBtn);

    newChampBtn.addEventListener('click', async () => {
      const modal = document.getElementById('champ-modal');
      const listEl = document.getElementById('champ-list');
      const myBox = document.getElementById('champ-my-box');
      if (!modal || !listEl || !myBox) return;

      const txt = getUiTexts();
      document.getElementById('champ-title').textContent = txt.title;
      document.getElementById('champ-close').textContent = txt.close;
      modal.style.display = 'flex';
      listEl.innerHTML = '<div style="text-align:center;color:#aaa;padding:15px;">⏳ ...</div>';

      const curName = (document.getElementById('inp-name')?.value.trim()) || localStorage.getItem('tp_player_name') || 'user';

      if (!ONLINE_CONFIG || !ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) {
        listEl.innerHTML = `<div style="text-align:center;color:#aaa;">${txt.empty}</div>`;
        return;
      }

      const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
      const weekId = getWeekIdPro();

      try {
        const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`);
        const data = await res.json();
        if (!data) {
          listEl.innerHTML = `<div style="text-align:center;color:#aaa;padding:15px;">${txt.empty}</div>`;
          myBox.innerHTML = `📱 <strong>${curName}</strong> (${SHORT_DEVICE_TAG}) — ${txt.unranked}`;
          return;
        }

        const entries = Object.entries(data).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
        const myIdx = entries.findIndex(([k]) => k === MY_DEVICE_ID);

        if (myIdx >= 0) {
          const myPts = entries[myIdx][1].score || 0;
          const rNum = myIdx + 1;
          myBox.innerHTML = `
            ${rNum <= 1000 ? `<div style="color:#2ecc71;margin-bottom:3px;">${txt.top1000}</div>` : ''}
            <div>📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span></div>
            <div>🏅 ${txt.myRank}: <strong>#${rNum}</strong> | <strong>${myPts}</strong> ${txt.pts}</div>
          `;
        } else {
          myBox.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span><br>${txt.unranked}`;
        }

        listEl.innerHTML = '';
        entries.slice(0, 1000).forEach(([devKey, p], idx) => {
          const isMe = devKey === MY_DEVICE_ID;
          const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
          const flagHtml = (p.flag && typeof getFlagDataUrl === 'function' && getFlagDataUrl(p.flag))
            ? `<img src="${getFlagDataUrl(p.flag)}" style="width:18px;height:12px;border-radius:2px;vertical-align:middle;margin:0 4px;">` : '';
          const devTag = p.shortId || devKey.replace('DEV-', '#').slice(0, 8);
          const displayName = isMe ? curName : (p.name || 'user');

          const row = document.createElement('div');
          row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:7px 10px;margin-bottom:5px;border-radius:8px;background:${isMe ? 'rgba(56,189,248,0.28)' : idx === 0 ? 'rgba(241,196,15,0.18)' : 'rgba(255,255,255,0.05)'};border:1px solid ${isMe ? '#38bdf8' : idx === 0 ? '#f1c40f' : 'transparent'};`;
          row.innerHTML = `
            <span style="display:flex;align-items:center;gap:4px;overflow:hidden;">
              <strong>${medal}</strong> ${flagHtml}
              <span style="font-weight:bold;">${displayName}</span>
              <span style="color:#94a3b8;font-size:11px;font-family:monospace;">(${devTag})</span>
            </span>
            <span style="color:#2ecc71;font-weight:bold;white-space:nowrap;">${p.score || 0} ${txt.pts}</span>
          `;
          listEl.appendChild(row);
        });
      } catch (e) {
        listEl.innerHTML = `<div style="text-align:center;color:#aaa;">${txt.empty}</div>`;
      }
    });
  }

  // مراقبة تغيير الاسم أو اللغة لتحديث الشارة فوراً
  document.getElementById('inp-name')?.addEventListener('change', syncProfileMetadata);
  document.querySelectorAll('[data-lang], #sel-lang').forEach(el => {
    el.addEventListener('click', () => setTimeout(refreshDeviceRankBadge, 80));
    el.addEventListener('change', () => setTimeout(refreshDeviceRankBadge, 80));
  });

  // تحديث الشارة عند الفتح وكل 15 ثانية أثناء التواجد في القائمة الرئيسية
  refreshDeviceRankBadge();
  setInterval(() => {
    if (typeof gameState !== 'undefined' && gameState === 'MENU') {
      refreshDeviceRankBadge();
    }
  }, 15000);
})();
// === الجزء 18: فرض تحديث لغة زر بطل الأسبوع والشارة السفلية باستمرار ===
setInterval(() => {
  const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';

  // 1. تحديث نص الزر البرتقالي حسب اللغة المختارة
  const champBtn = document.getElementById('btn-weekly-champ');
  if (champBtn) {
    const targetChampTxt = lang === 'tr' ? '🏆 Haftanın Şampiyonu' : lang === 'en' ? '🏆 Weekly Champion' : '🏆 بطل الأسبوع';
    if (champBtn.textContent !== targetChampTxt) {
      champBtn.textContent = targetChampTxt;
    }
  }

  // 2. تصحيح لغة الشارة السفلية ومنع المؤقت القديم من إعادتها للتركية
  const badge = document.getElementById('my-rank-badge');
  if (badge && badge.innerHTML.includes('Sıran:')) {
    const rankWord = lang === 'tr' ? 'Sıran' : lang === 'en' ? 'Your Rank' : 'مركزك';
    const ptsWord = lang === 'tr' ? 'Puan' : lang === 'en' ? 'Pts' : 'نقطة';
    badge.innerHTML = badge.innerHTML
      .replace('Sıran:', rankWord + ':')
      .replace('Puan', ptsWord);
  }
}, 200);

// === الجزء 18: إيقاف رجفة الشارة ونقل النقاط السابقة لمعرف الجهاز ===
(function stabilizeBadgeAndMigratePoints() {
  const devId = localStorage.getItem('ew_device_id');
  if (!devId) return;
  const shortTag = devId.replace('DEV-', '#');

  // 1. إنشاء شارة ثابتة جديدة وإخفاء القديمة لمنع التضارب والرجفة نهائياً
  const oldBadge = document.getElementById('my-rank-badge');
  let cleanBadge = document.getElementById('clean-device-badge');

  if (oldBadge && !cleanBadge) {
    oldBadge.style.display = 'none';
    cleanBadge = document.createElement('div');
    cleanBadge.id = 'clean-device-badge';
    cleanBadge.style.cssText = oldBadge.style.cssText + ';display:block !important;';
    oldBadge.parentNode.insertBefore(cleanBadge, oldBadge.nextSibling);
  }

  function getWeekIdFix() {
    const d = new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
    d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}_W${String(weekNo).padStart(2, '0')}`;
  }

  let cachedRankHtml = '';

  // 2. جلب النقاط والترتيب مع نقل نقاط الاسم القديم (user_TR) مرة واحدة إن وجدت
  async function syncAndFetchDeviceStats() {
    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    const rankLbl = lang === 'tr' ? 'Sıran' : lang === 'en' ? 'Rank' : 'مركزك';
    const ptsLbl = lang === 'tr' ? 'Puan' : lang === 'en' ? 'Pts' : 'نقطة';
    const curName = (document.getElementById('inp-name')?.value.trim()) || localStorage.getItem('tp_player_name') || 'user';
    const curFlag = localStorage.getItem('tp_player_flag') || '';

    if (!ONLINE_CONFIG || !ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) {
      cachedRankHtml = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${shortTag})</span> | 🏅 ${rankLbl}: -- | 0 ${ptsLbl}`;
      return;
    }

    const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
    const weekId = getWeekIdFix();

    try {
      const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`);
      let data = (await res.json()) || {};

      // نقل نقاط المفتاح القديم (الاسم_العلم) إلى معرف الجهاز لمرة واحدة فقط
      const oldKey = `${curName}_${curFlag || 'XX'}`.replace(/[.#$\[\]\/]/g, '_');
      if (!localStorage.getItem('ew_migrated_' + weekId) && data[oldKey] && !data[devId]) {
        const oldScore = Number(data[oldKey].score || 0);
        if (oldScore > 0) {
          await fetch(`${dbUrl}/weekly_ranks/${weekId}/${devId}.json`, {
            method: 'PUT',
            body: JSON.stringify({
              deviceId: devId,
              shortId: shortTag,
              name: curName,
              flag: curFlag,
              score: oldScore,
              updatedAt: Date.now()
            })
          });
          await fetch(`${dbUrl}/weekly_ranks/${weekId}/${oldKey}.json`, { method: 'DELETE' });
          localStorage.setItem('ew_migrated_' + weekId, '1');
          const res2 = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`);
          data = (await res2.json()) || {};
        }
      }

      const entries = Object.entries(data).sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
      const idx = entries.findIndex(([k]) => k === devId);

      if (idx >= 0) {
        const myPts = entries[idx][1].score || 0;
        cachedRankHtml = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${shortTag})</span> | 🏅 <strong>#${idx + 1}</strong> | <span style="color:#2ecc71;">${myPts} ${ptsLbl}</span>`;
      } else {
        cachedRankHtml = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${shortTag})</span> | 🏅 ${rankLbl}: -- | 0 ${ptsLbl}`;
      }
    } catch (e) {}
  }

  // 3. تحديث الواجهة بهدوء وبدون أي رجفة
  setInterval(() => {
    const lang = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    const champBtn = document.getElementById('btn-weekly-champ');
    if (champBtn) {
      const targetTxt = lang === 'tr' ? '🏆 Haftanın Şampiyonu' : lang === 'en' ? '🏆 Weekly Champion' : '🏆 بطل الأسبوع';
      if (champBtn.textContent !== targetTxt) champBtn.textContent = targetTxt;
    }

    if (cleanBadge && cachedRankHtml && cleanBadge.innerHTML !== cachedRankHtml) {
      cleanBadge.innerHTML = cachedRankHtml;
    }
  }, 250);

  // تحديث البيانات من الخادم عند تغيير الاسم أو اللغة أو كل 12 ثانية
  document.getElementById('inp-name')?.addEventListener('change', syncAndFetchDeviceStats);
  document.querySelectorAll('[data-lang], #sel-lang').forEach(el => {
    el.addEventListener('click', () => setTimeout(syncAndFetchDeviceStats, 100));
    el.addEventListener('change', () => setTimeout(syncAndFetchDeviceStats, 100));
  });

  syncAndFetchDeviceStats();
  setInterval(() => {
    if (typeof gameState !== 'undefined' && gameState === 'MENU') syncAndFetchDeviceStats();
  }, 12000);
})();

// === الجزء 19: تفعيل التمرير باللمس داخل قائمة أفضل 1000 لاعب ===
(function enableLeaderboardTouchScroll() {
  const champList = document.getElementById('champ-list');
  if (!champList) return;

  champList.style.touchAction = 'pan-y';
  champList.style.webkitOverflowScrolling = 'touch';

  let startY = 0;
  champList.addEventListener('touchstart', (e) => {
    e.stopPropagation();
    if (e.touches.length === 1) startY = e.touches[0].clientY;
  }, { passive: true });

  champList.addEventListener('touchmove', (e) => {
    e.stopPropagation();
    if (e.touches.length === 1) {
      const curY = e.touches[0].clientY;
      champList.scrollTop += (startY - curY);
      startY = curY;
    }
  }, { passive: true });
})();
// === الجزء 21 النهائي: أونلاين موحد (متوسط) + أوفلاين ضد البوتات ===
(function setupCleanDualMode() {
  const DB_URL = 'https://firebaseio.com';
  const MY_ID = localStorage.getItem('ew_device_id') || ('P_' + Date.now());
  let isOnline = true, matchId = null, syncTmr = null, remoteMap = new Map();

  const playBtn = document.getElementById('btn-play');
  const diffBox = document.getElementById('lbl-diff')?.parentElement;
  if (!playBtn || !playBtn.parentElement) return;

  const box = document.createElement('div');
  box.style.cssText = 'display:flex;gap:6px;margin:8px 0;background:#05101a;padding:4px;border-radius:8px;border:1px solid #1e4d6b;';
  const bOn = document.createElement('button'), bOff = document.createElement('button');
  bOn.type = bOff.type = 'button';
  bOn.style.cssText = bOff.style.cssText = 'flex:1;padding:7px;border-radius:6px;font-weight:bold;font-size:12px;border:none;color:#fff;';

  function updateSwitch() {
    const l = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    bOn.textContent = l === 'tr' ? '🌍 Çevrimiçi (Orta)' : l === 'en' ? '🌍 Online (Med)' : '🌍 أونلاين (متوسط)';
    bOff.textContent = l === 'tr' ? '🤖 Botlar (Zorluk)' : l === 'en' ? '🤖 vs Bots' : '🤖 ضد البوتات';
    bOn.style.background = isOnline ? '#0284c7' : 'transparent';
    bOff.style.background = !isOnline ? '#d97706' : 'transparent';
    if (diffBox) diffBox.style.display = isOnline ? 'none' : 'block';
  }
  bOn.onclick = () => { isOnline = true; updateSwitch(); };
  bOff.onclick = () => { isOnline = false; updateSwitch(); };
  box.append(bOn, bOff);
  playBtn.parentElement.insertBefore(box, playBtn);
  updateSwitch();

  playBtn.addEventListener('click', async (e) => {
    if (!isOnline) return;
    e.stopImmediatePropagation();
    const inp = document.getElementById('inp-name');
    playerName = (inp && inp.value.trim()) ? inp.value.trim() : 'user';
    difficulty = 'medium';
    document.querySelectorAll('.overlay, #lobby-screen, #lobby').forEach(el => el.classList.add('hidden'));
    showBattleControls(false);

    let room = null;
    try { room = await (await fetch(`${DB_URL}/global_lobby.json`)).json(); } catch (err) {}
    const now = Date.now();
    if (!room || !room.matchId || now >= room.startAt) {
      room = { matchId: 'M_' + now, mapType: selectedMapType || 'arab', gameMode: gameMode || 'br', startAt: now + 15000 };
      fetch(`${DB_URL}/global_lobby.json`, { method: 'PUT', body: JSON.stringify(room) }).catch(() => {});
    }

    matchId = room.matchId; selectedMapType = room.mapType; gameMode = room.gameMode; difficulty = 'medium';
    generateMap(); centerCamera(); spawnPoint = findRandomLand(20); gameState = 'SPAWN';
    document.getElementById('zoom-box')?.classList.remove('hidden');
    document.getElementById('spawn-msg')?.classList.remove('hidden');
    document.getElementById('btn-start-now')?.classList.add('hidden');

    const me = { id: MY_ID, name: playerName, color: playerColor, flag: playerFlag || '', spawn: spawnPoint, ts: now };
    fetch(`${DB_URL}/global_lobby/players/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify(me) }).catch(() => {});

    const tmr = setInterval(async () => {
      if (gameState !== 'SPAWN') { clearInterval(tmr); return; }
      const left = Math.max(0, Math.ceil((room.startAt - Date.now()) / 1000));
      if (spawnPoint) fetch(`${DB_URL}/global_lobby/players/${MY_ID}/spawn.json`, { method: 'PUT', body: JSON.stringify(spawnPoint) }).catch(() => {});
      let others = [];
      try {
        const pObj = await (await fetch(`${DB_URL}/global_lobby/players.json`)).json();
        if (pObj) others = Object.values(pObj).filter(p => p && p.id !== MY_ID && (Date.now() - p.ts) < 30000);
      } catch (err) {}
      const txt = document.getElementById('txt-spawn');
      if (txt) txt.innerHTML = `🌍 تبدأ المعركة الموحدة: <strong style="color:#facc15;">${left}s</strong> | 🟢 ${1 + others.length}`;
      if (room.startAt - Date.now() <= 0) {
        clearInterval(tmr);
        document.getElementById('spawn-msg')?.classList.add('hidden');
        remoteMap.clear(); initBattle(others);
        let idx = 2; others.forEach(rp => { if (rp && rp.id) remoteMap.set(rp.id, idx++); });
        gameState = 'PLAYING'; showBattleControls(true); refreshFlagIcons(); focusCameraOnSpawn(spawnPoint); updateUI();
        if (syncTmr) clearInterval(syncTmr);
        syncTmr = setInterval(async () => {
          if (gameState !== 'PLAYING') { clearInterval(syncTmr); return; }
          const f1 = factionMap.get(1); if (!f1) return;
          fetch(`${DB_URL}/active_matches/${matchId}/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify({ id: MY_ID, troops: Math.floor(f1.troops), attackTroops: Math.floor(f1.attackTroops), targetId: f1.targetId }) }).catch(() => {});
          try {
            const all = await (await fetch(`${DB_URL}/active_matches/${matchId}.json`)).json();
            if (all) Object.values(all).forEach(st => {
              if (!st || st.id === MY_ID) return;
              const rf = factionMap.get(remoteMap.get(st.id));
              if (rf && rf.tiles > 0) { rf.troops = st.troops; if (st.attackTroops > 0 && rf.attackTroops === 0) { rf.attackTroops = st.attackTroops; rf.targetId = st.targetId === 1 ? 0 : st.targetId; } }
            });
          } catch (err) {}
        }, 1200);
      }
    }, 1000);
  }, true);
})();
// === الجزء 23 النهائي: البحر المتوسط أولاً ومفعل افتراضياً + خلفية اللوبي + شاشة التاج ===
(function finalizeMedMapAndVictory() {
  const css = document.createElement('style');
  css.textContent = `
    #lobby-screen, .overlay { background: rgba(4, 14, 24, 0.35) !important; }
    .tactical-panel { background: rgba(6, 20, 35, 0.78) !important; backdrop-filter: blur(4px) !important; }
    .color-picker { direction: ltr !important; }
    #hud.hidden { display: none !important; }
    #hud { position: fixed !important; top: 8px !important; right: 8px !important; left: auto !important; display: flex !important; flex-direction: column !important; gap: 2px !important; width: 162px !important; z-index: 90 !important; pointer-events: none !important; }
    #hud .hud-box { width: 100% !important; margin: 0 !important; box-sizing: border-box !important; pointer-events: auto !important; }
    #hud .hud-box:nth-child(1) { order: 1 !important; height: 54px !important; padding: 4px 8px !important; }
    #hud .hud-box:nth-child(1) * { font-size: 11px !important; line-height: 1.2 !important; }
    #hud .hud-box:nth-child(2) { order: 2 !important; height: 28px !important; padding: 2px 6px !important; display: flex !important; align-items: center !important; justify-content: center !important; }
    #btn-autopilot { position: fixed !important; top: 94px !important; right: 8px !important; left: auto !important; width: 162px !important; height: 27px !important; margin: 0 !important; font-size: 11px !important; justify-content: center !important; z-index: 91 !important; }
    #active-attack-hud { position: fixed !important; top: 123px !important; right: 8px !important; left: auto !important; width: 162px !important; height: 26px !important; margin: 0 !important; z-index: 92 !important; }
    #zoom-box { position: fixed !important; top: calc(48% + 16px) !important; right: 8px !important; left: auto !important; display: flex !important; flex-direction: column !important; z-index: 95 !important; pointer-events: auto !important; }
    #zoom-box.hidden { display: none !important; }
    #zoom-box button { display: flex !important; align-items: center !important; justify-content: center !important; width: 32px !important; height: 32px !important; border-radius: 7px !important; padding: 0 !important; background: rgba(5,16,26,0.58) !important; border: 1px solid rgba(56,189,248,0.45) !important; color: #e0f2fe !important; font-size: 19px !important; font-weight: bold !important; }
    #zoom-box button:nth-child(2) { margin-top: 18px !important; }
    #pro-leaderboard { position: fixed !important; top: 8px !important; left: 8px !important; right: auto !important; z-index: 96 !important; }
  `;
  document.head.appendChild(css);

  // 1. ترتيب اللوبي + تفعيل خريطة البحر المتوسط افتراضياً + الخلفية الملكية
  setTimeout(() => {
    const panel = document.querySelector('.tactical-panel');
    const title = panel?.querySelector('h1');
    const nameBox = document.getElementById('inp-name')?.parentElement;
    const flagBtn = Array.from(panel?.querySelectorAll('button') || []).find(b => b.textContent.match(/العلم|Bayrak|Flag/));
    const flagBox = flagBtn?.parentElement && flagBtn.parentElement !== panel ? flagBtn.parentElement : flagBtn;
    const dualBox = Array.from(panel?.querySelectorAll('div') || []).find(d => d.children.length === 2 && d.textContent.match(/أونلاين|Online|Çevrimiçi/));
    const colorBox = document.querySelector('.color-picker')?.parentElement;
    if (panel && title && nameBox && colorBox) {
      let cur = title;
      if (flagBox) { cur.after(flagBox); cur = flagBox; }
      cur.after(nameBox); cur = nameBox;
      if (dualBox) { cur.after(dualBox); cur = dualBox; }
      cur.after(colorBox);
    }

    // جعل البحر المتوسط أول خريطة وتحديدها تلقائياً
    const medBtn = document.getElementById('map-med') || document.querySelector('[data-map="mediterranean"]');
    if (medBtn && medBtn.parentElement) {
      medBtn.parentElement.prepend(medBtn);
      medBtn.click();
      selectedMapType = 'mediterranean';
    }

    const lobby = document.getElementById('lobby-screen') || document.querySelector('.overlay');
    if (lobby) {
      lobby.style.setProperty('background', 'radial-gradient(circle at 50% 35%, rgba(14, 116, 144, 0.42) 0%, rgba(15, 23, 42, 0.72) 55%, rgba(2, 6, 23, 0.92) 100%), repeating-linear-gradient(0deg, rgba(56,189,248,0.09) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgba(56,189,248,0.09) 0 1px, transparent 1px 24px)', 'important');
    }
  }, 350);

  function showEndModal(isWin, pctStr, rawTroops) {
    if (document.getElementById('royal-end-modal')) return;
    const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
    const botPts = { easy: 100, medium: 250, hard: 500, veryhard: 750, impossible: 1000 };
    const pts = isWin ? (isOnline ? 1000 : (botPts[difficulty] || 1000)) : 20;
    const troopsTxt = rawTroops >= 1e6 ? (rawTroops / 1e6).toFixed(2) + 'M' : rawTroops >= 1e3 ? (rawTroops / 1e3).toFixed(1) + 'K' : String(rawTroops);
    if (typeof saveWeeklyPoints === 'function') saveWeeklyPoints(pts);
    else if (typeof saveOnlineScore === 'function') saveOnlineScore(pts);

    const icon = isWin ? '👑' : '⚔️';
    const heading = isWin ? 'انتصار ملكي!' : 'لقد هُزمت في المعركة!';
    const borderCol = isWin ? '#facc15' : '#ef4444';
    const modal = document.createElement('div');
    modal.id = 'royal-end-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,8,18,0.86);display:flex;align-items:center;justify-content:center;z-index:99999;backdrop-filter:blur(4px);';
    modal.innerHTML = `<div style="background:linear-gradient(180deg,#0f2942,#071524);border:2px solid ${borderCol};border-radius:18px;padding:24px 20px;width:85%;max-width:320px;text-align:center;box-shadow:0 0 35px rgba(0,0,0,0.7);color:#fff;"><div style="font-size:64px;line-height:1;margin-bottom:8px;">${icon}</div><h2 style="margin:0 0 6px;color:${borderCol};font-size:23px;">${heading}</h2><div style="font-size:15px;color:#cbd5e1;margin-bottom:14px;">${playerName || 'user'}</div><div style="background:rgba(5,16,26,0.8);border:1px solid #1e4d6b;border-radius:12px;padding:12px;margin-bottom:16px;"><div style="font-size:13.5px;color:#7dd3fc;">نسبة السيطرة: <strong style="color:#fff;">${pctStr}%</strong> | الجيش: <strong>${troopsTxt}</strong></div><div style="font-size:19px;color:#facc15;font-weight:bold;margin-top:8px;">+${pts} نقطة ⭐</div></div><button id="btn-end-home" style="width:100%;padding:12px;border:none;border-radius:10px;background:linear-gradient(135deg,#0284c7,#0369a1);color:#fff;font-size:16px;font-weight:bold;cursor:pointer;">العودة للقائمة الرئيسية 🏠</button></div>`;
    document.body.appendChild(modal);
    document.getElementById('btn-end-home').onclick = () => { modal.remove(); location.reload(); };
  }

  let ended = false, started = false;
  setInterval(() => {
    const l = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    document.querySelectorAll('.tactical-panel button').forEach(b => {
      if (b.textContent.match(/Çevrimiçi|Online|أونلاين/)) b.textContent = l === 'tr' ? '🌍 Çevrimiçi' : l === 'en' ? '🌍 Online' : '🌍 أونلاين';
      if (b.textContent.match(/Botlar|vs Bots|ضد البوتات/)) b.textContent = l === 'tr' ? '🤖 Botlara Karşı' : l === 'en' ? '🤖 vs Bots' : '🤖 ضد البوتات';
    });
    if (typeof gameState === 'undefined') return;
    if (gameState === 'MENU') { ended = false; started = false; document.getElementById('hud')?.classList.add('hidden'); return; }
    if (gameState === 'PLAYING') started = true;
    const zb = document.getElementById('zoom-box');
    if (zb) { zb.classList.remove('hidden'); zb.querySelectorAll('button').forEach(b => b.style.display = 'flex'); }
    if (started && !ended && typeof factionMap !== 'undefined') {
      const me = factionMap.get(1);
      const hudPct = parseFloat((document.getElementById('hud')?.innerText.match(/([\d.]+)%/) || [0, 0])[1]);
      const land = (typeof totalLandTiles !== 'undefined' && totalLandTiles > 0) ? totalLandTiles : (typeof totalLand !== 'undefined' ? totalLand : 0);
      const pct = Math.max((me && land > 0) ? (me.tiles / land) * 100 : hudPct, hudPct);
      if (pct >= 98.0) { ended = true; showEndModal(true, pct.toFixed(1), me ? Math.floor(me.troops) : 0); }
      else if (!me || me.tiles <= 0) { ended = true; showEndModal(false, '0.0', 0); }
    }
  }, 150);
})();

// === الجزء 24 النهائي: ربط خلفية icon-512.png الأصلية من style.css ===
(function restoreOriginal512Background() {
  const s = document.createElement('style');
  s.textContent = `
    #lobby-screen, .overlay {
      background: url('icon-512.png') center center / cover no-repeat fixed !important;
      z-index: 100 !important;
    }
    #lobby-screen .tactical-panel {
      background: rgba(6, 18, 30, 0.32) !important;
      backdrop-filter: blur(3px) !important;
      -webkit-backdrop-filter: blur(3px) !important;
      border: 1.5px solid rgba(56, 189, 248, 0.45) !important;
    }
    #lobby-screen .pct-btn:not(.active), #lobby-screen #inp-name {
      background: rgba(5, 16, 28, 0.78) !important;
    }
  `;
  document.head.appendChild(s);
})();
// === الجزء 24: تثبيت خلفية icon-512.png بعد ترتيب الجزء 23 وإخفاء الشبكة في اللوبي ===
setTimeout(() => {
  const s = document.createElement('style');
  s.textContent = `body.in-lobby::after { display: none !important; }`;
  document.head.appendChild(s);

  const lobby = document.getElementById('lobby-screen') || document.querySelector('.overlay');
  if (lobby) {
    lobby.style.setProperty('background', "url('icon-512.png') center center / cover no-repeat fixed", 'important');
  }
}, 450);
// === الجزء 25: إصلاح تجميع اللاعبين في نفس الخريطة ومنع تداخل العداد القديم ===
(function fixTrueSharedMultiplayer() {
  const DB = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const MY_ID = localStorage.getItem('ew_device_id') || ('P_' + Date.now() + '_' + Math.floor(Math.random() * 9999));
  let activeMatchId = null, liveSyncTmr = null, remoteIdToFaction = new Map();

  // 1. اعتراض زر "دخول المعركة" في وضع الأونلاين لمنع العداد القديم تماماً
  setTimeout(() => {
    const playBtn = document.getElementById('btn-play');
    if (!playBtn) return;

    playBtn.addEventListener('click', async (e) => {
      const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
      if (!isOnline) return; // وضع البوتات يعمل كما هو

      e.stopImmediatePropagation();
      const inp = document.getElementById('inp-name');
      playerName = (inp && inp.value.trim()) ? inp.value.trim() : 'user';
      localStorage.setItem('tp_player_name', playerName);
      difficulty = 'medium';

      document.querySelectorAll('.overlay, #lobby-screen, #lobby').forEach(el => el.classList.add('hidden'));
      showBattleControls(false);

      // جلب أو إنشاء الغرفة العالمية الموحدة
      let room = null;
      try { room = await (await fetch(`${DB}/shared_arena.json`)).json(); } catch (err) {}
      const now = Date.now();
      if (!room || !room.matchId || now >= room.startAt) {
        room = { matchId: 'ARENA_' + now, mapType: selectedMapType || 'mediterranean', gameMode: gameMode || 'br', startAt: now + 15000 };
        await fetch(`${DB}/shared_arena.json`, { method: 'PUT', body: JSON.stringify(room) }).catch(() => {});
      }

      activeMatchId = room.matchId;
      selectedMapType = room.mapType;
      gameMode = room.gameMode;
      difficulty = 'medium';

      generateMap(); centerCamera();
      spawnPoint = findRandomLand(20);
      gameState = 'SPAWN';

      document.getElementById('zoom-box')?.classList.remove('hidden');
      document.getElementById('spawn-msg')?.classList.remove('hidden');
      document.getElementById('btn-start-now')?.classList.add('hidden');

      const myData = {
        id: MY_ID, name: playerName,
        color: localStorage.getItem('tp_player_color') || playerColor,
        flag: localStorage.getItem('tp_player_flag') || '',
        spawn: spawnPoint, ts: Date.now()
      };
      await fetch(`${DB}/shared_arena/players/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify(myData) }).catch(() => {});

      const sharedLoop = setInterval(async () => {
        if (gameState !== 'SPAWN') { clearInterval(sharedLoop); return; }
        document.getElementById('btn-start-now')?.classList.add('hidden');
        const left = Math.max(0, Math.ceil((room.startAt - Date.now()) / 1000));

        // تحديث موقعي الحالي باستمرار إذا نقرت على الخريطة
        if (spawnPoint) {
          fetch(`${DB}/shared_arena/players/${MY_ID}/spawn.json`, { method: 'PUT', body: JSON.stringify(spawnPoint) }).catch(() => {});
          fetch(`${DB}/shared_arena/players/${MY_ID}/ts.json`, { method: 'PUT', body: JSON.stringify(Date.now()) }).catch(() => {});
        }

        let allPlayers = [];
        try {
          const pObj = await (await fetch(`${DB}/shared_arena/players.json`)).json();
          if (pObj) allPlayers = Object.values(pObj).filter(p => p && p.id !== MY_ID && (Date.now() - p.ts) < 25000);
        } catch (err) {}

        const txt = document.getElementById('txt-spawn');
        if (txt) txt.innerHTML = `🌍 تبدأ المعركة الموحدة: <strong style="color:#facc15;">${left}s</strong> | 🟢 ${1 + allPlayers.length}`;

        if (room.startAt - Date.now() <= 0) {
          clearInterval(sharedLoop);
          document.getElementById('spawn-msg')?.classList.add('hidden');
          remoteIdToFaction.clear();

          // تهيئة المعركة بوضع جميع اللاعبين الحقيقيين في مواقعهم المختارة على نفس الخريطة
          initBattle(allPlayers);
          let fIdx = 2;
          allPlayers.forEach(rp => {
            if (rp && rp.id) {
              const f = factionMap.get(fIdx);
              if (f) { f.isBot = false; f.name = rp.name || 'Player'; if (rp.color) { f.color = rp.color; f.rgb = hexToRgb(rp.color); } }
              remoteIdToFaction.set(rp.id, fIdx++);
            }
          });
          updateMapVisuals();

          gameState = 'PLAYING';
          showBattleControls(true); refreshFlagIcons(); focusCameraOnSpawn(spawnPoint); updateUI();
          startArenaLiveSync();
        }
      }, 900);
    }, true);
  }, 500);

  // 2. مزامنة الهجمات والجنود بين اللاعبين الحقيقيين داخل المعركة
  function startArenaLiveSync() {
    if (liveSyncTmr) clearInterval(liveSyncTmr);
    const matchUrl = `${DB}/arena_live/${activeMatchId}`;

    liveSyncTmr = setInterval(async () => {
      if (gameState !== 'PLAYING') { clearInterval(liveSyncTmr); return; }
      const me = factionMap.get(1);
      if (!me) return;

      fetch(`${matchUrl}/${MY_ID}.json`, {
        method: 'PUT',
        body: JSON.stringify({ id: MY_ID, troops: Math.floor(me.troops), atk: Math.floor(me.attackTroops), target: me.targetId, ts: Date.now() })
      }).catch(() => {});

      try {
        const states = await (await fetch(`${matchUrl}.json`)).json();
        if (states) Object.values(states).forEach(st => {
          if (!st || st.id === MY_ID) return;
          const rf = factionMap.get(remoteIdToFaction.get(st.id));
          if (rf && rf.tiles > 0) {
            rf.troops = st.troops;
            if (st.atk > 0 && rf.attackTroops === 0) {
              rf.attackTroops = st.atk;
              rf.targetId = st.target === 1 ? 0 : st.target;
            }
          }
        });
      } catch (err) {}
    }, 1000);
  }
})();
// === الجزء 26: حماية المباراة من الخروج عند تبديل التطبيق أو فتح الكاميرا ===
(function preventAppSwitchReset() {
  // منع إعادة تحميل الصفحة أو الخروج التلقائي عند فقدان التركيز (تبديل التطبيق/الكاميرا)
  window.addEventListener('beforeunload', (e) => {
    if (typeof gameState !== 'undefined' && (gameState === 'PLAYING' || gameState === 'SPAWN')) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  // حفظ حالة المعركة لحظياً واستئنافها بسلاسة عند العودة من الكاميرا
  document.addEventListener('visibilitychange', () => {
    if (typeof gameState !== 'undefined' && gameState === 'PLAYING') {
      if (document.hidden) {
        window._ewPausedAt = Date.now();
      } else {
        if (typeof lastFrameTime !== 'undefined') lastFrameTime = performance.now();
        if (typeof updateMapVisuals === 'function') updateMapVisuals();
        if (typeof updateUI === 'function') updateUI();
      }
    }
  });
})();
// === الجزء 27 النهائي: توحيد الجولة بالساعة العالمية (20ث) + منع تداخل الأجزاء القديمة ===
(function masterGlobalArenaSync() {
  const DB = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const MY_ID = localStorage.getItem('ew_device_id') || ('P_' + Date.now() + '_' + Math.floor(Math.random() * 9999));
  let currentSlotId = null, syncLoop = null, remoteMap = new Map();

  // 1. استبدال زر الدخول بنسخة نظيفة تلغي كل المستمعين القدامى (الجزء 21 و 25)
  setTimeout(() => {
    const oldBtn = document.getElementById('btn-play');
    if (!oldBtn || !oldBtn.parentNode) return;
    const cleanBtn = oldBtn.cloneNode(true);
    oldBtn.parentNode.replaceChild(cleanBtn, oldBtn);

    cleanBtn.addEventListener('click', async () => {
      const inp = document.getElementById('inp-name');
      playerName = (inp && inp.value.trim()) ? inp.value.trim() : 'user';
      localStorage.setItem('tp_player_name', playerName);
      document.querySelectorAll('.overlay, #lobby-screen, #lobby').forEach(el => el.classList.add('hidden'));
      showBattleControls(false);

      const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
      if (!isOnline) {
        // وضع الأوفلاين ضد البوتات
        const actDiff = document.querySelector('[data-diff].active');
        difficulty = actDiff ? actDiff.dataset.diff : 'easy';
        generateMap(); centerCamera(); spawnPoint = null; gameState = 'SPAWN';
        document.getElementById('zoom-box')?.classList.remove('hidden');
        document.getElementById('spawn-msg')?.classList.remove('hidden');
        const stBtn = document.getElementById('btn-start-now');
        if (stBtn) {
          const b = stBtn.cloneNode(true); b.classList.add('hidden');
          stBtn.parentNode.replaceChild(b, stBtn);
          b.onclick = () => {
            if (!spawnPoint) return;
            document.getElementById('spawn-msg')?.classList.add('hidden');
            initBattle([]); gameState = 'PLAYING'; showBattleControls(true); refreshFlagIcons(); focusCameraOnSpawn(spawnPoint); updateUI();
          };
        }
        return;
      }

      // === وضع الأونلاين الموحد بالساعة العالمية (كل 20 ثانية جولة واحدة للجميع) ===
      const SLOT_MS = 20000;
      const now = Date.now();
      const slotIndex = Math.floor(now / SLOT_MS);
      const matchStartAt = (slotIndex + 1) * SLOT_MS;
      currentSlotId = 'SLOT_' + slotIndex;

      // توحيد الخريطة والنمط والصعوبة لكل من يدخل هذه الجولة
      selectedMapType = 'mediterranean';
      gameMode = 'br';
      difficulty = 'medium';

      generateMap(); centerCamera();
      spawnPoint = findRandomLand(20);
      gameState = 'SPAWN';

      document.getElementById('zoom-box')?.classList.remove('hidden');
      document.getElementById('spawn-msg')?.classList.remove('hidden');
      document.getElementById('btn-start-now')?.classList.add('hidden');

      const regPlayer = async () => {
        const payload = {
          id: MY_ID, name: playerName,
          color: localStorage.getItem('tp_player_color') || playerColor,
          flag: localStorage.getItem('tp_player_flag') || '',
          spawn: spawnPoint, ts: Date.now()
        };
        await fetch(`${DB}/global_slots/${currentSlotId}/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify(payload) }).catch(() => {});
      };
      await regPlayer();

      const timer = setInterval(async () => {
        if (gameState !== 'SPAWN') { clearInterval(timer); return; }
        document.getElementById('btn-start-now')?.classList.add('hidden');
        const remMs = matchStartAt - Date.now();
        const sec = Math.max(0, Math.ceil(remMs / 1000));

        await regPlayer();
        let players = [];
        try {
          const res = await (await fetch(`${DB}/global_slots/${currentSlotId}.json`)).json();
          if (res) players = Object.values(res).filter(p => p && p.id !== MY_ID);
        } catch (e) {}

        const txt = document.getElementById('txt-spawn');
        if (txt) txt.innerHTML = `🌍 تبدأ الجولة الموحدة: <strong style="color:#facc15;">${sec}s</strong> | 🟢 ${1 + players.length}`;

        if (remMs <= 0) {
          clearInterval(timer);
          document.getElementById('spawn-msg')?.classList.add('hidden');
          remoteMap.clear();
          players.sort((a, b) => a.id.localeCompare(b.id));

          initBattle(players);
          let idx = 2;
          players.forEach(rp => {
            const f = factionMap.get(idx);
            if (f) { f.isBot = false; f.name = rp.name || 'Player'; if (rp.color) { f.color = rp.color; f.rgb = hexToRgb(rp.color); } }
            remoteMap.set(rp.id, idx++);
          });
          updateMapVisuals();
          gameState = 'PLAYING'; showBattleControls(true); refreshFlagIcons(); focusCameraOnSpawn(spawnPoint); updateUI();
          startSlotCombatSync();
        }
      }, 800);
    });
  }, 700);

  function startSlotCombatSync() {
    if (syncLoop) clearInterval(syncLoop);
    const path = `${DB}/slot_combat/${currentSlotId}`;
    syncLoop = setInterval(async () => {
      if (gameState !== 'PLAYING') { clearInterval(syncLoop); return; }
      const me = factionMap.get(1); if (!me) return;
      fetch(`${path}/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify({ id: MY_ID, troops: Math.floor(me.troops), atk: Math.floor(me.attackTroops), target: me.targetId }) }).catch(() => {});
      try {
        const all = await (await fetch(`${path}.json`)).json();
        if (all) Object.values(all).forEach(st => {
          if (!st || st.id === MY_ID) return;
          const rf = factionMap.get(remoteMap.get(st.id));
          if (rf && rf.tiles > 0) { rf.troops = st.troops; if (st.atk > 0 && rf.attackTroops === 0) { rf.attackTroops = st.atk; rf.targetId = st.target === 1 ? 0 : st.target; } }
        });
      } catch (e) {}
    }, 900);
  }
})();
// === الجزء 28 النهائي: وضع اللاعبين الحقيقيين على نفس الخريطة بدون NaN ===
(function fixRealPlayersPlacementOnMap() {
  const DB = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const MY_ID = localStorage.getItem('ew_device_id') || ('P_' + Date.now() + '_' + Math.floor(Math.random() * 9999));

  // إعادة تعريف تهيئة المعركة لتضع اللاعبين الحقيقيين ببيانات كاملة وصحيحة (624 جندي + موقع + اسم + علم)
  const origInitBattle = window.initBattle;
  window.initBattle = function (remoteList) {
    if (typeof origInitBattle === 'function') origInitBattle([]);

    if (!Array.isArray(remoteList) || remoteList.length === 0) return;

    let fId = 2;
    remoteList.forEach(rp => {
      if (!rp || !rp.id || rp.id === MY_ID) return;
      const f = factionMap.get(fId);
      if (!f) return;

      f.isBot = false;
      f.name = rp.name || 'Player';
      f.troops = 624;
      f.attackTroops = 0;
      f.flag = rp.flag || '';
      if (rp.color) {
        f.color = rp.color;
        if (typeof hexToRgb === 'function') f.rgb = hexToRgb(rp.color);
      }

      // وضع اللاعب الحقيقي في موقعه المختار أو في أقرب يابسة صالحة على الخريطة
      const pt = (rp.spawn && typeof rp.spawn.x === 'number') ? rp.spawn : (typeof findRandomLand === 'function' ? findRandomLand(25) : null);
      if (pt && typeof claimSpawnArea === 'function') {
        claimSpawnArea(fId, pt.x, pt.y);
      }
      fId++;
    });

    if (typeof updateMapVisuals === 'function') updateMapVisuals();
  };

  // تحديث بيانات اللاعبين الحقيقيين داخل المسار المفتوح في Firebase
  setInterval(async () => {
    if (typeof gameState === 'undefined' || gameState !== 'SPAWN') return;
    const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
    if (!isOnline) return;

    const slotIndex = Math.floor(Date.now() / 20000);
    const slotKey = 'SLOT_' + slotIndex;
    const me = {
      id: MY_ID,
      name: (typeof playerName !== 'undefined' && playerName) ? playerName : 'user',
      color: localStorage.getItem('tp_player_color') || '#e74c3c',
      flag: localStorage.getItem('tp_player_flag') || '',
      spawn: (typeof spawnPoint !== 'undefined' && spawnPoint) ? spawnPoint : { x: 360, y: 480 },
      ts: Date.now()
    };
    fetch(`${DB}/online_players/arena_${slotKey}_${MY_ID}.json`, { method: 'PUT', body: JSON.stringify(me) }).catch(() => {});
  }, 1000);
})();
// === الجزء 29 النهائي: قراءة اللاعبين من online_players ورسمهم فعلياً على الخريطة ===
(function spawnRealOnlineOpponentsOnGrid() {
  const DB = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const MY_ID = localStorage.getItem('ew_device_id') || ('P_' + Date.now());
  let injectedMatch = false;
  
  // 1. تسجيل موقعي واسمي ولوني في مسار online_players المفتوح
  setInterval(() => {
    if (typeof gameState === 'undefined' || (gameState !== 'SPAWN' && gameState !== 'PLAYING')) return;
    const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
    if (!isOnline) return;
    
    const slot = Math.floor(Date.now() / 20000);
    const data = {
      id: MY_ID,
      name: (typeof playerName !== 'undefined' && playerName) ? playerName : 'user',
      color: localStorage.getItem('tp_player_color') || '#e74c3c',
      flag: localStorage.getItem('tp_player_flag') || '',
      x: (typeof spawnPoint !== 'undefined' && spawnPoint) ? Math.floor(spawnPoint.x) : 360,
      y: (typeof spawnPoint !== 'undefined' && spawnPoint) ? Math.floor(spawnPoint.y) : 480,
      slot: slot,
      ts: Date.now()
    };
    fetch(`${DB}/online_players/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify(data) }).catch(() => {});
  }, 1000);
  
  // 2. بمجرد بدء المعركة، جلب اللاعبين الحقيقيين من online_players ووضعهم على الخريطة فعلياً
  setInterval(async () => {
    if (typeof gameState === 'undefined') return;
    if (gameState !== 'PLAYING') { injectedMatch = false; return; }
    if (injectedMatch) return;
    const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
    if (!isOnline) return;
    
    injectedMatch = true;
    try {
      const all = await (await fetch(`${DB}/online_players.json`)).json();
      if (!all || typeof factionMap === 'undefined' || typeof ownerGrid === 'undefined') return;
      
      const now = Date.now();
      const realOthers = Object.values(all).filter(p => p && p.id && p.id !== MY_ID && (now - (p.ts || 0)) < 35000);
      
      let fId = 2;
      realOthers.forEach(rp => {
        while (factionMap.get(fId) && !factionMap.get(fId).isBot && fId < 150) fId++;
        const f = factionMap.get(fId);
        if (!f) return;
        
        f.isBot = false;
        f.name = rp.name || 'Player';
        f.troops = 624;
        f.attackTroops = 0;
        f.flag = rp.flag || '';
        if (rp.color) { f.color = rp.color; if (typeof hexToRgb === 'function') f.rgb = hexToRgb(rp.color); }
        
        // مسح أرضه القديمة ورسم مربعه الحقيقي على ownerGrid في موقعه على الخريطة
        for (let i = 0; i < ownerGrid.length; i++)
          if (ownerGrid[i] === fId) ownerGrid[i] = 0;
        const cx = Math.max(20, Math.min(MAP_W - 20, rp.x || 360));
        const cy = Math.max(20, Math.min(MAP_H - 20, rp.y || 480));
        let count = 0;
        for (let dy = -6; dy <= 6; dy++) {
          for (let dx = -6; dx <= 6; dx++) {
            if (dx * dx + dy * dy <= 36) {
              const idx = (cy + dy) * MAP_W + (cx + dx);
              if (ownerGrid[idx] !== undefined && ownerGrid[idx] !== -1 && ownerGrid[idx] !== 1) {
                ownerGrid[idx] = fId;
                count++;
              }
            }
          }
        }
        f.tiles = Math.max(count, 80);
        f.centerX = cx;
        f.centerY = cy;
        fId++;
      });
      
      if (realOthers.length > 0 && typeof updateMapVisuals === 'function') updateMapVisuals();
    } catch (e) {}
  }, 600);
})();
// === الجزء 30 النهائي: رسم الخصم الحقيقي على الخريطة وإصلاح NaN وعداد اللوبي ===
(function trueMapAndLeaderboardSync() {
  const DB = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const MY_ID = localStorage.getItem('ew_device_id') || ('P_' + Date.now() + '_' + Math.floor(Math.random() * 9999));
  let realEnemies = [];
  
  // 1. بث حالة اللاعب باستمرار (في اللوبي، عند اختيار الموقع، وداخل المعركة)
  setInterval(() => {
    const isOnline = window.EW_DUAL ? window.EW_DUAL.isOnline : true;
    if (!isOnline) return;
    
    const me = (typeof factionMap !== 'undefined') ? factionMap.get(1) : null;
    const payload = {
      id: MY_ID,
      name: (typeof playerName !== 'undefined' && playerName) ? playerName : 'user',
      color: localStorage.getItem('tp_player_color') || '#e74c3c',
      flag: localStorage.getItem('tp_player_flag') || '',
      state: typeof gameState !== 'undefined' ? gameState : 'MENU',
      slot: Math.floor(Date.now() / 20000),
      x: me && me.centerX ? Math.floor(me.centerX) : (spawnPoint ? Math.floor(spawnPoint.x) : 360),
      y: me && me.centerY ? Math.floor(me.centerY) : (spawnPoint ? Math.floor(spawnPoint.y) : 480),
      troops: me ? Math.floor(me.troops) : 624,
      ts: Date.now()
    };
    fetch(`${DB}/live_presence/${MY_ID}.json`, { method: 'PUT', body: JSON.stringify(payload) }).catch(() => {});
  }, 1000);
  
  // 2. جلب اللاعبين الحقيقيين وتحديث عداد اللوبي + رسمهم على الخريطة + تصحيح جدول الصدارة
  setInterval(async () => {
    try {
      const res = await (await fetch(`${DB}/live_presence.json`)).json();
      const now = Date.now();
      const active = res ? Object.values(res).filter(p => p && p.id && (now - (p.ts || 0)) < 25000) : [];
      realEnemies = active.filter(p => p.id !== MY_ID);
      
      // تحديث شارة الأونلاين في الشاشة الرئيسية بالعدد الفعلي
      const badge = document.querySelector('#online-count-badge, .online-badge, #lobby-online-count');
      if (badge) {
        const l = typeof getLangCode === 'function' ? getLangCode() : 'ar';
        const cnt = Math.max(1, active.length);
        badge.textContent = l === 'tr' ? `${cnt} Çevrimiçi Oyuncu` : l === 'en' ? `${cnt} Online Players` : `${cnt} لاعب أونلاين`;
      }
      
      if (typeof gameState === 'undefined' || gameState !== 'PLAYING') return;
      if (typeof factionMap === 'undefined' || typeof ownerGrid === 'undefined') return;
      
      // اكتشاف عرض الخريطة الحقيقي من ownerGrid مباشرة
      const W = (typeof MAP_W !== 'undefined' && MAP_W > 0) ? MAP_W : (typeof mapWidth !== 'undefined' && mapWidth > 0 ? mapWidth : 720);
      const H = Math.floor(ownerGrid.length / W);
      
      realEnemies.forEach((rp, i) => {
        const fId = 2 + i;
        const f = factionMap.get(fId);
        if (!f) return;
        
        const firstSpawn = f.isBot !== false;
        f.isBot = false;
        f.name = rp.name || 'Player';
        f.flag = rp.flag || '';
        f.troops = (typeof rp.troops === 'number' && !isNaN(rp.troops) && rp.troops > 0) ? rp.troops : (f.troops || 624);
        if (rp.color) { f.color = rp.color; if (typeof hexToRgb === 'function') f.rgb = hexToRgb(rp.color); }
        
        // رسم أرض الخصم الحقيقي على الخريطة فور بدء المباراة
        if (firstSpawn && H > 0) {
          for (let k = 0; k < ownerGrid.length; k++)
            if (ownerGrid[k] === fId) ownerGrid[k] = 0;
          const cx = Math.max(25, Math.min(W - 25, rp.x || Math.floor(W * 0.45)));
          const cy = Math.max(25, Math.min(H - 25, rp.y || Math.floor(H * 0.45)));
          let tiles = 0;
          for (let dy = -7; dy <= 7; dy++) {
            for (let dx = -7; dx <= 7; dx++) {
              if (dx * dx + dy * dy <= 49) {
                const idx = (cy + dy) * W + (cx + dx);
                if (ownerGrid[idx] !== undefined && ownerGrid[idx] !== -1 && ownerGrid[idx] !== 1) {
                  ownerGrid[idx] = fId;
                  tiles++;
                }
              }
            }
          }
          f.tiles = Math.max(tiles, 100);
          f.centerX = cx;
          f.centerY = cy;
          if (typeof updateMapVisuals === 'function') updateMapVisuals();
        }
      });
      
      // إصلاح نص Player و NaN في جدول الصدارة فوراً بالاسم والجنود الحقيقيين
      document.querySelectorAll('#pro-leaderboard div, #lb-list div').forEach(row => {
        if (row.children.length === 0 && row.textContent.trim() === 'Player' && realEnemies[0]) {
          row.textContent = realEnemies[0].name;
        }
        if (row.children.length === 0 && row.textContent.trim() === 'NaN' && realEnemies[0]) {
          const tr = realEnemies[0].troops || 624;
          row.textContent = tr >= 1000 ? (tr / 1000).toFixed(1) + 'K' : String(tr);
        }
      });
    } catch (e) {}
  }, 900);
})();