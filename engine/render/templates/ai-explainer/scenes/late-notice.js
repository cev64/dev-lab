// Scene "late-notice" (full frame, 1 beat; first used 2026-12-30: a policy took effect in September, users were
// emailed around Christmas). Night room: a big wall calendar shows the `from` date with a `fromLabel` pill; on toCue
// its pages flip fast to `to` (a small decorated tree pops in the corner: holiday season) while an envelope flies in
// and opens into a letter with a `subject`; a `gap` pill with a spinning clock lands on gapCue; on lineCue the
// letter's highlighted `line` types in and the cartoon reader shrugs. Generic: no logos, sender is text only.
// Fits: "the change happened months before anyone was told", late notices, quiet policy updates, "no action needed".
// params: from ("SEP 29"), fromLabel ("Took effect"), to ("DEC"), toLabel ("Email arrives"), gap ("Months later"),
//         subject ("Policy update"), line ("No action is needed"), tree (true), cues fromCue, toCue, gapCue, lineCue
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const at = (w, d) => { const v = w ? info.timeOf(w) : null; return v == null ? d : v; };
  const tFrom = at(P.fromCue, D * 0.2) - 0.3;
  const tTo = at(P.toCue, D * 0.5) - 0.5;
  const tGap = at(P.gapCue, D * 0.65) - 0.2;
  const tLine = at(P.lineCue, D * 0.85) - 0.6;
  const rr = (x, y, w, h, r, f) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = f; ctx.fill(); };

  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tTo, zoom: 1.03, x: 420, y: 700 }, { t: tTo + 1.2, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.02, x: 487, y: 710 }]);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: false });

  // ---------- calendar (left wall) ----------
  const CX = 250, CY0 = 440, CW = 300, CH = 270;
  const months = [P.from || 'SEP 29', 'OCT', 'NOV', P.to || 'DEC'];
  const flip = clamp((t - tTo) / 1.1); // 0..1 across the flips
  const idx = Math.min(3, Math.floor(flip * 3.999));
  const sub = (flip * 3.999) % 1;
  const calPop = K.popIn(t, 0.05, 0.4);
  ctx.save(); ctx.translate(CX, CY0); ctx.scale(Math.min(1.04, calPop), Math.min(1.04, calPop)); ctx.translate(-CX, -CY0);
  // nail + string
  ctx.fillStyle = '#9aa3c4'; ctx.beginPath(); ctx.arc(CX, CY0 - 18, 6, 0, Math.PI * 2); ctx.fill();
  K.shadow(ctx, CX, CY0 + CH + 10, CW * 0.8, 0.2);
  rr(CX - CW / 2, CY0, CW, CH, 16, '#f4f1e8');
  const drawPage = (label, y0, h) => {
    const parts = String(label).split(' ');
    rr(CX - CW / 2, y0, CW, 70, 16, '#e0525f'); ctx.fillStyle = '#e0525f'; ctx.fillRect(CX - CW / 2, y0 + 40, CW, 30);
    ctx.font = H.font('display', 44); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(parts[0], CX, y0 + 37);
    if (parts[1]) { ctx.font = H.font('display', 120); ctx.fillStyle = '#1b1f3b'; ctx.fillText(parts[1], CX, y0 + 70 + (h - 70) / 2 + 6); }
    else {
      // month grid (no day number)
      for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) rr(CX - CW / 2 + 26 + c * 36, y0 + 92 + r * 40, 26, 24, 5, (idx === 3 && r === 3 && c === 3) ? ACC : '#d8d3c4');
    }
  };
  drawPage(months[idx], CY0, CH);
  // flipping page (lifts away) during the flip
  if (flip > 0 && flip < 1 && idx < 3) {
    const lift = sub;
    ctx.save(); ctx.globalAlpha = 1 - lift;
    ctx.translate(CX, CY0); ctx.scale(1, 1 - lift * 0.9); ctx.rotate(-lift * 0.25); ctx.translate(-CX, -CY0);
    rr(CX - CW / 2, CY0, CW, CH, 16, '#ffffff'); drawPage(months[idx], CY0, CH);
    ctx.restore();
  }
  ctx.restore();
  const fp = K.popIn(t, tFrom, 0.4) * (1 - smooth((t - tTo) / 0.3));
  if (fp > 0) K.drawLabel(ctx, CX, CY0 + CH + 64, fp, { text: P.fromLabel || 'Took effect', size: 24, accent: true });
  const tp = K.popIn(t, tTo + 1.1, 0.4);
  if (tp > 0) K.drawLabel(ctx, CX, CY0 + CH + 64, tp, { text: P.toLabel || 'Email arrives', size: 24, accent: true });

  // ---------- holiday tree (corner) ----------
  if (P.tree !== false) {
    const tr = K.popIn(t, tTo + 0.3, 0.5);
    if (tr > 0) {
      ctx.save(); ctx.translate(130, 1040); ctx.scale(tr * 0.9, tr * 0.9);
      K.shadow(ctx, 0, 0, 110);
      rr(-10, -30, 20, 30, 4, '#6b4a35');
      [[0, -170, 46], [0, -120, 62], [0, -70, 78]].forEach(([x, y, w]) => { ctx.beginPath(); ctx.moveTo(x, y - 50); ctx.lineTo(x + w / 2 + 6, y + 28); ctx.lineTo(x - w / 2 - 6, y + 28); ctx.closePath(); ctx.fillStyle = '#2f8a5a'; ctx.fill(); });
      for (let i = 0; i < 6; i++) { const on = Math.floor(t * 3 + i) % 2 === 0; ctx.beginPath(); ctx.arc(-24 + (i % 3) * 24, -140 + Math.floor(i / 3) * 60 + (i % 2) * 14, 5, 0, Math.PI * 2); ctx.fillStyle = on ? '#ffd76b' : '#ff6b7d'; ctx.fill(); }
      ctx.fillStyle = '#ffd76b'; ctx.beginPath(); ctx.arc(0, -224, 10, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // ---------- envelope -> letter (right) ----------
  const LX = 640, LY = 455, LW = 400, LH = 300;
  const fly = H.phase(t, tTo + 0.2, tTo + 1.0, H.easeOutCubic);
  const open = H.phase(t, tTo + 1.0, tTo + 1.5);
  const rise = H.phase(t, tTo + 1.3, tTo + 2.0, H.easeOutCubic);
  if (fly > 0) {
    const ex = lerp(1150, LX, fly), ey = lerp(380, 760, fly) - Math.sin(fly * Math.PI) * 120;
    // letter (rises out of the envelope and grows to the card)
    if (rise > 0) {
      const w = lerp(240, LW, rise), h = lerp(140, LH, rise), x = LX - w / 2, y = lerp(ey - 160, LY, rise);
      ctx.save();
      K.shadow(ctx, LX, y + h + 10, w * 0.7, 0.18);
      rr(x, y, w, h, 16, '#ffffff');
      ctx.globalAlpha = smooth((rise - 0.5) / 0.5);
      // header: mail icon + subject
      rr(x, y, w, 64, 16, '#2b3157'); ctx.fillStyle = '#2b3157'; ctx.fillRect(x, y + 40, w, 24);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; roundRect(ctx, x + 22, y + 20, 34, 24, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 22, y + 22); ctx.lineTo(x + 39, y + 35); ctx.lineTo(x + 56, y + 22); ctx.stroke();
      const sf = H.fitText(ctx, P.subject || 'Policy update', 'bold', 28, 18, w - 100);
      ctx.font = sf.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(sf.text, x + 72, y + 33);
      for (let i = 0; i < 4; i++) rr(x + 28, y + 96 + i * 30, (w - 56) * (i === 3 ? 0.6 : 0.9 - 0.08 * (i % 2)), 12, 6, '#d6d9e4');
      // the highlighted line
      const lt = clamp((t - tLine) / 0.9);
      if (lt > 0) {
        const txt = String(P.line || 'No action is needed');
        const n = Math.round(txt.length * lt);
        ctx.font = H.font('bold', 32); ctx.textAlign = 'left';
        const fullW = ctx.measureText(txt).width;
        const ly = y + h - 58;
        rr(x + 18, ly - 30, Math.min(w - 36, fullW + 28) * smooth(lt / 0.4), 60, 12, rgba(ACC, 0.35));
        ctx.fillStyle = '#1b1f3b'; ctx.fillText(txt.slice(0, n), x + 32, ly + 2);
      }
      ctx.restore();
    }
    // envelope
    const ea = 1 - smooth((rise - 0.6) / 0.4);
    if (ea > 0) {
      ctx.save(); ctx.globalAlpha = ea; ctx.translate(ex, ey); ctx.rotate((1 - fly) * -0.5);
      rr(-120, -75, 240, 150, 14, '#f4f1e8');
      ctx.fillStyle = '#e2ddcf'; ctx.beginPath(); ctx.moveTo(-120, 75); ctx.lineTo(0, -5); ctx.lineTo(120, 75); ctx.closePath(); ctx.fill();
      // flap opens up
      ctx.save(); ctx.scale(1, 1 - 2 * open);
      ctx.fillStyle = '#d6d0bf'; ctx.beginPath(); ctx.moveTo(-120, -75); ctx.lineTo(0, 15); ctx.lineTo(120, -75); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.restore();
    }
  }

  // ---------- gap pill + clock ----------
  const gp = K.popIn(t, tGap, 0.45);
  if (gp > 0) {
    K.drawLabel(ctx, LX - 60, 900, gp, { text: P.gap || 'Months later', size: 30, accent: true });
    ctx.save(); ctx.translate(LX - 290, 880); ctx.scale(gp * 0.62, gp * 0.62);
    K.drawClock(ctx, 0, 65, 1, { t, speed: 6 * (1 - smooth((t - tGap - 1.5) / 0.8)), hour: 9, shadow: false });
    ctx.restore();
  }

  // ---------- reader ----------
  const shrug = t > tLine + 0.4;
  K.drawPerson(ctx, 835, 1040, 1.2, { t, pose: shrug ? 'shrug' : (t > tTo + 1.4 ? 'phone' : 'stand'), mood: shrug ? 'worried' : 'neutral', skin: 2, hair: 3, shirt: '#e07a4f', hairStyle: 'short', seed: 3, look: -0.5, flip: true });
}
