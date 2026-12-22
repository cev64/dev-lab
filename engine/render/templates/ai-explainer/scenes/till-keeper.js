// Scene "till-keeper" (full frame, one module, several modes). "A store lets an outside AI agent in to browse, but
// keeps the cash register": a generic store interior with shelves, an open entrance, and a checkout counter with a
// cartoon cash register; the kit robot is the outside agent. No logos: store / agent / checkout-assistant names are
// plain text pills only. People are generic kit cartoons. First used 2026-12-22 ("instinct-amazon").
// Fits: "an AI agent can browse/recommend at store X but the store's own assistant does checkout", "who owns the
// checkout", "outside agents blocked / let in".
// modes:
//   hook    (cold open, ~3 s): the robot (`agent`) is already walking in with a box at frame 0; a barrier arm slams
//           down in front of the register, a padlock drops on it, the register screen lights with `keeper` and a
//           `lock` pill pops by ~1.6 s; `store` pill. params: store, agent, keeper, lock
//   deal    dusk street: a person texts (`ask` bubble), the robot (`agent` pill) waits by the `store` front; `date`,
//           `deal`, `kind` pills on cues; the doors open on dealCue and product boxes come out to the robot on
//           suggestCue + `reply` pill. params: store, agent, date, deal, kind, ask, reply + dateCue, dealCue, kindCue,
//           askCue, suggestCue
//   shut    dusk street, store doors locked (strictCue): robot 1 (`first`) walks up and bounces off (blockCue,
//           `firstDate` pill + `stamp` (BLOCKED) stamp), then robot 2 (`second`, in a hat and sunglasses) sneaks up,
//           a `doc` (LAWSUIT) folder lands on it (suedCue, `secondDate`), `alleged` pill (disguiseCue). params: store,
//           first, firstDate, second, secondDate, alleged, stamp, doc + cues strictCue, blockCue, suedCue, disguiseCue
//   inside  best as a 2-beat span: the robot stands in the glowing entrance; `first` ribbon + `firstSub` (firstCue),
//           `official` pill (officialCue); walks in and takes a box from a shelf (doorCue); walks to the register,
//           the barrier slams + padlock + `cant` pill (catchCue); a phone card (`agent` header) with a `link` button
//           pops (linkCue), a hand taps it (tapCue); the register lights up with `screen` (else `keeper`), a `keeper`
//           pill, the box slides onto the counter and the drawer opens (keeperCue, alias alexaCue). params: store,
//           agent, keeper, screen, first, firstSub, official, cant, link
//   caveat  interior: the robot holds the box (`finds` pill, findsCue), the register rings (`rings` pill, ringsCue);
//           a two-row card: open padlock `browse` / `browseNote` (browseCue), closed padlock `pay` / `payNote`
//           (payCue); then `us` (usCue; any limit, e.g. a region) and `terms` + "?" (termsCue) rows. params: keeper,
//           finds, rings, browse, browseNote, pay, payNote, us, terms + cues
// Defaults are generic placeholders ("Store", "AI agent", "Store assistant", "Limited rollout", ...): pass the
// story's names; attribute claims in the labels ("..., the store alleges").
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room / street background, around (487, 1030), so the action and
//   text stay inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-22).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, lerp, roundRect, rgba, mixHex } = H;
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const pop = (d, dur = 0.4) => Math.min(1.04, K.popIn(t, d, dur));
  const mode = P.mode || 'hook';
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom (called right after the background)
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const DANGER = '#ff6b5e', GREEN = '#3fbf7f', INK = '#141829';
  const BOXC = ['#ff9f5a', '#6fb3ff', '#c08cff', '#ffd166', '#5fd0b5'];

  // ------------------------------------------------------------------ helpers
  function box(x, y, w, h, col) {
    ctx.save();
    roundRect(ctx, x - w / 2, y - h, w, h, 7); ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(x - w / 2, y - h * 0.45, w, h * 0.45);
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(x - 5, y - h, 10, h);
    ctx.restore();
  }
  // the agent robot, optionally holding a box in front of its chest
  function agent(x, y, s, o = {}) {
    const bob = o.walking ? -Math.abs(Math.sin(t * 7)) * 6 : 0;
    K.drawRobot(ctx, x, y + bob, s, { t, state: o.state || 'idle', seed: o.seed || 4, flip: o.flip, talk: 0 });
    if (o.disguise) {
      // sunglasses + a hat on the head (head spans y -210..-138 at scale 1)
      ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
      ctx.fillStyle = '#0d0f1c';
      roundRect(ctx, -44, -186, 38, 22, 8); ctx.fill(); roundRect(ctx, 6, -186, 38, 22, 8); ctx.fill();
      ctx.fillRect(-8, -180, 16, 5);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-38, -182, 12, 4); ctx.fillRect(12, -182, 12, 4);
      // hat
      ctx.fillStyle = '#3b3550'; roundRect(ctx, -78, -222, 156, 16, 8); ctx.fill();
      roundRect(ctx, -46, -268, 92, 52, 16); ctx.fill();
      ctx.fillStyle = '#7a6a9e'; ctx.fillRect(-46, -232, 92, 10);
      ctx.restore();
    }
    if (o.box) box(x + (o.boxDx || 0) * s, y + bob - 66 * s, 92 * s, 70 * s, o.boxCol || BOXC[0]);
  }
  // the store interior: back wall with shelves, entrance on the left, checkout counter + register on the right
  function interior(o = {}) {
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, wall: '#2b3263', floor: '#1d2246', floorY: 870 });
    fitT();
    // ceiling lights
    for (let i = 0; i < 3; i++) { const lx = 200 + i * 300; K.glow(ctx, lx, 380, 170, '#fff3c4', 0.12); roundRect(ctx, lx - 70, 372, 140, 12, 6); ctx.fillStyle = '#e8edf8'; ctx.fill(); }
    // entrance (left): door frame with glowing outside
    const ex = 150, eTop = 600, eW = 170;
    K.glow(ctx, ex, 760, 200, ACC, 0.18 + 0.25 * (o.doorGlow || 0));
    roundRect(ctx, ex - eW / 2 - 12, eTop - 12, eW + 24, 870 - eTop + 12, 10); ctx.fillStyle = '#151933'; ctx.fill();
    const g = ctx.createLinearGradient(0, eTop, 0, 870); g.addColorStop(0, '#5a5590'); g.addColorStop(1, '#ffcf8a');
    ctx.fillStyle = g; ctx.fillRect(ex - eW / 2, eTop, eW, 870 - eTop);
    // slid-open door panels at the sides
    ctx.fillStyle = 'rgba(160,180,230,0.35)'; ctx.fillRect(ex - eW / 2, eTop, 22, 870 - eTop); ctx.fillRect(ex + eW / 2 - 22, eTop, 22, 870 - eTop);
    // light spilling onto the floor
    ctx.save(); ctx.globalAlpha = 0.18 + 0.2 * (o.doorGlow || 0); ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.moveTo(ex - eW / 2, 870); ctx.lineTo(ex + eW / 2, 870); ctx.lineTo(ex + eW / 2 + 140, 1060); ctx.lineTo(ex - eW / 2 - 40, 1060); ctx.closePath(); ctx.fill(); ctx.restore();
    // shelves (middle back wall)
    const s0 = 290, s1 = 560;
    roundRect(ctx, s0, 520, s1 - s0, 350, 8); ctx.fillStyle = '#3a4279'; ctx.fill();
    for (let r = 0; r < 3; r++) {
      const sy = 620 + r * 110;
      ctx.fillStyle = '#4f5a9a'; ctx.fillRect(s0 - 6, sy, s1 - s0 + 12, 12);
      for (let c = 0; c < 4; c++) {
        if (o.taken && r === 1 && c === 1) continue;
        const bw = 44 + 14 * H.hash(r, c), bh = 50 + 30 * H.hash(c, r + 7);
        box(s0 + 40 + c * 64, sy, bw, bh, BOXC[(r * 4 + c) % BOXC.length]);
      }
    }
    // checkout sign hanging over the counter
    ctx.strokeStyle = '#8a93b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(700, 380); ctx.lineTo(700, 470); ctx.moveTo(860, 380); ctx.lineTo(860, 470); ctx.stroke();
    roundRect(ctx, 660, 466, 240, 58, 12); ctx.fillStyle = '#15182e'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
    ctx.font = H.font('display', 30); ctx.fillStyle = ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('CHECKOUT', 780, 497);
  }
  // counter + register on the right. o: lit 0..1, drawer 0..1, lock 0..1 (padlock drop), keeper (screen text)
  function counter(o = {}) {
    const cx0 = 610, cx1 = 940, top = 880;
    K.shadow(ctx, 775, 1040, 360);
    roundRect(ctx, cx0, top, cx1 - cx0, 1040 - top, 12); ctx.fillStyle = '#5b4a7a'; ctx.fill();
    roundRect(ctx, cx0 - 10, top - 14, cx1 - cx0 + 20, 22, 8); ctx.fillStyle = '#7e6aa6'; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(cx0, top + 70, cx1 - cx0, 8);
    // register body
    const rx = 790, ry = top - 14;
    // drawer (slides out to the left, under the body)
    const dr = clamp(o.drawer || 0);
    roundRect(ctx, rx - 100 - 60 * dr, ry - 40, 200, 36, 6); ctx.fillStyle = '#2d3352'; ctx.fill();
    if (dr > 0.05) { for (let i = 0; i < 3; i++) { roundRect(ctx, rx - 150 - 60 * dr + i * 34 + 54, ry - 34, 26, 22, 4); ctx.fillStyle = ['#7fd19b', '#7fd19b', '#ffd166'][i]; ctx.fill(); } }
    ctx.beginPath(); ctx.moveTo(rx - 105, ry - 40); ctx.lineTo(rx + 105, ry - 40); ctx.lineTo(rx + 85, ry - 150); ctx.lineTo(rx - 85, ry - 150); ctx.closePath();
    ctx.fillStyle = '#3d4570'; ctx.fill();
    // keys
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { roundRect(ctx, rx - 62 + c * 32 + r * 4, ry - 128 + r * 36, 24, 24, 5); ctx.fillStyle = '#5d679a'; ctx.fill(); }
    // screen on a post
    ctx.fillStyle = '#2b3152'; ctx.fillRect(rx - 6, ry - 190, 12, 44);
    const lit = clamp(o.lit || 0);
    if (lit > 0) K.glow(ctx, rx, ry - 230, 150, ACC, 0.45 * lit);
    roundRect(ctx, rx - 95, ry - 270, 190, 84, 14); ctx.fillStyle = '#141829'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = lit > 0 ? rgba(ACC, 0.4 + 0.6 * lit) : '#4b5384'; ctx.stroke();
    roundRect(ctx, rx - 82, ry - 258, 164, 60, 10); ctx.fillStyle = mixHex('#1f2a4a', ACC, 0.25 * lit); ctx.fill();
    ctx.font = H.font('display', 30); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = lit > 0.5 ? ACC : '#9aa3c8';
    ctx.fillText(lit > 0.5 ? (o.keeper || 'Store') : '$ 0.00', rx, ry - 227, 150);
    // padlock dropping onto the register front
    const lk = o.lock || 0;
    if (lk > 0) {
      const u = clamp(lk / 0.5), dy = (1 - K.easeOutBack(u)) * -160;
      K.drawLock(ctx, rx + 120, ry + 70 + dy, 0.8, { open: 0 });
    }
  }
  // the barrier arm hinged at the counter's left end; down 0 (up) .. 1 (down, pointing left)
  function barrier(down) {
    const px = 600, py = 1040, ph = 130;
    ctx.fillStyle = '#2d3352'; roundRect(ctx, px - 12, py - ph - 15, 24, ph + 15, 8); ctx.fill();
    ctx.save(); ctx.translate(px, py - ph);
    ctx.rotate(Math.PI / 2 * (1 - down));
    // arm points left (negative x) when down=1, up when 0
    const L = 230;
    roundRect(ctx, -L, -13, L, 26, 13); ctx.fillStyle = '#f2f4fa'; ctx.fill();
    ctx.save(); ctx.beginPath(); roundRect(ctx, -L, -13, L, 26, 13); ctx.clip();
    ctx.fillStyle = DANGER; for (let i = 0; i < 6; i++) ctx.fillRect(-L + i * 46, -13, 23, 26);
    ctx.restore();
    ctx.restore();
    ctx.beginPath(); ctx.arc(px, py - ph, 16, 0, Math.PI * 2); ctx.fillStyle = '#8a93b8'; ctx.fill();
  }
  function storeFront(x0, x1, top, sign, openAmt, lockAmt) {
    const mid = (x0 + x1) / 2, bottom = 1000;
    K.shadow(ctx, mid, bottom + 4, x1 - x0 + 20);
    roundRect(ctx, x0, top, x1 - x0, bottom - top, 12); ctx.fillStyle = '#343a6a'; ctx.fill();
    for (let i = 0; i < 7; i++) {
      const a = lerp(x0 - 8, x1 + 8, i / 7), b = lerp(x0 - 8, x1 + 8, (i + 1) / 7);
      ctx.beginPath(); ctx.moveTo(a, top + 120); ctx.lineTo(b, top + 120); ctx.lineTo(b + 3, top + 160); ctx.arc((a + b) / 2 + 3, top + 160, (b - a) / 2, 0, Math.PI); ctx.closePath();
      ctx.fillStyle = i % 2 ? '#e8edf8' : ACC; ctx.fill();
    }
    roundRect(ctx, mid - 130, top + 26, 260, 70, 12); ctx.fillStyle = '#15182e'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.85); ctx.stroke();
    ctx.font = H.font('display', 36); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#e8edf8'; ctx.fillText(sign || 'STORE', mid, top + 62);
    // windows
    for (const wx of [x0 + 22, mid + 100]) {
      roundRect(ctx, wx, 830, 70, 130, 8); ctx.fillStyle = '#ffd98a'; ctx.globalAlpha = 0.8; ctx.fill(); ctx.globalAlpha = 1;
    }
    const dw = 150, dt = bottom - 200;
    K.glow(ctx, mid, bottom - 90, 190, ACC, 0.05 + 0.32 * openAmt);
    roundRect(ctx, mid - dw / 2 - 8, dt - 8, dw + 16, 208, 8); ctx.fillStyle = '#1a1d36'; ctx.fill();
    ctx.fillStyle = '#fff1c4'; ctx.fillRect(mid - dw / 2, dt, dw, 200);
    const half = (dw / 2) * (1 - 0.88 * openAmt);
    ctx.fillStyle = '#5a6496'; ctx.fillRect(mid - dw / 2, dt, half, 200); ctx.fillRect(mid + dw / 2 - half, dt, half, 200);
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; if (half > 20) { ctx.fillRect(mid - dw / 2 + 10, dt + 14, half - 20, 22); ctx.fillRect(mid + dw / 2 - half + 10, dt + 14, half - 20, 22); }
    if (lockAmt > 0) {
      const u = clamp(lockAmt / 0.45), dy = (1 - K.easeOutBack(u)) * -120;
      // chain across the doors
      ctx.strokeStyle = '#b9c1d6'; ctx.lineWidth = 6; ctx.globalAlpha = u;
      ctx.beginPath(); ctx.moveTo(mid - dw / 2, dt + 92); ctx.quadraticCurveTo(mid, dt + 120 + dy * 0.2, mid + dw / 2, dt + 92); ctx.stroke(); ctx.globalAlpha = 1;
      K.drawLock(ctx, mid, dt + 175 + dy, 0.75, { open: 0 });
    }
  }
  function phoneCard(x, y, w, k, o = {}) {
    if (k <= 0.01) return;
    const h = 200;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-(x + w / 2), -(y + h / 2));
    if (o.glow > 0) K.glow(ctx, x + w / 2, y + h / 2, w * 0.7, ACC, 0.35 * o.glow);
    roundRect(ctx, x, y, w, h, 26); ctx.fillStyle = 'rgba(14,16,30,0.95)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.stroke();
    // header: agent name
    const ax = x + 40, ay = y + 36;
    roundRect(ctx, ax - 20, ay - 16, 40, 32, 10); ctx.fillStyle = '#e9edf6'; ctx.fill();
    roundRect(ctx, ax - 14, ay - 9, 28, 13, 5); ctx.fillStyle = '#1b1f33'; ctx.fill();
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(o.app || 'AI agent', ax + 34, ay + 1);
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x + 18, y + 66, w - 36, 2);
    // link button with a chain icon
    const bx = x + 24, by = y + 96, bw = w - 48, bh = 72;
    const press = o.tapAt != null ? clamp(1 - Math.abs(t - o.tapAt) / 0.15) : 0;
    const done = o.tapAt != null && t > o.tapAt;
    ctx.save(); ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(1 - 0.06 * press, 1 - 0.06 * press); ctx.translate(-(bx + bw / 2), -(by + bh / 2));
    roundRect(ctx, bx, by, bw, bh, bh / 2); ctx.fillStyle = done ? ACC : '#e9edf6'; ctx.fill();
    // chain icon
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    for (const dx of [0, 20]) { roundRect(ctx, bx + 26 + dx, by + 26, 28, 20, 10); ctx.stroke(); }
    const ft = H.fitText(ctx, o.link || 'Open link', 'ui', 28, 20, bw - 110);
    ctx.font = ft.font; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(ft.text, bx + 86, by + bh / 2 + 1);
    ctx.restore();
    const rp = o.tapAt != null ? clamp((t - o.tapAt) / 0.6) : 0;
    if (rp > 0 && rp < 1) { ctx.strokeStyle = rgba(ACC, 1 - rp); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(bx + bw / 2, by + bh / 2, 30 + 90 * rp, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }
  function hand(x, y, press) {
    ctx.save(); ctx.translate(x, y + 10 * press); ctx.rotate(-0.35);
    ctx.fillStyle = '#c98e6a'; ctx.strokeStyle = '#6a3e26'; ctx.lineWidth = 3;
    roundRect(ctx, -11, -10, 22, 50, 11); ctx.fill(); ctx.stroke();
    roundRect(ctx, -22, 26, 56, 60, 18); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function ribbon(x, y, k, text, sub) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.font = H.font('display', 40); const tw = Math.min(560, ctx.measureText(text).width) + 70;
    ctx.fillStyle = K.ACCENT.deep;
    ctx.beginPath(); ctx.moveTo(-tw / 2 - 34, -10); ctx.lineTo(-tw / 2 + 6, -10); ctx.lineTo(-tw / 2 + 6, 44); ctx.lineTo(-tw / 2 - 34, 44); ctx.lineTo(-tw / 2 - 18, 17); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(tw / 2 + 34, -10); ctx.lineTo(tw / 2 - 6, -10); ctx.lineTo(tw / 2 - 6, 44); ctx.lineTo(tw / 2 + 34, 44); ctx.lineTo(tw / 2 + 18, 17); ctx.closePath(); ctx.fill();
    roundRect(ctx, -tw / 2, -34, tw, 68, 12); ctx.fillStyle = ACC; ctx.fill();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2, 560);
    if (sub) { ctx.font = H.font('ui', 26); ctx.fillStyle = '#e8edf8'; ctx.fillText(sub, 0, 62); }
    ctx.restore();
  }

  // ------------------------------------------------------------------ modes
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 520, y: 760 }]);
    interior({ doorGlow: 1 - smooth(t / 1.5) * 0.6, taken: false });
    const tSlam = 0.75, tLock = 1.15, tPill = 1.5;
    const walkU = smooth(clamp(t / 1.0));
    const sh = K.shake(t, tSlam + 0.1, 0.35, 7);
    const recoil = smooth((t - tSlam) / 0.35) * 26;
    const rx = lerp(330, 440, walkU) - recoil;
    counter({ lit: smooth((t - tLock) / 0.4), keeper: P.keeper || 'Store', lock: t - tLock });
    agent(rx + sh, 1035, 1.25, { state: t > tSlam + 0.2 ? 'thinking' : 'happy', walking: t < 1.0, box: true, boxDx: 40, boxCol: BOXC[1] });
    barrier(K.easeOutBack(clamp((t - (tSlam - 0.25)) / 0.3)));
    K.drawLabel(ctx, 250, 560, 1, { text: P.store || 'Store', size: 30, dot: true });
    K.drawLabel(ctx, rx, 730, 1, { text: P.agent || 'AI agent', size: 30, dot: true, accent: true });
    if (t > tPill - 0.05) K.drawLabel(ctx, 700, 590, pop(tPill), { text: P.lock || 'Checkout: store only', size: 30, dot: true, accent: true });
    return;
  }

  if (mode === 'deal') {
    const tDate = at(P.dateCue, D * 0.12) - 0.15;
    const tDeal = at(P.dealCue, D * 0.25) - 0.15;
    const tKind = at(P.kindCue, D * 0.45) - 0.2;
    const tAsk = at(P.askCue, D * 0.62) - 0.15;
    const tSug = at(P.suggestCue, D * 0.8) - 0.1;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
    fitT();
    const open = smooth((t - tDeal - 0.2) / 0.6);
    storeFront(570, 915, 640, P.store || 'STORE', open, 0);
    // person texting (left)
    const typing = t > tAsk - 0.8 && t < tAsk + 0.3;
    K.drawPerson(ctx, 150, 1032, 1.3, { t, pose: 'phone', typing: typing ? 1 : 0, mood: t > tSug + 0.8 ? 'happy' : 'neutral', skin: 1, hair: 2, shirt: 3, hairStyle: 'long', seed: 9, look: 0.5 });
    // robot by the person; turns happy when the boxes arrive
    K.drawRobot(ctx, 400, 1032, 1.1, { t, state: t > tSug + 0.6 ? 'happy' : (t > tAsk ? 'thinking' : 'idle'), seed: 4 });
    K.drawLabel(ctx, 400, 745, pop(0.2), { text: P.agent || 'AI agent', size: 28, dot: true, accent: true });
    // texting link from phone to robot
    const lnk = smooth((t - tKind) / 0.4);
    if (lnk > 0) {
      ctx.save(); ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = rgba(ACC, 0.75 * lnk); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(200, 860); ctx.quadraticCurveTo(290, 780, 340, 880); ctx.stroke(); ctx.restore();
    }
    // pills
    if (t > tDate - 0.05) K.drawLabel(ctx, 250, 470, pop(tDate), { text: P.date || 'DATE', size: 28 });
    if (t > tDeal - 0.05) K.drawLabel(ctx, 640, 470, pop(tDeal), { text: P.deal || 'Store + agent deal', size: 28, dot: true, accent: true });
    if (t > tKind - 0.05) K.drawLabel(ctx, 300, 545, pop(tKind), { text: P.kind || 'AI assistant', size: 26, dot: true });
    // ask bubble from the person
    if (t > tAsk - 0.05) K.drawSpeechBubble(ctx, 205, 700, 1, { text: P.ask || 'Find me something', size: 26, maxW: 260, tail: 'left', pop: pop(tAsk, 0.35) });
    // boxes come out of the door to the robot's feet
    for (let i = 0; i < 3; i++) {
      const s0 = tSug + i * 0.4, u = clamp((t - s0) / 0.9);
      if (t < s0) continue;
      const x = lerp(742, 520, smooth(u)), stackY = 1032 - i * 52;
      const y = lerp(990, stackY, smooth(u)) - Math.sin(u * Math.PI) * 100;
      box(x, y, 70, 52, BOXC[i]);
    }
    if (t > tSug + 1.0) K.drawLabel(ctx, 700, 605, pop(tSug + 1.05), { text: P.reply || 'Picks from the store', size: 26, dot: true });
    return;
  }

  if (mode === 'shut') {
    const tStrict = at(P.strictCue, D * 0.12) - 0.15;
    const tBlock = at(P.blockCue, D * 0.35) - 0.1;
    const tSued = at(P.suedCue, D * 0.65) - 0.1;
    const tDis = at(P.disguiseCue, D * 0.88) - 0.2;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 520, y: 760 }]);
    K.world.city(ctx, { t, time: 'dusk', groundY: 1000 });
    fitT();
    storeFront(570, 915, 640, P.store || 'STORE', 1 - smooth((t - tStrict) / 0.5), t - tStrict - 0.3);
    // robot 1: walks up to the door from the start, bounces on blockCue, then retreats off left before robot 2 comes
    const w1 = smooth(clamp(t / Math.max(1, tBlock)));
    const rec1 = smooth((t - tBlock) / 0.4) * 60;
    const leave = smooth((t - (tSued - 1.6)) / 1.2);
    const r1x = lerp(220, 560, w1) - rec1 - leave * 520;
    if (leave < 1) {
      const sh = K.shake(t, tBlock, 0.4, 7);
      agent(r1x + sh, 1032, 1.1, { state: t > tBlock ? 'thinking' : 'happy', walking: t < tBlock || (leave > 0 && leave < 1), seed: 2, flip: leave > 0 });
      K.drawLabel(ctx, r1x + sh, 745, pop(0.2), { text: P.first || 'Agent one', size: 28, dot: true });
    }
    if (t > tBlock - 0.05) {
      const k = pop(tBlock + 0.1) * (1 - smooth((t - tSued + 0.8) / 0.4));
      if (k > 0.02) K.drawLabel(ctx, 330, 520, k, { text: P.firstDate || 'BLOCKED', size: 28, accent: true });
      const st = (t - tBlock - 0.15) / 0.55;
      const fade = 1 - smooth((t - tSued + 0.8) / 0.4);
      if (st > 0 && fade > 0.02) { ctx.save(); ctx.globalAlpha = fade; K.drawStamp(ctx, 742, 900, 0.85, { kind: 'cross', text: P.stamp || 'BLOCKED', land: st }); ctx.restore(); }
    }
    // robot 2: sneaks in disguised
    const in2 = smooth((t - (tSued - 1.4)) / 1.3);
    if (in2 > 0) {
      const r2x = lerp(-80, 430, in2);
      const sh2 = K.shake(t, tSued + 0.5, 0.4, 7);
      agent(r2x + sh2, 1032, 1.1, { state: t > tSued + 0.5 ? 'thinking' : 'idle', walking: in2 < 1, seed: 6, disguise: true });
      K.drawLabel(ctx, r2x + sh2, 715, pop(tSued - 1.2), { text: P.second || 'Agent two', size: 28, dot: true });
      // lawsuit folder flies from the store door onto it
      const fu = clamp((t - tSued) / 0.7);
      if (t > tSued) {
        const p = [lerp(742, 560, smooth(fu)), lerp(880, 930, fu) - Math.sin(fu * Math.PI) * 200];
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((1 - fu) * 0.6);
        K.drawDocument(ctx, 0, 60, 0.6, { lines: 3, title: P.doc || 'LAWSUIT', seal: true }); ctx.restore();
        K.drawLabel(ctx, 320, 520, pop(tSued + 0.2), { text: P.secondDate || 'SUED', size: 28, accent: true });
      }
      if (t > tDis - 0.05) {
        K.drawLabel(ctx, 487, 590, pop(tDis), { text: P.alleged || 'Alleged: in disguise', size: 26, dot: true });
        const ring = clamp((t - tDis) / 0.8);
        if (ring < 1) { ctx.strokeStyle = rgba(ACC, 1 - ring); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(r2x, 1032 - 200 * 1.1, 60 + 60 * ring, 0, Math.PI * 2); ctx.stroke(); }
      }
    }
    return;
  }

  if (mode === 'inside') {
    const tFirst = at(P.firstCue, D * 0.08) - 0.2;
    const tOff = at(P.officialCue, D * 0.2) - 0.3;
    const tDoor = at(P.doorCue, D * 0.38) - 1.9;
    const tCatch = at(P.catchCue, D * 0.5) - 0.2;
    const tLink = at(P.linkCue, D * 0.72) - 0.2;
    const tTap = at(P.tapCue, D * 0.7) + 0.05;
    const tKeeper = at(P.keeperCue != null ? P.keeperCue : P.alexaCue, D * 0.82) - 0.1;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tCatch, zoom: 1.03, x: 480, y: 740 }, { t: D, zoom: 1.05, x: 540, y: 760 }]);
    const walk1 = smooth((t - tDoor) / 1.4);            // doorway -> shelf
    const walk2 = smooth((t - tCatch + 0.3) / 0.9);      // shelf -> barrier
    const taken = t > tDoor + 1.6;
    interior({ doorGlow: 1 - walk1 * 0.7, taken });
    const handed = smooth((t - tKeeper - 0.3) / 0.6);
    counter({ lit: smooth((t - tKeeper) / 0.4), keeper: P.screen || P.keeper || 'Store', lock: t - tCatch - 0.35, drawer: smooth((t - tKeeper - 0.9) / 0.4) });
    // spotlight on the doorway at the start
    const spot = 1 - walk1;
    if (spot > 0.02) {
      ctx.save(); ctx.globalAlpha = 0.22 * spot * smooth((t - tFirst) / 0.4); ctx.fillStyle = '#fff3c4';
      ctx.beginPath(); ctx.moveTo(120, 380); ctx.lineTo(180, 380); ctx.lineTo(290, 1050); ctx.lineTo(20, 1050); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    let rx = lerp(160, 400, walk1); rx = lerp(rx, 455, walk2);
    const sh = K.shake(t, tCatch + 0.15, 0.35, 6);
    const walking = (walk1 > 0 && walk1 < 1) || (walk2 > 0 && walk2 < 1);
    agent(rx + sh, 1035, 1.2, { state: t > tKeeper + 0.6 ? 'happy' : (t > tCatch + 0.2 ? 'thinking' : 'happy'), walking, box: taken && handed < 0.5, boxDx: 40, boxCol: BOXC[5 % BOXC.length] });
    // the box rising from the shelf into its hands
    if (t > tDoor + 1.2 && !taken) box(lerp(390, rx + 48, smooth((t - tDoor - 1.2) / 0.4)), lerp(730, 1035 - 80, smooth((t - tDoor - 1.2) / 0.4)), 92 * 1.2, 70 * 1.2, BOXC[0]);
    // handed box slides onto the counter
    if (handed >= 0.5 || (handed > 0 && handed < 0.5 && false)) box(lerp(rx + 48, 690, smooth((handed - 0.5) * 2)), lerp(1035 - 80, 866, smooth((handed - 0.5) * 2)), 92, 70, BOXC[0]);
    barrier(K.easeOutBack(clamp((t - tCatch) / 0.3)) * (1 - smooth((t - tKeeper - 0.1) / 0.4)));
    K.drawLabel(ctx, rx + sh, 735, pop(0.1), { text: P.agent || 'AI agent', size: 28, dot: true, accent: true });
    { const sk = pop(0.05) * (1 - smooth((t - tCatch) / 0.3)); if (sk > 0.02) K.drawLabel(ctx, 200, 560, sk, { text: P.store || 'Store', size: 28, dot: true }); }
    // phase 1 text: ribbon + official pill, fade at the catch
    const f1 = 1 - smooth((t - tCatch) / 0.35);
    if (t > tFirst - 0.05 && f1 > 0.02) ribbon(487, 450, pop(tFirst, 0.45) * f1, P.first || 'FIRST ONE IN', P.firstSub || '');
    if (t > tOff - 0.05 && f1 > 0.02) K.drawLabel(ctx, 500, 600, pop(tOff) * f1, { text: P.official || 'Official integration', size: 26, dot: true });
    // phase 2: can't-buy pill, phone card with the link, tap, keeper lights up
    const f2 = 1 - smooth((t - tLink + 0.1) / 0.3);
    if (t > tCatch + 0.3 && f2 > 0.02) K.drawLabel(ctx, 380, 470, pop(tCatch + 0.35) * f2, { text: P.cant || "Can't buy", size: 30, dot: true });
    const pk = pop(tLink, 0.45);
    if (t > tLink - 0.05) {
      phoneCard(160, 430, 430, pk, { app: P.agent || 'AI agent', link: P.link || 'Continue at checkout', tapAt: tTap, glow: smooth((t - tTap) / 0.3) });
      const hk = smooth((t - tLink - 0.3) / 0.5) * (1 - smooth((t - tTap - 0.6) / 0.4));
      if (hk > 0.02) { const press = clamp(1 - Math.abs(t - tTap) / 0.18); ctx.save(); ctx.globalAlpha = hk; hand(lerp(580, 400, hk), lerp(730, 555, hk), press); ctx.restore(); }
    }
    if (t > tKeeper) K.drawLabel(ctx, 760, 590, pop(tKeeper + 0.15), { text: P.keeper || 'Store assistant', size: 28, dot: true, accent: true });
    return;
  }

  if (mode === 'caveat') {
    const tFinds = at(P.findsCue, D * 0.05) - 0.15;
    const tRings = at(P.ringsCue, D * 0.18) - 0.15;
    const tBrowse = at(P.browseCue, D * 0.32) - 0.2;
    const tPay = at(P.payCue, D * 0.5) - 0.2;
    const tUS = at(P.usCue, D * 0.68) - 0.2;
    const tTerms = at(P.termsCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    interior({ doorGlow: 0.3, taken: true });
    counter({ lit: 1, keeper: P.keeper || 'Store', drawer: smooth((t - tRings) / 0.4) * (1 - smooth((t - tBrowse) / 0.5)) });
    agent(400, 1035, 1.2, { state: t > tFinds ? 'happy' : 'idle', box: true, boxDx: 40, boxCol: BOXC[0] });
    const fA = 1 - smooth((t - tBrowse + 0.05) / 0.3);
    if (t > tFinds - 0.05 && fA > 0.02) K.drawLabel(ctx, 400, 720, pop(tFinds) * fA, { text: P.finds || 'Finds it', size: 30, dot: true, accent: true });
    if (t > tRings - 0.05 && fA > 0.02) {
      K.drawLabel(ctx, 760, 580, pop(tRings) * fA, { text: P.rings || 'Rings it up', size: 30, dot: true, accent: true });
      const ring = clamp((t - tRings) / 0.7);
      if (ring < 1) { ctx.strokeStyle = rgba(ACC, 1 - ring); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(790, 650, 60 + 90 * ring, 0, Math.PI * 2); ctx.stroke(); }
    }
    // fact card (left): open lock / closed lock rows, then two plain rows
    const ck = pop(tBrowse - 0.1, 0.45);
    if (ck > 0.02) {
      const x0 = 110, y0 = 405, w = 510, rowH = 92, smH = 62;
      const gr = (tr) => smooth((t - tr + 0.15) / 0.3);
      const h = 26 + rowH * (1 + gr(tPay)) + smH * (gr(tUS) + gr(tTerms));
      ctx.save(); ctx.translate(x0 + w / 2, y0 + 60); ctx.scale(ck, ck); ctx.translate(-(x0 + w / 2), -(y0 + 60));
      roundRect(ctx, x0, y0, w, h, 24); ctx.fillStyle = 'rgba(14,16,30,0.95)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke();
      const rows = [[P.browse || 'Browse', P.browseNote || 'no login', tBrowse, 1], [P.pay || 'Pay', P.payNote || 'at the store', tPay, 0]];
      rows.forEach(([a, b, tr, open], i) => {
        const rk = smooth((t - tr) / 0.35);
        if (rk <= 0) return;
        const ry = y0 + 12 + i * rowH;
        ctx.save(); ctx.globalAlpha = rk; ctx.translate((1 - rk) * -30, 0);
        K.drawLock(ctx, x0 + 56, ry + 82, 0.55, { open: open ? smooth((t - tr - 0.2) / 0.4) : 0, shadow: false });
        ctx.font = H.font('display', 32); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(a, x0 + 106, ry + 30, w - 130);
        ctx.font = H.font('ui', 28); ctx.fillStyle = open ? GREEN : ACC;
        ctx.fillText(b, x0 + 106, ry + 66, w - 130);
        ctx.restore();
      });
      const small = [[P.us || 'Limited rollout', tUS], [P.terms || 'Terms: not shared', tTerms]];
      small.forEach(([a, tr], i) => {
        const rk = smooth((t - tr) / 0.35);
        if (rk <= 0) return;
        const ry = y0 + 12 + rowH * 2 + i * smH;
        ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x0 + 24, ry, w - 48, 2);
        ctx.save(); ctx.globalAlpha = rk; ctx.translate((1 - rk) * -30, 0);
        ctx.beginPath(); ctx.arc(x0 + 56, ry + smH / 2 + 1, 9, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
        ctx.font = H.font('display', 30); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(a, x0 + 106, ry + smH / 2 + 2, w - 170);
        if (i === 1) { const tw = Math.min(w - 170, ctx.measureText(a).width); ctx.font = H.font('display', 44); ctx.fillStyle = ACC; ctx.fillText('?', x0 + 120 + tw, ry + smH / 2 + 2 + K.bob(t, 3, 1.6, 0)); }
        ctx.restore();
      });
      ctx.restore();
    }
    return;
  }
}
