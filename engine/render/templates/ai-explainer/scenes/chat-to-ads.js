// Scene "chat-to-ads" (full frame). An AI chat app turns what you tell it into an interest summary that travels to
// your social feeds and comes back as ads. Generic cartoon phones, no logos: app / profile names are text only.
// modes (one beat each):
//   hook     : cold open. Night sofa, a person types on a phone; a chat bubble (`ask`) is already flying in an arc from
//              their phone to a big `feed` phone, where it lands as a sponsored ad card (`ad`) by ~1.6 s; a `tag` pill
//              and a `chatTag` pill under the person.
//   summary  : a chat phone (`app`) fills with `chats` bubbles; `newTag` pill (interestsCue); on summaryCue the bubbles
//              fly into a `summaryTitle` card (rows = `items`) written by the robot agent; on shareCue the card shrinks
//              to the top and two profile phones (`profileA` on igCue, `profileB` on fbCue) receive copies; `sameTag`.
//   calendar : a wall calendar flips through `months` and lands on `day` (dateCue) under `noAds`; on onlyCue a summary
//              card gets a `sharedStamp` tick, on chatsCue a long chat scroll (`wholeChats`) gets a `notSharedStamp`
//              cross, on personalCue a `personal` pill.
//   promise  : `then` tag + verbatim `quote` card (`quoteHead`, `by`; quoteCue); on nowCue a `now` tag, the summary card
//              slides from the chat phone to a feed phone where an ad pops (appsCue, `apps` pill).
//   switch   : a settings panel (`panel`) with two toggle rows: `rowA` (ON, `defaultTag` badge on defaultCue; newCue)
//              and `rowB` (OFF, `optTag` pill on existingCue), `footnote`; on editCue an `editTitle` summary card gets
//              pencil/bin icons and one row is struck out; a person points at it.
//   caveat   : the chat phone's `toggleLabel` toggle flips OFF (offCue), new bubbles bounce off a gate (`stopTag`); the
//              feed phone keeps the old card (`alreadyTag` on alreadyCue); on execCue a card `execHead` / `execLine`
//              with three `chips` that get a `stamp` (featCue).
// Defaults are generic placeholders ("AI chat", "App A" / "App B", "Your feed", "BEFORE" / "NOW", "Verbatim quote
// here", ...): pass the story's app names, dates, the verbatim quote and its attribution.
// params: mode + texts + cues (narration words; fractions of the scene otherwise).
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-21 "interests-feed").
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {};
  const { clamp, lerp, easeOutCubic, roundRect, mixHex } = H;
  const D = info.duration, ACC = info.accent, mode = P.mode || 'hook';
  const tw = (w, f) => { const v = w ? info.timeOf(w) : null; return v != null ? v : D * f; };
  const N = K.NEUTRAL;
  const app = P.app || 'AI chat';
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom; veil = full-frame overlay that still covers the
  // frame edges under fit
  const fitIn = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const veil = () => { if (F === 1) ctx.fillRect(0, 0, 1080, 1920); else ctx.fillRect(-900, -900, 2880, 3720); };
  const items = P.items || ['Hiking', 'Coffee', 'Sneakers'];

  // ------------------------------------------------------------------ helpers
  function phone(cx, top, w, h, title, drawFn, o = {}) {
    const r = 34;
    K.shadow(ctx, cx, top + h + 8, w * 1.05);
    roundRect(ctx, cx - w / 2 - 10, top - 10, w + 20, h + 20, r + 8); ctx.fillStyle = '#1c2033'; ctx.fill();
    roundRect(ctx, cx - w / 2 - 10, top - 10, w + 20, h + 20, r + 8); ctx.lineWidth = 3; ctx.strokeStyle = '#3b4260'; ctx.stroke();
    roundRect(ctx, cx - w / 2, top, w, h, r); ctx.fillStyle = o.bg || '#121527'; ctx.fill();
    ctx.save(); roundRect(ctx, cx - w / 2, top, w, h, r); ctx.clip();
    if (o.glow) K.glow(ctx, cx, top + h * 0.5, w * 0.8, ACC, 0.2 * o.glow);
    ctx.fillStyle = o.head || '#1d2240'; ctx.fillRect(cx - w / 2, top, w, 70);
    const fs = H.fitText(ctx, title, 'display', 30, 22, w - 40).size;
    ctx.font = H.font('display', fs); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
    ctx.fillText(title, cx, top + 40);
    if (drawFn) drawFn(cx, top, w, h);
    ctx.restore();
    roundRect(ctx, cx - 34, top + 8, 68, 12, 6); ctx.fillStyle = '#0b0d18'; ctx.fill();
  }
  function scaleAt(x, y, s, fn) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); }
  // a text chat bubble, anchored at its centre
  function bubble(x, y, text, o = {}) {
    const size = o.size || 26, me = o.me !== false;
    ctx.font = H.font('ui', size);
    const tw0 = Math.min(o.maxW || 400, ctx.measureText(text).width), bw = tw0 + 40, bh = size + 30;
    ctx.save(); ctx.translate(x, y); ctx.scale(o.s || 1, o.s || 1);
    roundRect(ctx, -bw / 2, -bh / 2, bw, bh, bh / 2.2); ctx.fillStyle = me ? ACC : '#2e3557'; ctx.fill();
    ctx.fillStyle = me ? K.ACCENT.deep : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', size);
    const fit = H.fitText(ctx, text, 'ui', size, 18, bw - 30).size; ctx.font = H.font('ui', fit);
    ctx.fillText(text, 0, 2);
    ctx.restore();
    return { bw, bh };
  }
  // blank chat bubbles (lines only)
  function blankBubbles(cx, top, w, yBottom, n, every, t0) {
    let yy = yBottom;
    for (let i = n - 1; i >= 0; i--) {
      const tt = t - t0 - i * every; if (tt <= 0) continue;
      const me = i % 2 === 0, bw = w * (0.45 + 0.25 * H.hash(i, 5)), bh = 40;
      const p = K.popIn(tt, 0, 0.3);
      const bx = me ? cx + w / 2 - 18 - bw : cx - w / 2 + 18;
      scaleAt(bx + bw / 2, yy - bh / 2, p, () => {
        roundRect(ctx, bx, yy - bh, bw, bh, 16); ctx.fillStyle = me ? mixHex(ACC, '#000000', 0.15) : '#2e3557'; ctx.fill();
        ctx.globalAlpha = 0.55; roundRect(ctx, bx + 14, yy - bh + 12, bw - 28, 6, 3); ctx.fillStyle = me ? K.ACCENT.deep : '#ffffff'; ctx.fill();
        roundRect(ctx, bx + 14, yy - bh + 24, (bw - 28) * 0.6, 6, 3); ctx.fill(); ctx.globalAlpha = 1;
      });
      yy -= (bh + 12) * clamp(tt / 0.25);
    }
  }
  // the interest summary card (centre x, top y)
  function summaryCard(x, y, s, rows, o = {}) {
    const w = 370, rowH = 56, h = 78 + rows * rowH + 14;
    scaleAt(x, y + h / 2, s, () => {
      K.glow(ctx, x, y + h / 2, w * 0.65, ACC, 0.22 * (o.glow == null ? 1 : o.glow));
      roundRect(ctx, x - w / 2, y, w, h, 24); ctx.fillStyle = N.paper; ctx.fill();
      roundRect(ctx, x - w / 2, y, w, 62, 24); ctx.fillStyle = ACC; ctx.fill(); ctx.fillRect(x - w / 2, y + 38, w, 24);
      ctx.font = H.font('ui', 26); ctx.letterSpacing = '2px'; ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.title || P.summaryTitle || 'INTERESTS', x, y + 33); ctx.letterSpacing = '0px';
      for (let i = 0; i < rows; i++) {
        const ry = y + 78 + i * rowH, txt = items[i % items.length];
        const k = o.rowsIn ? clamp(o.rowsIn - i) : 1;
        if (k <= 0) continue;
        ctx.globalAlpha = k;
        ctx.beginPath(); ctx.arc(x - w / 2 + 34, ry + rowH / 2 - 4, 9, 0, Math.PI * 2); ctx.fillStyle = mixHex(ACC, '#000000', 0.2); ctx.fill();
        ctx.font = H.font('bold', 28); ctx.fillStyle = N.ink; ctx.textAlign = 'left';
        ctx.fillText(txt, x - w / 2 + 56, ry + rowH / 2 - 2);
        if (o.strike != null && o.strike[i] > 0) {
          ctx.strokeStyle = N.danger; ctx.lineWidth = 6; ctx.lineCap = 'round';
          const tw1 = ctx.measureText(txt).width;
          ctx.beginPath(); ctx.moveTo(x - w / 2 + 50, ry + rowH / 2 - 2); ctx.lineTo(x - w / 2 + 50 + (tw1 + 12) * o.strike[i], ry + rowH / 2 - 2); ctx.stroke();
        }
        if (o.icons > 0) {
          ctx.globalAlpha = k * clamp(o.icons);
          // pencil
          const px = x + w / 2 - 92, py = ry + rowH / 2 - 4;
          ctx.save(); ctx.translate(px, py); ctx.rotate(-0.7);
          roundRect(ctx, -16, -6, 28, 12, 3); ctx.fillStyle = '#5a6488'; ctx.fill();
          ctx.beginPath(); ctx.moveTo(12, -6); ctx.lineTo(22, 0); ctx.lineTo(12, 6); ctx.closePath(); ctx.fillStyle = '#5a6488'; ctx.fill();
          ctx.restore();
          // bin
          const bx = x + w / 2 - 44;
          roundRect(ctx, bx - 11, py - 8, 22, 22, 4); ctx.fillStyle = N.danger; ctx.fill();
          roundRect(ctx, bx - 14, py - 14, 28, 5, 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    });
    return h;
  }
  function feedScreen(cx, top, w, h, adK, o = {}) {
    // two grey posts with a mountain thumbnail, then the ad card on top
    const pad = 18;
    for (let i = 0; i < 2; i++) {
      const y = top + 86 + i * 150;
      roundRect(ctx, cx - w / 2 + pad, y, w - 2 * pad, 136, 16); ctx.fillStyle = '#232a48'; ctx.fill();
      ctx.beginPath(); ctx.arc(cx - w / 2 + pad + 26, y + 26, 13, 0, Math.PI * 2); ctx.fillStyle = '#3a4675'; ctx.fill();
      roundRect(ctx, cx - w / 2 + pad + 48, y + 18, 90, 12, 6); ctx.fill();
      roundRect(ctx, cx - w / 2 + pad + 14, y + 52, w - 2 * pad - 28, 70, 10); ctx.fillStyle = '#2e3760'; ctx.fill();
    }
    if (adK > 0) adCard(cx, top + 86 + (o.adY || 0), w - 2 * pad, adK, o);
  }
  // a sponsored post card with a cartoon boot (or a generic product) and a text line
  function adCard(cx, y, w, k, o = {}) {
    const h = 250;
    scaleAt(cx, y + h / 2, k, () => {
      K.glow(ctx, cx, y + h / 2, w * 0.7, ACC, 0.35);
      roundRect(ctx, cx - w / 2, y, w, h, 18); ctx.fillStyle = N.paper; ctx.fill();
      roundRect(ctx, cx - w / 2 + 14, y + 14, 34, 34, 17); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#5a6488'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(o.sponsored || P.sponsored || 'Sponsored', cx - w / 2 + 58, y + 32);
      // picture panel with a cartoon hiking boot
      roundRect(ctx, cx - w / 2 + 14, y + 58, w - 28, 120, 12); ctx.fillStyle = '#cfe3ff'; ctx.fill();
      ctx.save(); roundRect(ctx, cx - w / 2 + 14, y + 58, w - 28, 120, 12); ctx.clip();
      ctx.beginPath(); ctx.moveTo(cx - w / 2, y + 178); ctx.lineTo(cx - 40, y + 98); ctx.lineTo(cx + 20, y + 150); ctx.lineTo(cx + 70, y + 108); ctx.lineTo(cx + w / 2, y + 178); ctx.closePath(); ctx.fillStyle = '#9fb9e6'; ctx.fill();
      ctx.restore();
      const bx = cx + 6, by = y + 166;
      ctx.fillStyle = '#8a5a3a';
      roundRect(ctx, bx - 40, by - 78, 46, 60, 10); ctx.fill();
      roundRect(ctx, bx - 40, by - 34, 98, 30, 14); ctx.fill();
      ctx.fillStyle = '#3a2a20'; roundRect(ctx, bx - 44, by - 8, 106, 12, 6); ctx.fill();
      ctx.strokeStyle = N.warn; ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(bx - 34, by - 68 + i * 14); ctx.lineTo(bx, by - 68 + i * 14); ctx.stroke(); }
      ctx.font = H.font('display', 30); ctx.fillStyle = N.ink; ctx.textAlign = 'center';
      const fs = H.fitText(ctx, o.ad || 'Hiking boots', 'display', 30, 22, w - 30).size; ctx.font = H.font('display', fs);
      ctx.fillText(o.ad || 'Hiking boots', cx, y + 214);
    });
  }
  function toggle(x, y, on, s = 1) {
    const w = 104 * s, h = 58 * s;
    roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = mixHex('#4a5070', ACC, on); ctx.fill();
    const kx = lerp(x - w / 2 + h / 2, x + w / 2 - h / 2, on);
    ctx.beginPath(); ctx.arc(kx, y, h / 2 - 6, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
  }
  function arc(x0, y0, x1, y1, lift, k, dashed = true) {
    const pts = K.motion.bezier(x0, y0, x0, y0 - lift, x1, y1 - lift, x1, y1, 36);
    ctx.save(); ctx.strokeStyle = H.rgba(ACC, 0.85); ctx.lineWidth = 7; ctx.lineCap = 'round';
    if (dashed) { ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 40; }
    K.motion.pathDraw(ctx, pts, k); ctx.restore();
    return pts;
  }
  function tag(x, y, k, text, accent, size = 28) { if (k > 0) K.drawLabel(ctx, x, y, k, { text, size, accent, dot: !accent }); }
  function quoteCard(x, y, w, k, head, body, by) {
    scaleAt(x, y + 100, k, () => {
      const PAD = 26, bs = 32;
      const lines = H.wrap(ctx, body, 'display', bs, w - 2 * PAD - 10);
      const h = PAD + 34 + 14 + lines.length * bs * 1.2 + 14 + (by ? 34 : 0) + PAD;
      roundRect(ctx, x - w / 2, y, w, h, 24); ctx.fillStyle = N.paper; ctx.fill();
      roundRect(ctx, x - w / 2 + PAD, y + PAD + 2, 10, 30, 5); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('ui', 24); ctx.letterSpacing = '2px'; ctx.fillStyle = '#3b4672'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(head, x - w / 2 + PAD + 24, y + PAD + 18); ctx.letterSpacing = '0px';
      ctx.font = H.font('display', bs); ctx.fillStyle = N.ink; ctx.textBaseline = 'alphabetic';
      lines.forEach((ln, i) => ctx.fillText(ln, x - w / 2 + PAD, y + PAD + 48 + bs + i * bs * 1.2));
      if (by) { ctx.font = H.font('ui', 24); ctx.fillStyle = '#5a6488'; ctx.fillText(by, x - w / 2 + PAD, y + h - PAD - 4); }
    });
  }

  ctx.save();
  // ================================================================== hook
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 500, y: 720 }]);
    const room = K.world.livingRoomNight(ctx, { t, lampOn: true });
    fitIn();
    const fy = room.sofa.feetY;
    K.drawPerson(ctx, 300, fy, 1.6, { pose: 'sit-phone', seat: false, t, typing: 1, mood: t > 1.7 ? 'shocked' : 'neutral', skin: 2, hair: 1, shirt: 2, hairStyle: 'curly', seed: 4, look: 0.7 });
    ctx.fillStyle = 'rgba(8,10,24,0.40)'; veil();
    // feed phone on the right
    const FX = 660, FT = 440, FW = 330, FH = 560;
    const land = 1.45;
    const adK = K.popIn(t, land, 0.45);
    phone(FX, FT, FW, FH, P.feed || 'Your feed', (x, y0, w, h) => feedScreen(x, y0, w, h, adK, { ad: P.ad || 'Hiking boots' }), { glow: adK });
    // the chat bubble flies from the person's phone (~ 335, 760) to the feed
    const ask = P.ask || 'Best boots for hiking?';
    const fly = H.phase(t, 0, land, H.easeInOutCubic);
    const pts = arc(330, 640, FX, FT + 200, 170, 1, true);
    if (fly < 1) {
      const q = K.motion.pathPoint(pts, Math.max(0.08, fly));
      const s = lerp(0.95, 0.55, H.smooth(clamp((fly - 0.6) / 0.4)));
      bubble(q[0], q[1], ask, { s, size: 30 });
    } else if (t < land + 0.25) {
      ctx.globalAlpha = 1 - (t - land) / 0.25; bubble(FX, FT + 200, ask, { s: 0.55, size: 30 }); ctx.globalAlpha = 1;
    }
    // sparkle at the landing
    if (t > land && t < land + 0.5) K.glow(ctx, FX, FT + 210, 160 * (t - land) / 0.5 + 40, ACC, 0.6 * (1 - (t - land) / 0.5));
    tag(FX, FT + FH + 70, K.popIn(t, land + 0.45, 0.4), P.tag || 'From your chat', true, 30);
    tag(300, 1035, K.popIn(t, 0.0, 0.3), P.chatTag || (P.app ? app.toUpperCase() + ' CHAT' : 'AI CHAT'), false, 26);
  }

  // ================================================================== summary
  else if (mode === 'summary') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 490, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', window: true, lamp: true, plant: true, picture: false });
    ctx.fillStyle = 'rgba(8,10,24,0.38)'; ctx.fillRect(0, 0, 1080, 1920);
    fitIn();
    const tInt = tw(P.interestsCue, 0.15), tSum = tw(P.summaryCue, 0.45), tShare = tw(P.shareCue, 0.7);
    const tA = tw(P.igCue, 0.78), tB = tw(P.fbCue, 0.88);
    const out = H.phase(t, tShare - 0.2, tShare + 0.5);       // chat phone + robot leave, profiles arrive
    // chat phone (left)
    const CX = 285, CT = 470, CW = 290, CH = 470;
    const texts = P.chats || ['Trails near me?', 'Coffee grinder?', 'Comfy sneakers?'];
    if (out < 1) {
      ctx.save(); ctx.globalAlpha = 1 - out; ctx.translate(-out * 200, 0);
      phone(CX, CT, CW, CH, app, (x, y0, w) => {
        texts.forEach((tx, i) => {
          const ti = 0.2 + i * 0.7; const p = K.popIn(t, ti, 0.35);
          const fl = H.phase(t, tSum + i * 0.25, tSum + i * 0.25 + 0.7);
          if (p <= 0 || fl >= 1) return;
          const yy = y0 + 120 + i * 92;
          ctx.save(); ctx.globalAlpha *= 1 - fl;
          bubble(x + 8 + fl * 260, yy - fl * 40, tx, { s: p * 0.9, size: 26, maxW: w - 60 });
          ctx.restore();
        });
      });
      ctx.restore();
    }
    // pill "NEW: Interests"
    tag(487, 452, K.popIn(t, tInt, 0.4) * (1 - out), P.newTag || 'NEW: Interests', true, 30);
    // robot agent writes the card
    const rowsIn = clamp((t - tSum - 0.4) / 0.55) * 3;
    if (out < 1) {
      ctx.save(); ctx.globalAlpha = 1 - out; ctx.translate(out * 220, 0);
      K.drawRobot(ctx, 690, 1040, 1.05, { t, state: t > tSum ? 'working' : 'thinking', talk: 0, seed: 3 });
      K.drawLabel(ctx, 690, 1040 - 250, 1, { text: app.toUpperCase(), size: 24 });
      ctx.restore();
    }
    // the card: sits beside the robot, then moves to the top centre on share
    const cardPop = K.popIn(t, tSum - 0.1, 0.45);
    const cx = lerp(660, 487, out), cy = lerp(500, 430, out), cs = lerp(0.95, 0.72, out);
    if (cardPop > 0) summaryCard(cx, cy, cardPop * cs, 3, { rowsIn: Math.max(0.01, rowsIn) });
    // profile phones
    const prof = [[P.profileA || 'App A', 300, tA], [P.profileB || 'App B', 680, tB]];
    prof.forEach(([name, x, tt], i) => {
      const p = K.popIn(t, Math.min(tt - 0.3, tShare + 0.2 + i * 0.3), 0.45);
      if (p <= 0) return;
      const top = 690, w = 270, h = 330;
      const got = H.phase(t, tt, tt + 0.6, easeOutCubic);
      scaleAt(x, top + h, p, () => phone(x, top, w, h, name, (px, y0, pw) => {
        if (got > 0) summaryCard(px, y0 + 90, 0.6 * got, 3, { glow: 0.5 });
      }, { glow: got }));
      // a copy flying from the card to the phone
      const fl = H.phase(t, tt - 0.35, tt + 0.05);
      if (fl > 0 && fl < 1) {
        const q = [lerp(487, x, fl), lerp(560, top + 120, fl) - Math.sin(fl * Math.PI) * 80];
        summaryCard(q[0], q[1], 0.35, 3, {});
      }
    });
    tag(487, 676, K.popIn(t, tB + 0.6, 0.4), P.sameTag || 'Same account', false, 26);
  }

  // ================================================================== calendar
  else if (mode === 'calendar') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 700 }]);
    K.world.room(ctx, { t, time: 'night', window: false, lamp: true, plant: true, picture: false });
    ctx.fillStyle = 'rgba(8,10,24,0.36)'; ctx.fillRect(0, 0, 1080, 1920);
    fitIn();
    const tDate = tw(P.dateCue, 0.35), tOnly = tw(P.onlyCue, 0.55), tChats = tw(P.chatsCue, 0.65), tPers = tw(P.personalCue, 0.82);
    // calendar page flips through the months, landing on the date
    const months = P.months || ['DEC', 'JAN', 'FEB', 'MAR'];
    const flip = clamp((t - Math.max(0.2, tDate - 1.6)) / 1.6) * (months.length - 1);
    const mi = Math.min(months.length - 1, Math.floor(flip)), mf = flip - mi;
    const calX = 487, calY = 470, calW = 290, calH = 250;
    const cp = K.popIn(t, 0.05, 0.45);
    scaleAt(calX, calY + calH / 2, cp, () => {
      const landed = mi === months.length - 1;
      K.glow(ctx, calX, calY + calH / 2, 260, ACC, landed ? 0.4 : 0.15);
      roundRect(ctx, calX - calW / 2, calY, calW, calH, 22); ctx.fillStyle = N.paper; ctx.fill();
      roundRect(ctx, calX - calW / 2, calY, calW, 80, 22); ctx.fillStyle = N.danger; ctx.fill(); ctx.fillRect(calX - calW / 2, calY + 50, calW, 30);
      ctx.font = H.font('display', 46); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
      ctx.fillText(months[mi], calX, calY + 44);
      ctx.font = H.font('display', 120); ctx.fillStyle = N.ink;
      ctx.fillText(landed ? String(P.day || '31') : String(1 + ((mi * 7) % 28)), calX, calY + 170);
      // page flipping overlay
      if (!landed && mf > 0) {
        const hgt = calH * (1 - mf);
        ctx.fillStyle = 'rgba(213,218,232,0.95)'; roundRect(ctx, calX - calW / 2, calY, calW, Math.max(8, hgt), 22); ctx.fill();
      }
      for (const dx of [-80, 80]) { roundRect(ctx, calX + dx - 8, calY - 20, 16, 40, 8); ctx.fillStyle = '#5a6488'; ctx.fill(); }
    });
    tag(487, 462 - 20, K.popIn(t, Math.max(0.3, tDate - 0.2), 0.4), P.noAds || 'No personalized ads before', true, 30);
    // bottom row: summary (tick) vs whole chats (cross)
    const sp = K.popIn(t, tOnly, 0.45);
    if (sp > 0) {
      summaryCard(290, 790, sp * 0.82, 3, {});
      K.drawStamp(ctx, 425, 905, 0.5, { kind: 'check', text: P.sharedStamp || 'SHARED', land: (t - tOnly - 0.3) / 0.5 });
    }
    const chp = K.popIn(t, tChats, 0.45);
    if (chp > 0) {
      scaleAt(680, 920, chp, () => {
        roundRect(ctx, 580, 810, 200, 230, 18); ctx.fillStyle = '#2e3557'; ctx.fill();
        for (let i = 0; i < 5; i++) { roundRect(ctx, i % 2 ? 620 : 596, 866 + i * 34, i % 2 ? 140 : 120, 22, 11); ctx.fillStyle = i % 2 ? mixHex(ACC, '#000000', 0.2) : '#4a5582'; ctx.fill(); }
        ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.font = H.font('bold', 26); ctx.textBaseline = 'middle'; ctx.fillText(P.wholeChats || 'Whole chats', 680, 838);
      });
      K.drawStamp(ctx, 690, 1050, 0.62, { kind: 'cross', text: P.notSharedStamp || 'NOT SHARED', land: (t - tChats - 0.3) / 0.5 });
    }
    const pp = K.popIn(t, tPers, 0.45);
    if (pp > 0) {
      ctx.save(); ctx.globalAlpha = 1;
      tag(487, 790 - 22, pp, P.personal || 'Highly personal info: left out', false, 28);
      ctx.restore();
    }
  }

  // ================================================================== promise
  else if (mode === 'promise') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
    K.world.room(ctx, { t, time: 'night', window: true, lamp: true, plant: true, picture: false });
    ctx.fillStyle = 'rgba(8,10,24,0.4)'; ctx.fillRect(0, 0, 1080, 1920);
    fitIn();
    const tQ = tw(P.quoteCue, 0.2), tNow = tw(P.nowCue, 0.6), tApps = tw(P.appsCue, 0.85);
    tag(240, 455, K.popIn(t, 0.05, 0.4), P.then || 'BEFORE', false, 26);
    const dim = H.phase(t, tNow - 0.2, tNow + 0.4);
    ctx.save(); ctx.globalAlpha = 1 - 0.35 * dim;
    quoteCard(487, 470, 720, K.popIn(t, Math.min(tQ, 0.5), 0.5), P.quoteHead || 'THE COMPANY, AT LAUNCH',
      P.quote || '\u201cVerbatim quote here.\u201d', P.by || '');
    ctx.restore();
    // "now": the summary moves from the chat phone to the feed phone, and an ad pops
    const np = K.popIn(t, tNow - 0.1, 0.45);
    if (np > 0) {
      tag(300, 742, np, P.now || 'NOW', true, 28);
      const LX = 265, RX = 705, top = 775, w = 270, h = 265;
      scaleAt(LX, top + h, np, () => phone(LX, top, w, h, app, (x, y0, pw) => blankBubbles(x, y0, pw, y0 + h - 18, 3, 0.25, tNow)));
      const fp = K.popIn(t, tNow + 0.15, 0.45);
      const adK = K.popIn(t, tApps, 0.45);
      scaleAt(RX, top + h, fp, () => phone(RX, top, w, h, P.feed || 'Your feed', (x, y0, pw, ph) => {
        if (adK > 0) adCard(x, y0 + 70, pw - 24, adK * 0.85, { ad: P.ad || 'Hiking boots' });
        else { roundRect(ctx, x - pw / 2 + 14, y0 + 84, pw - 28, 140, 14); ctx.fillStyle = '#232a48'; ctx.fill(); }
      }, { glow: adK }));
      const fl = H.phase(t, tNow + 0.5, tApps - 0.05, H.easeInOutCubic);
      if (fl > 0 && fl < 1) {
        arc(LX + 60, top + 60, RX - 60, top + 60, 110, 1, true);
        const q = [lerp(LX + 60, RX - 60, fl), top + 40 - Math.sin(fl * Math.PI) * 110];
        summaryCard(q[0], q[1] - 60, 0.42, 3, {});
      } else if (fl <= 0 && t > tNow + 0.2) {
        summaryCard(LX + 60, top - 20, 0.42 * K.popIn(t, tNow + 0.2, 0.3), 3, {});
      }
      tag(RX, top - 16, K.popIn(t, tApps + 0.3, 0.4), P.apps || 'Where you see ads', true, 26);
    }
  }

  // ================================================================== switch
  else if (mode === 'switch') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', window: true, lamp: true, plant: false, picture: false });
    ctx.fillStyle = 'rgba(8,10,24,0.38)'; ctx.fillRect(0, 0, 1080, 1920);
    fitIn();
    const tNew = tw(P.newCue, 0.15), tDef = tw(P.defaultCue, 0.35), tEx = tw(P.existingCue, 0.5), tEdit = tw(P.editCue, 0.8);
    // settings panel
    const X0 = 140, X1 = 835, Y0 = 440, PW = X1 - X0;
    const pp = K.popIn(t, 0.05, 0.45);
    scaleAt(487, Y0 + 160, pp, () => {
      roundRect(ctx, X0, Y0, PW, 300, 26); ctx.fillStyle = '#1d2240'; ctx.fill();
      roundRect(ctx, X0, Y0, PW, 300, 26); ctx.lineWidth = 3; ctx.strokeStyle = '#3b4260'; ctx.stroke();
      ctx.font = H.font('display', 32); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.panel || (app + ' settings \u203a Interests'), X0 + 30, Y0 + 46);
      ctx.fillStyle = '#3b4260'; ctx.fillRect(X0 + 20, Y0 + 86, PW - 40, 2);
      const rows = [
        [P.rowA || 'New users*', tNew, 1, H.phase(t, tDef - 0.1, tDef + 0.3)],
        [P.rowB || 'Existing users', tEx, 0, 0],
      ];
      rows.forEach(([label, tt, onTarget, onK], i) => {
        const ry = Y0 + 136 + i * 96, k = K.popIn(t, Math.max(0.2, tt - 0.2), 0.4);
        if (k <= 0) return;
        ctx.globalAlpha = clamp(k);
        ctx.font = H.font('bold', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
        ctx.fillText(label, X0 + 30, ry);
        toggle(X1 - 90, ry, onTarget ? onK : 0, 1);
        ctx.globalAlpha = 1;
      });
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#aab2cf'; ctx.textAlign = 'left';
      if (t > tNew) ctx.fillText(P.footnote || '*with linked accounts', X0 + 30, Y0 + 272);
    });
    // badges
    tag(545, Y0 + 158, K.popIn(t, tDef + 0.2, 0.4), P.defaultTag || 'ON BY DEFAULT', true, 24);
    tag(570, Y0 + 254, K.popIn(t, tEx + 0.4, 0.4), P.optTag || 'MUST OPT IN', false, 24);
    // summary card with edit icons + a person pointing
    const ep = K.popIn(t, Math.min(tEdit - 0.6, tDef + 0.8), 0.45);
    if (ep > 0) {
      const strike = [0, H.phase(t, tEdit + 0.6, tEdit + 1.2), 0];
      summaryCard(605, 790, ep * 0.9, 3, { icons: H.phase(t, tEdit, tEdit + 0.4), strike, title: P.editTitle || 'YOUR SUMMARY' });
      K.drawPerson(ctx, 215, 1040, 1.2, { pose: t > tEdit ? 'point' : 'stand', t, mood: 'neutral', skin: 3, hair: 0, shirt: 1, hairStyle: 'bun', seed: 9, look: 0.6 });
    }
  }

  // ================================================================== caveat
  else if (mode === 'caveat') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', window: true, lamp: true, plant: true, picture: false });
    ctx.fillStyle = 'rgba(8,10,24,0.4)'; ctx.fillRect(0, 0, 1080, 1920);
    fitIn();
    const tOff = tw(P.offCue, 0.12), tAl = tw(P.alreadyCue, 0.35), tEx = tw(P.execCue, 0.6), tFeat = tw(P.featCue, 0.85);
    const dim = H.phase(t, tEx - 0.3, tEx + 0.3);
    const LX = 270, RX = 705, top = 480, w = 270, h = 420;
    ctx.save(); ctx.globalAlpha = 1 - 0.75 * dim;
    const off = 1 - H.phase(t, tOff, tOff + 0.35);
    phone(LX, top, w, h, app, (x, y0, pw) => {
      ctx.font = H.font('bold', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.toggleLabel || 'Interests', x - pw / 2 + 22, y0 + 112);
      toggle(x + pw / 2 - 66, y0 + 112, off, 0.85);
      blankBubbles(x, y0, pw, y0 + h - 20, 4, 0.5, 0.1);
    });
    phone(RX, top, w, h, P.feed || 'Your feed', (x, y0, pw, ph) => {
      summaryCard(x, y0 + 100, 0.72, 3, { glow: 0.6 });
    });
    // new bubbles try to fly across and bounce off a gate once it is off
    const gateK = H.phase(t, tOff, tOff + 0.3);
    if (gateK > 0) {
      const gx = 487, gy = 690;
      ctx.save(); ctx.translate(gx, gy); ctx.scale(gateK, gateK);
      ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fillStyle = N.danger; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, -20); ctx.lineTo(20, 20); ctx.moveTo(20, -20); ctx.lineTo(-20, 20); ctx.stroke();
      ctx.restore();
      for (let i = 0; i < 3; i++) {
        const st = tOff + 0.4 + i * 0.9, u = (t - st) / 0.9;
        if (u <= 0 || u >= 1) continue;
        const x = u < 0.6 ? lerp(LX + 60, gx - 70, u / 0.6) : lerp(gx - 70, gx - 150, (u - 0.6) / 0.4);
        const y = gy - 40 + (u < 0.6 ? 0 : ((u - 0.6) / 0.4) * 80);
        ctx.save(); ctx.globalAlpha *= u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4;
        roundRect(ctx, x - 40, y - 18, 80, 36, 18); ctx.fillStyle = ACC; ctx.fill(); ctx.restore();
      }
    }
    tag(LX, top + h + 64, K.popIn(t, tOff + 0.3, 0.4), P.stopTag || 'New chats: stop', false, 26);
    tag(RX, top + h + 64, K.popIn(t, tAl + 0.1, 0.4), P.alreadyTag || 'Already shared: still used', true, 26);
    ctx.restore();
    // executive card + three chips + stamp
    const ek = K.popIn(t, tEx, 0.45);
    if (ek > 0) {
      scaleAt(487, 640, ek, () => {
        const X0 = 150, X1 = 825;
        roundRect(ctx, X0, 470, X1 - X0, 360, 26); ctx.fillStyle = N.paper; ctx.fill();
        roundRect(ctx, X0 + 28, 500, 10, 30, 5); ctx.fillStyle = ACC; ctx.fill();
        ctx.font = H.font('ui', 26); ctx.letterSpacing = '2px'; ctx.fillStyle = '#3b4672'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(P.execHead || 'A COMPANY EXECUTIVE SAYS', X0 + 52, 516); ctx.letterSpacing = '0px';
        ctx.font = H.font('display', 34); ctx.fillStyle = N.ink;
        ctx.fillText(P.execLine || 'Say no, get the same...', X0 + 30, 566);
        const chips = P.chips || ['Features?', 'Pricing?', 'Limits?'];
        chips.forEach((c, i) => {
          const k = K.popIn(t, tFeat + i * 0.35, 0.35); if (k <= 0) return;
          const cx = X0 + 120 + i * 218, cy = 632;
          scaleAt(cx, cy, k, () => {
            roundRect(ctx, cx - 100, cy - 38, 200, 76, 38); ctx.fillStyle = '#2e3557'; ctx.fill();
            ctx.font = H.font('bold', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(c, cx, cy + 2);
          });
        });
      });
      const tStamp = tFeat + chipsDelay();
      K.drawStamp(ctx, 487, 845, 0.8, { kind: 'cross', text: P.stamp || 'NOT PROMISED', land: (t - tStamp) / 0.6 });
    }
    function chipsDelay() { return 1.3; }
  }
  ctx.restore();
}
