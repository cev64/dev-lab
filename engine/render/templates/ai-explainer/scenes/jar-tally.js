// Scene "jar-tally" (full frame, 1 beat). "A bad behaviour fell N-fold across model generations, but the total is
// still large": a night training room, three tall glass jars on a shelf, one per generation (text plates, oldest
// left), each with a small kit robot in front. Red tokens rain into the jars; the newest jar gets a fraction of the
// oldest (a `fewer` pill with an arrow from the first jar to the last), then on catchCue the tokens fly out of all
// three jars into one counter card that counts up to `count` (shown as `countText` when done) + `countSub`.
// First used 2026-12-23 ("metr-cheating", as hack-tally). No logos; model names are text plates only.
// params: title ("Bad behaviour in training"), good ("The good news"), gens (["Oldest", "Middle", "Newest"]),
//   fills ([1, 0.3, 0.05]: relative fill per jar, keep to scale), fewer ("Far fewer"), count (1000),
//   countText (count formatted), countSub ("cases still counted"); cues: genCue, dropCue, fewerCue, catchCue, countCue.
// Defaults are generic placeholders: pass the story's figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-23).
const RED = '#ff5a6e', GREEN = '#46d39a';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, roundRect, rgba, lerp } = H;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, d) => { const v = word(w); return v != null ? v : d; };
  const txt = (s, x, y, kind, size, col, align = 'center', maxW = 600) => {
    const f = H.fitText(ctx, s, kind, size, Math.round(size * 0.6), maxW); ctx.font = f.font; ctx.fillStyle = col;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const gens = P.gens || ['Oldest', 'Middle', 'Newest'];
  const fills = P.fills || [1, 0.3, 0.05];
  const tGen = at(P.genCue, D * 0.08) - 0.2;
  const tDrop = at(P.dropCue, D * 0.33);
  const tFew = at(P.fewerCue, D * 0.4);
  const tCatch = at(P.catchCue, D * 0.52) - 0.1;
  const tCount = at(P.countCue, D * 0.7) - 0.3;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tCatch, zoom: 1.03, x: 487, y: 740 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 930, wall: '#22213f', floor: '#141329' });
  fitT();
  // shelf
  roundRect(ctx, 110, 880, 760, 26, 10); ctx.fillStyle = '#4a4270'; ctx.fill();
  ctx.fillStyle = '#332d55'; ctx.fillRect(140, 906, 18, 60); ctx.fillRect(822, 906, 18, 60);

  // top: title pill, later the counter card
  const kC = smooth(clamp((t - tCatch) / 0.4));
  if (kC < 1) {
    ctx.save(); ctx.globalAlpha = 1 - kC;
    K.drawLabel(ctx, 487, 480, K.popIn(t, 0.1, 0.4), { text: P.good || 'The good news', size: 28, dot: true });
    K.drawLabel(ctx, 487, 545, K.popIn(t, tGen, 0.4), { text: P.title || 'Bad behaviour in training', size: 30, accent: true });
    ctx.restore();
  }
  const cp = K.popIn(t, tCatch, 0.5);
  if (cp > 0) {
    ctx.save(); ctx.translate(487, 505); ctx.scale(cp, cp);
    roundRect(ctx, -230, -70, 460, 140, 28); ctx.fillStyle = '#0d0c20'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = RED; ctx.stroke();
    const count = P.count || 1000, g = smooth(clamp((t - tCount) / 1.1));
    const shown = g >= 1 ? (P.countText || Math.round(count).toLocaleString('en-US')) : Math.round(count * g).toLocaleString('en-US');
    txt(shown, 0, -14, 'display', 64, '#ffffff'); txt(P.countSub || 'cases still counted', 0, 40, 'ui', 26, 'rgba(255,255,255,0.8)');
    ctx.restore();
  }

  const JX = [240, 487, 734], JT = 600, JB = 870, JW = 150;
  // tally pile in the middle front, grows after the catch
  const pour = smooth(clamp((t - tCatch - 0.2) / 1.6));
  gens.forEach((name, i) => {
    const x = JX[i];
    const jp = K.popIn(t, tGen + i * 0.25, 0.45); if (jp <= 0) return;
    ctx.save(); ctx.translate(x, JB); ctx.scale(jp, jp); ctx.translate(-x, -JB);
    // tilt toward the centre while pouring
    const tilt = i === 1 ? 0 : (i === 0 ? 1 : -1) * 0.0 * pour;
    // jar back
    roundRect(ctx, x - JW / 2, JT, JW, JB - JT, 22); ctx.fillStyle = 'rgba(180,200,255,0.10)'; ctx.fill();
    // tokens: count grows with the fill rate over time
    const fillK = smooth(clamp((t - (tGen + 0.4)) / Math.max(0.8, tDrop + 0.6 - tGen))) * fills[i] * (1 - 0.85 * pour);
    const nTok = Math.round(36 * fillK);
    for (let k = 0; k < nTok; k++) {
      const col = k % 6, row = Math.floor(k / 6);
      const tx = x - 55 + col * 22 + (row % 2) * 8, ty = JB - 16 - row * 22;
      ctx.beginPath(); ctx.arc(tx, ty, 10, 0, Math.PI * 2); ctx.fillStyle = k % 3 ? RED : '#ff8a98'; ctx.fill();
    }
    // a falling token while filling
    if (t > tGen + 0.4 && pour <= 0 && fills[i] > 0.1) { const ph = (t * (1.2 + i * 0.3)) % 1; ctx.beginPath(); ctx.arc(x + 10, JT - 40 + ph * (JB - JT - 22 * Math.ceil(nTok / 6)), 10, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill(); }
    // glass
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(210,225,255,0.55)'; roundRect(ctx, x - JW / 2, JT, JW, JB - JT, 22); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; roundRect(ctx, x - JW / 2 + 14, JT + 18, 14, JB - JT - 60, 7); ctx.fill();
    roundRect(ctx, x - JW / 2 - 8, JT - 18, JW + 16, 24, 10); ctx.fillStyle = '#6a6299'; ctx.fill();
    ctx.restore();
    // plate + robot
    txt(name, x, 893, 'bold', 22, '#ffffff', 'center', 150);
    K.drawRobot(ctx, x, 1035, 0.5, { t: t + i, state: i === 2 && t > tFew ? 'happy' : 'idle', seed: 30 + i });
    void tilt;
  });
  // "older -> newer" hint
  // ~20x fewer arrow from jar 1 to jar 3
  const fp = K.popIn(t, tFew - 0.15, 0.45);
  if (fp > 0 && kC < 1) {
    ctx.save(); ctx.globalAlpha = 1 - kC;
    const prog = smooth(clamp((t - tFew + 0.15) / 0.6));
    ctx.strokeStyle = GREEN; ctx.lineWidth = 8; ctx.lineCap = 'round';
    const pts = H.kit.bezier(250, 600, 400, 520, 640, 520, 725, 640, 30);
    H.kit.pathDraw(ctx, pts, prog);
    if (prog >= 1) { ctx.beginPath(); ctx.moveTo(725, 640); ctx.lineTo(700, 625); ctx.moveTo(725, 640); ctx.lineTo(727, 612); ctx.stroke(); }
    K.drawLabel(ctx, 734, 700, fp, { text: P.fewer || 'Far fewer', size: 32, accent: true });
    ctx.restore();
  }
  // poured tokens fly from the jars up into the counter card
  if (pour > 0 && pour < 1) {
    for (let k = 0; k < 18; k++) {
      const j = k % 3, u = clamp(pour * 1.4 - k * 0.025);
      if (u <= 0 || u >= 1) continue;
      const pts = [JX[j] + (k % 5) * 8 - 16, JB - 40, 487 + (j - 1) * 80, 560];
      const x = lerp(pts[0], pts[2], u), y = lerp(pts[1], pts[3], u) - Math.sin(u * Math.PI) * 120;
      ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
    }
  }
  ctx.restore();
}
