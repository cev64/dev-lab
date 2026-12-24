// Scene "filing-flood" (full frame, one beat). "AI made it easy to file, so an office is swamped": a night post room
// with an `office` plate; envelopes pour from a chute onto a worried clerk's desk and pile up; a `what` pill + `gloss`
// card (whatCue); on beforeCue the room tints (flashback) and the flow drops to a trickle under a `beforeHead` counter
// `before` (+ an optional `where` pill); on afterCue the torrent returns with a shake and the counter flips to
// `nowHead` `after`; on failCue a `fail` stamp lands on the pile.
// First used 2026-12-24 ("tribunal-prompts", its `flood` mode). No logos, crests or seals; the office is a text plate.
// Fits: courts / agencies / help desks / journals / app stores flooded by AI-written filings, complaints,
//   applications, submissions or reports; "it used to be N a year, now it is N a week".
// params (all optional): office ("OFFICE"), what ("New filings"), gloss ("Each one needs a person to read it";
//   "" = no card), beforeHead ("BEFORE"), before ("A few a year"), nowHead ("NOW"), after ("Dozens a week"),
//   where (""; e.g. the region the figures cover), fail ("MOST FAIL"; "" = no stamp);
//   cues: whatCue (2.5 s), beforeCue (60%), afterCue (78%), failCue (end - 1 s).
// Defaults are generic placeholders: pass the story's office and published figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-24).
const RED = '#ff5a52';
const PAPER = '#f4f1e8', PAPER_S = '#d8d3c4', INK = '#1c2033';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const E = { ctx, t, info, H, K, P, D, at, ACC: info.accent };
  E.fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  E.pill = (x, y, k, text, o = {}) => pill(E, x, y, k, text, o);
  ctx.save();
  flood(E);
  ctx.restore();
}

function flood(E) {
  const { ctx, t, H, K, P, ACC, D, at } = E;
  const tWhat = at(P.whatCue, 2.5) - 0.3, tBefore = at(P.beforeCue, D * 0.6) - 0.6, tAfter = at(P.afterCue, D * 0.78) - 0.3, tFail = at(P.failCue, D - 1.0) - 0.1;
  const back = t > tBefore && t < tAfter;           // flashback: trickle
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 740 }, { t: tAfter, zoom: 1.0, x: 487, y: 730 }, { t: D, zoom: 1.02, x: 480, y: 745 }]);
  if (t > tAfter) K.cameraShake(ctx, t, tAfter + 0.1, 0.35, 6);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 900, wall: '#2a2f52' });
  E.fitT();
  // filing cabinets on the back wall
  for (const cx of [700, 820]) { panel(ctx, H, cx - 52, 640, 104, 260, 8, '#4a5175'); for (let d = 0; d < 3; d++) { panel(ctx, H, cx - 44, 652 + d * 82, 88, 70, 6, '#5a6290'); panel(ctx, H, cx - 16, 680 + d * 82, 32, 10, 4, '#9aa2c8'); } }
  // office plate (text only)
  panel(ctx, H, 300, 470, 480, 56, 10, '#d9d2c4');
  ctx.font = K.font.display(26); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.office || 'OFFICE', 540, 499);
  // chute (top-left) into the room
  panel(ctx, H, 140, 520, 150, 70, 14, '#5b6288'); panel(ctx, H, 160, 540, 110, 30, 8, '#14172a');
  // desk + clerk
  const deskY = 930;
  K.drawPerson(ctx, 470, 1040, 1.3, { t, pose: 'sit', mood: back ? 'happy' : 'worried', skin: 1, hair: 2, shirt: 3, hairStyle: 'bun', seed: 3, look: -0.5 });
  K.drawDesk(ctx, 380, 1040, 1.15);
  // envelopes falling from the chute: rate depends on the phase
  const rate = (tt) => (tt > tBefore && tt < tAfter ? 0.8 : 9);
  const N = 96;
  for (let i = 0; i < N; i++) {
    // each envelope has a launch slot; heavy flow uses all slots, trickle uses every 10th
    const per = 1.9, ph = H.hash(i, 7) * per;
    const cyc = Math.floor((t + ph) / per), u = ((t + ph) % per) / 1.0;
    const launch = t - u;
    if (u > 1) continue;
    const r = rate(launch);
    if (r < 2 && i % 24 !== 0) continue;
    if (launch < 0 && i % 2 && t < 0.2) continue;
    const x = 215 + (H.hash(i, cyc) - 0.5) * 60 + u * (80 + H.hash(cyc, i) * 120);
    const y = 580 + u * u * 320;
    envelope(ctx, x, y, 0.9, (H.hash(i, cyc + 3) - 0.5) * 2 + u * 3, i % 5 === 0 ? '#e9e3cf' : PAPER);
  }
  // the pile on the desk grows (grows during heavy flow, holds still during the flashback)
  const grow = (tt) => Math.min(tt, tBefore) + Math.max(0, tt - tAfter) * 1.6;
  const pileN = Math.min(30, Math.floor(8 + grow(t) * 2.4)) // capped so the clerk's face stays visible;
  for (let i = 0; i < pileN; i++) {
    const row = Math.floor(i / 6), c = i % 6, inset = row * 9;
    envelope(ctx, 250 + inset + c * (46 - row * 3) + (H.hash(i, 2) - 0.5) * 12, deskY - 34 - row * 20, 0.9, (H.hash(i, 5) - 0.5) * 0.7, PAPER);
  }
  // flashback tint
  const tint = H.clamp((t - tBefore) / 0.3) * (1 - H.clamp((t - tAfter) / 0.3));
  if (tint > 0) { ctx.fillStyle = `rgba(90,70,30,${0.28 * tint})`; ctx.fillRect(0, 0, 1080, 1920); }
  // what + gloss card (top left, under the plate)
  const wk = pop(K, t, tWhat);
  E.pill(330, 576, wk, P.what || 'New filings', { size: 24, dot: true });
  const gk = pop(K, t, tWhat + 0.5);
  const gloss = P.gloss == null ? 'Each one needs a person to read it' : String(P.gloss);
  if (gk > 0 && gloss && t < tBefore + 0.2) {
    ctx.globalAlpha = Math.min(1, gk) * (1 - H.clamp((t - tBefore) / 0.25));
    panel(ctx, H, 330, 600, 420, 96, 16, 'rgba(10,12,22,0.9)', H.rgba(ACC, 0.6), 2);
    wrapText(ctx, H, gloss, 540, 648, 'body', 26, 380, '#ffffff', 1.2, 2, 'center', 20);
    ctx.globalAlpha = 1;
  }
  // counter panel (right)
  const ck = pop(K, t, tBefore + 0.4, 0.45);
  if (ck > 0) {
    const cx = 580, cy = 600, cw = 240, ch = 170;
    const now = t > tAfter;
    scaleAt(ctx, cx + cw / 2, cy + ch / 2, Math.min(1, ck), () => {
      const flip = now ? Math.abs(Math.cos(H.clamp((t - tAfter) / 0.4) * Math.PI)) : 1;
      ctx.save(); ctx.translate(cx + cw / 2, cy + ch / 2); ctx.scale(1, flip); ctx.translate(-(cx + cw / 2), -(cy + ch / 2));
      const showNow = now && t > tAfter + 0.2;
      panel(ctx, H, cx, cy, cw, ch, 18, showNow ? ACC : '#1a1e33', showNow ? null : 'rgba(255,255,255,0.3)', 2);
      ctx.font = K.font.ui(22); ctx.fillStyle = showNow ? '#121420' : '#c9cde0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(showNow ? (P.nowHead || 'NOW') : (P.beforeHead || 'BEFORE'), cx + cw / 2, cy + 32);
      wrapText(ctx, H, showNow ? (P.after || 'Dozens a week') : (P.before || 'A few a year'), cx + cw / 2, cy + 100, 'display', 34, cw - 30, showNow ? '#121420' : '#ffffff', 1.1, 2, 'center', 22);
      ctx.restore();
    });
    E.pill(cx + cw / 2, cy + ch + 52, pop(K, t, tBefore + 0.8), P.where || '', { size: 20 });
  }
  // `fail` stamp on the pile
  const fail = P.fail == null ? 'MOST FAIL' : String(P.fail);
  if (fail && t > tFail) rectStamp(E, 360, 905, H.clamp((t - tFail) / 0.5), fail, RED, -0.1, 36);
}

// ------------------------------------------------------------------ helpers
function pop(K, t, a, dur = 0.4) { return Math.min(1.05, Math.max(0, K.popIn(t, a, dur))); }
function pill(E, x, y, k, text, o = {}) {
  const { ctx, H, K } = E;
  if (k <= 0.01 || text == null || String(text) === '') return;
  let size = o.size || 26;
  ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
  const maxW = o.maxW || 690;
  let w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0);
  while (w > maxW && size > 18) { size -= 1; ctx.font = K.font.ui(size); w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); }
  ctx.restore();
  x = H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2));
  K.drawLabel(ctx, x, y, Math.min(1.05, k), { text: String(text), size, dot: o.dot, accent: o.accent });
}
function panel(ctx, H, x, y, w, h, r, fill, stroke, lw = 3) {
  H.roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; H.roundRect(ctx, x, y, w, h, r); ctx.stroke(); }
}
function scaleAt(ctx, x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); }
function wrapText(ctx, H, str, x, y, kind, size, maxW, color, lh = 1.18, maxLines = 3, align = 'center', minSize = 22) {
  let s = size, lines;
  for (; s >= minSize; s -= 2) { lines = H.wrap(ctx, String(str), kind, s, maxW); if (lines.length <= maxLines) break; }
  ctx.font = H.font(kind, s); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  const y0 = y - ((lines.length - 1) * s * lh) / 2;
  lines.forEach((ln, i) => ctx.fillText(ln, x, y0 + i * s * lh));
  return { size: s, lines, h: lines.length * s * lh };
}
function envelope(ctx, x, y, s, rot, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = col || PAPER; ctx.fillRect(-30, -20, 60, 40);
  ctx.strokeStyle = PAPER_S; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, -20); ctx.lineTo(0, 4); ctx.lineTo(30, -20); ctx.stroke();
  ctx.restore();
}
function rectStamp(E, x, y, k, text, col, rot = -0.08, size = 40) {
  const { ctx, H, K } = E;
  if (k <= 0) return;
  const land = H.clamp(k);
  const sc = 1 + 1.2 * Math.pow(1 - H.easeOutCubic(H.clamp(land / 0.6)), 2);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = H.clamp(land / 0.3);
  ctx.font = K.font.display(size); let s = size;
  while (s > 20 && ctx.measureText(text).width > 560) { s -= 2; ctx.font = K.font.display(s); }
  const w = ctx.measureText(text).width + 56, h = s * 1.7;
  ctx.lineWidth = 7; ctx.strokeStyle = col; H.roundRect(ctx, -w / 2, -h / 2, w, h, 12); ctx.stroke();
  ctx.lineWidth = 2.5; H.roundRect(ctx, -w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 8); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3);
  ctx.restore();
  const b = (land - 0.6) / 0.4;
  if (b > 0 && b < 1) {
    ctx.save(); ctx.strokeStyle = H.rgba(col, 1 - b); ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r0 = 150 + 40 * b, r1 = r0 + 20; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.5); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 * 0.5); ctx.stroke(); }
    ctx.restore();
  }
}
