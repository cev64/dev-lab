// Scene "bank-desk" (full frame, one beat). "Forged / unauthorised orders drain an account": a night bank hall
// (columns, optional festive bulbs). Order sheets (`sheet`, red = forged) drop into the counter tray one after another;
// a generic cartoon clerk stamps them; a glass tank labelled `tank` (one account) drains as coins (`symbol`) pour down
// a chute. On lossCue a big red `amount` line + `lossLabel` pill; on usdCue the pill gives way to an accent `usd` pill
// (e.g. a converted figure) + a small `usdSource` line. Ends settled (tank low, amount card held).
// First used 2026-12-27 ("payment-hack": attackers sent fraudulent transfer orders through a payment system).
// Company names appear only as TEXT; the clerk is a generic kit cartoon.
// params (all optional): tank ("One company"), amount ("$ MILLIONS"), lossLabel ("lost by one company"), usd
//   ("≈ AMOUNT in US dollars"), usdSource ("Source estimate"), symbol (coin + sheet glyph, "$"), sheet ("TRANSFER
//   ORDER"), forged (true: red sheets), lights (false: festive bulbs along the ceiling), cues lossCue, usdCue.
//   "" hides a pill / line. Defaults are generic placeholders: pass the story's names and published figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else 30 % / 70 % of the scene.
// fit (0.86): uniform scale of everything after the hall background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-27).
// Helpers worth reusing: orderSheet (a small order / form sheet with a currency glyph), bulbs (a string of lights),
//   tank (a glass account tank with a coin level).
// Fits: payment fraud, forged instructions, a hacked payment system, an account drained, losses from a breach.
const RED = '#ff5e5e';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, easeOutCubic } = H, ACC = info.accent;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const pick = (v, d) => (v == null ? d : String(v));
  const FIT = P.fit == null ? 0.86 : +P.fit;
  const sym = pick(P.symbol, '$'), red = P.forged !== false, sheetTitle = pick(P.sheet, 'TRANSFER ORDER');
  const tLoss = at(P.lossCue, D * 0.3) - 0.2, tUsd = at(P.usdCue, D * 0.7) - 0.3;
  const amount = pick(P.amount, '$ MILLIONS'), lossLabel = pick(P.lossLabel, 'lost by one company');
  const usd = pick(P.usd, '≈ AMOUNT in US dollars'), usdSource = pick(P.usdSource, 'Source estimate');
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
  // hall: wall, columns, floor
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#141a38'); g.addColorStop(0.55, '#232b52'); g.addColorStop(1, '#0b0e20');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 5; i++) { const cx = 60 + i * 240; ctx.fillStyle = '#2f3863'; ctx.fillRect(cx - 34, 300, 68, 700); ctx.fillStyle = '#273057'; ctx.fillRect(cx + 10, 300, 24, 700); ctx.fillStyle = '#3a4475'; ctx.fillRect(cx - 46, 290, 92, 24); ctx.fillRect(cx - 46, 990, 92, 20); }
  ctx.fillStyle = '#1a1f3d'; ctx.fillRect(0, 1005, 1080, 915);
  if (P.lights === true) bulbs(ctx, H, t, 40, 330, 1040, 330, 22, 22);
  if (FIT !== 1) { ctx.translate(487, 1030); ctx.scale(FIT, FIT); ctx.translate(-487, -1030); }
  // the account tank (left)
  const TX = 110, TY = 700, TW = 180, TH = 240;
  const level = 0.92 - 0.72 * H.smooth(clamp((t - 0.2) / Math.max(1, D - 1.0)));
  tank(ctx, H, TX, TY, TW, TH, level);
  const tankLabel = pick(P.tank, 'One company');
  if (tankLabel) { const ft = H.fitText(ctx, tankLabel, 'ui', 24, 24, 250); K.drawLabel(ctx, TX + TW / 2, TY + TH + 56, 1, { text: ft.text, size: 24 }); }
  // chute from the tank bottom to the right, coins sliding out
  ctx.fillStyle = '#3a4475'; ctx.fillRect(TX + TW - 20, TY + TH - 40, 80, 26);
  for (let k = Math.floor((t - 1.0) / 0.16) - 1; k <= Math.floor(t / 0.16); k++) {
    const u = (t - k * 0.16) / 1.0; if (u < 0 || u > 1) continue;
    ctx.save(); ctx.globalAlpha = 1 - u * u; K.drawCoin(ctx, TX + TW + 50 + u * 90, TY + TH + 10 + u * u * 90, 0.6, { spin: t * 9 + k, shadow: false, symbol: sym }); ctx.restore();
  }
  // counter + clerk (right)
  const CX = 640;
  K.drawPerson(ctx, CX + 60, 990, 1.15, { t, pose: 'stand', mood: t > tLoss + 0.5 ? 'worried' : 'neutral', shirt: 1, skin: 2, hair: 1, hairStyle: 'bun', seed: 4, look: -0.4 });
  ctx.fillStyle = '#6b4a33'; H.roundRect(ctx, CX - 260, 870, 520, 40, 8); ctx.fill();
  ctx.fillStyle = '#4f3524'; ctx.fillRect(CX - 250, 910, 500, 100);
  // tray + falling order sheets
  ctx.fillStyle = '#2a2f45'; H.roundRect(ctx, CX - 210, 846, 150, 26, 6); ctx.fill();
  const GAP = 0.55;
  let stacked = 0;
  for (let k = 0; k <= Math.floor((t + 0.8) / GAP); k++) {
    const t0 = k * GAP - 0.8, u = (t - t0) / 0.6;
    if (u >= 1) { stacked++; continue; }
    if (u < 0) continue;
    const e = easeOutCubic(u); orderSheet(ctx, H, 1010 - e * 505, 845 - e * 9 - Math.sin(u * Math.PI) * 30, 0.9, Math.sin(k * 2 + u * 4) * 0.3 * (1 - u), { red, symbol: sym, title: sheetTitle });
  }
  for (let i = 0; i < Math.min(6, stacked); i++) orderSheet(ctx, H, CX - 135, 836 - i * 5, 0.9, 0.04 * Math.sin(i * 3), { red, symbol: sym, title: sheetTitle });
  // stamp thump
  const thump = Math.max(0, Math.sin((t / GAP) * Math.PI * 2));
  ctx.fillStyle = '#9a6a46'; ctx.fillRect(CX - 150, 762 + thump * 50, 30, 40); ctx.fillStyle = '#2a2f45'; ctx.fillRect(CX - 165, 800 + thump * 50, 60, 16);
  // the amount
  const ap = K.popIn(t, tLoss, 0.45);
  if (ap > 0 && amount) {
    ctx.save(); ctx.translate(487, 640); ctx.scale(ap, ap);
    const ft = H.fitText(ctx, amount, 'display', 104, 56, 640);
    ctx.font = ft.font; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = 'rgba(6,7,14,0.85)'; ctx.strokeText(ft.text, 0, 0);
    ctx.fillStyle = RED; ctx.fillText(ft.text, 0, 0); ctx.restore();
  }
  if (ap > 0 && lossLabel) {
    const sw = usd ? clamp((t - tUsd) / 0.3) : 0;
    if (sw < 1) { ctx.save(); ctx.globalAlpha = 1 - sw; K.drawLabel(ctx, 487, 700, Math.min(1.05, ap), { text: lossLabel, size: 28 }); ctx.restore(); }
  }
  const up = usd ? K.popIn(t, tUsd, 0.45) : 0;
  if (up > 0) {
    K.drawLabel(ctx, 487, 700, Math.min(1.05, up), { text: usd, size: 26, accent: true });
    if (usdSource) { ctx.save(); ctx.globalAlpha = clamp((t - tUsd - 0.2) / 0.3); ctx.font = H.font('ui', 24); ctx.fillStyle = '#c9d1ea'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(usdSource, 487, 744); ctx.restore(); }
  }
  ctx.restore();
}

// a glass account tank (top-left x, y, size w x h) filled with stacked coins to `level` 0..1
function tank(ctx, H, TX, TY, TW, TH, level) {
  H.roundRect(ctx, TX, TY, TW, TH, 18); ctx.fillStyle = 'rgba(160,190,255,0.10)'; ctx.fill();
  ctx.save(); H.roundRect(ctx, TX, TY, TW, TH, 18); ctx.clip();
  const ly = TY + TH * (1 - level);
  ctx.fillStyle = '#c99a2e'; ctx.fillRect(TX, ly, TW, TH);
  for (let r = 0; r < 12; r++) for (let c = 0; c < 5; c++) { const cy = ly + 10 + r * 28, cx = TX + 18 + c * 38 + (r % 2) * 16; if (cy < TY + TH) { ctx.beginPath(); ctx.ellipse(cx, cy, 16, 8, 0, 0, Math.PI * 2); ctx.fillStyle = '#ffd34a'; ctx.fill(); } }
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(200,215,255,0.55)'; H.roundRect(ctx, TX, TY, TW, TH, 18); ctx.stroke();
}
// an order sheet (centre anchored, ~112x74 at s = 1); o.red tints it as forged / unauthorised; o.title, o.symbol
function orderSheet(ctx, H, x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; H.roundRect(ctx, -52, -34, 110, 74, 8); ctx.fill();
  H.roundRect(ctx, -56, -38, 112, 74, 8); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.save(); H.roundRect(ctx, -56, -38, 112, 74, 8); ctx.clip(); ctx.fillStyle = o.red ? '#ff6b5e' : '#3b4672'; ctx.fillRect(-56, -38, 112, 20); ctx.restore();
  ctx.font = H.font('ui', 12); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.title == null ? 'TRANSFER ORDER' : o.title, 0, -27);
  ctx.font = H.font('display', 28); ctx.fillStyle = o.red ? '#d6453a' : '#3b4672'; ctx.textAlign = 'left'; ctx.fillText(o.symbol || '$', -44, 8);
  ctx.fillStyle = '#b9c1d6'; ctx.fillRect(-16, -6, 58, 6); ctx.fillRect(-16, 8, 44, 6); ctx.fillRect(-16, 22, 52, 6);
  ctx.restore();
}
// a string of festive bulbs hanging between two points
function bulbs(ctx, H, t, x0, y0, x1, y1, sag = 40, n = 12) {
  ctx.save(); ctx.strokeStyle = '#1a1d2e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.stroke();
  const cols = ['#ff5e5e', '#ffd34a', '#5ee08a', '#5ec8ff'];
  for (let i = 1; i < n; i++) {
    const u = i / n, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1;
    const y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * ((y0 + y1) / 2 + sag * 2) + u * u * y1;
    const on = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7), c = cols[i % 4];
    H.glow(ctx, x, y + 9, 22, c, 0.35 * on);
    ctx.beginPath(); ctx.ellipse(x, y + 9, 6, 9, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.globalAlpha = 0.6 + 0.4 * on; ctx.fill(); ctx.globalAlpha = 1;
  }
  ctx.restore();
}
