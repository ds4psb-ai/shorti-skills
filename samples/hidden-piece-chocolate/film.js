// 원본의 시계(clock.json) 그대로, 초콜릿 대신 모약과로 다시 찍은 트릭.
// A new version of one hit's trick on the hit's own clock: clock.json holds every slide of its 16 pieces, with its
// milliseconds. Change HANDLE, the colours or drawPiece(), or put your product's photo in as product.png
// (python3 code-film/kit.py cut photo.jpg --cm WxHxD), and render: the same trick, with your thing.
//   KICK   0:09  오른손 밑에 숨긴 한 조각이 몰래 들어간다 (a sixteenth piece slips in from under the right hand)
//   WHO    pieces: 모약과 15 + 숨긴 1 · hands: yours · place: a walnut table by a window, tea beside
//   LOOP   the last frame is the first frame again

const HANDLE = '@내계정';
const film = { seconds: 17.133, fps: 60, size: '9:16', kick: 9.0, cuts: [], lang: 'ko' };

// Where the hit's paper stands on screen (clock.frames), and a clock place [x, deep] on it. deep 0 is the near edge.
const PAPER = { x: 49, y: 307, w: 982, h: 1229 };
const at = (x, deep) => [PAPER.x + x * PAPER.w, PAPER.y + (1 - deep) * PAPER.h];
const CELL = { w: 197, h: 184 }, SIZE = { w: 184, h: 172 };
const COLS = [0.3, 0.5, 0.7], ROWS = [0.82, 0.67, 0.52, 0.37, 0.22];
const SPARE = [at(0.43, 0.5)[0], 214]; // «위쪽에 따로 올려두기»: the piece taken out waits above the paper
const REST = { left: [-190, 2090], right: [1330, 1830] }; // hands wait off screen
const ARM = { left: [-330, 2300], right: [1560, 2060] }; // where each forearm comes from

let product = null, tracks, hands;

// Every piece's way through the film, read from the clock's moves: [{ from, to, a, b, lift }] per piece
function plan() {
  const start = {};
  let n = 2;
  for (const deep of ROWS) for (const x of COLS) start['bite ' + n++] = at(x, deep);
  const pos = { ...start };
  const tracks = Object.fromEntries(Object.keys(start).map((id) => [id, []]));
  tracks['bite 1'] = [];
  const hands = { left: [], right: [] };
  for (const m of K.clock.moves.rows) {
    const id = m.what, from = m.from_ms / 1000, to = m.to_ms / 1000;
    if (!id || !tracks[id]) continue;
    let b;
    if (m.how === 'take') b = [540, 880];
    else if (m.to && m.to.x > 1.2) b = [1420, 820];
    else if (id === 'bite 9' && from < 2) b = SPARE;
    else b = at(m.to.x, m.to.deep);
    const a = pos[id] || null;
    const lift = m.how === 'take' || m.how === 'put' || (id === 'bite 9') ? 1 : 0.3;
    tracks[id].push({ from, to, a, b, lift, how: m.how });
    pos[id] = b;
    if (m.hand) hands[m.hand].push({ from, to, id });
  }
  // the tap before the spare leaves: it hangs over the full grid a moment
  const spare = tracks['bite 9'];
  const take = spare.find((s) => s.how === 'take'), out = spare.find((s) => s.from > take.to);
  if (take && out) out.a = take.b;
  return { start, tracks, hands };
}

const ease = (t, a, b) => K.p(t, a, b, K.ease.inOut);
const lerp = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];

// A piece at second t: where it is and how high it is held
function pieceAt(id, t) {
  let here = plan0.start[id] || null, lift = 0;
  for (const s of plan0.tracks[id]) {
    if (t < s.from) break;
    if (t >= s.to) { here = s.b; continue; }
    const p = ease(t, s.from, s.to);
    return { xy: lerp(s.a || here || s.b, s.b, p), lift: s.lift * Math.sin(Math.PI * p) };
  }
  if (id === 'bite 9' && t > 15.9 && t < 16.34) lift = 0.9;
  return here ? { xy: here, lift } : null;
}

// A hand's fingertips at second t, from the pieces it moves; it waits off screen when it has nothing to do
function handAt(side, t) {
  const list = plan0.hands[side];
  const active = list.filter((m) => t >= m.from && t <= m.to);
  if (active.length) {
    const pts = active.map((m) => pieceAt(m.id, t).xy);
    return [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  }
  const prev = [...list].reverse().find((m) => m.to < t), next = list.find((m) => m.from > t);
  const a = prev ? pieceAt(prev.id, prev.to).xy : REST[side];
  const b = next ? pieceAt(next.id, next.from).xy : REST[side];
  if (prev && next && next.from - prev.to < 0.9) return lerp(a, b, ease(t, prev.to, next.from));
  if (next && next.from - t < 0.5) return lerp(REST[side], b, ease(t, next.from - 0.5, next.from));
  if (prev && t - prev.to < 0.5) return lerp(a, REST[side], ease(t, prev.to, prev.to + 0.5));
  return REST[side];
}

// The sixteenth piece rides under the right palm until the kick, a corner of it showing
const HIDE_FROM = 7.4, DROP = 9.017, DOWN = 9.518;
function underPalm(t) {
  const tip = handAt('right', t), [ax, ay] = ARM.right, d = Math.hypot(ax - tip[0], ay - tip[1]) || 1;
  return [tip[0] + ((ax - tip[0]) / d) * 128, tip[1] + ((ay - tip[1]) / d) * 128];
}
function hiddenAt(t) {
  if (t < HIDE_FROM) return null;
  if (t < DROP) return { xy: underPalm(t), lift: 0.55 };
  if (t < DOWN) return { xy: lerp(underPalm(DROP), at(0.9, 0.22), ease(t, DROP, DOWN)), lift: 0.3 * (1 - ease(t, DROP, DOWN)) };
  return pieceAt('bite 1', t);
}

let plan0;
film.setup = async () => {
  product = await K.product('product.png').catch(() => null);
  plan0 = plan();
};

film.draw = (t) => {
  K.look({ warm: 0.08, contrast: 1.05, vignette: 0.22, grain: 0.04 });
  table();
  paper();
  const ids = Object.keys(plan0.start);
  // resting pieces first, then the ones in the air, so a moving piece passes over the others
  const now = ids.map((id) => ({ id, ...pieceAt(id, t) })).sort((a, b) => a.lift - b.lift || a.xy[1] - b.xy[1]);
  for (const p of now) piece(p.xy, p.lift, +p.id.split(' ')[1]);
  const hidden = hiddenAt(t);
  if (hidden) piece(hidden.xy, hidden.lift, 1);
  for (const side of ['left', 'right']) hand(side, handAt(side, t));
  K.text(HANDLE, { x: 232, y: 376, size: 50, face: 'hand', color: '#7b6f63', under: true }); // where the hit keeps its handle
};

function table() {
  K.fill(K.rect(-40, -40, 1160, 2000), '#4a2c1c', { grain: 'wood', amount: 0.75, size: 1.5, light: [260, 120, 1100, 0.55, '#ffd9a8'], dark: 0.55 });
  teacup(905, 1750);
  leaf(980, 150, 2.5);
  leaf(905, 105, 1.9);
}
function teacup(x, y) {
  const g = K.g;
  K.shadow(() => g.fill(circle(x, y, 150)), { dx: 20, dy: 30, blur: 36, alpha: 0.45 });
  g.fillStyle = '#e9e4da'; g.fill(circle(x, y, 150));
  g.fillStyle = '#d8d1c4'; g.fill(circle(x, y, 118));
  g.fillStyle = '#b9772c'; g.fill(circle(x, y, 96));
  K.glow(x - 30, y - 36, 80, '#ffe1a6', 0.55);
}
function leaf(x, y, rot) {
  const g = K.g;
  g.save(); g.translate(x, y); g.rotate(rot);
  const p = new Path2D(); p.moveTo(0, -110); p.quadraticCurveTo(78, -20, 0, 110); p.quadraticCurveTo(-78, -20, 0, -110);
  K.shadow(() => g.fill(p), { dx: 12, dy: 18, blur: 18, alpha: 0.35 });
  g.fillStyle = '#b4542b'; g.fill(p);
  g.strokeStyle = '#e29a5c'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -92); g.lineTo(0, 124); g.stroke();
  g.restore();
}
function circle(x, y, r) { const p = new Path2D(); p.arc(x, y, r, 0, K.TAU); return p; }

function paper() {
  const g = K.g;
  g.save(); g.translate(540, 920); g.rotate(-0.012); g.translate(-540, -920);
  const sheet = K.rect(PAPER.x, PAPER.y, PAPER.w, PAPER.h, 6);
  K.shadow(() => g.fill(sheet), { dx: 18, dy: 28, blur: 40, alpha: 0.45 });
  K.fill(sheet, '#f4efe4', { grain: 'paper', amount: 0.6, light: [200, 360, 900, 0.5, '#fffaf0'], dark: 0.12 });
  // the pencil grid, hatched where nothing lies on it
  g.strokeStyle = 'rgba(92,82,70,.55)'; g.lineWidth = 3.2;
  for (const deep of ROWS) for (const x of COLS) {
    const [cx, cy] = at(x, deep), l = cx - CELL.w / 2 + 3, top = cy - CELL.h / 2 + 3, w = CELL.w - 6, h = CELL.h - 6;
    g.strokeRect(l, top, w, h);
    g.save(); g.beginPath(); g.rect(l, top, w, h); g.clip(); g.globalAlpha = 0.38; g.lineWidth = 2.2;
    for (let k = -h; k < w; k += 17) { g.beginPath(); g.moveTo(l + k, top + h); g.lineTo(l + k + h, top); g.stroke(); }
    g.restore();
  }
  g.restore();
}

// One piece. With product.png beside the film, the pieces are their product.
function piece([x, y], lift, n) {
  const g = K.g, s = 1 + 0.07 * lift, w = SIZE.w * s, h = SIZE.h * s;
  g.save(); g.translate(x, y - 18 * lift); g.rotate((K.rnd('tilt', n) - 0.5) * 0.035);
  const body = K.rect(-w / 2, -h / 2, w, h, 20);
  K.shadow(() => g.fill(body), { dx: 7 + 22 * lift, dy: 12 + 34 * lift, blur: 12 + 26 * lift, alpha: 0.42 });
  if (product) {
    g.fillStyle = '#fff8ee'; g.fill(body);
    product.draw({ x: 0, y: 0, anchor: 'middle', w: Math.min(w * 0.92, (h * 0.92) / product.ratio), shadow: false });
  } else drawPiece(g, w, h, n);
  g.restore();
}
// 모약과: a square of fried, honeyed pastry with its layers, a pine nut and a few sesame seeds
function drawPiece(g, w, h, n) {
  const body = K.rect(-w / 2, -h / 2, w, h, 20);
  K.fill(body, '#c9812f', { grain: 'paper', amount: 0.55, light: [-w * 0.35, -h * 0.4, w, 0.75, '#ffd38a'], dark: 0.35 });
  g.strokeStyle = 'rgba(110,56,14,.55)'; g.lineWidth = 5; g.stroke(K.rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 14));
  g.strokeStyle = 'rgba(255,214,140,.55)'; g.lineWidth = 4; g.stroke(K.rect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 10));
  // the pine nut
  g.save(); g.rotate(-0.7 + (K.rnd('nut', n) - 0.5)); g.fillStyle = '#f6e3b4';
  g.beginPath(); g.ellipse(0, 0, 25, 11, 0, 0, K.TAU); g.fill(); g.fillStyle = 'rgba(160,110,40,.45)'; g.beginPath(); g.ellipse(15, 2, 7, 4, 0, 0, K.TAU); g.fill(); g.restore();
  g.fillStyle = '#f9ecc9';
  for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse((K.rnd('sx' + n, i) - 0.5) * (w - 64), (K.rnd('sy' + n, i) - 0.5) * (h - 64), 5, 3, K.rnd('sr' + n, i) * 3, 0, K.TAU); g.fill(); }
  K.glow(-w * 0.22, -h * 0.26, 54, '#fff1cf', 0.5); // the honey's shine
}

// A hand seen from above: the index finger touches the piece, the forearm runs off to ARM[side]
function hand(side, point) {
  const g = K.g, [ax, ay] = ARM[side], d = Math.hypot(ax - point[0], ay - point[1]) || 1;
  const tip = [point[0] + ((ax - point[0]) / d) * 44, point[1] + ((ay - point[1]) / d) * 44]; // on the near edge, so the piece still shows
  if (tip[0] > 1200 || tip[0] < -140 || tip[1] > 2000) return;
  const angle = Math.atan2(ay - tip[1], ax - tip[0]) - Math.PI / 2;
  const skin = '#e6a982', edge = 'rgba(140,72,42,.34)';
  g.save(); g.translate(tip[0], tip[1]); g.rotate(angle); g.scale(side === 'left' ? -1 : 1, 1);
  const capsule = (x0, y0, x1, y1, r0, r1) => {
    const a = Math.atan2(y1 - y0, x1 - x0), p = new Path2D();
    p.arc(x1, y1, r1, a - Math.PI / 2, a + Math.PI / 2); p.arc(x0, y0, r0, a + Math.PI / 2, a - Math.PI / 2); p.closePath(); return p;
  };
  const arm = new Path2D(); arm.moveTo(-34, 262); arm.bezierCurveTo(-30, 330, -52, 420, -70, 520); arm.lineTo(-100, d + 260); arm.lineTo(190, d + 260); arm.lineTo(150, 520); arm.bezierCurveTo(132, 420, 130, 330, 140, 262); arm.closePath();
  const palm = new Path2D(); palm.moveTo(-28, 190); palm.quadraticCurveTo(48, 150, 146, 232); palm.quadraticCurveTo(176, 320, 128, 372); palm.quadraticCurveTo(50, 408, -26, 360); palm.quadraticCurveTo(-58, 280, -28, 190); palm.closePath();
  const fingers = [capsule(126, 262, 150, 116, 27, 20), capsule(90, 232, 104, 50, 31, 23), capsule(46, 218, 50, 10, 33, 25), capsule(0, 222, 0, 0, 32, 25)];
  const thumb = capsule(-8, 330, -88, 176, 42, 27);
  const whole = new Path2D(); for (const p of [arm, palm, ...fingers, thumb]) whole.addPath(p);
  K.shadow(() => { g.fillStyle = skin; g.fill(whole, 'nonzero'); }, { dx: 24, dy: 36, blur: 30, alpha: 0.38 });
  g.fillStyle = skin; g.fill(arm); g.fill(thumb); g.strokeStyle = edge; g.lineWidth = 3; g.stroke(thumb); g.fill(palm);
  for (const f of fingers) { g.fillStyle = skin; g.fill(f); g.strokeStyle = edge; g.lineWidth = 3; g.stroke(f); }
  g.save(); g.clip(whole, 'nonzero'); K.glow(-6, 90, 200, '#ffdcc2', 0.55); K.shade(170, 340, 280, 0.3, { color: '#7a3d22' }); K.shade(46, 245, 90, 0.12, { color: '#a4502c' }); g.restore();
  // nails
  for (const [x, y, rx, ry, rot] of [[0, 4, 12, 18, 0], [50, 15, 12, 18, 0.02], [103, 56, 11, 16, 0.08], [148, 122, 9, 13, 0.16], [-84, 183, 13, 18, -0.45]]) {
    g.fillStyle = '#f0c3b0'; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, K.TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x - rx * 0.3, y - ry * 0.35, rx * 0.3, ry * 0.35, rot, 0, K.TAU); g.fill();
  }
  // the sleeve
  const sleeve = new Path2D(); sleeve.moveTo(-84, 474); sleeve.quadraticCurveTo(40, 446, 166, 474); sleeve.lineTo(216, d + 280); sleeve.lineTo(-132, d + 280); sleeve.closePath();
  K.shadow(() => g.fill(sleeve), { dx: 10, dy: 14, blur: 20, alpha: 0.35 });
  K.fill(sleeve, '#2f4858', { grain: 'linen', amount: 0.5, light: [-40, 480, 420, 0.5, '#7ea0b4'], dark: 0.4 });
  g.restore();
}

film.sound = (s) => {
  // its own beat at the hit's tempo (the hit's song is not used), a tick as a piece starts to move, a knock as it lands
  s.groove(0, film.seconds, { bpm: K.clock.beats.bpm, style: 'soft', gain: 0.35 });
  for (const m of K.clock.moves.rows) if (m.what) { s.rustle(m.from_ms / 1000, { len: 0.18, gain: 0.22 }); s.knock(m.to_ms / 1000, { gain: 0.28, pitch: 1.5 }); }
  s.pop(DROP, { gain: 0.8 });
  s.chime(15.75, { gain: 0.3 });
};
