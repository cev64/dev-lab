// Scene "signed-tips" (full frame, one module, several modes). "An AI tool put real people's names on advice they
// never gave": an AI writing tool signs names under editing tips; then the backlash, the lawsuit, the settlement money,
// the wall of names and the caveat. No real people are drawn: experts are blank grey avatar silhouettes with blank
// name bars + role words; writers are generic kit cartoons; the company is a text pill on a generic tower (no logo).
// First used 2026-12-23 ("grammarly-experts", as expert-names). Fits: AI impersonating / borrowing names or voices,
// fake endorsements, class actions and settlements over AI features.
// modes (one beat each):
//   hook   (cold open): the robot ghost-writer signs a tip card (tips[0].tip, `hookRole`) under a blank-name tag; a
//          writer bursts in shocked, `never` bubble + `notMine` cross stamp, all inside ~2.3 s; `hookPill`.
//   story  writing-app window `doc` (no brand): text types in, `feature` pill pops (featCue), three `tips` bubbles
//          [{tip, role}] pop beside the text, each with a blank avatar, blank name bar and a role word (tipCues [3]).
//   suit   dusk street: writers with `signs`, the `company` tower's `feature` switch flips OFF + `offLabel` (offCue), a
//          verbatim `quote` bubble + `quoteBy` pill (sorryCue), then the tower slides off, a generic courthouse slides
//          in and a `doc2` (LAWSUIT) folder flies in from the writers + `filed` stamp (suedCue); `court`, `date`,
//          `filedBy` pills.
//   money  `parent` pill; a tall coin column grows to `payV` ($M) with a dashed cap to `capV` (0 = none) and the `pay`
//          text + `payNote` (payCue), beside a smaller column `earnV` ($M; `earn` text when done) + `earnNote` and an
//          `earnBy` attribution (earnCue); heights to scale.
//   names  a wall of blank name tags floods in as a counter climbs to `countV` (`count` text when done) + `countLabel`
//          (countCue); some tags fade grey + `died` pill (diedCue); the wall dims and a rule card slides up (yearsCue):
//          a calendar badge `yearsN` / `years`, two `rule` lines, `ask` (askCue) and `offer` (payCue) ticks.
//   caveat courtroom: `deny` pill (denyCue), gavel hovers un-struck, hourglass + `judge` pill (judgeCue), a `potLabel`
//          coin pot loses a slice first + `fees` (feesCue).
// Defaults are generic placeholders ("The company", "Expert tips", "Court", payV 2 / capV 2.5 / earnV 0.5, countV
// 100,000, ...): pass the story's names, verbatim quotes and published figures exactly; never draw or name a person in
// a way that implies they gave the advice.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after each background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-23).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const mode = P.mode || 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const label = (x, y, k, o) => {
    if (k <= 0 || o.text == null || String(o.text) === '') return;
    const size = o.size || 24;
    ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(o.text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
    x = H.clamp(x, 130 + w / 2, Math.max(130 + w / 2, 850 - w / 2));
    K.drawLabel(ctx, x, y, Math.min(1.05, k), o);
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom (called right after each background)
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const S = { H, K, P, D, ACC, t, info, at, label, fitT };
  ctx.save();
  if (mode === 'hook') hook(ctx, S);
  else if (mode === 'story') story(ctx, S);
  else if (mode === 'suit') suit(ctx, S);
  else if (mode === 'money') money(ctx, S);
  else if (mode === 'names') names(ctx, S);
  else caveat(ctx, S);
  ctx.restore();
}

// ---------------------------------------------------------------- hook
function hook(ctx, S) {
  const { H, K, t, ACC, label, P } = S;
  const { clamp, smooth } = H;
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 500, y: 700 }, { t: S.D, zoom: 1.0, x: 487, y: 725 }]);
  const tShock = 1.15, tStamp = 1.75;
  if (t > tStamp) K.cameraShake(ctx, t, tStamp, 0.3, 7);
  K.world.office(ctx, { t, time: 'night' });
  S.fitT();
  // big tip card in the middle-right
  const CX = 560, CY = 470, CS = 1.1, sig = clamp(t / 1.0);
  tipCard(ctx, H, CX, CY, CS, { tip: (P.tips && P.tips[0] && P.tips[0].tip) || 'Tighten the opening.', role: P.hookRole || 'Famous author', ai: true, sign: sig, acc: ACC });
  // robot ghost-writer below-right of the card, happy once it has signed
  K.drawRobot(ctx, 830, 1030, 1.1, { t, state: t < 1.1 ? 'working' : 'happy', flip: true, seed: 5 });
  // pen: rides the signature line while signing, then lifts away
  const px = CX + (-192 + 240 * sig) * CS, py = CY + 186 * CS - Math.sin(sig * 14) * 10 - (t > 1.05 ? 60 * smooth((t - 1.05) / 0.35) : 0);
  // the robot's telescopic arm reaches the pen (shoulder -> elbow -> pen top)
  const ptx = px + 110 * Math.sin(0.6), pty = py - 110 * Math.cos(0.6) * 1.0;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#c9cfe0'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(790, 880); ctx.lineTo((790 + ptx) / 2 + 40, Math.max(pty, 880) - 40); ctx.lineTo(ptx, pty); ctx.stroke();
  ctx.strokeStyle = '#8f97b3'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(790, 880); ctx.lineTo((790 + ptx) / 2 + 40, Math.max(pty, 880) - 40); ctx.lineTo(ptx, pty); ctx.stroke();
  ctx.beginPath(); ctx.arc(ptx, pty, 14, 0, Math.PI * 2); ctx.fillStyle = '#e8ecf6'; ctx.fill();
  ctx.restore();
  pen(ctx, H, px, py, 1.1, ACC);
  // writer walks in from the left and points, shocked
  const wu = smooth((t - 0.3) / 0.6);
  const WX = -60 + 235 * wu;
  K.drawPerson(ctx, WX, 1035, 1.35, { t, pose: t > tShock ? 'point' : 'stand', mood: t > tShock ? 'shocked' : 'worried', walk: wu < 1 ? t : undefined, hair: 2, hairStyle: 'curly', shirt: 3, skin: 2, talk: t > tShock ? 0.6 : 0, seed: 2 });
  const bp = K.popIn(t, tShock, 0.35);
  if (bp > 0) K.drawSpeechBubble(ctx, 290, 815, 1, { text: P.never || 'Never said that!', size: 34, maxW: 420, tail: 'left', pop: Math.min(1.05, bp) });
  if (t > tStamp - 0.05) K.drawStamp(ctx, CX, 760, 1.3, { kind: 'cross', text: P.notMine || 'NOT MY ADVICE', land: clamp((t - tStamp) / 0.45) });
  label(CX, 455, K.popIn(t, 0.0, 0.3), { text: P.hookPill || 'AI editing tip', size: 26, dot: true });
}

// ---------------------------------------------------------------- story
function story(ctx, S) {
  const { H, K, t, D, ACC, label, at, P } = S;
  const { clamp, smooth } = H;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 700 }]);
  K.world.room(ctx, { t, time: 'dusk', lamp: true, window: true, picture: false, plant: true });
  S.fitT();
  const tFeat = at(P.featCue, D * 0.35) - 0.2;
  const cues = P.tipCues || [];
  const tips = P.tips || [
    { tip: 'Tighten the opening.', role: 'Author' },
    { tip: 'Make it more vivid.', role: 'Journalist' },
    { tip: 'Cut this line.', role: 'Professor' },
  ];
  // the app window (generic, no brand)
  const X0 = 140, X1 = 860, Y0 = 445, Y1 = 880;
  const wp = smooth(t / 0.5);
  ctx.save(); ctx.globalAlpha = wp; ctx.translate(0, (1 - wp) * 30);
  H.roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 26); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  H.roundRect(ctx, X0, Y0, X1 - X0, 56, 26); ctx.fillStyle = '#dfe4f1'; ctx.fill(); ctx.fillRect(X0, Y0 + 28, X1 - X0, 28);
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(X0 + 34 + i * 30, Y0 + 28, 9, 0, Math.PI * 2); ctx.fillStyle = ['#ef6b6b', '#f2c14e', '#6fcf7a'][i]; ctx.fill(); }
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#5b6480'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(P.doc || 'My essay', X0 + 140, Y0 + 29);
  // typed text lines (left column)
  const nLines = 10, typed = clamp((t - 0.3) / (D * 0.55)) * nLines;
  for (let i = 0; i < nLines; i++) {
    const full = 300 - 80 * H.hash(i, 3);
    const w = clamp(typed - i) * full;
    if (w > 2) { H.roundRect(ctx, X0 + 34, Y0 + 92 + i * 34, w, 14, 7); ctx.fillStyle = '#b5bcd0'; ctx.fill(); }
  }
  // caret
  const ci = Math.min(nLines - 1, Math.floor(typed)), cw = clamp(typed - ci) * (300 - 80 * H.hash(ci, 3));
  if (Math.floor(t * 2.2) % 2 === 0) { ctx.fillStyle = '#2b3150'; ctx.fillRect(X0 + 36 + cw, Y0 + 86 + ci * 34, 4, 26); }
  ctx.restore();
  // Expert Review pill
  label(487, 432, K.popIn(t, tFeat, 0.45), { text: P.feature || 'Expert tips', size: 30, accent: true });
  // tip bubbles
  tips.forEach((tp, i) => {
    const tc = at(cues[i], D * (0.6 + i * 0.12)) - 0.35;
    const k = K.popIn(t, tc, 0.45);
    if (k <= 0) return;
    const by = Y0 + 62 + i * 142;
    // connector to a highlighted line
    const ly = Y0 + 99 + (1 + i * 3) * 34;
    ctx.save(); ctx.globalAlpha = clamp(k);
    ctx.fillStyle = H.rgba(ACC, 0.35); H.roundRect(ctx, X0 + 30, ly - 12, 290, 24, 8); ctx.fill();
    ctx.strokeStyle = H.rgba(ACC, 0.9); ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(X0 + 325, ly); ctx.lineTo(510, by + 60); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    tipCard(ctx, H, 690, by, Math.min(1.04, k) * 0.82, { tip: tp.tip, role: tp.role, ai: true, sign: 1, acc: ACC, compact: true, w: 400 });
  });
  // the writer at the bottom left, typing on a laptop
  K.drawPerson(ctx, 175, 1040, 1.0, { t, pose: 'sit-laptop', typing: 1.4, mood: 'happy', hair: 1, hairStyle: 'bun', shirt: 1, skin: 3, seed: 4 });
}

// ---------------------------------------------------------------- suit
function suit(ctx, S) {
  const { H, K, t, D, ACC, label, at, P } = S;
  const { clamp, smooth, lerp } = H;
  const tOff = at(P.offCue, D * 0.3) - 0.15;
  const tSorry = at(P.sorryCue, D * 0.5) - 0.3;
  const tSued = at(P.suedCue, D * 0.72) - 0.5;
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 730 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  if (t > tSued + 1.3) K.cameraShake(ctx, t, tSued + 1.3, 0.25, 5);
  K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
  S.fitT();
  const GY = 1010;
  // tower (company) slides out; courthouse slides in
  const swap = smooth((t - tSued + 0.4) / 0.8);
  const TX = lerp(700, 1300, swap);
  if (swap < 1) {
    K.drawBuilding(ctx, TX, GY, 1.0, { t, color: '#4d5a92', floors: 8, lit: 0.6 });
    label(TX, 520, swap < 0.5 ? 1 : 0, { text: P.company || 'The company', size: 28, dot: true });
    // big switch panel on the tower
    const off = smooth((t - tOff) / 0.35);
    toggle(ctx, H, TX, 700, off, ACC, P.feature || 'Expert tips');
    if (off > 0.5) label(TX, 830, K.popIn(t, tOff + 0.25, 0.35), { text: P.offLabel || 'Switched OFF', size: 24 });
  }
  // sorry bubble (verbatim fragment) + CEO pill, from the tower
  const sp = K.popIn(t, tSorry, 0.4) * (1 - smooth((t - tSued + 0.4) / 0.3));
  if (sp > 0) {
    K.drawSpeechBubble(ctx, 560, 598, 1, { text: '"' + (P.quote || 'Sorry') + '"', size: 36, maxW: 340, tail: 'right', pop: Math.min(1.05, sp) });
    label(400, 498, sp, { text: P.quoteBy || 'a spokesperson', size: 22 });
  }
  if (swap > 0) {
    const CX = lerp(1250, 700, swap);
    courthouse(ctx, H, K, CX, GY, 0.82, ACC);
    label(640, 520, K.popIn(t, tSued + 0.6, 0.4), { text: P.court || 'Court', size: 26, accent: true });
    label(700, 590, K.popIn(t, tSued + 0.9, 0.4), { text: P.date || 'Lawsuit filed', size: 24, dot: true });
  }
  // writers with signs (left)
  const signs = P.signs || ['ASK FIRST', 'NOT ME', 'MY NAME?'];
  const people = [
    { x: 120, hair: 3, hs: 'long', shirt: 2, skin: 0 },
    { x: 265, hair: 0, hs: 'short', shirt: 4, skin: 4 },
    { x: 410, hair: 4, hs: 'curly', shirt: 0, skin: 1 },
  ];
  people.forEach((p, i) => {
    const k = K.popIn(t, 0.05 + i * 0.18, 0.4);
    if (k <= 0) return;
    const up = Math.sin(t * 3 + i * 1.7) * 8;
    sign(ctx, H, p.x + 6, GY - 300 + up - (i % 2) * 46, signs[i % signs.length], clamp(k), i);
    K.drawPerson(ctx, p.x, GY + 20, 1.05, { t, pose: 'stand', mood: t > tSorry && t < tSued ? 'neutral' : 'angry', hair: p.hair, hairStyle: p.hs, shirt: p.shirt, skin: p.skin, seed: i + 1, talk: t < tOff ? 0.4 : 0 });
  });
  // lawsuit folder flies from the group into the courthouse
  if (t > tSued + 0.3) {
    const u = clamp((t - tSued - 0.3) / 1.0), e = H.easeInOutCubic(u);
    const fx = lerp(260, 700, e), fy = lerp(GY - 330, GY - 80, e) - Math.sin(e * Math.PI) * 200;
    folder(ctx, H, fx, fy, u < 1 ? 1 : 0.8, (1 - e) * -0.4, P.doc2 || 'LAWSUIT');
    if (u >= 1) K.drawStamp(ctx, 740, 900, 0.5, { kind: 'check', text: P.filed || 'FILED', land: clamp((t - tSued - 1.3) / 0.45) });
  }
  label(487, 452, K.popIn(t, tSued + 0.2, 0.4), { text: P.filedBy || 'Filed by a writer', size: 24 });
}

// ---------------------------------------------------------------- money
function money(ctx, S) {
  const { H, K, t, D, ACC, label, at, P } = S;
  const { clamp, smooth } = H;
  const tPay = at(P.payCue, D * 0.2) - 0.2;
  const tEarn = at(P.earnCue, D * 0.6) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#1f2442', floor: '#151a33' });
  S.fitT();
  // values in $ millions: payV (agreed), capV (up to; 0 = no cap), earnV (what the tool earned); heights to scale
  const PAYV = P.payV == null ? 2 : +P.payV, CAPV = P.capV == null ? 2.5 : +P.capV, EARNV = P.earnV == null ? 0.5 : +P.earnV;
  const TOP = Math.max(PAYV, CAPV, EARNV);
  const BASE = 970, MAXH = 380; // TOP = MAXH
  const scale = (v) => (v / TOP) * MAXH;
  label(487, 452, K.popIn(t, 0.1, 0.4), { text: P.parent || 'The company', size: 26, dot: true });
  // settlement column
  const LX = 290, CW = 190;
  const grow = smooth((t - tPay) / 2.6);
  const hS = scale(PAYV) * grow;
  coinColumn(ctx, H, LX, BASE, CW, hS, ACC, t);
  // dashed cap to $3.5M
  const capK = smooth((t - tPay - 2.6) / 0.5);
  if (capK > 0 && CAPV > PAYV) {
    ctx.save(); ctx.globalAlpha = capK; ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
    H.roundRect(ctx, LX - CW / 2, BASE - scale(CAPV), CW, scale(CAPV) - scale(PAYV), 10); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
  }
  if (t > tPay) {
    const v = PAYV * grow;
    const txt = capK > 0.5 ? (P.pay || (CAPV > PAYV ? `$${PAYV}M – $${CAPV}M` : `$${PAYV}M`)) : `$${v.toFixed(1)}M`;
    bigNum(ctx, H, LX, BASE - scale(Math.max(PAYV, CAPV)) - 34, txt, '#ffffff', 52);
    label(LX, BASE + 56, 1, { text: P.payNote || 'agreed to pay', size: 24, accent: true });
  }
  // tool earned column
  const RX = 700;
  const g2 = smooth((t - tEarn) / 0.9);
  if (t > tEarn) {
    coinColumn(ctx, H, RX, BASE, CW, scale(EARNV) * g2, '#8fa0d8', t);
    bigNum(ctx, H, RX, BASE - scale(EARNV) * g2 - 30, P.earn && g2 >= 1 ? P.earn : (EARNV < 1 ? `$${Math.round(EARNV * 1000 * g2)}K` : `$${(EARNV * g2).toFixed(1)}M`), '#ffffff', 52);
    label(RX, BASE + 56, 1, { text: P.earnNote || 'tool earned, at most', size: 24 });
    label(RX, BASE - scale(EARNV) - 110, K.popIn(t, tEarn + 0.9, 0.4), { text: P.earnBy || "the company's estimate", size: 22 });
  }
  // robot clerk with a clipboard, between the columns
  K.drawRobot(ctx, 495, 1040, 0.8, { t, state: t > tEarn + 1 ? 'thinking' : 'working', seed: 9 });
  // coins raining into the settlement column while it grows
  if (t > tPay && t < tPay + 2.8) {
    for (let k = 0; k < 6; k++) {
      const ph = ((t - tPay) * 1.6 + k / 6) % 1;
      const x = LX - 60 + 120 * H.hash(k, 2), y = 430 + ph * (BASE - hS - 430);
      K.drawCoin(ctx, x, y, 0.6, { spin: t * 6 + k });
    }
  }
}

// ---------------------------------------------------------------- names
function names(ctx, S) {
  const { H, K, t, D, ACC, label, at, P } = S;
  const { clamp, smooth } = H;
  const tCount = at(P.countCue, D * 0.1) - 0.2;
  const tDied = at(P.diedCue, D * 0.4) - 0.3;
  const tYears = at(P.yearsCue, D * 0.65) - 0.6;
  const tAsk = at(P.askCue, D * 0.8) - 0.2;
  const tPay = at(P.payCue, D * 0.92) - 0.25;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 720 }]);
  K.world.office(ctx, { t, time: 'night' });
  S.fitT();
  // wall of tags
  const dim = smooth((t - tYears) / 0.6);
  const COLS = 6, ROWS = 6, TW = 118, TH = 62, GX = 132, GYp = 74, X0 = 487 - (COLS - 1) * GX / 2, Y0 = 565;
  const fill = clamp((t - tCount) / 2.2) * COLS * ROWS;
  ctx.save(); ctx.globalAlpha = 1 - 0.75 * dim;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const i = r * COLS + c, order = Math.floor(H.hash(i, 11) * COLS * ROWS);
    const k = clamp(fill - order);
    if (k <= 0) continue;
    const grey = t > tDied + H.hash(i, 5) * 0.6 && H.hash(i, 13) < 0.28;
    const s = Math.min(1.05, K.popIn(k * 0.4, 0, 0.4));
    nameTag(ctx, H, X0 + c * GX, Y0 + r * GYp, TW, TH, s, grey, i);
  }
  ctx.restore();
  // counter
  if (t > tCount) {
    const v = Math.round((P.countV == null ? 100000 : +P.countV) * smooth((t - tCount) / 2.0) / 1000) * 1000;
    const txt = (P.count && smooth((t - tCount) / 2.0) >= 1) ? P.count : v.toLocaleString('en-US');
    ctx.save(); ctx.globalAlpha = 1 - 0.6 * dim;
    H.roundRect(ctx, 487 - 250, 395, 500, 110, 24); ctx.fillStyle = 'rgba(8,10,24,0.92)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); H.roundRect(ctx, 487 - 250, 395, 500, 110, 24); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 58); ctx.fillStyle = ACC; ctx.fillText(txt, 487, 440);
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.fillText(P.countLabel || 'names used', 487, 486);
    ctx.restore();
  }
  const dp = K.popIn(t, tDied + 0.2, 0.4) * (1 - dim);
  if (dp > 0) label(487, 1030, dp, { text: P.died || 'most never asked', size: 26 });
  // 3-year rule card
  if (t > tYears) {
    const u = smooth((t - tYears) / 0.6);
    const cx = 487, cy = 700 + (1 - u) * 400;
    ctx.save(); ctx.globalAlpha = u;
    H.roundRect(ctx, cx - 300, cy - 200, 600, 420, 30); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    // calendar badge
    H.roundRect(ctx, cx - 260, cy - 165, 160, 150, 18); ctx.fillStyle = ACC; ctx.fill();
    H.roundRect(ctx, cx - 260, cy - 165, 160, 40, 18); ctx.fillStyle = H.mixHex(ACC, '#000000', 0.35); ctx.fill(); ctx.fillRect(cx - 260, cy - 145, 160, 20);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#141829';
    ctx.font = H.font('display', 64); ctx.fillText(String(P.yearsN == null ? '3' : P.yearsN), cx - 180, cy - 65);
    ctx.font = H.font('ui', 22); ctx.fillText(P.years || 'YEARS', cx - 180, cy - 25);
    ctx.textAlign = 'left'; ctx.font = H.font('bold', 30); ctx.fillStyle = '#3b4672';
    const rl = P.rule || ['If anything like it', 'comes back:'];
    ctx.fillText(rl[0] || '', cx - 70, cy - 112);
    ctx.fillText(rl[1] || '', cx - 70, cy - 70);
    ctx.restore();
    const rows = [[P.ask || 'Ask first', tAsk], [P.offer || 'Offer to pay', tPay]];
    rows.forEach(([txt, tc], i) => {
      const ry = cy + 60 + i * 95;
      ctx.save(); ctx.globalAlpha = u;
      H.roundRect(ctx, cx - 250, ry - 38, 500, 76, 20); ctx.fillStyle = '#e3e8f4'; ctx.fill();
      ctx.font = H.font('display', 40); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(txt, cx - 160, ry + 2);
      ctx.restore();
      const k = K.popIn(t, tc, 0.4);
      if (k > 0) tick(ctx, H, cx - 205, ry, Math.min(1.1, k), ACC);
      if (i === 1 && k > 0) K.drawCoin(ctx, cx + 200, ry + 30, 0.85 * Math.min(1, k), { spin: t * 5 });
    });
  }
}

// ---------------------------------------------------------------- caveat
function caveat(ctx, S) {
  const { H, K, t, D, ACC, label, at, P } = S;
  const { clamp, smooth } = H;
  const tDeny = at(P.denyCue, 0.2) - 0.2;
  const tJudge = at(P.judgeCue, D * 0.45) - 0.4;
  const tFees = at(P.feesCue, D * 0.75) - 0.35;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 715 }]);
  K.world.courtroom(ctx, { t });
  S.fitT();
  // gavel hovering over the bench, not struck
  const hover = Math.sin(t * 2.4) * 0.08;
  K.drawGavel(ctx, 487, 650, 1.7, { hit: 0.05 + hover * 0.5 });
  label(487, 452, K.popIn(t, tDeny, 0.4), { text: P.deny || 'The company denies wrongdoing', size: 28, dot: true });
  // hourglass + awaiting pill
  const jk = K.popIn(t, tJudge, 0.45);
  if (jk > 0) {
    hourglass(ctx, H, 250, 800, Math.min(1.05, jk), t - tJudge, ACC);
    label(487, 540, jk, { text: P.judge || "Still needs a judge's approval", size: 30, accent: true });
  }
  // coin pot with a fees slice lifting out
  const PX = 690, PY = 880;
  pot(ctx, H, K, PX, PY, 1.0, t, P.potLabel || 'SETTLEMENT');
  const fk = smooth((t - tFees) / 0.7);
  if (fk > 0) {
    ctx.save(); ctx.translate(PX + 40 + 60 * fk, PY - 120 - 30 * fk);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 / 3); ctx.closePath();
    ctx.fillStyle = ACC; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#141829'; ctx.stroke();
    ctx.restore();
    label(PX + 90, 640, K.popIn(t, tFees + 0.3, 0.4), { text: P.fees || "Lawyers' fees first", size: 24 });
  }
}

// ---------------------------------------------------------------- helpers
// tip card: an editing tip with a blank grey avatar, a blank name bar (no real name), a role word and an AI chip
function tipCard(ctx, H, x, y, s, o) {
  const W = o.w || 440, PAD = 22, c = !!o.compact;
  const Hh = c ? 172 : 230, AR = c ? 26 : 34, tipY = c ? 112 : 148, tipSz = c ? 32 : 38, lineY = c ? 156 : 196, sigY = c ? 148 : 186, amp = c ? 8 : 12;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; H.roundRect(ctx, -W / 2 + 6, 10, W, Hh, 24); ctx.fill();
  H.roundRect(ctx, -W / 2, 0, W, Hh, 24); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = o.acc; H.roundRect(ctx, -W / 2, 0, W, Hh, 24); ctx.stroke();
  // avatar: generic silhouette (no face, no likeness)
  const ax = -W / 2 + PAD + AR, ay = PAD + AR;
  ctx.beginPath(); ctx.arc(ax, ay, AR, 0, Math.PI * 2); ctx.fillStyle = '#d7dbe8'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(ax, ay, AR, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#9aa3bd'; ctx.beginPath(); ctx.arc(ax, ay - AR * 0.18, AR * 0.38, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(ax, ay + AR * 0.88, AR * 0.7, AR * 0.53, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // blank name bar + role word
  H.roundRect(ctx, ax + AR + 14, ay - AR * 0.75, c ? 120 : 150, c ? 16 : 18, 9); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.font = H.font('ui', c ? 22 : 24); ctx.fillStyle = '#6a7290'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(o.role || 'Expert', ax + AR + 14, ay + AR * 0.4);
  if (o.ai) {
    H.roundRect(ctx, W / 2 - PAD - 62, PAD + 4, 62, 34, 17); ctx.fillStyle = o.acc; ctx.fill();
    ctx.font = H.font('display', 20); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.fillText('AI', W / 2 - PAD - 31, PAD + 22);
  }
  const f = H.fitText(ctx, o.tip || 'Tighten the opening.', 'display', tipSz, 22, W - 2 * PAD);
  ctx.font = f.font; ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(f.text, -W / 2 + PAD, tipY);
  // signature line + scribble (no letters)
  ctx.fillStyle = '#c3c8d8'; ctx.fillRect(-W / 2 + PAD, lineY, 250, 3);
  if (o.sign > 0) {
    const pts = [];
    for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([-W / 2 + PAD + 6 + u * 240, sigY - Math.sin(u * 14) * amp * (1 - u * 0.4) - Math.sin(u * 5) * amp * 0.5]); }
    const n = Math.max(2, Math.floor(pts.length * Math.min(1, o.sign)));
    ctx.strokeStyle = '#2d4fb0'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
  }
  ctx.restore();
}

function pen(ctx, H, x, y, s, acc) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.6); ctx.scale(s, s);
  H.roundRect(ctx, -9, -120, 18, 100, 8); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.fillStyle = acc; ctx.fillRect(-9, -120, 18, 16);
  ctx.beginPath(); ctx.moveTo(-9, -20); ctx.lineTo(9, -20); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = '#d8dbe6'; ctx.fill();
  ctx.restore();
}

function toggle(ctx, H, x, y, off, acc, text) {
  ctx.save(); ctx.translate(x, y);
  H.roundRect(ctx, -120, -70, 240, 150, 22); ctx.fillStyle = 'rgba(8,10,24,0.92)'; ctx.fill();
  ctx.font = H.font('ui', 22); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, -40);
  const on = 1 - off;
  H.roundRect(ctx, -70, -8, 140, 64, 32); ctx.fillStyle = H.mixHex('#5a6078', acc, on); ctx.fill();
  ctx.beginPath(); ctx.arc(-38 + 76 * on, 24, 26, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.restore();
}

function sign(ctx, H, x, y, text, k, i) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((i - 1) * 0.06); ctx.scale(k, k);
  ctx.fillStyle = '#8a6a48'; ctx.fillRect(-5, 0, 10, 150);
  H.roundRect(ctx, -70, -70, 140, 80, 10); ctx.fillStyle = '#f2efe6'; ctx.fill();
  const f = H.fitText(ctx, text, 'display', 26, 16, 124); ctx.font = f.font; ctx.fillStyle = '#c0392b';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, -30);
  ctx.restore();
}

function folder(ctx, H, x, y, s, rot, text) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -70, -60, 56, 20, 6); ctx.fillStyle = '#c9a25a'; ctx.fill();
  H.roundRect(ctx, -80, -48, 160, 108, 10); ctx.fillStyle = '#e2bd6e'; ctx.fill();
  ctx.fillStyle = '#f4f1e8'; ctx.fillRect(-64, -40, 128, 14);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 22); ctx.fillStyle = '#3a2a12'; ctx.fillText(text, 0, 14);
  ctx.restore();
}

// Generic courthouse: steps, four columns, blank pediment with a simple balance emblem (no seal, no lettering).
function courthouse(ctx, H, K, x, gy, s, acc) {
  const rr = (x0, y0, w, h, r, c) => { H.roundRect(ctx, x0, y0, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 380);
  rr(-190, -30, 380, 30, 4, '#b9b4c8'); rr(-170, -56, 340, 28, 4, '#cdc8da');
  rr(-160, -330, 320, 278, 4, '#8a86a3');
  for (const cx of [-120, -40, 40, 120]) { rr(cx - 18, -320, 36, 266, 6, '#e6e1ef'); ctx.fillStyle = '#c9c4d6'; ctx.fillRect(cx + 4, -318, 14, 262); }
  rr(-30, -150, 60, 96, 6, '#2a2f45');
  rr(-180, -352, 360, 26, 4, '#d8d3e4');
  ctx.beginPath(); ctx.moveTo(-190, -352); ctx.lineTo(0, -450); ctx.lineTo(190, -352); ctx.closePath(); ctx.fillStyle = '#e6e1ef'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-150, -362); ctx.lineTo(0, -436); ctx.lineTo(150, -362); ctx.closePath(); ctx.fillStyle = '#cdc8da'; ctx.fill();
  ctx.strokeStyle = acc; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -372); ctx.moveTo(-34, -408); ctx.lineTo(34, -408); ctx.moveTo(-14, -372); ctx.lineTo(14, -372); ctx.stroke();
  for (const dx of [-34, 34]) { ctx.beginPath(); ctx.arc(dx, -392, 10, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
}

function coinColumn(ctx, H, x, base, w, h, col, t) {
  if (h <= 1) return;
  ctx.save();
  H.roundRect(ctx, x - w / 2, base - h, w, h, 12); ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = H.mixHex(col, '#000000', 0.25);
  for (let y = base - 22; y > base - h + 6; y -= 26) ctx.fillRect(x - w / 2 + 8, y, w - 16, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x - w / 2 + 14, base - h + 8, 16, Math.max(0, h - 16));
  ctx.restore();
}

function bigNum(ctx, H, x, y, text, col, size) {
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const f = H.fitText(ctx, text, 'display', size, 28, 330); ctx.font = f.font;
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(8,10,24,0.85)'; ctx.strokeText(f.text, x, y);
  ctx.fillStyle = col; ctx.fillText(f.text, x, y);
  ctx.restore();
}

function nameTag(ctx, H, x, y, w, h, s, grey, i) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= grey ? 0.45 : 1;
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 10); ctx.fillStyle = grey ? '#7d8296' : '#f4f6fb'; ctx.fill();
  H.roundRect(ctx, -w / 2, -h / 2, w, 18, 9); ctx.fillStyle = grey ? '#5d6174' : '#5b6aa8'; ctx.fill(); ctx.fillRect(-w / 2, -h / 2 + 9, w, 9);
  ctx.beginPath(); ctx.arc(-w / 2 + 22, 9, 12, 0, Math.PI * 2); ctx.fillStyle = grey ? '#9a9fb0' : '#c9cedd'; ctx.fill();
  H.roundRect(ctx, -w / 2 + 42, 2, 40 + 22 * H.hash(i, 9), 10, 5); ctx.fillStyle = grey ? '#9a9fb0' : '#2b3150'; ctx.fill();
  ctx.restore();
}

function tick(ctx, H, x, y, k, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fillStyle = acc; ctx.fill();
  ctx.strokeStyle = '#141829'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-12, 1); ctx.lineTo(-3, 11); ctx.lineTo(14, -10); ctx.stroke();
  ctx.restore();
}

function hourglass(ctx, H, x, y, k, tt, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const flip = Math.floor(Math.max(0, tt) / 2.5) % 2 ? Math.PI : 0;
  ctx.rotate(flip * 0); // stays upright; sand runs
  ctx.fillStyle = '#7d5841'; H.roundRect(ctx, -60, -150, 120, 18, 8); ctx.fill(); H.roundRect(ctx, -60, 0, 120, 18, 8); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-46, -132); ctx.lineTo(46, -132); ctx.lineTo(6, -66); ctx.lineTo(46, 0); ctx.lineTo(-46, 0); ctx.lineTo(-6, -66); ctx.closePath();
  ctx.fillStyle = 'rgba(220,230,255,0.35)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#dfe6ff'; ctx.stroke();
  const u = H.clamp((Math.max(0, tt) % 5) / 5);
  ctx.fillStyle = acc;
  const topH = 50 * (1 - u); ctx.beginPath(); ctx.moveTo(-6 - topH * 0.7, -66 - topH); ctx.lineTo(6 + topH * 0.7, -66 - topH); ctx.lineTo(0, -66); ctx.closePath(); ctx.fill();
  const botH = 50 * u; ctx.beginPath(); ctx.moveTo(-46 + (50 - botH) * 0.0, 0); ctx.lineTo(46, 0); ctx.lineTo(46 - 0.8 * botH * 0 + 0, 0 - botH * 0.0); ctx.lineTo(botH * 0.8, -botH); ctx.lineTo(-botH * 0.8, -botH); ctx.closePath(); ctx.fill();
  ctx.fillRect(-2, -66, 4, 66 - botH);
  ctx.restore();
}

function pot(ctx, H, K, x, y, s, t, potLabel) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 20, 260);
  for (let i = 0; i < 7; i++) K.drawCoin(ctx, -80 + i * 27, -88 - Math.abs(Math.sin(i * 1.3)) * 18, 0.7, { spin: t * 2 + i });
  ctx.beginPath(); ctx.moveTo(-120, -90); ctx.quadraticCurveTo(-130, 20, -60, 20); ctx.lineTo(60, 20); ctx.quadraticCurveTo(130, 20, 120, -90); ctx.closePath();
  ctx.fillStyle = '#3d4466'; ctx.fill();
  H.roundRect(ctx, -132, -104, 264, 26, 12); ctx.fillStyle = '#545c86'; ctx.fill();
  ctx.font = H.font('ui', 22); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(potLabel, 0, -30);
  ctx.restore();
}
