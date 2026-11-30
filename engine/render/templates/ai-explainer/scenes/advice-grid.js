// Scene "advice-grid" (full frame, 1 beat ~8-12 s). Night room: a source card (a document icon + title + "as reported
// by" line) at the top; a 10x10 grid of chat bubbles pops in (= all chats); on pctCue `pct` of them light up in the
// accent while a big percentage counts up with its label; on halfCue about half of the lit ones turn pink with a
// two-people icon and a second pill names the share.
// Fits: "X% of chats/queries are about Y, and half of those are Z" (usage-share stats from a report or document).
// params: doc, docSub ('' hides), gridLabel (pill under the grid, "All chats"; '' hides), pct (0-100), pctLabel,
//         halfLabel, halfCount (default round(pct/2)),
//         cues: docCue, pctCue, halfCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, easeOutCubic, roundRect } = H;
  const at = (w, d) => { const v = w ? info.timeOf(w) : null; return v == null ? d : v; };
  const tDoc = Math.max(0.05, at(P.docCue, 0.8) - 0.4), tPct = at(P.pctCue, D * 0.35) - 0.3, tHalf = at(P.halfCue, D * 0.72) - 0.3;
  const pct = Math.max(0, Math.min(100, Number(P.pct == null ? 15 : P.pct)));
  const nHalf = P.halfCount == null ? Math.round(pct / 2) : P.halfCount;
  const PINK = '#ff7aa2';

  // deterministic pick of which bubbles light up
  const order = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => H.hash(a, 17) - H.hash(b, 17));
  const lit = new Map(order.slice(0, pct).map((idx, j) => [idx, j]));

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tPct, zoom: 1.01, x: 487, y: 730 }, { t: D, zoom: 1.02, x: 487, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: true });

  // ---- source card
  const dk = K.popIn(t, tDoc, 0.45);
  if (dk > 0) {
    ctx.save(); ctx.translate(487, 488); ctx.scale(Math.min(1.03, dk), Math.min(1.03, dk));
    roundRect(ctx, -350, -62, 700, 124, 24); ctx.fillStyle = 'rgba(12,14,26,0.9)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
    // doc icon with a "confidential" bar
    roundRect(ctx, -325, -44, 66, 88, 8); ctx.fillStyle = '#f6f3ec'; ctx.fill();
    ctx.fillStyle = '#c3c9da'; for (let i = 0; i < 4; i++) ctx.fillRect(-315, -26 + i * 14, 46 - (i === 3 ? 18 : 0), 6);
    ctx.fillStyle = '#ff4d5e'; ctx.fillRect(-325, 26, 66, 12);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const f = H.fitText(ctx, P.doc || 'Internal document', 'display', 34, 22, 560); ctx.font = f.font; ctx.fillStyle = '#ffffff';
    ctx.fillText(f.text, -238, P.docSub === '' ? 0 : -16);
    if (P.docSub !== '') { const f2 = H.fitText(ctx, P.docSub || 'as reported by', 'ui', 24, 18, 560); ctx.font = f2.font; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(f2.text, -238, 24); }
    ctx.restore();
  }

  // ---- bubble grid
  const GX = 135, GY = 600, PITCH = 41;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
    const idx = r * 10 + c;
    const k = clamp((t - tDoc - 0.3 - (r + c) * 0.04) / 0.3); if (k <= 0) continue;
    const x = GX + c * PITCH, y = GY + r * PITCH;
    let col = '#3b4262', s = easeOutCubic(k);
    if (lit.has(idx)) {
      const j = lit.get(idx);
      const lk = clamp((t - tPct - j * 0.08) / 0.25);
      if (lk > 0) { col = ACC; s *= 1 + 0.25 * Math.sin(Math.min(1, lk) * Math.PI); }
      const hk = clamp((t - tHalf - j * 0.1) / 0.25);
      if (j < nHalf && hk > 0) { col = PINK; s *= 1 + 0.2 * Math.sin(Math.min(1, hk) * Math.PI); }
    }
    ctx.save(); ctx.translate(x + 17, y + 15); ctx.scale(s, s);
    roundRect(ctx, -17, -13, 34, 26, 9); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-9, 12); ctx.lineTo(-13, 20); ctx.lineTo(-1, 12); ctx.fill();
    if (col === PINK) { // two tiny heads = other people
      ctx.fillStyle = '#4a1630'; ctx.beginPath(); ctx.arc(-6, -2, 4.5, 0, Math.PI * 2); ctx.arc(6, -2, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(-11, 3, 10, 5); ctx.fillRect(1, 3, 10, 5);
    }
    ctx.restore();
  }
  const ak = K.popIn(t, tDoc + 0.6, 0.4);
  if (ak > 0 && P.gridLabel !== '') K.drawLabel(ctx, GX + 205, GY + 455, ak, { text: String(P.gridLabel || 'All chats'), size: 24 });

  // ---- big percentage + label
  const pk = K.popIn(t, tPct, 0.45);
  if (pk > 0) {
    const v = Math.round(K.countUp(pct, t, tPct, 1.2, 0));
    ctx.save(); ctx.translate(700, 700); ctx.scale(Math.min(1.05, pk), Math.min(1.05, pk));
    H.glow(ctx, 0, -20, 160, ACC, 0.2);
    ctx.font = H.fitText(ctx, pct + '%', 'display', 130, 60, 250).font; ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(v + '%', 0, 30);
    const lines = H.wrap(ctx, P.pctLabel || 'of chats', 'bold', 30, 260);
    ctx.font = H.font('bold', 30); ctx.fillStyle = '#ffffff';
    lines.forEach((ln, i) => ctx.fillText(ln, 0, 80 + i * 36));
    ctx.restore();
  }
  const hk = K.popIn(t, tHalf + 0.2, 0.45);
  if (hk > 0) {
    ctx.save(); ctx.translate(700, 930); ctx.scale(Math.min(1.04, hk), Math.min(1.04, hk));
    const lines = H.wrap(ctx, P.halfLabel || 'About half of those', 'bold', 28, 240);
    const h = 30 + lines.length * 34;
    roundRect(ctx, -135, -h / 2, 270, h, 22); ctx.fillStyle = PINK; ctx.fill();
    ctx.font = H.font('bold', 28); ctx.fillStyle = '#3a0f22'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((ln, i) => ctx.fillText(ln, 0, -h / 2 + 32 + i * 34));
    ctx.restore();
  }
  ctx.restore();
}
