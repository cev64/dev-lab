// Scene "pc-port" (full frame; 2026-11-29, a leaked console game gets an AI-assisted PC port). A console-only game gets an unofficial PC port built from leaked files with AI help.
// Generic shapes only: a chunky generic console, a game case whose cover is a neon gradient with a big "?", a PC
// monitor that plays a generic neon "crime city" driving game (palms, sunset, a pink car), file cards, a code-host
// window of repo tiles, a cartoon lawyer, a cartoon malware bug. No logos, no game art, no real people.
// Fits: leaked builds, fan ports / emulation / recompilation, takedowns of many copies, fake downloads with malware.
// modes:
//   hook     cold open: files already arc from the console over the kit robot into the PC monitor; the monitor flicks
//            on to the neon game by ~1.2 s and the `tag` pill ("Unofficial PC port") lands by ~1.6 s.
//   leak     console on a cabinet with `only` pill; PC monitor dark + crossed out; on leakCue the console shakes and a
//            LEAKED stamp lands while file cards spill out; claimCue: `build` pill with "?"; aiCue: the robot beams in,
//            files stream into the monitor which scrolls code, `ai` pill.
//   takedown code-host window (`site` text tab) with the `repo` card; copiesCue: fork tiles fill a grid; a lawyer with
//            a `who` pill walks in on whoCue, raises a notice on noticeCue; countCue: tiles grey out in a wave, panel
//            counts to `value` with `label`, TAKEDOWN stamp.
//   gap      timeline road console -> PC with `gapLabel` and a spinning clock, a person waiting; aiCue: the robot runs a
//            machine that turns a game case into code sheets (`codeLabel`), and the road shrinks.
//   race     three monitors on a long table booting with progress bars (`boot`); bootCue: the middle one shows the
//            game; fakeCue: a shady browser window with a blinking `fake` button and a cursor; malCue: a bug bursts out,
//            warning sign, `warn` pill.
//   caveat   empty lectern under a spotlight, "..." bubble, `nocomment` pill; quoteCue: a quote card (`context`, big
//            `quote` in accent, `by`) slides in and a gavel taps.
// params (beyond those named above): leaked ("LEAKED" stamp), removed ("REMOVED" stamp); text defaults are generic.
// Cue params are narration words (scene-relative timeOf), otherwise fractions of the scene.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {};
  const mode = P.mode || 'hook';
  const G = props(K, H, info);
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, G);
  else if (mode === 'leak') leak(ctx, t, info, H, K, P, G);
  else if (mode === 'takedown') takedown(ctx, t, info, H, K, P, G);
  else if (mode === 'gap') gap(ctx, t, info, H, K, P, G);
  else if (mode === 'race') race(ctx, t, info, H, K, P, G);
  else caveat(ctx, t, info, H, K, P, G);
  ctx.restore();
}

const cue = (info, w, d) => { const v = w ? info.timeOf(w) : null; return v != null ? v : d; };

// ---------------------------------------------------------------- hook
function hook(ctx, t, info, H, K, P, G) {
  const { clamp, lerp } = H, D = info.duration;
  K.camera(ctx, t, [{ t: 0, zoom: 1.06, x: 560, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: true });
  G.wallGlow(ctx, 720, 640, t);
  // left: cabinet + console + game case
  G.cabinet(ctx, 220, 1035, 1);
  G.console(ctx, 220, 900, 0.85, { t, on: 1 });
  G.gameCase(ctx, 220, 760, 0.95, { t, glow: 0.6 + 0.4 * Math.sin(t * 4) });
  // right: desk + monitor that flicks on
  K.drawDesk(ctx, 715, 1035, 1.15);
  const flick = t < 0.3 ? ((Math.floor(t * 26) + 1) % 2) : 1;
  G.monitor(ctx, 715, 909, 330, 220, { t, content: flick ? 'game' : 'off', glow: 0.6 + 0.4 * clamp(t / 0.6) });
  // robot in the middle, working, then happy
  K.drawRobot(ctx, 470, 1030, 1.25, { t, state: t < 1.6 ? 'working' : 'happy', seed: 3 });
  // files arc console -> over the robot -> monitor
  for (let i = 0; i < 7; i++) {
    const u = ((t * 0.9 + i / 7) % 1);
    const x = lerp(250, 690, u), y = 760 - Math.sin(u * Math.PI) * 300 + (u * 40);
    const a = Math.sin(u * Math.PI);
    G.file(ctx, x, y, 0.8, { rot: (u - 0.5) * 0.8, alpha: a, code: u > 0.5 });
  }
  const tp = K.popIn(t, 0.5, 0.4);
  if (tp > 0) K.drawLabel(ctx, 715, 600, tp, { text: P.tag || 'Unofficial PC port', size: 30, accent: true });
  if (t > 0.6) G.sparkles(ctx, 715, 690, t - 0.6, 190);
}

// ---------------------------------------------------------------- leak
function leak(ctx, t, info, H, K, P, G) {
  const { clamp, lerp, easeOutCubic } = H, D = info.duration;
  const onlyAt = cue(info, P.onlyCue, D * 0.15) - 0.2, leakAt = cue(info, P.leakCue, D * 0.32) - 0.15;
  const claimAt = cue(info, P.claimCue, D * 0.45) - 0.2, aiAt = cue(info, P.aiCue, D * 0.7) - 0.25;
  K.cameraShake(ctx, t, leakAt, 0.4, 9);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  G.wallGlow(ctx, 600, 680, t);
  // cabinet + console (shakes on leak)
  const sh = K.shake(t, leakAt, 0.5, 8);
  G.cabinet(ctx, 255, 1035, 1);
  G.console(ctx, 255 + sh, 900, 0.85, { t, on: 1, crack: clamp((t - leakAt) / 0.2) });
  G.gameCase(ctx, 255 + sh * 0.6, 760, 0.95, { t, glow: 0.5 });
  const op = K.popIn(t, Math.max(0.1, onlyAt), 0.4);
  if (op > 0) K.drawLabel(ctx, 240, 500, op, { text: P.only || 'Consoles only', size: 30, dot: true });
  // desk + monitor: dark + crossed until AI, then code then progress
  K.drawDesk(ctx, 600, 1035, 1.05);
  const codeOn = t > aiAt + 0.6;
  G.monitor(ctx, 600, 920, 290, 195, { t, content: codeOn ? 'code' : 'off', glow: codeOn ? 0.6 : 0, crossed: !codeOn ? 1 - clamp((t - aiAt) / 0.3) : 0 });
  // spilled files after the leak: burst out and settle into a pile, later stream to the monitor
  if (t > leakAt) {
    for (let i = 0; i < 9; i++) {
      const k = clamp((t - leakAt - i * 0.05) / 0.8), e = easeOutCubic(k);
      const tx = 140 + H.hash(i, 3) * 260, ty = 1010 - H.hash(i, 4) * 40;
      let x = lerp(255, tx, e), y = lerp(850, ty, e) - Math.sin(k * Math.PI) * (160 + 80 * H.hash(i, 5));
      let a = 1;
      if (t > aiAt + 0.3) { // stream into the monitor
        const u = clamp((t - aiAt - 0.3 - i * 0.12) / 0.7);
        x = lerp(x, 600, u); y = lerp(y, 820, u) - Math.sin(u * Math.PI) * 180; a = 1 - clamp((u - 0.85) / 0.15);
      }
      if (a > 0) G.file(ctx, x, y, 0.62, { rot: (H.hash(i, 6) - 0.5) * 1.2, alpha: a });
    }
    K.drawStamp(ctx, 285, 720, 0.8, { kind: 'cross', text: P.leaked || 'LEAKED', land: (t - leakAt) / 0.5 });
  }
  const cp = K.popIn(t, claimAt, 0.4);
  if (cp > 0) G.pillQ(ctx, 420, 600, cp, P.build || 'Claimed test build', t - claimAt);
  // robot beams in on the AI cue, then types
  if (t > aiAt) {
    const b = clamp((t - aiAt) / 0.5);
    G.beam(ctx, 830, 1030, 1 - clamp((t - aiAt - 0.5) / 0.4));
    ctx.save(); ctx.globalAlpha = b;
    K.drawRobot(ctx, 830, 1030, 1.1, { t, state: 'working', flip: true, seed: 5 });
    ctx.restore();
    const ap = K.popIn(t, aiAt + 0.2, 0.4);
    if (ap > 0) K.drawLabel(ctx, 640, 690, ap, { text: P.ai || 'AI coding tools', size: 30, accent: true });
  }
}

// ---------------------------------------------------------------- takedown
function takedown(ctx, t, info, H, K, P, G) {
  const { clamp, lerp, smooth, easeOutCubic } = H, D = info.duration;
  const whoAt = cue(info, P.whoCue, D * 0.1) - 0.2, noticeAt = cue(info, P.noticeCue, D * 0.3) - 0.2;
  const copiesAt = cue(info, P.copiesCue, D * 0.55) - 0.4, countAt = cue(info, P.countCue, D * 0.8) - 0.6;
  K.cameraShake(ctx, t, countAt + 0.9, 0.35, 8);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 480, y: 700 }]);
  K.world.office(ctx, { t, time: 'night' });
  // code-host window
  const X = 90, Y = 440, W = 660, Hh = 440;
  G.windowFrame(ctx, X, Y, W, Hh, P.site || 'Code host');
  // main repo card
  const mp = K.popIn(t, 0.1, 0.4);
  if (mp > 0) {
    ctx.save(); ctx.translate(X + W / 2, Y + 100); ctx.scale(mp, mp);
    G.repoTile(ctx, -230, -36, 460, 72, { label: P.repo || 'PC port project', big: true, dead: smooth((t - countAt - 0.2) / 0.4) });
    ctx.restore();
  }
  // fork tiles fill a grid from the copies cue
  const cols = 8, rows = 5, tw = 70, th = 44, gx = X + (W - cols * (tw + 8)) / 2 + 4, gy = Y + 170;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c;
    const p = K.popIn(t, copiesAt + i * 0.025, 0.3);
    if (p <= 0) continue;
    const dead = smooth((t - countAt - 0.25 - (c + r) * 0.06) / 0.25);
    ctx.save(); ctx.translate(gx + c * (tw + 8) + tw / 2, gy + r * (th + 10) + th / 2); ctx.scale(p, p);
    G.repoTile(ctx, -tw / 2, -th / 2, tw, th, { dead });
    ctx.restore();
  }
  // lawyer walks in from the right with the notice
  const w0 = Math.max(0.2, whoAt), w1 = w0 + 1.4;
  const wk = K.phase(t, w0, w1, (k) => clamp(k));
  const lx = lerp(1080, 815, wk);
  const raised = t >= noticeAt;
  K.drawBriefcase(ctx, lx + 64, 1040, 0.5);
  K.drawPerson(ctx, lx, 1035, 1.5, { t, walk: t > w0 && t < w1 ? t - w0 : null, pose: raised ? 'point' : 'stand', flip: true, mood: 'neutral', skin: 2, hair: 0, hairStyle: 'short', shirt: '#2b3048', talk: raised ? 0.4 * info.env : 0, seed: 11 });
  const wp = K.popIn(t, w0 + 0.3, 0.4);
  if (wp > 0) K.drawLabel(ctx, lx, 610, wp, { text: P.who || 'Publisher', size: 30, dot: true });
  const np = K.popIn(t, noticeAt, 0.45);
  if (np > 0) {
    const nx = lerp(lx - 30, 690, easeOutCubic(clamp((t - noticeAt) / 0.5))), ny = 1040 - 90 * clamp((t - countAt) / 0.4) + K.bob(t, 4, 0.5);
    ctx.save(); ctx.globalAlpha = 1 - clamp((t - countAt) / 0.35); ctx.translate(nx, ny); ctx.rotate(-0.08); ctx.scale(np, np);
    G.notice(ctx, 0, 0, 0.95, 'TAKEDOWN NOTICE');
    ctx.restore();
  }
  // count panel + stamp
  if (t > countAt) {
    const cp = K.popIn(t, countAt, 0.45);
    const v = K.countUp(P.value || 1000, t, countAt + 0.1, 0.9);
    ctx.save(); ctx.translate(X + W / 2, Y + 300); ctx.scale(cp, cp);
    G.panel(ctx, -250, -95, 500, 190);
    ctx.font = K.font.display(92); ctx.fillStyle = info.accent; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(v.toLocaleString('en-US'), 0, -22);
    ctx.font = H.font('ui', 30); ctx.fillStyle = '#ffffff';
    ctx.fillText(P.label || 'copies taken down', 0, 52);
    ctx.restore();
    K.drawStamp(ctx, X + W - 70, Y + 150, 0.62, { kind: 'cross', text: P.removed || 'REMOVED', land: (t - countAt - 0.9) / 0.5 });
  }
  // optional verbatim line from the notice, as a pill under the window
  if (P.quote) {
    const qAt = cue(info, P.quoteCue, D * 0.92) - 0.3, qp = K.popIn(t, qAt, 0.4);
    if (qp > 0) K.drawLabel(ctx, X + W / 2 - 30, Y + Hh + 76, qp, { text: P.quote, size: 30, accent: true });
  }
}

// ---------------------------------------------------------------- gap
function gap(ctx, t, info, H, K, P, G) {
  const { clamp, lerp, smooth, easeOutCubic } = H, D = info.duration;
  const gapAt = cue(info, P.gapCue, D * 0.25) - 0.5, aiAt = cue(info, P.aiCue, D * 0.55) - 0.25, codeAt = cue(info, P.codeCue, D * 0.85) - 0.6;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, floorY: 900 });
  // timeline road: console -> PC. Shrinks after the AI cue.
  const shrink = smooth((t - aiAt - 0.4) / 1.6);
  const L = 190, R = lerp(800, 600, shrink), RY = 640;
  const rp = clamp(t / 0.6);
  ctx.save(); ctx.globalAlpha = rp;
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(L, RY); ctx.lineTo(R, RY); ctx.stroke();
  // moving dashes
  ctx.setLineDash([18, 22]); ctx.lineDashOffset = -t * 60; ctx.strokeStyle = info.accent; ctx.lineWidth = 6;
  const fill = lerp(L, R, clamp((t - 0.3) / Math.max(1, gapAt + 1.5)));
  ctx.beginPath(); ctx.moveTo(L, RY); ctx.lineTo(fill, RY); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  // ends: console icon left, monitor icon right
  G.console(ctx, L, RY - 24, 0.62, { t, on: 1 });
  G.miniTag(ctx, L, RY + 50, P.console || 'Console', rp);
  G.monitor(ctx, R, RY + 8, 210, 140, { t, content: shrink > 0.6 ? 'game' : 'off', glow: shrink, stand: 0.6 });
  G.miniTag(ctx, R, RY + 50, P.pc || 'PC', rp);
  const gp = K.popIn(t, gapAt, 0.4);
  if (gp > 0) {
    K.drawLabel(ctx, (L + R) / 2, RY - 140, gp, { text: P.gapLabel || 'A year or more later', size: 30, dot: true });
    K.drawClock(ctx, (L + R) / 2 + 150, RY - 30, 0.6, { t, speed: shrink > 0 ? 40 : 6, shadow: false });
  }
  // the machine: a game case slides in, code sheets come out (after the AI cue)
  const mx = 500, my = 1000;
  const mp = K.popIn(t, aiAt - 0.1, 0.45);
  if (mp > 0) {
    ctx.save(); ctx.translate(mx, my); ctx.scale(mp, mp); ctx.translate(-mx, -my);
    G.machine(ctx, mx, my, t, t > aiAt + 0.3 ? 1 : 0);
    ctx.restore();
    K.drawRobot(ctx, 200, 1030, 1.05, { t, state: 'working', seed: 8 });
    // game case slides into the hopper, loop
    if (t > aiAt + 0.2) {
      const u = ((t - aiAt - 0.2) * 0.6) % 1;
      const x = lerp(330, mx, smooth(clamp(u / 0.6))), y = lerp(860, 800, smooth(clamp(u / 0.6))), a = 1 - clamp((u - 0.55) / 0.1);
      if (a > 0) { ctx.save(); ctx.globalAlpha = a; G.gameCase(ctx, x, y, 0.5, { t }); ctx.restore(); }
      for (let i = 0; i < 4; i++) {
        const k = ((t - aiAt - 0.6) * 0.6 + i / 4) % 1;
        if (t - aiAt - 0.6 < i / 4 / 0.6 || k < 0) continue;
        const sx = lerp(620, 860, easeOutCubic(k)), sy = 940 - Math.sin(k * Math.PI) * 90 + k * 40;
        G.codeSheet(ctx, sx, sy, 0.75, { rot: (k - 0.3) * 0.5, alpha: 1 - clamp((k - 0.8) / 0.2) });
      }
    }
    const cp = K.popIn(t, Math.max(aiAt + 0.6, codeAt), 0.4);
    if (cp > 0) K.drawLabel(ctx, 730, 860, cp, { text: P.codeLabel || 'Back into code', size: 30, accent: true });
    const ap = K.popIn(t, aiAt + 0.1, 0.4);
    if (ap > 0) K.drawLabel(ctx, 200, 760, ap, { text: P.ai || 'AI', size: 30, accent: true });
  } else {
    // before AI: a person waits by the PC end, tapping
    K.drawPerson(ctx, 470, 1035, 1.5, { t, pose: 'shrug', mood: 'worried', skin: 1, hair: 2, hairStyle: 'curly', shirt: 2, seed: 4 });
  }
}

// ---------------------------------------------------------------- race
function race(ctx, t, info, H, K, P, G) {
  const { clamp, lerp, smooth, easeOutCubic } = H, D = info.duration;
  const bootAt = cue(info, P.bootCue, D * 0.3) - 0.2, fakeAt = cue(info, P.fakeCue, D * 0.6) - 0.3, malAt = cue(info, P.malCue, D * 0.88) - 0.35;
  K.cameraShake(ctx, t, malAt, 0.35, 9);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: fakeAt, zoom: 1.04, x: 487, y: 720 }, { t: D, zoom: 1.06, x: 487, y: 700 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  const out = smooth((t - fakeAt) / 0.5);
  // three teams: monitors on a long table with progress bars
  ctx.save(); ctx.globalAlpha = 1 - 0.75 * out;
  G.table(ctx, 487, 1000, 860);
  const xs = [200, 487, 774], speeds = [0.07, 0.11, 0.05];
  xs.forEach((x, i) => {
    const prog = clamp(0.1 + t * speeds[i] + (i === 1 ? smooth((t - bootAt) / 0.6) : 0));
    const content = i === 1 && t > bootAt + 0.4 ? 'game' : 'boot';
    G.monitor(ctx, x, 880, 256, 176, { t, content, progress: prog, bootText: P.boot || 'Booting...', glow: content === 'game' ? 0.7 : 0.2 });
    K.drawPerson(ctx, x + (i === 2 ? 40 : -40), 1035, 1.15, { t, pose: i === 1 && t > bootAt + 0.5 ? 'cheer' : 'stand', mood: i === 1 && t > bootAt + 0.5 ? 'happy' : 'neutral', flip: i === 2, skin: [0, 3, 1][i], hair: [1, 0, 2][i], hairStyle: ['long', 'short', 'bun'][i], shirt: [0, 1, 3][i], look: i === 2 ? -0.6 : 0.6, seed: 20 + i });
  });
  ctx.restore();
  if (t > bootAt + 0.5 && out < 1) { ctx.save(); ctx.globalAlpha = 1 - out; G.sparkles(ctx, 487, 800, t - bootAt - 0.5, 150); ctx.restore(); }
  // shady download window
  if (t > fakeAt) {
    const wp = K.popIn(t, fakeAt, 0.45);
    ctx.save(); ctx.translate(487, 640); ctx.scale(wp, wp); ctx.translate(-487, -640);
    G.windowFrame(ctx, 140, 450, 694, 380, 'free-games-now.example', true);
    const blink = Math.floor(t * 4) % 2;
    const bx = 487, by = 660, bw = 520, bh = 120;
    const mal = smooth((t - malAt) / 0.3);
    H.roundRect(ctx, bx - bw / 2, by - bh / 2, bw, bh, 22); ctx.fillStyle = H.mixHex(blink ? '#2fbf5b' : '#26a04c', '#ff3b3b', mal); ctx.fill();
    ctx.font = K.font.display(44); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.fake || 'FREE DOWNLOAD', bx, by + 2);
    // little "100% SAFE!!" bait line
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffdd55'; ctx.fillText('100% SAFE!!', bx, 540);
    ctx.restore();
    // cursor moves to the button
    const ck = easeOutCubic(clamp((t - fakeAt - 0.4) / 1.0));
    const cx = lerp(820, 560, ck), cy = lerp(980, 690, ck) + (t > malAt - 0.2 && t < malAt ? 4 : 0);
    G.cursor(ctx, cx, cy);
    if (t > malAt) {
      // the bug bursts out and crawls down
      const bk = clamp((t - malAt) / 0.6);
      const bxx = lerp(487, 330, easeOutCubic(bk)), byy = lerp(660, 950, easeOutCubic(bk));
      G.bug(ctx, bxx, byy, 1.1, t);
      G.bug(ctx, lerp(487, 690, easeOutCubic(clamp((t - malAt - 0.2) / 0.6))), lerp(660, 980, easeOutCubic(clamp((t - malAt - 0.2) / 0.6))), 0.8, t + 0.3);
      K.drawWarning(ctx, 800, 600, 0.8, { pulse: 0.5 + 0.5 * Math.sin(t * 8) });
      const lp = K.popIn(t, malAt + 0.25, 0.4);
      if (lp > 0) K.drawLabel(ctx, 487, 900, lp, { text: P.warn || 'Fake downloads can carry malware', size: 30, dot: true });
    }
  }
}

// ---------------------------------------------------------------- caveat
function caveat(ctx, t, info, H, K, P, G) {
  const { clamp, lerp, smooth, easeOutCubic } = H, D = info.duration;
  const ncAt = cue(info, P.ncCue, D * 0.15) - 0.4, qAt = cue(info, P.quoteCue, D * 0.6) - 1.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 400, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#1f2342' });
  // spotlight on the empty lectern
  const q = smooth((t - qAt) / 0.5);
  const lx = lerp(487, 250, q);
  ctx.save(); ctx.globalAlpha = 0.5;
  const g = ctx.createRadialGradient(lx, 1000, 10, lx, 960, 330);
  g.addColorStop(0, 'rgba(255,245,200,0.55)'); g.addColorStop(1, 'rgba(255,245,200,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(lx - 40, 400); ctx.lineTo(lx + 40, 400); ctx.lineTo(lx + 230, 1040); ctx.lineTo(lx - 230, 1040); ctx.closePath(); ctx.fill();
  ctx.restore();
  K.drawLectern(ctx, lx, 1035, 1.15);
  // microphone
  ctx.strokeStyle = '#8a93a8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(lx + 30, 775); ctx.quadraticCurveTo(lx + 50, 730, lx + 30, 700); ctx.stroke();
  H.roundRect(ctx, lx + 18, 676, 26, 36, 12); ctx.fillStyle = '#2a2f45'; ctx.fill();
  // "..." bubble pulses
  const bp = K.popIn(t, 0.2, 0.4) * (1 - q);
  if (bp > 0) {
    ctx.save(); ctx.globalAlpha = 1 - q;
    K.drawSpeechBubble(ctx, lx + 40, 650, bp, { text: '. . .', size: 48, maxW: 220, tail: 'left' });
    ctx.restore();
  }
  const np = K.popIn(t, Math.max(0.15, ncAt), 0.4);
  if (np > 0) K.drawLabel(ctx, 487, 500, np, { text: P.nocomment || 'No comment', size: 30, dot: true });
  // quote card
  const cp = K.popIn(t, qAt, 0.5);
  if (cp > 0) {
    const X0 = 400, X1 = 900, Y0 = 560, Hc = 340;
    ctx.save(); ctx.translate(lerp(1100, 0, easeOutCubic(clamp((t - qAt) / 0.5))), 0);
    H.roundRect(ctx, X0, Y0, X1 - X0, Hc, 26); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.fillStyle = info.accent; H.roundRect(ctx, X0 + 28, Y0 + 30, 10, 34, 5); ctx.fill();
    ctx.font = K.font.display(80); ctx.fillStyle = '#c3cadd'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('“', X0 + 50, Y0 + 92);
    const ctxLines = H.wrap(ctx, P.context || '', 'ui', 26, X1 - X0 - 120);
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#3b4672';
    ctxLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, X0 + 100, Y0 + 56 + i * 32));
    const qk = clamp((t - qAt - 1.2) / 0.4);
    const fq = H.fitText(ctx, `\u201C${P.quote || 'Quote'}\u201D`, 'display', 64, 36, X1 - X0 - 70);
    ctx.font = fq.font; ctx.fillStyle = '#141829'; ctx.textAlign = 'left';
    ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * qk;
    ctx.fillText(fq.text, X0 + 32, Y0 + 200);
    ctx.restore();
    // underline in the accent
    ctx.fillStyle = info.accent; H.roundRect(ctx, X0 + 32, Y0 + 220, (X1 - X0 - 70) * easeOutCubic(qk), 10, 5); ctx.fill();
    const byLines = H.wrap(ctx, `— ${P.by || 'Name, role'}`, 'ui', 24, X1 - X0 - 64);
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#5a6488';
    byLines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, X0 + 32, Y0 + 275 + i * 30));
    ctx.restore();
  }
}

// ---------------------------------------------------------------- props (generic shapes only)
function props(K, H, info) {
  const { clamp, roundRect, rgba, mixHex } = H;
  const N = K.NEUTRAL, A = K.ACCENT, TAU = Math.PI * 2, ACC = info.accent;
  const rr = (ctx, x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (ctx, x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const fr = (v) => v - Math.floor(v);

  function wallGlow(ctx, x, y, t) {
    const g = ctx.createRadialGradient(x, y, 20, x, y, 520);
    g.addColorStop(0, `rgba(194,68,143,${0.22 + 0.04 * Math.sin(t * 2)})`); g.addColorStop(1, 'rgba(194,68,143,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 300, 1080, 900);
  }
  function cabinet(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 320);
    rr(ctx, -160, -135, 320, 135, 12, '#3a3150'); rr(ctx, -160, -135, 320, 18, 10, '#4a4066');
    rr(ctx, -140, -100, 130, 80, 8, '#2d2640'); rr(ctx, 10, -100, 130, 80, 8, '#2d2640');
    circle(ctx, -24, -60, 5, '#8a7fa8'); circle(ctx, 24, -60, 5, '#8a7fa8');
    ctx.restore();
  }
  function console_(ctx, x, y, s, o = {}) {
    const t = o.t || 0, on = o.on || 0, crack = o.crack || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 340);
    rr(ctx, -150, -112, 300, 108, 18, '#2c3150');
    rr(ctx, -150, -112, 300, 30, 16, '#3a4166');
    ctx.fillStyle = '#232741'; ctx.fillRect(40, -82, 110, 78);
    rr(ctx, -120, -70, 150, 14, 7, '#151827');
    rr(ctx, -128, -40, 34, 22, 6, '#3a4166'); rr(ctx, -84, -40, 34, 22, 6, '#3a4166');
    if (on > 0) K.glow(ctx, 104, -42, 50, ACC, 0.5 * on);
    circle(ctx, 104, -42, 16, '#3a4166'); circle(ctx, 104, -42, 8, on > 0 ? ACC : '#5a2b33');
    if (crack > 0) {
      ctx.strokeStyle = '#ffdf6b'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-20, -112); ctx.lineTo(-6, -84 * crack - 28 * (1 - crack)); ctx.lineTo(-30, -70 * crack); ctx.lineTo(-10, -40 * crack); ctx.stroke();
      K.glow(ctx, -14, -80, 70, '#ffdf6b', 0.4 * crack);
    }
    ctx.restore();
  }
  // generic game case (bottom-centre, ~150x200 at s=1): neon gradient cover with a big "?"
  function gameCase(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y + K.bob(t, 3, 0.6)); ctx.scale(s, s);
    if (o.glow) K.glow(ctx, 0, -100, 150, '#ff4fd8', 0.35 * o.glow);
    rr(ctx, -78, -206, 156, 206, 12, '#14182a');
    const g = ctx.createLinearGradient(0, -196, 0, -10);
    g.addColorStop(0, '#2a1858'); g.addColorStop(0.55, '#c2448f'); g.addColorStop(1, '#ffad66');
    roundRect(ctx, -68, -196, 136, 186, 8); ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = '#2a1650'; for (let i = 0; i < 6; i++) ctx.fillRect(-68 + i * 23, -60 - 40 * H.hash(i, 31), 19, 50 + 40 * H.hash(i, 31));
    ctx.font = K.font.display(110); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, -112);
    ctx.restore();
  }
  // PC monitor, bottom-centre at the stand foot (x, y); screen w x h. content off|game|code|boot
  function monitor(ctx, x, y, w, h, o = {}) {
    const t = o.t || 0, st = o.stand == null ? 1 : o.stand;
    const neck = 46 * st, sx = x - w / 2, sy = y - neck - h - 14;
    ctx.save();
    if (o.glow) K.glow(ctx, x, sy + h / 2, Math.max(w, h) * 0.9, '#ff6bd0', 0.3 * o.glow);
    rr(ctx, x - 50 * st, y - 12 * st, 100 * st, 12 * st, 5, N.darkS);
    rr(ctx, x - 12 * st, y - neck, 24 * st, neck, 4, N.dark);
    rr(ctx, sx - 12, sy - 12, w + 24, h + 26, 14, '#20243a');
    rr(ctx, sx, sy, w, h, 6, N.screen);
    const c = o.content || 'off';
    if (c === 'game') neonGame(ctx, H, sx, sy, w, h, t);
    else if (c === 'code') {
      ctx.save(); roundRect(ctx, sx, sy, w, h, 6); ctx.clip();
      const lh = h / 9;
      for (let i = 0; i < 12; i++) {
        const yy = sy + 10 + ((i * lh - t * 40) % (h + lh) + h + lh) % (h + lh) - lh / 2;
        const ind = (H.hash(i, 41) * 3 | 0) * 14;
        rr(ctx, sx + 14 + ind, yy, (w - 60 - ind) * (0.35 + 0.6 * H.hash(i, 42)), lh * 0.42, 3, i % 3 === 0 ? ACC : (i % 3 === 1 ? '#7f8cff' : '#c3cadd'));
      }
      ctx.restore();
    } else if (c === 'boot') {
      ctx.font = H.font('ui', Math.round(h * 0.15)); ctx.fillStyle = '#c3cadd'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.bootText || 'Booting...', x, sy + h * 0.38);
      rr(ctx, sx + 20, sy + h * 0.6, w - 40, h * 0.12, h * 0.06, '#2a2f45');
      rr(ctx, sx + 20, sy + h * 0.6, (w - 40) * clamp(o.progress || 0), h * 0.12, h * 0.06, ACC);
    }
    if (o.crossed) {
      ctx.save(); ctx.globalAlpha = o.crossed; ctx.strokeStyle = N.danger; ctx.lineWidth = 12; ctx.lineCap = 'round';
      const cx = x, cy = sy + h / 2, r = h * 0.3;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - r * 0.7, cy - r * 0.7); ctx.lineTo(cx + r * 0.7, cy + r * 0.7); ctx.stroke();
      ctx.font = H.font('ui', 26); ctx.fillStyle = '#c3cadd'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('PC', cx, cy);
      ctx.restore();
    }
    // screen sheen
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + w * 0.4, sy); ctx.lineTo(sx + w * 0.15, sy + h); ctx.lineTo(sx, sy + h); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function file(ctx, x, y, s, o = {}) {
    ctx.save(); ctx.globalAlpha *= o.alpha == null ? 1 : o.alpha; ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; roundRect(ctx, -44, -52, 96, 116, 10); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-48, -58); ctx.lineTo(24, -58); ctx.lineTo(48, -34); ctx.lineTo(48, 58); ctx.lineTo(-48, 58); ctx.closePath();
    ctx.fillStyle = o.code ? '#e9fbd0' : N.paper; ctx.fill();
    ctx.beginPath(); ctx.moveTo(24, -58); ctx.lineTo(24, -34); ctx.lineTo(48, -34); ctx.closePath(); ctx.fillStyle = N.paperS; ctx.fill();
    for (let i = 0; i < 4; i++) rr(ctx, -34, -24 + i * 18, 60 - 14 * H.hash(i, 51), 7, 3, o.code ? (i % 2 ? '#7f8cff' : '#5aa02c') : '#b9c1d6');
    rr(ctx, -34, -48, 34, 14, 4, '#ff4fd8');
    ctx.restore();
  }
  function codeSheet(ctx, x, y, s, o = {}) { file(ctx, x, y, s, { ...o, code: true }); }
  function sparkles(ctx, x, y, t, r) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU + t * 0.8, k = fr(t * 0.9 + i / 8), rad = r * (0.7 + 0.4 * k);
      ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI) * 0.9; ctx.translate(x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.6); ctx.rotate(t * 2 + i);
      ctx.fillStyle = ACC; ctx.beginPath();
      for (let j = 0; j < 4; j++) { const ang = j * Math.PI / 2; ctx.lineTo(Math.cos(ang) * 14, Math.sin(ang) * 14); ctx.lineTo(Math.cos(ang + Math.PI / 4) * 4, Math.sin(ang + Math.PI / 4) * 4); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
  }
  function pillQ(ctx, x, y, pop, text, dt) {
    K.drawLabel(ctx, x, y, pop, { text, size: 30, dot: true });
    ctx.save(); ctx.font = H.font('ui', 30); const w = ctx.measureText(text).width + 30 * 2.2;
    const q = K.popIn(dt, 0.3, 0.4);
    if (q > 0) {
      ctx.translate(x + w / 2 + 6, y - 60); ctx.scale(q, q); ctx.rotate(0.15 * Math.sin(dt * 3));
      circle(ctx, 0, 0, 30, ACC); ctx.font = K.font.display(40); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 2);
    }
    ctx.restore();
  }
  function beam(ctx, x, y, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.5 * a;
    const g = ctx.createLinearGradient(0, 420, 0, y); g.addColorStop(0, 'rgba(196,255,58,0)'); g.addColorStop(1, rgba(ACC, 0.8));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 50, 420); ctx.lineTo(x + 50, 420); ctx.lineTo(x + 110, y); ctx.lineTo(x - 110, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function windowFrame(ctx, x, y, w, h, title, shady) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; roundRect(ctx, x + 8, y + 12, w, h, 18); ctx.fill();
    rr(ctx, x, y, w, h, 18, shady ? '#2a1838' : '#171b2e');
    rr(ctx, x, y, w, 54, 18, shady ? '#3b2250' : '#262b45'); ctx.fillStyle = shady ? '#3b2250' : '#262b45'; ctx.fillRect(x, y + 30, w, 24);
    ['#ff6b5e', '#ffcc33', '#4fb3a6'].forEach((c, i) => circle(ctx, x + 30 + i * 26, y + 27, 8, c));
    rr(ctx, x + 120, y + 12, Math.min(w - 150, 360), 30, 15, shady ? '#4a2c62' : '#323858');
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#e6e9f5'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(title, x + 138, y + 28);
  }
  function repoTile(ctx, x, y, w, h, o = {}) {
    const dead = o.dead || 0;
    rr(ctx, x, y, w, h, 10, mixHex('#2e3557', '#1a1d2c', dead));
    ctx.strokeStyle = rgba(mixHex(ACC, '#ff6b5e', dead), 0.7 * (1 - dead * 0.5)); ctx.lineWidth = 2; roundRect(ctx, x, y, w, h, 10); ctx.stroke();
    if (o.big) {
      // folder glyph + label
      rr(ctx, x + 18, y + 18, 44, 34, 6, mixHex(ACC, '#555b70', dead));
      ctx.font = H.font('ui', 30); ctx.fillStyle = mixHex('#ffffff', '#6b7290', dead); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(o.label || 'Project', x + 80, y + h / 2 + 1);
    } else {
      rr(ctx, x + 8, y + 10, 18, 14, 3, mixHex(ACC, '#555b70', dead));
      rr(ctx, x + 32, y + 12, w - 42, 8, 4, mixHex('#9aa6d0', '#3a3f55', dead));
      rr(ctx, x + 8, y + 30, w - 30, 6, 3, mixHex('#5f6a94', '#30344a', dead));
    }
    if (dead > 0.05) {
      ctx.save(); ctx.globalAlpha = dead; ctx.strokeStyle = N.danger; ctx.lineWidth = o.big ? 7 : 4; ctx.lineCap = 'round';
      const cx = x + w - (o.big ? 40 : w / 2), cy = y + h / 2, r = o.big ? 18 : 12;
      ctx.beginPath(); ctx.moveTo(cx - r, cy - r); ctx.lineTo(cx + r, cy + r); ctx.moveTo(cx + r, cy - r); ctx.lineTo(cx - r, cy + r); ctx.stroke();
      ctx.restore();
    }
  }
  function notice(ctx, x, y, s, title) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; roundRect(ctx, -112, -282, 236, 280, 12); ctx.fill();
    rr(ctx, -120, -290, 236, 280, 12, '#f2f4fa');
    const words = title.split(' '), mid = Math.ceil(words.length / 2);
    ctx.font = K.font.display(32); ctx.fillStyle = '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(words.slice(0, mid).join(' '), -2, -244); ctx.fillText(words.slice(mid).join(' '), -2, -206);
    for (let i = 0; i < 5; i++) rr(ctx, -92, -170 + i * 22, 180 - (i === 4 ? 70 : 14 * H.hash(i, 9)), 8, 4, '#c3cadd');
    circle(ctx, 70, -50, 22, '#ff6b5e'); circle(ctx, 70, -50, 14, '#ff9a90');
    ctx.restore();
  }
  function panel(ctx, x, y, w, h) {
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; roundRect(ctx, x + 6, y + 10, w, h, 24); ctx.fill();
    rr(ctx, x, y, w, h, 24, 'rgba(14,16,30,0.96)');
    ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 3; roundRect(ctx, x, y, w, h, 24); ctx.stroke();
  }
  function miniTag(ctx, x, y, text, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.font = H.font('ui', 28); ctx.fillStyle = '#e6e9f5'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y); ctx.restore();
  }
  function machine(ctx, x, y, t, on) {
    ctx.save(); ctx.translate(x, y);
    K.shadow(ctx, 0, 0, 300);
    // hopper
    ctx.beginPath(); ctx.moveTo(-90, -250); ctx.lineTo(10, -250); ctx.lineTo(-10, -190); ctx.lineTo(-70, -190); ctx.closePath(); ctx.fillStyle = '#4a5280'; ctx.fill();
    rr(ctx, -130, -190, 260, 190, 22, '#3a4166'); rr(ctx, -130, -190, 260, 34, 18, '#4a5280');
    // gears
    for (let i = 0; i < 2; i++) {
      const gx = -50 + i * 70, gy = -100, r = 30, rot = (on ? t * 3 : 0) * (i ? -1 : 1);
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(rot);
      ctx.fillStyle = i ? '#9aa6d0' : ACC;
      for (let k = 0; k < 8; k++) { ctx.save(); ctx.rotate(k * TAU / 8); ctx.fillRect(-6, -r - 8, 12, 14); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); circle(ctx, 0, 0, 10, '#3a4166');
      ctx.restore();
    }
    // output slot + lights
    rr(ctx, 110, -110, 30, 70, 8, '#20243a');
    for (let i = 0; i < 3; i++) circle(ctx, -90 + i * 26, -30, 7, on && Math.floor(t * 4 + i) % 3 === 0 ? ACC : '#2a2f45');
    ctx.restore();
  }
  function table(ctx, x, y, w) {
    K.shadow(ctx, x, y + 35, w + 40);
    rr(ctx, x - w / 2, y - 12, w, 22, 8, N.darkL); rr(ctx, x - w / 2 + 20, y + 10, 16, 26, 4, N.darkS); rr(ctx, x + w / 2 - 36, y + 10, 16, 26, 4, N.darkS);
  }
  function cursor(ctx, x, y) {
    ctx.save(); ctx.translate(x, y); ctx.scale(1.6, 1.6);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.lineTo(9, 26); ctx.lineTo(16, 40); ctx.lineTo(22, 37); ctx.lineTo(15, 24); ctx.lineTo(26, 24); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#141829'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();
  }
  function bug(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 40, 120);
    ctx.strokeStyle = '#3a0f14'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) for (const side of [-1, 1]) {
      const w = Math.sin(t * 14 + i * 2 + (side > 0 ? 1 : 0)) * 8;
      ctx.beginPath(); ctx.moveTo(side * 30, -10 + i * 20); ctx.lineTo(side * 62, -20 + i * 26 + w); ctx.lineTo(side * 74, -4 + i * 28 + w); ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(0, 10, 44, 52, 0, 0, TAU); ctx.fillStyle = '#e8434f'; ctx.fill();
    ctx.strokeStyle = '#8d1c26'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 60); ctx.stroke();
    circle(ctx, -18, 0, 9, '#8d1c26'); circle(ctx, 20, 24, 8, '#8d1c26'); circle(ctx, -14, 34, 6, '#8d1c26');
    circle(ctx, 0, -46, 26, '#3a0f14');
    circle(ctx, -10, -50, 7, '#ffffff'); circle(ctx, 10, -50, 7, '#ffffff'); circle(ctx, -9, -49, 3.5, '#141829'); circle(ctx, 11, -49, 3.5, '#141829');
    ctx.strokeStyle = '#3a0f14'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-8, -68); ctx.quadraticCurveTo(-20, -96, -34, -96); ctx.moveTo(8, -68); ctx.quadraticCurveTo(20, -96, 34, -96); ctx.stroke();
    ctx.restore();
  }
  return { wallGlow, cabinet, console: console_, gameCase, monitor, file, codeSheet, sparkles, pillQ, beam, windowFrame, repoTile, notice, panel, miniTag, machine, table, cursor, bug };
}

// Generic neon "crime city" driving game in rect (x, y, w, h) (copied from scenes/file-dig.js, no notes/alarm).
function neonGame(ctx, H, x, y, w, h, t) {
  const { roundRect } = H, fr = (v) => v - Math.floor(v);
  ctx.save(); roundRect(ctx, x, y, w, h, 6); ctx.clip();
  const hy = y + h * 0.58;
  const g = ctx.createLinearGradient(0, y, 0, hy);
  g.addColorStop(0, '#2a1858'); g.addColorStop(0.6, '#c2448f'); g.addColorStop(1, '#ffad66');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, hy - y);
  const sx = x + w * 0.5, sr = h * 0.25;
  const sg = ctx.createLinearGradient(0, hy - sr * 1.6, 0, hy);
  sg.addColorStop(0, '#ffe36b'); sg.addColorStop(1, '#ff5fa2');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, hy - sr * 0.25, sr, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#c2448f'; for (let i = 0; i < 4; i++) ctx.fillRect(sx - sr, hy - sr * 0.25 - 8 - i * 16, sr * 2, 3 + i * 0.8);
  ctx.fillStyle = '#2a1650';
  for (let i = 0; i < 14; i++) { const bw = w / 14, bh = h * (0.08 + 0.22 * H.hash(i, 11)); ctx.fillRect(x + i * bw, hy - bh, bw - 4, bh); }
  ctx.fillStyle = 'rgba(255,220,140,0.7)';
  for (let i = 0; i < 14; i++) for (let r = 0; r < 3; r++) if (H.hash(i * 7 + r, 12) > 0.6) ctx.fillRect(x + i * (w / 14) + 8, hy - 14 - r * 16, 6, 7);
  ctx.fillStyle = '#1a0f33'; ctx.fillRect(x, hy, w, y + h - hy);
  ctx.strokeStyle = 'rgba(255,79,216,0.55)'; ctx.lineWidth = 2;
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(sx + i * 12, hy); ctx.lineTo(sx + i * w * 0.16, y + h); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { const u = fr(i / 6 + t * 0.6), yy = hy + (y + h - hy) * u * u; ctx.globalAlpha = 0.3 + 0.7 * u; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.moveTo(sx - 14, hy); ctx.lineTo(sx + 14, hy); ctx.lineTo(sx + w * 0.3, y + h); ctx.lineTo(sx - w * 0.3, y + h); ctx.closePath(); ctx.fillStyle = '#2b2245'; ctx.fill();
  for (let i = 0; i < 5; i++) { const u = fr(i / 5 + t * 0.9), yy = hy + (y + h - hy) * u * u, ww = 2 + 9 * u * u; ctx.fillStyle = '#ffe36b'; ctx.fillRect(sx - ww / 2, yy, ww, 3 + 22 * u * u); }
  const palm = (px, py, sc, side) => {
    const sw = Math.sin(t * 1.5 + px) * 0.06;
    ctx.save(); ctx.translate(px, py); ctx.scale(sc, sc); ctx.rotate(sw * side);
    ctx.strokeStyle = '#1a0f33'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10 * side, -60, 4 * side, -120); ctx.stroke();
    ctx.fillStyle = '#1a0f33';
    for (let k = 0; k < 6; k++) { ctx.save(); ctx.translate(4 * side, -120); ctx.rotate(-Math.PI + k * (Math.PI / 5) + sw); ctx.beginPath(); ctx.ellipse(34, 0, 38, 8, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    ctx.restore();
  };
  palm(x + w * 0.1, y + h * 0.95, h / 300, 1); palm(x + w * 0.9, y + h * 0.95, h / 300, -1);
  const cy = y + h * 0.9 + Math.sin(t * 9) * 2, cw = w * 0.2;
  ctx.fillStyle = '#ff3d9a'; roundRect(ctx, sx - cw / 2, cy - cw * 0.34, cw, cw * 0.3, 10); ctx.fill();
  ctx.fillStyle = '#ff7ac0'; roundRect(ctx, sx - cw * 0.32, cy - cw * 0.5, cw * 0.64, cw * 0.2, 10); ctx.fill();
  ctx.fillStyle = '#ffe36b'; roundRect(ctx, sx - cw * 0.44, cy - cw * 0.26, cw * 0.14, cw * 0.07, 3); ctx.fill(); roundRect(ctx, sx + cw * 0.3, cy - cw * 0.26, cw * 0.14, cw * 0.07, 3); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; for (let yy = y; yy < y + h; yy += 6) ctx.fillRect(x, yy, w, 2);
  ctx.restore();
}
