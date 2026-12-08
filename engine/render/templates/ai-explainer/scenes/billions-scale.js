// Scene "billions-scale" (full frame, library; promoted 2026-12-08; 1 beat ~11-14 s). Generic courtroom (kit world).
// A big balance scale stands in front of the bench: the left pan holds a stack of newspapers (the plaintiff's work),
// the right pan is empty. On moneyCue coin sacks drop into the right pan, the beam tips and a big amount panel
// (`currency` + `amount`, `unit` under it) slams in. On firstCue a hedged `first` ribbon lands with a small `firstTag`
// (keep the hedge when sources hedge; empty `first` = no ribbon). On earlyCue the room dims and a two-dot timeline card
// draws: `early` {when, text} -> `late` {when, text} (lateCue). A cartoon lawyer points from the left; the chatbot
// robot (`bot` text pill) watches from the right.
// Fits: "<plaintiff> seeks <amount> in damages", "first of its kind", "not their first lawsuit".
// Defaults are generic placeholders ("$10M", "Chatbot", "Earlier case" / "This case"); pass the amount exactly as
// published. Cue params are narration words ("word#n" = (n+1)th time) or seconds; without them fractions of the beat.
// params: currency ("$"), amount ("10M"), unit ("in damages sought"), first, firstTag ("appears to be"),
//         early {when, text}, late {when, text}, bot, cues: moneyCue, firstCue, earlyCue, lateCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const tM = at(P.moneyCue, D * 0.08) - 0.35;
  const tF = at(P.firstCue, D * 0.3) - 0.3;
  const tE = at(P.earlyCue, D * 0.68) - 0.5;
  const tL = Math.max(tE + 1.2, at(P.lateCue, D * 0.86) - 0.3);

  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 760 }, { t: tF, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.02, x: 487, y: 730 }]);
  if (t > tM + 0.5) K.cameraShake(ctx, t, tM + 0.5, 0.3, 6);
  K.world.courtroom(ctx, { t });

  const dimT = smooth((t - tE) / 0.5);
  // lawyer + robot
  K.drawPerson(ctx, 165, 1035, 1.2, { t, pose: t > tM && t < tE ? 'point' : 'stand', mood: 'neutral', skin: 2, hair: 4, shirt: '#3d4a7a', hairStyle: 'bun', seed: 31, talk: 0 });
  K.drawRobot(ctx, 780, 1012, 1.0, { t, state: t > tM + 0.6 ? 'thinking' : 'idle', flip: true, seed: 9 });

  // balance scale
  const nBags = 5, bagT = (i) => tM + i * 0.12;
  const landed = (i) => smooth((t - bagT(i) - 0.35) / 0.12);
  let w = 0; for (let i = 0; i < nBags; i++) w += landed(i);
  const settle = Math.sin((t - tM - 0.5) * 6) * Math.exp(-Math.max(0, t - tM - 0.5) * 2.2) * 0.05;
  const tilt = -0.06 + 0.22 * (w / nBags) + (t > tM + 0.5 ? settle : 0);    // + = right side goes down
  const PX = 487, PY = 650, ARM = 250;
  ctx.save();
  K.shadow(ctx, PX, 1010, 220);
  H.roundRect(ctx, PX - 70, 980, 140, 30, 10); ctx.fillStyle = '#c9a25a'; ctx.fill();
  H.roundRect(ctx, PX - 12, PY, 24, 335, 8); ctx.fillStyle = '#d8b46a'; ctx.fill();
  ctx.beginPath(); ctx.arc(PX, PY, 20, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
  const ends = [-1, 1].map((sd) => [PX + sd * ARM * Math.cos(tilt), PY + sd * ARM * Math.sin(tilt)]);
  ctx.strokeStyle = '#e2bd6e'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(ends[0][0], ends[0][1]); ctx.lineTo(ends[1][0], ends[1][1]); ctx.stroke();
  ends.forEach(([ex, ey], j) => {
    const panY = ey + 150;
    ctx.strokeStyle = '#c9a25a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 80, panY); ctx.moveTo(ex, ey); ctx.lineTo(ex + 80, panY); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(ex, panY, 100, 22, 0, 0, Math.PI); ctx.fillStyle = '#d8b46a'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(ex, panY, 100, 12, 0, 0, Math.PI * 2); ctx.fillStyle = '#e8c87e'; ctx.fill();
    if (j === 0) { // newspapers
      for (let i = 0; i < 5; i++) {
        H.roundRect(ctx, ex - 70 + (i % 2) * 6, panY - 18 - i * 16, 140, 16, 4); ctx.fillStyle = i % 2 ? '#e6e1d4' : '#f2efe6'; ctx.fill();
        ctx.fillStyle = '#2a2f45'; ctx.fillRect(ex - 60 + (i % 2) * 6, panY - 13 - i * 16, 40, 5);
      }
    } else { // coin sacks drop in
      for (let i = 0; i < nBags; i++) {
        if (t < bagT(i)) continue;
        const u = clamp((t - bagT(i)) / 0.4), fall = (1 - u * u) * -520;
        const bx = ex - 60 + (i % 3) * 60, by = panY - 14 - Math.floor(i / 3) * 50 + fall;
        sack(ctx, H, bx, by, 0.75, ACC);
      }
    }
  });
  ctx.restore();

  if (P.bot !== '') { // robot's name pill (drawn over the scale), slid to stay inside x 135-840 (kit.drawLabel width maths)
    const bt = String(P.bot || 'Chatbot');
    ctx.save(); ctx.font = K.font.ui(24); ctx.letterSpacing = '1px'; const bw = ctx.measureText(bt).width + 24 * 1.4; ctx.restore();
    K.drawLabel(ctx, Math.min(780, 840 - bw / 2), 755, 1, { text: bt, size: 24, accent: true });
  }

  // dim for the timeline
  if (dimT > 0) { ctx.fillStyle = `rgba(6,7,16,${0.55 * dimT})`; ctx.fillRect(-100, -100, 1300, 2200); }

  // amount panel
  const mk = K.popIn(t, tM + 0.45, 0.5);
  if (mk > 0) {
    ctx.save(); ctx.translate(487, 478); ctx.scale(Math.min(1.06, mk), Math.min(1.06, mk));
    const W = 600, Hh = 130;
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.fillStyle = 'rgba(8,10,24,0.95)'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = ACC; H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 26); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const amt = String(P.amount || '10M'), cur = P.currency == null ? '$' : String(P.currency);
    const f = H.fitText(ctx, cur + (cur && !/^[0-9.,]/.test(amt) ? ' ' : '') + amt, 'display', 64, 36, W - 60); ctx.font = f.font; ctx.fillStyle = ACC; ctx.fillText(f.text, 0, -14);
    const fu = H.fitText(ctx, P.unit == null ? 'in damages sought' : String(P.unit), 'ui', 26, 18, W - 60); ctx.font = fu.font; ctx.fillStyle = '#ffffff'; ctx.fillText(fu.text, 0, 38);
    ctx.restore();
  }
  // first ribbon
  const fk = P.first === '' ? 0 : K.popIn(t, tF, 0.45);
  if (fk > 0) {
    ctx.save(); ctx.translate(487, 600); ctx.scale(Math.min(1.05, fk), Math.min(1.05, fk));
    const W = 720, Hh = 74;
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 37); ctx.fillStyle = ACC; ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const tag = String(P.firstTag == null ? 'appears to be' : P.firstTag).toUpperCase();
    ctx.font = H.font('ui', 20); const tw = ctx.measureText(tag).width + 28;
    if (tag) { H.roundRect(ctx, -W / 2 + 24, -Hh / 2 - 26, tw, 36, 18); ctx.fillStyle = K.ACCENT.deep; ctx.fill();
    ctx.fillStyle = ACC; ctx.fillText(tag, -W / 2 + 24 + tw / 2, -Hh / 2 - 7); }
    const f = H.fitText(ctx, P.first || 'First of its kind', 'bold', 28, 18, W - 40); ctx.font = f.font; ctx.fillStyle = K.ACCENT.deep;
    ctx.fillText(f.text, 0, 4);
    ctx.restore();
  }
  // timeline card
  const ek = K.popIn(t, tE, 0.5);
  if (ek > 0) {
    ctx.save(); ctx.translate(487, 800); ctx.scale(Math.min(1.04, ek), Math.min(1.04, ek));
    const W = 720, Hh = 250;
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 28); ctx.fillStyle = 'rgba(8,10,24,0.96)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 28); ctx.stroke();
    const xA = -175, xB = 175, ly = -36;
    const draw = smooth((t - tL + 0.2) / 0.6);
    ctx.strokeStyle = H.rgba('#ffffff', 0.35); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(xA, ly); ctx.lineTo(xB, ly); ctx.stroke();
    ctx.strokeStyle = ACC; ctx.beginPath(); ctx.moveTo(xA, ly); ctx.lineTo(lerp(xA, xB, draw), ly); ctx.stroke();
    const dot = (x, k, item, hot) => {
      if (k <= 0) return;
      ctx.save(); ctx.translate(x, ly); ctx.scale(Math.min(1.1, k), Math.min(1.1, k));
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fillStyle = hot ? ACC : '#ffffff'; ctx.fill();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const fw = H.fitText(ctx, String(item.when || ''), 'display', 40, 24, 300); ctx.font = fw.font; ctx.fillStyle = hot ? ACC : '#ffffff'; ctx.fillText(fw.text, 0, 54);
      const f = H.fitText(ctx, String(item.text || ''), 'ui', 26, 18, 320); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.fillText(f.text, 0, 100);
      ctx.restore();
    };
    dot(xA, K.popIn(t, tE + 0.3, 0.4), P.early || { when: 'Before', text: 'Earlier case' }, false);
    dot(xB, K.popIn(t, tL, 0.4), P.late || { when: 'Now', text: 'This case' }, true);
    ctx.restore();
  }
}

function sack(ctx, H, x, y, s, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, -36, 44, 40, 0, 0, Math.PI * 2); ctx.fillStyle = '#b98d52'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-16, -74); ctx.lineTo(16, -74); ctx.lineTo(24, -92); ctx.lineTo(-24, -92); ctx.closePath(); ctx.fill();
  H.roundRect(ctx, -20, -80, 40, 9, 4); ctx.fillStyle = '#7a5a30'; ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 40); ctx.fillStyle = acc; ctx.fillText('$', 0, -32);
  ctx.restore();
}
