// Scene "lab-cracks" (full frame, one beat per mode; promoted to the library from the 2026-12-06 "two AI labs confirm
// their AI found encryption weaknesses" explainer). AI labs' test robots find cracks in a giant padlock (= the internet's
// encryption) in a night lab hall. Labs appear only as plain-text pills (`labA`, `labB`), never logos; kit characters
// only, no real people. Cracks are a metaphor: no algorithm names, no attack steps.
// Today's locks are steel-grey, the new (post-quantum) lock is the accent colour with a lattice pattern.
// Fits: "an AI found weaknesses in encryption / a security system", "two labs found it separately", "the flaw was always
// in the math, the new lock is fine", "move systems to the new lock by DATE", confirmations of earlier rumours.
// modes (cue params are narration words, "word#n" = (n+1)th time, or seconds; without them, fractions of the beat):
//   hook  : cold open. Red alarm wash; two robots with lab pills already sweep scanner beams over the giant padlock at
//           frame 0; red cracks race across it (~0.2-1.2 s), sparks; `tag` pill pops (~0.8 s), `stamp` (CONFIRMED)
//           lands on the lock (~1.5 s). Settles.
//   story : part A: `date` pill (dateCue), a `docTitle` sheet with both lab pills under it and signatures (docCue).
//           Part B (testCue): a glass divider splits the hall into two booths, each with its lab pill, a robot
//           tagged `booth` (UNRELEASED MODEL) scanning its own padlock; `sep` pill on the divider (sepCue); cracks
//           flare on both locks + `found` pill (foundCue).
//   math  : old grey padlock `oldLabel` on the left with dim cracks, a magnifier sweeps it (mathCue); cobwebs +
//           `always` pill (alwaysCue); a shield check + `threat` pill (threatCue); a glowing lattice padlock `newLabel`
//           drops in on the right (newCue), shield check + accent `ok` pill (okCue). A person goes worried -> cheering.
//   move  : part A: the padlock guards `chips` [<=3] that pop on `chipCues`. Part B (moveCue): an OLD door (`oldLabel`)
//           and a glowing new door (`newLabel`); two robots with lab pills wheel server racks across; a calendar card
//           crosses out `before` and lands `after` (dateCue); `early` pill (earlyCue, default "YEARS EARLIER").
// params: mode, labA, labB, stamp, tag, date, docTitle, booth, sep, found, oldLabel, always, threat, newLabel, ok,
//         chips, chipCues, before, after, early + cues above. Defaults are generic placeholders ("Lab A/B", "DATE",
//         "LATER" -> "SOONER"); pass the story's lab names, dates and wording. Pills slide to stay inside x 135-840.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  const RED = '#ff5a52', FY = 900;
  const labA = String(P.labA || 'Lab A'), labB = String(P.labB || 'Lab B');
  const STEEL = { color: '#b4bcdc', shackle: '#dfe3f3' };   // today's locks are steel; the new lock is the accent

  // ---------- helpers ----------
  const pill = (x, y, k, text, o = {}) => { if (k <= 0) return; K.drawLabel(ctx, x, y, Math.min(1.04, k), { text, size: o.size || 28, dot: !o.accent && o.dot !== false, accent: !!o.accent }); };
  const hall = (o = {}) => {
    const dimK = o.dim || 0;
    let g = ctx.createLinearGradient(0, 0, 0, FY);
    g.addColorStop(0, mixHex('#1b2246', '#000000', dimK)); g.addColorStop(1, mixHex('#283062', '#000000', dimK));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, FY + 200);
    g = ctx.createLinearGradient(0, FY, 0, 1920);
    g.addColorStop(0, mixHex('#191e3c', '#000000', dimK)); g.addColorStop(1, '#0a0c1a');
    ctx.fillStyle = g; ctx.fillRect(-200, FY, 1480, 1300);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
    for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(487 + i * 60, FY); ctx.lineTo(487 + i * 230, 1920); ctx.stroke(); }
    for (let j = 0; j < 6; j++) { const y = FY + 18 * j * j + 20 * j; ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(1280, y); ctx.stroke(); }
    // lab wall: faint circuit lines + ceiling lamps
    ctx.strokeStyle = 'rgba(140,160,255,0.07)'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) { const x = 30 + i * 125; ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 520 + (i % 3) * 60); ctx.lineTo(x + 50, 560 + (i % 3) * 60); ctx.lineTo(x + 50, FY - 40); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 50, FY - 40, 6, 0, Math.PI * 2); ctx.fillStyle = 'rgba(140,160,255,0.12)'; ctx.fill(); }
    for (const lx of [200, 487, 775]) { K.glow(ctx, lx, 330, 160, '#9fb0ff', 0.10 * (1 - dimK)); roundRect(ctx, lx - 60, 300, 120, 16, 8); ctx.fillStyle = '#3a4478'; ctx.fill(); }
    if (o.alarm) {
      const k = 0.6 + 0.4 * Math.sin(t * 13);
      ctx.fillStyle = rgba(RED, (0.08 + 0.06 * k) * o.alarm); ctx.fillRect(-200, -200, 1480, 2400);
      for (const sx of [130, 845]) {
        ctx.beginPath(); ctx.arc(sx, 440, 30, Math.PI, 0); ctx.closePath(); ctx.fillStyle = mixHex('#5a3a48', RED, o.alarm); ctx.fill();
        roundRect(ctx, sx - 36, 438, 72, 18, 6); ctx.fillStyle = '#2b2f45'; ctx.fill();
        K.glow(ctx, sx, 425, 130, RED, 0.5 * k * o.alarm);
      }
    }
  };
  const pedestal = (x, w, top) => {
    K.shadow(ctx, x, 1000, w * 1.4);
    roundRect(ctx, x - w / 2, top, w, 1000 - top, 10); ctx.fillStyle = '#353c66'; ctx.fill();
    roundRect(ctx, x - w / 2 - 14, top - 14, w + 28, 24, 8); ctx.fillStyle = '#4a5388'; ctx.fill();
  };
  // padlock, bottom-centre anchored; local body box x -45..45, y -78..0, shackle to ~-116 (like kit.drawLock)
  const lock = (x, y, s, o = {}) => {
    const base = o.color || ACC, shade = mixHex(base, '#000000', 0.28), deep = mixHex(base, '#000000', 0.6);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.glow) K.glow(ctx, 0, -50, 110, base, 0.35 * o.glow);
    ctx.strokeStyle = o.shackle || mixHex('#c9cfe8', '#000000', o.dimShackle || 0); ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(-26, -70); ctx.lineTo(-26, -90); ctx.arc(0, -90, 26, Math.PI, 0); ctx.lineTo(26, -70); ctx.stroke();
    roundRect(ctx, -45, -78, 90, 78, 16); ctx.fillStyle = base; ctx.fill();
    ctx.save(); roundRect(ctx, -45, -78, 90, 78, 16); ctx.clip();
    ctx.fillStyle = shade; ctx.fillRect(18, -78, 40, 78);
    if (o.lattice) {                       // a different kind of math: a lattice of dots + links
      ctx.strokeStyle = rgba(deep, 0.55); ctx.lineWidth = 1.6;
      for (let i = -3; i <= 3; i++) for (let j = 0; j < 5; j++) {
        const px = i * 15 + (j % 2) * 7.5, py = -70 + j * 16;
        ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fillStyle = rgba(deep, 0.7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 15, py); ctx.moveTo(px, py); ctx.lineTo(px + 7.5, py + 16); ctx.stroke();
      }
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, -46, 10, 0, Math.PI * 2); ctx.fillStyle = deep; ctx.fill();
    roundRect(ctx, -4, -46, 8, 22, 4); ctx.fillStyle = deep; ctx.fill();
    ctx.restore();
  };
  const CRACKS = [
    [[-38, -78], [-30, -66], [-36, -55], [-24, -44], [-28, -30], [-16, -18]],
    [[45, -60], [32, -52], [36, -40], [22, -32], [26, -16], [14, -6]],
    [[-6, -78], [-2, -68], [-10, -62], [-12, -58]],
    [[-45, -20], [-34, -14], [-30, -4]],
  ];
  // cracks drawn in the lock's local frame; k 0..1 grows them, glow 0..1
  const cracks = (x, y, s, k, glow, o = {}) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let c = 0; c < CRACKS.length; c++) {
      const pts = CRACKS[c], kk = clamp(k * 1.3 - c * 0.1);
      if (kk <= 0) continue;
      const n = pts.length - 1, upto = kk * n;
      const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= Math.ceil(upto); i++) { const f = Math.min(1, upto - (i - 1)); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } };
      if (glow > 0) { ctx.strokeStyle = rgba(o.col || RED, 0.35 * glow); ctx.lineWidth = 9 / Math.max(1, s * 0.6); path(); ctx.stroke(); }
      ctx.strokeStyle = o.col || RED; ctx.lineWidth = 3.6; path(); ctx.stroke();
      ctx.strokeStyle = 'rgba(30,10,20,0.6)'; ctx.lineWidth = 1.3; path(); ctx.stroke();
    }
    ctx.restore();
  };
  const sparks = (x, y, t0, n = 8) => {
    const u = t - t0; if (u < 0 || u > 0.9) return;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + H.hash(i, 7) * 0.6, r = 30 + 120 * H.easeOutCubic(u / 0.9);
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 6 * (1 - u / 0.9), 0, Math.PI * 2);
      ctx.fillStyle = rgba(i % 2 ? '#ffd27a' : RED, 1 - u / 0.9); ctx.fill();
    }
  };
  // scanner beam from a robot's visor to a target point
  const beam = (x0, y0, x1, y1, a, sweep) => {
    if (a <= 0) return;
    const yy = y1 + Math.sin(t * 3.2 + sweep) * 55;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x0, y0, x1, yy); g.addColorStop(0, rgba(ACC, 0.55 * a)); g.addColorStop(1, rgba(ACC, 0.12 * a));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y0 - 5); ctx.lineTo(x1, yy - 60); ctx.lineTo(x1, yy + 60); ctx.lineTo(x0, y0 + 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(ACC, 0.9 * a); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x1, yy - 50); ctx.lineTo(x1, yy + 50); ctx.stroke();
    ctx.restore();
  };
  const cobweb = (x, y, s, k) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = k * 0.85;
    ctx.strokeStyle = '#d8dcf0'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) { const a = (i / 4) * Math.PI / 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); ctx.stroke(); }
    for (let r = 15; r <= 60; r += 15) { ctx.beginPath(); for (let i = 0; i <= 4; i++) { const a = (i / 4) * Math.PI / 2; const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i === 0) ctx.moveTo(px, py); else ctx.quadraticCurveTo(Math.cos(a - 0.2) * r * 0.8, Math.sin(a - 0.2) * r * 0.8, px, py); } ctx.stroke(); }
    ctx.restore();
  };
  const robotWithTag = (x, y, s, o, tag, tagK) => {
    K.drawRobot(ctx, x, y, s, o);
    if (tag) pill(x, y - 232 * s, tagK, tag, { size: 26 });
  };

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);

  // =====================================================================================================
  if (mode === 'hook') {
    K.cameraShake(ctx, t, 0.0, 0.6, 8);
    hall({ alarm: 1 });
    const LX = 487, LY = 905, LS = 2.7;
    pedestal(LX, 250, LY);
    const ck = H.easeOutCubic(clamp((t + 0.15) / 1.2));
    const flare = 0.6 + 0.4 * Math.sin(t * 10);
    const wob = Math.sin(t * 22) * 0.025 * Math.exp(-t * 1.5);
    ctx.save(); ctx.translate(LX, LY); ctx.rotate(wob); ctx.translate(-LX, -LY);
    lock(LX, LY, LS, { ...STEEL, glow: 0.5 });
    cracks(LX, LY, LS, ck, flare);
    ctx.restore();
    sparks(LX - 60, LY - 140, 0.25); sparks(LX + 70, LY - 110, 0.7, 6);
    // robots with lab pills, beams already on
    const bA = 1 - 0.6 * smooth(clamp((t - 2.6) / 0.8));
    beam(222, 1032 - 172, LX - 50, LY - 110, bA, 0);
    beam(752, 1032 - 172, LX + 50, LY - 110, bA, 1.7);
    robotWithTag(190, 1032, 1.0, { t, state: 'working', seed: 11 }, labA, K.popIn(t, 0.0, 0.3));
    robotWithTag(784, 1032, 1.0, { t, state: 'working', seed: 12, flip: true }, labB, K.popIn(t, 0.1, 0.3));
    pill(487, 520 + K.bob(t, 3, 1.3, 0), K.popIn(t, 0.7, 0.35), String(P.tag || 'FOUND BY AI'), { accent: true, size: 30 });
    const tS = 1.45;
    if (t > tS) K.drawStamp(ctx, 487, 915, 0.95, { kind: 'check', text: String(P.stamp || 'CONFIRMED'), land: (t - tS) / 0.5 });
  }

  // =====================================================================================================
  if (mode === 'story') {
    hall({});
    const tDate = Math.max(0, at(P.dateCue, D * 0.03) - 0.3);
    const tDoc = at(P.docCue, D * 0.2) - 0.4;
    const tTest = at(P.testCue, D * 0.5) - 0.6;
    const tSep = at(P.sepCue, D * 0.65) - 0.3;
    const tFound = at(P.foundCue, D * 0.75) - 0.2;
    const bK = smooth(clamp((t - tTest) / 0.6));
    // ---- part A: the joint statement ----
    if (bK < 1) {
      ctx.save(); ctx.globalAlpha = 1 - bK; ctx.translate(0, -bK * 40);
      pill(487, 500, K.popIn(t, tDate, 0.4), String(P.date || 'DATE'), { accent: true, size: 30 });
      const dk = K.popIn(t, tDoc, 0.5);
      if (dk > 0) {
        ctx.save(); ctx.translate(487, 960); ctx.scale(Math.min(1.03, dk), Math.min(1.03, dk));
        K.drawDocument(ctx, 0, 0, 1.9, { lines: 0, title: false, sign: clamp((t - tDoc - 0.8) / 1.2), seal: t > tDoc + 2.0 });
        for (let i = 0; i < 4; i++) { roundRect(ctx, -96, -232 + i * 26, i === 3 ? 110 : 190 - 20 * (i % 2), 9, 4); ctx.fillStyle = '#d5d2c8'; ctx.fill(); }
        ctx.restore();
        const title = P.docTitle || ['JOINT', 'STATEMENT'], tl = (Array.isArray(title) ? title : [title]).slice(0, 2).map(String);
        if (dk > 0.6) { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3b3a4a'; tl.forEach((s, j) => { const f = H.fitText(ctx, s, 'display', 30, 16, 210); ctx.font = f.font; ctx.fillText(f.text, 470, 668 + j * 34); }); }
        pill(330, 640, K.popIn(t, tDoc + 0.5, 0.35), labA, { size: 26 });
        pill(645, 640, K.popIn(t, tDoc + 0.8, 0.35), labB, { size: 26 });
      }
      K.drawRobot(ctx, 170, 1032, 0.95, { t, state: t > tDoc + 1.6 ? 'happy' : 'idle', seed: 21 });
      K.drawRobot(ctx, 805, 1032, 0.95, { t, state: t > tDoc + 1.6 ? 'happy' : 'idle', seed: 22, flip: true });
      ctx.restore();
    }
    // ---- part B: two separate test booths ----
    if (bK > 0) {
      ctx.save(); ctx.globalAlpha = bK;
      const fk = clamp((t - tFound) / 1.0), flare = fk > 0 ? 0.6 + 0.4 * Math.sin(t * 10) : 0;
      for (const [cx, lab, rx, flip, lx, seed] of [[290, labA, 150, false, 345, 31], [685, labB, 825, true, 630, 32]]) {
        // booth floor tint + back panel
        roundRect(ctx, cx - 190, 590, 380, 310, 16); ctx.fillStyle = 'rgba(160,180,255,0.05)'; ctx.fill();
        pill(cx, 585, K.popIn(t, tTest + (flip ? 0.3 : 0.1), 0.35), lab, { size: 28 });
        pedestal(lx, 120, 925);
        lock(lx, 925, 1.55, { ...STEEL, glow: 0.25 });
        cracks(lx, 925, 1.55, H.easeOutCubic(fk), flare);
        sparks(lx, 925 - 70, tFound + (flip ? 0.25 : 0), 6);
        beam(rx + (flip ? -32 : 32), 1032 - 165, lx + (flip ? 40 : -40), 925 - 70, 1, flip ? 1.7 : 0);
        K.drawRobot(ctx, rx, 1032, 0.92, { t, state: 'working', seed, flip });
        pill(cx, 638, K.popIn(t, tTest + 0.6, 0.35), String(P.booth || 'TEST MODEL'), { size: 20, dot: false });
      }
      // glass divider
      const dv = H.easeOutCubic(clamp((t - tTest) / 0.7));
      const dTop = lerp(300, 560, dv);
      ctx.fillStyle = 'rgba(190,210,255,0.16)'; ctx.fillRect(479, dTop, 16, 1010 - dTop);
      ctx.fillStyle = 'rgba(220,235,255,0.5)'; ctx.fillRect(479, dTop, 3, 1010 - dTop);
      pill(487, 712, K.popIn(t, tSep, 0.4), String(P.sep || 'SEPARATELY'), { size: 26 });
      pill(487, 500, K.popIn(t, tFound + 0.3, 0.4), String(P.found || 'WEAKNESSES FOUND'), { accent: true, size: 30 });
      ctx.restore();
    }
  }

  // =====================================================================================================
  if (mode === 'math') {
    hall({ dim: 0.1 });
    const tMath = Math.max(0.2, at(P.mathCue, D * 0.3) - 0.5);
    const tAlways = at(P.alwaysCue, D * 0.25) - 0.2;
    const tThreat = at(P.threatCue, D * 0.5) - 0.4;
    const tNew = at(P.newCue, D * 0.7) - 0.4;
    const tOk = at(P.okCue, D * 0.9) - 0.2;
    // old lock (left)
    const OX = 255, OY = 905;
    pedestal(OX, 170, OY);
    lock(OX, OY, 1.9, { color: '#9aa3c8', shackle: '#c9cfe8' });
    cracks(OX, OY, 1.9, 1, 0.25, { col: '#e0645c' });
    pill(OX, 650, K.popIn(t, 0.1, 0.35), String(P.oldLabel || 'OLD LOCK'), { size: 26 });
    // magnifier sweeps over the cracks on mathCue
    const mk = clamp((t - tMath) / 1.2);
    if (mk > 0 && mk < 1) {
      const mx = lerp(OX - 70, OX + 60, H.easeInOutCubic(mk)), my = OY - 90 + Math.sin(mk * Math.PI) * -20;
      ctx.save(); ctx.globalAlpha = Math.sin(mk * Math.PI);
      ctx.lineWidth = 10; ctx.strokeStyle = '#e8ebf7'; ctx.beginPath(); ctx.arc(mx, my, 48, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(mx + 34, my + 34); ctx.lineTo(mx + 80, my + 80); ctx.stroke();
      ctx.restore();
    }
    // cobwebs + ALWAYS THERE
    const ak = smooth(clamp((t - tAlways) / 0.8));
    cobweb(OX - 85, OY - 148, 1.0, ak);
    ctx.save(); ctx.translate(OX + 85, OY - 148); ctx.scale(-1, 1); cobweb(0, 0, 1.0, ak); ctx.restore();
    const awk = K.popIn(t, tAlways + 0.2, 0.4);
    if (awk > 0) { pill(OX, 582, awk, String(P.always || 'ALWAYS THERE'), { size: 26, dot: false }); }
    // threat check: shield over the old lock + pill at the top
    const tk = K.popIn(t, tThreat, 0.4);
    if (tk > 0) {
      ctx.save(); ctx.translate(OX + 110, 820); ctx.scale(Math.min(1.04, tk) * 0.65, Math.min(1.04, tk) * 0.65);
      K.drawShield(ctx, 0, 0, 1, { check: clamp((t - tThreat - 0.3) / 0.5), shadow: false }); ctx.restore();
      pill(487, 522, tk, String(P.threat || 'NO IMMEDIATE THREAT'), { size: 28 });
    }
    // new lattice lock drops in on the right
    const NX = 715, NY = 905;
    pedestal(NX, 170, NY);
    const nk = clamp((t - tNew) / 0.9);
    if (nk > 0) {
      const y = lerp(470, NY, H.easeOutCubic(nk));
      const sq = nk >= 1 ? 1 - 0.06 * Math.exp(-(t - tNew - 0.9) * 6) * Math.cos((t - tNew - 0.9) * 20) : 1;
      ctx.save(); ctx.translate(NX, y); ctx.scale(1, sq); ctx.translate(-NX, -y);
      lock(NX, y, 1.9, { glow: 0.5 + 0.3 * Math.sin(t * 3), lattice: true });
      ctx.restore();
      pill(NX, 650, K.popIn(t, tNew + 0.5, 0.35), String(P.newLabel || 'NEW LOCK'), { accent: true, size: 26 });
    }
    const okK = K.popIn(t, tOk, 0.4);
    if (okK > 0) {
      ctx.save(); ctx.translate(NX + 120, 820); ctx.scale(Math.min(1.04, okK) * 0.65, Math.min(1.04, okK) * 0.65);
      K.drawShield(ctx, 0, 0, 1, { check: clamp((t - tOk - 0.25) / 0.5), shadow: false }); ctx.restore();
      pill(NX, 582, okK, String(P.ok || 'NOT AFFECTED'), { accent: true, size: 28 });
    }
    // person in the middle: worried -> relieved
    const relieved = t > tThreat + 0.4;
    K.drawPerson(ctx, 487, 1035, 1.0, { t, pose: t > tOk ? 'cheer' : (t > tNew + 0.6 ? 'point' : (relieved ? 'stand' : 'shrug')), mood: t > tOk ? 'happy' : (relieved ? 'neutral' : 'worried'), skin: 2, hair: 1, shirt: 3, hairStyle: 'short', look: t > tNew ? 0.7 : -0.7, seed: 41 });
  }

  // =====================================================================================================
  if (mode === 'move') {
    hall({});
    const cues = (P.chipCues || []);
    const chips = (P.chips || ['Banking', 'Messages', 'Records']).slice(0, 3);
    const tMove = at(P.moveCue, D * 0.45) - 0.6;
    const tDate = at(P.dateCue, D * 0.75) - 0.4;
    const tEarly = at(P.earlyCue, D * 0.9) - 0.3;
    const bK = smooth(clamp((t - tMove) / 0.6));
    // ---- part A: what the lock guards ----
    if (bK < 1) {
      ctx.save(); ctx.globalAlpha = 1 - bK;
      pedestal(487, 220, 905);
      lock(487, 905, 2.4, { ...STEEL, glow: 0.4 });
      const pos = [[250, 640], [724, 640], [487, 520]];
      chips.forEach((c, i) => {
        const k = K.popIn(t, at(cues[i], D * (0.05 + i * 0.12)) - 0.25, 0.4);
        if (k <= 0) return;
        const [x, y] = pos[i];
        ctx.save(); ctx.globalAlpha *= 0.5; ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(ACC, 0.8); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.lineTo(487, 905 - 150); ctx.stroke(); ctx.restore();
        pill(x, y + K.bob(t, 4, 1.2, i), k, c, { size: 30 });
      });
      K.drawPerson(ctx, 150, 1035, 1.0, { t, pose: 'phone', mood: 'neutral', skin: 4, hair: 0, shirt: 1, hairStyle: 'long', look: 0.5, seed: 51 });
      K.drawPerson(ctx, 820, 1035, 1.0, { t, pose: 'phone', mood: 'neutral', skin: 1, hair: 2, shirt: 4, hairStyle: 'curly', flip: true, look: -0.5, seed: 52 });
      ctx.restore();
    }
    // ---- part B: moving systems to the new lock ----
    if (bK > 0) {
      ctx.save(); ctx.globalAlpha = bK;
      // doors
      const door = (x, label, glow, lat, accent) => {
        if (glow) K.glow(ctx, x, 830, 200, ACC, 0.3 * glow);
        roundRect(ctx, x - 95, 690, 190, 320, 14); ctx.fillStyle = glow ? '#2f3a6e' : '#2a2f4c'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = glow ? rgba(ACC, 0.9) : '#4a5070'; roundRect(ctx, x - 95, 690, 190, 320, 14); ctx.stroke();
        lock(x, 880, 1.0, glow ? { lattice: lat } : { color: '#7f88ad', shackle: '#a9b0cc' });
        if (!glow) cracks(x, 880, 1.0, 1, 0.2, { col: '#e0645c' });
        pill(x, 680, 1, label, { size: 24, accent, dot: false });
      };
      door(170, String(P.oldLabel || 'OLD'), 0, false, false);
      door(805, String(P.newLabel || 'NEW'), 0.8 + 0.2 * Math.sin(t * 3), true, true);
      // two robots wheel racks across
      const span = Math.max(1.5, tDate - tMove - 0.4);
      const drawPair = (rx, y, s, lab, u, seed) => {
        ctx.save();
        K.drawServerRack(ctx, rx + 95 * s, y - 14, 0.72 * s, { t, activity: 0.6 });
        roundRect(ctx, rx + 40 * s, y - 16, 110 * s, 12, 5); ctx.fillStyle = '#4a5388'; ctx.fill();
        for (const wx of [rx + 55 * s, rx + 135 * s]) { ctx.beginPath(); ctx.arc(wx, y - 4, 9, 0, Math.PI * 2); ctx.fillStyle = '#1a1e33'; ctx.fill(); }
        K.drawRobot(ctx, rx - 25, 1032, s, { t, state: u < 1 ? 'working' : 'happy', seed });
        pill(rx - 25, 1032 - 232 * s, K.popIn(t, tMove + 0.3, 0.35), lab, { size: 22 });
        ctx.restore();
      };
      // back pair (labB) first so the front pair overlaps it
      [[labB, 0.5, 32, 110, 400, 0.85], [labA, 0.0, 31, 290, 610, 0.95]].forEach(([lab, delay, seed, x0, x1, s]) => {
        const u = clamp((t - tMove - 0.3 - delay) / span);
        drawPair(lerp(x0, x1, H.easeInOutCubic(u)), 1032, s, lab, u, seed);
      });
      // calendar card: before crossed, after lands
      const ck = K.popIn(t, tMove + 0.4, 0.45);
      if (ck > 0) {
        ctx.save(); ctx.translate(487, 557); ctx.scale(Math.min(1.03, ck), Math.min(1.03, ck));
        const W = 520, Hh = 150;
        roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.fillStyle = 'rgba(8,10,24,0.93)'; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.9); roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.stroke();
        roundRect(ctx, -W / 2, -Hh / 2, 90, Hh, 22); ctx.fillStyle = rgba(ACC, 0.9); ctx.fill();
        ctx.fillStyle = '#0d1020'; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { roundRect(ctx, -W / 2 + 20 + c * 28, -Hh / 2 + 30 + r * 32, 20, 20, 4); ctx.fill(); }
        const sw = smooth(clamp((t - tDate) / 0.5));
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const before = String(P.before || 'LATER'), after = String(P.after || 'SOONER');
        let f = H.fitText(ctx, before, 'display', 34, 20, W - 150); ctx.font = f.font; ctx.fillStyle = mixHex('#ffffff', '#8a90b0', sw);
        const by = lerp(0, -32, sw); ctx.fillText(f.text, 45, by);
        if (sw > 0) { const tw = ctx.measureText(f.text).width; ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(45 - tw / 2 - 6, by); ctx.lineTo(45 - tw / 2 - 6 + (tw + 12) * sw, by); ctx.stroke(); }
        if (sw > 0) { f = H.fitText(ctx, after, 'display', 40, 22, W - 150); ctx.font = f.font; ctx.fillStyle = ACC; ctx.globalAlpha *= sw; ctx.fillText(f.text, 45, 34); }
        ctx.restore();
      }
      pill(487, 757, K.popIn(t, tEarly, 0.4), String(P.early || 'YEARS EARLIER'), { accent: true, size: 28 });
      ctx.restore();
    }
  }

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
