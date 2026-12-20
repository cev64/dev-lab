// Scene "pay-towers" (full frame; one mode per beat; first used 2026-12-20 for a lab's UK pay explainer).
// Generic office towers (names as plain-text pills, no logos), cartoon passers-by.
// Fits: "company A's average pay vs company B's", "pay doubled", talent-war / new-office / hiring beats.
// Cue params are narration words ("word#n" = (n+1)th time spoken) or seconds; without them, fractions of the beat.
// modes (params.mode):
//   compare  dusk street: two towers, each with a roof pay meter (tube) on one shared scale (values parsed from the
//            text, e.g. "$1.2m", "$560k"). A's meter sits at aFrom, climbs to aTo on aCue with an `double` pill;
//            then B's meter shoots up to bTo on bValCue (B's tower lights up on bCue). `note` pill at the bottom.
//            params: a ("Company A"), b ("Company B"), aFrom ("$400k"), aFromLabel ("Before"), aTo ("$800k"), aToLabel,
//            bTo ("$1.5m"), bLabel, note ("Average per staff"), double ("Almost double", '' hides),
//            cues: fromCue, aCue, bCue, bValCue. Pass the story's published figures (the defaults are placeholders).
//   office   (alias `london`) day street: a new office tower behind a hoarding (`office` / `room` text) with a crane; generic
//            researchers walk in from the left; a hanging `banner` lands (bannerCue), a `research` pill with a flask
//            (researchCue), the hoarding sign lights (officeCue).   params: banner ("TALENT WAR"), research ("Most new
//            staff: research"), office ("New office"), room ("Room for more staff")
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
  const val = (s) => { const m = String(s).replace(/,/g, '').match(/([\d.]+)\s*([kmbt]?)/i); if (!m) return 0; const mul = { k: 1e3, m: 1e6, b: 1e9, t: 1e12 }[m[2].toLowerCase()] || 1; return parseFloat(m[1]) * mul; };
  const mode = P.mode || 'compare';
  ctx.save();

  if (mode === 'compare') {
    const fromAt = cue(P.fromCue, D * 0.1), aAt = cue(P.aCue, D * 0.05), bAt = cue(P.bCue, D * 0.5), bValAt = cue(P.bValCue, D * 0.65);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
    const city = K.world.city(ctx, { t, time: 'dusk' }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const gy = city.groundY || 1000;
    const vFrom = val(P.aFrom || '$400k'), vA = val(P.aTo || '$800k'), vB = val(P.bTo || '$1.5m');
    const vmax = Math.max(vA, vB, vFrom) * 1.0;
    const MB = 790, MT = 570, MH = MB - MT;
    const towers = [
      { x: 275, name: P.a || 'Company A', col: '#4f6ea8', lit: 0.55 },
      { x: 700, name: P.b || 'Company B', col: '#6a5aa0', lit: lerp(0.35, 0.8, K.phase(t, bAt, bAt + 0.8)) },
    ];
    // walkers on the pavement (behind nothing; small)
    for (let i = 0; i < 3; i++) {
      const x = ((t * 55 + i * 360) % 1200) - 60;
      K.drawPerson(ctx, x, 1040, 0.62, { t, walk: t + i, pose: i === 1 ? 'phone' : 'stand', shirt: i + 1, skin: i * 2 % 5, seed: 40 + i, mood: 'neutral' });
    }
    towers.forEach((tw, i) => {
      K.drawBuilding(ctx, tw.x, gy + 12, 0.95, { t, color: tw.col, floors: 4, lit: tw.lit });
      // name plate on the facade
      ctx.font = K.font.ui(26);
      const w = ctx.measureText(tw.name).width + 40;
      roundRect(ctx, tw.x - w / 2, 868, w, 46, 23); ctx.fillStyle = 'rgba(10,12,22,0.88)'; ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(tw.name, tw.x, 892);
      // roof meter
      const mx = tw.x;
      roundRect(ctx, mx - 52, MB - 6, 104, 22, 8); ctx.fillStyle = 'rgba(8,10,22,0.9)'; ctx.fill(); // meter socket on the roof
      let v;
      if (i === 0) {
        const s0 = K.phase(t, 0, 0.6, H.easeOutCubic);
        const up = K.phase(t, aAt + 0.3, aAt + 2.0, H.easeInOutCubic);
        v = lerp(vFrom * s0, vA, up);
      } else {
        v = vB * K.phase(t, bValAt - 0.4, bValAt + 1.2, H.easeInOutCubic);
      }
      const fh = MH * clamp(v / vmax);
      if (fh > 2) {
        roundRect(ctx, mx - 34, MB - fh, 68, fh, Math.min(34, fh / 2)); ctx.fillStyle = i === 0 ? ACC : '#8fb4ff'; ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.25)'; roundRect(ctx, mx - 24, MB - fh + 10, 10, Math.max(0, fh - 20), 5); ctx.fill();
      }
      // value labels
      const lab = (y, text, sub, alpha, accent) => {
        if (alpha <= 0) return;
        ctx.save(); ctx.globalAlpha = alpha;
        ctx.font = K.font.display(50); ctx.fillStyle = accent ? ACC : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(text, mx, y);
        if (sub) { ctx.font = K.font.ui(22); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(sub, mx, y + 40); }
        ctx.restore();
      };
      if (i === 0) {
        // old value marker stays as a dashed tick
        if (t > aAt + 1.2) {
          const oy = MB - MH * (vFrom / vmax);
          ctx.save(); ctx.setLineDash([8, 6]); ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(mx - 60, oy); ctx.lineTo(mx + 60, oy); ctx.stroke(); ctx.restore();
          ctx.font = K.font.ui(24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.save(); roundRect(ctx, mx + 62, oy - 20, 178, 40, 20); ctx.fillStyle = 'rgba(10,12,22,0.88)'; ctx.fill(); ctx.restore();
          ctx.fillStyle = '#ffffff'; ctx.fillText(`${P.aFromLabel || 'Before'}: ${P.aFrom || '$400k'}`, mx + 74, oy + 1);
        }
        const showA = K.phase(t, aAt + 1.6, aAt + 2.1);
        lab(MB - fh - 64, t < aAt + 1.6 ? String(P.aFrom || '$400k') : String(P.aTo || '$800k'), t < aAt + 1.6 ? String(P.aFromLabel || '') : String(P.aToLabel || ''), t < aAt + 1.6 ? K.phase(t, 0, 0.3) : showA, t >= aAt + 1.6);
        if (P.double !== '') K.drawLabel(ctx, mx + 160, 690, K.popIn(t, aAt + 1.8, 0.4), { text: String(P.double || 'Almost double'), size: 26, accent: true });
      } else {
        lab(MB - fh - 64, String(P.bTo || '$1.5m'), String(P.bLabel || ''), K.phase(t, bValAt + 0.6, bValAt + 1.1), false);
      }
    });
    K.drawLabel(ctx, 487, 1062, K.popIn(t, 0.3, 0.4), { text: String(P.note || 'Average per staff'), size: 24 });
  }

  else { // office (alias london)
    const bannerAt = cue(P.bannerCue, D * 0.2), resAt = cue(P.researchCue, D * 0.45), offAt = cue(P.officeCue, D * 0.7);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 500, y: 735 }]);
    const city = K.world.city(ctx, { t, time: 'day' }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const gy = city.groundY || 1000;
    // crane behind
    const CXr = 900;
    ctx.fillStyle = '#e0b84a';
    for (let y = gy; y > 470; y -= 40) { ctx.fillRect(CXr - 14, y - 40, 6, 40); ctx.fillRect(CXr + 8, y - 40, 6, 40); ctx.save(); ctx.strokeStyle = '#e0b84a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(CXr - 11, y); ctx.lineTo(CXr + 11, y - 40); ctx.stroke(); ctx.restore(); }
    const jib = Math.sin(t * 0.35) * 0.06;
    ctx.save(); ctx.translate(CXr, 470); ctx.rotate(jib);
    ctx.fillRect(-360, -8, 460, 14); ctx.fillStyle = '#a3842f'; ctx.fillRect(60, -2, 40, 30);
    const hx = -250 + Math.sin(t * 0.7) * 30; ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, 6); ctx.lineTo(hx, 120); ctx.stroke();
    roundRect(ctx, hx - 40, 120, 80, 22, 4); ctx.fillStyle = '#8b6b4a'; ctx.fill();
    ctx.restore();
    // new office tower (half the windows not yet in)
    K.drawBuilding(ctx, 690, gy + 12, 1.0, { t, color: '#5a7fb0', floors: 7, lit: lerp(0.15, 0.85, K.phase(t, offAt, offAt + 1.5)) });
    // hoarding with the sign
    const hp = K.phase(t, offAt - 0.3, offAt + 0.4);
    roundRect(ctx, 535, 820, 345, 160, 12); ctx.fillStyle = '#273049'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = mixHex('#273049', ACC, hp); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = K.font.ui(26); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillText(String(P.office || 'New office'), 707, 862);
    const rf = H.fitText(ctx, String(P.room || 'Room for more staff'), 'display', 34, 20, 315); ctx.font = rf.font;
    ctx.fillStyle = mixHex('#ffffff', ACC, hp); ctx.fillText(String(P.room || 'Room for more staff'), 707, 920);
    // walkers heading to the door (behind the hoarding's left edge)
    for (let i = 0; i < 5; i++) {
      const u = ((t * 0.16 + i / 5) % 1), x = lerp(60, 500, u);
      const a = u > 0.82 ? Math.max(0, 1 - (u - 0.82) / 0.1) : (u < 0.06 ? u / 0.06 : 1);
      ctx.save(); ctx.globalAlpha = a;
      K.drawPerson(ctx, x, 1040, 0.95, { t, walk: t + i * 0.3, pose: 'stand', shirt: i % 5, skin: (i * 3) % 5, hair: i % 4, hairStyle: ['short', 'long', 'curly', 'bun', 'short'][i], mood: 'happy', seed: 60 + i });
      ctx.restore();
    }
    // banner hanging across the top
    const bp = K.popIn(t, bannerAt - 0.2, 0.5);
    if (bp > 0) {
      const sway = Math.sin(t * 1.4) * 0.015;
      ctx.save(); ctx.translate(487, 505); ctx.rotate(sway); ctx.scale(1, bp);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(-300, 0); ctx.moveTo(330, -40); ctx.lineTo(300, 0); ctx.stroke();
      roundRect(ctx, -320, 0, 640, 96, 14); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = K.font.display(58); ctx.fillStyle = mixHex(ACC, '#000000', 0.75); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const f = H.fitText(ctx, String(P.banner || 'TALENT WAR'), 'display', 58, 30, 600); ctx.font = f.font;
      ctx.fillText(String(P.banner || 'TALENT WAR'), 0, 50);
      ctx.restore();
    }
    // research pill with a flask
    const rp = K.popIn(t, resAt - 0.1, 0.45);
    if (rp > 0) {
      ctx.save(); ctx.translate(335, 700); ctx.scale(rp, rp);
      roundRect(ctx, -220, -44, 440, 88, 44); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill();
      // flask
      ctx.translate(-170, 4);
      ctx.beginPath(); ctx.moveTo(-8, -28); ctx.lineTo(8, -28); ctx.lineTo(8, -10); ctx.lineTo(24, 22); ctx.lineTo(-24, 22); ctx.lineTo(-8, -10); ctx.closePath();
      ctx.fillStyle = '#e8f0ff'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-17, 8); ctx.lineTo(17, 8); ctx.lineTo(24, 22); ctx.lineTo(-24, 22); ctx.closePath(); ctx.fillStyle = ACC; ctx.fill();
      for (let k = 0; k < 2; k++) { const by = -34 - ((t * 30 + k * 18) % 30); ctx.beginPath(); ctx.arc(k * 6 - 2, by, 4, 0, Math.PI * 2); ctx.fillStyle = rgba(ACC, 0.8); ctx.fill(); }
      ctx.translate(170, -4);
      ctx.font = K.font.ui(28); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const f2 = H.fitText(ctx, String(P.research || 'Most new staff: research'), 'ui', 28, 18, 330); ctx.font = f2.font;
      ctx.fillText(String(P.research || 'Most new staff: research'), -128, 2);
      ctx.restore();
    }
  }
  ctx.restore();
}
