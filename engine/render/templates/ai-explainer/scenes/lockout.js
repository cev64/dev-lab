// Scene "lockout" (full frame). Night room: a cartoon user sits at a desk with a laptop on the right; a big generic
// chat window floats on the left (grey message bars only, nothing readable or graphic). Escalation ladder:
// on warnCue an amber `warn` strip slides into the chat; on endCue an `ended` banner drops, the input greys and a
// small lock + `reopen` pill appear; on pauseCue a shutter rolls down over the window, a padlock drops onto it, a
// `paused` stamp slams and an `hours`:00:00 countdown starts (hours 0 = no countdown). 3 step chips (right, above
// the user) light up in turn. First used 2026-12-10 (a chatbot that can warn, end a chat and pause an account).
// modes: "steps" (one beat ~8-12 s, the full ladder on its cues) | "hook" (cold open: ended + pause land in ~1.6 s).
// Fits: "the AI can now warn you / end the chat / lock or pause your account" stories.
// params: mode, app ("AI chat"), warn ("Warning"), ended ("Chat ended"), reopen ("Can't reopen"), paused
// ("PAUSED"), hours (24), steps [3] (chip texts; default warn / ended / paused); cues warnCue, endCue,
// pauseCue: narration words ("word#n" = its (n+1)th time in the scene) or scene seconds.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const hook = P.mode === 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const paused = String(P.paused || 'PAUSED'), hours = Math.max(0, Math.min(99, Math.round(+(P.hours == null ? 24 : P.hours))));
  const stepText = P.steps || [];
  const tWarn = hook ? -1 : at(P.warnCue, D * 0.15) - 0.15;
  const tEnd = hook ? 0.0 : at(P.endCue, D * 0.42) - 0.1;
  const tPause = hook ? 0.45 : at(P.pauseCue, D * 0.72) - 0.35;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 470, y: 720 }]);
  K.cameraShake && t > tPause + 0.75 && t < tPause + 1.1 && K.cameraShake(ctx, t, tPause + 0.75, 0.3, 5);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });

  // ---------- the user at the desk (right) ----------
  const DX = 735, FY = 1035;
  K.drawDesk(ctx, DX, FY, 0.95);
  const ended = t > tEnd + 0.3, isPaused = t > tPause + 0.6;
  const mood = isPaused ? 'shocked' : ended ? 'worried' : t > tWarn + 0.4 ? 'worried' : 'neutral';
  K.drawPerson(ctx, DX + 95, FY, 1.35, { t, pose: 'sit-laptop', typing: ended ? 0 : 1.4, mood, skin: 2, hair: 1,
    shirt: '#3f7d6e', hairStyle: 'short', seed: 12, flip: true, look: -0.6 });
  K.drawLaptop(ctx, DX - 40, FY - 104, 0.62, { t, screen: isPaused ? 'blank' : 'chat', glow: !isPaused });

  // link line from the laptop to the floating window
  ctx.save(); ctx.setLineDash([6, 10]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = rgba('#ffffff', isPaused ? 0.12 : 0.28); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(DX - 60, FY - 190); ctx.quadraticCurveTo(620, 820, 560, 780); ctx.stroke(); ctx.restore();

  // ---------- chat window (left) ----------
  const X0 = 125, X1 = 550, Y0 = 440, Y1 = 960, W = X1 - X0;
  const fl = K.bob(t, 4, 0.8);
  ctx.save(); ctx.translate(0, fl);
  roundRect(ctx, X0 + 6, Y0 + 14, W, Y1 - Y0, 30); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
  roundRect(ctx, X0, Y0, W, Y1 - Y0, 30); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  ctx.save(); roundRect(ctx, X0, Y0, W, 74, 30); ctx.clip(); ctx.fillStyle = '#dfe3ee'; ctx.fillRect(X0, Y0, W, 74); ctx.restore();
  [0, 1, 2].forEach((i) => { ctx.beginPath(); ctx.arc(X0 + 34 + i * 26, Y0 + 37, 8, 0, Math.PI * 2); ctx.fillStyle = ['#e5484d', '#f5b83d', '#46c26b'][i]; ctx.fill(); });
  ctx.font = H.font('ui', 28); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  { const ft = H.fitText(ctx, String(P.app || 'AI chat'), 'ui', 28, 18, W - 150); ctx.font = ft.font; }
  ctx.fillText(String(P.app || 'AI chat'), X0 + 124, Y0 + 39);

  // message bars (keep arriving until the chat ends)
  const live = Math.min(t, Math.max(0, tEnd)) + (hook ? 3 : 1.5);
  const nMsg = Math.floor(live * 1.2) + 3;
  ctx.save(); roundRect(ctx, X0, Y0 + 80, W, Y1 - Y0 - 180, 0); ctx.clip();
  for (let i = 0; i < nMsg; i++) {
    const age = live - (i - 3) / 1.2;
    const k = clamp(age / 0.3);
    const right = i % 2 === 0;
    const y = Y1 - 200 - (nMsg - 1 - i) * 84 - 30 * (1 - k);
    if (y < Y0 + 60) continue;
    const w = (right ? 210 : 260) + 30 * Math.sin(i * 1.9);
    const x = right ? X1 - 24 - w : X0 + 24;
    ctx.globalAlpha = k * (ended ? 0.4 : 1);
    roundRect(ctx, x, y, w, 62, 20); ctx.fillStyle = right ? '#4f8cff' : '#ffffff'; ctx.fill();
    if (!right) { ctx.lineWidth = 2; ctx.strokeStyle = '#d6dbe8'; ctx.stroke(); }
    roundRect(ctx, x + 18, y + 22, w - 56, 16, 8); ctx.fillStyle = right ? 'rgba(255,255,255,0.55)' : '#c3c9da'; ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.restore();

  // warning strip (slides in at the top of the messages)
  const wp = clamp((t - tWarn) / 0.4);
  if (wp > 0 && !hook) {
    const wy = Y0 + 92, wx = lerp(X0 - 60, X0 + 20, H.easeOutCubic(wp));
    ctx.save(); ctx.globalAlpha = clamp(wp * 2) * (ended ? 0.5 : 1);
    roundRect(ctx, wx, wy, W - 40, 76, 18); ctx.fillStyle = '#ffe9b3'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#f5a524'; ctx.stroke();
    // triangle
    const tx = wx + 44, ty = wy + 38, pulse = 1 + 0.08 * Math.sin(t * 8) * (ended ? 0 : 1);
    ctx.save(); ctx.translate(tx, ty); ctx.scale(pulse, pulse);
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(24, 18); ctx.lineTo(-24, 18); ctx.closePath(); ctx.fillStyle = '#f5a524'; ctx.fill();
    ctx.fillStyle = '#3a2700'; roundRect(ctx, -3, -9, 6, 15, 3); ctx.fill(); ctx.beginPath(); ctx.arc(0, 11, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    { const ft = H.fitText(ctx, String(P.warn || 'Warning'), 'bold', 30, 18, W - 150); ctx.font = ft.font; } ctx.fillStyle = '#3a2700'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.warn || 'Warning'), wx + 84, wy + 40);
    ctx.restore();
  }

  // input bar
  const iy = Y1 - 92;
  roundRect(ctx, X0 + 22, iy, W - 44, 62, 31); ctx.fillStyle = ended ? '#d0d4df' : '#e8ebf3'; ctx.fill();
  roundRect(ctx, X0 + 48, iy + 22, 150, 18, 9); ctx.fillStyle = ended ? '#bfc4d2' : '#b8bfd3'; ctx.fill();
  ctx.beginPath(); ctx.arc(X1 - 56, iy + 31, 20, 0, Math.PI * 2); ctx.fillStyle = ended ? '#b8bfd3' : '#3b4672'; ctx.fill();

  // "Chat ended" banner + can't-reopen pill
  const eb = K.popIn(t, tEnd, 0.45);
  if (eb > 0) {
    const cy = Y0 + 330;
    ctx.save(); ctx.translate((X0 + X1) / 2, cy); ctx.scale(eb, eb);
    roundRect(ctx, -W / 2 + 26, -44, W - 52, 88, 22); ctx.fillStyle = '#1b2140'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
    { const ft = H.fitText(ctx, String(P.ended || 'Chat ended'), 'bold', 34, 20, W - 100); ctx.font = ft.font; } ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.ended || 'Chat ended'), 0, 2);
    ctx.restore();
    if (!hook) {
      const rp = K.popIn(t, tEnd + 0.9, 0.4);
      if (rp > 0) {
        K.drawLock(ctx, X0 + 120, cy + 175, 0.42 * rp, { shadow: false });
        K.drawLabel(ctx, (X0 + X1) / 2 + 40, cy + 140, rp, { text: P.reopen || "Can't reopen", size: 28 });
      }
    }
  }

  // ---------- the pause: shutter + padlock + stamp + countdown ----------
  const sh = H.easeInOutCubic ? H.easeInOutCubic(clamp((t - tPause) / 0.45)) : clamp((t - tPause) / 0.45);
  if (sh > 0) {
    ctx.save(); roundRect(ctx, X0, Y0, W, Y1 - Y0, 30); ctx.clip();
    const hY = lerp(Y0, Y1, sh);
    ctx.fillStyle = '#22283f'; ctx.fillRect(X0, Y0, W, hY - Y0);
    ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 4;
    for (let y = Y0 + 24; y < hY - 6; y += 34) { ctx.beginPath(); ctx.moveTo(X0, y); ctx.lineTo(X1, y); ctx.stroke(); }
    roundRect(ctx, X0, hY - 18, W, 18, 6); ctx.fillStyle = '#3a4266'; ctx.fill();
    ctx.restore();
  }
  // padlock drops
  const lt = t - (tPause + 0.35);
  if (lt > 0) {
    const fall = clamp(lt / 0.35);
    const bounce = lt > 0.35 ? Math.exp(-(lt - 0.35) * 7) * Math.sin((lt - 0.35) * 22) * 18 : 0;
    const ly = lerp(Y0 - 160, Y0 + 270, H.easeOutCubic ? fall * fall : fall) - Math.abs(bounce);
    K.drawLock(ctx, (X0 + X1) / 2, ly, 1.5, { shadow: false });
  }
  ctx.restore(); // window float

  // stamp
  const st = (t - (tPause + 0.7)) / 0.55;
  if (st > 0) K.drawStamp(ctx, (X0 + X1) / 2, Y0 + 465, 0.85, { kind: 'check', text: paused, land: st });
  // countdown pill
  const cp = hours > 0 ? K.popIn(t, tPause + 1.25, 0.4) : 0;
  if (cp > 0) {
    const left = Math.max(0, hours * 3600 - Math.floor((t - (tPause + 1.25)) * 1)); // ticks down a second per second
    const hh = String(Math.floor(left / 3600)).padStart(2, '0'), mm = String(Math.floor((left % 3600) / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
    K.drawLabel(ctx, (X0 + X1) / 2, Y1 - 14, cp, { text: `${hh}:${mm}:${ss}`, size: 30, accent: true });
  }

  // ---------- step chips (steps mode) ----------
  if (!hook) {
    const steps = [
      { n: '1', text: String(stepText[0] || P.warn || 'Warning'), at: tWarn },
      { n: '2', text: String(stepText[1] || P.ended || 'Chat ended'), at: tEnd },
      { n: '3', text: String(stepText[2] || paused), at: tPause + 0.6 },
    ];
    const cx0 = 610, cx1 = 905;
    steps.forEach((s, i) => {
      const y = 455 + i * 92;
      const appear = K.popIn(t, 0.1 + i * 0.15, 0.35);
      if (appear <= 0) return;
      const on = clamp((t - s.at) / 0.3);
      const isNow = on > 0 && (i === 2 || t < steps[i + 1].at);
      ctx.save();
      ctx.translate((cx0 + cx1) / 2, y + 36); ctx.scale(appear * (1 + 0.06 * (isNow ? Math.sin(t * 6) * 0.5 + 0.5 : 0)), appear); ctx.translate(-(cx0 + cx1) / 2, -(y + 36));
      roundRect(ctx, cx0, y, cx1 - cx0, 72, 36);
      ctx.fillStyle = on > 0 ? H.mixHex('#1b2140', ACC, on * (isNow ? 1 : 0.35)) : 'rgba(10,12,22,0.75)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx0 + 38, y + 36, 22, 0, Math.PI * 2); ctx.fillStyle = on > 0 ? '#141829' : 'rgba(255,255,255,0.18)'; ctx.fill();
      ctx.font = H.font('display', 24); ctx.fillStyle = on > 0 ? ACC : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(s.n, cx0 + 38, y + 37);
      { const ft = H.fitText(ctx, s.text, 'bold', 28, 18, cx1 - cx0 - 96); ctx.font = ft.font; } ctx.textAlign = 'left';
      ctx.fillStyle = on > 0 && isNow ? '#141829' : on > 0 ? '#ffffff' : 'rgba(255,255,255,0.6)';
      ctx.fillText(H.fitText(ctx, s.text, 'bold', 28, 18, cx1 - cx0 - 96).text, cx0 + 74, y + 37);
      ctx.restore();
      // arrow between chips
      if (i < 2) { ctx.fillStyle = rgba('#ffffff', 0.35); ctx.beginPath(); ctx.moveTo(cx0 + 30, y + 78); ctx.lineTo(cx0 + 46, y + 78); ctx.lineTo(cx0 + 38, y + 88); ctx.closePath(); ctx.fill(); }
    });
  }
  ctx.restore();
}
