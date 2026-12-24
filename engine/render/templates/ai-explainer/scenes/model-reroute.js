// Scene "model-reroute" (full frame, one beat per mode). "A filter quietly reroutes some requests from the new model
// to an older / smaller one": night study, a generic cartoon user at a desk sends a request card (a formula-style tile +
// a text `tag`) along a glowing track. The track passes a filter gate (an arch scanner = the classifier). Normal cards
// go up to the new model (big kit robot on a lit pedestal, name as a TEXT pill); a flagged card turns red at the gate,
// a rail switch flips and it slides down to the older model (smaller robot); a laptop toast shows `notice`.
// First used 2026-12-24 ("claude-math", as math-redirect). No logos: model and company names are text pills only.
// Fits: safety classifiers that downgrade requests, model fallback / routing, "you asked X but got the old model".
// modes (params.mode):
//   hook    cold open: the card is already on its way at frame 0, flags at the gate ~0.35 s, lands on the old model
//           ~1.5 s, toast ~1.7 s.
//   story   (default) new model unveils (`newLabel`) + `date` pill (dateCue) + `paid` pill (paidCue); the gate drops in
//           (filterCue); the card is `flagged` at the gate (flagCue), the switch flips, the card reaches the older
//           model (oldCue); `notice` toast (toldCue).
//   caveat  no track: a technician tunes the gate with a wrench (fixCue); `cons` + `consSub` pills (consCue); a sessions
//           grid of 1,000 dots with `red` red ones + `rate` / `rateSub` pills (rateCue); `fix` + `fixSub` pills (fixCue).
// params (all optional): newLabel ("NEW MODEL"), oldLabel ("OLDER MODEL"), tag ("Your request"), gate ("FILTER"),
//   flagged ("FLAGGED"), notice ("Switched to the older model"), date ("Launch day"), paid ("Paid plans"),
//   cons ("Cautious by design"), consSub ("May block useful work"), rate ("A small share of requests"),
//   rateSub ("In the company's own testing"), red (1: red dots of 1,000; keep to scale: 1 = 0.1%),
//   fix ("Fewer false alarms:"), fixSub ("in the works, it says"); newName / oldName (legacy: label = NAME + " · NEW" /
//   " · OLDER", notice = "Switched to " + oldName).
//   cues: dateCue, paidCue, filterCue, flagCue, oldCue, toldCue (story); consCue, rateCue, fixCue (caveat).
// Defaults are generic placeholders: pass the story's names and published figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-24).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic, easeInOutCubic } = H;
  const RED = '#ff6b5e', mode = P.mode || 'story';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const newLabel = P.newLabel || (P.newName ? String(P.newName).toUpperCase() + ' · NEW' : 'NEW MODEL');
  const oldLabel = P.oldLabel || (P.oldName ? String(P.oldName).toUpperCase() + ' · OLDER' : 'OLDER MODEL');
  const notice = P.notice || (P.oldName ? 'Switched to ' + P.oldName : 'Switched to the older model');
  const tag = P.tag || 'Your request';
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };

  // timeline per mode
  let tDate = -1, tPaid = -1, tGate = -9, tSend = 0, tFlag = 0.35, tSwitch = 0.7, tOld = 1.5, tTold = 1.7;
  let tCons = 1e9, tRate = 1e9, tFix = 1e9;
  if (mode === 'story') {
    tDate = at(P.dateCue, 0.2); tPaid = at(P.paidCue, D * 0.3);
    tGate = at(P.filterCue, D * 0.42) - 0.3;
    tFlag = at(P.flagCue, D * 0.6); tSend = tFlag - 1.4;
    tSwitch = tFlag + 0.45; tOld = at(P.oldCue, D * 0.72); tTold = at(P.toldCue, D * 0.9) - 0.2;
  } else if (mode === 'caveat') {
    tSend = -10; tFlag = -9; tSwitch = -9; tOld = -8; tTold = 1e9;
    tCons = at(P.consCue, D * 0.12); tRate = at(P.rateCue, D * 0.4); tFix = at(P.fixCue, D * 0.78);
  } else { // hook: card already on its way at frame 0
    tSend = -0.9;
  }

  const feet = 1035;
  const desk = { x: 230 }, gate = { x: 430, y: 700 }, nw = { x: 800, feet: 800 }, old = { x: 670, feet };
  const camKeys = mode === 'hook'
    ? [{ t: 0, zoom: 1.04, x: 500, y: 720 }, { t: D, zoom: 1.0, x: 487, y: 725 }]
    : [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 735 }];
  ctx.save();
  K.camera(ctx, t, camKeys);
  K.world.room(ctx, { t, time: 'night', window: true, lamp: false, picture: false, plant: false, floorY: 905 });
  ctx.fillStyle = 'rgba(8,10,24,0.25)'; ctx.fillRect(0, 0, 1080, 1920);
  fitT();

  // --- track: desk -> gate -> fork (up to new, down to old)
  const flagged = t > tFlag;
  const sw = K.phase(t, tSwitch - 0.15, tSwitch + 0.15, easeInOutCubic); // 0 = up, 1 = down
  const pA = [[desk.x + 60, 850], [gate.x - 120, 760], [gate.x, gate.y + 40]];
  const pUp = [[gate.x, gate.y + 40], [gate.x + 150, 640], [nw.x - 80, nw.feet - 150]];
  const pDn = [[gate.x, gate.y + 40], [gate.x + 70, 840], [old.x - 70, feet - 150]];
  const track = (pts, lit, col) => {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 26; line(ctx, pts);
    ctx.strokeStyle = H.rgba(col, 0.25 + 0.6 * lit); ctx.lineWidth = 8; ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 60; line(ctx, pts);
    ctx.restore();
  };
  if (mode !== 'caveat') {
    track(pA, 1, ACC);
    track(pUp, 1 - sw, ACC);
    track(pDn, sw, RED);
  }

  // --- new model on a pedestal (big, lit)
  const unveil = mode === 'story' ? K.popIn(t, tDate, 0.6) : 1;
  if (mode !== 'caveat') {
    ctx.save();
    H.roundRect(ctx, nw.x - 110, nw.feet, 220, feet - nw.feet, 12); ctx.fillStyle = '#2b3150'; ctx.fill();
    H.roundRect(ctx, nw.x - 125, nw.feet - 6, 250, 22, 10); ctx.fillStyle = '#3a4268'; ctx.fill();
    K.glow(ctx, nw.x, nw.feet - 120, 180, ACC, 0.18 * unveil + (flagged ? 0 : 0.06));
    ctx.translate(nw.x, nw.feet); ctx.scale(unveil, unveil); ctx.translate(-nw.x, -nw.feet);
    K.drawRobot(ctx, nw.x, nw.feet, 1.05, { t, state: flagged && t < tOld + 2 ? 'thinking' : 'idle', seed: 2 });
    ctx.restore();
    if (unveil > 0.05) K.drawLabel(ctx, nw.x, nw.feet - 250, unveil, { text: newLabel, size: 26, accent: true });
  }

  // --- old model on the floor (smaller, cooler)
  if (mode !== 'caveat') {
    const wake = K.phase(t, tOld - 0.2, tOld + 0.3);
    K.drawRobot(ctx, old.x, old.feet, 0.82, { t, state: wake > 0.5 ? 'working' : 'idle', seed: 9 });
    K.drawLabel(ctx, old.x + 10, old.feet - 205, 1, { text: oldLabel, size: 24 });
  }

  // --- the filter gate (arch scanner)
  const gateIn = mode === 'story' ? K.phase(t, tGate, tGate + 0.5, K.easeOutBack) : 1;
  if (gateIn > 0) {
    const gy = lerp(-400, 0, gateIn);
    ctx.save(); ctx.translate(0, gy);
    const fixed = K.phase(t, tFix + 0.6, tFix + 1.4);
    const scanCol = flagged && t < tTold + 3 ? RED : (mode === 'caveat' ? H.mixHex(RED, ACC, fixed) : ACC);
    const pulse = 0.5 + 0.5 * Math.sin(t * 7);
    K.glow(ctx, gate.x, gate.y - 30, 150, scanCol, 0.22 + 0.12 * pulse);
    ctx.lineWidth = 26; ctx.strokeStyle = '#4a5380'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gate.x - 95, gate.y + 110); ctx.lineTo(gate.x - 95, gate.y - 60);
    ctx.arc(gate.x, gate.y - 60, 95, Math.PI, 0); ctx.lineTo(gate.x + 95, gate.y + 110); ctx.stroke();
    ctx.lineWidth = 8; ctx.strokeStyle = scanCol;
    ctx.beginPath(); ctx.arc(gate.x, gate.y - 60, 95, Math.PI, 0); ctx.stroke();
    // scan beam sweeping inside the arch
    const sy = gate.y - 80 + Math.sin(t * 3.2) * 70;
    ctx.fillStyle = H.rgba(scanCol, 0.35); ctx.fillRect(gate.x - 80, sy, 160, 6);
    // eye lamp on top
    ctx.beginPath(); ctx.arc(gate.x, gate.y - 168, 20, 0, Math.PI * 2); ctx.fillStyle = scanCol; ctx.fill();
    ctx.beginPath(); ctx.arc(gate.x, gate.y - 168, 9, 0, Math.PI * 2); ctx.fillStyle = '#10121e'; ctx.fill();
    ctx.restore();
    if (mode !== 'caveat') K.drawLabel(ctx, gate.x, gate.y - 200 + gy, gateIn, { text: P.gate || 'FILTER', size: 26, dot: true });
  }

  // --- desk + mathematician + laptop
  K.drawDesk(ctx, desk.x, feet, 1.0);
  const worried = t > tOld + 0.2 && mode !== 'caveat';
  K.drawPerson(ctx, desk.x - 95, feet, 1.15, { t, pose: worried ? 'shrug' : 'stand', mood: worried ? 'worried' : 'neutral', hair: 3, hairStyle: 'curly', shirt: 2, skin: 2, seed: 4 });
  K.drawLaptop(ctx, desk.x + 40, feet - 108, 0.7, { t, screen: 'chat', typing: t < tSend + 0.3 ? 1 : 0 });
  K.props.mug(ctx, desk.x + 125, feet - 108, 0.6, t);

  // --- request card travelling along the track
  if (mode !== 'caveat') {
    const u1 = K.phase(t, tSend, tFlag, easeInOutCubic);        // desk -> gate
    const u2 = K.phase(t, tSwitch + 0.05, tOld, easeInOutCubic); // gate -> old model
    if (u1 > 0 && u2 < 1) {
      let p;
      if (u2 <= 0) p = K.pathPoint(pA, u1); else p = K.pathPoint(pDn, u2);
      const hold = t > tFlag && t < tSwitch + 0.05;
      const shake = hold ? Math.sin(t * 60) * 4 : 0;
      card(ctx, H, p[0] + shake, p[1] - 70, 1 - 0.35 * u2, tag, flagged ? RED : ACC);
    }
    if (flagged && t < tOld + 1.2) {
      const k = K.popIn(t, tFlag, 0.35);
      ctx.save(); ctx.globalAlpha = K.fadeOut(t, Math.min(tOld + 0.8, tTold - 0.4), 0.4); // gone before the toast
      K.drawLabel(ctx, gate.x, gate.y - 250, k, { text: P.flagged || 'FLAGGED', size: 30 });
      ctx.restore();
    }
    // old model holding the card after it arrives
    if (t >= tOld) {
      const k = K.popIn(t, tOld, 0.3);
      card(ctx, H, old.x - 70, feet - 120, 0.62 * k, tag, RED);
    }
  }

  // --- laptop notice
  if (t > tTold) {
    const k = K.popIn(t, tTold, 0.4);
    toast(ctx, H, 345, 610, k, notice, ACC);
  }

  // --- caveat extras: technician with a wrench, sessions grid, pills
  if (mode === 'caveat') {
    const turning = t > tFix && t < tFix + 1.6;
    K.drawPerson(ctx, gate.x + 140, feet, 1.0, { t, pose: turning ? 'point' : 'stand', mood: t > tFix + 1.4 ? 'happy' : 'neutral', flip: true, hair: 1, hairStyle: 'short', shirt: 4, skin: 3, seed: 11 });
    // wrench at the gate
    ctx.save(); ctx.translate(gate.x + 95, gate.y + 60); ctx.rotate(turning ? Math.sin((t - tFix) * 9) * 0.5 : -0.3);
    H.roundRect(ctx, -6, -8, 80, 16, 8); ctx.fillStyle = '#c3c9dc'; ctx.fill();
    ctx.beginPath(); ctx.arc(80, 0, 18, 0.6, Math.PI * 2 - 0.6); ctx.lineWidth = 10; ctx.strokeStyle = '#c3c9dc'; ctx.stroke();
    ctx.restore();
    // sessions grid: 40 x 25 = 1,000 dots, one red (= 0.1%; the pill says "under")
    const g = K.popIn(t, tRate - 0.2, 0.5);
    if (g > 0) {
      const cols = 40, rows = 25, step = 8.5, gx = 920 - 20 - cols * step, gy = 455;
      const pw = cols * step + 30, ph = rows * step + 30;
      ctx.save(); ctx.translate(gx + pw / 2, gy + ph / 2); ctx.scale(g, g); ctx.translate(-gx - pw / 2, -gy - ph / 2);
      H.roundRect(ctx, gx - 15, gy - 15, pw, ph, 16); ctx.fillStyle = 'rgba(10,12,24,0.9)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 2; ctx.stroke();
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const lit = K.phase(t, tRate + r * 0.04, tRate + 0.3 + r * 0.04);
        ctx.fillStyle = H.rgba(ACC, 0.2 + 0.45 * lit); ctx.fillRect(gx + c * step - 2, gy + r * step - 2, 4, 4);
      }
      const rk = K.popIn(t, tRate + 1.1, 0.4);
      const nRed = Math.max(0, Math.min(40, P.red == null ? 1 : Math.round(+P.red)));
      if (rk > 0) for (let q = 0; q < nRed; q++) {
        const idx = q === 0 ? 16 * cols + 27 : Math.floor(H.hash(q, 17) * cols * rows);
        const rx = gx + (idx % cols) * step, ry = gy + Math.floor(idx / cols) * step;
        if (q === 0 || nRed < 4) K.glow(ctx, rx, ry, 40, RED, 0.6 * rk);
        ctx.beginPath(); ctx.arc(rx, ry, (nRed > 6 ? 4 : 7) * rk, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
      }
      ctx.restore();
    }
    const consOut = 1 - K.phase(t, tFix - 0.3, tFix);
    pillAt(ctx, H, 330, 470, K.popIn(t, tCons, 0.4) * consOut, P.cons || 'Cautious by design', false, ACC);
    pillAt(ctx, H, 330, 545, K.popIn(t, tCons + 0.6, 0.4) * consOut, P.consSub || 'May block useful work', false, ACC, 26);
    pillAt(ctx, H, 745, 735, K.popIn(t, tRate + 0.9, 0.4), P.rate || 'A small share of requests', true, ACC, 28);
    pillAt(ctx, H, 745, 800, K.popIn(t, tRate + 1.3, 0.4), P.rateSub || "In the company's own testing", false, ACC, 22);
    pillAt(ctx, H, 330, 470, K.popIn(t, tFix, 0.4), P.fix || 'Fewer false alarms:', true, ACC, 26);
    pillAt(ctx, H, 330, 545, K.popIn(t, tFix + 0.3, 0.4), P.fixSub || 'in the works, it says', false, ACC, 26);
  }
  ctx.restore();

  // story pills (screen space, top of the stage; outside the camera, inside fit)
  if (mode === 'story') {
    ctx.save(); fitT();
    pillAt(ctx, H, 300, 470, K.popIn(t, tDate + 0.1, 0.4) * (1 - K.phase(t, tGate - 0.2, tGate + 0.2)), P.date || 'Launch day', true, ACC);
    pillAt(ctx, H, 300, 545, K.popIn(t, tPaid, 0.4) * (1 - K.phase(t, tGate - 0.2, tGate + 0.2)), P.paid || 'Paid plans', false, ACC);
    ctx.restore();
  }
}

function line(ctx, pts) { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }

function card(ctx, H, x, y, s, tag, col) {
  if (s <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; H.roundRect(ctx, -86, -56, 180, 124, 14); ctx.fill();
  ctx.fillStyle = '#f4f1e6'; H.roundRect(ctx, -90, -62, 180, 124, 14); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke();
  // chalk-ish formula glyphs drawn as shapes: a sigma, a box, squiggles
  ctx.strokeStyle = '#2a2f45'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-58, -40); ctx.lineTo(-74, -40); ctx.lineTo(-62, -22); ctx.lineTo(-74, -4); ctx.lineTo(-58, -4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-44, -22); ctx.lineTo(-20, -22); ctx.moveTo(-32, -34); ctx.lineTo(-32, -10); ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 10; i++) { const xx = -6 + i * 7, yy = -22 + Math.sin(i * 1.3) * 8; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  ctx.fillStyle = '#2a2f45'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const f = H.fitText(ctx, tag, 'ui', 26, 16, 160); ctx.font = f.font; ctx.fillText(f.text, 0, 30);
  ctx.restore();
}

function toast(ctx, H, x, y, k, text, ACC) {
  if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.04, k), Math.min(1.04, k));
  const f = H.fitText(ctx, text, 'ui', 30, 20, 330); ctx.font = f.font;
  const w = ctx.measureText(f.text).width + 90;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; H.roundRect(ctx, -w / 2 + 4, -36, w, 80, 18); ctx.fill();
  ctx.fillStyle = '#ffffff'; H.roundRect(ctx, -w / 2, -40, w, 80, 18); ctx.fill();
  ctx.beginPath(); ctx.arc(-w / 2 + 36, 0, 16, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  ctx.fillStyle = '#14160a'; ctx.font = H.font('bold', 22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('i', -w / 2 + 36, 1);
  ctx.font = f.font; ctx.fillStyle = '#1c2033'; ctx.textAlign = 'left'; ctx.fillText(f.text, -w / 2 + 66, 2);
  // tail down to the laptop
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-14, 38); ctx.lineTo(14, 38); ctx.lineTo(0, 62); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function pillAt(ctx, H, x, y, k, text, solid, ACC, size = 30) {
  if (k <= 0.01) return;
  ctx.save();
  const f = H.fitText(ctx, text, 'ui', size, 18, 520); ctx.font = f.font;
  const w = ctx.measureText(f.text).width + 56, h = size * 1.9;
  x = H.clamp(x, 100 + w / 2, Math.max(100 + w / 2, 880 - w / 2)); // stay inside x 100-880 (pre-fit)
  ctx.translate(x, y); ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
  H.roundRect(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = solid ? ACC : 'rgba(10,12,24,0.92)'; ctx.fill();
  if (!solid) { ctx.lineWidth = 2.5; ctx.strokeStyle = ACC; ctx.stroke(); }
  ctx.fillStyle = solid ? '#14160a' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 2);
  ctx.restore();
}
