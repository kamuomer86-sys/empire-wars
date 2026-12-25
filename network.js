// === network.js: نظام الأونلاين الموحد، مزامنة الخرائط، والـ Lockstep ===
let netDb = null, netActive = false, currentRoomId = null, roomRef = null;
let myFactionId = 1, uidToFactionId = new Map(), matchStartAt = 0, currentTick = 0;
const LOCKSTEP_TICK_MS = 50;
let cmdQueue = new Map(), processedCmdKeys = new Set(), lobbyTickInterval = null;
let matchStartedFlag = false, activeLobbyPlayers = [], globalPresenceInterval = null;
let lastPresenceCount = 1, _seededState = 123456, serverTimeOffset = 0;

function setMatchSeed(seed) {
  _seededState = (Number(seed) || 123456) >>> 0;
}

function matchRandom() {
  if (!netActive) return Math.random();
  _seededState = (_seededState * 1664525 + 1013904223) >>> 0;
  return _seededState / 4294967296;
}

function generateDeterministicMap(seed) {
  setMatchSeed(seed);
  const origRand = Math.random;
  Math.random = matchRandom;
  try {
    generateMap();
  } finally {
    Math.random = origRand;
  }
}

function syncMySpawnToRoom(pt) {
  if (!netActive || !roomRef || !pt) return;
  roomRef.child(`players/${MY_DEVICE_ID}/spawn`).set({ x: pt.x, y: pt.y }).catch(() => {});
}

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
  const el = document.getElementById('lobby-online-text');
  if (el) {
    const label = (typeof t === 'function' && t('globalOnline') !== 'globalOnline')
      ? t('globalOnline')
      : 'Players Online';
    el.textContent = `${lastPresenceCount} ${label}`;
  }
}

function startGlobalOnlineCounter() {
  if (!initFirebaseCore()) return;
  const sessionKey = sessionStorage.getItem('ew_sess') || Math.random().toString(36).slice(2, 7);
sessionStorage.setItem('ew_sess', sessionKey);
const myPresRef = netDb.ref(`global_presence/${MY_DEVICE_ID}_${sessionKey}`);

  netDb.ref('.info/serverTimeOffset').on('value', snap => {
    serverTimeOffset = snap.val() || 0;
  });

  const heartbeat = () => {
    const payload = {
      uid: MY_DEVICE_ID,
      name: playerName || 'user',
      ts: getServerNow()
    };
    myPresRef.set(payload).catch(() => {});
  };

  heartbeat();
  myPresRef.onDisconnect().remove().catch(() => {});
  clearInterval(globalPresenceInterval);
  globalPresenceInterval = setInterval(heartbeat, 7000);

  netDb.ref('global_presence').on('value', snap => {
    const val = snap.val() || {};
    const now = getServerNow();
    let activeCount = 0;
    Object.entries(val).forEach(([k, v]) => {
      if (v && typeof v.ts === 'number' && Math.abs(now - v.ts) < 35000) {
        activeCount++;
      } else if (v && typeof v.ts === 'number' && (now - v.ts) >= 60000) {
        netDb.ref(`global_presence/${k}`).remove().catch(() => {});
      }
    });
    renderGlobalOnlineCount(Math.max(1, activeCount));
  });
}


function sendNetCmd(type, data = {}) {
  if (!netActive || !roomRef) return;
  roomRef.child('cmds').push({
    uid: MY_DEVICE_ID,
  tick: Math.max(currentTick + 12, Math.floor((getServerNow() - matchStartAt) / LOCKSTEP_TICK_MS) + 10),
    type,
    ...data
  }).catch(() => {});
}

function updateMapIntelCard() {
  const card = document.getElementById('map-intel-card');
  if (!card) return;
  card.classList.remove('hidden');
  const mapKey = selectedMapType === 'mediterranean' ? 'med'
    : selectedMapType === 'caucasia' ? 'cau'
    : selectedMapType === 'world' ? 'wor'
    : selectedMapType === 'europe' ? 'eur'
    : selectedMapType === 'arab' ? 'ara'
    : selectedMapType === 'na' ? 'na'
    : selectedMapType === 'sa' ? 'sa'
    : selectedMapType === 'af' ? 'af'
    : 'ant';
  card.innerHTML = `<div style="color:#38bdf8;font-weight:bold;margin-bottom:3px;">🗺️ ${t(mapKey)}</div><div>${isOnlineMode ? t('onlineMode') : t('botsMode')}</div>`;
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

function getServerNow() {
  return Date.now() + serverTimeOffset;
}

async function waitForValidLandSpawn() {
  for (let i = 0; i < 20; i++) {
    const pt = findRandomLand(20);
    if (pt) return pt;
    await new Promise(r => setTimeout(r, 120));
  }
  return { x: Math.floor(MAP_W / 2), y: Math.floor(MAP_H / 2) };
}

async function startMatchFlow() {
  if (!isOnlineMode) {
    if (!spawnPoint) spawnPoint = await waitForValidLandSpawn();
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

  try {
    const offsetSnap = await netDb.ref('.info/serverTimeOffset').once('value');
    serverTimeOffset = offsetSnap.val() || 0;
  } catch (e) {}

  const progWrap = document.getElementById('wait-progress-wrap');
  const progBar = document.getElementById('wait-progress-bar');
  const pillsEl = document.getElementById('wait-players-pills');
  const spawnTxt = document.getElementById('txt-spawn');
  if (progWrap) progWrap.style.display = 'block';

  const lobbyKey = `${gameMode}_lobby`;
  const lobbyRef = netDb.ref(`rooms/${lobbyKey}`);
  let chosenRoomId = null;
  let roomData = null;

  try {
    const snap = await lobbyRef.once('value');
    const rooms = snap.val() || {};
    const nowSrv = getServerNow();

    for (const [rId, rVal] of Object.entries(rooms)) {
      if (!rVal) continue;
      const pCount = rVal.players ? Object.keys(rVal.players).length : 0;
      if (rVal.status === 'waiting' && pCount > 0 && pCount < 15 && rVal.startAt && rVal.startAt > nowSrv + 2500) {
        chosenRoomId = rId;
        roomData = rVal;
        break;
      } else if (rVal.startAt && (nowSrv - rVal.startAt) > 90000) {
        lobbyRef.child(rId).remove().catch(() => {});
      }
    }
  } catch (e) {}

  if (!chosenRoomId) {
    chosenRoomId = `R_${getServerNow()}_${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const newSeed = Math.floor(Math.random() * 999999) + 1;
    const resolvedMap = (selectedMapType === 'random') ? 'world' : selectedMapType;
    roomData = {
      status: 'waiting',
      seed: newSeed,
      startAt: getServerNow() + (ONLINE_CONFIG.waitSeconds * 1000),
      mode: gameMode,
      map: resolvedMap
    };
    await lobbyRef.child(chosenRoomId).set(roomData);
  }

  if (roomData.map && roomData.map !== selectedMapType) {
    selectedMapType = roomData.map;
  }
  generateDeterministicMap(roomData.seed || 123456);
  generatePreviewDots();
  centerCamera();
  updateMapIntelCard();

  currentRoomId = chosenRoomId;
  roomRef = lobbyRef.child(chosenRoomId);
  const myPlayerRef = roomRef.child(`players/${MY_DEVICE_ID}`);

  if (!spawnPoint) {
    spawnPoint = await waitForValidLandSpawn();
  }
  await myPlayerRef.set({
    uid: MY_DEVICE_ID,
    name: playerName,
    color: playerColor,
    flag: playerFlag,
    spawn: spawnPoint,
    joinedAt: getServerNow()
  });
  myPlayerRef.onDisconnect().remove().catch(() => {});

  roomRef.child('cmds').on('child_added', snap => {
    const key = snap.key;
    if (!key || processedCmdKeys.has(key)) return;
    processedCmdKeys.add(key);
    const cmd = snap.val();
    if (!cmd || typeof cmd.tick !== 'number') return;
    if (!cmdQueue.has(cmd.tick)) cmdQueue.set(cmd.tick, []);
    cmdQueue.get(cmd.tick).push(cmd);
  });

  roomRef.on('value', snap => {
    const val = snap.val();
    if (!val || !val.players || !val.players[MY_DEVICE_ID]) return;
    roomData = val;

    const sortedUids = Object.keys(val.players).sort();
    activeLobbyPlayers = sortedUids.map(u => val.players[u]).filter(Boolean);

    if (pillsEl) {
      pillsEl.innerHTML = activeLobbyPlayers.map(p => {
        const fUrl = (p.flag && typeof getFlagDataUrl === 'function') ? getFlagDataUrl(p.flag) : '';
        const fImg = fUrl ? `<img src="${fUrl}" style="width:14px;height:10px;border-radius:1px;">` : '';
        return `<span class="wait-pill" style="border-color:${p.color || '#22c55e'};">${fImg} ${p.name || 'Player'}</span>`;
      }).join('');
    }

    if (!matchStartedFlag && sortedUids.length >= 15) {
      roomRef.update({ status: 'playing', startAt: getServerNow() + 800 }).catch(() => {});
    }

    const remMs = (val.startAt || getServerNow()) - getServerNow();
    if (!matchStartedFlag && (val.status === 'playing' || remMs <= 0)) {
      launchDeterministicOnlineMatch(val);
    }
  });

  lobbyTickInterval = setInterval(() => {
    if (!roomData || matchStartedFlag) return;
    const remMs = Math.max(0, roomData.startAt - getServerNow());
    const remSec = Math.ceil(remMs / 1000);
    if (spawnTxt) {
      spawnTxt.textContent = `${t('waitTitle')}: ${remSec}s (${activeLobbyPlayers.length}/15)`;
    }
    if (progBar) {
      const pct = Math.max(0, Math.min(100, (remMs / (ONLINE_CONFIG.waitSeconds * 1000)) * 100));
      progBar.style.width = pct + '%';
    }
    if (remMs <= 0) {
      roomRef.once('value').then(snap => {
        const val = snap.val();
        if (val && val.players && val.players[MY_DEVICE_ID] && !matchStartedFlag) {
          launchDeterministicOnlineMatch(val);
        }
      }).catch(() => {});
    }
  }, 250);
}

function launchDeterministicOnlineMatch(roomVal) {
  if (matchStartedFlag) return;
  matchStartedFlag = true;
  clearInterval(lobbyTickInterval);

  if (roomVal.map && roomVal.map !== selectedMapType) {
    selectedMapType = roomVal.map;
    generateDeterministicMap(roomVal.seed || 123456);
  } else {
    setMatchSeed(roomVal.seed || 123456);
  }

  if (roomRef && roomVal.status !== 'playing') {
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
  matchStartAt = (roomVal.startAt || getServerNow()) + 650;
  currentTick = 0;

  if (playersObj[MY_DEVICE_ID]?.spawn) {
    spawnPoint = playersObj[MY_DEVICE_ID].spawn;
  }

  difficulty = 'medium';
  const hostP = orderedPlayers[0];
  if (hostP) {
    const origName = playerName, origCol = playerColor, origFlag = playerFlag, origSpawn = spawnPoint;
    playerName = hostP.name || 'Player';
    playerColor = hostP.color || '#2ecc71';
    playerFlag = hostP.flag || '';
    spawnPoint = hostP.spawn || spawnPoint;

    initBattle(orderedPlayers.slice(1));

    playerName = origName;
    playerColor = origCol;
    playerFlag = origFlag;
    spawnPoint = origSpawn;
  } else {
    initBattle([]);
  }

  beginActualMatch([]);
}

startGlobalOnlineCounter();
