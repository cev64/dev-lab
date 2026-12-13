// Scene "closed-hearing" (full frame; best as a 2-beat span, works in one beat). A generic closed-door committee room
// (wood panels, raised dais, no seals, no flags). Four generic cartoon lawmakers sit behind the dais; a generic
// cartoon witness (kit person in a plain blue shirt, NEVER a likeness) sits at a witness table with a microphone and a
// text nameplate `witness`. First used 2026-12-13 (a chip CEO before a House committee, behind closed doors).
// beat 1: a `closed` lamp lights (closedCue); the `committee` pill pops; the witness's own words appear as text only:
//         an optional short `phrase` pill (phraseCue), then an optional verbatim `quote` card with `by` attribution
//         (quoteCue). The witness never lip-syncs (the narrator reads the quote).
// beat 2: the quote card leaves; a plan pops by the witness (a chip with a location pin + `plan` pill, planCue;
//         plan: "" = none); optional wall clock + `hours` pill (hoursCue; only when hoursCue is given); lawmakers turn
//         unhappy + `unmoved` pill (unmovedCue); an optional second verbatim quote card `quote2` / `by2` (quote2Cue).
// Fits: hearings, testimony, closed-door briefings, apologies before lawmakers.
// Defaults are neutral placeholders; quotes and phrase default off (pass verbatim, attributed words only).
// params: committee ("Committee"), closed ("CLOSED SESSION"), witness ("Witness"), phrase, quote, by, plan, unmoved,
//         hours, quote2, by2; cues (narration words, "word#n" or scene seconds; else fractions of the scene):
//         closedCue, phraseCue, quoteCue, planCue, hoursCue, unmovedCue, quote2Cue. Pills fitted and clamped to the
//         stage (x 60-915).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic, roundRect, rgba } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const pill = (x, y, k, text, o = {}) => {
    if (k <= 0) return;
    text = String(text); let size = o.size || 30;
    const wOf = (sz) => { ctx.save(); ctx.font = K.font.ui(sz); const w = ctx.measureText(text).width + sz * 1.6 + (o.dot ? sz * 0.8 : 0); ctx.restore(); return w; };
    let w = wOf(size); while (size > 18 && w > 815) { size -= 2; w = wOf(size); }
    x = Math.max(80 + w / 2, Math.min(895 - w / 2, x));
    K.drawLabel(ctx, x, y, Math.min(1.08, k), Object.assign({}, o, { text, size }));
  };
  const B2 = info.beats && info.beats[1] ? info.beats[1].t0 : D * 0.55;
  const tClosed = at(P.closedCue, B2 * 0.6) - 0.2;
  const tPhrase = at(P.phraseCue, B2 * 0.2) - 0.3;
  const tQuote = at(P.quoteCue, B2 * 0.7) - 0.9;
  const tPlan = at(P.planCue, B2 + 1) - 0.4;
  const tUn = at(P.unmovedCue, B2 + (D - B2) * 0.45) - 0.4;
  const tQ2raw = at(P.quote2Cue, B2 + (D - B2) * 0.75) - 1.0;
  const hasQ1 = !!P.quote, hasQ2 = !!P.quote2, hasPh = !!P.phrase;
  const tQ2 = hasQ2 ? tQ2raw : Infinity;
  const tHours = P.hoursCue ? at(P.hoursCue, B2 + 0.3) - 0.4 : Infinity;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: B2, zoom: 1.03, x: 487, y: 750 }, { t: D, zoom: 1.02, x: 487, y: 745 }]);

  // ---- room: wood panels, floor
  const wg = ctx.createLinearGradient(0, 0, 0, 900); wg.addColorStop(0, '#2e2030'); wg.addColorStop(1, '#4a3328');
  ctx.fillStyle = wg; ctx.fillRect(0, 0, 1080, 900);
  for (let i = 0; i < 6; i++) { roundRect(ctx, 20 + i * 180, 360, 150, 300, 10); ctx.fillStyle = '#553a2d'; ctx.fill(); roundRect(ctx, 34 + i * 180, 374, 122, 272, 6); ctx.fillStyle = '#4a3328'; ctx.fill(); }
  const fg = ctx.createLinearGradient(0, 900, 0, 1920); fg.addColorStop(0, '#2a2036'); fg.addColorStop(1, '#120d18');
  ctx.fillStyle = fg; ctx.fillRect(0, 900, 1080, 1020);
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(0, 900, 1080, 4);

  // ---- CLOSED SESSION lamp on the wall, centre
  const lit = clamp((t - tClosed) / 0.25);
  roundRect(ctx, 370, 572, 240, 52, 10); ctx.fillStyle = '#1a1220'; ctx.fill();
  if (lit > 0) K.glow(ctx, 490, 598, 170, '#ff6b5e', 0.28 * lit + 0.05 * lit * Math.sin(t * 4));
  const closedT = H.fitText(ctx, String(P.closed || 'CLOSED SESSION'), 'display', 24, 16, 236); ctx.font = closedT.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = H.mixHex('#5a4048', '#ff8a7e', lit); ctx.fillText(closedT.text, 490, 599);

  // ---- lawmakers behind the dais (generic cartoons)
  const unhappy = t > tUn;
  const LM = [
    { x: 165, skin: 0, hair: 1, hs: 'short', shirt: '#6f86e0' },
    { x: 320, skin: 3, hair: 0, hs: 'curly', shirt: '#a08be0' },
    { x: 660, skin: 1, hair: 3, hs: 'bun', shirt: '#e8786a' },
    { x: 815, skin: 2, hair: 4, hs: 'long', shirt: '#4fb3a6' },
  ];
  LM.forEach((m, i) => {
    const mood = unhappy ? (i % 2 ? 'angry' : 'worried') : 'neutral';
    const pose = unhappy && i === 1 ? 'shrug' : 'stand';
    K.drawPerson(ctx, m.x, 770, 0.9, { t, pose, skin: m.skin, hair: m.hair, hairStyle: m.hs, shirt: m.shirt, mood, seed: 20 + i, look: (640 - m.x) / 700 });
  });
  // dais
  roundRect(ctx, 70, 640, 840, 30, 10); ctx.fillStyle = '#7d5841'; ctx.fill();
  roundRect(ctx, 85, 668, 810, 110, 8); ctx.fillStyle = '#6b4a36'; ctx.fill();
  for (let i = 0; i < 4; i++) { roundRect(ctx, LM[i].x - 50, 690, 100, 26, 4); ctx.fillStyle = '#d9cfb8'; ctx.fill(); }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#5a3d2c'; ctx.fillRect(110 + i * 205, 730, 150, 6); }
  pill(320, 760, K.popIn(t, 0.2), P.committee || 'Committee', { size: 24, dot: true });

  // ---- witness table + generic witness (seated, facing us)
  const WX = 660;
  K.drawPerson(ctx, WX, 1040, 1.4, { t, pose: 'sit', seat: true, skin: 1, hair: 1, hairStyle: 'short', shirt: '#7fa6d9', mood: (hasQ1 || hasPh ? t > tPhrase : t > tUn) ? 'worried' : 'neutral', seed: 31, look: -0.25 });
  roundRect(ctx, 470, 905, 400, 26, 8); ctx.fillStyle = '#7d5841'; ctx.fill();
  roundRect(ctx, 485, 929, 370, 110, 6); ctx.fillStyle = '#5f412f'; ctx.fill();
  // microphone
  ctx.strokeStyle = '#1b1c2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, 905); ctx.lineTo(585, 840); ctx.stroke();
  roundRect(ctx, 575, 812, 26, 40, 12); ctx.fillStyle = '#2a2c3e'; ctx.fill();
  ctx.beginPath(); ctx.arc(560, 908, 14, Math.PI, 0); ctx.fillStyle = '#2a2c3e'; ctx.fill();
  // nameplate (text only)
  roundRect(ctx, 690, 945, 150, 40, 6); ctx.fillStyle = '#e8e2d2'; ctx.fill();
  const witT = H.fitText(ctx, String(P.witness || 'Witness'), 'ui', 22, 14, 140); ctx.font = witT.font; ctx.fillStyle = '#2a2030'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(witT.text, 765, 966);
  // a glass of water
  roundRect(ctx, 510, 868, 26, 38, 4); ctx.fillStyle = 'rgba(190,220,255,0.35)'; ctx.fill();

  // ---- beat 1: phrase pill, then the verbatim quote card
  const q1out = clamp((t - (B2 - 0.1)) / 0.35);
  const phraseK = hasPh ? K.popIn(t, tPhrase, 0.4) * (hasQ1 ? 1 - clamp((t - tQuote) / 0.3) : 1 - clamp((t - (B2 - 0.1)) / 0.35)) : 0;
  if (hasPh) pill(487, 470, phraseK, P.phrase, { size: 30, accent: true });
  function quoteCard(k, out, text, by) {
    if (k <= 0 || out >= 1) return;
    ctx.save(); ctx.globalAlpha = 1 - out;
    ctx.translate(487, 478 - out * 40); const s = Math.min(1.04, 0.7 + 0.3 * k); ctx.scale(s, s);
    const lines = H.wrap(ctx, text, 'display', 40, 630);
    const h = 40 + lines.length * 48 + 44;
    roundRect(ctx, -355, -h / 2, 710, h, 26); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    roundRect(ctx, -355, -h / 2, 12, h, 6); ctx.fillStyle = ACC; ctx.fill();
    ctx.font = H.font('display', 40); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    lines.forEach((ln, i) => ctx.fillText(ln, -320, -h / 2 + 30 + 38 + i * 48));
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#4a5578';
    ctx.fillText(by, -320, h / 2 - 22);
    ctx.restore();
  }
  if (hasQ1) quoteCard(K.popIn(t, tQuote, 0.45), q1out, String(P.quote), String(P.by || 'The witness'));

  // ---- beat 2: tracking plan, unmoved lawmakers, second quote
  const pk = P.plan === '' ? 0 : K.popIn(t, tPlan, 0.45) * (1 - clamp((t - Math.min(tQ2, tHours)) / 0.3));
  if (pk > 0) {
    // chip with a location pin, hovering left of the witness
    ctx.save(); ctx.translate(330, 880 + Math.sin(t * 2) * 5); ctx.scale(pk, pk);
    roundRect(ctx, -46, -46, 92, 92, 12); ctx.fillStyle = '#0d1022'; ctx.fill();
    roundRect(ctx, -30, -30, 60, 60, 8); ctx.fillStyle = ACC; ctx.fill();
    ctx.fillStyle = ACC; for (let i = 0; i < 4; i++) { ctx.fillRect(-27 + i * 16, -58, 6, 10); ctx.fillRect(-27 + i * 16, 48, 6, 10); }
    // pin
    ctx.translate(40, -70);
    ctx.beginPath(); ctx.arc(0, -20, 22, Math.PI, 0); ctx.lineTo(0, 22); ctx.closePath(); ctx.fillStyle = '#ff6b5e'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -20, 8, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    for (let r = 0; r < 2; r++) { const ph = ((t * 0.8 + r * 0.5) % 1); ctx.beginPath(); ctx.ellipse(0, 24, 20 + 40 * ph, 6 + 12 * ph, 0, 0, Math.PI * 2); ctx.strokeStyle = H.rgba('#ff6b5e', 0.6 * (1 - ph)); ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  }
  pill(487, 505, pk, P.plan || 'The plan: new safeguards', { size: 28, dot: true });
  pill(230, 500, K.popIn(t, tUn, 0.4) * (1 - clamp((t - tQ2) / 0.3)), P.unmoved || 'Lawmakers: not convinced', { size: 26, accent: true });
  if (hasQ2) quoteCard(K.popIn(t, tQ2, 0.45), 0, String(P.quote2), String(P.by2 || 'A committee member'));
  // optional: a wall clock that races through the session + an hours pill (hoursCue)
  const hk = K.popIn(t, tHours, 0.45);
  if (hk > 0) {
    ctx.save(); ctx.translate(490, 512); ctx.scale(hk * 0.7, hk * 0.7);
    ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.fillStyle = '#f4f1ea'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#2a2030'; ctx.stroke();
    const spin = clamp((t - tHours) / 1.6);
    const a1 = -Math.PI / 2 + spin * Math.PI * 2 * 3, a2 = -Math.PI / 2 + spin * Math.PI * 2 * 0.25;
    ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a1) * 40, Math.sin(a1) * 40); ctx.stroke();
    ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a2) * 26, Math.sin(a2) * 26); ctx.stroke();
    ctx.restore();
  }
  pill(760, 500, hk, P.hours || 'Hours of questions', { size: 26, dot: true });
  ctx.restore();
}
