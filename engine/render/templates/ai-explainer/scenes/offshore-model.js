// Scene "offshore-model" (full frame, 1 beat ~11-15 s). Abstract night map (no real coastlines or borders): a "home"
// island on the left with a photo-archive building, a sea, and a land mass "abroad" on the right with a data center.
// On suedCue a dashed red line + `sued` chip links the `owner` and `company` pills; on photosCue generic picture
// cards arc across the sea into the data center; on trainCue it lights up, an `abroad` pill pops and a model robot
// (`model` pill) rises beside it; on claimCue an attributed `claim` card drops; on homeCue a dashed download line
// draws back to a laptop on the home island and a `fileLabel` file rides it. Ends settled. First used 2026-12-11
// (a UK appeal over a model trained abroad). Fits: "trained abroad, used here", import / jurisdiction / offshoring.
// params (defaults): home ("Home country"), abroad ("Trained abroad"), owner ("Rights-holder"), company
//   ("AI company"), model ("Model"), claim ("Owner argued: importing it infringed"; "" = none; keep it attributed),
//   sued ("SUED"; "" = no link), fileLabel ("MODEL"); cues suedCue, photosCue, trainCue, claimCue, homeCue:
//   narration words ("word#n" = (n+1)th time) or scene seconds; else fractions 0.12 / 0.5 / 0.62 / 0.76 / 0.82.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const tSued = at(P.suedCue, D * 0.12) - 0.2;
  const tPhotos = at(P.photosCue, D * 0.5) - 0.6;
  const tTrain = at(P.trainCue, D * 0.62) - 0.3;
  const tClaim = at(P.claimCue, D * 0.76) - 0.25;
  const tHome = at(P.homeCue, D * 0.82) - 0.2;
  const sued = P.sued == null ? 'SUED' : String(P.sued), claim = P.claim == null ? 'Owner argued: importing it infringed' : String(P.claim);

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
  // night sky + sea
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#0b1330'); g.addColorStop(0.5, '#142a52'); g.addColorStop(1, '#0a1226');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 40; i++) {
    const sx = H.hash(i, 1) * 1080, sy = 160 + H.hash(i, 2) * 420, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i));
    ctx.fillStyle = rgba('#ffffff', 0.25 * tw); ctx.fillRect(sx, sy, 3, 3);
  }
  // sea band with waves
  ctx.fillStyle = '#123e6e'; ctx.fillRect(0, 760, 1080, 1160);
  ctx.strokeStyle = 'rgba(160,210,255,0.18)'; ctx.lineWidth = 3;
  for (let r = 0; r < 8; r++) {
    const y = 800 + r * 50; ctx.beginPath();
    for (let x = 0; x <= 1080; x += 20) { const yy = y + Math.sin(x * 0.025 + t * 1.6 + r) * 5; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
    ctx.stroke();
  }
  // home island (left) and land abroad (right): blobby shapes, not real coastlines
  blob(ctx, 230, 940, 230, 120, '#2f6b4a', '#255a3d');
  blob(ctx, 830, 930, 260, 130, '#6b5a3a', '#594a2f');

  // home: photo archive building (a low gallery with picture frames)
  const ax = 200, ay = 960;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(ax, ay + 6, 150, 18, 0, 0, Math.PI * 2); ctx.fill();
  roundRect(ctx, ax - 130, ay - 170, 260, 170, 12); ctx.fillStyle = '#d8d2c4'; ctx.fill();
  roundRect(ctx, ax - 145, ay - 190, 290, 30, 10); ctx.fillStyle = '#efe9db'; ctx.fill();
  for (let i = 0; i < 3; i++) photo(ctx, H, ax - 82 + i * 82, ay - 100, 66, 0, i);
  K.drawLabel(ctx, ax, ay - 205, Math.min(1, K.popIn(t, 0.05, 0.4)), { text: P.owner || 'Rights-holder', size: 26 });
  K.drawLabel(ctx, 175, 1105, 1, { text: P.home || 'Home country', size: 30, dot: true, accent: true });

  // abroad: data center + model robot
  const lit = smooth(clamp((t - tTrain) / 0.8));
  K.drawDataCenter(ctx, 820, 965, 0.8, { t, activity: 0.2 + 0.8 * lit });
  K.drawLabel(ctx, 820, 760, Math.min(1, K.popIn(t, 0.25, 0.4)), { text: P.company || 'AI company', size: 26 });
  const rise = smooth(clamp((t - tTrain - 0.3) / 0.8));
  if (rise > 0) {
    ctx.save(); ctx.globalAlpha = rise;
    K.drawRobot(ctx, 690, 1000 - 20 * (1 - rise), 0.75, { t, state: 'happy', seed: 4 });
    ctx.restore();
    K.drawLabel(ctx, 690, 815, Math.min(1, rise), { text: P.model || 'Model', size: 24 });
  }
  const ab = K.popIn(t, tTrain, 0.45);
  if (ab > 0) K.drawLabel(ctx, 780, 1105, Math.min(1.05, ab), { text: P.abroad || 'Trained abroad', size: 28, dot: true });

  // photos arc across the sea into the data center (stream of 7)
  for (let i = 0; i < 7; i++) {
    const u = (t - tPhotos - i * 0.28) / 1.3;
    if (u <= 0 || u >= 1) continue;
    const e = H.easeInOutCubic(u);
    const x = lerp(ax, 800, e), y = lerp(ay - 120, 880, e) - Math.sin(e * Math.PI) * 230;
    ctx.save(); ctx.globalAlpha = u < 0.85 ? 1 : (1 - u) / 0.15; photo(ctx, H, x, y, 70, (e - 0.5) * 0.6, i); ctx.restore();
  }

  // download line back home + model file riding it, laptop on the island
  const dl = clamp((t - tHome) / 1.4);
  if (t > tHome - 0.3) K.drawLaptop(ctx, 330, 1000, 0.55, { t, screen: dl >= 1 ? 'code' : 'blank' });
  if (dl > 0) {
    const pts = []; for (let i = 0; i <= 30; i++) { const e = i / 30; pts.push([lerp(690, 340, e), lerp(870, 930, e) - Math.sin(e * Math.PI) * 140]); }
    ctx.save(); ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round';
    K.pathDraw(ctx, pts, dl); ctx.restore();
    const [fx, fy] = K.pathPoint(pts, H.easeInOutCubic(dl));
    fileIcon(ctx, H, fx, fy - 10, ACC, P.fileLabel || 'MODEL');
  }

  // claim card (attributed)
  const ck = K.popIn(t, tClaim, 0.5);
  if (ck > 0 && claim) {
    ctx.save(); ctx.translate(487, 560); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck));
    const txt = claim;
    ctx.font = H.font('bold', 34); const lines = H.wrap(ctx, txt, 'bold', 34, 700);
    const w = 760, h = 40 + lines.length * 44;
    roundRect(ctx, -w / 2, -h / 2, w, h, 18); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill();
    ctx.strokeStyle = ACC; ctx.lineWidth = 3; roundRect(ctx, -w / 2, -h / 2, w, h, 18); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('bold', 34);
    lines.forEach((ln, j) => ctx.fillText(ln, 0, (j - (lines.length - 1) / 2) * 44));
    ctx.restore();
  }
  // "sued" link: a line from the owner's pill to the company's pill with a SUED chip (fades once the claim is up)
  const su = smooth(clamp((t - tSued) / 0.6)) * (1 - 0.7 * smooth(clamp((t - tClaim) / 0.4)));
  if (su > 0 && sued) {
    ctx.save(); ctx.globalAlpha = su; ctx.strokeStyle = '#e5484d'; ctx.lineWidth = 5; ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.moveTo(320, 735); ctx.quadraticCurveTo(500, 650, 690, 715); ctx.stroke(); ctx.setLineDash([]);
    const ck2 = Math.min(1.05, K.popIn(t, tSued + 0.2, 0.4));
    ctx.translate(505, 690); ctx.scale(ck2, ck2); roundRect(ctx, -70, -26, 140, 52, 26); ctx.fillStyle = '#e5484d'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; H.fitText(ctx, sued, 'display', 28, 18, 120); ctx.fillText(sued, 0, 2);
    ctx.restore();
  }
  ctx.restore();
}

function blob(ctx, x, y, rx, ry, c1, c2) {
  ctx.save(); ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(x + 6, y + 14, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = c1; ctx.beginPath();
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2, r = 1 + 0.07 * Math.sin(a * 3 + x) + 0.05 * Math.cos(a * 5); const px = x + Math.cos(a) * rx * r, py = y + Math.sin(a) * ry * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function photo(ctx, H, x, y, w, rot, seed) {
  const h = w * 0.78;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 5); ctx.fillStyle = '#f4f1ea'; ctx.fill();
  const iw = w - 10, ih = h - 10, skies = ['#7fb3e6', '#f2a65a', '#9fd3c7', '#c3a6e8'];
  ctx.fillStyle = skies[seed % 4]; ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
  ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(iw * 0.22, -ih * 0.18, ih * 0.14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3f6b4f'; ctx.beginPath(); ctx.moveTo(-iw / 2, ih / 2); ctx.lineTo(-iw * 0.15, -ih * 0.1); ctx.lineTo(iw * 0.1, ih * 0.2);
  ctx.lineTo(iw * 0.3, 0); ctx.lineTo(iw / 2, ih / 2); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function fileIcon(ctx, H, x, y, acc, text) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-34, -44); ctx.lineTo(16, -44); ctx.lineTo(34, -26); ctx.lineTo(34, 44); ctx.lineTo(-34, 44); ctx.closePath();
  ctx.fillStyle = '#eef2ff'; ctx.fill();
  ctx.fillStyle = acc; ctx.fillRect(-34, 8, 68, 22);
  ctx.fillStyle = '#10142a'; ctx.font = H.font('display', 14); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 20);
  ctx.fillStyle = '#9aa4c4'; for (let i = 0; i < 3; i++) ctx.fillRect(-22, -30 + i * 11, i === 2 ? 26 : 44, 5);
  ctx.restore();
}
