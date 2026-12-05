// Scene "chat-sale" (full frame, one beat per mode; promoted to the library from the 2026-12-05 "a chatbot app's
// platform and chats sold in bankruptcy" explainer). A bankrupt app's platform, chat histories included, is sold at auction. Generic
// cartoon people only (auctioneer, bidder, officials, a lawyer); companies are plain text pills, never logos.
// Fits: bankruptcy auctions of an app or its user data, "who gets your data when a company is sold", data transfers
// with carve-outs (e.g. kids' accounts excluded), objections to a sale, a court that still has to approve it.
// Modes:
//  hook      cold open: the gavel is already swinging at frame 0, slams by a crate of chat bubbles, `stamp` lands on it,
//            bubbles jump, `tag` pill. params: crate, stamp, tag
//  bid       auction hall: auctioneer at a lectern, crate (`crate`, default CHATS) on a pedestal (`seller` pill), bidder
//            raises a paddle (`paddle` number) on wonCue, `date` pill, `buyer` pill, price card counts to
//            prefix+amount+suffix with `sub` (`decimals` for e.g. 1.5).
//            params: date, seller, buyer, amount, prefix, suffix, decimals, sub, crate, paddle, dateCue, buyerCue,
//            amountCue, wonCue
//  split     dusk street: crate `crate` gets up to 3 `items` chips [{text, cue}], rolls to the `buyer` building;
//            on otherCue a licence `doc` flies to the `other` building with `otherAmount` + `otherSub` pills.
//  transfer  conveyor from the `from` building to the `to` building: chat boxes ride across on moveCue with the
//            `moves` pill; on kidCue boxes tagged `kid` stop at a gate (robot operator), `kid`: `kidNote` pill; on
//            saysCue the `says` bubble.
//  objection officials behind a table, objection papers rain into a pile; `formed` pill (formedCue), counter to
//            `count` + `countLabel` (countCue), `accounts` pill (accountsCue); on claimCue the chain between the
//            `book` (privacy policy) and the crate (`crate`) snaps and the `claim` bubble appears.
//  court     courtroom, empty bench: a lawyer reads the policy book, on quoteCue the `quote` card + `by`; on
//            approveCue the gavel hovers and the `pending` pill shows; on dateCue the calendar card `date` + `dateLabel`.
// Defaults are generic placeholders ("USER CHATS", "SOLD", "Seller", "Buyer", "DATE", $10M, "Other", "$X", "From" /
// "To", "EXCLUDED", "Data moves", 10 objections, "Accounts", "Claim", "quote", "Pending"); pass the story's names,
// amounts, dates and verbatim / attributed wording exactly. Cue params are narration words ("word#n" = the (n+1)th
// time it is spoken) or numbers (scene seconds); without them, fractions of the beat. Ends settled.
// Pills slide to stay inside x 135-840; cards are <= 700 px wide and stay inside x 135-840.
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
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  const ease = (x) => H.easeInOutCubic(clamp(x));

  // ---------- local drawing helpers ----------
  const bubble = (x, y, s, fill, dots = '#3b4672') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -34, -26, 68, 44, 16); ctx.fillStyle = fill; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-18, 16); ctx.lineTo(-26, 32); ctx.lineTo(-4, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = dots; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(i * 15, -4, 5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  };
  // wooden crate 260x170 (bottom-centre), bubbles spilling out of the top
  const crate = (x, y, s, o = {}) => {
    const jump = o.jump || 0, n = o.bubbles == null ? 5 : o.bubbles, tt = o.t == null ? t : o.t;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 280);
    const spots = [[-80, -175, 0.95], [-20, -200, 1.1], [45, -182, 1.0], [95, -168, 0.85], [-110, -160, 0.8], [10, -165, 0.9]];
    for (let i = 0; i < Math.min(n, spots.length); i++) {
      const [bx, by, bs] = spots[i];
      const b = Math.sin(tt * 2.2 + i * 1.7) * 4 - jump * (40 + 22 * ((i * 37) % 3));
      bubble(bx, by + b, bs, i % 2 ? '#ffffff' : ACC);
    }
    roundRect(ctx, -130, -170, 260, 170, 12); ctx.fillStyle = '#a8743f'; ctx.fill();
    ctx.fillStyle = '#8a5a2c'; for (let i = 0; i < 3; i++) ctx.fillRect(-130, -170 + 18 + i * 52, 260, 8);
    ctx.fillStyle = '#7a4c22'; ctx.fillRect(-130, -170, 16, 170); ctx.fillRect(114, -170, 16, 170);
    roundRect(ctx, -132, -178, 264, 20, 8); ctx.fillStyle = '#bb8650'; ctx.fill();
    if (o.label) {
      ctx.font = H.font('bold', 30); const w = Math.min(230, ctx.measureText(o.label).width + 36);
      roundRect(ctx, -w / 2, -112, w, 50, 10); ctx.fillStyle = '#1b1f33'; ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const fl = H.fitText(ctx, o.label, 'bold', 30, 20, w - 20); ctx.font = H.font('bold', fl.size); ctx.fillText(fl.text, 0, -86);
    }
    ctx.restore();
  };
  const paddle = (x, y, s, up) => { // handle bottom at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15 + 0.15 * up); ctx.scale(s, s);
    roundRect(ctx, -6, -80, 12, 80, 5); ctx.fillStyle = '#6b4a36'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -120, 48, 0, Math.PI * 2); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = ACC; ctx.stroke();
    ctx.fillStyle = '#141829'; ctx.font = H.font('display', 44); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(P.paddle == null ? '7' : P.paddle), 0, -118);
    ctx.restore();
  };
  const pill = (x, y, p, text, o = {}) => { if (p > 0 && text) K.drawLabel(ctx, x, y, Math.min(1, p), Object.assign({ text, size: o.size || 28 }, o)); };
  // card with a big line + small line, centred at cx, top y
  const card = (cx, y, p, big, small, o = {}) => {
    if (p <= 0) return;
    const bs = o.bigSize || 96, ss = o.smallSize || 28, w = o.w || 520;
    ctx.save();
    ctx.font = H.font('display', bs); const bw = ctx.measureText(big).width;
    const cw = Math.min(700, Math.max(w, bw + 80)), ch = bs * 1.05 + (small ? ss * 1.6 : 0) + 50;
    ctx.translate(clamp(cx, 135 + cw / 2, 840 - cw / 2), Math.max(y, 165) + ch / 2); const s = Math.min(1.04, 0.7 + 0.3 * p); ctx.scale(s, s); ctx.globalAlpha = clamp(p * 2) * (1 - clamp(o.out || 0));
    roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 26); ctx.fillStyle = o.light ? '#f4f6fb' : 'rgba(12,14,26,0.92)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const size = H.fitText(ctx, big, 'display', bs, 40, cw - 50).size;
    ctx.font = H.font('display', size); ctx.fillStyle = o.light ? '#141829' : ACC;
    ctx.fillText(big, 0, -ch / 2 + 25 + size * 0.88);
    if (small) {
      const s2 = H.fitText(ctx, small, 'ui', ss, 22, cw - 50).size;
      ctx.font = H.font('ui', s2); ctx.fillStyle = o.light ? '#3b4672' : 'rgba(255,255,255,0.85)';
      ctx.fillText(small, 0, -ch / 2 + 25 + bs * 1.05 + ss * 1.1);
    }
    ctx.restore();
  };
  const hall = () => {
    K.world.room(ctx, { t, time: 'night', wall: '#2c2148', floor: '#3b2a22', window: false, lamp: false, picture: false, plant: false, floorY: 900 });
    // curtains + a pelmet
    for (const [x0, dir] of [[0, 1], [1080, -1]]) {
      for (let i = 0; i < 4; i++) { const x = x0 + dir * (i * 40); ctx.fillStyle = i % 2 ? '#7a1f35' : '#8e2740'; ctx.fillRect(Math.min(x, x + dir * 44), 260, 44, 660); }
    }
    ctx.fillStyle = '#6a1a2e'; ctx.fillRect(0, 250, 1080, 50);
    for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(30 + i * 60, 300, 30, 0, Math.PI); ctx.fillStyle = '#6a1a2e'; ctx.fill(); }
  };
  const spot = (x, y, r, a) => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, rgba('#fff3c4', a)); g.addColorStop(1, rgba('#fff3c4', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const pedestal = (x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); K.shadow(ctx, 0, 0, 320); roundRect(ctx, -150, -60, 300, 60, 10); ctx.fillStyle = '#3c2d5c'; ctx.fill(); roundRect(ctx, -160, -72, 320, 18, 8); ctx.fillStyle = '#54417d'; ctx.fill(); ctx.restore(); };

  ctx.save();
  if (mode === 'hook') {
    const tHit = 0.42, tStamp = 0.75;
    K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 760 }, { t: D, zoom: 1.07, x: 480, y: 780 }]);
    hall();
    spot(440, 900, 460, 0.38);
    if (K.cameraShake) K.cameraShake(ctx, t, tHit, 0.3, 12);
    pedestal(390, 1040, 1.2);
    const jump = Math.max(0, Math.sin(clamp((t - tHit) / 0.5) * Math.PI));
    crate(390, 954, 1.45, { label: P.crate || 'USER CHATS', jump, bubbles: 6 });
    // gavel on a stand at the right, already swinging down at frame 0
    const hit = t < tHit ? 0.15 + 0.85 * Math.pow(t / tHit, 1.6) : Math.max(0.85, 1 - Math.max(0, t - tHit - 1.6) * 0.3);
    roundRect(ctx, 700, 880, 170, 160, 12); ctx.fillStyle = '#5a3d2c'; ctx.fill();
    roundRect(ctx, 690, 870, 190, 22, 8); ctx.fillStyle = '#6b4a36'; ctx.fill();
    K.drawGavel(ctx, 770, 872, 1.9, { hit: Math.min(1, hit), shadow: false });
    if (t > tHit && t < tHit + 0.5) { const k = (t - tHit) / 0.5; ctx.strokeStyle = rgba(ACC, 1 - k); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(740, 840, 40 + 140 * k, 0, Math.PI * 2); ctx.stroke(); }
    K.drawStamp(ctx, 630, 1000, 1.1, { kind: 'check', text: P.stamp || 'SOLD', land: (t - tStamp) / 0.5 });
    pill(420, 650, K.popIn(t, 1.4, 0.4), P.tag || 'Chats included', { accent: true, size: 36 });
  } else if (mode === 'bid') {
    const tDate = at(P.dateCue, D * 0.15) - 0.2, tBuyer = at(P.buyerCue, D * 0.4) - 0.2, tWon = at(P.wonCue, D * 0.55) - 0.15;
    const tAmt = at(P.amountCue, D * 0.8) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    hall();
    spot(500, 930, 380, 0.25);
    pedestal(510, 1040, 0.85);
    crate(510, 978, 0.95, { label: P.crate || 'CHATS', bubbles: 5 });
    const ap = K.popIn(t, tAmt, 0.45);
    pill(510, 760, K.popIn(t, 0.2, 0.4) * (1 - clamp((t - tAmt) / 0.3)), P.seller || 'Seller', { size: 28 });
    // auctioneer behind a lectern (right)
    K.drawPerson(ctx, 835, 1030, 1.35, { t, pose: t > tWon && t < tWon + 1.4 ? 'point' : 'stand', talk: info.env * 0.7, mood: 'happy', skin: 3, hair: 1, hairStyle: 'short', shirt: '#2b2f4a', flip: true, seed: 4 });
    K.drawLectern(ctx, 835, 1040, 0.8);
    // bidder (left) raises a paddle on "won"
    const up = ease((t - tWon) / 0.45);
    K.drawPerson(ctx, 150, 1035, 1.45, { t, pose: 'stand', mood: t > tWon ? 'happy' : 'neutral', skin: 1, hair: 2, hairStyle: 'bun', shirt: 2, seed: 9 });
    paddle(205, 900 - 130 * up, 1.0, up);
    pill(190, 590, K.popIn(t, tDate, 0.4), P.date || 'DATE', { size: 32, dot: true });
    pill(560, 590, K.popIn(t, tBuyer, 0.45), P.buyer || 'Buyer', { accent: true, size: 28 });
    if (ap > 0) {
      const dec = P.decimals || 0, v = K.countUp(P.amount == null ? 10 : +P.amount, t, tAmt + 0.1, 0.9, dec).toFixed(dec);
      card(530, 610, ap, `${P.prefix == null ? '$' : P.prefix}${v}${P.suffix == null ? 'M' : P.suffix}`, P.sub || '', { bigSize: 90, w: 440 });
    }
  } else if (mode === 'split') {
    const items = (P.items || []).slice(0, 3);
    const tItems = items.map((it, i) => at(it.cue, D * (0.08 + 0.1 * i)) - 0.15);
    const tGo = (tItems.length ? tItems[tItems.length - 1] : D * 0.3) + 0.7;
    const tOther = at(P.otherCue, D * 0.45) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 780 }]);
    const city = K.world.city(ctx, { t, time: 'dusk', groundY: 1010 });
    const gy = city.groundY;
    K.drawBuilding(ctx, 200, gy + 10, 0.8, { t, color: '#4b5a8f', floors: 7, lit: 0.6 });
    K.drawBuilding(ctx, 790, gy + 10, 0.8, { t, color: '#7a5aa8', floors: 7, lit: 0.6 });
    // crate rolls on a dolly to the buyer's door, pushed by a mover
    const go = ease((t - tGo) / 1.4);
    const cx = lerp(470, 720, go), cs = lerp(0.95, 0.7, go);
    const rolling = t > tGo && t < tGo + 1.4, roll = rolling ? Math.sin((t - tGo) * 18) * 3 : 0;
    K.drawPerson(ctx, cx - 150 * cs - 30, gy + 30, 1.3, { t, pose: 'stand', walk: rolling ? t : null, mood: 'happy', skin: 2, hair: 3, shirt: 1, seed: 3 });
    crate(cx, gy + 14 + roll, cs, { label: P.crate || 'PLATFORM', bubbles: 4 });
    ctx.fillStyle = '#2a2d40'; for (const dx of [-90, 90]) { ctx.beginPath(); ctx.arc(cx + dx * cs, gy + 22, 16 * cs + 3, 0, Math.PI * 2); ctx.fill(); }
    // item chips in a row above, they shrink into the crate as it rolls away
    items.forEach((it, i) => {
      const p = K.popIn(t, tItems[i], 0.4) * (1 - go);
      const x = 487 + (i - (items.length - 1) / 2) * 215, y = lerp(600, 860, go);
      pill(x, y, p, it.text, { size: 32, accent: i === items.length - 1 });
    });
    // licence document arcs to the other building
    const fl = ease((t - tOther - 0.2) / 1.1);
    if (t > tOther - 0.1) {
      const dx = lerp(470, 215, fl), dy = lerp(900, 980, fl) - Math.sin(fl * Math.PI) * 200;
      ctx.save(); ctx.translate(dx, dy); ctx.rotate((1 - fl) * 0.5);
      K.drawDocument(ctx, 0, 0, 0.85, { lines: 4, sign: clamp((t - tOther - 1.3) / 0.6), seal: fl >= 1 });
      ctx.font = H.font('bold', 22); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.fillText(P.doc || 'LICENCE', 0, -125);
      ctx.restore();
    }
    // building name pills on top of the mover / crate (they slide inward to stay inside x 135-840)
    pill(215, 790, K.popIn(t, tOther, 0.4), P.other || 'Other', { size: 28, accent: true });
    pill(775, 790, K.popIn(t, 0.15, 0.4), P.buyer || 'Buyer', { size: 28, accent: true });
    const tp = K.popIn(t, tOther + 1.3, 0.45);
    if (tp > 0) card(487, 530, tp, P.otherAmount || '$X', P.otherSub || '', { bigSize: 76, w: 380 });
  } else if (mode === 'transfer') {
    const tMove = at(P.moveCue, D * 0.3) - 0.6, tKid = at(P.kidCue, D * 0.5) - 0.3, tSays = at(P.saysCue, D * 0.85) - 1.0;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 790 }]);
    const city = K.world.city(ctx, { t, time: 'night', groundY: 1010 });
    const gy = city.groundY;
    K.drawBuilding(ctx, 150, gy + 10, 0.72, { t, color: '#4b5a8f', floors: 7, lit: 0.4 });
    K.drawBuilding(ctx, 825, gy + 10, 0.72, { t, color: '#7a5aa8', floors: 7, lit: 0.4 + 0.4 * clamp((t - tMove) / 3) });
    pill(165, 780, K.popIn(t, 0.1, 0.4), P.from || 'From', { size: 26 });
    pill(815, 780, K.popIn(t, 0.25, 0.4), P.to || 'To', { size: 26, accent: true });
    const BY = 920, BX0 = 225, BX1 = 750, GX = (BX0 + BX1) / 2;
    // robot operator stands behind the belt, by the gate
    roundRect(ctx, BX0, BY, BX1 - BX0, 28, 14); ctx.fillStyle = '#2a2d40'; ctx.fill();
    ctx.fillStyle = '#4b5175'; const off = t > tMove ? (t - tMove) * 90 % 40 : 0;
    for (let x = BX0 + 10 + off; x < BX1 - 10; x += 40) ctx.fillRect(x, BY + 10, 18, 8);
    for (const lx of [BX0 + 40, GX, BX1 - 40]) { ctx.fillStyle = '#20233a'; ctx.fillRect(lx - 6, BY + 28, 12, gy - BY); }
    // gate
    const gateDown = ease((t - tKid) / 0.35);
    ctx.fillStyle = '#3b4672'; ctx.fillRect(GX - 8, BY - 190, 16, 190);
    // barrier arm: hinged on top of the post, swings down across the belt on kidCue
    const armA = lerp(-1.45, 0.95, gateDown);
    ctx.save(); ctx.translate(GX, BY - 180); ctx.rotate(Math.PI - armA);
    roundRect(ctx, 0, -9, 150, 18, 9); ctx.fillStyle = '#e0484f'; ctx.fill(); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) ctx.fillRect(25 + i * 42, -9, 16, 18);
    ctx.restore();
    // boxes: chat boxes ride across; from kidCue on, every 3rd (tagged) box stops at the gate and drops onto a pile
    const speed = 125, period = 1.2, stopX = GX - 70;
    for (let i = 0; i < 10; i++) {
      const born = tMove + i * period;
      if (t < born) continue;
      const kid = i % 3 === 1, reach = born + (stopX - BX0 - 30) / speed;
      let x = BX0 + 30 + (t - born) * speed, y = BY, rot = 0;
      if (kid && reach > tKid - 0.5) {
        x = Math.min(x, stopX);
        const drop = ease((t - reach - 0.3) / 0.5);
        x = lerp(x, GX - 150, drop); y = lerp(BY, 1010, drop); rot = drop * 0.12;
      }
      if (x >= BX1 - 45) continue;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      roundRect(ctx, -44, -70, 88, 70, 10); ctx.fillStyle = '#c98b56'; ctx.fill();
      ctx.fillStyle = '#a8743f'; ctx.fillRect(-44, -48, 88, 6);
      if (kid) { roundRect(ctx, -40, -66, 80, 28, 6); ctx.fillStyle = '#e0484f'; ctx.fill(); const kt = String(P.kid || 'EXCLUDED'); ctx.font = H.fitText(ctx, kt, 'bold', 18, 11, 74).font; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(kt, 0, -51); }
      else bubble(0, -86, 0.7, i % 2 ? '#ffffff' : ACC);
      ctx.restore();
    }
    K.drawRobot(ctx, GX + 140, 1045, 0.8, { t, state: t > tKid ? 'working' : 'idle', seed: 2 });
    pill(300, 1040, K.popIn(t, tKid + 0.5, 0.4), `${P.kid || 'EXCLUDED'}: ${P.kidNote || 'stays behind'}`, { size: 26 });
    const sp = K.popIn(t, tSays, 0.45);
    pill(487, 640, K.popIn(t, tMove + 0.2, 0.4) * (1 - clamp((t - tSays) / 0.3)), P.moves || 'Data moves', { size: 30, dot: true });
    if (sp > 0) K.drawSpeechBubble(ctx, 487, 700, Math.min(1, sp), { text: P.says || 'Company says', size: 34, maxW: 640, tail: 'center' });
  } else if (mode === 'objection') {
    const tFormed = at(P.formedCue, D * 0.15) - 0.4, tCount = at(P.countCue, D * 0.3) - 0.2;
    const tAcc = at(P.accountsCue, D * 0.55) - 0.3, tClaim = at(P.claimCue, D * 0.8) - 1.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 780 }]);
    K.world.room(ctx, { t, time: 'night', wall: '#283055', window: true, lamp: false, picture: false, plant: false, floorY: 900 });
    // officials behind a table with a growing pile of objection papers
    const people = [[120, 0, 2, 'short', 0], [240, 4, 1, 'long', 3], [360, 2, 3, 'curly', 4]];
    people.forEach(([x, skin, hair, hs, shirt], i) => K.drawPerson(ctx, x, 1010, 1.15, { t, pose: t > tCount + 0.3 + i * 0.25 && t < tClaim ? 'point' : 'stand', mood: t > tClaim ? 'worried' : 'neutral', skin, hair, hairStyle: hs, shirt, seed: 11 + i }));
    roundRect(ctx, 60, 905, 400, 24, 8); ctx.fillStyle = '#6b4a36'; ctx.fill(); ctx.fillStyle = '#4d3527'; ctx.fillRect(80, 929, 360, 110);
    for (let i = 0; i < 14; i++) {
      const land = tCount + i * 0.16;
      if (t < land - 0.5) continue;
      const k = ease((t - (land - 0.5)) / 0.5);
      const px = 260 + ((i * 53) % 7 - 3) * 12, py = lerp(560, 902 - i * 7, k);
      ctx.save(); ctx.translate(px, py); ctx.rotate(((i * 31) % 9 - 4) * 0.04 + (1 - k) * 0.6);
      roundRect(ctx, -64, -8, 128, 10, 2); ctx.fillStyle = i % 2 ? '#f4f6fb' : '#dfe3ee'; ctx.fill();
      ctx.restore();
    }
    // right: the privacy policy book chained to the chats crate; on claim the chain snaps
    const snap = clamp((t - tClaim) / 0.3), drift = ease((t - tClaim - 0.2) / 1.0);
    K.drawRulebook(ctx, 600, 1010, 0.9, { open: 0, title: 'POLICY' });
    pill(600, 1050, K.popIn(t, 0.3, 0.4), P.book || 'PRIVACY POLICY', { size: 22 });
    const crX = 800 + drift * 25;
    crate(crX, 1010, 0.62, { label: P.crate || 'CHATS', bubbles: 4 });
    ctx.strokeStyle = '#c9ced9'; ctx.lineWidth = 6;
    for (let i = 0; i < 5; i++) {
      const x0 = lerp(672, crX - 80, i / 5), x1 = lerp(672, crX - 80, (i + 1) / 5);
      const broken = i === 2;
      if (broken && snap >= 1) continue;
      ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, 940 + (broken ? snap * 40 : 0), (x1 - x0) / 2 + 3, 10, 0, 0, Math.PI * 2); ctx.stroke();
    }
    // top: formed pill, then the counter card, accounts pill; all give way to the claim bubble
    const outTop = clamp((t - tClaim) / 0.35);
    pill(487, 610, K.popIn(t, tFormed, 0.4) * (1 - clamp((t - tCount) / 0.3)), P.formed || 'Formed: DATE', { size: 32, dot: true });
    const cp = K.popIn(t, tCount, 0.45);
    if (cp > 0) card(487, 540, cp, String(Math.round(K.countUp(P.count == null ? 10 : +P.count, t, tCount + 0.1, 1.2, 0))), P.countLabel || '', { bigSize: 84, w: 560, out: outTop });
    pill(640, 800, K.popIn(t, tAcc, 0.4) * (1 - outTop), P.accounts || 'Accounts', { size: 30, accent: true });
    if (snap > 0) {
      const kp = K.popIn(t, tClaim + 0.3, 0.45);
      ctx.save(); ctx.globalAlpha = clamp(kp * 2);
      ctx.font = H.font('display', 90); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.fillText('?', 700, 880 - 8 * Math.sin(t * 3));
      ctx.restore();
      if (kp > 0) K.drawSpeechBubble(ctx, 487, 760, Math.min(1, kp), { text: P.claim || 'Claim', size: 34, maxW: 620, tail: 'center' });
    }
  } else if (mode === 'court') {
    const tQuote = at(P.quoteCue, D * 0.35) - 0.5, tApprove = at(P.approveCue, D * 0.65) - 0.6, tDate = at(P.dateCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 487, y: 780 }]);
    const room = K.world.courtroom(ctx, { t });
    const bench = room.bench;
    const hov = t > tApprove ? 0.15 + 0.08 * Math.sin((t - tApprove) * 4) : 0.9;
    K.drawGavel(ctx, bench.x + 220, bench.y + 4, 1.1, { hit: hov, shadow: false });
    K.drawLectern(ctx, 280, 1035, 0.75);
    K.drawRulebook(ctx, 280, 862, 0.62, { open: t < tQuote ? 0.4 + 0.3 * Math.sin(t * 1.5) : 1, title: 'POLICY' });
    K.drawPerson(ctx, 460, 1035, 1.45, { t, pose: t > tQuote + 0.3 && t < tApprove ? 'shrug' : 'stand', mood: t > tQuote ? 'worried' : 'neutral', skin: 1, hair: 4, hairStyle: 'short', shirt: '#2b2f4a', flip: true, look: -0.6, seed: 21 });
    const qp = K.popIn(t, tQuote, 0.45);
    if (qp > 0) card(487, 545, qp, P.quote || '"quote"', P.by || '', { bigSize: 84, w: 600, light: true });
    pill(730, 1040, K.popIn(t, tApprove, 0.4), P.pending || 'Pending', { size: 28, dot: true });
    const dp = K.popIn(t, tDate, 0.45);
    if (dp > 0) {
      ctx.save(); ctx.translate(700, 900); const s = Math.min(1.04, 0.7 + 0.3 * dp); ctx.scale(s, s); ctx.globalAlpha = clamp(dp * 2);
      roundRect(ctx, -130, -140, 260, 200, 18); ctx.fillStyle = '#f4f6fb'; ctx.fill();
      roundRect(ctx, -130, -140, 260, 58, 18); ctx.fillStyle = ACC; ctx.fill(); ctx.fillRect(-130, -104, 260, 22);
      ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = H.font('ui', 26); ctx.fillText(P.dateLabel || 'Hearing', 0, -110);
      ctx.font = H.font('display', 56); ctx.fillText(P.date || 'DATE', 0, -20);
      ctx.restore();
    }
  }
  ctx.restore();
}
