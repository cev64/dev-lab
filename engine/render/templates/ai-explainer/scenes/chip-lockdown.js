// Scene "chip-lockdown" (full frame, one beat per mode). A legislature passes an AI-chip export-control package:
// generic domed building (no flag, no seal), a vote board, a giant generic AI chip (no logo) that gets a glowing
// location pin, license forms, a chipmaking machine, a hearing room with an EMPTY witness chair and an empty desk
// where the bill waits for a signature. No real people are drawn; lawmakers are generic kit cartoons; places,
// agencies and countries appear only as text params.
// First used 2026-12-22 ("chip-lockdown": a chip export-control package passes both chambers, awaits a signature).
// Fits: export controls, chip tracking / location verification, "lawmakers pass X, now it waits for a signature",
// enforcement hearings.
// modes (params.mode):
//   hook     cold open: dome + vote board already counting `yesFrom` -> `yes` YES / `no` NO; a location pin drops onto
//            the chip, radar rings pulse, `tracked` pill (all within ~2 s).
//   vote     dome; `senateDay` + `senate` pills and a `unanimous` stamp (senateCue); `houseDay` + `house` pill
//            (houseCue); board counts YES to `yes` (countCue) as a row of lawmakers raise hands; `noVotes` pill
//            (zeroCue). (`senate` / `house` are just the first / second vote; any chamber names.)
//   tracker  three bill sheets with name pills (`bills`, 3 strings) slide into one bundle + `bundle` pill (bundleCue);
//            then a dock: ship with a chip crate + `abroad` pill (shipCue), the pin clamps on + `prove` pill (pinCue);
//            a `mapLabel` map card shows the chip's dot following the route, then veering off: red ring + `reroute`
//            pill (rerouteCue).
//   license  office counter: big chip `top` + license form, cross stamp `noStamp` + `noWhere` pill (noCue); then
//            `older` chip + form with a check (olderCue), an envelope flies to a small dome + `say` pill (noticeCue).
//   tools    a chipmaking machine on a crate, `name` pill (nameCue), `machine` pill (machineCue); two rulebooks
//            `rulesA` / `rulesB` slide together and lock + `aligned` pill (alignCue); a road to a `dest` sign gets a
//            barrier + `stay` pill (stayCue).
//   hearing  hearing room: dais with four lawmakers, empty witness table with a text nameplate `seat`; wall screen:
//            chips slip from `from` past a `banned` line to `dest` ("?") (reachCue); `weeks` pill (weeksCue),
//            `despite` pill (despiteCue); lawmakers turn angry with "?!" bubbles + `grill` pill (grillCue).
//   desk     empty office desk (no seal), the `bill` card with an unsigned line and a hovering pen; `sign` pill
//            (signCue), `said` pill (saidCue), `notLaw` banner (lawCue).
// Defaults are generic placeholders ("FIRST VOTE: PASSED", "RESTRICTED", "THE AGENCY", "NO WORD YET", yes 100 ...):
// pass the story's chamber names, dates, bill names and the published vote count.
// Cues are narration words ("w#n" = nth) or scene seconds; else fractions of the beat.
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-22 "chip-lockdown").
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const mode = P.mode || 'hook';
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom (call right after the background)
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const YES = P.yes == null ? 100 : +P.yes, NO = P.no == null ? 0 : P.no;
  const at = (w, d) => { if (typeof w === 'number') return w; if (!w) return d; const [word, n] = String(w).split('#'); const v = info.timeOf(word, n ? +n : 0); return v == null ? d : v; };
  const rr = (x, y, w, h, r, c) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  const circ = (x, y, r, c) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = c; ctx.fill(); };
  const RED = '#ff6b5e';
  // pill clamped to the stage (x 60-915)
  const pill = (x, y, k, text, o = {}) => {
    if (k <= 0) return;
    const size = o.size || 30;
    ctx.save(); ctx.font = H.font('ui', size);
    const w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0) + 4;
    ctx.restore();
    const cx = clamp(x, 92 + w / 2, 885 - w / 2);
    if (o.red) {
      const h = size * 1.75, s = Math.min(1.05, k);
      ctx.save(); ctx.translate(cx, y); ctx.scale(s, s);
      rr(-w / 2, -h, w, h, h / 2, RED);
      ctx.font = H.font('ui', size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2a0b08';
      ctx.fillText(String(text), 0, -h / 2 + 1); ctx.restore();
      return;
    }
    K.drawLabel(ctx, cx, y, Math.min(1.05, k), { text: String(text), size, dot: !!o.dot, accent: !!o.accent });
  };

  // ---------- shared props ----------
  const sky = (top = '#0a0f2e', mid = '#1a2152', bot = '#0b0d1e') => {
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, top); g.addColorStop(0.5, mid); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 2320);
    for (let i = 0; i < 46; i++) { const x = H.hash(i, 1) * 1080, y = 300 + H.hash(i, 2) * 520, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i)); ctx.fillStyle = `rgba(255,255,255,${0.25 * tw})`; ctx.fillRect(x, y, 3, 3); }
    ctx.fillStyle = '#121633'; ctx.fillRect(-200, 1010, 1480, 1200);
    ctx.fillStyle = '#1f2550'; ctx.fillRect(-200, 1010, 1480, 6);
  };
  // generic domed legislature, anchored at bottom-centre
  const dome = (BX, BB, s, lit) => {
    ctx.save(); ctx.translate(BX, BB); ctx.scale(s, s); ctx.translate(-BX, -BB);
    K.glow(ctx, BX, BB - 250, 260, '#a8b8ff', 0.1 + 0.12 * lit);
    K.shadow(ctx, BX, BB + 4, 360);
    const stone = '#d9deee', stoneS = '#b4bcd6';
    rr(BX - 190, BB - 26, 380, 26, 4, stoneS);
    rr(BX - 170, BB - 170, 340, 144, 4, stone);
    rr(BX - 180, BB - 186, 360, 20, 4, stoneS);
    for (let i = 0; i < 7; i++) { const x = BX - 150 + i * 50; rr(x - 9, BB - 166, 18, 138, 4, '#eef1fa'); }
    ctx.fillStyle = stone; ctx.beginPath(); ctx.moveTo(BX - 120, BB - 186); ctx.lineTo(BX, BB - 236); ctx.lineTo(BX + 120, BB - 186); ctx.closePath(); ctx.fill();
    rr(BX - 95, BB - 300, 190, 70, 6, stone);
    for (let i = 0; i < 5; i++) rr(BX - 78 + i * 36, BB - 290, 16, 50, 6, H.mixHex('#39406e', '#ffe7a8', lit * 0.85));
    ctx.fillStyle = '#eef1fa'; ctx.beginPath(); ctx.ellipse(BX, BB - 300, 112, 112, 0, Math.PI, TAU); ctx.fill();
    ctx.fillStyle = stoneS; ctx.beginPath(); ctx.ellipse(BX + 40, BB - 300, 60, 108, 0, Math.PI * 1.5, TAU); ctx.fill();
    rr(BX - 16, BB - 442, 32, 42, 6, stone); circ(BX, BB - 446, 14, stone);
    rr(BX - 26, BB - 100, 52, 74, 6, H.mixHex('#2a2f55', '#ffe7a8', lit));
    ctx.restore();
  };
  // generic AI chip (no logo): package + gold pins + glowing die, centred at (x, y), ~200 px at s = 1
  const chip = (x, y, s, glowA = 0.6, label = 'AI') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.glow(ctx, 0, 0, 150, ACC, 0.18 * glowA);
    ctx.strokeStyle = '#c9a54a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const o = -70 + i * 28; ctx.beginPath(); ctx.moveTo(o, -92); ctx.lineTo(o, -112); ctx.moveTo(o, 92); ctx.lineTo(o, 112); ctx.moveTo(-92, o); ctx.lineTo(-112, o); ctx.moveTo(92, o); ctx.lineTo(112, o); ctx.stroke(); }
    rr(-96, -96, 192, 192, 18, '#2a3150'); rr(-96, -96, 192, 14, 8, '#353d63');
    rr(-62, -62, 124, 124, 12, H.mixHex('#4b5689', ACC, 0.25 + 0.5 * glowA));
    ctx.strokeStyle = rgba('#ffffff', 0.18); ctx.lineWidth = 2;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-62 + i * 31, -62); ctx.lineTo(-62 + i * 31, 62); ctx.moveTo(-62, -62 + i * 31); ctx.lineTo(62, -62 + i * 31); ctx.stroke(); }
    ctx.font = H.font('display', 46); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#0d1022'; ctx.fillText(label, 0, 4);
    ctx.restore();
  };
  // location pin (tip at x, y)
  const pin = (x, y, s, col = ACC) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-18, -26, -40, -46, -40, -72); ctx.arc(0, -72, 40, Math.PI, 0); ctx.bezierCurveTo(40, -46, 18, -26, 0, 0); ctx.fill();
    circ(0, -72, 16, '#0d1022');
    ctx.restore();
  };
  const rings = (x, y, t0, col = ACC, n = 3, per = 1.1, rmax = 150) => {
    if (t < t0) return;
    for (let i = 0; i < n; i++) {
      const f = ((t - t0) / per + i / n) % 1;
      ctx.strokeStyle = rgba(col, 0.6 * (1 - f)); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 30 + rmax * f, 0, TAU); ctx.stroke();
    }
  };
  // vote board: YES / NO counters
  const board = (x, y, w, yes, no, k, hl) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); const s = Math.min(1.04, k); ctx.scale(s, s);
    const h = 190;
    rr(-w / 2, 0, w, h, 22, 'rgba(10,12,26,0.94)'); ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.7); roundRect(ctx, -w / 2, 0, w, h, 22); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#c9d0e6'; ctx.fillText('YES', -w / 4, 38); ctx.fillText('NO', w / 4, 38);
    ctx.font = H.font('display', 92); ctx.fillStyle = ACC; ctx.fillText(String(yes), -w / 4, 118);
    ctx.fillStyle = hl > 0 ? H.mixHex('#ffffff', ACC, 0.5 + 0.5 * Math.sin(t * 8)) : '#ffffff'; ctx.fillText(String(no), w / 4, 118);
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(-1, 24, 2, h - 48);
    ctx.restore();
  };
  // lawmaker (generic cartoon in a suit colour)
  const lawmaker = (x, y, s, i, o = {}) => {
    const shirts = ['#3b4a7a', '#5a4a6e', '#2f5a5a', '#6a4a3a', '#44506e'];
    K.drawPerson(ctx, x, y, s, { t, pose: o.pose || 'stand', mood: o.mood || 'neutral', talk: o.talk || 0, skin: (i * 3 + 1) % 5, hair: (i * 2 + 1) % 5, hairStyle: ['short', 'bun', 'curly', 'short', 'long'][i % 5], shirt: shirts[i % 5], seed: 11 + i, look: o.look || 0, flip: o.flip });
  };
  const doc = (x, y, s, o = {}) => K.drawDocument(ctx, x, y, s, o);
  const settle = (k) => Math.min(1.05, k);

  ctx.save();

  // =====================================================================================================
  if (mode === 'hook') {
    const tPin = 0.25, tLand = 0.8, tTag = 1.5;
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 740 }, { t: D, zoom: 1.0, x: 487, y: 730 }]);
    sky();
    fitT();
    ctx.save(); ctx.translate(487, 1030); ctx.scale(0.86, 0.86); ctx.translate(-487, -1030);
    dome(720, 1012, 0.9, 0.6 + 0.4 * K.phase(t, tLand, tLand + 0.5));
    const yes = Math.round(lerp(P.yesFrom == null ? Math.round(YES * 0.85) : +P.yesFrom, YES, H.easeOutCubic(clamp(t / 1.3))));
    board(290, 455, 380, yes, NO, 1, t > 1.3 ? 1 : 0);
    // plinth + chip
    rr(160, 960, 260, 52, 10, '#2b3158'); rr(176, 948, 228, 18, 8, '#3a4170');
    const lit = K.phase(t, tLand, tLand + 0.4);
    chip(290, 840, 0.95, 0.5 + 0.5 * lit);
    // pin drops from just under the board, bounces, clamps
    const f = clamp((t - tPin) / (tLand - tPin));
    let py = lerp(700, 760, f * f);
    if (t > tLand) py = 760 - 26 * Math.exp(-(t - tLand) * 7) * Math.abs(Math.sin((t - tLand) * 14));
    ctx.save(); ctx.globalAlpha = clamp((t + 0.1) / 0.35); pin(290, py, 1.05); ctx.restore();
    rings(290, 800, tLand, ACC, 3, 1.0, 170);
    ctx.restore();
    pill(290, 1000, K.popIn(t, tTag, 0.4), P.tracked || 'TRACKED', { accent: true, size: 32 });
  }

  // =====================================================================================================
  else if (mode === 'vote') {
    const tSen = at(P.senateCue, D * 0.15) - 0.2, tHouse = at(P.houseCue, D * 0.5) - 0.2;
    const tCount = at(P.countCue, D * 0.65) - 0.2, tZero = at(P.zeroCue, D * 0.88) - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 735 }]);
    sky();
    fitT();
    ctx.save(); ctx.translate(487, 1030); ctx.scale(0.86, 0.86); ctx.translate(-487, -1030);
    const lit = Math.max(K.phase(t, tSen, tSen + 0.5) * 0.6, K.phase(t, tHouse, tHouse + 0.5));
    dome(700, 1012, 0.92, lit);
    // row of lawmakers (front-left), hands up once the count runs
    const up = t > tCount + 0.1;
    for (let i = 0; i < 4; i++) {
      const x = 100 + i * 105, hop = up ? Math.max(0, Math.sin((t - tCount - i * 0.12) * 7)) * 8 * Math.exp(-(t - tCount) * 1.2) : 0;
      lawmaker(x, 1030 - hop, 0.95, i, { pose: up && t > tCount + i * 0.12 ? 'cheer' : 'stand', mood: up ? 'happy' : 'neutral', look: 0.6 });
    }
    // board appears with the House vote
    const bk = K.popIn(t, tHouse + 0.3, 0.45);
    const yes = Math.round(YES * H.easeInOutCubic(K.phase(t, tCount, tCount + 0.9)));
    board(280, 450, 380, yes, NO, bk, t > tZero ? 1 : 0);
    // Senate stamp on the dome (leaves when the House part starts)
    if (t > tSen + 1.2 && t < tHouse) K.drawStamp(ctx, 700, 960, 0.9, { kind: 'check', text: P.unanimous || 'UNANIMOUS', land: (t - tSen - 1.2) / 0.5 });
    ctx.restore();
    // top slot pills
    if (t >= tSen && t < tHouse) {
      pill(487, 500, K.popIn(t, tSen, 0.4), P.senateDay || 'DAY ONE', { dot: true, size: 30 });
      pill(487, 575, K.popIn(t, tSen + 0.4, 0.4), P.senate || 'FIRST VOTE: PASSED', { accent: true, size: 32 });
    } else if (t >= tHouse) {
      const k = K.popIn(t, tHouse, 0.4);
      pill(700, 500, k, P.houseDay || 'DAY TWO', { dot: true, size: 30 });
      pill(700, 575, K.popIn(t, tHouse + 0.3, 0.4), P.house || 'SECOND VOTE', { accent: true, size: 32 });
    }
    if (t >= tZero) pill(260, 775, K.popIn(t, tZero, 0.45), P.noVotes || 'NOT ONE NO VOTE', { accent: true, size: 32 });
  }

  // =====================================================================================================
  else if (mode === 'tracker') {
    const tBundle = at(P.bundleCue, D * 0.05) - 0.1, tShip = at(P.shipCue, D * 0.4) - 0.6;
    const tPin = at(P.pinCue, D * 0.6) - 0.3, tRe = at(P.rerouteCue, D * 0.9) - 0.6;
    const docsA = 1 - K.phase(t, tShip - 0.5, tShip);
    const dockA = K.phase(t, tShip - 0.3, tShip + 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tShip, zoom: 1.03, x: 487, y: 735 }, { t: D, zoom: 1.06, x: 487, y: 730 }]);
    sky('#0a1430', '#15244d', '#0a0f22');
    fitT();
    // --- phase A: three bills -> one bundle ---
    if (docsA > 0) {
      ctx.save(); ctx.globalAlpha = docsA;
      const bills = P.bills || ['BILL A', 'BILL B', 'BILL C'];
      const m = H.easeInOutCubic(K.phase(t, tBundle + 0.6, tBundle + 1.4));
      for (let i = 0; i < 3; i++) {
        const x0 = 200 + i * 290, x1 = 450 + i * 18, y0 = 930, y1 = 900 + i * 14;
        const k = K.popIn(t, tBundle - 0.1 + i * 0.18, 0.4);
        if (k <= 0) continue;
        const x = lerp(x0, x1, m), y = lerp(y0, y1, m);
        doc(x, y, 1.35 * settle(k), { lines: 6, title: true });
        if (m < 0.5) pill(x0, 640, k * (1 - m * 2), bills[i], { size: 26 });
      }
      if (m > 0.6) {
        const rk = K.phase(t, tBundle + 1.2, tBundle + 1.6);
        ctx.fillStyle = ACC; ctx.fillRect(478 - 120, 820, 240 * rk, 24);
        pill(487, 560, K.popIn(t, tBundle + 1.4, 0.45), P.bundle || '3 BILLS IN 1', { accent: true, size: 36 });
      }
      ctx.restore();
    }
    // --- phase B: the dock, the chip crate, the pin, the map ---
    if (dockA > 0) {
      ctx.save(); ctx.globalAlpha = dockA;
      // water
      const wg = ctx.createLinearGradient(0, 900, 0, 1100); wg.addColorStop(0, '#173061'); wg.addColorStop(1, '#0d1a3a');
      ctx.fillStyle = wg; ctx.fillRect(-200, 930, 1480, 400);
      ctx.strokeStyle = 'rgba(160,190,255,0.25)'; ctx.lineWidth = 3;
      for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let x = -40; x < 1120; x += 20) { const y = 950 + r * 26 + Math.sin(x * 0.03 + t * 2 + r) * 4; x === -40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
      // ship sails in from the left and stops
      const sx = lerp(-150, 270, H.easeOutCubic(K.phase(t, tShip - 0.2, tShip + 1.3))), sy = 960 + Math.sin(t * 1.6) * 4;
      ctx.save(); ctx.translate(sx, sy);
      ctx.fillStyle = '#c94b4b'; ctx.beginPath(); ctx.moveTo(-230, -40); ctx.lineTo(230, -40); ctx.lineTo(185, 30); ctx.lineTo(-200, 30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8ecf6'; ctx.fillRect(-230, -48, 460, 12);
      rr(140, -150, 70, 104, 8, '#e8ecf6'); rr(150, -136, 50, 20, 4, '#2b3460');
      // crate with the chip on top
      rr(-170, -170, 280, 130, 10, '#8a6a46'); ctx.strokeStyle = '#6a4f33'; ctx.lineWidth = 6; ctx.strokeRect(-160, -160, 260, 110);
      ctx.beginPath(); ctx.moveTo(-160, -160); ctx.lineTo(100, -50); ctx.stroke();
      ctx.restore();
      const cx = sx - 30, cy = sy - 290;
      const plit = K.phase(t, tPin + 0.5, tPin + 0.9);
      chip(cx, cy, 0.62, 0.4 + 0.6 * plit);
      if (t > tShip + 0.8) pill(cx, cy - 100, K.popIn(t, tShip + 0.8, 0.4) * (t < tPin ? 1 : 0), P.abroad || 'SHIPPED ABROAD', { dot: true, size: 26 });
      if (t > tPin) {
        const f = clamp((t - tPin) / 0.5); let py = lerp(cy - 340, cy - 40, f * f);
        if (t > tPin + 0.5) py = cy - 40 - 18 * Math.exp(-(t - tPin - 0.5) * 7) * Math.abs(Math.sin((t - tPin - 0.5) * 14));
        pin(cx, py, 0.8);
        rings(cx, cy - 20, tPin + 0.5, ACC, 3, 1.1, 120);
        pill(cx, cy - 140, K.popIn(t, tPin + 0.6, 0.4), P.prove || 'MUST PROVE WHERE IT IS', { accent: true, size: 26 });
      }
      // map card (right) appears with the pin
      const mk = K.popIn(t, tPin + 1.0, 0.45);
      if (mk > 0) {
        ctx.save(); ctx.translate(705, 760); const s = settle(mk); ctx.scale(s, s);
        rr(-190, -150, 380, 300, 24, 'rgba(10,14,30,0.94)'); ctx.lineWidth = 3; ctx.strokeStyle = rgba('#8fa6ff', 0.5); roundRect(ctx, -190, -150, 380, 300, 24); ctx.stroke();
        ctx.fillStyle = '#243a6b'; ctx.beginPath(); ctx.ellipse(-90, 10, 90, 70, 0.3, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(100, -10, 80, 90, -0.2, 0, TAU); ctx.fill();
        const A = [-140, 60], B = [140, 60], C = [110, -110];
        ctx.setLineDash([10, 10]); ctx.strokeStyle = rgba('#ffffff', 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(0, 120, B[0], B[1]); ctx.stroke(); ctx.setLineDash([]);
        circ(B[0], B[1], 10, '#9fb4ff');
        ctx.font = H.font('ui', 22); ctx.fillStyle = '#c9d0e6'; ctx.textAlign = 'center'; ctx.fillText(P.mapLabel || 'LOCATION CHECK', 0, -118);
        // dot travels along the route, then veers off toward C at the reroute cue
        const tr = clamp((t - tPin - 1.2) / 2.2);
        const q = (u) => [lerp(lerp(A[0], 0, u), lerp(0, B[0], u), u), lerp(lerp(A[1], 120, u), lerp(120, B[1], u), u)];
        let p = q(Math.min(tr, 0.55));
        const vf = H.easeInOutCubic(K.phase(t, tRe, tRe + 0.8));
        if (vf > 0) { const p0 = q(0.55); p = [lerp(p0[0], C[0], vf), lerp(p0[1], C[1], vf)]; ctx.strokeStyle = rgba(RED, 0.8); ctx.lineWidth = 4; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.setLineDash([]); }
        const alarm = t > tRe + 0.8;
        if (alarm) { const pu = 0.5 + 0.5 * Math.sin((t - tRe) * 10); ctx.strokeStyle = rgba(RED, 0.5 + 0.5 * pu); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(p[0], p[1], 26 + 8 * pu, 0, TAU); ctx.stroke(); }
        circ(p[0], p[1], 14, alarm ? RED : ACC);
        ctx.restore();
        if (alarm) pill(705, 990, K.popIn(t, tRe + 0.8, 0.4), P.reroute || 'REROUTED? ALERT', { red: true, size: 28 });
      }
      ctx.restore();
    }
  }

  // =====================================================================================================
  else if (mode === 'license') {
    const tNo = at(P.noCue, D * 0.15) - 0.2, tOld = at(P.olderCue, D * 0.45) - 0.3;
    const tNotice = at(P.noticeCue, D * 0.75) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 730 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: true });
    fitT();
    // counter
    rr(40, 930, 900, 40, 10, '#6b5a8a'); rr(60, 970, 860, 80, 6, '#4a3f66');
    const swap = H.easeInOutCubic(K.phase(t, tOld - 0.2, tOld + 0.5));
    // group 1: most powerful chip -> NO LICENSE
    if (swap < 1) {
      ctx.save(); ctx.translate(-700 * swap, 0);
      chip(290, 810, 0.95, 1);
      pill(290, 640, K.popIn(t, 0.15, 0.4), P.top || 'MOST POWERFUL CHIPS', { accent: true, size: 28 });
      doc(640, 930, 1.5, { lines: 6, title: true });
      ctx.font = H.font('display', 26); ctx.fillStyle = '#2a3150'; ctx.textAlign = 'center'; ctx.fillText('LICENSE', 640, 695);
      if (t > tNo) K.drawStamp(ctx, 640, 920, 0.95, { kind: 'cross', text: P.noStamp || 'NO LICENSE', land: (t - tNo) / 0.5 });
      if (t > tNo + 0.8) pill(640, 600, K.popIn(t, tNo + 0.9, 0.4), P.noWhere || 'RESTRICTED BUYERS', { red: true, size: 26 });
      ctx.restore();
    }
    // group 2: older chips -> license with notice + block power
    if (swap > 0) {
      ctx.save(); ctx.translate(700 * (1 - swap), 0);
      chip(240, 840, 0.62, 0.3);
      pill(240, 700, K.popIn(t, tOld + 0.3, 0.4), P.older || 'OLDER CHIPS', { dot: true, size: 26 });
      doc(420, 930, 1.2, { lines: 6, title: true, sign: K.phase(t, tOld + 0.6, tOld + 1.3) });
      ctx.font = H.font('display', 22); ctx.fillStyle = '#2a3150'; ctx.textAlign = 'center'; ctx.fillText('LICENSE', 420, 740);
      // small dome (the legislature) on the right
      const lit = K.phase(t, tNotice + 0.8, tNotice + 1.3);
      dome(760, 925, 0.5, lit);
      // envelope flies from the license to the dome; lawmakers get a say
      const fk = clamp((t - tNotice + 0.2) / 1.0);
      if (fk > 0 && fk < 1) {
        const e = H.easeInOutCubic(fk), x = lerp(450, 760, e), y = lerp(760, 700, e) - Math.sin(Math.PI * e) * 140;
        rr(x - 40, y - 26, 80, 52, 6, '#f4f1e6'); ctx.strokeStyle = '#c9c2a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 38, y - 24); ctx.lineTo(x, y + 4); ctx.lineTo(x + 38, y - 24); ctx.stroke(); circ(x, y + 4, 8, ACC);
      }
      rings(760, 760, tNotice + 0.8, ACC, 2, 1.4, 110);
      pill(560, 560, K.popIn(t, tNotice + 0.8, 0.45), P.say || 'LAWMAKERS GET A SAY', { accent: true, size: 32 });
      ctx.restore();
    }
  }

  // =====================================================================================================
  else if (mode === 'tools') {
    const tName = at(P.nameCue, D * 0.08) - 0.2, tMach = at(P.machineCue, D * 0.25) - 0.2;
    const tAlign = at(P.alignCue, D * 0.5) - 0.3, tStay = at(P.stayCue, D * 0.8) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 470, y: 740 }]);
    sky('#1a1640', '#2c2a5e', '#0f0f24');
    fitT();
    // road to the right with a destination sign
    ctx.fillStyle = '#272b52'; ctx.beginPath(); ctx.moveTo(470, 1012); ctx.lineTo(1100, 1012); ctx.lineTo(1100, 1060); ctx.lineTo(430, 1060); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; ctx.setLineDash([24, 20]); ctx.beginPath(); ctx.moveTo(500, 1036); ctx.lineTo(1100, 1036); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#8a90b8'; ctx.fillRect(856, 820, 10, 192);
    pill(861, 830, 1, P.dest || 'RESTRICTED', { dot: true, size: 26 });
    // chipmaking machine on a crate (left)
    const glowM = K.phase(t, tMach, tMach + 0.5);
    const MX = 290, MY = 1012;
    rr(MX - 170, MY - 60, 340, 60, 8, '#8a6a46'); ctx.strokeStyle = '#6a4f33'; ctx.lineWidth = 5; ctx.strokeRect(MX - 162, MY - 54, 324, 48);
    K.shadow(ctx, MX, MY - 58, 340);
    rr(MX - 160, MY - 330, 320, 270, 20, '#dfe4f1'); rr(MX - 160, MY - 330, 320, 40, 16, '#b9c1d6');
    rr(MX - 120, MY - 270, 150, 150, 14, '#1c2140');
    K.glow(ctx, MX - 45, MY - 195, 90, ACC, 0.25 + 0.4 * glowM);
    // wafer turning inside the window
    ctx.save(); ctx.translate(MX - 45, MY - 195); ctx.rotate(t * 0.6);
    circ(0, 0, 56, H.mixHex('#6d7bb5', ACC, 0.4 * glowM)); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 20, -52); ctx.lineTo(i * 20, 52); ctx.moveTo(-52, i * 20); ctx.lineTo(52, i * 20); ctx.stroke(); }
    ctx.restore();
    for (let i = 0; i < 3; i++) circ(MX + 80, MY - 250 + i * 40, 10, i === Math.floor(t * 2) % 3 ? ACC : '#5a6390');
    rr(MX + 55, MY - 140, 70, 60, 8, '#b9c1d6');
    if (t > tName) pill(487, 500, K.popIn(t, tName, 0.4), P.name || 'NEW RULE', { accent: true, size: 34 });
    if (t > tMach) pill(MX, MY - 360, K.popIn(t, tMach + 0.2, 0.4), P.machine || 'CHIPMAKING MACHINES', { dot: true, size: 26 });
    // two rulebooks slide together and lock
    const ak = K.phase(t, tAlign, tAlign + 0.9), m = H.easeInOutCubic(ak);
    if (ak > 0) {
      const y = 790, lx = lerp(-120, 545, m), rx = lerp(1200, 720, m);
      K.drawRulebook(ctx, lx, y, 0.85, { title: P.rulesA || 'HOME' });
      K.drawRulebook(ctx, rx, y, 0.85, { title: P.rulesB || 'PARTNERS' });
      if (ak >= 1) {
        const ck = K.popIn(t, tAlign + 0.9, 0.4);
        if (ck > 0) { ctx.save(); ctx.translate(632, 600); ctx.scale(settle(ck), settle(ck)); circ(0, 0, 34, ACC); ctx.strokeStyle = '#0d1022'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-3, 12); ctx.lineTo(16, -12); ctx.stroke(); ctx.restore(); }
        pill(632, 560, K.popIn(t, tAlign + 1.1, 0.4), P.aligned || 'SAME RULES', { dot: true, size: 26 });
      }
    }
    // barrier drops across the road
    if (t > tStay) {
      const bf = H.easeOutBack(clamp((t - tStay) / 0.5));
      ctx.fillStyle = '#d9deee'; ctx.fillRect(600, 900, 16, 112);
      ctx.save(); ctx.translate(608, 920); ctx.rotate(-Math.PI / 2 * (1 - bf));
      for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : RED; ctx.fillRect(i * 32, -12, 32, 24); }
      ctx.restore();
      pill(590, 885, K.popIn(t, tStay + 0.5, 0.4), P.stay || 'GEAR STAYS OUT', { red: true, size: 26 });
    }
  }

  // =====================================================================================================
  else if (mode === 'hearing') {
    const tWeeks = at(P.weeksCue, D * 0.15) - 0.3, tReach = at(P.reachCue, D * 0.35) - 0.5;
    const tDesp = at(P.despiteCue, D * 0.45) - 0.2, tGrill = at(P.grillCue, D * 0.75) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 745 }]);
    // wood-panelled room
    ctx.fillStyle = '#2c2238'; ctx.fillRect(-200, -200, 1480, 2320);
    for (let i = 0; i < 9; i++) { rr(-40 + i * 140, 380, 120, 560, 8, '#35293f'); }
    ctx.fillStyle = '#1d1726'; ctx.fillRect(-200, 1010, 1480, 1200);
    fitT();
    // wall screen: chips slipping past a BANNED line to the destination
    rr(250, 420, 480, 190, 18, '#0d1124'); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(160,180,255,0.35)'; roundRect(ctx, 250, 420, 480, 190, 18); ctx.stroke();
    ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#c9d0e6'; ctx.fillText(P.from || 'CHIPS', 330, 580);
    ctx.fillStyle = '#ffd2cc'; ctx.fillText(P.dest || 'RESTRICTED', 650, 580);
    ctx.fillStyle = RED; ctx.fillRect(486, 440, 8, 115); ctx.font = H.font('ui', 20); ctx.fillText(P.banned || 'BANNED', 490, 578);
    for (let i = 0; i < 4; i++) {
      const u = clamp((t - tReach - i * 0.35) / 1.6);
      const x = lerp(320, 650, H.easeInOutCubic(u)), y = 510 + Math.sin(u * Math.PI) * -30;
      if (t > tReach - 1 || i === 0) { rr(x - 22, y - 22, 44, 44, 8, '#4b5689'); rr(x - 12, y - 12, 24, 24, 4, ACC); }
    }
    if (t > tReach + 1.6) { ctx.font = H.font('display', 54); ctx.fillStyle = ACC; ctx.fillText('?', 700, 500 + Math.sin(t * 3) * 4); }
    // dais with four lawmakers (bodies hidden behind it)
    const angry = t > tGrill;
    const xs = [170, 370, 610, 810];
    for (let i = 0; i < 4; i++) lawmaker(xs[i], 900, 0.92, i + 1, { mood: angry ? 'angry' : 'neutral', talk: angry && (i === 1 || i === 2) ? 0.5 + 0.5 * Math.abs(Math.sin(t * 9 + i)) : 0, pose: angry && i === 2 ? 'point' : 'stand', flip: i >= 2, look: 0 });
    rr(40, 790, 900, 120, 12, '#6b4a33'); rr(40, 790, 900, 18, 8, '#8a6346');
    for (let i = 0; i < 4; i++) { rr(xs[i] - 50, 830, 100, 34, 6, '#3a2a20'); ctx.fillStyle = '#d9c39a'; ctx.fillRect(xs[i] - 40, 842, 80, 10); }
    // witness table, empty chair, text nameplate
    rr(330, 940, 320, 26, 8, '#6b4a33'); ctx.fillStyle = '#4e3626'; ctx.fillRect(345, 966, 18, 50); ctx.fillRect(617, 966, 18, 50);
    rr(465, 980, 50, 30, 6, '#3a2f4a'); rr(450, 900, 80, 90, 14, '#3a2f4a');
    ctx.strokeStyle = '#1b1b24'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(560, 940); ctx.lineTo(575, 890); ctx.stroke(); circ(577, 884, 9, '#1b1b24');
    const nk = K.popIn(t, tGrill + 0.2, 0.4);
    if (nk > 0) { ctx.save(); ctx.translate(410, 935); ctx.scale(settle(nk), settle(nk)); rr(-95, -34, 190, 34, 6, '#f2f4fa'); ctx.font = H.font('ui', 20); ctx.fillStyle = '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.seat || 'THE AGENCY', 0, -16); ctx.restore(); }
    // pills
    if (t > tWeeks && t < tGrill) pill(487, 720, K.popIn(t, tWeeks, 0.4), P.weeks || 'WEEKS OF HEARINGS', { dot: true, size: 28 });
    if (t > tDesp && t < tGrill) pill(490, 470, K.popIn(t, tDesp, 0.4), P.despite || 'DESPITE THE BANS', { red: true, size: 26 });
    if (angry) {
      K.drawSpeechBubble(ctx, 395, 690, 1, { text: '?!', size: 34, tail: 'left', pop: K.popIn(t, tGrill + 0.1, 0.35) });
      K.drawSpeechBubble(ctx, 585, 690, 1, { text: '?!', size: 34, tail: 'right', pop: K.popIn(t, tGrill + 0.35, 0.35) });
      pill(487, 1000, K.popIn(t, tGrill + 0.5, 0.4), P.grill || 'GRILLED OVER ENFORCEMENT', { accent: true, size: 28 });
    }
  }

  // =====================================================================================================
  else if (mode === 'desk') {
    const tSign = at(P.signCue, D * 0.4) - 0.3, tSaid = at(P.saidCue, D * 0.6) - 0.5, tLaw = at(P.lawCue, D * 0.85) - 0.5;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.08, x: 487, y: 800 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: true });
    fitT();
    // empty high-backed chair behind the desk
    rr(400, 620, 180, 240, 40, '#3b2f52'); rr(420, 640, 140, 200, 30, '#4a3d66');
    // big wooden desk (no seal)
    rr(110, 840, 760, 46, 10, '#8a6346'); rr(130, 886, 720, 130, 8, '#6b4a33');
    for (const x of [200, 640]) { rr(x, 905, 140, 90, 8, '#5a3e2a'); circ(x + 70, 950, 7, '#d9c39a'); }
    // the bill, lying on the desk (angled), with an unsigned line
    ctx.save(); ctx.translate(487, 846); ctx.scale(1, 0.98);
    rr(-150, -60, 300, 54, 8, '#f2f4fa'); rr(-130, -50, 120, 8, 4, ACC); rr(-130, -34, 200, 6, 3, '#d5dae8');
    ctx.fillStyle = '#9aa2bd'; ctx.fillRect(20, -20, 110, 3);
    ctx.restore();
    // title card of the bill floats above it
    const bk = K.popIn(t, 0.2, 0.45);
    if (bk > 0) {
      ctx.save(); ctx.translate(487, 560); ctx.scale(settle(bk), settle(bk));
      rr(-200, -70, 400, 140, 18, '#f2f4fa');
      ctx.font = H.font('display', 30); ctx.fillStyle = '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.bill || 'CHIP EXPORT BILL', 0, -28);
      ctx.fillStyle = '#9aa2bd'; ctx.fillRect(-120, 34, 240, 3);
      ctx.font = H.font('ui', 20); ctx.fillStyle = '#6a7090'; ctx.fillText('SIGNATURE', 0, 52);
      // hovering pen, never signs
      const px = 150 + Math.sin(t * 1.4) * 12, py = 30 + Math.sin(t * 2.1) * 6;
      ctx.save(); ctx.translate(px, py); ctx.rotate(0.6);
      rr(-8, -70, 16, 70, 6, '#2a2f45'); ctx.fillStyle = '#c9a54a'; ctx.fillRect(-8, -70, 16, 10);
      ctx.fillStyle = '#161927'; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(0, 16); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    if (t > tSign) {
      const k = K.popIn(t, tSign, 0.4);
      ctx.save(); ctx.translate(780, 520); ctx.scale(settle(k), settle(k)); ctx.font = H.font('display', 90); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, Math.sin(t * 3) * 6); ctx.restore();
      if (t < tSaid) pill(487, 730, k, P.sign || 'WILL IT BE SIGNED?', { dot: true, size: 28 });
    }
    if (t > tSaid && t < tLaw) pill(487, 730, K.popIn(t, tSaid, 0.4), P.said || 'NO WORD YET', { dot: true, size: 28 });
    if (t > tLaw) pill(487, 740, K.popIn(t, tLaw, 0.45), P.notLaw || 'NOT LAW YET', { red: true, size: 36 });
  }

  ctx.restore();
}
