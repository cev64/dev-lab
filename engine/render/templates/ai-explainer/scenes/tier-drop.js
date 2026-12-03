// Scene "tier-drop" (full frame, one beat per mode; promoted to the library from the 2026-12-03 "agents come to the
// cheaper plan" explainer). A price / plan tier change: a feature (little agent robots with a lime halo ring) moves
// down to a cheaper plan; a giant price tag flips from the old price to the new one, plan cards, a price "elevator",
// a cloud computer, a globe with region pins and a two-lane usage-limit track. No logos, no brands: product / plan /
// company names are plain text params only. Generic cartoons only.
// Fits: a feature / model moving to a cheaper (or pricier) tier, price cuts and hikes, plan launches, regional
// roll-outs, "usage limits apply" caveats.
// Defaults are generic placeholders (illustrative "$50" -> "$10", "Basic" / "Premium", "Company", "DATE",
// "Region A".., "agent"); pass the story's product, plan names, published prices and regions exactly.
// modes:
//   hook   (cold open, ~3.5 s) night living room: person on the sofa with a phone; a giant tag already swinging,
//          the old price gets slashed (~0.5 s), the tag flips to the new price (~1.0 s), "-$X" burst (~1.4 s); three
//          mini dot robots zip out of the phone carrying errand cards that tick done.
//          params: was ("$50"), now ("$10"), per ("a month"), off ("-$40"), errands [3]
//   plans  dusk room: date + company pills; a dot pops in (dotsCue), the cheap plan card slides in and the dot hops in
//          (plusCue), its price pops (priceCue); the pricier card slides in with an "Until now" tag (proCue), price pops
//          (proPriceCue); person points between them.
//          params: date, company, agent, plus (cheap plan; a multi-word name puts all but the last word small on top),
//          plusPrice, pro, proPrice, proTag ("Until now"), per + cues dateCue, companyCue, dotsCue,
//          plusCue, priceCue, proCue, proPriceCue
//   drop   a price "elevator": a big tag with a dot robot riding it slides down a scale from `from` to `to` while the
//          number counts down (dropCue); `off` burst (offCue); then two calendar pages: before (locked) -> now (tick).
//          params: from (50), to (10), cur ("$"), scaleMax (axis top, default 100 or `from` rounded up), off, per,
//          entry, sep, sepLabel, dec, decLabel + cues dropCue, offCue, sepCue, onlyCue
//   dot    night home office: person at a laptop; `q` pill (qCue); an agent robot with an "Always on" pulse
//          (alwaysCue); a cloud with its own computer (computerCue); a job card flies from the person to the dot
//          (jobCue), the dot works at the cloud computer, a table card ticks "Booked" (tableCue); the person leaves the
//          desk, moon + clock spin, dot keeps working (betweenCue).
//          params: q, always, computer, job, done, between + cues
//   reach  left: person with a big phone (`yourPlan` header), `plan` badge, `included` card ticks (includedCue); right:
//          globe with up to three region pins popping (regionCues), head pill (headCue / first region).
//          params: yourPlan, plan, included, regions [<=3], head + cues payCue, includedCue, headCue, regionCues [3]
//   limit  two lanes: dot robots run on the cheap lane and the pricier lane; the cheap lane's meter fills to a dashed
//          "limits apply" line and the robot stops (limitCue); then both lines turn into wobbling "?" markers with an
//          "unknown" pill (unknownCue); person shrugs.
//          params: catch, plusLabel, proLabel, limits, unknown + cues catchCue, limitCue, unknownCue, proCue
// Cue params are narration words ("word#n" = the (n+1)th time) or seconds; else fractions of the scene.
// Pills slide to stay inside x 135-840.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const ACC = info.accent || '#c4ff3a';
  const INK = '#141829', RED = '#ff5e57', GREEN = '#3fbf7f', PAPER = '#f4f1e8';
  const cue = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const pop = (d, dur = 0.4) => (t < d ? 0 : Math.min(1.04, K.popIn(t, d, dur)));
  const u01 = (a, b) => clamp((t - a) / Math.max(1e-6, b - a));
  const mode = P.mode || 'hook';

  // ------------------------------------------------------------------ helpers
  function txt(s, x, y, kind, size, col, align = 'center', maxW) {
    ctx.save();
    if (maxW) { const f = H.fitText(ctx, s, kind, size, Math.max(18, size * 0.5), maxW); ctx.font = f.font; s = f.text; }
    else ctx.font = H.font(kind, size);
    ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
    ctx.restore();
  }
  function scaled(x, y, k, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); fn(); ctx.restore(); }
  // a "dot" agent: small kit robot with a lime halo ring; anchored bottom-centre
  function dotBot(x, y, s, o = {}) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 4 + (o.seed || 0));
    K.glow(ctx, x, y - 120 * s, 150 * s, ACC, 0.22 + 0.12 * pulse);
    ctx.save(); ctx.strokeStyle = rgba(ACC, 0.55 + 0.35 * pulse); ctx.lineWidth = 5 * s;
    ctx.beginPath(); ctx.ellipse(x, y - 236 * s, 46 * s, 13 * s, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    K.drawRobot(ctx, x, y, s, { t: t + (o.seed || 0), state: o.state || 'working', flip: !!o.flip, seed: o.seed || 3, talk: o.talk || 0 });
  }
  // a little flying dot (no legs: robot drawn small inside a lime orb)
  function flyDot(x, y, r, seed) {
    K.glow(ctx, x, y, r * 2.4, ACC, 0.35);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = rgba(ACC, 0.25); ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.stroke();
    K.drawRobot(ctx, x, y + r * 0.78, r / 120, { t: t + seed, state: 'happy', seed });
  }
  function pill(x, y, k, text, o = {}) { if (k > 0) K.drawLabel(ctx, x, y, k, Object.assign({ text, size: o.size || 30, dot: o.dot !== false, accent: !!o.accent })); }
  // giant price tag (string text), hanging from (x, y) on a string; swing angle a
  function bigTag(x, y, s, a, main, sub, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s * (o.flipX == null ? 1 : o.flipX), s);
    ctx.strokeStyle = '#d8dcea'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 46); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(150, 100); ctx.lineTo(150, 330); ctx.lineTo(-150, 330); ctx.lineTo(-150, 100); ctx.closePath();
    ctx.fillStyle = o.fill || PAPER; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = o.edge || '#c9c2ad'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 86, 14, 0, Math.PI * 2); ctx.fillStyle = '#1a1d33'; ctx.fill();
    txt(main, 0, 200, 'display', 104, o.ink || INK, 'center', 270);
    if (sub) txt(sub, 0, 286, 'ui', 34, o.subInk || '#5b5f73', 'center', 260);
    if (o.slash > 0) {
      const k = clamp(o.slash);
      ctx.strokeStyle = RED; ctx.lineWidth = 18; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-130, 250); ctx.lineTo(lerp(-130, 130, k), lerp(250, 140, k)); ctx.stroke();
    }
    ctx.restore();
  }
  function burst(x, y, k, text, col = ACC, ink = INK, size = 64) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(k, k);
    ctx.beginPath();
    for (let i = 0; i < 24; i++) { const r = i % 2 ? 92 : 122, a = (i / 24) * Math.PI * 2; ctx.lineTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 0.85); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = rgba('#000000', 0.25); ctx.stroke();
    txt(text, 0, 2, 'display', size, ink, 'center', 230);
    ctx.restore();
  }
  function card(x, y, w, h, o = {}) {
    roundRect(ctx, x, y, w, h, o.r || 24); ctx.fillStyle = o.fill || 'rgba(14,16,30,0.94)'; ctx.fill();
    ctx.lineWidth = o.lw || 3; ctx.strokeStyle = o.stroke || 'rgba(255,255,255,0.18)'; ctx.stroke();
  }
  function tick(x, y, r, k) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = GREEN; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.45, 0); ctx.lineTo(-r * 0.1, r * 0.35); ctx.lineTo(r * 0.5, -r * 0.35); ctx.stroke();
    ctx.restore();
  }
  // errand card carried by a flying dot
  function errand(x, y, k, text, done) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.font = H.font('ui', 26); const w = Math.min(330, ctx.measureText(text).width + 84);
    card(-w / 2, -28, w, 56, { r: 18, fill: 'rgba(244,241,232,0.97)', stroke: rgba(ACC, 0.9) });
    txt(text, -w / 2 + 20, 1, 'ui', 26, INK, 'left', w - 76);
    if (done > 0) tick(w / 2 - 28, 0, 18, Math.min(1.05, done));
    else { ctx.beginPath(); ctx.arc(w / 2 - 28, 0, 15, 0, Math.PI * 2); ctx.lineWidth = 3; ctx.strokeStyle = '#9aa0b6'; ctx.stroke(); }
    ctx.restore();
  }
  function bigPhone(x, y, w, h, fn) {
    roundRect(ctx, x - 10, y - 10, w + 20, h + 20, 44); ctx.fillStyle = '#20243b'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke();
    roundRect(ctx, x, y, w, h, 36); ctx.fillStyle = '#0f1224'; ctx.fill();
    roundRect(ctx, x + w / 2 - 50, y + 14, 100, 22, 11); ctx.fillStyle = '#20243b'; ctx.fill();
    ctx.save(); roundRect(ctx, x, y, w, h, 36); ctx.clip(); fn(); ctx.restore();
  }

  // ------------------------------------------------------------------ modes
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 470, y: 730 }]);
    K.world.livingRoomNight(ctx, { t, lampOn: 1 });
    // person on the sofa, phone up, reacts when the price falls
    K.drawPerson(ctx, 560, 1030, 1.5, { t, pose: 'sit-phone', seat: false, mood: t > 1.1 ? 'happy' : 'shocked', skin: 2, hair: 1, shirt: 2, hairStyle: 'curly', seed: 5, look: 0.7, typing: t < 1.0 ? 1 : 0 });
    // giant tag swinging under the ceiling, already in motion at frame 0
    const tx = 700, ty = 455;
    const flipU = u01(0.85, 1.25);            // flip: scaleX 1 -> 0 -> 1
    const fx = flipU < 0.5 ? 1 - flipU * 2 : (flipU - 0.5) * 2;
    const isNew = flipU >= 0.5;
    const swing = Math.sin(t * 3.2 + 0.9) * 0.09 * Math.exp(-t * 0.35) + (isNew ? Math.sin((t - 1.05) * 9) * 0.06 * Math.exp(-(t - 1.05) * 2.2) : 0);
    bigTag(tx, ty, 0.78, swing, isNew ? (P.now || '$10') : (P.was || '$50'), P.per || 'a month', {
      flipX: Math.max(0.04, fx), slash: isNew ? 0 : u01(0.3, 0.6),
      fill: isNew ? ACC : PAPER, edge: isNew ? '#93c21f' : '#c9c2ad', subInk: isNew ? INK : '#5b5f73' });
    if (isNew) K.glow(ctx, tx, ty + 170, 220, ACC, 0.25 * (1 - u01(1.1, 3.0)) + 0.08);
    burst(745, 515, 0.62 * pop(1.35, 0.45), P.off || '-$40', '#ffe14a', INK, 64);
    // three dots zip out of the phone along arcs, each carrying an errand card that ticks done
    const errs = P.errands || ['Task one', 'Task two', 'Task three'];
    const phoneX = 570, phoneY = 870;
    const ends = [[300, 530], [300, 645], [300, 760]];
    errs.slice(0, 3).forEach((e, i) => {
      const t0 = -0.5 + i * 0.3;
      const k = smooth(u01(t0, t0 + 0.9));
      const [ex, ey] = ends[i];
      const x = lerp(phoneX, ex, k), y = lerp(phoneY, ey, k) - Math.sin(k * Math.PI) * 120;
      const bob = Math.sin(t * 5 + i) * 6 * k;
      flyDot(x - 118, y + bob, 34, i + 2);
      errand(x + 48, y + bob, Math.min(1, k * 1.4), e, u01(1.6 + i * 0.3, 1.9 + i * 0.3));
    });
  }

  else if (mode === 'plans') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 500, y: 720 }]);
    K.world.room(ctx, { t, time: 'dusk', window: false, picture: false, lamp: true, plant: true, floorY: 900 });
    const tDate = cue(P.dateCue, D * 0.08), tCo = cue(P.companyCue, D * 0.17), tDots = cue(P.dotsCue, D * 0.28);
    const tPlus = cue(P.plusCue, D * 0.38), tPrice = cue(P.priceCue, D * 0.48), tPro = cue(P.proCue, D * 0.78) - 2.6, tProP = cue(P.proPriceCue, D * 0.88);
    pill(340, 540, pop(Math.min(tDate - 0.2, 0.15)), P.date || 'DATE', { accent: true, size: 28 });
    pill(650, 540, pop(tCo - 0.15), P.company || 'Company', { size: 28 });
    // plan cards
    const drawPlan = (cx, k, title, price, per, o) => {
      if (k <= 0) return;
      const w = 250, h = 420, x = cx - w / 2, y = 600 + (1 - k) * 80;
      ctx.save(); ctx.globalAlpha = clamp(k);
      if (o.glow > 0) K.glow(ctx, cx, y + h / 2, 260, ACC, 0.3 * o.glow);
      card(x, y, w, h, { fill: o.dim ? 'rgba(24,26,44,0.95)' : 'rgba(14,16,30,0.96)', stroke: o.glow > 0 ? rgba(ACC, 0.5 + 0.5 * o.glow) : 'rgba(255,255,255,0.22)', lw: o.glow > 0 ? 5 : 3 });
      const sub = title.split(' '), last = sub.pop();
      if (sub.length) txt(sub.join(' '), cx, y + 34, 'ui', 24, 'rgba(255,255,255,0.7)', 'center', w - 40);
      txt(last, cx, y + (sub.length ? 72 : 50), 'display', 44, '#ffffff', 'center', w - 40);
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x + 24, y + 104, w - 48, 2);
      const pk = o.priceK;
      if (pk > 0) scaled(cx, y + 168, pk, () => { txt(price, 0, 0, 'display', price.length > 5 ? 50 : 80, o.priceCol || ACC, 'center', w - 24); txt(per, 0, 52, 'ui', 26, 'rgba(255,255,255,0.75)'); });
      if (o.tag) { pill(cx, y - 10, 1, o.tag, { size: 22, dot: false }); }
      ctx.restore();
    };
    const kPlus = smooth(u01(tPlus - 0.35, tPlus + 0.25));
    const kPro = smooth(u01(tPro, tPro + 0.6));
    const plusGlow = u01(tPlus + 0.4, tPlus + 0.9);
    const PX = 430, RX = 700;
    drawPlan(PX, kPlus, P.plus || 'Basic', P.plusPrice || '$10', P.per || '/month', { priceK: pop(tPrice - 0.1), glow: plusGlow });
    drawPlan(RX, kPro, P.pro || 'Premium', P.proPrice || 'from $50', P.per || '/month', { priceK: pop(tProP - 0.1), tag: P.proTag || 'Until now', priceCol: '#ffffff', dim: true });
    // a ghost dot in the Pro card (where dots lived before)
    if (kPro > 0) { ctx.save(); ctx.globalAlpha = 0.35 * kPro; K.drawRobot(ctx, RX, 1005 + (1 - kPro) * 80, 0.6, { t, state: 'idle', seed: 7 }); ctx.restore(); }
    // the dot: pops in mid-stage, then hops into the Plus card
    const kd = pop(tDots - 0.2, 0.45);
    if (kd > 0) {
      const hop = smooth(u01(tPlus + 0.1, tPlus + 0.8));
      const x = lerp(565, PX, hop), y = lerp(860, 1005, hop) - Math.sin(hop * Math.PI) * 170;
      scaled(x, y, kd, () => dotBot(0, 0, hop >= 1 ? 0.6 : 0.7, { state: hop >= 1 ? 'happy' : 'working', seed: 2 }));
      if (hop < 1) pill(x, y - 200, kd * (1 - u01(tPlus, tPlus + 0.3)), P.agent || 'agent', { accent: true, size: 30 });
    }
    // person points at the cheap plan
    K.drawPerson(ctx, 215, 1040, 1.1, { t, pose: t > tPlus ? 'point' : 'stand', mood: 'happy', skin: 3, hair: 2, shirt: 1, hairStyle: 'short', seed: 11, look: 1, talk: 0 });
  }

  else if (mode === 'drop') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: false, plant: false, floorY: 900 });
    const from = +(P.from == null ? 50 : P.from), to = +(P.to == null ? 10 : P.to), CUR = P.cur == null ? '$' : P.cur;
    const sMax = +(P.scaleMax || (from <= 100 ? 100 : Math.ceil(from / 50) * 50));
    const tDrop = cue(P.dropCue, D * 0.15), tOff = cue(P.offCue, D * 0.25), tSep = cue(P.sepCue, D * 0.6), tOnly = cue(P.onlyCue, D * 0.7);
    // price scale on the left, labels to its right
    const top = 545, bot = 880, sx = 170;
    roundRect(ctx, sx - 14, top - 10, 28, bot - top + 20, 14); ctx.fillStyle = '#2d3360'; ctx.fill();
    for (let i = 0; i <= 5; i++) {
      const v = Math.round(sMax * i / 5), yy = lerp(bot, top, i / 5);
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(sx - 22, yy - 2, 44, 4);
      txt(CUR + v, sx + 30, yy, 'ui', 24, 'rgba(255,255,255,0.75)', 'left');
    }
    pill(300, 518, pop(0.05), P.entry || 'Cheapest way in', { size: 26 });
    // the tag rides down the scale; number counts down
    const k = smooth(u01(tDrop - 0.1, tDrop + 1.0));
    const val = Math.round(lerp(from, to, k));
    const ty = lerp(lerp(bot, top, from / sMax), lerp(bot, top, to / sMax), k);
    const land = t > tDrop + 1.0 ? Math.max(0, 1 - u01(tDrop + 1.0, tDrop + 1.6)) : 0;
    const wob = Math.sin((t - tDrop - 1.0) * 14) * 0.07 * land;
    ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, ty); ctx.lineTo(390, ty); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx, ty, 12, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
    bigTag(390, ty - 30, 0.5, wob - 0.04, CUR + val, P.per || 'a month', { fill: k >= 1 ? ACC : PAPER, edge: k >= 1 ? '#93c21f' : '#c9c2ad', subInk: INK });
    dotBot(390, ty - 26, 0.38, { state: k > 0 && k < 1 ? 'thinking' : 'happy', seed: 4 });
    burst(680, 600, 0.8 * pop(tOff - 0.1, 0.45), P.off || '-$40/month', '#ffe14a', INK, 50);
    // calendar pages (launch, locked -> now, ticked)
    const cal = (cx, k2, head, label, locked, tk) => {
      if (k2 <= 0) return;
      scaled(cx, 1000, k2 * 0.62, () => {
        card(-130, -170, 260, 220, { fill: PAPER, stroke: locked ? '#c9c2ad' : '#93c21f', r: 18 });
        roundRect(ctx, -130, -170, 260, 60, 18); ctx.fillStyle = locked ? '#8b90a8' : ACC; ctx.fill();
        ctx.fillRect(-130, -126, 260, 16);
        txt(head, 0, -138, 'bold', 34, INK, 'center', 230);
        txt(label, 0, -60, 'ui', 30, INK, 'center', 236);
        if (locked) K.drawLock(ctx, 0, 40, 0.5, { open: 0 });
        else tick(0, 0, 36, tk);
      });
    };
    cal(560, pop(tSep - 0.2), P.sep || 'Before', P.sepLabel || 'Pricier plans only', true, 0);
    const ar = u01(tOnly + 0.1, tOnly + 0.5);
    if (ar > 0) {
      ctx.strokeStyle = rgba('#ffffff', 0.85); ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(644, 940); ctx.lineTo(lerp(644, 662, ar), 940); ctx.stroke();
    }
    cal(745, pop(tOnly + 0.3), P.dec || 'Now', P.decLabel || 'Now on Basic', false, u01(tOnly + 0.6, tOnly + 1.0));
    K.drawPerson(ctx, 560, 880, 0.95, { t, pose: t > tDrop + 0.9 && t < tSep ? 'cheer' : 'stand', mood: t > tDrop + 0.9 ? 'happy' : 'neutral', skin: 1, hair: 0, shirt: 4, hairStyle: 'bun', seed: 21, look: -0.8 });
  }

  else if (mode === 'dot') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 725 }]);
    const tQ = cue(P.qCue, D * 0.05), tAl = cue(P.alwaysCue, D * 0.15), tCo = cue(P.computerCue, D * 0.3);
    const tJob = cue(P.jobCue, D * 0.48), tTab = cue(P.tableCue, D * 0.62), tBtw = cue(P.betweenCue, D * 0.85);
    const night = u01(tBtw - 1.4, tBtw - 0.4);
    K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: false, plant: false, floorY: 900 });
    if (night > 0) { ctx.fillStyle = rgba('#05060f', 0.35 * night); ctx.fillRect(0, 0, 1080, 1920); }
    // desk + laptop + person (leaves before betweenCue)
    K.drawDesk(ctx, 330, 1040, 0.8);
    K.drawLaptop(ctx, 340, 955, 0.62, { t, screen: night > 0.5 ? 'blank' : 'chat', typing: night > 0.5 ? 0 : 1 });
    const leave = smooth(u01(tBtw - 1.6, tBtw - 0.2));
    if (leave < 1) {
      ctx.save(); ctx.globalAlpha = 1 - leave;
      K.drawPerson(ctx, lerp(200, 60, leave), 1040, 1.1, { t, pose: leave > 0 ? 'stand' : (t > tJob - 0.3 && t < tJob + 0.8 ? 'point' : 'stand'), walk: leave > 0 ? t : 0, flip: leave > 0, mood: 'happy', skin: 4, hair: 3, shirt: 0, hairStyle: 'long', seed: 31, look: 1 });
      ctx.restore();
    }
    pill(487, 540, pop(tQ - 0.15), P.q || 'What is it?', { accent: true, size: 32 });
    // cloud with its own computer (upper right)
    const kc = pop(tCo - 0.2, 0.5);
    scaled(660, 660, kc * 0.85, () => {
      ctx.fillStyle = '#e6ecf8';
      [[-110, 10, 70], [-40, -30, 90], [50, -20, 80], [120, 15, 60], [0, 30, 80]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = '#c9d3ea'; ctx.fillRect(-170, 30, 340, 40);
      K.drawLaptop(ctx, 0, 60, 0.6, { t, screen: t > tJob ? 'code' : 'blank', typing: t > tJob ? 2 : 0 });
    });
    pill(660, 790, kc, P.computer || 'Its own cloud computer', { size: 24, dot: false });
    // the dot robot under the cloud
    const dx = 660, dy = 1030;
    dotBot(dx, dy, 0.68, { state: t > tJob ? 'working' : 'idle', seed: 6, flip: true });
    const ka = pop(tAl - 0.15);
    if (ka > 0) {
      const on = 0.5 + 0.5 * Math.sin(t * 6);
      pill(dx - 135, 990, ka, P.always || 'Always on', { size: 24, accent: on > 0.5 });
    }
    // job card flies from the laptop toward the cloud, then ticks
    const jk = u01(tJob - 0.1, tJob + 0.7);
    if (jk > 0 && night < 1) {
      const jx = lerp(340, 330, smooth(jk)), jy = lerp(880, 660, smooth(jk)) - Math.sin(jk * Math.PI) * 60;
      const done = u01(tTab, tTab + 0.4);
      ctx.save(); ctx.globalAlpha = 1 - night; ctx.translate(jx, jy);
      card(-125, -34, 250, 68, { r: 18, fill: 'rgba(244,241,232,0.97)', stroke: done > 0 ? GREEN : rgba(ACC, 0.9), lw: 4 });
      ctx.fillStyle = '#8a5a3c'; roundRect(ctx, -108, -12, 40, 9, 4); ctx.fill(); ctx.fillRect(-92, -5, 8, 22);
      txt(P.job || 'A task', -56, 0, 'ui', 26, INK, 'left', 170);
      ctx.restore();
      if (done > 0) { tick(jx + 122, jy - 32, 20, Math.min(1.05, pop(tTab, 0.35)) * (1 - night)); pill(jx, jy + 80, pop(tTab + 0.1) * (1 - night), P.done || 'Done', { accent: true, size: 24 }); }
      // packets from the card to the cloud computer
      if (t > tJob + 0.7) for (let i = 0; i < 3; i++) {
        const ph = ((t - tJob) * 0.9 + i / 3) % 1;
        ctx.beginPath(); ctx.arc(lerp(jx + 125, 590, ph), lerp(jy, 690, ph), 6, 0, Math.PI * 2); ctx.fillStyle = rgba(ACC, Math.sin(ph * Math.PI)); ctx.fill();
      }
    }
    // between chats: clock spins, more tasks tick by the cloud
    if (night > 0) {
      K.drawClock(ctx, 300, 760, 0.8 * night, { t, speed: 3 });
      pill(330, 860, pop(tBtw - 0.1), P.between || 'Keeps working between chats', { size: 24 });
    }
  }

  else if (mode === 'reach') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 725 }]);
    K.world.room(ctx, { t, time: 'dusk', window: false, picture: false, lamp: false, plant: false, floorY: 900 });
    const tPay = cue(P.payCue, D * 0.05), tInc = cue(P.includedCue, D * 0.25);
    const regs = (P.regions || ['Region A', 'Region B', 'Region C']).slice(0, 3);
    const rc = (P.regionCues || []).map((c, i) => cue(c, D * (0.5 + i * 0.13)));
    while (rc.length < regs.length) rc.push(D * (0.5 + rc.length * 0.13));
    // left: big phone with the plan
    const kp = smooth(u01(tPay - 0.6, tPay + 0.1));
    ctx.save(); ctx.translate(0, (1 - kp) * 60); ctx.globalAlpha = clamp(kp + 0.001);
    const X0 = 165, W = 240;
    bigPhone(X0, 540, W, 430, () => {
      ctx.fillStyle = '#151a33'; ctx.fillRect(X0, 540, W, 430);
      txt(P.yourPlan || 'Your plan', X0 + W / 2, 590, 'ui', 24, 'rgba(255,255,255,0.7)');
      roundRect(ctx, X0 + 30, 615, W - 60, 62, 31); ctx.fillStyle = '#2a3160'; ctx.fill();
      txt(P.plan || 'Basic', X0 + W / 2, 647, 'display', 36, '#ffffff', 'center', W - 80);
      const ki = pop(tInc - 0.2, 0.45);
      if (ki > 0) scaled(X0 + W / 2, 800, ki, () => {
        K.glow(ctx, 0, 0, 140, ACC, 0.3);
        card(-100, -85, 200, 170, { fill: 'rgba(14,16,30,0.95)', stroke: ACC, lw: 4 });
        K.drawRobot(ctx, -40, 30, 0.4, { t, state: 'happy', seed: 8 });
        tick(45, -25, 28, 1);
        txt(P.included || 'Agent included', 0, 58, 'bold', 24, '#ffffff', 'center', 180);
      });
    });
    ctx.restore();
    K.drawPerson(ctx, 470, 1045, 0.95, { t, pose: t > tInc && t < rc[0] - 0.5 ? 'cheer' : (t >= rc[0] - 0.5 ? 'point' : 'stand'), mood: 'happy', skin: 0, hair: 1, shirt: 3, hairStyle: 'short', seed: 41, look: t >= rc[0] - 0.5 ? 1 : -1, flip: false });
    // right: globe with pins (abstract, no borders)
    const kg = pop(Math.min(tPay, 0.1), 0.5);
    scaled(680, 1020, kg, () => K.drawGlobe(ctx, 0, 0, 1.55, { t, arcs: 2, progress: u01(rc[0] - 0.3, rc[regs.length - 1] + 0.5) }));
    pill(680, 560, pop(Math.min(rc[0], cue(P.headCue, rc[0])) - 0.9), P.head || 'Now expanding to', { size: 26 });
    const pins = [[640, 860], [700, 830], [690, 905]];
    const pills = [[585, 650], [770, 650], [680, 730]];
    regs.forEach((r, i) => {
      const k = pop(rc[i] - 0.1, 0.4);
      if (k <= 0) return;
      const [px, py] = pins[i];
      const [lx, ly] = pills[i];
      ctx.strokeStyle = rgba(ACC, 0.7 * clamp(k)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py - 30); ctx.lineTo(lx, ly - 4); ctx.stroke();
      scaled(px, py, k, () => {
        ctx.beginPath(); ctx.arc(0, -26, 16, Math.PI, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = ACC; ctx.fill();
        ctx.beginPath(); ctx.arc(0, -26, 6, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
      });
      pill(lx, ly, k, r, { accent: true, size: 26 });
    });
  }

  else if (mode === 'limit') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 725 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 900 });
    const tC = cue(P.catchCue, 0.1), tL = cue(P.limitCue, D * 0.3), tU = cue(P.unknownCue, D * 0.55);
    pill(420, 545, pop(Math.min(tC, 0.1)), P.catch || 'The catch', { accent: true, size: 30 });
    const L0 = 340, L1 = 840, LW = L1 - L0;
    const qk = pop(tU - 0.1, 0.45);
    const qMark = (x, y, k, ph) => scaled(x + Math.sin(t * 5 + ph) * 8, y, k, () => { ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI * 2); ctx.fillStyle = '#ffe14a'; ctx.fill(); txt('?', 0, 2, 'display', 40, INK); });
    const track = (y, label) => {
      roundRect(ctx, L0, y - 16, LW, 32, 16); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill();
      txt(label, L0 - 18, y, 'display', 36, '#ffffff', 'right', 180);
    };
    // Plus lane: meter fills to the dashed limit line; the dot stops
    const y1 = 700, stopX = 640;
    track(y1, P.plusLabel || 'Basic');
    const fillX = lerp(L0 + 30, stopX, smooth(u01(0, Math.max(0.5, tL))));
    const hit = t >= tL;
    roundRect(ctx, L0, y1 - 16, fillX - L0, 32, 16); ctx.fillStyle = hit ? RED : ACC; ctx.fill();
    ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = hit ? RED : 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(stopX, y1 - 150); ctx.lineTo(stopX, y1 + 40); ctx.stroke(); ctx.restore();
    dotBot(fillX - 10, y1 - 22, 0.45, { state: hit ? 'thinking' : 'working', seed: 9 });
    if (hit) pill(stopX + 30, y1 + 70, pop(tL, 0.35), P.limits || 'Usage limits apply', { size: 24, dot: false });
    if (qk > 0) qMark(stopX, y1 - 175, qk, 0);
    // Pro lane: dot keeps going, its end is unknown too
    const y2 = 900;
    const kPro = smooth(u01(tL + 0.5, tL + 1.1));
    if (kPro > 0) {
      ctx.save(); ctx.globalAlpha = kPro;
      track(y2, P.proLabel || 'Premium');
      const run = L0 + 30 + ((t - tL) * 60) % (LW - 140);
      roundRect(ctx, L0, y2 - 16, run - L0, 32, 16); ctx.fillStyle = '#8fb0ff'; ctx.fill();
      dotBot(run - 10, y2 - 22, 0.45, { state: 'working', seed: 12 });
      ctx.restore();
      if (qk > 0) qMark(L1 - 40, y2 - 70, qk, 2);
    }
    if (qk > 0) pill(560, 990, qk, P.unknown || 'How much? Not spelled out', { size: 26 });
    K.drawPerson(ctx, 180, 1000, 0.85, { t, pose: t > tU ? 'shrug' : 'stand', mood: t > tU ? 'worried' : 'neutral', skin: 2, hair: 2, shirt: 2, hairStyle: 'long', seed: 51, look: 1 });
  }
}

// kit with a drawLabel that slides each pill to stay inside x 135..840 (the safe box after the template zoom + camera)
function safeKit(H) {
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
