// Scene "pin-watch" (full frame, one beat per mode). An AI model watches webcam clips of a phone PIN being typed with
// the screen hidden and guesses the code. First used 2026-12-18 (viral test of a video-capable model guessing PINs).
// Fits: "AI reads private info from ordinary video" stories, privacy tests of vision/video models.
// The footage is a cartoon: a generic hand holding a generic phone whose screen is covered by a dark card; the AI is
// the kit robot with a text name pill. No real people, no logos. It never shows HOW guesses are made (no tracking
// lines, no keypad overlay): only the hidden-screen clip, the robot watching, and guess chips with ticks / crosses.
// Defaults are neutral placeholders: pass the story's model names, date, tester and score.
// modes (params.mode):
//   hook   cold open: big webcam clip, the thumb tapping on the hidden screen; the robot's eye beam is on it and guess
//          chips `codes` (3 random-digit placeholders) pop (two crossed, the last ticked), `stamp` by ~2.3 s.
//   story  phase A: robot under a spotlight, `name` pill (nameCue), `date` pill (dateCue), `watch` card (watchCue);
//          phase B (from splitCue): robot steps right, `tester` pill (testerCue), big clip + 5 mini clip tiles
//          (fiveCue) + `clips` pill, `hidden` cross stamp on the phone (hiddenCue).
//   score  clip tiles (one per `results` entry, max 5; 1 = tick, 0 = cross) are scanned and marked (fourCue); a
//          `big` panel (default "<ticks> of <n>") + `sub` (tenCue); up to 3 score `rows` [{name, value, of} or
//          {name, refused}] slide in (row 1 after tenCue, row 2 on rowCues[0], row 3 on rowCues[2] or ~0.9 s before
//          its refused chip on rowCues[1]).
// params: mode, name ("AI model"), date ("This week"), watch ("Watches video"), tester ("Independent test"),
//   hidden ("Screen hidden" pill in hook / stamp text in story, default stamp "HIDDEN"), clips ("5 webcam clips"),
//   codes (["4 7 1 9", "0 3 3 8", "2 5 8 0"]), results ([1, 1, 0, 1, 1]), big, sub ("right code within a few
//   guesses"), rows ([{name, value 4, of 5}, {"Model B", 1, 5}, {"Model C", refused "Refused"}]), stamp ("MATCH")
//   cues (narration words, "word#n" = (n+1)th time, or scene seconds; else fractions of D): nameCue, dateCue,
//   watchCue ("watch"), splitCue, testerCue ("test"), fiveCue, hiddenCue ("hidden"), fourCue, tenCue,
//   rowCues ([row2, refused ("refused"), row3])
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const mode = P.mode || 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.08, k), Object.assign({ text, size: o.size || 30 }, o)); };
  const RED = '#ff5a52', GREEN = '#46d17a';

  // ------------------------------------------------------------ the cartoon webcam clip (hand + hidden phone)
  // tile at (x, y) size w x h; tt = clip time (drives the thumb); o.rec, o.dim, o.hiddenTag
  function clip(x, y, w, h, tt, o = {}) {
    const s = h / 300;
    ctx.save();
    roundRect(ctx, x, y, w, h, 14 * s + 4); ctx.save(); ctx.clip();
    // blurry room behind: wall, shelf blocks, warm lamp glow
    const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#3a3560'); g.addColorStop(1, '#1f2140');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    K.glow(ctx, x + w * 0.82, y + h * 0.2, 90 * s, '#ffcf8a', 0.25);
    for (let i = 0; i < 5; i++) rr(x + (14 + i * 30) * s, y + (40 + (i % 2) * 8) * s, 22 * s, (60 - (i % 3) * 10) * s, 4 * s, ['#5a4a7a', '#4a5a86', '#6b5274', '#4d6a80', '#5d5a8a'][i]);
    rr(x + 8 * s, y + 104 * s, 170 * s, 8 * s, 3 * s, '#2a2848');
    // phone + hand, centred, slight tilt
    const cx = x + w / 2, cy = y + h * 0.6;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(-0.06);
    // sleeve + wrist from the bottom
    rr(-60, 120, 120, 120, 30, '#6f86e0');
    rr(-48, 70, 96, 80, 34, '#d9a27c');
    // fingers wrapping the left edge
    for (let i = 0; i < 3; i++) rr(-82, -30 + i * 38, 40, 30, 15, i % 2 ? '#cf9466' : '#d9a27c');
    // phone body
    rr(-62, -120, 124, 220, 22, '#151827');
    rr(-56, -114, 112, 208, 18, '#22263a');
    // the cover over the screen (hatched dark card)
    rr(-50, -104, 100, 186, 12, '#0c0e17');
    ctx.save(); roundRect(ctx, -50, -104, 100, 186, 12); ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 6;
    for (let k = -200; k < 200; k += 22) { ctx.beginPath(); ctx.moveTo(k, -110); ctx.lineTo(k + 120, 90); ctx.stroke(); }
    ctx.restore();
    // eye-slash icon on the cover
    ctx.save(); ctx.translate(0, -20); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(0, 0, 24, 14, 0, 0, TAU); ctx.stroke(); circle(0, 0, 6, 'rgba(255,255,255,0.45)');
    ctx.beginPath(); ctx.moveTo(-24, 18); ctx.lineTo(24, -18); ctx.stroke(); ctx.restore();
    // thumb: pivots at the lower right, tip hops between spots on the cover and presses
    const hop = tt * 3.1, i0 = Math.floor(hop), f = hop - i0;
    const spot = (i) => [lerp(-28, 28, H.hash(i, 7)), lerp(-60, 40, H.hash(i, 11))];
    const a = spot(i0), b = spot(i0 + 1), m = smooth(clamp((f - 0.45) / 0.55));
    const tip = [lerp(a[0], b[0], m), lerp(a[1], b[1], m)];
    const press = f < 0.35 ? Math.sin((f / 0.35) * Math.PI) : 0;
    const base = [58, 96];
    ctx.save(); ctx.translate(base[0], base[1]);
    const ang = Math.atan2(tip[1] - base[1], tip[0] - base[0]), len = Math.hypot(tip[0] - base[0], tip[1] - base[1]) + 14;
    ctx.rotate(ang);
    rr(-10, -19 - press * 3, len, 38 + press * 2, 19, '#e2ad86');
    rr(len - 30, -15 - press * 3, 24, 30, 12, '#efc3a0'); // nail
    ctx.restore();
    if (press > 0.2) { ctx.save(); ctx.globalAlpha = press * 0.5; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(tip[0], tip[1], 18 + press * 10, 0, TAU); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    if (o.dim) { ctx.fillStyle = rgba('#0a0c18', o.dim); ctx.fillRect(x, y, w, h); }
    ctx.restore();
    // frame + REC
    roundRect(ctx, x, y, w, h, 14 * s + 4); ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = Math.max(4, 8 * s); ctx.stroke();
    if (o.rec !== false) {
      const on = Math.floor(tt * 1.6) % 2 === 0;
      circle(x + 22 * s + 6, y + 22 * s + 6, 8 * s + 2, on ? RED : rgba(RED, 0.35));
      if (s > 0.6) { ctx.font = H.font('ui', 22 * s + 4); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('REC', x + 40 * s + 8, y + 22 * s + 6); }
    }
    ctx.restore();
  }
  // guess chip: code text + state ('no' | 'yes' | null)
  function chip(x, y, k, code, state) {
    if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(x, y); const sc = 0.7 + 0.3 * Math.min(1.08, k); ctx.scale(sc, sc);
    const w = 250, h = 64;
    rr(-w / 2, -h / 2, w, h, 18, state === 'yes' ? '#163a2a' : '#1b2142');
    roundRect(ctx, -w / 2, -h / 2, w, h, 18); ctx.strokeStyle = state === 'yes' ? GREEN : 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = H.font('condensed', 40); ctx.fillStyle = state === 'no' ? 'rgba(255,255,255,0.55)' : '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.letterSpacing = '8px'; ctx.fillText(code, -w / 2 + 26, 2); ctx.letterSpacing = '0px';
    if (state === 'no') { ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(80, -14); ctx.lineTo(106, 12); ctx.moveTo(106, -14); ctx.lineTo(80, 12); ctx.stroke(); }
    if (state === 'yes') { ctx.strokeStyle = GREEN; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(78, 0); ctx.lineTo(90, 12); ctx.lineTo(110, -14); ctx.stroke(); }
    ctx.restore();
  }
  function beam(ex, ey, tx, ty, w, k) {
    if (k <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k;
    const g = ctx.createLinearGradient(ex, ey, tx, ty); g.addColorStop(0, rgba(ACC, 0.55)); g.addColorStop(1, rgba(ACC, 0.06));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ex, ey - 8); ctx.lineTo(tx, ty - w / 2); ctx.lineTo(tx, ty + w / 2); ctx.lineTo(ex, ey + 8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function room() {
    K.world.room(ctx, { t, time: 'night', floorY: 940, window: false, picture: false, lamp: false, plant: false, wall: '#1b2140' });
    ctx.strokeStyle = 'rgba(120,140,220,0.07)'; ctx.lineWidth = 2;
    for (let x = 40; x < 1080; x += 72) { ctx.beginPath(); ctx.moveTo(x, 360); ctx.lineTo(x, 940); ctx.stroke(); }
  }
  const name = P.name || 'AI model';

  // ------------------------------------------------------------------ hook
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 470, y: 720 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
    room();
    // monitor with the clip
    const M = { x: 110, y: 450, w: 470, h: 360 };
    rr(M.x - 14, M.y - 14, M.w + 28, M.h + 28, 22, '#0b0d19');
    clip(M.x, M.y, M.w, M.h, t + 0.6);
    rr(M.x + M.w / 2 - 18, M.y + M.h + 14, 36, 70, 6, '#0b0d19'); rr(M.x + M.w / 2 - 90, M.y + M.h + 80, 180, 18, 8, '#0b0d19');
    // robot (the AI) watching from the right
    const RX = 770, RY = 1040, RS = 1.15;
    K.drawRobot(ctx, RX, RY, RS, { t, state: t > 2.2 ? 'happy' : 'working', seed: 4 });
    beam(RX - 30, RY - 168 * RS, M.x + M.w - 40, M.y + M.h * 0.6, 260, t > 2.2 ? 0.35 : 0.8);
    // guess chips stacked above the robot
    const codes = (P.codes || ['4 7 1 9', '0 3 3 8', '2 5 8 0']).slice(0, 3);
    const times = [-0.3, 0.55, 1.4];
    codes.forEach((c, i) => {
      const k = K.popIn(t, times[i], 0.35);
      const st = t > times[i] + 0.45 ? (i === codes.length - 1 ? 'yes' : 'no') : null;
      chip(712, 490 + i * 80, k, c, st);
    });
    // MATCH stamp lands on the clip
    const st = (t - 1.95) / 0.45;
    if (st > 0) K.drawStamp(ctx, M.x + M.w / 2, M.y + M.h / 2 + 20, 0.85, { kind: 'check', text: P.stamp || 'MATCH', land: st });
    pill(350, 925, K.popIn(t, 0.2, 0.4), P.hidden ? P.hidden : 'Screen hidden', { size: 28, dot: true });
    return;
  }

  // ------------------------------------------------------------------ story
  if (mode === 'story') {
    const tName = at(P.nameCue, D * 0.12) - 0.25, tDate = at(P.dateCue, D * 0.25) - 0.2;
    const tWatch = at(P.watchCue || 'watch', D * 0.38) - 0.2, tSplit = at(P.splitCue, D * 0.52) - 0.3;
    const tTester = at(P.testerCue || 'test', D * 0.6) - 0.3, tFive = at(P.fiveCue, D * 0.68) - 0.2;
    const tHidden = at(P.hiddenCue || 'hidden', D * 0.92) - 0.25;
    const sp = smooth(clamp((t - tSplit) / 0.8)); // 0 = phase A, 1 = phase B
    K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 487, y: 730 }, { t: tSplit, zoom: 1.02, x: 487, y: 725 }, { t: tSplit + 0.8, zoom: 1.0 }, { t: D, zoom: 1.03, x: 470, y: 705 }]);
    room();
    // phase A: spotlight on the robot
    if (sp < 1) {
      ctx.save(); ctx.globalAlpha = 1 - sp;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(487, 380, 487, 1040); g.addColorStop(0, rgba('#fff2c8', 0.22)); g.addColorStop(1, rgba('#fff2c8', 0.04));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(430, 380); ctx.lineTo(544, 380); ctx.lineTo(700, 1040); ctx.lineTo(274, 1040); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.fillStyle = 'rgba(255,242,200,0.10)'; ctx.beginPath(); ctx.ellipse(487, 1036, 220, 30, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // robot moves from centre to the right
    const RX = lerp(487, 745, sp), RS = lerp(1.45, 1.12, sp), RY = 1040;
    const watchOn = t > tWatch;
    K.drawRobot(ctx, RX, RY, RS, { t, state: t > tSplit ? 'working' : (watchOn ? 'thinking' : 'idle'), talk: 0, seed: 4 });
    if (sp < 1) {
      ctx.save(); ctx.globalAlpha = 1 - sp;
      pill(487, 560, K.popIn(t, tName, 0.45), name, { size: 40, accent: true });
      pill(265, 650, K.popIn(t, tDate, 0.4), P.date || 'This week', { size: 32, dot: true });
      // "watches video" card: play button + filmstrip
      const k = K.popIn(t, tWatch, 0.45);
      if (k > 0) {
        ctx.save(); ctx.translate(715, 650); ctx.scale(Math.min(1.06, k), Math.min(1.06, k));
        rr(-130, -70, 260, 140, 22, '#f4f6fb');
        rr(-112, -52, 110, 104, 14, '#1b2142');
        ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(-72, -24); ctx.lineTo(-72, 24); ctx.lineTo(-34, 0); ctx.closePath(); ctx.fill();
        ctx.font = H.font('ui', 26); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        const words = String(P.watch || 'Watches video').split(' ');
        ctx.fillText(words[0] || '', 10, -16); ctx.fillText(words.slice(1).join(' '), 10, 18);
        ctx.restore();
        // robot's eye glow pulses while it "watches"
        K.glow(ctx, RX, RY - 190 * RS, 60, ACC, 0.25 + 0.15 * Math.sin(t * 6));
      }
      ctx.restore();
    }
    if (sp > 0) {
      ctx.save(); ctx.globalAlpha = sp;
      pill(400, 520, K.popIn(t, tTester, 0.45), P.tester || 'Independent test', { size: 32, dot: true, accent: true });
      const M = { x: 140, y: 575, w: 400, h: 270 };
      rr(M.x - 12, M.y - 12, M.w + 24, M.h + 24, 20, '#0b0d19');
      clip(M.x, M.y, M.w, M.h, t);
      beam(RX - 28, RY - 168 * RS, M.x + M.w - 30, M.y + M.h * 0.6, 220, smooth((t - tSplit - 0.6) / 0.5) * 0.7);
      // five mini clips
      for (let i = 0; i < 5; i++) {
        const k = K.popIn(t, tFive + i * 0.12, 0.35); if (k <= 0) continue;
        const w = 96, h = 72, x = 126 + i * 108, y = 878;
        ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(Math.min(1.08, k), Math.min(1.08, k)); ctx.translate(-(x + w / 2), -(y + h / 2));
        clip(x, y, w, h, t + i * 0.37, { rec: true });
        ctx.restore();
      }
      pill(366, 982, K.popIn(t, tFive + 0.7, 0.4), P.clips || '5 webcam clips', { size: 26 });
      const st = (t - tHidden) / 0.45;
      if (st > 0) K.drawStamp(ctx, M.x + M.w / 2, M.y + M.h / 2 + 20, 0.95, { kind: 'cross', text: P.hidden || 'HIDDEN', land: st });
      ctx.restore();
    }
    return;
  }

  // ------------------------------------------------------------------ score
  {
    const tFour = at(P.fourCue, D * 0.15) - 0.15, tTen = at(P.tenCue, D * 0.38) - 0.4;
    const rc = P.rowCues || [null, 'refused'];
    const tRow1 = at(rc[0], D * 0.55) - 0.25, tRow2 = at(rc[1], D * 0.85) - 0.3, tRow3 = at(rc[2], tRow2 - 0.9) - 0.25;
    const rows = P.rows || [
      { name, value: 4, of: 5 },
      { name: 'Model B', value: 1, of: 5 },
      { name: 'Model C', refused: 'Refused' },
    ];
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 700 }, { t: tTen, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.02, x: 487, y: 715 }]);
    room();
    // five tiles across the top; a scan bar sweeps them before the verdict
    const results = (P.results || [1, 1, 0, 1, 1]).slice(0, 5), NT = Math.max(1, results.length);
    const TW = 128, TH = 96, GAP = 14, X0 = 487 - (NT * TW + (NT - 1) * GAP) / 2, TY = 470;
    for (let i = 0; i < NT; i++) {
      const x = X0 + i * (TW + GAP);
      const k = K.popIn(t, -0.2 + i * 0.06, 0.3);
      ctx.save(); ctx.translate(x + TW / 2, TY + TH / 2); ctx.scale(Math.min(1.06, k), Math.min(1.06, k)); ctx.translate(-(x + TW / 2), -(TY + TH / 2));
      const done = t > tFour + i * 0.16;
      clip(x, TY, TW, TH, t + i * 0.41, { rec: !done, dim: done ? 0.35 : 0 });
      if (done) {
        const p = K.popIn(t, tFour + i * 0.16, 0.35);
        ctx.save(); ctx.translate(x + TW / 2, TY + TH / 2); ctx.scale(p, p);
        circle(0, 0, 30, results[i] ? GREEN : RED);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
        if (results[i]) { ctx.moveTo(-13, 1); ctx.lineTo(-3, 11); ctx.lineTo(14, -10); } else { ctx.moveTo(-10, -10); ctx.lineTo(10, 10); ctx.moveTo(10, -10); ctx.lineTo(-10, 10); }
        ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    }
    if (t < tFour + 0.6) {
      const u = clamp(t / Math.max(0.5, tFour));
      const sx = lerp(X0 - 10, X0 + NT * TW + (NT - 1) * GAP + 10, u);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1 - smooth((t - tFour) / 0.6);
      rr(sx - 4, TY - 12, 8, TH + 24, 4, ACC); K.glow(ctx, sx, TY + TH / 2, 60, ACC, 0.35); ctx.restore();
    }
    // big "4 of 5" panel with the robot
    const kp = K.popIn(t, tFour + 0.6, 0.5);
    if (kp > 0) {
      ctx.save(); ctx.translate(380, 685); ctx.scale(Math.min(1.05, kp), Math.min(1.05, kp));
      rr(-250, -85, 500, 170, 26, '#f4f6fb');
      ctx.font = H.font('display', 84); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(P.big || `${results.filter(Boolean).length} of ${NT}`, -220, 10);
      roundRect(ctx, -222, 26, 12, 36, 6); ctx.fillStyle = ACC; ctx.fill();
      const sk = smooth((t - tTen) / 0.4);
      if (sk > 0) {
        ctx.globalAlpha = sk;
        const f = H.fitText(ctx, P.sub || 'right code within a few guesses', 'ui', 30, 22, 420);
        ctx.font = f.font; ctx.fillStyle = '#3b4672'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, -198, 45);
      }
      ctx.restore();
    }
    K.drawRobot(ctx, 760, 770, 0.85, { t, state: t > tFour + 0.6 ? (t > tRow2 ? 'idle' : 'happy') : 'working', seed: 4 });
    // score rows
    const RY0 = 795, RH = 58;
    rows.slice(0, 3).forEach((r, i) => {
      const tr = i === 0 ? tTen + 0.2 : i === 1 ? tRow1 : tRow3;
      const k = K.popIn(t, tr, 0.4); if (k <= 0) return;
      const y = RY0 + i * (RH + 10);
      ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(lerp(-40, 0, clamp(k)), 0);
      rr(130, y, 714, RH, 16, i === 0 ? rgba(ACC, 0.18) : '#1b2142');
      ctx.font = H.font('ui', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(r.name, 152, y + RH / 2);
      if (r.refused) {
        const rk = K.popIn(t, i === 2 ? tRow2 : tr, 0.4);
        if (rk > 0) {
          ctx.save(); ctx.translate(712, y + RH / 2); ctx.scale(Math.min(1.08, rk), Math.min(1.08, rk));
          rr(-110, -22, 220, 44, 22, rgba(RED, 0.22));
          // raised-hand "no" icon: a small palm
          rr(-96, -14, 24, 28, 8, '#ffd9c2'); ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-84, 0, 20, 0, TAU); ctx.stroke();
          ctx.font = H.font('bold', 26); ctx.fillStyle = '#ffb3ad'; ctx.textAlign = 'left'; ctx.fillText(r.refused, -54, 2);
          ctx.restore();
        }
      } else {
        const of = r.of || 5, bx = 520, bw = 220, fill = smooth(clamp((t - tr - 0.2) / 0.6)) * (r.value / of);
        for (let j = 0; j < of; j++) {
          const on = j < Math.round(fill * of + 0.001) && fill * of >= j + 0.5;
          rr(bx + j * (bw / of), y + 18, bw / of - 8, RH - 36, 6, on ? (i === 0 ? ACC : '#9aa6d8') : 'rgba(255,255,255,0.12)');
        }
        ctx.font = H.font('display', 34); ctx.fillStyle = i === 0 ? ACC : '#ffffff'; ctx.textAlign = 'right';
        ctx.fillText(`${r.value}/${of}`, 830, y + RH / 2 + 2);
      }
      ctx.restore();
    });
  }
}
