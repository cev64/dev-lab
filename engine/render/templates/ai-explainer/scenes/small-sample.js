// Scene "small-sample" (full frame, one beat; the caveat). A cartoon reviewer with a magnifying glass looks over a
// row of only five little clip tiles ("Only 5 videos" bracket pill); a METHOD sheet beside him empties into a big "?"
// with a "Not published" pill; a company statement card with an hourglass gets a "Not confirmed" pill; the reviewer
// shrugs. First used 2026-12-18 (viral PIN-guessing test: five videos, no published method, no confirmation).
// Fits: caveat beats for viral demos / tiny tests: small sample, unpublished method, no official confirmation.
// Defaults are neutral placeholders: pass the story's count and company.
// params: count (5, max 6 tiles), only ("Only <count> videos"), method ("METHOD"), notPub ("Not published"), company ("The company"),
//   notConf ("Not confirmed")
//   cues (narration words, "word#n" = (n+1)th time, or scene seconds; else fractions of D): fiveCue, pubCue
//   ("published"), companyCue ("company"), confCue ("confirmed")
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.08, k), Object.assign({ text, size: o.size || 30 }, o)); };

  const tFive = at(P.fiveCue, D * 0.25) - 0.2, tPub = at(P.pubCue || 'published', D * 0.48) - 0.3;
  const tCo = at(P.companyCue || 'company', D * 0.66) - 0.3, tConf = at(P.confCue || 'confirmed', D * 0.77) - 0.3;
  const n = Math.max(1, Math.min(6, Math.round(+P.count || 5)));   // tiles drawn (max 6 fit the stage)

  K.camera(ctx, t, [{ t: 0, zoom: 1.06, x: 487, y: 600 }, { t: tFive + 0.8, zoom: 1.02, x: 487, y: 680 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  K.world.room(ctx, { t, time: 'night', floorY: 940, window: false, picture: false, lamp: true, plant: false, wall: '#1d2443' });

  // little hidden-screen clip tile
  function tile(x, y, w, h, tt) {
    ctx.save(); roundRect(ctx, x, y, w, h, 10); ctx.clip();
    rr(x, y, w, h, 0, '#2e2c55'); K.glow(ctx, x + w * 0.8, y + h * 0.2, 40, '#ffcf8a', 0.25);
    const cx = x + w / 2, cy = y + h * 0.62, s = h / 300;
    ctx.translate(cx, cy); ctx.scale(s, s);
    rr(-60, 120, 120, 120, 30, '#6f86e0'); rr(-48, 70, 96, 80, 34, '#d9a27c');
    rr(-62, -120, 124, 220, 22, '#151827'); rr(-50, -104, 100, 186, 12, '#0c0e17');
    const tap = Math.sin(tt * 9) > 0.6 ? 6 : 0;
    ctx.save(); ctx.translate(58, 96); ctx.rotate(-2.3 + Math.sin(tt * 3.1) * 0.25); rr(-10, -19 + tap, 120, 38, 19, '#e2ad86'); ctx.restore();
    ctx.restore();
    roundRect(ctx, x, y, w, h, 10); ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 5; ctx.stroke();
  }

  // the five tiles in a row
  const TW = 120, TH = 90, GAP = 18, X0 = 487 - (n * TW + (n - 1) * GAP) / 2, TY = 460;
  const pulse = clamp(1 - Math.abs(t - tFive - 0.3) / 0.4);
  for (let i = 0; i < n; i++) {
    const x = X0 + i * (TW + GAP), k = K.popIn(t, -0.2 + i * 0.05, 0.3);
    const sc = Math.min(1.06, k) * (1 + 0.08 * pulse * (Math.sin(i * 1.7) * 0.5 + 0.5));
    ctx.save(); ctx.translate(x + TW / 2, TY + TH / 2); ctx.scale(sc, sc); ctx.translate(-(x + TW / 2), -(TY + TH / 2));
    tile(x, TY, TW, TH, t + i * 0.5);
    ctx.restore();
    // numbers under the tiles
    const nk = K.popIn(t, tFive + i * 0.1, 0.3);
    if (nk > 0) { ctx.save(); ctx.globalAlpha = clamp(nk); ctx.font = H.font('display', 28); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), x + TW / 2, TY + TH + 26); ctx.restore(); }
  }
  // bracket + pill
  const bk = smooth((t - tFive - 0.5) / 0.4);
  if (bk > 0) {
    ctx.save(); ctx.globalAlpha = bk; ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const y = TY + TH + 50, x0 = X0, x1 = X0 + n * TW + (n - 1) * GAP;
    ctx.beginPath(); ctx.moveTo(x0, y - 10); ctx.lineTo(x0, y); ctx.lineTo(x1, y); ctx.lineTo(x1, y - 10); ctx.moveTo(487, y); ctx.lineTo(487, y + 12); ctx.stroke();
    ctx.restore();
    pill(487, TY + TH + 92, K.popIn(t, tFive + 0.5, 0.4), P.only || `Only ${n} videos`, { size: 32, accent: true });
  }

  // reviewer with magnifier (left)
  const shrug = t > tConf + 0.6;
  const PX = 200, PY = 1040;
  K.drawPerson(ctx, PX, PY, 1.3, { t, pose: shrug ? 'shrug' : 'stand', mood: shrug ? 'neutral' : 'worried', skin: 3, hair: 4, shirt: 4, hairStyle: 'curly', seed: 8, look: 0.6 });
  if (!shrug) {
    // magnifier held up, sweeping over the tiles first, then resting
    const sw = t < tFive + 0.4 ? Math.sin(t * 2.2) : 0;
    const mx = t < tFive + 0.4 ? lerp(X0 + 60, X0 + n * (TW + GAP) - 80, 0.5 + 0.5 * sw) : 310, my = t < tFive + 0.4 ? TY + TH / 2 : 760;
    const k = smooth(clamp((tFive + 0.4 - t) / 0.4));
    const hx = lerp(310, mx, k), hy = lerp(760, my, k);
    ctx.save(); ctx.strokeStyle = '#3a4160'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx + 34, hy + 34); ctx.lineTo(hx + 80, hy + 80); ctx.stroke();
    circle(hx, hy, 46, 'rgba(200,225,255,0.18)'); ctx.lineWidth = 9; ctx.strokeStyle = '#c9d0e2'; ctx.beginPath(); ctx.arc(hx, hy, 46, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  // METHOD sheet (middle)
  const DX = 500, DY = 930;
  const dk = K.popIn(t, tPub - 0.6, 0.45);
  if (dk > 0) {
    ctx.save(); ctx.translate(DX, DY); ctx.scale(Math.min(1.05, dk), Math.min(1.05, dk)); ctx.translate(-DX, -DY);
    K.shadow(ctx, DX, DY, 180, 0.3);
    rr(DX - 90, DY - 230, 180, 230, 12, '#f4f6fb');
    ctx.font = H.font('display', 26); ctx.fillStyle = '#1d2236'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.method || 'METHOD', DX, DY - 200);
    const empty = smooth((t - tPub) / 0.6);
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 1 - empty; rr(DX - 66, DY - 165 + i * 24, 100 + 32 * H.hash(i, 2), 9, 4, '#c6c9d6'); ctx.restore(); }
    if (empty > 0) {
      ctx.save(); ctx.globalAlpha = empty; ctx.font = H.font('display', 110); ctx.fillStyle = ACC; ctx.fillText('?', DX, DY - 90 + (1 - empty) * 20); ctx.restore();
    }
    ctx.restore();
    pill(DX, DY + 40, K.popIn(t, tPub + 0.2, 0.4), P.notPub || 'Not published', { size: 26 });
  }
  // company statement card with an hourglass (right)
  const CX = 750, CY = 930;
  const ck = K.popIn(t, tCo, 0.45);
  if (ck > 0) {
    ctx.save(); ctx.translate(CX, CY); ctx.scale(Math.min(1.05, ck), Math.min(1.05, ck)); ctx.translate(-CX, -CY);
    K.shadow(ctx, CX, CY, 180, 0.3);
    rr(CX - 95, CY - 230, 190, 230, 18, '#1b2142');
    roundRect(ctx, CX - 95, CY - 230, 190, 230, 18); ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.company || 'The company', CX, CY - 198);
    // hourglass, flips slowly
    ctx.save(); ctx.translate(CX, CY - 95); 
    ctx.fillStyle = '#c9d0e2'; ctx.fillRect(-40, -62, 80, 10); ctx.fillRect(-40, 52, 80, 10);
    ctx.fillStyle = rgba('#c9d0e2', 0.25); ctx.beginPath(); ctx.moveTo(-32, -52); ctx.lineTo(32, -52); ctx.lineTo(4, 0); ctx.lineTo(32, 52); ctx.lineTo(-32, 52); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
    const sand = (t % 2.2) / 2.2;
    ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(-26 * (1 - sand), -52 + 46 * sand); ctx.lineTo(26 * (1 - sand), -52 + 46 * sand); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-28 * sand, 52 - 40 * sand); ctx.lineTo(28 * sand, 52 - 40 * sand); ctx.lineTo(30, 52); ctx.lineTo(-30, 52); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.restore();
    pill(CX, CY + 40, K.popIn(t, tConf + 0.15, 0.4), P.notConf || 'Not confirmed', { size: 26 });
  }
}
