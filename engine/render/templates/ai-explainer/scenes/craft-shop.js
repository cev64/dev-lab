// Scene "craft-shop" (full frame, one beat per mode; promoted to the library from the 2026-12-07 "online sellers close
// their shops over a marketplace's AI terms" explainer). Small handmade-goods shop fronts on a dusk street, drawn as
// generic cartoon shops with TEXT signs (no logos, no real shop names); sellers are kit cartoons. The marketplace is
// only ever named in text params.
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or numbers (scene seconds); without
// them, fractions of the beat. Defaults are generic placeholders ("SHOP", "SHOP A/B", "10,000 sales", "X years",
// "DATE", "1,000,000"); pass the story's names, counts and dates exactly. Pills slide to stay inside x 135-840; sign
// text is fitted inside it (the street's two outer shops keep blank sign plates).
//  hook     (cold open, ~3.5 s) one big shop (`sign`): at frame 0 its shutter is already rolling down and the seller walks
//           out with a box; a sales card (`big`, with `years` as its label) sits above; `stamp` (CLOSED) lands ~1.2 s.
//  shops    two shops side by side (`shops` [{sign, years, sales}]); intro pill `intro` (introCue); on each shop's cue
//           (`cues` [2]) its card pops (the leading number of `sales` counts up), the shutter rolls down, the seller
//           walks off with a box, the OPEN tag flips to CLOSED.
//  license  a maker's workbench (seller + handmade items) and a robot; a big `doc` sheet in the middle + `docLabel`;
//           pills `tags` [{text, cue}] (<= 2, e.g. PERPETUAL / ROYALTY-FREE) pop beside it; on trainCue item tiles
//           stream from the bench into the robot (it learns, eyes glow) + `train` pill; on copyCue a copy of a card
//           next to the robot is crossed (`nope`); on dateCue a calendar pill (`dateHead` + `date`) drops at the top.
//  street   caveat: a row of five shop fronts (`signs` [5]), two already shuttered; big `ask` card with a pulsing "?"
//           (askCue); `none` line typed under it (noneCue); counter card `count` / `countLabel` (countCue). Ends settled.
// Fits: online sellers / creators leaving a platform, shops closing, "your work licensed to train AI" stories.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const RED = '#ff5a5f';
  const mode = P.mode || 'hook';
  const cue = (v, frac) => {
    if (typeof v === 'number') return v;
    if (typeof v === 'string' && v) { const [w, n] = v.split('#'); const s = info.timeOf(w, n ? parseInt(n, 10) : 0); if (s != null) return s; }
    return D * frac;
  };
  const GY = 1010;
  // kit pills, slid to stay inside x 135-840 (width as kit.drawLabel measures it)
  const pill = (x, y, k, o) => {
    if (k <= 0.02) return;
    const size = o.size || 24;
    ctx.save(); ctx.font = H.font('ui', size); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(o.text || '')).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
    K.drawLabel(ctx, keepX(x, w), y, Math.min(1.1, k), o);
  };
  const keepX = (x, w) => (w >= 705 ? 487 : clamp(x, 135 + w / 2, 840 - w / 2));

  // ---------- helpers ----------
  const AWN = ['#e86a6a', '#f2c86b', '#6fb7e8', '#9b7be0', '#5fcf9a'];
  function shop(x0, x1, top, o) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    // body
    roundRect(ctx, x0, top, w, GY - top, 12); ctx.fillStyle = o.body || '#3a4676'; ctx.fill();
    ctx.fillStyle = rgba('#000000', 0.18); ctx.fillRect(x0, GY - 24, w, 24);
    // awning (scalloped stripes)
    const ay = top + 70, aw = w + 24, ax = x0 - 12, stripes = Math.max(4, Math.round(w / 60));
    for (let i = 0; i < stripes; i++) {
      const sx = ax + (aw / stripes) * i;
      ctx.fillStyle = i % 2 ? '#f4f1e8' : (o.awning || AWN[0]);
      ctx.fillRect(sx, ay, aw / stripes + 1, 46);
      ctx.beginPath(); ctx.arc(sx + aw / stripes / 2, ay + 46, aw / stripes / 2, 0, Math.PI); ctx.fill();
    }
    // sign plate (text only)
    roundRect(ctx, x0 + 18, top + 12, w - 36, 52, 10); ctx.fillStyle = '#121528'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.6); ctx.stroke();
    const room = Math.min(w - 60, 2 * Math.min(cx - 135, 840 - cx));
    if (o.sign !== '' && room >= 90) {
      const sf = H.fitText(ctx, String(o.sign || 'SHOP'), 'display', o.signSize || 34, 16, room);
      ctx.font = sf.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f4f1e8';
      ctx.fillText(sf.text, cx, top + 40);
    }
    // window (left) with goods + door (right)
    const wy0 = ay + 80, doorW = Math.min(120, w * 0.32);
    const wx0 = x0 + 20, wx1 = x1 - doorW - 40;
    const lit = o.lit == null ? 1 : o.lit;
    roundRect(ctx, wx0, wy0, wx1 - wx0, GY - 60 - wy0, 8); ctx.fillStyle = '#1b2140'; ctx.fill();
    ctx.fillStyle = rgba('#ffe7a8', 0.38 * lit); ctx.fillRect(wx0 + 6, wy0 + 6, wx1 - wx0 - 12, GY - 72 - wy0);
    // goods: little cards / notebooks on a shelf
    const n = Math.max(2, Math.floor((wx1 - wx0 - 20) / 44));
    ctx.fillStyle = '#c9b48a'; ctx.fillRect(wx0 + 8, GY - 110, wx1 - wx0 - 16, 6);
    for (let i = 0; i < n; i++) {
      const gx = wx0 + 16 + i * ((wx1 - wx0 - 32) / n), gw = 30;
      ctx.save(); ctx.translate(gx + gw / 2, GY - 110); ctx.rotate((H.hash(i, o.seed || 1) - 0.5) * 0.2);
      roundRect(ctx, -gw / 2, -44, gw, 44, 4); ctx.fillStyle = AWN[(i + (o.seed || 0)) % 5]; ctx.fill();
      ctx.fillStyle = rgba('#ffffff', 0.7); ctx.fillRect(-gw / 2 + 6, -34, gw - 12, 4); ctx.fillRect(-gw / 2 + 6, -24, gw - 16, 4);
      ctx.restore();
    }
    // door + rolling shutter
    const dx0 = x1 - doorW - 20, dx1 = x1 - 20, dy0 = wy0 - 10;
    ctx.fillStyle = rgba('#ffeec2', 0.25 + 0.65 * lit); ctx.fillRect(dx0, dy0, dx1 - dx0, GY - dy0);
    const sh = clamp(o.shut || 0);
    // shutter covers window + door
    const sx0 = x0 + 12, sx1 = x1 - 12, sTop = wy0 - 16, sy = sTop + (GY - sTop) * sh;
    if (sh > 0) {
      ctx.fillStyle = '#8b93ad'; ctx.fillRect(sx0, sTop, sx1 - sx0, sy - sTop);
      ctx.strokeStyle = '#6c7592'; ctx.lineWidth = 3;
      for (let y = sTop + 14; y < sy; y += 16) { ctx.beginPath(); ctx.moveTo(sx0, y); ctx.lineTo(sx1, y); ctx.stroke(); }
      roundRect(ctx, sx0, sy - 12, sx1 - sx0, 14, 4); ctx.fillStyle = '#5d6582'; ctx.fill();
    }
    roundRect(ctx, sx0 - 8, sTop - 18, sx1 - sx0 + 16, 22, 10); ctx.fillStyle = '#4b5470'; ctx.fill();
    // hanging tag OPEN -> CLOSED (flip)
    if (o.tag != null) {
      const f = clamp(o.tag), sw = Math.cos(f * Math.PI);
      const tx = cx, ty = sTop + 8 + (sh > 0.5 ? (sy - sTop) * 0.5 : 0);
      ctx.save(); ctx.translate(tx, Math.min(ty, GY - 150)); ctx.rotate(Math.sin(t * 2.2 + (o.seed || 0)) * 0.05 * (1 - f * 0.5));
      ctx.strokeStyle = '#2a2f4a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(0, -24); ctx.lineTo(30, 0); ctx.stroke();
      ctx.scale(Math.max(0.05, Math.abs(sw)), 1);
      roundRect(ctx, -78, 0, 156, 52, 10); ctx.fillStyle = sw >= 0 ? '#5fcf9a' : RED; ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tg = H.fitText(ctx, sw >= 0 ? (P.openTag || 'OPEN') : (P.closedTag || 'CLOSED'), 'display', 28, 16, 140); ctx.font = tg.font;
      ctx.fillText(tg.text, 0, 28);
      ctx.restore();
    }
    return { cx, door: (dx0 + dx1) / 2 };
  }
  function box(x, y, s) { // a cardboard box held at chest height, centre (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -46, -34, 92, 68, 6); ctx.fillStyle = '#c99a5b'; ctx.fill();
    ctx.fillStyle = '#b9884c'; ctx.fillRect(-46, -34, 92, 14);
    ctx.fillStyle = rgba('#ffffff', 0.5); ctx.fillRect(-10, -34, 20, 68);
    ctx.restore();
  }
  function seller(x, s, o) { // a kit person carrying a box
    K.drawPerson(ctx, x, GY + 20, s, { t, pose: 'stand', walk: o.walk, mood: o.mood || 'worried', skin: o.skin, hair: o.hair, shirt: o.shirt, hairStyle: o.hairStyle, flip: o.flip, seed: o.seed, look: o.look });
    box(x + (o.flip ? -6 : 6) * s, GY + 20 - 128 * s, s);
  }
  function card(x, y, k, o) { // stats card: big value + label (+ small line)
    if (k <= 0.02) return;
    const W = o.w || 360, Hh = o.h || 150;
    x = keepX(x, W);
    ctx.save(); ctx.translate(x, y); const s = Math.min(1.05, k); ctx.scale(s, s);
    roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.85); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const bf = H.fitText(ctx, String(o.big), 'display', o.bigSize || 64, 30, W - 40);
    ctx.font = bf.font; ctx.fillStyle = ACC; ctx.fillText(bf.text, 0, -Hh / 2 + (o.bigSize || 64) * 0.62 + 14);
    const lf = H.fitText(ctx, String(o.label || '').toUpperCase(), 'ui', o.labelSize || 26, 18, W - 40);
    ctx.font = lf.font; ctx.fillStyle = '#ffffff'; ctx.fillText(lf.text, 0, Hh / 2 - 30);
    ctx.restore();
  }
  function countText(str, k) { // count up the leading number in str ("67,000 sales" / "5.8M")
    const m = String(str).match(/^([~]?)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!m) return str;
    const raw = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, v = raw * clamp(k);
    const num = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
    return m[1] + num + m[3];
  }

  // ---------- modes ----------
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 735 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: GY });
    ctx.fillStyle = 'rgba(6,8,20,0.18)'; ctx.fillRect(-200, -200, 1500, 2400);
    K.shadow(ctx, 487, GY, 760);
    const shut = lerp(0.3, 1, smooth(clamp(t / 1.6)));
    shop(160, 815, 600, { sign: P.sign || 'SHOP', shut, lit: 1 - 0.8 * smooth(t / 1.8), tag: smooth((t - 0.35) / 0.4), seed: 2, awning: '#e86a6a' });
    // seller walks out to the left with a box
    const wx = lerp(640, 250, smooth(clamp(t / 2.6)));
    seller(wx, 1.15, { walk: t < 2.6 ? t : null, flip: true, mood: 'worried', skin: 1, hair: 2, shirt: 1, hairStyle: 'bun', seed: 4, look: -0.3 });
    // sales card + years pill (already up at frame 0)
    card(487, 490, 1, { big: P.big || '10,000 sales', label: P.years || 'X years', w: 440, h: 150, bigSize: 62 });
    const land = clamp((t - 1.15) / 0.5);
    if (land > 0) K.drawStamp(ctx, 655, 840, 0.95, { kind: 'cross', text: P.stamp || 'CLOSED', land });
  } else if (mode === 'shops') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: GY });
    ctx.fillStyle = 'rgba(6,8,20,0.18)'; ctx.fillRect(-200, -200, 1500, 2400);
    const shops = P.shops || [{ sign: 'SHOP A', years: 'X years', sales: '10,000 sales' }, { sign: 'SHOP B', years: 'Y years', sales: '5,000 sales' }];
    const cues = P.cues || [];
    const intro = cue(P.introCue, 0.04) - 0.2;
    pill(487, 445, K.popIn(t, intro, 0.4), { text: P.intro || 'Longtime sellers', size: 30, dot: true });
    const X = [[85, 470], [505, 890]];
    shops.slice(0, 2).forEach((s, i) => {
      const c = cue(cues[i], 0.2 + i * 0.4) - 0.25;
      const shut = smooth(clamp((t - c - 0.3) / 1.2));
      K.shadow(ctx, (X[i][0] + X[i][1]) / 2, GY, 400);
      const sp = shop(X[i][0], X[i][1], 690, { sign: s.sign, shut, lit: 1 - 0.8 * shut, tag: smooth((t - c - 1.2) / 0.4), seed: i * 3 + 1, awning: AWN[i ? 2 : 0], signSize: 30 });
      // info card above the shop
      const k = K.popIn(t, c, 0.45);
      card(sp.cx, 555, k, { big: countText(s.sales, smooth((t - c) / 1.0)), label: s.years, w: 340, h: 140, bigSize: 52 });
      // seller walks off with a box (left shop -> left; right shop -> right)
      const wk = clamp((t - c - 0.5) / 2.4);
      const sx = i ? lerp(sp.door, 960, smooth(wk)) : lerp(sp.door, 30, smooth(wk));
      if (wk < 0.999) seller(sx, 0.95, { walk: wk > 0 && wk < 1 ? t : null, flip: !i, mood: 'worried', skin: i ? 3 : 1, hair: i ? 0 : 2, shirt: i ? 4 : 1, hairStyle: i ? 'short' : 'bun', seed: 4 + i, look: 0 });
    });
  } else if (mode === 'license') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
    ctx.fillStyle = 'rgba(6,8,20,0.25)'; ctx.fillRect(-200, -200, 1500, 2400);
    const tags = P.tags || [{ text: 'PERPETUAL' }, { text: 'ROYALTY-FREE' }];
    const tTrain = cue(P.trainCue, 0.45) - 0.2, tCopy = cue(P.copyCue, 0.7) - 0.25, tDate = cue(P.dateCue, 0.86) - 0.3;
    // the big license sheet (centre top)
    const dk = K.popIn(t, 0.05, 0.5);
    if (dk > 0) {
      ctx.save(); ctx.translate(487, 690); ctx.scale(Math.min(1.04, dk), Math.min(1.04, dk));
      K.drawDocument(ctx, 0, 30, 1.25, { lines: 5, title: P.doc || 'LICENSE', seal: true });
      ctx.restore();
    }
    pill(487, 785, K.popIn(t, 0.3, 0.4), { text: P.docLabel || 'License to your work', size: 26 });
    tags.slice(0, 2).forEach((g, i) => {
      const k = K.popIn(t, cue(g.cue, 0.12 + i * 0.12) - 0.2, 0.45);
      pill(i ? 765 : 210, 560 + i * 0, k, { text: g.text, size: 28, accent: true });
    });
    // workbench + seller (left)
    K.drawDesk(ctx, 260, GY + 10, 1.05);
    K.drawPerson(ctx, 140, GY + 10, 1.15, { t, pose: 'stand', mood: t > tTrain ? 'worried' : 'neutral', skin: 1, hair: 2, shirt: 1, hairStyle: 'bun', seed: 4, look: 0.6 });
    const items = [[230, '#e86a6a'], [290, '#6fb7e8'], [350, '#f2c86b']];
    items.forEach(([x, c], i) => { roundRect(ctx, x - 22, GY - 150, 44, 56, 5); ctx.fillStyle = c; ctx.fill(); ctx.fillStyle = rgba('#ffffff', 0.7); ctx.fillRect(x - 14, GY - 138, 28, 4); ctx.fillRect(x - 14, GY - 128, 20, 4); void i; });
    K.props.mug(ctx, 395, GY - 94, 0.8, t);
    // robot (right), learning
    const learn = clamp((t - tTrain) / 0.6);
    K.drawRobot(ctx, 770, GY + 10, 1.25, { t, state: learn > 0 ? 'thinking' : 'idle', seed: 3 });
    if (learn > 0) K.glow(ctx, 770, GY - 230, 140, ACC, 0.25 * learn);
    // stream of tiles bench -> robot
    for (let i = 0; i < 10; i++) {
      const st = tTrain + i * 0.32, u = (t - st) / 1.1;
      if (u <= 0 || u >= 1) continue;
      const p = K.pathPoint(K.bezier(290, GY - 160, 420, 720, 640, 720, 760, GY - 230, 24), smooth(u));
      ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(u * 1.2); ctx.globalAlpha = Math.min(1, (1 - u) * 3);
      roundRect(ctx, -20, -26, 40, 52, 5); ctx.fillStyle = AWN[i % 5]; ctx.fill();
      ctx.restore();
    }
    pill(770, 690, K.popIn(t, tTrain + 0.2, 0.4), { text: P.train || 'Can still train AI', size: 26 });
    // copycat: a copy of a card next to the robot, crossed
    const ck = K.popIn(t, tCopy, 0.45);
    if (ck > 0) {
      ctx.save(); ctx.translate(560, 900); ctx.scale(Math.min(1.05, ck), Math.min(1.05, ck));
      roundRect(ctx, -34, -44, 68, 88, 6); ctx.fillStyle = '#e86a6a'; ctx.fill();
      ctx.fillStyle = rgba('#ffffff', 0.7); ctx.fillRect(-22, -30, 44, 5); ctx.fillRect(-22, -18, 30, 5);
      const x = clamp((t - tCopy - 0.35) / 0.35);
      ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-46, -54); ctx.lineTo(-46 + 92 * x, -54 + 108 * x); ctx.stroke();
      if (x > 0.5) { const y = clamp((x - 0.5) * 2); ctx.beginPath(); ctx.moveTo(46, -54); ctx.lineTo(46 - 92 * y, -54 + 108 * y); ctx.stroke(); }
      ctx.restore();
      pill(560, 990, K.popIn(t, tCopy + 0.4, 0.4), { text: P.nope || 'Not for copycats', size: 24 });
    }
    // calendar card
    const ek = K.popIn(t, tDate, 0.5);
    if (ek > 0) {
      const drop = (1 - smooth((t - tDate) / 0.4)) * -120;
      ctx.save(); ctx.translate(487, 440 + drop); ctx.scale(Math.min(1.04, ek), Math.min(1.04, ek));
      roundRect(ctx, -210, -40, 420, 80, 40); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('display', 34); ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const f = H.fitText(ctx, (P.dateHead || 'Starts') + ' ' + (P.date || 'DATE'), 'display', 34, 20, 380);
      ctx.font = f.font; ctx.fillText(f.text, 0, 2);
      ctx.restore();
    }
  } else { // street
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 735 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: GY });
    ctx.fillStyle = 'rgba(6,8,20,0.22)'; ctx.fillRect(-200, -200, 1500, 2400);
    const shutI = [1, 3];
    for (let i = 0; i < 5; i++) {
      const x0 = 70 + i * 170, closed = shutI.includes(i);
      shop(x0, x0 + 158, 722, { sign: (P.signs || ['CARDS', 'PRINTS', 'CANDLES', 'STICKERS', 'MUGS'])[i] || 'SHOP', shut: closed ? 1 : 0, lit: closed ? 0.1 : 1, seed: i, awning: AWN[i], signSize: 22 });
    }
    // two shoppers walk by
    const w1 = ((t * 60) % 1300) - 150;
    K.drawPerson(ctx, w1, GY + 30, 0.9, { t, pose: 'stand', walk: t, mood: 'neutral', skin: 2, hair: 1, shirt: 2, hairStyle: 'long', seed: 8 });
    const tAsk = cue(P.askCue, 0.05) - 0.2, tNone = cue(P.noneCue, 0.35) - 0.2, tCount = cue(P.countCue, 0.62) - 0.25;
    const ak = K.popIn(t, tAsk, 0.5);
    if (ak > 0) {
      ctx.save(); ctx.translate(487, 492); ctx.scale(Math.min(1.04, ak), Math.min(1.04, ak));
      roundRect(ctx, -340, -82, 680, 164, 26); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.85); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const f = H.fitText(ctx, String(P.ask || 'Sellers who left').toUpperCase(), 'display', 40, 22, 430);
      ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, -80, -26);
      const nk = smooth((t - tNone) / 0.4);
      if (nk > 0) {
        const nf = H.fitText(ctx, String(P.none || 'No number given'), 'ui', 28, 18, 430);
        ctx.globalAlpha = nk; ctx.font = nf.font; ctx.fillStyle = ACC; ctx.fillText(K.typewriter(nf.text, t, 30, tNone), -80, 34); ctx.globalAlpha = 1;
      }
      const pz = 1 + 0.08 * Math.sin(t * 4);
      ctx.save(); ctx.translate(250, 6); ctx.scale(pz, pz); ctx.font = H.font('display', 130); ctx.fillStyle = ACC; ctx.fillText('?', 0, 0); ctx.restore();
      ctx.restore();
    }
    const ck = K.popIn(t, tCount, 0.5);
    card(487, 645, ck, { big: countText(P.count || '1,000,000', smooth((t - tCount) / 1.1)), label: P.countLabel || 'sellers', w: 560, h: 122, bigSize: 50, labelSize: 24 });
  }
  void lerp; void rgba;
}
