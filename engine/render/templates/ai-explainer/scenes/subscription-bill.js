// Scene "subscription-bill" (full frame, one module, several modes). "A gadget / AI companion goes from a one-time buy
// to a big monthly bill": an AI pendant worn on a cord around a generic cartoon person's neck (a white disc with a
// glowing accent light; no logos, no real product art) prints a long monthly bill; then the new plan, a calendar of
// charges, then-vs-now pricing, the company's cost claim and the caveat. Founders/companies are text only, never drawn.
// First used 2026-12-23 ("friend-999", as friend-pendant). Fits: AI wearables / companion apps changing price,
// subscriptions, "free tier ends", "costs per user", "few people actually use it".
// modes (params.mode):
//   hook    cold open: the pendant is already printing a long bill (`product`, `billTitle`, `lines` [3]) at frame 0;
//           the `total` / `per` box slams in by ~0.7 s, the wearer recoils (shocked), a `pill` pops ~1.2 s.
//   agent   living room at night: wearer on the sofa; `product` + `worn` pills (wearCue); a post card `post` /
//           `postSub` with an `initial` avatar (postCue); `friend` + `agent` pill (agentCue); a browser window (`shop`)
//           with product tiles, the pendant's signal reaches it (browseCue), a cursor taps `buy` -> `bought` and a
//           parcel drops by the sofa (buyCue).
//   bill    wall calendar `calendar`: 12 month tiles get `price` stamped one by one (payCue), a `year` total pill
//           (yearCue), then a gift box with a new pendant + `free` pill (freeCue).
//   before  `then` / `now` split: a pendant on a pedestal with a `oneTime` price tag + `oneLabel` (oneCue) and a
//           `memPrice` / `memLabel` / `memSub` plan tag (memCue); a laptop `chat` whose `msgs` `msgLabel` counter ticks
//           to 0 (chatCue, msgCue, afterCue), then a padlock + `monthly` price tag (priceCue).
//   why     server hall: the wearer's pendant beams to racks, a `costHead` meter counts `costLo` then `costLo`-`costHi`
//           (dollars) `per` + a `says` attribution pill (costCue, topCue); then a 10x10 people grid `users` /
//           `usersSays` (usersCue) where the `lit` figures light up (fewCue) + `few` pill.
//   caveat  four `monthWord` pages: 3 `freeStamp` stamps (freeCue), page 4 "?" (afterCue); `owners` pill, three owners
//           get "?" bubbles (unclearCue); an attribution card `himHead` / `himSub` (himCue).
// Defaults are generic placeholders ("PENDANT", "$99", "About $1,200 a year", "About 1,000 users", ...): pass the
// story's names and published figures exactly, and attribute claims ("he says", "the company says").
// Cue params are narration words ("word#n" = (n+1)th time spoken in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after each background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-23).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba, mixHex } = H;
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const pop = (d, dur = 0.4) => Math.min(1.04, K.popIn(t, d, dur));
  const ph = (a, b) => H.easeInOutCubic(clamp((t - a) / Math.max(1e-6, b - a)));
  const cue = (p, w, f) => at(p, D * f); // w: the first night's cue word (documentation only)
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom (called right after each background)
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const mode = P.mode || 'hook';
  const INK = '#141829', PAPER = '#f4f1e8', DANGER = '#ff6b5e', CARD = 'rgba(14,16,30,0.92)';

  // ------------------------------------------------------------------ helpers
  function text(str, x, y, kind, size, color, align = 'center', maxW) {
    ctx.font = H.font(kind, size); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
    if (maxW) ctx.fillText(String(str), x, y, maxW); else ctx.fillText(String(str), x, y);
  }
  function pill(x, y, str, k, o = {}) { if (k > 0.01) K.drawLabel(ctx, x, y, Math.min(1.04, k), { text: str, size: o.size || 28, accent: o.accent, dot: o.dot }); }
  function card(x, y, w, h, k, o = {}) {
    ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-(x + w / 2), -(y + h / 2));
    roundRect(ctx, x, y, w, h, o.r || 24); ctx.fillStyle = o.fill || CARD; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = o.stroke || 'rgba(255,255,255,0.16)'; ctx.stroke();
  }
  // the pendant: white disc, dark ring, glowing accent light. glowK 0..1
  function pendant(x, y, r, glowK = 0.6) {
    K.glow(ctx, x, y, r * 3.2, ACC, 0.18 + 0.4 * glowK);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#e9edf5'; ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.12, y + r * 0.12, r * 0.92, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, Math.PI * 2); ctx.fillStyle = '#20253f'; ctx.fill();
    const pulse = 0.75 + 0.25 * Math.sin(t * 3.2);
    ctx.beginPath(); ctx.arc(x, y, r * 0.34 * (0.9 + 0.1 * pulse), 0, Math.PI * 2); ctx.fillStyle = mixHex('#4a5a3a', ACC, 0.4 + 0.6 * glowK * pulse); ctx.fill();
    ctx.beginPath(); ctx.arc(x - r * 0.38, y - r * 0.42, r * 0.16, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
  }
  // a kit person wearing the pendant on a cord; returns the pendant centre
  function wearer(x, y, s, o = {}) {
    K.drawPerson(ctx, x, y, s, Object.assign({ t, skin: 2, hair: 1, shirt: 3, hairStyle: 'short', seed: 3 }, o));
    const sit = (o.pose || 'stand').startsWith('sit');
    const shY = (sit ? -78 : -104) - 64, fl = o.flip ? -1 : 1;
    const nx = x, ny = y + (shY - 6) * s, px = x + 2 * fl * s, py = y + (shY + 40) * s, r = (o.r || 15) * s;
    ctx.strokeStyle = '#d7dbe6'; ctx.lineWidth = Math.max(2, 2.2 * s);
    ctx.beginPath(); ctx.moveTo(nx - 11 * s, ny); ctx.quadraticCurveTo(nx - 10 * s, py - r * 0.6, px, py - r); ctx.moveTo(nx + 11 * s, ny); ctx.quadraticCurveTo(nx + 10 * s, py - r * 0.6, px, py - r); ctx.stroke();
    pendant(px, py, r, o.glow == null ? 0.6 : o.glow);
    return [px, py];
  }
  function dotted(x0, y0, x1, y1, bend, k, w = 5) {
    if (k <= 0) return;
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - bend;
    const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * k, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u; pts.push([a * x0 + b * mx + c * x1, a * y0 + b * my + c * y1]); }
    ctx.save(); ctx.setLineDash([12, 12]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = rgba(ACC, 0.9); ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore();
    const e = pts[pts.length - 1]; K.glow(ctx, e[0], e[1], 30, ACC, 0.5);
  }
  function parcel(x, y, w, h, col = '#c9925a') {
    K.shadow(ctx, x, y + 2, w * 1.1);
    roundRect(ctx, x - w / 2, y - h, w, h, 8); ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x - w / 2, y - h * 0.45, w, h * 0.45);
    ctx.fillStyle = '#e8d6b0'; ctx.fillRect(x - 7, y - h, 14, h);
  }
  function giftBox(x, y, w, h, open) {
    K.shadow(ctx, x, y + 2, w * 1.1);
    roundRect(ctx, x - w / 2, y - h, w, h, 10); ctx.fillStyle = '#7a5cff'; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(x - w / 2, y - h * 0.4, w, h * 0.4);
    ctx.fillStyle = ACC; ctx.fillRect(x - 10, y - h, 20, h);
    // lid lifts and tilts
    ctx.save(); ctx.translate(x + w / 2 + 6, y - h); ctx.rotate(0.45 * open); ctx.translate(-(w + 12), -20 * open);
    roundRect(ctx, 0, -26, w + 12, 30, 8); ctx.fillStyle = '#8f75ff'; ctx.fill(); ctx.fillStyle = ACC; ctx.fillRect((w + 12) / 2 - 10, -26, 20, 30);
    ctx.beginPath(); ctx.ellipse((w + 12) / 2 - 22, -36, 20, 12, -0.5, 0, Math.PI * 2); ctx.ellipse((w + 12) / 2 + 22, -36, 20, 12, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function priceTag(x, y, str, k, swing = 0) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(swing); ctx.scale(k, k);
    ctx.strokeStyle = '#c9cfdd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 0); ctx.stroke();
    ctx.font = H.font('display', 40); const w = Math.max(150, ctx.measureText(str).width + 60);
    ctx.beginPath(); ctx.moveTo(-w / 2 + 26, 0); ctx.lineTo(w / 2 - 26, 0); ctx.lineTo(w / 2, 26); ctx.lineTo(w / 2, 86); ctx.lineTo(-w / 2, 86); ctx.lineTo(-w / 2, 26); ctx.closePath();
    ctx.fillStyle = ACC; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 18, 7, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
    text(str, 0, 56, 'display', 40, INK);
    ctx.restore();
  }
  function bubble(x, y, str, k, size = 44) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, 30); ctx.lineTo(-4, 52); ctx.lineTo(10, 32); ctx.fill();
    text(str, 0, 2, 'display', size, INK);
    ctx.restore();
  }
  function heart(x, y, s, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#ff7aa8';
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-26, -8, -12, -28, 0, -14); ctx.bezierCurveTo(12, -28, 26, -8, 0, 10); ctx.fill(); ctx.restore();
  }

  // ================================================================== hook
  if (mode === 'hook') {
    K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: true, plant: false });
    fitT();
    const tTotal = 0.55, tShock = 0.75;
    K.cameraShake(ctx, t, tTotal, 0.35, 10);
    const [px, py] = wearer(300, 1032, 2.35, { pose: t < tShock ? 'stand' : 'shrug', mood: t < tShock ? 'neutral' : 'shocked', glow: 1, r: 16, look: 1 });
    // the bill streams out of the pendant to the receipt
    const RX = 520, RW = 360, RT = 440, full = 560;
    const len = full * clamp(0.55 + 0.45 * ph(0, 0.5));
    // paper strip from the pendant to the receipt top
    ctx.fillStyle = PAPER; ctx.beginPath(); ctx.moveTo(px + 6, py - 14); ctx.quadraticCurveTo(px + 140, py - 200, RX + 20, RT + 8); ctx.lineTo(RX + 20, RT + 46); ctx.quadraticCurveTo(px + 150, py - 150, px + 6, py + 14); ctx.closePath(); ctx.fill();
    pendant(px, py, 16 * 2.35, 1);
    // receipt (zig-zag bottom), printer slot on top
    const rh = len;
    ctx.save();
    ctx.translate(RX + RW / 2, RT); ctx.rotate(0.03 * Math.sin(t * 2)); ctx.translate(-(RX + RW / 2), -RT);
    K.shadow(ctx, RX + RW / 2, RT + rh + 30, RW * 0.8);
    ctx.beginPath(); ctx.moveTo(RX, RT); ctx.lineTo(RX + RW, RT); ctx.lineTo(RX + RW, RT + rh);
    for (let i = 0; i < 12; i++) ctx.lineTo(RX + RW - (i + 0.5) * RW / 12, RT + rh + (i % 2 ? 0 : 14)), ctx.lineTo(RX + RW - (i + 1) * RW / 12, RT + rh);
    ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill();
    roundRect(ctx, RX - 20, RT - 26, RW + 40, 40, 14); ctx.fillStyle = '#2c3256'; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(RX, RT + 14, RW, rh); ctx.clip();
    text(P.product || 'PENDANT', RX + RW / 2, RT + 58, 'display', 38, INK, 'center', RW - 40);
    text(P.billTitle || 'MONTHLY BILL', RX + RW / 2, RT + 98, 'ui', 26, '#6b7088');
    ctx.fillStyle = '#c9c4b5'; ctx.fillRect(RX + 30, RT + 124, RW - 60, 3);
    const lines = P.lines || ['AI friend', 'AI agent', 'Pendant plan'];
    lines.forEach((ln, i) => { text(ln, RX + 34, RT + 166 + i * 50, 'ui', 28, INK, 'left'); text('✓', RX + RW - 34, RT + 166 + i * 50, 'ui', 28, '#3a8f5a', 'right'); });
    ctx.fillStyle = '#c9c4b5'; ctx.fillRect(RX + 30, RT + 166 + lines.length * 50 - 18, RW - 60, 3);
    ctx.restore();
    ctx.restore();
    // the TOTAL slams in
    const k = pop(tTotal, 0.35);
    if (k > 0) {
      ctx.save(); ctx.translate(RX + RW / 2, RT + 440); ctx.rotate(-0.04); ctx.scale(k, k);
      K.glow(ctx, 0, 0, 260, ACC, 0.45);
      roundRect(ctx, -200, -72, 400, 144, 22); ctx.fillStyle = ACC; ctx.fill();
      text(P.total || '$99', 0, -12, 'display', 84, INK);
      text(P.per || 'A MONTH', 0, 46, 'display', 30, INK);
      ctx.restore();
    }
    // burst lines
    if (t > tTotal && t < tTotal + 0.6) {
      const u = (t - tTotal) / 0.6; ctx.strokeStyle = rgba(ACC, 1 - u); ctx.lineWidth = 6;
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r0 = 220 + 60 * u, r1 = 260 + 110 * u; ctx.beginPath(); ctx.moveTo(RX + RW / 2 + Math.cos(a) * r0, RT + 440 + Math.sin(a) * r0 * 0.6); ctx.lineTo(RX + RW / 2 + Math.cos(a) * r1, RT + 440 + Math.sin(a) * r1 * 0.6); ctx.stroke(); }
    }
    pill(300, 470, P.pill || 'AI wearable', pop(1.2), { dot: true });
    return;
  }

  // ================================================================== agent
  if (mode === 'agent') {
    const T = { wear: cue(P.wearCue, 'necklace', 0.18), post: cue(P.postCue, 'Tuesday', 0.28), agent: cue(P.agentCue, 'agent', 0.66), browse: cue(P.browseCue, 'browse', 0.79), buy: cue(P.buyCue, 'buy', 0.88) };
    const room = K.world.livingRoomNight(ctx, { t });
    fitT();
    const [px, py] = wearer(300, room.sofa.feetY, 1.9, { pose: t < T.browse ? 'sit' : 'sit-phone', seat: false, mood: 'happy', glow: 0.5 + 0.5 * pop(T.agent), r: 18, look: t > T.browse ? 1 : 0, talk: t < T.post ? info.env * 0.5 : 0 });
    // friend phase: hearts float up from the pendant
    if (t < T.agent + 0.6) for (let i = 0; i < 4; i++) { const u = ((t * 0.5 + i * 0.25) % 1); heart(px + 30 + 30 * Math.sin(i * 2 + t), py - 40 - u * 220, 1.1, (1 - u) * (1 - clamp((t - T.agent) / 0.6))); }
    // pills near the pendant
    const wk = pop(0.2), nk = pop(T.wear - 0.2);
    pill(300, 600, P.product || 'AI pendant', wk, { accent: true });
    pill(300, 668, P.worn || 'Worn like a necklace', nk);
    // founder's post card (top)
    const postK = pop(T.post - 0.15, 0.45), agentK = pop(T.agent - 0.1, 0.45);
    if (postK > 0.01 && agentK < 0.98) {
      ctx.save(); ctx.globalAlpha = 1 - clamp(agentK);
      card(130, 420, 720, 120, postK);
      ctx.beginPath(); ctx.arc(190, 480, 32, 0, Math.PI * 2); ctx.fillStyle = '#3b4270'; ctx.fill();
      text(P.initial || 'F', 190, 482, 'display', 34, ACC);
      text(P.post || "Founder's post", 245, 458, 'display', 34, '#ffffff', 'left', 560);
      text(P.postSub || 'Announcing a new plan', 245, 506, 'ui', 26, '#aab2d6', 'left', 580);
      ctx.restore();
    }
    if (agentK > 0.01) {
      ctx.save(); ctx.translate(487, 480); ctx.scale(agentK, agentK);
      roundRect(ctx, -330, -58, 660, 116, 58); ctx.fillStyle = CARD; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.9); ctx.stroke();
      text(P.friend || 'AI friend', -150, 2, 'display', 42, '#ffffff');
      text('+', 0, 0, 'display', 56, ACC);
      text(P.agent || 'AI agent', 150, 2, 'display', 42, ACC);
      ctx.restore();
    }
    // browser window (right)
    const bk = pop(T.browse - 0.25, 0.45);
    if (bk > 0.01) {
      dotted(px + 20, py - 10, 600, 760, 140, ph(T.browse - 0.25, T.browse + 0.4));
      ctx.save();
      const BX = 520, BY = 590, BW = 370, BH = 300;
      card(BX, BY, BW, BH, bk, { fill: '#eef1f8', r: 20, stroke: 'rgba(0,0,0,0.2)' });
      roundRect(ctx, BX, BY, BW, 46, 20); ctx.fillStyle = '#c9d0e3'; ctx.fill(); ctx.fillStyle = '#c9d0e3'; ctx.fillRect(BX, BY + 26, BW, 20);
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(BX + 26 + i * 24, BY + 23, 8, 0, Math.PI * 2); ctx.fillStyle = ['#ff6b5e', '#ffd166', '#3fbf7f'][i]; ctx.fill(); }
      roundRect(ctx, BX + 100, BY + 11, BW - 120, 26, 13); ctx.fillStyle = '#ffffff'; ctx.fill();
      text(P.shop || 'shop', BX + 116, BY + 25, 'ui', 18, '#7a8099', 'left');
      // product tiles; tile 0 gets picked
      const cols = ['#ff9f5a', '#6fb3ff', '#c08cff', '#5fd0b5'];
      for (let i = 0; i < 4; i++) {
        const tx = BX + 24 + (i % 2) * 170, ty = BY + 64 + Math.floor(i / 2) * 116;
        roundRect(ctx, tx, ty, 152, 100, 12); ctx.fillStyle = '#ffffff'; ctx.fill();
        roundRect(ctx, tx + 46, ty + 14, 60, 50, 8); ctx.fillStyle = cols[i]; ctx.fill();
        ctx.fillStyle = '#d5d9e6'; ctx.fillRect(tx + 30, ty + 76, 92, 10);
        if (i === 0 && t > T.buy - 0.6) { ctx.lineWidth = 5; ctx.strokeStyle = ACC; roundRect(ctx, tx - 3, ty - 3, 158, 106, 14); ctx.stroke(); }
      }
      // cursor glides to the BUY button and taps
      const bx = BX + BW / 2, by = BY + BH + 20;
      const tapped = t > T.buy + 0.15;
      roundRect(ctx, bx - 90, by - 34, 180, 64, 32); ctx.fillStyle = tapped ? '#3fbf7f' : ACC; ctx.fill();
      text(tapped ? (P.bought || 'BOUGHT ✓') : (P.buy || 'BUY'), bx, by, 'display', 30, INK);
      const cu = ph(T.browse + 0.2, T.buy + 0.1);
      const cx = lerp(BX + BW - 40, bx + 30, cu), cy = lerp(BY + 80, by + 6, cu) + (t > T.buy && t < T.buy + 0.25 ? 6 : 0);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + 44); ctx.lineTo(cx + 12, cy + 34); ctx.lineTo(cx + 22, cy + 54); ctx.lineTo(cx + 30, cy + 50); ctx.lineTo(cx + 20, cy + 30); ctx.lineTo(cx + 36, cy + 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (t > T.buy && t < T.buy + 0.5) { const u = (t - T.buy) / 0.5; ctx.strokeStyle = rgba(ACC, 1 - u); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, 20 + 50 * u, 0, Math.PI * 2); ctx.stroke(); }
      ctx.restore();
    }
    // parcel drops by the sofa
    if (t > T.buy + 0.2) {
      const u = clamp((t - T.buy - 0.2) / 0.45), y = lerp(560, 1030, K.easeOutBack(u) > 1 ? 1 : u * u);
      parcel(640, Math.min(1040, y + 10), 120, 90);
    }
    return;
  }

  // ================================================================== bill
  if (mode === 'bill') {
    const T = { pay: cue(P.payCue, '$999', 0.22), year: cue(P.yearCue, '$12,000', 0.52), free: cue(P.freeCue, 'free', 0.8) };
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    fitT();
    // calendar on the wall
    const CX = 290, CY = 420, CW = 600, CH = 420;
    ctx.save();
    K.shadow(ctx, CX + CW / 2, CY + CH + 14, CW * 0.6, 0.2);
    roundRect(ctx, CX, CY, CW, CH, 20); ctx.fillStyle = '#eef1f8'; ctx.fill();
    roundRect(ctx, CX, CY, CW, 64, 20); ctx.fillStyle = '#ff6b5e'; ctx.fill(); ctx.fillRect(CX, CY + 40, CW, 24);
    text(P.calendar || 'MONTHLY PLAN', CX + CW / 2, CY + 34, 'display', 32, '#ffffff');
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const step = Math.max(0.12, Math.min(0.22, (T.year - T.pay - 0.3) / 12));
    for (let i = 0; i < 12; i++) {
      const c = i % 4, r = Math.floor(i / 4), tx = CX + 22 + c * 142, ty = CY + 84 + r * 110;
      roundRect(ctx, tx, ty, 130, 96, 12); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#d5d9e6'; ctx.stroke();
      text(months[i], tx + 65, ty + 22, 'ui', 22, '#7a8099');
      const k = pop(T.pay - 0.1 + i * step, 0.3);
      if (k > 0.01) {
        ctx.save(); ctx.translate(tx + 65, ty + 62); ctx.rotate(-0.08); ctx.scale(k, k);
        roundRect(ctx, -58, -24, 116, 48, 10); ctx.fillStyle = ACC; ctx.fill();
        text(P.price || '$99', 0, 2, 'display', 34, INK);
        ctx.restore();
      }
    }
    ctx.restore();
    // wearer looks up at it
    const yk = pop(T.year - 0.1, 0.45);
    wearer(195, 1032, 1.85, { pose: t < T.year ? 'stand' : 'shrug', mood: t < T.pay ? 'neutral' : 'worried', look: 1, r: 17 });
    // year total
    if (yk > 0.01) {
      ctx.save(); ctx.translate(525, 895); ctx.scale(yk, yk);
      K.glow(ctx, 0, 0, 240, ACC, 0.3);
      roundRect(ctx, -240, -46, 480, 92, 46); ctx.fillStyle = CARD; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.stroke();
      text(P.year || 'About $1,200 a year', 0, 2, 'display', 38, ACC, 'center', 440);
      ctx.restore();
    }
    // gift box with a new pendant
    const gk = pop(T.free - 0.35, 0.4);
    if (gk > 0.01) {
      const op = ph(T.free, T.free + 0.5);
      const gx = 845, gy = 1040;
      // move the year pill away a touch? it sits above; gift goes to the floor centre
      ctx.save(); ctx.translate(gx, gy); ctx.scale(gk, gk); ctx.translate(-gx, -gy);
      if (op > 0) pendant(gx - 10, gy - 110 - 20 * op, 26, op);
      giftBox(gx, gy, 110, 86, op);
      ctx.restore();
      pill(500, 1030, P.free || 'Extras included', pop(T.free + 0.1), { size: 28, dot: true });
    }
    return;
  }

  // ================================================================== before
  if (mode === 'before') {
    const T = { one: cue(P.oneCue, '$249', 0.16), mem: cue(P.memCue, '$9.99', 0.27), chat: cue(P.chatCue, 'chatbot', 0.58),
      msg: cue(P.msgCue, '50', 0.66), after: cue(P.afterCue, 'After', 0.76), price: cue(P.priceCue, '$199', 0.83) };
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, wall: '#262c52', floor: '#1a1e3a' });
    fitT();
    ctx.save(); ctx.translate(487, 1030); ctx.scale(1.06, 1.06); ctx.translate(-487, -1030);
    // divider
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(486, 500, 4, 530);
    pill(285, 520, P.then || 'UNTIL NOW', pop(0.05), {});
    pill(680, 520, P.now || 'NOW', pop(T.chat - 0.4), { accent: true });
    // THEN: pedestal with the pendant
    const sx = 285;
    K.shadow(ctx, sx, 1030, 220);
    roundRect(ctx, sx - 90, 860, 180, 170, 12); ctx.fillStyle = '#3a4279'; ctx.fill();
    roundRect(ctx, sx - 110, 840, 220, 30, 10); ctx.fillStyle = '#4f5a9a'; ctx.fill();
    K.glow(ctx, sx, 600, 200, '#fff3c4', 0.12);
    pendant(sx, 770 + Math.sin(t * 1.5) * 6, 48, 0.7);
    ctx.strokeStyle = '#d7dbe6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx - 60, 840); ctx.quadraticCurveTo(sx - 40, 760, sx, 722 + Math.sin(t * 1.5) * 6); ctx.quadraticCurveTo(sx + 40, 760, sx + 60, 840); ctx.stroke();
    pendant(sx, 770 + Math.sin(t * 1.5) * 6, 48, 0.7);
    // one-time tag + memory tag
    const ok = pop(T.one - 0.15, 0.45);
    priceTag(sx - 70, 580, P.oneTime || '$99', ok, ok > 0 ? 0.12 * Math.sin((t - T.one) * 3) * Math.exp(-(t - T.one) * 0.8) : 0);
    pill(sx - 70, 718, P.oneLabel || 'One-time buy', pop(T.one + 0.2), { size: 24 });
    const mk = pop(T.mem - 0.15, 0.45);
    if (mk > 0.01) {
      ctx.save(); ctx.translate(sx + 115, 650); ctx.scale(mk, mk);
      roundRect(ctx, -78, -66, 156, 132, 18); ctx.fillStyle = CARD; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
      text(P.memPrice || '+$5', 0, -22, 'display', 38, '#ffffff');
      text(P.memLabel || 'a month', 0, 16, 'ui', 24, '#aab2d6');
      text(P.memSub || 'add-on', 0, 44, 'ui', 24, '#aab2d6');
      ctx.restore();
    }
    // NOW: laptop with a web chat
    const ck = pop(0.25, 0.45), lit = clamp((t - T.chat + 0.3) / 0.4);
    if (ck > 0.01) {
      const LX = 680, LY = 1030;
      ctx.save(); ctx.translate(LX, LY); ctx.scale(ck, ck); ctx.translate(-LX, -LY);
      // desk
      K.shadow(ctx, LX, 1030, 380);
      roundRect(ctx, LX - 190, 910, 380, 20, 8); ctx.fillStyle = '#6b4a36'; ctx.fill(); ctx.fillStyle = '#5a3d2c'; ctx.fillRect(LX - 170, 930, 16, 100); ctx.fillRect(LX + 154, 930, 16, 100);
      // laptop screen (custom)
      roundRect(ctx, LX - 170, 600, 340, 290, 16); ctx.fillStyle = '#1f2440'; ctx.fill();
      roundRect(ctx, LX - 156, 614, 312, 262, 10); ctx.fillStyle = mixHex('#2a3050', '#eef1f8', lit); ctx.fill();
      if (lit > 0.01) { ctx.globalAlpha = lit;
      roundRect(ctx, LX - 200, 888, 400, 24, 10); ctx.fillStyle = '#8a93b8'; ctx.fill();
      text(P.chat || 'Web chatbot', LX, 640, 'ui', 24, '#4a5070');
      // message bubbles scroll while the counter ticks down
      const used = clamp((t - T.msg) / Math.max(0.5, T.after - T.msg));
      const MSGS = P.msgs == null ? 50 : +P.msgs, count = Math.round(MSGS * (1 - used));
      for (let i = 0; i < 3; i++) {
        const me = i % 2, y = 680 + i * 50 - ((t * 40) % 50);
        if (y < 664 || y > 790) continue;
        roundRect(ctx, me ? LX - 10 : LX - 140, y, 150, 36, 16); ctx.fillStyle = me ? ACC : '#c9d0e3'; ctx.fill();
      }
      roundRect(ctx, LX - 140, 800, 280, 62, 14); ctx.fillStyle = count > 0 ? '#ffffff' : '#ffe1dd'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#c9d0e3'; ctx.stroke();
      text(t < T.msg - 0.2 ? '' : `${t < T.msg ? MSGS : count}`, LX - 80, 832, 'display', 40, count > 0 ? INK : DANGER);
      text(P.msgLabel || 'free messages', LX + 34, 832, 'ui', 22, '#4a5070');
      ctx.globalAlpha = 1; }
      // lock + monthly tag
      const lk = clamp((t - T.after) / 0.4);
      if (lk > 0) { const dy = (1 - K.easeOutBack(lk)) * -120; K.drawLock(ctx, LX, 790 + dy, 0.9, { open: 0 }); }
      ctx.restore();
      const pk = pop(T.price - 0.2, 0.45);
      priceTag(LX, 800, P.monthly || '$20/mo', pk, pk > 0 ? 0.14 * Math.sin((t - T.price) * 3) * Math.exp(-(t - T.price) * 0.8) : 0);
    }
    ctx.restore();
    return;
  }

  // ================================================================== why
  if (mode === 'why') {
    const T = { cost: cue(P.costCue, '$500', 0.35), top: cue(P.topCue, '$900', 0.45), users: cue(P.usersCue, '5,000', 0.66), few: cue(P.fewCue, 'few', 0.87) };
    const swap = clamp((t - (T.users - 0.7)) / 0.5);  // 0: cost view, 1: users view
    K.world.serverHall(ctx, { t, activity: 0.5 + 0.5 * clamp((t - T.cost + 1) / 1) });
    fitT();
    if (swap < 1) {
      ctx.save(); ctx.globalAlpha = 1 - swap;
      const [px, py] = wearer(230, 1036, 1.9, { pose: 'stand', mood: 'neutral', talk: info.env * 0.5, r: 17, look: 1 });
      dotted(px + 20, py - 10, 700, 870, 160, ph(0.1, 1.2));
      // a rack in front with a meter on top
      K.drawServerRack(ctx, 700, 1036, 1.5, { t, activity: 0.9 });
      // cost meter panel
      const mk = pop(T.cost - 0.4, 0.45);
      if (mk > 0.01) {
        ctx.save(); ctx.translate(560, 560); ctx.scale(mk, mk);
        roundRect(ctx, -280, -120, 560, 240, 26); ctx.fillStyle = CARD; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
        text(P.costHead || 'AI cost per active user', 0, -82, 'ui', 26, '#aab2d6');
        const lo = t < T.cost ? 0 : Math.round((P.costLo == null ? 50 : +P.costLo) * clamp((t - T.cost) / 0.5));
        const hi = t < T.top ? null : Math.round((P.costHi == null ? 90 : +P.costHi) * clamp(0.55 + 0.45 * (t - T.top) / 0.5));
        text(hi == null ? `$${lo}` : `$${lo}–$${hi}`, 0, -10, 'display', 66, ACC);
        text(P.per || 'a month', 0, 50, 'ui', 28, '#ffffff');
        ctx.restore();
      }
      pill(560, 740, P.says || 'the company says', pop(T.cost + 0.4), { size: 26, dot: true });
      ctx.restore();
    }
    if (swap > 0) {
      ctx.save(); ctx.globalAlpha = swap;
      const GX = 150, GY = 545, S = 68, R = 44;
      ctx.fillStyle = 'rgba(8,10,22,0.7)'; roundRect(ctx, GX - 30, GY - 130, 10 * S + 40, 10 * R + 150, 30); ctx.fill();
      text(P.users || 'About 1,000 users', GX + 5 * S - 10, GY - 84, 'display', 44, '#ffffff');
      text(P.usersSays || '1 figure = 10 people', GX + 5 * S - 10, GY - 40, 'ui', 26, '#aab2d6');
      const lit = P.lit || [12, 47, 83, 66];   // figures that light up (indices 0-99)
      for (let i = 0; i < 100; i++) {
        const c = i % 10, r = Math.floor(i / 10), x = GX + c * S + S / 2 - 10 + (r % 2 ? 17 : -17), y = GY + r * R + 14;
        const k = clamp((t - (T.users - 0.3) - i * 0.012) / 0.25);
        if (k <= 0) continue;
        const isLit = lit.includes(i) && t > T.few;
        const kk = isLit ? pop(T.few + lit.indexOf(i) * 0.12, 0.35) : 0;
        ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
        if (isLit) K.glow(ctx, 0, 0, 40, ACC, 0.6 * clamp(kk));
        ctx.fillStyle = isLit ? ACC : '#6f7bb8';
        ctx.beginPath(); ctx.arc(0, -7, 7, 0, Math.PI * 2); ctx.fill();
        roundRect(ctx, -11, 2, 22, 11, 5); ctx.fill();
        ctx.restore();
      }
      pill(487, 1040, P.few || 'Only a few use it', pop(T.few + 0.3), { accent: true, size: 28 });
      ctx.restore();
    }
    return;
  }

  // ================================================================== caveat
  if (mode === 'caveat') {
    const T = { free: cue(P.freeCue, 'free', 0.25), after: cue(P.afterCue, 'After', 0.36), unclear: cue(P.unclearCue, 'unclear', 0.45), him: cue(P.himCue, 'cost', 0.72) };
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    fitT();
    const hk = pop(T.him - 0.2, 0.45);
    // four month pages (fade back when the attribution card takes their place)
    ctx.save(); ctx.globalAlpha = 1 - 0.85 * clamp(hk);
    for (let i = 0; i < 4; i++) {
      const x = 130 + i * 190, y = 440, w = 170, h = 170;
      const k = pop(0.05 + i * 0.12, 0.35);
      if (k <= 0.01) continue;
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-(x + w / 2), -(y + h / 2));
      roundRect(ctx, x, y, w, h, 16); ctx.fillStyle = '#eef1f8'; ctx.fill();
      roundRect(ctx, x, y, w, 44, 16); ctx.fillStyle = '#ff6b5e'; ctx.fill(); ctx.fillRect(x, y + 28, w, 16);
      text(`${P.monthWord || 'MONTH'} ${i + 1}`, x + w / 2, y + 23, 'ui', 22, '#ffffff');
      ctx.restore();
      if (i < 3) {
        const s = pop(T.free - 0.6 + i * 0.25, 0.3);
        if (s > 0.01) { ctx.save(); ctx.translate(x + w / 2, y + 108); ctx.rotate(-0.12); ctx.scale(s, s); roundRect(ctx, -66, -30, 132, 60, 10); ctx.lineWidth = 6; ctx.strokeStyle = '#3a8f5a'; ctx.stroke(); text(P.freeStamp || 'FREE', 0, 2, 'display', 36, '#3a8f5a'); ctx.restore(); }
      } else {
        const q = pop(T.after, 0.35);
        if (q > 0.01) { ctx.save(); ctx.translate(x + w / 2, y + 108); ctx.scale(q, q); text('?', 0, 0, 'display', 80, DANGER); ctx.restore(); }
      }
    }
    ctx.restore();
    pill(487, 680, P.owners || 'Existing owners', pop(0.3), { size: 26 });
    // three owners
    const xs = [220, 487, 750];
    xs.forEach((x, i) => {
      const worried = t > T.unclear + i * 0.15;
      wearer(x, 1034, 1.35, { pose: worried ? 'shrug' : 'stand', mood: worried ? 'worried' : 'happy', skin: i, hair: i + 1, shirt: (i + 2) % 5, hairStyle: ['short', 'long', 'curly'][i], seed: i * 5, r: 18, glow: 0.4 });
      bubble(x + 56, 740, '?', pop(T.unclear + i * 0.15, 0.35), 50);
    });
    // attribution card
    if (hk > 0.01) {
      ctx.save(); ctx.translate(487, 530); ctx.scale(hk, hk);
      roundRect(ctx, -340, -62, 680, 124, 24); ctx.fillStyle = CARD; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = rgba(ACC, 0.9); ctx.stroke();
      text(P.himHead || 'Cost figures: the company\u2019s own', 0, -18, 'display', 34, ACC, 'center', 640);
      text(P.himSub || 'not an independent breakdown', 0, 28, 'ui', 26, '#ffffff', 'center', 640);
      ctx.restore();
    }
    return;
  }
}
