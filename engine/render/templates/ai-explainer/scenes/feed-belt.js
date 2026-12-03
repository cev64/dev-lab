// Scene "feed-belt" (full frame, one beat per mode; promoted to the library from the 2026-12-03 AI-label-rules
// explainer). A photo app's recommendation system as a night sorting room: square photo-post
// cards ride a conveyor towards a scanner arch with robot eyes; past the arch they slide into a glowing "For you"
// doorway where tiny phones pop hearts. An unlabeled realistic AI photo gets stopped: a striped gate slams down in
// the arch and a NOT RECOMMENDED stamp lands. Cards are generic (no app branding, no logos, no people).
// Modes:
//   hook   cold open: frame 0 the too-perfect beach card is already rolling at the arch, the gate slams ~0.5 s,
//          stamp ~0.9 s, "No AI label" pill; a labeled card ahead flows into the doorway.
//          params: stamp ("NOT|RECOMMENDED", "|" splits lines; stamps slide to stay inside x 135-840), noLabel, tag (card tag, "AI info"), feed ("For you")
//   make   creator at a desk with a laptop; a beach photo materialises pixel by pixel (`tooPerfect` pill); `date` pill
//          (dateCue); rule panel (`rule` title on ruleCue, `kinds` [<=3] chips on `kindCues`, `needs` accent pill on
//          `needsCue`).
//   stop   beach card stopped at the gate (`stopCue`, `stamp`), `until` pill (`untilCue`), more cards queue
//          (`againCue`), a profile panel (`handle`) gets crossed out (`profileCue`, `profileText`).
//   sort   gate open: cartoon card passes (`cartoonCue`, `cartoonText`), minor-edit card passes (`editCue`,
//          `editText`), labeled realistic card passes (`labelCue`, `labelText`), unlabeled one is stopped (`hideCue`,
//          `hideStamp` UNLABELED).
//   post   creator with a phone + big phone mock (`newPost`): post preview, AI-signals sheet (`sheetTitle`, `sheetSub`;
//          warnCue), flag banner (`flagTitle`, `flagSub`; flagCue), `toggle` on + AI tag + `goodTitle` / `goodSub` and an
//          `okStamp` (ELIGIBLE) (addCue).
//   review a real photo wrongly flagged at the gate (`wrongCue`), "Request review" bubble + inspector robot with a
//          magnifier and a `pending` pill (`reviewCue`, `reviewText` bubble; `flagged` pill), then a camera-labeled
//          photo rolls through (`cameraCue`, `cameraText`).
// Fits: platform labelling / disclosure rules, recommendation eligibility, content moderation gates, "stops spreading".
// Cues are narration words ("word#n" = (n+1)th time spoken) or seconds; without them fixed fractions of the scene.
// Defaults are generic (no app or brand names: "DATE", "@creator"); pass the story's platform, date and rule wording.
// Pills slide to stay inside x 135-840.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {};
  const { clamp, lerp, smooth, easeOutCubic } = H;
  const D = info.duration, ACC = info.accent;
  const mode = P.mode || 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const RED = '#ff4d5e';
  const BELT = 905, GX = 560, STOPX = GX - 292, CS = 1.2;

  // ---------- drawing helpers ----------
  const star = (x, y, r, a) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.28 : r, an = (i / 8) * Math.PI * 2 - Math.PI / 2; ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  // picture content inside (x0, y0, w, h)
  const picture = (kind, x0, y0, w, h, tt) => {
    ctx.save(); H.roundRect(ctx, x0, y0, w, h, 10); ctx.clip();
    if (kind === 'beach') {
      const g = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.55); g.addColorStop(0, '#3fb4ff'); g.addColorStop(1, '#c4ecff');
      ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
      K.glow(ctx, x0 + w * 0.7, y0 + h * 0.25, h * 0.35, '#fff6c0', 0.6);
      ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(x0 + w * 0.7, y0 + h * 0.25, h * 0.11, 0, 7); ctx.fill();
      ctx.fillStyle = '#12a0d8'; ctx.fillRect(x0, y0 + h * 0.52, w, h * 0.2);
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = Math.max(2, h * 0.012);
      for (let i = 0; i < 3; i++) { const yy = y0 + h * (0.57 + i * 0.05), ph = tt * 1.5 + i; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const xx = x0 + (k / 12) * w; ctx.lineTo(xx, yy + Math.sin(k * 1.3 + ph) * h * 0.008); } ctx.stroke(); }
      ctx.fillStyle = '#f6d98d'; ctx.beginPath(); ctx.moveTo(x0, y0 + h * 0.72); ctx.quadraticCurveTo(x0 + w * 0.5, y0 + h * 0.66, x0 + w, y0 + h * 0.74); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(x0, y0 + h); ctx.fill();
      // palm
      const px = x0 + w * 0.22, py = y0 + h * 0.9;
      ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = h * 0.045; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + w * 0.02, py - h * 0.35, px + w * 0.1, py - h * 0.58); ctx.stroke();
      ctx.fillStyle = '#1fae6b';
      const tx = px + w * 0.1, ty = py - h * 0.58;
      for (let i = 0; i < 5; i++) { const an = -Math.PI + i * (Math.PI / 4) + Math.sin(tt * 1.2 + i) * 0.05; ctx.save(); ctx.translate(tx, ty); ctx.rotate(an); ctx.beginPath(); ctx.ellipse(w * 0.13, 0, w * 0.14, h * 0.035, 0.25, 0, 7); ctx.fill(); ctx.restore(); }
      // a beach umbrella
      const ux = x0 + w * 0.72, uy = y0 + h * 0.86;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = h * 0.015; ctx.beginPath(); ctx.moveTo(ux, uy); ctx.lineTo(ux, uy - h * 0.16); ctx.stroke();
      ctx.fillStyle = '#ff6b8b'; ctx.beginPath(); ctx.arc(ux, uy - h * 0.16, w * 0.11, Math.PI, 0); ctx.fill();
    } else if (kind === 'cartoon') {
      ctx.fillStyle = '#ffd6e7'; ctx.fillRect(x0, y0, w, h);
      ctx.fillStyle = '#ffeaa0'; ctx.beginPath(); ctx.arc(x0 + w * 0.8, y0 + h * 0.2, h * 0.12, 0, 7); ctx.fill();
      // doodled cat: thick outlines, flat colours
      const cx = x0 + w * 0.48, cy = y0 + h * 0.62, r = h * 0.24;
      ctx.lineWidth = Math.max(3, h * 0.025); ctx.strokeStyle = '#2a2140'; ctx.fillStyle = '#ffb347';
      ctx.beginPath(); ctx.moveTo(cx - r * 0.85, cy - r * 0.5); ctx.lineTo(cx - r * 0.6, cy - r * 1.35); ctx.lineTo(cx - r * 0.15, cy - r * 0.85); ctx.lineTo(cx + r * 0.15, cy - r * 0.85); ctx.lineTo(cx + r * 0.6, cy - r * 1.35); ctx.lineTo(cx + r * 0.85, cy - r * 0.5);
      ctx.arc(cx, cy - r * 0.2, r * 0.9, -0.3, Math.PI + 0.3); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2a2140'; const bl = (Math.sin(tt * 3) > 0.96) ? 0.2 : 1;
      ctx.beginPath(); ctx.ellipse(cx - r * 0.35, cy - r * 0.3, r * 0.09, r * 0.13 * bl, 0, 0, 7); ctx.ellipse(cx + r * 0.35, cy - r * 0.3, r * 0.09, r * 0.13 * bl, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.22, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = '#7bd389'; ctx.fillRect(x0, y0 + h * 0.9, w, h * 0.1);
    } else if (kind === 'mountain' || kind === 'lake') {
      const g = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.6); g.addColorStop(0, kind === 'lake' ? '#f6a96b' : '#8fb7d9'); g.addColorStop(1, kind === 'lake' ? '#ffd9a3' : '#d9e6ee');
      ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
      ctx.fillStyle = '#5f6f8a'; ctx.beginPath(); ctx.moveTo(x0 - 10, y0 + h * 0.62); ctx.lineTo(x0 + w * 0.32, y0 + h * 0.22); ctx.lineTo(x0 + w * 0.58, y0 + h * 0.62); ctx.fill();
      ctx.fillStyle = '#76839c'; ctx.beginPath(); ctx.moveTo(x0 + w * 0.35, y0 + h * 0.62); ctx.lineTo(x0 + w * 0.7, y0 + h * 0.3); ctx.lineTo(x0 + w + 10, y0 + h * 0.62); ctx.fill();
      ctx.fillStyle = '#eef3f8'; ctx.beginPath(); ctx.moveTo(x0 + w * 0.32, y0 + h * 0.22); ctx.lineTo(x0 + w * 0.25, y0 + h * 0.31); ctx.lineTo(x0 + w * 0.39, y0 + h * 0.31); ctx.fill();
      ctx.fillStyle = kind === 'lake' ? '#3b6f9e' : '#4f8a5b'; ctx.fillRect(x0, y0 + h * 0.62, w, h * 0.38);
      if (kind === 'lake') {
        const bx = x0 + w * 0.55 + Math.sin(tt * 0.8) * w * 0.03, by = y0 + h * 0.78;
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(bx, by - h * 0.2); ctx.lineTo(bx, by - h * 0.02); ctx.lineTo(bx + w * 0.12, by - h * 0.02); ctx.fill();
        ctx.fillStyle = '#2a2a3a'; ctx.fillRect(bx - w * 0.08, by - h * 0.02, w * 0.22, h * 0.04);
      } else {
        ctx.fillStyle = '#2f6b3f'; for (let i = 0; i < 5; i++) { const tx = x0 + w * (0.1 + i * 0.2), ty = y0 + h * 0.86; ctx.beginPath(); ctx.moveTo(tx, ty - h * 0.18); ctx.lineTo(tx - w * 0.05, ty); ctx.lineTo(tx + w * 0.05, ty); ctx.fill(); }
      }
    }
    ctx.restore();
  };
  // photo-post card, anchored bottom-centre. o: kind, ai (0..1), flag (0..1), sparkle (0..1), edit (0..1), reveal (0..1)
  const CARD_W = 210, CARD_H = 250;
  const card = (x, yb, s, o = {}) => {
    const tt = t;
    ctx.save(); ctx.translate(x, yb); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const w = CARD_W, h = CARD_H, x0 = -w / 2, y0 = -h;
    ctx.fillStyle = 'rgba(0,0,0,0.30)'; H.roundRect(ctx, x0 + 6, y0 + 10, w, h, 18); ctx.fill();
    if (o.flag > 0) { K.glow(ctx, 0, -h / 2, 170, RED, 0.35 * o.flag); }
    ctx.fillStyle = '#f5f6fb'; H.roundRect(ctx, x0, y0, w, h, 18); ctx.fill();
    // header: avatar + name bar + dots
    ctx.fillStyle = o.avatar || '#ff8fb1'; ctx.beginPath(); ctx.arc(x0 + 26, y0 + 25, 12, 0, 7); ctx.fill();
    ctx.fillStyle = '#c9cede'; H.roundRect(ctx, x0 + 46, y0 + 19, 84, 11, 5); ctx.fill();
    ctx.fillStyle = '#9aa1b8'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x0 + w - 36 + i * 9, y0 + 25, 2.6, 0, 7); ctx.fill(); }
    const px0 = x0 + 12, py0 = y0 + 46, pw = w - 24, ph = h - 82;
    const rev = o.reveal == null ? 1 : o.reveal;
    if (rev >= 1) picture(o.kind || 'beach', px0, py0, pw, ph, tt);
    else {
      // pixel-by-pixel materialise: draw the picture then cover unrevealed cells
      picture(o.kind || 'beach', px0, py0, pw, ph, tt);
      const n = 9, cw = pw / n, chh = ph / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const th = H.hash(i * 13 + j, 4) * 0.8 + (j / n) * 0.2;
        if (th > rev) { ctx.fillStyle = H.hash(i, j) > 0.5 ? '#2a2f55' : '#343a68'; ctx.fillRect(px0 + i * cw - 0.5, py0 + j * chh - 0.5, cw + 1, chh + 1); }
        else if (th > rev - 0.08) { ctx.fillStyle = H.rgba(ACC, 0.7); ctx.fillRect(px0 + i * cw, py0 + j * chh, cw, chh); }
      }
    }
    // footer: heart + comment glyphs
    ctx.strokeStyle = '#6b728c'; ctx.lineWidth = 3;
    const hx = x0 + 24, hy = y0 + h - 18;
    ctx.beginPath(); ctx.moveTo(hx, hy + 5); ctx.bezierCurveTo(hx - 12, hy - 4, hx - 6, hy - 14, hx, hy - 6); ctx.bezierCurveTo(hx + 6, hy - 14, hx + 12, hy - 4, hx, hy + 5); ctx.stroke();
    ctx.beginPath(); ctx.arc(x0 + 52, y0 + h - 20, 8, 0.6, Math.PI * 2 - 0.2); ctx.stroke();
    // too-perfect sparkles
    if (o.sparkle > 0) for (let i = 0; i < 4; i++) {
      const a = o.sparkle * (0.5 + 0.5 * Math.sin(tt * 4 + i * 1.7));
      star(px0 + pw * [0.15, 0.85, 0.6, 0.3][i], py0 + ph * [0.15, 0.4, 0.1, 0.55][i], 11, a);
    }
    // minor-edit wand
    if (o.edit > 0) {
      ctx.save(); ctx.globalAlpha = clamp(o.edit); ctx.translate(px0 + pw - 30, py0 + 30); ctx.rotate(-0.7);
      ctx.fillStyle = '#2a2140'; H.roundRect(ctx, -4, 0, 8, 34, 3); ctx.fill(); ctx.restore();
      star(px0 + pw - 36, py0 + 24, 12, clamp(o.edit) * (0.6 + 0.4 * Math.sin(tt * 5)));
    }
    // AI tag (slaps on with overshoot)
    if (o.ai > 0) {
      const p = o.ai, sc = 1 + 0.6 * Math.pow(1 - clamp(p), 2);
      ctx.save(); ctx.translate(px0 + 52, py0 + 22); ctx.scale(sc, sc); ctx.globalAlpha = clamp(p * 2);
      ctx.fillStyle = 'rgba(12,14,26,0.9)'; H.roundRect(ctx, -44, -16, 88, 32, 16); ctx.fill();
      ctx.strokeStyle = ACC; ctx.lineWidth = 2; H.roundRect(ctx, -44, -16, 88, 32, 16); ctx.stroke();
      star(-26, 0, 9, 1);
      ctx.fillStyle = '#ffffff'; ctx.font = H.font('ui', 19); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = H.fitText(ctx, P.tag || 'AI info', 'ui', 19, 13, 56).font; ctx.fillText(P.tag || 'AI info', -14, 1);
      ctx.restore();
    }
    // camera-capture badge
    if (o.cam > 0) {
      const p = clamp(o.cam);
      ctx.save(); ctx.translate(px0 + pw - 26, py0 + 24); ctx.scale(p, p);
      ctx.fillStyle = 'rgba(12,14,26,0.9)'; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fill();
      ctx.strokeStyle = ACC; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.fillStyle = '#ffffff'; H.roundRect(ctx, -11, -6, 22, 15, 3); ctx.fill(); H.roundRect(ctx, -5, -10, 10, 5, 2); ctx.fill();
      ctx.fillStyle = '#0c0e1a'; ctx.beginPath(); ctx.arc(0, 1.5, 4.5, 0, 7); ctx.fill();
      ctx.restore();
    }
    if (o.flag > 0) { ctx.strokeStyle = H.rgba(RED, o.flag); ctx.lineWidth = 6; H.roundRect(ctx, x0, y0, w, h, 18); ctx.stroke(); }
    if (o.ok > 0) { ctx.strokeStyle = H.rgba(ACC, o.ok); ctx.lineWidth = 6; H.roundRect(ctx, x0, y0, w, h, 18); ctx.stroke(); }
    ctx.restore();
  };
  // big custom stamp with up to 2 lines of text
  const bigStamp = (x, y, lines, land, color, s = 1) => {
    if (land <= 0) return;
    const sc = s * (1 + 1.4 * Math.pow(1 - easeOutCubic(clamp(land / 0.6)), 2));
    ctx.save(); ctx.font = H.font('display', 40);
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 50, h = lines.length * 46 + 30;
    // keep the landed stamp inside x 135..840
    const half = (w * s) / 2 + 12; x = clamp(x, 135 + half, Math.max(135 + half, 840 - half));
    ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-0.16); ctx.globalAlpha = clamp(land / 0.25);
    ctx.fillStyle = 'rgba(12,10,20,0.55)'; H.roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill();
    ctx.strokeStyle = color; ctx.lineWidth = 7; H.roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
    ctx.lineWidth = 2.5; H.roundRect(ctx, -w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 9); ctx.stroke();
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * 46 + 2));
    ctx.restore();
    const b = (land - 0.6) / 0.4;
    if (b > 0 && b < 1) {
      ctx.save(); ctx.strokeStyle = H.rgba(color, 1 - b); ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = 150 * s + 40 * b; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.6); ctx.lineTo(x + Math.cos(a) * (r0 + 22), y + Math.sin(a) * (r0 + 22) * 0.6); ctx.stroke(); }
      ctx.restore();
    }
  };
  const pill = (x, y, text, tp, o = {}) => { const p = K.popIn(t, tp, 0.4); if (p > 0) K.drawLabel(ctx, x, y, Math.min(1.08, p), Object.assign({ text, size: o.size || 30 }, o)); };
  const pillOut = (x, y, text, t0, t1, o = {}) => {
    if (t < t0 || t > t1 + 0.25) return;
    const p = K.popIn(t, t0, 0.4), out = 1 - smooth((t - t1) / 0.25);
    ctx.save(); ctx.globalAlpha = out; K.drawLabel(ctx, x, y, Math.min(1.08, p), Object.assign({ text, size: o.size || 30 }, o)); ctx.restore();
  };

  // ---------- the sorting room (belt, arch, doorway) ----------
  const room = (st) => {
    K.world.room(ctx, { t, time: 'night', floorY: 980, window: false, lamp: false, picture: false, plant: false, wall: '#1c1f3f', floor: '#151830' });
    ctx.fillStyle = 'rgba(5,7,16,0.22)'; ctx.fillRect(0, 0, 1080, 1920);
    // wall grid of faint feed tiles
    for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
      const x = 40 + c * 118, y = 300 + r * 118, k = r * 9 + c;
      ctx.fillStyle = H.rgba('#8ea2ff', 0.035 + 0.03 * Math.max(0, Math.sin(t * 1.3 + H.hash(k, 2) * 6)));
      H.roundRect(ctx, x, y, 96, 96, 14); ctx.fill();
    }
    // doorway "For you" on the right
    const dg = ctx.createLinearGradient(830, 0, 1080, 0); dg.addColorStop(0, H.rgba(ACC, 0)); dg.addColorStop(1, H.rgba(ACC, 0.32));
    ctx.fillStyle = dg; H.roundRect(ctx, 830, 560, 300, 350, 30); ctx.fill();
    K.glow(ctx, 1010, 760, 260, ACC, 0.18 + 0.05 * Math.sin(t * 2));
    // tiny audience phones with hearts above the doorway
    for (let i = 0; i < 4; i++) {
      const x = 760 + i * 58, y = 610 + (i % 2) * 14;
      ctx.fillStyle = '#0c0e1d'; H.roundRect(ctx, x - 17, y - 30, 34, 60, 7); ctx.fill();
      ctx.fillStyle = H.rgba(ACC, 0.25 + 0.5 * (st.likes || 0) * (0.5 + 0.5 * Math.sin(t * 6 + i))); H.roundRect(ctx, x - 13, y - 25, 26, 48, 4); ctx.fill();
    }
    // hearts floating up when cards go through
    (st.hearts || []).forEach((h0, j) => {
      for (let i = 0; i < 5; i++) {
        const u = (t - h0 - i * 0.12) / 1.3; if (u <= 0 || u >= 1) continue;
        const x = 880 + (H.hash(i, j) - 0.5) * 120, y = 820 - u * 330;
        ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = i % 2 ? '#ff6b8b' : ACC; ctx.translate(x, y); ctx.scale(1.3, 1.3);
        ctx.beginPath(); ctx.moveTo(0, 7); ctx.bezierCurveTo(-14, -3, -7, -15, 0, -6); ctx.bezierCurveTo(7, -15, 14, -3, 0, 7); ctx.fill(); ctx.restore();
      }
    });
    if ((st.feedFade || 0) < 1) { ctx.save(); ctx.globalAlpha = 1 - (st.feedFade || 0); K.drawLabel(ctx, 790, 502, 1, { text: P.feed || 'For you', size: 30, dot: true }); ctx.restore(); }
    // belt
    ctx.fillStyle = '#2b2f4f'; H.roundRect(ctx, -40, BELT, 1160, 34, 12); ctx.fill();
    ctx.fillStyle = '#3a3f66'; H.roundRect(ctx, -40, BELT, 1160, 9, 5); ctx.fill();
    const off = (t * (st.beltSpeed == null ? 140 : st.beltSpeed)) % 60;
    ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 3;
    for (let x = -60 + off; x < 1100; x += 60) { ctx.beginPath(); ctx.moveTo(x, BELT + 12); ctx.lineTo(x + 18, BELT + 30); ctx.stroke(); }
    for (let x = 0; x < 1100; x += 120) { ctx.fillStyle = '#1a1d33'; ctx.beginPath(); ctx.arc(x + 40, BELT + 52, 13, 0, 7); ctx.fill(); ctx.fillStyle = '#2b2f4f'; ctx.fillRect(x + 36, BELT + 34, 8, 12); }
  };
  // arch: posts + scanner beam with robot eyes; drawn as back (behind cards) and front (gate in front)
  const archBack = (st) => {
    ctx.fillStyle = '#323762'; H.roundRect(ctx, GX + 120, 540, 34, BELT - 540, 10); ctx.fill();
    const scanCol = st.alarm > 0 ? RED : ACC;
    // scan light sheet
    ctx.save(); ctx.globalAlpha = 0.10 + 0.08 * Math.sin(t * 5); ctx.fillStyle = scanCol;
    ctx.beginPath(); ctx.moveTo(GX - 100, 570); ctx.lineTo(GX + 100, 570); ctx.lineTo(GX + 140, BELT); ctx.lineTo(GX - 140, BELT); ctx.fill(); ctx.restore();
  };
  const archFront = (st) => {
    const scanCol = st.alarm > 0 ? RED : ACC;
    // gate (striped bar) dropping in front of the entrance
    const g = clamp(st.gate || 0);
    const gy = lerp(560, BELT, g);
    if (g > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(GX - 170, 560, 54, gy - 560); ctx.clip();
      ctx.fillStyle = '#f2f2f2'; ctx.fillRect(GX - 166, 550, 44, gy - 550);
      ctx.fillStyle = RED; for (let y = 520; y < gy; y += 56) { ctx.beginPath(); ctx.moveTo(GX - 166, y); ctx.lineTo(GX - 122, y + 28); ctx.lineTo(GX - 122, y + 56); ctx.lineTo(GX - 166, y + 28); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = '#c9cede'; H.roundRect(ctx, GX - 172, gy - 10, 56, 14, 6); ctx.fill();
    }
    ctx.fillStyle = '#3c4272'; H.roundRect(ctx, GX - 120, 540, 34, BELT - 540, 10); ctx.fill();
    // top beam with eyes
    ctx.fillStyle = '#454b80'; H.roundRect(ctx, GX - 180, 500, 360, 70, 22); ctx.fill();
    ctx.fillStyle = '#0d0f1e'; H.roundRect(ctx, GX - 85, 512, 170, 46, 20); ctx.fill();
    const blink = (Math.sin(t * 2.3) > 0.97) ? 0.15 : 1;
    const look = Math.sin(t * 1.7) * 10;
    ctx.fillStyle = scanCol;
    for (const dx of [-35, 35]) { ctx.beginPath(); ctx.ellipse(GX + dx + look, 535, 13, 13 * blink, 0, 0, 7); ctx.fill(); }
    K.glow(ctx, GX, 535, 90, scanCol, 0.25);
  };

  ctx.save();
  // =====================================================================================
  if (mode === 'hook' || mode === 'stop' || mode === 'sort' || mode === 'review') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
    const st = { gate: 0, alarm: 0, hearts: [], likes: 0 };
    const items = [];   // {x, kind, ai, flag, sparkle, ...}
    const posAt = (tArrive, speed = 420) => GX - 10 + (t - tArrive) * speed;    // x of a free-flowing card
    const stopped = (tArrive, speed = 420) => {                                // x of a card that hits the gate
      const x = posAt(tArrive, speed);
      if (x < STOPX) return x;
      const since = t - (tArrive - (GX - 10 - STOPX) / speed);
      return STOPX - 18 * Math.exp(-since * 7) * Math.sin(since * 22) ;
    };
    let stampAt = Infinity, stampLines = (P.stamp || 'NOT|RECOMMENDED').split('|');

    if (mode === 'hook') {
      const T = { gate: 0.45, stamp: 0.85 };
      // labeled card already past the arch, flowing into the doorway
      const lx = 700 + t * 300;
      if (lx < 1150) items.push({ x: lx, kind: 'lake', ai: 1, ok: 0.8, avatar: '#7bd3ff' });
      st.hearts = [0.05];
      st.likes = 1;
      // the beach card rolls in (already moving at frame 0)
      const bx = Math.min(STOPX, 90 + t * 360);
      const hit = (STOPX - 90) / 360;
      const bump = t > hit ? -16 * Math.exp(-(t - hit) * 7) * Math.sin((t - hit) * 22) : 0;
      st.gate = easeOutCubic(clamp((t - T.gate) / 0.2)) + (t > T.gate + 0.2 ? 0.02 * Math.exp(-(t - T.gate - 0.2) * 8) * Math.sin((t - T.gate) * 30) : 0);
      st.alarm = t > T.gate ? 1 : 0;
      items.push({ x: bx + bump, kind: 'beach', sparkle: 1, flag: smooth((t - T.gate) / 0.3) });
      stampAt = T.stamp;
      room(st); archBack(st);
      items.forEach((c) => card(c.x, BELT, CS, c));
      archFront(st);
      if (t > T.gate) K.cameraShake(ctx, t, T.gate + 0.2, 0.3, 8);
      bigStamp(STOPX, 720, stampLines, (t - stampAt) / 0.5, RED, 0.95);
      pill(STOPX, 540, P.noLabel || 'No AI label', 1.1, { accent: false, dot: true, size: 32 });
    }
    // ---------------------------------------------------------------------------------
    if (mode === 'stop') {
      const T = { stop: at(P.stopCue, D * 0.28), until: at(P.untilCue, D * 0.45), again: at(P.againCue, D * 0.62), profile: at(P.profileCue, D * 0.8) };
      const arrive = T.stop - 0.25;   // reaches the gate just as the word is said
      st.gate = easeOutCubic(clamp((t - (T.stop - 0.45)) / 0.2));
      st.alarm = st.gate > 0.5 ? 1 : 0;
      // a labeled card flows through at the start (shows the normal path)
      const lx = posAt(0.55, 420);
      if (lx > -150 && lx < 1150) items.push({ x: lx, kind: 'mountain', ai: 0, avatar: '#7bd3ff' });
      st.hearts = [0.55 + (880 - GX) / 420];
      st.likes = smooth((t - 1.0) / 0.5);
      const bx = Math.min(stopped(arrive, 200), STOPX);
      items.push({ x: bx, kind: 'beach', sparkle: 1, flag: smooth((t - T.stop) / 0.3) });
      // queue: two more unlabeled beach cards pile up behind
      [0, 1].forEach((i) => {
        const ta = T.again + i * 0.45, x = Math.min(-150 + (t - ta + 0.9) * 520, STOPX - 135 - i * 125);
        if (x > -150) items.push({ x, kind: 'beach', sparkle: 1, flag: smooth((t - ta - 0.6) / 0.3), s: 0.92 });
      });
      room(st); archBack(st);
      items.slice().reverse().forEach((c) => card(c.x, BELT, (c.s || 1) * CS, c));
      archFront(st);
      bigStamp(STOPX, 700, stampLines, (t - T.stop - 0.1) / 0.5, RED, 0.85);
      pillOut(STOPX + 60, 540, P.until || 'Until a label is added', T.until, T.profile - 0.3, { accent: true });
      // profile panel
      const pp = K.popIn(t, T.profile, 0.5);
      if (pp > 0) {
        const s = Math.min(1.06, pp);
        ctx.save(); ctx.translate(380, 580); ctx.scale(s, s);
        ctx.fillStyle = 'rgba(0,0,0,0.35)'; H.roundRect(ctx, -228, -88, 470, 190, 22); ctx.fill();
        ctx.fillStyle = '#f5f6fb'; H.roundRect(ctx, -235, -95, 470, 190, 22); ctx.fill();
        ctx.fillStyle = '#ff8fb1'; ctx.beginPath(); ctx.arc(-175, -30, 40, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffd7e3'; ctx.beginPath(); ctx.arc(-175, -38, 15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(-175, -6, 24, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#1a1d33'; ctx.font = H.font('bold', 28); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(P.handle || '@creator', -115, -52);
        for (let i = 0; i < 3; i++) { ctx.save(); picture('beach', -115 + i * 110, -20, 100, 100, t); ctx.restore(); }
        ctx.restore();
        const cr = smooth((t - T.profile - 0.45) / 0.35);
        if (cr > 0) {
          ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 14; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(160, 490); ctx.lineTo(lerp(160, 600, cr), lerp(490, 670, cr)); ctx.stroke();
          if (cr > 0.5) { const c2 = (cr - 0.5) * 2; ctx.beginPath(); ctx.moveTo(600, 490); ctx.lineTo(lerp(600, 160, c2), lerp(490, 670, c2)); ctx.stroke(); }
          ctx.restore();
        }
        pill(560, 745, P.profileText || 'Whole profile: not recommended', T.profile + 0.8, { accent: false, dot: true, size: 30 });
      }
    }
    // ---------------------------------------------------------------------------------
    if (mode === 'sort') {
      const T = { cartoon: at(P.cartoonCue, D * 0.05), edit: at(P.editCue, D * 0.3), label: at(P.labelCue, D * 0.55), hide: at(P.hideCue, D * 0.85) };
      const cards = [
        { ta: T.cartoon + 0.6, kind: 'cartoon', avatar: '#ffd166' },
        { ta: T.edit + 0.5, kind: 'mountain', edit: 1, avatar: '#7bd3ff' },
        { ta: T.label + 0.5, kind: 'beach', ai: 1, sparkle: 0.6, ok: 1 },
      ];
      cards.forEach((c) => { const x = posAt(c.ta); if (x > -150 && x < 1150) items.push(Object.assign({ x }, c)); });
      st.hearts = cards.map((c) => c.ta + (880 - GX) / 420);
      st.likes = 1;
      const hideArrive = T.hide + 0.1;
      st.gate = easeOutCubic(clamp((t - (hideArrive - 0.35)) / 0.2));
      st.alarm = st.gate > 0.5 ? 1 : 0;
      const hx = Math.min(stopped(hideArrive), STOPX);
      if (hx > -150) items.push({ x: hx, kind: 'beach', sparkle: 1, flag: smooth((t - hideArrive) / 0.3) });
      room(st); archBack(st);
      items.forEach((c) => card(c.x, BELT, CS, c));
      archFront(st);
      // one explanation pill at a time
      const ends = [T.edit - 0.2, T.label - 0.2, T.hide - 0.2, D + 1];
      pillOut(400, 548, P.cartoonText || 'Cartoons: no label needed', T.cartoon + 0.1, ends[0], { dot: true });
      pillOut(400, 548, P.editText || 'Minor AI edits: no label', T.edit, ends[1], { dot: true });
      pillOut(400, 548, P.labelText || 'Labeled: reach not affected', T.label, ends[2], { accent: true });
      if (t > T.hide) bigStamp(STOPX, 700, (P.hideStamp || 'UNLABELED').split('|'), (t - hideArrive - 0.15) / 0.5, RED, 0.85);
    }
    // ---------------------------------------------------------------------------------
    if (mode === 'review') {
      const T = { wrong: at(P.wrongCue, D * 0.05), review: at(P.reviewCue, D * 0.25), camera: at(P.cameraCue, D * 0.6) };
      st.gate = 1 - smooth((t - (T.camera - 1.2)) / 0.4);
      if (t < T.camera - 1.2) st.gate = 1;
      st.alarm = st.gate > 0.5 ? 1 : 0;
      // a real lake photo wrongly flagged (already at the gate, lifts off the belt to the review tray)
      const lift = smooth((t - T.review - 0.6) / 0.8);
      const rx = STOPX, ry = BELT - 6 * lift;
      // a camera-captured photo rolls through later
      const cx = Math.min(posAt(T.camera + 0.4, 260), 730);
      if (cx > -150 && cx < 1150) items.push({ x: cx, kind: 'mountain', cam: smooth((t - T.camera) / 0.35), ok: 0.9, avatar: '#9be29b' });
      st.hearts = [T.camera + 0.4 + (730 - GX) / 260, T.camera + 1.6 + (730 - GX) / 260];
      st.likes = smooth((t - T.camera) / 0.6);
      st.feedFade = smooth((t - T.camera) / 0.25);
      room(st); archBack(st);
      // inspector robot with a magnifier at the review tray (left, standing on the floor in front)
      const rp = smooth((t - T.review) / 0.6);
      items.forEach((c) => card(c.x, BELT, CS, c));
      archFront(st);
      // the flagged real photo
      card(rx, ry, CS, { kind: 'lake', flag: 1 - 0.5 * lift, avatar: '#ffd166' });
      pillOut(STOPX, 548, P.flagged || 'Flagged: AI?', T.wrong, T.review - 0.1, { dot: true, size: 30 });
      if (rp > 0) {
        K.drawRobot(ctx, lerp(-120, 470, easeOutCubic(rp)), 1035, 0.95, { t, state: 'thinking', seed: 4 });
        // magnifier over the photo
        const mx = STOPX + Math.sin(t * 1.6) * 40, my = 760 + Math.cos(t * 1.3) * 25;
        ctx.save(); ctx.globalAlpha = smooth((t - T.review - 0.9) / 0.4);
        ctx.strokeStyle = '#e8ecff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(mx, my, 48, 0, 7); ctx.stroke();
        ctx.fillStyle = 'rgba(200,220,255,0.18)'; ctx.fill();
        ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx + 34, my + 34); ctx.lineTo(mx + 80, my + 80); ctx.stroke();
        ctx.restore();
        const bp = K.popIn(t, T.review + 0.1, 0.4);
        if (bp > 0 && t < T.review + 1.3) K.drawSpeechBubble(ctx, STOPX, 560, Math.min(1, bp), { text: P.reviewText || 'Request review', size: 30, tail: 'center', pop: Math.min(1, bp) });
        // hourglass pill
        pill(STOPX, 548, P.pending || 'Under review', T.review + 1.3, { dot: true, size: 30 });
      }
      pill(655, 548, P.cameraText || 'Captured with a camera', T.camera + 0.2, { accent: true, size: 28 });
    }
  }
  // =====================================================================================
  if (mode === 'make') {
    const T = { date: at(P.dateCue, D * 0.12), rule: at(P.ruleCue, D * 0.4), needs: at(P.needsCue, D * 0.88) };
    const kc = P.kindCues || [];
    const kinds = P.kinds || ['Photo', 'Video', 'Audio'];
    const TK = kinds.map((k, i) => at(kc[i], T.rule + 1 + i * 0.5));
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.05, x: 500, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 1000, window: true, lamp: true, picture: false, plant: true, wall: '#232348', floor: '#18182f' });
    ctx.fillStyle = 'rgba(5,7,16,0.18)'; ctx.fillRect(0, 0, 1080, 1920);
    // creator at a desk with a laptop
    K.drawDesk(ctx, 330, 1030, 1.2);
    K.drawPerson(ctx, 210, 1032, 1.45, { t, pose: 'sit-laptop', typing: t < 3 ? 1.5 : 0.4, mood: t > T.needs ? 'shocked' : 'happy', skin: 2, hair: 3, hairStyle: 'curly', shirt: '#7c5cff', seed: 5 });
    K.drawLaptop(ctx, 360, 898, 0.9, { t, screen: 'blank' });
    // beam from laptop to the floating photo
    const rev = smooth(t / 2.6);
    ctx.save(); ctx.globalAlpha = 0.35 * (1 - smooth((t - 3.2) / 0.8)); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 70;
    ctx.beginPath(); ctx.moveTo(380, 830); ctx.quadraticCurveTo(470, 700, 560, 760); ctx.stroke(); ctx.restore();
    const fy = 1012 + Math.sin(t * 1.4) * 6;
    card(700, fy, 1.1, { kind: 'beach', reveal: rev, sparkle: smooth((t - 2.2) / 0.6), ai: K.popIn(t, T.needs + 0.2, 0.45) });
    pillOut(700, 700, P.tooPerfect || 'Too perfect?', 2.4, T.rule - 0.3, { dot: true, size: 30 });
    pillOut(487, 560, P.date || 'DATE', T.date, T.rule - 0.3, { dot: true, size: 32 });
    // rule panel at the top
    const rp = K.popIn(t, T.rule - 0.2, 0.45);
    if (rp > 0) {
      const s = Math.min(1.04, rp);
      ctx.save(); ctx.translate(487, 560); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(10,12,24,0.92)'; H.roundRect(ctx, -345, -95, 690, 190, 26); ctx.fill();
      ctx.strokeStyle = H.rgba(ACC, 0.6); ctx.lineWidth = 3; H.roundRect(ctx, -345, -95, 690, 190, 26); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const title = P.rule || 'Could it pass as real?';
      const ft = H.fitText(ctx, title, 'display', 40, 26, 630); ctx.font = ft.font;
      ctx.fillText(ft.text, 0, -45);
      kinds.forEach((k, i) => {
        const p = K.popIn(t, TK[i], 0.35); if (p <= 0) return;
        const x = (i - (kinds.length - 1) / 2) * 215;
        ctx.save(); ctx.translate(x, 35); ctx.scale(Math.min(1.1, p), Math.min(1.1, p));
        ctx.fillStyle = '#2b3060'; H.roundRect(ctx, -95, -30, 190, 60, 30); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = H.font('ui', 28); ctx.fillText(k, 0, 2);
        ctx.restore();
      });
      ctx.restore();
    }
    pill(487, 732, P.needs || 'Needs an AI label', T.needs, { accent: true, size: 34 });
  }
  // =====================================================================================
  if (mode === 'post') {
    const T = { warn: at(P.warnCue, D * 0.12), flag: at(P.flagCue, D * 0.5), add: at(P.addCue, D * 0.75) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0 }, { t: D, zoom: 1.04, x: 520, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', floorY: 1000, window: true, lamp: true, picture: true, plant: false, wall: '#26224a', floor: '#191630' });
    ctx.fillStyle = 'rgba(5,7,16,0.18)'; ctx.fillRect(0, 0, 1080, 1920);
    const mood = t > T.add + 0.4 ? 'happy' : t > T.flag ? 'worried' : 'neutral';
    K.drawPerson(ctx, 215, 1035, 1.6, { t, pose: 'phone', mood, skin: 2, hair: 3, hairStyle: 'curly', shirt: '#7c5cff', look: 0.6, seed: 5 });
    // big phone mock
    const PX = 640, PY0 = 470, PW = 380, PH = 570;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; H.roundRect(ctx, PX - PW / 2 + 10, PY0 + 14, PW, PH, 44); ctx.fill();
    ctx.fillStyle = '#0b0d1a'; H.roundRect(ctx, PX - PW / 2, PY0, PW, PH, 44); ctx.fill();
    ctx.fillStyle = '#161a30'; H.roundRect(ctx, PX - PW / 2 + 14, PY0 + 14, PW - 28, PH - 28, 34); ctx.fill();
    ctx.fillStyle = '#0b0d1a'; H.roundRect(ctx, PX - 40, PY0 + 22, 80, 18, 9); ctx.fill();
    ctx.save(); H.roundRect(ctx, PX - PW / 2 + 14, PY0 + 14, PW - 28, PH - 28, 34); ctx.clip();
    ctx.fillStyle = '#ffffff'; ctx.font = H.font('bold', 26); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(P.newPost || 'New post', PX, PY0 + 70);
    // photo preview
    const ai = K.popIn(t, T.add + 0.15, 0.45);
    card(PX, PY0 + 380, 1.2, { kind: 'beach', sparkle: 1, ai, flag: t > T.flag && t < T.add + 0.2 ? smooth((t - T.flag) / 0.3) : 0, ok: smooth((t - T.add - 0.3) / 0.4) });
    // bottom sheet: AI signals found + toggle
    const sh = easeOutCubic(clamp((t - T.warn) / 0.45));
    if (sh > 0) {
      const sy = lerp(PY0 + PH, PY0 + PH - 200, sh);
      ctx.fillStyle = '#f5f6fb'; H.roundRect(ctx, PX - PW / 2 + 14, sy, PW - 28, 220, 26); ctx.fill();
      ctx.fillStyle = '#c9cede'; H.roundRect(ctx, PX - 30, sy + 10, 60, 7, 4); ctx.fill();
      star(PX - 128, sy + 50, 15, 1); ctx.fillStyle = '#7c5cff'; ctx.beginPath(); ctx.arc(PX - 128, sy + 50, 4, 0, 7); ctx.fill();
      ctx.fillStyle = '#1a1d33'; ctx.font = H.font('bold', 26); ctx.textAlign = 'left';
      ctx.fillText(P.sheetTitle || 'AI signals found', PX - 105, sy + 52);
      ctx.fillStyle = '#5b6280'; ctx.font = H.font('body', 22); ctx.fillText(P.sheetSub || 'in this file', PX - 105, sy + 84);
      // toggle row
      const on = smooth((t - T.add) / 0.3);
      ctx.fillStyle = '#1a1d33'; ctx.font = H.font('ui', 26); ctx.fillText(P.toggle || 'AI label', PX - 145, sy + 140);
      const tx = PX + 95, ty = sy + 140;
      ctx.fillStyle = H.mixHex('#c4c8d8', ACC, on); H.roundRect(ctx, tx - 38, ty - 22, 76, 44, 22); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(tx - 16 + 32 * on, ty, 18, 0, 7); ctx.fill();
      // finger tap
      const fp = clamp((t - (T.add - 0.6)) / 0.6);
      if (fp > 0 && fp < 1.6) {
        const fx = lerp(PX + 220, tx + 4, easeOutCubic(clamp(fp * 1.4))), fy = lerp(ty + 160, ty + 12, easeOutCubic(clamp(fp * 1.4)));
        ctx.save(); ctx.globalAlpha = 1 - smooth((t - T.add - 0.5) / 0.4);
        ctx.fillStyle = '#e0a77f'; H.roundRect(ctx, fx - 18, fy, 36, 120, 18); ctx.fill();
        ctx.restore();
        if (t > T.add && t < T.add + 0.4) { ctx.strokeStyle = H.rgba(ACC, 1 - (t - T.add) / 0.4); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(tx + 4, ty, 20 + (t - T.add) * 90, 0, 7); ctx.stroke(); }
      }
    }
    // notification banner from the top of the screen
    const nb = easeOutCubic(clamp((t - T.flag) / 0.4));
    if (nb > 0) {
      const ny = lerp(PY0 - 120, PY0 + 50, nb);
      const good = t > T.add + 0.3;
      ctx.fillStyle = good ? '#eafbd0' : '#ffe3e6'; H.roundRect(ctx, PX - PW / 2 + 26, ny, PW - 52, 104, 22); ctx.fill();
      ctx.strokeStyle = good ? ACC : RED; ctx.lineWidth = 3; H.roundRect(ctx, PX - PW / 2 + 26, ny, PW - 52, 104, 22); ctx.stroke();
      // bell
      const bx = PX - 125, by = ny + 52, sw = good ? 0 : Math.sin(t * 14) * 0.25 * Math.exp(-(t - T.flag) * 1.5);
      ctx.save(); ctx.translate(bx, by); ctx.rotate(sw);
      ctx.fillStyle = good ? '#3f8a1f' : RED; ctx.beginPath(); ctx.moveTo(-16, 12); ctx.quadraticCurveTo(-16, -18, 0, -18); ctx.quadraticCurveTo(16, -18, 16, 12); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 16, 5, 0, 7); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#1a1d33'; ctx.textAlign = 'left'; ctx.font = H.font('bold', 24);
      const l1 = good ? (P.goodTitle || 'Eligible again') : (P.flagTitle || 'Not eligible for'), l2 = good ? (P.goodSub || 'for recommendations') : (P.flagSub || 'recommendations');
      ctx.fillText(l1, PX - 95, ny + 38); ctx.font = H.font('body', 22); ctx.fillStyle = '#3b4060'; ctx.fillText(l2, PX - 95, ny + 70);
    }
    ctx.restore();
    if (t > T.add + 0.5) bigStamp(PX, 720, [P.okStamp || 'ELIGIBLE'], (t - T.add - 0.5) / 0.5, ACC, 0.8);
  }
  ctx.restore();
}

// kit with a drawLabel that slides each pill to stay inside x 135..840 (the safe box after the template zoom + camera)
function safeKit(H) {
  const K0 = H.kit, K = Object.create(K0);
  Object.defineProperty(K, 'drawLabel', { value: (c, x, y, k, o = {}) => {
    const sz = o.size || 24;
    c.save(); c.font = H.font('ui', sz); c.letterSpacing = '1px';
    const w = c.measureText(String(o.text || '')).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0);
    c.restore();
    K0.drawLabel(c, H.clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)), y, k, o);
  } });
  return K;
}
