// Scene "emergency-order" (full frame, 1 beat per mode). An official emergency order in response to an attack or
// outage on a public online service: siren beacons, an order sheet that gets signed and slam-stamped, a portal monitor
// that goes dark with an OFFLINE plate, people waiting on payments, a cyber team at the rack. Generic civic building
// (columns, no dome, no flag, no seal), generic cartoon people only; the official is never shown (the document stands
// in). First used 2026-12-12 (a state unemployment-portal emergency after AI-assisted attacks). Fits: emergency
// declarations / official responses to a cyberattack or outage of benefits, tax, DMV, hospital or school systems.
// Defaults are neutral placeholders: pass the story's names, dates, numbers and verbatim quote.
// Shared params (all modes): head ("EXECUTIVE ORDER"), title (sheet lines, ["STATE OF", "EMERGENCY"]; last line red),
//   stamp ("DECLARED"), portal (system name on the monitor / rack, "PORTAL"), offline ("OFFLINE").
// modes (params.mode); cues are narration words ("word#n" = nth occurrence, 0-based) or scene seconds:
//   hook      cold open: sirens sweep over a civic building at night, the order sheet drops, signature, `stamp`
//             lands (~1.2 s), a dark portal monitor with `offline` plate and buzzing bots.
//   order     office at night with siren glow: stamped order on the desk + `date` pill (dayCue; "" = none); verbatim
//             quote card typed in (quoteCue; `quote` (default "" = no card), `qHead` attribution line, `hi` = words
//             in accent); big portal monitor glitches then goes dark, `still` plate (offCue), lock + `why` pill
//             (whyCue), `back` + "?" card (dateCue).
//             params: date, quote, qHead, hi, why, still, back; dayCue, quoteCue, offCue, whyCue, dateCue
//   checks    10 people in two rows; `count` counter with `countPrefix` / `countLabel` (countCue); payment envelopes
//             fly to 9 (payCue) with `paid` pill; the 8th is spotlit with a "?" and `late` plate (restCue, lateCue).
//             params: count (number), countPrefix ("~" etc.), countLabel, paid, late; countCue, payCue, restCue, lateCue
//   response  server hall with siren glow: the order sheet tucks away, `portal` rack gets a shield; two cyber
//             specialists walk in (guardCue) + `team` pill; panel `rows` [2] each with a `paused` chip (claimsCue,
//             weeklyCue); `promise` card (promiseCue; default "" = none; attribute it in the text).
//             params: team, rows [2], paused, promise; guardCue, claimsCue, weeklyCue, promiseCue
const RED = '#ff4d5e', BLUE = '#4da3ff';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const T = { H, K, P, D, at, acc: info.accent, info };
  ctx.save();
  const f = { hook, order, checks, response }[P.mode] || hook;
  f(ctx, t, T);
  ctx.restore();
}

// ------------------------------------------------------------------ shared drawing
function safeKit(H) {
  const K0 = H.kit, K = Object.create(K0);
  Object.defineProperty(K, 'drawLabel', { value: (c, x, y, k, o = {}) => {
    const sz = o.size || 24;
    c.save(); c.font = H.font('ui', sz); c.letterSpacing = '1px';
    const w = c.measureText(String(o.text || '')).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0);
    c.restore();
    K0.drawLabel(c, H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)), y, k, o);
  } });
  return K;
}
function pill(K, ctx, t, x, y, tt, text, o = {}) {
  const p = K.popIn(t, tt, 0.4);
  if (p > 0 && text) K.drawLabel(ctx, x, y, p, Object.assign({ text, size: 28 }, o));
}

// red/blue wash over the whole frame, alternating (emergency light coming through)
function sirenWash(ctx, H, t, a = 0.14) {
  const k = 0.5 + 0.5 * Math.sin(t * 7);
  const g = ctx.createLinearGradient(0, 0, 1080, 0);
  g.addColorStop(0, H.rgba(RED, a * k)); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, H.rgba(BLUE, a * (1 - k)));
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
}

// rotating beacon dome (anchor = base centre) with a sweeping beam
function beacon(ctx, H, K, x, y, s, t, phase, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const a = t * 5.5 + phase, c = Math.cos(a);
  // beam (a wedge that sweeps left/right)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const dir = Math.sin(a) > 0 ? 1 : -1, w = Math.abs(c);
  const g = ctx.createRadialGradient(0, -34, 10, 0, -34, 520);
  g.addColorStop(0, H.rgba(col, 0.55 * (0.4 + 0.6 * w))); g.addColorStop(1, H.rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -34);
  ctx.lineTo(dir * 520, -34 - 160 * c); ctx.lineTo(dir * 520, -34 + 120 - 160 * c); ctx.closePath(); ctx.fill();
  ctx.restore();
  K.glow(ctx, 0, -34, 90, col, 0.55 + 0.35 * w);
  // base + dome
  H.roundRect(ctx, -40, -14, 80, 14, 5); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -14, 32, 40, 0, Math.PI, 0); ctx.fillStyle = H.mixHex(col, '#ffffff', 0.15); ctx.fill();
  ctx.fillStyle = H.rgba('#ffffff', 0.25 + 0.5 * w); ctx.beginPath(); ctx.ellipse(-10 * c, -34, 9, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// small faceless red-eyed bot (same family as jobless-attack.js), centre anchored, ~90x70 at s = 1
function bot(ctx, H, K, x, y, s, t, seed) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.12 * Math.sin(t * 3 + seed));
  ctx.strokeStyle = '#59607f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -46); ctx.stroke();
  ctx.fillStyle = H.mixHex('#7a1a24', RED, 0.5 + 0.5 * Math.sin(t * 8 + seed * 2)); ctx.beginPath(); ctx.arc(0, -48, 6, 0, Math.PI * 2); ctx.fill();
  H.roundRect(ctx, -44, -32, 88, 64, 26); ctx.fillStyle = '#2c3252'; ctx.fill();
  H.roundRect(ctx, -32, -14, 64, 28, 14); ctx.fillStyle = '#090b16'; ctx.fill();
  K.glow(ctx, 0, 0, 46, RED, 0.3);
  ctx.fillStyle = RED;
  for (const ex of [-14, 14]) { ctx.beginPath(); ctx.ellipse(ex, 0, 7, 4 + 2 * Math.abs(Math.sin(t * 2 + seed)), 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// the executive-order sheet; (x, y) = centre; s = scale (1 = 380x470). sign 0..1, title lines in red
function orderSheet(ctx, H, K, x, y, s, rot, o) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; H.roundRect(ctx, -182, -222, 380, 470, 14); ctx.fill();
  H.roundRect(ctx, -190, -235, 380, 470, 14); ctx.fillStyle = '#f4f1e8'; ctx.fill();
  ctx.fillStyle = '#e4dfcf'; ctx.fillRect(-190, -235 + 96, 380, 4);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = H.font('ui', 22); ctx.fillStyle = '#5a5f78'; ctx.fillText(o.head || 'EXECUTIVE ORDER', 0, -205);
  const L = o.lines || ['STATE OF', 'EMERGENCY'];
  L.forEach((l, i) => { const ft = H.fitText(ctx, l, 'display', 50, 28, 330); ctx.font = ft.font; ctx.fillStyle = i === L.length - 1 ? '#d8283c' : '#1c2140'; ctx.fillText(l, 0, -160 + i * 56); });
  for (let i = 0; i < 6; i++) { H.roundRect(ctx, -150, -40 + i * 30, i === 5 ? 170 : 300 - 40 * H.hash(i, 3), 10, 5); ctx.fillStyle = '#cfc9b6'; ctx.fill(); }
  ctx.fillStyle = '#9b9583'; ctx.fillRect(-150, 190, 170, 3);
  if (o.sign > 0) {
    ctx.strokeStyle = '#2346a8'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const M = K.motion || K;
    const pts = M.bezier(-148, 182, -120, 120, -100, 210, -70, 160, 16).concat(M.bezier(-70, 160, -40, 120, -20, 200, 20, 168, 16));
    M.pathDraw(ctx, pts, o.sign);
  }
  ctx.restore();
}

// red stamp that slams down (scale + fade), text in a band; land 0..1
function slamStamp(ctx, H, x, y, s, land, text, rot = -0.18) {
  if (land <= 0) return;
  const l = H.clamp(land), sc = 1 + 1.6 * Math.pow(1 - H.easeOutCubic(Math.min(1, l / 0.55)), 2);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sc, s * sc); ctx.globalAlpha = H.clamp(l / 0.25);
  ctx.strokeStyle = RED; ctx.lineWidth = 10; H.roundRect(ctx, -190, -62, 380, 124, 16); ctx.stroke();
  ctx.lineWidth = 4; H.roundRect(ctx, -176, -48, 352, 96, 10); ctx.stroke();
  ctx.font = H.font('display', 64); ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ft = H.fitText(ctx, text, 'display', 64, 30, 330); ctx.font = ft.font; ctx.fillText(text, 0, 4);
  ctx.restore();
  const b = (l - 0.55) / 0.45;
  if (b > 0 && b < 1) {
    ctx.save(); ctx.strokeStyle = H.rgba(RED, 1 - b); ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = (170 + 50 * b) * s, r1 = r0 + 26 * s; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.55); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1 * 0.55); ctx.stroke(); }
    ctx.restore();
  }
}

// monitor showing the portal; (x, y) = bottom-centre of the stand; w x h screen. dark 0..1, title
function monitor(ctx, H, K, x, y, w, h, t, o) {
  const sy = y - 60 - h;
  K.shadow(ctx, x, y, w * 0.7);
  H.roundRect(ctx, x - 70, y - 16, 140, 16, 6); ctx.fillStyle = '#2a3050'; ctx.fill();
  ctx.fillStyle = '#353c62'; ctx.fillRect(x - 16, y - 62, 32, 48);
  H.roundRect(ctx, x - w / 2 - 16, sy - 16, w + 32, h + 32, 22); ctx.fillStyle = '#262c4a'; ctx.fill();
  ctx.save(); H.roundRect(ctx, x - w / 2, sy, w, h, 10); ctx.clip();
  // portal page (lit)
  ctx.fillStyle = '#e9edf7'; ctx.fillRect(x - w / 2, sy, w, h);
  ctx.fillStyle = '#3b4672'; ctx.fillRect(x - w / 2, sy, w, 50);
  ctx.font = H.font('display', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.title || 'PORTAL', x, sy + 26);
  for (let i = 0; i < 3; i++) { H.roundRect(ctx, x - w / 2 + 30, sy + 74 + i * 40, w - 60, 24, 6); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#c3c9db'; ctx.lineWidth = 2; ctx.stroke(); }
  H.roundRect(ctx, x - 80, sy + h - 54, 160, 34, 17); ctx.fillStyle = o.acc || '#c4ff3a'; ctx.fill();
  // glitch
  const gl = o.glitch || 0;
  if (gl > 0) for (let i = 0; i < 5; i++) {
    const k = Math.floor(t * 9) + i * 7, gy = sy + 50 + H.hash(k, 3) * (h - 60), gw = w * (0.3 + 0.6 * H.hash(k, 4));
    ctx.fillStyle = H.rgba(i % 2 ? '#ff9aa4' : '#8fd3ff', 0.45 * gl); ctx.fillRect(x - w / 2 + H.hash(k, 5) * (w - gw), gy, gw, 8);
  }
  const dk = o.dark || 0;
  if (dk > 0) {
    ctx.fillStyle = H.rgba('#05060c', 0.94 * dk); ctx.fillRect(x - w / 2, sy, w, h);
    ctx.globalAlpha = dk * 0.55; ctx.font = H.font('display', 30); ctx.fillStyle = '#6d7598'; ctx.fillText(o.title || 'PORTAL', x, sy + 40);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  return { sx: x - w / 2, sy, w, h };
}

// plate that swings down on two ropes and settles; (x, y) = plate centre once settled
function plate(ctx, H, x, y, w, h, text, k, t, col, fg = '#ffffff', ropes = true) {
  if (k <= 0) return;
  const e = H.easeOutBack ? H.easeOutBack(H.clamp(k)) : H.easeOutCubic(H.clamp(k));
  const yy = H.lerp(y - 260, y, e), sw = 0.08 * Math.sin(t * 5) * Math.max(0, 1 - k * 0.7);
  ctx.save(); ctx.translate(x, yy); ctx.rotate(sw);
  ctx.strokeStyle = '#9aa1bd'; ctx.lineWidth = 3;
  if (ropes) { ctx.beginPath(); ctx.moveTo(-w * 0.3, -h / 2); ctx.lineTo(-w * 0.18, -h / 2 - 70); ctx.moveTo(w * 0.3, -h / 2); ctx.lineTo(w * 0.18, -h / 2 - 70); ctx.stroke(); }
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fillStyle = col; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.font = H.font('display', 44); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ft = H.fitText(ctx, text, 'display', 44, 22, w - 36); ctx.font = ft.font; ctx.fillText(text, 0, 3);
  ctx.restore();
}

// generic civic building (columns + pediment; no dome, no flag, no seal); (x, y) = bottom centre
function civic(ctx, H, K, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 640);
  const stone = '#3a4270', stoneL = '#4a5385', stoneD = '#2a3058';
  for (let i = 0; i < 3; i++) { ctx.fillStyle = i % 2 ? stoneD : stoneL; ctx.fillRect(-300 + i * 14, -22 - i * 18, 600 - i * 28, 22); }
  ctx.fillStyle = stoneD; ctx.fillRect(-250, -300, 500, 240);
  // windows (dim, a few lit)
  for (let i = 0; i < 4; i++) for (let r = 0; r < 2; r++) {
    const lit = H.hash(i * 3 + r, Math.floor(t * 0.7)) > 0.6;
    H.roundRect(ctx, -195 + i * 110, -270 + r * 100, 60, 70, 6); ctx.fillStyle = lit ? 'rgba(255,217,138,0.65)' : '#1a1f3d'; ctx.fill();
  }
  // columns
  for (let i = 0; i < 6; i++) { const cx = -225 + i * 90; ctx.fillStyle = stone; ctx.fillRect(cx - 17, -300, 34, 240); ctx.fillStyle = stoneL; ctx.fillRect(cx - 17, -300, 10, 240); ctx.fillStyle = stoneL; ctx.fillRect(cx - 24, -312, 48, 14); ctx.fillRect(cx - 24, -68, 48, 10); }
  // entablature + pediment
  ctx.fillStyle = stoneL; ctx.fillRect(-280, -340, 560, 32);
  ctx.beginPath(); ctx.moveTo(-290, -340); ctx.lineTo(0, -450); ctx.lineTo(290, -340); ctx.closePath(); ctx.fillStyle = stone; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-230, -350); ctx.lineTo(0, -432); ctx.lineTo(230, -350); ctx.closePath(); ctx.fillStyle = stoneD; ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ modes
function hook(ctx, t, T) {
  const { H, K, P, D, acc } = T;
  const tSign = 0.45, tStamp = Math.min(1.15, D * 0.34);
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 735 }, { t: D, zoom: 1.08, x: 487, y: 720 }]);
  if (t > tStamp + 0.05) K.cameraShake(ctx, t, tStamp + 0.05, 0.35, 10);
  K.world.city(ctx, { t, time: 'night', groundY: 1010 });
  ctx.fillStyle = 'rgba(5,7,18,0.35)'; ctx.fillRect(0, 0, 1080, 1920);
  civic(ctx, H, K, 487, 1015, 1.05, t);
  beacon(ctx, H, K, 175, 1010, 1.2, t, 0, RED);
  beacon(ctx, H, K, 800, 1010, 1.2, t, Math.PI, BLUE);
  sirenWash(ctx, H, t, 0.18);
  // portal monitor (dark) with buzzing bots, bottom right
  monitor(ctx, H, K, 735, 1045, 230, 150, t, { title: P.portal || 'PORTAL', dark: 1, acc });
  for (let i = 0; i < 3; i++) { const a = t * 2.2 + i * 2.1; bot(ctx, H, K, 735 + Math.cos(a) * 150, 905 + Math.sin(a * 1.3) * 50, 0.38, t, i); }
  plate(ctx, H, 735, 925, 200, 58, P.offline || 'OFFLINE', 1, t + 3, '#3a0f18', '#ff7a86');
  // the order drops in (already in flight at frame 0)
  const drop = H.easeOutCubic(H.clamp((t + 0.25) / 0.6));
  const y = H.lerp(320, 700, drop), rot = H.lerp(-0.35, -0.05, drop), s = H.lerp(1.25, 0.95, drop);
  orderSheet(ctx, H, K, 440, y, s, rot, { head: P.head || 'EXECUTIVE ORDER', lines: P.title || ['STATE OF', 'EMERGENCY'], sign: H.clamp((t - tSign) / 0.6) });
  slamStamp(ctx, H, 470, 780, 0.85, (t - tStamp) / 0.5, P.stamp || 'DECLARED', -0.2);
}

function order(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const tDay = at(P.dayCue, D * 0.05) - 0.15, tQ = at(P.quoteCue, D * 0.22) - 0.25;
  const tOff = at(P.offCue, D * 0.68) - 0.2, tWhy = at(P.whyCue, D * 0.78) - 0.2, tDate = at(P.dateCue, D * 0.9) - 0.25;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 728 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
  K.world.office(ctx, { t, time: 'night' });
  ctx.fillStyle = 'rgba(5,7,18,0.45)'; ctx.fillRect(0, 0, 1080, 1920);
  sirenWash(ctx, H, t, 0.16);
  // desk with the stamped order (left)
  K.drawDesk(ctx, 270, 1045, 1.0);
  orderSheet(ctx, H, K, 255, 845, 0.42, -0.06, { head: P.head || 'EXECUTIVE ORDER', lines: P.title || ['STATE OF', 'EMERGENCY'], sign: 1 });
  slamStamp(ctx, H, 262, 880, 0.36, 1, P.stamp || 'DECLARED', -0.2);
  pill(K, ctx, t, 255, 742, tDay, P.date == null ? 'TODAY' : P.date, { dot: true });
  // portal monitor (right): lit + glitching, then dark at offCue
  const dk = H.smooth((t - tOff) / 0.5);
  const m = monitor(ctx, H, K, 650, 1045, 360, 230, t, { title: P.portal || 'PORTAL', dark: Math.max(dk, 0), glitch: 1 - dk, acc });
  if (dk < 1) for (let i = 0; i < 4; i++) { const a = t * 2 + i * 1.6; ctx.globalAlpha = 1 - dk; bot(ctx, H, K, 650 + Math.cos(a) * 210, 830 + Math.sin(a * 1.4) * 90, 0.42, t, i); ctx.globalAlpha = 1; }
  plate(ctx, H, 650, m.sy + m.h / 2 + 10, 280, 70, P.still || 'STILL OFFLINE', (t - tOff) / 0.7, t, '#3a0f18', '#ff7a86');
  // lock + why pill
  const lk = K.popIn(t, tWhy, 0.45);
  if (lk > 0) { K.drawLock(ctx, 800, m.sy + 20 + 125 * 0.0 + 110, 0.75 * lk, { open: 0 }); }
  pill(K, ctx, t, 650, m.sy + m.h - 8, tWhy, P.why || 'To protect people\'s data', { size: 24 });
  // back-online card
  const bk = K.popIn(t, tDate, 0.45);
  if (bk > 0) {
    ctx.save(); ctx.translate(487, 585); ctx.scale(bk, bk);
    H.roundRect(ctx, -170, -40, 340, 80, 18); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill();
    ctx.strokeStyle = acc; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = H.font('display', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.back || 'BACK ONLINE:', -30, 2);
    const q = 1 + 0.15 * Math.sin(t * 6);
    ctx.save(); ctx.translate(125, 2); ctx.scale(q, q); ctx.font = H.font('display', 48); ctx.fillStyle = acc; ctx.fillText('?', 0, 0); ctx.restore();
    ctx.restore();
  }
  // quote card (top), typed, words in accent
  const qp = P.quote ? K.popIn(t, tQ, 0.45) : 0;
  if (qp > 0) {
    const lift = H.smooth((t - tOff + 0.2) / 0.6), gone = H.smooth((t - tDate + 0.1) / 0.3);
    if (gone < 1) {
    ctx.save(); ctx.translate(487, H.lerp(590, 575, lift)); const s = (0.8 + 0.2 * qp) * H.lerp(1, 0.9, lift) * (1 - 0.2 * gone); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, qp * 1.4) * (1 - gone);
    H.roundRect(ctx, -350, -95, 700, 190, 24); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill();
    ctx.strokeStyle = H.rgba('#ffffff', 0.2); ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = acc; ctx.fillRect(-350, -95, 10, 190);
    ctx.font = H.font('ui', 24); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    { const f = H.fitText(ctx, P.qHead || 'OFFICIALS CALLED IT', 'ui', 24, 18, 640); ctx.font = f.font; ctx.fillText(f.text, -310, -60); }
    const quote = '“' + P.quote + '”';
    const n = Math.max(0, Math.floor((t - tQ - 0.15) * 30));
    const shown = quote.slice(0, Math.min(quote.length, n));
    const words = quote.split(' '); const hi = (P.hi || []).map(s2 => String(s2).toLowerCase());
    // two lines, balanced
    const half = Math.ceil(words.length / 2), lines = [words.slice(0, half).join(' '), words.slice(half).join(' ')];
    let used = 0;
    lines.forEach((ln, li) => {
      let x = -310; const y = -5 + li * 56; ctx.font = H.font('display', 40);
      const lw = ctx.measureText(ln).width; if (lw > 640) ctx.font = H.font('display', Math.max(24, Math.floor(40 * 640 / lw)));
      ln.split(' ').forEach((w) => {
        const vis = Math.max(0, Math.min(w.length, shown.length - used)); used += w.length + 1;
        if (vis <= 0) return;
        const clean = w.replace(/[“”,."]/g, '').toLowerCase();
        ctx.fillStyle = hi.includes(clean) ? acc : '#ffffff';
        ctx.fillText(w.slice(0, vis), x, y);
        x += ctx.measureText(w + ' ').width;
      });
    });
    ctx.restore();
    }
  }
}

function checks(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const tCount = at(P.countCue, D * 0.15) - 0.2, tPay = at(P.payCue, D * 0.4) - 0.2, tRest = at(P.restCue, D * 0.7) - 0.2;
  const tLate = at(P.lateCue, tRest + 0.8) - 0.15;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  ctx.fillStyle = 'rgba(5,7,18,0.5)'; ctx.fillRect(0, 0, 1080, 1920);
  // counter
  const cp = K.popIn(t, Math.max(0.1, tCount - 0.4), 0.4);
  if (cp > 0) {
    const v = Math.round((+P.count || 1000) * H.easeOutCubic(H.clamp((t - tCount + 0.3) / 1.2)));
    ctx.save(); ctx.translate(487, 553); const s = 0.6 + 0.4 * cp; ctx.scale(s, s); ctx.globalAlpha = Math.min(1, cp * 1.5);
    H.roundRect(ctx, -250, -62, 500, 124, 22); ctx.fillStyle = 'rgba(10,12,24,0.92)'; ctx.fill();
    ctx.strokeStyle = H.rgba(acc, 0.8); ctx.lineWidth = 3; ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 24); ctx.fillStyle = 'rgba(255,255,255,0.82)'; { const f = H.fitText(ctx, P.countLabel || 'PEOPLE AFFECTED', 'ui', 24, 18, 460); ctx.font = f.font; ctx.fillText(f.text, 0, -34); }
    ctx.font = H.font('display', 62); ctx.fillStyle = acc; ctx.fillText((P.countPrefix || '') + v.toLocaleString('en-US'), 0, 16);
    ctx.restore();
  }
  // 10 claimants: back row of 5, front row of 5; the 10th = front centre
  const pos = [];
  for (let i = 0; i < 5; i++) pos.push({ x: 175 + i * 156, y: 882, s: 0.78 });
  for (let i = 0; i < 5; i++) pos.push({ x: 175 + i * 156, y: 1040, s: 0.9 });
  const LATE = 7;
  const spot = H.smooth((t - tRest) / 0.5);
  pos.forEach((p, i) => {
    const late = i === LATE, j = i < LATE ? i : i - 1;
    const tArr = tPay + j * 0.12, got = !late && t > tArr + 0.55;
    const mood = late ? (t > tRest ? 'worried' : 'neutral') : (got ? 'happy' : 'neutral');
    const pose = late ? (t > tRest + 0.3 ? 'shrug' : 'stand') : (got && t < tArr + 2.2 ? 'cheer' : 'stand');
    ctx.save(); if (!late) ctx.globalAlpha = 1 - 0.55 * spot;
    K.drawPerson(ctx, p.x, p.y, p.s, { t, pose, mood, shirt: i % 5, skin: (i * 3) % 5, hair: (i * 2) % 5, hairStyle: ['short', 'long', 'bun', 'curly', 'short'][i % 5], seed: i + 3 });
    // check envelope: flying in, then held above the head
    if (!late && t > tArr) {
      const u = H.clamp((t - tArr) / 0.55), e = H.easeInOutCubic(u);
      const ex = H.lerp(487, p.x, e), ey = H.lerp(600, p.y - 135 * p.s, e) - Math.sin(u * Math.PI) * 60;
      envelope(ctx, H, ex, ey, 0.8 * (p.s / 0.62) * 0.75, acc);
    }
    ctx.restore();
  });
  // spotlight + late plate on the 10th
  if (spot > 0) {
    const p = pos[LATE];
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(p.x, p.y - 90, 10, p.x, p.y - 90, 190); g.addColorStop(0, H.rgba('#ffffff', 0.16 * spot)); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(p.x - 200, p.y - 300, 400, 340); ctx.restore();
    const qk = K.popIn(t, tRest + 0.2, 0.4);
    if (qk > 0) K.drawSpeechBubble(ctx, p.x + 45, p.y - 235 * p.s, 1, { text: '?', size: 44, tail: 'left', pop: qk });
  }
  plate(ctx, H, pos[LATE].x, 657, 330, 66, P.late || 'NOT THIS WEEK', (t - tLate) / 0.6, t, '#3a0f18', '#ff7a86', false);
  // paid pill
  const pp = K.popIn(t, tPay + 0.2, 0.4) * (1 - H.smooth((t - tLate) / 0.3));
  if (pp > 0) K.drawLabel(ctx, 487, 672, pp, { text: P.paid || 'MOST STILL GET PAID', size: 26, accent: true });
}

function envelope(ctx, H, x, y, s, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -46, -30, 92, 60, 8); ctx.fillStyle = '#f4f1e8'; ctx.fill();
  ctx.strokeStyle = '#c9c2ad'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-46, -28); ctx.lineTo(0, 6); ctx.lineTo(46, -28); ctx.stroke();
  ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(26, 14, 14, 0, Math.PI * 2); ctx.fill();
  ctx.font = H.font('display', 18); ctx.fillStyle = '#10142a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 26, 15);
  ctx.restore();
}

function response(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const tG = at(P.guardCue, D * 0.3) - 0.9, tC = at(P.claimsCue, D * 0.55) - 0.2, tW = at(P.weeklyCue, D * 0.62) - 0.2;
  const tP = at(P.promiseCue, D * 0.8) - 0.25;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
  K.world.serverHall(ctx, { t, activity: 0.4 });
  ctx.fillStyle = 'rgba(5,7,18,0.35)'; ctx.fillRect(0, 0, 1080, 1920);
  sirenWash(ctx, H, t, 0.15);
  // portal rack at centre with a shield forming
  const sh = H.smooth((t - tG - 1.2) / 1.0);
  if (sh > 0) { K.glow(ctx, 487, 880, 230, acc, 0.25 * sh); }
  K.drawServerRack(ctx, 487, 1040, 1.25, { t, activity: 0.2 + 0.6 * sh });
  ctx.save(); ctx.font = H.font('display', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  H.roundRect(ctx, 487 - 80, 1040 - 300, 160, 40, 10); ctx.fillStyle = 'rgba(10,12,24,0.9)'; ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillText(P.portal || 'PORTAL', 487, 1040 - 279); ctx.restore();
  if (sh > 0) {
    ctx.save(); ctx.globalAlpha = sh; ctx.strokeStyle = H.rgba(acc, 0.8); ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(487, 700); ctx.quadraticCurveTo(640, 720, 640, 860); ctx.quadraticCurveTo(630, 1000, 487, 1060); ctx.quadraticCurveTo(344, 1000, 334, 860); ctx.quadraticCurveTo(334, 720, 487, 700); ctx.stroke();
    ctx.fillStyle = H.rgba(acc, 0.08); ctx.fill(); ctx.restore();
  }
  // two cyber specialists walk in from both sides
  const walkDur = 1.2;
  [[-1, 230, 0], [1, 745, 1]].forEach(([side, xEnd, k]) => {
    const u = H.clamp((t - tG - k * 0.15) / walkDur); if (t < tG - 0.1) return;
    const x = H.lerp(side < 0 ? -80 : 1160, xEnd, H.easeOutCubic(u));
    const walking = u < 1;
    K.drawPerson(ctx, x, 1040, 1.0, { t, pose: walking ? 'stand' : 'phone', walk: walking ? t - tG : null, flip: side > 0, mood: 'neutral', shirt: '#56653a', pants: '#3b4428', skin: k ? 1 : 3, hair: k ? 3 : 0, hairStyle: k ? 'bun' : 'short', seed: 30 + k, look: -side * 0.6 });
  });
  const tp = K.popIn(t, tG + 0.6, 0.4) * (1 - H.smooth((t - at(P.promiseCue, D * 0.8) + 0.45) / 0.3));
  if (tp > 0) K.drawLabel(ctx, 487, 700, tp, { text: P.team || 'CYBER RESPONSE TEAM', size: 26, accent: true });
  // emergency order sheet (opening of the beat), tucked away as the cyber team's pill arrives
  const os = K.popIn(t, 0.1, 0.5) * (1 - H.smooth((t - tG - 0.2) / 0.4));
  if (os > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, os * 1.5); orderSheet(ctx, H, K, 487, 600, 0.45 * os, -0.05, { head: P.head || 'EXECUTIVE ORDER', lines: P.title || ['STATE OF', 'EMERGENCY'], sign: 1 }); slamStamp(ctx, H, 495, 625, 0.4 * os, (t - 0.5) / 0.5, P.stamp || 'DECLARED', -0.2); ctx.restore(); }
  // paused rows panel (top)
  const rows = (P.rows || ['NEW REQUESTS', 'CHECK-INS']).slice(0, 2);
  const rt = [tC, tW];
  const pv = K.popIn(t, tC, 0.4);
  if (pv > 0) {
    const shrink = H.smooth((t - tP) / 0.5);
    ctx.save(); ctx.translate(487, H.lerp(580, 560, shrink)); const s = (0.7 + 0.3 * pv) * H.lerp(1, 0.8, shrink); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, pv * 1.5);
    H.roundRect(ctx, -320, -70, 640, 140, 22); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill();
    ctx.strokeStyle = H.rgba('#ffffff', 0.18); ctx.lineWidth = 2; ctx.stroke();
    rows.forEach((r, i) => {
      const k = K.popIn(t, rt[i], 0.35); if (k <= 0) return;
      const y = -32 + i * 64; ctx.globalAlpha = Math.min(1, k * 1.5);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; { const f = H.fitText(ctx, r, 'display', 34, 22, 385); ctx.font = f.font; } ctx.fillStyle = '#ffffff'; ctx.fillText(r, -290, y);
      H.roundRect(ctx, 110, y - 22, 180, 44, 22); ctx.fillStyle = '#3a0f18'; ctx.fill();
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#ff7a86'; ctx.textAlign = 'center'; ctx.fillText(P.paused || 'STUCK', 200, y + 1);
    });
    ctx.restore();
  }
  // promise card
  const pr = P.promise ? K.popIn(t, tP, 0.45) : 0;
  if (pr > 0) {
    ctx.save(); ctx.translate(487, 668); ctx.scale(0.7 + 0.3 * pr, 0.7 + 0.3 * pr); ctx.globalAlpha = Math.min(1, pr * 1.5);
    H.roundRect(ctx, -330, -42, 660, 84, 42); ctx.fillStyle = acc; ctx.fill();
    ctx.font = H.font('ui', 22); ctx.fillStyle = H.mixHex(acc, '#000000', 0.7); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const txt = P.promise;
    const ft = H.fitText(ctx, txt, 'display', 30, 20, 600); ctx.font = ft.font; ctx.fillText(txt, 0, 2);
    ctx.restore();
  }
}
