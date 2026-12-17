// Scene "states-v-labs" (full frame; span of 1-2 beats). Several plaintiffs (states, agencies, groups) sue several
// companies at once. First used 2026-12-17 (four US states sue frontier AI labs). Fits: multi-state / multi-plaintiff
// lawsuits against an industry; coordinated regulator actions; class actions naming several companies.
// Defaults are neutral placeholders: pass the story's plaintiffs, companies and pills.
// Dusk skyline: a row of up to 5 generic company towers (names only as text pills, no logos) on a plaza. Cold open:
// giant case folders (one per plaintiff, small caption `head` over the name, e.g. "State of" + "Ohio") are already
// falling at frame 0 and slam onto the street one after another (camera kicks, dust puffs); a big cross stamp `stamp`
// lands across the towers on stampCue and the towers' windows flicker. Beat 2 (needs span 2, or starts at 20% of the
// scene): a cartoon lawyer walks in and points; `group` and `court` pills pop in the sky on their cues, each tower's
// name pill pops as it is spoken (labs[i].cue), then a `more` pill (extra defendants) slides in.
// params: plaintiffs (alias states) [<=4 names] ("Group A".."Group D"), head ("Plaintiff"), labs [{name, cue}] (<=5,
//         "Company A".."Company E"), stamp ("SUED"), stampCue ("sued"; else 1.0 s), group (""), groupCue, court (""),
//         courtCue, more (""), moreCue. Empty group / court / more pills are not drawn.
// Cues are narration words ("word#n" = (n+1)th time spoken) or scene seconds; without them events sit at
// fixed times after beat 2 starts.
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
  const states = (P.plaintiffs || P.states || ['Group A', 'Group B', 'Group C', 'Group D']).slice(0, 4);
  const labs = (P.labs || [{ name: 'Company A' }, { name: 'Company B' }, { name: 'Company C' }, { name: 'Company D' }, { name: 'Company E' }]).slice(0, 5);
  const B2 = info.beats && info.beats[1] ? info.beats[1].t0 : D * 0.2;
  const tLand = states.map((_, i) => 0.2 + i * 0.2);
  const tStamp = at(P.stampCue || 'sued', 1.0) - 0.12;
  const tGroup = P.group ? at(P.groupCue, B2 + 2) - 0.2 : Infinity;
  const tCourt = P.court ? at(P.courtCue, B2 + 4) - 0.2 : Infinity;
  const tLab = labs.map((l, i) => at(l.cue, B2 + 6 + i * 0.7) - 0.15);
  const tMore = P.more ? at(P.moreCue, D - 2) - 0.2 : Infinity;
  const groundY = 800;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.06, x: 487, y: 800 }, { t: 2.2, zoom: 1.0 }, { t: D, zoom: 1.0 }]);
  tLand.forEach((tl) => K.cameraShake(ctx, t, tl, 0.25, 9));
  K.cameraShake(ctx, t, tStamp + 0.25, 0.35, 12);
  K.world.city(ctx, { t, time: 'dusk', groundY });

  // plaza paving under the towers
  ctx.fillStyle = '#2c3150'; ctx.fillRect(-200, groundY + 40, 1480, 30);

  // towers (stamp makes their windows flicker)
  const xs = labs.map((_, i) => labs.length === 1 ? 487 : lerp(205, 770, i / (labs.length - 1)));
  const flick = t > tStamp + 0.2 && t < tStamp + 1.6 ? 0.25 + 0.6 * (Math.floor(t * 9) % 2) : 0.55;
  const colors = ['#5b6aa8', '#6b5aa0', '#4f7f9a', '#7a6a9e', '#5a8a86'];
  labs.forEach((l, i) => {
    K.drawBuilding(ctx, xs[i], groundY + 6, 0.56, { t: t + i * 3, color: colors[i % colors.length], floors: 6, lit: flick });
  });

  // stamp across the towers (cold-open climax), fades before the names come in
  const sLand = clamp((t - tStamp) / 0.5);
  const sOut = smooth((t - (B2 + 1.6)) / 0.5);
  if (sLand > 0 && sOut < 1) {
    ctx.save(); ctx.globalAlpha = 1 - sOut;
    if (sLand > 0.55 && sLand < 1) K.glow(ctx, 487, 630, 300, ACC, 0.5 * (1 - sLand));
    K.drawStamp(ctx, 487, 800, 1.75, { kind: 'cross', text: P.stamp || 'SUED', land: sLand });
    ctx.restore();
  }

  // tower name pills on cue
  labs.forEach((l, i) => {
    const k = K.popIn(t, tLab[i], 0.4);
    if (k > 0) K.drawLabel(ctx, xs[i], groundY - 150 + (i % 2) * 44, Math.min(1.05, k), { text: l.name, size: 26, dot: true });
  });

  // sky pills: group + court, then replaced by the "more" pill
  const skyOut = smooth((t - tMore) / 0.35);
  const gk = K.popIn(t, tGroup, 0.4) * (1 - skyOut);
  if (gk > 0) K.drawLabel(ctx, 487, 480, Math.min(1.05, gk), { text: P.group, size: 32, accent: true });
  const ck = K.popIn(t, tCourt, 0.4) * (1 - skyOut);
  if (ck > 0) {
    K.drawLabel(ctx, 487, 556, Math.min(1.05, ck), { text: P.court, size: 30, dot: true });
  }
  const mk = K.popIn(t, tMore, 0.45);
  if (mk > 0) {
    const slide = (1 - smooth((t - tMore) / 0.45)) * 220;
    K.drawLabel(ctx, 487 + slide, 520, Math.min(1.05, mk), { text: P.more, size: 34, accent: true });
  }

  // a generic lawyer walks in from the left in beat 2 and points at the towers
  const walkIn = smooth((t - B2 - 0.2) / 1.6);
  if (t > B2) {
    const px = lerp(1160, 850, walkIn);
    K.drawPerson(ctx, px, 1035, 1.15, { t, walk: walkIn < 1 ? t : undefined, pose: walkIn >= 1 && t > tCourt ? 'point' : 'stand', skin: 1, hair: 2, shirt: '#2f3f7a', hairStyle: 'bun', mood: 'neutral', seed: 21, look: -0.5, flip: true });
  }

  // case folders: falling at frame 0, slam onto the street, stay
  const W = 330, Hh = 92, cols = [262, 610], rows = [905, 1003];
  states.forEach((nm, i) => {
    const tl = tLand[i];
    const fall = clamp((t + 0.6 - tl) / 0.6);           // starts 0.6 s before landing (frame 0 already mid-air)
    if (fall <= 0) return;
    const cx = cols[i % 2], cy0 = rows[Math.floor(i / 2)];
    const y = cy0 - (1 - fall * fall) * 900;
    const sq = t > tl ? 1 - 0.12 * Math.exp(-(t - tl) * 14) * Math.cos((t - tl) * 30) : 1;
    const rot = (1 - fall) * (i % 2 ? 0.3 : -0.3);
    // dust puff on landing
    if (t > tl && t < tl + 0.6) {
      const u = (t - tl) / 0.6;
      ctx.fillStyle = `rgba(220,220,235,${0.35 * (1 - u)})`;
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + s * (W / 2 + 20 * u), cy0 + Hh / 2 - 6, 30 + 40 * u, 12 + 8 * u, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.save(); ctx.translate(cx, y); ctx.rotate(rot); ctx.scale(1 / sq, sq);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; roundRect(ctx, -W / 2 + 6, -Hh / 2 + 10, W, Hh, 16); ctx.fill();
    roundRect(ctx, -W / 2 + 16, -Hh / 2 - 14, 110, 26, 9); ctx.fillStyle = '#d9b46a'; ctx.fill();
    roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 16); ctx.fillStyle = '#f1d38b'; ctx.fill();
    roundRect(ctx, -W / 2 + 7, -Hh / 2 + 7, W - 14, Hh - 14, 12); ctx.fillStyle = '#f8ecd0'; ctx.fill();
    roundRect(ctx, -W / 2 + 20, -30, 46, 60, 5); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.fillStyle = '#c5c9d6'; for (let l = 0; l < 4; l++) ctx.fillRect(-W / 2 + 28, -20 + l * 12, 30 - (l === 3 ? 10 : 0), 5);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#7a5a20'; ctx.fillText(String(P.head || 'Plaintiff').toUpperCase(), -W / 2 + 82, -18);
    const f = H.fitText(ctx, nm, 'display', 34, 24, W - 82 - 22); ctx.font = f.font; ctx.fillStyle = '#1b1d2e'; ctx.fillText(f.text, -W / 2 + 82, 16);
    ctx.restore();
  });
  ctx.restore();
  void rgba;
}
