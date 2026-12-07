// Scene "ad-to-app" (full frame, 1 beat per mode; promoted to the library from the 2026-12-07 "a lawsuit says an ad
// led a child to a 17+ chatbot app" explainer). A generic cartoon kid in a night bedroom and a big generic phone. The
// phone shows a generic video app (grey thumbnails, a bouncing ball), a pop-up ad card for a generic chat app, then a
// generic app-store page with a red age-rating badge and an install bar. Companies and apps appear only as TEXT (pills,
// tower labels): no logos, no real people. Chat content is never shown: only grey blurred bars and warning signs.
// Fits: lawsuits / reports that an ad or a store led a minor to an age-rated app; missing age checks; app-store vs app
// responsibility stories; a law's duties for chatbots and minors.
// Defaults are generic placeholders ("AI chat app", "Company A/B", "PLACE", "AGE X", "RATED 17+", "A law",
// "DATE"); pass the story's names, ages, ratings and attributed wording exactly (allegations worded as allegations).
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or seconds; without them fractions.
// Pills slide to stay inside x 135-840. Store page text: `store`, `app`, `appSub`, `rating` (badge, "17+"),
// `ratingWord`, `install`, `open`, `gateText`; ad card: `adApp`, `adSub`.
//  hook    cold open: at frame 0 the store page is already installing an app with a pulsing `rating` badge, the kid
//          wears an `age` tag from ~0.3 s, an `allege` pill ("THE LAWSUIT ALLEGES") sits on top; the install bar
//          finishes (~1.5 s), the dashed age-check slot gets a cross and blurred bubbles start.
//  story   `suit` header pill (suitCue) + ` · place` (placeCue); defendant chips `a` + `aSub` (aCue) and `b` + `bSub`
//          (bCue); the phone plays videos, the ad card slides up on adCue, a tap, then the screen swipes to the store
//          (storeCue).
//  gate    `rated` pill (ratedCue) vs `was` pill (ageCue; the kid gets `kidTag`); the kid walks through a dashed, empty
//          age gate (`gateText`) to the app icon; on checkCue `noCheck` + `noCheckSub` pill + open padlock; on
//          parentCue a bell card `noParent` with a cross.
//  chat    big phone chat with a generic bot avatar (`bot`); on toldCue the kid's bubble is outlined + `told` pill; on
//          stopCue bot bubbles keep streaming + `noStop` pill; on daysCue a calendar (`days`) flips; on flagCue the
//          chat blurs (`blurred`) under a warning card (`flagHead`, `flag`).
//  law     rule book (`bookTitle`) on a lectern with `law` + `since` pills (lawCue); a checklist card `listHead` with
//          rows `r1` (r1Cue), `r2` (r2Cue); on noneCue each row gets a red `notDone` tag; on askCue `ask` pill + coins.
//  caveat  dusk street: two towers `a` / `b` (text pills); `allegeHead` / `allegeSub` banner (allegeCue); bubbles
//          `aSays` (gCue) and `bSays` (pCue); on safeCue a phone with a shield and `safe` + `safeSub` pills.
const TAU = Math.PI * 2;

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const RED = '#ff5a52', APP = '#e8786a', INK = '#141829';
  const mode = P.mode || 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };

  // ---------------------------------------------------------------- helpers
  function text(str, x, y, kind, size, color, align = 'center') {
    ctx.font = H.font(kind, size); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y);
  }
  function fitted(str, x, y, kind, size, min, maxW, color, align = 'center') {
    const f = H.fitText(ctx, str, kind, size, min, maxW); ctx.font = f.font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  }
  function scaleAround(x, y, s, fn) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); }
  function pill(x, y, p, str, o = {}) { // centred pill, optional sub line; o.color fill, o.ink text colour
    if (p <= 0) return;
    const size = o.size || 30, sub = o.sub || '', subSize = Math.round(size * 0.72);
    ctx.font = H.font('display', size); let w = ctx.measureText(str).width;
    if (sub) { ctx.font = H.font('ui', subSize); w = Math.max(w, ctx.measureText(sub).width); }
    w = Math.min(o.maxW || 700, w + size * 1.4);
    x = w >= 705 ? 487 : clamp(x, 135 + w / 2, 840 - w / 2); // stay inside x 135-840
    const h = sub ? size * 1.25 + subSize * 1.3 + 16 : size * 1.75;
    scaleAround(x, y, Math.min(1.05, p), () => {
      roundRect(ctx, x - w / 2, y - h / 2, w, h, Math.min(h / 2, 26)); ctx.fillStyle = o.color || 'rgba(10,12,22,0.9)'; ctx.fill();
      if (!o.color) { ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.6); roundRect(ctx, x - w / 2, y - h / 2, w, h, Math.min(h / 2, 26)); ctx.stroke(); }
      const ink = o.ink || '#ffffff';
      if (sub) {
        fitted(str, x, y - subSize * 0.62, 'display', size, 18, w - size, ink);
        fitted(sub, x, y + size * 0.62, 'ui', subSize, 16, w - size, rgba(ink, 0.8));
      } else fitted(str, x, y + 1, 'display', size, 18, w - size, ink);
    });
  }
  function crossBadge(x, y, p, r = 24) {
    if (p <= 0) return; const k = H.easeOutBack(clamp(p));
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = RED; ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; const q = r * 0.38;
    ctx.beginPath(); ctx.moveTo(-q, -q); ctx.lineTo(q, q); ctx.moveTo(q, -q); ctx.lineTo(-q, q); ctx.stroke();
    ctx.restore();
  }
  function tag(x, y, p, str, o = {}) { // kit.drawLabel slid inside x 135-840
    if (p <= 0) return;
    const size = o.size || 24;
    ctx.save(); ctx.font = H.font('ui', size); ctx.letterSpacing = '1px'; const w = ctx.measureText(String(str)).width + size * 1.4; ctx.restore();
    K.drawLabel(ctx, w >= 705 ? 487 : clamp(x, 135 + w / 2, 840 - w / 2), y, p, Object.assign({ text: str }, o));
  }
  const blink = (seed) => ((t + seed) % 3.1) < 0.12;
  // generic chat-app icon centred at (x, y), side 100*s
  function appIcon(x, y, s, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -50, -50, 100, 100, 26); ctx.fillStyle = APP; ctx.fill();
    ctx.save(); roundRect(ctx, -50, -50, 100, 100, 26); ctx.clip();
    ctx.fillStyle = H.mixHex(APP, '#000000', 0.18); ctx.fillRect(12, -60, 60, 120);
    ctx.fillStyle = rgba('#ffffff', 0.13); ctx.fillRect(-60, -60, 130, 28); ctx.restore();
    ctx.fillStyle = '#ffffff'; roundRect(ctx, -26, -34, 36, 24, 9); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(-22, -2); ctx.lineTo(-6, -11); ctx.fill();
    ctx.fillStyle = rgba('#ffffff', 0.75); roundRect(ctx, -2, -24, 30, 20, 8); ctx.fill();
    const bl = o.blink ? 0.15 : 1;
    for (const ex of [-16, 16]) {
      ctx.beginPath(); ctx.ellipse(ex, 24, 8, 9 * bl, 0, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.beginPath(); ctx.arc(ex, 25, 4 * bl, 0, TAU); ctx.fillStyle = '#161927'; ctx.fill();
    }
    ctx.restore();
  }
  function ratingBadge(x, y, s, pulse = 0) {
    scaleAround(x, y, s * (1 + 0.06 * pulse), () => {
      K.glow(ctx, x, y, 70, RED, 0.25 * pulse);
      roundRect(ctx, x - 52, y - 30, 104, 60, 14); ctx.fillStyle = RED; ctx.fill();
      text(P.rating || '17+', x, y + 2, 'display', 38, '#ffffff');
    });
  }
  // the phone body; returns the screen rect
  function phone(x0, y0, x1, y1) {
    K.shadow(ctx, (x0 + x1) / 2, y1 + 8, x1 - x0, 0.3);
    roundRect(ctx, x0, y0, x1 - x0, y1 - y0, 44); ctx.fillStyle = '#12152a'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#2c3358'; roundRect(ctx, x0, y0, x1 - x0, y1 - y0, 44); ctx.stroke();
    const s = { x: x0 + 14, y: y0 + 14, w: x1 - x0 - 28, h: y1 - y0 - 28 };
    roundRect(ctx, s.x, s.y, s.w, s.h, 32); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    return s;
  }
  function clipScreen(s, fn) { ctx.save(); roundRect(ctx, s.x, s.y, s.w, s.h, 32); ctx.clip(); fn(); ctx.restore(); }
  function videoScreen(s, adP, tap) {
    const cx = s.x + s.w / 2;
    ctx.fillStyle = '#1b1f33'; ctx.fillRect(s.x, s.y, s.w, s.h);
    const vh = s.w * 0.56;
    ctx.fillStyle = '#2c3a6e'; ctx.fillRect(s.x, s.y + 40, s.w, vh);
    // abstract cartoon video: hills + bouncing ball
    ctx.fillStyle = '#3f7a5a'; ctx.beginPath(); ctx.ellipse(s.x + s.w * 0.3, s.y + 40 + vh, s.w * 0.45, vh * 0.35, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#356a4d'; ctx.beginPath(); ctx.ellipse(s.x + s.w * 0.8, s.y + 40 + vh, s.w * 0.4, vh * 0.28, 0, Math.PI, 0); ctx.fill();
    const by = s.y + 40 + vh * 0.55 - Math.abs(Math.sin(t * 3)) * vh * 0.3;
    ctx.beginPath(); ctx.arc(cx + Math.sin(t * 1.3) * 40, by, 18, 0, TAU); ctx.fillStyle = '#f0c040'; ctx.fill();
    ctx.fillStyle = rgba('#ffffff', 0.25); ctx.fillRect(s.x, s.y + 40 + vh - 8, s.w, 8);
    ctx.fillStyle = RED; ctx.fillRect(s.x, s.y + 40 + vh - 8, s.w * (0.2 + 0.05 * t % 0.6), 8);
    for (let i = 0; i < 4; i++) {
      const ry = s.y + 60 + vh + i * 92;
      roundRect(ctx, s.x + 18, ry, s.w * 0.42, 74, 10); ctx.fillStyle = ['#4a5585', '#6f5aa8', '#3f6f8f', '#7a5a4a'][i]; ctx.fill();
      roundRect(ctx, s.x + s.w * 0.42 + 34, ry + 10, s.w * 0.45, 14, 7); ctx.fillStyle = '#5b6380'; ctx.fill();
      roundRect(ctx, s.x + s.w * 0.42 + 34, ry + 36, s.w * 0.3, 12, 6); ctx.fillStyle = '#41475f'; ctx.fill();
    }
    if (adP > 0) {
      const ah = 190, ay = s.y + s.h - ah * H.easeOutBack(clamp(adP)) - 12;
      roundRect(ctx, s.x + 12, ay, s.w - 24, ah, 20); ctx.fillStyle = '#ffffff'; ctx.fill();
      roundRect(ctx, s.x + 28, ay + 16, 56, 30, 8); ctx.fillStyle = '#f0c040'; ctx.fill();
      text('Ad', s.x + 56, ay + 32, 'ui', 20, INK);
      appIcon(s.x + 80, ay + 112, 0.68, { blink: blink(0.3) });
      fitted(P.adApp || 'AI chat app', s.x + 128, ay + 88, 'display', 28, 18, s.w - 160, INK, 'left');
      fitted(P.adSub || 'Chat with characters', s.x + 128, ay + 120, 'ui', 20, 14, s.w - 160, '#5b6077', 'left');
      const bx = s.x + 128, bw = s.w - 160, bY = ay + 140;
      roundRect(ctx, bx, bY, bw, 36, 18); ctx.fillStyle = '#2f9e5b'; ctx.fill();
      text(P.install || 'Install', bx + bw / 2, bY + 18, 'ui', 20, '#ffffff');
      if (tap > 0 && tap < 1) { ctx.beginPath(); ctx.arc(bx + bw / 2, bY + 18, 20 + 50 * tap, 0, TAU); ctx.strokeStyle = rgba('#ffffff', 1 - tap); ctx.lineWidth = 5; ctx.stroke(); ctx.beginPath(); ctx.arc(bx + bw / 2, bY + 18, 16, 0, TAU); ctx.fillStyle = rgba('#000000', 0.25 * (1 - tap)); ctx.fill(); }
    }
  }
  function storeScreen(s, dl, pulse, o = {}) {
    const cx = s.x + s.w / 2;
    ctx.fillStyle = '#f2f4fa'; ctx.fillRect(s.x, s.y, s.w, s.h);
    ctx.fillStyle = '#e1e5f0'; ctx.fillRect(s.x, s.y, s.w, 76);
    fitted(P.store || 'App store', s.x + 30, s.y + 46, 'bold', 26, 18, s.w - 60, '#5b6077', 'left');
    appIcon(s.x + 80, s.y + 140, 0.85, { blink: blink(0.7) });
    fitted(P.app || 'Chat app', s.x + 140, s.y + 122, 'display', 34, 20, s.w - 160, INK, 'left');
    fitted(P.appSub || 'AI chat companion', s.x + 140, s.y + 160, 'ui', 21, 14, s.w - 160, '#5b6077', 'left');
    ratingBadge(s.x + 82, s.y + 232, 0.9, pulse);
    fitted(P.ratingWord || 'Mature', s.x + 145, s.y + 234, 'bold', 26, 16, s.w - 200, RED, 'left');
    // install bar
    const bx = s.x + 26, bw = s.w - 52, bY = s.y + 280;
    roundRect(ctx, bx, bY, bw, 60, 30); ctx.fillStyle = dl >= 1 ? '#2f9e5b' : '#dfe3ee'; ctx.fill();
    if (dl > 0 && dl < 1) { ctx.save(); roundRect(ctx, bx, bY, bw, 60, 30); ctx.clip(); ctx.fillStyle = '#2f9e5b'; ctx.fillRect(bx, bY, bw * dl, 60); ctx.restore(); }
    text(dl >= 1 ? (P.open || 'Open') : dl > 0 ? `${Math.round(dl * 100)}%` : (P.install || 'Install'), bx + bw / 2, bY + 31, 'display', 28, dl > 0.5 || dl >= 1 ? '#ffffff' : INK);
    // the "age check" slot: a dashed, empty box (nothing stops the install)
    if (o.gate !== false) {
      const gy = bY + 78;
      ctx.save(); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.strokeStyle = '#a3a9bf';
      roundRect(ctx, bx, gy, bw, 80, 18); ctx.stroke(); ctx.restore();
      fitted(P.gateText || 'Age check?', bx + bw / 2, gy + 40, 'bold', 28, 16, bw - 30, '#8a90a8');
    }
    for (let i = 0; i < 3; i++) { roundRect(ctx, bx, s.y + 470 + i * 34, bw * (i === 2 ? 0.6 : 1), 14, 7); ctx.fillStyle = '#d5d9e6'; ctx.fill(); }
  }
  function blurBars(x, y, w, rows, alpha = 1) {
    for (let i = 0; i < rows; i++) {
      const bw = w * (i % 3 === 2 ? 0.55 : 0.9);
      ctx.save(); ctx.filter = 'blur(3px)';
      roundRect(ctx, x, y + i * 26, bw, 15, 8); ctx.fillStyle = rgba('#9aa3bf', 0.85 * alpha); ctx.fill();
      ctx.restore();
    }
  }
  function kid(x, feet, o = {}) {
    K.drawPerson(ctx, x, feet, o.s || 1.05, { t, pose: o.pose || 'phone', walk: o.walk || 0, mood: o.mood || 'neutral',
      skin: 1, hair: 2, shirt: '#f0a64a', hairStyle: 'curly', seed: 41, look: o.look == null ? 0.6 : o.look, flip: o.flip });
  }
  function bedroom() {
    return K.world.room(ctx, { t, time: 'night', window: true, lamp: true, picture: false, plant: false, wall: '#232847', floor: '#181c36' });
  }
  function botAvatar(x, y, r) {
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.9, 0, 0, TAU); ctx.fillStyle = '#b79bff'; ctx.fill();
    const bl = blink(1.1) ? 0.15 : 1;
    for (const ex of [-r * 0.35, r * 0.35]) { ctx.beginPath(); ctx.ellipse(x + ex, y - 2, r * 0.13, r * 0.16 * bl, 0, 0, TAU); ctx.fillStyle = '#1a1530'; ctx.fill(); }
  }

  ctx.save();
  if (mode === 'hook') hook();
  else if (mode === 'story') story();
  else if (mode === 'gate') gate();
  else if (mode === 'chat') chat();
  else if (mode === 'law') law();
  else caveat();
  ctx.restore();

  // ================================================================ hook
  function hook() {
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 560, y: 740 }, { t: D, zoom: 1.0 }]);
    bedroom();
    const FY = 1035;
    kid(250, FY, { mood: t > 1.6 ? 'happy' : 'neutral' });
    K.glow(ctx, 270, FY - 190, 60, ACC, 0.3 + 0.1 * Math.sin(t * 5));
    const s = phone(470, 545, 865, 1050);
    const dl = clamp((t + 0.25) / 1.6);
    clipScreen(s, () => {
      storeScreen(s, dl, 0.5 + 0.5 * Math.sin(t * 6));
      // after the install the gate box is still empty: bubbles start (blurred)
      if (dl >= 1) {
        const k = clamp((t - 1.45) / 0.4);
        ctx.fillStyle = rgba('#1b1f33', 0.92 * k); ctx.fillRect(s.x, s.y + 76, s.w, s.h - 76);
        for (let i = 0; i < 4; i++) {
          const p = H.easeOutBack(clamp((t - 1.7 - i * 0.35) / 0.3)); if (p <= 0) continue;
          const me = i % 2 === 1, bw = s.w * 0.6, bx = me ? s.x + s.w - bw - 20 : s.x + 20, by = s.y + 130 + i * 92;
          scaleAround(me ? bx + bw : bx, by, p, () => { roundRect(ctx, bx, by, bw, 72, 18); ctx.fillStyle = me ? ACC : '#3a4160'; ctx.fill(); blurBars(bx + 16, by + 16, bw - 32, 2, 0.8); });
        }
      }
    });
    // the dashed "age check" box gets a cross as the bar sails past it
    if (dl > 0.55 && t < 1.5) crossBadge(s.x + s.w - 40, s.y + 398, (dl - 0.55) / 0.2, 26);
    const ap = K.popIn(t, 0.25, 0.4);
    tag(255, FY - 270, ap, P.age || 'AGE X', { size: 34, accent: true });
    pill(487, 470, K.popIn(t, 0.05, 0.4), P.allege || 'THE LAWSUIT ALLEGES', { size: 32 });
  }

  // ================================================================ story
  function story() {
    const tSuit = at(P.suitCue, 0.6) - 0.2, tA = at(P.aCue, 1.4) - 0.2, tB = at(P.bCue, 2.4) - 0.3, tPlace = at(P.placeCue, 3.4) - 0.2;
    const tAd = at(P.adCue, D * 0.65) - 0.3, tStore = at(P.storeCue, D * 0.88) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 520, y: 760 }]);
    bedroom();
    const FY = 1035;
    kid(250, FY, { mood: t > tStore ? 'happy' : 'neutral' });
    K.glow(ctx, 270, FY - 190, 60, ACC, 0.25 + 0.1 * Math.sin(t * 5));
    const s = phone(500, 640, 850, 1050);
    const sw = H.easeInOutCubic(clamp((t - tStore) / 0.45));
    clipScreen(s, () => {
      ctx.save(); ctx.translate(-s.w * sw, 0);
      videoScreen(s, clamp((t - tAd) / 0.45), clamp((t - tAd - 1.1) / 0.5));
      ctx.restore();
      if (sw > 0) { ctx.save(); ctx.translate(s.w * (1 - sw), 0); storeScreen(s, 0, 0.5 + 0.5 * Math.sin(t * 6), { gate: false }); ctx.restore(); }
    });
    // arrow ad -> store
    if (t > tAd + 1.0 && t < tStore + 0.8) {
      const k = clamp((t - tAd - 1.0) / 0.5);
      ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.globalAlpha = 1 - clamp((t - tStore) / 0.8);
      K.pathDraw(ctx, K.bezier(400, 820, 440, 760, 470, 760, 520, 820, 16), k); ctx.restore();
    }
    // header + defendant chips
    pill(487, 455, K.popIn(t, tSuit, 0.4), (P.suit || 'LAWSUIT') + (t > tPlace ? ' · ' + (P.place || 'PLACE') : ''), { size: 32, color: ACC, ink: INK });
    pill(300, 565, K.popIn(t, tA, 0.4), P.a || 'Company A', { size: 34, sub: P.aSub || 'defendant' });
    pill(680, 565, K.popIn(t, tB, 0.4), P.b || 'Company B', { size: 34, sub: P.bSub || 'defendant' });
  }

  // ================================================================ gate
  function gate() {
    const tR = at(P.ratedCue, 1.0) - 0.3, tAge = at(P.ageCue, 2.6) - 0.3, tC = at(P.checkCue, D * 0.6) - 0.4, tPar = at(P.parentCue, D * 0.85) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 500, y: 760 }]);
    bedroom();
    const FY = 1035, GX = 470;
    // app icon on a glowing pedestal (right)
    K.glow(ctx, 760, 850, 160, APP, 0.25 + 0.06 * Math.sin(t * 3));
    K.shadow(ctx, 760, FY, 190, 0.35);
    roundRect(ctx, 690, FY - 90, 140, 90, 10); ctx.fillStyle = '#2a3156'; ctx.fill();
    roundRect(ctx, 678, FY - 104, 164, 22, 8); ctx.fillStyle = '#4a5585'; ctx.fill();
    appIcon(760, FY - 175 + K.bob(t, 6, 1.6), 1.15, { blink: blink(0.2) });
    ratingBadge(800, FY - 250, 0.8, 0.5 + 0.5 * Math.sin(t * 6)); // badge text inside x 840
    // the age gate: a dashed, empty frame (no barrier inside)
    ctx.save(); ctx.setLineDash([14, 10]); ctx.lineWidth = 5; ctx.strokeStyle = rgba('#c9cee0', 0.7);
    ctx.beginPath(); ctx.moveTo(GX - 85, FY); ctx.lineTo(GX - 85, FY - 300); ctx.lineTo(GX + 85, FY - 300); ctx.lineTo(GX + 85, FY); ctx.stroke(); ctx.restore();
    roundRect(ctx, GX - 95, FY - 350, 190, 46, 12); ctx.fillStyle = '#2a3156'; ctx.fill();
    fitted(P.gateText || 'AGE CHECK', GX, FY - 326, 'ui', 24, 16, 170, '#c9cee0');
    // kid walks in, pauses before the gate, walks through it on the check cue
    const w1 = H.easeOutCubic(clamp(t / 1.8)), w2 = H.easeInOutCubic(clamp((t - tC) / 1.4));
    const kx = lerp(lerp(90, 300, w1), 620, w2);
    const walking = t < 1.8 || (w2 > 0 && w2 < 1);
    kid(kx, FY, { pose: walking ? 'stand' : 'phone', walk: walking ? t : 0, mood: 'happy' });
    const ap = K.popIn(t, tAge, 0.4);
    tag(kx, FY - 270, ap, P.kidTag || P.age || 'AGE X', { size: 30, accent: true });
    // no-check pill + open padlock on the gate
    const cp = K.popIn(t, tC, 0.4);
    if (cp > 0) { K.drawLock(ctx, GX, FY - 120, 0.75 * Math.min(1.05, cp), { open: 1 }); }
    // parent bell card (left, after the kid has left)
    const pp = K.popIn(t, tPar, 0.45);
    if (pp > 0) scaleAround(275, 760, Math.min(1.05, pp), () => {
      ctx.translate(40, 0); roundRect(ctx, 120, 690, 230, 150, 22); ctx.fillStyle = 'rgba(8,10,24,0.92)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba('#ffffff', 0.3); roundRect(ctx, 120, 690, 230, 150, 22); ctx.stroke();
      // bell
      ctx.fillStyle = '#c9cee0'; ctx.beginPath(); ctx.moveTo(205, 790); ctx.quadraticCurveTo(205, 718, 235, 715); ctx.quadraticCurveTo(265, 718, 265, 790); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(235, 798, 9, 0, TAU); ctx.fill(); roundRect(ctx, 195, 786, 80, 10, 5); ctx.fill();
      crossBadge(300, 730, (t - tPar - 0.3) / 0.3, 24);
      fitted(P.noParent || 'Parents not told', 235, 822, 'bold', 24, 16, 210, '#ffffff');
    });
    // top: rated vs actual age
    const rp = K.popIn(t, tR, 0.45), aq = K.popIn(t, tAge, 0.45);
    pill(300, 470, rp, P.rated || 'RATED 17+', { size: 40, color: RED });
    if (aq > 0) text('vs', 487, 472, 'display', 34, rgba('#ffffff', clamp(aq)));
    pill(672, 470, aq, P.was || 'USER WAS X', { size: 40, color: ACC, ink: INK });
    pill(487, 580, cp, P.noCheck || 'No real age check', { size: 30, sub: P.noCheckSub || 'the suit says' });
  }

  // ================================================================ chat
  function chat() {
    const tTold = at(P.toldCue, 2.4) - 0.3, tStop = at(P.stopCue, D * 0.4) - 0.3, tDays = at(P.daysCue, D * 0.7) - 0.3, tFlag = at(P.flagCue, D * 0.85) - 0.5;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 760 }]);
    bedroom();
    const FY = 1035;
    kid(140, FY, { s: 0.95, mood: t > tStop ? 'worried' : 'neutral', look: 0.8 });
    const s = phone(270, 500, 680, 1050);
    clipScreen(s, () => {
      ctx.fillStyle = '#1b1f33'; ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.fillStyle = '#262b45'; ctx.fillRect(s.x, s.y, s.w, 96);
      botAvatar(s.x + 60, s.y + 56, 26);
      fitted(P.bot || 'AI character', s.x + 100, s.y + 58, 'bold', 26, 16, s.w - 130, '#ffffff', 'left');
      // bubbles: kid's first (accent, right), then bot's keep streaming in after the stop cue
      const items = [{ me: false, at: 0 }, { me: true, at: 0.6, told: true }];
      for (let i = 0; i < 14; i++) items.push({ me: i % 4 === 3, at: tStop + 0.2 + i * 0.55 });
      const shown = items.filter((b) => t >= b.at);
      let y = s.y + s.h - 24;
      for (let k = shown.length - 1; k >= 0 && y > s.y + 100; k--) {
        const b = shown[k], p = H.easeOutBack(clamp((t - b.at) / 0.3)), bh = 64, bw = s.w * (b.me ? 0.5 : 0.66);
        const bx = b.me ? s.x + s.w - bw - 18 : s.x + 18, by = y - bh;
        scaleAround(b.me ? bx + bw : bx, by + bh, p, () => {
          roundRect(ctx, bx, by, bw, bh, 18); ctx.fillStyle = b.me ? ACC : '#3a4160'; ctx.fill();
          blurBars(bx + 14, by + 14, bw - 28, 2, b.me ? 0.5 : 0.8);
          if (b.told && t > tTold) { ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; roundRect(ctx, bx - 4, by - 4, bw + 8, bh + 8, 20); ctx.stroke(); }
        });
        y -= (bh + 14) * clamp((t - b.at) / 0.25);
      }
      // flag: everything blurs under a warning card
      const fk = clamp((t - tFlag) / 0.4);
      if (fk > 0) {
        ctx.fillStyle = rgba('#0b0d18', 0.82 * fk); ctx.fillRect(s.x, s.y + 96, s.w, s.h - 96);
        roundRect(ctx, s.x + s.w / 2 - 90, s.y + 140, 180, 40, 8); ctx.fillStyle = rgba('#000000', fk); ctx.fill();
        text(P.blurred || 'BLURRED', s.x + s.w / 2, s.y + 161, 'ui', 22, rgba('#ffffff', fk));
      }
    });
    // told pill (top) with a pointer to the kid's bubble
    pill(470, 455, K.popIn(t, tTold, 0.4), P.told || 'Said their age', { size: 32, color: ACC, ink: INK });
    // didn't stop pill
    pill(780, 620, K.popIn(t, tStop + 0.3, 0.4), P.noStop || "Didn't stop", { size: 30, color: RED });
    // calendar flipping on the days cue
    const dp = K.popIn(t, tDays, 0.4);
    if (dp > 0) scaleAround(790, 790, Math.min(1.05, dp), () => {
      const x0 = 715, y0 = 700, w = 150, h = 160;
      roundRect(ctx, x0, y0, w, h, 16); ctx.fillStyle = '#f2f4fa'; ctx.fill();
      ctx.save(); roundRect(ctx, x0, y0, w, h, 16); ctx.clip(); ctx.fillStyle = RED; ctx.fillRect(x0, y0, w, 44); ctx.restore();
      text(P.days || 'DAYS', x0 + w / 2, y0 + 23, 'ui', 22, '#ffffff');
      const flips = Math.max(0, (t - tDays) / 0.45), f = flips % 1, n = Math.floor(flips);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const on = (r * 4 + c) < Math.min(12, n + 1); roundRect(ctx, x0 + 14 + c * 32, y0 + 58 + r * 32, 24, 24, 5); ctx.fillStyle = on ? rgba(RED, 0.75) : '#d5d9e6'; ctx.fill(); }
      if (n < 11 && f < 0.3) { ctx.fillStyle = rgba('#ffffff', 0.6 * (1 - f / 0.3)); ctx.fillRect(x0, y0 + 44, w, h - 44); }
    });
    // warning card over the phone on the flag cue
    const fp = K.popIn(t, tFlag + 0.2, 0.45);
    if (fp > 0) scaleAround(475, 800, Math.min(1.05, fp), () => {
      roundRect(ctx, 255, 700, 440, 230, 24); ctx.fillStyle = 'rgba(8,10,24,0.95)'; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = RED; roundRect(ctx, 255, 700, 440, 230, 24); ctx.stroke();
      K.drawWarning(ctx, 330, 830, 0.6, { pulse: 0.5 + 0.5 * Math.sin(t * 5), shadow: false });
      fitted(P.flagHead || 'The suit alleges', 540, 745, 'ui', 26, 16, 270, rgba('#ffffff', 0.8));
      const lines = H.wrap(ctx, P.flag || 'Harmful chats', 'display', 34, 270);
      lines.slice(0, 4).forEach((ln, i) => text(ln, 540, 800 + i * 40 - (Math.min(4, lines.length) - 1) * 6, 'display', 34, '#ffffff'));
    });
  }

  // ================================================================ law
  function law() {
    const tLaw = at(P.lawCue, 0.8) - 0.3, t1 = at(P.r1Cue, D * 0.3) - 0.3, t2 = at(P.r2Cue, D * 0.5) - 0.3, tN = at(P.noneCue, D * 0.75) - 0.3, tAsk = at(P.askCue, D * 0.9) - 0.5;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 500, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', window: false, lamp: true, picture: false, plant: true, wall: '#262a4a', floor: '#1a1d36' });
    const FY = 1035;
    K.drawLectern(ctx, 285, FY, 0.95);
    const op = H.easeInOutCubic(clamp((t - tLaw) / 0.6));
    K.drawRulebook(ctx, 300, FY - 222, 0.62, { open: op, title: P.bookTitle || 'LAW' });
    K.glow(ctx, 262, FY - 300, 120, ACC, 0.18 * op);
    pill(487, 460, K.popIn(t, tLaw, 0.4), P.law || 'A chatbot law', { size: 32, color: ACC, ink: INK, maxW: 760 });
    pill(487, 548, K.popIn(t, tLaw + 0.5, 0.4), P.since || 'In force since DATE', { size: 26 });
    // checklist card (right)
    const cp = K.popIn(t, t1 - 0.2, 0.45);
    if (cp > 0) scaleAround(600, 760, Math.min(1.04, 0.7 + 0.3 * cp), () => {
      const x0 = 392, x1 = 812, y0 = 620, y1 = 920;
      roundRect(ctx, x0, y0, x1 - x0, y1 - y0, 24); ctx.fillStyle = '#f2f4fa'; ctx.fill();
      fitted(P.listHead || 'Bots must:', (x0 + x1) / 2, y0 + 42, 'ui', 26, 16, x1 - x0 - 40, '#5b6077');
      const rows = [{ txt: P.r1 || 'Rule one', t: t1 }, { txt: P.r2 || 'Rule two', t: t2 }];
      rows.forEach((r, i) => {
        const rp = K.popIn(t, r.t, 0.35); if (rp <= 0) return;
        const ry = y0 + 100 + i * 105;
        ctx.save(); ctx.globalAlpha = clamp(rp);
        ctx.beginPath(); ctx.arc(x0 + 46, ry + 20, 16, 0, TAU); ctx.fillStyle = ACC; ctx.fill();
        fitted(r.txt, x0 + 76, ry + 20, 'display', 30, 18, x1 - x0 - 100, INK, 'left');
        ctx.restore();
        const np = K.popIn(t, tN + i * 0.35, 0.35);
        if (np > 0) {
          scaleAround(x1 - 120, ry + 66, Math.min(1.05, np), () => {
            roundRect(ctx, x1 - 230, ry + 48, 210, 38, 19); ctx.fillStyle = RED; ctx.fill();
            fitted(P.notDone || 'Suit: not done', x1 - 125, ry + 68, 'ui', 22, 14, 190, '#ffffff');
          });
          crossBadge(x0 + 46, ry + 20, (t - tN - i * 0.35) / 0.3, 20);
        }
      });
    });
    // ask: damages pill + coins
    const ap = K.popIn(t, tAsk, 0.4);
    if (ap > 0) {
      for (let i = 0; i < 5; i++) {
        const ct = t - tAsk - i * 0.15; if (ct <= 0) continue;
        const cy = Math.min(1025, 880 + ct * ct * 900);
        K.drawCoin(ctx, 450 + i * 70, cy, 0.7, { spin: t * 4 + i });
      }
      pill(600, 985, ap, P.ask || 'Asks for damages', { size: 30, color: ACC, ink: INK });
    }
  }

  // ================================================================ caveat
  function caveat() {
    const tAl = at(P.allegeCue, 0.6) - 0.3, tG = at(P.gCue, D * 0.35) - 0.6, tP = at(P.pCue, D * 0.55) - 0.6, tS = at(P.safeCue, D * 0.8) - 0.6;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.03, x: 487, y: 760 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: 1010 });
    K.drawBuilding(ctx, 220, 1030, 0.8, { t, color: '#46507e', floors: 8, lit: 0.6 + 0.2 * Math.sin(t * 0.7) });
    K.drawBuilding(ctx, 760, 1030, 0.8, { t, color: '#5a4a7e', floors: 8, lit: 0.55 + 0.2 * Math.sin(t * 0.9 + 1) });
    tag(220, 1000, 1, P.a || 'Company A', { size: 26 });
    tag(760, 1000, 1, P.b || 'Company B', { size: 26 });
    // banner with a level balance
    const bp = K.popIn(t, tAl, 0.45);
    if (bp > 0) scaleAround(487, 480, Math.min(1.04, bp), () => {
      roundRect(ctx, 150, 420, 674, 120, 24); ctx.fillStyle = '#f2f4fa'; ctx.fill();
      // balance glyph
      const bx = 212, by = 482, tilt = 0.12 * Math.sin(t * 1.6) * Math.exp(-(t - tAl) * 0.8);
      ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(bx, by - 34); ctx.lineTo(bx, by + 32); ctx.moveTo(bx - 22, by + 32); ctx.lineTo(bx + 22, by + 32); ctx.stroke();
      ctx.save(); ctx.translate(bx, by - 30); ctx.rotate(tilt); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.stroke();
      for (const sx of [-40, 40]) { ctx.beginPath(); ctx.arc(sx, 18, 14, 0, Math.PI); ctx.fillStyle = ACC; ctx.fill(); }
      ctx.restore();
      fitted(P.allegeHead || 'ALLEGATIONS, NOT FINDINGS', 548, 462, 'display', 36, 20, 470, INK);
      fitted(P.allegeSub || 'Nothing proven in court', 548, 508, 'ui', 26, 16, 470, '#5b6077');
    });
    // bubbles from the towers
    const gp = K.popIn(t, tG, 0.4);
    if (gp > 0) {
      const done = t > tG + 0.9, dots = '.'.repeat(1 + Math.floor((t * 3) % 3));
      K.drawSpeechBubble(ctx, 250, 680, 1, { text: done ? (P.aSays || 'No comment yet') : dots, size: 28, maxW: 250, tail: 'left', pop: Math.min(1.05, gp) });
    }
    const pp = K.popIn(t, tP, 0.4);
    if (pp > 0) {
      const done = t > tP + 0.9, dots = '.'.repeat(1 + Math.floor((t * 3) % 3));
      K.drawSpeechBubble(ctx, 730, 680, 1, { text: done ? (P.bSays || 'No reply') : dots, size: 28, maxW: 230, tail: 'right', pop: Math.min(1.05, pp) });
    }
    // phone with a shield: Safe Mode, added since (per the suit)
    const sp = K.popIn(t, tS, 0.45);
    if (sp > 0) {
      scaleAround(487, 1000, Math.min(1.05, sp), () => {
        K.drawPhone(ctx, 487, 1030, 0.95, { t: t - tS, bubbles: 2, screen: 'chat' });
        K.drawShield(ctx, 487, 950, 0.62, { check: clamp((t - tS - 0.4) / 0.5) });
      });
      pill(487, 752, sp, P.safe || 'New safety mode', { size: 32, color: ACC, ink: INK, sub: P.safeSub || 'added since, the suit says' });
    }
  }
}
