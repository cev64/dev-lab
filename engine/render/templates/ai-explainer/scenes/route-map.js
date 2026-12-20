// Scene "route-map" (full frame, 1 beat, ~10-14 s). A big abstract airspace map (made-up landmass, no real borders):
// airports as dots joined by grey straight routes, cartoon plane glyphs gliding along them, two storm cells. On
// suggestCue the kit robot at the map's corner beams at the map and curved accent routes draw around the storms,
// the planes switch onto them. A maker pill pops (makerCue); a contract card counts up an amount (amountCue,
// "$<amount>M" + sub line) then leaves; on nationCue accent arcs spread across the whole map and a pill says so.
// params: maker ("Built by a contractor"), amount (100), prefix ("$"), suffix ("M"), contract ("Multi-year contract"),
//         nation ("Nationwide"), cues: suggestCue (5%), makerCue (30%), amountCue (55%), nationCue (85%)
// Fits: AI route planning / logistics / dispatch tools, a government contract for an AI system, "went nationwide".
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const at = (w, d) => { if (typeof w === 'number') return w; if (!w) return d; const [word, n] = String(w).split('#'); const v = info.timeOf(word, n ? +n : 0); return v == null ? d : v; };
  const rr = (x, y, w, h, r, c) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  const tSug = at(P.suggestCue, D * 0.05) - 0.1, tMaker = at(P.makerCue, D * 0.3) - 0.2, tAmt = at(P.amountCue, D * 0.55) - 0.3, tNat = at(P.nationCue, D * 0.85) - 0.3;
  const tAmtOut = Math.min(tNat - 0.2, tAmt + 3.8);

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tNat, zoom: 1.03, x: 487, y: 730 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#081028'); g.addColorStop(1, '#050816');
  ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 2320); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom

  // ---- map panel ----
  const MX = 70, MY = 430, MW = 835, MH = 600;
  rr(MX - 12, MY - 12, MW + 24, MH + 24, 26, '#0a0d1c');
  ctx.save(); roundRect(ctx, MX, MY, MW, MH, 18); ctx.clip();
  ctx.fillStyle = '#0a2a3c'; ctx.fillRect(MX, MY, MW, MH);           // sea
  ctx.strokeStyle = 'rgba(140,220,255,0.07)'; ctx.lineWidth = 1.5;
  for (let x = MX; x < MX + MW; x += 60) { ctx.beginPath(); ctx.moveTo(x, MY); ctx.lineTo(x, MY + MH); ctx.stroke(); }
  for (let y = MY; y < MY + MH; y += 60) { ctx.beginPath(); ctx.moveTo(MX, y); ctx.lineTo(MX + MW, y); ctx.stroke(); }
  // made-up landmass blob
  ctx.fillStyle = '#16384a'; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const a = (i / 40) * TAU, r = 1 + 0.12 * Math.sin(a * 3 + 0.7) + 0.07 * Math.sin(a * 7 + 2.1); const x = MX + MW / 2 + Math.cos(a) * 370 * r, y = MY + MH / 2 + 10 + Math.sin(a) * 240 * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(150,220,240,0.25)'; ctx.lineWidth = 3; ctx.stroke();

  // storms
  const storm = (x, y, r) => { [[1, '#2f9d4a', 0.5], [0.66, '#e6c43a', 0.55], [0.33, '#e0483c', 0.7]].forEach(([k, c, a]) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const an = (i / 20) * TAU, rr2 = r * k * (1 + 0.15 * Math.sin(an * 3 + t * 0.8) + 0.03 * Math.sin(t * 2)); const px = x + Math.cos(an) * rr2 * 1.3, py = y + Math.sin(an) * rr2; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fill(); ctx.restore(); }); };
  storm(MX + 330, MY + 250, 70); storm(MX + 560, MY + 400, 60);

  // airports
  const AP = [[MX + 120, MY + 200], [MX + 180, MY + 450], [MX + 470, MY + 150], [MX + 720, MY + 230], [MX + 700, MY + 480], [MX + 420, MY + 520]];
  // straight routes (some through storms) and their AI-suggested curves
  const pairs = [[0, 3, 0, -170], [1, 4, 0, 150], [2, 5, 170, 0]];
  const sug = K.phase(t, tSug, tSug + 1.6);
  pairs.forEach(([a, b, bx, by], i) => {
    const A = AP[a], B = AP[b];
    const straight = [A, B];
    const curve = K.bezier(A[0], A[1], lerp(A[0], B[0], 0.33) + bx, lerp(A[1], B[1], 0.33) + by, lerp(A[0], B[0], 0.66) + bx, lerp(A[1], B[1], 0.66) + by, B[0], B[1], 40);
    const ki = K.phase(t, tSug + i * 0.35, tSug + 1.1 + i * 0.35, H.easeInOutCubic);
    ctx.strokeStyle = `rgba(200,220,240,${0.35 * (1 - 0.6 * ki)})`; ctx.lineWidth = 3; ctx.setLineDash([4, 8]);
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.setLineDash([]);
    if (ki > 0) { ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 40; K.pathDraw(ctx, curve, ki); ctx.setLineDash([]); }
    // a plane on the route (straight before, curve after)
    const u = ((t * 0.07 + i * 0.33) % 1);
    const pts = ki >= 1 ? curve : straight;
    const p = K.pathPoint(pts.length > 2 ? pts : K.bezier(A[0], A[1], A[0], A[1], B[0], B[1], B[0], B[1], 10), u), q = K.pathPoint(pts.length > 2 ? pts : K.bezier(A[0], A[1], A[0], A[1], B[0], B[1], B[0], B[1], 10), Math.min(1, u + 0.01));
    plane(ctx, p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0]), 1.3, '#ffffff', H);
  });
  // nationwide arcs
  if (t > tNat) {
    for (let i = 0; i < 14; i++) {
      const a = AP[Math.floor(H.hash(i, 7) * AP.length)], bx = MX + 80 + H.hash(i, 8) * (MW - 160), by = MY + 80 + H.hash(i, 9) * (MH - 160);
      const k = K.phase(t, tNat + i * 0.1, tNat + 0.7 + i * 0.1);
      if (k <= 0) continue;
      ctx.strokeStyle = rgba(ACC, 0.75); ctx.lineWidth = 3;
      K.pathDraw(ctx, K.bezier(a[0], a[1], a[0], a[1] - 120, bx, by - 120, bx, by, 24), k);
      if (k >= 1) { ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(bx, by, 6 + 2 * Math.sin(t * 5 + i), 0, TAU); ctx.fill(); }
    }
  }
  AP.forEach(([x, y], i) => { ctx.fillStyle = '#0a2a3c'; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAU); ctx.fill(); ctx.strokeStyle = '#e9fffb'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#e9fffb'; ctx.beginPath(); ctx.arc(x, y, 4 + Math.sin(t * 3 + i) * 1, 0, TAU); ctx.fill(); });
  ctx.restore();
  ctx.strokeStyle = 'rgba(140,220,255,0.3)'; ctx.lineWidth = 2; roundRect(ctx, MX, MY, MW, MH, 18); ctx.stroke();

  // ---- the AI (kit robot) in the corner beaming suggestions ----
  const RX = 735, RY = 1005;
  if (sug > 0 && sug < 1) { ctx.save(); ctx.globalAlpha = 0.25 * Math.sin(Math.PI * sug); ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(RX - 10, RY - 150); ctx.lineTo(MX + 200, MY + 120); ctx.lineTo(MX + 600, MY + 520); ctx.closePath(); ctx.fill(); ctx.restore(); }
  K.drawRobot(ctx, RX, RY, 0.72, { t, state: t > tSug && t < tSug + 2 ? 'working' : 'idle', seed: 3, talk: 0 });
  const rl = K.popIn(t, tSug + 0.2, 0.4);
  if (rl > 0) K.drawLabel(ctx, RX, RY - 178, Math.min(1.05, rl), { text: 'AI', size: 26, accent: true });

  // ---- top pill: maker, then nationwide ----
  if (t < tNat) { const k = K.popIn(t, tMaker, 0.4); if (k > 0) K.drawLabel(ctx, 487, 520, Math.min(1.05, k), { text: String(P.maker || 'Built by a contractor'), size: 30, dot: true }); }
  else { const k = K.popIn(t, tNat + 0.1, 0.4); K.drawLabel(ctx, 487, 520, Math.min(1.05, k), { text: String(P.nation || 'Nationwide'), size: 32, accent: true }); }

  // ---- contract card ----
  const ck = K.popIn(t, tAmt, 0.45), out = clamp((t - tAmtOut) / 0.35);
  if (ck > 0 && out < 1) {
    ctx.save(); ctx.globalAlpha = 1 - out; ctx.translate(470, 760 - out * 40); const s = Math.min(1.05, ck); ctx.scale(s, s);
    const W = 560, HH = 250;
    rr(-W / 2, -HH / 2, W, HH, 30, 'rgba(8,10,24,0.95)'); ctx.lineWidth = 4; ctx.strokeStyle = ACC; roundRect(ctx, -W / 2, -HH / 2, W, HH, 30); ctx.stroke();
    const amt = Number(P.amount || 100), v = Math.round(K.countUp(amt, t, tAmt + 0.2, 1.4, 0));
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 104); ctx.fillStyle = ACC;
    ctx.fillText(String(P.prefix ?? '$') + v + String(P.suffix ?? 'M'), 0, -28);
    const f = H.fitText(ctx, String(P.contract || 'Multi-year contract'), 'ui', 34, 24, W - 60); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, 68);
    ctx.restore();
  }
  ctx.restore();
}

function plane(ctx, x, y, ang, s, col, H) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.fillStyle = col;
  H.roundRect(ctx, -16, -4, 32, 8, 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-6, -17); ctx.lineTo(-11, -17); ctx.lineTo(-4, 0); ctx.lineTo(-11, 17); ctx.lineTo(-6, 17); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-17, -8); ctx.lineTo(-20, -8); ctx.lineTo(-17, 0); ctx.lineTo(-20, 8); ctx.lineTo(-17, 8); ctx.closePath(); ctx.fill();
  ctx.restore();
}
