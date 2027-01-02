// Scene "scam-compound-escape" (full frame, one beat per mode). A worker trapped in a walled scam compound asks a
// chatbot for help, reaches a newsroom, and walks out when the company dissolves; then the chatbot's advice turns out
// to be partly wrong. Calm cartoon: generic kit characters only (no real people), no weapons, no flags, no logos;
// product / outlet names are plain text pills. First used 2027-01-02 (AP/FRONTLINE: ChatGPT and a Cambodian scam
// compound). Fits: trafficking / scam-compound stories, "a chatbot helped someone in danger" stories, bad-advice caveats.
// Defaults are the 2027-01-02 story's published figures and verbatim quotes: pass your own story's.
// Cues are narration words ("word#n" = (n+1)th time) or scene seconds; without them fractions of the scene.
// modes (params.mode):
//   cold      cold open: night dorm behind a barred window, the worker hunched over a glowing phone, a chat panel
//             (`bot` header) with typing bubbles, a FOR SALE price tag (`price`) swinging down onto him by ~0.8 s.
//   compound  night yard inside a high wall (`place`, `kind` pills); wallCue draws a height marker (`height`); on
//             warnCue a colleague walks up with a "..." bubble; saleCue the FOR SALE tag drops; priceCue the price pops.
//   debt      he walks in through an arch (`willLabel` check pill on willCue); billCue a receipt unrolls (`items`,
//             total counts to `total` + `totalSub`); typeCue he sits with the phone; quoteCue a quote bubble (`quote`).
//   chat      a big phone screen (`bot` header): reply bubble `reply` (aliveCue), rows `rows` [{text, cue, icon}]; the
//             worker at right; apCue an envelope flies to a newsroom tower (`outlet`); dayCue a `dayStamp` check stamp.
//   gate      night wall with a barred gate: advocateCue a phone link tile (`advocate`); sweepCue police-light glow +
//             `sweep` pill; dissolveCue a notice on the gate (`notice`); gateCue he walks up behind the bars;
//             clockCue a clock counts to `minutes` (`minLabel`); outCue the gate slides open, he walks out (`outLabel`).
//   caveat    chat card quoting the bot's claim (`claim`, `claimBy`); falseCue a cross stamp (`falseStamp`); laterCue a
//             second card (`laterBy`, `later` quote); the worker reads, worried.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, roundRect, easeOutCubic, easeInOutCubic, rgba, lerp } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const RED = '#ff4d5e', PAPER = '#f4f6fb', INK = '#141829', BLUE = '#4c8dff';
  const mode = P.mode || 'cold';
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.04, k), { text, size: o.size || 28, accent: !!o.accent, dot: !!o.dot }); };
  const txt = (s, x, y, kind, size, col, align = 'center', maxW = 2000, min = 18) => {
    const f = H.fitText(ctx, s, kind, size, min, maxW);
    ctx.font = f.font; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  };
  const lines = (s, x, y, kind, size, col, maxW, lh = 1.22, align = 'left') => {
    const L = H.wrap(ctx, s, kind, size, maxW);
    ctx.font = H.font(kind, size); ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle';
    L.forEach((l, i) => ctx.fillText(l, x, y + i * size * lh));
    return L.length;
  };
  const WORKER = { skin: 1, hair: 0, hairStyle: 'short', shirt: 4, seed: 11 };
  const price = P.price || '$15,000';
  ctx.save();

  // ------------------------------------------------------------------------------------------------ cold
  if (mode === 'cold') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 760 }, { t: D, zoom: 1.08, x: 470, y: 760 }]);
    dorm(ctx, H, K, t);
    // the worker hunched on a stool, typing fast
    K.drawPerson(ctx, 300, 1015, 1.75, { t, pose: 'sit-phone', typing: 2, mood: 'worried', look: 0.3, ...WORKER });
    K.glow(ctx, 305, 1015 - 150 * 1.75, 90, ACC, 0.55 + 0.15 * Math.sin(t * 6));
    // chat panel (right)
    chatPanel(ctx, H, K, 560, 455, 340, 330, 1, P.bot || 'ChatGPT', ACC, t, (c) => {
      const b1 = K.popIn(t, 0.05, 0.35), b2 = K.popIn(t, 0.75, 0.35);
      if (b1 > 0) bars(ctx, H, c.x + c.w - 24, c.y + 100, 210, 2, ACC, b1, 'right');
      if (b2 > 0) bars(ctx, H, c.x + c.w - 24, c.y + 178, 170, 1, ACC, b2, 'right');
      dots(ctx, H, c.x + 26, c.y + c.h - 50, t, '#3a4068');
    });
    // FOR SALE tag swings down onto him
    const drop = t < 0 ? 0 : 1 - Math.pow(1 - clamp(t / 0.8), 3);
    const sw = Math.sin(t * 4.2) * 0.22 * Math.exp(-t * 0.9) + Math.sin(t * 1.6) * 0.03;
    saleTag(ctx, H, 300, lerp(300, 470, drop), 1.05, sw, price, RED, INK, PAPER, 1);
    if (t > 0.85) K.glow(ctx, 300, 560, 140, RED, 0.25 * (1 - clamp((t - 0.85) / 0.8)));
  }

  // ------------------------------------------------------------------------------------------------ compound
  else if (mode === 'compound') {
    const tWall = at(P.wallCue, D * 0.35) - 0.3, tWarn = at(P.warnCue, D * 0.55) - 0.9, tSale = at(P.saleCue, D * 0.78) - 0.3, tPrice = at(P.priceCue, D * 0.85) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 470, y: 760 }]);
    yard(ctx, H, K, t, 560);
    const pf = 1 - clamp((t - tSale + 0.2) / 0.4);
    if (pf > 0) { ctx.save(); ctx.globalAlpha = pf;
      pill(300, 470, K.popIn(t, 0.2, 0.4), P.place || 'CAMBODIA', { dot: true });
      pill(650, 470, K.popIn(t, 0.55, 0.4), P.kind || 'SCAM COMPOUND', { accent: true });
      ctx.restore(); }
    // background workers at desks-height, all looking at each other
    for (let i = 0; i < 3; i++) K.drawPerson(ctx, 640 + i * 95, 925, 0.85, { t, pose: 'phone', mood: 'neutral', skin: (i + 2) % 5, hair: i % 2, shirt: (i + 1) % 5, seed: 20 + i, look: -0.8 });
    // height marker on the wall
    const mk = easeInOutCubic(clamp((t - tWall) / 0.7));
    if (mk > 0) {
      const x = 185, y0 = 1005, y1 = lerp(1005, 565, mk);
      ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 18, y1 + 20); ctx.lineTo(x, y1); ctx.lineTo(x + 18, y1 + 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 18, y0); ctx.lineTo(x + 18, y0); ctx.stroke();
      ctx.restore();
      pill(x, 800, K.popIn(t, tWall + 0.5, 0.4), P.height || '3 M', { accent: true, size: 30 });
    }
    // the colleague walks in from the right and leans in
    const cw = easeInOutCubic(clamp((t - tWarn) / 1.0));
    const cx = lerp(1130, 540, cw);
    const shocked = t > tSale + 0.2;
    K.drawPerson(ctx, 350, 1020, 1.7, { t, pose: shocked ? 'shrug' : 'stand', mood: shocked ? 'shocked' : t > tWarn + 1.2 ? 'worried' : 'neutral', look: cw > 0.3 ? 0.8 : 0, ...WORKER });
    if (cw > 0) K.drawPerson(ctx, cx, 1025, 1.62, { t, pose: 'stand', walk: cw < 1 ? t : undefined, flip: true, mood: 'worried', talk: cw >= 1 && t < tSale + 0.8 ? info.env : 0, skin: 3, hair: 1, hairStyle: 'curly', shirt: 1, seed: 5, look: -0.8 });
    if (cw >= 1) K.drawSpeechBubble(ctx, 600, 640, 1, { text: '...', size: 34, tail: 'left', pop: K.popIn(t, tWarn + 1.0, 0.35) });
    // the tag drops on him
    const dk = clamp((t - tSale) / 0.6);
    if (dk > 0) {
      const y = lerp(250, 470, 1 - Math.pow(1 - dk, 3));
      const sw = Math.sin((t - tSale) * 4.2) * 0.2 * Math.exp(-(t - tSale) * 0.9);
      saleTag(ctx, H, 350, y, 1.0, sw, t > tPrice ? price : '', RED, INK, PAPER, K.popIn(t, tPrice, 0.4));
    }
  }

  // ------------------------------------------------------------------------------------------------ debt
  else if (mode === 'debt') {
    const tWill = at(P.willCue, D * 0.12) - 0.2, tBill = at(P.billCue, D * 0.3) - 0.5, tType = at(P.typeCue, D * 0.55) - 0.3, tQuote = at(P.quoteCue, D * 0.8) - 0.5;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 480, y: 755 }]);
    yard(ctx, H, K, t, 600, { arch: 330 });
    // he walks in through the arch with a suitcase, then stops and (later) sits
    const wk = easeInOutCubic(clamp(t / 2.4));
    const x = lerp(60, 330, wk), sitting = t > tType;
    const mood = t < tBill + 0.8 ? 'happy' : 'worried';
    if (!sitting) {
      K.drawPerson(ctx, x, 1020, 1.62, { t, pose: 'stand', walk: wk < 1 ? t : undefined, mood, ...WORKER });
      K.drawBriefcase(ctx, x + 62, 1022, 0.55);
    } else {
      K.drawBriefcase(ctx, 430, 1022, 0.55);
      K.drawPerson(ctx, 320, 1020, 1.62, { t, pose: 'sit-phone', typing: 1, mood: 'worried', ...WORKER });
      K.glow(ctx, 322, 1020 - 150 * 1.62, 80, ACC, 0.5);
    }
    const wf = 1 - clamp((t - tQuote + 0.2) / 0.3);
    if (wf > 0) { ctx.save(); ctx.globalAlpha = wf; pill(330, 500, K.popIn(t, tWill, 0.4), P.willLabel || 'WENT WILLINGLY', { dot: true }); ctx.restore(); }
    // the receipt unrolls at right
    const rk = easeOutCubic(clamp((t - tBill) / 0.9));
    if (rk > 0) {
      const items = P.items || ['TRAVEL', 'BORDER BRIBES', 'VISA'];
      const RX = 640, RW = 270, RY = 440, RH = 520 * rk;
      ctx.save();
      roundRect(ctx, RX, RY, RW, RH, 14); ctx.fillStyle = PAPER; ctx.fill();
      ctx.beginPath(); ctx.rect(RX, RY, RW, RH); ctx.clip();
      txt(P.billHead || 'FIRST MONTH', RX + RW / 2, RY + 40, 'display', 28, INK, 'center', RW - 30);
      ctx.fillStyle = 'rgba(20,24,41,0.15)'; ctx.fillRect(RX + 20, RY + 68, RW - 40, 3);
      items.forEach((it, i) => {
        const k = clamp((t - tBill - 0.4 - i * 0.3) / 0.3);
        if (k <= 0) return;
        ctx.globalAlpha = k;
        txt(it, RX + 24, RY + 108 + i * 52, 'ui', 26, '#4a557e', 'left', RW - 48);
        ctx.fillStyle = 'rgba(20,24,41,0.10)'; ctx.fillRect(RX + 24, RY + 132 + i * 52, RW - 48, 2);
        ctx.globalAlpha = 1;
      });
      const tTot = tBill + 0.5 + items.length * 0.3;
      if (t > tTot) {
        const n = Math.round(K.countUp(+(P.total ?? 100000), t, tTot, 1.0));
        ctx.fillStyle = RED; ctx.fillRect(RX + 20, RY + 330, RW - 40, 4);
        txt((P.currency ?? '¥') + n.toLocaleString('en-US'), RX + RW / 2, RY + 392, 'display', 50, RED, 'center', RW - 30);
        txt(P.totalSub || '≈ $15,000', RX + RW / 2, RY + 450, 'ui', 28, INK, 'center', RW - 30);
      }
      // torn bottom edge
      ctx.restore();
      ctx.save(); ctx.fillStyle = PAPER; ctx.beginPath(); ctx.moveTo(RX, RY + RH - 2);
      for (let i = 0; i <= 12; i++) ctx.lineTo(RX + (i / 12) * RW, RY + RH + (i % 2 ? 12 : 0));
      ctx.lineTo(RX + RW, RY + RH - 2); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    // the typed quote
    const qk = K.popIn(t, tQuote, 0.4);
    if (qk > 0) {
      const q = P.quote || 'now I\u2019ve become a debt slave';
      K.drawSpeechBubble(ctx, 335, 630, 1, { text: '\u201c' + q + '\u201d', size: 34, maxW: 360, tail: 'center', pop: qk });
    }
  }

  // ------------------------------------------------------------------------------------------------ chat
  else if (mode === 'chat') {
    const tAlive = at(P.aliveCue, D * 0.08) - 0.25, tAp = at(P.apCue, D * 0.7) - 0.3, tDay = at(P.dayCue, D * 0.9) - 0.3;
    const rows = P.rows || [
      { text: 'Aid groups to contact', cue: P.aidCue, icon: 'list' },
      { text: 'How to message securely', cue: P.secureCue, icon: 'lock' },
      { text: 'Journalists can\u2019t rescue people', cue: P.journoCue, icon: 'warn' },
    ];
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 750 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#1f2340' });
    chatPanel(ctx, H, K, 120, 430, 500, 600, K.popIn(t, 0, 0.4), P.bot || 'ChatGPT', ACC, t, (c) => {
      const rk = K.popIn(t, tAlive, 0.4);
      if (rk > 0) {
        ctx.save(); ctx.translate(c.x + 24, c.y + 96); ctx.scale(Math.min(1, rk), Math.min(1, rk));
        roundRect(ctx, 0, 0, c.w - 48, 96, 22); ctx.fillStyle = '#2c3358'; ctx.fill();
        txt('\u201c' + (P.reply || 'stay alive, get out') + '\u201d', (c.w - 48) / 2, 48, 'display', 36, ACC, 'center', c.w - 80);
        ctx.restore();
      }
      rows.forEach((r, i) => {
        const tk = at(r.cue, D * (0.25 + i * 0.15)) - 0.3, k = K.popIn(t, tk, 0.4);
        if (k <= 0) return;
        const y = c.y + 222 + i * 112;
        ctx.save(); ctx.translate(c.x + 24, y); ctx.globalAlpha = clamp(k); ctx.translate(K.slideIn(t, tk, 0.4, 40), 0);
        roundRect(ctx, 0, 0, c.w - 48, 92, 20); ctx.fillStyle = r.icon === 'warn' ? 'rgba(255,77,94,0.16)' : 'rgba(255,255,255,0.08)'; ctx.fill();
        rowIcon(ctx, H, K, 46, 46, r.icon, ACC, RED);
        const n = H.wrap(ctx, r.text, 'ui', 28, c.w - 150).length;
        lines(r.text, 92, 46 - (n - 1) * 17, 'ui', 28, '#ffffff', c.w - 150, 1.2);
        ctx.restore();
      });
    });
    // the worker (right), reading
    const out = easeInOutCubic(clamp((t - tAp - 0.2) / 0.6));
    K.drawPerson(ctx, 780, 1035, 1.05, { t, pose: 'phone', typing: t > tAp - 0.6 && t < tAp + 0.6 ? 2 : 0, mood: t > tDay ? 'happy' : 'worried', look: -0.5, ...WORKER });
    // newsroom tower pops up behind him
    const bk = K.popIn(t, tAp - 0.2, 0.5);
    if (bk > 0) {
      ctx.save(); ctx.translate(780, 765); ctx.scale(Math.min(1.03, bk), Math.min(1.03, bk));
      K.drawBuilding(ctx, 0, 0, 0.78, { t, color: '#3a4775', floors: 4, lit: 0.3 + 0.6 * clamp((t - tAp - 1.2) / 0.5) });
      ctx.restore();
      pill(780, 555, K.popIn(t, tAp, 0.4), P.outlet || 'THE AP', { accent: true });
    }
    // envelope flies from the panel to the tower
    const ek = clamp((t - tAp - 0.3) / 1.0);
    if (ek > 0 && ek < 1) {
      const e = easeInOutCubic(ek);
      const ex = lerp(450, 780, e), ey = lerp(760, 660, e) - Math.sin(e * Math.PI) * 200;
      envelope(ctx, H, ex, ey, 1.0 - 0.3 * e, (1 - e) * -0.3 + Math.sin(t * 8) * 0.05, ACC);
      K.glow(ctx, ex, ey, 60, ACC, 0.6);
    }
    if (t > tDay) K.drawStamp(ctx, 780, 790, 0.8, { kind: 'check', text: P.dayStamp || 'SAME DAY', land: clamp((t - tDay) / 0.5) });
    void out;
  }

  // ------------------------------------------------------------------------------------------------ gate
  else if (mode === 'gate') {
    const tAdv = at(P.advocateCue, D * 0.12) - 0.4, tSweep = at(P.sweepCue, D * 0.33) - 0.3, tDis = at(P.dissolveCue, D * 0.5) - 0.3;
    const tGate = at(P.gateCue, D * 0.68) - 0.8, tClock = at(P.clockCue, D * 0.76) - 0.2, tOut = at(P.outCue, D * 0.93) - 1.0;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
    const GX = 487, GW = 300, GT = 640, GB = 1010;
    const open = easeInOutCubic(clamp((t - tOut) / 0.6));
    // the worker inside, behind the bars, then out through the opening
    const walkUp = easeInOutCubic(clamp((t - tGate) / 1.2));
    const walkOut = easeInOutCubic(clamp((t - tOut - 0.3) / 1.0));
    yard(ctx, H, K, t, 600, { gate: { x: GX, w: GW, top: GT, open, inside: (c) => {
      if (walkOut > 0) return;
      if (walkUp > 0) K.drawPerson(c, GX, lerp(940, 1000, walkUp), lerp(1.0, 1.45, walkUp), { t, pose: 'stand', walk: walkUp < 1 ? t : undefined, mood: 'worried', ...WORKER });
    } } });
    // police-light sweep over the wall
    const sk = clamp((t - tSweep) / 0.5);
    if (sk > 0) {
      const f = Math.sin(t * 9) > 0;
      K.glow(ctx, 160, 600, 260, f ? RED : BLUE, 0.35 * sk);
      K.glow(ctx, 860, 600, 260, f ? BLUE : RED, 0.35 * sk);
      pill(487, 470, K.popIn(t, tSweep, 0.4), P.sweep || 'CAMBODIA SWEEPS COMPOUNDS', { size: 26, dot: true });
    }
    // advocate link tile (left, over the wall)
    const ak = K.popIn(t, tAdv, 0.45);
    if (ak > 0) {
      ctx.save(); ctx.translate(210, 720); ctx.scale(Math.min(1, ak), Math.min(1, ak));
      roundRect(ctx, -105, -80, 210, 160, 24); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
      K.drawPhone(ctx, 0, 70, 0.5, { t: t - tAdv, bubbles: 3, every: 0.5, typing: true, shadow: false });
      ctx.restore();
      pill(210, 640, ak, P.advocate || 'ADVOCATE', { size: 24, accent: true });
    }
    // notice on the gate
    const nk = K.popIn(t, tDis, 0.4);
    if (nk > 0) {
      ctx.save(); ctx.translate(775, 720); ctx.rotate(-0.05); ctx.scale(Math.min(1.05, nk), Math.min(1.05, nk));
      roundRect(ctx, -115, -70, 230, 140, 10); ctx.fillStyle = PAPER; ctx.fill();
      txt(P.noticeHead || 'COMPANY', 0, -36, 'ui', 26, '#4a557e');
      txt(P.notice || 'DISSOLVED', 0, 16, 'display', 40, RED, 'center', 200);
      ctx.restore();
    }
    // the clock counts to 26 minutes
    const ck = K.popIn(t, tClock, 0.4);
    if (ck > 0) {
      const mins = +(P.minutes ?? 26), m = Math.min(mins, Math.round(mins * easeOutCubic(clamp((t - tClock) / Math.max(0.6, tOut - tClock)))));
      ctx.save(); ctx.translate(735, 960); ctx.scale(Math.min(1, ck), Math.min(1, ck));
      K.drawClock(ctx, 0, 0, 0.95, { t: t - tClock, speed: 0.6, hour: 11 });
      ctx.restore();
      pill(850, 925, ck, m + ' ' + (P.minLabel || 'MIN'), { accent: true, size: 30 });
    }
    // out: he walks through and towards us, relieved
    if (walkOut > 0) {
      K.glow(ctx, GX, 860, 240, ACC, 0.3 * open);
      K.drawPerson(ctx, lerp(GX, 420, walkOut), lerp(1000, 1030, walkOut), lerp(1.45, 1.7, walkOut), { t, pose: walkOut >= 1 ? 'cheer' : 'stand', walk: walkOut < 1 ? t : undefined, mood: 'happy', ...WORKER });
      pill(420, 560, K.popIn(t, tOut + 1.0, 0.35), P.outLabel || 'OUT', { accent: true, size: 34 });
    }
  }

  // ------------------------------------------------------------------------------------------------ caveat
  else if (mode === 'caveat') {
    const tClaim = at(P.claimCue, D * 0.2) - 0.4, tFalse = at(P.falseCue, D * 0.52) - 0.2, tLater = at(P.laterCue, D * 0.65) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 750 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: false, wall: '#1f2340' });
    K.drawPerson(ctx, 800, 1030, 1.45, { t, pose: 'phone', mood: t > tFalse ? 'worried' : 'neutral', look: -0.6, ...WORKER });
    // the claim card
    const ck = K.popIn(t, tClaim, 0.45);
    if (ck > 0) {
      const dim = clamp((t - tFalse - 0.3) / 0.5);
      ctx.save(); ctx.translate(130, 440); ctx.scale(Math.min(1.02, ck), Math.min(1.02, ck));
      roundRect(ctx, 0, 0, 540, 300, 26); ctx.fillStyle = '#151a33'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
      txt(P.claimBy || 'CHATGPT TOLD HIM', 30, 44, 'ui', 24, ACC, 'left', 500);
      ctx.globalAlpha = 1 - 0.45 * dim;
      const claim = '\u201c' + (P.claim || 'These organizations will not disclose information to China or the local police') + '\u201d';
      const nL = lines(claim, 30, 104, 'bold', 32, '#ffffff', 420, 1.25);
      ctx.globalAlpha = 1;
      if (dim > 0) {
        ctx.strokeStyle = rgba(RED, dim); ctx.lineWidth = 5; ctx.beginPath();
        const WL = H.wrap(ctx, claim, 'bold', 32, 420); ctx.font = H.font('bold', 32);
        for (let i = 0; i < nL; i++) { const w = ctx.measureText(WL[i]).width, k = clamp(dim * nL - i); if (k <= 0) break; ctx.moveTo(30, 104 + i * 40); ctx.lineTo(30 + w * k, 104 + i * 40); }
        ctx.stroke();
      }
      ctx.restore();
    }
    if (t > tFalse) K.drawStamp(ctx, 618, 790, 0.72, { kind: 'cross', text: P.falseStamp || 'NOT TRUE', land: clamp((t - tFalse) / 0.5) });
    // the later model's verdict
    const lk = K.popIn(t, tLater, 0.45);
    if (lk > 0) {
      ctx.save(); ctx.translate(130, 800); ctx.scale(Math.min(1.02, lk), Math.min(1.02, lk));
      roundRect(ctx, 0, 0, 500, 220, 26); ctx.fillStyle = PAPER; ctx.fill();
      txt(P.laterBy || 'A LATER CHATGPT MODEL', 28, 40, 'ui', 24, '#4a557e', 'left', 470);
      lines('\u201c' + (P.later || 'materially misleading and potentially dangerous') + '\u201d', 28, 96, 'display', 34, INK, 450, 1.22);
      ctx.restore();
    }
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------------------------- settings
function dorm(ctx, H, K, t) {
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#1f2340', floorY: 900 });
  const { roundRect } = H;
  // high barred window with moonlight
  roundRect(ctx, 120, 440, 190, 130, 10); ctx.fillStyle = '#0f1430'; ctx.fill();
  K.glow(ctx, 215, 505, 120, '#9fb4ff', 0.25);
  ctx.fillStyle = '#3a4068'; for (let i = 0; i < 5; i++) ctx.fillRect(138 + i * 38, 440, 8, 130);
  ctx.fillRect(120, 436, 190, 10); ctx.fillRect(120, 566, 190, 10);
  // bunk beds (right, behind the panel)
  for (let b = 0; b < 2; b++) {
    const x = 590 + b * 200;
    ctx.fillStyle = '#2a3056';
    ctx.fillRect(x, 640, 12, 380); ctx.fillRect(x + 170, 640, 12, 380);
    for (const y of [760, 940]) { roundRect(ctx, x - 6, y, 194, 26, 8); ctx.fillStyle = '#343b66'; ctx.fill(); roundRect(ctx, x + 10, y - 22, 160, 24, 10); ctx.fillStyle = '#434a7a'; ctx.fill(); }
  }
}

function yard(ctx, H, K, t, top, o = {}) {
  const { roundRect, lerp } = H;
  K.world.city(ctx, { t, time: 'night', groundY: 1010 });
  // the high compound wall across the frame
  const g = ctx.createLinearGradient(0, top, 0, 1010); g.addColorStop(0, '#4a5078'); g.addColorStop(1, '#343a5e');
  ctx.fillStyle = g; ctx.fillRect(0, top, 1080, 1010 - top);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 9; i++) ctx.fillRect(i * 130 - 4, top, 6, 1010 - top);
  ctx.fillStyle = '#5a6190'; ctx.fillRect(0, top - 14, 1080, 18);
  // wire coils on top
  ctx.strokeStyle = '#8a91b8'; ctx.lineWidth = 3;
  for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.arc(i * 46 + 20, top - 30, 18, 0, Math.PI * 2); ctx.stroke(); }
  // floodlights
  for (const [lx, ph] of [[70, 0], [1010, 1.7]]) {
    ctx.fillStyle = '#2a2f4d'; ctx.fillRect(lx - 6, top - 200, 12, 200);
    roundRect(ctx, lx - 26, top - 222, 52, 28, 8); ctx.fillStyle = '#d9dcef'; ctx.fill();
    const a = Math.sin(t * 0.8 + ph) * 0.35;
    ctx.save(); ctx.globalAlpha = 0.10; ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.moveTo(lx, top - 208);
    ctx.lineTo(540 + Math.sin(a) * 500 - 120, 1010); ctx.lineTo(540 + Math.sin(a) * 500 + 120, 1010); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  if (o.arch) {
    const x = o.arch;
    ctx.fillStyle = '#151a33'; roundRect(ctx, x - 110, top + 60, 220, 1010 - top - 60, 100); ctx.fill();
    ctx.fillStyle = '#5a6190'; ctx.fillRect(x - 130, top + 40, 20, 1010 - top - 40); ctx.fillRect(x + 110, top + 40, 20, 1010 - top - 40);
  }
  if (o.gate) {
    const G = o.gate, x0 = G.x - G.w / 2;
    // opening (dark inside, lit once open)
    ctx.fillStyle = '#10142a'; ctx.fillRect(x0, G.top, G.w, 1010 - G.top);
    K.glow(ctx, G.x, 900, 200, '#fff6c8', 0.15 + 0.35 * G.open);
    if (G.inside) G.inside(ctx);
    // two barred leaves sliding apart
    for (const side of [-1, 1]) {
      const off = side * G.open * (G.w / 2 + 10);
      const lx = (side < 0 ? x0 : G.x) + off;
      ctx.save(); ctx.beginPath(); ctx.rect(side < 0 ? 0 : G.x, G.top - 20, side < 0 ? G.x : 1080 - G.x, 1040 - G.top); ctx.clip();
      ctx.fillStyle = '#8a91b8';
      for (let i = 0; i < 5; i++) ctx.fillRect(lx + 10 + i * 28, G.top, 9, 1010 - G.top);
      ctx.fillRect(lx, G.top, G.w / 2, 14); ctx.fillRect(lx, 820, G.w / 2, 12); ctx.fillRect(lx, 996, G.w / 2, 14);
      ctx.restore();
    }
    ctx.fillStyle = '#5a6190'; ctx.fillRect(x0 - 24, G.top - 30, 24, 1040 - G.top); ctx.fillRect(x0 + G.w, G.top - 30, 24, 1040 - G.top);
    void lerp;
  }
}

// ---------------------------------------------------------------------------------------------- props
function chatPanel(ctx, H, K, x, y, w, h, k, name, ACC, t, inner) {
  if (k <= 0) return;
  const { roundRect } = H;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(Math.min(1.02, k), Math.min(1.02, k)); ctx.translate(-(x + w / 2), -(y + h / 2));
  K.shadow(ctx, x + w / 2, y + h + 6, w * 0.9);
  roundRect(ctx, x, y, w, h, 30); ctx.fillStyle = '#0f1329'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2f3660'; ctx.stroke();
  roundRect(ctx, x, y, w, 72, 30); ctx.fillStyle = '#1b2142'; ctx.fill(); ctx.fillRect(x, y + 42, w, 30);
  ctx.beginPath(); ctx.arc(x + 40, y + 36, 14, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  const f = H.fitText(ctx, name, 'ui', 30, 20, w - 100); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x + 68, y + 37);
  ctx.save(); roundRect(ctx, x, y + 72, w, h - 72, 0); ctx.clip();
  inner({ x, y, w, h });
  ctx.restore();
  ctx.restore();
}

function bars(ctx, H, xr, y, w, n, ACC, k, side) {
  const { roundRect } = H;
  ctx.save(); ctx.translate(xr, y); ctx.scale(Math.min(1, k), Math.min(1, k));
  const bh = 36 + n * 30;
  roundRect(ctx, -w, 0, w, bh, 20); ctx.fillStyle = ACC; ctx.fill();
  ctx.fillStyle = 'rgba(20,24,41,0.45)';
  for (let i = 0; i < n + 1; i++) { roundRect(ctx, -w + 20, 16 + i * 28, (w - 40) * (i === n ? 0.6 : 1), 10, 5); ctx.fill(); }
  ctx.restore();
  void side;
}

function dots(ctx, H, x, y, t, col) {
  const { roundRect } = H;
  roundRect(ctx, x, y - 26, 110, 52, 24); ctx.fillStyle = col; ctx.fill();
  for (let d = 0; d < 3; d++) { ctx.beginPath(); ctx.arc(x + 30 + d * 25, y - 4 * Math.sin(t * 9 - d), 7, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill(); }
}

function saleTag(ctx, H, x, y, s, rot, price, RED, INK, PAPER, pk) {
  const { roundRect } = H;
  // string up out of frame
  ctx.save(); ctx.strokeStyle = '#c9cde3'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - 700); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(110, 40); ctx.lineTo(110, 170); ctx.lineTo(-110, 170); ctx.lineTo(-110, 40); ctx.closePath();
  ctx.fillStyle = PAPER; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 28, 9, 0, Math.PI * 2); ctx.fillStyle = '#3a4068'; ctx.fill();
  roundRect(ctx, -110, 52, 220, 48, 0); ctx.fillStyle = RED; ctx.fill();
  ctx.font = H.font('display', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('FOR SALE', 0, 78);
  if (price && pk > 0) {
    ctx.save(); ctx.translate(0, 136); ctx.scale(Math.min(1.08, pk), Math.min(1.08, pk));
    const f = H.fitText(ctx, price, 'display', 46, 24, 200); ctx.font = f.font; ctx.fillStyle = INK; ctx.fillText(f.text, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function envelope(ctx, H, x, y, s, rot, ACC) {
  const { roundRect } = H;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  roundRect(ctx, -60, -40, 120, 80, 10); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.strokeStyle = '#b8bfd8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-56, -34); ctx.lineTo(0, 6); ctx.lineTo(56, -34); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 8, 11, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  ctx.restore();
}

function rowIcon(ctx, H, K, x, y, icon, ACC, RED) {
  const { roundRect } = H;
  ctx.save(); ctx.translate(x, y);
  if (icon === 'lock') { K.drawLock(ctx, 0, 30, 0.45, { open: 0 }); }
  else if (icon === 'warn') { K.drawWarning(ctx, 0, 26, 0.42, {}); }
  else {
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-14, -16 + i * 16, 4, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill(); roundRect(ctx, -4, -19 + i * 16, 26, 6, 3); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  }
  ctx.restore();
  void RED;
}
