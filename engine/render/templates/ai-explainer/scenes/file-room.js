// Scene "file-room" (full frame, one beat per mode; promoted to the library from the 2026-12-05 "AI hacking tool
// likely got into government networks" explainer). A government records breach told with cartoon objects: a faceless red-eyed AI drone (the
// hacking tool) slips into a night records hall and beams manila folders out of filing cabinets. Agencies appear only
// as plain-text plates on generic columned buildings (no seals, no logos); suspects are a faceless hooded figure with
// a "?" (attribution stays hedged on screen); people are generic kit cartoons. Metaphor only, no exploit steps.
// Fits: government / company breaches by (AI) hacking tools, "a defence tool turned into an attack tool", open-source
// tools anyone can grab, "lowers the bar" beats, "who did it: likely / denied" caveats.
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or numbers (scene seconds); without
// them, fractions of the beat:
//   hook     cold open: the drone already hovers under an open ceiling vent, folders stream up its beam from open
//            drawers at frame 0, alarm light sweeps; `tag` pill, `plate` wall sign, `stamp` (cross) lands ~1.1 s.
//   story    night street of up to 3 columned buildings (`orgs` [{text, cue}]); a newspaper card (`paper`, `date`,
//            paperCue); a hooded suspect + "?" with `who` and `whoTag` pills (whoCue / likelyCue); on each org's cue the
//            drone zips to that building, its windows go red and its plate pops.
//   tool     workbench: a cartoon engineer by a glowing shield gadget named `name`; `when` pill (whenCue), `built` pill +
//            shield check (builtCue); a hooded figure takes it, it turns red and becomes the drone + `flipped` pill
//            (flipCue); on runCue the drone hits a row of small targets one after another.
//   context  records office: left an analyst desk (`system`, `spies`, `month` pills; laptop alert on systemCue); right a
//            server rack `db` goes red (dbCue); then an envelope opens into a `warn` card with `warnText` (warnCue).
//   open     an open crate `box` with drone copies bobbing in it; three hooded figures each grab one (grabCue); a high
//            bar `bar` lowers on two posts + `experts` pill (barCue); drones fly to a row of targets + `many` (manyCue).
//   caveat   calm records hall: verbatim `quote` card + `by` (quoteCue); a vault door `vault` gets a check stamp `ok`
//            (okCue); Q/A `rows` [{q, a, cue}] (<= 2) beside a hooded "?"; `likely` pill at the end.
// Defaults are generic placeholders ("AI tool", "Agency A/B/C", "Newspaper", "DATE", "TOOL", "Agencies", "System",
// "Database", "Warning text", "SECURE", "Quote goes here"); pass the story's names, dates and the attributed wording
// exactly. Params per mode: hook tag, plate, stamp | story orgs, paper, date, who, whoTag | tool name, when, built,
// flipped | context month, spies, system, db, hacked, warn, warnText | open box, bar, experts, many | caveat vault, ok,
// quote, by, rows, likely. Pills slide to stay inside x 135-840; cards are <= 700 px wide and keep their top below
// y 165; Q/A text shrinks to fit its row.
const RED = '#ff5a52';
const MANILA = '#f2c75c', MANILA_D = '#d9a73c';

export default function draw(ctx, t, info) {
  const H = info.helpers, P = info.params || {}, D = info.duration;
  const K = safeKit(H);
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D, at);
  else if (mode === 'story') story(ctx, t, info, H, K, P, D, at);
  else if (mode === 'tool') tool(ctx, t, info, H, K, P, D, at);
  else if (mode === 'context') context(ctx, t, info, H, K, P, D, at);
  else if (mode === 'open') open(ctx, t, info, H, K, P, D, at);
  else caveat(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

function safeKit(H) {
  const K0 = H.kit, K = Object.create(K0);
  Object.defineProperty(K, 'drawLabel', { value: (c, x, y, k, o = {}) => {
    const sz = o.size || 24;
    c.save(); c.font = H.font('ui', sz); c.letterSpacing = '1px';
    const w = c.measureText(String(o.text || '')).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0);
    c.restore();
    K0.drawLabel(c, H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)), y, k, o);
  } });
  return K;
}

// ---------------------------------------------------------------- settings
function hall(ctx, H, K, t, o = {}) {
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: o.floorY || 940, wall: o.wall || '#262a4a', wallS: '#1f2244' });
  // faint wall panelling
  ctx.save(); ctx.strokeStyle = 'rgba(160,180,255,0.06)'; ctx.lineWidth = 3;
  for (let x = 60; x < 1080; x += 160) { ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x, (o.floorY || 940) - 10); ctx.stroke(); }
  ctx.restore();
}

function cabinet(ctx, H, x, feet, s, o = {}) {
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 80, 12, 0, 0, Math.PI * 2); ctx.fill();
  H.roundRect(ctx, -70, -330, 140, 326, 10); ctx.fillStyle = o.body || '#56608a'; ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(40, -330, 30, 326);
  for (let d = 0; d < 4; d++) {
    const out = (o.open && o.open[d]) || 0;            // 0..1 how far this drawer is pulled
    const y = -318 + d * 80;
    if (out > 0) {
      // drawer box sticking out (drawn below the front)
      ctx.fillStyle = '#3b4268'; ctx.fillRect(-58, y + 70 - 10, 116, 10 + out * 18);
      ctx.fillStyle = MANILA; for (let f = 0; f < 4; f++) ctx.fillRect(-50 + f * 26, y - 6 - out * 6 + (f % 2) * 4, 20, 14);
    }
    const dy = out * 22;
    H.roundRect(ctx, -60, y + dy, 120, 70, 6); ctx.fillStyle = out > 0 ? (o.alarm ? '#8a6a8a' : '#7a84aa') : '#6c769c'; ctx.fill();
    H.roundRect(ctx, -22, y + 26 + dy, 44, 10, 5); ctx.fillStyle = '#c3c9dc'; ctx.fill();
    H.roundRect(ctx, -16, y + 10 + dy, 32, 12, 3); ctx.fillStyle = '#e9ecf5'; ctx.fill();
  }
  ctx.restore();
}

function folder(ctx, H, x, y, s, rot, col = MANILA) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -46, -40, 40, 16, 5); ctx.fillStyle = MANILA_D; ctx.fill();
  H.roundRect(ctx, -46, -30, 92, 64, 7); ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = '#f7f1df'; ctx.fillRect(-36, -22, 72, 8);
  ctx.fillStyle = 'rgba(80,60,20,0.35)'; for (let i = 0; i < 3; i++) ctx.fillRect(-32, -4 + i * 11, 56 - i * 12, 5);
  ctx.restore();
}

function beam(ctx, H, x, y, x1, y1, w0, w1, a) {
  ctx.save();
  const g = ctx.createLinearGradient(x, y, x1, y1);
  g.addColorStop(0, H.rgba(RED, 0.42 * a)); g.addColorStop(1, H.rgba(RED, 0.05 * a));
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(x - w0, y); ctx.lineTo(x + w0, y); ctx.lineTo(x1 + w1, y1); ctx.lineTo(x1 - w1, y1); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function govBuilding(ctx, H, K, x, gy, s, o = {}) {
  const t = o.t || 0, alarm = o.alarm || 0;
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 300);
  // steps
  ctx.fillStyle = '#8890b0'; ctx.fillRect(-150, -18, 300, 18); ctx.fillStyle = '#9aa2c2'; ctx.fillRect(-135, -34, 270, 16);
  // body
  ctx.fillStyle = '#c9cfe4'; ctx.fillRect(-125, -250, 250, 216);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(70, -250, 55, 216);
  // columns with dark windows between
  for (let i = 0; i < 5; i++) {
    const cx = -100 + i * 50;
    ctx.fillStyle = '#e6eaf6'; ctx.fillRect(cx - 9, -236, 18, 200);
    if (i < 4) {
      const lit = H.hash(i, Math.floor(t * 3) + (o.seed || 0)) > 0.5;
      const wc = alarm > 0 ? H.mixHex('#2a3050', RED, Math.min(1, alarm) * (lit ? 1 : 0.6)) : (lit ? '#ffe7a8' : '#2a3050');
      H.roundRect(ctx, cx + 13, -206, 24, 60, 4); ctx.fillStyle = wc; ctx.fill();
      H.roundRect(ctx, cx + 13, -130, 24, 60, 4); ctx.fillStyle = wc; ctx.fill();
    }
  }
  // pediment + plate
  ctx.beginPath(); ctx.moveTo(-145, -250); ctx.lineTo(0, -320); ctx.lineTo(145, -250); ctx.closePath(); ctx.fillStyle = '#dfe4f3'; ctx.fill();
  ctx.fillStyle = '#b5bcd6'; ctx.fillRect(-145, -256, 290, 10);
  ctx.restore();
  // alarm light on the roof
  if (alarm > 0) {
    const ax = x, ay = gy - 320 * s - 14;
    const p = 0.5 + 0.5 * Math.sin(t * 12);
    H.glow(ctx, ax, ay, 90, RED, 0.45 * p * Math.min(1, alarm));
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(ax, ay, 12, Math.PI, 0); ctx.fill(); ctx.fillRect(ax - 14, ay, 28, 6);
  }
}

function drone(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0, col = o.col || RED;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
  for (const sx of [-70, 70]) {
    ctx.fillStyle = '#4a5270'; ctx.fillRect(sx - 5, -64, 10, 30);
    const w = 60 * Math.abs(Math.cos(t * 30 + sx));
    H.roundRect(ctx, sx - w, -70, w * 2, 10, 5); ctx.fillStyle = 'rgba(200,210,235,0.75)'; ctx.fill();
  }
  H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.save(); H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.clip(); ctx.fillStyle = '#20253f'; ctx.fillRect(30, -40, 80, 90); ctx.restore();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(160,190,255,0.3)'; H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.stroke();
  H.roundRect(ctx, -60, -16, 120, 40, 20); ctx.fillStyle = '#0a0c18'; ctx.fill();
  const pulse = 0.6 + 0.4 * Math.sin(t * 7);
  H.glow(ctx, 0, 4, 90, col, 0.5 * pulse);
  const blink = ((t + 0.4) % 2.7) < 0.1;
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(-20, 4, 11, blink ? 2 : 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(20, 4, 11, blink ? 2 : 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a5270'; ctx.fillRect(-3, 50, 6, 18);
  ctx.beginPath(); ctx.arc(0, 72, 7, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
}

// faceless hooded cartoon figure, bottom-centre anchored, ~120x260 at scale 1; o.reach 0..1 raises one arm
function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0;
  const bob = o.walk ? -Math.abs(Math.sin(t * 8)) * 6 : Math.sin(t * 1.5) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  K.shadow(ctx, 0, 0, 110);
  const cloak = '#343a5a', cloakS = '#252a44';
  for (const side of [-1, 1]) {
    const sw = o.walk ? Math.sin(t * 8 + (side > 0 ? Math.PI : 0)) * 8 : 0;
    ctx.save(); ctx.translate(side * 14 + sw, -70 + bob);
    H.roundRect(ctx, -9, 0, 18, 66, 8); ctx.fillStyle = '#14162a'; ctx.fill();
    H.roundRect(ctx, -12, 58, 30, 14, 7); ctx.fillStyle = '#0c0d18'; ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, bob);
  // reaching arm (behind the cloak edge, towards -x)
  if (o.reach > 0) {
    const a = -0.3 - o.reach * 1.0;
    ctx.save(); ctx.translate(-40, -150); ctx.rotate(a);
    H.roundRect(ctx, -90, -11, 96, 22, 11); ctx.fillStyle = cloakS; ctx.fill();
    ctx.beginPath(); ctx.arc(-92, 0, 13, 0, Math.PI * 2); ctx.fillStyle = '#14162a'; ctx.fill();
    ctx.restore();
  }
  ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.lineTo(54, -62); ctx.quadraticCurveTo(58, -110, 34, -178); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = cloakS; ctx.fillRect(18, -190, 60, 140); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}

function qmark(ctx, H, K, x, y, size, t, col) {
  ctx.save(); ctx.font = K.font.display(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  ctx.fillText('?', x + Math.sin(t * 3) * 5, y - Math.abs(Math.sin(t * 2.4)) * 10); ctx.restore();
}

function target(ctx, H, x, gy, s, hit, t) {
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 50, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4b5a98'; H.roundRect(ctx, -38, -120, 76, 120, 6); ctx.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const lit = H.hash(r * 2 + c, Math.floor(t * 2) + x) > 0.5;
    ctx.fillStyle = hit > 0 ? H.mixHex(lit ? '#ffe7a8' : '#2a3050', RED, Math.min(1, hit)) : (lit ? '#ffe7a8' : '#2a3050');
    ctx.fillRect(-26 + c * 30, -104 + r * 34, 22, 20);
  }
  ctx.restore();
  if (hit > 0 && hit < 1.2) { H.glow(ctx, x, gy - 60 * s, 90 * s, RED, 0.6 * (1 - hit / 1.2)); }
}

function card(ctx, H, K, x, y, k, o) {
  if (k <= 0) return;
  const w = Math.min(700, o.w || 640), PAD = 28;
  const bodyS = o.size || 40;
  ctx.save();
  const lines = H.wrap(ctx, String(o.text || ''), 'display', bodyS, w - 2 * PAD);
  const h = PAD + (o.head ? 44 : 0) + lines.length * bodyS * 1.18 + (o.by ? 46 : 0) + PAD;
  ctx.translate(x, Math.min(Math.max(y, 165 + h * k / 2), 1540 - h * k / 2)); ctx.scale(k, k);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = 'rgba(244,246,251,0.97)'; ctx.fill();
  ctx.fillStyle = o.bar || info_acc(o); H.roundRect(ctx, -w / 2, -h / 2, 14, h, 7); ctx.fill();
  let y0 = -h / 2 + PAD;
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  if (o.head) { ctx.fillStyle = o.headCol || '#c2362e'; ctx.font = H.font('ui', 28); ctx.fillText(o.head.toUpperCase(), -w / 2 + PAD + 8, y0); y0 += 44; }
  ctx.fillStyle = '#141826'; ctx.font = H.font('display', bodyS);
  const shown = o.typed == null ? 1e9 : o.typed;
  let used = 0;
  lines.forEach((ln, i) => {
    const part = ln.slice(0, Math.max(0, shown - used)); used += ln.length + 1;
    ctx.fillText(part, -w / 2 + PAD + 8, y0 + i * bodyS * 1.18);
  });
  if (o.by) { ctx.fillStyle = '#5a6380'; ctx.font = H.font('ui', 26); ctx.fillText(`— ${o.by}`, -w / 2 + PAD + 8, y0 + lines.length * bodyS * 1.18 + 12); }
  ctx.restore();
}
function info_acc(o) { return o.acc || '#c4ff3a'; }

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent, FY = 940, T = t + 2.0;   // T: the action is already 2 s in at frame 0
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 735 }]);
  hall(ctx, H, K, t, { floorY: FY });
  // ceiling vent (open grille hanging) at the top
  const vx = 487, vy = 420;
  H.roundRect(ctx, vx - 110, vy - 18, 220, 36, 8); ctx.fillStyle = '#0b0c16'; ctx.fill();
  ctx.save(); ctx.translate(vx + 110, vy - 10); ctx.rotate(0.9 + Math.sin(t * 5) * 0.05);
  H.roundRect(ctx, 0, -6, 120, 24, 5); ctx.fillStyle = '#8a92b2'; ctx.fill();
  ctx.fillStyle = '#5d6585'; for (let i = 0; i < 5; i++) ctx.fillRect(10 + i * 22, -2, 10, 16);
  ctx.restore();
  // wall plate
  if (P.plate) K.drawLabel(ctx, 210, 470, K.popIn(t, 0.0, 0.3), { text: P.plate, size: 26 });
  // cabinets, drawers out
  const cabs = [190, 487, 784];
  cabs.forEach((cx, ci) => cabinet(ctx, H, cx, FY + 60, 0.95, { t, alarm: 1,
    open: [0, 1, 2, 3].map((d) => ((ci * 4 + d) % 3 === 0 ? 1 : (ci * 4 + d) % 3 === 1 ? 0.6 : 0)) }));
  // the drone, swaying, beam down to the middle cabinet
  const dx = 487 + Math.sin(t * 1.7) * 14, dy = 575 + Math.sin(t * 2.3) * 8;
  beam(ctx, H, dx, dy + 30, 487, FY - 220, 40, 190, 0.9 + 0.1 * Math.sin(t * 9));
  // folders streaming up the beam from all three cabinets
  for (let i = 0; i < 12; i++) {
    const per = 1.6, ph = ((T + i * (per / 12)) % per) / per;      // 0..1 along its trip
    const src = cabs[i % 3], sy = FY - 250 + (i % 4) * 30;
    const x = H.lerp(src, dx, H.easeInOutCubic(ph)) + Math.sin(ph * 6 + i) * 18;
    const y = H.lerp(sy, dy + 20, H.easeInOutCubic(ph));
    folder(ctx, H, x, y, 0.85 * (1 - ph * 0.6), Math.sin(T * 3 + i) * 0.5);
  }
  drone(ctx, H, K, dx, dy, 0.95, { t, tilt: Math.sin(t * 1.7) * 0.06 });
  // sweeping alarm light (top left)
  const ax = 860, ay = 520, sw = Math.sin(t * 4);
  ctx.save(); ctx.globalAlpha = 0.2; ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(ax, ay);
  ctx.arc(ax, ay, 700, Math.PI * 0.55 + sw * 0.4, Math.PI * 0.75 + sw * 0.4); ctx.closePath(); ctx.fill(); ctx.restore();
  H.glow(ctx, ax, ay, 70, RED, 0.6); ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(ax, ay, 18, 0, Math.PI * 2); ctx.fill();
  K.drawLabel(ctx, 487, 470, K.popIn(t, 0.05, 0.35), { text: P.tag || 'AI tool', size: 30, accent: true, dot: true });
  K.drawStamp(ctx, 487, 905, 1.0, { kind: 'cross', text: P.stamp || 'BREACHED', land: (t - 1.0) / 0.5 });
}

function story(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent, GY = 1010;
  const orgs = (P.orgs && P.orgs.length ? P.orgs : [{ text: 'Agency A' }, { text: 'Agency B' }, { text: 'Agency C' }]).slice(0, 3);
  const tP = at(P.paperCue, D * 0.12) - 0.35, tW = at(P.whoCue, D * 0.33) - 0.25, tL = at(P.likelyCue, D * 0.4) - 0.1;
  const tO = orgs.map((o, i) => at(o.cue, D * (0.62 + i * 0.12)) - 0.15);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  K.world.city(ctx, { t, time: 'night', groundY: GY });
  const xs = orgs.length === 3 ? [205, 487, 769] : orgs.length === 2 ? [300, 680] : [487];
  orgs.forEach((o, i) => {
    const hit = t > tO[i] + 0.35 ? (t - tO[i] - 0.35) / 0.4 : 0;
    govBuilding(ctx, H, K, xs[i], GY, 0.82, { t, alarm: hit, seed: i * 7 });
  });
  // newspaper card (top-left after it shrinks)
  if (t > tP) {
    const k = K.popIn(t, tP, 0.45), sh = K.phase(t, tW - 0.5, tW + 0.1);
    const x = H.lerp(487, 290, sh), y = H.lerp(600, 520, sh), s = H.lerp(1.0, 0.72, sh) * k;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04 + 0.02 * Math.sin(t)); ctx.scale(s, s);
    H.roundRect(ctx, -230, -120, 460, 240, 12); ctx.fillStyle = '#f1ede2'; ctx.fill();
    ctx.fillStyle = '#141826'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.fitText(ctx, P.paper || 'Newspaper', 'bold', 44, 24, 420).font; ctx.fillText(P.paper || 'Newspaper', 0, -78);
    ctx.fillRect(-210, -50, 420, 4);
    ctx.fillStyle = '#9aa0b4'; for (let i = 0; i < 4; i++) { ctx.fillRect(-210, -28 + i * 28, 250, 12); }
    H.roundRect(ctx, 60, -28, 150, 100, 6); ctx.fillStyle = '#c9ccd8'; ctx.fill();
    // tiny drone pictogram on the front page
    ctx.fillStyle = '#2b3150'; H.roundRect(ctx, 95, 2, 80, 40, 18); ctx.fill();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(122, 22, 6, 0, Math.PI * 2); ctx.arc(148, 22, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (P.date) K.drawLabel(ctx, x, y + 150 * s, K.popIn(t, tP + 0.5, 0.4), { text: P.date, size: 26, dot: true });
  }
  // the suspect: hooded figure + "?" (top right)
  if (t > tW) {
    const k = K.fadeIn(t, tW, 0.4);
    ctx.save(); ctx.globalAlpha = k;
    hooded(ctx, H, K, 690, 640, 0.62, { t });
    qmark(ctx, H, K, 790, 500, 80, t, ACC);
    ctx.restore();
    K.drawLabel(ctx, 670, 675, K.popIn(t, tW + 0.1, 0.4), { text: P.who || 'Suspects', size: 28 });
    if (t > tL) K.drawLabel(ctx, 670, 730, K.popIn(t, tL, 0.4), { text: P.whoTag || 'LIKELY', size: 26, accent: true, dot: true });
  }
  // the drone zips between buildings on their cues
  let dx = 120, dy = 840;
  {
    const pts = [[120, 840]].concat(xs.map((x) => [x, 760]));
    let seg = 0;
    for (let i = 0; i < orgs.length; i++) if (t > tO[i] - 0.25) seg = i + 1;
    const from = pts[Math.max(0, seg - 1)], to = pts[seg];
    const k = seg === 0 ? 1 : K.phase(t, tO[seg - 1] - 0.25, tO[seg - 1] + 0.3);
    dx = H.lerp(from[0], to[0], k); dy = H.lerp(from[1], to[1], k) - Math.sin(k * Math.PI) * 60;
    drone(ctx, H, K, dx, dy + Math.sin(t * 2.4) * 6, 0.5, { t, tilt: (1 - k) * 0.2 });
  }
  // plates pop over each building
  orgs.forEach((o, i) => {
    if (t > tO[i]) K.drawLabel(ctx, xs[i], 850, K.popIn(t, tO[i], 0.4), { text: o.text, size: o.text.length > 8 ? 24 : 30, accent: i === orgs.length - 1 ? false : false });
  });
}

function tool(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent, FY = 960;
  const tN = at(P.nameCue, D * 0.12) - 0.25, tJ = at(P.whenCue, D * 0.38) - 0.2, tB = at(P.builtCue, D * 0.5) - 0.4;
  const tF = at(P.flipCue, D * 0.62) - 0.3, tR = at(P.runCue, D * 0.84) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
  K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: true, plant: true, floorY: FY });
  // workbench + engineer
  K.drawDesk(ctx, 430, FY + 70, 1.05);
  const flip = K.phase(t, tF, tF + 0.9);
  const leaveEng = K.phase(t, tF - 0.2, tF + 1.4);
  K.drawPerson(ctx, 215 - leaveEng * 30, FY + 70, 1.4, { t, pose: t < tF ? (t > tB ? 'point' : 'stand') : 'shrug', mood: t < tF ? 'happy' : 'worried', shirt: 2, hair: 1, hairStyle: 'short', look: 1, seed: 3 });
  // the gadget: green shield -> grabbed -> red drone
  const gx0 = 430, gy0 = FY - 120;
  const grabbed = K.phase(t, tF + 0.15, tF + 0.8);
  const hx = H.lerp(1000, 735, K.phase(t, tF - 0.6, tF + 0.1));
  if (t > tF - 0.6) hooded(ctx, H, K, hx, FY + 70, 1.2, { t, walk: t < tF + 0.1, reach: K.phase(t, tF - 0.1, tF + 0.3) * (1 - grabbed * 0.6) });
  const pop = K.popIn(t, Math.max(0, tN), 0.45);
  const gx = H.lerp(gx0, 600, grabbed), gy = H.lerp(gy0, 640, grabbed) + Math.sin(t * 2.2) * 6;
  if (flip < 1) {
    ctx.save(); ctx.globalAlpha = 1 - flip;
    H.glow(ctx, gx, gy - 70, 150, '#6ee7a8', 0.35 * pop);
    K.drawShield(ctx, gx, gy, 1.05 * Math.max(0.001, pop), { check: K.phase(t, tB, tB + 0.6) });
    ctx.restore();
  }
  const runOut = K.phase(t, tR - 0.3, tR + 0.2);
  if (flip > 0 && runOut < 1) {
    ctx.save(); ctx.globalAlpha = flip * (1 - runOut);
    drone(ctx, H, K, gx, gy - 70, 0.85, { t, tilt: Math.sin(t * 2) * 0.05 });
    ctx.restore();
  }
  // name plate under the gadget
  if (t > tN && runOut < 1) { ctx.save(); ctx.globalAlpha = 1 - runOut; K.drawLabel(ctx, gx, gy + (flip > 0.5 ? 10 : 50), K.popIn(t, tN, 0.4), { text: P.name || 'TOOL', size: 34, accent: flip < 0.5 }); ctx.restore(); }
  // pills (top band), fade when the run starts
  const fadeR = 1 - K.phase(t, tR - 0.3, tR + 0.1);
  ctx.save(); ctx.globalAlpha = fadeR;
  if (t > tJ) K.drawLabel(ctx, 300, 470, K.popIn(t, tJ, 0.4), { text: P.when || 'Released', size: 28, dot: true });
  if (t > tB) K.drawLabel(ctx, 300, 530, K.popIn(t, tB, 0.4), { text: P.built || 'Built for defense', size: 28 });
  if (t > tF + 0.3) K.drawLabel(ctx, 620, 590, K.popIn(t, tF + 0.3, 0.4), { text: P.flipped || 'Adapted by attackers', size: 28, accent: true });
  ctx.restore();
  // run: a row of targets hit one after another
  if (t > tR) {
    ctx.save(); ctx.globalAlpha = 0.55 * K.fadeIn(t, tR - 0.2, 0.3); ctx.fillStyle = '#0b0d1c'; ctx.fillRect(-100, -100, 1300, 2200); ctx.restore();
    if (t > tR) K.drawLabel(ctx, 487, 470, K.popIn(t, tR, 0.4), { text: P.name || 'TOOL', size: 30, accent: true, dot: true });
    const xs = [170, 300, 430, 560, 690, 810], gyT = 800;
    xs.forEach((x, i) => { const a = K.popIn(t, tR + i * 0.06, 0.35); if (a > 0) target(ctx, H, x, gyT, 0.75 * a, t > tR + 0.5 + i * 0.32 ? (t - tR - 0.5 - i * 0.32) / 0.3 : 0, t); });
    const u = H.clamp((t - tR - 0.3) / (0.32 * xs.length), 0, 1);
    const pos = u * (xs.length - 1), j = Math.floor(pos), f = pos - j;
    const rx = H.lerp(xs[j], xs[Math.min(j + 1, xs.length - 1)], f), ry = 610 - Math.sin(f * Math.PI) * 30;
    drone(ctx, H, K, rx, ry, 0.6, { t });
  }
}

function context(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent, FY = 960;
  const tS = at(P.spiesCue, D * 0.15) - 0.3, tU = at(P.systemCue, D * 0.33) - 0.2, tDb = at(P.dbCue, D * 0.55) - 0.4, tWn = at(P.warnCue, D * 0.77) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
  hall(ctx, H, K, t, { floorY: FY, wall: '#283055' });
  // month pill
  K.drawLabel(ctx, 487, 450, K.popIn(t, 0.05, 0.4), { text: P.month || 'DATE', size: 28, dot: true });
  // left: analyst desk with a laptop and a stack of public papers
  const lx = 270;
  K.drawDesk(ctx, lx, FY + 60, 1.0);
  const alert = t > tU + 0.3;
  K.drawLaptop(ctx, lx - 20, FY - 50, 0.9, { t, screen: 'chart', typing: 0.5 });
  for (let i = 0; i < 4; i++) { H.roundRect(ctx, lx + 80, FY - 62 - i * 12, 90, 10, 3); ctx.fillStyle = i % 2 ? '#e7e2d3' : '#f4f0e4'; ctx.fill(); }
  if (alert) {
    const p = 0.5 + 0.5 * Math.sin(t * 10);
    H.glow(ctx, lx - 20, FY - 120, 120, RED, 0.35 * p);
    K.drawWarning(ctx, lx - 20, FY - 70, 0.6, { pulse: p });
  }
  if (t > tS) K.drawLabel(ctx, lx, 640, K.popIn(t, tS, 0.4), { text: P.spies || 'Agencies', size: 28 });
  if (t > tU) K.drawLabel(ctx, lx, 700, K.popIn(t, tU, 0.4), { text: P.system || 'System', size: 26, accent: true });
  // right: the database rack
  const rx = 735;
  const hit = t > tDb + 0.4 ? H.clamp((t - tDb - 0.4) / 0.4) : 0;
  K.drawServerRack(ctx, rx - 70, FY + 40, 1.0, { t, activity: 1 });
  K.drawServerRack(ctx, rx + 70, FY + 40, 1.0, { t, activity: 1 });
  if (hit > 0) { const p = 0.5 + 0.5 * Math.sin(t * 9); H.glow(ctx, rx, FY - 100, 200, RED, 0.4 * hit * p); }
  if (t > tDb - 0.4) {
    const k = K.phase(t, tDb - 0.4, tDb + 0.4);
    drone(ctx, H, K, H.lerp(1060, rx, k), H.lerp(560, 700, k) + Math.sin(t * 2.5) * 6, 0.5, { t, tilt: (1 - k) * -0.2 });
    K.drawLabel(ctx, rx, 640, K.popIn(t, tDb, 0.4), { text: P.db || 'Database', size: 26 });
  }
  if (hit > 0) K.drawStamp(ctx, rx, FY - 40, 0.62, { kind: 'cross', text: P.hacked || 'HACKED', land: hit * 1.2 });
  // warning envelope -> card (top, over everything)
  if (t > tWn) {
    const k = K.phase(t, tWn, tWn + 0.5, H.easeOutCubic);
    if (k < 1) {
      const ex = H.lerp(-80, 487, k), ey = H.lerp(420, 560, k);
      ctx.save(); ctx.translate(ex, ey); ctx.rotate((1 - k) * -0.4);
      H.roundRect(ctx, -70, -46, 140, 92, 8); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      ctx.strokeStyle = '#9aa3bd'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-68, -42); ctx.lineTo(0, 8); ctx.lineTo(68, -42); ctx.stroke();
      ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, 10, 12, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      // dim the room a little under the card
      ctx.save(); ctx.globalAlpha = 0.35 * K.fadeIn(t, tWn + 0.5, 0.3); ctx.fillStyle = '#0b0d1c'; ctx.fillRect(-100, -100, 1300, 2200); ctx.restore();
      card(ctx, H, K, 487, 600, K.popIn(t, tWn + 0.5, 0.45), { w: 680, head: P.warn || 'Warning', text: P.warnText || 'Warning text', size: 40, acc: RED,
        typed: Math.floor((t - tWn - 0.6) * 40) });
    }
  }
}

function open(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent, FY = 1010;
  const tG = at(P.grabCue, D * 0.33) - 0.6, tBar = at(P.barCue, D * 0.66) - 0.8, tM = at(P.manyCue, D * 0.84) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
  K.world.city(ctx, { t, time: 'night', groundY: FY });
  // crate
  const cx = 487;
  // drone copies bobbing in / above the crate; three of them get taken
  const takers = [[210, 1, 0], [780, -1, 0.25], [330, 1, 0.5]];
  const copies = 5;
  for (let i = 0; i < copies; i++) {
    const bx = cx - 130 + i * 65, by = FY - 235 - (i % 2) * 35 + Math.sin(t * 2 + i) * 6;
    let x = bx, y = by;
    const tk = i < 3 ? takers[i] : null;
    if (tk) {
      const k = K.phase(t, tG + tk[2], tG + tk[2] + 0.7);
      x = H.lerp(bx, tk[0], k); y = H.lerp(by, FY - 290, k) - Math.sin(k * Math.PI) * 80;
      // after the bar is said, the taken drones fly off to the targets
      if (t > tM) {
        const f = K.phase(t, tM + i * 0.12, tM + 0.6 + i * 0.12);
        const tx = [190, 487, 785][i], ty = 500;
        x = H.lerp(x, tx, f); y = H.lerp(y, ty, f);
      }
    }
    drone(ctx, H, K, x, y, 0.55, { t: t + i * 0.3 });
  }
  // the crate front
  H.roundRect(ctx, cx - 190, FY - 190, 380, 190, 14); ctx.fillStyle = '#8a6a48'; ctx.fill();
  ctx.fillStyle = '#7a5c3e'; for (let i = 0; i < 3; i++) ctx.fillRect(cx - 190, FY - 160 + i * 56, 380, 10);
  ctx.save(); ctx.translate(cx - 200, FY - 190); ctx.rotate(-0.5); H.roundRect(ctx, -10, -14, 200, 22, 8); ctx.fillStyle = '#9b7a55'; ctx.fill(); ctx.restore();
  K.drawLabel(ctx, cx, FY - 95, K.popIn(t, 0.05, 0.4), { text: P.box || 'OPEN SOURCE', size: 32, accent: true });
  // hooded takers walk in
  takers.forEach(([x, dir, d], i) => {
    const k = K.phase(t, tG - 1.0 + d, tG + d);
    const xx = H.lerp(x + (dir > 0 ? -260 : 260), x, k);
    hooded(ctx, H, K, xx, FY + 20, 0.8, { t: t + i, walk: k > 0 && k < 1, flip: dir < 0, reach: K.phase(t, tG + d, tG + d + 0.4) * (1 - K.phase(t, tG + d + 0.8, tG + d + 1.2)) });
  });
  // the bar: two posts, a bar that lowers
  const barK = K.phase(t, tBar, tBar + 1.0);
  const by = H.lerp(560, 760, barK);
  for (const px of [140, 835]) { ctx.fillStyle = '#c3c9dc'; ctx.fillRect(px - 7, 520, 14, FY - 520); ctx.fillStyle = '#8a92b2'; ctx.fillRect(px - 20, FY - 10, 40, 10); }
  const ba = K.fadeIn(t, tBar - 0.3, 0.3);
  if (ba > 0) {
    ctx.save(); ctx.globalAlpha = ba;
    H.roundRect(ctx, 140, by - 9, 695, 18, 9); ctx.fillStyle = '#ffd27a'; ctx.fill();
    for (let i = 0; i < 9; i++) { ctx.fillStyle = '#e05a4a'; ctx.fillRect(160 + i * 76, by - 9, 34, 18); }
    ctx.restore();
    K.drawLabel(ctx, 487, by - 44, ba, { text: P.bar || 'Skill needed', size: 26 });
    // down arrow while lowering
    if (barK > 0 && barK < 1) { ctx.save(); ctx.fillStyle = ACC; ctx.globalAlpha = Math.sin(barK * Math.PI); ctx.beginPath(); ctx.moveTo(870, by - 40); ctx.lineTo(900, by - 40); ctx.lineTo(885, by - 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
    K.drawLabel(ctx, 487, 455, K.popIn(t, tBar + 0.2, 0.4), { text: P.experts || 'Experts say', size: 26, dot: true });
  }
  // targets row (on the skyline) light red as the drones arrive
  if (t > tM - 0.2) {
    [190, 487, 785].forEach((x, i) => {
      const hit = t > tM + 0.6 + i * 0.12 ? (t - tM - 0.6 - i * 0.12) / 0.3 : 0;
      target(ctx, H, x, 640, 0.9 * K.popIn(t, tM - 0.2 + i * 0.05, 0.35), hit, t);
    });
  }
  if (t > tM + 0.6) K.drawLabel(ctx, 487, 455, K.popIn(t, tM + 0.6, 0.4), { text: P.many || 'Many targets', size: 30, accent: true });
}

function caveat(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent, FY = 960;
  const tQ = at(P.quoteCue, D * 0.2) - 0.4, tOk = at(P.okCue, D * 0.45);
  const rows = (P.rows || []).slice(0, 2);
  const tRows = rows.map((r, i) => at(r.cue, D * (0.65 + i * 0.12)) - 0.3);
  const tLk = (tRows.length ? tRows[tRows.length - 1] : D * 0.8) + 1.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  hall(ctx, H, K, t, { floorY: FY, wall: '#252c4e' });
  // vault door (left)
  const vx = 270, vy = 830;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(vx, FY + 40, 170, 18, 0, 0, Math.PI * 2); ctx.fill();
  H.roundRect(ctx, vx - 160, vy - 170, 320, 340, 22); ctx.fillStyle = '#4a527a'; ctx.fill();
  ctx.beginPath(); ctx.arc(vx, vy, 125, 0, Math.PI * 2); ctx.fillStyle = '#7d86ad'; ctx.fill();
  ctx.beginPath(); ctx.arc(vx, vy, 100, 0, Math.PI * 2); ctx.fillStyle = '#9aa3c6'; ctx.fill();
  ctx.translate(vx, vy); ctx.rotate(Math.sin(t * 0.8) * 0.15);
  ctx.strokeStyle = '#3b4268'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fillStyle = '#3b4268'; ctx.fill();
  ctx.restore();
  K.drawLabel(ctx, vx, vy + 150, K.popIn(t, 0.1, 0.4), { text: P.vault || 'SECURE', size: 28 });
  // the drone hovers by the vault, bounces off, drifts away
  const off = K.phase(t, tOk, tOk + 1.2);
  const ddx = H.lerp(470, 1100, off) + Math.sin(t * 2) * 8, ddy = H.lerp(760, 560, off);
  drone(ctx, H, K, ddx, ddy, 0.5, { t, tilt: -0.1 });
  if (t > tOk) K.drawStamp(ctx, vx, vy - 10, 0.95, { kind: 'check', text: P.ok || 'NOT AFFECTED', land: (t - tOk) / 0.5 });
  // hooded "?" + Q/A rows (right)
  const hk = K.fadeIn(t, (tRows[0] || D * 0.6) - 0.5, 0.4);
  if (hk > 0) {
    ctx.save(); ctx.globalAlpha = hk;
    hooded(ctx, H, K, 870, FY + 20, 0.85, { t });
    qmark(ctx, H, K, 870, 690, 70, t, ACC);
    ctx.restore();
  }
  rows.forEach((r, i) => {
    if (t < tRows[i]) return;
    const k = K.popIn(t, tRows[i], 0.4);
    ctx.save(); ctx.translate(625, 770 + i * 120); ctx.scale(k, k);
    const w = 400;
    H.roundRect(ctx, -w / 2, -48, w, 96, 18); ctx.fillStyle = 'rgba(12,14,26,0.9)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.55); H.roundRect(ctx, -w / 2, -48, w, 96, 18); ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = ACC; ctx.font = H.fitText(ctx, String(r.q || ''), 'display', 28, 18, w - 44).font; ctx.fillText(String(r.q || ''), -w / 2 + 22, -18);
    ctx.fillStyle = '#ffffff'; ctx.font = H.fitText(ctx, String(r.a || ''), 'ui', 26, 18, w - 44).font; ctx.fillText(String(r.a || ''), -w / 2 + 22, 20);
    ctx.restore();
  });
  // quote card on top
  if (t > tQ) {
    const leave = K.phase(t, (tRows[0] || D) - 0.4, (tRows[0] || D) + 0.2);
    const s = H.lerp(1, 0.78, leave), y = H.lerp(560, 520, leave);
    card(ctx, H, K, 487, y, K.popIn(t, tQ, 0.45) * s, { w: 700, text: P.quote || 'Quote goes here', by: P.by, size: 38, acc: ACC, typed: Math.floor((t - tQ - 0.1) * 34) });
  }
  if (P.likely && t > tLk) K.drawLabel(ctx, 600, 680, K.popIn(t, tLk, 0.4), { text: P.likely, size: 28, accent: true, dot: true });
}
