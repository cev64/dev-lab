// Scene "signup-breach" (full frame, one beat per mode; promoted to the library from the 2026-12-01 exam-board
// breach explainer). An account sign-up system broken into, as a cartoon: a building (name as TEXT only, no logo)
// whose giant glowing sign-up form is pried open by a faceless hooded figure and a red-eyed "AI tool" drone; name +
// email cards stream into a sack. Generic cartoon people only, metaphor only (no exploit steps).
// Fits: account / sign-up / student-data breaches, "hackers likely used AI tools" stories, password-reset fallout.
// Defaults are generic placeholders ("Company", "Sign up", "Second system", "Your records", ...); pass the story's
// text as params. Layout keeps text and key objects inside the safe box after the template's 1.10-1.15x zoom.
// modes (params.mode):
//   hook   (cold open: the form is already pried open at frame 0, cards stream out, alarm, `stamp` lands by ~1.0 s)
//          params: org, form ("Create account"), stamp ("BREACHED"), tag ("AI tools?")
//   story  (calm wide shot: `date` pill, `runs` pill, two lit doors (A = sign-up, B = second system), a person walks
//          up, a hooded shadow slips past and each door flashes red with a warning on its cue)
//          params: org, date, runs, doorA, doorASub, doorB, doorBSub + cues dateCue, runsCue, inCue, aCue, bCue
//   data   (an `account` card: `fields` [3] rows (default NAME / EMAIL / PASSWORD) light up and copies fly out;
//          `subset` pill; a phone pings a `reset` notice (`notYou` sub line); the card dims under a big "?" + `count`
//          pill)  params: account, fields, subset, reset, notYou, count + cues nameCue, emailCue, subsetCue, resetCue, countCue
//   ai     (night street: the drone sweeps a scan beam over the building; an attributed read-out panel types in
//          (`readHead` + `read`, the speaker is never drawn); a `tool` file card with `toolSub` + `markings` lines;
//          a warning pill `fbi`)  params: org, readHead, read, tool, toolSub, markings, fbi + cues readCue, toolCue, fbiCue
//   family (living room: parent + teen on the sofa; a big screen panel lists two services whose state chips land
//          (`rowAState` with a pause icon, `rowBState` with a lock), a `season` pill, a phone shows a one-time `code`
//          whose `digits` type in)  params: rowA, rowAState, rowB, rowBState, season, code, digits ("482 917")
//          + cues aCue, bCue, seasonCue, codeCue
//   safe   (a vault `vault` gets an `okStamp` check stamp + `ok` pill; a `mail` card points down to the real `link`;
//          an `ask` bubble ("Your old password?") gets a `never` cross)
//          params: vault, okStamp ("NO EVIDENCE"), ok, mail, link, ask, never + cues okCue, mailCue, neverCue
// Cue params are narration words ("word#n" = the (n+1)th time spoken); without them fixed fractions of the beat.
// Tonight's values (2026-12-01 sat-breach clip.json) are reproducible by passing them as params; see the README index.
const RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => { if (!w) return d; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w)); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D);
  else if (mode === 'story') story(ctx, t, info, H, K, P, D, at);
  else if (mode === 'data') data(ctx, t, info, H, K, P, D, at);
  else if (mode === 'ai') ai(ctx, t, info, H, K, P, D, at);
  else if (mode === 'family') family(ctx, t, info, H, K, P, D, at);
  else safe(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D) {
  const ACC = info.accent;
  const tStamp = Math.min(1.0, D * 0.35);
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 760 }, { t: D, zoom: 1.08, x: 487, y: 740 }]);
  if (t > tStamp + 0.25) K.cameraShake(ctx, t, tStamp + 0.3, 0.35, 8);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const alarm = 0.5 + 0.5 * Math.sin(t * 9);
  ctx.save(); ctx.globalAlpha = 0.07 + 0.07 * alarm; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  facade(ctx, H, K, 487, 1000, { t, org: P.org || 'Company', alarm, top: 440 });
  // the giant sign-up form, its cover pried open (hinged on the left) from frame 0
  const fx = 290, fy = 560, fw = 360, fh = 380;
  formPanel(ctx, H, K, fx, fy, fw, fh, { t, title: P.form || 'Create account', hot: 1, glitch: 1, acc: ACC });
  const ajar = 0.55 + 0.08 * Math.sin(t * 6);
  cover(ctx, H, fx, fy, fw, fh, ajar);
  formTitle(ctx, H, fx, fy, fw, P.form || 'Create account');
  // drone with a pry claw at the right edge of the cover
  const dx = 735, dy = 640 + K.bob(t, 10, 1.1);
  const tipX = fx + fw * (1 - ajar) + 30, tipY = fy + fh * 0.45;
  claw(ctx, H, dx - 40, dy + 30, tipX, tipY, t, true, ACC);
  drone(ctx, H, K, dx, dy, 1.0, { t, hot: 1 });
  const tagP = K.popIn(t, 0.15, 0.35);
  if (tagP > 0) K.drawLabel(ctx, dx, dy - 92, tagP, { text: P.tag || 'AI tools?', size: 26 });
  // cards stream out of the form towards the hooded figure's sack (left)
  const hx = 232;
  hooded(ctx, H, K, hx, 1030, 1.2, { t, acc: ACC, sack: true });
  for (let i = 0; i < 12; i++) {
    const born = -1.2 + i * 0.28, age = ((t - born) % 3.36 + 3.36) % 3.36;
    const u = H.clamp(age / 1.4); if (u >= 1) continue;
    const e = H.easeInOutCubic(u);
    const x0 = fx + fw * 0.5, y0 = fy + fh * 0.55, x1 = hx + 60, y1 = 880;
    const x = H.lerp(x0, x1, e), y = H.lerp(y0, y1, e) - Math.sin(u * Math.PI) * (140 + 60 * H.hash(i, 2));
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 4, u * 6); card(ctx, H, x, y, 0.95 - 0.3 * u, ACC, i % 2); ctx.restore();
  }
  K.drawStamp(ctx, 640, 1010, 0.82, { kind: 'cross', text: P.stamp || 'BREACHED', land: (t - tStamp) / 0.55 });
}

function story(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tDate = at(P.dateCue, D * 0.12) - 0.15, tRuns = at(P.runsCue, D * 0.22) - 0.15, tIn = at(P.inCue, D * 0.45) - 0.4;
  const tA = at(P.aCue, D * 0.66) - 0.2, tB = at(P.bCue, D * 0.82) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tIn, zoom: 1.02, x: 487, y: 760 }, { t: D, zoom: 1.05, x: 487, y: 770 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const alarm = t > tA ? 0.5 + 0.5 * Math.sin((t - tA) * 8) : 0;
  facade(ctx, H, K, 487, 1000, { t, org: P.org || 'Company', alarm: alarm * 0.6, top: 600 });
  // two doors
  const doors = [{ x: 380, text: P.doorA || 'Sign up', sub: P.doorASub || '', tt: tA }, { x: 690, text: P.doorB || 'Second system', sub: P.doorBSub || '', tt: tB }];
  doors.forEach((d, i) => {
    const hit = H.clamp((t - d.tt) / 0.3), flash = hit > 0 ? 0.5 + 0.5 * Math.sin((t - d.tt) * 10) : 0;
    const dw = 230, dh = 270, x0 = d.x - dw / 2, y0 = 1000 - dh;
    H.roundRect(ctx, x0 - 12, y0 - 12, dw + 24, dh + 12, 22); ctx.fillStyle = '#2b3158'; ctx.fill();
    H.roundRect(ctx, x0, y0, dw, dh, 16); ctx.fillStyle = H.mixHex('#26407a', RED, hit * (0.45 + 0.35 * flash)); ctx.fill();
    K.glow(ctx, d.x, y0 + dh * 0.45, 180, hit > 0 ? RED : ACC, 0.18 + 0.2 * hit * flash);
    // a glowing mini form on the door
    H.roundRect(ctx, x0 + 30, y0 + 96, dw - 60, 26, 8); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
    H.roundRect(ctx, x0 + 30, y0 + 134, dw - 60, 26, 8); ctx.fill();
    H.roundRect(ctx, x0 + 60, y0 + 182, dw - 120, 34, 17); ctx.fillStyle = hit > 0 ? RED : ACC; ctx.fill();
    // door sign (text)
    ctx.save(); ctx.font = H.font('bold', 30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
    const ft = H.fitText(ctx, d.text, 'bold', 30, 20, dw - 20); ctx.font = ft.font; ctx.fillText(d.text, d.x, y0 + 36);
    if (d.sub) { ctx.font = H.font('ui', 22); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillText(d.sub, d.x, y0 + 70); }
    ctx.restore();
    if (hit > 0) K.drawWarning(ctx, d.x + dw / 2 - 10, y0 + 30, 0.42 * K.popIn(t, d.tt, 0.35), { pulse: flash, shadow: false });
  });
  // a student walks to door A
  const walkK = H.clamp((t - 0.2) / 2.6);
  const px = H.lerp(-60, 215, H.easeOutCubic(walkK));
  K.drawPerson(ctx, px, 1035, 1.2, { t, walk: walkK < 1 ? t : undefined, pose: t > tA + 0.2 ? 'shrug' : 'stand', mood: t > tA ? 'worried' : 'neutral', shirt: 1, hairStyle: 'curly', hair: 1, skin: 2, seed: 4 });
  // the hooded shadow slips along the facade from the right
  if (t > tIn) {
    const k = H.clamp((t - tIn) / 3.2), sx = H.lerp(1000, 535, H.easeInOutCubic(k));
    ctx.save(); ctx.globalAlpha = 0.92; hooded(ctx, H, K, sx, 1030, 1.1, { t, walk: k < 1, acc: ACC, flip: true }); ctx.restore();
  }
  // pills under the header
  const dp = K.popIn(t, tDate, 0.4); if (dp > 0) K.drawLabel(ctx, 487, 500, dp, { text: P.date || 'Date', size: 30, dot: true });
  const rp = K.popIn(t, tRuns, 0.4); if (rp > 0) K.drawLabel(ctx, 487, 578, rp, { text: P.runs || 'Runs the tests', size: 30, accent: true });
}

function data(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tName = at(P.nameCue, D * 0.15) - 0.1, tMail = at(P.emailCue, D * 0.25) - 0.1, tSub = at(P.subsetCue, D * 0.4) - 0.2;
  const tReset = at(P.resetCue, D * 0.6) - 0.3, tCount = at(P.countCue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tReset, zoom: 1.03, x: 487, y: 720 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  const dim = H.smooth((t - tCount) / 0.5);
  // the account card
  const X0 = 150, Y0 = 470, W = 440, Hh = 390;
  ctx.save(); ctx.globalAlpha = 1 - 0.55 * dim;
  K.shadow(ctx, X0 + W / 2, Y0 + Hh + 40, W * 0.9);
  H.roundRect(ctx, X0, Y0, W, Hh, 28); ctx.fillStyle = '#eef1f8'; ctx.fill();
  H.roundRect(ctx, X0, Y0, W, 84, 28); ctx.fillStyle = '#3b4672'; ctx.fill(); ctx.fillRect(X0, Y0 + 56, W, 28);
  ctx.fillStyle = '#c9d2ea'; ctx.beginPath(); ctx.arc(X0 + 52, Y0 + 42, 22, 0, Math.PI * 2); ctx.fill();
  ctx.font = H.font('bold', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(P.account || 'Account', X0 + 92, Y0 + 44);
  const F = P.fields || ['NAME', 'EMAIL', 'PASSWORD'];
  const rows = [{ k: F[0], tt: tName, val: 'A•••• S••••' }, { k: F[1], tt: tMail, val: '•••••@•••••.com' }, { k: F[2], tt: tReset, val: '••••••••', red: true }];
  rows.forEach((r, i) => {
    const y = Y0 + 120 + i * 88, on = H.clamp((t - r.tt) / 0.3), pulse = on > 0 ? 0.5 + 0.5 * Math.sin((t - r.tt) * 6) : 0;
    H.roundRect(ctx, X0 + 24, y, W - 48, 70, 16); ctx.fillStyle = on > 0 ? H.mixHex('#dfe4f2', r.red ? RED : ACC, 0.55 + 0.25 * pulse) : '#dfe4f2'; ctx.fill();
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#3b4672'; ctx.fillText(r.k, X0 + 46, y + 24);
    ctx.font = H.font('bold', 30); ctx.fillStyle = '#141829'; ctx.fillText(r.val, X0 + 46, y + 52);
  });
  ctx.restore();
  // copies fly out of NAME / EMAIL rows to the right, looping gently
  [[tName, 0], [tMail, 1]].forEach(([tt, i]) => {
    if (t < tt) return;
    for (let j = 0; j < 4; j++) {
      const age = t - tt - j * 0.6; if (age < 0) continue;
      const u = (age % 2.4) / 2.4, e = H.easeOutCubic(u);
      const x = H.lerp(X0 + W - 40, 800, e), y = Y0 + 160 + i * 88 - Math.sin(u * Math.PI) * 90 - j * 6;
      ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 3) * (1 - dim); card(ctx, H, x, y, 0.8, ACC, i); ctx.restore();
    }
  });
  // subset pill
  const sp = K.popIn(t, tSub, 0.4);
  if (sp > 0) K.drawLabel(ctx, X0 + W / 2, 940, sp, { text: P.subset || 'A subset of users', size: 30, accent: true });
  // phone with a reset notice (right)
  const php = K.popIn(t, tReset - 0.2, 0.45);
  if (php > 0) {
    const pxx = 725, pyy = 1010;
    ctx.save(); ctx.translate(pxx, pyy); ctx.scale(php, php); ctx.translate(-pxx, -pyy);
    K.drawPhone(ctx, pxx, pyy, 1.25, { t, screen: 'blank' });
    const nb = K.popIn(t, tReset + 0.2, 0.35);
    if (nb > 0) {
      const ny = pyy - 230;
      ctx.save(); ctx.translate(pxx, ny); ctx.scale(nb, nb);
      H.roundRect(ctx, -115, -44, 230, 88, 18); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.beginPath(); ctx.arc(-84, 0, 20, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
      ctx.font = H.font('display', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('!', -84, 1);
      ctx.font = H.font('bold', 22); ctx.fillStyle = '#141829'; ctx.textAlign = 'left';
      const ft = H.fitText(ctx, P.reset || 'Password reset', 'bold', 22, 16, 160); ctx.font = ft.font; ctx.fillText(P.reset || 'Password reset', -56, -10);
      ctx.font = H.font('body', 18); ctx.fillStyle = '#5a6380'; ctx.fillText(P.notYou || 'Not you?', -56, 18);
      ctx.restore();
      const ring = (t - tReset - 0.2) % 1.2;
      if (t > tReset + 0.2 && ring < 0.6) { ctx.strokeStyle = H.rgba(RED, 1 - ring / 0.6); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(pxx, ny, 130 + ring * 80, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(pxx, ny, 130 + ring * 80, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke(); }
    }
    ctx.restore();
  }
  // count: big "?" over the card + pill
  if (t > tCount) {
    const qp = K.popIn(t, tCount, 0.5), wob = Math.sin((t - tCount) * 3) * 0.06;
    ctx.save(); ctx.translate(X0 + W / 2, Y0 + Hh / 2 + 20); ctx.rotate(wob); ctx.scale(qp, qp);
    ctx.font = H.font('display', 220); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(6,7,14,0.9)'; ctx.strokeText('?', 0, 0); ctx.fillStyle = ACC; ctx.fillText('?', 0, 0);
    ctx.restore();
    const cp = K.popIn(t, tCount + 0.25, 0.4);
    if (cp > 0) K.drawLabel(ctx, X0 + W / 2, 1010, cp, { text: P.count || 'Number: not disclosed', size: 30 });
  }
}

function ai(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tRead = at(P.readCue, D * 0.2) - 0.3, tTool = at(P.toolCue, D * 0.58) - 0.3, tFbi = at(P.fbiCue, D * 0.85) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tTool, zoom: 1.02, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 480, y: 750 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const FX = 685, FW = 320; facade(ctx, H, K, FX, 1000, { t, org: P.org || 'Company', alarm: 0, top: 600, w: FW });
  // drone sweeps a scan beam over the facade
  const dx = 272 + 30 * Math.sin(t * 0.7), dy = 800 + K.bob(t, 10, 1.2);
  const sweep = 760 + 180 * Math.sin(t * 1.4);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(dx, dy, FX, sweep); g.addColorStop(0, H.rgba(RED, 0.5)); g.addColorStop(1, H.rgba(RED, 0.05));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(dx + 30, dy); ctx.lineTo(FX - FW / 2 + 20, sweep - 60); ctx.lineTo(FX - FW / 2 + 20, sweep + 60); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = H.rgba(RED, 0.8); ctx.fillRect(FX - FW / 2 - 10, sweep - 2, FW, 4);
  drone(ctx, H, K, dx, dy, 1.05, { t, hot: 1, flip: false });
  // read-out panel (attributed text, the speaker is never drawn)
  if (t > tRead) {
    const p = K.popIn(t, tRead, 0.45), x0 = 150, x1 = 825, y0 = 450;
    ctx.save(); ctx.translate(487, y0 + 70); ctx.scale(Math.min(1, 0.8 + 0.2 * p), Math.min(1, 0.8 + 0.2 * p)); ctx.globalAlpha = H.clamp(p * 2); ctx.translate(-487, -(y0 + 70));
    H.roundRect(ctx, x0, y0, x1 - x0, 140, 24); ctx.fillStyle = 'rgba(12,14,26,0.92)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = H.rgba(ACC, 0.7); ctx.stroke();
    ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(P.readHead || "Early read:", x0 + 30, y0 + 46);
    const txt = K.typewriter(String(P.read || '"AI tools"'), t, 26, tRead + 0.25);
    const ft = H.fitText(ctx, String(P.read || '"AI tools"'), 'display', 48, 30, x1 - x0 - 60);
    ctx.font = ft.font; ctx.fillStyle = ACC; ctx.fillText(txt, x0 + 30, y0 + 112);
    ctx.restore();
  }
  // tool file card (left, below the panel)
  if (t > tTool) {
    const p = K.popIn(t, tTool, 0.5), cx = 580, cy = 850;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.04); ctx.scale(p, p);
    H.roundRect(ctx, -210, -120, 420, 290, 22); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    H.roundRect(ctx, -210, -150, 150, 44, 14); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.font = H.font('display', 64); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const tf = H.fitText(ctx, String(P.tool || 'TOOL'), 'display', 64, 36, 330); ctx.font = tf.font; ctx.fillText(String(P.tool || 'TOOL'), 0, -30);
    ctx.font = H.font('bold', 28); ctx.fillStyle = '#3b4672'; ctx.fillText(String(P.toolSub || 'AI tool'), 0, 14);
    ctx.font = H.font('ui', 27); ctx.fillStyle = '#3b4672';
    const lines = H.wrap(ctx, String(P.markings || ''), 'ui', 27, 380);
    lines.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, 0, 64 + i * 34));
    ctx.restore();
  }
  const fp = K.popIn(t, tFbi, 0.4);
  if (fp > 0) {
    K.drawWarning(ctx, 165, 690, 0.45 * fp, { pulse: 0.5 + 0.5 * Math.sin(t * 5), shadow: false });
    K.drawLabel(ctx, 362, 680, fp, { text: P.fbi || 'Officials warned about it', size: 28, accent: true });
  }
}

function family(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tA = at(P.aCue, D * 0.3) - 0.2, tB = at(P.bCue, D * 0.5) - 0.2, tS = at(P.seasonCue, D * 0.65) - 0.3, tC = at(P.codeCue, D * 0.88) - 0.5;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tC, zoom: 1.03, x: 487, y: 760 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  const R = K.world.livingRoomNight(ctx, { t });
  const sx = R.sofa.x, fy = R.sofa.feetY;
  K.drawPerson(ctx, sx - 120, fy, 1.75, { t, pose: 'sit', seat: false, mood: t > tA ? 'worried' : 'neutral', shirt: 3, hair: 0, hairStyle: 'bun', skin: 1, seed: 2, look: 0.6 });
  K.drawPerson(ctx, sx + 110, fy, 1.6, { t, pose: 'sit-laptop', seat: false, typing: t < tA ? 1 : 0, mood: t > tB ? 'worried' : 'neutral', shirt: 1, hair: 1, hairStyle: 'short', skin: 3, seed: 5, look: -0.4 });
  // big screen panel (what the laptop shows)
  const x0 = 175, x1 = 800, y0 = 440, ph = 250;
  const pp = K.popIn(t, 0.1, 0.45);
  if (pp > 0) {
    ctx.save(); ctx.translate((x0 + x1) / 2, y0 + ph / 2); ctx.scale(Math.min(1, 0.7 + 0.3 * pp), Math.min(1, 0.7 + 0.3 * pp)); ctx.translate(-(x0 + x1) / 2, -(y0 + ph / 2));
    H.roundRect(ctx, x0, y0, x1 - x0, ph, 24); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    H.roundRect(ctx, x0, y0, x1 - x0, 40, 24); ctx.fillStyle = '#3b4672'; ctx.fill(); ctx.fillRect(x0, y0 + 20, x1 - x0, 20);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x0 + 28 + i * 24, y0 + 20, 7, 0, Math.PI * 2); ctx.fillStyle = ['#ff6b5e', '#ffd36b', '#7ee07e'][i]; ctx.fill(); }
    const rows = [{ k: P.rowA || 'Sign-ups', st: P.rowAState || 'PAUSED', tt: tA, icon: 'pause' }, { k: P.rowB || 'Aid form', st: P.rowBState || 'OFFLINE', tt: tB, icon: 'lock' }];
    rows.forEach((r, i) => {
      const y = y0 + 62 + i * 92;
      H.roundRect(ctx, x0 + 24, y, x1 - x0 - 48, 76, 16); ctx.fillStyle = '#dfe4f2'; ctx.fill();
      ctx.font = H.font('bold', 34); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(r.k, x0 + 48, y + 39);
      const cp = K.popIn(t, r.tt, 0.4);
      if (cp > 0) {
        const cx = x1 - 140, cy = y + 38;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(cp, cp);
        H.roundRect(ctx, -110, -26, 220, 52, 26); ctx.fillStyle = RED; ctx.fill();
        ctx.fillStyle = '#ffffff';
        if (r.icon === 'pause') { ctx.fillRect(-88, -13, 8, 26); ctx.fillRect(-74, -13, 8, 26); }
        else { ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-77, -6, 8, Math.PI, 0); ctx.stroke(); ctx.fillRect(-89, -6, 24, 18); }
        ctx.font = H.font('display', 26); ctx.textAlign = 'center'; ctx.fillText(r.st, 14, 1);
        ctx.restore();
      }
    });
    ctx.restore();
  }
  const spp = K.popIn(t, tS, 0.4);
  if (spp > 0 && t < tC + 0.2) { ctx.save(); ctx.globalAlpha = 1 - H.smooth((t - tC) / 0.2); K.drawLabel(ctx, 487, 760, spp, { text: P.season || 'Application season', size: 30, accent: true }); ctx.restore(); }
  // phone with a one-time code
  const cpp = K.popIn(t, tC, 0.45);
  if (cpp > 0) {
    const px = 487, py = 1000;
    ctx.save(); ctx.translate(px, py); ctx.scale(cpp, cpp); ctx.translate(-px, -py);
    K.glow(ctx, px, py - 130, 200, ACC, 0.3);
    H.roundRect(ctx, px - 200, py - 250, 400, 200, 28); ctx.fillStyle = 'rgba(12,14,26,0.94)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); ctx.stroke();
    ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(P.code || 'One-time code', px, py - 196);
    const digits = String(P.digits || '482 917'), typeDur = Math.max(0.25, Math.min(0.9, D - 0.35 - (tC + 0.3))); // settled before the beat ends
    const shown = Math.floor(H.clamp((t - tC - 0.3) / typeDur) * digits.length);
    ctx.font = H.font('display', 68); ctx.fillStyle = ACC; ctx.letterSpacing = '6px';
    ctx.fillText(digits.slice(0, Math.max(0, shown)).padEnd(digits.length, '•').replace(/• /, '• '), px, py - 100);
    ctx.letterSpacing = '0px';
    ctx.restore();
  }
}

function safe(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tOk = at(P.okCue, D * 0.25) - 0.2, tMail = at(P.mailCue, D * 0.5) - 0.3, tNever = at(P.neverCue, D * 0.8) - 0.1;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  // vault (left)
  const vx = 312, vy = 760, R = 150;
  ctx.beginPath(); ctx.arc(vx, vy, R + 24, 0, Math.PI * 2); ctx.fillStyle = '#3b4260'; ctx.fill();
  ctx.beginPath(); ctx.arc(vx, vy, R, 0, Math.PI * 2); ctx.fillStyle = '#9aa3b8'; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(vx, vy, R, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = '#7d869c'; ctx.fillRect(vx + R * 0.35, vy - R, R, 2 * R); ctx.restore();
  ctx.beginPath(); ctx.arc(vx, vy, R - 22, 0, Math.PI * 2); ctx.lineWidth = 6; ctx.strokeStyle = '#6b738a'; ctx.stroke();
  ctx.save(); ctx.translate(vx, vy); ctx.rotate(Math.sin(t * 0.8) * 0.15);
  ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.strokeStyle = '#4a5270';
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(a) * -64, Math.sin(a) * -64); ctx.lineTo(Math.cos(a) * 64, Math.sin(a) * 64); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fillStyle = '#c9cfdf'; ctx.fill();
  ctx.restore();
  
  K.drawLabel(ctx, vx, vy - R - 40, K.popIn(t, 0.1, 0.4), { text: P.vault || 'Your records', size: 36, accent: true });
  K.drawStamp(ctx, vx + 10, vy + 120, 1.15, { kind: 'check', text: P.okStamp || 'NO EVIDENCE', land: (t - tOk) / 0.55 });
  const okp = K.popIn(t, tOk + 0.5, 0.4);
  if (okp > 0) K.drawLabel(ctx, vx + 10, vy + R + 75, okp, { text: P.ok || 'No evidence of access', size: 28 });
  // reset email card (right top)
  const ep = K.popIn(t, tMail, 0.45);
  if (ep > 0) {
    const ex = 668, ey = 520;
    ctx.save(); ctx.translate(ex, ey); ctx.scale(ep, ep);
    H.roundRect(ctx, -150, -90, 300, 180, 20); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.strokeStyle = '#c9d2ea'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-150, -80); ctx.lineTo(0, 10); ctx.lineTo(150, -80); ctx.stroke();
    ctx.font = H.font('bold', 30); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.mail || 'Reset email', 0, 46);
    ctx.restore();
    const lp = K.popIn(t, tMail + 0.6, 0.4);
    if (lp > 0) {
      ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round';
      const ay = 620 + 70 * H.easeOutCubic(H.clamp((t - tMail - 0.5) / 0.4));
      ctx.beginPath(); ctx.moveTo(ex, 620); ctx.lineTo(ex, ay); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex - 14, ay - 14); ctx.lineTo(ex, ay); ctx.lineTo(ex + 14, ay - 14); ctx.stroke();
      K.drawLabel(ctx, ex, 765, lp, { text: P.link || 'Official site', size: 30, accent: true });
    }
  }
  // "Your old password?" bubble + NEVER cross
  const bp = K.popIn(t, tNever - 0.3, 0.4);
  if (bp > 0) {
    K.drawSpeechBubble(ctx, 645, 900, bp, { text: P.ask || 'Your old password?', size: 32, tail: 'center', dark: false, maxW: 340 });
    K.drawStamp(ctx, 645, 1075, 0.8, { kind: 'cross', text: P.never || 'NEVER', land: (t - tNever) / 0.5 });
  }
}

// ---------------------------------------------------------------- props
// building facade with a text name sign (no logo); centre x, ground y
function facade(ctx, H, K, cx, gy, o) {
  const w = o.w || 720, top = o.top || 480, x0 = cx - w / 2;
  K.shadow(ctx, cx, gy, w + 60);
  H.roundRect(ctx, x0, top, w, gy - top, 14); ctx.fillStyle = '#323a68'; ctx.fill();
  ctx.save(); H.roundRect(ctx, x0, top, w, gy - top, 14); ctx.clip(); ctx.fillStyle = '#2a3159'; ctx.fillRect(x0 + w * 0.82, top, w, gy - top);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 9; c++) {
    const lit = H.hash(r * 9 + c, 7) > 0.6; ctx.fillStyle = lit ? 'rgba(255,217,138,0.25)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x0 + 24 + c * (w / 9), top + 90 + r * 70, w / 9 - 30, 34);
  }
  ctx.restore();
  H.roundRect(ctx, x0 - 14, top - 18, w + 28, 28, 10); ctx.fillStyle = '#4b5490'; ctx.fill();
  // name sign
  ctx.save(); ctx.font = H.font('display', 40); const name = String(o.org || '').toUpperCase();
  const ft = H.fitText(ctx, name, 'display', 40, 24, w - 120); ctx.font = ft.font;
  const sw = ctx.measureText(name).width + 60;
  H.roundRect(ctx, cx - sw / 2, top + 16, sw, 62, 14); ctx.fillStyle = '#141829'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, cx, top + 48);
  ctx.restore();
  if (o.alarm > 0) { K.glow(ctx, x0 + w - 40, top + 40, 160, RED, 0.45 * o.alarm); ctx.beginPath(); ctx.arc(x0 + w - 40, top + 46, 16, 0, Math.PI * 2); ctx.fillStyle = H.mixHex('#7a2a26', RED, o.alarm); ctx.fill(); }
}
// big glowing sign-up form panel
function formPanel(ctx, H, K, x, y, w, h, o) {
  const t = o.t || 0;
  K.glow(ctx, x + w / 2, y + h / 2, w * 0.8, o.hot ? RED : o.acc, 0.25);
  H.roundRect(ctx, x - 14, y - 14, w + 28, h + 28, 26); ctx.fillStyle = '#1a1e36'; ctx.fill();
  H.roundRect(ctx, x, y, w, h, 18); ctx.fillStyle = '#0f1430'; ctx.fill();
  ['Name', 'Email', 'Password'].forEach((k, i) => {
    const yy = y + 96 + i * 76, g = o.glitch ? Math.sin(t * 23 + i * 2) * 4 : 0;
    ctx.font = H.font('ui', 20); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.textAlign = 'left'; ctx.fillText(k, x + 30 + g, yy);
    H.roundRect(ctx, x + 30 + g, yy + 14, w - 60, 40, 10); ctx.fillStyle = i < 2 ? H.rgba(o.acc, 0.85) : 'rgba(255,255,255,0.85)'; ctx.fill();
  });
  H.roundRect(ctx, x + 70, y + h - 64, w - 140, 44, 22); ctx.fillStyle = RED; ctx.fill();
}
// title strip above the form (drawn after the cover so it is never hidden)
function formTitle(ctx, H, x, y, w, title) {
  ctx.save(); ctx.font = H.font('bold', 32); const ft = H.fitText(ctx, title, 'bold', 32, 20, w - 40); ctx.font = ft.font;
  const tw = ctx.measureText(title).width + 48;
  H.roundRect(ctx, x + w / 2 - tw / 2, y - 34, tw, 56, 16); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(title, x + w / 2, y - 5);
  ctx.restore();
}
// the form's front cover, hinged on the left, opened by `k` (0 closed .. 1 flat)
function cover(ctx, H, x, y, w, h, k) {
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.05, 1 - k), 1);
  H.roundRect(ctx, 0, 0, w, h, 18); ctx.fillStyle = '#5a6496'; ctx.fill();
  ctx.fillStyle = '#4a5282'; ctx.fillRect(w * 0.7, 0, w * 0.3, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w * 0.2, h * 0.3); ctx.lineTo(w * 0.5, h * 0.55); ctx.lineTo(w * 0.35, h * 0.8); ctx.stroke();
  ctx.restore();
}
// pry claw from (x0, y0) to the tip, with sparks
function claw(ctx, H, x0, y0, tx, ty, t, sparks, acc) {
  ctx.lineCap = 'round'; ctx.strokeStyle = '#b9c1d6'; ctx.lineWidth = 14;
  const mx = (x0 + tx) / 2, my = Math.max(y0, ty) + 50;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
  ctx.strokeStyle = '#8b93aa'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - 26, ty - 20); ctx.moveTo(tx, ty); ctx.lineTo(tx - 26, ty + 20); ctx.stroke();
  if (sparks) for (let i = 0; i < 7; i++) {
    const ph = (t * 3 + i / 7) % 1, a = -Math.PI + H.hash(i, Math.floor(t * 3 + i / 7)) * Math.PI * 2;
    ctx.globalAlpha = 1 - ph; ctx.strokeStyle = acc; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(tx + Math.cos(a) * 14 * (1 + ph), ty + Math.sin(a) * 14 * (1 + ph)); ctx.lineTo(tx + Math.cos(a) * 30 * (1 + ph * 2), ty + Math.sin(a) * 30 * (1 + ph * 2)); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
// hovering "AI tool" drone: dark rounded body, red visor eye, two rotors (centre anchored, ~200x130 at scale 1)
function drone(ctx, H, K, x, y, s, o) {
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  for (const sx of [-70, 70]) {
    ctx.fillStyle = '#4a5270'; ctx.fillRect(sx - 5, -64, 10, 30);
    const w = 60 * Math.abs(Math.cos(t * 30 + sx));
    H.roundRect(ctx, sx - w, -70, w * 2, 10, 5); ctx.fillStyle = 'rgba(200,210,235,0.75)'; ctx.fill();
  }
  H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.save(); H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.clip(); ctx.fillStyle = '#20253f'; ctx.fillRect(30, -40, 80, 90); ctx.restore();
  H.roundRect(ctx, -60, -16, 120, 40, 20); ctx.fillStyle = '#0a0c18'; ctx.fill();
  const pulse = 0.6 + 0.4 * Math.sin(t * 7);
  K.glow(ctx, 0, 4, 90, RED, 0.5 * pulse * (o.hot ? 1 : 0.5));
  ctx.beginPath(); ctx.ellipse(-20, 4, 11, 9, 0, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
  ctx.beginPath(); ctx.ellipse(20, 4, 11, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// a data card (person icon or @ sign), centre anchored ~70x52 at scale 1
function card(ctx, H, x, y, s, acc, kind) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.glow(ctx, 0, 0, 50, acc, 0.25);
  H.roundRect(ctx, -38, -28, 76, 56, 10); ctx.fillStyle = '#eef1f8'; ctx.fill();
  ctx.fillStyle = acc;
  if (kind) { ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3b4672'; ctx.fillText('@', 0, 2); }
  else { ctx.fillStyle = '#3b4672'; ctx.beginPath(); ctx.arc(-14, -6, 9, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(-14, 16, 14, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#b9c1d6'; ctx.fillRect(4, -10, 24, 6); ctx.fillRect(4, 4, 18, 6); }
  ctx.restore();
}
// faceless hooded cartoon figure (generic; two glowing eyes), bottom-centre anchored, ~120x260 at scale 1
function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0, walk = !!o.walk;
  const ph = t * 1.8 * Math.PI * 2, bob = walk ? -Math.abs(Math.sin(ph)) * 5 : Math.sin(t * 1.5) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  K.shadow(ctx, 0, 0, 110);
  const cloak = '#343a5a', cloakS = '#252a44';
  for (const side of [-1, 1]) {
    const a = walk ? Math.sin(ph + (side > 0 ? Math.PI : 0)) * 0.35 : 0;
    ctx.save(); ctx.translate(side * 14, -70 + bob); ctx.rotate(a);
    H.roundRect(ctx, -9, 0, 18, 66, 8); ctx.fillStyle = '#14162a'; ctx.fill();
    H.roundRect(ctx, -12, 58, 30, 14, 7); ctx.fillStyle = '#0c0d18'; ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, bob);
  ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.lineTo(54, -62); ctx.quadraticCurveTo(58, -110, 34, -178); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = cloakS; ctx.fillRect(18, -190, 60, 140); ctx.restore();
  if (o.sack) {
    // open sack held out in front, catching the cards
    ctx.strokeStyle = cloak; ctx.lineWidth = 17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(56, -128); ctx.lineTo(74, -138); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(74, -140); ctx.quadraticCurveTo(140, -150, 128, -70); ctx.quadraticCurveTo(110, -36, 74, -50); ctx.quadraticCurveTo(52, -90, 74, -140); ctx.closePath();
    ctx.fillStyle = '#6b5a44'; ctx.fill(); ctx.strokeStyle = '#4f4232'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(102, -142, 30, 9, 0.1, 0, Math.PI * 2); ctx.fillStyle = '#2e261c'; ctx.fill();
  } else {
    ctx.strokeStyle = cloak; ctx.lineWidth = 17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(48, -122); ctx.lineTo(62, -132); ctx.stroke();
    ctx.save(); ctx.translate(70, -138); ctx.rotate(-0.25);
    H.roundRect(ctx, -16, -22, 32, 44, 5); ctx.fillStyle = '#0c0d18'; ctx.fill();
    H.roundRect(ctx, -12, -18, 24, 36, 3); ctx.fillStyle = o.acc || '#ffe14a'; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
    ctx.restore();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}
