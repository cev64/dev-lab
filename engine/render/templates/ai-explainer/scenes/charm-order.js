// Scene "charm-order" (full frame, one module, several modes). A generic pocket AI gadget (a cartoon "charm": a
// rounded cream shell, a small dark screen with a cute two-eyed face, a fingerprint pad in the corner, a camera dot
// and a keyring) that you buy by asking an AI agent. No logos, no product photos, no brands: names are text pills only.
// Built for "an AI gadget goes on sale / you order it through the AI agent" stories (promoted to the library from the
// 2026-12-02 AI-charm explainer). Defaults are generic placeholders ("AI agent", "AI gadget", "PRICE", "DATE",
// "Quote goes here", "Name, role"); pass the story's names, published prices and verbatim text. Pills and cards are
// kept inside x 135..840 (the safe box after the template's 1.10-1.15x zoom and the scene camera); long pills slide left to fit.
// modes:
//   hook    (cold open, ~2.7 s): night living room, a person on the sofa with a phone; the chat panel already shows the
//           ask, the agent replies, a gift box on the floor pops open and the charm springs out, stamp by ~1.9 s.
//           params: app, ask, reply, stamp, tag
//   sale    store display: the charm on a spot-lit pedestal; date pill (dateCue), a price tag swings in (priceCue), a
//           person walks in and asks the agent in a chat panel (askCue), the agent robot pops up with a label
//           (agentCue); the date pill slot later shows `stores` (storesCue).
//           params: date, price, app, ask, reply, agentLabel, stores + cues dateCue, priceCue, askCue, agentCue, storesCue
//   quote   night room: a verbatim quote card types in (quoteCue) with attribution as text (no person drawn); the agent
//           robot looks at the charm whose screen shows its own face, "?" on selfCue.  params: quote, by, quoteCue, selfCue
//   what    the charm on an open cartoon palm with pills (shown, palm, like); it hops into a pocket then onto a keychain;
//           then a finger presses its fingerprint pad, it talks, a locked phone is crossed out.
//           params: shown, palm, likeLabel, pocket, keychain, press, say, noUnlock + cues shownCue, palmCue, likeCue,
//           pocketCue, keyCue, pressCue, talkCue, unlockCue
//   specs   big charm with leader lines to part pills (parts[3] on partCues: screen, mics, camera); then a cell tower
//           beams to it and the pill column swaps to net / free / region; wifi + bluetooth glyphs on wifiCue.
//           params: parts, partCues, net, free, region, wifi + cues netCue, freeCue, regionCue, wifiCue
//   caveat  night room: the charm on a side table, "Sees" (eye) and "Hears" (sound waves) badges pop; optional statement
//           card (head + lines[2], only if `lines` given) lands and the badges dim; a page with "?" and a `page` pill;
//           optional big `keep` pill on keepCue. params: head, lines, see, hear, page, docTitle ("PRIVACY"), keep + cues seeCue, hearCue,
//           saysCue, line1Cue, line2Cue, pageCue, keepCue
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba } = H;
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const pop = (d, dur = 0.4) => Math.min(1.04, K.popIn(t, d, dur));
  const mode = P.mode || 'hook';
  const INK = '#141829', GREEN = '#3fbf7f', DANGER = '#ff6b5e';
  const SHELL = '#f2ede4', SHELL_S = '#d9d1c3', SCREEN = '#151a2e';

  // ------------------------------------------------------------------ helpers
  // the charm, centred at (x, y), ~190x210 at s = 1. o: face 'happy'|'robot'|'sleep', talk 0..1, press 0..1,
  // glow 0..1, ring (bool), tilt (radians)
  function charm(x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
    if (o.glow > 0) K.glow(ctx, 0, 0, 190, ACC, 0.32 * o.glow);
    // keyring (top-left)
    if (o.ring !== false) {
      ctx.strokeStyle = '#c7ccd8'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(-78, -112, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#8e95a8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(-78, -112, 24, Math.PI * 0.1, Math.PI * 0.6); ctx.stroke();
    }
    // shell
    roundRect(ctx, -95, -105, 190, 210, 52); ctx.fillStyle = SHELL; ctx.fill();
    ctx.save(); roundRect(ctx, -95, -105, 190, 210, 52); ctx.clip();
    ctx.fillStyle = SHELL_S; ctx.fillRect(-95, 52, 190, 60);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-80, -100, 34, 190);
    ctx.restore();
    // camera dot (top centre)
    ctx.fillStyle = '#2a3046'; ctx.beginPath(); ctx.arc(0, -84, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(-2.5, -86.5, 2.5, 0, Math.PI * 2); ctx.fill();
    // fingerprint pad (top-right corner)
    const pr = o.press || 0;
    ctx.save(); ctx.translate(62, -74);
    if (pr > 0) K.glow(ctx, 0, 0, 50, ACC, 0.6 * pr);
    ctx.fillStyle = pr > 0 ? rgba(ACC, 0.35 + 0.5 * pr) : '#d4cbbb'; ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = pr > 0 ? INK : '#a99f8e'; ctx.lineWidth = 2;
    for (let r = 4; r <= 13; r += 4.5) { ctx.beginPath(); ctx.arc(0, 2, r, Math.PI * 1.1, Math.PI * 1.9 + 0.3); ctx.stroke(); }
    ctx.restore();
    // screen
    roundRect(ctx, -68, -58, 136, 118, 28); ctx.fillStyle = SCREEN; ctx.fill();
    const face = o.face || 'happy';
    const blink = (t % 3.1) > 2.95 ? 0.15 : 1;
    if (face === 'sleep') {
      ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 5; ctx.lineCap = 'round';
      [-26, 26].forEach((ex) => { ctx.beginPath(); ctx.arc(ex, -8, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); });
    } else {
      ctx.fillStyle = ACC;
      const ew = face === 'robot' ? 16 : 12, eh = (face === 'robot' ? 12 : 16) * blink;
      [-26, 26].forEach((ex) => { ctx.beginPath(); ctx.ellipse(ex, -12, ew, Math.max(2, eh), 0, 0, Math.PI * 2); ctx.fill(); });
      // mouth
      const talk = clamp(o.talk || 0);
      ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.lineCap = 'round';
      if (talk > 0.08) { ctx.beginPath(); ctx.ellipse(0, 24, 13, 4 + 10 * talk, 0, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill(); }
      else if (face !== 'robot') { ctx.beginPath(); ctx.arc(0, 14, 15, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); }
      else { ctx.beginPath(); ctx.moveTo(-14, 26); ctx.lineTo(14, 26); ctx.stroke(); }
      // cheeks
      if (face === 'happy') { ctx.fillStyle = 'rgba(255,140,160,0.45)'; ctx.beginPath(); ctx.arc(-46, 12, 8, 0, Math.PI * 2); ctx.arc(46, 12, 8, 0, Math.PI * 2); ctx.fill(); }
    }
    // mic holes (bottom)
    ctx.fillStyle = '#9d9384';
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.arc(i * 12, 82, 3.2, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  // a generic chat panel: header (mini robot + app name), bubbles [{text, me, t0}]
  function chatPanel(x0, y0, w, msgs, k) {
    if (k <= 0) return;
    const hh = 62, rowH = 66, h = hh + 16 + msgs.length * rowH + 8;
    ctx.save();
    ctx.translate(x0 + w / 2, y0 + h / 2); ctx.scale(k, k); ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
    roundRect(ctx, x0, y0, w, h, 26); ctx.fillStyle = 'rgba(14,16,30,0.94)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
    const ax = x0 + 40, ay = y0 + hh / 2 + 2;
    roundRect(ctx, ax - 22, ay - 18, 44, 36, 12); ctx.fillStyle = '#e9edf6'; ctx.fill();
    roundRect(ctx, ax - 16, ay - 10, 32, 15, 6); ctx.fillStyle = '#1b1f33'; ctx.fill();
    ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(ax - 7, ay - 3, 3.5, 0, Math.PI * 2); ctx.arc(ax + 7, ay - 3, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.font = H.font('ui', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(P.app || 'AI agent', ax + 36, ay + 1);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x0 + 18, y0 + hh, w - 36, 2);
    msgs.forEach((m, i) => {
      if (t < m.t0) return;
      const bk = pop(m.t0, 0.35);
      const by = y0 + hh + 16 + i * rowH;
      const f = H.fitText(ctx, m.text, 'ui', 27, 18, w - 80);
      ctx.save(); ctx.font = f.font; const tw = ctx.measureText(f.text).width;
      const bw = tw + 40, bh = 52;
      const bx = m.me ? x0 + w - 20 - bw : x0 + 20;
      ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(bk, bk); ctx.translate(-(bx + bw / 2), -(by + bh / 2));
      roundRect(ctx, bx, by, bw, bh, 18); ctx.fillStyle = m.me ? '#e9edf6' : rgba(ACC, 0.95); ctx.fill();
      ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, bx + 20, by + bh / 2 + 1);
      ctx.restore();
    });
    ctx.restore();
    return h;
  }
  // a gift box (bottom-centre anchor), lid opens with `open` 0..1
  function giftBox(x, y, s, open) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 200);
    roundRect(ctx, -90, -120, 180, 120, 10); ctx.fillStyle = '#6fb3ff'; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-90, -50, 180, 50);
    ctx.fillStyle = ACC; ctx.fillRect(-12, -120, 24, 120);
    // lid
    ctx.save(); ctx.translate(-96, -120 - 40 * open); ctx.rotate(-1.2 * open);
    roundRect(ctx, 0, -30, 192, 34, 8); ctx.fillStyle = '#8cc4ff'; ctx.fill();
    ctx.fillStyle = ACC; ctx.fillRect(84, -30, 24, 34);
    ctx.restore();
    ctx.restore();
  }
  // open palm (cartoon hand from below), centre-top at (x, y)
  function palm(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#d9a07a'; ctx.strokeStyle = '#8a5638'; ctx.lineWidth = 4;
    // wrist
    roundRect(ctx, -70, 40, 140, 110, 40); ctx.fill(); ctx.stroke();
    // palm cup
    ctx.beginPath(); ctx.ellipse(0, 30, 150, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // fingers (curl up at the sides)
    [[-150, 0], [150, 0]].forEach(([fx]) => { roundRect(ctx, fx - (fx < 0 ? 0 : 44), -40, 44, 90, 22); ctx.fill(); ctx.stroke(); });
    ctx.restore();
  }
  function pointFinger(x, y, press) {
    ctx.save(); ctx.translate(x + 6 * press, y + 10 * press); ctx.rotate(-0.6);
    ctx.fillStyle = '#c98e6a'; ctx.strokeStyle = '#6a3e26'; ctx.lineWidth = 4;
    roundRect(ctx, -15, -6, 30, 76, 15); ctx.fill(); ctx.stroke();
    roundRect(ctx, -34, 54, 80, 90, 28); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function pedestal(x, y) {
    ctx.save();
    K.shadow(ctx, x, y, 260);
    roundRect(ctx, x - 120, y - 210, 240, 210, 14); ctx.fillStyle = '#2c3352'; ctx.fill();
    roundRect(ctx, x - 135, y - 230, 270, 34, 12); ctx.fillStyle = '#3b4470'; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(x - 120, y - 196, 60, 196);
    ctx.restore();
  }
  function spotlight(x, topY, botY, w, a) {
    ctx.save();
    const g = ctx.createLinearGradient(0, topY, 0, botY);
    g.addColorStop(0, rgba('#fff6d6', 0.0)); g.addColorStop(1, rgba('#fff6d6', 0.16 * a));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 30, topY); ctx.lineTo(x + 30, topY); ctx.lineTo(x + w / 2, botY); ctx.lineTo(x - w / 2, botY); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // icon badge: circle with an eye or sound waves, label under it
  function badge(x, y, k, kind, text, dim) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.globalAlpha *= dim ? 0.45 : 1;
    ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = rgba(ACC, 0.9); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.fillStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    if (kind === 'eye') {
      ctx.beginPath(); ctx.moveTo(-36, 0); ctx.quadraticCurveTo(0, -34, 36, 0); ctx.quadraticCurveTo(0, 34, -36, 0); ctx.stroke();
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
    } else {
      roundRect(ctx, -10, -30, 20, 38, 10); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 2, 20, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, 32); ctx.stroke();
      ctx.strokeStyle = ACC; ctx.lineWidth = 4;
      [30, 42].forEach((r) => { ctx.beginPath(); ctx.arc(0, -8, r, -0.35, 0.35); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -8, r, Math.PI - 0.35, Math.PI + 0.35); ctx.stroke(); });
    }
    ctx.restore();
    if (text) { ctx.save(); ctx.globalAlpha = dim ? 0.45 : 1; DL(ctx, x, y + 120, k, { text, size: 28 }); ctx.restore(); }
  }
  function leader(x0, y0, x1, y1, k) {
    if (k <= 0) return;
    ctx.save(); ctx.strokeStyle = rgba(ACC, 0.9); ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(x0, y0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // a pill whose left edge is at x (drawLabel is centre-anchored)
  // (both keep the whole pill inside x 135..840: it slides left / right to fit)
  function pillW(o) {
    const sz = o.size || 24;
    ctx.save(); ctx.font = H.font('ui', sz); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(o.text)).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0);
    ctx.restore(); return w;
  }
  function pillLeft(x, y, k, o) {
    if (k <= 0) return;
    const w = pillW(o), l = Math.max(135, Math.min(x, 840 - w));
    K.drawLabel(ctx, l + w / 2, y, k, o);
  }
  function DL(c, x, y, k, o) {
    const w = pillW(o);
    K.drawLabel(c, clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)), y, k, o);
  }

  // ------------------------------------------------------------------ modes
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 725 }]);
    const room = K.world.livingRoomNight(ctx, { t, lampOn: true });
    const sofa = room.sofa || { x: 480, feetY: 1030 };
    const tOpen = 0.3, tOut = 0.5, tStamp = 1.35;
    K.drawPerson(ctx, sofa.x - 250, sofa.feetY, 1.5, { t, pose: t > tOut + 0.3 ? 'cheer' : 'sit-phone', seat: false, typing: t < 0.5 ? 1 : 0, mood: t > tOut ? 'happy' : 'neutral', skin: 1, hair: 2, shirt: 3, hairStyle: 'long', seed: 9, look: 0.6 });
    const bx = 600, by = 1040;
    const op = smooth(clamp((t - tOpen) / 0.35));
    giftBox(bx, by, 1, op);
    // charm springs out of the box
    const u = clamp((t - tOut) / 0.6);
    if (t > tOut - 0.05) {
      const e = K.easeOutBack(u);
      charm(bx, lerp(by - 110, 800, e), lerp(0.4, 1.0, e), { glow: u, tilt: (1 - u) * 0.5 + Math.sin(t * 2) * 0.04 * u, face: 'happy' });
      // sparkles
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * Math.PI * 2, r = 120 + 90 * u;
        if (u > 0 && u < 1) { ctx.fillStyle = rgba(ACC, 1 - u); ctx.beginPath(); ctx.arc(bx + Math.cos(a) * r, 800 + Math.sin(a) * r, 7, 0, Math.PI * 2); ctx.fill(); }
      }
    }
    chatPanel(395, 440, 445, [
      { text: P.ask || 'Buy me the gadget', me: true, t0: -1 },
      { text: P.reply || 'Ordered', me: false, t0: 0.2 },
    ], 1);
    DL(ctx, 250, 520, pop(0.05), { text: P.tag || 'AI gadget', size: 30, dot: true, accent: true });
    const st = (t - tStamp) / 0.5;
    if (st > 0) K.drawStamp(ctx, 760, 1010, 0.7, { kind: 'check', text: P.stamp || 'ORDERED', land: st });
    return;
  }

  if (mode === 'sale') {
    const tDate = at(P.dateCue, D * 0.1) - 0.15;
    const tPrice = at(P.priceCue, D * 0.25) - 0.4;
    const tAsk = at(P.askCue, D * 0.5) - 0.2;
    const tAgent = at(P.agentCue, D * 0.62) - 0.2;
    const tStores = at(P.storesCue, D * 0.85) - 0.6;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: true });
    ctx.fillStyle = 'rgba(8,10,24,0.2)'; ctx.fillRect(0, 0, 1080, 1920);
    const PX = 300, PY = 1035;
    spotlight(PX, 380, PY - 230, 360, 1);
    pedestal(PX, PY);
    const hov = Math.sin(t * 1.8) * 8;
    charm(PX, PY - 350 + hov, 1.05, { glow: 0.5 + 0.2 * Math.sin(t * 2), face: 'happy', tilt: Math.sin(t * 1.3) * 0.04 });
    // price tag swings in on a string from the keyring
    const pk = pop(tPrice, 0.5);
    if (pk > 0) {
      const sw = Math.sin((t - tPrice) * 3) * 0.25 * Math.exp(-(t - tPrice) * 0.8);
      ctx.save(); ctx.strokeStyle = '#e8e2d4'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(PX + 95, PY - 300 + hov); ctx.quadraticCurveTo(PX + 170, PY - 300, PX + 200 + sw * 60, PY - 250); ctx.stroke(); ctx.restore();
      K.drawPriceTag(ctx, PX + 200 + sw * 60, PY - 90, 1.25 * pk, { text: P.price || 'PRICE', t: t - tPrice });
    }
    // date pill -> stores pill (same slot)
    const swap = smooth(clamp((t - tStores) / 0.3));
    if (t > tDate && swap < 1) { ctx.save(); ctx.globalAlpha = 1 - swap; DL(ctx, 250, 500, pop(tDate), { text: P.date || 'DATE', size: 30, dot: true, accent: true }); ctx.restore(); }
    if (swap > 0) pillLeft(110, 500, pop(tStores), { text: P.stores || 'In stores soon', size: 24, dot: true, accent: true });
    // a person walks in on the right and asks the agent in the chat
    const walkIn = smooth(clamp((t - (tAsk - 1.2)) / 1.0));
    if (walkIn > 0) {
      K.drawPerson(ctx, lerp(1000, 835, walkIn), 1035, 1.3, { t, pose: walkIn < 1 ? 'stand' : 'phone', walk: walkIn < 1 ? t : 0, mood: t > tAgent + 0.5 ? 'happy' : 'neutral', skin: 3, hair: 0, shirt: 1, hairStyle: 'short', seed: 3, flip: true });
    }
    const ck = pop(tAsk - 0.2, 0.45);
    chatPanel(470, 430, 370, [
      { text: P.ask || 'Order me one', me: true, t0: tAsk },
      { text: P.reply || 'Done', me: false, t0: tAgent - 0.3 },
    ], ck);
    // the agent robot pops up beside the person
    const rk = pop(tAgent, 0.5);
    if (rk > 0) {
      K.drawRobot(ctx, 690, 1035, 1.0 * Math.min(1, rk), { t, state: 'happy', seed: 5 });
      DL(ctx, 680, 760, rk, { text: P.agentLabel || 'The AI agent', size: 26, dot: true });
    }
    return;
  }

  if (mode === 'quote') {
    const tQ = at(P.quoteCue, D * 0.25) - 0.2;
    const tSelf = at(P.selfCue, D * 0.7);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
    // charm on a little stand (left), robot (right) leaning to look at it
    K.shadow(ctx, 330, 1035, 220);
    roundRect(ctx, 250, 930, 160, 105, 12); ctx.fillStyle = '#3b4470'; ctx.fill();
    const selfK = smooth(clamp((t - tSelf + 0.3) / 0.4));
    charm(330, 820, 1.0, { face: selfK > 0.5 ? 'robot' : 'happy', glow: 0.3 + 0.7 * selfK });
    K.drawRobot(ctx, 690, 1035, 1.45, { t, state: t > tSelf ? 'thinking' : 'idle', flip: true, seed: 6, talk: 0 });
    if (t > tSelf) K.drawSpeechBubble(ctx, 545, 730, 1, { text: '?', size: 54, tail: 'right', pop: pop(tSelf, 0.4) });
    // quote card (top), typed
    const qk = pop(tQ, 0.45);
    if (qk > 0) {
      const X0 = 135, X1 = 840, W = X1 - X0;
      const quote = '“' + (P.quote || 'Quote goes here') + '”';
      const typed = K.typewriter ? K.typewriter(quote, t, 34, tQ + 0.15) : quote;
      const lines = H.wrap(ctx, quote, 'display', 40, W - 60);
      const h = 40 + lines.length * 50 + 60;
      ctx.save(); ctx.translate((X0 + X1) / 2, 420 + h / 2); ctx.scale(Math.min(1, 0.7 + 0.3 * qk), Math.min(1, 0.7 + 0.3 * qk)); ctx.translate(-(X0 + X1) / 2, -(420 + h / 2));
      roundRect(ctx, X0, 420, W, h, 26); ctx.fillStyle = '#f6f3ec'; ctx.fill();
      ctx.fillStyle = ACC; roundRect(ctx, X0, 420, 14, h, 7); ctx.fill();
      // typed text: show the first N characters across the wrapped lines
      let left = typeof typed === 'string' ? typed.length : quote.length;
      ctx.font = H.font('display', 40); ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; ctx.fillText(s, X0 + 36, 420 + 40 + 36 + i * 50); });
      ctx.font = H.font('ui', 26); ctx.fillStyle = '#5a6078';
      { const f = H.fitText(ctx, '— ' + (P.by || 'Name, role'), 'ui', 26, 18, W - 60); ctx.font = f.font; ctx.fillText(f.text, X0 + 36, 420 + h - 26); }
      ctx.restore();
    }
    return;
  }

  if (mode === 'what') {
    const tShown = at(P.shownCue, D * 0.12) - 0.2;
    const tPalm = at(P.palmCue, D * 0.25) - 0.3;
    const tLike = at(P.likeCue, D * 0.35) - 0.3;
    const tPocket = at(P.pocketCue, D * 0.45) - 0.3;
    const tKey = at(P.keyCue, D * 0.52) - 0.3;
    const tPress = at(P.pressCue, D * 0.62) - 0.1;
    const tTalk = at(P.talkCue, D * 0.75) - 0.2;
    const tUnlock = at(P.unlockCue, D * 0.88) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 730 }]);
    K.world.room(ctx, { t, time: 'dusk', lamp: true, window: true, picture: true, plant: true });
    ctx.fillStyle = 'rgba(8,10,24,0.3)'; ctx.fillRect(0, 0, 1080, 1920);
    const phaseB = smooth(clamp((t - tPocket) / 0.5));       // palm -> pocket/keychain
    const phaseC = smooth(clamp((t - (tPress - 0.6)) / 0.5)); // -> press
    // pills (top)
    if (t > tShown) DL(ctx, 487, 470, pop(tShown), { text: P.shown || 'First shown', size: 28, dot: true });
    // phase A: on the palm
    if (phaseB < 1) {
      ctx.save(); ctx.globalAlpha = 1 - phaseB;
      const pk = smooth(clamp((t - tPalm) / 0.5));
      palm(487, lerp(1250, 900, pk), 1.1);
      const hop = t > tLike && t < tLike + 0.8 ? Math.sin((t - tLike) / 0.8 * Math.PI) * 40 : 0;
      charm(487, lerp(720, 790, pk) - hop + Math.sin(t * 1.6) * 6, 1.25, { face: 'happy', glow: 0.3, tilt: hop ? Math.sin(t * 12) * 0.08 : 0 });
      if (t > tPalm) pillLeft(110, 600, pop(tPalm + 0.2), { text: P.palm || 'Palm-sized', size: 28, accent: true });
      if (t > tLike) pillLeft(560, 600, pop(tLike), { text: P.likeLabel || 'Like a toy pet', size: 28 });
      ctx.restore();
    }
    // phase B: pocket (left) and keychain (right)
    if (phaseB > 0 && phaseC < 1) {
      ctx.save(); ctx.globalAlpha = phaseB * (1 - phaseC);
      // jeans pocket
      const jx = 290, jy = 840;
      roundRect(ctx, jx - 170, jy - 200, 340, 360, 30); ctx.fillStyle = '#3d5f9a'; ctx.fill();
      ctx.fillStyle = '#e0b25c'; [[jx - 135, jy - 70], [jx + 135, jy - 70]].forEach(([rx, ry]) => { ctx.beginPath(); ctx.arc(rx, ry, 7, 0, Math.PI * 2); ctx.fill(); });
      ctx.strokeStyle = '#2d4a7c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(jx - 170, jy - 150); ctx.lineTo(jx + 170, jy - 150); ctx.stroke();
      ctx.strokeStyle = '#e0b25c'; ctx.setLineDash([12, 8]); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(jx - 130, jy - 70); ctx.quadraticCurveTo(jx, jy + 10, jx + 130, jy - 70); ctx.stroke(); ctx.setLineDash([]);
      // keychain: big ring + two plain keys
      const kx = 700, ky = 640;
      ctx.strokeStyle = '#c7ccd8'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(kx, ky, 46, 0, Math.PI * 2); ctx.stroke();
      [[-0.5, '#d9c27a'], [0.35, '#b9c1d6']].forEach(([a, c]) => {
        ctx.save(); ctx.translate(kx, ky + 46); ctx.rotate(a + Math.sin(t * 2) * 0.05);
        roundRect(ctx, -12, 0, 24, 120, 8); ctx.fillStyle = c; ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });
      // charm: first peeks out of the pocket, then hangs on the keychain
      const toKey = smooth(clamp((t - tKey) / 0.6));
      const peek = smooth(clamp((t - tPocket) / 0.5));
      const cx = lerp(jx, kx + 10, toKey), cy = lerp(jy - 40 - 60 * peek, ky + 170, toKey) - Math.sin(toKey * Math.PI) * 160;
      // draw the pocket front over the charm while in the pocket
      charm(cx, cy, 0.95, { face: 'happy', tilt: toKey > 0.99 ? Math.sin(t * 2.2) * 0.12 : 0 });
      if (toKey < 0.3) {
        ctx.save(); ctx.globalAlpha = 1 - toKey / 0.3;
        roundRect(ctx, jx - 150, jy - 30, 300, 190, 24); ctx.fillStyle = '#466aa8'; ctx.fill(); ctx.restore();
      }
      pillLeft(130, 1100, pop(tPocket + 0.2), { text: P.pocket || 'Pocket', size: 28 });
      if (t > tKey) pillLeft(600, 1100, pop(tKey + 0.2), { text: P.keychain || 'Keychain', size: 28, accent: true });
      ctx.restore();
    }
    // phase C: finger presses the fingerprint pad, it talks; locked phone crossed out
    if (phaseC > 0) {
      ctx.save(); ctx.globalAlpha = phaseC;
      const press = clamp(1 - Math.abs(t - tPress - 0.25) / 0.35);
      const awake = t > tPress + 0.2;
      const CX = 420, CY = 790;
      charm(CX, CY, 1.6, { face: awake ? 'happy' : 'sleep', press: awake ? Math.max(press, 0.5) : press, glow: awake ? 0.7 : 0, talk: t > tTalk ? info.env : 0 });
      const fIn = smooth(clamp((t - (tPress - 0.5)) / 0.5)) * (1 - smooth(clamp((t - tPress - 0.8) / 0.4)));
      if (fIn > 0) pointFinger(CX + 100 + 120 * (1 - fIn), CY - 120 - 80 * (1 - fIn), press);
      if (t > tPress) pillLeft(110, 560, pop(tPress), { text: P.press || 'Fingerprint = talk', size: 28, accent: true });
      if (t > tTalk) K.drawSpeechBubble(ctx, 600, 610, 1, { text: P.say || 'Hi! What do you need?', size: 30, maxW: 240, tail: 'left', pop: pop(tTalk, 0.4) });
      if (t > tUnlock) {
        const uk = pop(tUnlock, 0.45);
        const px = 760, py = 1010;
        K.drawPhone(ctx, px, py, 0.95 * Math.min(1, uk), { t, screen: 'blank' });
        K.drawLock(ctx, px, py - 85, 0.6 * Math.min(1, uk), { open: 0 });
        const xk = smooth(clamp((t - tUnlock - 0.35) / 0.3));
        if (xk > 0) {
          ctx.strokeStyle = DANGER; ctx.lineWidth = 12; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(px - 70, py - 200); ctx.lineTo(px - 70 + 140 * xk, py - 200 + 180 * xk); ctx.stroke();
          if (xk > 0.5) { const x2 = (xk - 0.5) * 2; ctx.beginPath(); ctx.moveTo(px + 70, py - 200); ctx.lineTo(px + 70 - 140 * x2, py - 200 + 180 * x2); ctx.stroke(); }
        }
        DL(ctx, px - 10, 760, uk, { text: P.noUnlock || 'No phone unlock', size: 26, dot: true });
      }
      ctx.restore();
    }
    return;
  }

  if (mode === 'specs') {
    const parts = P.parts || ['Screen', 'Microphones', 'Cameras'];
    const pc = P.partCues || [];
    const tParts = parts.map((_, i) => at(pc[i], D * (0.06 + i * 0.1)) - 0.25);
    const tNet = at(P.netCue, D * 0.4) - 0.3;
    const tFree = at(P.freeCue, D * 0.6) - 0.3;
    const tRegion = at(P.regionCue, D * 0.72) - 0.3;
    const tWifi = at(P.wifiCue, D * 0.85) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 480, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: true });
    ctx.fillStyle = 'rgba(8,10,24,0.4)'; ctx.fillRect(0, 0, 1080, 1920);
    const CX = 330, CY = 730, CS = 1.75;
    const netK = smooth(clamp((t - tNet) / 0.5));
    charm(CX, CY + Math.sin(t * 1.5) * 6, CS, { face: 'happy', glow: 0.25 + 0.5 * netK });
    // anchors on the charm for the three parts: screen, mic holes, camera
    const anchors = [[CX, CY - 10], [CX, CY + 82 * CS], [CX, CY - 84 * CS]];
    const rowsY = [560, 690, 820];
    parts.forEach((txt, i) => {
      if (t < tParts[i]) return;
      const k = smooth(clamp((t - tParts[i]) / 0.4));
      if (netK >= 1) return;
      ctx.save(); ctx.globalAlpha = 1 - netK;
      leader(anchors[i][0] + (i === 0 ? 70 : 0), anchors[i][1], 600, rowsY[i] - 24, k);
      pillLeft(600, rowsY[i], pop(tParts[i] + 0.2), { text: txt, size: 28, dot: true });
      ctx.restore();
    });
    // cell tower + beams
    if (netK > 0) {
      const TX = 820, TY = 1040;
      ctx.save(); ctx.globalAlpha = netK;
      ctx.strokeStyle = '#b9c1d6'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(TX - 60, TY); ctx.lineTo(TX, TY - 260); ctx.lineTo(TX + 60, TY);
      ctx.moveTo(TX - 40, TY - 90); ctx.lineTo(TX + 40, TY - 90); ctx.moveTo(TX - 22, TY - 170); ctx.lineTo(TX + 22, TY - 170); ctx.stroke();
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(TX, TY - 270, 12, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 3; i++) {
        const ph = ((t * 0.9 + i / 3) % 1);
        ctx.strokeStyle = rgba(ACC, (1 - ph) * 0.9); ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(TX, TY - 270, 30 + ph * 330, Math.PI * 0.85, Math.PI * 1.2); ctx.stroke();
      }
      ctx.restore();
      pillLeft(560, 560, pop(tNet), { text: P.net || 'Own 5G', size: 34, dot: true, accent: true });
    }
    if (t > tFree) pillLeft(560, 650, pop(tFree), { text: P.free || '1 year free', size: 28, dot: true });
    if (t > tRegion) pillLeft(560, 730, pop(tRegion), { text: P.region || 'US only', size: 28 });
    if (t > tWifi) {
      const wk = pop(tWifi, 0.45);
      // wifi glyph + bluetooth glyph under the charm
      ctx.save(); ctx.translate(CX - 70, 990); ctx.scale(wk, wk);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      [16, 32, 48].forEach((r) => { ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI * 0.75, -Math.PI * 0.25); ctx.stroke(); });
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.translate(140, -24);
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, 12); ctx.lineTo(0, 26); ctx.lineTo(0, -26); ctx.lineTo(14, -12); ctx.lineTo(-14, 14); ctx.stroke();
      ctx.restore();
      DL(ctx, CX, 1055, wk, { text: P.wifi || 'Or Wi-Fi', size: 28 });
    }
    return;
  }

  if (mode === 'caveat') {
    const tSee = at(P.seeCue, D * 0.08) - 0.2;
    const tHear = at(P.hearCue, D * 0.16) - 0.2;
    const tSays = at(P.saysCue, D * 0.3) - 0.3;
    const lc = [at(P.line1Cue, D * 0.45) - 0.3, at(P.line2Cue, D * 0.6) - 0.3];
    const tPage = at(P.pageCue, D * 0.78) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: true });
    // side table with the charm
    const TX = 487;
    K.shadow(ctx, TX, 1035, 300);
    roundRect(ctx, TX - 150, 900, 300, 30, 10); ctx.fillStyle = '#6b4b36'; ctx.fill();
    ctx.fillStyle = '#5a3e2c'; ctx.fillRect(TX - 130, 930, 20, 105); ctx.fillRect(TX + 110, 930, 20, 105);
    const hasCard = !!(P.lines && P.lines.length);
    const dim = hasCard && t > lc[0] + 0.3;
    charm(TX, 805, 1.0, { face: 'happy', glow: dim ? 0.15 : 0.5 });
    // eye + ear badges (sit low once the statement card is up)
    const down = hasCard ? smooth(clamp((t - tSays) / 0.5)) : 0;
    const gone = hasCard ? smooth(clamp((t - tPage) / 0.4)) : 0;
    const lift = hasCard ? 0 : 110;
    ctx.save(); ctx.globalAlpha = 1 - gone;
    if (t > tSee) badge(lerp(200, 190, down), lerp(760, 820, down) - lift, pop(tSee) * lerp(1, 0.85, down), 'eye', P.see || 'Sees', dim);
    if (t > tHear) badge(lerp(775, 785, down), lerp(760, 820, down) - lift, pop(tHear) * lerp(1, 0.85, down), 'mic', P.hear || 'Hears', dim);
    ctx.restore();
    // statement card (top)
    const sk = P.lines && P.lines.length ? pop(tSays, 0.45) : 0;
    if (sk > 0) {
      const X0 = 135, X1 = 840, Y0 = 420, lines = P.lines || ['Line one', 'Line two'];
      const h = 70 + lines.length * 62 + 20;
      ctx.save(); ctx.translate((X0 + X1) / 2, Y0 + h / 2); const sc = Math.min(1, 0.7 + 0.3 * sk); ctx.scale(sc, sc); ctx.translate(-(X0 + X1) / 2, -(Y0 + h / 2));
      roundRect(ctx, X0, Y0, X1 - X0, h, 24); ctx.fillStyle = 'rgba(14,16,30,0.95)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.7); ctx.stroke();
      ctx.font = H.font('ui', 28); ctx.fillStyle = rgba('#ffffff', 0.7); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.head || 'The company says:', X0 + 30, Y0 + 40);
      lines.forEach((ln, i) => {
        if (t < lc[i]) return;
        const lk = pop(lc[i], 0.35);
        const ly = Y0 + 70 + i * 62 + 28;
        ctx.save(); ctx.globalAlpha = Math.min(1, lk);
        ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(X0 + 44, ly, 12, 0, Math.PI * 2); ctx.fill();
        const f = H.fitText(ctx, ln, 'display', 36, 22, X1 - X0 - 110);
        ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, X0 + 72, ly + 2);
        ctx.restore();
      });
      ctx.restore();
    }
    // privacy page with a "?"
    if (t > tPage) {
      const pk = pop(tPage, 0.45);
      K.drawDocument(ctx, 740, 1035, 0.75 * Math.min(1, pk), { lines: 5, title: P.docTitle || 'PRIVACY' });
      K.drawSpeechBubble(ctx, 790, 880, 1, { text: '?', size: 48, tail: 'left', pop: pop(tPage + 0.25, 0.4) });
      DL(ctx, 487, 1065, pk, { text: P.page || 'Details: not yet', size: 26, dot: true });
    }
    // optional closing prompt pill (top) on keepCue
    if (P.keep) {
      const tKeep = at(P.keepCue, D * 0.9) - 0.5;
      if (t > tKeep) DL(ctx, 487, 540, pop(tKeep, 0.45), { text: P.keep, size: 40, dot: true, accent: true });
    }
    return;
  }
}
