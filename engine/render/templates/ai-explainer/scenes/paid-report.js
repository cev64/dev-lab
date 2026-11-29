// Scene "paid-report" (full frame, 1 beat ~8-12 s). Day office: a company rep (right, name pill) pays an outside
// tester (left, badge + name pill): coins arc from one to the other. A big report sheet pops up between them with a
// title, a model tag and up to 4 risk rows that tick in (the last one highlighted as the story's row); a PUBLISHED
// stamp lands and copies fly out; then a VETO stamp appears by the rep and gets crossed out, with a
// "can't veto" pill. The rep never swings the stamp (no implied attempt); it is shown as a power he does not have.
// Fits: "company X commissioned / paid an outside evaluator, who published without review or veto", third-party
//   audits, red-team reports, safety evaluations. Generic people; names are text pills only. No logos.
// params: client ("Company"), tester ("Outside tester"), report ("REPORT"), model (tag on the sheet, '' hides),
//         rows (<= 4 strings; the last is highlighted), published ("PUBLISHED"), veto ("VETO"),
//         noVeto ("Can't review or veto"), cues: clientCue, payCue, testerCue, reportCue, outCue, vetoCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic } = H;
  const at = (w, d) => { const v = w ? info.timeOf(w) : null; return v == null ? d : v; };
  const tClient = at(P.clientCue, 0.9) - 0.3, tPay = at(P.payCue, 1.6) - 0.15, tTester = at(P.testerCue, 3) - 0.3;
  const tRep = at(P.reportCue, 4.4) - 0.4, tOut = at(P.outCue, D * 0.68) - 0.3, tVeto = at(P.vetoCue, D * 0.9) - 0.6;
  const rows = (P.rows || ['Risk one', 'Risk two', 'Risk three']).slice(0, 4);
  const tRow = rows.map((_, i) => tRep + 0.55 + i * 0.42);
  const feet = 1035, RED = '#ff5a4e';
  const TX = 220, CX = 770; // tester / client x

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.08, x: 560, y: 800 }, { t: tTester, zoom: 1.03, x: 487, y: 780 },
    { t: tOut, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 520, y: 750 }]);
  K.world.office(ctx, { t, time: 'day' });

  // ---- people
  const paying = t > tPay - 0.3 && t < tPay + 1.6;
  K.drawPerson(ctx, TX, feet, 1.25, { t, pose: t > tOut && t < tOut + 1.6 ? 'cheer' : t > tRep ? 'point' : 'stand', shirt: '#4fb3a6', skin: 1, hair: 0, hairStyle: 'bun', mood: 'happy', seed: 2 });
  badge(H, ctx, TX, feet, 1.25, ACC);
  K.drawPerson(ctx, CX, feet, 1.25, { t, pose: paying ? 'point' : 'stand', flip: true, shirt: '#3b4466', skin: 3, hair: 4, hairStyle: 'short', mood: 'neutral', seed: 9 });
  ctx.fillStyle = '#e9edf7'; ctx.beginPath(); ctx.moveTo(CX - 10, feet - 214); ctx.lineTo(CX, feet - 196); ctx.lineTo(CX + 10, feet - 214); ctx.fill();
  ctx.fillStyle = '#c84a4a'; ctx.fillRect(CX - 4, feet - 206, 8, 34);

  // ---- coins arc from client to tester
  for (let i = 0; i < 5; i++) {
    const u = (t - tPay - i * 0.16) / 0.9;
    if (u <= 0 || u >= 1.25) continue;
    const k = easeOutCubic(clamp(u));
    const x = lerp(CX - 50, TX + 40, k), y = lerp(860, 880, k) - Math.sin(k * Math.PI) * 230;
    ctx.save(); ctx.globalAlpha = u > 1 ? 1 - (u - 1) / 0.25 : 1;
    K.drawCoin(ctx, x, y, 0.85, { spin: t * 9 + i, shadow: false });
    ctx.restore();
  }

  // ---- report sheet
  const rk = K.popIn(t, tRep, 0.5);
  const px = 487, py0 = 510, pw = 300, ph = 390;
  if (rk > 0) {
    ctx.save(); ctx.translate(px, py0 + ph); ctx.scale(Math.min(1.04, rk), Math.min(1.04, rk)); ctx.translate(-px, -(py0 + ph));
    for (let i = 0; i < 4; i++) { // copies fly out after PUBLISHED
      const u = (t - tOut - 0.35 - i * 0.18) / 1.0;
      if (u <= 0 || u >= 1) continue;
      const ex = [-80, 1160, -60, 1140][i], ey = [430, 470, 760, 820][i];
      const x = lerp(px, ex, easeOutCubic(u)), y = lerp(py0 + 200, ey, easeOutCubic(u)) - Math.sin(u * Math.PI) * 120;
      ctx.save(); ctx.globalAlpha = 1 - u * 0.6; ctx.translate(x, y); ctx.rotate((i % 2 ? 1 : -1) * u * 1.2);
      H.roundRect(ctx, -40, -52, 80, 104, 6); ctx.fillStyle = '#f2f4fa'; ctx.fill();
      ctx.fillStyle = ACC; ctx.fillRect(-28, -40, 40, 8);
      ctx.fillStyle = '#c3c9da'; for (let j = 0; j < 5; j++) ctx.fillRect(-28, -22 + j * 14, 56 - (j === 4 ? 24 : 0), 5);
      ctx.restore();
    }
    K.shadow(ctx, px, py0 + ph + 4, 400);
    H.roundRect(ctx, px - pw / 2, py0, pw, ph, 14); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.fillStyle = '#d5dae8'; ctx.fillRect(px - pw / 2, py0 + 78, pw, 3);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const ft = H.fitText(ctx, P.report || 'REPORT', 'display', 36, 24, pw - 50); ctx.font = ft.font; ctx.fillStyle = '#161927';
    ctx.fillText(ft.text, px - pw / 2 + 24, py0 + 42);
    rows.forEach((r, i) => {
      const k = K.popIn(t, tRow[i], 0.35); if (k <= 0) return;
      const y = py0 + 112 + i * 52, last = i === rows.length - 1;
      ctx.save(); ctx.translate(px - pw / 2 + 42, y); ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fillStyle = last ? RED : ACC; ctx.fill();
      ctx.strokeStyle = '#161927'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      if (last) { ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, 2); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 8, 2, 0, Math.PI * 2); ctx.fillStyle = '#161927'; ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-1, 5); ctx.lineTo(7, -5); ctx.stroke(); }
      const f2 = H.fitText(ctx, r, 'bold', 30, 22, pw - 90); ctx.font = f2.font; ctx.fillStyle = last ? '#b3261e' : '#161927'; ctx.fillText(f2.text, 30, 2);
      ctx.restore();
    });
    if (t > tOut) K.drawStamp(ctx, px + 70, py0 + ph - 6, 0.55, { kind: 'check', text: P.published || 'PUBLISHED', land: clamp((t - tOut) / 0.5) });
    ctx.restore();
    if (P.model) { const mk = K.popIn(t, tRep + 0.3, 0.4); if (mk > 0) K.drawLabel(ctx, px + pw / 2 - 60, py0 - 4, mk, { text: P.model, size: 24, accent: true }); }
  }

  // ---- VETO stamp by the client: appears, gets padlocked and crossed
  if (t > tVeto) {
    const ak = K.popIn(t, tVeto, 0.4), xk = clamp((t - tVeto - 0.8) / 0.25);
    ctx.save(); ctx.translate(CX, 690); ctx.scale(Math.min(1.05, ak), Math.min(1.05, ak)); ctx.rotate(-0.08);
    H.roundRect(ctx, -14, -110, 28, 70, 10); ctx.fillStyle = '#764d31'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -118, 22, 0, Math.PI * 2); ctx.fillStyle = '#9a6a46'; ctx.fill();
    H.roundRect(ctx, -70, -44, 140, 44, 8); ctx.fillStyle = '#ff6b5e'; ctx.fill();
    H.roundRect(ctx, -76, -8, 152, 14, 4); ctx.fillStyle = '#c94a40'; ctx.fill();
    ctx.font = H.font('display', 32); ctx.fillStyle = '#3a0d0a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.veto || 'VETO', 0, -22);
    if (xk > 0) {
      ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-70 * xk, -100 * xk); ctx.lineTo(70 * xk, 30 * xk); ctx.moveTo(70 * xk, -100 * xk); ctx.lineTo(-70 * xk, 30 * xk); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();

  // ---- name pills (screen space)
  const cp = K.popIn(t, Math.max(0.05, tClient), 0.4);
  if (cp > 0) K.drawLabel(ctx, CX - 30, 470, cp, { text: P.client || 'Company', size: 28 });
  const tp = K.popIn(t, tTester, 0.4);
  if (tp > 0) K.drawLabel(ctx, TX + 40, 470, tp, { text: P.tester || 'Outside tester', size: 28, accent: true });
  const nk = t > tVeto + 0.8 ? K.popIn(t, tVeto + 0.8, 0.4) : 0;
  if (nk > 0) K.drawLabel(ctx, 487, 1000, nk, { text: P.noVeto || "Can't review or veto", size: 30, accent: false, dot: true });
}

function badge(H, ctx, x, y, s, ACC) {
  const shY = -168;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-9, shY - 2); ctx.lineTo(0, shY + 30); ctx.lineTo(9, shY - 2); ctx.stroke();
  H.roundRect(ctx, -12, shY + 28, 24, 30, 4); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.fillStyle = ACC; ctx.fillRect(-12, shY + 28, 24, 9);
  ctx.restore();
}
