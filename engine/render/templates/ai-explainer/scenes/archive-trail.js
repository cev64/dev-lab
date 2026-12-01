// Scene "archive-trail" (full frame, best as a 3-beat span; promoted to the library from the 2026-12-01 AI-historian
// explainer). Night study, one continuous research trail:
//  A (beat 1): a generic cartoon researcher hands sketch pages to the kit robot (an AI model; `model` name as a TEXT
//     pill, never a logo); a timer counts up to `time` ("MM:SS") by clockCue; a `name` card stamps in on nameCue,
//     `who` pill under it on whoCue.
//  B (beat 2): the robot sweeps a magnifier over a paper (`thesis` title); the `footnote` line lights up on thesisCue;
//     on archCue dotted threads run from the footnote to two archive boxes (`archives` [2] labels), lids pop,
//     journals rise; `unknown` pill.
//  C (beat 3): a journal opens on readCue (`checked` pill); a `date` pill on dateCue; the handwritten `line` writes in
//     on quoteCue; on matchCue a matching sketch page slides in, a dotted link joins them and a `stamp` lands.
// Fits: "AI followed an obscure paper trail to an answer, a human checked the primary source" stories.
// Defaults are generic placeholders; pass the story's text as params. Layout keeps text and key objects inside the
// safe box after the template's 1.10-1.15x zoom. The researcher and the robot are generic kit characters.
// params: model ("AI model"), time ("12:00"), name ("Name"), who ("Little-known figure"), thesis ("PhD THESIS"),
//   footnote ("¹ Source, journals"), archives (["Archive A", "Archive B"]), unknown ("Barely known to historians"),
//   checked ("Read by the historian"), date ("Date"), line ('"The key line."'), stamp ("MATCH")
//   + cues: giveCue, clockCue, nameCue, whoCue, thesisCue, archCue, readCue, dateCue, quoteCue, matchCue
//   ("word#n" = the (n+1)th time spoken). Without cues events sit at fixed offsets from each beat's start.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w)); return v == null ? d : v; };
  const bt = info.beats || [];
  const b1 = bt[1] ? bt[1].t0 : D * 0.36, b2 = bt[2] ? bt[2].t0 : D * 0.69;
  const tGive = at(P.giveCue, 2.5), tClock = at(P.clockCue, tGive + 1), tName = at(P.nameCue, tClock + 2);
  const tWho = at(P.whoCue, tName + 1.2);
  const tThesis = at(P.thesisCue, b1 + 1.3), tArch = at(P.archCue, b1 + 5.5);
  const tRead = at(P.readCue, b2 + 0.4), tDate = at(P.dateCue, b2 + 2), tQuote = at(P.quoteCue, b2 + 4.5), tMatch = at(P.matchCue, b2 + 6.5);
  const vis = (a, b) => clamp((t - a) / 0.45) * (b == null ? 1 : 1 - clamp((t - (b - 0.45)) / 0.45));

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: b1 - 0.3, zoom: 1.04, x: 487, y: 740 }, { t: b1 + 0.4, zoom: 1.0, x: 487, y: 725 }, { t: b2 - 0.3, zoom: 1.04, x: 487, y: 740 }, { t: b2 + 0.4, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.02, x: 487, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: true, lamp: true, plant: true, floorY: 960, wall: '#20264a' });

  // ---------- A: hand-off, timer, name ----------
  const aA = vis(-1, b1);
  if (aA > 0) {
    ctx.save(); ctx.globalAlpha = aA;
    K.drawPerson(ctx, 215, 1035, 1.45, { t, pose: t < tGive + 0.3 ? 'point' : 'stand', mood: t > tName ? 'shocked' : 'neutral', look: 1, hair: 2, hairStyle: 'short', shirt: 3, skin: 2, talk: 0, seed: 4 });
    const working = t > tGive && t < tName;
    if (working) K.glow(ctx, 722, 820, 200, ACC, 0.25 + 0.1 * Math.sin(t * 8));
    K.drawRobot(ctx, 722, 1035, 1.4, { t, state: t < tGive ? 'idle' : working ? 'working' : 'happy', seed: 3 });
    const mp = K.popIn(t, 0.1, 0.4);
    if (mp > 0) K.drawLabel(ctx, 700, 655, mp, { text: P.model || 'AI model', size: 28, accent: true });
    // sketch pages fly from the historian to the robot
    for (let i = 0; i < 4; i++) {
      const s0 = 0.5 + i * ((tGive - 0.5) / 4), u = clamp((t - s0) / 0.9);
      if (u <= 0 || u >= 1) continue;
      const e = H.easeInOutCubic(u), x = lerp(280, 695, e), y = lerp(820, 860, e) - 170 * Math.sin(Math.PI * e);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3 + 0.6 * e); ctx.globalAlpha *= 1 - clamp((u - 0.85) / 0.15);
      ctx.scale(1.7, 1.7); miniPage(ctx, H, i % 3, 90, 70);
      ctx.restore();
    }
    // timer
    const tp = K.popIn(t, tGive - 0.3, 0.35);
    if (tp > 0 && t < tName + 0.2) {
      const u = clamp((t - tGive) / Math.max(0.6, tClock + 0.5 - tGive));
      const total = timerSeconds(P.time || '12:00'), sec = Math.round(total * easeOutCubic(u));
      const txt = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
      timer(ctx, H, K, 487, 720, tp * (1 - clamp((t - tName) / 0.2)), u >= 1 ? (P.time || txt) : txt, u >= 1, ACC, t);
    }
    if (t >= tName) nameCardA(ctx, H, 487, 740, P.name || 'Name', clamp((t - tName) / 0.55), ACC);
    const wp = K.popIn(t, tWho, 0.4);
    if (wp > 0) K.drawLabel(ctx, 487, 880, wp, { text: P.who || 'Little-known figure', size: 28 });
    ctx.restore();
  }

  // ---------- B: thesis footnote -> two archives ----------
  const aB = vis(b1, b2);
  if (aB > 0) {
    const lt = t - b1;
    ctx.save(); ctx.globalAlpha = aB;
    // thesis paper
    const PX = 410, PY = 570, PW = 330, PH = 390;
    K.shadow(ctx, PX, PY + PH + 6, PW);
    H.roundRect(ctx, PX - PW / 2, PY, PW, PH, 10); ctx.fillStyle = '#f4f1e8'; ctx.fill();
    ctx.fillStyle = '#1b1f3b'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const th = H.fitText(ctx, P.thesis || 'PhD THESIS', 'display', 30, 22, PW - 40); ctx.font = th.font; ctx.fillText(th.text, PX, PY + 52);
    ctx.fillStyle = '#c9c6bb';
    for (let i = 0; i < 7; i++) ctx.fillRect(PX - PW / 2 + 28, PY + 90 + i * 26, PW - 56 - (i % 3) * 30, 8);
    ctx.fillStyle = '#9a978d'; ctx.fillRect(PX - PW / 2 + 28, PY + 292, 90, 3);
    // footnote line
    const fl = clamp((t - tThesis) / 0.4);
    const FY = PY + 340;
    if (fl > 0) { H.roundRect(ctx, PX - PW / 2 + 16, FY - 30, (PW - 32) * fl, 44, 8); ctx.fillStyle = H.rgba(ACC, 0.85); ctx.fill(); }
    ctx.font = H.font('bold', 25); ctx.textAlign = 'left'; ctx.fillStyle = '#1b1f3b';
    ctx.fillText(P.footnote || '¹ Source, journals', PX - PW / 2 + 28, FY);
    // robot with a magnifier sweeping down to the footnote
    K.drawRobot(ctx, 196, 1035, 1.0, { t, state: t < tArch ? 'thinking' : 'happy', seed: 5 });
    const mu = clamp((lt - 0.2) / Math.max(0.5, tThesis - b1 - 0.2));
    const mx = lerp(PX - 40, PX + 40, Math.sin(lt * 2.2) * 0.5 + 0.5) * (1 - mu) + (PX + PW / 2 - 20) * mu;
    const my = lerp(PY + 140, FY + 75, H.easeInOutCubic(mu));
    magnifier(ctx, H, mx, my, 1.15);
    // archives
    const arch = (P.archives && P.archives.length ? P.archives : ['Archive A', 'Archive B']).slice(0, 2);
    const boxes = [[700, 690], [700, 945]];
    boxes.forEach(([bx, by], i) => {
      const ap = K.popIn(t, tArch - 0.6 + i * 0.2, 0.4);
      if (ap <= 0) return;
      ctx.save(); ctx.translate(bx, by); ctx.scale(ap, ap);
      const lid = clamp((t - tArch - 0.6 - i * 0.25) / 0.4);
      // journal rising
      if (lid > 0) { const r = easeOutCubic(clamp((t - tArch - 0.8 - i * 0.25) / 0.6)); ctx.save(); ctx.translate(0, -60 - 25 * r); ctx.rotate(-0.1); ctx.scale(0.85, 0.85); H.roundRect(ctx, -42, -50, 84, 100, 6); ctx.fillStyle = '#6b3a26'; ctx.fill(); ctx.fillStyle = '#d9b26a'; ctx.fillRect(-30, -24, 60, 6); ctx.fillRect(-30, -10, 44, 6); ctx.restore(); if (r > 0.6) K.glow(ctx, 0, -130, 70, ACC, 0.4); }
      H.roundRect(ctx, -90, -70, 180, 100, 8); ctx.fillStyle = '#8a6a4a'; ctx.fill();
      H.roundRect(ctx, -34, -40, 68, 32, 4); ctx.fillStyle = '#e9dcc0'; ctx.fill();
      if (lid < 1) { ctx.save(); ctx.globalAlpha *= 1 - lid; ctx.translate(-92 + 60 * lid, -70 - 20 * lid); H.roundRect(ctx, 0, -16, 184, 18, 6); ctx.fillStyle = '#9b7a56'; ctx.fill(); ctx.restore(); }
      ctx.restore();
      if (ap >= 1) K.drawLabel(ctx, bx, by + 82, 1, { text: arch[i], size: 26 });
    });
    // threads from footnote to the boxes
    boxes.forEach(([bx, by], i) => {
      const p = clamp((t - tArch + 0.3 - i * 0.15) / 0.7);
      if (p <= 0) return;
      const pts = K.motion.bezier(PX + PW / 2 - 10, FY - 8, PX + PW / 2 + 60, FY - 8, bx - 150, by - 20, bx - 95, by - 20, 30);
      ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 50; ctx.lineCap = 'round';
      K.motion.pathDraw(ctx, pts, p); ctx.restore();
    });
    const up = K.popIn(t, tArch + 1.6, 0.4);
    if (up > 0) K.drawLabel(ctx, PX, 552, up, { text: P.unknown || 'Barely known to historians', size: 28, accent: true });
    ctx.restore();
  }

  // ---------- C: the journal entry matches the sketch ----------
  const aC = vis(b2, null);
  if (aC > 0) {
    ctx.save(); ctx.globalAlpha = aC;
    const open = H.easeInOutCubic(clamp((t - tRead) / 0.7));
    // journal (left)
    const JX = 322, JY = 610, JW = 360, JH = 360;
    K.shadow(ctx, JX, JY + JH + 4, JW);
    H.roundRect(ctx, JX - JW / 2 - 10, JY + 6, JW + 20, JH + 4, 10); ctx.fillStyle = '#6b3a26'; ctx.fill();
    const pw = (JW / 2) * open;
    ctx.fillStyle = '#efe2c2';
    ctx.fillRect(JX, JY, JW / 2, JH); if (pw > 2) ctx.fillRect(JX - pw, JY, pw, JH);
    ctx.fillStyle = 'rgba(60,40,20,0.22)'; ctx.fillRect(JX - 6, JY, 12, JH);
    if (open < 1) { ctx.save(); ctx.translate(JX, JY); ctx.scale(1 - open, 1); H.roundRect(ctx, -JW / 2, 0, JW / 2, JH, 6); ctx.fillStyle = '#7a4430'; ctx.fill(); ctx.restore(); }
    // scribble handwriting lines
    ctx.strokeStyle = 'rgba(92,70,50,0.55)'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const y = JY + 40 + i * 34; if (i >= 4 && i <= 6) continue;
      scribble(ctx, JX + 18, y, JW / 2 - 40, i);
      if (open > 0.9) scribble(ctx, JX - JW / 2 + 22, y, JW / 2 - 40, i + 20);
    }
    // the line
    const qt = clamp((t - tQuote) / 1.0);
    const line = P.line || '"The key line."';
    const QY = JY + 40 + 5 * 34 + 8;
    if (qt > 0) {
      ctx.save(); ctx.font = 'italic 700 34px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      const shown = line.slice(0, Math.ceil(line.length * qt));
      const fullW = Math.min(JW - 40, ctx.measureText(line).width);
      H.roundRect(ctx, JX - JW / 2 + 14, QY - 34, (fullW + 16) * clamp(qt * 1.3), 46, 8); ctx.fillStyle = H.rgba(ACC, 0.55); ctx.fill();
      ctx.fillStyle = '#3d2a18';
      const sz = H.fitText(ctx, line, 'body', 34, 24, JW - 40).size;
      ctx.font = `italic 700 ${sz}px Inter`;
      ctx.fillText(shown, JX - JW / 2 + 22, QY);
      ctx.restore();
    }
    const cp = K.popIn(t, tRead + 0.3, 0.4);
    if (cp > 0) K.drawLabel(ctx, JX, JY - 18, cp, { text: P.checked || 'Read by the historian', size: 26 });
    const dp = K.popIn(t, tDate, 0.4);
    if (dp > 0) K.drawLabel(ctx, 700, 600, dp, { text: P.date || 'Date', size: 32, accent: true });
    // sketch page slides in on the right
    const sp = easeOutCubic(clamp((t - tMatch + 0.5) / 0.7));
    if (sp > 0) {
      const SX = lerp(1200, 700, sp), SY = 640, SW = 250, SH = 250;
      ctx.save(); ctx.translate(SX, SY + SH / 2); ctx.rotate(0.05 * (1 - sp) + 0.03);
      K.shadow(ctx, 0, SH / 2 + 6, SW);
      H.roundRect(ctx, -SW / 2, -SH / 2, SW, SH, 8); ctx.fillStyle = '#efe2c2'; ctx.fill();
      ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 3; ctx.stroke();
      fortSketch(ctx, -SW / 2 + 16, -SH / 2 + 16, SW - 32, SH - 32);
      ctx.restore();
      const lk = clamp((t - tMatch - 0.2) / 0.6);
      if (lk > 0) {
        const pts = K.motion.bezier(JX - JW / 2 + 22 + 250, QY - 12, 535, QY - 70, 535, 765, SX - SW / 2 + 4, 765, 30);
        ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 50; K.motion.pathDraw(ctx, pts, lk); ctx.restore();
      }
      const st = clamp((t - tMatch - 0.6) / 0.55);
      if (st > 0) K.drawStamp(ctx, 728, 1010, 0.75, { kind: 'check', text: P.stamp || 'MATCH', land: st });
    }
    ctx.restore();
  }
  ctx.restore();
}

// "MM:SS" (or "H:MM:SS" / plain seconds) -> seconds, for the timer count-up
function timerSeconds(s) {
  const parts = String(s).split(':').map((x) => parseInt(x, 10) || 0);
  return parts.reduce((a, v) => a * 60 + v, 0) || 60;
}

function scribble(ctx, x, y, w, seed) {
  ctx.beginPath(); ctx.moveTo(x, y);
  const n = 14;
  for (let i = 1; i <= n; i++) ctx.lineTo(x + (w * i) / n, y + Math.sin(i * 1.7 + seed) * 5 + ((i + seed) % 3 === 0 ? -6 : 0));
  ctx.stroke();
}

function miniPage(ctx, H, kind, w, h) {
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 4); ctx.fillStyle = '#efe2c2'; ctx.fill();
  ctx.strokeStyle = '#5c4632'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (kind === 0) { for (let i = 0; i < 6; i++) { ctx.moveTo(-28 + i * 10, 14); ctx.lineTo(-28 + i * 10, -6); } ctx.moveTo(-34, 14); ctx.lineTo(32, 14); ctx.moveTo(0, -6); ctx.lineTo(0, -24); }
  else if (kind === 1) { ctx.moveTo(-36, -10); ctx.lineTo(-8, -10); for (let i = 0; i < 4; i++) { ctx.moveTo(-8 + i * 5, -10); ctx.lineTo(-10 + i * 6, 22); } ctx.moveTo(14, -10); ctx.lineTo(36, -10); }
  else { ctx.moveTo(-36, 0); ctx.lineTo(-10, -14); ctx.lineTo(10, -4); ctx.lineTo(36, -16); ctx.moveTo(-30, 14); ctx.lineTo(10, 14); ctx.moveTo(-24, 22); ctx.lineTo(20, 22); }
  ctx.stroke();
}

function fortSketch(ctx, x, y, w, h) {
  ctx.save(); ctx.strokeStyle = '#5c4632'; ctx.fillStyle = '#5c4632'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const X = (u) => x + u * w, Y = (v) => y + v * h;
  const line = (pts) => { ctx.beginPath(); pts.forEach(([u, v], i) => (i ? ctx.lineTo(X(u), Y(v)) : ctx.moveTo(X(u), Y(v)))); ctx.stroke(); };
  line([[0, 0.5], [0.3, 0.38], [0.55, 0.46], [1, 0.34]]);
  for (let i = 0; i < 10; i++) line([[0.22 + i * 0.056, 0.6], [0.22 + i * 0.056, 0.44], [0.24 + i * 0.056, 0.41]]);
  line([[0.2, 0.6], [0.8, 0.6]]);
  line([[0.45, 0.44], [0.45, 0.18]]); ctx.beginPath(); ctx.moveTo(X(0.45), Y(0.18)); ctx.lineTo(X(0.62), Y(0.22)); ctx.lineTo(X(0.45), Y(0.27)); ctx.fill();
  line([[0.6, 0.44], [0.66, 0.33], [0.72, 0.44]]);
  ctx.globalAlpha = 0.6; for (let i = 0; i < 3; i++) line([[0.08 + i * 0.08, 0.72 + i * 0.08], [0.5 + i * 0.12, 0.72 + i * 0.08]]); ctx.globalAlpha = 1;
  line([[0.6, 0.9], [0.68, 0.94], [0.84, 0.94], [0.9, 0.9]]);
  ctx.restore();
}

function timer(ctx, H, K, cx, cy, s, txt, done, ACC, t) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  const W = 300, Hh = 130;
  H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.fillStyle = 'rgba(10,12,22,0.92)'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = done ? ACC : 'rgba(255,255,255,0.25)'; ctx.stroke();
  // stopwatch knob
  H.roundRect(ctx, -16, -Hh / 2 - 22, 32, 18, 5); ctx.fillStyle = done ? ACC : '#9aa3c7'; ctx.fill();
  ctx.font = H.font('condensed', 84); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = done ? ACC : '#ffffff';
  ctx.fillText(txt, 0, 6);
  ctx.restore();
}

function nameCardA(ctx, H, cx, cy, name, land, ACC) {
  const sc = 1 + 1.2 * Math.pow(1 - H.easeOutCubic(Math.min(1, land / 0.6)), 2);
  const words = String(name).toUpperCase().split(' ');
  const l1 = words.slice(0, 1).join(' '), l2 = words.slice(1).join(' ');
  ctx.save();
  ctx.globalAlpha *= Math.min(1, land / 0.25);
  ctx.translate(cx, cy); ctx.rotate(-0.05); ctx.scale(sc, sc);
  const W = 330, Hh = 150;
  H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 14); ctx.fillStyle = '#fffaf0'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = ACC; ctx.stroke();
  ctx.fillStyle = '#1b1f3b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const f1 = H.fitText(ctx, l1, 'display', 44, 24, W - 40); ctx.font = f1.font; ctx.fillText(l1, 0, -26);
  const f2 = H.fitText(ctx, l2, 'display', 44, 24, W - 40); ctx.font = f2.font; ctx.fillText(l2, 0, 28);
  ctx.restore();
}

function magnifier(ctx, H, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5);
  ctx.fillStyle = '#4a3326'; H.roundRect(ctx, -9, 40, 18, 70, 8); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,230,255,0.22)'; ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = '#c9a25a'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-14, -14, 14, Math.PI, 1.5 * Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
  ctx.restore();
}
