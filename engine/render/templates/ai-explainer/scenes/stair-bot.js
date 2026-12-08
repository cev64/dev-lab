// Scene "stair-bot" (full frame, library; promoted 2026-12-08). A generic wheel-legged delivery robot (a blue cargo
// box on four jointed legs, each leg ending in a wheel; no logo) that rides in a plain van, rolls along a street and
// steps up curbs and porch stairs with a cardboard package. Cartoon stand-ins only: a supervisor in an orange shirt, a
// driver, a resident; companies only as text. One beat per mode:
//   hook    porch close-up, the robot is already mid-stairs at frame 0, reaches the top and sets the box down (~2.6 s);
//           `place` pill (empty = none)
//   van     street: a parked plain van, the robot climbs out of the back and down the bumper step (climbCue) while a
//           passer-by films it (`rec`); on confirmCue `stamp` (CONFIRMED) + `confirm` / `confirmDate` pills
//   legs    close-up anatomy (legs glow on legsCue, wheels on wheelCue), camera pulls out on rollCue, it rolls, steps
//           up a curb and stairs; one pill slot swaps text: `slots` [{text, cue}] (last one in the accent)
//   plan    one stop, two doors: the robot takes package 1 up a porch on the left (carryCue) while the driver walks
//           package 2 to the right (driverCue); a supervisor walks behind the robot; `stopText` (stopCue), `doorsA`,
//           `doorsB`, `ambassador` pill + sightline (ambCue), supervisor points (closeCue)
//   optout  porch at dusk: a resident with a phone, "?" (porchCue); a `prefTitle` card's `prefRow` toggle flips to
//           `offText` (optCue; `onText` before), robot backs off; `via` pill (viaCue)
//   caveat  night street: `early` pill (earlyCue), `unknownTitle` card with `unknowns` [2] (hasntCue; rows on manyCue /
//           ownCue), ghost robots with "?" (manyCue), dashed ring on the robot (ownCue)
// Defaults are generic placeholders ("PLACE", "Company confirms tests", "DATE", "Company hasn't said"); pass the
// story's names, dates and wording exactly. Cue params are narration words ("word#n" = (n+1)th time) or seconds;
// without them fractions of the beat. Pills slide to stay inside x 135-840.
export default function draw(ctx, t, info) {
  const P = info.params || {};
  const m = P.mode || 'hook';
  ctx.save();
  if (m === 'van') van(ctx, t, info);
  else if (m === 'legs') legs(ctx, t, info);
  else if (m === 'plan') plan(ctx, t, info);
  else if (m === 'optout') optout(ctx, t, info);
  else if (m === 'caveat') caveat(ctx, t, info);
  else hook(ctx, t, info);
  ctx.restore();
}

// ---------- shared helpers ----------
function cueOf(info, w, d) {
  if (typeof w === 'number') return w;
  if (!w) return d;
  const mm = String(w).match(/^(.*)#(\d+)$/);
  const v = mm ? info.timeOf(mm[1], +mm[2]) : info.timeOf(w);
  return v == null ? d : v;
}

// ground profile: base y at x = -inf, risers [{x, h}] (h > 0: ground steps UP when moving +x)
function groundY(x, base, risers) {
  let y = base;
  for (const r of risers) if (x >= r.x) y -= r.h;
  return y;
}
// wheel-centre bottom (contact) y for a wheel of radius R, with a stepping lift arc near each riser
function wheelY(H, x, base, risers, R) {
  let y = base, lift = 0;
  for (const r of risers) {
    const u = r.h > 0 ? H.smooth(H.clamp((x - (r.x - R)) / (R + 4))) : H.smooth(H.clamp((x - (r.x - 4)) / (R + 4)));
    y -= r.h * u;
    lift += Math.sin(Math.PI * u) * Math.min(14, Math.abs(r.h) * 0.45);
  }
  return { y, lift };
}

function drawGround(ctx, risers, base, x0, x1, top, side, edge) {
  // filled stepped terrain from x0 to x1 (everything below the profile)
  ctx.beginPath(); ctx.moveTo(x0, base + 40);
  let y = base; ctx.lineTo(x0, y);
  for (const r of risers) { if (r.x < x0 || r.x > x1) { if (r.x < x0) y -= r.h; continue; } ctx.lineTo(r.x, y); y -= r.h; ctx.lineTo(r.x, y); }
  ctx.lineTo(x1, y); ctx.lineTo(x1, base + 40); ctx.closePath(); ctx.fillStyle = side; ctx.fill();
  // tread highlights
  y = base; let px = x0;
  ctx.fillStyle = top;
  for (const r of risers) { if (r.x < x0) { y -= r.h; continue; } if (r.x > x1) break; ctx.fillRect(px, y, r.x - px, 7); px = r.x; y -= r.h; }
  ctx.fillRect(px, y, x1 - px, 7);
  if (edge) { ctx.fillStyle = edge; y = base; for (const r of risers) { if (r.x < x0) { y -= r.h; continue; } if (r.x > x1) break; const lo = Math.min(y, y - r.h); ctx.fillRect(r.x - 3, lo, 6, Math.abs(r.h)); y -= r.h; } }
}

// the robot. back/front: wheel contact points {x, y, lift}. s: scale. dir from back->front.
function bot(ctx, H, o) {
  const s = o.s || 1, R = 18 * s, t = o.t || 0;
  const dir = o.front.x >= o.back.x ? 1 : -1;
  const mx = (o.front.x + o.back.x) / 2;
  ctx.save();
  if (dir < 0) { ctx.translate(mx, 0); ctx.scale(-1, 1); ctx.translate(-mx, 0); }
  const fx = dir < 0 ? 2 * mx - o.front.x : o.front.x, bx = dir < 0 ? 2 * mx - o.back.x : o.back.x;
  const wf = { x: fx, y: o.front.y - R - (o.front.lift || 0) }, wb = { x: bx, y: o.back.y - R - (o.back.lift || 0) };
  const legH = (74 - 30 * (o.crouch || 0)) * s;
  const hf = { x: fx - 10 * s, y: o.front.y - R - legH }, hb = { x: bx + 10 * s, y: o.back.y - R - legH };
  const ang = Math.atan2(hf.y - hb.y, hf.x - hb.x);
  const L = 46 * s;
  const knee = (h, w, sign) => {
    const dx = w.x - h.x, dy = w.y - h.y, d = Math.min(2 * L - 0.5, Math.hypot(dx, dy));
    const k = Math.sqrt(Math.max(0, L * L - (d / 2) * (d / 2)));
    const ux = dx / (Math.hypot(dx, dy) || 1), uy = dy / (Math.hypot(dx, dy) || 1);
    return { x: (h.x + w.x) / 2 + -uy * k * sign, y: (h.y + w.y) / 2 + ux * k * sign };
  };
  const leg = (h, w, sign, col, wcol, off, glowLeg) => {
    const H2 = { x: h.x + off, y: h.y - off * 0.6 }, W2 = { x: w.x + off, y: w.y - off * 0.6 };
    const kn = knee(H2, W2, sign);
    if (glowLeg > 0) { ctx.save(); ctx.globalAlpha = glowLeg; ctx.strokeStyle = o.accent || '#c4ff3a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 26 * s; ctx.beginPath(); ctx.moveTo(H2.x, H2.y); ctx.lineTo(kn.x, kn.y); ctx.lineTo(W2.x, W2.y); ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 15 * s;
    ctx.beginPath(); ctx.moveTo(H2.x, H2.y); ctx.lineTo(kn.x, kn.y); ctx.lineTo(W2.x, W2.y); ctx.stroke();
    ctx.fillStyle = '#26304a'; ctx.beginPath(); ctx.arc(kn.x, kn.y, 8.5 * s, 0, Math.PI * 2); ctx.fill();
    // wheel
    const spin = (o.spin || 0) + (W2.x / R);
    if (o.wheelGlow > 0) H.glow(ctx, W2.x, W2.y, 40 * s, o.accent || '#c4ff3a', 0.6 * o.wheelGlow);
    ctx.fillStyle = wcol; ctx.beginPath(); ctx.arc(W2.x, W2.y, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9aa6c4'; ctx.beginPath(); ctx.arc(W2.x, W2.y, R * 0.45, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a4566'; ctx.lineWidth = 3 * s; ctx.beginPath();
    for (let i = 0; i < 3; i++) { const a = spin + i * 2.094; ctx.moveTo(W2.x, W2.y); ctx.lineTo(W2.x + Math.cos(a) * R * 0.8, W2.y + Math.sin(a) * R * 0.8); }
    ctx.stroke();
  };
  // shadow
  ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#000';
  ctx.beginPath(); ctx.ellipse(mx, Math.max(o.front.y, o.back.y) + 2, Math.abs(fx - bx) / 2 + 40 * s, 9 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  const lg = o.legGlow || 0;
  // far legs (darker, offset back)
  leg(hb, wb, -1, '#22305a', '#151a2b', 9 * s, 0);
  leg(hf, wf, 1, '#22305a', '#151a2b', 9 * s, 0);
  // body
  const cx = (hf.x + hb.x) / 2, cy = (hf.y + hb.y) / 2;
  const bw = Math.hypot(hf.x - hb.x, hf.y - hb.y) + 56 * s, bh = 74 * s;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
  H.roundRect(ctx, -bw / 2, -bh + 6 * s, bw, bh, 16 * s); ctx.fillStyle = '#3f7fe0'; ctx.fill();
  H.roundRect(ctx, -bw / 2, -bh * 0.38, bw, bh * 0.38 + 6 * s, 12 * s); ctx.fillStyle = '#2c5fb4'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; H.roundRect(ctx, -bw / 2 + 12 * s, -bh + 14 * s, bw - 24 * s, 9 * s, 4 * s); ctx.fill();
  // lid seam
  ctx.fillStyle = 'rgba(10,20,50,0.35)'; ctx.fillRect(-bw / 2 + 8 * s, -bh * 0.55, bw - 16 * s, 3 * s);
  // front sensor visor + eyes
  H.roundRect(ctx, bw / 2 - 40 * s, -bh + 18 * s, 36 * s, 30 * s, 9 * s); ctx.fillStyle = '#121729'; ctx.fill();
  const blink = (t * 0.7 + (o.seed || 0)) % 3.2 < 0.12 ? 0.2 : 1;
  ctx.fillStyle = '#8fe8ff';
  ctx.beginPath(); ctx.ellipse(bw / 2 - 29 * s, -bh + 33 * s, 4.5 * s, 6 * s * blink, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(bw / 2 - 15 * s, -bh + 33 * s, 4.5 * s, 6 * s * blink, 0, 0, Math.PI * 2); ctx.fill();
  // status light
  ctx.fillStyle = (Math.floor(t * 2) % 2) ? '#ffb340' : '#ffdf8a'; ctx.beginPath(); ctx.arc(-bw / 2 + 18 * s, -bh + 2 * s, 5 * s, 0, Math.PI * 2); ctx.fill();
  // package on top
  if (o.box) pkg(ctx, H, o.boxX || 0, -bh + 6 * s, 0.8 * s);
  ctx.restore();
  // near legs
  leg(hb, wb, -1, '#33456f', '#1b2033', 0, lg);
  leg(hf, wf, 1, '#33456f', '#1b2033', 0, lg);
  ctx.restore();
}

// cardboard package, bottom-centre anchored
function pkg(ctx, H, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -50, -62, 100, 62, 6); ctx.fillStyle = '#c99a5b'; ctx.fill();
  ctx.fillStyle = '#b4854a'; ctx.fillRect(18, -62, 32, 62);
  ctx.fillStyle = '#ecd39f'; ctx.fillRect(-8, -62, 16, 62);
  ctx.fillStyle = '#fff6e0'; H.roundRect(ctx, -40, -46, 24, 16, 3); ctx.fill();
  ctx.restore();
}

// plain delivery van, side view, cab on the left. x0 = front bumper, gy = ground. returns {rear, floor}
function vanSide(ctx, H, x0, gy, s, t) {
  const L = 470 * s, top = gy - 250 * s;
  ctx.save();
  ctx.globalAlpha = 0.3; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x0 + L / 2, gy + 2, L / 2 + 10, 12 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  // cargo body
  H.roundRect(ctx, x0 + 110 * s, top, L - 110 * s, 215 * s, 16 * s); ctx.fillStyle = '#e3e8f1'; ctx.fill();
  ctx.fillStyle = '#c4ccdc'; ctx.fillRect(x0 + 110 * s, top + 150 * s, L - 110 * s, 65 * s);
  ctx.fillStyle = '#5b8fd9'; ctx.fillRect(x0 + 110 * s, top + 120 * s, L - 110 * s, 12 * s); // plain stripe, no text
  // cab
  ctx.beginPath(); ctx.moveTo(x0 + 120 * s, top + 20 * s); ctx.lineTo(x0 + 60 * s, top + 30 * s); ctx.quadraticCurveTo(x0 + 18 * s, top + 70 * s, x0 + 10 * s, top + 120 * s);
  ctx.lineTo(x0, top + 150 * s); ctx.lineTo(x0, gy - 35 * s); ctx.lineTo(x0 + 120 * s, gy - 35 * s); ctx.closePath(); ctx.fillStyle = '#d7deea'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x0 + 112 * s, top + 36 * s); ctx.lineTo(x0 + 66 * s, top + 44 * s); ctx.quadraticCurveTo(x0 + 34 * s, top + 76 * s, x0 + 28 * s, top + 112 * s); ctx.lineTo(x0 + 112 * s, top + 112 * s); ctx.closePath();
  ctx.fillStyle = '#2a3354'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x0 + 80 * s, top + 50 * s, 10 * s, 50 * s);
  // headlight + bumpers
  ctx.fillStyle = '#ffe9a8'; H.roundRect(ctx, x0 - 2, top + 150 * s, 16 * s, 22 * s, 5 * s); ctx.fill();
  ctx.fillStyle = '#4a5170'; H.roundRect(ctx, x0 - 8 * s, gy - 52 * s, 60 * s, 18 * s, 6 * s); ctx.fill();
  H.roundRect(ctx, x0 + L - 20 * s, gy - 52 * s, 34 * s, 18 * s, 6 * s); ctx.fill();
  // wheels
  for (const wx of [x0 + 95 * s, x0 + L - 100 * s]) {
    ctx.fillStyle = '#1a1e2e'; ctx.beginPath(); ctx.arc(wx, gy - 38 * s, 38 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8c95ad'; ctx.beginPath(); ctx.arc(wx, gy - 38 * s, 16 * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  return { rear: x0 + L, floor: gy - 70 * s, step: gy - 40 * s };
}

function house(ctx, H, x0, x1, floorY, doorX, opts = {}) {
  const top = floorY - 330;
  ctx.fillStyle = opts.roof || '#4d4068'; ctx.beginPath(); ctx.moveTo(x0 - 30, top); ctx.lineTo((x0 + x1) / 2, top - 120); ctx.lineTo(x1 + 30, top); ctx.closePath(); ctx.fill();
  H.roundRect(ctx, x0, top, x1 - x0, floorY - top + 4, 6); ctx.fillStyle = opts.wall || '#6e6190'; ctx.fill();
  // siding lines
  ctx.fillStyle = 'rgba(0,0,0,0.08)'; for (let y = top + 30; y < floorY; y += 34) ctx.fillRect(x0, y, x1 - x0, 3);
  // window
  if (opts.win !== false) { const wx = opts.winX || (doorX < (x0 + x1) / 2 ? doorX + 120 : doorX - 170); H.roundRect(ctx, wx, top + 70, 80, 90, 6); ctx.fillStyle = '#ffe9b0'; ctx.fill(); H.glow(ctx, wx + 40, top + 115, 90, '#ffe9b0', 0.22); ctx.fillStyle = '#4d4068'; ctx.fillRect(wx + 38, top + 70, 4, 90); ctx.fillRect(wx, top + 113, 80, 4); }
  // door
  H.roundRect(ctx, doorX - 64, floorY - 214, 128, 214, 6); ctx.fillStyle = '#f2e3c0'; ctx.fill();
  H.roundRect(ctx, doorX - 56, floorY - 206, 112, 206, 4); ctx.fillStyle = opts.door || '#3b2f4a'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; H.roundRect(ctx, doorX - 42, floorY - 190, 84, 70, 4); ctx.fill(); H.roundRect(ctx, doorX - 42, floorY - 105, 84, 80, 4); ctx.fill();
  ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(doorX + 38, floorY - 100, 6, 0, Math.PI * 2); ctx.fill();
  // porch light
  ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(doorX + 90, floorY - 200, 9, 0, Math.PI * 2); ctx.fill(); H.glow(ctx, doorX + 90, floorY - 200, 80, '#ffe9b0', 0.35);
  // mat
  ctx.fillStyle = '#7a4a3a'; ctx.fillRect(doorX - 60, floorY - 4, 120, 8);
}

function pill(ctx, K, x, y, pop, text, o = {}) {
  if (pop <= 0 || text == null || String(text) === '') return;
  const size = o.size || 30;
  // same width as kit.drawLabel; slide to stay inside x 135-840
  ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
  const w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
  x = Math.min(Math.max(x, 135 + w / 2), Math.max(135 + w / 2, 840 - w / 2));
  K.drawLabel(ctx, x, y, Math.min(1.04, pop), Object.assign({ text: String(text), size }, o));
}

// ---------- hook: porch climb + set-down ----------
function porchRisers() { return [{ x: 400, h: 30 }, { x: 470, h: 30 }, { x: 540, h: 30 }, { x: 610, h: 30 }]; }
function hook(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, smooth, lerp } = H;
  K.camera(ctx, t, [{ t: 0, zoom: 1.24, x: 585, y: 845 }, { t: D, zoom: 1.3, x: 640, y: 845 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  const base = 1000, R = porchRisers(), s = 1.15, WB = 128 * s;
  house(ctx, H, 640, 1090, 880, 860, { winX: 700 });
  drawGround(ctx, R, base, 380, 1090, '#8a7aa8', '#5a4d78', '#4a3f66');
  // supervisor at the foot of the stairs, watching
  K.drawPerson(ctx, 345, 1008, 1.12, { t, pose: 'stand', mood: 'neutral', shirt: '#ff8a3d', skin: 2, hair: 1, hairStyle: 'short', seed: 11, look: 0.8 });
  // robot climbs: front wheel x from 520 (mid-stairs at frame 0) to 770 at 1.7 s
  const u = smooth(clamp(t / 1.75));
  const fx = lerp(560, 770, u), bx = fx - WB;
  const f = wheelY(H, fx, base, R, 18 * s), b = wheelY(H, bx, base, R, 18 * s);
  const crouch = smooth(clamp((t - 1.85) / 0.4)) * (1 - smooth(clamp((t - 3.0) / 0.5)));
  const drop = smooth(clamp((t - 2.0) / 0.55));
  bot(ctx, H, { t, s, back: { x: bx, y: b.y, lift: b.lift }, front: { x: fx, y: f.y, lift: f.lift }, crouch, box: drop < 0.02, seed: 1, accent: info.accent });
  if (drop >= 0.02) {
    // box slides off the front onto the mat, small bounce
    const land = drop >= 1 ? 1 : drop;
    const bxp = lerp(fx - 20, 860, land), byp = lerp(f.y - 120 * s + 30 * crouch * s, 880, land) - Math.sin(Math.PI * land) * 40;
    const bounce = Math.max(0, Math.sin((t - 2.55) * 14) * Math.exp(-(t - 2.55) * 6) * 10 * (t > 2.55));
    pkg(ctx, H, bxp, byp - bounce, 0.9);
  }
  ctx.restore(); ctx.save();
  pill(ctx, K, 290, 600, K.popIn(t, 0.05, 0.4), P.place == null ? 'PLACE' : P.place, { accent: true, dot: false, size: 30 });
}

// ---------- van: climbs out the back, filmed, confirmed ----------
function van(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, smooth, lerp } = H;
  const tClimb = cueOf(info, P.climbCue, D * 0.37);
  const tConf = cueOf(info, P.confirmCue, D * 0.77);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: D, zoom: 1.05, x: 470, y: 770 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  const gy = 1000, vs = 1.0;
  // open rear door (behind everything)
  const vx0 = 50, vL = 470 * vs, rear = vx0 + vL;
  ctx.fillStyle = '#c9d0de'; ctx.beginPath(); ctx.moveTo(rear - 4, gy - 245 * vs); ctx.lineTo(rear + 44, gy - 268 * vs); ctx.lineTo(rear + 44, gy - 30 * vs); ctx.lineTo(rear - 4, gy - 40 * vs); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#aab3c7'; ctx.fillRect(rear + 30, gy - 250 * vs, 8, 200 * vs);
  // robot path: from inside the van (floor), out over the bumper step, down to the street
  const s = 1.15, WB = 128 * s;
  const floor = gy - 70 * vs, step = gy - 40 * vs;
  // risers (h > 0 = up when moving right): out of the van we go DOWN, so h is negative
  const Rz = [{ x: rear + 6, h: -(step - floor) }, { x: rear + 40, h: -(gy - step) }];
  const out1 = tClimb - 1.2, out2 = tClimb + 1.9;
  const u = smooth(clamp((t - out1) / (out2 - out1)));
  const fx = lerp(rear - 20, rear + 190, u), bx = fx - WB;
  const f = wheelY(H, fx, floor, Rz, 18 * s), b = wheelY(H, bx, floor, Rz, 18 * s);
  // clip the robot to outside the van's rear while it is inside
  ctx.save(); ctx.beginPath(); ctx.rect(rear - 2, 0, 2000, 2000); ctx.clip();
  bot(ctx, H, { t, s, back: { x: bx, y: b.y, lift: b.lift }, front: { x: fx, y: f.y, lift: f.lift }, box: true, seed: 2, accent: info.accent });
  ctx.restore();
  vanSide(ctx, H, vx0, gy, vs, t);
  // interior dark edge at the rear opening
  ctx.fillStyle = '#1b2036'; ctx.fillRect(rear - 8, gy - 245 * vs, 8, 175 * vs);
  // passer-by filming (right), phone up
  const px = 845;
  K.drawPerson(ctx, px, 1012, 1.1, { t, pose: 'phone', mood: t > tConf ? 'happy' : 'shocked', shirt: 3, skin: 0, hair: 2, hairStyle: 'long', seed: 21, flip: true });
  const rec = K.popIn(t, 0.3, 0.4);
  if (rec > 0) {
    const on = Math.floor(t * 2) % 2 === 0;
    ctx.save(); ctx.translate(px - 40, 700); ctx.scale(Math.min(1.04, rec), Math.min(1.04, rec));
    H.roundRect(ctx, -62, -26, 124, 52, 26); ctx.fillStyle = 'rgba(10,12,22,0.86)'; ctx.fill();
    ctx.fillStyle = on ? '#ff4a4a' : '#7a2a2a'; ctx.beginPath(); ctx.arc(-34, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = H.font('ui', 26); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(P.rec || 'REC', -16, 2);
    ctx.restore();
  }
  // confirmed
  pill(ctx, K, 487, 610, K.popIn(t, tConf - 0.15, 0.45), P.confirm == null ? 'Company confirms tests' : P.confirm, { accent: true, size: 32 });
  pill(ctx, K, 487, 680, K.popIn(t, tConf + 0.35, 0.45), P.confirmDate == null ? 'DATE' : P.confirmDate, { size: 26 });
  if (t > tConf + 0.6) K.drawStamp(ctx, 270, 850, 0.8, { kind: 'check', text: P.stamp || 'CONFIRMED', land: (t - tConf - 0.6) / 0.5 });
}

// ---------- legs: anatomy, roll, curb, stairs ----------
function legs(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, smooth, lerp } = H;
  const tLegs = cueOf(info, P.legsCue, D * 0.17);
  const tWheel = cueOf(info, P.wheelCue, D * 0.38);
  const tRoll = cueOf(info, P.rollCue, D * 0.51);
  const tCurb = cueOf(info, P.curbCue, D * 0.83);
  const base = 1000, R = [{ x: 560, h: 26 }, { x: 690, h: 32 }, { x: 745, h: 32 }, { x: 800, h: 32 }];
  const s = 1.1, WB = 128 * s;
  const zo = smooth(clamp((t - tRoll + 0.3) / 1.1));
  ctx.save();
  // close-up on the robot, then pull out as it starts to roll
  const z = lerp(1.65, 1.2, zo), cxp = lerp(270, 600, zo), cyp = lerp(905, 830, zo);
  ctx.translate(487, 725); ctx.scale(z, z); ctx.translate(-cxp, -cyp);
  K.world.city(ctx, { t: 0, time: 'dusk', groundY: 1000 });
  drawGround(ctx, R, base, 0, 1080, '#7d7f9e', '#4b4e6e', '#3d4060');
  // a porch door at the top of the stairs
  ctx.fillStyle = '#6e6190'; H.roundRect(ctx, 860, 1000 - 122 - 300, 260, 300, 6); ctx.fill();
  ctx.fillStyle = '#3b2f4a'; H.roundRect(ctx, 900, 1000 - 122 - 200, 100, 200, 4); ctx.fill();
  ctx.fillStyle = '#ffd36b'; ctx.beginPath(); ctx.arc(985, 1000 - 122 - 100, 5, 0, Math.PI * 2); ctx.fill();
  const u = smooth(clamp((t - tRoll) / Math.max(1.5, (D - 0.4) - tRoll)));
  const fx = lerp(335, 860, u), bx = fx - WB;
  const f = wheelY(H, fx, base, R, 18 * s), b = wheelY(H, bx, base, R, 18 * s);
  const lg = K.popIn(t, tLegs - 0.1, 0.3) * (1 - smooth(clamp((t - tWheel) / 0.4))) * (0.6 + 0.3 * Math.sin(t * 7));
  const wg = K.popIn(t, tWheel - 0.1, 0.3) * (1 - smooth(clamp((t - tRoll - 0.6) / 0.4)));
  bot(ctx, H, { t, s, back: { x: bx, y: b.y, lift: b.lift }, front: { x: fx, y: f.y, lift: f.lift }, box: true, legGlow: Math.max(0, lg), wheelGlow: Math.max(0, wg), seed: 3, accent: info.accent });
  ctx.restore();
  // one pill slot at the top that swaps text on each cue
  const defAt = [tLegs, tWheel, tRoll, tCurb];
  const slots = (Array.isArray(P.slots) && P.slots.length ? P.slots : [
    { text: 'Four legs' }, { text: 'A wheel on each leg' },
    { text: 'Rolls on flat ground' }, { text: 'Steps up curbs and stairs' }])
    .map((sl, i) => ({ text: sl.text, at: cueOf(info, sl.cue, sl.at != null ? sl.at : (defAt[i] != null ? defAt[i] : D * Math.min(0.9, 0.17 + 0.22 * i))) }));
  let cur = -1; for (let i = 0; i < slots.length; i++) if (t >= slots[i].at - 0.15) cur = i;
  if (cur >= 0) {
    const s0 = slots[cur].at;
    pill(ctx, K, 487, 610, K.popIn(t, s0 - 0.15, 0.4), slots[cur].text, { accent: cur === slots.length - 1, size: 32, dot: cur !== slots.length - 1 });
  }
}

// ---------- plan: one stop, two doors ----------
function plan(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, smooth, lerp } = H;
  const tStop = cueOf(info, P.stopCue, D * 0.15);
  const tCarry = cueOf(info, P.carryCue, D * 0.23);
  const tDriver = cueOf(info, P.driverCue, D * 0.41);
  const tAmb = cueOf(info, P.ambCue, D * 0.74);
  const tClose = cueOf(info, P.closeCue, D * 0.92);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: D, zoom: 1.03, x: 487, y: 770 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  // left porch (robot's door): high side on the left
  const base = 1000 - 60;
  const RL = [{ x: 300, h: -30 }, { x: 345, h: -30 }];
  house(ctx, H, -40, 300, 940, 150, { win: false, wall: '#6e6190' });
  drawGround(ctx, RL, base, -40, 420, '#8a7aa8', '#5a4d78', '#4a3f66');
  // right house (driver's door), porch one step
  const RR = [{ x: 700, h: 30 }];
  house(ctx, H, 720, 1120, 970, 830, { win: false, wall: '#5f6f96', roof: '#3f4a6e' });
  drawGround(ctx, RR, 1000, 640, 1120, '#8b97b8', '#56618a', '#454f75');
  // van in the middle background (small)
  ctx.save(); ctx.globalAlpha = 0.95; vanSide(ctx, H, 360, 1000, 0.62, t); ctx.restore();
  // robot: leaves the van rear (x ~650) heading left to the left door, climbs 2 steps, sets the box down
  const s = 0.9, WB = 128 * s;
  const go = smooth(clamp((t - (tCarry - 0.4)) / 3.4));
  const fx = lerp(560, 205, go), bx = fx + WB;
  const f = wheelY(H, fx, base, RL, 18 * s), b = wheelY(H, bx, base, RL, 18 * s);
  const drop = smooth(clamp((t - (tCarry + 3.2)) / 0.5));
  // supervisor follows the robot
  const sup = smooth(clamp((t - (tCarry - 0.1)) / 3.6));
  const sx = lerp(640, 420, sup);
  K.drawPerson(ctx, sx, 1012, 0.95, { t, pose: t > tClose ? 'point' : 'stand', walk: sup > 0 && sup < 1 ? t : undefined, mood: 'neutral', shirt: '#ff8a3d', skin: 2, hair: 1, hairStyle: 'short', seed: 11, flip: true });
  bot(ctx, H, { t, s, back: { x: bx, y: b.y, lift: b.lift }, front: { x: fx, y: f.y, lift: f.lift }, box: drop < 0.02, crouch: drop * (1 - smooth(clamp((t - tCarry - 4.2) / 0.5))), seed: 4, accent: info.accent });
  if (drop >= 0.02) pkg(ctx, H, lerp(fx + 10, 150, drop), lerp(f.y - 110 * s, 940, drop) - Math.sin(Math.PI * drop) * 30, 0.75);
  // driver walks package 2 to the right door
  const dr = smooth(clamp((t - (tDriver - 0.3)) / 2.6));
  const dx = lerp(600, 780, dr);
  const dy = 1012 - 30 * smooth(clamp((dx - 690) / 30));
  const put = smooth(clamp((t - (tDriver + 2.5)) / 0.4));
  K.drawPerson(ctx, dx, dy, 0.95, { t, pose: 'stand', walk: dr > 0 && dr < 1 ? t : undefined, mood: 'happy', shirt: '#2f6f8f', skin: 4, hair: 0, hairStyle: 'short', seed: 33 });
  if (t > tDriver - 0.3) pkg(ctx, H, lerp(dx + 34, 845, put), lerp(dy - 70, 970, put), 0.6);
  // labels
  if (t < tAmb - 0.15) pill(ctx, K, 487, 610, K.popIn(t, tStop - 0.15, 0.4), P.stopText || 'One stop, two doors', { size: 30, dot: true });
  pill(ctx, K, 270, 700, K.popIn(t, tCarry + 0.2, 0.4), P.doorsA || 'Robot: package 1', { size: 26 });
  pill(ctx, K, 730, 700, K.popIn(t, tDriver + 0.2, 0.4), P.doorsB || 'Driver: package 2', { size: 26 });
  pill(ctx, K, 487, 610, K.popIn(t, tAmb - 0.15, 0.45), P.ambassador == null ? 'Safety supervisor' : P.ambassador, { accent: true, size: 30 });
  if (t > tAmb) {
    // dotted sightline from the supervisor to the robot
    const a = smooth(clamp((t - tAmb) / 0.6));
    ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = H.rgba(info.accent, 0.85 * a); ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(sx - 10, 1012 - 205 * 0.95); ctx.quadraticCurveTo((sx + fx) / 2, 700, fx + 30, f.y - 95 * s); ctx.stroke(); ctx.restore();
    // arrow from the pill down to the supervisor
    ctx.save(); ctx.strokeStyle = H.rgba(info.accent, a); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(487, 615); ctx.lineTo(sx + 10, 1012 - 250 * 0.95); ctx.stroke(); ctx.restore();
  }
}

// ---------- optout: preferences toggle ----------
function optout(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, smooth, lerp } = H;
  const tPorch = cueOf(info, P.porchCue, D * 0.38);
  const tOpt = cueOf(info, P.optCue, D * 0.68);
  const tVia = cueOf(info, P.viaCue, D * 0.85);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: D, zoom: 1.04, x: 520, y: 770 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  const base = 1000, R = porchRisers(), s = 1.0, WB = 128 * s;
  house(ctx, H, 640, 1090, 880, 860, { winX: 960 });
  drawGround(ctx, R, base, 380, 1090, '#8a7aa8', '#5a4d78', '#4a3f66');
  // resident on the porch with a phone
  K.drawPerson(ctx, 760, 888, 1.05, { t, pose: 'phone', mood: t > tOpt ? 'happy' : 'neutral', shirt: 1, skin: 3, hair: 4, hairStyle: 'curly', seed: 41, flip: true });
  // robot waits at the foot of the stairs, then backs off after the opt-out
  const back = smooth(clamp((t - tOpt - 0.2) / 1.2));
  const fx = lerp(385, 290, back), bx = fx - WB;
  const f = wheelY(H, fx, base, R, 18 * s), b = wheelY(H, bx, base, R, 18 * s);
  bot(ctx, H, { t, s, back: { x: bx, y: b.y, lift: b.lift }, front: { x: fx, y: f.y, lift: f.lift }, box: true, seed: 5, accent: info.accent });
  // "?" over the porch when asked
  const q = K.popIn(t, tPorch - 0.1, 0.4) * (1 - smooth(clamp((t - tOpt) / 0.4)));
  if (q > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, q); ctx.fillStyle = info.accent; ctx.font = H.font('display', 84); ctx.textAlign = 'center'; ctx.fillText('?', 560, 760 + Math.sin(t * 3) * 6); ctx.restore(); }
  // preferences card (top-left)
  const cp = K.popIn(t, 0.25, 0.5);
  if (cp > 0) {
    const X0 = 135, Y0 = 560, W = 470, Hh = 200;
    ctx.save(); ctx.translate(X0 + W / 2, Y0 + Hh / 2); const k = Math.min(1.03, cp); ctx.scale(k, k); ctx.translate(-(X0 + W / 2), -(Y0 + Hh / 2));
    H.roundRect(ctx, X0, Y0, W, Hh, 24); ctx.fillStyle = 'rgba(12,14,28,0.92)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.font = H.font('ui', 24); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(P.prefTitle || 'Delivery preferences', X0 + 28, Y0 + 40);
    ctx.fillStyle = '#fff'; const fr = H.fitText(ctx, P.prefRow || 'Robot deliveries', 'display', 34, 22, W - 28 - 140); ctx.font = fr.font; ctx.fillText(fr.text, X0 + 28, Y0 + 100);
    // toggle
    const off = smooth(clamp((t - tOpt) / 0.35));
    const tx = X0 + W - 120, ty = Y0 + 100;
    H.roundRect(ctx, tx, ty - 26, 92, 52, 26); ctx.fillStyle = H.mixHex('#3fbf7f', '#5a6078', off); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(lerp(tx + 66, tx + 26, off), ty, 21, 0, Math.PI * 2); ctx.fill();
    ctx.font = H.font('ui', 26); ctx.fillStyle = off > 0.5 ? '#ff9b7a' : '#7ee0a8';
    ctx.fillText(off > 0.5 ? (P.offText || 'Opted out') : (P.onText || 'On'), X0 + 28, Y0 + 158);
    ctx.restore();
  }
  pill(ctx, K, 345, 830, K.popIn(t, tVia - 0.15, 0.45), P.via || 'via customer service', { accent: true, size: 28 });
}

// ---------- caveat: early stages, unknowns ----------
function caveat(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, smooth } = H;
  const tEarly = cueOf(info, P.earlyCue, D * 0.17);
  const tHasnt = cueOf(info, P.hasntCue, D * 0.38);
  const tMany = cueOf(info, P.manyCue, D * 0.48);
  const tOwn = cueOf(info, P.ownCue, D * 0.85);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: D, zoom: 1.04, x: 487, y: 780 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const s = 0.85, WB = 128 * s;
  // ghost robots (how many?)
  const gp = smooth(clamp((t - tMany + 0.2) / 0.8));
  const gx = [150, 300, 680, 830];
  gx.forEach((x, i) => {
    const a = gp * (0.45 - 0.05 * i);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    bot(ctx, H, { t: t + i, s: 0.62, back: { x: x - 45, y: 1000 }, front: { x: x + 45, y: 1000 }, box: false, seed: 6 + i, accent: info.accent });
    ctx.restore();
    const qp = K.popIn(t, tMany + 0.1 + i * 0.12, 0.4);
    if (qp > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, qp); ctx.fillStyle = info.accent; ctx.font = H.font('display', 56); ctx.textAlign = 'center'; ctx.fillText('?', x, 890 + Math.sin(t * 2.5 + i) * 5); ctx.restore(); }
  });
  // the one robot we've seen (centre), idling, with its box
  const fx = 487 + WB / 2;
  bot(ctx, H, { t, s, back: { x: fx - WB, y: 1000 }, front: { x: fx, y: 1000 }, box: true, seed: 6, accent: info.accent });
  // "on its own?" dashed ring around the centre robot
  const op = smooth(clamp((t - tOwn + 0.3) / 0.6));
  if (op > 0) {
    ctx.save(); ctx.setLineDash([12, 12]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = H.rgba(info.accent, 0.9 * op); ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(487, 935, 135, 90, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  pill(ctx, K, 487, 600, K.popIn(t, tEarly - 0.15, 0.45), P.early || 'Early stages', { accent: true, size: 32 });
  // unknowns card
  const cp = K.popIn(t, tHasnt - 0.15, 0.45);
  if (cp > 0) {
    const X0 = 150, X1 = 825, Y0 = 622;
    ctx.save(); ctx.translate(487, Y0 + 80); const k = Math.min(1.03, cp); ctx.scale(k, k); ctx.translate(-487, -(Y0 + 80));
    H.roundRect(ctx, X0, Y0, X1 - X0, 172, 24); ctx.fillStyle = 'rgba(12,14,28,0.92)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.font = H.font('ui', 24); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(P.unknownTitle || "Company hasn't said", X0 + 30, Y0 + 36);
    const rows = P.unknowns || ['How many robots', 'How much they do alone'];
    const rowAt = [tMany, tOwn];
    rows.forEach((r, i) => {
      const rp = K.popIn(t, rowAt[i] - 0.2, 0.35);
      if (rp <= 0) return;
      const y = Y0 + 80 + i * 54;
      ctx.save(); ctx.globalAlpha = Math.min(1, rp);
      ctx.fillStyle = '#fff'; const fr = H.fitText(ctx, String(r), 'display', 32, 20, X1 - X0 - 120); ctx.font = fr.font; ctx.textAlign = 'left'; ctx.fillText(fr.text, X0 + 30, y);
      ctx.fillStyle = info.accent; ctx.font = H.font('display', 40); ctx.textAlign = 'right'; ctx.fillText('?', X1 - 34, y);
      ctx.restore();
    });
    ctx.restore();
  }
}
