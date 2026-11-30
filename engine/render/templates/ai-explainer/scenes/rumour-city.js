// Scene "rumour-city" (full frame, 1 beat ~10-13 s). Night city: three generic lab towers (roof sign = plain text, no
// logos) behind a small crowd of cartoon people on their phones. From rumourCue, dashed "whisper" bubbles with
// question-style rumours rise from the phones toward the towers (a "Rumours online" pill pops); on labCue the towers'
// roof signs light and a `lab` pill lands. On confirmCue a fact board drops: row 1 `confirmed` -> `none`, row 2 (on
// shownCue) `shown` -> `none`; the whispers grey out and slow down. Ends settled.
// Fits: online speculation / unconfirmed rumours about companies, "no one has confirmed it", "nothing shown yet".
// params: lab ("Top AI labs"), sign ("AI LAB"), whispers [3 short strings], pill ("Rumours online"), confirmed,
//         shown, none ("NONE"); cues: rumourCue, labCue, confirmCue, shownCue ("word#n" = (n+1)th time)
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const tR = Math.max(0, at(P.rumourCue, D * 0.12) - 0.4);
  const tL = Math.max(tR + 0.5, at(P.labCue, D * 0.3) - 0.3);
  const tC = Math.max(tL + 0.8, at(P.confirmCue, D * 0.62) - 0.5);
  const tS = Math.max(tC + 0.8, at(P.shownCue, D * 0.85) - 0.3);
  const calm = smooth((t - tC) / 0.8);

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tC, zoom: 1.05, x: 487, y: 700 }, { t: D, zoom: 1.03, x: 487, y: 720 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });

  // three lab towers
  const towers = [[220, 0.62, '#4b5a96'], [487, 0.78, '#5b6aa8'], [755, 0.62, '#4b5a96']];
  const lit = smooth((t - tL) / 0.5);
  towers.forEach(([x, s, c], i) => {
    K.drawBuilding(ctx, x, 1000, s, { t, color: c, floors: i === 1 ? 9 : 7, lit: 0.35 + 0.4 * lit });
    const top = 1000 - s * (60 + (i === 1 ? 9 : 7) * 44) - 22 * s;
    // roof sign (text only)
    const w = 120 * s + 30;
    roundRect(ctx, x - w / 2, top - 54, w, 42, 10); ctx.fillStyle = lit > 0 ? H.mixHex('#20254a', ACC, lit) : '#20254a'; ctx.fill();
    ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = lit > 0.5 ? K.ACCENT.deep : 'rgba(255,255,255,0.6)';
    ctx.fillText(String(P.sign || 'AI LAB'), x, top - 32);
    if (lit > 0) K.glow(ctx, x, top - 34, 90, ACC, 0.3 * lit * (0.8 + 0.2 * Math.sin(t * 3 + i)));
  });
  const lk = K.popIn(t, tL, 0.4);

  // crowd with phones
  const crowd = [[150, 1.05, 1, 3, 0, 'curly'], [330, 1.1, 4, 0, 2, 'short'], [640, 1.1, 2, 4, 1, 'long'], [820, 1.05, 0, 1, 3, 'bun']];
  crowd.forEach(([x, s, sk, h, sh, hs], i) => {
    K.drawPerson(ctx, x, 1040, s, { t, pose: 'phone', mood: t > tC ? 'neutral' : (i % 2 ? 'shocked' : 'worried'), skin: sk, hair: h, shirt: sh, hairStyle: hs, flip: i >= 2, seed: 40 + i });
  });

  // whispers rising from the phones
  const ws = (P.whispers && P.whispers.length ? P.whispers : ['Cracked it?', 'Big breakthrough?', 'Secret result?']);
  if (t > tR) {
    const every = 0.75, life = 3.2;
    const nMax = Math.floor((t - tR) / every) + 1;
    for (let j = Math.max(0, nMax - 6); j < nMax; j++) {
      const born = tR + j * every, age = t - born;
      if (age < 0 || age > life) continue;
      const src = crowd[j % crowd.length];
      const u = age / life;
      const speed = 1 - 0.6 * calm;
      const x = lerp(src[0], 487 + (src[0] - 487) * 0.6, u) + Math.sin(age * 2 + j) * 14;
      const y = 820 - age * 95 * speed;
      const a = Math.min(1, age / 0.3) * (1 - smooth((u - 0.7) / 0.3)) * (1 - 0.55 * calm);
      const text = ws[j % ws.length];
      ctx.save(); ctx.globalAlpha = a;
      ctx.font = H.font('bold', 28); const tw = ctx.measureText(text).width + 40;
      const bx = clamp(x, 130 + tw / 2, 850 - tw / 2);
      roundRect(ctx, bx - tw / 2, y - 26, tw, 52, 26); ctx.fillStyle = calm > 0.5 ? 'rgba(60,64,90,0.9)' : 'rgba(255,255,255,0.94)'; ctx.fill();
      ctx.setLineDash([8, 7]); ctx.lineWidth = 3; ctx.strokeStyle = calm > 0.5 ? 'rgba(255,255,255,0.4)' : '#ff8a7a'; roundRect(ctx, bx - tw / 2, y - 26, tw, 52, 26); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = calm > 0.5 ? 'rgba(255,255,255,0.7)' : '#1b1d2e'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, bx, y + 1);
      ctx.restore();
    }
  }
  // pills
  const rk = K.popIn(t, tR, 0.4);
  if (rk > 0) { ctx.save(); ctx.globalAlpha = 1 - calm; K.drawLabel(ctx, 330, 500, Math.min(1.05, rk), { text: P.pill || 'Rumours online', size: 30, dot: true }); ctx.restore(); }
  if (lk > 0) { ctx.save(); ctx.globalAlpha = 1 - calm; K.drawLabel(ctx, 650, 500, Math.min(1.05, lk), { text: P.lab || 'Top AI labs', size: 30, accent: true }); ctx.restore(); }

  // fact board
  const bk = K.popIn(t, tC, 0.5);
  if (bk > 0) {
    const drop = (1 - smooth((t - tC) / 0.45)) * -70;
    ctx.save(); ctx.translate(487, 555 + drop); ctx.scale(Math.min(1.03, bk), Math.min(1.03, bk));
    const W = 720, Hh = 210;
    roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.fillStyle = 'rgba(8,10,24,0.95)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = ACC; roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.stroke();
    const rows = [[P.confirmed || 'Confirmed by a company', tC + 0.35], [P.shown || 'Practical break shown', tS]];
    rows.forEach(([label, tr], i) => {
      const y = -46 + i * 92;
      const k = K.popIn(t, tr, 0.4);
      ctx.save(); ctx.globalAlpha = k > 0 ? 1 : 0.25;
      const f = H.fitText(ctx, label, 'bold', 34, 24, 450); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(f.text, -W / 2 + 30, y);
      ctx.restore();
      if (k > 0) {
        ctx.save(); ctx.translate(W / 2 - 110, y); ctx.scale(Math.min(1.1, k), Math.min(1.1, k));
        roundRect(ctx, -80, -30, 160, 60, 30); ctx.fillStyle = ACC; ctx.fill();
        ctx.font = H.font('display', 32); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = K.ACCENT.deep;
        ctx.fillText(String(P.none || 'NONE'), 0, 2);
        ctx.restore();
      }
      if (i === 0) { ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(-W / 2 + 24, 0, W - 48, 2); }
    });
    ctx.restore();
  }
  ctx.restore();
}
