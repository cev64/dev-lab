// Scene "shred-rebuild" (full frame, one beat). A cartoon person feeds pages into a cross-cut shredder; the pieces
// pile up in its clear bin; one phone photo is taken of the pile (flash); the kit robot (the AI, text name pill)
// watches and the confetti pieces fly back up, one by one, into a whole page while a clock runs; two more pages fan
// out behind it, then a mock ID card pops forward with a MOCK tag. First used 2026-12-18 (a viral test where a
// video/vision model rebuilt shredded documents from a photo).
// Fits: "AI reconstructs shredded / torn / redacted documents", privacy and document-security stories.
// All documents are generic mock-ups (placeholder lines, sample number 000-00-0000), no real forms, seals or logos.
// Defaults are neutral placeholders: pass the story's model name and time.
// params: name ("AI model"), shredder ("Secure shredder"), photo ("1 photo of the pieces"), time ("Minutes later"),
//   page ("INVOICE"), page2 ("TAX FORM"), card ("SAMPLE ID CARD"), cardNo ("000-00-0000"), mock ("MOCK")
//   cues (narration words, "word#n" = (n+1)th time, or scene seconds; else fractions of D): shredCue ("shredder"),
//   photoCue ("photo"), timeCue, backCue ("back"), mockCue ("mock")
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.08, k), Object.assign({ text, size: o.size || 30 }, o)); };

  const tShred = at(P.shredCue || 'shredder', D * 0.35) - 0.3;
  const tPhoto = at(P.photoCue || 'photo', D * 0.49) - 0.1;
  const tTime = at(P.timeCue, D * 0.63) - 0.3;
  const tBack = at(P.backCue || 'back', D * 0.76);
  const tMock = at(P.mockCue || 'mock', D * 0.85) - 0.3;
  const shredEnd = Math.max(2.5, tShred + 0.4);

  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 470, y: 725 }, { t: tTime + 0.5, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.02, x: 500, y: 715 }]);
  K.world.room(ctx, { t, time: 'night', floorY: 940, window: false, picture: false, lamp: true, plant: false, wall: '#1d2443' });

  // ---------------------------------------------------------------- page artwork (page coords: 0..PW x 0..PH)
  const PW = 260, PH = 340, PX = 510, PY = 465; // assembled page box
  function invoice(c) {
    rr(0, 0, PW, PH, 8, '#f6f4ee');
    c.font = H.font('display', 30); c.fillStyle = '#1d2236'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillText(P.page || 'INVOICE', 20, 48);
    rr(20, 62, 90, 8, 4, ACC);
    for (let i = 0; i < 3; i++) rr(20, 88 + i * 18, 110 - i * 20, 8, 4, '#b9bccb');
    rr(150, 88, 90, 8, 4, '#b9bccb'); rr(170, 106, 70, 8, 4, '#b9bccb');
    rr(20, 156, PW - 40, 26, 4, '#dfe3ef');
    for (let i = 0; i < 5; i++) { rr(28, 196 + i * 22, 120, 8, 4, '#c6c9d6'); rr(200, 196 + i * 22, 36, 8, 4, '#c6c9d6'); }
    rr(20, 312 - 20, PW - 40, 3, 1, '#1d2236');
    c.font = H.font('bold', 22); c.fillStyle = '#1d2236'; c.fillText('TOTAL', 22, 326); c.textAlign = 'right'; c.fillText('$ - - -', PW - 22, 326); c.textAlign = 'left';
  }
  function form2(c) {
    rr(0, 0, PW, PH, 8, '#eef2f6');
    c.font = H.font('display', 26); c.fillStyle = '#1d2236'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillText(P.page2 || 'TAX FORM', 20, 44);
    for (let i = 0; i < 8; i++) { c.strokeStyle = '#9aa2b8'; c.lineWidth = 2; c.strokeRect(20, 70 + i * 32, PW - 40, 24); rr(26, 78 + i * 32, 60 + 50 * H.hash(i, 3), 8, 4, '#c6c9d6'); }
  }
  function dogPhoto(c) {
    rr(0, 0, PW, PH, 8, '#f6f4ee'); rr(16, 16, PW - 32, PH - 32, 6, '#8fc3e8'); rr(16, 230, PW - 32, PH - 246, 0, '#7cc36a');
    // cartoon dog: body, head, ear, tail
    c.fillStyle = '#e2a54a'; c.beginPath(); c.ellipse(130, 230, 70, 38, 0, 0, TAU); c.fill();
    circle(190, 175, 40, '#e8b45c'); c.fillStyle = '#c98a35'; c.beginPath(); c.ellipse(176, 160, 14, 28, 0.5, 0, TAU); c.fill();
    circle(204, 168, 5, '#1d2236'); circle(226, 186, 7, '#1d2236');
    rr(80, 250, 16, 40, 6, '#e2a54a'); rr(160, 250, 16, 40, 6, '#e2a54a');
    c.strokeStyle = '#e2a54a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(62, 220); c.quadraticCurveTo(40, 190, 52, 170); c.stroke();
  }

  // ---------------------------------------------------------------- the person + shredder (left)
  const shredding = t < shredEnd;
  K.drawPerson(ctx, 180, 1040, 1.3, { t, pose: t < shredEnd ? 'point' : (t > tBack ? 'shrug' : 'stand'), mood: t > tBack ? 'shocked' : 'neutral', skin: 2, hair: 1, shirt: 1, hairStyle: 'short', seed: 5, look: 0.8 });
  const SX = 375;
  // clear bin
  K.shadow(ctx, SX, 1040, 220, 0.3);
  rr(SX - 95, 812, 190, 228, 14, 'rgba(170,200,255,0.10)');
  roundRect(ctx, SX - 95, 812, 190, 228, 14); ctx.strokeStyle = 'rgba(190,210,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  // pieces: N = 8 x 10 grid of the page
  const COLS = 8, ROWS = 10, N = COLS * ROWS, pw = PW / COLS, ph = PH / ROWS;
  const flyStart = tTime, flySpan = Math.max(0.8, tBack - 0.6 - tTime);
  const piecePos = (i) => {
    const gx = (i % COLS) * pw, gy = Math.floor(i / COLS) * ph;
    const bx = SX - 80 + H.hash(i, 1) * 160, by = 1020 - Math.pow(H.hash(i, 2), 1.4) * 150;
    const br = (H.hash(i, 3) - 0.5) * 2.4;
    return { gx, gy, bx, by, br };
  };
  const order = (i) => H.hash(i, 9); // fly order
  const drawPiece = (q, x, y, r, s) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
    roundRect(ctx, -pw / 2, -ph / 2, pw, ph, 2); ctx.clip();
    ctx.translate(-(q.gx + pw / 2), -(q.gy + ph / 2)); invoice(ctx);
    ctx.restore();
  };
  const flying = [];
  for (let i = 0; i < N; i++) {
    const q = piecePos(i);
    const inBin = t > (i / N) * shredEnd;
    if (!inBin) continue;
    const ts = flyStart + order(i) * flySpan, u = clamp((t - ts) / 0.65);
    if (u <= 0) drawPiece(q, q.bx, q.by, q.br, 0.62);
    else flying.push([q, u]);
  }
  // shredder head on top of the bin
  rr(SX - 112, 762, 224, 62, 16, '#3a4160'); rr(SX - 112, 762, 224, 20, 10, '#4a5276');
  rr(SX - 80, 770, 160, 8, 4, '#0b0d19');
  circle(SX + 88, 800, 8, shredding && t > 0 ? '#46d17a' : '#2a2f48');
  // pages going in (4 pages in turn), clipped at the slot
  if (shredding) {
    const per = shredEnd / 4, k = (t % per) / per, idx = Math.floor(t / per);
    ctx.save(); ctx.beginPath(); ctx.rect(SX - 200, 480, 400, 294); ctx.clip();
    const y = lerp(770, 1052, smooth(k));
    ctx.translate(SX - 70 + K.shake(t, 0, 99, 2), y - 279); ctx.scale(0.54, 0.82);
    [invoice, form2, dogPhoto, invoice][idx % 4](ctx);
    ctx.restore();
  }
  pill(SX, 505, K.popIn(t, tShred, 0.4) * (1 - smooth((t - tPhoto + 0.2) / 0.3)), P.shredder || 'Secure shredder', { size: 28, dot: true });

  // ---------------------------------------------------------------- the photo
  const phK = smooth((t - tPhoto + 0.6) / 0.4) * (1 - smooth((t - tTime) / 0.4));
  if (phK > 0) {
    ctx.save(); ctx.globalAlpha = phK;
    K.drawPhone(ctx, SX, 735, 0.62, { t, screen: 'blank', bubbles: 0 });
    circle(SX, 735 - 0.62 * 120, 26, '#2a3050'); ctx.strokeStyle = '#c9d0e2'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(SX, 735 - 0.62 * 120, 26, 0, Math.PI * 2); ctx.stroke(); circle(SX, 735 - 0.62 * 120, 9, '#c9d0e2');
    ctx.restore();
  }
  const flash = clamp(1 - Math.abs(t - tPhoto) / 0.18);
  pill(SX, 505, K.popIn(t, tPhoto, 0.4) * (1 - smooth((t - tTime + 0.1) / 0.3)), P.photo || '1 photo of the pieces', { size: 28, dot: true, accent: true });

  // ---------------------------------------------------------------- the robot + reassembly
  const RX = 775, RY = 1040, RS = 1.0;
  K.drawRobot(ctx, RX, RY, RS, { t, state: t > tTime && t < tBack ? 'working' : (t >= tBack ? 'happy' : 'idle'), seed: 4 });
  pill(RX, 1040 - 225 * RS - 12, K.popIn(t, 0.1, 0.4) * (1 - smooth((t - tTime) / 0.3)), P.name || 'AI model', { size: 22 });
  if (t > tTime && t < tBack + 0.6) {
    const k = smooth((t - tTime) / 0.4) * (1 - smooth((t - tBack) / 0.6));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = k * 0.7;
    const ex = RX - 30, ey = RY - 168 * RS, g = ctx.createLinearGradient(ex, ey, PX + PW / 2, PY + PH / 2);
    g.addColorStop(0, rgba(ACC, 0.5)); g.addColorStop(1, rgba(ACC, 0.04)); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(ex, ey - 8); ctx.lineTo(PX + 20, PY); ctx.lineTo(PX + 20, PY + PH); ctx.lineTo(ex, ey + 8); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // pages fanned behind once it's back
  const fan = smooth((t - tBack) / 0.6);
  if (fan > 0) {
    [[form2, 0.09, 60], [dogPhoto, -0.1, -40]].forEach(([fn, r, dx], j) => {
      ctx.save(); ctx.translate(PX + PW / 2 + dx * fan, PY + PH / 2 + 10 * fan); ctx.rotate(r * fan); ctx.translate(-PW / 2, -PH / 2);
      fn(ctx); ctx.globalAlpha = 0.25; for (let c = 1; c < COLS; c++) rr(c * pw - 0.5, 0, 1.5, PH, 0, '#1d2236');
      ctx.restore();
    });
  }
  // target outline while assembling
  if (t > tTime - 0.2 && t < tBack + 0.3) {
    ctx.save(); ctx.globalAlpha = smooth((t - tTime + 0.2) / 0.4) * (1 - smooth((t - tBack) / 0.3)) * 0.6;
    ctx.setLineDash([10, 8]); ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.strokeRect(PX - 6, PY - 6, PW + 12, PH + 12); ctx.restore();
  }
  // landed pieces (u >= 1) drawn as part of the page; in-flight ones on top
  for (const [q, u] of flying) {
    if (u >= 1) { drawPiece(q, PX + q.gx + pw / 2, PY + q.gy + ph / 2, 0, 1); continue; }
  }
  for (const [q, u] of flying) {
    if (u >= 1) continue;
    const e = smooth(u), x = lerp(q.bx, PX + q.gx + pw / 2, e), y = lerp(q.by, PY + q.gy + ph / 2, e) - Math.sin(u * Math.PI) * 160;
    drawPiece(q, x, y, q.br * (1 - e) + Math.sin(u * 9 + q.br) * 0.3 * (1 - e), lerp(0.62, 1, e));
  }
  // faint cut lines on the rebuilt page
  if (t > tBack - 0.6) {
    ctx.save(); ctx.globalAlpha = 0.18 * smooth((t - tBack + 0.6) / 0.6);
    for (let c = 1; c < COLS; c++) rr(PX + c * pw - 0.5, PY, 1.5, PH, 0, '#1d2236');
    for (let r = 1; r < ROWS; r++) rr(PX, PY + r * ph - 0.5, PW, 1.5, 0, '#1d2236');
    ctx.restore();
  }
  // clock + time pill
  const ck = K.popIn(t, tTime, 0.45);
  if (ck > 0) {
    ctx.save(); ctx.translate(265, 620); ctx.scale(Math.min(1.06, ck) * 0.85, Math.min(1.06, ck) * 0.85);
    K.drawClock(ctx, 0, 65, 1, { t: t > tBack ? tBack : t, speed: 6 });
    ctx.restore();
    pill(285, 505, ck, P.time || 'Minutes later', { size: 30, accent: true });
  }
  // mock ID card pops forward
  const mk = K.popIn(t, tMock, 0.5);
  if (mk > 0) {
    ctx.save(); ctx.translate(560, 720); ctx.rotate(-0.05 * (1 - clamp(mk))); ctx.scale(Math.min(1.06, mk), Math.min(1.06, mk));
    const W = 400, Hh = 240;
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    rr(-W / 2, -Hh / 2, W, Hh, 18, '#dfe9f7'); ctx.shadowColor = 'transparent';
    rr(-W / 2, -Hh / 2, W, 54, 18, '#9db7de'); rr(-W / 2, -Hh / 2 + 36, W, 18, 0, '#9db7de');
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#1d2236'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.card || 'SAMPLE ID CARD', 0, -Hh / 2 + 28);
    ctx.font = H.font('condensed', 50); ctx.letterSpacing = '4px'; ctx.fillText(P.cardNo || '000-00-0000', 0, -6); ctx.letterSpacing = '0px';
    rr(-120, 46, 240, 10, 5, '#a9b3c8'); rr(-90, 70, 180, 10, 5, '#a9b3c8');
    ctx.globalAlpha = 0.22; for (let c = 1; c < 8; c++) rr(-W / 2 + c * W / 8, -Hh / 2, 1.5, Hh, 0, '#1d2236'); ctx.globalAlpha = 1;
    // MOCK tag
    ctx.save(); ctx.translate(W / 2 - 40, -Hh / 2 + 6); ctx.rotate(0.18);
    rr(-70, -24, 140, 48, 12, '#ff5a52'); ctx.font = H.font('display', 28); ctx.fillStyle = '#ffffff'; ctx.fillText(P.mock || 'MOCK', 0, 2);
    ctx.restore();
    ctx.restore();
  }
  if (flash > 0) { ctx.fillStyle = rgba('#ffffff', flash * 0.7); ctx.fillRect(-300, -300, 1680, 2520); }
}
