// Scene "detector-flag" (full frame, one beat per mode; promoted to the library from the 2026-12-07 "an AI detector
// flagged a prize-winning story, a review cleared it" explainer). An AI-text detector (a generic boxy scanner machine
// with a lens and a sweeping beam, a plain-text name plate `tool`, never a logo) judges a writer's manuscript in a night
// gallery. The writer and reviewer are generic kit cartoons (never a real person); a quoted speaker is never drawn.
// Fits: AI-detector false-flag / authorship-dispute stories, detector funding / rollout stories.
// Defaults are generic placeholders ("Prize-winning story", "PRIZE", "The Story", "Writer", "Magazine", "Detector",
// "DATE", "Quote goes here.", "Speaker", "$10M", "Site A/B"); pass the story's names, dates, amounts and the verbatim,
// attributed quote exactly. Cue params are narration words ("word#n" = (n+1)th time) or seconds; without them fixed
// fractions of the beat. Pills slide to stay inside x 135-840; empty-text pills are not drawn.
// modes (params.mode):
//  hook   cold open: the scanner's beam is already on a manuscript (`title` on the page, blank by default); a red
//         `stamp` ("AI") slams onto it at ~0.55 s, the trophy on its plinth wobbles, the writer looks shocked; `doc`
//         pill under the page; the name plate shows only when `tool` is passed.
//  story  the writer cheers with a trophy (`prize` pill, `author` pill on winCue; page `title`); a magazine card
//         `outlet` slides in (outletCue); the scanner `tool` drops and sweeps the manuscript, rows turn red one by one
//         except the last (almost all), a meter fills and shows `flag` (flagCue)
//  review the stamped manuscript (`stamp`); `denied` pill by the writer (deniedCue); a review clipboard `review` ticks
//         `drafts` (draftsCue) and `talk` (talkCue) while a reviewer sweeps a magnifier; `date` pill (dateCue); the red
//         stamp falls off and a check stamp `verdict` lands (verdictCue); `alone` pill; trophy back, cheer (keepCue)
//  ceo    the scanner alone on a stage (plate only when `tool` is passed); a text-only quote card `quote` + `by` types
//         in (quoteCue), a warning light blinks; then a half-human / half-AI page slides under the beam, the needle
//         jitters between `human` and `ai` with a "?", `mixed` + `focus` pills (mixedCue)
//  gate   coins pour into the scanner, `amount` counts up (its leading number; "$10M", "$1.5B"), `lead` pill (leadCue);
//         the scanner becomes a gate over a belt to a door with `sites` [2] pills (sitesCue); pages ride through, one
//         gets stopped with a red flag (screenCue); a writer at the start waits with a "?" (seenCue)
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, easeOutCubic, roundRect, rgba } = H;
  const RED = '#ff5a4e', GREEN = '#4ee08a';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';

  // ------------------------------------------------------------------ shared drawing helpers
  function pill(x, y, k, text, o = {}) {
    if (k <= 0.01 || text == null || String(text) === '') return;
    const size = o.size || 28;
    ctx.save();
    const f = H.fitText(ctx, String(text), o.kind || 'ui', size, 16, o.maxW || 640); ctx.font = f.font;
    const w = ctx.measureText(f.text).width + 48, h = size * 1.75;
    x = clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2)); // stay inside x 135-840
    ctx.translate(x, y); const s = Math.min(1.04, k); ctx.scale(s, s);
    roundRect(ctx, -w / 2, -h / 2, w, h, h / 2);
    ctx.fillStyle = o.solid ? (o.color || ACC) : 'rgba(10,12,24,0.92)'; ctx.fill();
    if (!o.solid) { ctx.lineWidth = 2.5; ctx.strokeStyle = o.color || ACC; ctx.stroke(); }
    ctx.fillStyle = o.solid ? '#14160a' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(f.text, 0, 2);
    ctx.restore();
  }
  // manuscript: a page on an easel-style stand, `rows` text bars; red[i] 0..1 tints row i
  function manuscript(x, y, s, o = {}) {
    const W = 250, Hh = 320;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    // back pages
    roundRect(ctx, -W / 2 + 12, -Hh + 10, W, Hh, 10); ctx.fillStyle = '#c9c4b4'; ctx.fill();
    roundRect(ctx, -W / 2 + 6, -Hh + 5, W, Hh, 10); ctx.fillStyle = '#ddd8c8'; ctx.fill();
    roundRect(ctx, -W / 2, -Hh, W, Hh, 10); ctx.fillStyle = '#f6f2e6'; ctx.fill();
    // title
    if (o.title) {
      const f = H.fitText(ctx, String(o.title), 'display', 26, 14, W - 36); ctx.font = f.font;
      ctx.fillStyle = '#1c2033'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, -Hh + 36);
    } else { ctx.fillStyle = '#1c2033'; ctx.fillRect(-60, -Hh + 30, 120, 12); }
    const n = 9, red = o.red || [];
    for (let i = 0; i < n; i++) {
      const yy = -Hh + 72 + i * 26, w = (i % 3 === 2 ? 0.62 : 0.86) * (W - 40);
      const r = clamp(red[i] || 0), g = clamp((o.green || [])[i] || 0);
      ctx.fillStyle = H.mixHex(H.mixHex('#8f93a6', RED, r), GREEN, g);
      roundRect(ctx, -W / 2 + 20, yy, w, 10, 5); ctx.fill();
      if (r > 0.02) { ctx.fillStyle = rgba(RED, 0.18 * r); ctx.fillRect(-W / 2 + 10, yy - 7, W - 20, 24); }
      if (o.mix) { ctx.fillStyle = rgba(i % 2 ? ACC : '#7fb8ff', 0.35); ctx.fillRect(-W / 2 + 10, yy - 7, W - 20, 24); }
    }
    ctx.restore();
  }
  function stand(x, y, s) { // simple wooden stand under the manuscript, feet at y
    ctx.save(); ctx.strokeStyle = '#764d31'; ctx.lineWidth = 12 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 230 * s); ctx.lineTo(x - 100 * s, y); ctx.moveTo(x + 70 * s, y - 230 * s); ctx.lineTo(x + 100 * s, y);
    ctx.moveTo(x, y - 230 * s); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
    K.shadow(ctx, x, y, 220 * s);
  }
  // the detector: a boxy scanner head on an arm; lens at (lx, ly); returns lens pos
  function scanner(x, y, s, o = {}) {
    const tt = o.t ?? t;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // arm up to the ceiling
    if (o.arm !== 0) { ctx.fillStyle = '#3b4260'; ctx.fillRect(-12, -(o.arm || 260), 24, (o.arm || 260) - 60); }
    roundRect(ctx, -130, -90, 260, 130, 26); ctx.fillStyle = '#6b7396'; ctx.fill();
    roundRect(ctx, -130, -90, 260, 44, 22); ctx.fillStyle = '#7d86ab'; ctx.fill();
    // lens
    ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fillStyle = '#20243a'; ctx.fill();
    const glowCol = o.alarm ? RED : ACC;
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fillStyle = glowCol; ctx.fill();
    K.glow(ctx, 0, 0, 80, glowCol, 0.35 + 0.15 * Math.sin(tt * 6));
    ctx.beginPath(); ctx.arc(-8, -8, 7, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fill();
    // blinking LEDs
    for (let i = 0; i < 3; i++) { const on = Math.sin(tt * 5 + i * 2) > 0; ctx.beginPath(); ctx.arc(-95 + i * 20, -66, 5, 0, Math.PI * 2); ctx.fillStyle = on ? ACC : '#3b4260'; ctx.fill(); }
    // warning light on top
    if (o.warn) {
      const on = Math.sin(tt * 7) > 0;
      roundRect(ctx, 70, -122, 36, 32, 8); ctx.fillStyle = on ? '#ffb020' : '#7a5a20'; ctx.fill();
      if (on) K.glow(ctx, 88, -106, 60, '#ffb020', 0.5);
    }
    // name plate
    if (o.name) {
      ctx.font = H.font('ui', 24); const w = ctx.measureText(o.name).width + 30;
      roundRect(ctx, -w / 2, 46, w, 36, 10); ctx.fillStyle = '#20243a'; ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.name, 0, 65);
    }
    ctx.restore();
  }
  function beam(x0, y0, xa, xb, yb, k, col) { // light cone from lens to a span on a surface
    if (k <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(0, y0, 0, yb); g.addColorStop(0, rgba(col, 0.35 * k)); g.addColorStop(1, rgba(col, 0.08 * k));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 - 18, y0); ctx.lineTo(x0 + 18, y0); ctx.lineTo(xb, yb); ctx.lineTo(xa, yb); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function trophy(x, y, s, wob) { // gold cup on a plinth, feet at y; wob = rotation (radians)
    ctx.save(); ctx.translate(x, y);
    roundRect(ctx, -70 * s, -150 * s, 140 * s, 150 * s, 8); ctx.fillStyle = '#d9dce8'; ctx.fill();
    ctx.fillStyle = '#b9bdcc'; ctx.fillRect(25 * s, -150 * s, 45 * s, 150 * s);
    K.shadow(ctx, 0, 0, 180 * s);
    ctx.translate(0, -150 * s); ctx.rotate(wob); ctx.scale(s, s);
    const gold = H.mixHex(ACC, '#ffc43a', 0.6), dark = H.mixHex(gold, '#7a5200', 0.45);
    ctx.fillStyle = dark; roundRect(ctx, -40, -24, 80, 24, 6); ctx.fill();
    ctx.fillStyle = gold; ctx.fillRect(-10, -60, 20, 38);
    ctx.beginPath(); ctx.moveTo(-55, -150); ctx.lineTo(55, -150); ctx.quadraticCurveTo(50, -70, 0, -60); ctx.quadraticCurveTo(-50, -70, -55, -150); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 9; ctx.strokeStyle = gold;
    ctx.beginPath(); ctx.arc(-58, -120, 20, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(58, -120, 20, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(-35, -142, 10, 50);
    ctx.restore();
  }
  function aiStamp(x, y, s, land, text, col = RED) { // rectangular rubber stamp mark
    const k = clamp(land); if (k <= 0) return;
    const sc = 1 + 1.6 * Math.pow(1 - easeOutCubic(clamp(k / 0.5)), 2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.18); ctx.scale(s * sc, s * sc); ctx.globalAlpha = clamp(k / 0.25);
    ctx.font = H.font('display', 120); const w = Math.max(200, ctx.measureText(text).width + 60);
    ctx.lineWidth = 12; ctx.strokeStyle = col; roundRect(ctx, -w / 2, -80, w, 160, 18); ctx.stroke();
    ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 8);
    ctx.restore();
    const b = (k - 0.5) / 0.5;
    if (b > 0 && b < 1) { ctx.save(); ctx.strokeStyle = rgba(col, 1 - b); ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r0 = 150 * s + 40 * b; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.7); ctx.lineTo(x + Math.cos(a) * (r0 + 26), y + Math.sin(a) * (r0 + 26) * 0.7); ctx.stroke(); }
      ctx.restore(); }
  }
  function card(x, y, w, h, title, sub, k) { // small magazine/report card
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); const s = Math.min(1.04, k); ctx.scale(s, s);
    roundRect(ctx, -w / 2, -h / 2, w, h, 14); ctx.fillStyle = '#f4f1e8'; ctx.fill();
    ctx.fillStyle = '#1c2033'; ctx.fillRect(-w / 2 + 20, -h / 2 + 18, w - 40, 8);
    const f = H.fitText(ctx, title, 'display', 30, 16, w - 40); ctx.font = f.font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(f.text, 0, -h / 2 + 56);
    ctx.fillStyle = '#8f93a6'; for (let i = 0; i < 3; i++) { roundRect(ctx, -w / 2 + 24, -h / 2 + 88 + i * 20, (w - 48) * (i === 2 ? 0.6 : 1), 8, 4); ctx.fill(); }
    if (sub) { ctx.fillStyle = RED; ctx.font = H.font('ui', 22); ctx.fillText(sub, 0, h / 2 - 22); }
    ctx.restore();
  }
  function room() {
    K.world.room(ctx, { t, time: 'night', wall: '#262a44', window: false, picture: false, lamp: false, plant: false, floorY: 905 });
  }

  ctx.save();
  if (mode === 'hook') hook();
  else if (mode === 'story') story();
  else if (mode === 'review') review();
  else if (mode === 'ceo') ceo();
  else gate();
  ctx.restore();

  // ======================================================================== hook
  function hook() {
    const tStamp = 0.55;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    K.cameraShake(ctx, t, tStamp + 0.2, 0.45, 14);
    room();
    const MX = 470, feet = 1035;
    stand(MX, feet, 1); manuscript(MX, 870, 0.85, { title: P.title || '', red: Array(9).fill(clamp((t + 0.3) / 0.8)) });
    // trophy wobbles after the stamp
    const wob = t > tStamp + 0.2 ? Math.sin((t - tStamp - 0.2) * 14) * 0.22 * Math.exp(-(t - tStamp - 0.2) * 1.6) : 0;
    trophy(215, feet, 0.85, wob);
    scanner(MX + 10, 545, 0.75, { alarm: t > tStamp, name: P.tool || '', arm: 140 });
    beam(MX + 10, 570, MX - 120, MX + 120, 870, 1, t > tStamp ? RED : ACC);
    // scan line on the page
    const sy = 610 + ((t * 420) % 250);
    if (t < tStamp + 0.3) { ctx.fillStyle = rgba(ACC, 0.9); ctx.fillRect(MX - 105, sy, 210, 5); }
    aiStamp(MX, 740, 0.75, (t - tStamp) / 0.5, String(P.stamp || 'AI'));
    // writer, shocked
    K.drawPerson(ctx, 760, feet, 1.45, { t, pose: t > tStamp + 0.15 ? 'shrug' : 'stand', mood: t > tStamp + 0.15 ? 'shocked' : 'happy', skin: 4, hair: 0, hairStyle: 'short', shirt: '#3d8bd9', flip: true, look: -0.8, seed: 21 });
    pill(MX, 960, K.popIn(t, 0.05, 0.4), String(P.doc || 'Prize-winning story'), { size: 30 });
  }

  // ======================================================================== story
  function story() {
    const T = { win: at(P.winCue, D * 0.12), outlet: at(P.outletCue, D * 0.55), flag: at(P.flagCue, D * 0.75) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: T.outlet, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 470, y: 740 }]);
    room();
    const MX = 470, feet = 1035;
    // confetti during the win
    const cf = clamp((t - T.win + 0.2) / 0.3) * (1 - clamp((t - T.outlet) / 0.8));
    if (cf > 0) for (let i = 0; i < 26; i++) {
      const hx = H.hash(i, 3), hy = H.hash(i, 7), y = 380 + ((t * (90 + hx * 80) + hy * 600) % 640);
      ctx.fillStyle = rgba([ACC, '#7fb8ff', '#ff8fb1'][i % 3], 0.85 * cf);
      ctx.save(); ctx.translate(100 + hx * 800, y); ctx.rotate(t * 3 + i); ctx.fillRect(-6, -3, 12, 6); ctx.restore();
    }
    stand(MX, feet, 1);
    const scanK = clamp((t - T.flag + 0.3) / 0.4);
    const prog = clamp((t - T.flag) / Math.max(1.2, D - T.flag - 1.2));
    const red = []; for (let i = 0; i < 9; i++) red.push(i === 8 ? 0 : clamp(prog * 9 - i));
    manuscript(MX, 870, 0.85, { title: String(P.title || 'The Story'), red });
    // the writer cheers with a trophy until the scanner arrives
    const worried = t > T.flag + 0.6;
    K.drawPerson(ctx, 760, feet, 1.45, { t, pose: worried ? 'shrug' : (t > T.win ? 'cheer' : 'stand'), mood: worried ? 'worried' : 'happy', skin: 4, hair: 0, hairStyle: 'short', shirt: '#3d8bd9', flip: true, look: -0.8, seed: 21 });
    trophy(215, feet, 0.85, 0);
    const wp = K.popIn(t, T.win - 0.1, 0.45);
    pill(220, 690, wp, String(P.prize || 'PRIZE'), { solid: true, size: 28 });
    pill(720, 600, K.popIn(t, T.win + 0.6, 0.45) * (1 - clamp((t - T.outlet) / 0.4)), String(P.author || 'Writer'), { size: 24, maxW: 270 });
    // magazine card slides in
    const ok = K.popIn(t, T.outlet - 0.1, 0.45);
    card(730, 585, 210, 180, String(P.outlet || 'Magazine'), '', ok);
    // scanner drops in
    const drop = easeOutCubic(scanK);
    if (scanK > 0) {
      scanner(MX + 10, lerp(380, 545, drop), 0.75, { alarm: prog > 0.3, name: P.tool || 'Detector', arm: 140 });
      beam(MX + 10, 570, MX - 120, MX + 120, 870, drop, prog > 0.3 ? RED : ACC);
      const sy = 610 + prog * 250;
      if (prog < 1) { ctx.fillStyle = rgba(ACC, 0.9); ctx.fillRect(MX - 105, sy, 210, 5); }
    }
    // meter
    const mk = K.popIn(t, T.flag + 0.3, 0.45);
    if (mk > 0) {
      ctx.save(); ctx.translate(MX, 960); const s = Math.min(1.04, mk); ctx.scale(s, s);
      roundRect(ctx, -110, -46, 220, 92, 14); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = RED; ctx.stroke();
      roundRect(ctx, -90, 6, 180, 20, 10); ctx.fillStyle = '#3b4260'; ctx.fill();
      roundRect(ctx, -90, 6, 180 * prog * (8 / 9) + 1, 20, 10); ctx.fillStyle = RED; ctx.fill();
      const f = H.fitText(ctx, String(P.flag || 'Flagged'), 'ui', 26, 16, 200); ctx.font = f.font;
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, 0, -20);
      ctx.restore();
    }
  }

  // ======================================================================== review
  function review() {
    const T = { denied: at(P.deniedCue, D * 0.05), drafts: at(P.draftsCue, D * 0.25), talk: at(P.talkCue, D * 0.4),
      date: at(P.dateCue, D * 0.55), verdict: at(P.verdictCue, D * 0.72), keep: at(P.keepCue, D * 0.88) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    room();
    const MX = 300, feet = 1035;
    stand(MX, feet, 0.9);
    const peel = clamp((t - T.verdict + 0.4) / 0.5);
    const grn = clamp((t - T.verdict) / 0.6);
    manuscript(MX, 900, 0.9, { title: '', red: Array(9).fill(1 - grn), green: Array(9).fill(grn) });
    // old AI stamp falls away on the verdict
    if (peel < 1) { ctx.save(); ctx.translate(0, peel * peel * 500); ctx.globalAlpha = 1 - peel; aiStamp(MX, 760, 0.7, 1, String(P.stamp || 'AI')); ctx.restore(); }
    if (grn > 0) K.drawStamp(ctx, MX, 850, 1.05, { kind: 'check', text: String(P.verdict || 'HUMAN'), land: grn / 1 });
    // writer: denies, then cheers when keeping the prize
    const cheer = t > T.keep - 0.1;
    K.drawPerson(ctx, 150, feet, 1.15, { t, pose: cheer ? 'cheer' : (t > T.verdict ? 'stand' : 'shrug'), mood: t > T.verdict ? 'happy' : 'worried', skin: 4, hair: 0, hairStyle: 'short', shirt: '#3d8bd9', look: 0.6, seed: 21 });
    pill(300, 560, K.popIn(t, T.denied - 0.1, 0.4) * (1 - clamp((t - T.date) / 0.4)), String(P.denied || 'Denies it'), { size: 28 });
    // reviewer with clipboard on the right
    const cx = 660; ctx.save(); ctx.translate(0, 80);
    roundRect(ctx, cx - 150, 440, 300, 330, 18); ctx.fillStyle = '#764d31'; ctx.fill();
    roundRect(ctx, cx - 135, 470, 270, 285, 10); ctx.fillStyle = '#f4f1e8'; ctx.fill();
    roundRect(ctx, cx - 45, 426, 90, 34, 10); ctx.fillStyle = '#9aa0b8'; ctx.fill();
    ctx.fillStyle = '#1c2033'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    { const f = H.fitText(ctx, String(P.review || 'Review'), 'display', 32, 18, 250); ctx.font = f.font; ctx.fillText(f.text, cx, 510); }
    ctx.fillStyle = ACC; ctx.fillRect(cx - 45, 534, 90, 6);
    const rows = [[P.drafts || 'Drafts', T.drafts], [P.talk || 'Interviews', T.talk]];
    rows.forEach(([txt, tc], i) => {
      const k = clamp((t - tc + 0.15) / 0.35), y = 590 + i * 80;
      ctx.beginPath(); ctx.arc(cx - 100, y, 22, 0, Math.PI * 2); ctx.fillStyle = k > 0.5 ? GREEN : '#c9ccd8'; ctx.fill();
      if (k > 0) { ctx.save(); ctx.strokeStyle = '#0b2a17'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
        ctx.moveTo(cx - 111, y); ctx.lineTo(cx - 103, y + 9 * Math.min(1, k * 2)); if (k > 0.5) ctx.lineTo(cx - 103 + 16 * (k - 0.5) * 2, y + 9 - 20 * (k - 0.5) * 2); ctx.stroke(); ctx.restore(); }
      ctx.globalAlpha = 0.35 + 0.65 * k; ctx.fillStyle = '#1c2033'; ctx.textAlign = 'left';
      const f = H.fitText(ctx, String(txt), 'ui', 28, 16, 190); ctx.font = f.font; ctx.fillText(f.text, cx - 68, y + 1); ctx.globalAlpha = 1;
    });
    // magnifier sweeping the drafts
    const mg = clamp((t - T.drafts + 0.4) / 0.4) * (1 - clamp((t - T.verdict) / 0.4));
    if (mg > 0) {
      const ang = t * 2.2, mx = cx + Math.cos(ang) * 70, my = 700 + Math.sin(ang * 1.3) * 18;
      ctx.save(); ctx.globalAlpha = mg; ctx.lineWidth = 9; ctx.strokeStyle = '#3b4260';
      ctx.beginPath(); ctx.arc(mx, my, 34, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,230,255,0.25)'; ctx.fill(); ctx.stroke();
      ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(mx + 24, my + 24); ctx.lineTo(mx + 56, my + 56); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    K.drawPerson(ctx, 830, feet, 1.1, { t, pose: 'stand', mood: 'neutral', skin: 1, hair: 3, hairStyle: 'bun', shirt: '#6a5acd', flip: true, look: -0.6, seed: 33 });
    // date + verdict pills
    pill(660, 900, K.popIn(t, T.date - 0.1, 0.4), String(P.date || 'DATE'), { size: 28, solid: true });
    pill(487, 985, K.popIn(t, T.verdict + 0.7, 0.4), String(P.alone || ''), { size: 26 });
    // trophy back by the writer
    const tk = K.popIn(t, T.keep - 0.1, 0.5);
    if (tk > 0) { ctx.save(); ctx.translate(165, 760); ctx.scale(Math.min(1.05, tk), Math.min(1.05, tk)); trophy(0, 0, 0.55, 0); ctx.restore(); }
  }

  // ======================================================================== ceo
  function ceo() {
    const T = { quote: at(P.quoteCue, D * 0.12), mixed: at(P.mixedCue, D * 0.62) };
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    room();
    const mixK = easeOutCubic(clamp((t - T.mixed + 0.3) / 0.6));
    const SX = lerp(487, 300, mixK), SY = 860;
    // stage spotlight on the machine
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const cone = ctx.createLinearGradient(0, 720, 0, 1035); cone.addColorStop(0, rgba('#fff3c0', 0.14)); cone.addColorStop(1, rgba('#fff3c0', 0.02));
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(SX - 60, 720); ctx.lineTo(SX + 60, 720); ctx.lineTo(SX + 200, 1035); ctx.lineTo(SX - 200, 1035); ctx.closePath(); ctx.fill(); ctx.restore();
    // quote card (text only; the speaker is never drawn)
    const qk = K.popIn(t, T.quote - 0.15, 0.45);
    if (qk > 0) {
      ctx.save(); ctx.translate(487, 605); const s = Math.min(1.03, qk); ctx.scale(s, s);
      const W = 740;
      const shown = K.typewriter(String(P.quote || 'Quote goes here.'), t, 30, T.quote);
      const lines = H.wrap(ctx, String(P.quote || 'Quote goes here.'), 'display', 38, W - 70);
      const hh = 50 + lines.length * 48 + 52;
      roundRect(ctx, -W / 2, -hh / 2, W, hh, 22); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
      ctx.font = H.font('display', 38); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      let left = shown.length;
      lines.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, left)); left -= ln.length + 1; ctx.fillText(part, -W / 2 + 35, -hh / 2 + 48 + i * 48); });
      ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.fillText('\u2014 ' + String(P.by || 'Speaker'), -W / 2 + 35, hh / 2 - 32);
      ctx.restore();
    }
    // the detector, warning light blinking once the quote is up
    scanner(SX, SY, 0.8, { warn: t > T.quote + 0.5, name: P.tool || '', arm: 0 });
    if (mixK > 0) {
      beam(SX, SY + 30, SX - 90, SX + 90, 1035, mixK, ACC);
      manuscript(lerp(-150, SX, mixK), 1040, 0.42, { mix: true });
      const gx = 690, gk = K.popIn(t, T.mixed + 0.3, 0.4);
      if (gk > 0) {
        ctx.save(); ctx.translate(gx, 960); const s = Math.min(1.04, gk) * 0.9; ctx.scale(s, s);
        roundRect(ctx, -120, -110, 240, 150, 18); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#ffb020'; ctx.stroke();
        ctx.lineWidth = 14; ctx.lineCap = 'round';
        ctx.strokeStyle = '#7fb8ff'; ctx.beginPath(); ctx.arc(0, 10, 80, Math.PI, Math.PI * 1.5); ctx.stroke();
        ctx.strokeStyle = ACC; ctx.beginPath(); ctx.arc(0, 10, 80, Math.PI * 1.5, Math.PI * 2); ctx.stroke();
        const ang = Math.PI * 1.5 + Math.sin(t * 5.3) * 0.9 * Math.min(1, gk);
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(Math.cos(ang) * 66, 10 + Math.sin(ang) * 66); ctx.stroke();
        ctx.font = H.font('ui', 22); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#7fb8ff'; ctx.fillText(String(P.human || 'HUMAN'), -62, 28); ctx.fillStyle = ACC; ctx.fillText(String(P.ai || 'AI'), 82, 28);
        ctx.font = H.font('display', 40); ctx.fillStyle = '#ffb020'; ctx.fillText('?', 0, -62);
        ctx.restore();
      }
      pill(670, 790, K.popIn(t, T.mixed, 0.4), String(P.mixed || 'Mixed text'), { size: 30, solid: true });
      pill(670, 860, K.popIn(t, T.mixed + 0.8, 0.4), String(P.focus || ''), { size: 24, maxW: 330 });
    }
  }

  // ======================================================================== gate
  function gate() {
    const T = { money: at(P.moneyCue, D * 0.05), lead: at(P.leadCue, D * 0.2), sites: at(P.sitesCue, D * 0.42),
      screen: at(P.screenCue, D * 0.58), seen: at(P.seenCue, D * 0.85) };
    const pan = easeOutCubic(clamp((t - T.sites + 0.5) / 0.9));
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    room();
    const SX = 487, feet = 1035;
    const p1 = 1 - pan;
    if (p1 > 0.01) {
      ctx.save(); ctx.globalAlpha = p1;
      for (let i = 0; i < 16; i++) {
        const st = T.money - 0.3 + i * 0.2; const u = clamp((t - st) / 0.9);
        if (u <= 0 || u >= 1) continue;
        const hx = H.hash(i, 11);
        K.drawCoin(ctx, lerp(180 + hx * 600, SX, u), lerp(700, 900, u), 0.8 * (1 - 0.4 * u), { spin: t * 6 + i });
      }
      scanner(SX, 900, 1.1, { name: P.tool || 'Detector', arm: 0 });
      ctx.restore();
      const ak = K.popIn(t, T.money - 0.1, 0.45) * p1;
      if (ak > 0) {
        const amt = String(P.amount || '$10M'), m = amt.match(/[\d,]+(?:\.\d+)?/);
        const raw = m ? parseFloat(m[0].replace(/,/g, '')) : 0, dec = m ? (m[0].split('.')[1] || '').length : 0;
        const v = raw * easeOutCubic(clamp((t - T.money) / 1.2));
        const cur = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
        ctx.save(); ctx.globalAlpha = clamp(p1); ctx.translate(SX, 590); const s = Math.min(1.05, ak); ctx.scale(s, s);
        roundRect(ctx, -170, -60, 340, 120, 20); ctx.fillStyle = 'rgba(10,12,24,0.94)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = ACC; ctx.stroke();
        ctx.font = H.font('display', 76); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        { const f = H.fitText(ctx, m ? amt.replace(m[0], cur) : amt, 'display', 76, 36, 300); ctx.font = f.font; ctx.fillText(f.text, 0, 4); } ctx.restore();
      }
      pill(SX, 700, K.popIn(t, T.lead - 0.1, 0.4) * p1, String(P.lead || ''), { size: 28 });
    }
    if (pan <= 0.01) return;
    ctx.save(); ctx.globalAlpha = pan;
    const sites = (P.sites || ['Site A', 'Site B']).slice(0, 2);
    const BY = 940, DX = 760;
    roundRect(ctx, 60, BY, 760, 30, 15); ctx.fillStyle = '#3b4260'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 4;
    for (let k = 0; k < 16; k++) { const x = 60 + ((k * 50 + t * 110) % 760); ctx.beginPath(); ctx.moveTo(x, BY + 5); ctx.lineTo(x - 10, BY + 25); ctx.stroke(); }
    roundRect(ctx, DX - 70, 700, 140, 240, 12); ctx.fillStyle = '#4f8f8a'; ctx.fill();
    roundRect(ctx, DX - 56, 716, 112, 224, 8); ctx.fillStyle = '#20243a'; ctx.fill();
    K.glow(ctx, DX, 820, 120, ACC, 0.15);
    ctx.restore();
    sites.forEach((st, i) => pill(DX - 20, 580 + i * 62, K.popIn(t, T.sites - 0.1 + i * 0.6, 0.4), String(st), { size: 26, maxW: 240 }));
    ctx.save(); ctx.globalAlpha = pan;
    const alarm = t > T.screen - 0.2 && t < T.screen + 1.6;
    scanner(SX - 40, 760, 0.75, { alarm, name: P.tool || '', arm: 200 });
    beam(SX - 40, 785, SX - 110, SX + 30, BY, pan, alarm ? RED : ACC); ctx.restore();
    const GX = SX - 40, SPEED = 170;
    for (let i = 0; i < 5; i++) {
      const st = T.screen - 1.0 + i * 0.75; const tt = t - st; if (tt < 0) continue;
      const stop = i === 2;
      let x = 250 + tt * SPEED;
      if (stop) x = Math.min(x, GX);
      if (x > DX - 30 && !stop) continue;
      ctx.save(); ctx.globalAlpha = pan;
      manuscript(x, BY - 2, 0.32, { red: stop && x >= GX ? Array(9).fill(1) : [], green: !stop && x > GX + 30 ? Array(9).fill(1) : [] });
      ctx.restore();
      if (stop && x >= GX) {
        const fk = K.popIn(t, st + (GX - 250) / SPEED, 0.35);
        if (fk > 0) { ctx.save(); ctx.translate(GX + 55, BY - 110); ctx.scale(Math.min(1, fk), Math.min(1, fk));
          ctx.strokeStyle = '#d9dce8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70); ctx.stroke();
          ctx.fillStyle = RED; ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(50, -55); ctx.lineTo(0, -40); ctx.closePath(); ctx.fill(); ctx.restore(); }
      }
    }
    const w = t > T.seen - 0.2;
    K.drawPerson(ctx, 175, feet, 1.05, { t, pose: w ? 'shrug' : 'stand', mood: w ? 'worried' : 'neutral', skin: 2, hair: 1, hairStyle: 'long', shirt: '#e07a5f', look: 0.7, seed: 44 });
    const qk = K.popIn(t, T.seen - 0.1, 0.4);
    if (qk > 0) { ctx.save(); ctx.font = H.font('display', 90); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = clamp(qk); ctx.fillText('?', 175, 690 - 10 * Math.sin(t * 3)); ctx.restore(); }
  }
}
