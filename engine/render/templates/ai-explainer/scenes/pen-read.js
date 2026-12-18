// Scene "pen-read" (full frame, one beat). Phase A: a monitor plays a cartoon close-up of a hand writing with a pen;
// the paper is out of frame (only the hand and the top of the pen are visible). The kit robot (the AI, text name pill)
// watches with an eye beam and a readout card types what it says it read. Phase B: the monitor gives way to a
// "never shown the secret" pill with a padlock and three tiles (a hand, a pen, shredded pieces) that pop on cue.
// First used 2026-12-18 (viral demos of a video model reading handwriting from pen movement).
// Fits: "AI infers hidden info from indirect clues" (handwriting, typing, shreds), privacy demos.
// Defaults are neutral placeholders: pass the story's model name and what it read.
// params: name ("AI model"), readHead ("The AI read:"), read ("Hello World"), never ("Never shown the secret"),
//   tiles (["A hand", "A pen", "The pieces"])
//   cues (narration words, "word#n" = (n+1)th time, or scene seconds; else fractions of D): readCue ("read"), helloCue ("hello"), secretCue ("secret"), tileCues (["hand#1", "pen#1", "pieces"])
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const TAU = Math.PI * 2;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d; const [word, n] = String(w).split('#');
    const v = info.timeOf(word, n ? +n : 0); return v == null ? d : v;
  };
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.08, k), Object.assign({ text, size: o.size || 30 }, o)); };

  const tRead = at(P.readCue || 'read', D * 0.35) - 0.3, tHello = at(P.helloCue || 'hello', D * 0.47) - 0.1;
  const tSecret = at(P.secretCue || 'secret', D * 0.64) - 0.6;
  const tc = P.tileCues || ['hand#1', 'pen#1', 'pieces'];
  const tTiles = tc.map((c, i) => at(c, D * (0.8 + i * 0.06)) - 0.25);
  const sp = smooth(clamp((t - tSecret) / 0.6));

  K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 420, y: 700 }, { t: tSecret, zoom: 1.02, x: 460, y: 720 }, { t: tSecret + 0.6, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 700 }]);
  K.world.room(ctx, { t, time: 'night', floorY: 940, window: false, picture: false, lamp: false, plant: false, wall: '#1b2140' });

  // ---------- writing hand clip (x, y, w, h)
  function handClip(x, y, w, h) {
    const s = h / 300;
    ctx.save(); roundRect(ctx, x, y, w, h, 18); ctx.clip();
    const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#5b4a3e'); g.addColorStop(1, '#3a2f28');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h); // desk surface
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x, y + i * h / 6 + 10, w, 3); }
    // the hand moves in small writing loops; the pen tip stays below the frame edge
    const wx = Math.sin(t * 5.2) * 18 + Math.sin(t * 1.3) * 26, wy = Math.cos(t * 7.1) * 8;
    ctx.save(); ctx.translate(x + w * 0.5 + wx * s, y + h * 0.62 + wy * s); ctx.scale(s, s);
    // pen (top half visible), going down-left out of frame
    ctx.save(); ctx.rotate(0.45); rr(-9, -150, 18, 330, 9, '#3a62c9'); rr(-9, -150, 18, 30, 9, '#e8ecf6'); rr(-3, -170, 6, 40, 3, '#c9d0e2'); ctx.restore();
    // hand: palm, curled fingers, thumb, sleeve to the right
    rr(30, -40, 300, 120, 50, '#6f86e0');
    ctx.fillStyle = '#d9a27c'; ctx.beginPath(); ctx.ellipse(40, 10, 78, 58, -0.3, 0, TAU); ctx.fill();
    for (let i = 0; i < 3; i++) rr(-46 + i * 6, -18 + i * 26, 64, 26, 13, i % 2 ? '#cf9466' : '#d9a27c');
    rr(-34, -52, 70, 26, 13, '#e2ad86');
    ctx.restore();
    ctx.restore();
    roundRect(ctx, x, y, w, h, 18); ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 8; ctx.stroke();
    const on = Math.floor(t * 1.6) % 2 === 0; circle(x + 28, y + 28, 10, on ? '#ff5a52' : rgba('#ff5a52', 0.35));
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('REC', x + 46, y + 28);
    // "paper out of frame" hint: dashed bottom edge
    ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 20, y + h - 18); ctx.lineTo(x + w - 20, y + h - 18); ctx.stroke(); ctx.restore();
  }

  const RX = lerp(770, 487, sp), RS = lerp(1.1, 1.0, sp);
  if (sp < 1) {
    ctx.save(); ctx.globalAlpha = 1 - sp;
    const M = { x: 125, y: 455, w: 470, h: 330 };
    rr(M.x - 12, M.y - 12, M.w + 24, M.h + 24, 24, '#0b0d19');
    handClip(M.x, M.y, M.w, M.h);
    // eye beam
    const ex = RX - 30, ey = 1040 - 168 * RS;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = (1 - sp) * 0.75;
    const g = ctx.createLinearGradient(ex, ey, M.x + M.w, M.y + M.h / 2); g.addColorStop(0, rgba(ACC, 0.5)); g.addColorStop(1, rgba(ACC, 0.05));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ex, ey - 8); ctx.lineTo(M.x + M.w - 30, M.y + 60); ctx.lineTo(M.x + M.w - 30, M.y + M.h - 60); ctx.lineTo(ex, ey + 8); ctx.closePath(); ctx.fill();
    ctx.restore();
    // readout card
    const k = K.popIn(t, tRead, 0.45);
    if (k > 0) {
      ctx.save(); ctx.translate(360, 880); ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
      rr(-235, -52, 470, 104, 22, '#f4f6fb');
      roundRect(ctx, -215, -30, 10, 60, 5); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#3b4672'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.readHead || 'The AI read:', -190, -14);
      const txt = K.typewriter(P.read || 'Hello World', t, 14, tHello);
      ctx.font = H.font('display', 40); ctx.fillStyle = '#141829'; ctx.fillText(txt, -190, 24);
      if (txt.length && txt.length < (P.read || 'Hello World').length) { const w = ctx.measureText(txt).width; rr(-190 + w + 4, 6, 4, 36, 2, '#141829'); }
      ctx.restore();
    }
    ctx.restore();
  }
  K.drawRobot(ctx, RX, 1040, RS, { t, state: t > tHello && t < tSecret ? 'happy' : (t < tSecret ? 'working' : 'idle'), seed: 4 });
  pill(RX, 1040 - 225 * RS - 30, K.popIn(t, 0.1, 0.4) * (1 - sp), P.name || 'AI model', { size: 22 });

  if (sp > 0) {
    ctx.save(); ctx.globalAlpha = sp;
    // padlock + "never shown" pill
    const pk = K.popIn(t, tSecret + 0.2, 0.45);
    if (pk > 0) {
      K.drawLock(ctx, 175, 560, 0.7 * Math.min(1.05, pk), { open: 0 });
      pill(520, 520, pk, P.never || 'Never shown the secret', { size: 32, accent: true });
    }
    const labels = P.tiles || ['A hand', 'A pen', 'The pieces'];
    labels.slice(0, 3).forEach((lab, i) => {
      const k = K.popIn(t, tTiles[i], 0.45); if (k <= 0) return;
      const cx = 237 + i * 250, cy = 670;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1.06, k), Math.min(1.06, k));
      rr(-105, -105, 210, 210, 26, "#1b2142");
      roundRect(ctx, -105, -105, 210, 210, 26); ctx.strokeStyle = rgba(ACC, 0.55); ctx.lineWidth = 3; ctx.stroke();
      // icon
      ctx.save(); ctx.translate(0, -22);
      if (i === 0) { // hand
        rr(-34, -20, 68, 66, 22, '#d9a27c');
        for (let f = 0; f < 4; f++) rr(-32 + f * 17, -58 + Math.abs(f - 1.5) * 6, 14, 48, 7, '#e2ad86');
        rr(26, -4, 34, 16, 8, '#e2ad86');
      } else if (i === 1) { // pen
        ctx.rotate(0.7); rr(-10, -60, 20, 110, 10, '#3a62c9'); rr(-10, -60, 20, 22, 10, '#e8ecf6');
        ctx.fillStyle = '#e8ecf6'; ctx.beginPath(); ctx.moveTo(-10, 50); ctx.lineTo(10, 50); ctx.lineTo(0, 70); ctx.closePath(); ctx.fill();
      } else { // pieces
        for (let p = 0; p < 12; p++) {
          ctx.save(); ctx.translate((H.hash(p, 4) - 0.5) * 110, (H.hash(p, 5) - 0.5) * 70); ctx.rotate((H.hash(p, 6) - 0.5) * 1.6);
          rr(-10, -12, 20, 24, 2, '#f6f4ee'); rr(-6, -4, 12, 3, 1, '#b9bccb'); ctx.restore();
        }
      }
      ctx.restore();
      ctx.font = H.font('bold', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(lab, 0, 72);
      ctx.restore();
    });
    ctx.restore();
  }
}
