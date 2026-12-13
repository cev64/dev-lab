// Scene "insider-exit" (full frame, 1 beat per mode). An employee's public resignation over a company's AI policy, told
// with generic kit cartoons (the employee is a stylised stand-in, never a likeness; companies only as text, no logos).
// First used 2026-12-13 (an engineer resigns with an open letter over an AI-weapons promise and the AI race).
// Fits: "an employee quits / resigns in protest", open resignation letters, a rule removed from a company's principles,
//   "AI improving AI" speed worries, "tried from the inside, then left" stories.
// Defaults are neutral placeholders: pass the story's names, dates, rule text and verbatim quotes (quotes default off).
// modes (params.mode):
//  exit      cold open: night office, the employee already holds a moving box; the staff badge drops onto the desk at
//            frame 0, they walk to the door and it shuts behind them; the badge glows with a `years` pill.
//  letter    the employee types at a desk under a big wall screen: a draft page at `url`; `name` pill + `byline`
//            (nameCue), chips `years` (yearsCue) + `team` (teamCue; "" = none), `date` pill (dateCue; "" = none),
//            `published` tag (openCue) and the page `title` types in big (titleCue).
//  rulebook  `reason` chip; a giant rule book on a lectern: cover `book` + `bookYear`; the left page `pageTitle` /
//            `book2`; the right page lists `section` and `rows` (row `hot` lights up on hotCue); `date` pill lands
//            (dateCue), a red marker strikes the section (lineCue), `stamp` (outCue); then an optional verbatim quote
//            strip `quote` / `quoteBy` (quoteCue).
//  race      `reason` chip; night workshop: a small robot "prints" a bigger robot, which prints a bigger one (`loop`
//            tag); a `gauge` dial swings into the red (paceCue) + `pace` pill, `labs` pill (labsCue); then an optional
//            verbatim quote card `quote` / `quoteBy` (quoteCue) replaces the dial.
//  inside    meeting room: the employee at a whiteboard `board` with 3 colleagues; effort cards `efforts` pop, go grey
//            with a flat line + `flat` pill (noneCue); cut (cutCue) to a dusk street with `labs` towers, tiny figures
//            step out (leaveCue) and a shield glows (influenceCue) under an `askHead` / `ask1` + `ask2` card.
// cues: narration words ("word#n") or scene seconds; without them fractions of the scene. Pills are fitted and
// clamped to the stage (x 60-915).
export default function draw(ctx, t, info) {
  const P = info.params || {};
  const m = P.mode || 'exit';
  ctx.save();
  if (m === 'letter') letter(ctx, t, info);
  else if (m === 'rulebook') rulebook(ctx, t, info);
  else if (m === 'race') race(ctx, t, info);
  else if (m === 'inside') inside(ctx, t, info);
  else exit(ctx, t, info);
  ctx.restore();
}

const ENGINEER = { skin: 1, hair: 1, shirt: '#5f7fd6', hairStyle: 'short', seed: 3 };

function cueFn(info) {
  return (w, d, nth = 0) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w), nth);
    return v == null ? d : v;
  };
}

// K.drawLabel, fitted (shrinks to <= 855 px wide) and clamped to the stage (x 60-915)
function pill(ctx, K, x, y, s, o) {
  const txt = String(o.text); let size = o.size || 24;
  const wOf = (sz) => { ctx.save(); ctx.font = K.font.ui(sz); ctx.letterSpacing = '1px'; const w = ctx.measureText(txt).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0); ctx.restore(); return w; };
  let w = wOf(size); while (size > 18 && w > 855) { size -= 2; w = wOf(size); }
  x = Math.max(60 + w / 2, Math.min(915 - w / 2, x));
  K.drawLabel(ctx, x, y, s, Object.assign({}, o, { text: txt, size }));
}

// moving box (anchor bottom-centre), with a plant and a mug peeking out
function box(ctx, H, K, x, y, s, t) {
  const { roundRect } = H;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.props.plant(ctx, -40, -88, 0.55);
  ctx.fillStyle = '#e8edf7'; roundRect(ctx, 10, -118, 34, 40, 6); ctx.fill();
  ctx.fillStyle = '#c78f55'; roundRect(ctx, -90, -92, 180, 92, 8); ctx.fill();
  ctx.fillStyle = '#a9733f'; ctx.fillRect(-90, -92, 180, 14);
  ctx.fillStyle = '#d9a46a'; ctx.beginPath(); ctx.moveTo(-90, -92); ctx.lineTo(-112, -118); ctx.lineTo(-52, -118); ctx.lineTo(-40, -92); ctx.fill();
  ctx.beginPath(); ctx.moveTo(90, -92); ctx.lineTo(112, -118); ctx.lineTo(52, -118); ctx.lineTo(40, -92); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-14, -78, 28, 78);
  ctx.restore();
}

// staff badge on a lanyard (anchor = card centre)
function badge(ctx, H, x, y, s, rot, accent, glowK) {
  const { roundRect } = H;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glowK > 0) H.glow(ctx, 0, 0, 120, accent, 0.5 * glowK);
  ctx.strokeStyle = accent; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-10, -46); ctx.bezierCurveTo(-60, -110, 60, -110, 10, -46); ctx.stroke();
  ctx.fillStyle = '#f4f6fb'; roundRect(ctx, -38, -50, 76, 100, 10); ctx.fill();
  ctx.fillStyle = '#3b4672'; roundRect(ctx, -38, -50, 76, 24, 10); ctx.fill(); ctx.fillRect(-38, -36, 76, 10);
  ctx.fillStyle = '#9aa6c8'; ctx.beginPath(); ctx.arc(0, 2, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-20, 22, 40, 6); ctx.fillRect(-14, 32, 28, 5);
  ctx.font = H.font('ui', 13); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('STAFF', 0, -38);
  ctx.restore();
}

// dark quote panel with an accent edge; types the text in; attribution line on top
function quotePanel(ctx, info, cx, cy, W, text, by, t0, t, opts = {}) {
  const H = info.helpers, K = H.kit, { roundRect, rgba, clamp } = H;
  const k = K.popIn(t, t0, 0.45);
  if (k <= 0) return;
  const full = '“' + text + '”';
  const max = opts.size || 44;
  let size = max, lines;
  for (; size >= 28; size -= 2) { lines = H.wrap(ctx, full, 'bold', size, W - 76); if (lines.length <= (opts.maxLines || 3)) break; }
  const lh = size * 1.22, Hh = 74 + lines.length * lh + 34;
  ctx.save(); ctx.translate(cx, cy + Hh / 2); const s = Math.min(1.04, 0.75 + 0.25 * k); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2);
  roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.fillStyle = 'rgba(8,10,24,0.95)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = rgba(info.accent, 0.85); roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.stroke();
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = H.font('ui', 24); ctx.fillStyle = info.accent; ctx.letterSpacing = '2px';
  ctx.fillText(String(by).toUpperCase(), -W / 2 + 38, -Hh / 2 + 40); ctx.letterSpacing = '0px';
  const shown = K.typewriter(full, t, opts.cps || 32, t0 + 0.25).length;
  ctx.font = H.font('bold', size); ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'alphabetic';
  let used = 0;
  lines.forEach((ln, i) => {
    const n = clamp(shown - used, 0, ln.length); used += ln.length + 1;
    let txt = ln.slice(0, n); const sp = txt.lastIndexOf(' ');
    if (n < ln.length) txt = sp > 0 ? txt.slice(0, sp) : '';
    if (txt) ctx.fillText(txt, -W / 2 + 38, -Hh / 2 + 74 + size * 0.85 + i * lh);
  });
  ctx.restore();
}

// ---------------------------------------------------------------- exit (cold open)
function exit(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 500, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 740 }]);
  if (t > 2.6 && t < 3.0) K.cameraShake(ctx, t, 2.6, 0.3, 6);
  K.world.office(ctx, { t, time: 'night' });
  // door on the right wall
  const DX0 = 742, DX1 = 902, DY0 = 640, DY1 = 1012;
  const tWalk0 = 0.75, tWalk1 = 2.15, tClose0 = 2.25, tClose1 = 2.6;
  const open = t < tWalk0 ? 0 : t < tClose0 ? smooth((t - tWalk0) / 0.35) : 1 - smooth((t - tClose0) / (tClose1 - tClose0));
  ctx.fillStyle = '#1a1e33'; roundRect(ctx, DX0 - 16, DY0 - 16, DX1 - DX0 + 32, DY1 - DY0 + 16, 10); ctx.fill();
  // corridor light beyond the door
  ctx.fillStyle = '#f3d995'; ctx.fillRect(DX0, DY0, DX1 - DX0, DY1 - DY0);
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(DX0, DY1 - 60, DX1 - DX0, 60);
  // exit sign
  roundRect(ctx, (DX0 + DX1) / 2 - 52, DY0 - 70, 104, 40, 8); ctx.fillStyle = '#123d2a'; ctx.fill();
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#7dffb0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EXIT', (DX0 + DX1) / 2, DY0 - 49);

  // desk with a closed laptop; the badge lands on it
  K.drawDesk(ctx, 330, 1012, 1.25);
  K.drawLaptop(ctx, 260, 875, 0.75, { t, screen: 'blank' });
  K.props.mug(ctx, 420, 875, 1, t);

  // engineer: at the desk with the box, then walks to the door
  const wk = clamp((t - tWalk0) / (tWalk1 - tWalk0));
  const px = lerp(560, 820, H.easeInOutCubic(wk));
  const inDoor = clamp((t - 1.95) / 0.3);
  ctx.save();
  if (inDoor > 0) { ctx.beginPath(); ctx.rect(-200, -200, DX1 + 8 + 200, 2400); ctx.clip(); }
  ctx.globalAlpha = 1 - 0.85 * inDoor;
  const walking = t > tWalk0 && t < tWalk1;
  K.drawPerson(ctx, px, 1030, 1.5, { t, pose: 'phone', walk: walking ? t - tWalk0 : undefined, mood: 'neutral', look: t < tWalk0 ? -0.6 : 0.3, ...ENGINEER });
  box(ctx, H, K, px + 4, 1030 - 112 * 1.5 + 78, 0.95, t);
  ctx.restore();

  // door panel (swings: drawn as a narrowing panel hinged on the right)
  const pw = (DX1 - DX0) * (1 - 0.82 * open);
  ctx.fillStyle = '#6a5a8e'; ctx.fillRect(DX1 - pw, DY0, pw, DY1 - DY0);
  ctx.fillStyle = '#5a4b7c'; ctx.fillRect(DX1 - pw, DY0, Math.max(0, pw * 0.12), DY1 - DY0);
  if (pw > 40) { ctx.fillStyle = '#d9d2c4'; ctx.beginPath(); ctx.arc(DX1 - pw + 24, (DY0 + DY1) / 2 + 20, 8, 0, Math.PI * 2); ctx.fill(); }
  // light under the closed door
  if (t > tClose1) { ctx.fillStyle = rgba('#f3d995', 0.7); ctx.fillRect(DX0, DY1 - 6, DX1 - DX0, 6); }

  // badge: already falling at frame 0, bounces onto the desk, then glows
  const fall = clamp(t / 0.55);
  const by = fall < 1 ? lerp(760, 880, fall * fall) : 880 - Math.abs(Math.sin((t - 0.55) * 9)) * 18 * Math.exp(-(t - 0.55) * 5);
  const bx = lerp(520, 390, smooth(fall));
  const glowK = clamp((t - 1.0) / 0.5);
  badge(ctx, H, bx, by - 40, 0.9, lerp(0.5, -0.12, smooth(fall)), ACC, glowK * (0.7 + 0.3 * Math.sin(t * 4)));
  // years pill over the badge
  const yp = K.popIn(t, 1.2, 0.4);
  if (yp > 0 && P.years !== '') pill(ctx, K, 390, 760, Math.min(1.05, yp), { text: P.years || 'YEARS OF SERVICE', size: 32, accent: true });
  void D;
}

// ---------------------------------------------------------------- letter
function letter(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params, D = info.duration, ACC = info.accent;
  const { clamp, roundRect, rgba } = H;
  const at = cueFn(info);
  const tName = at(P.nameCue, D * 0.1) - 0.2;
  const tYears = at(P.yearsCue, D * 0.32) - 0.3;
  const tTeam = at(P.teamCue, D * 0.43) - 0.4;
  const tDate = at(P.dateCue, D * 0.58) - 0.2;
  const tOpen = at(P.openCue, D * 0.74) - 0.2;
  const tTitle = at(P.titleCue, D * 0.85) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 700 }]);
  K.world.office(ctx, { t, time: 'night' });
  // wall screen with the letter page
  const X0 = 150, X1 = 830, Y0 = 448, Y1 = 812;
  ctx.fillStyle = '#0c0f20'; roundRect(ctx, X0 - 14, Y0 - 14, X1 - X0 + 28, Y1 - Y0 + 28, 18); ctx.fill();
  ctx.fillStyle = '#f4f6fb'; roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 8); ctx.fill();
  // browser bar
  ctx.fillStyle = '#dfe4f1'; ctx.fillRect(X0, Y0, X1 - X0, 50);
  ['#ff6b5e', '#ffcc33', '#4fd18b'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X0 + 28 + i * 24, Y0 + 25, 8, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = '#ffffff'; roundRect(ctx, X0 + 110, Y0 + 11, 360, 28, 14); ctx.fill();
  ctx.font = H.font('body', 18); ctx.fillStyle = '#5a6488'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const fu = H.fitText(ctx, String(P.url || 'example.com/letter'), 'body', 18, 12, 330); ctx.font = fu.font; ctx.fillText(fu.text, X0 + 128, Y0 + 26);
  // title (types in on titleCue) or a draft cursor line before it
  const title = String(P.title || 'Why I Left');
  if (t >= tTitle) {
    const shown = K.typewriter(title, t, 22, tTitle);
    const f = H.fitText(ctx, title, 'display', 60, 36, X1 - X0 - 80);
    ctx.font = f.font; ctx.fillStyle = '#141829'; ctx.textBaseline = 'alphabetic'; ctx.fillText(shown, X0 + 40, Y0 + 130);
  } else {
    ctx.fillStyle = rgba('#141829', 0.15); roundRect(ctx, X0 + 40, Y0 + 86, 380, 40, 8); ctx.fill();
  }
  // byline
  const bp = clamp((t - tName) / 0.3);
  ctx.font = H.font('ui', 26); ctx.fillStyle = rgba('#3b4672', bp); ctx.textBaseline = 'middle';
  ctx.font = H.fitText(ctx, String(P.byline || 'By the employee'), 'ui', 26, 16, X1 - X0 - 80).font; ctx.fillText(String(P.byline || 'By the employee'), X0 + 40, Y0 + 168);
  // body lines fill while he types
  const nLines = 6, typed = clamp(t / (tOpen + 0.5));
  for (let i = 0; i < nLines; i++) {
    const k = clamp(typed * nLines - i);
    if (k <= 0) continue;
    const w = (X1 - X0 - 80) * (i === nLines - 1 ? 0.55 : 0.92 - 0.08 * H.hash(i, 5)) * k;
    ctx.fillStyle = i === 0 ? rgba(ACC, 0.9) : '#c3c9da'; roundRect(ctx, X0 + 40, Y0 + 205 + i * 23, w, 11, 5); ctx.fill();
  }
  // published tag
  const op = K.popIn(t, tOpen, 0.4);
  if (op > 0) {
    ctx.save(); ctx.translate(X1 - 130, Y1 - 50); ctx.rotate(-0.08); ctx.scale(Math.min(1.06, op), Math.min(1.06, op));
    roundRect(ctx, -100, -26, 200, 52, 26); ctx.fillStyle = ACC; ctx.fill();
    ctx.font = H.fitText(ctx, String(P.published || 'OPEN LETTER'), 'ui', 24, 14, 176).font; ctx.fillStyle = K.ACCENT.deep; ctx.textAlign = 'center'; ctx.fillText(String(P.published || 'OPEN LETTER'), 0, 2);
    ctx.restore();
  }
  // date pill over the screen's top-right corner
  const dp = K.popIn(t, tDate, 0.4);
  if (dp > 0 && P.date !== '') pill(ctx, K, X1 - 120, Y0 - 4, Math.min(1.05, dp), { text: P.date || 'DATE', size: 28, dot: true });

  // the engineer at a desk, typing
  K.drawDesk(ctx, 320, 1030, 1.2);
  K.drawPerson(ctx, 250, 1040, 1.45, { t, pose: 'sit-laptop', typing: t < tOpen ? 1.5 : 0, mood: 'neutral', look: 0.4, ...ENGINEER });
  K.drawLaptop(ctx, 360, 900, 0.7, { t, screen: 'code', typing: t < tOpen ? 1 : 0 });
  // name pill above him
  const np = K.popIn(t, tName, 0.4);
  // chips on the right
  const yp = K.popIn(t, tYears, 0.4), tp = K.popIn(t, tTeam, 0.4);
  if (np > 0) pill(ctx, K, 620, 900, Math.min(1.05, np), { text: P.name || 'The employee', size: 32, accent: true });
  if (yp > 0 && P.years !== '') pill(ctx, K, 620, 962, Math.min(1.05, yp), { text: P.years || 'Years at the company', size: 26, dot: true });
  if (tp > 0 && P.team !== '') pill(ctx, K, 620, 1022, Math.min(1.05, tp), { text: P.team || 'On a product team', size: 26, dot: true });
}

// ---------------------------------------------------------------- rulebook
function rulebook(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params, D = info.duration, ACC = info.accent, RED = K.NEUTRAL.danger;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const at = cueFn(info);
  const tOpen = at(P.openCue, D * 0.33) - 1.2;
  const tHot = at(P.hotCue, D * 0.46) - 0.2;
  const tDate = at(P.dateCue, D * 0.54) - 0.2;
  const tLine = at(P.lineCue, D * 0.69) - 0.2;
  const tOut = at(P.outCue, D * 0.73, P.outNth || 0);
  const tQuote = P.quote ? at(P.quoteCue, D * 0.86) - 0.7 : Infinity;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: clamp(tLine, 0.1, D - 0.1), zoom: 1.04, x: 487, y: 720 }, { t: D, zoom: 1.02, x: 487, y: 735 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
  // reason chip
  const rp = K.popIn(t, 0.1, 0.4) * (1 - H.clamp((t - tDate + 0.25) / 0.25));
  if (rp > 0 && P.reason !== '') pill(ctx, K, 487, 500, Math.min(1.05, rp), { text: P.reason || 'THE REASON', size: 30, accent: true });
  // lectern
  K.drawLectern(ctx, 487, 1030, 1.3);
  // the book: closed cover first, then opens into a big two-page spread
  const op = smooth((t - tOpen) / 0.6);
  const cx = 487, top = 545, bot = 905;
  const halfW = lerp(150, 340, op);
  ctx.save(); ctx.translate(0, (1 - op) * 30);
  K.shadow(ctx, cx, bot + 6, halfW * 2 + 40);
  // back + pages
  ctx.fillStyle = '#2b3463'; roundRect(ctx, cx - halfW - 12, top - 12, halfW * 2 + 24, bot - top + 24, 16); ctx.fill();
  if (op < 0.5) {
    // closed cover
    ctx.fillStyle = '#3b4580'; roundRect(ctx, cx - halfW, top, halfW * 2, bot - top, 12); ctx.fill();
    ctx.fillStyle = ACC; ctx.fillRect(cx - 100, top + 70, 200, 8); ctx.fillRect(cx - 100, bot - 80, 200, 8);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffffff';
    ctx.font = H.fitText(ctx, String(P.book || 'AI PRINCIPLES'), 'display', 40, 22, 420).font; ctx.fillText(String(P.book || 'AI PRINCIPLES'), cx, (top + bot) / 2 - 24);
    ctx.font = H.fitText(ctx, String(P.bookYear || 'RULES'), 'display', 52, 24, 420).font; ctx.fillStyle = ACC; ctx.fillText(String(P.bookYear || 'RULES'), cx, (top + bot) / 2 + 40);
  } else {
    ctx.globalAlpha = clamp((op - 0.5) * 2);
    ctx.fillStyle = '#f2f4fa'; roundRect(ctx, cx - halfW, top, halfW, bot - top, 10); ctx.fill();
    ctx.fillStyle = '#e8ecf6'; roundRect(ctx, cx, top, halfW, bot - top, 10); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(cx - 4, top, 8, bot - top);
    // left page: heading + filler lines
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = H.fitText(ctx, String(P.pageTitle || 'The company'), 'display', 30, 18, halfW - 60).font; ctx.fillStyle = '#141829'; ctx.fillText(String(P.pageTitle || 'The company'), cx - halfW + 34, top + 62);
    ctx.font = H.fitText(ctx, String(P.book2 || 'AI Principles'), 'display', 30, 18, halfW - 60).font; ctx.fillText(String(P.book2 || 'AI Principles'), cx - halfW + 34, top + 100);
    ctx.font = H.fitText(ctx, String(P.bookYear || 'RULES'), 'display', 30, 18, halfW - 60).font; ctx.fillStyle = K.ACCENT.shade; ctx.fillText(String(P.bookYear || 'RULES'), cx - halfW + 34, top + 140);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = '#c9cfdf'; roundRect(ctx, cx - halfW + 34, top + 178 + i * 24, (halfW - 80) * (0.9 - 0.12 * H.hash(i, 9)), 10, 5); ctx.fill(); }
    // right page: the section
    const RX = cx + 30, RW = halfW - 60;
    const sec = String(P.section || 'Things we will not do');
    const sl = H.wrap(ctx, sec, 'bold', 28, RW);
    ctx.font = H.font('bold', 28); ctx.fillStyle = '#141829';
    sl.forEach((ln, i) => ctx.fillText(ln, RX, top + 58 + i * 34));
    const rows = (P.rows || ['Rule one', 'Rule two', 'Rule three']).slice(0, 4);
    const hotIdx = P.hot == null ? 1 : P.hot;
    const ry0 = top + 58 + sl.length * 34 + 30;
    const removed = clamp((t - tOut) / 0.5);
    rows.forEach((r, i) => {
      const y = ry0 + i * 64;
      const hot = i === hotIdx && t >= tHot;
      if (hot) { const hk = clamp((t - tHot) / 0.3); ctx.fillStyle = rgba(ACC, 0.85 * hk * (1 - 0.6 * removed)); roundRect(ctx, RX - 12, y - 38, RW + 4, 52, 12); ctx.fill(); }
      ctx.fillStyle = mixGrey('#141829', removed); ctx.beginPath(); ctx.arc(RX + 10, y - 12, 7, 0, Math.PI * 2); ctx.fill();
      ctx.font = H.fitText(ctx, String(r), 'bold', 32, 18, RW - 40).font; ctx.fillStyle = mixGrey('#141829', removed); ctx.fillText(String(r), RX + 32, y);
    });
    // red marker strike across the section
    const sk = clamp((t - tLine) / 0.6);
    if (sk > 0) {
      const sy0 = top + 40, sy1 = ry0 + (rows.length - 1) * 64 - 10;
      ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round';
      const pts = [[RX - 14, sy0 + 10], [RX + RW, sy1 + 4]];
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(lerp(pts[0][0], pts[1][0], H.easeOutCubic(sk)), lerp(pts[0][1], pts[1][1], H.easeOutCubic(sk))); ctx.stroke();
      const sk2 = clamp((t - tLine - 0.35) / 0.5);
      if (sk2 > 0) { ctx.beginPath(); ctx.moveTo(RX + RW, sy0 + 10); ctx.lineTo(lerp(RX + RW, RX - 14, H.easeOutCubic(sk2)), lerp(sy0 + 10, sy1 + 4, H.easeOutCubic(sk2))); ctx.stroke(); }
      // the marker itself (only while drawing)
      if (sk2 < 1) {
        const u = sk < 1 ? H.easeOutCubic(sk) : H.easeOutCubic(sk2);
        const mx = sk < 1 ? lerp(pts[0][0], pts[1][0], u) : lerp(RX + RW, RX - 14, u);
        const my = sk < 1 ? lerp(pts[0][1], pts[1][1], u) : lerp(sy0 + 10, sy1 + 4, u);
        ctx.save(); ctx.translate(mx, my); ctx.rotate(-0.7);
        ctx.fillStyle = '#e04848'; roundRect(ctx, -12, -120, 24, 110, 8); ctx.fill();
        ctx.fillStyle = '#f2f4fa'; ctx.fillRect(-12, -84, 24, 18);
        ctx.fillStyle = '#2a2f45'; ctx.beginPath(); ctx.moveTo(-10, -10); ctx.lineTo(10, -10); ctx.lineTo(0, 8); ctx.fill();
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // date pill lands on the left page corner
  const dp = K.popIn(t, tDate, 0.45);
  if (dp > 0 && P.date !== '') pill(ctx, K, 487, 500, Math.min(1.05, dp), { text: P.date || 'NEW VERSION', size: 30, dot: true });
  // removed stamp
  if (t >= tOut) K.drawStamp(ctx, 690, 900, 0.75, { kind: 'cross', text: P.stamp || 'REMOVED', land: (t - tOut) / 0.5 });
  // the engineer reacts by the lectern
  K.drawPerson(ctx, 150, 1040, 1.25, { t, pose: t > tQuote ? 'shrug' : 'stand', mood: t > tLine ? 'worried' : 'neutral', look: 0.6, ...ENGINEER });
  // verbatim quote strip
  if (t >= tQuote) quotePanel(ctx, info, 540, 880, 640, String(P.quote), P.quoteBy || 'Source', tQuote, t, { size: 40, maxLines: 1 });
  function mixGrey(c, k) { return k > 0 ? H.mixHex(c, '#9aa3bb', k) : c; }
}

// ---------------------------------------------------------------- race
function race(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params, D = info.duration, ACC = info.accent, RED = K.NEUTRAL.danger;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const at = cueFn(info);
  const tPace = at(P.paceCue, D * 0.25) - 0.2;
  const tLabs = at(P.labsCue, D * 0.41) - 0.5;
  const tQuote = P.quote ? at(P.quoteCue, D * 0.58) - 0.6 : Infinity;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, wall: '#1f2444', floor: '#171a33' });
  // workshop floor stripes
  for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(0, 900 + i * 28, 1080, 10); }
  // reason chip
  const rp = K.popIn(t, 0.1, 0.4);
  if (rp > 0 && t < tQuote + 0.3 && P.reason !== '') pill(ctx, K, 487, 500, Math.min(1.05, rp) * (1 - clamp((t - tQuote) / 0.3)), { text: P.reason || 'THE WORRY: SPEED', size: 30, accent: true });
  // three robots: each one "prints" the next, bigger one
  const R = [{ x: 215, s: 0.95, t0: -1 }, { x: 440, s: 1.2, t0: 0.2 }, { x: 700, s: 1.5, t0: 1.6 }];
  const build = 1.4; // seconds to print one robot
  R.forEach((r, i) => {
    const prog = r.t0 < 0 ? 1 : smooth((t - r.t0) / build);
    if (prog <= 0) return;
    const h = 235 * r.s;
    // pad
    ctx.fillStyle = rgba(ACC, 0.25); ctx.beginPath(); ctx.ellipse(r.x, 1032, 90 * r.s, 18 * r.s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    if (prog < 1) { ctx.beginPath(); ctx.rect(r.x - 200, 1040 - h * prog, 400, h * prog + 20); ctx.clip(); }
    K.drawRobot(ctx, r.x, 1030, r.s, { t, state: prog < 1 ? 'idle' : 'working', seed: 10 + i });
    ctx.restore();
    if (prog < 1) {
      const sy = 1040 - h * prog;
      ctx.fillStyle = rgba(ACC, 0.9); ctx.fillRect(r.x - 80 * r.s, sy - 3, 160 * r.s, 6);
      K.glow(ctx, r.x, sy, 120 * r.s, ACC, 0.5);
      // beam from the previous robot
      const p = R[i - 1];
      ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 60;
      ctx.beginPath(); ctx.moveTo(p.x + 40 * p.s, 1030 - 150 * p.s); ctx.lineTo(r.x - 20, sy); ctx.stroke(); ctx.setLineDash([]);
    }
  });
  // "AI builds AI" tag under the chain
  const ap = K.popIn(t, 1.0, 0.4);
  if (ap > 0 && P.loop !== '') pill(ctx, K, 487, 1090, Math.min(1.05, ap), { text: P.loop || 'AI helping build AI', size: 26, dot: true });

  // PACE gauge (top), then gives way to the quote card
  const gOut = clamp((t - tQuote) / 0.35);
  if (gOut < 1) {
    ctx.save(); ctx.globalAlpha = 1 - gOut;
    const gx = 487, gy = 760, gr = 150;
    const gp = K.popIn(t, 0.4, 0.4);
    ctx.translate(gx, gy); ctx.scale(Math.min(1.04, gp), Math.min(1.04, gp)); ctx.translate(-gx, -gy);
    ctx.fillStyle = 'rgba(8,10,24,0.9)'; roundRect(ctx, gx - 200, gy - 200, 400, 250, 26); ctx.fill();
    const a0 = Math.PI, a1 = 2 * Math.PI;
    ctx.lineWidth = 26; ctx.lineCap = 'butt';
    [[0, 0.6, '#4fd18b'], [0.6, 0.8, '#ffcc33'], [0.8, 1, RED]].forEach(([u0, u1, c]) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(gx, gy, gr - 20, lerp(a0, a1, u0), lerp(a0, a1, u1)); ctx.stroke(); });
    const base = 0.25 + 0.1 * smooth(t / 2);
    const v = t < tPace ? base : lerp(base, 0.93, H.easeOutBack(clamp((t - tPace) / 0.7))) + 0.02 * Math.sin(t * 22) * clamp((t - tPace) / 0.7);
    const ang = lerp(a0, a1, v);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * (gr - 40), gy + Math.sin(ang) * (gr - 40)); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(gx, gy, 14, 0, Math.PI * 2); ctx.fill();
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.letterSpacing = '3px';
    ctx.font = H.fitText(ctx, String(P.gauge || 'PACE'), 'ui', 26, 16, 300).font; ctx.fillText(String(P.gauge || 'PACE'), gx, gy + 34); ctx.letterSpacing = '0px';
    if (t > tPace) { const wk = 0.5 + 0.5 * Math.sin(t * 9); K.glow(ctx, gx + 110, gy - 110, 60, RED, 0.6 * wk); }
    ctx.restore();
    const rk = K.popIn(t, tPace + 0.3, 0.4);
    if (rk > 0 && P.pace !== '') pill(ctx, K, 487, 630, Math.min(1.05, rk) * (1 - gOut), { text: P.pace || 'TOO FAST, THEY SAY', size: 26 });
    const lk = K.popIn(t, tLabs, 0.4);
    if (lk > 0 && P.labs !== '') pill(ctx, K, 487, 862, Math.min(1.05, lk) * (1 - gOut), { text: P.labs || 'AI labs', size: 26, dot: true });
  }
  // verbatim quote
  if (P.quote) quotePanel(ctx, info, 487, 470, 760, String(P.quote), P.quoteBy || 'Source', tQuote, t, { size: 40, cps: 30 });
  // the engineer watches, worried
  void smooth;
}

// ---------------------------------------------------------------- inside
function inside(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const at = cueFn(info);
  const tNone = at(P.noneCue, D * 0.24) - 0.1;
  const tCut = at(P.cutCue, D * 0.5) - 0.35;
  const tLeave = at(P.leaveCue, D * 0.7) - 0.3;
  const tInf = at(P.influenceCue, D * 0.82) - 0.3;
  const efforts = (P.efforts || ['Meetings', 'A newsletter', 'Talks']).slice(0, 3);
  const cut = smooth((t - tCut) / 0.45);
  if (cut < 1) {
    ctx.save();
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tCut, zoom: 1.04, x: 487, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: true, plant: true });
    // whiteboard
    const WX0 = 170, WX1 = 800, WY0 = 470, WY1 = 800;
    ctx.fillStyle = '#c7ccd9'; roundRect(ctx, WX0 - 12, WY0 - 12, WX1 - WX0 + 24, WY1 - WY0 + 24, 14); ctx.fill();
    ctx.fillStyle = '#f7f8fc'; roundRect(ctx, WX0, WY0, WX1 - WX0, WY1 - WY0, 8); ctx.fill();
    ctx.font = H.font('display', 30); ctx.fillStyle = '#3b4672'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.font = H.fitText(ctx, String(P.board || 'Internal AI safety group'), 'display', 30, 18, WX1 - WX0 - 60).font; ctx.fillText(String(P.board || 'Internal AI safety group'), WX0 + 30, WY0 + 52);
    const grey = clamp((t - tNone) / 0.5);
    efforts.forEach((e, i) => {
      const k = K.popIn(t, 0.2 + i * 0.35, 0.4);
      if (k <= 0) return;
      const cx = WX0 + 120 + i * 200, cy = WY0 + 140;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1.05, k), Math.min(1.05, k)); ctx.rotate((i - 1) * 0.04);
      ctx.fillStyle = H.mixHex(['#ffe27a', '#9be3c7', '#a9c4ff'][i % 3], '#c9cdd8', grey * 0.8); roundRect(ctx, -88, -50, 176, 100, 10); ctx.fill();
      const f = H.fitText(ctx, e, 'bold', 26, 16, 160); ctx.font = f.font; ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(f.text, 0, 2);
      ctx.restore();
    });
    // flat line chart: "difference"
    if (t > tNone) {
      const lk = clamp((t - tNone) / 0.8);
      ctx.strokeStyle = '#8a93a8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(WX0 + 60, WY0 + 220); ctx.lineTo(WX0 + 60, WY1 - 30); ctx.lineTo(WX1 - 60, WY1 - 30); ctx.stroke();
      ctx.strokeStyle = K.NEUTRAL.danger; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(WX0 + 70, WY1 - 62); ctx.lineTo(lerp(WX0 + 70, WX1 - 70, lk), WY1 - 62 - 4 * Math.sin(lk * 12)); ctx.stroke();
      const fp = K.popIn(t, tNone + 0.6, 0.4);
      if (fp > 0 && P.flat !== '') pill(ctx, K, (WX0 + WX1) / 2 + 80, WY0 + 250, Math.min(1.05, fp), { text: P.flat || 'No real difference', size: 26 });
    }
    // colleagues (generic) + the engineer pointing at the board
    K.drawPerson(ctx, 300, 1040, 1.2, { t, pose: 'sit', mood: 'neutral', look: 0.3, skin: 3, hair: 0, shirt: 2, hairStyle: 'curly', seed: 21 });
    K.drawPerson(ctx, 500, 1040, 1.2, { t, pose: 'sit', mood: t > tNone ? 'worried' : 'neutral', look: 0.2, skin: 0, hair: 2, shirt: 3, hairStyle: 'long', seed: 22 });
    K.drawPerson(ctx, 700, 1040, 1.2, { t, pose: 'sit', mood: 'neutral', look: 0.1, skin: 2, hair: 3, shirt: 1, hairStyle: 'bun', seed: 23, flip: true });
    K.drawPerson(ctx, 860, 1040, 1.35, { t, pose: t < tNone ? 'point' : 'shrug', mood: t < tNone ? 'happy' : 'worried', flip: true, talk: 0, ...ENGINEER });
    ctx.restore();
  }
  if (cut > 0) {
    ctx.save(); ctx.globalAlpha = cut;
    const tt = t - tCut;
    K.camera(ctx, t, [{ t: tCut, zoom: 1.02, x: 487, y: 735 }, { t: D, zoom: 1.0, x: 487, y: 735 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
    const labs = P.labs || ['AI lab', 'AI lab', 'AI lab'];
    const xs = [220, 487, 754];
    xs.forEach((x, i) => {
      K.drawBuilding(ctx, x, 990, 0.62, { t, color: ['#5b6aa8', '#4f7f86', '#7a5b9a'][i], floors: 6, lit: 0.55 });
      // door
      ctx.fillStyle = '#f3d995'; roundRect(ctx, x - 24, 920, 48, 70, 6); ctx.fill();
      pill(ctx, K, x, 1030, 0.9, { text: labs[i] || 'AI lab', size: 24 });
    });
    // tiny figures step out of the doors on "leave"
    xs.forEach((x, i) => {
      const lt = t - (tLeave + i * 0.25);
      if (lt <= 0) return;
      const dx = Math.min(lt, 1.4) * 55 * (i === 1 ? 1 : i === 0 ? -1 : 1);
      K.drawPerson(ctx, x + dx, 995, 0.55, { t, walk: lt < 1.4 ? lt : undefined, pose: 'stand', flip: dx < 0, mood: 'neutral', skin: (i + 1) % 5, hair: i, shirt: i + 1, hairStyle: ['short', 'long', 'curly'][i], seed: 30 + i });
    });
    // shield glow over the middle tower on "influence"
    const sk = K.popIn(t, tInf, 0.5);
    if (sk > 0) { K.glow(ctx, 487, 760, 160, ACC, 0.35 * sk); K.drawShield(ctx, 487, 830, 0.85 * Math.min(1.05, sk), { check: clamp((t - tInf - 0.3) / 0.4) }); }
    // the ask card
    const ak = K.popIn(t, tCut + 0.4, 0.45);
    if (ak > 0) {
      const W = 720, Hh = 150, cx = 487, cy = 545;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1.04, ak), Math.min(1.04, ak));
      roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.fillStyle = 'rgba(8,10,24,0.93)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.8); roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.letterSpacing = '2px'; ctx.font = H.fitText(ctx, String(P.askHead || 'THE ASK'), 'ui', 24, 16, W - 60).font; ctx.fillText(String(P.askHead || 'THE ASK'), 0, -36); ctx.letterSpacing = '0px';
      const l1 = String(P.ask1 || 'Speak up,'), l2 = String(P.ask2 || 'or step away');
      ctx.font = H.font('display', 34);
      ctx.fillStyle = tt > 0 && t >= tLeave ? '#ffffff' : 'rgba(255,255,255,0.35)';
      const w1 = ctx.measureText(l1 + ' ').width;
      const f2 = H.fitText(ctx, l2, 'display', 34, 22, W - 60 - w1);
      const total = w1 + (function () { ctx.font = f2.font; return ctx.measureText(f2.text).width; })();
      ctx.font = H.font('display', 34); ctx.textAlign = 'left';
      ctx.fillText(l1, -total / 2, 22);
      ctx.font = f2.font; ctx.fillStyle = t >= tInf ? ACC : 'rgba(255,255,255,0.35)';
      ctx.fillText(f2.text, -total / 2 + w1, 22);
      ctx.restore();
    }
    ctx.restore();
  }
  void D; void smooth;
}
