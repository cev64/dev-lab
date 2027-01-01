// Scene "car-ban" (full frame; one module, several modes). Generic cartoon cars (no badges, no brands, no flags) and a
// border checkpoint act out a national ban on vehicles and their connected / self-driving software.
// Modes:
//  gate     (cold open) dusk checkpoint: a car rolls in, the striped barrier drops, the car brakes with a nose dip and
//           a BLOCKED stamp lands; date pill. Peaks inside ~1.6 s. params: date, sign, stamp, tag
//  sign     office: a big bill on a stand, a pen signs it, date pill, SIGNED stamp; IMPORT / BUILD / SELL chips get
//           crossed out; a countries text pill. params: title, date, stamp, chips [3], countries,
//           dateCue, signCue, bansCue, buildCue, sellCue, countriesCue
//  years    night street: a year counter flips from..to while a "15 YEARS" bar fills; a fine counter rises on a
//           money pile and a "PER VIOLATION" pill drops. params: from, to, years, fine, fineSub, per, runCue, fineCue, perCue
//  brain    blueprint: an x-ray car; its "brain" chip glows, antenna waves (connect), an AI driver visor (drives);
//           two software chips pop up and get stamped; two date pills (software / hardware).
//           params: head, chipA, chipB, stamp, soft, hard, brainsCue, connectCue, drivesCue, outCue, hardwareCue
//  driveway split: a person keeps their car in the driveway (KEEP IT + resell pill); a showroom car's software box is
//           refused. params: keep, resell, show, box, no, keepCue, resellCue, newCue, cantCue
//  pushback night: a government hall with a text name pill and an attributed speech bubble; a summons envelope flies
//           to a carmaker tower (text pill), SUMMONED tag. params: gov, says, firm, summon, date, saysCue, summonCue
// Fits: any ban / import block / "the rule covers the software too" story.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { const v = w ? info.timeOf(w) : null; return v == null ? d : v; };
  const DANGER = '#ff6b5e';
  const mode = P.mode || 'gate';

  // ---------- helpers ----------
  const pill = (x, y, text, pop, o = {}) => { if (pop > 0) K.drawLabel(ctx, x, y, Math.min(1.05, pop), Object.assign({ text, size: 28 }, o)); };
  function tag(x, y, text, pop, o = {}) { // dark rounded sign with accent border
    if (pop <= 0) return;
    const s = Math.min(1.05, pop), size = o.size || 30, col = o.color || ACC;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= clamp(pop * 2);
    const f = H.fitText(ctx, String(text).toUpperCase(), o.kind || 'display', size, 18, o.maxW || 420);
    ctx.font = f.font; const w = ctx.measureText(f.text).width + 44, h = size + 26;
    roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fillStyle = o.bg || '#15182e'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 2);
    ctx.restore();
  }
  function wheel(x, y, r, spin) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#1b1e30'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, Math.PI * 2); ctx.fillStyle = '#c9cfe0'; ctx.fill();
    ctx.strokeStyle = '#8b93ad'; ctx.lineWidth = r * 0.12;
    for (let i = 0; i < 3; i++) { const a = spin + i * 2.094; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y, r * 0.16, 0, Math.PI * 2); ctx.fillStyle = '#5b6380'; ctx.fill();
  }
  // generic hatchback, bottom-centre anchored, ~340x170 at s = 1, faces right (flip = faces left)
  function car(x, y, s, o = {}) {
    const col = o.color || '#3fa7a0', dk = mixHex(col, '#000000', 0.28), lt = mixHex(col, '#ffffff', 0.2);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
    K.shadow(ctx, 0, 2, 360);
    ctx.save(); ctx.translate(0, -34); ctx.rotate(o.tilt || 0); ctx.globalAlpha *= o.alpha == null ? 1 : o.alpha;
    // cabin
    ctx.beginPath(); ctx.moveTo(-128, -58); ctx.lineTo(-96, -124); ctx.quadraticCurveTo(-90, -132, -78, -132);
    ctx.lineTo(54, -132); ctx.quadraticCurveTo(66, -132, 74, -124); ctx.lineTo(122, -58); ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
    // windows
    ctx.fillStyle = o.xray ? 'rgba(190,225,255,0.18)' : '#a9d4f5';
    ctx.beginPath(); ctx.moveTo(-108, -62); ctx.lineTo(-84, -116); ctx.lineTo(-14, -116); ctx.lineTo(-14, -62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-2, -62); ctx.lineTo(-2, -116); ctx.lineTo(58, -116); ctx.lineTo(100, -62); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(14, -112); ctx.lineTo(30, -112); ctx.lineTo(12, -70); ctx.lineTo(-2, -70); ctx.closePath(); ctx.fill();
    // lower body
    roundRect(ctx, -172, -66, 344, 62, 24); ctx.fillStyle = col; ctx.fill();
    roundRect(ctx, -172, -30, 344, 26, 13); ctx.fillStyle = dk; ctx.fill();
    ctx.fillStyle = lt; ctx.fillRect(-150, -60, 290, 5);
    // wheel arches
    for (const wx of [-104, 104]) { ctx.beginPath(); ctx.arc(wx, 0, 40, Math.PI, 0); ctx.fillStyle = '#12142a'; ctx.fill(); }
    // door line + handle
    ctx.strokeStyle = dk; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-8, -62); ctx.lineTo(-8, -10); ctx.stroke();
    roundRect(ctx, 14, -50, 24, 7, 3); ctx.fillStyle = dk; ctx.fill();
    // lights
    roundRect(ctx, 152, -56, 20, 16, 6); ctx.fillStyle = '#fff4c2'; ctx.fill();
    if (o.lights) K.glow(ctx, 172, -48, 60, '#fff4c2', 0.35 * o.lights);
    roundRect(ctx, -172, -56, 14, 16, 5); ctx.fillStyle = o.brake ? '#ff3b3b' : '#b3343a'; ctx.fill();
    if (o.brake) K.glow(ctx, -172, -48, 50, '#ff3b3b', 0.5 * o.brake);
    // roof antenna fin
    ctx.beginPath(); ctx.moveTo(16, -132); ctx.lineTo(32, -150); ctx.lineTo(40, -132); ctx.closePath(); ctx.fillStyle = dk; ctx.fill();
    if (o.signal > 0) {
      ctx.strokeStyle = rgba(ACC, 0.9 * o.signal); ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) { const ph = ((o.t || 0) * 1.4 + i / 3) % 1; ctx.globalAlpha = (1 - ph) * o.signal; ctx.beginPath(); ctx.arc(32, -152, 18 + ph * 70, -2.4, -0.74); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    const sp = o.spin || 0; wheel(-104, -30, 30, sp); wheel(104, -30, 30, sp);
    ctx.restore();
  }
  function barrier(px, gy, drop, len) { // post at px, arm points left when down
    roundRect(ctx, px - 16, gy - 160, 32, 160, 8); ctx.fillStyle = '#c9cfe0'; ctx.fill();
    roundRect(ctx, px - 24, gy - 176, 48, 40, 10); ctx.fillStyle = '#e6eaf5'; ctx.fill();
    ctx.save(); ctx.translate(px, gy - 156); ctx.rotate((Math.PI / 2) * (1 - drop));
    roundRect(ctx, -len, -11, len, 22, 11); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.save(); roundRect(ctx, -len, -11, len, 22, 11); ctx.clip();
    ctx.fillStyle = DANGER; for (let i = 0; i < len; i += 56) ctx.fillRect(-len + i, -11, 28, 22);
    ctx.restore(); ctx.restore();
    ctx.beginPath(); ctx.arc(px, gy - 156, 9, 0, Math.PI * 2); ctx.fillStyle = '#5b6380'; ctx.fill();
  }
  function cross(x0, y0, x1, y1, p) { if (p <= 0) return; ctx.strokeStyle = DANGER; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, p), lerp(y0, y1, p)); ctx.stroke(); }
  function chip(x, y, w, h, text, pop, o = {}) { // software chip card
    if (pop <= 0) return;
    const s = Math.min(1.05, pop);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = '#8b93ad'; ctx.lineWidth = 5;
    for (let i = 0; i < 5; i++) { const px = -w / 2 + 24 + i * (w - 48) / 4; ctx.beginPath(); ctx.moveTo(px, -h / 2 - 14); ctx.lineTo(px, -h / 2); ctx.moveTo(px, h / 2); ctx.lineTo(px, h / 2 + 14); ctx.stroke(); }
    roundRect(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = '#1c2140'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = o.dim ? '#5b6380' : ACC; ctx.stroke();
    if (o.glow) K.glow(ctx, 0, 0, w * 0.6, ACC, 0.25 * o.glow);
    const lines = String(text).toUpperCase().split('|');
    ctx.fillStyle = o.dim ? '#8b93ad' : '#f4f6fb'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((ln, i) => { const f = H.fitText(ctx, ln, 'display', 28, 18, w - 30); ctx.font = f.font; ctx.fillText(f.text, 0, (i - (lines.length - 1) / 2) * 34 + 2); });
    ctx.restore();
  }

  // ======================= modes =======================
  if (mode === 'gate') {
    const gy = 1000;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: Math.max(D, 3), zoom: 1.04, x: 487, y: 760 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: gy });
    // checkpoint canopy + booth
    roundRect(ctx, 520, 585, 420, 40, 10); ctx.fillStyle = '#2a2f4d'; ctx.fill();
    ctx.fillStyle = '#3a4170'; ctx.fillRect(560, 625, 22, gy - 625); ctx.fillRect(890, 625, 22, gy - 625);
    roundRect(ctx, 690, 760, 170, gy - 760, 12); ctx.fillStyle = '#dfe4f1'; ctx.fill();
    roundRect(ctx, 708, 785, 134, 80, 8); ctx.fillStyle = '#ffd98a'; ctx.fill();
    K.glow(ctx, 775, 825, 110, '#ffd98a', 0.25);
    ctx.fillStyle = '#b9c1d6'; ctx.fillRect(690, 760, 170, 14);
    // warning light on the canopy
    const flash = t > 0.6 ? (Math.sin(t * 10) > 0 ? 1 : 0.25) : 0.25;
    ctx.beginPath(); ctx.arc(730, 580, 14, 0, Math.PI * 2); ctx.fillStyle = rgba(DANGER, 0.4 + 0.6 * flash); ctx.fill();
    if (flash > 0.5) K.glow(ctx, 730, 580, 80, DANGER, 0.4);
    tag(730, 540, P.sign || 'Entry checkpoint', K.popIn(t, 0, 0.3), { size: 28, color: '#f4f6fb' });
    // barrier drops fast
    const du = clamp((t - 0.05) / 0.4), drop = du <= 0 ? 0 : H.easeOutBack(du);
    barrier(640, gy + 2, drop, 250);
    // car rolls in and brakes with a nose dip
    const u = clamp(t / 1.0), ease = 1 - Math.pow(1 - u, 2.4);
    const cx = lerp(75, 215, ease);
    const dip = t > 0.95 ? Math.sin(clamp((t - 0.95) / 0.5) * Math.PI) * 0.05 : 0;
    const brake = t > 0.45 ? 1 : 0;
    car(cx, gy + 24, 1.0, { t, spin: ease * 9, tilt: dip, brake, lights: 1, signal: 1, color: '#3fa7a0' });
    if (t > 0.9) tag(cx - 10, gy - 235, P.tag || 'Imported', K.popIn(t, 0.9, 0.35), { size: 24, color: '#f4f6fb' });
    if (t < 1.3) { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(cx - 210 - i * 24, gy - 40 - i * 26); ctx.lineTo(cx - 250 - i * 24, gy - 40 - i * 26); ctx.stroke(); } }
    K.drawStamp(ctx, 700, 860, 1.15, { kind: 'cross', text: P.stamp || 'BLOCKED', land: (t - 1.0) / 0.55 });
    pill(487, 455, P.date || 'Starting Jan 1, 2027', K.popIn(t, 0.2, 0.4), { accent: true, size: 30 });
    return;
  }

  if (mode === 'sign') {
    const tDate = at(P.dateCue, D * 0.12) - 0.15, tSign = at(P.signCue, D * 0.25) - 0.1;
    const tBans = at(P.bansCue, D * 0.55) - 0.1, tBuild = at(P.buildCue, D * 0.62) - 0.1, tSell = at(P.sellCue, D * 0.68) - 0.1;
    const tCty = at(P.countriesCue, D * 0.75) - 0.1;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 470, y: 720 }]);
    K.world.office(ctx, { t, time: 'day' });
    // desk
    roundRect(ctx, 40, 960, 1000, 40, 10); ctx.fillStyle = '#6b4a3a'; ctx.fill(); ctx.fillStyle = '#563a2d'; ctx.fillRect(60, 1000, 40, 120); ctx.fillRect(980, 1000, 40, 120);
    // the bill on a stand
    const X0 = 110, X1 = 560, Y0 = 470, Y1 = 950;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 14); ctx.fillStyle = '#f4f1e8'; ctx.fill(); ctx.restore();
    ctx.fillStyle = '#3b4672'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const title = String(P.title || 'Connected Vehicle|Security Act').toUpperCase().split('|');
    title.forEach((ln, i) => { const f = H.fitText(ctx, ln, 'display', 38, 20, X1 - X0 - 60); ctx.font = f.font; ctx.fillText(f.text, (X0 + X1) / 2, Y0 + 70 + i * 44); });
    ctx.fillStyle = '#c9c3b2';
    for (let i = 0; i < 7; i++) roundRect(ctx, X0 + 40, Y0 + 150 + i * 34, (X1 - X0 - 80) * (i === 6 ? 0.55 : 0.9 - 0.12 * H.hash(i, 3)), 10, 5), ctx.fill();
    // car sketch on the bill
    car((X0 + X1) / 2 - 90, Y0 + 430, 0.32, { color: '#8b93ad' });
    ctx.fillStyle = '#8b93ad'; ctx.fillRect(X0 + 220, Y1 - 60, 190, 3);
    // signature + pen
    const sg = clamp((t - tSign) / 1.1);
    const sig = K.bezier(X0 + 225, Y1 - 70, X0 + 260, Y1 - 120, X0 + 280, Y1 - 40, X0 + 310, Y1 - 85, 16)
      .concat(K.bezier(X0 + 310, Y1 - 85, X0 + 340, Y1 - 125, X0 + 360, Y1 - 50, X0 + 400, Y1 - 78, 16));
    if (sg > 0) { ctx.strokeStyle = '#2d4fa8'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; K.pathDraw(ctx, sig, sg); }
    const penIn = smooth((t - tSign + 0.6) / 0.5), penOut = smooth((t - tSign - 1.3) / 0.5);
    if (penIn > 0 && penOut < 1) {
      const tip = sg > 0 && sg < 1 ? K.pathPoint(sig, sg) : (sg >= 1 ? sig[sig.length - 1] : sig[0]);
      const px = tip[0] + penOut * 140, py = tip[1] - (1 - penIn) * 160 - penOut * 120;
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.6);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, -26); ctx.lineTo(10, -26); ctx.closePath(); ctx.fillStyle = '#d9b44a'; ctx.fill();
      roundRect(ctx, -12, -190, 24, 166, 10); ctx.fillStyle = '#1b1e30'; ctx.fill();
      roundRect(ctx, -12, -190, 24, 30, 10); ctx.fillStyle = '#d9b44a'; ctx.fill();
      ctx.restore();
    }
    K.drawStamp(ctx, 445, 800, 0.8, { kind: 'check', text: P.stamp || 'SIGNED', land: (t - tSign - 1.2) / 0.5 });
    pill(335, 445, P.date || 'Dec 30, 2026', K.popIn(t, tDate, 0.4), { accent: true, size: 30 });
    // what it bans: 3 chips, crossed out one by one
    const chips = P.chips || ['Import', 'Build', 'Sell'];
    const ct = [tBans, tBuild, tSell];
    chips.forEach((c, i) => {
      const y = 560 + i * 130, pop = K.popIn(t, ct[i], 0.4);
      if (pop <= 0) return;
      tag(745, y, c, pop, { size: 36, color: '#f4f6fb', maxW: 240 });
      cross(645, y - 30, 845, y + 30, clamp((t - ct[i] - 0.35) / 0.25));
    });
    pill(487, 990, P.countries || 'China  ·  Russia  ·  Iran  ·  North Korea', K.popIn(t, tCty, 0.45), { size: 28, dot: true });
    return;
  }

  if (mode === 'years') {
    const tRun = at(P.runCue, D * 0.15) - 0.1, tFine = at(P.fineCue, D * 0.55) - 0.1, tPer = at(P.perCue, D * 0.85) - 0.1;
    const gy = 1000;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 487, y: 740 }]);
    K.world.city(ctx, { t, time: 'night', groundY: gy });
    // the blocked car waits by the lowered barrier (continuity with the open)
    barrier(300, gy + 2, 1, 200);
    car(130, gy + 24, 0.55, { t, color: '#3fa7a0', brake: 0.6 });
    // year flip board
    const from = P.from || 2027, to = P.to || 2042;
    const u = smooth((t - tRun) / 2.6), yr = Math.round(lerp(from, to, u));
    const bx = 320, by = 470, bw = 340, bh = 230;
    roundRect(ctx, bx - bw / 2, by, bw, bh, 20); ctx.fillStyle = '#15182e'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#3b4672'; ctx.stroke();
    ctx.fillStyle = '#8b93ad'; ctx.font = H.font('ui', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(u >= 1 ? 'AT LEAST UNTIL' : 'BANNED IN', bx, by + 40);
    const flipK = (t - tRun) > 0 && u < 1 ? Math.abs(Math.sin(t * 18)) * 0.25 : 0;
    ctx.save(); ctx.translate(bx, by + 140); ctx.scale(1, 1 - flipK);
    ctx.font = H.font('condensed', 120); ctx.fillStyle = u >= 1 ? ACC : '#f4f6fb'; ctx.fillText(String(yr), 0, 0); ctx.restore();
    ctx.fillStyle = '#2a2f4d'; ctx.fillRect(bx - bw / 2, by + 140, bw, 3);
    // 15-year bar
    const barY = 740, bx0 = 150, bx1 = 490;
    roundRect(ctx, bx0, barY, bx1 - bx0, 30, 15); ctx.fillStyle = '#2a2f4d'; ctx.fill();
    if (u > 0) { roundRect(ctx, bx0, barY, (bx1 - bx0) * u, 30, 15); ctx.fillStyle = ACC; ctx.fill(); }
    ctx.fillStyle = '#f4f6fb'; ctx.font = H.font('display', 34); ctx.fillText(`${Math.max(0, Math.round(u * (P.years || 15)))} YEARS`, (bx0 + bx1) / 2, barY + 70);
    // fine: money pile + counter
    const fp = K.popIn(t, tFine, 0.45);
    if (fp > 0) {
      const mx = 730;
      const rise = smooth((t - tFine) / 1.4);
      for (let i = 0; i < 6; i++) { const lay = clamp(rise * 6 - i); if (lay > 0) K.drawBills(ctx, mx + (i % 2 ? 18 : -18), gy - i * 34 * lay, 1.25, { count: 3 }); }
      ctx.save(); ctx.translate(mx, 560); const s = Math.min(1.05, fp); ctx.scale(s, s);
      roundRect(ctx, -170, -95, 340, 190, 22); ctx.fillStyle = '#15182e'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = DANGER; ctx.stroke();
      ctx.fillStyle = '#8b93ad'; ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.fineSub || 'FINE: AT LEAST', 0, -55);
      const val = lerp(0, 1.5, smooth((t - tFine - 0.2) / 1.0));
      ctx.font = H.font('condensed', 92); ctx.fillStyle = '#f4f6fb'; ctx.fillText(`$${val.toFixed(1)}M`, 0, 25);
      ctx.restore();
    }
    tag(730, 705, P.per || 'Per violation', K.popIn(t, tPer, 0.4), { size: 30, color: DANGER, maxW: 300 });
    return;
  }

  if (mode === 'brain') {
    const tBr = at(P.brainsCue, D * 0.2) - 0.15, tCo = at(P.connectCue, D * 0.35) - 0.1, tDr = at(P.drivesCue, D * 0.5) - 0.1;
    const tOut = at(P.outCue, D * 0.65) - 0.1, tHw = at(P.hardwareCue, D * 0.88) - 0.1;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 487, y: 720 }]);
    // blueprint backdrop
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0f1733'); g.addColorStop(1, '#070b1c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    ctx.strokeStyle = 'rgba(120,150,255,0.10)'; ctx.lineWidth = 2;
    for (let x = 0; x <= 1080; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1920); ctx.stroke(); }
    for (let y = 0; y <= 1920; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
    // scanner sweep over the car
    const CX = 487, CY = 930, CS = 2.3;
    const xr = smooth((t - 0.1) / 0.8);
    car(CX, CY, CS, { t, color: mixHex('#3fa7a0', '#0f1733', 0.55 * xr), xray: xr > 0.5, alpha: 1 - 0.55 * xr, signal: smooth((t - tCo) / 0.4), lights: 0.6 });
    const sweepX = lerp(60, 915, ((t * 0.35) % 1));
    ctx.fillStyle = rgba(ACC, 0.08); ctx.fillRect(sweepX - 30, 560, 60, 380);
    // the brain chip inside the cabin
    const bx = CX - 40, by = CY - 34 * CS - 95 * CS / 2 - 30;
    const bp = K.popIn(t, tBr, 0.45);
    if (bp > 0) {
      const s = Math.min(1.05, bp);
      ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
      K.glow(ctx, 0, 0, 150, ACC, 0.25 + 0.1 * Math.sin(t * 4));
      // circuit traces to antenna and wheels
      ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(40, -20); ctx.lineTo(120, -20); ctx.lineTo(120, -110); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-50, 30); ctx.lineTo(-150, 30); ctx.lineTo(-150, 110); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(50, 30); ctx.lineTo(200, 30); ctx.lineTo(200, 110); ctx.stroke();
      roundRect(ctx, -60, -50, 120, 100, 16); ctx.fillStyle = '#1c2140'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.stroke();
      // robot-ish visor face on the chip (the AI driver)
      const dr = smooth((t - tDr) / 0.4);
      roundRect(ctx, -42, -26, 84, 40, 14); ctx.fillStyle = '#0b0e1f'; ctx.fill();
      const blink = (Math.floor(t * 0.7) % 4 === 0 && (t % 1.43) < 0.12) ? 0.2 : 1;
      ctx.fillStyle = rgba(ACC, 0.35 + 0.65 * dr);
      ctx.beginPath(); ctx.ellipse(-16, -6, 8, 8 * blink, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(16, -6, 8, 8 * blink, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8b93ad'; ctx.font = H.font('ui', 18); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AI', 0, 32);
      ctx.restore();
    }
    tag(CX, 470, P.head || "The car's brains", K.popIn(t, tBr, 0.4), { size: 32 });
    // two software chips pop up: connect + drive
    const stamped = clamp((t - tOut) / 0.5);
    const lift = 0;
    chip(265, 600 - lift, 330, 100, P.chipA || 'Connect-to-|internet software', K.popIn(t, tCo, 0.45), { glow: 1 - stamped, dim: stamped > 0.6 });
    chip(710, 600 - lift, 330, 100, P.chipB || 'Self-driving|AI', K.popIn(t, tDr, 0.45), { glow: 1 - stamped, dim: stamped > 0.6 });
    if (t > tOut) { cross(120, 560, 410, 640, clamp((t - tOut) / 0.3)); cross(565, 560, 855, 640, clamp((t - tOut - 0.15) / 0.3)); }
    // date pills along the bottom
    pill(300, 1000, P.soft || 'Software: 2027 models', K.popIn(t, tOut + 0.3, 0.4), { accent: true, size: 28 });
    pill(700, 1000, P.hard || 'Hardware: 2030', K.popIn(t, tHw, 0.4), { size: 28, dot: true });
    return;
  }

  if (mode === 'driveway') {
    const tKeep = at(P.keepCue, D * 0.35) - 0.15, tRes = at(P.resellCue, D * 0.5) - 0.15;
    const tNew = at(P.newCue, D * 0.65) - 0.15, tNo = at(P.cantCue, D * 0.8) - 0.15;
    const gy = 1000;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    K.world.city(ctx, { t, time: 'day', groundY: gy });
    // left: house + driveway
    roundRect(ctx, 40, 640, 420, gy - 640, 10); ctx.fillStyle = '#d9c7a8'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(20, 650); ctx.lineTo(250, 520); ctx.lineTo(480, 650); ctx.closePath(); ctx.fillStyle = '#8a4b4b'; ctx.fill();
    roundRect(ctx, 80, 700, 120, 100, 8); ctx.fillStyle = '#a9d4f5'; ctx.fill();
    roundRect(ctx, 300, 760, 110, gy - 760, 8); ctx.fillStyle = '#6b4a3a'; ctx.fill();
    ctx.fillStyle = '#9aa1b8'; ctx.fillRect(40, gy, 420, 14);
    car(210, gy + 20, 0.62, { t, color: '#5b7fd1' });
    K.drawPerson(ctx, 400, gy + 28, 1.15, { t, pose: t > tKeep ? 'cheer' : 'stand', mood: 'happy', shirt: 2, hair: 1, look: -0.6, seed: 3 });
    K.drawStamp(ctx, 215, 880, 0.7, { kind: 'check', text: P.keep || 'KEEP IT', land: (t - tKeep) / 0.5 });
    pill(250, 470, P.resell || 'Resell: OK', K.popIn(t, tRes, 0.4), { accent: true, size: 28 });
    // right: showroom
    const sx0 = 500, sx1 = 1060;
    roundRect(ctx, sx0, 600, sx1 - sx0, gy - 600, 10); ctx.fillStyle = '#2f4f7a'; ctx.fill();
    roundRect(ctx, sx0 + 20, 680, sx1 - sx0 - 40, gy - 680, 8); ctx.fillStyle = 'rgba(169,212,245,0.35)'; ctx.fill();
    tag(710, 640, P.show || 'New models', K.popIn(t, tNew - 0.3, 0.4), { size: 26, color: '#f4f6fb', maxW: 300 });
    ctx.save(); ctx.translate(710, gy + 8); ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, 0, 200, 0, Math.PI * 2); ctx.fillStyle = '#c9cfe0'; ctx.fill(); ctx.restore();
    car(710, gy + 18, 0.66, { t, color: '#e0a23f', lights: 0.6, flip: true });
    // software box arrives and is refused
    const bp = K.popIn(t, tNo - 0.6, 0.4);
    const bump = t > tNo ? Math.sin(clamp((t - tNo) / 0.5) * Math.PI) * -40 : 0;
    chip(720, 775 + bump, 300, 96, P.box || 'Connected &|self-driving software', bp, { glow: t < tNo ? 1 : 0 });
    if (t > tNo) { cross(580, 735, 860, 815, clamp((t - tNo) / 0.3)); }
    tag(720, 470, P.no || 'Not from these 4', K.popIn(t, tNo + 0.3, 0.4), { size: 28, color: DANGER, maxW: 340 });
    return;
  }

  if (mode === 'pushback') {
    const tSays = at(P.saysCue, D * 0.2) - 0.1, tSum = at(P.summonCue, D * 0.65) - 0.15;
    const gy = 1000;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    K.world.city(ctx, { t, time: 'night', groundY: gy });
    // left: generic government hall (columns, no emblem)
    roundRect(ctx, 110, 700, 380, gy - 700, 8); ctx.fillStyle = '#c9cfe0'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(90, 705); ctx.lineTo(300, 610); ctx.lineTo(510, 705); ctx.closePath(); ctx.fillStyle = '#e6eaf5'; ctx.fill();
    for (let i = 0; i < 5; i++) { roundRect(ctx, 145 + i * 72, 730, 32, gy - 750, 6); ctx.fillStyle = '#9aa1b8'; ctx.fill(); }
    ctx.fillStyle = '#8b93ad'; ctx.fillRect(100, gy - 20, 400, 20);
    pill(305, 580, P.gov || 'Foreign ministry, Beijing', K.popIn(t, 0.1, 0.4), { size: 26, dot: true });
    const sp = K.popIn(t, tSays, 0.45);
    if (sp > 0) {
      K.drawSpeechBubble(ctx, 305, 548, Math.min(1.05, sp), { text: P.says || '"Politicizing economic and trade issues"', size: 30, maxW: 320, tail: 'center' });
      
    }
    // right: carmaker tower with text name
    K.drawBuilding(ctx, 760, gy, 1.15, { t, color: '#3b4672', floors: 7, lit: 0.7 });
    pill(690, 470, P.firm || 'GM + other US carmakers', K.popIn(t, tSum - 0.5, 0.4), { size: 26, maxW: 360 });
    // envelope flies from the hall to the tower
    const fu = clamp((t - tSum) / 1.0);
    if (fu > 0) {
      const ex = lerp(340, 740, smooth(fu)), ey = lerp(760, 650, smooth(fu)) - Math.sin(fu * Math.PI) * 150;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(Math.sin(fu * 6) * 0.15);
      roundRect(ctx, -55, -36, 110, 72, 8); ctx.fillStyle = '#f4f1e8'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-55, -36); ctx.lineTo(0, 6); ctx.lineTo(55, -36); ctx.strokeStyle = '#8b93ad'; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 6, 10, 0, Math.PI * 2); ctx.fillStyle = DANGER; ctx.fill();
      ctx.restore();
    }
    tag(760, 560, P.summon || 'Summoned', K.popIn(t, tSum + 1.0, 0.4), { size: 32, color: DANGER, maxW: 300 });
    pill(760, 1000, P.date || 'Dec 12', K.popIn(t, tSum + 1.2, 0.4), { size: 26, accent: true });
    return;
  }
}
