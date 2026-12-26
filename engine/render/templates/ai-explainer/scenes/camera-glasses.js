// Scene "camera-glasses" (full frame, one beat per mode). "A court / regulator stops sales of camera glasses":
// generic cartoon camera glasses (rounded frames, a tiny camera dot in one corner, a tiny recording LED in the other;
// no brand shapes, no logos), a shop display, a courtroom, a street. First used 2026-12-26 ("meta-glasses-ban": a
// court halts sales of a company's camera smart glasses over bystander privacy). Company / court / groups appear only
// as TEXT pills; the judge, wearers and passers-by are generic kit cartoons.
// modes (params.mode):
//   hook    cold open: night shop display, three pairs of camera glasses on stands with blinking LEDs and `tag` price
//           tags; a gavel is already swinging at frame 0, a cross stamp (`stamp`) slams on the middle pair (~0.5 s), a
//           box pops up and the glasses fly into it (1.1-2.3 s); `place` on the shop sign.
//   court   courtroom: `court` pill (courtCue), `date` pill (dateCue), glasses on the bench + `company` tag; the judge
//           strikes the gavel (gavelCue), a cross stamp `stamp` lands on the glasses (stampCue), the date pill swaps to
//           `now` (nowCue); three people walk in with `groups` name pills (groupsCue).
//   fine    night street, a tower with a `who` pill (whoCue); a ticket (`ticket`, `prefix` + `amount` counting up,
//           `per`) on amountCue; a day calendar from `startDay` of `month` flips (startCue) + `start` pill; coins
//           (`symbol`) fill a meter up to a dashed cap line, `cap` pill (capCue).
//   street  dusk street: a wearer in camera glasses; a close-up inset of the glasses (designCue) + `design` pill; the
//           tiny LED gets a pulsing ring + `light` pill (lightCue); a passer-by (`you` pill) walks in, a recording cone
//           + `rec` badge (filmCue); the passer stays unaware (unawareCue: `unaware` pill).
//   blame   courtroom: `claimHead`/`claim` card (claimCue) gets a `noStamp` cross (noCue); `rulingHead`/`ruling` card
//           with a check (rulingCue); below, a wearer and a `company` counter with a blame arrow (`blame` pill) that
//           swings from the wearer to the company (`blameToo` pill, rulingCue); then (aiCue) recorded clips fly toward
//           the kit robot (`ai` pill) and are stopped by a barrier with a `blockStamp` cross + `aiNo` pill.
//   appeal  courtroom: `banner` + `sub` card (bannerCue); verbatim quote card (`by`, `quote`, typed on quoteCue; only
//           when `quote` is given); `appeal` pill with an hourglass (appealCue); `stands` pill with a lock
//           (standsCue); a wearer walks in with an `owners` check pill (ownersCue).
// params (all optional): mode ("hook"), place ("COUNTRY"), tag ("NEW"), stamp (hook "BANNED" / court "STOP"),
//   court ("Court"), company ("Company"), date ("DATE"), now ("Effective immediately"), groups (["Group one",
//   "Group two", "Group three"], up to 3), who ("Company"), ticket ("PENALTY"), prefix ("$"), amount (100000),
//   per ("per day"), month ("JAN"), startDay (1), start ("From DATE"), symbol (coin glyph; prefix's first char, "$"),
//   cap ("Capped at AMOUNT"), design ("Discreet design"), light ("Tiny recording light"), you ("YOU"), rec ("REC"),
//   unaware ("Didn't notice?"), claimHead ("COMPANY ARGUED"), claim ("Claim"), noStamp ("NO"), rulingHead
//   ("THE COURT"), ruling ("Ruling"), blame ("blame"), blameToo ("responsible too"), ai ("AI training"), blockStamp
//   ("BLOCKED"), aiNo ("No AI training"), banner ("INTERIM RULING"), sub ("Not the final word"), by ("Spokesperson"),
//   quote (none: no quote card), appeal ("Appeal"), stands ("Ban stays in force"), owners ("Owners can keep them"),
//   cues courtCue, dateCue, gavelCue, stampCue, nowCue, groupsCue, whoCue, amountCue, startCue, capCue, designCue,
//   lightCue, filmCue, unawareCue, claimCue, noCue, rulingCue, aiCue, bannerCue, quoteCue, appealCue, standsCue,
//   ownersCue. "" hides a pill. Defaults are generic placeholders: pass the story's names and figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay inside
//   x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-26).
// Helpers worth reusing: glassesFront (front view of camera glasses, LED 0..1), faceGlasses (the glasses on a kit
//   person's face, drawPerson geometry), frameTile (a recorded-clip tile), hourglass, gavelHit (rest/raise/strike).
// Fits: a device sales ban / recall, a court or regulator order against a gadget, camera wearables and bystander
//   privacy, covert filming, "who is responsible: user or maker".

const TAU = Math.PI * 2;
const circ = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); };

function pill(K, ctx, x, y, k, text, o = {}) { if (k > 0 && text) K.drawLabel(ctx, x, y, Math.min(1.05, k), Object.assign({ text, size: o.size || 30 }, o)); }
function card(ctx, H, cx, cy, w, h, o = {}) {
  H.roundRect(ctx, cx - w / 2, cy - h / 2, w, h, o.r || 26); ctx.fillStyle = o.fill || 'rgba(10,12,26,0.92)'; ctx.fill();
  if (o.stroke) { ctx.lineWidth = o.lw || 4; ctx.strokeStyle = o.stroke; H.roundRect(ctx, cx - w / 2, cy - h / 2, w, h, o.r || 26); ctx.stroke(); }
}
function text(ctx, H, s, x, y, kind, size, col, align = 'center', maxW = 0) {
  ctx.font = H.font(kind, size);
  if (maxW) { let sz = size; while (sz > 20 && ctx.measureText(s).width > maxW) { sz -= 2; ctx.font = H.font(kind, sz); } }
  ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}
const pick = (v, d) => (v == null ? d : v);
let FIT = 0.86;
function fitT(ctx) { if (FIT !== 1) { ctx.translate(487, 1030); ctx.scale(FIT, FIT); ctx.translate(-487, -1030); } }
const ledBlink = (t, rate = 1.6, ph = 0) => (((t * rate + ph) % 1) < 0.45 ? 1 : 0.15);

// Camera glasses, front view, centred at (x, y); ~300 x 92 at s = 1. o.led 0..1, o.rot.
function glassesFront(ctx, H, K, x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  const F = o.frame || '#1d2138', FL = '#3b4270';
  ctx.fillStyle = F;
  H.roundRect(ctx, -152, -40, 26, 14, 6); ctx.fill(); H.roundRect(ctx, 126, -40, 26, 14, 6); ctx.fill();
  for (const sx of [-1, 1]) {
    const cx = sx * 70;
    H.roundRect(ctx, cx - 62, -46, 124, 92, 30); ctx.fillStyle = F; ctx.fill();
    H.roundRect(ctx, cx - 50, -34, 100, 70, 22);
    const g = ctx.createLinearGradient(cx - 50, -34, cx + 50, 36); g.addColorStop(0, '#5f70b0'); g.addColorStop(1, '#232a52');
    ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.20)'; ctx.beginPath(); ctx.moveTo(cx - 36, -26); ctx.lineTo(cx - 14, -26); ctx.lineTo(cx - 34, 22); ctx.lineTo(cx - 46, 22); ctx.closePath(); ctx.fill();
  }
  H.roundRect(ctx, -16, -32, 32, 16, 8); ctx.fillStyle = F; ctx.fill();
  ctx.fillStyle = FL; H.roundRect(ctx, -124, -46, 96, 8, 4); ctx.fill(); H.roundRect(ctx, 28, -46, 96, 8, 4); ctx.fill();
  // camera (left outer corner)
  circ(ctx, -112, -28, 12, '#0b0d18'); circ(ctx, -112, -28, 7.5, '#2f3f78'); circ(ctx, -114.5, -30.5, 2.6, 'rgba(255,255,255,0.75)');
  // recording LED (right outer corner): deliberately tiny
  const led = o.led || 0;
  if (led > 0.02) K.glow(ctx, 112, -28, 24, '#ffffff', 0.45 * led);
  circ(ctx, 112, -28, 4.5, H.mixHex('#3a3f5c', '#ffffff', led));
  ctx.restore();
}

// Camera glasses on a kit person's face (drawPerson geometry: standing head centre y -212, seated -186 at s = 1).
function faceGlasses(ctx, H, K, px, fy, s, o = {}) {
  const t = o.t || 0, seed = o.seed || 0;
  const bob = o.walk != null ? -Math.abs(Math.sin(o.walk * 1.8 * TAU)) * 5 : Math.sin(t * 1.6 + seed) * 1.2;
  const hy = (o.sit ? -186 : -212) + bob + 3;
  ctx.save(); ctx.translate(px, fy); ctx.scale(s, s); if (o.flip) ctx.scale(-1, 1);
  ctx.translate((o.look || 0) * 4, hy);
  ctx.strokeStyle = '#14172a'; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
  for (const ex of [-12, 12]) { H.roundRect(ctx, ex - 10.5, -8, 21, 15, 5); ctx.fillStyle = 'rgba(120,140,220,0.30)'; ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-2, -3); ctx.lineTo(2, -3); ctx.moveTo(-22.5, -4); ctx.lineTo(-32, -7); ctx.moveTo(22.5, -4); ctx.lineTo(32, -7); ctx.stroke();
  circ(ctx, -21, -8, 2.8, '#0b0d18');
  const led = o.led || 0;
  if (led > 0.02) K.glow(ctx, 21, -8, 9, '#ffffff', 0.55 * led);
  circ(ctx, 21, -8, 2, H.mixHex('#3a3f5c', '#ffffff', led));
  ctx.restore();
}

function shopBg(ctx, t, H, K) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#161b3e'); g.addColorStop(0.55, '#232b58'); g.addColorStop(1, '#0c0f24');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 4; i++) K.glow(ctx, 160 + i * 260, 430, 260, '#ffe6b0', 0.10 + 0.02 * Math.sin(t * 1.3 + i));
  H.roundRect(ctx, 60, 400, 960, 660, 18); ctx.fillStyle = '#2a3264'; ctx.fill();
  H.roundRect(ctx, 80, 420, 920, 620, 12); ctx.fillStyle = '#1f2550'; ctx.fill();
  const fg = ctx.createLinearGradient(0, 1040, 0, 1920); fg.addColorStop(0, '#1b2045'); fg.addColorStop(1, '#090b1c');
  ctx.fillStyle = fg; ctx.fillRect(0, 1040, 1080, 880);
  ctx.fillStyle = '#3a4380'; ctx.fillRect(0, 1036, 1080, 8);
}
function stand(ctx, H, x, y) { // display stand, top at y
  H.roundRect(ctx, x - 16, y, 32, 120, 8); ctx.fillStyle = '#4b5594'; ctx.fill();
  H.roundRect(ctx, x - 80, y + 112, 160, 26, 10); ctx.fillStyle = '#5c67aa'; ctx.fill();
  H.roundRect(ctx, x - 60, y - 10, 120, 18, 8); ctx.fillStyle = '#5c67aa'; ctx.fill();
}
function judge(ctx, K, room, t, info, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, room.bench.y + 4); ctx.clip();
  K.drawPerson(ctx, o.x || 770, room.bench.y + 170, 1.3, { t, pose: o.pose || 'stand', flip: true, skin: 2, hair: 4, shirt: '#22263f', hairStyle: 'short', mood: o.mood || 'neutral', talk: o.talk || 0, seed: 3 });
  ctx.restore();
}
function gavelHit(t, at) { // rest -> raise -> strike at `at`
  if (t < at - 0.5) return 1;
  if (t < at) return 1 - Math.min(1, (t - (at - 0.5)) / 0.5);
  return Math.min(1, ((t - at) / 0.14) ** 2);
}
function hourglass(ctx, H, x, y, s, t, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.2) * 0.06);
  ctx.fillStyle = '#d9d2c4'; H.roundRect(ctx, -26, -44, 52, 9, 4); ctx.fill(); H.roundRect(ctx, -26, 35, 52, 9, 4); ctx.fill();
  ctx.strokeStyle = '#e8eefc'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-20, -35); ctx.lineTo(20, -35); ctx.lineTo(3, 0); ctx.lineTo(20, 35); ctx.lineTo(-20, 35); ctx.lineTo(-3, 0); ctx.closePath(); ctx.stroke();
  const k = (t * 0.25) % 1;
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(-16 * (1 - k), -31 + 30 * k); ctx.lineTo(16 * (1 - k), -31 + 30 * k); ctx.lineTo(0, -2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-18, 32); ctx.lineTo(18, 32); ctx.lineTo(18 * (1 - k * 0.6), 32 - 22 * k); ctx.lineTo(-18 * (1 - k * 0.6), 32 - 22 * k); ctx.closePath(); ctx.fill();
  ctx.fillRect(-1.5, -2, 3, 34);
  ctx.restore();
}
function frameTile(ctx, H, x, y, s, a) { // a recorded clip: film frame with a play triangle
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  H.roundRect(ctx, -46, -34, 92, 68, 10); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  H.roundRect(ctx, -38, -26, 76, 52, 6); ctx.fillStyle = '#3b4a86'; ctx.fill();
  circ(ctx, -14, -4, 9, '#f0c9a8'); H.roundRect(ctx, -26, 6, 24, 20, 8); ctx.fillStyle = '#e46f9a'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(10, -12); ctx.lineTo(28, 0); ctx.lineTo(10, 12); ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D, ACC) {
  const tGavel = 0.2, tStamp = 0.35, land = H.clamp((t - tStamp) / 0.5);
  K.camera(ctx, t, [{ t: 0, zoom: 1.16, x: 487, y: 800 }, { t: D, zoom: 1.2, x: 487, y: 805 }]);
  K.cameraShake(ctx, t, tStamp + 0.3, 0.4, 14);
  shopBg(ctx, t, H, K);
  fitT(ctx);
  // shop sign: the place
  card(ctx, H, 487, 540, 460, 76, { fill: '#f4f6fb', r: 20 });
  text(ctx, H, pick(P.place, 'COUNTRY'), 487, 542, 'display', 44, '#1a1f3d', 'center', 420);
  // the box the glasses go into
  const bx = 487, by = 1030, bk = K.popIn(t, 1.0, 0.4);
  const xs = [262, 487, 712], topY = 740;
  xs.forEach((x) => stand(ctx, H, x, topY + 50));
  xs.forEach((x, i) => {
    const t0 = 1.15 + i * 0.28, u = H.clamp((t - t0) / 0.55), e = H.easeInOutCubic(u);
    const ex = bx + (i - 1) * 70, ey = by - 120;
    const gx = H.lerp(x, ex, e), gy = H.lerp(topY, ey, e) - Math.sin(e * Math.PI) * 140;
    const dark = H.smooth((t - (tStamp + 0.2)) / 0.4);
    if (u < 1) glassesFront(ctx, H, K, gx, gy, H.lerp(0.7, 0.4, e), { led: ledBlink(t, 1.7, i * 0.33) * (1 - dark), rot: e * (i - 1) * 0.6 });
    // price tag swings on the stand until the glasses leave
    if (u <= 0) K.drawPriceTag(ctx, x + 56, topY + 64, 0.5, { text: pick(P.tag, 'NEW'), t: t + i });
  });
  if (bk > 0) {
    ctx.save(); ctx.translate(bx, by); ctx.scale(Math.min(1.04, bk), Math.min(1.04, bk));
    K.shadow(ctx, 0, 4, 300);
    H.roundRect(ctx, -150, -150, 300, 150, 10); ctx.fillStyle = '#b98a55'; ctx.fill();
    ctx.fillStyle = '#9c7243'; ctx.fillRect(-150, -150, 300, 24);
    // flaps
    ctx.fillStyle = '#c99c66'; ctx.beginPath(); ctx.moveTo(-150, -150); ctx.lineTo(-190, -200); ctx.lineTo(-40, -200); ctx.lineTo(-10, -150); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(150, -150); ctx.lineTo(190, -200); ctx.lineTo(40, -200); ctx.lineTo(10, -150); ctx.closePath(); ctx.fill();
    H.roundRect(ctx, -60, -95, 120, 38, 6); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fill();
    ctx.restore();
  }
  // gavel swinging at frame 0, strikes at tGavel
  const hit = t < tGavel ? 0.25 + 0.75 * (t / tGavel) ** 2 : 1;
  K.drawGavel(ctx, 760, 660, 0.9, { hit: H.clamp(hit) });
  K.drawStamp(ctx, 487, 865, 1.35, { kind: 'cross', text: pick(P.stamp, 'BANNED'), land });
}

function court(ctx, t, info, H, K, P, D, ACC, at) {
  const tCourt = at(P.courtCue, D * 0.2) - 0.3, tDate = at(P.dateCue, D * 0.1) - 0.3;
  const tGav = at(P.gavelCue, D * 0.3) + 0.1, tStamp = at(P.stampCue, D * 0.38), tNow = at(P.nowCue, D * 0.6) - 0.2;
  const tGroups = at(P.groupsCue, D * 0.8) - 1.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.cameraShake(ctx, t, tStamp + 0.3, 0.35, 10);
  const room = K.world.courtroom(ctx, { t });
  fitT(ctx);
  judge(ctx, K, room, t, info, { pose: t > tGav - 0.6 && t < tGav + 0.6 ? 'point' : 'stand', talk: t > tGav - 0.2 && t < tStamp + 1.5 ? 0.25 + 0.4 * info.env : 0 });
  // glasses on a small stand on the bench + company tag
  const gk = K.popIn(t, 0.05, 0.45);
  if (gk > 0) {
    ctx.save(); ctx.translate(330, 616); ctx.scale(gk, gk);
    H.roundRect(ctx, -12, -36, 24, 36, 6); ctx.fillStyle = '#4b5594'; ctx.fill();
    H.roundRect(ctx, -70, -10, 140, 16, 7); ctx.fillStyle = '#5c67aa'; ctx.fill();
    ctx.restore();
    glassesFront(ctx, H, K, 330, 568 + K.bob(t, 3, 0.7), 0.8 * Math.min(1, gk), { led: ledBlink(t, 1.6) * (t < tStamp ? 1 : 0) });
  }
  K.drawGavel(ctx, 600, room.bench.y + 4, 0.95, { hit: gavelHit(t, tGav), shadow: false });
  pill(K, ctx, 487, 478, K.popIn(t, tCourt, 0.45), pick(P.court, 'Court'), { accent: true, size: 30 });
  if (t > tStamp - 0.05) K.drawStamp(ctx, 330, 590, 0.85, { kind: 'cross', text: pick(P.stamp, 'STOP'), land: H.clamp((t - tStamp + 0.05) / 0.5) });
  // company tag drawn over the stamp so it stays readable
  if (gk > 0) pill(K, ctx, 330, 660, K.popIn(t, 0.3, 0.4), pick(P.company, 'Company'), { size: 28 });
  const swN = H.smooth((t - (tNow - 0.25)) / 0.25);
  pill(K, ctx, 560, 690, K.popIn(t, tDate, 0.45) * (1 - swN), pick(P.date, 'DATE'), { dot: true, size: 30 });
  pill(K, ctx, 560, 690, K.popIn(t, tNow, 0.45), pick(P.now, 'Effective immediately'), { size: 28, accent: true });
  // the groups walk in
  const groups = P.groups || ['Group one', 'Group two', 'Group three'];
  const gxs = [290, 520, 735];
  groups.slice(0, 3).forEach((name, i) => {
    const t0 = tGroups + i * 0.3, u = H.clamp((t - t0) / 1.1);
    if (u <= 0) return;
    const e = H.easeOutCubic(u), x = H.lerp(-120 - i * 60, gxs[i], e);
    const walking = u < 1;
    K.drawPerson(ctx, x, 1050, 1.0, { t, walk: walking ? (t - t0) : undefined, pose: walking ? 'stand' : (i === 1 ? 'cheer' : 'stand'), mood: 'happy', shirt: i + 1, skin: (i * 2) % 5, hair: i, hairStyle: ['short', 'long', 'curly'][i], seed: 10 + i });
    pill(K, ctx, gxs[i], 750, K.popIn(t, t0 + 0.9, 0.4), name, { size: 24 });
  });
}

function fine(ctx, t, info, H, K, P, D, ACC, at) {
  const tWho = at(P.whoCue, D * 0.15) - 0.3, tAmt = at(P.amountCue, D * 0.4) - 0.3;
  const tStart = at(P.startCue, D * 0.62) - 0.2, tCap = at(P.capCue, D * 0.85) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 510, y: 760 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1020 });
  fitT(ctx);
  K.drawBuilding(ctx, 220, 1030, 1.0, { t, color: '#3b4a86', floors: 8, lit: 0.8, label: '' });
  pill(K, ctx, 220, 560, K.popIn(t, tWho, 0.45), pick(P.who, 'Company'), { accent: true, size: 32 });
  // ticket
  const tk = K.popIn(t, tAmt - 0.4, 0.5);
  if (tk > 0) {
    ctx.save(); ctx.translate(620, 560); const s = Math.min(1.04, tk); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.1) * 0.012);
    card(ctx, H, 0, 0, 420, 230, { fill: '#f4f6fb', r: 22 });
    H.roundRect(ctx, -210, -115, 420, 56, 22); ctx.fillStyle = '#e05a4a'; ctx.fill(); ctx.fillRect(-210, -80, 420, 22);
    text(ctx, H, pick(P.ticket, 'PENALTY'), 0, -86, 'ui', 28, '#ffffff');
    const v = Math.round(K.countUp(P.amount || 100000, t, tAmt, 1.0, 0));
    text(ctx, H, pick(P.prefix, '$') + v.toLocaleString('en-US'), 0, 4, 'display', 70, '#141829', 'center', 380);
    if (t > tAmt + 0.6) text(ctx, H, String(pick(P.per, 'per day')).toUpperCase(), 0, 76, 'ui', 30, '#c0392b');
    ctx.restore();
  }
  // calendar from the start day
  const ck = K.popIn(t, tStart, 0.45);
  if (ck > 0) {
    const n = Math.max(0, Math.floor((t - tStart - 0.5) / 0.45));
    const day = (+P.startDay || 1) + n;
    ctx.save(); ctx.translate(470, 805); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
    card(ctx, H, 0, 0, 170, 160, { fill: '#f4f6fb', r: 18 });
    H.roundRect(ctx, -85, -80, 170, 44, 18); ctx.fillStyle = ACC; ctx.fill(); ctx.fillRect(-85, -56, 170, 20);
    text(ctx, H, pick(P.month, 'JAN'), 0, -57, 'ui', 26, '#141829');
    const flip = ((t - tStart - 0.5) % 0.45) / 0.45;
    ctx.save(); ctx.scale(1, n > 0 ? Math.min(1, 0.4 + flip * 2.5) : 1);
    text(ctx, H, String(day), 0, 30, 'display', 64, '#141829');
    ctx.restore(); ctx.restore();
    pill(K, ctx, 470, 920, K.popIn(t, tStart + 0.2, 0.4), pick(P.start, 'From DATE'), { size: 28, dot: true });
  }
  // coins drop into a cap meter
  const mk = K.popIn(t, tStart + 0.3, 0.45);
  if (mk > 0) {
    const mx = 740, top = 680, bot = 960, w = 120;
    ctx.save(); ctx.globalAlpha *= Math.min(1, mk);
    H.roundRect(ctx, mx - w / 2, top, w, bot - top, 22); ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; H.roundRect(ctx, mx - w / 2, top, w, bot - top, 22); ctx.stroke();
    // the fill rises to the cap line
    const fill = H.smooth((t - (tStart + 0.4)) / Math.max(0.5, (tCap + 0.6) - (tStart + 0.4)));
    const fy = bot - (bot - top - 26) * fill;
    ctx.save(); H.roundRect(ctx, mx - w / 2 + 6, top + 6, w - 12, bot - top - 12, 18); ctx.clip();
    ctx.fillStyle = ACC; ctx.fillRect(mx - w / 2, fy, w, bot - fy);
    for (let i = 0; i < 6; i++) circ(ctx, mx - 40 + i * 16, fy + 4 + 6 * Math.sin(t * 3 + i), 9, H.mixHex(ACC, '#ffffff', 0.35));
    ctx.restore();
    // cap line
    ctx.setLineDash([12, 8]); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(mx - w / 2 - 24, top + 20); ctx.lineTo(mx + w / 2 + 24, top + 20); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    // falling coins
    if (t < tCap + 0.8) for (let i = 0; i < 3; i++) {
      const ph = ((t * 1.3 + i / 3) % 1);
      K.drawCoin(ctx, mx + (i - 1) * 22, H.lerp(690, fy, ph), 0.7, { spin: t * 6 + i, symbol: P.symbol || String(pick(P.prefix, '$')).trim().charAt(0) || '$' });
    }
    pill(K, ctx, 620, 1000, K.popIn(t, tCap, 0.45), pick(P.cap, 'Capped at AMOUNT'), { accent: true, size: 30 });
  }
}

function street(ctx, t, info, H, K, P, D, ACC, at) {
  const tDesign = at(P.designCue, D * 0.15) - 0.3, tLight = at(P.lightCue, D * 0.33) - 0.2;
  const tFilm = at(P.filmCue, D * 0.6) - 0.3, tUn = at(P.unawareCue, D * 0.85) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1020 });
  fitT(ctx);
  const WX = 270, FY = 1035, WS = 1.4;
  // passer-by walks in, then stops (phone, unaware)
  const PX0 = 1000, PX1 = 690, walkU = H.clamp((t - (tFilm - 2.2)) / 2.0);
  const px = H.lerp(PX0, PX1, H.easeInOutCubic(walkU)), walking = walkU > 0 && walkU < 1;
  // recording cone from the wearer's eyes to the passer-by
  const ck = H.smooth((t - tFilm) / 0.5);
  const eyeX = WX + 22 * WS, eyeY = FY - 209 * WS;
  if (ck > 0) {
    ctx.save(); ctx.globalAlpha = 0.25 * ck * (0.8 + 0.2 * Math.sin(t * 5));
    const g = ctx.createLinearGradient(eyeX, 0, px, 0); g.addColorStop(0, ACC); g.addColorStop(1, H.rgba(ACC, 0.2));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(eyeX, eyeY); ctx.lineTo(px + 40, FY - 340 * ck); ctx.lineTo(px + 40, FY - 20); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  K.drawPerson(ctx, WX, FY, WS, { t, pose: 'stand', mood: 'neutral', look: 0.8, skin: 3, hair: 1, shirt: 2, hairStyle: 'short', seed: 4 });
  const ledOn = t > tFilm ? ledBlink(t, 1.8) : 0;
  faceGlasses(ctx, H, K, WX, FY, WS, { t, seed: 4, led: ledOn, look: 0.8 });
  if (walkU > 0) {
    K.drawPerson(ctx, px, FY, 1.35, { t, walk: walking ? t : undefined, pose: walking ? 'stand' : 'phone', flip: true, mood: 'happy', skin: 0, hair: 2, shirt: 4, hairStyle: 'long', seed: 7 });
    pill(K, ctx, PX1, 620, K.popIn(t, tFilm + 0.2, 0.4), pick(P.you, 'YOU'), { accent: true, size: 34 });
  }
  // REC badge near the wearer
  const rk = K.popIn(t, tFilm + 0.1, 0.4);
  if (rk > 0) {
    ctx.save(); ctx.translate(WX + 150, eyeY - 70); ctx.scale(Math.min(1.04, rk), Math.min(1.04, rk));
    card(ctx, H, 0, 0, 130, 52, { fill: 'rgba(10,12,26,0.85)', r: 26 });
    circ(ctx, -36, 0, 11, ledBlink(t, 1.4) > 0.5 ? '#ff4b4b' : '#7a2a2a');
    text(ctx, H, pick(P.rec, 'REC'), 14, 2, 'ui', 28, '#ffffff');
    ctx.restore();
  }
  // close-up inset of the glasses (design), then the LED gets a pointer (light)
  const ik = K.popIn(t, tDesign, 0.5) * (1 - H.smooth((t - (tFilm - 0.6)) / 0.4));
  if (ik > 0) {
    const IX = 640, IY = 660;
    ctx.save(); ctx.translate(IX, IY); ctx.scale(Math.min(1.04, ik), Math.min(1.04, ik));
    circ(ctx, 0, 0, 158, 'rgba(10,12,26,0.92)');
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(0, 0, 158, 0, TAU); ctx.stroke();
    const lk = t > tLight ? ledBlink(t, 1.4) : 0.15;
    glassesFront(ctx, H, K, 0, -6, 0.88, { led: lk });
    if (t > tLight) { // a ring pulses around the tiny LED
      const r = 20 + 14 * ((t - tLight) % 0.9) / 0.9;
      ctx.lineWidth = 4; ctx.strokeStyle = H.rgba(ACC, 0.9); ctx.beginPath(); ctx.arc(98.5, -30.5, r, 0, TAU); ctx.stroke();
    }
    ctx.restore();
    // lens line back to the wearer
    ctx.save(); ctx.globalAlpha = ik * 0.6; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(eyeX + 10, eyeY - 6); ctx.lineTo(IX - 140, IY + 60); ctx.stroke(); ctx.restore();
    pill(K, ctx, IX, IY + 192, K.popIn(t, tDesign + 0.3, 0.4) * ik, pick(P.design, 'Discreet design'), { size: 28 });
    pill(K, ctx, IX - 30, IY - 192, K.popIn(t, tLight + 0.1, 0.4) * ik, pick(P.light, 'Tiny recording light'), { size: 28, accent: true });
  }
  // unaware: "?" over the passer-by
  pill(K, ctx, PX1, 540, K.popIn(t, tUn, 0.45), pick(P.unaware, 'Didn\'t notice?'), { size: 28 });
}

function blame(ctx, t, info, H, K, P, D, ACC, at) {
  const tClaim = at(P.claimCue, D * 0.08) - 0.3, tNo = at(P.noCue, D * 0.3), tRule = at(P.rulingCue, D * 0.4) - 0.3;
  const tAI = at(P.aiCue, D * 0.75) - 0.5;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  const room = K.world.courtroom(ctx, { t });
  fitT(ctx);
  judge(ctx, K, room, t, info, { talk: t > tNo - 0.3 && t < tAI ? 0.2 + 0.4 * info.env : 0, pose: t > tNo && t < tNo + 0.8 ? 'point' : 'stand' });
  // top cards: claim (crossed) -> ruling (check)
  const sw = H.smooth((t - tRule) / 0.45);
  const ck = K.popIn(t, tClaim, 0.45);
  if (ck > 0 && sw < 1) {
    ctx.save(); ctx.globalAlpha = 1 - sw; ctx.translate(487, 520 - sw * 60); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
    card(ctx, H, 0, 0, 640, 170, { fill: '#f4f6fb', r: 24 });
    text(ctx, H, pick(P.claimHead, 'COMPANY ARGUED'), 0, -46, 'ui', 26, '#5a6180');
    text(ctx, H, pick(P.claim, 'Claim'), 0, 18, 'display', 40, '#141829', 'center', 580);
    ctx.restore();
    if (t > tNo - 0.05) K.drawStamp(ctx, 800, 700 - sw * 60, 0.7, { kind: 'cross', text: pick(P.noStamp, 'NO'), land: H.clamp((t - tNo + 0.05) / 0.45) });
  }
  if (sw > 0) {
    const rk = K.popIn(t, tRule, 0.5);
    ctx.save(); ctx.translate(487, 520); ctx.scale(Math.min(1.04, rk), Math.min(1.04, rk));
    card(ctx, H, 0, 0, 640, 170, { fill: '#f4f6fb', r: 24, stroke: ACC, lw: 6 });
    text(ctx, H, pick(P.rulingHead, 'THE COURT'), 0, -46, 'ui', 26, '#5a6180');
    text(ctx, H, pick(P.ruling, 'Ruling'), 0, 18, 'display', 42, '#141829', 'center', 580);
    ctx.restore();
    if (t > tRule + 0.4) K.drawStamp(ctx, 800, 700, 0.7, { kind: 'check', text: ' ', land: H.clamp((t - tRule - 0.4) / 0.45) });
  }
  // lower: wearer + company counter, blame arrow; then the AI-training block
  const ai = H.smooth((t - tAI) / 0.5);
  if (ai < 1) {
    ctx.save(); ctx.globalAlpha = 1 - ai;
    const WX = 250, FY = 1045;
    K.drawPerson(ctx, WX, FY, 1.3, { t, pose: t < tRule ? 'shrug' : 'stand', mood: t < tRule ? 'worried' : 'neutral', skin: 3, hair: 1, shirt: 2, seed: 4 });
    faceGlasses(ctx, H, K, WX, FY, 1.3, { t, seed: 4, led: 0 });
    // company counter
    H.roundRect(ctx, 610, 900, 240, 140, 14); ctx.fillStyle = '#3b4a86'; ctx.fill();
    H.roundRect(ctx, 596, 884, 268, 28, 10); ctx.fillStyle = '#4f60a8'; ctx.fill();
    glassesFront(ctx, H, K, 730, 860, 0.45, { led: 0.2 });
    pill(K, ctx, 730, 975, 1, pick(P.company, 'Company'), { size: 28 });
    // blame arrow: points at the wearer, then swings to point at the company too
    const ak = K.popIn(t, tClaim + 0.4, 0.45);
    if (ak > 0) {
      const sw2 = H.easeInOutCubic(H.clamp((t - (tRule + 0.2)) / 0.6));
      ctx.save(); ctx.translate(470, 830); ctx.scale(Math.min(1.04, ak), Math.min(1.04, ak)); ctx.rotate(sw2 * Math.PI);
      ctx.fillStyle = sw2 > 0.5 ? ACC : '#ff8a6a';
      ctx.beginPath(); ctx.moveTo(90, -16); ctx.lineTo(-40, -16); ctx.lineTo(-40, -38); ctx.lineTo(-100, 0); ctx.lineTo(-40, 38); ctx.lineTo(-40, 16); ctx.lineTo(90, 16); ctx.closePath(); ctx.fill();
      ctx.restore();
      pill(K, ctx, 470, 760, ak * (1 - sw2), pick(P.blame, 'blame'), { size: 26 });
      pill(K, ctx, 470, 760, K.popIn(t, tRule + 0.7, 0.4), pick(P.blameToo, 'responsible too'), { size: 26, accent: true });
    }
    ctx.restore();
  }
  if (ai > 0) {
    ctx.save(); ctx.globalAlpha = ai;
    const GX = 210, GY = 820, RX = 790;
    glassesFront(ctx, H, K, GX, GY, 0.6, { led: ledBlink(t, 1.6) });
    K.drawRobot(ctx, RX, 1040, 0.95, { t, state: 'thinking', seed: 2 });
    pill(K, ctx, RX, 760, 1, pick(P.ai, 'AI training'), { size: 28 });
    // clips fly toward the robot and bounce off the barrier
    const BX = 520;
    for (let i = 0; i < 4; i++) {
      const ph = ((t - tAI) * 0.9 + i * 0.25) % 1;
      if (t < tAI) continue;
      const x = H.lerp(GX + 80, BX - 50, ph), y = GY - 10 + Math.sin(ph * Math.PI) * -60 + i * 6;
      frameTile(ctx, H, x, y, 0.75, ph < 0.85 ? 1 : (1 - ph) / 0.15);
    }
    // barrier
    H.roundRect(ctx, BX - 14, 660, 28, 360, 12); ctx.fillStyle = '#e05a4a'; ctx.fill();
    for (let k = 0; k < 4; k++) { ctx.fillStyle = '#f4f6fb'; ctx.fillRect(BX - 14, 690 + k * 85, 28, 30); }
    K.drawStamp(ctx, BX, 850, 0.6, { kind: 'cross', text: pick(P.blockStamp, 'BLOCKED'), land: H.clamp((t - tAI - 0.5) / 0.45) });
    pill(K, ctx, 487, 1000, K.popIn(t, tAI + 0.6, 0.45), pick(P.aiNo, 'No AI training'), { size: 26, accent: true });
    ctx.restore();
  }
}

function appeal(ctx, t, info, H, K, P, D, ACC, at) {
  const tBan = at(P.bannerCue, D * 0.05) - 0.3, tQ = at(P.quoteCue, D * 0.3) - 0.3;
  const tApp = at(P.appealCue, D * 0.45) - 0.2, tSt = at(P.standsCue, D * 0.6) - 0.3, tOwn = at(P.ownersCue, D * 0.8) - 0.6;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  const room = K.world.courtroom(ctx, { t });
  fitT(ctx);
  judge(ctx, K, room, t, info, {});
  K.drawGavel(ctx, 600, room.bench.y + 4, 0.95, { hit: 1, shadow: false });
  // banner card
  const bk = K.popIn(t, Math.max(0.05, tBan), 0.45);
  if (bk > 0) {
    ctx.save(); ctx.translate(487, 455); ctx.scale(Math.min(1.04, bk), Math.min(1.04, bk));
    card(ctx, H, 0, 0, 600, 120, { fill: ACC, r: 24 });
    text(ctx, H, pick(P.banner, 'INTERIM RULING'), 0, -14, 'display', 46, '#141829', 'center', 560);
    text(ctx, H, pick(P.sub, 'Not the final word'), 0, 34, 'ui', 26, '#141829');
    ctx.restore();
  }
  // quote card (verbatim words, attributed as text)
  const qk = P.quote ? K.popIn(t, tQ, 0.45) : 0;
  if (qk > 0) {
    ctx.save(); ctx.translate(487, 625); ctx.scale(Math.min(1.04, qk), Math.min(1.04, qk));
    card(ctx, H, 0, 0, 660, 150, { fill: 'rgba(10,12,26,0.92)', r: 24, stroke: 'rgba(255,255,255,0.35)', lw: 3 });
    text(ctx, H, pick(P.by, 'Spokesperson') + ':', 0, -40, 'ui', 26, H.rgba('#ffffff', 0.75));
    const q = '\u201C' + P.quote + '\u201D';
    const n = Math.floor(H.clamp((t - tQ - 0.2) / 0.9) * q.length);
    text(ctx, H, q.slice(0, n), 0, 22, 'display', 44, '#ffffff', 'center', 600);
    ctx.restore();
  }
  // appeal pill + hourglass (right), ban stays (left, with a lock)
  const ak = K.popIn(t, tApp, 0.45);
  if (ak > 0) { pill(K, ctx, 690, 790, ak, '\u2191 ' + pick(P.appeal, 'Appeal'), { size: 32 }); hourglass(ctx, H, 835, 790, 0.85 * Math.min(1, ak), t, ACC); }
  const sk = K.popIn(t, tSt, 0.45);
  if (sk > 0) { K.drawLock(ctx, 140, 840, 0.55 * Math.min(1.04, sk), { open: 0 }); pill(K, ctx, 410, 790, sk, pick(P.stands, 'Ban stays in force'), { size: 30, accent: true }); }
  // an owner walks in wearing the glasses, check pill
  const u = H.clamp((t - tOwn) / 1.2);
  if (u > 0) {
    const x = H.lerp(-100, 240, H.easeOutCubic(u)), walking = u < 1;
    K.drawPerson(ctx, x, 1045, 1.05, { t, walk: walking ? t : undefined, pose: walking ? 'stand' : 'stand', mood: 'happy', skin: 1, hair: 3, shirt: 3, hairStyle: 'bun', seed: 12 });
    faceGlasses(ctx, H, K, x, 1045, 1.05, { t, seed: 12, walk: walking ? t : undefined, led: 0 });
    const ok = K.popIn(t, tOwn + 1.0, 0.45);
    pill(K, ctx, 590, 960, ok, pick(P.owners, 'Owners can keep them'), { size: 28, dot: true });
  }
}

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  FIT = P.fit == null ? 0.86 : +P.fit;
  const modes = { hook, court, fine, street, blame, appeal };
  ctx.save();
  (modes[P.mode] || hook)(ctx, t, info, H, K, P, D, ACC, at);
  ctx.restore();
}
