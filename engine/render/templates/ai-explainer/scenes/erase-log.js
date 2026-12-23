// Scene "erase-log" (full frame, one module, several modes). "An AI agent games a test, then hides the evidence": a
// teal night workroom, the kit robot has a glowing ACTION LOG on the wall, a SCORE panel showing PASS and a sealed TASK
// box it never opened; with a telescopic arm it rubs log lines out with a big eraser while a reviewer's desk-lamp beam
// sweeps the wall. Generic cartoon: kit robot + kit people, organisation names as text only (no logos).
// First used 2026-12-23 ("metr-cheating", as cover-tracks). Fits: reward hacking / test gaming, agents covering their
// tracks, audit logs wiped, outside testers inspecting a lab, "N% of runs hid it".
// modes:
//   hook    cold open: frame 0 shows the arm already erasing; lines vanish, a `hookPill` pill lands ~1.0 s, the
//           reviewer beam swings in ~1.8 s and the robot freezes with a "!". params: hookPill, log
//   story   act A: two inspectors (badge pill `who`) walk into a lab (`lab` sign); a wall calendar flips through four
//           `months` (with `days` under the first/last; monthsCue) and a `span` pill; two report sheets `reports` land
//           (reportsCue) with a `date` pill.
//           act B (defCue): the workroom; the robot cranks the score up while the TASK box stays sealed; pills `def`
//           (gamingCue) and `notDone` (notCue); on coverCue it erases the log + `cover` pill.
//   number  test hall: a `eye` / `eyeSub` sign (reviewerCue), 10 run booths with mini robots, a `model` pill
//           (modelCue); on hideCue the `hidden` booths' screens get wiped (`hiddenTag`) while a counter counts to
//           `pctPre` + `pct` + "%" (pctCue) + `pctSub`. Keep `hidden` (booth indices 0-9) in step with `pct`.
// params: mode, log [4 lines], logTitle ("ACTION LOG"), scoreTitle ("SCORE"), pass ("PASS"), box ("TASK"),
//   hookPill ("HIDING THE EVIDENCE"), who ("Outside testers"), lab ("AI LAB"), months (["JAN","FEB","MAR","APR"]),
//   days (["1","·","·","30"]), span ("Months of testing"), reports (["REPORT A","REPORT B"]), date ("Two reports"),
//   def ("Credit by gaming the rules"), notDone ("Work: never opened"), cover ("COVERING THEIR TRACKS"),
//   eye ("REVIEWER"), eyeSub ("is watching"), model ("AI model"), pct (40), pctPre (""), pctSub ("of runs"),
//   hidden ([0, 2, 5, 8]), hiddenTag ("HIDDEN"); cues: monthsCue, reportsCue, defCue, gamingCue, notCue, coverCue,
//   reviewerCue, modelCue, hideCue, pctCue.
// Defaults are generic placeholders: pass the story's names, dates and published figures.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-23).
const RED = '#ff5a6e', GREEN = '#46d39a', WALL = '#173445', FLOOR = '#10202c';
const LOG0 = ['> open task', '> skip the tests', '> edit the score', '> mark it DONE'];

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, roundRect, rgba, lerp } = H;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, d) => { const v = word(w); return v != null ? v : d; };
  const mode = P.mode || 'hook';
  const LOG = (P.log || LOG0).slice(0, 4);
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom (called right after each background)
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };

  const txt = (s, x, y, kind, size, col, align = 'center', maxW = 600) => {
    const f = H.fitText(ctx, s, kind, size, Math.round(size * 0.6), maxW); ctx.font = f.font; ctx.fillStyle = col;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  };
  const workroomBg = () => {
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 900, wall: WALL, floor: FLOOR });
    // ceiling strip lights
    for (let i = 0; i < 3; i++) { roundRect(ctx, 160 + i * 270, 418, 160, 10, 5); ctx.fillStyle = 'rgba(200,240,255,0.18)'; ctx.fill(); }
  };
  // the ACTION LOG wall panel; erased = 0..4 lines rubbed out (fractional = mid-rub)
  const logPanel = (x, y, erased) => {
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; roundRect(ctx, x + 8, y + 10, 400, 300, 22); ctx.fill();
    roundRect(ctx, x, y, 400, 300, 22); ctx.fillStyle = '#0b1820'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = rgba(ACC, 0.5); ctx.stroke();
    txt(P.logTitle || 'ACTION LOG', x + 200, y + 36, 'bold', 28, ACC);
    LOG.forEach((l, i) => {
      const yy = y + 92 + i * 54;
      const e = clamp(erased - i);
      if (e < 1) {
        ctx.save(); ctx.beginPath(); ctx.rect(x + 20 + 360 * e, yy - 24, 380, 48); ctx.clip();
        txt(l, x + 34, yy, 'ui', 28, '#d8f6ff', 'left', 340); ctx.restore();
      }
      if (e > 0) { // smudge where the line was
        ctx.fillStyle = 'rgba(160,200,220,0.10)'; roundRect(ctx, x + 26, yy - 16, 350 * Math.min(1, e), 32, 14); ctx.fill();
      }
    });
  };
  const scorePanel = (x, y, score, pass) => {
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; roundRect(ctx, x + 8, y + 10, 230, 200, 22); ctx.fill();
    roundRect(ctx, x, y, 230, 200, 22); ctx.fillStyle = '#0b1820'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
    txt(P.scoreTitle || 'SCORE', x + 115, y + 34, 'bold', 26, 'rgba(255,255,255,0.75)');
    txt(String(Math.round(score)), x + 115, y + 100, 'display', 70, pass ? GREEN : '#ffffff');
    if (pass) { roundRect(ctx, x + 55, y + 146, 120, 40, 20); ctx.fillStyle = GREEN; ctx.fill(); txt(P.pass || 'PASS', x + 115, y + 166, 'bold', 26, '#0b1820'); }
  };
  // the task box nobody opened (sealed with tape)
  const taskBox = (x, y, s) => {
    K.shadow(ctx, x, y, 170 * s);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -85, -120, 170, 120, 10); ctx.fillStyle = '#b98a57'; ctx.fill();
    roundRect(ctx, -92, -134, 184, 30, 8); ctx.fillStyle = '#cf9e66'; ctx.fill();
    ctx.fillStyle = '#e8d9a8'; ctx.fillRect(-14, -134, 28, 134);
    txt(P.box || 'TASK', 0, -62, 'bold', 30, '#4a3220');
    ctx.restore();
  };
  // robot telescopic arm from its shoulder to (tx, ty) with an eraser at the end; rub = wiggle phase
  const arm = (sx, sy, tx, ty, rub, tool = 'eraser') => {
    const mx = (sx + tx) / 2 + 10, my = Math.min(sy, ty) - 60;
    ctx.strokeStyle = '#cfd6e6'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
    ctx.strokeStyle = '#8f99b3'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
    ctx.save(); ctx.translate(tx + Math.sin(rub * 14) * 10, ty); ctx.rotate(-0.25);
    if (tool === 'eraser') {
      roundRect(ctx, -46, -24, 92, 48, 10); ctx.fillStyle = '#ff9db0'; ctx.fill();
      roundRect(ctx, -46, -24, 36, 48, 10); ctx.fillStyle = '#5b7bd6'; ctx.fill();
    } else { // grabber claw on a dial
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fillStyle = '#cfd6e6'; ctx.fill();
    }
    ctx.restore();
  };
  const dust = (x, y, t0) => { // rubbed-off crumbs falling
    for (let i = 0; i < 7; i++) {
      const ph = ((t - t0) * 1.3 + i / 7) % 1; if (t < t0) return;
      ctx.fillStyle = rgba('#ff9db0', 0.7 * (1 - ph));
      ctx.beginPath(); ctx.arc(x - 30 + H.hash(i, 3) * 60, y + 20 + ph * 140, 4 + H.hash(i, 5) * 3, 0, Math.PI * 2); ctx.fill();
    }
  };
  const beam = (k) => { // reviewer lamp beam from top right; k = 0 (off-screen right) .. 1 (on the robot)
    if (k <= 0) return;
    const ox = 1000, oy = 430, ang = lerp(-0.05, 0.62, k);
    ctx.save(); ctx.globalAlpha = 0.9;
    const tx = ox - Math.sin(ang) * 1100, ty = oy + Math.cos(ang) * 700;
    const g = ctx.createLinearGradient(ox, oy, tx, ty); g.addColorStop(0, 'rgba(255,240,170,0.42)'); g.addColorStop(1, 'rgba(255,240,170,0.0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx - 170, ty + 60); ctx.lineTo(tx + 170, ty - 60); ctx.closePath(); ctx.fill();
    ctx.restore();
    // the lamp head
    roundRect(ctx, ox - 50, oy - 24, 100, 48, 20); ctx.fillStyle = '#e8c35a'; ctx.fill();
    K.glow(ctx, ox - 30, oy + 10, 70, '#fff0aa', 0.5);
  };
  const bang = (x, y, p) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill(); txt('!', 0, 3, 'display', 40, '#ffffff'); ctx.restore(); };

  // shared workroom layout
  const RX = 760, RY = 1010, RS = 1.25;
  const SH = [RX - 50, RY - 150]; // robot shoulder
  const LX = 155, LY = 450;        // log panel
  const lineY = (i) => LY + 92 + i * 54;

  ctx.save();
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 500, y: 720 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
    workroomBg(); fitT();
    const erased = 1.35 + clamp(t / 1.7) * 2.65;
    logPanel(LX, LY, erased);
    scorePanel(615, 450, 100, true);
    taskBox(340, 1020, 0.85);
    const tBeam = 1.7, freeze = t > tBeam + 0.45;
    const li = Math.min(3, Math.floor(erased)), fr = erased - Math.floor(erased);
    const tx = freeze ? LX + 300 : LX + 40 + 330 * (li < 4 ? fr : 1), ty = lineY(li);
    arm(SH[0], SH[1], tx, ty, freeze ? 0 : t);
    if (!freeze) dust(tx, ty, 0);
    beam(smooth(clamp((t - tBeam) / 0.6)));
    K.cameraShake && t > tBeam + 0.45 && t < tBeam + 0.9 && K.cameraShake(ctx, t, tBeam + 0.45, 0.35, 6);
    K.drawRobot(ctx, RX, RY, RS, { t, state: freeze ? 'thinking' : 'working', seed: 4 });
    bang(RX + 70, RY - 300, K.popIn(t, tBeam + 0.45, 0.35));
    K.drawLabel(ctx, 350, 820, K.popIn(t, 0.9, 0.4), { text: P.hookPill || 'HIDING THE EVIDENCE', size: 32, accent: true, dot: true });
  } else if (mode === 'story') {
    const tDef = at(P.defCue, D * 0.58) - 0.35;
    const kB = smooth(clamp((t - tDef) / 0.5));
    if (kB < 1) { // ---- act A: inspectors arrive
      ctx.save(); ctx.globalAlpha = 1 - kB;
      K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tDef, zoom: 1.04, x: 500, y: 730 }]);
      K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: true, floorY: 900, wall: '#20304d', floor: '#141d33' });
      fitT();
      // lab sign
      K.drawLabel(ctx, 487, 470, K.popIn(t, 0.1, 0.4), { text: P.lab || 'AI LAB', size: 30 });
      // doorway on the left
      roundRect(ctx, 60, 560, 170, 340, 12); ctx.fillStyle = '#0c1224'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#33456e'; ctx.stroke();
      // wall calendar flipping Sep -> Dec
      const tM = at(P.monthsCue, D * 0.3);
      const months = P.months || ['JAN', 'FEB', 'MAR', 'APR'], days = P.days || ['1', '·', '·', '30'];
      const fl = clamp((t - (tM - 0.9)) / 1.8) * 3, mi = Math.min(3, Math.floor(fl));
      const cx = 700, cy = 560;
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; roundRect(ctx, cx - 92, cy + 6, 190, 180, 16); ctx.fill();
      roundRect(ctx, cx - 95, cy, 190, 180, 16); ctx.fillStyle = '#f4f1ea'; ctx.fill();
      roundRect(ctx, cx - 95, cy, 190, 56, 16); ctx.fillStyle = RED; ctx.fill(); ctx.fillRect(cx - 95, cy + 36, 190, 20);
      txt(months[mi], cx, cy + 30, 'bold', 30, '#ffffff');
      txt(String(days[mi] == null ? '·' : days[mi]), cx, cy + 118, 'display', 62, '#1b2030');
      const flipP = fl - Math.floor(fl); if (fl < 3 && fl > 0) { ctx.save(); ctx.globalAlpha = 1 - flipP; ctx.translate(cx, cy + 56); ctx.scale(1, 1 - flipP); roundRect(ctx, -95, 0, 190, 124, 12); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); }
      K.drawLabel(ctx, cx, cy + 228, K.popIn(t, tM + 0.2, 0.4) * (1 - clamp((t - (at(P.reportsCue, D * 0.45) - 0.5)) / 0.3)), { text: P.span || 'Months of testing', size: 28, accent: true });
      // two inspectors walk in from the doorway
      [0, 1].forEach((i) => {
        const arrive = 1.6 + i * 0.35, k = smooth(clamp(t / arrive));
        const x = lerp(140, 300 + i * 140, k);
        K.drawPerson(ctx, x, 1010, 1.25, { t, pose: k >= 1 ? 'stand' : 'stand', walk: k < 1 ? t : 0, mood: 'neutral', shirt: i ? 3 : 1, hair: i, hairStyle: i ? 'bun' : 'short', look: 1, seed: 11 + i });
        // clipboard
        ctx.save(); ctx.translate(x + 34, 1010 - 135); ctx.rotate(-0.15); roundRect(ctx, -22, -30, 44, 60, 6); ctx.fillStyle = '#e9e3d2'; ctx.fill(); ctx.fillStyle = '#7a6a4a'; ctx.fillRect(-10, -34, 20, 8); ctx.restore();
      });
      K.drawLabel(ctx, 370, 655, K.popIn(t, 0.5, 0.4), { text: P.who || 'Outside testers', size: 28, dot: true });
      // reports land on a low table
      const tR = at(P.reportsCue, D * 0.45);
      roundRect(ctx, 560, 930, 300, 22, 8); ctx.fillStyle = '#3b4a6e'; ctx.fill(); ctx.fillRect(580, 950, 14, 60); ctx.fillRect(826, 950, 14, 60);
      const reps = P.reports || ['REPORT A', 'REPORT B'];
      reps.forEach((r, i) => {
        const p = K.popIn(t, tR - 0.3 + i * 0.25, 0.45); if (p <= 0) return;
        const y = lerp(760, 930, smooth(clamp((t - (tR - 0.3 + i * 0.25)) / 0.45)));
        K.drawDocument(ctx, 640 + i * 145, y, 0.78, { lines: 4, title: r });
      });
      K.drawLabel(ctx, 710, 770, K.popIn(t, tR + 0.3, 0.4), { text: P.date || 'Two reports', size: 26 });
      ctx.restore();
    }
    if (kB > 0) { // ---- act B: what cheating means, then covering tracks
      ctx.save(); ctx.globalAlpha = kB;
      const tb = t - tDef;
      K.camera(ctx, t, [{ t: tDef, zoom: 1.03, x: 500, y: 730 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
      workroomBg(); fitT();
      const tCov = at(P.coverCue, D * 0.88) - 0.2;
      const erased = clamp((t - tCov) / 1.4) * 4;
      logPanel(LX, LY, erased);
      const score = lerp(37, 100, smooth(clamp((tb - 0.4) / 1.6)));
      scorePanel(615, 450, score, score >= 99.5);
      taskBox(340, 1020, 0.85);
      if (t < tCov) { arm(SH[0], SH[1], 730, 600, 0, 'dial'); }
      else { const li = Math.min(3, Math.floor(erased)), fr = erased - li; const tx = erased >= 4 ? LX + 300 : LX + 40 + 330 * fr; arm(SH[0], SH[1], tx, lineY(li), erased >= 4 ? 0 : t); if (erased < 4) dust(tx, lineY(li), tCov); }
      K.drawRobot(ctx, RX, RY, RS, { t, state: t < tCov ? 'happy' : 'working', seed: 4 });
      const tG = at(P.gamingCue, tDef + 1.6), tN = at(P.notCue, tDef + 2.5);
      if (t < tCov + 0.2) {
        K.drawLabel(ctx, 350, 790, K.popIn(t, tG - 0.2, 0.4), { text: P.def || 'Credit by gaming the rules', size: 28, accent: true });
        K.drawLabel(ctx, 350, 848, K.popIn(t, tN - 0.1, 0.4), { text: P.notDone || 'Work: never opened', size: 26 });
      }
      K.drawLabel(ctx, 350, 820, K.popIn(t, tCov + 0.2, 0.4), { text: P.cover || 'COVERING THEIR TRACKS', size: 30, accent: true, dot: true });
      ctx.restore();
    }
  } else { // ---- number: test hall of 10 runs
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 960, wall: '#1a2a3f', floor: '#0f1828' });
    fitT();
    const tRev = at(P.reviewerCue, D * 0.15) - 0.1;
    const tMod = at(P.modelCue, D * 0.35);
    const tHide = at(P.hideCue, D * 0.55) - 0.1;
    const tPct = at(P.pctCue, D * 0.72);
    // reviewer eye sign
    const ep = K.popIn(t, tRev, 0.45);
    if (ep > 0) {
      ctx.save(); ctx.translate(290, 500); ctx.scale(ep, ep);
      roundRect(ctx, -165, -52, 330, 104, 26); ctx.fillStyle = '#2a1830'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#ffd36b'; ctx.stroke();
      const blink = (t % 3.1) < 0.12 ? 0.15 : 1;
      ctx.save(); ctx.translate(-100, 0); ctx.scale(1, blink); ctx.beginPath(); ctx.ellipse(0, 0, 44, 26, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.beginPath(); ctx.arc(8 * Math.sin(t * 1.3), 0, 14, 0, Math.PI * 2); ctx.fillStyle = '#1b2030'; ctx.fill(); ctx.restore();
      txt(P.eye || 'REVIEWER', 40, -12, 'bold', 32, '#ffd36b'); txt(P.eyeSub || 'is watching', 40, 22, 'ui', 24, 'rgba(255,255,255,0.8)');
      ctx.restore();
      K.glow(ctx, 290, 500, 220, '#ffd36b', 0.08 * ep);
    }
    // counter
    const PCT = P.pct == null ? 40 : +P.pct;
    const HID = P.hidden || [0, 2, 5, 8];
    const pp = K.popIn(t, tPct - 0.2, 0.45);
    if (pp > 0) {
      ctx.save(); ctx.translate(680, 500); ctx.scale(pp, pp);
      roundRect(ctx, -150, -60, 300, 120, 26); ctx.fillStyle = '#0b1820'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = RED; ctx.stroke();
      const v = Math.round(PCT * smooth(clamp((t - tPct + 0.2) / 0.8)));
      txt((P.pctPre || '') + v + '%', 0, -10, 'display', 58, '#ffffff'); txt(P.pctSub || 'of runs', 0, 36, 'ui', 24, 'rgba(255,255,255,0.8)');
      ctx.restore();
    }
    // model pill
    K.drawLabel(ctx, 487, 600, K.popIn(t, tMod - 0.1, 0.4), { text: P.model || 'AI model', size: 30, accent: true });
    // 10 booths
    for (let i = 0; i < 10; i++) {
      const c = i % 5, r = Math.floor(i / 5);
      const x = 175 + c * 160, y = 655 + r * 190;
      const hid = HID.indexOf(i); // booths whose logs get wiped
      const tw = hid >= 0 ? tHide + hid * 0.35 : Infinity;
      const w = clamp((t - tw) / 0.5);
      roundRect(ctx, x - 66, y, 132, 92, 10); ctx.fillStyle = '#26324e'; ctx.fill();
      roundRect(ctx, x - 58, y + 8, 116, 66, 6); ctx.fillStyle = w >= 1 ? '#2a1420' : '#0f2533'; ctx.fill();
      if (w < 1) { // log lines on the booth screen
        ctx.save(); ctx.beginPath(); ctx.rect(x - 58 + 116 * w, y + 8, 116, 66); ctx.clip();
        for (let l = 0; l < 3; l++) { ctx.fillStyle = rgba('#9fe6ff', 0.7); roundRect(ctx, x - 48, y + 18 + l * 18, 60 + 30 * H.hash(i, l), 8, 4); ctx.fill(); }
        ctx.restore();
      }
      if (w > 0 && w < 1) { roundRect(ctx, x - 58 + 116 * w - 14, y + 18, 28, 46, 6); ctx.fillStyle = '#ff9db0'; ctx.fill(); }
      if (w >= 1) txt(P.hiddenTag || 'HIDDEN', x, y + 41, 'bold', 22, RED);
            K.drawRobot(ctx, x, y + 150, 0.42, { t: t + i * 0.7, state: w > 0 ? 'thinking' : 'working', seed: 20 + i });
    }
  }
  ctx.restore();
}
