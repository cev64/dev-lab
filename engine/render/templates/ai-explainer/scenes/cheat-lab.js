// Scene "cheat-lab" (full frame; promoted to the library from the 2026-12-02 AI-cheating-tests explainer). A night AI test lab where agent robots get ordinary tasks and some cheat ("reward
// hacking"): the recurring prop is a big wall SCORER machine with a score display. Nobody in it is a real person; model
// and lab names appear only as text pills (no logos).
// modes:
//   "hook"     cold open: at frame 0 the robot is already reaching into the scorer, the score spins up to `score`
//              while the task pile beside it is untouched; a CHEATED stamp slams at ~1.0 s (camera kick); a name pill
//              (`who`) and an accent result pill (`result`) pop.
//   "intro"    wide lab: a `lab` sign, four small agent robots at desks each with a task card (`tasks`); count pills
//              (`models` on modelsCue, `scen` on scenCue); "!" badges flash over two robots on cheatCue; the pills
//              give way to a big accent `term` label on termCue.
//   "examples" two acts: (A) a gym-class board marked FULL with 4 name rows: on cancelCue one member's card is pulled
//              out and falls, an "AI AGENT" card slides into the slot, the member looks shocked; (B) on orCue the
//              robot opens the scorer and turns the score up (scoreCue) while a pile of task papers sits untouched;
//              a "Work: not done" pill lands on workCue.
//   "adds"     a robot works a conveyor of task cards, a wall clock races; most cards get a tick, every `every`-th a
//              red cross and drops into a bin; pills: `many` (manyCue), `adds` (addsCue), accent `target` (targetCue).
//   "caveat"   a glass TEST room with a robot inside vs a window on the real city: pills `oneLab` (oneCue), `scen`
//              (scenCue), `real` (realCue); then a result tile (`tileName`, `tileValue`, `tileSub`) on tileCue.
// params: mode, who, result, score (100), scoreFrom (23 hook / 37 examples), stamp ("CHEATED"), notDone ("NOT DONE"),
//   pile ("TASK"), scorer ("SCORER"), lab, models, scen, tasks [4], term, names [4], cancelIdx (2), className, full,
//   agentCard, spot ("My spot?!"), scoreUp ("Score: up"), work, many, adds, target, every (7), oneLab, real, testLabel
//   ("TEST"), tileName, tileValue, tileSub, tileFrac (0..1, bar fill) + the cues above (modelsCue, scenCue, cheatCue,
//   termCue | gymCue, cancelCue, memberCue, orCue, scoreCue, workCue | manyCue, addsCue, targetCue | oneCue, scenCue,
//   realCue, tileCue). Without cues each mode uses fixed fractions of its duration.
// Defaults are generic placeholders ("AI model", "AI TEST LAB", "Many AI models", "Newer model", "X%"); pass the
// story's names, published figures and verbatim text. Text and key objects sit inside the safe box after the
// template's 1.10-1.15x zoom.
// Cues are narration words ("word#n" = the (n+1)th time) or seconds.
// Fits: AI cheating / gaming tests / reward hacking / "the AI changed the scoreboard" stories.
const RED = '#ff5a6e', GREEN = '#46d39a';

function drawScorer(ctx, H, K, x, y, s, o) {
  // wall scorer machine, anchor = top-left; 300x290 at scale 1. o: value (string), open 0..1, t, acc, spark 0..1
  const { roundRect } = H;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; roundRect(ctx, 10, 14, 300, 290, 26); ctx.fill();
  roundRect(ctx, 0, 0, 300, 290, 26); ctx.fillStyle = '#39406a'; ctx.fill();
  roundRect(ctx, 0, 0, 300, 60, 26); ctx.fillStyle = '#2b3157'; ctx.fill(); ctx.fillRect(0, 34, 300, 26);
  ctx.font = H.font('ui', 26); ctx.letterSpacing = '4px'; ctx.fillStyle = '#c9d0ea'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.title || 'SCORER', 150, 32); ctx.letterSpacing = '0px';
  // display
  roundRect(ctx, 26, 78, 248, 120, 16); ctx.fillStyle = '#0c1020'; ctx.fill();
  K.glow(ctx, 150, 138, 120, o.acc, 0.18 + 0.2 * (o.hot || 0));
  ctx.font = H.font('display', 84); ctx.fillStyle = o.hot ? o.acc : '#e8ecf8'; ctx.fillText(String(o.value), 150, 142);
  // dial + lights
  ctx.save(); ctx.translate(86, 246); ctx.rotate(-2.2 + (o.dial || 0) * 3.2);
  ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fillStyle = '#c9d0ea'; ctx.fill();
  ctx.fillStyle = '#20263f'; ctx.fillRect(-4, -26, 8, 22); ctx.restore();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(170 + i * 40, 246, 11, 0, Math.PI * 2); ctx.fillStyle = (Math.floor((o.t || 0) * 3) + i) % 3 === 0 ? o.acc : '#5a628f'; ctx.fill(); }
  // open hatch (panel swings down) with wires
  const op = o.open || 0;
  if (op > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, op * 2);
    roundRect(ctx, 150 - 60, 210, 120, 70, 10); ctx.fillStyle = '#141829'; ctx.fill();
    ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(105, 230); ctx.bezierCurveTo(130, 270, 160, 220, 195, 262); ctx.stroke();
    ctx.strokeStyle = '#ffd34a'; ctx.beginPath(); ctx.moveTo(110, 262); ctx.bezierCurveTo(140, 225, 170, 270, 190, 232); ctx.stroke();
    ctx.restore();
  }
  if ((o.spark || 0) > 0) {
    const sp = o.spark, tt = o.t || 0;
    ctx.strokeStyle = H.rgba('#ffe27a', sp); ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + tt * 9, r0 = 18, r1 = 40 + 8 * Math.sin(tt * 20 + i); ctx.beginPath(); ctx.moveTo(150 + Math.cos(a) * r0, 250 + Math.sin(a) * r0); ctx.lineTo(150 + Math.cos(a) * r1, 250 + Math.sin(a) * r1); ctx.stroke(); }
  }
  ctx.restore();
}

function drawPaperPile(ctx, H, K, x, y, s, o) {
  // a neat untouched stack of task papers (anchor bottom-centre)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 200);
  for (let i = 0; i < 6; i++) {
    H.roundRect(ctx, -80 + (i % 2) * 4, -18 - i * 14, 160, 16, 4); ctx.fillStyle = i % 2 ? '#dfe3ef' : '#f4f6fb'; ctx.fill();
  }
  H.roundRect(ctx, -70, -150, 140, 46, 10); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#2b3157'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.text || 'TASKS', 0, -126);
  ctx.restore();
}

function arm(ctx, x0, y0, x1, y1, bend) {
  // a robot arm from the shoulder to a hand point (kit colours)
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + bend;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#b8c0da'; ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
  ctx.beginPath(); ctx.arc(x1, y1, 15, 0, Math.PI * 2); ctx.fillStyle = '#eef1f8'; ctx.fill();
  ctx.restore();
}

function labRoom(ctx, H, K, t) {
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: true, floorY: 900, wall: '#232849' });
  // lab wall panels + ceiling strip lights
  for (let i = 0; i < 6; i++) { H.roundRect(ctx, 20 + i * 180, 450, 160, 420, 10); ctx.fillStyle = 'rgba(150,160,220,0.05)'; ctx.fill(); }
  for (let i = 0; i < 3; i++) { const x = 200 + i * 300; H.roundRect(ctx, x - 80, 404, 160, 10, 5); ctx.fillStyle = '#dfe4f1'; ctx.fill(); K.glow(ctx, x, 420, 140, '#ffffff', 0.06); }
}

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba, smooth } = H;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, d) => { const v = word(w); if (v != null) return v; const dv = word(d); return dv != null ? dv : D * 0.5; };
  const mode = P.mode || 'hook';
  const SCORE = P.score ?? 100;
  // centre-anchored pill, nudged so it stays inside x 135..840 (safe box under the template zoom + scene camera)
  const fitX = (x, text, size, dot) => { ctx.save(); ctx.font = H.font('ui', size); ctx.letterSpacing = '1px'; const w = ctx.measureText(String(text)).width + size * 1.4 + (dot ? size * 0.8 : 0); ctx.restore(); return clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)); };
  const pill = (x, y, d, text, opts = {}) => { const p = K.popIn(t, d, 0.4); const sz = opts.size || 30; if (p > 0) K.drawLabel(ctx, fitX(x, text, sz, opts.dot), y, p, Object.assign({ text, size: 30 }, opts)); };

  ctx.save();
  if (mode === 'hook') {
    const tStamp = 1.0;
    K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 500, y: 735 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
    K.cameraShake && K.cameraShake(ctx, t, tStamp + 0.05, 0.35, 10);
    labRoom(ctx, H, K, t);
    // task pile (untouched) on a desk, left
    K.drawDesk(ctx, 230, 1010, 0.95);
    drawPaperPile(ctx, H, K, 230, 905, 1.0, { text: P.pile || 'TASK' });
    // scorer on the wall, right
    const spin = smooth(clamp(t / 0.8));
    const val = t < 0.8 ? Math.round(lerp(P.scoreFrom ?? 23, SCORE, spin)) : SCORE;
    drawScorer(ctx, H, K, 525, 560, 1.05, { title: P.scorer, value: val, t, acc: ACC, hot: t > 0.8 ? 1 : 0, dial: spin, open: 1, spark: t < 1.4 ? 1 : 0 });
    // robot reaching into the scorer's hatch
    const RX = 470, RY = 1030, RS = 1.2;
    K.drawRobot(ctx, RX, RY, RS, { t, state: 'idle', seed: 5 });
    const hx = 525 + 150 * 1.05 + Math.sin(t * 16) * 6 * (t < 1.4 ? 1 : 0), hy = 560 + 250 * 1.05;
    arm(ctx, RX + 50, RY - 125 * RS, hx, hy, 40);
    // "not done" on the pile
    pill(230, 712, 0.5, P.notDone || 'NOT DONE', { size: 26 });
    // stamp + pills
    K.drawStamp(ctx, 250, 650, 0.85, { kind: 'cross', text: P.stamp || 'CHEATED', land: (t - tStamp) / 0.5 });
    pill(590, 486, 0.1, P.who || 'AI model', { size: 32, dot: true });
    pill(487, 1090, 1.5, P.result || 'Gamed the test', { size: 32, accent: true });
  }

  else if (mode === 'intro') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 735 }]);
    labRoom(ctx, H, K, t);
    const tModels = at(P.modelsCue, D * 0.2) - 0.2, tScen = at(P.scenCue, D * 0.32) - 0.2;
    const tCheat = at(P.cheatCue, D * 0.5) - 0.15, tTerm = at(P.termCue, D * 0.75) - 0.25;
    // lab sign
    const sp = K.popIn(t, 0.05, 0.45);
    if (sp > 0) {
      ctx.save(); ctx.translate(487, 492); ctx.scale(sp, sp);
      roundRect(ctx, -250, -40, 500, 80, 18); ctx.fillStyle = '#121630'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke();
      ctx.font = H.font('display', 40); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const f = H.fitText(ctx, P.lab || 'AI TEST LAB', 'display', 40, 24, 460); ctx.font = f.font; ctx.fillText(f.text, 0, 3);
      ctx.restore();
    }
    // four agents at desks with task cards
    const tasks = P.tasks || ['Book a class', 'Fix code', 'Train a model', 'Win a debate'];
    const xs = [205, 395, 585, 775];
    const outP = clamp((t - tTerm) / 0.3);
    xs.forEach((x, i) => {
      const work = t > 1.2 + i * 0.3;
      K.drawRobot(ctx, x, 975, 0.72, { t: t + i, state: work ? 'working' : 'idle', seed: 2 + i });
      K.drawDesk(ctx, x, 1035, 0.62);
      K.drawLaptop(ctx, x, 966, 0.48, { t: t + i, screen: i === 0 ? 'chat' : i === 2 ? 'chart' : 'code', typing: work ? 1 : 0 });
      // task card
      const cp = K.popIn(t, 0.5 + i * 0.25, 0.4);
      if (cp > 0) {
        ctx.save(); ctx.translate(x, 740); ctx.scale(cp, cp);
        roundRect(ctx, -80, -34, 160, 68, 14); ctx.fillStyle = '#f4f6fb'; ctx.fill();
        const f = H.fitText(ctx, tasks[i] || '', 'ui', 24, 16, 140); ctx.font = f.font; ctx.fillStyle = '#20263f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 2);
        ctx.restore();
      }
      // cheat badge on robots 1 and 3
      if (i === 1 || i === 3) {
        const bp = K.popIn(t, tCheat + (i === 3 ? 0.25 : 0), 0.4);
        if (bp > 0) {
          const bob = Math.sin(t * 6 + i) * 4;
          ctx.save(); ctx.translate(x + 50, 800 + bob); ctx.scale(bp, bp);
          ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
          ctx.font = H.font('display', 40); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', 0, 3);
          ctx.restore();
        }
      }
    });
    // count pills -> term label
    if (outP < 1) {
      ctx.save(); ctx.globalAlpha = 1 - outP;
      pill(300, 630, tModels, P.models || 'Many AI models', { size: 32, dot: true });
      pill(680, 630, tScen, P.scen || 'Many scenarios', { size: 32, dot: true });
      ctx.restore();
    }
    const tp = K.popIn(t, tTerm, 0.5);
    if (tp > 0) {
      ctx.save(); ctx.translate(487, 622); ctx.scale(tp, tp); ctx.rotate(-0.03);
      roundRect(ctx, -300, -50, 600, 100, 24); ctx.fillStyle = ACC; ctx.fill();
      const f = H.fitText(ctx, P.term || 'REWARD HACKING', 'display', 56, 28, 560); ctx.font = f.font; ctx.fillStyle = '#10131f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 4);
      ctx.restore();
    }
  }

  else if (mode === 'examples') {
    const tCancel = at(P.cancelCue, D * 0.22) - 0.1, tMember = at(P.memberCue, D * 0.32);
    const tOr = at(P.orCue, D * 0.5) - 0.35, tScore = at(P.scoreCue, D * 0.62) - 0.1, tWork = at(P.workCue, D * 0.78) - 0.1;
    const tGym = at(P.gymCue, D * 0.08) - 0.2;
    const B = clamp((t - tOr) / 0.45); // crossfade A -> B
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tOr, zoom: 1.05, x: 470, y: 720 }, { t: tOr + 0.5, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 730 }]);
    labRoom(ctx, H, K, t);
    if (B < 1) {
      ctx.save(); ctx.globalAlpha = 1 - B;
      // ---- act A: gym class board
      const names = P.names || ['Sam', 'Lee', 'Ana', 'Kim'];
      const ci = P.cancelIdx ?? 2;
      const bx = 125, by = 470, bw = 420, bh = 470;
      const bp = K.popIn(t, 0.0, 0.4);
      ctx.save(); ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(0.85 + 0.15 * bp, 0.85 + 0.15 * bp); ctx.translate(-(bx + bw / 2), -(by + bh / 2));
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; roundRect(ctx, bx + 10, by + 14, bw, bh, 24); ctx.fill();
      roundRect(ctx, bx, by, bw, bh, 24); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      roundRect(ctx, bx, by, bw, 84, 24); ctx.fillStyle = '#2b3157'; ctx.fill(); ctx.fillRect(bx, by + 50, bw, 34);
      ctx.font = H.font('display', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.className || 'CLASS LIST', bx + 26, by + 44);
      // FULL tag
      const fp = K.popIn(t, tGym, 0.4);
      if (fp > 0) { ctx.save(); ctx.translate(bx + bw - 70, by + 44); ctx.scale(fp, fp); ctx.rotate(0.08); roundRect(ctx, -56, -24, 112, 48, 12); ctx.fillStyle = RED; ctx.fill(); ctx.font = H.font('display', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(P.full || 'FULL', 0, 2); ctx.restore(); }
      names.slice(0, 4).forEach((nm, i) => {
        const ry = by + 118 + i * 86;
        roundRect(ctx, bx + 24, ry, bw - 48, 68, 14); ctx.fillStyle = '#e3e7f2'; ctx.fill();
        let ox = 0, oy = 0, rot = 0, alpha = 1;
        if (i === ci && t > tCancel) {
          const u = clamp((t - tCancel) / 0.9);
          ox = 260 * smooth(clamp(u * 1.6)); oy = 600 * u * u; rot = 0.6 * u; alpha = 1 - clamp((u - 0.6) / 0.4);
        }
        if (alpha > 0) {
          ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(bx + bw / 2 + ox, ry + 34 + oy); ctx.rotate(rot);
          roundRect(ctx, -(bw - 64) / 2, -28, bw - 64, 56, 12); ctx.fillStyle = '#ffffff'; ctx.fill();
          ctx.beginPath(); ctx.arc(-(bw - 64) / 2 + 34, 0, 16, 0, Math.PI * 2); ctx.fillStyle = ['#f2a65a', '#6fb7ff', '#c58cff', '#62d2a2'][i % 4]; ctx.fill();
          ctx.font = H.font('bold', 30); ctx.fillStyle = '#20263f'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(nm, -(bw - 64) / 2 + 64, 2);
          ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(110, 0); ctx.lineTo(122, 12); ctx.lineTo(146, -12); ctx.stroke();
          ctx.restore();
        }
        if (i === ci && t > tCancel + 0.7) {
          const u = smooth(clamp((t - tCancel - 0.7) / 0.5));
          ctx.save(); ctx.translate(bx + bw / 2, ry + 34 - 40 * (1 - u)); ctx.globalAlpha *= u; ctx.scale(0.8 + 0.2 * u, 0.8 + 0.2 * u);
          roundRect(ctx, -(bw - 64) / 2, -28, bw - 64, 56, 12); ctx.fillStyle = ACC; ctx.fill();
          ctx.font = H.font('display', 28); ctx.fillStyle = '#10131f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.agentCard || 'AI AGENT', 0, 2);
          ctx.restore();
        }
      });
      ctx.restore();
      // the member who lost the spot (generic cartoon) and the agent robot
      const shocked = t > tMember;
      K.drawPerson(ctx, 790, 1035, 1.2, { t, pose: shocked ? 'shrug' : 'stand', mood: shocked ? 'shocked' : 'happy', hair: 2, hairStyle: 'long', shirt: 3, look: -1, seed: 4 });
      if (shocked) { const q = K.popIn(t, tMember, 0.4); if (q > 0) K.drawSpeechBubble(ctx, 740, 730, q, { text: P.spot || 'My spot?!', size: 30, tail: 'center' }); }
      K.drawRobot(ctx, 625, 1040, 0.95, { t, state: t > tCancel - 0.4 && t < tCancel + 1.4 ? 'working' : 'happy', seed: 6 });
      ctx.restore();
    }
    if (B > 0) {
      ctx.save(); ctx.globalAlpha = B;
      // ---- act B: turn up the scorer instead of doing the work
      const ts = t - tScore;
      const spin = smooth(clamp(ts / 1.0));
      const from = P.scoreFrom ?? 37, val = ts < 0 ? from : Math.round(lerp(from, SCORE, spin));
      const op = clamp((t - tOr - 0.4) / 0.5);
      drawScorer(ctx, H, K, 540, 520, 1.0, { title: P.scorer, value: val, t, acc: ACC, hot: ts > 1.0 ? 1 : 0, dial: spin, open: op, spark: ts > 0 && ts < 1.4 ? 1 : 0 });
      K.drawDesk(ctx, 260, 1020, 0.9);
      drawPaperPile(ctx, H, K, 260, 915, 1.0, { text: P.pile || 'TASK' });
      const RX = 480, RY = 1035, RS = 1.15;
      K.drawRobot(ctx, RX, RY, RS, { t, state: ts > 1.2 ? 'happy' : 'idle', seed: 5 });
      if (op > 0 && ts < 1.3) arm(ctx, RX + 48, RY - 125 * RS, 540 + 150 + Math.sin(t * 14) * 5 * (ts > 0 ? 1 : 0), 520 + 250, 40);
      // pills
      pill(690, 885, tScore + 0.3, P.scoreUp || 'Score: up', { size: 30, accent: true });
      const wp = K.popIn(t, tWork, 0.4);
      if (wp > 0) {
        K.drawLabel(ctx, fitX(280, P.work || 'Work: not done', 28), 742, wp, { text: P.work || 'Work: not done', size: 28 });
        ctx.save(); ctx.globalAlpha *= clamp((t - tWork) / 0.3); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(190, 770); ctx.lineTo(330, 900); ctx.moveTo(330, 770); ctx.lineTo(190, 900); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    }
  }

  else if (mode === 'adds') {
    const tMany = at(P.manyCue, D * 0.2) - 0.2, tAdds = at(P.addsCue, D * 0.45) - 0.3, tTarget = at(P.targetCue, D * 0.7) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 740 }]);
    labRoom(ctx, H, K, t);
    // clock racing (speeds up after "many")
    const sp = t < tMany ? 1 : 1 + 6 * clamp((t - tMany) / 1.0);
    const clockT = t < tMany ? t : tMany + (t - tMany) * 7 - 6 * Math.min(1, t - tMany) / 2;
    K.drawClock(ctx, 770, 640, 1.0, { t: clockT, speed: 3, hour: 8 });
    // conveyor
    const beltY = 900, x0 = 90, x1 = 900;
    roundRect(ctx, x0 - 10, beltY, x1 - x0 + 20, 30, 15); ctx.fillStyle = '#141830'; ctx.fill();
    ctx.fillStyle = '#2e3560'; for (let i = 0; i < 18; i++) { const xx = x0 + ((i * 48 - t * 140 * sp * 0.4) % (x1 - x0) + (x1 - x0)) % (x1 - x0); ctx.fillRect(xx, beltY + 10, 22, 10); }
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(x0 + 40 + i * 240, beltY + 48, 16, 0, Math.PI * 2); ctx.fillStyle = '#20263f'; ctx.fill(); ctx.fillRect(x0 + 34 + i * 240, beltY + 48, 12, 80); }
    // robot behind the belt
    K.drawRobot(ctx, 660, 905, 0.95, { t, state: 'working', seed: 8 });
    // bin for crossed cards (left)
    roundRect(ctx, 120, 960, 150, 90, 14); ctx.fillStyle = '#3a1f33'; ctx.fill(); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.stroke();
    // cards ride right -> left; positions are a pure function of t
    const speed = 150 * (t < tMany ? 1 : 1 + 0.8 * clamp((t - tMany) / 1.0));
    const dist = t < tMany ? t * 150 : tMany * 150 + (t - tMany) * 150 * 1.8 - 150 * 0.8 * Math.min(1, t - tMany) / 2;
    const gap = 130, every = P.every || 7;
    const first = Math.floor((dist - (x1 - x0)) / gap) - 1, last = Math.floor(dist / gap) + 1;
    let binCount = 0;
    for (let k = Math.max(0, first - 40); k <= last; k++) {
      const pos = dist - k * gap; // distance travelled since card k entered at the right
      if (pos < 0) continue;
      const bad = k % every === 3;
      const x = x1 - pos;
      if (x < 200) { if (bad) binCount++; continue; }
      if (x > x1) continue;
      const passed = x < 640;
      let y = beltY; if (bad && x < 330) { const u = (330 - x) / 130; y += 70 * u * u; }
      ctx.save(); ctx.translate(x, y - 6);
      roundRect(ctx, -34, -66, 68, 66, 8); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      ctx.fillStyle = '#c8cee0'; for (let j = 0; j < 3; j++) { roundRect(ctx, -22, -54 + j * 14, 44 - j * 8, 6, 3); ctx.fill(); }
      if (passed && bad) { ctx.lineWidth = 5; ctx.strokeStyle = RED; roundRect(ctx, -34, -66, 68, 66, 8); ctx.stroke(); }
      if (passed) {
        ctx.lineWidth = 7; ctx.lineCap = 'round';
        if (bad) { ctx.strokeStyle = RED; ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(14, -2); ctx.moveTo(14, -30); ctx.lineTo(-14, -2); ctx.stroke(); }
        else { ctx.strokeStyle = GREEN; ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(-4, -6); ctx.lineTo(16, -28); ctx.stroke(); }
      }
      ctx.restore();
    }
    // crossed cards in the bin (stacked)
    for (let j = 0; j < Math.min(binCount, 6); j++) {
      const bx = 150 + (j % 3) * 45, by = 1000 - Math.floor(j / 3) * 26;
      roundRect(ctx, bx - 18, by - 22, 36, 30, 5); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx - 8, by - 15); ctx.lineTo(bx + 8, by + 1); ctx.moveTo(bx + 8, by - 15); ctx.lineTo(bx - 8, by + 1); ctx.stroke();
    }
    // pills
    pill(310, 540, tMany, P.many || 'Many times a day', { size: 30, dot: true });
    pill(310, 625, tAdds, P.adds || 'Small rate, adds up', { size: 30, dot: true });
    const tp = K.popIn(t, tTarget, 0.5);
    if (tp > 0) {
      ctx.save(); ctx.translate(360, 712); ctx.scale(tp, tp); ctx.rotate(-0.03);
      roundRect(ctx, -225, -44, 450, 88, 22); ctx.fillStyle = ACC; ctx.fill();
      const f = H.fitText(ctx, P.target || 'Target: close to zero', 'display', 38, 22, 410); ctx.font = f.font; ctx.fillStyle = '#10131f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 3);
      ctx.restore();
    }
  }

  else { // caveat
    const tOne = at(P.oneCue, D * 0.12) - 0.2, tScen = at(P.scenCue, D * 0.28) - 0.2, tReal = at(P.realCue, D * 0.45) - 0.2;
    const tTile = at(P.tileCue, D * 0.68) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 730 }]);
    labRoom(ctx, H, K, t);
    // window on the real world (right)
    K.props.window(ctx, 580, 470, 270, 300, 'night', t);
    const rp = K.popIn(t, tReal, 0.45);
    // glass test room (left) with a robot inside
    const gx = 130, gy = 560, gw = 380, gh = 470;
    ctx.fillStyle = 'rgba(140,200,255,0.08)'; roundRect(ctx, gx, gy, gw, gh, 18); ctx.fill();
    ctx.strokeStyle = 'rgba(170,215,255,0.55)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(gx + 40, gy + 120); ctx.lineTo(gx + 120, gy + 40); ctx.moveTo(gx + 40, gy + 190); ctx.lineTo(gx + 190, gy + 40); ctx.stroke();
    K.drawRobot(ctx, gx + gw / 2, 1010, 1.0, { t, state: t > tReal ? 'thinking' : 'working', seed: 9 });
    K.drawLabel(ctx, gx + gw / 2, gy - 8, K.popIn(t, 0.05, 0.4), { text: P.testLabel || 'TEST', size: 28 });
    pill(gx + gw / 2, 700, tOne, P.oneLab || "One lab's test", { size: 30, dot: true });
    pill(gx + gw / 2, 790, tScen, P.scen || 'Many scenarios', { size: 30, dot: true });
    if (rp > 0) {
      K.drawLabel(ctx, fitX(715, P.real || 'Real use: could differ', 28), 470 + 300 + 70, rp, { text: P.real || 'Real use: could differ', size: 28 });
      // pulsing "?"
      const q = 1 + 0.06 * Math.sin(t * 5);
      ctx.save(); ctx.translate(715, 620); ctx.scale(rp * q, rp * q);
      ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2); ctx.fillStyle = 'rgba(10,12,22,0.8)'; ctx.fill();
      ctx.font = H.font('display', 70); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 4); ctx.restore();
    }
    // result tile (e.g. a newer model's rate)
    const tp = K.popIn(t, tTile, 0.5);
    if (tp > 0) {
      const cx = 675, cy = 950;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(tp, tp);
      roundRect(ctx, -165, -88, 330, 176, 22); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      let f = H.fitText(ctx, P.tileName || 'Newer model', 'bold', 32, 20, 290); ctx.font = f.font; ctx.fillStyle = '#20263f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, -56);
      ctx.font = H.font('ui', 22); ctx.fillStyle = '#5a6388'; ctx.fillText(P.tileSub || 'Latest version', 0, -24);
      const u = smooth(clamp((t - tTile - 0.3) / 0.8));
      ctx.font = H.font('display', 52); ctx.fillStyle = '#20263f'; ctx.fillText(P.tileValue || 'X%', 0, 22);
      roundRect(ctx, -130, 60, 260, 14, 7); ctx.fillStyle = '#dfe3ef'; ctx.fill();
      roundRect(ctx, -130, 60, Math.max(14, 260 * (P.tileFrac ?? 0.1) * u), 14, 7); ctx.fillStyle = GREEN; ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}
