// Scene "tangible-test" (full frame, best as a 2-beat span ~15-19 s). A night hearing room seen as an inspection
// table: a definition test applied to an AI model. Beat A: `chairs` (1-5) empty high-backed judges' chairs (judges are
// never drawn) each get a tick under a `judges` pill (judgesCue); a rule card types `rule` (ruleCue); a cardboard box
// lands on the table and gets a green tick + `boxLabel` (boxCue); a glowing download (cloud + arrow + bits) floats in
// with `dlLabel` (dlCue) and a cross stamp `dlStamp` lands on it (dlStampCue). Beat B (copyCue): box and download
// slide away, the rule card flips to `copyRule`, a big panel of numbers (`weights`) lands; on lensCue a magnifier
// sweeps it and finds only numbers (a dashed empty picture frame with "?"); `accept` pill (acceptCue), then a cross
// stamp `copyStamp`. Ends settled. First used 2026-12-11 (a UK appeal ruling on whether model weights are an
// "article" / a copy). Fits: "the law covers physical things only", "the model holds no copy", definition tests.
// params (defaults): chairs (3), judges ("Judges agree"), rule ("Rule: physical things only"), boxLabel
//   ("Physical object"), dlLabel ("Download"), dlStamp ("DOESN'T COUNT"), copyRule ("Must contain a copy of the
//   work"), weights ("Model weights"), accept ("No copy inside"; attribute it, e.g. "Owner accepts: ..."),
//   copyStamp ("NOT A COPY"); cues judgesCue, ruleCue, boxCue, dlCue, dlStampCue, copyCue, lensCue, acceptCue:
//   narration words ("word#n" = (n+1)th time) or scene seconds; else fractions of the duration.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const NC = Math.max(1, Math.min(5, Math.round(+P.chairs || 3)));   // number of empty judges' chairs
  const tJ = at(P.judgesCue, D * 0.04) - 0.2;
  const tRule = at(P.ruleCue, D * 0.2) - 0.4;
  const tBox = at(P.boxCue, D * 0.28) - 0.3;
  const tDl = at(P.dlCue, D * 0.36) - 0.5;
  const tDlS = at(P.dlStampCue, D * 0.42) - 0.1;
  const tCopy = at(P.copyCue, D * 0.68) - 0.6;
  const tLens = at(P.lensCue, D * 0.78) - 0.3;
  const tAcc = at(P.acceptCue, D * 0.9) - 0.2;
  const tCS = tAcc + 0.9;
  const B = smooth(clamp((t - tCopy) / 0.7));   // beat B blend

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tCopy, zoom: 1.04, x: 487, y: 740 }, { t: D, zoom: 1.07, x: 487, y: 770 }]);
  K.world.room(ctx, { t, time: 'night', wall: '#2b2440', floor: '#1a1526', window: false, lamp: false, picture: false, plant: false });

  // three empty judges' chairs (behind the table)
  const gap = NC > 3 ? 150 : 187;
  for (let i = 0; i < NC; i++) {
    const cx = 487 + (i - (NC - 1) / 2) * gap, cy = 760;
    ctx.save(); ctx.globalAlpha = 1 - 0.55 * B;
    roundRect(ctx, cx - 62, cy - 230, 124, 230, 30); ctx.fillStyle = '#5b2c3a'; ctx.fill();
    roundRect(ctx, cx - 48, cy - 214, 96, 190, 24); ctx.fillStyle = '#6e3647'; ctx.fill();
    ctx.restore();
    const tk = K.popIn(t, tJ + 0.35 + i * 0.25, 0.4);
    if (tk > 0 && B < 1) {
      ctx.save(); ctx.globalAlpha = 1 - B; ctx.translate(cx, cy - 120); ctx.scale(Math.min(1.1, tk), Math.min(1.1, tk));
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = K.ACCENT.deep; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-3, 12); ctx.lineTo(16, -12); ctx.stroke(); ctx.restore();
    }
  }
  const jp = K.popIn(t, tJ, 0.45);
  if (jp > 0 && t < tRule + 0.4) { ctx.save(); ctx.globalAlpha = 1 - smooth(clamp((t - tRule) / 0.4)); K.drawLabel(ctx, 487, 520, Math.min(1.05, jp), { text: P.judges || 'Judges agree', size: 30, dot: true }); ctx.restore(); }

  // table
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(487, 1035, 420, 26, 0, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, 80, 900, 815, 40, 12); ctx.fillStyle = '#8a6448'; ctx.fill();
  roundRect(ctx, 80, 932, 815, 16, 6); ctx.fillStyle = '#6b4a36'; ctx.fill();
  for (const lx of [130, 845]) { roundRect(ctx, lx - 14, 945, 28, 90, 6); ctx.fillStyle = '#5a3d2c'; ctx.fill(); }

  // rule card (types in, then flips to copyRule in beat B)
  const rk = K.popIn(t, tRule, 0.45);
  if (rk > 0) {
    const flip = clamp((t - tCopy) / 0.6), sx = Math.abs(Math.cos(flip * Math.PI));
    const txt = flip < 0.5 ? String(P.rule || 'Rule: physical things only') : String(P.copyRule || 'Must contain a copy of the work');
    const shown = flip < 0.5 ? K.typewriter(txt, t, 34, tRule + 0.2) : K.typewriter(txt, t, 40, tCopy + 0.3);
    ctx.save(); ctx.translate(487, 455); ctx.scale(Math.min(1.04, rk) * Math.max(0.02, sx), Math.min(1.04, rk));
    roundRect(ctx, -380, -52, 760, 104, 18); ctx.fillStyle = '#f3f1ea'; ctx.fill();
    roundRect(ctx, -380, -52, 16, 104, 8); ctx.fillStyle = ACC; ctx.fill();
    ctx.fillStyle = '#1b1f33'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let fs = 40; ctx.font = H.font('bold', fs); while (fs > 26 && ctx.measureText(txt).width > 690) { fs -= 2; ctx.font = H.font('bold', fs); }
    ctx.textAlign = 'left'; ctx.fillText(shown, -ctx.measureText(txt).width / 2 + 6, 2);
    ctx.restore();
  }

  // beat A objects slide away in beat B
  const away = B;
  // cardboard box
  const bx = K.popIn(t, tBox, 0.5);
  if (bx > 0) {
    const x = 250 - away * 260, y = 900 - (1 - Math.min(1, bx)) * 120;
    ctx.save(); ctx.globalAlpha = 1 - away;
    roundRect(ctx, x - 95, y - 150, 190, 150, 8); ctx.fillStyle = '#c99a5b'; ctx.fill();
    ctx.fillStyle = '#b3864a'; ctx.fillRect(x - 95, y - 150, 190, 34);
    ctx.fillStyle = '#e8d3a8'; ctx.fillRect(x - 14, y - 150, 28, 70);
    ctx.restore();
    const ok = K.popIn(t, tBox + 0.5, 0.4);
    if (ok > 0 && away < 1) {
      ctx.save(); ctx.globalAlpha = 1 - away; ctx.translate(x + 80, y - 160); ctx.scale(Math.min(1.1, ok), Math.min(1.1, ok));
      ctx.fillStyle = '#2fbf71'; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(-3, 12); ctx.lineTo(17, -13); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha = 1 - away; K.drawLabel(ctx, x, 1000, Math.min(1, ok), { text: P.boxLabel || 'Physical object', size: 24 }); ctx.restore();
    }
  }
  // the download: cloud + arrow + file, floating
  const dk = K.popIn(t, tDl, 0.55);
  if (dk > 0) {
    const x = 690 + away * 280, y = 760 + Math.sin(t * 2) * 10;
    ctx.save(); ctx.globalAlpha = (1 - away) * Math.min(1, dk);
    K.glow(ctx, x, y, 170, ACC, 0.18);
    ctx.fillStyle = '#cfe0ff';
    for (const [ox, oy, r] of [[-60, 10, 48], [-10, -18, 62], [52, 6, 50], [0, 26, 52]]) { ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#3a4a7a'; ctx.beginPath(); ctx.moveTo(x - 16, y - 10); ctx.lineTo(x + 16, y - 10); ctx.lineTo(x + 16, y + 22); ctx.lineTo(x + 34, y + 22);
    ctx.lineTo(x, y + 58); ctx.lineTo(x - 34, y + 22); ctx.lineTo(x - 16, y + 22); ctx.closePath(); ctx.fill();
    // bits trickling down
    for (let i = 0; i < 5; i++) { const u = ((t * 0.8 + i * 0.2) % 1); ctx.fillStyle = rgba(ACC, 1 - u); ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.fillText(i % 2 ? '1' : '0', x - 40 + i * 20, y + 80 + u * 50); }
    ctx.restore();
    if (away < 1) { ctx.save(); ctx.globalAlpha = 1 - away; K.drawLabel(ctx, x, 1000, Math.min(1, dk), { text: P.dlLabel || 'Download', size: 24 }); ctx.restore(); }
  }
  const ds = (t - tDlS) / 0.55;
  if (ds > 0 && away < 1) { ctx.save(); ctx.globalAlpha = 1 - away; K.drawStamp(ctx, 690, 900, 0.95, { kind: 'cross', text: P.dlStamp || "DOESN'T COUNT", land: ds }); ctx.restore(); }

  // beat B: model weights panel of numbers
  if (B > 0) {
    const px = 487, py = 860 - (1 - B) * 60, W = 520, Hh = 300;
    ctx.save(); ctx.globalAlpha = B;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; roundRect(ctx, px - W / 2 + 10, py - Hh + 12, W, Hh, 18); ctx.fill();
    roundRect(ctx, px - W / 2, py - Hh, W, Hh, 18); ctx.fillStyle = '#10162e'; ctx.fill();
    ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 3; roundRect(ctx, px - W / 2, py - Hh, W, Hh, 18); ctx.stroke();
    ctx.font = H.font('ui', 22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) {
      const v = (H.hash(r * 7 + c, Math.floor(t * 3)) * 4 - 2).toFixed(2);
      ctx.fillStyle = rgba('#9fb4ff', 0.55 + 0.4 * H.hash(r, c));
      ctx.fillText(v, px - W / 2 + 50 + c * 84, py - Hh + 40 + r * 36);
    }
    ctx.restore();
    K.drawLabel(ctx, px, py - Hh - 14, Math.min(1, K.popIn(t, tCopy + 0.3, 0.4)), { text: P.weights || 'Model weights', size: 26, dot: true });
    // magnifier sweep -> finds only numbers: dashed empty picture frame with "?"
    const ls = clamp((t - tLens) / 1.6);
    if (ls > 0) {
      const sweep = H.easeInOutCubic(ls), mx = lerp(px - 170, px + 120, sweep), my = py - 150 + Math.sin(sweep * Math.PI * 2) * 40;
      ctx.save(); ctx.beginPath(); ctx.arc(mx, my, 78, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,220,255,0.16)'; ctx.fill();
      ctx.setLineDash([8, 7]); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; roundRect(ctx, mx - 40, my - 30, 80, 60, 6); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#ffffff'; ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', mx, my + 2);
      ctx.strokeStyle = '#d8dde9'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(mx, my, 78, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#8a6448'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 58, my + 58); ctx.lineTo(mx + 120, my + 120); ctx.stroke();
      ctx.restore();
    }
    // Token-style inspector robot at the side
    K.drawRobot(ctx, 830, 1035, 0.85, { t, state: t > tLens && t < tAcc ? 'thinking' : 'idle', seed: 9, flip: true });
    const ak = K.popIn(t, tAcc, 0.45);
    if (ak > 0) K.drawLabel(ctx, px, 1000, Math.min(1.05, ak), { text: P.accept || 'No copy inside', size: 28, accent: true });
    const cs = (t - tCS) / 0.55;
    if (cs > 0) K.drawStamp(ctx, px + 170, 830, 0.95, { kind: 'cross', text: P.copyStamp || 'NOT A COPY', land: cs });
  }
  ctx.restore();
}
