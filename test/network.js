// === network.js: نظام الأونلاين الموحد، مزامنة الخرائط، والـ Lockstep ===
let netDb = null, netActive = false, currentRoomId = null, roomRef = null;
let myFactionId = 1, uidToFactionId = new Map(), matchStartAt = 0, currentTick = 0;
const LOCKSTEP_TICK_MS = 50;
let cmdQueue = new Map(), processedCmdKeys = new Set(), lobbyTickInterval = null;
let matchStartedFlag = false, activeLobbyPlayers = [], globalPresenceInterval = null;
let lastPresenceCount = 1, _seededState = 123456, serverTimeOffset = 0;

let syncRef = null, cmdLog = new Map(), ewApplied = new Set();
let ewHashes = new Map(), ewHostHash = null, ewReqAt = 0, ewReqCount = 0, ewWanted = new Set(), ewSentAt = 0;
let ewCheckpoints = [], ewRollTo = Infinity, ewReplayUntil = 0, ewBad = 0, ewShownReq = new Set();
let ewPlan = null, ewRoomPrivate = false, ewRoomOwner = '';
const EW_HOLD_MS = 3600000; // غرفة الأصدقاء لا تبدأ إلا يدوياً، وتبقى مفتوحة للانضمام ساعة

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
  const presId = `${MY_DEVICE_ID}_${sessionKey}`;
  const presRoot = netDb.ref('rooms/presence');
  const myPresRef = presRoot.child(presId);

  let offset = 0, entries = {};

  // لا يُحسب إلا من أرسل نبضة خلال آخر 90 ثانية
  const refreshCount = () => {
    const now = Date.now() + offset;
    const alive = Object.values(entries).filter(v => v && now - (v.ts || 0) < 90000);
    renderGlobalOnlineCount(alive.length);
  };

  const heartbeat = () => {
    myPresRef.set({
      uid: presId,
      name: playerName || 'user',
      ts: firebase.database.ServerValue.TIMESTAMP
    }).catch(() => {});
  };

  const poll = async () => {
    if (document.hidden || (typeof gameState !== 'undefined' && gameState !== 'MENU')) return;
    try { entries = (await presRoot.once('value')).val() || {}; } catch (e) { return; }
    // حذف السجلات المهجورة منذ أكثر من 10 دقائق
    const now = Date.now() + offset;
    Object.entries(entries).forEach(([key, v]) => {
      if (key !== presId && v && v.ts && now - v.ts > 600000) presRoot.child(key).remove().catch(() => {});
    });
    refreshCount();
  };

  netDb.ref('.info/serverTimeOffset').on('value', s => { offset = s.val() || 0; });

  // يعاد تسجيل الحذف التلقائي بعد كل إعادة اتصال
  netDb.ref('.info/connected').on('value', s => {
    if (s.val() !== true) return;
    myPresRef.onDisconnect().remove().catch(() => {});
    heartbeat();
    setTimeout(poll, 1500);
  });
  clearInterval(globalPresenceInterval);
  globalPresenceInterval = setInterval(heartbeat, 30000);
  setInterval(poll, 300000);
}


// ضغط مزامنة الخريطة لتقليل استهلاك البيانات
async function ewPack(obj) {
  if (typeof CompressionStream === 'undefined') return null;
  const stream = new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
  return btoa(bin);
}

async function ewUnpack(v) {
  if (!v || !v.z) return v;
  if (typeof DecompressionStream === 'undefined') return null;
  const bytes = Uint8Array.from(atob(v.z), c => c.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
}


function sendNetCmd(type, data = {}) {
  if (!netActive || !syncRef) return;
  syncRef.child('cmds').push({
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
  if (syncRef) {
    syncRef.child('cmds').off();
    syncRef.child('h').off();
    syncRef.child('req').off();
    syncRef.child(`full/${MY_DEVICE_ID}`).off();
    if (activeLobbyPlayers.length <= 1) syncRef.remove().catch(() => {});
    syncRef = null;
  }
  ewResetSync();
  netActive = false;
  currentRoomId = null;
  matchStartedFlag = false;
  activeLobbyPlayers = [];
  cmdQueue.clear();
  processedCmdKeys.clear();
  uidToFactionId.clear();
  currentTick = 0;
  difficulty = localStorage.getItem('ew_pref_diff') || 'easy';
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

function getRoomCap() {
  return gameMode === '1v1' ? 2 : 15;
}

// المضيف هو أول لاعب ما زال موجوداً في الغرفة
function isSyncHost() {
  return activeLobbyPlayers[0]?.uid === MY_DEVICE_ID;
}

async function startMatchFlow() {
  if (!isOnlineMode) {
    if (!spawnPoint) spawnPoint = await waitForValidLandSpawn();
    cleanupNetworkSession();
    beginActualMatch([]);
    return;
  }
  if (!initFirebaseCore()) {
    netActive = false;
    generateMap();
    if (!spawnPoint) spawnPoint = await waitForValidLandSpawn();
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

  const lobbyKey = `${gameMode}_lobby2`;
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
      if (!rVal.private && rVal.status === 'waiting' && pCount > 0 && pCount < getRoomCap() && rVal.startAt && rVal.startAt > nowSrv + 2500) {
        chosenRoomId = rId;
        roomData = rVal;
        break;
      } else if (rVal.startAt && (nowSrv - rVal.startAt) > 90000) {
        lobbyRef.child(rId).remove().catch(() => {});
      }
    }
  } catch (e) {}

  // دعوة صديق / دخول فوري / إعادة اللعب مع نفس المجموعة
  const plan = ewPlan; ewPlan = null;
  ewRoomPrivate = false;
  if (plan) {
    chosenRoomId = null; roomData = null;
    let v = null;
    if (plan.roomId) {
      try { v = (await lobbyRef.child(plan.roomId).once('value')).val(); } catch (e) {}
    }
    const open = v && v.status === 'waiting' && v.startAt > getServerNow() + 1000 &&
      Object.keys(v.players || {}).length < getRoomCap();
    if (open) {
      chosenRoomId = plan.roomId; roomData = v;
    } else {
      if (plan.type === 'join' && typeof window.ewToast === 'function') window.ewToast();
      chosenRoomId = (plan.type !== 'join' && !v) ? plan.roomId
        : `R_${getServerNow()}_${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      // البذرة مشتقة من اسم الغرفة حتى تتطابق الخريطة عند الجميع
      const seed = [...chosenRoomId].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 999983, 7) + 1;
      roomData = { status: 'waiting', seed, startAt: getServerNow() + EW_HOLD_MS, mode: gameMode,
        map: selectedMapType === 'random' ? 'world' : selectedMapType, private: true,
        owner: MY_DEVICE_ID };
      await lobbyRef.child(chosenRoomId).update(roomData);
    }
    ewRoomPrivate = !!roomData.private;
  }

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
    await netDb.ref(`rooms/${gameMode}_sync2/${chosenRoomId}`).remove().catch(() => {});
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
  syncRef = netDb.ref(`rooms/${gameMode}_sync2/${chosenRoomId}`);
  ewListenSync();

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

  roomRef.on('value', snap => {
    const val = snap.val();
    if (!val || !val.players || !val.players[MY_DEVICE_ID]) return;
    roomData = val;
    ewRoomPrivate = !!val.private;
    ewRoomOwner = val.owner || '';

    const sortedUids = Object.keys(val.players).sort();
    activeLobbyPlayers = sortedUids.map(u => val.players[u]).filter(Boolean);

    if (pillsEl) {
      pillsEl.innerHTML = activeLobbyPlayers.map(p => {
        const fUrl = (p.flag && typeof getFlagDataUrl === 'function') ? getFlagDataUrl(p.flag) : '';
        const fImg = fUrl ? `<img src="${fUrl}" style="width:14px;height:10px;border-radius:1px;">` : '';
        return `<span class="wait-pill" style="border-color:${/^#[0-9a-f]{6}$/i.test(p.color) ? p.color : '#22c55e'};">${fImg} ${escapeHtml(p.name || 'Player')}</span>`;
      }).join('');
    }

    if (!matchStartedFlag && !val.private && sortedUids.length >= getRoomCap()) {
      roomRef.update({ status: 'playing', startAt: getServerNow() + 800 }).catch(() => {});
    }

    const remMs = (val.startAt || getServerNow()) - getServerNow();
    if (!matchStartedFlag && (val.status === 'playing' || (!val.private && remMs <= 0))) {
      launchDeterministicOnlineMatch(val);
    }
  });

  lobbyTickInterval = setInterval(() => {
    if (!roomData || matchStartedFlag) return;
    const remMs = Math.max(0, roomData.startAt - getServerNow());
    const remSec = Math.ceil(remMs / 1000);
    if (spawnTxt && roomData.private) {
      spawnTxt.textContent = `${window.ewWaitText ? window.ewWaitText() : ''} (${activeLobbyPlayers.length}/${getRoomCap()})`;
    } else if (spawnTxt) {
      spawnTxt.textContent = `${t('waitTitle')}: ${remSec}s (${activeLobbyPlayers.length}/${getRoomCap()})`;
    }
    if (progWrap) progWrap.style.display = roomData.private ? 'none' : 'block';
    if (progBar) {
      const pct = Math.max(0, Math.min(100, (remMs / ((roomData.private ? EW_HOLD_MS / 1000 : ONLINE_CONFIG.waitSeconds) * 1000)) * 100));
      progBar.style.width = pct + '%';
    }
    if (remMs <= 0 && !roomData.private) {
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

// === ترميز الخريطة (RLE) ===
function encodeOwnerGridRLE() {
  let out = [], cur = ownerGrid[0], cnt = 1;
  for (let i = 1; i < ownerGrid.length; i++) {
    const v = ownerGrid[i];
    if (v === cur) cnt++;
    else { out.push(cur + ':' + cnt); cur = v; cnt = 1; }
  }
  out.push(cur + ':' + cnt);
  return out.join(',');
}

// === المزامنة الموفّرة: بصمة صغيرة كل 3 ثوانٍ، والحالة الكاملة فقط عند ظهور اختلاف ===
const EW_HASH_EVERY = 60; // بالنبضات (3 ثوانٍ)
const EW_SETTLE = 40;     // المضيف يرسل بصمة عمرها ثانيتان حتى تكون الأوامر المتأخرة قد وصلت
const EW_CP_EVERY = 15;   // نقطة حفظ محلية كل ثلاثة أرباع الثانية

function ewResetSync() {
  cmdLog.clear(); ewApplied.clear(); ewHashes.clear(); ewWanted.clear();
  ewHostHash = null; ewReqAt = 0; ewReqCount = 0; ewSentAt = 0;
  ewCheckpoints = []; ewRollTo = Infinity; ewReplayUntil = 0; ewBad = 0; ewShownReq.clear();
}

function ewQueueCmd(cmd) {
  if (!cmdQueue.has(cmd.tick)) cmdQueue.set(cmd.tick, []);
  const list = cmdQueue.get(cmd.tick);
  list.push(cmd);
  list.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0)); // ترتيب واحد عند الجميع
}

// الأوامر المستحقة مرتبة زمنياً
function ewDueCmds() {
  const due = [...cmdQueue.keys()].filter(k => k <= currentTick).sort((a, b) => a - b);
  return due.map(k => [k, cmdQueue.get(k)]);
}

function ewStateHash() {
  let s = `${_seededState};${ships.length};`;
  for (const f of factions) s += `${f.id},${f.troops},${f.attackTroops.toFixed(2)},${f.targetId},${f.tiles},${f.sumX},${f.sumY};`;
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function ewListenSync() {
  const ref = syncRef;
  ref.child('cmds').on('child_added', snap => {
    const key = snap.key;
    if (!key || processedCmdKeys.has(key)) return;
    processedCmdKeys.add(key);
    const cmd = snap.val();
    if (!cmd || typeof cmd.tick !== 'number') return;
    cmd.key = key;
    cmdLog.set(key, cmd);
    ewQueueCmd(cmd);
    // وصل الأمر بعد موعده: نرجع محلياً ونعيد الحساب بلا أي تنزيل
    if (cmd.tick < currentTick) ewRollTo = Math.min(ewRollTo, cmd.tick);
  });
  ref.child('h').on('value', s => {
    const v = s.val();
    if (!v || isSyncHost()) return;
    ewHostHash = v;
    ewCompare();
  });
  ref.child('req').on('child_added', s => { if (s.key !== MY_DEVICE_ID) ewWanted.add(s.key); });
  ref.child(`full/${MY_DEVICE_ID}`).on('value', s => {
    const v = s.val();
    if (!v || isSyncHost()) return;
    const room = currentRoomId;
    ref.child(`full/${MY_DEVICE_ID}`).remove().catch(() => {});
    ewUnpack(v).then(data => {
      if (data && data.j) data = JSON.parse(data.j);
      if (data && room === currentRoomId && gameState === 'PLAYING') ewLoadState(data);
    }).catch(() => {});
  });
}

function ewCompare() {
  if (!ewHostHash || isSyncHost() || gameState !== 'PLAYING') return;
  const mine = ewHashes.get(ewHostHash.t);
  if (mine === undefined) return;
  const same = mine === ewHostHash.v;
  ewHostHash = null;
  if (same) { ewBad = 0; return; }
  if (++ewBad < 2) return;
  // حد أدنى بين الطلبات حتى لا يرتفع الاستهلاك لو تكرر الاختلاف
  if (Date.now() - ewReqAt < (ewReqCount > 6 ? 60000 : ewReqCount > 3 ? 20000 : 6000)) return;
  ewReqAt = Date.now(); ewReqCount++;
  const req = syncRef.child(`req/${MY_DEVICE_ID}`);
  req.set(ewReqAt).catch(() => {});
}

// ---- نقاط الحفظ المحلية ----
function ewCapture() {
  return {
    t: currentTick, rng: _seededState, gr: growthTickTimer, sc: shipCooldown,
    ap: new Set(ewApplied), g: ownerGrid.slice(), s: ships.map(s => ({ ...s })), e: emotes.slice(),
    f: factions.map(f => {
      const fr = f.frontier.slice(), on = new Uint8Array(fr.length);
      for (let k = 0; k < fr.length; k++) on[k] = f.inFrontier[fr[k]];
      return {
        id: f.id, tr: f.troops, lg: f.lastGain, n: f.tiles, atk: f.attackTroops, tid: f.targetId,
        la: f.lastAttackerId, at: f.attackedAt, al: [...f.allies], cx: f.centerX, cy: f.centerY,
        sx: f.sumX, sy: f.sumY, ai: f.aiTimer, aa: f.aiActive, ae: f.aiEndTime, fr, on
      };
    })
  };
}

function ewRestore(c) {
  ownerGrid.set(c.g);
  for (const s of c.f) {
    const f = factionMap.get(s.id);
    if (!f) continue;
    for (const i of f.frontier) f.inFrontier[i] = 0;
    Object.assign(f, {
      troops: s.tr, lastGain: s.lg, tiles: s.n, attackTroops: s.atk, targetId: s.tid,
      lastAttackerId: s.la, attackedAt: s.at, allies: new Set(s.al), centerX: s.cx, centerY: s.cy,
      sumX: s.sx, sumY: s.sy, aiTimer: s.ai, aiActive: s.aa, aiEndTime: s.ae, frontier: s.fr.slice()
    });
    for (let k = 0; k < s.fr.length; k++) if (s.on[k]) f.inFrontier[s.fr[k]] = 1;
  }
  ships = c.s.map(s => ({ ...s }));
  emotes = c.e.slice();
  _seededState = c.rng; growthTickTimer = c.gr; shipCooldown = c.sc;
  currentTick = c.t;
  // إعادة جدولة الأوامر التي لم تكن مطبقة عند هذه النقطة
  ewApplied = new Set(c.ap);
  cmdQueue.clear();
  for (const [key, cmd] of cmdLog) if (!ewApplied.has(key)) ewQueueCmd(cmd);
  dirtyMinX = 0; dirtyMinY = 0; dirtyMaxX = MAP_W - 1; dirtyMaxY = MAP_H - 1; hasDirtyTiles = true;
}

// تُستدعى من game.js قبل تشغيل النبضات في كل إطار
function ewBeforeTicks() {
  if (!syncRef) return;
  if (currentTick === 0 && !ewCheckpoints.length) ewCheckpoints.push(ewCapture());
  if (ewRollTo === Infinity) return;
  const target = ewRollTo;
  ewRollTo = Infinity;
  let i = ewCheckpoints.length - 1;
  while (i >= 0 && ewCheckpoints[i].t > target) i--;
  if (i < 0) return; // أقدم من نافذة الحفظ: تتكفل به البصمة
  const now = currentTick;
  ewCheckpoints.length = i + 1;
  ewReplayUntil = now;
  ewRestore(ewCheckpoints[i]);
}

// تُستدعى من game.js بعد كل نبضة
function ewAfterTick() {
  if (!netActive || !syncRef || activeLobbyPlayers.length < 2) return;
  if (currentTick % EW_CP_EVERY === 0) {
    ewCheckpoints.push(ewCapture());
    if (ewCheckpoints.length > 8) ewCheckpoints.shift();
  }
  if (isSyncHost() && ewWanted.size && currentTick >= ewReplayUntil && currentTick % 10 === 0) ewSendState();
  if (currentTick % EW_HASH_EVERY === 0) {
    ewHashes.set(currentTick, ewStateHash());
    ewHashes.delete(currentTick - EW_HASH_EVERY * 40);
    if (!isSyncHost()) ewCompare();
  }
  if (isSyncHost() && currentTick % EW_HASH_EVERY === EW_SETTLE) {
    const t = currentTick - EW_SETTLE, v = ewHashes.get(t);
    if (v === undefined || Date.now() - ewSentAt < 2000) return;
    ewSentAt = Date.now();
    syncRef.child('h').set({ t, v }).catch(() => {});
  }
}

// الحدود تُرسل كفروق بين المواقع المتتالية فيصغر حجمها كثيراً بعد الضغط
function ewSendState() {
  const ref = syncRef, uids = [...ewWanted];
  ewWanted.clear();
  const c = ewCapture();
  c.g = encodeOwnerGridRLE();
  c.ap = [...c.ap];
  delete c.e;
  for (const f of c.f) {
    f.fr = f.fr.map((v, k) => (v - (k ? f.fr[k - 1] : 0)).toString(36)).join(',');
    f.on = f.on.join('');
  }
  const text = { j: JSON.stringify(c) };
  ewPack(c).catch(() => null).then(z => {
    for (const uid of uids) {
      ref.child(`full/${uid}`).set(z ? { z } : text).catch(() => {});
      ref.child(`req/${uid}`).remove().catch(() => {});
    }
  });
}

function ewLoadState(d) {
  const grid = new ownerGrid.constructor(ownerGrid.length);
  let idx = 0;
  for (const p of d.g.split(',')) {
    const sep = p.indexOf(':');
    if (sep < 0) continue;
    const owner = Number(p.slice(0, sep)), end = Math.min(grid.length, idx + Number(p.slice(sep + 1)));
    grid.fill(owner, idx, end);
    idx = end;
  }
  d.g = grid;
  for (const f of d.f) {
    let last = 0;
    f.fr = f.fr ? f.fr.split(',').map(v => (last += parseInt(v, 36))) : [];
    f.on = [...f.on].map(Number);
  }
  d.e = emotes;
  ewRestore(d);
  ewHashes.clear(); ewHostHash = null; ewBad = 0;
  ewRollTo = Infinity; ewReplayUntil = 0;
  ewCheckpoints = [ewCapture()];
  if (typeof updateMapVisuals === 'function') updateMapVisuals();
  if (typeof updateUI === 'function') updateUI();
}

startGlobalOnlineCounter();
