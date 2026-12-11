// Scene "rental-scan" (full frame, 1 beat per mode). Night rental-car return garage with a drive-through AI scanner
// arch (light bars, camera domes, a small kit robot on the beam as "the AI"). A generic cartoon car (no brand, no
// trade dress) rolls through, a scan band sweeps it, a tiny spot on the door gets ringed and a damage bill lands.
// First used 2026-12-11 (AI damage scanners at rental-car returns). Company names appear only as text pills.
// Defaults are neutral placeholders: pass the story's names, amounts and percentages as params.
// modes:
//   hook    (cold open, ~4 s): car already in the arch, scan sweeping at frame 0; ring + magnifier `spot` on a
//           pinhead dot, `billTitle` card with `what` + `amount` slams in by ~1.7 s (on amountCue if given).
//   letter  (~10 s): a letter flies in, `docTitle` / `from` / `date` type in, signature draws; `first` and `second`
//           pills (secondCue); a worried renter on the right; an eye pill `eye` (eyeCue). letterCue starts typing.
//   setup   (~8 s): car drives in (dropCue), stops in the arch (archCue: camera flashes, photo tiles fly to a
//           `photos` pill), `vendor` pill on the beam (vendorCue), scan grid + roaming magnifier + `hunt` (huntCue).
//   bill    (~13 s): renter with a phone at the left, a big `billTitle` card on the right: `place` pill (placeCue),
//           `total` counts up (totalCue), 2 `lines` [{text, value}] (repairCue, feeCue), a `dispute` button that is
//           tapped and fails with `broken` (disputeCue), then a cross `stamp` (stampCue).
//   company (~12 s): the company's side: small cars stream through the arch and get ticks; `side` pill (default
//           "<company>'S SIDE"), counter to `scans` (+ "+" unless `plus: false`) + `scansLabel` (scanCue), a meter
//           fills to `pct` % + `pctLabel` pill (pctCue), a staff member with a tablet + `humans` pill (humanCue),
//           then an optional verbatim quote panel `quote` + `by` (quoteCue; no `quote` = none).
//   caveat  (~10 s): holiday lights, a traveller with a rolling case walks in; `notRuling` card ("A, B": B in accent)
//           with a raised (unstruck) gavel crossed out (rulingCue), gauge filled to `rateV` (0..1) + `rate` text +
//           `still` pill (rateCue), `reply` pill with a clock (replyCue).
// params (defaults): mode ("hook"), billTitle ("DAMAGE BILL"), amount ("$100"), what ("Small dent"),
//   spot ("Pinhead-size"), docTitle ("Letter"), from ("From"), date (""), first ("1st letter"), second ("2nd letter"),
//   eye ("Damage the eye can't see?"), photos ("Thousands of photos"), vendor ("Scanner maker"),
//   hunt ("AI damage check"), place ("Airport"), total (100), lines ([Repairs 40, Fees 60]),
//   dispute ("Dispute charges"), broken ("Link didn't work"), stamp ("COLLECTIONS"), company ("COMPANY"), side,
//   scans (10000), scansLabel ("scans"), pct (90), pctLabel ("no damage found"), humans ("Humans oversee it"),
//   quote (none), by ("Company"), notRuling ("A letter, not a ruling"), rate ("Some false positives"), rateV (0.12),
//   still ("Still true?"), reply ("Company: will respond").
// Cues are narration words ("word#n" = (n+1)th time it is spoken in the scene) or scene seconds; else fractions.
// Fits: any "AI inspects / scores you and sends a bill" story: rental returns, car washes, parking, insurance photos.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const ease = H.easeOutCubic, eio = H.easeInOutCubic;
  const mode = P.mode || 'hook';
  const billTitle = String(P.billTitle || 'DAMAGE BILL');
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const RED = '#ff5a5f', INK = '#141829';
  const text = (s, x, y, kind, size, color, align = 'center', maxW = 800, min = 16) => {
    const ft = H.fitText(ctx, String(s), kind, size, min, maxW); ctx.font = ft.font; ctx.fillStyle = color;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(ft.text, x, y);
  };
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  // ---------------- world: night return garage ----------------
  function garage(holiday) {
    const g = ctx.createLinearGradient(0, 0, 0, 1920);
    g.addColorStop(0, '#0d1230'); g.addColorStop(0.45, '#1c2350'); g.addColorStop(0.52, '#20285a'); g.addColorStop(1, '#0a0d20');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    // back wall panels
    for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.06)'; ctx.fillRect(i * 160, 380, 160, 620); }
    // ceiling beam + lights
    ctx.fillStyle = '#151a3a'; ctx.fillRect(0, 360, 1080, 40);
    for (let i = 0; i < 4; i++) {
      const x = 135 + i * 270;
      roundRect(ctx, x - 70, 398, 140, 12, 6); ctx.fillStyle = '#e8eefc'; ctx.fill();
      const cone = ctx.createLinearGradient(0, 410, 0, 760); cone.addColorStop(0, 'rgba(220,230,255,0.10)'); cone.addColorStop(1, 'rgba(220,230,255,0)');
      ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(x - 70, 410); ctx.lineTo(x + 70, 410); ctx.lineTo(x + 170, 760); ctx.lineTo(x - 170, 760); ctx.closePath(); ctx.fill();
    }
    // holiday string lights along the beam
    if (holiday) {
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = 0; x <= 1080; x += 8) { const y = 418 + 16 * Math.abs(Math.sin((x / 1080) * Math.PI * 4)); x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
      const cols = ['#ff5a5f', ACC, '#4fb0ff', '#ffc94d'];
      for (let i = 0; i < 28; i++) {
        const x = 20 + i * 38.5, y = 422 + 16 * Math.abs(Math.sin((x / 1080) * Math.PI * 4));
        const tw = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7);
        H.glow(ctx, x, y + 6, 16, cols[i % 4], 0.35 * tw);
        ctx.beginPath(); ctx.arc(x, y + 6, 6, 0, Math.PI * 2); ctx.fillStyle = cols[i % 4]; ctx.globalAlpha = 0.5 + 0.5 * tw; ctx.fill(); ctx.globalAlpha = 1;
      }
    }
    // concrete pillars (decor)
    for (const x of [40, 1040]) { roundRect(ctx, x - 26, 400, 52, 600, 6); ctx.fillStyle = '#262d5c'; ctx.fill(); ctx.fillStyle = '#ffc94d'; for (let y = 900; y < 1000; y += 40) ctx.fillRect(x - 26, y, 52, 18); }
    // floor
    const f = ctx.createLinearGradient(0, 1000, 0, 1920); f.addColorStop(0, '#1b2045'); f.addColorStop(0.3, '#121633'); f.addColorStop(1, '#07091a');
    ctx.fillStyle = f; ctx.fillRect(0, 1000, 1080, 920);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, 1000, 1080, 3);
    // lane dashes
    ctx.fillStyle = 'rgba(255,214,90,0.35)';
    for (let i = 0; i < 9; i++) { ctx.beginPath(); const x = i * 140 - 40; ctx.moveTo(x, 1046); ctx.lineTo(x + 80, 1046); ctx.lineTo(x + 76, 1056); ctx.lineTo(x - 4, 1056); ctx.closePath(); ctx.fill(); }
  }

  // ---------------- the car (side view, bottom-centre anchor) ----------------
  function car(x, gy, s, o = {}) {
    const col = o.color || '#9fb3d1', dark = H.mixHex(col, '#000000', 0.28), light = H.mixHex(col, '#ffffff', 0.25);
    const roll = o.roll || 0;
    ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    // ground shadow
    ctx.save(); ctx.scale(1, 0.12); ctx.beginPath(); ctx.arc(0, 0, 230, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fill(); ctx.restore();
    const bounce = o.bounce || 0;
    ctx.translate(0, bounce);
    // cabin
    ctx.beginPath(); ctx.moveTo(-128, -124); ctx.lineTo(-74, -198); ctx.quadraticCurveTo(-66, -206, -54, -206); ctx.lineTo(70, -206);
    ctx.quadraticCurveTo(84, -206, 92, -196); ctx.lineTo(150, -124); ctx.closePath(); ctx.fillStyle = light; ctx.fill();
    // windows
    ctx.fillStyle = '#26365c';
    ctx.beginPath(); ctx.moveTo(-108, -128); ctx.lineTo(-66, -188); ctx.lineTo(-4, -188); ctx.lineTo(-4, -128); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, -128); ctx.lineTo(8, -188); ctx.lineTo(70, -188); ctx.lineTo(124, -128); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.moveTo(-60, -186); ctx.lineTo(-40, -186); ctx.lineTo(-76, -132); ctx.lineTo(-96, -132); ctx.closePath(); ctx.fill();
    // body
    roundRect(ctx, -212, -134, 424, 88, 30); ctx.fillStyle = col; ctx.fill();
    roundRect(ctx, -212, -78, 424, 32, 16); ctx.fillStyle = dark; ctx.fill();
    // wheel arches
    for (const wx of [-128, 128]) { ctx.beginPath(); ctx.arc(wx, -44, 50, Math.PI, 0); ctx.fillStyle = '#0d1022'; ctx.fill(); }
    // door line + handles
    ctx.strokeStyle = rgba('#000000', 0.25); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(2, -132); ctx.lineTo(2, -60); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-104, -128); ctx.lineTo(-110, -62); ctx.stroke();
    roundRect(ctx, -40, -112, 26, 7, 3.5); ctx.fillStyle = dark; ctx.fill();
    roundRect(ctx, 68, -112, 26, 7, 3.5); ctx.fill();
    // lights
    roundRect(ctx, 192, -122, 22, 18, 8); ctx.fillStyle = '#fff6cf'; ctx.fill();
    if (o.lights) H.glow(ctx, 216, -112, 60, '#fff6cf', 0.35);
    roundRect(ctx, -214, -122, 14, 20, 6); ctx.fillStyle = '#ff5a5f'; ctx.fill();
    // wheels
    for (const wx of [-128, 128]) {
      ctx.beginPath(); ctx.arc(wx, -40, 40, 0, Math.PI * 2); ctx.fillStyle = '#171a2c'; ctx.fill();
      ctx.beginPath(); ctx.arc(wx, -40, 20, 0, Math.PI * 2); ctx.fillStyle = '#aab3c8'; ctx.fill();
      ctx.save(); ctx.translate(wx, -40); ctx.rotate(roll); ctx.strokeStyle = '#5d6680'; ctx.lineWidth = 4;
      for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 17); ctx.stroke(); }
      ctx.restore();
    }
    // the tiny spot (pinhead)
    if (o.spot) { ctx.beginPath(); ctx.arc(60, -96, 2.2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(30,34,60,0.9)'; ctx.fill(); }
    // green tick above roof (company mode)
    if (o.tick > 0) {
      const k = o.tick;
      ctx.save(); ctx.translate(0, -250); ctx.scale(k, k);
      ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-3, 11); ctx.lineTo(16, -12); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  const spotPos = (x, gy, s) => [x + 60 * s, gy - 96 * s];

  // ---------------- the scanner arch ----------------
  function arch(cx, gy, half, hgt, o = {}) {
    const top = gy - hgt, on = o.on == null ? 1 : o.on;
    const pulse = 0.6 + 0.4 * Math.sin(t * 5);
    // back glow
    H.glow(ctx, cx, gy - hgt / 2, half * 1.2, ACC, 0.08 * on);
    for (const sx of [-1, 1]) {
      const px = cx + sx * half;
      roundRect(ctx, px - 26, top, 52, hgt, 10); ctx.fillStyle = '#2c3466'; ctx.fill();
      roundRect(ctx, px - 26 + (sx < 0 ? 40 : 0), top + 30, 12, hgt - 50, 6); ctx.fillStyle = H.mixHex('#2c3466', ACC, on * pulse); ctx.fill();
      // camera domes
      for (let k = 0; k < 3; k++) {
        const cy = top + 90 + k * (hgt - 150) / 2;
        ctx.beginPath(); ctx.arc(px - sx * 30, cy, 14, 0, Math.PI * 2); ctx.fillStyle = '#10142c'; ctx.fill();
        ctx.beginPath(); ctx.arc(px - sx * 30, cy, 6, 0, Math.PI * 2); ctx.fillStyle = on > 0.5 ? ACC : '#3a4270'; ctx.fill();
      }
    }
    roundRect(ctx, cx - half - 40, top - 56, half * 2 + 80, 66, 16); ctx.fillStyle = '#323b74'; ctx.fill();
    roundRect(ctx, cx - half - 20, top - 4, half * 2 + 40, 10, 5); ctx.fillStyle = H.mixHex('#2c3466', ACC, on * pulse); ctx.fill();
    for (let k = 0; k < 5; k++) {
      const x = cx - half + 40 + k * (half * 2 - 80) / 4;
      ctx.beginPath(); ctx.arc(x, top + 18, 12, 0, Math.PI * 2); ctx.fillStyle = '#10142c'; ctx.fill();
      ctx.beginPath(); ctx.arc(x, top + 18, 5, 0, Math.PI * 2); ctx.fillStyle = on > 0.5 ? ACC : '#3a4270'; ctx.fill();
    }
    // the AI: a small kit robot riding the beam
    if (o.robot !== false) K.drawRobot(ctx, cx, top - 50, o.robotScale || 0.55, { t, state: o.robotState || 'working', seed: 5 });
  }
  function sweep(cx, gy, half, hgt, u, a = 1) { // a vertical scan band at fraction u across the arch opening
    const x = cx - half + 30 + u * (half * 2 - 60);
    ctx.save(); ctx.beginPath(); ctx.rect(cx - half + 26, gy - hgt + 30, half * 2 - 52, hgt - 30); ctx.clip();
    const g = ctx.createLinearGradient(x - 60, 0, x + 60, 0);
    g.addColorStop(0, rgba(ACC, 0)); g.addColorStop(0.5, rgba(ACC, 0.42 * a)); g.addColorStop(1, rgba(ACC, 0));
    ctx.fillStyle = g; ctx.fillRect(x - 60, gy - hgt, 120, hgt);
    ctx.fillStyle = rgba(ACC, 0.9 * a); ctx.fillRect(x - 2, gy - hgt + 30, 4, hgt - 30);
    ctx.restore();
  }
  function ring(x, y, k, r = 34, col = RED) {
    if (k <= 0) return;
    const p = 0.5 + 0.5 * Math.sin(t * 9);
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.globalAlpha = clamp(k);
    ctx.beginPath(); ctx.arc(x, y, r * (1 + 1.5 * (1 - clamp(k))), 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2; ctx.globalAlpha = clamp(k) * (0.3 + 0.5 * p); ctx.beginPath(); ctx.arc(x, y, r + 12 + 6 * p, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  function magnifier(x, y, r, k, fromX, fromY, label) { // inset showing a door panel with a tiny dot
    if (k <= 0) return;
    ctx.save();
    ctx.strokeStyle = rgba('#ffffff', 0.5 * clamp(k)); ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(fromX, fromY); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = '#9fb3d1'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-r, -r, r * 2, r * 0.5);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-r, r * 0.35, r * 2, r);
    ctx.restore();
    ctx.beginPath(); ctx.arc(4, 6, 3.5, 0, Math.PI * 2); ctx.fillStyle = '#1c2140'; ctx.fill();
    ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(4, 6, 16 + 3 * Math.sin(t * 8), 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 10; ctx.strokeStyle = '#e8edf8'; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.strokeStyle = '#3a4270';
    ctx.beginPath(); ctx.moveTo(r * 0.72, r * 0.72); ctx.lineTo(r * 1.15, r * 1.15); ctx.stroke();
    ctx.restore();
    if (label) K.drawLabel(ctx, x, y - r - 12, clamp(k), { text: label, size: 26 });
  }
  function billCard(cx, cy, k, o = {}) { // small damage bill used in the hook
    if (k <= 0) return;
    const W = 330, Hh = 250;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.05); ctx.scale(k, k);
    roundRect(ctx, -W / 2 + 8, -Hh / 2 + 12, W, Hh, 22); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.save(); roundRect(ctx, -W / 2, -Hh / 2, W, 62, 22); ctx.clip(); ctx.fillStyle = RED; ctx.fillRect(-W / 2, -Hh / 2, W, 62); ctx.restore();
    text(billTitle, 0, -Hh / 2 + 32, 'display', 30, '#ffffff', 'center', W - 40);
    text(o.what || 'Small dent', 0, -Hh / 2 + 96, 'ui', 28, '#3a4270', 'center', W - 40);
    text(o.amount || '$100', 0, 50, 'display', 86, INK, 'center', W - 40);
    ctx.restore();
  }
  function person(x, fy, s, o) { K.drawPerson(ctx, x, fy, s, Object.assign({ t, skin: 3, hair: 2, shirt: '#c0567a', hairStyle: 'long', seed: 21 }, o)); }
  function panel(x0, y0, w, h, a = 0.9) {
    roundRect(ctx, x0 + 6, y0 + 10, w, h, 26); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill();
    roundRect(ctx, x0, y0, w, h, 26); ctx.fillStyle = rgba('#10142e', a); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
  }

  ctx.save();

  // =====================================================================================================
  if (mode === 'hook') {
    const tAmt = clamp(at(P.amountCue, 1.6) - 0.15, 0.9, D - 1);
    const tRing = 0.45;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 520, y: 740 }]);
    if (t > tAmt + 0.25 && t < tAmt + 0.55) K.cameraShake(ctx, t, tAmt + 0.25, 0.3, 6);
    garage(false);
    const CX = 487, GY = 1005, HALF = 330, HG = 440;
    arch(CX, GY, HALF, HG, { robotScale: 0.4, robotState: t > tRing ? 'thinking' : 'working' });
    const s = 1.2, carX = 500;
    car(carX, GY, s, { spot: true, lights: true });
    // the sweep runs from frame 0 and parks on the spot
    const u = t < tRing ? lerp(0.25, 0.68, t / tRing) : 0.68;
    sweep(CX, GY, HALF, HG, u, t < tRing + 0.6 ? 1 : Math.max(0.25, 1 - (t - tRing - 0.6)));
    const [sx, sy] = spotPos(carX, GY, s);
    ring(sx, sy, clamp((t - tRing) / 0.3));
    magnifier(705, 660, 80, K.popIn(t, tRing + 0.25, 0.4), sx, sy, P.spot || 'Pinhead-size');
    billCard(330, 650, K.popIn(t, tAmt, 0.35), { amount: P.amount, what: P.what });
  }

  // =====================================================================================================
  else if (mode === 'letter') {
    const tLet = Math.max(0.6, at(P.letterCue, 1.5) - 0.3);
    const t2 = at(P.secondCue, D * 0.55) - 0.15;
    const tEye = at(P.eyeCue, D * 0.85) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 470, y: 730 }]);
    garage(false);
    // the arch + parked car behind, dimmed
    arch(300, 1005, 210, 330, { robotScale: 0.42, robotState: 'idle' });
    car(300, 1005, 0.78, { spot: true });
    ctx.fillStyle = 'rgba(8,10,26,0.45)'; ctx.fillRect(0, 380, 1080, 680);
    // renter on the right, phone, worried
    const worried = t > tEye ? 'shocked' : t > t2 ? 'worried' : 'neutral';
    person(760, 1032, 1.35, { pose: t > tEye + 0.2 ? 'shrug' : 'phone', mood: worried, look: -0.6, flip: true, talk: 0 });
    // the letter flies in from top-left and lands centre-left
    const fly = clamp(t / 0.7), fe = ease(fly);
    const LX = lerp(-200, 140, fe), LY = lerp(300, 500, fe), LW = 430, LH = 420;
    ctx.save(); ctx.translate(LX + LW / 2, LY + LH / 2); ctx.rotate(lerp(-0.5, -0.03, fe)); ctx.translate(-LW / 2, -LH / 2);
    roundRect(ctx, 8, 14, LW, LH, 18); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, 0, 0, LW, LH, 18); ctx.fillStyle = '#f5f2ea'; ctx.fill();
    ctx.fillStyle = '#3a4270'; ctx.fillRect(28, 26, LW - 56, 5);
    const tw = (s, t0, cps = 26) => String(s).slice(0, Math.max(0, Math.floor((t - t0) * cps)));
    text(tw(P.docTitle || 'Letter', tLet), 30, 74, 'display', 36, INK, 'left', LW - 60);
    text(tw(P.from || 'From', tLet + 0.6), 30, 124, 'bold', 28, '#3a4270', 'left', LW - 60);
    text(tw(P.date || '', tLet + 1.1), 30, 166, 'ui', 26, '#6a7090', 'left', LW - 60);
    for (let i = 0; i < 5; i++) {
      const k = clamp((t - (tLet + 1.3 + i * 0.25)) / 0.3);
      roundRect(ctx, 30, 210 + i * 30, (LW - 60 - (i % 3) * 60) * k, 11, 5); ctx.fillStyle = '#c9ccd8'; ctx.fill();
    }
    // signature scribble
    const sg = clamp((t - (tLet + 3.2)) / 1.0);
    if (sg > 0) {
      const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([40 + u * 220, 380 - 18 * Math.sin(u * 13) * (1 - u * 0.5) - u * 10]); }
      ctx.strokeStyle = '#2a3a8a'; ctx.lineWidth = 4; ctx.lineCap = 'round'; K.pathDraw(ctx, pts, sg);
    }
    ctx.restore();
    // first / second letter pills
    const p1 = K.popIn(t, t2 - 0.35, 0.4), p2 = K.popIn(t, t2, 0.4);
    if (p1 > 0) K.drawLabel(ctx, 700, 580, p1, { text: P.first || '1st letter', size: 24 });
    if (p2 > 0) {
      ctx.save(); ctx.translate(700, 650); ctx.rotate(0.12 * (1 - clamp(p2))); ctx.translate(-700, -650);
      K.drawLabel(ctx, 700, 650, p2, { text: P.second || '2nd letter', size: 32, accent: true }); ctx.restore();
    }
    // complaint marks popping around the renter
    for (let i = 0; i < 2; i++) {
      const k = K.popIn(t, t2 + 0.8 + i * 0.3, 0.35);
      if (k <= 0) continue;
      const x = [630, 645][i], y = [730, 830][i];
      ctx.save(); ctx.translate(x, y + K.bob(t, 5, 1.2, i)); ctx.scale(k, k);
      ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
      text('!', 0, 2, 'display', 38, '#ffffff');
      ctx.restore();
    }
    // "damage the eye can't see?" pill with an eye icon
    const pe = K.popIn(t, tEye, 0.4);
    if (pe > 0) {
      const cx = 487, cy = 955;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(pe, pe);
      const msg = String(P.eye || "Damage the eye can't see?");
      ctx.font = H.font('bold', 30); const w = Math.min(640, ctx.measureText(msg).width + 130);
      roundRect(ctx, -w / 2, -40, w, 80, 40); ctx.fillStyle = '#10142e'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
      const ex = -w / 2 + 52;
      ctx.beginPath(); ctx.ellipse(ex, 0, 26, 15, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.beginPath(); ctx.arc(ex, 0, 9, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
      text(msg, ex + 40, 2, 'bold', 30, '#ffffff', 'left', w - 110);
      ctx.restore();
    }
  }

  // =====================================================================================================
  else if (mode === 'setup') {
    const tDrop = at(P.dropCue, D * 0.18) - 0.1;
    const tArch = at(P.archCue, D * 0.45);
    const tVen = at(P.vendorCue, D * 0.6) - 0.1;
    const tHunt = at(P.huntCue, D * 0.8) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
    garage(false);
    const CX = 500, GY = 1005, HALF = 300, HG = 400;
    arch(CX, GY, HALF, HG, { robotState: t > tHunt ? 'thinking' : 'working' });
    // car drives in from the left and stops in the arch
    const dk = eio(clamp((t - tDrop) / Math.max(0.8, tArch - tDrop)));
    const carX = lerp(-320, CX, dk), s = 1.08;
    const rolling = dk > 0 && dk < 1;
    car(carX, GY, s, { spot: true, lights: true, roll: carX / 40, bounce: rolling ? Math.sin(t * 18) * 1.5 : 0 });
    // camera flashes once inside
    if (t > tArch) {
      for (let i = 0; i < 6; i++) {
        const ft = (t - tArch - i * 0.28);
        if (ft > 0 && ft < 0.2) { ctx.fillStyle = rgba('#ffffff', 0.25 * (1 - ft / 0.2)); ctx.fillRect(CX - HALF + 26, GY - HG + 30, HALF * 2 - 52, HG - 30); }
      }
      // photo tiles fly from the arch to a counter pill (top right)
      const n = Math.min(14, Math.floor((t - tArch) / 0.18));
      for (let i = 0; i < n; i++) {
        const u = clamp((t - tArch - i * 0.18) / 0.6);
        if (u >= 1) continue;
        const sx = i % 2 ? CX + HALF - 30 : CX - HALF + 30, sy = GY - 150 - (i % 3) * 90;
        const x = lerp(sx, 660, ease(u)), y = lerp(sy, 640, ease(u)) - 80 * Math.sin(u * Math.PI);
        ctx.save(); ctx.translate(x, y); ctx.rotate((i % 5 - 2) * 0.12); ctx.globalAlpha = 1 - u * 0.4;
        roundRect(ctx, -32, -24, 64, 48, 8); ctx.fillStyle = '#e8edf8'; ctx.fill();
        roundRect(ctx, -26, -18, 52, 32, 5); ctx.fillStyle = '#5c7fb8'; ctx.fill();
        ctx.restore();
      }
      const pk = K.popIn(t, tArch + 0.5, 0.4);
      if (pk > 0) K.drawLabel(ctx, 640, 680, pk, { text: P.photos || 'Thousands of photos', size: 26, dot: true });
    }
    // vendor name pill on the beam
    const pv = K.popIn(t, tVen, 0.4);
    if (pv > 0) K.drawLabel(ctx, CX - 210, GY - HG - 62, pv, { text: P.vendor || 'Scanner maker', size: 30, accent: true });
    // AI hunts: scan grid over the car + roaming magnifier
    if (t > tHunt) {
      const k = clamp((t - tHunt) / 0.5);
      ctx.save(); ctx.beginPath(); ctx.rect(CX - 240, GY - 240, 480, 220); ctx.clip();
      ctx.strokeStyle = rgba(ACC, 0.35 * k); ctx.lineWidth = 2;
      for (let x = CX - 240; x <= CX + 240; x += 30) { ctx.beginPath(); ctx.moveTo(x, GY - 240); ctx.lineTo(x, GY - 20); ctx.stroke(); }
      for (let y = GY - 240; y <= GY - 20; y += 30) { ctx.beginPath(); ctx.moveTo(CX - 240, y); ctx.lineTo(CX + 240, y); ctx.stroke(); }
      ctx.restore();
      sweep(CX, GY, HALF, HG, 0.5 + 0.45 * Math.sin((t - tHunt) * 2.2), k);
      const mx = CX + 150 * Math.sin((t - tHunt) * 1.6), my = GY - 130 + 40 * Math.cos((t - tHunt) * 2.1);
      ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(mx, my, 40, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 30, my + 30); ctx.lineTo(mx + 58, my + 58); ctx.stroke();
      ctx.restore();
      const ph = K.popIn(t, tHunt + 0.2, 0.4);
      if (ph > 0) K.drawLabel(ctx, 380, 750, ph, { text: P.hunt || 'AI damage check', size: 28, dot: true });
    }
  }

  // =====================================================================================================
  else if (mode === 'bill') {
    const tPlace = at(P.placeCue, D * 0.15) - 0.2;
    const tTot = at(P.totalCue, D * 0.25) - 0.1;
    const lines = P.lines || [{ text: 'Repairs', value: 40 }, { text: 'Fees', value: 60 }];
    const tL = [at(P.repairCue, D * 0.45) - 0.6, at(P.feeCue, D * 0.6) - 0.6];
    const tDis = at(P.disputeCue, D * 0.75) - 0.1;
    const tSt = at(P.stampCue, D * 0.92) - 0.35;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 540, y: 720 }]);
    if (t > tSt + 0.3 && t < tSt + 0.6) K.cameraShake(ctx, t, tSt + 0.3, 0.3, 6);
    garage(false);
    ctx.fillStyle = 'rgba(8,10,26,0.5)'; ctx.fillRect(0, 380, 1080, 680);
    // renter at the left with a phone
    const mood = t > tSt ? 'shocked' : t > tDis + 0.6 ? 'angry' : t > tTot ? 'worried' : 'neutral';
    person(250, 1032, 1.45, { pose: 'phone', mood, look: 0.6 });
    // place pill
    const pp = K.popIn(t, tPlace, 0.4);
    if (pp > 0) K.drawLabel(ctx, 290, 610, pp, { text: P.place || 'Airport', size: 24, dot: true });
    // big bill card (right)
    const ck = ease(clamp((t - 0.05) / 0.5));
    const X0 = 430, X1 = 830, Y0 = 500, Y1 = 960, W = X1 - X0;
    ctx.save(); ctx.translate(0, (1 - ck) * 120); ctx.globalAlpha = clamp(ck * 1.5);
    roundRect(ctx, X0 + 8, Y0 + 14, W, Y1 - Y0, 28); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, X0, Y0, W, Y1 - Y0, 28); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.save(); roundRect(ctx, X0, Y0, W, 78, 28); ctx.clip(); ctx.fillStyle = RED; ctx.fillRect(X0, Y0, W, 78); ctx.restore();
    text(billTitle, X0 + W / 2, Y0 + 40, 'display', 32, '#ffffff', 'center', W - 60);
    // total
    const tk = clamp((t - tTot) / 0.8);
    if (t > tTot) {
      text('Total', X0 + 32, Y0 + 120, 'ui', 26, '#6a7090', 'left');
      text('$' + fmt((P.total || 100) * ease(tk)), X1 - 32, Y0 + 130, 'display', 62, INK, 'right', W - 150);
    }
    ctx.fillStyle = '#dde1ec'; ctx.fillRect(X0 + 26, Y0 + 180, W - 52, 3);
    lines.slice(0, 2).forEach((ln, i) => {
      const k = K.popIn(t, tL[i], 0.4);
      if (k <= 0) return;
      const y = Y0 + 228 + i * 64;
      ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate((1 - clamp(k)) * 40, 0);
      text(ln.text, X0 + 32, y, 'bold', 30, '#3a4270', 'left', 220);
      text('$' + fmt(ln.value), X1 - 32, y, 'display', 36, i === 1 ? RED : INK, 'right', 200);
      ctx.restore();
    });
    // dispute button: tapped, then fails
    const dk = K.popIn(t, tDis - 0.3, 0.35);
    if (dk > 0) {
      const bx = X0 + 36, by = Y0 + 330, bw = W - 72, bh = 70;
      const failed = t > tDis + 0.7;
      const shake = failed && t < tDis + 1.1 ? Math.sin(t * 60) * 8 : 0;
      ctx.save(); ctx.translate(shake, 0); ctx.globalAlpha = clamp(dk);
      roundRect(ctx, bx, by, bw, bh, 40); ctx.fillStyle = failed ? '#c3c8d6' : '#3b6fe0'; ctx.fill();
      text(P.dispute || 'Dispute charges', bx + bw / 2, by + bh / 2 + 2, 'bold', 28, '#ffffff', 'center', bw - 60);
      if (failed) {
        ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx + 20, by + bh / 2); ctx.lineTo(bx + bw - 20, by + bh / 2); ctx.stroke();
      }
      ctx.restore();
      // finger tap
      const ft = clamp((t - (tDis - 0.1)) / 0.5);
      if (ft > 0 && ft < 1) {
        const fx = bx + bw * 0.7, fy = by + bh / 2 + 30 * (1 - Math.sin(ft * Math.PI));
        ctx.beginPath(); ctx.arc(fx, fy, 22, 0, Math.PI * 2); ctx.fillStyle = 'rgba(20,24,41,0.55)'; ctx.fill();
        ctx.strokeStyle = rgba('#3b6fe0', 1 - ft); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(fx, by + bh / 2, 20 + 50 * ft, 0, Math.PI * 2); ctx.stroke();
      }
      const ek = K.popIn(t, tDis + 0.75, 0.35);
      if (ek > 0) {
        ctx.save(); ctx.translate(X0 + W / 2, by + bh + 34); ctx.scale(ek, ek);
        const msg = String(P.broken || "Link didn't work");
        ctx.font = H.font('bold', 26); const w = ctx.measureText(msg).width + 90;
        roundRect(ctx, -w / 2, -28, w, 56, 28); ctx.fillStyle = '#ffe1e2'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = RED; ctx.stroke();
        ctx.beginPath(); ctx.arc(-w / 2 + 32, 0, 14, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w / 2 + 26, -6); ctx.lineTo(-w / 2 + 38, 6); ctx.moveTo(-w / 2 + 38, -6); ctx.lineTo(-w / 2 + 26, 6); ctx.stroke();
        text(msg, -w / 2 + 56, 2, 'bold', 26, '#8a1f25', 'left', w - 70);
        ctx.restore();
      }
    }
    ctx.restore();
    // collections stamp
    const sl = (t - tSt) / 0.55;
    if (sl > 0) K.drawStamp(ctx, X0 + W / 2 + 40, Y1 + 20, 0.95, { kind: 'cross', text: P.stamp || 'COLLECTIONS', land: sl });
  }

  // =====================================================================================================
  else if (mode === 'company') {
    const tScan = at(P.scanCue, D * 0.15) - 0.4;
    const tPct = at(P.pctCue, D * 0.25) - 0.2;
    const tHum = at(P.humanCue, D * 0.5) - 0.3;
    const tQ = at(P.quoteCue, D * 0.72) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    garage(false);
    const CX = 430, GY = 1005, HALF = 215, HG = 280;
    arch(CX, GY, HALF, HG, { robotScale: 0.4, robotState: 'happy' });
    // cars stream left to right, each ticked as it leaves the arch
    const period = 2.2, speed = 420, s = 0.72;
    for (let i = -1; i < Math.ceil(D / period) + 1; i++) {
      const x = -260 + (t - i * period) * speed;
      if (x < -260 || x > 1340) continue;
      const cols = ['#9fb3d1', '#c86a5a', '#5a8f7b', '#d9dde6', '#6a6fb8'];
      car(x, GY, s, { color: cols[(i + 10) % 5], roll: x / 30, lights: true });
      const tick = clamp((x - (CX + 120)) / 80);
      if (tick > 0) {
        const k = Math.min(1.15, H.easeOutBack(tick));
        ctx.save(); ctx.translate(x, GY - 175 * s - 40); ctx.scale(k, k);
        ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
        ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-3, 10); ctx.lineTo(14, -10); ctx.stroke();
        ctx.restore();
      }
    }
    sweep(CX, GY, HALF, HG, 0.5 + 0.5 * Math.sin(t * 3), 0.8);
    // company side pill
    const ps = K.popIn(t, 0.1, 0.4);
    if (ps > 0) K.drawLabel(ctx, 300, 570, ps, { text: P.side || ((P.company || 'COMPANY') + "'S SIDE"), size: 30, accent: true });
    // scan counter
    if (t > tScan) {
      const k = clamp((t - tScan) / 1.0);
      panel(160, 590, 380, 180);
      text(fmt((P.scans || 10000) * ease(k)) + (P.plus === false ? '' : '+'), 350, 645, 'display', 52, '#ffffff', 'center', 340);
      text(P.scansLabel || 'scans', 350, 692, 'ui', 28, rgba('#ffffff', 0.75), 'center', 400);
      // meter
      const mk = clamp((t - tPct) / 0.9);
      if (t > tPct) {
        const pct = clamp(P.pct == null ? 90 : +P.pct, 0, 100);
        roundRect(ctx, 190, 724, 320, 24, 12); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
        roundRect(ctx, 190, 724, Math.max(24, 320 * (pct / 100) * ease(mk)), 26, 13); ctx.fillStyle = ACC; ctx.fill();
      }
    }
    if (t > tPct) {
      const pk = K.popIn(t, tPct + 0.3, 0.4);
      if (pk > 0) K.drawLabel(ctx, 350, 828, pk, { text: (P.pct == null ? 90 : P.pct) + '% ' + (P.pctLabel || 'no damage found'), size: 28, accent: true });
    }
    // staff member with a tablet at the right
    const wk = clamp((t - (tHum - 0.8)) / 0.8);
    const wx = lerp(1180, 770, ease(wk));
    K.drawPerson(ctx, wx, 1032, 1.35, { t, pose: wk >= 1 ? 'phone' : 'stand', walk: wk > 0 && wk < 1 ? t : 0, mood: 'neutral', skin: 1, hair: 0, shirt: '#e07a2e', hairStyle: 'short', seed: 33, flip: true, look: -0.5 });
    const hk = K.popIn(t, tHum + 0.1, 0.4);
    if (hk > 0) K.drawLabel(ctx, 690, 650, hk, { text: P.humans || 'Humans oversee it', size: 26, dot: true });
    // quote panel
    const qk = P.quote ? clamp((t - tQ) / 0.4) : 0; // no quote param = no quote panel
    if (qk > 0) {
      ctx.save(); ctx.globalAlpha = clamp(qk * 1.4); ctx.translate(0, (1 - ease(qk)) * 60);
      ctx.fillStyle = 'rgba(8,10,26,0.6)'; ctx.fillRect(0, 380, 1080, 680);
      panel(160, 560, 660, 260, 0.96);
      text('“', 205, 612, 'display', 90, ACC, 'center');
      const q = String(P.quote || '...');
      const shown = q.slice(0, Math.floor(clamp((t - tQ - 0.2) * 40, 0, q.length)));
      ctx.font = H.font('bold', 36);
      const ls = H.wrap(ctx, '…' + q + '…', 'bold', 34, 540);
      let cnt = 0; const full = shown.length + 1;
      ls.forEach((l, i) => {
        const part = l.slice(0, Math.max(0, full - cnt)); cnt += l.length + 1;
        text(part, 245, 618 + i * 46, 'bold', 34, '#ffffff', 'left', 550);
      });
      text('— ' + (P.by || 'Company'), 790, 788, 'ui', 26, rgba('#ffffff', 0.7), 'right', 560);
      ctx.restore();
    }
  }

  // =====================================================================================================
  else if (mode === 'caveat') {
    const tRul = at(P.rulingCue, D * 0.3) - 0.6;
    const tRate = at(P.rateCue, D * 0.55) - 1.0;
    const tRep = at(P.replyCue, D * 0.88) - 0.6;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    garage(true);
    const CX = 640, GY = 1005, HALF = 200, HG = 250;
    arch(CX, GY, HALF, HG, { robot: false });
    car(CX, GY, 0.7, { color: '#5a8f7b' });
    // traveller with a rolling case walks in and stops
    const wk = clamp(t / 2.0), tx = lerp(-80, 250, ease(wk));
    const walking = wk < 1;
    // case
    const cx = tx + 70, cy = 1030;
    roundRect(ctx, cx - 34, cy - 120, 68, 100, 12); ctx.fillStyle = '#c0567a'; ctx.fill();
    roundRect(ctx, cx - 34, cy - 120, 68, 14, 7); ctx.fillStyle = '#a04364'; ctx.fill();
    ctx.strokeStyle = '#8a8fa8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 14, cy - 120); ctx.lineTo(cx - 14, cy - 170); ctx.lineTo(cx - 34, cy - 170); ctx.stroke();
    for (const w of [-20, 20]) { ctx.beginPath(); ctx.arc(cx + w, cy - 12, 10, 0, Math.PI * 2); ctx.fillStyle = '#171a2c'; ctx.fill(); }
    K.drawPerson(ctx, tx, 1032, 1.4, { t, pose: walking ? 'stand' : (t > tRate + 0.5 ? 'shrug' : 'stand'), walk: walking ? t : 0, mood: t > tRate ? 'worried' : 'neutral', skin: 4, hair: 3, shirt: '#3f7fd8', hairStyle: 'curly', seed: 41, look: 0.5 });
    // "a letter, not a ruling" card with a raised (never struck) gavel, crossed out
    const rk = K.popIn(t, tRul, 0.45);
    if (rk > 0) {
      ctx.save(); ctx.translate(325, 580); ctx.scale(rk, rk); ctx.translate(-325, -580);
      panel(150, 520, 350, 120);
      K.drawGavel(ctx, 215, 612, 0.42, { hit: 0 });
      ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(215, 580, 42, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(185, 550); ctx.lineTo(245, 610); ctx.stroke();
      { const parts = String(P.notRuling || 'A letter, not a ruling').split(/,\s*/); if (parts.length > 1) { text(parts[0] + ',', 380, 562, 'bold', 30, '#ffffff', 'center', 230); text(parts.slice(1).join(', '), 380, 600, 'bold', 30, ACC, 'center', 230); } else text(parts[0], 380, 580, 'bold', 30, '#ffffff', 'center', 230); }
      ctx.restore();
    }
    // false-positive gauge (right)
    const gk2 = K.popIn(t, tRate, 0.45);
    if (gk2 > 0) {
      const gx = 680, gy = 640;
      ctx.save(); ctx.translate(gx, gy); ctx.scale(gk2, gk2);
      panel(-140, -100, 280, 190);
      ctx.lineWidth = 20; ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(0, 20, 80, Math.PI, 0); ctx.stroke();
      const fill = clamp(P.rateV == null ? 0.12 : +P.rateV, 0.01, 1) * ease(clamp((t - tRate - 0.3) / 0.8));
      ctx.strokeStyle = RED; ctx.beginPath(); ctx.arc(0, 20, 80, Math.PI, Math.PI + Math.PI * Math.max(0.01, fill)); ctx.stroke();
      const a = Math.PI + Math.PI * Math.max(0.01, fill) + Math.sin(t * 4) * 0.05;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(Math.cos(a) * 64, 20 + Math.sin(a) * 64); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 20, 10, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.restore();
      const lk = K.popIn(t, tRate + 0.4, 0.4);
      if (lk > 0) text(P.rate || 'Some false positives', gx, gy + 66, 'bold', 26, '#ffffff', 'center', 250);
      const sk = K.popIn(t, tRate + 1.4, 0.4);
      if (sk > 0) {
        const pul = 1 + 0.05 * Math.sin(t * 6);
        ctx.save(); ctx.translate(gx, gy - 100); ctx.scale(pul, pul); ctx.translate(-gx, -(gy - 100));
        K.drawLabel(ctx, gx, gy - 84, sk, { text: P.still || 'Still true?', size: 26, accent: true }); ctx.restore();
      }
    }
    // reply pill with a clock
    const pk = K.popIn(t, tRep, 0.4);
    if (pk > 0) {
      ctx.save(); ctx.translate(500, 905); ctx.scale(pk, pk);
      const msg = String(P.reply || 'Company: will respond');
      ctx.font = H.font('bold', 28); const w = Math.min(560, ctx.measureText(msg).width + 120);
      roundRect(ctx, -w / 2, -38, w, 76, 38); ctx.fillStyle = '#10142e'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
      K.drawClock(ctx, -w / 2 + 46, 26, 0.4, { t, speed: 2 });
      text(msg, -w / 2 + 88, 2, 'bold', 28, '#ffffff', 'left', w - 100);
      ctx.restore();
    }
  }

  ctx.restore();
}
