// Scene "account-sweep" (full frame, one beat per mode; promoted to the library from the 2026-12-06 "a platform
// removes over a million under-age accounts under a national ban" explainer). Accounts are generic cartoon profile cards (avatar + grey bars, no names, no
// photos); apps are plain rounded tiles with generic glyphs (photo / people) and a TEXT name: never a logo. People
// are kit cartoons; officials and regulators appear only as text (quote cards, pills).
// Fits: platforms removing / banning accounts (age bans, bot purges, spam sweeps), AI age checks, "still too many"
// reactions, regulator probes of several platforms.
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or numbers (scene seconds); without
// them, fractions of the beat. Pills and stamps stay inside x 135-840. Defaults are generic placeholders ("App A/B",
// "Place", "New rule", "DATE", "AGE", 1,000,000, "Company A-D"); pass the story's names, ages, dates, counts and
// verbatim quote exactly. Counters add "+" unless `plus` is false.
//  hook   (cold open) night sorting room: profile cards ride a belt through an AI scanner arch (`scanner`); flagged
//         ones turn red with a `tag` (FLAGGED) and drop through a trapdoor into a bin; at frame 0 the first flagged
//         card is already over the trapdoor; `stamp` (REMOVED) lands on the bin ~0.7 s; a counter card counts to
//         `value` with `label` by ~1.6 s.
//  ban    a teen with a phone; a big phone with two app tiles (`apps` [2] text names). banCue: `place` + `rule` pills
//         and an `age` barrier ("AGE"; e.g. "16+") drops over the apps; dateCue: calendar card `date` / `dateSub`; pullCue: the teen walks
//         off, account cards stream from the tiles into a bin, counter `value` + `label` (`by` small line).
//  count  two app tiles (shown from the start); stacked account cards rise for `apps` [2] (aCue / bCue) with counts
//         `counts` [2] (strings shown as is)
//         and heights `ratio` [2] (0..1); on halfCue the top half of each glows + dashed line; on sinceCue a card
//         `sinceHead` / `since`.
//  clues  a big profile phone (bio, two posts: cake + school bag) scanned by the kit robot with a magnifier;
//         `head` pill + `chips` [3] on chipCues; `clues` [2] tags on clueCues (cake post, school post); on reviewCue a
//         review card (`review`, `verdict`); on removeCue the phone dims and `stamp` lands.
//  still  dusk plaza: 5 teens with phones, 2 already removed (dark phone, cross); welcomeCue `welcome` pill; quoteCue
//         verbatim `quote` card typed with `by`; the still-scrolling teens get pulsing rings; liftCue `lift` pill.
//  probe  night office: `who` header pill (whoCue); case folders `targets` [<=4] (text names) light on targetCues
//         (first one alone; targets without a cue follow the second one's cue, 0.2 s apart); a magnifier sweeps; lawCue: rule book `law` + `status` pill
//         with an hourglass.
const TAU = Math.PI * 2;

export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, easeOutCubic, roundRect, rgba } = H;
  const RED = '#ff5a5f';
  const mode = P.mode || 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const [ww, n] = String(w).split('#');
    const v = info.timeOf(ww, n ? +n : 0);
    return v == null ? d : v;
  };
  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // ---------- helpers ----------
  const AV = [['#f2c7a5', '#3b2416'], ['#d9a07a', '#1d1a24'], ['#a8714f', '#120f14'], ['#f6d3b8', '#b8732f'], ['#7c4f35', '#0c0b10']];
  const BANDS = ['#6c7cff', '#ff8a5c', '#38c3a1', '#c86cff', '#4fb4ff'];
  // profile card, bottom-centre anchor, 150x180 at s = 1
  const card = (x, y, s, o = {}) => {
    const i = o.seed || 0, av = AV[i % AV.length];
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot);
    if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; roundRect(ctx, -70, -172, 150, 180, 18); ctx.fill();
    ctx.fillStyle = o.dim ? '#7d849c' : '#f4f6fb'; roundRect(ctx, -75, -180, 150, 180, 18); ctx.fill();
    ctx.save(); roundRect(ctx, -75, -180, 150, 180, 18); ctx.clip();
    ctx.fillStyle = o.dim ? '#555b72' : BANDS[i % BANDS.length]; ctx.fillRect(-75, -180, 150, 46); ctx.restore();
    // avatar
    ctx.beginPath(); ctx.arc(0, -122, 34, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -120, 27, 0, TAU); ctx.fillStyle = av[0]; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -128, 27, Math.PI * 1.05, Math.PI * 1.95); ctx.fillStyle = av[1]; ctx.fill();
    ctx.fillStyle = '#1a1626';
    const bl = ((t + i * 0.9) % 2.9) < 0.12 ? 0.25 : 1;
    for (const dx of [-9, 9]) { ctx.beginPath(); ctx.ellipse(dx, -118, 3.6, 3.6 * bl, 0, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = '#1a1626'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, -110, 7, 0.2, Math.PI - 0.2); ctx.stroke();
    // bars
    ctx.fillStyle = o.dim ? '#666c84' : '#c9cfdf'; roundRect(ctx, -50, -70, 100, 13, 6); ctx.fill();
    roundRect(ctx, -36, -46, 72, 11, 5); ctx.fill();
    if (o.flag > 0) { ctx.strokeStyle = rgba(RED, clamp(o.flag)); ctx.lineWidth = 7; roundRect(ctx, -75, -180, 150, 180, 18); ctx.stroke(); }
    ctx.restore();
    if (o.tag && o.tagPop > 0) K.drawLabel(ctx, x, y - 186 * s, Math.min(1.08, o.tagPop), { text: o.tag, size: 24, accent: false });
  };
  const keepX = (x, w) => clamp(x, 135 + w / 2, 840 - w / 2);
  const pill = (x, y, text, tp, o = {}) => {
    const p = K.popIn(t, tp, 0.4); if (p <= 0) return;
    ctx.save(); ctx.font = H.font('ui', o.size || 28);
    const w = ctx.measureText(text).width + (o.size || 28) * 2.4; ctx.restore();
    ctx.save(); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
    K.drawLabel(ctx, keepX(x, w), y, Math.min(1.08, p), Object.assign({ text, size: o.size || 28 }, o)); ctx.restore();
  };
  const stamp = (x, y, lines, land, color, s = 1) => {
    if (land <= 0) return;
    const sc = s * (1 + 1.4 * Math.pow(1 - easeOutCubic(clamp(land / 0.6)), 2));
    ctx.save(); ctx.font = H.font('display', 40);
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 50, h = lines.length * 46 + 30;
    const half = (w * s) / 2 + 12; x = clamp(x, 135 + half, Math.max(135 + half, 840 - half));
    ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-0.14); ctx.globalAlpha = clamp(land / 0.25);
    ctx.fillStyle = 'rgba(12,10,20,0.6)'; roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 7; roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
    ctx.lineWidth = 2.5; roundRect(ctx, -w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 9); ctx.stroke();
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * 46 + 2));
    ctx.restore();
    const b = (land - 0.6) / 0.4;
    if (b > 0 && b < 1) {
      ctx.save(); ctx.strokeStyle = rgba(color, 1 - b); ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, r0 = 140 * s + 40 * b; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.6); ctx.lineTo(x + Math.cos(a) * (r0 + 22), y + Math.sin(a) * (r0 + 22) * 0.6); ctx.stroke(); }
      ctx.restore();
    }
  };
  // counter card: big number + label, centred at x, top y0
  const counter = (x, y0, text, label, p, o = {}) => {
    if (p <= 0) return;
    const W = o.w || 520, Hh = o.h || 150;
    ctx.save(); ctx.translate(x, y0 + Hh / 2); const s = Math.min(1.05, 0.6 + 0.4 * p); ctx.scale(s, s); ctx.globalAlpha *= clamp(p * 2);
    ctx.fillStyle = 'rgba(10,12,24,0.9)'; roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.fill();
    ctx.strokeStyle = rgba(ACC, 0.75); ctx.lineWidth = 3; roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const f = H.fitText(ctx, text, 'display', o.size || 70, 36, W - 40); ctx.font = f.font; ctx.fillStyle = ACC; ctx.fillText(f.text, 0, -Hh / 2 + (o.size || 70) * 0.95 + 14);
    const g = H.fitText(ctx, label, 'ui', 26, 20, W - 40); ctx.font = g.font; ctx.fillStyle = '#ffffff'; ctx.fillText(g.text, 0, Hh / 2 - 22);
    ctx.restore();
  };
  // generic app tile (no logo): rounded square with a photo or people glyph
  const appTile = (x, y, s, kind, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createLinearGradient(-60, -60, 60, 60);
    if (kind === 'photo') { g.addColorStop(0, '#8a7dff'); g.addColorStop(1, '#5d4fd8'); } else { g.addColorStop(0, '#4fb4ff'); g.addColorStop(1, '#2f74d8'); }
    ctx.fillStyle = g; roundRect(ctx, -60, -60, 120, 120, 30); ctx.fill();
    ctx.fillStyle = '#ffffff';
    if (kind === 'photo') {
      roundRect(ctx, -34, -26, 68, 52, 8); ctx.fill();
      ctx.fillStyle = '#5d4fd8'; ctx.beginPath(); ctx.moveTo(-28, 20); ctx.lineTo(-8, -4); ctx.lineTo(6, 10); ctx.lineTo(14, 2); ctx.lineTo(28, 20); ctx.fill();
      ctx.beginPath(); ctx.arc(16, -12, 6, 0, TAU); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(-14, -12, 13, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(16, -8, 11, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-14, 22, 24, 16, 0, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.ellipse(16, 22, 20, 14, 0, Math.PI, 0); ctx.fill();
    }
    if (o.lock > 0) { ctx.fillStyle = `rgba(10,12,24,${0.55 * clamp(o.lock)})`; roundRect(ctx, -60, -60, 120, 120, 30); ctx.fill(); }
    ctx.restore();
  };
  const calendar = (x0, y0, w, head, main, p) => {
    if (p <= 0) return;
    const h = 120;
    ctx.save(); ctx.translate(x0 + w / 2, y0 + h / 2); const s = Math.min(1.05, p); ctx.scale(s, s); ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
    roundRect(ctx, x0, y0, w, h, 20); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    roundRect(ctx, x0 + 16, y0 + 16, 46, 46, 8); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#3b4672'; ctx.stroke();
    ctx.fillStyle = ACC; ctx.fillRect(x0 + 17, y0 + 17, 44, 13);
    ctx.fillStyle = '#3b4672'; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x0 + 23 + c * 13, y0 + 36 + r * 12, 8, 7);
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const a = H.fitText(ctx, head.toUpperCase(), 'ui', 24, 18, w - 96); ctx.font = a.font; ctx.fillStyle = '#5a6488'; ctx.fillText(a.text, x0 + 76, y0 + 40);
    const b = H.fitText(ctx, main, 'display', 36, 22, w - 36); ctx.font = b.font; ctx.fillStyle = '#141829'; ctx.textBaseline = 'alphabetic'; ctx.fillText(b.text, x0 + 18, y0 + 104);
    ctx.restore();
  };
  const bin = (x, y, w, h, label, glow) => {
    // back rim (cards drop behind the front face)
    ctx.fillStyle = '#20243f'; roundRect(ctx, x - w / 2, y - h, w, 30, 10); ctx.fill();
    return () => {
      ctx.fillStyle = '#3a3f6a'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h + 18); ctx.lineTo(x + w / 2, y - h + 18); ctx.lineTo(x + w / 2 - 18, y); ctx.lineTo(x - w / 2 + 18, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#4a5086'; roundRect(ctx, x - w / 2 - 8, y - h + 10, w + 16, 22, 10); ctx.fill();
      if (glow > 0) K.glow(ctx, x, y - h / 2, w * 0.6, RED, 0.15 * glow);
      if (label) { ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, y - h * 0.45); }
    };
  };

  ctx.save();
  // =========================================================================================== hook
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 500, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 980, window: false, lamp: false, picture: false, plant: false, wall: '#1c1f3f', floor: '#151830' });
    const BELT = 870, GX = 380, DROPX = 690, V = 270, CS = 0.9;
    // wall: faint grid of account tiles
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) {
      ctx.fillStyle = rgba('#8ea2ff', 0.035 + 0.03 * Math.max(0, Math.sin(t * 1.4 + H.hash(r, c) * 6)));
      roundRect(ctx, 40 + c * 118, 680 + r * 64, 96, 50, 10); ctx.fill();
    }
    const front = bin(DROPX, 1045, 250, 160, '', 1);
    // cards: x(t) = x0 + V t; flagged ones fall at DROPX
    const flags = [1, 1, 0, 1, 1, 0, 1, 1];
    const cards = flags.map((f, i) => ({ f, x0: DROPX - 0.3 * V - i * 215, seed: i + 2 }));
    const falling = [], onBelt = [];
    cards.forEach((c) => {
      const x = c.x0 + V * t;
      if (x < -120 || x > 1200) return;
      const flagAmt = c.f ? smooth((x - GX + 20) / 60) : 0;
      if (c.f && x >= DROPX) { const ft = (x - DROPX) / V; falling.push({ c, y: BELT + 0.5 * 2600 * ft * ft, ft }); } else onBelt.push({ c, x, flagAmt });
    });
    // falling cards (behind belt + bin front)
    falling.forEach(({ c, y, ft }) => { if (y < 1090) card(DROPX, y, CS, { seed: c.seed, flag: 1, rot: ft * 1.6 }); });
    front();
    // belt with a trapdoor gap
    ctx.fillStyle = '#2b2f4f'; roundRect(ctx, -40, BELT, DROPX - 95 + 40, 30, 10); ctx.fill(); roundRect(ctx, DROPX + 95, BELT, 1200, 30, 10); ctx.fill();
    const off = (t * V) % 60; ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 3;
    for (let x = -60 + off; x < 1100; x += 60) { if (Math.abs(x - DROPX) < 105) continue; ctx.beginPath(); ctx.moveTo(x, BELT + 10); ctx.lineTo(x + 16, BELT + 26); ctx.stroke(); }
    // trapdoor flaps (open while a flagged card passes)
    const open = falling.some((f) => f.ft < 0.35) ? 1 : 0.15;
    ctx.fillStyle = '#4a4f7a';
    ctx.save(); ctx.translate(DROPX - 95, BELT); ctx.rotate(open * 1.2); ctx.fillRect(0, 0, 90, 12); ctx.restore();
    ctx.save(); ctx.translate(DROPX + 95, BELT); ctx.rotate(-open * 1.2); ctx.fillRect(-90, 0, 90, 12); ctx.restore();
    // arch back post + scan sheet
    ctx.fillStyle = '#323762'; roundRect(ctx, GX + 100, 640, 30, BELT - 640, 10); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.12 + 0.08 * Math.sin(t * 6); ctx.fillStyle = ACC;
    ctx.beginPath(); ctx.moveTo(GX - 80, 680); ctx.lineTo(GX + 80, 680); ctx.lineTo(GX + 115, BELT); ctx.lineTo(GX - 115, BELT); ctx.fill(); ctx.restore();
    onBelt.forEach(({ c, x, flagAmt }) => card(x, BELT, CS, { seed: c.seed, flag: flagAmt, tag: c.f ? (P.tag || 'FLAGGED') : '', tagPop: c.f ? (x - GX - 165) / 40 : 0 }));
    // arch front post + beam with robot eyes + label
    ctx.fillStyle = '#3c4272'; roundRect(ctx, GX - 130, 640, 30, BELT - 640, 10); ctx.fill();
    ctx.fillStyle = '#454b80'; roundRect(ctx, GX - 160, 600, 320, 74, 24); ctx.fill();
    ctx.fillStyle = '#0d0f1e'; roundRect(ctx, GX - 80, 612, 160, 50, 22); ctx.fill();
    const look = Math.sin(t * 2.2) * 12;
    ctx.fillStyle = ACC; for (const dx of [-34, 34]) { ctx.beginPath(); ctx.ellipse(GX + dx + look, 637, 13, 13, 0, 0, TAU); ctx.fill(); }
    K.glow(ctx, GX, 637, 90, ACC, 0.3);
    pill(GX - 150, 724, P.scanner || 'AI age check', -1, { size: 26, dot: true });
    // stamp on the bin + counter
    stamp(DROPX, 975, [(P.stamp || 'REMOVED')], (t - 0.3) / 0.5, RED, 0.85);
    const val = P.value || 1000000;
    const cp = K.popIn(t, -0.2, 0.4);
    const n = lerp(val * 0.93, val, easeOutCubic(clamp(t / 1.4)));
    counter(487, 440, fmt(n) + (P.plus === false ? '' : '+'), P.label || 'accounts removed', cp, { w: 560, h: 140, size: 64 });
    K.cameraShake(ctx, t, 0.35, 0.25, 6);
  }
  // =========================================================================================== ban
  if (mode === 'ban') {
    const T = { ban: at(P.banCue, D * 0.15), date: at(P.dateCue, D * 0.38), pull: at(P.pullCue, D * 0.63) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 500, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 980, window: true, lamp: false, picture: false, plant: true });
    const apps = P.apps || ['App A', 'App B'];
    // big phone (right)
    const PX = 670, PW = 300, PY0 = 440, PY1 = 1010;
    ctx.fillStyle = '#0c0e1d'; roundRect(ctx, PX - PW / 2, PY0, PW, PY1 - PY0, 44); ctx.fill();
    ctx.fillStyle = '#1b2040'; roundRect(ctx, PX - PW / 2 + 14, PY0 + 14, PW - 28, PY1 - PY0 - 28, 34); ctx.fill();
    const lock = smooth((t - T.ban - 0.3) / 0.4);
    const tiles = [{ y: 545, kind: 'photo' }, { y: 830, kind: 'people' }];
    tiles.forEach((tl, i) => {
      const pulse = t > T.pull ? 1 + 0.04 * Math.sin((t - T.pull) * 10 + i) : 1;
      appTile(PX, tl.y, 1.05 * pulse, tl.kind, { lock });
      ctx.font = H.font('ui', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(apps[i] || '', PX, tl.y + 86);
    });
    // 16+ barrier across the phone
    const bp = easeOutCubic(clamp((t - T.ban) / 0.35));
    if (bp > 0) {
      const by = lerp(380, 700, bp);
      ctx.save(); ctx.beginPath(); roundRect(ctx, PX - PW / 2 - 30, by - 26, PW + 60, 52, 14); ctx.clip();
      ctx.fillStyle = '#f2f2f2'; ctx.fillRect(PX - PW / 2 - 30, by - 26, PW + 60, 52);
      ctx.fillStyle = RED; for (let x = PX - PW / 2 - 60; x < PX + PW / 2 + 60; x += 60) { ctx.beginPath(); ctx.moveTo(x, by - 26); ctx.lineTo(x + 30, by - 26); ctx.lineTo(x + 10, by + 26); ctx.lineTo(x - 20, by + 26); ctx.fill(); }
      ctx.restore();
      ctx.beginPath(); ctx.arc(PX, by, 44, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = RED; ctx.stroke();
      ctx.font = H.font('display', 30); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const ag = H.fitText(ctx, String(P.age || 'AGE'), 'display', 30, 18, 76); ctx.font = ag.font; ctx.fillText(ag.text, PX, by + 2);
    }
    // the teen (left) until the pull, then walks off left
    const leave = t - T.pull;
    const tx = leave > 0 ? 250 - leave * 170 : 250;
    if (tx > -120) K.drawPerson(ctx, tx, 1035, 1.35, { t, pose: leave > 0 ? 'stand' : 'phone', walk: leave > 0 ? t : undefined, flip: false, mood: t > T.ban + 0.4 ? 'worried' : 'happy', skin: 1, hair: 2, shirt: '#ff8a5c', hairStyle: 'curly', seed: 21, look: t > T.ban ? 0.7 : 0 });
    // pills + calendar (left top), fade out at the pull
    const fadeL = 1 - smooth((t - T.pull + 0.2) / 0.35);
    if (fadeL > 0) {
      pill(300, 470, P.place || 'Place', T.ban, { accent: true, alpha: fadeL });
      pill(300, 534, P.rule || 'New rule', T.ban + 0.25, { size: 26, alpha: fadeL });
      ctx.save(); ctx.globalAlpha *= fadeL; calendar(150, 556, 300, P.dateSub || 'Took effect', P.date || 'DATE', K.popIn(t, T.date - 0.2, 0.4)); ctx.restore();
    }
    // after the pull: account cards stream from the tiles into a bin (left), counter card on top
    if (leave > 0) {
      const front = bin(300, 1040, 250, 170, '', 1);
      for (let i = 0; i < 14; i++) {
        const u = (leave - i * 0.22) / 0.9; if (u <= 0 || u >= 1) continue;
        const src = tiles[i % 2], sx = PX, sy = src.y, ex = 300, ey = 960;
        const x = lerp(sx, ex, u), y = lerp(sy, ey, u) - Math.sin(u * Math.PI) * 220;
        card(x, y, 0.42 * (1 - 0.3 * u), { seed: i, flag: 1, rot: u * 2.2 });
      }
      front();
      const cp = K.popIn(t, T.pull + 0.1, 0.45);
      const n = lerp(0, P.value || 1000000, easeOutCubic(clamp((leave - 0.1) / 2.2)));
      counter(300, 470, fmt(n) + (P.plus === false ? '' : '+'), P.label || 'accounts removed', cp, { w: 330, h: 150, size: 50 });
      if (P.by) pill(300, 682, P.by, T.pull + 0.6, { size: 24 });
    }
  }
  // =========================================================================================== count
  if (mode === 'count') {
    const apps = P.apps || ['App A', 'App B'], counts = P.counts || ['1,000,000+', '500,000'], ratio = P.ratio || [1, 0.5];
    const T = { a: at(P.aCue, D * 0.1), b: at(P.bCue, D * 0.3), half: at(P.halfCue, D * 0.55), since: at(P.sinceCue, D * 0.75) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 980, window: false, lamp: false, picture: false, plant: false, wall: '#1c1f3f', floor: '#151830' });
    const FLOOR = 1000, MAXH = 400;
    const cols = [{ x: 290, kind: 'photo' }, { x: 610, kind: 'people' }];
    const halfOn = smooth((t - T.half) / 0.5);
    cols.forEach((c, i) => {
      const t0 = i === 0 ? T.a - 0.3 : T.b - 0.3;
      const g = easeOutCubic(clamp((t - t0) / 1.1));
      const hFull = MAXH * clamp(ratio[i]), h = hFull * g;
      const n = Math.floor(h / 22);
      for (let k = 0; k < n; k++) {
        const y = FLOOR - k * 22, upper = k * 22 > hFull / 2;
        const wob = Math.sin(k * 1.7 + i) * 6;
        ctx.fillStyle = upper && halfOn > 0 ? H.mixHex('#f4f6fb', ACC, 0.55 * halfOn) : (k % 2 ? '#e3e7f2' : '#f4f6fb');
        roundRect(ctx, c.x - 110 + wob, y - 20, 220, 20, 6); ctx.fill();
        ctx.fillStyle = BANDS[(k + i) % BANDS.length]; ctx.beginPath(); ctx.arc(c.x - 86 + wob, y - 10, 6, 0, TAU); ctx.fill();
        ctx.fillStyle = '#c9cfdf'; roundRect(ctx, c.x - 70 + wob, y - 14, 90, 8, 4); ctx.fill();
      }
      // falling card onto the top while growing
      if (g > 0 && g < 1) card(c.x, FLOOR - h - 6 - (1 - g) * 120, 0.5, { seed: i + 3, rot: (1 - g) * 0.6 });
      // app tile + name at the base front from the start (the stage is never empty), count above
      const pp = K.popIn(t, Math.min(t0, 0.1 + i * 0.15), 0.4);
      if (pp > 0) {
        appTile(c.x, FLOOR - 10, 0.55 * Math.min(1.05, pp), c.kind);
        ctx.font = H.font('ui', 28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(apps[i], c.x, FLOOR + 40);
      }
      const cp = K.popIn(t, t0 + 0.7, 0.4);
      if (cp > 0) {
        ctx.save(); ctx.translate(c.x, FLOOR - hFull - 60); ctx.scale(Math.min(1.06, cp), Math.min(1.06, cp));
        const f = H.fitText(ctx, counts[i], 'display', 58, 30, 300); ctx.font = f.font;
        const w = ctx.measureText(f.text).width + 40;
        ctx.fillStyle = 'rgba(10,12,24,0.88)'; roundRect(ctx, -w / 2, -40, w, 76, 20); ctx.fill();
        ctx.fillStyle = i === 0 ? ACC : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, 0);
        ctx.restore();
      }
      // dashed half line
      if (halfOn > 0) {
        const y = FLOOR - hFull / 2;
        ctx.save(); ctx.globalAlpha = halfOn; ctx.setLineDash([12, 10]); ctx.strokeStyle = ACC; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(c.x - 135, y); ctx.lineTo(c.x + 135, y); ctx.stroke(); ctx.restore();
      }
    });
    // since card (right, above the short column)
    if (t > T.since - 0.3) {
      const p = K.popIn(t, T.since - 0.3, 0.45);
      calendar(520, 500, 300, P.sinceHead || 'Since DATE', P.since || '+X', p);
    }
    if (halfOn > 0) pill(450, 470, P.halfText || 'About half: recent', T.half, { size: 26, accent: true });
  }
  // =========================================================================================== clues
  if (mode === 'clues') {
    const cc = P.chipCues || [];
    const T = { head: at(P.headCue, 0.4), c: [0, 1, 2].map((i) => at(cc[i], D * (0.22 + i * 0.07))),
      clue: [0, 1].map((i) => at((P.clueCues || [])[i], D * (0.48 + i * 0.14))), review: at(P.reviewCue, D * 0.8), remove: at(P.removeCue, D * 0.9) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 480, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 980, window: false, lamp: true, picture: false, plant: false });
    // the profile phone (left)
    const X0 = 140, X1 = 470, Y0 = 430, Y1 = 1010, cx = (X0 + X1) / 2;
    ctx.fillStyle = '#0c0e1d'; roundRect(ctx, X0, Y0, X1 - X0, Y1 - Y0, 44); ctx.fill();
    const rem = smooth((t - T.remove) / 0.4);
    ctx.fillStyle = H.mixHex('#f4f6fb', '#6c7089', rem); roundRect(ctx, X0 + 14, Y0 + 14, X1 - X0 - 28, Y1 - Y0 - 28, 34); ctx.fill();
    // header: avatar + name bars + bio
    ctx.beginPath(); ctx.arc(X0 + 70, Y0 + 80, 34, 0, TAU); ctx.fillStyle = BANDS[3]; ctx.fill();
    ctx.beginPath(); ctx.arc(X0 + 70, Y0 + 84, 24, 0, TAU); ctx.fillStyle = AV[3][0]; ctx.fill();
    ctx.beginPath(); ctx.arc(X0 + 70, Y0 + 78, 24, Math.PI * 1.05, Math.PI * 1.95); ctx.fillStyle = AV[3][1]; ctx.fill();
    ctx.fillStyle = '#9aa3bf'; roundRect(ctx, X0 + 120, Y0 + 60, 150, 14, 7); ctx.fill();
    const bioY = Y0 + 132;
    ctx.fillStyle = '#c9cfdf'; roundRect(ctx, X0 + 40, bioY, 250, 12, 6); ctx.fill(); roundRect(ctx, X0 + 40, bioY + 22, 190, 12, 6); ctx.fill();
    // post 1: birthday cake
    const p1 = { y0: Y0 + 180, y1: Y0 + 330 }, p2 = { y0: Y0 + 350, y1: Y0 + 500 };
    ctx.fillStyle = '#ffe0ec'; roundRect(ctx, X0 + 30, p1.y0, X1 - X0 - 60, p1.y1 - p1.y0, 18); ctx.fill();
    ctx.fillStyle = '#ff8fb1'; roundRect(ctx, cx - 60, p1.y1 - 60, 120, 40, 8); ctx.fill();
    ctx.fillStyle = '#ffffff'; roundRect(ctx, cx - 60, p1.y1 - 66, 120, 14, 7); ctx.fill();
    ctx.fillStyle = '#ffd36b'; roundRect(ctx, cx - 44, p1.y1 - 96, 88, 32, 8); ctx.fill();
    for (let i = 0; i < 3; i++) { const x = cx - 26 + i * 26; ctx.fillStyle = '#7bd3ff'; ctx.fillRect(x - 3, p1.y1 - 122, 6, 26); const fl = 1 + 0.2 * Math.sin(t * 12 + i); ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.ellipse(x, p1.y1 - 128, 5 * fl, 9 * fl, 0, 0, TAU); ctx.fill(); }
    // post 2: school bag + pencil + book
    ctx.fillStyle = '#dff4ea'; roundRect(ctx, X0 + 30, p2.y0, X1 - X0 - 60, p2.y1 - p2.y0, 18); ctx.fill();
    ctx.fillStyle = '#38c3a1'; roundRect(ctx, cx - 70, p2.y0 + 40, 80, 90, 16); ctx.fill();
    ctx.fillStyle = '#2a9c80'; roundRect(ctx, cx - 58, p2.y0 + 80, 56, 30, 8); ctx.fill();
    ctx.strokeStyle = '#2a9c80'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx - 30, p2.y0 + 42, 18, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#6c7cff'; roundRect(ctx, cx + 24, p2.y0 + 60, 54, 70, 6); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.fillRect(cx + 32, p2.y0 + 76, 38, 6);
    ctx.save(); ctx.translate(cx + 98, p2.y0 + 100); ctx.rotate(-0.5); ctx.fillStyle = '#ffd36b'; ctx.fillRect(-6, -40, 12, 70); ctx.fillStyle = '#3b2416'; ctx.beginPath(); ctx.moveTo(-6, 30); ctx.lineTo(6, 30); ctx.lineTo(0, 44); ctx.fill(); ctx.restore();
    // comment bubble under the posts
    const cmY = p2.y1 + 20;
    ctx.fillStyle = '#e3e7f2'; roundRect(ctx, X0 + 40, cmY, 200, 34, 16); ctx.fill(); ctx.fillStyle = '#b5bcd2'; roundRect(ctx, X0 + 58, cmY + 12, 140, 10, 5); ctx.fill();
    // clue highlights + tags
    const clues = P.clues || ['Clue one', 'Clue two'];
    [p1, p2].forEach((pp, i) => {
      const k = smooth((t - T.clue[i]) / 0.3) * (1 - rem);
      if (k > 0) { ctx.strokeStyle = rgba(ACC, k); ctx.lineWidth = 7; roundRect(ctx, X0 + 30, pp.y0, X1 - X0 - 60, pp.y1 - pp.y0, 18); ctx.stroke(); }
      if (t > T.clue[i]) pill(cx, pp.y0 + 52, clues[i], T.clue[i], { size: 24, accent: true, alpha: 1 - rem });
    });
    // the robot + magnifier (right)
    const RX = 720;
    K.drawRobot(ctx, RX, 1035, 1.3, { t, state: t > T.review ? 'thinking' : 'working', talk: 0, seed: 4 });
    // magnifier target follows the cues: bio -> posts -> comments -> cake -> school
    const targets = [[cx, (p1.y0 + p2.y1) / 2, 0], [cx, p1.y0 + 75, T.c[0]], [X0 + 140, cmY + 17, T.c[1]], [X0 + 160, bioY + 16, T.c[2]], [cx, p1.y1 - 70, T.clue[0]], [cx, p2.y0 + 80, T.clue[1]], [cx + 240, 640, T.review]];
    let mx = targets[0][0], my = targets[0][1];
    for (let i = 1; i < targets.length; i++) { const k = easeOutCubic(clamp((t - targets[i][2] + 0.25) / 0.4)); mx = lerp(mx, targets[i][0], k); my = lerp(my, targets[i][1], k); }
    my += Math.sin(t * 3) * 4;
    const fadeM = 1 - smooth((t - T.review) / 0.3);
    if (fadeM > 0) {
      ctx.save(); ctx.globalAlpha *= fadeM;
      ctx.strokeStyle = '#3b4672'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 46, my + 46); ctx.lineTo(mx + 100, my + 100); ctx.stroke();
      ctx.fillStyle = rgba(ACC, 0.18); ctx.beginPath(); ctx.arc(mx, my, 62, 0, TAU); ctx.fill();
      ctx.strokeStyle = ACC; ctx.lineWidth = 8; ctx.stroke();
      // beam from robot eyes
      ctx.strokeStyle = rgba(ACC, 0.25); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(RX - 20, 1035 - 225 * 1.3 + 60); ctx.lineTo(mx + 60, my); ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
    }
    // head + chips (right column)
    const chips = P.chips || ['Posts', 'Comments', 'Bios'];
    const fadeC = 1 - smooth((t - T.review + 0.1) / 0.3);
    if (fadeC > 0) {
      pill(700, 486, P.head || 'The AI reads:', T.head, { size: 26, alpha: fadeC });
      chips.forEach((c, i) => pill(700, 556 + i * 62, c, T.c[i], { size: 28, accent: true, dot: false, alpha: fadeC }));
    }
    // review card (right)
    const rp = K.popIn(t, T.review, 0.45);
    if (rp > 0) {
      const x0 = 520, w = 320, y0 = 470, h = 150;
      ctx.save(); ctx.translate(x0 + w / 2, y0 + h / 2); ctx.scale(Math.min(1.05, rp), Math.min(1.05, rp)); ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
      ctx.fillStyle = 'rgba(10,12,24,0.9)'; roundRect(ctx, x0, y0, w, h, 22); ctx.fill(); ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 3; ctx.stroke();
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const a = H.fitText(ctx, P.review || 'AI-supported review', 'ui', 26, 18, w - 40); ctx.font = a.font; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillText(a.text, x0 + 22, y0 + 40);
      // meter
      ctx.fillStyle = '#2a2f52'; roundRect(ctx, x0 + 22, y0 + 72, w - 44, 18, 9); ctx.fill();
      const m = easeOutCubic(clamp((t - T.review - 0.2) / 0.8));
      ctx.fillStyle = RED; roundRect(ctx, x0 + 22, y0 + 72, (w - 44) * 0.82 * m, 18, 9); ctx.fill();
      const b = H.fitText(ctx, P.verdict || 'Likely under age', 'display', 30, 20, w - 40); ctx.font = b.font; ctx.fillStyle = '#ffffff'; ctx.fillText(b.text, x0 + 22, y0 + 122);
      ctx.restore();
    }
    stamp(cx, 760, [P.stamp || 'REMOVED'], (t - T.remove) / 0.5, RED, 0.85);
  }
  // =========================================================================================== still
  if (mode === 'still') {
    const T = { welcome: at(P.welcomeCue, D * 0.1), quote: at(P.quoteCue, D * 0.4), lift: at(P.liftCue, D * 0.85) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
    const kids = [
      { x: 170, removed: true, skin: 0, hair: 3, shirt: '#6c7cff', hs: 'long' },
      { x: 330, removed: false, skin: 2, hair: 1, shirt: '#ff8a5c', hs: 'short' },
      { x: 487, removed: false, skin: 1, hair: 0, shirt: '#38c3a1', hs: 'bun' },
      { x: 645, removed: true, skin: 3, hair: 2, shirt: '#c86cff', hs: 'curly' },
      { x: 800, removed: false, skin: 4, hair: 4, shirt: '#4fb4ff', hs: 'short' },
    ];
    const ring = smooth((t - T.quote - 0.6) / 0.5);
    kids.forEach((k, i) => {
      const s = 1.12, top = 1035 - 240 * s;
      if (!k.removed && ring > 0) { ctx.save(); ctx.globalAlpha = ring * (0.5 + 0.3 * Math.sin(t * 4 + i)); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(k.x, 1040, 78, 18, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
      K.drawPerson(ctx, k.x, 1035, s, { t: t + i, pose: k.removed ? 'shrug' : 'phone', mood: k.removed ? 'neutral' : 'happy', skin: k.skin, hair: k.hair, shirt: k.shirt, hairStyle: k.hs, seed: 40 + i, look: k.removed ? 0 : 0.2 });
      if (!k.removed) {
        K.glow(ctx, k.x + 4, top + 120 * s, 46, ACC, 0.25 + 0.1 * Math.sin(t * 5 + i));
        for (let j = 0; j < 3; j++) { const u = ((t * 0.7 + j / 3 + i * 0.21) % 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.fillStyle = j % 2 ? '#ff6b8b' : ACC; ctx.translate(k.x + 30 + j * 8, top + 90 - u * 90); ctx.beginPath(); ctx.moveTo(0, 6); ctx.bezierCurveTo(-11, -3, -6, -12, 0, -5); ctx.bezierCurveTo(6, -12, 11, -3, 0, 6); ctx.fill(); ctx.restore(); }
      } else {
        // removed: small card with a cross above the head
        const y = top - 20;
        ctx.fillStyle = 'rgba(10,12,24,0.85)'; roundRect(ctx, k.x - 26, y - 30, 52, 52, 12); ctx.fill();
        ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(k.x - 12, y - 16); ctx.lineTo(k.x + 12, y + 8); ctx.moveTo(k.x + 12, y - 16); ctx.lineTo(k.x - 12, y + 8); ctx.stroke();
      }
    });
    // welcome pill (fades when the quote arrives)
    const fw = 1 - smooth((t - T.quote + 0.3) / 0.3);
    if (fw > 0) pill(487, 520, P.welcome || 'Progress: welcome', T.welcome, { size: 30, dot: true, alpha: fw });
    // quote card
    const qp = K.popIn(t, T.quote - 0.3, 0.45);
    if (qp > 0) {
      const x0 = 150, x1 = 830, w = x1 - x0, PAD = 28, size = 38;
      const quote = '“' + (P.quote || 'Quote goes here') + '”';
      const lines = H.wrap(ctx, quote, 'display', size, w - 2 * PAD);
      const h = PAD + lines.length * size * 1.2 + 16 + 30 + PAD, y0 = 440;
      ctx.save(); ctx.translate(487, y0 + h / 2); const s = Math.min(1.04, 0.7 + 0.3 * qp); ctx.scale(s, s); ctx.globalAlpha *= clamp(qp * 2); ctx.translate(-487, -(y0 + h / 2));
      ctx.fillStyle = '#f4f6fb'; roundRect(ctx, x0, y0, w, h, 26); ctx.fill();
      ctx.fillStyle = ACC; roundRect(ctx, x0, y0 + 20, 10, h - 40, 5); ctx.fill();
      const shown = K.typewriter(quote, t, 32, T.quote - 0.1).length;
      ctx.font = H.font('display', size); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      let used = 0;
      lines.forEach((ln, i) => { const n = clamp(shown - used, 0, ln.length); used += ln.length + 1; if (n > 0) ctx.fillText(ln.slice(0, n), x0 + PAD, y0 + PAD + size * 0.95 + i * size * 1.2); });
      const by = H.fitText(ctx, '— ' + (P.by || 'Speaker'), 'ui', 26, 18, w - 2 * PAD); ctx.font = by.font; ctx.fillStyle = '#5a6488';
      ctx.fillText(by.text, x0 + PAD, y0 + h - PAD - 4);
      ctx.restore();
    }
    pill(487, 742, P.lift || 'Do more', T.lift - 0.1, { size: 30, accent: true });
  }
  // =========================================================================================== probe
  if (mode === 'probe') {
    const targets = P.targets || ['Company A', 'Company B', 'Company C', 'Company D'];
    const tc = P.targetCues || [];
    const T = { who: at(P.whoCue, D * 0.3), tg: targets.map((_, i) => (i > 1 && !tc[i] ? at(tc[1], D * 0.6) + (i - 1) * 0.2 : at(tc[i], i === 0 ? D * 0.5 : D * 0.6))), law: at(P.lawCue, D * 0.88) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 980, window: true, lamp: true, picture: false, plant: false });
    // desk
    K.drawDesk(ctx, 410, 1035, 1.75);
    // folders 2x2 on a board
    ctx.fillStyle = '#2a2f55'; roundRect(ctx, 140, 590, 560, 380, 24); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 3; ctx.stroke();
    const pos = [[280, 690], [560, 690], [280, 870], [560, 870]];
    targets.slice(0, 4).forEach((name, i) => {
      const [x, y] = pos[i];
      const on = smooth((t - T.tg[i]) / 0.35);
      const p = K.popIn(t, 0.1 + i * 0.12, 0.4);
      if (p <= 0) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.05, p) * (1 + 0.05 * on), Math.min(1.05, p) * (1 + 0.05 * on));
      ctx.fillStyle = H.mixHex('#c8a24a', ACC, on * 0.6); roundRect(ctx, -110, -66, 90, 30, 8); ctx.fill();
      ctx.fillStyle = H.mixHex('#e2bd62', ACC, on * 0.6); roundRect(ctx, -110, -50, 220, 120, 12); ctx.fill();
      ctx.font = H.font('display', 30); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const f = H.fitText(ctx, name, 'display', 30, 20, 190); ctx.font = f.font; ctx.fillText(f.text, 0, 12);
      ctx.restore();
      if (on > 0) { ctx.save(); ctx.globalAlpha = on; ctx.fillStyle = RED; ctx.font = H.font('ui', 22); ctx.textAlign = 'center'; ctx.fillText(P.tag || 'UNDER REVIEW', x, y + 50); ctx.restore(); }
    });
    // magnifier sweeping over the folders
    const sweep = t * 0.9;
    const mx = 420 + Math.sin(sweep) * 170, my = 780 + Math.sin(sweep * 1.7) * 90;
    ctx.save(); ctx.globalAlpha = smooth(t / 0.4);
    ctx.strokeStyle = '#3b4672'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 52, my + 52); ctx.lineTo(mx + 110, my + 110); ctx.stroke();
    ctx.fillStyle = rgba('#ffffff', 0.12); ctx.beginPath(); ctx.arc(mx, my, 70, 0, TAU); ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 9; ctx.stroke();
    ctx.restore();
    // investigator (right)
    K.drawPerson(ctx, 790, 1035, 1.25, { t, pose: t > T.tg[0] ? 'point' : 'stand', flip: true, mood: 'neutral', skin: 2, hair: 1, shirt: '#3b4672', hairStyle: 'bun', seed: 9, talk: 0 });
    // header
    pill(420, 560, P.who || 'Regulator investigation', T.who - 0.1, { size: 30, dot: true });
    // law book + status
    const lp = K.popIn(t, T.law - 0.2, 0.45);
    if (lp > 0) {
      if (P.law) pill(780, 500, P.law, T.law - 0.2, { size: 24 });
      pill(780, 560, P.status || 'Ongoing', T.law, { size: 28, accent: true });
      // hourglass
      const hx = 790, hy = 640, hp = Math.min(1.05, lp);
      ctx.save(); ctx.translate(hx, hy); ctx.scale(hp, hp); ctx.rotate(Math.sin(t * 2) * 0.05);
      ctx.fillStyle = '#c9cfdf'; ctx.fillRect(-26, -40, 52, 8); ctx.fillRect(-26, 32, 52, 8);
      ctx.fillStyle = rgba('#ffffff', 0.25); ctx.beginPath(); ctx.moveTo(-20, -32); ctx.lineTo(20, -32); ctx.lineTo(3, 0); ctx.lineTo(20, 32); ctx.lineTo(-20, 32); ctx.lineTo(-3, 0); ctx.closePath(); ctx.fill();
      const sand = ((t - T.law) % 3) / 3;
      ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(-16 * (1 - sand), -28 + 26 * sand); ctx.lineTo(16 * (1 - sand), -28 + 26 * sand); ctx.lineTo(0, -2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-18, 30); ctx.lineTo(18, 30); ctx.lineTo(18 * (1 - sand * 0.5), 30 - 20 * sand); ctx.lineTo(-18 * (1 - sand * 0.5), 30 - 20 * sand); ctx.fill();
      ctx.fillRect(-1.5, -2, 3, 30);
      ctx.restore();
    }
  }
  ctx.restore();
}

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
