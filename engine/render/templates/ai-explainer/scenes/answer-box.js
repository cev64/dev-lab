// Scene "answer-box" (full frame, 1 beat ~11-14 s). "An AI answer box swallows the sites' pages, and nobody clicks
// through": night living room, a generic cartoon person on the sofa holds a phone; a big phone-style chat panel floats
// on the right with a plain-text app name (`app`, no logo). On askCue the question (`ask`) types into a user bubble;
// on eatCue page cards fly from three small website cards (top left, text signs `sites`) into a purple answer box
// (`answerLabel`, sparkle glyph) that gulps them while its lines fill in, then a grey `linkRow` row. On clickCue a
// dashed "visit the site" path from the person to the first site card draws, then a cross lands on it (`noClick`
// pill). On numCue a dark stat card pops: `num` counts up with `numLabel` and a `numSrc` line (num "" = no card).
// First used 2026-12-25 ("meta-benefits"). Companies and sites are TEXT only; no logos, no readable article text.
// params (all optional): app ("Chat app"), ask ("What should I know?"), sites (3; ["SITE ONE", "SITE TWO",
//   "SITE THREE"]), answerLabel ("Answer"), linkRow ("No source link"; "" = hide), noClick ("No click"),
//   num ("10%"; a leading number counts up, e.g. "0.5%", "3x"), numLabel ("of answers"), numSrc ("Source"),
//   cues askCue, eatCue, clickCue, numCue. Defaults are generic placeholders: pass the story's names and published
//   figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-25).
// Fits: AI search / answer engines, zero-click answers, publishers losing traffic, chatbots summarising the web.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const tAsk = at(P.askCue, D * 0.08) - 0.15;
  const tEat = at(P.eatCue, D * 0.3) - 0.3;
  const tClick = at(P.clickCue, D * 0.5) - 0.2;
  const tNum = at(P.numCue, D * 0.72) - 0.2;
  const ask = String(P.ask || 'What should I know?');
  const sites = (P.sites || ['SITE ONE', 'SITE TWO', 'SITE THREE']).slice(0, 3);
  while (sites.length < 3) sites.push('SITE');
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const PURPLE = '#7b5cff';

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tNum, zoom: 1.03, x: 500, y: 720 }, { t: D, zoom: 1.05, x: 487, y: 740 }]);
  const room = K.world.livingRoomNight(ctx, { t });
  fitT();

  // person on the sofa (left), looking at the phone
  const PX = 300, PY = room.sofa ? room.sofa.feetY : 1030;
  K.drawPerson(ctx, PX, PY, 1.75, { t, pose: 'sit-phone', seat: false, mood: t > tNum ? 'neutral' : 'happy', shirt: 1, hair: 2, hairStyle: 'long', seed: 5 });

  // ---- website cards (top left)
  const SX = [150, 290, 430], SY = 480;
  sites.forEach((name, i) => {
    const k = K.popIn(t, 0.1 + i * 0.12, 0.4);
    if (k <= 0) return;
    const x = SX[i], y = SY + Math.sin(t * 1.3 + i) * 3;
    const dim = (t > tClick + 1.2 && i === 0 ? 0.55 : 1) * (1 - smooth((t - tNum) / 0.35));
    if (dim <= 0) return;
    ctx.save(); ctx.globalAlpha = dim; ctx.translate(x, y); ctx.scale(Math.min(1.04, k), Math.min(1.04, k));
    H.roundRect(ctx, -60, -46, 120, 104, 10); ctx.fillStyle = '#e9ecf5'; ctx.fill();
    H.roundRect(ctx, -60, -46, 120, 22, 10); ctx.fillStyle = '#3b4672'; ctx.fill(); ctx.fillRect(-60, -34, 120, 10);
    for (let d = 0; d < 3; d++) { ctx.beginPath(); ctx.arc(-48 + d * 11, -35, 3.5, 0, Math.PI * 2); ctx.fillStyle = '#c8cde0'; ctx.fill(); }
    ctx.fillStyle = '#1b2140'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const f = H.fitText(ctx, String(name), 'display', 22, 14, 106); ctx.font = f.font; ctx.fillText(f.text, 0, -6);
    ctx.fillStyle = '#b4bad0';
    for (let r = 0; r < 3; r++) ctx.fillRect(-46, 14 + r * 11, r === 2 ? 56 : 92, 5);
    ctx.restore();
  });

  // ---- phone chat panel (right)
  const X0 = 520, X1 = 850, Y0 = 560, Y1 = 960, W = X1 - X0;
  const pp = K.popIn(t, 0.0, 0.45);
  ctx.save();
  ctx.translate((X0 + X1) / 2, Y1); ctx.scale(Math.min(1.03, 0.75 + 0.25 * pp), Math.min(1.03, 0.75 + 0.25 * pp)); ctx.translate(-(X0 + X1) / 2, -Y1);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; H.roundRect(ctx, X0 + 8, Y0 + 12, W, Y1 - Y0, 36); ctx.fill();
  H.roundRect(ctx, X0, Y0, W, Y1 - Y0, 36); ctx.fillStyle = '#151a33'; ctx.fill();
  H.roundRect(ctx, X0 + 12, Y0 + 12, W - 24, Y1 - Y0 - 24, 28); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  // app header
  const fa = H.fitText(ctx, String(P.app || 'Chat app'), 'ui', 26, 18, W - 60);
  ctx.font = fa.font; ctx.fillStyle = '#1b2140'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(fa.text, (X0 + X1) / 2, Y0 + 44);
  ctx.fillStyle = '#d5d9e8'; ctx.fillRect(X0 + 24, Y0 + 66, W - 48, 2);
  // user bubble
  if (t > tAsk) {
    const shown = K.typewriter(ask, t, 28, tAsk).length;
    const lines = H.wrap(ctx, ask, 'bold', 24, W - 110);
    const bh = lines.length * 30 + 22, bx1 = X1 - 28, bw = W - 90;
    H.roundRect(ctx, bx1 - bw, Y0 + 84, bw, bh, 18); ctx.fillStyle = '#3b4672'; ctx.fill();
    ctx.font = H.font('bold', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    let used = 0;
    lines.forEach((ln, i) => { const n = clamp(shown - used, 0, ln.length); used += ln.length + 1; if (n > 0) ctx.fillText(ln.slice(0, n), bx1 - bw + 18, Y0 + 84 + 34 + i * 30); });
  }
  // answer box
  const ab = K.popIn(t, tEat - 0.2, 0.4);
  const AX = X0 + 26, AY = Y0 + 190, AW = W - 52, AH = 190;
  if (ab > 0) {
    const gulp = t > tEat ? 1 + 0.04 * Math.max(0, Math.sin((t - tEat) * 14)) * (t < tEat + 1.8 ? 1 : 0) : 1;
    ctx.save(); ctx.translate(AX + AW / 2, AY + AH / 2); ctx.scale(Math.min(1.03, ab) * gulp, Math.min(1.03, ab) * gulp); ctx.translate(-(AX + AW / 2), -(AY + AH / 2));
    H.roundRect(ctx, AX, AY, AW, AH, 18); ctx.fillStyle = PURPLE; ctx.fill();
    // sparkle glyph
    const sx = AX + 30, sy = AY + 30, sr = 13 + Math.sin(t * 4) * 1.5;
    ctx.beginPath(); ctx.moveTo(sx, sy - sr); ctx.quadraticCurveTo(sx, sy, sx + sr, sy); ctx.quadraticCurveTo(sx, sy, sx, sy + sr); ctx.quadraticCurveTo(sx, sy, sx - sr, sy); ctx.quadraticCurveTo(sx, sy, sx, sy - sr); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(String(P.answerLabel || 'Answer'), sx + 24, sy + 1);
    // answer lines fill in as pages are eaten
    const fill = clamp((t - tEat - 0.3) / 1.6);
    for (let r = 0; r < 5; r++) {
      const v = clamp(fill * 5 - r); if (v <= 0) break;
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; H.roundRect(ctx, AX + 20, AY + 62 + r * 24, (r === 4 ? 120 : AW - 40 - 30 * H.hash(r, 3)) * v, 10, 5); ctx.fill();
    }
    ctx.restore();
  }
  // a greyed "source" link row under the answer
  const lr = K.popIn(t, tEat + 1.4, 0.4);
  const linkRow = P.linkRow == null ? 'No source link' : String(P.linkRow);
  if (lr > 0 && linkRow) {
    ctx.globalAlpha = clamp(lr) * 0.9;
    H.roundRect(ctx, AX, AY + AH + 18, AW, 44, 12); ctx.fillStyle = '#dfe3ee'; ctx.fill();
    ctx.font = H.font('ui', 20); ctx.fillStyle = '#8a90ab'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const fr = H.fitText(ctx, linkRow, 'ui', 22, 16, AW - 36); ctx.font = fr.font;
    ctx.fillText(fr.text, AX + 18, AY + AH + 41);
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  // ---- pages fly from the sites into the answer box
  if (t > tEat) {
    const GAP = 0.12, L = 0.8, stop = tEat + 1.8;
    const kMax = Math.floor((Math.min(t, stop) - tEat) / GAP);
    for (let k = Math.max(0, kMax - 8); k <= kMax; k++) {
      const s0 = tEat + k * GAP, age = t - s0;
      if (age < 0 || age > L) continue;
      const i = k % 3, u = smooth(age / L);
      const px = lerp(SX[i], AX + AW / 2, u), py = lerp(SY, AY + AH / 2, u) - Math.sin(u * Math.PI) * 120;
      ctx.save(); ctx.globalAlpha = age > L - 0.12 ? (L - age) / 0.12 : 1; ctx.translate(px, py); ctx.rotate(u * 4 + k); ctx.scale(lerp(0.9, 0.4, u), lerp(0.9, 0.4, u));
      H.roundRect(ctx, -26, -32, 52, 64, 4); ctx.fillStyle = '#f2efe6'; ctx.fill();
      ctx.fillStyle = '#2a2f45'; ctx.fillRect(-20, -26, 40, 7);
      ctx.fillStyle = '#b9b4a6'; for (let r = 0; r < 5; r++) ctx.fillRect(-20, -13 + r * 8, 40, 4);
      ctx.restore();
    }
  }

  // ---- the click path that never happens
  const clickFade = 1 - smooth((t - tNum) / 0.3);
  if (t > tClick && clickFade > 0) {
    ctx.save(); ctx.globalAlpha = clickFade;
    const u = clamp((t - tClick) / 0.8);
    const pts = K.bezier(PX + 30, 665, PX + 10, 615, SX[0] + 40, 610, SX[0], SY + 62, 24);
    ctx.save(); ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    K.pathDraw(ctx, pts, u); ctx.restore();
    const xk = clamp((t - tClick - 0.85) / 0.35);
    if (xk > 0) {
      const mid = K.pathPoint(pts, 0.5), r = 34 * K.popIn(t, tClick + 0.85, 0.35);
      ctx.save(); ctx.translate(mid[0], mid[1]);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = '#e0566b'; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.4); ctx.lineTo(r * 0.4, r * 0.4); ctx.moveTo(r * 0.4, -r * 0.4); ctx.lineTo(-r * 0.4, r * 0.4); ctx.stroke();
      ctx.restore();
      const lp = K.popIn(t, tClick + 1.0, 0.4) * (1 - smooth((t - tNum) / 0.3));
      if (lp > 0) K.drawLabel(ctx, 400, 600, Math.min(1.04, lp), { text: P.noClick || 'No click', size: 28, accent: true });
    }
    ctx.restore();
  }

  // ---- the number card
  const num = String(P.num == null ? '10%' : P.num);
  const np = num ? K.popIn(t, tNum, 0.45) : 0;
  if (np > 0) {
    const CX = 487, CY = 470, CW = 700, CH = 190;
    ctx.save(); ctx.translate(CX, CY); ctx.scale(Math.min(1.04, np), Math.min(1.04, np));
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; H.roundRect(ctx, -CW / 2 + 8, -CH / 2 + 10, CW, CH, 26); ctx.fill();
    H.roundRect(ctx, -CW / 2, -CH / 2, CW, CH, 26); ctx.fillStyle = '#0a0c1a'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.85); H.roundRect(ctx, -CW / 2, -CH / 2, CW, CH, 26); ctx.stroke();
    const m = num.match(/^([\d.]+)(.*)$/);
    let shownNum = num;
    if (m) { const v = parseFloat(m[1]), dec = (m[1].split('.')[1] || '').length; shownNum = (v * smooth((t - tNum) / 0.9)).toFixed(dec) + m[2]; }
    ctx.font = H.font('condensed', 104); ctx.fillStyle = ACC; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(shownNum, -CW / 2 + 36, -6);
    ctx.font = H.font('condensed', 104); const nw = ctx.measureText(num).width;
    const lx = -CW / 2 + 36 + nw + 28, lw = CW / 2 - 30 - lx;
    const ll = H.wrap(ctx, String(P.numLabel || 'of answers'), 'bold', 28, lw);
    ctx.font = H.font('bold', 28); ctx.fillStyle = '#ffffff';
    ll.forEach((ln, i) => ctx.fillText(ln, lx, -6 - (ll.length - 1) * 17 + i * 34));
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#aab0c8'; ctx.textAlign = 'center';
    const fs = H.fitText(ctx, String(P.numSrc || 'Source'), 'ui', 22, 16, CW - 60); ctx.font = fs.font;
    ctx.fillText(fs.text, 0, CH / 2 - 28);
    ctx.restore();
  }
  ctx.restore();
}
