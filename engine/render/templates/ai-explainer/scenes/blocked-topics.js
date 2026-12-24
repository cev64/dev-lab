// Scene "blocked-topics" (full frame, one beat). "A filter / policy blocks these topics, but these still work": a
// night classroom with a big chalkboard titled `title`; up to 5 `topics` write themselves in chalk, and as each is
// narrated a red `tag` slaps onto its row (row `some` gets a softer `someTag`); a `to` note appears under the list
// once the second tag lands. On okCue two green check chips `ok` pop under the board (what still works) + an `okNote`
// pill, and a generic cartoon student at a desk cheers. A generic cartoon teacher with chalk points at each new row.
// First used 2026-12-24 ("claude-math", as flagged-board). No logos; names are chalk text only.
// Fits: blocked / restricted topics, banned uses, "these fields are affected, these are not", content policies.
// params (all optional): title ("What gets blocked?"), topics (<= 5; ["Topic one" ... "Topic five"]),
//   cues (one narration word per topic; else spread from 12% to 56% of the scene), some (index of the "some" row,
//   default none; -1 = none), tag ("BLOCKED"), someTag ("SOMETIMES"), to ("sent somewhere else"; "" = hide),
//   ok (2 chip texts; ["Everyday use", "Other topics"]), okNote ("Should work as usual"; "" = hide), okCue (75%).
// Defaults are generic placeholders: pass the story's topics and wording exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-24).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp } = H;
  const RED = '#ff6b5e';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const topics = (P.topics || ['Topic one', 'Topic two', 'Topic three', 'Topic four', 'Topic five']).slice(0, 5);
  const cues = P.cues || [];
  const tT = topics.map((_, i) => at(cues[i], D * (0.12 + 0.11 * i)));
  const someIdx = P.some == null ? -1 : +P.some;
  const tOk = at(P.okCue, D * 0.75);
  const feet = 1035;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 700 }, { t: tOk - 0.3, zoom: 1.03, x: 487, y: 690 }, { t: D, zoom: 1.02, x: 487, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, floorY: 905 });
  fitT();

  // chalkboard
  const bx = 110, by = 425, bw = 760, bh = 410;
  H.roundRect(ctx, bx - 16, by - 16, bw + 32, bh + 32, 14); ctx.fillStyle = '#8a5d3b'; ctx.fill();
  H.roundRect(ctx, bx, by, bw, bh, 8); ctx.fillStyle = '#1f3d36'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(bx + 110 + i * 140, by + 90 + (i % 2) * 200, 90, 40, 0.3, 0, Math.PI * 2); ctx.fill(); }
  H.roundRect(ctx, bx + 40, by + bh + 4, 220, 14, 6); ctx.fillStyle = '#6e4a2f'; ctx.fill();
  ctx.fillStyle = '#f2f4fa'; ctx.fillRect(bx + 70, by + bh - 4, 34, 9);

  ctx.save(); ctx.fillStyle = 'rgba(240,244,250,0.92)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ft = H.fitText(ctx, P.title || 'What gets blocked?', 'display', 44, 26, bw - 80); ctx.font = ft.font;
  ctx.fillText(ft.text, bx + bw / 2, by + 52); ctx.restore();
  ctx.strokeStyle = 'rgba(240,244,250,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + 60, by + 88); ctx.lineTo(bx + bw - 60, by + 88); ctx.stroke();

  const rowY = (i) => by + 118 + i * 50;
  topics.forEach((name, i) => {
    // chalk writes in just before its cue
    const w = clamp((t - (tT[i] - 0.9)) / 0.6);
    if (w <= 0) return;
    const y = rowY(i);
    ctx.save();
    const fr = H.fitText(ctx, String(name), 'bold', 34, 22, 440);
    ctx.font = fr.font; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; name = fr.text;
    const full = ctx.measureText(name).width;
    ctx.beginPath(); ctx.rect(bx + 50, y - 30, (full + 10) * w, 60); ctx.clip();
    ctx.fillStyle = 'rgba(240,244,250,0.92)'; ctx.fillText(name, bx + 56, y);
    ctx.restore();
    // tag slaps on at the cue
    const k = K.popIn(t, tT[i], 0.35);
    if (k > 0) {
      const some = i === someIdx;
      const text = some ? (P.someTag || 'SOMETIMES') : (P.tag || 'BLOCKED');
      ctx.save(); ctx.translate(bx + bw - 160, y); ctx.rotate(-0.05 + 0.02 * (i % 2)); ctx.scale(k, k);
      ctx.font = H.font('ui', 24);
      const tw = ctx.measureText(text).width + 40;
      H.roundRect(ctx, -tw / 2, -24, tw, 48, 10); ctx.fillStyle = some ? 'rgba(255,107,94,0.18)' : RED; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = RED; ctx.stroke();
      ctx.fillStyle = some ? '#ffd2cc' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
      ctx.restore();
    }
  });
  // `to` note once the second tag lands
  const toText = P.to == null ? 'sent somewhere else' : String(P.to);
  const nk = K.popIn(t, tT[Math.min(1, tT.length - 1)] + 0.3, 0.4);
  if (nk > 0 && toText) {
    ctx.save(); ctx.translate(bx + bw / 2, by + bh - 26); ctx.scale(nk, nk);
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffd2cc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(toText, 0, 0); ctx.restore();
  }

  // mathematician by the board (generic cartoon), chalk in hand, points at each new row
  const pointing = tT.some((x) => t > x - 0.2 && t < x + 0.6);
  K.drawPerson(ctx, 120, feet, 0.85, { t, pose: t > tOk + 0.2 ? 'cheer' : pointing ? 'point' : 'stand', mood: t > tOk ? 'happy' : 'worried', hair: 4, hairStyle: 'bun', shirt: 1, skin: 0, seed: 5 });

  // student desk on the right
  K.drawDesk(ctx, 900, feet, 0.75);
  K.drawLaptop(ctx, 900, feet - 82, 0.55, { t, screen: 'chat', typing: t > tOk ? 1 : 0 });
  K.drawPerson(ctx, 820, feet, 0.85, { t, pose: t > tOk + 0.3 ? 'cheer' : 'stand', mood: t > tOk ? 'happy' : 'neutral', hair: 2, hairStyle: 'short', shirt: 3, skin: 4, seed: 8 });
  ctx.restore();

  // what still works (screen space, outside the camera, inside fit)
  ctx.save(); fitT();
  const ok = P.ok || ['Everyday use', 'Other topics'];
  ok.slice(0, 2).forEach((txt, i) => {
    const k = K.popIn(t, tOk + i * 0.35, 0.4);
    if (k <= 0) return;
    const x = 345 + i * 300, y = 930;
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
    ctx.font = H.font('ui', 30); const w = ctx.measureText(txt).width + 100;
    H.roundRect(ctx, -w / 2, -32, w, 64, 32); ctx.fillStyle = ACC; ctx.fill();
    ctx.strokeStyle = '#14160a'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-w / 2 + 26, 0); ctx.lineTo(-w / 2 + 36, 11); ctx.lineTo(-w / 2 + 54, -11); ctx.stroke();
    ctx.fillStyle = '#14160a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 20, 2);
    ctx.restore();
  });
  const okNote = P.okNote == null ? 'Should work as usual' : String(P.okNote);
  const sk = K.popIn(t, tOk + 0.9, 0.4);
  if (sk > 0 && okNote) K.drawLabel(ctx, 487, 885, sk, { text: okNote, size: 24, dot: true });
  ctx.restore();
}
