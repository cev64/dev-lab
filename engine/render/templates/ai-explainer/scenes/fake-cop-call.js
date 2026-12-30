// Scene "fake-cop-call" (full frame, one beat per mode). A deepfake "police officer" video-call extortion scam run from
// a raided scam hub, told with generic kit cartoons. The fake officer is a plain cartoon in a navy uniform and peaked
// cap with a plain accent dot (no seal, no badge insignia, no flag, no logo); agencies appear as plain-text pills only.
// Non-graphic: no weapons, no injuries; coercion is shown as a locked box, a quota board and a looming shadow.
// First used 2026-12-30 (a Philippine scam hub allegedly used AI deepfakes to pose as US police on video calls).
// Fits: deepfake impersonation / extortion calls, scam-compound raids, trafficked scam workers, "arrested, not convicted".
// modes (params.mode); cues are narration words ("word#n" = (n+1)th time in the beat) or scene seconds; else fractions:
//   hook     cold open, night room: a call window with the "officer" talking at a seated person, a `demand` bubble;
//            ~1.3 s the tile glitches (the real worker with a headset flickers through) and a `fake` tag lands.
//   raid     A: night street, a gated house; `when` + `place` pills; agents walk in (agentsCue) with torches, the door
//            bursts open (raidCue) + `hub` pill. B (insideCue): a hub room of desks; a big monitor (computersCue) shows
//            a face-changer: worker tile -> AI chip -> officer tile, morphing on facesCue, voice wave on voicesCue,
//            `tool` pill.
//   call     call window (`callTitle`) with the officer tile and a small "Really" inset of the worker; `target` pill
//            (targetCue); `as1` / `as2` pills (as1Cue / as2Cue); a dashed link from the worker to a worried person with a
//            phone; `demand` bubble (demandCue).
//   numbers  `arrested` counter with N grey figures (arrestCue); `rescued` grid of M figures lighting up (rescueCue),
//            then the first `groupA.n` turn accent with `groupA.text` (aCue) and the rest with `groupB.text` (bCue).
//   workers  A: a job seeker with a phone + an offer card (`job`, jobCue) + `say` pill; B (passportCue): ID booklets
//            drop into a box that locks; C (forcedCue): dark hub room, a quota board with red marks, a looming shadow,
//            `forced` pill (+ `forced2` on threatsCue).
//   caveat   case file with a `pending` stamp (not a verdict), gavel raised; `alleg` / `notConv` pills (allegCue /
//            convCue); `charges` pill (chargesCue); two towers linked by a dashed line + globe: `left`, `right` pills
//            (leftCue / rightCue).
// fit (0.88): uniform scale of everything after the background around (487, 1030), so text stays in x 60-915 under
// the template zoom.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, roundRect, rgba } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).split('#'); const v = info.timeOf(m[0], m[1] ? +m[1] : 0);
    return v == null ? d : v;
  };
  const RED = '#ff6b5e', NAVY = '#2f437e', NAVYD = '#1d2540';
  const mode = P.mode || 'hook';
  const fit = P.fit == null ? 0.88 : P.fit;

  // ------------------------------------------------------------ helpers
  function pill(x, y, text, k, o = {}) {
    if (k <= 0 || !text) return;
    const size = o.size || 28;
    ctx.save(); ctx.font = H.font('ui', size);
    const w = ctx.measureText(text).width + size * 1.5, h = size * 1.8;
    ctx.translate(x, y); const s = Math.min(1.05, k); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2);
    roundRect(ctx, -w / 2, -h / 2, w, h, h / 2);
    ctx.fillStyle = o.bg || (o.accent ? ACC : o.red ? RED : 'rgba(10,12,24,0.92)'); ctx.fill();
    if (!o.accent && !o.red && !o.bg) { ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.55); ctx.stroke(); }
    ctx.fillStyle = o.accent ? '#141829' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 1);
    ctx.restore();
  }
  function tag(x, y, text, k, size = 40, rot = -0.1) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = Math.min(1.08, k); ctx.scale(s, s);
    ctx.font = H.font('display', size);
    const w = ctx.measureText(text).width + size;
    roundRect(ctx, -w / 2, -size * 0.8, w, size * 1.6, 12); ctx.fillStyle = RED; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
    ctx.restore();
  }
  // overlay a generic peaked cap + plain dot on a kit person (feet at x, fy, scale s; sit = seated pose)
  function cap(x, fy, s, sit, flip) {
    const headY = (sit ? -78 : -104) - 64 - 44 + Math.sin(t * 1.6 + 9) * 1.2;
    ctx.save(); ctx.translate(x, fy); ctx.scale(s, s); if (flip) ctx.scale(-1, 1);
    roundRect(ctx, -36, headY - 50, 72, 30, 10); ctx.fillStyle = NAVYD; ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, headY - 21, 32, 7, 0, 0, Math.PI * 2); ctx.fillStyle = '#11162a'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, headY - 36, 6, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
    ctx.restore();
  }
  function headset(x, fy, s, sit) {
    const headY = (sit ? -78 : -104) - 64 - 44 + Math.sin(t * 1.6 + 5) * 1.2;
    ctx.save(); ctx.translate(x, fy); ctx.scale(s, s);
    ctx.lineWidth = 6; ctx.strokeStyle = '#1a1d2e'; ctx.beginPath(); ctx.arc(0, headY, 38, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    roundRect(ctx, -44, headY - 8, 12, 24, 5); ctx.fillStyle = '#1a1d2e'; ctx.fill();
    roundRect(ctx, 32, headY - 8, 12, 24, 5); ctx.fill();
    ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(38, headY + 14); ctx.quadraticCurveTo(34, headY + 34, 12, headY + 30); ctx.stroke();
    ctx.restore();
  }
  const OFFICER = { shirt: NAVY, pants: NAVYD, hairStyle: 'short', hair: 0, skin: 1, seed: 9, mood: 'angry' };
  const WORKER = { shirt: 4, hairStyle: 'short', hair: 4, skin: 2, seed: 5, mood: 'worried' };
  function officer(x, fy, s, o = {}) { K.drawPerson(ctx, x, fy, s, Object.assign({ t }, OFFICER, o)); cap(x, fy, s, (o.pose || '').startsWith('sit'), o.flip); }
  function worker(x, fy, s, o = {}) { K.drawPerson(ctx, x, fy, s, Object.assign({ t }, WORKER, o)); headset(x, fy, s, (o.pose || '').startsWith('sit')); }
  // video tile: head-and-shoulders; who = 'officer' | 'worker'; g (0..1) = glitch that lets the other face flicker through
  function tile(T, who, g, talk, bg, cxFrac) {
    ctx.save(); roundRect(ctx, T.x, T.y, T.w, T.h, 12); ctx.clip();
    const grd = ctx.createLinearGradient(T.x, T.y, T.x, T.y + T.h);
    grd.addColorStop(0, bg ? bg[0] : '#3a4a80'); grd.addColorStop(1, bg ? bg[1] : '#1b2140');
    ctx.fillStyle = grd; ctx.fillRect(T.x, T.y, T.w, T.h);
    // generic office wall stripes behind the "officer" (no flags, no seals)
    if (who === 'officer') { ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 6; i++) ctx.fillRect(T.x + i * T.w / 6, T.y, T.w / 12, T.h); }
    const s = T.h / 150, cx = T.x + T.w * (cxFrac || 0.5), fy = T.y + T.h * 0.5 + 212 * s;
    const drawWho = (w, dx) => (w === 'officer' ? officer(cx + dx, fy, s, { talk }) : worker(cx + dx, fy, s, { talk, mood: 'worried' }));
    if (g <= 0) drawWho(who, 0);
    else {
      const n = 7, sh = T.h / n, other = who === 'officer' ? 'worker' : 'officer';
      for (let i = 0; i < n; i++) {
        const fl = H.hash(i, Math.floor(t * 14));
        const dx = (fl - 0.5) * 70 * g;
        ctx.save(); ctx.beginPath(); ctx.rect(T.x, T.y + i * sh, T.w, sh + 1); ctx.clip();
        drawWho(fl < 0.45 * g ? other : who, dx);
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const y = T.y + H.hash(i, Math.floor(t * 12) + 5) * T.h, hh = 6 + 16 * H.hash(i, 8);
        ctx.fillStyle = i % 2 ? 'rgba(255,60,90,0.4)' : 'rgba(60,200,255,0.4)';
        ctx.fillRect(T.x, y, T.w, hh * g);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
  }
  function windowFrame(W, title, k = 1) {
    ctx.save(); ctx.globalAlpha = k;
    roundRect(ctx, W.x, W.y, W.w, W.h, 22); ctx.fillStyle = '#161a2c'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(W.x + 30, W.y + 26, 9, 0, Math.PI * 2); ctx.fillStyle = rgba(RED, 0.65 + 0.35 * Math.sin(t * 5)); ctx.fill();
    ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(title, W.x + 52, W.y + 27);
    ctx.restore();
  }
  function bubble(x, y, text, k, o = {}) {
    if (k <= 0) return;
    K.drawSpeechBubble(ctx, x, y, 1, Object.assign({ text, size: o.size || 30, maxW: o.maxW || 330, tail: o.tail || 'left', pop: Math.min(1.05, k) }, o));
  }
  function passport(x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    roundRect(ctx, -34, -46, 68, 92, 8); ctx.fillStyle = '#2c4c8a'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#1b2f5a'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -6, 15, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(-20, 22, 40, 5);
    ctx.restore();
  }
  function fitBegin() { ctx.save(); ctx.translate(487, 1030); ctx.scale(fit, fit); ctx.translate(-487, -1030); }

  // ------------------------------------------------------------ modes
  if (mode === 'hook') {
    const tG = at(P.glitchCue, 1.15), tFake = at(P.fakeCue, 1.45);
    K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 690 }, { t: D, zoom: 1.07, x: 487, y: 670 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: true });
    fitBegin();
    const W = { x: 110, y: 410, w: 760, h: 420 };
    windowFrame(W, P.callTitle || 'Video call · LIVE');
    const T = { x: W.x + 12, y: W.y + 54, w: W.w - 24, h: W.h - 66 };
    const g = t > tG ? clamp((t - tG) / 0.25) * (0.55 + 0.45 * Math.abs(Math.sin(t * 7))) * (1 - 0.6 * smooth((t - tG - 1.2) / 0.5)) : 0;
    tile(T, 'officer', g, clamp(info.env * 1.2), null, 0.38);
    // self inset
    const S = { x: W.x + W.w - 190, y: W.y + W.h - 150, w: 170, h: 130 };
    ctx.save(); roundRect(ctx, S.x, S.y, S.w, S.h, 12); ctx.clip();
    ctx.fillStyle = '#3d3352'; ctx.fillRect(S.x, S.y, S.w, S.h);
    const ss = S.h / 150; K.drawPerson(ctx, S.x + S.w / 2, S.y + S.h * 0.5 + 212 * ss, ss, { t, skin: 0, hair: 2, hairStyle: 'long', shirt: 2, mood: t > tFake ? 'shocked' : 'worried', seed: 3 });
    ctx.restore();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; roundRect(ctx, S.x, S.y, S.w, S.h, 12); ctx.stroke();
    tag(W.x + W.w * 0.38, W.y + 140, P.fake || 'DEEPFAKE', K.popIn(t, tFake, 0.35), 46);
    // victim at the desk
    const fy = 1040;
    K.drawPerson(ctx, 250, fy, 1.45, { t, pose: 'sit-laptop', mood: t > tFake ? 'shocked' : 'worried', skin: 0, hair: 2, hairStyle: 'long', shirt: 2, seed: 3, look: 0.3 });
    K.drawDesk(ctx, 330, fy, 1.25);
    K.drawLaptop(ctx, 390, fy - 110 * 1.25 + 2, 0.6, { t, screen: 'chat', shadow: false });
    bubble(640, 610, P.demand || 'Pay now, or else.', K.popIn(t, 0.0, 0.3), { tail: 'left', size: 36, maxW: 280 });
    ctx.restore();
    return;
  }

  if (mode === 'raid') {
    const tWhen = at(P.whenCue || 'last', D * 0.1) - 0.15, tPlace = at(P.placeCue || 'philippines', D * 0.17) - 0.1;
    const tAg = at(P.agentsCue || 'agents', D * 0.25) - 0.3, tRaid = at(P.raidCue || 'raided', D * 0.33) - 0.05;
    const tHub = at(P.hubCue || 'scam', D * 0.4) - 0.1, tIn = at(P.insideCue || 'inside', D * 0.58) - 0.35;
    const tComp = at(P.computersCue || 'computers', D * 0.7) - 0.2, tFace = at(P.facesCue || 'faces', D * 0.85) - 0.15;
    const tVoice = at(P.voicesCue || 'voices', D * 0.92) - 0.1;
    const inside = smooth((t - tIn) / 0.45);
    if (inside < 1) {
      ctx.save();
      K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 730 }, { t: tIn, zoom: 1.06, x: 560, y: 760 }]);
      const city = K.world.city(ctx, { t, time: 'night', groundY: 1010 });
      fitBegin();
      const gy = 1010;
      // the house: two storeys, barred windows, a gate
      const hx = 470, hw = 400, hy = 600;
      roundRect(ctx, hx, hy, hw, gy - hy, 6); ctx.fillStyle = '#3c3f58'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(hx - 20, hy); ctx.lineTo(hx + hw / 2, hy - 90); ctx.lineTo(hx + hw + 20, hy); ctx.closePath(); ctx.fillStyle = '#2a2c40'; ctx.fill();
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
        const wx = hx + 40 + c * 120, wy = hy + 40 + r * 150;
        if (r === 1 && c === 1) continue;
        roundRect(ctx, wx, wy, 80, 90, 6); ctx.fillStyle = rgba('#ffd98a', 0.35 + 0.25 * H.hash(r, c)); ctx.fill();
        ctx.fillStyle = '#23253a'; for (let b = 1; b < 4; b++) ctx.fillRect(wx + b * 20 - 2, wy, 4, 90);
      }
      // door
      const doorX = hx + hw / 2 - 50, doorY = gy - 170;
      const open = smooth((t - tRaid) / 0.25);
      ctx.fillStyle = rgba('#ffe7a8', 0.9 * open); ctx.fillRect(doorX, doorY, 100, 170);
      ctx.save(); ctx.translate(doorX, doorY); ctx.scale(1 - 0.75 * open, 1);
      roundRect(ctx, 0, 0, 100, 170, 4); ctx.fillStyle = '#5a3f33'; ctx.fill(); ctx.restore();
      // gate bars in front (left part)
      ctx.fillStyle = '#1b1d2c'; ctx.fillRect(hx - 30, gy - 130, 210, 10);
      for (let b = 0; b < 8; b++) ctx.fillRect(hx - 30 + b * 28, gy - 130, 6, 130);
      // agents walk in from the left with torches
      for (let i = 0; i < 3; i++) {
        const st = tAg + i * 0.25, walkT = clamp((t - st) / 1.6);
        if (t < st) continue;
        const x = -60 + (330 + i * 70) * H.easeOutCubic(walkT);
        const walking = walkT < 1;
        K.drawPerson(ctx, x, gy + 10, 1.25, { t, walk: walking ? t : undefined, shirt: '#22283f', pants: '#161a2a', skin: [1, 3, 2][i], hair: 0, hairStyle: 'short', mood: 'neutral', seed: 20 + i });
        // vest stripe + torch beam
        ctx.save(); ctx.translate(x, gy + 10); ctx.scale(1.25, 1.25);
        ctx.fillStyle = ACC; ctx.fillRect(-26, -150, 52, 7);
        ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const bx = x + 40, by = gy - 160;
        const g = ctx.createLinearGradient(bx, by, bx + 260, by - 40); g.addColorStop(0, 'rgba(255,240,190,0.35)'); g.addColorStop(1, 'rgba(255,240,190,0)');
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + 280, by - 110 + 20 * Math.sin(t * 1.3 + i)); ctx.lineTo(bx + 280, by + 10 + 20 * Math.sin(t * 1.3 + i)); ctx.closePath();
        ctx.fillStyle = g; ctx.fill(); ctx.restore();
      }
      if (t > tRaid) K.cameraShake(ctx, t, tRaid, 0.3, 6);
      pill(300, 450, P.when || 'Last week', K.popIn(t, tWhen, 0.4), { accent: true });
      pill(600, 450, P.place || 'City, Country', K.popIn(t, tPlace, 0.4));
      tag(670, 700, P.hub || 'SUSPECTED SCAM HUB', K.popIn(t, tHub, 0.35), 34, -0.06);
      ctx.restore();
      ctx.restore();
    }
    if (inside > 0) {
      ctx.save(); ctx.globalAlpha = inside;
      K.camera(ctx, t, [{ t: tIn, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 715 }]);
      K.world.office(ctx, { t, time: 'night' });
      fitBegin();
      // rows of small desks with workers (back)
      for (let i = 0; i < 4; i++) {
        const x = 150 + i * 230;
        worker(x, 1020, 1.0, { pose: 'sit-laptop', seed: 30 + i, skin: (i * 2) % 5, shirt: (i + 1) % 5, typing: 1 });
        K.drawDesk(ctx, x + 50, 1020, 0.85);
        K.drawLaptop(ctx, x + 80, 1020 - 110 * 0.85 + 2, 0.42, { t: t + i, screen: 'chat', shadow: false });
      }
      // big monitor: the face changer
      const kM = K.popIn(t, tComp, 0.45);
      if (kM > 0) {
        ctx.save(); ctx.translate(487, 640); const s = Math.min(1.03, kM); ctx.scale(s, s); ctx.translate(-487, -640);
        const M = { x: 105, y: 420, w: 765, h: 400 };
        roundRect(ctx, M.x, M.y, M.w, M.h, 22); ctx.fillStyle = '#10131f'; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
        const A = { x: M.x + 30, y: M.y + 40, w: 250, h: 230 }, B = { x: M.x + M.w - 280, y: M.y + 40, w: 250, h: 230 };
        tile(A, 'worker', 0, 0, ['#4a3a5c', '#241b30']);
        const morph = smooth((t - tFace) / 0.6);
        if (morph < 1) tile(B, 'worker', t > tFace ? 0.9 : 0, 0, ['#3a4a80', '#1b2140']);
        if (morph > 0) { ctx.save(); ctx.globalAlpha = morph; tile(B, 'officer', 0, clamp(info.env), ['#3a4a80', '#1b2140']); ctx.restore(); }
        // AI chip in the middle + arrows
        const cx = M.x + M.w / 2, cy = A.y + A.h / 2;
        roundRect(ctx, cx - 60, cy - 50, 120, 100, 18); ctx.fillStyle = ACC; ctx.fill();
        ctx.font = H.font('display', 40); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AI', cx, cy + 2);
        ctx.strokeStyle = rgba(ACC, 0.8); ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 40;
        ctx.beginPath(); ctx.moveTo(A.x + A.w + 6, cy); ctx.lineTo(cx - 66, cy); ctx.moveTo(cx + 66, cy); ctx.lineTo(B.x - 6, cy); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fillText(P.inLabel || 'Real face', A.x + A.w / 2, A.y + A.h + 30);
        ctx.fillText(P.outLabel || 'On the call', B.x + B.w / 2, B.y + B.h + 30);
        // voice wave
        const kv = smooth((t - tVoice) / 0.3);
        const wy = M.y + M.h - 50;
        ctx.strokeStyle = kv > 0 ? ACC : 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const x = M.x + 60 + i * (M.w - 120) / 60;
          const a = (8 + 26 * kv) * Math.sin(i * 0.7 + t * 9) * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.23 + t * 2)));
          i ? ctx.lineTo(x, wy + a) : ctx.moveTo(x, wy + a);
        }
        ctx.stroke();
        ctx.restore();
      }
      pill(487, 880, P.tool || 'AI that changes faces and voices', K.popIn(t, tFace - 0.2, 0.4), { accent: true, size: 30 });
      ctx.restore();
      ctx.restore();
    }
    return;
  }

  if (mode === 'call') {
    const tTarget = at(P.targetCue || 'americans', D * 0.1) - 0.2, tA1 = at(P.as1Cue || 'officials', D * 0.4) - 0.15;
    const tA2 = at(P.as2Cue || 'washington', D * 0.5) - 0.15, tVid = at(P.videoCue || 'video', D * 0.6) - 0.2;
    const tDem = at(P.demandCue || 'pay', D * 0.8) - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: false });
    fitBegin();
    // call window across the top
    const W = { x: 110, y: 400, w: 760, h: 380 };
    windowFrame(W, P.callTitle || 'Video call · "Officer"');
    const T = { x: W.x + 12, y: W.y + 54, w: W.w - 24, h: W.h - 66 };
    tile(T, 'officer', 0, t > tDem - 0.2 ? clamp(info.env * 1.3) : 0.3 * clamp(info.env), null, 0.42);
    // "really" inset: the worker behind it
    const R = { x: W.x + 24, y: W.y + W.h - 150, w: 170, h: 130 };
    const kR = K.popIn(t, tVid, 0.4);
    if (kR > 0) {
      ctx.save(); ctx.globalAlpha = clamp(kR);
      tile(R, 'worker', 0, 0, ['#4a3a5c', '#241b30']);
      ctx.lineWidth = 4; ctx.strokeStyle = RED; roundRect(ctx, R.x, R.y, R.w, R.h, 12); ctx.stroke();
      ctx.restore();
      pill(R.x + R.w / 2, R.y - 26, P.really || 'Really', kR, { red: true, size: 24 });
    }
    // as-pills on the window
    pill(W.x + W.w - 175, W.y + 110, P.as1 || 'Posed as officials', K.popIn(t, tA1, 0.4), { accent: true, size: 28 });
    pill(W.x + W.w - 175, W.y + 180, P.as2 || '... and local police', K.popIn(t, tA2, 0.4), { size: 28 });
    // below: worker at a desk (left) -> dashed link -> target with a phone (right)
    const fy = 1040;
    worker(230, fy, 1.3, { pose: 'sit-laptop', mood: 'neutral', talk: clamp(info.env) * 0.6, typing: 1 });
    K.drawDesk(ctx, 300, fy, 1.05);
    K.drawLaptop(ctx, 340, fy - 110 * 1.05 + 2, 0.5, { t, screen: 'chat', shadow: false });
    const worried = t > tDem;
    K.drawPerson(ctx, 720, fy, 1.4, { t, pose: 'phone', mood: worried ? 'shocked' : 'worried', skin: 0, hair: 2, hairStyle: 'long', shirt: 2, seed: 3, flip: true });
    const kL = smooth((t - tTarget) / 0.6);
    if (kL > 0) {
      ctx.save(); ctx.strokeStyle = rgba(ACC, 0.75); ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 50;
      const pts = K.motion.bezier(380, 870, 470, 800, 560, 800, 650, 850, 24);
      K.motion.pathDraw(ctx, pts, kL); ctx.setLineDash([]); ctx.restore();
    }
    pill(630, 815, P.target || 'Targets: overseas victims', K.popIn(t, tTarget, 0.4), { size: 26 });
    bubble(640, 765, P.demand || 'Pay up, or the authorities will come for you.', K.popIn(t, tDem, 0.35), { tail: 'left', size: 28, maxW: 300 });
    ctx.restore();
    return;
  }

  if (mode === 'numbers') {
    const tArr = at(P.arrestCue || 'arrested', D * 0.05) - 0.1, tSix = at(P.sixCue || 'six', D * 0.1) - 0.1;
    const tRes = at(P.rescueCue || 'rescued', D * 0.4) - 0.1, tNum = at(P.numCue || 'twenty-two', D * 0.5) - 0.1;
    const tA = at(P.aCue || 'fourteen', D * 0.65) - 0.15, tB = at(P.bCue || 'eight', D * 0.8) - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    K.world.city(ctx, { t, time: 'night', groundY: 1060 });
    ctx.fillStyle = 'rgba(8,10,22,0.55)'; ctx.fillRect(0, 0, 1080, 1920);
    fitBegin();
    const nArr = P.arrestedN == null ? 6 : P.arrestedN, nRes = P.rescuedN == null ? 22 : P.rescuedN;
    const nA = (P.groupA && P.groupA.n) != null ? P.groupA.n : 14;
    // panel 1: arrested
    const kP1 = K.popIn(t, tArr, 0.45);
    if (kP1 > 0) {
      ctx.save(); ctx.translate(487, 500); ctx.scale(Math.min(1.03, kP1), Math.min(1.03, kP1)); ctx.translate(-487, -500);
      roundRect(ctx, 105, 400, 765, 210, 26); ctx.fillStyle = 'rgba(16,18,32,0.94)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
      const shown = Math.round(nArr * clamp((t - tSix) / 0.9));
      ctx.font = H.font('display', 110); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(t > tSix ? Math.max(1, shown) : 0), 215, 495);
      ctx.font = H.font('ui', 30); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText(P.arrested || 'arrested', 215, 570);
      for (let i = 0; i < nArr; i++) {
        const k = K.popIn(t, tSix + i * 0.13, 0.3);
        if (k <= 0) continue;
        const x = 360 + i * 85, y = 590;
        ctx.save(); ctx.globalAlpha = clamp(k);
        K.drawPerson(ctx, x, y, 0.62, { t, shirt: '#59607a', pants: '#2c3044', skin: (i * 3) % 5, hair: 0, hairStyle: i % 3 ? 'short' : 'none', mood: 'neutral', seed: 40 + i });
        ctx.restore();
      }
      ctx.restore();
    }
    pill(640, 362, P.who || 'Suspects detained', K.popIn(t, tSix + 0.3, 0.4), { size: 26 });
    // panel 2: rescued grid
    const kP2 = K.popIn(t, tRes, 0.45);
    if (kP2 > 0) {
      ctx.save(); ctx.translate(487, 800); ctx.scale(Math.min(1.03, kP2), Math.min(1.03, kP2)); ctx.translate(-487, -800);
      roundRect(ctx, 105, 650, 765, 380, 26); ctx.fillStyle = 'rgba(16,18,32,0.94)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.6); ctx.stroke();
      const cnt = Math.round(nRes * clamp((t - tNum) / 1.0));
      ctx.font = H.font('display', 110); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(cnt), 215, 760);
      ctx.font = H.font('ui', 30); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillText(P.rescued || 'rescued', 215, 835);
      // grid 11 x 2
      for (let i = 0; i < nRes; i++) {
        const c = i % 11, r = (i / 11) | 0;
        const x = 365 + c * 45, y = 760 + r * 95;
        const lit = t > tNum + i * 0.045;
        const col = !lit ? 'rgba(255,255,255,0.14)' : t > tA && i < nA ? ACC : t > tB && i >= nA ? '#7fd4ff' : '#ffffff';
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(x, y - 52, 13, 0, Math.PI * 2); ctx.fill();
        roundRect(ctx, x - 16, y - 34, 32, 44, 12); ctx.fill();
      }
      ctx.restore();
    }
    // legend
    const kA = K.popIn(t, tA, 0.4), kB = K.popIn(t, tB, 0.4);
    if (kA > 0) { pill(300, 935, (P.groupA && P.groupA.text) || 'Group A', kA, { accent: true, size: 28 }); }
    if (kB > 0) { pill(615, 935, (P.groupB && P.groupB.text) || 'Group B', kB, { bg: '#2a6f93', size: 26 }); }
    const kC = K.popIn(t, at(P.countriesCue || 'african', D * 0.88), 0.4);
    if (kC > 0) {
      ctx.save(); ctx.globalAlpha = clamp(kC); ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'center';
      ctx.fillText(P.countries || 'Several countries', 615, 995); ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (mode === 'workers') {
    const tSay = at(P.sayCue || 'workers', D * 0.06) - 0.2, tJob = at(P.jobCue || 'call', D * 0.2) - 0.3;
    const tPass = at(P.passportCue || 'passports', D * 0.38) - 0.25, tTaken = at(P.takenCue || 'taken', D * 0.45) - 0.05;
    const tForced = at(P.forcedCue || 'forced', D * 0.67) - 0.5, tThreat = at(P.threatsCue || 'threats', D * 0.8) - 0.1;
    const dark = smooth((t - tForced) / 0.5);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tForced, zoom: 1.03, x: 487, y: 730 }, { t: D, zoom: 1.07, x: 487, y: 740 }]);
    if (dark < 1) {
      K.world.city(ctx, { t, time: 'dusk', groundY: 1040 });
    }
    if (dark > 0) {
      ctx.save(); ctx.globalAlpha = dark; K.world.office(ctx, { t, time: 'night' }); ctx.fillStyle = 'rgba(30,8,14,0.35)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    }
    fitBegin();
    if (dark < 1) {
      ctx.save(); ctx.globalAlpha = 1 - dark;
      // job seeker with a phone, offer card
      K.drawPerson(ctx, 250, 1040, 1.5, { t, pose: 'phone', mood: t < tPass ? 'happy' : 'worried', skin: 4, hair: 0, hairStyle: 'short', shirt: 1, seed: 8 });
      const kJ = K.popIn(t, tJob, 0.45);
      if (kJ > 0) {
        ctx.save(); ctx.translate(620, 560); const s = Math.min(1.04, kJ); ctx.scale(s, s);
        roundRect(ctx, -230, -130, 460, 260, 26); ctx.fillStyle = '#f4f6fb'; ctx.fill();
        ctx.save(); roundRect(ctx, -230, -130, 460, 260, 26); ctx.clip(); ctx.fillStyle = ACC; ctx.fillRect(-230, -130, 460, 64); ctx.restore();
        ctx.font = H.font('ui', 26); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(P.jobHead || 'JOB OFFER', 0, -97);
        ctx.font = H.font('display', 44); ctx.fillText(P.job || 'Call center job', 0, -10);
        ctx.fillStyle = '#c9cfe0'; roundRect(ctx, -170, 45, 340, 14, 7); ctx.fill(); roundRect(ctx, -120, 75, 240, 14, 7); ctx.fill();
        ctx.restore();
      }
      pill(620, 760, P.say || 'Some workers say', K.popIn(t, tSay, 0.4), { size: 26 });
      // passports drop into a box that locks
      const bx = 620, by = 1020;
      const kBox = K.popIn(t, tPass - 0.1, 0.4);
      if (kBox > 0) {
        ctx.save(); ctx.translate(bx, by); ctx.scale(Math.min(1.03, kBox), Math.min(1.03, kBox));
        for (let i = 0; i < 3; i++) {
          const st = tPass + i * 0.18, u = clamp((t - st) / 0.55);
          if (t < st) continue;
          const y = -330 + 250 * H.easeInOutCubic(u);
          if (u < 1) passport(-60 + i * 60, y, 1.0, (i - 1) * 0.3 * (1 - u));
        }
        roundRect(ctx, -150, -120, 300, 120, 14); ctx.fillStyle = '#4b4f6b'; ctx.fill();
        roundRect(ctx, -160, -132, 320, 26, 10); ctx.fillStyle = '#5c617f'; ctx.fill();
        ctx.restore();
        if (t > tTaken - 0.2) K.drawLock(ctx, bx, by - 20, 0.8, { open: 1 - smooth((t - tTaken) / 0.3), shadow: false });
        pill(bx, by - 175, P.taken || 'IDs taken', K.popIn(t, tTaken, 0.4), { red: true, size: 28 });
      }
      ctx.restore();
    }
    if (dark > 0) {
      ctx.save(); ctx.globalAlpha = dark;
      // quota board
      ctx.save(); ctx.translate(487, 520);
      roundRect(ctx, -330, -110, 660, 220, 20); ctx.fillStyle = '#f0f2f8'; ctx.fill();
      ctx.font = H.font('display', 40); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.board || 'QUOTA', -300, -68);
      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = '#c9cfe0'; roundRect(ctx, -300, -15 + r * 48, 300, 16, 8); ctx.fill();
        const k = smooth((t - tForced - 0.3 - r * 0.35) / 0.3);
        if (k > 0) {
          ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round';
          const cx = 120 + r * 50, cy = -7 + r * 48, d = 18 * k;
          ctx.beginPath(); ctx.moveTo(cx - d, cy - d); ctx.lineTo(cx + d, cy + d); ctx.moveTo(cx + d, cy - d); ctx.lineTo(cx - d, cy + d); ctx.stroke();
        }
      }
      ctx.restore();
      // looming shadow + worried worker
      const sh = smooth((t - tThreat) / 0.6);
      ctx.save(); ctx.globalAlpha = 0.75 * sh;
      ctx.fillStyle = '#05060c';
      ctx.beginPath(); ctx.arc(760, 760, 60, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, 670, 820, 180, 230, 60); ctx.fill();
      ctx.restore();
      worker(340, 1040, 1.3, { pose: 'sit-laptop', mood: 'worried', typing: 1.5, seed: 12 });
      K.drawDesk(ctx, 420, 1040, 1.1);
      K.drawLaptop(ctx, 465, 1040 - 110 * 1.1 + 2, 0.5, { t, screen: 'chat', shadow: false });
      pill(487, 672, P.forced || 'Police: forced to run the scams', K.popIn(t, tForced + 0.3, 0.4), { red: true, size: 30 });
      pill(487, 734, P.forced2 || 'through threats and violence', K.popIn(t, tThreat, 0.4), { size: 28 });
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (mode === 'caveat') {
    const tAl = at(P.allegCue || 'allegations', D * 0.08) - 0.25, tConv = at(P.convCue || 'convicted', D * 0.26) - 0.2;
    const tCh = at(P.chargesCue || 'anti-trafficking', D * 0.45) - 0.2, tL = at(P.leftCue || 'nbi', D * 0.63) - 0.3;
    const tR = at(P.rightCue || 'fbi', D * 0.77) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: false });
    fitBegin();
    // phase A: case file + raised gavel (no verdict)
    const toLink = smooth((t - tL) / 0.5);
    ctx.save(); ctx.globalAlpha = 1 - toLink;
    K.drawDesk(ctx, 487, 1040, 2.0);
    K.drawDocument(ctx, 340, 822, 1.4, { lines: 6, sign: 0, shadow: false });
    K.drawGavel(ctx, 640, 822, 1.3, { hit: 0.15 * Math.abs(Math.sin(t * 1.4)) });
    ctx.restore();
    tag(340, 690, P.alleg || 'ALLEGATIONS', K.popIn(t, tAl, 0.35) * (1 - toLink), 40, -0.08);
    pill(640, 610, P.notConv || 'Nobody convicted', K.popIn(t, tConv, 0.4) * (1 - toLink), { accent: true, size: 30 });
    pill(487, 470, P.charges || 'Possible charges', K.popIn(t, tCh, 0.4), { size: 28 });
    // phase B: two towers linked
    if (toLink > 0) {
      ctx.save(); ctx.globalAlpha = toLink;
      K.drawBuilding(ctx, 230, 1040, 0.85, { t, lit: 0.8, floors: 6 });
      K.drawBuilding(ctx, 745, 1040, 0.85, { t, lit: 0.8, floors: 6, color: '#4a5a8c' });
      K.drawGlobe(ctx, 487, 1020, 0.95, { t, arcs: 2, progress: 1 });
      const kLn = smooth((t - tR) / 0.8);
      ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -t * 60;
      K.motion.pathDraw(ctx, K.motion.bezier(290, 700, 400, 600, 580, 600, 690, 700, 30), kLn); ctx.setLineDash([]);
      ctx.restore();
      pill(230, 590, P.left || 'POLICE', K.popIn(t, tL + 0.3, 0.4), { accent: true, size: 30 });
      pill(700, 560, P.right || 'Partner agencies', K.popIn(t, tR, 0.4), { size: 28 });
    }
    ctx.restore();
    return;
  }
}
