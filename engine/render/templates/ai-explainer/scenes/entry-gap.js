// Scene "entry-gap" (full frame, one beat per mode). Young graduates (cartoon, cap + stole) and the jobs AI can most
// easily do: who gets hired, measured by studies. Text pills only (no logos, no flags, no real people).
// First used 2026-12-22 ("entry-jobs": two studies found young workers in AI-exposed jobs hired less).
// Fits: entry-level / new-grad hiring gaps, "young vs everyone else" labour studies, "not layoffs, fewer hires",
// "correlation, not proven cause" caveats.
// modes (params.mode); cues are narration words ("word#n" = the (n+1)th time) or scene seconds; else fractions of D:
//   studies  dusk office, two study boards on stands (`left` / `right` {tag, who, cue}); each board's mini chart draws
//            an `othersLabel` line (flat) and a `youngLabel` accent line that dips after a dashed `marker` on lineCue;
//            a researcher points between them; a `same` ribbon lands on sameCue, swaps to `same2` on same2Cue.
//   race     dusk street: header pill `head` (headCue); scoreboard (goCue) with two bars: `other` fills to 100 %,
//            `exposed` fills to (100 - gap) %; the gap is hatched and counts up to -`gap`% on gapCue; on wasCue a
//            dashed tick at (100 - was) % with `wasPre`, then `wasLabel` on wasNumCue. Two grads walk below in step
//            with the bars (the exposed one lags).
//   doors    office: two `hiring` doors (`doors` [{label, value, cue}] x2) with counters that count down to `value` %
//            (first one prefixed `about`); grads walk into each door; the first door narrows and its stream thins
//            after its cue. `head` pill on headCue, counters on doorsCue, `since` chip on sinceCue.
//   door     office: experienced staff typing at desks (right); a `layTitle` (LAYOFFS) sheet gets a `layStamp` cross
//            stamp + `notLay` pill on layCue; the `hiring` door (left) narrows with `fewer` pill on fewerCue; `exp`
//            pill over the staff on expCue; a grad at the door steps up and knocks on knockCue, a "?" rises.
//   caveat   night room: cork board with an `ai` card linked by string to a `cause` card (causeCue); `stamp`
//            (NOT PROVEN) lands on stampCue; `desc` pill on descCue; an `alt` card pins on altCue with a second
//            string. A researcher shrugs, the robot thinks.
// Defaults are generic placeholders ("Study 1/2", "Research team A/B", gap 20, was 10, "Another cause?", ...): pass
// your story's study names, published numbers exactly, and attribute ("..., the authors say").
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-22 "entry-jobs").
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const mode = P.mode || 'studies';
  const cue = (w, fb) => {
    if (typeof w === 'number') return w;
    if (w == null) return fb;
    const [word, n] = String(w).split('#');
    const v = info.timeOf(word, n ? parseInt(n, 10) : 0);
    return v == null ? fb : v;
  };
  const F = P.fit == null ? 0.86 : +P.fit;
  const ctxo = { ctx, t, info, P, H, K, D, cue, ACC: info.accent, F };
  if (mode === 'studies') return studies(ctxo);
  if (mode === 'race') return race(ctxo);
  if (mode === 'doors') return doors(ctxo);
  if (mode === 'door') return door(ctxo);
  return caveat(ctxo);
}

// ---------------------------------------------------------------- shared bits
// fit: uniform scale around (487, 1030) so the action stays inside the stage under the template zoom
function fitT(ctx, F) { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } }
const GOWNS = ['#4656b8', '#3f8f8a', '#8a4fb8', '#b8604f', '#4f7fb8'];

function grad(ctx, K, H, x, y, s, o) {
  const gown = o.gown || GOWNS[(o.i || 0) % GOWNS.length];
  K.drawPerson(ctx, x, y, s, { t: o.t, walk: o.walk, pose: o.pose || 'stand', mood: o.mood || 'happy', shirt: gown,
    skin: o.skin ?? ((o.i || 0) * 3) % 5, hair: o.hair ?? ((o.i || 0) * 2) % 5, hairStyle: o.hairStyle || ['short', 'long', 'curly', 'bun', 'short'][(o.i || 0) % 5],
    seed: o.i || 0, look: o.look, flip: o.flip });
  const walking = o.walk != null;
  const bob = walking ? -Math.abs(Math.sin(o.walk * 1.8 * Math.PI * 2)) * 5 : Math.sin((o.t || 0) * 1.6 + (o.i || 0)) * 1.2;
  const hipY = -104 + bob, shY = hipY - 64, headY = shY - 44;
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  ctx.strokeStyle = o.ACC; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, shY + 2); ctx.lineTo(-11, hipY - 2); ctx.moveTo(12, shY + 2); ctx.lineTo(11, hipY - 2); ctx.stroke();
  const hy = headY - 26;
  ctx.fillStyle = '#1a1d33';
  ctx.beginPath(); ctx.moveTo(-26, hy); ctx.lineTo(26, hy); ctx.lineTo(24, hy + 14); ctx.lineTo(-24, hy + 14); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-50, hy - 4); ctx.lineTo(0, hy - 18); ctx.lineTo(50, hy - 4); ctx.lineTo(0, hy + 8); ctx.closePath(); ctx.fillStyle = '#23274a'; ctx.fill();
  const sw = Math.sin((o.t || 0) * 3 + (o.i || 0)) * 3;
  ctx.strokeStyle = o.ACC; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, hy - 5); ctx.lineTo(34, hy - 2); ctx.lineTo(36 + sw, hy + 26); ctx.stroke();
  ctx.fillStyle = o.ACC; ctx.beginPath(); ctx.arc(36 + sw, hy + 30, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function panel(ctx, H, x, y, w, h, r = 22, a = 0.9) {
  H.roundRect(ctx, x, y, w, h, r); ctx.fillStyle = `rgba(10,12,24,${a})`; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
}

function popScale(ctx, x, y, p) { ctx.translate(x, y); const s = Math.min(1.04, p); ctx.scale(s, s); ctx.translate(-x, -y); }

function text(ctx, H, s, x, y, kind, size, color, align = 'center', maxW = 800, min = 18) {
  const f = H.fitText(ctx, s, kind, size, min, maxW); ctx.font = f.font;
  ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
}

function ribbon(ctx, H, K, x, y, p, s, ACC) {
  if (p <= 0) return;
  ctx.save(); popScale(ctx, x, y, p);
  ctx.font = H.font('display', 40);
  const w = Math.min(820, ctx.measureText(s.toUpperCase()).width + 70);
  H.roundRect(ctx, x - w / 2, y - 40, w, 80, 20); ctx.fillStyle = ACC; ctx.fill();
  text(ctx, H, s.toUpperCase(), x, y + 2, 'display', 40, '#10131f', 'center', w - 40, 24);
  ctx.restore();
}

// ---------------------------------------------------------------- studies
function studies(o) {
  const { ctx, t, P, H, K, D, cue, ACC } = o;
  const L = P.left || { tag: 'STUDY 1', who: 'Research team A' };
  const R = P.right || { tag: 'STUDY 2', who: 'Research team B' };
  const tL = cue(L.cue, D * 0.15) - 0.2, tR = Math.max(tL + 0.4, cue(R.cue, D * 0.25) - 0.2);
  const tLine = cue(P.lineCue, D * 0.4) - 0.3;
  const tSame = cue(P.sameCue, D * 0.6) - 0.1;
  const tSame2 = cue(P.same2Cue, D * 0.85) - 0.3;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 487, y: 730 }]);
  K.world.office(ctx, { t, time: 'dusk' });
  fitT(ctx, o.F);
  const LB = { marker: P.marker || 'AI arrives', others: P.othersLabel || 'Others', young: P.youngLabel || 'Young' };
  board(ctx, H, K, 285, t, tL, tLine, L, ACC, 0, LB);
  board(ctx, H, K, 690, t, tR, tLine + 0.35, R, ACC, 1, LB);
  // researcher pointing between the boards
  const pointing = t > tLine && t < tSame + 2.5;
  K.drawPerson(ctx, 487, 1040, 1.2, { t, pose: pointing ? 'point' : 'stand', mood: t > tSame ? 'worried' : 'neutral', skin: 4, hair: 1, shirt: '#e0a84f', hairStyle: 'long', seed: 3, talk: 0, look: t > tSame ? 0 : (t > tLine + 1.2 ? 0.7 : -0.7), flip: t > tLine + 1.2 && t < tSame });
  ctx.restore();
  ctx.save(); fitT(ctx, o.F);
  const sp = K.popIn(t, tSame, 0.5);
  const s2 = t > tSame2;
  ribbon(ctx, H, K, 487, 470, sp, s2 ? (P.same2 || 'Young workers, AI-exposed jobs') : (P.same || 'Same pattern'), ACC);
  ctx.restore();
}

function board(ctx, H, K, x, t, t0, tLine, B, ACC, k, LB) {
  const w = 320, h = 290, top = 610;
  // stand
  ctx.fillStyle = '#4a5070';
  H.roundRect(ctx, x - 70, top + h - 10, 14, 1040 - top - h + 10, 6); ctx.fill();
  H.roundRect(ctx, x + 56, top + h - 10, 14, 1040 - top - h + 10, 6); ctx.fill();
  K.shadow(ctx, x, 1040, 220);
  const p = K.popIn(t, t0, 0.5);
  ctx.save(); if (p < 1) { ctx.globalAlpha = Math.min(1, p * 1.5); }
  panel(ctx, H, x - w / 2, top, w, h, 18, 0.92);
  // chart area
  const cx0 = x - w / 2 + 34, cx1 = x + w / 2 - 24, cy0 = top + 78, cy1 = top + h - 40;
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0, cy1); ctx.lineTo(cx1, cy1); ctx.stroke();
  const mx = cx0 + (cx1 - cx0) * 0.42;
  ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(mx, cy0); ctx.lineTo(mx, cy1); ctx.stroke(); ctx.setLineDash([]);
  ctx.font = H.font('ui', 20); ctx.fillStyle = '#9aa3bd'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillText(LB.marker, mx, cy1 + 8);
  const prog = K.phase(t, tLine, tLine + 2.4, H.easeInOutCubic);
  const ybase = cy0 + (cy1 - cy0) * 0.42;
  const others = (u) => ybase - (u > 0.42 ? (u - 0.42) * 30 : 0) + Math.sin(u * 9 + k) * 3;
  const young = (u) => ybase + 6 - (u > 0.42 ? -(u - 0.42) * (cy1 - cy0) * (k ? 0.95 : 0.85) : 0) + Math.sin(u * 11 + k) * 3;
  const line = (f, col, width) => {
    ctx.strokeStyle = col; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    const n = 40, end = Math.max(0.001, prog);
    for (let i = 0; i <= n; i++) { const u = (i / n) * end; const xx = cx0 + 6 + (cx1 - cx0 - 6) * u; const yy = f(u); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
    return [cx0 + 6 + (cx1 - cx0 - 6) * end, f(end)];
  };
  if (prog > 0) {
    const eo = line(others, '#9aa3bd', 5);
    const ey = line(young, ACC, 7);
    if (prog > 0.85) {
      const a = H.clamp((prog - 0.85) / 0.15);
      ctx.globalAlpha = a * Math.min(1, p * 1.5);
      ctx.font = H.font('ui', 20); ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      ctx.fillStyle = '#c8cee0'; ctx.fillText(LB.others, eo[0], eo[1] - 10);
      ctx.fillStyle = ACC; ctx.textBaseline = 'top'; ctx.fillText(LB.young, ey[0] - 4, ey[1] + 8);
      ctx.globalAlpha = Math.min(1, p * 1.5);
    }
  }
  // header text inside the board
  text(ctx, H, B.who, x, top + 40, 'ui', 26, '#ffffff', 'center', w - 40, 18);
  ctx.restore();
  // country tag on top
  if (p > 0) K.drawLabel(ctx, x, top - 10, p, { text: B.tag, size: 26, accent: true });
}

// ---------------------------------------------------------------- race
function race(o) {
  const { ctx, t, P, H, K, D, cue, ACC } = o;
  const gap = P.gap ?? 20, was = P.was ?? 10;
  const tHead = cue(P.headCue, D * 0.2) - 0.3;
  const tGo = cue(P.goCue, 0.2);
  const tGap = cue(P.gapCue, D * 0.5) - 0.15;
  const tWas = cue(P.wasCue, D * 0.85) - 0.3;
  const tNum = cue(P.wasNumCue, tWas + 1);
  const run = K.phase(t, tGo, tGap + 0.4, H.easeInOutCubic);
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  fitT(ctx, o.F);
  // the two grads walking under the board, in step with the bars
  const X0 = 150, X1 = 820;
  const xa = X0 + (X1 - X0) * run, xb = X0 + (X1 - X0) * run * (1 - gap / 100);
  const walking = run > 0.01 && run < 0.99;
  grad(ctx, K, H, xa, 1005, 0.82, { t, walk: walking ? t : null, i: 1, ACC, mood: 'happy', hairStyle: 'curly' });
  grad(ctx, K, H, xb, 1040, 0.9, { t, walk: walking ? t + 0.3 : null, i: 0, ACC, mood: t > tGap + 0.4 ? 'worried' : 'neutral', look: t > tGap + 0.6 ? 0.8 : 0 });
  ctx.restore();
  ctx.save(); fitT(ctx, o.F);
  // header
  const hp = K.popIn(t, tHead, 0.45);
  if (hp > 0) K.drawLabel(ctx, 487, 500, hp, { text: P.head || 'Young workers · payroll data', size: 28, dot: true });
  // scoreboard
  const bp = K.popIn(t, Math.max(0.05, tGo - 0.2), 0.45);
  if (bp <= 0) { ctx.restore(); return; }
  ctx.save(); popScale(ctx, 487, 660, bp);
  const BX = 95, BW = 785, BY = 525;
  panel(ctx, H, BX, BY, BW, 290, 24, 0.9);
  const bx0 = BX + 30, bw = BW - 60;
  const rows = [
    { label: P.other || 'Other jobs', y: BY + 66, k: 1, col: '#9aa3bd' },
    { label: P.exposed || 'AI-exposed jobs', y: BY + 166, k: 1 - gap / 100, col: ACC },
  ];
  for (const r of rows) {
    text(ctx, H, r.label, bx0, r.y - 26, 'ui', 26, r.col === ACC ? ACC : '#ffffff', 'left', 400);
    H.roundRect(ctx, bx0, r.y, bw, 34, 17); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
    H.roundRect(ctx, bx0, r.y, Math.max(34, bw * r.k * run), 34, 17); ctx.fillStyle = r.col; ctx.fill();
  }
  // the gap, hatched, + the count
  const gp = K.phase(t, tGap, tGap + 0.8, H.easeOutCubic);
  const gx0 = bx0 + bw * (1 - gap / 100), gy = BY + 166;
  if (gp > 0) {
    ctx.save(); ctx.globalAlpha = gp;
    H.roundRect(ctx, gx0, gy, bw * gap / 100, 34, 17); ctx.save(); ctx.clip();
    ctx.strokeStyle = 'rgba(255,90,90,0.9)'; ctx.lineWidth = 4;
    for (let i = -10; i < 30; i++) { ctx.beginPath(); ctx.moveTo(gx0 + i * 14, gy + 40); ctx.lineTo(gx0 + i * 14 + 34, gy - 6); ctx.stroke(); }
    ctx.restore();
    H.roundRect(ctx, gx0, gy, bw * gap / 100, 34, 17); ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    const v = Math.round(gap * K.phase(t, tGap, tGap + 0.9, H.easeOutCubic));
    ctx.save(); ctx.globalAlpha = gp;
    ctx.font = H.font('display', 64); ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#ff7b7b';
    ctx.fillText('-' + v + '%', bx0 + bw, BY + 150);
    ctx.restore();
  }
  // a year earlier: tick at (100 - was)
  const wp = K.popIn(t, tWas, 0.45);
  if (wp > 0) {
    const wx = bx0 + bw * (1 - was / 100);
    ctx.save(); ctx.globalAlpha = Math.min(1, wp);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.moveTo(wx, gy - 10); ctx.lineTo(wx, gy + 50); ctx.stroke(); ctx.setLineDash([]);
    const lab = t > tNum - 0.15 ? (P.wasLabel || 'A year earlier: -' + was + '%') : (P.wasPre || 'A year earlier: ?');
    ctx.font = H.font('ui', 24); const lw = ctx.measureText(lab).width + 30;
    const lx = Math.min(bx0 + bw - lw / 2, wx);
    H.roundRect(ctx, lx - lw / 2, gy + 48, lw, 40, 20); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.fillStyle = '#10131f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lab, lx, gy + 69);
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------- doors
function doors(o) {
  const { ctx, t, P, H, K, D, cue, ACC } = o;
  const DS = P.doors || [
    { label: 'Most AI-exposed', value: -30 },
    { label: 'Least exposed', value: -10 },
  ];
  const tHead = cue(P.headCue, D * 0.15) - 0.3;
  const tDoors = cue(P.doorsCue, D * 0.4) - 0.4;
  const tSince = cue(P.sinceCue, D * 0.7) - 0.2;
  const T = DS.map((d, i) => cue(d.cue, D * (0.6 + 0.25 * i)) - 0.35);
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 770 }, { t: D, zoom: 1.0, x: 487, y: 760 }]);
  K.world.office(ctx, { t, time: 'dusk' });
  fitT(ctx, o.F);
  const XS = [270, 705];
  // doors
  XS.forEach((x, i) => hireDoor(ctx, H, K, x, 1035, t, ACC, P.hiring, i === 0 ? 0.7 + 0.3 * (1 - K.phase(t, T[0], T[0] + 1)) : 1));
  // walkers: door 0 gets people from the left, door 1 from the right
  XS.forEach((dx, di) => {
    const dir = di === 0 ? 1 : -1, xStart = di === 0 ? -40 : 1120, speed = 170;
    const tc = di === 0 ? T[0] : T[1];
    const gapA = 1.05, gapB = di === 0 ? 2.8 : 1.25;
    const travel = Math.abs(dx - xStart) / speed;
    let sp = -travel, i = 0;
    while (sp < t && i < 80) {
      const age = t - sp;
      if (age <= travel + 0.3) {
        const x = xStart + dir * speed * age;
        const fade = H.clamp((travel + 0.3 - age) / 0.5);
        ctx.save(); ctx.globalAlpha = fade;
        grad(ctx, K, H, x, 1040, 0.78, { t, walk: t + i * 0.37, i: (i + di * 2) % 5, ACC, flip: dir < 0, mood: 'neutral' });
        ctx.restore();
      }
      sp += sp < tc ? gapA : gapB; i++;
    }
  });
  ctx.restore();
  ctx.save(); fitT(ctx, o.F);
  // header + counters
  const hp = K.popIn(t, tHead, 0.45);
  if (hp > 0) K.drawLabel(ctx, 487, 500, hp, { text: P.head || 'Young workers · new hires', size: 28, dot: true });
  DS.forEach((d, i) => {
    const p = K.popIn(t, tDoors + i * 0.25, 0.45);
    if (p <= 0) return;
    const x = XS[i], y = 535, w = 340, h = 160;
    ctx.save(); popScale(ctx, x, y + h / 2, p);
    panel(ctx, H, x - w / 2, y, w, h, 20, 0.92);
    text(ctx, H, d.label, x, y + 34, 'ui', 26, '#ffffff', 'center', w - 30);
    const k = K.phase(t, T[i], T[i] + 0.55, H.easeOutCubic);
    const v = Math.round(d.value * k);
    ctx.font = H.font('display', 72); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = k > 0 ? (i === 0 ? '#ff7b7b' : ACC) : '#9aa3bd';
    const num = k > 0 ? (v === 0 ? '0%' : v + '%') : '…';
    const pre = i === 0 && k > 0 ? (P.about || 'about') : '';
    const nw = ctx.measureText(num).width;
    ctx.font = H.font('ui', 22); const pw = pre ? ctx.measureText(pre).width + 10 : 0;
    const x0 = x - (nw + pw) / 2;
    if (pre) { ctx.fillStyle = '#9aa3bd'; ctx.textAlign = 'left'; ctx.fillText(pre, x0, y + 128); }
    ctx.font = H.font('display', 72); ctx.textAlign = 'left'; ctx.fillStyle = k > 0 ? (i === 0 ? '#ff7b7b' : ACC) : '#9aa3bd';
    ctx.fillText(num, x0 + pw, y + 128);
    ctx.restore();
  });
  const sp = K.popIn(t, tSince, 0.45);
  if (sp > 0) K.drawLabel(ctx, 487, 760, sp, { text: P.since || 'vs. before', size: 26, accent: true });
  ctx.restore();
}

function hireDoor(ctx, H, K, x, y, t, ACC, label, narrow) {
  const w = 150 * narrow, h = 240;
  K.glow(ctx, x, y - h / 2, 170, ACC, 0.2 + 0.05 * Math.sin(t * 3));
  H.roundRect(ctx, x - w / 2 - 14, y - h - 14, w + 28, h + 14, 12); ctx.fillStyle = '#1a1f38'; ctx.fill();
  const g = ctx.createLinearGradient(0, y - h, 0, y);
  g.addColorStop(0, H.rgba(ACC, 0.95)); g.addColorStop(1, H.rgba(ACC, 0.45));
  H.roundRect(ctx, x - w / 2, y - h, w, h, 8); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = '#1a1f38'; ctx.font = H.font('display', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label || 'HIRING', x, y - h + 30);
}

// ---------------------------------------------------------------- door (not layoffs)
function door(o) {
  const { ctx, t, P, H, K, D, cue, ACC } = o;
  const tLay = cue(P.layCue, D * 0.1) - 0.2;
  const tFew = cue(P.fewerCue, D * 0.3) - 0.2;
  const tExp = cue(P.expCue, D * 0.5) - 0.2;
  const tKnock = cue(P.knockCue, D * 0.85) - 0.3;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 760 }, { t: D, zoom: 1.05, x: 470, y: 770 }]);
  K.world.office(ctx, { t, time: 'dusk' });
  fitT(ctx, o.F);
  // staff at desks, right
  const desks = [{ x: 610, s: 1.0, i: 2 }, { x: 820, s: 1.0, i: 4 }];
  for (const d of desks) {
    K.drawDesk(ctx, d.x + 70, 1040, 0.85);
    K.drawPerson(ctx, d.x, 1040, 1.0, { t, pose: 'sit-laptop', typing: 0.8, mood: 'neutral', skin: d.i, hair: d.i - 1, shirt: d.i, hairStyle: d.i === 2 ? 'none' : 'bun', seed: d.i, look: 0.7 });
    K.drawLaptop(ctx, d.x + 95, 1040 - 110 * 0.85, 0.55, { t: t + d.i, screen: 'chart' });
  }
  // the door, left, narrows on fewerCue
  const narrow = 1 - 0.4 * K.phase(t, tFew, tFew + 0.9, H.easeInOutCubic);
  hireDoor(ctx, H, K, 170, 1035, t, ACC, P.hiring, narrow);
  // grad in front of the door
  const knock = K.phase(t, tKnock, tKnock + 0.6, H.easeOutCubic);
  const gx = 330 - 60 * knock;
  const knocking = t > tKnock + 0.5 && t < tKnock + 1.6;
  grad(ctx, K, H, gx, 1042, 1.1, { t, i: 0, ACC, flip: true, pose: knocking ? 'point' : 'stand', walk: knock > 0 && knock < 1 ? t : null, mood: t > tFew + 0.5 ? 'worried' : 'neutral', look: -0.6 });
  ctx.restore();
  ctx.save(); fitT(ctx, o.F);
  // layoff sheet, crossed
  const lp = K.popIn(t, tLay, 0.45);
  if (lp > 0) {
    ctx.save(); popScale(ctx, 790, 620, lp);
    K.drawDocument(ctx, 790, 700, 0.9, { lines: 4, title: P.layTitle || 'LAYOFFS' });
    ctx.restore();
    K.drawStamp(ctx, 790, 745, 0.6, { kind: 'cross', text: P.layStamp || 'NO', land: (t - tLay - 0.25) / 0.5 });
    K.drawLabel(ctx, 560, 600, lp, { text: P.notLay || 'Not mass layoffs', size: 27, dot: true });
  }
  const fp = K.popIn(t, tFew, 0.45);
  if (fp > 0) K.drawLabel(ctx, 225, 700, fp, { text: P.fewer || 'Fewer hires', size: 28, accent: true });
  const ep = K.popIn(t, tExp, 0.45);
  if (ep > 0) K.drawLabel(ctx, 715, 790, ep, { text: P.exp || 'Experienced: no such gap', size: 25 });
  const qp = K.popIn(t, tKnock + 0.9, 0.5);
  if (qp > 0) {
    ctx.save(); ctx.translate(440, 700 + Math.sin(t * 2) * 6); ctx.scale(qp, qp);
    ctx.font = K.font.display(110); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(10,12,22,0.9)'; ctx.strokeText('?', 0, 40); ctx.fillStyle = ACC; ctx.fillText('?', 0, 40);
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- caveat
function caveat(o) {
  const { ctx, t, P, H, K, D, cue, ACC } = o;
  const tCause = cue(P.causeCue, D * 0.08) - 0.2;
  const tStamp = cue(P.stampCue, D * 0.25) - 0.1;
  const tDesc = cue(P.descCue, D * 0.5) - 0.3;
  const tAlt = cue(P.altCue, D * 0.8) - 0.3;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
  fitT(ctx, o.F);
  // cork board
  const BX = 120, BY = 450, BW = 735, BH = 400;
  H.roundRect(ctx, BX - 14, BY - 14, BW + 28, BH + 28, 16); ctx.fillStyle = '#6b4a2e'; ctx.fill();
  H.roundRect(ctx, BX, BY, BW, BH, 10); ctx.fillStyle = '#b98a57'; ctx.fill();
  for (let i = 0; i < 60; i++) { const x = BX + 10 + H.hash(i, 1) * (BW - 20), y = BY + 10 + H.hash(i, 2) * (BH - 20); ctx.fillStyle = 'rgba(90,60,30,0.25)'; ctx.fillRect(x, y, 3, 3); }
  const A = { x: 270, y: 560 }, C = { x: 700, y: 560 }, R = { x: 430, y: 720 };
  const ap = K.popIn(t, 0.1, 0.45), cp = K.popIn(t, tCause, 0.45), rp = K.popIn(t, tAlt, 0.45);
  // strings
  const str = (p0, p1, k) => {
    if (k <= 0) return;
    ctx.strokeStyle = '#d94848'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(p0.x, p0.y);
    const mx = p0.x + (p1.x - p0.x) * k, my = p0.y + (p1.y - p0.y) * k + Math.sin(k * Math.PI) * 30;
    ctx.quadraticCurveTo((p0.x + mx) / 2, Math.max(p0.y, my) + 30, mx, my); ctx.stroke();
  };
  str(A, C, K.phase(t, tCause, tCause + 0.6));
  str(A, R, K.phase(t, tAlt, tAlt + 0.6));
  card(ctx, H, K, A.x, A.y, ap, P.ai || 'AI', ACC, true);
  card(ctx, H, K, C.x, C.y, cp, P.cause || 'The cause?', ACC, false);
  card(ctx, H, K, R.x, R.y, rp, P.alt || 'Another cause?', ACC, false);
  // researcher shrugs, robot thinks
  const shrug = t > tDesc + 0.4;
  K.drawPerson(ctx, 200, 1045, 1.1, { t, pose: shrug ? 'shrug' : 'stand', mood: 'neutral', skin: 1, hair: 3, shirt: 3, hairStyle: 'short', seed: 6, look: 0.6 });
  K.drawRobot(ctx, 790, 1045, 1.05, { t, state: 'thinking', seed: 2 });
  ctx.restore();
  ctx.save(); fitT(ctx, o.F);
  // stamp on the cause card
  K.drawStamp(ctx, C.x + 50, C.y + 205, 0.75, { kind: 'cross', text: P.stamp || 'NOT PROVEN', land: (t - tStamp) / 0.5 });
  const dp = K.popIn(t, tDesc, 0.45);
  if (dp > 0) K.drawLabel(ctx, 487, 840, dp, { text: P.desc || 'Study: descriptive, not causal', size: 27, accent: true });
  ctx.restore();
}

function card(ctx, H, K, x, y, p, s, ACC, accent) {
  if (p <= 0) return;
  ctx.save(); popScale(ctx, x, y, p);
  const w = 290, h = 120;
  ctx.save(); ctx.translate(x, y); ctx.rotate(accent ? -0.04 : 0.03);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; H.roundRect(ctx, -w / 2 + 6, -h / 2 + 8, w, h, 10); ctx.fill();
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 10); ctx.fillStyle = accent ? ACC : '#fbf6ea'; ctx.fill();
  text(ctx, H, s, 0, 4, 'display', accent ? 64 : 40, '#10131f', 'center', w - 30, 22);
  ctx.fillStyle = '#d94848'; ctx.beginPath(); ctx.arc(0, -h / 2 + 4, 10, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.restore();
}
