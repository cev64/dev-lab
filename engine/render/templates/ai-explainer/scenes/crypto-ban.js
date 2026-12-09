// Scene "crypto-ban" (full frame, one beat per mode; promoted from the 2026-12-09 encryption-ban explainer). A company tells its own AI "not this": the kit robot (product name as a plain
// text pill, never a logo) and a giant steel padlock (= widely used encryption, same look as lab-cracks.js) in a night
// lab hall. Lockpicks and cracks are metaphors only: no algorithms, no attack steps. Kit characters only.
// Fits: an AI company bans / blocks a dangerous use of its own model, usage-policy changes, safety filters with no
// exceptions, "what is still allowed" caveats, over-blocking of legitimate work.
// modes (cue params are narration words, "word#n" = the (n+1)th time, or seconds; without them, fractions of the beat):
//   hook    : cold open. The robot (`who` pill) already pushes a glowing lockpick toward the padlock's keyhole at
//             frame 0; a rule book (`book`) drops from above and slams down between them (~0.45 s), the pick snaps
//             back, a red `stamp` (NOT THIS) lands (~1.1 s), red wash; `tag` pill pops (~1.6 s). Settles.
//   policy  : a policy card: `head`, `date` pill (dateCue), up to 2 crossed-out `rules` typed in (ruleCue, mathCue),
//             a `live` check stamp lands on the card (liveCue); below, the robot looks at the padlock behind a
//             glowing rule line that drops between them on ruleCue.
//   gate    : chat bubbles ride a belt through a scanner gate into the robot; a counter card shows `value` + `label`
//             (countCue); a red `bad` card hits the gate, bounces, `blocked` pill (badCue); a `vip` badge card
//             arrives (vipCue) and bounces too, `noVip` pill (noCue).
//   stakes  : night living room, a person on the sofa with a phone; the padlock floats over the room linked to the
//             phone, `chips` [<=2] pop on `chipCues`; a pinned notice card (`notice` pill + `noticeText`, noticeCue);
//             on newCue a glowing lattice padlock (new kind of lock) drops in beside the steel one.
//   allowed : `head` pill (headCue), up to 2 tick rows `ok` (okCues); a person at a chalkboard of squiggles gets a
//             `flag` stamp (flagCue) and shrugs; `note` pill (noteCue).
// params: mode, who, book, stamp, tag, head, date, rules, live, value, label, bad, blocked, vip, noVip, chips, newLabel,
//         notice, noticeText, ok, flag, note + cues above.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  const RED = '#ff5a52', GREEN = '#4fd08a', FY = 900;
  const who = String(P.who || 'AI');
  const STEEL = { color: '#b4bcdc', shackle: '#dfe3f3' };

  // ---------- helpers ----------
  const pill = (x, y, k, text, o = {}) => { if (k <= 0) return; K.drawLabel(ctx, x, y, Math.min(1.04, k), { text, size: o.size || 28, dot: !o.accent && o.dot !== false, accent: !!o.accent }); };
  const hall = (o = {}) => {
    const dimK = o.dim || 0;
    let g = ctx.createLinearGradient(0, 0, 0, FY);
    g.addColorStop(0, mixHex('#1b2246', '#000000', dimK)); g.addColorStop(1, mixHex('#283062', '#000000', dimK));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, FY + 200);
    g = ctx.createLinearGradient(0, FY, 0, 1920);
    g.addColorStop(0, mixHex('#191e3c', '#000000', dimK)); g.addColorStop(1, '#0a0c1a');
    ctx.fillStyle = g; ctx.fillRect(-200, FY, 1480, 1300);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
    for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(487 + i * 60, FY); ctx.lineTo(487 + i * 230, 1920); ctx.stroke(); }
    for (let j = 0; j < 6; j++) { const y = FY + 18 * j * j + 20 * j; ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(1280, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(140,160,255,0.07)'; ctx.lineWidth = 3;
    for (let i = 0; i < 9; i++) { const x = 30 + i * 125; ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 520 + (i % 3) * 60); ctx.lineTo(x + 50, 560 + (i % 3) * 60); ctx.lineTo(x + 50, FY - 40); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 50, FY - 40, 6, 0, Math.PI * 2); ctx.fillStyle = 'rgba(140,160,255,0.12)'; ctx.fill(); }
    for (const lx of [200, 487, 775]) { K.glow(ctx, lx, 330, 160, '#9fb0ff', 0.10 * (1 - dimK)); roundRect(ctx, lx - 60, 300, 120, 16, 8); ctx.fillStyle = '#3a4478'; ctx.fill(); }
    if (o.alarm) { const k = 0.6 + 0.4 * Math.sin(t * 13); ctx.fillStyle = rgba(RED, (0.07 + 0.05 * k) * o.alarm); ctx.fillRect(-200, -200, 1480, 2400); }
  };
  const pedestal = (x, w, top) => {
    K.shadow(ctx, x, 1000, w * 1.4);
    roundRect(ctx, x - w / 2, top, w, 1000 - top, 10); ctx.fillStyle = '#353c66'; ctx.fill();
    roundRect(ctx, x - w / 2 - 14, top - 14, w + 28, 24, 8); ctx.fillStyle = '#4a5388'; ctx.fill();
  };
  // padlock, bottom-centre anchored; body x -45..45, y -78..0, shackle to ~-116
  const lock = (x, y, s, o = {}) => {
    const base = o.color || ACC, shade = mixHex(base, '#000000', 0.28), deep = mixHex(base, '#000000', 0.6);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (o.glow) K.glow(ctx, 0, -50, 110, base, 0.35 * o.glow);
    ctx.strokeStyle = o.shackle || '#c9cfe8'; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(-26, -70); ctx.lineTo(-26, -90); ctx.arc(0, -90, 26, Math.PI, 0); ctx.lineTo(26, -70); ctx.stroke();
    roundRect(ctx, -45, -78, 90, 78, 16); ctx.fillStyle = base; ctx.fill();
    ctx.save(); roundRect(ctx, -45, -78, 90, 78, 16); ctx.clip();
    ctx.fillStyle = shade; ctx.fillRect(18, -78, 40, 78);
    if (o.lattice) {
      ctx.strokeStyle = rgba(deep, 0.55); ctx.lineWidth = 1.6;
      for (let i = -3; i <= 3; i++) for (let j = 0; j < 5; j++) {
        const px = i * 15 + (j % 2) * 7.5, py = -70 + j * 16;
        ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fillStyle = rgba(deep, 0.7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 15, py); ctx.moveTo(px, py); ctx.lineTo(px + 7.5, py + 16); ctx.stroke();
      }
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(0, -46, 10, 0, Math.PI * 2); ctx.fillStyle = deep; ctx.fill();
    roundRect(ctx, -4, -46, 8, 22, 4); ctx.fillStyle = deep; ctx.fill();
    ctx.restore();
  };
  const sparks = (x, y, t0, n = 8, col = RED) => {
    const u = t - t0; if (u < 0 || u > 0.9) return;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + H.hash(i, 7) * 0.6, r = 30 + 120 * H.easeOutCubic(u / 0.9);
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, 6 * (1 - u / 0.9), 0, Math.PI * 2);
      ctx.fillStyle = rgba(i % 2 ? '#ffd27a' : col, 1 - u / 0.9); ctx.fill();
    }
  };
  // a glowing lockpick from (x0, y0) to its hooked tip (x1, y1)
  const lockpick = (x0, y0, x1, y1, a) => {
    if (a <= 0) return;
    const ang = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x0, y0); ctx.rotate(ang);
    K.glow(ctx, len, 0, 40, ACC, 0.5);
    roundRect(ctx, -10, -13, 70, 26, 10); ctx.fillStyle = '#5a6296'; ctx.fill();
    roundRect(ctx, -10, -13, 70, 10, 6); ctx.fillStyle = '#7880b6'; ctx.fill();
    ctx.strokeStyle = '#e8ecff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(60, 0); ctx.lineTo(len - 14, 0); ctx.quadraticCurveTo(len, 0, len, -14); ctx.stroke();
    ctx.restore();
  };
  // a red X in a circle
  const xMark = (x, y, r, k = 1) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.24; ctx.lineCap = 'round';
    const q = r * 0.42; ctx.beginPath(); ctx.moveTo(-q, -q); ctx.lineTo(q, q); ctx.moveTo(q, -q); ctx.lineTo(-q, q); ctx.stroke();
    ctx.restore();
  };
  const tick = (x, y, r, k = 1) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = GREEN; ctx.fill();
    ctx.strokeStyle = '#0d2a1a'; ctx.lineWidth = r * 0.26; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.45, 0); ctx.lineTo(-r * 0.1, r * 0.35); ctx.lineTo(r * 0.5, -r * 0.38); ctx.stroke();
    ctx.restore();
  };
  // dark card with an accent border, centred at (cx, cy)
  const card = (cx, cy, w, h, k, o = {}) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1.03, k), Math.min(1.03, k));
    roundRect(ctx, -w / 2, -h / 2, w, h, 22); ctx.fillStyle = o.fill || 'rgba(8,10,24,0.93)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = o.stroke || rgba(ACC, 0.9); roundRect(ctx, -w / 2, -h / 2, w, h, 22); ctx.stroke();
  };
  const text = (s, x, y, kind, size, min, maxW, col, align = 'center') => {
    const f = H.fitText(ctx, String(s), kind, size, min, maxW); ctx.font = f.font; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  };
  const robot = (x, y, s, o, tagK) => { K.drawRobot(ctx, x, y, s, o); pill(x, y - 232 * s, tagK, who, { size: 26 }); };

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);

  // =====================================================================================================
  if (mode === 'hook') {
    const tBook = 0.45, tStamp = 1.1;
    const alarm = smooth(clamp((t - tStamp) / 0.4));
    if (t > tBook) K.cameraShake(ctx, t, tBook, 0.45, 9);
    hall({ alarm });
    const LX = 680, LY = 905, LS = 2.5;
    pedestal(LX, 230, LY);
    lock(LX, LY, LS, { ...STEEL, glow: 0.4 + 0.3 * Math.sin(t * 4) });
    // the pick: pushes toward the keyhole, then snaps back when the book lands
    const reach = smooth(clamp((t + 0.6) / 1.0));
    const back = H.easeOutCubic(clamp((t - tBook) / 0.35));
    const tipX = lerp(lerp(470, LX - 30, reach), 360, back), tipY = LY - 46 * LS + 8;
    lockpick(300, 880, tipX, tipY, 1);
    robot(235, 1032, 1.05, { t, state: t < tBook ? 'working' : 'thinking', seed: 41 }, K.popIn(t, 0.0, 0.3));
    // the rule book drops in and slams down between them
    const fall = clamp(t / tBook);
    const by = t < tBook ? lerp(380, 1000, fall * fall) : 1000 - 26 * Math.abs(Math.sin((t - tBook) * 9)) * Math.exp(-(t - tBook) * 6);
    ctx.save(); ctx.translate(470, by); ctx.rotate(t < tBook ? -0.12 * (1 - fall) : 0);
    K.drawRulebook(ctx, 0, 0, 1.35, { open: 0, title: String(P.book || 'RULES') });
    ctx.restore();
    sparks(470, 990, tBook, 10, '#ffffff');
    if (t > tStamp) K.drawStamp(ctx, 480, 930, 1.2, { kind: 'cross', text: String(P.stamp || 'NOT THIS'), land: (t - tStamp) / 0.5 });
    pill(487, 520 + K.bob(t, 3, 1.3, 0), K.popIn(t, 1.6, 0.35), String(P.tag || 'NEW RULE'), { accent: true, size: 30 });
  }

  // =====================================================================================================
  if (mode === 'policy') {
    hall({ dim: 0.12 });
    const tDate = Math.max(0.1, at(P.dateCue, D * 0.1) - 0.3);
    const tRule = at(P.ruleCue, D * 0.35) - 0.3, tMath = at(P.mathCue, D * 0.7) - 0.4;
    const tLive = at(P.liveCue, D * 0.88) - 0.2;
    // the rule line between robot and padlock
    const rl = H.easeOutCubic(clamp((t - tRule) / 0.6));
    const LX = 700, LY = 1000;
    lock(LX, LY, 1.6, { ...STEEL, glow: 0.25 + 0.35 * smooth(clamp((t - tLive) / 0.5)) });
    if (rl > 0) {
      const top = lerp(400, 830, rl);
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createLinearGradient(0, top, 0, 1010); g.addColorStop(0, rgba(RED, 0.0)); g.addColorStop(1, rgba(RED, 0.5));
      ctx.fillStyle = g; ctx.fillRect(470, top, 22, 1010 - top);
      ctx.restore();
      ctx.fillStyle = RED; ctx.fillRect(478, top, 6, 1010 - top);
      K.glow(ctx, 481, 1004, 60, RED, 0.5);
    }
    // the robot steps back from the line, then looks at it
    const step = smooth(clamp((t - tRule - 0.2) / 0.8));
    robot(lerp(330, 250, step), 1032, 0.8, { t, state: t > tRule ? 'thinking' : 'idle', seed: 41 }, K.popIn(t, 0.1, 0.3));
    // the policy card
    const ck = K.popIn(t, 0.05, 0.45);
    if (ck > 0) {
      card(487, 630, 760, 300, ck);
      text(String(P.head || 'USAGE POLICY'), -340, -108, 'display', 34, 22, 400, '#ffffff', 'left');
      roundRect(ctx, -340, -78, 680, 3, 2); ctx.fillStyle = rgba(ACC, 0.5); ctx.fill();
      const rules = (P.rules || ['Rule one', 'Rule two']).slice(0, 2).map(String);
      const ts = [tRule, tMath];
      rules.forEach((r, i) => {
        const k = K.popIn(t, ts[i], 0.35); if (k <= 0) return;
        const y = -12 + i * 95;
        xMark(-320, y, 26, Math.min(1, k));
        let left = Math.max(0, Math.floor((t - ts[i] - 0.1) * 40));
        const lines = H.wrap(ctx, r, 'bold', 31, 590).slice(0, 2);
        ctx.font = H.font('bold', 31); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        lines.forEach((ln, j, arr) => { const s = ln.slice(0, left); left = Math.max(0, left - ln.length - 1); ctx.fillText(s, -275, y + (j - (arr.length - 1) / 2) * 38); });
      });
      ctx.restore();
    }
    pill(735, 522, K.popIn(t, tDate, 0.4), String(P.date || 'DATE'), { accent: true, size: 26 });
    if (t > tLive) K.drawStamp(ctx, 760, 900, 0.7, { kind: 'check', text: String(P.live || 'LIVE NOW'), land: (t - tLive) / 0.5 });
  }

  // =====================================================================================================
  if (mode === 'gate') {
    hall({ dim: 0.08 });
    const tCount = Math.max(0.1, at(P.countCue, D * 0.12) - 0.3);
    const tBad = Math.max(0.6, at(P.badCue, D * 0.1));
    const tVip = at(P.vipCue, D * 0.65) + 0.5, tNo = Math.min(at(P.noCue, D * 0.85), tVip + 0.4);
    const BY = 975, GX = 540;
    // belt
    roundRect(ctx, 100, BY, 700, 30, 14); ctx.fillStyle = '#353c66'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 3;
    for (let i = 0; i < 18; i++) { const x = 80 + ((i * 40 + t * 120) % 700); ctx.beginPath(); ctx.moveTo(x, BY + 6); ctx.lineTo(x - 10, BY + 24); ctx.stroke(); }
    // ordinary chat bubbles flowing through to the robot
    for (let i = -10; i < 40; i++) {
      const u = t - i * 0.7; const x = 60 + u * 190;
      if (x < 110 || x > 770) continue;
      const a = Math.min(1, (x - 110) / 40, (770 - x) / 40);
      ctx.save(); ctx.globalAlpha = a;
      roundRect(ctx, x - 34, BY - 52, 68, 44, 14); ctx.fillStyle = '#eef1ff'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 16, BY - 10); ctx.lineTo(x - 24, BY + 2); ctx.lineTo(x - 4, BY - 10); ctx.fill();
      ctx.fillStyle = '#8a90b0'; for (let d = -1; d <= 1; d++) { ctx.beginPath(); ctx.arc(x + d * 15, BY - 30, 5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    // a big stopped card: arrives at the gate at tHit, bounces back, then drops off
    const stopped = (label, tHit, o) => {
      const u = t - tHit;
      let x;
      if (u < 0) x = lerp(GX - 160, GX - 560, clamp(-u / 1.6)); else x = GX - 160 - 110 * H.easeOutCubic(clamp(u / 0.5));
      const drop = o.drop ? H.easeInOutCubic(clamp((u - 1.6) / 0.7)) : 0;
      if (drop >= 1) return;
      const sh = u > 0 && u < 0.5 ? Math.sin(u * 50) * 6 * (1 - u / 0.5) : 0;
      ctx.save(); ctx.globalAlpha = 1 - drop; ctx.translate(x + sh, BY - 8 + drop * 120);
      ctx.font = H.font('bold', 26); const w = Math.max(220, ctx.measureText(label).width + (o.badge ? 110 : 90));
      roundRect(ctx, -w / 2, -96, w, 84, 18); ctx.fillStyle = o.col; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba('#ffffff', 0.5); roundRect(ctx, -w / 2, -96, w, 84, 18); ctx.stroke();
      if (o.badge) { // a small star badge
        ctx.save(); ctx.translate(-w / 2 + 44, -54); ctx.beginPath();
        for (let i = 0; i < 10; i++) { const r = i % 2 ? 9 : 22, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath(); ctx.fillStyle = '#ffd27a'; ctx.fill(); ctx.restore();
      } else { lock(-w / 2 + 40, -36, 0.42, { ...STEEL }); }
      text(label, (o.badge ? 34 : 26), -54, 'bold', 26, 18, w - 100, o.ink || '#ffffff');
      ctx.restore();
    };
    stopped(String(P.bad || 'BREAK THE LOCK'), tBad, { col: '#b8323a', drop: true });
    if (t > tVip - 1.7) stopped(String(P.vip || 'VERIFIED PRO'), tVip, { col: '#3b4a8a', badge: true, drop: false });
    // the gate (scanner arch)
    const flash = Math.max(clamp(1 - Math.abs(t - tBad) / 0.6), clamp(1 - Math.abs(t - tVip) / 0.6));
    const gc = mixHex(ACC, RED, flash);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(GX - 70, 0, GX + 70, 0); g.addColorStop(0, rgba(gc, 0)); g.addColorStop(0.5, rgba(gc, 0.28 + 0.3 * flash)); g.addColorStop(1, rgba(gc, 0));
    ctx.fillStyle = g; ctx.fillRect(GX - 70, 700, 140, BY - 700);
    ctx.restore();
    for (const px of [GX - 70, GX + 70]) { roundRect(ctx, px - 14, 690, 28, BY + 30 - 690, 10); ctx.fillStyle = '#4a5388'; ctx.fill(); }
    roundRect(ctx, GX - 92, 676, 184, 34, 12); ctx.fillStyle = '#4a5388'; ctx.fill();
    ctx.beginPath(); ctx.arc(GX, 693, 9, 0, Math.PI * 2); ctx.fillStyle = gc; ctx.fill(); K.glow(ctx, GX, 693, 40, gc, 0.6);
    // the robot receiving the bubbles
    robot(845, 1032, 0.9, { t, state: 'working', seed: 41, flip: true }, K.popIn(t, 0.1, 0.3));
    // counter card
    const ck = K.popIn(t, tCount, 0.45);
    if (ck > 0) {
      card(487, 520, 560, 170, ck);
      text(String(P.value || '1%'), 0, -22, 'display', 76, 40, 500, ACC);
      text(String(P.label || 'OF REQUESTS'), 0, 50, 'ui', 28, 18, 500, '#dfe3f3');
      ctx.restore();
    }
    pill(GX - 270, 760, K.popIn(t, tBad + 0.2, 0.35) * (1 - clamp((t - tBad - 2.2) / 0.4)), String(P.blocked || 'BLOCKED'), { size: 28 });
    pill(GX - 270, 760, K.popIn(t, tNo, 0.4), String(P.noVip || 'NO EXCEPTIONS'), { accent: true, size: 28 });
  }

  // =====================================================================================================
  if (mode === 'stakes') {
    const room = K.world.livingRoomNight(ctx, { t, lampOn: 1 });
    const chips = (P.chips || ['BANKING', 'MESSAGES']).slice(0, 2).map(String);
    const cues = P.chipCues || [];
    const tc = chips.map((_, i) => at(cues[i], D * (0.18 + 0.15 * i)) - 0.3);
    const tNotice = at(P.noticeCue, D * 0.6) - 0.4, tNew = at(P.newCue, D * 0.82) - 0.3;
    const px = 300, fy = room.sofa ? room.sofa.feetY : 1040;
    K.drawPerson(ctx, px, fy, 1.6, { t, pose: 'sit-phone', seat: false, mood: t > tNotice ? 'worried' : 'neutral', shirt: 2, hair: 1, hairStyle: 'curly', skin: 2, seed: 5, look: 0.5 });
    // floating padlock over the room, dotted link down to the phone
    const LX = 620, LY = 945 + K.bob(t, 6, 1.1, 0);
    const lk = K.popIn(t, 0.05, 0.5);
    const shiftK = H.easeInOutCubic(clamp((t - tNew) / 0.8));
    if (lk > 0) {
      ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = rgba(ACC, 0.7 * lk); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(355, 850); ctx.quadraticCurveTo(470, 720, LX - 60, LY - 90); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(LX - 70 * shiftK, LY); ctx.scale(lk, lk);
      lock(0, 0, 1.85, { ...STEEL, glow: 0.4 });
      ctx.restore();
    }
    // the chips around the padlock
    chips.forEach((c, i) => {
      const k = K.popIn(t, tc[i], 0.4);
      pill(650, 560 + i * 64, k, c, { size: 28 });
    });
    // pinned notice card (top left)
    const nk = K.popIn(t, tNotice, 0.45);
    if (nk > 0) {
      ctx.save(); ctx.translate(290, 545); ctx.rotate(-0.04); ctx.scale(Math.min(1.03, nk), Math.min(1.03, nk));
      roundRect(ctx, -170, -80, 340, 160, 14); ctx.fillStyle = '#f3f0e6'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, -70, 10, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
      roundRect(ctx, -60, -56, 120, 38, 10); ctx.fillStyle = '#2b3463'; ctx.fill();
      text(String(P.notice || 'NOTICE'), 0, -37, 'display', 26, 16, 110, '#ffffff');
      ctx.font = H.font('bold', 26); ctx.fillStyle = '#2b2f45'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const lines = H.wrap(ctx, String(P.noticeText || 'Switch to new locks'), 'bold', 26, 300);
      (Array.isArray(lines) ? lines : [String(P.noticeText)]).slice(0, 2).forEach((ln, j) => ctx.fillText(ln, 0, 15 + j * 32));
      ctx.restore();
    }
    // the new (lattice) padlock drops in beside the steel one
    if (t > tNew) {
      const d = H.easeOutCubic(clamp((t - tNew) / 0.6));
      const nx = LX + 165, ny = lerp(520, LY, d);
      lock(nx, ny, 1.5, { lattice: true, glow: 0.8 });
      sparks(nx, LY - 60, tNew + 0.6, 8, ACC);
      pill(nx, LY + 34, K.popIn(t, tNew + 0.6, 0.35), String(P.newLabel || 'NEWER LOCK'), { accent: true, size: 24 });
    }
  }

  // =====================================================================================================
  if (mode === 'allowed') {
    hall({ dim: 0.15 });
    const okCues = P.okCues || [];
    const ok = (P.ok || ['Allowed one', 'Allowed two']).slice(0, 2).map(String);
    const tHead = Math.max(0.05, at(P.headCue, 0.3) - 0.5);
    const to = ok.map((_, i) => at(okCues[i], D * (0.22 + 0.18 * i)) - 0.3);
    const tFlag = at(P.flagCue, D * 0.72) - 0.1, tNote = at(P.noteCue, D * 0.85) - 0.4;
    pill(487, 492, K.popIn(t, tHead, 0.4), String(P.head || 'STILL ALLOWED'), { accent: true, size: 30 });
    ok.forEach((s, i) => {
      const k = K.popIn(t, to[i], 0.4); if (k <= 0) return;
      const y = 580 + i * 92;
      ctx.save(); ctx.translate(487, y); ctx.scale(Math.min(1.03, k), Math.min(1.03, k));
      roundRect(ctx, -360, -40, 720, 80, 18); ctx.fillStyle = 'rgba(8,10,24,0.9)'; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = rgba(GREEN, 0.8); roundRect(ctx, -360, -40, 720, 80, 18); ctx.stroke();
      tick(-315, 0, 24);
      text(s, -270, 0, 'bold', 31, 20, 600, '#ffffff', 'left');
      ctx.restore();
    });
    // chalkboard with abstract squiggles (no real maths)
    const BX = 600, BT = 800, BW = 380, BH = 200;
    roundRect(ctx, BX - BW / 2 - 12, BT - 12, BW + 24, BH + 24, 14); ctx.fillStyle = '#7a5a3c'; ctx.fill();
    roundRect(ctx, BX - BW / 2, BT, BW, BH, 8); ctx.fillStyle = '#21463a'; ctx.fill();
    for (const lx of [BX - 120, BX + 120]) { roundRect(ctx, lx - 8, BT + BH + 10, 16, 1010 - BT - BH - 10, 6); ctx.fillStyle = '#5c4430'; ctx.fill(); }
    ctx.strokeStyle = 'rgba(240,240,230,0.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const write = clamp(t / (D * 0.6));
    for (let r = 0; r < 3; r++) {
      const y0 = BT + 45 + r * 55, n = 7, upto = Math.floor(write * 3 * n) - r * n;
      ctx.beginPath();
      for (let i = 0; i < Math.min(n, upto); i++) {
        const x = BX - 160 + i * 44, h = 10 + 8 * H.hash(r, i);
        if (H.hash(i, r + 5) > 0.5) { ctx.moveTo(x + 14, y0); ctx.arc(x, y0, 14, 0, Math.PI * 2); }
        else { ctx.moveTo(x - 14, y0 + h); ctx.quadraticCurveTo(x, y0 - h * 2, x + 14, y0 + h); }
      }
      ctx.stroke();
    }
    const flagged = t > tFlag;
    K.drawPerson(ctx, 220, 1035, 1.3, { t, pose: flagged && t > tFlag + 0.8 ? 'shrug' : 'point', mood: flagged ? 'shocked' : 'happy', shirt: 3, hair: 2, hairStyle: 'bun', skin: 0, seed: 9, look: flagged ? 0.6 : 0.8 });
    if (flagged) {
      ctx.fillStyle = rgba(RED, 0.18 * smooth(clamp((t - tFlag) / 0.4))); roundRect(ctx, BX - BW / 2, BT, BW, BH, 8); ctx.fill();
      K.drawStamp(ctx, BX + 10, BT + 215, 0.95, { kind: 'cross', text: String(P.flag || 'FLAGGED?'), land: (t - tFlag) / 0.5 });
    }
    pill(600, 762, K.popIn(t, tNote, 0.4), String(P.note || 'May block some real work'), { size: 28 });
  }

  ctx.restore();
}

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
