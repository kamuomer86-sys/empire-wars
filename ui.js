// === ui.js: واجهة المستخدم، القائمة المنسدلة للغات، وبطل الأسبوع (DEV-) ===
const ONLINE_CONFIG = {
  enabled: true,
  databaseURL: 'https://empire-wars-dbcf4-default-rtdb.firebaseio.com/',
  waitSeconds: 25
};

let playerName = localStorage.getItem('tp_player_name') || 'user';
let playerFlag = localStorage.getItem('tp_player_flag') || '';
let playerColor = localStorage.getItem('tp_player_color') || '#2ecc71';
let gameMode = localStorage.getItem('ew_pref_mode') || 'br';
let selectedMapType = localStorage.getItem('ew_pref_map') || 'mediterranean';
let difficulty = localStorage.getItem('ew_pref_diff') || 'easy';
let isOnlineMode = localStorage.getItem('ew_pref_online') !== '0';
let attackPercent = 11;
let isMatchPanelOpen = true;
let initialAttackBatch = 1;

const LANG_LABELS = {
  auto: '🌐 Auto',
  ar: '🇸🇦 العربية',
  tr: '🇹🇷 Türkçe',
  en: '🇬🇧 English',
  fr: '🇫🇷 Français',
  es: '🇪🇸 Español',
  ru: '🇷🇺 Русский',
  de: '🇩🇪 Deutsch'
};

const MODE_COLORS = {
  teams2: ['#2ecc71', '#e74c3c'],
  teams3: ['#2ecc71', '#e74c3c', '#3498db'],
  teams4: ['#2ecc71', '#e74c3c', '#3498db', '#f1c40f'],
  zombie: ['#ffffff']
};

function getOrCreateDeviceId() {
  let devId = localStorage.getItem('ew_device_id');
  if (!devId) {
    const match = document.cookie.match(/ew_dev_id=(DEV-[A-Z0-9]+)/);
    if (match) devId = match[1];
  }
  if (!devId) {
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    const timePart = Date.now().toString(36).slice(-4).toUpperCase();
    devId = `DEV-${timePart}${rand}`;
  }
  localStorage.setItem('ew_device_id', devId);
  document.cookie = `ew_dev_id=${devId}; max-age=315360000; path=/`;
  return devId;
}

const MY_DEVICE_ID = getOrCreateDeviceId();
const SHORT_DEVICE_TAG = MY_DEVICE_ID.replace('DEV-', '#');

function getWeekId() {
  const d = new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}_W${String(weekNo).padStart(2, '0')}`;
}

function formatTroops(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(2) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return Math.floor(n).toString();
}

function updateLangDropdownLabel() {
  const btn = document.getElementById('lang-dropdown-btn');
  if (!btn) return;
  const effectiveCode = typeof getLangCode === 'function' ? getLangCode() : 'ar';
  const label = currentLang === 'auto'
    ? (LANG_LABELS[effectiveCode] || '🌐 Auto')
    : (LANG_LABELS[currentLang] || '🌐 Auto');
  btn.textContent = `${label} ▾`;
}

function refreshFlagIcons() {
  const code = localStorage.getItem('tp_player_flag') || '';
  playerFlag = code;
  const url = typeof getFlagDataUrl === 'function' ? getFlagDataUrl(code) : '';
  const lbl = url ? t('changeFlag') : t('chooseFlag');
  const lobbyBtn = document.getElementById('lobby-flag-btn');
  if (lobbyBtn) {
    lobbyBtn.innerHTML = url
      ? `<img src="${url}" style="width:22px;height:15px;border-radius:2px;"> <span>${lbl}</span>`
      : `🏳️ <span>${lbl}</span>`;
  }
}

function buildLobbyFlagGrid() {
  const fGrid = document.getElementById('lobby-flag-grid');
  const fBtn = document.getElementById('lobby-flag-btn');
  if (!fGrid || !fBtn || typeof FLAGS_DATA === 'undefined') return;

  fGrid.innerHTML = '';
  const clrItem = document.createElement('button');
  clrItem.type = 'button';
  clrItem.textContent = '🧹';
  clrItem.addEventListener('click', () => {
    playerFlag = '';
    localStorage.removeItem('tp_player_flag');
    refreshFlagIcons();
    syncProfileMetadata();
    fGrid.classList.add('hidden');
  });
  fGrid.appendChild(clrItem);

  Object.keys(FLAGS_DATA).forEach(code => {
    const item = document.createElement('button');
    item.type = 'button';
    item.innerHTML = `<img src="${getFlagDataUrl(code)}" style="width:24px;height:16px;">`;
    item.addEventListener('click', () => {
      playerFlag = code;
      localStorage.setItem('tp_player_flag', code);
      refreshFlagIcons();
      syncProfileMetadata();
      fGrid.classList.add('hidden');
    });
    fGrid.appendChild(item);
  });

  fBtn.addEventListener('click', () => fGrid.classList.toggle('hidden'));
}

function syncColorButtonsForMode() {
  const allowed = MODE_COLORS[gameMode] || null;
  const btns = Array.from(document.querySelectorAll('.color-btn'));
  if (!btns.length) return;

  if (!allowed) {
    btns.forEach(b => {
      b.style.display = '';
      if (b.dataset.origBg) {
        b.style.backgroundColor = b.dataset.origBg;
        b.dataset.color = b.dataset.origBg;
      }
    });
    return;
  }

  let firstVis = null, valid = false;
  btns.forEach((b, idx) => {
    if (!b.dataset.origBg) b.dataset.origBg = b.dataset.color;
    if (idx < allowed.length) {
      const col = allowed[idx];
      b.style.display = '';
      b.dataset.color = col;
      b.style.backgroundColor = col;
      if (!firstVis) firstVis = b;
      if (b.classList.contains('active') && playerColor.toLowerCase() === col.toLowerCase()) valid = true;
    } else {
      b.style.display = 'none';
      b.classList.remove('active');
    }
  });

  if (!valid && firstVis) {
    btns.forEach(x => x.classList.remove('active'));
    firstVis.classList.add('active');
    playerColor = firstVis.dataset.color;
    localStorage.setItem('tp_player_color', playerColor);
  }
}

function syncDualModeUI() {
  const bOn = document.getElementById('btn-mode-online');
  const bOff = document.getElementById('btn-mode-bots');
  const diffGroup = document.getElementById('diff-group');
  if (bOn) bOn.classList.toggle('active', isOnlineMode);
  if (bOff) bOff.classList.toggle('active', !isOnlineMode);
  if (diffGroup) diffGroup.style.display = isOnlineMode ? 'none' : 'block';
}

async function saveWeeklyPoints(points) {
  if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL || points <= 0) return;
  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const weekId = getWeekId();
  const url = `${dbUrl}/weekly_ranks/${weekId}/${MY_DEVICE_ID}.json`;
  const curName = (document.getElementById('inp-name')?.value.trim()) || playerName || 'user';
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

async function syncProfileMetadata() {
  if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) return;
  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const weekId = getWeekId();
  const url = `${dbUrl}/weekly_ranks/${weekId}/${MY_DEVICE_ID}.json`;
  const curName = (document.getElementById('inp-name')?.value.trim()) || playerName || 'user';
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
    await refreshDeviceRankBadge();
  } catch (e) {}
}

async function refreshDeviceRankBadge() {
  const badge = document.getElementById('my-rank-badge');
  if (!badge) return;
  const curName = (document.getElementById('inp-name')?.value.trim()) || playerName || 'user';

  if (!ONLINE_CONFIG.enabled || !ONLINE_CONFIG.databaseURL) {
    badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 ${t('myRank')}: --`;
    return;
  }

  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const weekId = getWeekId();
  try {
    const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`);
    const data = await res.json();
    if (!data) {
      badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 ${t('myRank')}: -- | 0 ${t('pts')}`;
      return;
    }
    const entries = Object.entries(data)
      .filter(([k, v]) => k.startsWith('DEV-') && v && v.score > 0)
      .sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
    const idx = entries.findIndex(([k]) => k === MY_DEVICE_ID);

    if (idx >= 0) {
      const myPts = entries[idx][1].score || 0;
      badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 <strong>#${idx + 1}</strong> | <span style="color:#2ecc71;">${myPts} ${t('pts')}</span>`;
    } else {
      badge.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span> | 🏅 ${t('myRank')}: -- | 0 ${t('pts')}`;
    }
  } catch (e) {}
}

async function openWeeklyModal() {
  const modal = document.getElementById('champ-modal');
  const listEl = document.getElementById('champ-list');
  const myBox = document.getElementById('champ-my-box');
  if (!modal || !listEl || !myBox) return;

  document.getElementById('champ-title').textContent = t('weeklyTitle');
  document.getElementById('champ-close').textContent = t('close');
  modal.style.display = 'flex';
  listEl.innerHTML = '<div style="text-align:center;color:#aaa;padding:15px;">⏳ ...</div>';

  const curName = (document.getElementById('inp-name')?.value.trim()) || playerName || 'user';
  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  const weekId = getWeekId();

  try {
    const res = await fetch(`${dbUrl}/weekly_ranks/${weekId}.json`);
    const data = await res.json();
    if (!data) {
      listEl.innerHTML = `<div style="text-align:center;color:#aaa;padding:15px;">${t('weeklyEmpty')}</div>`;
      myBox.innerHTML = `📱 <strong>${curName}</strong> (${SHORT_DEVICE_TAG}) — ${t('unranked')}`;
      return;
    }

    const entries = Object.entries(data)
      .filter(([k, v]) => k.startsWith('DEV-') && v && v.score > 0)
      .sort((a, b) => (b[1].score || 0) - (a[1].score || 0));
    const myIdx = entries.findIndex(([k]) => k === MY_DEVICE_ID);

    if (myIdx >= 0) {
      const myPts = entries[myIdx][1].score || 0;
      const rNum = myIdx + 1;
      myBox.innerHTML = `
        ${rNum <= 1000 ? `<div style="color:#2ecc71;margin-bottom:3px;">${t('top1000')}</div>` : ''}
        <div>📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span></div>
        <div>🏅 ${t('myRank')}: <strong>#${rNum}</strong> | <strong>${myPts}</strong> ${t('pts')}</div>
      `;
    } else {
      myBox.innerHTML = `📱 <strong>${curName}</strong> <span style="color:#38bdf8;">(${SHORT_DEVICE_TAG})</span><br>${t('unranked')}`;
    }

    listEl.innerHTML = '';
    entries.slice(0, 1000).forEach(([devKey, p], idx) => {
      const isMe = devKey === MY_DEVICE_ID;
      const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
      const flagHtml = (p.flag && getFlagDataUrl(p.flag))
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
        <span style="color:#2ecc71;font-weight:bold;white-space:nowrap;">${p.score || 0} ${t('pts')}</span>
      `;
      listEl.appendChild(row);
    });
  } catch (e) {
    listEl.innerHTML = `<div style="text-align:center;color:#aaa;">${t('weeklyEmpty')}</div>`;
  }
}

function showBattleControls(show) {
  ['hud', 'zoom-box', 'bottom-bar', 'pro-leaderboard'].forEach(id => {
    document.getElementById(id)?.classList.toggle('hidden', !show);
  });
  const botBtn = document.getElementById('btn-autopilot');
  if (botBtn) botBtn.classList.toggle('in-battle', show);
  if (!show) {
    document.getElementById('diplo-bar')?.classList.add('hidden');
    document.getElementById('active-attack-hud')?.classList.add('hidden');
  }
}

function updateUI() {
  if (typeof factionMap === 'undefined' || typeof factions === 'undefined') return;
  const meId = (typeof netActive !== 'undefined' && netActive) ? myFactionId : 1;
  const player = factionMap.get(meId);
  if (!player) return;

  const pct = totalLandTiles > 0 ? ((player.tiles / totalLandTiles) * 100).toFixed(1) : '0.0';
  const elPct = document.getElementById('hud-pct');
  if (elPct) elPct.textContent = pct + '%';

  const sendCount = Math.floor(player.troops * (attackPercent / 100));
  const elSlTxt = document.getElementById('slider-text');
  if (elSlTxt) elSlTxt.textContent = `${formatTroops(sendCount)} (${attackPercent}%)`;

  const elSlFill = document.getElementById('slider-fill');
  if (elSlFill) elSlFill.style.height = attackPercent + '%';

  const elTrk = document.getElementById('hud-troops');
  if (elTrk) elTrk.textContent = `${formatTroops(player.troops)} (+${formatTroops(player.lastGain)})`;

  const active = factions.filter(f => f.tiles > 0).sort((a, b) => (b.tiles * 10 + b.troops) - (a.tiles * 10 + a.troops));
  const enemiesCount = active.filter(f => f.id !== meId && f.teamId !== player.teamId && !player.allies.has(f.id)).length;
  const elBots = document.getElementById('hud-bots');
  if (elBots) elBots.textContent = enemiesCount;

  const realPlayersCount = active.filter(f => !f.isBot).length;
  const headerTitle = document.getElementById('pro-lb-title');
  if (headerTitle) {
    headerTitle.textContent = isMatchPanelOpen
      ? `${t('lb')} (${realPlayersCount})`
      : `🟢 ${realPlayersCount} ${t('onlineOnly')}`;
  }

  if (isMatchPanelOpen) {
    const bodyEl = document.getElementById('pro-lb-body');
    if (bodyEl) {
      const top5 = active.slice(0, 5);
      const myRankIdx = active.findIndex(f => f.id === meId);
      const listToShow = [...top5];
      if (myRankIdx >= 5) listToShow.push(active[myRankIdx]);

      bodyEl.innerHTML = listToShow.map(f => {
        const rank = active.findIndex(x => x.id === f.id) + 1;
        const isMe = f.id === meId;
        const crown = rank === 1 ? '👑 ' : '';
        const dot = !f.isBot ? `<span class="pro-real-dot"></span>` : '';
        const flagHtml = (f.flag && getFlagDataUrl(f.flag))
          ? `<img src="${getFlagDataUrl(f.flag)}" style="width:15px;height:10px;border-radius:1px;">` : '';
        return `<div class="pro-lb-row ${isMe ? 'is-me' : ''}"><div class="pro-lb-left"><span>${rank}.</span> ${crown}${dot}${flagHtml} <span>${f.name}</span></div><span class="pro-lb-score">${formatTroops(f.troops)}</span></div>`;
      }).join('');
    }
  }

  const atkHud = document.getElementById('active-attack-hud');
  if (atkHud) {
    if (player.attackTroops > 0) {
      if (player.attackTroops > initialAttackBatch) initialAttackBatch = player.attackTroops;
      atkHud.classList.remove('hidden');
      const fillEl = document.getElementById('atk-progress-fill');
      const lblEl = document.getElementById('atk-troops-label');
      const barPct = Math.max(4, Math.min(100, (player.attackTroops / Math.max(1, initialAttackBatch)) * 100));
      if (fillEl) {
        fillEl.style.width = `calc(${barPct}% - 48px)`;
        fillEl.style.background = player.color || '#2ecc71';
      }
      if (lblEl) lblEl.textContent = formatTroops(player.attackTroops);
    } else {
      initialAttackBatch = 1;
      atkHud.classList.add('hidden');
    }
  }

  const pieCanvas = document.getElementById('pieCanvas');
  if (pieCanvas) {
    const pieCtx = pieCanvas.getContext('2d');
    pieCtx.clearRect(0, 0, 44, 44);
    let startAngle = -Math.PI / 2, usedTiles = 0;
    active.slice(0, 10).forEach(f => {
      const sliceAngle = (f.tiles / Math.max(totalLandTiles, 1)) * Math.PI * 2;
      pieCtx.beginPath();
      pieCtx.moveTo(22, 22);
      pieCtx.arc(22, 22, 20, startAngle, startAngle + sliceAngle);
      pieCtx.closePath();
      pieCtx.fillStyle = f.color;
      pieCtx.fill();
      startAngle += sliceAngle;
      usedTiles += f.tiles;
    });
    const remTiles = Math.max(0, totalLandTiles - usedTiles);
    if (remTiles > 0) {
      const remAngle = (remTiles / Math.max(totalLandTiles, 1)) * Math.PI * 2;
      pieCtx.beginPath();
      pieCtx.moveTo(22, 22);
      pieCtx.arc(22, 22, 20, startAngle, startAngle + remAngle);
      pieCtx.closePath();
      pieCtx.fillStyle = '#34495e';
      pieCtx.fill();
    }
  }
}

function endGame(isWin) {
  if (gameState === 'GAMEOVER') return;
  gameState = 'GAMEOVER';
  showBattleControls(false);
  document.getElementById('btn-match-back').style.display = 'none';

  const modal = document.getElementById('gameover-modal');
  const card = modal ? modal.querySelector('.lobby-card') : null;
  const meId = (typeof netActive !== 'undefined' && netActive) ? myFactionId : 1;
  const player = factionMap.get(meId);

  const rawPct = (player && totalLandTiles > 0) ? (player.tiles / totalLandTiles) * 100 : 0;
  const pctStr = rawPct.toFixed(1) + '%';
  const mult = difficulty === 'extreme' ? 3.0 : difficulty === 'vhard' ? 2.2 : difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.2 : 1.0;
  const earned = Math.round((rawPct * 10 + (isWin || rawPct >= 98 ? 500 : 0)) * mult);

  if (earned > 15) saveWeeklyPoints(earned);

  if (card) {
    const heroIcon = isWin ? '👑' : '⚔️';
    const titleColor = isWin ? '#facc15' : '#f87171';
    card.style.borderColor = isWin ? '#f1c40f' : '#ef4444';
    card.innerHTML = `
      <div class="go-crown-hero">${heroIcon}</div>
      <div class="go-main-title" style="color:${titleColor};">${isWin ? t('winTitle') : t('loseTitle')}</div>
      <div class="go-player-name">${playerName}</div>
      <div class="go-stats-grid">
        <div class="go-stat-box">
          <div class="go-stat-lbl">${t('ctrl')}</div>
          <div class="go-stat-val">${pctStr}</div>
        </div>
        <div class="go-stat-box points-box">
          <div class="go-stat-lbl">${t('earnedPts')}</div>
          <div class="go-stat-val">+${earned} 🏆</div>
        </div>
      </div>
      <button id="btn-go-lobby-pro" type="button" class="btn-primary">${t('backLobby')}</button>
    `;
    document.getElementById('btn-go-lobby-pro')?.addEventListener('click', returnToMenuCleanly);
  }
  if (modal) modal.classList.remove('hidden');
}

function askConfirm(msg, onConfirm) {
  const overlay = document.getElementById('ew-confirm-overlay');
  const msgEl = document.getElementById('ew-confirm-msg');
  const yesBtn = document.getElementById('ew-confirm-yes');
  const noBtn = document.getElementById('ew-confirm-no');
  if (!overlay || !msgEl || !yesBtn || !noBtn) return onConfirm();

  msgEl.textContent = msg;
  yesBtn.textContent = t('yesLeave');
  noBtn.textContent = t('cancel');
  overlay.style.display = 'flex';

  yesBtn.onclick = () => { overlay.style.display = 'none'; onConfirm(); };
  noBtn.onclick = () => { overlay.style.display = 'none'; };
}

function returnToMenuCleanly() {
  if (typeof cleanupNetworkSession === 'function') cleanupNetworkSession();
  gameState = 'MENU';
  factions = [];
  factionMap.clear();
  ships = [];
  emotes = [];
  spawnPoint = null;

  showBattleControls(false);
  document.getElementById('spawn-msg')?.classList.add('hidden');
  document.getElementById('gameover-modal')?.classList.add('hidden');
  document.getElementById('map-intel-card')?.classList.add('hidden');
  document.getElementById('btn-match-back').style.display = 'none';
  document.getElementById('lobby-top-bar').style.display = 'flex';
  document.getElementById('lobby-screen')?.classList.remove('hidden');
  refreshDeviceRankBadge();
}

function initUIEvents() {
  const nameInput = document.getElementById('inp-name');
  if (nameInput) {
    nameInput.value = playerName;
    nameInput.addEventListener('input', () => {
      playerName = nameInput.value.trim() || 'user';
      localStorage.setItem('tp_player_name', playerName);
    });
    nameInput.addEventListener('change', syncProfileMetadata);
  }

  buildLobbyFlagGrid();
  refreshFlagIcons();

  const langBtn = document.getElementById('lang-dropdown-btn');
  const langMenu = document.getElementById('lang-dropdown-menu');
  if (langBtn && langMenu) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langMenu.classList.toggle('hidden');
    });
    document.addEventListener('click', () => langMenu.classList.add('hidden'));
  }

  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-lang]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLang = btn.dataset.lang || 'auto';
      localStorage.setItem('ew_pref_lang', currentLang);
      if (langMenu) langMenu.classList.add('hidden');
      updateLangDropdownLabel();
      applyLanguage();
    });
  });

  document.querySelectorAll('[data-mode]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === gameMode);
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-mode]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      gameMode = btn.dataset.mode || 'br';
      localStorage.setItem('ew_pref_mode', gameMode);
      syncColorButtonsForMode();
    });
  });

  document.querySelectorAll('[data-map]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.map === selectedMapType);
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-map]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedMapType = btn.dataset.map || 'mediterranean';
      localStorage.setItem('ew_pref_map', selectedMapType);
    });
  });

  document.querySelectorAll('[data-diff]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.diff === difficulty);
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      difficulty = btn.dataset.diff || 'easy';
      localStorage.setItem('ew_pref_diff', difficulty);
    });
  });

  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.color === playerColor);
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      playerColor = btn.dataset.color || '#2ecc71';
      localStorage.setItem('tp_player_color', playerColor);
    });
  });

  document.getElementById('btn-mode-online')?.addEventListener('click', () => {
    isOnlineMode = true;
    localStorage.setItem('ew_pref_online', '1');
    syncDualModeUI();
  });

  document.getElementById('btn-mode-bots')?.addEventListener('click', () => {
    isOnlineMode = false;
    localStorage.setItem('ew_pref_online', '0');
    syncDualModeUI();
  });

  document.getElementById('btn-weekly-champ')?.addEventListener('click', openWeeklyModal);
  document.getElementById('champ-close')?.addEventListener('click', () => {
    document.getElementById('champ-modal').style.display = 'none';
  });

  document.getElementById('pro-lb-header')?.addEventListener('click', (e) => {
    e.stopPropagation();
    isMatchPanelOpen = !isMatchPanelOpen;
    document.getElementById('pro-leaderboard')?.classList.toggle('collapsed', !isMatchPanelOpen);
    document.getElementById('pro-lb-arrow').textContent = isMatchPanelOpen ? '▲' : '▼';
    updateUI();
  });

  document.getElementById('btn-match-back')?.addEventListener('click', () => {
    askConfirm(t('confirmLeave'), returnToMenuCleanly);
  });

  document.getElementById('btn-app-quit')?.addEventListener('click', () => {
    askConfirm(t('confirmQuit'), () => {
      try { window.close(); } catch (e) {}
      if (navigator.app && navigator.app.exitApp) navigator.app.exitApp();
      else window.location.href = 'about:blank';
    });
  });

  updateLangDropdownLabel();
  if (typeof applyLanguage === 'function') applyLanguage();
  syncColorButtonsForMode();
  syncDualModeUI();
  refreshDeviceRankBadge();
}
// === إضافة أعلام الشركس، قراتشاي-تشيركيسيا، ونالتشيك (قباردينو-بلقاريا) ===
(function injectCaucasusFlags() {
  if (typeof FLAGS_DATA === 'undefined') return;
  const ns = 'http://www.' + 'w3.org/2000/svg';
  const newFlags = {
    circassia: `<svg xmlns="${ns}" viewBox="0 0 90 60"><rect width="90" height="60" fill="#006633"/><g fill="#facc15"><polygon points="45,7 46.2,10.5 49.8,10.5 46.9,12.6 48,16 45,13.9 42,16 43.1,12.6 40.2,10.5 43.8,10.5"/><polygon points="31,10 32,13 35,13 32.6,14.8 33.5,17.8 31,16 28.5,17.8 29.4,14.8 27,13 30,13"/><polygon points="59,10 60,13 63,13 60.6,14.8 61.5,17.8 59,16 56.5,17.8 57.4,14.8 55,13 58,13"/><polygon points="20,18 21,21 24,21 21.6,22.8 22.5,25.8 20,24 17.5,25.8 18.4,22.8 16,21 19,21"/><polygon points="70,18 71,21 74,21 71.6,22.8 72.5,25.8 70,24 67.5,25.8 68.4,22.8 66,21 69,21"/><polygon points="15,31 16,34 19,34 16.6,35.8 17.5,38.8 15,37 12.5,38.8 13.4,35.8 11,34 14,34"/><polygon points="75,31 76,34 79,34 76.6,35.8 77.5,38.8 75,37 72.5,38.8 73.4,35.8 71,34 74,34"/><polygon points="19,44 20,47 23,47 20.6,48.8 21.5,51.8 19,50 16.5,51.8 17.4,48.8 15,47 18,47"/><polygon points="71,44 72,47 75,47 72.6,48.8 73.5,51.8 71,50 68.5,51.8 69.4,48.8 67,47 70,47"/><polygon points="34,21 34.8,23.2 37,23.2 35.2,24.5 35.9,26.7 34,25.4 32.1,26.7 32.8,24.5 31,23.2 33.2,23.2"/><polygon points="45,19 45.8,21.2 48,21.2 46.2,22.5 46.9,24.7 45,23.4 43.1,24.7 43.8,22.5 42,21.2 44.2,21.2"/><polygon points="56,21 56.8,23.2 59,23.2 57.2,24.5 57.9,26.7 56,25.4 54.1,26.7 54.8,24.5 53,23.2 55.2,23.2"/><path d="M45,28 L45,52 M33,33 L57,49 M57,33 L33,49" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/></g></svg>`,
    kcr: `<svg xmlns="${ns}" viewBox="0 0 90 60"><rect width="90" height="20" fill="#0095d9"/><rect y="20" width="90" height="20" fill="#008a3e"/><rect y="40" width="90" height="20" fill="#e11d48"/><circle cx="45" cy="30" r="9.5" fill="#fff"/><circle cx="45" cy="27" r="5" fill="#facc15"/><path d="M36,33 L41,28 L45,31 L49,27 L54,33 Z" fill="#008a3e"/></svg>`,
    kbr: `<svg xmlns="${ns}" viewBox="0 0 90 60"><rect width="90" height="20" fill="#0095d9"/><rect y="20" width="90" height="20" fill="#ffffff"/><rect y="40" width="90" height="20" fill="#008a3e"/><circle cx="45" cy="30" r="10" fill="#0095d9" stroke="#fff" stroke-width="1"/><path d="M35.5,31 L41,25 L44,28 L47.5,24 L54.5,31 L54.5,33 L35.5,33 Z" fill="#ffffff"/><path d="M35.5,31.5 L54.5,31.5 A10,10 0 0,1 35.5,31.5 Z" fill="#008a3e"/></svg>`
  };
  const fGrid = document.getElementById('lobby-flag-grid');
  Object.entries(newFlags).forEach(([code, svg]) => {
    FLAGS_DATA[code] = svg;
    const url = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    if (typeof FLAG_IMGS !== 'undefined') {
      const img = new Image(); img.src = url; FLAG_IMGS[code] = img;
    }
    if (fGrid && !fGrid.querySelector(`[data-cauc="${code}"]`)) {
      const item = document.createElement('button');
      item.type = 'button'; item.dataset.cauc = code;
      item.innerHTML = `<img src="${url}" style="width:24px;height:16px;">`;
      item.addEventListener('click', () => {
        playerFlag = code; localStorage.setItem('tp_player_flag', code);
        refreshFlagIcons(); syncProfileMetadata(); fGrid.classList.add('hidden');
      });
      fGrid.appendChild(item);
    }
  });
  refreshFlagIcons();
})();
