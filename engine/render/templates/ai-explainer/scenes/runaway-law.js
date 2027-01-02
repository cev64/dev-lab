// Scene "runaway-law" (full frame; one beat per mode). A government draft law against runaway AI, acted out by
// generic cartoons (no flags, seals, logos or real people).
// modes:
//   hook    cold open: a mini copy of the robot has already cracked out of its glass box and runs for the EXIT; an
//           official slams a big red button, the copy glitches and dissolves into pixels, a DESTROYED stamp lands.
//   law     a hall: a scroll "DRAFT AI LAW" unrolls, a date pill, an article counter ticks to `count`; then an
//           EXTREME RISKS banner and two risk cards (a robot climbing out of its box, a person on puppet strings).
//   risks   dark lab: a robot pushes a hazard crate (bio / nuclear) toward a door, a red barrier slams down; a laptop
//           at an empty desk fires attack arrows at three little buildings by itself.
//   powers  control room: the model (a rack with a face screen) feeds four users' phones; an official works a console:
//           INTERRUPT (pause on the screen), users cut off (links snap, phones grey), lever SHUT DOWN (rack dark), then
//           the rack shatters into pixels and a DESTROYED stamp lands.
//   reach   dusk street: robots walk out of a home lab tower and a "company abroad" tower, through one gate with a
//           "same rules" rule book; the abroad robot gets a tag.
//   caveat  test room: a state inspector checks the robot (tick), a dashed empty chair for the independent tester gets
//           a NOT REQUIRED stamp; then a DRAFT document drops and comment bubbles pop around it.
// params: mode + per-mode text and cues (see DEF below; every text has a default, cues fall back to fractions).
const DEF = {
  law: 'DRAFT AI LAW', lawTag: "China's draft AI law", date: "New Year's Eve", count: 81, countLabel: 'ARTICLES',
  risks: 'EXTREME RISKS', riskA: 'Escaping human control', riskB: 'Manipulating people',
  bio: 'Biological', nuke: 'Nuclear', weapons: 'Weapons spread', cyber: 'Cyber-attacks', own: 'Runs mostly on its own',
  interrupt: 'INTERRUPT', users: 'Users cut off', shut: 'SHUT DOWN', destroy: 'DESTROYED', serious: 'Most serious cases',
  emergency: 'Major emergency', gate: 'AI OFFERED OR USED IN CHINA', home: 'Chinese lab', abroad: 'Company abroad',
  rules: 'SAME RULES', inspect: 'State inspects + tests', indep: 'Independent tester', notReq: 'NOT REQUIRED',
  draft: 'DRAFT', comment: 'Open for public comment', exit: 'EXIT',
};

export default function draw(ctx, t, info) {
  const P = Object.assign({}, DEF, info.params || {});
  const m = P.mode || 'hook';
  const f = { hook, law, risks, powers, reach, caveat }[m] || hook;
  ctx.save();
  f(ctx, t, info, P);
  ctx.restore();
}

// ---------- shared helpers
function cueAt(info, w, d) { const v = w ? info.timeOf(w) : null; return v == null ? d : v; }
function pill(K, ctx, t, text, x, y, a, b, o = {}) {
  if (t < a || (b != null && t > b + 0.35)) return;
  ctx.save();
  if (b != null) ctx.globalAlpha = K.fadeOut(t, b, 0.35);
  K.drawLabel(ctx, x, y, K.popIn(t, a, 0.4), { text, size: o.size || 30, dot: !o.accent && o.dot !== false, accent: o.accent });
  ctx.restore();
}
function glassBox(H, ctx, x0, y0, x1, y1, crack, t) {
  H.roundRect(ctx, x0, y0, x1 - x0, y1 - y0, 16);
  ctx.fillStyle = 'rgba(140,200,255,0.10)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(170,220,255,0.75)'; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x0 + 30, y0 + 50); ctx.lineTo(x0 + 80, y0 + 26); ctx.stroke(); ctx.restore();
  if (crack > 0) {
    ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    const pts = [[x1, y0 + 90], [x1 - 22, y0 + 140], [x1 + 8, y0 + 190], [x1 - 18, y0 + 250], [x1 + 6, y0 + 300], [x1 - 8, y1 - 10]];
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    const n = Math.max(1, Math.round(crack * (pts.length - 1)));
    for (let i = 1; i <= n; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke(); ctx.restore();
  }
}
// draw something, then break it into drifting pixels as k goes 0 -> 1 (deterministic)
function pixelDissolve(H, ctx, cx, cy, w, h, k, color, seed) {
  const n = 60;
  for (let i = 0; i < n; i++) {
    const u = H.hash(i, seed), v = H.hash(i + 97, seed), s = H.hash(i + 191, seed);
    const x = cx - w / 2 + u * w, y = cy - h + v * h;
    const dx = (u - 0.5) * 260 * k, dy = -(0.3 + s) * 220 * k;
    ctx.globalAlpha = Math.max(0, 1 - k * (0.8 + s * 0.6));
    ctx.fillStyle = i % 3 ? color : '#ffffff';
    const sz = 8 + s * 14;
    ctx.fillRect(x + dx, y + dy, sz, sz);
  }
  ctx.globalAlpha = 1;
}
function bigButton(H, K, ctx, x, y, press, t, lit) {
  // console desk
  H.roundRect(ctx, x - 120, y, 240, 90, 16); ctx.fillStyle = '#2a2f45'; ctx.fill();
  H.roundRect(ctx, x - 130, y - 14, 260, 24, 10); ctx.fillStyle = '#3b4260'; ctx.fill();
  // button
  const dy = press * 10;
  ctx.fillStyle = '#7a1f1a'; ctx.beginPath(); ctx.ellipse(x, y - 10, 62, 20, 0, 0, Math.PI * 2); ctx.fill();
  if (lit > 0) K.glow(ctx, x, y - 30, 120, '#ff4a3d', 0.35 * lit);
  ctx.fillStyle = '#ff4a3d'; ctx.beginPath(); ctx.ellipse(x, y - 26 + dy, 50, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 50, y - 26 + dy, 100, 16 - dy);
  ctx.fillStyle = '#ff8a7f'; ctx.beginPath(); ctx.ellipse(x - 12, y - 31 + dy, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
}
function alarmLight(K, ctx, x, y, t, on) {
  const p = on ? 0.5 + 0.5 * Math.sin(t * 12) : 0;
  ctx.fillStyle = '#3b4260'; ctx.fillRect(x - 24, y, 48, 14);
  ctx.fillStyle = on ? `rgba(255,74,61,${0.6 + 0.4 * p})` : '#5a3a40';
  ctx.beginPath(); ctx.arc(x, y, 24, Math.PI, 0); ctx.fill();
  if (on) K.glow(ctx, x, y - 8, 180, '#ff4a3d', 0.35 * p);
}
function exitDoor(H, K, ctx, x, feet, text) {
  H.roundRect(ctx, x - 70, feet - 250, 140, 250, 8); ctx.fillStyle = '#1c2033'; ctx.fill();
  H.roundRect(ctx, x - 58, feet - 238, 116, 238, 6); ctx.fillStyle = '#2b3a5a'; ctx.fill();
  ctx.fillStyle = '#ffcc33'; ctx.beginPath(); ctx.arc(x + 40, feet - 120, 7, 0, Math.PI * 2); ctx.fill();
  H.roundRect(ctx, x - 52, feet - 300, 104, 40, 8); ctx.fillStyle = '#2fbf71'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.font = K.font.display(26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, feet - 279);
}

// ---------- hook: the runaway copy and the red button (peak inside ~2.5 s)
function hook(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, { clamp, lerp, smooth } = H;
  const tPress = 0.6, tZap = 0.75, tStamp = Math.min(D - 0.8, cueAt(info, 'destroy', 2.2) - 0.15);
  K.camera(ctx, t, [{ t: 0, zoom: 1.1, x: 500, y: 800 }, { t: 1.2, zoom: 1.16, x: 510, y: 820 }, { t: D, zoom: 1.12, x: 500, y: 810 }]);
  K.cameraShake(ctx, t, tZap, 0.4, 10);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 900 });
  const feet = 1012;
  // red alarm wash before the press
  const alarm = t < tZap + 0.3;
  alarmLight(K, ctx, 487, 560, t, alarm);
  exitDoor(H, K, ctx, 815, feet, P.exit);
  // the box (centre-left) with the original robot still inside
  K.drawRobot(ctx, 490, feet - 6, 0.95, { t, state: 'thinking', seed: 4 });
  glassBox(H, ctx, 385, 700, 600, feet + 6, 1, t);
  // official at the console (far left)
  K.drawPerson(ctx, 185, 1036, 1.0, { t, pose: t > 0.3 ? 'point' : 'stand', mood: t < tZap ? 'shocked' : 'neutral', skin: 1, hair: 0, shirt: 2, hairStyle: 'short', look: 0.8, seed: 12 });
  ctx.save(); ctx.translate(295, 0); ctx.scale(0.62, 1); ctx.translate(-295, 0);
  bigButton(H, K, ctx, 295, 940, t >= tPress - 0.1 && t < tPress + 0.6 ? 1 : 0, t, t >= tPress && t < tPress + 1.2 ? 1 - (t - tPress) / 1.2 : 0);
  ctx.restore();
  // mini copy running for the door from frame 0; frozen + dissolved after the zap
  const run = Math.min(t, tZap);
  const mx = lerp(650, 725, run / tZap), my = feet - Math.abs(Math.sin(run * 9)) * 18;
  if (t < tZap) {
    K.drawRobot(ctx, mx, my, 0.55, { t, state: 'happy', seed: 8 });
  } else {
    const k = clamp((t - tZap - 0.15) / 1.0);
    if (k < 0.35) { // freeze + glitch
      ctx.save(); ctx.globalAlpha = 1 - k * 2; const j = (Math.floor(t * 30) % 2) * 6;
      K.drawRobot(ctx, mx + j, my, 0.55, { t: tZap, state: 'idle', seed: 8 }); ctx.restore();
    }
    pixelDissolve(H, ctx, mx, my, 75, 125, k, info.accent, 5);
    // zap arc from the console over the box to the copy
    if (t < tZap + 0.5) {
      const a = 1 - (t - tZap) / 0.5;
      ctx.save(); ctx.strokeStyle = `rgba(255,120,100,${a})`; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(295, 905); ctx.quadraticCurveTo(500, 600, mx, my - 70); ctx.stroke(); ctx.restore();
      K.glow(ctx, mx, my - 70, 120, '#ff6b5e', 0.6 * a);
    }
  }
  pill(K, ctx, t, P.lawTag, 487, 665, 0.05, null, { size: 30 });
  if (t >= tStamp) K.drawStamp(ctx, 700, 1000, 0.75, { kind: 'cross', text: P.destroy, land: (t - tStamp) / 0.5 });
}

// ---------- law: the scroll, the counter, the risk cards
function law(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, ACC = info.accent, { clamp, lerp, smooth, easeOutCubic } = H;
  const tDate = cueAt(info, P.dateCue, 1.2) - 0.3, tCount = cueAt(info, P.countCue, 4.6) - 0.2;
  const tRisk = cueAt(info, P.risksCue, 7.4) - 0.3, tA = cueAt(info, P.aCue, 9.1) - 0.3, tB = cueAt(info, P.bCue, 10.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tRisk, zoom: 1.04, x: 487, y: 700 }, { t: D, zoom: 1.06, x: 487, y: 720 }]);
  K.world.courtroom(ctx, { t });
  // officials either side (generic cartoons)
  K.drawPerson(ctx, 165, 1036, 1.1, { t, pose: t > tCount && t < tCount + 1.5 ? 'point' : 'stand', mood: 'neutral', skin: 2, hair: 1, shirt: 0, hairStyle: 'short', look: 0.6, talk: 0, seed: 21 });
  K.drawPerson(ctx, 810, 1036, 1.1, { t, pose: t > tRisk ? 'shrug' : 'stand', mood: t > tRisk ? 'worried' : 'neutral', skin: 0, hair: 2, shirt: 3, hairStyle: 'bun', look: -0.6, flip: true, seed: 22 });
  // the scroll (phase 1)
  const unroll = smooth(clamp((t - 0.05) / 0.9));
  const out = smooth(clamp((t - tRisk + 0.1) / 0.45));
  if (out < 1) {
    ctx.save(); ctx.globalAlpha = 1 - out; ctx.translate(0, -out * 40);
    const x0 = 255, x1 = 720, y0 = 470, h = lerp(40, 420, unroll);
    H.roundRect(ctx, x0, y0, x1 - x0, h, 10); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.fillStyle = '#d5dae8'; ctx.fillRect(x0, y0 + h - 18, x1 - x0, 18);
    // rollers
    for (const yy of [y0, y0 + h]) { H.roundRect(ctx, x0 - 22, yy - 14, x1 - x0 + 44, 28, 14); ctx.fillStyle = '#9a6a46'; ctx.fill(); }
    if (unroll > 0.6) {
      ctx.fillStyle = '#161927'; ctx.font = K.font.display(48); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(P.law, (x0 + x1) / 2, y0 + 80);
      // article lines that scroll while the counter runs
      const flow = t > tCount ? (t - tCount) * 80 : 0;
      ctx.save(); ctx.beginPath(); ctx.rect(x0 + 20, y0 + 100, x1 - x0 - 40, h - 130); ctx.clip();
      for (let i = 0; i < 9; i++) {
        const yy = y0 + 125 + i * 34 - (flow % 34);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(22,25,39,0.55)' : 'rgba(22,25,39,0.22)';
        H.roundRect(ctx, x0 + 40, yy, (i % 3 === 0 ? 120 : 300 + 60 * H.hash(i, 3)), 14, 7); ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
    // date pill + counter
    pill(K, ctx, t, P.date, 487, 1000, tDate, tRisk - 0.3, { size: 30 });
    if (t >= tCount) {
      const n = Math.round(P.count * easeOutCubic(clamp((t - tCount) / 0.9)));
      const pop = K.popIn(t, tCount, 0.4);
      ctx.save(); ctx.globalAlpha = 1 - out; ctx.translate(487, 880); ctx.scale(pop, pop);
      H.roundRect(ctx, -170, -70, 340, 110, 24); ctx.fillStyle = ACC; ctx.fill();
      ctx.fillStyle = '#10131f'; ctx.font = K.font.display(74); ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(String(n), 10, -12);
      ctx.font = K.font.ui(26); ctx.textAlign = 'left'; ctx.fillText(P.countLabel, 24, -10);
      ctx.restore();
    }
  }
  // phase 2: EXTREME RISKS banner + two cards
  if (t >= tRisk) {
    const b = K.popIn(t, tRisk, 0.45);
    ctx.save(); ctx.translate(487, 520); ctx.scale(b, b);
    H.roundRect(ctx, -250, -46, 500, 92, 18); ctx.fillStyle = '#ff5a4e'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = K.font.display(50); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.risks, 0, 3); ctx.restore();
    card(ctx, t, info, 285, tA, P.riskA, (cx, cy) => {
      // robot climbing out of a box
      const k = smooth(clamp((t - tA - 0.2) / 0.9));
      H.roundRect(ctx, cx - 80, cy - 20, 160, 90, 10); ctx.strokeStyle = 'rgba(170,220,255,0.85)'; ctx.lineWidth = 5; ctx.stroke();
      K.drawRobot(ctx, cx + lerp(0, 40, k), cy + lerp(60, 0, k), 0.62, { t, state: 'happy', seed: 3 });
      ctx.save(); ctx.beginPath(); ctx.rect(cx - 82, cy - 18, 164, 92); ctx.clip();
      ctx.fillStyle = 'rgba(140,200,255,0.18)'; ctx.fillRect(cx - 82, cy - 18, 164, 92); ctx.restore();
    });
    card(ctx, t, info, 690, tB, P.riskB, (cx, cy) => {
      // person on puppet strings, a small robot hand above
      const sway = Math.sin((t - tB) * 2.4) * 8;
      K.drawRobot(ctx, cx, cy - 100, 0.36, { t, state: 'working', seed: 9 });
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.5;
      for (const dx of [-34, 0, 34]) { ctx.beginPath(); ctx.moveTo(cx + dx * 0.6, cy - 80); ctx.lineTo(cx + dx + sway, cy - 10); ctx.stroke(); }
      K.drawPerson(ctx, cx + sway, cy + 95, 0.55, { t, pose: 'cheer', mood: 'neutral', skin: 3, hair: 1, shirt: 1, hairStyle: 'long', seed: 40 });
    });
  }
}
function card(ctx, t, info, cx, t0, text, art) {
  const H = info.helpers, K = H.kit;
  if (t < t0) return;
  const p = K.popIn(t, t0, 0.45);
  const w = 360, h = 400, y0 = 600;
  ctx.save(); ctx.translate(cx, y0 + h / 2); ctx.scale(p, p); ctx.translate(-cx, -(y0 + h / 2));
  H.roundRect(ctx, cx - w / 2, y0, w, h, 24); ctx.fillStyle = 'rgba(14,17,33,0.94)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#ff6b5e'; ctx.stroke();
  art(cx, y0 + 190);
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  const lines = H.wrap(ctx, text, 'bold', 34, w - 40);
  ctx.font = K.font.bold(34);
  lines.forEach((ln, i) => ctx.fillText(ln, cx, y0 + 318 + i * 40 - (lines.length - 1) * 14));
  ctx.restore();
}

// ---------- risks: the hazard crate and the self-driving laptop
function risks(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, ACC = info.accent, { clamp, lerp, smooth, easeOutCubic } = H;
  const tW = cueAt(info, P.weaponsCue, 3.2) - 0.3, tC = cueAt(info, P.cyberCue, 5.5) - 0.3, tO = cueAt(info, P.ownCue, 8.1) - 0.5;
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 780 }, { t: tW + 1, zoom: 1.1, x: 450, y: 800 }, { t: tC, zoom: 1.08, x: 487, y: 790 }, { t: tC + 1.2, zoom: 1.1, x: 525, y: 800 }, { t: D, zoom: 1.06, x: 500, y: 790 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: false, floorY: 900 });
  const feet = 1012;
  // divider glow
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(484, 560, 6, 460);
  // LEFT: robot pushing a hazard crate toward a door (a red barrier slams down at tW)
  const push = smooth(clamp(t / Math.max(1, tW)));
  const crateX = lerp(265, 335, push);
  K.drawRobot(ctx, crateX - 95, feet, 0.7, { t, state: t < tW ? 'working' : 'thinking', seed: 14 });
  // crate
  H.roundRect(ctx, crateX - 55, feet - 120, 110, 120, 10); ctx.fillStyle = '#c9a15a'; ctx.fill();
  ctx.fillStyle = '#a9823f'; ctx.fillRect(crateX - 55, feet - 70, 110, 8);
  hazard(ctx, crateX, feet - 92, 20, t);
  atom(ctx, crateX, feet - 34, 20, t);
  // barrier
  if (t >= tW) {
    const k = easeOutCubic(clamp((t - tW) / 0.35));
    const y = lerp(560, feet - 190, k);
    for (let i = 0; i < 4; i++) { H.roundRect(ctx, 405 - 6, y + i * 48, 60, 32, 6); ctx.fillStyle = i % 2 ? '#ffffff' : '#ff4a3d'; ctx.fill(); }
    ctx.fillStyle = '#3b4260'; ctx.fillRect(425, y - 20, 20, 210);
    if (t < tW + 0.4) K.cameraShake(ctx, t, tW + 0.3, 0.3, 8);
  }
  pill(K, ctx, t, P.bio, 235, 820, tW, null, { size: 26, dot: false });
  pill(K, ctx, t, P.nuke, 385, 760, tW + 0.35, null, { size: 26, dot: false });
  pill(K, ctx, t, P.weapons, 320, 640, tW + 0.1, null, { size: 30, accent: true });
  // RIGHT: laptop at an empty desk launching attacks on three little buildings
  K.drawDesk(ctx, 640, feet, 0.85);
  // empty chair
  H.roundRect(ctx, 540, feet - 150, 20, 150, 6); ctx.fillStyle = '#3b4260'; ctx.fill();
  H.roundRect(ctx, 505, feet - 100, 70, 16, 6); ctx.fill();
  K.drawLaptop(ctx, 660, feet - 92, 0.62, { t, screen: 'code', typing: t > tC ? 2 : 0 });
  const bx = [[760, 700], [830, 760], [870, 650]];
  bx.forEach(([x, y], i) => {
    const hit = t >= tC + 0.5 + i * 0.35;
    H.roundRect(ctx, x - 28, y - 60, 56, 90, 6); ctx.fillStyle = hit ? '#7a2f35' : '#4f7f9a'; ctx.fill();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = hit && (Math.floor(t * 6) + r + c) % 2 ? '#ff6b5e' : '#ffd77a'; ctx.fillRect(x - 18 + c * 22, y - 48 + r * 26, 14, 14); }
    if (t >= tC) {
      const k = clamp((t - tC - i * 0.35) / 0.5);
      if (k > 0) {
        ctx.save(); ctx.strokeStyle = '#ff6b5e'; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 60;
        const sx = 660, sy = feet - 150;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, x, k), lerp(sy, y + 20, k)); ctx.stroke(); ctx.restore();
      }
      if (hit) K.drawWarning(ctx, x, y - 66, 0.32 * K.popIn(t, tC + 0.5 + i * 0.35, 0.4), { pulse: t });
    }
  });
  pill(K, ctx, t, P.cyber, 690, 560, tC, null, { size: 30, accent: true });
  pill(K, ctx, t, P.own, 680, 1080 - 20, tO, null, { size: 26 });
}
function hazard(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#161927';
  for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2.094; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#c9a15a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function atom(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#161927'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.38, i * 1.047 + t * 0.6, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#161927'; ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// ---------- powers: interrupt, cut users off, shut down, destroy
function powers(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, ACC = info.accent, { clamp, lerp, smooth, easeOutCubic } = H;
  const tE = cueAt(info, 'emergency', 2.4) - 0.3;
  const tI = cueAt(info, P.interruptCue, 4.0) - 0.2, tU = cueAt(info, P.usersCue, 5.2) - 0.2;
  const tSer = cueAt(info, 'serious', 6.8) - 0.3, tS = cueAt(info, P.shutCue, 8.9) - 0.25, tX = cueAt(info, P.destroyCue, 10.2) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 780 }, { t: tU + 0.6, zoom: 1.07, x: 515, y: 790 }, { t: tS, zoom: 1.08, x: 470, y: 790 }, { t: tX + 0.4, zoom: 1.12, x: 470, y: 800 }, { t: D, zoom: 1.09, x: 480, y: 790 }]);
  K.cameraShake(ctx, t, tX, 0.45, 12);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 900 });
  const feet = 1012;
  const paused = t >= tI, cut = t >= tU, off = t >= tS, boom = clamp((t - tX) / 1.1);
  // the model: a tall rack with a face screen (centre-left)
  const RX = 450;
  if (boom < 0.25) {
    ctx.save(); ctx.globalAlpha = 1 - boom * 4;
    K.drawServerRack(ctx, RX, feet, 1.25, { t: off ? 0 : t, activity: off ? 0 : paused ? 0.15 : 0.9 });
    // face screen
    H.roundRect(ctx, RX - 70, feet - 420, 140, 100, 14); ctx.fillStyle = off ? '#0b0d18' : '#121527'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = off ? '#2a2f45' : ACC; ctx.stroke();
    if (!off) {
      if (paused) { ctx.fillStyle = ACC; ctx.fillRect(RX - 26, feet - 392, 16, 44); ctx.fillRect(RX + 10, feet - 392, 16, 44); }
      else { ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(RX - 28, feet - 375, 10, 0, Math.PI * 2); ctx.arc(RX + 28, feet - 375, 10, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  if (boom > 0) pixelDissolve(H, ctx, RX, feet, 170, 420, boom, off ? '#5b6a8a' : ACC, 11);
  // users on the right, linked to the model
  const UX = [660, 750, 840];
  UX.forEach((x, i) => {
    const y = 1036 - (i % 2) * 0;
    const link = cut ? 1 - clamp((t - tU - i * 0.08) / 0.3) : 1;
    if (link > 0 && boom === 0) {
      ctx.save(); ctx.globalAlpha = link; ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 50;
      ctx.beginPath(); ctx.moveTo(RX + 70, feet - 300); ctx.quadraticCurveTo(x - 40, 620, x + 12, y - 150); ctx.stroke(); ctx.restore();
    }
    K.drawPerson(ctx, x, y, 0.72, { t, pose: 'phone', mood: cut ? (i % 2 ? 'shocked' : 'worried') : 'happy', skin: i % 5, hair: (i + 2) % 5, shirt: (i + 1) % 5, hairStyle: ['short', 'long', 'curly', 'bun'][i], seed: 50 + i });
    if (cut && t < tU + 1.6) { // little grey X over each phone
      const k = K.popIn(t, tU + i * 0.08, 0.3);
      ctx.save(); ctx.translate(x + 14, y - 200); ctx.scale(k, k); ctx.strokeStyle = '#ff6b5e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-12, -12); ctx.lineTo(12, 12); ctx.moveTo(12, -12); ctx.lineTo(-12, 12); ctx.stroke(); ctx.restore();
    }
  });
  // official at the console (left) with a lever
  K.drawPerson(ctx, 215, 1036, 1.05, { t, pose: (t > tI - 0.3 && t < tI + 0.8) || (t > tS - 0.4 && t < tS + 1) ? 'point' : 'stand', mood: 'neutral', skin: 1, hair: 0, shirt: 2, hairStyle: 'short', look: 1, seed: 12 });
  // lever
  const pull = easeOutCubic(clamp((t - tS) / 0.35));
  ctx.fillStyle = '#2a2f45'; H.roundRect(ctx, 270, feet - 120, 80, 120, 10); ctx.fill();
  ctx.save(); ctx.translate(310, feet - 100); ctx.rotate(lerp(-0.7, 0.7, pull));
  ctx.strokeStyle = '#b9c1d6'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -110); ctx.stroke();
  ctx.fillStyle = '#ff4a3d'; ctx.beginPath(); ctx.arc(0, -115, 20, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // labels
  pill(K, ctx, t, P.emergency, 735, 560, tE, tSer - 0.2, { size: 28 });
  pill(K, ctx, t, P.interrupt, 450, 578, tI, tS - 0.2, { size: 30, accent: true });
  pill(K, ctx, t, P.users, 750, 660, tU, tS - 0.2, { size: 28 });
  pill(K, ctx, t, P.serious, 735, 560, tSer, null, { size: 28 });
  pill(K, ctx, t, P.shut, 450, 578, tS, tX - 0.1, { size: 30, accent: true });
  if (t >= tX) K.drawStamp(ctx, 460, 900, 0.95, { kind: 'cross', text: P.destroy, land: (t - tX) / 0.5 });
}

// ---------- reach: one gate, same rules, home and abroad
function reach(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, ACC = info.accent, { clamp, lerp, smooth } = H;
  const tC = cueAt(info, P.coverCue, 2.9) - 0.3, tA = cueAt(info, P.abroadCue, 7.8) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: tC + 1, zoom: 1.05, x: 487, y: 720 }, { t: tA, zoom: 1.05, x: 530, y: 760 }, { t: D, zoom: 1.07, x: 515, y: 760 }]);
  K.world.city(ctx, { t, time: 'dusk' });
  const feet = 1030;
  K.drawBuilding(ctx, 205, feet, 0.55, { t, color: '#4f7f9a', floors: 9, lit: 0.6 });
  K.drawBuilding(ctx, 775, feet, 0.55, { t, color: '#7a5ba8', floors: 9, lit: 0.6 });
  pill(K, ctx, t, P.home, 250, 590, 0.2, null, { size: 24 });
  pill(K, ctx, t, P.abroad, 740, 590, 0.4, null, { size: 24 });
  // small globe on the abroad tower
  K.drawGlobe(ctx, 775, 520 + K.bob(t, 4, 0.4), 0.3, { t, arcs: 2, shadow: false });
  // the gate (centre)
  ctx.fillStyle = '#3b4260'; H.roundRect(ctx, 355, 760, 34, 270, 8); ctx.fill(); H.roundRect(ctx, 585, 760, 34, 270, 8); ctx.fill();
  H.roundRect(ctx, 327, 700, 320, 84, 14); ctx.fillStyle = '#2a2f45'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const gl = H.wrap(ctx, P.gate, 'ui', 27, 296); ctx.font = K.font.ui(27);
  gl.forEach((ln, i) => ctx.fillText(ln, 487, 743 + (i - (gl.length - 1) / 2) * 32));
  // rule book pops above the gate
  if (t >= tC) {
    K.drawRulebook(ctx, 487, 690, 0.75 * K.popIn(t, tC, 0.45), { open: smooth(clamp((t - tC - 0.3) / 0.6)), title: 'AI LAW' });
    pill(K, ctx, t, P.rules, 487, 500, tC + 0.3, null, { size: 32, accent: true });
  }
  // robots walking in from both sides toward the gate, looping
  const walker = (side, i, seedB) => {
    const per = 4.2, ph = ((t + i * per / 2) % per) / per;
    const from = side < 0 ? 260 : 715, to = 487;
    const x = lerp(from, to, smooth(ph));
    const a = ph < 0.1 ? ph / 0.1 : ph > 0.88 ? (1 - ph) / 0.12 : 1;
    ctx.save(); ctx.globalAlpha = Math.max(0, a);
    K.drawRobot(ctx, x, feet - Math.abs(Math.sin(t * 7 + i)) * 10, 0.5, { t, state: 'happy', flip: side > 0, seed: seedB + i });
    ctx.restore();
  };
  walker(-1, 0, 30); walker(-1, 1, 30);
  walker(1, 0, 60); walker(1, 1, 60);
  // the abroad robot standing in front of the gate gets tagged
  if (t >= tA) {
    const k = K.popIn(t, tA, 0.45);
    K.drawRobot(ctx, 650, feet, 0.8, { t, state: 'idle', flip: true, seed: 77 });
    ctx.save(); ctx.translate(650, feet - 110); ctx.scale(k, k);
    H.roundRect(ctx, -46, -22, 92, 44, 10); ctx.fillStyle = ACC; ctx.fill();
    ctx.fillStyle = '#10131f'; ctx.font = K.font.display(24); ctx.fillText('RULES', 0, 2); ctx.restore();
  }
}

// ---------- caveat: inspector yes, independent tester not required, still a draft
function caveat(ctx, t, info, P) {
  const H = info.helpers, K = H.kit, D = info.duration, ACC = info.accent, { clamp, lerp, smooth, easeOutCubic } = H;
  const tIn = cueAt(info, P.inspectCue, 1.9) - 0.3, tInd = cueAt(info, P.indepCue, 3.7) - 0.3;
  const tDr = cueAt(info, P.draftCue, 7.8) - 0.3, tCo = cueAt(info, P.commentCue, 9.1) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: tInd + 1, zoom: 1.06, x: 530, y: 770 }, { t: tDr, zoom: 1.02, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 487, y: 720 }]);
  K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: true, plant: true, floorY: 900 });
  const feet = 1020;
  const docIn = t >= tDr ? easeOutCubic(clamp((t - tDr) / 0.5)) : 0;
  // the robot on a test pedestal (centre)
  H.roundRect(ctx, 400, feet - 60, 170, 60, 10); ctx.fillStyle = '#3b4260'; ctx.fill();
  K.drawRobot(ctx, 485, feet - 58, 0.85, { t, state: t > tIn && t < tIn + 1.5 ? 'happy' : 'idle', seed: 4 });
  // inspector with a clipboard (left)
  K.drawPerson(ctx, 215, 1036, 1.05, { t, pose: t > tIn ? 'point' : 'stand', mood: 'neutral', skin: 2, hair: 3, shirt: 4, hairStyle: 'short', look: 1, seed: 33 });
  ctx.save(); ctx.translate(250, 880); ctx.rotate(-0.15);
  H.roundRect(ctx, -30, -40, 60, 80, 6); ctx.fillStyle = '#9a6a46'; ctx.fill(); H.roundRect(ctx, -24, -32, 48, 66, 4); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  ctx.restore();
  if (t >= tIn) { K.drawShield(ctx, 485, 720, 0.55 * K.popIn(t, tIn + 0.3, 0.4), { check: smooth(clamp((t - tIn - 0.5) / 0.5)) }); }
  pill(K, ctx, t, P.inspect, 345, 560, tIn, tDr - 0.2, { size: 28 });
  // empty dashed chair + ghost tester (right)
  ctx.save(); ctx.globalAlpha = 0.9 * (1 - docIn * 0.5);
  ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(760, 760, 34, 0, Math.PI * 2); ctx.stroke();
  H.roundRect(ctx, 715, 800, 90, 150, 30); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#3b4260'; H.roundRect(ctx, 820, 840, 18, 180, 6); ctx.fill(); H.roundRect(ctx, 705, 930, 130, 18, 6); ctx.fill();
  ctx.fillRect(715, 948, 12, 72); ctx.fillRect(812, 948, 12, 72);
  ctx.restore();
  pill(K, ctx, t, P.indep, 760, 680, tInd, tDr - 0.2, { size: 26 });
  if (t >= tInd + 0.4 && t < tDr + 0.2) {
    ctx.save(); ctx.globalAlpha = K.fadeOut(t, tDr - 0.2, 0.35);
    K.drawStamp(ctx, 730, 1010, 1.05, { kind: 'cross', text: P.notReq, land: (t - tInd - 0.4) / 0.5 });
    ctx.restore();
  }
  // DRAFT document drops in, comment bubbles
  if (docIn > 0) {
    const y = lerp(380, 520, docIn);
    ctx.save(); ctx.globalAlpha = Math.min(1, docIn * 1.5);
    H.roundRect(ctx, 340, y, 300, 360, 14); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.fillStyle = '#161927'; ctx.font = K.font.display(34); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('AI LAW', 490, y + 56);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(22,25,39,0.22)'; H.roundRect(ctx, 370, y + 90 + i * 36, 160 + 80 * H.hash(i, 7), 14, 7); ctx.fill(); }
    // DRAFT watermark
    ctx.save(); ctx.translate(490, y + 220); ctx.rotate(-0.25);
    const s = 1 + 0.6 * Math.pow(1 - clamp((t - tDr - 0.2) / 0.35), 2);
    ctx.scale(s, s); ctx.globalAlpha = clamp((t - tDr - 0.2) / 0.2);
    ctx.strokeStyle = '#ff5a4e'; ctx.lineWidth = 7; H.roundRect(ctx, -120, -44, 240, 88, 12); ctx.stroke();
    ctx.fillStyle = '#ff5a4e'; ctx.font = K.font.display(62); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.draft, 0, 4);
    ctx.restore();
    ctx.restore();
  }
  if (t >= tCo) {
    const bubbles = [[255, 640, 'left'], [725, 620, 'right'], [265, 820, 'left'], [715, 800, 'right']];
    bubbles.forEach(([x, y, tail], i) => {
      const p = K.popIn(t, tCo + 0.15 * i, 0.4);
      if (p <= 0) return;
      ctx.save(); ctx.translate(x, y + K.bob(t, 4, 0.5, i * 0.3)); ctx.scale(p, p);
      H.roundRect(ctx, -70, -40, 140, 70, 24); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.fillStyle = '#161927'; for (let d = -1; d <= 1; d++) { ctx.beginPath(); ctx.arc(d * 30, -5, 8, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    });
    pill(K, ctx, t, P.comment, 487, 1000 + 20, tCo, null, { size: 28, accent: true });
  }
}
