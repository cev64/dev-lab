// Scene "speed-gap" (full frame, best as a 2-beat span; promoted to the library from the 2026-12-01 AI-historian
// explainer).
//  Beat 1: split screen. Left: the kit robot beside a stopwatch that counts up to `ai` ("22 MIN": the first number
//     counts, the rest is kept) on aiCue, `aiLabel` pill. Right: a generic cartoon person typing at a laptop while a
//     desk calendar flips `dayWord` 1..`days` and mugs pile up, `humanLabel` pill (humanCue). On quoteCue a verbatim
//     quote panel (text only, attribution `by`; the speaker is never drawn) slides in.
//  Beat 2: an archive wall of boxes; the robot glides along it with a scan beam and the boxes light up as it reads;
//     hedged `future` pill on futureCue; on booksCue the person at a desk gets a growing book stack and a `books` pill.
// Fits: "AI did in minutes what took a person days" + "what it could mean for a profession" stories.
// Defaults are generic placeholders; pass the story's text as params. Layout keeps text and key objects inside the
// safe box after the template's 1.10-1.15x zoom.
// params: ai ("10 MIN"), aiLabel ("AI: find it"), days (3), dayWord ("DAY"), humanLabel ("Human: write it up"),
//   quote, by ("— Name, where"), future ("Could change the field"), books ("Still writing books")
//   + cues: aiCue, humanCue, quoteCue, futureCue, booksCue ("word#n" = the (n+1)th time spoken). (`human` from the
//   first version is accepted and ignored: the calendar shows the days.)
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w)); return v == null ? d : v; };
  const bt = info.beats || [];
  const b1 = bt[1] ? bt[1].t0 : D * 0.5;
  const tAi = at(P.aiCue, 0.2), tHum = at(P.humanCue, 2), tQuote = at(P.quoteCue, b1 - 3);
  const tFut = at(P.futureCue, b1 + 1.5), tBooks = at(P.booksCue, D - 2);
  const vA = 1 - clamp((t - (b1 - 0.35)) / 0.4), vB = clamp((t - (b1 - 0.35)) / 0.4);

  ctx.save();
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 960, wall: '#1f2442' });

  if (vA > 0) {
    ctx.save(); ctx.globalAlpha = vA;
    // divider
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(485, 440, 4, 600);
    // left: robot + stopwatch
    K.glow(ctx, 270, 800, 220, ACC, 0.18);
    K.drawRobot(ctx, 228, 1035, 1.2, { t, state: 'happy', seed: 3 });
    const sw = K.popIn(t, Math.max(0, tAi - 0.25), 0.4);
    if (sw > 0) {
      const AI = String(P.ai || '10 MIN'), m = AI.match(/^(\D*)(\d+)(.*)$/), target = m ? +m[2] : 0;
      const n = Math.round(target * easeOutCubic(clamp((t - tAi + 0.2) / 0.7)));
      stopwatch(ctx, H, 375, 720, sw, !m || n >= target ? AI : `${m[1]}${n}${m[3]}`, ACC, t);
      K.drawLabel(ctx, 270, 560, sw, { text: P.aiLabel || 'AI: find it', size: 28, accent: true });
    }
    // right: historian typing, calendar, mugs
    const hu = clamp((t - tHum + 0.2) / 2.4);
    K.drawPerson(ctx, 660, 1000, 1.3, { t, pose: 'stand', talk: 0, mood: t > tQuote ? 'worried' : 'neutral', hair: 2, hairStyle: 'short', shirt: 3, skin: 2, seed: 4, look: 0.2 });
    K.drawDesk(ctx, 668, 1040, 0.95);
    K.drawLaptop(ctx, 668, 1040 - 104, 0.8, { t, screen: 'code', typing: 1 });
    const DAYS = Math.max(1, Math.round(P.days || 3)), day = Math.min(DAYS, 1 + Math.floor(hu * DAYS));
    const hp = K.popIn(t, tHum - 0.2, 0.4);
    if (hp > 0) {
      calendar(ctx, H, 790, 760, hp, `${P.dayWord || 'DAY'} ${day}`, hu, t, DAYS);
      for (let i = 0; i < Math.min(day, 5); i++) K.props.mug(ctx, 550 + i * 40, 936, 0.9, t);
      K.drawLabel(ctx, 672, 560, hp, { text: P.humanLabel || 'Human: write it up', size: 28 });
    }
    // quote panel
    const qp = K.popIn(t, tQuote - 0.3, 0.45);
    if (qp > 0) quotePanel(ctx, H, 487, 740, qp, P.quote || '"Quote goes here"', P.by || '— Name, where', ACC, clamp((t - tQuote) / 1.6));
    ctx.restore();
  }

  if (vB > 0) {
    const lt = t - b1;
    ctx.save(); ctx.globalAlpha = vB;
    // archive wall: 3 rows x 6 boxes, lit as the robot passes
    const rows = 3, cols = 6, bw = 112, bh = 82, gx = 12, gy = 30, x0 = 487 - (cols * (bw + gx) - gx) / 2, y0 = 545;
    const rx = lerp(190, 860, H.easeInOutCubic(clamp((lt - 0.2) / 5.6)));
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = '#3a2c2a'; ctx.fillRect(x0 - 20, y0 + (r + 1) * (bh + gy) - gy + 2, cols * (bw + gx) + 26, 12);
      for (let c = 0; c < cols; c++) {
        const x = x0 + c * (bw + gx), y = y0 + r * (bh + gy);
        const lit = clamp((rx - (x + bw / 2)) / 60);
        H.roundRect(ctx, x, y, bw, bh, 6); ctx.fillStyle = H.mixHex('#7a5c40', ACC, 0.55 * lit); ctx.fill();
        H.roundRect(ctx, x + bw / 2 - 26, y + 26, 52, 28, 4); ctx.fillStyle = '#e9dcc0'; ctx.fill();
        if (lit > 0 && lit < 1) K.glow(ctx, x + bw / 2, y + bh / 2, 70, ACC, 0.5 * (1 - lit));
      }
    }
    // robot gliding with a beam
    const ry = 850 + 8 * Math.sin(lt * 3);
    if (lt < 6.2) {
      ctx.save(); ctx.globalAlpha *= 0.35;
      ctx.beginPath(); ctx.moveTo(rx, ry - 200); ctx.lineTo(rx - 70, 545); ctx.lineTo(rx + 70, 545); ctx.closePath(); ctx.fillStyle = ACC; ctx.fill();
      ctx.restore();
    }
    K.drawRobot(ctx, Math.min(rx, 800), ry + 90, 0.85, { t, state: 'working', seed: 6, shadow: false });
    const fp = K.popIn(t, tFut, 0.4);
    if (fp > 0) K.drawLabel(ctx, 487, 525, fp, { text: P.future || 'Could change the field', size: 28, accent: true });
    // historian at a desk with a growing book stack
    const hp = K.popIn(t, tBooks - 1.2, 0.5);
    if (hp > 0) {
      ctx.save(); ctx.globalAlpha *= clamp(hp);
      K.drawDesk(ctx, 360, 1040, 1.15);
      K.drawPerson(ctx, 205, 1040, 1.25, { t, pose: 'stand', mood: 'happy', hair: 2, hairStyle: 'short', shirt: 3, skin: 2, seed: 4, look: 1 });
      for (let i = 0; i < 4; i++) {
        const land = easeOutCubic(clamp((t - tBooks - i * 0.22) / 0.4));
        if (land <= 0) continue;
        const y = 1040 - 118 - i * 30 - (1 - land) * 160;
        ctx.globalAlpha = clamp(hp) * clamp(land * 3);
        H.roundRect(ctx, 330 - (i % 2) * 8, y - 28, 150, 28, 5); ctx.fillStyle = ['#6f86e0', '#e8786a', '#4fb3a6', '#c9b26a'][i]; ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(336 - (i % 2) * 8, y - 18, 138, 6);
      }
      ctx.restore();
      const bp = K.popIn(t, tBooks + 0.4, 0.4);
      if (bp > 0) K.drawLabel(ctx, 487, 880, bp, { text: P.books || 'Still writing books', size: 28, dot: true });
    }
    ctx.restore();
  }
  ctx.restore();
}

function stopwatch(ctx, H, x, y, s, txt, ACC, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -16, -112, 32, 22, 6); ctx.fillStyle = ACC; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 95, 0, Math.PI * 2); ctx.fillStyle = 'rgba(10,12,22,0.94)'; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = ACC; ctx.stroke();
  ctx.font = H.font('condensed', 50); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC;
  ctx.fillText(txt, 0, 4);
  ctx.restore();
}

function calendar(ctx, H, x, y, s, txt, u, t, days = 3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -70, -80, 140, 150, 10); ctx.fillStyle = '#f4f1e8'; ctx.fill();
  H.roundRect(ctx, -70, -80, 140, 40, 10); ctx.fillStyle = '#e8786a'; ctx.fill();
  ctx.fillStyle = '#1b1f3b'; ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt.split(' ')[1] || txt, 0, 18);
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.fillText(txt.split(' ')[0], 0, -60);
  // a page flipping off on each new day
  const f = (u * days) % 1;
  if (u < 0.999 && f > 0.75) { const k = (f - 0.75) / 0.25; ctx.save(); ctx.globalAlpha *= 1 - k; ctx.translate(0, -40 - 80 * k); ctx.rotate(-0.6 * k); H.roundRect(ctx, -70, 0, 140, 110, 8); ctx.fillStyle = '#e9e4d6'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}

function quotePanel(ctx, H, cx, cy, s, text, by, ACC, reveal) {
  const W = 700, PAD = 36;
  ctx.save();
  ctx.font = H.font('display', 44);
  const lines = H.wrap(ctx, text, 'display', 44, W - 2 * PAD);
  const Hh = PAD + 50 + lines.length * 54 + 50 + PAD;
  ctx.translate(cx, cy); ctx.scale(0.8 + 0.2 * s, 0.8 + 0.2 * s); ctx.globalAlpha *= Math.min(1, s);
  H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.fillStyle = 'rgba(10,12,22,0.95)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.7); ctx.stroke();
  ctx.font = H.font('display', 90); ctx.fillStyle = ACC; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillText('“', -W / 2 + PAD, -Hh / 2 + PAD + 62);
  ctx.font = H.font('display', 44); ctx.fillStyle = '#ffffff';
  const total = lines.join(' ').length; let shown = Math.ceil(total * reveal);
  lines.forEach((l, i) => { const part = l.slice(0, Math.max(0, shown)); shown -= l.length + 1; ctx.fillText(part, -W / 2 + PAD, -Hh / 2 + PAD + 50 + 44 + i * 54); });
  ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.fillText(by, -W / 2 + PAD, Hh / 2 - PAD);
  ctx.restore();
}
