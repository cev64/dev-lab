// Scene "service-closing" (full frame, 1 beat per mode). Dusk street: a generic app-builder storefront with a TEXT sign
// (no logo) and a cartoon toy rocket on the roof. A rolling shutter comes down over the front, a "CLOSING" banner swings
// in on two ropes, the rooftop rocket sputters (flame, lifts a little, drops back, smoke) and never launches.
// Modes:
//   hook   - cold open: at frame 0 the shutter is already coming down and a user walks out carrying a box (their
//            app); the banner swings in and the rocket fizzles within ~2 s. Ends settled.
//   export - the shutter hangs half down; a "no new plans" sign is crossed on the window (saleCue); users carry
//            boxes (e.g. CODE / DATA) out in a loop while a download bar fills (downloadCue); a calendar chip shows the
//            deadline; on homeCue the front user stops and a "New home?" bubble pops with a small empty lot sign.
// Fits: any online service / startup shutting down, users told to export their work, "the place your stuff lives
// is closing". Generic: pass the story's name as `sign` (text only), never a logo.
// params: mode, sign ("APP STUDIO"), rocket (false = no rooftop rocket / stand), banner ("CLOSING"), box ("MY APP"), noSale ("NO NEW PLANS"),
//         boxes (["CODE", "DATA"]), download ("Downloading..."), home ("New home?"), date ("DEC 31")
//         cues: saleCue, downloadCue, homeCue (narration words; without them fractions of the beat)
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (!w) return d; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  const hook = mode === 'hook';
  const danger = '#ff6b5e', ground = 1000;

  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: ground });

  // ---- storefront ----
  const X0 = 150, X1 = 830, TOP = 640;
  roundRect(ctx, X0, TOP, X1 - X0, ground - TOP, 14); ctx.fillStyle = '#34406e'; ctx.fill();
  ctx.fillStyle = '#2a3358'; ctx.fillRect(X0, ground - 30, X1 - X0, 30);
  roundRect(ctx, X0 - 14, TOP - 18, X1 - X0 + 28, 26, 10); ctx.fillStyle = '#4b5a92'; ctx.fill();
  // sign plate (text only)
  const signTxt = String(P.sign || 'APP STUDIO');
  ctx.save(); ctx.translate(345, 700);
  roundRect(ctx, -170, -38, 340, 76, 14); ctx.fillStyle = '#121528'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke();
  const sf = H.fitText(ctx, signTxt, 'display', 50, 22, 300); ctx.font = sf.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#e8edf8'; ctx.fillText(sf.text, 0, 3);
  ctx.restore();
  // side window (right)
  const WX0 = 640, WX1 = 800, WY0 = 770, WY1 = 930;
  roundRect(ctx, WX0, WY0, WX1 - WX0, WY1 - WY0, 10); ctx.fillStyle = '#1b2140'; ctx.fill();
  ctx.fillStyle = rgba('#ffe7a8', hook ? 0.35 - 0.2 * smooth(t / 2) : 0.12); ctx.fillRect(WX0 + 8, WY0 + 8, WX1 - WX0 - 16, WY1 - WY0 - 16);

  // ---- door opening + rolling shutter ----
  const DX0 = 210, DX1 = 590, DY0 = 770;
  ctx.fillStyle = '#ffeec2'; ctx.fillRect(DX0, DY0, DX1 - DX0, ground - DY0);
  K.glow(ctx, (DX0 + DX1) / 2, 900, 260, '#ffe7a8', hook ? 0.25 * (1 - smooth(t / 2.2)) : 0.08);
  // inside: shelves with little app boxes
  for (let r = 0; r < 2; r++) {
    ctx.fillStyle = '#c9b48a'; ctx.fillRect(DX0 + 20, 840 + r * 70, DX1 - DX0 - 40, 8);
    for (let i = 0; i < 6; i++) {
      const gone = hook ? 0 : smooth((t - 1 - (r * 6 + i) * 0.5) / 0.4);
      if (gone > 0.98) continue;
      ctx.globalAlpha = 1 - gone;
      roundRect(ctx, DX0 + 34 + i * 56, 800 + r * 70, 42, 40, 5); ctx.fillStyle = i % 2 ? '#c99a5b' : '#b9884c'; ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  const shutAmt = hook ? lerp(0.35, 0.92, smooth(clamp(t / 2.2))) : 0.55;
  const sy = DY0 + (ground - DY0) * shutAmt;
  ctx.fillStyle = '#8b93ad'; ctx.fillRect(DX0 - 6, DY0 - 20, DX1 - DX0 + 12, sy - DY0 + 20);
  ctx.strokeStyle = '#6c7592'; ctx.lineWidth = 3;
  for (let y = DY0; y < sy; y += 16) { ctx.beginPath(); ctx.moveTo(DX0 - 6, y); ctx.lineTo(DX1 + 6, y); ctx.stroke(); }
  roundRect(ctx, DX0 - 6, sy - 12, DX1 - DX0 + 12, 14, 4); ctx.fillStyle = '#5d6582'; ctx.fill();
  roundRect(ctx, DX0 - 16, DY0 - 30, DX1 - DX0 + 32, 26, 12); ctx.fillStyle = '#4b5470'; ctx.fill();

  // ---- rooftop toy rocket (generic) ----
  const rx = 720, ry = TOP - 18;
  const fizz = hook ? 0.2 : D * 0.15; // sputter window start
  const lift = Math.max(0, Math.sin(clamp((t - fizz) / 1.4) * Math.PI)) * 22;
  const flame = clamp(1 - Math.abs((t - fizz - 0.7) / 0.9));
  // small launch stand
  if (P.rocket !== false) { ctx.fillStyle = '#5d6582'; ctx.fillRect(rx - 60, ry - 14, 120, 14); ctx.fillRect(rx - 52, ry - 60, 8, 50); ctx.fillRect(rx + 44, ry - 60, 8, 50); }
  if (P.rocket !== false) drawRocket(ctx, rx, ry - 14 - lift, 0.9, flame, t);
  // smoke puffs after the fizzle
  for (let i = 0; P.rocket !== false && i < 5; i++) {
    const st = fizz + 0.5 + i * 0.22, u = (t - st) / 2.2;
    if (u <= 0 || u >= 1) continue;
    const a = (1 - u) * 0.55;
    ctx.fillStyle = rgba('#c8cde0', a);
    ctx.beginPath(); ctx.arc(rx + (i - 2) * 26 + u * (i - 2) * 30, ry - 30 - u * 60, 18 + u * 26, 0, Math.PI * 2); ctx.fill();
  }

  // ---- banner on two ropes ----
  const bTxt = String(P.banner || 'CLOSING');
  const bDrop = hook ? K.popIn(t + 0.25, 0, 0.6) : 1;
  const swing = Math.sin(t * 3.2) * 0.05 * Math.exp(-t * (hook ? 0.9 : 0.4)) + (hook ? 0 : Math.sin(t * 1.3) * 0.01);
  if (bDrop > 0) {
    const by = hook ? 630 + 160 * Math.min(1, bDrop) : 606, rTop = TOP + 30 - by;
    ctx.save(); ctx.translate(410, by); ctx.rotate(swing);
    ctx.strokeStyle = '#d8dceb'; ctx.lineWidth = 3;
    if (hook) { ctx.beginPath(); ctx.moveTo(-200, -26); ctx.lineTo(-215, rTop); ctx.moveTo(200, -26); ctx.lineTo(215, rTop); ctx.stroke(); }
    roundRect(ctx, -235, -30, 470, 76, 10); ctx.fillStyle = danger; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); roundRect(ctx, -225, -21, 450, 58, 8); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = H.fitText(ctx, bTxt, 'display', 44, 24, 420).font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
    ctx.fillText(bTxt, 0, 9);
    ctx.restore();
  }

  function boxed(x, y, s, text, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -58, -48, 116, 88, 6); ctx.fillStyle = color || '#c99a5b'; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-58, -48, 116, 12);
    ctx.fillStyle = '#e9d3a8'; ctx.fillRect(-8, -48, 16, 88);
    roundRect(ctx, -50, -8, 100, 34, 6); ctx.fillStyle = '#121528'; ctx.fill();
    ctx.font = H.fitText(ctx, text, 'ui', 22, 14, 92).font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ACC; ctx.fillText(text, 0, 10);
    ctx.restore();
  }

  if (hook) {
    // a user ducks out under the shutter carrying their app in a box
    const u = smooth(clamp((t + 0.6) / 2.6));
    const x = lerp(560, 790, u), walking = u < 0.99;
    const ybob = walking ? -Math.abs(Math.sin((t + 0.6) * 6)) * 5 : 0;
    K.drawPerson(ctx, x, 1030, 1.5, { t, walk: walking ? t : undefined, mood: 'worried', shirt: 2, hairStyle: 'curly', look: -0.6, seed: 4 });
    boxed(x + 4, 1030 - 150 * 1.5 / 1.5 * 1.25 + ybob, 1.2, String(P.box || 'MY APP'));
    // worried glance back: small "!" pop
    const ex = K.popIn(t, 1.9, 0.35);
    if (ex > 0) K.drawSpeechBubble(ctx, x - 40, 740, Math.min(1, ex), { text: '!', size: 40, tail: 'right' });
    return;
  }

  // ---- export mode ----
  const tSale = at(P.saleCue, D * 0.12) - 0.15;
  const tDl = at(P.downloadCue, D * 0.45) - 0.2;
  const tHome = at(P.homeCue, D * 0.85) - 0.6;
  // no-new-plans sign on the window, crossed
  const sk = K.popIn(t, tSale, 0.45);
  if (sk > 0) {
    ctx.save(); ctx.translate((WX0 + WX1) / 2, (WY0 + WY1) / 2); ctx.scale(sk, sk); ctx.rotate(-0.05);
    roundRect(ctx, -76, -52, 152, 104, 8); ctx.fillStyle = '#f4f1e8'; ctx.fill();
    const noSale = String(P.noSale || 'NO NEW PLANS').split(' ');
    const l1 = noSale.slice(0, Math.ceil(noSale.length / 2)).join(' '), l2 = noSale.slice(Math.ceil(noSale.length / 2)).join(' ');
    ctx.fillStyle = '#1a1d36'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.fitText(ctx, l1, 'display', 26, 16, 136).font; ctx.fillText(l1, 0, -14);
    ctx.font = H.fitText(ctx, l2, 'display', 26, 16, 136).font; ctx.fillText(l2, 0, 18);
    ctx.restore();
  }
  // date chip
  const dk = K.popIn(t, 0.3, 0.4);
  if (dk > 0) K.drawLabel(ctx, 245, 560, Math.min(1.05, dk), { text: String(P.date || 'DEC 31'), size: 30, dot: true });

  // download bar (top right)
  const dl = K.popIn(t, tDl, 0.45);
  const dlOut = 1 - smooth((t - tHome - 0.1) / 0.35);
  if (dl > 0 && dlOut > 0.01) {
    ctx.save(); ctx.translate(640, 520); ctx.scale(Math.min(1.04, dl) * dlOut, Math.min(1.04, dl) * dlOut);
    roundRect(ctx, -210, -46, 420, 92, 18); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.6); ctx.stroke();
    // arrow icon
    ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-170, -24); ctx.lineTo(-170, 8); ctx.moveTo(-184, -6); ctx.lineTo(-170, 8); ctx.lineTo(-156, -6); ctx.moveTo(-186, 22); ctx.lineTo(-154, 22); ctx.stroke();
    ctx.font = H.font('ui', 26); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
    ctx.fillText(String(P.download || 'Downloading...'), -130, -16);
    const prog = smooth(clamp((t - tDl) / Math.max(1.5, tHome - tDl)));
    roundRect(ctx, -130, 10, 310, 18, 9); ctx.fillStyle = '#2a2f45'; ctx.fill();
    roundRect(ctx, -130, 10, 310 * Math.max(0.04, prog), 18, 9); ctx.fillStyle = ACC; ctx.fill();
    ctx.restore();
  }

  // people carrying boxes out, looping (two in the back), then the front one stops for the question
  const labels = Array.isArray(P.boxes) && P.boxes.length ? P.boxes : ['CODE', 'DATA'];
  const per = 3.6;
  for (let i = 0; i < 2; i++) {
    const ph = ((t + i * per / 2) % per) / per;
    const x = lerp(400, 1000, ph);
    const a = clamp(ph / 0.12) * (1 - clamp((ph - 0.85) / 0.15));
    if (a <= 0.02) continue;
    ctx.save(); ctx.globalAlpha = a;
    K.drawPerson(ctx, x, 1005, 1.05, { t: t + i, walk: t + i * 0.3, mood: 'neutral', shirt: 3 + i, hairStyle: i ? 'bun' : 'short', skin: 2 + i, seed: 20 + i });
    boxed(x + 3, 1005 - 128, 0.85, labels[i % labels.length], i ? '#b9884c' : '#c99a5b');
    ctx.restore();
  }
  // front user: walks out, stops at the right on homeCue
  const fu = smooth(clamp((t - 0.2) / Math.max(1, tHome - 0.2)));
  const fx = lerp(300, 520, fu), fWalk = fu > 0 && fu < 0.99;
  K.drawPerson(ctx, fx, 1040, 1.28, { t, walk: fWalk ? t : undefined, mood: 'worried', shirt: 2, hairStyle: 'curly', look: t > tHome ? -0.5 : 0.4, seed: 4 });
  boxed(fx + 4, 1040 - 160 + (fWalk ? -Math.abs(Math.sin(t * 6)) * 5 : 0), 1.0, String(P.box || 'MY APP'));
  const hk = K.popIn(t, tHome + 0.3, 0.45);
  if (hk > 0) K.drawSpeechBubble(ctx, 575, 600, Math.min(1, hk), { text: String(P.home || 'New home?'), size: 38, tail: 'left', maxW: 320 });

  function drawRocket(c, x, y, s, fl, tt) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (fl > 0.02) {
      const f = 30 + 26 * fl + Math.sin(tt * 40) * 6 * fl;
      c.fillStyle = rgba('#ffb347', 0.9 * fl);
      c.beginPath(); c.moveTo(-18, -4); c.quadraticCurveTo(0, f * 1.4, 18, -4); c.closePath(); c.fill();
      c.fillStyle = rgba('#fff1c4', fl);
      c.beginPath(); c.moveTo(-9, -4); c.quadraticCurveTo(0, f * 0.8, 9, -4); c.closePath(); c.fill();
    }
    // fins
    c.fillStyle = '#5b6aa8';
    c.beginPath(); c.moveTo(-30, -20); c.lineTo(-56, 2); c.lineTo(-52, -52); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(30, -20); c.lineTo(56, 2); c.lineTo(52, -52); c.closePath(); c.fill();
    // body
    c.beginPath(); c.moveTo(-32, -10); c.lineTo(-32, -110); c.quadraticCurveTo(-30, -170, 0, -200); c.quadraticCurveTo(30, -170, 32, -110); c.lineTo(32, -10); c.closePath();
    c.fillStyle = '#e8edf8'; c.fill();
    c.save(); c.clip(); c.fillStyle = '#c6cde3'; c.fillRect(8, -210, 40, 210); c.restore();
    // nose
    c.beginPath(); c.moveTo(-22, -158); c.quadraticCurveTo(0, -150, 22, -158); c.quadraticCurveTo(14, -186, 0, -200); c.quadraticCurveTo(-14, -186, -22, -158); c.fillStyle = danger; c.fill();
    // window
    c.beginPath(); c.arc(0, -100, 16, 0, Math.PI * 2); c.fillStyle = '#2a3358'; c.fill();
    c.lineWidth = 5; c.strokeStyle = '#8b93ad'; c.stroke();
    c.beginPath(); c.arc(-4, -104, 5, 0, Math.PI * 2); c.fillStyle = rgba(ACC, 0.8); c.fill();
    c.fillStyle = '#8b93ad'; c.fillRect(-26, -16, 52, 8);
    c.restore();
  }
}
