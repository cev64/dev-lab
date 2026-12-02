// Scene "court-ai-phone" (full frame; promoted to the library from the 2026-12-02 AI-lawyer-in-court explainer). A generic cartoon courtroom (kit world): a cartoon judge behind the bench and a
// cartoon lawyer at a lectern who answers the judge by typing into his phone and reading the AI's reply off the
// screen. A big phone call-out (left) shows the chat (question typed, typing dots, reply bars) and little answer cards
// fly from it to the lawyer, who reads them out. Nobody is a real person; no seals, no logos; speech is never put in
// anyone's mouth (bubbles hold "?" or placeholder bars only; what was said goes in attributed pills / quote cards).
// Fits: "someone let an AI talk for them" stories (court, hearing, interview, exam, meeting).
// Modes (params.mode):
//   (all modes) `app` names the chat in the phone call-out ("AI assistant").
//   hook   cold open: phone already answering, cards flying, lawyer reading, judge's "?" + `hookTag` pill.
//   story  (2-beat span) `case` + `court` pills; judge asks ("?"), lawyer types, clock while he waits, reads the reply;
//          beat 2: `pause` pill, type/wait/read loop, then up to 3 attributed pills `asks` [{text, cue}], then `kept`.
//          cues: caseCue, courtCue, askCue, typeCue, waitCue, readCue, pauseCue, keptCue
//   side   the lawyer's explanation: verbatim `quote` + `quoteBy`, a stack of records streams into an offline phone,
//          `toldTag` pill, `records` label, `offline` pill. cues: quoteCue, toldCue, recordsCue, offlineCue
//   order  a written ORDER sheet: `orderHead`, verbatim `orderQuote` (accent) + `orderBy`; then 3 outcome chips
//          `chips` [{text, cue, kind: cross|check|plain}].  cues: quoteCue + per-chip cue
//   rule   a sign drops on the bench (`sign`, crossed phone icon), NEW RULE stamp (`stamp`), who-chips `who` [{text, cue}],
//          then a footnote card (`noteHead`, verbatim `note`) that a generic bot reads. cues: signCue, noteCue, botCue
//          (`who` cues default to just after the sign).
// Defaults are generic placeholders ("The case", "Court", "Quote goes here", "Name, where", "ORDER", "Outcome one"..);
// pass the story's names, verbatim quotes and published facts. Cue params are narration words ("word#n" = the (n+1)th
// time spoken) or seconds; without them fixed times / fractions of the scene. Text stays inside the safe box after the
// template's 1.10-1.15x zoom.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {};
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const E = { ctx, t, info, H, K, P, at, D: info.duration, ACC: info.accent };
  ctx.save();
  const m = P.mode || 'hook';
  if (m === 'story') story(E);
  else if (m === 'side') side(E);
  else if (m === 'order') order(E);
  else if (m === 'rule') rule(E);
  else hook(E);
  ctx.restore();
}

// ------------------------------------------------------------------ layout + shared drawing
const ROBE = '#1b1d29';
const JX = 360;                       // judge x (behind the bench)
const LX = 740, LY = 1040, LS = 1.4;  // lawyer at the lectern
const PH = { cx: 300, top: 668, w: 270, h: 372 }; // phone call-out
const MOUTH = { x: LX - 8, y: 770 };

function pop(K, t, a, dur = 0.4) { return Math.min(1.05, Math.max(0, K.popIn(t, a, dur))); }
function panel(ctx, H, x, y, w, h, r, fill, stroke, lw = 3) {
  H.roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; H.roundRect(ctx, x, y, w, h, r); ctx.stroke(); }
}
function wrapText(ctx, H, str, x, y, kind, size, maxW, color, lh = 1.18, maxLines = 3, align = 'center', minSize = 22) {
  let s = size, lines;
  for (; s >= minSize; s -= 2) { lines = H.wrap(ctx, String(str), kind, s, maxW); if (lines.length <= maxLines) break; }
  ctx.font = H.font(kind, s); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle';
  const y0 = y - ((lines.length - 1) * s * lh) / 2;
  lines.forEach((ln, i) => ctx.fillText(ln, x, y0 + i * s * lh));
  return { size: s, lines };
}
// x for a centre-anchored kit label so the pill stays inside x 135..840 (safe box under the template zoom + scene camera)
function fitX(ctx, H, x, text, size, dot) {
  ctx.save(); ctx.font = H.font('ui', size); ctx.letterSpacing = '1px';
  const w = ctx.measureText(String(text)).width + size * 1.4 + (dot ? size * 0.8 : 0); ctx.restore();
  return H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2));
}
function dim(ctx, a) { ctx.fillStyle = `rgba(5,6,14,${a})`; ctx.fillRect(0, 0, 1080, 1920); }

function judge(ctx, K, room, t, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, room.bench.y + 4); ctx.clip();
  K.drawPerson(ctx, o.x || JX, room.bench.y + 170, 1.3, Object.assign({ t, shirt: ROBE, hairStyle: 'bun', skin: 1, hair: 3, seed: 4, look: 0.7 }, o));
  ctx.restore();
}
function lawyer(ctx, K, t, o = {}) {
  K.drawPerson(ctx, o.x || LX, LY, LS, Object.assign({ t, shirt: '#2c3e6b', hairStyle: 'short', skin: 3, hair: 0, seed: 9, look: -0.5, flip: false }, o));
  K.drawLectern(ctx, o.x || LX, LY + 6, 0.82);
}
// "?" bubble near the judge's head
function judgeAsk(ctx, K, k) { if (k > 0) K.drawSpeechBubble(ctx, JX + 52, 470, 1, { text: '?', size: 46, tail: 'left', pop: Math.min(1.05, k) }); }
// lawyer's reading bubble: placeholder lines scrolling (never words)
function readBubble(ctx, H, t, k, ACC) {
  if (k <= 0) return;
  const x = LX - 10, y = 650, w = 200, h = 80;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-40, h / 2 - 4); ctx.lineTo(-58, h / 2 + 30); ctx.lineTo(-14, h / 2 - 4); ctx.closePath(); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  panel(ctx, H, -w / 2, -h / 2, w, h, 26, '#f4f6fb');
  ctx.save(); H.roundRect(ctx, -w / 2 + 14, -h / 2 + 10, w - 28, h - 20, 12); ctx.clip();
  const sc = (t * 22) % 26;
  for (let i = 0; i < 4; i++) {
    const yy = -h / 2 + 18 + i * 26 - sc, ww = (i + Math.floor(t * 22 / 26)) % 3 === 0 ? 0.6 : 0.85;
    H.roundRect(ctx, -w / 2 + 22, yy, (w - 44) * ww, 11, 5.5); ctx.fillStyle = i === 1 ? ACC : '#3b4672'; ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}
// the phone call-out. st: {q 0..1 (question typed), dots bool, reply 0..1, glow 0..1, k pop, title, offline}
function callout(E, st) {
  const { ctx, t, H, K, ACC } = E;
  const k = st.k == null ? 1 : st.k;
  if (k <= 0) return;
  const { cx, top, w, h } = PH;
  ctx.save();
  ctx.translate(cx, top + h); ctx.scale(k, k); ctx.translate(-cx, -(top + h));
  if (st.glow > 0) K.glow(ctx, cx, top + h / 2, 260, ACC, 0.35 * st.glow);
  panel(ctx, H, cx - w / 2, top, w, h, 38, '#141729', '#3a3f5c', 5);
  panel(ctx, H, cx - w / 2 + 12, top + 12, w - 24, h - 24, 28, '#0c0f1f');
  // title bar: small bot face + name
  const bx = cx - w / 2 + 44, by = top + 50;
  ctx.beginPath(); ctx.arc(bx, by, 20, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  ctx.fillStyle = '#0c0f1f'; for (const dx of [-7, 7]) { ctx.beginPath(); ctx.arc(bx + dx, by - 2, 4, 0, Math.PI * 2); ctx.fill(); }
  ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  { const f = H.fitText(ctx, st.title || E.P.app || 'AI assistant', 'ui', 26, 18, w - 110); ctx.font = f.font; ctx.fillText(f.text, bx + 32, by + 1); }
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(cx - w / 2 + 12, top + 84, w - 24, 2);
  // question bubble (right, accent) with typed bars
  if (st.q > 0) {
    const qw = 170, qx = cx + w / 2 - 28 - qw, qy = top + 104;
    panel(ctx, H, qx, qy, qw, 62, 20, ACC);
    const n = Math.min(1, st.q);
    H.roundRect(ctx, qx + 16, qy + 16, (qw - 32) * Math.min(1, n * 2), 10, 5); ctx.fillStyle = 'rgba(20,24,41,0.7)'; ctx.fill();
    if (n > 0.5) { H.roundRect(ctx, qx + 16, qy + 36, (qw - 70) * (n - 0.5) * 2, 10, 5); ctx.fill(); }
  }
  // typing dots
  if (st.dots) {
    const dx = cx - w / 2 + 28, dy = top + 186;
    panel(ctx, H, dx, dy, 96, 46, 20, '#2a2f48');
    for (let d = 0; d < 3; d++) { ctx.beginPath(); ctx.arc(dx + 26 + d * 22, dy + 23 - 4 * Math.sin(t * 9 - d), 6, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  }
  // reply bubble (left) with bars filling in
  if (st.reply > 0) {
    const rx = cx - w / 2 + 28, ry = top + 186, rw = w - 70, rh = 150;
    const k2 = Math.min(1, st.reply * 3);
    ctx.save(); ctx.globalAlpha = k2;
    panel(ctx, H, rx, ry, rw, rh * Math.min(1, 0.4 + st.reply), 22, '#2a2f48');
    const bars = [0.9, 0.75, 0.85, 0.55];
    bars.forEach((b, i) => {
      const u = H.clamp(st.reply * 4 - i);
      if (u <= 0) return;
      H.roundRect(ctx, rx + 18, ry + 20 + i * 30, (rw - 36) * b * u, 12, 6); ctx.fillStyle = i === 0 ? '#ffffff' : 'rgba(255,255,255,0.7)'; ctx.fill();
    });
    ctx.restore();
  }
  // home bar
  H.roundRect(ctx, cx - 40, top + h - 34, 80, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill();
  ctx.restore();
}
// dotted link phone -> lawyer's hands, with answer cards flying along it while he reads
function link(E, k, flying) {
  const { ctx, t, H, ACC } = E;
  if (k <= 0) return;
  const x0 = PH.cx + PH.w / 2 - 6, y0 = PH.top + 120, x1 = LX - 20, y1 = 830;
  const cxp = (x0 + x1) / 2, cyp = Math.min(y0, y1) - 120;
  ctx.save(); ctx.globalAlpha = Math.min(1, k);
  ctx.setLineDash([4, 14]); ctx.lineCap = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = H.rgba(ACC, 0.7);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cxp, cyp, x1, y1); ctx.stroke(); ctx.setLineDash([]);
  if (flying > 0) {
    for (let i = 0; i < 3; i++) {
      const u = ((t * 0.9) + i / 3) % 1;
      const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cxp + u * u * x1;
      const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cyp + u * u * y1;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.15 + u * 0.3); ctx.globalAlpha = Math.min(1, k) * flying * Math.sin(u * Math.PI);
      panel(ctx, H, -36, -22, 72, 44, 10, '#f4f6fb');
      H.roundRect(ctx, -24, -10, 48, 7, 3.5); ctx.fillStyle = ACC; ctx.fill();
      H.roundRect(ctx, -24, 4, 34, 7, 3.5); ctx.fillStyle = '#3b4672'; ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}
function gavel(ctx, K, room, x = 600) { K.drawGavel(ctx, x, room.bench.y + 4, 0.8, { hit: 1, shadow: false }); }

// ------------------------------------------------------------------ modes
function hook(E) {
  const { ctx, t, H, K, P, D, ACC } = E;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.02, x: 500, y: 740 }]);
  const room = K.world.courtroom(ctx, { t });
  judge(ctx, K, room, t, { pose: 'stand', mood: 'shocked', look: 0.8 });
  gavel(ctx, K, room);
  judgeAsk(ctx, K, 1);
  lawyer(ctx, K, t, { pose: 'phone', typing: 0, talk: 0.55 + 0.45 * Math.sin(t * 11), mood: 'neutral' });
  callout(E, { q: 1, reply: 1, glow: 0.6 + 0.4 * Math.sin(t * 4) });
  link(E, 1, 1);
  readBubble(ctx, H, t, 1, ACC);
  const tk = pop(K, t, 0.25);
  if (tk > 0) K.drawLabel(ctx, fitX(ctx, H, PH.cx + 10, P.hookTag || 'Answers from AI', 30), PH.top - 14, tk, { text: P.hookTag || 'Answers from AI', size: 30, accent: true });
}

function story(E) {
  const { ctx, t, H, K, P, at, D, ACC, info } = E;
  const b2 = (info.beats && info.beats[1]) ? info.beats[1].t0 : D * 0.5;
  const tCase = at(P.caseCue, b2 * 0.13) - 0.2, tCourt = at(P.courtCue, b2 * 0.38) - 0.2;
  const tAsk = at(P.askCue, b2 * 0.53) - 0.3;
  const tType = at(P.typeCue, b2 * 0.66) - 0.15, tWait = at(P.waitCue, b2 * 0.78) - 0.1, tRead = at(P.readCue, b2 * 0.83) - 0.1;
  const tPause = at(P.pauseCue, b2 + 0.3) - 0.25, tKept = at(P.keptCue, D - 1.5) - 0.25;
  const asks = (P.asks || [{ text: 'Asked: using AI?' }, { text: 'Answer: yes' }, { text: 'Told: speak for yourself' }]).slice(0, 3);
  const tAsks = asks.map((a, i) => at(a.cue, b2 + 2 + i * 1.6) - 0.25);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: b2, zoom: 1.03, x: 500, y: 740 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  const room = K.world.courtroom(ctx, { t });

  // phone loop: beat 1 one pass (type -> wait -> read); beat 2 repeats every 3.2 s
  let st = 'idle', loopT = 0;
  if (t >= tType && t < tWait) st = 'type';
  else if (t >= tWait && t < tRead) st = 'wait';
  else if (t >= tRead && t < tPause) st = 'read';
  else if (t >= tPause) {
    loopT = (t - tPause) % 3.2;
    st = loopT < 1.0 ? 'type' : loopT < 1.8 ? 'wait' : 'read';
  }
  const asking = (t > tAsk && t < tType + 0.6) || (t >= tPause && loopT < 0.9);
  const jPoint = tAsks[2] != null && t > tAsks[2] && t < tAsks[2] + 1.4;
  judge(ctx, K, room, t, { pose: jPoint ? 'point' : 'stand', mood: t > tPause ? 'worried' : 'neutral', talk: asking || jPoint ? 0.4 + 0.4 * Math.sin(t * 10) : 0 });
  gavel(ctx, K, room);
  judgeAsk(ctx, K, asking ? pop(K, t, t >= tPause ? tPause + Math.floor((t - tPause) / 3.2) * 3.2 : tAsk) : 0);

  const reading = st === 'read';
  lawyer(ctx, K, t, {
    pose: st === 'idle' ? 'stand' : 'phone', typing: st === 'type' ? 2 : 0,
    talk: reading ? 0.5 + 0.45 * Math.sin(t * 11) : 0, mood: 'neutral', look: st === 'idle' ? -0.6 : -0.2,
  });

  // call-out pops when he starts typing; its contents follow the loop
  const ck = pop(K, t, tType - 0.1, 0.45);
  let q = 0, dots = false, reply = 0;
  if (t >= tPause) {
    q = H.clamp(loopT / 0.9); dots = loopT >= 1.0 && loopT < 1.8; reply = loopT >= 1.8 ? H.clamp((loopT - 1.8) / 0.8) : 0;
  } else if (t >= tType) {
    q = H.clamp((t - tType) / Math.max(0.6, tWait - tType)); dots = st === 'wait'; reply = t >= tRead ? H.clamp((t - tRead) / 0.8) : 0;
  }
  const kept = H.clamp((t - tKept) / 0.4);
  callout(E, { k: ck, q, dots, reply, glow: kept });
  link(E, ck, reading ? 1 : 0);
  readBubble(ctx, H, t, reading ? pop(K, t, st === 'read' && t >= tPause ? tPause + Math.floor((t - tPause) / 3.2) * 3.2 + 1.8 : tRead, 0.3) : 0, ACC);
  // waiting clock (top-right of the call-out)
  if (st === 'wait') K.drawClock(ctx, PH.cx + PH.w / 2 - 8, PH.top + 70, 0.5, { t, speed: 6, shadow: false });

  // beat 1 pills (case + court), leave at beat 2
  const out1 = H.clamp((t - (b2 - 0.2)) / 0.35);
  if (out1 < 1) {
    ctx.save(); ctx.globalAlpha = 1 - out1;
    const a = pop(K, t, tCase), b = pop(K, t, tCourt);
    if (a > 0) K.drawLabel(ctx, fitX(ctx, H, 660, P.case || 'The case', 28, true), 500, a, { text: P.case || 'The case', size: 28, dot: true });
    if (b > 0) K.drawLabel(ctx, fitX(ctx, H, 660, P.court || 'Court', 28), 572, b, { text: P.court || 'Court', size: 28 });
    ctx.restore();
  }
  // beat 2: pause pill over the call-out, then "kept using it"
  const pk = pop(K, t, tPause);
  if (pk > 0 && kept < 1) { ctx.save(); ctx.globalAlpha = 1 - kept; K.drawLabel(ctx, PH.cx + 10, PH.top - 14, pk, { text: P.pause || 'Long pauses', size: 30, accent: true }); ctx.restore(); }
  if (kept > 0) K.drawLabel(ctx, PH.cx + 10, PH.top - 14, pop(K, t, tKept), { text: P.kept || 'Kept using it', size: 30, accent: true });
  // attributed pills (what was asked / said, as text)
  asks.forEach((a, i) => {
    const k = pop(K, t, tAsks[i]);
    if (k > 0) K.drawLabel(ctx, fitX(ctx, H, 620, a.text, 27, i === 0), 476 + i * 58, k, { text: a.text, size: 27, dot: i === 0 });
  });
}

function side(E) {
  const { ctx, t, H, K, P, at, D, ACC } = E;
  const tQuote = at(P.quoteCue, 1.6) - 0.4, tTold = at(P.toldCue, D * 0.55) - 0.3;
  const tRec = at(P.recordsCue, D * 0.7) - 0.3, tOff = at(P.offlineCue, D * 0.85) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 740 }]);
  const room = K.world.courtroom(ctx, { t });
  judge(ctx, K, room, t, { pose: 'stand', mood: 'neutral', look: 0.8 });
  gavel(ctx, K, room);
  dim(ctx, 0.5);
  // lawyer (bright) explains, phone in hand
  const talkK = info0(E);
  lawyer(ctx, K, t, { x: 770, pose: t < tTold ? 'shrug' : 'phone', talk: talkK, mood: 'neutral', look: -0.6 });

  // verbatim quote card (top)
  const qk = pop(K, t, tQuote, 0.45);
  if (qk > 0) {
    const x0 = 150, x1 = 830, y0 = 420, h = 196;
    ctx.save(); ctx.translate(490, y0 + h / 2); ctx.scale(qk, qk); ctx.translate(-490, -(y0 + h / 2));
    panel(ctx, H, x0, y0, x1 - x0, h, 26, '#f4f6fb');
    H.roundRect(ctx, x0 + 26, y0 + 28, 10, h - 56, 5); ctx.fillStyle = ACC; ctx.fill();
    const quote = P.quote || '“Quote goes here”';
    const shown = K.typewriter(quote, t, 40, tQuote + 0.2);
    // lay out with the full text so lines don't jump, draw the typed part only
    const size = 36, lines = H.wrap(ctx, quote, 'display', size, x1 - x0 - 90);
    ctx.font = H.font('display', size); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    let used = 0;
    lines.slice(0, 2).forEach((ln, i) => {
      const n = H.clamp(shown.length - used, 0, ln.length); used += ln.length + 1;
      if (n > 0) ctx.fillText(ln.slice(0, n), x0 + 56, y0 + 52 + i * size * 1.2);
    });
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#56608a';
    { const f = H.fitText(ctx, P.quoteBy || 'Name, where', 'ui', 24, 18, x1 - x0 - 90); ctx.font = f.font; ctx.fillText(f.text, x0 + 56, y0 + h - 36); }
    ctx.restore();
  }
  // "Told Reuters" pill
  const tk = pop(K, t, tTold);
  if (tk > 0) K.drawLabel(ctx, 430, 702, tk, { text: P.toldTag || 'Later, to reporters', size: 28, dot: true });
  // records stack -> phone
  const rk = pop(K, t, tRec, 0.45);
  const phx = 560, phy = 1000;
  if (rk > 0) {
    // stack of folders (left)
    for (let i = 0; i < 5; i++) {
      const k = pop(K, t, tRec + i * 0.08, 0.35);
      if (k <= 0) continue;
      ctx.save(); ctx.translate(275, 990 - i * 26); ctx.scale(k, k);
      panel(ctx, H, -96, -40, 192, 40, 8, i % 2 ? '#d9b26a' : '#e8c47c', '#9a7a3a', 2);
      panel(ctx, H, -96, -52, 70, 16, 5, i % 2 ? '#d9b26a' : '#e8c47c');
      ctx.restore();
    }
    // flying pages into the phone
    for (let i = 0; i < 4; i++) {
      const u = ((t - tRec) * 0.8 + i / 4) % 1;
      if (t < tRec + i * 0.3) continue;
      const x = H.lerp(300, phx - 10, u), y = H.lerp(840, 860, u) - Math.sin(u * Math.PI) * 120;
      ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.translate(x, y); ctx.rotate(-0.3 + u * 0.6);
      panel(ctx, H, -26, -32, 52, 64, 6, '#f4f6fb');
      ctx.fillStyle = '#8a93b8'; for (let l = 0; l < 3; l++) ctx.fillRect(-16, -20 + l * 14, 32 - l * 6, 5);
      ctx.restore();
    }
    // label under the stack
    ctx.save(); ctx.globalAlpha = Math.min(1, rk);
    panel(ctx, H, 140, 1000, 280, 44, 14, 'rgba(10,12,22,0.86)');
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const f = H.fitText(ctx, P.records || 'Years of records', 'ui', 24, 18, 260); ctx.font = f.font; ctx.fillText(f.text, 280, 1023);
    ctx.restore();
  }
  // phone (middle) with an offline badge
  const pk2 = pop(K, t, tTold + 0.2, 0.45);
  if (pk2 > 0) {
    ctx.save(); ctx.translate(phx, phy); ctx.scale(pk2, pk2); ctx.translate(-phx, -phy);
    K.drawPhone(ctx, phx, phy, 1.0, { t: t - tTold, bubbles: 3, every: 0.6 });
    ctx.restore();
  }
  const ok = pop(K, t, tOff);
  if (ok > 0) {
    // wifi symbol with a slash
    ctx.save(); ctx.translate(phx + 78, 742); ctx.scale(ok, ok);
    ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fillStyle = 'rgba(10,12,22,0.92)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = H.rgba(ACC, 0.8); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const r of [10, 20, 30]) { ctx.beginPath(); ctx.arc(0, 14, r, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 14, 3.5, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = '#ff5a5f'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(26, 28); ctx.stroke();
    ctx.restore();
    K.drawLabel(ctx, phx + 40, 1046, ok, { text: P.offline || 'Offline', size: 26, accent: true });
  }
}
function info0(E) { return E.info.env * 0.9; }

function order(E) {
  const { ctx, t, H, K, P, at, D, ACC } = E;
  const tQ = at(P.quoteCue, 1.6) - 0.9;
  const chips = (P.chips || [
    { text: 'Outcome one', kind: 'cross' },
    { text: 'Outcome two', kind: 'plain' },
    { text: 'Outcome three', kind: 'plain' },
  ]).slice(0, 3);
  const tC = chips.map((c, i) => at(c.cue, D * (0.45 + i * 0.18)) - 0.3);
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  const room = K.world.courtroom(ctx, { t });
  judge(ctx, K, room, t, { pose: 'stand', mood: 'neutral', look: 0.2 });
  gavel(ctx, K, room, 640);
  dim(ctx, 0.45);
  // the order sheet slides up
  const sk = H.phase(t, 0, 0.6, H.easeOutBack);
  const x0 = 150, w = 680, y0 = 420 + (1 - sk) * 140, h = 400;
  ctx.save(); ctx.globalAlpha = H.clamp(sk * 2);
  ctx.save(); ctx.translate(x0 + w / 2, y0 + h / 2); ctx.rotate(-0.015); ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; H.roundRect(ctx, x0 + 10, y0 + 14, w, h, 14); ctx.fill();
  panel(ctx, H, x0, y0, w, h, 14, '#f7f4ec');
  ctx.font = H.font('display', 30); ctx.fillStyle = '#2a2f48'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(P.orderHead || 'ORDER', x0 + w / 2, y0 + 50);
  ctx.fillStyle = '#c9c3b3'; ctx.fillRect(x0 + 60, y0 + 78, w - 120, 3);
  // grey text bars
  for (let i = 0; i < 2; i++) { H.roundRect(ctx, x0 + 50, y0 + 104 + i * 26, (w - 100) * (i ? 0.7 : 1), 11, 5); ctx.fillStyle = '#cfcab9'; ctx.fill(); }
  // highlighted quote
  const hk = H.phase(t, tQ, tQ + 0.6);
  const quote = P.orderQuote || '“Quote from the order”';
  const qy = y0 + 230;
  ctx.font = H.font('display', 46);
  const lines = H.wrap(ctx, quote, 'display', 46, w - 110);
  lines.forEach((ln, i) => {
    ctx.font = H.font('display', 46);
    const lw = ctx.measureText(ln).width, ly = qy - ((lines.length - 1) * 56) / 2 + i * 56;
    if (hk > 0) { ctx.fillStyle = H.rgba(ACC, 0.85); ctx.fillRect(x0 + w / 2 - lw / 2 - 10, ly - 28, (lw + 20) * H.clamp(hk * lines.length - i), 56); }
    ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.fillText(ln, x0 + w / 2, ly + 2);
  });
  for (let i = 0; i < 2; i++) { H.roundRect(ctx, x0 + 50, y0 + 316 + i * 26, (w - 100) * (i ? 0.5 : 0.9), 11, 5); ctx.fillStyle = '#cfcab9'; ctx.fill(); }
  ctx.font = H.font('ui', 22); ctx.fillStyle = '#6b6450'; ctx.textAlign = 'right';
  { const f = H.fitText(ctx, P.orderBy || 'Court order, date', 'ui', 22, 16, w - 80); ctx.font = f.font; ctx.fillText(f.text, x0 + w - 40, y0 + h - 24); }
  ctx.restore();
  ctx.restore();
  // outcome chips (stacked under the sheet)
  chips.forEach((c, i) => {
    const k = pop(K, t, tC[i]);
    if (k <= 0) return;
    const cy = 880 + i * 70;
    ctx.save(); ctx.translate(487, cy); ctx.scale(k, k);
    ctx.font = H.font('bold', 30);
    const tw = Math.min(600, ctx.measureText(c.text).width), cw = tw + 110;
    panel(ctx, H, -cw / 2, -30, cw, 60, 30, i === 2 ? ACC : 'rgba(10,12,26,0.94)', i === 2 ? null : H.rgba(ACC, 0.7), 2);
    // icon
    const ix = -cw / 2 + 36;
    ctx.beginPath(); ctx.arc(ix, 0, 17, 0, Math.PI * 2); ctx.fillStyle = i === 2 ? '#141829' : (c.kind === 'cross' ? '#ff5a5f' : ACC); ctx.fill();
    ctx.strokeStyle = i === 2 ? ACC : '#141829'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.beginPath();
    if (c.kind === 'cross') { ctx.moveTo(ix - 7, -7); ctx.lineTo(ix + 7, 7); ctx.moveTo(ix + 7, -7); ctx.lineTo(ix - 7, 7); }
    else { ctx.moveTo(ix - 8, 0); ctx.lineTo(ix + 8, 0); }
    ctx.stroke();
    const f = H.fitText(ctx, c.text, 'bold', 30, 22, 600);
    ctx.font = f.font; ctx.fillStyle = i === 2 ? '#141829' : '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(f.text, ix + 30, 2);
    ctx.restore();
  });
}

function rule(E) {
  const { ctx, t, H, K, P, at, D, ACC } = E;
  const tSign = at(P.signCue, 0.8) - 0.4;
  const who = (P.who || [{ text: 'Lawyers' }, { text: 'Everyone else' }]).slice(0, 2);
  const tW = who.map((w, i) => at(w.cue, tSign + 1.5 + i) - 0.25);
  const tNote = at(P.noteCue, D * 0.55) - 0.4, tBot = at(P.botCue, D * 0.85) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 700 }]);
  const room = K.world.courtroom(ctx, { t });
  // gavel strike as the sign lands
  let hit = 1;
  if (t > tSign - 0.5 && t < tSign) hit = 1 - H.phase(t, tSign - 0.5, tSign - 0.1);
  else if (t >= tSign && t < tSign + 0.15) hit = H.phase(t, tSign, tSign + 0.12, (k) => k * k);
  K.cameraShake(ctx, t, tSign + 0.12, 0.3, 8);
  judge(ctx, K, room, t, { pose: t > tSign - 0.6 && t < tSign + 0.5 ? 'point' : 'stand', mood: 'neutral', look: 0.3 });
  K.drawGavel(ctx, 600, room.bench.y + 4, 0.8, { hit, shadow: false });

  // the sign (drops onto the bench front), then shrinks up-right when the footnote arrives
  const sk = H.phase(t, tSign - 0.3, tSign + 0.25, H.easeOutBack);
  const nk = H.phase(t, tNote, tNote + 0.5);
  if (sk > 0) {
    const sx = H.lerp(487, 670, nk), sy = H.lerp(H.lerp(480, 770, sk), 560, nk), ss = H.lerp(1, 0.52, nk);
    ctx.save(); ctx.translate(sx, sy); ctx.scale(ss, ss);
    ctx.strokeStyle = '#8a6a24'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-200, -120); ctx.lineTo(-120, -190); ctx.moveTo(200, -120); ctx.lineTo(120, -190); ctx.stroke();
    panel(ctx, H, -300, -120, 600, 240, 22, '#141729', ACC, 5);
    // crossed phone icon
    ctx.save(); ctx.translate(-200, 0);
    panel(ctx, H, -40, -70, 80, 140, 14, '#2a2f48', '#ffffff', 4);
    ctx.font = H.font('display', 30); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AI', 0, 2);
    ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.strokeStyle = '#ff5a5f'; ctx.lineWidth = 10; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(50, 50); ctx.stroke();
    ctx.restore();
    wrapText(ctx, H, P.sign || 'No AI during arguments', 80, 0, 'display', 46, 330, '#ffffff', 1.12, 3, 'center', 28);
    ctx.restore();
  }
  // NEW RULE stamp
  const stl = (t - tSign - 0.15) / 0.5;
  if (stl > 0 && nk < 1) { ctx.save(); ctx.globalAlpha = 1 - nk; K.drawStamp(ctx, 760, 700, 0.7, { kind: 'check', text: P.stamp || 'NEW RULE', land: stl }); ctx.restore(); }
  // who-chips
  if (nk < 1) {
    ctx.save(); ctx.globalAlpha = 1 - nk;
    who.forEach((w, i) => { const k = pop(K, t, tW[i]); if (k > 0) K.drawLabel(ctx, fitX(ctx, H, i ? 610 : 290, w.text, 28, true), 1000, k, { text: w.text, size: 28, dot: true }); });
    ctx.restore();
  }
  // footnote card + generic bot reading it
  const fk = pop(K, t, tNote + 0.2, 0.45);
  if (fk > 0) {
    const x0 = 150, w = 560, y0 = 650, h = 300;
    ctx.save(); ctx.translate(x0 + w / 2, y0 + h / 2); ctx.scale(fk, fk); ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
    panel(ctx, H, x0, y0, w, h, 24, '#f4f6fb');
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#56608a'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(P.noteHead || 'FOOTNOTE', x0 + 34, y0 + 40);
    ctx.fillStyle = '#d6dae8'; ctx.fillRect(x0 + 34, y0 + 64, w - 68, 2);
    const note = P.note || '“Quote from the rule”';
    const shown = K.typewriter(note, t, 36, tNote + 0.5);
    const size = 36, lines = H.wrap(ctx, note, 'display', size, w - 68);
    ctx.font = H.font('display', size); ctx.fillStyle = '#141829';
    let used = 0;
    lines.slice(0, 4).forEach((ln, i) => {
      const n = H.clamp(shown.length - used, 0, ln.length); used += ln.length + 1;
      if (n > 0) ctx.fillText(ln.slice(0, n), x0 + 34, y0 + 108 + i * size * 1.2);
    });
    if (t > tBot) { // highlight under "look askance"
      const k = H.phase(t, tBot, tBot + 0.5);
      ctx.fillStyle = H.rgba(ACC, 0.9); ctx.fillRect(x0 + 34, y0 + h - 34, (w - 68) * k, 6);
    }
    ctx.restore();
  }
  const bk = pop(K, t, tNote + 0.4, 0.45);
  if (bk > 0) {
    ctx.save(); ctx.translate(790, 1040); ctx.scale(bk, bk); ctx.translate(-790, -1040);
    drawBot(ctx, 790, 1040, 0.85, { t, state: t > tBot ? 'thinking' : 'idle', flip: true });
    ctx.restore();
    if (t > tBot) { const k = pop(K, t, tBot + 0.1); if (k > 0) K.drawSpeechBubble(ctx, 760, 790, 1, { text: '!', size: 44, tail: 'right', pop: k }); }
  }
}

// Generic "AI agent" stand-in (NOT the channel mascot; same drawing as court-asks.js). Anchored bottom-centre, ~130x230.
function drawBot(ctx, x, y, s, o = {}) {
  const t = o.t || 0, think = o.state === 'thinking';
  const body = '#4f7f86', bodyS = '#3c6369', head = '#8fa9ad', headS = '#728e93', dark = '#1d2433', cyan = '#5fd6f0';
  const rr = (x0, y0, w, h, r, f) => { ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fillStyle = f; ctx.fill(); };
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const hover = Math.sin(t * 2) * 1.5;
  ctx.save(); ctx.scale(1, 0.22); ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill(); ctx.restore();
  rr(-34, -52, 20, 44, 6, bodyS); rr(14, -52, 20, 44, 6, bodyS);
  rr(-44, -14, 38, 14, 5, dark); rr(6, -14, 38, 14, 5, dark);
  ctx.translate(0, hover);
  rr(-74, -140, 20, 70, 8, bodyS);
  if (think) { ctx.save(); ctx.translate(64, -136); ctx.rotate(-2.4); rr(-10, 0, 20, 64, 8, bodyS); ctx.restore(); }
  else rr(54, -140, 20, 70, 8, bodyS);
  rr(-56, -150, 112, 102, 12, body);
  rr(-36, -128, 72, 40, 6, bodyS);
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-18 + i * 18, -108, 6, 0, Math.PI * 2); ctx.fillStyle = (Math.floor(t * 3) + i) % 3 === 0 ? cyan : '#2a3a44'; ctx.fill(); }
  rr(-14, -164, 28, 18, 4, dark);
  rr(-62, -236, 124, 76, 10, head); rr(-62, -186, 124, 26, 10, headS);
  const blink = (t % 3.7) > 3.55 ? 0.15 : 1;
  for (const ex of [-28, 28]) {
    ctx.save(); ctx.translate(ex, -206); ctx.scale(1, blink);
    ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = cyan; ctx.stroke();
    ctx.beginPath(); ctx.arc(think ? 4 : 0, think ? -4 : 2, 6, 0, Math.PI * 2); ctx.fillStyle = dark; ctx.fill();
    ctx.restore();
  }
  rr(-22, -178, 44, 10, 4, dark);
  rr(-3, -262, 6, 28, 3, dark);
  ctx.beginPath(); ctx.arc(0, -266, 9, 0, Math.PI * 2); ctx.fillStyle = cyan; ctx.fill();
  ctx.restore();
}
