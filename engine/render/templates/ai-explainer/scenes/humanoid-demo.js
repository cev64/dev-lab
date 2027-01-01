// Scene "humanoid-demo" (full frame, one beat per mode). A company's humanoid-robot demo video and the questions
// around it. The robot is a GENERIC kit-style humanoid (slate-blue plates, light-grey limbs, one cyan visor bar, no
// face, no logo; deliberately unlike the mascot Token and unlike any real product). Arms and legs use 2-bone IK, so
// it can walk, crouch, carry, reach, kick and lean. Props: 3-seat sofa, generic remote controller, generic gold car
// (no real model), grocery shelf + tray, soccer pitch + goal, film camera, clapperboard, NOT FOR SALE sign.
// First used 2027-01-01 (Tesla Optimus Gen 3 video, "no teleop" claim).
// Fits: humanoid / home-robot demos, "was it remote-controlled?" stories, robot-chores promises, demo-video caveats.
// Modes (one beat each):
//   hook      cold open: two humanoids carry a sofa through a hall; a remote controller's signal cuts and a cross
//             lands on it (hookCue, default "nobody"); pill `hookPill`.
//   post      hall: date pill `date` (dateCue), title pill `title` with a play icon (titleCue), `kind` label over one
//             robot (kindCue); the robots crouch, lift the sofa (liftCue) and walk it across (acrossCue); `sofaPill`.
//   chores    camera pans across 3 stations: soccer pitch (soccerCue), grocery shelf -> trays (groceryCue), gold car
//             with the door open and a robot leaning in (carCue); pills `soccer`, `grocery`, `car`.
//   claim     quote card types `quote` + `by` (quoteCue); an operator with a remote at a desk is linked to the robot
//             (personCue), the link snaps and a cross lands (elseCue); visor camera cones (camCue), chest chip glow +
//             `onboard` pill (chipCue).
//   flashback warm-tinted party bar: `year` pill (yearCue), `event` pill (eventCue), `src` pill (srcCue); the robot
//             serves a drink to a guest; a curtain opens on an operator whose moves it mirrors (remoteCue); bubble
//             `bubble` (bubbleCue).
//   home      living room: a person on the sofa; the robot walks in with a grocery bag (carryCue), unpacks an apple
//             (unpackCue); `alonePill` (aloneCue); a dashed ghost driver with a remote appears and is crossed (ghostCue).
//   takes     film set: clapper with TAKE counter spinning to "?" (takesCue, takesEndCue) + `triesPill`; the robot misses
//             a ball (missCue) and grabs it on the retry (retryCue); price tag "?" + `pricePill` (priceCue); NOT FOR
//             SALE sign `sale` drops (saleCue).
// Cues are narration words ("word#n" = (n+1)th time) or scene seconds; without them fixed fractions of D are used.
const TAU = Math.PI * 2;
const C = {
  plate: '#5d7bb0', plateS: '#465f8e', plateL: '#7893c4', limb: '#cfd6e4', limbS: '#a3aec4', joint: '#262b40',
  visor: '#0f1329', light: '#7ee6ff', sofa: '#4a78c2', sofaS: '#3a5f9c', sofaL: '#6790d4', gold: '#d8a443',
  goldS: '#b3852f', goldL: '#ecc36e', red: '#ff6b5e', wood: '#8a5f40', woodS: '#6b472f',
};

function ik(S, T, L1, L2, sign) {
  const dx = T[0] - S[0], dy = T[1] - S[1];
  const d = Math.max(1e-3, Math.min(L1 + L2 - 0.01, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx), c = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d);
  const ang = a + sign * Math.acos(Math.max(-1, Math.min(1, c)));
  const E = [S[0] + L1 * Math.cos(ang), S[1] + L1 * Math.sin(ang)];
  const k = d / Math.hypot(dx, dy || 1e-3);
  return [E, [S[0] + dx * Math.min(1, k), S[1] + dy * Math.min(1, k)]];
}

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const cue = (name, word, frac) => at(P[name] != null ? P[name] : word, D * frac);
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const line = (pts, w, col, cap = 'round') => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.lineWidth = w; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.stroke(); };
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.06, k), Object.assign({ text, size: o.size || 30 }, o)); };
  const ph = (a, b) => K.phase(t, a, b);

  // ------------------------------------------------------------------ the generic humanoid
  // anchor = between the feet; faces +x (flip faces -x). Units at scale 1: ~255 tall.
  // o: t, walk (s of walking or null), speed, crouch 0..1, lean (rad), arms preset 'down'|'carry'|'reach'|'serve'|
  // 'cheer'|'hold', handF / handB ([dx, dy] from the shoulder, override), kick 0..1, light 0..1, chest 0..1, alpha,
  // cams 0..1 (visor vision cones), back (draw the back arm darker, default true)
  function humanoid(x, y, s, o = {}) {
    const tt = o.t == null ? t : o.t;
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s); if (o.flip) ctx.scale(-1, 1);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    K.shadow(ctx, 0, 0, 120);
    const walking = o.walk != null;
    const wp = walking ? o.walk * TAU * (o.speed || 1.3) : 0;
    const bob = walking ? -Math.abs(Math.sin(wp)) * 4 : Math.sin(tt * 1.7 + (o.seed || 0)) * 1.2;
    const crouch = clamp(o.crouch || 0);
    const hipY = -120 + crouch * 34 + bob;
    const hip = [0, hipY];
    // feet
    let fF = [8, 0], fB = [-8, 0];
    if (walking) {
      const A = 26;
      fF = [A * Math.sin(wp), -Math.max(0, Math.cos(wp)) * 14];
      fB = [A * Math.sin(wp + Math.PI), -Math.max(0, Math.cos(wp + Math.PI)) * 14];
    }
    if (o.kick) { const k = clamp(o.kick); fF = [lerp(fF[0], 62, k), lerp(fF[1], -50, k)]; }
    // torso frame (rotated by lean around the hip)
    const lean = o.lean || 0, cl = Math.cos(lean), sl = Math.sin(lean);
    const rot = (px, py) => { const dx = px, dy = py - hipY; return [dx * cl - dy * sl, hipY + dx * sl + dy * cl]; };
    const sh = rot(6, hipY - 90), shB = rot(-4, hipY - 88);
    // hands (relative to the shoulder, un-rotated)
    const swing = walking ? Math.sin(wp) * 14 : Math.sin(tt * 1.7) * 2;
    const preset = {
      down: [[10 + swing, 78], [-6 - swing, 78]],
      carry: [[50, 40], [40, 46]],
      hold: [[46, 30], [36, 36]],
      reach: [[58, 60], [44, 66]],
      serve: [[70, 10], [-4, 76]],
      cheer: [[22, -76], [-14, -76]],
    }[o.arms || 'down'] || [[10, 78], [-6, 78]];
    const hF = o.handF || preset[0], hB = o.handB || preset[1];
    const TF = [sh[0] + hF[0], sh[1] + hF[1]], TB = [shB[0] + hB[0], shB[1] + hB[1]];
    const legB = ik(hip, fB, 62, 60, -1), legF = ik(hip, fF, 62, 60, -1);
    const armB = ik(shB, TB, 48, 46, 1), armF = ik(sh, TF, 48, 46, 1);
    const limbDraw = (S, E, W, col, jcol, wU, wL, foot) => {
      line([S, E], wU, col); line([E, W], wL, col);
      circle(E[0], E[1], wU * 0.42, jcol);
      if (foot) { rr(W[0] - 14, W[1] - 12, 38, 14, 7, C.joint); }
      else { circle(W[0], W[1], 10, col); line([[W[0], W[1]], [W[0] + 7, W[1] + 6]], 5, jcol); }
    };
    // back leg + back arm (darker)
    limbDraw(hip, legB[0], legB[1], C.limbS, C.joint, 17, 15, true);
    limbDraw(shB, armB[0], armB[1], C.limbS, C.joint, 13, 12, false);
    // torso
    ctx.save();
    ctx.translate(0, hipY); ctx.rotate(lean); ctx.translate(0, -hipY);
    rr(-24, hipY - 18, 48, 32, 12, C.joint);                  // pelvis
    rr(-30, hipY - 104, 60, 92, 22, C.plate);                 // chest plate
    ctx.save(); roundRect(ctx, -30, hipY - 104, 60, 92, 22); ctx.clip(); ctx.fillStyle = C.plateS; ctx.fillRect(12, hipY - 110, 30, 110); ctx.restore();
    rr(-20, hipY - 60, 40, 30, 10, C.plateL);                 // belly panel
    const ch = clamp(o.chest || 0);
    if (ch > 0) K.glow(ctx, 2, hipY - 78, 70, C.light, 0.6 * ch);
    circle(2, hipY - 78, 9, mixHex('#2a3a5a', C.light, 0.35 + 0.65 * ch));
    rr(-8, hipY - 118, 16, 16, 5, C.joint);                   // neck
    // head: slate egg with one cyan visor bar on the front
    const hy = hipY - 146, look = o.look || 0;
    ctx.save(); ctx.translate(4, hy); ctx.rotate(look * 0.15);
    rr(-26, -30, 52, 60, 24, C.plate);
    ctx.save(); roundRect(ctx, -26, -30, 52, 60, 24); ctx.clip(); ctx.fillStyle = C.plateS; ctx.fillRect(10, -34, 30, 70); ctx.restore();
    rr(-4, -10, 32, 20, 10, C.visor);
    const lt = o.light == null ? 0.6 + 0.2 * Math.sin(tt * 3) : o.light;
    K.glow(ctx, 14, 0, 40, C.light, 0.35 * lt);
    rr(2, -3, 22, 6, 3, mixHex('#2a4a66', C.light, clamp(lt)));
    circle(-14, 0, 6, C.plateS);                              // ear disc
    const cam = clamp(o.cams || 0);
    if (cam > 0) {
      const sweep = Math.sin(tt * 2.2) * 0.12;
      ctx.save(); ctx.globalAlpha *= cam; ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(300, -70 + sweep * 300); ctx.lineTo(300, 90 + sweep * 300); ctx.closePath();
      const g = ctx.createLinearGradient(22, 0, 300, 0); g.addColorStop(0, rgba(C.light, 0.45)); g.addColorStop(1, rgba(C.light, 0));
      ctx.fillStyle = g; ctx.fill(); ctx.restore();
    }
    ctx.restore();
    ctx.restore();
    // front leg + arm
    limbDraw(hip, legF[0], legF[1], C.limb, C.joint, 17, 15, true);
    limbDraw(sh, armF[0], armF[1], C.limb, C.joint, 13, 12, false);
    ctx.restore();
    // world position of the front hand (for props)
    const sx = o.flip ? -1 : 1;
    return { handF: [x + sx * armF[1][0] * s, y + armF[1][1] * s], handB: [x + sx * armB[1][0] * s, y + armB[1][1] * s], head: [x + sx * 4 * s, y + hy * s] };
  }

  // ------------------------------------------------------------------ props
  function sofa(x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.shadow !== false) K.shadow(ctx, 0, (o.lift || 0) / s, 460, 0.35);
    ctx.translate(0, -(o.lift || 0) / s); ctx.rotate(o.tilt || 0);
    rr(-205, -160, 410, 92, 26, C.sofaS);
    for (let i = 0; i < 3; i++) rr(-190 + i * 128, -150, 122, 76, 20, C.sofa);
    rr(-200, -86, 400, 44, 18, C.sofaL);
    for (let i = 1; i < 3; i++) { ctx.fillStyle = C.sofaS; ctx.fillRect(-200 + i * 133, -84, 3, 40); }
    rr(-204, -50, 408, 36, 14, C.sofa);
    rr(-236, -116, 52, 100, 22, C.sofa); rr(184, -116, 52, 100, 22, C.sofaS);
    rr(-200, -16, 18, 16, 5, C.joint); rr(182, -16, 18, 16, 5, C.joint);
    ctx.restore();
  }
  function remote(x, y, s, o = {}) {       // generic handheld controller, centre anchor
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    rr(-80, -34, 160, 62, 30, '#2f3554'); rr(-86, -10, 50, 56, 24, '#2f3554'); rr(36, -10, 50, 56, 24, '#2f3554');
    rr(-80, -34, 160, 18, 12, '#3d456a');
    circle(-44, 0, 15, '#1b1f33'); circle(-44 + (o.stick || 0) * 6, -2, 10, '#59628a');
    circle(40, -8, 7, C.light); circle(56, 6, 7, '#ff9f6b'); circle(24, 6, 7, '#9ee37d');
    line([[0, -34], [0, -70]], 5, '#59628a'); circle(0, -74, 7, o.on ? C.light : '#59628a');
    ctx.restore();
  }
  function car(x, y, s, o = {}) {          // generic rounded two-door car, no real model; door 0..1 open
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 520, 0.4);
    rr(-170, -200, 320, 110, 52, C.goldS);                    // cabin
    rr(-140, -186, 120, 76, 26, '#1b2140'); rr(-8, -186, 130, 76, 26, '#1b2140');
    ctx.globalAlpha *= 0.35; rr(-128, -180, 40, 10, 5, '#ffffff'); ctx.globalAlpha /= 0.35;
    rr(-240, -124, 480, 92, 40, C.gold);                      // body
    ctx.save(); roundRect(ctx, -240, -124, 480, 92, 40); ctx.clip(); ctx.fillStyle = C.goldS; ctx.fillRect(-240, -60, 480, 40); ctx.restore();
    rr(200, -104, 34, 14, 7, '#fff3c8'); rr(-236, -104, 22, 14, 7, '#ff8a6b');
    const dr = clamp(o.door || 0);
    // door opening (dark interior) + the door panel swung towards us
    if (dr > 0) {
      ctx.fillStyle = '#141830'; roundRect(ctx, -30, -196, 150, 160, 24); ctx.fill();
      rr(-10, -120, 90, 30, 12, '#3a3f64');                   // seat
      ctx.save(); ctx.translate(120, -40);
      const w = 150 * (1 - 0.55 * dr), skew = 70 * dr;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -156); ctx.lineTo(w, -156 + skew * 0.35); ctx.lineTo(w, 10 + skew * 0.5); ctx.closePath();
      ctx.fillStyle = C.goldL; ctx.fill(); ctx.strokeStyle = C.goldS; ctx.lineWidth = 4; ctx.stroke();
      ctx.restore();
    } else { ctx.strokeStyle = C.goldS; ctx.lineWidth = 4; roundRect(ctx, -30, -196, 150, 160, 24); ctx.stroke(); }
    for (const wx of [-150, 150]) { circle(wx, -30, 38, '#151827'); circle(wx, -30, 18, '#6d7591'); }
    ctx.restore();
  }
  function ball(x, y, r, spin) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(spin || 0);
    K.glow(ctx, 0, 0, r * 2, '#ffffff', 0.08);
    circle(0, 0, r, '#f4f6fb');
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; circle(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.2, '#2a2f45'); }
    circle(0, 0, r * 0.26, '#2a2f45');
    ctx.restore();
  }
  function hall(o = {}) {                  // robot lab hall: dark wall, tall windows, ceiling lamps, floor lines
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#141a36'); g.addColorStop(0.47, '#1d2548'); g.addColorStop(0.47, '#232a4a'); g.addColorStop(1, '#0b0e1d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    for (let i = 0; i < 4; i++) {
      const x = 60 + i * 260; rr(x, 330, 200, 520, 10, '#2a3462');
      const gg = ctx.createLinearGradient(0, 340, 0, 840); gg.addColorStop(0, '#3a4a86'); gg.addColorStop(1, '#27305a');
      rr(x + 12, 342, 176, 496, 6, gg); ctx.fillStyle = '#2a3462'; ctx.fillRect(x + 96, 342, 8, 496);
    }
    for (let i = 0; i < 4; i++) { const x = 160 + i * 260; rr(x - 60, 250, 120, 14, 7, '#c9d4ff'); K.glow(ctx, x, 270, 160, '#c9d4ff', 0.12); }
    rr(0, 900, 1080, 10, 0, '#343d66');
    ctx.strokeStyle = 'rgba(160,180,255,0.08)'; ctx.lineWidth = 3;
    for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 90, 910); ctx.lineTo(540 + i * 260, 1920); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const y = 940 + i * i * 26; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
    // yellow-black floor tape
    rr(0, 1064, 1080, 12, 0, rgba(ACC, 0.35));
  }
  function cross(x, y, r, k) {             // red X mark that slams in
    if (k <= 0) return;
    const sc = 1 + 1.2 * Math.pow(1 - clamp(k / 0.6), 2);
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k / 0.25);
    line([[-r, -r], [r, r]], r * 0.34, C.red); line([[r, -r], [-r, r]], r * 0.34, C.red);
    ctx.restore();
  }
  function dashed(a, b, k, col, w = 6, off = 0) {
    if (k <= 0) return;
    ctx.save(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -off; ctx.globalAlpha *= clamp(k);
    line([a, [lerp(a[0], b[0], clamp(k)), lerp(a[1], b[1], clamp(k))]], w, col); ctx.restore();
  }
  function textCard(x0, y0, w, lines, size, o = {}) {
    const pad = 28, lh = size * 1.2, h = pad * 2 + lines.length * lh + (o.by ? 44 : 0);
    rr(x0, y0, w, h, 24, 'rgba(10,12,24,0.9)'); ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, x0, y0, w, h, 24); ctx.stroke();
    return { pad, lh, h };
  }

  const mode = P.mode || 'hook';
  ctx.save();

  // =================================================================== HOOK
  if (mode === 'hook') {
    const tX = cue('hookCue', 'nobody', 0.25) - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 740 }]);
    hall();
    const sx = 470 + t * 22, lift = 110, ss = 0.86, RS = 1.32;
    const wk = t * 1.0;
    const half = 220 * ss;
    sofa(sx, 1010, ss, { lift, tilt: Math.sin(t * 2.6) * 0.015 });
    const hr = (-lift - 100 * ss) / RS + 210;   // sofa arm top, relative to the shoulder (robot units)
    humanoid(sx - half - 62, 1010, RS, { walk: wk, speed: 1.1, arms: 'carry', handF: [52, hr], handB: [42, hr + 6], seed: 1 });
    humanoid(sx + half + 62, 1010, RS, { walk: wk + 0.35, speed: 1.1, arms: 'carry', flip: true, handF: [52, hr], handB: [42, hr + 6], seed: 2 });
    // remote controller overhead, signal waves that cut out
    const rx = 487, ry = 590;
    remote(rx, ry, 0.8, { on: t < tX, stick: Math.sin(t * 5) });
    if (t < tX + 0.2) for (let i = 0; i < 3; i++) {
      const k = ((t * 1.4 + i / 3) % 1);
      ctx.save(); ctx.globalAlpha = (1 - k) * (t < tX ? 0.8 : 0.3); ctx.strokeStyle = C.light; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(rx, ry - 70, 20 + k * 70, Math.PI * 0.6, Math.PI * 1.0); ctx.stroke(); ctx.restore();
    }
    cross(rx, ry - 6, 52, (t - tX) / 0.5);
    pill(487, 490, K.popIn(t, tX + 0.15, 0.4), P.hookPill || 'Tesla says: no remote control', { accent: true, size: 30 });
  }

  // =================================================================== POST (what happened)
  else if (mode === 'post') {
    const tDate = cue('dateCue', 'new', 0.12) - 0.2, tTitle = cue('titleCue', 'optimus', 0.38) - 0.2;
    const tKind = cue('kindCue', 'humanoid', 0.55) - 0.2, tLift = cue('liftCue', 'carry', 0.72) - 0.5;
    const tAcross = cue('acrossCue', 'across', 0.86) - 0.2, tSofa = cue('sofaCue', 'threeseat', 0.78) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 700 }, { t: tLift, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.02, x: 520, y: 740 }]);
    hall();
    const lk = ph(tLift, tLift + 0.7);                          // lift 0..1
    const mv = ph(tAcross - 0.2, D - 0.3, (k) => k);            // walk progress
    const ss = 0.86, RS = 1.32, half = 220 * ss;
    const sx = 450 + 110 * mv;
    const lift = 110 * lk;
    const walking = mv > 0 && mv < 1 ? (t - tAcross) : null;
    const handY = (-lift - 100 * ss) / RS + 210;
    const crouch = Math.sin(Math.PI * clamp((t - tLift + 0.35) / 0.9)) * 0.8;
    const armsUp = smooth((t - tLift + 0.5) / 0.4);
    const hf = armsUp > 0 ? [lerp(10, 52, armsUp), lerp(78, handY, armsUp)] : null;
    const hb = armsUp > 0 ? [lerp(-6, 42, armsUp), lerp(78, handY + 6, armsUp)] : null;
    sofa(sx, 1010, ss, { lift });
    const kindPop = K.popIn(t, tKind, 0.4);
    const wave = t > tKind && t < tLift - 0.2 ? [30, -70 + Math.sin(t * 9) * 8] : null;
    humanoid(sx - half - 62, 1010, RS, { walk: walking, speed: 1.1, crouch, arms: 'down', handF: wave || hf, handB: hb, seed: 1, look: wave ? -0.3 : 0 });
    humanoid(sx + half + 62, 1010, RS, { walk: walking == null ? null : walking + 0.35, speed: 1.1, crouch, arms: 'down', flip: true, handF: hf, handB: hb, seed: 2 });
    pill(487, 480, K.popIn(t, tDate, 0.4), P.date || 'DEC 31, 2026', { dot: true, size: 30 });
    const tp = K.popIn(t, tTitle, 0.45);
    if (tp > 0) {
      ctx.save(); ctx.translate(487, 590); ctx.scale(Math.min(1.05, tp), Math.min(1.05, tp));
      ctx.font = H.font('display', 52); const tw = ctx.measureText(P.title || 'OPTIMUS GEN 3').width;
      const w = tw + 130; rr(-w / 2, -46, w, 92, 46, ACC);
      ctx.beginPath(); ctx.moveTo(-w / 2 + 34, -20); ctx.lineTo(-w / 2 + 34, 20); ctx.lineTo(-w / 2 + 66, 0); ctx.closePath(); ctx.fillStyle = K.ACCENT.deep; ctx.fill();
      ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(P.title || 'OPTIMUS GEN 3', -w / 2 + 88, 3);
      ctx.restore();
    }
    const kp = kindPop * (1 - smooth((t - tSofa + 0.3) / 0.3));
    if (kp > 0.01) { pill(sx - half - 62, 700, kp, P.kind || 'Humanoid robot', { size: 28 }); }
    pill(sx, 760, K.popIn(t, tSofa, 0.4), P.sofaPill || '3-seat sofa', { size: 30, accent: true });
  }

  // =================================================================== CHORES (3 stations, camera pans)
  else if (mode === 'chores') {
    const tSoc = cue('soccerCue', 'soccer', 0.2), tGro = cue('groceryCue', 'groceries', 0.38) - 0.5, tCar = cue('carCue', 'lean', 0.67) - 0.5;
    const off = 1000 * ph(tGro - 0.2, tGro + 0.5) + 1000 * ph(tCar - 0.2, tCar + 0.5);
    // backdrop: night sky, then stations
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#121838'); g.addColorStop(0.5, '#27306a'); g.addColorStop(1, '#0c0f20');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    ctx.save(); ctx.translate(-off, 0);
    // --- station 1: soccer pitch
    {
      const X = 0;
      rr(X - 60, 760, 1120, 160, 0, '#2f3a6e');                  // boards
      for (let i = 0; i < 6; i++) rr(X + i * 190, 780, 160, 100, 10, i % 2 ? '#38458a' : '#34407e');
      const tg = ctx.createLinearGradient(0, 900, 0, 1920); tg.addColorStop(0, '#2f7d5a'); tg.addColorStop(1, '#174433');
      ctx.fillStyle = tg; ctx.fillRect(X - 60, 900, 1120, 1020);
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X + 180, 900); ctx.lineTo(X + 60, 1920); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(X + 160, 1060, 150, 40, 0, 0, TAU); ctx.stroke();
      // goal on the right
      ctx.strokeStyle = '#f4f6fb'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(X + 830, 1010); ctx.lineTo(X + 830, 800); ctx.lineTo(X + 930, 780); ctx.lineTo(X + 930, 990); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(X + 830 + i * 20, 800 - i * 4); ctx.lineTo(X + 830 + i * 20, 1010 - i * 4); ctx.stroke(); }
      // dribbler (left, faces right) and defender (right, faces left)
      const cyc = (t * 1.6) % 1, kick = Math.max(0, Math.sin(cyc * TAU)) * (cyc < 0.5 ? 1 : 0);
      const dx = X + 300 + Math.sin(t * 0.9) * 40, bx = dx + 80 + 50 * Math.sin(cyc * Math.PI), by = 1012 - 18 * Math.max(0, Math.sin(cyc * TAU * 1));
      humanoid(dx, 1015, 1.25, { walk: t * 0.9, speed: 1.6, kick: kick * 0.8, arms: 'down', seed: 3 });
      const defx = X + 620 + Math.sin(t * 1.3 + 1) * 30;
      humanoid(defx, 1015, 1.25, { flip: true, crouch: 0.35, arms: 'down', handF: [36, 56], handB: [-20, 56], walk: t * 0.5, speed: 1.2, seed: 4 });
      ball(bx, by - 18, 20, t * 6);
      pill(X + 487, 520, K.popIn(t, tSoc - 0.6, 0.4), P.soccer || '1-on-1 soccer', { accent: true, size: 32 });
    }
    // --- station 2: grocery shelf -> trays
    {
      const X = 1000;
      rr(X - 60, 330, 1120, 590, 0, '#2a3156'); rr(X - 60, 900, 1120, 1020, 0, '#1c2140'); rr(X - 60, 900, 1120, 10, 0, '#3a4270');
      // shelf unit
      const SX = X + 140, items = ['#e34b4b', '#ffd166', '#f4f6fb', '#f29e4c', '#9ee37d', '#e34b4b'];
      rr(SX - 20, 560, 300, 460, 10, '#4a5288');
      const lt = Math.max(0, t - tGro);
      const taken = Math.min(6, Math.floor(lt / 1.1));
      for (let r = 0; r < 3; r++) {
        rr(SX - 10, 620 + r * 130, 280, 14, 5, '#6b74ad');
        for (let c = 0; c < 4; c++) {
          const idx = r * 4 + c; if (idx < taken) continue;
          const ix = SX + 20 + c * 66, iy = 620 + r * 130, col = items[(idx * 5) % 6];
          if (idx % 3 === 0) circle(ix + 16, iy - 22, 22, col);
          else if (idx % 3 === 1) rr(ix, iy - 70, 38, 70, 6, col);
          else rr(ix - 4, iy - 56, 46, 56, 8, col);
        }
      }
      // table + blue tray
      rr(X + 560, 880, 300, 20, 8, C.woodS); rr(X + 590, 900, 16, 110, 6, C.woodS); rr(X + 814, 900, 16, 110, 6, C.woodS);
      rr(X + 590, 840, 240, 44, 10, '#3f7fd6'); rr(X + 600, 846, 220, 18, 8, '#2e62ad');
      for (let i = 0; i < taken; i++) circle(X + 630 + (i % 4) * 50, 846 - Math.floor(i / 4) * 20, 18, items[(i * 5) % 6]);
      // robot between: picks (reach shelf) -> turns -> places
      const cyc = (lt % 1.1) / 1.1, toShelf = cyc < 0.5;
      const rx = X + 490;
      const reachK = toShelf ? Math.sin(cyc * 2 * Math.PI) : 0;
      const holding = cyc > 0.25 && cyc < 0.85 && lt > 0;
      const hand = toShelf ? [lerp(30, 70, reachK), lerp(50, 10 + (taken % 3) * 40, reachK)] : [lerp(40, 70, Math.sin((cyc - 0.5) * 2 * Math.PI)), 40];
      const flipNow = toShelf;
      const R = humanoid(rx, 1015, 1.3, { flip: flipNow, arms: 'down', handF: lt > 0 ? hand : null, handB: [-4, 76], seed: 5 });
      if (holding) circle(R.handF[0], R.handF[1] - 12, 18, items[(taken * 5) % 6]);
      pill(X + 487, 520, K.popIn(t, tGro + 0.4, 0.4), P.grocery || 'Groceries into trays', { accent: true, size: 32 });
    }
    // --- station 3: gold car, robot leaning in
    {
      const X = 2000;
      rr(X - 60, 330, 1120, 590, 0, '#20284c');
      for (let i = 0; i < 5; i++) rr(X + i * 220, 350, 8, 560, 4, '#2c3560');
      rr(X - 60, 900, 1120, 1020, 0, '#1b1f38'); rr(X - 60, 900, 1120, 10, 0, '#3a4270');
      for (let i = 0; i < 4; i++) rr(X + 40 + i * 260, 1040, 120, 10, 5, rgba(ACC, 0.4));
      const lt = t - tCar;
      car(X + 420, 1010, 1.15, { door: ph(tCar - 0.4, tCar + 0.3) });
      const lean = 0.55 * ph(tCar + 0.1, tCar + 0.8);
      humanoid(X + 750, 1015, 1.3, { flip: true, lean, arms: 'reach', handF: [60, 40 - 20 * lean], handB: [40, 60], seed: 6 });
      humanoid(X + 880, 1015, 1.2, { flip: true, arms: 'down', alpha: 0.9, seed: 7 });
      pill(X + 487, 520, K.popIn(t, tCar + 0.2, 0.4), P.car || 'Gold Cybercab', { accent: true, size: 32 });
      void lt;
    }
    ctx.restore();
  }

  // =================================================================== CLAIM
  else if (mode === 'claim') {
    const tQ = cue('quoteCue', 'everything', 0.13) - 0.1, tPer = cue('personCue', 'means', 0.4) - 0.2, tElse = cue('elseCue', 'else', 0.58);
    const tCam = cue('camCue', 'cameras', 0.82) - 0.3, tChip = cue('chipCue', 'chips', 0.92) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
    hall();
    // robot (right), big
    const R = humanoid(700, 1015, 1.35, { arms: 'down', cams: ph(tCam, tCam + 0.5) * 0.9, chest: ph(tChip, tChip + 0.4), flip: true, look: 0, seed: 8 });
    // operator at a desk (left)
    const pk = K.popIn(t, tPer, 0.5), gone = ph(tElse, tElse + 0.6);
    if (pk > 0) {
      ctx.save(); ctx.globalAlpha = lerp(1, 0.35, gone);
      ctx.translate(230, 1015); ctx.scale(Math.min(1, pk), Math.min(1, pk)); ctx.translate(-230, -1015);
      K.drawPerson(ctx, 230, 1015, 1.35, { t, pose: 'stand', mood: gone > 0.5 ? 'worried' : 'neutral', shirt: 4, hair: 1, hairStyle: 'short', seed: 3 });
      K.drawDesk(ctx, 230, 1035, 0.95);
      remote(230, 905, 0.7, { on: t < tElse, stick: Math.sin(t * 6) });
      ctx.restore();
      // signal link to the robot's head
      const snap = t > tElse;
      if (!snap) dashed([230, 855], [R.head[0], R.head[1]], ph(tPer + 0.2, tPer + 0.7), C.light, 6, t * 60);
      else { const k = 1 - ph(tElse, tElse + 0.4); dashed([230, 855], [lerp(230, R.head[0], 0.4), lerp(855, R.head[1], 0.4)], k, C.light, 6, t * 60); }
      cross(260, 800, 70, (t - tElse) / 0.5);
    }
    // quote card
    if (t > tQ) {
      const q = P.quote || '\u201cEverything you see is autonomous & no teleop\u201d';
      const lines = H.wrap(ctx, q, 'display', 40, 680);
      const k = K.popIn(t, tQ, 0.4);
      ctx.save(); ctx.translate(487, 450); ctx.scale(Math.min(1.03, k), Math.min(1.03, k)); ctx.translate(-487, -450);
      const L = textCard(127, 425, 720, lines, 40, { by: true });
      const chars = Math.floor((t - tQ) * 24); let used = 0;
      ctx.font = H.font('display', 40); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, chars - used)); used += ln.length + 1; ctx.fillText(s, 127 + L.pad, 425 + L.pad + 36 + i * L.lh); });
      ctx.globalAlpha = smooth((t - tQ - 1.6) / 0.4); ctx.font = H.font('ui', 28); ctx.fillStyle = ACC;
      ctx.fillText(P.by || '\u2014 Tesla, post on X', 127 + L.pad, 425 + L.pad + lines.length * L.lh + 30);
      ctx.restore();
    }
    pill(590, 740, K.popIn(t, tChip, 0.4), P.onboard || 'Onboard cameras + AI chips', { accent: true, size: 30 });
  }

  // =================================================================== FLASHBACK (2024 event)
  else if (mode === 'flashback') {
    const tYear = cue('yearCue', 'twenty', 0.12) - 0.2, tEvent = cue('eventCue', 'robotaxi', 0.25) - 0.2;
    const tSrc = cue('srcCue', 'techcrunch', 0.36) - 0.2, tRem = cue('remoteCue', 'remotecontrolled', 0.58) - 0.4;
    const tBub = cue('bubbleCue', 'assisted', 0.88) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 740 }, { t: tRem, zoom: 1.02, x: 487, y: 740 }, { t: tRem + 1.2, zoom: 1.03, x: 487, y: 740 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    // party room
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#2a1d3c'); g.addColorStop(0.47, '#3b2947'); g.addColorStop(0.47, '#24192e'); g.addColorStop(1, '#0f0a16');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    for (let row = 0; row < 2; row++) {               // string lights
      const y0 = 360 + row * 90; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = 0; x <= 1080; x += 20) { const y = y0 + 40 * Math.sin((x / 1080) * Math.PI * 3 + row); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (let i = 0; i < 18; i++) { const x = 30 + i * 60, y = y0 + 40 * Math.sin((x / 1080) * Math.PI * 3 + row) + 10; const on = 0.6 + 0.4 * Math.sin(t * 3 + i * 1.7); K.glow(ctx, x, y, 30, '#ffcf8a', 0.35 * on); circle(x, y, 7, mixHex('#a0703a', '#ffd79a', on)); }
    }
    // booth + curtain on the right
    const open = ph(tRem, tRem + 0.8);
    rr(720, 600, 260, 420, 14, '#1a1226');
    if (open > 0) {
      K.glow(ctx, 850, 780, 160, C.light, 0.15 * open);
      K.drawPerson(ctx, 850, 1010, 1.15, { t, pose: Math.sin(t * 2) > 0 ? 'point' : 'stand', mood: 'neutral', shirt: 2, hair: 0, seed: 5, flip: true });
      remote(850, 860, 0.5, { on: true, stick: Math.sin(t * 5) });
    }
    // curtain panels slide apart
    for (const side of [-1, 1]) {
      const w = 130 * (1 - 0.82 * open), x = side < 0 ? 720 : 980 - w;
      rr(x, 600, w, 420, 8, '#8a2d46');
      ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + (w * i) / 4, 605); ctx.lineTo(x + (w * i) / 4, 1015); ctx.stroke(); }
    }
    rr(710, 586, 280, 24, 8, '#5a1e30');
    // robot behind the bar, serving the guest (faces left)
    const serveK = 0.5 + 0.5 * Math.sin(t * 1.6);
    const R = humanoid(520, 1000, 1.3, { flip: true, arms: 'serve', handF: [lerp(40, 72, serveK), lerp(30, 8, serveK)], seed: 9 });
    rr(R.handF[0] - 14, R.handF[1] - 34, 28, 36, 6, '#f4f6fb'); rr(R.handF[0] - 12, R.handF[1] - 26, 24, 12, 4, '#ffb35c');
    // bar counter
    rr(330, 860, 360, 30, 10, C.wood); rr(345, 890, 330, 140, 8, C.woodS);
    for (let i = 0; i < 3; i++) rr(370 + i * 105, 910, 80, 100, 8, '#5a3b27');
    // guest
    K.drawPerson(ctx, 220, 1020, 1.35, { t, pose: t > tBub ? 'shrug' : 'stand', mood: t > tBub ? 'shocked' : 'happy', shirt: 1, hair: 2, hairStyle: 'long', seed: 2 });
    // link booth -> robot
    if (open > 0.3) dashed([850, 840], R.head, ph(tRem + 0.4, tRem + 1.0), C.light, 6, t * 60);
    // pills
    pill(320, 470, K.popIn(t, tYear, 0.4), P.year || '2024', { accent: true, size: 34 });
    pill(600, 470, K.popIn(t, tEvent, 0.4), P.event || 'Robotaxi event', { size: 30 });
    const srcOut = ph(tBub - 0.3, tBub);
    if (srcOut < 1) { ctx.save(); ctx.globalAlpha = 1 - srcOut; pill(487, 560, K.popIn(t, tSrc, 0.4), P.src || 'TechCrunch, Fortune reported', { dot: true, size: 28 }); ctx.restore(); }
    pill(850, 680, K.popIn(t, tRem + 0.5, 0.4), P.remotePill || 'Remote-controlled', { size: 26 });
    const bk = K.popIn(t, tBub, 0.45);
    if (bk > 0) K.drawSpeechBubble(ctx, R.head[0] - 30, R.head[1] - 56, 1, { text: P.bubble || '\u201c\u2026assisted by a human.\u201d', size: 34, maxW: 420, tail: 'right', pop: Math.min(1.05, bk) });
    // flashback tint + vignette
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,220,180,0.18)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    const vg = ctx.createRadialGradient(487, 740, 300, 487, 740, 900); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, 1080, 1920);
  }

  // =================================================================== HOME (why it matters)
  else if (mode === 'home') {
    const tCarry = cue('carryCue', 'carries', 0.25) - 0.6, tUnp = cue('unpackCue', 'unpacks', 0.37) - 0.2;
    const tAlone = cue('aloneCue', 'alone', 0.7) - 0.3, tGhost = cue('ghostCue', 'hidden', 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 520, y: 760 }]);
    const room = K.world.livingRoom(ctx, { t, time: 'night' });
    K.drawPerson(ctx, 330, room.sofa.feetY, 1.8, { t, pose: 'sit', seat: false, mood: t > tGhost + 0.4 ? 'worried' : 'happy', look: 0.6, shirt: 3, hair: 4, hairStyle: 'bun', seed: 6 });
    // robot walks in from the right with a grocery bag, then crouches and lifts an apple
    const inK = ph(tCarry - 0.6, tCarry + 1.0, (k) => 1 - Math.pow(1 - k, 2));
    const rx = lerp(1060, 700, inK), walking = inK > 0 && inK < 1 ? t : null;
    const unK = ph(tUnp, tUnp + 0.6), upK = ph(tUnp + 0.7, tUnp + 1.2);
    const crouch = Math.sin(Math.PI * clamp((t - tUnp) / 1.1)) * 0.7;
    const bagDown = unK >= 1;
    const hf = !bagDown ? [48, 40] : [lerp(56, 44, upK), lerp(70, -10, upK)];
    const R = humanoid(rx, 1035, 1.5, { flip: true, walk: walking, speed: 1.1, crouch, arms: 'carry', handF: hf, handB: bagDown ? [-4, 74] : [40, 46], seed: 10 });
    // grocery bag
    const bx = bagDown ? rx - 110 : R.handF[0] + 10, by = bagDown ? 1035 : R.handF[1] + 70;
    rr(bx - 48, by - 110, 96, 110, 10, '#c79a62'); rr(bx - 48, by - 110, 96, 16, 6, '#b3864f');
    circle(bx - 18, by - 118, 18, '#e34b4b'); rr(bx + 4, by - 150, 26, 50, 6, '#9ee37d');
    if (bagDown) circle(R.handF[0], R.handF[1] - 16, 20, '#e34b4b');
    // ghost driver behind the robot
    const gk = ph(tGhost, tGhost + 0.5);
    if (gk > 0) {
      ctx.save(); ctx.globalAlpha = 0.45 * gk; ctx.setLineDash([12, 10]);
      K.drawPerson(ctx, 900, 1030, 1.35, { t, pose: 'stand', mood: 'neutral', shirt: 4, hair: 0, seed: 1 });
      ctx.restore();
      ctx.save(); ctx.globalAlpha = gk; remote(900, 880, 0.55, { on: true, stick: Math.sin(t * 5) }); ctx.restore();
      ctx.save(); ctx.globalAlpha = gk; ctx.font = H.font('display', 90); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText('?', 900, 700); ctx.restore();
      cross(900, 820, 60, (t - tGhost - 0.6) / 0.5);
    }
    pill(487, 480, K.popIn(t, tAlone, 0.45), P.alonePill || 'Useful only if it works alone', { accent: true, size: 32 });
  }

  // =================================================================== TAKES (caveat)
  else if (mode === 'takes') {
    const tTakes = cue('takesCue', 'tries', 0.27) - 0.2, tEnd = cue('takesEndCue', 'took', 0.37);
    const tMiss = cue('missCue', 'misses', 0.51) - 0.4, tRetry = cue('retryCue', 'tries#1', 0.6) - 0.2;
    const tPrice = cue('priceCue', 'price', 0.75) - 0.3, tSale = cue('saleCue', 'note', 0.82) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 500, y: 740 }]);
    // studio: dark cyc wall + spotlight
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#101426'); g.addColorStop(0.5, '#1b2140'); g.addColorStop(1, '#0a0c18');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const sg = ctx.createRadialGradient(560, 1010, 20, 560, 1010, 360); sg.addColorStop(0, 'rgba(255,240,200,0.22)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(560, 1010, 360, 90, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(500, 330); ctx.lineTo(620, 330); ctx.lineTo(900, 1010); ctx.lineTo(220, 1010); ctx.closePath(); ctx.fillStyle = 'rgba(255,240,200,0.05)'; ctx.fill();
    ctx.restore();
    // film camera on a tripod (left)
    line([[160, 1010], [185, 930]], 8, '#59628a'); line([[215, 1010], [190, 930]], 8, '#59628a'); line([[187, 1010], [187, 930]], 8, '#59628a');
    rr(130, 860, 130, 76, 14, '#2f3554'); circle(160, 852, 28, '#3d456a'); circle(220, 852, 28, '#3d456a'); rr(260, 878, 40, 40, 6, '#1b1f33');
    circle(155, 880, 8, (Math.floor(t * 2) % 2) ? C.red : '#5a2a2a');
    // clapperboard with TAKE counter
    const ck = K.popIn(t, tTakes - 0.6, 0.4);
    if (ck > 0) {
      ctx.save(); ctx.translate(320, 620); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
      const clap = clamp((t - tTakes) / 0.15), ang = t < tTakes ? -0.35 : -0.35 * (1 - clap);
      rr(-140, -60, 280, 160, 12, '#1f2336');
      ctx.save(); ctx.translate(-140, -66); ctx.rotate(ang);
      rr(0, -34, 280, 34, 6, '#f4f6fb'); ctx.fillStyle = '#1f2336'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(14 + i * 48, -34); ctx.lineTo(40 + i * 48, -34); ctx.lineTo(26 + i * 48, 0); ctx.lineTo(0 + i * 48, 0); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('SCENE', -118, -22); ctx.fillText('TAKE', 10, -22);
      const spin = t > tTakes && t < tEnd ? String(1 + (Math.floor((t - tTakes) * 14) % 9)) : t >= tEnd ? '?' : '1';
      ctx.font = H.font('display', 60); ctx.fillStyle = '#ffffff'; ctx.fillText('1', -112, 44);
      ctx.fillStyle = t >= tEnd ? ACC : '#ffffff'; ctx.fillText(spin, 16, 44);
      ctx.restore();
    }
    pill(300, 780, K.popIn(t, tEnd, 0.4), P.triesPill || 'Tries: not said', { size: 28 });
    // ball + robot: reach 1 misses (ball rolls away), reach 2 grabs and lifts
    const rx = 540;
    const r1 = Math.sin(Math.PI * clamp((t - tMiss) / 1.0));
    const r2 = clamp((t - tRetry) / 0.6), lift = ph(tRetry + 0.6, tRetry + 1.2);
    const roll = ph(tMiss + 0.45, tMiss + 0.9);
    let bx = 650 + 50 * roll, by = 990;
    let crouch = 0.75 * r1, lean = 0.5 * r1, hand = [lerp(12, 88, r1), lerp(78, 96, r1)];
    if (t > tRetry) {
      const rk = lift > 0 ? 1 - lift : Math.sin(Math.PI / 2 * r2);
      crouch = 0.75 * rk; lean = 0.5 * rk; hand = [lerp(40, 124, rk), lerp(40, 100, rk)];
    }
    const R = humanoid(rx, 1012, 1.4, { crouch, lean, arms: 'down', handF: hand, seed: 11 });
    if (t > tRetry + 0.5) { bx = R.handF[0] + 4; by = R.handF[1] + 8; }
    ball(bx, by - 20, 22, roll * 4);
    if (t > tMiss + 0.4 && t < tRetry) { ctx.save(); ctx.globalAlpha = 1 - ph(tMiss + 0.9, tRetry); ctx.font = H.font('display', 40); ctx.fillStyle = C.red; ctx.textAlign = 'center'; ctx.fillText('MISS', 650, 880); ctx.restore(); }
    if (t > tRetry + 0.6) { ctx.save(); ctx.globalAlpha = smooth((t - tRetry - 0.6) / 0.3); ctx.font = H.font('display', 40); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText('TRY 2', 545, 585); ctx.restore(); }
    // price tag + not for sale
    const pk = K.popIn(t, tPrice, 0.45);
    if (pk > 0) { K.drawPriceTag(ctx, 790, 640, Math.min(1.05, pk) * 1.1, { text: '$ ?', t }); }
    pill(790, 700, K.popIn(t, tPrice + 0.3, 0.4), P.pricePill || 'No price', { size: 28 });
    const sk = clamp((t - tSale) / 0.5);
    if (sk > 0) {
      const drop = (1 - K.easeOutBack(sk)) * -160;
      ctx.save(); ctx.translate(800, 860 + drop);
      line([[-60, 150], [-60, -10]], 8, '#59628a'); line([[60, 150], [60, -10]], 8, '#59628a');
      rr(-110, -60, 220, 110, 14, C.red); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; roundRect(ctx, -100, -50, 200, 90, 10); ctx.stroke();
      ctx.font = H.font('display', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const sl = String(P.sale || 'NOT FOR SALE').split(' ');
      if (sl.length > 2) { ctx.fillText(sl.slice(0, 2).join(' '), 0, -18); ctx.fillText(sl.slice(2).join(' '), 0, 20); } else ctx.fillText(sl.join(' '), 0, 0);
      ctx.restore();
    }
  }

  ctx.restore();
}
