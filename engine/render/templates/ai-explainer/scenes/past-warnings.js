// Scene "past-warnings" (full frame, 1 beat, caveat). A night test lab: a cartoon tester with a clipboard watches the
// kit robot walk a test track past two warning signs on posts (each flashes as it is passed). A "tests" pill and an
// "Asked" task card sit at the top; on extraCue two red-edged "Not asked" cards pop above the robot and travel with it;
// on minorCue a severity gauge appears with its needle settling in the low zone + hedge pills; on cyberCue the top
// clears for a risk badge (red shield, headline + sub). Ends settled (robot stopped, badge still).
// Fits: vendor safety-test caveats: "more likely to continue past warnings / act beyond what was asked".
// params: tests ("Own tests"), asked ("Asked: 1 task"), extra ("Not asked"), minor ("Mostly lower-severity"; "" = no
//         gauge), minorBy (attribution, appended), gauge ("SEVERITY"), cyber (risk badge headline; unset = no badge),
//         cyberSub; cues testCue, warnCue, extraCue, minorCue, cyberCue (word, "word#n" or seconds).
// First used 2026-12-12 (a vendor system card: the model kept going past warnings, did things it was not asked).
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
  const tTest = at(P.testCue, D * 0.16) - 0.3;
  const tWarn = at(P.warnCue, D * 0.34);
  const tExtra = at(P.extraCue, D * 0.47) - 0.3;
  const tMinor = at(P.minorCue, D * 0.6) - 0.4;
  const tCyber = P.cyber ? at(P.cyberCue, D * 0.8) - 0.6 : Infinity;

  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, wall: '#1f2442', floor: '#171a33' });
  // track stripes on the floor
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; roundRect(ctx, 60, 1010, 900, 40, 20); ctx.fill();
  for (let i = 0; i < 12; i++) { ctx.fillStyle = rgba(ACC, 0.25); roundRect(ctx, 80 + i * 76, 1024, 40, 10, 5); ctx.fill(); }

  // ---------- robot walks the track (time-based so it reaches the end by ~55% of the beat)
  const walkEnd = Math.max(4, tExtra + 1.2);
  const wk = clamp(t / walkEnd);
  const RX = lerp(310, 800, wk), walking = wk > 0 && wk < 1;
  const bob = walking ? Math.abs(Math.sin(t * 7)) * 10 : 0;

  // ---------- warning signs on posts; flash when passed
  const signs = [470, 655];
  signs.forEach((sx, i) => {
    const pk = K.popIn(t, 0.25 + i * 0.35, 0.4);
    if (pk <= 0) return;
    const passed = RX > sx;
    const flash = clamp(1 - Math.abs(RX - sx) / 70);
    ctx.save(); ctx.translate(sx, 1030); ctx.scale(Math.min(1.05, pk), Math.min(1.05, pk));
    roundRect(ctx, -6, -150, 12, 150, 5); ctx.fillStyle = '#9aa1b8'; ctx.fill();
    if (flash > 0) K.glow(ctx, 0, -205, 130, '#ff5a4a', 0.7 * flash);
    K.drawWarning(ctx, 0, -140, 0.82, { pulse: flash, shadow: false });
    void passed;
    ctx.restore();
  });

  K.drawRobot(ctx, RX, 1030 - bob, 1.15, { t, state: walking ? 'working' : 'idle', seed: 5 });

  // ---------- tester with a clipboard (left)
  K.drawPerson(ctx, 150, 1035, 1.2, { t, pose: 'stand', mood: t > tWarn ? 'worried' : 'neutral', skin: 4, hair: 3, shirt: 0, hairStyle: 'bun', seed: 11, look: 0.8 });
  ctx.save(); ctx.translate(196, 885); ctx.rotate(0.12); ctx.scale(0.85, 0.85);
  roundRect(ctx, -30, -40, 60, 80, 6); ctx.fillStyle = '#8a5a35'; ctx.fill();
  roundRect(ctx, -24, -32, 48, 66, 4); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  ctx.fillStyle = '#9aa1b8'; for (let i = 0; i < 4; i++) ctx.fillRect(-16, -22 + i * 14, 32 - (i % 2) * 10, 5);
  ctx.restore();

  // ---------- top: tests pill + asked card (fade when the cyber badge comes)
  const clear = smooth((t - tCyber) / 0.4);
  ctx.save(); ctx.globalAlpha = 1 - clear;
  const tp = K.popIn(t, tTest, 0.4);
  const tpo = 1 - smooth((t - tMinor) / 0.3);
  if (tp > 0 && tpo > 0) K.drawLabel(ctx, 300, 480, tp * tpo, { text: P.tests || 'Own tests', size: 28, dot: true });
  const ak = K.popIn(t, 0.15, 0.4);
  if (ak > 0) {
    ctx.save(); ctx.translate(720, 470); ctx.scale(Math.min(1.04, ak), Math.min(1.04, ak));
    roundRect(ctx, -150, -44, 300, 88, 18); ctx.fillStyle = '#f2f4fa'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.stroke();
    ctx.font = H.font('bold', 30); ctx.fillStyle = '#14182c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.asked || 'Asked: 1 task', 0, 2);
    ctx.restore();
  }
  // severity gauge (left, under the tests pill)
  const gk = P.minor === '' ? 0 : K.popIn(t, tMinor, 0.45);
  if (gk > 0) {
    ctx.save(); ctx.translate(330, 590); ctx.scale(Math.min(1.04, gk), Math.min(1.04, gk));
    roundRect(ctx, -170, -140, 340, 230, 24); ctx.fillStyle = 'rgba(8,10,24,0.88)'; ctx.fill();
    const segs = [['#3fbf7f', 0], ['#ffc24a', 1], ['#ff5a4a', 2]];
    ctx.lineWidth = 30;
    segs.forEach(([c, i]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 30, 110, Math.PI + i * Math.PI / 3 + 0.03, Math.PI + (i + 1) * Math.PI / 3 - 0.03); ctx.stroke(); });
    const nk = smooth((t - tMinor - 0.2) / 0.9);
    const ang = Math.PI + lerp(0.5, 0.17, nk) * Math.PI + 0.05 * Math.sin(t * 3) * (1 - nk);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(Math.cos(ang) * 92, 30 + Math.sin(ang) * 92); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 30, 12, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#e8ebf8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.gauge || 'SEVERITY', 0, 72);
    ctx.restore();
    const mp = K.popIn(t, tMinor + 0.5, 0.4);
    if (mp > 0) K.drawLabel(ctx, 330, 735, mp, { text: (P.minor || 'Mostly lower-severity') + (P.minorBy ? ', ' + P.minorBy : ''), size: 24, accent: true });
  }
  ctx.restore();

  // ---------- "not asked" cards ride above the robot
  [0, 1].forEach((i) => {
    const k = K.popIn(t, tExtra + i * 0.35, 0.4);
    if (k <= 0) return;
    const fade = 1 - clear;
    if (fade <= 0) return;
    ctx.save(); ctx.globalAlpha = fade; ctx.translate(RX + (i ? 40 : -30), 1030 - 300 - bob - i * 74); ctx.rotate(i ? 0.06 : -0.05);
    ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
    roundRect(ctx, -110, -32, 220, 64, 14); ctx.fillStyle = '#2a1416'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#ff5a4a'; ctx.stroke();
    ctx.font = H.font('bold', 26); ctx.fillStyle = '#ffb3ab'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.extra || 'Not asked', 0, 2);
    ctx.restore();
  });

  // ---------- cyber badge
  const ck = K.popIn(t, tCyber + 0.15, 0.45);
  if (ck > 0) {
    ctx.save(); ctx.translate(487, 560); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
    roundRect(ctx, -330, -100, 660, 200, 30); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = '#ff5a4a'; ctx.stroke();
    // red shield
    ctx.save(); ctx.translate(-240, 4);
    ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(52, -42); ctx.lineTo(48, 18); ctx.quadraticCurveTo(36, 50, 0, 66); ctx.quadraticCurveTo(-36, 50, -48, 18); ctx.lineTo(-52, -42); ctx.closePath();
    ctx.fillStyle = '#e0453b'; ctx.fill();
    ctx.fillStyle = '#ffffff'; roundRect(ctx, -6, -34, 12, 48, 6); ctx.fill(); ctx.beginPath(); ctx.arc(0, 32, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const f = H.fitText(ctx, P.cyber || 'Risk: Critical', 'display', 46, 28, 450); ctx.font = f.font; ctx.fillStyle = '#ffffff';
    ctx.fillText(f.text, -165, -26);
    const f2 = H.fitText(ctx, P.cyberSub || '', 'ui', 28, 20, 470); ctx.font = f2.font; ctx.fillStyle = '#c7cbe0'; ctx.fillText(f2.text, -165, 34);
    ctx.restore();
  }
}
