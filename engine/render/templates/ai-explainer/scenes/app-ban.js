// Scene "app-ban" (full frame, 1 beat ~6-9 s). Night room: a consent card at the top (rule text + a check that lands
// on consentCue), then a big generic dating-app phone with a cartoon profile; a month calendar card flips in on
// monthCue, a stamp (`stamp`, e.g. BANNED) slams on the phone on banCue and the screen greys out; app tiles (text
// names only) on the right lock one by one: the first with the stamp, the rest from spreadCue.
// Fits: an account banned / suspended across a group of apps, "the rule allows X, but the platform still banned him".
// No logos: app names are plain text; the profile is a generic kit cartoon.
// params: consent ('' hides the card), month, apps (<= 3 names), stamp ("BANNED"),
//         cues: consentCue, monthCue, banCue, spreadCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, easeOutCubic, roundRect } = H;
  const at = (w, d) => { const v = w ? info.timeOf(w) : null; return v == null ? d : v; };
  const tCons = at(P.consentCue, 1.5) - 0.2, tMonth = at(P.monthCue, D * 0.45) - 0.3, tBan = at(P.banCue, D * 0.6) - 0.35;
  const tSpread = at(P.spreadCue, D * 0.82) - 0.4;
  const apps = (P.apps || ['App one', 'App two', 'App three']).slice(0, 3);
  const RED = '#ff4d5e';

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tBan, zoom: 1.0, x: 487, y: 725 }, { t: tBan + 0.25, zoom: 1.03, x: 487, y: 750 }, { t: D, zoom: 1.01, x: 487, y: 735 }]);
  K.cameraShake(ctx, t, tBan + 0.15, 0.35, 10);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: true });

  // ---- consent card (top)
  if (P.consent !== '') {
    const k = K.popIn(t, 0.05, 0.45);
    ctx.save(); ctx.translate(487, 488); ctx.scale(Math.min(1.03, k), Math.min(1.03, k));
    roundRect(ctx, -345, -58, 690, 116, 26); ctx.fillStyle = 'rgba(12,14,26,0.9)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
    // two speech icons, the first gets the check
    for (const [ix, lit] of [[-290, true], [-220, false]]) {
      roundRect(ctx, ix - 28, -24, 56, 40, 12); ctx.fillStyle = lit ? '#3d6fd8' : '#4b5270'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(ix - 10, 16); ctx.lineTo(ix - 16, 30); ctx.lineTo(ix + 4, 16); ctx.fill();
    }
    const ck = clamp((t - tCons) / 0.35);
    if (ck > 0) {
      ctx.save(); ctx.translate(-268, -26); ctx.scale(ck, ck);
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      ctx.strokeStyle = '#141829'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-2, 6); ctx.lineTo(9, -6); ctx.stroke();
      ctx.restore();
    }
    const f = H.fitText(ctx, P.consent || 'Rule text', 'bold', 32, 20, 470);
    ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, -170, 2);
    ctx.restore();
  }

  // ---- phone with the profile
  const PX = 320, PW = 300, PY0 = 590, PH = 430;
  const banned = clamp((t - tBan - 0.25) / 0.4);
  K.shadow(ctx, PX, PY0 + PH + 6, 260);
  roundRect(ctx, PX - PW / 2, PY0, PW, PH, 36); ctx.fillStyle = '#161927'; ctx.fill();
  const SX0 = PX - PW / 2 + 12, SW = PW - 24, SY0 = PY0 + 12, SH = PH - 24;
  ctx.save(); roundRect(ctx, SX0, SY0, SW, SH, 26); ctx.clip();
  ctx.fillStyle = '#fbf7f2'; ctx.fillRect(SX0, SY0, SW, SH);
  const g = ctx.createLinearGradient(0, SY0 + 50, 0, SY0 + 300); g.addColorStop(0, '#f3e4c8'); g.addColorStop(1, '#d9c09a');
  ctx.fillStyle = g; ctx.fillRect(SX0 + 14, SY0 + 50, SW - 28, 250);
  K.drawPerson(ctx, PX - 10, SY0 + 440, 1.3, { t, pose: 'stand', mood: banned > 0.5 ? 'worried' : 'happy', skin: 2, hair: 1, hairStyle: 'short', shirt: '#22263a', seed: 3 });
  ctx.fillStyle = '#fbf7f2'; ctx.fillRect(SX0, SY0 + 300, SW, SH);
  ctx.fillStyle = '#d7d2c6'; roundRect(ctx, SX0 + 18, SY0 + 324, 160, 18, 9); ctx.fill(); roundRect(ctx, SX0 + 18, SY0 + 356, 110, 14, 7); ctx.fill();
  heartGlyph(ctx, SX0 + 30, SY0 + 26, 10, '#e0607e');
  ctx.fillStyle = '#c4c9d6'; roundRect(ctx, SX0 + 50, SY0 + 18, 90, 16, 8); ctx.fill();
  if (banned > 0) { ctx.fillStyle = `rgba(40,44,60,${0.72 * banned})`; ctx.fillRect(SX0, SY0, SW, SH); }
  ctx.restore();
  if (t > tBan) K.drawStamp(ctx, PX, PY0 + PH * 0.62 + 95, 0.95, { kind: 'cross', text: P.stamp || 'BANNED', land: clamp((t - tBan) / 0.5) });

  // ---- month calendar card
  const mk = K.popIn(t, tMonth, 0.45);
  if (mk > 0 && P.month !== '') {
    ctx.save(); ctx.translate(712, 640); ctx.scale(Math.min(1.04, mk), Math.min(1.04, mk));
    roundRect(ctx, -110, -52, 220, 104, 18); ctx.fillStyle = '#f6f3ec'; ctx.fill();
    ctx.save(); roundRect(ctx, -110, -52, 220, 104, 18); ctx.clip(); ctx.fillStyle = RED; ctx.fillRect(-110, -52, 220, 32); ctx.restore();
    for (const rx of [-70, 70]) { roundRect(ctx, rx - 5, -62, 10, 24, 5); ctx.fillStyle = '#2d3248'; ctx.fill(); }
    const f = H.fitText(ctx, P.month || 'Month', 'display', 40, 24, 210);
    ctx.font = f.font; ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 18);
    ctx.restore();
  }

  // ---- app tiles lock one by one
  apps.forEach((name, i) => {
    const tLock = i === 0 ? tBan + 0.2 : tSpread + (i - 1) * 0.45;
    const tIn = Math.min(tBan - 0.1, tLock - 0.3);
    const k = K.popIn(t, i === 0 ? tIn : tSpread - 0.3 + (i - 1) * 0.45, 0.4); if (k <= 0) return;
    const y = 770 + i * 96, lk = clamp((t - tLock) / 0.35);
    ctx.save(); ctx.translate(712, y); ctx.scale(Math.min(1.04, k), Math.min(1.04, k));
    roundRect(ctx, -118, -38, 236, 76, 20); ctx.fillStyle = lk > 0.5 ? '#3a3f55' : '#e0607e'; ctx.fill();
    heartGlyph(ctx, -90, 0, 11, '#ffffff');
    const f = H.fitText(ctx, name, 'bold', 30, 18, 135);
    ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, -68, 2);
    if (lk > 0) { ctx.save(); ctx.translate(88, 0); const s = 0.5 * (1 + 0.3 * (1 - easeOutCubic(lk))); ctx.scale(s, s); K.drawLock(ctx, 0, 60, 1, { open: 0, shadow: false }); ctx.restore(); }
    ctx.restore();
  });
  ctx.restore();
}

function heartGlyph(ctx, x, y, r, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(r / 20, r / 20); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-34, -4, -20, -32, 0, -14); ctx.bezierCurveTo(20, -32, 34, -4, 0, 18); ctx.fill();
  ctx.restore();
}
