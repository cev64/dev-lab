// Scene "search-split" (full frame, one beat per mode; promoted to the library from the 2026-12-01 search
// AI-training opt-out explainer). A generic phone-style settings card (plain-text title, a magnifier mark, no logo),
// search cards (white cards with a generic service glyph and a grey bar, no readable content), a purple "AI training"
// hopper machine, a history filing cabinet, a generic cartoon person and a company tower with a plain-text name.
// Fits "history vs AI training" / "one switch split into two" privacy-settings stories (any app that feeds user data
// into model training). Defaults are generic placeholders; pass the story's text as params. Layout keeps text and
// key objects inside the safe box after the template's 1.10-1.15x zoom.
// modes (params.mode):
//   hook    the settings card (`rowA` ON + a growing history list, `rowB` ON) feeds search cards into the hopper from
//           frame 0; a hand flips `rowB` OFF (~1.2 s), the shutter slams (~1.5 s), a card bounces off, red X, `stays`
//           pill (~2.2 s). No cues.
//   split   one `rowA` row (sub `together`) cracks into two rows on splitCue; `date` chip on dateCue; `rowA` lights on
//           historyCue; `rowB` lights and flips off on trainingCue (history stays on), then a `result` pill.
//   feed    7 service tiles (`tiles`, glyphs fixed by position: search, map pin, bag, plane, bed, paper, "Aa") light
//           up on trainCue and stream search cards into the hopper; the spoken tiles (`tileOrder` indices, default
//           [0, 1, 2, 3, 6]) pulse on their `tileCues`; `when` pill at the start; `years` pill + a calendar
//           (`calHead` / `calBig`) on yearsCue.
//   chain   the old way: one `rowA` switch (`only` sub line) chained to both a `cabinet` and the hopper; `all` stamp on
//           allCue; the switch flips off on offCue and both go dark; a `crit` panel with `critics` chips on critCue.
//   keep    as hook but paced to the narration: history glows on stayCue, the hand flips `rowB` off on optCue,
//           shutter on stopCue, a `pageHead` + `page` box on pageCue.
//   caveat  dusk street: a tower named `company`; "WHY?" cloud with an empty answer and a `why` pill on whyCue;
//           globe + `roll` pill on rollCue; calendar "COMING" `months` on monthsCue; a settings card whose `rowB` row is
//           still dashed with a `yet` pill on yetCue.
// params: mode, app ("Search settings"), appSub ("Your controls"), rowA ("Search history"), rowB ("AI training"),
//   stays ("History stays on"), date ("Date"), together ("History + AI training, together"), result ("History on,
//   training off"), tiles (["Search", "Maps", "Shopping", "Flights", "Hotels", "News", "Translate"]), tileOrder,
//   when ("Earlier this year"), years ("Kept up to X years"), calHead ("KEPT UP TO"), calBig ("X YRS"), cabinet
//   ("HISTORY"), only ("The only switch"), all ("ALL OR NOTHING"), crit ("Privacy groups raised concerns"), critics
//   (["Group A", "Group B"]), pageHead ("WHERE, PER THE COMPANY"), page ("Settings|History page", | = line break),
//   company ("Company"), why ("No reason given"), roll ("Rolling out globally"), months ("MONTHS"), yet ("Not here yet?")
//   + cues: dateCue, splitCue, historyCue, trainingCue, trainCue, tileCues [5], yearsCue, allCue, offCue, critCue,
//   stayCue, optCue, stopCue, pageCue, whyCue, rollCue, monthsCue, yetCue ("word#n" = the (n+1)th time spoken).
// Without cues each event sits at a fixed fraction of the beat.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex, easeInOutCubic } = H;
  const at = (w, d) => { if (w == null) return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  const APP = P.app || 'Search settings';
  const ROW_A = P.rowA || 'Search history', ROW_B = P.rowB || 'AI training';
  const GREEN = '#3fbf7f', RED = '#ff6b5e', INK = '#1b1f33', CARD = '#f2f4fa', PURPLE = '#6b55c9';
  const pop = (d, dur) => Math.min(1.04, K.popIn(t, d, dur || 0.45));
  const SERV = ['search', 'maps', 'shop', 'flight', 'hotel', 'news', 'translate'];

  // ---------------------------------------------------------------- shared pieces
  const toggle = (x, y, on, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.glow > 0) K.glow(ctx, 0, 0, 70, GREEN, 0.35 * o.glow);
    roundRect(ctx, -42, -25, 84, 50, 25);
    if (o.dashed) { ctx.setLineDash([8, 7]); ctx.lineWidth = 4; ctx.strokeStyle = '#9aa3bd'; ctx.stroke(); ctx.setLineDash([]); }
    else { ctx.fillStyle = on > 0.5 ? GREEN : '#c3c9da'; ctx.fill(); }
    ctx.fillStyle = o.dashed ? '#d5dae8' : '#ffffff'; ctx.beginPath(); ctx.arc(lerp(-17, 17, on), 0, 20, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const textFit = (txt, kind, size, maxW) => { let fs = size; ctx.font = H.font(kind, fs); while (fs > 18 && ctx.measureText(txt).width > maxW) { fs -= 1; ctx.font = H.font(kind, fs); } return fs; };
  const magGlyph = (x, y, r, col, lw) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x - r * 0.15, y - r * 0.15, r * 0.6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + r * 0.3, y + r * 0.3); ctx.lineTo(x + r * 0.8, y + r * 0.8); ctx.stroke();
    ctx.restore();
  };
  // phone-style settings card: frame + dark header with a generic magnifier mark and the title (no logo)
  const cardFrame = (x0, y0, w, h, title, sub) => {
    roundRect(ctx, x0 + 8, y0 + 12, w, h, 34); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, x0 - 12, y0 - 12, w + 24, h + 24, 40); ctx.fillStyle = '#1c2033'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#3b4260'; ctx.stroke();
    roundRect(ctx, x0, y0, w, h, 30); ctx.fillStyle = CARD; ctx.fill();
    ctx.save(); roundRect(ctx, x0, y0, w, h, 30); ctx.clip(); ctx.fillStyle = '#262b45'; ctx.fillRect(x0, y0, w, 96); ctx.restore();
    roundRect(ctx, x0 + 24, y0 + 24, 48, 48, 14); ctx.fillStyle = ACC; ctx.fill();
    magGlyph(x0 + 48, y0 + 48, 22, K.ACCENT.deep, 5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
    textFit(title, 'display', 32, w - 110); ctx.fillText(title, x0 + 88, y0 + (sub ? 38 : 48));
    if (sub) { ctx.font = H.font('ui', 22); ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillText(sub, x0 + 88, y0 + 72); }
  };
  const rowIcon = (kind, x, y) => {
    ctx.save(); ctx.translate(x, y);
    roundRect(ctx, -26, -26, 52, 52, 14); ctx.fillStyle = kind === 'train' ? '#e7e0ff' : '#dff3ea'; ctx.fill();
    ctx.strokeStyle = kind === 'train' ? PURPLE : '#2f8f62'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    if (kind === 'history') {
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, 0); ctx.lineTo(7, 5); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + t * 0.6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); ctx.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); ctx.stroke(); }
    }
    ctx.restore();
  };
  const settingRow = (x0, w, y, label, on, o = {}) => {
    ctx.save(); ctx.globalAlpha *= o.alpha == null ? 1 : o.alpha;
    if (o.hl > 0) { roundRect(ctx, x0 + 12, y - 44, w - 24, 88, 22); ctx.fillStyle = rgba(ACC, 0.3 * o.hl); ctx.fill(); }
    let tx = x0 + 32;
    if (o.icon) { rowIcon(o.icon, x0 + 56, y); tx = x0 + 96; }
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK;
    textFit(label, 'ui', o.size || 32, w - (tx - x0) - 130); ctx.fillText(label, tx, y + 1);
    toggle(x0 + w - 70, y, on, o.ts || 1, { glow: o.glow || 0, dashed: o.dashed });
    ctx.restore();
  };
  // little service glyphs (generic shapes, no brand marks)
  const servIcon = (kind, x, y, s, col) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (kind === 'search') magGlyph(0, 0, 26, col, 6);
    else if (kind === 'maps') { ctx.beginPath(); ctx.arc(0, -8, 14, Math.PI, 0); ctx.lineTo(0, 20); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, -8, 5, 0, Math.PI * 2); ctx.fill(); }
    else if (kind === 'shop') { roundRect(ctx, -16, -8, 32, 28, 5); ctx.fill(); ctx.beginPath(); ctx.arc(0, -8, 9, Math.PI, 0); ctx.stroke(); }
    else if (kind === 'flight') { ctx.rotate(-0.6); ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-6, -16); ctx.moveTo(4, 0); ctx.lineTo(-6, 16); ctx.moveTo(-16, 0); ctx.lineTo(-20, -7); ctx.moveTo(-16, 0); ctx.lineTo(-20, 7); ctx.stroke(); }
    else if (kind === 'hotel') { ctx.fillRect(-20, 2, 40, 9); ctx.fillRect(-20, -12, 5, 26); ctx.fillRect(15, 0, 5, 14); roundRect(ctx, -12, -8, 14, 10, 4); ctx.fill(); }
    else if (kind === 'news') { ctx.strokeRect(-16, -16, 32, 32); ctx.fillRect(-10, -10, 20, 6); ctx.fillRect(-10, 0, 20, 3); ctx.fillRect(-10, 7, 14, 3); }
    else { ctx.font = H.font('display', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Aa', 0, 1); }
    ctx.restore();
  };
  // a search card: white card, service glyph, grey query bar (no readable content)
  const searchCard = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.globalAlpha *= o.alpha == null ? 1 : o.alpha;
    if (o.glowA) K.glow(ctx, 0, 0, 110, ACC, 0.3 * o.glowA);
    roundRect(ctx, -80, -38, 160, 76, 16); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#c9cfe0'; ctx.stroke();
    servIcon(o.kind || 'search', -46, 0, 0.8, '#3d6fd8');
    roundRect(ctx, -18, -10, 80, 20, 10); ctx.fillStyle = '#d5dae8'; ctx.fill();
    ctx.restore();
  };
  // "AI training" hopper machine, bottom-centre anchor; shut 0..1 closes a shutter over the funnel mouth
  const hopper = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 300);
    const act = o.active == null ? 1 : o.active;
    ctx.globalAlpha *= o.dim ? 1 - 0.45 * o.dim : 1;
    roundRect(ctx, -130, -250, 260, 250, 24); ctx.fillStyle = '#3a3f6b'; ctx.fill();
    ctx.fillStyle = '#323660'; ctx.fillRect(40, -240, 80, 230);
    ctx.beginPath(); ctx.moveTo(-150, -420); ctx.lineTo(150, -420); ctx.lineTo(60, -250); ctx.lineTo(-60, -250); ctx.closePath(); ctx.fillStyle = PURPLE; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-150, -420); ctx.lineTo(150, -420); ctx.lineTo(140, -400); ctx.lineTo(-140, -400); ctx.closePath(); ctx.fillStyle = '#8a76e0'; ctx.fill();
    for (const [gx, gy, r, dir] of [[-50, -150, 42, 1], [52, -110, 30, -1]]) {
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(t * 2.2 * dir * act + (o.spinStop || 0) * dir);
      ctx.fillStyle = '#b9b0f0'; for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i * Math.PI / 4); ctx.fillRect(-7, -r - 10, 14, 16); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#3a3f6b'; ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    const lampOn = act > 0.5 && Math.sin(t * 7) > 0;
    ctx.fillStyle = act > 0.5 ? (lampOn ? GREEN : '#2c7d55') : RED; ctx.beginPath(); ctx.arc(-95, -220, 12, 0, Math.PI * 2); ctx.fill();
    // name plate on the body
    roundRect(ctx, -110, -60, 220, 46, 12); ctx.fillStyle = '#262a4a'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; textFit(o.label || ROW_B, 'bold', 28, 200); ctx.fillText(o.label || ROW_B, 0, -36);
    const sh = o.shut || 0;
    if (sh > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(-160, -440, 320, 50 * sh + 4); ctx.clip();
      roundRect(ctx, -158, -440, 316, 54, 10); ctx.fillStyle = '#d5dae8'; ctx.fill();
      ctx.strokeStyle = '#9aa3bd'; ctx.lineWidth = 3; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-150, -440 + i * 13); ctx.lineTo(150, -440 + i * 13); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  };
  // filing cabinet ~220x340 at scale 1, bottom-centre anchor; open 0..1, label, contents (cards visible), dim
  const cabinet = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 260);
    ctx.globalAlpha *= o.dim ? 1 - 0.45 * o.dim : 1;
    roundRect(ctx, -110, -330, 220, 330, 14); ctx.fillStyle = '#56607f'; ctx.fill();
    ctx.fillStyle = '#4a5372'; ctx.fillRect(40, -322, 62, 316);
    roundRect(ctx, -118, -342, 236, 22, 8); ctx.fillStyle = '#6b7596'; ctx.fill();
    roundRect(ctx, -94, -150, 188, 130, 10); ctx.fillStyle = '#65709a'; ctx.fill();
    roundRect(ctx, -34, -96, 68, 14, 7); ctx.fillStyle = '#c9cfe0'; ctx.fill();
    const op = o.open || 0, dy = 30 * op;
    if (op > 0.01) {
      roundRect(ctx, -100, -314, 200, 150, 10); ctx.fillStyle = '#20253a'; ctx.fill();
      const n = o.contents == null ? 3 : o.contents;
      for (let i = 0; i < Math.ceil(n); i++) { ctx.save(); ctx.globalAlpha *= clamp(n - i); roundRect(ctx, -84 + i * 10, -300 + dy * 0.4 + i * 3, 168 - i * 20, 70, 6); ctx.fillStyle = i % 2 ? '#e9ecf6' : '#ffffff'; ctx.fill(); ctx.restore(); }
    }
    ctx.save(); ctx.translate(0, -240 + dy);
    roundRect(ctx, -94, -70, 188, 140, 10); ctx.fillStyle = '#7480a8'; ctx.fill();
    roundRect(ctx, -80, -52, 160, 54, 8); ctx.fillStyle = '#f2f4fa'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#3b4260'; ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; textFit(o.label || 'HISTORY', 'display', 30, 146); ctx.fillText(o.label || 'HISTORY', 0, -24);
    roundRect(ctx, -34, 28, 68, 14, 7); ctx.fillStyle = '#c9cfe0'; ctx.fill();
    ctx.restore();
    ctx.restore();
  };
  const hand = (x, y, press, alpha = 1) => {
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y + 8 * press); ctx.rotate(-0.35);
    ctx.fillStyle = '#eab894'; ctx.strokeStyle = '#7a4a30'; ctx.lineWidth = 3;
    roundRect(ctx, -11, -10, 22, 50, 11); ctx.fill(); ctx.stroke();
    roundRect(ctx, -22, 26, 56, 60, 18); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  const ring = (x, y, t0, color) => { const r = (t - t0) / 0.5; if (r > 0 && r < 1) { ctx.strokeStyle = rgba(color || ACC, 1 - r); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 26 + 60 * r, 0, Math.PI * 2); ctx.stroke(); } };
  const xMark = (x, y, r, k) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.08, k), Math.min(1.08, k));
    ctx.strokeStyle = RED; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r, -r); ctx.lineTo(r, r); ctx.moveTo(r, -r); ctx.lineTo(-r, r); ctx.stroke();
    ctx.restore();
  };
  const calendar = (x, y, s, head, big, sub) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -92, -100, 184, 200, 16); ctx.fillStyle = '#ffffff'; ctx.fill();
    roundRect(ctx, -92, -100, 184, 50, 16); ctx.fillStyle = RED; ctx.fill(); ctx.fillRect(-92, -70, 184, 20);
    ctx.fillStyle = '#ffffff'; ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(head, 0, -74);
    ctx.fillStyle = INK; textFit(big, 'display', 64, 160); ctx.fillText(big, 0, 8);
    if (sub) { ctx.fillStyle = '#59607a'; textFit(sub, 'ui', 26, 160); ctx.fillText(sub, 0, 66); }
    ctx.restore();
  };
  const arcPos = (x0, y0, x1, y1, u, h) => [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * h];

  // ---------------------------------------------------------------- the settings card + hopper (hook / keep)
  // tStay: history glow, tFlip: hand flips AI training off, tShut: shutter, tPill: pill, tPage: page pill (keep only)
  const HX = 708; // hopper x in hook / keep
  const feedScene = (tStay, tFlip, tShut, tPill, tPage, camEnd) => {
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: camEnd, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
    const shut = smooth((t - tShut) / 0.22);
    const bump = t > tShut && t < tShut + 0.4 ? Math.sin((t - tShut) / 0.4 * Math.PI) * 10 : 0;
    ctx.save(); ctx.translate(0, bump * 0.4);
    hopper(HX, 1040, 0.85, { shut, active: t < tShut ? 1 : 0 });
    ctx.restore();
    ctx.restore();
    xMark(HX, 655, 44, K.popIn(t, tShut + 0.2, 0.4));
    // settings card (left)
    const x0 = 135, w = 380, y0 = 455, h = 520;
    cardFrame(x0, y0, w, h, APP, P.appSub || 'Your controls');
    const stayHl = smooth((t - tStay) / 0.3) * (1 - smooth((t - tStay - 2.2) / 0.4));
    settingRow(x0, w, y0 + 150, ROW_A, 1, { icon: 'history', size: 29, ts: 0.95, hl: stayHl, glow: t > tFlip ? 1 : 0 });
    // history list keeps growing (one new row every 0.9 s, newest on top) - the history is still saved
    const step = 0.9, k = Math.floor(t / step), u = smooth((t - k * step) / 0.35);
    ctx.save(); roundRect(ctx, x0 + 24, y0 + 200, w - 48, 200, 14); ctx.clip();
    for (let i = -1; i < 4; i++) {
      const y = y0 + 232 + (i + u) * 62;
      const a = i === -1 ? u : 1;
      ctx.save(); ctx.globalAlpha = a;
      roundRect(ctx, x0 + 30, y - 24, w - 60, 48, 12); ctx.fillStyle = '#e4e8f3'; ctx.fill();
      const kind = SERV[((k - i) % 7 + 7) % 7];
      servIcon(kind, x0 + 62, y, 0.6, '#3d6fd8');
      roundRect(ctx, x0 + 96, y - 7, (w - 170) * (0.45 + 0.4 * H.hash(k - i, 3)), 14, 7); ctx.fillStyle = '#9aa3bd'; ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    ctx.strokeStyle = '#d5dae8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 28, y0 + 418); ctx.lineTo(x0 + w - 28, y0 + 418); ctx.stroke();
    const off = smooth((t - tFlip) / 0.2);
    settingRow(x0, w, y0 + 468, ROW_B, 1 - off, { icon: 'train', size: 29, ts: 0.95, hl: smooth((t - tFlip + 0.5) / 0.3) * (1 - smooth((t - tFlip - 1.2) / 0.4)) });
    ring(x0 + w - 70, y0 + 468, tFlip, '#ffffff');
    // hand: comes in, presses at tFlip, leaves
    const hin = smooth((t - tFlip + 0.6) / 0.45), press = clamp(1 - Math.abs(t - tFlip) / 0.15), hout = smooth((t - tFlip - 0.3) / 0.5);
    if (hin > 0 && hout < 1) hand(x0 + w - 60 + (1 - hin) * 140 + hout * 140, y0 + 490 + (1 - hin) * 160 + hout * 160, press, Math.min(hin, 1 - hout));
    // search cards stream from the card into the hopper; after the shutter, one bounces off and new ones stop
    const sx = x0 + w - 30, sy = y0 + 420, tx = HX, ty = 670;
    for (let n = -3; n < 40; n++) {
      const s0 = n * 0.55, dur = 1.0, v = (t - s0) / dur;
      if (v <= 0 || v >= 1.6) continue;
      const kind = SERV[((n % 7) + 7) % 7];
      const arriveAt = s0 + dur;
      if (s0 > tFlip - 0.1) continue;                       // nothing new leaves after the switch flips
      if (arriveAt <= tShut) {                                // goes in before the shutter
        if (v >= 1) continue;
        const e = easeInOutCubic(v), [cx, cy] = arcPos(sx, sy, tx, ty, e, 190);
        searchCard(cx, cy, lerp(0.75, 0.42, e), { kind, rot: e * 0.5, alpha: 1 - smooth((v - 0.85) / 0.15) });
      } else {                                                // reaches a closed shutter: bounce and fall away
        const vHit = clamp((tShut + 0.05 - s0) / dur, 0, 1);
        if (v < vHit) { const e = easeInOutCubic(v), [cx, cy] = arcPos(sx, sy, tx, ty, e, 190); searchCard(cx, cy, lerp(0.75, 0.42, e), { kind, rot: e * 0.5 }); }
        else {
          const e0 = easeInOutCubic(vHit), [hx, hy] = arcPos(sx, sy, tx, ty, e0, 190);
          const q = (t - (s0 + vHit * dur)); if (q > 1.1) continue;
          searchCard(hx - 160 * q, hy - 160 * q + 520 * q * q, lerp(0.75, 0.42, e0), { kind, rot: -2.5 * q, alpha: 1 - smooth((q - 0.7) / 0.4) });
        }
      }
    }
    const sp = pop(tPill), spOut = tPage != null ? smooth((t - tPage) / 0.3) : 0;
    if (sp > 0 && spOut < 1) K.drawLabel(ctx, 680, 560, sp * (1 - spOut), { text: P.stays || 'History stays on', size: 30, accent: true, dot: true });
    if (tPage != null) {
      const pp = pop(tPage);
      if (pp > 0) {
        ctx.save(); ctx.globalAlpha = clamp(pp * 2);
        const bx = 522, by = 495, bw = 318, bh = 128;
        ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(pp, pp); ctx.translate(-(bx + bw / 2), -(by + bh / 2));
        roundRect(ctx, bx, by, bw, bh, 20); ctx.fillStyle = 'rgba(12,14,26,0.92)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC; ctx.font = H.font('ui', 22); ctx.fillText(String(P.pageHead || 'WHERE, PER THE COMPANY').toUpperCase(), bx + 22, by + 26);
        const pl = String(P.page || 'Settings|History page').split('|');
        ctx.fillStyle = '#ffffff'; pl.forEach((ln, i) => { textFit(ln, 'bold', 32, bw - 44); ctx.fillText(ln, bx + 22, by + 64 + i * 38); });
        ctx.restore();
      }
    }
  };

  // ================================================================ modes
  if (mode === 'hook') { feedScene(0.1, 1.2, 1.5, 2.15, null, 1.05); return; }

  if (mode === 'keep') {
    const tStay = at(P.stayCue, D * 0.2) - 0.1, tFlip = at(P.optCue, D * 0.4) + 0.15, tShut = Math.max(tFlip + 0.3, at(P.stopCue, D * 0.6) - 0.1);
    const tPage = at(P.pageCue, D * 0.85) - 0.6;
    feedScene(tStay, tFlip, tShut, tStay + 0.2, tPage, 1.04);
    return;
  }

  if (mode === 'split') {
    const tDate = at(P.dateCue, D * 0.1) - 0.1, tSplit = at(P.splitCue, D * 0.3) - 0.15, tHist = at(P.historyCue, D * 0.5) - 0.1, tTrain = at(P.trainingCue, D * 0.75) - 0.1;
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 480, y: 730 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
    K.drawPerson(ctx, 768, 1040, 1.2, { t, pose: t > tHist && t < tTrain + 1.5 ? 'point' : (t > tTrain + 1.5 ? 'cheer' : 'phone'), mood: t > tTrain ? 'happy' : 'neutral', skin: 3, hair: 1, shirt: 2, hairStyle: 'short', seed: 12, look: -1, flip: true });
    ctx.restore();
    const dp = pop(tDate);
    if (dp > 0) K.drawLabel(ctx, 380, 500, dp, { text: P.date || 'Date', size: 30, dot: true });
    const x0 = 150, w = 490, y0 = 580, h = 420;
    const cp = pop(0, 0.45);
    ctx.save(); ctx.translate(x0 + w / 2, y0 + h); ctx.scale(cp, cp); ctx.translate(-(x0 + w / 2), -(y0 + h));
    cardFrame(x0, y0, w, h, APP, P.appSub || 'Your controls');
    const sp = H.phase(t, tSplit, tSplit + 0.6, easeInOutCubic);
    const oldA = 1 - smooth((t - tSplit) / 0.3);
    if (oldA > 0) {
      const shake = t > tSplit - 0.35 && t < tSplit ? Math.sin(t * 60) * 4 : 0;
      ctx.save(); ctx.translate(shake, 0); ctx.globalAlpha = oldA;
      settingRow(x0, w, y0 + 215, ROW_A, 1, { size: 34, ts: 1.2, icon: 'history' });
      ctx.font = H.font('ui', 26); ctx.fillStyle = '#59607a'; ctx.textAlign = 'left';
      textFit(P.together || 'History + AI training, together', 'ui', 26, w - 64); ctx.fillText(P.together || 'History + AI training, together', x0 + 32, y0 + 300);
      ctx.restore();
      if (t > tSplit - 0.35) { ctx.strokeStyle = rgba('#ffffff', oldA); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 + 10, y0 + 258); for (let i = 1; i <= 8; i++) ctx.lineTo(x0 + i * w / 8, y0 + 258 + (i % 2 ? -10 : 10)); ctx.stroke(); }
    }
    if (sp > 0) {
      const yA = lerp(y0 + 215, y0 + 180, sp), yB = lerp(y0 + 215, y0 + 320, sp);
      const hA = smooth((t - tHist) / 0.3) * (1 - smooth((t - tTrain) / 0.3)), hB = smooth((t - tTrain) / 0.3);
      const offB = smooth((t - tTrain - 0.5) / 0.25);
      settingRow(x0, w, yA, ROW_A, 1, { alpha: sp, icon: 'history', hl: hA, glow: hA });
      settingRow(x0, w, yB, ROW_B, 1 - offB, { alpha: sp, icon: 'train', hl: hB });
      ring(x0 + w - 70, yB, tTrain + 0.5, '#ffffff');
      ctx.strokeStyle = '#d5dae8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 28, (yA + yB) / 2); ctx.lineTo(x0 + w - 28, (yA + yB) / 2); ctx.stroke();
      ring(x0 + w / 2, y0 + 250, tSplit, ACC);
      const np = pop(tSplit + 0.5);
      if (np > 0) { ctx.save(); ctx.translate(x0 + w - 70, yB - 52); ctx.scale(np, np); roundRect(ctx, -38, -16, 76, 32, 16); ctx.fillStyle = ACC; ctx.fill(); ctx.fillStyle = K.ACCENT.deep; ctx.font = H.font('bold', 22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NEW', 0, 1); ctx.restore(); }
    }
    ctx.restore();
    const tp = pop(tTrain + 0.9);
    if (tp > 0) K.drawLabel(ctx, 370, 590 - 38, tp, { text: P.result || 'History on, training off', size: 28, accent: true });
    return;
  }

  if (mode === 'feed') {
    const tTrain = at(P.trainCue, D * 0.2) - 0.2, tYears = at(P.yearsCue, D * 0.85) - 0.3;
    const cues = (P.tileCues || []).map((c) => at(c, null));
    const order = P.tileOrder || [0, 1, 2, 3, 6]; // indices of the spoken tiles, matched to tileCues
    const DEF = ['Search', 'Maps', 'Shopping', 'Flights', 'Hotels', 'News', 'Translate'];
    const names = DEF.map((d, i) => (P.tiles && P.tiles[i] != null ? String(P.tiles[i]) : d));
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: true });
    const on = smooth((t - tTrain) / 0.4);
    hopper(718, 1040, 0.8, { active: on });
    K.drawPerson(ctx, 192, 1040, 1.0, { t, pose: 'phone', mood: t > tYears ? 'worried' : 'neutral', skin: 0, hair: 3, shirt: 1, hairStyle: 'bun', seed: 5, look: 0.8 });
    ctx.restore();
    const dp = pop(0.15);
    if (dp > 0 && t < tYears) K.drawLabel(ctx, 487, 530, dp, { text: P.when || 'Earlier this year', size: 30, dot: true });
    // tiles: row 1 four, row 2 three
    const pos = names.map((_, i) => i < 4 ? [215 + i * 112, 610] : [271 + (i - 4) * 112, 752]);
    const tileT = names.map((_, i) => { const j = order.indexOf(i); return j >= 0 && cues[j] != null ? cues[j] - 0.1 : (i === 4 ? (cues[3] ?? D * 0.5) + 0.35 : i === 5 ? (cues[3] ?? D * 0.5) + 0.7 : tTrain + 0.2 * i); });
    names.forEach((nm, i) => {
      const [x, y] = pos[i], p = pop(0.2 + i * 0.1, 0.4);
      if (p <= 0) return;
      const lit = smooth((t - Math.min(tileT[i], tTrain + 0.3 + i * 0.12)) / 0.3) * on;
      const pulse = clamp(1 - Math.abs(t - tileT[i] - 0.15) / 0.35);
      ctx.save(); ctx.translate(x, y); const s = Math.min(1.04, p) * (1 + 0.12 * pulse); ctx.scale(s, s);
      if (pulse > 0) K.glow(ctx, 0, 0, 90, ACC, 0.5 * pulse);
      roundRect(ctx, -48, -48, 96, 96, 22); ctx.fillStyle = lit > 0.5 ? '#ffffff' : '#c9cfe0'; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = pulse > 0.2 ? ACC : (lit > 0.5 ? PURPLE : '#8b93ad'); ctx.stroke();
      servIcon(SERV[i], 0, -2, 1.15, lit > 0.5 ? '#3d6fd8' : '#7a819a');
      ctx.restore();
      ctx.save(); ctx.globalAlpha = clamp(p); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      textFit(nm, 'ui', 24, 108); ctx.fillText(nm, x, y + 68); ctx.restore();
    });
    // cards fly from lit tiles to the hopper mouth
    if (on > 0) {
      for (let n = 0; n < 60; n++) {
        const s0 = tTrain + n * 0.32, v = (t - s0) / 1.1;
        if (v <= 0 || v >= 1) continue;
        const i = (n * 3) % 7, [x, y] = pos[i], e = easeInOutCubic(v);
        const [cx, cy] = arcPos(x, y, 718, 700, e, 140);
        searchCard(cx, cy, lerp(0.5, 0.32, e), { kind: SERV[i], rot: e * 0.6, alpha: 1 - smooth((v - 0.85) / 0.15) });
      }
    }
    // retention: calendar + pill
    const yp = pop(tYears);
    if (yp > 0) {
      K.drawLabel(ctx, 487, 530, yp, { text: P.years || 'Kept up to X years', size: 32, accent: true });
      calendar(500, 925, 0.8 * Math.min(1, yp), P.calHead || 'KEPT UP TO', P.calBig || 'X YRS', null);
    }
    return;
  }

  if (mode === 'chain') {
    const tAll = at(P.allCue, D * 0.18) - 0.15, tOff = at(P.offCue, D * 0.5), tCrit = at(P.critCue, D * 0.78) - 0.3;
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: false });
    const offK = smooth((t - tOff) / 0.25), CBX = 235, HPX = 718;
    const empty = smooth((t - tOff - 0.2) / 0.9);
    cabinet(CBX, 1040, 0.8, { open: 1, contents: 3 * (1 - empty), label: P.cabinet || 'HISTORY', dim: offK });
    hopper(HPX, 1040, 0.8, { active: 1 - offK, dim: offK, shut: offK });
    K.drawPerson(ctx, 478, 1040, 1.05, { t, pose: t > tOff + 0.6 ? 'shrug' : 'stand', mood: t > tOff + 0.4 ? 'worried' : 'neutral', skin: 2, hair: 0, shirt: 4, hairStyle: 'curly', seed: 9, look: 0 });
    ctx.restore();
    // the one big switch
    const x0 = 265, w = 450, y0 = 470, h = 150;
    roundRect(ctx, x0 - 10, y0 - 10, w + 20, h + 20, 34); ctx.fillStyle = '#1c2033'; ctx.fill();
    roundRect(ctx, x0, y0, w, h, 28); ctx.fillStyle = CARD; ctx.fill();
    settingRow(x0, w, y0 + 58, ROW_A, 1 - offK, { icon: 'history', size: 32, ts: 1.2 });
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#59607a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(P.only || 'The only switch', x0 + 96, y0 + 112);
    ring(x0 + w - 70, y0 + 58, tOff, '#ffffff');
    const hin = smooth((t - tOff + 0.6) / 0.45), press = clamp(1 - Math.abs(t - tOff) / 0.15), hout = smooth((t - tOff - 0.3) / 0.5);
    if (hin > 0 && hout < 1) hand(x0 + w - 60 + (1 - hin) * 140 + hout * 140, y0 + 80 + (1 - hin) * 160 + hout * 160, press, Math.min(hin, 1 - hout));
    // chains from the switch to both machines (shake when the switch flips)
    const chainA = 0.9;
    const jig = t > tOff - 0.1 && t < tOff + 0.5 ? Math.sin(t * 50) * 5 : 0;
    const chain = (xA, yA, xB, yB) => {
      const n = 9; ctx.save(); ctx.globalAlpha = chainA; ctx.lineWidth = 6; ctx.strokeStyle = offK > 0.5 ? '#8b93ad' : RED;
      for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; const x = lerp(xA, xB, u) + jig, y = lerp(yA, yB, u) + Math.sin(u * Math.PI) * 30; ctx.beginPath(); ctx.ellipse(x, y, 11, 17, Math.atan2(yB - yA, xB - xA) + Math.PI / 2 + (i % 2) * 0.9, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
    };
    chain(x0 + 60, y0 + h, CBX, 760);
    chain(x0 + w - 60, y0 + h, HPX, 700);
    // drawer cards puff out when history goes off
    if (t > tOff + 0.2) for (let i = 0; i < 4; i++) { const q = (t - tOff - 0.2 - i * 0.18) / 0.8; if (q <= 0 || q >= 1) continue; searchCard(CBX + (i - 1.5) * 40, 790 - q * 160, 0.45 * (1 - q * 0.5), { kind: SERV[i], alpha: 1 - q, rot: (i - 1.5) * 0.3 * q }); }
    // ALL OR NOTHING stamp
    const sl = clamp((t - tAll) / 0.5);
    const stampOut = smooth((t - tCrit + 0.2) / 0.3);
    if (sl > 0 && stampOut < 1) {
      const land = easeInOutCubic(clamp(sl * 1.4)), sc = lerp(1.8, 1, land) * (1 + 0.06 * Math.sin(clamp((sl - 0.7) / 0.3) * Math.PI));
      ctx.save(); ctx.globalAlpha = (1 - stampOut) * clamp(sl * 3); ctx.translate(490, 700); ctx.rotate(-0.07); ctx.scale(sc, sc);
      roundRect(ctx, -230, -48, 460, 96, 18); ctx.fillStyle = 'rgba(255,107,94,0.16)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = RED; ctx.stroke();
      ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; textFit(P.all || 'ALL OR NOTHING', 'condensed', 64, 420); ctx.fillText(P.all || 'ALL OR NOTHING', 0, 3);
      ctx.restore();
    }
    // critics panel
    const cp = pop(tCrit);
    if (cp > 0) {
      const bx = 160, by = 660, bw = 660, bh = 150;
      ctx.save(); ctx.globalAlpha = clamp(cp * 2); ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(cp, cp); ctx.translate(-(bx + bw / 2), -(by + bh / 2));
      roundRect(ctx, bx, by, bw, bh, 24); ctx.fillStyle = 'rgba(12,14,26,0.92)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC; ctx.font = H.font('ui', 24); ctx.fillText((P.crit || 'Privacy groups raised concerns').toUpperCase(), bx + 26, by + 34);
      const crit = P.critics || ['Group A', 'Group B'];
      let cx = bx + 26;
      crit.forEach((c, i) => {
        const q = pop(tCrit + 0.25 + i * 0.2, 0.35); if (q <= 0) return;
        ctx.font = H.font('bold', 28); const cw = ctx.measureText(c).width + 40;
        ctx.save(); ctx.translate(cx + cw / 2, by + 98); ctx.scale(q, q);
        roundRect(ctx, -cw / 2, -28, cw, 56, 28); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(c, 0, 1); ctx.restore();
        cx += cw + 16;
      });
      ctx.restore();
    }
    return;
  }

  if (mode === 'caveat') {
    const tWhy = at(P.whyCue, D * 0.1) - 0.2, tRoll = at(P.rollCue, D * 0.45) - 0.2, tMonths = at(P.monthsCue, D * 0.6) - 0.3, tYet = at(P.yetCue, D * 0.8) - 0.2;
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    K.world.city(ctx, { t, time: 'dusk' });
    K.drawBuilding(ctx, 258, 1040, 0.85, { t, lit: 0.8, floors: 8, label: P.company || 'Company' });
    ctx.restore();
    // WHY? cloud with an empty answer box
    const wp = pop(tWhy), wOut = smooth((t - tRoll) / 0.4);
    if (wp > 0 && wOut < 1) {
      ctx.save(); ctx.globalAlpha = 1 - wOut; const cx = 612, cy = 610;
      ctx.translate(cx, cy); ctx.scale(wp, wp); ctx.translate(-cx, -cy);
      ctx.fillStyle = '#ffffff';
      for (const [dx, dy, r] of [[-150, 10, 70], [-60, -40, 90], [60, -40, 85], [150, 10, 70], [0, 40, 95], [-100, 50, 60], [100, 50, 60]]) { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill(); }
      for (const [dx, dy, r] of [[-230, 150, 22], [-270, 200, 14]]) { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 64); ctx.fillText('WHY?', cx, cy - 30);
      ctx.setLineDash([10, 8]); ctx.lineWidth = 4; ctx.strokeStyle = '#9aa3bd'; roundRect(ctx, cx - 130, cy + 22, 260, 56, 14); ctx.stroke(); ctx.setLineDash([]);
      const bl = 0.5 + 0.5 * Math.sin(t * 6); ctx.fillStyle = rgba('#9aa3bd', bl); ctx.fillRect(cx - 108, cy + 34, 4, 32);
      ctx.restore();
      const np = pop(tWhy + 0.7);
      if (np > 0) { ctx.save(); ctx.globalAlpha = 1 - wOut; K.drawLabel(ctx, 612, 800, np, { text: P.why || 'No reason given', size: 30, accent: true }); ctx.restore(); }
    }
    // rollout: globe + pill, calendar pages, a card whose new row isn't there yet
    const rp = pop(tRoll);
    if (rp > 0) {
      K.drawLabel(ctx, 600, 545, rp, { text: P.roll || 'Rolling out globally', size: 30, accent: true, dot: true });
      K.drawGlobe(ctx, 720, 790, 1.0 * Math.min(1, rp), { t, arcs: 4, progress: clamp((t - tRoll) / 2.0) });
    }
    const mp = pop(tMonths);
    if (mp > 0) {
      const flips = clamp((t - tMonths) / 1.6) * 3;
      calendar(465, 700, 0.75 * Math.min(1, mp), 'COMING', P.months || 'MONTHS', null);
      for (let i = 0; i < 3; i++) { const q = flips - i; if (q <= 0 || q >= 1) continue; ctx.save(); ctx.globalAlpha = 1 - q; ctx.translate(465 + q * 80, 700 - q * 120 + q * q * 60); ctx.rotate(q * 1.2); ctx.fillStyle = '#ffffff'; roundRect(ctx, -60, -60, 120, 120, 10); ctx.fill(); ctx.restore(); }
    }
    const yp = pop(tYet);
    if (yp > 0) {
      const x0 = 385, w = 445, y0 = 890;
      ctx.save(); ctx.translate(x0 + w / 2, y0 + 60); ctx.scale(yp, yp); ctx.translate(-(x0 + w / 2), -(y0 + 60));
      roundRect(ctx, x0 - 8, y0 - 8, w + 16, 136, 30); ctx.fillStyle = '#1c2033'; ctx.fill();
      roundRect(ctx, x0, y0, w, 120, 24); ctx.fillStyle = CARD; ctx.fill();
      settingRow(x0, w, y0 + 60, ROW_B, 0, { icon: 'train', size: 30, dashed: true });
      ctx.restore();
      const qp = pop(tYet + 0.4);
      if (qp > 0) K.drawLabel(ctx, 607, 860, qp, { text: P.yet || 'Not here yet?', size: 28 });
    }
    return;
  }
}
