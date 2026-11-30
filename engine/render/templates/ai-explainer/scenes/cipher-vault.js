// Scene "cipher-vault" (full frame). A night vault hall: a round steel vault door on the back wall and a giant padlock
// (the internet's encryption) on a pedestal. Generic cartoon experts (never real people) gather round it.
// modes:
//   hook   : cold open. Two red sirens already spinning at frame 0, experts already running in from both sides and
//            forming a ring round the padlock; a counter counts up to `count` (lands on countCue) with `countLabel`.
//   team   : calm hall (sirens off). Counter pill `count` + `countLabel` (countCue); a globe with region pins that pop
//            on their cues (regions [{text, cue}] <= 3); on jobCue a "THEIR JOB" board drops with up to 3 job rows
//            (jobs [{text, cue}]) that tick on their cues; experts point at it.
//   caveat : dim hall. An attributed statement card (`who` + `says`, a paraphrase: no quote marks) with a shield
//            check on whoCue/saysCue; a sealed envelope (`statement`) floats down to a stand on stmtCue and a
//            `status` pill with a turning hourglass lands on statusCue. Ends settled.
// Fits: experts / a review group gathering over a security scare, "nobody has shown a break yet", statements pending.
// params: mode, count (21), countLabel, regions, jobs, jobTitle ("THEIR JOB"), who, says, statement, status,
//         cues (narration words, "word#n" = (n+1)th time): countCue, jobCue, whoCue, saysCue, stmtCue, statusCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  const RED = '#ff5a52';

  // ---------- setting ----------
  const FY = 900;
  const alarm = mode === 'hook';
  const dimK = mode === 'caveat' ? 0.25 : 0;
  ctx.save();
  if (mode === 'hook') K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
  else K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  if (mode === 'hook') K.cameraShake(ctx, t, 0.0, 0.5, 8);

  // wall + floor
  let g = ctx.createLinearGradient(0, 0, 0, FY);
  g.addColorStop(0, mixHex('#1d2448', '#000000', dimK)); g.addColorStop(1, mixHex('#2a3260', '#000000', dimK));
  ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, FY + 200);
  g = ctx.createLinearGradient(0, FY, 0, 1920);
  g.addColorStop(0, mixHex('#1a1f3d', '#000000', dimK)); g.addColorStop(1, '#0a0c1a');
  ctx.fillStyle = g; ctx.fillRect(-200, FY, 1480, 1300);
  // floor tiles
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
  for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(487 + i * 60, FY); ctx.lineTo(487 + i * 230, 1920); ctx.stroke(); }
  for (let j = 0; j < 6; j++) { const y = FY + 18 * j * j + 20 * j; ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(1280, y); ctx.stroke(); }
  // wall panels
  for (let i = 0; i < 7; i++) { roundRect(ctx, -40 + i * 170, 330, 150, FY - 360, 10); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fill(); }
  // vault door on the back wall
  const VX = mode === 'team' ? 760 : mode === 'caveat' ? 690 : 487, VY = 700, VR = 210;
  ctx.fillStyle = mixHex('#3a4370', '#000000', dimK); ctx.beginPath(); ctx.arc(VX, VY, VR + 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = mixHex('#4d5890', '#000000', dimK); ctx.beginPath(); ctx.arc(VX, VY, VR, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(VX, VY, VR - 30, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(VX + Math.cos(a) * (VR - 12), VY + Math.sin(a) * (VR - 12), 7, 0, Math.PI * 2); ctx.fill(); }
  // vault wheel (slowly turning)
  ctx.save(); ctx.translate(VX, VY); ctx.rotate(t * 0.25);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.stroke(); }
  ctx.restore();

  // sirens (hook: spinning red, others: off)
  const sirens = [[150, 560], [825, 560]];
  for (const [sx, sy] of sirens) {
    roundRect(ctx, sx - 40, sy - 6, 80, 22, 6); ctx.fillStyle = '#2b2f45'; ctx.fill();
    ctx.beginPath(); ctx.arc(sx, sy - 6, 34, Math.PI, 0); ctx.closePath(); ctx.fillStyle = alarm ? RED : '#5a3a48'; ctx.fill();
    if (alarm) {
      const k = 0.6 + 0.4 * Math.sin(t * 14);
      K.glow(ctx, sx, sy - 20, 120, RED, 0.55 * k);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const a = t * 5.5 + (sx > 487 ? Math.PI : 0);
      for (const off of [0, Math.PI]) {
        const aa = a + off;
        const gr = ctx.createRadialGradient(sx, sy - 20, 10, sx, sy - 20, 620);
        gr.addColorStop(0, rgba(RED, 0.32)); gr.addColorStop(1, rgba(RED, 0));
        ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(sx, sy - 20); ctx.arc(sx, sy - 20, 620, aa - 0.22, aa + 0.22); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
  }
  if (alarm) { ctx.fillStyle = rgba(RED, 0.08 + 0.06 * Math.sin(t * 14)); ctx.fillRect(-200, -200, 1480, 2400); }

  // pedestal + padlock
  const LX = mode === 'team' ? 760 : mode === 'caveat' ? 690 : 487;
  const LS = mode === 'team' ? 1.7 : mode === 'caveat' ? 1.8 : 2.0;
  const pw = 120 * LS;
  K.shadow(ctx, LX, 1000, pw * 1.6);
  roundRect(ctx, LX - pw * 0.55, FY, pw * 1.1, 100, 10); ctx.fillStyle = '#353c66'; ctx.fill();
  roundRect(ctx, LX - pw * 0.65, FY - 14, pw * 1.3, 24, 8); ctx.fillStyle = '#4a5388'; ctx.fill();
  K.glow(ctx, LX, FY - 120 * LS * 0.5, 160 * LS, alarm ? RED : ACC, alarm ? 0.25 : 0.18);
  const wob = alarm ? Math.sin(t * 22) * 0.03 * Math.exp(-t * 0.6) : 0;
  ctx.save(); ctx.translate(LX, FY - 12); ctx.rotate(wob); K.drawLock(ctx, 0, 0, LS, { open: 0, shadow: false }); ctx.restore();

  // ---------- characters ----------
  const people = mode === 'team'
    ? [{ x: 470, y: 975, s: 0.85, sk: 3, h: 1, sh: 2, hs: 'bun' }, { x: 330, y: 975, s: 0.85, sk: 0, h: 2, sh: 4, hs: 'short' }, { x: 190, y: 975, s: 0.85, sk: 2, h: 0, sh: 1, hs: 'long' },
       { x: 140, y: 1035, s: 1.05, sk: 1, h: 3, sh: 0, hs: 'curly' }, { x: 270, y: 1035, s: 1.05, sk: 4, h: 0, sh: 3, hs: 'short' }, { x: 400, y: 1035, s: 1.05, sk: 2, h: 4, sh: 1, hs: 'long' }, { x: 545, y: 1035, s: 1.05, sk: 0, h: 1, sh: 2, hs: 'none' }]
    : mode === 'caveat'
      ? [{ x: 150, y: 1035, s: 1.05, sk: 1, h: 3, sh: 0, hs: 'curly' }, { x: 470, y: 1035, s: 1.05, sk: 4, h: 0, sh: 3, hs: 'short' }, { x: 860, y: 1035, s: 1.05, sk: 2, h: 4, sh: 1, hs: 'long', flip: true }]
      : [{ x: 300, y: 975, s: 0.85, sk: 3, h: 1, sh: 2, hs: 'bun' }, { x: 190, y: 975, s: 0.85, sk: 0, h: 2, sh: 4, hs: 'short' }, { x: 675, y: 975, s: 0.85, sk: 2, h: 0, sh: 1, hs: 'long', flip: true }, { x: 790, y: 975, s: 0.85, sk: 1, h: 4, sh: 3, hs: 'curly', flip: true },
         { x: 140, y: 1035, s: 1.05, sk: 1, h: 3, sh: 0, hs: 'curly' }, { x: 275, y: 1035, s: 1.05, sk: 4, h: 0, sh: 3, hs: 'short' }, { x: 700, y: 1035, s: 1.05, sk: 2, h: 4, sh: 1, hs: 'long', flip: true }, { x: 835, y: 1035, s: 1.05, sk: 0, h: 1, sh: 2, hs: 'none', flip: true }];
  const tJob = at(P.jobCue, D * 0.5) - 0.3;
  people.forEach((p, i) => {
    let x = p.x, walk;
    let pose = 'stand', mood = 'neutral', look = p.flip ? -0.5 : 0.5;
    if (mode === 'hook') {
      // already mid-run at frame 0; arrive staggered, then point at the lock
      const delay = (i % 4) * 0.22 + (i >= 4 ? 0.1 : 0);
      const u = clamp((t + 0.8 - delay) / 1.4);
      const fromX = p.flip ? 1130 : -50;
      x = lerp(fromX, p.x, H.easeOutCubic(u));
      if (u < 1) walk = t * 1.4 + i * 0.3;
      mood = 'worried';
      pose = u >= 1 && (i % 2 === 0) ? 'point' : 'stand';
    } else if (mode === 'team') {
      pose = t > tJob + 0.5 && (i % 2 === 1) ? 'point' : 'stand'; mood = t > tJob + 0.5 ? 'happy' : 'neutral'; look = -0.3;
      if (t < tJob) look = i < 3 ? -0.2 : 0.3;
    } else {
      pose = i === 1 ? 'shrug' : 'stand'; mood = 'neutral'; look = p.flip ? -0.6 : 0.4;
    }
    K.drawPerson(ctx, x, p.y, p.s, { t, walk, pose, mood, skin: p.sk, hair: p.h, shirt: p.sh, hairStyle: p.hs, flip: !!p.flip, look, seed: 20 + i });
  });

  // ---------- overlays ----------
  const panel = (x, y, w, h, stroke) => {
    roundRect(ctx, x - w / 2, y - h / 2, w, h, 24); ctx.fillStyle = 'rgba(8,10,24,0.92)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = stroke; roundRect(ctx, x - w / 2, y - h / 2, w, h, 24); ctx.stroke();
  };
  const count = +P.count || 21;
  if (mode === 'hook') {
    const tC = at(P.countCue, 2.1);
    const k = 1;
    if (k > 0) {
      const n = Math.max(2, Math.round(count * smooth(clamp((t + 0.25) / Math.max(0.4, tC + 0.15 + 0.25)))));
      const punch = 1 + 0.12 * Math.exp(-Math.max(0, t - tC - 0.15) * 6) * (t > tC + 0.15 ? 1 : 0);
      ctx.save(); ctx.translate(487, 570); ctx.scale(Math.min(1.04, k) * punch, Math.min(1.04, k) * punch);
      panel(0, 0, 470, 150, rgba(ACC, 0.9));
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = H.font('display', 84); ctx.fillStyle = ACC; ctx.fillText(String(n), 0, -16);
      const f = H.fitText(ctx, P.countLabel || 'EXPERTS', 'ui', 30, 20, 420); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, 46);
      ctx.restore();
    }
  }

  if (mode === 'team') {
    const tC = at(P.countCue, 0.4) - 0.2;
    const jobUp = smooth((t - tJob) / 0.5);
    // counter pill above the padlock
    const ck = K.popIn(t, tC, 0.45);
    if (ck > 0) {
      const n = Math.round(count * smooth(clamp((t - tC) / 0.8)));
      ctx.save(); ctx.globalAlpha = 1 - jobUp; ctx.translate(690, 560); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
      panel(0, 0, 300, 150, rgba(ACC, 0.9));
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = H.font('display', 80); ctx.fillStyle = ACC; ctx.fillText(String(n), 0, -16);
      const f = H.fitText(ctx, P.countLabel || 'MEMBERS', 'ui', 30, 20, 260); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, 46);
      ctx.restore();
    }
    // globe with region pins
    const gk = K.popIn(t, Math.max(0.3, tC + 0.5), 0.5);
    if (gk > 0 && jobUp < 1) {
      ctx.save(); ctx.globalAlpha = 1 - jobUp;
      ctx.translate(310, 770); ctx.scale(Math.min(1.04, gk), Math.min(1.04, gk));
      K.drawGlobe(ctx, 0, 0, 1.3, { t, arcs: 3, progress: clamp((t - tC) / 2) });
      ctx.restore();
      const regs = (P.regions || [{ text: 'US' }, { text: 'Europe' }, { text: 'Asia' }]).slice(0, 3);
      const pos = [[215, 625], [330, 560], [410, 700]];
      regs.forEach((r, i) => {
        const rk = K.popIn(t, at(r.cue, 1.5 + i * 0.6) - 0.15, 0.4);
        if (rk <= 0) return;
        ctx.save(); ctx.globalAlpha = 1 - jobUp;
        K.drawLabel(ctx, pos[i][0], pos[i][1] + K.bob(t, 3, 1.4, i), Math.min(1.05, rk), { text: r.text, size: 28, dot: true });
        ctx.restore();
      });
    }
    // job board
    const jk = K.popIn(t, tJob, 0.5);
    if (jk > 0) {
      const drop = (1 - smooth((t - tJob) / 0.45)) * -60;
      ctx.save(); ctx.translate(487, 610 + drop); ctx.scale(Math.min(1.03, jk), Math.min(1.03, jk));
      panel(0, 0, 640, 270, ACC);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = H.font('ui', 26); ctx.fillStyle = ACC; ctx.fillText(String(P.jobTitle || 'THEIR JOB'), -285, -98);
      const jobs = (P.jobs || [{ text: 'Disclose a break' }, { text: 'Tell those affected' }, { text: 'Plan for resilience' }]).slice(0, 3);
      jobs.forEach((j, i) => {
        const tj = at(j.cue, tJob + 0.8 + i * 1.0) - 0.2;
        const y = -38 + i * 62, rk = K.popIn(t, tj, 0.4);
        // checkbox
        roundRect(ctx, -285, y - 20, 40, 40, 10); ctx.fillStyle = rk > 0 ? ACC : 'rgba(255,255,255,0.12)'; ctx.fill();
        if (rk > 0) { ctx.strokeStyle = K.ACCENT.deep; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; K.pathDraw(ctx, [[-276, y], [-268, y + 9], [-253, y - 10]], clamp((t - tj) / 0.3)); }
        ctx.save(); ctx.globalAlpha = rk > 0 ? Math.min(1, rk) : 0.35;
        const f = H.fitText(ctx, j.text, 'bold', 38, 26, 520); ctx.font = f.font; ctx.fillStyle = '#ffffff';
        ctx.fillText(rk > 0 ? f.text : '', -225 + (1 - Math.min(1, rk)) * 30, y + 2);
        ctx.restore();
      });
      ctx.restore();
    }
  }

  if (mode === 'caveat') {
    const tW = at(P.whoCue, 0.2) - 0.25, tS = Math.max(tW + 0.5, at(P.saysCue, D * 0.3) - 0.3);
    const tE = at(P.stmtCue, D * 0.6) - 0.6, tF = Math.max(tE + 0.7, at(P.statusCue, D * 0.85) - 0.3);
    // statement card
    const wk = K.popIn(t, tW, 0.45);
    if (wk > 0) {
      ctx.save(); ctx.translate(487, 570); ctx.scale(Math.min(1.04, wk), Math.min(1.04, wk));
      panel(0, 0, 640, 220, rgba(ACC, 0.85));
      // shield
      ctx.save(); ctx.translate(-240, 66); K.drawShield(ctx, 0, 0, 0.8, { check: clamp((t - tS - 0.3) / 0.4), shadow: false }); ctx.restore();
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = H.font('ui', 26); ctx.fillStyle = ACC; ctx.fillText((String(P.who || 'Company') + ' says').toUpperCase(), -165, -70);
      const says = String(P.says || 'No immediate, practical threat seen');
      const shown = K.typewriter(says, t, 32, tS);
      let size = 38, lines; for (; size >= 28; size -= 2) { lines = H.wrap(ctx, says, 'bold', size, 460); if (lines.length <= 3) break; }
      ctx.font = H.font('bold', size); ctx.fillStyle = '#ffffff';
      let left = shown.length;
      lines.forEach((ln, j) => { const part = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; ctx.fillText(part, -165, (lines.length > 2 ? -24 : -4) + j * size * 1.15); });
      ctx.restore();
    }
    // envelope floats down to a small stand
    const SX = 330, SY = 900;
    roundRect(ctx, SX - 70, SY - 10, 140, 20, 8); ctx.fillStyle = '#4a5388'; ctx.fill();
    roundRect(ctx, SX - 10, SY + 10, 20, 90, 6); ctx.fillStyle = '#353c66'; ctx.fill();
    K.shadow(ctx, SX, 1000, 150);
    const ek = clamp((t - tE) / 0.9);
    if (ek > 0) {
      const y = lerp(560, SY - 12, H.easeOutCubic(ek)), rot = Math.sin((1 - ek) * 7) * 0.25 * (1 - ek);
      ctx.save(); ctx.translate(SX, y); ctx.rotate(rot);
      const EW = 220, EH = 140;
      roundRect(ctx, -EW / 2, -EH, EW, EH, 10); ctx.fillStyle = '#f2ead8'; ctx.fill();
      ctx.strokeStyle = '#c9bfa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-EW / 2 + 6, -EH + 6); ctx.lineTo(0, -EH * 0.42); ctx.lineTo(EW / 2 - 6, -EH + 6); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -EH * 0.42, 20, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      ctx.beginPath(); ctx.arc(0, -EH * 0.42, 11, 0, Math.PI * 2); ctx.fillStyle = K.ACCENT.shade; ctx.fill();
      ctx.font = H.font('ui', 22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3b3a4a';
      ctx.fillText(String(P.statement || 'Statement').toUpperCase(), 0, -24);
      ctx.restore();
    }
    // status pill + hourglass
    const fk = K.popIn(t, tF, 0.45);
    if (fk > 0) {
      ctx.save(); ctx.translate(SX + 20, 712); ctx.scale(Math.min(1.0, fk) * 0.9, Math.min(1.0, fk) * 0.9);
      const txt = String(P.status || 'Forthcoming').toUpperCase();
      ctx.font = H.font('display', 34); const w = ctx.measureText(txt).width + 110;
      roundRect(ctx, -w / 2, -34, w, 68, 34); ctx.fillStyle = ACC; ctx.fill();
      ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, -w / 2 + 84, 3);
      // hourglass, turning every 2 s
      ctx.save(); ctx.translate(-w / 2 + 44, 0);
      const turn = Math.max(0, t - tF - 0.6) % 2.4; ctx.rotate(turn > 2 ? smooth((turn - 2) / 0.4) * Math.PI : 0);
      ctx.fillStyle = K.ACCENT.deep;
      ctx.fillRect(-16, -24, 32, 5); ctx.fillRect(-16, 19, 32, 5);
      ctx.beginPath(); ctx.moveTo(-12, -19); ctx.lineTo(12, -19); ctx.lineTo(2, 0); ctx.lineTo(12, 19); ctx.lineTo(-12, 19); ctx.lineTo(-2, 0); ctx.closePath();
      ctx.lineWidth = 4; ctx.strokeStyle = K.ACCENT.deep; ctx.stroke();
      ctx.restore();
      ctx.restore();
    }
  }
  ctx.restore();
}
