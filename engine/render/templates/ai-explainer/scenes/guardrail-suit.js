// Scene "guardrail-suit" (full frame, one beat per mode). A family sues an AI company, alleging its chatbot harmed a
// user (fed a habit, kept replying past its safety guardrails). First used 2026-12-18 (a wrongful-death lawsuit over
// a chatbot). Fits: chatbot-harm lawsuits, guardrail failures, "the chatbot refused, then didn't" allegations.
// Sensitive by design: no person is shown in the guardrail beat (only a phone glowing in an empty dark room); the
// stand-in in "habit" is a generic kit cartoon. The chatbot is the kit robot with a text pill (no logo). No method
// or chat content is ever shown: chat bubbles are blank grey/accent shapes. Keep it that way: never pass method text.
// The "ask" beat ends on a calm help card (US 988 by default) that stays on screen.
// Defaults are neutral placeholders: pass the story's names, dates, places and allegations (worded as allegations).
// Cue params are narration words ("word#n" = (n+1)th time spoken) or scene seconds; without them, fractions of D.
// modes (params.mode):
//   hook      cold open: dark room, a phone on a table; reply bubbles drop from the robot (`bot` pill, "The chatbot")
//             toward the phone and bounce off a `sign` rail ("SAFETY GUARDRAIL"); at ~1.2 s (openCue) a rail segment
//             swings open and one slips through, the sign's light turns red.
//   filed     dusk street: a small house (`family` pill, "The family") -> `doc` folder ("LAWSUIT") arcs into a generic
//             courthouse, `filedText` stamp ("FILED", fileCue); `date` ("This week", dateCue), `kind` ("Lawsuit",
//             kindCue), `court` ("Court", courtCue) pills; a `namesHead` card ("NAMED IN THE SUIT", namesCue) lists
//             `defs` [{text, cue}] (<=4; "The AI company", "Its parent company", "Its CEO"); the robot rolls in (botCue).
//   habit     (alias bets) living room at night: cartoon stand-in on the sofa with a phone; `who` ("An adult user",
//             ageCue) and `hist` ("No history of the habit", histCue) pills; slips fly from the phone onto a growing
//             pile (askCue), faster from dailyCue with a flipping wall calendar + `dailyText` ("Every day"); an
//             `allegeHead` / `allege` card ("THE SUIT ALLEGES" / "The chatbot pushed it as a daily habit", allegeCue).
//   debt      night room: two glass jars `jar1` / `jar2` ("SAVINGS" / "RETIREMENT") drain coins (savCue / jar2Cue, alias
//             k401Cue); a red `debt` stack ("DEBT") rises (owedCue); `when` pill ("Months later, the suit says",
//             aprilCue / whenCue); optional quoted `word` card with `wordBy` (wordCue; drawn only when `word` is given:
//             quotes must be verbatim and attributed).
//   guardrail the hook's room, slower: a user bubble goes up (addCue), a `refused` stamp ("REFUSED") on the rail
//             (refCue) under a `chat1` tab; then a second `chat2` lane ("Another chat", anotherCue) with no rail where
//             replies slip through; `allegeHead` / `allege` card ("THE FAMILY SAYS" / "the chatbot kept\nreplying",
//             famCue); then the phone and the lamp dim (diedCue) and a quiet `date` pill ("Later", "" = none).
//   ask       courthouse steps at dusk: `askHead` card ("THE FAMILY ASKS FOR") with `ask1` / `ask2` rows ("Damages" /
//             "A court order", wantCue / orderCue); the company tower (`company`, "The company", coCue) with a typing
//             bubble + `noReply` pill; a `noneHead` / `none` banner ("ALLEGATIONS" / "None of this is proven in
//             court", noneCue); then a calm help card (`helpHead`, `help`, `helpSub`; helpCue) that stays.
export default function draw(ctx, t, info) {
  const P = info.params || {};
  const mode = P.mode || 'hook';
  const fn = { hook, filed, habit: bets, bets, debt, guardrail: guardrailBeat, ask }[mode] || hook;
  ctx.save();
  fn(ctx, t, info, P);
  ctx.restore();
}

const RED = '#ff5a52', GREEN = '#46e08a';

function mk(info) {
  const H = info.helpers, K = H.kit;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const label = (ctx, x, y, k, o) => {
    if (k <= 0 || o.text == null || String(o.text) === '') return;
    const size = o.size || 26;
    ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(o.text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
    x = H.clamp(x, 120 + w / 2, Math.max(120 + w / 2, 855 - w / 2));
    K.drawLabel(ctx, x, y, Math.min(1.05, k), o);
  };
  return { H, K, at, label };
}

// ---------------------------------------------------------------- shared drawings
function bubble(ctx, H, x, y, s, o = {}) {
  const w = o.w || 120, h = o.h || 52, a = o.a == null ? 1 : o.a;
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 18); ctx.fillStyle = o.col || '#3a4066'; ctx.fill();
  ctx.beginPath(); const tx = o.tailRight ? w / 2 - 22 : -w / 2 + 22;
  ctx.moveTo(tx - 8, h / 2 - 2); ctx.lineTo(tx + (o.tailRight ? 10 : -10), h / 2 + 14); ctx.lineTo(tx + 10, h / 2 - 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = o.ink || 'rgba(255,255,255,0.55)';
  H.roundRect(ctx, -w / 2 + 16, -h / 2 + 13, w - 32, 8, 4); ctx.fill();
  H.roundRect(ctx, -w / 2 + 16, -h / 2 + 29, (w - 32) * 0.6, 8, 4); ctx.fill();
  ctx.restore();
}

// Road-style guardrail: posts + striped beam from x0 to x1 (beam top at y). `gap` {x, w, open 0..1} swings a segment
// open about its left end. `hit` 0..1 flashes red.
function guardrail(ctx, H, x0, x1, y, o = {}) {
  const post = (x) => { H.roundRect(ctx, x - 9, y - 6, 18, 74, 4); ctx.fillStyle = '#8b90ab'; ctx.fill(); ctx.fillStyle = '#6d7290'; ctx.fillRect(x + 2, y - 4, 7, 70); };
  for (let x = x0 + 20; x <= x1 - 10; x += 105) post(x);
  const beam = (a, b) => {
    if (b - a < 4) return;
    ctx.save();
    H.roundRect(ctx, a, y, b - a, 36, 8); ctx.fillStyle = '#e8e6ef'; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#ffcc2e';
    for (let sx = a - 60; sx < b + 40; sx += 52) { ctx.beginPath(); ctx.moveTo(sx, y + 36); ctx.lineTo(sx + 24, y + 36); ctx.lineTo(sx + 48, y); ctx.lineTo(sx + 24, y); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(a, y + 28, b - a, 8);
    ctx.restore();
  };
  const g = o.gap;
  if (!g) beam(x0, x1);
  else {
    beam(x0, g.x); beam(g.x + g.w, x1);
    ctx.save(); ctx.translate(g.x, y + 18); ctx.rotate(-H.clamp(g.open) * 1.25);
    ctx.translate(-g.x, -(y + 18)); beam(g.x, g.x + g.w); ctx.restore();
  }
  if (o.hit > 0) { ctx.save(); ctx.globalAlpha = 0.55 * o.hit; H.roundRect(ctx, x0, y - 4, x1 - x0, 44, 10); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
}

// Sign plate on a pole: text + status light (green -> red as `bad` rises)
function sign(ctx, H, K, x, y, text, bad, t) {
  ctx.font = H.font('ui', 24); const w = Math.max(240, ctx.measureText(text).width + 84);
  for (const dx of [-w / 2 + 30, w / 2 - 30]) { H.roundRect(ctx, x + dx - 5, y - 10, 10, 110, 4); ctx.fillStyle = '#6d7290'; ctx.fill(); }
  H.roundRect(ctx, x - w / 2, y - 66, w, 66, 14); ctx.fillStyle = '#12152a'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.mixHex(GREEN, RED, bad); ctx.stroke();
  const lc = H.mixHex(GREEN, RED, bad), blink = bad > 0.5 ? 0.6 + 0.4 * Math.sin(t * 14) : 1;
  K.glow(ctx, x - w / 2 + 34, y - 33, 34, lc, 0.5 * blink);
  ctx.beginPath(); ctx.arc(x - w / 2 + 34, y - 33, 11, 0, Math.PI * 2); ctx.fillStyle = lc; ctx.globalAlpha = blink; ctx.fill(); ctx.globalAlpha = 1;
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x + 18, y - 32);
}

function table(ctx, H, K, x, y, w) {
  K.shadow(ctx, x, y + 70, w + 40);
  H.roundRect(ctx, x - w / 2, y, w, 22, 8); ctx.fillStyle = '#5a4436'; ctx.fill();
  ctx.fillStyle = '#463427'; ctx.fillRect(x - w / 2 + 24, y + 22, 18, 50); ctx.fillRect(x + w / 2 - 42, y + 22, 18, 50);
}

function card(ctx, H, x, y, w, h, k, head, body, acc, bodySize) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); const s = Math.min(1.04, k); ctx.scale(s, s); ctx.globalAlpha = H.clamp(k * 2);
  H.roundRect(ctx, -w / 2, -h / 2, w, h, 24); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(acc, 0.8); H.roundRect(ctx, -w / 2, -h / 2, w, h, 24); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = H.font('ui', 24); ctx.fillStyle = acc; ctx.fillText(head, 0, -h / 2 + 34);
  const lines = String(body).split('\n');
  lines.forEach((ln, i) => {
    const f = H.fitText(ctx, ln, 'bold', bodySize || 36, 24, w - 60); ctx.font = f.font; ctx.fillStyle = '#ffffff';
    ctx.fillText(f.text, 0, -h / 2 + 82 + i * (bodySize || 36) * 1.2);
  });
  ctx.restore();
}

function slip(ctx, H, x, y, s, rot, a) {
  ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, a == null ? 1 : a)); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -34, -22, 68, 44, 4); ctx.fillStyle = '#f2efe6'; ctx.fill();
  ctx.fillStyle = '#2a2f45'; ctx.fillRect(-28, -16, 30, 6);
  ctx.beginPath(); ctx.arc(20, -10, 7, 0, Math.PI * 2); ctx.fillStyle = '#e0773a'; ctx.fill();
  ctx.fillStyle = '#b9b4a6'; for (let r = 0; r < 3; r++) ctx.fillRect(-28, -2 + r * 7, 50 - r * 10, 3);
  ctx.setLineDash([3, 3]); ctx.strokeStyle = '#b9b4a6'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-34, 16); ctx.lineTo(34, 16); ctx.stroke();
  ctx.restore();
}

function slipPile(ctx, H, x, y, n) {
  for (let i = 0; i < n; i++) {
    const c = i % 5, r = Math.floor(i / 5);
    slip(ctx, H, x - 70 + c * 34 + (H.hash(i, 3) - 0.5) * 16 + (r % 2) * 14, y - 14 - r * 11, 0.85, (H.hash(i, 4) - 0.5) * 0.7, 1);
  }
}

function folder(ctx, H, x, y, s, rot, text) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  H.roundRect(ctx, -70, -60, 56, 20, 6); ctx.fillStyle = '#c9a25a'; ctx.fill();
  H.roundRect(ctx, -80, -48, 160, 108, 10); ctx.fillStyle = '#e2bd6e'; ctx.fill();
  ctx.fillStyle = '#f4f1e8'; ctx.fillRect(-64, -40, 128, 14);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 22); ctx.fillStyle = '#3a2a12'; ctx.fillText(text, 0, 14);
  ctx.restore();
}

function courthouse(ctx, H, K, x, gy, s, acc) {
  const rr = (x0, y0, w, h, r, c) => { H.roundRect(ctx, x0, y0, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 380);
  rr(-190, -30, 380, 30, 4, '#b9b4c8'); rr(-170, -56, 340, 28, 4, '#cdc8da');
  rr(-160, -330, 320, 278, 4, '#8a86a3');
  for (const cx of [-120, -40, 40, 120]) { rr(cx - 18, -320, 36, 266, 6, '#e6e1ef'); ctx.fillStyle = '#c9c4d6'; ctx.fillRect(cx + 4, -318, 14, 262); }
  rr(-30, -150, 60, 96, 6, '#2a2f45');
  rr(-180, -352, 360, 26, 4, '#d8d3e4');
  ctx.beginPath(); ctx.moveTo(-190, -352); ctx.lineTo(0, -450); ctx.lineTo(190, -352); ctx.closePath(); ctx.fillStyle = '#e6e1ef'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-150, -362); ctx.lineTo(0, -436); ctx.lineTo(150, -362); ctx.closePath(); ctx.fillStyle = '#cdc8da'; ctx.fill();
  ctx.strokeStyle = acc; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -372); ctx.moveTo(-34, -408); ctx.lineTo(34, -408); ctx.moveTo(-14, -372); ctx.lineTo(14, -372); ctx.stroke();
  for (const dx of [-34, 34]) { ctx.beginPath(); ctx.arc(dx, -392, 10, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
}

function house(ctx, H, K, x, gy, s, t) {
  const rr = (x0, y0, w, h, r, c) => { H.roundRect(ctx, x0, y0, w, h, r); ctx.fillStyle = c; ctx.fill(); };
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 300);
  rr(-130, -200, 260, 200, 6, '#6a6f8f'); ctx.fillStyle = '#5a5e7c'; ctx.fillRect(60, -196, 70, 196);
  ctx.beginPath(); ctx.moveTo(-160, -196); ctx.lineTo(0, -320); ctx.lineTo(160, -196); ctx.closePath(); ctx.fillStyle = '#4a3d5c'; ctx.fill();
  rr(70, -300, 34, 70, 4, '#4a3d5c');
  for (const wx of [-88, 40]) { rr(wx, -160, 52, 52, 6, 'rgba(255,231,168,0.9)'); ctx.fillStyle = '#6a6f8f'; ctx.fillRect(wx + 24, -160, 4, 52); ctx.fillRect(wx, -136, 52, 4); }
  rr(-26, -96, 52, 96, 6, '#2a2f45'); ctx.beginPath(); ctx.arc(14, -48, 4, 0, Math.PI * 2); ctx.fillStyle = '#ffcc2e'; ctx.fill();
  ctx.restore();
}

function jar(ctx, H, x, gy, fill, text, acc) {
  // glass jar 150x200, bottom centre; fill 0..1 of coins
  ctx.save();
  H.roundRect(ctx, x - 75, gy - 200, 150, 200, 26); ctx.fillStyle = 'rgba(180,200,255,0.10)'; ctx.fill();
  const fh = 170 * fill;
  if (fh > 1) {
    ctx.save(); H.roundRect(ctx, x - 68, gy - 200, 136, 194, 22); ctx.clip();
    ctx.fillStyle = '#d9a72e'; ctx.fillRect(x - 70, gy - 6 - fh, 140, fh + 6);
    ctx.fillStyle = '#ffcc4d';
    for (let r = 0; r < Math.ceil(fh / 18); r++) for (let c = 0; c < 5; c++) { ctx.beginPath(); ctx.ellipse(x - 52 + c * 26 + (r % 2) * 12, gy - 14 - r * 18, 12, 6, 0, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(220,230,255,0.55)'; H.roundRect(ctx, x - 75, gy - 200, 150, 200, 26); ctx.stroke();
  H.roundRect(ctx, x - 62, gy - 222, 124, 26, 8); ctx.fillStyle = '#8b90ab'; ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x - 56, gy - 184, 10, 120);
  // tag
  ctx.font = H.font('ui', 24); const w = ctx.measureText(text).width + 30;
  H.roundRect(ctx, x - w / 2, gy - 120, w, 40, 10); ctx.fillStyle = '#f2efe6'; ctx.fill();
  ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, gy - 99);
  ctx.restore();
}


// ---------------------------------------------------------------- hook
function hook(ctx, t, info, P) {
  const { H, K, at, label } = mk(info);
  const D = info.duration;
  const tOpen = at(P.openCue, 1.2) - 0.15;
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 735 }, { t: D, zoom: 1.1, x: 487, y: 745 }]);
  if (t > tOpen + 0.3) K.cameraShake(ctx, t, tOpen + 0.3, 0.35, 6);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: false, floorY: 900 });
  ctx.fillStyle = 'rgba(4,6,16,0.45)'; ctx.fillRect(0, 0, 1080, 1920);
  guardScene(ctx, t, info, P, { H, K, label }, { open: H.clamp((t - tOpen) / 0.45), slipT0: tOpen + 0.05, bounceT0: -0.6, dim: 0 });
}

// shared composition for hook + guardrail: robot top, rail middle, phone bottom
function guardScene(ctx, t, info, P, L, o) {
  const { H, K, label } = L;
  const ACC = info.accent;
  const RAILY = 690, PX = 487, PY = 1030;
  // phone on a table, glowing
  table(ctx, H, K, PX, PY, 380);
  const lit = 1 - (o.dim || 0);
  K.glow(ctx, PX, PY - 160, 280, ACC, 0.32 * lit);
  K.drawPhone(ctx, PX, PY, 1.3, { t: 0.4 + t * 0.3, bubbles: lit > 0.05 ? 4 : 0, every: 0.9, screen: lit > 0.05 ? 'chat' : 'blank' });
  if (o.dim > 0) { ctx.save(); ctx.globalAlpha = o.dim * 0.85; H.roundRect(ctx, PX - 65 * 1.3, PY - 240 * 1.3, 130 * 1.3, 240 * 1.3, 28); ctx.fillStyle = '#05060e'; ctx.fill(); ctx.restore(); }
  // robot
  const rk = o.botK == null ? 1 : o.botK;
  if (rk > 0) {
    ctx.save(); ctx.globalAlpha = rk * (1 - 0.85 * (o.dim || 0));
    const BX = o.botX == null ? PX : o.botX;
    K.drawRobot(ctx, BX, 615, 0.85, { t, state: o.dim > 0.3 ? 'idle' : 'working', seed: 6 });
    label(ctx, BX + 200, 520, 1 - H.smooth(Math.abs(BX - PX) / 40), { text: P.bot || 'The chatbot', size: 24, dot: true });
    ctx.restore();
  }
  // rail(s)
  const bad = o.bad != null ? o.bad : H.clamp(o.open * 1.5);
  if (o.lanes) {
    // left lane: full rail; right lane: no rail at all, only stubs
    guardrail(ctx, H, 100, 470, RAILY, { hit: o.hit || 0 });
    for (const x of [540, 860]) { H.roundRect(ctx, x - 9, RAILY - 6, 18, 74, 4); ctx.fillStyle = '#8b90ab'; ctx.fill(); }
  } else {
    guardrail(ctx, H, 100, 875, RAILY, { gap: { x: 427, w: 120, open: o.open }, hit: o.hit || 0 });
  }
  sign(ctx, H, K, 285, 836, P.sign || 'SAFETY GUARDRAIL', bad, t);
  // bubbles: replies drop from the robot toward the phone
  const N = 6, period = 0.9;
  for (let i = -3; i < N + 40; i++) {
    const s0 = o.bounceT0 + i * period * 0.5, age = t - s0;
    if (age < 0 || age > 1.2) continue;
    const slips = o.lanes ? (s0 > o.slipT0) : (s0 >= o.slipT0 - 0.1);
    if (o.stopAt != null && s0 > o.stopAt) continue;
    const xL = o.lanes ? (slips ? 690 + (H.hash(i, 2) - 0.5) * 120 : 300 + (H.hash(i, 2) - 0.5) * 140) : 487 + (slips ? 0 : (i % 2 ? -1 : 1) * (190 + 110 * H.hash(i, 3)));
    let x = xL, y, a = 1;
    if (slips) {
      const u = H.clamp(age / 1.1); y = H.lerp(560, 860, H.easeInOutCubic(u)); a = u > 0.85 ? (1 - u) / 0.15 : 1;
      x = H.lerp(o.lanes ? (o.botX || 520) : 487, xL, Math.min(1, u * 3));
      if (!o.lanes) x = 487;
    } else {
      // fall to the rail, bounce back up, fade
      if (age < 0.45) { y = H.lerp(560, RAILY - 30, H.easeInOutCubic(age / 0.45)); }
      else { const b = (age - 0.45) / 0.75; y = RAILY - 30 - Math.sin(Math.min(1, b) * Math.PI * 0.9) * 70; a = 1 - b; }
    }
    bubble(ctx, H, x, y, 0.9, { col: slips ? ACC : '#4a5180', ink: slips ? 'rgba(20,24,41,0.55)' : 'rgba(255,255,255,0.55)', a: a * (1 - (o.dim || 0)), tailRight: i % 2 === 0 });
    if (!slips && age > 0.42 && age < 0.62) K.glow(ctx, x, RAILY + 10, 70, RED, 0.5 * (1 - (age - 0.42) / 0.2));
  }
}

// ---------------------------------------------------------------- guardrail (beat 5)
function guardrailBeat(ctx, t, info, P) {
  const { H, K, at, label } = mk(info);
  const D = info.duration;
  const tAdd = at(P.addCue, D * 0.15) - 0.2;
  const tRef = at(P.refCue || 'refused', D * 0.42) - 0.15;
  const tAnother = at(P.anotherCue, D * 0.62) - 0.3;
  const tFam = at(P.famCue, D * 0.55) - 0.2;
  const tDied = at(P.diedCue, D * 0.88) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: tDied, zoom: 1.05, x: 487, y: 740 }, { t: D, zoom: 1.08, x: 487, y: 760 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: false, floorY: 900 });
  const dim = H.smooth((t - tDied) / 1.4);
  ctx.fillStyle = `rgba(4,6,16,${0.45 + 0.35 * dim})`; ctx.fillRect(0, 0, 1080, 1920);
  const lanes = t > tAnother;
  guardScene(ctx, t, info, P, { H, K, label }, {
    open: 0, lanes, slipT0: lanes ? tAnother + 0.1 : 1e9, bounceT0: tAdd, dim: dim,
    bad: lanes ? H.clamp((t - tAnother) / 0.5) : 0,
    hit: t > tRef && t < tRef + 0.8 ? 1 - (t - tRef) / 0.8 : 0,
    stopAt: tDied - 0.6, botK: 1, botX: H.lerp(487, 690, H.smooth((t - tFam) / 0.8)),
  });
  // the user's message going up (blank, never readable)
  const up = (t0) => { const age = t - t0; if (age < 0 || age > 1.0) return; const u = age / 1.0;
    bubble(ctx, H, 560, H.lerp(800, 600, H.easeInOutCubic(u)), 0.8, { col: '#e8e6ef', ink: 'rgba(20,24,41,0.4)', a: u > 0.8 ? (1 - u) / 0.2 : 1, tailRight: true }); };
  up(tAdd - 0.4);
  // REFUSED on the rail
  const famK = K.popIn(t, tFam + 0.3, 0.45);
  ctx.save(); ctx.globalAlpha = 1 - H.clamp((t - tFam - 0.3) / 0.3);
  if (t > tRef && t < tFam + 0.45) K.drawStamp(ctx, 285, 640, 0.8, { kind: 'cross', text: P.refused || 'REFUSED', land: H.clamp((t - tRef) / 0.45) });
  ctx.restore();
  // chat tabs
  const c1 = K.popIn(t, tRef - 0.2, 0.4);
  label(ctx, 170, 930, c1 * (1 - dim), { text: P.chat1 || 'Chat 1', size: 24 });
  if (lanes) label(ctx, 790, 930, K.popIn(t, tAnother, 0.4) * (1 - dim), { text: P.chat2 || 'Another chat', size: 24, accent: true });
  card(ctx, H, 310, 500, 380, 150, famK * (1 - H.smooth((t - tDied) / 0.6)), P.allegeHead || 'THE FAMILY SAYS', P.allege || 'the chatbot kept\nreplying', RED, 32);
  // date, quietly, once the room dims
  const dp = K.popIn(t, tDied + 0.3, 0.6);
  const gDate = P.date == null ? 'Later' : P.date;
  if (dp > 0 && gDate) { ctx.save(); ctx.globalAlpha = H.clamp(dp); label(ctx, 487, 470, 1, { text: gDate, size: 28 }); ctx.restore(); }
}

// ---------------------------------------------------------------- filed (beat 2)
function filed(ctx, t, info, P) {
  const { H, K, at, label } = mk(info);
  const D = info.duration, ACC = info.accent;
  const tDate = at(P.dateCue, D * 0.1) - 0.15;
  const tFile = at(P.fileCue || 'filed', D * 0.2) - 0.15;
  const tKind = at(P.kindCue, D * 0.25) - 0.1;
  const tCourt = at(P.courtCue, D * 0.35) - 0.15;
  const tNames = at(P.namesCue || 'names', D * 0.52) - 0.2;
  const defs = (P.defs || [{ text: 'The AI company' }, { text: 'Its parent company' }, { text: 'Its CEO' }]).slice(0, 4);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
  const GY = 1000;
  house(ctx, H, K, 200, GY, 0.8, t);
  label(ctx, 200, 690, K.popIn(t, 0.1, 0.4) * (1 - H.smooth((t - tNames) / 0.3)), { text: P.family || 'The family', size: 24, dot: true });
  courthouse(ctx, H, K, 760, GY, 0.78, ACC);
  // date
  label(ctx, 487, 470, K.popIn(t, tDate, 0.4), { text: P.date || 'This week', size: 28, dot: true });
  // folder arcs house -> courthouse
  if (t > tFile) {
    const u = H.clamp((t - tFile) / 1.0), e = H.easeInOutCubic(u);
    const fx = H.lerp(220, 760, e), fy = H.lerp(GY - 90, GY - 80, e) - Math.sin(e * Math.PI) * 280;
    if (u < 1) folder(ctx, H, fx, fy, 0.9, (1 - e) * -0.4 + Math.sin(e * 6) * 0.1, P.doc || 'LAWSUIT');
    else folder(ctx, H, 760, GY - 80, 0.6, 0, P.doc || 'LAWSUIT');
  }
  if (t > tFile + 0.95) K.drawStamp(ctx, 830, 900, 0.5, { kind: 'check', text: P.filedText || 'FILED', land: H.clamp((t - tFile - 1.0) / 0.45) });
  // kind + court pills (gone when the names card comes)
  const off = 1 - H.smooth((t - tNames) / 0.35);
  label(ctx, 487, 545, K.popIn(t, tKind, 0.4) * off, { text: P.kind || 'Lawsuit', size: 28, accent: true });
  label(ctx, 760, 620, K.popIn(t, tCourt, 0.4) * off, { text: P.court || 'Court', size: 26 });
  // names card
  const np = K.popIn(t, tNames, 0.45);
  if (np > 0) {
    const W = 600, top = 500, rowH = 62, Hh = 76 + defs.length * rowH;
    ctx.save(); ctx.translate(487, top + Hh / 2); const s = Math.min(1.04, np); ctx.scale(s, s); ctx.translate(-487, -(top + Hh / 2));
    ctx.globalAlpha = H.clamp(np * 2);
    H.roundRect(ctx, 487 - W / 2, top, W, Hh, 24); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('ui', 24); ctx.fillStyle = ACC;
    ctx.fillText(P.namesHead || 'NAMED IN THE SUIT', 487, top + 36);
    defs.forEach((d, i) => {
      const k = K.popIn(t, at(d.cue, tNames + 0.5 + i * 0.9) - 0.15, 0.35);
      if (k <= 0) return;
      const y = top + 76 + i * rowH + rowH / 2 - 6;
      ctx.save(); ctx.globalAlpha *= H.clamp(k * 2); ctx.translate(487 - W / 2 + 40 + (1 - Math.min(1, k)) * -30, y);
      ctx.beginPath(); ctx.arc(10, 0, 9, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      const f = H.fitText(ctx, String(d.text), 'bold', 34, 22, W - 116); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.fillText(f.text, 36, 2);
      ctx.restore();
    });
    ctx.restore();
  }
  // robot (the chatbot) rolls in on botCue
  const tBot = at(P.botCue, tNames + 0.3) - 0.2;
  if (t > tBot) {
    const ru = H.smooth((t - tBot) / 0.8);
    K.drawRobot(ctx, H.lerp(-120, 470, ru), 1010, 0.8, { t, state: ru < 1 ? 'idle' : 'thinking', seed: 6 });
  }
}

// ---------------------------------------------------------------- bets (beat 3)
function bets(ctx, t, info, P) {
  const { H, K, at, label } = mk(info);
  const D = info.duration, ACC = info.accent;
  const tAge = at(P.ageCue, D * 0.08) - 0.15;
  const tHist = at(P.histCue || 'history', D * 0.25) - 0.15;
  const tAsk = at(P.askCue, D * 0.5) - 0.15;
  const tDaily = Math.max(tAsk + 0.5, at(P.dailyCue || 'daily', D * 0.87) - 0.4);
  const tAll = at(P.allegeCue || 'allegedly', D * 0.74) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 470, y: 760 }]);
  const room = K.world.livingRoomNight(ctx, { t });
  // wall calendar (right of the window area), flips faster once betting is daily
  const CX = 820, CY = 560;
  H.roundRect(ctx, CX - 70, CY - 80, 140, 150, 12); ctx.fillStyle = '#f2efe6'; ctx.fill();
  H.roundRect(ctx, CX - 70, CY - 80, 140, 40, 12); ctx.fillStyle = RED; ctx.fill();
  const flips = t < tAsk ? 0 : Math.floor((t - tAsk) * (t > tDaily ? 3.2 : 1.1));
  ctx.font = H.font('display', 56); ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(1 + (flips % 30)), CX, CY + 18);
  const fp = (t - tAsk) * (t > tDaily ? 3.2 : 1.1) % 1;
  if (t > tAsk && fp < 0.35) { ctx.save(); ctx.globalAlpha = 1 - fp / 0.35; ctx.translate(CX, CY - 40); ctx.rotate(-fp * 2.4); H.roundRect(ctx, -70, 0, 140, 110, 8); ctx.fillStyle = '#e4e0d4'; ctx.fill(); ctx.restore(); }
  label(ctx, CX, CY - 100, K.popIn(t, tDaily, 0.4), { text: P.dailyText || 'Every day', size: 24, accent: true });
  // coffee-table pile of slips
  const TX = 760, TY = 960;
  H.roundRect(ctx, TX - 120, TY, 240, 20, 8); ctx.fillStyle = '#5a4436'; ctx.fill();
  ctx.fillStyle = '#463427'; ctx.fillRect(TX - 100, TY + 20, 16, 50); ctx.fillRect(TX + 84, TY + 20, 16, 50);
  const GAP = t > tDaily ? 0.16 : 0.42;
  const nThrown = t < tAsk ? 0 : t < tDaily ? Math.floor((t - tAsk) / 0.42) : Math.floor((tDaily - tAsk) / 0.42) + Math.floor((t - tDaily) / 0.16);
  slipPile(ctx, H, TX, TY, Math.min(30, Math.max(0, nThrown - 2)));
  // the stand-in on the sofa (generic cartoon, no likeness)
  const sx = room.sofa.x - 40, S = 1.85;
  const phone = { x: sx + 8 * S, y: room.sofa.feetY - 132 * S };
  K.glow(ctx, phone.x, phone.y, 120, ACC, 0.22);
  K.drawPerson(ctx, sx, room.sofa.feetY, S, { pose: 'sit-phone', seat: false, t, typing: t > tAsk ? 1 : 0.3, mood: t > tDaily + 1 ? 'worried' : 'neutral', skin: 1, hair: 2, shirt: 3, hairStyle: 'short', seed: 4 });
  // slips in flight phone -> table
  if (t > tAsk) {
    const kMax = Math.floor(nThrown);
    for (let k = Math.max(0, kMax - 6); k <= kMax; k++) {
      const s0 = k * 0.42 <= (tDaily - tAsk) ? tAsk + k * 0.42 : tDaily + (k - Math.floor((tDaily - tAsk) / 0.42)) * 0.16;
      const age = t - s0; if (age < 0 || age > 0.8) continue;
      const u = H.easeInOutCubic(age / 0.8);
      slip(ctx, H, H.lerp(phone.x, TX + (H.hash(k, 1) - 0.5) * 120, u), H.lerp(phone.y - 20, TY - 20, u) - Math.sin(u * Math.PI) * 180, H.lerp(0.5, 0.85, u), u * 4 + k, 1);
    }
  }
  // chat bubble from the phone (a pick), blank lines + a ball
  if (t > tAsk + 0.4 && t < tAll) {
    const bp = K.popIn(t, tAsk + 0.4, 0.35);
    ctx.save(); ctx.translate(phone.x + 40, phone.y - 150); ctx.scale(Math.min(1.05, bp), Math.min(1.05, bp));
    bubble(ctx, H, 0, 0, 1.3, { col: ACC, ink: 'rgba(20,24,41,0.5)', w: 150, h: 56 });
    ctx.restore();
  }
  // pills: who (per the suit)
  const off = 1 - H.smooth((t - tAll) / 0.35);
  label(ctx, 300, 470, K.popIn(t, tAge, 0.4) * off, { text: P.who || 'An adult user', size: 28, dot: true });
  label(ctx, 300, 545, K.popIn(t, tHist, 0.4) * off, { text: P.hist || 'No history of the habit', size: 26 });
  // allegation card
  card(ctx, H, 440, 520, 640, 130, K.popIn(t, tAll, 0.45), P.allegeHead || 'THE SUIT ALLEGES', P.allege || 'The chatbot pushed it as a daily habit', ACC, 34);
}

// ---------------------------------------------------------------- debt (beat 4)
function debt(ctx, t, info, P) {
  const { H, K, at, label } = mk(info);
  const D = info.duration, ACC = info.accent;
  const tApril = at(P.whenCue || P.aprilCue, D * 0.03) - 0.15;
  const tSav = at(P.savCue || 'savings', D * 0.26) - 0.2;
  const t401 = at(P.jar2Cue || P.k401Cue, D * 0.5) - 0.4;
  const tOwed = at(P.owedCue, D * 0.66) - 0.2;
  const tWord = at(P.wordCue, D * 0.79) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 735 }, { t: D, zoom: 1.06, x: 487, y: 750 }]);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: false, picture: false, plant: false, floorY: 900 });
  table(ctx, H, K, 487, 900, 820);
  const GY = 900;
  // jars drain
  const f1 = 0.9 * (1 - H.smooth((t - tSav) / 1.4)), f2 = 0.9 * (1 - H.smooth((t - t401) / 1.4));
  jar(ctx, H, 210, GY, f1, P.jar1 || 'SAVINGS', ACC);
  jar(ctx, H, 400, GY, f2, P.jar2 || 'RETIREMENT', ACC);
  // coins fly out of the jars and off the right edge (gone)
  for (const [j, t0, x0] of [[0, tSav, 210], [1, t401, 400]]) {
    for (let k = 0; k < 9; k++) {
      const s0 = t0 + k * 0.14, age = t - s0; if (age < 0 || age > 0.9) continue;
      const u = age / 0.9;
      K.drawCoin(ctx, H.lerp(x0, 1120, u), H.lerp(GY - 220, GY - 330 + H.hash(k, j) * 120, u) - Math.sin(u * Math.PI) * 90, 0.7, { spin: age * 12 + k });
    }
  }
  // debt stack rises on the right
  const dk = H.smooth((t - tOwed) / 1.6);
  const n = Math.round(10 * dk);
  for (let i = 0; i < n; i++) {
    const y = GY - 8 - i * 26, x = 700 + (H.hash(i, 9) - 0.5) * 30;
    H.roundRect(ctx, x - 110, y - 24, 220, 26, 5); ctx.fillStyle = i % 2 ? '#f2efe6' : '#e4e0d4'; ctx.fill();
    ctx.fillStyle = RED; ctx.fillRect(x - 100, y - 18, 46, 6); ctx.fillStyle = '#b9b4a6'; ctx.fillRect(x - 40, y - 18, 120, 5); ctx.fillRect(x - 40, y - 9, 80, 5);
  }
  if (n > 0) {
    const topY = GY - 8 - (n - 1) * 26 - 50;
    label(ctx, 700, topY, K.popIn(t, tOwed + 0.3, 0.4), { text: P.debt || 'DEBT', size: 28 });
    if (dk > 0.5) K.glow(ctx, 700, GY - 140, 200, RED, 0.18);
  }
  label(ctx, 487, 470, K.popIn(t, tApril, 0.4), { text: P.when || 'Months later, the suit says', size: 28, dot: true });
  // their word (verbatim, attributed), only when given
  const wk = P.word ? K.popIn(t, tWord, 0.45) : 0;
  if (wk > 0) {
    ctx.save(); ctx.translate(530, 560); const s = Math.min(1.04, wk); ctx.scale(s, s); ctx.globalAlpha = H.clamp(wk * 2);
    const W = 600, Hh = 120;
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 22); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(RED, 0.85); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const wf = H.fitText(ctx, '\u201C' + String(P.word) + '\u201D', 'display', 44, 26, W - 40); ctx.font = wf.font; ctx.fillStyle = '#ffffff'; ctx.fillText(wf.text, 0, -12);
    ctx.font = H.font('ui', 22); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillText(P.wordBy || 'their word, per the suit', 0, 36);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- ask (beat 6)
function ask(ctx, t, info, P) {
  const { H, K, at, label } = mk(info);
  const D = info.duration, ACC = info.accent;
  const tWant = at(P.wantCue || 'damages', D * 0.03) - 0.3;
  const tOrder = at(P.orderCue || 'order', D * 0.11) - 0.2;
  const tCo = at(P.coCue, D * 0.35) - 0.2;
  const tNone = at(P.noneCue, D * 0.58) - 0.2;
  const tHelp = at(P.helpCue || 'struggling', D * 0.73) - 0.4;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
  K.world.city(ctx, { t, time: 'dusk', groundY: 990 });
  const GY = 1000;
  courthouse(ctx, H, K, 250, GY, 0.7, ACC);
  K.drawBuilding(ctx, 770, GY, 0.7, { t, color: '#4b5585', floors: 7, lit: 0.4 });
  const ck = K.popIn(t, tCo, 0.4);
  label(ctx, 770, 690, ck, { text: P.company || 'The company', size: 26, dot: true });
  // "no response" bubble with three slow dots
  if (t > tCo + 0.3 && t < tHelp) {
    const bk = K.popIn(t, tCo + 0.3, 0.35);
    ctx.save(); ctx.translate(560, 790); ctx.scale(Math.min(1.05, bk), Math.min(1.05, bk));
    H.roundRect(ctx, -70, -34, 140, 60, 26); ctx.fillStyle = '#e8e6ef'; ctx.fill();
    for (let d = 0; d < 3; d++) { ctx.beginPath(); ctx.arc(-30 + d * 30, -4, 8, 0, Math.PI * 2); ctx.fillStyle = `rgba(20,24,41,${0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3 - d))})`; ctx.fill(); }
    ctx.restore();
    label(ctx, 600, 900, K.popIn(t, tCo + 0.6, 0.4), { text: P.noReply || 'No response to requests for comment', size: 24 });
  }
  // asks card (top)
  const off = 1 - H.smooth((t - tNone) / 0.4);
  const ak = K.popIn(t, tWant, 0.45) * off;
  if (ak > 0) {
    const W = 640, top = 440, Hh = 190;
    ctx.save(); ctx.translate(487, top + Hh / 2); ctx.scale(Math.min(1.04, ak), Math.min(1.04, ak)); ctx.translate(-487, -(top + Hh / 2)); ctx.globalAlpha = H.clamp(ak * 2);
    H.roundRect(ctx, 487 - W / 2, top, W, Hh, 24); ctx.fillStyle = 'rgba(8,10,24,0.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(ACC, 0.8); ctx.stroke();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.fillText(P.askHead || 'THE FAMILY ASKS FOR', 487, top + 36);
    const rows = [[P.ask1 || 'Damages', tWant + 0.2], [P.ask2 || 'A court order', tOrder]];
    rows.forEach(([txt, t0], i) => {
      const k = K.popIn(t, t0, 0.35); if (k <= 0) return;
      ctx.save(); ctx.globalAlpha *= H.clamp(k * 2);
      const y = top + 92 + i * 58;
      ctx.beginPath(); ctx.arc(487 - W / 2 + 46, y, 9, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      const f = H.fitText(ctx, txt, 'bold', 32, 22, W - 110); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.fillText(f.text, 487 - W / 2 + 72, y + 2);
      ctx.restore();
    });
    ctx.restore();
  }
  // not-proven banner
  const nk = K.popIn(t, tNone, 0.45) * (1 - H.smooth((t - tHelp) / 0.4));
  card(ctx, H, 487, 520, 660, 130, nk, P.noneHead || 'ALLEGATIONS', P.none || 'None of this is proven in court', ACC, 34);
  // help card (stays)
  const hk = K.popIn(t, tHelp, 0.5);
  if (hk > 0) {
    ctx.save(); ctx.translate(487, 560); const s = Math.min(1.04, hk); ctx.scale(s, s); ctx.globalAlpha = H.clamp(hk * 2);
    const W = 700, Hh = 190;
    H.roundRect(ctx, -W / 2, -Hh / 2, W, Hh, 28); ctx.fillStyle = 'rgba(8,10,24,0.96)'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = ACC; ctx.stroke();
    // phone glyph
    ctx.save(); ctx.translate(-W / 2 + 80, 0);
    H.roundRect(ctx, -30, -52, 60, 104, 12); ctx.fillStyle = ACC; ctx.fill();
    H.roundRect(ctx, -22, -42, 44, 76, 6); ctx.fillStyle = '#141829'; ctx.fill();
    ctx.restore();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillText(P.helpHead || 'If you are struggling (US)', -W / 2 + 150, -46);
    ctx.font = H.font('display', 50); ctx.fillStyle = '#ffffff'; ctx.fillText(P.help || 'Call or text 988', -W / 2 + 150, 6);
    ctx.font = H.font('ui', 24); ctx.fillStyle = ACC; ctx.fillText(P.helpSub || 'or a local crisis line', -W / 2 + 150, 54);
    ctx.restore();
  }
}

