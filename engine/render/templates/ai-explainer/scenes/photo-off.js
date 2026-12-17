// Scene "photo-off" (full frame, one beat per mode). An app adds an off switch / opt-out for its generative AI
// features. First used 2026-12-17 (a photo-editing suite added a setting to turn its generative AI tools off).
// Fits: "app adds an AI off switch / opt-out setting" stories, AI-by-default backlash, creators rejecting AI tools.
// A generic photo-editor window (plain text title, no logos, no copied UI) in a night studio, a cartoon landscape
// photo with a dog, sparkle "generative" tool buttons, a cartoon photographer and the kit robot as the AI helper.
// Defaults are neutral placeholders: pass the story's app names, dates, tool names, outlet and share figures.
// modes (params.mode):
//   hook    cold open: a cursor flips the editor's `toggleLabel` toggle OFF while sparkles paint into the photo; the
//           three sparkle buttons (`gen`) grey out one by one and a `stamp` lands (peak inside ~1.5 s).
//   setting a `prefsTitle` dialog (sidebar `tabs`, last one highlighted): `date` pill (dateCue), `apps` pills (appsCue)
//           + `platforms` pill; the `setting` checkbox is unticked by the cursor (untickCue); the sparkle tools grey
//           out, `offText` pill, and the helper robot powers down (offCue).
//   split   photo on top; left column `toggleLabel` + `gen` tool cards grey out on fillCue / expandCue / removeCue;
//           right column `keepHead`: marching ants around the dog (selectCue, keep[0]), a mask tint (maskCue,
//           keep[1]), a `keepPill` pill (worksCue).
//   usage   a `shelf` trophy shelf of 5 unnumbered trophies (no rank implied); the middle one lights with `topName`
//           (topCue); three cartoon users, one lights up with sparkles + `share` / `shareSub` / `shareSub2` (thirdCue).
//   news    a letter `From: <paper>` / `to` (letterCue) with a red `skip` line (skipCue); then a real photo
//           (`realLabel`) gets a `tag` label slapped on it (tagCue); the photographer is shocked.
//   caveat  settings card with the `setting` checkbox ticked + `defaultTag` (defaultCue); cursor unticks it (offCue)
//           + `offText2` pill; two calendar cards `cal1Label` (janApps, janCue) and `cal2Label` (springApps,
//           springCue) for a staged rollout.
// params: mode, app ("Photo Editor"), toggleLabel ("Generative AI"), setting ("Enable generative AI features"),
//   stamp ("GEN AI OFF"), prefsTitle ("Preferences"), tabs (["General","Interface","Generative AI"]), date
//   ("This week"), apps (["App A","App B"]), platforms ("Desktop + web"), offText ("Generative tools: OFF"),
//   gen (["AI Fill","AI Expand","AI Remove"]), keep (["Select subject","Masking"]), keepHead ("Still works"),
//   keepPill ("Not generative"), shelf ("5 most-used tools"), topName (gen[0]), share ("Some users"),
//   shareSub ("use the AI tools"), shareSub2 (""), paper ("A newsroom"), to ("To: freelance photographers"),
//   skip ("Skip the newest version"), realLabel ("Real photo"), tag ("AI-GENERATED"), defaultTag ("ON by default"),
//   offText2 ("You switch it off"), cal1Label ("NEXT"), janApps (["App C","App D"]), cal2Label ("LATER"),
//   springApps (["App E","App F"]), plus the cues named above ("word#n" = (n+1)th time spoken, or scene seconds).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex } = H;
  const at = (w, d) => { if (typeof w === 'number') return w; if (!w) return d; const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v; };
  const pop = (d, dur) => Math.min(1.04, K.popIn(t, d, dur || 0.45));
  const mode = P.mode || 'hook';
  const GREEN = '#3fbf7f', RED = '#ff5d52', GREY = '#5b6178', UI = '#20253a', UI2 = '#2b3150', CARD = '#f2f4fa', INK = '#1b1f33';
  const GEN = P.gen || ['AI Fill', 'AI Expand', 'AI Remove'];
  const KEEP = P.keep || ['Select subject', 'Masking'];

  // ------------------------------------------------------------------ shared drawing pieces
  const text = (s, x, y, kind, size, color, align = 'center', maxW = 0) => {
    let fs = size; ctx.font = H.font(kind, fs);
    while (maxW && fs > 20 && ctx.measureText(s).width > maxW) { fs -= 1; ctx.font = H.font(kind, fs); }
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
  };
  const box = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const star = (x, y, r, color, a = 1, rot = 0) => {
    if (a <= 0 || r <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = color; ctx.beginPath();
    for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, rr = i % 2 ? r * 0.32 : r; ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  };
  const toggle = (x, y, on, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -42, -25, 84, 50, 25); ctx.fillStyle = mixHex('#8e95ad', GREEN, on); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lerp(-17, 17, on), 0, 20, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const checkbox = (x, y, on, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -22, -22, 44, 44, 10); ctx.fillStyle = mixHex('#ffffff', '#2f6fed', on); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = on > 0.5 ? '#2f6fed' : '#9aa3bd'; ctx.stroke();
    if (on > 0.02) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const pts = [[-11, 0], [-3, 9], [13, -10]]; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      const u = clamp(on) * 2; // draw the tick
      if (u <= 1) ctx.lineTo(lerp(pts[0][0], pts[1][0], u), lerp(pts[0][1], pts[1][1], u));
      else { ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(lerp(pts[1][0], pts[2][0], u - 1), lerp(pts[1][1], pts[2][1], u - 1)); }
      ctx.stroke();
    }
    ctx.restore();
  };
  const cursor = (x, y, press = 0) => {
    ctx.save(); ctx.translate(x, y); const s = 1.5 * (1 - 0.12 * press); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.lineTo(9, 26); ctx.lineTo(15, 39); ctx.lineTo(21, 36); ctx.lineTo(15, 24); ctx.lineTo(26, 24); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#111522'; ctx.stroke();
    if (press > 0) { ctx.strokeStyle = rgba('#ffffff', 0.8 * press); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 10 + 16 * (1 - press), 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  };
  // cartoon dog (sitting), bottom-centre anchored
  const dog = (x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const fur = '#d9a066', dark = '#a86f3a', wag = Math.sin(t * 9) * 0.35;
    ctx.save(); ctx.translate(30, -24); ctx.rotate(-0.9 + wag); box(-6, -40, 12, 42, 6, dark); ctx.restore();
    ctx.fillStyle = fur; ctx.beginPath(); ctx.ellipse(0, -34, 36, 34, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-12, -84, 28, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(-34, -84, 10, 20, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, -92, 9, 18, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f1d2a8'; ctx.beginPath(); ctx.ellipse(-26, -74, 14, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-36, -78, 5, 0, Math.PI * 2); ctx.fill();
    const bl = Math.sin(t * 1.7 + 1) > 0.95 ? 0.2 : 1;
    ctx.beginPath(); ctx.ellipse(-12, -90, 4, 4 * bl, 0, 0, Math.PI * 2); ctx.fill();
    box(-26, -10, 16, 12, 6, dark); box(4, -10, 16, 12, 6, dark);
    ctx.restore();
  };
  const dogPath = (x, y, s) => { ctx.beginPath(); ctx.ellipse(x, y - 34 * s, 40 * s, 38 * s, 0, 0, Math.PI * 2); ctx.moveTo(x - 12 * s + 32 * s, y - 86 * s); ctx.ellipse(x - 12 * s, y - 86 * s, 32 * s, 32 * s, 0, 0, Math.PI * 2); };
  // landscape photo: sky, sun, hills, tree, dog. o.sel (marching ants 0..1), o.mask 0..1, o.gen (sparkle painting 0..1 alive)
  const photo = (x, y, w, h, o = {}) => {
    ctx.save();
    box(x - 8, y - 8, w + 16, h + 16, 10, '#ffffff');
    roundRect(ctx, x, y, w, h, 4); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffb98a'); g.addColorStop(0.55, '#ffd9a8'); g.addColorStop(1, '#ffe7c4');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#fff3c9'; ctx.beginPath(); ctx.arc(x + w * 0.24, y + h * 0.36, h * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7fb07a'; ctx.beginPath(); ctx.moveTo(x, y + h * 0.7); ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.48, x + w * 0.62, y + h * 0.66); ctx.quadraticCurveTo(x + w * 0.85, y + h * 0.56, x + w, y + h * 0.62); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.fill();
    ctx.fillStyle = '#5c9460'; ctx.beginPath(); ctx.moveTo(x, y + h * 0.84); ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.7, x + w, y + h * 0.82); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.fill();
    // tree
    const tx = x + w * 0.12, ty = y + h * 0.8;
    box(tx - 6, ty - h * 0.2, 12, h * 0.2, 4, '#6b4a33');
    ctx.fillStyle = '#3f7a4f'; ctx.beginPath(); ctx.arc(tx, ty - h * 0.27, h * 0.11, 0, Math.PI * 2); ctx.fill();
    const ds = h / 300, dx = x + w * 0.66, dy = y + h * 0.93;
    dog(dx, dy, ds);
    if (o.mask > 0) { ctx.save(); ctx.globalAlpha = 0.5 * o.mask; ctx.fillStyle = ACC; dogPath(dx, dy, ds); ctx.fill(); ctx.restore(); }
    if (o.sel > 0) {
      ctx.save(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 40; ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffffff'; ctx.globalAlpha = o.sel; dogPath(dx, dy, ds * 1.08); ctx.stroke();
      ctx.lineDashOffset = -t * 40 + 9; ctx.strokeStyle = '#111522'; dogPath(dx, dy, ds * 1.08); ctx.stroke(); ctx.restore();
    }
    // generative painting: a sparkly blob being invented in the sky
    if (o.gen > 0) {
      const gx = x + w * 0.62, gy = y + h * 0.28, gr = h * 0.12;
      ctx.save(); ctx.globalAlpha = 0.55 * o.gen; ctx.setLineDash([8, 7]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = '#7d4dff'; ctx.lineWidth = 3;
      ctx.strokeRect(gx - gr * 1.8, gy - gr * 1.1, gr * 3.6, gr * 2.2); ctx.restore();
      for (let i = 0; i < 6; i++) {
        const a = t * 2.2 + i * 1.05, rr = gr * (0.4 + 0.5 * ((i * 37) % 10) / 10);
        star(gx + Math.cos(a) * rr * 1.5, gy + Math.sin(a) * rr * 0.8, 9 + 5 * Math.sin(t * 6 + i), i % 2 ? '#ffffff' : ACC, o.gen, t + i);
      }
      ctx.save(); ctx.globalAlpha = 0.85 * o.gen * clamp(o.genFill == null ? 1 : o.genFill); ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(gx - gr * 0.6, gy + gr * 0.2, gr * 0.5, 0, Math.PI * 2); ctx.arc(gx, gy - gr * 0.1, gr * 0.65, 0, Math.PI * 2); ctx.arc(gx + gr * 0.7, gy + gr * 0.25, gr * 0.45, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  };
  // editor window frame with a title bar; returns inner top y
  const editor = (x0, y0, x1, y1, title) => {
    K.shadow(ctx, (x0 + x1) / 2, y1 + 18, (x1 - x0) * 0.9);
    box(x0, y0, x1 - x0, y1 - y0, 22, UI);
    box(x0, y0, x1 - x0, 48, 22, UI2); ctx.fillStyle = UI2; ctx.fillRect(x0, y0 + 26, x1 - x0, 22);
    ['#ff6b5e', '#ffc94d', '#3fbf7f'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x0 + 30 + i * 26, y0 + 24, 8, 0, Math.PI * 2); ctx.fill(); });
    text(title, (x0 + x1) / 2, y0 + 25, 'ui', 24, '#c9cfe3');
    return y0 + 48;
  };
  // sparkle tool button (gen tool): greyed 0..1
  const genButton = (x, y, w, h, label, grey, lit = 1) => {
    const base = mixHex('#7d4dff', GREY, grey);
    box(x, y, w, h, 16, mixHex('#2f2a5c', '#2a2e40', grey));
    ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = rgba(mixHex(ACC, '#6c7290', grey), 0.9); roundRect(ctx, x, y, w, h, 16); ctx.stroke(); ctx.restore();
    box(x + 12, y + h / 2 - 24, 48, 48, 12, base);
    star(x + 36, y + h / 2, 17 + (1 - grey) * 2 * Math.sin(t * 5 + x), mixHex('#ffffff', '#9aa0b8', grey), 1, (1 - grey) * t * 0.8);
    text(label, x + 74, y + h / 2 + 1, 'ui', 27, mixHex('#ffffff', '#8b91a8', grey), 'left', w - 86);
    if (grey > 0.05 && grey < 0.95) { ctx.save(); ctx.globalAlpha = Math.sin(grey * Math.PI) * 0.8; for (let i = 0; i < 3; i++) star(x + 36 + (i - 1) * 22, y + h / 2 - 30 - grey * 30, 8, ACC, 1, i); ctx.restore(); }
  };
  const keepButton = (x, y, w, h, label, lit, icon) => {
    box(x, y, w, h, 16, '#24354a');
    ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = rgba(GREEN, 0.35 + 0.6 * lit); roundRect(ctx, x, y, w, h, 16); ctx.stroke(); ctx.restore();
    if (lit > 0) K.glow(ctx, x + 36, y + h / 2, 50, GREEN, 0.3 * lit);
    box(x + 12, y + h / 2 - 24, 48, 48, 12, GREEN);
    ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
    if (icon === 'mask') { ctx.beginPath(); ctx.arc(x + 36, y + h / 2, 13, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x + 36, y + h / 2, 13, -Math.PI / 2, Math.PI / 2); ctx.fill(); }
    else { ctx.setLineDash([5, 4]); ctx.lineDashOffset = -t * 20; ctx.strokeRect(x + 22, y + h / 2 - 14, 28, 28); }
    ctx.restore();
    text(label, x + 74, y + h / 2 + 1, 'ui', 27, '#ffffff', 'left', w - 86);
  };
  // generic cartoon robot that "powers down" (dim + zZ) as off goes 0 -> 1
  const helperBot = (x, y, s, off) => {
    ctx.save(); ctx.globalAlpha = 1 - 0.55 * off;
    K.drawRobot(ctx, x, y + off * 10, s, { t, state: off > 0.5 ? 'idle' : 'happy', seed: 11 });
    ctx.restore();
    if (off < 0.5) for (let i = 0; i < 3; i++) star(x - 60 + i * 60, y - 230 * s - 10 + 8 * Math.sin(t * 4 + i), 10, ACC, 1 - off * 2, t + i);
    if (off > 0.5) { const z = (t * 0.7) % 1; text('z', x + 50 + z * 20, y - 220 * s - z * 50, 'display', 30, rgba('#c9cfe3', (1 - z) * (off - 0.5) * 2)); }
  };
  const label = (x, y, d, s, accent, size = 28) => { const k = pop(d, 0.4); if (k > 0) K.drawLabel(ctx, x, y, k, { text: s, size, accent }); };

  ctx.save();
  // ================================================================== modes
  if (mode === 'hook') {
    const tFlip = Math.min(0.45, D * 0.18), tOff = [0.65, 0.85, 1.05], tPill = 1.25;
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    const top = editor(120, 430, 860, 900, P.app || 'Photo Editor');
    const TOG = P.toggleLabel || 'Generative AI';
    const off = smooth(clamp((t - tFlip) / 0.25));
    photo(150, top + 30, 420, 380, { gen: 1 - smooth(clamp((t - tOff[0]) / 0.5)), genFill: 0.4 + 0.6 * clamp(t / 0.6) });
    // right panel: toggle row + 3 gen buttons
    const px = 590, pw = 245;
    box(px, top + 30, pw, 70, 14, UI2);
    text(TOG, px + 16, top + 65, 'ui', 23, '#ffffff', 'left', 140);
    toggle(px + pw - 50, top + 65, 1 - off, 0.85);
    GEN.forEach((g, i) => genButton(px, top + 115 + i * 84, pw, 70, g.replace('Generative ', 'Gen. '), smooth(clamp((t - tOff[i]) / 0.3))));
    // cursor arrives from the lower right, clicks the toggle at tFlip
    const cin = smooth(clamp(t / Math.max(0.2, tFlip)));
    const press = clamp(1 - Math.abs(t - tFlip) / 0.15);
    const cx = lerp(900, px + pw - 50, cin) + smooth(clamp((t - tFlip - 0.3) / 0.6)) * 40, cy = lerp(780, top + 70, cin) + smooth(clamp((t - tFlip - 0.3) / 0.6)) * 90;
    cursor(cx, cy, press);
    // OFF pill
    const k = pop(tPill, 0.4);
    if (k > 0) K.drawStamp(ctx, 360, 790, 1.15, { kind: 'cross', text: P.stamp || 'GEN AI OFF', land: (t - tPill) / 0.45 });
    // photographer peeks in at the bottom left
    K.drawPerson(ctx, 800, 1110, 1.0, { t, pose: t > tPill ? 'cheer' : 'stand', mood: 'happy', skin: 1, hair: 2, shirt: 3, hairStyle: 'curly', flip: true, look: -0.6, seed: 5 });
  }

  else if (mode === 'setting') {
    const tDate = Math.max(0.2, at(P.dateCue, D * 0.12) - 0.3);
    const tApps = Math.max(tDate + 0.6, at(P.appsCue, D * 0.35) - 0.3);
    const tUn = Math.max(tApps + 1.0, at(P.untickCue, D * 0.6) - 0.1);
    const tOff = Math.max(tUn + 0.6, at(P.offCue, D * 0.85) - 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tUn - 1, zoom: 1.0, x: 487, y: 725 }, { t: tUn + 0.4, zoom: 1.06, x: 470, y: 690 }, { t: D, zoom: 1.03, x: 487, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    // date + app pills above the dialog
    label(300, 500, tDate, P.date || 'This week', true, 30);
    const apps = P.apps || ['App A', 'App B'];
    apps.forEach((a, i) => label(530 + i * 200, 500, tApps + i * 0.25, a, false, 28));
    label(630, 560, tApps + 0.9, P.platforms || 'Desktop + web', false, 24);
    // preferences dialog
    const dk = pop(0.05, 0.5);
    ctx.save(); ctx.translate(487, 760); ctx.scale(dk, dk); ctx.translate(-487, -760);
    const top = editor(130, 590, 845, 935, P.prefsTitle || 'Preferences');
    // sidebar
    box(150, top + 16, 190, 260, 14, UI2);
    (P.tabs || ['General', 'Interface', 'Generative AI']).slice(0, 3).forEach((s, i) => {
      if (i === 2) box(158, top + 26 + i * 70, 174, 56, 10, rgba(ACC, 0.25));
      text(s, 172, top + 54 + i * 70, 'ui', 23, i === 2 ? '#ffffff' : '#9aa3bd', 'left', 150);
    });
    // main pane: checkbox row
    const on = 1 - smooth(clamp((t - tUn) / 0.3));
    box(360, top + 16, 465, 100, 14, CARD);
    checkbox(400, top + 66, on, 1);
    text(P.setting || 'Enable generative AI features', 436, top + 66, 'ui', 25, INK, 'left', 375);
    // sparkle tools row
    text('Tools', 372, top + 152, 'ui', 22, '#9aa3bd', 'left');
    for (let i = 0; i < 3; i++) {
      const g = smooth(clamp((t - tOff - i * 0.18) / 0.3)), bx = 450 + i * 130, by = top + 140;
      box(bx, by, 110, 110, 18, mixHex('#5a3fd6', '#3a3f55', g));
      star(bx + 55, by + 55, 30, mixHex('#ffffff', '#7b8199', g), 1, (1 - g) * t);
      if (g > 0.5) { ctx.save(); ctx.strokeStyle = rgba('#c9cfe3', 0.8); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx + 18, by + 92); ctx.lineTo(bx + 92, by + 18); ctx.stroke(); ctx.restore(); }
    }
    ctx.restore();
    // cursor: drifts in, clicks the checkbox at tUn, then rests
    const cin = smooth(clamp((t - (tUn - 1.2)) / 1.0)), press = clamp(1 - Math.abs(t - tUn) / 0.15);
    if (t > tUn - 1.2) cursor(lerp(880, 404, cin) + smooth(clamp((t - tUn - 0.4) / 0.6)) * 60, lerp(1000, top + 70, cin) + smooth(clamp((t - tUn - 0.4) / 0.6)) * 50, press);
    if (t > tOff) label(500, 1000, tOff + 0.2, P.offText || 'Generative tools: OFF', true, 28);
    // photographer (left) and the helper robot (right) that powers down
    K.drawPerson(ctx, 200, 1075, 0.95, { t, pose: t > tUn - 1.2 && t < tUn + 0.8 ? 'point' : 'stand', mood: t > tOff ? 'happy' : 'neutral', skin: 1, hair: 2, shirt: 3, hairStyle: 'curly', look: 0.5, seed: 5 });
    helperBot(800, 1075, 0.75, smooth(clamp((t - tOff) / 0.5)));
  }

  else if (mode === 'split') {
    const tG = [at(P.fillCue, D * 0.1), at(P.expandCue, D * 0.2), at(P.removeCue, D * 0.32)].map((v) => v - 0.1);
    const tSel = at(P.selectCue, D * 0.6) - 0.2, tMask = Math.max(tSel + 0.8, at(P.maskCue, D * 0.78) - 0.2), tWork = Math.max(tMask + 0.6, at(P.worksCue, D * 0.92) - 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tSel - 0.5, zoom: 1.02, x: 440, y: 720 }, { t: D, zoom: 1.03, x: 540, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    photo(150, 440, 675, 250, { sel: smooth(clamp((t - tSel) / 0.4)), mask: smooth(clamp((t - tMask) / 0.5)), gen: 1 - smooth(clamp((t - tG[0]) / 0.5)) });
    // left column: generative
    const allOff = smooth(clamp((t - tG[0]) / 0.3));
    box(135, 720, 345, 62, 14, UI);
    text(P.toggleLabel || 'Generative AI', 155, 751, 'ui', 24, '#ffffff', 'left', 200);
    toggle(430, 751, 1 - allOff, 0.7);
    GEN.forEach((g, i) => genButton(135, 796 + i * 80, 345, 68, g.replace('Generative ', 'Gen. '), smooth(clamp((t - tG[i]) / 0.35))));
    // right column: still works
    const rk = pop(tSel - 0.5, 0.45);
    if (rk > 0) {
      ctx.save(); ctx.translate(670, 860); ctx.scale(rk, rk); ctx.translate(-670, -860);
      box(500, 720, 345, 62, 14, '#1d3b33');
      text(P.keepHead || 'Still works', 520, 751, 'ui', 24, '#bff5d8', 'left', 300);
      keepButton(500, 796, 345, 68, KEEP[0], smooth(clamp((t - tSel) / 0.4)), 'select');
      keepButton(500, 876, 345, 68, KEEP[1], smooth(clamp((t - tMask) / 0.4)), 'mask');
      ctx.restore();
    }
    if (t > tWork) { const k = pop(tWork, 0.4); K.drawLabel(ctx, 672, 1010, k, { text: P.keepPill || 'Not generative', size: 26, accent: true }); }
  }

  else if (mode === 'usage') {
    const tTop = at(P.topCue, D * 0.45) - 0.4, tThird = Math.max(tTop + 1, at(P.thirdCue, D * 0.8) - 0.4);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 700 }, { t: tThird - 0.6, zoom: 1.02, x: 487, y: 680 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: true });
    // trophy shelf (five unnumbered trophies)
    const sk = pop(0.05, 0.5);
    ctx.save(); ctx.translate(487, 580); ctx.scale(sk, sk); ctx.translate(-487, -580);
    box(130, 430, 715, 300, 24, UI);
    text(P.shelf || '5 most-used tools', 487, 470, 'display', 32, '#ffffff', 'center', 640);
    box(150, 680, 675, 18, 8, '#6b5a8a');
    const lit = smooth(clamp((t - tTop) / 0.4));
    for (let i = 0; i < 5; i++) {
      const x = 215 + i * 136, gold = i === 2, rise = gold ? -16 * K.popIn(t, tTop, 0.5) + 16 * (K.popIn(t, tTop, 0.5) > 0 ? 1 : 0) : 0;
      const col = gold ? mixHex('#8a90a8', ACC, lit) : '#8a90a8';
      if (gold && lit > 0) K.glow(ctx, x, 600, 110, ACC, 0.35 * lit);
      ctx.save(); ctx.translate(x, 680 + rise * 0);
      box(-34, -22, 68, 22, 5, mixHex(col, '#000000', 0.3));
      box(-8, -58, 16, 38, 4, col);
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-44, -140); ctx.lineTo(44, -140); ctx.quadraticCurveTo(40, -62, 0, -58); ctx.quadraticCurveTo(-40, -62, -44, -140); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(-44, -112, 16, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(44, -112, 16, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      if (gold) star(0, -102, 20, gold && lit > 0.5 ? '#ffffff' : '#c9cfe3', 1, t * 0.6 * lit);
      ctx.restore();
    }
    ctx.restore();
    if (t > tTop) K.drawLabel(ctx, 487, 788, pop(tTop + 0.15, 0.4), { text: P.topName || GEN[0], size: 30, accent: true });
    // three users, one with a sparkle wand
    const uk = smooth(clamp((t - (tThird - 1.2)) / 0.6));
    const xs = [200, 360, 520];
    xs.forEach((x, i) => {
      const hit = i === 1 ? smooth(clamp((t - tThird) / 0.4)) : 0;
      if (hit > 0) K.glow(ctx, x, 940, 130, ACC, 0.35 * hit);
      ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * uk;
      K.drawPerson(ctx, x, 1075, 0.95, { t: t + i, pose: hit > 0.5 ? 'cheer' : 'stand', mood: hit > 0.5 ? 'happy' : 'neutral', skin: [0, 3, 2][i], hair: [1, 0, 3][i], shirt: [2, 4, 1][i], hairStyle: ['short', 'long', 'bun'][i], seed: 40 + i, look: i === 0 ? 0.5 : i === 2 ? -0.5 : 0 });
      ctx.restore();
      if (hit > 0) for (let j = 0; j < 4; j++) star(x - 70 + j * 46, 830 + 10 * Math.sin(t * 5 + j), 10, ACC, hit, t + j);
    });
    if (t > tThird) {
      K.drawLabel(ctx, 690, 930, pop(tThird + 0.2, 0.4), { text: P.share || 'Some users', size: 34, accent: true });
      K.drawLabel(ctx, 690, 990, pop(tThird + 0.45, 0.4), { text: P.shareSub || 'use the AI tools', size: 26 });
      if (P.shareSub2) K.drawLabel(ctx, 690, 1045, pop(tThird + 0.6, 0.4), { text: P.shareSub2, size: 26 });
    }
  }

  else if (mode === 'news') {
    const tLetter = Math.max(0.2, at(P.letterCue, D * 0.35) - 0.6), tSkip = Math.max(tLetter + 0.8, at(P.skipCue, D * 0.5) - 0.2);
    const tPhoto = Math.max(tSkip + 1.0, at(P.tagCue, D * 0.85) - 2.4), tTag = Math.max(tPhoto + 0.8, at(P.tagCue, D * 0.85) - 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 760 }, { t: tPhoto, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 520, y: 690 }]);
    K.world.room(ctx, { t, time: 'night', window: true, picture: false, lamp: true, plant: false });
    // photographer with a camera on a strap (right, bottom)
    const shocked = t > tTag + 0.15;
    K.drawPerson(ctx, 760, 1075, 1.05, { t, pose: shocked ? 'shrug' : 'stand', mood: shocked ? 'shocked' : t > tSkip ? 'worried' : 'neutral', skin: 1, hair: 2, shirt: 3, hairStyle: 'curly', flip: true, look: -0.6, seed: 5 });
    ctx.save(); ctx.translate(745, 920); box(-34, -24, 68, 46, 10, '#2a2d3a'); ctx.fillStyle = '#596079'; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#9fd3ff'; ctx.beginPath(); ctx.arc(-4, -4, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    // phase 1: the letter
    const lin = pop(tLetter, 0.5), lout = smooth(clamp((t - tPhoto) / 0.5));
    if (lin > 0 && lout < 1) {
      const sc = lerp(1, 0.42, lout);
      ctx.save(); ctx.translate(lerp(440, 230, lout), lerp(660, 480, lout)); ctx.scale(lin * sc, lin * sc); ctx.rotate(-0.03);
      box(-280, -200, 560, 400, 20, CARD);
      box(-280, -200, 560, 80, 20, '#dfe4f1'); ctx.fillStyle = '#dfe4f1'; ctx.fillRect(-280, -150, 560, 30);
      text('From: ' + (P.paper || 'A newsroom'), -250, -160, 'ui', 26, INK, 'left', 500);
      text(P.to || 'To: freelance photographers', -250, -86, 'ui', 26, '#4c5577', 'left', 500);
      for (let i = 0; i < 2; i++) box(-250, -40 + i * 34, i ? 300 : 440, 14, 7, '#c9cfe0');
      // the skip line
      const sk = pop(tSkip, 0.4);
      if (sk > 0) {
        ctx.save(); ctx.scale(sk, sk);
        box(-250, 50, 500, 100, 16, '#ffe3e0');
        text(P.skip || 'Skip the newest version', 0, 100, 'display', 32, '#b3261e', 'center', 460);
        ctx.restore();
      }
      ctx.restore();
    }
    // phase 2: a real photo gets an AI tag
    const pk = pop(tPhoto, 0.5);
    if (pk > 0) {
      ctx.save(); ctx.translate(390, 720); ctx.scale(pk, pk); ctx.rotate(0.03); ctx.translate(-390, -720);
      photo(170, 560, 440, 320, {});
      const real = 1 - smooth(clamp((t - tTag) / 0.3));
      if (real > 0) { ctx.save(); ctx.globalAlpha = real; K.drawLabel(ctx, 390, 930, 1, { text: P.realLabel || 'Real photo', size: 26 }); ctx.restore(); }
      ctx.restore();
      const tk = clamp((t - tTag) / 0.35);
      if (tk > 0) {
        const s = lerp(2.2, 1, smooth(tk)), wob = Math.exp(-4 * Math.max(0, t - tTag - 0.35)) * Math.sin((t - tTag) * 18) * 0.06;
        ctx.save(); ctx.translate(470, 830); ctx.rotate(-0.12 + wob); ctx.scale(s, s); ctx.globalAlpha = clamp(tk * 2);
        box(-170, -40, 340, 80, 14, RED); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; roundRect(ctx, -160, -30, 320, 60, 10); ctx.stroke();
        text(P.tag || 'AI-GENERATED', 0, 2, 'display', 36, '#ffffff', 'center', 300);
        ctx.restore();
        if (t > tTag + 0.5) { const q = pop(tTag + 0.5, 0.4); ctx.save(); ctx.globalAlpha = Math.min(1, q); text('?', 700, 640 + 6 * Math.sin(t * 3), 'display', 90, ACC); ctx.restore(); }
      }
    }
  }

  else { // caveat
    const tDef = Math.max(0.3, at(P.defaultCue, D * 0.1) - 0.3), tOff = Math.max(tDef + 0.8, at(P.offCue, D * 0.4) - 0.6);
    const tJan = Math.max(tOff + 0.8, at(P.janCue, D * 0.6) - 1.4), tSpr = Math.max(tJan + 0.8, at(P.springCue, D * 0.85) - 1.0);
    K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 640 }, { t: tOff + 0.5, zoom: 1.03, x: 487, y: 640 }, { t: tJan, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 760 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: true });
    // settings card
    const ck = pop(0.05, 0.5);
    ctx.save(); ctx.translate(487, 520); ctx.scale(ck, ck); ctx.translate(-487, -520);
    box(150, 440, 675, 150, 22, CARD);
    const on = 1 - smooth(clamp((t - tOff) / 0.3));
    checkbox(200, 515, on, 1.1);
    text(P.setting || 'Enable generative AI features', 240, 515, 'ui', 28, INK, 'left', 560);
    ctx.restore();
    if (t > tDef && on > 0.5) { const k = pop(tDef, 0.4); ctx.save(); ctx.translate(640, 440); ctx.rotate(0.06); ctx.scale(k, k); box(-140, -30, 280, 60, 30, '#ff8a3d'); text(P.defaultTag || 'ON by default', 0, 1, 'display', 28, '#2a1405', 'center', 250); ctx.restore(); }
    if (t > tOff) { const k = pop(tOff + 0.1, 0.4); K.drawLabel(ctx, 487, 655, k, { text: P.offText2 || 'You switch it off', size: 28, accent: true }); }
    // cursor
    const cin = smooth(clamp((t - (tOff - 1.0)) / 0.85)), press = clamp(1 - Math.abs(t - tOff) / 0.15);
    if (t > tOff - 1.0 && t < tJan) cursor(lerp(820, 204, cin) + smooth(clamp((t - tOff - 0.3) / 0.5)) * 50, lerp(900, 520, cin) + smooth(clamp((t - tOff - 0.3) / 0.5)) * 40, press);
    // calendar cards
    const cal = (cx, d, month, apps) => {
      const k = pop(d, 0.5); if (k <= 0) return;
      ctx.save(); ctx.translate(cx, 840); ctx.scale(k, k);
      box(-160, -140, 320, 270, 22, CARD);
      box(-160, -140, 320, 70, 22, ACC); ctx.fillStyle = ACC; ctx.fillRect(-160, -100, 320, 30);
      [-100, 100].forEach((rx) => box(rx - 8, -158, 16, 40, 8, '#c9cfe3'));
      text(month, 0, -104, 'display', 34, INK, 'center', 280);
      apps.forEach((a, i) => { box(-130, -50 + i * 80, 260, 62, 14, '#e2e6f2'); text(a, 0, -19 + i * 80, 'ui', 27, INK, 'center', 240); });
      ctx.restore();
    };
    cal(310, tJan, P.cal1Label || 'NEXT', P.janApps || ['App C', 'App D']);
    cal(665, tSpr, P.cal2Label || 'LATER', P.springApps || ['App E', 'App F']);
  }
  ctx.restore();
}
