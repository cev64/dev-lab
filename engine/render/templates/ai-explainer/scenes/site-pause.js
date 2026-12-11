// Scene "site-pause" (full frame, 1 beat per mode). A big construction site that stops work: a half-built data hall
// (left part clad with lit window strips, right part a bare steel frame), a tower crane with a swinging steel beam,
// three floodlit work zones and cartoon crews in hard hats and hi-vis vests. Companies appear only as plain text
// (pills, a site board, a labelled generic tower); no logos, no trade dress. First used 2026-12-11 (an AI
// data-center build paused while its financing was unsettled). Defaults are neutral placeholders: pass the story's
// names, numbers and verbatim quotes as params. Modes:
//   hook    cold open (~3 s): crane working at frame 0, a striped barrier with `sign` drops in by ~0.5 s, the crane
//           halts, the zones' floodlights go out one by one, crew stop and look; `place` pill.
//   story   (~11 s): `name` pill (nameCue), verbatim statement card `quote` + `by` (quoteCue; `quote: ""` = none),
//           site board `site` ("LINE1|LINE2") + `siteSub` (placeCue), zone badges 1-3 + `stageText` and the zones go
//           dark in stages while crews walk off (stageCue), a `moneyLabel` gauge with an empty bar + "?" (moneyCue).
//   money   (~9 s): a generic labelled tower `payer` sends coins in an arc to the (smaller) site `siteLabel`, a
//           counter panel `amountHead` / `prefix` + `amount` + `suffix` / `amountSub` (countCue), a flatbed of crates
//           `chips` rolls in and waits with a "?" (chipCue). Coins start on coinCue.
//   warning (~11 s): night site; a `doc` sheet on an easel gets a cross `stamp` (docCue / stampCue), a `market` pill
//           (marketCue), a second generic tower `warner` (nvCue) and its verbatim quote panel `warnHead` /
//           `warnQuote` / `warnBy` (quoteCue; `warnQuote: ""` = none).
//   why     (~11 s): a person with a phone + `bubble` in the foreground, a dotted wire with pulses to the distant site
//           (phoneCue / wireCue), `wireText` pill, the last lights go out and the pulses stop, `quietText` (quietCue).
//   caveat  (~10 s): dawn; barrier sign gets a `temp` tag (tempCue), a calendar page `calHead` / `cal` / `calSub`
//           (calCue), a `saleText` board gets crossed out + `sellText` pill (sellCue); two crew members stay.
// params (defaults): mode ("hook"), sign ("WORK PAUSED"), siteSign ("AI DATA CENTER"), place ("The site"),
//   name ("Builder"), quote ('"Statement goes here"'), by ("— Company statement"), site ("PROJECT|SITE"),
//   siteSub ("Location"), stageText ("Pausing in stages"), moneyLabel ("PROJECT FINANCING"), payer ("Customer"),
//   siteLabel ("The site"), amountHead ("UP TO"), amount (10), prefix ("$"), suffix (" BILLION"),
//   amountSub ("Placeholder amount"), chips ("Chips"), doc ("FINANCING"), stamp ("NOT SECURED"),
//   market ("Needs more time"), warner ("Supplier"), warnHead ("WARNING ABOUT PARTNERS"),
//   warnQuote ('"Placeholder warning quote"'), warnBy ("— Source"), bubble ("Ask me anything"),
//   wireText ("Every answer runs in a building"), quietText ("A real site, going quiet"), temp ("TEMPORARY"),
//   calHead ("FINANCING TARGET"), cal ("Q? 20XX"), calSub ("Target date"), saleText ("FOR SALE"),
//   sellText ("Not for sale").
// Cues: narration words ("word#n" = (n+1)th time it is spoken in the scene) or scene seconds; else fixed fractions.
// Every mode ends settled. Fits: any "construction stops / project paused / money runs short" story about data
// centers, chip fabs, factories, power plants.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic, easeInOutCubic, roundRect, rgba, mixHex } = H;
  const TAU = Math.PI * 2;
  const cue = (v, frac) => {
    if (typeof v === 'number') return v;
    if (typeof v === 'string' && v) {
      const [w, n] = v.split('#'); const s = info.timeOf(w, n ? parseInt(n, 10) : 0);
      if (s != null) return s;
    }
    return D * frac;
  };
  const ph = (a, b, e) => H.phase(t, a, b, e || easeInOutCubic);
  const pop = (a, dur) => K.popIn(t, a, dur || 0.38);
  const mode = P.mode || 'hook';
  const GY = 1035, HY = 780;
  const RED = '#ff6b5e', ORANGE = '#ff8a3d', STEEL = '#6f7aa0', STEEL_D = '#4a5274';

  // ------------------------------------------------------------------ settings
  function sky(time) { // time 0 = dusk, 1 = night, 2 = dawn
    const g = ctx.createLinearGradient(0, -100, 0, HY);
    if (time === 2) { g.addColorStop(0, '#1b2450'); g.addColorStop(0.7, '#5a5a8e'); g.addColorStop(1, '#e8a27a'); }
    else if (time === 1) { g.addColorStop(0, '#05081a'); g.addColorStop(0.7, '#141a3e'); g.addColorStop(1, '#262d5a'); }
    else { g.addColorStop(0, '#0a0e28'); g.addColorStop(0.65, '#2a2a5e'); g.addColorStop(1, '#a8576a'); }
    ctx.fillStyle = g; ctx.fillRect(-300, -300, 1680, HY + 310);
    const starA = time === 1 ? 0.45 : time === 2 ? 0.08 : 0.25;
    for (let i = 0; i < 46; i++) {
      const x = H.hash(i, 31) * 1080, y = 100 + H.hash(i, 32) * (HY - 260), a = starA * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.1 + i)));
      ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fillRect(x, y, 3, 3);
    }
    if (time !== 1) K.glow(ctx, 540, HY, 380, time === 2 ? '#ffb27a' : '#ff8a6b', 0.25);
    // rolling hills, two layers
    const hills = (base, amp, col, k) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, HY + 20);
      for (let x = -300; x <= 1380; x += 30) ctx.lineTo(x, base - amp * (0.6 + 0.4 * Math.sin(x * 0.006 + k)) - 18 * Math.sin(x * 0.021 + k * 2));
      ctx.lineTo(1380, HY + 20); ctx.closePath(); ctx.fill();
    };
    hills(HY - 40, 70, time === 1 ? '#121733' : '#262a55', 1);
    hills(HY, 40, time === 1 ? '#0e1229' : '#1d2146', 3);
  }
  function ground(time) {
    const g = ctx.createLinearGradient(0, HY, 0, 1920);
    g.addColorStop(0, time === 1 ? '#2a2430' : '#4a3a3a'); g.addColorStop(0.35, '#2c2530'); g.addColorStop(1, '#0c0b14');
    ctx.fillStyle = g; ctx.fillRect(-300, HY, 1680, 1400);
    // muddy tyre tracks + gravel
    ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 10;
    for (const k of [0, 1]) { ctx.beginPath(); ctx.moveTo(-100, 1110 + k * 34); ctx.bezierCurveTo(300, 1060 + k * 30, 700, 1120 + k * 30, 1200, 1070 + k * 30); ctx.stroke(); }
    for (let i = 0; i < 60; i++) {
      const x = H.hash(i, 41) * 1080, y = HY + 30 + H.hash(i, 42) * 420;
      ctx.fillStyle = `rgba(255,255,255,${0.04 + 0.05 * H.hash(i, 43)})`; ctx.fillRect(x, y, 5, 3);
    }
  }
  // hard hat drawn over a kit person standing at (x, y) with scale s
  function hat(x, y, s, col, bob) {
    ctx.save(); ctx.translate(x, y + (bob || 0)); ctx.scale(s, s);
    ctx.beginPath(); ctx.arc(0, -226, 37, Math.PI, 0); ctx.closePath(); ctx.fillStyle = col || '#ffd23f'; ctx.fill();
    ctx.fillStyle = mixHex(col || '#ffd23f', '#000000', 0.18); roundRect(ctx, -48, -230, 96, 12, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-4, -262, 8, 30);
    ctx.restore();
  }
  // hi-vis vest stripes over the torso
  function vest(x, y, s, bob) {
    ctx.save(); ctx.translate(x, y + (bob || 0)); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(240,248,255,0.85)'; ctx.fillRect(-30, -140, 60, 7); ctx.fillRect(-30, -122, 60, 7);
    ctx.restore();
  }
  function worker(x, y, s, o) {
    const walking = o.walk != null;
    const bob = walking ? -Math.abs(Math.sin(o.walk * 1.8 * TAU)) * 5 * s : Math.sin(t * 1.6 + (o.seed || 0)) * 1.2 * s;
    K.drawPerson(ctx, x, y, s, { t, pose: o.pose || 'stand', mood: o.mood || 'neutral', shirt: ORANGE, skin: o.skin, hairStyle: 'none', flip: o.flip, walk: o.walk, seed: o.seed, look: o.look });
    vest(x, y, s, bob);
    hat(x, y, s, o.hat, bob);
  }
  // the data hall: x0..x1 at ground gy, scale s; lit[i] 0..1 for zones 0..2
  function hall(cx, gy, s, lit, o = {}) {
    ctx.save(); ctx.translate(cx, gy); ctx.scale(s, s);
    const W = 600, HH = 230, x0 = -W / 2;
    K.shadow(ctx, 0, 0, W + 60);
    // clad part (zones 0,1): x0 .. x0+400
    for (let z = 0; z < 2; z++) {
      const zx = x0 + z * 200;
      ctx.fillStyle = z === 0 ? '#39406a' : '#343a62'; ctx.fillRect(zx, -HH, 200, HH);
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(zx + 196, -HH, 4, HH);
      // window strips: lit by zone
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const L = clamp(lit[z]) * (0.75 + 0.25 * Math.sin(t * 3 + r + c * 1.7 + z));
        ctx.fillStyle = mixHex('#1b1f38', '#ffe7a3', L); roundRect(ctx, zx + 18 + c * 45, -HH + 34 + r * 62, 34, 28, 5); ctx.fill();
      }
    }
    ctx.fillStyle = '#4b5384'; ctx.fillRect(x0 - 8, -HH - 14, 416, 18);
    // steel frame part (zone 2)
    const fx = x0 + 400;
    ctx.strokeStyle = STEEL; ctx.lineWidth = 10; ctx.lineCap = 'butt';
    for (let c = 0; c <= 4; c++) { ctx.beginPath(); ctx.moveTo(fx + c * 50, 0); ctx.lineTo(fx + c * 50, -HH); ctx.stroke(); }
    for (let r = 1; r <= 3; r++) { ctx.beginPath(); ctx.moveTo(fx, -r * HH / 3); ctx.lineTo(fx + 200, -r * HH / 3); ctx.stroke(); }
    ctx.strokeStyle = STEEL_D; ctx.lineWidth = 5;
    for (let c = 0; c < 4; c++) { ctx.beginPath(); ctx.moveTo(fx + c * 50, -HH / 3); ctx.lineTo(fx + (c + 1) * 50, -2 * HH / 3); ctx.stroke(); }
    // work lamp in the frame (zone 2)
    if (lit[2] > 0.02) K.glow(ctx, fx + 100, -HH * 0.5, 120, '#ffd27a', 0.35 * lit[2]);
    // sign on the facade (plain text)
    if (o.sign) {
      ctx.font = H.font('ui', 24); ctx.letterSpacing = '3px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(o.sign, x0 + 200, -HH - 40);
      ctx.letterSpacing = '0px';
    }
    // floodlight masts per zone
    for (let z = 0; z < 3; z++) {
      const mx = x0 + 100 + z * 200, my = -HH - 120;
      ctx.strokeStyle = '#2a2f4a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx + 70, 0); ctx.lineTo(mx + 70, my); ctx.stroke();
      roundRect(ctx, mx + 46, my - 12, 48, 22, 5); ctx.fillStyle = '#2a2f4a'; ctx.fill();
      const L = clamp(lit[z]);
      ctx.fillStyle = mixHex('#3b4060', '#fff6d0', L); roundRect(ctx, mx + 50, my - 8, 40, 14, 4); ctx.fill();
      if (L > 0.02) {
        K.glow(ctx, mx + 70, my, 70, '#fff2c0', 0.55 * L);
        const g = ctx.createLinearGradient(0, my, 0, 0);
        g.addColorStop(0, `rgba(255,240,190,${0.22 * L})`); g.addColorStop(1, 'rgba(255,240,190,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(mx + 54, my + 6); ctx.lineTo(mx + 86, my + 6); ctx.lineTo(mx + 120, 0); ctx.lineTo(mx - 60, 0); ctx.closePath(); ctx.fill();
      }
    }
    ctx.restore();
  }
  // tower crane: mast at mx, ground gy, top ty; trolley u 0..1 along the jib; swing = beam pendulum angle
  function crane(mx, gy, ty, u, swing, s) {
    ctx.save(); ctx.translate(mx, gy); ctx.scale(s, s); ctx.translate(-mx, -gy);
    const col = '#ffc23a', colD = '#c9921f';
    // mast lattice
    ctx.fillStyle = colD; ctx.fillRect(mx - 18, ty, 36, gy - ty);
    ctx.strokeStyle = col; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(mx - 18, gy); ctx.lineTo(mx - 18, ty); ctx.moveTo(mx + 18, gy); ctx.lineTo(mx + 18, ty); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath();
    for (let y = gy; y > ty + 30; y -= 40) { ctx.moveTo(mx - 18, y); ctx.lineTo(mx + 18, y - 40); }
    ctx.stroke();
    // cab + jib (to the left) + counter-jib (right)
    const jx0 = mx - 470, jx1 = mx + 90, jy = ty - 8;
    ctx.fillStyle = col; ctx.fillRect(jx0, jy - 12, jx1 - jx0, 18);
    ctx.strokeStyle = colD; ctx.lineWidth = 3; ctx.beginPath();
    for (let x = jx0; x < mx - 20; x += 36) { ctx.moveTo(x, jy + 6); ctx.lineTo(x + 18, jy - 12); ctx.lineTo(x + 36, jy + 6); }
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(mx, ty - 70); ctx.lineTo(jx0 + 20, jy - 12); ctx.moveTo(mx, ty - 70); ctx.lineTo(jx1, jy - 12); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(mx - 12, ty - 8); ctx.lineTo(mx, ty - 74); ctx.lineTo(mx + 12, ty - 8); ctx.fill();
    roundRect(ctx, mx + 40, jy - 4, 50, 40, 6); ctx.fillStyle = '#5b6488'; ctx.fill();     // counterweight
    roundRect(ctx, mx - 34, ty + 2, 34, 30, 6); ctx.fillStyle = '#e8eefc'; ctx.fill();     // cab
    ctx.fillStyle = '#7fb4ff'; ctx.fillRect(mx - 30, ty + 6, 24, 14);
    // trolley + cable + steel beam
    const tx = lerp(jx0 + 40, mx - 80, u), cableL = 190;
    ctx.fillStyle = '#2a2f4a'; ctx.fillRect(tx - 16, jy + 6, 32, 12);
    const bx = tx + Math.sin(swing) * cableL, by = jy + 18 + Math.cos(swing) * cableL;
    ctx.strokeStyle = '#c8cfe6'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(tx, jy + 18); ctx.lineTo(bx, by); ctx.stroke();
    ctx.save(); ctx.translate(bx, by); ctx.rotate(swing * 0.4);
    ctx.strokeStyle = '#c8cfe6'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, 26); ctx.moveTo(0, 0); ctx.lineTo(60, 26); ctx.stroke();
    ctx.fillStyle = STEEL; ctx.fillRect(-90, 26, 180, 18); ctx.fillStyle = STEEL_D; ctx.fillRect(-90, 40, 180, 4);
    ctx.restore();
    // aircraft warning light
    const blink = 0.5 + 0.5 * Math.sin(t * 5);
    K.glow(ctx, mx, ty - 76, 22, RED, 0.6 * blink); ctx.fillStyle = mixHex('#7a2a2a', RED, blink); ctx.beginPath(); ctx.arc(mx, ty - 76, 6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // striped barrier with a sign; drop 0..1 (falls from above with a bounce), tag = small extra pill text
  function barrier(cx, gy, drop, text, tag, tagPop) {
    if (drop <= 0) return;
    const off = (1 - easeOutCubic(clamp(drop))) * -520 + Math.sin(clamp(drop) * Math.PI) * 0; // falls in
    const sq = drop > 0.85 ? 1 - 0.06 * Math.sin((drop - 0.85) / 0.15 * Math.PI) : 1;
    ctx.save(); ctx.translate(cx, gy + off); ctx.scale(1 / sq, sq);
    K.shadow(ctx, 0, 0, 420);
    // legs
    ctx.fillStyle = '#d9dde8'; for (const lx of [-170, 170]) { ctx.fillRect(lx - 8, -150, 16, 150); ctx.fillRect(lx - 34, -10, 68, 10); }
    // striped rail
    ctx.save(); roundRect(ctx, -210, -150, 420, 46, 10); ctx.clip();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(-210, -150, 420, 46);
    ctx.fillStyle = RED; for (let i = -8; i < 10; i++) { ctx.beginPath(); ctx.moveTo(i * 50, -150); ctx.lineTo(i * 50 + 25, -150); ctx.lineTo(i * 50 - 21, -104); ctx.lineTo(i * 50 - 46, -104); ctx.fill(); }
    ctx.restore();
    // sign board
    const sw = 340, sh = 110;
    roundRect(ctx, -sw / 2, -150 - sh - 14, sw, sh, 14); ctx.fillStyle = '#ffd23f'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#141829'; roundRect(ctx, -sw / 2 + 8, -150 - sh - 6, sw - 16, sh - 16, 10); ctx.stroke();
    ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    H.fitText(ctx, text, 'display', 48, 26, sw - 50); ctx.fillText(text, 0, -150 - sh / 2 - 14);
    ctx.restore();
    if (tag && tagPop > 0) K.drawLabel(ctx, cx, gy + off - 150 - sh - 24, tagPop, { text: tag, size: 28, accent: true });
  }
  function card(x0, y0, w, lines, o = {}) { // white text card; returns height
    const size = o.size || 38, pad = 28;
    const wr = H.wrap(ctx, lines, 'display', size, w - 2 * pad);
    const h = pad + (o.head ? 40 : 0) + wr.length * size * 1.18 + (o.by ? 44 : 0) + pad;
    const p = o.pop == null ? 1 : o.pop;
    if (p <= 0) return h;
    ctx.save();
    ctx.translate(x0 + w / 2, y0 + h / 2); const s = Math.min(1.04, 0.7 + 0.3 * p); ctx.scale(s, s); ctx.globalAlpha = clamp(p * 2);
    ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
    roundRect(ctx, x0, y0, w, h, 26); ctx.fillStyle = o.dark ? 'rgba(12,14,26,0.93)' : '#f4f6fb'; ctx.fill();
    if (o.dark) { ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke(); }
    let y = y0 + pad;
    if (o.head) {
      roundRect(ctx, x0 + pad, y + 4, 10, 28, 5); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('ui', 24); ctx.letterSpacing = '2px'; ctx.fillStyle = o.dark ? '#c9cfe6' : '#3b4672'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(o.head, x0 + pad + 22, y + 18); ctx.letterSpacing = '0px'; y += 40;
    }
    const shown = o.type != null ? K.typewriter(lines, t, 55, o.type).length : lines.length;
    ctx.font = H.font('display', size); ctx.fillStyle = o.dark ? '#ffffff' : '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    let used = 0;
    wr.forEach((ln, i) => {
      const n = clamp(shown - used, 0, ln.length); used += ln.length + 1;
      let txt = ln.slice(0, n); const sp = txt.lastIndexOf(' ');
      if (n < ln.length) txt = sp > 0 ? txt.slice(0, sp) : '';
      if (txt) ctx.fillText(txt, x0 + pad, y + size * 0.95 + i * size * 1.18);
    });
    if (o.by) { ctx.font = H.font('ui', 26); ctx.fillStyle = o.dark ? '#aab3d6' : '#58618a'; ctx.fillText(o.by, x0 + pad, y + wr.length * size * 1.18 + 32); }
    ctx.restore();
    return h;
  }
  function coinArc(x0, y0, x1, y1, lift, start, n, every, until) {
    for (let i = 0; i < n; i++) {
      const lt = t - start - i * every; if (lt < 0) continue;
      const u = (lt % (every * n)) / (every * n) * 1.0; // loop
      if (until != null && t - (lt - u * every * n) > until && u > 0.98) continue;
      const k = easeInOutCubic(clamp(u));
      const x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(k * Math.PI) * lift;
      ctx.globalAlpha = clamp(Math.min(u * 6, (1 - u) * 6));
      K.drawCoin(ctx, x, y + 32, 0.7, { spin: lt * 5 + i, symbol: '$' });
      ctx.globalAlpha = 1;
    }
  }

  // ------------------------------------------------------------------ modes
  ctx.save();
  if (mode === 'hook') {
    const tDrop = 0.05, tHalt = 0.75;
    const z = [1 - ph(0.9, 1.15), 1 - ph(1.35, 1.6), 1 - ph(1.8, 2.05)];
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 500, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 740 }]);
    sky(0); ground(0);
    // crane: trolley moving until the halt, then stops; beam swings and settles
    const tc = Math.min(t, tHalt);
    const u = 0.35 + 0.25 * Math.sin(tc * 1.6);
    const swing = t < tHalt ? 0.06 * Math.sin(t * 3) : 0.16 * Math.exp(-(t - tHalt) * 1.6) * Math.sin((t - tHalt) * 5 + 0.4);
    crane(830, GY - 60, 520, u, swing, 1);
    hall(470, GY - 60, 1, z, { sign: P.siteSign || 'AI DATA CENTER' });
    // crew: two working, then stop and look at the barrier
    const look = t > 0.6;
    worker(170, GY, 1.25, { pose: look ? 'shrug' : 'point', mood: look ? 'worried' : 'neutral', seed: 1, skin: 1 });
    worker(790, GY, 1.25, { pose: look ? 'stand' : 'point', mood: look ? 'shocked' : 'neutral', flip: true, seed: 2, skin: 3, hat: '#ffffff' });
    barrier(500, GY + 10, clamp((t - tDrop + 0.3) / 0.6), P.sign || 'WORK PAUSED');
    const lp = pop(0.25);
    if (lp > 0) K.drawLabel(ctx, 487, 470, lp, { text: P.place || 'The site', size: 30, dot: true });
  } else if (mode === 'story') {
    const tName = cue(P.nameCue, 0.1), tQuote = cue(P.quoteCue, 0.25), tPlace = cue(P.placeCue, 0.4);
    const tStage = cue(P.stageCue, 0.66), tMoney = cue(P.moneyCue, 0.85);
    const z = [0, 1, 2].map(i => 1 - ph(tStage + i * 0.6, tStage + i * 0.6 + 0.3));
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    sky(0); ground(0);
    crane(830, GY - 60, 600, 0.45, 0.02 * Math.sin(t * 1.2), 1);
    hall(470, GY - 60, 1, z, { sign: P.siteSign || 'AI DATA CENTER' });
    // site board (placeCue)
    const bp = pop(tPlace, 0.45);
    if (bp > 0) {
      ctx.save(); ctx.translate(200, GY + 20); const s = Math.min(1.05, bp); ctx.scale(s, s);
      ctx.fillStyle = '#5a4a3a'; ctx.fillRect(-60, -170, 12, 170); ctx.fillRect(48, -170, 12, 170);
      roundRect(ctx, -100, -300, 200, 140, 12); ctx.fillStyle = '#e9eef9'; ctx.fill();
      ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const [l1, l2] = String(P.site || 'PROJECT|SITE').split('|');
      H.fitText(ctx, l1, 'display', 34, 20, 176); ctx.fillText(l1, 0, -262);
      H.fitText(ctx, l2 || '', 'display', 30, 18, 176); ctx.fillText(l2 || '', 0, -226);
      ctx.font = H.font('ui', 20); ctx.fillStyle = '#58618a'; ctx.fillText(P.siteSub || 'Location', 0, -188);
      ctx.restore();
    }
    // crews walk off left in stages
    const crew = [{ x: 330, z: 0, sk: 1 }, { x: 520, z: 1, sk: 3, hat: '#ffffff' }, { x: 690, z: 2, sk: 2 }];
    crew.forEach((c, i) => {
      const tw = tStage + c.z * 0.6 + 0.35, w = Math.max(0, t - tw);
      const x = c.x - w * 120;
      if (x < -120) return;
      worker(x, GY + 30, 1.05, { pose: 'stand', mood: w > 0 ? 'worried' : 'neutral', flip: w > 0, walk: w > 0 ? w : undefined, seed: 3 + i, skin: c.sk, hat: c.hat });
    });
    barrier(730, GY + 20, 1, P.sign || 'WORK PAUSED');
    // stage badges
    [0, 1, 2].forEach(i => {
      const p = pop(tStage + i * 0.6 - 0.15, 0.35);
      if (p <= 0) return;
      const x = 270 + i * 200, y = 680;
      ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.05, p), Math.min(1.05, p));
      ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('display', 34); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), 0, 2);
      ctx.restore();
    });
    const sp = pop(tStage - 0.2);
    if (sp > 0) K.drawLabel(ctx, 470, 640, sp, { text: P.stageText || 'Pausing in stages', size: 26 });
    // name pill + statement card (leave when the money gauge comes)
    const gone = ph(tMoney - 0.2, tMoney + 0.1);
    const np = pop(tName);
    if (np > 0 && gone < 1) { ctx.globalAlpha = 1 - gone; K.drawLabel(ctx, 487, 470, np, { text: P.name || 'Builder', size: 30, accent: true }); ctx.globalAlpha = 1; }
    const quote = P.quote == null ? '"Statement goes here"' : String(P.quote);
    if (gone < 1 && quote) { ctx.globalAlpha = 1 - gone; card(110, 490, 760, quote, { pop: pop(tQuote - 0.3, 0.45), type: tQuote - 0.1, size: 40, by: P.by == null ? '— Company statement' : P.by }); ctx.globalAlpha = 1; }
    // financing gauge
    const mp = pop(tMoney - 0.1, 0.45);
    if (mp > 0) {
      ctx.save(); ctx.translate(487, 520); const s = Math.min(1.04, 0.7 + 0.3 * mp); ctx.scale(s, s); ctx.globalAlpha = clamp(mp * 2);
      roundRect(ctx, -330, -70, 660, 140, 26); ctx.fillStyle = 'rgba(12,14,26,0.93)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke();
      ctx.font = H.font('ui', 26); ctx.letterSpacing = '2px'; ctx.fillStyle = '#c9cfe6'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.moneyLabel || 'PROJECT FINANCING', -300, -34); ctx.letterSpacing = '0px';
      roundRect(ctx, -300, 0, 480, 40, 20); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
      const fill = 0.18 + 0.03 * Math.sin(t * 2);
      roundRect(ctx, -300, 0, 480 * fill, 40, 20); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('display', 64); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText('?', 250, 8 + Math.sin(t * 4) * 3);
      ctx.restore();
    }
  } else if (mode === 'money') {
    const tCoin = cue(P.coinCue, 0.15), tCount = cue(P.countCue, 0.4), tChip = cue(P.chipCue, 0.7);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    sky(0); ground(0);
    // payer tower (generic) left, smaller site right
    K.drawBuilding(ctx, 200, GY - 40, 0.72, { t, color: '#5b6aa8', floors: 8, lit: 0.8 });
    K.drawLabel(ctx, 200, GY - 40 - 0.72 * 412 - 22, pop(0.1), { text: P.payer || 'Customer', size: 28 });
    crane(870, GY - 40, 690, 0.5, 0.02 * Math.sin(t * 1.2), 0.62);
    hall(690, GY - 40, 0.6, [0.25, 0.25, 0.1]);
    barrier(690, GY + 30, 1, P.sign || 'WORK PAUSED');
    K.drawLabel(ctx, 690, GY - 40 - 0.6 * 380 - 10, pop(0.2), { text: P.siteLabel || 'The site', size: 26 });
    coinArc(260, GY - 330, 640, GY - 220, 140, tCoin, 6, 0.28);
    // amount panel
    const cp = pop(tCount - 0.3, 0.45);
    if (cp > 0) {
      ctx.save(); ctx.translate(487, 520); const s = Math.min(1.04, 0.7 + 0.3 * cp); ctx.scale(s, s); ctx.globalAlpha = clamp(cp * 2);
      roundRect(ctx, -380, -90, 760, 190, 28); ctx.fillStyle = 'rgba(12,14,26,0.93)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke();
      ctx.font = H.font('ui', 26); ctx.letterSpacing = '2px'; ctx.fillStyle = '#c9cfe6'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(P.amountHead || 'UP TO', 0, -54); ctx.letterSpacing = '0px';
      const v = K.countUp(Math.max(0, Number(P.amount) || 10), t, tCount, 1.0, 0);
      const amt = (P.prefix == null ? '$' : P.prefix) + v + (P.suffix == null ? ' BILLION' : P.suffix);
      H.fitText(ctx, amt, 'display', 96, 40, 700); ctx.fillStyle = ACC; ctx.fillText(amt, 0, 18);
      const sub = P.amountSub == null ? 'Placeholder amount' : String(P.amountSub);
      H.fitText(ctx, sub, 'ui', 26, 18, 700); ctx.fillStyle = '#c9cfe6'; ctx.fillText(sub, 0, 76);
      ctx.restore();
    }
    // flatbed with chip crates rolls in and waits
    const cpIn = ph(tChip - 0.2, tChip + 1.0, easeOutCubic);
    if (cpIn > 0) {
      const x = lerp(-260, 400, cpIn), y = GY + 50;
      ctx.save(); ctx.translate(x, y);
      K.shadow(ctx, 0, 0, 300);
      roundRect(ctx, -150, -60, 230, 26, 6); ctx.fillStyle = '#3b4060'; ctx.fill();
      roundRect(ctx, 80, -110, 80, 76, 10); ctx.fillStyle = '#e8eefc'; ctx.fill(); ctx.fillStyle = '#7fb4ff'; ctx.fillRect(110, -100, 40, 28);
      for (const wx of [-110, -20, 120]) { ctx.beginPath(); ctx.arc(wx, -24, 22, 0, TAU); ctx.fillStyle = '#141829'; ctx.fill(); ctx.beginPath(); ctx.arc(wx, -24, 9, 0, TAU); ctx.fillStyle = '#8a90a8'; ctx.fill(); }
      for (let i = 0; i < 3; i++) {
        roundRect(ctx, -144 + i * 74, -132, 66, 70, 6); ctx.fillStyle = '#8a6a44'; ctx.fill();
        ctx.fillStyle = '#2a2f4a'; roundRect(ctx, -132 + i * 74, -118, 42, 42, 4); ctx.fill();
        ctx.strokeStyle = ACC; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-128 + i * 74 + k * 10, -122); ctx.lineTo(-128 + i * 74 + k * 10, -72); ctx.stroke(); }
      }
      ctx.restore();
      const lp = pop(tChip + 0.6, 0.4);
      if (lp > 0) K.drawLabel(ctx, x - 30, y - 150, lp, { text: P.chips || 'Chips', size: 26, dot: true });
      const qp = pop(tChip + 1.2, 0.4);
      if (qp > 0) { ctx.save(); ctx.globalAlpha = clamp(qp); ctx.font = H.font('display', 60); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText('?', x + 150, y - 150 + Math.sin(t * 4) * 4); ctx.restore(); }
    }
  } else if (mode === 'warning') {
    const tDoc = cue(P.docCue, 0.1), tStamp = cue(P.stampCue, 0.25), tMarket = cue(P.marketCue, 0.45);
    const tNv = cue(P.nvCue, 0.62), tQ = cue(P.quoteCue, 0.75);
    const shift = ph(tNv - 0.4, tNv + 0.4);   // the document moves aside for the second tower + quote
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    sky(1); ground(1);
    crane(860, GY - 60, 640, 0.45, 0, 0.8);
    hall(560, GY - 60, 0.85, [0.12, 0.08, 0]);
    // easel + financing sheet
    const dp = pop(tDoc - 0.4, 0.45);
    const dx = lerp(300, 200, shift), ds = lerp(1.6, 1.1, shift);
    if (dp > 0) {
      ctx.save(); ctx.translate(dx, GY + 30); ctx.scale(Math.min(1.04, dp), Math.min(1.04, dp));
      ctx.strokeStyle = '#6a5440'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(0, -380 * ds / 1.6); ctx.lineTo(70, 0); ctx.stroke();
      ctx.restore();
      K.drawDocument(ctx, dx, GY - 50, ds * Math.min(1.04, dp), { title: P.doc || 'FINANCING', lines: 5 });
      const st = clamp((t - tStamp) / 0.5);
      if (t > tStamp) K.drawStamp(ctx, dx, GY - 50 - 90 * ds, 0.62 * ds / 1.6 + 0.25, { kind: 'cross', text: P.stamp || 'NOT SECURED', land: st });
    }
    const mk = pop(tMarket - 0.1, 0.4);
    if (mk > 0 && t < tQ) K.drawLabel(ctx, 487, 470, mk * (1 - ph(tQ - 0.5, tQ - 0.2)), { text: P.market || 'Needs more time', size: 28 });
    // second tower: the chip maker, plain text name, neutral colour
    const nvp = ph(tNv - 0.2, tNv + 0.5, easeOutCubic);
    if (nvp > 0) {
      ctx.save(); ctx.globalAlpha = clamp(nvp * 1.5);
      K.drawBuilding(ctx, 770, GY + 30 + (1 - nvp) * 80, 0.78, { t, color: '#6a6f8e', floors: 6, lit: 0.6 });
      ctx.restore();
      K.drawLabel(ctx, 770, GY + 30 - 0.78 * 324 - 26, pop(tNv, 0.35), { text: P.warner || 'Supplier', size: 28 });
    }
    const wq = P.warnQuote == null ? '"Placeholder warning quote"' : String(P.warnQuote);
    if (wq) card(130, 445, 740, wq, { pop: pop(tQ - 0.3, 0.45), type: tQ - 0.1, size: 40, dark: true, head: P.warnHead || 'WARNING ABOUT PARTNERS', by: P.warnBy == null ? '— Source' : P.warnBy });
  } else if (mode === 'why') {
    const tPhone = cue(P.phoneCue, 0.15), tWire = cue(P.wireCue, 0.3), tQuiet = cue(P.quietCue, 0.85);
    const dark = ph(tQuiet - 0.6, tQuiet + 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 500, y: 740 }]);
    sky(0); ground(0);
    crane(890, GY - 110, 700, 0.5, 0, 0.55);
    hall(650, GY - 110, 0.62, [0.9 * (1 - dark), 0.9 * (1 - dark), 0.6 * (1 - dark)], { sign: P.siteSign || 'AI DATA CENTER' });
    // dotted wire from phone to the hall with pulses
    const wp = ph(tWire - 0.3, tWire + 0.6);
    const pts = K.bezier(300, 830, 380, 700, 520, 700, 560, GY - 170, 40);
    if (wp > 0) {
      ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 30 * (1 - dark); ctx.strokeStyle = rgba(ACC, 0.8); ctx.lineWidth = 4;
      K.pathDraw(ctx, pts, wp); ctx.restore();
      if (wp >= 1) for (let i = 0; i < 3; i++) {
        const u = ((t * 0.45 + i / 3) % 1); const p = K.pathPoint(pts, u);
        K.glow(ctx, p[0], p[1], 26, ACC, 0.8 * (1 - dark)); ctx.fillStyle = rgba(ACC, 1 - dark); ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, TAU); ctx.fill();
      }
    }
    // the person with a phone (foreground)
    K.drawPerson(ctx, 250, GY + 20, 1.7, { t, pose: 'phone', mood: dark > 0.5 ? 'worried' : 'happy', skin: 2, hair: 1, hairStyle: 'curly', shirt: 2, look: 0.6 });
    const bp = pop(tPhone - 0.1, 0.35);
    if (bp > 0) K.drawSpeechBubble(ctx, 330, 720, 1, { text: P.bubble || 'Ask me anything', size: 28, maxW: 300, tail: 'left', pop: bp });
    const lp = pop(tWire, 0.4);
    if (lp > 0 && dark < 0.5) { ctx.globalAlpha = 1 - dark * 2; K.drawLabel(ctx, 487, 480, lp, { text: P.wireText || 'Every answer runs in a building', size: 30 }); ctx.globalAlpha = 1; }
    const qp = pop(tQuiet - 0.2, 0.4);
    if (qp > 0) K.drawLabel(ctx, 487, 480, qp, { text: P.quietText || 'A real site, going quiet', size: 30, accent: true });
  } else if (mode === 'caveat') {
    const tTemp = cue(P.tempCue, 0.12), tCal = cue(P.calCue, 0.45), tSell = cue(P.sellCue, 0.85);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    sky(2); ground(2);
    crane(830, GY - 60, 560, 0.45, 0.01 * Math.sin(t), 1);
    hall(470, GY - 60, 1, [0, 0.55, 0]);
    // safety crew stays
    worker(440, GY - 10, 0.95, { pose: 'stand', mood: 'neutral', seed: 8, skin: 0 });
    worker(590, GY - 10, 0.95, { pose: 'point', mood: 'neutral', flip: true, seed: 9, skin: 4, hat: '#ffffff' });
    barrier(780, GY + 30, 1, P.sign || 'WORK PAUSED', P.temp || 'TEMPORARY', pop(tTemp, 0.4));
    // calendar page
    const cp = pop(tCal - 0.3, 0.45);
    if (cp > 0) {
      ctx.save(); ctx.translate(487, 560); const s = Math.min(1.04, 0.7 + 0.3 * cp); ctx.scale(s, s); ctx.globalAlpha = clamp(cp * 2);
      roundRect(ctx, -190, -110, 380, 220, 22); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      ctx.save(); roundRect(ctx, -190, -110, 380, 60, 22); ctx.clip(); ctx.fillStyle = RED; ctx.fillRect(-190, -110, 380, 60); ctx.restore();
      for (const rx of [-120, 120]) { roundRect(ctx, rx - 8, -128, 16, 36, 8); ctx.fillStyle = '#c9cfe6'; ctx.fill(); }
      ctx.font = H.font('ui', 24); ctx.letterSpacing = '2px'; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(P.calHead || 'FINANCING TARGET', 0, -78); ctx.letterSpacing = '0px';
      H.fitText(ctx, String(P.cal || 'Q? 20XX'), 'display', 76, 36, 340); ctx.fillStyle = '#141829'; ctx.fillText(String(P.cal || 'Q? 20XX'), 0, 8);
      H.fitText(ctx, String(P.calSub || 'Target date'), 'ui', 24, 16, 340); ctx.fillStyle = '#58618a'; ctx.fillText(String(P.calSub || 'Target date'), 0, 72);
      ctx.restore();
    }
    // for-sale board crossed out
    const sp = pop(tSell - 0.4, 0.45);
    if (sp > 0) {
      ctx.save(); ctx.translate(235, GY + 30); const s = Math.min(1.05, sp); ctx.scale(s, s);
      ctx.fillStyle = '#5a4a3a'; ctx.fillRect(-6, -200, 12, 200);
      roundRect(ctx, -100, -300, 200, 110, 12); ctx.fillStyle = '#e9eef9'; ctx.fill();
      ctx.font = H.font('display', 40); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.saleText || 'FOR SALE', 0, -245);
      const xk = clamp((t - tSell) / 0.35);
      if (xk > 0) {
        ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-90, -290); ctx.lineTo(-90 + 180 * Math.min(1, xk * 2), -290 + 100 * Math.min(1, xk * 2)); ctx.stroke();
        if (xk > 0.5) { const k = (xk - 0.5) * 2; ctx.beginPath(); ctx.moveTo(90, -290); ctx.lineTo(90 - 180 * k, -290 + 100 * k); ctx.stroke(); }
      }
      ctx.restore();
      const lp = pop(tSell + 0.2, 0.4);
      if (lp > 0) K.drawLabel(ctx, 290, GY - 300, lp, { text: P.sellText || 'Not for sale', size: 26, accent: true });
    }
  }
  ctx.restore();
}
