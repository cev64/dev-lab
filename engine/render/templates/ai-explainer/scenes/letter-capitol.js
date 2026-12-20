// Scene "letter-capitol" (full frame, 1 beat, ~8-14 s). Night: on the left a generic cartoon worker types at a small
// desk lamp-lit desk; a sealed envelope (accent seal) lifts off the desk and flies in an arc into a generic domed
// legislature building on the right (no flag, no seal, no real building details), whose windows light up. A top
// "slot" pill changes with the narration: date -> `sent` ("Letter to lawmakers") -> author -> rollout note -> tool name; a
// "Whistleblower" tag pops over the worker; finally a verbatim quote card lands (attributed).
// params: date ("THIS WEEK"), sent ("Letter to lawmakers"), author ("From an insider"), who ("Whistleblower"),
//         rollout ("Says: rushed rollout"), tool ("AI tool"), quote (verbatim; card only when given), quoteBy ("the letter"),
//         cues: dateCue (10%), letterCue (22%), authorCue (40%), rolloutCue (60%), toolCue (75%), quoteCue (85%)
// Fits: whistleblower letters, petitions or complaints sent to a legislature / regulator; "went public" beats.
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const at = (w, d) => { if (typeof w === 'number') return w; if (!w) return d; const [word, n] = String(w).split('#'); const v = info.timeOf(word, n ? +n : 0); return v == null ? d : v; };
  const rr = (x, y, w, h, r, c) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  const tDate = at(P.dateCue, D * 0.1) - 0.15, tLetter = at(P.letterCue, D * 0.22) - 0.2, tAuthor = at(P.authorCue, D * 0.4) - 0.15;
  const tRoll = at(P.rolloutCue, D * 0.6) - 0.2, tTool = at(P.toolCue, D * 0.75) - 0.2, tQuote = at(P.quoteCue, D * 0.85) - 0.25;
  const FLY = 1.5, tLand = tLetter + FLY;

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tLand, zoom: 1.02, x: 487, y: 730 }, { t: D, zoom: 1.06, x: 480, y: 720 }]);
  // sky + stars + ground
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0a0f2e'); g.addColorStop(0.5, '#1a2152'); g.addColorStop(1, '#0b0d1e');
  ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, 2320);
  for (let i = 0; i < 46; i++) { const x = H.hash(i, 1) * 1080, y = 300 + H.hash(i, 2) * 520, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i)); ctx.fillStyle = `rgba(255,255,255,${0.25 * tw})`; ctx.fillRect(x, y, 3, 3); }
  ctx.fillStyle = '#121633'; ctx.fillRect(-200, 1010, 1480, 1200);
  ctx.fillStyle = '#1f2550'; ctx.fillRect(-200, 1010, 1480, 6); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom

  // ---- domed building (generic) ----
  const BX = 700, BB = 1012;
  const lit = K.phase(t, tLand, tLand + 0.6);
  K.glow(ctx, BX, 760, 260, '#a8b8ff', 0.1 + 0.12 * lit);
  K.shadow(ctx, BX, BB + 4, 360);
  const stone = '#d9deee', stoneS = '#b4bcd6';
  rr(BX - 190, BB - 26, 380, 26, 4, stoneS);                    // steps
  rr(BX - 170, BB - 170, 340, 144, 4, stone);                    // base
  rr(BX - 180, BB - 186, 360, 20, 4, stoneS);                    // cornice
  for (let i = 0; i < 7; i++) { const x = BX - 150 + i * 50; rr(x - 9, BB - 166, 18, 138, 4, '#eef1fa'); }
  // pediment
  ctx.fillStyle = stone; ctx.beginPath(); ctx.moveTo(BX - 120, BB - 186); ctx.lineTo(BX, BB - 236); ctx.lineTo(BX + 120, BB - 186); ctx.closePath(); ctx.fill();
  // drum + dome + lantern
  rr(BX - 95, BB - 300, 190, 70, 6, stone);
  for (let i = 0; i < 5; i++) rr(BX - 78 + i * 36, BB - 290, 16, 50, 6, H.mixHex('#39406e', '#ffe7a8', lit * 0.85));
  ctx.fillStyle = '#eef1fa'; ctx.beginPath(); ctx.ellipse(BX, BB - 300, 112, 112, 0, Math.PI, TAU); ctx.fill();
  ctx.fillStyle = stoneS; ctx.beginPath(); ctx.ellipse(BX + 40, BB - 300, 60, 108, 0, Math.PI * 1.5, TAU); ctx.fill();
  rr(BX - 16, BB - 442, 32, 42, 6, stone); ctx.fillStyle = stone; ctx.beginPath(); ctx.arc(BX, BB - 446, 14, 0, TAU); ctx.fill();
  // door glows when the letter lands
  rr(BX - 26, BB - 100, 52, 74, 6, H.mixHex('#2a2f55', '#ffe7a8', lit));
  if (lit > 0 && lit < 1) { ctx.strokeStyle = rgba(ACC, 1 - lit); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(BX, BB - 64, 40 + 90 * lit, 0, TAU); ctx.stroke(); }

  // ---- worker at a desk (left) ----
  const PX = 245, PY = 1030;
  const spot = K.phase(t, tAuthor, tAuthor + 0.5);
  if (spot > 0) { ctx.save(); ctx.globalAlpha = 0.18 * spot; ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.moveTo(PX - 30, 360); ctx.lineTo(PX + 30, 360); ctx.lineTo(PX + 170, 1030); ctx.lineTo(PX - 170, 1030); ctx.closePath(); ctx.fill(); ctx.restore(); }
  const sent = t > tLetter;
  K.drawPerson(ctx, PX, PY, 1.4, { t, pose: sent && t < tAuthor + 0.3 ? 'sit' : 'sit-laptop', typing: sent ? (t > tAuthor + 0.3 ? 1 : 0) : 2, mood: t > tQuote ? 'worried' : 'neutral', look: sent && t < tLand + 0.4 ? 0.9 : 0.1, skin: 2, hair: 1, hairStyle: 'short', shirt: 3, seed: 5 });
  rr(90, 925, 330, 22, 8, '#4a3f66'); rr(104, 945, 302, 70, 6, '#372f52');
  K.drawLaptop(ctx, PX, 925, 0.7, { t, screen: 'blank', typing: sent ? 0 : 2 });
  // desk lamp
  ctx.strokeStyle = '#2a2540'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(385, 925); ctx.lineTo(375, 860); ctx.lineTo(345, 840); ctx.stroke();
  rr(325, 828, 44, 22, 8, '#2a2540'); K.glow(ctx, 345, 860, 70, '#ffe7a8', 0.25);

  // ---- envelope: sits on the desk, lifts and flies into the building ----
  const env = (x, y, s, rot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    rr(-48, -32, 96, 64, 6, '#f4f1e6');
    ctx.strokeStyle = '#c9c2a8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-46, -30); ctx.lineTo(0, 4); ctx.lineTo(46, -30); ctx.stroke();
    ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(0, 4, 10, 0, TAU); ctx.fill();
    ctx.restore();
  };
  const fk = clamp((t - tLetter) / FLY);
  const path = K.bezier(130 + 40, 905, 300, 520, 560, 480, BX, BB - 70, 40);
  if (fk <= 0) env(150, 905, 0.8, -0.05);
  else if (fk < 1) {
    const e = H.easeInOutCubic(fk);
    ctx.save(); ctx.strokeStyle = rgba(ACC, 0.35); ctx.lineWidth = 4; ctx.setLineDash([6, 12]);
    K.pathDraw(ctx, path.slice(Math.floor(Math.max(0, e - 0.35) * 40)), 1 * (e > 0 ? 1 : 0)); ctx.restore();
    const p = K.pathPoint(path, e);
    env(p[0], p[1], lerp(0.8, 1.15, Math.sin(Math.PI * e)) * lerp(1, 0.6, Math.max(0, e - 0.8) * 5), Math.sin(e * 6) * 0.25);
  }

  // ---- tags over the worker ----
  const wk = K.popIn(t, tAuthor + 0.1, 0.4);
  if (wk > 0) K.drawLabel(ctx, PX, 690 + K.bob(t, 3, 1.4, 0), Math.min(1.05, wk), { text: String(P.who || 'Whistleblower'), size: 28, accent: true });

  // ---- top slot: one pill at a time ----
  const slots = [
    [tDate, String(P.date || 'THIS WEEK'), false],
    [tLand, String(P.sent || 'Letter to lawmakers'), true],
    [tAuthor + 0.6, String(P.author || 'From an insider'), false],
    [tRoll, String(P.rollout || 'Says: rushed rollout'), false],
    [tTool, String(P.tool || 'AI tool'), true],
  ];
  let cur = -1; slots.forEach(([s], i) => { if (t >= s) cur = i; });
  if (cur >= 0 && t < tQuote) {
    const [s, txt, acc] = slots[cur];
    const k = K.popIn(t, s, 0.4);
    K.drawLabel(ctx, 487, 520, Math.min(1.05, k), { text: txt, size: 32, dot: !acc, accent: acc });
    if (cur === 3) { // fast-forward chevrons under the rollout note
      for (let i = 0; i < 3; i++) { const a = 0.3 + 0.7 * clamp(Math.sin(t * 8 - i * 0.9)); ctx.fillStyle = rgba(ACC, a * k); const x = 440 + i * 34; ctx.beginPath(); ctx.moveTo(x, 545); ctx.lineTo(x + 26, 565); ctx.lineTo(x, 585); ctx.closePath(); ctx.fill(); }
    }
  }
  // ---- quote card ----
  const qk = K.popIn(t, tQuote, 0.45);
  if (qk > 0 && P.quote) {
    ctx.fillStyle = `rgba(6,7,16,${0.35 * clamp(qk)})`; ctx.fillRect(-200, -200, 1480, 2320);
    ctx.save(); ctx.translate(487, 600); const s = Math.min(1.05, qk); ctx.scale(s, s);
    const W = 760, HH = 190;
    rr(-W / 2, -HH / 2, W, HH, 28, 'rgba(10,12,26,0.95)'); ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.85); roundRect(ctx, -W / 2, -HH / 2, W, HH, 28); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const f = H.fitText(ctx, '“' + P.quote + '”', 'display', 52, 30, W - 60); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, -18);
    ctx.font = H.font('ui', 26); ctx.fillStyle = ACC; ctx.fillText('— ' + String(P.quoteBy || 'the letter'), 0, 50);
    ctx.restore();
  }
  ctx.restore();
}
