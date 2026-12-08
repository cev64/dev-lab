// Scene "approve-desk" (full frame, library; promoted 2026-12-08; 2-beat span). A night studio office. A generic
// cartoon lead (kit person, never a real likeness) sits at a desk; a kit robot AI assistant floats on the right; a big
// parchment scroll stands on a stand between them. Fits "AI drafted it, one person signed it off, nobody else checked".
// beat 1: `role` pill (roleCue); a handful of small scrolls pop onto the desk + `handful` pill (handfulCue); on aiCue
//         the robot sends `suggest` bubbles that fly into the scroll and fill its rows in the accent colour + `aiText`
//         pill; on quoteCue a text-only quote panel (`quote`, `by`; verbatim + attributed, the speaker is never drawn)
//         types in at the top (empty `quote` = no panel).
// beat 2: the robot drifts out and a review station slides in on the right (two generic reviewers with magnifiers
//         under a `review` (REVIEW) sign); on finalCue the lead slams a `stamp` (APPROVED) on the scroll + `final`
//         pill; on approveCue the scroll rolls up and arcs straight past the review station into a `shipped`
//         (SHIPPED) crate + `counted` pill; on skipCue / eyesCue an `eyes` pill gets a red strike, reviewers shrug.
// Defaults are generic ("Director", "A few items", "Quote goes here." / "Speaker"); pass the story's wording exactly.
// Cue params are narration words ("word#n" = (n+1)th time) or seconds; without them fractions of the beats. Pills
// slide to stay inside x 160-815.
// params: role, handful, suggest [..], aiText, quote, by, final, counted, review, shipped, stamp, eyes,
//         cues: roleCue, handfulCue, aiCue, quoteCue, finalCue, approveCue, skipCue, eyesCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba, easeOutCubic, easeInOutCubic } = H;
  const RED = '#ff5a4e';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const b2 = info.beats && info.beats[1] ? info.beats[1].t0 : D * 0.56;
  const tRole = at(P.roleCue, Math.min(0.4, b2 * 0.04)) - 0.2, tHand = at(P.handfulCue, b2 * 0.27) - 0.2, tAI = at(P.aiCue, b2 * 0.45) - 0.2;
  const tQuote = at(P.quoteCue, b2 - 3) - 0.6;
  const tFinal = Math.max(b2 + 0.4, at(P.finalCue, b2 + 2.5) - 0.3), tApp = Math.max(tFinal + 0.8, at(P.approveCue, b2 + 4) - 0.1);
  const tSkip = Math.max(tApp + 1.2, at(P.skipCue, D - 2.5) - 0.3), tEyes = at(P.eyesCue, D - 1.2) - 0.3;
  const sw = clamp((t - b2 + 0.1) / 0.8), swE = easeInOutCubic(sw);   // beat-2 switch

  function pill(x, y, k, text, o = {}) {
    if (k <= 0.01 || text == null || String(text) === '') return;
    const size = o.size || 28;
    ctx.save();
    const f = H.fitText(ctx, String(text), o.kind || 'ui', size, 16, o.maxW || 640); ctx.font = f.font;
    const w = ctx.measureText(f.text).width + 48, h = size * 1.75;
    x = clamp(x, 160 + w / 2, Math.max(160 + w / 2, 815 - w / 2));
    ctx.translate(x, y); const s = Math.min(1.04, k); ctx.scale(s, s);
    roundRect(ctx, -w / 2, -h / 2, w, h, h / 2);
    ctx.fillStyle = o.solid ? (o.color || ACC) : 'rgba(10,12,24,0.92)'; ctx.fill();
    if (!o.solid) { ctx.lineWidth = 2.5; ctx.strokeStyle = o.color || ACC; ctx.stroke(); }
    ctx.fillStyle = o.solid ? '#14160a' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(f.text, 0, 2);
    if (o.strike > 0) { ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w / 2 + 10, 0); ctx.lineTo(-w / 2 + 10 + (w - 20) * clamp(o.strike), 0); ctx.stroke(); }
    ctx.restore();
  }
  function scroll(x, y, s, o = {}) { // standing parchment, anchor bottom-centre of the sheet
    const W = 250, Hh = 300, roll = clamp(o.roll || 0);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const hh = lerp(Hh, 26, roll);
    roundRect(ctx, -W / 2, -hh, W, hh, 6); ctx.fillStyle = '#f1e3c2'; ctx.fill();
    roundRect(ctx, -W / 2 - 12, -hh - 14, W + 24, 26, 13); ctx.fillStyle = '#b9925a'; ctx.fill();
    roundRect(ctx, -W / 2 - 12, -12, W + 24, 26, 13); ctx.fill();
    if (roll < 0.6) {
      ctx.save(); ctx.globalAlpha = 1 - roll / 0.6;
      for (let i = 0; i < 7; i++) {
        const yy = -Hh + 40 + i * 34, w = (i % 3 === 2 ? 0.6 : 0.88) * (W - 50);
        const fill = clamp((o.fill || 0) * 7 - i);
        ctx.fillStyle = '#8b7458'; roundRect(ctx, -W / 2 + 25, yy, w, 11, 5); ctx.fill();
        if (fill > 0) { ctx.fillStyle = H.mixHex(ACC, '#6b7d10', 0.25); roundRect(ctx, -W / 2 + 25, yy, w * fill, 11, 5); ctx.fill(); }
      }
      if (o.stamp > 0) K.drawStamp(ctx, 30, -60, 0.95, { kind: 'check', text: P.stamp || 'APPROVED', land: o.stamp });
      ctx.restore();
    }
    ctx.restore();
  }
  function magnifier(x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    ctx.lineCap = 'round'; ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(28, 28); ctx.lineTo(64, 64); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fillStyle = 'rgba(190,220,255,0.2)'; ctx.fill();
    ctx.lineWidth = 9; ctx.strokeStyle = '#d7dbe8'; ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: b2 - 0.2, zoom: 1.04, x: 470, y: 715 }, { t: b2 + 0.8, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 720 }]);
  if (t > tFinal && t < tFinal + 0.4) K.cameraShake(ctx, t, tFinal, 0.4, 8);
  K.world.office(ctx, { t, time: 'night' });

  // --- director at his desk (left)
  const DX = 255, FY = 1040;
  const stampDown = clamp((t - tFinal) / 0.25), stampUp = clamp((t - tFinal - 0.35) / 0.4);
  const pose = t < tAI ? 'sit-laptop' : t < b2 ? (t < tQuote ? 'sit-laptop' : 'sit') : (t > tSkip ? 'sit' : 'point');
  const mood = t < tQuote ? 'happy' : t < b2 ? 'worried' : t > tSkip ? 'worried' : 'neutral';
  K.drawPerson(ctx, DX, FY, 1.45, { t, pose, mood, look: 0.8, shirt: 1, hair: 2, hairStyle: 'short', skin: 0, seed: 5, typing: pose === 'sit-laptop' ? 1 : 0 });
  K.drawDesk(ctx, DX + 10, FY + 4, 1.1);
  K.drawLaptop(ctx, DX - 40, FY - 116, 0.7, { t, screen: 'chat', typing: t < tQuote ? 1 : 0 });
  K.props.mug(ctx, DX + 110, FY - 116, 0.8, t);
  // handful of small scrolls on the desk
  for (let i = 0; i < 4; i++) {
    const k = K.popIn(t, tHand + i * 0.12, 0.35); if (k <= 0) continue;
    ctx.save(); ctx.translate(DX + 40 + i * 22, FY - 120 - (i % 2) * 14); ctx.rotate(-0.3 + i * 0.15); ctx.scale(k, k);
    roundRect(ctx, -10, -34, 20, 68, 8); ctx.fillStyle = '#f1e3c2'; ctx.fill(); ctx.fillStyle = '#b9925a'; ctx.fillRect(-12, -36, 24, 8); ctx.fillRect(-12, 28, 24, 8);
    ctx.restore();
  }
  // --- the big scroll on its stand (centre); after approval it rolls and flies right
  const SX = 545, SY = 860;
  const fly = clamp((t - tApp - 0.4) / 1.4), flyE = easeInOutCubic(fly);
  const roll = clamp((t - tApp) / 0.4);
  // stand
  ctx.save(); ctx.strokeStyle = '#764d31'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(SX - 70, SY - 40); ctx.lineTo(SX - 100, FY); ctx.moveTo(SX + 70, SY - 40); ctx.lineTo(SX + 100, FY); ctx.moveTo(SX, SY); ctx.lineTo(SX, FY); ctx.stroke(); ctx.restore();
  K.shadow(ctx, SX, FY, 220);
  const fillK = clamp((t - tAI - 0.6) / 3.2);
  if (fly < 1) {
    const px = lerp(SX, 775, flyE), py = lerp(SY, 590, flyE) - Math.sin(fly * Math.PI) * 140;
    scroll(px, py, lerp(1, 0.55, flyE), { fill: fillK, stamp: (t - tFinal) / 0.7, roll, rot: fly * 0.6 });
  }
  // stamp in the director's hand coming down (beat 2)
  if (t > tFinal - 0.5 && t < tFinal + 0.8) {
    const yy = lerp(560, 760, stampDown) - stampUp * 220, xx = lerp(DX + 120, SX + 30, clamp((t - tFinal + 0.5) / 0.4));
    ctx.save(); ctx.globalAlpha = 1 - clamp((t - tFinal - 0.5) / 0.3);
    roundRect(ctx, xx - 16, yy - 90, 32, 70, 10); ctx.fillStyle = '#7a4a2a'; ctx.fill();
    roundRect(ctx, xx - 50, yy - 24, 100, 26, 6); ctx.fillStyle = '#3d4466'; ctx.fill();
    ctx.restore();
  }

  // --- robot assistant (right), leaves at beat 2
  const RX = lerp(785, 1150, swE), RY = 960;
  if (RX < 1100) {
    const talking = t > tAI && t < tAI + 3.4;
    K.drawRobot(ctx, RX, RY, 1.2, { t, state: talking ? 'working' : t > tQuote ? 'idle' : 'thinking', talk: talking ? 0.6 + 0.4 * Math.sin(t * 9) : 0, flip: true, seed: 4 });
    // suggestion bubbles flying robot -> scroll
    const sug = Array.isArray(P.suggest) && P.suggest.length ? P.suggest : ['Suggested phrasing'];
    for (let i = 0; i < 3; i++) {
      const t0 = tAI + i * 0.9, u = clamp((t - t0) / 1.1); if (u <= 0 || u >= 1) continue;
      const x = lerp(RX - 40, SX + 20, easeInOutCubic(u)), y = lerp(RY - 300, SY - 200 + i * 40, easeInOutCubic(u)) - Math.sin(u * Math.PI) * 60;
      ctx.save(); ctx.globalAlpha = u > 0.8 ? (1 - u) / 0.2 : 1;
      K.drawSpeechBubble(ctx, x, y, lerp(1, 0.6, u), { text: sug[i % sug.length], size: 26, tail: 'right', maxW: 260 });
      ctx.restore();
    }
  }
  // --- review station (right), slides in at beat 2
  if (sw > 0) {
    const ox = lerp(420, 0, swE);
    ctx.save(); ctx.translate(ox, 0);
    // sign
    roundRect(ctx, 610, 640, 220, 54, 12); ctx.fillStyle = '#2a3058'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke();
    ctx.letterSpacing = '3px'; const rf = H.fitText(ctx, P.review || 'REVIEW', 'ui', 28, 18, 190); ctx.font = rf.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(rf.text, 720, 668); ctx.letterSpacing = '0px';
    const shrug = t > tSkip;
    K.drawPerson(ctx, 690, FY, 1.15, { t, pose: shrug ? 'shrug' : 'stand', mood: shrug ? 'worried' : 'neutral', look: -0.6, shirt: 3, hair: 4, hairStyle: 'bun', skin: 2, seed: 11 });
    K.drawPerson(ctx, 830, FY, 1.15, { t, pose: shrug ? 'shrug' : 'stand', mood: shrug ? 'worried' : 'neutral', look: -0.8, shirt: 0, hair: 0, hairStyle: 'short', skin: 4, seed: 13, flip: true });
    if (!shrug) { magnifier(740, 800 + Math.sin(t * 3) * 6, 0.9, 0.3); magnifier(880, 800 + Math.sin(t * 3 + 1) * 6, 0.9, 0.3); }
    ctx.restore();
    // shipped crate (top right)
    const ck = K.popIn(t, tApp, 0.4);
    if (ck > 0) {
      ctx.save(); ctx.translate(775, 640); ctx.scale(ck, ck);
      roundRect(ctx, -70, -70, 140, 70, 8); ctx.fillStyle = '#8a5a34'; ctx.fill();
      ctx.fillStyle = '#6e4628'; ctx.fillRect(-70, -40, 140, 8);
      const sf = H.fitText(ctx, P.shipped || 'SHIPPED', 'ui', 22, 14, 130); ctx.font = sf.font; ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sf.text, 0, -54);
      ctx.restore();
    }
    // arc trail over the reviewers
    if (fly > 0 && fly < 1.2) {
      ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 5; ctx.strokeStyle = rgba(ACC, 0.7 * (1 - clamp((t - tApp - 2) / 0.6)));
      ctx.beginPath();
      for (let s = 0; s <= 30; s++) { const u = s / 30 * Math.min(1, fly); const px = lerp(SX, 775, easeInOutCubic(u)), py = lerp(SY - 150, 590, easeInOutCubic(u)) - Math.sin(u * Math.PI) * 140; s ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.stroke(); ctx.restore();
    }
  }

  // --- pills / panels (top band of the stage)
  const out1 = clamp((t - tQuote + 0.2) / 0.3);
  ctx.save(); ctx.globalAlpha = 1 - out1;
  pill(255, 505, K.popIn(t, tRole, 0.4), P.role || 'Director', { size: 28, solid: true });
  pill(600, 505, K.popIn(t, tHand, 0.4), P.handful || 'A few items', { size: 26 });
  pill(600, 585, K.popIn(t, tAI, 0.4), P.aiText == null ? 'AI suggests the words' : P.aiText, { size: 26, color: '#7fb8ff' });
  ctx.restore();
  // quote panel (beat 1 end), text only
  const qk = P.quote === '' ? 0 : K.popIn(t, tQuote, 0.45) * (1 - clamp((t - b2 + 0.3) / 0.4));
  if (qk > 0) {
    ctx.save(); ctx.translate(487, 560); const s = Math.min(1.03, qk); ctx.scale(s, s);
    const W = 720, X0 = -W / 2;
    const quote = '"' + String(P.quote || 'Quote goes here.') + '"';
    const lines = H.wrap(ctx, quote, 'display', 40, W - 70);
    const hgt = 40 + lines.length * 48 + 48;
    roundRect(ctx, X0, -hgt / 2, W, hgt, 22); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
    const nChars = Math.floor(clamp((t - tQuote - 0.2) / 1.4) * quote.length);
    let left = nChars;
    ctx.font = H.font('display', 40); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    lines.forEach((l, i) => { const part = l.slice(0, Math.max(0, left)); left -= l.length + 1; ctx.fillText(part, X0 + 35, -hgt / 2 + 26 + i * 48); });
    ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.fillText('— ' + String(P.by || 'Speaker'), X0 + 35, hgt / 2 - 46);
    ctx.restore();
  }
  // beat 2 pills
  const fk = K.popIn(t, tFinal + 0.2, 0.4), ak = K.popIn(t, tApp + 0.3, 0.4);
  pill(300, 505, fk * (1 - clamp((t - tSkip) / 0.3) * 0), P.final == null ? 'Sign-off is final' : P.final, { size: 26, solid: true });
  pill(640, 505, ak, P.counted == null ? 'Counted as reviewed' : P.counted, { size: 26 });
  const ek = K.popIn(t, tSkip, 0.4);
  pill(487, 590, ek, P.eyes || '2nd pair of eyes', { size: 30, color: RED, strike: (t - tEyes) / 0.5 });
  ctx.restore();
}
