// Scene "kids-default-on" (full frame, one beat per mode). A regulator fines / settles with a company over an AI
// product that was switched on for kids by default; parents get an off switch. First used 2026-12-18 (a record
// kids'-privacy settlement over a chatbot turned on for under-13s).
// Fits: "<company> pays <record amount> over kids using <AI product>", default-on AI for minors, parental controls /
// off switches, record fines compared with earlier ones.
// Generic cartoon kid, parent, a tablet with the kit robot as the chatbot hologram, a generic government building
// (columns + balance emblem, agency name only as a TEXT pill), a giant cheque, a balance scale of coin sacks, a
// parent-controls card with toggles, a courtroom caveat. Companies / agencies / products appear only as text pills:
// no logos, no real people. Defaults are neutral placeholders: pass the story's names, amounts and dates.
// Cue params are narration words ("word#n" = (n+1)th time spoken) or scene seconds; without them, fractions of D.
// modes (params.mode):
//  hook    cold open: dusk street, agency building (`agency`, "Regulator") right, kid on the kerb with a glowing tablet
//          + bot hologram left; a giant cheque (`from` "Company", `amount` "$1,000,000", `memo` "Kids & AI") is up at
//          frame 0, a check `stamp` ("RECORD") lands ~0.8 s (stampCue).
//  story   night living room: kid on the sofa with a tablet; `date` pill ("Last year", dateCue); the bot rises from
//          the tablet with a `bot` pill ("AI chatbot", botCue); `age` tag on the kid ("Kid: under 13", ageCue);
//          `allege` header ("THE REGULATOR ALLEGES", allegeCue); a wall switch `switchLabel` ("AI switch") flips ON
//          by itself + `deflt` pill ("ON by default", switchCue); a parent `slip` ("PARENT OK?") stays unsigned and a
//          `noConsent` cross stamp ("NO CONSENT") lands (consentCue).
//  check   dusk street: company tower (`company`, default = `from`) and agency building (`agency`); an agreement page
//          flies across + `agreed` pill (settleCue); the cheque rises (priceCue) and the amount counts up from 0 to
//          `count` (number, default 1,000,000; moneyCue); `record` ribbon ("Biggest penalty of its kind") with a
//          `recordTag` chip ("PER THE REGULATOR", recordCue); `law` pill ("Kids' privacy law", lawCue; "" = none).
//  scale   courtroom: balance scale; `left` sacks [{label, value, v, cue}] (<=2, "Earlier case A/B") drop into the
//          left pan; the big `right` {label, value, v, cue} ("This case") drops into the right pan and it tips by the
//          `v` weights; `combined` pill ("More than both combined", combinedCue).
//  switch  living room: parent + kid on the sofa; a parent-controls card (`panel` "Parent controls") with row `rowA`
//          ("Safe search mode", flips on aCue; `chips` ["AI answers", "AI chat"] cross out on noCue / no2Cue) and
//          row `rowB` ("AI chatbot", sub `rowBSub` "for your kid"; appears on bCue, toggle flips OFF on offCue and the
//          hologram powers down); `who` pill ("Parents + schools", whoCue).
//  caveat  courtroom: `banner1` / `banner2` ("The regulator's allegations" / "not a court ruling", allegeCue); a
//          judge's bench + gavel, a `doc` page ("PROPOSED ORDER") with an empty signature line + hourglass `pending`
//          pill ("Needs a judge", judgeCue); a verbatim `quote` card with `by` (quoteCue). The quote card is drawn
//          only when `quote` is given (quotes must be real and attributed).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  const rr = (x, y, w, h, r, c) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  const txt = (s, x, y, kind, size, col, align = 'center', maxW = 0) => {
    ctx.save();
    if (maxW) { const f = H.fitText(ctx, String(s), kind, size, Math.max(18, size * 0.6), maxW); ctx.font = f.font; s = f.text; }
    else ctx.font = H.font(kind, size);
    ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(String(s), x, y); ctx.restore();
  };
  const pill = (x, y, k, text, o = {}) => {
    if (k <= 0) return;
    const size = o.size || 28;
    ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
    const cx = clamp(x, 130 + w / 2, 845 - w / 2);
    K.drawLabel(ctx, cx, y, Math.min(1.05, k), { text, size, accent: !!o.accent, dot: !!o.dot });
  };

  ctx.save();
  if (mode === 'hook') hook();
  else if (mode === 'story') story();
  else if (mode === 'check') check();
  else if (mode === 'scale') scale();
  else if (mode === 'switch') switchMode();
  else caveat();
  ctx.restore();

  // ------------------------------------------------------------------ shared pieces
  function kid(x, feet, o = {}) {
    K.drawPerson(ctx, x, feet, o.s || 1.0, { t, pose: o.pose || 'phone', seat: o.seat, mood: o.mood || 'happy',
      skin: 1, hair: 2, shirt: '#f0a64a', hairStyle: 'curly', seed: 41, look: o.look == null ? 0.5 : o.look, flip: o.flip });
  }
  function parent(x, feet, o = {}) {
    K.drawPerson(ctx, x, feet, o.s || 1.5, { t, pose: o.pose || 'sit-phone', seat: o.seat, mood: o.mood || 'neutral',
      skin: 3, hair: 4, shirt: '#4a7bd0', hairStyle: 'bun', seed: 12, look: o.look == null ? 0.4 : o.look, typing: o.typing || 0 });
  }
  // glowing tablet; anchor = bottom centre
  function tablet(x, y, s, on) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    rr(-70, -100, 140, 100, 14, '#1d2238');
    rr(-62, -92, 124, 84, 8, on > 0 ? H.mixHex('#20263f', ACC, 0.35 * on) : '#20263f');
    if (on > 0) { ctx.globalAlpha = on; for (let i = 0; i < 3; i++) rr(-48, -80 + i * 22, i === 1 ? 60 : 90, 12, 6, rgba('#ffffff', 0.65)); }
    ctx.restore();
  }
  // the chatbot hologram: the kit robot small, in a cone of light; k = 0..1 (rise / power)
  function holo(x, y, k, s = 0.55) {
    if (k <= 0) return;
    ctx.save();
    ctx.globalAlpha = clamp(k);
    const g = ctx.createLinearGradient(0, y, 0, y - 170 * s * 1.9);
    g.addColorStop(0, rgba(ACC, 0.35 * k)); g.addColorStop(1, rgba(ACC, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 40, y); ctx.lineTo(x + 40, y); ctx.lineTo(x + 95, y - 170 * s * 1.9); ctx.lineTo(x - 95, y - 170 * s * 1.9); ctx.closePath(); ctx.fill();
    K.drawRobot(ctx, x, y - 14 - 30 * (1 - k) + K.bob(t, 4, 1.6, 0), s, { t, state: 'happy', talk: 0.5 + 0.5 * Math.sin(t * 9), seed: 21 });
    ctx.restore();
  }
  // generic government building (columns, pediment, balance emblem); anchor = bottom centre, ~380x450 at s 1
  function govBuilding(x, gy, s) {
    ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 380);
    rr(-190, -30, 380, 30, 4, '#b9b4c8'); rr(-170, -56, 340, 28, 4, '#cdc8da');
    rr(-160, -330, 320, 278, 4, '#8a86a3');
    for (const cx of [-120, -40, 40, 120]) { rr(cx - 18, -320, 36, 266, 6, '#e6e1ef'); ctx.fillStyle = '#c9c4d6'; ctx.fillRect(cx + 4, -318, 14, 262); }
    rr(-30, -150, 60, 96, 6, '#2a2f45');
    rr(-180, -352, 360, 26, 4, '#d8d3e4');
    ctx.beginPath(); ctx.moveTo(-190, -352); ctx.lineTo(0, -450); ctx.lineTo(190, -352); ctx.closePath(); ctx.fillStyle = '#e6e1ef'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-150, -362); ctx.lineTo(0, -436); ctx.lineTo(150, -362); ctx.closePath(); ctx.fillStyle = '#cdc8da'; ctx.fill();
    ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -372); ctx.moveTo(-34, -408); ctx.lineTo(34, -408); ctx.moveTo(-14, -372); ctx.lineTo(14, -372); ctx.stroke();
    for (const dx of [-34, 34]) { ctx.beginPath(); ctx.arc(dx, -392, 10, 0, Math.PI); ctx.stroke(); }
    ctx.restore();
  }
  // giant cheque centred at (x, y); amount text given; k = pop scale
  function cheque(x, y, k, o = {}) {
    if (k <= 0) return;
    const W = 700, Hh = 300;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || -0.03); ctx.scale(Math.min(1.04, k), Math.min(1.04, k));
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
    rr(-W / 2, -Hh / 2, W, Hh, 22, '#eef3e6'); ctx.restore();
    rr(-W / 2, -Hh / 2, W, 54, 22, '#cfe0b8'); ctx.fillStyle = '#cfe0b8'; ctx.fillRect(-W / 2, -Hh / 2 + 30, W, 24);
    txt('FROM:', -W / 2 + 30, -Hh / 2 + 28, 'ui', 22, '#4b5a3a', 'left');
    txt(o.from || 'Company', -W / 2 + 112, -Hh / 2 + 28, 'bold', 28, '#1f2a14', 'left', 280);
    txt('No. 001', W / 2 - 30, -Hh / 2 + 28, 'ui', 22, '#4b5a3a', 'right');
    // amount box
    rr(-W / 2 + 30, -50, W - 60, 110, 16, '#ffffff');
    ctx.lineWidth = 3; ctx.strokeStyle = '#9fb58a'; roundRect(ctx, -W / 2 + 30, -50, W - 60, 110, 16); ctx.stroke();
    txt(o.amount || '$1,000,000', 0, 6, 'display', 72, '#18301a', 'center', W - 100);
    // memo + signature line
    txt('MEMO:', -W / 2 + 30, 104, 'ui', 22, '#4b5a3a', 'left');
    txt(o.memo || 'Settlement', -W / 2 + 112, 104, 'bold', 26, '#1f2a14', 'left', 300);
    ctx.strokeStyle = '#6f7f5e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W / 2 - 230, 118); ctx.lineTo(W / 2 - 30, 118); ctx.stroke();
    ctx.restore();
  }
  function sack(x, y, s, label, value, hot) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.ellipse(0, -46, 56, 50, 0, 0, TAU); ctx.fillStyle = hot ? '#c99a55' : '#a8875a'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-20, -92); ctx.lineTo(20, -92); ctx.lineTo(30, -114); ctx.lineTo(-30, -114); ctx.closePath(); ctx.fill();
    rr(-24, -100, 48, 10, 4, '#6e5130');
    ctx.restore();
    // value written on the sack at screen scale (stays legible)
    txt(value, x, y - 46 * s, 'display', Math.max(26, 30 * Math.min(1.4, s)), hot ? K.ACCENT.deep : '#1b1408', 'center', 100 * s);
    void label;
  }
  function toggle(x, y, on, k = 1) {
    const w = 104, h = 56;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    rr(-w / 2, -h / 2, w, h, h / 2, on > 0.5 ? ACC : '#4a5072');
    const kx = lerp(-w / 2 + h / 2, w / 2 - h / 2, clamp(on));
    ctx.beginPath(); ctx.arc(kx, 0, h / 2 - 6, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill();
    txt(on > 0.5 ? 'ON' : 'OFF', on > 0.5 ? -18 : 18, 1, 'ui', 18, on > 0.5 ? K.ACCENT.deep : '#d9dcf0');
    ctx.restore();
  }
  function hourglass(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 1.5) * 0.08);
    rr(-26, -40, 52, 8, 4, '#d8b46a'); rr(-26, 32, 52, 8, 4, '#d8b46a');
    ctx.beginPath(); ctx.moveTo(-20, -32); ctx.lineTo(20, -32); ctx.lineTo(3, 0); ctx.lineTo(20, 32); ctx.lineTo(-20, 32); ctx.lineTo(-3, 0); ctx.closePath();
    ctx.fillStyle = 'rgba(220,235,255,0.35)'; ctx.fill();
    const f = (t * 0.25) % 1;
    ctx.beginPath(); ctx.moveTo(-14 * (1 - f), -26 + 26 * f); ctx.lineTo(14 * (1 - f), -26 + 26 * f); ctx.lineTo(0, -2); ctx.closePath(); ctx.fillStyle = ACC; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-16 * f, 30); ctx.lineTo(16 * f, 30); ctx.lineTo(0, 30 - 22 * f); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // ------------------------------------------------------------------ hook (cold open)
  function hook() {
    K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 487, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
    const city = K.world.city(ctx, { t, time: 'dusk' });
    const gy = city.groundY;
    govBuilding(700, gy + 10, 0.95);
    pill(700, gy - 70, K.popIn(t, 0.0, 0.3), P.agency || 'Regulator', { size: 28, dot: true });
    // kid on the kerb with the tablet + bot hologram
    kid(210, gy + 40, { s: 1.05, pose: 'stand', look: 0.6 });
    const tOn = 0.2;
    tablet(272, gy - 95, 0.75, smooth((t - tOn) / 0.3));
    holo(272, gy - 175, smooth((t - tOn - 0.1) / 0.5), 0.42);
    // cheque already up at frame 0, slight float; stamp slams ~0.8 s
    const tS = at(P.stampCue, 0.85) - 0.1;
    if (t > tS + 0.45) K.cameraShake(ctx, t, tS + 0.45, 0.25, 6);
    cheque(487, 630 + K.bob(t, 4, 1.1, 0), 1, { from: P.from || 'Company', amount: P.amount || '$1,000,000', memo: P.memo || 'Kids & AI' });
    K.drawStamp(ctx, 735, 835, 0.7, { kind: 'check', text: P.stamp || 'RECORD', land: (t - tS) / 0.5 });
  }

  // ------------------------------------------------------------------ story
  function story() {
    const tDate = at(P.dateCue, D * 0.12) - 0.2;
    const tBot = at(P.botCue, D * 0.35) - 0.3;
    const tAge = at(P.ageCue, D * 0.48) - 0.2;
    const tAll = at(P.allegeCue, D * 0.58) - 0.2;
    const tSw = at(P.switchCue, D * 0.7) - 0.1;
    const tCon = at(P.consentCue, D * 0.88) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tAll, zoom: 1.03, x: 470, y: 740 }, { t: D, zoom: 1.04, x: 500, y: 740 }]);
    const room = K.world.livingRoomNight(ctx, { t, lampOn: 0.6 });
    const feet = room.sofa.feetY;
    // wall switch (left of the window)
    const SX = 250, SY = 690;
    const swOn = smooth((t - tSw) / 0.25);
    rr(SX - 70, SY - 95, 140, 190, 18, '#e9e6f2'); rr(SX - 62, SY - 87, 124, 174, 14, '#d6d2e4');
    rr(SX - 28, SY - 60, 56, 120, 12, '#2a2f45');
    ctx.save(); ctx.translate(SX, SY); const knobY = lerp(28, -28, swOn);
    rr(-22, knobY - 22, 44, 44, 10, swOn > 0.5 ? ACC : '#9aa0bf'); ctx.restore();
    if (swOn > 0.5) K.glow(ctx, SX, SY, 120, ACC, 0.25 + 0.1 * Math.sin(t * 6));
    pill(SX, SY - 104, K.popIn(t, 0.2, 0.4), P.switchLabel || 'AI switch', { size: 24, dot: true });
    if (t > tSw) pill(SX, SY + 152, K.popIn(t, tSw + 0.15, 0.4), P.deflt || 'ON by default', { size: 26, accent: true });
    // kid on the sofa with the tablet
    kid(520, feet, { s: 1.4, pose: 'sit', seat: false, look: 0.2, mood: t > tBot ? 'happy' : 'neutral' });
    const tabOn = smooth((t - 0.3) / 0.4);
    tablet(560, feet - 150, 0.9, tabOn);
    holo(560, feet - 240, smooth((t - tBot) / 0.6), 0.5);
    if (t > tBot) pill(730, 640, K.popIn(t, tBot + 0.3, 0.4), P.bot || 'AI chatbot', { size: 26, dot: true });
    if (t > tAge) pill(720, 740, K.popIn(t, tAge, 0.4), P.age || 'Kid: under 13', { size: 26, accent: true });
    // permission slip on the side table: never signed
    const slipK = K.popIn(t, tCon - 0.6, 0.5);
    if (slipK > 0) {
      ctx.save(); ctx.translate(790, 960); ctx.rotate(0.05); ctx.scale(Math.min(1.04, slipK), Math.min(1.04, slipK));
      rr(-90, -150, 180, 150, 10, '#f4f1e8');
      txt(P.slip || 'PARENT OK?', 0, -124, 'bold', 22, '#2a2f45', 'center', 160);
      ctx.fillStyle = '#c3bfb2'; for (let i = 0; i < 3; i++) ctx.fillRect(-70, -96 + i * 18, i === 2 ? 90 : 140, 6);
      ctx.setLineDash([8, 7]); ctx.strokeStyle = '#7a7668'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-70, -26); ctx.lineTo(70, -26); ctx.stroke(); ctx.setLineDash([]);
      txt('signature', -70, -12, 'body', 16, '#7a7668', 'left');
      ctx.restore();
    }
    K.drawStamp(ctx, 805, 995, 0.5, { kind: 'cross', text: P.noConsent || 'NO CONSENT', land: (t - tCon) / 0.5 });
    // header pills
    if (t < tAll) pill(487, 560, K.popIn(t, tDate, 0.4), P.date || 'Last year', { size: 30, accent: true });
    else pill(487, 560, K.popIn(t, tAll, 0.4), P.allege || 'THE REGULATOR ALLEGES', { size: 30 });
  }

  // ------------------------------------------------------------------ check
  function check() {
    const tSet = at(P.settleCue, D * 0.12) - 0.2;
    const tPr = at(P.priceCue, D * 0.25) - 0.3;
    const tM = at(P.moneyCue, D * 0.33) - 0.4;
    const tRec = at(P.recordCue, D * 0.6) - 0.2;
    const tLaw = at(P.lawCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: tPr, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 700 }]);
    const city = K.world.city(ctx, { t, time: 'dusk' });
    const gy = city.groundY;
    K.drawBuilding(ctx, 220, gy + 10, 0.85, { t, color: '#4f5f9e', floors: 9, lit: 0.6 });
    govBuilding(740, gy + 10, 0.85);
    pill(220, gy - 470, K.popIn(t, 0.1, 0.4), P.company || P.from || 'Company', { size: 28, dot: true });
    pill(740, gy - 400, K.popIn(t, 0.25, 0.4), P.agency || 'Regulator', { size: 28, dot: true });
    // agreement page flies tower -> agency
    const fly = clamp((t - tSet) / 0.9);
    if (fly > 0 && fly < 1) {
      const x = lerp(260, 700, smooth(fly)), y = gy - 300 - Math.sin(fly * Math.PI) * 220;
      ctx.save(); ctx.translate(x, y); ctx.rotate(fly * 6);
      rr(-34, -44, 68, 88, 6, '#f4f1e8'); ctx.fillStyle = '#b9b4a6'; for (let i = 0; i < 4; i++) ctx.fillRect(-24, -30 + i * 14, 48, 5);
      ctx.restore();
    }
    if (fly >= 1) pill(740, gy - 340, K.popIn(t, tSet + 0.9, 0.4), P.agreed || 'Agreed to settle', { size: 24, accent: true });
    // cheque rises from below and the amount counts up
    const ck = smooth((t - tPr) / 0.6);
    if (ck > 0) {
      const n = Math.round((+P.count || 1e6) * Math.pow(smooth(clamp((t - tM) / 1.1)), 1.5));
      const amt = '$' + n.toLocaleString('en-US');
      cheque(487, lerp(1250, 650, ck) + (ck >= 1 ? K.bob(t, 3, 1.2, 0) : 0), 1, { from: P.from || 'Company', amount: amt, memo: P.memo || 'Kids & AI', rot: -0.02 });
    }
    // record ribbon
    const rk = K.popIn(t, tRec, 0.45);
    if (rk > 0) {
      ctx.save(); ctx.translate(487, 860); ctx.scale(Math.min(1.05, rk), Math.min(1.05, rk));
      const W = 700, Hh = 84;
      rr(-W / 2, -Hh / 2, W, Hh, 42, ACC);
      txt(P.record || 'Biggest penalty of its kind', 0, 2, 'bold', 32, K.ACCENT.deep, 'center', W - 60);
      const tag = String(P.recordTag == null ? 'PER THE REGULATOR' : P.recordTag);
      if (tag) {
        ctx.save(); ctx.font = H.font('ui', 20); const tw = Math.min(W - 60, ctx.measureText(tag).width + 40); ctx.restore();
        rr(-W / 2 + 20, -Hh / 2 - 30, tw, 38, 19, K.ACCENT.deep);
        txt(tag, -W / 2 + 20 + tw / 2, -Hh / 2 - 11, 'ui', 20, ACC, 'center', tw - 24);
      }
      ctx.restore();
    }
    const law = P.law == null ? "Kids' privacy law" : P.law;
    if (t > tLaw && law) pill(487, 985, K.popIn(t, tLaw, 0.4), law, { size: 26 });
  }

  // ------------------------------------------------------------------ scale
  function scale() {
    const left = (P.left || [{ label: 'Earlier case A', value: '$400K', v: 400 }, { label: 'Earlier case B', value: '$170K', v: 170 }]).slice(0, 2);
    const right = P.right || { label: 'This case', value: '$1M', v: 1000 };
    const tL = left.map((s, i) => at(s.cue, D * (0.1 + 0.3 * i)) - 0.2);
    const tR = at(right.cue, D * 0.78) - 0.5;
    const tC = at(P.combinedCue, D * 0.92) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
    K.world.courtroom(ctx, { t });
    ctx.fillStyle = 'rgba(6,7,16,0.25)'; ctx.fillRect(-100, -100, 1300, 2200);
    const land = (t0) => smooth((t - t0 - 0.35) / 0.15);
    const total = left.reduce((a, s) => a + (s.v || 0), 0) + (right.v || 0);
    let wl = 0; left.forEach((s, i) => { wl += (s.v || 0) * land(tL[i]); });
    const wr = (right.v || 0) * land(tR);
    const target = (wr - wl) / Math.max(1, total) * 0.55;
    const wob = Math.sin((t - tR - 0.5) * 7) * Math.exp(-Math.max(0, t - tR - 0.5) * 2.5) * 0.05 * (t > tR + 0.5 ? 1 : 0);
    const tilt = target + wob;                              // + = right side goes down
    const PX = 487, PY = 650, ARM = 235;
    K.shadow(ctx, PX, 1010, 240);
    rr(PX - 80, 980, 160, 30, 10, '#c9a25a');
    rr(PX - 12, PY, 24, 335, 8, '#d8b46a');
    ctx.beginPath(); ctx.arc(PX, PY, 22, 0, TAU); ctx.fillStyle = ACC; ctx.fill();
    const ends = [-1, 1].map((sd) => [PX + sd * ARM * Math.cos(tilt), PY + sd * ARM * Math.sin(tilt)]);
    ctx.strokeStyle = '#e2bd6e'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ends[0][0], ends[0][1]); ctx.lineTo(ends[1][0], ends[1][1]); ctx.stroke();
    ends.forEach(([ex, ey], j) => {
      const panY = ey + 160;
      ctx.strokeStyle = '#c9a25a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 95, panY); ctx.moveTo(ex, ey); ctx.lineTo(ex + 95, panY); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(ex, panY, 118, 24, 0, 0, Math.PI); ctx.fillStyle = '#d8b46a'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(ex, panY, 118, 13, 0, 0, TAU); ctx.fillStyle = '#e8c87e'; ctx.fill();
      if (j === 0) {
        left.forEach((s, i) => {
          if (t < tL[i]) return;
          const u = clamp((t - tL[i]) / 0.5), fall = (1 - u * u) * -560;
          const sc = 0.55 + 0.7 * Math.sqrt((s.v || 100) / 1000);
          sack(ex - 48 + i * 100, panY - 6 + fall, sc, s.label, s.value, false);
        });
      } else if (t > tR) {
        const u = clamp((t - tR) / 0.5), fall = (1 - u * u) * -640;
        sack(ex, panY - 6 + fall, 1.45, right.label, right.value, true);
      }
    });
    // labels for each sack (top), pop on their cues
    left.forEach((s, i) => { if (t > tL[i]) pill(255, 545 + i * 60, K.popIn(t, tL[i] + 0.1, 0.4), s.label, { size: 24, dot: true }); });
    if (t > tR) pill(725, 545, K.popIn(t, tR + 0.3, 0.4), right.label, { size: 24, accent: true });
    if (t > tC) pill(487, 1000, K.popIn(t, tC, 0.45), P.combined || 'More than both combined', { size: 28, accent: true });
  }

  // ------------------------------------------------------------------ switch
  function switchMode() {
    const tWho = at(P.whoCue, D * 0.14) - 0.2;
    const tA = at(P.aCue, D * 0.25) - 0.1;
    const tNo = at(P.noCue, D * 0.45) - 0.1;
    const tNo2 = at(P.no2Cue, D * 0.6) - 0.1;
    const tB = at(P.bCue, D * 0.75) - 0.3;
    const tOff = at(P.offCue, D * 0.88) - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.03, x: 487, y: 720 }]);
    const room = K.world.livingRoomNight(ctx, { t, lampOn: 0.8 });
    const feet = room.sofa.feetY;
    parent(330, feet, { s: 1.45, pose: 'sit-phone', seat: false, typing: t > tA - 0.6 && t < tOff + 0.3 ? 1 : 0, mood: t > tOff + 0.2 ? 'happy' : 'neutral' });
    kid(640, feet, { s: 1.25, pose: 'sit', seat: false, look: -0.3, mood: 'neutral' });
    const offK = smooth((t - tOff) / 0.35);
    tablet(670, feet - 130, 0.8, 1);
    holo(670, feet - 210, 1 - offK, 0.3);
    if (offK > 0.5) { ctx.save(); ctx.globalAlpha = Math.min(1, (offK - 0.5) * 2) * (0.6 + 0.4 * Math.sin(t * 3)); K.glow(ctx, 670, feet - 240, 40, '#9aa0bf', 0.4); ctx.restore(); }
    // parent-controls card
    const ck = K.popIn(t, 0.1, 0.5);
    if (ck > 0) {
      ctx.save(); ctx.translate(487, 618); ctx.scale(Math.min(1.03, ck), Math.min(1.03, ck));
      const W = 690, Hh = 280;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; rr(-W / 2, -Hh / 2, W, Hh, 30, 'rgba(14,17,36,0.96)'); ctx.restore();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.7); roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 30); ctx.stroke();
      txt(P.panel || 'Parent controls', -W / 2 + 32, -Hh / 2 + 34, 'ui', 26, '#ffffff', 'left', W - 64);
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-W / 2 + 24, -Hh / 2 + 62, W - 48, 2);
      // row A: search web mode
      const aOn = smooth((t - tA) / 0.25);
      txt(P.rowA || 'Safe search mode', -W / 2 + 32, -50, 'bold', 32, '#ffffff', 'left', 430);
      // AI chips that get crossed out
      const chips = (P.chips || ['AI answers', 'AI chat']).slice(0, 2);
      let chipX = -W / 2 + 32;
      chips.forEach((c, i) => {
        const cx = chipX, cy = -2;
        ctx.save(); ctx.font = K.font.ui(22); const cw = Math.min(170, ctx.measureText(c).width + 30); ctx.restore();
        chipX += cw + 70;
        rr(cx, cy - 20, cw, 40, 20, 'rgba(255,255,255,0.1)');
        txt(c, cx + cw / 2, cy, 'ui', 22, '#cfd3ea', 'center', cw - 16);
        const xk = smooth((t - (i === 0 ? tNo : tNo2)) / 0.3);
        if (xk > 0) { ctx.strokeStyle = '#ff5d6c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx + 6, cy); ctx.lineTo(cx + 6 + (cw - 12) * xk, cy); ctx.stroke();
          if (xk >= 1) txt('NO', cx + cw + 26, cy, 'display', 24, '#ff5d6c'); }
      });
      toggle(W / 2 - 90, -30, aOn, 0.9);
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-W / 2 + 24, 38, W - 48, 2);
      // row B: the AI product on/off for the kid
      const bK = K.popIn(t, tB, 0.4);
      ctx.globalAlpha = clamp(bK);
      const rowB = String(P.rowB || 'AI chatbot');
      ctx.save(); ctx.font = H.font('bold', 32); const rbW = Math.min(300, ctx.measureText(rowB).width); ctx.restore();
      txt(rowB, -W / 2 + 32, 88, 'bold', 32, '#ffffff', 'left', 300);
      txt(P.rowBSub == null ? 'for your kid' : P.rowBSub, -W / 2 + 32 + rbW + 18, 90, 'ui', 22, '#9aa0bf', 'left', Math.max(60, 400 - rbW));
      toggle(W / 2 - 90, 88, 1 - offK, 0.9);
      ctx.restore();
    }
    if (t > tWho) pill(487, 1010, K.popIn(t, tWho, 0.4), P.who || 'Parents + schools', { size: 28, accent: true });
  }

  // ------------------------------------------------------------------ caveat
  function caveat() {
    const tAll = at(P.allegeCue, D * 0.12) - 0.3;
    const tJ = at(P.judgeCue, D * 0.4) - 0.3;
    const tQ = at(P.quoteCue, D * 0.68) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    K.world.courtroom(ctx, { t });
    // the proposed order stands on an easel in front of the bench: empty signature line, an hourglass, gavel still up
    K.drawGavel(ctx, 790, 618, 0.55, { hit: 0 });
    const dk = K.popIn(t, tJ, 0.45);
    if (dk > 0) {
      ctx.save(); ctx.translate(330, 810); ctx.rotate(-0.03); ctx.scale(Math.min(1.04, dk), Math.min(1.04, dk));
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 20; rr(-130, -190, 260, 190, 10, '#f4f1e8'); ctx.restore();
      txt(P.doc || 'PROPOSED ORDER', 0, -162, 'bold', 26, '#2a2f45', 'center', 230);
      ctx.fillStyle = '#c3bfb2'; for (let i = 0; i < 4; i++) ctx.fillRect(-105, -130 + i * 20, i === 3 ? 120 : 210, 7);
      ctx.setLineDash([9, 8]); ctx.strokeStyle = '#7a7668'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-105, -34); ctx.lineTo(105, -34); ctx.stroke(); ctx.setLineDash([]);
      txt('judge signs here', -105, -16, 'body', 18, '#7a7668', 'left');
      ctx.restore();
      hourglass(560, 740, 1.1);
      pill(725, 760, K.popIn(t, tJ + 0.3, 0.4), P.pending || 'Needs a judge', { size: 28, accent: true });
    }
    // banner
    const bk = K.popIn(t, tAll, 0.45);
    if (bk > 0) {
      ctx.save(); ctx.translate(487, 565); ctx.scale(Math.min(1.04, bk), Math.min(1.04, bk));
      const W = 720, Hh = 96;
      rr(-W / 2, -Hh / 2, W, Hh, 24, 'rgba(8,10,24,0.94)');
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.8); roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.stroke();
      txt(P.banner1 || "The regulator's allegations", 0, -14, 'bold', 32, '#ffffff', 'center', W - 40);
      txt(P.banner2 || 'not a court ruling', 0, 26, 'ui', 26, ACC, 'center', W - 40);
      ctx.restore();
    }
    // quote card
    const qk = P.quote ? K.popIn(t, tQ, 0.45) : 0;
    if (qk > 0) {
      const q = String(P.quote);
      ctx.save(); ctx.translate(487, 925); ctx.scale(Math.min(1.04, qk), Math.min(1.04, qk));
      const W = 740, Hh = 190;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 24; rr(-W / 2, -Hh / 2, W, Hh, 26, 'rgba(244,241,232,0.98)'); ctx.restore();
      txt('\u201C', -W / 2 + 40, -Hh / 2 + 44, 'display', 70, ACC === '#c4ff3a' ? '#6c8f12' : '#8a6a10', 'center');
      const shown = q.slice(0, Math.floor(clamp((t - tQ - 0.2) * 32, 0, q.length)));
      const lines = H.wrap(ctx, shown || ' ', 'bold', 34, W - 130);
      ctx.font = H.font('bold', 34); ctx.fillStyle = '#1d2035'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, -W / 2 + 80, -36 + i * 44));
      txt(P.by || '— Company statement', W / 2 - 34, Hh / 2 - 30, 'ui', 22, '#5b5f78', 'right');
      ctx.restore();
    }
  }
}
