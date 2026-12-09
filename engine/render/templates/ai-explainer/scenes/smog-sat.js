// Scene "smog-sat" (full frame; promoted from the 2026-12-09 explainer). An air-quality satellite measures the smog
// plume from the gas turbines that power an AI data center (fits: AI power plants / pollution / emissions measured
// from space, environmental cost of data centers, regulators ordering turbines removed). Generic shapes only: a plain data-center building, trailer-mounted gas turbines with
// exhaust stacks, a generic satellite, cartoon neighbours and a cartoon scientist; companies and places as text pills.
// Modes (one beat each):
//   hook      cold open: the satellite's scan cone is already on the brown plume at frame 0; satellite "pixels" light
//             up over the plume, a reticle locks and a DETECTED stamp lands (peak < 2.5 s)
//   study     a scientist at a laptop (who pill), the satellite (sat pill) beams down on the data center (dc pill,
//             company pill, place pin)
//   number    data center left, turbines right linked by a cable, dashed `dist` measure; beam from space; big count
//             `value` `unit`; `peak` pill while the plume swells
//   controls  two bars (expected vs measured, height ratio `ratio`, default the number in `times`) grow to a big
//             `times` label; then a grid of `total` (<= 70) turbines with `good` of them lit and clean (`goodLabel`,
//             `cut` pills), the rest puffing smoke
//   street    houses + neighbours under drifting haze; `smog` pill, lungs/heart icons (`health`); stack with a crossed
//             gauge (`noMon`); satellite scans the stack, check (`check`)
//   caveat    data timeline ending at `end`; an agreed-order document gets a stamp (`who`); turbines roll off on a
//             truck with a `remove` pill; a question card `q` + `not` pill
// Cue params are narration words ("word#n" = (n+1)th time) or seconds; without them fractions of the beat.
// Text params (generic defaults): hook stamp, tag | study who, sat, dc, co, place | number dist, dcLabel, tbLabel,
// value (number), unit, sub, peak | controls times, ratio, expLabel, expSub, measLabel, measSub, total, good,
// gridTitle, cut, goodLabel | street smog, health, noMon, check | caveat from, end, now, endLabel, stamp, who,
// remove, when, q, not. All pills stay inside x 135-840.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, mixHex, rgba } = H;
  const TAU = Math.PI * 2;
  const fract = (x) => x - Math.floor(x);
  const cue = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const mm = String(w).match(/^(.*)#(\d+)$/);
    const v = mm ? info.timeOf(mm[1], +mm[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const pop = (t0) => K.popIn(t, t0, 0.4);
  const fin = (t0, d = 0.35) => smooth(clamp((t - t0) / d));
  const GY = 1010;               // ground line
  const BROWN = '#b4743f';

  // ---------------------------------------------------------------- shared drawing
  function sky(dark = 0.6) {
    const g = ctx.createLinearGradient(0, 0, 0, GY);
    g.addColorStop(0, mixHex('#1b2350', '#070a1c', dark)); g.addColorStop(0.7, mixHex('#4a4677', '#1a2048', dark));
    g.addColorStop(1, mixHex('#c27a5c', '#3a3157', dark));
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, GY);
    for (let i = 0; i < 60; i++) {
      const sx = H.hash(i, 31) * 1080, sy = H.hash(i, 32) * 700;
      ctx.globalAlpha = (0.25 + 0.5 * Math.abs(Math.sin(t * (0.7 + H.hash(i, 33)) + i))) * dark;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(sx, sy, 2.4, 2.4);
    }
    ctx.globalAlpha = 1;
    // far hills
    ctx.fillStyle = mixHex('#2c2a4a', '#141833', dark);
    ctx.beginPath(); ctx.moveTo(0, GY);
    for (let x = 0; x <= 1080; x += 40) ctx.lineTo(x, GY - 40 - 26 * Math.sin(x * 0.006 + 1.3) - 14 * Math.sin(x * 0.017));
    ctx.lineTo(1080, GY); ctx.closePath(); ctx.fill();
  }
  function ground() {
    const g = ctx.createLinearGradient(0, GY, 0, 1920); g.addColorStop(0, '#2b3150'); g.addColorStop(0.3, '#1a1e33'); g.addColorStop(1, '#0b0d18');
    ctx.fillStyle = g; ctx.fillRect(0, GY, 1080, 1920 - GY);
    ctx.fillStyle = '#3a4166'; ctx.fillRect(0, GY, 1080, 6);
  }
  // trailer-mounted gas turbine standing at (x, y): a long enclosure on a flatbed with an exhaust stack at the right end
  function turbine(x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 230);
    roundRect(ctx, -110, -34, 220, 14, 4); ctx.fillStyle = '#3d4566'; ctx.fill();          // flatbed
    for (const wx of [-80, -55, 70]) { ctx.beginPath(); ctx.arc(wx, -12, 12, 0, TAU); ctx.fillStyle = '#151827'; ctx.fill(); ctx.beginPath(); ctx.arc(wx, -12, 5, 0, TAU); ctx.fillStyle = '#6b7396'; ctx.fill(); }
    const body = o.scr ? mixHex('#dfe4f1', ACC, 0.35) : '#d3d8e6';
    roundRect(ctx, -100, -104, 170, 72, 8); ctx.fillStyle = body; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(10, -104, 60, 72);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#9aa3bd'; ctx.fillRect(-86 + i * 16, -92, 8, 46); }      // louvres
    roundRect(ctx, 72, -150, 30, 118, 5); ctx.fillStyle = '#8f97b3'; ctx.fill();          // stack
    roundRect(ctx, 68, -158, 38, 14, 4); ctx.fillStyle = '#6b7396'; ctx.fill();
    if (o.scr) {                                                                         // control unit + check
      roundRect(ctx, 34, -138, 34, 34, 6); ctx.fillStyle = ACC; ctx.fill();
      ctx.strokeStyle = '#10131f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(42, -121); ctx.lineTo(49, -113); ctx.lineTo(61, -129); ctx.stroke();
    }
    const led = Math.sin(t * 4 + x * 0.05) > 0;
    ctx.beginPath(); ctx.arc(-70, -60, 5, 0, TAU); ctx.fillStyle = led ? '#ff6b4a' : '#4a2a2a'; ctx.fill();
    ctx.restore();
    return { sx: x + 87 * s, sy: y - 158 * s };
  }
  // exhaust puffs rising from (x, y); k = amount 0..1, clean = faint white
  function puffs(x, y, s, k, clean, seed = 0) {
    if (k <= 0) return;
    for (let i = 0; i < 9; i++) {
      const u = fract(t * 0.45 + H.hash(i, 41 + seed));
      const px = x + u * 90 * s + Math.sin(u * 6 + i) * 8 * s, py = y - u * 180 * s;
      const r = (10 + u * 34) * s;
      ctx.globalAlpha = k * (1 - u) * (clean ? 0.25 : 0.6);
      ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fillStyle = clean ? '#e9eef8' : mixHex(BROWN, '#6e5a4e', u); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // big drifting plume: base at (x, y), grows up-left; k = density 0..1, size scale
  function plume(x, y, k, size = 1) {
    if (k <= 0) return;
    for (let i = 0; i < 26; i++) {
      const u = fract(t * 0.09 + H.hash(i, 51));
      const px = x - u * 420 * size + Math.sin(u * 5 + i * 1.7) * 30 + (H.hash(i, 52) - 0.5) * 120 * size;
      const py = y - 40 - u * 330 * size - H.hash(i, 53) * 60;
      const r = (40 + u * 120) * size;
      ctx.globalAlpha = k * Math.sin(Math.PI * Math.min(1, u * 1.2 + 0.08)) * 0.32;
      ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fillStyle = mixHex('#c98a4a', '#8b5e44', H.hash(i, 54)); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // plume density estimate for the satellite pixels (centre cx, cy; radius rx, ry)
  const dens = (px, py, cx, cy, rx, ry) => Math.exp(-(((px - cx) / rx) ** 2 + ((py - cy) / ry) ** 2));
  // satellite pixels: grid over rect, revealed left->right up to `scan` (0..1)
  function pixels(x0, y0, w, h, cell, scan, cx, cy, rx, ry, k = 1) {
    if (k <= 0 || scan <= 0) return;
    const cols = Math.round(w / cell), rows = Math.round(h / cell);
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const px = x0 + c * cell, py = y0 + r * cell;
      const rv = clamp((scan * (cols + 3) - c) / 3);
      if (rv <= 0) continue;
      const d = dens(px + cell / 2, py + cell / 2, cx, cy, rx, ry);
      const col = d > 0.65 ? '#ff4d3d' : d > 0.35 ? '#ff8a3d' : d > 0.15 ? '#ffc24d' : null;
      ctx.globalAlpha = k * rv * (col ? 0.55 : 0.12);
      ctx.fillStyle = col || '#9fb4ff';
      ctx.fillRect(px + 2, py + 2, cell - 4, cell - 4);
    }
    ctx.globalAlpha = 1;
  }
  function sat(x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
    for (const side of [-1, 1]) {
      const x0 = side > 0 ? 70 : -70 - 140;
      ctx.fillStyle = '#8a93a8'; ctx.fillRect(side > 0 ? 44 : -70, -5, 26, 10);
      roundRect(ctx, x0, -34, 140, 68, 6); ctx.fillStyle = '#2a4aa8'; ctx.fill();
      ctx.strokeStyle = 'rgba(200,220,255,0.55)'; ctx.lineWidth = 2; roundRect(ctx, x0, -34, 140, 68, 6); ctx.stroke();
      for (let c = 1; c < 4; c++) { ctx.beginPath(); ctx.moveTo(x0 + 35 * c, -34); ctx.lineTo(x0 + 35 * c, 34); ctx.stroke(); }
      const gx = x0 + fract(t * 0.3 + (side > 0 ? 0.5 : 0)) * 200 - 30;
      ctx.save(); roundRect(ctx, x0, -34, 140, 68, 6); ctx.clip();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(gx, -34); ctx.lineTo(gx + 24, -34); ctx.lineTo(gx + 4, 34); ctx.lineTo(gx - 20, 34); ctx.fill();
      ctx.restore();
    }
    roundRect(ctx, -44, -56, 88, 112, 12); ctx.fillStyle = '#dfe4f1'; ctx.fill();
    ctx.save(); roundRect(ctx, -44, -56, 88, 112, 12); ctx.clip(); ctx.fillStyle = '#d9a441'; ctx.fillRect(-44, -56, 88, 34); ctx.restore();
    // downward-looking instrument lens
    roundRect(ctx, -26, 40, 52, 30, 8); ctx.fillStyle = '#5c6584'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 66, 16, 0, Math.PI); ctx.fillStyle = '#121527'; ctx.fill();
    if (o.on) K.glow(ctx, 0, 72, 50, ACC, 0.6 * o.on);
    ctx.beginPath(); ctx.arc(0, 66, 8, 0, Math.PI); ctx.fillStyle = o.on ? ACC : '#3b4260'; ctx.fill();
    ctx.beginPath(); ctx.arc(28, -36, 5, 0, TAU); ctx.fillStyle = Math.sin(t * 5) > 0.2 ? ACC : '#3b4260'; ctx.fill();
    ctx.restore();
  }
  // scan cone from (ax, ay) down to a footprint centred at (bx, by) of half-width w
  function cone(ax, ay, bx, by, w, k) {
    if (k <= 0) return;
    ctx.save();
    const g = ctx.createLinearGradient(0, ay, 0, by); g.addColorStop(0, rgba(ACC, 0.42 * k)); g.addColorStop(1, rgba(ACC, 0.08 * k));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ax - 10, ay); ctx.lineTo(ax + 10, ay); ctx.lineTo(bx + w, by); ctx.lineTo(bx - w, by); ctx.closePath(); ctx.fill();
    // scan lines sliding down the cone
    ctx.strokeStyle = rgba(ACC, 0.5 * k); ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const u = fract(t * 0.8 + i / 3), yy = lerp(ay, by, u), hw = lerp(10, w, u);
      ctx.globalAlpha = Math.sin(Math.PI * u); ctx.beginPath(); ctx.moveTo(lerp(ax, bx, u) - hw, yy); ctx.lineTo(lerp(ax, bx, u) + hw, yy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.ellipse(bx, by, w, w * 0.18, 0, 0, TAU); ctx.strokeStyle = rgba(ACC, 0.7 * k); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
  }
  function reticle(x, y, r, k) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate((1 - k) * 0.8);
    const rr = r * (1.6 - 0.6 * k);
    ctx.strokeStyle = rgba(ACC, k); ctx.lineWidth = 6;
    for (let q = 0; q < 4; q++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(rr, rr - 40); ctx.lineTo(rr, rr); ctx.lineTo(rr - 40, rr); ctx.stroke(); }
    ctx.restore();
  }
  function dataCenter(x, y, s, act = 0.8, label) { K.drawDataCenter(ctx, x, y, s, { t, activity: act, label }); }
  function pill(x, y, k, text, o = {}) {
    if (k <= 0) return;
    const size = o.size || 28;
    ctx.save(); ctx.font = H.font('ui', size); ctx.letterSpacing = '1px';
    const hw = (ctx.measureText(text).width + size * 1.4 + (o.dot ? size * 0.8 : 0)) / 2 + 4;
    const cx = hw * 2 > 705 ? 487 : clamp(x, 135 + hw, 840 - hw);
    ctx.globalAlpha = clamp(k);
    K.drawLabel(ctx, cx, y, Math.min(1.08, k), { text, size, dot: o.dot, accent: o.accent });
    ctx.restore();
  }
  // big number panel centred at (x, y)
  function bigNum(x, y, k, value, unit, sub) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    roundRect(ctx, -270, -110, 540, 200, 28); ctx.fillStyle = 'rgba(8,10,22,0.88)'; ctx.fill();
    ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -270, -110, 540, 200, 28); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const f = H.fitText(ctx, value, 'display', 110, 60, 330); ctx.font = H.font('display', f.size);
    const vw = ctx.measureText(value).width; ctx.font = H.font('bold', 46); const uw = ctx.measureText(' ' + unit).width;
    const x0 = -(vw + uw) / 2;
    ctx.textAlign = 'left'; ctx.font = H.font('display', f.size); ctx.fillStyle = ACC; ctx.fillText(value, x0, 20);
    ctx.font = H.font('bold', 46); ctx.fillStyle = '#ffffff'; ctx.fillText(' ' + unit, x0 + vw, 20);
    if (sub) { ctx.textAlign = 'center'; ctx.font = H.font('ui', 28); ctx.fillStyle = 'rgba(255,255,255,0.78)'; ctx.fillText(sub, 0, 66); }
    ctx.restore();
  }
  function house(x, y, s, col, lit) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 200);
    roundRect(ctx, -90, -130, 180, 130, 6); ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(20, -130, 70, 130);
    ctx.beginPath(); ctx.moveTo(-108, -128); ctx.lineTo(0, -210); ctx.lineTo(108, -128); ctx.closePath(); ctx.fillStyle = '#5a3d4f'; ctx.fill();
    roundRect(ctx, -22, -70, 44, 70, 4); ctx.fillStyle = '#3a2a36'; ctx.fill();
    for (const wx of [-62, 38]) { roundRect(ctx, wx, -104, 30, 30, 3); ctx.fillStyle = lit ? 'rgba(255,220,140,0.9)' : '#1b2038'; ctx.fill(); }
    ctx.restore();
  }
  function lungsIcon(x, y, k) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, 66, 0, TAU); ctx.fillStyle = 'rgba(8,10,22,0.85)'; ctx.fill(); ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#ff8a8a'; ctx.fillRect(-4, -40, 8, 26);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 22, 8, 18, 32, sd * -0.2, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function heartIcon(x, y, k) {
    if (k <= 0) return;
    const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 7));
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, 66, 0, TAU); ctx.fillStyle = 'rgba(8,10,22,0.85)'; ctx.fill(); ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 3; ctx.stroke();
    ctx.scale(beat, beat); ctx.fillStyle = '#ff5a6a';
    ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-46, -2, -30, -40, 0, -18); ctx.bezierCurveTo(30, -40, 46, -2, 0, 30); ctx.fill();
    ctx.restore();
  }

  ctx.save();
  const mode = P.mode || 'hook';

  // ================================================================ hook
  if (mode === 'hook') {
    sky(0.7);
    const sx = 500, sy = 470;
    const cx = 560, cy = 800;                                   // plume centre
    plume(760, 960, 1, 1.05);
    for (let i = 0; i < 4; i++) { const tb = turbine(620 + i * 95, GY + 8 - i * 6, 0.62); puffs(tb.sx, tb.sy, 0.8, 1, false, i); }
    dataCenter(250, GY + 10, 0.8, 0.9);
    ground();
    const scan = clamp(t / 1.5);
    cone(sx, sy + 50, cx, 950, 330, 1);
    pixels(260, 620, 640, 370, 46, scan, cx + 30, cy, 230, 130, 0.95);
    sat(sx, sy + K.bob(t, 4, 0.5), 0.8, { on: 1 });
    const lock = clamp((t - 1.3) / 0.5);
    reticle(cx + 30, cy, 150, smooth(lock));
    if (t > 1.75) K.drawStamp(ctx, 790, 720, 0.8, { kind: 'check', text: P.stamp || 'DETECTED', land: (t - 1.75) / 0.45 });
    pill(cx + 30, 600, pop(1.6), P.tag || 'Pollution plume', { dot: true });
  }

  // ================================================================ study
  else if (mode === 'study') {
    const tWho = cue(P.whoCue, D * 0.12), tSat = cue(P.satCue, D * 0.38), tDc = cue(P.dcCue, D * 0.5), tCo = cue(P.coCue, D * 0.8), tPlace = cue(P.placeCue, D * 0.9);
    sky(0.55);
    const beamK = fin(tSat, 0.5);
    const dcGlow = fin(tDc, 0.4);
    plume(900, 990, 0.55 + 0.3 * dcGlow, 0.7);
    for (let i = 0; i < 2; i++) { const tb = turbine(830 + i * 90, GY + 6, 0.5); puffs(tb.sx, tb.sy, 0.6, 1, false, i); }
    dataCenter(630, GY + 12, 0.95, 0.5 + 0.5 * dcGlow);
    ground();
    // scientist + laptop on the left
    const wx = 265;
    K.drawDesk(ctx, wx + 20, GY + 20, 0.9);
    K.drawLaptop(ctx, wx + 60, GY + 20 - 96, 0.62, { t, screen: 'chart', typing: 1 });
    K.drawPerson(ctx, wx - 70, GY + 28, 1.35, { t, pose: t < tSat ? 'sit-laptop' : 'point', mood: 'happy', hair: 2, hairStyle: 'bun', shirt: 1, skin: 2, look: 1, talk: info.env * 0.3 });
    // satellite drifting in from the top right
    const sIn = K.slideIn(t, 0.1, 1.2, 260);
    const sX = 760 + sIn * 0.6, sY = 480 - sIn * 0.3 + K.bob(t, 4, 0.5);
    cone(sX, sY + 50, 630, 900, 220, beamK);
    pixels(420, 760, 460, 230, 46, clamp((t - tSat) / 2), 650, 870, 200, 110, beamK);
    sat(sX, sY, 0.75, { on: beamK });
    pill(wx, 690, pop(tWho), P.who || 'Researchers', { dot: true, size: 26 });
    pill(400, 500, pop(tSat), P.sat || 'Air-quality satellite', { size: 26 });
    pill(640, 640, pop(tDc), P.dc || 'Data center', { accent: true, size: 32 });
    pill(640, 712, pop(tCo), P.co || 'Runs AI models', { size: 26 });
    pill(640, 784, pop(tPlace), P.place || 'Next to homes', { dot: true, size: 26 });
  }

  // ================================================================ number
  else if (mode === 'number') {
    const tMile = cue(P.distCue, D * 0.18), tSpace = cue(P.spaceCue, D * 0.3), tCount = cue(P.countCue, D * 0.47), tPeak = cue(P.peakCue, D * 0.85);
    sky(0.6);
    const peakK = fin(tPeak, 0.8);
    plume(820, 980, 0.7 + 0.3 * fin(tCount, 1.5), 0.85 + 0.35 * peakK);
    const stacks = [];
    for (let i = 0; i < 3; i++) { const tb = turbine(650 + i * 105, GY + 10 - i * 8, 0.66); stacks.push(tb); }
    stacks.forEach((tb, i) => puffs(tb.sx, tb.sy, 0.8 + 0.3 * peakK, 1, false, i));
    dataCenter(250, GY + 12, 0.8, 0.85);
    ground();
    // cable from turbines to the data center
    const cab = fin(0.2, 0.8);
    ctx.save(); ctx.strokeStyle = rgba(ACC, 0.85); ctx.lineWidth = 5; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(385, GY - 30); ctx.quadraticCurveTo(480, GY - 70, lerp(385, 590, cab), GY - 30); ctx.stroke();
    for (let i = 0; i < 3; i++) { const u = fract(t * 0.7 + i / 3); if (u < cab) { const px = lerp(590, 385, u); ctx.beginPath(); ctx.arc(px, GY - 30 - 40 * Math.sin(Math.PI * u) * 0.9, 7, 0, TAU); ctx.fillStyle = ACC; ctx.fill(); } }
    ctx.restore();
    // dashed distance measure
    const m = fin(tMile, 0.5);
    if (m > 0) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4; ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.moveTo(300, GY + 22); ctx.lineTo(lerp(300, 760, m), GY + 22); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(300, GY + 8); ctx.lineTo(300, GY + 36); ctx.moveTo(lerp(300, 760, m), GY + 8); ctx.lineTo(lerp(300, 760, m), GY + 36); ctx.stroke();
      ctx.restore();
    }
    pill(500, GY - 96, pop(tMile), P.dist || 'Next door', { accent: true, size: 30 });
    // satellite + beam from space
    const bk = fin(tSpace, 0.5);
    sat(215, 480 + K.bob(t, 4, 0.5), 0.42, { on: bk });
    cone(215, 515, 700, 830, 170, bk);
    pixels(520, 640, 370, 280, 46, clamp((t - tSpace) / 1.6), 720, 780, 170, 120, bk * 0.9);
    pill(250, GY - 200, pop(0.3), P.dcLabel || 'AI data center', { size: 26 });
    pill(760, GY - 200, pop(0.6), P.tbLabel || 'Gas turbines', { size: 26 });
    // big count
    const ck = pop(tCount);
    const v = Math.round(lerp(0, Number(P.value || 100), K.motion ? H.easeOutCubic(clamp((t - tCount) / 1.4)) : 1));
    bigNum(600, 560, ck, v.toLocaleString('en-US'), P.unit || 'kg / hour', P.sub || 'of pollution, on average');
    pill(600, 720, pop(tPeak), P.peak || 'Even more at peak', { accent: true, size: 30 });
  }

  // ================================================================ controls
  else if (mode === 'controls') {
    const tTimes = cue(P.timesCue, 0.3), tGrid = cue(P.gridCue, D * 0.42), tGood = cue(P.goodCue, D * 0.54), tCut = cue(P.cutCue, D * 0.88);
    sky(0.75); ground();
    const out = fin(tGrid - 0.4, 0.4);
    // phase 1: bars
    if (out < 1) {
      ctx.save(); ctx.globalAlpha = 1 - out;
      const g = H.easeOutCubic(clamp((t - tTimes) / 1.6));
      const base = 960, maxH = 470, x1 = 320, x2 = 650;
      const ratio = Math.max(1, Number(P.ratio) || parseFloat(String(P.times || '10')) || 10);
      const h2 = maxH * g, h1 = Math.max(6, (maxH / ratio) * Math.min(1, g * 4));
      roundRect(ctx, x1 - 80, base - h1, 160, h1, 10); ctx.fillStyle = '#7f8bb3'; ctx.fill();
      roundRect(ctx, x2 - 80, base - h2, 160, h2, 10); ctx.fillStyle = mixHex(BROWN, '#ff7a3d', 0.4); ctx.fill();
      // smoke wisps off the tall bar
      puffs(x2 + 40, base - h2, 0.8, g, false, 7);
      ctx.fillStyle = '#ffffff'; ctx.font = H.font('ui', 28); ctx.textAlign = 'center';
      ctx.fillText(P.expLabel || 'Expected', x1, base + 50); ctx.fillText(P.expSub || 'standard controls', x1, base + 86);
      ctx.fillText(P.measLabel || 'Measured', x2, base + 50); ctx.fillText(P.measSub || 'from space', x2, base + 86);
      const tk = pop(tTimes + 0.9);
      if (tk > 0) { ctx.save(); ctx.translate(x1 + 10, 640); ctx.scale(tk, tk); ctx.font = H.font('display', 130); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText(P.times || '10×', 0, 0); ctx.restore(); }
      ctx.restore();
    }
    // phase 2: the turbine grid
    if (out > 0) {
      const total = Math.min(70, Math.max(1, Math.round(Number(P.total) || 40))), good = Math.min(total, Math.max(0, Math.round(Number(P.good ?? 10)))), cols = 10, cw = 72, rh = 58;
      const x0 = 487 - (cols * cw) / 2 + cw / 2, y0 = 600;
      const goodK = fin(tGood, 0.5);
      for (let i = 0; i < total; i++) {
        const c = i % cols, r = Math.floor(i / cols);
        const appear = clamp((t - (tGrid - 0.4) - i * 0.012) / 0.25);
        if (appear <= 0) continue;
        const isGood = i < good;
        const x = x0 + c * cw, y = y0 + r * rh;
        ctx.save(); ctx.globalAlpha = appear;
        if (isGood && goodK > 0) K.glow(ctx, x, y - 14, 46, ACC, 0.45 * goodK);
        turbine(x - 8, y + 10, 0.3, { scr: isGood && goodK > 0.5 });
        if (!isGood || goodK < 0.5) puffs(x + 18, y - 38, 0.28, 1, false, i);
        else puffs(x + 18, y - 38, 0.28, 1, true, i);
        ctx.restore();
      }
      const cutK = fin(tCut - 0.1, 0.3);
      pill(487, 500, pop(tGrid) * out * (1 - cutK), P.gridTitle || 'Latest count', { size: 28 });
      pill(487, 500, pop(tCut), P.cut || 'Controls cut the pollution', { dot: true, size: 28 });
      pill(487, 1012, pop(tGood), P.goodLabel || `${good} of ${total} had controls`, { accent: true, size: 30 });
    }
  }

  // ================================================================ street
  else if (mode === 'street') {
    const tSmog = cue(P.smogCue, D * 0.1), tHealth = cue(P.healthCue, D * 0.3), tMon = cue(P.monCue, D * 0.6), tSat = cue(P.satCue, D * 0.82);
    sky(0.5);
    const stackX = 860;
    // distant stack with plume on the right
    ctx.fillStyle = '#8f97b3'; roundRect(ctx, stackX - 22, 640, 44, GY - 640, 6); ctx.fill();
    ctx.fillStyle = '#6b7396'; roundRect(ctx, stackX - 28, 630, 56, 18, 4); ctx.fill();
    puffs(stackX, 630, 1.4, 1, false, 3);
    const hz = 0.45 + 0.55 * fin(tSmog, 1.2);
    house(200, GY + 6, 1.0, '#7d6a9e', true);
    house(430, GY + 6, 0.92, '#5f7fa0', false);
    ground();
    // haze drifting over the street from the stack (right -> left)
    for (let i = 0; i < 16; i++) {
      const u = fract(t * 0.06 + H.hash(i, 61));
      const px = stackX - u * 900, py = 600 + H.hash(i, 62) * 300 + Math.sin(u * 4 + i) * 20;
      ctx.globalAlpha = hz * 0.2 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.arc(px, py, 90 + 60 * H.hash(i, 63), 0, TAU); ctx.fillStyle = '#b98a5c'; ctx.fill();
    }
    ctx.globalAlpha = 1;
    // neighbours
    const worried = t > tHealth;
    K.drawPerson(ctx, 300, GY + 30, 1.35, { t, pose: 'stand', mood: worried ? 'worried' : 'neutral', hair: 1, skin: 3, shirt: 2, look: 1, seed: 3 });
    K.drawPerson(ctx, 580, GY + 30, 1.25, { t, pose: worried ? 'point' : 'phone', mood: worried ? 'worried' : 'neutral', hair: 3, hairStyle: 'curly', skin: 1, shirt: 4, look: 1, seed: 5 });
    pill(487, 470, pop(tSmog) * (1 - fin(tMon - 0.3, 0.4)), P.smog || 'Exhaust → smog', { accent: true, size: 30 });
    // health icons (leave when the monitor part starts)
    const hOut = 1 - fin(tMon - 0.3, 0.4);
    lungsIcon(340, 600, pop(tHealth) * hOut);
    heartIcon(520, 600, pop(tHealth + 0.5) * hOut);
    pill(430, 720, pop(tHealth + 0.7) * hOut, P.health || 'Lungs + heart', { size: 26 });
    const sk = fin(tSat - 0.2, 0.6);
    if (sk > 0) {
      const sY = 480 + K.slideIn(t, tSat - 0.2, 0.6, -120);
      cone(560, sY + 50, stackX - 50, 600, 150, sk);
      pixels(stackX - 250, 470, 320, 184, 46, clamp((t - tSat) / 1.0), stackX - 40, 560, 140, 80, sk);
      sat(560, sY, 0.6, { on: sk });
    }
    // gauge on the stack: crossed (no monitor), then satellite check
    const gk = pop(tMon);
    if (gk > 0) {
      ctx.save(); ctx.translate(stackX - 160, 610); ctx.scale(gk, gk);
      ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU); ctx.fillStyle = 'rgba(8,10,22,0.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 8, 36, Math.PI * 1.1, Math.PI * 1.9); ctx.strokeStyle = '#7f8bb3'; ctx.lineWidth = 8; ctx.stroke();
      const ok = fin(tSat + 0.5, 0.3);
      if (ok < 1) { ctx.globalAlpha = 1 - ok; ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-30, -30); ctx.lineTo(30, 30); ctx.moveTo(30, -30); ctx.lineTo(-30, 30); ctx.stroke(); }
      if (ok > 0) { ctx.globalAlpha = ok; ctx.strokeStyle = ACC; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(-8, 22); ctx.lineTo(30, -24); ctx.stroke(); }
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    pill(stackX - 170, 712, gk * (1 - fin(tSat, 0.3)), P.noMon || 'No in-stack monitor', { size: 24 });
    pill(stackX - 170, 712, pop(tSat + 0.5), P.check || 'Checked from space', { accent: true, size: 26 });
  }

  // ================================================================ caveat
  else if (mode === 'caveat') {
    const tEnd = cue(P.endCue, D * 0.08), tDoc = cue(P.docCue, D * 0.26), tRem = cue(P.remCue, D * 0.43), tQ = cue(P.qCue, D * 0.77), tNot = cue(P.notCue, D * 0.9);
    sky(0.8);
    ground();
    const qOut = fin(tQ - 0.3, 0.45);
    // timeline strip at top
    const tl = fin(0.1, 0.6) * (1 - qOut);
    if (tl > 0) {
      ctx.save(); ctx.globalAlpha = tl;
      const xa = 150, xb = 820, y = 520;
      roundRect(ctx, xa, y - 10, xb - xa, 20, 10); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill();
      const fillTo = lerp(xa, 690, H.easeOutCubic(clamp((t - 0.1) / Math.max(0.4, tEnd))));
      roundRect(ctx, xa, y - 10, fillTo - xa, 20, 10); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.fillText(P.from || 'Start', xa, y - 30);
      ctx.textAlign = 'center'; ctx.fillText(P.end || 'Last data', 690, y - 30);
      ctx.fillText(P.now || 'Now', 800, y + 56);
      // dashed unknown after the end
      ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(700, y); ctx.lineTo(820, y); ctx.stroke(); ctx.setLineDash([]);
      if (t > tEnd) { ctx.beginPath(); ctx.arc(690, y, 16, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill(); }
      ctx.restore();
      pill(560, 620, pop(tEnd) * tl, P.endLabel || 'Data ends', { size: 26 });
    }
    // agreed-order document on the left
    const dk = pop(tDoc) * (1 - qOut);
    if (dk > 0) {
      ctx.save(); ctx.globalAlpha = clamp(dk);
      K.drawDocument(ctx, 230, 960, 1.15 * Math.min(1, dk), { lines: 6, title: true, sign: fin(tDoc + 0.3, 1.2) });
      if (t > tDoc + 0.8) K.drawStamp(ctx, 250, 880, 0.62, { kind: 'check', text: P.stamp || 'AGREED', land: (t - tDoc - 0.8) / 0.45 });
      ctx.restore();
      pill(230, 730, dk, P.who || 'Regulators', { size: 24 });
    }
    // turbines rolling off on the right
    const rk = 1 - qOut;
    if (rk > 0) {
      ctx.save(); ctx.globalAlpha = rk;
      const drive = H.easeInOutCubic(clamp((t - tRem - 0.4) / 3.5));
      for (let i = 0; i < 2; i++) {
        const x = 560 + i * 200 + drive * 520;
        const tb = turbine(x, GY + 6, 0.72);
        puffs(tb.sx, tb.sy, 0.7, 1 - drive, false, i);
      }
      ctx.restore();
      pill(640, 820, pop(tRem) * rk, P.remove || 'Remove the turbines', { accent: true, size: 26 });
      pill(640, 890, pop(tRem + 0.6) * rk, P.when || 'on a timeline', { dot: true, size: 24 });
    }
    // question card
    const qk = pop(tQ);
    if (qk > 0) {
      plume(900, 980, 0.5, 0.8);
      ctx.save(); ctx.translate(487, 700); ctx.scale(qk, qk);
      roundRect(ctx, -330, -170, 660, 300, 30); ctx.fillStyle = 'rgba(8,10,22,0.9)'; ctx.fill();
      ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -330, -170, 660, 300, 30); ctx.stroke();
      ctx.font = H.font('display', 150); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText('?', 0, -10 + K.bob(t, 5, 0.6));
      const f = H.fitText(ctx, P.q || 'Is the air cleaner now?', 'bold', 48, 30, 600); ctx.font = H.font('bold', f.size); ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, 80);
      ctx.restore();
      pill(487, 950, pop(tNot), P.not || 'Not measured yet', { accent: true, size: 30 });
    }
  }
  ctx.restore();
}
