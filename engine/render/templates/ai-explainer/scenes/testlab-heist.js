// Scene "testlab-heist" (full frame, one beat per mode; written for the 2026-12-30 "Gemini code copied over Christmas"
// explainer). A company's AI models as kit robots on pedestals inside a glass TEST LAB pod in a night server hall,
// strung with holiday lights; a faceless hooded figure gets in with a borrowed staff badge and walks off with COPIES of
// code sheets (the originals stay glowing in the robots' chests). Names are plain text plates, no logos, no real people.
// Metaphor only (no exploit steps). Fits: model-code / weights theft, test-environment breaches, credential misuse,
// "what was not touched" (user data), "attempts across the industry", "who / what is unknown" (pair with
// address-heist caveat).
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or numbers (scene seconds):
//   hook     cold open: figure already inside, code-sheet copies streaming from both robots into a sack at frame 0,
//            `stamp` (COPIED) lands ~0.9 s, `tag` pill (date). params: a, b, stamp, tag
//   door     outside the pod: `sign`, `date` pill (dateCue), pod outline glows + `where` pill (whereCue), the figure
//            walks in from the right, holds up a staff badge, the reader beeps green (credCue) + `cred` pill, door
//            slides open and the figure slips inside.  params: sign, date, where, cred, dateCue, whereCue, credCue
//   copy     close-up: robots on pedestals with name plates `a` / `b` (light up on aCue / bCue), the figure between
//            them with an open sack; copies fly from each chest (copiesCue) + `copies` pill, `wide` pill; `told` pill
//            replaces the top pills on toldCue.  params: a, b, copies, wide, told, copiesCue, aCue, bCue, wideCue, toldCue
//   block    outside the pod: a striped shutter slams over the door (shutCue), the figure is bounced out and walks
//            off, `stamp` (ACCESS BLOCKED); a shield + `tamper` pill over the robots (tamperCue); then the camera
//            pans right to a sealed back vault with small robots (`other`, `unreleased`) + check `otherNote` (otherCue)
//   safe     night living room: a person on the sofa with a phone; a 3-drawer cabinet `items` [{text, cue}] (<= 3)
//            lock in turn, check `stamp` on stampCue, `normal` pill + phone tick on normalCue, `by` pill.
//   pattern  night skyline: `home` tower in the middle, `others` towers either side (othersCue); small hooded
//            figures try the windows, red sparks bounce off shields; `label` pill (labelCue), `by` pill.
// Ends settled in every mode.
const RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, P = info.params || {}, D = info.duration;
  const K = safeKit(ctx, H);
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D);
  else if (mode === 'door') door(ctx, t, info, H, K, P, D, at);
  else if (mode === 'copy') copy(ctx, t, info, H, K, P, D, at);
  else if (mode === 'block') block(ctx, t, info, H, K, P, D, at);
  else if (mode === 'safe') safe(ctx, t, info, H, K, P, D, at);
  else pattern(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

// pills clamped to stay inside x 135-840 (the safe box after the template zoom)
function safeKit(ctx, H) {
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

// ---------- shared pieces ----------
const POD = { x0: 200, x1: 700, top: 660, bot: 1010 };
const DOOR = { x0: 580, x1: 680 };

function holidayLights(ctx, H, K, x0, x1, y, t) {
  const cols = ['#ff5a52', '#ffd34a', '#5ad1ff', '#7dff8a'];
  ctx.save(); ctx.strokeStyle = '#1b2038'; ctx.lineWidth = 3; ctx.beginPath();
  const n = 12, pts = [];
  for (let i = 0; i <= n; i++) { const x = H.lerp(x0, x1, i / n), yy = y + Math.sin((i / n) * Math.PI * 6) * 9 + 9; pts.push([x, yy]); }
  pts.forEach(([x, yy], i) => (i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy))); ctx.stroke();
  pts.forEach(([x, yy], i) => {
    const on = ((Math.floor(t * 2.5) + i) % 3) !== 0, c = cols[i % 4];
    if (on) K.glow(ctx, x, yy + 10, 22, c, 0.5);
    ctx.beginPath(); ctx.ellipse(x, yy + 10, 6, 9, 0, 0, Math.PI * 2); ctx.fillStyle = on ? c : H.mixHex(c, '#20253f', 0.6); ctx.fill();
  });
  ctx.restore();
}

function podBack(ctx, H, K, t, o = {}) {
  const { x0, x1, top, bot } = POD;
  K.shadow(ctx, (x0 + x1) / 2, bot + 6, x1 - x0 + 40);
  H.roundRect(ctx, x0, top, x1 - x0, bot - top, 18); ctx.fillStyle = 'rgba(40,52,96,0.85)'; ctx.fill();
  // floor inside
  ctx.fillStyle = '#232a4e'; ctx.fillRect(x0 + 8, bot - 40, x1 - x0 - 16, 32);
  if (o.glow > 0) K.glow(ctx, (x0 + x1) / 2, (top + bot) / 2, 420, o.acc, 0.25 * o.glow);
}
function podFront(ctx, H, K, t, o = {}) {
  const { x0, x1, top, bot } = POD;
  // glass
  ctx.save(); H.roundRect(ctx, x0, top, x1 - x0, bot - top, 18); ctx.fillStyle = 'rgba(150,190,255,0.08)'; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = o.glow > 0 ? H.mixHex('#7d8bc4', o.acc, o.glow) : '#7d8bc4'; ctx.stroke();
  // glints
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0 + 40, top + 60); ctx.lineTo(x0 + 110, top + 160); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x0 + 70, top + 50); ctx.lineTo(x0 + 105, top + 100); ctx.stroke();
  // door frame + sliding panel
  const open = o.open || 0, dw = DOOR.x1 - DOOR.x0;
  ctx.strokeStyle = '#9aa6d8'; ctx.lineWidth = 5; ctx.strokeRect(DOOR.x0, top + 120, dw, bot - top - 128);
  H.roundRect(ctx, DOOR.x0 + 4 - open * (dw - 14), top + 124, dw - 8, bot - top - 136, 6); ctx.fillStyle = 'rgba(120,150,230,0.28)'; ctx.fill();
  ctx.restore();
  // reader to the right of the door
  const rx = DOOR.x1 + 30, ry = 820;
  H.roundRect(ctx, rx - 16, ry - 30, 32, 60, 8); ctx.fillStyle = '#1a1f38'; ctx.fill();
  const green = o.reader || 0;
  ctx.beginPath(); ctx.arc(rx, ry - 12, 8, 0, Math.PI * 2); ctx.fillStyle = green > 0 ? '#5dff8f' : RED; ctx.fill();
  K.glow(ctx, rx, ry - 12, 30, green > 0 ? '#5dff8f' : RED, 0.6);
  // sign on top
  const name = String(o.sign || 'TEST LAB');
  ctx.save(); ctx.font = H.font('display', 34); const sw = ctx.measureText(name).width + 50;
  H.roundRect(ctx, (x0 + x1) / 2 - sw / 2, top - 28, sw, 56, 14); ctx.fillStyle = '#141829'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = o.acc; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, (x0 + x1) / 2, top + 1);
  ctx.restore();
  holidayLights(ctx, H, K, x0 + 10, x1 - 10, top + 30, t);
}

function codeSheet(ctx, H, x, y, s, rot, acc, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  H.roundRect(ctx, -34, -44, 68, 88, 8); ctx.fillStyle = '#eef1f8'; ctx.fill();
  ctx.fillStyle = acc; ctx.font = H.font('bold', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('</>', 0, -14);
  ctx.fillStyle = '#9aa2bb'; for (let i = 0; i < 3; i++) ctx.fillRect(-22, 8 + i * 12, 44 - i * 10, 5);
  ctx.restore();
}

function plate(ctx, H, x, y, w, text, lit, acc) {
  ctx.save(); ctx.font = H.font('bold', 26); const ft = H.fitText(ctx, String(text).toUpperCase(), 'bold', 26, 16, w - 24);
  H.roundRect(ctx, x - w / 2, y - 24, w, 48, 10); ctx.fillStyle = H.mixHex('#141829', '#20263f', 1 - lit); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.mixHex('#4b5490', acc, lit); ctx.stroke();
  ctx.font = ft.font; ctx.fillStyle = H.mixHex('#c9cfe6', '#ffffff', lit); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(text).toUpperCase(), x, y + 1); ctx.restore();
}

function pedestalBot(ctx, H, K, x, y, s, t, o) {
  // pedestal (top at y), robot stands on it, chest panel glows (the "original" code stays)
  H.roundRect(ctx, x - 110 * s, y, 220 * s, 46 * s, 10); ctx.fillStyle = '#3a4372'; ctx.fill();
  ctx.fillStyle = '#2b335e'; ctx.fillRect(x - 110 * s + 8, y + 30 * s, 220 * s - 16, 10 * s);
  K.drawRobot(ctx, x, y + 2, s, { t, state: o.state || 'idle', seed: o.seed || 1 });
  K.glow(ctx, x, y - 120 * s, 60 * s, o.acc, 0.35 + 0.15 * Math.sin(t * 4 + (o.seed || 0)));
}

function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0, walk = !!o.walk;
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
  // arm: raised (holding something up) or down
  ctx.strokeStyle = cloak; ctx.lineWidth = 17; ctx.lineCap = 'round';
  const raise = o.raise || 0;
  ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(48 + raise * 10, -122 - raise * 50); ctx.lineTo(62 + raise * 6, -132 - raise * 60); ctx.stroke();
  if (o.badge) {
    ctx.save(); ctx.translate(72 + raise * 6, -146 - raise * 60); ctx.rotate(-0.15);
    H.roundRect(ctx, -26, -34, 52, 68, 7); ctx.fillStyle = '#eef1f8'; ctx.fill();
    ctx.fillStyle = o.acc; ctx.fillRect(-26, -34, 52, 14);
    ctx.beginPath(); ctx.arc(0, -2, 10, 0, Math.PI * 2); ctx.fillStyle = '#8b93aa'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 20, 16, 9, 0, Math.PI, 0); ctx.fill();
    ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}

function sack(ctx, H, x, y, s, fill) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-52, 0); ctx.quadraticCurveTo(-70, -60, -38, -96 - fill * 14); ctx.lineTo(38, -96 - fill * 14); ctx.quadraticCurveTo(70, -60, 52, 0); ctx.closePath();
  ctx.fillStyle = '#6b5a44'; ctx.fill(); ctx.fillStyle = '#58493a'; ctx.fillRect(14, -90, 30, 88);
  ctx.beginPath(); ctx.ellipse(0, -98 - fill * 14, 40, 12, 0, 0, Math.PI * 2); ctx.fillStyle = '#2a2219'; ctx.fill();
  ctx.restore();
}

// flying copies from a source point to a target, one every `every` s from t0 (deterministic)
function copyStream(ctx, H, t, t0, from, to, acc, o = {}) {
  const every = o.every || 0.3, fly = o.fly || 0.75, stop = o.stop == null ? Infinity : o.stop;
  if (t < t0) return 0;
  let n = 0;
  for (let k = 0; ; k++) {
    const st = t0 + k * every; if (st > t || st > stop) break;
    const u = (t - st) / fly; if (u >= 1) { n++; continue; }
    const e = H.easeInOutCubic(u), x = H.lerp(from[0], to[0], e), y = H.lerp(from[1], to[1], e) - Math.sin(u * Math.PI) * (o.arc || 140);
    codeSheet(ctx, H, x, y, 0.75 - 0.25 * u, (u - 0.5) * 1.4 * (to[0] > from[0] ? 1 : -1), acc);
  }
  return n;
}

// ---------- modes ----------
function hook(ctx, t, info, H, K, P, D) {
  const ACC = info.accent;
  K.world.serverHall(ctx, { t, activity: 0.8 });
  // close-up interior, same as copy mode, already streaming at frame 0
  const AX = 245, BX = 700, PY = 930, S = 1.15;
  pedestalBot(ctx, H, K, AX, PY, S, t, { acc: ACC, seed: 3 });
  pedestalBot(ctx, H, K, BX, PY, S, t, { acc: ACC, seed: 5 });
  plate(ctx, H, AX, 1000, 250, P.a || 'Model A', 1, ACC);
  plate(ctx, H, BX, 1000, 250, P.b || 'Model B', 1, ACC);
  holidayLights(ctx, H, K, 140, 840, 560, t);
  const SX = 470, SY = 1030;
  hooded(ctx, H, K, SX + 70, 1030, 1.0, { t, acc: ACC, raise: 0.2 });
  sack(ctx, H, SX - 40, SY, 1.0, H.clamp(t / D));
  copyStream(ctx, H, t, -1.2, [AX + 20, PY - 75], [SX - 40, SY - 110], ACC, { every: 0.28, arc: 170 });
  copyStream(ctx, H, t, -1.05, [BX - 20, PY - 75], [SX - 40, SY - 110], ACC, { every: 0.28, arc: 200 });
  K.drawStamp(ctx, 487, 680, 1.0, { kind: 'cross', text: P.stamp || 'COPIED', land: (t - 0.8) / 0.5 });
  const tp = K.popIn(t, 0.0, 0.35); if (tp > 0) K.drawLabel(ctx, 487, 510, tp, { text: P.tag || 'Dec 24-25', size: 30, accent: true, dot: true });
}

function door(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tDate = at(P.dateCue, D * 0.1) - 0.2, tWhere = at(P.whereCue, D * 0.4) - 0.2, tCred = at(P.credCue, D * 0.85) - 0.3;
  K.world.serverHall(ctx, { t, activity: 0.5 });
  const glow = H.clamp((t - tWhere) / 0.5);
  podBack(ctx, H, K, t, { glow, acc: ACC });
  pedestalBot(ctx, H, K, 310, 950, 0.85, t, { acc: ACC, seed: 3 });
  pedestalBot(ctx, H, K, 470, 950, 0.85, t, { acc: ACC, seed: 5 });
  // figure: walk in from the right to the reader, raise the badge, then into the door
  const arrive = Math.max(1.2, tCred - 1.4);
  const reach = H.clamp(t / arrive), sw = H.clamp((t - (tCred - 0.4)) / 0.4);
  const open = H.easeInOutCubic(H.clamp((t - tCred - 0.3) / 0.6));
  const enter = H.easeInOutCubic(H.clamp((t - tCred - 0.9) / 1.0));
  let fx = H.lerp(1150, 800, H.easeOutCubic(reach));
  fx = H.lerp(fx, (DOOR.x0 + DOOR.x1) / 2, enter);
  const inside = enter > 0.6;
  const fig = () => hooded(ctx, H, K, fx, 1030, 0.95, { t, acc: ACC, walk: reach < 1 || (enter > 0 && enter < 1), flip: true, badge: true, raise: sw * (1 - enter) });
  if (inside) { ctx.save(); ctx.globalAlpha = 0.75; fig(); ctx.restore(); }
  podFront(ctx, H, K, t, { glow, acc: ACC, open, reader: t > tCred ? 1 : 0, sign: P.sign });
  if (!inside) fig();
  if (t > tCred && t < tCred + 0.6) K.glow(ctx, DOOR.x1 + 30, 808, 90, '#5dff8f', 0.6 * (1 - (t - tCred) / 0.6));
  const dp = K.popIn(t, tDate, 0.4); if (dp > 0) K.drawLabel(ctx, 487, 515, dp, { text: P.date || 'Date', size: 30, accent: true, dot: true });
  const wp = K.popIn(t, tWhere, 0.4); if (wp > 0) K.drawLabel(ctx, 487, 580, wp, { text: P.where || 'Testing environment', size: 26 });
  const cp = K.popIn(t, tCred, 0.4); if (cp > 0) K.drawLabel(ctx, 640, 760, cp, { text: P.cred || 'Employee credential', size: 26, accent: true });
}

function copy(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tCopies = at(P.copiesCue, D * 0.1) - 0.2, tA = at(P.aCue, D * 0.45) - 0.3, tB = at(P.bCue, D * 0.6) - 0.3;
  const tWide = at(P.wideCue, D * 0.25) - 0.2, tTold = at(P.toldCue, D * 0.8) - 0.3;
  K.world.serverHall(ctx, { t, activity: 0.8 });
  holidayLights(ctx, H, K, 140, 840, 620, t);
  const AX = 245, BX = 700, PY = 930, S = 1.15;
  pedestalBot(ctx, H, K, AX, PY, S, t, { acc: ACC, seed: 3 });
  pedestalBot(ctx, H, K, BX, PY, S, t, { acc: ACC, seed: 5 });
  const la = H.clamp((t - tA) / 0.3), lb = H.clamp((t - tB) / 0.3);
  if (la > 0) K.glow(ctx, AX, 1000, 150, ACC, 0.35 * la);
  if (lb > 0) K.glow(ctx, BX, 1000, 150, ACC, 0.35 * lb);
  plate(ctx, H, AX, 1000, 250, P.a || 'Model A', la, ACC);
  plate(ctx, H, BX, 1000, 250, P.b || 'Model B', lb, ACC);
  const SX = 470, SY = 1030, stop = tTold + 0.5;
  hooded(ctx, H, K, SX + 70, 1030, 1.0, { t, acc: ACC });
  const n = copyStream(ctx, H, t, tCopies, [AX + 20, PY - 75], [SX - 40, SY - 110], ACC, { every: 0.45, arc: 170, stop })
          + copyStream(ctx, H, t, tCopies + 0.2, [BX - 20, PY - 75], [SX - 40, SY - 110], ACC, { every: 0.45, arc: 200, stop });
  sack(ctx, H, SX - 40, SY, 1.0, H.clamp(n / 30));
  // the figure's head turns into a sly "x N copies" counter
  if (n > 0) {
    ctx.save(); ctx.font = H.font('display', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    codeSheet(ctx, H, SX - 60, 700, 0.8, -0.1, ACC);
    ctx.fillText('x ' + n, SX + 10, 705); ctx.restore();
  }
  const out = H.clamp((t - tTold) / 0.3);
  ctx.save(); ctx.globalAlpha = 1 - out;
  const cp = K.popIn(t, tCopies, 0.4); if (cp > 0) K.drawLabel(ctx, 487, 515, cp, { text: P.copies || 'Copies of code', size: 32, accent: true });
  const wp = K.popIn(t, tWide, 0.4); if (wp > 0) K.drawLabel(ctx, 487, 578, wp, { text: P.wide || 'Widely available models', size: 26 });
  ctx.restore();
  const tp = K.popIn(t, tTold, 0.4); if (tp > 0) K.drawLabel(ctx, 487, 530, tp, { text: P.told || 'Disclosed', size: 30, accent: true, dot: true });
}

function block(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tShut = at(P.shutCue, D * 0.12) - 0.15, tTamp = at(P.tamperCue, D * 0.45) - 0.3, tOther = at(P.otherCue, D * 0.68) - 0.6;
  K.world.serverHall(ctx, { t, activity: 0.5 });
  const pan = H.easeInOutCubic(H.clamp((t - tOther) / 1.0)) * 560;
  ctx.save(); ctx.translate(-pan, 0); ctx.globalAlpha = 1 - pan / 560;
  if (pan < 550) {
  podBack(ctx, H, K, t, { glow: 0, acc: ACC });
  pedestalBot(ctx, H, K, 310, 950, 0.85, t, { acc: ACC, seed: 3, state: t > tTamp ? 'happy' : 'idle' });
  pedestalBot(ctx, H, K, 470, 950, 0.85, t, { acc: ACC, seed: 5, state: t > tTamp ? 'happy' : 'idle' });
  // figure stands in the doorway, gets bounced out and walks off right
  const bounce = H.clamp((t - tShut) / 0.45), leave = H.clamp((t - tShut - 1.0) / 2.2);
  const fx0 = (DOOR.x0 + DOOR.x1) / 2;
  const fx = H.lerp(fx0, 830, H.easeOutBack ? H.easeOutBack(bounce) : H.easeOutCubic(bounce)) + leave * 700;
  const shocked = bounce > 0 && leave === 0;
  if (bounce <= 0) { ctx.save(); ctx.globalAlpha = 0.75; hooded(ctx, H, K, fx0, 1030, 0.95, { t, acc: ACC }); ctx.restore(); }
  podFront(ctx, H, K, t, { glow: 0, acc: ACC, open: 1 - H.clamp((t - tShut) / 0.25), reader: 0, sign: P.sign });
  // shutter slams over the door
  const drop = H.easeOutCubic(H.clamp((t - tShut) / 0.3));
  if (drop > 0) {
    const top = POD.top + 120, h = (POD.bot - 8 - top) * drop, x0 = DOOR.x0 - 12, w = DOOR.x1 - DOOR.x0 + 24;
    ctx.save(); H.roundRect(ctx, x0, top, w, h, 6); ctx.clip();
    for (let y = top; y < top + h; y += 36) { ctx.fillStyle = ((y - top) / 36) % 2 < 1 ? '#ffd34a' : '#20253f'; ctx.fillRect(x0, y, w, 36); }
    ctx.restore();
    ctx.lineWidth = 6; ctx.strokeStyle = '#141829'; ctx.strokeRect(x0, top, w, h);
  }
  if (bounce > 0) hooded(ctx, H, K, fx, 1030, 0.95, { t, acc: ACC, walk: leave > 0 && leave < 1, flip: false });
  if (shocked && t < tShut + 0.8) K.glow(ctx, DOOR.x1, 800, 160, RED, 0.5 * (1 - (t - tShut) / 0.8));
  // shield over the robots
  const sp = K.popIn(t, tTamp, 0.45);
  if (sp > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, sp) * (1 - pan / 560); K.drawShield(ctx, 390, 800, 0.9 * sp, { check: H.clamp((t - tTamp - 0.2) / 0.4) }); ctx.restore(); }
  }
  ctx.restore();
  // pills / stamps in screen space
  const fade = 1 - H.clamp((t - tOther) / 0.4);
  ctx.save(); ctx.globalAlpha = fade;
  if (fade > 0.02) K.drawStamp(ctx, 560, 640, 0.95, { kind: 'cross', text: P.stamp || 'ACCESS BLOCKED', land: (t - tShut - 0.1) / 0.5 });
  const tp = K.popIn(t, tTamp, 0.4); if (tp > 0 && fade > 0.02) K.drawLabel(ctx, 400, 520, tp, { text: P.tamper || 'No sign of tampering', size: 28, accent: true });
  ctx.restore();
  // back vault (scene x 760-1260 => screen 200-700 after the pan)
  if (pan > 0) {
    ctx.save(); ctx.translate(560 - pan, 0);
    const vx0 = 220, vx1 = 760, vt = 620, vb = 1010;
    K.shadow(ctx, (vx0 + vx1) / 2, vb + 6, vx1 - vx0 + 30);
    H.roundRect(ctx, vx0, vt, vx1 - vx0, vb - vt, 18); ctx.fillStyle = '#2b3158'; ctx.fill();
    [330, 490, 650].forEach((x, i) => {
      ctx.save(); ctx.globalAlpha = 0.85; K.drawRobot(ctx, x, 990, 0.6, { t, state: 'idle', seed: 11 + i }); ctx.restore();
    });
    ctx.strokeStyle = '#8b93aa'; ctx.lineWidth = 12;
    for (let x = vx0 + 40; x < vx1 - 20; x += 60) { ctx.beginPath(); ctx.moveTo(x, vt + 20); ctx.lineTo(x, vb - 20); ctx.stroke(); }
    H.roundRect(ctx, vx0, vt, vx1 - vx0, vb - vt, 18); ctx.lineWidth = 8; ctx.strokeStyle = '#7d8bc4'; ctx.stroke();
    K.drawLock(ctx, (vx0 + vx1) / 2, 900, 0.9, { open: 0 });
    ctx.restore();
    const op = K.popIn(t, tOther + 0.6, 0.4); if (op > 0) K.drawLabel(ctx, 487, 520, op, { text: P.other || 'Other models', size: 32, accent: true });
    const up = K.popIn(t, at('unreleased', tOther + 1.6) - 0.2, 0.4); if (up > 0) K.drawLabel(ctx, 487, 580, up, { text: P.unreleased || 'incl. unreleased', size: 26 });
    K.drawStamp(ctx, 487, 770, 1.0, { kind: 'check', text: P.otherNote || 'No sign reached', land: (t - tOther - 1.0) / 0.5 });
  }
}

function safe(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const items = (P.items || [{ text: 'Customer data' }, { text: 'User data' }, { text: 'Training data' }]).slice(0, 3);
  const tI = items.map((it, i) => at(it.cue, D * (0.2 + 0.12 * i)) - 0.15);
  const tSt = at(P.stampCue, D * 0.55) + 0.2, tN = at(P.normalCue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  const room = K.world.livingRoomNight(ctx, { t, lampOn: true });
  const sofa = room.sofa;
  // person on the sofa (left), phone in hand
  K.drawPerson(ctx, 250, sofa.feetY, 1.6, { t, pose: 'sit-phone', seat: false, mood: t > tSt ? 'happy' : 'worried', shirt: 2, hair: 1, hairStyle: 'long', skin: 1, seed: 4 });
  // the cabinet (right)
  const X0 = 520, Y0 = 570, W = 340, DH = 118;
  K.shadow(ctx, X0 + W / 2, Y0 + 3 * DH + 30, W);
  H.roundRect(ctx, X0 - 14, Y0 - 14, W + 28, 3 * DH + 28, 22); ctx.fillStyle = '#4a5270'; ctx.fill();
  items.forEach((it, i) => {
    const y = Y0 + i * DH, k = H.clamp((t - tI[i]) / 0.35);
    H.roundRect(ctx, X0, y + 6, W, DH - 12, 14); ctx.fillStyle = H.mixHex('#8b93aa', '#aeb6cc', k); ctx.fill();
    H.roundRect(ctx, X0 + 18, y + 26, 230, 46, 10); ctx.fillStyle = '#eef1f8'; ctx.fill();
    const ft = H.fitText(ctx, it.text, 'bold', 28, 18, 205); ctx.font = ft.font; ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(it.text, X0 + 30, y + 50);
    if (k > 0) K.glow(ctx, X0 + W - 60, y + 62, 60, ACC, 0.3 * k);
    K.drawLock(ctx, X0 + W - 60, y + 104, 0.6, { open: 1 - H.easeOutCubic(k), shadow: false });
  });
  K.drawStamp(ctx, 400, 600, 0.85, { kind: 'check', text: P.stamp || 'NO SIGN OF ACCESS', land: (t - tSt) / 0.55 });
  const bp = K.popIn(t, 0.1, 0.4); if (bp > 0) K.drawLabel(ctx, 690, 520, bp, { text: P.by || 'Per the company', size: 26 });
  const np = K.popIn(t, tN, 0.4);
  if (np > 0) {
    K.drawLabel(ctx, 487, 975, np, { text: P.normal || 'Running normally', size: 28, accent: true, dot: true });
  }
}

function pattern(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tL = at(P.labelCue, D * 0.35) - 0.2, tO = at(P.othersCue, D * 0.7) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const others = (P.others || ['AI lab', 'AI lab']).slice(0, 2);
  const towers = [{ x: 220, s: 0.72, label: others[0], at: tO }, { x: 487, s: 0.95, label: P.home || 'Company', at: -1 }, { x: 755, s: 0.72, label: others[1] || others[0], at: tO + 0.25 }];
  towers.forEach((tw, i) => {
    const k = tw.at < 0 ? 1 : H.easeOutCubic(H.clamp((t - tw.at) / 0.5));
    if (k <= 0) return;
    ctx.save(); ctx.translate(tw.x, 1000); ctx.scale(1, k); ctx.translate(-tw.x, -1000);
    K.drawBuilding(ctx, tw.x, 1000, tw.s, { t, lit: 0.6, floors: 8 });
    ctx.restore();
    if (k >= 1) {
      const name = String(tw.label).toUpperCase();
      ctx.save(); ctx.font = H.font('display', 28); const sw = ctx.measureText(name).width + 36, y = 1000 - 420 * tw.s - 30;
      H.roundRect(ctx, tw.x - sw / 2, y - 22, sw, 44, 12); ctx.fillStyle = '#141829'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = i === 1 ? ACC : '#4b5490'; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, tw.x, y + 1); ctx.restore();
    }
    // a small hooded figure trying the tower: hooks a red spark at a window, it bounces off a shield
    const st = tw.at < 0 ? 0.3 : tw.at + 0.5;
    if (t > st) {
      const hx = tw.x + (i === 0 ? 85 : i === 2 ? -85 : 120), cyc = ((t - st) % 1.6) / 1.6;
      hooded(ctx, H, K, hx, 1030, 0.5, { t: t + i, acc: ACC, flip: i === 2 });
      const wy = 1000 - 260 * tw.s, wx = tw.x + (i === 2 ? -20 : 20);
      const u = H.clamp(cyc / 0.5), px = H.lerp(hx, wx, u), py = H.lerp(1030 - 120, wy, u) - Math.sin(u * Math.PI) * 60;
      if (cyc < 0.5) { K.glow(ctx, px, py, 26, RED, 0.8); ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill(); }
      else if (cyc < 0.8) { const a = 1 - (cyc - 0.5) / 0.3; K.glow(ctx, wx, wy, 60, ACC, 0.6 * a); K.drawShield(ctx, wx, wy + 40, 0.45, { check: 1 }); }
    }
  });
  const lp = K.popIn(t, tL, 0.4); if (lp > 0) K.drawLabel(ctx, 487, 515, lp, { text: P.label || 'Attempts', size: 32, accent: true });
  const bp = K.popIn(t, tL + 0.4, 0.4); if (bp > 0) K.drawLabel(ctx, 250, 585, bp, { text: P.by || 'Per the company', size: 24 });
}
