// Scene "lab-pause" (full frame, 1 beat per mode). An AI lab that holds back its own next model and re-rates its risks.
// Generic lab, no logos; companies only as text on pills; people are kit cartoons; attackers are faceless hooded
// silhouettes. First used 2026-12-12 (a lab pausing training of its next model and updating its risk report).
// Fits: "a lab pauses / delays a model", risk-rating changes, model-weight security, capability forecasts.
// Defaults are neutral placeholders: pass the story's names, dates and numbers (attribute claims in the pill text).
// Modes (params.mode):
//  calendar  night lab: a giant unfinished robot in scaffolding with a pause badge + `subject` pill; `update` pill
//            (dateCue); a wall calendar flips `from` -> `to` (toCue) + `start` tag; optional `later` chip (laterCue;
//            "" = none); then a `days`-day strip (1-14) ticks (dayCue) while a small robot waits at a closed gate
//            `gate`, `waitText` pill (waitCue).
//  dial      a big risk gauge with 3 `zones` (["LOW", "UNCERTAIN", "HIGH"]) for `dialTitle`; `sub` pill (ratCue);
//            needle swings from `from` to `to` (0..1 along the arc; moveCue); `conf` pill + cross stamp `confStamp`
//            over the first zone (confCue; `conf: ""` = none); researcher + robot watch.
//  rising    (alias "rogue") same gauge for `dialTitle`: needle `from` -> `to` nudges up (upCue), `before` pill then
//            `upText` pill; a robot on the right grows with a capability bar `barLabel` + `bigText` pill (bigCue).
//  vault     a vault labelled `vault` with a shield + `sec` pill (secCue); optional `claim` pill (labCue; "" = none);
//            `attackers` (1-3) hooded attackers with laptops creep in + `atk` pill (atkCue), the vault shakes and a
//            weights card wobbles out under a "?" (stealCue); `gloss` pill (filesCue).
//  forecast  a rising staircase over 3 `years`; three cartoon people stand on the `line` ("BEST HUMANS") level; a robot
//            climbs past them by the last year (yearCue); `head` pill ("FORECAST, NOT FACT"; fcCue); `pills` (up to
//            4 strings, shown one after another at `pillCues`).
// Cues are narration words ("word#n" = nth occurrence, 0-based) or scene seconds; without them fractions of the beat.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const S = { H, K, P, D, at, ACC: info.accent, info };
  const mode = P.mode || 'calendar';
  ctx.save();
  if (mode === 'calendar') calendar(ctx, t, S);
  else if (mode === 'dial') dial(ctx, t, S, false);
  else if (mode === 'rising' || mode === 'rogue') dial(ctx, t, S, true);
  else if (mode === 'vault') vault(ctx, t, S);
  else forecast(ctx, t, S);
  ctx.restore();
}

// ---------- shared bits ----------
function pill(ctx, S, t, x, y, a, b, o) { // pops in at a, fades out at b
  const { K, H } = S;
  if (t < a || t > b + 0.4) return;
  const p = K.popIn(t, a, 0.4), out = 1 - H.smooth(H.clamp((t - b) / 0.4));
  // keep the pill inside the stage (x 60-915)
  const sz = o.size || 24;
  ctx.save(); ctx.font = H.font('ui', sz);
  const w = ctx.measureText(String(o.text || '')).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0);
  ctx.restore();
  x = H.clamp(x, 70 + w / 2, Math.max(70 + w / 2, 905 - w / 2));
  ctx.save(); ctx.globalAlpha = H.clamp(out); K.drawLabel(ctx, x, y, p, o); ctx.restore();
}
function labWorld(ctx, t, S, act) {
  S.K.world.serverHall(ctx, { t, activity: act });
  // dark floor band so characters read
  const g = ctx.createLinearGradient(0, 960, 0, 1200); g.addColorStop(0, 'rgba(6,8,15,0)'); g.addColorStop(1, 'rgba(6,8,15,0.65)');
  ctx.fillStyle = g; ctx.fillRect(0, 960, 1080, 240);
}
function hooded(ctx, H, K, x, y, s, t, seed) { // faceless hooded figure, anchored bottom-centre, ~120x230
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 110);
  const bob = Math.sin(t * 3 + seed) * 2;
  ctx.translate(0, bob);
  ctx.fillStyle = '#10131f';
  H.roundRect(ctx, -30, -60, 24, 60, 10); ctx.fill(); H.roundRect(ctx, 6, -60, 24, 60, 10); ctx.fill();
  ctx.fillStyle = '#1b2033';
  ctx.beginPath(); ctx.moveTo(-52, -55); ctx.quadraticCurveTo(-60, -150, -36, -170); ctx.lineTo(36, -170); ctx.quadraticCurveTo(60, -150, 52, -55); ctx.closePath(); ctx.fill();
  // hood
  ctx.beginPath(); ctx.ellipse(0, -195, 46, 52, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#05060b'; ctx.beginPath(); ctx.ellipse(4, -190, 30, 36, 0, 0, Math.PI * 2); ctx.fill();
  // laptop glow in hands
  ctx.fillStyle = '#2a2f45'; H.roundRect(ctx, -34, -112, 68, 10, 3); ctx.fill();
  ctx.save(); ctx.translate(0, -112); ctx.rotate(-0.2); ctx.fillStyle = '#3b4260'; H.roundRect(ctx, -32, -44, 64, 44, 4); ctx.fill();
  ctx.fillStyle = '#ff6b5e'; ctx.globalAlpha = 0.6 + 0.3 * Math.sin(t * 6 + seed); H.roundRect(ctx, -26, -38, 52, 32, 3); ctx.fill(); ctx.restore();
  ctx.restore();
}

// ---------- calendar ----------
function calendar(ctx, t, S) {
  const { H, K, P, D, at, ACC } = S;
  const { clamp, lerp, smooth, roundRect } = H;
  const tDate = at(P.dateCue, D * 0.1) - 0.15;
  const tJan = at(P.toCue || P.janCue, D * 0.4) - 0.25;
  const tLater = at(P.laterCue, D * 0.5) - 0.15;
  const tWait = at(P.waitCue, D * 0.65) - 0.3;
  const t14 = at(P.dayCue, tWait + 0.8) - 0.1;
  const DAYS = Math.max(1, Math.min(14, Math.round(+P.days || 14)));
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 500, y: 750 }]);
  labWorld(ctx, t, S, 0.35);
  const feet = 1032;

  // giant unfinished robot in scaffolding (left)
  const GX = 285;
  ctx.save(); ctx.globalAlpha = 0.95;
  K.drawRobot(ctx, GX, feet, 2.05, { t: 0, state: 'idle', seed: 5 });
  ctx.restore();
  // dim it (unbuilt): dark overlay on the robot area with a wire-frame feel
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#0b0f24'; roundRect(ctx, GX - 150, feet - 470, 300, 470, 30); ctx.fill(); ctx.restore();
  // scaffolding
  ctx.save(); ctx.strokeStyle = '#8a93a8'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const x of [GX - 160, GX + 160]) { ctx.beginPath(); ctx.moveTo(x, feet); ctx.lineTo(x, feet - 500); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { const y = feet - 60 - i * 140; ctx.beginPath(); ctx.moveTo(GX - 160, y); ctx.lineTo(GX + 160, y); ctx.stroke(); }
  ctx.globalAlpha = 0.5; ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) { const y = feet - 60 - i * 140; ctx.beginPath(); ctx.moveTo(GX - 160, y); ctx.lineTo(GX + 160, y - 140); ctx.stroke(); }
  ctx.restore();
  // pause badge over it (pulses)
  const pb = 0.92 + 0.06 * Math.sin(t * 3);
  ctx.save(); ctx.translate(GX, feet - 300); ctx.scale(pb, pb);
  K.glow(ctx, 0, 0, 120, '#ff6b5e', 0.25);
  ctx.fillStyle = '#e8453c'; ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff'; roundRect(ctx, -24, -30, 16, 60, 5); ctx.fill(); roundRect(ctx, 8, -30, 16, 60, 5); ctx.fill();
  ctx.restore();
  pill(ctx, S, t, GX + 10, 560, 0.1, D + 1, { text: P.subject || 'NEXT MODEL', size: 24, dot: true });

  // right side: calendar (until tWait), then 14-day strip + gate
  const swap = smooth(clamp((t - tWait) / 0.6));
  const CX = 705;
  if (swap < 1) {
    ctx.save(); ctx.translate(0, -swap * 700); ctx.globalAlpha = 1 - swap;
    const cw = 270, ch = 300, cx0 = CX - cw / 2, cy0 = 590;
    roundRect(ctx, cx0 + 8, cy0 + 10, cw, ch, 18); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, cx0, cy0, cw, ch, 18); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    // rings
    ctx.fillStyle = '#8a93a8'; for (const dx of [-70, 70]) { roundRect(ctx, CX + dx - 8, cy0 - 22, 16, 44, 8); ctx.fill(); }
    // flip: page 1 DEC until tJan, then JAN
    const flip = clamp((t - tJan) / 0.5);
    const month = flip < 0.5 ? (P.from || 'NOW') : (P.to || 'LATER');
    const headCol = flip < 0.5 ? '#2a2f45' : ACC;
    const sy = flip < 0.5 ? 1 - flip * 2 : (flip - 0.5) * 2;
    ctx.save(); ctx.translate(CX, cy0); ctx.scale(1, Math.max(0.02, sy));
    roundRect(ctx, -cw / 2, 0, cw, 90, 18); ctx.fillStyle = headCol; ctx.fill(); ctx.fillRect(-cw / 2, 60, cw, 30);
    ctx.fillStyle = flip < 0.5 ? '#ffffff' : '#161927'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.fitText(ctx, month, 'display', 56, 28, cw - 40).font; ctx.fillText(month, 0, 48);
    // day grid
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      ctx.fillStyle = '#d5dae8'; roundRect(ctx, -cw / 2 + 24 + c * 38, 112 + r * 42, 28, 28, 6); ctx.fill();
    }
    if (flip >= 0.5) { ctx.fillStyle = ACC; roundRect(ctx, -cw / 2 + 24, 112, 28, 28, 6); ctx.fill(); }
    ctx.restore();
    if (flip >= 1) { // start-training tag
      const p = K.popIn(t, tJan + 0.5, 0.4);
      K.drawLabel(ctx, CX - 50, cy0 + ch + 70, p, { text: P.start || 'Starts: later', size: 26, accent: true });
    }
    ctx.restore();
    pill(ctx, S, t, CX, 520, tDate, tWait - 0.2, { text: P.update || 'Risk update', size: 26, dot: true });
    if (P.later && t > tLater && swap < 1) {
      const p = K.popIn(t, tLater, 0.4);
      ctx.save(); ctx.globalAlpha = 1 - swap; ctx.translate(CX + 40, 600); ctx.rotate(0.12); K.drawLabel(ctx, 0, 0, p, { text: P.later, size: 26 }); ctx.restore();
    }
  }
  if (swap > 0) {
    ctx.save(); ctx.globalAlpha = swap; ctx.translate((1 - swap) * 200, 0);
    // 14-day strip (2 rows x 7)
    const x0 = 500, y0 = 560, sz = 38, gap = 8;
    ctx.fillStyle = 'rgba(10,12,22,0.86)'; roundRect(ctx, x0 - 22, y0 - 80, 7 * (sz + gap) + 36, 2 * (sz + gap) + 104, 20); ctx.fill();
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const filled = clamp(Math.floor((t - t14) / 0.16) + 1, 0, DAYS);
    ctx.fillText(P.waitLabel || 'WAIT', x0, y0 - 44);
    ctx.textAlign = 'right'; ctx.fillStyle = ACC; ctx.fillText(Math.max(0, filled) + ' / ' + DAYS + (DAYS === 1 ? ' day' : ' days'), x0 + 7 * (sz + gap) - gap, y0 - 44);
    for (let i = 0; i < DAYS; i++) {
      const r = Math.floor(i / 7), c = i % 7;
      const on = i < filled;
      ctx.fillStyle = on ? ACC : 'rgba(255,255,255,0.16)';
      roundRect(ctx, x0 + c * (sz + gap), y0 + r * (sz + gap), sz, sz, 8); ctx.fill();
    }
    // gate + sign + small robot waiting
    const gx = 715;
    ctx.fillStyle = '#3b4260'; roundRect(ctx, gx - 10, 800, 20, feet - 800, 6); ctx.fill();
    roundRect(ctx, gx + 110, 800, 20, feet - 800, 6); ctx.fill();
    ctx.save(); ctx.strokeStyle = '#ffcc33'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(gx, 880); ctx.lineTo(gx + 120, 880); ctx.stroke();
    ctx.strokeStyle = '#161927'; ctx.lineWidth = 14; ctx.setLineDash([16, 16]); ctx.beginPath(); ctx.moveTo(gx, 880); ctx.lineTo(gx + 120, 880); ctx.stroke(); ctx.restore();
    K.drawLabel(ctx, gx + 30, 790, 1, { text: P.gate || 'Next step', size: 24 });
    K.drawRobot(ctx, 590, feet, 0.95, { t, state: 'thinking', seed: 11 });
    ctx.restore();
    pill(ctx, S, t, 660, 455, tWait + 0.3, D + 1, { text: P.waitText || 'Testing first', size: 26, accent: true });
  }
}

// ---------- gauge (dial / rogue) ----------
function dial(ctx, t, S, rogue) {
  const { H, K, P, D, at, ACC } = S;
  const { clamp, lerp, smooth, roundRect } = H;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 500, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', floorY: 1000, lamp: false, plant: false, picture: false, window: false });
  const feet = 1035;
  const cx = rogue ? 410 : 490, cy = 880, R = rogue ? 210 : 220;
  // zones: angle from PI (left) to 2PI (right)
  const ZT = P.zones || ['LOW', 'UNCERTAIN', 'HIGH'];
  const zones = [
    { a: 0, b: 0.36, col: '#3ecf8e', text: ZT[0] || 'LOW' },
    { a: 0.36, b: 0.68, col: '#ffb347', text: ZT[1] || 'UNCERTAIN' },
    { a: 0.68, b: 1, col: '#ff6b5e', text: ZT[2] || 'HIGH' },
  ];
  const zoneOf = (v) => zones.find((z) => v < z.b) || zones[2];
  const u0 = (k, d) => (P[k] == null ? d : clamp(+P[k]));
  // panel
  ctx.fillStyle = 'rgba(10,12,22,0.75)'; roundRect(ctx, cx - R - 50, cy - R - 60, 2 * R + 100, R + 190, 30); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.stroke();
  for (const z of zones) {
    ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI + z.a * Math.PI + 0.01, Math.PI + z.b * Math.PI - 0.01);
    ctx.lineWidth = 56; ctx.strokeStyle = z.col; ctx.lineCap = 'butt';
    ctx.globalAlpha = 0.9; ctx.stroke(); ctx.globalAlpha = 1;
  }
  // zone labels inside the arc
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const z of zones) {
    const m = Math.PI + ((z.a + z.b) / 2) * Math.PI, rr = R - 72;
    ctx.font = H.fitText(ctx, z.text, 'ui', 24, 18, 150).font;
    ctx.fillStyle = '#ffffff'; ctx.fillText(z.text, cx + Math.cos(m) * rr, cy + Math.sin(m) * rr);
  }
  // needle position u (0..1)
  let u, readout, rCol;
  if (!rogue) {
    const tMove = at(P.moveCue, D * 0.55) - 0.6;
    const k = H.easeOutBack(clamp((t - tMove) / 0.8));
    const ua = u0('from', 0.18), ub = u0('to', 0.52);
    u = lerp(ua, ub, k) + (t < tMove ? Math.sin(t * 5) * 0.015 : 0);
    const z = zoneOf(t < tMove + 0.4 ? ua : ub); readout = z.text; rCol = z.col;
  } else {
    const tUp = at(P.upCue, D * 0.45) - 0.2;
    const k = smooth(clamp((t - tUp) / 0.7));
    const ua = u0('from', 0.1), ub = u0('to', 0.25);
    u = lerp(ua, ub, k) + Math.sin(t * 4) * 0.01;
    const z = zoneOf(t < tUp + 0.4 ? ua : ub); readout = z.text; rCol = z.col;
  }
  const ang = Math.PI + u * Math.PI;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
  ctx.fillStyle = '#f2f4fa'; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(R - 40, 0); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#2a2f45'; ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
  // readout
  ctx.fillStyle = rCol; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = H.fitText(ctx, readout, 'display', 44, 26, 2 * R).font; ctx.fillText(readout, cx, cy + 66);
  // title pill
  pill(ctx, S, t, cx, 520, 0.1, D + 1, { text: P.dialTitle || 'Risk rating', size: 28, dot: true });

  if (!rogue) {
    const tRat = at(P.ratCue, D * 0.1) - 0.2;
    if (P.sub !== '') pill(ctx, S, t, cx, 455, tRat, D + 1, { text: P.sub || 'Its own risk ratings', size: 26, accent: true });
    const tConf = at(P.confCue, D * 0.8) - 0.3;
    if (P.conf !== '' && t > tConf) {
      const p = K.popIn(t, tConf, 0.4);
      K.drawLabel(ctx, cx, cy + 150, p, { text: P.conf || "Can't say it's low", size: 26 });
      // cross over a small LOW chip at the left zone
      const m = Math.PI + 0.18 * Math.PI;
      K.drawStamp(ctx, cx + Math.cos(m) * R, cy + Math.sin(m) * R + 70, 0.5, { kind: 'cross', text: P.confStamp || (zones[0].text + '?'), land: clamp((t - tConf - 0.2) / 0.5) });
    }
    // researcher (left) and robot (right)
    const worried = t > at(P.moveCue, D * 0.55) - 0.2;
    K.drawPerson(ctx, 165, feet, 1.1, { t, pose: worried ? 'shrug' : 'point', mood: worried ? 'worried' : 'neutral', look: 1, skin: 1, hair: 0, shirt: 0, hairStyle: 'short', seed: 4 });
    K.drawRobot(ctx, 815, feet, 0.85, { t, state: 'thinking', flip: true, seed: 2 });
  } else {
    const tUp = at(P.upCue, D * 0.45) - 0.2;
    pill(ctx, S, t, cx, 455, tUp, D + 1, { text: P.upText || 'Still low, but rising', size: 26, accent: true });
    pill(ctx, S, t, cx, 455, 0.4, tUp - 0.4, { text: P.before || 'Rating: low', size: 26 });
    // robot grows (newest internal model) on the right
    const tBig = at(P.bigCue, D * 0.7) - 0.2;
    const g = H.easeOutBack(clamp((t - tBig) / 0.7));
    const rs = lerp(0.7, 1.0, g);
    K.drawRobot(ctx, 755, feet, rs, { t, state: g > 0.5 ? 'working' : 'idle', flip: true, seed: 6 });
    if (t > tBig) {
      const p = K.popIn(t, tBig + 0.1, 0.4);
      // capability bar
      const bx = 640, by = 610, bw = 180;
      ctx.save(); ctx.globalAlpha = clamp(p);
      ctx.fillStyle = 'rgba(10,12,22,0.86)'; roundRect(ctx, bx - 12, by - 52, bw + 24, 84, 16); ctx.fill();
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = H.fitText(ctx, P.barLabel || 'Newest model', 'ui', 24, 18, bw).font; ctx.fillText(P.barLabel || 'Newest model', bx, by - 26);
      roundRect(ctx, bx, by + 2, bw, 14, 7); ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fill();
      roundRect(ctx, bx, by + 2, bw * lerp(0.35, 0.92, smooth(clamp((t - tBig) / 1.2))), 14, 7); ctx.fillStyle = ACC; ctx.fill();
      ctx.restore();
      if (t > tBig + 0.6) K.drawLabel(ctx, 735, 1000 - 225 * rs - 20, K.popIn(t, tBig + 0.6, 0.4), { text: P.bigText || 'More capable', size: 24, accent: true });
    }
      }
}

// ---------- vault ----------
function vault(ctx, t, S) {
  const { H, K, P, D, at, ACC } = S;
  const { clamp, lerp, smooth, roundRect } = H;
  const tSec = at(P.secCue, D * 0.1) - 0.25;
  const tLab = at(P.labCue, D * 0.3) - 0.2;
  const tAtk = at(P.atkCue, D * 0.5) - 0.5;
  const tSteal = at(P.stealCue, D * 0.65) - 0.2;
  const tFiles = at(P.filesCue, D * 0.85) - 0.2;
  const NATK = Math.max(1, Math.min(3, Math.round(+P.attackers || 2)));
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: tAtk, zoom: 1.03, x: 500, y: 740 }, { t: D, zoom: 1.07, x: 520, y: 760 }]);
  K.cameraShake(ctx, t, tSteal, 0.5, 6);
  labWorld(ctx, t, S, 0.5);
  const feet = 1035;
  // vault body
  const VX = 400, VY0 = 560, VW = 430, VH = 470;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; roundRect(ctx, VX - VW / 2 + 10, VY0 + 12, VW, VH, 30); ctx.fill();
  roundRect(ctx, VX - VW / 2, VY0, VW, VH, 30); ctx.fillStyle = '#5b6380'; ctx.fill();
  roundRect(ctx, VX - VW / 2 + 16, VY0 + 16, VW - 32, VH - 32, 22); ctx.fillStyle = '#3b4260'; ctx.fill();
  // round door
  const dcx = VX, dcy = VY0 + 240, dr = 155;
  ctx.fillStyle = '#8a93a8'; ctx.beginPath(); ctx.arc(dcx, dcy, dr, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b9c1d6'; ctx.beginPath(); ctx.arc(dcx, dcy, dr - 18, 0, Math.PI * 2); ctx.fill();
  // spinning wheel
  const spin = t * 0.6 + (t > tSteal ? Math.sin((t - tSteal) * 30) * 0.15 * Math.max(0, 1 - (t - tSteal)) : 0);
  ctx.save(); ctx.translate(dcx, dcy); ctx.rotate(spin); ctx.strokeStyle = '#2a2f45'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke(); }
  ctx.fillStyle = '#2a2f45'; ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  // plate
  ctx.fillStyle = '#161927'; roundRect(ctx, VX - 150, VY0 + 410, 300, 44, 10); ctx.fill();
  ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.fitText(ctx, P.vault || 'MODEL WEIGHTS', 'ui', 26, 18, 270).font; ctx.fillText(P.vault || 'MODEL WEIGHTS', VX, VY0 + 433);
  // shield pill
  if (t > tSec) {
    const p = K.popIn(t, tSec, 0.45);
    K.drawShield(ctx, VX - 250 + 30, VY0 + 120, 0.75 * p, { check: clamp((t - tSec - 0.3) / 0.5) });
  }
  pill(ctx, S, t, 487, 470, tSec, P.claim ? tLab - 0.2 : tFiles - 0.3, { text: P.sec || 'Security', size: 28, accent: true });
  if (P.claim) pill(ctx, S, t, 487, 470, tLab, tFiles - 0.3, { text: P.claim, size: 26, dot: true });
  // attackers from the right
  const ent = smooth(clamp((t - tAtk) / 1.1));
  if (ent > 0) {
    for (let i = 0; i < NATK; i++) {
      const x = lerp(1180 + i * 120, 690 + i * 100 - (NATK > 2 ? 40 : 0), ent);
      ctx.save(); ctx.globalAlpha = clamp(ent * 2);
      hooded(ctx, H, K, Math.min(x, 1180 + i * 120), feet - i * 30, 1.0 - i * 0.15, t, i * 2);
      ctx.restore();
    }
    pill(ctx, S, t, 735, 700, tAtk + 0.6, D + 1, { text: P.atk || 'Attackers', size: 24 });
  }
  // weights card wobbles out of the vault edge with a "?"
  if (t > tSteal) {
    const k = H.easeOutBack(clamp((t - tSteal) / 0.6));
    const cx = lerp(VX + 100, VX + 200, k), cy = 860 + Math.sin(t * 4) * 6;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.08 * Math.sin(t * 3));
    ctx.fillStyle = '#f2f4fa'; roundRect(ctx, -70, -85, 140, 170, 12); ctx.fill();
    ctx.fillStyle = '#161927'; ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('0.12', 0, -50); ctx.fillText('-1.7', 0, -15); ctx.fillText('3.04', 0, 20); ctx.fillText('…', 0, 52);
    ctx.restore();
    const q = K.popIn(t, tSteal + 0.4, 0.4);
    if (q > 0) { ctx.save(); ctx.translate(cx + 70, cy - 100); ctx.scale(q, q); ctx.fillStyle = '#ff6b5e'; ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = H.font('display', 40); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 2); ctx.restore(); }
  }
  pill(ctx, S, t, 487, 470, tFiles, D + 1, { text: P.gloss || 'Weights = the files that make it work', size: 26, accent: true });
}

// ---------- forecast ----------
function forecast(ctx, t, S) {
  const { H, K, P, D, at, ACC } = S;
  const { clamp, lerp, smooth, roundRect } = H;
  const tFc = Math.max(0.1, at(P.fcCue, D * 0.05) - 0.3);
  const PL = (P.pills || ["Experts' guess", 'Could be wrong']).slice(0, 4), PC = P.pillCues || [];
  const tP = PL.map((_, i) => at(PC[i], D * (0.15 + i * (0.5 / Math.max(1, PL.length)))) - 0.2);
  const tWho = tP.length ? tP[0] : D * 0.15;
  const tYear = at(P.yearCue, D * 0.85) - 0.3;
  const YS = P.years || ['NOW', 'SOON', 'LATER'];
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 520, y: 720 }]);
  K.world.city(ctx, { t, time: 'night' });
  ctx.fillStyle = 'rgba(8,10,20,0.45)'; ctx.fillRect(0, 0, 1080, 1920);
  const feet = 1035;
  // year axis
  const years = [{ x: 170, y: YS[0] || '' }, { x: 480, y: YS[1] || '' }, { x: 790, y: YS[2] || '' }];
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(120, feet + 4); ctx.lineTo(850, feet + 4); ctx.stroke();
  // staircase from (150, feet) up to (860, 560)
  const steps = 7, sx0 = 150, sx1 = 830, sy0 = feet, sy1 = 640;
  const sw = (sx1 - sx0) / steps, sh = (sy0 - sy1) / steps;
  const build = smooth(clamp((t - 0.1) / 1.2));
  for (let i = 0; i < steps; i++) {
    if (i / steps > build) break;
    const x = sx0 + i * sw, y = sy0 - (i + 1) * sh;
    ctx.fillStyle = i % 2 ? '#3b4260' : '#454e72'; roundRect(ctx, x, y, sw - 4, sy0 - y, 8); ctx.fill();
    ctx.fillStyle = '#5b6aa8'; roundRect(ctx, x, y, sw - 4, 12, 6); ctx.fill();
  }
  // best humans line
  const lineY = 760;
  ctx.save(); ctx.setLineDash([18, 14]); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.globalAlpha = 0.9;
  ctx.beginPath(); ctx.moveTo(115, lineY); ctx.lineTo(860, lineY); ctx.stroke(); ctx.restore();
  K.drawLabel(ctx, 245, lineY - 14, 1, { text: P.line || 'BEST HUMANS', size: 24, accent: true });
  // three people standing on a ledge at the line (left)
  ctx.fillStyle = '#2a2f45'; roundRect(ctx, 130, lineY + 140, 240, 20, 8); ctx.fill();
  // people drawn small, on a floating platform just under the line
  const pp = [[170, 0], [240, 1], [310, 2]];
  for (const [x, i] of pp) K.drawPerson(ctx, x, lineY + 140, 0.55, { t, pose: t > tYear ? 'shrug' : 'stand', mood: t > tYear ? 'shocked' : 'neutral', look: 1, skin: i + 1, hair: i, shirt: i + 2, hairStyle: ['short', 'bun', 'curly'][i], seed: 20 + i });
  // robot climbs: progress from 0 to 1 between the first pill and tYear+0.4
  const prog = smooth(clamp((t - tWho) / (tYear + 0.4 - tWho)));
  const fi = prog * (steps - 0.5);
  const si = Math.min(steps - 1, Math.floor(fi));
  const rx = sx0 + (fi) * sw + sw * 0.1, ry = sy0 - (si + 1) * sh;
  const hop = Math.abs(Math.sin(fi * Math.PI)) * 18;
  K.drawRobot(ctx, Math.min(rx, 790), ry - hop, 0.8, { t, state: prog >= 1 ? 'happy' : 'working', seed: 4 });
  // year labels
  ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const y of years) {
    const hot = y === years[2] && t > tYear;
    ctx.fillStyle = hot ? ACC : 'rgba(255,255,255,0.8)';
    ctx.font = H.fitText(ctx, y.y, 'display', 34, 22, 280).font; ctx.fillText(y.y, y.x, feet + 0);
  }
  if (t > tYear) {
    const p = K.popIn(t, tYear, 0.45);
    ctx.save(); ctx.translate(790, 1000); ctx.scale(p, p); K.glow(ctx, 0, 0, 110, ACC, 0.25); ctx.restore();
  }
  // pills: header + one cycling slot
  pill(ctx, S, t, 487, 455, tFc, D + 1, { text: P.head || 'FORECAST, NOT FACT', size: 26, accent: true });
  PL.forEach((txt, i) => pill(ctx, S, t, 600, 535, tP[i], i + 1 < PL.length ? tP[i + 1] - 0.2 : D + 1, { text: txt, size: 26, dot: true }));
}
