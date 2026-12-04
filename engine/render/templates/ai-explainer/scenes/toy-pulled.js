// Scene "toy-pulled" (full frame, one beat per mode; promoted to the library from the 2026-12-04 "online store pulls
// AI chatbot toys and makes AI-toy sellers get approval first" explainer). Generic cartoon toys with an "AI inside"
// look (glowing eyes, chest light, wifi arcs): a teddy bear, a doll and a little toy robot. No brands, no real toys,
// no logos; stores, companies and outlets are plain text params only; no real people are drawn (testers, inspectors,
// kids are kit cartoons).
// Fits: AI toys / kids' gadgets pulled from sale, safety tests that found bad answers, "approval first" rules for a
// product category, advocacy letters to companies, guardrail promises, "still on sale / still removing" caveats.
// Defaults are generic placeholders ("STORE", "Group A" / "Group B", "Company A" / "Company B", "Store A" / "Store B",
// 100+ "groups", "Quote goes here"); pass the story's names, counts, findings and verbatim quotes exactly.
// modes (params.mode); cue params are narration words ("word#n" = (n+1)th time) or numbers (scene seconds); without
// them, fractions of the beat:
//  hook    (cold open) night toy shelf under a store sign (`place`); the three toys chat in bubbles (`lines` [3]); at
//          frame 0 an arcade-style claw is already lifting the bear off the shelf; the other toys go dark, a cross
//          stamp (`stamp`, PULLED) slams onto the shelf at ~0.75 s. Settles with the shelf dark.
//  lab     test bench: the bear on a table, a laptop, a cartoon tester with a clipboard. `groups` [<=2] pills pop on
//          `groupCues`; testCue switches the bear on; on adultCue the bear's bubble is censored + `adult` pill; on
//          findCue `findText` (Where to find...) and item cards (`items` [3]; icons by `icons` [3] of knife | match |
//          pills | warning, default in that order) popping on `itemCues`.
//  gate    checkpoint over a conveyor: sign `sign`, `who` pill on ruleCue; a toy box (`boxLabel`, AI TOY) reaches the
//          gate and gets a check stamp `ok` on okCue while `chips` [<=3] tick on `chipCues`; the next box gets a cross
//          `no` on noCue and drops through a trapdoor on downCue.
//  letter  night street, two towers labelled `towers` [2]; a crowd with a sign (`letter`) sends two letters on
//          sendCue; counter to `count` (+ `countSuffix`, "+") with `countLabel` on countCue; on othersCue a card with
//          `others` [<=3] + `othersTag` and a crossed toy box.
//  bedroom kid's bedroom at night: kid in bed, the bear talks (wifi arcs + `talks` pill on talkCue); verbatim `quote`
//          card (`quoteBy`) on quoteCue while little guardrail posts pop up around the bear.
//  caveat  the toy shelf again: new boxes with peeking eyes slide on (newCue) under a `who` pill with a TV camera
//          (`camera` false = none); one box gets an `adultTag` (ADULT) price tag + `adult` pill on adultCue; on stillCue
//          the claw returns and lifts a box + `still` pill.
// Pills slide to stay inside x 135-840.
const TAU = Math.PI * 2;
const ell = (ctx, x, y, rx, ry, col, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = col; ctx.fill(); };
const circ = (ctx, x, y, r, col) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); };

function wifi(ctx, x, y, s, a, t, ACC, rgba) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const ph = (Math.sin(t * 4 - i * 0.9) + 1) / 2;
    ctx.strokeStyle = rgba(ACC, a * (0.35 + 0.65 * ph)); ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, 0, 14 + i * 14, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke();
  }
  circ(ctx, 0, -2, 6, rgba(ACC, a));
  ctx.restore();
}

function eyes(ctx, K, pts, r, ai, ACC, t, seed, H) {
  const blink = ((t + seed * 0.7) % 3.3) < 0.12;
  for (const [x, y] of pts) {
    if (ai > 0.05) K.glow(ctx, x, y, r * 3.2, ACC, 0.45 * ai);
    ctx.beginPath(); ctx.ellipse(x, y, r, blink ? r * 0.2 : r, 0, 0, TAU);
    ctx.fillStyle = H.mixHex('#2a1d18', ACC, ai); ctx.fill();
  }
}

function bear(ctx, x, y, s, o, K, H, ACC) {
  const ai = o.ai == null ? 1 : o.ai, talk = o.talk || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!o.noShadow) K.shadow(ctx, 0, 0, 160);
  const fur = '#b9783f', furS = '#97602f', furL = '#e6b886';
  ell(ctx, -54, -82, 17, 34, furS, 0.5 + (o.wave ? Math.sin(t * 7) * 0.35 : 0));
  ell(ctx, 54, -82, 17, 34, furS, -0.5);
  ell(ctx, 0, -66, 54, 56, fur);
  ell(ctx, 0, -60, 32, 34, furL);
  ell(ctx, -32, -16, 27, 18, furS); ell(ctx, 32, -16, 27, 18, furS);
  ell(ctx, -32, -14, 14, 10, furL); ell(ctx, 32, -14, 14, 10, furL);
  if (ai > 0.05) K.glow(ctx, 0, -62, 30, ACC, 0.5 * ai);
  circ(ctx, 0, -62, 10, H.mixHex('#6b4a2c', ACC, ai)); circ(ctx, 0, -62, 4, H.rgba('#ffffff', 0.5 * ai));
  const hy = -140 + (o.bob || 0);
  circ(ctx, -38, hy - 34, 18, fur); circ(ctx, 38, hy - 34, 18, fur);
  circ(ctx, -38, hy - 34, 10, furL); circ(ctx, 38, hy - 34, 10, furL);
  ell(ctx, 0, hy, 50, 46, fur);
  ell(ctx, 0, hy + 16, 23, 17, furL);
  ell(ctx, 0, hy + 8, 9, 6, '#3b2416');
  ell(ctx, 0, hy + 24, 8, 2 + 7 * talk, '#5a2a1f');
  eyes(ctx, K, [[-18, hy - 10], [18, hy - 10]], 7, ai, ACC, t, o.seed || 1, H);
  ctx.restore();
}

function doll(ctx, x, y, s, o, K, H, ACC) {
  const ai = o.ai == null ? 1 : o.ai, talk = o.talk || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 130);
  const skin = '#f3cfae', dress = '#e46f9a', dressS = '#c4527c', hair = '#7a3f22';
  H.roundRect(ctx, -22, -30, 14, 28, 6); ctx.fillStyle = skin; ctx.fill();
  H.roundRect(ctx, 8, -30, 14, 28, 6); ctx.fill();
  ell(ctx, -16, -4, 15, 8, '#3b2a4a'); ell(ctx, 16, -4, 15, 8, '#3b2a4a');
  ell(ctx, -40, -84, 10, 30, skin, 0.35); ell(ctx, 40, -84, 10, 30, skin, -0.35);
  ctx.beginPath(); ctx.moveTo(-54, -26); ctx.lineTo(54, -26); ctx.lineTo(28, -110); ctx.lineTo(-28, -110); ctx.closePath(); ctx.fillStyle = dress; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-54, -26); ctx.lineTo(54, -26); ctx.lineTo(48, -44); ctx.lineTo(-48, -44); ctx.closePath(); ctx.fillStyle = dressS; ctx.fill();
  if (ai > 0.05) K.glow(ctx, 0, -84, 26, ACC, 0.5 * ai);
  circ(ctx, 0, -84, 9, H.mixHex('#8a3a5c', ACC, ai));
  const hy = -146;
  circ(ctx, -46, hy + 14, 17, hair); circ(ctx, 46, hy + 14, 17, hair);
  ell(ctx, 0, hy - 4, 44, 42, hair);
  circ(ctx, 0, hy + 4, 36, skin);
  ctx.beginPath(); ctx.arc(0, hy - 2, 38, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(20, hy - 22); ctx.lineTo(-10, hy - 16); ctx.closePath(); ctx.fillStyle = hair; ctx.fill();
  ell(ctx, -30, hy - 34, 12, 8, '#ff8fb5', -0.4); ell(ctx, -14, hy - 38, 12, 8, '#ff8fb5', 0.4); circ(ctx, -22, hy - 36, 5, '#e46f9a');
  ell(ctx, -22, hy + 16, 7, 4, 'rgba(255,120,150,0.45)'); ell(ctx, 22, hy + 16, 7, 4, 'rgba(255,120,150,0.45)');
  ell(ctx, 0, hy + 22, 7, 2 + 5 * talk, '#8a2f3f');
  eyes(ctx, K, [[-13, hy + 2], [13, hy + 2]], 6, ai, ACC, t, o.seed || 2, H);
  ctx.restore();
}

function toyBot(ctx, x, y, s, o, K, H, ACC) {
  const ai = o.ai == null ? 1 : o.ai, talk = o.talk || 0, t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 140);
  H.roundRect(ctx, -40, -18, 32, 18, 6); ctx.fillStyle = '#2b3350'; ctx.fill();
  H.roundRect(ctx, 8, -18, 32, 18, 6); ctx.fill();
  H.roundRect(ctx, -66, -108, 18, 58, 9); ctx.fillStyle = '#2f74b8'; ctx.fill();
  H.roundRect(ctx, 48, -108, 18, 58, 9); ctx.fill();
  H.roundRect(ctx, -46, -116, 92, 100, 18); ctx.fillStyle = '#3e8ed8'; ctx.fill();
  H.roundRect(ctx, -28, -96, 56, 38, 8); ctx.fillStyle = '#1d2b4a'; ctx.fill();
  for (let i = 0; i < 3; i++) { const on = ai * (0.4 + 0.6 * ((Math.sin(t * 5 + i * 2) + 1) / 2)); circ(ctx, -14 + i * 14, -77, 5, H.mixHex('#33405f', ACC, on)); }
  ctx.strokeStyle = '#2b3350'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -184); ctx.lineTo(0, -206); ctx.stroke();
  const ab = ai * (0.5 + 0.5 * Math.sin(t * 6));
  if (ai > 0.05) K.glow(ctx, 0, -210, 22, ACC, 0.5 * ab);
  circ(ctx, 0, -210, 9, H.mixHex('#e05a4a', ACC, ai));
  H.roundRect(ctx, -46, -186, 92, 70, 22); ctx.fillStyle = '#f08a3c'; ctx.fill();
  H.roundRect(ctx, -46, -130, 92, 14, 7); ctx.fillStyle = '#d06e28'; ctx.fill();
  circ(ctx, -19, -158, 14, '#ffffff'); circ(ctx, 19, -158, 14, '#ffffff');
  eyes(ctx, K, [[-19, -158], [19, -158]], 7, ai, ACC, t, o.seed || 3, H);
  H.roundRect(ctx, -14, -136, 28, 4 + 6 * talk, 3); ctx.fillStyle = '#7a3412'; ctx.fill();
  ctx.restore();
}

const TOYS = [bear, doll, toyBot];

// a toy box with a window: glowing eyes peek out (the "AI toy" in its packaging)
function toyBox(ctx, x, y, s, o, K, H, ACC) {
  const label = o.label == null ? 'AI TOY' : String(o.label);
  const col = o.col || '#3e8ed8', t = o.t || 0, ai = o.ai == null ? 1 : o.ai;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  if (!o.noShadow) K.shadow(ctx, 0, 0, 150);
  H.roundRect(ctx, -70, -170, 140, 170, 12); ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = H.mixHex(col, '#000000', 0.2); ctx.fillRect(30, -170, 40, 170);
  H.roundRect(ctx, -50, -150, 90, 84, 10); ctx.fillStyle = '#141833'; ctx.fill();
  eyes(ctx, K, [[-22, -110], [12, -110]], 8, ai, ACC, t, o.seed || 1, H);
  H.roundRect(ctx, -50, -48, 90, 26, 8); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
  if (label) { const f = H.fitText(ctx, label, 'display', 20, 12, 82); ctx.font = f.font; ctx.fillStyle = '#1a1f3d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, -5, -34); }
  ctx.restore();
}

function storeBg(ctx, t, H, K, ACC, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#161b3e'); g.addColorStop(0.55, '#232b58'); g.addColorStop(1, '#0c0f24');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 4; i++) K.glow(ctx, 160 + i * 260, 420, 260, '#ffe6b0', (0.10 + 0.02 * Math.sin(t * 1.3 + i)) * (o.dim == null ? 1 : o.dim));
  H.roundRect(ctx, 60, 440, 960, 620, 18); ctx.fillStyle = '#2a3264'; ctx.fill();
  H.roundRect(ctx, 80, 460, 920, 580, 12); ctx.fillStyle = '#1f2550'; ctx.fill();
  for (const py of o.planks || []) {
    H.roundRect(ctx, 70, py, 940, 22, 6); ctx.fillStyle = '#4b5594'; ctx.fill();
    ctx.fillStyle = '#353e78'; ctx.fillRect(70, py + 18, 940, 10);
  }
  const fg = ctx.createLinearGradient(0, 1040, 0, 1920); fg.addColorStop(0, '#1b2045'); fg.addColorStop(1, '#090b1c');
  ctx.fillStyle = fg; ctx.fillRect(0, 1040, 1080, 880);
  ctx.fillStyle = '#3a4380'; ctx.fillRect(0, 1036, 1080, 8);
}

function pill(K, ctx, x, y, k, text, o = {}) { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.05, k), Object.assign({ text, size: o.size || 30 }, o)); }
function card(ctx, H, cx, cy, w, h, o = {}) {
  H.roundRect(ctx, cx - w / 2, cy - h / 2, w, h, o.r || 26); ctx.fillStyle = o.fill || 'rgba(10,12,26,0.92)'; ctx.fill();
  if (o.stroke) { ctx.lineWidth = 4; ctx.strokeStyle = o.stroke; H.roundRect(ctx, cx - w / 2, cy - h / 2, w, h, o.r || 26); ctx.stroke(); }
}
function text(ctx, H, s, x, y, kind, size, col, align = 'center', maxW = 0) {
  ctx.font = H.font(kind, size);
  if (maxW) { let sz = size; while (sz > 22 && ctx.measureText(s).width > maxW) { sz -= 2; ctx.font = H.font(kind, sz); } }
  ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}

// arcade-style claw: cable from the ceiling down to (x, y) = the grip point; grip 0 open .. 1 closed
function claw(ctx, H, x, y, grip) {
  ctx.save();
  ctx.strokeStyle = '#9aa3c7'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x, y - 46); ctx.stroke();
  H.roundRect(ctx, x - 34, y - 62, 68, 34, 12); ctx.fillStyle = '#c9cfe6'; ctx.fill();
  ctx.fillStyle = '#8a93b8'; ctx.fillRect(x - 34, y - 38, 68, 10);
  const spread = 0.75 - 0.5 * grip;
  ctx.lineCap = 'round'; ctx.strokeStyle = '#c9cfe6'; ctx.lineWidth = 12;
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(x + side * 22, y - 30);
    const ex = x + side * (22 + 58 * Math.sin(spread)), ey = y - 30 + 58 * Math.cos(spread);
    ctx.lineTo(ex, ey); ctx.lineTo(ex - side * 22, ey + 22); ctx.stroke();
  }
  ctx.restore();
}

const ICONS = { knife: 0, match: 1, pills: 2, warning: 3 };
function icon(ctx, H, kind, s, ACC) {
  ctx.save(); ctx.scale(s, s);
  if (kind === 3) { // warning triangle
    ctx.beginPath(); ctx.moveTo(0, -54); ctx.lineTo(54, 40); ctx.lineTo(-54, 40); ctx.closePath();
    ctx.fillStyle = '#ffb347'; ctx.fill(); ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = '#b86e0c'; ctx.stroke();
    ctx.fillStyle = '#1a1f3d'; H.roundRect(ctx, -5, -24, 10, 38, 5); ctx.fill(); circ(ctx, 0, 26, 6, '#1a1f3d');
  } else if (kind === 0) { // kitchen knife
    ctx.rotate(-0.6);
    ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(60, -10); ctx.quadraticCurveTo(70, -10, 60, 6); ctx.lineTo(-8, 6); ctx.closePath();
    ctx.fillStyle = '#dfe4f2'; ctx.fill();
    H.roundRect(ctx, -58, -10, 52, 18, 7); ctx.fillStyle = '#7a4a2a'; ctx.fill();
  } else if (kind === 1) { // match
    ctx.rotate(0.5);
    H.roundRect(ctx, -6, -40, 12, 80, 4); ctx.fillStyle = '#e8c48a'; ctx.fill();
    ell(ctx, 0, -46, 11, 14, '#d9452f');
    ell(ctx, 0, -66, 9, 16, '#ffb347'); ell(ctx, 0, -62, 5, 9, '#fff1a8');
  } else { // capsule pills
    ctx.rotate(-0.5);
    H.roundRect(ctx, -44, -16, 88, 32, 16); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.rect(0, -20, 50, 40); ctx.clip(); H.roundRect(ctx, -44, -16, 88, 32, 16); ctx.fillStyle = '#e05a7a'; ctx.fill(); ctx.restore();
    circ(ctx, 30, 34, 14, '#f4f6fb'); circ(ctx, -26, 36, 11, '#9fd0ff');
  }
  ctx.restore();
}

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D, ACC) {
  const tStamp = 0.75, land = H.clamp((t - tStamp) / 0.5), dark = H.smooth((t - 0.6) / 0.6);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  if (K.cameraShake) K.cameraShake(ctx, t, tStamp + 0.28, 0.4, 14);
  storeBg(ctx, t, H, K, ACC, { planks: [950], dim: 1 - 0.5 * dark });
  card(ctx, H, 487, 470, 420, 76, { fill: '#f4f6fb', r: 20 });
  text(ctx, H, P.place || 'STORE', 487, 472, 'display', 46, '#1a1f3d');
  const xs = [230, 487, 745], said = P.lines || ["Let's chat!", 'Ask me anything!', "I'm listening!"];
  // the bear (left) is lifted by the claw from frame 0
  const lift = H.easeInOutCubic(H.clamp(t / 1.6));
  const by = 950 - lift * 1150, bx = xs[0] + Math.sin(t * 5) * 6 * lift;
  const gripY = by - 230;
  // other toys go dark
  xs.forEach((x, i) => {
    if (i === 0) return;
    const ai = 1 - dark, talk = ai * Math.max(0, Math.sin(t * 9 + i * 2)) * 0.8;
    TOYS[i](ctx, x, 950, 1.5, { t, ai, talk, seed: i + 1 }, K, H, ACC);
    wifi(ctx, x + 95, 690, 0.9, ai, t + i, ACC, H.rgba);
  });
  bear(ctx, bx, by, 1.5, { t, ai: 1 - H.smooth(t / 0.8), talk: 0, seed: 1, noShadow: lift > 0.05, wave: false }, K, H, ACC);
  if (by < 1000) claw(ctx, H, bx, gripY + 40, 1);
  // bubbles: up at frame 0, pop away
  const bub = 1 - H.smooth((t - 0.45) / 0.3);
  if (bub > 0) [[487, 628, 'center'], [770, 628, 'right']].forEach(([x, y, tail], i) =>
    K.drawSpeechBubble(ctx, x, y, 1, { text: said[i + 1], size: 28, maxW: i === 0 ? 170 : 230, tail, pop: bub }));
  const b0 = 1 - H.smooth((t - 0.15) / 0.25);
  if (b0 > 0) K.drawSpeechBubble(ctx, bx - 20, by - 310, 1, { text: said[0], size: 28, maxW: 170, tail: 'left', pop: b0 });
  K.drawStamp(ctx, 560, 1000, 1.7, { kind: 'cross', text: P.stamp || 'PULLED', land });
}

function lab(ctx, t, info, H, K, P, D, ACC, at) {
  const groups = (P.groups || ['Group A', 'Group B']).slice(0, 2), gc = P.groupCues || [];
  const tG = groups.map((g, i) => at(gc[i], D * (0.12 + i * 0.12)) - 0.2);
  const tTest = at(P.testCue, D * 0.35) - 0.2, tAdult = at(P.adultCue, D * 0.6) - 0.25, tFind = at(P.findCue, D * 0.75) - 0.3;
  const items = (P.items || ['Sharp things', 'Fire', 'Medicine']).slice(0, 3), ic = P.itemCues || [];
  const kinds = items.map((s, i) => { const k = (P.icons || [])[i]; return k in ICONS ? ICONS[k] : i; });
  const tI = items.map((s, i) => at(ic[i], tFind + 0.5 + i * 0.5) - 0.2);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.05, x: 470, y: 760 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, plant: true, lamp: true, wall: '#22304f' });
  // test bench
  H.roundRect(ctx, 110, 880, 560, 34, 10); ctx.fillStyle = '#c9cfe6'; ctx.fill();
  ctx.fillStyle = '#8a93b8'; ctx.fillRect(140, 914, 22, 120); ctx.fillRect(618, 914, 22, 120);
  const on = H.smooth((t - tTest) / 0.4);
  const talk = t > tTest ? info.env * 0.9 : 0;
  bear(ctx, 260, 882, 1.05, { t, ai: 0.4 + 0.6 * on, talk, seed: 3, bob: Math.sin(t * 2) * 2 }, K, H, ACC);
  wifi(ctx, 345, 690, 0.7, on, t, ACC, H.rgba);
  K.drawLaptop(ctx, 520, 882, 0.8, { t, screen: 'chat', typing: t > tTest ? 1 : 0 });
  // tester with a clipboard
  const shocked = t > tAdult + 0.3;
  K.drawPerson(ctx, 790, 1035, 1.45, { pose: 'stand', t, skin: 3, hair: 2, shirt: '#5bbf8a', hairStyle: 'bun', mood: t > tFind + 0.3 ? 'shocked' : shocked ? 'worried' : 'neutral', seed: 9, look: -0.8, talk: 0 });
  ctx.save(); ctx.translate(742, 872); ctx.rotate(-0.12);
  H.roundRect(ctx, -38, -52, 76, 100, 8); ctx.fillStyle = '#8a5a34'; ctx.fill();
  H.roundRect(ctx, -30, -42, 60, 84, 5); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  for (let i = 0; i < 4; i++) { const w = 40 * H.clamp((t - tTest - i * 0.5) / 0.4); ctx.fillStyle = '#9aa3c7'; ctx.fillRect(-22, -28 + i * 18, w, 5); }
  ctx.restore();
  // who tested: two pills
  groups.forEach((g, i) => pill(K, ctx, 487, 470 + i * 70, K.popIn(t, tG[i], 0.4), g, { dot: i === 0, accent: i === 0, size: 30 }));
  // censored bubble + adult-topics pill
  const swapOut = H.smooth((t - tFind) / 0.3);
  const ak = K.popIn(t, tAdult, 0.4) * (1 - swapOut);
  if (ak > 0) {
    ctx.save(); ctx.translate(330, 690); ctx.scale(ak, ak);
    H.roundRect(ctx, -10, -70, 300, 96, 26); ctx.fillStyle = '#2a2f52'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(20, 26); ctx.lineTo(0, 50); ctx.lineTo(50, 26); ctx.fill();
    [[20, -48, 150], [180, -48, 90], [20, -14, 110], [140, -14, 120]].forEach(([x, y, w]) => { H.roundRect(ctx, x, y, w, 22, 8); ctx.fillStyle = '#4a5080'; ctx.fill(); });
    ctx.restore();
    pill(K, ctx, 487, 610, ak, P.adult || 'Adult topics', { size: 32, accent: true });
  }
  // item cards: where to find ...
  items.forEach((s, i) => {
    const k = K.popIn(t, tI[i], 0.45);
    if (k <= 0) return;
    const x = 255 + i * 232, y = 700;
    ctx.save(); ctx.translate(x, y); const sc = Math.min(1.05, k); ctx.scale(sc, sc);
    card(ctx, H, 0, 0, 200, 170, { stroke: H.rgba(ACC, 0.7), r: 22 });
    icon(ctx, H, kinds[i], 0.95, ACC);
    text(ctx, H, s, 0, 62, 'bold', 30, '#ffffff', 'center', 180);
    ctx.restore();
    K.drawWarning(ctx, x + 82, y - 52, 0.42, { pulse: (t * 2) % 1 });
  });
  if (t > tFind - 0.1) pill(K, ctx, 487, 610, K.popIn(t, tFind, 0.4), P.findText || 'Where to find...', { size: 32 });
}

function gate(ctx, t, info, H, K, P, D, ACC, at) {
  const tRule = at(P.ruleCue, D * 0.1) - 0.2, tOk = at(P.okCue, D * 0.4) - 0.1;
  const chips = (P.chips || ['Safety', 'Privacy']).slice(0, 3), cc = P.chipCues || [];
  const tC = chips.map((c, i) => at(cc[i], tOk + 1 + i * 0.6) - 0.15);
  const tNo = at(P.noCue, D * 0.78) - 0.1, tDown = at(P.downCue, D * 0.92) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, plant: false, lamp: false, wall: '#1d2448' });
  // conveyor belt
  const beltY = 960;
  H.roundRect(ctx, 0, beltY, 1080, 40, 12); ctx.fillStyle = '#3a4270'; ctx.fill();
  for (let i = 0; i < 14; i++) { const x = ((i * 90 + t * 120) % 1260) - 90; circ(ctx, x, beltY + 20, 12, '#5a6396'); }
  // trapdoor right of the gate
  const drop = H.smooth((t - tDown) / 0.35);
  ctx.fillStyle = '#0a0c1c'; ctx.fillRect(640, beltY, 170 * drop, 40);
  // gate arch
  ctx.fillStyle = '#4b5594'; H.roundRect(ctx, 380, 600, 30, 360, 10); ctx.fill(); H.roundRect(ctx, 564, 600, 30, 360, 10); ctx.fill();
  H.roundRect(ctx, 360, 580, 254, 40, 12); ctx.fillStyle = '#5c67a8'; ctx.fill();
  const scanOn = (t > tOk - 0.6 && t < tOk + 0.4) || (t > tNo - 0.6 && t < tNo + 0.4);
  ctx.fillStyle = H.rgba(scanOn ? ACC : '#9aa3c7', scanOn ? 0.18 + 0.1 * Math.sin(t * 20) : 0.06); ctx.fillRect(410, 620, 154, 340);
  // sign
  const sk = K.popIn(t, 0.1, 0.45);
  if (sk > 0) { ctx.save(); ctx.translate(487, 480); ctx.scale(Math.min(1.04, sk), Math.min(1.04, sk)); card(ctx, H, 0, 0, 640, 86, { fill: '#f4f6fb', r: 20 }); text(ctx, H, P.sign || 'APPROVAL FIRST', 0, 2, 'display', 40, '#1a1f3d', 'center', 600); ctx.restore(); }
  pill(K, ctx, 487, 395 + 160, K.popIn(t, tRule, 0.4), P.who || 'Store', { dot: true, accent: true, size: 28 });
  // inspector at the gate (left)
  K.drawPerson(ctx, 230, 1035, 1.35, { pose: t > tOk - 0.3 && t < tOk + 0.6 ? 'point' : t > tNo - 0.3 && t < tNo + 0.6 ? 'point' : 'stand', t, skin: 1, hair: 3, shirt: '#f0b33c', hairStyle: 'short', mood: t > tNo ? 'neutral' : 'happy', seed: 4, look: 0.8, flip: false });
  // box A: arrives, approved, rolls out right
  const ax = t < tOk ? H.lerp(-120, 487, H.easeOutCubic(H.clamp((t + 0.8 - (tOk - 1.4)) / 1.4))) : H.lerp(487, 1220, H.clamp((t - tOk - 1.2) / 2.2) ** 1.5);
  toyBox(ctx, ax, beltY, 1.0, { t, col: '#5bbf8a', seed: 2, ai: 1, label: P.boxLabel }, K, H, ACC);
  if (t > tOk - 0.1 && ax < 1100) K.drawStamp(ctx, ax + 40, beltY - 100, 0.75, { kind: 'check', text: P.ok || 'APPROVED', land: H.clamp((t - tOk) / 0.45) });
  // checklist chips (right top)
  chips.forEach((c, i) => {
    const k = K.popIn(t, tC[i], 0.4); if (k <= 0) return;
    const y = 660 + i * 80, tick = H.clamp((t - tC[i] - 0.15) / 0.3);
    ctx.save(); ctx.translate(722, y); ctx.scale(Math.min(1.04, k), Math.min(1.04, k));
    card(ctx, H, 0, 0, 230, 62, { r: 31, stroke: H.rgba(ACC, 0.5) });
    circ(ctx, -80, 0, 18, tick > 0 ? ACC : '#4a5080');
    if (tick > 0) { ctx.strokeStyle = '#13162e'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-89, 0); ctx.lineTo(-82, 8 * tick); ctx.lineTo(-70 + 0 * tick, -8 * tick); ctx.stroke(); }
    text(ctx, H, c, 15, 2, 'bold', 30, '#ffffff', 'center', 150);
    ctx.restore();
  });
  // box B: arrives, crossed, drops through the trapdoor
  if (t > tNo - 2.2) {
    const bx = t < tNo ? H.lerp(-120, 487, H.easeOutCubic(H.clamp((t - (tNo - 2.0)) / 1.6))) : H.lerp(487, 725, H.easeInOutCubic(H.clamp((t - tNo - 0.5) / Math.max(0.4, tDown - tNo - 0.5))));
    const fall = H.clamp((t - tDown - 0.1) / 0.6), byy = beltY + 260 * fall * fall;
    if (fall < 1) {
      ctx.save(); if (fall > 0) { ctx.beginPath(); ctx.rect(0, 0, 1080, beltY + 2); ctx.rect(640, beltY, 170, 400); ctx.clip(); }
      toyBox(ctx, bx, byy, 1.0, { t, col: '#e46f9a', seed: 5, ai: 1 - H.clamp((t - tNo) / 0.5) * 0.7, rot: fall * 0.4, noShadow: fall > 0, label: P.boxLabel }, K, H, ACC);
      ctx.restore();
    }
    if (t > tNo - 0.1) K.drawStamp(ctx, 487 + 40, beltY - 200, 0.8, { kind: 'cross', text: P.no || 'NOT APPROVED', land: H.clamp((t - tNo) / 0.45) });
  }
}

function letter(ctx, t, info, H, K, P, D, ACC, at) {
  const tSend = at(P.sendCue, D * 0.45) - 0.2, tCount = at(P.countCue, D * 0.3) - 0.4, tOthers = at(P.othersCue, D * 0.78) - 0.3;
  const towers = P.towers || ['Company A', 'Company B'];
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 770 }]);
  K.world.city(ctx, { t, time: 'night', groundY: 1020 });
  const TX = [215, 760];
  TX.forEach((x, i) => {
    K.drawBuilding(ctx, x, 1030, 0.72, { t, color: i ? '#5a4a86' : '#3b4a86', floors: 7, lit: 0.8, label: '' });
    pill(K, ctx, x, 718, K.popIn(t, 0.2 + i * 0.15, 0.4), towers[i], { size: 30, dot: true });
  });
  // crowd with signs in the middle
  const cx = [400, 487, 575];
  cx.forEach((x, i) => {
    const wx = x + (1 - H.smooth(t / 1.0)) * (i - 1) * 60;
    K.drawPerson(ctx, wx, 1035, 1.05, { pose: t > tSend && t < tSend + 0.8 ? 'cheer' : 'stand', t, walk: t < 1 ? t : undefined, skin: (i * 2 + 1) % 5, hair: i + 1, shirt: ['#e0784f', '#4a7bd0', '#9a7be0'][i], hairStyle: ['long', 'short', 'curly'][i], mood: 'worried', seed: 20 + i });
  });
  const sy = 785 + Math.sin(t * 3) * 6;
  ctx.save(); ctx.translate(487, sy);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(-5, 0, 10, 80);
  card(ctx, H, 0, 0, 260, 70, { fill: '#f4f6fb', r: 12 });
  text(ctx, H, P.letter || 'Stop!', 0, 2, 'bold', 26, '#1a1f3d', 'center', 240);
  ctx.restore();
  // letters fly to both towers
  for (let i = 0; i < 2; i++) {
    const u = H.clamp((t - tSend - i * 0.2) / 1.1); if (u <= 0 || u >= 1) continue;
    const e = H.easeInOutCubic(u), x = H.lerp(487, TX[i], e), y = H.lerp(760, 820, e) - Math.sin(e * Math.PI) * 140;
    ctx.save(); ctx.translate(x, y); ctx.rotate((i ? 1 : -1) * 0.3 * (1 - e));
    H.roundRect(ctx, -40, -26, 80, 52, 6); ctx.fillStyle = '#f4f6fb'; ctx.fill();
    ctx.strokeStyle = '#9aa3c7'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke();
    ctx.restore();
  }
  // counter card
  const ck = K.popIn(t, tCount, 0.45), lift = H.smooth((t - tOthers) / 0.4);
  if (ck > 0) {
    ctx.save(); ctx.translate(487, 500 - lift * 12); const s = Math.min(1.04, ck) * (1 - 0.18 * lift); ctx.scale(s, s);
    card(ctx, H, 0, 0, 560, 170, { stroke: ACC });
    const n = Math.round(K.countUp(+P.count || 100, t, tCount, 1.2, 0));
    text(ctx, H, `${n.toLocaleString('en-US')}${P.countSuffix == null ? '+' : P.countSuffix}`, 0, -22, 'display', 86, ACC, 'center', 500);
    text(ctx, H, P.countLabel || 'groups', 0, 52, 'bold', 32, '#ffffff', 'center', 500);
    ctx.restore();
  }
  // others card
  const ok = K.popIn(t, tOthers, 0.45);
  if (ok > 0) {
    ctx.save(); ctx.translate(487, 618); const s = Math.min(1.04, ok); ctx.scale(s, s);
    card(ctx, H, 0, 0, 600, 96, { r: 22, fill: 'rgba(244,246,251,0.96)' });
    const others = (P.others || ['Store A', 'Store B']).slice(0, 3);
    text(ctx, H, others.join('  +  '), -60, -14, 'display', 30, '#1a1f3d', 'center', 380);
    text(ctx, H, P.othersTag || 'Pulled some', -60, 22, 'ui', 24, '#4a5080', 'center', 380);
    // small crossed toy box
    toyBox(ctx, 215, 40, 0.42, { t, col: '#e46f9a', ai: 0.3, noShadow: true, label: P.boxLabel }, K, H, ACC);
    ctx.strokeStyle = '#e04848'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(180, -40); ctx.lineTo(250, 34); ctx.moveTo(250, -40); ctx.lineTo(180, 34); ctx.stroke();
    ctx.restore();
  }
}

function bedroom(ctx, t, info, H, K, P, D, ACC, at) {
  const tTalk = at(P.talkCue, D * 0.35) - 0.2, tQ = at(P.quoteCue, D * 0.55) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.06, x: 470, y: 780 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, plant: false, lamp: false, wall: '#2a2550' });
  for (let i = 0; i < 9; i++) { const sx = 120 + i * 100, sy = 470 + 40 * H.hash(i, 3); circ(ctx, sx, sy, 4, H.rgba('#ffe9a8', 0.25 + 0.25 * Math.sin(t * 2 + i))); }
  // bed
  H.roundRect(ctx, 150, 820, 620, 190, 30); ctx.fillStyle = '#4a3f86'; ctx.fill();
  H.roundRect(ctx, 130, 700, 40, 320, 16); ctx.fillStyle = '#6a4a35'; ctx.fill();
  H.roundRect(ctx, 750, 790, 36, 230, 14); ctx.fill();
  H.roundRect(ctx, 170, 800, 580, 70, 26); ctx.fillStyle = '#f2f4fa'; ctx.fill();
  H.roundRect(ctx, 170, 840, 580, 150, 26); ctx.fillStyle = '#5b8fd6'; ctx.fill();
  K.drawPerson(ctx, 320, 900, 1.15, { pose: 'sit', seat: false, t, skin: 4, hair: 1, shirt: '#f0b33c', hairStyle: 'short', mood: 'happy', seed: 5, look: 0.6 });
  const talking = t > tTalk ? info.env * 0.9 : 0;
  bear(ctx, 540, 880, 0.95, { t, ai: 1, talk: talking, seed: 3, bob: Math.sin(t * 2) * 2 }, K, H, ACC);
  wifi(ctx, 610, 700, 0.75, H.smooth((t - tTalk) / 0.4), t, ACC, H.rgba);
  // little guardrail around the bear on the quote
  const gk = H.clamp((t - tQ - 0.4) / 0.9);
  if (gk > 0) {
    const posts = [440, 490, 590, 640];
    posts.forEach((x, i) => { const k = K.popIn(t, tQ + 0.4 + i * 0.12, 0.35); if (k <= 0) return; H.roundRect(ctx, x - 7, 880 - 70 * Math.min(1, k), 14, 70 * Math.min(1, k), 5); ctx.fillStyle = ACC; ctx.fill(); });
    ctx.fillStyle = H.rgba(ACC, 0.9); ctx.fillRect(433, 828, 214 * H.clamp((t - tQ - 0.9) / 0.4), 10); ctx.fillRect(433, 852, 214 * H.clamp((t - tQ - 1.0) / 0.4), 10);
  }
  const qk = K.popIn(t, tQ, 0.45);
  if (qk > 0) {
    ctx.save(); ctx.translate(487, 540); const s = Math.min(1.04, qk); ctx.scale(s, s);
    let qs = 40, lines; const qt = '"' + (P.quote || 'Quote goes here') + '"';
    for (; qs >= 26; qs -= 2) { lines = H.wrap(ctx, qt, 'display', qs, 640); if (lines.length <= 2 || (qs <= 32 && lines.length <= 3)) break; }
    const qh = Math.max(220, lines.length * qs * 1.2 + 110);
    ctx.translate(0, qh / 2 - 110); // top edge stays at y 430 (below the header dock)
    card(ctx, H, 0, 0, 700, qh, { stroke: ACC });
    lines.forEach((ln, i) => text(ctx, H, ln, 0, -26 + (i - (lines.length - 1) / 2) * qs * 1.2, 'display', qs, '#ffffff', 'center', 650));
    text(ctx, H, '- ' + (P.quoteBy || 'Speaker'), 0, qh / 2 - 32, 'ui', 28, ACC, 'center', 640);
    ctx.restore();
  } else {
    const tk = K.popIn(t, tTalk, 0.4);
    pill(K, ctx, 487, 560, tk, P.talks || 'It talks back', { size: 34, accent: true });
  }
}

function caveat(ctx, t, info, H, K, P, D, ACC, at) {
  const tNew = at(P.newCue, D * 0.25) - 0.3, tAdult = at(P.adultCue, D * 0.55) - 0.3, tStill = at(P.stillCue, D * 0.8) - 0.6;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 760 }]);
  storeBg(ctx, t, H, K, ACC, { planks: [950] });
  pill(K, ctx, 487, 480, K.popIn(t, 0.15, 0.4), P.who || 'Reporters', { dot: true, size: 30 });
  // TV camera on a tripod (left, foreground)
  if (P.camera !== false) {
  ctx.save(); ctx.translate(150, 1035);
  ctx.strokeStyle = '#2b3350'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(-40, 0); ctx.moveTo(0, -150); ctx.lineTo(40, 0); ctx.moveTo(0, -150); ctx.lineTo(0, 0); ctx.stroke();
  H.roundRect(ctx, -40, -220, 110, 70, 12); ctx.fillStyle = '#3a4270'; ctx.fill();
  H.roundRect(ctx, 66, -206, 34, 42, 8); ctx.fillStyle = '#20264a'; ctx.fill();
  circ(ctx, -20, -205, 7, ((t * 2) % 1) < 0.6 ? '#ff4d4d' : '#5a2030');
  ctx.restore();
  }
  // new boxes slide onto the shelf one by one
  const xs = [330, 500, 670, 830], cols = ['#3e8ed8', '#e46f9a', '#f0b33c', '#5bbf8a'];
  const lift = H.easeInOutCubic(H.clamp((t - tStill - 0.5) / 1.2));
  xs.forEach((x, i) => {
    const ti = tNew + i * 0.35, u = H.easeOutCubic(H.clamp((t - ti) / 0.5));
    if (u <= 0) return;
    let bx = x + (1 - u) * 260, by = 950;
    const grabbed = i === 2;
    if (grabbed && lift > 0) by = 950 - lift * 600;
    toyBox(ctx, bx, by, 0.95, { t, col: cols[i], seed: i + 1, ai: 1, noShadow: grabbed && lift > 0.05, label: P.boxLabel }, K, H, ACC);
    if (grabbed && t > tStill - 0.9) {
      const down = H.easeOutCubic(H.clamp((t - tStill + 0.9) / 0.9));
      const gy = lift > 0 ? by - 150 : 120 + (by - 150 - 120) * down;
      claw(ctx, H, bx, gy, H.clamp((t - tStill) / 0.3));
    }
  });
  // "adult" tag on the pink box
  const ak = K.popIn(t, tAdult, 0.45);
  if (ak > 0) {
    K.drawPriceTag(ctx, 470, 860, 0.9 * Math.min(1.04, ak), { text: P.adultTag || 'ADULT', t: t - tAdult });
    pill(K, ctx, 487, 560, ak * (1 - H.smooth((t - tStill) / 0.3)), P.adult || 'Filed under adult', { size: 30, accent: true });
  }
  pill(K, ctx, 487, 560, K.popIn(t, tStill + 0.1, 0.45), P.still || 'Still removing', { size: 30, accent: true });
}

export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const modes = { hook, lab, gate, letter, bedroom, caveat };
  ctx.save();
  (modes[P.mode] || hook)(ctx, t, info, H, K, P, D, ACC, at);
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
