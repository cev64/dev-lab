// Scene "restructure-hq" (full frame; 2026-11-29, a software company weighs AI-driven job cuts): a big company reported to be weighing AI-driven job cuts. Generic tower with a
// plain text name pill (no logo); cartoon office workers only; nobody drawn sad-faced on purpose (neutral/worried).
// modes:
//  cold   (2-beat span: hook + what happened) dusk street, a tower whose windows dim; workers carry boxes out of the
//         door (already walking at frame 0); a counter panel races to `count` with a "being weighed" pill and a label;
//         beat 2: the camera eases the tower right and source pills pop on their cues on the left.
//  floor  (the number) a panel with a big `pct`% counter over a row of 11 little figures (one greys out on pctCue);
//         three department rooms below; on memoCue a memo ("Find cuts") flies into each room; each dept pill lights
//         on its cue.
//  freeze (context) left: a calendar page `year` gets a `yearLabel` stamp while a worker carries a box off; right: a
//         HIRING door frosts over on summerCue ("Hiring freeze" pill), then on aiCue a `sign` lights and a hire with
//         an AI badge walks in while another candidate waits.
//  wider  (why it matters) a verbatim quote panel types in; a dusk skyline of small towers lets out box-carrying
//         workers while a counter counts to `count` (+ countLabel, countSub).
// params: cold: company ("Company"), tag (optional pill), count (1000), countPrefix, countSuffix, countLabel
//           ("jobs on the table?"), weigh ("Being weighed"), pills [{text, cue}] (<= 3, beat 2)
//         floor: pct (10), pctPrefix ("~"), pctLabel ("of the workforce"), memo ("Find cuts"), depts [{text, cue}] (3),
//           pctCue, memoCue
//         freeze: year ("Last year"), yearLabel ("Earlier cuts"), door ("HIRING"), frozen ("Hiring freeze"),
//           sign ("Hiring for AI roles"), yearCue, summerCue, aiCue
//         wider: by ("Company"), quote ("Quote"), cps (34), count (10000), countLabel ("job cuts"), countSub, quoteCue, countCue
// cues are spoken words ("word#n" = the (n+1)th time it is spoken).
// Fits: reported layoffs / restructuring / hiring freezes tied to AI at a named company.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const at = (w, d) => { if (!w) return d; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'cold';
  ctx.save();
  if (mode === 'floor') floor(ctx, t, info, H, K, P, D, ACC, at);
  else if (mode === 'freeze') freeze(ctx, t, info, H, K, P, D, ACC, at);
  else if (mode === 'wider') wider(ctx, t, info, H, K, P, D, ACC, at);
  else cold(ctx, t, info, H, K, P, D, ACC, at);
  ctx.restore();
}

const fmt = (n) => Math.round(n).toLocaleString('en-US');

// a walking worker carrying a cardboard box (feet at y)
function boxWalker(ctx, K, H, x, y, s, o) {
  K.drawPerson(ctx, x, y, s, { t: o.t, walk: o.walk, pose: 'stand', mood: o.mood || 'neutral', skin: o.skin, hair: o.hair, shirt: o.shirt, hairStyle: o.hairStyle, flip: o.flip, seed: o.seed });
  const bx = x + (o.flip ? -6 : 6) * s, by = y - 150 * s + (o.walk != null ? -Math.abs(Math.sin(o.walk * 1.8 * Math.PI * 2)) * 5 * s : 0);
  H.roundRect(ctx, bx - 40 * s, by, 80 * s, 54 * s, 5 * s); ctx.fillStyle = '#c9965c'; ctx.fill();
  ctx.fillStyle = '#a97b45'; ctx.fillRect(bx - 40 * s, by, 80 * s, 9 * s);
  ctx.fillStyle = '#e8d2a8'; ctx.fillRect(bx - 12 * s, by + 18 * s, 24 * s, 14 * s);
  // a plant sticking out of the box (secondary life)
  ctx.fillStyle = '#4fae6a'; ctx.beginPath(); ctx.ellipse(bx + 22 * s, by - 10 * s, 9 * s, 16 * s, 0.3, 0, Math.PI * 2); ctx.fill();
}

function panel(ctx, H, x, y, w, h, ACC, strong) {
  H.roundRect(ctx, x - w / 2, y, w, h, 28); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
  ctx.lineWidth = strong ? 4 : 3; ctx.strokeStyle = H.rgba(ACC, strong ? 0.95 : 0.7); H.roundRect(ctx, x - w / 2, y, w, h, 28); ctx.stroke();
}

function scaled(ctx, x, y, k, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = Math.min(1.05, k); ctx.scale(s, s); fn(); ctx.restore(); }

// ------------------------------------------------------------------ cold
function cold(ctx, t, info, H, K, P, D, ACC, at) {
  const { clamp, lerp, smooth } = H;
  const tB = info.beats && info.beats[1] ? info.beats[1].t0 : Math.min(3.2, D * 0.25);
  const shift = smooth((t - tB - 0.2) / 1.2);
  const pills = (P.pills || []).slice(0, 3);
  const tP = pills.map((p, i) => Math.max(tB + 0.4 + i * 0.6, at(p.cue, tB + 1 + i * 2) - 0.2));
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 760 }, { t: tB, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.03, x: 500, y: 740 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  const BX = lerp(487, 650, shift);
  const lit = lerp(0.85, 0.3, clamp(t / Math.max(4, D * 0.8)));
  K.glow(ctx, BX, 800, 280, ACC, 0.07);
  K.drawBuilding(ctx, BX, 1000, 1.05, { t, color: '#4d5d9a', floors: 7, lit });
  // workers leave through the door, staggered loop (one already mid-walk at frame 0)
  const cyc = 4.2;
  for (let i = 0; i < 4; i++) {
    const ph = ((t + 1.6 + i * cyc / 4) % cyc) / cyc;
    const dir = i % 2 === 0 ? -1 : 1;
    const x = BX + dir * lerp(10, 330, ph), y = 1040;
    ctx.save(); ctx.globalAlpha = clamp(ph / 0.08) * clamp((1 - ph) / 0.15);
    boxWalker(ctx, K, H, x, y, 0.88, { t, walk: t + i, flip: dir < 0, skin: (i * 2 + 1) % 5, hair: (i * 3) % 5, shirt: (i + 2) % 5, hairStyle: ['short', 'long', 'curly', 'bun'][i], seed: 30 + i, mood: i % 2 ? 'worried' : 'neutral' });
    ctx.restore();
  }
  ctx.restore();
  // name + tag pills (screen space, follow the tower)
  K.drawLabel(ctx, BX, 1010, 1, { text: P.company || 'Company', size: 30, dot: true });
  const tg = K.popIn(t, 0.5, 0.4);
  if (tg > 0 && P.tag) K.drawLabel(ctx, BX, 640 + K.bob(t, 3, 0.6), tg, { text: P.tag, size: 24 });

  // counter panel (top)
  const pk = 1 + 0.06 * Math.sin(Math.min(t, 1.2) / 1.2 * Math.PI) * Math.sin(t * 9); // visible at frame 0 (the payoff number first), with a little throb
  scaled(ctx, 487, 535, pk, () => {
    panel(ctx, H, 0, -95, 640, 190, ACC, true);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const v = P.count || 1000; // full number from frame 0
    ctx.font = H.font('display', 92); ctx.fillStyle = ACC;
    ctx.fillText((P.countPrefix || '') + fmt(v) + (P.countSuffix || ''), 0, -18);
    ctx.font = H.font('ui', 30); ctx.fillStyle = '#ffffff'; ctx.fillText(P.countLabel || 'jobs on the table?', 0, 56);
  });
  const wk = 1;
  if (wk > 0) K.drawLabel(ctx, 487, 452, wk, { text: (P.weigh || 'Being weighed').toUpperCase(), size: 24, accent: true });

  // source pills (beat 2), left column
  pills.forEach((p, i) => {
    const k = K.popIn(t, tP[i], 0.4);
    if (k > 0) K.drawLabel(ctx, 265, 735 + i * 92 + K.bob(t, 3, 0.5, i), k, { text: p.text, size: 28, dot: i < 2, accent: i === 2 });
  });
  void lerp;
}

// ------------------------------------------------------------------ floor
function floor(ctx, t, info, H, K, P, D, ACC, at) {
  const { clamp, lerp, roundRect } = H;
  const tPct = Math.max(0.6, at(P.pctCue, D * 0.25) - 0.1);
  const tMemo = Math.max(tPct + 0.6, at(P.memoCue, D * 0.5) - 0.2);
  const depts = (P.depts || [{ text: 'PRODUCT' }, { text: 'ENGINEERING' }, { text: 'SALES' }]).slice(0, 3);
  const tD = depts.map((d, i) => Math.max(tMemo + 0.5 + i * 0.4, at(d.cue, tMemo + 1.5 + i * 0.8) - 0.15));
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.office(ctx, { t, time: 'dusk' });
  ctx.fillStyle = 'rgba(10,12,28,0.35)'; ctx.fillRect(0, 0, 1080, 1920);
  // three department rooms
  const CX = [215, 487, 759], RW = 248, RY = 690, RH = 350;
  depts.forEach((d, i) => {
    const cx = CX[i], on = clamp((t - tD[i]) / 0.3);
    roundRect(ctx, cx - RW / 2, RY, RW, RH, 20); ctx.fillStyle = H.mixHex('#2e3560', ACC, 0.12 * on); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = on > 0 ? H.rgba(ACC, 0.5 + 0.5 * on) : 'rgba(255,255,255,0.15)'; roundRect(ctx, cx - RW / 2, RY, RW, RH, 20); ctx.stroke();
    // window strip
    roundRect(ctx, cx - RW / 2 + 18, RY + 70, RW - 36, 70, 10); ctx.fillStyle = '#3d4a7f'; ctx.fill();
    // desk + two seated workers
    K.drawPerson(ctx, cx - 56, RY + RH - 8, 0.62, { t, pose: 'sit-laptop', typing: 1, mood: t > tD[i] + 0.4 ? 'worried' : 'neutral', skin: (i * 2) % 5, hair: (i + 1) % 5, shirt: i % 5, hairStyle: ['short', 'bun', 'curly'][i], seed: 40 + i, look: 0.4 });
    K.drawPerson(ctx, cx + 56, RY + RH - 8, 0.62, { t, pose: 'sit-laptop', typing: 1, mood: 'neutral', skin: (i * 2 + 3) % 5, hair: (i + 3) % 5, shirt: (i + 3) % 5, hairStyle: ['long', 'short', 'none'][i], seed: 50 + i, flip: true, look: -0.4 });
    // memo flies in and lands on the room's wall
    const mk = clamp((t - tMemo - i * 0.18) / 0.7), e = H.easeInOutCubic(mk);
    if (mk > 0) {
      const mx = lerp(487, cx, e), my = lerp(640, RY + 168, e) - Math.sin(mk * Math.PI) * 120;
      ctx.save(); ctx.translate(mx, my); ctx.rotate((1 - e) * 0.6 - 0.08);
      K.drawDocument(ctx, 0, 0, 0.46, { lines: 3, shadow: false });
      ctx.restore();
      if (mk >= 1) {
        ctx.font = H.font('ui', 24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const tw = ctx.measureText(P.memo || 'Find cuts').width + 26;
        roundRect(ctx, cx - tw / 2, RY + 178, tw, 38, 12); ctx.fillStyle = ACC; ctx.fill();
        ctx.fillStyle = K.ACCENT.deep; ctx.fillText(P.memo || 'Find cuts', cx, RY + 198);
      }
    }
    // dept name pill
    const pk = K.popIn(t, 0.15 + i * 0.12, 0.4);
    if (pk > 0) K.drawLabel(ctx, cx, RY + 54, pk, { text: d.text, size: 24, accent: on > 0.5 });
  });
  ctx.restore();

  // pct panel (top)
  const pp = K.popIn(t, 0.05, 0.4);
  scaled(ctx, 487, 545, pp, () => {
    panel(ctx, H, 0, -105, 760, 210, ACC, true);
    ctx.textBaseline = 'middle';
    const v = K.countUp(P.pct || 10, t, tPct - 0.3, 0.8);
    ctx.fillStyle = ACC; ctx.textAlign = 'center';
    // shrink-to-fit so 2-3 digit values never run into the label / figures (x >= -70)
    const pf = H.fitText(ctx, (P.pctPrefix != null ? P.pctPrefix : '~') + Math.round(v) + '%', 'display', 112, 60, 280);
    ctx.font = pf.font; ctx.fillText(pf.text, -215, 4);
    ctx.font = H.font('ui', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
    ctx.fillText(P.pctLabel || 'of the workforce', -60, -50);
    // 11 little figures; one greys out
    for (let j = 0; j < 11; j++) {
      const fx = -48 + j * 36, fy = 30;
      const gone = j === 7 ? clamp((t - tPct) / 0.5) : 0;
      const c = H.mixHex('#dfe4f5', '#4a5070', gone);
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(fx, fy - 18, 10, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, fx - 13, fy - 4, 26, 30, 10); ctx.fill();
      if (gone > 0) { ctx.strokeStyle = H.rgba(ACC, gone); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(fx, fy + 2, 22, 0, Math.PI * 2); ctx.stroke(); }
    }
  });
}

// ------------------------------------------------------------------ freeze
function freeze(ctx, t, info, H, K, P, D, ACC, at) {
  const { clamp, lerp, roundRect } = H;
  const tY = Math.max(0.5, at(P.yearCue, D * 0.25) - 0.15);
  const tS = Math.max(tY + 1, at(P.summerCue, D * 0.55) - 0.15);
  const tA = Math.max(tS + 0.8, at(P.aiCue, D * 0.75) - 0.2);
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
  K.world.office(ctx, { t, time: 'dusk' });
  ctx.fillStyle = 'rgba(10,12,28,0.3)'; ctx.fillRect(0, 0, 1080, 1920);

  // calendar page (left)
  const ck = K.popIn(t, 0.05, 0.45);
  scaled(ctx, 305, 640, ck * 0.9, () => {
    roundRect(ctx, -140, -160, 280, 320, 22); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    roundRect(ctx, -140, -160, 280, 90, 22); ctx.fillStyle = '#e8786a'; ctx.fill(); ctx.fillRect(-140, -100, 280, 30);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; { const fy = H.fitText(ctx, String(P.year || 'Last year'), 'display', 52, 30, 250); ctx.font = fy.font; ctx.fillText(fy.text, 0, -112); }
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { roundRect(ctx, -112 + c * 46, -48 + r * 48, 34, 34, 6); ctx.fillStyle = '#d9deec'; ctx.fill(); }
    const sl = clamp((t - tY) / 0.55);
    if (sl > 0) K.drawStamp(ctx, 0, 140, 0.95, { kind: 'cross', text: P.yearLabel || 'Earlier cuts', land: sl });
  });
  // a worker carries a box off to the left after the stamp
  {
    const k = clamp((t - tY - 0.3) / 3.2);
    if (k > 0 && k < 1) { ctx.save(); ctx.globalAlpha = clamp((1 - k) / 0.2); boxWalker(ctx, K, H, lerp(330, 90, k), 1040, 0.85, { t, walk: t, flip: true, skin: 3, hair: 1, shirt: 2, hairStyle: 'short', seed: 61 }); ctx.restore(); }
  }

  // hiring door (right)
  const DX = 650, DY = 1000, DW = 210, DH = 360;
  roundRect(ctx, DX - DW / 2 - 18, DY - DH - 18, DW + 36, DH + 18, 16); ctx.fillStyle = '#1b2036'; ctx.fill();
  const aiOn = clamp((t - tA) / 0.4);
  const open = clamp((t - tA - 0.3) / 0.6) * (1 - clamp((t - tA - 3.2) / 0.6));
  // doorway glow behind
  roundRect(ctx, DX - DW / 2, DY - DH, DW, DH, 10); ctx.fillStyle = H.mixHex('#2a3156', ACC, 0.55 * aiOn); ctx.fill();
  // door leaf (swings open = narrows)
  const leafW = DW * (1 - 0.75 * open);
  roundRect(ctx, DX - DW / 2, DY - DH, leafW, DH, 10); ctx.fillStyle = '#6f86e0'; ctx.fill();
  ctx.fillStyle = '#e6e9f3'; ctx.beginPath(); ctx.arc(DX - DW / 2 + leafW - 22, DY - DH / 2, 9, 0, Math.PI * 2); ctx.fill();
  // HIRING sign over the door
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  roundRect(ctx, DX - 120, DY - DH - 84, 240, 58, 14); ctx.fillStyle = '#0c0f20'; ctx.fill();
  ctx.font = H.font('display', 34); ctx.fillStyle = '#7fe0a0'; ctx.fillText(P.door || 'HIRING', DX, DY - DH - 54);
  // frost
  const fr = clamp((t - tS) / 0.8);
  if (fr > 0) {
    ctx.save(); ctx.globalAlpha = fr * (1 - 0.5 * aiOn);
    roundRect(ctx, DX - DW / 2 - 18, DY - DH - 90, DW + 36, DH + 108, 16); ctx.fillStyle = 'rgba(190,225,255,0.35)'; ctx.fill();
    ctx.strokeStyle = '#e8f6ff'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const sx = DX - 90 + H.hash(i, 2) * 180, sy = DY - DH - 40 + H.hash(i, 5) * (DH + 20), r = 14 + 12 * H.hash(i, 9);
      for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3 + t * 0.2; ctx.beginPath(); ctx.moveTo(sx - Math.cos(an) * r, sy - Math.sin(an) * r); ctx.lineTo(sx + Math.cos(an) * r, sy + Math.sin(an) * r); ctx.stroke(); }
    }
    ctx.restore();
  }
  // candidates
  const walkIn = clamp((t - tA - 0.4) / 2.4);
  if (walkIn < 1) {
    const x = lerp(430, DX, H.easeInOutCubic(walkIn));
    ctx.save(); ctx.globalAlpha = clamp((1 - walkIn) / 0.25);
    K.drawPerson(ctx, x, 1040, 0.95, { t, walk: walkIn > 0 ? t : undefined, pose: 'stand', mood: 'happy', skin: 1, hair: 4, shirt: 1, hairStyle: 'bun', seed: 70 });
    // AI badge
    const bk = K.popIn(t, tA, 0.35);
    if (bk > 0) scaled(ctx, x + 14, 1040 - 150 * 0.95, bk, () => { roundRect(ctx, -26, -16, 52, 32, 8); ctx.fillStyle = ACC; ctx.fill(); ctx.fillStyle = K.ACCENT.deep; ctx.font = H.font('display', 20); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AI', 0, 1); });
    ctx.restore();
  }
  K.drawPerson(ctx, 835, 1040, 0.95, { t, pose: t > tS ? 'shrug' : 'stand', mood: 'worried', skin: 4, hair: 0, shirt: 4, hairStyle: 'short', seed: 71, flip: true, look: -0.5 });
  ctx.restore();

  // pills
  const fk = K.popIn(t, tS + 0.2, 0.4);
  if (fk > 0) K.drawLabel(ctx, 650, 560, fk * (1 - 0.15 * aiOn), { text: P.frozen || 'Hiring freeze', size: 28, dot: true });
  const sk = K.popIn(t, tA, 0.45);
  if (sk > 0) K.drawLabel(ctx, 600, 480, sk, { text: P.sign || 'Hiring for AI roles', size: 32, accent: true });
}

// ------------------------------------------------------------------ wider
function wider(ctx, t, info, H, K, P, D, ACC, at) {
  const { clamp, lerp, roundRect } = H;
  const tQ = Math.max(0.2, at(P.quoteCue, D * 0.15) - 0.4);
  const tC = Math.max(tQ + 2, at(P.countCue, D * 0.6) - 0.2);
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
  // skyline of small towers
  const TX = [130, 260, 390, 520, 650, 780, 900], TF = [5, 7, 4, 8, 6, 5, 7];
  TX.forEach((x, i) => K.drawBuilding(ctx, x, 1000, 0.5, { t, color: ['#4d5d9a', '#5b6aa8', '#45528a', '#55639e'][i % 4], floors: TF[i], lit: lerp(0.8, 0.35, clamp((t - tC) / 6)), shadow: false }));
  // workers stream out once the counter starts
  if (t > tC - 0.3) {
    for (let i = 0; i < 6; i++) {
      const cyc = 3.6, ph = ((t - tC + i * 0.6) % cyc) / cyc;
      if (t - tC + i * 0.6 < 0) continue;
      const src = TX[(i * 3 + 1) % TX.length], dir = i % 2 ? 1 : -1;
      ctx.save(); ctx.globalAlpha = clamp(ph / 0.1) * clamp((1 - ph) / 0.2);
      boxWalker(ctx, K, H, src + dir * ph * 120, 1040, 0.62, { t, walk: t + i, flip: dir < 0, skin: i % 5, hair: (i * 2) % 5, shirt: (i + 1) % 5, hairStyle: ['short', 'long', 'curly'][i % 3], seed: 80 + i });
      ctx.restore();
    }
  }
  ctx.restore();

  // quote panel (top), types in
  const qk = K.popIn(t, tQ, 0.45);
  scaled(ctx, 487, 545, qk, () => {
    const W = 800, Hh = 220;
    panel(ctx, H, 0, -Hh / 2, W, Hh, ACC, false);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 26); ctx.fillStyle = ACC; ctx.fillText(String(P.by || 'Company').toUpperCase(), 0, -Hh / 2 + 36);
    const full = '“' + (P.quote || 'Quote') + '”';
    const shown = K.typewriter(full, t, P.cps || 34, tQ + 0.3);
    let size = 40, lines; for (; size >= 28; size -= 2) { lines = H.wrap(ctx, full, 'bold', size, W - 70); if (lines.length <= 3) break; }
    ctx.font = H.font('bold', size); ctx.fillStyle = '#ffffff';
    let left = shown.length; const lh = size * 1.18, y0 = 24 - ((lines.length - 1) * lh) / 2;
    lines.forEach((ln, j) => { const part = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; ctx.fillText(part, -(ctx.measureText(ln).width - ctx.measureText(part).width) / 2, y0 + j * lh); });
  });
  // counter panel (middle)
  const ck = K.popIn(t, tC, 0.45);
  scaled(ctx, 487, 760, ck, () => {
    panel(ctx, H, 0, -80, 620, 175, ACC, true);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const v = K.countUp(P.count || 10000, t, tC + 0.1, 2.0);
    ctx.font = H.font('display', 76); ctx.fillStyle = ACC; ctx.fillText(fmt(v), 0, -22);
    ctx.font = H.font('ui', 28); ctx.fillStyle = '#ffffff'; ctx.fillText(P.countLabel || 'job cuts', 0, 36);
    ctx.font = H.font('body', 22); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillText(P.countSub || '', 0, 70);
  });
  void roundRect;
}
