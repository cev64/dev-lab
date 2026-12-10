// Scene "jobless-attack" (full frame). A swarm of small faceless red-eyed bots ("AI tools", metaphor only, no
// techniques) hits public benefit portals. Generic cartoon people only; places appear only as text (abbreviations);
// no seals, logos or real people. First used 2026-12-10 (state unemployment-systems attacks).
// Fits: attacks / fraud waves on public-service portals (benefits, tax, licences), sites taken offline, bank-detail swaps.
// modes (params.mode); every cue is a narration word ("word#n" = its (n+1)th time in the scene) or scene seconds:
//   hook     cold open: bots already pouring into a big `portal` window on a night facade, a `counterLabel` counter
//            races to `total` (+), the screen glitches and goes dark, an `offline` sign slams down by ~2.2 s; a
//            worried claimant with a phone.  params: portal, button, total (12), counterLabel, offline
//   grid     `n` (<= 21) mini portals titled `tileLabel`; bots land and each turns red while the `hitLabel` counter
//            counts; `source` pill (sourceCue), `began` pill (beganCue), accent `ai` pill (aiCue); on offCue `off`
//            portals go dark one by one with OFFLINE plates under an `offLabel` counter.
//            params: n (12), off (4), tileLabel, hitLabel, offLabel, source, began, ai; sourceCue, beganCue, aiCue, offCue
//   claims   night office: claim forms fly into a clerk's tray; on spikeCue a `meter`/`meter2` meter spikes and forms
//            get a headstone badge (empty `meter` = no meter, no badges); an account card's EMAIL and BANK rows are
//            overwritten on their cues; `unusual` pill.
//            params: meter, meter2, card, email0, email1, bank0, bank1, changed, unusual; spikeCue, unusualCue, emailCue, bankCue
//   offline  night facade of `states` windows (<= 9 text abbreviations); shutters roll down from downCue to
//            downEndCue under a `countLabel` counter (countCue); `hi` windows glow on hiCues; `link` pill (linkCue);
//            verbatim `quote` card with `qHead` / `by` (quoteCue; empty `quote` = none); `ok` pill + OK stamp (okCue).
//            params: states, hi, hiCues, countLabel, link, quote, qHead, by, ok; downCue, downEndCue, countCue, linkCue,
//            quoteCue, okCue
//   check    living room at night: a just-laid-off claimant (box of desk things) on the sofa waits on a benefit payment
//            (`wait`); coins flow from an `office` to the `mine` bank tile; on swapCue a bot swaps it for `theirs`, and on
//            divertCue the coins curve away to a faceless "?" shadow + `who` pill.
//            params: office, mine, theirs, wait, who; swapCue, divertCue
//   unknown  dark room: three question cards `qs` under a sweeping magnifier (qCues), then a `folder` slides in with
//            a `stamp` (OPEN) and an `agency` pill (folderCue).  params: qs [3], qCues [3], folder, stamp, agency; folderCue
const RED = '#ff4d5e';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const T = { H, K, P, D, at, acc: info.accent, info };
  ctx.save();
  const f = { hook, grid, claims, offline, check, unknown }[P.mode] || hook;
  f(ctx, t, T);
  ctx.restore();
}

// ------------------------------------------------------------------ shared drawing
// small faceless bot, centre anchored, ~90x70 at s = 1
function bot(ctx, H, K, x, y, s, t, seed, hot = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tilt = 0.12 * Math.sin(t * 3 + seed);
  ctx.rotate(tilt);
  // antenna
  ctx.strokeStyle = '#59607f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -46); ctx.stroke();
  const blink = 0.5 + 0.5 * Math.sin(t * 8 + seed * 2);
  ctx.fillStyle = H.mixHex('#7a1a24', RED, blink); ctx.beginPath(); ctx.arc(0, -48, 6, 0, Math.PI * 2); ctx.fill();
  // body
  H.roundRect(ctx, -44, -32, 88, 64, 26); ctx.fillStyle = '#2c3252'; ctx.fill();
  ctx.save(); H.roundRect(ctx, -44, -32, 88, 64, 26); ctx.clip(); ctx.fillStyle = '#20253f'; ctx.fillRect(14, -32, 40, 64); ctx.restore();
  H.roundRect(ctx, -32, -14, 64, 28, 14); ctx.fillStyle = '#090b16'; ctx.fill();
  K.glow(ctx, 0, 0, 46, RED, 0.35 * hot);
  ctx.fillStyle = RED;
  ctx.beginPath(); ctx.ellipse(-12, 0, 7, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(12, 0, 7, 6, 0, 0, Math.PI * 2); ctx.fill();
  // side thrusters
  ctx.fillStyle = 'rgba(160,180,255,0.35)';
  for (const sx of [-50, 50]) { const w = 6 + 3 * Math.sin(t * 20 + seed + sx); ctx.beginPath(); ctx.ellipse(sx, 8, 6, w, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

// a portal window (browser-like). centre-top anchored at (x, y), w x h. o: title, hot 0..1, dark 0..1, t, acc, mini
function portal(ctx, H, K, x, y, w, h, o) {
  const t = o.t || 0, hot = o.hot || 0, dark = o.dark || 0, mini = !!o.mini;
  const x0 = x - w / 2, r = mini ? 10 : 20, bar = mini ? 22 : 54;
  ctx.save();
  if (!mini) K.shadow(ctx, x, y + h + 20, w * 0.8);
  H.roundRect(ctx, x0, y, w, h, r); ctx.fillStyle = '#e9edf7'; ctx.fill();
  // title bar
  ctx.save(); H.roundRect(ctx, x0, y, w, h, r); ctx.clip();
  ctx.fillStyle = H.mixHex('#3b4672', RED, hot * 0.8); ctx.fillRect(x0, y, w, bar);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#ff7a7a', '#ffd36a', '#7be08f'][i]; ctx.beginPath(); ctx.arc(x0 + (mini ? 10 : 24) + i * (mini ? 10 : 22), y + bar / 2, mini ? 3 : 7, 0, Math.PI * 2); ctx.fill(); }
  if (o.title) {
    ctx.font = H.font('display', mini ? 15 : 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const ft = H.fitText(ctx, o.title, 'display', mini ? 15 : 30, mini ? 10 : 18, w - (mini ? 50 : 130)); ctx.font = ft.font;
    ctx.fillText(o.title, x + (mini ? 10 : 30), y + bar / 2 + 1);
  }
  // form rows + a button
  const pad = mini ? 12 : 34, rowH = mini ? 9 : 28, gap = mini ? 8 : 22;
  let ry = y + bar + (mini ? 10 : 34);
  const rows = mini ? 2 : 3;
  for (let i = 0; i < rows; i++) {
    if (!mini) { ctx.fillStyle = '#8a93b0'; ctx.fillRect(x0 + pad, ry, 90, 10); ry += 18; }
    H.roundRect(ctx, x0 + pad, ry, w - pad * 2, rowH, mini ? 4 : 8); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = '#c3c9db'; ctx.lineWidth = mini ? 1 : 2; ctx.stroke();
    ry += rowH + gap;
  }
  const bw = mini ? w * 0.5 : w * 0.46, bh = mini ? 12 : 44;
  H.roundRect(ctx, x - bw / 2, ry, bw, bh, bh / 2); ctx.fillStyle = hot > 0.2 ? RED : (o.acc || '#c4ff3a'); ctx.fill();
  if (!mini && o.button) { ctx.font = H.font('bold', 22); ctx.fillStyle = '#10142a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.button, x, ry + bh / 2 + 1); }
  // attacked: red wash + glitch stripes
  if (hot > 0) {
    ctx.fillStyle = H.rgba(RED, 0.16 * hot * (0.6 + 0.4 * Math.sin(t * 13)));
    ctx.fillRect(x0, y + bar, w, h - bar);
    for (let i = 0; i < (mini ? 2 : 5); i++) {
      const k = Math.floor(t * 9) + i * 7, gy = y + bar + H.hash(k, 3) * (h - bar - 12), gw = w * (0.3 + 0.6 * H.hash(k, 4));
      ctx.fillStyle = H.rgba(i % 2 ? '#ff9aa4' : '#8fd3ff', 0.35 * hot);
      ctx.fillRect(x0 + H.hash(k, 5) * (w - gw), gy, gw, mini ? 3 : 8);
    }
  }
  // offline: screen goes dark
  if (dark > 0) {
    ctx.fillStyle = H.rgba('#05060c', 0.92 * dark); ctx.fillRect(x0, y, w, h);
    if (dark > 0.5) {
      ctx.globalAlpha = (dark - 0.5) * 2;
      ctx.font = H.font('display', mini ? 16 : 34); ctx.fillStyle = '#ff7a86'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(o.offText || 'OFFLINE', x, y + h / 2);
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
  ctx.restore();
}

// counter panel: small label over a big number, centre anchored
function counter(ctx, H, K, x, y, label, value, pop, col, acc) {
  if (pop <= 0) return;
  ctx.save(); ctx.translate(x, y); const s = 0.6 + 0.4 * pop; ctx.scale(s, s); ctx.globalAlpha = Math.min(1, pop * 1.5);
  ctx.font = H.font('display', 64); const vw = ctx.measureText(String(value)).width;
  ctx.font = H.font('ui', 24); const lw = ctx.measureText(label).width;
  const w = Math.max(vw, lw) + 56, h = 116;
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 22); ctx.fillStyle = 'rgba(10,12,24,0.9)'; ctx.fill();
  ctx.strokeStyle = H.rgba(col || acc, 0.8); ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = H.font('ui', 24); ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.fillText(label, 0, -32);
  ctx.font = H.font('display', 64); ctx.fillStyle = col || acc; ctx.fillText(String(value), 0, 16);
  ctx.restore();
}

// hanging sign that slams down on two ropes, text in the middle; (x, y) = sign centre once settled
function hangSign(ctx, H, x, y, w, h, text, k, t, col) {
  if (k <= 0) return;
  const drop = H.easeOutBack ? H.easeOutBack(Math.min(1, k)) : k;
  const yy = y - (1 - drop) * 420, sw = Math.sin(Math.max(0, t) * 5) * 0.04 * Math.max(0, 1 - (k - 1) * 0.6);
  ctx.save(); ctx.translate(x, yy - h / 2 - 60); ctx.rotate(sw);
  ctx.strokeStyle = '#c9cfe4'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-w / 3, -200); ctx.lineTo(-w / 3, 60); ctx.moveTo(w / 3, -200); ctx.lineTo(w / 3, 60); ctx.stroke();
  ctx.translate(0, 60 + h / 2);
  H.glow(ctx, 0, 0, w * 0.7, col || RED, 0.35);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 18); ctx.fillStyle = col || RED; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; H.roundRect(ctx, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 12); ctx.stroke();
  ctx.font = H.font('condensed', h * 0.6); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const ft = H.fitText(ctx, text, 'condensed', h * 0.6, 24, w - 50); ctx.font = ft.font;
  ctx.fillText(text, 0, 3);
  ctx.restore();
}

// claim form (small document) centre anchored ~70x90 at s = 1; badge = headstone icon
function claimForm(ctx, H, x, y, s, rot, badge, acc) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -36, -46, 72, 92, 8); ctx.fillStyle = '#f3f5fb'; ctx.fill();
  ctx.fillStyle = '#3b4672'; ctx.fillRect(-36, -46, 72, 18);
  ctx.font = H.font('bold', 12); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CLAIM', 0, -37);
  ctx.fillStyle = '#b9c1d6'; for (let i = 0; i < 4; i++) ctx.fillRect(-26, -16 + i * 14, i === 3 ? 30 : 52, 6);
  if (badge) {
    ctx.save(); ctx.translate(20, 28);
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(-10, 12); ctx.lineTo(-10, -4); ctx.arc(0, -4, 10, Math.PI, 0); ctx.lineTo(10, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = RED; ctx.fillRect(-1.5, -9, 3, 12); ctx.fillRect(-5, -5, 10, 3);
    ctx.restore();
  }
  ctx.restore();
}

// faceless shadow figure with a "?" (unknown recipient), bottom-centre anchored ~110x230
function shadowFigure(ctx, H, K, x, y, s, t, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 100);
  ctx.fillStyle = '#1b2040';
  H.roundRect(ctx, -40, -150, 80, 150, 30); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -180, 40, 0, Math.PI * 2); ctx.fill();
  ctx.font = H.font('display', 56); ctx.fillStyle = H.rgba('#ff9aa4', 0.6 + 0.3 * Math.sin(t * 4)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('?', 0, -176);
  ctx.restore();
}

function pill(K, ctx, t, x, y, tt, text, o = {}) {
  const p = K.popIn(t, tt, 0.4);
  if (p > 0 && text) K.drawLabel(ctx, x, y, p, Object.assign({ text, size: 28 }, o));
}

// kit whose drawLabel keeps the whole pill inside x 135-840 (safe under the template's zoom)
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

// ------------------------------------------------------------------ modes
function hook(ctx, t, T) {
  const { H, K, P, D, acc } = T;
  const tDark = Math.min(1.5, D * 0.4), tSign = tDark + 0.35;
  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 728 }, { t: D, zoom: 1.08, x: 487, y: 728 }]);
  if (t > tSign + 0.3) K.cameraShake(ctx, t, tSign + 0.35, 0.35, 7);
  K.world.city(ctx, { t, time: 'night', groundY: 1000 });
  const alarm = 0.5 + 0.5 * Math.sin(t * 9);
  ctx.save(); ctx.globalAlpha = 0.06 + 0.06 * alarm; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  // state office facade
  H.roundRect(ctx, 175, 575, 640, 435, 18); ctx.fillStyle = '#2a3157'; ctx.fill();
  ctx.fillStyle = '#323a66'; ctx.fillRect(175, 575, 640, 30);
  for (let i = 0; i < 4; i++) { H.roundRect(ctx, 205 + i * 160, 930, 26, 80, 6); ctx.fillStyle = '#3c4576'; ctx.fill(); }
  // the portal
  const hot = 0.6 + 0.4 * Math.min(1, t / 0.6);
  const dark = H.smooth((t - tDark) / 0.45);
  const portalName = String(P.portal || 'BENEFITS');
  portal(ctx, H, K, 495, 625, 520, 320, { t, title: portalName, hot, dark, acc, button: P.button || 'FILE A CLAIM', offText: '' });
  // bot swarm pouring in from both top corners
  const tx = 495, ty = 820;
  for (let i = 0; i < 18; i++) {
    const per = 1.6, born = -1.6 + i * (per / 9), age = ((t - born) % per + per) % per;
    const u = age / 1.05; if (u >= 1) continue;
    if (t > tDark + 0.6 && age < 0.2) continue;
    const left = i % 2 === 0;
    const x0 = left ? -60 : 1140, y0 = 560 + 260 * H.hash(i, 1);
    const ex = tx + (H.hash(i, 2) - 0.5) * 380, ey = ty + (H.hash(i, 3) - 0.5) * 160;
    const e = H.easeInOutCubic(u);
    const x = H.lerp(x0, ex, e), y = H.lerp(y0, ey, e) - Math.sin(u * Math.PI) * 60;
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 5);
    bot(ctx, H, K, x, y, 0.62 + 0.15 * H.hash(i, 4), t, i, 1); ctx.restore();
    if (u > 0.85) { K.glow(ctx, ex, ey, 60, RED, (1 - u) * 4); }
  }
  // keep the portal's title readable over the swarm
  if (dark < 0.7) {
    ctx.save(); ctx.globalAlpha = 1 - dark / 0.7;
    ctx.font = H.font('display', 30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(60,10,20,0.85)'; { const ft = H.fitText(ctx, portalName, 'display', 30, 18, 390); ctx.font = ft.font; }
    ctx.strokeText(portalName, 525, 653);
    ctx.fillStyle = '#ffffff'; ctx.fillText(portalName, 525, 653);
    ctx.restore();
  }
  // the claimant
  K.drawPerson(ctx, 150, 1035, 1.05, { t, pose: 'phone', mood: t > tDark ? 'shocked' : 'worried', shirt: 2, skin: 1, hair: 3, hairStyle: 'short', seed: 3 });
  // OFFLINE sign
  hangSign(ctx, H, 495, 800, 440, 140, P.offline || 'OFFLINE', (t - tSign) / 0.45, t - tSign, RED);
  // counter
  const tot = Math.max(1, Math.round(+(P.total || 12)));
  const n = Math.round(H.lerp(Math.round(tot * 0.65), tot, H.smooth(Math.min(1, t / Math.min(1.9, D * 0.5)))));
  counter(ctx, H, K, 487, 525, P.counterLabel || 'SITES HIT', n + (n >= tot ? '+' : ''), 1, RED, acc);
}

function grid(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const N = Math.max(1, Math.min(21, Math.round(+(P.n || 12)))), OFF = Math.max(0, Math.min(N, Math.round(+(P.off == null ? 4 : P.off))));
  const tSrc = at(P.sourceCue, D * 0.12) - 0.2, tBegan = at(P.beganCue, D * 0.33) - 0.2, tAi = at(P.aiCue, D * 0.45) - 0.2;
  const tOff = at(P.offCue, D * 0.72) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 728 }, { t: D, zoom: 1.04, x: 487, y: 728 }]);
  // dark night backdrop with a faint grid
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#070b1e'); g.addColorStop(0.55, '#121a3d'); g.addColorStop(1, '#05070f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  ctx.strokeStyle = 'rgba(120,140,255,0.07)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1080; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1920); ctx.stroke(); }
  for (let y = 0; y < 1920; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
  // tiles: a row of 5, then rows of 4
  const rows = [Math.min(5, N)]; while (rows.reduce((a, b) => a + b, 0) < N) rows.push(Math.min(4, N - rows.reduce((a, b) => a + b, 0)));
  const TW = 140, TH = 76, GX = 20, GY = 14, top = 712;
  const tiles = []; let k = 0;
  rows.forEach((c, r) => { const w = c * TW + (c - 1) * GX, x0 = 487 - w / 2 + TW / 2; for (let i = 0; i < c && k < N; i++, k++) tiles.push({ x: x0 + i * (TW + GX), y: top + r * (TH + GY) }); });
  // hit order (deterministic shuffle) and hit times spread from 0.3 s to just before tAi + 1
  const order = tiles.map((_, i) => i).sort((a, b) => H.hash(a, 11) - H.hash(b, 11));
  const hitEnd = Math.max(2.5, Math.min(tOff - 0.6, tAi + 1.2));
  const hitAt = []; order.forEach((ti, j) => { hitAt[ti] = 0.3 + (hitEnd - 0.3) * (j / Math.max(1, N - 1)); });
  const offSet = order.slice(0, OFF).sort((a, b) => a - b);
  let hits = 0;
  tiles.forEach((p, i) => {
    const h = H.clamp((t - hitAt[i]) / 0.3); if (h > 0) hits++;
    const oi = offSet.indexOf(i), tD = oi >= 0 ? tOff + oi * 0.28 : Infinity;
    const dark = H.smooth((t - tD) / 0.35);
    portal(ctx, H, K, p.x, p.y, TW, TH, { t: t + i, title: P.tileLabel || 'PORTAL', hot: h, dark, acc, mini: true, offText: 'OFFLINE' });
    // bot arriving at the tile
    const fly = (t - (hitAt[i] - 0.7)) / 0.7;
    if (fly > 0 && fly < 1.6) {
      const u = Math.min(1, fly), e = H.easeInOutCubic(u);
      const sx = i % 2 ? 1120 : -40, sy = 520;
      const x = H.lerp(sx, p.x + 40, e), y = H.lerp(sy, p.y + 10, e) - Math.sin(u * Math.PI) * 80;
      ctx.save(); ctx.globalAlpha = fly < 1 ? 1 : Math.max(0, 1 - (fly - 1) / 0.6); bot(ctx, H, K, x, y, 0.42, t, i); ctx.restore();
    }
  });
  // counters
  const cp = K.popIn(t, 0.1, 0.4);
  const offN = offSet.filter((_, j) => t > tOff + j * 0.28 + 0.2).length;
  const hitLabel = P.hitLabel || 'SITES HIT';
  if (t < tOff || OFF === 0) counter(ctx, H, K, 487, 645, hitLabel, hits, cp, RED, acc);
  else {
    const m = K.popIn(t, tOff, 0.4);
    counter(ctx, H, K, 330, 645, hitLabel, hits, 1, RED, acc);
    counter(ctx, H, K, 650, 645, P.offLabel || 'PORTALS OFFLINE', offN, m, '#ffffff', acc);
  }
  // pills (bottom-anchored)
  pill(K, ctx, t, 487, 505, tSrc, P.source == null ? 'Per officials' : P.source, { dot: true });
  pill(K, ctx, t, 300, 570, tBegan, P.began == null ? 'Began: this week' : P.began);
  pill(K, ctx, t, 655, 570, tAi, P.ai == null ? 'AI tools involved' : P.ai, { accent: true });
}

function claims(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const tSpike = at(P.spikeCue, D * 0.28) - 0.2, tUnusual = at(P.unusualCue, D * 0.56) - 0.2;
  const tMail = at(P.emailCue, D * 0.72) - 0.1, tBank = at(P.bankCue, D * 0.8) - 0.1;
  const hasMeter = P.meter !== '';
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 728 }, { t: D, zoom: 1.04, x: 487, y: 728 }]);
  K.world.office(ctx, { t, time: 'night' });
  ctx.fillStyle = 'rgba(5,7,18,0.35)'; ctx.fillRect(0, 0, 1080, 1920);
  // clerk behind a desk, tray of claims
  const worried = t > tSpike + 0.4;
  K.drawPerson(ctx, 250, 985, 1.15, { t, pose: worried ? 'shrug' : 'stand', mood: worried ? 'worried' : 'neutral', shirt: 3, skin: 3, hair: 1, hairStyle: 'bun', seed: 9, look: 0.5 });
  K.drawDesk(ctx, 270, 1040, 1.15);
  // tray
  H.roundRect(ctx, 300, 880, 160, 30, 6); ctx.fillStyle = '#5a6390'; ctx.fill();
  const landed = Math.min(9, Math.floor(Math.max(0, t - 0.2) / 0.55) + 2);
  for (let i = 0; i < landed; i++) claimForm(ctx, H, 380 + (H.hash(i, 6) - 0.5) * 14, 870 - i * 7, 0.9, Math.PI / 2 + (H.hash(i, 7) - 0.5) * 0.2, false, acc);
  // forms flying in from the top-left, carried in by little bots
  for (let i = 0; i < 9; i++) {
    const per = 2.2, born = -2.2 + i * (per / 4.5), age = ((t - born) % per + per) % per;
    const u = age / 1.3; if (u >= 1) continue;
    const e = H.easeInOutCubic(u);
    const x = H.lerp(-40, 380, e), y = H.lerp(560 + 80 * H.hash(i, 1), 860, e) - Math.sin(u * Math.PI) * 140;
    const dead = hasMeter && t - age + 0.65 > tSpike && H.hash(i, 9) > 0.25;
    claimForm(ctx, H, x, y, 1.0, (1 - u) * 0.6, dead, acc);
    if (u < 0.7) bot(ctx, H, K, x - 40, y - 60, 0.4, t, i);
  }
  // deceased-claims meter (top-left)
  const mp = hasMeter ? K.popIn(t, tSpike - 0.15, 0.4) : 0;
  if (mp > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, mp * 1.5);
    H.roundRect(ctx, 95, 490, 400, 200, 22); ctx.fillStyle = 'rgba(10,12,24,0.9)'; ctx.fill(); ctx.strokeStyle = H.rgba(RED, 0.7); ctx.lineWidth = 3; ctx.stroke();
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(P.meter || 'Claims from people', 120, 524); ctx.fillText(P.meter2 || "who've died", 120, 554);
    const bars = [0.12, 0.1, 0.14, 0.12, 0.16, 1];
    const g = H.smooth((t - tSpike) / 0.8);
    bars.forEach((b, i) => {
      const hgt = (i === 5 ? 0.12 + (b - 0.12) * g : b) * 100;
      H.roundRect(ctx, 125 + i * 56, 670 - hgt, 38, hgt, 6); ctx.fillStyle = i === 5 ? RED : '#5a6390'; ctx.fill();
    });
    if (g > 0.6) { ctx.font = H.font('display', 26); ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.fillText('SPIKE', 125 + 5 * 56 + 19 - 60, 590); }
    ctx.restore();
  }
  // account card (right)
  const X0 = 545, Y0 = 505, W = 360, HH = 330;
  const cardP = K.popIn(t, 0.15, 0.45);
  if (cardP > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, cardP * 1.5);
    K.shadow(ctx, X0 + W / 2, Y0 + HH + 30, W * 0.8);
    H.roundRect(ctx, X0, Y0, W, HH, 24); ctx.fillStyle = '#eef1f8'; ctx.fill();
    ctx.save(); H.roundRect(ctx, X0, Y0, W, HH, 24); ctx.clip(); ctx.fillStyle = '#3b4672'; ctx.fillRect(X0, Y0, W, 70); ctx.restore();
    ctx.fillStyle = '#c9d2ea'; ctx.beginPath(); ctx.arc(X0 + 42, Y0 + 35, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    { const ft = H.fitText(ctx, P.card || 'CLAIMANT ACCOUNT', 'bold', 26, 18, W - 100); ctx.font = ft.font; }
    ctx.fillText(P.card || 'CLAIMANT ACCOUNT', X0 + 74, Y0 + 36);
    const rows = [
      { k: 'EMAIL', a: P.email0 || 'j•••@mail.com', b: P.email1 || 'x7q•••@inbox.net', tt: tMail },
      { k: 'BANK', a: P.bank0 || 'Acct •••• 4821', b: P.bank1 || 'Acct •••• 9930', tt: tBank },
    ];
    rows.forEach((r, i) => {
      const y = Y0 + 112 + i * 104, ch = H.clamp((t - r.tt) / 0.5);
      ctx.font = H.font('ui', 22); ctx.fillStyle = '#6b7496'; ctx.textAlign = 'left'; ctx.fillText(r.k, X0 + 28, y);
      H.roundRect(ctx, X0 + 24, y + 16, W - 48, 50, 10); ctx.fillStyle = ch > 0 ? H.mixHex('#ffffff', '#ffe1e4', ch) : '#ffffff'; ctx.fill();
      ctx.strokeStyle = ch > 0 ? RED : '#c3c9db'; ctx.lineWidth = 2; ctx.stroke();
      ctx.font = H.font('bold', 26); ctx.textBaseline = 'middle';
      if (ch < 0.5) { ctx.fillStyle = '#20263f'; ctx.globalAlpha = 1 - ch * 2; ctx.fillText(r.a, X0 + 40, y + 42); }
      else { const txt = K.typewriter ? K.typewriter(r.b, t - r.tt - 0.25, 26) : r.b; ctx.fillStyle = RED; ctx.globalAlpha = 1; ctx.fillText(txt, X0 + 40, y + 42); }
      ctx.globalAlpha = 1;
      if (ch >= 1) { const sp = K.popIn(t, r.tt + 0.5, 0.35); if (sp > 0) K.drawLabel(ctx, X0 + W - 80, y + 6, sp, { text: P.changed || 'CHANGED', size: 22 }); }
    });
    ctx.restore();
    // the bot editing the card
    const bx = X0 + W - 20 + 10 * Math.sin(t * 1.3), by = Y0 + HH + 70 + K.bob(t, 8, 1.2);
    bot(ctx, H, K, bx, by, 0.7, t, 4);
    if (t > tMail - 0.4 && t < tBank + 1.4) {
      const ty = t < tBank - 0.1 ? Y0 + 170 : Y0 + 274;
      ctx.strokeStyle = H.rgba(RED, 0.5 + 0.3 * Math.sin(t * 20)); ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(bx - 10, by - 20); ctx.lineTo(X0 + W - 60, ty); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  pill(K, ctx, t, 725, 1010, tUnusual, P.unusual == null ? 'Unusual number of changes' : P.unusual, { accent: true });
}

function offline(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const S = (P.states || ['A', 'B', 'C', 'D', 'E', 'F']).slice(0, 9).map(String);
  const tDown = at(P.downCue, D * 0.1) - 0.1, tDownEnd = Math.max(tDown + 0.9, at(P.downEndCue, D * 0.24));
  const tCount = at(P.countCue, D * 0.2) - 0.2, tLink = at(P.linkCue, D * 0.45) - 0.3;
  const tQuote = at(P.quoteCue, D * 0.6) - 0.2, tOk = at(P.okCue, D * 0.85) - 0.3;
  const hi = P.hi || [], hiT = (P.hiCues || []).map((c, i) => at(c, D * (0.3 + 0.05 * i)) - 0.1);
  const q = P.quote === '' ? 0 : H.smooth((t - tQuote) / 0.5);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 728 }, { t: tQuote, zoom: 1.03, x: 487, y: 728 }, { t: D, zoom: 1.05, x: 487, y: 728 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1010 });
  // big public-office facade
  const FX0 = 110, FX1 = 870, FY0 = 600;
  H.roundRect(ctx, FX0, FY0, FX1 - FX0, 1010 - FY0 + 10, 16); ctx.fillStyle = '#29305a'; ctx.fill();
  ctx.fillStyle = '#353e70'; ctx.fillRect(FX0 - 14, FY0 - 6, FX1 - FX0 + 28, 24);
  const CW_ = 200, CH_ = 96, gx = 40, gy = 22, gx0 = 487 - (3 * CW_ + 2 * gx) / 2;
  S.forEach((st, i) => {
    const c = i % 3, r = Math.floor(i / 3), x = gx0 + c * (CW_ + gx), y = 640 + r * (CH_ + gy);
    const td = tDown + (tDownEnd - tDown) * (i / Math.max(1, S.length - 1));
    const k = H.easeOutCubic(H.clamp((t - td) / 0.4));
    // window: a little glowing portal
    H.roundRect(ctx, x, y, CW_, CH_, 10); ctx.fillStyle = '#dfe6f8'; ctx.fill();
    ctx.fillStyle = '#3b4672'; ctx.fillRect(x, y, CW_, 22);
    ctx.fillStyle = '#b9c1d6'; ctx.fillRect(x + 18, y + 40, CW_ - 36, 12); ctx.fillRect(x + 18, y + 62, CW_ - 70, 12);
    // shutter
    if (k > 0) {
      const sh = CH_ * k;
      ctx.save(); H.roundRect(ctx, x, y, CW_, CH_, 10); ctx.clip();
      ctx.fillStyle = '#4a5070'; ctx.fillRect(x, y, CW_, sh);
      ctx.strokeStyle = '#353a55'; ctx.lineWidth = 3;
      for (let yy = y + 10; yy < y + sh; yy += 13) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + CW_, yy); ctx.stroke(); }
      ctx.restore();
      if (k > 0.9) { H.roundRect(ctx, x + CW_ / 2 - 56, y + CH_ - 30, 112, 24, 6); ctx.fillStyle = RED; ctx.fill(); ctx.font = H.font('bold', 17); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OFFLINE', x + CW_ / 2, y + CH_ - 17); }
    }
    // state abbreviation plate above
    const hj = hi.indexOf(st), hk = hj >= 0 && hiT[hj] != null ? H.clamp((t - hiT[hj]) / 0.3) : 0;
    const pulse = hk > 0 ? 0.5 + 0.5 * Math.sin((t - hiT[hj]) * 6) : 0;
    if (hk > 0) K.glow(ctx, x + CW_ / 2, y + CH_ / 2, 150, acc, 0.25 * hk + 0.15 * pulse);
    ctx.font = H.font('display', 40); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 6; ctx.strokeStyle = '#0a0d1e'; { const ft = H.fitText(ctx, st, 'display', 40, 22, CW_ - 24); ctx.font = ft.font; }
    ctx.strokeText(st, x + CW_ / 2, y + 46);
    ctx.fillStyle = hk > 0 ? acc : '#ffffff'; ctx.fillText(st, x + CW_ / 2, y + 46);
    if (hk > 0) { ctx.strokeStyle = H.rgba(acc, hk); ctx.lineWidth = 5; H.roundRect(ctx, x - 6, y - 6, CW_ + 12, CH_ + 12, 14); ctx.stroke(); }
  });
  // a claimant walks up and shrugs
  const wk = H.clamp((t - 0.2) / 2.4), px = H.lerp(-80, 175, H.easeOutCubic(wk));
  K.drawPerson(ctx, px, 1040, 1.0, { t, walk: wk < 1 ? t : undefined, pose: t > tDownEnd ? 'shrug' : 'stand', mood: t > tDownEnd ? 'worried' : 'neutral', shirt: 1, skin: 2, hair: 2, hairStyle: 'long', seed: 5 });
  // counter + link pill
  const cp = K.popIn(t, tCount, 0.4);
  const downN = S.filter((_, i) => t > tDown + (tDownEnd - tDown) * (i / Math.max(1, S.length - 1)) + 0.3).length;
  ctx.save(); ctx.globalAlpha = 1 - q;
  counter(ctx, H, K, 487, 530, P.countLabel || 'SITES DOWN', downN, cp, RED, acc);
  ctx.restore();
  if (t > tLink) {
    const lp = K.popIn(t, tLink, 0.4);
    ctx.save(); ctx.globalAlpha = 1 - 0.7 * q;
    K.drawLabel(ctx, 487, 1045, lp, { text: P.link || 'All linked?  Not clear', size: 26, dot: true });
    ctx.restore();
  }
  // quote card
  if (q > 0) {
    ctx.save(); ctx.fillStyle = H.rgba('#05070f', 0.65 * q); ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    const qp = K.popIn(t, tQuote, 0.45);
    const X0 = 115, X1 = 860, W = X1 - X0, Y0 = 560;
    const text = P.quote || '“Verbatim quote goes here”';
    const lines = H.wrap(ctx, text, 'display', 46, W - 80);
    const HH = 120 + lines.length * 56 + 50;
    ctx.save(); ctx.translate(487, Y0 + HH / 2); const s = 0.75 + 0.25 * qp; ctx.scale(s, s); ctx.globalAlpha = Math.min(1, qp * 1.5);
    H.roundRect(ctx, -W / 2, -HH / 2, W, HH, 26); ctx.fillStyle = 'rgba(12,14,30,0.95)'; ctx.fill();
    ctx.strokeStyle = H.rgba(acc, 0.8); ctx.lineWidth = 3; ctx.stroke();
    ctx.font = H.font('ui', 26); ctx.fillStyle = acc; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    { const ft = H.fitText(ctx, P.qHead || 'OFFICIALS SAID', 'ui', 26, 18, W - 80); ctx.font = ft.font; }
    ctx.fillText(P.qHead || 'OFFICIALS SAID', -W / 2 + 40, -HH / 2 + 48);
    ctx.font = H.font('display', 46); ctx.fillStyle = '#ffffff';
    lines.forEach((ln, i) => ctx.fillText(ln, -W / 2 + 40, -HH / 2 + 112 + i * 56));
    ctx.font = H.font('body', 24); ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillText(P.by || '— spokesperson', -W / 2 + 40, HH / 2 - 36);
    ctx.restore();
    // still processed pill under the quote
    const op = K.popIn(t, tOk, 0.4);
    if (op > 0) {
      K.drawLabel(ctx, 487, Y0 + HH + 92, op, { text: P.ok || 'Still processing claims', size: 28, accent: true });
      if (op > 0.5) K.drawStamp(ctx, 790, Y0 + HH + 150, 0.42, { kind: 'check', text: 'OK', land: (t - tOk - 0.2) / 0.5 });
    }
  }
}

function check(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const tSwap = at(P.swapCue, D * 0.5) - 0.3, tDiv = Math.max(tSwap + 1.0, at(P.divertCue, D * 0.85) - 0.6);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 728 }, { t: D, zoom: 1.04, x: 487, y: 728 }]);
  const room = K.world.livingRoomNight(ctx, { t, lampOn: true });
  const sofa = room.sofa;
  // box of desk things beside the sofa (just laid off)
  const bx = 250, by = 1035;
  K.shadow(ctx, bx, by, 150);
  H.roundRect(ctx, bx - 70, by - 90, 140, 90, 6); ctx.fillStyle = '#b98a55'; ctx.fill();
  ctx.fillStyle = '#9b7243'; ctx.fillRect(bx - 70, by - 90, 140, 16);
  K.props.plant(ctx, bx - 30, by - 84, 0.45); K.props.mug(ctx, bx + 30, by - 84, 0.8, t);
  // claimant on the sofa waiting with a phone
  const swapped = t > tSwap + 0.5;
  K.drawPerson(ctx, sofa.x + 40, sofa.feetY, 1.8, { t, pose: 'sit-phone', seat: false, mood: t > tDiv ? 'shocked' : swapped ? 'worried' : 'neutral', shirt: 4, skin: 2, hair: 0, hairStyle: 'curly', seed: 12 });
  // thought pill
  pill(K, ctx, t, sofa.x + 60, 1040, 0.5, P.wait || 'Waiting on that check', { size: 26 });
  // top band: state office -> bank tile path
  const OX = 780, OY = 700, BX = 275, BY = 610;
  // state office (small classical building, text only)
  ctx.save(); ctx.translate(OX, OY);
  K.shadow(ctx, 0, 0, 170);
  ctx.fillStyle = '#3c4576'; ctx.beginPath(); ctx.moveTo(-100, -110); ctx.lineTo(0, -160); ctx.lineTo(100, -110); ctx.closePath(); ctx.fill();
  H.roundRect(ctx, -90, -110, 180, 110, 6); ctx.fillStyle = '#4a548a'; ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#d6dcf0'; ctx.fillRect(-72 + i * 44, -100, 14, 96); }
  ctx.restore();
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(P.office || 'BENEFITS OFFICE', OX, OY + 30);
  // bank tiles
  const tileDraw = (x, y, text, col, a, sub) => {
    ctx.save(); ctx.globalAlpha = a;
    H.roundRect(ctx, x - 120, y - 52, 240, 104, 18); ctx.fillStyle = 'rgba(12,14,30,0.92)'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; { const ft = H.fitText(ctx, sub, 'ui', 22, 16, 210); ctx.font = ft.font; } ctx.fillText(sub, x, y - 20);
    ctx.font = H.font('bold', 30); ctx.fillStyle = col; ctx.fillText(text, x, y + 18);
    ctx.restore();
  };
  const sw = H.smooth((t - tSwap) / 0.6);
  // the original tile slides out down-left, the swapped one in
  tileDraw(BX - sw * 30, BY + sw * 40, P.mine || '•••• 4821', acc, 1 - sw, 'YOUR BANK');
  if (sw > 0) tileDraw(BX, BY, P.theirs || '•••• 9930', RED, sw, 'DETAILS CHANGED');
  // swapping bot
  const bk = H.clamp((t - (tSwap - 0.8)) / 0.8), bl = H.clamp((t - (tSwap + 0.9)) / 0.9);
  if (bk > 0 && bl < 1) {
    const x = bl > 0 ? H.lerp(BX + 150, -80, H.easeInOutCubic(bl)) : H.lerp(-80, BX + 150, H.easeOutCubic(bk));
    bot(ctx, H, K, x, BY - 70 - 30 * Math.sin(bk * Math.PI), 0.7, t, 2);
  }
  // coin flow along an arc from the office to the tile; after tDiv, the arc bends away to a shadow figure (right of tile)
  const div = H.smooth((t - tDiv) / 0.6);
  const sx0 = OX - 100, sy0 = OY - 80;
  const endX = H.lerp(BX + 120, 200, div), endY = H.lerp(BY, 840, div);
  for (let i = 0; i < 7; i++) {
    const per = 1.6, age = ((t - i * (per / 7)) % per + per) % per, u = age / per;
    if (t - i * (per / 7) < 0.6 + i * 0 && t < 0.6) continue;
    const x = H.lerp(sx0, endX, u), y = H.lerp(sy0, endY, u) - Math.sin(u * Math.PI) * 120;
    ctx.save(); ctx.globalAlpha = Math.min(1, u * 6, (1 - u) * 6);
    K.drawCoin(ctx, x, y + 32, 0.7, { spin: t * 4 + i, symbol: '$' }); ctx.restore();
  }
  if (div > 0) {
    shadowFigure(ctx, H, K, 200, 1030, 0.85, t, div);
    pill(K, ctx, t, 260, 780, tDiv + 0.2, P.who || 'Someone else?', { size: 26 });
  }
}

function unknown(ctx, t, T) {
  const { H, K, P, D, at, acc } = T;
  const qs = P.qs || ["WHO'S BEHIND IT?", 'WHICH AI TOOLS?', 'ANY MONEY STOLEN?'];
  const qT = (P.qCues || []).map((c, i) => at(c, D * (0.1 + 0.15 * i)) - 0.2);
  while (qT.length < 3) qT.push(D * (0.1 + 0.15 * qT.length));
  const tF = at(P.folderCue, D * 0.6) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 728 }, { t: D, zoom: 1.04, x: 487, y: 728 }]);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
  ctx.fillStyle = 'rgba(5,7,18,0.4)'; ctx.fillRect(0, 0, 1080, 1920);
  const fk = H.smooth((t - tF) / 0.5);
  // three question cards (stacked rows), lifting up and shrinking when the folder arrives
  qs.forEach((q, i) => {
    const p = K.popIn(t, qT[i], 0.45); if (p <= 0) return;
    const y = H.lerp(545 + i * 110, 525 + i * 64, fk), s = H.lerp(1, 0.72, fk);
    ctx.save(); ctx.translate(487, y); ctx.scale(s * (0.7 + 0.3 * p), s * (0.7 + 0.3 * p)); ctx.globalAlpha = Math.min(1, p * 1.5);
    H.roundRect(ctx, -360, -46, 720, 92, 20); ctx.fillStyle = 'rgba(12,14,30,0.92)'; ctx.fill();
    ctx.strokeStyle = H.rgba('#ffffff', 0.2); ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(-305, 0, 28, 0, Math.PI * 2); ctx.fill();
    ctx.font = H.font('display', 36); ctx.fillStyle = '#10142a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', -305, 2);
    ctx.font = H.font('display', 40); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
    const ft = H.fitText(ctx, q, 'display', 40, 24, 580); ctx.font = ft.font; ctx.fillText(q, -255, 2);
    ctx.restore();
  });
  // magnifier sweeping across the cards (before the folder)
  if (t > qT[0] && fk < 1) {
    const u = (t - qT[0]) * 0.8, mx = 487 + 300 * Math.sin(u * 1.7), my = 650 + 110 * Math.sin(u * 1.1);
    ctx.save(); ctx.globalAlpha = 1 - fk;
    ctx.strokeStyle = '#d8deef'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(mx, my, 58, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(180,210,255,0.12)'; ctx.fill();
    ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 42, my + 42); ctx.lineTo(mx + 100, my + 100); ctx.stroke();
    ctx.restore();
  }
  // investigator (generic cartoon) by the folder
  K.drawPerson(ctx, 185, 1040, 1.15, { t, pose: t > tF + 0.6 ? 'point' : 'stand', mood: 'neutral', shirt: 0, skin: 4, hair: 2, hairStyle: 'short', seed: 21, look: 0.6 });
  // case folder slides in
  if (fk > 0) {
    const x = H.lerp(1200, 560, H.easeOutCubic(fk)), y = 870;
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04);
    K.shadow(ctx, 0, 150, 360);
    H.roundRect(ctx, -200, -130, 120, 40, 10); ctx.fillStyle = '#c99a4e'; ctx.fill();
    H.roundRect(ctx, -200, -110, 400, 250, 14); ctx.fillStyle = '#e0b566'; ctx.fill();
    ctx.fillStyle = '#c99a4e'; ctx.fillRect(-200, 110, 400, 30);
    ctx.font = H.font('display', 34); ctx.fillStyle = '#3a2a12'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const L = String(P.folder || 'INVESTIGATION').split(' ');
    const ft = H.fitText(ctx, L.join(' '), 'display', 34, 22, 360);
    ctx.font = ft.font;
    if (L.length > 1 && ctx.measureText(L.join(' ')).width > 340) { ctx.fillText(L.slice(0, Math.ceil(L.length / 2)).join(' '), 0, -50); ctx.fillText(L.slice(Math.ceil(L.length / 2)).join(' '), 0, -6); }
    else ctx.fillText(L.join(' '), 0, -30);
    ctx.restore();
    K.drawStamp(ctx, 660, 1050, 0.62, { kind: 'check', text: P.stamp || 'OPEN', land: (t - tF - 0.6) / 0.5 });
    pill(K, ctx, t, 560, 735, tF + 0.3, P.agency == null ? 'Officials say' : P.agency, { dot: true, size: 26 });
  }
}
