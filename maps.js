// === maps.js: مكتبة الأعلام الـ 24 والخرائط التسع HD (1200x1600) ===
const MAP_W = 1200, MAP_H = 1600, SEA = 0, LAND = 1;
const SCALE_X = MAP_W / 720, SCALE_Y = MAP_H / 960;

let mapGrid = new Uint8Array(MAP_W * MAP_H);
let ownerGrid = new Int16Array(MAP_W * MAP_H);
let totalLandTiles = 0;

let mapCanvas = document.createElement('canvas');
mapCanvas.width = MAP_W;
mapCanvas.height = MAP_H;
let mapCtx = mapCanvas.getContext('2d');

let baseImgData = null, liveImgData = null, liveBuf32 = null, baseBuf32 = null;
let dirtyMinX = 0, dirtyMinY = 0, dirtyMaxX = MAP_W - 1, dirtyMaxY = MAP_H - 1, hasDirtyTiles = true;

function markTileDirty(x, y) {
  if (x - 1 < dirtyMinX) dirtyMinX = Math.max(0, x - 1);
  if (x + 1 > dirtyMaxX) dirtyMaxX = Math.min(MAP_W - 1, x + 1);
  if (y - 1 < dirtyMinY) dirtyMinY = Math.max(0, y - 1);
  if (y + 1 > dirtyMaxY) dirtyMaxY = Math.min(MAP_H - 1, y + 1);
  hasDirtyTiles = true;
}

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
  AZ: { t: 'h3', c: ['#00b5e2', '#ef3340', '#509e2f'], s: '#ffffff' },
  CIR: { t: 'cir', c: ['#006a38', '#f1c40f'] },
  KB: { t: 'kb', c: ['#0072ce', '#ffffff', '#009b3a'] },
  KC: { t: 'kc', c: ['#0072ce', '#009b3a', '#e30a17'] }
};

function renderFlagToCanvas(cvs, code) {
  const f = FLAGS_DATA[code];
  if (!f || !cvs) return;
  const w = cvs.width, h = cvs.height, g = cvs.getContext('2d');
  g.clearRect(0, 0, w, h);
  if (f.t === 'cir' || f.t === 'kb' || f.t === 'kc') {
    if (f.t === 'cir') {
      g.fillStyle = f.c[0];
      g.fillRect(0, 0, w, h);
      g.fillStyle = f.c[1];
      // رسم قوس الـ 9 نجوم العليا و3 نجوم أفقية
      for (let i = 0; i < 9; i++) {
        const ang = Math.PI + (Math.PI * (i + 1)) / 10;
        const sx = w * 0.5 + Math.cos(ang) * (w * 0.34);
        const sy = h * 0.52 + Math.sin(ang) * (h * 0.34);
        g.beginPath(); g.arc(sx, sy, Math.max(0.8, h * 0.045), 0, Math.PI * 2); g.fill();
      }
      [0.36, 0.5, 0.64].forEach(rx => {
        g.beginPath(); g.arc(w * rx, h * 0.52, Math.max(0.8, h * 0.045), 0, Math.PI * 2); g.fill();
      });
      // رسم 3 أسهم متقاطعة في المنتصف والأسفل
      g.strokeStyle = f.c[1];
      g.lineWidth = Math.max(0.9, h * 0.055);
      [[-0.22, 0.85, 0.22, 0.58], [0.22, 0.85, -0.22, 0.58], [0, 0.9, 0, 0.54]].forEach(a => {
        g.beginPath();
        g.moveTo(w * (0.5 + a[0]), h * a[1]);
        g.lineTo(w * (0.5 + a[2]), h * a[3]);
        g.stroke();
      });
    } else if (f.t === 'kb') {
      g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h / 3);
      g.fillStyle = f.c[1]; g.fillRect(0, h / 3, w, h / 3);
      g.fillStyle = f.c[2]; g.fillRect(0, (h * 2) / 3, w, h / 3);
      // دائرة جبل إلبروس في المنتصف
      g.fillStyle = f.c[0];
      g.beginPath(); g.arc(w / 2, h / 2, h * 0.14, Math.PI, 0); g.fill();
      g.fillStyle = f.c[2];
      g.beginPath(); g.arc(w / 2, h / 2, h * 0.14, 0, Math.PI); g.fill();
    } else if (f.t === 'kc') {
      g.fillStyle = f.c[0]; g.fillRect(0, 0, w, h / 3);
      g.fillStyle = f.c[1]; g.fillRect(0, h / 3, w, h / 3);
      g.fillStyle = f.c[2]; g.fillRect(0, (h * 2) / 3, w, h / 3);
      // قرص الشمس الذهبي
      g.fillStyle = '#f1c40f';
      g.beginPath(); g.arc(w / 2, h / 2, h * 0.13, 0, Math.PI * 2); g.fill();
    }
  } else if (f.t === 'h3' || f.t === 'tri' || f.t === 'sy' || f.t === 'ae' || f.t === 'kw') {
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
const FLAG_DATA_URLS = {};

function getFlagDataUrl(code) {
  if (!FLAGS_DATA[code]) return '';
  if (!FLAG_DATA_URLS[code]) {
    const c = document.createElement('canvas');
    c.width = 36; c.height = 24;
    renderFlagToCanvas(c, code);
    FLAG_IMGS[code] = c;
    FLAG_DATA_URLS[code] = c.toDataURL('image/png');
  }
  return FLAG_DATA_URLS[code];
}

Object.keys(FLAGS_DATA).forEach(code => getFlagDataUrl(code));

function pList(str) { return str.split(',').map(Number); }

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

const HD_CONTINENTS = {
  na: [
    pList('65,310,130,260,210,255,275,295,335,285,410,275,485,290,565,280,635,315,675,380,645,455,665,510,735,495,775,415,825,395,885,435,935,495,985,545,1035,575,1015,625,955,635,915,675,885,735,845,785,795,835,765,895,755,955,725,965,705,915,675,885,615,885,565,915,535,975,555,1035,595,1065,635,1055,655,1085,615,1125,575,1145,625,1185,685,1225,735,1265,775,1295,755,1315,705,1295,645,1255,585,1205,515,1145,455,1065,415,975,385,885,355,805,315,735,285,645,265,545,235,455,195,415,135,435,85,405,55,355'),
    pList('845,95,965,75,1085,95,1135,165,1105,265,1035,345,955,385,895,355,855,275,825,175'),
    pList('665,175,755,165,805,225,785,315,715,345,655,285'),
    pList('515,145,615,135,635,215,545,235'),
    pList('395,165,485,155,495,225,405,235'),
    pList('755,1035,845,1045,885,1075,815,1085,745,1065'),
    pList('905,1085,965,1085,975,1115,905,1115'),
    pList('825,1115,865,1115,865,1135,825,1135'),
    pList('365,875,395,885,425,985,405,1005,375,925')
  ],
  sa: [
    pList('365,145,445,125,535,145,625,185,715,235,815,285,915,345,995,415,1035,495,1015,585,965,675,915,755,855,835,785,915,725,995,675,1085,635,1175,605,1265,585,1355,565,1435,515,1465,465,1435,435,1355,415,1255,395,1145,375,1025,355,905,335,785,305,675,275,575,255,475,265,375,295,285,325,205'),
    pList('485,1475,555,1475,565,1515,495,1515'),
    pList('645,1415,695,1410,695,1435,645,1435'),
    pList('135,455,165,455,165,485,135,485')
  ],
  af: [
    pList('385,115,485,105,575,125,655,155,745,165,815,175,855,245,895,335,945,425,1015,475,1085,485,1055,575,995,665,935,755,895,845,875,935,845,1035,795,1135,735,1235,675,1325,615,1395,555,1415,505,1365,475,1265,455,1155,445,1035,435,915,415,795,375,715,295,695,205,685,135,645,105,565,115,465,155,365,215,275,285,195,335,145'),
    pList('945,1025,995,1005,1025,1065,1005,1175,965,1255,925,1235,915,1135'),
    pList('145,275,185,270,185,290,145,290'),
    pList('1105,465,1145,465,1145,480,1105,480'),
    pList('895,975,920,975,920,995,895,995')
  ],
  ant: [
    pList('315,285,375,215,415,245,395,335,375,415,425,445,495,415,575,365,665,335,765,335,865,365,955,415,1035,485,1085,575,1115,675,1115,785,1085,895,1035,995,965,1085,875,1155,775,1195,665,1205,565,1175,495,1115,455,1035,415,985,345,1015,265,1005,195,945,155,855,145,755,165,655,205,565,255,485,285,395'),
    pList('345,165,395,155,405,180,355,190'),
    pList('445,175,485,170,485,190,445,190'),
    pList('185,1035,245,1035,245,1065,185,1065'),
    pList('565,1225,605,1225,605,1255,565,1255')
  ]
};

function drawPolygon(pts, sx = 1, sy = 1) {
  if (!pts || pts.length < 4) return;
  mapCtx.beginPath();
  mapCtx.moveTo(pts[0] * sx, pts[1] * sy);
  for (let i = 2; i < pts.length; i += 2) mapCtx.lineTo(pts[i] * sx, pts[i + 1] * sy);
  mapCtx.closePath();
  mapCtx.fill();
}

function generateMap() {
  mapGrid.fill(SEA);
  ownerGrid.fill(0);
  totalLandTiles = 0;

  mapCtx.fillStyle = '#081b2e';
  mapCtx.fillRect(0, 0, MAP_W, MAP_H);
  mapCtx.fillStyle = '#ffffff';
  mapCtx.lineJoin = 'round';

  if (HD_CONTINENTS[selectedMapType]) {
    for (let pts of HD_CONTINENTS[selectedMapType]) drawPolygon(pts, 1, 1);
  } else {
    const list = REAL_MAPS[selectedMapType] || REAL_MAPS.mediterranean;
    for (let pts of list) drawPolygon(pts, SCALE_X, SCALE_Y);
    if (selectedMapType === 'caucasia') {
      mapCtx.fillStyle = '#081b2e';
      drawPolygon(pList('0,290,230,330,250,560,0,580'), SCALE_X, SCALE_Y);
      drawPolygon(pList('530,220,720,240,720,740,545,710,515,490'), SCALE_X, SCALE_Y);
    }
  }

  const raw = mapCtx.getImageData(0, 0, MAP_W, MAP_H).data;
  baseImgData = mapCtx.createImageData(MAP_W, MAP_H);
  liveImgData = mapCtx.createImageData(MAP_W, MAP_H);
  const data = baseImgData.data;

  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      const idx = y * MAP_W + x, p = idx * 4, isLand = raw[p] > 200;
      const ridge = (Math.sin(x * 0.015 + y * 0.011) + Math.cos(x * 0.009 - y * 0.017)) * 8;
      if (!isLand) {
        mapGrid[idx] = SEA;
        const nearLand = (x > 5 && raw[(idx - 5) * 4] > 200) || (x < MAP_W - 6 && raw[(idx + 5) * 4] > 200) ||
                         (y > 5 && raw[(idx - MAP_W * 5) * 4] > 200) || (y < MAP_H - 6 && raw[(idx + MAP_W * 5) * 4] > 200);
        data[p] = nearLand ? 24 : 10;
        data[p + 1] = nearLand ? 78 : 32;
        data[p + 2] = nearLand ? 118 : 56;
      } else {
        mapGrid[idx] = LAND;
        totalLandTiles++;
        const isCoast = (x > 1 && raw[(idx - 1) * 4] < 200) || (x < MAP_W - 2 && raw[(idx + 1) * 4] < 200) ||
                        (y > 1 && raw[(idx - MAP_W) * 4] < 200) || (y < MAP_H - 2 && raw[(idx + MAP_W) * 4] < 200);
        if (isCoast) {
          data[p] = selectedMapType === 'ant' ? 165 : 138;
          data[p + 1] = selectedMapType === 'ant' ? 195 : 128;
          data[p + 2] = selectedMapType === 'ant' ? 215 : 96;
        } else if (selectedMapType === 'ant') {
          data[p] = Math.min(250, 218 + ridge);
          data[p + 1] = Math.min(255, 234 + ridge);
          data[p + 2] = Math.min(255, 246 + ridge);
        } else if (selectedMapType === 'af') {
          const waveY = 660 + Math.sin(x * 0.012) * 55 + Math.cos(x * 0.025) * 25;
          const blend = Math.max(0, Math.min(1, (y - (waveY - 75)) / 150));
          data[p] = ((204 * (1 - blend) + 62 * blend) + ridge) | 0;
          data[p + 1] = ((174 * (1 - blend) + 114 * blend) + ridge) | 0;
          data[p + 2] = (116 * (1 - blend) + 58 * blend) | 0;
        } else if (selectedMapType === 'arab') {
          const isFertile = (y < 640 && x > 630 && x < 800) || (y > 625 && y < 740 && x > 640 && x < 685);
          data[p] = (isFertile ? 68 : 204) + ridge;
          data[p + 1] = (isFertile ? 118 : 174) + ridge;
          data[p + 2] = isFertile ? 62 : 116;
        } else {
          data[p] = 56 + ridge;
          data[p + 1] = 108 + ridge;
          data[p + 2] = 62;
        }
      }
      data[p + 3] = 255;
    }
  }

  liveImgData.data.set(data);
  baseBuf32 = new Uint32Array(baseImgData.data.buffer);
  liveBuf32 = new Uint32Array(liveImgData.data.buffer);
  mapCtx.putImageData(liveImgData, 0, 0);
  dirtyMinX = 0; dirtyMinY = 0; dirtyMaxX = MAP_W - 1; dirtyMaxY = MAP_H - 1; hasDirtyTiles = true;
}

function updateMapVisuals() {
  if (!baseBuf32 || !liveBuf32 || !hasDirtyTiles) return;
  const minX = dirtyMinX, maxX = dirtyMaxX, minY = dirtyMinY, maxY = dirtyMaxY;
  if (minX > maxX || minY > maxY) { hasDirtyTiles = false; return; }

  for (let y = minY; y <= maxY; y++) {
    const rowOffset = y * MAP_W;
    for (let x = minX; x <= maxX; x++) {
      const idx = rowOffset + x, own = ownerGrid[idx];
      if (own === 0) {
        liveBuf32[idx] = baseBuf32[idx];
      } else {
        const f = factionMap.get(own);
        if (!f) continue;
        const isBorder = (x > 0 && ownerGrid[idx - 1] !== own && mapGrid[idx - 1] === LAND) ||
                         (x < MAP_W - 1 && ownerGrid[idx + 1] !== own && mapGrid[idx + 1] === LAND) ||
                         (y > 0 && ownerGrid[idx - MAP_W] !== own && mapGrid[idx - MAP_W] === LAND) ||
                         (y < MAP_H - 1 && ownerGrid[idx + MAP_W] !== own && mapGrid[idx + MAP_W] === LAND);
        const isCoast = (x > 0 && mapGrid[idx - 1] === SEA) || (x < MAP_W - 1 && mapGrid[idx + 1] === SEA) ||
                        (y > 0 && mapGrid[idx - MAP_W] === SEA) || (y < MAP_H - 1 && mapGrid[idx + MAP_W] === SEA);
        let r, g, b;
        if (isBorder || isCoast) {
          r = (f.rgb.r * 0.42) | 0;
          g = (f.rgb.g * 0.42) | 0;
          b = (f.rgb.b * 0.42) | 0;
        } else {
          const bc = baseBuf32[idx];
          r = ((bc & 255) * 0.35 + f.rgb.r * 0.65) | 0;
          g = (((bc >> 8) & 255) * 0.35 + f.rgb.g * 0.65) | 0;
          b = (((bc >> 16) & 255) * 0.35 + f.rgb.b * 0.65) | 0;
        }
        liveBuf32[idx] = (255 << 24) | (b << 16) | (g << 8) | r;
      }
    }
  }
  mapCtx.putImageData(liveImgData, 0, 0, minX, minY, maxX - minX + 1, maxY - minY + 1);
  dirtyMinX = MAP_W; dirtyMinY = MAP_H; dirtyMaxX = 0; dirtyMaxY = 0; hasDirtyTiles = false;
}