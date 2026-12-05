// Scene "royalty-pipe" (full frame; promoted to the library from the 2026-12-05 "a video app stops paying fully AI
// songs" explainer). A music service's subscription money as plumbing: a glass SUBSCRIPTIONS tank
// full of coins feeds two pipes, one to a cartoon human singer's jar, one to a robot singer's jar. Songs are square
// tiles: music-note tiles (human) and robot-face tiles (fully AI). Generic, no logos, no real people; the service is
// named only in text params.
// modes (all share the same night studio):
//  cutoff  (cold open, best as a 2-beat span) coins flow down both pipes at frame 0; a red valve on the robot's pipe
//          spins shut, the flow stops, `stamp` (CUT OFF) lands; the human's pipe keeps flowing. Beat 2: `date` and
//          `rolling` pills, the robot's tile gets an `aiTag` sticker, the tank label flips `pool` -> `poolLater`.
//          params: pool, poolLater, aiTag, stamp, date, rolling, cues: cutCue, dateCue, rollCue, tagCue, poolCue
//  pool    the tank grows centre stage while a crowd of phones sends coins up into it; `big` counts up from 0 to
//          `value` (keeps the suffix of `big`, e.g. "150M+"), `unit` pill, `sub` and `when` pills.
//          params: value, big, unit, sub, when, cues: countCue, subCue, whenCue
//  notban  `other` inset (another app: an AI tile drops into a DELETE bin), while here the robot's tile keeps
//          playing and gets a `stays` check stamp; then an `ads` box pays the robot through a rule gate (`rules`);
//          then a `feed` panel where AI rows sink to the bottom and dim (`less`).
//          params: other, stays, ads, rules, feed, less, cues: otherCue, banCue, adsCue, lessCue
//  voice   a listener's phone pays a coin into the tank, which pays the human tile and not the AI tile (`zero`);
//          then a singer's waveform and a robot's copied waveform are scanned by a magnifier, `match` pill, then
//          `chipA` / `chipB` choice chips and an `optIn` pill.
//          params: you, zero, tool, match, chipA, chipB, optIn, cues: payCue, zeroCue, toolCue, matchCue
//  unclear a spectrum Human -> AI helper -> Fully AI with a dashed "where's the line" marker that wanders and settles
//          on "?", an `when` pill with a racing clock, then a check stamp + `helper` pill on the middle tile.
//          params: left, mid, right, line, when, helper, ok (check stamp text), cues: lineCue, whenCue, helperCue
// Fits: payouts / royalties cut for a kind of content, "not a ban", revenue pools, AI-music rules.
// Defaults are generic placeholders ("SUBSCRIPTIONS" -> "PAID PLANS", "100M+", "Other app: removing", "When?",
// optional pills off unless passed); pass the service's names, dates and published figures exactly. Cue params are
// narration words ("word#n" = the (n+1)th time it is spoken) or numbers (scene seconds); without them, fractions of
// the scene (cutCue / otherCue default to ~0.3 s: cold-open action). Pills slide to stay inside x 135-840.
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

export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {};
  const { clamp, lerp, smooth, easeOutCubic, roundRect, rgba } = H;
  const D = info.duration, ACC = info.accent, DANGER = (K.NEUTRAL && K.NEUTRAL.danger) || '#ff6b5e';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'cutoff';
  const TAU = Math.PI * 2;

  // ---------------------------------------------------------------- shared helpers
  function note(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-4, 22); ctx.lineTo(-4, -26); ctx.lineTo(22, -32); ctx.lineTo(22, 14); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-14, 24, 13, 10, -0.4, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, 16, 13, 10, -0.4, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function tile(x, y, s, kind, o = {}) {
    if (s <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; roundRect(ctx, -46, -42, 100, 100, 18); ctx.fill();
    roundRect(ctx, -50, -50, 100, 100, 18); ctx.fillStyle = kind === 'ai' ? ACC : '#f2f4fa'; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; ctx.stroke();
    if (kind === 'ai') {
      roundRect(ctx, -30, -24, 60, 46, 12); ctx.fillStyle = '#ffffff'; ctx.fill();
      roundRect(ctx, -22, -14, 44, 22, 8); ctx.fillStyle = '#161927'; ctx.fill();
      ctx.fillStyle = ACC; ctx.fillRect(-14, -7, 8, 8); ctx.fillRect(6, -7, 8, 8);
      ctx.fillStyle = '#161927'; ctx.fillRect(-2, -34, 4, 10); ctx.beginPath(); ctx.arc(0, -36, 5, 0, TAU); ctx.fill();
    } else note(0, 0, 1, '#161927');
    if (o.helper) {
      ctx.beginPath(); ctx.arc(36, -36, 22, 0, TAU); ctx.fillStyle = ACC; ctx.fill();
      ctx.strokeStyle = '#161927'; ctx.lineWidth = 3; ctx.stroke();
      roundRect(ctx, 24, -44, 24, 14, 5); ctx.fillStyle = '#161927'; ctx.fill();
      ctx.fillStyle = ACC; ctx.fillRect(29, -40, 4, 4); ctx.fillRect(39, -40, 4, 4);
    }
    if (o.playing) { // little sound arcs
      ctx.strokeStyle = rgba('#ffffff', 0.6); ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (let i = 0; i < 2; i++) {
        const r = 64 + i * 16 + 6 * Math.sin(t * 6 + i);
        ctx.beginPath(); ctx.arc(0, 0, r, -0.5, 0.5); ctx.stroke();
      }
    }
    ctx.restore();
  }
  function pill(x, y, pop, text, o = {}) { // centred pill, y = vertical centre
    if (pop <= 0 || !text) return;
    const size = o.size || 28;
    ctx.save(); ctx.globalAlpha *= clamp(pop * 2) * (o.alpha == null ? 1 : o.alpha);
    K.drawLabel(ctx, x, y + size * 0.875, Math.min(1.06, pop), { text, size, accent: !!o.accent, dot: !!o.dot });
    ctx.restore();
  }
  function tank(x, y, w, h, fill, label, o = {}) { // glass tank, (x, y) = top centre
    ctx.save();
    K.shadow(ctx, x, y + h + 8, w * 0.9);
    roundRect(ctx, x - w / 2 - 10, y - 14, w + 20, 22, 10); ctx.fillStyle = '#5a6390'; ctx.fill();
    roundRect(ctx, x - w / 2, y, w, h, 22); ctx.fillStyle = 'rgba(160,180,255,0.10)'; ctx.fill();
    ctx.save(); roundRect(ctx, x - w / 2, y, w, h, 22); ctx.clip();
    const fy = y + h * (1 - fill);
    ctx.fillStyle = rgba(ACC, 0.22); ctx.fillRect(x - w / 2, fy, w, h);
    // coins stacked inside (deterministic grid, slight wobble)
    const r = 17, cols = Math.floor(w / (r * 2.1));
    for (let row = 0; row < 12; row++) for (let c = 0; c < cols; c++) {
      const cy = y + h - r - row * r * 1.25;
      if (cy < fy + r * 0.4) continue;
      const cx = x - w / 2 + r * 1.2 + c * (w - r * 2.4) / Math.max(1, cols - 1) + (row % 2) * 6;
      ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.55, 0, 0, TAU);
      ctx.fillStyle = H.hash(row, c) > 0.5 ? K.ACCENT.base : K.ACCENT.shade; ctx.fill();
      ctx.strokeStyle = K.ACCENT.deep; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
    roundRect(ctx, x - w / 2, y, w, h, 22); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(220,230,255,0.55)'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.16)'; roundRect(ctx, x - w / 2 + 14, y + 12, 14, h - 24, 7); ctx.fill();
    if (label) {
      const flip = o.flip == null ? 1 : o.flip; // 0..1: scaleY flip-in of a new label
      ctx.save(); ctx.translate(x, y + (o.labelY || h * 0.5)); ctx.scale(1, Math.max(0.05, Math.abs(Math.cos(Math.PI * (1 - flip) / 2))));
      ctx.font = H.font('display', o.labelSize || 34);
      const tw = Math.min(w - 30, ctx.measureText(label).width + 40);
      roundRect(ctx, -tw / 2, -30, tw, 60, 16); ctx.fillStyle = 'rgba(10,12,22,0.86)'; ctx.fill();
      const ft = H.fitText(ctx, label, 'display', o.labelSize || 34, 18, tw - 24);
      ctx.font = ft.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff'; ctx.fillText(label, 0, 2);
      ctx.restore();
    }
    ctx.restore();
  }
  function pipe(pts, glass) {
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.strokeStyle = '#11142a'; ctx.lineWidth = 46; ctx.stroke();
    ctx.strokeStyle = glass ? 'rgba(150,170,230,0.30)' : '#4a5482'; ctx.lineWidth = 36; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 8; ctx.stroke();
    ctx.restore();
  }
  // polyline -> evenly sampled points (so pathPoint moves at constant speed)
  function sample(pts, n = 60) {
    let total = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d; }
    const out = [];
    for (let k = 0; k <= n; k++) {
      let left = total * k / n, i = 0;
      while (i < seg.length - 1 && left > seg[i]) { left -= seg[i]; i++; }
      const u = seg[i] ? left / seg[i] : 0;
      out.push([lerp(pts[i][0], pts[i + 1][0], clamp(u)), lerp(pts[i][1], pts[i + 1][1], clamp(u))]);
    }
    return out;
  }
  // coins travelling along a path; `stopAt` = time the source closes (coins already inside keep going)
  function coinStream(path, start, stopAt, gap, travel, s = 0.62, seed = 0) {
    const kMax = Math.floor((Math.min(t, stopAt) - start) / gap);
    let landed = 0;
    for (let k = Math.max(0, Math.floor((t - start - travel) / gap) - 1); k <= kMax; k++) {
      const s0 = start + k * gap, u = (t - s0) / travel;
      if (u < 0) continue;
      if (u > 1) { landed++; continue; }
      const [x, y] = K.pathPoint(path, u);
      K.drawCoin(ctx, x, y + 32 * s, s, { spin: t * 6 + k + seed, shadow: false });
    }
    return landed;
  }
  function jar(x, y, s, fill, glowA) { // bottom-centre anchored
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 130);
    if (glowA > 0) K.glow(ctx, 0, -60, 120, ACC, glowA);
    roundRect(ctx, -55, -120, 110, 120, 24); ctx.fillStyle = 'rgba(160,180,255,0.12)'; ctx.fill();
    ctx.save(); roundRect(ctx, -55, -120, 110, 120, 24); ctx.clip();
    const fy = -120 * clamp(fill);
    for (let row = 0; row < 8; row++) for (let c = 0; c < 3; c++) {
      const cy = -14 - row * 14; if (cy < fy) continue;
      ctx.beginPath(); ctx.ellipse(-30 + c * 30 + (row % 2) * 8, cy, 17, 8, 0, 0, TAU);
      ctx.fillStyle = (row + c) % 2 ? K.ACCENT.base : K.ACCENT.shade; ctx.fill();
      ctx.strokeStyle = K.ACCENT.deep; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
    roundRect(ctx, -55, -120, 110, 120, 24); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(220,230,255,0.5)'; ctx.stroke();
    roundRect(ctx, -60, -132, 120, 18, 8); ctx.fillStyle = '#5a6390'; ctx.fill();
    ctx.restore();
  }
  function valve(x, y, spin, shut) {
    ctx.save(); ctx.translate(x, y);
    roundRect(ctx, -30, -34, 60, 68, 12); ctx.fillStyle = '#2b3152'; ctx.fill();
    ctx.fillStyle = '#20243f'; ctx.fillRect(-6, -70, 12, 40);
    ctx.translate(0, -76); ctx.rotate(spin);
    ctx.strokeStyle = DANGER; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 38, 0, TAU); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.fillStyle = DANGER; ctx.fillRect(-4, 0, 8, 38); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, TAU); ctx.fillStyle = '#7a1f18'; ctx.fill();
    ctx.restore();
    if (shut > 0) K.glow(ctx, x, y - 70, 90, DANGER, 0.25 * shut);
  }
  function notesUp(x, y, active, seed) { // floating music notes from a singer
    for (let i = 0; i < 3; i++) {
      const u = ((t * 0.55 + i / 3 + seed * 0.13) % 1);
      const a = Math.sin(u * Math.PI) * active;
      if (a <= 0.02) continue;
      ctx.save(); ctx.globalAlpha = a; note(x + Math.sin(u * 7 + i) * 18 + i * 12, y - u * 110, 0.55, '#ffffff'); ctx.restore();
    }
  }
  function card(x, y, w, h, pop, o = {}) { // dark glass card, centre (x, y); caller restores
    const s = Math.min(1.04, pop);
    ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = o.fill || 'rgba(10,12,22,0.9)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = o.stroke || 'rgba(255,255,255,0.14)'; ctx.stroke();
  }
  function studio() {
    K.world.room(ctx, { t, time: 'night', floorY: 900, window: false, lamp: false, picture: false, plant: false });
    // stage lights
    for (const [lx, c] of [[200, '#7f8cff'], [780, ACC]]) {
      ctx.save(); ctx.globalAlpha = 0.07 + 0.03 * Math.sin(t * 1.3 + lx);
      ctx.beginPath(); ctx.moveTo(lx - 20, 380); ctx.lineTo(lx + 20, 380); ctx.lineTo(lx + 170, 1040); ctx.lineTo(lx - 170, 1040); ctx.closePath();
      ctx.fillStyle = c; ctx.fill(); ctx.restore();
    }
  }
  const push = (z0, z1) => { const z = lerp(z0, z1, K.phase(t, 0, D)); ctx.translate(487, 725); ctx.scale(z, z); ctx.translate(-487, -725); };

  ctx.save();
  if (mode === 'cutoff') cutoff();
  else if (mode === 'pool') pool();
  else if (mode === 'notban') notban();
  else if (mode === 'voice') voice();
  else unclear();
  ctx.restore();

  // ============================================================================================ cutoff
  function cutoff() {
    const T = { cut: at(P.cutCue, 0.35), date: at(P.dateCue, D * 0.35), roll: at(P.rollCue, D * 0.5),
                tag: at(P.tagCue, D * 0.65), pool: at(P.poolCue, D * 0.85) };
    push(1.0, 1.04);
    studio();
    const TY = 470, TW = 300, TH = 150;
    const left = sample([[440, TY + TH], [440, 690], [330, 690], [330, 862]]);
    const right = sample([[534, TY + TH], [534, 690], [650, 690], [650, 862]]);
    // pipes
    pipe(left.filter((_, i) => i % 6 === 0).concat([left[left.length - 1]]), true);
    pipe(right.filter((_, i) => i % 6 === 0).concat([right[right.length - 1]]), true);
    // coins (stream starts before frame 0 so the pipes are already full at the cold open)
    const shutAt = T.cut + 0.45;
    coinStream(left, -3, 99, 0.3, 1.5, 0.55, 0);
    coinStream(right, -3, shutAt, 0.3, 1.5, 0.55, 3);
    // jars
    const hFill = clamp(0.35 + t * 0.035, 0, 0.95), rFill = 0.35 + 0.035 * Math.min(t, shutAt + 1.5);
    jar(330, 1000, 1.0, hFill, 0.18 + 0.08 * Math.sin(t * 4));
    jar(650, 1000, 1.0, rFill, 0);
    // valve on the robot's pipe
    const spin = K.phase(t, T.cut - 0.15, T.cut + 0.5, easeOutCubic) * Math.PI * 2.5;
    valve(592, 712, spin, K.phase(t, T.cut, T.cut + 0.4));
    // tank on top
    const flip = K.phase(t, T.pool - 0.1, T.pool + 0.35);
    tank(487, TY, TW, TH, 0.62 + 0.04 * Math.sin(t * 2), flip > 0.5 ? (P.poolLater || 'PAID PLANS') : (P.pool || 'SUBSCRIPTIONS'),
      { flip: flip > 0 && flip < 1 ? Math.abs(flip - 0.5) * 2 : 1, labelSize: 32, labelY: 92 });
    // singers
    const sing = 0.5 + 0.5 * Math.sin(t * 9);
    K.drawPerson(ctx, 205, 1032, 1.2, { t, pose: t > T.cut + 0.6 ? 'cheer' : 'stand', mood: 'happy', talk: sing * 0.8, skin: 2, hair: 1, hairStyle: 'bun', shirt: '#e07a5f', look: 0.4, seed: 5 });
    notesUp(225, 700, 1, 1);
    const rShake = K.shake(t, T.cut + 0.3, 0.5, 8);
    K.drawRobot(ctx, 768 + rShake, 1032, 1.15, { t, state: t > T.cut + 0.3 ? 'thinking' : 'happy', talk: sing * 0.6, flip: true, seed: 4 });
    notesUp(760, 730, 0.7, 2);
    // song tiles above the singers
    tile(205, 580, 0.8, 'human', { playing: true });
    tile(768, 580, 0.8, 'ai', { playing: true });
    const tg = K.popIn(t, T.tag - 0.1, 0.4);
    pill(760, 496, tg, P.aiTag || 'FULLY AI', { accent: true, size: 26 });
    // the stamp
    const land = (t - (T.cut + 0.55)) / 0.5;
    if (land > 0) K.drawStamp(ctx, 650, 1010, 0.72, { kind: 'cross', text: P.stamp || 'CUT OFF', land });
    // beat-2 pills, between the jars
    pill(487, 790, K.popIn(t, T.date - 0.1, 0.4), P.date, { size: 28, dot: true });
    pill(487, 858, K.popIn(t, T.roll - 0.1, 0.4), P.rolling, { size: 26 });
  }

  // ============================================================================================ pool
  function pool() {
    const T = { when: at(P.whenCue, D * 0.2), count: at(P.countCue, D * 0.55), sub: at(P.subCue, D * 0.85) };
    push(1.0, 1.03);
    studio();
    const grow = K.phase(t, 0, 1.2, easeOutCubic);
    const TW = lerp(300, 520, grow), TH = lerp(150, 250, grow), TY = 452;
    // crowd of phones (listeners) on the floor, sending coins up
    const phones = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < (r ? 5 : 6); c++) phones.push([212 + c * 110 + (r ? 55 : 0), 900 + r * 92, r * 6 + c]);
    const fill = clamp(0.25 + 0.6 * K.phase(t, 0.3, D * 0.9));
    tank(487, TY, TW, TH, fill, null);
    phones.forEach(([x, y, i]) => {
      if (x > 880) return;
      const p = K.popIn(t, 0.1 + i * 0.05, 0.35);
      if (p <= 0) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(0.42 * Math.min(1, p), 0.42 * Math.min(1, p));
      K.drawPhone(ctx, 0, 0, 1, { t: t + i, bubbles: 2, screen: 'chat' });
      ctx.restore();
      K.glow(ctx, x, y - 50, 40, ACC, 0.2);
      // a coin from this phone up into the tank, repeating
      const per = 1.6, ph = ((t + H.hash(i, 9) * per) % per) / per;
      const [tx, ty] = [487 + (H.hash(i, 3) - 0.5) * TW * 0.6, TY + TH * 0.4];
      const u = easeOutCubic(ph);
      const cx = lerp(x, tx, u), cy = lerp(y - 110, ty, u) - Math.sin(u * Math.PI) * 60;
      if (ph < 0.92) K.drawCoin(ctx, cx, cy + 20, 0.38, { spin: t * 6 + i, shadow: false });
    });
    // the big number on the tank
    const big = String(P.big || '100M+'), m = big.match(/^([^0-9]*)(\d+)(.*)$/);
    const k = K.phase(t, T.count - 0.4, T.count + 1.0, easeOutCubic);
    const shown = m ? m[1] + Math.round((+P.value || +m[2]) * k) + m[3] : big;
    const bp = K.popIn(t, T.count - 0.5, 0.45);
    if (bp > 0) {
      ctx.save(); ctx.translate(487, TY + TH * 0.5 + 10); ctx.scale(Math.min(1.05, bp), Math.min(1.05, bp));
      const ft = H.fitText(ctx, big, 'display', 128, 60, TW - 60);
      ctx.font = ft.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(6,7,14,0.9)'; ctx.strokeText(shown, 0, 0);
      ctx.fillStyle = ACC; ctx.fillText(shown, 0, 0);
      ctx.restore();
    }
    pill(487, TY + TH + 50, K.popIn(t, T.count + 0.2, 0.4), P.unit || 'subscribers', { size: 30 });
    pill(330, TY + TH + 122, K.popIn(t, T.when - 0.1, 0.4), P.when, { size: 26, dot: true });
    pill(650, TY + TH + 122, K.popIn(t, T.sub - 0.15, 0.4), P.sub, { size: 26, accent: true });
  }

  // ============================================================================================ notban
  function notban() {
    const T = { other: at(P.otherCue, 0.3), ban: at(P.banCue, D * 0.28), ads: at(P.adsCue, D * 0.52), less: at(P.lessCue, D * 0.74) };
    push(1.0, 1.03);
    studio();
    // robot singer at right with its tile on a little screen stand
    const sing = 0.5 + 0.5 * Math.sin(t * 9);
    K.drawRobot(ctx, 760, 1032, 1.15, { t, state: t > T.ban + 0.4 ? 'happy' : 'idle', talk: sing * 0.6, flip: true, seed: 4 });
    notesUp(750, 730, 1, 2);
    ctx.save(); ctx.fillStyle = '#20243f'; ctx.fillRect(612, 640, 12, 390); ctx.restore();
    roundRect(ctx, 530, 470, 180, 180, 24); ctx.fillStyle = '#151930'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 3; ctx.stroke();
    tile(618, 560, 1.1, 'ai', { playing: true });
    const sl = (t - T.ban) / 0.5;
    if (sl > 0) K.drawStamp(ctx, 690, 700, 0.62, { kind: 'check', text: P.stays || 'STILL UP', land: sl });

    // the other app: an inset where AI tiles drop into a DELETE bin
    const ip = K.popIn(t, T.other - 0.15, 0.45), iout = 1 - smooth((t - (T.ads - 0.6)) / 0.4);
    if (ip > 0 && iout > 0) {
      ctx.save(); ctx.globalAlpha = iout; card(295, 650, 320, 400, ip);
      ctx.font = H.font('ui', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
      const ft = H.fitText(ctx, P.other || 'Other app: removing', 'ui', 26, 18, 290); ctx.font = ft.font;
      ctx.fillText(P.other || 'Other app: removing', 0, -160);
      // bin
      ctx.beginPath(); ctx.moveTo(-80, 40); ctx.lineTo(80, 40); ctx.lineTo(66, 170); ctx.lineTo(-66, 170); ctx.closePath();
      ctx.fillStyle = '#3b4260'; ctx.fill();
      roundRect(ctx, -60, 80, 120, 40, 10); ctx.fillStyle = DANGER; ctx.fill();
      ctx.font = H.font('display', 22); ctx.fillStyle = '#2a0c08'; ctx.fillText('DELETE', 0, 101);
      for (let i = 0; i < 3; i++) {
        const u = clamp((t - T.other - 0.2 - i * 0.6) / 0.6);
        if (u >= 1) continue;
        tile(lerp(-40 + i * 40, 0, u), lerp(-80, 70, u * u), 0.55 * (1 - 0.3 * u), 'ai', { rot: u * 1.5 * (i % 2 ? 1 : -1) });
      }
      ctx.restore();
    }

    // ads box pays the robot through a rule gate
    const ap = K.popIn(t, T.ads - 0.3, 0.45);
    if (ap > 0) {
      ctx.save(); ctx.translate(255, 600); ctx.scale(Math.min(1.04, ap), Math.min(1.04, ap));
      roundRect(ctx, -110, -90, 220, 150, 20); ctx.fillStyle = '#2f6f6a'; ctx.fill();
      roundRect(ctx, -94, -74, 188, 118, 14); ctx.fillStyle = '#123b39'; ctx.fill();
      ctx.font = H.font('display', 50); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC; ctx.fillText(P.ads || 'ADS', 0, -14);
      ctx.fillStyle = '#20243f'; ctx.fillRect(-8, 60, 16, 370);
      ctx.restore();
      // gate (barrier) in the middle of the path
      const gx = 420, gy = 740, lift = K.phase(t, T.ads + 0.3, T.ads + 0.8, easeOutCubic);
      ctx.save(); ctx.globalAlpha = clamp(ap);
      ctx.fillStyle = '#5a6390'; roundRect(ctx, gx - 14, gy - 10, 28, 140, 8); ctx.fill();
      ctx.translate(gx, gy); ctx.rotate(-lift * 1.2);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : DANGER; ctx.fillRect(i * 34, -10, 34, 20); }
      ctx.restore();
      pill(gx, gy + 180, ap, P.rules || 'If it meets the rules', { size: 24 });
      const path = sample([[325, 640], [420, 700], [560, 760], [650, 820]], 30);
      ctx.save(); ctx.strokeStyle = rgba('#ffffff', 0.22); ctx.lineWidth = 4; ctx.setLineDash([4, 14]); ctx.lineCap = 'round';
      K.pathDraw(ctx, path, clamp(ap)); ctx.restore();
      if (lift > 0.6) coinStream(path, T.ads + 0.7, T.less - 0.2, 0.45, 1.1, 0.5, 7);
    }

    // recommendation feed: AI rows sink and dim
    const fp = K.popIn(t, T.less - 0.3, 0.45);
    if (fp > 0) {
      ctx.save(); ctx.globalAlpha = clamp(fp); ctx.fillStyle = 'rgba(5,7,16,0.6)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      ctx.save(); card(487, 700, 560, 500, fp, { stroke: rgba(ACC, 0.5) });
      ctx.font = H.font('ui', 30); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
      ctx.fillText(P.feed || 'Recommended', -240, -200);
      const rows = ['human', 'ai', 'human', 'ai', 'human'];
      const sink = K.phase(t, T.less + 0.5, T.less + 1.6);
      // AI rows move from their slot to the bottom; human rows move up
      const order = rows.map((k, i) => ({ k, i }));
      const humans = order.filter(r => r.k === 'human'), ais = order.filter(r => r.k === 'ai');
      const slotY = (j) => -130 + j * 78;
      const finalSlot = {}; humans.forEach((r, j) => (finalSlot[r.i] = j)); ais.forEach((r, j) => (finalSlot[r.i] = humans.length + j));
      order.forEach(({ k, i }) => {
        const y = lerp(slotY(i), slotY(finalSlot[i]), sink);
        const dim = k === 'ai' ? 1 - 0.6 * sink : 1;
        ctx.save(); ctx.globalAlpha = dim;
        roundRect(ctx, -240, y - 32, 480, 64, 14); ctx.fillStyle = k === 'ai' ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.1)'; ctx.fill();
        tile(-200, y, 0.46, k);
        roundRect(ctx, -150, y - 14, k === 'ai' ? 180 : 240, 12, 6); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fill();
        roundRect(ctx, -150, y + 6, 120, 10, 5); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();
        ctx.restore();
        if (k === 'ai' && sink > 0.3) {
          // little down arrow
          ctx.save(); ctx.globalAlpha = clamp((sink - 0.3) * 3); ctx.fillStyle = DANGER; ctx.translate(200, y);
          ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(14, -8); ctx.lineTo(0, 12); ctx.closePath(); ctx.fill(); ctx.restore();
        }
      });
      ctx.restore();
      pill(487, 1000, K.popIn(t, T.less + 1.2, 0.4), P.less || 'Shown less', { size: 28, accent: true });
    }
  }

  // ============================================================================================ voice
  function voice() {
    const T = { pay: at(P.payCue, D * 0.12), zero: at(P.zeroCue, D * 0.4), tool: at(P.toolCue, D * 0.68), match: at(P.matchCue, D * 0.8) };
    push(1.0, 1.03);
    studio();
    const sw = smooth((t - (T.tool - 0.9)) / 0.5); // 0 = pay view, 1 = voice view
    if (sw < 1) {
      ctx.save(); ctx.globalAlpha = 1 - sw;
      // listener with a phone
      K.drawPerson(ctx, 185, 1032, 1.2, { t, pose: 'phone', mood: 'neutral', skin: 1, hair: 0, hairStyle: 'short', shirt: '#5fa8d3', look: 0.6, seed: 8 });
      pill(185, 690, K.popIn(t, 0.05, 0.4), P.you || 'You', { size: 28, accent: true });
      // phone -> tank
      tank(470, 470, 240, 130, 0.55, null);
      const up = sample([[220, 800], [300, 600], [420, 560]], 30);
      coinStream(up, Math.min(T.pay - 1, -1.2), 99, 0.5, 1.0, 0.45, 1);
      // tank -> human tile (flows) and tank -> AI tile (blocked)
      const hp = sample([[560, 540], [660, 520], [715, 540]], 30);
      const ap = sample([[540, 600], [630, 720], [715, 800]], 30);
      ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([4, 14]); ctx.lineWidth = 5;
      ctx.strokeStyle = rgba(ACC, 0.5); K.pathDraw(ctx, hp, 1);
      ctx.strokeStyle = rgba('#ffffff', 0.18); K.pathDraw(ctx, ap, 1); ctx.restore();
      coinStream(hp, -1.5, 99, 0.45, 0.9, 0.45, 2);
      coinStream(ap, -1.5, T.pay, 0.45, 0.9, 0.45, 5);
      tile(765, 540, 0.9, 'human', { playing: true });
      tile(765, 800, 0.9, 'ai');
      // the blocked path gets a cross + $0
      const zp = K.popIn(t, T.zero - 0.25, 0.4);
      if (zp > 0) {
        ctx.save(); ctx.translate(640, 725); ctx.scale(Math.min(1.05, zp), Math.min(1.05, zp));
        ctx.strokeStyle = DANGER; ctx.lineWidth = 12; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-26, -26); ctx.lineTo(26, 26); ctx.moveTo(26, -26); ctx.lineTo(-26, 26); ctx.stroke();
        ctx.restore();
        pill(765, 930, zp, P.zero || 'Fully AI: $0', { size: 28 });
      }
      ctx.restore();
    }
    if (sw > 0) {
      ctx.save(); ctx.globalAlpha = sw;
      // singer + waveform, robot copy + same waveform
      const sing = 0.5 + 0.5 * Math.sin(t * 9);
      K.drawPerson(ctx, 200, 1032, 1.2, { t, pose: 'stand', mood: t > T.match + 0.3 ? 'shocked' : 'happy', talk: sing * 0.8, skin: 2, hair: 1, hairStyle: 'bun', shirt: '#e07a5f', look: 0.5, seed: 5 });
      K.drawRobot(ctx, 760, 1032, 1.1, { t, state: 'working', talk: sing * 0.6, flip: true, seed: 4 });
      const wave = (x0, y0, w, col, ph) => {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const u = i / 40, a = Math.sin(u * Math.PI) * (26 + 18 * Math.sin(i * 1.7));
          const y = y0 + Math.sin(u * 22 + t * 5 + ph) * a * 0.9;
          i ? ctx.lineTo(x0 + u * w, y) : ctx.moveTo(x0 + u * w, y);
        }
        ctx.stroke(); ctx.restore();
      };
      roundRect(ctx, 150, 520, 290, 140, 22); ctx.fillStyle = 'rgba(10,12,22,0.8)'; ctx.fill();
      roundRect(ctx, 540, 520, 290, 140, 22); ctx.fill();
      wave(170, 590, 250, '#f2f4fa', 0);
      wave(560, 590, 250, ACC, 0);
      // magnifier sweeps across both
      const sweep = K.phase(t, T.tool - 0.2, T.match, easeOutCubic);
      const mx = lerp(260, 690, sweep), my = 590 + Math.sin(t * 3) * 6;
      ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(mx, my, 62, 0, TAU); ctx.stroke();
      ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 46, my + 46); ctx.lineTo(mx + 96, my + 96); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.arc(mx, my, 58, 0, TAU); ctx.fill(); ctx.restore();
      pill(487, 470, K.popIn(t, T.tool - 0.3, 0.4), P.tool || 'Voice match', { size: 28, dot: true });
      const mp = K.popIn(t, T.match, 0.4);
      if (mp > 0) {
        ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.setLineDash([8, 10]);
        ctx.beginPath(); ctx.moveTo(440, 590); ctx.lineTo(540, 590); ctx.stroke(); ctx.restore();
        pill(490, 700, mp, P.match || 'MATCH', { size: 30, accent: true });
      }
      pill(390, 790, K.popIn(t, T.match + 0.6, 0.35), P.chipA || 'Remove', { size: 26 });
      pill(590, 790, K.popIn(t, T.match + 0.8, 0.35), P.chipB || 'Leave up', { size: 26 });
      pill(487, 870, K.popIn(t, T.match + 1.1, 0.35), P.optIn, { size: 24 });
      ctx.restore();
    }
  }

  // ============================================================================================ unclear
  function unclear() {
    const T = { line: at(P.lineCue, D * 0.2), when: at(P.whenCue, D * 0.45), helper: at(P.helperCue, D * 0.8) };
    push(1.0, 1.03);
    studio();
    // spectrum bar
    const Y = 600, X0 = 195, X1 = 780;
    const bp = K.phase(t, 0, 0.6, easeOutCubic);
    ctx.save();
    const g = ctx.createLinearGradient(X0, 0, X1, 0); g.addColorStop(0, '#f2f4fa'); g.addColorStop(1, ACC);
    ctx.strokeStyle = g; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X0, Y + 90); ctx.lineTo(lerp(X0, X1, bp), Y + 90); ctx.stroke();
    ctx.restore();
    const stops = [[X0, 'human', P.left || 'Human', {}], [487, 'human', P.mid || 'AI helper', { helper: true }], [X1, 'ai', P.right || 'Fully AI', {}]];
    stops.forEach(([x, k, lab, o], i) => {
      const p = K.popIn(t, 0.1 + i * 0.2, 0.4);
      tile(x, Y, 0.95 * Math.min(1, p), k, o);
      pill(x, Y + 150, p, lab, { size: 26 });
    });
    // the dashed "line" marker, wandering between helper and fully AI, settling in the middle
    const lp = K.popIn(t, T.line - 0.2, 0.4);
    if (lp > 0) {
      const settle = smooth((t - (T.when + 1.0)) / 1.2);
      const wander = 640 + Math.sin((t - T.line) * 2.4) * 95;
      const lx = lerp(wander, 643, settle);
      ctx.save(); ctx.globalAlpha = clamp(lp); ctx.strokeStyle = DANGER; ctx.lineWidth = 6; ctx.setLineDash([14, 12]);
      ctx.beginPath(); ctx.moveTo(lx, 470); ctx.lineTo(lx, 720); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(lx, 450, 30, 0, TAU); ctx.fillStyle = DANGER; ctx.fill();
      ctx.font = H.font('display', 40); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff'; ctx.fillText('?', lx, 452);
      ctx.restore();
      pill(330, 450, lp, P.line || "Where's the line?", { size: 28 });
    }
    // people: a musician with a small robot helper, shrugging
    const out = 1;
    K.drawPerson(ctx, 300, 1032, 1.05, { t, pose: t > T.line ? 'shrug' : 'stand', mood: 'neutral', skin: 3, hair: 2, hairStyle: 'curly', shirt: '#9b7be0', look: 0.4, seed: 12 });
    K.drawRobot(ctx, 430, 1032, 0.6, { t, state: 'working', seed: 6 });
    void out;
    // when: clock racing + pill
    const wp = K.popIn(t, T.when - 0.2, 0.4);
    if (wp > 0) {
      ctx.save(); ctx.globalAlpha = clamp(wp * 2);
      K.drawClock(ctx, 740, 1010, 0.85 * Math.min(1.05, wp), { t, speed: t < T.when + 2.5 ? 6 : 0.2 });
      ctx.restore();
      pill(740, 870, wp, P.when || 'When?', { size: 26 });
    }
    // helper: check stamp on the middle tile + pill
    const sl = (t - T.helper) / 0.5;
    if (sl > 0) K.drawStamp(ctx, 540, 640, 0.5, { kind: 'check', text: P.ok || 'OK', land: sl });
    pill(520, 805, K.popIn(t, T.helper + 0.2, 0.4), P.helper, { size: 26, accent: true });
  }
}
