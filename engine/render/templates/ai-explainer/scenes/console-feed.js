// Scene "console-feed" (full frame; first used 2026-12-30, a console maker's privacy policy allows AI training on
// player data). Night living room: a generic cartoon gamer on the sofa plays with a generic controller (plain dots,
// no brand button symbols); a generic console on a low cabinet streams glowing data tiles (film frame = gameplay
// recording, cup = trophies/scores, arrow = menu navigation) in an arc behind the sofa into a floor-standing machine
// with a funnel, a text name plate and a display. No logos, no game characters, no real people.
// Fits: "your device / app data feeds the company's AI", telemetry, auto-collected data, settings without an off switch.
// modes (params.mode):
//   hook      cold open: the stream is already running at frame 0, REC badge blinking, display reads `screen`
//             ("TRAINING AI") with a filling bar; `tag` accent pill pops at ~0.3 s.
//   data      same room; `tag` pill on tagCue; up to 3 `items` [{text, icon: film|trophy|cursor, cue}] chips pop on
//             their cues and the stream switches to that icon; `listed` pill on listedCue.
//   settings  the room dims behind a big generic TV menu: `title` + `count` pill (countCue); `rows` (<= 7) with
//             toggles; a cursor sweeps the rows; on noneCue a dashed "AI training" row with no toggle + a cross and the
//             `none` pill; on limitedCue the cursor jumps back to row 0, which glows; on limitedQCue a `limitedQ` chip
//             replaces row 0's toggle.
// params: machine ("Company AI"), screen ("TRAINING AI" in hook / "COLLECTING" in data), tag, items, listed, title,
//         rows, count, none, limitedQ; cues as above (narration words; otherwise fractions of the scene).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {};
  const mode = P.mode || 'hook';
  const G = props(K, H, info);
  ctx.save();
  if (mode === 'settings') settings(ctx, t, info, H, K, P, G);
  else room(ctx, t, info, H, K, P, G, mode);
  ctx.restore();
}

const cue = (info, w, d) => { const v = w ? info.timeOf(w) : null; return v != null ? v : d; };
const ICONS = ['film', 'trophy', 'cursor'];

// ---------------------------------------------------------------- hook / data
function room(ctx, t, info, H, K, P, G, mode) {
  const lerpY = (k) => 745 - 40 * (1 - Math.min(1, k));
  const { clamp, smooth } = H, D = info.duration, ACC = info.accent;
  const hook = mode === 'hook';
  if (hook) K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 500, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  else K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 700 }]);
  const R = K.world.livingRoomNight(ctx, { t, lampOn: 0.6 });
  // TV glow on the room (the TV is where the camera is)
  ctx.fillStyle = `rgba(120,140,255,${0.06 + 0.03 * Math.sin(t * 5.3) * Math.sin(t * 2.1)})`; ctx.fillRect(-200, -200, 1500, 2400);

  const items = (P.items || []).slice(0, 3);
  const itemT = items.map((it, i) => cue(info, it.cue, D * (0.25 + i * 0.2)) - 0.2);
  // which icon is streaming now (data mode: the last item that popped; else cycle)
  let focus = -1;
  for (let i = 0; i < items.length; i++) if (t >= itemT[i]) focus = i;

  // stream path: console -> up behind the sofa -> funnel
  const C0 = [205, 958], C3 = [800, 748];
  const path = K.bezier(C0[0], C0[1], 230, 640, 620, 600, C3[0], C3[1] - 40, 40);
  // faint pipe of light
  ctx.save(); ctx.strokeStyle = H.rgba(ACC, 0.16); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  K.pathDraw(ctx, path, 1); ctx.strokeStyle = H.rgba(ACC, 0.32); ctx.lineWidth = 4; ctx.setLineDash([10, 14]); ctx.lineDashOffset = -t * 60;
  K.pathDraw(ctx, path, 1); ctx.restore();
  // tiles in flight (deterministic: tile k starts at k*gap; some are already mid-flight at frame 0)
  const gap = hook ? 0.24 : 0.32, fly = 1.7;
  const k0 = Math.floor((t - fly) / gap), k1 = Math.floor(t / gap);
  for (let k = k0; k <= k1; k++) {
    const u = (t - k * gap) / fly;
    if (u < 0 || u > 1) continue;
    const p = K.pathPoint(path, u);
    let icon = ICONS[((k % 3) + 3) % 3];
    if (!hook && focus >= 0 && (k % 2 === 0)) icon = items[focus].icon || ICONS[focus];
    const a = smooth(u / 0.08) * (1 - smooth((u - 0.92) / 0.08));
    G.tile(ctx, p[0], p[1], 0.9 + 0.15 * Math.sin(u * Math.PI), icon, a, (u - 0.5) * 0.5);
  }

  // machine (floor, right) drawn before the sofa person
  const scr = P.screen || (hook ? 'TRAINING AI' : 'COLLECTING');
  G.machine(ctx, 800, 1046, 1, { t, label: P.machine || 'Company AI', screen: scr, fill: hook ? 0.35 + 0.6 * smooth(t / D) : 0.3 + 0.5 * smooth(t / D) });

  // console on a low cabinet (left)
  G.cabinet(ctx, 205, 1046, 0.62);
  G.console(ctx, 205, 966, 0.62, { t, on: 1 });
  // REC badge (blinks)
  const rec = Math.floor(t * 2) % 2 === 0;
  ctx.save();
  H.roundRect(ctx, 150, 870, 110, 40, 20); ctx.fillStyle = 'rgba(10,12,22,0.85)'; ctx.fill();
  ctx.beginPath(); ctx.arc(176, 890, 9, 0, Math.PI * 2); ctx.fillStyle = rec ? '#ff4d5e' : '#5a2b33'; ctx.fill();
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('REC', 194, 891);
  ctx.restore();

  // gamer on the sofa with a generic controller
  const S = 1.65, px = 450, feet = R.sofa.feetY;
  K.drawPerson(ctx, px, feet, S, { pose: 'sit-game', seat: false, t, mood: hook ? 'happy' : (focus >= 1 ? 'neutral' : 'happy'), skin: 2, hair: 3, shirt: '#e07a4f', hairStyle: 'short', seed: 3 });
  G.controller(ctx, px, feet - 92 * S, 0.62 * S / 1.65, { t });

  // pills
  if (hook) {
    const pp = K.popIn(t, 0.3, 0.45);
    if (pp > 0) K.drawLabel(ctx, 330, 560, Math.min(1.25, pp * 1.25), { text: P.tag || 'Training AI', size: 30, accent: true });
  } else {
    const tLst = P.listed ? cue(info, P.listedCue, D * 0.85) - 0.2 : Infinity;
    const tg = K.popIn(t, cue(info, P.tagCue, D * 0.08) - 0.25, 0.4) * (1 - H.smooth((t - tLst) / 0.25));
    if (tg > 0) K.drawLabel(ctx, 487, 500, tg, { text: P.tag || 'Collected automatically', size: 28, accent: true, dot: false });
    items.forEach((it, i) => {
      const k = K.popIn(t, itemT[i], 0.4);
      if (k > 0) G.chip(ctx, 487, 560 + i * 64, k, it.text, it.icon || ICONS[i], i === focus);
    });
    const lt = K.popIn(t, tLst + 0.15, 0.4);
    if (lt > 0) {
      // the policy sheet drops onto the machine + the listed pill takes the tag's place
      K.drawDocument(ctx, 800, lerpY(lt), 0.5 * Math.min(1, lt), { lines: 5, title: '' });
      K.drawLabel(ctx, 487, 500, lt, { text: P.listed, size: 28, accent: true });
    }
  }
}

// ---------------------------------------------------------------- settings
function settings(ctx, t, info, H, K, P, G) {
  const { clamp, lerp, smooth, roundRect, rgba } = H, D = info.duration, ACC = info.accent;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 700 }]);
  K.world.livingRoomNight(ctx, { t, lampOn: 0.4 });
  ctx.fillStyle = 'rgba(6,8,20,0.55)'; ctx.fillRect(-200, -200, 1500, 2400);
  const rows = (P.rows || ['Data collection', 'Personalised ads', 'Recommendations', 'Marketing emails', 'Sharing your info', 'Sharing your content', 'Voice transcripts']).slice(0, 7);
  const tCount = cue(info, P.countCue, D * 0.2) - 0.2;
  const tNone = cue(info, P.noneCue, D * 0.42) - 0.2;
  const tLim = cue(info, P.limitedCue, D * 0.65) - 0.2;
  const tLimQ = cue(info, P.limitedQCue, D * 0.85) - 0.3;

  // TV frame
  const X0 = 100, X1 = 875, Y0 = 430, Y1 = 985, W = X1 - X0;
  const inK = smooth(t / 0.5);
  ctx.save(); ctx.globalAlpha = inK;
  K.glow(ctx, 487, 690, 520, '#6f86ff', 0.18);
  G.rr(ctx, X0 - 16, Y0 - 16, W + 32, Y1 - Y0 + 32, 22, '#141729');
  G.rr(ctx, X0, Y0, W, Y1 - Y0, 12, '#1c2140');
  // stand
  G.rr(ctx, 437, Y1 + 16, 100, 16, 6, '#141729'); G.rr(ctx, 470, Y1 + 16, 34, 40, 6, '#141729'); G.rr(ctx, 400, Y1 + 50, 174, 14, 7, '#141729');
  // title bar
  ctx.font = H.font('bold', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(P.title || 'Privacy settings', X0 + 30, Y0 + 40);
  ctx.restore();
  const cp = K.popIn(t, tCount, 0.4);
  if (cp > 0) K.drawLabel(ctx, X1 - 150, Y0 + 62, cp, { text: P.count || '7 privacy choices', size: 24, accent: true });

  // rows
  const RH = 48, RY0 = Y0 + 80;
  // cursor row: sweeps rows between count and none; after limited -> row 0
  let cur;
  if (t < tCount) cur = 0;
  else if (t < tNone) cur = lerp(0, rows.length - 1, H.easeInOutCubic(clamp((t - tCount) / Math.max(0.5, tNone - tCount - 0.2))));
  else if (t < tLim) cur = rows.length - 1;
  else cur = lerp(rows.length - 1, 0, H.easeInOutCubic(clamp((t - tLim) / 0.6)));
  const curY = RY0 + cur * RH;
  ctx.save(); ctx.globalAlpha = inK;
  roundRect(ctx, X0 + 14, curY + 3, W - 28, RH - 6, 10); ctx.fillStyle = rgba(ACC, t >= tLim ? 0.28 : 0.16); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
  rows.forEach((r, i) => {
    const a = smooth((t - 0.15 - i * 0.08) / 0.3);
    if (a <= 0) return;
    const y = RY0 + i * RH + RH / 2;
    ctx.globalAlpha = inK * a;
    ctx.font = H.font('ui', 27); ctx.fillStyle = '#e8ecf8'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(r, X0 + 34, y + 1);
    if (i === 0 && t >= tLimQ) return;
    G.toggle(ctx, X1 - 70, y, (i % 3) !== 1, i === 0 && t >= tLim ? 1 : 0);
  });
  ctx.globalAlpha = 1;
  ctx.restore();
  // row 0 question chip
  const lq = K.popIn(t, tLimQ, 0.4);
  if (lq > 0) {
    const y = RY0 + RH / 2;
    K.drawLabel(ctx, X1 - 190, y + 24, lq, { text: P.limitedQ || 'Covers AI? Not stated', size: 25, accent: true });
  }
  // dashed missing row
  const nk = smooth((t - tNone) / 0.4);
  if (nk > 0) {
    const y = RY0 + rows.length * RH;
    ctx.save(); ctx.globalAlpha = nk;
    ctx.setLineDash([12, 10]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    roundRect(ctx, X0 + 14, y + 4, W - 28, RH - 8, 10); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = H.font('ui', 27); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('AI training', X0 + 34, y + RH / 2 + 1);
    // cross where the toggle would be
    const cx = X1 - 70, cy = y + RH / 2, s = 13 * Math.min(1.2, K.popIn(t, tNone + 0.2, 0.35));
    ctx.strokeStyle = '#ff5d6c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx + s, cy + s); ctx.moveTo(cx + s, cy - s); ctx.lineTo(cx - s, cy + s); ctx.stroke();
    ctx.restore();
  }
  const np = K.popIn(t, tNone + 0.35, 0.45);
  if (np > 0) K.drawLabel(ctx, 487, 972, np, { text: P.none || 'No AI-training switch', size: 28, accent: true });
  // a generic controller resting in the foreground, gently bobbing; the hand-less cursor moves via the highlight
  G.controller(ctx, 150, 1040 + K.bob(t, 3, 0.7), 0.7, { t });
}

// ---------------------------------------------------------------- props
function props(K, H, info) {
  const { roundRect, rgba, mixHex } = H;
  const ACC = info.accent, TAU = Math.PI * 2;
  const rr = (ctx, x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (ctx, x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };

  function icon(ctx, kind, s, col) {
    ctx.save(); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (kind === 'film') {
      roundRect(ctx, -18, -14, 36, 28, 4); ctx.stroke();
      for (let i = 0; i < 4; i++) { ctx.fillRect(-14 + i * 9, -12, 4, 4); ctx.fillRect(-14 + i * 9, 8, 4, 4); }
      ctx.beginPath(); ctx.moveTo(-5, -6); ctx.lineTo(7, 0); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill();
    } else if (kind === 'trophy') {
      ctx.beginPath(); ctx.moveTo(-12, -15); ctx.lineTo(12, -15); ctx.lineTo(10, 0); ctx.quadraticCurveTo(0, 8, -10, 0); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(-13, -8, 6, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(13, -8, 6, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.fillRect(-3, 3, 6, 8); ctx.fillRect(-10, 11, 20, 5);
    } else {
      ctx.beginPath(); ctx.moveTo(-9, -16); ctx.lineTo(-9, 12); ctx.lineTo(-2, 6); ctx.lineTo(4, 17); ctx.lineTo(9, 14); ctx.lineTo(3, 3); ctx.lineTo(12, 2); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  function tile(ctx, x, y, s, kind, a, rot) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    K.glow(ctx, 0, 0, 52, ACC, 0.45);
    rr(ctx, -30, -30, 60, 60, 14, '#10142a'); ctx.lineWidth = 3; ctx.strokeStyle = ACC; roundRect(ctx, -30, -30, 60, 60, 14); ctx.stroke();
    icon(ctx, kind, 1, ACC);
    ctx.restore();
  }
  function chip(ctx, x, y, k, text, kind, hot) {
    ctx.save();
    ctx.font = H.font('ui', 28);
    const w = ctx.measureText(text).width + 104, h = 54;
    ctx.translate(x, y); ctx.scale(Math.min(1.08, k), Math.min(1.08, k)); ctx.globalAlpha = Math.min(1, k * 1.5);
    rr(ctx, -w / 2, -h / 2, w, h, h / 2, hot ? 'rgba(18,22,44,0.96)' : 'rgba(10,12,22,0.88)');
    ctx.lineWidth = hot ? 3 : 1.5; ctx.strokeStyle = hot ? ACC : 'rgba(255,255,255,0.22)'; roundRect(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.stroke();
    ctx.save(); ctx.translate(-w / 2 + 40, 0); icon(ctx, kind, 0.8, ACC); ctx.restore();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 74, 1);
    ctx.restore();
  }
  function machine(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 240);
    K.glow(ctx, 0, -170, 190, ACC, 0.18 + 0.06 * Math.sin(t * 3));
    // funnel
    ctx.beginPath(); ctx.moveTo(-110, -300); ctx.lineTo(110, -300); ctx.lineTo(70, -250); ctx.lineTo(-70, -250); ctx.closePath(); ctx.fillStyle = '#3a4166'; ctx.fill();
    rr(ctx, -114, -308, 228, 14, 7, '#4a5280');
    // body
    rr(ctx, -100, -252, 200, 252, 22, '#2a3054'); rr(ctx, -100, -252, 200, 30, 18, '#353d68');
    // display
    rr(ctx, -82, -210, 164, 92, 12, '#0d1124');
    ctx.font = H.font('bold', 22); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(o.screen || 'TRAINING', 0, -182);
    rr(ctx, -66, -150, 132, 16, 8, '#232a4a');
    const f = Math.max(0.04, Math.min(1, o.fill || 0));
    rr(ctx, -66, -150, 132 * f, 16, 8, ACC);
    // gear (turns)
    ctx.save(); ctx.translate(-48, -70); ctx.rotate(t * 2.2);
    for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.fillStyle = '#5c6699'; ctx.fillRect(-6, -30, 12, 12); }
    circle(ctx, 0, 0, 22, '#5c6699'); circle(ctx, 0, 0, 9, '#2a3054');
    ctx.restore();
    // LEDs
    for (let i = 0; i < 3; i++) circle(ctx, 22 + i * 24, -86, 7, (Math.floor(t * 3 + i * 1.7) % 3 === 0) ? ACC : '#41497a');
    // name plate
    rr(ctx, -10, -58, 100, 40, 10, '#f4f1e8');
    const ft = H.fitText(ctx, o.label || 'AI', 'bold', 26, 14, 92);
    ctx.font = ft.font; ctx.fillStyle = '#1b1f3b'; ctx.fillText(ft.text, 40, -37);
    ctx.restore();
  }
  function cabinet(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 320);
    rr(ctx, -160, -130, 320, 130, 12, '#3a3150'); rr(ctx, -160, -130, 320, 18, 10, '#4a4066');
    rr(ctx, -140, -96, 130, 76, 8, '#2d2640'); rr(ctx, 10, -96, 130, 76, 8, '#2d2640');
    ctx.restore();
  }
  // generic console (bottom-centre, ~300x110 at s=1): a plain box with a vent, a slot and a power light
  function console_(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(ctx, -150, -112, 300, 108, 18, '#2c3150');
    rr(ctx, -150, -112, 300, 30, 16, '#3a4166');
    rr(ctx, -120, -66, 150, 14, 7, '#151827');
    for (let i = 0; i < 4; i++) rr(ctx, 60 + i * 18, -74, 8, 54, 4, '#3a4166');
    K.glow(ctx, -100, -30, 44, ACC, 0.35 + 0.15 * Math.sin(t * 3));
    circle(ctx, -100, -30, 8, ACC);
    ctx.restore();
  }
  // generic controller (centre, ~180x90 at s=1): two grips, a plus pad, four plain dots, two sticks
  function controller(ctx, x, y, s, o = {}) {
    const t = o.t || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 6) * 0.03);
    const body = '#2b2f45', light = '#3d4363';
    circle(ctx, -62, 18, 30, body); circle(ctx, 62, 18, 30, body);
    rr(ctx, -90, -34, 180, 64, 30, body); rr(ctx, -84, -32, 168, 18, 9, light);
    // plus pad
    rr(ctx, -66, -12, 30, 10, 3, '#9aa3c4'); rr(ctx, -56, -22, 10, 30, 3, '#9aa3c4');
    // four plain dots
    const btn = Math.floor(t * 4) % 4;
    [[52, -18], [66, -6], [52, 6], [38, -6]].forEach(([bx, by], i) => circle(ctx, bx, by, 6, i === btn ? ACC : '#9aa3c4'));
    // sticks
    circle(ctx, -24, 14, 12, '#14172a'); circle(ctx, 24, 14, 12, '#14172a');
    circle(ctx, -24 + Math.sin(t * 5) * 3, 14, 7, '#5c6699'); circle(ctx, 24, 14 + Math.cos(t * 4) * 3, 7, '#5c6699');
    ctx.restore();
  }
  function toggle(ctx, x, y, on, glow) {
    if (glow) K.glow(ctx, x, y, 50, ACC, 0.4);
    rr(ctx, x - 32, y - 16, 64, 32, 16, on ? mixHex(ACC, '#1c2140', 0.25) : '#3a4166');
    circle(ctx, on ? x + 16 : x - 16, y, 12, '#ffffff');
  }
  return { rr, tile, chip, machine, cabinet, console: console_, controller, toggle };
}
