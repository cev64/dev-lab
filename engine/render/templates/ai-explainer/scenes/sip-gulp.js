// Scene "sip-gulp" (full frame). Per-query footprint, typical vs heavy use. A night room fed by one overhead pipe
// with two taps. Left: a cartoon person asks one question on a phone; the left tap lets a single tiny drop fall into
// a small glass (the typical query). Right: a robot at a laptop on a long job; the right tap pours a steady stream
// into a big jug that keeps filling (the heavy job). Generic cartoons, products as text pills only, no logos.
// First used 2026-12-10 (per-query energy and water figures). Defaults are placeholders: pass the story's numbers.
// modes:
//   hook    (cold open): both taps already running at frame 0; the drop lands in the glass ~1.9 s with a ripple,
//           the jug fills, `left` / `right` pills under each station.
//   number  (one beat): the left station stays; a TV panel pops with the energy figure `wh` / `whSub` (whCue) and a
//           0:00 -> `secs` timer + `tv` line (tvCue), then a magnifier panel with a droplet `water` / `waterSub`
//           (waterCue) and a seed beside it + `seed` line (seedCue; empty `seed` = no seed).
//   heavy   (one beat): the left station fades; a two-bar panel `barTitle`, `typLabel` vs `avgLabel` with values
//           `typ` / `avg` (bar heights typV : avgV) grows on avgCue, a `ratio` pill on nineCue, a `power` pill on
//           powerCue, a `job` card from the laptop on jobCue, token chips stream up the pipe on tokenCue.
//   trend   (one beat): a `head` panel; up to 2 `rows` [{label, pct}] bars shrink by pct on elecCue / waterCue with
//           "-pct%" chips (calCue pops the panel); a `tok` pill on tokCue (empty = none).
//   caveat  (one beat): up to 3 `pills` drop on ownCue / monthCue / trainCue; a `total` meter shows "? ? ?" and gets
//           a `notShown` strip on totalCue; the person shrugs.
// Cues are narration words ("word#n" = the (n+1)th time spoken in the scene) or seconds.
// Fits: per-query / per-use footprint stories (energy, water, cost), median vs average, light vs heavy users.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba, easeOutCubic } = H;
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  const WATER = '#5ec8ff', WATER_D = '#2f8fd0', INK = '#10131f';

  // ---------- helpers ----------
  const txt = (s, x, y, size, color, kind = 'display', align = 'center', maxW = 0) => {
    ctx.save();
    if (maxW) { const f = H.fitText(ctx, s, kind, size, Math.round(size * 0.6), maxW); ctx.font = f.font; s = f.text; }
    else ctx.font = H.font(kind, size);
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
  };
  const panel = (x, y, w, h, a = 1) => {
    ctx.save(); ctx.globalAlpha *= a;
    roundRect(ctx, x + 6, y + 10, w, h, 24); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, x, y, w, h, 24); ctx.fillStyle = '#1d2238'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#3b4266'; ctx.stroke();
    ctx.restore();
  };
  const pop = (p, x, y, fn) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); fn(); ctx.restore(); };
  const drop = (x, y, r, color = WATER) => {
    ctx.save(); ctx.beginPath();
    ctx.moveTo(x, y - r * 1.9);
    ctx.bezierCurveTo(x + r * 0.35, y - r * 1.1, x + r, y - r * 0.6, x + r, y);
    ctx.arc(x, y, r, 0, Math.PI, false);
    ctx.bezierCurveTo(x - r, y - r * 0.6, x - r * 0.35, y - r * 1.1, x, y - r * 1.9);
    ctx.fillStyle = color; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.2, r * 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const seed = (x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.5); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.bezierCurveTo(14, -18, 16, 10, 0, 26); ctx.bezierCurveTo(-16, 10, -14, -18, 0, -24);
    ctx.fillStyle = '#f2e6c4'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#c9b88a'; ctx.stroke();
    ctx.strokeStyle = 'rgba(160,140,90,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.stroke();
    ctx.restore();
  };
  const tap = (x, y) => { // spout end at (x, y)
    ctx.save();
    roundRect(ctx, x - 14, 452, 28, y - 452 - 26, 8); ctx.fillStyle = '#7b86ad'; ctx.fill();
    roundRect(ctx, x - 30, y - 40, 60, 30, 10); ctx.fillStyle = '#a3add2'; ctx.fill();
    roundRect(ctx, x - 12, y - 14, 24, 16, 5); ctx.fillStyle = '#7b86ad'; ctx.fill();
    roundRect(ctx, x - 46, y - 58, 92, 14, 7); ctx.fillStyle = '#c8cfea'; ctx.fill(); // handle
    ctx.restore();
  };
  const pipe = (label, a = 1) => {
    ctx.save(); ctx.globalAlpha *= a;
    roundRect(ctx, 150, 432, 900, 40, 20); ctx.fillStyle = '#5d688f'; ctx.fill();
    roundRect(ctx, 150, 436, 900, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
    for (const jx of [420, 700]) { roundRect(ctx, jx - 10, 426, 20, 52, 6); ctx.fillStyle = '#4b5578'; ctx.fill(); }
    ctx.restore();
    void label;
  };
  const table = (x0, x1, top) => {
    K.shadow(ctx, (x0 + x1) / 2, 1040, x1 - x0 + 40);
    roundRect(ctx, x0 + 20, top + 20, 18, 1040 - top - 20, 6); ctx.fillStyle = '#3a3150'; ctx.fill();
    roundRect(ctx, x1 - 38, top + 20, 18, 1040 - top - 20, 6); ctx.fill();
    roundRect(ctx, x0, top, x1 - x0, 30, 10); ctx.fillStyle = '#6b5a8c'; ctx.fill();
    roundRect(ctx, x0, top + 22, x1 - x0, 12, 6); ctx.fillStyle = '#54466f'; ctx.fill();
  };

  // ---------- stations ----------
  const LX = 350, RX = 560, SPOUT = 600, TOP = 900;
  const leftStation = (a) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    tap(LX, SPOUT);
    table(LX - 110, LX + 110, TOP);
    // small glass
    const gx = LX, gTop = TOP - 78, gBot = TOP;
    ctx.beginPath(); ctx.moveTo(gx - 34, gTop); ctx.lineTo(gx - 26, gBot); ctx.lineTo(gx + 26, gBot); ctx.lineTo(gx + 34, gTop);
    ctx.fillStyle = 'rgba(200,225,255,0.14)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(220,235,255,0.75)'; ctx.stroke();
    // the one drop: falls every `per` s, lands with a ripple
    const per = 2.4, off = 0.5;
    const u = ((t + off) % per) / per, fallT = 0.32;
    if (u < fallT) { const k = (u / fallT) ** 2; drop(gx, lerp(SPOUT + 14, gBot - 10, k), 9); }
    else if (u < fallT + 0.18) {
      const r = (u - fallT) / 0.18;
      ctx.strokeStyle = rgba(WATER, 1 - r); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(gx, gBot - 8, 8 + r * 22, 3 + r * 5, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = rgba(WATER, 0.9); ctx.beginPath(); ctx.ellipse(gx, gBot - 7, 9, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    // person with a phone, chat bubble
    K.drawPerson(ctx, 180, 1040, 1.15, { t, pose: 'phone', mood: 'happy', shirt: 2, skin: 1, hair: 3, hairStyle: 'long', seed: 4, look: 0.4 });
    const b = 0.5 + 0.5 * Math.sin(t * 2.2);
    K.drawSpeechBubble(ctx, 240, 690, 1, { text: '?', size: 34, tail: 'left', maxW: 80 });
    ctx.restore();
    void b;
  };
  const rightStation = (a, flow, fillK) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    // robot behind the table
    tap(RX, SPOUT);
    table(RX - 100, 770, TOP);
    K.drawLaptop(ctx, 690, TOP, 0.55, { t, screen: 'code', typing: 2 });
    K.drawRobot(ctx, 835, 1040, 1.0, { t, state: 'working', seed: 6, flip: true });
    // jug
    const jx = RX, jw = 150, jh = 220, jTop = TOP - jh;
    const lvl = clamp(fillK);
    ctx.save();
    roundRect(ctx, jx - jw / 2, jTop, jw, jh, 22); ctx.clip();
    ctx.fillStyle = 'rgba(200,225,255,0.10)'; ctx.fillRect(jx - jw / 2, jTop, jw, jh);
    const wy = TOP - lvl * (jh - 20);
    ctx.fillStyle = rgba(WATER, 0.85); ctx.beginPath(); ctx.moveTo(jx - jw / 2, TOP);
    for (let i = 0; i <= 12; i++) { const xx = jx - jw / 2 + (i / 12) * jw; ctx.lineTo(xx, wy + Math.sin(t * 6 + i) * 3 * flow); }
    ctx.lineTo(jx + jw / 2, TOP); ctx.closePath(); ctx.fill();
    ctx.restore();
    roundRect(ctx, jx - jw / 2, jTop, jw, jh, 22); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(220,235,255,0.75)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(jx + jw / 2 + 4, jTop + jh * 0.45, 34, -1.2, 1.2); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(220,235,255,0.55)'; ctx.stroke();
    // stream
    if (flow > 0) {
      const wy = TOP - clamp(fillK) * (jh - 20);
      const w = 6 + 12 * flow;
      ctx.fillStyle = rgba(WATER, 0.9); roundRect(ctx, jx - w / 2, SPOUT, w, wy - SPOUT, w / 2); ctx.fill();
      for (let i = 0; i < 5; i++) { const yy = SPOUT + (((t * 3 + i / 5) % 1) * (wy - SPOUT)); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(jx - 2, yy, 4, 14); }
      ctx.strokeStyle = rgba(WATER, 0.8); ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) { const r = ((t * 2 + i / 3) % 1); ctx.globalAlpha = (1 - r) * a; ctx.beginPath(); ctx.ellipse(jx, wy, 10 + r * 50, 3 + r * 8, 0, 0, Math.PI * 2); ctx.stroke(); }
      ctx.globalAlpha = a;
    }
    ctx.restore();
  };

  ctx.save();
  const CAM = { hook: [487, 730, 1.02], number: [470, 730, 1.03], heavy: [487, 730, 1.03], trend: [487, 720, 1.03], caveat: [487, 735, 1.03] }[mode] || [487, 730, 1.02];
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: CAM[2], x: CAM[0], y: CAM[1] }]);
  K.world.room(ctx, { t, time: 'night', floorY: 1000, lamp: false, window: true, picture: false, plant: false });

  if (mode === 'hook') {
    pipe(P.pipe || 'FROM THE DATA CENTER');
    leftStation(1);
    rightStation(1, 1, 0.35 + 0.5 * clamp(t / Math.max(1, D)));
    K.drawLabel(ctx, LX, 1000, K.popIn(t, 0.05, 0.4), { text: P.left || '1 question', size: 30, accent: true });
    K.drawLabel(ctx, RX + 110, 1000, K.popIn(t, 0.25, 0.4), { text: P.right || 'Long job', size: 30, accent: true });
  }

  else if (mode === 'number') {
    const tWh = at(P.whCue, D * 0.15) - 0.6, tTv = at(P.tvCue, D * 0.3) - 0.3;
    const tW = at(P.waterCue, D * 0.6) - 1.6, tSeed = at(P.seedCue, D * 0.85) - 0.3;
    pipe('', 1);
    leftStation(1);
    // TV panel (right, top)
    const p1 = K.popIn(t, tWh, 0.45);
    pop(p1, 680, 620, () => {
      panel(-200, -150, 400, 300);
      // the TV
      roundRect(ctx, -150, -120, 190, 130, 14); ctx.fillStyle = '#0b0d18'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#59628a'; ctx.stroke();
      ctx.fillStyle = '#59628a'; ctx.fillRect(-64, 10, 18, 16); roundRect(ctx, -100, 24, 90, 10, 5); ctx.fill();
      const on = clamp((t - tTv) / 0.3);
      if (on > 0) {
        const g = ctx.createLinearGradient(-144, -114, 34, 4); g.addColorStop(0, rgba(ACC, 0.5 * on)); g.addColorStop(1, rgba('#3b6bd6', 0.5 * on));
        ctx.fillStyle = g; roundRect(ctx, -144, -114, 178, 118, 10); ctx.fill();
        const secs = Math.min(Math.max(0, Math.round(+(P.secs || 20))), Math.floor(Math.max(0, t - tTv) * 6 * Math.max(1, (+(P.secs || 20)) / 15)));
        txt(Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0'), -55, -55, 46, '#ffffff', 'display', 'center', 170);
      }
      txt(P.wh || '1 Wh', 110, -60, 52, ACC, 'display', 'center', 160);
      txt(P.whSub || 'per query', 110, -12, 24, '#c9cfe6', 'ui', 'center', 160);
      const p2 = K.popIn(t, tTv, 0.4);
      if (p2 > 0) { ctx.save(); ctx.globalAlpha = clamp(p2); txt(P.tv || '≈ 20 s of TV', 0, 95, 38, '#ffffff', 'display', 'center', 360); ctx.restore(); }
    });
    // water panel (right, lower)
    const p3 = K.popIn(t, tW, 0.45);
    pop(p3, 680, 890, () => {
      panel(-200, -110, 400, 220);
      // magnifier
      ctx.save(); ctx.beginPath(); ctx.arc(-95, -5, 72, 0, Math.PI * 2); ctx.fillStyle = 'rgba(94,200,255,0.10)'; ctx.fill();
      ctx.lineWidth = 9; ctx.strokeStyle = ACC; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#c8cfea'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-44, 46); ctx.lineTo(-10, 82); ctx.stroke(); ctx.restore();
      const sk = clamp((t - tSeed + 0.2) / 0.5);
      drop(-95 - 26 * easeOutCubic(sk), 12 - 4 * Math.sin(t * 3), 16);
      if (sk > 0 && P.seed !== '') { ctx.save(); ctx.globalAlpha = sk; seed(-95 + 30 * easeOutCubic(sk), 2, 0.9); ctx.restore(); }
      txt(P.water || '0.01 mL', 85, -38, 46, ACC, 'display', 'center', 210);
      txt(P.waterSub || 'of water', 85, 2, 24, '#c9cfe6', 'ui', 'center', 210);
      if (sk > 0 && P.seed !== '') { ctx.save(); ctx.globalAlpha = sk; txt(P.seed || '≈ a tiny seed', 85, 50, 28, '#ffffff', 'display', 'center', 210); ctx.restore(); }
    });
  }

  else if (mode === 'heavy') {
    const tAvg = at(P.avgCue, D * 0.1) - 0.2, tNine = at(P.nineCue, D * 0.3) - 0.2;
    const tPow = at(P.powerCue, D * 0.45) - 0.3, tJob = at(P.jobCue, D * 0.65) - 0.5, tTok = at(P.tokenCue, D * 0.85) - 0.6;
    pipe('', 1);
    const surge = clamp((t - tAvg) / 1.0);
    rightStation(1, 0.6 + 0.4 * surge, 0.4 + 0.55 * clamp(t / D));
    // token chips flying from the laptop up into the pipe
    const tokA = clamp((t - tTok) / 0.4) + 0.25 * clamp((t - tJob) / 0.4);
    if (tokA > 0) {
      const pts = K.bezier(690, 840, 720, 700, 860, 560, 900, 470, 20);
      for (let k = 0; k < 6; k++) {
        const u = (t * 0.9 + k / 6) % 1, q = K.pathPoint(pts, u);
        ctx.save(); ctx.globalAlpha = Math.min(1, tokA) * (1 - u * 0.5); ctx.translate(q[0], q[1]); ctx.rotate(Math.sin(t * 3 + k) * 0.3);
        roundRect(ctx, -16, -12, 32, 24, 6); ctx.fillStyle = ACC; ctx.fill(); ctx.fillStyle = 'rgba(20,24,40,0.85)'; ctx.fillRect(-8, -3, 16, 6);
        ctx.restore();
      }
    }
    // two-bar panel on the left
    const pp = K.popIn(t, Math.max(0.1, tAvg - 0.3), 0.45);
    pop(pp, 300, 720, () => {
      panel(-160, -230, 320, 450);
      txt(P.barTitle || 'ENERGY PER QUERY', 0, -195, 26, '#c9cfe6', 'ui', 'center', 280);
      const base = 150, maxH = 240, typV = +(P.typV || 1), avgV = +(P.avgV || 5);
      const hT = maxH * Math.min(1, Math.max(0.04, typV / Math.max(1e-9, avgV))), hA = maxH * clamp((t - tAvg) / 0.9) ;
      const ease = easeOutCubic(clamp((t - tAvg) / 0.9));
      roundRect(ctx, -120, base - hT, 90, hT, 10); ctx.fillStyle = '#8f9bc7'; ctx.fill();
      roundRect(ctx, 30, base - maxH * ease, 90, maxH * ease, 10); ctx.fillStyle = ACC; ctx.fill();
      void hA;
      txt(P.typ || '1 Wh', -75, base - hT - 26, 30, '#ffffff', 'display', 'center', 150);
      if (ease > 0.05) txt(P.avg || '5 Wh', 75, base - maxH * ease - 26, 34, ACC, 'display', 'center', 150);
      txt(P.typLabel || 'TYPICAL', -75, base + 30, 24, '#c9cfe6', 'ui', 'center', 140);
      txt(P.avgLabel || 'AVERAGE', 75, base + 30, 24, ACC, 'ui', 'center', 140);
      ctx.fillStyle = '#59628a'; ctx.fillRect(-140, base, 280, 4);
    });
    const pn = K.popIn(t, tNine, 0.4);
    if (pn > 0 && P.ratio !== '') K.drawLabel(ctx, 300, 1010, pn, { text: P.ratio || '5x more', size: 30, accent: true });
    // power users pill over the robot, task card from the laptop
    const pw = K.popIn(t, tPow, 0.4);
    if (pw > 0) K.drawLabel(ctx, 700, 560, pw, { text: P.power || 'POWER USERS', size: 30, accent: true });
    const pj = K.popIn(t, tJob, 0.5);
    pop(pj, 700, 655, () => {
      const lines = H.wrap(ctx, P.job || 'Long, hard task', 'bold', 26, 300);
      const h = 30 + lines.length * 32;
      roundRect(ctx, -170, -h / 2, 340, h, 16); ctx.fillStyle = '#f3f5ff'; ctx.fill();
      ctx.fillStyle = ACC; roundRect(ctx, -170, -h / 2, 12, h, 6); ctx.fill();
      lines.forEach((l, i) => txt(l, 0, -h / 2 + 31 + i * 32, 26, INK, 'bold'));
    });
  }

  else if (mode === 'trend') {
    const tCal = at(P.calCue, D * 0.1) - 0.4, tE = at(P.elecCue, D * 0.4) - 0.3, tWt = at(P.waterCue, D * 0.65) - 0.3, tTk = at(P.tokCue, D * 0.85) - 0.4;
    K.drawPerson(ctx, 180, 1040, 0.85, { t, pose: t > tWt + 0.5 ? 'cheer' : 'stand', mood: 'happy', shirt: 2, skin: 1, hair: 3, hairStyle: 'long', seed: 4, look: 0.5 });
    K.drawRobot(ctx, 800, 1040, 0.8, { t, state: t > tE ? 'happy' : 'idle', seed: 6, flip: true });
    const pp = K.popIn(t, Math.max(0.05, tCal), 0.45);
    pop(pp, 487, 640, () => {
      panel(-370, -200, 740, 370);
      // month flip: MAR -> JUL
      const fk = clamp((t - tCal - 0.6) / 0.6);
      txt(P.head || 'PER QUERY, BEFORE → AFTER', 0, -160, 30, '#ffffff', 'display', 'center', 680);
      const rows = P.rows || [{ label: 'Electricity', pct: 20 }, { label: 'Water', pct: 40 }];
      const ts = [tE, tWt];
      rows.slice(0, 2).forEach((r, i) => {
        const y = -95 + i * 130, k = easeOutCubic(clamp((t - ts[i]) / 1.0));
        txt(String(r.label), -330, y, 30, '#c9cfe6', 'bold', 'left', 500);
        const pct = Math.max(0, Math.min(95, +r.pct || 0)), full = 520, w = full * (1 - (pct / 100) * k);
        roundRect(ctx, -330, y + 26, full, 50, 12); ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fill();
        roundRect(ctx, -330, y + 26, w, 50, 12); ctx.fillStyle = i === 0 ? ACC : WATER; ctx.fill();
        if (k > 0.02) {
          ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(-330 + full, y + 18); ctx.lineTo(-330 + full, y + 84); ctx.stroke(); ctx.restore();
        }
        const pc = K.popIn(t, ts[i] + 0.5, 0.4);
        if (pc > 0) pop(pc, 285, y + 51, () => { roundRect(ctx, -68, -30, 136, 60, 30); ctx.fillStyle = '#ff6b6b'; ctx.fill(); txt('-' + pct + '%', 0, 2, 34, '#ffffff', 'display'); });
      });
      void fk;
    });
    const pt = K.popIn(t, tTk, 0.45);
    if (pt > 0 && P.tok !== '') {
      K.drawLabel(ctx, 487, 900, pt, { text: P.tok || 'even as use grows', size: 26, dot: true });
    }
  }

  else if (mode === 'caveat') {
    const pills = P.pills || ["Company's own numbers", 'One month of data', 'Training not included'];
    const cues = [at(P.ownCue, D * 0.1), at(P.monthCue, D * 0.3), at(P.trainCue, D * 0.5)].map((v) => v - 0.3);
    const tTot = at(P.totalCue, D * 0.8) - 0.4;
    pills.slice(0, 3).forEach((s, i) => {
      const p = K.popIn(t, Math.max(0.05, cues[i]), 0.4);
      if (p > 0) K.drawLabel(ctx, 487, 520 + i * 74, p, { text: s, size: 30, dot: true, accent: i === 0 });
    });
    K.drawPerson(ctx, 230, 1040, 1.1, { t, pose: t > cues[0] + 0.3 ? 'shrug' : 'stand', mood: 'neutral', shirt: 2, skin: 1, hair: 3, hairStyle: 'long', seed: 4, look: 0.6 });
    // TOTAL meter
    const pm = K.popIn(t, Math.max(0.1, cues[0] + 0.4), 0.45);
    pop(pm, 680, 850, () => {
      panel(-190, -140, 380, 280);
      roundRect(ctx, -120, -164, 240, 46, 23); ctx.fillStyle = ACC; ctx.fill();
      txt(P.total || 'TOTAL USE', 0, -140, 26, INK, 'display', 'center', 220);
      roundRect(ctx, -150, -90, 300, 130, 14); ctx.fillStyle = '#0a0c14'; ctx.fill();
      const blink = 0.55 + 0.45 * Math.sin(t * 4);
      ctx.save(); ctx.globalAlpha = blink; txt('? ? ?', 0, -22, 80, ACC, 'display'); ctx.restore();
      for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(-130 + j * 26, 92, 7, 0, Math.PI * 2); ctx.fillStyle = (Math.floor(t * 3 + j) % 3) === 0 ? ACC : '#3b4266'; ctx.fill(); }
      const sk = K.popIn(t, tTot, 0.4);
      if (sk > 0) pop(sk, 0, 10, () => { ctx.rotate(-0.08); roundRect(ctx, -170, -34, 340, 68, 12); ctx.fillStyle = '#ff6b6b'; ctx.fill(); txt(P.notShown || 'NOT SHOWN', 0, 2, 40, '#ffffff', 'display', 'center', 310); });
    });
  }

  ctx.restore();
}

// kit whose drawLabel keeps the whole pill inside x 135-840 (safe under the template's zoom)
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
