// === network.js: غرف الـ 15 لاعباً والمزامنة الحتمية الكاملة (Lockstep) ===
let netDb = null;
let netActive = false;
let currentRoomId = null;
let roomRef = null;
let myFactionId = 1;
let uidToFactionId = new Map();
let matchStartAt = 0;
let currentTick = 0;
const LOCKSTEP_TICK_MS = 50;
let cmdQueue = new Map();
let processedCmdKeys = new Set();
let lobbyTickInterval = null;
let matchStartedFlag = false;
let activeLobbyPlayers = [];
let globalPresenceInterval = null;
let lastPresenceCount = 1;

function initFirebaseCore() {
  if (!ONLINE_CONFIG.enabled || typeof firebase === 'undefined') return false;
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp({ databaseURL: ONLINE_CONFIG.databaseURL });
    }
    netDb = firebase.database();
    return true;
  } catch (e) {
    return false;
  }
}

function renderGlobalOnlineCount(count) {
  lastPresenceCount = Math.max(1, count || 1);
  const txtEl = document.getElementById('lobby-online-text');
  if (txtEl) {
    const label = (typeof t === 'function' && t('onlineCount') !== 'onlineCount') ? t('onlineCount') : 'لاعب أونلاين';
    txtEl.textContent = `${lastPresenceCount} ${label}`;
  }
}

function startGlobalOnlineCounter() {
  if (!initFirebaseCore()) return;
  const presenceRef = netDb.ref(`global_presence/${MY_DEVICE_ID}`);
  const allRef = netDb.ref('global_presence');
  const dbUrl = ONLINE_CONFIG.databaseURL.replace(/\/$/, '');
  
  const pingPresence = () => {
    const payload = {
      uid: MY_DEVICE_ID,
      name: playerName || 'user',
      ts: Date.now()
    };
    presenceRef.set(payload).catch(() => {
      fetch(`${dbUrl}/global_presence/${MY_DEVICE_ID}.json`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      }).catch(() => {});
    });
  };
  
  pingPresence();
  presenceRef.onDisconnect().remove().catch(() => {});
  clearInterval(globalPresenceInterval);
  globalPresenceInterval = setInterval(pingPresence, 8000);
  
  allRef.on('value', (snap) => {
    const val = snap.val() || {};
    renderGlobalOnlineCount(Object.keys(val).length);
  }, () => {
    setInterval(async () => {
      try {
        const res = await fetch(`${dbUrl}/global_presence.json`);
        const data = await res.json();
        renderGlobalOnlineCount(data ? Object.keys(data).length : 1);
      } catch (e) {}
    }, 6000);
  });
}

function sendNetCmd(type, payload = {}) {
  if (!netActive || !roomRef) return;
  const targetTick = currentTick + 2;
  roomRef.child('cmds').push({
    uid: MY_DEVICE_ID,
    tick: targetTick,
    type,
    ...payload
  }).catch(() => {});
}

function updateMapIntelCard() {
  const card = document.getElementById('map-intel-card');
  if (!card) return;
  card.classList.remove('hidden');
  const mapKey = selectedMapType === 'mediterranean' ? 'med' : selectedMapType === 'caucasia' ? 'cau' : selectedMapType === 'world' ? 'wor' : selectedMapType === 'europe' ? 'eur' : selectedMapType === 'arab' ? 'ara' : selectedMapType === 'na' ? 'na' : selectedMapType === 'sa' ? 'sa' : selectedMapType === 'af' ? 'af' : 'ant';
  card.innerHTML = `
    <div style="color:#38bdf8;font-weight:bold;margin-bottom:3px;">🗺️ ${t(mapKey)}</div>
    <div style="color:#cbd5e1;">👥 ${isOnlineMode ? t('onlineMode') : t('botsMode')}</div>
  `;
}

function cleanupNetworkSession() {
  clearInterval(lobbyTickInterval);
  if (roomRef) {
    roomRef.off();
    roomRef.child(`players/${MY_DEVICE_ID}`).remove().catch(() => {});
    roomRef = null;
  }
  netActive = false;
  currentRoomId = null;
  matchStartedFlag = false;
  activeLobbyPlayers = [];
  cmdQueue.clear();
  processedCmdKeys.clear();
  uidToFactionId.clear();
  currentTick = 0;
}

async function startMatchFlow() {
  if (!isOnlineMode) {
    if (!spawnPoint) spawnPoint = findRandomLand(20);
    cleanupNetworkSession();
    beginActualMatch([]);
    return;
  }
  
  if (!initFirebaseCore()) {
    beginActualMatch([]);
    return;
  }
  
  cleanupNetworkSession();
  netActive = true;
  
  const waitWrap = document.getElementById('wait-progress-wrap');
  const waitBar = document.getElementById('wait-progress-bar');
  const pillsEl = document.getElementById('wait-players-pills');
  const txtSpawn = document.getElementById('txt-spawn');
  if (waitWrap) waitWrap.style.display = 'block';
  
  const bucketKey = `${gameMode}_${selectedMapType}`;
  const bucketRef = netDb.ref(`rooms/${bucketKey}`);
  
  let chosenRoomId = null;
  let roomData = null;
  
  try {
    const snap = await bucketRef.once('value');
    const rooms = snap.val() || {};
    const now = Date.now();
    for (const [rid, rVal] of Object.entries(rooms)) {
      if (!rVal) continue;
      const pCount = rVal.players ? Object.keys(rVal.players).length : 0;
      if (rVal.status === 'waiting' && pCount < 15 && rVal.startAt && rVal.startAt > now + 2000) {
        chosenRoomId = rid;
        roomData = rVal;
        break;
      } else if (rVal.startAt && (now - rVal.startAt) > 120000) {
        bucketRef.child(rid).remove().catch(() => {});
      }
    }
  } catch (e) {}
  
  if (!chosenRoomId) {
    chosenRoomId = `R_${Date.now()}_${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const seed = Math.floor(Math.random() * 999999) + 1;
    const startAt = Date.now() + (ONLINE_CONFIG.waitSeconds * 1000);
    roomData = {
      status: 'waiting',
      seed,
      startAt,
      mode: gameMode,
      map: selectedMapType
    };
    await bucketRef.child(chosenRoomId).set(roomData);
  }
  
  currentRoomId = chosenRoomId;
  roomRef = bucketRef.child(chosenRoomId);
  
  const myPlayerRef = roomRef.child(`players/${MY_DEVICE_ID}`);
  await myPlayerRef.set({
    uid: MY_DEVICE_ID,
    name: playerName,
    color: playerColor,
    flag: playerFlag,
    spawn: spawnPoint || findRandomLand(20),
    joinedAt: Date.now()
  });
  myPlayerRef.onDisconnect().remove().catch(() => {});
  
  roomRef.child('cmds').on('child_added', (cSnap) => {
    const key = cSnap.key;
    if (!key || processedCmdKeys.has(key)) return;
    processedCmdKeys.add(key);
    const cmd = cSnap.val();
    if (!cmd || typeof cmd.tick !== 'number') return;
    if (!cmdQueue.has(cmd.tick)) cmdQueue.set(cmd.tick, []);
    cmdQueue.get(cmd.tick).push(cmd);
  });
  
  roomRef.on('value', (snap) => {
    const val = snap.val();
    if (!val) return;
    roomData = val;
    
    const playersObj = val.players || {};
    const sortedUids = Object.keys(playersObj).sort();
    activeLobbyPlayers = sortedUids.map(u => playersObj[u]).filter(Boolean);
    
    if (pillsEl) {
      pillsEl.innerHTML = activeLobbyPlayers.map(p => {
        const fUrl = (p.flag && typeof getFlagDataUrl === 'function') ? getFlagDataUrl(p.flag) : '';
        const fImg = fUrl ? `<img src="${fUrl}" style="width:14px;height:10px;border-radius:1px;">` : '';
        return `<span class="wait-pill" style="border-color:${p.color || '#22c55e'}">${fImg} ${p.name || 'Player'}</span>`;
      }).join('');
    }
    
    if (!matchStartedFlag && sortedUids.length >= 15) {
      roomRef.update({ status: 'playing', startAt: Date.now() + 800 }).catch(() => {});
    }
    
    const remMs = (val.startAt || Date.now()) - Date.now();
    if (!matchStartedFlag && (val.status === 'playing' || remMs <= 0)) {
      launchDeterministicOnlineMatch(val);
    }
  });
  
  lobbyTickInterval = setInterval(() => {
    if (!roomData || matchStartedFlag) return;
    const remMs = Math.max(0, roomData.startAt - Date.now());
    const remSec = Math.ceil(remMs / 1000);
    const waitLabel = (typeof t === 'function' && t('waitMsg') !== 'waitMsg') ? t('waitMsg') : 'بانتظار اللاعبين';
    if (txtSpawn) txtSpawn.textContent = `${waitLabel} (${remSec}s) — ${activeLobbyPlayers.length}/15`;
    if (waitBar) {
      const pct = Math.max(0, Math.min(100, (remMs / (ONLINE_CONFIG.waitSeconds * 1000)) * 100));
      waitBar.style.width = pct + '%';
    }
    if (remMs <= 0) {
      roomRef.once('value').then(s => {
        if (s.val() && !matchStartedFlag) launchDeterministicOnlineMatch(s.val());
      }).catch(() => {});
    }
  }, 250);
}

function launchDeterministicOnlineMatch(roomVal) {
  if (matchStartedFlag) return;
  matchStartedFlag = true;
  clearInterval(lobbyTickInterval);
  
  if (roomRef) {
    roomRef.update({ status: 'playing' }).catch(() => {});
  }
  
  const playersObj = roomVal.players || {};
  const sortedUids = Object.keys(playersObj).sort();
  uidToFactionId.clear();
  
  const orderedPlayers = sortedUids.map((uid, idx) => {
    uidToFactionId.set(uid, idx + 1);
    return playersObj[uid];
  });
  
  myFactionId = uidToFactionId.get(MY_DEVICE_ID) || 1;
  matchStartAt = roomVal.startAt || Date.now();
  currentTick = 0;
  
  const meObj = playersObj[MY_DEVICE_ID];
  if (meObj && meObj.spawn) spawnPoint = meObj.spawn;
  
  const firstPlayer = orderedPlayers[0];
  if (firstPlayer) {
    const savedName = playerName;
    const savedColor = playerColor;
    const savedFlag = playerFlag;
    const savedSpawn = spawnPoint;
    
    playerName = firstPlayer.name || 'Player';
    playerColor = firstPlayer.color || '#2ecc71';
    playerFlag = firstPlayer.flag || '';
    spawnPoint = firstPlayer.spawn || spawnPoint;
    
    initBattle(orderedPlayers.slice(1));
    
    playerName = savedName;
    playerColor = savedColor;
    playerFlag = savedFlag;
    spawnPoint = savedSpawn;
  } else {
    initBattle([]);
  }
  
  beginActualMatch([]);
}

startGlobalOnlineCounter();