// Scene "model-rollout" (full frame, 1 beat). A new model version arrives in a generic chat app: night room with a
// spot-lit pedestal; a date pill lands; the kit robot rises on the pedestal with a name plate as, on a big phone, the
// app's model picker slides the new version in on top (NEW chip + tick) and greys the old one; then "where" chips
// (apps) and the plan chips pop in a row along the floor. Text names only, no logos.
// Fits: "<company> released <model>, rolling out in <apps> for <plans>" launches.
// params: date ("" = no pill), model, old, apps [<=3], plans [<=5], app (phone title, default "Chat app"), pick (picker
//         heading, "Choose a model"); cues dateCue, modelCue, appCue, planCue (word, "word#n" or seconds).
// First used 2026-12-12 (a new model version rolling out in a chat app).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba } = H;
  const at = (w, d) => { // cue: narration word ("word#n" = nth occurrence) or scene seconds; else the fraction default
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const tDate = at(P.dateCue, D * 0.1) - 0.15;
  const tModel = at(P.modelCue, D * 0.22) - 0.2;
  const tApp = at(P.appCue, D * 0.55) - 0.1;
  const tPlan = at(P.planCue, D * 0.75) - 0.2;
  const model = P.model || 'New model', old = P.old || 'Old model';
  const apps = P.apps || ['Web', 'Mobile'], plans = P.plans || ['Paid plans'];

  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 500, y: 720 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });

  // ---------- pedestal + spotlight (right)
  const RX = 720, RF = 880, RS = 1.2;
  const rise = smooth((t - (tModel - 0.5)) / 0.8);
  const beam = 0.35 + 0.65 * rise;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(RX, 380, RX, RF);
  g.addColorStop(0, rgba(ACC, 0.0)); g.addColorStop(1, rgba(ACC, 0.22 * beam));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(RX - 40, 380); ctx.lineTo(RX + 40, 380); ctx.lineTo(RX + 170, RF); ctx.lineTo(RX - 170, RF); ctx.closePath(); ctx.fill();
  ctx.restore();
  K.shadow(ctx, RX, RF + 46, 330);
  roundRect(ctx, RX - 160, RF, 320, 46, 16); ctx.fillStyle = '#3a4170'; ctx.fill();
  roundRect(ctx, RX - 140, RF - 12, 280, 20, 10); ctx.fillStyle = rgba(ACC, 0.35 + 0.5 * rise); ctx.fill();
  if (rise > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(RX - 200, 300, 400, RF - 300 - 4); ctx.clip();
    K.drawRobot(ctx, RX, RF - 8 + (1 - rise) * 300, RS, { t, state: t > tModel + 0.6 ? 'happy' : 'idle', seed: 5, talk: 0 });
    ctx.restore();
    const np = K.popIn(t, tModel + 0.35, 0.4);
    if (np > 0) K.drawLabel(ctx, RX, RF - 225 * RS - 30, np, { text: model, size: 30, accent: true });
  }
  // date pill (top right)
  const dp = K.popIn(t, tDate, 0.4);
  if (dp > 0 && P.date) K.drawLabel(ctx, RX, 470, dp, { text: P.date, size: 30, dot: true });

  // ---------- big phone with the model picker (left)
  const PX = 300, PY = 430, PW = 330, PH = 470;
  const pk = K.popIn(t, 0.05, 0.45);
  if (pk > 0) {
    ctx.save(); ctx.translate(PX, PY + PH / 2); ctx.scale(Math.min(1.03, pk), Math.min(1.03, pk)); ctx.rotate(-0.03);
    ctx.translate(-PW / 2, -PH / 2);
    roundRect(ctx, -14, -14, PW + 28, PH + 28, 44); ctx.fillStyle = '#10121f'; ctx.fill();
    roundRect(ctx, 0, 0, PW, PH, 32); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.fillStyle = '#20253f'; ctx.font = H.font('display', 32); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    { const f = H.fitText(ctx, P.app || 'Chat app', 'display', 32, 22, PW - 52); ctx.font = f.font; ctx.fillText(f.text, 26, 46); }
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#7a819c'; ctx.fillText(P.pick || 'Choose a model', 26, 96);
    // rows: new slides in on top, old slides down and greys
    const k = smooth((t - tModel) / 0.5);
    const row = (y, txt, on, isNew, alpha) => {
      ctx.save(); ctx.globalAlpha = alpha;
      roundRect(ctx, 18, y, PW - 36, 74, 18); ctx.fillStyle = on ? rgba(ACC, 0.28) : '#e3e6f0'; ctx.fill();
      if (on) { ctx.lineWidth = 4; ctx.strokeStyle = K.ACCENT.shade; ctx.stroke(); }
      ctx.font = H.font('bold', 28); ctx.fillStyle = on ? '#14182c' : '#8a90a8'; ctx.textAlign = 'left';
      ctx.fillText(txt, 36, y + 38);
      if (isNew) {
        roundRect(ctx, 36, y - 16, 70, 30, 15); ctx.fillStyle = ACC; ctx.fill();
        ctx.font = H.font('ui', 18); ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'center'; ctx.fillText('NEW', 71, y - 1);
      }
      if (on) { // tick
        ctx.beginPath(); ctx.arc(PW - 52, y + 37, 18, 0, Math.PI * 2); ctx.fillStyle = K.ACCENT.shade; ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
        ctx.moveTo(PW - 61, y + 37); ctx.lineTo(PW - 54, y + 45); ctx.lineTo(PW - 42, y + 29); ctx.stroke();
      }
      ctx.restore();
    };
    row(lerp(130, 230, k), old, k < 0.5, false, 1 - 0.45 * k);
    if (k > 0) row(lerp(60, 130, k), model, true, true, k);
    // input bar with a mic
    roundRect(ctx, 18, PH - 92, PW - 36, 66, 33); ctx.fillStyle = '#e3e6f0'; ctx.fill();
    ctx.font = H.font('body', 22); ctx.fillStyle = '#8a90a8'; ctx.textAlign = 'left'; ctx.fillText('Ask anything', 42, PH - 58);
    ctx.beginPath(); ctx.arc(PW - 58, PH - 59, 22, 0, Math.PI * 2); ctx.fillStyle = '#20253f'; ctx.fill();
    roundRect(ctx, PW - 64, PH - 72, 12, 20, 6); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.restore();
  }

  // ---------- where + who chips along the floor
  const chipRow = (items, y, t0, step, size, accentFirst) => {
    ctx.font = H.font('ui', size);
    const ws = items.map((s) => ctx.measureText(s).width + size * 1.4), gap = 14;
    const total = ws.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
    let x = 487 - total / 2;
    items.forEach((s, i) => {
      const k = K.popIn(t, t0 + i * step, 0.35);
      if (k > 0) K.drawLabel(ctx, x + ws[i] / 2, y, k, { text: s, size, accent: accentFirst });
      x += ws[i] + gap;
    });
  };
  const hk = K.fadeIn(t, tApp - 0.2, 0.3);
  if (hk > 0) {
    ctx.save(); ctx.globalAlpha = hk; ctx.fillStyle = 'rgba(8,10,24,0.55)'; roundRect(ctx, 70, 918, 835, 140, 26); ctx.fill(); ctx.restore();
  }
  chipRow(apps, 980, tApp, 0.5, 30, true);
  chipRow(plans, 1046, tPlan, 0.28, 26, false);
}
