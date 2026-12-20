// Scene "shares-cash" (full frame, 1 beat ~10-14 s; first used 2026-12-20 for a lab's UK pay explainer).
// "The big number is mostly shares, not cash": a night back office. On the left a tower of share certificates
// (cream sheets with an accent seal) grows tall past a dashed "last year" line; its figure and a share-of-total pill
// pop above it. On the right a generic worker stands by a small cash pile (pound notes + coins) that barely grows;
// a panel shows the cash figure per head (from -> to). A `stamp` ("NOT A SALARY") slams in at the start, then fades.
// The two sides are deliberately NOT on one height scale (total share awards vs cash per head): no bar comparison.
// Fits: "most of the pay was equity / stock awards, cash barely moved" beats, stock-comp stories.
// params: stamp ("NOT A SALARY"), shares ("$X million"), sharesLabel ("Share awards"), was ("Last year", dashed-line
//         text), wasFrac (0.12: line height as a fraction of the full tower), third ("About 2/3 of the total", '' hides),
//         cashLabel ("Cash pay per head"), cashFrom ("$X"), cashTo ("$Y"), symbol ("$", on the notes and coin), tower
//         ("SHARES", top certificate), cashX (770, the cash pile's x),
//         cues: stampCue, sharesCue, wasCue, cashCue (narration words, "word#n", or seconds)
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, lerp, roundRect, rgba, mixHex } = H;
  const ACC = info.accent;
  const cue = (w, fb) => {
    if (typeof w === 'number') return w;
    if (!w) return fb;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? fb : v;
  };
  const stampAt = Math.max(0.2, cue(P.stampCue, 0.6) - 0.15), sharesAt = cue(P.sharesCue, D * 0.25),
    wasAt = cue(P.wasCue, D * 0.45), cashAt = cue(P.cashCue, D * 0.65);
  const sym = P.symbol || '$';

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 470, y: 730 }]);
  K.world.room(ctx, { t, time: 'night', wall: '#262b4d', floor: '#191d36', window: false, lamp: true, picture: false, plant: false }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
  const FLOOR = 1012;

  // ---- share certificate tower (left)
  const TX = 300, FULL = 370, wasFrac = P.wasFrac == null ? 0.12 : P.wasFrac;
  const grow = K.phase(t, sharesAt - 0.2, sharesAt + 2.6, H.easeInOutCubic);
  const hgt = lerp(FULL * wasFrac, FULL, grow);
  const SH = 22, n = Math.max(1, Math.floor(hgt / SH));
  K.shadow(ctx, TX, FLOOR, 300);
  for (let i = 0; i < n; i++) {
    const y = FLOOR - (i + 1) * SH, dx = (H.hash(i, 3) - 0.5) * 16 + (i === n - 1 ? Math.sin(t * 3) * 2 : 0);
    roundRect(ctx, TX - 120 + dx, y, 240, SH - 3, 4); ctx.fillStyle = i % 2 ? '#efe6cc' : '#f6efd9'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.7); roundRect(ctx, TX - 112 + dx, y + 4, 224, SH - 11, 3); ctx.stroke();
    ctx.beginPath(); ctx.arc(TX + 86 + dx, y + SH / 2 - 1, 6, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  }
  // falling sheets while growing
  if (grow > 0 && grow < 1) {
    for (let i = 0; i < 4; i++) {
      const u = (t * 1.3 + i / 4) % 1, y = lerp(380, FLOOR - hgt - 10, u), x = TX + (H.hash(i, 9) - 0.5) * 120;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 4 + i) * 0.4);
      roundRect(ctx, -60, -10, 120, 20, 4); ctx.fillStyle = '#f6efd9'; ctx.fill();
      ctx.beginPath(); ctx.arc(40, 0, 5, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill(); ctx.restore();
    }
  }
  // the big top certificate with SHARES
  const topY = FLOOR - n * SH;
  roundRect(ctx, TX - 120, topY - 64, 240, 64, 8); ctx.fillStyle = '#fbf6e6'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = ACC; roundRect(ctx, TX - 112, topY - 56, 224, 48, 6); ctx.stroke();
  ctx.font = K.font.display(26); ctx.fillStyle = '#2a2a3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  { const f0 = H.fitText(ctx, String(P.tower || 'SHARES'), 'display', 26, 16, 170); ctx.font = f0.font; ctx.fillText(String(P.tower || 'SHARES'), TX - 14, topY - 31); }
  ctx.beginPath(); ctx.arc(TX + 84, topY - 32, 13, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  // dashed "last year" line
  const wp = K.phase(t, wasAt - 0.2, wasAt + 0.5);
  if (wp > 0) {
    const ly = FLOOR - FULL * wasFrac - 64;
    ctx.save(); ctx.globalAlpha = wp; ctx.setLineDash([14, 10]); ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(TX - 160, ly); ctx.lineTo(TX + 160, ly); ctx.stroke(); ctx.restore();
    K.drawLabel(ctx, TX, ly - 10, K.popIn(t, wasAt - 0.2, 0.4), { text: String(P.was || 'Last year'), size: 24 });
  }
  // figure above the tower
  const fp = K.popIn(t, sharesAt, 0.45);
  if (fp > 0) {
    const fy = Math.max(500, Math.min(topY - 110, 600));
    ctx.save(); ctx.translate(TX, fy); ctx.scale(fp, fp);
    ctx.font = K.font.ui(24); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.sharesLabel || 'Share awards'), 0, -52);
    const f = H.fitText(ctx, String(P.shares || '$X million'), 'display', 70, 36, 320); ctx.font = f.font; ctx.fillStyle = ACC;
    ctx.fillText(String(P.shares || '$X million'), 0, 6);
    ctx.restore();
  }
  if (P.third !== '') K.drawLabel(ctx, TX, 1062, K.popIn(t, sharesAt + 1.0, 0.4), { text: String(P.third || 'About 2/3 of the total'), size: 24, accent: true });

  // ---- worker + small cash pile (right)
  const WX = 650, CXp = P.cashX == null ? 770 : +P.cashX; // cash pile x (first night: 820)
  K.drawPerson(ctx, WX, 1035, 1.3, { t, pose: t < cashAt ? 'stand' : 'shrug', mood: t < sharesAt + 1 ? 'neutral' : 'shocked', look: -0.8, shirt: 4, hairStyle: 'short', skin: 1, seed: 12 });
  const notes = 2 + (t > cashAt + 0.9 ? 1 : 0);
  K.shadow(ctx, CXp, FLOOR, 150);
  const bc = mixHex('#5fae7c', ACC, 0.15);
  for (let i = 0; i < notes; i++) {
    const y = FLOOR - 16 - i * 16, drop = i === 2 ? (1 - K.phase(t, cashAt + 0.6, cashAt + 0.9)) * 120 : 0;
    roundRect(ctx, CXp - 62, y - drop, 124, 15, 3); ctx.fillStyle = i === notes - 1 ? bc : mixHex(bc, '#000000', 0.25); ctx.fill();
  }
  const ny = FLOOR - 16 - (notes - 1) * 16 - 42;
  roundRect(ctx, CXp - 62, ny, 124, 46, 6); ctx.fillStyle = bc; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; roundRect(ctx, CXp - 55, ny + 5, 110, 36, 4); ctx.stroke();
  ctx.font = K.font.display(22); ctx.fillStyle = mixHex(bc, '#000000', 0.5); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sym, CXp, ny + 24);
  K.drawCoin(ctx, CXp + 82, FLOOR + 2, 0.6, { spin: 0.3, symbol: sym });
  // cash panel
  const cp = K.popIn(t, cashAt - 0.1, 0.45);
  if (cp > 0) {
    const PXc = P.cashX == null ? 680 : CXp - 85, PYc = 640;
    ctx.save(); ctx.translate(PXc, PYc); ctx.scale(cp, cp);
    roundRect(ctx, -190, -95, 380, 190, 22); ctx.fillStyle = 'rgba(10,14,28,0.9)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
    ctx.font = K.font.ui(26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.cashLabel || 'Cash pay per head'), 0, -55);
    const sw = K.phase(t, cashAt + 0.6, cashAt + 1.2);
    ctx.font = K.font.display(42); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillText(String(P.cashFrom || '$X'), -100, 20);
    ctx.fillStyle = '#ffffff'; ctx.globalAlpha = sw; ctx.fillText(String(P.cashTo || '$Y'), 104, 20); ctx.globalAlpha = 1;
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineCap = 'round';
    const ax = lerp(-10, 14, sw); ctx.beginPath(); ctx.moveTo(-18, 20); ctx.lineTo(ax, 20); ctx.stroke();
    if (sw > 0.5) { ctx.beginPath(); ctx.moveTo(ax - 9, 11); ctx.lineTo(ax, 20); ctx.lineTo(ax - 9, 29); ctx.stroke(); }
    ctx.restore();
  }

  // ---- NOT A SALARY stamp at the start
  const land = clamp((t - stampAt) / 0.5);
  const fade = 1 - K.phase(t, stampAt + 2.2, stampAt + 2.8);
  if (land > 0 && fade > 0) {
    ctx.save(); ctx.globalAlpha = fade;
    K.drawStamp(ctx, 640, 640, 1.25, { kind: 'cross', text: String(P.stamp || 'NOT A SALARY'), land });
    ctx.restore();
  }
  ctx.restore();
}
