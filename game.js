// === game.js: محرك القتال الموحد، التسريع، ونظام التحالف اليدوي ===
const canvas = document.getElementById('gameCanvas'), ctx = canvas.getContext('2d');
let cam = { x: 0, y: 0, zoom: 1, minZoom: 0.25, maxZoom: 12 }, gameState = 'MENU', spawnPoint = null;
let factions = [], factionMap = new Map(), ships = [], emotes = [], previewBotDots = [], growthTickTimer = 0;
let autoActive = false, autoEndTime = 0, shipCooldown = 0;

const DIFFICULTY_CFG = {
  easy:    { botGrowthMult: 0.55, aiIntervalMin: 2200, aiIntervalRand: 1500, sendPctMin: 10, sendPctMax: 14, shipChance: 0.25, aggression: 0.35, defendChance: 0.40, targetPlayerBonus: 0 },
  medium:  { botGrowthMult: 0.80, aiIntervalMin: 1600, aiIntervalRand: 1200, sendPctMin: 12, sendPctMax: 16, shipChance: 0.45, aggression: 0.55, defendChance: 0.60, targetPlayerBonus: 100 },
  hard:    { botGrowthMult: 1.00, aiIntervalMin: 1100, aiIntervalRand: 900,  sendPctMin: 14, sendPctMax: 18, shipChance: 0.65, aggression: 0.72, defendChance: 0.78, targetPlayerBonus: 300 },
  vhard:   { botGrowthMult: 1.18, aiIntervalMin: 850,  aiIntervalRand: 700,  sendPctMin: 16, sendPctMax: 21, shipChance: 0.80, aggression: 0.85, defendChance: 0.88, targetPlayerBonus: 550 },
  extreme: { botGrowthMult: 1.35, aiIntervalMin: 650,  aiIntervalRand: 500,  sendPctMin: 18, sendPctMax: 24, shipChance: 0.92, aggression: 0.95, defendChance: 0.96, targetPlayerBonus: 850 }
};

const TEAM_PALETTES = {
  br10: ['#2ecc71', '#27ae60', '#e74c3c', '#c0392b', '#3498db', '#2980b9', '#f1c40f', '#f39c12', '#9b59b6', '#8e44ad', '#1abc9c', '#16a085', '#e67e22', '#d35400', '#e84393', '#fd79a8', '#00cec9', '#0984e3', '#6c5ce7', '#fdcb6e'],
  teams2: ['#2ecc71', '#e74c3c'], teams3: ['#2ecc71', '#e74c3c', '#3498db'], teams4: ['#2ecc71', '#e74c3c', '#3498db', '#f1c40f'],
  whiteShades: ['#ffffff', '#f5f6fa', '#dcdde1', '#ecf0f1', '#dfe4ea'],
  blackShades: ['#1e272e', '#2f3640', '#192a56', '#2c3e50', '#111111']
};
const BOT_NAMES = ['Emre', 'Mehmet', 'Burak', 'Kerem', 'Deniz', 'Mert', 'Omar', 'Tariq', 'Zaid', 'Kareem', 'Sami', 'Youssef',   'Olivia', 'Emma', 'Charlotte', 'Amelia', 'Sophia', 'Isabella', 'Ava', 'Mia', 'Evelyn', 'Luna',
  'Harper', 'Camila', 'Sofia', 'Scarlett', 'Elizabeth', 'Eleanor', 'Emily', 'Chloe', 'Mila', 'Violet',
  'Penelope', 'Gianna', 'Aria', 'Abigail', 'Ella', 'Avery', 'Hazel', 'Nora', 'Layla', 'Lily',
  'Aurora', 'Nova', 'Ellie', 'Madison', 'Grace', 'Isla', 'Willow', 'Zoe', 'Riley', 'Stella',
  'Natalie', 'Zoey', 'Leah', 'Savannah', 'Audrey', 'Brooklyn', 'Bella', 'Claire', 'Skylar', 'Lucy',
  'Paisley', 'Everly', 'Anna', 'Caroline', 'Genesis', 'Aaliyah', 'Kennedy', 'Maya', 'Naomi', 'Elena',
  'Liam', 'Noah', 'Oliver', 'James', 'Elijah', 'William', 'Henry', 'Lucas', 'Benjamin', 'Theodore',
  'Jack', 'Levi', 'Alexander', 'Jackson', 'Mateo', 'Daniel', 'Michael', 'Mason', 'Sebastian', 'Ethan',
  'Logan', 'Owen', 'Samuel', 'Jacob', 'Asher', 'Aiden', 'John', 'Joseph', 'Wyatt', 'David',
  'Leo', 'Luke', 'Julian', 'Hudson', 'Grayson', 'Matthew', 'Ezra', 'Gabriel', 'Carter', 'Isaac'
];

function hexToRgb(hex) {
  const num = parseInt((hex || '#2ecc71').replace('#', ''), 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; centerCamera(); }
window.addEventListener('resize', resizeCanvas);

function centerCamera() {
  const baseFit = Math.min(canvas.width / MAP_W, canvas.height / MAP_H);
  cam.minZoom = baseFit * 0.65; cam.zoom = baseFit * 1.85;
  cam.x = (canvas.width - MAP_W * cam.zoom) / 2; cam.y = (canvas.height - MAP_H * cam.zoom) / 2;
}
function focusCameraOnSpawn(pt) {
  if (!pt) return;
  cam.zoom = Math.min(cam.maxZoom, Math.max(cam.minZoom, 3.2));
  cam.x = (canvas.width / 2) - (pt.x * cam.zoom); cam.y = (canvas.height / 2) - (pt.y * cam.zoom);
}
function getLocalFaction() { return factionMap.get((typeof netActive !== 'undefined' && netActive) ? myFactionId : 1); }
function addToFrontier(f, idx) { if (f.inFrontier[idx] === 0) { f.inFrontier[idx] = 1; f.frontier.push(idx); } }

function assignTile(f, x, y) {
  const idx = y * MAP_W + x, prevOwner = ownerGrid[idx];
  if (prevOwner === f.id) return;
  if (prevOwner > 0) {
    const enemy = factionMap.get(prevOwner);
    if (enemy && enemy.tiles > 0) {
      enemy.tiles--; enemy.sumX -= x; enemy.sumY -= y; enemy.inFrontier[idx] = 0;
      enemy.lastAttackerId = f.id; enemy.attackedAt = netActive ? (currentTick * LOCKSTEP_TICK_MS) : performance.now();
      if (enemy.tiles > 0) { enemy.centerX = enemy.sumX / enemy.tiles; enemy.centerY = enemy.sumY / enemy.tiles; }
      const dxL = [1, -1, 0, 0], dyL = [0, 0, 1, -1];
      for (let d = 0; d < 4; d++) {
        const ex = x + dxL[d], ey = y + dyL[d];
        if (ex >= 0 && ex < MAP_W && ey >= 0 && ey < MAP_H && ownerGrid[ey * MAP_W + ex] === enemy.id) addToFrontier(enemy, ey * MAP_W + ex);
      }
    }
  }
  ownerGrid[idx] = f.id; f.tiles++; f.sumX += x; f.sumY += y;
  f.centerX = f.sumX / f.tiles; f.centerY = f.sumY / f.tiles;
  addToFrontier(f, idx); markTileDirty(x, y);
}

function createFaction(id, name, color, teamId, x, y, isBot, isMinor, flagCode = '') {
  const f = {
    id, name, color, teamId, rgb: hexToRgb(color), flag: id === 1 && !netActive ? playerFlag : flagCode,
    troops: isMinor ? (120 + Math.floor(matchRandom() * 100)) : 624, lastGain: 0, tiles: 0,
    frontier: [], inFrontier: new Uint8Array(MAP_W * MAP_H), attackTroops: 0, targetId: 0,
    lastAttackerId: 0, attackedAt: 0, allies: new Set(), centerX: x, centerY: y, sumX: 0, sumY: 0,
    isBot, isMinor, aiActive: false, aiEndTime: 0,
    aiTimer: isMinor ? (2200 + matchRandom() * 2500) : (600 + matchRandom() * 1000)
  };
  factions.push(f); factionMap.set(id, f);
  const r = isMinor ? 6 : 9;
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy <= r * r) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H && mapGrid[ny * MAP_W + nx] === LAND && ownerGrid[ny * MAP_W + nx] === 0) assignTile(f, nx, ny);
      }
    }
  }
    if (f.tiles === 0) {
    const fallback = findRandomLand(5);
    if (fallback) {
      f.centerX = fallback.x;
      f.centerY = fallback.y;
      assignTile(f, fallback.x, fallback.y);
    }
  }
  return f;
}

function findRandomLand(minDistFromSpawn) {
  for (let tries = 0; tries < 400; tries++) {
    const rx = 40 + Math.floor(matchRandom() * (MAP_W - 80)), ry = 40 + Math.floor(matchRandom() * (MAP_H - 80));
    if (mapGrid[ry * MAP_W + rx] === LAND && ownerGrid[ry * MAP_W + rx] === 0) {
      if (!spawnPoint || Math.hypot(rx - spawnPoint.x, ry - spawnPoint.y) > minDistFromSpawn) return { x: rx, y: ry };
    }
  }
  return null;
}

function generatePreviewDots() {
  previewBotDots = [];
  for (let i = 0; i < 140; i++) {
    const rx = 25 + Math.floor(Math.random() * (MAP_W - 50)), ry = 25 + Math.floor(Math.random() * (MAP_H - 50));
    if (mapGrid[ry * MAP_W + rx] === LAND) previewBotDots.push({ x: rx, y: ry });
  }
}

function initBattle(remotePlayers = []) {
  factions = []; factionMap.clear(); ships = []; emotes = []; ownerGrid.fill(0);
  shipCooldown = 0; growthTickTimer = 0;
  if (baseBuf32 && liveBuf32) liveBuf32.set(baseBuf32);
  dirtyMinX = 0; dirtyMinY = 0; dirtyMaxX = MAP_W - 1; dirtyMaxY = MAP_H - 1; hasDirtyTiles = true;

  const pal = TEAM_PALETTES[gameMode] || null;
  const savedCol = netActive ? playerColor : (localStorage.getItem('tp_player_color') || playerColor);
  let pCol = gameMode === 'zombie' ? '#ffffff' : savedCol, pTeam = 1;
  if (gameMode.startsWith('teams') && pal) {
    const idx = pal.indexOf(pCol);
    pTeam = idx >= 0 ? (idx + 1) : 1;
  }

  createFaction(1, playerName, pCol, pTeam, spawnPoint.x, spawnPoint.y, false, false, playerFlag);
  let nextId = 2;

  remotePlayers.forEach((rp, idx) => {
    let rCol = rp.color || '#3498db', rTeam = 2 + idx;
    if (gameMode === 'zombie') { rTeam = 1; rCol = TEAM_PALETTES.whiteShades[(idx + 1) % 5]; }
    else if (gameMode.startsWith('teams') && pal) {
      const tIdx = pal.indexOf(rCol);
      rTeam = tIdx >= 0 ? (tIdx + 1) : ((idx + 1) % pal.length) + 1;
      rCol = pal[rTeam - 1];
    }
    const pt = rp.spawn || findRandomLand(50);
    if (pt) createFaction(nextId++, rp.name || 'Player', rCol, rTeam, pt.x, pt.y, false, false, rp.flag || '');
  });

  const humanCount = 1 + remotePlayers.length;
  if (gameMode === '1v1') {
    if (humanCount < 2) {
      const pt = findRandomLand(200);
      if (pt) {
        const bot = createFaction(nextId++, BOT_NAMES[0], '#e74c3c', 2, pt.x, pt.y, true, false);
        const multMap = { easy: 1.25, medium: 1.6, hard: 2.0, vhard: 2.5, extreme: 3.0 };
        bot.troops = Math.round(624 * (multMap[difficulty] || 1.6)); bot.aiTimer = 300;
      }
    }
  } else if (gameMode === 'zombie') {
    for (let i = 0; i < Math.max(0, 8 - humanCount); i++) {
      const pt = findRandomLand(35);
      if (pt) createFaction(nextId++, 'Guard ' + (i + 1), TEAM_PALETTES.whiteShades[i % 5], 1, pt.x, pt.y, true, false);
    }
    for (let i = 0; i < 14; i++) {
      const pt = findRandomLand(75);
      if (pt) createFaction(nextId++, 'Shadow ' + (i + 1), TEAM_PALETTES.blackShades[i % 5], 2, pt.x, pt.y, true, false);
    }
  } else if (gameMode.startsWith('teams') && pal) {
    for (let i = 0; i < Math.max(0, 24 - humanCount); i++) {
      const tIdx = (i + 1) % pal.length, pt = findRandomLand(50);
      if (pt) createFaction(nextId++, BOT_NAMES[i % BOT_NAMES.length], pal[tIdx], tIdx + 1, pt.x, pt.y, true, false);
    }
  } else {
    for (let i = 0; i < Math.max(0, 25 - humanCount); i++) {
      const pt = findRandomLand(55);
      if (pt) createFaction(nextId++, BOT_NAMES[i % BOT_NAMES.length], TEAM_PALETTES.br10[i % 20], nextId, pt.x, pt.y, true, false);
    }
  }

  if (gameMode !== '1v1') {
    for (let i = 0; i < 140; i++) {
      const pt = findRandomLand(20);
      if (pt) createFaction(nextId++, 'Bot', '#7f8c8d', 999 + i, pt.x, pt.y, true, true);
    }
  }

  for (let a of factions) {
    a.allies.clear();
    for (let b of factions) {
      if (a.id !== b.id && !a.isMinor && !b.isMinor && a.teamId === b.teamId) a.allies.add(b.id);
    }
  }
  updateMapVisuals();
}

function beginActualMatch(remotePlayers = []) {
  document.getElementById('spawn-msg')?.classList.add('hidden');
  document.getElementById('map-intel-card')?.classList.add('hidden');
  if (!netActive) initBattle(remotePlayers);
  gameState = 'PLAYING'; autoActive = false;
  showBattleControls(true); focusCameraOnSpawn(spawnPoint); updateUI();
}

function isBorderingTarget(f, targetId) {
  const dxL = [1, -1, 0, 0], dyL = [0, 0, 1, -1];
  for (let i = 0; i < f.frontier.length; i++) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) continue;
    const cx = idx % MAP_W, cy = (idx / MAP_W) | 0;
    for (let d = 0; d < 4; d++) {
      const nx = cx + dxL[d], ny = cy + dyL[d];
      if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H && mapGrid[ny * MAP_W + nx] === LAND && ownerGrid[ny * MAP_W + nx] === targetId) return true;
    }
  }
  return false;
}

function getExactCoastalPixel(targetOwnerId, refX, refY) {
  let bestPt = null, bestDist = Infinity;
  for (let y = 1; y < MAP_H - 1; y += 2) {
    for (let x = 1; x < MAP_W - 1; x += 2) {
      const idx = y * MAP_W + x;
      if (mapGrid[idx] !== LAND || ownerGrid[idx] !== targetOwnerId) continue;
      if (mapGrid[idx - 1] === SEA || mapGrid[idx + 1] === SEA || mapGrid[idx - MAP_W] === SEA || mapGrid[idx + MAP_W] === SEA) {
        const d = Math.hypot(x - refX, y - refY);
        if (d < bestDist) { bestDist = d; bestPt = { x, y }; }
      }
    }
  }
  return bestPt;
}

function getAttackerLaunchCoast(attackerId, targetX, targetY) {
  let bestCoast = null, bestDist = Infinity;
  for (let y = 1; y < MAP_H - 1; y += 2) {
    for (let x = 1; x < MAP_W - 1; x += 2) {
      const idx = y * MAP_W + x;
      if (ownerGrid[idx] !== attackerId) continue;
      if (mapGrid[idx - 1] === SEA || mapGrid[idx + 1] === SEA || mapGrid[idx - MAP_W] === SEA || mapGrid[idx + MAP_W] === SEA) {
        const d = Math.hypot(x - targetX, y - targetY);
        if (d < bestDist) { bestDist = d; bestCoast = { x, y }; }
      }
    }
  }
  return bestCoast;
}

function spawnEmote(x, y, text, ownerId = 0) {
  let targetOwner = ownerId;
  if (!targetOwner) {
    let bestD = Infinity;
    for (let f of factions) {
      if (f.tiles > 0) {
        const d = Math.hypot(f.centerX - x, f.centerY - y);
        if (d < bestD) { bestD = d; targetOwner = f.id; }
      }
    }
  }
  if (targetOwner > 0) emotes = emotes.filter(e => e.ownerId !== targetOwner);
  emotes.push({ x, y, text, ownerId: targetOwner, born: performance.now() });
}

function applyFactionAttack(attacker, tx, ty, pct) {
  if (!attacker || attacker.tiles === 0 || tx < 0 || tx >= MAP_W || ty < 0 || ty >= MAP_H || mapGrid[ty * MAP_W + tx] !== LAND) return;
  const clickedOwner = ownerGrid[ty * MAP_W + tx];
  if (clickedOwner === attacker.id) return;
  const sendAmount = Math.floor(attacker.troops * (pct / 100));
  if (sendAmount < 2) return;

  if (clickedOwner > 0 && attacker.allies.has(clickedOwner)) {
    const allyObj = factionMap.get(clickedOwner);
    if (allyObj && allyObj.teamId !== attacker.teamId) {
      attacker.allies.delete(clickedOwner); allyObj.allies.delete(attacker.id);
      spawnEmote(allyObj.centerX, allyObj.centerY, '💔', allyObj.id);
    } else return;
  }

  if (isBorderingTarget(attacker, clickedOwner)) {
    attacker.troops -= sendAmount;
    if (attacker.targetId === clickedOwner && attacker.attackTroops > 0) attacker.attackTroops += sendAmount;
    else {
      if (attacker.attackTroops > 0) attacker.troops += Math.floor(attacker.attackTroops * 0.85);
      attacker.attackTroops = sendAmount; attacker.targetId = clickedOwner;
    }
    return;
  }

  const targetObj = clickedOwner > 0 ? factionMap.get(clickedOwner) : null;
  if (targetObj && targetObj.teamId === attacker.teamId) return;

  const landingPt = getExactCoastalPixel(clickedOwner, tx, ty);
  if (landingPt) {
    const launchPt = getAttackerLaunchCoast(attacker.id, landingPt.x, landingPt.y);
    if (launchPt) {
      attacker.troops -= sendAmount;
      ships.push({ ownerId: attacker.id, color: attacker.color, troops: sendAmount, x: launchPt.x, y: launchPt.y, tx: landingPt.x, ty: landingPt.y });
      return;
    }
  }
  if (attacker === getLocalFaction()) spawnEmote(tx, ty, '🚫', attacker.id);
}

let _audioCtx = null;
function triggerAttackHaptic(troopCount = 0) {
  const ms = troopCount > 2000 ? 45 : troopCount > 500 ? 30 : 18;
  try {
    if (window.Android && typeof window.Android.vibrate === 'function') window.Android.vibrate(ms);
    else if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(ms);
  } catch (e) {}
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      if (!_audioCtx) _audioCtx = new AC();
      if (_audioCtx.state === 'suspended') _audioCtx.resume();
      const osc = _audioCtx.createOscillator(), gain = _audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(troopCount > 1000 ? 95 : 130, _audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, _audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, _audioCtx.currentTime + 0.045);
      osc.connect(gain); gain.connect(_audioCtx.destination);
      osc.start(); osc.stop(_audioCtx.currentTime + 0.045);
    }
  } catch (e) {}
}

function executeAttackAt(tx, ty) {
  const me = getLocalFaction();
  if (me && me.tiles > 0) {
    const sendAmt = Math.floor(me.troops * (attackPercent / 100));
    if (sendAmt >= 2) triggerAttackHaptic(sendAmt);
  }
  if (netActive) { sendNetCmd('ATK', { tx, ty, pct: attackPercent }); return; }
  if (me) applyFactionAttack(me, tx, ty, attackPercent);
}
function expandBorders(f) {
  if (f.attackTroops < 1 || f.tiles === 0) { f.attackTroops = 0; return; }
  if (f.targetId > 0) {
    const te = factionMap.get(f.targetId);
    if (te && te.attackTroops > 0 && te.targetId === f.id) {
      const clash = Math.min(f.attackTroops, te.attackTroops);
      f.attackTroops -= clash; te.attackTroops -= clash;
      if (te.attackTroops <= 0) { te.attackTroops = 0; te.targetId = 0; }
      if (f.attackTroops <= 0) { f.attackTroops = 0; f.targetId = 0; return; }
    }
  }

  let maxSteps = Math.min(Math.ceil(f.attackTroops * 1.15), 220);
  if (f.targetId > 0) {
    const enemy = factionMap.get(f.targetId);
    if (enemy && enemy.tiles > 0) maxSteps = Math.max(2, Math.min(Math.ceil((enemy.tiles / 576) * (f.attackTroops / Math.max(50, enemy.troops * 0.45)) * 1.4), 850));
  }

  let stepsDone = 0;
  const dxL = [1, -1, 0, 0], dyL = [0, 0, 1, -1], newFrontier = [];
  for (let i = 0; i < f.frontier.length; i++) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) { f.inFrontier[idx] = 0; continue; }
    const cx = idx % MAP_W, cy = (idx / MAP_W) | 0;
    let hasValid = false;
    for (let d = 0; d < 4; d++) {
      const nx = cx + dxL[d], ny = cy + dyL[d];
      if (nx < 0 || nx >= MAP_W || ny < 0 || ny >= MAP_H) continue;
      const nIdx = ny * MAP_W + nx;
      if (mapGrid[nIdx] !== LAND) continue;
      const tOwn = ownerGrid[nIdx];
      if (tOwn === f.id) continue;
      hasValid = true;
      if (stepsDone < maxSteps && f.attackTroops >= 0.4 && ((f.targetId === 0 && tOwn === 0) || (f.targetId > 0 && tOwn === f.targetId))) {
        if (tOwn === 0) { assignTile(f, nx, ny); f.attackTroops -= 0.42; stepsDone++; }
        else {
          const enemy = factionMap.get(tOwn);
          if (enemy && !f.allies.has(enemy.id) && enemy.teamId !== f.teamId) {
            const ept = enemy.troops / Math.max(enemy.tiles, 1), cost = Math.max(0.45, ept * 0.55);
            if (f.attackTroops >= cost) {
              f.attackTroops -= cost; enemy.troops = Math.max(0, enemy.troops - Math.min(enemy.troops, ept * 0.85));
              assignTile(f, nx, ny); stepsDone++;
            } else f.attackTroops = 0;
          }
        }
      }
    }
    if (hasValid) newFrontier.push(idx); else f.inFrontier[idx] = 0;
  }
  f.frontier = newFrontier;
  if (stepsDone === 0) { f.troops += Math.floor(f.attackTroops * 0.85); f.attackTroops = 0; f.targetId = 0; }
}

function runChampionAIForFaction(f) {
  if (!f || f.tiles === 0 || f.attackTroops > f.troops * 0.18) return;
  let hasEmpty = false, minorTarget = null, weakestMajor = null;
  const dxL = [1, -1, 0, 0], dyL = [0, 0, 1, -1];

  for (let i = 0; i < f.frontier.length; i++) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) continue;
    const cx = idx % MAP_W, cy = (idx / MAP_W) | 0;
    for (let d = 0; d < 4; d++) {
      const nx = cx + dxL[d], ny = cy + dyL[d];
      if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H && mapGrid[ny * MAP_W + nx] === LAND) {
        const own = ownerGrid[ny * MAP_W + nx];
        if (own === 0) hasEmpty = true;
        else if (own !== f.id) {
          const enemy = factionMap.get(own);
          if (enemy && enemy.tiles > 0 && !f.allies.has(own) && enemy.teamId !== f.teamId) {
            if (enemy.isMinor) { if (!minorTarget || enemy.troops < minorTarget.troops) minorTarget = enemy; }
            else { if (!weakestMajor || enemy.troops < weakestMajor.troops) weakestMajor = enemy; }
          }
        }
      }
    }
  }

  if (hasEmpty && f.troops > 65) { const send = Math.floor(f.troops * 0.19); f.troops -= send; f.attackTroops += send; f.targetId = 0; return; }
  if (minorTarget && f.troops > minorTarget.troops * 1.8 && f.troops > f.tiles * 7) { const send = Math.floor(f.troops * 0.18); f.troops -= send; f.attackTroops += send; f.targetId = minorTarget.id; return; }

  const activeEnemiesCount = factions.filter(x => x.tiles > 0 && !x.isMinor && x.teamId !== f.teamId).length;
  if (activeEnemiesCount <= 1 && f.allies.size > 0) f.allies.clear();

  if (weakestMajor) {
    const maxCap = Math.max(2500, f.tiles * 120);
    if ((f.troops > weakestMajor.troops * 1.35 && f.troops > f.tiles * 13) || f.troops > maxCap * 0.70) {
      const send = Math.floor(f.troops * 0.32); f.troops -= send; f.attackTroops += send; f.targetId = weakestMajor.id; return;
    }
  }

  const now = netActive ? (currentTick * LOCKSTEP_TICK_MS) : performance.now();
  if (now > shipCooldown && ships.filter(s => s.ownerId === f.id).length < 2 && f.troops > f.tiles * 14) {
    const backTarget = findRandomLand(-1); // لا يعتمد على spawnPoint المحلي
    if (backTarget && ownerGrid[backTarget.y * MAP_W + backTarget.x] !== f.id) {
      const landingPt = getExactCoastalPixel(ownerGrid[backTarget.y * MAP_W + backTarget.x], backTarget.x, backTarget.y);
      if (landingPt) {
        const launchPt = getAttackerLaunchCoast(f.id, landingPt.x, landingPt.y);
        if (launchPt) {
          const send = Math.floor(f.troops * 0.16);
          if (send >= 40) {
            f.troops -= send;
            ships.push({ ownerId: f.id, color: f.color, troops: send, x: launchPt.x, y: launchPt.y, tx: landingPt.x, ty: landingPt.y });
            shipCooldown = now + 3500;
          }
        }
      }
    }
  }
}
function updateBotAI(f, dt) {
  if (!f.isBot || f.tiles === 0) return;
  f.aiTimer -= dt;
  if (f.aiTimer > 0) return;

  const cfg = DIFFICULTY_CFG[difficulty] || DIFFICULTY_CFG.easy;
  f.aiTimer = f.isMinor ? (2400 + matchRandom() * 2000) : (cfg.aiIntervalMin + matchRandom() * cfg.aiIntervalRand);
  if (gameMode === '1v1' && !f.isMinor && f.aiTimer > 600) f.aiTimer = 450;

  const minTroops = f.isMinor ? 95 : 140;
  if (f.troops < minTroops || f.attackTroops > f.troops * 0.30) return;

  const pctRange = cfg.sendPctMax - cfg.sendPctMin + 1;
  let pct = f.isMinor ? (6 + Math.floor(matchRandom() * 4)) : (cfg.sendPctMin + Math.floor(matchRandom() * pctRange));
  if (!f.isMinor && f.troops > f.tiles * 35) pct = Math.max(pct, 25);

  const sendAmount = Math.floor(f.troops * (pct / 100));
  if (sendAmount < 5) return;

  if (!f.isMinor && f.lastAttackerId > 0 && matchRandom() < cfg.defendChance) {
    const attacker = factionMap.get(f.lastAttackerId);
    if (attacker && attacker.tiles > 0 && !f.allies.has(attacker.id) && attacker.teamId !== f.teamId) {
      f.troops -= sendAmount; f.attackTroops += sendAmount; f.targetId = attacker.id; f.lastAttackerId = 0; return;
    }
  }

  const neighbors = new Set();
  let hasEmpty = false;
  const dxL = [1, -1, 0, 0], dyL = [0, 0, 1, -1];
  for (let i = 0; i < f.frontier.length; i += 2) {
    const idx = f.frontier[i];
    if (ownerGrid[idx] !== f.id) continue;
    const cx = idx % MAP_W, cy = (idx / MAP_W) | 0;
    for (let d = 0; d < 4; d++) {
      const nx = cx + dxL[d], ny = cy + dyL[d];
      if (nx >= 0 && nx < MAP_W && ny >= 0 && ny < MAP_H && mapGrid[ny * MAP_W + nx] === LAND) {
        const own = ownerGrid[ny * MAP_W + nx];
        if (own === 0) hasEmpty = true; else if (own !== f.id) neighbors.add(own);
      }
    }
  }

  if (hasEmpty) { f.troops -= sendAmount; f.attackTroops += sendAmount; f.targetId = 0; }
  else if (neighbors.size > 0) {
    let bestTarget = null, bestScore = -Infinity;
    neighbors.forEach(nid => {
      const enemy = factionMap.get(nid);
      if (enemy && enemy.tiles > 0 && !f.allies.has(nid) && enemy.teamId !== f.teamId) {
        let score = (f.troops - enemy.troops) + (enemy.isMinor ? 800 : 0);
        if (!f.isMinor && !enemy.isBot) score += (cfg.targetPlayerBonus || 0);
        if (score > bestScore) { bestScore = score; bestTarget = enemy; }
      }
    });
    if (bestTarget && (bestTarget.isMinor || f.troops > bestTarget.troops * 1.4 || matchRandom() < cfg.aggression)) {
      f.troops -= sendAmount; f.attackTroops += sendAmount; f.targetId = bestTarget.id;
    }
  } else if (!f.isMinor && !ships.some(s => s.ownerId === f.id) && matchRandom() < cfg.shipChance) {
    let targetEnemy = null, minD = Infinity;
    for (let other of factions) {
      if (other.id === f.id || other.tiles === 0 || other.teamId === f.teamId || f.allies.has(other.id)) continue;
      const d = Math.hypot(other.centerX - f.centerX, other.centerY - f.centerY);
      if (d < minD) { minD = d; targetEnemy = other; }
    }
    if (targetEnemy) {
      const landingPt = getExactCoastalPixel(targetEnemy.id, f.centerX, f.centerY);
      if (landingPt) {
        const launchPt = getAttackerLaunchCoast(f.id, landingPt.x, landingPt.y);
        if (launchPt) {
          f.troops -= sendAmount;
          ships.push({ ownerId: f.id, color: f.color, troops: sendAmount, x: launchPt.x, y: launchPt.y, tx: landingPt.x, ty: landingPt.y });
        }
      }
    }
  }
}

function stepSimulation(dt) {
  const cfg = DIFFICULTY_CFG[difficulty] || DIFFICULTY_CFG.easy;
  for (let i = ships.length - 1; i >= 0; i--) {
    const s = ships[i], dx = s.tx - s.x, dy = s.ty - s.y, dist = Math.hypot(dx, dy);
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
    } else { const speed = 0.026 * dt; s.x += (dx / dist) * speed; s.y += (dy / dist) * speed; }
  }

  growthTickTimer += dt;
  const shouldGrow = growthTickTimer >= 650;
  if (shouldGrow) growthTickTimer = 0;

  for (let f of factions) {
    if (f.tiles === 0) continue;
    if (shouldGrow) {
      const savingsBonus = f.troops > f.tiles * 12 ? 1.25 : 1.0;
      const baseGrowth = Math.max(2, Math.floor((f.tiles * 0.14 + f.troops * 0.024) * savingsBonus));
      let finalGrowth = f.isMinor ? Math.max(1, Math.floor(baseGrowth * 0.35)) : (f.isBot ? Math.max(1, Math.floor(baseGrowth * cfg.botGrowthMult)) : baseGrowth);
      if (gameMode === 'zombie' && f.isBot && !f.isMinor && f.teamId === 2 && (difficulty === 'easy' || difficulty === 'medium')) finalGrowth = Math.max(1, Math.floor(finalGrowth * 0.92));
      else if (gameMode === '1v1' && f.isBot && !f.isMinor) {
        const bonusMap = { easy: 4, medium: 12, hard: 24, vhard: 40, extreme: 60 };
        finalGrowth += (bonusMap[difficulty] || 12);
      }
      const maxCap = Math.max(2500, f.tiles * 120);
      f.troops = Math.min(f.troops + finalGrowth, maxCap); f.lastGain = finalGrowth;
    }
    updateBotAI(f, dt);
    if (f.attackTroops > 0) expandBorders(f);
  }

  const me = getLocalFaction();
  if (me && gameState === 'PLAYING' && typeof endGame === 'function' && (!netActive || currentTick > 40)) {
    if (me.tiles === 0) { endGame(false); return; }
    const enemiesLeft = factions.filter(x => x.tiles > 0 && x.id !== me.id && x.teamId !== me.teamId && !me.allies.has(x.id)).length;
    const myPct = totalLandTiles > 0 ? (me.tiles / totalLandTiles) * 100 : 0;
    if (enemiesLeft === 0 || myPct >= 99.5) { endGame(true); return; }
    const maxEnemyPct = totalLandTiles > 0 ? Math.max(0, ...factions.filter(x => x.id !== me.id && x.teamId !== me.teamId && !me.allies.has(x.id)).map(x => (x.tiles / totalLandTiles) * 100)) : 0;
    if (maxEnemyPct >= 99.5) endGame(false);
  }
}

function updateGame(dt) {
  if (gameState !== 'PLAYING') return;
  if (!netActive) {
    if (autoActive) {
      const rem = Math.ceil((autoEndTime - performance.now()) / 1000);
      const botBtn = document.getElementById('btn-autopilot');
      if (rem <= 0) { autoActive = false; if (botBtn) { botBtn.classList.remove('ai-on'); botBtn.textContent = t('aiIdle'); } }
      else { if (botBtn) { botBtn.classList.add('ai-on'); botBtn.textContent = `${t('aiActive')} (${rem}s)`; } const me = getLocalFaction(); if (me) runChampionAIForFaction(me); }
    }
    stepSimulation(dt); return;
  }

  const nowServer = (typeof getServerNow === 'function') ? getServerNow() : Date.now();
  const targetTick = Math.max(0, Math.floor((nowServer - matchStartAt) / LOCKSTEP_TICK_MS));
    const lagTicks = targetTick - currentTick;
  const maxCatchUp = lagTicks > 80 ? 50 : lagTicks > 25 ? 25 : 8;
  let catchUp = 0;
  while (currentTick < targetTick && catchUp < maxCatchUp) {
    catchUp++;
    for (const [tKey, cmds] of cmdQueue.entries()) {
      if (tKey <= currentTick) {
        for (const c of cmds) {
          const f = factionMap.get(uidToFactionId.get(c.uid));
          if (!f) continue;
          if (c.type === 'ATK') applyFactionAttack(f, c.tx, c.ty, c.pct || 15);
          else if (c.type === 'BOOST') {
            const add = Math.floor(f.troops * ((c.pct || 15) / 100));
            if (f.attackTroops > 0 && add >= 2) { f.troops -= add; f.attackTroops += add; }
          }
          else if (c.type === 'CANCEL') {
            if (f.attackTroops > 0) { f.troops += Math.floor(f.attackTroops * 0.85); f.attackTroops = 0; f.targetId = 0; }
          }
          else if (c.type === 'AI') { f.aiActive = Boolean(c.on); f.aiEndTime = c.on ? (currentTick + 1200) : 0; }
          else if (c.type === 'GIFT') {
            const toF = factionMap.get(c.toId);
            if (toF && f.troops > c.amt) { f.troops -= c.amt; toF.troops += c.amt; spawnEmote(toF.centerX, toF.centerY, `💰+${c.amt}`, toF.id); }
          } else if (c.type === 'ALLY_REQ') {
            const me = getLocalFaction();
            if (me && c.toId === me.id && typeof window.pushIncomingAllianceRequest === 'function') {
              window.pushIncomingAllianceRequest(f.id);
            }
          } else if (c.type === 'ALLY_ACC') {
            const toF = factionMap.get(c.toId);
            if (toF) {
              f.allies.add(toF.id); toF.allies.add(f.id);
              spawnEmote(toF.centerX, toF.centerY, '🤝', toF.id);
              const me = getLocalFaction();
              if (me && toF.id === me.id && typeof window.resolveOutgoingAlliance === 'function') {
                window.resolveOutgoingAlliance(f.name, true);
              }
            }
          } else if (c.type === 'ALLY_REJ') {
            const toF = factionMap.get(c.toId);
            const me = getLocalFaction();
            if (toF && me && toF.id === me.id) {
              spawnEmote(f.centerX, f.centerY, '❌', f.id);
              if (typeof window.resolveOutgoingAlliance === 'function') window.resolveOutgoingAlliance(f.name, false);
            }
          } else if (c.type === 'EMOTE') spawnEmote(c.x, c.y, c.txt, c.ownerId || f.id);
        }
        cmdQueue.delete(tKey);
      }
    }

    if (currentTick % 7 === 0) {
      for (let f of factions) if (!f.isBot && f.aiActive && currentTick < f.aiEndTime) runChampionAIForFaction(f);
    }
    const me = getLocalFaction(), botBtn = document.getElementById('btn-autopilot');
    if (me && botBtn) {
      if (me.aiActive && currentTick < me.aiEndTime) {
        const remSec = Math.ceil(((me.aiEndTime - currentTick) * LOCKSTEP_TICK_MS) / 1000);
        botBtn.classList.add('ai-on'); botBtn.textContent = `${t('aiActive')} (${remSec}s)`;
      } else { me.aiActive = false; autoActive = false; botBtn.classList.remove('ai-on'); botBtn.textContent = t('aiIdle'); }
    }
    stepSimulation(LOCKSTEP_TICK_MS); currentTick++;
  }
}

function render() {
  ctx.fillStyle = '#072540'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.save(); ctx.translate(cam.x, cam.y); ctx.scale(cam.zoom, cam.zoom);
  ctx.imageSmoothingEnabled = false; ctx.drawImage(mapCanvas, 0, 0);

  if (gameState === 'SPAWN') {
    for (let d of previewBotDots) { ctx.beginPath(); ctx.arc(d.x, d.y, 2.2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(203,213,225,0.45)'; ctx.fill(); }
    const pulse = 3.8 + Math.sin(performance.now() * 0.008) * 1.1;
    if (typeof activeLobbyPlayers !== 'undefined') {
      activeLobbyPlayers.forEach(rp => {
        if (rp && rp.spawn) {
          ctx.beginPath(); ctx.arc(rp.spawn.x, rp.spawn.y, pulse, 0, Math.PI * 2); ctx.fillStyle = 'rgba(250,204,21,0.35)'; ctx.fill();
          ctx.beginPath(); ctx.arc(rp.spawn.x, rp.spawn.y, 2.8, 0, Math.PI * 2); ctx.fillStyle = '#facc15'; ctx.fill();
        }
      });
    }
    if (spawnPoint) {
      ctx.beginPath(); ctx.arc(spawnPoint.x, spawnPoint.y, 4.5, 0, Math.PI * 2); ctx.fillStyle = '#22c55e'; ctx.fill();
      ctx.lineWidth = 1.2; ctx.strokeStyle = '#fff'; ctx.stroke();
    }
  }

  for (let s of ships) {
    ctx.beginPath(); ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2); ctx.fillStyle = s.color; ctx.fill();
    ctx.lineWidth = 0.7; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }

  const meId = netActive ? myFactionId : 1;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let f of factions) {
    if ((f.tiles < 15 && f.id !== meId) || f.tiles === 0) continue;
    const radius = Math.sqrt(f.tiles / Math.PI);
    let fontSize = Math.max(3.5, Math.min(radius * 0.28, 58));
    if (f.id === meId && f.tiles < 60) fontSize = 4.2;
    if (fontSize * cam.zoom < 7.5 && f.id !== meId) continue;

    const showTag = (f.id === meId || !f.isMinor);
    const numY = showTag ? f.centerY + fontSize * 0.62 : f.centerY;
    if (showTag) {
      const myPower = f.tiles * 10 + f.troops;
      let isLeader = true;
      for (let other of factions) { if (other.id !== f.id && other.tiles > 0 && (other.tiles * 10 + other.troops) > myPower) { isLeader = false; break; } }
      ctx.font = `900 ${fontSize}px sans-serif`;
      const nameY = f.centerY - fontSize * 0.48;
      if (cam.zoom > 0.75 || f.id === meId) { ctx.lineWidth = Math.max(0.5, fontSize * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(f.name, f.centerX, nameY); }
      ctx.fillStyle = f.id === meId ? '#ffeaa7' : '#ffffff'; ctx.fillText(f.name, f.centerX, nameY);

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
    if (cam.zoom > 0.75 || f.id === meId) { ctx.lineWidth = Math.max(0.45, numFont * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(numStr, f.centerX, numY); }
    ctx.fillStyle = f.id === meId ? '#55efc4' : '#e0f7fa'; ctx.fillText(numStr, f.centerX, numY);
  }

  const now = performance.now();
  for (let i = emotes.length - 1; i >= 0; i--) {
    const em = emotes[i], age = now - em.born;
    if (age > 10000) { emotes.splice(i, 1); continue; }
    let drawX = em.x, drawY = em.y, emSize = 11;
    const owner = em.ownerId ? factionMap.get(em.ownerId) : null;
    if (owner && owner.tiles > 0) {
      const radius = Math.sqrt(owner.tiles / Math.PI);
      let fontSize = Math.max(3.5, Math.min(radius * 0.28, 58));
      if (owner.id === meId && owner.tiles < 60) fontSize = 4.2;
      emSize = Math.max(5.5, fontSize * 1.35); drawX = owner.centerX;
      const nameY = owner.centerY - fontSize * 0.48;
      let topY = nameY - fontSize * 0.85;
      if (owner.flag && FLAG_IMGS[owner.flag]) topY -= fontSize * 1.15;
      drawY = topY - emSize * 0.35;
    }
    ctx.globalAlpha = age > 9000 ? 1 - ((age - 9000) / 1000) : 1;
    ctx.font = `bold ${emSize}px sans-serif`;
    ctx.lineWidth = Math.max(0.6, emSize * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.85)'; ctx.strokeText(em.text, drawX, drawY);
    ctx.fillStyle = '#fff'; ctx.fillText(em.text, drawX, drawY); ctx.globalAlpha = 1;
  }
  ctx.restore();
}

/* === الدوائر العائمة === */
function buildSignalsGrid(targetX, targetY, targetOwnerId) {
  const grid = document.createElement('div');
  grid.className = 'circle-sub-grid hidden-grid';
  ['🔥', '⚔️', '🛡️', '🏹', '💣', '💥', '⬆️', '⬇️', '⬅️', '➡️','↗️', '↘️',
'💰','🎯', '🆘'].forEach(sig => {
    const sb = document.createElement('button');
    sb.type = 'button'; sb.textContent = sig;
    sb.style.cssText = 'width:38px;height:38px;border-radius:50%;border:1.5px solid #38bdf8;background:#0f2940;color:#fff;font-size:17px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;';
    sb.addEventListener('click', (e) => {
      e.stopPropagation();
      if (netActive) sendNetCmd('EMOTE', { x: targetX, y: targetY, txt: sig, ownerId: targetOwnerId });
      else spawnEmote(targetX, targetY, sig, targetOwnerId);
      document.getElementById('diplo-bar').classList.add('hidden');
    });
    grid.appendChild(sb);
  });
  return grid;
}

function openContextMenu(mode, tx, ty, targetId) {
  const dBar = document.getElementById('diplo-bar'), body = document.getElementById('diplo-dynamic-body'), me = getLocalFaction();
  if (!dBar || !body || !me) return;
  body.innerHTML = ''; dBar.classList.remove('hidden');
  dBar.ontouchstart = dBar.onmousedown = () => {
    clearTimeout(menuAutoHideTimer);
    menuAutoHideTimer = setTimeout(() => {
      dBar.classList.add('hidden');
      lastTapInfo = { x: -1, y: -1, owner: -1, time: 0 };
    }, 8000);
  };
  dBar._openedAt = performance.now();
  if (!dBar._guardBound) {
    dBar._guardBound = true;
    dBar.addEventListener('click', (e) => {
      if (performance.now() - (dBar._openedAt || 0) < 260) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }, true);
  }

    const sx = Math.min(window.innerWidth - 135, Math.max(135, tx * cam.zoom + cam.x));
  const rawSy = (ty * cam.zoom + cam.y) - 65;
  const sy = rawSy < 95 ? (ty * cam.zoom + cam.y) + 65 : rawSy;
  dBar.style.left = sx + 'px'; dBar.style.top = sy + 'px';

  const mainBtnStyle = 'width:50px;height:50px;border-radius:50%;border:2.5px solid #ffffff;color:#fff;font-size:22px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 5px 14px rgba(0,0,0,0.85);flex-shrink:0;';
  const subBtnStyle = 'width:38px;height:38px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.85);color:#fff;font-size:17px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 3px 8px rgba(0,0,0,0.85);';

  if (mode === 'SELF') {
    const row = document.createElement('div'); row.className = 'circle-main-row';
    const tFlags = document.createElement('button'); tFlags.type = 'button'; tFlags.textContent = '🏳️'; tFlags.style.cssText = mainBtnStyle + 'background:#0284c7;';
    const tFaces = document.createElement('button'); tFaces.type = 'button'; tFaces.textContent = '😊'; tFaces.style.cssText = mainBtnStyle + 'background:#f59e0b;';
    const pFlags = document.createElement('div'); pFlags.className = 'circle-sub-grid hidden-grid';

    const clr = document.createElement('button'); clr.type = 'button'; clr.textContent = '🧹'; clr.style.cssText = subBtnStyle + 'background:#334155;';
    clr.addEventListener('click', (e) => {
      e.stopPropagation(); playerFlag = ''; localStorage.removeItem('tp_player_flag');
      me.flag = ''; refreshFlagIcons(); updateUI(); dBar.classList.add('hidden');
    });
    pFlags.appendChild(clr);

    Object.keys(FLAGS_DATA).forEach(code => {
      const fb = document.createElement('button'); fb.type = 'button'; fb.style.cssText = subBtnStyle + 'background:#0f2940;';
      fb.innerHTML = `<img src="${getFlagDataUrl(code)}" style="width:23px;height:15px;border-radius:2px;pointer-events:none;">`;
      fb.addEventListener('click', (e) => {
        e.stopPropagation(); playerFlag = code; localStorage.setItem('tp_player_flag', code);
        me.flag = code; refreshFlagIcons(); updateUI(); dBar.classList.add('hidden');
      });
      pFlags.appendChild(fb);
    });

        const pFaces = document.createElement('div'); pFaces.className = 'circle-sub-grid hidden-grid';
    pFaces.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    pFaces.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });

    [
      '😀', '😂', '😎', '😡', '😭', '😱',
      '🤔', '🥳', '😈', '💀', '👑', '❤️',
      '⬆️', '⬇️', '⬅️', '➡️', '↗️', '↘️',
      '↙️', '↖️', '⚔️', '🛡️', '💰', 'HELP'
    ].forEach(em => {
      const eb = document.createElement('button'); eb.type = 'button'; eb.textContent = em;
      const isTxt = em.length > 2;
      eb.style.cssText = subBtnStyle + `background:#0f2940;${isTxt ? 'font-size:10.5px;font-weight:900;letter-spacing:-0.5px;color:#fde047;' : ''}`;
      eb.addEventListener('click', (e) => {
        e.stopPropagation();
        if (netActive) sendNetCmd('EMOTE', { x: me.centerX, y: me.centerY, txt: em, ownerId: me.id });
        else spawnEmote(me.centerX, me.centerY, em, me.id);
        dBar.classList.add('hidden');
      });
      pFaces.appendChild(eb);
    });


    tFlags.addEventListener('click', (e) => { e.stopPropagation(); const w = pFlags.classList.contains('hidden-grid'); pFlags.classList.toggle('hidden-grid', !w); pFaces.classList.add('hidden-grid'); });
    tFaces.addEventListener('click', (e) => { e.stopPropagation(); const w = pFaces.classList.contains('hidden-grid'); pFaces.classList.toggle('hidden-grid', !w); pFlags.classList.add('hidden-grid'); });
    row.append(tFlags, tFaces); body.append(row, pFlags, pFaces); return;
  }

  if (mode === 'EMPTY') {
    const row = document.createElement('div'); row.className = 'circle-main-row';
    const bAtk = document.createElement('button'); bAtk.type = 'button'; bAtk.textContent = '⚔️'; bAtk.style.cssText = mainBtnStyle + 'background:#22c55e;';
    bAtk.addEventListener('click', (e) => { e.stopPropagation(); executeAttackAt(tx, ty); dBar.classList.add('hidden'); });
    row.appendChild(bAtk); body.appendChild(row); return;
  }

  const target = factionMap.get(targetId);
  if (!target) return;

  if (mode === 'ENEMY') {
    const row = document.createElement('div'); row.className = 'circle-main-row';
    const bAtk = document.createElement('button'); bAtk.type = 'button'; bAtk.textContent = '⚔️'; bAtk.style.cssText = mainBtnStyle + 'background:#dc2626;';
    bAtk.addEventListener('click', (e) => { e.stopPropagation(); executeAttackAt(tx, ty); dBar.classList.add('hidden'); });
    const bAlly = document.createElement('button'); bAlly.type = 'button'; bAlly.textContent = '🤝'; bAlly.style.cssText = mainBtnStyle + 'background:#16a34a;';
    bAlly.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof window.pushOutgoingAllianceRequest === 'function') {
        window.pushOutgoingAllianceRequest(target.name);
      }
      if (netActive && !target.isBot) {
        sendNetCmd('ALLY_REQ', { toId: target.id });
      } else {
        setTimeout(() => {
          const accepted = (me.troops / (target.troops + 1)) >= 0.65 && Math.random() < 0.75;
          if (accepted) {
            if (netActive) sendNetCmd('ALLY_ACC', { toId: target.id });
            else { me.allies.add(target.id); target.allies.add(me.id); spawnEmote(target.centerX, target.centerY, '🤝', target.id); }
          } else {
            spawnEmote(target.centerX, target.centerY, '❌', target.id);
          }
          if (typeof window.resolveOutgoingAlliance === 'function') {
            window.resolveOutgoingAlliance(target.name, accepted);
          }
        }, 700);
      }
      dBar.classList.add('hidden');
    });
    const bSig = document.createElement('button'); bSig.type = 'button'; bSig.textContent = '😊'; bSig.style.cssText = mainBtnStyle + 'background:#f59e0b;';
    const sigBox = buildSignalsGrid(target.centerX, target.centerY, target.id);
    bSig.addEventListener('click', (e) => { e.stopPropagation(); sigBox.classList.toggle('hidden-grid'); });
    row.append(bAtk, bAlly, bSig); body.append(row, sigBox); return;
  }

  if (mode === 'FRIEND') {
    const row = document.createElement('div'); row.className = 'circle-main-row';
    const bSup = document.createElement('button'); bSup.type = 'button'; bSup.textContent = '💰'; bSup.style.cssText = mainBtnStyle + 'background:#d97706;';
    bSup.addEventListener('click', (e) => {
      e.stopPropagation();
      const gift = Math.floor(me.troops * (attackPercent / 100));
      if (gift >= 5 && me.troops > gift) {
        if (netActive) sendNetCmd('GIFT', { toId: target.id, amt: gift });
        else { me.troops -= gift; target.troops += gift; spawnEmote(target.centerX, target.centerY, `💰+${gift}`, target.id); updateUI(); }
      } else spawnEmote(me.centerX, me.centerY, '⚠️', me.id);
      dBar.classList.add('hidden');
    });
    const bSig = document.createElement('button'); bSig.type = 'button'; bSig.textContent = '😊'; bSig.style.cssText = mainBtnStyle + 'background:#f59e0b;';
    const sigBox = buildSignalsGrid(target.centerX, target.centerY, target.id);
    bSig.addEventListener('click', (e) => { e.stopPropagation(); sigBox.classList.toggle('hidden-grid'); });
    row.append(bSup, bSig);
    if (target.teamId !== me.teamId) {
      const bBreak = document.createElement('button'); bBreak.type = 'button'; bBreak.textContent = '💔'; bBreak.style.cssText = mainBtnStyle + 'background:#dc2626;';
      bBreak.addEventListener('click', (e) => { e.stopPropagation(); executeAttackAt(tx, ty); dBar.classList.add('hidden'); });
      row.appendChild(bBreak);
    }
    body.append(row, sigBox);
  }
}

/* === نظام الضغطة الواحدة السريعة وإغلاق الدوائر عند لمس مكان آخر === */
let menuAutoHideTimer = null;
let lastTapInfo = { x: -1, y: -1, owner: -1, time: 0 };

  function handleMapTap(tx, ty) {
  const me = getLocalFaction();
  if (!me || me.tiles === 0) return;

  const clickedType = mapGrid[ty * MAP_W + tx];
  const dBar = document.getElementById('diplo-bar');
  const isMenuOpen = dBar && !dBar.classList.contains('hidden');

  if (clickedType === SEA) {
    clearTimeout(menuAutoHideTimer);
    if (isMenuOpen) dBar.classList.add('hidden');
    lastTapInfo = { x: -1, y: -1, owner: -1, time: 0 };
    return;
  }

  const clickedOwner = ownerGrid[ty * MAP_W + tx];
  const now = performance.now();

  // ضغطتان سريعتان متتاليتان (أقل من 350ms) -> هجوم فوري للأعداء والأراضي الفارغة فقط
  const isQuickDoubleTap = (now - lastTapInfo.time <= 650) &&
    (lastTapInfo.owner === clickedOwner) &&
    (Math.hypot(tx - lastTapInfo.x, ty - lastTapInfo.y) < 120);

  if (isQuickDoubleTap) {
    clearTimeout(menuAutoHideTimer);
    if (isMenuOpen) dBar.classList.add('hidden');
    lastTapInfo = { x: -1, y: -1, owner: -1, time: 0 };

    if (clickedOwner === me.id) return;
    if (clickedOwner > 0) {
      const target = factionMap.get(clickedOwner);
      // لا يحدث شيء عند الضغطتين على أرض حليف أو نفس الفريق
      if (target && (me.allies.has(clickedOwner) || target.teamId === me.teamId)) {
        return;
      }
    }
    executeAttackAt(tx, ty);
    return;
  }

  // إذا كانت الدوائر العائمة مفتوحة حالياً -> إغلاقها فقط
  if (isMenuOpen) {
    clearTimeout(menuAutoHideTimer);
    dBar.classList.add('hidden');
    lastTapInfo = { x: tx, y: ty, owner: clickedOwner, time: now };
    return;
  }

  // الدوائر مغلقة -> إظهار الدوائر العائمة وإخفاؤها تلقائياً بعد 2.5 ثانية
  clearTimeout(menuAutoHideTimer);
  lastTapInfo = { x: tx, y: ty, owner: clickedOwner, time: now };

  if (clickedOwner === me.id) {
    openContextMenu('SELF', tx, ty, me.id);
  } else if (clickedOwner === 0) {
    openContextMenu('EMPTY', tx, ty, 0);
  } else {
    const target = factionMap.get(clickedOwner);
    if (!target) return;
    const isFriend = me.allies.has(clickedOwner) || target.teamId === me.teamId;
    openContextMenu(isFriend ? 'FRIEND' : 'ENEMY', tx, ty, clickedOwner);
  }

  menuAutoHideTimer = setTimeout(() => {
    const bar = document.getElementById('diplo-bar');
    if (bar) bar.classList.add('hidden');
  }, 2500);
}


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
    lastTouch = { x: t.clientX, y: t.clientY };
    startTouch = { x: t.clientX, y: t.clientY };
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
    cam.x += t.clientX - lastTouch.x;
    cam.y += t.clientY - lastTouch.y;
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
    if (Math.hypot(lastTouch.x - startTouch.x, lastTouch.y - startTouch.y) < 18) {
      const pos = screenToMap(startTouch.x, startTouch.y);
      if (pos.x >= 0 && pos.x < MAP_W && pos.y >= 0 && pos.y < MAP_H) {
        if (gameState === 'SPAWN' && mapGrid[pos.y * MAP_W + pos.x] === LAND) {
          spawnPoint = pos;
          if (typeof syncMySpawnToRoom === 'function') syncMySpawnToRoom(pos);
          if (!isOnlineMode) document.getElementById('btn-start-now')?.classList.remove('hidden');
        } else if (gameState === 'PLAYING') {
          handleMapTap(pos.x, pos.y);
        }
      }
    }
  }
  if (e.touches.length === 0) { isDragging = false; wasPinching = false; }
});

document.getElementById('btn-play')?.addEventListener('click', () => {
  const inp = document.getElementById('inp-name');
  playerName = (inp && inp.value.trim()) ? inp.value.trim() : 'user';
  localStorage.setItem('tp_player_name', playerName);

  spawnPoint = null;
  gameState = 'SPAWN';

  document.getElementById('lobby-screen')?.classList.add('hidden');
  document.getElementById('lobby-top-bar').style.display = 'none';
  document.getElementById('btn-match-back').style.display = 'inline-flex';

  showBattleControls(false);
  document.getElementById('zoom-box')?.classList.remove('hidden');
  document.getElementById('spawn-msg')?.classList.remove('hidden');
  document.getElementById('btn-start-now')?.classList.add('hidden');

  if (isOnlineMode) {
    startMatchFlow();
  } else {
    generateMap();
    generatePreviewDots();
    centerCamera();
    updateMapIntelCard();
  }
});

document.getElementById('btn-start-now')?.addEventListener('click', () => {
  if (gameState !== 'SPAWN' || !spawnPoint || isOnlineMode) return;
  startMatchFlow();
});

document.getElementById('btn-autopilot')?.addEventListener('click', () => {
  if (gameState !== 'PLAYING') return;
  if (netActive) {
    const me = getLocalFaction();
    const nextState = !(me && me.aiActive);
    sendNetCmd('AI', { on: nextState });
  } else {
    autoActive = !autoActive;
    autoEndTime = autoActive ? (performance.now() + 60000) : 0;
    const botBtn = document.getElementById('btn-autopilot');
    if (botBtn && !autoActive) {
      botBtn.classList.remove('ai-on');
      botBtn.textContent = t('aiIdle');
    }
  }
});

document.getElementById('z-in')?.addEventListener('click', () => {
  const newZoom = Math.min(cam.maxZoom, cam.zoom * 1.05);
  cam.x = (canvas.width / 2) - ((canvas.width / 2) - cam.x) * (newZoom / cam.zoom);
  cam.y = (canvas.height / 2) - ((canvas.height / 2) - cam.y) * (newZoom / cam.zoom);
  cam.zoom = newZoom;
});

document.getElementById('z-out')?.addEventListener('click', () => {
  const newZoom = Math.max(cam.minZoom, cam.zoom / 1.08);
  cam.x = (canvas.width / 2) - ((canvas.width / 2) - cam.x) * (newZoom / cam.zoom);
  cam.y = (canvas.height / 2) - ((canvas.height / 2) - cam.y) * (newZoom / cam.zoom);
  cam.zoom = newZoom;
});

document.getElementById('btn-pct-plus')?.addEventListener('click', () => { attackPercent = Math.min(100, attackPercent + 5); updateUI(); });
document.getElementById('btn-pct-minus')?.addEventListener('click', () => { attackPercent = Math.max(5, attackPercent - 5); updateUI(); });

const sTrack = document.getElementById('slider-track');
if (sTrack) {
  const updateSliderFromTouch = (clientY) => {
    const r = sTrack.getBoundingClientRect();
    const rawPct = Math.round((1 - (clientY - r.top) / r.height) * 100);
    const clamped = Math.max(1, Math.min(100, rawPct));
    if (clamped !== attackPercent) { attackPercent = clamped; updateUI(); }
  };
  sTrack.addEventListener('touchstart', (e) => { e.stopPropagation(); if (e.touches && e.touches[0]) updateSliderFromTouch(e.touches[0].clientY); }, { passive: true });
  sTrack.addEventListener('touchmove', (e) => { e.preventDefault(); e.stopPropagation(); if (e.touches && e.touches[0]) updateSliderFromTouch(e.touches[0].clientY); }, { passive: false });
  sTrack.addEventListener('click', (e) => { e.stopPropagation(); updateSliderFromTouch(e.clientY); });
}

document.getElementById('atk-cancel-btn')?.addEventListener('click', () => {
  const me = getLocalFaction();
  if (netActive) { sendNetCmd('CANCEL'); return; }
  if (me && me.attackTroops > 0) { me.troops += Math.floor(me.attackTroops * 0.85); me.attackTroops = 0; me.targetId = 0; updateUI(); }
});

document.getElementById('atk-boost-btn')?.addEventListener('click', () => {
  const me = getLocalFaction();
  if (!me || me.tiles === 0 || me.attackTroops <= 0) return;
  const boostAmt = Math.floor(me.troops * (attackPercent / 100));
  if (boostAmt < 2) return;
  triggerAttackHaptic(me.attackTroops + boostAmt);
  if (netActive) {
    sendNetCmd('BOOST', { pct: attackPercent });
  } else {
    me.troops -= boostAmt; me.attackTroops += boostAmt; updateUI();
  }
});

let uiSyncTimer = 0, mapVisualTimer = 0;

setInterval(() => {
  if (gameState === 'PLAYING') {
    updateGame(50);
    mapVisualTimer += 50;
    if (mapVisualTimer >= 120) {
      mapVisualTimer = 0;
      if (!document.hidden) updateMapVisuals();
    }
    uiSyncTimer += 50;
    if (uiSyncTimer >= 250) {
      uiSyncTimer = 0;
      if (!document.hidden) updateUI();
    }
  }
}, 50);

function mainLoop() {
  if (!document.hidden) render();
  requestAnimationFrame(mainLoop);
}

if (typeof initUIEvents === 'function') initUIEvents();
resizeCanvas();
generateMap();
generatePreviewDots();
centerCamera();
requestAnimationFrame(mainLoop);

// === نظام إشعارات وطلبات التحالف اليدوية (للأونلاين وضد البوتات) ===
(function setupManualAllianceFeed() {
  const s = document.createElement('style');
  s.textContent = `
    #ew-diplo-feed { position: fixed; right: 8px; bottom: 72px; z-index: 98; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; pointer-events: none; max-width: 82vw; }
    .ew-feed-row { display: inline-flex; align-items: center; gap: 4px; background: transparent; pointer-events: auto; animation: ewFeedIn 0.18s ease-out; }
    .ew-feed-text { background: transparent; color: #f8fafc; font-size: 11.5px; font-weight: 800; padding: 2px 4px; text-shadow: 0 1px 3px #000, 0 0 5px #000; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 56vw; }
    .ew-accept-pill { background: #16a34a; color: #fff; border: 1px solid #4ade80; border-radius: 4px; padding: 3px 8px; font-size: 11px; font-weight: 800; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.65); white-space: nowrap; }
    .ew-reject-pill { background: #dc2626; color: #fff; border: 1px solid #f87171; border-radius: 4px; padding: 3px 6px; font-size: 11px; font-weight: 900; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.65); line-height: 1; }
    @keyframes ewFeedIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  `;
  document.head.appendChild(s);

  const feedBox = document.createElement('div');
  feedBox.id = 'ew-diplo-feed';
  document.body.appendChild(feedBox);

  const pendingIncoming = new Map();
  const pendingOutgoing = new Map();

  function getTexts() {
    const l = typeof getLangCode === 'function' ? getLangCode() : 'ar';
    if (l === 'tr') return { req: 'saldırmazlık paktı talep ediyor.', btn: 'Kabul et', ok: 'Kabul edildi', sent: 'ittifak teklifi gönderildi...', rej: 'Reddedildi' };
    if (l === 'en') return { req: 'requests a non-aggression pact.', btn: 'Accept', ok: 'Accepted', sent: 'alliance request sent...', rej: 'Declined' };
    return { req: 'يطلب معاهدة عدم اعتداء', btn: 'قبول', ok: 'تم القبول', sent: 'تم إرسال طلب التحالف...', rej: 'تم الرفض' };
  }

  function showStatusNotice(text) {
    const row = document.createElement('div');
    row.className = 'ew-feed-row';
    const span = document.createElement('span');
    span.className = 'ew-feed-text';
    span.textContent = text;
    row.appendChild(span);
    feedBox.appendChild(row);
    setTimeout(() => row.remove(), 4500);
  }

  window.pushOutgoingAllianceRequest = function (targetName) {
    if (pendingOutgoing.has(targetName)) return;
    const txt = getTexts();
    const row = document.createElement('div');
    row.className = 'ew-feed-row';
    const lbl = document.createElement('span');
    lbl.className = 'ew-feed-text';
    lbl.textContent = `${targetName}: ${txt.sent}`;
    row.appendChild(lbl);
    feedBox.appendChild(row);
    const timer = setTimeout(() => { pendingOutgoing.delete(targetName); row.remove(); }, 15000);
    pendingOutgoing.set(targetName, { row, lbl, timer });
  };

  window.resolveOutgoingAlliance = function (targetName, isAccepted) {
    const txt = getTexts();
    const item = pendingOutgoing.get(targetName);
    if (item) {
      clearTimeout(item.timer);
      pendingOutgoing.delete(targetName);
      item.lbl.textContent = `${targetName}: ${isAccepted ? txt.ok : txt.rej}`;
      setTimeout(() => item.row.remove(), 4500);
    } else if (isAccepted) {
      showStatusNotice(`${targetName}: ${txt.ok}`);
    }
  };

  window.pushIncomingAllianceRequest = function (senderId) {
    const me = typeof getLocalFaction === 'function' ? getLocalFaction() : factionMap.get(1);
    const sender = factionMap.get(senderId);
    if (!me || !sender || sender.tiles === 0 || me.allies.has(senderId) || sender.teamId === me.teamId) return;
    if (pendingIncoming.has(senderId)) return;

    const txt = getTexts();
    const row = document.createElement('div');
    row.className = 'ew-feed-row';

    const lbl = document.createElement('span');
    lbl.className = 'ew-feed-text';
    lbl.textContent = `${sender.name} ${txt.req}`;

    const btnAccept = document.createElement('button');
    btnAccept.type = 'button';
    btnAccept.className = 'ew-accept-pill';
    btnAccept.textContent = txt.btn;

    const btnReject = document.createElement('button');
    btnReject.type = 'button';
    btnReject.className = 'ew-reject-pill';
    btnReject.textContent = '✕';

    const cleanup = () => {
      const item = pendingIncoming.get(senderId);
      if (item) { clearTimeout(item.timer); pendingIncoming.delete(senderId); }
    };

    btnAccept.onclick = (e) => {
      e.stopPropagation();
      cleanup();
      btnAccept.remove();
      btnReject.remove();
      lbl.textContent = `${sender.name}: ${txt.ok}`;
      if (netActive) {
        sendNetCmd('ALLY_ACC', { toId: senderId });
      } else {
        me.allies.add(senderId);
        sender.allies.add(me.id);
        spawnEmote(sender.centerX, sender.centerY, '🤝', sender.id);
      }
      setTimeout(() => row.remove(), 4500);
    };

    btnReject.onclick = (e) => {
      e.stopPropagation();
      cleanup();
      row.remove();
      if (netActive && !sender.isBot) sendNetCmd('ALLY_REJ', { toId: senderId });
      spawnEmote(sender.centerX, sender.centerY, '❌', sender.id);
    };

    row.append(lbl, btnAccept, btnReject);
    feedBox.appendChild(row);
    const timer = setTimeout(() => { cleanup(); row.remove(); }, 15000);
    pendingIncoming.set(senderId, { row, timer });
  };

  setInterval(() => {
    if (typeof gameState === 'undefined' || gameState !== 'PLAYING') return;
    if (gameMode !== 'br' || pendingIncoming.size >= 2) return;
    const me = typeof getLocalFaction === 'function' ? getLocalFaction() : factionMap.get(1);
    if (!me || me.tiles === 0) return;

    const candidates = factions.filter(f =>
      f.isBot && !f.isMinor && f.tiles > 0 &&
      !me.allies.has(f.id) && f.teamId !== me.teamId &&
      typeof isBorderingTarget === 'function' && isBorderingTarget(me, f.id)
    );
    if (candidates.length > 0 && Math.random() < 0.28) {
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      window.pushIncomingAllianceRequest(pick.id);
    }
  }, 8500);

  setInterval(() => {
    if (typeof gameState !== 'undefined' && gameState !== 'PLAYING') {
      feedBox.innerHTML = '';
      pendingIncoming.clear();
      pendingOutgoing.clear();
    }
  }, 500);
})();

// === دعم الماوس وعجلة التقريب للابتوب ===
let mouseDown = false, mouseMoved = false, lastMouse = { x: 0, y: 0 }, lastTouchTime = 0;
canvas.addEventListener('touchstart', () => { lastTouchTime = performance.now(); }, { passive: true });
canvas.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || (performance.now() - lastTouchTime) < 600) return;
  mouseDown = true; mouseMoved = false;
  lastMouse = { x: e.clientX, y: e.clientY };
});

window.addEventListener('mousemove', (e) => {
  if (!mouseDown) return;
  const dx = e.clientX - lastMouse.x, dy = e.clientY - lastMouse.y;
  if (Math.hypot(dx, dy) > 4) mouseMoved = true;
  cam.x += dx; cam.y += dy;
  lastMouse = { x: e.clientX, y: e.clientY };
});
window.addEventListener('mouseup', (e) => {
  if (!mouseDown) return;
  mouseDown = false;
  if (!mouseMoved && e.target === canvas) {
    const pos = screenToMap(e.clientX, e.clientY);
    if (pos.x >= 0 && pos.x < MAP_W && pos.y >= 0 && pos.y < MAP_H) {
      if (gameState === 'SPAWN' && mapGrid[pos.y * MAP_W + pos.x] === LAND) {
        spawnPoint = pos;
        if (typeof syncMySpawnToRoom === 'function') syncMySpawnToRoom(pos);
        if (!isOnlineMode) document.getElementById('btn-start-now')?.classList.remove('hidden');
      } else if (gameState === 'PLAYING') {
        handleMapTap(pos.x, pos.y);
      }
    }
  }
});
canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.18 : 0.85;
  const newZoom = Math.min(cam.maxZoom, Math.max(cam.minZoom, cam.zoom * factor));
  cam.x = e.clientX - (e.clientX - cam.x) * (newZoom / cam.zoom);
  cam.y = e.clientY - (e.clientY - cam.y) * (newZoom / cam.zoom);
  cam.zoom = newZoom;
}, { passive: false });
// === توفير البطارية ومنع سخونة الهاتف ===
(function() {
  const origRAF = window.requestAnimationFrame;
  let lastFrameTime = 0;
  const minFrameDelay = 1000 / 40; // 40 إطار/ثانية ناعمة وتوفر 33% من البطارية

  window.requestAnimationFrame = function(cb) {
    return origRAF.call(window, function(now) {
      // إيقاف الرسم تماماً عند إطفاء الشاشة أو الخروج من اللعبة
            if (document.hidden && !netActive) {
        setTimeout(() => window.requestAnimationFrame(cb), 250);
        return;
      }
      if (now - lastFrameTime >= minFrameDelay) {
        lastFrameTime = now;
        cb(now);
      } else {
        window.requestAnimationFrame(cb);
      }
    });
  };
})();
