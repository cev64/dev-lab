// Scene "night-shift" (full frame, 1 beat). An AI that keeps working on one request for hours: a room with a big
// window and a wall clock; the kit robot works at a desk with a laptop. Mode pills pop; on handCue a person hands it a
// single request card and walks off; on hoursCue time-lapse starts (sky cycles night/day, the clock spins, an HOURS
// counter runs up) and on dayCue a "1 day+" badge lands. Ends settled (robot still working, counter held).
// Fits: long-running agents, "works on its own for hours / overnight / more than a day".
// params: where ("In the app"; "" = none), modeText ("Long-running mode"; legacy alias `mode`), task ("1 request"), hours (counter end, 25),
//         unit ("HOURS"), dayBadge ("1 DAY+"; "" = none); cues modeCue, handCue, hoursCue, dayCue (word, "word#n" or
//         seconds). First used 2026-12-12 (a coding agent that keeps working on one request for over a day).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { // cue: narration word ("word#n" = nth occurrence) or scene seconds; else the fraction default
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const tMode = at(P.modeCue, D * 0.12) - 0.25;
  const tHand = at(P.handCue, D * 0.35) - 0.1;
  const tHours = at(P.hoursCue, D * 0.65) - 0.6;
  const tDay = at(P.dayCue, D * 0.85) - 0.5;

  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });

  // ---------- time-lapse window
  const lapse = Math.max(0, t - tHours);
  const cyc = lapse * 0.55;                            // sky cycles per second once the time-lapse starts
  const dayness = lapse > 0 ? 0.5 - 0.5 * Math.cos(cyc * Math.PI * 2) : 0; // 0 night -> 1 day
  const WX = 110, WY = 430, WW = 380, WH = 300;
  ctx.save(); roundRect(ctx, WX, WY, WW, WH, 12); ctx.clip();
  const sk = ctx.createLinearGradient(0, WY, 0, WY + WH);
  sk.addColorStop(0, mixHex('#0d1230', '#5fa4e8', dayness)); sk.addColorStop(1, mixHex('#2a2a5e', '#bfe0ff', dayness));
  ctx.fillStyle = sk; ctx.fillRect(WX, WY, WW, WH);
  // sun / moon arc across the window
  const a = (cyc % 1) * Math.PI;
  const bodyX = WX + WW * (0.1 + 0.8 * ((cyc * 2) % 1)), bodyY = WY + WH * 0.75 - Math.sin(((cyc * 2) % 1) * Math.PI) * WH * 0.5;
  if (lapse > 0) { ctx.beginPath(); ctx.arc(bodyX, bodyY, 26, 0, Math.PI * 2); ctx.fillStyle = dayness > 0.5 ? '#ffd65c' : '#e8ecff'; ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(WX + WW * 0.75, WY + 70, 26, 0, Math.PI * 2); ctx.fillStyle = '#e8ecff'; ctx.fill(); }
  void a;
  for (let i = 0; i < 8; i++) { const bh = 60 + ((i * 37) % 90); ctx.fillStyle = mixHex('#151a3a', '#6f8fbf', dayness); roundRect(ctx, WX + i * 52 - 6, WY + WH - bh, 44, bh + 6, 3); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#c7cbe0'; ctx.lineWidth = 12; roundRect(ctx, WX, WY, WW, WH, 12); ctx.stroke();
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(WX + WW / 2, WY); ctx.lineTo(WX + WW / 2, WY + WH); ctx.stroke();

  // ---------- wall clock (spins during the time-lapse)
  const hrs = 21 + (lapse > 0 ? lapse * 9 : t * 0.05);
  K.drawClock(ctx, 820, 790, 0.9, { t: 0, hour: hrs, speed: 0, shadow: false });

  // ---------- desk + laptop + robot working
  const DX = 640, DF = 1030;
  K.drawRobot(ctx, DX + 40, DF - 60, 1.15, { t, state: t > tHand + 0.8 ? 'working' : 'idle', seed: 5 });
  K.drawDesk(ctx, DX, DF, 1.25);
  K.drawLaptop(ctx, DX - 20, DF - 110 * 1.25 + 4, 0.95, { t, screen: 'code', typing: t > tHand + 0.8 ? 1.5 : 0 });
  // the request card pinned by the laptop once handed over
  const cardFly = smooth((t - tHand) / 0.7);
  if (t > tHand - 0.3) {
    const cx = lerp(300, DX + 120, cardFly), cy = lerp(800, DF - 160, cardFly) - Math.sin(cardFly * Math.PI) * 90;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(lerp(-0.2, 0.08, cardFly));
    roundRect(ctx, -70, -46, 140, 92, 12); ctx.fillStyle = '#f2f4fa'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.stroke();
    ctx.font = H.font('bold', 24); ctx.fillStyle = '#14182c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.task || '1 request', 0, 2);
    ctx.restore();
  }

  // ---------- the person: hands over the card, waves, walks off left
  const leave = clamp((t - tHand - 0.9) / 1.6);
  if (leave < 1) {
    const px = lerp(300, -120, smooth(leave));
    K.drawPerson(ctx, px, 1035, 1.6, { t, pose: t < tHand + 0.6 ? 'point' : 'stand', mood: 'happy', walk: leave > 0 ? t : 0,
      flip: leave > 0, skin: 3, hair: 0, shirt: 2, hairStyle: 'long', seed: 8, look: 0.6 });
  }

  // ---------- hours counter (bottom left, after the person leaves)
  const hk = K.popIn(t, tHours, 0.4);
  if (hk > 0) {
    ctx.save(); ctx.translate(240, 900); ctx.scale(Math.min(1.04, hk), Math.min(1.04, hk));
    roundRect(ctx, -150, -90, 300, 180, 26); ctx.fillStyle = 'rgba(8,10,24,0.88)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.6); ctx.stroke();
    const n = Math.min(Math.max(1, Math.round(+P.hours || 25)), Math.floor(lapse * 7.6) + 1);
    ctx.font = H.font('display', 84); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(n), 0, -12);
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#e8ebf8'; ctx.fillText(P.unit || 'HOURS', 0, 58);
    ctx.restore();
  }
  const db = clamp((t - tDay) / 0.5);
  if (db > 0 && P.dayBadge !== '') K.drawStamp(ctx, 500, 1010, 0.8, { kind: 'check', text: P.dayBadge || '1 DAY+', land: db });

  // ---------- pills
  const mk = K.popIn(t, tMode, 0.4);
  if (mk > 0) K.drawLabel(ctx, 700, 480, mk, { text: P.modeText || P.mode || 'Long-running mode', size: 32, accent: true });
  const wk = K.popIn(t, 0.1, 0.4);
  const where = P.where == null ? 'In the app' : P.where;
  if (wk > 0 && where) K.drawLabel(ctx, 700, 552, wk, { text: where, size: 26, dot: true });
}
