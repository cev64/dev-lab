// Scene "bio-bets" (full frame, one beat per mode). An AI lab where small kit robots (the AI agents) pile up "idea
// cards" (a bulb + lines: a possible discovery) and human scientists (generic cartoons in lab coats) sort and test
// them. No logos, no real people; company / product names appear only as text pills.
// Fits: "AI generates many scientific hypotheses, people must test them" / "grants to test AI ideas" stories.
// First used 2026-12-19 (an AI lab's catalog of biology conjectures + grants to test them). Defaults are neutral
// placeholders ("Thousands", "X months", "$X million", "Research labs", no quote): pass the story's published figures
// and verbatim quotes.
// modes (params.mode, default cold):
//   cold      cold open: a huge card pile already at frame 0, robots toss more onto it, a robot shoves a wobbling
//             tall stack at a shocked scientist (~1.0 s); count pill (count, countLabel).
//   comb      data hall: wall screens scroll genome letters + protein blobs; rows of robots with magnifiers pop in
//             (agentsCue), calendar pages flip (monthsCue, months), data pill (dataCue, data), robots raise flags on
//             highlighted stretches (flagCue), big accent term label (termCue, term, termSub); agents pill (agents).
//   sift      pile -> sieve -> scientists pick (humanCue, humans); neat stack on a shelf (keptCue, kept), shelf becomes an open catalog
//             board (postCue, catalog), then a big grant amount drops with coins (betCue, amount, amountLabel) and
//             three small labs light up with coin arcs (labsCue, labs).
//   examples  two panels: a genetic-code strip (codeHead) with a bracket that grows from `chunkFrom` to `chunkTo`
//             letters (codeCue, eightCue; labels fromLabel / toLabel); a cartoon shark with scent waves (sharkCue,
//             sharkText); then a test-tube rack where `lit` tubes glow (evidenceCue, fourCue; evidence, evidenceSub).
//   grants    scientist at a bench; envelope -> cash pill (cashCue), credits pill (creditsCue), who pill (whoCue);
//             thought bubbles (hopes [2], hope1Cue, hope2Cue) and a tag pill (tagCue, hopeTag).
//   caveat    conveyor of cards through a LAB TEST box: some come out ticked, some crossed; quote panel (quote, by,
//             quoteCue; the panel only appears when `quote` is given), "known" pill (knownCue, known), a stamp on the
//             box (ruleCue, rule), box label (box).
// Cues are narration words ("word#n" = the (n+1)th time) or seconds; without them modes use fractions of D.
const TAU = Math.PI * 2, RED = '#ff5a6e', GREEN = '#46d39a', COAT = '#e9edf5';

function card(ctx, H, x, y, s, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; H.roundRect(ctx, -33, -42, 72, 92, 10); ctx.fill();
  H.roundRect(ctx, -36, -46, 72, 92, 10); ctx.fillStyle = o.tint || '#f3f5fb'; ctx.fill();
  ctx.strokeStyle = 'rgba(20,24,50,0.25)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -20, 13, 0, TAU); ctx.fillStyle = o.hot ? o.acc : '#ffd35e'; ctx.fill();
  ctx.fillStyle = '#8d93a8'; ctx.fillRect(-5, -8, 10, 6);
  ctx.fillStyle = '#c3c8d8'; [[48, 6], [40, 18], [30, 30]].forEach(([w, yy]) => { H.roundRect(ctx, -w / 2, yy, w, 6, 3); ctx.fill(); });
  if (o.mark) {
    ctx.beginPath(); ctx.arc(26, -38, 17, 0, TAU); ctx.fillStyle = o.mark === 'check' ? GREEN : o.mark === 'cross' ? RED : o.acc; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
    if (o.mark === 'check') { ctx.moveTo(18, -38); ctx.lineTo(24, -31); ctx.lineTo(35, -45); }
    else if (o.mark === 'cross') { ctx.moveTo(19, -45); ctx.lineTo(33, -31); ctx.moveTo(33, -45); ctx.lineTo(19, -31); }
    else { ctx.moveTo(26, -46); ctx.lineTo(26, -36); ctx.moveTo(26, -30); ctx.lineTo(26, -29); }
    ctx.stroke();
  }
  ctx.restore();
}

function pile(ctx, H, cx, base, w, h, n, acc, grow = 1) {
  for (let i = 0; i < n; i++) {
    const u = H.hash(i, 1), v = H.hash(i, 2);
    const vis = H.clamp((grow * n - i) / 3);
    if (vis <= 0) continue;
    const dx = (u - 0.5) * w * (1 - v * 0.75);
    const y = base - v * h * (1 - Math.abs(u - 0.5) * 1.1) - 20;
    card(ctx, H, cx + dx, y, 0.72 * vis, (H.hash(i, 3) - 0.5) * 1.2, { hot: H.hash(i, 4) > 0.8, acc });
  }
}

function lab(ctx, H, K, t, o = {}) {
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: o.plant !== false, floorY: o.floorY || 930, wall: o.wall || '#20264a' });
  for (let i = 0; i < 3; i++) { const x = 200 + i * 300; H.roundRect(ctx, x - 80, 404, 160, 10, 5); ctx.fillStyle = '#dfe4f1'; ctx.fill(); K.glow(ctx, x, 430, 150, '#ffffff', 0.06); }
}

function flask(ctx, H, x, y, s, col, t, glowA = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-10, -70); ctx.lineTo(-10, -42); ctx.lineTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(10, -42); ctx.lineTo(10, -70); ctx.closePath();
  ctx.fillStyle = 'rgba(220,235,255,0.25)'; ctx.fill(); ctx.strokeStyle = 'rgba(230,240,255,0.7)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-22, -20); ctx.lineTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(22, -20); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  for (let b = 0; b < 3; b++) { const ph = (t * 0.8 + b * 0.33) % 1; ctx.beginPath(); ctx.arc(-6 + b * 6, -14 - ph * 50, 3 + b, 0, TAU); ctx.fillStyle = H.rgba('#ffffff', 0.5 * (1 - ph)); ctx.fill(); }
  ctx.restore();
}

function scientist(K, ctx, x, y, s, t, o = {}) {
  K.drawPerson(ctx, x, y, s, Object.assign({ t, shirt: COAT, pants: '#3a4166' }, o));
}

function bubbleLabel(K, ctx, x, y, k, text, o = {}) { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.05, k), Object.assign({ text, size: 30 }, o)); }

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, d) => { const v = word(w); return v != null ? v : d; };
  const mode = P.mode || 'cold';
  ctx.save();

  if (mode === 'cold') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 520, y: 760 }, { t: D, zoom: 1.0 }]);
    lab(ctx, H, K, t, { plant: false });
    // the pile (already huge), growing a bit
    pile(ctx, H, 470, 1030, 400, 340, 70, ACC, 0.8 + 0.2 * clamp(t / 2));
    // robots tossing cards from the left
    [[120, 1030, 0.75, 1], [235, 1035, 0.72, 4]].forEach(([x, y, s, seed], i) => {
      K.drawRobot(ctx, x, y, s, { t, state: 'working', seed });
      for (let c = 0; c < 3; c++) {
        const u = ((t * 1.3 + c / 3 + i * 0.17) % 1);
        const px = lerp(x + 40, 420 + c * 40, u), py = y - 170 - Math.sin(u * Math.PI) * 220 + u * 40;
        card(ctx, H, px, py, 0.6, u * 6 + c, { acc: ACC });
      }
    });
    // robot shoving a tall wobbling stack at a scientist
    const push = H.easeOutCubic(clamp(t / 1.0));
    const sx = lerp(600, 745, push), wob = Math.sin(t * 7) * 0.03 * (1 - clamp((t - 2.5) / 1));
    K.drawRobot(ctx, sx - 95, 1040, 0.9, { t, state: 'happy', seed: 9 });
    ctx.save(); ctx.translate(sx, 1040); ctx.rotate(wob);
    for (let i = 0; i < 9; i++) card(ctx, H, (H.hash(i, 7) - 0.5) * 10, -50 - i * 30, 0.8, Math.PI / 2 + (H.hash(i, 8) - 0.5) * 0.2, { acc: ACC, hot: i === 8 });
    ctx.restore();
    scientist(K, ctx, 860, 1040, 0.95, t, { pose: t > 0.9 ? 'shrug' : 'stand', mood: 'shocked', skin: 2, hair: 1, hairStyle: 'bun', seed: 5, look: -0.6, flip: true });
    const cp = K.popIn(t, 0.0, 0.4);
    bubbleLabel(K, ctx, 487, 600, cp, (P.count || 'Thousands').toUpperCase(), { accent: true, size: 40 });
    const lp = K.popIn(t, 0.45, 0.4);
    bubbleLabel(K, ctx, 487, 672, lp, P.countLabel || 'possible discoveries', { size: 28, dot: true });
  }

  else if (mode === 'comb') {
    const tA = at(P.agentsCue, D * 0.25) - 0.2, tM = at(P.monthsCue, D * 0.35) - 0.2, tD = at(P.dataCue, D * 0.5) - 0.2;
    const tF = at(P.flagCue, D * 0.68) - 0.2, tT = at(P.termCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.06, x: 487, y: 700 }]);
    lab(ctx, H, K, t, { wall: '#1b2142', floorY: 900 });
    // big wall screens
    const lit = clamp((t - tD) / 0.6) * 0.7 + 0.3;
    const SCR = [[120, 470, 380, 230], [520, 470, 380, 230]];
    SCR.forEach(([x, y, w, h], si) => {
      roundRect(ctx, x - 10, y - 10, w + 20, h + 20, 16); ctx.fillStyle = '#0d1024'; ctx.fill();
      roundRect(ctx, x, y, w, h, 10); ctx.fillStyle = rgba('#18305a', 0.6 + 0.4 * lit); ctx.fill();
      ctx.save(); roundRect(ctx, x, y, w, h, 10); ctx.clip();
      if (si === 0) {
        ctx.font = H.font('condensed', 30); ctx.textBaseline = 'middle';
        const L = 'ACGT';
        for (let r = 0; r < 6; r++) {
          const off = ((t * 60 * (r % 2 ? 1 : -1)) % 30 + 30) % 30;
          for (let c = -1; c < 14; c++) {
            const k = ((r * 7 + c * 3 + Math.floor((t * 2 * (r % 2 ? 1 : -1)) )) % 4 + 4) % 4;
            const hi = t > tF && r === 2 && c >= 4 && c <= 9;
            ctx.fillStyle = hi ? ACC : rgba('#9fd0ff', 0.35 + 0.55 * lit);
            ctx.fillText(L[k], x + 14 + c * 28 + off * (r % 2 ? 1 : -1), y + 26 + r * 38);
          }
        }
        if (t > tF) { ctx.strokeStyle = ACC; ctx.lineWidth = 4; roundRect(ctx, x + 120, y + 26 + 2 * 38 - 22, 180, 44, 10); ctx.stroke(); }
      } else {
        for (let b = 0; b < 5; b++) {
          const bx = x + 50 + ((b * 90 + t * 30) % (w + 60)) - 30, by = y + 70 + (b % 2) * 100;
          const hi = t > tF && b === 2;
          ctx.save(); ctx.translate(bx, by); ctx.rotate(t * 0.4 + b);
          ctx.beginPath(); for (let a = 0; a <= 12; a++) { const ang = a / 12 * TAU, rr = 34 + 10 * Math.sin(ang * 3 + b); ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
          ctx.closePath(); ctx.fillStyle = hi ? ACC : rgba(['#ff9fb6', '#9fe0c8', '#c9b3ff'][b % 3], 0.35 + 0.55 * lit); ctx.fill(); ctx.restore();
        }
      }
      ctx.restore();
    });
    // rows of robots with magnifiers
    const rows = [[900, 0.5, 7], [1040, 0.68, 6]];
    rows.forEach(([fy, s, n], ri) => {
      for (let i = 0; i < n; i++) {
        const x = 150 + i * (690 / (n - 1)) + (ri ? 0 : 30);
        const k = K.popIn(t, tA + i * 0.06 + ri * 0.2, 0.35);
        if (k <= 0) continue;
        K.drawRobot(ctx, x, fy, s * Math.min(1, k), { t, state: 'working', seed: i * 3 + ri });
        // magnifier
        ctx.save(); ctx.translate(x + 40 * s, fy - 150 * s); ctx.rotate(-0.5 + Math.sin(t * 2 + i) * 0.2);
        ctx.strokeStyle = '#cfd6ea'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.arc(0, -30 * s, 22 * s, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -8 * s); ctx.lineTo(0, 22 * s); ctx.stroke(); ctx.restore();
        // flags
        if (t > tF + i * 0.08 && (i + ri) % 2 === 0) {
          const fk = K.popIn(t, tF + i * 0.08, 0.3);
          ctx.save(); ctx.translate(x - 30 * s, fy - 230 * s); ctx.scale(fk, fk);
          ctx.strokeStyle = '#dfe4f1'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -60); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(36, -50 + Math.sin(t * 6 + i) * 3); ctx.lineTo(0, -38); ctx.closePath(); ctx.fillStyle = ACC; ctx.fill();
          ctx.restore();
        }
      }
    });
    // pills
    const termK = K.popIn(t, tT, 0.45);
    const fade = (t0) => 1 - clamp((t - tT + 0.1) / 0.3) * (t0 < tT ? 1 : 0);
    const ak = K.popIn(t, tA + 0.2, 0.4) * fade(tA);
    bubbleLabel(K, ctx, 290, 770, ak, P.agents || 'Many AI agents', { dot: true, size: 28 });
    const mk = K.popIn(t, tM, 0.4) * fade(tM);
    if (mk > 0) {
      // calendar flipping
      const cx = 720, cy = 700; ctx.save(); ctx.translate(cx, cy - 60); ctx.scale(Math.min(1.05, mk), Math.min(1.05, mk));
      roundRect(ctx, -60, -50, 120, 110, 12); ctx.fillStyle = '#f3f5fb'; ctx.fill();
      roundRect(ctx, -60, -50, 120, 32, 12); ctx.fillStyle = RED; ctx.fill(); ctx.fillRect(-60, -30, 120, 12);
      const flips = Math.floor(clamp((t - tM) / 1.6) * 8);
      ctx.font = H.font('display', 44); ctx.fillStyle = '#20264a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(1 + (flips * 7) % 30), 0, 20);
      ctx.restore();
    }
    bubbleLabel(K, ctx, 720, 770, mk, P.months || 'X months', { size: 26 });
    const dk = K.popIn(t, tD, 0.4) * fade(tD);
    if (dk > 0) bubbleLabel(K, ctx, 487, 860, dk, P.data || 'Public data', { size: 28, dot: true });
    if (termK > 0) {
      bubbleLabel(K, ctx, 487, 620, termK, P.term || 'HYPOTHESES', { accent: true, size: 46 });
      bubbleLabel(K, ctx, 487, 690, K.popIn(t, tT + 0.4, 0.4), P.termSub || 'possible finds, not yet tested', { size: 26 });
    }
  }

  else if (mode === 'sift') {
    const tH = at(P.humanCue, D * 0.05) - 0.1, tK = at(P.keptCue, D * 0.2) - 0.2, tP = at(P.postCue, D * 0.3) - 0.2;
    const tB = at(P.betCue, D * 0.6) - 0.3, tL = at(P.labsCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
    lab(ctx, H, K, t, { plant: false });
    const out = clamp((t - tB + 0.2) / 0.5); // part 1 dims away for the money
    ctx.save(); ctx.globalAlpha = 1 - 0.75 * out;
    // pile (left) -> sieve (middle) -> shelf (right)
    pile(ctx, H, 230, 1030, 300, 300, 40, ACC, 1);
    // sieve
    const SX = 487, SY = 700;
    ctx.save(); ctx.translate(SX, SY);
    ctx.beginPath(); ctx.moveTo(-110, -60); ctx.lineTo(110, -60); ctx.lineTo(30, 60); ctx.lineTo(-30, 60); ctx.closePath();
    ctx.fillStyle = '#5d6b86'; ctx.fill(); ctx.strokeStyle = '#8d9ab4'; ctx.lineWidth = 4; ctx.stroke();
    for (let g = -90; g <= 90; g += 22) { ctx.beginPath(); ctx.moveTo(g, -56); ctx.lineTo(g * 0.3, 56); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.restore();
    // cards flowing pile -> sieve, few out
    for (let c = 0; c < 6; c++) {
      const u = ((t * 0.9 + c / 6) % 1);
      const px = lerp(260, SX, u), py = 760 - Math.sin(u * Math.PI) * 180 - u * 70;
      card(ctx, H, px, py, 0.55, u * 5 + c, { acc: ACC });
    }
    const outU = ((t * 0.6) % 1);
    if (t > tK - 0.5) card(ctx, H, lerp(SX, 720, outU), lerp(SY + 90, 800, outU), 0.55, 0.2, { acc: ACC, hot: true });
    // scientists checking at the sieve
    scientist(K, ctx, 400, 1040, 0.85, t, { pose: 'point', mood: 'neutral', skin: 0, hair: 2, hairStyle: 'short', seed: 2, look: 0.4 });
    scientist(K, ctx, 590, 1040, 0.85, t, { pose: 'stand', mood: 'happy', skin: 3, hair: 0, hairStyle: 'curly', seed: 8, look: -0.3, flip: true });
    const hk = K.popIn(t, tH, 0.4) * (1 - clamp((t - tK) / 0.3));
    bubbleLabel(K, ctx, 487, 600, hk, P.humans || 'Human scientists', { dot: true, size: 28 });
    // shelf / open catalog board
    const post = clamp((t - tP) / 0.5);
    const BX = 790, BY = 980;
    roundRect(ctx, BX - 120, BY - 300 - 40 * post, 240, 300 + 40 * post, 14); ctx.fillStyle = H.mixHex('#4a5578', '#3d6a5a', post); ctx.fill();
    ctx.strokeStyle = post > 0.5 ? ACC : '#7b89a6'; ctx.lineWidth = 4; ctx.stroke();
    const kept = clamp((t - tK) / 1.2);
    for (let i = 0; i < 9; i++) {
      if (kept * 9 < i) continue;
      const gx = BX - 70 + (i % 3) * 70, gy = BY - 230 - 40 * post + Math.floor(i / 3) * 90;
      card(ctx, H, gx, gy + 40, 0.62, (H.hash(i, 11) - 0.5) * 0.15, { acc: ACC, hot: i === 4 });
    }
    const kk = K.popIn(t, tK, 0.4) * (1 - clamp((t - tP) / 0.3));
    bubbleLabel(K, ctx, BX, BY - 330, kk, P.kept || 'The best few', { accent: true, size: 28 });
    const pk = K.popIn(t, tP, 0.4);
    bubbleLabel(K, ctx, BX, BY - 360, pk, P.catalog || 'Open catalog', { accent: true, size: 28 });
    bubbleLabel(K, ctx, 487, 600, pk * (1 - out), P.kept || 'The best few', { size: 28, dot: true });
    ctx.restore();
    // the big bet
    if (t > tB - 0.3) {
      const bk = K.popIn(t, tB, 0.5);
      for (let c = 0; c < 14; c++) {
        const u = ((t - tB) * 0.9 + H.hash(c, 21)) % 1;
        if (t - tB < H.hash(c, 21) * 0.3) continue;
        K.drawCoin(ctx, 150 + H.hash(c, 22) * 680, 420 + u * 600, 0.7, { spin: t * 6 + c, shadow: false });
      }
      ctx.save(); ctx.translate(487, 640); const sc = Math.min(1.06, bk); ctx.scale(sc, sc);
      roundRect(ctx, -330, -110, 660, 220, 30); ctx.fillStyle = 'rgba(10,12,22,0.92)'; ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = H.font('ui', 28); ctx.fillStyle = '#c9d0ea'; ctx.fillText((P.amountLabel || 'in grants').toUpperCase(), 0, -62);
      H.fitText(ctx, P.amount || '$X million', 'display', 96, 50, 600); ctx.fillStyle = ACC; ctx.fillText(P.amount || '$X million', 0, 22);
      ctx.restore();
      // three small labs light up, coins arc to them
      [200, 487, 774].forEach((x, i) => {
        const lk = K.popIn(t, tL + i * 0.15, 0.4);
        if (lk <= 0) return;
        ctx.save(); ctx.translate(x, 1030); ctx.scale(Math.min(1.05, lk), Math.min(1.05, lk));
        K.shadow(ctx, 0, 0, 200);
        roundRect(ctx, -90, -160, 180, 160, 10); ctx.fillStyle = '#5b6aa8'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(-104, -156); ctx.lineTo(0, -214); ctx.lineTo(104, -156); ctx.closePath(); ctx.fillStyle = '#46528a'; ctx.fill();
        roundRect(ctx, -60, -120, 50, 40, 6); ctx.fillStyle = 'rgba(255,231,168,0.9)'; ctx.fill();
        roundRect(ctx, 10, -120, 50, 40, 6); ctx.fill();
        ctx.restore();
        flask(ctx, H, x, 960, 0.9, ACC, t);
        K.glow(ctx, x, 900, 130, ACC, 0.18 * clamp((t - tL - i * 0.15) / 0.5));
      });
      bubbleLabel(K, ctx, 487, 815, K.popIn(t, tL + 0.3, 0.4), P.labs || 'For real labs to test', { size: 28, dot: true });
    }
  }

  else if (mode === 'examples') {
    const tC = at(P.codeCue, D * 0.12) - 0.3, t8 = at(P.eightCue, D * 0.2) - 0.1, tS = at(P.sharkCue, D * 0.4) - 0.4;
    const tE = at(P.evidenceCue, D * 0.75) - 1.2, t4 = at(P.fourCue, D * 0.9) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 700 }]);
    lab(ctx, H, K, t, {});
    const pOut = clamp((t - tE) / 0.4);
    // panel A: genetic code strip
    const ak = K.popIn(t, tC, 0.45) * (1 - pOut);
    if (ak > 0) {
      ctx.save(); ctx.translate(487, 610); const s = Math.min(1.04, ak); ctx.scale(s, s);
      roundRect(ctx, -360, -110, 720, 220, 24); ctx.fillStyle = 'rgba(10,12,22,0.88)'; ctx.fill();
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#c9d0ea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.codeHead || 'GENETIC CODE, READ IN CHUNKS', 0, -76);
      const seq = 'ATGGCATTCGAAGTCCTA';
      ctx.font = H.font('condensed', 46);
      ctx.fillStyle = '#e6ebf8'; for (let i = 0; i < seq.length; i++) ctx.fillText(seq[i], -323 + i * 38, 6);
      const g = H.easeInOutCubic(clamp((t - t8) / 0.8));
      const cA = clamp(Math.round(P.chunkFrom || 3), 1, 18), cB = clamp(Math.round(P.chunkTo || 8), 1, 18);
      const n = lerp(cA, cB, g), bx = -342, bw = n * 38;
      ctx.strokeStyle = g > 0.5 ? ACC : '#9fd0ff'; ctx.lineWidth = 5; roundRect(ctx, bx, -28, bw, 66, 12); ctx.stroke();
      ctx.font = H.font('display', 34); ctx.fillStyle = g > 0.5 ? ACC : '#9fd0ff';
      ctx.fillText(g > 0.5 ? (P.toLabel || cB + ' at a time?') : (P.fromLabel || cA + ' at a time'), bx + bw / 2, 76);
      ctx.restore();
    }
    // panel B: shark + scent
    const sk = K.popIn(t, tS, 0.45) * (1 - pOut);
    if (sk > 0) {
      ctx.save(); ctx.translate(487, 870); const s = Math.min(1.04, sk); ctx.scale(s, s);
      roundRect(ctx, -360, -130, 720, 250, 24); ctx.fillStyle = '#163a5e'; ctx.fill();
      ctx.save(); roundRect(ctx, -360, -130, 720, 250, 24); ctx.clip();
      for (let w = 0; w < 4; w++) { ctx.beginPath(); for (let x = -360; x <= 360; x += 20) ctx.lineTo(x, -100 + w * 60 + Math.sin(x / 50 + t * 2 + w) * 6); ctx.strokeStyle = 'rgba(160,210,255,0.12)'; ctx.lineWidth = 3; ctx.stroke(); }
      // scent drop on the right + waves
      ctx.beginPath(); ctx.arc(270, -10, 16, 0, TAU); ctx.fillStyle = '#ff9fb6'; ctx.fill();
      for (let r = 0; r < 3; r++) { const ph = (t * 0.7 + r / 3) % 1; ctx.beginPath(); ctx.arc(270, -10, 20 + ph * 200, Math.PI * 0.75, Math.PI * 1.25); ctx.strokeStyle = rgba('#ff9fb6', 0.7 * (1 - ph)); ctx.lineWidth = 5; ctx.stroke(); }
      // shark (cartoon): body, fin, tail; nose glows
      const sx = -60 + Math.sin(t * 1.2) * 14, sy = 0 + Math.sin(t * 2) * 6;
      ctx.translate(sx, sy);
      ctx.beginPath(); ctx.moveTo(150, 0); ctx.quadraticCurveTo(90, -60, -80, -38); ctx.lineTo(-150, -70); ctx.lineTo(-130, 0); ctx.lineTo(-150, 66); ctx.lineTo(-80, 34); ctx.quadraticCurveTo(90, 50, 150, 0); ctx.closePath();
      ctx.fillStyle = '#7f93ad'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(150, 0); ctx.quadraticCurveTo(90, 44, -80, 32); ctx.lineTo(-60, 14); ctx.quadraticCurveTo(80, 20, 150, 0); ctx.fillStyle = '#dfe6ef'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(10, -46); ctx.lineTo(-40, -110); ctx.lineTo(-50, -42); ctx.closePath(); ctx.fillStyle = '#6c7f99'; ctx.fill();
      ctx.beginPath(); ctx.arc(90, -14, 7, 0, TAU); ctx.fillStyle = '#1a1e3a'; ctx.fill();
      ctx.beginPath(); ctx.arc(92, -16, 2.5, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
      K.glow(ctx, 150, -4, 60, ACC, 0.5 + 0.2 * Math.sin(t * 5));
      ctx.restore();
      ctx.restore();
      bubbleLabel(K, ctx, 487, 1010, Math.min(1, sk), P.sharkText || 'A new sense?', { accent: true, size: 30 });
    }
    // test-tube rack: four glow
    const ek = K.popIn(t, tE + 0.2, 0.5);
    if (t < tS) scientist(K, ctx, 487, 1040, 1.0, t, { pose: 'point', mood: 'shocked', skin: 1, hair: 3, hairStyle: 'long', seed: 4, look: 0.2 });
    if (ek > 0) {
      scientist(K, ctx, 200, 1040, 1.0, t, { pose: t > t4 + 0.3 ? 'cheer' : 'point', mood: 'happy', skin: 1, hair: 3, hairStyle: 'long', seed: 4, look: 0.5 });
      ctx.save(); ctx.translate(560, 900); const s = Math.min(1.04, ek); ctx.scale(s, s);
      roundRect(ctx, -290, 40, 580, 40, 10); ctx.fillStyle = '#6b4a36'; ctx.fill();
      roundRect(ctx, -290, -40, 580, 24, 8); ctx.fill();
      const nLit = clamp(Math.round(P.lit == null ? 4 : P.lit), 0, 11);
      const lit = Array.from({ length: nLit }, (_, i) => Math.round((i + 0.5) * 11 / nLit - 0.5));
      for (let i = 0; i < 11; i++) {
        const x = -250 + i * 50, on = lit.includes(i) ? clamp((t - t4 - lit.indexOf(i) * 0.12) / 0.3) : 0;
        roundRect(ctx, x - 14, -110, 28, 160, 14); ctx.fillStyle = 'rgba(220,235,255,0.22)'; ctx.fill(); ctx.strokeStyle = 'rgba(230,240,255,0.6)'; ctx.lineWidth = 2; ctx.stroke();
        roundRect(ctx, x - 12, -10, 24, 58, 12); ctx.fillStyle = on > 0 ? H.mixHex('#7d86a8', ACC, on) : '#7d86a8'; ctx.fill();
        if (on > 0) K.glow(ctx, x, 10, 60, ACC, 0.45 * on);
      }
      ctx.restore();
      bubbleLabel(K, ctx, 560, 630, K.popIn(t, t4, 0.45), P.evidence || 'Early evidence', { accent: true, size: 40 });
      bubbleLabel(K, ctx, 560, 700, K.popIn(t, t4 + 0.3, 0.4), P.evidenceSub || 'In the lab', { size: 26, dot: true });
    }
  }

  else if (mode === 'grants') {
    const tC = at(P.cashCue, D * 0.15) - 0.8, tCr = at(P.creditsCue, D * 0.3) - 0.4, tW = at(P.whoCue, D * 0.42) - 0.2;
    const tH1 = at(P.hope1Cue, D * 0.65) - 0.3, tH2 = at(P.hope2Cue, D * 0.78) - 0.3, tTag = at(P.tagCue, D * 0.92) - 0.6;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 487, y: 700 }]);
    lab(ctx, H, K, t, {});
    // bench with flasks
    roundRect(ctx, 80, 900, 420, 30, 8); ctx.fillStyle = '#7b89a6'; ctx.fill(); ctx.fillStyle = '#4c5870'; ctx.fillRect(100, 930, 24, 110); ctx.fillRect(456, 930, 24, 110);
    flask(ctx, H, 150, 900, 0.9, '#9fe0c8', t); flask(ctx, H, 440, 900, 0.8, '#c9b3ff', t + 0.5);
    const hoping = t > tH1;
    scientist(K, ctx, 300, 1040, 1.15, t, { pose: hoping ? 'stand' : (t > tC + 0.6 ? 'cheer' : 'stand'), mood: hoping ? 'neutral' : 'happy', skin: 4, hair: 1, hairStyle: 'short', seed: 6, look: 0.5, talk: 0 });
    const part1 = 1 - clamp((t - tH1 + 0.2) / 0.4);
    // envelope flies in, bills come out
    if (t > tC - 0.6 && part1 > 0) {
      const u = H.easeOutCubic(clamp((t - tC + 0.6) / 0.6));
      ctx.save(); ctx.globalAlpha = part1;
      const ex = lerp(980, 700, u), ey = lerp(420, 800, u);
      ctx.save(); ctx.translate(ex, ey); ctx.rotate((1 - u) * 0.6);
      roundRect(ctx, -90, -55, 180, 110, 10); ctx.fillStyle = '#f3e8cf'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-90, -55); ctx.lineTo(0, 10); ctx.lineTo(90, -55); ctx.strokeStyle = '#c9b88f'; ctx.lineWidth = 4; ctx.stroke();
      ctx.restore();
      if (u >= 1) K.drawBills(ctx, 700, 760, 1.0, { count: 1 + Math.floor(clamp((t - tC) / 0.8) * 5) });
      bubbleLabel(K, ctx, 680, 630, K.popIn(t, tC, 0.4), P.cash || '$X cash', { accent: true, size: 36 });
      bubbleLabel(K, ctx, 680, 700, K.popIn(t, tCr, 0.4), P.credits || '+ credits', { size: 28 });
      bubbleLabel(K, ctx, 487, 560, K.popIn(t, tW, 0.4), P.who || 'Research labs', { size: 28, dot: true });
      ctx.restore();
    }
    // hope thought bubbles
    const hopes = P.hopes || ['Hope 1?', 'Hope 2?'];
    [[tH1, 640, 690, 0], [tH2, 640, 860, 1]].forEach(([th, x, y, i]) => {
      const k = K.popIn(t, th, 0.5); if (k <= 0) return;
      // dots from the head to the bubble
      for (let d = 0; d < 3; d++) { const dk = clamp((t - th - d * 0.08) / 0.2); ctx.beginPath(); ctx.arc(lerp(380, x - 230, (d + 1) / 4), lerp(720, y + 20, (d + 1) / 4), (6 + d * 4) * dk, 0, TAU); ctx.fillStyle = '#e6ebf8'; ctx.fill(); }
      ctx.save(); ctx.translate(x, y); const s = Math.min(1.05, k); ctx.scale(s, s);
      ctx.beginPath(); ctx.ellipse(0, 0, 230, 70, 0, 0, TAU); ctx.fillStyle = '#f3f5fb'; ctx.fill();
      // icon
      if (i === 0) { ctx.strokeStyle = ACC === '#c4ff3a' ? '#5a8a10' : '#b38a00'; ctx.lineWidth = 5; ctx.beginPath(); for (let a = 0; a <= 20; a++) ctx.lineTo(-190 + a * 3, Math.sin(a / 3 + t * 2) * 18); ctx.stroke(); ctx.beginPath(); for (let a = 0; a <= 20; a++) ctx.lineTo(-190 + a * 3, -Math.sin(a / 3 + t * 2) * 18); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(-160, 0, 22, 0, TAU); ctx.fillStyle = '#ff9fb6'; ctx.fill(); ctx.strokeStyle = '#d0607c'; ctx.lineWidth = 3; ctx.stroke(); }
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#20264a';
      H.fitText(ctx, hopes[i], 'ui', 32, 20, 320); ctx.fillText(hopes[i], 30, 2);
      ctx.restore();
    });
    const tk = K.popIn(t, tTag, 0.45);
    bubbleLabel(K, ctx, 487, 590, tk, P.hopeTag || 'A hope, not a promise', { accent: true, size: 32 });
  }

  else if (mode === 'caveat') {
    const tQ = at(P.quoteCue, D * 0.2) - 0.3, tKn = at(P.knownCue, D * 0.6) - 0.5, tR = at(P.ruleCue, D * 0.8) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
    lab(ctx, H, K, t, { plant: false });
    // conveyor
    const BY = 930;
    roundRect(ctx, 70, BY, 840, 34, 17); ctx.fillStyle = '#39406a'; ctx.fill();
    for (let r = 0; r < 16; r++) { const x = 90 + ((r * 54 + t * 90) % 820); ctx.beginPath(); ctx.arc(x, BY + 17, 8, 0, TAU); ctx.fillStyle = '#5d6b86'; ctx.fill(); }
    ctx.fillStyle = '#2b3157'; ctx.fillRect(110, BY + 34, 20, 70); ctx.fillRect(850, BY + 34, 20, 70);
    // cards moving; marked after the box
    const BXc = 487;
    for (let c = 0; c < 7; c++) {
      const x = 40 + ((c * 140 + t * 90) % 980);
      const past = x > BXc + 110;
      const mk = past ? ((Math.floor((c * 140 + t * 90) / 980) + c) % 3 === 0 ? 'cross' : 'check') : null;
      card(ctx, H, x, BY - 50, 0.8, 0, { acc: ACC, mark: mk || (x < BXc - 110 ? 'q' : null), tint: mk === 'cross' ? '#f1d4da' : undefined });
    }
    // LAB TEST box
    roundRect(ctx, BXc - 120, BY - 165, 240, 165, 18); ctx.fillStyle = '#4a5578'; ctx.fill(); ctx.strokeStyle = '#8d9ab4'; ctx.lineWidth = 4; ctx.stroke();
    roundRect(ctx, BXc - 90, BY - 148, 180, 50, 10); ctx.fillStyle = '#0d1024'; ctx.fill();
    ctx.font = H.font('ui', 26); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.box || 'LAB TEST', BXc, BY - 123);
    for (let l = 0; l < 3; l++) { ctx.beginPath(); ctx.arc(BXc - 40 + l * 40, BY - 60, 10, 0, TAU); ctx.fillStyle = (Math.floor(t * 3) + l) % 3 === 0 ? ACC : '#2b3157'; ctx.fill(); }
    flask(ctx, H, BXc + 150, BY - 60, 0.8, '#9fe0c8', t);
    scientist(K, ctx, 820, BY - 60 + 100, 0.8, t, { pose: 'stand', mood: 'worried', skin: 2, hair: 4, hairStyle: 'curly', seed: 13, look: -0.6, flip: true });
    // quote panel
    const qk = K.popIn(t, tQ, 0.45);
    if (qk > 0 && P.quote) {
      ctx.save(); ctx.translate(487, 620); const s = Math.min(1.04, qk); ctx.scale(s, s);
      roundRect(ctx, -380, -120, 760, 200, 26); ctx.fillStyle = 'rgba(10,12,22,0.92)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = H.font('display', 80); ctx.fillStyle = ACC; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('\u201C', -360, -70);
      const q = K.typewriter(P.quote || 'Quote', t, 30, tQ + 0.1);
      ctx.textAlign = 'center'; H.fitText(ctx, P.quote || 'Quote', 'bold', 42, 26, 680); ctx.fillStyle = '#ffffff'; ctx.fillText(q, 0, -26);
      ctx.font = H.font('ui', 26); ctx.fillStyle = '#c9d0ea'; ctx.fillText('\u2014 ' + (P.by || 'Source'), 0, 40);
      ctx.restore();
    }
    // known pill + book
    const kk = K.popIn(t, tKn, 0.4);
    bubbleLabel(K, ctx, 487, 755, kk, P.known || 'May already be known', { size: 28, dot: true });
    // stamp on the box
    if (t > tR - 0.1) K.drawStamp(ctx, 487, 985, 0.72, { kind: 'check', text: P.rule || 'LAB TEST FIRST', land: (t - tR) / 0.5 });
  }

  ctx.restore();
}
