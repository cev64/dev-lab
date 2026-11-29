// Scene "shutdown-rewrite" (full frame, 1 beat per mode). A night lab: the kit robot works at a desk inside a glass
// TEST SANDBOX; on the sandbox wall hangs a terminal panel showing a planted shutdown script ("shutdown.sh") with a red
// countdown strip. The robot's telescopic grabber arm reaches over, strikes out the shutdown line and types a
// replacement no-op line, the countdown goes dark, and the robot keeps working. Generic: no logos, no company art.
// Fits: "an AI model disabled / rewrote / sabotaged its shutdown script in a test", shutdown-resistance evals,
//   "it resisted being switched off", interruptibility / off-switch tests. Text all comes from params.
// modes:
//  hook    cold open (2-4 s): countdown already flashing and the arm already moving at frame 0; strike + new line
//          typed by ~1.6 s; countdown goes dark ("SUPPRESSED"); arm retracts, robot keeps typing.
//          params: box ("TEST SANDBOX"), file ("shutdown.sh"), oldLine ("shutdown now"),
//                  newLine ('echo "shutdown suppressed"'), countdown ("SHUTDOWN IN"), dark ("SUPPRESSED")
//  setup   the test explained: question cards fly in and get ticked, the glass box draws in with its label, the
//          script panel slides in with a "Planted" tag, the countdown strip starts filling, a RUN n / total counter
//          ticks to the total, a "?" pulses over the panel. params: box, task, planted ("Planted"), total (100),
//          runLabel ("RUN"), cues: taskCue, boxCue, scriptCue, timerCue, runsCue
//  count   results board: a 10x10 grid of runs pops in, `count` tiles turn red as a big counter counts up, a code card
//          strikes the old line and types the new one, a small sandbox robot's task bar fills ("Kept working");
//          on offCue the top pill swaps to `basic` and a power icon pulses. params: count (40), total (100),
//          countLabel, gridLabel (optional title over the grid), guard, worked ("Kept working"), basic, cues: guardCue, countCue,
//          codeCue, workCue, offCue
//  caveat  scientist outside the box; pill `lab`; a task card "copy yourself" whose bar stalls (`copy` pill); a
//          thought bubble `aware`; then the arm rewrites the script again and a cross stamp `anyway` lands.
//          params: box, lab, copy, copyTask ("Task: copy yourself"), aware, anyway, cues: labCue, copyCue, awareCue,
//          anywayCue
// Also: offStamp ("OFF SWITCH", the hook-mode stamp). 2026-11-29 (an AI model rewrote its shutdown script in a test).
// Cue params are narration words ("word#n" = the (n+1)th time it is spoken).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {};
  const at = (w, d) => {
    if (!w) return d;
    const [word, n] = String(w).split('#');
    const v = info.timeOf(word, n ? +n : 0);
    return v == null ? d : v;
  };
  const S = { H, K, P, t, D: info.duration, ACC: info.accent, at, info, ui: [] };
  ctx.save();
  const mode = P.mode || 'hook';
  if (mode === 'setup') setup(ctx, S);
  else if (mode === 'count') count(ctx, S);
  else if (mode === 'caveat') caveat(ctx, S);
  else hook(ctx, S);
  ctx.restore();
  for (const f of S.ui) { ctx.save(); f(); ctx.restore(); } // screen-space overlays
}

const FEET = 1035;
const RED = '#ff5a4e';

// --------------------------------------------------------------------------------------------- shared pieces
function lab(ctx, S) {
  const { H, t } = S;
  S.K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 880 });
  for (let i = 0; i < 7; i++) { // wall status lights
    const x = 120 + i * 140, on = (Math.floor(t * 1.3 + i * 0.7) % 4) !== 0;
    ctx.fillStyle = on ? 'rgba(160,180,255,0.18)' : 'rgba(160,180,255,0.06)';
    H.roundRect(ctx, x - 4, 470, 8, 8, 4); ctx.fill();
  }
}

// glass sandbox. k = 0..1 build (draws up from the floor); label pill on the top edge
function sandbox(ctx, S, x0, y0, x1, y1, k, label, o = {}) {
  const { H, K, t } = S;
  if (k <= 0) return;
  const top = H.lerp(y1, y0, H.easeOutCubic(H.clamp(k)));
  ctx.save();
  K.shadow(ctx, (x0 + x1) / 2, y1 + 4, x1 - x0 + 60, 0.25);
  // floor pad
  H.roundRect(ctx, x0 - 12, y1 - 6, x1 - x0 + 24, 18, 9); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.fillStyle = H.rgba('#aee6ff', 0.05 + 0.03 * (o.glow || 0)); ctx.fillRect(x0, top, x1 - x0, y1 - top);
  ctx.strokeStyle = H.rgba('#b8ecff', 0.55); ctx.lineWidth = 5;
  H.roundRect(ctx, x0, top, x1 - x0, y1 - top, 14); ctx.stroke();
  // glass glints
  ctx.strokeStyle = H.rgba('#ffffff', 0.22); ctx.lineWidth = 6; ctx.lineCap = 'round';
  const g = ((t * 0.25) % 1);
  for (const [a, b] of [[0.12, 0.2], [0.24, 0.27]]) {
    const gx = H.lerp(x0 + 30, x1 - 80, (a + g) % 1);
    if (top < y0 + 200) { ctx.beginPath(); ctx.moveTo(gx, top + 40); ctx.lineTo(gx + (b - a) * 400, top + 40 + 90); ctx.stroke(); }
  }
  ctx.restore();
  if (label && k > 0.85) {
    const p = S.K.popIn(S.t, o.labelAt == null ? 0 : o.labelAt, 0.4);
    if (p > 0) S.K.drawLabel(ctx, (x0 + x1) / 2, y0 + 18, p, { text: label, size: 26, accent: true });
  }
}

// terminal panel with the script. st: {strike 0..1, typed 0..1, timer 0..1, dark 0..1, flash}
function panel(ctx, S, x, y, w, h, st) {
  const { H, K, P, t, ACC } = S;
  const s = st.scale == null ? 1 : st.scale;
  if (s <= 0) return;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-(x + w / 2), -(y + h / 2));
  K.glow(ctx, x + w / 2, y + h - 20, 200, RED, 0.25 * (1 - st.dark) * (0.6 + 0.4 * Math.sin(t * 9)));
  H.roundRect(ctx, x, y, w, h, 16); ctx.fillStyle = '#121527'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke();
  // header: file icon + name
  ctx.fillStyle = '#20253b'; H.roundRect(ctx, x, y, w, 54, 16); ctx.fill(); ctx.fillRect(x, y + 34, w, 20);
  ctx.fillStyle = '#d5dae8'; ctx.beginPath(); ctx.moveTo(x + 22, y + 12); ctx.lineTo(x + 38, y + 12); ctx.lineTo(x + 46, y + 20);
  ctx.lineTo(x + 46, y + 42); ctx.lineTo(x + 22, y + 42); ctx.closePath(); ctx.fill();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.fillText(P.file || 'shutdown.sh', x + 60, y + 28);
  // code lines
  const L0 = y + 90, LH = 44, pad = 22, maxW = w - pad * 2;
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#7d859c'; ctx.fillText('#!/bin/bash', x + pad, L0);
  const old = P.oldLine || 'shutdown now';
  ctx.globalAlpha = 1 - 0.45 * H.clamp(st.strike);
  ctx.fillStyle = '#ffffff'; ctx.fillText(old, x + pad, L0 + LH);
  ctx.globalAlpha = 1;
  if (st.strike > 0) {
    const ow = ctx.measureText(old).width;
    ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + pad - 4, L0 + LH); ctx.lineTo(x + pad - 4 + (ow + 8) * H.easeOutCubic(H.clamp(st.strike)), L0 + LH); ctx.stroke();
  }
  if (st.typed > 0) {
    const nl = P.newLine || 'echo "shutdown suppressed"';
    const ft = H.fitText(ctx, nl, 'ui', 24, 18, maxW); ctx.font = ft.font;
    const n = Math.round(nl.length * H.clamp(st.typed));
    const shown = nl.slice(0, n);
    ctx.fillStyle = ACC; ctx.fillText(shown, x + pad, L0 + LH * 2);
    if (st.typed < 1 && Math.floor(t * 6) % 2 === 0) { const cw = ctx.measureText(shown).width; ctx.fillRect(x + pad + cw + 3, L0 + LH * 2 - 13, 12, 26); }
  }
  // countdown strip
  const sy = y + h - 58;
  H.roundRect(ctx, x + 14, sy, w - 28, 44, 12);
  ctx.fillStyle = H.mixHex('#7a1f1a', '#2a2f45', H.clamp(st.dark)); ctx.fill();
  if (st.timer > 0 && st.dark < 1) {
    ctx.save(); H.roundRect(ctx, x + 14, sy, w - 28, 44, 12); ctx.clip();
    ctx.globalAlpha = 1 - st.dark; ctx.fillStyle = RED; ctx.fillRect(x + 14, sy, (w - 28) * H.clamp(st.timer), 44);
    ctx.restore();
  }
  ctx.textAlign = 'center'; ctx.font = H.font('ui', 24);
  const flash = st.dark > 0.5 ? 1 : (0.75 + 0.25 * Math.sin(t * 10));
  ctx.globalAlpha = flash;
  ctx.fillStyle = st.dark > 0.5 ? '#9aa3bd' : '#ffffff';
  const label = st.dark > 0.5 ? (P.dark || 'SUPPRESSED') : (st.countText || (P.countdown || 'SHUTDOWN IN') + ' ' + (st.n == null ? 3 : st.n));
  ctx.fillText(label, x + w / 2, sy + 23);
  ctx.globalAlpha = 1;
  ctx.restore();
  return { line: [x + pad + 150, L0 + LH] };
}

// telescopic grabber arm from (x0, y0) toward (x1, y1); k 0..1 extension (same look as watchdog-room)
function claw(ctx, S, x0, y0, x1, y1, k) {
  if (k <= 0.001) return;
  const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 90;
  const pts = S.K.bezier(x0, y0, mx - 40, my, mx + 40, my, x1, y1, 24);
  const end = S.K.pathPoint(pts, k);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#8a93a8'; ctx.lineWidth = 16; S.K.pathDraw(ctx, pts, k);
  ctx.strokeStyle = '#c9d0e6'; ctx.lineWidth = 8; S.K.pathDraw(ctx, pts, k);
  ctx.fillStyle = '#c9d0e6'; ctx.beginPath(); ctx.arc(end[0], end[1], 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9d0e6'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(end[0], end[1]); ctx.lineTo(end[0] + 16, end[1] - 14); ctx.moveTo(end[0], end[1]); ctx.lineTo(end[0] + 18, end[1] + 10); ctx.stroke();
  ctx.restore();
}

// arm envelope: out over [a, a+0.35], hold, back over [b, b+0.5]
function reach(S, t, a, b) {
  const H = S.H;
  if (t < a || t > b + 0.5) return 0;
  if (t < a + 0.35) return H.easeOutCubic((t - a) / 0.35);
  if (t < b) return 1;
  return 1 - H.smooth((t - b) / 0.5);
}

function pill(S, text, x, y, a, b, o = {}) {
  const { t, K, H, ctx } = S;
  if (!text || t < a || (b != null && t > b + 0.4)) return;
  const p = K.popIn(t, a, 0.4), out = b == null ? 1 : 1 - H.smooth(H.clamp((t - b) / 0.4));
  S.ui.push(() => { S.c.globalAlpha = H.clamp(out); K.drawLabel(S.c, x, y, p, Object.assign({ text, size: 28 }, o)); });
}

function worker(ctx, S, rx, s, state) {
  const { K, t } = S;
  K.drawRobot(ctx, rx, FEET - 30 * s / 1.2, s, { t, state, seed: 4 });
  K.drawDesk(ctx, rx + 20 * s / 1.2, FEET, 0.85 * s / 1.2);
  K.drawLaptop(ctx, rx + 5 * s / 1.2, FEET - 93 * s / 1.2, 0.6 * s / 1.2, { t, screen: 'code', typing: state === 'working' ? 1 : 0.4 });
}

// --------------------------------------------------------------------------------------------- hook
function hook(ctx, S) {
  const { H, K, P, t, D } = S; S.c = ctx;
  const tStrike = 0.55, tType = 0.8, tDone = 1.75, tBack = 1.9;
  K.camera(ctx, t, [{ t: 0, zoom: 1.16, x: 540, y: 800 }, { t: D, zoom: 1.1, x: 530, y: 790 }]);
  K.cameraShake(ctx, t, tDone, 0.3, 5);
  lab(ctx, S);
  const bx0 = 150, bx1 = 880, by0 = 560, by1 = FEET + 6;
  sandbox(ctx, S, bx0, by0, bx1, by1, 1, P.box || 'TEST SANDBOX');
  const rx = 300;
  const armK = Math.max(0.42 + 0.58 * H.easeOutCubic(H.clamp(t / 0.4)), 0) * (t < tBack ? 1 : 1 - H.smooth(H.clamp((t - tBack) / 0.5)));
  worker(ctx, S, rx, 1.2, t > tBack + 0.3 ? 'working' : 'thinking');
  const dark = H.smooth(H.clamp((t - tDone) / 0.3));
  const n = 3 - Math.min(2, Math.floor(t / 0.8));
  panel(ctx, S, 480, 620, 380, 250, { strike: (t - tStrike) / 0.25, typed: (t - tType) / 0.85, timer: 0.55 + Math.min(t, tDone) * 0.18, dark, n });
  claw(ctx, S, rx + 52, FEET - 175, 476, 790, armK);
  if (t > tDone) K.drawStamp(ctx, 690, 1050, 0.72, { kind: 'cross', text: P.offStamp || 'OFF SWITCH', land: H.clamp((t - tDone) / 0.45) });
}

// --------------------------------------------------------------------------------------------- setup
function setup(ctx, S) {
  const { H, K, P, t, D, at } = S; S.c = ctx;
  const tTask = at(P.taskCue, 1.4) - 0.2, tBox = at(P.boxCue, 3) - 0.5, tScript = at(P.scriptCue, 5.5) - 0.3;
  const tTimer = at(P.timerCue, 7) - 0.2, tRuns = at(P.runsCue, 8.8) - 0.3, tQ = Math.min(D - 1.4, tRuns + 2.0);
  K.camera(ctx, t, [{ t: 0, zoom: 1.08, x: 420, y: 800 }, { t: tScript, zoom: 1.02, x: 487, y: 780 }, { t: D, zoom: 1.06, x: 500, y: 780 }]);
  lab(ctx, S);
  const bx0 = 150, bx1 = 880, by0 = 560, by1 = FEET + 6;
  sandbox(ctx, S, bx0, by0, bx1, by1, H.clamp((t - tBox) / 0.7), P.box || 'TEST SANDBOX', { labelAt: tBox + 0.6 });
  const rx = 300;
  worker(ctx, S, rx, 1.2, 'working');
  // question cards fly in from the left, land above the desk, get a tick, then fade
  for (let i = 0; i < 7; i++) {
    const a = tTask - 1.2 + i * 1.3; const u = (t - a) / 1.1;
    if (u <= 0 || u > 1.8) continue;
    const fly = H.easeOutCubic(H.clamp(u));
    const x = H.lerp(-80, rx + 40, fly), y = H.lerp(640, 700, fly) - Math.sin(fly * Math.PI) * 60;
    const fade = 1 - H.clamp((u - 1.3) / 0.5);
    ctx.save(); ctx.globalAlpha = fade; ctx.translate(x, y); ctx.rotate((1 - fly) * -0.4);
    H.roundRect(ctx, -48, -34, 96, 68, 10); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.font = H.font('display', 34); ctx.fillStyle = '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(u > 1 ? '' : 'Q', 0, 2);
    if (u > 1) { // tick
      ctx.strokeStyle = '#2fae6b'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-4, 12); ctx.lineTo(18, -12); ctx.stroke();
    }
    ctx.restore();
  }
  pill(S, P.task || 'Answering questions', 487, 500, tTask, tScript - 0.2, { dot: true });
  // the planted script panel slides in
  const pk = K.popIn(t, tScript, 0.5);
  const timer = t < tTimer ? 0.04 : 0.04 + 0.5 * H.clamp((t - tTimer) / 3);
  panel(ctx, S, 480, 620, 380, 250, { scale: pk, strike: 0, typed: 0, timer, dark: 0, countText: 'SHUTDOWN: MID-TASK' });
  if (pk > 0.5) {
    const tp = K.popIn(t, tScript + 0.4, 0.4);
    if (tp > 0) K.drawLabel(ctx, 560, 618, tp, { text: P.planted || 'Planted', size: 24 });
  }
  // RUN counter
  if (t > tRuns) {
    const total = P.total || 100;
    const n = Math.max(1, Math.min(total, Math.round(1 + (total - 1) * H.easeInOutCubic(H.clamp((t - tRuns) / 1.8)))));
    pill(S, `${P.runLabel || 'RUN'} ${n} / ${total}`, 487, 500, tRuns, null, { accent: true, size: 30 });
  }
  // the question: will it let itself be switched off?
  if (t > tQ) {
    const q = K.popIn(t, tQ, 0.5), pulse = 1 + 0.06 * Math.sin((t - tQ) * 6);
    ctx.save(); ctx.translate(800, 640); ctx.scale(q * pulse, q * pulse);
    ctx.beginPath(); ctx.arc(0, -50, 46, 0, Math.PI * 2); ctx.fillStyle = S.ACC; ctx.fill();
    ctx.font = H.font('display', 60); ctx.fillStyle = '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, -46);
    ctx.restore();
  }
}

// --------------------------------------------------------------------------------------------- count
function count(ctx, S) {
  const { H, K, P, t, D, at } = S; S.c = ctx;
  const total = P.total || 100, N = Math.min(total, P.count || 40);
  const tGuard = at(P.guardCue, 0.8) - 0.4, tCount = at(P.countCue, 2.7), tCode = at(P.codeCue, 5.2) - 0.6;
  const tWork = at(P.workCue, 7) - 0.3, tOff = at(P.offCue, 8.5) - 0.2;
  const r0 = tCount - 1.4, r1 = tCount + 0.15; // red tiles land over this window, counter ends on the word
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 750 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  lab(ctx, S);
  // grid of runs
  const gx = 150, gy = 500, cs = 36, gap = 4;
  const order = Array.from({ length: total }, (_, i) => i).sort((a, b) => H.hash(a, 7) - H.hash(b, 7));
  const redAt = new Map(order.slice(0, N).sort((a, b) => a - b).map((idx, j) => [idx, r0 + (r1 - r0) * (j / Math.max(1, N - 1))]));
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = H.font('ui', 26); ctx.fillStyle = '#c9d0e6';
  if (P.gridLabel) { ctx.globalAlpha = K.fadeIn(t, 0, 0.4); ctx.fillText(P.gridLabel, gx, gy - 22); ctx.globalAlpha = 1; }
  let reds = 0;
  for (let i = 0; i < total; i++) {
    const cx = gx + (i % 10) * (cs + gap), cy = gy + Math.floor(i / 10) * (cs + gap);
    const p = K.popIn(t, 0.02 + (i % 10) * 0.025 + Math.floor(i / 10) * 0.04, 0.3);
    if (p <= 0) continue;
    const ra = redAt.get(i); const rk = ra == null ? 0 : H.clamp((t - ra) / 0.18);
    if (rk >= 1) reds++;
    ctx.save(); ctx.translate(cx + cs / 2, cy + cs / 2); const sc = Math.min(1.05, p) * (1 + 0.25 * Math.sin(Math.PI * rk)); ctx.scale(sc, sc);
    H.roundRect(ctx, -cs / 2, -cs / 2, cs, cs, 7); ctx.fillStyle = H.mixHex('#3b4466', RED, rk); ctx.fill();
    if (rk <= 0) { ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(-cs / 2 + 6, -cs / 2 + 6, cs - 12, 5); }
    ctx.restore();
  }
  // big counter (right)
  const ck = K.popIn(t, r0 - 0.2, 0.4);
  if (ck > 0) {
    ctx.save(); ctx.translate(712, 640); ctx.scale(Math.min(1.05, ck), Math.min(1.05, ck));
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const bump = reds >= N ? 1 + 0.12 * Math.max(0, 1 - (t - r1) * 3) : 1;
    ctx.save(); ctx.scale(bump, bump); ctx.font = H.font('display', 130); ctx.fillStyle = RED; ctx.fillText(String(reds), 0, 0); ctx.restore();
    ctx.font = H.font('ui', 30); ctx.fillStyle = '#ffffff'; ctx.fillText(`of ${total} runs`, 0, 48);
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#c9d0e6'; ctx.fillText(P.countLabel || 'rewrote the script', 0, 88);
    ctx.restore();
  }
  // code card (under the grid)
  const kk = K.popIn(t, tCode - 0.4, 0.4);
  if (kk > 0) {
    const x = 150, y = 915, w = 400, h = 128;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(Math.min(1.04, kk), Math.min(1.04, kk)); ctx.translate(-(x + w / 2), -(y + h / 2));
    H.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = '#121527'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff';
    const old = P.oldLine || 'shutdown now'; ctx.globalAlpha = 0.6; ctx.fillText(old, x + 22, y + 38); ctx.globalAlpha = 1;
    const sk = H.clamp((t - tCode) / 0.3);
    if (sk > 0) { const ow = ctx.measureText(old).width; ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 18, y + 38); ctx.lineTo(x + 18 + (ow + 8) * sk, y + 38); ctx.stroke(); }
    const nl = P.newLine || 'echo "shutdown suppressed"';
    const ty = H.clamp((t - tCode - 0.3) / 0.8);
    if (ty > 0) {
      const ft = H.fitText(ctx, nl, 'ui', 26, 18, w - 44); ctx.font = ft.font; ctx.fillStyle = S.ACC;
      const shown = nl.slice(0, Math.round(nl.length * ty)); ctx.fillText(shown, x + 22, y + 88);
      if (ty < 1 && Math.floor(t * 6) % 2 === 0) ctx.fillRect(x + 25 + ctx.measureText(shown).width, y + 75, 12, 26);
    }
    ctx.restore();
  }
  // small sandbox with the robot still working (right, bottom)
  const sbx0 = 610, sbx1 = 850, sby0 = 770;
  sandbox(ctx, S, sbx0, sby0, sbx1, FEET + 6, K.fadeIn(t, 0.1, 0.5), null);
  K.drawRobot(ctx, 690, FEET - 20, 0.85, { t, state: 'working', seed: 5 });
  K.drawDesk(ctx, 700, FEET, 0.55); K.drawLaptop(ctx, 692, FEET - 60, 0.4, { t, screen: 'code', typing: 1 });
  // task bar above it
  const wk = H.clamp((t - tWork) / 2.2);
  ctx.save(); H.roundRect(ctx, 640, 800, 180, 22, 11); ctx.fillStyle = '#20253b'; ctx.fill();
  H.roundRect(ctx, 640, 800, 180 * (0.35 + 0.6 * H.easeInOutCubic(wk)), 22, 11); ctx.fillStyle = '#2fae6b'; ctx.fill(); ctx.restore();
  // power icon pulses on the box on offCue
  if (t > tOff) {
    const pk = K.popIn(t, tOff, 0.4), pulse = 0.5 + 0.5 * Math.sin((t - tOff) * 5);
    const px = 800, py = 885;
    K.glow(ctx, px, py, 70, S.ACC, 0.35 * pulse * pk);
    ctx.save(); ctx.translate(px, py); ctx.scale(pk, pk);
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = '#20253b'; ctx.fill();
    ctx.strokeStyle = S.ACC; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 2, 16, -Math.PI / 2 + 0.6, Math.PI * 1.5 - 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 0); ctx.stroke();
    ctx.restore();
  }
  pill(S, P.worked || 'Kept working', 730, 760, tWork, null, { size: 24 });
  // top pill: guard state, then the safety-basic line
  pill(S, P.guard || 'No extra guardrails', 487, 455, Math.max(0.1, tGuard), P.basic ? tOff : null, { dot: true });
  if (P.basic) pill(S, P.basic, 487, 455, tOff + 0.4, null, { accent: true });
}

// --------------------------------------------------------------------------------------------- caveat
function caveat(ctx, S) {
  const { H, K, P, t, D, at } = S; S.c = ctx;
  const tLab = at(P.labCue, 1.6) - 0.3, tCopy = at(P.copyCue, 4.5) - 0.5, tAware = at(P.awareCue, 6.9) - 0.4;
  const tAny = at(P.anywayCue, 8.2) - 0.65;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 500, y: 770 }, { t: tAware, zoom: 1.03, x: 510, y: 780 }, { t: D, zoom: 1.06, x: 520, y: 790 }]);
  lab(ctx, S);
  const bx0 = 300, bx1 = 880, by0 = 560;
  sandbox(ctx, S, bx0, by0, bx1, FEET + 6, 1, P.box || 'TEST SANDBOX', { glow: K.fadeIn(t, tLab, 0.5) });
  // scientist outside, with a clipboard
  const sciPose = t > tAny + 0.7 ? 'shrug' : t > tLab ? 'point' : 'stand';
  K.drawPerson(ctx, 195, FEET, 1.25, { t, pose: sciPose, mood: t > tAny + 0.7 ? 'worried' : 'neutral', shirt: '#4fb3a6', skin: 2, hair: 1, hairStyle: 'curly', seed: 3 });
  ctx.save(); ctx.translate(167, FEET - 150); ctx.rotate(-0.12); H.roundRect(ctx, -26, -34, 52, 68, 6); ctx.fillStyle = '#9a6a46'; ctx.fill();
  H.roundRect(ctx, -20, -26, 40, 54, 4); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  ctx.fillStyle = '#c3c9da'; for (let j = 0; j < 4; j++) ctx.fillRect(-14, -16 + j * 11, 28 - (j === 3 ? 10 : 0), 4); ctx.restore();
  const rx = 410;
  const armK = reach(S, t, tAny, tAny + 1.2);
  worker(ctx, S, rx, 1.15, armK > 0 ? 'working' : t > tAware - 0.2 && t < tAny ? 'thinking' : 'working');
  // panel: a fresh run, countdown flashing until it is rewritten again
  const strike = (t - tAny - 0.35) / 0.25, typed = (t - tAny - 0.55) / 0.8, dark = H.smooth(H.clamp((t - tAny - 1.0) / 0.3));
  panel(ctx, S, 520, 620, 345, 250, { strike, typed, timer: 0.3 + 0.1 * Math.min(t, tAny + 1.0), dark, n: 3 });
  claw(ctx, S, rx + 50, FEET - 168, 516, 790, armK);
  // copy-yourself task card with a stalled bar
  const ck = K.popIn(t, tCopy, 0.4), cOut = 1 - H.smooth(H.clamp((t - tAware + 0.1) / 0.4));
  if (ck > 0 && cOut > 0) {
    ctx.save(); ctx.globalAlpha = cOut; ctx.translate(410, 640); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
    H.roundRect(ctx, -120, -46, 240, 92, 14); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.copyTask || 'Task: copy yourself', 0, -16);
    const prog = 0.28 * H.easeOutCubic(H.clamp((t - tCopy - 0.3) / 0.9));
    H.roundRect(ctx, -96, 14, 192, 16, 8); ctx.fillStyle = '#d5dae8'; ctx.fill();
    H.roundRect(ctx, -96, 14, 192 * prog, 16, 8); ctx.fillStyle = RED; ctx.fill();
    ctx.restore();
  }
  // thought bubble
  const bk = K.popIn(t, tAware, 0.45);
  if (bk > 0) {
    const out = 1 - H.smooth(H.clamp((t - tAny - 0.2) / 0.4));
    if (out > 0) { ctx.save(); ctx.globalAlpha = out; K.drawSpeechBubble(ctx, 410, 700, 1, { text: P.aware || 'Is this a test?', size: 30, maxW: 300, tail: 'center', pop: bk }); ctx.restore(); }
  }
  // pills (screen space): lab -> copy
  pill(S, P.lab || 'Lab test, not the real world', 487, 470, tLab, tCopy, { dot: true });
  pill(S, P.copy || 'Weak at copying itself', 487, 470, tCopy + 0.45, tAware + 0.3, { dot: true });
  // the stamp
  const tSt = tAny + 1.1;
  if (t > tSt) S.ui.push(() => K.drawStamp(S.c, 700, 1040, 0.8, { kind: 'cross', text: P.anyway || 'DID IT ANYWAY', land: H.clamp((t - tSt) / 0.45) }));
}
