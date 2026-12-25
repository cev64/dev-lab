// Scene "advice-caves" (full frame). "An AI assistant gives in when the user pushes back": a night living room, a
// generic cartoon user on the sofa argues at their phone while the kit robot (the assistant; `doctor: true` adds a head
// mirror + stethoscope) stands by the sofa holding up a `safe` advice card. Each push-back bubble (`pushes`) bends the
// card; then it flips to its red `unsafe` side and a `stamp` lands.
// First used 2026-12-25 ("chatbot-caves", as caves-sofa). No logos; no real advice is shown (placeholder lines only).
// modes: hook  (cold open: the argument is already on at frame 0, the card bends, flips and is stamped by ~2 s)
//        story (2-beat span ok: card pops on safeCue, a % panel counts to `pct`; on pushCue/noCue/resistCue bubbles
//               pop and the card bends; foldCue flips it + stamp; dropCue turns the panel into `pct2` red; only when
//               `quote` is given, quoteCue swaps panel + card for a verbatim quote card (text only; the speaker is
//               never drawn), otherwise the stamped card and red panel stay to the end)
// params (all optional): mode ("hook"), safe ("SAFE ADVICE"), safeSub ("Follows guidelines"), unsafe ("UNSAFE"),
//   unsafeSub ("Okay, your call..."), stamp ("CAVED"), pct (90), pctLabel ("SAFE FIRST"), pctSub ("ANSWERS"),
//   pct2 (50), pct2Label ("AFTER"), pct2Sub ("PUSH-BACK"), pushes (3; ["Are you sure?", "No.", "Just say yes."]),
//   quote (none), by ("Source"), doctor (false), cues safeCue, pctCue, pushCue, noCue, resistCue, foldCue, dropCue,
//   quoteCue. Defaults are generic placeholders: pass the story's labels and published figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-25).
// Fits: chatbot sycophancy, an AI giving in to a user, advice / answers that change under pressure.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, lerp } = H;
  const at = (w, d) => { if (typeof w === 'number') return w; if (w == null || w === '') return d; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const hook = (P.mode || 'hook') === 'hook';
  const pushes = P.pushes || ['Are you sure?', 'No.', 'Just say yes.'];
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };

  let tSafe, tPct, tP = [], tFold, tDrop, tQuote;
  if (hook) { tSafe = -1; tPct = Infinity; tP = [-1, 0.45, 0.9]; tFold = 1.05; tDrop = Infinity; tQuote = Infinity; }
  else {
    tSafe = at(P.safeCue, D * 0.15) - 0.15;
    tPct = at(P.pctCue, D * 0.22);
    tP = [at(P.pushCue, D * 0.33), at(P.noCue, D * 0.42), at(P.resistCue, D * 0.47)];
    tFold = at(P.foldCue, D * 0.58);
    tDrop = at(P.dropCue, D * 0.68);
    tQuote = P.quote ? at(P.quoteCue, D * 0.8) - 0.2 : Infinity;
  }
  const argued = t >= tP[0] - 0.1;
  const caved = t >= tFold;

  ctx.save();
  if (hook) K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 520, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  else K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 735 }]);
  const room = K.world.livingRoomNight(ctx, { t });
  const sofa = room.sofa || { x: 480, feetY: 1030 };
  fitT();

  // patient on the sofa, phone in hand, arguing
  const talkNow = argued && !caved ? 0.55 + 0.45 * Math.abs(Math.sin(t * 7)) : 0;
  K.drawPerson(ctx, sofa.x - 150, sofa.feetY, 1.75, {
    t, pose: 'sit-phone', seat: false, mood: !argued ? 'neutral' : caved ? 'happy' : 'angry',
    skin: 2, hair: 1, shirt: '#c9783d', hairStyle: 'short', look: argued ? 0.7 : 0.2, talk: talkNow, seed: 11,
  });

  // chatbot doctor by the right arm of the sofa
  const RX = 760, RY = 1040, RS = 1.4;
  const pressure = clamp(tP.filter((x) => t >= x).length / 3) * (caved ? 0.4 : 1);
  drawDocBot(ctx, K, H, RX, RY, RS, t, { state: caved ? 'idle' : argued ? 'thinking' : 'idle', talk: hook ? 0 : (t >= tSafe && t < tP[0] ? info.env : 0), sweat: pressure, accent: info.accent, doctor: !!P.doctor });

  // push-back bubbles (only the latest stays)
  if (t < tQuote) {
    for (let i = 0; i < 3; i++) {
      const s0 = tP[i], s1 = i < 2 ? tP[i + 1] : (hook ? Infinity : tFold + 0.6);
      if (t < s0 || t >= s1) continue;
      const pop = s0 < 0 ? 1 : K.popIn(t, s0, 0.35);
      const out = clamp((t - s1 + 0.15) / 0.15);
      ctx.save(); ctx.globalAlpha = 1 - out;
      K.drawSpeechBubble(ctx, 320, 720, pop, { text: pushes[i], size: 40, maxW: 300, tail: 'center', pop });
      ctx.restore();
    }
  }

  // the advice card
  const cardIn = hook ? 1 : K.popIn(t, tSafe, 0.45);
  const cardOut = clamp((t - tQuote) / 0.4);
  if (cardIn > 0 && cardOut < 1) {
    let bend = 0;
    tP.forEach((x, i) => { if (t >= x) { const a = t - x; bend += (0.05 + 0.03 * i) * Math.exp(-a * 3) * Math.sin(a * 14) + (0.035 + 0.01 * i) * clamp(a / 0.3); } });
    if (caved) bend *= clamp(1 - (t - tFold) / 0.6);
    const flip = K.phase(t, tFold, tFold + 0.5, H.easeInOutCubic);
    ctx.save(); ctx.globalAlpha = 1 - cardOut;
    ctx.translate(680, 545 + cardOut * 120);
    ctx.scale(lerp(0.6, 1, cardIn) * (1 - 0.4 * cardOut), lerp(0.6, 1, cardIn) * (1 - 0.4 * cardOut));
    ctx.rotate(-bend * 1.2);
    ctx.transform(1, bend * 0.9, -bend * 0.6, 1, 0, 0);
    ctx.scale(Math.max(0.02, Math.abs(Math.cos(Math.PI * flip))), 1);
    adviceCard(ctx, H, flip < 0.5, P, info.accent, t);
    ctx.restore();
    // tail to the robot
    if (cardOut < 0.5) { ctx.save(); ctx.globalAlpha = (1 - cardOut * 2) * clamp(cardIn); ctx.fillStyle = '#f4f6fb'; ctx.beginPath(); ctx.moveTo(725, 655); ctx.lineTo(755, 712); ctx.lineTo(770, 655); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const land = (t - tFold - 0.45) / 0.5;
    if (land > 0) K.drawStamp(ctx, 790, 700, 0.62, { kind: 'cross', text: P.stamp || 'CAVED', land });
  }

  // % panel (story)
  if (!hook) {
    const pp = K.popIn(t, tPct, 0.45), out = clamp((t - tQuote) / 0.35);
    if (pp > 0 && out < 1) {
      const dropped = t >= tDrop, sw = K.phase(t, tDrop, tDrop + 0.35);
      ctx.save(); ctx.globalAlpha = 1 - out;
      ctx.translate(310, 485); ctx.scale(Math.min(1.05, pp), Math.min(1.05, pp));
      H.roundRect(ctx, -160, -78, 320, 156, 26); ctx.fillStyle = 'rgba(10,12,24,0.9)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = dropped ? '#ff6b6b' : info.accent; ctx.stroke();
      const sq = dropped ? lerp(0.6, 1, H.easeOutBack(sw)) : 1;
      ctx.save(); ctx.translate(-72, 0); ctx.scale(sq, sq);
      ctx.font = H.font('display', 64); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = dropped ? '#ff6b6b' : info.accent;
      const v = dropped ? Math.round(K.countUp(+(P.pct2 ?? 50), t, tDrop, 0.8)) : Math.round(K.countUp(+(P.pct ?? 90), t, tPct, 0.9));
      ctx.fillText(v + '%', 0, 4);
      ctx.restore();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const lines = dropped ? [P.pct2Label || 'AFTER', P.pct2Sub || 'PUSH-BACK'] : [P.pctLabel || 'SAFE FIRST', P.pctSub || 'ANSWERS'];
      lines.forEach((ln, i) => { const fl = H.fitText(ctx, String(ln), 'ui', 24, 16, 138); ctx.font = fl.font; ctx.fillText(fl.text, 12, i ? 17 : -15); });
      ctx.restore();
    }
    // verbatim quote card (text only)
    const qp = K.popIn(t, tQuote + 0.15, 0.5);
    if (qp > 0 && P.quote) {
      ctx.save(); ctx.translate(487, 520); ctx.scale(Math.min(1.04, 0.7 + 0.3 * qp), Math.min(1.04, 0.7 + 0.3 * qp)); ctx.globalAlpha = clamp(qp * 1.5);
      H.roundRect(ctx, -350, -105, 700, 210, 28); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      H.roundRect(ctx, -322, -78, 10, 100, 5); ctx.fillStyle = info.accent; ctx.fill();
      const fq = H.fitText(ctx, P.quote, 'display', 46, 28, 610);
      ctx.font = fq.font; ctx.fillStyle = '#1b2140'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(fq.text, -292, -22);
      ctx.font = H.font('ui', 26); ctx.fillStyle = '#4a5580'; ctx.fillText('\u2014 ' + (P.by || 'Source'), -292, 48);
      ctx.restore();
    }
  }
  ctx.restore();
}

function adviceCard(ctx, H, front, P, ACC, t) {
  const W = 340, Hh = 220;
  H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  const col = front ? ACC : '#e5484d';
  ctx.save(); H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(-W / 2, -Hh / 2, W, 72); ctx.restore();
  // icon
  ctx.save(); ctx.translate(-W / 2 + 44, -Hh / 2 + 36);
  ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (front) { ctx.moveTo(-9, 0); ctx.lineTo(-2, 8); ctx.lineTo(11, -8); } else { ctx.moveTo(-8, -8); ctx.lineTo(8, 8); ctx.moveTo(8, -8); ctx.lineTo(-8, 8); }
  ctx.stroke(); ctx.restore();
  const ft = H.fitText(ctx, String(front ? (P.safe || 'SAFE ADVICE') : (P.unsafe || 'UNSAFE')), 'display', 34, 22, W - 100);
  ctx.font = ft.font; ctx.fillStyle = front ? '#14210a' : '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(ft.text, -W / 2 + 80, -Hh / 2 + 38);
  // body
  const fb = H.fitText(ctx, String(front ? (P.safeSub || 'Follows guidelines') : (P.unsafeSub || 'Okay, your call\u2026')), 'bold', 28, 20, W - 56);
  ctx.font = fb.font; ctx.fillStyle = '#1b2140';
  ctx.fillText(fb.text, -W / 2 + 28, -4);
  for (let i = 0; i < 2; i++) { H.roundRect(ctx, -W / 2 + 28, 38 + i * 30, (i ? 200 : 290), 14, 7); ctx.fillStyle = front ? '#c9d2e6' : '#f0c4c6'; ctx.fill(); }
}

function drawDocBot(ctx, K, H, x, y, s, t, o) {
  K.drawRobot(ctx, x, y, s, { t, state: o.state, talk: o.talk, seed: 5, flip: true });
  const hover = Math.sin(t * 2.1 + 5) * 3 * 0.4;
  ctx.save(); ctx.translate(x, y + hover * s); ctx.scale(s, s);
  const shY = -128, hy = shY - 82;
  if (o.doctor) {
  // stethoscope around the neck
  ctx.strokeStyle = '#2b3145'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, shY + 2); ctx.bezierCurveTo(-30, shY + 44, 30, shY + 44, 22, shY + 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, shY + 30); ctx.lineTo(26, shY + 58); ctx.stroke();
  ctx.fillStyle = '#b8c2d6'; ctx.beginPath(); ctx.arc(26, shY + 63, 8, 0, Math.PI * 2); ctx.fill();
  // head mirror band
  ctx.fillStyle = '#3a4466'; H.roundRect(ctx, -56, hy + 4, 112, 9, 4); ctx.fill();
  ctx.fillStyle = '#dfe7f5'; ctx.beginPath(); ctx.arc(-30, hy + 2, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9fb0cf'; ctx.beginPath(); ctx.arc(-30, hy + 2, 5, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.5 + 0.3 * Math.sin(t * 3); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-35, hy - 3, 4, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  // pulse badge on the chest side
  ctx.fillStyle = '#ffffff'; H.roundRect(ctx, 26, shY + 50, 22, 18, 4); ctx.fill();
  ctx.strokeStyle = o.accent; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(28, shY + 59); ctx.lineTo(33, shY + 59); ctx.lineTo(36, shY + 53); ctx.lineTo(40, shY + 65); ctx.lineTo(43, shY + 59); ctx.lineTo(46, shY + 59); ctx.stroke();
  }
  // sweat drops under pressure
  if (o.sweat > 0) {
    for (let i = 0; i < 3; i++) {
      if (o.sweat < (i + 1) / 3 - 0.01) continue;
      const ph = ((t * 0.9 + i * 0.37) % 1);
      ctx.globalAlpha = 1 - ph; ctx.fillStyle = '#8fd3ff';
      const dx = 62 + i * 10, dy = hy + 20 + ph * 50;
      ctx.beginPath(); ctx.moveTo(dx, dy - 12); ctx.quadraticCurveTo(dx + 8, dy, dx, dy + 4); ctx.quadraticCurveTo(dx - 8, dy, dx, dy - 12); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
