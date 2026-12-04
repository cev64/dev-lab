// Scene "alarm-coin" (full frame, one beat per mode; promoted to the library from the 2026-12-04 "AI-found encryption
// flaws warning + a crypto coin's price slide" explainer). A security warning and a coin that tumbles: a night security
// hall with an alarm box on the wall (`box1` / `box2`), a giant padlock (= encryption) and a big gold coin with a
// plain text `symbol` (a currency sign or letter, never a logo). Kit characters only; companies and agencies appear
// as plain text pills, never logos or seals; no real people.
// Fits: security / encryption warnings, "switch to the new lock" (quantum-safe, patches) advisories, joint industry
// statements, a coin / stock / price sliding after a scare, "X runs on Y" dependency beats, "what's not known" caveats.
// Defaults are generic placeholders ("$" coin, "DATE", "AGENCIES", "Company A".., "PRICE DROP", an illustrative line,
// "Quote goes here"); pass the story's names, dates, prices and attributed wording exactly. The price line is always
// illustrative (`board` says so), never data.
// modes (one beat each; cue params are narration words, "word#n" = (n+1)th time, or seconds; without them,
// fractions of the beat):
//   hook      : cold open. Sirens spinning at frame 0, a robot + two people already pulling the alarm lever down
//               (slams ~0.4 s); the coin topples off its pedestal, bounces and settles; `pill` (EXPERTS) over the
//               pullers, red arrow + `low` pill (PRICE DROP) by ~1.7 s.
//   agencies  : calm hall. Rumour bubbles (`rumours` [<=3]) rise from a small crowd and grey out on newCue; `date` pill
//               (dateCue); a generic domed building + `agency` pill (agencyCue); two robots + `companies` pill carry an
//               envelope (`envelope`) to it (companyCue / findCue); a padlock with a warning sign + `affects` pill
//               (lockCue).
//   statement : part A: old padlock (`oldLabel`) slides out, a glowing `newLock` padlock drops in, `who` pill (whoCue),
//               `stamp1` lands (nowCue). Part B (signCue): a `docTitle` (JOINT / STATEMENT) sheet, `names` [<=9] pills
//               pop in a 3x3 grid between nameCue and endCue, signatures draw, `stamp2` lands (asapCue).
//   price     : a price board titled `board` with an illustrative falling line; the coin bounces on a dashed `floor`
//               line `bounces` times (from floorCue), `day` pill (dayCue); `lowest` pill (lowCue); optional `early` tag at
//               the line's start (earlyCue; off unless passed). Two worried people below.
//   link      : the coin with a "?" (coinCue); a chain to a padlock + `runs` pill (encCue); sirens flicker + `ap` pill
//               (apCue), the coin shakes (shakeCue); then an attributed paraphrase card `who` / `says` (whoCue; text
//               types from saysCue).
//   unknown   : dim hall; `head` pill (headCue); padlock + shield check + card `who` / `says` (whoCue, saysCue); a sealed
//               envelope `what` with a big "?" and an hourglass `status` pill (whatCue).
// Pills slide to stay inside x 135-840; cards are <= 700 px wide.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (w == null || w === '') return d; if (typeof w === 'number') return w; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const mode = P.mode || 'hook';
  const RED = '#ff5a52', GOLD = '#f5a524', GOLD_D = '#b86e0c', GOLD_L = '#ffd27a';
  const FY = 900;

  // ---------- helpers ----------
  const panel = (x, y, w, h, stroke) => {
    roundRect(ctx, x - w / 2, y - h / 2, w, h, 24); ctx.fillStyle = 'rgba(8,10,24,0.93)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = stroke; roundRect(ctx, x - w / 2, y - h / 2, w, h, 24); ctx.stroke();
  };
  const pill = (x, y, k, text, o = {}) => { if (k <= 0) return; K.drawLabel(ctx, x, y, Math.min(1.04, k), { text, size: o.size || 28, dot: !o.accent, accent: !!o.accent }); };
  const coin = (x, y, r, o = {}) => {           // centre-anchored gold coin with a B-bar glyph
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
    ctx.beginPath(); ctx.arc(r * 0.05, r * 0.07, r, 0, Math.PI * 2); ctx.fillStyle = GOLD_D; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2); ctx.fillStyle = GOLD_L; ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill();
    const sym = P.symbol == null ? '$' : String(P.symbol);
    if (sym) { const f = H.fitText(ctx, sym, 'display', r * 1.0, r * 0.4, r * 1.25); ctx.font = f.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = GOLD_D; ctx.fillText(f.text, 0, r * 0.06); }
    ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.ellipse(-r * 0.42, -r * 0.45, r * 0.18, r * 0.08, -0.7, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.restore();
  };
  const hall = (o = {}) => {
    const dimK = o.dim || 0;
    let g = ctx.createLinearGradient(0, 0, 0, FY);
    g.addColorStop(0, mixHex('#1d2448', '#000000', dimK)); g.addColorStop(1, mixHex('#2a3260', '#000000', dimK));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, 1480, FY + 200);
    g = ctx.createLinearGradient(0, FY, 0, 1920);
    g.addColorStop(0, mixHex('#1a1f3d', '#000000', dimK)); g.addColorStop(1, '#0a0c1a');
    ctx.fillStyle = g; ctx.fillRect(-200, FY, 1480, 1300);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
    for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(487 + i * 60, FY); ctx.lineTo(487 + i * 230, 1920); ctx.stroke(); }
    for (let j = 0; j < 6; j++) { const y = FY + 18 * j * j + 20 * j; ctx.beginPath(); ctx.moveTo(-200, y); ctx.lineTo(1280, y); ctx.stroke(); }
    for (let i = 0; i < 7; i++) { roundRect(ctx, -40 + i * 170, 330, 150, FY - 360, 10); ctx.fillStyle = 'rgba(255,255,255,0.025)'; ctx.fill(); }
    // sirens
    const on = o.sirens || 0;
    for (const [sx, sy] of [[150, 430], [825, 430]]) {
      roundRect(ctx, sx - 40, sy - 6, 80, 22, 6); ctx.fillStyle = '#2b2f45'; ctx.fill();
      ctx.beginPath(); ctx.arc(sx, sy - 6, 34, Math.PI, 0); ctx.closePath(); ctx.fillStyle = on > 0 ? mixHex('#5a3a48', RED, on) : '#5a3a48'; ctx.fill();
      if (on > 0) {
        const k = 0.6 + 0.4 * Math.sin(t * 14);
        K.glow(ctx, sx, sy - 20, 120, RED, 0.55 * k * on);
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const a = t * 5.5 + (sx > 487 ? Math.PI : 0);
        for (const off of [0, Math.PI]) {
          const aa = a + off, gr = ctx.createRadialGradient(sx, sy - 20, 10, sx, sy - 20, 620);
          gr.addColorStop(0, rgba(RED, 0.3 * on)); gr.addColorStop(1, rgba(RED, 0));
          ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(sx, sy - 20); ctx.arc(sx, sy - 20, 620, aa - 0.22, aa + 0.22); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
    }
    if (on > 0) { ctx.fillStyle = rgba(RED, (0.07 + 0.05 * Math.sin(t * 14)) * on); ctx.fillRect(-200, -200, 1480, 2400); }
  };
  const pedestal = (x, w, top) => {
    K.shadow(ctx, x, 1000, w * 1.4);
    roundRect(ctx, x - w / 2, top, w, 1000 - top, 10); ctx.fillStyle = '#353c66'; ctx.fill();
    roundRect(ctx, x - w / 2 - 14, top - 14, w + 28, 24, 8); ctx.fillStyle = '#4a5388'; ctx.fill();
  };
  const envelope = (x, y, s, text, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const EW = 220, EH = 140;
    roundRect(ctx, -EW / 2, -EH, EW, EH, 10); ctx.fillStyle = '#f2ead8'; ctx.fill();
    ctx.strokeStyle = '#c9bfa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-EW / 2 + 6, -EH + 6); ctx.lineTo(0, -EH * 0.42); ctx.lineTo(EW / 2 - 6, -EH + 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -EH * 0.42, 20, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -EH * 0.42, 11, 0, Math.PI * 2); ctx.fillStyle = '#b83a34'; ctx.fill();
    if (text) { const f = H.fitText(ctx, String(text).toUpperCase(), 'ui', 22, 14, 200); ctx.font = f.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3b3a4a'; ctx.fillText(f.text, 0, -24); }
    ctx.restore();
  };
  const hourglass = (x, y, tt, col) => {
    ctx.save(); ctx.translate(x, y);
    const turn = Math.max(0, tt) % 2.4; ctx.rotate(turn > 2 ? smooth((turn - 2) / 0.4) * Math.PI : 0);
    ctx.fillStyle = col; ctx.fillRect(-16, -24, 32, 5); ctx.fillRect(-16, 19, 32, 5);
    ctx.beginPath(); ctx.moveTo(-12, -19); ctx.lineTo(12, -19); ctx.lineTo(2, 0); ctx.lineTo(12, 19); ctx.lineTo(-12, 19); ctx.lineTo(-2, 0); ctx.closePath();
    ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke();
    ctx.restore();
  };
  const textCard = (x, y, w, k, head, body, shown, o = {}) => {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.03, k), Math.min(1.03, k));
    const pad = o.icon ? 150 : 40;
    let size = 38, lines; for (; size >= 28; size -= 2) { lines = H.wrap(ctx, body, 'bold', size, w - pad - 40); if (lines.length <= 3) break; }
    const h = 70 + lines.length * size * 1.18 + 30;
    panel(0, 0, w, h, o.stroke || rgba(ACC, 0.9));
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 26); ctx.fillStyle = o.headCol || ACC; ctx.fillText(String(head).toUpperCase(), -w / 2 + pad, -h / 2 + 44);
    ctx.font = H.font('bold', size); ctx.fillStyle = '#ffffff';
    let left = shown == null ? body.length : shown;
    lines.forEach((ln, j) => { const part = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; ctx.fillText(part, -w / 2 + pad, -h / 2 + 88 + size * 0.5 + j * size * 1.18); });
    if (o.icon) o.icon(-w / 2 + 80, h / 2 - 26);
    ctx.restore();
  };

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);

  // =====================================================================================================
  if (mode === 'hook') {
    K.cameraShake(ctx, t, 0.35, 0.5, 9);
    hall({ sirens: 1 });
    // alarm box on the wall
    const BX = 250, BY = 470, BW = 220, BH = 190;
    roundRect(ctx, BX - BW / 2 + 6, BY + 8, BW, BH, 18); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    roundRect(ctx, BX - BW / 2, BY, BW, BH, 18); ctx.fillStyle = '#d8423c'; ctx.fill();
    roundRect(ctx, BX - BW / 2 + 14, BY + 14, BW - 28, 70, 10); ctx.fillStyle = '#f4f1ea'; ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#b02f2a';
    ctx.font = H.font('display', 26); ctx.fillText(String(P.box1 || 'ENCRYPTION'), BX, BY + 36);
    ctx.font = H.font('display', 22); ctx.fillText(String(P.box2 || 'ALARM'), BX, BY + 64);
    // lever: pivot in the box, handle swings from up-right to down (already moving at frame 0)
    const pull = H.easeOutBack ? H.easeOutBack(clamp((t + 0.25) / 0.65)) : smooth(clamp((t + 0.25) / 0.65));
    const ang = lerp(-1.25, 0.55, pull);       // radians from straight down... measured from +x axis below
    const PX = BX, PY = BY + 130, L = 150;
    const hx = PX + Math.cos(ang) * L, hy = PY + Math.sin(ang) * L;
    ctx.strokeStyle = '#2b2f45'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(PX, PY); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.strokeStyle = '#9aa3c8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(PX, PY); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.beginPath(); ctx.arc(PX, PY, 16, 0, Math.PI * 2); ctx.fillStyle = '#2b2f45'; ctx.fill();
    ctx.beginPath(); ctx.arc(hx, hy, 26, 0, Math.PI * 2); ctx.fillStyle = '#ff7a6e'; ctx.fill();
    ctx.beginPath(); ctx.arc(hx - 7, hy - 7, 8, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill();
    // pullers: robot reaching the handle + two people
    const slam = 0.4;
    K.drawPerson(ctx, 120, 1035, 1.0, { t, pose: t > slam ? 'point' : 'stand', mood: 'worried', skin: 1, hair: 3, shirt: 0, hairStyle: 'curly', look: 0.6, seed: 31 });
    K.drawRobot(ctx, 300, 1032, 1.05, { t, state: 'working', seed: 32 });
    K.drawPerson(ctx, 450, 1035, 1.0, { t, pose: t > slam ? 'point' : 'stand', mood: 'worried', skin: 3, hair: 1, shirt: 2, hairStyle: 'bun', look: 0.7, seed: 33 });
    pill(290, 760 + K.bob(t, 3, 1.3, 0), K.popIn(t, 0.0, 0.35), String(P.pill || 'EXPERTS'), { accent: true });

    // coin on its pedestal: topples right, falls, bounces, settles on the floor
    const PDX = 640, TOP = 760;
    pedestal(PDX, 170, TOP);
    const R = 100;
    const tip = clamp((t - 0.15) / 0.45);            // tipping over the edge
    const fall = clamp((t - 0.6) / 0.55);            // falling
    let cx, cy, rot;
    const restX = 750, restY = 1012 - R;
    if (t < 0.6) { cx = PDX + 40 * smooth(tip); cy = TOP - 14 - R + Math.sin(t * 30) * 3 * (1 - tip); rot = 0.5 * smooth(tip) + Math.sin(t * 24) * 0.05 * (1 - tip); }
    else if (t < 1.15) { const u = fall; cx = lerp(PDX + 40, restX - 20, u); cy = lerp(TOP - 14 - R, restY, u * u); rot = 0.5 + 3.2 * u; }
    else {
      const bt = t - 1.15;                               // two damped bounces then rest
      const b1 = 0.42, b2 = 0.26;
      let hgt = 0;
      if (bt < b1) hgt = 90 * 4 * (bt / b1) * (1 - bt / b1);
      else if (bt < b1 + b2) { const u = (bt - b1) / b2; hgt = 30 * 4 * u * (1 - u); }
      cx = lerp(restX - 20, restX, smooth(clamp(bt / (b1 + b2)))); cy = restY - hgt; rot = 3.7 + 1.2 * smooth(clamp(bt / (b1 + b2)));
    }
    K.shadow(ctx, cx, 1012, 160 * (0.6 + 0.4 * clamp(1 - (restY - cy) / 300)));
    coin(cx, cy, R, { rot });
    // dust puffs at first impact
    const dI = t - 1.15;
    if (dI > 0 && dI < 0.8) {
      for (let i = 0; i < 6; i++) { const a = Math.PI + (i / 5) * Math.PI, rr = 40 + 110 * smooth(dI / 0.8); ctx.beginPath(); ctx.arc(restX - 20 + Math.cos(a) * rr, 1010 + Math.sin(a) * rr * 0.35, 18 * (1 - dI / 0.8), 0, Math.PI * 2); ctx.fillStyle = rgba('#c9cfe8', 0.5 * (1 - dI / 0.8)); ctx.fill(); }
    }
    // red down arrow + TWO-YEAR LOW
    const ak = K.popIn(t, Math.min(1.3, D * 0.4), 0.4);
    if (ak > 0) {
      ctx.save(); ctx.translate(640, 560 + K.bob(t, 4, 1.5, 1)); ctx.scale(Math.min(1.04, ak), Math.min(1.04, ak));
      ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(-26, -70); ctx.lineTo(26, -70); ctx.lineTo(26, -10); ctx.lineTo(54, -10); ctx.lineTo(0, 46); ctx.lineTo(-54, -10); ctx.lineTo(-26, -10); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    pill(640, 690, K.popIn(t, Math.min(1.7, D * 0.5), 0.4), String(P.low || 'PRICE DROP'), { size: 30 });
  }

  // =====================================================================================================
  if (mode === 'agencies') {
    hall({});
    const tNewV = at(P.newCue, D * 0.30) - 0.2;
    const tDate = at(P.dateCue, D * 0.38) - 0.25;
    const tAg = at(P.agencyCue, D * 0.51) - 0.3;
    const tCo = at(P.companyCue, D * 0.62) - 0.5;
    const tFind = at(P.findCue, D * 0.71) - 0.2;
    const tLock = at(P.lockCue, D * 0.85) - 0.3;
    // rumour crowd (left), fades out after newCue
    const crowdA = 1 - smooth(clamp((t - tAg) / 0.6));
    if (crowdA > 0) {
      ctx.save(); ctx.globalAlpha = crowdA;
      const crowd = [{ x: 150, sk: 0, h: 2, sh: 4, hs: 'short' }, { x: 290, sk: 2, h: 4, sh: 1, hs: 'long' }, { x: 430, sk: 4, h: 0, sh: 3, hs: 'curly' }];
      crowd.forEach((p, i) => K.drawPerson(ctx, p.x, 1035, 1.0, { t, pose: 'phone', mood: 'worried', skin: p.sk, hair: p.h, shirt: p.sh, hairStyle: p.hs, seed: 40 + i }));
      const rum = (P.rumours || ['Is it true?', 'What happened?', 'Who knows?']).slice(0, 3);
      rum.forEach((r, i) => {
        const k = K.popIn(t, 0.1 + i * 0.5, 0.45);
        if (k <= 0) return;
        const pop = 1; const grey = smooth(clamp((t - tNewV) / 0.5));
        const x = [250, 480, 360][i], y = [760, 700, 640][i] + K.bob(t, 6, 1.1, i);
        ctx.save(); ctx.setLineDash([10, 8]);
        ctx.font = H.font('bold', 30); const w = ctx.measureText(r).width + 50;
        ctx.translate(x, y); ctx.scale(Math.min(1.04, k) * pop, Math.min(1.04, k) * pop);
        roundRect(ctx, -w / 2, -36, w, 72, 36); ctx.fillStyle = 'rgba(230,232,255,0.14)'; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(230,232,255,0.6)'; ctx.stroke();
        ctx.setLineDash([]); ctx.globalAlpha *= 1 - 0.55 * grey; ctx.fillStyle = '#e8eaff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(r, 0, 2);
        ctx.restore();
      });
      ctx.restore();
    }
    // date pill
    { ctx.save(); ctx.globalAlpha = 1 - smooth(clamp((t - tLock) / 0.3)); pill(270, 545, K.popIn(t, tDate, 0.4), String(P.date || 'DATE'), { accent: true }); ctx.restore(); }
    // domed agency building (generic: no seal, no flag)
    const bk = smooth(clamp((t - tAg) / 0.6));
    if (bk > 0) {
      const GX = 690, GY = 1005, rise = (1 - bk) * 80;
      ctx.save(); ctx.globalAlpha = bk; ctx.translate(0, rise);
      K.shadow(ctx, GX, GY, 380);
      roundRect(ctx, GX - 190, GY - 40, 380, 40, 6); ctx.fillStyle = '#8f98c4'; ctx.fill();
      roundRect(ctx, GX - 170, GY - 250, 340, 210, 6); ctx.fillStyle = '#c9cfe8'; ctx.fill();
      for (let i = 0; i < 6; i++) { roundRect(ctx, GX - 150 + i * 56, GY - 236, 24, 190, 8); ctx.fillStyle = '#e8ebf7'; ctx.fill(); }
      ctx.beginPath(); ctx.moveTo(GX - 190, GY - 250); ctx.lineTo(GX + 190, GY - 250); ctx.lineTo(GX, GY - 320); ctx.closePath(); ctx.fillStyle = '#aeb6dc'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(GX, GY - 320, 95, 90, 0, Math.PI, 0); ctx.fillStyle = '#d7dcf0'; ctx.fill();
      roundRect(ctx, GX - 8, GY - 440, 16, 36, 6); ctx.fillStyle = '#d7dcf0'; ctx.fill();
      roundRect(ctx, GX - 34, GY - 110, 68, 70, 8); ctx.fillStyle = '#3a4370'; ctx.fill();
      ctx.restore();
      pill(680, 560, K.popIn(t, tAg + 0.2, 0.4), String(P.agency || 'SECURITY AGENCIES'), { size: 26 });
    }
    // AI-company robots carry the envelope to the building
    if (t > tCo) {
      const u = clamp((t - tCo) / 1.4);
      const ease = H.easeOutCubic(u);
      const r1x = lerp(-80, 330, ease), r2x = lerp(-230, 190, ease);
      const walk = u < 1 ? t * 1.4 : undefined;
      K.drawRobot(ctx, r2x, 1032, 0.95, { t, state: u < 1 ? 'working' : 'idle', seed: 51 });
      K.drawRobot(ctx, r1x, 1032, 0.95, { t, state: u < 1 ? 'working' : 'happy', seed: 52 });
      void walk;
      { ctx.save(); ctx.globalAlpha = 1 - smooth(clamp((t - tLock) / 0.3)); pill(lerp(-150, 260, ease), 770, K.popIn(t, tCo + 0.5, 0.4), String(P.companies || 'AI COMPANIES'), { size: 26 }); ctx.restore(); }
      // envelope: carried, then flies to the door
      const fk = clamp((t - tFind) / 0.8);
      const ex = fk <= 0 ? r1x + 70 : lerp(400, 690, H.easeInOutCubic(fk));
      const ey = fk <= 0 ? 880 : lerp(880, 880 - 120 * Math.sin(fk * Math.PI), 1) ;
      const es = fk <= 0 ? 0.7 : lerp(0.7, 0.85, fk);
      envelope(ex, ey + (fk >= 1 ? 0 : 0), es, P.envelope || 'FINDINGS', Math.sin(t * 3) * 0.05 * (1 - fk));
    }
    // affected padlock + warning
    const lk = K.popIn(t, tLock, 0.5);
    if (lk > 0) {
      ctx.save(); ctx.translate(230, 780); ctx.scale(Math.min(1.04, lk), Math.min(1.04, lk));
      K.glow(ctx, 0, -60, 150, RED, 0.25);
      const wob = Math.sin((t - tLock) * 18) * 0.06 * Math.exp(-Math.max(0, t - tLock) * 1.5);
      ctx.rotate(wob); K.drawLock(ctx, 0, 0, 1.3, { open: 0, shadow: false });
      ctx.restore();
      ctx.save(); ctx.translate(345, 730); ctx.scale(Math.min(1.04, lk) * 0.55, Math.min(1.04, lk) * 0.55);
      K.drawWarning(ctx, 0, 0, 1, { pulse: 0.5 + 0.5 * Math.sin(t * 6), shadow: false });
      ctx.restore();
      pill(300, 610, K.popIn(t, tLock + 0.3, 0.4), String(P.affects || 'LOCKS IN USE TODAY'), { size: 24 });
    }
  }

  // =====================================================================================================
  if (mode === 'statement') {
    hall({});
    const tWhoS = Math.max(0, at(P.whoCue, D * 0.02 + 0.2) - 0.2);
    const tNow = at(P.nowCue, D * 0.41) - 0.05;
    const tSign = at(P.signCue, D * 0.53) - 0.6;
    const tName = at(P.nameCue ?? P.signCue, D * 0.53) - 0.2;
    const tEnd = at(P.endCue, D * 0.80);
    const tAsap = at(P.asapCue, D * 0.92) - 0.1;
    const outA = smooth(clamp((t - tSign) / 0.5));
    // ---- part A: lock swap ----
    if (outA < 1) {
      ctx.save(); ctx.globalAlpha = 1 - outA; ctx.translate(0, -outA * 60);
      pedestal(487, 220, 820);
      const sw = clamp((t - (tWhoS + 0.8)) / 1.6);            // old lock slides out left
      const oldX = lerp(487, -150, H.easeInOutCubic(sw));
      ctx.save(); ctx.translate(oldX, 806); ctx.globalAlpha *= 1 - 0.5 * sw;
      K.drawLock(ctx, 0, 0, 1.7, { open: 0.25 * sw, shadow: false }); ctx.restore();
      const oldK = 1 - sw;
      if (oldK > 0.05) { ctx.save(); ctx.globalAlpha *= oldK; ctx.font = H.font('ui', 24); ctx.fillStyle = '#c9cfe8'; ctx.textAlign = 'center'; ctx.fillText(String(P.oldLabel ?? 'OLD'), oldX, 840); ctx.restore(); }
      const dn = clamp((t - (tWhoS + 2.0)) / 1.0);            // new glowing lock drops in
      if (dn > 0) {
        const y = lerp(420, 806, H.easeOutCubic(dn));
        K.glow(ctx, 487, y - 100, 220, ACC, 0.35 * dn);
        ctx.save(); ctx.translate(487, y); K.drawLock(ctx, 0, 0, 1.8, { open: 0, shadow: false }); ctx.restore();
        pill(487, 604, K.popIn(t, tWhoS + 3.0, 0.4), String(P.newLock || 'NEW LOCK'), { accent: true, size: 30 });
      }
      pill(487, 545, K.popIn(t, tWhoS, 0.4), String(P.who || 'AGENCY: SWITCH NOW'), { size: 28 });
      K.drawPerson(ctx, 180, 1035, 1.05, { t, pose: t > tNow ? 'point' : 'stand', mood: 'neutral', skin: 2, hair: 0, shirt: 1, hairStyle: 'short', look: 0.6, seed: 61 });
      K.drawPerson(ctx, 800, 1035, 1.05, { t, pose: 'stand', mood: 'neutral', skin: 0, hair: 4, shirt: 3, hairStyle: 'long', flip: true, look: -0.6, seed: 62 });
      if (t > tNow) K.drawStamp(ctx, 730, 790, 0.85, { kind: 'check', text: String(P.stamp1 || 'NOW'), land: (t - tNow) / 0.5 });
      ctx.restore();
    }
    // ---- part B: joint statement ----
    const bk = smooth(clamp((t - tSign) / 0.5));
    if (bk > 0) {
      ctx.save(); ctx.globalAlpha = bk;
      const docK = K.popIn(t, tSign, 0.5);
      ctx.save(); ctx.translate(487, 1010); ctx.scale(Math.min(1.03, docK), Math.min(1.03, docK));
      K.drawDocument(ctx, 0, 0, 1.7, { lines: 6, sign: clamp((t - tEnd + 0.4) / 1.0), seal: t > tEnd });
      ctx.restore();
      ctx.font = H.font('display', 30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3b3a4a';
      const title = P.docTitle || ['JOINT', 'STATEMENT'], tl = (Array.isArray(title) ? title : [title]).slice(0, 2).map(String);
      if (docK > 0.6) tl.forEach((s, j) => { const f = H.fitText(ctx, s, 'display', 26, 16, 200); ctx.font = f.font; ctx.fillText(f.text, 470, 760 + j * 30 + (tl.length === 1 ? 15 : 0)); });
      const names = (P.names || ['Company A', 'Company B', 'Company C', 'Company D', 'Company E', 'Company F']).slice(0, 9);
      const span = Math.max(0.8, tEnd - tName);
      names.forEach((n, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const k = K.popIn(t, tName + (i / Math.max(1, names.length - 1)) * span * 0.9, 0.35);
        pill(225 + col * 262, 545 + row * 58, k, n, { size: 26 });
      });
      // signers either side of the sheet with pens
      K.drawPerson(ctx, 175, 1035, 1.05, { t, pose: 'point', mood: 'neutral', skin: 4, hair: 2, shirt: 2, hairStyle: 'bun', look: 0.6, seed: 63 });
      K.drawRobot(ctx, 820, 1032, 1.0, { t, state: t > tAsap ? 'happy' : 'working', seed: 64, flip: true });
      if (t > tAsap) K.drawStamp(ctx, 560, 1000, 0.95, { kind: 'check', text: String(P.stamp2 || 'ASAP'), land: (t - tAsap) / 0.5 });
      ctx.restore();
    }
  }

  // =====================================================================================================
  if (mode === 'price') {
    hall({});
    const tDay = at(P.dayCue, D * 0.03 + 0.2) - 0.2;
    const tFloor = at(P.floorCue, D * 0.18) - 0.1;
    const tLow = at(P.lowCue, D * 0.57) - 0.2;
    const tEarly = at(P.earlyCue, D * 0.89) - 0.2;
    // board
    const BX0 = 135, BX1 = 840, BY0 = 470, BY1 = 900;
    roundRect(ctx, BX0 - 12, BY0 - 12, BX1 - BX0 + 24, BY1 - BY0 + 24, 26); ctx.fillStyle = '#2b2f45'; ctx.fill();
    roundRect(ctx, BX0, BY0, BX1 - BX0, BY1 - BY0, 18); ctx.fillStyle = '#0d1124'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(BX0, BY0 + i * 73); ctx.lineTo(BX1, BY0 + i * 73); ctx.stroke(); }
    for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(BX0 + i * 88, BY0); ctx.lineTo(BX0 + i * 94, BY1); ctx.stroke(); }
    ctx.font = H.font('ui', 24); ctx.fillStyle = '#9aa3c8'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    { const s = String(P.board || 'PRICE (ILLUSTRATIVE LINE)'), f = H.fitText(ctx, s, 'ui', 24, 16, BX1 - BX0 - 44); ctx.font = f.font; ctx.fillText(f.text, BX0 + 22, BY0 + 32); }
    // floor line
    const FLY = 830;
    ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = rgba(RED, 0.85); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(BX0 + 10, FLY); ctx.lineTo(BX1 - 10, FLY); ctx.stroke(); ctx.restore();
    // falling line (fixed shape; draws in fast at the start)
    const pts = [[150, 560], [220, 580], [280, 565], [350, 630], [410, 615], [480, 680], [540, 670], [600, 740], [660, 730], [720, 800]];
    ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    K.pathDraw(ctx, pts, clamp((t + 0.6) / 1.4)); ctx.restore();
    // the coin bounces on the floor line several times
    const n = +P.bounces || 3;
    const bt = t - tFloor;
    let cy = FLY - 46, cx = 760;
    if (bt < 0) { const u = clamp((t + 0.6) / 1.4); const p = K.pathPoint ? K.pathPoint(pts, u) : pts[pts.length - 1]; cx = p[0] + 30; cy = p[1] - 46; }
    else {
      const per = 0.75, k = Math.floor(bt / per);
      if (k < n) { const u = (bt % per) / per; cy = FLY - 46 - 120 * (1 - k * 0.25) * 4 * u * (1 - u); }
      cx = 760;
    }
    coin(cx, cy, 44, { rot: Math.sin(t * 2) * 0.15 });
    if (bt > 0 && bt < n * 0.75 + 0.3) {
      const u = (bt % 0.75) / 0.75; if (u < 0.2) { K.glow(ctx, 760, FLY, 80, RED, 0.5 * (1 - u / 0.2)); }
    }
    pill(330, FLY - 10, K.popIn(t, tFloor, 0.4), String(P.floor || 'BELOW KEY LEVEL'), { size: 28 });
    pill(300, 600, K.popIn(t, tDay, 0.4), String(P.day || 'DATE'), { accent: true, size: 26 });
    pill(620, 600, K.popIn(t, tLow, 0.4), String(P.lowest || 'LOWEST IN MONTHS'), { size: 26 });
    // early-year marker at the start of the line
    const ek = P.early ? K.popIn(t, tEarly, 0.45) : 0;   // off unless the script passes `early`
    if (ek > 0) {
      K.glow(ctx, 150, 560, 60, ACC, 0.6 * Math.min(1, ek));
      ctx.beginPath(); ctx.arc(150, 560, 13 * Math.min(1.1, ek), 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      pill(330, 700, ek, String(P.early || ''), { accent: true, size: 26 });
      ctx.save(); ctx.globalAlpha = Math.min(1, ek); ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(150, 574); ctx.lineTo(220, 652); ctx.stroke(); ctx.restore();
    }
    // two worried people below the board
    K.drawPerson(ctx, 165, 1035, 0.9, { t, pose: t > tLow ? 'shrug' : 'stand', mood: 'worried', skin: 1, hair: 2, shirt: 4, hairStyle: 'short', look: 0.4, seed: 71 });
    K.drawPerson(ctx, 830, 1035, 0.9, { t, pose: 'phone', mood: 'worried', skin: 3, hair: 0, shirt: 1, hairStyle: 'long', flip: true, look: -0.3, seed: 72 });
  }

  // =====================================================================================================
  if (mode === 'link') {
    const tCoin = at(P.coinCue, D * 0.03 + 0.2) - 0.2;
    const tEnc = at(P.encCue, D * 0.20) - 0.4;
    const tAp = at(P.apCue, D * 0.31) - 0.2;
    const tShake = at(P.shakeCue, D * 0.46) - 0.1;
    const tWho = at(P.whoCue, D * 0.59) - 0.3;
    const tSays = at(P.saysCue, D * 0.70) - 0.2;
    const alarm = t > tAp && t < tWho + 0.5 ? smooth(clamp((t - tAp) / 0.4)) * (1 - smooth(clamp((t - tWho) / 0.5))) : 0;
    hall({ sirens: alarm });
    pedestal(330, 200, 920);
    const shake = t > tShake && t < tShake + 1.2 ? Math.sin((t - tShake) * 40) * 10 * (1 - (t - tShake) / 1.2) : 0;
    const CX = 330 + shake, CY = 920 - 14 - 120;
    coin(CX, CY, 120, { rot: shake * 0.01 });
    // "?" bubble
    const qk = K.popIn(t, tCoin, 0.4), qOut = smooth(clamp((t - tEnc) / 0.4));
    if (qk > 0 && qOut < 1) { ctx.save(); ctx.globalAlpha = 1 - qOut; K.drawSpeechBubble(ctx, 450, 690, 1, { text: '?', size: 60, tail: 'left', pop: Math.min(1.05, qk) }); ctx.restore(); }
    // chain + padlock
    const ck = clamp((t - tEnc) / 0.7);
    if (ck > 0) {
      const LX = 690, LY = 960;
      const n = 6;
      for (let i = 0; i < n; i++) {
        if (i / n > ck) break;
        const u = (i + 0.5) / n, x = lerp(450, LX - 40, u), y = lerp(800, LY - 80, u) + Math.sin(u * Math.PI) * 30;
        ctx.save(); ctx.translate(x, y); ctx.rotate(i % 2 ? 0.6 : -0.3);
        ctx.strokeStyle = '#b8bfdc'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 22, 12, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      const lk = K.popIn(t, tEnc + 0.4, 0.45);
      if (lk > 0) { ctx.save(); ctx.translate(LX, LY); ctx.scale(Math.min(1.04, lk), Math.min(1.04, lk)); K.glow(ctx, 0, -70, 140, ACC, 0.25); K.drawLock(ctx, 0, 0, 1.4, { open: 0 }); ctx.restore(); }
      pill(660, 720, K.popIn(t, tEnc + 0.5, 0.4), String(P.runs || 'IT RUNS ON ENCRYPTION'), { accent: true, size: 26 });
    }
    // AP pill -> analyst card
    const apOut = smooth(clamp((t - tWho) / 0.4));
    if (apOut < 1) { ctx.save(); ctx.globalAlpha = 1 - apOut; pill(487, 560, K.popIn(t, tAp, 0.4), String(P.ap || 'REPORT: THE WARNING SHOOK IT'), { size: 26 }); ctx.restore(); }
    const says = String(P.says || 'Quote or attributed paraphrase goes here');
    textCard(487, 560, 700, K.popIn(t, tWho, 0.45), String(P.who || 'Analyst'), says, K.typewriter(says, t, 34, P.saysCue != null ? tSays : tWho + 0.5).length);
    // worried bystanders with small coins
    K.drawPerson(ctx, 860, 1035, 0.85, { t, pose: 'shrug', mood: 'worried', skin: 2, hair: 3, shirt: 0, hairStyle: 'curly', flip: true, look: -0.5, seed: 81 });
  }

  // =====================================================================================================
  if (mode === 'unknown') {
    hall({ dim: 0.25 });
    const tHead = at(P.headCue, D * 0.07) - 0.6;
    const tWho = at(P.whoCue, D * 0.22) - 0.3;
    const tSays = at(P.saysCue, D * 0.34) - 0.2;
    const tWhat = at(P.whatCue, D * 0.65) - 0.3;
    pill(487, 540, K.popIn(t, Math.max(0, tHead), 0.4), String(P.head || "WHAT'S NOT KNOWN"), { accent: true, size: 30 });
    // padlock + shield on the left
    pedestal(270, 190, 910);
    ctx.save(); ctx.translate(270, 896); K.drawLock(ctx, 0, 0, 1.5, { open: 0, shadow: false }); ctx.restore();
    const shk = K.popIn(t, tWho + 0.3, 0.4);
    if (shk > 0) { ctx.save(); ctx.translate(380, 820); ctx.scale(Math.min(1.04, shk) * 0.7, Math.min(1.04, shk) * 0.7); K.drawShield(ctx, 0, 0, 1, { check: clamp((t - tSays - 1.2) / 0.5), shadow: false }); ctx.restore(); }
    const says = String(P.says || 'Statement goes here');
    textCard(487, 635, 700, K.popIn(t, tWho, 0.45), String(P.who || 'Officials say'), says, K.typewriter(says, t, 28, tSays).length);
    // sealed envelope + ?
    const ek = clamp((t - tWhat) / 0.9);
    const SX = 700, SY = 900;
    roundRect(ctx, SX - 80, SY - 10, 160, 20, 8); ctx.fillStyle = '#4a5388'; ctx.fill();
    roundRect(ctx, SX - 10, SY + 10, 20, 90, 6); ctx.fillStyle = '#353c66'; ctx.fill();
    K.shadow(ctx, SX, 1000, 150);
    if (ek > 0) {
      const y = lerp(700, SY - 12, H.easeOutCubic(ek)), rot = Math.sin((1 - ek) * 7) * 0.25 * (1 - ek);
      envelope(SX, y, 1, P.what || 'What was found?', rot);
      const qk = K.popIn(t, tWhat + 0.9, 0.4);
      if (qk > 0) { ctx.save(); ctx.translate(SX + 105, SY - 150 + K.bob(t, 5, 1.2, 0)); ctx.scale(Math.min(1.05, qk), Math.min(1.05, qk)); ctx.font = H.font('display', 110); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 0); ctx.restore(); }
      const sk = K.popIn(t, tWhat + 1.4, 0.4);
      if (sk > 0) {
        const txt = String(P.status || 'NOT DISCLOSED');
        ctx.font = H.font('display', 30); const w = Math.min(820, ctx.measureText(txt).width + 100), hw = w * 0.85 / 2;
        ctx.save(); ctx.translate(clamp(SX - 40, 135 + hw, Math.max(135 + hw, 840 - hw)), 1000); ctx.scale(Math.min(1, sk) * 0.85, Math.min(1, sk) * 0.85);
        roundRect(ctx, -w / 2, -32, w, 64, 32); ctx.fillStyle = 'rgba(10,12,22,0.9)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, -w / 2 + 76, 3);
        hourglass(-w / 2 + 40, 0, t - tWhat - 1.8, ACC);
        ctx.restore();
      }
    }
    K.drawPerson(ctx, 120, 1035, 0.95, { t, pose: 'shrug', mood: 'neutral', skin: 1, hair: 3, shirt: 0, hairStyle: 'curly', look: 0.5, seed: 91 });
  }

  ctx.restore();
}

// pills clamped to stay inside x 135-840 (the safe box after the template zoom)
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
