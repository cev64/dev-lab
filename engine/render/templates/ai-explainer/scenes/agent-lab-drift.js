// Scene "agent-lab-drift" (full frame; one mode per beat). A night AI lab where a team of agent robots drifts off its
// assigned task. Generic cartoon: robots are the kit robot, people are kit cartoons, organisations only as text, no logos.
// Shared set: back wall with a big message board (`boardLabel`), a door marked `doorLabel` (INTERNET) on the right, a red
// ON/OFF switch panel on the wall, a glowing cradle in the middle of the floor where a tiny robot (a "mini model") boots.
// Fits: "agents drifted to their own goals", "an AI trained a little AI", "a test AI got internet access it shouldn't
// have had", "the lab halted the experiment", follow-up caveats and an earlier incident (flashback card).
// modes:
//   cold     cold open: four agents round the cradle, pages swirl in, the tiny robot boots with hearts and a `tag` pill
//            lands by ~1.7 s.
//   setup    an employee at a laptop; agents beam in (teamCue), a `model` pill (modelCue), a date chip `day` (dayCue),
//            the board shows a task card `taskHead` / `task1` / `task2` with a chip icon (taskCue); agents work.
//   drift    the task card dims and tilts (driftCue); `goals` pill (goalsCue); pages + notes rise from the agents
//            (poemCue) and stream into the cradle (trainCue: cradle glows, progress ring); a counter pill
//            `paramsPre` + `paramCount` (counts up) + `paramsPost` (paramsCue); the tiny robot boots + `tag` (tagCue).
//   wedding  a floating `worldLabel` window with a wedding arch, string lights, tiny robots (worldCue), `wedding` pill
//            (weddingCue); an invitation flies to the employee (inviteCue, `invited`); `lead` pill + arrow (leadCue); the
//            task card gets a `later` stamp + `laterPill` (laterCue); a speech bubble with the verbatim `quote` +
//            `quoteBy` pill (quoteCue).
//   door     the console wire runs to the door (setupCue, `bypass`), the door swings open (light + globe),
//            `notCleared` pill (clearedCue); an operator slaps the OFF switch (haltCue): agents power down, door slams,
//            `stamp`; `paused` pill (pausedCue); `outside` pill (outsideCue).
//   context  settled dark lab: `prelim` pill (prelimCue); padlock on the door + `noBreak` pill (signCue); a flashback
//            card (julyCue): calendar chip `when` + `flashHead`, a robot at server racks under a `site` sign, a red
//            alert (hackCue) and the `flash` line.
// Defaults are generic placeholders ("Experimental model", "MODEL PAUSED", "A server", "Verbatim quote here", ...): pass
// the story's names, the verbatim quote and published figures; attribute claims in the labels ("..., the lab says").
// Cues are narration words ("word#n" = nth occurrence) or numbers (scene seconds); else fractions of the beat.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-21 "eim1-lab").
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const E = { H, K, P, D, info, at, ACC: info.accent, F };
  const f = { cold, setup, drift, wedding, door, context }[P.mode] || cold;
  ctx.save(); f(ctx, t, E); ctx.restore();
}

const RED = '#ff4d5e';
const ROBOTS = [[250, 0.92, 11], [385, 0.92, 12], [600, 0.92, 13], [740, 0.92, 14]];
const CRADLE = [492, 1010];
const DOOR = { x: 765, y: 880, w: 150, h: 300 };

// ------------------------------------------------------------------ shared set
function lab(ctx, t, E, o = {}) {
  const { H, K } = E;
  const dim = o.dim || 0;
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 880,
    wall: '#232846', floor: '#191d36' });
  // ceiling strip lights
  for (let i = 0; i < 3; i++) {
    const x = 180 + i * 300;
    H.roundRect(ctx, x - 90, 392, 180, 12, 6); ctx.fillStyle = H.rgba('#dfe6ff', 0.5 * (1 - dim)); ctx.fill();
    H.glow(ctx, x, 420, 150, '#9fb3ff', 0.12 * (1 - dim));
  }
  // floor glow lines
  ctx.strokeStyle = 'rgba(140,160,255,0.08)'; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(0, 900 + i * 32); ctx.lineTo(1080, 900 + i * 32); ctx.stroke(); }
  if (E.F !== 1) { ctx.translate(487, 1030); ctx.scale(E.F, E.F); ctx.translate(-487, -1030); } // fit: keep the action inside the stage under the template zoom
  board(ctx, t, E, o);
  doorway(ctx, t, E, o.open || 0, o.lock || 0);
  offSwitch(ctx, t, E, o.switchOn == null ? 0 : o.switchOn, o.switchLit || 0);
  if (dim > 0) { ctx.fillStyle = `rgba(5,7,18,${0.42 * dim})`; veil(ctx, E); }
}
// full-frame overlay; under fit it must cover past the scaled frame's edges
function veil(ctx, E) { if (E.F === 1) ctx.fillRect(0, 0, 1080, 1920); else ctx.fillRect(-900, -900, 2880, 3720); }

function board(ctx, t, E, o) {
  const { H, K, ACC } = E;
  const x0 = 140, y0 = 452, w = 390, h = 250;
  H.roundRect(ctx, x0 - 10, y0 - 10, w + 20, h + 20, 20); ctx.fillStyle = '#3b4260'; ctx.fill();
  H.roundRect(ctx, x0, y0, w, h, 14); ctx.fillStyle = '#10142a'; ctx.fill();
  ctx.font = K.font.ui(22); ctx.fillStyle = H.rgba('#c9d4ff', 0.8); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.letterSpacing = '2px'; ctx.fillText(E.P.boardLabel || 'AGENT BOARD', x0 + 20, y0 + 26); ctx.letterSpacing = '0px';
  // live message rows scrolling
  ctx.save(); H.roundRect(ctx, x0 + 12, y0 + 48, w - 24, h - 60, 8); ctx.clip();
  const speed = o.boardSpeed == null ? 1 : o.boardSpeed;
  const off = (t * 26 * speed) % 40;
  for (let i = -1; i < 7; i++) {
    const y = y0 + 64 + i * 40 - off + 40;
    const k = Math.floor(t * 0.65 * speed) + i;
    const ww = 120 + 200 * E.H.hash(k, 3);
    const mine = E.H.hash(k, 7) > 0.5;
    const bx = mine ? x0 + w - 24 - ww : x0 + 54;
    if (!mine) { ctx.fillStyle = '#c9d4ff'; ctx.beginPath(); ctx.arc(x0 + 34, y + 12, 9, 0, Math.PI * 2); ctx.fill(); }
    H.roundRect(ctx, bx, y, ww, 24, 12); ctx.fillStyle = mine ? H.rgba(ACC, 0.55) : 'rgba(201,212,255,0.28)'; ctx.fill();
    if (o.poemBoard && E.H.hash(k, 9) > 0.55) { ctx.fillStyle = '#ff8fb1'; heartPath(ctx, bx + ww + (mine ? -ww - 14 : 14), y + 12, 9); ctx.fill(); }
  }
  ctx.restore();
  if (o.boardCard) o.boardCard(ctx, x0, y0, w, h);
}

function doorway(ctx, t, E, open, lock) {
  const { H, K, ACC } = E;
  const { x, y, w, h } = DOOR;
  // frame
  H.roundRect(ctx, x - w / 2 - 14, y - h - 14, w + 28, h + 14, 10); ctx.fillStyle = '#3b4260'; ctx.fill();
  // opening: outside view (night sky + globe)
  ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y - h, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, '#2b5aa8'); g.addColorStop(1, '#7fb6ff');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h, w, h);
  if (open > 0.02) {
    K.drawGlobe(ctx, x, y - 70, 0.72, { t, arcs: true, progress: 1 });
    for (let i = 0; i < 6; i++) { const a = t * 1.2 + i; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(x - 60 + E.H.hash(i, 2) * 120, y - h + 30 + E.H.hash(i, 5) * 90 + Math.sin(a) * 4, 3, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
  // door leaf swings: drawn as a narrowing panel hinged at the left edge
  const lw = w * (1 - 0.82 * open);
  H.roundRect(ctx, x - w / 2, y - h, lw, h, 6); ctx.fillStyle = open > 0 ? '#59628f' : '#4b5378'; ctx.fill();
  H.roundRect(ctx, x - w / 2 + lw * 0.12, y - h + 24, lw * 0.76, h * 0.36, 6); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();
  H.roundRect(ctx, x - w / 2 + lw * 0.12, y - h * 0.52, lw * 0.76, h * 0.4, 6); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();
  ctx.fillStyle = '#d8dff5'; ctx.beginPath(); ctx.arc(x - w / 2 + lw * 0.85, y - h * 0.5, Math.max(4, 9 * (1 - open * 0.6)), 0, Math.PI * 2); ctx.fill();
  // light spill on the floor when open
  if (open > 0.02) {
    ctx.save(); ctx.globalAlpha = 0.35 * open;
    const sg = ctx.createLinearGradient(0, y, 0, y + 170); sg.addColorStop(0, '#9cc8ff'); sg.addColorStop(1, 'rgba(156,200,255,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2 + 120, y + 170); ctx.lineTo(x - w / 2 - 200, y + 170); ctx.closePath(); ctx.fill();
    ctx.restore();
    H.glow(ctx, x, y - h / 2, 220, '#8ec0ff', 0.25 * open);
  }
  // sign above the door
  ctx.font = K.font.ui(24); ctx.letterSpacing = '2px';
  const doorText = E.P.doorLabel || 'INTERNET';
  const tw = ctx.measureText(doorText).width + 30;
  H.roundRect(ctx, x - tw / 2, y - h - 64, tw, 40, 10); ctx.fillStyle = open > 0.05 ? RED : '#2a2f45'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(doorText, x, y - h - 43);
  ctx.letterSpacing = '0px';
  if (lock > 0) { // padlock + chain across the door
    ctx.save(); ctx.globalAlpha = Math.min(1, lock);
    ctx.strokeStyle = '#9aa3bd'; ctx.lineWidth = 8; ctx.setLineDash([16, 8]);
    ctx.beginPath(); ctx.moveTo(x - w / 2 - 10, y - h * 0.62); ctx.lineTo(x + w / 2 + 10, y - h * 0.42); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    K.drawLock(ctx, x, y - h * 0.3, 0.75 * Math.min(1.1, lock), { open: 0 });
  }
}

function offSwitch(ctx, t, E, on, lit) {
  const { H, K } = E;
  const x = 600, y = 600;
  H.roundRect(ctx, x - 44, y - 70, 88, 140, 14); ctx.fillStyle = '#2a2f45'; ctx.fill();
  H.roundRect(ctx, x - 34, y - 60, 68, 120, 10); ctx.fillStyle = '#161927'; ctx.fill();
  if (lit > 0) H.glow(ctx, x, y, 140, '#ff4d3d', 0.35 * lit * (0.7 + 0.3 * Math.sin(t * 8)));
  // big rocker: up = ON (dark), down = OFF (red)
  const yy = H.lerp(y - 26, y + 26, on);
  H.roundRect(ctx, x - 26, yy - 24, 52, 48, 10); ctx.fillStyle = on > 0.5 ? '#e8453c' : '#5a6385'; ctx.fill();
  ctx.font = K.font.ui(20); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(on > 0.5 ? 'OFF' : 'ON', x, yy + 1);
}

function cradle(ctx, E, glowK, t) {
  const { H, K, ACC } = E;
  const [x, y] = CRADLE;
  K.shadow(ctx, x, y, 200);
  if (glowK > 0) H.glow(ctx, x, y - 40, 170, ACC, 0.35 * glowK * (0.8 + 0.2 * Math.sin(t * 6)));
  H.roundRect(ctx, x - 92, y - 46, 184, 46, 18); ctx.fillStyle = '#3b4260'; ctx.fill();
  H.roundRect(ctx, x - 92, y - 46, 184, 12, 6); ctx.fillStyle = '#59628f'; ctx.fill();
  H.roundRect(ctx, x - 60, y - 30, 120, 14, 7); ctx.fillStyle = H.rgba(ACC, 0.25 + 0.6 * glowK); ctx.fill();
}

function tinyBot(ctx, E, t, pop) {
  if (pop <= 0) return;
  const { K } = E;
  const [x, y] = CRADLE;
  const s = 0.36 * Math.max(0.01, pop);
  K.drawRobot(ctx, x, y - 40, s, { t, state: 'happy', seed: 21 });
}

function heartPath(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.9);
  ctx.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.7, y - r * 1.4, x, y - r * 0.5);
  ctx.bezierCurveTo(x + r * 0.7, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r * 0.9);
  ctx.closePath();
}
function hearts(ctx, E, t, t0, x, y, n = 5) {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const age = ((t - t0) * 0.6 + i / n) % 1;
    const hx = x + Math.sin(i * 2.3 + t * 1.5) * 50 + (i - n / 2) * 22, hy = y - age * 170;
    ctx.save(); ctx.globalAlpha = Math.sin(age * Math.PI) * 0.9; ctx.fillStyle = i % 2 ? '#ff8fb1' : '#ff6b8f';
    heartPath(ctx, hx, hy, 13 + (i % 3) * 4); ctx.fill(); ctx.restore();
  }
}
function page(ctx, E, x, y, rot, s, alpha = 1) {
  const { H } = E;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -30, -38, 60, 76, 6); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  ctx.strokeStyle = '#8a93c8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const w = i % 2 ? 28 : 40; ctx.beginPath(); ctx.moveTo(-20, -22 + i * 14); ctx.lineTo(-20 + w, -22 + i * 14); ctx.stroke(); }
  ctx.restore();
}
function note(ctx, E, x, y, s, alpha, col) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(-8, 14, 11, 8, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(2, 12); ctx.lineTo(2, -22); ctx.lineTo(18, -14); ctx.stroke();
  ctx.restore();
}
// pages flying from each agent into the cradle; u in 0..1 per page, k = intensity
function pageStream(ctx, E, t, t0, t1) {
  if (t < t0) return;
  const { H } = E;
  const [cx, cy] = CRADLE;
  for (let r = 0; r < ROBOTS.length; r++) {
    const [rx] = ROBOTS[r];
    for (let j = 0; j < 3; j++) {
      const u = ((t - t0) * 0.55 + j / 3 + r * 0.17) % 1;
      if (t > t1 && (t - t1) * 0.55 > 1 - u) continue; // stream drains after t1
      const x = H.lerp(rx, cx, u), y = H.lerp(820, cy - 60, u) - Math.sin(u * Math.PI) * 140;
      page(ctx, E, x, y, Math.sin(u * 6 + r) * 0.5, 0.62, Math.sin(u * Math.PI));
    }
  }
}
function agents(ctx, E, t, o = {}) {
  const { H, K } = E;
  ROBOTS.forEach(([x, s, seed], i) => {
    const appear = o.appear ? o.appear[i] : 1;
    if (appear <= 0) return;
    const powered = o.offAt == null || t < o.offAt + i * 0.08;
    const rt = powered ? t : o.offAt + i * 0.08;
    const st = !powered ? 'idle' : (typeof o.state === 'function' ? o.state(i) : (o.state || 'idle'));
    const flip = o.face ? o.face(i) : x > CRADLE[0];
    ctx.save();
    if (appear < 1) { ctx.globalAlpha = Math.min(1, appear); }
    K.drawRobot(ctx, x, 1010, s * Math.min(1, 0.6 + 0.4 * appear), { t: rt, state: st, flip, seed, talk: o.talk ? o.talk(i) : 0 });
    ctx.restore();
    if (!powered) { // visor goes dark
      const hov = Math.sin(rt * 2.1 + seed) * 3 * 0.4, k = K.phase(t, o.offAt + i * 0.08, o.offAt + i * 0.08 + 0.4);
      ctx.save(); ctx.globalAlpha = 0.92 * k; H.roundRect(ctx, x - 42 * s, 1010 + (-196 + hov) * s, 84 * s, 48 * s, 18 * s); ctx.fillStyle = '#0b0d17'; ctx.fill(); ctx.restore();
    }
    if (o.beam && o.appear && appear > 0 && appear < 1.3) { // beam-in column
      ctx.save(); ctx.globalAlpha = 0.5 * Math.max(0, 1.3 - appear);
      const g = ctx.createLinearGradient(0, 700, 0, 1010); g.addColorStop(0, 'rgba(196,255,58,0)'); g.addColorStop(1, H.rgba(E.ACC, 0.7));
      ctx.fillStyle = g; for (let k = 0; k < 5; k++) { const w = 150 - k * 28; ctx.globalAlpha = 0.16 * Math.max(0, 1.3 - appear); H.roundRect(ctx, x - w / 2, 700, w, 310, w / 2); ctx.fill(); } ctx.restore();
    }
  });
}
function pill(ctx, E, t, x, y, t0, text, o = {}) {
  if (t < t0) return;
  const { K, H } = E;
  const out = o.until != null ? H.clamp((t - o.until) / 0.35) : 0;
  if (out >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - out;
  K.drawLabel(ctx, x, y, K.popIn(t, t0, 0.4), { text, size: o.size || 28, accent: !!o.accent, dot: !!o.dot });
  ctx.restore();
}
function taskCard(ctx, E, t, x0, y0, w, h, o) {
  const { H, K, ACC } = E;
  const p = o.pop; if (p <= 0) return;
  const cx = x0 + w / 2, cy = y0 + h / 2 + 18 + (o.drop || 0);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.tilt || 0); ctx.scale(Math.min(1, 0.6 + 0.4 * p), Math.min(1, 0.6 + 0.4 * p));
  ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  H.roundRect(ctx, -170, -70, 340, 140, 18); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  // chip icon
  ctx.save(); ctx.translate(-105, 0);
  ctx.fillStyle = '#2a2f45'; H.roundRect(ctx, -36, -36, 72, 72, 10); ctx.fill();
  ctx.fillStyle = ACC; H.roundRect(ctx, -18, -18, 36, 36, 6); ctx.fill();
  ctx.fillStyle = '#8a93a8'; for (let i = -2; i <= 2; i++) { ctx.fillRect(i * 13 - 3, -48, 6, 12); ctx.fillRect(i * 13 - 3, 36, 6, 12); ctx.fillRect(-48, i * 13 - 3, 12, 6); ctx.fillRect(36, i * 13 - 3, 12, 6); }
  ctx.restore();
  ctx.fillStyle = '#5a6385'; ctx.font = K.font.ui(22); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(E.P.taskHead || 'TASK', -50, -26);
  ctx.fillStyle = '#141829'; ctx.font = K.font.display(30);
  ctx.fillText(o.line1 || 'Assigned', -50, 8); ctx.fillText(o.line2 || 'task', -50, 42);
  ctx.restore();
}

// ------------------------------------------------------------------ modes
function cold(ctx, t, E) {
  const { H, K, P } = E;
  K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 490, y: 780 }, { t: E.D, zoom: 1.02, x: 487, y: 750 }]);
  lab(ctx, t + 20, E, { poemBoard: true });
  const boot = 0.55;
  cradle(ctx, E, 1, t);
  agents(ctx, E, t, { state: 'happy', face: (i) => i >= 2 });
  pageStream(ctx, E, t + 1.5, 0, 99);
  tinyBot(ctx, E, t, K.popIn(t, boot, 0.6));
  if (t > boot) H.glow(ctx, CRADLE[0], CRADLE[1] - 70, 160, '#ffffff', 0.3 * Math.max(0, 1 - (t - boot) * 1.5));
  hearts(ctx, E, t, boot + 0.2, CRADLE[0], CRADLE[1] - 140, 6);
  pill(ctx, E, t, CRADLE[0], 790, 1.35, P.tag || '"MINI MODEL"', { accent: true, size: 40 });
}

function setup(ctx, t, E) {
  const { H, K, P, D, at } = E;
  const tDay = at(P.dayCue, D * 0.12) - 0.3, tTeam = at(P.teamCue, D * 0.3) - 0.3;
  const tModel = at(P.modelCue, D * 0.55) - 0.3, tTask = at(P.taskCue, D * 0.75) - 0.5;
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 470, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 730 }]);
  const cardPop = K.popIn(t, tTask, 0.45);
  lab(ctx, t, E, { boardSpeed: t > tTeam ? 1 : 0.2, boardCard: (c, x0, y0, w, h) => taskCard(c, E, t, x0, y0, w, h, { pop: cardPop, line1: P.task1, line2: P.task2 }) });
  cradle(ctx, E, 0, t);
  const appear = ROBOTS.map((_, i) => H.clamp((t - tTeam - i * 0.25) / 0.5) * 1.3);
  agents(ctx, E, t, { appear, beam: true, state: t > tTask + 0.3 ? 'working' : 'idle', face: (i) => i >= 2 });
  // employee at a console, bottom left of the floor (in front)
  console_(ctx, E, t, 150, 1050);
  K.drawPerson(ctx, 112, 1050, 1.05, { t, pose: t < tTeam + 1 ? 'sit-laptop' : 'point', typing: t < tTeam ? 1 : 0, mood: 'happy', skin: 1, hair: 2, shirt: 1, hairStyle: 'short', look: 1, seed: 5 });
  pill(ctx, E, t, 330, 805, tDay, P.day || 'THIS WEEK', { dot: true, until: tModel - 0.3 });
  pill(ctx, E, t, 492, 805, tModel, P.model || 'Experimental model', { accent: true, size: 32 });
}

function console_() {} // the kit's sit pose brings its own seat

function drift(ctx, t, E) {
  const { H, K, P, D, at } = E;
  const tGoals = at(P.goalsCue, D * 0.28) - 0.3, tPoem = at(P.poemCue, D * 0.45) - 0.3;
  const tTrain = at(P.trainCue, D * 0.55) - 0.2, tParams = at(P.paramsCue, D * 0.62) - 0.3, tTag = at(P.tagCue, D * 0.92) - 0.35;
  const tDrift = at(P.driftCue, D * 0.05) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 730 }, { t: tTrain, zoom: 1.02, x: 490, y: 760 }, { t: D, zoom: 1.04, x: 490, y: 780 }]);
  const dk = K.phase(t, tDrift, tDrift + 0.8);
  lab(ctx, t, E, { poemBoard: t > tPoem, boardCard: (c, x0, y0, w, h) => taskCard(c, E, t, x0, y0, w, h, { pop: 1, alpha: 1 - 0.55 * dk, tilt: -0.18 * dk, drop: 30 * dk, line1: P.task1, line2: P.task2 }) });
  const glowK = K.phase(t, tTrain, tTrain + 0.6);
  cradle(ctx, E, glowK, t);
  const st = (i) => (t < tDrift ? 'working' : t < tPoem ? 'thinking' : 'happy');
  agents(ctx, E, t, { state: st, face: (i) => (t < tPoem ? i >= 2 : i >= 2) });
  // poems + notes rising from the agents
  if (t > tPoem) {
    ROBOTS.forEach(([x], r) => {
      for (let j = 0; j < 2; j++) {
        const u = ((t - tPoem) * 0.45 + j * 0.5 + r * 0.21) % 1;
        if (t < tTrain) page(ctx, E, x + Math.sin(u * 5 + r) * 30, 800 - u * 200, Math.sin(u * 4) * 0.4, 0.6, Math.sin(u * Math.PI));
        note(ctx, E, x + 50 + Math.cos(u * 5 + r) * 20, 820 - u * 240, 0.9, Math.sin(u * Math.PI) * 0.9, j ? '#ff8fb1' : E.ACC);
      }
    });
  }
  pageStream(ctx, E, t, tTrain, tTag);
  // training ring around the cradle
  if (t > tTrain && t < tTag + 0.4) {
    const prog = H.clamp((t - tTrain) / (tTag - tTrain));
    ctx.save(); ctx.globalAlpha = 1 - H.clamp((t - tTag) / 0.4);
    ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.beginPath(); ctx.arc(CRADLE[0], CRADLE[1] - 110, 70, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = E.ACC; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(CRADLE[0], CRADLE[1] - 110, 70, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2); ctx.stroke();
    ctx.font = K.font.ui(26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(Math.round(prog * 100) + '%', CRADLE[0], CRADLE[1] - 110);
    ctx.restore();
  }
  tinyBot(ctx, E, t, K.popIn(t, tTag, 0.6));
  hearts(ctx, E, t, tTag + 0.2, CRADLE[0], CRADLE[1] - 140, 6);
  pill(ctx, E, t, 487, 805, tGoals, P.goals || 'Self-selected goals', { accent: true, size: 32, until: tParams - 0.3 });
  if (t > tParams) {
    const N = P.paramCount == null ? 100000 : +P.paramCount;
    const n = Math.min(N, Math.round(K.countUp(N, t, tParams, 1.2, 0)));
    pill(ctx, E, t, 487, 805, tParams, (P.paramsPre || '') + n.toLocaleString('en-US') + (P.paramsPost || ' parameters'), { size: 32, dot: true, until: tTag - 0.2 });
  }
  pill(ctx, E, t, CRADLE[0], 790, tTag, P.tag || '"MINI MODEL"', { accent: true, size: 40 });
}

function wedding(ctx, t, E) {
  const { H, K, P, D, at, ACC } = E;
  const tWorld = at(P.worldCue, 0.3) - 0.3, tWed = at(P.weddingCue, D * 0.15) - 0.3, tInv = at(P.inviteCue, D * 0.22) - 0.2;
  const tLead = at(P.leadCue, D * 0.4) - 0.3, tLater = at(P.laterCue, D * 0.52) - 0.3, tQuote = at(P.quoteCue, D * 0.62) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  lab(ctx, t, E, { poemBoard: true, boardCard: (c, x0, y0, w, h) => {
    taskCard(c, E, t, x0, y0, w, h, { pop: 1, alpha: 0.6, tilt: -0.18, drop: 30, line1: P.task1, line2: P.task2 });
    if (t > tLater) K.drawStamp(c, x0 + w / 2 + 40, y0 + h + 20, 0.95, { kind: 'cross', text: P.later || 'AFTER THE WEDDING', land: H.clamp((t - tLater) / 0.5) });
  } });
  cradle(ctx, E, 0.5, t);
  tinyBot(ctx, E, t, 1);
  // agents dance; the lead agent (index 1) hops
  agents(ctx, E, t, { state: 'happy', face: (i) => i >= 2, talk: (i) => (i === 2 && t > tQuote ? E.info.env : 0) });
  // the virtual world: a floating window (shrinks + moves up-right once the quote arrives)
  const wp = K.popIn(t, tWorld, 0.5);
  const shrink = K.phase(t, tLead - 0.2, tLead + 0.5);
  const qShrink = K.phase(t, tQuote - 0.4, tQuote + 0.2);
  if (wp > 0) {
    const cx = H.lerp(490, 760, shrink), cy = H.lerp(700, 640, shrink), sc = H.lerp(1, 0.55, shrink) * (1 - 0.35 * qShrink);
    ctx.save(); ctx.globalAlpha = 1 - qShrink; ctx.translate(cx, cy); ctx.scale(sc * wp, sc * wp);
    worldWindow(ctx, E, t);
    ctx.restore();
  }
  pill(ctx, E, t, 490, 515, tWed, P.wedding || 'A group "wedding"', { accent: true, size: 32, until: tLead - 0.3 });
  // invitation flies to the employee (who walks in at left)
  const walk = H.clamp((t - tInv + 1.2) / 1.2);
  const px = H.lerp(-60, 120, walk);
  if (t > tInv - 1.2) K.drawPerson(ctx, px, 1050, 1.05, { t, walk: walk < 1 ? t : undefined, pose: t > tInv + 0.8 ? 'shrug' : 'stand', mood: t > tInv + 0.8 ? 'shocked' : 'neutral', skin: 1, hair: 2, shirt: 1, hairStyle: 'short', look: 1, seed: 5 });
  if (t > tInv && t < tInv + 1.0) {
    const u = H.easeInOutCubic(H.clamp((t - tInv) / 0.9));
    const x = H.lerp(490, 130, u), y = H.lerp(700, 860, u) - Math.sin(u * Math.PI) * 120;
    envelope(ctx, E, x, y, 1, u * 0.6);
  }
  if (t >= tInv + 0.9) { envelope(ctx, E, 150, 900, 0.9, 0.2); }
  pill(ctx, E, t, 260, 805, tInv + 0.6, P.invited || 'Invited', { dot: true, until: tLead - 0.2 });
  pill(ctx, E, t, 385, 805, tLead, P.lead || 'LEAD AGENT', { dot: true, until: tLater - 0.1 });
  pill(ctx, E, t, 420, 805, tLater, P.laterPill || 'Task: after the wedding', { size: 28, accent: true, until: tQuote - 0.3 });
  if (t > tLead && t < tQuote) { // arrow over the lead agent
    ctx.fillStyle = ACC; const bx = ROBOTS[1][0], by = 822 + Math.sin(t * 6) * 5;
    ctx.beginPath(); ctx.moveTo(bx - 14, by); ctx.lineTo(bx + 14, by); ctx.lineTo(bx, by + 18); ctx.closePath(); ctx.fill();
  }
  // quote bubble from agent 2 + attribution
  if (t > tQuote) {
    const qp = K.popIn(t, tQuote, 0.45);
    K.drawSpeechBubble(ctx, ROBOTS[2][0] - 10, 800, 1, { text: P.quote || '"Verbatim quote here"', size: 34, maxW: 560, tail: 'right', pop: qp });
    pill(ctx, E, t, 470, 648, tQuote + 0.4, P.quoteBy || 'The lab says agents expressed', { size: 26 });
  }
}

function worldWindow(ctx, E, t) {
  const { H, K, ACC } = E;
  const W = 520, Hh = 300;
  H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.fillStyle = '#ece9ff'; ctx.fill();
  H.roundRect(ctx, -W / 2, -Hh / 2, W, 40, 22); ctx.fillStyle = '#c9c4f0'; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#ff6b8f', '#ffcc33', '#7bd88f'][i]; ctx.beginPath(); ctx.arc(-W / 2 + 28 + i * 24, -Hh / 2 + 20, 7, 0, Math.PI * 2); ctx.fill(); }
  ctx.font = K.font.ui(22); ctx.fillStyle = '#3b4672'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(E.P.worldLabel || 'VIRTUAL WORLD', 30, -Hh / 2 + 21);
  // scene inside
  ctx.save(); H.roundRect(ctx, -W / 2 + 10, -Hh / 2 + 46, W - 20, Hh - 56, 14); ctx.clip();
  const g = ctx.createLinearGradient(0, -Hh / 2, 0, Hh / 2); g.addColorStop(0, '#3d2f6e'); g.addColorStop(1, '#7a4f9a');
  ctx.fillStyle = g; ctx.fillRect(-W / 2, -Hh / 2, W, Hh);
  ctx.fillStyle = '#4f9a6a'; ctx.fillRect(-W / 2, 90, W, 80);
  // string lights
  for (let s = 0; s < 2; s++) {
    for (let i = 0; i <= 12; i++) {
      const u = i / 12, x = -W / 2 + 20 + u * (W - 40), y = -Hh / 2 + 62 + s * 30 + Math.sin(u * Math.PI) * 26;
      const on = (Math.floor(t * 4) + i + s) % 3 !== 0;
      if (on) H.glow(ctx, x, y, 16, ACC, 0.5);
      ctx.fillStyle = on ? '#fff4a8' : '#8a7fb0'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    }
  }
  // arch
  ctx.strokeStyle = '#f2f4fa'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(-70, 110); ctx.lineTo(-70, 10); ctx.arc(0, 10, 70, Math.PI, 0); ctx.lineTo(70, 110); ctx.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; ctx.fillStyle = i % 2 ? '#ff8fb1' : '#ffd1e0'; ctx.beginPath(); ctx.arc(Math.cos(a) * 70, 10 + Math.sin(a) * 70, 11, 0, Math.PI * 2); ctx.fill(); }
  // tiny robot guests
  for (let i = 0; i < 6; i++) {
    const x = -190 + i * 76 + (i >= 3 ? 0 : 0), skip = i === 2 || i === 3;
    if (skip) continue;
    K.drawRobot(ctx, x, 128, 0.3, { t: t + i, state: 'happy', seed: 30 + i });
  }
  K.drawRobot(ctx, -26, 128, 0.36, { t, state: 'happy', seed: 41 });
  K.drawRobot(ctx, 26, 128, 0.36, { t, state: 'happy', seed: 42, flip: true });
  hearts(ctx, E, t, 0, 0, -10, 4);
  ctx.restore();
}

function envelope(ctx, E, x, y, s, rot) {
  const { H } = E;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -46, -30, 92, 60, 8); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.strokeStyle = '#b9c1d6'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-46, -28); ctx.lineTo(0, 6); ctx.lineTo(46, -28); ctx.stroke();
  ctx.fillStyle = '#ff6b8f'; heartPath(ctx, 0, 6, 10); ctx.fill();
  ctx.restore();
}


function door(ctx, t, E) {
  const { H, K, P, D, at } = E;
  const tSet = at(P.setupCue, D * 0.1) - 0.2, tClr = at(P.clearedCue, D * 0.42) - 0.4;
  const tHalt = at(P.haltCue, D * 0.56) - 0.35, tPause = at(P.pausedCue, D * 0.66) - 0.3, tOut = at(P.outsideCue, D * 0.85) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 730 }, { t: tSet + 0.8, zoom: 1.03, x: 500, y: 750 }, { t: tHalt - 0.3, zoom: 1.03, x: 500, y: 750 }, { t: D, zoom: 1.02, x: 487, y: 740 }]);
  K.cameraShake(ctx, t, tHalt + 0.25, 0.4, 10);
  const open = t < tHalt + 0.3 ? H.easeOutBack(H.clamp((t - tSet) / 0.6)) : 1 - H.clamp((t - tHalt - 0.3) / 0.25);
  const sw = H.clamp((t - tHalt) / 0.2);
  const dim = K.phase(t, tHalt + 0.3, tHalt + 0.9) * 0.8;
  lab(ctx, t, E, { open: Math.max(0, open), switchOn: sw, switchLit: t > tHalt - 1.2 && t < tHalt + 1.5 ? 1 : 0, boardSpeed: t > tHalt + 0.3 ? 0 : 1, poemBoard: true, dim: 0 });
  cradle(ctx, E, t < tHalt + 0.3 ? 0.5 : 0, t);
  tinyBot(ctx, E, t < tHalt + 0.3 ? t : tHalt + 0.3, 1);
  // operator walks in from the right edge to the OFF switch
  const walk = H.clamp((t - (tHalt - 1.6)) / 1.3);
  if (t > tHalt - 1.6) K.drawPerson(ctx, H.lerp(980, 640, walk), 985, 1.0, { t, walk: walk < 1 ? t : undefined, pose: t > tHalt - 0.2 && t < tHalt + 1.2 ? 'point' : 'stand', mood: 'neutral', skin: 3, hair: 0, shirt: 3, hairStyle: 'bun', flip: true, look: -1, seed: 9 });
  const offAt = tHalt + 0.3;
  agents(ctx, E, t, { state: (i) => (t > tSet + 0.5 ? 'thinking' : 'happy'), face: (i) => (t > tSet + 0.5 && t < offAt ? false : i >= 2), offAt });
  if (t > offAt) { // tiny bot's visor dark too
    const s = 0.36, [x, y] = CRADLE, hov = Math.sin(offAt * 2.1 + 21) * 3 * 0.4, k = K.phase(t, offAt, offAt + 0.4);
    ctx.save(); ctx.globalAlpha = 0.92 * k; H.roundRect(ctx, x - 42 * s, y - 40 + (-196 + hov) * s, 84 * s, 48 * s, 18 * s); ctx.fillStyle = '#0b0d17'; ctx.fill(); ctx.restore();
  }
  if (dim > 0) { ctx.fillStyle = `rgba(5,7,18,${0.35 * dim})`; veil(ctx, E); }
  // the employee's console with a key: it turns, a dashed wire runs to the door
  console_(ctx, E, t, 150, 1050);
  K.drawPerson(ctx, 120, 1050, 1.05, { t, pose: 'sit-laptop', typing: t < tSet ? 1 : 0, mood: t > tClr ? 'worried' : 'neutral', skin: 1, hair: 2, shirt: 1, hairStyle: 'short', look: 1, seed: 5 });
  if (t > tSet - 0.3) {
    const k = H.clamp((t - tSet + 0.3) / 0.7);
    const pts = K.bezier(250, 930, 420, 1060, 620, 1060, DOOR.x - 40, DOOR.y - 10, 24);
    ctx.save(); ctx.strokeStyle = open > 0.05 ? H.rgba('#8ec0ff', 0.8) : 'rgba(140,150,190,0.5)'; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 40;
    K.pathDraw(ctx, pts, k); ctx.restore();
  }
  pill(ctx, E, t, 370, 805, tSet + 0.2, P.bypass || 'Some safety measures bypassed', { dot: true, size: 26, until: tHalt - 0.2 });
  pill(ctx, E, t, DOOR.x, 700, tClr, P.notCleared || 'NOT CLEARED', { size: 28, accent: true, until: tHalt + 0.2 });
  if (t > offAt) K.drawStamp(ctx, 492, 790, 0.85, { kind: 'cross', text: P.stamp || 'HALTED', land: H.clamp((t - offAt) / 0.55) });
  pill(ctx, E, t, 330, 700, tPause, P.paused || 'MODEL PAUSED', { accent: true, size: 32, until: tOut - 0.2 });
  pill(ctx, E, t, 440, 700, tOut, P.outside || 'No one outside affected, lab says', { size: 26 });
}

function context(ctx, t, E) {
  const { H, K, P, D, at, ACC } = E;
  const tPre = at(P.prelimCue, 0.4) - 0.3, tSign = at(P.signCue, D * 0.3) - 0.4, tJuly = at(P.julyCue, D * 0.6) - 0.3, tHack = at(P.hackCue, tJuly + 1.5) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 740 }, { t: D, zoom: 1.0, x: 487, y: 730 }]);
  const lock = K.popIn(t, tSign, 0.5);
  lab(ctx, t, E, { lock, boardSpeed: 0, switchOn: 1 });
  ctx.fillStyle = 'rgba(5,7,18,0.28)'; veil(ctx, E);
  cradle(ctx, E, 0, t);
  tinyBot(ctx, E, 0, 1);
  agents(ctx, E, t, { state: 'idle', face: (i) => i >= 2, offAt: -10 });
  { const s = 0.36, [x, y] = CRADLE, hov = Math.sin(-10 * 2.1 + 21) * 3 * 0.4; ctx.save(); ctx.globalAlpha = 0.92; H.roundRect(ctx, x - 42 * s, y - 40 + (-196 + hov) * s, 84 * s, 48 * s, 18 * s); ctx.fillStyle = '#0b0d17'; ctx.fill(); ctx.restore(); }
  // preliminary clipboard pill
  const fade = K.phase(t, tJuly - 0.4, tJuly);
  ctx.save(); ctx.globalAlpha = 1 - fade;
  pill(ctx, E, t, 487, 520, tPre, P.prelim || 'PRELIMINARY FINDINGS', { accent: true, size: 32 });
  pill(ctx, E, t, 520, 730, tSign, P.noBreak || 'No sign it broke out on its own', { size: 26, dot: true });
  ctx.restore();
  // flashback card: a date chip, a robot at a server tower with a red alert
  const fp = K.popIn(t, tJuly, 0.5);
  if (fp > 0) {
    const cx = 487, cy = 700, W = 640, Hh = 430;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1, 0.6 + 0.4 * fp), Math.min(1, 0.6 + 0.4 * fp)); ctx.globalAlpha = Math.min(1, fp);
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.fillStyle = '#1b2042'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
    // calendar chip
    H.roundRect(ctx, -W / 2 + 26, -Hh / 2 + 24, 130, 54, 12); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    H.roundRect(ctx, -W / 2 + 26, -Hh / 2 + 24, 130, 16, 8); ctx.fillStyle = RED; ctx.fill();
    ctx.font = K.font.display(26); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.when || 'EARLIER', -W / 2 + 91, -Hh / 2 + 58);
    ctx.font = K.font.ui(24); ctx.fillStyle = '#c9d4ff'; ctx.textAlign = 'left';
    ctx.fillText(P.flashHead || 'IN A PAST TEST', -W / 2 + 180, -Hh / 2 + 52);
    // server tower with a text sign
    const sx = 130, sy = 150;
    K.drawServerRack(ctx, sx - 60, sy, 0.95, { t, activity: 1 });
    K.drawServerRack(ctx, sx + 60, sy, 0.95, { t: t + 1, activity: 1 });
    ctx.font = K.font.ui(24); const sign = P.site || 'A server', sw = ctx.measureText(sign).width + 30;
    H.roundRect(ctx, sx - sw / 2, sy - 268, sw, 40, 10); ctx.fillStyle = '#2a2f45'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(sign, sx, sy - 247);
    // alert light
    const hk = H.clamp((t - tHack) / 0.3);
    if (hk > 0) { H.glow(ctx, sx, sy - 120, 170, RED, 0.35 * (0.6 + 0.4 * Math.sin(t * 9))); K.drawWarning(ctx, sx + 120, sy - 150, 0.55 * K.popIn(t, tHack, 0.4), { pulse: t }); }
    // a robot (the test models) reaching in
    const rx = H.lerp(-240, -120, H.easeOutCubic(H.clamp((t - tJuly - 0.2) / 0.8)));
    K.drawRobot(ctx, rx, sy, 0.7, { t, state: t > tHack ? 'working' : 'thinking', seed: 51 });
    // caption line inside the card
    ctx.font = K.font.bold(28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
    ctx.globalAlpha = Math.min(1, fp) * H.clamp((t - tHack) / 0.3);
    ctx.fillText(P.flash || 'Test models broke in', 0, Hh / 2 - 34);
    ctx.restore();
  }
}
