// Scene "atc-room" (full frame, 1 beat per mode). A generic air-traffic control room at night: a wide wall display
// (abstract airspace: faint grid, sector lines, a storm cell, cartoon plane glyphs gliding with data tags), a desk
// with a cartoon controller in a headset and an "AI suggestions" monitor (the kit robot's lime eyes + a route card
// with ACCEPT / REJECT buttons). No logos, no real map, no real people.
// Modes:
//  hook  - cold open: dashed AI-suggested routes draw across the display one after another, the monitor counts new
//          route cards, the controller looks back and forth and "?" bubbles pop. Peaks inside ~2 s.
//  push  - a suggested route runs through the storm; on noCue the controller hits REJECT (route greys, "can say no"
//          pill); on pushCue a cartoon manager walks in and points, ACCEPT pulses, the route re-lights (pill
//          `pushLabel`); on weatherCue the storm flares and the route's segment inside it flashes red (pill).
//  risk  - on apartCue separation rings appear around the planes (pill); on extraCue corrected route cards pile up
//          on the desk with red marks (pill); on riskCue two planes converge, rings turn red and pulse, warning
//          sign + pill `riskLabel`. Ends settled (planes stop short of each other).
// params: mode, tool ("AI SUGGESTIONS"), hookLabel ("AI-suggested routes"), noLabel ("Controllers can say no"),
//         pushLabel ("Pushed to accept"), weatherLabel ("Even through bad weather"), apartLabel ("Controllers keep
//         planes apart"), extraLabel ("Extra work"), riskLabel ("Higher midair risk"); attribute claims in the labels
//         (e.g. "He says: ...") when they are one person's allegations.
//         cues: noCue, pushCue, weatherCue, apartCue, extraCue, riskCue (narration words or seconds)
// Fits: air traffic control, dispatch / control rooms where an AI suggests and humans approve, "pushed to accept
//       the AI's answer" beats, safety-risk warnings.
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const mode = P.mode || 'hook';
  const at = (w, d) => { if (typeof w === 'number') return w; if (!w) return d; const [word, n] = String(w).split('#'); const v = info.timeOf(word, n ? +n : 0); return v == null ? d : v; };
  const rr = (x, y, w, h, r, c) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  const RED = '#ff5a4e', ORANGE = '#ffae3b';

  const tNo = at(P.noCue, D * 0.2) - 0.15, tPush = at(P.pushCue, D * 0.45) - 0.4, tWx = at(P.weatherCue, D * 0.85) - 0.3;
  const tApart = at(P.apartCue, D * 0.22) - 0.3, tExtra = at(P.extraCue, D * 0.5) - 0.3, tRisk = at(P.riskCue, D * 0.72) - 0.3;

  ctx.save();
  if (mode === 'hook') K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 690 }]);
  else if (mode === 'risk') K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tRisk, zoom: 1.0, x: 487, y: 725 }, { t: tRisk + 1.2, zoom: 1.05, x: 487, y: 680 }, { t: D, zoom: 1.06, x: 487, y: 675 }]);
  else K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 730 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);

  // ---- room ----
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0c1130'); g.addColorStop(0.5, '#141a40'); g.addColorStop(1, '#070915');
  ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 8; i++) rr(-60 + i * 150, 330, 128, 640, 8, i % 2 ? '#161c48' : '#19204e');
  // ceiling strip lights
  for (let i = 0; i < 4; i++) { rr(110 + i * 210, 352, 150, 10, 5, 'rgba(180,200,255,0.35)'); K.glow(ctx, 185 + i * 210, 357, 60, '#9fb4ff', 0.08); }
  ctx.fillStyle = '#0d1024'; ctx.fillRect(-200, 1000, 1480, 1200);
  ctx.fillStyle = '#1b2046'; ctx.fillRect(-200, 1000, 1480, 6); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom

  // ---- wall display (abstract airspace) ----
  const SX = 95, SY = 425, SW = 785, SH = 285;
  rr(SX - 16, SY - 16, SW + 32, SH + 32, 18, '#070914');
  ctx.save(); roundRect(ctx, SX, SY, SW, SH, 10); ctx.clip();
  const sg = ctx.createLinearGradient(0, SY, 0, SY + SH); sg.addColorStop(0, '#04252b'); sg.addColorStop(1, '#03181f');
  ctx.fillStyle = sg; ctx.fillRect(SX, SY, SW, SH);
  ctx.strokeStyle = 'rgba(120,220,210,0.08)'; ctx.lineWidth = 1.5;
  for (let x = SX; x <= SX + SW; x += 56) { ctx.beginPath(); ctx.moveTo(x, SY); ctx.lineTo(x, SY + SH); ctx.stroke(); }
  for (let y = SY; y <= SY + SH; y += 56) { ctx.beginPath(); ctx.moveTo(SX, y); ctx.lineTo(SX + SW, y); ctx.stroke(); }
  // sector boundaries
  ctx.strokeStyle = 'rgba(140,230,220,0.22)'; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.moveTo(SX + 250, SY); ctx.lineTo(SX + 300, SY + 140); ctx.lineTo(SX + 230, SY + SH); ctx.moveTo(SX + 300, SY + 140); ctx.lineTo(SX + SW, SY + 120); ctx.stroke();
  ctx.setLineDash([]);
  // waypoints
  ctx.fillStyle = 'rgba(160,240,230,0.35)';
  for (const [u, v] of [[0.12, 0.3], [0.42, 0.75], [0.7, 0.22], [0.88, 0.7], [0.3, 0.12]]) { const x = SX + u * SW, y = SY + v * SH; ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 6, y + 5); ctx.lineTo(x - 6, y + 5); ctx.closePath(); ctx.fill(); }
  // storm cell
  const STX = SX + 0.56 * SW, STY = SY + 0.5 * SH;
  const wxFlare = mode === 'push' ? K.phase(t, tWx, tWx + 0.5) : 0;
  const breathe = 1 + 0.04 * Math.sin(t * 1.7) + 0.12 * wxFlare * (0.6 + 0.4 * Math.sin(t * 9));
  const blob = (r, c, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const ang = (i / 24) * TAU, rr2 = r * breathe * (1 + 0.16 * Math.sin(ang * 3 + 1.3) + 0.1 * Math.sin(ang * 5 + t * 0.6)); const x = STX + Math.cos(ang) * rr2 * 1.35, y = STY + Math.sin(ang) * rr2 * 0.9; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fill(); ctx.restore(); };
  blob(78, '#2f9d4a', 0.55); blob(52, '#e6c43a', 0.6); blob(26, '#e0483c', 0.7 + 0.3 * wxFlare);

  const planeAt = (x, y, ang, s, col) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = col;
    roundRect(ctx, -16, -4, 32, 8, 4); ctx.fill();                              // fuselage (nose at +x)
    ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-6, -17); ctx.lineTo(-11, -17); ctx.lineTo(-4, 0); ctx.lineTo(-11, 17); ctx.lineTo(-6, 17); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-17, -8); ctx.lineTo(-20, -8); ctx.lineTo(-17, 0); ctx.lineTo(-20, 8); ctx.lineTo(-17, 8); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  const tag = (x, y, i) => {
    ctx.strokeStyle = 'rgba(200,255,245,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x + 10, y - 10); ctx.lineTo(x + 26, y - 24); ctx.stroke();
    rr(x + 28, y - 40, 44, 7, 3, 'rgba(200,255,245,0.55)'); rr(x + 28, y - 29, 30 + (i % 3) * 6, 7, 3, 'rgba(200,255,245,0.35)');
  };
  // background traffic: straight tracks that loop
  const traffic = [[0.0, 0.2, 1.0, 0.35, 0.05, 0.0], [1.0, 0.85, 0.0, 0.62, 0.045, 0.4], [0.2, 1.0, 0.5, 0.0, 0.06, 0.7], [0.75, 0.0, 0.95, 1.0, 0.05, 0.2], [0.0, 0.7, 0.6, 1.0, 0.04, 0.55]];
  traffic.forEach(([u0, v0, u1, v1, sp, off], i) => {
    const k = (t * sp + off) % 1, x = SX + lerp(u0, u1, k) * SW, y = SY + lerp(v0, v1, k) * SH;
    const ang = Math.atan2((v1 - v0) * SH, (u1 - u0) * SW);
    for (let j = 1; j <= 4; j++) { const kk = k - j * 0.012; if (kk < 0) break; ctx.fillStyle = `rgba(200,255,245,${0.3 - j * 0.06})`; ctx.beginPath(); ctx.arc(SX + lerp(u0, u1, kk) * SW, SY + lerp(v0, v1, kk) * SH, 3, 0, TAU); ctx.fill(); }
    if (mode === 'risk') { const ra = K.phase(t, tApart + i * 0.12, tApart + 0.5 + i * 0.12); if (ra > 0) { ctx.strokeStyle = rgba(ACC, 0.7 * ra); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 30 * ra, 0, TAU); ctx.stroke(); } }
    planeAt(x, y, ang, 1.05, '#e9fffb'); tag(x, y, i);
  });

  // dashed suggested route with an arrowhead, drawn to progress p; col; dash animates
  const route = (pts, p, col, w = 5, dashMove = true) => {
    if (p <= 0) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.setLineDash([16, 12]); ctx.lineDashOffset = dashMove ? -t * 40 : 0;
    K.pathDraw(ctx, pts, p); ctx.setLineDash([]);
    const a = K.pathPoint(pts, clamp(p)), b = K.pathPoint(pts, clamp(p - 0.02));
    const ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
    ctx.fillStyle = col; ctx.translate(a[0], a[1]); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-8, -11); ctx.lineTo(-8, 11); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  const R1 = K.bezier(SX + 40, SY + 240, SX + 220, SY + 260, SX + 300, SY + 40, SX + 520, SY + 60, 40);
  const R2 = K.bezier(SX + 60, SY + 60, SX + 260, SY + 90, SX + 560, SY + 250, SX + 760, SY + 200, 40);
  const R3 = K.bezier(SX + 740, SY + 40, SX + 600, SY + 60, SX + 520, SY + 250, SX + 300, SY + 265, 40);
  const RS = K.bezier(SX + 60, SY + 150, SX + 260, SY + 150, SX + 380, SY + 140, SX + 760, SY + 150, 50); // through the storm
  let monitor = { title: 'NEW ROUTE', count: 0, state: 'idle', press: 0 };
  let controller = { mood: 'neutral', look: 0.3, pose: 'sit', typing: 0 };

  if (mode === 'hook') {
    const starts = [-0.5, 0.45, 1.05];
    [R1, R2, R3].forEach((pts, i) => route(pts, K.phase(t, starts[i], starts[i] + 0.9, H.easeInOutCubic), ACC));
    monitor.count = starts.filter((s) => t > s + 0.2).length;
    controller.look = Math.sin(t * 3.2) * 0.8;
    controller.mood = t > 1.3 ? 'shocked' : 'worried';
  } else if (mode === 'push') {
    const rejected = t > tNo && t < tPush + 0.6;
    const relit = K.phase(t, tPush + 0.5, tPush + 1.0);
    const col = rejected ? 'rgba(200,210,230,0.45)' : ACC;
    route(RS, 1, col, 5, !rejected);
    if (rejected) { const xk = K.popIn(t, tNo + 0.1, 0.35); const m = K.pathPoint(RS, 0.5); ctx.save(); ctx.translate(m[0], m[1] - 2); ctx.scale(xk, xk); ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -20); ctx.lineTo(20, 20); ctx.moveTo(20, -20); ctx.lineTo(-20, 20); ctx.stroke(); ctx.restore(); }
    void relit;
    if (t > tWx) { // red segment inside the storm
      const f = 0.55 + 0.45 * Math.sin((t - tWx) * 10);
      ctx.save(); ctx.globalAlpha = K.phase(t, tWx, tWx + 0.3) * f; ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round';
      const seg = RS.filter(([x]) => Math.abs(x - STX) < 95); ctx.beginPath(); seg.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
    }
    monitor.count = 1; monitor.state = t < tNo ? 'idle' : t < tPush + 0.6 ? 'reject' : 'accept'; monitor.press = t < tNo ? 0 : K.phase(t, tNo, tNo + 0.3);
    controller.mood = t < tNo ? 'neutral' : t < tPush ? 'neutral' : 'worried';
    controller.look = t < tPush ? 0.25 : 0.9;
    controller.pose = t > tNo - 0.2 && t < tNo + 0.6 ? 'sit-laptop' : 'sit';
  } else { // risk
    const conv = K.phase(t, tRisk - 0.4, D - 0.3, H.easeOutCubic);
    const A0 = [SX + 140, SY + 70], A1 = [SX + 368, SY + 128], B0 = [SX + 650, SY + 70], B1 = [SX + 498, SY + 128];
    const pa = [lerp(A0[0], A1[0], conv), lerp(A0[1], A1[1], conv)], pb = [lerp(B0[0], B1[0], conv), lerp(B0[1], B1[1], conv)];
    const ra = K.phase(t, tApart, tApart + 0.5), danger = K.phase(t, tRisk + 0.5, tRisk + 1.0);
    [[pa, Math.atan2(A1[1] - A0[1], A1[0] - A0[0])], [pb, Math.atan2(B1[1] - B0[1], B1[0] - B0[0])]].forEach(([p, ang]) => {
      if (ra > 0) {
        const pulse = danger > 0 ? 1 + 0.08 * Math.sin(t * 8) : 1;
        ctx.strokeStyle = danger > 0 ? rgba(H.mixHex(ACC, RED, danger), 0.9) : rgba(ACC, 0.8); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(p[0], p[1], 44 * ra * pulse, 0, TAU); ctx.stroke();
        if (danger > 0) { ctx.fillStyle = rgba(RED, 0.12 * danger); ctx.fill(); }
      }
      planeAt(p[0], p[1], ang, 1.4, '#ffffff');
    });
    if (danger > 0) K.drawWarning(ctx, (pa[0] + pb[0]) / 2, SY + 70, 0.42 * K.popIn(t, tRisk + 0.6, 0.4), { pulse: 0.5 + 0.5 * Math.sin(t * 6), shadow: false });
    controller.typing = 2; controller.pose = 'sit-laptop'; controller.mood = t > tRisk + 0.5 ? 'worried' : 'neutral'; controller.look = t > tRisk + 0.5 ? 0.6 : 0.2;
    monitor.title = 'FIX ROUTE'; monitor.count = 1; monitor.state = 'fix';
  }
  // scanline
  ctx.fillStyle = 'rgba(160,255,240,0.05)'; ctx.fillRect(SX, SY + ((t * 70) % SH), SW, 5);
  ctx.restore(); // display clip
  ctx.strokeStyle = 'rgba(140,230,220,0.35)'; ctx.lineWidth = 2; roundRect(ctx, SX, SY, SW, SH, 10); ctx.stroke();

  // ---- controller (behind the desk) ----
  const CX = 290, CY = 1030, CS = 1.38;
  K.drawPerson(ctx, CX, CY, CS, { t, pose: controller.pose, typing: controller.typing, mood: controller.mood, look: controller.look, skin: 2, hair: 1, hairStyle: 'short', shirt: 3, seed: 5 });
  // headset (band + ear cup + mic boom)
  const headY = CY + (-78 - 64 - 44) * CS + Math.sin(t * 1.6 + 5) * 1.2 * CS;
  ctx.save(); ctx.strokeStyle = '#1c2034'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(CX, headY - 4, 46, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  rr(CX + 36, headY - 14, 16, 30, 7, '#1c2034');
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(CX + 44, headY + 12); ctx.quadraticCurveTo(CX + 40, headY + 40, CX + 14, headY + 44); ctx.stroke();
  ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(CX + 12, headY + 44, 5, 0, TAU); ctx.fill();
  ctx.restore();

  // ---- manager (push mode) walks in from the right and points at the monitor ----
  if (mode === 'push' && t > tPush - 0.2) {
    const wk = K.phase(t, tPush - 0.2, tPush + 0.7, H.easeOutCubic);
    const mx = lerp(1060, 785, wk);
    K.drawPerson(ctx, mx, 1040, 1.2, { t, walk: wk < 1 ? t : undefined, pose: wk < 1 ? 'stand' : 'point', flip: true, mood: 'angry', skin: 0, hair: 2, hairStyle: 'short', shirt: '#e8ecf4', seed: 9, talk: wk >= 1 ? 0.5 + 0.5 * Math.sin(t * 9) : 0 });
    // tie
    if (wk > 0) { const ty = 1040 - 1.2 * (104 + 64) + 6; ctx.fillStyle = '#c8384a'; ctx.beginPath(); ctx.moveTo(mx, ty); ctx.lineTo(mx - 7, ty + 12); ctx.lineTo(mx, ty + 52); ctx.lineTo(mx + 7, ty + 12); ctx.closePath(); ctx.fill(); }
  }

  // ---- desk ----
  rr(110, 925, 650, 24, 8, '#3d4470');
  rr(126, 947, 618, 70, 6, '#2c3258');
  for (let i = 0; i < 5; i++) { ctx.fillStyle = (Math.sin(t * 3 + i * 1.7) > 0.2) ? (i % 2 ? '#56d39a' : ACC) : '#2a3a4a'; ctx.beginPath(); ctx.arc(170 + i * 26, 982, 6, 0, TAU); ctx.fill(); }
  if (mode !== 'risk') K.props.mug(ctx, 410, 925, 0.75, t);

  // ---- AI suggestion monitor ----
  const MX0 = 445, MY0 = 728, MW = 270, MH = 175;
  rr(MX0 + MW / 2 - 14, MY0 + MH, 28, 925 - MY0 - MH, 4, '#22263e'); rr(MX0 + MW / 2 - 60, 917, 120, 10, 5, '#22263e');
  rr(MX0, MY0, MW, MH, 16, '#11142a');
  rr(MX0 + 8, MY0 + 8, MW - 16, MH - 16, 10, '#0b1630');
  // robot eyes + tool name
  const blink = (t % 3.1) < 0.12 ? 0.2 : 1;
  rr(MX0 + 24, MY0 + 22, 22, 18 * blink, 6, ACC); rr(MX0 + 54, MY0 + 22, 22, 18 * blink, 6, ACC);
  K.glow(ctx, MX0 + 50, MY0 + 31, 34, ACC, 0.25);
  ctx.font = H.font('ui', 22); ctx.fillStyle = '#cfe0ff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(String(P.tool || 'AI SUGGESTIONS'), MX0 + 88, MY0 + 32);
  // route card
  const cardPop = mode === 'hook' ? K.popIn(t, -0.3, 0.4) : 1;
  ctx.save(); ctx.translate(MX0 + MW / 2, MY0 + 100); ctx.scale(cardPop, cardPop);
  rr(-112, -42, 224, 46, 10, 'rgba(255,255,255,0.08)');
  ctx.font = H.font('ui', 24); ctx.fillStyle = monitor.state === 'fix' ? ORANGE : '#ffffff'; ctx.textAlign = 'center';
  ctx.fillText(monitor.title + (mode === 'hook' && monitor.count > 1 ? ' x' + monitor.count : ''), 0, -18);
  // buttons
  const accPulse = monitor.state === 'accept' ? 0.5 + 0.5 * Math.sin(t * 10) : 0;
  const rejOn = monitor.state === 'reject' ? monitor.press : 0;
  rr(-112, 12, 106, 40, 10, monitor.state === 'reject' ? 'rgba(80,90,110,0.6)' : H.mixHex(ACC, '#ffffff', accPulse * 0.35));
  rr(6, 12, 106, 40, 10, rejOn > 0 ? H.mixHex('#5a2a33', RED, rejOn) : '#4a2a36');
  if (accPulse > 0) { ctx.strokeStyle = rgba(ACC, 0.6 * accPulse); ctx.lineWidth = 4; roundRect(ctx, -118, 6, 118, 52, 13); ctx.stroke(); }
  ctx.font = H.font('ui', 20); ctx.fillStyle = monitor.state === 'reject' ? '#cfd6e6' : '#10220a'; ctx.fillText(monitor.state === 'fix' ? 'EDIT' : 'ACCEPT', -59, 33);
  ctx.fillStyle = '#ffffff'; ctx.fillText('REJECT', 59, 33);
  ctx.restore();

  // ---- risk mode: corrected route cards pile up on the desk ----
  if (mode === 'risk') {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const ti = tExtra + i * 0.45, k = K.phase(t, ti, ti + 0.45, H.easeOutCubic);
      if (k <= 0) continue;
      const x = lerp(MX0 + MW / 2, 392 + (H.hash(i, 3) - 0.5) * 24, k), y = lerp(MY0 + 100, 912 - i * 9, k);
      ctx.save(); ctx.translate(x, y); ctx.rotate((H.hash(i, 5) - 0.5) * 0.3 * k);
      rr(-62, -9, 124, 18, 4, '#eef2fb'); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -2); ctx.lineTo(30, 3); ctx.stroke();
      ctx.restore();
    }
  }

  // ---- hook: "?" bubbles over the controller ----
  if (mode === 'hook') {
    [[0, 1.25], [1, 1.55], [2, 1.85]].forEach(([i, d]) => {
      const k = K.popIn(t, d, 0.35); if (k <= 0) return;
      const bx = CX - 70 + i * 72, by = headY - 95 - (i % 2) * 34 + K.bob(t, 4, 2, i);
      ctx.save(); ctx.translate(bx, by); ctx.scale(k, k); ctx.fillStyle = '#f4f6fb'; ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fill();
      ctx.font = H.font('display', 38); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 2); ctx.restore();
    });
  }

  // ---- pills (inside the stage) ----
  const pill = (txt, x, y, start, accent) => { const k = K.popIn(t, start, 0.4); if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.05, k), { text: txt, size: 28, dot: !accent, accent }); };
  if (mode === 'hook') pill(P.hookLabel || 'AI-suggested routes', 487, 505, 0.0, true);
  if (mode === 'push') {
    if (t < tPush + 0.3) pill(P.noLabel || 'Controllers can say no', 487, 505, tNo + 0.1, false);
    if (t >= tPush + 0.3) pill(P.pushLabel || 'Pushed to accept', 487, 505, tPush + 0.4, true);
    pill(P.weatherLabel || 'Even through bad weather', STX - 20, SY + SH - 22, tWx + 0.15, false);
  }
  if (mode === 'risk') {
    if (t < tExtra) pill(P.apartLabel || 'Controllers keep planes apart', 487, SY + SH - 18, tApart + 0.2, false);
    else if (t < tRisk) pill(P.extraLabel || 'Extra work', 487, SY + SH - 18, tExtra + 0.1, false);
    else pill(P.riskLabel || 'Higher midair risk', 487, SY + SH - 18, tRisk + 0.7, true);
  }
  ctx.restore();
}
