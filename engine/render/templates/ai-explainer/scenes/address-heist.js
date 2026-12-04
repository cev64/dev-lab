// Scene "address-heist" (full frame, one beat per mode; promoted to the library from the 2026-12-04 "delivery app
// user data reached with AI tools" explainer). A company's customer data reached with "AI tools", as a cartoon: a
// faceless red-eyed "AI tool" drone lifts glowing address pins off a row of houses; the company is a building with a
// plain-text name sign (no logo). Generic cartoon people only, metaphor only (no exploit steps), no real people, no logos.
// Fits: delivery / shopping / any app breaches, "attackers used AI tools", contact-data leaks, phishing fallout,
// "what was NOT taken" (passwords, cards), "watch for scam texts" advice, "who / why unknown" caveats.
// Defaults are generic placeholders ("Company", "Date", "Account", masked "•••" rows, a fictional "Jo" / "12 Maple St"
// scam text, "Per the company"); pass the story's company, dates, data types, countries and attributions exactly.
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or numbers (scene seconds); without
// them, fractions of the beat:
//   hook    cold open: pins already streaming up the drone's beam at frame 0, `tag` pill (AI tools), `stamp` (cross,
//           ACCESSED) by ~1 s.
//   story   building `org`; `date` pill, drone + hooded figure probe a red crack (`agent` pill), a shutter slams on
//           shutCue (drone bounced) + `shut` pill, a `patch` plate (PATCHED) on patchCue.
//           cues: dateCue, agentCue, shutCue, patchCue
//   data    an `account` card whose `rows` [{k, v, cue}] (<= 4; icons person, @, phone, pin by row) light up and fly
//           to a globe; `countries` [{text, cue}] (<= 4) pills stack under it, the last one turns accent.
//   safe    a 3-drawer safe: `items` [{text, cue}] (<= 3) lock in turn, drone bounces off a shield, `stamp` (check,
//           NOT ACCESSED) on stampCue, `change` pill on changeCue, `by` attribution pill.
//   scam    sofa at night, a phone call-out with a polished fake text (`from`, `msg`, `link`, highlighted `hi` words
//           that must appear in `msg`); pills `real`, `polished`, `proof` on realCue / aiCue / proofCue; an `ask`
//           bubble gets a `never` cross + `neverBy` pill on neverCue.  cues: msgCue, realCue, aiCue, proofCue, neverCue
//   caveat  building `org` + a shadowy hooded "?"; Q/A `rows` [{q, a, cue}] (<= 3); a beacon + `police` pill and a
//           cartoon investigator with a magnifier + `firm` pill.  cues: policeCue, firmCue
// Pills slide to stay inside x 135-840; Q/A rows shrink to fit 700 px.
const RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, P = info.params || {}, D = info.duration;
  const K = safeKit(ctx, H);
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D);
  else if (mode === 'story') story(ctx, t, info, H, K, P, D, at);
  else if (mode === 'data') data(ctx, t, info, H, K, P, D, at);
  else if (mode === 'safe') safe(ctx, t, info, H, K, P, D, at);
  else if (mode === 'scam') scam(ctx, t, info, H, K, P, D, at);
  else caveat(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

// pills clamped to stay inside x 135-840 (the safe box after the template zoom)
function safeKit(ctx, H) {
  const K0 = H.kit, K = Object.create(K0);
  Object.defineProperty(K, 'drawLabel', { value: (c, x, y, k, o = {}) => {
    const sz = o.size || 24;
    c.save(); c.font = H.font('ui', sz); c.letterSpacing = '1px';
    const w = c.measureText(String(o.text || '')).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0);
    c.restore();
    K0.drawLabel(c, H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)), y, k, o);
  } });
  return K;
}

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D) {
  const ACC = info.accent;
  const tStamp = Math.min(1.0, D * 0.35);
  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 740 }, { t: D, zoom: 1.08, x: 487, y: 720 }]);
  if (t > tStamp + 0.2) K.cameraShake(ctx, t, tStamp + 0.25, 0.35, 8);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const alarm = 0.5 + 0.5 * Math.sin(t * 9);
  ctx.save(); ctx.globalAlpha = 0.06 + 0.06 * alarm; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  const HX = [235, 487, 740];
  HX.forEach((x, i) => house(ctx, H, K, x, 1000, 0.95, { t, seed: i, color: ['#3f4a86', '#4a3f7a', '#365a7a'][i], alarm: i === 1 ? alarm : 0 }));
  // drone overhead with a red tractor beam fanning down over the houses
  const dx = 487 + Math.sin(t * 1.3) * 14, dy = 600 + K.bob(t, 8, 1.1);
  beam(ctx, H, dx, dy + 40, 140, 360, 1000 - 240, 0.55);
  // pins lift off each roof and rise into the drone, looping (already mid-flight at t = 0)
  for (let i = 0; i < 12; i++) {
    const hx = HX[i % 3], born = -2.0 + i * 0.27, age = ((t - born) % 3.24 + 3.24) % 3.24;
    const u = H.clamp(age / 1.5); if (u >= 1) continue;
    const e = H.easeInOutCubic(u);
    const x = H.lerp(hx, dx, e) + Math.sin(u * 7 + i) * 10 * (1 - u), y = H.lerp(760, dy + 40, e);
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 5, u * 8 + 0.2); pin(ctx, H, x, y, 0.9 - 0.45 * u, ACC); ctx.restore();
  }
  // the next pin on each roof wobbles before it lifts
  HX.forEach((x, i) => { const w = Math.sin(t * 12 + i * 2) * 0.12; ctx.save(); ctx.translate(x, 770); ctx.rotate(w); pin(ctx, H, 0, 0, 0.9, ACC); ctx.restore(); });
  drone(ctx, H, K, dx, dy, 1.0, { t, hot: 1 });
  const tagP = K.popIn(t, 0.1, 0.35);
  if (tagP > 0) K.drawLabel(ctx, dx + 210, dy + 20, tagP, { text: P.tag || 'AI tools', size: 28, accent: true });
  K.drawStamp(ctx, 690, 1040, 0.78, { kind: 'cross', text: P.stamp || 'ACCESSED', land: (t - tStamp) / 0.55 });
}

function story(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tDate = at(P.dateCue, D * 0.15) - 0.2, tAg = at(P.agentCue, D * 0.35) - 0.2;
  const tShut = at(P.shutCue, D * 0.72) - 0.15, tPatch = at(P.patchCue, D * 0.86) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: tShut, zoom: 1.03, x: 500, y: 760 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const FX = 590, FW = 440, top = 640;
  const alarm = t > tAg && t < tShut ? 0.5 + 0.5 * Math.sin((t - tAg) * 8) : 0;
  facade(ctx, H, K, FX, 1000, { t, org: P.org || 'Company', alarm, top, w: FW });
  // a crack in the wall (the way in), glowing red while it is open
  const cx = FX - 60, cy = 870;
  const open = t > tAg ? H.clamp((t - tAg) / 0.5) : 0, patched = H.clamp((t - tPatch) / 0.4);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = H.mixHex('#151a33', RED, open * (1 - patched) * (0.6 + 0.4 * Math.sin(t * 6))); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(cx - 10, cy - 80); ctx.lineTo(cx + 14, cy - 40); ctx.lineTo(cx - 8, cy); ctx.lineTo(cx + 18, cy + 40); ctx.lineTo(cx, cy + 80); ctx.stroke();
  ctx.restore();
  if (open > 0 && patched < 1) K.glow(ctx, cx, cy, 110, RED, 0.35 * open * (1 - patched));
  // the attackers on the left: hooded figure + drone probing the crack with packets
  const shutK = H.clamp((t - tShut) / 0.35);
  const bounce = t > tShut ? Math.sin(H.clamp((t - tShut) / 0.6) * Math.PI) * 60 : 0;
  const hIn = H.clamp((t - 0.1) / 1.6), hx = H.lerp(-80, 215, H.easeOutCubic(hIn));
  hooded(ctx, H, K, hx, 1030, 1.0, { t, walk: hIn < 1, acc: ACC });
  const dx = 250 - bounce, dy = 750 + K.bob(t, 8, 1.2);
  if (t > tAg && t < tShut + 0.2) {
    for (let i = 0; i < 6; i++) {
      const u = ((t - tAg) * 1.3 + i / 6) % 1;
      const x = H.lerp(dx + 60, cx - 10, u), y = H.lerp(dy + 10, cy, u) - Math.sin(u * Math.PI) * 30;
      ctx.save(); ctx.globalAlpha = (1 - u) * 0.9 * (1 - shutK); H.roundRect(ctx, x - 12, y - 8, 24, 16, 5); ctx.fillStyle = RED; ctx.fill(); ctx.restore();
    }
  }
  drone(ctx, H, K, dx, dy, 0.85, { t, hot: t < tShut ? 1 : 0.4, tilt: -0.2 * (bounce / 60) });
  // shutter slams down over the cracked wall section
  if (t > tShut) {
    const k = H.easeOutCubic(shutK), x0 = FX - FW / 2 + 20, w = 210, y0 = top + 120, h = 1000 - y0;
    ctx.save(); H.roundRect(ctx, x0, y0, w, h * k, 8); ctx.fillStyle = '#8b93aa'; ctx.fill();
    ctx.clip(); ctx.strokeStyle = '#6b738a'; ctx.lineWidth = 4;
    for (let y = y0 + 18; y < y0 + h * k; y += 22) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke(); }
    ctx.restore();
    if (shutK < 1) K.cameraShake(ctx, t, tShut + 0.3, 0.25, 6);
    const sp = K.popIn(t, tShut + 0.25, 0.4);
    if (sp > 0) K.drawLabel(ctx, x0 + w / 2, y0 + 70, sp, { text: P.shut || 'Shut out', size: 26 });
  }
  // patch plate: a big check sticker on the shutter
  if (t > tPatch) {
    const pp = K.popIn(t, tPatch, 0.45), px = FX - FW / 2 + 125, py = 905;
    ctx.save(); ctx.translate(px, py); ctx.rotate(-0.08); ctx.scale(pp, pp);
    H.roundRect(ctx, -90, -40, 180, 80, 16); ctx.fillStyle = ACC; ctx.fill();
    ctx.font = H.font('display', 30); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.patch || 'PATCHED', 0, 2);
    ctx.restore();
  }
  // pills
  const dp = K.popIn(t, tDate, 0.4); if (dp > 0) K.drawLabel(ctx, 487, 560, dp, { text: P.date || 'Date', size: 30, dot: true });
  const ap = K.popIn(t, tAg, 0.4); if (ap > 0) K.drawLabel(ctx, 300, 650, ap, { text: P.agent || 'AI tools', size: 28, accent: true });
}

function data(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const rows = (P.rows || [{ k: 'NAME', v: '•••' }, { k: 'EMAIL', v: '•••' }, { k: 'PHONE', v: '•••' }, { k: 'ADDRESS', v: '•••' }]).slice(0, 4);
  const cs = (P.countries || []).slice(0, 4);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  const X0 = 140, Y0 = 440, W = 440, RH = 96, Hh = 100 + rows.length * RH;
  K.shadow(ctx, X0 + W / 2, Y0 + Hh + 30, W * 0.9);
  H.roundRect(ctx, X0, Y0, W, Hh, 28); ctx.fillStyle = '#eef1f8'; ctx.fill();
  H.roundRect(ctx, X0, Y0, W, 84, 28); ctx.fillStyle = '#3b4672'; ctx.fill(); ctx.fillRect(X0, Y0 + 56, W, 28);
  ctx.fillStyle = '#c9d2ea'; ctx.beginPath(); ctx.arc(X0 + 52, Y0 + 42, 22, 0, Math.PI * 2); ctx.fill();
  ctx.font = H.font('bold', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(P.account || 'Account', X0 + 92, Y0 + 44);
  const tr = rows.map((r, i) => at(r.cue, D * (0.1 + 0.12 * i)) - 0.15 + (i > 0 && r.cue && r.cue === rows[i - 1].cue ? 0.35 : 0));
  rows.forEach((r, i) => {
    const y = Y0 + 104 + i * RH, on = H.clamp((t - tr[i]) / 0.3), pulse = on > 0 ? 0.5 + 0.5 * Math.sin((t - tr[i]) * 5) : 0;
    H.roundRect(ctx, X0 + 22, y, W - 44, RH - 14, 16);
    ctx.fillStyle = on > 0 ? H.mixHex('#dfe4f2', ACC, 0.45 + 0.25 * pulse) : '#dfe4f2'; ctx.fill();
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#3b4672'; ctx.textAlign = 'left'; ctx.fillText(r.k, X0 + 44, y + 24);
    ctx.font = H.font('bold', 30); ctx.fillStyle = '#141829'; ctx.fillText(r.v, X0 + 44, y + 58);
    if (i === rows.length - 1) { ctx.save(); ctx.translate(X0 + W - 70, y + 44); pin(ctx, H, 0, 18, 0.55, on > 0 ? RED : '#9aa3b8'); ctx.restore(); }
  });
  // globe (right) that the copies fly to
  const GX = 705, GB = 735;
  K.drawGlobe(ctx, GX, GB, 1.25, { t, arcs: 3, progress: H.clamp(t / 2) });
  rows.forEach((r, i) => {
    if (t < tr[i]) return;
    for (let j = 0; j < 3; j++) {
      const age = t - tr[i] - j * 0.7; if (age < 0) continue;
      const u = (age % 2.1) / 2.1, e = H.easeInOutCubic(u);
      const x = H.lerp(X0 + W - 30, GX, e), y = H.lerp(Y0 + 150 + i * RH, GB - 110, e) - Math.sin(u * Math.PI) * 80;
      ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 4, u * 6); card(ctx, H, x, y, 0.7, ACC, i); ctx.restore();
    }
  });
  // country pills stack under the globe
  cs.forEach((c, i) => {
    const tc = at(c.cue, D * (0.6 + 0.08 * i)) - 0.2, p = K.popIn(t, tc, 0.4);
    if (p > 0) K.drawLabel(ctx, GX, 805 + i * 62, p, { text: c.text, size: 28, dot: true, accent: i === cs.length - 1 && t > tc + 0.6 });
  });
}

function safe(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const items = (P.items || [{ text: 'Passwords' }, { text: 'Cards' }, { text: 'Bank' }]).slice(0, 3);
  const tI = items.map((it, i) => at(it.cue, D * (0.15 + 0.12 * i)) - 0.15);
  const tSt = at(P.stampCue, D * 0.55) - 0.1, tCh = at(P.changeCue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 470, y: 740 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  // the safe: 3 drawers
  const X0 = 160, Y0 = 470, W = 410, DH = 150;
  K.shadow(ctx, X0 + W / 2, Y0 + 3 * DH + 40, W);
  H.roundRect(ctx, X0 - 16, Y0 - 16, W + 32, 3 * DH + 32, 24); ctx.fillStyle = '#4a5270'; ctx.fill();
  items.forEach((it, i) => {
    const y = Y0 + i * DH, k = H.clamp((t - tI[i]) / 0.35);
    H.roundRect(ctx, X0, y + 6, W, DH - 12, 16); ctx.fillStyle = H.mixHex('#8b93aa', '#aeb6cc', k); ctx.fill();
    H.roundRect(ctx, X0 + 24, y + 30, 250, 50, 10); ctx.fillStyle = '#eef1f8'; ctx.fill();
    ctx.font = H.font('bold', 28); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const ft = H.fitText(ctx, it.text, 'bold', 28, 18, 230); ctx.font = ft.font; ctx.fillText(it.text, X0 + 38, y + 56);
    H.roundRect(ctx, X0 + 24, y + 96, 120, 14, 7); ctx.fillStyle = '#6b738a'; ctx.fill();
    if (k > 0) K.glow(ctx, X0 + W - 70, y + 70, 70, ACC, 0.3 * k);
    K.drawLock(ctx, X0 + W - 70, y + 118, 0.7, { open: 1 - H.easeOutCubic(k), shadow: false });
  });
  // drone on the right tries and bounces off a shield
  const tryK = (t % 2.2) / 2.2, hit = Math.sin(H.clamp(tryK / 0.5) * Math.PI);
  const dx = 760 - 70 * hit, dy = 690 + K.bob(t, 8, 1.3);
  K.drawShield(ctx, 640, 810, 1.2, { check: H.clamp((t - tSt) / 0.4) });
  if (hit > 0.85) K.glow(ctx, 650, 690, 90, ACC, 0.5);
  drone(ctx, H, K, dx, dy, 0.7, { t, hot: 0.6, tilt: 0.15 * hit });
  const bp = K.popIn(t, 0.1, 0.4); if (bp > 0) K.drawLabel(ctx, 700, 560, bp, { text: P.by || 'Per the company', size: 26 });
  K.drawStamp(ctx, 360, 860, 1.05, { kind: 'check', text: P.stamp || 'NOT ACCESSED', land: (t - tSt) / 0.55 });
  const cp = K.popIn(t, tCh, 0.4); if (cp > 0) K.drawLabel(ctx, 487, 995, cp, { text: P.change || 'No change needed', size: 28, accent: true });
}

function scam(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tMsg = at(P.msgCue, D * 0.12) - 0.3, tReal = at(P.realCue, D * 0.35) - 0.2, tAi = at(P.aiCue, D * 0.55) - 0.25;
  const tProof = at(P.proofCue, D * 0.7) - 0.3, tNever = at(P.neverCue, D * 0.88) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 520, y: 730 }]);
  const R = K.world.livingRoomNight(ctx, { t });
  const px = 250, fy = R.sofa.feetY;
  K.drawPerson(ctx, px, fy, 1.6, { t, pose: 'sit-phone', seat: false, mood: t > tProof ? 'worried' : 'neutral', shirt: 2, hair: 2, hairStyle: 'long', skin: 1, seed: 3, look: 0.5 });
  // dotted link from the person's phone to the call-out
  const cp = K.popIn(t, Math.max(0.05, tMsg - 0.4), 0.45);
  if (cp <= 0) return;
  const X0 = 470, X1 = 830, Y0 = 450, Y1 = 960;
  ctx.save(); ctx.setLineDash([6, 10]); ctx.strokeStyle = H.rgba(ACC, 0.6 * cp); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(px + 60, fy - 230); ctx.lineTo(X0, 700); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate((X0 + X1) / 2, (Y0 + Y1) / 2); ctx.scale(0.8 + 0.2 * cp, 0.8 + 0.2 * cp); ctx.globalAlpha = H.clamp(cp * 2); ctx.translate(-(X0 + X1) / 2, -(Y0 + Y1) / 2);
  H.roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 40); ctx.fillStyle = '#0c0e1a'; ctx.fill();
  H.roundRect(ctx, X0 + 12, Y0 + 12, X1 - X0 - 24, Y1 - Y0 - 24, 30); ctx.fillStyle = '#eef1f8'; ctx.fill();
  // header: sender
  H.roundRect(ctx, X0 + 12, Y0 + 12, X1 - X0 - 24, 84, 30); ctx.fillStyle = '#dfe4f2'; ctx.fill(); ctx.fillRect(X0 + 12, Y0 + 60, X1 - X0 - 24, 36);
  ctx.beginPath(); ctx.arc(X0 + 60, Y0 + 54, 22, 0, Math.PI * 2); ctx.fillStyle = '#9aa3b8'; ctx.fill();
  ctx.font = H.font('bold', 26); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(P.from || 'Delivery Help', X0 + 96, Y0 + 54);
  // the message bubble
  const msg = String(P.msg || 'Hi Jo! Your order to 12 Maple St is on hold. Verify your account:');
  const bx = X0 + 32, bw = X1 - X0 - 64, by = Y0 + 122;
  ctx.font = H.font('ui', 25);
  const lines = H.wrap(ctx, msg, 'ui', 25, bw - 40);
  const bh = 34 + lines.length * 34 + 66;
  const mp = K.popIn(t, tMsg, 0.4);
  if (mp > 0) {
    ctx.save(); ctx.translate(bx, by); ctx.scale(mp, mp);
    if (t > tAi) { // AI polish: a soft glow and sparkles around the bubble
      const g = H.clamp((t - tAi) / 0.4);
      K.glow(ctx, bw / 2, bh / 2, bw * 0.7, ACC, 0.25 * g);
      for (let i = 0; i < 5; i++) { const a = t * 1.5 + i * 1.3, sx = bw / 2 + Math.cos(a) * (bw * 0.55), sy = bh / 2 + Math.sin(a * 1.2) * (bh * 0.6); sparkle(ctx, sx, sy, 10 + 5 * Math.sin(t * 6 + i), ACC, g); }
    }
    H.roundRect(ctx, 0, 0, bw, bh, 22); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = '#c9d2ea'; ctx.stroke();
    const hi = P.hi || ['Jo', '12 Maple St'], hk = H.clamp((t - tReal) / 0.35);
    ctx.font = H.font('ui', 25); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    lines.forEach((ln, i) => {
      const ly = 34 + i * 34;
      if (hk > 0) hi.forEach((w) => {
        const j = ln.indexOf(w); if (j < 0) return;
        const x0 = 20 + ctx.measureText(ln.slice(0, j)).width, ww = ctx.measureText(w).width;
        H.roundRect(ctx, x0 - 4, ly - 17, (ww + 8) * hk, 34, 8); ctx.fillStyle = H.rgba(ACC, 0.75); ctx.fill();
      });
      ctx.fillStyle = '#141829'; ctx.fillText(ln, 20, ly);
    });
    H.roundRect(ctx, 20, bh - 58, bw - 40, 44, 22); ctx.fillStyle = '#4a7dff'; ctx.fill();
    ctx.font = H.font('bold', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(P.link || 'Tap to verify', bw / 2, bh - 36);
    ctx.restore();
  }
  // second bubble: the ask, crossed out
  const ap = K.popIn(t, tNever - 0.35, 0.4);
  if (ap > 0) {
    const ay = by + bh + 36;
    ctx.save(); ctx.translate(bx + bw, ay); ctx.scale(ap, ap);
    ctx.font = H.font('bold', 28); const tw = ctx.measureText(P.ask || 'Your password?').width + 44;
    H.roundRect(ctx, -tw, 0, tw, 64, 22); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#c9d2ea'; ctx.stroke();
    ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.ask || 'Your password?', -tw / 2, 33);
    ctx.restore();
  }
  ctx.restore();
  // magnifier over the bubble on proofCue
  if (t > tProof) {
    const k = H.easeOutCubic(H.clamp((t - tProof) / 0.6)), mx = H.lerp(900, 640, k) + Math.sin(t * 1.6) * 30 * k, my = 640 + Math.cos(t * 1.3) * 16;
    ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#2b3150'; ctx.beginPath(); ctx.arc(mx, my, 62, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(200,220,255,0.16)'; ctx.fill();
    ctx.lineCap = 'round'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(mx + 44, my + 44); ctx.lineTo(mx + 96, my + 96); ctx.stroke(); ctx.restore();
  }
  // pills on the left (above the person)
  const p1 = K.popIn(t, tReal + 0.3, 0.4); if (p1 > 0) K.drawLabel(ctx, 290, 500, p1, { text: P.real || 'Looks real', size: 28 });
  const p2 = K.popIn(t, tAi, 0.4); if (p2 > 0) K.drawLabel(ctx, 290, 560, p2, { text: P.polished || 'AI-polished', size: 28, accent: true });
  if (t > tProof) {
    const p3 = K.popIn(t, tProof, 0.4);
    ctx.save(); K.drawLabel(ctx, 290, 620, p3, { text: P.proof || 'Clean ≠ proof', size: 28 }); ctx.restore();
  }
  if (t > tNever) {
    K.drawStamp(ctx, 668, 1010, 0.48, { kind: 'cross', text: P.never || 'NEVER', land: (t - tNever) / 0.5 });
    const np = K.popIn(t, tNever + 0.4, 0.4);
    if (np > 0) K.drawLabel(ctx, 290, 680, np, { text: P.neverBy || 'They never ask', size: 26, accent: true });
  }
}

function caveat(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const rows = (P.rows || [{ q: 'Who?', a: 'Unknown' }]).slice(0, 3);
  const tR = rows.map((r, i) => at(r.cue, D * (0.1 + 0.15 * i)) - 0.25);
  const tPol = at(P.policeCue, D * 0.75) - 0.3, tFirm = at(P.firmCue, D * 0.88) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const FX = 660, FW = 330, top = 790;
  facade(ctx, H, K, FX, 1000, { t, org: P.org || 'Company', alarm: 0, top, w: FW });
  // beacon on the roof, flashing red / blue once law enforcement is named
  const pk = H.clamp((t - tPol) / 0.3);
  if (pk > 0) {
    const ph = Math.floor(t * 4) % 2, bx = FX + 90, by = top - 30;
    H.roundRect(ctx, bx - 50, by - 10, 100, 26, 10); ctx.fillStyle = '#20253f'; ctx.fill();
    H.roundRect(ctx, bx - 44, by - 26, 40, 22, 8); ctx.fillStyle = ph ? '#ff4d4d' : '#5a2a2a'; ctx.fill();
    H.roundRect(ctx, bx + 4, by - 26, 40, 22, 8); ctx.fillStyle = ph ? '#2a3a6a' : '#4d7dff'; ctx.fill();
    K.glow(ctx, ph ? bx - 24 : bx + 24, by - 16, 140, ph ? '#ff4d4d' : '#4d7dff', 0.45 * pk);
    K.drawLabel(ctx, bx - 20, by - 40, K.popIn(t, tPol, 0.4), { text: P.police || 'Law enforcement', size: 26 });
  }
  // shadowy hooded figure, faded, with a big "?"
  ctx.save(); ctx.globalAlpha = 0.55 + 0.1 * Math.sin(t * 2);
  hooded(ctx, H, K, 220, 1030, 1.05, { t, acc: ACC });
  ctx.restore();
  ctx.font = H.font('display', 110); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC;
  ctx.fillText('?', 225 + Math.sin(t * 3) * 6, 715 - Math.abs(Math.sin(t * 2.4)) * 10);
  // investigator with a magnifier walks in from the left
  if (t > tFirm - 0.6) {
    const k = H.clamp((t - tFirm + 0.6) / 1.2), ix = H.lerp(-60, 430, H.easeOutCubic(k));
    K.drawPerson(ctx, ix, 1035, 1.15, { t, walk: k < 1 ? t : undefined, pose: k < 1 ? 'stand' : 'point', mood: 'neutral', shirt: 4, hair: 3, hairStyle: 'short', skin: 2, seed: 8 });
    if (k >= 1) {
      const mx = ix + 95, my = 770 + Math.sin(t * 2) * 8;
      ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = '#2b3150'; ctx.beginPath(); ctx.arc(mx, my, 34, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(200,220,255,0.2)'; ctx.fill(); ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(mx - 24, my + 24); ctx.lineTo(mx - 52, my + 52); ctx.stroke(); ctx.restore();
    }
    const fp = K.popIn(t, tFirm, 0.4); if (fp > 0) K.drawLabel(ctx, 400, 745, fp, { text: P.firm || 'Security firm', size: 26, accent: true });
  }
  // the Q / A rows (top)
  rows.forEach((r, i) => {
    const p = K.popIn(t, tR[i], 0.4); if (p <= 0) return;
    qa(ctx, H, K, 487, 505 + i * 64, p, r.q, r.a, ACC);
  });
}

// ---------------------------------------------------------------- props
function qa(ctx, H, K, cx, cy, p, q, a, acc) {
  ctx.save(); ctx.font = H.font('bold', 30); const qw = ctx.measureText(q).width; ctx.font = H.font('ui', 28); const aw = ctx.measureText(a).width;
  const w = qw + aw + 90, h = 56, fit = Math.min(1, 700 / w);
  ctx.translate(cx, cy); ctx.scale(p * fit, p * fit);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 28); ctx.fillStyle = 'rgba(10,12,22,0.88)'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = H.rgba(acc, 0.6); ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = H.font('bold', 30); ctx.fillStyle = acc; ctx.fillText(q, -w / 2 + 30, 1);
  ctx.font = H.font('ui', 28); ctx.fillStyle = '#ffffff'; ctx.fillText(a, -w / 2 + 60 + qw, 1);
  ctx.restore();
}
function sparkle(ctx, x, y, r, col, a) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill(); ctx.restore();
}
// red tractor beam: a trapezoid from the drone down to the rooftops
function beam(ctx, H, x, y, w0, w1, y1, a) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(x, y, x, y1); g.addColorStop(0, H.rgba(RED, a)); g.addColorStop(1, H.rgba(RED, 0.04));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w0 / 2, y); ctx.lineTo(x + w0 / 2, y); ctx.lineTo(x + w1, y1); ctx.lineTo(x - w1, y1); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a small cartoon house, bottom-centre anchored, ~200x230 at scale 1
function house(ctx, H, K, x, y, s, o) {
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 220);
  H.roundRect(ctx, -95, -150, 190, 150, 8); ctx.fillStyle = o.color || '#3f4a86'; ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(40, -150, 55, 150);
  ctx.beginPath(); ctx.moveTo(-115, -142); ctx.lineTo(0, -232); ctx.lineTo(115, -142); ctx.closePath(); ctx.fillStyle = '#272c4e'; ctx.fill();
  H.roundRect(ctx, -22, -82, 44, 82, 6); ctx.fillStyle = '#1a1e36'; ctx.fill();
  for (const wx of [-62, 62]) {
    const lit = 0.55 + 0.25 * Math.sin(t * 0.7 + wx + (o.seed || 0));
    H.roundRect(ctx, wx - 22, -122, 44, 40, 6); ctx.fillStyle = H.rgba('#ffd98a', lit); ctx.fill();
  }
  if (o.alarm > 0) K.glow(ctx, 0, -100, 120, RED, 0.3 * o.alarm);
  ctx.restore();
}
// a location pin with a little house glyph (the address), centre anchored ~60x80 at scale 1
function pin(ctx, H, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.glow(ctx, 0, -10, 46, col, 0.35);
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-14, 18, -34, 2, -34, -18); ctx.arc(0, -18, 34, Math.PI, 0); ctx.bezierCurveTo(34, 2, 14, 18, 0, 40); ctx.closePath();
  ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = '#141829'; ctx.beginPath(); ctx.moveTo(-15, -16); ctx.lineTo(0, -30); ctx.lineTo(15, -16); ctx.closePath(); ctx.fill(); ctx.fillRect(-11, -17, 22, 16);
  ctx.restore();
}
// building facade with a text name sign (no logo); centre x, ground y
function facade(ctx, H, K, cx, gy, o) {
  const w = o.w || 720, top = o.top || 480, x0 = cx - w / 2;
  K.shadow(ctx, cx, gy, w + 60);
  H.roundRect(ctx, x0, top, w, gy - top, 14); ctx.fillStyle = '#323a68'; ctx.fill();
  ctx.save(); H.roundRect(ctx, x0, top, w, gy - top, 14); ctx.clip(); ctx.fillStyle = '#2a3159'; ctx.fillRect(x0 + w * 0.82, top, w, gy - top);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) {
    const lit = H.hash(r * 6 + c, 7) > 0.6; ctx.fillStyle = lit ? 'rgba(255,217,138,0.25)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x0 + 24 + c * (w / 6), top + 100 + r * 70, w / 6 - 30, 34);
  }
  ctx.restore();
  H.roundRect(ctx, x0 - 14, top - 18, w + 28, 28, 10); ctx.fillStyle = '#4b5490'; ctx.fill();
  ctx.save(); ctx.font = H.font('display', 40); const name = String(o.org || '').toUpperCase();
  const ft = H.fitText(ctx, name, 'display', 40, 24, w - 80); ctx.font = ft.font;
  const sw = ctx.measureText(name).width + 60;
  H.roundRect(ctx, cx - sw / 2, top + 16, sw, 62, 14); ctx.fillStyle = '#141829'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, cx, top + 48);
  ctx.restore();
  if (o.alarm > 0) { K.glow(ctx, x0 + w - 40, top + 40, 160, RED, 0.45 * o.alarm); ctx.beginPath(); ctx.arc(x0 + w - 40, top + 46, 16, 0, Math.PI * 2); ctx.fillStyle = H.mixHex('#7a2a26', RED, o.alarm); ctx.fill(); }
}
// hovering "AI tool" drone: dark rounded body, red visor eyes, two rotors (centre anchored, ~200x130 at scale 1)
function drone(ctx, H, K, x, y, s, o) {
  const t = o.t || 0, hot = o.hot == null ? 1 : o.hot;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
  for (const sx of [-70, 70]) {
    ctx.fillStyle = '#4a5270'; ctx.fillRect(sx - 5, -64, 10, 30);
    const w = 60 * Math.abs(Math.cos(t * 30 + sx));
    H.roundRect(ctx, sx - w, -70, w * 2, 10, 5); ctx.fillStyle = 'rgba(200,210,235,0.75)'; ctx.fill();
  }
  H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.fillStyle = '#2b3150'; ctx.fill();
  ctx.save(); H.roundRect(ctx, -90, -40, 180, 90, 40); ctx.clip(); ctx.fillStyle = '#20253f'; ctx.fillRect(30, -40, 80, 90); ctx.restore();
  H.roundRect(ctx, -60, -16, 120, 40, 20); ctx.fillStyle = '#0a0c18'; ctx.fill();
  const pulse = 0.6 + 0.4 * Math.sin(t * 7);
  K.glow(ctx, 0, 4, 90, RED, 0.5 * pulse * hot);
  ctx.beginPath(); ctx.ellipse(-20, 4, 11, 9, 0, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
  ctx.beginPath(); ctx.ellipse(20, 4, 11, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
// a data card (person icon, @, phone or pin glyph by kind), centre anchored ~76x56 at scale 1
function card(ctx, H, x, y, s, acc, kind) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.glow(ctx, 0, 0, 50, acc, 0.25);
  H.roundRect(ctx, -38, -28, 76, 56, 10); ctx.fillStyle = '#eef1f8'; ctx.fill();
  ctx.fillStyle = '#3b4672';
  if (kind === 1) { ctx.font = H.font('display', 34); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('@', 0, 2); }
  else if (kind === 2) { H.roundRect(ctx, -10, -20, 20, 40, 5); ctx.fill(); ctx.fillStyle = '#eef1f8'; ctx.fillRect(-6, -14, 12, 24); }
  else if (kind === 3) { ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); pin(ctx, H, 0, 4, 0.55, acc); }
  else { ctx.beginPath(); ctx.arc(-14, -6, 9, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(-14, 16, 14, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#b9c1d6'; ctx.fillRect(4, -10, 24, 6); ctx.fillRect(4, 4, 18, 6); }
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
  ctx.strokeStyle = cloak; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(48, -122); ctx.lineTo(62, -132); ctx.stroke();
  ctx.save(); ctx.translate(70, -138); ctx.rotate(-0.25);
  H.roundRect(ctx, -16, -22, 32, 44, 5); ctx.fillStyle = '#0c0d18'; ctx.fill();
  H.roundRect(ctx, -12, -18, 24, 36, 3); ctx.fillStyle = o.acc || '#ffe14a'; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}
