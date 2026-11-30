// Scene "launch-scrub" (full frame, 2-beat span, ~18-24 s). Night launch pad: a generic cartoon rocket on a gantry
// (= a startup getting ready to launch). Beat 1 (traction): a crowd gathers at the fence while a big user counter pops
// (usersCue); a fuel gauge beside the rocket fills with the seed money (seedCue) and a lead-investor pill pops
// (leadCue). Beat 2 (the scrub): a fuel truck carrying the planned round rolls in (roundCue), a valuation pill pops
// (valCue), a CANCELLED stamp lands on it (cancelCue) and it reverses away; the gauge turns into a RUNWAY gauge that
// drains to a red sliver with a `runwayLeft` chip, e.g. "~2 months" (runwayCue). The rocket never lifts off; ends settled.
// Fits: startup funding rounds (raised / planned / cancelled), runway running out, "the launch was called off".
// Investors and companies are text pills only, never logos.
// params: users ("1M+"), usersLabel ("users"), seed ("$10M"), seedLabel ("Seed"), lead ("" hides), round ("$50M"),
//         roundLabel ("Planned round"), valuation ("" hides), stamp ("CANCELLED"), runway ("RUNWAY"), runwayLeft
//         ("" hides); cues: usersCue, seedCue, leadCue, roundCue, valCue, cancelCue, runwayCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (!w) return d; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const b2 = info.beats && info.beats[1] ? info.beats[1].t0 : D * 0.48;
  const tUsers = at(P.usersCue, D * 0.12) - 0.4;
  const tSeed = at(P.seedCue, D * 0.3) - 0.2;
  const tLead = at(P.leadCue, D * 0.4) - 0.2;
  const tRound = at(P.roundCue, b2 + 1.5) - 0.8;
  const tVal = at(P.valCue, b2 + 4) - 0.2;
  const tCancel = at(P.cancelCue, b2 + 6.5) - 0.25;
  const tRun = at(P.runwayCue, b2 + 8.5) - 0.3;
  const danger = '#ff6b5e', ground = 1010;

  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  // night sky + pad ground (painted here: no stock world fits a launch pad)
  const g = ctx.createLinearGradient(0, 0, 0, ground);
  g.addColorStop(0, '#0b0e22'); g.addColorStop(1, '#232a55');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 60; i++) {
    const x = H.hash(i, 1) * 1080, y = H.hash(i, 2) * 900, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i));
    ctx.fillStyle = rgba('#ffffff', 0.5 * tw); ctx.fillRect(x, y, 2.5, 2.5);
  }
  ctx.fillStyle = '#e8e3c8'; ctx.beginPath(); ctx.arc(985, 470, 32, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1a1f3d'; ctx.fillRect(0, ground, 1080, 1920 - ground);
  ctx.fillStyle = '#262c52'; ctx.fillRect(0, ground, 1080, 14);

  // ---- launch pad + gantry + rocket ----
  const RX = 400;
  roundRect(ctx, RX - 150, ground - 40, 300, 44, 8); ctx.fillStyle = '#4b5470'; ctx.fill();
  ctx.strokeStyle = '#8b93ad'; ctx.lineWidth = 6;
  const gx = RX + 120;
  ctx.beginPath(); ctx.moveTo(gx, ground - 40); ctx.lineTo(gx, 560); ctx.moveTo(gx + 50, ground - 40); ctx.lineTo(gx + 50, 560); ctx.stroke();
  ctx.lineWidth = 3;
  for (let y = 580; y < ground - 40; y += 50) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + 50, y + 50); ctx.moveTo(gx + 50, y); ctx.lineTo(gx, y + 50); ctx.stroke(); }
  // arm to rocket
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(gx, 700); ctx.lineTo(RX + 40, 700); ctx.stroke();
  // rocket: small steam vents, a hopeful flame flicker at the round, a sputter after the cancel
  const hope = clamp(1 - Math.abs(t - tVal - 0.3) / 1.2) * 0.35;
  const sputter = clamp(1 - Math.abs(t - tCancel - 0.8) / 0.7) * 0.6;
  drawRocket(ctx, RX, ground - 40, 2.05, Math.max(hope, sputter), t);
  for (let i = 0; i < 4; i++) {
    const u = ((t * 0.35 + i * 0.25) % 1);
    ctx.fillStyle = rgba('#c8cde0', 0.35 * (1 - u));
    ctx.beginPath(); ctx.arc(RX - 120 - u * 60, ground - 50 - u * 80, 16 + u * 30, 0, Math.PI * 2); ctx.fill();
  }

  // ---- fuel / runway gauge (left) ----
  const GX = 175, GY0 = 620, GY1 = 960, GW = 54;
  const gk = K.popIn(t, Math.max(0.2, tSeed - 0.4), 0.45);
  if (gk > 0) {
    const seedFill = 0.34 * smooth(clamp((t - tSeed) / 1.2));
    const drain = smooth(clamp((t - tRun) / 1.6));
    const fill = t < tRun ? seedFill : lerp(0.34, 0.07, drain);
    const isRun = t > tRun;
    ctx.save(); ctx.globalAlpha = Math.min(1, gk);
    roundRect(ctx, GX - GW / 2 - 8, GY0 - 8, GW + 16, GY1 - GY0 + 16, 18); ctx.fillStyle = '#121528'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke();
    const h = (GY1 - GY0) * fill;
    const blink = isRun && drain > 0.9 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 5)) : 1;
    roundRect(ctx, GX - GW / 2, GY1 - h, GW, Math.max(10, h), 12); ctx.fillStyle = rgba(isRun ? mixHex(ACC, danger, drain) : ACC, blink); ctx.fill();
    // tick marks
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2;
    for (let i = 1; i < 6; i++) { const y = lerp(GY1, GY0, i / 6); ctx.beginPath(); ctx.moveTo(GX + GW / 2 - 14, y); ctx.lineTo(GX + GW / 2, y); ctx.stroke(); }
    ctx.restore();
    // label above the gauge: "$15M" then "RUNWAY"
    const lab = isRun ? String(P.runway || 'RUNWAY') : String(P.seed || '$10M');
    const lk = isRun ? K.popIn(t, tRun, 0.4) : K.popIn(t, tSeed, 0.4);
    if (lk > 0) K.drawLabel(ctx, GX + 40, GY0 - 22, Math.min(1.05, lk), { text: lab, size: isRun ? 26 : 32, accent: !isRun });
    if (!isRun) { const sk = K.popIn(t, tSeed + 0.5, 0.4); if (sk > 0) K.drawLabel(ctx, GX + 60, GY0 - 92, Math.min(1.05, sk), { text: String(P.seedLabel || 'Seed'), size: 24 }); }
    if (isRun && P.runwayLeft) { const rk = K.popIn(t, tRun + 1.2, 0.4); if (rk > 0) K.drawLabel(ctx, GX + 100, 1000, Math.min(1.05, rk), { text: String(P.runwayLeft), size: 28, dot: true }); }
  }
  if (P.lead) { const lk = K.popIn(t, tLead, 0.4) * (1 - smooth((t - b2 + 0.6) / 0.5)); if (lk > 0.01) K.drawLabel(ctx, 487, 1000, Math.min(1.05, lk), { text: String(P.lead), size: 28, dot: true }); }

  // ---- beat 1: the crowd + user counter (fades out for beat 2) ----
  const out1 = 1 - smooth((t - b2 + 0.4) / 0.6);
  if (out1 > 0.01) {
    ctx.save(); ctx.globalAlpha = out1;
    // fence
    ctx.strokeStyle = '#5d6582'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(600, ground - 60); ctx.lineTo(1000, ground - 60); ctx.stroke();
    for (let x = 610; x < 1000; x += 40) { ctx.beginPath(); ctx.moveTo(x, ground - 60); ctx.lineTo(x, ground); ctx.stroke(); }
    // crowd pops in behind/at the fence
    for (let i = 0; i < 7; i++) {
      const k = K.popIn(t, tUsers + 0.15 + i * 0.16, 0.35);
      if (k <= 0) continue;
      const x = 630 + i * 46 + (i % 2) * 8, y = ground + 18 - (i % 2) * 22;
      K.drawPerson(ctx, x, y, 0.62 * Math.min(1, k), { t: t + i, pose: i % 3 === 0 ? 'point' : 'stand', mood: 'happy', skin: i % 5, hair: (i + 2) % 5, shirt: (i + 1) % 5, hairStyle: ['short', 'long', 'bun', 'curly'][i % 4], seed: 30 + i, look: -0.6 });
    }
    // counter panel
    const ck = K.popIn(t, tUsers, 0.45);
    if (ck > 0) {
      ctx.save(); ctx.translate(690, 640); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
      roundRect(ctx, -150, -100, 300, 200, 22); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke();
      const val = String(P.users || '1M+');
      const num = parseFloat(val.replace(/[^0-9.]/g, '')) || 0;
      const cu = clamp((t - tUsers) / 1.1);
      const shown = cu < 1 && num ? val.replace(/[0-9.]+/, (num * smooth(cu)).toFixed(1)) : val;
      ctx.font = H.fitText(ctx, val, 'display', 84, 40, 270).font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC;
      ctx.fillText(shown, 0, -30);
      const lines = H.wrap(ctx, String(P.usersLabel || 'users'), 'ui', 24, 260);
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff';
      (Array.isArray(lines) ? lines : [String(lines)]).slice(0, 2).forEach((ln, i) => ctx.fillText(typeof ln === 'string' ? ln : ln.text, 0, 38 + i * 30));
      ctx.restore();
    }
    ctx.restore();
  }

  // ---- beat 2: the fuel truck with the planned round ----
  if (t > tRound - 0.2) {
    const inU = smooth(clamp((t - tRound) / 1.6));
    const backU = smooth(clamp((t - tCancel - 0.9) / 1.8));
    const tx = lerp(1250, 680, inU) + lerp(0, 520, backU);
    const bounce = inU < 1 ? Math.abs(Math.sin(t * 9)) * 3 : 0;
    drawTruck(ctx, tx, ground + 2 - bounce, String(P.round || '$50M'));
    const rl = K.popIn(t, tRound + 0.3, 0.4) * (1 - smooth((t - tCancel - 0.8) / 0.5));
    if (rl > 0.01) K.drawLabel(ctx, Math.min(680, tx), 640, Math.min(1.05, rl), { text: String(P.roundLabel || 'Planned round'), size: 28, dot: true });
    if (P.valuation) { const vk = K.popIn(t, tVal, 0.4) * (1 - smooth((t - tCancel - 0.8) / 0.5)); if (vk > 0.01) K.drawLabel(ctx, Math.min(680, tx), 560, Math.min(1.05, vk), { text: String(P.valuation), size: 30, accent: true }); }
    if (t > tCancel) {
      const sx = lerp(680, 1280, backU);
      K.drawStamp(ctx, sx, 900, 1.0, { kind: 'cross', text: String(P.stamp || 'CANCELLED'), land: (t - tCancel) / 0.5 });
    }
  }

  function drawTruck(c, x, y, text) {
    c.save(); c.translate(x, y);
    // shadow
    c.fillStyle = 'rgba(0,0,0,0.3)'; c.beginPath(); c.ellipse(0, 0, 200, 14, 0, 0, Math.PI * 2); c.fill();
    // chassis
    roundRect(c, -190, -70, 380, 26, 6); c.fillStyle = '#2a3358'; c.fill();
    // cab (front faces left, toward the rocket)
    roundRect(c, -200, -170, 110, 110, 16); c.fillStyle = '#4f8fd6'; c.fill();
    roundRect(c, -186, -156, 62, 46, 8); c.fillStyle = '#bfe0ff'; c.fill();
    // tank
    roundRect(c, -80, -200, 270, 132, 60); c.fillStyle = '#e8edf8'; c.fill();
    c.fillStyle = '#c6cde3'; c.fillRect(-40, -88, 200, 14);
    const ft = H.fitText(c, text, 'display', 50, 26, 220); c.font = ft.font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#1a1d36';
    c.fillText(ft.text, 55, -136);
    // wheels
    for (const wx of [-150, 40, 140]) { c.beginPath(); c.arc(wx, -40, 32, 0, Math.PI * 2); c.fillStyle = '#171a26'; c.fill(); c.beginPath(); c.arc(wx, -40, 12, 0, Math.PI * 2); c.fillStyle = '#8b93ad'; c.fill(); }
    c.restore();
  }

  function drawRocket(c, x, y, s, fl, tt) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (fl > 0.02) {
      const f = 30 + 26 * fl + Math.sin(tt * 40) * 6 * fl;
      c.fillStyle = rgba('#ffb347', 0.9 * fl);
      c.beginPath(); c.moveTo(-18, -4); c.quadraticCurveTo(0, f * 1.4, 18, -4); c.closePath(); c.fill();
      c.fillStyle = rgba('#fff1c4', fl);
      c.beginPath(); c.moveTo(-9, -4); c.quadraticCurveTo(0, f * 0.8, 9, -4); c.closePath(); c.fill();
    }
    c.fillStyle = '#5b6aa8';
    c.beginPath(); c.moveTo(-30, -20); c.lineTo(-56, 2); c.lineTo(-52, -52); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(30, -20); c.lineTo(56, 2); c.lineTo(52, -52); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-32, -10); c.lineTo(-32, -110); c.quadraticCurveTo(-30, -170, 0, -200); c.quadraticCurveTo(30, -170, 32, -110); c.lineTo(32, -10); c.closePath();
    c.fillStyle = '#e8edf8'; c.fill();
    c.save(); c.clip(); c.fillStyle = '#c6cde3'; c.fillRect(8, -210, 40, 210); c.restore();
    c.beginPath(); c.moveTo(-22, -158); c.quadraticCurveTo(0, -150, 22, -158); c.quadraticCurveTo(14, -186, 0, -200); c.quadraticCurveTo(-14, -186, -22, -158); c.fillStyle = danger; c.fill();
    c.beginPath(); c.arc(0, -100, 16, 0, Math.PI * 2); c.fillStyle = '#2a3358'; c.fill();
    c.lineWidth = 5; c.strokeStyle = '#8b93ad'; c.stroke();
    c.beginPath(); c.arc(-4, -104, 5, 0, Math.PI * 2); c.fillStyle = rgba(ACC, 0.8); c.fill();
    c.fillStyle = '#8b93ad'; c.fillRect(-26, -16, 52, 8);
    c.restore();
  }
}
