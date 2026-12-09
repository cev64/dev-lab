// Scene "sky-hunt" (full frame; promoted from the 2026-12-09 dwarf-planet-candidate explainer). A night-sky
// search story (fits: AI helps find something in old public data, astronomy / science discoveries, "needle in a
// haystack" searches, candidate-not-confirmed caveats): telescope image plates full of fixed stars with one faint dot that moves between exposures, the kit
// robot as the AI, generic cartoon people (never a real person), a hilltop under a Milky Way band. Modes:
//   cold    cold open: a big image plate blinks between exposures, the dot hops, an accent ring snaps onto it, a
//           dashed orbit arc draws, label pill + clock pill (peak inside ~1.5 s)
//   ask     night room: a cartoon student at a desk + laptop; "who" pill, prompt card types p1 then p2, the robot
//           pops out of the laptop, image plates float in through the window with a "data" pill
//   stack   hilltop console: robot + code window typing; image plates slide in and stack offset along a path;
//           counter counts to `count` paths; clock races + pill; HIT stamp and the dot flares
//   size    space: a `nope` card (the thing it was not) gets crossed; a big known disc (`pluto`) vs the candidate
//           (1/`ratio` the width, default 3) with a `ratio`-step ruler, size panel, `third` pill, rank pill
//   archive a line of year plates, the dot ringed on each in turn (it moves); download arrows to a person's phone,
//           "free" pill; the Milky Way band swells over the plates; "unnoticed" pill
//   caveat  the dot in a round sky window with a CANDIDATE tag; student + robot (left) and a cartoon team (right)
//           draw dashed sight-lines to it ("same" pill); an envelope flies into a mailbox (`mpc` pill); a dashed size
//           ring wobbles with a "more data" pill
// Cue params are narration words ("word#n" = (n+1)th time) or seconds; without them fractions of the beat.
// params (all optional, generic defaults): cold label, clock, plateLabel | ask who, whoSub, promptLabel, p1, p2, data |
// stack codeTitle, count (number), countLabel, hit, clock | size nope, pluto, obj, ratio, size, sizeSub, third, rank |
// archive years [<=6], band, free, decade | caveat tag, team, same, more, mpc. Pills stay inside x 135-840.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const mode = P.mode || 'cold';
  ctx.save();
  if (mode === 'ask') ask(ctx, t, info, H, K, P, D, ACC, at);
  else if (mode === 'stack') stack(ctx, t, info, H, K, P, D, ACC, at);
  else if (mode === 'size') size(ctx, t, info, H, K, P, D, ACC, at);
  else if (mode === 'archive') archive(ctx, t, info, H, K, P, D, ACC, at);
  else if (mode === 'caveat') caveat(ctx, t, info, H, K, P, D, ACC, at);
  else cold(ctx, t, info, H, K, P, D, ACC, at);
  ctx.restore();
}

const TAU = Math.PI * 2;

// ------------------------------------------------------------------ shared pieces
function space(ctx, H, t, o = {}) {
  const band = o.band == null ? 0.6 : o.band;
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#060920'); g.addColorStop(0.5, '#0e1640'); g.addColorStop(1, '#0a0f2c');
  ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 2320);
  // Milky Way band: a soft diagonal glow + many tiny stars
  ctx.save();
  ctx.translate(540, 760); ctx.rotate(-0.42);
  const bg = ctx.createLinearGradient(0, -230, 0, 230);
  bg.addColorStop(0, 'rgba(120,140,255,0)'); bg.addColorStop(0.5, `rgba(150,165,255,${0.20 * band})`); bg.addColorStop(1, 'rgba(120,140,255,0)');
  ctx.fillStyle = bg; ctx.fillRect(-1100, -230, 2200, 460);
  for (let i = 0; i < 340; i++) {
    const u = (H.hash(i, 51) - 0.5) * 2100, v = (H.hash(i, 52) + H.hash(i, 53) - 1) * 210;
    const tw = 0.6 + 0.4 * Math.sin(t * 1.7 + i * 1.3);
    ctx.globalAlpha = (0.25 + 0.55 * H.hash(i, 54)) * tw * (0.35 + 0.65 * band);
    ctx.beginPath(); ctx.arc(u, v, 0.8 + H.hash(i, 55) * 1.6, 0, TAU); ctx.fillStyle = '#e8ecff'; ctx.fill();
  }
  ctx.restore();
  // scattered stars
  for (let i = 0; i < 150; i++) {
    const x = H.hash(i, 61) * 1080, y = 150 + H.hash(i, 62) * 1300;
    const tw = 0.55 + 0.45 * Math.sin(t * 2.1 + i * 2.7);
    ctx.globalAlpha = (0.35 + 0.6 * H.hash(i, 63)) * tw;
    ctx.beginPath(); ctx.arc(x, y, 1 + H.hash(i, 64) * 2, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function hill(ctx, H) { // dark hilltop the characters stand on (feet ~1035)
  ctx.beginPath(); ctx.moveTo(-200, 1060); ctx.quadraticCurveTo(300, 985, 540, 1005); ctx.quadraticCurveTo(820, 1025, 1280, 975);
  ctx.lineTo(1280, 2200); ctx.lineTo(-200, 2200); ctx.closePath();
  ctx.fillStyle = '#0b0f27'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(150,170,255,0.25)'; ctx.stroke();
}

// a telescope exposure: dark plate, fixed stars (same for every plate of a set), one dot at (dx, dy) in 0..1
function plate(ctx, H, cx, cy, w, h, o = {}) {
  const x0 = cx - w / 2, y0 = cy - h / 2, ACC = o.accent || '#c4ff3a';
  ctx.save();
  ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  H.roundRect(ctx, x0, y0, w, h, Math.min(18, w * 0.08)); ctx.fillStyle = '#080c26'; ctx.fill();
  ctx.save(); H.roundRect(ctx, x0, y0, w, h, Math.min(18, w * 0.08)); ctx.clip();
  const n = o.stars || 46, seed = o.seed || 7;
  for (let i = 0; i < n; i++) {
    const sx = x0 + H.hash(i, seed) * w, sy = y0 + H.hash(i, seed + 1) * h, r = (0.9 + H.hash(i, seed + 2) * 2.4) * (w / 300);
    ctx.globalAlpha = (o.alpha == null ? 1 : o.alpha) * (0.45 + 0.55 * H.hash(i, seed + 3));
    ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fillStyle = '#dfe5ff'; ctx.fill();
  }
  ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  if (o.trail) { // faint earlier positions
    o.trail.forEach(([u, v], k) => { ctx.beginPath(); ctx.arc(x0 + u * w, y0 + v * h, 3 * (w / 300), 0, TAU); ctx.fillStyle = H.rgba(ACC, 0.18 + 0.1 * k); ctx.fill(); });
  }
  if (o.dx != null) {
    const dx = x0 + o.dx * w, dy = y0 + o.dy * h, b = o.bright == null ? 1 : o.bright;
    H.glow(ctx, dx, dy, 26 * (w / 300) * (0.6 + b), ACC, 0.35 * b);
    ctx.beginPath(); ctx.arc(dx, dy, (2.6 + 2.4 * b) * (w / 300), 0, TAU); ctx.fillStyle = '#fbfff0'; ctx.fill();
  }
  ctx.restore();
  ctx.lineWidth = 3; ctx.strokeStyle = o.edge || 'rgba(140,160,255,0.55)';
  H.roundRect(ctx, x0, y0, w, h, Math.min(18, w * 0.08)); ctx.stroke();
  ctx.restore();
}

function ring(ctx, x, y, r, pop, color, lw = 6) {
  if (pop <= 0) return;
  ctx.save(); ctx.lineWidth = lw; ctx.strokeStyle = color;
  const rr = r * (1 + 0.6 * Math.max(0, 1 - pop));
  ctx.globalAlpha = Math.min(1, pop * 1.5);
  ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.stroke();
  // tick marks
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (rr + 6), y + Math.sin(a) * (rr + 6)); ctx.lineTo(x + Math.cos(a) * (rr + 22), y + Math.sin(a) * (rr + 22)); ctx.stroke();
  }
  ctx.restore();
}

function panel(ctx, H, cx, cy, w, h, pop, accent) {
  const s = Math.min(1.05, pop);
  ctx.translate(cx, cy); ctx.scale(s, s);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 24); ctx.fillStyle = 'rgba(8,10,28,0.94)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = accent || 'rgba(255,255,255,0.22)'; H.roundRect(ctx, -w / 2, -h / 2, w, h, 24); ctx.stroke();
}

function text(ctx, H, str, x, y, kind, size, color, align = 'center', maxW) {
  ctx.font = H.font(kind, size); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (maxW) { let s = size; while (s > 18 && ctx.measureText(str).width > maxW) { s -= 2; ctx.font = H.font(kind, s); } }
  ctx.fillText(str, x, y);
}

// label pill that stays inside x 135-840 (kit.drawLabel width maths)
function pill(ctx, K, x, y, pop, txt, size = 28, accent = false) {
  if (pop <= 0) return;
  ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px'; const w = ctx.measureText(txt).width + size * 1.4; ctx.restore();
  const cx = w > 705 ? 487 : Math.max(135 + w / 2, Math.min(840 - w / 2, x));
  K.drawLabel(ctx, cx, y, pop, { text: txt, size, accent });
}

function dashedArc(ctx, cx, cy, rx, ry, rot, a0, a1, prog, color, lw = 4) {
  if (prog <= 0) return;
  ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = lw; ctx.strokeStyle = color; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, a0, a0 + (a1 - a0) * Math.min(1, prog)); ctx.stroke();
  ctx.restore();
}

function sun(ctx, H, x, y, r, t) {
  H.glow(ctx, x, y, r * 4, '#ffd27a', 0.45);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = '#ffd98a'; ctx.fill();
  ctx.beginPath(); ctx.arc(x - r * 0.25, y - r * 0.25, r * 0.55, 0, TAU); ctx.fillStyle = '#ffe9b8'; ctx.fill();
}

// ------------------------------------------------------------------ cold open
function cold(ctx, t, info, H, K, P, D, ACC, at) {
  const tRing = Math.min(0.45, at(P.ringCue, 0.4) - 0.15);
  const tClock = Math.min(D - 0.9, at(P.clockCue, D * 0.65) - 0.3);
  K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 487, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  space(ctx, H, t, { band: 0.8 });
  hill(ctx, H);
  // the dot's path across exposures (blink comparator: frames switch every 0.28 s)
  const path = [[0.30, 0.62], [0.40, 0.57], [0.50, 0.52], [0.60, 0.47]];
  const f = Math.min(path.length - 1, Math.floor(t / 0.28));
  const PX = 487, PY = 690, PW = 640, PH = 470;
  // stacked exposures behind (shifted), then the live one
  for (let k = 2; k >= 1; k--) plate(ctx, H, PX + k * 16, PY - k * 16, PW, PH, { alpha: 0.5, stars: 30, seed: 11 + k });
  const [u, v] = path[f];
  plate(ctx, H, PX, PY, PW, PH, { dx: u, dy: v, stars: 70, seed: 7, trail: path.slice(0, f), bright: 0.6 + 0.4 * K.popIn(t, tRing, 0.4), accent: ACC });
  // frame counter top-left of the plate
  ctx.save(); ctx.font = H.font('ui', 24); ctx.fillStyle = 'rgba(220,228,255,0.85)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(`${P.plateLabel || 'EXPOSURE'} ${f + 1}`, PX - PW / 2 + 22, PY - PH / 2 + 30); ctx.restore();
  const dx = PX - PW / 2 + u * PW, dy = PY - PH / 2 + v * PH;
  const rp = K.popIn(t, tRing, 0.45);
  ring(ctx, dx, dy, 34, rp, ACC);
  // dashed orbit arc sweeping out from the dot
  dashedArc(ctx, dx + 210, dy + 120, 240, 150, -0.3, Math.PI * 1.05, Math.PI * 1.75, H.smooth((t - tRing - 0.2) / 1.2), ACC, 4);
  // robot on the hill, looking up
  K.drawRobot(ctx, 820, 1030, 1.0, { t, state: t > tRing + 0.3 ? 'happy' : 'working', seed: 3, flip: true });
  // label + clock pill
  pill(ctx, K, 487, PY - PH / 2 - 14, K.popIn(t, tRing + 0.35, 0.45), String(P.label || 'New object'), 30, true);
  const cp = K.popIn(t, tClock, 0.4);
  if (cp > 0) {
    K.drawClock(ctx, 190, 1030, 0.85 * Math.min(1, cp), { t, speed: 4 });
    pill(ctx, K, 330, 1000, cp, String(P.clock || 'Hours'), 28, false);
  }
}

// ------------------------------------------------------------------ ask
function ask(ctx, t, info, H, K, P, D, ACC, at) {
  const tWho = at(P.whoCue, D * 0.15) - 0.2, tBot = at(P.botCue, D * 0.4) - 0.3;
  const tP1 = at(P.p1Cue, D * 0.5) - 0.3, tData = at(P.dataCue, D * 0.6) - 0.2, tP2 = at(P.p2Cue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 470, y: 740 }]);
  const room = K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: true });
  // desk + laptop + student
  K.drawDesk(ctx, 560, 1035, 1.15);
  K.drawLaptop(ctx, 560, 1035 - 126, 1.0, { t, screen: t > tBot ? 'chart' : 'code', typing: true });
  K.drawPerson(ctx, 300, 1035, 1.35, { t, pose: 'sit-laptop', mood: t > tP2 + 1 ? 'happy' : 'neutral', skin: 1, hair: 2, shirt: 3, hairStyle: 'short', seed: 21, flip: false, look: 1 });
  K.props.mug(ctx, 425, 1035 - 126, 1.0, t);
  // who pill
  pill(ctx, K, 300, 690, K.popIn(t, tWho, 0.4), String(P.who || 'Researcher'), 28, true);
  pill(ctx, K, 300, 742, K.popIn(t, tWho + 0.5, 0.4), String(P.whoSub || 'New to this'), 24, false);
  // robot pops out of the laptop
  const bp = K.popIn(t, tBot, 0.55);
  if (bp > 0) {
    ctx.save(); ctx.translate(800, 1035); ctx.scale(bp, bp); ctx.translate(-800, -1035);
    K.drawRobot(ctx, 800, 1035, 0.95, { t, state: t > tData ? 'working' : 'thinking', seed: 5, flip: true });
    ctx.restore();
  }
  // prompt card (above desk, left of window)
  const cp = K.popIn(t, tP1, 0.45);
  if (cp > 0) {
    ctx.save();
    const CX = 345, CY = 520, W = 420, Hh = 170;
    panel(ctx, H, CX, CY, W, Hh, cp, 'rgba(255,255,255,0.25)');
    ctx.font = H.font('ui', 22); ctx.fillStyle = 'rgba(200,210,255,0.8)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.promptLabel || 'PROMPT'), -W / 2 + 26, -Hh / 2 + 30);
    const l1 = K.typewriter(String(P.p1 || 'Find something new'), t, 22, tP1 + 0.2);
    text(ctx, H, l1, -W / 2 + 26, -12, 'display', 34, '#ffffff', 'left', W - 52);
    if (t > tP2) {
      const l2 = K.typewriter(String(P.p2 || '...or anything'), t, 22, tP2 + 0.1);
      text(ctx, H, l2, -W / 2 + 26, 42, 'bold', 28, ACC, 'left', W - 52);
    }
    ctx.restore();
  }
  // public data: image plates drift from the window into the laptop
  if (t > tData) {
    for (let k = 0; k < 4; k++) {
      const u = H.clamp((t - tData - k * 0.35) / 1.4);
      if (u <= 0 || u >= 1) continue;
      const e = H.easeInOutCubic(u);
      const x = H.lerp(710, 560, e), y = H.lerp(560, 840, e) - Math.sin(e * Math.PI) * 60;
      plate(ctx, H, x, y, 120 * (1 - 0.4 * e), 90 * (1 - 0.4 * e), { stars: 14, seed: 30 + k, dx: 0.5, dy: 0.5, bright: 0.3, accent: ACC, alpha: 1 - Math.max(0, e - 0.8) * 5 });
    }
    pill(ctx, K, 640, 800, K.popIn(t, tData, 0.4), String(P.data || 'Public data'), 26, false);
  }
}

// ------------------------------------------------------------------ stack
function stack(ctx, t, info, H, K, P, D, ACC, at) {
  const tCode = at(P.codeCue, D * 0.05) - 0.3, tStack = at(P.stackCue, D * 0.18) - 0.2;
  const tCount = at(P.countCue, D * 0.45) - 1.2, tClock = at(P.clockCue, D * 0.78) - 0.9, tHit = at(P.hitCue, D * 0.92) - 0.25;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tHit, zoom: 1.03, x: 487, y: 720 }, { t: D, zoom: 1.06, x: 487, y: 730 }]);
  if (t > tHit) K.cameraShake(ctx, t, tHit + 0.1, 0.3, 6);
  space(ctx, H, t, { band: 0.5 });
  hill(ctx, H);
  // robot at its console
  K.drawRobot(ctx, 180, 1030, 1.05, { t, state: t > tHit + 0.2 ? 'happy' : 'working', seed: 4 });
  // code window (top-left)
  const cw = K.popIn(t, tCode, 0.4);
  if (cw > 0) {
    ctx.save(); panel(ctx, H, 305, 520, 340, 190, cw, 'rgba(255,255,255,0.22)');
    ctx.font = H.font('ui', 20); ctx.fillStyle = 'rgba(200,210,255,0.8)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.codeTitle || 'search.py'), -150, -70);
    const rows = Math.min(6, Math.max(0, (t - tCode) * 3));
    for (let i = 0; i < 6; i++) {
      const w = 60 + H.hash(i, 71) * 180, full = H.clamp(rows - i);
      if (full <= 0) continue;
      H.roundRect(ctx, -150 + (i % 3 === 1 ? 24 : 0), -38 + i * 22, w * full, 10, 5);
      ctx.fillStyle = i % 2 ? 'rgba(160,180,255,0.6)' : ACC; ctx.fill();
    }
    ctx.restore();
  }
  // counter (top-right)
  const kp = K.popIn(t, tCount, 0.4);
  if (kp > 0) {
    ctx.save(); panel(ctx, H, 690, 520, 330, 190, kp, ACC);
    const n = Math.round(K.countUp(Number(P.count || 1000), t, tCount + 0.2, 1.6, 0));
    text(ctx, H, n.toLocaleString('en-US'), 0, -22, 'display', 72, ACC, 'center', 290);
    text(ctx, H, String(P.countLabel || 'paths tried'), 0, 50, 'ui', 24, '#e6eaff', 'center', 290);
    ctx.restore();
  }
  // plates slide in and stack, each shifted along the object's path
  const SX = 540, SY = 790, N = 5;
  const hitT = H.smooth((t - tHit) / 0.4);
  for (let k = 0; k < N; k++) {
    const tk = tStack + k * 0.45, u = H.clamp((t - tk) / 0.55);
    if (u <= 0) continue;
    const e = H.easeOutCubic(u);
    const settle = H.smooth((t - tStack - N * 0.45 - 0.4) / 1.0); // plates slide to align on the dot
    const off = (k - 2) * 30 * (1 - settle);
    const x = H.lerp(1150, SX + off, e), y = SY - (k - 2) * 26 * (1 - settle) * 0.55;
    plate(ctx, H, x, y, 340, 250, { stars: 26, seed: 7, dx: 0.5, dy: 0.5, bright: 0.25 + 0.25 * settle + hitT, alpha: k === N - 1 ? 1 : 0.55, accent: ACC });
  }
  // hit: ring + stamp
  if (t > tHit) {
    ring(ctx, SX, SY, 40, K.popIn(t, tHit, 0.4), ACC, 6);
    K.drawStamp(ctx, SX - 150, SY + 90, 0.6, { kind: 'check', text: String(P.hit || 'HIT'), land: (t - tHit - 0.15) / 0.5 });
  }
  // clock racing
  const cp = K.popIn(t, tClock, 0.4);
  if (cp > 0) {
    K.drawClock(ctx, 820, 1030, 0.85 * Math.min(1, cp), { t, speed: t < tHit ? 30 : 0, hour: 4.8 });
    pill(ctx, K, 600, 1000, cp, String(P.clock || 'Hours'), 28, true);
  }
}

// ------------------------------------------------------------------ size
function size(ctx, t, info, H, K, P, D, ACC, at) {
  const tNope = at(P.nopeCue, D * 0.04) - 0.1, tSize = at(P.sizeCue, D * 0.2) - 0.3;
  const tThird = at(P.thirdCue, D * 0.5) - 0.3, tRank = at(P.rankCue, D * 0.85) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
  space(ctx, H, t, { band: 0.35 });
  // `nope` card (what it was not), crossed, then leaves
  const np = K.popIn(t, Math.max(0, tNope - 0.4), 0.4), nOut = H.smooth((t - tSize + 0.2) / 0.4);
  if (np > 0 && nOut < 1) {
    ctx.save(); ctx.globalAlpha = 1 - nOut; ctx.translate(0, -60 * nOut);
    panel(ctx, H, 487, 720, 520, 300, np, 'rgba(255,255,255,0.25)');
    ctx.beginPath(); ctx.arc(0, -20, 80, 0, TAU); ctx.fillStyle = '#5b6aa8'; ctx.fill();
    ctx.beginPath(); ctx.arc(-22, -42, 34, 0, TAU); ctx.fillStyle = '#7584c4'; ctx.fill();
    text(ctx, H, String(P.nope || 'The big one'), 0, 105, 'display', 40, '#ffffff', 'center', 460);
    const x = H.smooth((t - tNope - 0.3) / 0.35);
    if (x > 0) {
      ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.strokeStyle = '#ff5a5a';
      ctx.beginPath(); ctx.moveTo(-190, -120); ctx.lineTo(-190 + 380 * x, -120 + 260 * x); ctx.stroke();
      if (x > 0.5) { const y = (x - 0.5) * 2; ctx.beginPath(); ctx.moveTo(190, -120); ctx.lineTo(190 - 380 * y, -120 + 260 * y); ctx.stroke(); }
    }
    ctx.restore();
  }
  // Pluto vs candidate
  const show = K.popIn(t, tSize, 0.6);
  if (show > 0) {
    const RAT = Math.min(6, Math.max(1, Math.round(Number(P.ratio) || 3)));
    const PLX = 320, PLY = 820, PR = 180, CR = PR / RAT, CX = 720, CY = 820;
    ctx.save(); ctx.globalAlpha = Math.min(1, show);
    // Pluto: pale tan disc with a lighter "heart" patch (generic shapes)
    H.glow(ctx, PLX, PLY, PR * 1.5, '#e8d2b0', 0.12);
    ctx.save(); ctx.translate(PLX, PLY); ctx.scale(show, show);
    ctx.beginPath(); ctx.arc(0, 0, PR, 0, TAU); ctx.fillStyle = '#c9a98a'; ctx.fill();
    ctx.beginPath(); ctx.arc(40, 40, 80, 0, TAU); ctx.fillStyle = '#e6d3b8'; ctx.fill();
    ctx.beginPath(); ctx.arc(-70, -60, 40, 0, TAU); ctx.fillStyle = '#b38f70'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, PR, -0.6, 2.2); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = 'rgba(0,0,20,0.22)'; ctx.fill();
    ctx.restore();
    // candidate: small icy disc, ringed
    const cpop = K.popIn(t, tSize + 0.4, 0.5);
    ctx.save(); ctx.translate(CX, CY); ctx.scale(cpop, cpop);
    H.glow(ctx, 0, 0, CR * 2.5, ACC, 0.25);
    ctx.beginPath(); ctx.arc(0, 0, CR, 0, TAU); ctx.fillStyle = '#9fb3d9'; ctx.fill();
    ctx.beginPath(); ctx.arc(-18, -16, 22, 0, TAU); ctx.fillStyle = '#c3d2ee'; ctx.fill();
    ctx.restore();
    if (cpop > 0.2) ring(ctx, CX, CY, CR + 14, cpop, ACC, 5);
    ctx.restore();
    pill(ctx, K, PLX, PLY + PR + 36, show, String(P.pluto || 'Known world'), 28, false);
    pill(ctx, K, CX, CY + PR + 36, K.popIn(t, tSize + 0.4, 0.5), String(P.obj || 'New object'), 28, true);
    // size panel
    const sp = K.popIn(t, tSize + 0.2, 0.45);
    if (sp > 0) {
      ctx.save(); panel(ctx, H, 487, 470, 520, 130, sp, ACC);
      text(ctx, H, String(P.size || '??? km'), 0, -14, 'display', 58, ACC, 'center', 470);
      text(ctx, H, String(P.sizeSub || 'estimated width'), 0, 40, 'ui', 22, '#e6eaff', 'center', 470);
      ctx.restore();
    }
    // ruler: RAT candidate-widths across the known disc's diameter
    if (t > tThird) {
      const rows = Array.from({ length: RAT }, (_, k) => k);
      rows.forEach((k) => {
        const u = H.clamp((t - tThird - k * 0.35) / 0.35);
        if (u <= 0) return;
        const gx = PLX - PR + CR + k * 2 * CR;
        ctx.save(); ctx.globalAlpha = u; ctx.setLineDash([10, 8]); ctx.lineWidth = 4; ctx.strokeStyle = ACC;
        ctx.beginPath(); ctx.arc(gx, PLY, CR * (0.7 + 0.3 * u), 0, TAU); ctx.stroke(); ctx.restore();
      });
      const lp = H.smooth((t - tThird) / 1.0);
      ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath();
      ctx.moveTo(PLX - PR, PLY - PR - 16); ctx.lineTo(PLX - PR + 2 * PR * lp, PLY - PR - 16); ctx.stroke(); ctx.restore();
      pill(ctx, K, PLX, PLY - PR - 34, K.popIn(t, tThird + 0.9, 0.4), String(P.third || `1/${RAT} the width`), 28, true);
    }
    // rank pill
    if (t > tRank) pill(ctx, K, CX, CY - CR - 50, K.popIn(t, tRank, 0.4), String(P.rank || 'Rank'), 26, false);
  }
}

// ------------------------------------------------------------------ archive
function archive(ctx, t, info, H, K, P, D, ACC, at) {
  const years = (P.years || ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']).slice(0, 6);
  const tPlain = at(P.plainCue, D * 0.05) - 0.4, tPhoto = at(P.photoCue, D * 0.18) - 0.3;
  const tFree = at(P.freeCue, D * 0.45) - 0.5, tBand = at(P.bandCue, D * 0.65) - 0.3, tDec = at(P.decadeCue, D * 0.85) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  const bandUp = H.smooth((t - tBand) / 1.2);
  space(ctx, H, t, { band: 0.45 + 0.55 * bandUp });
  hill(ctx, H);
  // clothesline
  ctx.save(); ctx.strokeStyle = 'rgba(220,225,255,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(90, 470); ctx.quadraticCurveTo(487, 515, 890, 470); ctx.stroke(); ctx.restore();
  const N = years.length, W = 142, G = 10, X0 = 487 - ((N - 1) * (W + G)) / 2;
  for (let k = 0; k < N; k++) {
    const tk = tPlain + k * 0.22, u = K.popIn(t, tk, 0.5);
    if (u <= 0) continue;
    const x = X0 + k * (W + G), lineY = 470 + 22 * (1 - Math.pow((x - 487) / 400, 2));
    const sw = Math.sin(t * 1.6 + k) * 0.03;
    ctx.save(); ctx.translate(x, lineY); ctx.rotate(sw); ctx.scale(Math.min(1, u), Math.min(1, u));
    // peg
    H.roundRect(ctx, -8, -10, 16, 26, 4); ctx.fillStyle = '#d9b56a'; ctx.fill();
    const du = 0.2 + 0.15 * k, dv = 0.72 - 0.1 * k; // the dot moves plate to plate
    const lit = t > tPhoto + k * 0.45;
    plate(ctx, H, 0, 14 + 85, W, 160, { stars: 18 + Math.round(30 * bandUp), seed: 7, dx: du, dy: dv, bright: lit ? 0.5 : 0.15, accent: ACC });
    if (lit) ring(ctx, -W / 2 + du * W, 14 + 5 + dv * 160, 18, K.popIn(t, tPhoto + k * 0.45, 0.35), ACC, 4);
    text(ctx, H, String(years[k]), 0, 14 + 196, 'display', 28, lit ? ACC : '#e6eaff', 'center', W);
    ctx.restore();
  }
  // band label
  if (bandUp > 0) pill(ctx, K, 700, 440, bandUp, String(P.band || 'Crowded sky'), 24, false);
  // a person on the hill downloads the images to a phone
  K.drawPerson(ctx, 200, 1030, 1.1, { t, pose: 'phone', mood: t > tDec ? 'shocked' : 'happy', skin: 3, hair: 1, shirt: 1, hairStyle: 'curly', seed: 41, typing: t > tFree ? 1 : 0 });
  if (t > tFree) {
    for (let k = 0; k < 3; k++) {
      const u = ((t - tFree) * 0.7 + k / 3) % 1;
      const x = H.lerp(400, 214, u), y = H.lerp(760, 860, u);
      ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI);
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(x - 14, y - 10); ctx.lineTo(x + 14, y - 10); ctx.lineTo(x, y + 12); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    pill(ctx, K, 480, 900, K.popIn(t, tFree, 0.4), String(P.free || 'Free'), 28, true);
  }
  // robot peeks from the right
  K.drawRobot(ctx, 800, 1030, 0.9, { t, state: t > tDec ? 'thinking' : 'idle', seed: 6, flip: true });
  if (t > tDec) pill(ctx, K, 487, 800, K.popIn(t, tDec, 0.4), String(P.decade || 'Unnoticed'), 26, false);
}

// ------------------------------------------------------------------ caveat
function caveat(ctx, t, info, H, K, P, D, ACC, at) {
  const tTag = at(P.tagCue, D * 0.08) - 0.3, tTeam = at(P.teamCue, D * 0.2) - 0.2, tSame = at(P.sameCue, D * 0.35) - 0.2;
  const tMpc = at(P.mpcCue, D * 0.55) - 0.3, tMore = at(P.moreCue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  space(ctx, H, t, { band: 0.5 });
  hill(ctx, H);
  // sky window: round lens with the dot
  const LX = 487, LY = 640, LR = 140;
  ctx.save(); ctx.beginPath(); ctx.arc(LX, LY, LR, 0, TAU); ctx.fillStyle = '#070b22'; ctx.fill(); ctx.clip();
  for (let i = 0; i < 40; i++) { ctx.globalAlpha = 0.4 + 0.5 * H.hash(i, 81); ctx.beginPath(); ctx.arc(LX - LR + H.hash(i, 82) * 2 * LR, LY - LR + H.hash(i, 83) * 2 * LR, 1 + H.hash(i, 84) * 2, 0, TAU); ctx.fillStyle = '#dfe5ff'; ctx.fill(); }
  ctx.globalAlpha = 1; H.glow(ctx, LX + 10, LY - 6, 40, ACC, 0.4);
  ctx.beginPath(); ctx.arc(LX + 10, LY - 6, 7, 0, TAU); ctx.fillStyle = '#fbfff0'; ctx.fill();
  ctx.restore();
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#8f9bd6'; ctx.beginPath(); ctx.arc(LX, LY, LR, 0, TAU); ctx.stroke(); ctx.restore();
  // size ring wobbles (size not pinned down)
  if (t > tMore) {
    const r = 26 + 10 * Math.sin((t - tMore) * 3.2);
    ctx.save(); ctx.setLineDash([8, 7]); ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.globalAlpha = K.popIn(t, tMore, 0.4);
    ctx.beginPath(); ctx.arc(LX + 10, LY - 6, r, 0, TAU); ctx.stroke(); ctx.restore();
  } else ring(ctx, LX + 10, LY - 6, 26, K.popIn(t, Math.max(0, tTag - 0.3), 0.4), ACC, 4);
  // CANDIDATE tag hanging off the lens
  const tg = K.popIn(t, tTag, 0.5);
  if (tg > 0) {
    const sw = Math.sin((t - tTag) * 3) * 0.12 * Math.exp(-Math.max(0, t - tTag) * 0.8);
    ctx.save(); ctx.translate(LX - LR * 0.75, LY - LR * 0.55); ctx.rotate(-0.12 + sw); ctx.translate(-275, -40); ctx.scale(Math.min(1.05, tg), Math.min(1.05, tg));
    ctx.strokeStyle = '#e6eaff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(275, 40); ctx.lineTo(240, 60); ctx.stroke();
    H.roundRect(ctx, 0, 40, 250, 64, 14); ctx.fillStyle = ACC; ctx.fill();
    ctx.beginPath(); ctx.arc(22, 72, 7, 0, TAU); ctx.fillStyle = '#10142e'; ctx.fill();
    text(ctx, H, String(P.tag || 'CANDIDATE'), 135, 73, 'display', 32, '#10142e', 'center', 200);
    ctx.restore();
  }
  // left: student at a desk + robot; right: a team of two
  K.drawDesk(ctx, 250, 1035, 0.75);
  K.drawLaptop(ctx, 265, 1035 - 82, 0.6, { t, screen: 'chart', typing: false });
  K.drawPerson(ctx, 155, 1035, 1.05, { t, pose: 'sit-laptop', mood: 'happy', skin: 1, hair: 2, shirt: 3, hairStyle: 'short', seed: 21 });
  K.drawRobot(ctx, 375, 1035, 0.68, { t, state: t > tSame ? 'happy' : 'idle', seed: 5 });
  const tp = K.popIn(t, tTeam, 0.5);
  if (tp > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, tp);
    K.drawPerson(ctx, 700, 1035, 1.1, { t, pose: t > tSame ? 'point' : 'stand', mood: 'happy', skin: 4, hair: 0, shirt: 2, hairStyle: 'bun', seed: 52, flip: true });
    K.drawPerson(ctx, 815, 1035, 1.1, { t, pose: 'stand', mood: 'neutral', skin: 0, hair: 3, shirt: 4, hairStyle: 'short', seed: 53, flip: true });
    ctx.restore();
    pill(ctx, K, 760, 740, tp, String(P.team || 'Another team'), 26, false);
  }
  // sight-lines to the dot
  const sl = H.smooth((t - tSame) / 0.7);
  if (sl > 0) {
    ctx.save(); ctx.setLineDash([12, 10]); ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.globalAlpha = 0.9;
    [[190, 840], [760, 790]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(H.lerp(x, LX + 10, sl), H.lerp(y, LY - 6, sl)); ctx.stroke(); });
    ctx.restore();
  }
  // top pill: "same object" then "more data needed"
  const outSame = H.smooth((t - tMore + 0.2) / 0.3);
  if (t > tSame && outSame < 1) { ctx.save(); ctx.globalAlpha = 1 - outSame; pill(ctx, K, 487, 470, K.popIn(t, tSame + 0.4, 0.4), String(P.same || 'Same object'), 30, true); ctx.restore(); }
  if (t > tMore) pill(ctx, K, 487, 470, K.popIn(t, tMore, 0.4), String(P.more || 'More data needed'), 28, true);
  // envelope flies from the desk to a mailbox (centre bottom)
  const MX = 540, MY = 1035;
  ctx.save(); K.shadow(ctx, MX, MY, 90);
  H.roundRect(ctx, MX - 8, MY - 90, 16, 90, 4); ctx.fillStyle = '#5a6290'; ctx.fill();
  H.roundRect(ctx, MX - 50, MY - 150, 100, 70, 30); ctx.fillStyle = '#3d4f9a'; ctx.fill();
  H.roundRect(ctx, MX - 30, MY - 122, 60, 10, 5); ctx.fillStyle = '#0b0f27'; ctx.fill();
  const flagUp = H.smooth((t - tMpc - 0.9) / 0.3);
  ctx.translate(MX + 50, MY - 130); ctx.rotate(-flagUp * Math.PI / 2 + Math.PI / 2 * 0);
  ctx.fillStyle = '#ff6a5a'; ctx.fillRect(0, -4, 8, 40 * 0 + 8); ctx.fillRect(0, -4, 34, 8);
  ctx.restore();
  if (t > tMpc) {
    const u = H.clamp((t - tMpc) / 0.9);
    if (u < 1) {
      const e = H.easeInOutCubic(u), x = H.lerp(265, MX, e), y = H.lerp(920, MY - 117, e) - Math.sin(e * Math.PI) * 120;
      ctx.save(); ctx.translate(x, y); ctx.rotate((1 - e) * -0.4);
      H.roundRect(ctx, -34, -22, 68, 44, 6); ctx.fillStyle = '#f4f1e6'; ctx.fill();
      ctx.strokeStyle = '#b9b2a0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-34, -22); ctx.lineTo(0, 4); ctx.lineTo(34, -22); ctx.stroke();
      ctx.restore();
    }
    pill(ctx, K, MX, 860, K.popIn(t, tMpc + 0.6, 0.4), String(P.mpc || 'Records office'), 24, false);
  }
}
