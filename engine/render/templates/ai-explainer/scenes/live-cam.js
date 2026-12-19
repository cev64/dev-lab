// Scene "live-cam" (full frame, one beat per mode). A chat assistant that SEES through a phone camera while it listens
// and talks (live video / full-duplex video). First used 2026-12-19 (a chat app's live-video voice mode).
// Fits: "an AI assistant can now watch your camera / screen live" stories; vision features of voice assistants.
// Cartoon only: a generic person, a generic phone with a viewfinder cone, the kit robot as the AI. No logos; the app
// and model are plain-text pills. Defaults are neutral placeholders ("New model", "The company", "This week").
// `live` (default "LIVE") is the viewfinder tag in every mode.
// modes (params.mode, default hook):
//   hook    cold open: person points a phone at a half-built flat-pack shelf; viewfinder brackets + LIVE pill; three
//           chips (`chips`, lit together = at once); the AI's bubble (`bubble`); the side panel slides in, tick.
//   story   a person with a phone (left), the robot AI (right) with `name` pill (nameCue), `date` + `by` pills
//           (dateCue); a floating viewfinder card shows a camera view (camCue, `cam`) then a shared screen (shareCue,
//           `share`); signal dots run phone -> card -> robot; `chips` light one by one (chipCues) then `together`.
//   then    phase A: the earlier model (robot, visor dark), `oldName` / `oldWhen` pills (oldWhenCue), `can` chips
//           ticked (canCues) and `cant` chip crossed (seeCue); phase B (nowCue): yoga room, a phone on the floor
//           watches a person whose pose wobbles from startCue (default 0.6 s before wobbleCue), the AI bubble
//           (`bubble`, on wobbleCue) and a `says` attribution pill (saysCue).
//   help    phase A: stuck person + flat-pack pieces + `object` pill (shelfCue), points the camera (pointCue), `steps`
//           tick while the shelf builds (stepCue); phase B (travelCue): dusk street + `place` pill, a menu board in
//           made-up squiggle script, the phone's view translates it into `menu` lines + `translated` pill (menuCue).
//   caveat  phase A: big phone, a `toggle` switch flips `on` (switchCue) and the camera view wakes up (LIVE);
//           phase B (misreadCue): tiny-text sign, magnifier, puzzled robot, `misread` pill; phase C (keptCue): a
//           storage box takes video frames, clock, `kept` pill + `unstated` chip.
// cues: narration words ("word#n" = (n+1)th time) or scene seconds; else fractions of the duration.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba } = H;
  const N = K.NEUTRAL, TAU = Math.PI * 2, RED = '#ff5a52';
  const mode = P.mode || 'hook';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.08, k), Object.assign({ text, size: o.size || 30 }, o)); };
  const tick = (x, y, r, k = 1, col = ACC) => {
    if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.1, k), Math.min(1.1, k));
    circle(0, 0, r, col); ctx.strokeStyle = '#10131f'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.45, 0); ctx.lineTo(-r * 0.12, r * 0.35); ctx.lineTo(r * 0.5, -r * 0.4); ctx.stroke(); ctx.restore();
  };
  const cross = (x, y, r, k = 1) => {
    if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.1, k), Math.min(1.1, k));
    circle(0, 0, r, RED); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = r * 0.26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * 0.38, -r * 0.38); ctx.lineTo(r * 0.38, r * 0.38); ctx.moveTo(r * 0.38, -r * 0.38); ctx.lineTo(-r * 0.38, r * 0.38); ctx.stroke(); ctx.restore();
  };
  // chip with an icon: pill + tick / cross / dot on its left
  const chip = (x, y, k, text, kind, o = {}) => {
    if (k <= 0) return;
    const size = o.size || 30;
    ctx.save(); ctx.font = H.font('ui', size); const w = ctx.measureText(text).width + size * 1.4; ctx.restore();
    pill(x + size * 0.6, y, k, text, { size, accent: !!o.accent });
    const ix = x + size * 0.6 - w / 2 - size * 0.55, iy = y - size * 0.875;
    if (kind === 'tick') tick(ix, iy, size * 0.6, k);
    else if (kind === 'cross') cross(ix, iy, size * 0.6, k);
  };
  // viewfinder corner brackets around a box + LIVE pill
  const brackets = (x0, y0, x1, y1, k, live) => {
    if (k <= 0) return;
    const L = 46, a = clamp(k);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = ACC; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const g = (1 - Math.min(1, k)) * 30;
    const corners = [[x0 - g, y0 - g, 1, 1], [x1 + g, y0 - g, -1, 1], [x0 - g, y1 + g, 1, -1], [x1 + g, y1 + g, -1, -1]];
    for (const [cx, cy, dx, dy] of corners) { ctx.beginPath(); ctx.moveTo(cx + dx * L, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy + dy * L); ctx.stroke(); }
    ctx.restore();
    if (live) {
      const blink = 0.55 + 0.45 * Math.sin(t * 6);
      ctx.save(); ctx.globalAlpha = a;
      rr(x0 + 6, y0 + 14, 112, 40, 20, 'rgba(10,12,22,0.85)');
      circle(x0 + 30, y0 + 34, 9, rgba(RED, blink));
      ctx.font = H.font('ui', 24); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(live, x0 + 46, y0 + 35);
      ctx.restore();
    }
  };
  // translucent cone from a lens to a target span
  const cone = (lx, ly, ax, ay, bx, by, k) => {
    if (k <= 0) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(lx, ly, (ax + bx) / 2, (ay + by) / 2);
    g.addColorStop(0, rgba(ACC, 0.34 * k)); g.addColorStop(1, rgba(ACC, 0.04 * k));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(ax, ay); ctx.lineTo(bx, by); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  // a phone held up (back view: lens glowing) at x,y (centre), scale s
  const heldPhone = (x, y, s, on = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.08);
    rr(-24, -42, 48, 84, 10, '#1b1f33'); rr(-20, -38, 40, 76, 8, '#2a3050');
    circle(-8, -26, 7, '#0b0d18'); circle(-8, -26, 4, rgba(ACC, 0.4 + 0.6 * on));
    ctx.restore();
  };
  // mini AI badge (robot head) with talk ripple
  const botBadge = (x, y, r, talk = 0) => {
    circle(x, y, r + 6, 'rgba(10,12,22,0.85)');
    rr(x - r * 0.8, y - r * 0.6, r * 1.6, r * 1.2, r * 0.4, N.light);
    rr(x - r * 0.62, y - r * 0.38, r * 1.24, r * 0.76, r * 0.28, N.screen || '#0e1124');
    rr(x - r * 0.36, y - r * 0.2, r * 0.18, r * 0.4, r * 0.09, ACC); rr(x + r * 0.18, y - r * 0.2, r * 0.18, r * 0.4, r * 0.09, ACC);
    if (talk > 0.05) { ctx.save(); ctx.strokeStyle = rgba(ACC, 0.6 * talk); ctx.lineWidth = 4; for (let i = 0; i < 2; i++) { const ph = (t * 1.6 + i * 0.5) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.arc(x, y, r + 10 + ph * 26, 0, TAU); ctx.stroke(); } ctx.restore(); }
  };
  // flat-pack shelf, bottom-centre x,y, build 0..1 (0 = pieces only), panelIn 0..1 (the right side panel)
  const shelf = (x, y, s, panelIn) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 320);
    const W = 260, Hh = 380, th = 18, wood = N.wood, woodS = N.woodS, woodL = '#b98762';
    rr(-W / 2, -Hh, th, Hh, 4, woodS);                // left side
    rr(-W / 2, -Hh, W, th, 4, wood);                  // top
    for (let i = 0; i < 3; i++) rr(-W / 2, -Hh + 110 + i * 120, W, th, 4, i === 2 ? woodS : wood); // shelves
    rr(-W / 2 + th, -Hh + th, W - 2 * th, Hh - 2 * th, 2, 'rgba(0,0,0,0.18)');
    // books on the lower shelf
    const bc = ['#6f86e0', '#e8786a', '#4fb3a6', '#a08be0'];
    for (let i = 0; i < 4; i++) rr(-W / 2 + 34 + i * 30, -Hh + 230 - 70 - (i % 2) * 10, 24, 70 + (i % 2) * 10, 4, bc[i]);
    // right side panel slides in from the right + up
    const k = smooth(panelIn);
    const px = W / 2 - th + (1 - k) * 150, py = -(1 - k) * 70, rot = (1 - k) * 0.35;
    ctx.save(); ctx.translate(px + th / 2, py - Hh / 2); ctx.rotate(rot); rr(-th / 2, -Hh / 2, th, Hh, 4, k > 0.98 ? woodS : woodL); ctx.restore();
    ctx.restore();
  };
  // dark scene-change dip: returns alpha to overlay
  const dip = (tc, w = 0.22) => { const d = Math.abs(t - tc); return d < w ? 1 - d / w : 0; };
  const overlayDip = (a) => { if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#05060d'; ctx.fillRect(-200, -200, 1480, 2320); ctx.restore(); } };

  ctx.save();

  if (mode === 'hook') {
    const chips = P.chips || ['Sees', 'Hears', 'Talks'];
    const tIn = 1.7; // panel clicks in
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 500, y: 740 }, { t: D, zoom: 1.1, x: 560, y: 760 }]);
    K.world.room(ctx, { t, time: 'dusk', window: false, picture: false, lamp: true, plant: false });
    const SX = 660, SY = 1010;
    shelf(SX, SY, 1.0, H.phase(t, 0.2, tIn, H.easeOutCubic));
    // person holding the phone up
    K.drawPerson(ctx, 215, 1020, 1.6, { t, pose: 'point', mood: t > tIn ? 'happy' : 'neutral', look: 0.8, shirt: 1, hair: 1, hairStyle: 'short', seed: 2, talk: t < 0.9 ? 0.4 * info.env : 0 });
    const LX = 372, LY = 732;
    cone(LX, LY, SX - 175, 600, SX - 175, 1010, 1);
    heldPhone(LX, LY, 1.25);
    brackets(SX - 165, 600, SX + 175, 1018, K.popIn(t, -0.3, 0.4), P.live || 'LIVE');
    // chips lit together across the top
    const cxs = [210, 470, 730];
    chips.forEach((c, i) => chip(cxs[i], 500, K.popIn(t, -0.2 + i * 0.12, 0.4), c, 'tick', { accent: true, size: 32 }));
    // the AI talks back while watching
    const bp = K.popIn(t, -0.1, 0.4);
    if (bp > 0) { botBadge(215, 566, 34, info.env); K.drawSpeechBubble(ctx, 300, 630, 1, { text: P.bubble || 'Now the side panel', size: 32, tail: 'left', pop: Math.min(1.05, bp), maxW: 330 }); }
    if (t > tIn) { tick(SX + 150, 650, 34, K.popIn(t, tIn, 0.35)); }
  }

  else if (mode === 'story') {
    const tDate = at(P.dateCue, D * 0.1) - 0.15, tName = at(P.nameCue, D * 0.25) - 0.2;
    const tCam = at(P.camCue, D * 0.55) - 0.2, tShare = at(P.shareCue, D * 0.68) - 0.15;
    const cc = P.chipCues || [], chips = P.chips || ['Watches', 'Listens', 'Talks'];
    const tChip = chips.map((_, i) => at(cc[i], D * (0.78 + i * 0.06)) - 0.15);
    const tAll = tChip[tChip.length - 1] + 0.55;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    // spotlight on the AI
    const RX = 715, RF = 1012, RS = 1.3;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(RX, 380, RX, RF); g.addColorStop(0, rgba(ACC, 0)); g.addColorStop(1, rgba(ACC, 0.16));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(RX - 40, 380); ctx.lineTo(RX + 40, 380); ctx.lineTo(RX + 160, RF); ctx.lineTo(RX - 160, RF); ctx.closePath(); ctx.fill(); ctx.restore();
    const talking = t > tCam ? 0.35 + 0.5 * info.env : 0.2;
    K.drawRobot(ctx, RX, RF, RS, { t, state: t > tAll ? 'happy' : 'idle', talk: talking, seed: 5 });
    pill(RX, RF - 225 * RS - 34, K.popIn(t, tName, 0.4), P.name || 'New model', { accent: true, size: 30 });
    // person with phone (left)
    K.drawPerson(ctx, 215, 1020, 1.5, { t, pose: 'phone', mood: 'happy', look: 0.6, shirt: 3, hair: 0, hairStyle: 'long', skin: 3, seed: 6 });
    const PX = 244, PY = 795;
    heldPhone(PX, PY, 1.15, H.phase(t, tCam - 0.2, tCam + 0.2));
    // date + by pills (top), make room for the chips later
    const topOut = smooth((t - (tChip[0] - 0.4)) / 0.3);
    if (topOut < 1) {
      ctx.save(); ctx.globalAlpha = 1 - topOut;
      pill(380, 500, K.popIn(t, tDate, 0.4), P.date || 'This week', { dot: true });
      pill(650, 500, K.popIn(t, tDate + 0.25, 0.4), P.by || 'The company', {});
      ctx.restore();
    }
    // floating view card (centre): camera view, then a shared screen
    const CX0 = 345, CY0 = 560, CW = 230, CH = 300;
    const ck = K.popIn(t, tCam, 0.45);
    if (ck > 0) {
      ctx.save(); ctx.translate(CX0 + CW / 2, CY0 + CH / 2); const s = Math.min(1.04, ck); ctx.scale(s, s); ctx.translate(-CW / 2, -CH / 2);
      rr(-10, -10, CW + 20, CH + 20, 30, '#10121f');
      ctx.save(); roundRect(ctx, 0, 0, CW, CH, 22); ctx.clip();
      const sw = smooth((t - tShare) / 0.4); // 0 = camera, 1 = screen
      // camera view: a table with a mug and a plant, slight handheld sway
      ctx.save(); ctx.translate(Math.sin(t * 1.3) * 4 - sw * CW, Math.cos(t * 1.1) * 3);
      rr(0, 0, CW, CH, 0, '#3a4170'); rr(0, 190, CW, 110, 0, '#2a3058'); rr(20, 180, CW - 40, 16, 6, N.wood);
      K.props.mug(ctx, 80, 180, 1.0, t); K.props.plant(ctx, 160, 182, 0.7);
      ctx.restore();
      // shared screen: app grid
      ctx.save(); ctx.translate(CW * (1 - sw), 0);
      rr(0, 0, CW, CH, 0, '#e9ecf6');
      const cols = ['#6f86e0', '#4fb3a6', '#e8786a', '#a08be0', '#f2b84b', '#5cc0e8'];
      for (let i = 0; i < 6; i++) rr(28 + (i % 3) * 64, 40 + Math.floor(i / 3) * 70, 46, 46, 12, cols[i]);
      rr(28, 190, CW - 56, 18, 9, '#c8cee0'); rr(28, 222, CW - 96, 18, 9, '#c8cee0');
      ctx.restore();
      ctx.restore();
      ctx.restore();
      brackets(CX0 + 4, CY0 + 4, CX0 + CW - 4, CY0 + CH - 4, ck, null);
      const lab = t < tShare ? (P.cam || 'Phone camera') : (P.share || 'Share screen');
      pill(CX0 + CW / 2, CY0 + CH + 74, K.popIn(t, t < tShare ? tCam + 0.2 : tShare, 0.35), lab, { size: 28, dot: true });
      // signal dots phone -> card, card -> robot (and back)
      const flow = (x0, y0, x1, y1, n, sp, a) => {
        for (let i = 0; i < n; i++) {
          const u = ((t * sp + i / n) % 1); const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 30;
          circle(x, y, 6, rgba(ACC, a * Math.sin(u * Math.PI)));
        }
      };
      flow(PX + 10, PY - 40, CX0 - 6, CY0 + CH * 0.6, 4, 0.9, ck);
      flow(CX0 + CW + 6, CY0 + CH * 0.4, RX - 70, RF - 225 * RS + 40, 4, 0.9, ck);
    }
    // three ability chips, then "all at once"
    const cxs = [210, 470, 730];
    chips.forEach((c, i) => chip(cxs[i], 500, K.popIn(t, tChip[i], 0.4), c, 'tick', { accent: true, size: 32 }));
    const ak = K.popIn(t, tAll, 0.45);
    if (ak > 0) { ctx.save(); ctx.strokeStyle = rgba(ACC, 0.9 * clamp(ak)); ctx.lineWidth = 5; roundRect(ctx, 70, 432, 840, 92, 46); ctx.stroke(); ctx.restore(); pill(487, 432 + 0, ak, P.together || 'All at once', { accent: true, size: 26 }); }
  }

  else if (mode === 'then') {
    const tSee = at(P.seeCue, D * 0.45) - 0.15, tNow = at(P.nowCue, D * 0.56) - 0.25, tWob = at(P.wobbleCue, D * 0.9);
    const tStart = Math.min(tWob - 0.6, at(P.startCue, tWob - 0.6));
    if (t < tNow) {
      K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tNow, zoom: 1.05, x: 487, y: 740 }]);
      K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: true, plant: true });
      const RX = 487, RF = 1010, RS = 1.5;
      K.drawRobot(ctx, RX, RF, RS, { t, state: 'idle', talk: 0.4 + 0.4 * info.env, seed: 9 });
      // visor dark: it cannot see
      const hy = RF + (-210) * RS + Math.sin(t * 2.1 + 9) * 3 * 0.4 * RS;
      rr(RX - 42 * RS, hy + 14 * RS, 84 * RS, 48 * RS, 18 * RS, '#0b0d1a');
      ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#3a4170'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(RX - 26 * RS, hy + 38 * RS); ctx.lineTo(RX - 8 * RS, hy + 38 * RS); ctx.moveTo(RX + 8 * RS, hy + 38 * RS); ctx.lineTo(RX + 26 * RS, hy + 38 * RS); ctx.stroke(); ctx.restore();
      pill(RX, 500, K.popIn(t, 0.05, 0.4), P.oldName || 'Earlier model', { accent: true, size: 32 });
      pill(RX, 566, K.popIn(t, at(P.oldWhenCue, Math.min(0.8, tNow * 0.2)) - 0.1, 0.4), P.oldWhen || 'Before', { size: 26, dot: true });
      const can = (P.can || ['Listens', 'Talks']).slice(0, 3), canCues = P.canCues || [];
      can.forEach((c, i) => chip(195, 760 + i * 84, K.popIn(t, at(canCues[i], Math.min(1.2 + i * 0.5, tSee - 0.6 + i * 0.2)) - 0.1, 0.4), c, 'tick', { size: 30 }));
      chip(765, 760, K.popIn(t, tSee, 0.4), P.cant || 'Sees', 'cross', { size: 30 });
      overlayDip(smooth((t - (tNow - 0.22)) / 0.22));
    } else {
      K.camera(ctx, t, [{ t: tNow, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.06, x: 470, y: 760 }]);
      K.world.room(ctx, { t, time: 'day', window: true, picture: true, lamp: false, plant: true });
      // mat
      ctx.save(); ctx.translate(380, 1022); ctx.scale(1, 0.16); circle(0, 0, 210, '#4fb3a6'); circle(0, 0, 180, '#5fc4b6'); ctx.restore();
      // wobble: grows from "starts", corrected after the bubble
      const wk = clamp((t - tStart) / 0.5), fix = smooth((t - (tWob + 0.25)) / 0.45);
      const ang = Math.sin((t - tStart) * 9) * 0.11 * wk * (1 - fix);
      ctx.save(); ctx.translate(380, 1018); ctx.rotate(ang); ctx.translate(-380, -1018);
      K.drawPerson(ctx, 380, 1018, 1.65, { t, pose: 'cheer', mood: wk > 0 && fix < 1 ? 'worried' : 'happy', shirt: 2, hair: 2, hairStyle: 'bun', skin: 1, seed: 3 });
      ctx.restore();
      // phone on a stand on the floor, watching
      const PX = 760, PY = 1012;
      K.shadow(ctx, PX, PY, 120);
      rr(PX - 40, PY - 14, 80, 14, 6, N.darkL || '#3a4170');
      ctx.save(); ctx.translate(PX, PY - 14); ctx.rotate(-0.12);
      rr(-32, -150, 64, 150, 12, '#1b1f33'); rr(-27, -144, 54, 138, 9, '#262c4a'); circle(0, -132, 6, ACC);
      ctx.restore();
      cone(PX - 14, PY - 150, 470, 640, 470, 1010, K.fadeIn(t, tNow + 0.2, 0.4));
      pill(487, 500, K.popIn(t, at(P.saysCue, tNow + 0.6) - 0.1, 0.4), P.says || 'The company\u2019s example', { size: 28, dot: true });
      const bp = K.popIn(t, tWob - 0.15, 0.4);
      if (bp > 0) { botBadge(770, 770, 30, info.env); K.drawSpeechBubble(ctx, 730, 710, 1, { text: P.bubble || 'Steady!', size: 40, tail: 'right', pop: Math.min(1.05, bp) }); }
      overlayDip(1 - smooth((t - tNow) / 0.25));
    }
  }

  else if (mode === 'help') {
    const tShelf = at(P.shelfCue, D * 0.25), tPoint = at(P.pointCue, D * 0.35) - 0.1, tStep = at(P.stepCue, D * 0.53);
    const tTravel = at(P.travelCue, D * 0.65) - 0.25, tMenu = at(P.menuCue, D * 0.76) - 0.15;
    if (t < tTravel) {
      K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: tTravel, zoom: 1.06, x: 520, y: 760 }]);
      K.world.room(ctx, { t, time: 'dusk', window: false, picture: false, lamp: true, plant: false });
      const SX = 660, SY = 1010;
      const build = H.phase(t, tPoint + 0.4, tStep + 0.3, H.easeOutCubic);
      if (build <= 0) {
        // pieces flat on the floor + the instruction sheet
        K.shadow(ctx, SX, SY, 360);
        for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(SX - 120 + i * 18, SY - 14 - i * 16); ctx.rotate(-0.08 + i * 0.05); rr(0, 0, 260, 16, 4, i % 2 ? N.wood : N.woodS); ctx.restore(); }
        K.drawDocument(ctx, SX + 150, SY - 2, 0.6, { lines: 5 });
      } else {
        ctx.save(); ctx.globalAlpha = clamp(build * 4);
        shelf(SX, SY, 1.0, build);
        ctx.restore();
      }
      const pointing = t >= tPoint;
      K.drawPerson(ctx, 215, 1020, 1.6, { t, pose: pointing ? 'point' : 'shrug', mood: build > 0.95 ? 'happy' : pointing ? 'neutral' : 'worried', look: 0.7, shirt: 1, hair: 1, seed: 2 });
      pill(470, 500, K.popIn(t, tShelf - 0.1, 0.4), P.object || 'Flat-pack shelf', { size: 28, dot: true });
      if (pointing) {
        const ck = K.fadeIn(t, tPoint, 0.3);
        cone(372, 732, SX - 175, 600, SX - 175, 1010, ck);
        heldPhone(372, 732, 1.25);
        brackets(SX - 165, 600, SX + 175, 1018, K.popIn(t, tPoint + 0.1, 0.4), P.live || 'LIVE');
      }
      // step chips: tick one by one while the shelf builds
      const steps = P.steps || ['Step 1', 'Step 2', 'Step 3'];
      const s0 = tPoint + 0.5, s1 = tStep + 0.2;
      steps.forEach((s, i) => {
        const ti = lerp(s0, s1, steps.length > 1 ? i / (steps.length - 1) : 1);
        chip(225 + i * 250, 590, K.popIn(t, ti, 0.35), s, 'tick', { size: 28, accent: i === steps.length - 1 });
      });
      overlayDip(smooth((t - (tTravel - 0.22)) / 0.22));
    } else {
      K.camera(ctx, t, [{ t: tTravel, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.06, x: 540, y: 740 }]);
      const city = K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
      // menu board on an easel
      const BX = 655, BY0 = 600, BW = 290, BH = 330;
      rr(BX - 8, BY0 + BH - 10, 16, 1020 - BY0 - BH + 10, 6, N.woodS);
      K.shadow(ctx, BX, 1020, 220);
      rr(BX - BW / 2 - 12, BY0 - 12, BW + 24, BH + 24, 16, N.wood);
      rr(BX - BW / 2, BY0, BW, BH, 10, '#1f2b2a');
      const tr = smooth((t - (tMenu + 0.3)) / 0.5);
      const menu = P.menu || ['Soup', 'Noodles', 'Tea'];
      for (let r = 0; r < 3; r++) {
        const yy = BY0 + 70 + r * 92;
        // made-up squiggle script (not a real language), fades as the translation lands
        ctx.save(); ctx.globalAlpha = 1 - tr; ctx.strokeStyle = '#e8efe9'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i < 6; i++) { const x = BX - 110 + i * 34; ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 8, yy - 22 - 8 * H.hash(r, i), x + 16, yy - 4); ctx.lineTo(x + 24, yy - 16); }
        ctx.stroke(); ctx.restore();
        if (tr > 0) { ctx.save(); ctx.globalAlpha = tr; ctx.font = H.font('bold', 40); ctx.fillStyle = ACC; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(menu[r] || '', BX - 112, yy + 2); ctx.restore(); }
        rr(BX + 88, yy - 14, 36, 10, 5, 'rgba(232,239,233,0.6)');
      }
      K.drawPerson(ctx, 215, 1020, 1.6, { t, pose: 'point', mood: tr > 0.5 ? 'happy' : 'neutral', look: 0.7, shirt: 4, hair: 4, hairStyle: 'curly', skin: 2, seed: 8 });
      K.drawBriefcase(ctx, 110, 1022, 0.55);
      const ck = K.fadeIn(t, tMenu - 0.2, 0.3);
      if (t > tMenu - 0.2) {
        cone(372, 732, BX - BW / 2 - 10, BY0 - 10, BX - BW / 2 - 10, BY0 + BH + 10, ck);
        brackets(BX - BW / 2 - 4, BY0 - 4, BX + BW / 2 + 4, BY0 + BH + 4, K.popIn(t, tMenu, 0.4), null);
      }
      heldPhone(372, 732, 1.25);
      pill(487, 500, K.popIn(t, tTravel + 0.2, 0.4), P.place || 'Abroad', { size: 28, dot: true });
      pill(BX, BY0 - 40, K.popIn(t, tMenu + 0.5, 0.4), P.translated || 'Translated', { accent: true, size: 28 });
      overlayDip(1 - smooth((t - tTravel) / 0.25));
    }
  }

  else if (mode === 'caveat') {
    const tSw = at(P.switchCue, D * 0.15), tMis = at(P.misreadCue, D * 0.45) - 0.6, tKept = at(P.keptCue, D * 0.8) - 1.6;
    if (t < tMis) {
      K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tMis, zoom: 1.05, x: 487, y: 720 }]);
      K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
      // big phone, front view
      const X0 = 322, Y0 = 430, W = 330, Hh = 580;
      K.shadow(ctx, 487, 1030, 360);
      rr(X0 - 14, Y0 - 14, W + 28, Hh + 28, 46, '#10121f');
      rr(X0, Y0, W, Hh, 34, '#f2f4fa');
      // camera view area
      const on = smooth((t - tSw) / 0.35);
      ctx.save(); roundRect(ctx, X0 + 20, Y0 + 30, W - 40, 330, 22); ctx.clip();
      rr(X0 + 20, Y0 + 30, W - 40, 330, 0, '#141729');
      ctx.globalAlpha = on;
      rr(X0 + 20, Y0 + 30, W - 40, 330, 0, '#3a4170'); rr(X0 + 20, Y0 + 250, W - 40, 110, 0, '#2a3058');
      rr(X0 + 50, Y0 + 238, W - 100, 16, 6, N.wood); K.props.mug(ctx, X0 + 120, Y0 + 238, 1.1, t); K.props.plant(ctx, X0 + 220, Y0 + 240, 0.75);
      ctx.restore();
      // camera-off glyph when off
      if (on < 1) {
        ctx.save(); ctx.globalAlpha = 1 - on; const cx = X0 + W / 2, cy = Y0 + 195;
        rr(cx - 46, cy - 30, 70, 60, 12, '#4a5078'); ctx.beginPath(); ctx.moveTo(cx + 24, cy - 12); ctx.lineTo(cx + 50, cy - 26); ctx.lineTo(cx + 50, cy + 26); ctx.lineTo(cx + 24, cy + 12); ctx.closePath(); ctx.fillStyle = '#4a5078'; ctx.fill();
        ctx.strokeStyle = '#8a90a8'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 56, cy - 44); ctx.lineTo(cx + 58, cy + 44); ctx.stroke();
        ctx.restore();
      }
      if (on > 0) brackets(X0 + 26, Y0 + 36, X0 + W - 26, Y0 + 354, on, P.live || 'LIVE');
      // toggle row
      const ry = Y0 + 410;
      ctx.font = H.font('bold', 30); ctx.fillStyle = '#20253f'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(P.toggle || 'Live video', X0 + 30, ry + 36);
      const sk = smooth((t - tSw) / 0.3);
      rr(X0 + W - 124, ry + 10, 96, 52, 26, H.mixHex('#c8cee0', ACC, sk));
      circle(X0 + W - 98 + sk * 44, ry + 36, 21, '#ffffff');
      rr(X0 + 30, ry + 96, W - 60, 18, 9, '#dde1ec'); rr(X0 + 30, ry + 128, W - 120, 18, 9, '#dde1ec');
      // finger taps the switch
      const fk = 1 - smooth((t - (tSw + 0.25)) / 0.4), fin = K.popIn(t, Math.max(0, tSw - 0.6), 0.3);
      if (fin > 0 && fk > 0) { ctx.save(); ctx.globalAlpha = fk; const fx = X0 + W - 76, fy = ry + 50 + (1 - clamp((t - (tSw - 0.4)) / 0.4)) * 40; rr(fx - 16, fy, 32, 120, 16, K.SKIN[1]); circle(fx, fy + 6, 16, K.SKIN[1]); ctx.restore(); }
      pill(487, 400 + 0, K.popIn(t, tSw + 0.3, 0.4), P.on || 'ON', { accent: true, size: 28 });
      overlayDip(smooth((t - (tMis - 0.22)) / 0.22));
    } else if (t < tKept) {
      K.camera(ctx, t, [{ t: tMis, zoom: 1.0, x: 487, y: 725 }, { t: tKept, zoom: 1.05, x: 450, y: 720 }]);
      K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: false });
      // a notice with tiny text on the wall
      const NX = 300, NY = 540, NW = 340, NH = 300;
      rr(NX - NW / 2, NY, NW, NH, 12, N.paper);
      ctx.font = H.font('display', 30); ctx.fillStyle = '#20253f'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('NOTICE', NX, NY + 50);
      for (let i = 0; i < 9; i++) rr(NX - NW / 2 + 30, NY + 80 + i * 22, (NW - 60) * (0.6 + 0.4 * H.hash(i, 3)), 6, 3, '#9aa2bc');
      // magnifier sweeping over the small print
      const mu = (t - tMis) * 0.7, mx = NX - 70 + Math.sin(mu * 2.2) * 70, my = NY + 170 + Math.cos(mu * 1.7) * 40;
      ctx.save(); ctx.beginPath(); ctx.arc(mx, my, 62, 0, TAU); ctx.clip();
      rr(mx - 70, my - 70, 140, 140, 0, '#f8f9fd');
      for (let i = 0; i < 6; i++) { const yy = my - 56 + i * 22; ctx.save(); ctx.translate(Math.sin(t * 9 + i) * 3, 0); rr(mx - 50, yy, 30 + 50 * H.hash(i, 8), 10, 5, '#5a6280'); rr(mx + 10, yy, 30, 10, 5, '#5a6280'); ctx.restore(); }
      ctx.restore();
      ctx.save(); ctx.strokeStyle = '#2a3050'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(mx, my, 64, 0, TAU); ctx.stroke();
      ctx.lineCap = 'round'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(mx + 46, my + 46); ctx.lineTo(mx + 100, my + 100); ctx.stroke(); ctx.restore();
      // puzzled AI
      K.drawRobot(ctx, 720, 1010, 1.35, { t, state: 'thinking', seed: 4 });
      const qk = K.popIn(t, tMis + 0.9, 0.4);
      if (qk > 0) { ctx.save(); ctx.translate(800, 610); ctx.scale(Math.min(1.08, qk), Math.min(1.08, qk)); circle(0, 0, 40, N.danger); ctx.font = H.font('display', 52); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 3); ctx.restore(); }
      pill(487, 500, K.popIn(t, tMis + 0.6, 0.4), P.misread || 'Can misread small text', { size: 28, dot: true });
      overlayDip(Math.max(1 - smooth((t - tMis) / 0.25), smooth((t - (tKept - 0.22)) / 0.22)));
    } else {
      const tQ = at(P.keptCue, tKept + 1.6) - 0.2;
      K.camera(ctx, t, [{ t: tKept, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 740 }]);
      K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
      // storage box (centre) taking film frames
      const BX = 487, BY = 1010;
      K.shadow(ctx, BX, BY, 360);
      rr(BX - 160, BY - 200, 320, 200, 10, '#b98a5a'); rr(BX - 160, BY - 200, 320, 40, 8, '#a37547');
      rr(BX - 40, BY - 130, 80, 50, 6, '#d9b48a');
      // lid flaps
      ctx.save(); ctx.translate(BX - 160, BY - 200); ctx.rotate(-0.5); rr(0, -14, 150, 14, 4, '#c79a68'); ctx.restore();
      ctx.save(); ctx.translate(BX + 160, BY - 200); ctx.rotate(0.5); rr(-150, -14, 150, 14, 4, '#c79a68'); ctx.restore();
      // frames dropping in
      for (let i = 0; i < 4; i++) {
        const u = ((t - tKept) * 0.6 + i / 4) % 1;
        const x = BX - 60 + i * 40, y = lerp(570, BY - 190, smooth(u));
        ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.translate(x, y); ctx.rotate(-0.2 + i * 0.13);
        rr(-36, -26, 72, 52, 6, '#20253f'); rr(-30, -20, 60, 40, 4, '#3a4170'); circle(-10, 0, 8, ACC); rr(4, -6, 18, 16, 3, '#4fb3a6');
        ctx.restore();
      }
      K.drawClock(ctx, 790, 720, 0.9, { t, speed: 3 });
      pill(487, 500, K.popIn(t, tQ, 0.45), P.kept || 'Kept how long?', { accent: true, size: 32 });
      chip(790, 800, K.popIn(t, tQ + 0.6, 0.4), P.unstated || 'Not stated', 'none', { size: 26 });
      overlayDip(1 - smooth((t - tKept) / 0.25));
    }
  }

  ctx.restore();
}
