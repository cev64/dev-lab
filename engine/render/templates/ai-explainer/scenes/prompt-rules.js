// Scene "prompt-rules" (full frame, one beat). "Someone wrote the rules / instructions a chatbot must follow": a
// night office dims behind a big chat window `title` with a `count` pill (countCue) and a 1..`total` number rail;
// each of `lines` [{n, text, cue}] (<= 4) lands as a highlighted row on its cue and its rail number lights up; a
// small kit robot pops a flattering bubble `flatter` (flatterCue) that gets a red strike + cross on crossCue.
// First used 2026-12-24 ("tribunal-prompts", its `rules` mode). No logos; whoever wrote the rules is not drawn.
// Fits: system prompts / standing instructions, official guidance for chatbots, "AI told not to flatter / make
//   things up", house rules for an AI assistant, published prompt lists.
// params (all optional): title ("INSTRUCTIONS"), count ("10 rules"; "" = hide), total (10: rail numbers, 2-20),
//   lines (<= 4 of {n: rail number, text, cue}; default 4 generic rules), flatter ("You're so right!"; "" = no
//   robot bubble); cues: countCue (0.6 s), line cues (else spread over the scene), flatterCue (72%), crossCue (end).
// Defaults are generic placeholders: quote the real instructions verbatim and number them as published.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the office background, around (487, 1030), so the action and text
//   stay inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-24).
const RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const E = { ctx, t, info, H, K, P, D, at, ACC: info.accent };
  E.fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  E.pill = (x, y, k, text, o = {}) => pill(E, x, y, k, text, o);
  ctx.save();
  rules(E);
  ctx.restore();
}

function rules(E) {
  const { ctx, t, H, K, P, ACC, D, at } = E;
  const lines = (P.lines || [{ n: 1, text: 'Use plain words.' }, { n: 2, text: 'Keep your answers short.' }, { n: 3, text: 'Do not make things up.' }, { n: 4, text: 'Do not just tell me what I want to hear.' }]).slice(0, 4);
  const tl = lines.map((ln, i) => at(ln.cue, 1.5 + i * (D - 2) / lines.length) - 0.25);
  const tCount = at(P.countCue, 0.6) - 0.2, tFl = at(P.flatterCue, D * 0.72) - 0.2, tX = Math.max(tFl + 0.6, at(P.crossCue, D - 0.9) - 0.1);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  K.world.office(ctx, { t, time: 'night' });
  dim(ctx, 0.5);
  E.fitT();
  const wx = 150, wy = 450, ww = 690, wh = 500;
  chatWindow(E, wx, wy, ww, wh, P.title || 'INSTRUCTIONS', pop(K, t, 0, 0.4));
  E.pill(wx + ww - 120, wy + 58, pop(K, t, tCount), P.count == null ? '10 rules' : P.count, { size: 22, accent: true });
  // 1..total rail (two columns of small numbers on the left)
  const lit = new Set(lines.filter((_, i) => t > tl[i]).map((l) => l.n));
  const total = Math.max(2, Math.min(20, Math.round(+P.total || 10)));
  for (let n = 1; n <= total; n++) {
    const c = (n - 1) % 2, r = Math.floor((n - 1) / 2);
    const x = wx + 22 + c * 30, y = wy + 92 + r * 38;
    const on = lit.has(n);
    panel(ctx, H, x, y, 26, 30, 7, on ? ACC : '#2a3050');
    ctx.font = K.font.ui(14); ctx.fillStyle = on ? '#111' : '#8a90b0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), x + 13, y + 16);
  }
  // instruction rows land on their cues
  let yy = wy + 92;
  const rx = wx + 92, rw = ww - 108;
  lines.forEach((ln, i) => {
    const k = pop(K, t, tl[i], 0.4);
    ctx.save(); ctx.font = K.font.bold(26);
    const ls = H.wrap(ctx, String(ln.text), 'bold', 26, rw - 86);
    const bh = Math.max(62, ls.length * 31 + 22);
    if (k > 0) {
      const latest = i === lines.filter((_, j) => t > tl[j]).length - 1;
      scaleAt(ctx, rx, yy + bh / 2, Math.min(1, 0.6 + 0.4 * k), () => {
        ctx.globalAlpha = Math.min(1, k * 1.4);
        panel(ctx, H, rx, yy, rw, bh, 16, latest ? ACC : '#2b3152', latest ? null : H.rgba(ACC, 0.5), 2);
        ctx.font = K.font.display(26); ctx.fillStyle = latest ? '#121420' : ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(ln.n) + '.', rx + 34, yy + bh / 2);
        ctx.font = K.font.bold(26); ctx.fillStyle = latest ? '#121420' : '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ls.forEach((l, j) => ctx.fillText(l, rx + 66, yy + bh / 2 - ((ls.length - 1) * 31) / 2 + j * 31));
      });
    }
    ctx.restore();
    yy += bh + 10;
  });
  // small robot + flattering bubble that gets struck out
  const flatter = P.flatter == null ? "You're so right!" : String(P.flatter);
  if (!flatter) return;
  K.drawRobot(ctx, 200, 1048, 0.42, { t, state: t > tX ? 'thinking' : 'happy', seed: 9 });
  const fk = pop(K, t, tFl, 0.4);
  if (fk > 0) {
    K.drawSpeechBubble(ctx, 262, 1040, 1, { text: flatter, size: 28, tail: 'left', pop: fk });
    if (t > tX) {
      const u = H.clamp((t - tX) / 0.35);
      ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(240, 1000); ctx.lineTo(240 + 190 * u, 996 - 8 * u); ctx.stroke(); ctx.restore();
      cross(ctx, 470, 996, 20, RED, H.clamp((t - tX - 0.2) / 0.35));
    }
  }
}

// ------------------------------------------------------------------ helpers
function pop(K, t, a, dur = 0.4) { return Math.min(1.05, Math.max(0, K.popIn(t, a, dur))); }
function pill(E, x, y, k, text, o = {}) {
  const { ctx, H, K } = E;
  if (k <= 0.01 || text == null || String(text) === '') return;
  let size = o.size || 26;
  ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
  const maxW = o.maxW || 690;
  let w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0);
  while (w > maxW && size > 18) { size -= 1; ctx.font = K.font.ui(size); w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); }
  ctx.restore();
  x = H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2));
  K.drawLabel(ctx, x, y, Math.min(1.05, k), { text: String(text), size, dot: o.dot, accent: o.accent });
}
function panel(ctx, H, x, y, w, h, r, fill, stroke, lw = 3) {
  H.roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; H.roundRect(ctx, x, y, w, h, r); ctx.stroke(); }
}
function scaleAt(ctx, x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); }
function dim(ctx, a) { ctx.fillStyle = `rgba(5,6,14,${a})`; ctx.fillRect(0, 0, 1080, 1920); }
function cross(ctx, x, y, r, col, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = r * 0.3; ctx.lineCap = 'round';
  const e = Math.min(1, k * 2), f = Math.max(0, Math.min(1, k * 2 - 1));
  ctx.beginPath(); ctx.moveTo(-r, -r); ctx.lineTo(-r + 2 * r * e, -r + 2 * r * e); ctx.stroke();
  if (f > 0) { ctx.beginPath(); ctx.moveTo(r, -r); ctx.lineTo(r - 2 * r * f, -r + 2 * r * f); ctx.stroke(); }
  ctx.restore();
}
function chatWindow(E, x, y, w, h, title, k) {
  const { ctx, H, K, ACC } = E;
  scaleAt(ctx, x + w / 2, y + h / 2, 0.85 + 0.15 * Math.min(1, k), () => {
    ctx.globalAlpha = Math.min(1, k * 1.5);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; H.roundRect(ctx, x + 8, y + 12, w, h, 26); ctx.fill();
    panel(ctx, H, x, y, w, h, 26, '#161a2e', H.rgba(ACC, 0.85), 3);
    ctx.save(); H.roundRect(ctx, x, y, w, h, 26); ctx.clip(); ctx.fillStyle = '#23283f'; ctx.fillRect(x, y, w, 70); ctx.restore();
    // avatar
    panel(ctx, H, x + 22, y + 16, 44, 38, 10, '#f2f4fa');
    ctx.fillStyle = ACC; ctx.fillRect(x + 31, y + 30, 8, 8); ctx.fillRect(x + 49, y + 30, 8, 8);
    ctx.font = K.font.display(26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(title, x + 82, y + 36);
  });
}
