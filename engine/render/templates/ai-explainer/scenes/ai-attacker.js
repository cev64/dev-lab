// Scene "ai-attacker" (full frame, one beat per mode; promoted to the library from the 2026-12-03 autonomous-AI-attacker
// explainer). An autonomous AI attacker as a cartoon: a faceless red-eyed "AI agent" drone fires streams of request
// packets at a company building (name as TEXT only, no logo) protected by a glowing shield dome; every packet sparks
// off the dome. Metaphor only (no exploit steps), no real people, no logos.
// Fits: automated / AI-agent attacks that were blocked, bot floods, credential hunting, "the attacker's own server was
// left open", follow-up warnings to other victims, "who and why unknown" caveats.
// modes (params.mode); cues are narration words ("word#n" = (n+1)th time) or numbers (scene seconds):
//   hook    cold open: packets already pouring at frame 0, DAY counter races to `days`, `stamp` (cross) lands ~1.1 s.
//           params: target, days (10), dayLabel ("DAY"), stamp ("BLOCKED")
//   story   calm probing; `target` + `targetSub` pills, `agent` pill, `date` pill, then a cloud vault (`vault`,
//           `vaultSub`) and the drone's thought bubble with a key (`keys`). cues: targetCue, agentCue, dateCue,
//           goalCue, keysCue
//   number  flood: counter panel counts to `value` (`valueText`; line `${unit} in ${mins} ${minsWord}` or `line`;
//           `mins` stopwatch shows `${mins}${minsShort}`; `day` pill); on emailCue
//           envelopes orbit the drone + `emails` pill; on proxyCue a field of relay nodes lights up, packets now come
//           from all of them + `proxies` pill. cues: dayCue, countCue, minsCue, emailCue, proxyCue
//   todo    the drone at a laptop (`tool` + `toolSub` pills); a `board` (TO-DO) list writes and ticks its own rows while a
//           counter runs to `tasks` (`tasksLabel`); then a wall of code-folder copies multiplies, counter to `copies`
//           (`copiesText`, `copiesLabel`), a magnifier sweeps it. cues: toolCue, listCue, tasksCue, copiesCue, scanCue
//   slip    packets blocked, `stamp` slab, `quote` card (`by`); then the attacker's own server shed: door swings open
//           (`server`, `open` pills), a cartoon defender peeks in, two screens show break-ins (`a`, `b`), envelopes fly
//           and each gets a `warned` tick. cues: blockCue, quoteCue, slipCue, openCue, insideCue, warnCue
//   caveat  the cloud vault stays locked, cross stamp `goal`; a hooded figure with "?" and pills `who`+`whoA`,
//           `why`+`whyA`. cues: goalCue, namedCue, whyCue
// Defaults are generic placeholders ("Company", "AI agent", "DATE", "Cloud service", illustrative counts 10 / 10,000 /
// 100 / 1,000, "Quote goes here"); pass the story's names, verbatim quote and published figures exactly. Without cue
// params a mode uses fractions of its duration. Pills slide to stay inside x 135-840 (the safe box after the
// template zoom + scene camera).
const RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, P = info.params || {}, D = info.duration;
  const K = safeKit(ctx, H);
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D, at);
  else if (mode === 'story') story(ctx, t, info, H, K, P, D, at);
  else if (mode === 'number') number(ctx, t, info, H, K, P, D, at);
  else if (mode === 'todo') todo(ctx, t, info, H, K, P, D, at);
  else if (mode === 'slip') slip(ctx, t, info, H, K, P, D, at);
  else caveat(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

// kit with a drawLabel that slides each pill to stay inside x 135..840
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

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const fx = 660, dome = { x: fx, y: 1000, rx: 300, ry: 390 };
  K.drawBuilding(ctx, fx, 1000, 0.95, { t, floors: 6, lit: 0.7, label: P.target || 'Company', color: '#4b5a98' });
  const hits = packets(ctx, H, K, t + 3, { from: [[250, 600]], dome, rate: 14, n: 26, spread: 0.9, col: RED });
  drawDome(ctx, H, K, dome, t, ACC, hits);
  const sx = Math.sin(t * 9) * 3;
  drone(ctx, H, K, 220 + sx, 600 + Math.sin(t * 2.3) * 8, 0.95, { t, hot: 1, tilt: 0.12 });
  // DAY counter: races to `days` over ~2.2 s
  const days = Number(P.days || 10), n = Math.max(1, Math.round(1 + (days - 1) * K.phase(t, 0.0, 2.2)));
  counterChip(ctx, H, K, 170, 905, `${P.dayLabel || 'DAY'} ${n}`, t > 2.2 ? ACC : '#ffffff');
  K.drawStamp(ctx, fx, 900, 1.05, { kind: 'cross', text: P.stamp || 'BLOCKED', land: (t - 0.8) / 0.55 });
}

function story(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tT = at(P.targetCue, D * 0.11) - 0.15, tA = at(P.agentCue, D * 0.34) - 0.15, tD = at(P.dateCue, D * 0.47) - 0.2;
  const tG = at(P.goalCue, D * 0.58) - 0.15, tK = at(P.keysCue, D * 0.68) - 0.15;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tG, zoom: 1.02, x: 500, y: 740 }, { t: D, zoom: 1.04, x: 500, y: 720 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const fx = 660, dome = { x: fx, y: 1000, rx: 240, ry: 290 };
  K.drawBuilding(ctx, fx, 1000, 0.7, { t, floors: 5, lit: 0.6, color: '#4b5a98' });
  const hits = packets(ctx, H, K, t, { from: [[275, 690]], dome, rate: 3, n: 8, spread: 0.7, col: RED });
  drawDome(ctx, H, K, dome, t, ACC, hits * 0.6);
  const dy = 690 + Math.sin(t * 2.1) * 8;
  drone(ctx, H, K, 230, dy, 0.85, { t, hot: 1, tilt: 0.1 });
  if (t > tT) {
    K.drawLabel(ctx, fx, 790, K.popIn(t, tT, 0.4), { text: P.target || 'Company', size: 32, dot: true });
    if (P.targetSub) K.drawLabel(ctx, fx, 845, K.popIn(t, tT + 0.5, 0.4), { text: P.targetSub, size: 26 });
  }
  if (t > tA) K.drawLabel(ctx, 260, 812, K.popIn(t, tA, 0.4), { text: P.agent || 'AI agent', size: 28, accent: true });
  if (t > tD) K.drawLabel(ctx, 270, 880, K.popIn(t, tD, 0.4), { text: P.date || 'DATE', size: 28 });
  // the goal: a cloud vault at the top right, the drone dreams of a key
  if (t > tG) {
    const k = K.popIn(t, tG, 0.5);
    cloudVault(ctx, H, K, 650, 590, 0.85 * k, { t, label: P.vault || 'Cloud service', open: 0, acc: ACC });
    if (P.vaultSub) K.drawLabel(ctx, 650, 700, K.popIn(t, tG + 0.6, 0.4), { text: P.vaultSub, size: 26, accent: true });
    // dotted path from the building to the vault (the keys would open it)
    const pr = K.phase(t, tG + 0.4, tG + 1.4);
    if (pr > 0) {
      ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = H.rgba(ACC, 0.7); ctx.lineWidth = 4;
      const pts = K.bezier(560, 760, 470, 700, 470, 640, 520, 610, 24);
      K.pathDraw(ctx, pts, pr); ctx.restore();
    }
  }
  if (t > tK) {
    const k = K.popIn(t, tK, 0.45);
    thought(ctx, H, K, 310, 570, k, { text: P.keys || 'Keys?', t, acc: ACC });
  }
}

function number(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tDay = at(P.dayCue, D * 0.02) - 0.15, tC = at(P.countCue, D * 0.16) - 0.1, tM = at(P.minsCue, D * 0.38);
  const tE = at(P.emailCue, D * 0.59) - 0.2, tP = at(P.proxyCue, D * 0.78) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 490, y: 760 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const fx = 720, dome = { x: fx, y: 1000, rx: 215, ry: 290 };
  K.drawBuilding(ctx, fx, 1000, 0.72, { t, floors: 6, lit: 0.6, color: '#4b5a98' });
  // relay nodes (proxies) appear on tP; then packets come from all of them
  const nodes = [];
  for (let i = 0; i < 34; i++) nodes.push([110 + H.hash(i, 3) * 440, 720 + H.hash(i, 5) * 150]);
  const pk = K.phase(t, tP, tP + 1.2);
  const flood = t > tC ? 1 : 0.25;
  const from = pk > 0 ? nodes.slice(0, Math.max(1, Math.round(nodes.length * pk))) : [[245, 800]];
  const hits = packets(ctx, H, K, t, { from, dome, rate: 4 + 22 * flood, n: 40, spread: 0.6, col: RED });
  drawDome(ctx, H, K, dome, t, ACC, hits);
  if (pk > 0) {
    nodes.forEach(([x, y], i) => {
      const k = K.popIn(t, tP + (i / nodes.length) * 1.1, 0.3);
      if (k <= 0) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
      H.glow(ctx, 0, 0, 20, RED, 0.35); ctx.fillStyle = '#ffb3ad'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
  }
  drone(ctx, H, K, 245, 800 + Math.sin(t * 2.2) * 8, 0.85, { t, hot: 1, tilt: 0.12 });
  // envelopes orbiting the drone (throwaway email accounts)
  if (t > tE) {
    for (let i = 0; i < 8; i++) {
      const k = K.popIn(t, tE + i * 0.08, 0.35);
      const a = t * 1.3 + (i / 8) * Math.PI * 2;
      envelope(ctx, H, 245 + Math.cos(a) * 150, 800 + Math.sin(a) * 60, 0.62 * k, ACC);
    }
    K.drawLabel(ctx, 260, 948, K.popIn(t, tE, 0.4), { text: P.emails || 'Throwaway accounts', size: 28, accent: true });
  }
  if (t > tP) K.drawLabel(ctx, 640, 770, K.popIn(t, tP + 0.3, 0.4), { text: P.proxies || 'Many proxy addresses', size: 28 });
  // counter panel
  const pop = K.popIn(t, tDay, 0.45);
  if (pop > 0) {
    ctx.save(); ctx.translate(487, 600); ctx.scale(pop, pop);
    H.roundRect(ctx, -330, -95, 660, 190, 28); ctx.fillStyle = 'rgba(12,14,26,0.92)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.6); H.roundRect(ctx, -330, -95, 660, 190, 28); ctx.stroke();
    const v = Number(P.value || 10000), f = K.phase(t, tC, tM + 0.4);
    const shown = f >= 1 ? (P.valueText || v.toLocaleString('en-US')) : Math.round(v * f).toLocaleString('en-US');
    ctx.font = K.font.display(96); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = f >= 1 ? ACC : '#ffffff'; ctx.fillText(shown, -290, -18);
    ctx.font = K.font.ui ? K.font.ui(30) : K.font.display(30); ctx.fillStyle = 'rgba(255,255,255,0.8)';
    const mins = P.mins == null ? 10 : P.mins;
    ctx.fillText(P.line || `${P.unit || 'requests'} in ${mins} ${P.minsWord || 'minutes'}`, -288, 56);
    // stopwatch
    stopwatch(ctx, H, 230, -6, 0.9, { t, run: t > tC && t < tM + 0.4, prog: K.phase(t, tC, tM + 0.4), acc: ACC, done: t > tM + 0.4, text: `${mins}${P.minsShort || 'm'}` });
    ctx.restore();
    if (P.day) K.drawLabel(ctx, 260, 746, K.popIn(t, tDay + 0.3, 0.4), { text: P.day, size: 26, dot: true });
  }
}

function todo(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tT = at(P.toolCue, D * 0.14) - 0.15, tL = at(P.listCue, D * 0.26) - 0.2, tN = at(P.tasksCue, D * 0.33) - 0.1;
  const tC = at(P.copiesCue, D * 0.69) - 0.25, tS = at(P.scanCue, D * 0.9) - 0.6;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 490, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: false, plant: false, floorY: 960 });
  // desk + laptop + drone (bottom left)
  K.drawDesk(ctx, 250, 1030, 1.0);
  K.drawLaptop(ctx, 250, 920, 0.85, { t, screen: 'code', typing: 2 });
  drone(ctx, H, K, 230, 760 + Math.sin(t * 2) * 6, 0.7, { t, hot: 1, tilt: -0.05 });
  // board A: TO-DO list writing itself (fades out at tC)
  const outA = 1 - K.phase(t, tC - 0.1, tC + 0.4);
  const inA = K.popIn(t, tL, 0.5);
  if (inA > 0 && outA > 0) {
    ctx.save(); ctx.globalAlpha = outA; ctx.translate(690, 815); ctx.scale(inA * 0.85, inA * 0.85);
    H.roundRect(ctx, -200, -250, 400, 520, 22); ctx.fillStyle = '#eef1f8'; ctx.fill();
    H.roundRect(ctx, -70, -268, 140, 40, 12); ctx.fillStyle = '#9aa3bd'; ctx.fill();
    ctx.fillStyle = '#141826'; ctx.font = K.font.display(40); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = H.fitText(ctx, P.board || 'TO-DO', 'display', 40, 24, 340).font;
    ctx.fillText(P.board || 'TO-DO', -170, -190);
    // rows scroll up: a new row every 0.32 s once the list starts
    const rowH = 52, el = Math.max(0, t - tL), made = el / 0.32;
    ctx.save(); H.roundRect(ctx, -190, -155, 380, 410, 10); ctx.clip();
    const first = Math.max(0, Math.floor(made) - 7);
    for (let r = first; r < Math.floor(made) + 1; r++) {
      const y = -130 + (r - (made - 7 > 0 ? made - 7 : 0)) * rowH;
      const k = H.clamp(made - r, 0, 1);
      if (k <= 0) continue;
      ctx.globalAlpha = outA * k;
      ctx.strokeStyle = '#7b849e'; ctx.lineWidth = 3; H.roundRect(ctx, -170, y - 14, 28, 28, 6); ctx.stroke();
      if (made - r > 2.5) { ctx.strokeStyle = '#2fae6a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-164, y); ctx.lineTo(-157, y + 8); ctx.lineTo(-145, y - 9); ctx.stroke(); }
      const w = 150 + H.hash(r, 9) * 160;
      H.roundRect(ctx, -126, y - 8, w * Math.min(1, k * 1.3), 16, 8); ctx.fillStyle = '#b9c1d6'; ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  }
  // counter chip for tasks
  if (t > tN && outA > 0) {
    const v = Number(P.tasks || 100), f = K.phase(t, tN, tN + 1.6);
    ctx.save(); ctx.globalAlpha = outA;
    bigCount(ctx, H, K, 690, 560, K.popIn(t, tN, 0.4), String(Math.round(v * f)), P.tasksLabel || 'tasks', f >= 1 ? ACC : '#ffffff');
    ctx.restore();
  }
  // board B: the wall of copies
  const inB = K.phase(t, tC, tC + 0.5);
  if (inB > 0) {
    const cols = 8, rows = 6, x0 = 470, y0 = 680, cw = 56, ch = 54;
    const f = K.phase(t, tC + 0.1, tC + 2.2);
    const shownN = Math.floor(cols * rows * f);
    for (let i = 0; i < cols * rows; i++) {
      if (i >= shownN) break;
      const c = i % cols, r = Math.floor(i / cols);
      const k = K.popIn(t, tC + 0.1 + (i / (cols * rows)) * 2.1, 0.25);
      folder(ctx, H, x0 + c * cw, y0 + r * ch, 0.55 * k, H.hash(i, 4) > 0.8 ? ACC : '#8fa2d8');
    }
    const v = Number(P.copies || 1000);
    bigCount(ctx, H, K, 667, 560, K.popIn(t, tC, 0.4), f >= 1 ? (P.copiesText || v.toLocaleString('en-US')) : Math.round(v * f).toLocaleString('en-US'),
      P.copiesLabel || 'copies', f >= 1 ? ACC : '#ffffff');
    if (t > tS) {
      const u = K.phase(t, tS, tS + 1.1);
      const mx = x0 + 20 + u * (cols - 1) * cw, my = y0 + 120 + Math.sin(u * Math.PI * 2) * 60;
      magnifier(ctx, H, mx, my, 1, ACC);
    }
  }
  // tool pills last so the wall of copies never covers them
  if (t > tT) {
    K.drawLabel(ctx, 310, 650, K.popIn(t, tT, 0.4), { text: P.tool || 'Agent tool', size: 32, accent: true, dot: false });
    if (P.toolSub) K.drawLabel(ctx, 310, 702, K.popIn(t, tT + 0.4, 0.4), { text: P.toolSub, size: 26 });
  }
}

function slip(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tB = at(P.blockCue, D * 0.08) - 0.15, tQ = at(P.quoteCue, D * 0.24) - 0.2, tS = at(P.slipCue, D * 0.41) - 0.3;
  const tO = at(P.openCue, D * 0.61) - 0.6, tI = at(P.insideCue, D * 0.65) - 0.1, tW = at(P.warnCue, D * 0.8) - 0.2;
  const sw = K.phase(t, tS, tS + 0.7); // crossfade into the second setting
  if (sw < 1) {
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tS + 0.7, zoom: 1.06, x: 520, y: 760 }]);
    K.world.city(ctx, { t, time: 'night', groundY: 1000 });
    const fx = 650, dome = { x: fx, y: 1000, rx: 270, ry: 330 };
    K.drawBuilding(ctx, fx, 1000, 0.8, { t, floors: 6, lit: 0.7, color: '#4b5a98' });
    const hits = packets(ctx, H, K, t + 5, { from: [[240, 720]], dome, rate: 12, n: 24, spread: 0.8, col: RED });
    drawDome(ctx, H, K, dome, t, ACC, hits + (t > tB ? 0.6 : 0));
    drone(ctx, H, K, 230, 720 + Math.sin(t * 2.2) * 8, 0.9, { t, hot: 1, tilt: 0.1 });
    if (t > tB) slab(ctx, H, K, fx, 880, (t - tB) / 0.45, P.stamp || 'BLOCKED');
    if (t > tQ) quoteCard(ctx, H, K, 487, 585, K.popIn(t, tQ, 0.45), P.quote || 'Quote goes here', P.by || '', ACC);
    ctx.restore();
  }
  if (sw > 0) {
    ctx.save(); ctx.globalAlpha = sw;
    const tt = t - tS;
    K.camera(ctx, t, [{ t: tS, zoom: 1.0 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
    K.world.city(ctx, { t, time: 'night', groundY: 1000 });
    // the attacker's own server shed, door swings open
    const open = K.phase(t, tO, tO + 0.8);
    shed(ctx, H, K, 520, 1000, 0.85, { t, open, acc: ACC });
    // drone dozing on the roof, a slip: it bumps the door open (cartoon)
    drone(ctx, H, K, 840, 840 + Math.sin(t * 1.8) * 6, 0.55, { t, hot: 0, tilt: 0.25 * Math.sin(Math.min(1, Math.max(0, tt)) * Math.PI) });
    if (t > tO - 0.2) {
      K.drawLabel(ctx, 520, 850, K.popIn(t, tO - 0.2, 0.4), { text: P.server || "Attacker's server", size: 26, dot: true });
      K.drawLabel(ctx, 520, 995, K.popIn(t, tO + 0.4, 0.4), { text: P.open || 'Left open', size: 26, accent: true });
    }
    // defender walks in from the left and peeks
    const walkIn = K.phase(t, tS + 0.3, tO + 0.4);
    const px = 80 + 170 * walkIn;
    K.drawPerson(ctx, px, 1030, 1.15, { t, walk: walkIn > 0 && walkIn < 1 ? t : 0, pose: t > tW ? 'point' : 'stand', mood: t > tI ? 'shocked' : 'neutral', skin: 2, hair: 3, hairStyle: 'bun', shirt: 2, seed: 7 });
    // two screens above: break-ins at A and B
    if (t > tI) {
      screen(ctx, H, K, 290, 610, K.popIn(t, tI, 0.45), { t, label: P.a || 'Company A', acc: ACC, warned: K.phase(t, tW + 0.9, tW + 1.3), wtext: P.warned || 'Warned' });
      screen(ctx, H, K, 690, 610, K.popIn(t, tI + 0.35, 0.45), { t, label: P.b || 'Company B', acc: ACC, warned: K.phase(t, tW + 1.2, tW + 1.6), wtext: P.warned || 'Warned' });
      // dotted lines from the shed to each screen
      ctx.save(); ctx.setLineDash([8, 10]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = H.rgba(RED, 0.6); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(480, 780); ctx.lineTo(320, 705); ctx.moveTo(560, 780); ctx.lineTo(660, 705); ctx.stroke(); ctx.restore();
    }
    if (t > tW) {
      for (const [i, tx] of [[0, 290], [1, 690]]) {
        const u = K.phase(t, tW + i * 0.3, tW + 1.0 + i * 0.3);
        if (u <= 0 || u >= 1) continue;
        const x = H.lerp(px + 40, tx, u), y = H.lerp(820, 640, u) - Math.sin(u * Math.PI) * 120;
        envelope(ctx, H, x, y, 0.9, ACC);
      }
    }
    ctx.restore();
  }
}

function caveat(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tG = at(P.goalCue, D * 0.03) + 0.2, tN = at(P.namedCue, D * 0.6) - 0.3, tY = at(P.whyCue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  cloudVault(ctx, H, K, 487, 650, 1.1, { t, label: P.vault || 'Cloud service', open: 0, acc: ACC, lockBig: true });
  // drone bumps against the vault and bounces off
  const b = K.phase(t, 0, tG);
  const bx = 230 + 70 * Math.sin(b * Math.PI), by = 760 - 40 * Math.sin(b * Math.PI);
  drone(ctx, H, K, bx, by + Math.sin(t * 2) * 6, 0.7, { t, hot: 1, tilt: -0.15 * Math.sin(b * Math.PI) });
  // hooded unknown + question marks
  const hk = K.popIn(t, Math.min(tN, 1.6), 0.5);
  if (hk > 0) {
    ctx.save(); ctx.globalAlpha = H.clamp(hk, 0, 1);
    hooded(ctx, H, K, 800, 1010, 1.05, { t, acc: ACC });
    ctx.font = K.font.display(90); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC;
    ctx.fillText('?', 800 + Math.sin(t * 3) * 6, 690 - Math.abs(Math.sin(t * 2.4)) * 10);
    ctx.restore();
  }
  if (t > tG) slab(ctx, H, K, 450, 770, (t - tG) / 0.45, (P.goal || 'NOT REACHED').toUpperCase());
  if (t > tN) K.drawLabel(ctx, 340, 880, K.popIn(t, tN, 0.4), { text: `${P.who || 'Who?'} ${P.whoA || 'Not named'}`, size: 28 });
  if (t > tY) K.drawLabel(ctx, 340, 945, K.popIn(t, tY, 0.4), { text: `${P.why || 'Why?'} ${P.whyA || 'Unknown'}`, size: 28, accent: true });
}

// ---------------------------------------------------------------- drawing helpers
// shield dome over the target: translucent ellipse with a hex grid; flashes where packets hit
function drawDome(ctx, H, K, d, t, acc, hit) {
  ctx.save();
  ctx.beginPath(); ctx.ellipse(d.x, d.y, d.rx, d.ry, 0, Math.PI, 0); ctx.closePath();
  const g = ctx.createRadialGradient(d.x, d.y - d.ry * 0.4, 20, d.x, d.y, d.ry);
  g.addColorStop(0, H.rgba(acc, 0.04)); g.addColorStop(1, H.rgba(acc, 0.18 + 0.1 * H.clamp(hit, 0, 1)));
  ctx.fillStyle = g; ctx.fill();
  ctx.clip();
  ctx.strokeStyle = H.rgba(acc, 0.16); ctx.lineWidth = 2;
  const s = 34;
  for (let r = 0; r < 26; r++) for (let c = 0; c < 22; c++) {
    const x = d.x - d.rx + c * s * 1.5, y = d.y - d.ry + r * s * 0.87 + (c % 2 ? s * 0.43 : 0);
    ctx.beginPath();
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.lineTo(x + Math.cos(a) * s * 0.5, y + Math.sin(a) * s * 0.5); }
    ctx.closePath(); ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.ellipse(d.x, d.y, d.rx, d.ry, 0, Math.PI, 0);
  ctx.strokeStyle = H.rgba(acc, 0.75 + 0.25 * Math.sin(t * 5)); ctx.lineWidth = 6; ctx.stroke();
  ctx.restore();
}

// request packets: little red bolts flying from one of `from` to a point on the dome, sparking on impact.
// Returns 0..1 "how hot" the dome is now (for its glow).
function packets(ctx, H, K, t, o) {
  const d = o.dome, n = o.n, rate = o.rate, life = n / rate;
  let hot = 0;
  for (let i = 0; i < n; i++) {
    const cyc = (t / life) + i / n, k = Math.floor(cyc), u = cyc - k;
    const src = o.from[Math.floor(H.hash(i, k) * o.from.length) % o.from.length];
    const a = Math.PI + 0.25 + (H.hash(i + 7, k) * o.spread + (1 - o.spread) * 0.2) * (Math.PI * 0.55);
    const tx = d.x + Math.cos(a) * d.rx, ty = d.y + Math.sin(a) * d.ry;
    const fly = 0.72;
    if (u < fly) {
      const v = u / fly, x = H.lerp(src[0], tx, v), y = H.lerp(src[1], ty, v) - Math.sin(v * Math.PI) * 50;
      const px = H.lerp(src[0], tx, Math.max(0, v - 0.06)), py = H.lerp(src[1], ty, Math.max(0, v - 0.06)) - Math.sin(Math.max(0, v - 0.06) * Math.PI) * 50;
      ctx.strokeStyle = H.rgba(o.col, 0.85); ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = '#ffd2ce'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      const v = (u - fly) / (1 - fly);
      hot = Math.max(hot, 1 - v);
      ctx.strokeStyle = H.rgba('#ffffff', 1 - v); ctx.lineWidth = 3;
      for (let s = 0; s < 6; s++) {
        const aa = a + Math.PI + (s - 2.5) * 0.45, r0 = 6 + v * 18, r1 = r0 + 14;
        ctx.beginPath(); ctx.moveTo(tx + Math.cos(aa) * r0, ty + Math.sin(aa) * r0); ctx.lineTo(tx + Math.cos(aa) * r1, ty + Math.sin(aa) * r1); ctx.stroke();
      }
      H.glow(ctx, tx, ty, 34, '#ffffff', 0.35 * (1 - v));
    }
  }
  return hot;
}

// hovering "AI agent" drone: dark rounded body, red visor eyes, two rotors (centre anchored, ~200x130 at scale 1)
function drone(ctx, H, K, x, y, s, o) {
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s * (o.flip ? -1 : 1), s);
  for (const sx of [-70, 70]) {
    ctx.fillStyle = '#4a5270'; ctx.fillRect(sx - 5, -64, 10, 30);
    const w = 60 * Math.abs(Math.cos(t * 30 + sx));
    H.roundRect(ctx, sx - w, -70, w * 2, 10, 5); ctx.fillStyle = 'rgba(200,210,235,0.75)'; ctx.fill();
  }
  H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.save(); H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.clip(); ctx.fillStyle = '#20253f'; ctx.fillRect(30, -40, 80, 90); ctx.restore();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(160,190,255,0.3)'; H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.stroke();
  H.roundRect(ctx, -60, -16, 120, 40, 20); ctx.fillStyle = '#0a0c18'; ctx.fill();
  const pulse = 0.6 + 0.4 * Math.sin(t * 7);
  H.glow(ctx, 0, 4, 90, RED, 0.5 * pulse * (o.hot ? 1 : 0.5));
  const blink = ((t + 0.4) % 2.7) < 0.1;
  ctx.fillStyle = RED;
  ctx.beginPath(); ctx.ellipse(-20, 4, 11, blink ? 2 : 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(20, 4, 11, blink ? 2 : 9, 0, 0, Math.PI * 2); ctx.fill();
  // antenna + "AI" chip
  ctx.fillStyle = '#4a5270'; ctx.fillRect(-3, 50, 6, 18);
  ctx.beginPath(); ctx.arc(0, 72, 7, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
  ctx.restore();
}

function counterChip(ctx, H, K, x, y, text, col) {
  ctx.save(); ctx.font = K.font.display(48);
  const w = ctx.measureText(text).width + 56;
  H.roundRect(ctx, x - 28, y - 42, w, 84, 22); ctx.fillStyle = 'rgba(12,14,26,0.9)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(col, 0.7); H.roundRect(ctx, x - 28, y - 42, w, 84, 22); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + 2);
  ctx.restore();
}

function bigCount(ctx, H, K, x, y, k, value, label, col) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  H.roundRect(ctx, -210, -62, 420, 124, 24); ctx.fillStyle = 'rgba(12,14,26,0.92)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(col, 0.6); H.roundRect(ctx, -210, -62, 420, 124, 24); ctx.stroke();
  ctx.fillStyle = col; ctx.font = K.font.display(64); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(value, 0, -12);
  ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.font = H.font('ui', 24); ctx.fillText(label, 0, 38);
  ctx.restore();
}

function stopwatch(ctx, H, x, y, s, o) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3b4266'; H.roundRect(ctx, -12, -78, 24, 16, 5); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fillStyle = '#eef1f8'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = o.done ? o.acc : '#3b4266'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 52, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * H.clamp(o.prog, 0, 1)); ctx.closePath();
  ctx.fillStyle = H.rgba(RED, 0.35); ctx.fill();
  const a = -Math.PI / 2 + o.t * (o.run ? 9 : 0.4);
  ctx.strokeStyle = '#141826'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
  ctx.fillStyle = '#141826'; ctx.font = H.font('display', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(o.text || ''), 0, 26);
  ctx.restore();
}

function envelope(ctx, H, x, y, s, acc) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -40, -28, 80, 56, 8); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.strokeStyle = '#9aa3bd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-38, -24); ctx.lineTo(0, 6); ctx.lineTo(38, -24); ctx.stroke();
  ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(26, 16, 7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function folder(ctx, H, x, y, s, col) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -40, -32, 36, 14, 5); ctx.fillStyle = H.mixHex(col, '#000000', 0.25); ctx.fill();
  H.roundRect(ctx, -40, -24, 80, 56, 8); ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = 'rgba(10,12,24,0.55)'; ctx.font = H.font('display', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('</>', 0, 5);
  ctx.restore();
}

function magnifier(ctx, H, x, y, s, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#3b4266'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(44, 44); ctx.lineTo(96, 96); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 60, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = acc; ctx.stroke();
  ctx.restore();
}

function cloudVault(ctx, H, K, x, y, s, o) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.glow(ctx, 0, 0, 200, o.acc, 0.18 + 0.06 * Math.sin(o.t * 2));
  ctx.fillStyle = '#dfe5f5';
  for (const [cx, cy, r] of [[-110, 20, 60], [-50, -20, 80], [40, -30, 90], [120, 10, 64], [0, 30, 70]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); }
  H.roundRect(ctx, -170, 10, 340, 80, 40); ctx.fill();
  ctx.fillStyle = '#141826'; ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.label, 0, 40);
  ctx.restore();
  K.drawLock(ctx, x, y - 40 * s, 0.7 * s * (o.lockBig ? 1.2 : 1), { open: o.open || 0, shadow: false });
}

function thought(ctx, H, K, x, y, k, o) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = '#eef1f8';
  ctx.beginPath(); ctx.arc(-20, 105, 10, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-6, 80, 15, 0, Math.PI * 2); ctx.fill();
  H.roundRect(ctx, -150, -50, 300, 110, 50); ctx.fill();
  // key icon
  ctx.save(); ctx.translate(-95, 5); ctx.rotate(-0.4 + Math.sin(o.t * 3) * 0.1);
  ctx.fillStyle = o.acc; ctx.strokeStyle = '#6b5a10'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-14, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillRect(0, -5, 38, 10); ctx.fillRect(26, 5, 7, 11); ctx.fillRect(16, 5, 6, 8);
  ctx.restore();
  ctx.fillStyle = '#141826'; ctx.font = H.font('display', 30); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(o.text, -40, 6);
  ctx.restore();
}

function slab(ctx, H, K, x, y, land, text) {
  if (land <= 0) return;
  const s = K.popIn(land, 0, 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.1); ctx.scale(1.5 - 0.5 * Math.min(1, s), 1.5 - 0.5 * Math.min(1, s));
  ctx.globalAlpha = H.clamp(land * 2, 0, 1);
  ctx.font = K.font.display(48);
  const w = Math.min(560, ctx.measureText(text).width + 70);
  ctx.fillStyle = 'rgba(20,10,14,0.75)'; H.roundRect(ctx, -w / 2, -48, w, 96, 16); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = RED; H.roundRect(ctx, -w / 2, -48, w, 96, 16); ctx.stroke();
  ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let fs = 48; while (fs > 26 && ctx.measureText(text).width > w - 50) { fs -= 2; ctx.font = K.font.display(fs); }
  ctx.fillText(text, 0, 3);
  ctx.restore();
}

function quoteCard(ctx, H, K, x, y, k, text, by, acc) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  H.roundRect(ctx, -340, -80, 680, 160, 26); ctx.fillStyle = 'rgba(244,246,251,0.97)'; ctx.fill();
  ctx.fillStyle = acc; H.roundRect(ctx, -340, -80, 14, 160, 7); ctx.fill();
  ctx.fillStyle = '#141826'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = H.fitText(ctx, text, 'display', 50, 28, 600).font;
  ctx.fillText(text, 0, -14);
  ctx.fillStyle = '#5a6380'; ctx.font = H.font('ui', 26); ctx.fillText(by ? `— ${by}` : '', 0, 46);
  ctx.restore();
}

function shed(ctx, H, K, x, y, s, o) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 340);
  // body + roof
  H.roundRect(ctx, -150, -230, 300, 230, 10); ctx.fillStyle = '#3a3550'; ctx.fill();
  ctx.fillStyle = '#2c2840'; ctx.fillRect(60, -230, 90, 230);
  ctx.beginPath(); ctx.moveTo(-175, -225); ctx.lineTo(0, -310); ctx.lineTo(175, -225); ctx.closePath(); ctx.fillStyle = '#4a4466'; ctx.fill();
  // doorway with light (rack inside)
  const dw = 110, dh = 170, dx = -55, dy = -170;
  ctx.fillStyle = '#0b0c16'; ctx.fillRect(dx, dy, dw, dh);
  if (o.open > 0) {
    ctx.save(); ctx.globalAlpha = H.clamp(o.open, 0, 1);
    ctx.fillStyle = H.rgba('#fff2b0', 0.85); ctx.fillRect(dx, dy, dw, dh);
    ctx.beginPath(); ctx.moveTo(dx, 0); ctx.lineTo(dx + dw, 0); ctx.lineTo(dx + dw + 120, 60); ctx.lineTo(dx - 120, 60); ctx.closePath();
    ctx.fillStyle = H.rgba('#fff2b0', 0.25); ctx.fill();
    ctx.restore();
    K.drawServerRack(ctx, 0, -8, 0.62, { t: o.t, activity: 1, shadow: false });
  }
  // the door swings out (perspective squash)
  const sw = Math.cos(H.clamp(o.open, 0, 1.2) * Math.PI * 0.45);
  ctx.save(); ctx.translate(dx, dy);
  ctx.fillStyle = '#6a5440'; ctx.fillRect(0, 0, dw * Math.max(0.12, sw) * (o.open > 0 ? 1 : 1), dh);
  ctx.fillStyle = '#4e3d2e'; ctx.fillRect(dw * Math.max(0.12, sw) - 16, dh / 2 - 6, 8, 12);
  ctx.restore();
  // little window with blinking LEDs
  H.roundRect(ctx, 80, -190, 50, 40, 6); ctx.fillStyle = '#141a33'; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.fillStyle = H.hash(i, Math.floor(o.t * 4)) > 0.4 ? RED : '#35304a'; ctx.fillRect(90 + i * 12, -175, 7, 7); }
  ctx.restore();
}

function screen(ctx, H, K, x, y, k, o) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  H.roundRect(ctx, -150, -95, 300, 190, 18); ctx.fillStyle = '#1b2038'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = o.warned > 0 ? o.acc : RED; H.roundRect(ctx, -150, -95, 300, 190, 18); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.font = H.font('display', 30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.label, 0, -55);
  // a little building being picked at by a tiny drone
  ctx.fillStyle = '#4b5a98'; H.roundRect(ctx, -40, -20, 80, 100, 6); ctx.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = H.hash(r * 2 + c, Math.floor(o.t * 2)) > 0.5 ? '#ffe7a8' : '#2a3050'; ctx.fillRect(-28 + c * 34, -8 + r * 28, 22, 16); }
  const ax = 85 + Math.sin(o.t * 3) * 8;
  ctx.fillStyle = '#2b3150'; H.roundRect(ctx, ax - 30, 0, 60, 30, 14); ctx.fill();
  ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(ax - 8, 15, 5, 0, Math.PI * 2); ctx.arc(ax + 8, 15, 5, 0, Math.PI * 2); ctx.fill();
  if (Math.sin(o.t * 6) > 0) { ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-110, 60); ctx.lineTo(-90, 25); ctx.lineTo(-70, 60); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (o.warned > 0) K.drawLabel(ctx, x, y + 140, K.popIn(o.warned, 0, 1), { text: o.wtext, size: 26, accent: true, dot: false });
}

// faceless hooded cartoon figure (generic; two glowing eyes), bottom-centre anchored, ~120x260 at scale 1
function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0;
  const bob = Math.sin(t * 1.5) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 110);
  const cloak = '#343a5a', cloakS = '#252a44';
  for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(side * 14, -70 + bob);
    H.roundRect(ctx, -9, 0, 18, 66, 8); ctx.fillStyle = '#14162a'; ctx.fill();
    H.roundRect(ctx, -12, 58, 30, 14, 7); ctx.fillStyle = '#0c0d18'; ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, bob);
  ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.lineTo(54, -62); ctx.quadraticCurveTo(58, -110, 34, -178); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = cloakS; ctx.fillRect(18, -190, 60, 140); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}
