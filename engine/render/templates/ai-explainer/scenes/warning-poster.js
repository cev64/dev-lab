// Scene "warning-poster" (full frame). "A public warning campaign is called for": a night street with a big billboard
// on posts where a warning poster goes up. The poster (text + simple kit icons, no logos): a `head` banner, a phone
// with chat bubbles, two rows (a warning triangle + `warn`, a shield + `guide`) and a small `tag` sticker ("PROPOSED")
// so it never reads as a running campaign. First used 2026-12-27 ("mind-chatbots": a charity calls for a public
// health warning about AI chatbots). Organisations appear only as TEXT pills; people are generic kit cartoons and the
// quoted speaker is never drawn.
// modes (params.mode):
//   call   (1 beat) a worker on a step ladder pastes the poster up (it unrolls top to bottom from the start); `who`
//          pill on whoCue; the two rows tick in on warnCue / guideCue; the worker steps down and admires it.
//   quote  (best as a 2-beat span) the poster is up; a passer-by walks in and stops to read it. On pctCue a stat panel
//          counts up to `pct`% with `pctLabel` + `pctSource`; on quoteCue it gives way to a verbatim quote card
//          (`quote` / `by`, revealed word by word; only when `quote` is given); on callCue the card folds away and a
//          `stamp` lands on the poster; on janCue a calendar page (`month`) pops beside it with the `next` pill.
//          Ends settled.
// params (all optional): mode ("call"), head ("PUBLIC WARNING"), warn ("The risks"), guide ("How to stay safe"),
//   tag ("PROPOSED"), who ("Organisation"), pct (75; "" or null hides the stat panel), pctLabel ("of people surveyed
//   agree"), pctSource ("Survey, DATE"), quote (none: no quote card), by ("Spokesperson"), stamp ("CALLED FOR"),
//   month ("JAN"), next ("First findings due"), cues whoCue, warnCue, guideCue, pctCue, quoteCue, callCue, janCue.
//   "" hides a pill / sticker / stamp / calendar. Defaults are generic placeholders: pass the story's names,
//   verbatim quote and published figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the city background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-27).
// Helpers worth reusing: poster (billboard poster with two icon rows), ladder, rectStamp (rubber stamp that slams in),
//   wrapText (shrink-to-fit wrapped text), calendar page (inline in quote mode).
// Fits: calls for a warning label / public campaign, safety guidance, a regulator or charity asking for rules,
//   survey results + a quote + "what happens next".
const INK = '#1c2033', PAPER = '#f4f1e8', RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const call = (P.mode || 'call') === 'call';
  const pick = (v, d) => (v == null ? d : String(v));
  const FIT = P.fit == null ? 0.86 : +P.fit;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 730 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 990 });
  if (FIT !== 1) { ctx.translate(487, 1030); ctx.scale(FIT, FIT); ctx.translate(-487, -1030); }

  // billboard
  const BX = 150, BY = 530, BW = 600, BH = 400;
  ctx.fillStyle = '#2b3150'; ctx.fillRect(BX + 90, BY + BH, 22, 1000 - BY - BH); ctx.fillRect(BX + BW - 112, BY + BH, 22, 1000 - BY - BH);
  panel(ctx, H, BX - 16, BY - 16, BW + 32, BH + 32, 14, '#3a4166');
  panel(ctx, H, BX, BY, BW, BH, 8, '#232846');
  // lamp above the board
  K.glow(ctx, BX + BW / 2, BY - 10, 360, '#fff3c8', 0.18);

  // poster unroll (call) or already up (quote)
  const unroll = call ? H.easeInOutCubic(H.clamp((t - 0.1) / 2.4)) : 1;
  const tWarn = call ? at(P.warnCue, D * 0.5) - 0.2 : -1, tGuide = call ? at(P.guideCue, D * 0.75) - 0.2 : -1;
  ctx.save();
  ctx.beginPath(); ctx.rect(BX, BY, BW, BH * unroll); ctx.clip();
  poster(ctx, H, K, BX, BY, BW, BH, t, P, ACC, tWarn, tGuide);
  ctx.restore();
  if (call && unroll < 1) { // the roll edge
    const ry = BY + BH * unroll;
    panel(ctx, H, BX - 6, ry - 14, BW + 12, 28, 14, '#e8e3d3'); panel(ctx, H, BX - 6, ry - 4, BW + 12, 8, 4, '#cfc8b4');
  }

  if (call) {
    // worker on a ladder at the right, brushing the poster on, then on the ground admiring it
    const down = t > Math.min(3.0, D * 0.45), tDown = Math.min(3.0, D * 0.45);
    ladder(ctx, H, 850, 1000);
    if (!down) {
      const by = BY + BH * unroll;
      K.drawPerson(ctx, 850, 1000 - 220, 1.15, { t, pose: 'point', mood: 'neutral', skin: 2, hair: 3, shirt: 1, hairStyle: 'short', flip: true, seed: 2 });
      // brush on a pole
      ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(790, 660); ctx.lineTo(760 - 10 * Math.sin(t * 8), Math.min(by, BY + BH - 20)); ctx.stroke();
    } else {
      K.drawPerson(ctx, 860, 1035, 1.25, { t, pose: t > tDown + 2 ? 'cheer' : 'stand', walk: t < tDown + 0.6 ? t : null, mood: 'happy', skin: 2, hair: 3, shirt: 1, hairStyle: 'short', flip: true, seed: 2 });
    }
    const wk = Math.min(1.05, K.popIn(t, at(P.whoCue, 1.5) - 0.2, 0.4));
    pill(ctx, K, 450, 508, wk, pick(P.who, 'Organisation'), 26, true);
  } else {
    const hasQuote = P.quote != null && P.quote !== '', hasPct = P.pct !== '' && P.pct !== null;
    const tPct = at(P.pctCue, 1.5) - 0.3, tQuote = at(P.quoteCue, D * 0.4) - 0.3, tCall = at(P.callCue, D * 0.65) - 0.2, tJan = at(P.janCue, D * 0.8) - 0.2;
    // passer-by walks in from the left and stops to read
    const wx = Math.min(130, -80 + t * 110);
    K.drawPerson(ctx, wx, 1035, 1.25, { t, pose: t > 3.5 ? 'phone' : 'stand', walk: wx < 130 ? t : null, mood: 'neutral', skin: 0, hair: 4, shirt: 4, hairStyle: 'long', seed: 9, look: 0.5 });
    // stat panel (pct %)
    const pk = hasPct ? Math.min(1, K.popIn(t, tPct, 0.45)) * (1 - H.clamp((t - (hasQuote ? tQuote : tCall)) / 0.3)) : 0;
    if (pk > 0) {
      scaleAt(ctx, 450, 720, pk, () => {
        panel(ctx, H, 190, 512, 520, 380, 26, 'rgba(10,12,24,0.94)', H.rgba(ACC, 0.7), 3);
        const v = Math.round((+P.pct || (P.pct == null ? 75 : 0)) * H.easeOutCubic(H.clamp((t - tPct) / 0.9)));
        ctx.font = K.font.display(120); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(v + '%', 450, 650);
        // meter
        panel(ctx, H, 240, 722, 420, 18, 9, 'rgba(255,255,255,0.15)');
        panel(ctx, H, 240, 722, Math.max(18, 420 * v / 100), 18, 9, ACC);
        wrapText(ctx, H, pick(P.pctLabel, 'of people surveyed agree'), 450, 792, 'bold', 30, 460, '#ffffff', 1.15, 2);
        ctx.font = K.font.body(22); ctx.fillStyle = '#aab0c8'; ctx.fillText(pick(P.pctSource, 'Survey, DATE'), 450, 858);
      });
    }
    // quote card
    const qk = !hasQuote ? 0 : Math.min(1, K.popIn(t, tQuote, 0.45)) * (1 - H.clamp((t - tCall) / 0.35));
    if (qk > 0) {
      scaleAt(ctx, 450, 730, qk, () => {
        panel(ctx, H, 160, 540, 580, 380, 26, PAPER);
        ctx.font = K.font.display(110); ctx.fillStyle = ACC; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText('\u201C', 190, 650);
        const q = String(P.quote);
        const words = q.split(' '), n = Math.ceil(H.clamp((t - tQuote) / 1.6) * words.length);
        // lay out the full text, reveal word by word (layout stays fixed)
        const lines = H.wrap(ctx, '\u201C' + q + '\u201D', 'bold', 36, 500);
        ctx.font = H.font('bold', 36); ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        let shown = 0; const y0 = 660;
        lines.forEach((ln, li) => {
          let x = 200; for (const w of ln.split(' ')) { if (shown < n) ctx.fillText(w, x, y0 + li * 46); x += ctx.measureText(w + ' ').width; shown++; }
        });
        ctx.font = K.font.ui(22); ctx.fillStyle = '#4a5070'; ctx.textAlign = 'left';
        wrapText(ctx, H, '\u2014 ' + pick(P.by, 'Spokesperson').replace(/^[\u2014\u2013-]\s*/, ''), 450, 872, 'ui', 24, 520, '#4a5070', 1.2, 2);
      });
    }
    // stamp on the poster
    const stamp = pick(P.stamp, 'CALLED FOR');
    if (t > tCall && stamp) rectStamp(ctx, H, K, 392, 668, H.clamp((t - tCall) / 0.5), stamp, RED, -0.1, 38);
    // calendar page
    const month = pick(P.month, 'JAN');
    const ck = month ? Math.min(1.05, K.popIn(t, tJan, 0.45)) : 0;
    if (ck > 0) {
      // to the right of the board (the poster rows stay readable)
      ctx.save(); ctx.translate(195, 0);
      scaleAt(ctx, 645, 790, ck, () => {
        panel(ctx, H, 572, 700, 146, 170, 16, PAPER);
        panel(ctx, H, 572, 700, 146, 50, 16, RED); ctx.fillStyle = RED; ctx.fillRect(572, 726, 146, 24);
        ctx.font = K.font.display(30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(month, 645, 727);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) panel(ctx, H, 586 + c * 25, 768 + r * 30, 18, 18, 4, '#d8d3c4');
        for (const rx of [600, 690]) { panel(ctx, H, rx - 6, 688, 12, 28, 6, '#9aa1bd'); }
      });
      ctx.restore();
    }
    if (!month || ck > 0) pill(ctx, K, 520, 975, Math.min(1.05, K.popIn(t, tJan + 0.35, 0.4)), pick(P.next, 'First findings due'), 24, true);
  }
  ctx.restore();
}

function poster(ctx, H, K, x, y, w, h, t, P, ACC, tWarn, tGuide) {
  panel(ctx, H, x + 8, y + 8, w - 16, h - 16, 6, PAPER);
  panel(ctx, H, x + 8, y + 8, w - 16, 84, 6, INK);
  ctx.font = K.font.display(36); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let s = 36; const head = P.head == null ? 'PUBLIC WARNING' : String(P.head);
  while (s > 22 && ctx.measureText(head).width > w - 70) { s -= 2; ctx.font = K.font.display(s); }
  ctx.fillText(head, x + w / 2, y + 52);
  // phone with a chat bubble on the left
  K.drawPhone(ctx, x + 110, y + 330, 0.85, { t: 9, bubbles: 3, shadow: false });
  // rows
  const rows = [{ text: P.warn == null ? 'The risks' : String(P.warn), at: tWarn, icon: 'warn' }, { text: P.guide == null ? 'How to stay safe' : String(P.guide), at: tGuide, icon: 'shield' }];
  rows.forEach((r, i) => {
    const ry = y + 160 + i * 120;
    const k = r.at < 0 ? 1 : Math.min(1, K.popIn(t, r.at, 0.4));
    if (k <= 0) { panel(ctx, H, x + 220, ry + 10, 320, 16, 8, '#ddd8ca'); panel(ctx, H, x + 220, ry + 40, 220, 16, 8, '#ddd8ca'); return; }
    scaleAt(ctx, x + 250, ry + 35, k, () => {
      if (r.icon === 'warn') K.drawWarning(ctx, x + 250, ry + 70, 0.5, { shadow: false });
      else K.drawShield(ctx, x + 250, ry + 72, 0.5, { check: 1, shadow: false });
      wrapText(ctx, H, r.text, x + 430, ry + 36, 'bold', 32, 300, INK, 1.1, 2, 'center', 22);
    });
  });
  // PROPOSED sticker
  const tag = P.tag == null ? 'PROPOSED' : P.tag;
  if (tag) {
    ctx.save(); ctx.translate(x + w - 110, y + 122); ctx.rotate(-0.06);
    panel(ctx, H, -90, -24, 180, 48, 10, ACC);
    ctx.font = K.font.display(24); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tag, 0, 2);
    ctx.restore();
  }
}
function ladder(ctx, H, x, y) {
  ctx.strokeStyle = '#9aa1bd'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 50, y); ctx.lineTo(x - 25, y - 240); ctx.moveTo(x + 50, y); ctx.lineTo(x + 25, y - 240); ctx.stroke();
  ctx.lineWidth = 6; for (let i = 1; i < 5; i++) { const yy = y - i * 48, d = 50 - i * 5; ctx.beginPath(); ctx.moveTo(x - d, yy); ctx.lineTo(x + d, yy); ctx.stroke(); }
}
function pill(ctx, K, x, y, k, text, size = 26, dot = false) { if (k > 0.01 && text) K.drawLabel(ctx, x, y, k, { text: String(text), size, dot }); }
function panel(ctx, H, x, y, w, h, r, fill, stroke, lw = 3) {
  H.roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; H.roundRect(ctx, x, y, w, h, r); ctx.stroke(); }
}
function scaleAt(ctx, x, y, s, fn) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); fn(); ctx.restore(); }
function wrapText(ctx, H, str, x, y, kind, size, maxW, color, lh = 1.18, maxLines = 3, align = 'center', minSize = 20) {
  let s = size, lines;
  for (; s >= minSize; s -= 2) { lines = H.wrap(ctx, String(str), kind, s, maxW); if (lines.length <= maxLines) break; }
  ctx.font = H.font(kind, s); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  const y0 = y - ((lines.length - 1) * s * lh) / 2;
  lines.forEach((ln, i) => ctx.fillText(ln, x, y0 + i * s * lh));
}
function rectStamp(ctx, H, K, x, y, k, text, col, rot = -0.08, size = 40) {
  if (k <= 0) return;
  const land = H.clamp(k);
  const sc = 1 + 1.2 * Math.pow(1 - H.easeOutCubic(H.clamp(land / 0.6)), 2);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = H.clamp(land / 0.3);
  ctx.font = K.font.display(size);
  const w = ctx.measureText(text).width + 56, h = size * 1.7;
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; H.roundRect(ctx, -w / 2, -h / 2, w, h, 12); ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = col; H.roundRect(ctx, -w / 2, -h / 2, w, h, 12); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3);
  ctx.restore();
}
