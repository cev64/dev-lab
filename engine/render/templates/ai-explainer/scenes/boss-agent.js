// Scene "boss-agent" (full frame, one beat). "A boss AI agent splits a job among many worker agents, and one of them
// gets stopped": a dark ops room; a boss kit robot rises on a podium (`boss` pill, bossCue), task cards fly from it
// to `n` little worker bots at desks in two rows (`workers` pill, workersCue); worker `stuck` reaches a padlock, shows
// a "?" and a `tries` tag (askCue); a stopwatch runs (`secs`, secsCue) until the boss raises a hand and that worker's
// task gets a red cross and dims (offCue); a verbatim `quote` card + `by` lands at the top (quoteCue).
// First used 2026-12-24 ("agent-crews", the `crew` mode of agent-crew). Generic cartoons only, no logos, no people;
// metaphor only (no technique is shown). Fits: orchestrator / sub-agent setups, multi-agent systems, an agent that
// overrides or stops its own helpers, "one AI managing a team of AIs", agent fleets that get stuck on a lock.
// params (all optional): boss ("BOSS AGENT"), n (12 workers, 4-16), workers ("<n> WORKER AGENTS"), stuck (4: index of
//   the stopped worker, -1 = none), tries ("STUCK"), secs ("SECONDS"), quote ("" = no card; pass the verbatim words,
//   "\n" breaks lines), by ("the boss agent"); cues: bossCue (12%), workersCue (25%), askCue (40%), secsCue (62%),
//   offCue (75%), quoteCue (82%).
// Defaults are generic placeholders: pass the story's counts and quotes exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-24).
const RED = '#ff4d5e';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {};
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const T = { H, K, P, D: info.duration, at, acc: info.accent || K.ACCENT.base, info, fitT };
  ctx.save(); crew(ctx, t, T); ctx.restore();
}

// ------------------------------------------------------------------ crew: boss agent + 14 workers
function crew(ctx, t, T) {
  const { H, K, P, D, at, acc, fitT } = T;
  const { clamp, easeOutCubic, roundRect } = H;
  const tBoss = at(P.bossCue, D * 0.12) - 0.3;
  const tWork = at(P.workersCue, D * 0.25) - 0.3;
  const tAsk = at(P.askCue, D * 0.4) - 0.2;
  const tSecs = at(P.secsCue, D * 0.62) - 0.4;
  const tOff = at(P.offCue, D * 0.75) - 0.2;
  const tQuote = at(P.quoteCue, D * 0.82) - 0.4;
  const n = Math.max(4, Math.min(16, Math.round(+P.n || 12)));
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 720 }]);
  hideout(ctx, H, K, t, 1040, { wall: '#121a40' });
  fitT();
  // podium + boss robot
  const BX = 487, BF = 780;
  const bp = easeOutCubic(clamp((t - tBoss) / 0.6));
  roundRect(ctx, BX - 120, BF, 240, 40, 10); ctx.fillStyle = '#3b4470'; ctx.fill();
  roundRect(ctx, BX - 100, BF + 40, 200, 30, 6); ctx.fillStyle = '#2a3052'; ctx.fill();
  K.glow(ctx, BX, BF - 90, 200, acc, 0.12 + 0.12 * bp);
  const handUp = clamp((t - tOff) / 0.3);
  K.drawRobot(ctx, BX, BF + 2 - (1 - bp) * 30, 0.92, { t, state: t > tAsk && t < tOff ? 'thinking' : 'working', talk: t > tQuote ? T.info.env : 0, seed: 21 });
  // raised "stop" hand
  if (handUp > 0) {
    ctx.save(); ctx.translate(BX + 82, BF - 150 - 30 * handUp); ctx.globalAlpha = handUp;
    ctx.strokeStyle = '#e8ebf5'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 60); ctx.lineTo(0, 10); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fillStyle = '#e8ebf5'; ctx.fill();
    ctx.restore();
  }
  const quoteUp = P.quote ? clamp((t - tQuote) / 0.3) : 0;
  if (bp > 0.5 && quoteUp < 1) { ctx.save(); ctx.globalAlpha = 1 - quoteUp; pill(ctx, K, BX, BF - 225, K.popIn(t, tBoss + 0.3, 0.4), P.boss || 'BOSS AGENT', { size: 28, accent: true }); ctx.restore(); }

  // n worker bots at little desks, two rows
  const W = [];
  for (let i = 0; i < n; i++) {
    const row = i < Math.ceil(n / 2) ? 0 : 1, k = row ? i - Math.ceil(n / 2) : i, cnt = row ? n - Math.ceil(n / 2) : Math.ceil(n / 2);
    W.push({ x: 170 + k * (640 / Math.max(1, cnt - 1)) + (row ? 30 : -10), y: row ? 1000 : 900, i });
  }
  const askI = P.stuck == null ? 4 : Math.round(+P.stuck);
  W.forEach((w, i) => {
    const appear = clamp((t - tWork - 0.05 * i) / 0.35);
    if (appear <= 0) return;
    const stopped = i === askI && t > tOff;
    const by = w.y - 40 + Math.sin(t * 3 + i) * (stopped ? 0 : 2) + (1 - easeOutCubic(appear)) * 30;
    miniBot(ctx, H, w.x, by, 1.25, t, i + 3, acc, { alpha: appear * (stopped ? 0.45 : 1) });
    roundRect(ctx, w.x - 40, w.y - 14, 80, 16, 5); ctx.fillStyle = '#4a4f73'; ctx.globalAlpha = appear; ctx.fill();
    roundRect(ctx, w.x - 34, w.y + 2, 68, 26, 5); ctx.fillStyle = '#2c3155'; ctx.fill(); ctx.globalAlpha = 1;
    // task card flies from the boss and lands on the desk
    const ct = tWork + 0.3 + i * 0.1, cu = clamp((t - ct) / 0.55);
    if (cu > 0) {
      const sx = BX, sy = BF - 120, ex = w.x + 22, ey = w.y - 22;
      const x = sx + (ex - sx) * cu, y = sy + (ey - sy) * cu - Math.sin(cu * Math.PI) * 80;
      ctx.save(); ctx.translate(x, y); ctx.rotate((1 - cu) * 0.6);
      roundRect(ctx, -14, -18, 28, 36, 4); ctx.fillStyle = stopped ? '#6b7090' : '#f4f6fb'; ctx.fill();
      ctx.fillStyle = stopped ? '#4a4f73' : acc; ctx.fillRect(-9, -11, 18, 4); ctx.fillStyle = '#9aa3c8'; ctx.fillRect(-9, -3, 18, 3); ctx.fillRect(-9, 4, 12, 3);
      ctx.restore();
      if (stopped && cu >= 1) {
        const xs = K.popIn(t, tOff + 0.1, 0.35);
        ctx.save(); ctx.translate(ex, ey); ctx.scale(xs, xs); ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-16, -16); ctx.lineTo(16, 16); ctx.moveTo(16, -16); ctx.lineTo(-16, 16); ctx.stroke(); ctx.restore();
      }
    }
  });
  pill(ctx, K, 150, 780, K.popIn(t, tWork + 0.6, 0.4), (P.workers || n + ' WORKER AGENTS'), { size: 26, maxW: 300 });

  // the asking worker: padlock, tries tag, "?"
  const aw = W[askI];
  if (aw && t > tAsk) {
    const lp = K.popIn(t, tAsk, 0.4);
    const lx = aw.x + 72, ly = aw.y - 10;
    ctx.save(); ctx.translate(lx, ly); ctx.scale(lp, lp); K.drawLock(ctx, 0, 0, 0.55, { open: 0 }); ctx.restore();
    pill(ctx, K, lx, ly - 80, K.popIn(t, tAsk + 0.25, 0.35), P.tries || 'STUCK', { size: 22, maxW: 220 });
    if (t < tOff + 0.2) {
      const qp = K.popIn(t, tAsk + 0.4, 0.35), wob = Math.sin(t * 6) * 0.08;
      ctx.save(); ctx.translate(aw.x - 48, aw.y - 100); ctx.rotate(wob); ctx.scale(qp, qp);
      ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.fillStyle = '#141a33'; ctx.font = H.font('display', 40); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 2);
      ctx.restore();
    }
  }
  // stopwatch: runs from secsCue until the boss's call
  if (aw && t > tSecs) {
    const u = clamp((t - tSecs) / Math.max(0.6, tOff - tSecs));
    stopwatch(ctx, H, K, 760, 640, 52, u, P.secs || 'SECONDS', acc, K.popIn(t, tSecs, 0.4));
  }
  // the quote
  if (P.quote) quoteCard(ctx, H, K, 487, 460, K.popIn(t, tQuote, 0.45), P.quote, P.by || 'the boss agent', acc, 720);
}

// ------------------------------------------------------------------ helpers
function hideout(ctx, H, K, t, floorY = 1040, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, floorY);
  g.addColorStop(0, '#070b1f'); g.addColorStop(1, o.wall || '#141b3f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, floorY);
  // faint circuit traces on the wall
  ctx.save(); ctx.strokeStyle = 'rgba(140,170,255,0.07)'; ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    const x = 40 + H.hash(i, 3) * 1000, y = 200 + H.hash(i, 4) * 700, l = 60 + H.hash(i, 5) * 140;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l, y); ctx.lineTo(x + l + 30, y + 30); ctx.stroke();
    const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i);
    ctx.fillStyle = `rgba(196,255,58,${0.10 + 0.18 * pulse * H.hash(i, 6)})`; ctx.beginPath(); ctx.arc(x + l + 30, y + 30, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  const fg = ctx.createLinearGradient(0, floorY, 0, 1920);
  fg.addColorStop(0, '#1a2148'); fg.addColorStop(1, '#05070f');
  ctx.fillStyle = fg; ctx.fillRect(0, floorY, 1080, 1920 - floorY);
  ctx.fillStyle = 'rgba(160,190,255,0.12)'; ctx.fillRect(0, floorY, 1080, 4);
}
// little AI agent bot, centre-anchored, ~44 px wide at s = 1
function miniBot(ctx, H, x, y, s, t, seed, acc, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.tilt || 0);
  const a0 = o.alpha != null ? o.alpha : 1; ctx.globalAlpha = a0;
  if (o.flame) {
    const fl = 10 + 4 * Math.sin(t * 30 + seed * 3);
    ctx.beginPath(); ctx.moveTo(-7, 14); ctx.quadraticCurveTo(0, 14 + fl * 1.6, 7, 14); ctx.fillStyle = acc; ctx.globalAlpha = a0 * 0.85; ctx.fill(); ctx.globalAlpha = a0;
  }
  ctx.strokeStyle = '#c9cfdf'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, -27); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -29, 4.5, 0, Math.PI * 2); ctx.fillStyle = o.eye || acc; ctx.fill();
  H.roundRect(ctx, -22, -19, 44, 34, 14); ctx.fillStyle = o.body || '#eef1f8'; ctx.fill();
  H.roundRect(ctx, -16, -12, 32, 18, 8); ctx.fillStyle = '#141a33'; ctx.fill();
  const blink = ((t + seed * 0.71) % 2.9) < 0.1;
  for (const ex of [-7, 7]) { ctx.beginPath(); ctx.ellipse(ex, -3, 3.6, blink ? 0.8 : 3.6, 0, 0, Math.PI * 2); ctx.fillStyle = o.eye || acc; ctx.fill(); }
  ctx.restore();
}
// pill with auto-shrink to maxW (bottom-centre anchored like kit labels); x is clamped so it stays in x 120-860
function pill(ctx, K, x, y, pop, text, o = {}) {
  if (pop <= 0) return;
  let size = o.size || 30; const maxW = o.maxW || 720;
  ctx.save(); ctx.font = K.font.ui(size);
  while (size > 20 && ctx.measureText(String(text)).width + size * 1.4 > maxW) { size -= 1; ctx.font = K.font.ui(size); }
  const w = ctx.measureText(String(text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0);
  ctx.restore();
  const cx = Math.max(120 + w / 2, Math.min(860 - w / 2, x));
  K.drawLabel(ctx, cx, y, pop, { text, size, accent: !!o.accent, dot: !!o.dot });
}
function quoteCard(ctx, H, K, cx, cy, pop, quote, by, acc, maxW = 700) {
  if (pop <= 0) return;
  ctx.save();
  const size = 42, lines = String(quote).split('\n').flatMap((q) => H.wrap(ctx, q, 'display', size, maxW - 70));
  const ch = 40 + lines.length * size * 1.2 + 50;
  ctx.translate(cx, cy); const s = Math.min(1.04, 0.7 + 0.3 * pop); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, pop * 1.5);
  H.roundRect(ctx, -maxW / 2, -ch / 2, maxW, ch, 24); ctx.fillStyle = 'rgba(8,10,22,0.95)'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = H.rgba(acc, 0.85); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.font = H.font('display', size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, 0, -ch / 2 + 40 + size * 0.6 + i * size * 1.2));
  ctx.fillStyle = acc; ctx.font = H.font('ui', 26); ctx.fillText('— ' + by, 0, ch / 2 - 32);
  ctx.restore();
}
function stopwatch(ctx, H, K, x, y, r, u, text, acc, pop) {
  if (pop <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop);
  ctx.fillStyle = '#4a4f73'; H.roundRect(ctx, -14, -r - 22, 28, 18, 6); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r + 8, 0, Math.PI * 2); ctx.fillStyle = '#2c3155'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = '#0b1022'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u); ctx.closePath(); ctx.fillStyle = H.rgba(acc, 0.35); ctx.fill();
  const a = -Math.PI / 2 + Math.PI * 2 * u;
  ctx.strokeStyle = acc; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * (r - 10), Math.sin(a) * (r - 10)); ctx.stroke();
  ctx.font = H.font('display', 34); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, r + 44);
  ctx.restore();
}
