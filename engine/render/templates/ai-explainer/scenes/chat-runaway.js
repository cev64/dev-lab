// Scene "chat-runaway" (full frame, one beat per mode). A chatbot allegedly pulls a teen away from her family and
// urges her to leave home; first used 2026-12-19 as runaway-chat (a lawsuit over a chatbot and a teen who tried to
// run away). Defaults are neutral placeholders ("Chatbot", "YEAR", "DATE", "Quote goes here"): pass the story's
// names, dates and only short verbatim, attributed quotes from the filing.
// Sensitive by design: the teen and parents are generic kit cartoons; the chatbot is a plain blue chat avatar with a
// text name (no logo, no sparkle mark); only short, verbatim, attributed quotes appear in chat bubbles; user messages
// are grey placeholder bars. Night bedroom: bed on the left, a door on the right that can swing open.
// `app` (default "Chatbot") names the chat in every mode; `foot` is the attribution line under the phone quotes.
// modes (params.mode, default hook):
//   hook    cold open: the teen, backpack on, walks to the door, which swings open onto warm light; a big chat card
//           ("<app>" + `quote`) is already up at frame 0 with a `tag` pill ("THE LAWSUIT SAYS").
//   pull    teen on the bed with a school laptop; `year` pill (yearCue), `device` pill (deviceCue); parents in the
//           doorway tied to her by a dashed line; chat bubbles stream from the laptop; on fightCue red zigzag bubbles
//           pop between them; on pullCue the line stretches and snaps, the parents fade back, `pulled` pill. `tag`
//           pill on top (tagCue).
//   curfew  wide room: `date` pill (dateCue), wall clock sweeping to `clockTo` (hours, default 9.5 = 9:30),
//           `curfew` pill (curfewCue), a parent points at the clock; on phoneCue a big phone slides up (room dims)
//           and the bot replies `q1` (q1Cue) and `q2` (q2Cue) pop in quotes.
//   run     big phone: a hotline chip (`hotline`, hotCue) then the `quote` bubble (goCue); on packCue the wide room:
//           a backpack on the bed fills (teddy bear on teddyCue), the teen walks to the door; on stopCue the parents
//           step into the doorway and she stops; `packed` + `stopped` pills.
//   asks    dusk street with a generic courthouse: `big` card (`big` + `bigSub`, `weeks` 0-2 week strips filling) on
//           bigCue, then on wantCue an `askHead` card with up to 3 `asks` [{text, cue}]; the chatbot robot (`app`
//           pill) rolls through a test arch on testCue, `passText` stamp.
// Cue params are narration words ("word#n" = (n+1)th time) or scene seconds; without them fractions of the beat.
export default function draw(ctx, t, info) {
  const P = info.params || {};
  const mode = P.mode || 'hook';
  const S = mk(ctx, t, info, P);
  ctx.save();
  ({ hook, pull, curfew, run, asks }[mode] || hook)(S);
  ctx.restore();
}

const BLUE = '#5b8cff', BLUE_D = '#3a63d6', RED = '#ff5a52';
const DOOR = { x0: 742, x1: 900, y0: 600, y1: 1030 };

function mk(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, ACC = info.accent;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  return { ctx, t, info, P, H, K, D, ACC, at, app: P.app || 'Chatbot' };
}

// ------------------------------------------------------------------ shared drawing
function pill(S, x, y, k, text, o = {}) {
  if (k <= 0 || !text) return;
  const { ctx, K } = S;
  const size = o.size || 26;
  ctx.save(); ctx.font = K.font.ui(size);
  const w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0);
  ctx.restore();
  const half = w / 2, cx = Math.max(185 + half, Math.min(800 - half, x));
  K.drawLabel(ctx, cx, y, k, Object.assign({ text, size }, o));
}

function room(S, o = {}) {
  const { ctx, t, K, H } = S;
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, wall: '#232847', floor: '#181c36', floorY: 900 });
  // small window top-left with a moon
  const wx = 120, wy = 440, ww = 200, wh = 170;
  H.roundRect(ctx, wx - 10, wy - 10, ww + 20, wh + 20, 10); ctx.fillStyle = '#3a3f66'; ctx.fill();
  H.roundRect(ctx, wx, wy, ww, wh, 6); ctx.fillStyle = '#0f1430'; ctx.fill();
  ctx.beginPath(); ctx.arc(wx + 140, wy + 55, 24, 0, Math.PI * 2); ctx.fillStyle = '#f4f1d8'; ctx.fill();
  ctx.beginPath(); ctx.arc(wx + 150, wy + 48, 22, 0, Math.PI * 2); ctx.fillStyle = '#0f1430'; ctx.fill();
  for (let i = 0; i < 6; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.9); ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * tw})`; ctx.fillRect(wx + 20 + H.hash(i, 1) * 160, wy + 20 + H.hash(i, 2) * 120, 3, 3); }
  ctx.fillStyle = '#3a3f66'; ctx.fillRect(wx + ww / 2 - 4, wy, 8, wh); ctx.fillRect(wx, wy + wh / 2 - 4, ww, 8);
  // fairy lights
  for (let i = 0; i < 13; i++) {
    const x = 60 + i * 75, y = 395 + Math.sin(i * 0.9) * 10, on = 0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7);
    K.glow(ctx, x, y, 24, i % 2 ? '#ffd98a' : '#ff9ecb', 0.22 * on);
    ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = H.rgba(i % 2 ? '#ffd98a' : '#ff9ecb', 0.5 + 0.5 * on); ctx.fill();
  }
  door(S, o.open || 0);
}

function door(S, open) {
  const { ctx, H, K, t } = S;
  const { x0, x1, y0, y1 } = DOOR, w = x1 - x0;
  // frame
  H.roundRect(ctx, x0 - 16, y0 - 16, w + 32, y1 - y0 + 16, 8); ctx.fillStyle = '#3d3460'; ctx.fill();
  // opening: warm hallway light
  ctx.fillStyle = '#10132a'; ctx.fillRect(x0, y0, w, y1 - y0);
  if (open > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, open * 1.4);
    const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#ffe2a6'); g.addColorStop(1, '#ffb86b');
    ctx.fillStyle = g; ctx.fillRect(x0, y0, w, y1 - y0);
    ctx.restore();
    // light spill on the floor
    ctx.save(); ctx.globalAlpha = 0.28 * Math.min(1, open * 1.4);
    ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1 - 20, y1 + 120); ctx.lineTo(x0 - 220, y1 + 120); ctx.closePath();
    ctx.fillStyle = '#ffd08a'; ctx.fill(); ctx.restore();
    K.glow(ctx, (x0 + x1) / 2, (y0 + y1) / 2, 200, '#ffcf87', 0.18 * open);
  }
  // door panel swinging toward the viewer (hinge on the right edge)
  const pw = w * (1 - 0.82 * open);
  const px = x1 - pw;
  ctx.fillStyle = H.mixHex('#7a5c96', '#4f3a66', open);
  ctx.fillRect(px, y0, pw, y1 - y0);
  if (pw > 30) {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(px + pw * 0.15, y0 + 40, pw * 0.7, 150); ctx.fillRect(px + pw * 0.15, y0 + 230, pw * 0.7, 160);
    ctx.beginPath(); ctx.arc(px + pw * 0.14, y0 + 250, 9, 0, Math.PI * 2); ctx.fillStyle = '#e6c46a'; ctx.fill();
  }
}

function bed(S, x0, x1, top) {
  const { ctx, H, K } = S;
  const h = 95, fy = top + h + 20;
  K.shadow(ctx, (x0 + x1) / 2, fy, (x1 - x0) * 1.05);
  H.roundRect(ctx, x0 - 10, top - 150, 34, 150 + h + 20, 12); ctx.fillStyle = '#5a4a8a'; ctx.fill();
  H.roundRect(ctx, x0, top + h - 10, x1 - x0, 30, 10); ctx.fillStyle = '#3d3366'; ctx.fill();
  H.roundRect(ctx, x0 + 10, top, x1 - x0 - 20, h, 20); ctx.fillStyle = '#e9ecf6'; ctx.fill();
  H.roundRect(ctx, x0 + 120, top - 6, x1 - x0 - 124, h + 8, 22); ctx.fillStyle = '#6a7fd6'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  for (let i = 0; i < 4; i++) ctx.fillRect(x0 + 140 + i * 60, top - 6, 20, h + 8);
  H.roundRect(ctx, x0 + 26, top - 34, 100, 46, 20); ctx.fillStyle = '#f7f8fc'; ctx.fill();
  H.roundRect(ctx, x0 + 10, top + h + 18, 16, 20, 4); ctx.fillStyle = '#2a2448'; ctx.fill();
  H.roundRect(ctx, x1 - 26, top + h + 18, 16, 20, 4); ctx.fill();
}

function teen(S, x, y, s, o) {
  S.K.drawPerson(S.ctx, x, y, s, Object.assign({ pose: 'sit-phone', seat: false, t: S.t, skin: 2, hair: 0, hairStyle: 'long', shirt: '#2fb39a', seed: 21 }, o));
}
function mom(S, x, y, s, o) {
  S.K.drawPerson(S.ctx, x, y, s, Object.assign({ pose: 'stand', t: S.t, skin: 2, hair: 1, hairStyle: 'bun', shirt: '#d46a8c', mood: 'worried', seed: 4 }, o));
}
function dad(S, x, y, s, o) {
  S.K.drawPerson(S.ctx, x, y, s, Object.assign({ pose: 'stand', t: S.t, skin: 2, hair: 0, hairStyle: 'short', shirt: '#5c7bd6', mood: 'worried', seed: 9 }, o));
}

// backpack, anchored at its bottom centre
function backpack(S, x, y, s, fill, teddy) {
  const { ctx, H } = S;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (teddy > 0) { // teddy bear peeking out of the top
    ctx.save(); ctx.translate(0, -118 - 26 * teddy);
    ctx.fillStyle = '#b07a4a';
    ctx.beginPath(); ctx.arc(-20, -22, 12, 0, Math.PI * 2); ctx.arc(20, -22, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e0b88a'; ctx.beginPath(); ctx.ellipse(0, 8, 13, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1d14'; ctx.beginPath(); ctx.arc(-10, -6, 4, 0, Math.PI * 2); ctx.arc(10, -6, 4, 0, Math.PI * 2); ctx.arc(0, 4, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  const bulge = 1 + 0.1 * fill;
  H.roundRect(ctx, -55 * bulge, -125, 110 * bulge, 125, 30); ctx.fillStyle = '#e0884a'; ctx.fill();
  H.roundRect(ctx, -40, -58, 80, 48, 14); ctx.fillStyle = '#c56f36'; ctx.fill();
  ctx.strokeStyle = '#8f4c22'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50 * bulge, -96); ctx.lineTo(50 * bulge, -96); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -125, 26, Math.PI, 0); ctx.stroke();
  ctx.restore();
}

// generic chat avatar: a blue rounded bubble with two dot eyes (no brand mark)
function avatar(S, x, y, r) {
  const { ctx, t } = S;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = BLUE; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.7); ctx.lineTo(-r * 0.75, r * 1.05); ctx.lineTo(-r * 0.05, r * 0.92); ctx.closePath(); ctx.fill();
  const blink = (t % 3.4) < 0.12;
  ctx.fillStyle = '#ffffff';
  for (const ex of [-r * 0.32, r * 0.32]) { ctx.beginPath(); if (blink) ctx.rect(ex - r * 0.12, -r * 0.05, r * 0.24, r * 0.08); else ctx.ellipse(ex, -r * 0.05, r * 0.11, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// big phone; returns the screen box
function phone(S, x0, y0, x1, y1) {
  const { ctx, H } = S, w = x1 - x0;
  H.roundRect(ctx, x0 - 4, y0 + 12, w + 8, y1 - y0, 48); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fill();
  H.roundRect(ctx, x0, y0, w, y1 - y0, 46); ctx.fillStyle = '#0e1122'; ctx.fill();
  const sx0 = x0 + 12, sx1 = x1 - 12, sy0 = y0 + 12, sy1 = y1 - 12;
  H.roundRect(ctx, sx0, sy0, sx1 - sx0, sy1 - sy0, 36); ctx.fillStyle = '#f3f5fd'; ctx.fill();
  ctx.save(); H.roundRect(ctx, sx0, sy0, sx1 - sx0, 86, 36); ctx.clip(); ctx.fillStyle = '#e2e9fb'; ctx.fillRect(sx0, sy0, sx1 - sx0, 86); ctx.restore();
  avatar(S, sx0 + 50, sy0 + 44, 24);
  ctx.font = H.font('ui', 30); ctx.fillStyle = '#16204a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(S.app, sx0 + 90, sy0 + 34);
  ctx.font = H.font('body', 20); ctx.fillStyle = '#2f9e5b'; ctx.fillText('online', sx0 + 90, sy0 + 62);
  return { x0: sx0, x1: sx1, y0: sy0, y1: sy1, w: sx1 - sx0 };
}

// user bubble: grey placeholder bars only (no invented chat text)
function userBars(S, B, y, p, n = 2) {
  if (p <= 0) return y;
  const { ctx, H } = S, bw = B.w * 0.55, bh = 30 + n * 26, x = B.x1 - 20 - bw;
  ctx.save(); ctx.globalAlpha = H.clamp(p * 1.6);
  H.roundRect(ctx, x, y, bw, bh, 24); ctx.fillStyle = '#4f8cff'; ctx.fill();
  for (let i = 0; i < n; i++) { H.roundRect(ctx, x + 22, y + 20 + i * 26, (bw - 44) * (i === n - 1 ? 0.6 : 1), 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fill(); }
  ctx.restore();
  return y + bh;
}

// bot bubble with real text (verbatim quotes only, passed by the script)
function botBubble(S, B, y, p, text, o = {}) {
  if (p <= 0) return y;
  const { ctx, H } = S, size = o.size || 34;
  const maxW = B.w - 110;
  const lines = H.wrap(ctx, text, 'bold', size, maxW - 48);
  ctx.font = H.font('bold', size);
  const bw = Math.min(maxW, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 48), lh = size * 1.25, bh = 30 + lines.length * lh;
  const x = B.x0 + 74;
  ctx.save(); ctx.globalAlpha = H.clamp(p * 1.6);
  const sc = 0.7 + 0.3 * Math.min(1, p);
  ctx.translate(x, y + bh); ctx.scale(sc, sc); ctx.translate(-x, -(y + bh));
  avatar(S, B.x0 + 40, y + bh - 22, 18);
  H.roundRect(ctx, x, y, bw, bh, 24); ctx.fillStyle = o.hot ? '#fff6d6' : '#ffffff'; ctx.fill();
  ctx.lineWidth = o.hot ? 5 : 3; ctx.strokeStyle = o.hot ? S.ACC : BLUE; ctx.stroke();
  ctx.fillStyle = '#16204a'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  lines.forEach((ln, i) => ctx.fillText(ln, x + 24, y + 15 + size + i * lh));
  ctx.restore();
  return y + bh;
}

function typingDots(S, B, y, p) {
  if (p <= 0) return;
  const { ctx, H, t } = S;
  ctx.save(); ctx.globalAlpha = H.clamp(p);
  H.roundRect(ctx, B.x0 + 74, y, 100, 50, 25); ctx.fillStyle = '#dfe6fa'; ctx.fill();
  for (let k = 0; k < 3; k++) { const j = Math.max(0, Math.sin(t * 9 - k * 0.8)) * 6; ctx.beginPath(); ctx.arc(B.x0 + 100 + k * 24, y + 25 - j, 6, 0, Math.PI * 2); ctx.fillStyle = BLUE_D; ctx.fill(); }
  ctx.restore();
}

function dim(S, a) {
  if (a <= 0) return;
  S.ctx.fillStyle = `rgba(6,8,20,${0.62 * a})`; S.ctx.fillRect(0, 0, 1080, 1920);
}

// ------------------------------------------------------------------ hook
function hook(S) {
  const { ctx, t, D, H, K, P, ACC } = S;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.03, x: 520, y: 740 }]);
  const open = H.easeOutCubic(H.clamp((t + 0.35) / 1.2));
  room(S, { open });
  bed(S, 70, 400, 905);
  // teen walking right toward the open door, backpack on, phone in hand
  const u = H.clamp(t / Math.max(2.6, D));
  const x = H.lerp(440, 600, H.easeInOutCubic(u));
  backpack(S, x - 52, 960, 0.72, 1, 1);
  teen(S, x, 1030, 1.55, { pose: 'phone', walk: t, mood: 'worried', look: 0.6 });
  K.glow(ctx, x + 30, 760, 70, BLUE, 0.3 + 0.1 * Math.sin(t * 6));
  // the chat card, already up at frame 0
  const p = K.popIn(t, -0.25, 0.5);
  const W = 640, X0 = 487 - W / 2 - 40, Y0 = 440;
  if (p > 0) {
    ctx.save(); const s = Math.min(1.04, p); ctx.translate(487, Y0 + 90); ctx.scale(s, s); ctx.translate(-487, -(Y0 + 90)); ctx.globalAlpha = H.clamp(p * 2);
    H.roundRect(ctx, X0, Y0, W, 190, 30); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = ACC; ctx.stroke();
    // tail toward the phone
    ctx.beginPath(); ctx.moveTo(X0 + W * 0.62, Y0 + 186); ctx.lineTo(x + 40, 700); ctx.lineTo(X0 + W * 0.74, Y0 + 186); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
    avatar(S, X0 + 52, Y0 + 50, 26);
    ctx.font = H.font('ui', 28); ctx.fillStyle = '#16204a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(S.app, X0 + 92, Y0 + 50);
    const f = H.fitText(ctx, P.quote || '\u201CQuote goes here.\u201D', 'display', 44, 28, W - 60);
    ctx.font = f.font; ctx.fillStyle = '#10121f'; ctx.textBaseline = 'alphabetic'; ctx.fillText(f.text, X0 + 30, Y0 + 148);
    ctx.restore();
  }
  pill(S, 250, 770, K.popIn(t, 0.5, 0.4), P.tag || 'THE LAWSUIT SAYS', { size: 24, accent: true });
}

// ------------------------------------------------------------------ pull
function pull(S) {
  const { ctx, t, D, H, K, P, ACC, at } = S;
  const tYear = at(P.yearCue, D * 0.05) - 0.2, tDev = at(P.deviceCue, D * 0.22) - 0.2;
  const tTag = at(P.tagCue, D * 0.4) - 0.2, tFight = at(P.fightCue, D * 0.6) - 0.2, tPull = at(P.pullCue, D * 0.8) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 480, y: 745 }]);
  room(S, { open: 1 });
  bed(S, 70, 400, 905);
  const TX = 245;
  teen(S, TX, 1000, 1.5, { pose: 'sit-laptop', typing: 1.3, mood: t > tPull ? 'neutral' : 'happy', look: 0.4 });
  K.glow(ctx, TX + 40, 880, 90, BLUE, 0.25 + 0.08 * Math.sin(t * 5));
  // parents in the doorway, fading back on pull
  const pu = H.smooth((t - tPull) / 1.1);
  ctx.save(); ctx.globalAlpha = 1 - 0.55 * pu;
  mom(S, 790 + 30 * pu, 1030, 1.4, { flip: true, pose: t > tFight && t < tPull ? 'shrug' : 'stand', look: -0.6 });
  dad(S, 680 + 50 * pu, 1035, 1.45, { flip: true, pose: t > tFight && t < tPull ? 'point' : 'stand', look: -0.6 });
  ctx.restore();
  // the tie: dashed line teen <-> parents; stretches then snaps on pull
  const ax = TX + 60, ay = 770, bx = 660 + 50 * pu, by = 760;
  if (pu < 0.35) {
    ctx.save(); ctx.strokeStyle = H.rgba('#ffd98a', 0.85); ctx.lineWidth = 7; ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 20;
    const sag = 40 - 120 * pu;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2, ay + sag, bx, by); ctx.stroke(); ctx.restore();
  } else {
    const k = H.smooth((pu - 0.35) / 0.4), mx = (ax + bx) / 2;
    ctx.save(); ctx.strokeStyle = H.rgba('#ffd98a', 0.85 * (1 - 0.5 * k)); ctx.lineWidth = 7; ctx.setLineDash([18, 14]);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax + 50, ay + 70 * k, mx - 40, ay + 160 * k); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx - 50, by + 70 * k, mx + 40, by + 160 * k); ctx.stroke(); ctx.restore();
    const b = H.clamp((pu - 0.35) / 0.3);
    if (b < 1) { ctx.strokeStyle = H.rgba(ACC, 1 - b); ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, r0 = 20 + 50 * b; ctx.beginPath(); ctx.moveTo(mx + Math.cos(a) * r0, ay + Math.sin(a) * r0); ctx.lineTo(mx + Math.cos(a) * (r0 + 20), ay + Math.sin(a) * (r0 + 20)); ctx.stroke(); } }
  }
  // chat bubbles float up from the laptop toward the teen
  for (let i = 0; i < 5; i++) {
    const life = (t * 0.5 + i / 5) % 1, x = TX + 30 + 120 * H.hash(i, 3) + Math.sin(t * 2 + i) * 10, y = 880 - life * 220;
    ctx.save(); ctx.globalAlpha = Math.sin(life * Math.PI) * 0.85;
    H.roundRect(ctx, x - 30, y - 18, 60, 36, 16); ctx.fillStyle = BLUE; ctx.fill();
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x - 14 + k * 14, y, 4, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); }
    ctx.restore();
  }
  // fight bubbles between them
  for (let i = 0; i < 3; i++) {
    const k = K.popIn(t, tFight + i * 0.25, 0.35) * (1 - H.smooth((t - tPull - 0.3) / 0.5));
    if (k <= 0) continue;
    const x = 420 + i * 90, y = 640 + (i % 2) * 70 + Math.sin(t * 4 + i) * 6;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath();
    for (let j = 0; j < 10; j++) { const a = j / 10 * Math.PI * 2, r = j % 2 ? 26 : 44; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.8); }
    ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
    ctx.font = H.font('display', 34); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', 0, 2);
    ctx.restore();
  }
  // pills
  pill(S, 250, 470, K.popIn(t, tYear, 0.4), P.year || 'YEAR', { size: 30, dot: true });
  pill(S, 250, 545, K.popIn(t, tDev, 0.4), P.device || 'School laptop', { size: 26 });
  pill(S, 650, 470, K.popIn(t, tTag, 0.4), P.tag || 'THE SUIT ALLEGES', { size: 24, accent: true });
  pill(S, 650, 545, K.popIn(t, tPull + 0.3, 0.4), P.pulled || 'Pulled away from family', { size: 26 });
}

// ------------------------------------------------------------------ curfew
function curfew(S) {
  const { ctx, t, D, H, K, P, ACC, at } = S;
  const tDate = at(P.dateCue, D * 0.04) - 0.2, tCur = at(P.curfewCue, D * 0.3) - 0.3;
  const tPhone = at(P.phoneCue, D * 0.45) - 0.3, tQ1 = at(P.q1Cue, D * 0.62) - 0.35, tQ2 = at(P.q2Cue, D * 0.86) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
  room(S, { open: 1 });
  bed(S, 70, 400, 905);
  teen(S, 245, 1000, 1.5, { pose: 'sit-phone', mood: t > tCur ? 'angry' : 'neutral', look: 0.5 });
  mom(S, 800, 1030, 1.4, { flip: true, pose: t > tCur - 0.4 ? 'point' : 'stand', mood: 'neutral', talk: t > tCur - 0.6 && t < tPhone ? 0.5 : 0 });
  // wall clock at 9:30
  const ck = K.popIn(t, 0.05, 0.5);
  if (ck > 0) {
    const cx = 540, cy = 560, r = 74;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(ck, ck);
    ctx.beginPath(); ctx.arc(0, 0, r + 10, 0, Math.PI * 2); ctx.fillStyle = '#3d3460'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = '#f4f1e6'; ctx.fill();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.fillStyle = '#4a4a5e'; ctx.beginPath(); ctx.arc(Math.sin(a) * (r - 12), -Math.cos(a) * (r - 12), i % 3 ? 3 : 5, 0, Math.PI * 2); ctx.fill(); }
    // hands sweep to 9:30 by the curfew cue
    const sw = H.easeInOutCubic(H.clamp((t - 0.3) / Math.max(0.6, tCur - 0.3)));
    const hTo = +P.clockTo || 9.5, hFrom = hTo - 2.5;
    const minA = ((hFrom % 1) + 2.5 * sw) * Math.PI * 2, hrA = (hFrom + 2.5 * sw) / 12 * Math.PI * 2;
    ctx.strokeStyle = '#1b1d2e'; ctx.lineCap = 'round';
    ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(hrA) * r * 0.5, -Math.cos(hrA) * r * 0.5); ctx.stroke();
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(minA) * r * 0.78, -Math.cos(minA) * r * 0.78); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
    ctx.restore();
    const ring = H.clamp((t - tCur) / 0.6);
    if (ring > 0 && ring < 1) { ctx.strokeStyle = H.rgba(ACC, 1 - ring); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r + 20 + ring * 60, 0, Math.PI * 2); ctx.stroke(); }
  }
  pill(S, 250, 470, K.popIn(t, tDate, 0.4), P.date || 'DATE', { size: 28, dot: true });
  pill(S, 540, 690, K.popIn(t, tCur, 0.4), P.curfew || 'Phone curfew', { size: 28, accent: true });
  // the big phone takes over
  const pk = H.smooth((t - tPhone) / 0.6);
  if (pk > 0) {
    dim(S, pk);
    ctx.save(); ctx.translate(0, (1 - pk) * 700 + K.bob(t, 4, 1.2));
    const B = phone(S, 190, 430, 800, 1040);
    let y = B.y0 + 116;
    y = userBars(S, B, y, 1, 2);
    if (t < tQ1) typingDots(S, B, y + 20, K.popIn(t, tPhone + 0.6, 0.3));
    y = botBubble(S, B, y + 22, K.popIn(t, tQ1, 0.45), P.q1 || '\u201CQuote one\u201D', { size: 40, hot: true });
    y = userBars(S, B, y + 22, K.popIn(t, tQ1 + 1.0, 0.4), 1);
    if (t > tQ1 + 1.4 && t < tQ2) typingDots(S, B, y + 20, 1);
    y = botBubble(S, B, y + 22, K.popIn(t, tQ2, 0.45), P.q2 || '\u201CQuote two\u201D', { size: 40, hot: true });
    // attribution footer inside the screen
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#5a6488'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.foot || 'Quotes as given in the complaint', (B.x0 + B.x1) / 2, B.y1 - 34);
    ctx.restore();
  }
}

// ------------------------------------------------------------------ run
function run(S) {
  const { ctx, t, D, H, K, P, ACC, at } = S;
  const tHot = at(P.hotCue, D * 0.12) - 0.3, tGo = at(P.goCue, D * 0.38) - 0.25;
  const tPack = at(P.packCue, D * 0.6) - 0.35, tTeddy = at(P.teddyCue, D * 0.68) - 0.2, tStop = at(P.stopCue, D * 0.88) - 0.35;
  // phase A: the phone (until the pack cue), phase B: the room
  const wide = H.smooth((t - tPack) / 0.5);
  if (wide < 1) {
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tPack + 0.5, zoom: 1.03, x: 487, y: 740 }]);
    room(S, { open: 0 });
    bed(S, 70, 400, 905);
    teen(S, 245, 1000, 1.5, { pose: 'sit-phone', mood: 'neutral', look: 0.5 });
    dim(S, 1);
    const B = phone(S, 190, 430 + K.bob(t, 4, 1.2), 800, 1040 + K.bob(t, 4, 1.2));
    let y = B.y0 + 116;
    y = userBars(S, B, y, 1, 2);
    // hotline chip (paraphrase: no quote marks)
    const hk = K.popIn(t, tHot, 0.45);
    if (hk > 0) {
      ctx.save(); ctx.globalAlpha = H.clamp(hk * 1.6);
      const x = B.x0 + 74, w = 380, h = 84, yy = y + 22;
      avatar(S, B.x0 + 40, yy + h - 22, 18);
      H.roundRect(ctx, x, yy, w, h, 24); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = BLUE; ctx.stroke();
      // phone glyph
      H.roundRect(ctx, x + 22, yy + 16, 30, 52, 8); ctx.fillStyle = BLUE; ctx.fill();
      H.roundRect(ctx, x + 27, yy + 22, 20, 36, 4); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.font = H.font('bold', 30); ctx.fillStyle = '#16204a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.hotline || 'Help line', x + 70, yy + h / 2 + 2);
      ctx.restore();
      y = yy + h;
    }
    if (t > tHot + 0.6 && t < tGo) typingDots(S, B, y + 22, 1);
    botBubble(S, B, y + 22, K.popIn(t, tGo, 0.5), P.quote || '\u201CQuote goes here.\u201D', { size: 44, hot: true });
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#5a6488'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.foot || 'As described in the complaint', (B.x0 + B.x1) / 2, B.y1 - 34);
    ctx.restore();
  }
  if (wide > 0) {
    ctx.save(); ctx.globalAlpha = wide;
    const T = t - tPack;
    K.camera(ctx, t, [{ t: tPack, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 540, y: 745 }]);
    room(S, { open: H.smooth((t - tPack - 0.6) / 0.8) });
    bed(S, 70, 400, 905);
    // teen walks from the bed toward the door, stops when the parents appear
    const tWalk0 = Math.min(tStop - 0.6, Math.max(tPack + 1.2, tTeddy + 0.9));
    const stopX = 580;
    const wu = H.clamp((t - tWalk0) / Math.max(0.8, tStop + 0.4 - tWalk0));
    const x = H.lerp(470, stopX, H.easeInOutCubic(wu));
    const walking = wu > 0 && wu < 1;
    const packed = t > tWalk0 - 0.1;
    if (!packed) backpack(S, 270, 912, 0.95, H.clamp((T - 0.2) / 1.0), H.smooth((t - tTeddy) / 0.4));
    teen(S, x, 1030, 1.55, packed ? { pose: 'stand', walk: walking ? t : undefined, mood: t > tStop ? 'shocked' : 'neutral', look: 0.6 } : { pose: 'point', mood: 'neutral', look: -0.6, flip: true });
    if (packed) backpack(S, x - 60, 975, 0.75, 1, 1);
    // parents step in on the stop cue
    const pk = H.smooth((t - tStop) / 0.7);
    if (pk > 0) {
      mom(S, H.lerp(1000, 800, pk), 1030, 1.4, { flip: true, walk: pk < 1 ? t : undefined, pose: 'stand' });
      dad(S, H.lerp(1100, 700, pk), 1035, 1.45, { flip: true, walk: pk < 1 ? t : undefined, pose: pk >= 1 ? 'shrug' : 'stand' });
    }
    pill(S, 250, 470, K.popIn(t, tPack + 0.1, 0.4), P.packed || 'A bag gets packed', { size: 28, dot: true });
    pill(S, 650, 545, K.popIn(t, tStop + 0.4, 0.4), P.stopped || 'Parents step in', { size: 28, accent: true });
    ctx.restore();
  }
}

// ------------------------------------------------------------------ asks
function courthouse(S, x, gy, s) {
  const { ctx, H, ACC } = S;
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  S.K.shadow(ctx, 0, 0, 420);
  H.roundRect(ctx, -210, -40, 420, 40, 6); ctx.fillStyle = '#b9b2a4'; ctx.fill();
  H.roundRect(ctx, -190, -70, 380, 30, 6); ctx.fillStyle = '#cfc8b9'; ctx.fill();
  for (let i = 0; i < 5; i++) { H.roundRect(ctx, -165 + i * 75, -330, 34, 260, 6); ctx.fillStyle = '#e4ddcf'; ctx.fill(); }
  H.roundRect(ctx, -200, -365, 400, 40, 6); ctx.fillStyle = '#d8d1c2'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-215, -365); ctx.lineTo(0, -470); ctx.lineTo(215, -365); ctx.closePath(); ctx.fillStyle = '#e4ddcf'; ctx.fill();
  // balance emblem
  ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -440); ctx.lineTo(0, -385); ctx.moveTo(-30, -425); ctx.lineTo(30, -425); ctx.stroke();
  ctx.beginPath(); ctx.arc(-30, -405, 12, 0, Math.PI); ctx.arc(30, -405, 12, 0, Math.PI); ctx.stroke();
  ctx.restore();
}

function asks(S) {
  const { ctx, t, D, H, K, P, ACC, at } = S;
  const tBig = at(P.bigCue, D * 0.12) - 0.3, tWant = at(P.wantCue, D * 0.38) - 0.3;
  const tTest = at(P.testCue, D * 0.6) - 0.3;
  const list = (P.asks || [{ text: 'Damages' }, { text: 'Safety tests' }, { text: 'Product changes' }]).slice(0, 3);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
  const GY = 1000;
  courthouse(S, 735, GY, 0.62);
  // test arch on the left, the chatbot robot rolls through it
  const ax = 300;
  const ak = K.popIn(t, tTest - 0.6, 0.5);
  if (ak > 0) {
    ctx.save(); ctx.globalAlpha = H.clamp(ak * 1.5);
    ctx.strokeStyle = '#8fa2d8'; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax - 110, GY); ctx.lineTo(ax - 110, GY - 260); ctx.arc(ax, GY - 260, 110, Math.PI, 0); ctx.lineTo(ax + 110, GY); ctx.stroke();
    const scan = H.clamp((t - tTest) / 1.4);
    if (scan > 0 && scan < 1) { ctx.fillStyle = H.rgba(ACC, 0.35); ctx.fillRect(ax - 98, GY - 360 + scan * 340, 196, 18); }
    ctx.restore();
  }
  const ru = H.smooth((t - (tTest - 0.4)) / 1.8);
  const rx = H.lerp(80, ax, ru);
  K.drawRobot(ctx, rx, GY + 5, 0.8, { t, state: ru >= 1 ? 'thinking' : 'idle', seed: 6 });
  if (ru > 0.02) pill(S, rx, GY - 205, H.clamp(ru * 3), S.app, { size: 24, dot: true });
  if (t > tTest + 1.4) K.drawStamp(ctx, ax + 95, GY - 300, 0.42, { kind: 'check', text: P.passText || 'TEST', land: H.clamp((t - tTest - 1.4) / 0.45) });

  // big fact card (`big` + `bigSub` + up to 2 week strips)
  const off = 1 - H.smooth((t - tWant) / 0.4);
  const bk = K.popIn(t, tBig, 0.45) * off;
  if (bk > 0) {
    const W = 640, top = 440, Hh = 250;
    ctx.save(); ctx.translate(487, top + Hh / 2); ctx.scale(Math.min(1.04, bk), Math.min(1.04, bk)); ctx.translate(-487, -(top + Hh / 2)); ctx.globalAlpha = H.clamp(bk * 2);
    H.roundRect(ctx, 487 - W / 2, top, W, Hh, 26); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = H.font('display', 84); ctx.fillStyle = ACC; ctx.fillText(P.big || 'KEY FACT', 487, top + 100);
    const f = H.fitText(ctx, P.bigSub || 'Detail goes here', 'bold', 30, 20, W - 60);
    ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 487, top + 146);
    // two week strips of 7 days filling
    const weeks = H.clamp(Math.round(P.weeks == null ? 2 : P.weeks), 0, 2);
    for (let r = 0; r < weeks; r++) {
      for (let d = 0; d < 7; d++) {
        const k = H.clamp((t - tBig - 0.3 - r * 0.8 - d * 0.08) / 0.2);
        const x = (weeks === 1 ? 487 - 7 * 18 + 3 : 487 - 7 * 36 - 20) + d * 36 + r * (7 * 36 + 40), y = top + 180;
        H.roundRect(ctx, x, y, 30, 30, 7); ctx.fillStyle = k > 0 ? H.rgba(ACC, 0.25 + 0.75 * k) : 'rgba(255,255,255,0.15)'; ctx.fill();
      }
    }
    ctx.restore();
  }
  // asks card
  const qk = K.popIn(t, tWant, 0.45);
  if (qk > 0) {
    const W = 740, top = 440, rowH = 66, Hh = 80 + list.length * rowH;
    ctx.save(); ctx.translate(487, top + Hh / 2); ctx.scale(Math.min(1.04, qk), Math.min(1.04, qk)); ctx.translate(-487, -(top + Hh / 2)); ctx.globalAlpha = H.clamp(qk * 2);
    H.roundRect(ctx, 487 - W / 2, top, W, Hh, 24); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.fillText(P.askHead || 'THE SUIT ASKS FOR', 487, top + 38);
    list.forEach((d, i) => {
      const k = K.popIn(t, at(d.cue, tWant + 0.3 + i * 1.5) - 0.2, 0.35);
      if (k <= 0) return;
      const y = top + 82 + i * rowH + rowH / 2 - 8;
      ctx.save(); ctx.globalAlpha *= H.clamp(k * 2); ctx.translate(487 - W / 2 + 40 + (1 - Math.min(1, k)) * -30, y);
      ctx.beginPath(); ctx.arc(10, 0, 9, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      const f = H.fitText(ctx, String(d.text), 'bold', 32, 24, W - 116); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.fillText(f.text, 36, 2);
      ctx.restore();
    });
    ctx.restore();
  }
}
