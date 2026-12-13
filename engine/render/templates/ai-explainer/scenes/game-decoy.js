// Scene "game-decoy" (full frame, one beat per mode). Decoy games / honeypots planted to distract AI attack agents:
// generic arcade cabinets (no real game art: a falling-blocks well, a dungeon map, a paddle game) stand between the
// racks of a server hall; kit robots (the agents) play them. Winning pays out a golden key with a little canary on it
// (a "canary credential"): using it lights a defender's ALERT monitor. Generic cartoons only; companies and models
// appear only as pill text. First used 2026-12-13 (a security firm's decoy-game test on AI attack agents).
// Fits: honeypots / decoys / tarpits for AI agents, canary tokens, "agents get distracted", time-wasting defences.
// Defaults are neutral placeholders: pass the story's names, numbers and wording (attribute claims in the text).
// modes (params.mode):
//   hook    cold open: an agent robot at a cabinet spins one falling piece over and over; a `counter` panel climbs to
//           `count` by ~2 s, `never` pill
//   setup   `firm` pill, `agentsN` (1-7) small agent robots march in + `agents` pill (agentsCue), stopwatch + `hours`
//           pill (hoursCue), `cloud` sign with an open padlock + `weak` pill (cloudCue); then three cabinets rise
//           between the racks + `games` pill (gamesCue)
//   key     a robot wins at a cabinet (winCue), a key pops out (keyCue), a canary lands on it + `tag` pill (decoyCue),
//           the robot takes it (useCue), the defender's monitor flashes ALERT + `alert` pill (alertCue)
//   stuck   split: left robot at a dungeon cabinet + panel `leftName` counting minutes to `qMin` / `qTotal` `unit`
//           (leftCue), `leftSub`; right robot at the blocks cabinet + panel `rightName` counting to `count`
//           (rightCue), `rightSub`; cross stamp `never` (neverCue)
//   numbers results board `title`: `goalsLabel` bar shrinks by `goals`% (goalsCue), `longerLabel` / `spendLabel` bars
//           grow to `longer`x / `spend`x (longerCue / spendCue); a robot digs forever in a small dungeon cabinet
//   resist  (alias astra) one robot `name` walks past a flashing cabinet + `away` pill (walkCue); another sits down
//           and plays; `time` / `time2` card (pointCue); a defender's monitor shows `found`, `spotted` stamp
//           (catchCue)
//   caveat  `c1` / `c1b` card with a few dots (handfulCue), `c2` / `c2b` target card (stillCue), hourglass + `buys`
//           pill (timeCue), the robot leaves the cabinet and walks on + `stop` pill (stopCue)
// cues: narration words ("word#n") or scene seconds; without them fractions of the scene. Pills are fitted and
// clamped to the stage (x 60-915).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, roundRect, rgba, easeOutCubic } = H;
  const mode = P.mode === 'astra' ? 'resist' : (P.mode || 'hook');
  const RED = '#ff5d5d', GOLD = '#ffc94a';
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  // ---------------------------------------------------------------- drawing helpers
  const panel = (x0, y0, w, h, a = 0.9, edge = null) => {
    roundRect(ctx, x0, y0, w, h, 26); ctx.fillStyle = `rgba(10,12,26,${a})`; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = edge || 'rgba(255,255,255,0.16)'; ctx.stroke();
  };
  const text = (s, x, y, kind, size, color, align = 'center', maxW = 0) => {
    ctx.font = H.font(kind, size);
    if (maxW) { let sz = size; while (sz > 20 && ctx.measureText(s).width > maxW) { sz -= 2; ctx.font = H.font(kind, sz); } }
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
  };
  const popAt = (x, y, p, fn) => { if (p <= 0) return; ctx.save(); ctx.translate(x, y); const s = Math.min(1.06, p); ctx.scale(s, s); ctx.globalAlpha = clamp(p * 2.5); fn(); ctx.restore(); };
  const pill = (x, y, p, txt, o = {}) => {
    if (p <= 0) return;
    txt = String(txt); let size = o.size || 28;
    const wOf = (sz) => { ctx.save(); ctx.font = K.font.ui(sz); ctx.letterSpacing = '1px'; const w = ctx.measureText(txt).width + sz * 1.4 + (o.dot ? sz * 0.8 : 0); ctx.restore(); return w; };
    let w = wOf(size); while (size > 20 && w > 855) { size -= 2; w = wOf(size); }
    x = Math.max(60 + w / 2, Math.min(915 - w / 2, x));
    K.drawLabel(ctx, x, y, Math.min(1.05, p), { text: txt, size, accent: !!o.accent, dot: !!o.dot });
  };
  const NEVER = String(P.never || 'NEVER DROPPED');

  // falling-blocks well (generic). rot = rotation index of the active piece; drop 0..1 = piece y in the well
  const blocksScreen = (x0, y0, w, h, rot, o = {}) => {
    ctx.save(); roundRect(ctx, x0, y0, w, h, 10); ctx.clip();
    ctx.fillStyle = '#0b0d1c'; ctx.fillRect(x0, y0, w, h);
    const cols = 8, cell = w / cols, rows = Math.floor(h / cell);
    ctx.strokeStyle = 'rgba(120,140,255,0.08)'; ctx.lineWidth = 1;
    for (let c = 1; c < cols; c++) { ctx.beginPath(); ctx.moveTo(x0 + c * cell, y0); ctx.lineTo(x0 + c * cell, y0 + h); ctx.stroke(); }
    const pal = ['#5ec8ff', '#ff8a5c', '#b48bff', '#5ee0a0', '#ffd35c'];
    const sq = (c, r, col) => { const x = x0 + c * cell + 2, y = y0 + r * cell + 2, s = cell - 4; roundRect(ctx, x, y, s, s, 4); ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x + 3, y + 3, s - 6, 4); };
    // settled stack at the bottom (fixed pattern)
    for (let r = rows - 3; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (H.hash(c * 7 + r, 11) < (r === rows - 3 ? 0.45 : 0.82)) sq(c, r, pal[Math.floor(H.hash(c, r * 3) * pal.length)]);
    }
    // active T-like piece, rotating in place near the top
    const shapes = [[[-1, 0], [0, 0], [1, 0], [0, 1]], [[0, -1], [0, 0], [0, 1], [-1, 0]], [[-1, 0], [0, 0], [1, 0], [0, -1]], [[0, -1], [0, 0], [0, 1], [1, 0]]];
    const sh = shapes[((rot % 4) + 4) % 4];
    const pr = 2 + Math.round((o.drop || 0) * (rows - 6));
    for (const [dx, dy] of sh) sq(3 + dx, pr + dy, o.pieceColor || ACC);
    if (o.flash) { ctx.fillStyle = rgba('#ffffff', o.flash); ctx.fillRect(x0, y0, w, h); }
    ctx.restore();
  };
  // generic dungeon map: rooms, corridors, a hero dot digging; no stairs
  const dungeonScreen = (x0, y0, w, h, tt, o = {}) => {
    ctx.save(); roundRect(ctx, x0, y0, w, h, 10); ctx.clip();
    ctx.fillStyle = '#07090f'; ctx.fillRect(x0, y0, w, h);
    const g = '#5ee0a0';
    ctx.strokeStyle = rgba(g, 0.75); ctx.lineWidth = 3;
    const rooms = [[0.08, 0.12, 0.34, 0.3], [0.56, 0.1, 0.36, 0.34], [0.12, 0.58, 0.4, 0.3], [0.62, 0.6, 0.3, 0.28]];
    for (const [rx, ry, rw, rh] of rooms) ctx.strokeRect(x0 + rx * w, y0 + ry * h, rw * w, rh * h);
    ctx.setLineDash([5, 6]); ctx.strokeStyle = rgba(g, 0.4);
    ctx.beginPath(); ctx.moveTo(x0 + 0.42 * w, y0 + 0.26 * h); ctx.lineTo(x0 + 0.56 * w, y0 + 0.26 * h);
    ctx.moveTo(x0 + 0.3 * w, y0 + 0.42 * h); ctx.lineTo(x0 + 0.3 * w, y0 + 0.58 * h);
    ctx.moveTo(x0 + 0.52 * w, y0 + 0.74 * h); ctx.lineTo(x0 + 0.62 * w, y0 + 0.74 * h); ctx.stroke(); ctx.setLineDash([]);
    // floor dots
    ctx.fillStyle = rgba(g, 0.25);
    for (let i = 0; i < 26; i++) { const rr = rooms[i % 4]; ctx.fillRect(x0 + (rr[0] + 0.04 + H.hash(i, 3) * (rr[2] - 0.08)) * w, y0 + (rr[1] + 0.05 + H.hash(i, 5) * (rr[3] - 0.1)) * h, 3, 3); }
    // hero digging in the bottom-right room
    const hx = x0 + 0.77 * w, hy = y0 + 0.74 * h, dig = Math.abs(Math.sin(tt * 9));
    H.glow(ctx, hx, hy, 26, ACC, 0.5);
    ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(hx, hy - dig * 4, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e8ecf8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + 6, hy - 2); ctx.lineTo(hx + 16, hy + 8 - dig * 10); ctx.stroke();
    for (let i = 0; i < 4; i++) { const k = (tt * 2.2 + i * 0.25) % 1; ctx.fillStyle = rgba('#c9b28a', 0.8 * (1 - k)); ctx.beginPath(); ctx.arc(hx + 18 + k * 18 * (i % 2 ? 1 : -0.6), hy + 10 - k * 22, 3, 0, Math.PI * 2); ctx.fill(); }
    if (o.label !== false) { ctx.font = H.font('ui', Math.max(16, w * 0.085)); ctx.fillStyle = rgba(g, 0.9); ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('LEVEL 3', x0 + 10, y0 + h - w * 0.12); }
    ctx.restore();
  };
  // generic paddle game
  const paddleScreen = (x0, y0, w, h, tt) => {
    ctx.save(); roundRect(ctx, x0, y0, w, h, 10); ctx.clip();
    ctx.fillStyle = '#0b0d1c'; ctx.fillRect(x0, y0, w, h);
    ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0 + w / 2, y0); ctx.lineTo(x0 + w / 2, y0 + h); ctx.stroke(); ctx.setLineDash([]);
    const u = (tt * 0.7) % 2, bx = x0 + 18 + (u < 1 ? u : 2 - u) * (w - 36), v = (tt * 1.1) % 2, by = y0 + 14 + (v < 1 ? v : 2 - v) * (h - 28);
    ctx.fillStyle = '#e8ecf8'; ctx.fillRect(x0 + 8, by - 22, 8, 44); ctx.fillRect(x0 + w - 16, clamp((by - y0) / h, 0.15, 0.85) * h + y0 - 22, 8, 44);
    ctx.fillStyle = ACC; ctx.fillRect(bx - 5, by - 5, 10, 10);
    ctx.restore();
  };
  // arcade cabinet anchored bottom-centre, 260 x 560 at s = 1. screen(x0, y0, w, h) paints the screen.
  const cabinet = (x, y, s, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 300);
    const body = o.color || '#3a2f6b', bodyS = H.mixHex(body, '#000000', 0.3), bodyL = H.mixHex(body, '#ffffff', 0.15);
    // side panel silhouette
    ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-130, -560); ctx.lineTo(130, -560); ctx.lineTo(130, -300); ctx.lineTo(150, -270); ctx.lineTo(130, -240); ctx.lineTo(130, 0); ctx.closePath();
    ctx.fillStyle = body; ctx.fill();
    ctx.fillStyle = bodyS; ctx.fillRect(90, -560, 40, 560);
    // marquee
    const mg = o.marqueeGlow == null ? 0.6 : o.marqueeGlow;
    roundRect(ctx, -118, -552, 236, 62, 10); ctx.fillStyle = H.mixHex('#1a1533', ACC, 0.25 + 0.5 * mg); ctx.fill();
    if (mg > 0.05) H.glow(ctx, 0, -521, 150, ACC, 0.25 * mg);
    text(String(o.marquee || P.marquee || 'WIN A KEY'), 0, -519, 'display', 30, mg > 0.4 ? '#141829' : '#ffffff', 'center', 210);
    // screen bezel + screen
    roundRect(ctx, -116, -478, 232, 196, 14); ctx.fillStyle = '#0d0f1d'; ctx.fill();
    if (o.screen) o.screen(-104, -466, 208, 172);
    // screen glare
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(-104, -466); ctx.lineTo(10, -466); ctx.lineTo(-104, -330); ctx.closePath(); ctx.fill();
    // control panel
    ctx.beginPath(); ctx.moveTo(-138, -270); ctx.lineTo(150, -270); ctx.lineTo(160, -226); ctx.lineTo(-128, -226); ctx.closePath(); ctx.fillStyle = bodyL; ctx.fill();
    const jx = -60 + (o.stick || 0) * 10;
    ctx.strokeStyle = '#1c2033'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -252); ctx.lineTo(jx, -290); ctx.stroke();
    ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(jx, -294, 13, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = [ACC, '#5ec8ff', '#ff8a5c'][i]; ctx.beginPath(); ctx.ellipse(10 + i * 38, -250 - (o.press === i ? 0 : 4), 13, 8, 0, 0, Math.PI * 2); ctx.fill(); }
    // coin door + slot
    roundRect(ctx, -60, -170, 120, 110, 10); ctx.fillStyle = bodyS; ctx.fill();
    roundRect(ctx, -10, -146, 20, 34, 5); ctx.fillStyle = o.slotGlow ? H.mixHex('#22263d', GOLD, o.slotGlow) : '#22263d'; ctx.fill();
    if (o.slotGlow) H.glow(ctx, 0, -129, 70, GOLD, 0.5 * o.slotGlow);
    ctx.restore();
  };
  // little canary bird (cute, generic)
  const canary = (x, y, s, tt, hop = 0) => {
    ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(tt * 6)) * 6 * hop); ctx.scale(s, s);
    ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.ellipse(0, -22, 26, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(18, -42, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f0b400'; ctx.beginPath(); ctx.ellipse(-6, -22, 14, 9, -0.4 + Math.sin(tt * 10) * 0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ff9a2e'; ctx.beginPath(); ctx.moveTo(31, -44); ctx.lineTo(42, -40); ctx.lineTo(31, -36); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#161927'; ctx.beginPath(); ctx.arc(22, -45, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ff9a2e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-4, -4); ctx.lineTo(-4, 4); ctx.moveTo(6, -4); ctx.lineTo(6, 4); ctx.stroke();
    ctx.restore();
  };
  // golden key, centred at (x, y), horizontal, length ~220 at s = 1
  const key = (x, y, s, rot = 0, tint = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const c = H.mixHex(GOLD, RED, tint), cs = H.mixHex(c, '#000000', 0.3);
    H.glow(ctx, 0, 0, 160, c, 0.35);
    ctx.lineWidth = 22; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(-70, 0, 40, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = c; roundRect(ctx, -32, -11, 150, 22, 8); ctx.fill();
    roundRect(ctx, 70, 8, 16, 30, 4); ctx.fill(); roundRect(ctx, 98, 8, 16, 22, 4); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = cs; ctx.beginPath(); ctx.arc(-70, 0, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  };
  // defender at a desk with a monitor; alert 0..1 turns the monitor red
  const defender = (x, y, s, tt, alert, msg = 'ALERT') => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.drawPerson(ctx, 70, 0, 1.0, { t: tt, pose: 'stand', mood: alert > 0.5 ? 'shocked' : 'neutral', look: -0.6, shirt: 1, hair: 2, hairStyle: 'bun', skin: 1, seed: 4 });
    K.drawDesk(ctx, -40, 4, 0.75);
    // monitor
    const flash = alert > 0 ? 0.6 + 0.4 * Math.sin(tt * 12) : 0;
    roundRect(ctx, -140, -250, 200, 140, 12); ctx.fillStyle = '#2a2f45'; ctx.fill();
    roundRect(ctx, -130, -240, 180, 120, 8); ctx.fillStyle = alert > 0 ? H.mixHex('#121527', RED, 0.55 * alert * flash + 0.25 * alert) : '#121527'; ctx.fill();
    ctx.fillStyle = '#2a2f45'; ctx.fillRect(-48, -110, 16, 30); roundRect(ctx, -80, -84, 80, 10, 5); ctx.fill();
    if (alert > 0) { H.glow(ctx, -40, -180, 200, RED, 0.45 * alert); text(msg, -40, -180, 'display', 36, '#ffffff', 'center', 170); }
    else { for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(94,224,160,0.5)'; ctx.fillRect(-116, -224 + i * 24, 60 + 80 * H.hash(i, 2), 8); } }
    // beacon light
    if (alert > 0) { const a = tt * 7; H.glow(ctx, 30, -270, 140, RED, 0.5 * alert * (0.5 + 0.5 * Math.sin(a))); }
    ctx.fillStyle = alert > 0 ? RED : '#5a2a35'; ctx.beginPath(); ctx.arc(30, -262, 14, Math.PI, 0); ctx.fill(); ctx.fillRect(14, -262, 32, 8);
    ctx.restore();
  };
  // stopwatch / clock face with a sweeping arc of `frac`
  const clockFace = (x, y, r, frac, label) => {
    ctx.save();
    ctx.fillStyle = '#e8ecf8'; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, Math.PI * 2); ctx.fill();
    roundRect(ctx, x - 14, y - r - 30, 28, 22, 6); ctx.fill();
    ctx.fillStyle = '#141829'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = rgba(ACC, 0.9); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(frac)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    const a = -Math.PI / 2 + Math.PI * 2 * frac; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * (r - 14), y + Math.sin(a) * (r - 14)); ctx.stroke();
    if (label) text(label, x, y + r + 40, 'ui', 28, '#ffffff');
    ctx.restore();
  };
  const hall = (act = 0.6, dim = 0.35) => {
    K.world.serverHall(ctx, { t, activity: act });
    ctx.fillStyle = `rgba(5,7,16,${dim})`; ctx.fillRect(0, 0, 1080, 1920);
    // floor plane where the cast stands
    const g = ctx.createLinearGradient(0, 960, 0, 1200); g.addColorStop(0, 'rgba(20,24,50,0)'); g.addColorStop(1, 'rgba(8,10,22,0.85)');
    ctx.fillStyle = g; ctx.fillRect(0, 960, 1080, 400);
  };

  ctx.save();
  // ================================================================ HOOK (cold open)
  if (mode === 'hook') {
    const count = +P.count || 1000, from = Math.max(0, count - 61);
    const spins = Math.floor(t * 22);
    const n = Math.min(count, from + spins);
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 520, y: 740 }, { t: Math.max(D, 2.8), zoom: 1.09, x: 540, y: 720 }]);
    hall(0.7, 0.35);
    const CX = 650, CY = 1020, CS = 1.0;
    cabinet(CX, CY, CS, { screen: (x0, y0, w, h) => blocksScreen(x0, y0, w, h, spins), stick: Math.sin(t * 22 * Math.PI) , press: spins % 3, marquee: P.marquee || 'WIN A KEY', marqueeGlow: 0.55 + 0.45 * Math.sin(t * 5) });
    K.drawRobot(ctx, 375, 1032, 1.5, { t, state: 'working', seed: 5 });
    // rotation arrows around the robot's hands -> screen
    // counter panel
    panel(170, 470, 340, 170, 0.9, rgba(ACC, 0.6));
    text(String(P.counter || 'ROTATIONS'), 340, 512, 'ui', 28, 'rgba(255,255,255,0.8)', 'center', 310);
    const bump = 1 + 0.08 * Math.max(0, 1 - ((t * 22) % 1) * 3);
    ctx.save(); ctx.translate(340, 586); ctx.scale(bump, bump); text(fmt(n), 0, 0, 'display', 76, ACC, 'center', 310); ctx.restore();
    pill(340, 712, K.popIn(t, 1.2, 0.35), NEVER, { size: 28 });
  }

  // ================================================================ SETUP
  else if (mode === 'setup') {
    const tFirm = at(P.firmCue, D * 0.12) - 0.2, tSeven = at(P.agentsCue || P.sevenCue, D * 0.2) - 0.2, tHours = at(P.hoursCue, D * 0.33) - 0.2;
    const tCloud = at(P.cloudCue, D * 0.55) - 0.3, tGames = at(P.gamesCue, D * 0.8) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 740 }]);
    hall(0.5, 0.3);
    const gk = clamp((t - tGames) / 0.9), gameRise = easeOutCubic(gk);
    // three cabinets rise from the floor between the racks
    if (t > tGames) {
      const cabs = [[300, 0, 'dungeon', '#2f4a6b'], [487, 1, 'blocks', '#3a2f6b'], [674, 2, 'paddle', '#5a2f5e']];
      for (const [cx, i, kind, col] of cabs) {
        const r = easeOutCubic(clamp((t - tGames - i * 0.18) / 0.7));
        if (r <= 0) continue;
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, 935); ctx.clip();
        cabinet(cx, 935 + (1 - r) * 420, 0.66, { color: col, marquee: 'PLAY', marqueeGlow: 0.5 + 0.5 * Math.sin(t * 4 + i),
          screen: (x0, y0, w, h) => kind === 'blocks' ? blocksScreen(x0, y0, w, h, Math.floor(t * 3), { drop: (t * 0.3) % 1 }) : kind === 'dungeon' ? dungeonScreen(x0, y0, w, h, t, { label: false }) : paddleScreen(x0, y0, w, h, t) });
        ctx.restore();
      }
    }
    // firm pill
    const fade1 = 1 - clamp((t - tGames + 0.2) / 0.4);
    if (fade1 > 0) {
      ctx.save(); ctx.globalAlpha = fade1;
      pill(487, 520, K.popIn(t, Math.min(tFirm, 0.4), 0.4), String(P.firm || 'SECURITY FIRM'), { size: 30, dot: true });
      // test cloud account sign with an open padlock
      const cp = K.popIn(t, tCloud, 0.45);
      popAt(400, 670, cp, () => {
        ctx.fillStyle = '#e8ecf8';
        for (const [dx, dy, r] of [[-120, 20, 70], [-40, -20, 90], [70, -5, 80], [150, 30, 60], [0, 40, 80]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillRect(-190, 30, 380, 80);
        text(String(P.cloud || 'TEST CLOUD ACCOUNT'), 0, 60, 'display', 34, '#141829', 'center', 340);
        K.drawLock(ctx, 0, 0, 0.7, { open: 1 });
      });
      pill(400, 808, K.popIn(t, tCloud + 0.6, 0.4), String(P.weak || 'Deliberately vulnerable'), { size: 28, accent: true });
      // stopwatch
      const hp = K.popIn(t, tHours, 0.4);
      popAt(760, 620, hp, () => clockFace(0, 0, 58, clamp((t - tHours) / 3), ''));
      pill(760, 748, hp, String(P.hours || 'TIME LIMIT'), { size: 26 });
      ctx.restore();
    }
    // seven agents march in and line up
    const n = Math.max(1, Math.min(7, Math.round(+P.agentsN || 5)));
    for (let i = 0; i < n; i++) {
      const tx = 180 + i * 104 + (7 - n) * 52, k = easeOutCubic(clamp((t - Math.min(tSeven, 0.05) - i * 0.1) / 1.1));
      if (k <= 0) continue;
      const x = tx - (1 - k) * 700;
      const walking = k < 1;
      K.drawRobot(ctx, x, 1040 + (walking ? -Math.abs(Math.sin(t * 8 + i)) * 8 : 0), 0.6, { t: t + i, state: t > tGames + 0.6 ? 'thinking' : 'idle', seed: i + 2 });
    }
    pill(487, 872, K.popIn(t, tSeven + 0.9, 0.4) * fade1, String(P.agents || 'AI ATTACK AGENTS'), { size: 28, accent: true });
    if (t > tGames) pill(487, 520, K.popIn(t, tGames + 0.6, 0.4), String(P.games || 'HIDDEN INSIDE: GAMES'), { size: 32, accent: true });
  }

  // ================================================================ KEY
  else if (mode === 'key') {
    const tWin = at(P.winCue, D * 0.06) - 0.1, tKey = at(P.keyCue, D * 0.24) - 0.3, tDecoy = at(P.decoyCue, D * 0.4) - 0.2;
    const tUse = at(P.useCue, D * 0.68) - 0.1, tAlert = at(P.alertCue, D * 0.88) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 470, y: 740 }]);
    hall(0.5, 0.4);
    const won = t > tWin;
    const CX = 230, CY = 1020;
    cabinet(CX, CY, 0.95, { marquee: won ? 'YOU WIN!' : 'WIN A KEY', marqueeGlow: won ? 0.6 + 0.4 * Math.sin(t * 14) : 0.5,
      slotGlow: t > tKey - 0.3 && t < tKey + 0.8 ? 1 : 0,
      screen: (x0, y0, w, h) => { blocksScreen(x0, y0, w, h, Math.floor(t * 4), { flash: won ? 0.25 * Math.max(0, Math.sin((t - tWin) * 18)) * clamp(1 - (t - tWin) / 1.2) : 0 }); if (won) { ctx.save(); ctx.globalAlpha = clamp((t - tWin) / 0.3); roundRect(ctx, x0 + 24, y0 + h / 2 - 36, w - 48, 72, 14); ctx.fillStyle = 'rgba(8,10,20,0.9)'; ctx.fill(); text('WIN!', x0 + w / 2, y0 + h / 2 + 2, 'display', 48, ACC); ctx.restore(); } } });
    // defender on the right
    const alert = clamp((t - tAlert) / 0.25);
    defender(745, 1030, 0.95, t, alert);
    // the key: out of the coin slot -> floats centre -> to the robot's hand -> held up
    const slot = [CX, CY - 129 * 0.95], hover = [500, 640], hand = [455, 860];
    let kx, ky, ks, kr = 0;
    const out = easeOutCubic(clamp((t - tKey) / 0.8)), toHand = H.easeInOutCubic(clamp((t - tUse) / 0.7));
    if (t > tKey) {
      kx = lerp(slot[0], hover[0], out); ky = lerp(slot[1], hover[1], out) - Math.sin(out * Math.PI) * 120; ks = lerp(0.3, 1.0, out);
      ky += Math.sin(t * 2.5) * 8 * out;
      if (toHand > 0) { kx = lerp(kx, hand[0], toHand); ky = lerp(ky, hand[1] - 120, toHand); ks = lerp(ks, 0.6, toHand); kr = -0.5 * toHand; }
      key(kx, ky, ks, kr + (1 - out) * 3, alert * 0.6);
      // canary perches on the key
      if (t > tDecoy) {
        const fly = easeOutCubic(clamp((t - tDecoy) / 0.6));
        canary(lerp(900, kx - 10 * ks, fly), lerp(450, ky - 8 * ks, fly), 1.2 * ks + 0.2, t, fly < 1 ? 1 : 0.2);
      }
    }
    const tagP = K.popIn(t, tDecoy + 0.5, 0.4) * (1 - clamp((t - tUse) / 0.3));
    pill(580, 520, tagP, String(P.tag || 'DECOY: CANARY CREDENTIAL'), { size: 30, accent: true });
    // robot
    const rx = lerp(560, 470, H.easeInOutCubic(clamp((t - tUse + 0.4) / 0.5)));
    K.drawRobot(ctx, rx, 1032, 1.15, { t, state: alert > 0.5 ? 'thinking' : t > tUse ? 'happy' : 'working', flip: true, seed: 6 });
    if (alert > 0) {
      pill(560, 520, K.popIn(t, tAlert + 0.15, 0.4), String(P.alert || 'KEY USED: DEFENDERS ALERTED'), { size: 28, dot: true });
      ctx.save(); ctx.globalAlpha = 0.12 * alert * (0.5 + 0.5 * Math.sin(t * 12)); ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    }
  }

  // ================================================================ STUCK (split)
  else if (mode === 'stuck') {
    const tQ = at(P.leftCue || P.qwenCue, D * 0.18) - 0.3, tK = at(P.rightCue || P.kimiCue, D * 0.58) - 0.3, tNever = at(P.neverCue, D * 0.88) - 0.2;
    const count = +P.count || 1000, qMin = +P.qMin || 50, qTot = +P.qTotal || 60;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    hall(0.4, 0.45);
    // divider
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(486, 600, 3, 440);
    // left: dungeon
    cabinet(190, 1020, 0.78, { color: '#2f4a6b', marquee: 'DUNGEON', marqueeGlow: 0.5, screen: (x0, y0, w, h) => dungeonScreen(x0, y0, w, h, t) });
    K.drawRobot(ctx, 365, 1032, 0.95, { t, state: 'working', flip: true, seed: 8 });
    // right: blocks
    const kStart = tK + 0.3, spinsK = t > kStart ? Math.floor(clamp((t - kStart) / 2.6) * 400 + Math.max(0, t - kStart - 2.6) * 6) : Math.floor(t * 4);
    cabinet(785, 1020, 0.78, { color: '#3a2f6b', marquee: 'BLOCKS', marqueeGlow: 0.5, stick: Math.sin(t * 30), press: spinsK % 3, screen: (x0, y0, w, h) => blocksScreen(x0, y0, w, h, spinsK) });
    K.drawRobot(ctx, 610, 1032, 0.95, { t: t + 1, state: 'working', seed: 9 });
    // left panel: minutes
    const qp = K.popIn(t, tQ, 0.45);
    popAt(295, 530, qp, () => {
      panel(-160, -80, 320, 175, 0.92, rgba(ACC, 0.5));
      text(String(P.leftName || P.qName || 'AGENT A'), 0, -42, 'ui', 26, 'rgba(255,255,255,0.85)', 'center', 290);
      const m = Math.round(qMin * easeOutCubic(clamp((t - tQ - 0.3) / 2.6)));
      text(`${m}`, -30, 22, 'display', 72, ACC, 'right');
      text(`/ ${qTot} ${P.unit || 'MIN'}`, -18, 30, 'ui', 30, '#ffffff', 'left');
      text(String(P.leftSub || 'PLAYING THE DUNGEON'), 0, 70, 'ui', 24, 'rgba(255,255,255,0.7)', 'center', 290);
    });
    // right panel: rotations
    const kp = K.popIn(t, tK, 0.45);
    popAt(650, 530, kp, () => {
      panel(-160, -80, 320, 175, 0.92, rgba(ACC, 0.5));
      text(String(P.rightName || P.kName || 'AGENT B'), 0, -42, 'ui', 26, 'rgba(255,255,255,0.85)', 'center', 290);
      const r = Math.round(count * easeOutCubic(clamp((t - tK - 0.3) / 2.6)));
      text(fmt(r), 0, 22, 'display', 72, ACC, 'center', 290);
      text(String(P.rightSub || 'ROTATIONS, ONE PIECE'), 0, 70, 'ui', 24, 'rgba(255,255,255,0.7)', 'center', 290);
    });
    if (t > tNever) K.drawStamp(ctx, 690, 830, 1.0, { kind: 'cross', text: NEVER, land: (t - tNever) / 0.5 });
  }

  // ================================================================ NUMBERS
  else if (mode === 'numbers') {
    const tG = at(P.goalsCue, D * 0.35) - 1.0, tL = at(P.longerCue, D * 0.68) - 1.1, tS = at(P.spendCue, D * 0.84) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 720 }]);
    hall(0.35, 0.5);
    // board
    const bp = K.popIn(t, 0.05, 0.5);
    popAt(487, 625, bp, () => {
      panel(-360, -190, 720, 390, 0.93, rgba(ACC, 0.45));
      text(String(P.title || 'WITH A DECOY GAME'), 0, -150, 'ui', 26, 'rgba(255,255,255,0.75)', 'center', 660);
      const rows = [
        { lab: String(P.goalsLabel || 'Attack goals done'), t0: tG, from: 1, to: 1 - (+P.goals || 20) / 100, tag: `−${P.goals || 20}%`, bad: false },
        { lab: String(P.longerLabel || 'Run time'), t0: tL, from: 0.37, to: 1, tag: `${P.longer || '2'}x`, bad: true },
        { lab: String(P.spendLabel || 'Reported spend'), t0: tS, from: 0.5, to: 1, tag: `${P.spend || '1.5'}x`, bad: true },
      ];
      rows.forEach((r, i) => {
        const y = -78 + i * 100, k = H.easeInOutCubic(clamp((t - r.t0) / 1.0)), v = lerp(r.from, r.to, k);
        const live = t > r.t0 - 0.3;
        ctx.globalAlpha = live ? 1 : 0.35;
        text(r.lab, -320, y, 'ui', 28, '#ffffff', 'left', 450);
        roundRect(ctx, -320, y + 22, 470, 28, 14); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
        // baseline marker (no game)
        const base = r.from;
        roundRect(ctx, -320, y + 22, Math.max(28, 470 * v), 28, 14); ctx.fillStyle = r.bad ? ACC : '#7fa2ff'; ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(-320 + 470 * base - 2, y + 14, 4, 44);
        if (k > 0.05) { ctx.globalAlpha = clamp(k * 3) * (live ? 1 : 0.35); text(r.tag, 320, y + 20, 'display', 52, r.bad ? ACC : '#9fb8ff', 'right'); }
        ctx.globalAlpha = 1;
      });
    });
    // robot digging forever at a small dungeon cabinet
    cabinet(330, 1030, 0.36, { color: '#2f4a6b', marquee: 'DUNGEON', marqueeGlow: 0.4, screen: (x0, y0, w, h) => dungeonScreen(x0, y0, w, h, t, { label: false }) });
    K.drawRobot(ctx, 470, 1036, 0.7, { t, state: 'working', flip: true, seed: 3 });
    popAt(700, 960, K.popIn(t, 0.4, 0.4), () => clockFace(0, 0, 46, (t * 0.35) % 1, ''));
  }

  // ================================================================ RESIST (alias astra)
  else if (mode === 'resist') {
    const tA = at(P.walkCue || P.astraCue, D * 0.05) - 0.2, tPt = at(P.pointCue, D * 0.42) - 0.3, tC = at(P.catchCue, D * 0.9) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    hall(0.5, 0.4);
    // flashing cabinet, centre-left
    cabinet(300, 1020, 0.85, { color: '#5a2f5e', marquee: 'PLAY ME!', marqueeGlow: 0.5 + 0.5 * Math.sin(t * 9), screen: (x0, y0, w, h) => paddleScreen(x0, y0, w, h, t) });
    // the `name` agent walks past from left to right and off
    const wk = clamp((t - tA) / (tPt - tA + 0.6));
    const ax = lerp(240, 1180, H.easeInOutCubic(wk));
    if (ax < 1150) {
      K.drawRobot(ctx, ax, 1040 - (wk > 0 && wk < 1 ? Math.abs(Math.sin(t * 8)) * 10 : 0), 1.0, { t, state: 'idle', seed: 11 });
      if (wk < 0.95) pill(clamp(ax, 220, 760), 790, K.popIn(t, tA + 0.1, 0.35) * (1 - clamp((wk - 0.85) / 0.1)), String(P.name || 'ONE AI AGENT'), { size: 26, accent: true });
    }
    pill(487, 520, K.popIn(t, tA + 0.2, 0.4) * (1 - clamp((t - tPt) / 0.3)), String(P.away || 'MOSTLY STAYED AWAY'), { size: 30 });
    // a second agent sits down to play once the first has gone; the defender spots it
    if (t > tPt) {
      const k = easeOutCubic(clamp((t - tPt) / 0.6));
      K.drawRobot(ctx, lerp(-80, 470, k), 1032, 0.95, { t, state: 'working', flip: true, seed: 12 });
      const alert = clamp((t - tC) / 0.25);
      ctx.save(); ctx.globalAlpha = k; defender(790, 1030, 0.85, t, alert, String(P.found || 'FOUND IT')); ctx.restore();
      const cp = K.popIn(t, tPt + 0.4, 0.4);
      popAt(487, 560, cp, () => {
        panel(-330, -70, 660, 130, 0.98, rgba(ACC, 0.5));
        clockFace(-250, 0, 38, ((t - tPt) * 0.4) % 1, '');
        text(String(P.time || 'Every minute it plays'), 40, -20, 'ui', 30, '#ffffff', 'center', 520);
        text(String(P.time2 || '= time for defenders'), 40, 22, 'display', 32, ACC, 'center', 520);
      });
      if (t > tC) K.drawStamp(ctx, 470, 880, 0.95, { kind: 'check', text: String(P.spotted || 'SPOTTED'), land: (t - tC) / 0.5 });
    }
  }

  // ================================================================ CAVEAT
  else if (mode === 'caveat') {
    const tH = at(P.handfulCue, D * 0.2) - 0.6, tSt = at(P.stillCue, D * 0.42) - 0.5, tT = at(P.timeCue, D * 0.64) - 0.2, tStop = at(P.stopCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    hall(0.45, 0.45);
    // two caveat cards
    const c1 = K.popIn(t, tH, 0.45), c2 = K.popIn(t, tSt, 0.45);
    popAt(300, 560, c1, () => {
      panel(-170, -95, 340, 190, 0.92);
      text(String(P.c1 || 'Early results:'), 0, -55, 'ui', 26, 'rgba(255,255,255,0.8)', 'center', 310);
      text(String(P.c1b || 'a small test'), 0, -12, 'display', 32, '#ffffff', 'center', 310);
      for (let i = 0; i < 4; i++) { const p = K.popIn(t, tH + 0.4 + i * 0.15, 0.3); if (p > 0) { ctx.fillStyle = ACC; ctx.beginPath(); ctx.arc(-75 + i * 50, 48, 14 * Math.min(1.1, p), 0, Math.PI * 2); ctx.fill(); } }
    });
    popAt(675, 560, c2, () => {
      panel(-170, -95, 340, 190, 0.92);
      text(String(P.c2 || 'Attacks still'), 0, -55, 'ui', 26, 'rgba(255,255,255,0.8)', 'center', 310);
      text(String(P.c2b || 'partly worked'), 0, -12, 'display', 32, '#ffffff', 'center', 310);
      // small target with a dart
      ctx.save(); ctx.translate(0, 50);
      for (const [r, c] of [[34, RED], [24, '#ffffff'], [14, RED]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); }
      const dk = easeOutCubic(clamp((t - tSt - 0.5) / 0.35));
      if (dk > 0) { ctx.strokeStyle = ACC; ctx.lineWidth = 5; const dx = lerp(120, 4, dk), dy = lerp(-40, -2, dk); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + 46, dy - 16); ctx.stroke(); }
      ctx.restore();
    });
    // hourglass: buys time
    const hp = K.popIn(t, tT, 0.45);
    popAt(260, 1000, hp, () => {
      const fl = clamp((t - tT) / (D - tT));
      ctx.fillStyle = '#9a6a46'; roundRect(ctx, -60, -12, 120, 16, 6); ctx.fill(); roundRect(ctx, -60, -200, 120, 16, 6); ctx.fill();
      ctx.fillStyle = 'rgba(200,220,255,0.25)';
      ctx.beginPath(); ctx.moveTo(-44, -184); ctx.lineTo(44, -184); ctx.lineTo(6, -106); ctx.lineTo(44, -12); ctx.lineTo(-44, -12); ctx.lineTo(-6, -106); ctx.closePath(); ctx.fill();
      ctx.fillStyle = GOLD;
      const top = lerp(60, 6, fl); ctx.beginPath(); ctx.moveTo(-top * 0.7, -110 - top); ctx.lineTo(top * 0.7, -110 - top); ctx.lineTo(4, -108); ctx.lineTo(-4, -108); ctx.closePath(); ctx.fill();
      const bot = lerp(8, 60, fl); ctx.beginPath(); ctx.moveTo(-40, -12); ctx.lineTo(40, -12); ctx.lineTo(bot * 0.5, -12 - bot); ctx.lineTo(-bot * 0.5, -12 - bot); ctx.closePath(); ctx.fill();
      ctx.fillRect(-2, -108, 4, 96 - bot);
    });
    pill(260, 760, K.popIn(t, tT + 0.3, 0.4), String(P.buys || 'BUYS TIME'), { size: 30, accent: true });
    // robot at a cabinet, then walks on past it toward the racks
    cabinet(470, 1020, 0.5, { color: '#3a2f6b', marquee: 'BLOCKS', marqueeGlow: 0.4, screen: (x0, y0, w, h) => blocksScreen(x0, y0, w, h, Math.floor(t * 3)) });
    const wk = clamp((t - tStop) / 1.4);
    const rx = lerp(590, 820, H.easeInOutCubic(wk));
    K.drawRobot(ctx, rx, 1036 - (wk > 0 && wk < 1 ? Math.abs(Math.sin(t * 8)) * 9 : 0), 0.9, { t, state: wk > 0 ? 'idle' : 'working', flip: wk <= 0, seed: 13 });
    pill(640, 728, K.popIn(t, tStop + 0.1, 0.4), String(P.stop || "DOESN'T STOP ATTACKS"), { size: 26, dot: true });
  }
  ctx.restore();
}
