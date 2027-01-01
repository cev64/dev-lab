// Scene "grok-podium" (full frame; written for the 2027-01-01 Grok 5 ranking explainer). A night awards arena with a
// winners' podium (steps 1-3 plus a small 4th block) and generic "contender bots" (round dome head, white dot eyes, wheel
// base, a body colour per model; deliberately NOT the Token mascot). Model names are plain text plates only, no logos.
// Fits: "a company's own tests say #1, an independent scoreboard says #N", any leaderboard / ranking / benchmark story.
// modes:
//   "hook"      cold open: the claimant bot cheers on the #1 step with a trophy and "OWN TESTS: #1"; at ~0.55 s the top
//               rival drops onto #1 and knocks it to the #4 block, rivals land on #2 / #3, the trophy falls, a "4TH"
//               badge lands and the pill flips to "INDEPENDENT: #4" (all settled by ~2.4 s).
//   "launch"    launch stage: the claimant rises on a lift under a spotlight with name + maker pills, a BETA tag swings on
//               betaCue, use pills on codeCue, a velvet rope with two access tickets on ultraCue.
//   "selfgrade" the claimant at a desk in its own lab (wall sign), an exam easel on paperCue with a question, the score
//               types in, then it stamps "#1" on its own paper and a medal pops on it (stampCue).
//   "referee"   split: left "SELF-GRADED" (the bot both writes and marks the exam), right "INDEPENDENT" (a striped-shirt
//               referee hands the same paper to every bot on runCue), big score badge on scoreCue.
//   "board"     scoreboard rows (rank, name, bar, score) land on rowCues; podium below with the bots; "+N" pill on upCue.
//   "price"     two big price tags, a "50% OFF" sticker slaps on offCue, a ribbon medal + pill on medalCue.
// params: mode, me ("Grok 5"), maker ("SpaceXSI"), rows [{name, score, color}] (board order, the claimant's row is the
//   one whose name == me), meRank (4), selfPill, indepPill, plus mode texts (see defaults below) and cues
//   (narration words, "word#n" = the (n+1)th time, or seconds; missing cues fall back to fractions of the scene).
const RED = '#ff5a6e';
const GOLD = '#ffcf4a';
const DEF_ROWS = [
  { name: 'Claude Opus 5.6', score: 65, color: '#8f7cf0' },
  { name: 'Claude Fable 5.2', score: 62, color: '#4fb3e8' },
  { name: 'GPT-6.3 Astra', score: 61, color: '#3fc9a0' },
  { name: 'Grok 5', score: 60, color: '#ff7a45' },
  { name: 'Gemini 4 Neon', score: 59, color: '#d86fb0' },
];

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, f) => { const v = word(w); return v != null ? v : D * f; };
  const rows = P.rows || DEF_ROWS;
  const me = P.me || 'Grok 5';
  const meRow = rows.find((r) => r.name === me) || rows[3];
  const mode = P.mode || 'hook';
  const C = { H, K, P, D, ACC, at, rows, me, meRow, t, info };
  ctx.save();
  if (mode === 'hook') hook(ctx, C);
  else if (mode === 'launch') launch(ctx, C);
  else if (mode === 'selfgrade') selfgrade(ctx, C);
  else if (mode === 'referee') referee(ctx, C);
  else if (mode === 'board') board(ctx, C);
  else price(ctx, C);
  ctx.restore();
}

// ------------------------------------------------------------------ set pieces
function arena(ctx, C, o = {}) {
  const { H, t, ACC } = C;
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#080a1c'); g.addColorStop(0.42, '#161b42'); g.addColorStop(1, '#07080f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  // back wall panels
  for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.045)'; ctx.fillRect(i * 120, 300, 120, 740); }
  // sweeping spotlights
  for (let i = 0; i < 3; i++) {
    const sx = 180 + i * 360, ang = Math.sin(t * 0.7 + i * 2.1) * 0.22;
    ctx.save(); ctx.translate(sx, 250); ctx.rotate(ang);
    const cone = ctx.createLinearGradient(0, 0, 0, 820);
    cone.addColorStop(0, 'rgba(255,248,220,0.20)'); cone.addColorStop(1, 'rgba(255,248,220,0)');
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(18, 0); ctx.lineTo(170, 820); ctx.lineTo(-170, 820); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(sx, 250, 14, 0, Math.PI * 2); ctx.fillStyle = '#fff6d8'; ctx.fill();
  }
  // crowd silhouettes at the back
  for (let i = 0; i < 40; i++) {
    const x = 10 + i * 27, y = 930 + (i % 2) * 14 + Math.sin(t * 4 + i) * (o.cheer ? 4 : 1);
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fillStyle = H.hash(i, 7) > 0.5 ? '#262d5a' : '#1e2450'; ctx.fill();
    H.roundRect(ctx, x - 13, y + 8, 26, 40, 10); ctx.fill();
  }
  // floor
  const f = ctx.createLinearGradient(0, 1000, 0, 1400);
  f.addColorStop(0, '#1b2047'); f.addColorStop(1, '#0a0c1a');
  ctx.fillStyle = f; ctx.fillRect(0, 1000, 1080, 920);
  ctx.fillStyle = H.rgba(ACC, 0.18); ctx.fillRect(0, 1000, 1080, 3);
}

// steps: rank -> {x, top, w}
function steps(scale = 1, cx = 487) {
  return {
    1: { x: cx, top: 1040 - 190 * scale, w: 190 * scale },
    2: { x: cx - 195 * scale, top: 1040 - 135 * scale, w: 190 * scale },
    3: { x: cx + 195 * scale, top: 1040 - 95 * scale, w: 190 * scale },
    4: { x: cx + 360 * scale, top: 1040 - 45 * scale, w: 130 * scale },
  };
}
function podium(ctx, C, st, o = {}) {
  const { H } = C;
  for (const r of [2, 3, 1, 4]) {
    if (r === 4 && o.four === false) continue;
    const s = st[r], h = 1040 - s.top;
    const g = ctx.createLinearGradient(0, s.top, 0, 1040);
    g.addColorStop(0, r === 4 ? '#3a4070' : '#4a5290'); g.addColorStop(1, r === 4 ? '#262a4c' : '#2f356a');
    H.roundRect(ctx, s.x - s.w / 2, s.top, s.w, h, 10); ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(s.x - s.w / 2 + 6, s.top + 4, s.w - 12, 5);
    const fs = Math.min(64, h * 0.62);
    if (fs > 20) {
      ctx.font = H.font('display', fs); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = r === 1 ? GOLD : 'rgba(255,255,255,0.75)';
      ctx.fillText(String(r), s.x, s.top + h * 0.52);
    }
  }
}

// generic contender bot, bottom-centre anchored, ~200 tall at s = 1. o: color, mood idle|cheer|sad|write|hold, t, seed,
// tilt, eyesOff, armL/armR override angles
function bot(ctx, H, x, y, s, t, o = {}) {
  const col = o.color || '#7f8bb8', dark = H.mixHex(col, '#000000', 0.35), lite = H.mixHex(col, '#ffffff', 0.35);
  const mood = o.mood || 'idle', seed = o.seed || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.tilt || 0);
  ctx.globalAlpha *= o.alpha == null ? 1 : o.alpha;
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.beginPath(); ctx.ellipse(0, 0, 62, 11, 0, 0, Math.PI * 2); ctx.fill();
  const bob = mood === 'cheer' ? Math.abs(Math.sin(t * 7 + seed)) * -10 : Math.sin(t * 2.2 + seed) * 2;
  ctx.translate(0, bob);
  // wheel base
  H.roundRect(ctx, -46, -34, 92, 30, 15); ctx.fillStyle = '#23274a'; ctx.fill();
  for (const wx of [-26, 0, 26]) { ctx.beginPath(); ctx.arc(wx, -19, 9, 0, Math.PI * 2); ctx.fillStyle = '#5b6190'; ctx.fill(); ctx.beginPath(); ctx.arc(wx + Math.cos(t * 6 + wx) * 4, -19 + Math.sin(t * 6 + wx) * 4, 2.5, 0, Math.PI * 2); ctx.fillStyle = '#23274a'; ctx.fill(); }
  // arms (behind body): angles in radians from straight down
  let aL = 0.35, aR = -0.35;
  if (mood === 'cheer') { const k = Math.sin(t * 7 + seed) * 0.15; aL = 2.6 + k; aR = -2.6 - k; }
  else if (mood === 'sad') { aL = 0.12; aR = -0.12; }
  else if (mood === 'write') { aL = 0.35; aR = -1.1 + Math.sin(t * 12) * 0.12; }
  else if (mood === 'hold') { aL = 0.35; aR = -1.9; }
  else { const k = Math.sin(t * 2 + seed) * 0.06; aL += k; aR -= k; }
  if (o.armL != null) aL = o.armL; if (o.armR != null) aR = o.armR;
  const arm = (sx, a) => {
    ctx.save(); ctx.translate(sx, -128); ctx.rotate(a);
    H.roundRect(ctx, -8, 0, 16, 62, 8); ctx.fillStyle = dark; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 66, 12, 0, Math.PI * 2); ctx.fillStyle = lite; ctx.fill();
    ctx.restore();
  };
  arm(-50, aL); arm(50, aR);
  // body (a rounded trapezoid-ish block)
  H.roundRect(ctx, -50, -140, 100, 108, 22); ctx.fillStyle = col; ctx.fill();
  ctx.save(); H.roundRect(ctx, -50, -140, 100, 108, 22); ctx.clip(); ctx.fillStyle = dark; ctx.globalAlpha *= 0.35; ctx.fillRect(18, -140, 40, 110); ctx.restore();
  // chest light
  ctx.beginPath(); ctx.arc(0, -86, 11, 0, Math.PI * 2); ctx.fillStyle = lite; ctx.fill();
  // neck
  H.roundRect(ctx, -12, -154, 24, 18, 5); ctx.fillStyle = '#2b3058'; ctx.fill();
  // dome head
  ctx.save(); ctx.translate(0, -196); ctx.rotate(mood === 'sad' ? 0.12 : 0);
  ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.fillStyle = lite; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = col; ctx.globalAlpha *= 0.35; ctx.fillRect(14, -50, 40, 100); ctx.restore();
  // ear bolts
  for (const ex of [-48, 48]) { H.roundRect(ctx, ex - 6, -10, 12, 20, 5); ctx.fillStyle = dark; ctx.fill(); }
  // visor band
  H.roundRect(ctx, -36, -14, 72, 30, 15); ctx.fillStyle = '#10142b'; ctx.fill();
  const blink = ((t + seed * 0.83) % 3.1) < 0.12;
  ctx.fillStyle = o.eyesOff ? '#3a4068' : '#f4f7ff';
  for (const ex of [-15, 15]) {
    ctx.beginPath();
    if (mood === 'cheer') { ctx.lineWidth = 4; ctx.strokeStyle = '#f4f7ff'; ctx.arc(ex, 4, 7, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    else if (mood === 'sad') { ctx.ellipse(ex, 4, 6, blink ? 1 : 3.5, 0, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.ellipse(ex, 1, 6, blink ? 1 : 6.5, 0, 0, Math.PI * 2); ctx.fill(); }
  }
  if (mood === 'sad') { ctx.strokeStyle = '#f4f7ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-22, -12); ctx.lineTo(-8, -7); ctx.moveTo(22, -12); ctx.lineTo(8, -7); ctx.stroke(); }
  // antenna
  ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, -64); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -68, 8, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
  ctx.restore();
}
// hand position of the bot's right arm (for held props), in world coords
function handR(x, y, s, mood, t, seed = 1) {
  let a = -0.35;
  if (mood === 'cheer') a = -2.6 - Math.sin(t * 7 + seed) * 0.15;
  else if (mood === 'hold') a = -1.9;
  const bob = mood === 'cheer' ? Math.abs(Math.sin(t * 7 + seed)) * -10 : Math.sin(t * 2.2 + seed) * 2;
  const px = 50 - Math.sin(a) * 66, py = -128 + Math.cos(a) * 66 + bob;
  return [x + px * s, y + py * s];
}

function trophy(ctx, H, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  ctx.fillStyle = '#b8860b'; H.roundRect(ctx, -30, -14, 60, 14, 4); ctx.fill();
  ctx.fillStyle = '#d9a520'; ctx.fillRect(-7, -40, 14, 28);
  ctx.beginPath(); ctx.moveTo(-38, -100); ctx.lineTo(38, -100); ctx.quadraticCurveTo(36, -42, 0, -40); ctx.quadraticCurveTo(-36, -42, -38, -100); ctx.closePath();
  ctx.fillStyle = GOLD; ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(-40, -80, 14, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.beginPath(); ctx.arc(40, -80, 14, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-24, -94, 8, 36);
  ctx.restore();
}
function medal(ctx, H, x, y, s, text, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  ctx.fillStyle = o.ribbon || '#e85a6e';
  ctx.beginPath(); ctx.moveTo(-22, -70); ctx.lineTo(-6, -70); ctx.lineTo(8, -20); ctx.lineTo(-8, -20); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(22, -70); ctx.lineTo(6, -70); ctx.lineTo(-8, -20); ctx.lineTo(8, -20); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = '#b8860b'; ctx.stroke();
  ctx.font = H.font('display', 28); ctx.fillStyle = '#5a3d00'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
  ctx.restore();
}
// pill with auto-shrink; x clamped to stay inside x 120-860 (kit labels are bottom-centre anchored)
function pill(ctx, C, x, y, pop, text, o = {}) {
  const { K } = C;
  if (pop <= 0) return;
  let size = o.size || 30; const maxW = o.maxW || 720;
  ctx.save(); ctx.font = K.font.ui(size);
  while (size > 20 && ctx.measureText(String(text)).width + size * 1.4 > maxW) { size -= 1; ctx.font = K.font.ui(size); }
  const w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0);
  ctx.restore();
  const cx = Math.max(120 + w / 2, Math.min(860 - w / 2, x));
  K.drawLabel(ctx, cx, y, pop, { text, size, accent: !!o.accent, dot: !!o.dot });
}
function plate(ctx, C, x, y, text, o = {}) {
  const { H } = C;
  let size = o.size || 24;
  ctx.font = H.font('bold', size);
  while (size > 16 && ctx.measureText(text).width > (o.maxW || 170)) { size -= 1; ctx.font = H.font('bold', size); }
  const w = ctx.measureText(text).width + 22;
  ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  H.roundRect(ctx, x - w / 2, y - size * 0.8, w, size * 1.6, 8); ctx.fillStyle = o.hi ? C.ACC : 'rgba(8,10,24,0.88)'; ctx.fill();
  ctx.fillStyle = o.hi ? '#0b0d18' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + 1);
  ctx.globalAlpha = 1;
}
function confetti(ctx, C, amt, x0 = 160, x1 = 820) {
  const { H, t } = C;
  if (amt <= 0) return;
  const cols = [GOLD, '#ff7a45', '#8f7cf0', '#4fb3e8', '#f4f7ff'];
  ctx.save(); ctx.globalAlpha = Math.min(1, amt);
  for (let i = 0; i < 46; i++) {
    const sp = 120 + H.hash(i, 3) * 160;
    const y = 380 + ((t * sp + H.hash(i, 5) * 700) % 640);
    const x = x0 + H.hash(i, 9) * (x1 - x0) + Math.sin(t * 3 + i) * 18;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 4 + i);
    ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-6, -3, 12, 6); ctx.restore();
  }
  ctx.restore();
}
function badge(ctx, C, x, y, land, text, col) {
  const { H } = C;
  if (land <= 0) return;
  const e = Math.min(1, land);
  const sc = 1 + 1.4 * Math.pow(1 - H.easeOutCubic(Math.min(1, e / 0.55)), 2);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-0.12); ctx.globalAlpha = Math.min(1, e / 0.25);
  H.roundRect(ctx, -92, -50, 184, 100, 22); ctx.fillStyle = col; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  ctx.font = H.font('display', 64); ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4);
  ctx.restore();
  const b = (e - 0.55) / 0.4;
  if (b > 0 && b < 1) {
    ctx.save(); ctx.strokeStyle = H.rgba(col, 1 - b); ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = 110 + 40 * b; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.7); ctx.lineTo(x + Math.cos(a) * (r0 + 22), y + Math.sin(a) * (r0 + 22) * 0.7); ctx.stroke(); }
    ctx.restore();
  }
}

// ------------------------------------------------------------------ modes
function hook(ctx, C) {
  const { H, K, P, t, rows, meRow } = C;
  const { clamp, lerp, easeOutCubic, easeInOutCubic } = H;
  const tHit = P.hitAt ?? 0.55, tBadge = P.badgeAt ?? 1.55;
  arena(ctx, C, { cheer: true });
  const S = steps(1);
  podium(ctx, C, S);
  const others = rows.filter((r) => r !== meRow).slice(0, 3);
  const bs = 0.82;
  // rivals drop onto 1, 2, 3
  const dropT = [tHit - 0.35, tHit + 0.12, tHit + 0.3];
  others.forEach((r, i) => {
    const rank = i + 1, s = S[rank], u = clamp((t - dropT[i]) / 0.38);
    if (t < dropT[i] - 0.5) return;
    const fall = u < 1 ? lerp(-700, 0, u * u) : -Math.max(0, Math.sin((t - dropT[i] - 0.38) * 14) * 18 * Math.exp(-(t - dropT[i] - 0.38) * 6));
    bot(ctx, H, s.x, s.top + fall, bs, t, { color: r.color, mood: u >= 1 && t > tBadge ? 'cheer' : 'idle', seed: 2 + i });
    if (u >= 1) plate(ctx, C, s.x, s.top + 34, r.name, { size: 22, maxW: 175, alpha: clamp((t - dropT[i] - 0.38) / 0.3) });
  });
  // the claimant: on #1 until knocked, then arcs to #4
  const k = clamp((t - tHit) / 0.75), ke = easeInOutCubic(k);
  const s1 = S[1], s4 = S[4];
  let mx = lerp(s1.x, s4.x, ke), my = lerp(s1.top, s4.top, ke) - Math.sin(k * Math.PI) * 230;
  const tilt = k > 0 && k < 1 ? Math.sin(k * Math.PI) * 0.9 : 0;
  const landed = k >= 1;
  const sq = landed ? Math.sin((t - tHit - 0.75) * 16) * 0.06 * Math.exp(-(t - tHit - 0.75) * 5) : 0;
  const mood = t < tHit ? 'cheer' : landed ? 'sad' : 'idle';
  bot(ctx, H, mx, my, bs * (1 + sq) * lerp(1, 0.8, ke), t, { color: meRow.color, mood, seed: 1, tilt });
  if (landed) plate(ctx, C, s4.x, s4.top + 26, meRow.name, { size: 22, maxW: 125, hi: true });
  // trophy: held up, then flies and falls to the floor
  if (t < tHit) {
    const [hx, hy] = handR(mx, my, bs, 'cheer', t, 1);
    trophy(ctx, H, hx, hy + 10, 0.75);
  } else {
    const u = clamp((t - tHit) / 0.9);
    const tx = lerp(s1.x + 80, 640, u), ty = lerp(s1.top - 240, 1088, u * u) - Math.sin(u * Math.PI) * 160;
    trophy(ctx, H, tx, ty, 0.75, { rot: u < 1 ? u * 5 : 1.57 });
  }
  confetti(ctx, C, t < tHit ? 1 : clamp(1 - (t - tHit) / 0.6) + clamp((t - tBadge - 0.3) / 0.6) * 0.7);
  // top pill flips
  const flip = t > tHit + 0.5;
  const pop = flip ? K.popIn(t, tHit + 0.5, 0.35) : 1;
  pill(ctx, C, 487, 500, pop, flip ? (P.indepPill || 'INDEPENDENT SCOREBOARD: #4') : (P.selfPill || 'ITS OWN TESTS: #1'), { accent: !flip, size: 34 });
  badge(ctx, C, Math.min(790, s4.x - 40), s4.top - 330, clamp((t - tBadge) / 0.6), P.badge || '4TH', RED);
}

function launch(ctx, C) {
  const { H, K, P, t, D, at, meRow } = C;
  const { clamp, lerp, easeOutCubic } = H;
  const tBeta = at(P.betaCue, 0.3), tCode = at(P.codeCue, 0.5), tUltra = at(P.ultraCue, 0.8);
  const tDate = at(P.dateCue, 0.12);
  arena(ctx, C);
  // stage + curtains
  ctx.fillStyle = '#6e1f35'; for (const side of [0, 1]) { const x = side ? 915 : 0; ctx.fillRect(x, 300, 165, 740); for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#5a1829' : '#7d2640'; ctx.fillRect(x + i * 33, 300, 33, 740); } }
  ctx.fillStyle = '#2a2f5e'; ctx.fillRect(60, 1000, 960, 40);
  // lift rising
  const up = easeOutCubic(clamp(t / 1.2));
  const liftTop = lerp(1040, 960, up);
  // spotlight on centre
  const cx = 360;
  const sp = ctx.createRadialGradient(cx, 900, 20, cx, 900, 330);
  sp.addColorStop(0, 'rgba(255,245,210,0.35)'); sp.addColorStop(1, 'rgba(255,245,210,0)');
  ctx.fillStyle = sp; ctx.fillRect(0, 500, 1080, 560);
  H.roundRect(ctx, cx - 120, liftTop, 240, 1040 - liftTop + 4, 10); ctx.fillStyle = '#4a5290'; ctx.fill();
  const bs = 1.2;
  const mood = t > tUltra + 0.6 ? 'hold' : t < 1.5 ? 'cheer' : 'idle';
  bot(ctx, H, cx, liftTop, bs, t, { color: meRow.color, mood, seed: 1 });
  plate(ctx, C, cx, liftTop + 28, meRow.name, { hi: true, size: 26, maxW: 200 });
  // BETA tag swinging from the left hand
  const bp = K.popIn(t, tBeta, 0.4);
  if (bp > 0) {
    const sw = Math.sin((t - tBeta) * 3) * 0.25 * Math.exp(-(t - tBeta) * 0.6) + Math.sin(t * 1.7) * 0.04;
    const hx = 175, hy = 600 - (1 - bp) * 200;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(sw);
    ctx.strokeStyle = '#d7dcef'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, 40); ctx.stroke();
    ctx.scale(bp, bp);
    H.roundRect(ctx, -70, 40, 140, 64, 12); ctx.fillStyle = C.ACC; ctx.fill();
    ctx.font = H.font('display', 40); ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.beta || 'BETA', 0, 74);
    ctx.restore();
  }
  // maker + date pills
  pill(ctx, C, 487, 470, K.popIn(t, 0.2, 0.4), P.makerPill || 'New from SpaceXSI', { size: 30 });
  pill(ctx, C, 487, 540, K.popIn(t, tDate, 0.4), P.date || 'Dec 31, 2026', { size: 28, dot: true });
  // use pills on the right
  const uses = P.uses || ['Coding', 'Engineering'];
  uses.forEach((u, i) => {
    const p = K.popIn(t, tCode + i * 0.35, 0.4);
    if (p <= 0) return;
    const x = 700, y = 620 + i * 72;
    pill(ctx, C, x, y, p, u, { size: 30, dot: true });
  });
  // velvet rope + tickets
  const rp = clamp((t - tUltra + 0.2) / 0.5);
  if (rp > 0) {
    const rx0 = 560, rx1 = 860, ry = 1030;
    ctx.save(); ctx.globalAlpha = rp;
    for (const px of [rx0, rx1]) { ctx.fillStyle = GOLD; ctx.fillRect(px - 6, ry - 90, 12, 90); ctx.beginPath(); ctx.arc(px, ry - 96, 12, 0, Math.PI * 2); ctx.fill(); H.roundRect(ctx, px - 24, ry - 8, 48, 14, 6); ctx.fill(); }
    ctx.strokeStyle = '#b3203f'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(rx0, ry - 84); ctx.quadraticCurveTo((rx0 + rx1) / 2, ry - 30 + Math.sin(t * 2) * 4, rx1, ry - 84); ctx.stroke();
    ctx.restore();
    const tix = P.tickets || ['Invited testers', 'Ultra plan: $200/mo'];
    tix.forEach((txt, i) => {
      const p = K.popIn(t, tUltra - 0.1 + i * 0.5, 0.45);
      if (p <= 0) return;
      const x = 720, y = 830 - i * 0; const yy = y - (1 - i) * 0 + i * 0;
      ctx.save(); ctx.translate(x - 10, i === 0 ? 790 : 875); ctx.rotate(i ? 0.04 : -0.04); ctx.scale(p, p);
      H.roundRect(ctx, -175, -36, 350, 72, 12); ctx.fillStyle = i ? C.ACC : '#f4f7ff'; ctx.fill();
      ctx.setLineDash([6, 6]); ctx.strokeStyle = '#0b0d18'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-120, -30); ctx.lineTo(-120, 30); ctx.stroke(); ctx.setLineDash([]);
      let fs = 30; ctx.font = H.font('bold', fs); while (fs > 20 && ctx.measureText(txt).width > 265) { fs--; ctx.font = H.font('bold', fs); }
      ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 28, 2);
      ctx.font = H.font('display', 26); ctx.fillText('IN', -148, 2);
      ctx.restore();
      void yy;
    });
  }
  if (t > tUltra) { // hide use pills region? keep; tickets sit below them
  }
  void D;
}

function selfgrade(ctx, C) {
  const { H, K, P, t, D, at, meRow } = C;
  const { clamp } = H;
  const tPaper = at(P.paperCue, 0.55), tStamp = at(P.stampCue, 0.85);
  arena(ctx, C);
  // lab wall sign
  ctx.save();
  H.roundRect(ctx, 150, 420, 680, 96, 18); ctx.fillStyle = 'rgba(8,10,24,0.9)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(C.ACC, 0.7); ctx.stroke();
  ctx.font = H.font('display', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(P.sign || 'OWN SPACEX + TESLA TESTS', 490, 456);
  ctx.font = H.font('ui', 24); ctx.fillStyle = C.ACC; ctx.fillText(P.signSub || 'made and scored by the company', 490, 494);
  ctx.restore();
  // desk + bot writing
  const bx = 270, feet = 1030;
  const writing = t < tStamp;
  bot(ctx, H, bx, feet, 1.05, t, { color: meRow.color, mood: writing ? 'write' : 'cheer', seed: 1 });
  K.drawDesk(ctx, bx + 60, 1040, 0.9);
  plate(ctx, C, bx, feet - 305, meRow.name, { hi: true, size: 24 });
  // "beats every public model" pill
  pill(ctx, C, 487, 600, K.popIn(t, at(P.claimCue, 0.35) - 0.1, 0.4), P.claim || 'Claim: beats every public model', { size: 30, accent: true });
  // exam easel on the right
  const ep = K.popIn(t, at(P.easelCue, 0.2) - 0.2, 0.5);
  if (ep > 0) {
    const ex = 650, ey = 660;
    ctx.save(); ctx.translate(ex, ey); ctx.scale(ep, ep);
    ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-120, 330); ctx.lineTo(-60, 0); ctx.moveTo(120, 330); ctx.lineTo(60, 0); ctx.stroke();
    H.roundRect(ctx, -160, 0, 320, 300, 14); ctx.fillStyle = '#f4f1e8'; ctx.fill();
    ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const named = t >= tPaper;
    { const tt = named ? (P.paper || 'TESLABENCH') : (P.paper0 || 'ENGINEERING TEST'); let f = 34; ctx.font = H.font('display', f); while (f > 18 && ctx.measureText(tt).width > 285) { f--; ctx.font = H.font('display', f); } } ctx.fillText(named ? (P.paper || 'TESLABENCH') : (P.paper0 || 'ENGINEERING TEST'), 0, 42);
    const q = P.question || ["Can it do a Tesla", "engineer's job?"];
    ctx.globalAlpha = named ? Math.min(1, (t - tPaper) / 0.3) : 1;
    ctx.font = H.font('bold', 26); (named ? q : (P.q0 || ['SpaceX + Tesla tasks'])).forEach((l, i) => ctx.fillText(l, 0, 92 + i * 32));
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#c9c4b6'; for (let i = 0; i < 3; i++) ctx.fillRect(-120, 168 + i * 22, 240 - i * 50, 8);
    // score
    const sp = clamp((t - tPaper - 0.4) / 0.8);
    if (sp > 0) {
      const v = (85.3 * H.easeOutCubic(sp)).toFixed(1);
      ctx.font = H.font('display', 52); ctx.fillStyle = '#d8402f'; ctx.fillText((P.scoreText ? P.scoreText : v + '%'), 45, 262);
    }
    ctx.restore();
    // its own stamp on its own paper
    if (t > tStamp - 0.1) K.drawStamp(ctx, ex - 95, ey + 257, 0.55, { kind: 'check', text: P.stamp || '#1', land: (t - tStamp) / 0.5 });
    pill(ctx, C, ex, ey + 360, K.popIn(t, tPaper + 0.8, 0.4), P.source || "Company's own figure", { size: 24 });
  }
  // medal on the bot
  const mp = K.popIn(t, tStamp + 0.3, 0.5);
  if (mp > 0) medal(ctx, H, bx, feet - 110 + Math.abs(Math.sin(t * 7 + 1)) * -10, mp * 1.1, '#1', { rot: Math.sin(t * 3) * 0.08 });
}

function referee(ctx, C) {
  const { H, K, P, t, D, at, rows, meRow } = C;
  const { clamp, lerp, easeOutCubic } = H;
  const tSelf = at(P.selfCue, 0.15), tInd = at(P.indepCue, 0.45), tRun = at(P.runCue, 0.62), tScore = at(P.scoreCue, 0.88);
  arena(ctx, C);
  const split = easeOutCubic(clamp((t - tInd + 0.3) / 0.6));
  // left panel: self-graded
  const lx0 = 70, lw = lerp(845, 410, split);
  ctx.save();
  H.roundRect(ctx, lx0, 420, lw, 600, 24); ctx.fillStyle = 'rgba(12,14,34,0.82)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.stroke();
  ctx.restore();
  const lcx = lx0 + lw / 2;
  pill(ctx, C, lcx, 490, K.popIn(t, tSelf - 0.2, 0.4), P.selfTitle || 'SELF-GRADED', { size: 30, accent: true, maxW: lw - 20 });
  const bs = lerp(1.0, 0.78, split);
  const bxL = lcx - lerp(140, 90, split);
  bot(ctx, H, bxL, 990, bs, t, { color: meRow.color, mood: 'write', seed: 1 });
  // paper with two lines "written by / marked by"
  const pp = K.popIn(t, tSelf + 0.3, 0.5);
  if (pp > 0) {
    const px = lcx + lerp(150, 85, split), py = 700;
    ctx.save(); ctx.translate(px, py); ctx.scale(pp * lerp(1, 0.82, split), pp * lerp(1, 0.82, split)); ctx.rotate(0.04);
    H.roundRect(ctx, -115, -150, 230, 300, 12); ctx.fillStyle = '#f4f1e8'; ctx.fill();
    ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.font('display', 30); ctx.fillText('EXAM', 0, -112);
    ctx.font = H.font('bold', 24); ctx.fillStyle = '#444a66'; ctx.fillText('Written by:', 0, -60);
    ctx.font = H.font('display', 28); ctx.fillStyle = '#0b0d18'; ctx.fillText(P.maker || 'SpaceXSI', 0, -28);
    const mk = clamp((t - tSelf - 1.2) / 0.4);
    ctx.globalAlpha = mk;
    ctx.font = H.font('bold', 24); ctx.fillStyle = '#444a66'; ctx.fillText('Marked by:', 0, 30);
    ctx.font = H.font('display', 28); ctx.fillStyle = '#d8402f'; ctx.fillText(P.maker || 'SpaceXSI', 0, 62);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#d8402f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const ck = clamp((t - tSelf - 1.6) / 0.4);
    if (ck > 0) { ctx.beginPath(); ctx.moveTo(-40, 110); ctx.lineTo(-10, 110 + 24 * Math.min(1, ck * 2)); if (ck > 0.5) ctx.lineTo(-10 + 60 * (ck - 0.5) * 2, 134 - 60 * (ck - 0.5) * 2); ctx.stroke(); }
    ctx.restore();
  }
  // right panel: independent scoreboard
  if (split > 0) {
    const rx0 = 500, rw = 415;
    ctx.save(); ctx.globalAlpha = split;
    H.roundRect(ctx, rx0, 420, rw, 600, 24); ctx.fillStyle = 'rgba(12,14,34,0.82)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(C.ACC, 0.5); ctx.stroke();
    ctx.restore();
    const rcx = rx0 + rw / 2;
    pill(ctx, C, rcx, 490, K.popIn(t, tInd, 0.4), P.indTitle || 'INDEPENDENT', { size: 30, accent: true, maxW: rw - 20 });
    pill(ctx, C, rcx, 552, K.popIn(t, tInd + 0.5, 0.4), P.indBy || 'Artificial Analysis', { size: 24, maxW: rw - 30 });
    // referee (generic cartoon person, striped shirt) on the left of the panel
    K.drawPerson(ctx, rx0 + 80, 1000, 1.05, { t, pose: t > tRun ? 'point' : 'stand', mood: 'neutral', shirt: '#eef0f6', hair: 1, skin: 2, hairStyle: 'short', talk: 0 });
    // stripes over the shirt
    // bots in a row, each gets a paper
    const others = rows.slice(0, 5);
    const order = [others[3], others[0], others[1], others[2], others[4]].filter(Boolean);
    const n = order.length;
    order.forEach((r, i) => {
      const x = rx0 + 165 + i * 52, y = 1000;
      const isMe = r.name === meRow.name;
      bot(ctx, H, x, y, 0.38, t, { color: r.color, mood: isMe && t > tScore ? 'sad' : 'idle', seed: 3 + i });
      const pu = clamp((t - tRun - i * 0.22) / 0.5);
      if (pu > 0) {
        const fx = rx0 + 110, fy = 800, tx = x + 16, ty = y - 50;
        const px = lerp(fx, tx, easeOutCubic(pu)), py = lerp(fy, ty, pu) - Math.sin(pu * Math.PI) * 70;
        ctx.save(); ctx.translate(px, py); ctx.rotate(pu < 1 ? pu * 6 : 0.1);
        ctx.fillStyle = '#f4f1e8'; ctx.fillRect(-14, -18, 28, 36); ctx.fillStyle = '#9aa0b8'; ctx.fillRect(-9, -10, 18, 3); ctx.fillRect(-9, -3, 14, 3);
        ctx.restore();
      }
    });
    void n;
    pill(ctx, C, rcx + 30, 640, K.popIn(t, tRun + 0.2, 0.4), P.same || 'Same tests, every model', { size: 24, maxW: rw - 30 });
    // score badge
    const sp = clamp((t - tScore) / 0.7);
    if (sp > 0) {
      const v = Math.round(60 * easeOutCubic(sp));
      const bx = rcx + 40, by = 730;
      ctx.save(); ctx.translate(bx, by); const sc = 0.6 + 0.4 * H.easeOutBack(Math.min(1, sp * 1.4)); ctx.scale(sc, sc);
      ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.fillStyle = C.ACC; ctx.fill();
      ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      ctx.font = H.font('display', 72); ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(v), 0, 4);
      ctx.restore();
      plate(ctx, C, rcx + 20, by + 100, (meRow.name + ': ' + (P.scoreLabel || 'Intelligence Index')), { size: 22, maxW: 360 });
    }
  }
}

function board(ctx, C) {
  const { H, K, P, t, D, at, rows, meRow } = C;
  const { clamp, easeOutCubic } = H;
  const cues = P.rowCues || [];
  const tUp = at(P.upCue, 0.82);
  arena(ctx, C);
  // scoreboard
  const bx0 = 95, bx1 = 885, by0 = 415, rh = 62;
  ctx.save();
  H.roundRect(ctx, bx0, by0, bx1 - bx0, 70 + rows.length * rh + 46, 22); ctx.fillStyle = 'rgba(8,10,24,0.92)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(C.ACC, 0.6); ctx.stroke();
  ctx.font = H.font('display', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(P.title || 'INDEPENDENT SCOREBOARD', 490, by0 + 38);
  ctx.restore();
  const maxS = Math.max(...rows.map((r) => r.score)), minS = P.axisMin ?? 40;
  rows.forEach((r, i) => {
    const tc = at(cues[i], 0.1 + i * 0.12);
    const p = clamp((t - tc + 0.1) / 0.45);
    if (p <= 0) return;
    const y = by0 + 74 + i * rh + rh / 2;
    const isMe = r.name === meRow.name;
    ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate((1 - easeOutCubic(p)) * 60, 0);
    if (isMe) { H.roundRect(ctx, bx0 + 10, y - rh / 2 + 4, bx1 - bx0 - 20, rh - 8, 12); ctx.fillStyle = H.rgba(C.ACC, 0.22 + 0.08 * Math.sin(t * 4)); ctx.fill(); }
    ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = i === 0 ? GOLD : isMe ? C.ACC : '#c9cfe6'; ctx.fillText(String(i + 1), bx0 + 42, y + 1);
    ctx.beginPath(); ctx.arc(bx0 + 92, y, 14, 0, Math.PI * 2); ctx.fillStyle = r.color; ctx.fill();
    ctx.font = H.font('bold', 28); ctx.textAlign = 'left'; ctx.fillStyle = '#ffffff'; ctx.fillText(r.name, bx0 + 118, y + 1);
    if (isMe && r.up !== false) {
      const u = C.K.popIn(t, tUp, 0.45);
      if (u > 0) {
        const txt = P.upText || '+25 vs Grok 4.7';
        ctx.save(); ctx.font = H.font('ui', 20); const w = ctx.measureText(txt).width + 24;
        const cx = bx0 + 322; ctx.translate(cx, y); ctx.scale(u, u);
        H.roundRect(ctx, -w / 2, -17, w, 34, 17); ctx.fillStyle = C.ACC; ctx.fill();
        ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 1);
        ctx.restore();
      }
    }
    const barX = bx0 + 420, barW = 250;
    const fill = ((r.score - minS) / (maxS - minS)) * barW * easeOutCubic(clamp((t - tc) / 0.7));
    H.roundRect(ctx, barX, y - 11, barW, 22, 11); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
    if (fill > 2) { H.roundRect(ctx, barX, y - 11, Math.max(22, fill), 22, 11); ctx.fillStyle = isMe ? C.ACC : r.color; ctx.fill(); }
    ctx.font = H.font('display', 32); ctx.textAlign = 'right'; ctx.fillStyle = isMe ? C.ACC : '#ffffff';
    ctx.fillText(String(Math.round(r.score * easeOutCubic(clamp((t - tc) / 0.7)))), bx1 - 18, y + 1);
    ctx.restore();
  });
  ctx.save(); ctx.font = H.font('ui', 20); ctx.fillStyle = '#9aa3c7'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(P.source || 'Artificial Analysis Intelligence Index', 490, by0 + 70 + rows.length * rh + 22); ctx.restore();
  // mini podium below
  const S = steps(0.52, 470);
  podium(ctx, C, S);
  const others = rows.filter((r) => r !== meRow);
  others.slice(0, 3).forEach((r, i) => {
    const s = S[i + 1];
    const tc = at(cues[i], 0.1 + i * 0.12);
    const p = clamp((t - tc) / 0.4);
    if (p <= 0) return;
    bot(ctx, H, s.x, s.top - (1 - easeOutCubic(p)) * 120, 0.45, t, { color: r.color, mood: 'cheer', seed: 2 + i, alpha: clamp(p * 2) });
  });
  bot(ctx, H, S[4].x, S[4].top, 0.42, t, { color: meRow.color, mood: t > tUp ? 'cheer' : 'sad', seed: 1 });
  const fifth = others[3];
  if (fifth) {
    const tc = at(cues[4], 0.6); const p = clamp((t - tc) / 0.4);
    if (p > 0) bot(ctx, H, S[4].x + 105, 1040, 0.4, t, { color: fifth.color, mood: 'idle', seed: 6, alpha: clamp(p * 2) });
  }
  void D;
}

function price(ctx, C) {
  const { H, K, P, t, D, at, meRow } = C;
  const { clamp } = H;
  const tIn = at(P.inCue, 0.25), tOut = at(P.outCue, 0.4), tOff = at(P.offCue, 0.55), tMed = at(P.medalCue, 0.82);
  arena(ctx, C);
  pill(ctx, C, 487, 480, K.popIn(t, 0.1, 0.4), P.head || 'Why care? Price.', { size: 32 });
  // bot on the left
  const bx = 230, feet = 1030;
  bot(ctx, H, bx, feet, 1.0, t, { color: meRow.color, mood: t > tMed + 0.3 ? 'cheer' : 'idle', seed: 1 });
  plate(ctx, C, bx, feet - 290, meRow.name, { hi: true, size: 24 });
  // two big tags hanging from a rail
  ctx.fillStyle = '#3b4272'; ctx.fillRect(420, 560, 440, 10);
  const tags = P.tags || [{ v: '$2', l: 'per 1M tokens in', cue: tIn }, { v: '$6', l: 'per 1M tokens out', cue: tOut }];
  tags.forEach((g, i) => {
    const cue = typeof g.cue === 'number' ? g.cue : i ? tOut : tIn;
    const p = K.popIn(t, cue - 0.1, 0.5);
    if (p <= 0) return;
    const x = 530 + i * 220, y = 570;
    const sw = Math.sin((t - cue) * 3.2) * 0.22 * Math.exp(-(t - cue) * 0.9) + Math.sin(t * 1.5 + i) * 0.03;
    ctx.save(); ctx.translate(x, y); ctx.rotate(sw); ctx.scale(p, p);
    ctx.strokeStyle = '#d7dcef'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(90, 75); ctx.lineTo(90, 250); ctx.lineTo(-90, 250); ctx.lineTo(-90, 75); ctx.closePath();
    ctx.fillStyle = '#f4f1e8'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 62, 9, 0, Math.PI * 2); ctx.fillStyle = '#2a2f5e'; ctx.fill();
    ctx.font = H.font('display', 78); ctx.fillStyle = '#0b0d18'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(g.v, 0, 140);
    ctx.font = H.font('bold', 21); ctx.fillStyle = '#444a66';
    const words = g.l.split(' '); const l1 = words.slice(0, 2).join(' '), l2 = words.slice(2).join(' ');
    ctx.fillText(l1, 0, 196); ctx.fillText(l2, 0, 224);
    ctx.restore();
  });
  // 50% OFF sticker
  const op = clamp((t - tOff) / 0.5);
  if (op > 0) {
    const sc = 1 + 1.2 * Math.pow(1 - H.easeOutCubic(Math.min(1, op / 0.6)), 2);
    ctx.save(); ctx.translate(640, 884); ctx.rotate(-0.06); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, op / 0.3);
    H.roundRect(ctx, -200, -46, 400, 92, 18); ctx.fillStyle = RED; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.font = H.font('display', 44); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.off || '50% OFF IN BETA', 0, 3);
    ctx.restore();
  }
  // medal + pill
  const mp = K.popIn(t, tMed, 0.5);
  if (mp > 0) {
    medal(ctx, H, bx, feet - 110 + (t > tMed + 0.3 ? Math.abs(Math.sin(t * 7 + 1)) * -10 : 0), mp * 1.15, '#1', { rot: Math.sin(t * 3) * 0.08, ribbon: '#4fb3e8' });
    pill(ctx, C, 640, 978, mp, P.medalText || 'Independent #1: long office tasks', { size: 26, accent: true, maxW: 520 });
    pill(ctx, C, 640, 1034, K.popIn(t, tMed + 0.4, 0.4), P.medalSub || 'AA-Briefcase, 1,822 Elo', { size: 22, maxW: 520 });
  }
  void D;
}
