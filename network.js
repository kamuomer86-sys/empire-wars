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
let netPingTimer = null;
let matchStartedFlag = false;
let activeLobbyPlayers = [];
let globalPresenceInterval = null;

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

function startGlobalOnlineCounter() {
  if (!initFirebaseCore()) return;
  const presenceRef = netDb.ref(`global_presence/${MY_DEVICE_ID}`);
  const allRef = netDb.ref('global_presence');
  
  const pingPresence = () => {
    presenceRef.set({
      name: playerName,
      ts: firebase.database.ServerValue.TIMESTAMP
    }).catch(() => {});
  };
  
  pingPresence();
  presenceRef.onDisconnect().remove().catch(() => {});
  clearInterval(globalPresenceInterval);
  globalPresenceInterval = setInterval(pingPresence, 15000);
  
  allRef.on('value', (snap) => {
    const val = snap.val() || {};
    const now = Date.now();
    let count = 0;
    Object.values(val).forEach(v => {
      if (v && v.ts && (now - v.ts) < 45000) count++;
    });
    count = Math.max(1, count);
    const txtEl = document.getElementById('lobby-online-text');
    if (txtEl) txtEl.textContent = `${count} ${t('onlineCount')}`;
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
  card.innerHTML = `
    <div style="color:#38bdf8;font-weight:bold;margin-bottom:3px;">🗺️ ${t(selectedMapType === 'mediterranean' ? 'med' : selectedMapType === 'caucasia' ? 'cau' : selectedMapType === 'world' ? 'wor' : selectedMapType === 'europe' ? 'eur' : selectedMapType === 'arab' ? 'ara' : selectedMapType === 'na' ? 'na' : selectedMapType === 'sa' ? 'sa' : selectedMapType === 'af' ? 'af' : 'ant')}</div>
    <div style="color:#cbd5e1;">👥 ${isOnlineMode ? t('onlineMode') : t('botsMode')}</div>
  `;
}

function cleanupNetworkSession() {
  clearInterval(lobbyTickInterval);
  clearInterval(netPingTimer);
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
  const roomsQuery = netDb.ref(`rooms/${bucketKey}`).orderByChild('status').equalTo('waiting').limitToFirst(5);
  
  let chosenRoomId = null;
  let roomData = null;
  
  try {
    const snap = await roomsQuery.once('value');
    const rooms = snap.val() || {};
    const now = Date.now();
    for (const [rid, rVal] of Object.entries(rooms)) {
      const pCount = rVal.players ? Object.keys(rVal.players).length : 0;
      if (rVal && rVal.status === 'waiting' && pCount < 15 && rVal.startAt && rVal.startAt > now + 2000) {
        chosenRoomId = rid;
        roomData = rVal;
        break;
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
    await netDb.ref(`rooms/${bucketKey}/${chosenRoomId}`).set(roomData);
  }
  
  currentRoomId = chosenRoomId;
  roomRef = netDb.ref(`rooms/${bucketKey}/${chosenRoomId}`);
  
  const myPlayerRef = roomRef.child(`players/${MY_DEVICE_ID}`);
  await myPlayerRef.set({
    uid: MY_DEVICE_ID,
    name: playerName,
    color: playerColor,
    flag: playerFlag,
    spawn: spawnPoint || findRandomLand(20),
    joinedAt: firebase.database.ServerValue.TIMESTAMP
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
    if (!val || !val.players) return;
    
    const sortedUids = Object.keys(val.players).sort();
    activeLobbyPlayers = sortedUids.map(u => val.players[u]).filter(Boolean);
    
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
    if (!matchStartedFlag && remMs <= 0) {
      launchDeterministicOnlineMatch(val);
    }
  });
  
  lobbyTickInterval = setInterval(() => {
    if (!roomData || matchStartedFlag) return;
    const remMs = Math.max(0, roomData.startAt - Date.now());
    const remSec = Math.ceil(remMs / 1000);
    if (txtSpawn) txtSpawn.textContent = `${t('waitMsg')} (${remSec}s) — ${activeLobbyPlayers.length}/15`;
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
  
  const remotes = orderedPlayers.filter(p => p && p.uid !== MY_DEVICE_ID);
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