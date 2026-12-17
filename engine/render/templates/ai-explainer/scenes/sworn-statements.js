// Scene "sworn-statements" (full frame, 1 beat). Unnamed former insiders give sworn statements, then their
// allegations appear as cards tagged ALLEGED. First used 2026-12-17 (former AI-lab researchers' declarations in a
// state lawsuit). Fits: whistleblower declarations, affidavits, testimony from former staff, signed open letters with
// allegations. Defaults are neutral; never names people (the header is a role, e.g. "Former employees").
// Night room: `count` (2-4) generic cartoon people walk in from both sides and stand behind a long table; a paper sits
// in front of each. On whoCue a header pill `who` says who they are; on sealCue the signatures draw one after another,
// seals light up, a `seal` stamp lands on the table front and a counter pill reads "<count> <counter>". On each claim
// cue the header gives way and an allegation card (`tag` chip + text) slides in.
// params: count (4), who ("Former insiders"), whoCue, seal ("SWORN"), sealCue, counter ("sworn statements"),
//         claims [{text, cue}] (<=2; "First allegation", "Second allegation"), tag ("ALLEGED")
// Cues are narration words ("word#n" = (n+1)th time spoken) or scene seconds; without them events sit at
// fractions of the scene.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const n = Math.max(2, Math.min(4, P.count || 4));
  const claims = (P.claims || [{ text: 'First allegation' }, { text: 'Second allegation' }]).slice(0, 2);
  const tWho = at(P.whoCue, D * 0.15) - 0.2;
  const tSeal = at(P.sealCue, D * 0.35) - 0.15;
  const tC = claims.map((c, i) => at(c.cue, D * (0.62 + 0.15 * i)) - 0.3);
  const fy = 1060;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: tSeal + 1, zoom: 1.05, x: 487, y: 800 }, { t: tC[0], zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 720 }]);
  K.cameraShake(ctx, t, tSeal + n * 0.35 + 0.35, 0.3, 8);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: true });

  // people walk in and take their places
  const xs = Array.from({ length: n }, (_, i) => lerp(195, 780, n === 1 ? 0.5 : i / (n - 1)));
  const looks = [
    { skin: 0, hair: 1, shirt: '#3b4580', hairStyle: 'long' },
    { skin: 2, hair: 3, shirt: '#4f7f86', hairStyle: 'short' },
    { skin: 4, hair: 0, shirt: '#7a5a9e', hairStyle: 'curly' },
    { skin: 1, hair: 2, shirt: '#a0604a', hairStyle: 'bun' },
  ];
  xs.forEach((x, i) => {
    const left = i < n / 2;
    const arrive = 0.25 + i * 0.18, k = smooth((t - 0) / (1.2 + arrive));
    const px = lerp(left ? -120 - i * 60 : 1200 + (n - i) * 60, x, k);
    const sealed = t > tSeal + i * 0.35 + 0.3;
    K.drawPerson(ctx, px, fy, 1.32, { t: t + i, walk: k < 1 ? t : undefined, pose: 'stand', flip: !left, mood: sealed ? 'neutral' : 'worried', seed: 40 + i, look: left ? 0.3 : -0.3, ...looks[i % 4] });
  });

  // long table
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(487, 1025, 470, 20, 0, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, 80, 880, 814, 26, 10); ctx.fillStyle = '#7d5841'; ctx.fill();
  roundRect(ctx, 96, 904, 782, 116, 8); ctx.fillStyle = '#5f412f'; ctx.fill();
  // papers (signature draws on the seal cue, staggered)
  xs.forEach((x, i) => {
    const pin = K.popIn(t, 1.0 + i * 0.12, 0.35);
    if (pin <= 0) return;
    const sg = clamp((t - tSeal - i * 0.35) / 0.5);
    ctx.save(); ctx.translate(x, 1004); ctx.rotate(-0.04 + 0.03 * i); ctx.scale(0.5 * Math.min(1.05, pin), 0.5 * Math.min(1.05, pin));
    K.drawDocument(ctx, 0, 0, 1, { lines: 5, sign: sg, seal: sg >= 1, shadow: false });
    ctx.restore();
    if (sg >= 1 && t < tSeal + i * 0.35 + 1.1) K.glow(ctx, x + 21, 989, 50, ACC, 0.7 * (1 - (t - tSeal - i * 0.35 - 0.5) / 0.6));
  });
  // stamp on the table front + counter pill
  const tStamp = tSeal + n * 0.35 + 0.1;
  K.drawStamp(ctx, 487, 1004, 0.6, { kind: 'check', text: P.seal || 'SWORN', land: clamp((t - tStamp) / 0.5) });

  // header pill (who) -> counter -> claim cards
  const out = smooth((t - tC[0]) / 0.3);
  const wk = K.popIn(t, tWho, 0.4) * (1 - out);
  if (wk > 0) K.drawLabel(ctx, 487, 500, Math.min(1.05, wk), { text: P.who || 'Former insiders', size: 30, dot: true });
  const ck = K.popIn(t, tStamp + 0.3, 0.4) * (1 - out);
  if (ck > 0) K.drawLabel(ctx, 487, 576, Math.min(1.05, ck), { text: `${n} ${P.counter || 'sworn statements'}`, size: 32, accent: true });

  claims.forEach((c, i) => {
    const k = K.popIn(t, tC[i], 0.45);
    if (k <= 0) return;
    const slide = (1 - smooth((t - tC[i]) / 0.45)) * (i % 2 ? 300 : -300);
    const y = 490 + i * 104;
    ctx.save(); ctx.translate(487 + slide, y); const s = Math.min(1.04, k); ctx.scale(s, s);
    const W = 700, Hh = 86;
    roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.85); roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.stroke();
    // ALLEGED chip
    ctx.font = H.font('ui', 22); const tag = String(P.tag || 'ALLEGED'); const tw = ctx.measureText(tag).width + 28;
    roundRect(ctx, -W / 2 + 18, -19, tw, 38, 19); ctx.fillStyle = ACC; ctx.fill();
    ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tag, -W / 2 + 18 + tw / 2, 1);
    const f = H.fitText(ctx, c.text, 'bold', 34, 24, W - tw - 60); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
    ctx.fillText(f.text, -W / 2 + 36 + tw, 2);
    ctx.restore();
  });
  ctx.restore();
}
