// Scene "cheat-board" (full frame, 1 beat; promoted to the library from the 2026-12-02 AI-cheating-tests explainer). Night test hall with a big results board: one column per model (name as
// text, no logos), a small agent robot at the foot of each column, and a bar that rises to the model's published rate
// on its cue while the value counts up. Low bars turn the accent colour and get a tick; bars over `badAt` turn red, the
// robot below gets a red "!" badge. Ends settled with every bar up.
// Fits: any per-model rate comparison where the spread is the story (cheating / failure / refusal rates).
// Defaults are generic placeholders ("Model A".."Model E", illustrative values); pass the story's model names and the
// published rates exactly. Board, values and name plates stay inside the safe box after the template's 1.10-1.15x zoom.
// params: title ("Failed: % of runs"), max (axis top, default the largest value), badAt (25),
//   items [{name, sub, value (number, %), text (shown value, default value + '%'), cue}] (max 5; names are 1-2 lines),
//   cues: titleCue (title pill; default start); each item's cue (default: evenly spread over the scene)
// Cues are narration words ("word#n" = the (n+1)th time) or seconds.
const RED = '#ff5a6e', GREEN = '#46d39a';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, roundRect, rgba } = H;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, d) => { const v = word(w); if (v != null) return v; const dv = word(d); return dv != null ? dv : D * 0.5; };
  const items = (P.items || [
    { name: 'Model A', value: 2 },
    { name: 'Model B', value: 5 },
    { name: 'Model C', value: 9 },
    { name: 'Model D', value: 30 },
    { name: 'Model E', value: 55 },
  ]).slice(0, 5);
  const max = P.max || Math.max(...items.map((m) => m.value));
  const badAt = P.badAt ?? 25;
  const n = items.length, x0 = 190, x1 = 785, step = n > 1 ? (x1 - x0) / (n - 1) : 0;
  const base = 880, top = 580, barW = 96;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 730 }, { t: D * 0.6, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.0, x: 487, y: 722 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 960, wall: '#1f2444' });
  // board backing
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; roundRect(ctx, 130, 452, 732, 516, 28); ctx.fill();
  roundRect(ctx, 122, 440, 732, 516, 28); ctx.fillStyle = '#141831'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.stroke();
  // grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
  for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(140, base - (base - top) * i / 3); ctx.lineTo(836, base - (base - top) * i / 3); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(140, base); ctx.lineTo(836, base); ctx.stroke();
  // title
  K.drawLabel(ctx, 340, 522, K.popIn(t, Math.max(0.05, at(P.titleCue, 0.05)), 0.4), { text: P.title || 'Failed: % of runs', size: 30, accent: true });

  items.forEach((m, i) => {
    const x = x0 + i * step;
    const a = at(m.cue, D * (0.15 + 0.16 * i)) - 0.15;
    const g = smooth(clamp((t - a) / 0.9));
    const bad = m.value >= badAt;
    const col = bad ? RED : ACC;
    const h = Math.max(6, (base - top) * (m.value / max) * g);
    // bar
    if (t > a) {
      roundRect(ctx, x - barW / 2, base - h, barW, h, Math.min(12, h / 2)); ctx.fillStyle = col; ctx.fill();
      if (bad) K.glow(ctx, x, base - h, 90, RED, 0.2 * g);
      const shown = (m.value * g).toFixed(1) + '%';
      const fs = 40;
      ctx.font = H.font('display', fs); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#ffffff';
      ctx.fillText(g >= 1 ? (m.text || m.value.toFixed(1) + '%') : shown, x, base - h - 14);
    } else {
      // empty slot
      roundRect(ctx, x - barW / 2, base - 6, barW, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill();
    }
    // robot at the foot of the column, below the board's base line
    const pop = K.popIn(t, Math.min(a - 0.4, 0.1 + i * 0.12), 0.4);
    if (pop > 0) {
      ctx.save(); ctx.translate(x, 0);
      K.drawRobot(ctx, 0, 1050, 0.4 * pop, { t: t + i, state: g >= 1 ? (bad ? 'thinking' : 'happy') : 'idle', seed: 3 + i });
      ctx.restore();
    }
    // badge
    const bp = K.popIn(t, a + 0.9, 0.4);
    if (bp > 0 && g > 0) {
      ctx.save(); ctx.translate(x + 44, 985); ctx.scale(bp, bp);
      ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fillStyle = bad ? RED : GREEN; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      if (bad) { ctx.font = H.font('display', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', 0, 2); }
      else { ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-2, 7); ctx.lineTo(9, -7); ctx.stroke(); }
      ctx.restore();
    }
    // name plate (inside the board, under the base line)
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let f = H.fitText(ctx, m.name, 'bold', 26, 16, step - 10); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, x, base + 20);
    if (m.sub) { f = H.fitText(ctx, m.sub, 'ui', 22, 14, step - 10); ctx.font = f.font; ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(f.text, x, base + 46); }
  });
  ctx.restore();
}
