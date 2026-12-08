// Scene "court-filing" (full frame, library; promoted 2026-12-08; 1 beat ~10-13 s). Dusk street: a generic newspaper
// building (left, `paper` name as a text pill, blank masthead, no logo) and a generic courthouse (right: steps, columns,
// blank pediment with a balance emblem, no seal). `date` pill (dateCue); a `doc` (LAWSUIT) folder arcs from the
// newspaper's door into the courthouse and a `filed` (FILED) check lands (fileCue); the chatbot robot rolls in between
// them under a "<company>, maker of <bot>" pill (companyCue; `maker` overrides the whole pill); the `court` pill pops
// (courtCue); on trainCue article pages stream from the newspaper's windows into the robot under a `says` / `train`
// claim card; on stampCue a cross `stamp` (NO PERMISSION) lands.
// Fits: "<publisher> sued <AI company> in <court>, alleging its model trained on its work without permission".
// Defaults are generic placeholders ("Newspaper", "DATE", "Court", "Company", "Chatbot", "THE PUBLISHER SAYS"); pass
// the story's names, date and the claim as published (attributed: it is an allegation). Cue params are narration
// words ("word#n" = (n+1)th time) or seconds; without them fractions of the beat. Pills slide to stay inside x 135-840.
// params: paper, date, court, company, bot, maker, doc, filed, says, train, stamp,
//         cues: dateCue, fileCue, companyCue, courtCue, trainCue, stampCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  // kit.drawLabel that slides to stay inside x 135-840 (same width maths as the kit)
  const label = (x, y, k, o) => {
    if (k <= 0 || o.text == null || String(o.text) === '') return;
    const size = o.size || 24;
    ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(o.text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
    x = clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2));
    K.drawLabel(ctx, x, y, k, o);
  };
  const tDate = at(P.dateCue, 0.2) - 0.15;
  const tFile = at(P.fileCue, D * 0.1) - 0.1;
  const tCo = at(P.companyCue, D * 0.14) - 0.1;
  const tCourt = at(P.courtCue, D * 0.42) - 0.2;
  const tTrain = at(P.trainCue, D * 0.68) - 0.25;
  const tStamp = at(P.stampCue, D * 0.88) - 0.1;

  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 740 }, { t: tTrain, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  if (t > tStamp) K.cameraShake(ctx, t, tStamp, 0.3, 7);
  K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
  const GY = 1000;

  // newspaper building (left)
  const BX = 240, BS = 0.74;
  paperHQ(ctx, H, K, BX, GY, BS, { t, lit: 0.85 });
  label(BX + 30, 548, 1, { text: P.paper || 'Newspaper', size: 26, dot: true });

  // courthouse (right)
  const CX = 770;
  courthouse(ctx, H, K, CX, GY, 0.82, ACC);
  const cp = K.popIn(t, tCourt, 0.45);
  if (cp > 0) label(640, 548, Math.min(1.05, cp), { text: P.court || 'Court', size: 26, accent: true });

  // date pill
  const dp = K.popIn(t, tDate, 0.4);
  if (dp > 0) label(487, 452, Math.min(1.05, dp), { text: P.date == null ? 'DATE' : P.date, size: 30, dot: true });

  // folder arcs newspaper -> courthouse
  if (t > tFile) {
    const u = clamp((t - tFile) / 1.0), e = H.easeInOutCubic(u);
    const fx = lerp(BX + 10, CX, e), fy = lerp(GY - 60, GY - 70, e) - Math.sin(e * Math.PI) * 300;
    const sc = u < 1 ? 1 : 1 - 0.5 * smooth((t - tFile - 1.0) / 0.3);
    if (sc > 0.52 || u < 1) folder(ctx, H, fx, fy, 0.9 * sc, (1 - e) * -0.5 + Math.sin(e * 6) * 0.1, P.doc || 'LAWSUIT');
    else folder(ctx, H, CX, GY - 70, 0.45, 0, P.doc || 'LAWSUIT');
  }
  if (t > tFile + 0.95) K.drawStamp(ctx, CX + 20, 770, 0.55, { kind: 'check', text: P.filed || 'FILED', land: clamp((t - tFile - 1.0) / 0.45) });

  // the robot rolls in between them
  const ru = smooth((t - tCo) / 0.8);
  if (t > tCo - 0.1) {
    const RX = lerp(1150, 487, ru), RY = 1010;
    if (t > tTrain) K.glow(ctx, RX, RY - 160, 160, ACC, 0.35 * clamp((t - tTrain) / 0.4) * (t < tStamp ? 1 : 0.4));
    K.drawRobot(ctx, RX, RY, 1.05, { t, state: ru < 1 ? 'idle' : t > tTrain && t < tStamp + 0.2 ? 'working' : t > tStamp ? 'thinking' : 'idle', flip: true, seed: 6 });
    const lp = K.popIn(t, tCo + 0.5, 0.4) * (1 - smooth((t - tTrain) / 0.3));
    if (lp > 0) label(RX, 726, Math.min(1.05, lp), { text: P.maker != null ? P.maker : `${P.company || 'Company'}, maker of ${P.bot || 'Chatbot'}`, size: 26 });
  }

  // pages stream newspaper -> robot
  if (t > tTrain) {
    const GAP = 0.11, L = 0.9, stopAt = tStamp + 0.15;
    const kMax = Math.floor((Math.min(t, stopAt) - tTrain) / GAP);
    for (let k = Math.max(0, kMax - 10); k <= kMax; k++) {
      const s0 = tTrain + k * GAP, age = t - s0;
      if (age < 0 || age > L) continue;
      const c = Math.floor(H.hash(k, 7) * 5), r = Math.floor(H.hash(k, 8) * 4);
      const wx = BX + BS * (-108 + c * 56), wy = GY + BS * (-328 + r * 64) - 30;
      const u = smooth(age / L);
      const px = lerp(wx, 487, u), py = lerp(wy, 850, u) - Math.sin(u * Math.PI) * 130;
      pageCard(ctx, H, px, py, lerp(0.8, 0.35, u), u * 5 + k, age > L - 0.1 ? (L - age) / 0.1 : 1);
    }
  }

  // claim card + stamp
  const kp = K.popIn(t, tTrain, 0.45);
  if (kp > 0) {
    ctx.save(); ctx.translate(487, 640); ctx.scale(Math.min(1.04, kp), Math.min(1.04, kp));
    const W = 640, Hh = 122;
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 24); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.fillText(P.says || 'THE PUBLISHER SAYS', 0, -30);
    const f = H.fitText(ctx, P.train || 'Trained on its articles', 'bold', 36, 24, W - 60); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, 16);
    ctx.restore();
  }
  if (t > tStamp - 0.05) K.drawStamp(ctx, 770, 880, 0.72, { kind: 'cross', text: P.stamp || 'NO PERMISSION', land: clamp((t - tStamp) / 0.45) });
}

function folder(ctx, H, x, y, s, rot, text) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -70, -60, 56, 20, 6); ctx.fillStyle = '#c9a25a'; ctx.fill();
  H.roundRect(ctx, -80, -48, 160, 108, 10); ctx.fillStyle = '#e2bd6e'; ctx.fill();
  ctx.fillStyle = '#f4f1e8'; ctx.fillRect(-64, -40, 128, 14);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 22); ctx.fillStyle = '#3a2a12'; ctx.fillText(text, 0, 14);
  ctx.restore();
}

// Generic courthouse: steps, four columns, blank pediment with a simple balance emblem (no seal, no lettering).
function courthouse(ctx, H, K, x, gy, s, acc) {
  const rr = (x0, y0, w, h, r, c) => { H.roundRect(ctx, x0, y0, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 380);
  rr(-190, -30, 380, 30, 4, '#b9b4c8'); rr(-170, -56, 340, 28, 4, '#cdc8da');
  rr(-160, -330, 320, 278, 4, '#8a86a3');
  for (const cx of [-120, -40, 40, 120]) { rr(cx - 18, -320, 36, 266, 6, '#e6e1ef'); ctx.fillStyle = '#c9c4d6'; ctx.fillRect(cx + 4, -318, 14, 262); }
  rr(-30, -150, 60, 96, 6, '#2a2f45');
  rr(-180, -352, 360, 26, 4, '#d8d3e4');
  ctx.beginPath(); ctx.moveTo(-190, -352); ctx.lineTo(0, -450); ctx.lineTo(190, -352); ctx.closePath(); ctx.fillStyle = '#e6e1ef'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-150, -362); ctx.lineTo(0, -436); ctx.lineTo(150, -362); ctx.closePath(); ctx.fillStyle = '#cdc8da'; ctx.fill();
  ctx.strokeStyle = acc; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -372); ctx.moveTo(-34, -408); ctx.lineTo(34, -408); ctx.moveTo(-14, -372); ctx.lineTo(14, -372); ctx.stroke();
  for (const dx of [-34, 34]) { ctx.beginPath(); ctx.arc(dx, -392, 10, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
}
function strokePts(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }

function pageCard(ctx, H, x, y, s, rot, a) {
  ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, a)); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -26, -32, 52, 64, 4); ctx.fillStyle = '#f2efe6'; ctx.fill();
  ctx.fillStyle = '#2a2f45'; ctx.fillRect(-20, -26, 40, 7);
  ctx.fillStyle = '#b9b4a6';
  for (let r = 0; r < 5; r++) { ctx.fillRect(-20, -13 + r * 8, 17, 4); ctx.fillRect(3, -13 + r * 8, 17, 4); }
  ctx.restore();
}

// Generic newspaper building: classic facade, lit windows, columned entrance, a giant blank folded newspaper on the
// roof (black masthead bar, column rules, photo box: no lettering). Anchor = bottom centre; ~350 x 540 at scale 1.
function paperHQ(ctx, H, K, x, gy, s, o = {}) {
  const t = o.t || 0, lit = o.lit == null ? 0.8 : o.lit;
  const rr = (x0, y0, w, h, r, c) => { H.roundRect(ctx, x0, y0, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 380);
  rr(-160, -380, 320, 380, 10, '#6a6f8f'); ctx.fillStyle = '#5a5e7c'; ctx.fillRect(70, -374, 90, 374);
  rr(-176, -398, 352, 26, 8, '#8f94b3');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const on = H.hash(r * 5 + c, Math.floor(t * 0.5 + r)) < lit;
    rr(-126 + c * 56, -350 + r * 64, 36, 44, 4, on ? 'rgba(255,231,168,0.92)' : '#262a40');
  }
  rr(-72, -92, 144, 92, 6, '#22263a');
  for (const cx of [-58, -20, 20, 58]) rr(cx - 7, -98, 14, 98, 4, '#d2cfe0');
  rr(-88, -110, 176, 16, 5, '#a3a8c6');
  rr(-110, -6, 220, 10, 4, '#8f94b3');
  // sign posts + giant newspaper
  rr(-96, -452, 12, 60, 4, '#3b4260'); rr(84, -452, 12, 60, 4, '#3b4260');
  ctx.save(); ctx.translate(0, -520); ctx.rotate(-0.035);
  rr(-156, -76, 312, 156, 8, '#f2efe6');
  ctx.fillStyle = '#dcd6c6'; ctx.beginPath(); ctx.moveTo(116, -76); ctx.lineTo(156, -76); ctx.lineTo(156, -36); ctx.closePath(); ctx.fill();
  rr(-132, -62, 236, 24, 4, '#2a2f45');
  ctx.fillStyle = '#2a2f45'; ctx.fillRect(-132, -30, 264, 3);
  rr(-132, -20, 96, 70, 4, '#9fb3d6');
  ctx.fillStyle = '#b9b4a6';
  for (let r = 0; r < 7; r++) { ctx.fillRect(-24, -18 + r * 10, 70, 4); ctx.fillRect(56, -18 + r * 10, 74, 4); }
  ctx.restore();
  ctx.restore();
}
