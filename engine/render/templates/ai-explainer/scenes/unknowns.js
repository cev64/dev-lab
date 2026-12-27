// Scene "unknowns" (full frame, one beat). The caveat beat: "what we don't know yet". A foggy night street; a faceless
// hooded silhouette half lost in the fog under a big glowing "?" (`figure: false` hides it); up to four question cards
// pop on their cues; on endCue each card gets a red tag (`tag`, "NOT REPORTED") and an accent `end` pill lands.
// Ends settled. First used 2026-12-27 ("payment-hack": who the hackers were, which AI tools, whether customers were
// hit). Questions are TEXT only; the figure is a generic faceless cartoon, never a real person.
// params (all optional): items (["Who did it?", "How was it done?", "Who was affected?"], 1-4 strings), tag
//   ("NOT REPORTED"; "" = no tags), end ("Not reported yet"; "" hides the pill), figure (true), mark ("?"),
//   cues ([] one per item), endCue. Defaults are generic placeholders: pass the story's open questions in plain words.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene
//   (cards at 15 / 35 / 55 / 65 %, tags at 78 %).
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay inside
//   x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-27).
// Helpers worth reusing: hooded (faceless hooded figure, optional laptop / "AI" chip), tagChip (slammed rotated tag).
// Fits: any caveat / "what we still don't know" beat: unnamed attackers, undisclosed tools, unconfirmed victims,
//   pending investigations, numbers not yet published.
const RED = '#ff5e5e';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp } = H, ACC = info.accent;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const FIT = P.fit == null ? 0.86 : +P.fit;
  const items = (Array.isArray(P.items) && P.items.length ? P.items : ['Who did it?', 'How was it done?', 'Who was affected?']).slice(0, 4).map(String);
  const n = items.length, defAt = [0.15, 0.35, 0.55, 0.65];
  const cueList = Array.isArray(P.cues) ? P.cues : [];
  const cues = items.map((_, i) => at(cueList[i], null) == null ? D * defAt[i] : at(cueList[i], 0) - 0.25);
  const tEnd = (P.endCue == null || P.endCue === '' ? D * 0.78 : at(P.endCue, D * 0.78)) - 0.3;
  const tag = P.tag == null ? 'NOT REPORTED' : String(P.tag);
  const end = P.end == null ? 'Not reported yet' : String(P.end);
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 750 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  // fog
  for (let i = 0; i < 6; i++) { const x = ((i * 260 + t * 30) % 1400) - 200, y = 760 + (i % 3) * 90; const gr = ctx.createRadialGradient(x, y, 10, x, y, 320); gr.addColorStop(0, 'rgba(150,165,210,0.22)'); gr.addColorStop(1, 'rgba(150,165,210,0)'); ctx.fillStyle = gr; ctx.fillRect(x - 320, y - 320, 640, 640); }
  if (FIT !== 1) { ctx.translate(487, 1030); ctx.scale(FIT, FIT); ctx.translate(-487, -1030); }
  // silhouette + "?"
  if (P.figure !== false) { ctx.save(); ctx.globalAlpha = 0.7; hooded(ctx, H, K, 790, 1040, 1.15, { t, laptop: false, acc: ACC }); ctx.restore(); }
  const q = 0.85 + 0.15 * Math.sin(t * 3), mark = P.mark == null ? '?' : String(P.mark);
  if (mark) {
    H.glow(ctx, 790, 690, 120, ACC, 0.35 * q);
    ctx.font = H.font('display', 150); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC; ctx.globalAlpha = q; ctx.fillText(mark, 790, 700); ctx.globalAlpha = 1;
  }
  // cards (stacked 135 px apart, centred on the stage)
  const step = 135, top = 680 - ((n - 1) * step) / 2 - 55;
  items.forEach((txt, i) => {
    const p = K.popIn(t, cues[i], 0.4); if (p <= 0) return;
    const y = top + i * step;
    ctx.save(); ctx.translate(360, y + 55); ctx.scale(p, p); ctx.translate(-360, -(y + 55));
    H.roundRect(ctx, 100, y, 520, 110, 22); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.beginPath(); ctx.arc(160, y + 55, 32, 0, Math.PI * 2); ctx.fillStyle = '#3b4672'; ctx.fill();
    ctx.font = H.font('display', 40); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 160, y + 57);
    // one line at 34-28 px, else up to two lines at 30-22 px, else ellipsis
    let lines = null, sz = 34;
    for (; sz >= 28; sz -= 2) { ctx.font = H.font('bold', sz); if (ctx.measureText(txt).width <= 395) { lines = [txt]; break; } }
    if (!lines) for (sz = 30; sz >= 22; sz -= 2) { const w = H.wrap(ctx, txt, 'bold', sz, 395); if (w.length <= 2) { lines = w; break; } }
    if (!lines) { const ft = H.fitText(ctx, txt, 'bold', 22, 22, 395); lines = [ft.text]; sz = 22; }
    ctx.font = H.font('bold', sz); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    lines.forEach((ln, li) => ctx.fillText(ln, 208, y + 57 + (li - (lines.length - 1) / 2) * sz * 1.15));
    ctx.restore();
    if (tag) tagChip(ctx, H, 560, y + 104, clamp((t - tEnd - i * 0.15) / 0.3), tag);
  });
  if (end) { const ep = K.popIn(t, tEnd + 0.5, 0.4); if (ep > 0) K.drawLabel(ctx, 487, 1030, Math.min(1.05, ep), { text: end, size: 30, accent: true }); }
  ctx.restore();
}

// a rotated red tag that slams in (s 0..1), centred at (x, y)
function tagChip(ctx, H, x, y, s, text) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); const sc = 1 + 0.6 * (1 - s); ctx.scale(sc, sc); ctx.globalAlpha = s;
  ctx.font = H.font('ui', 22); const w = Math.min(300, ctx.measureText(text).width + 30);
  H.roundRect(ctx, -w / 2, -20, w, 40, 10); ctx.fillStyle = RED; ctx.fill();
  const ft = H.fitText(ctx, text, 'ui', 22, 16, w - 20);
  ctx.font = ft.font; ctx.fillStyle = '#2a0d0a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ft.text, 0, 1);
  ctx.restore();
}
// faceless hooded cartoon figure (generic; two glowing eyes), bottom-centre anchored, ~120x260 at scale 1.
// o.laptop: holds a glowing laptop; o.ai: small "AI" chip floating above it
function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0, walk = !!o.walk, acc = o.acc || '#c4ff3a';
  const ph = t * 1.8 * Math.PI * 2, bob = walk ? -Math.abs(Math.sin(ph)) * 5 : Math.sin(t * 1.5) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  K.shadow(ctx, 0, 0, 110);
  const cloak = '#343a5a', cloakS = '#252a44';
  for (const side of [-1, 1]) {
    const a = walk ? Math.sin(ph + (side > 0 ? Math.PI : 0)) * 0.35 : 0;
    ctx.save(); ctx.translate(side * 14, -70 + bob); ctx.rotate(a);
    H.roundRect(ctx, -9, 0, 18, 66, 8); ctx.fillStyle = '#14162a'; ctx.fill();
    H.roundRect(ctx, -12, 58, 30, 14, 7); ctx.fillStyle = '#0c0d18'; ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, bob);
  ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.lineTo(54, -62); ctx.quadraticCurveTo(58, -110, 34, -178); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = cloakS; ctx.fillRect(18, -190, 60, 140); ctx.restore();
  // arms reaching to a laptop held in front
  ctx.strokeStyle = cloak; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(50, -122); ctx.lineTo(66, -122); ctx.stroke();
  if (o.laptop !== false) {
    const tp = Math.sin(t * 22) > 0 ? 1 : 0;
    ctx.save(); ctx.translate(84, -118);
    H.roundRect(ctx, -40, -2, 80, 10, 4); ctx.fillStyle = '#1c2033'; ctx.fill();
    ctx.save(); ctx.rotate(-0.12); H.roundRect(ctx, -38, -54, 76, 52, 6); ctx.fillStyle = '#1c2033'; ctx.fill();
    H.roundRect(ctx, -33, -49, 66, 42, 4); ctx.fillStyle = acc; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(10,12,22,0.55)'; for (let r = 0; r < 4; r++) ctx.fillRect(-26, -43 + r * 9, 20 + ((r * 13 + Math.floor(t * 6)) % 30), 4);
    ctx.restore();
    H.glow(ctx, 0, -30, 70, acc, 0.25 + 0.05 * tp);
    ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
  if (o.ai) { // "AI" chip floating over the laptop (screen-space)
    const cx = x + 84 * s * (o.flip ? -1 : 1), cy = y - 230 * s + Math.sin(t * 2.4) * 6;
    ctx.save(); ctx.translate(cx, cy);
    H.glow(ctx, 0, 0, 60, acc, 0.35);
    H.roundRect(ctx, -34, -26, 68, 52, 10); ctx.fillStyle = '#141829'; ctx.fill(); ctx.strokeStyle = acc; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = acc; ctx.lineWidth = 3; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 14, -26); ctx.lineTo(i * 14, -34); ctx.moveTo(i * 14, 26); ctx.lineTo(i * 14, 34); ctx.stroke(); }
    ctx.font = H.font('display', 26); ctx.fillStyle = acc; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AI', 0, 2);
    ctx.restore();
  }
}
