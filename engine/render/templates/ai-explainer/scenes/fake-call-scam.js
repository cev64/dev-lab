// Scene "fake-call-scam" (full frame, one beat per mode). "A hijacked account invites you to a fake video call":
// a stolen-face video-call scam told with cartoon objects: a faceless hooded operator at a desk, generic chat windows
// (tools named in plain text only, no logos), a fake video call whose "friend" tile is a recorded loop, a fake glitch
// popup whose "fix" button installs malware, a victim at a laptop, coins, an evidence crate. People are generic kit
// cartoons. Metaphor only, no hacking steps beyond the level of public reporting. First used 2026-12-26
// ("facestealer-chatbots": a hacking crew used AI chatbots to run a fake-video-call malware scam).
// modes (params.mode):
//   hook      cold open: call window (`callTitle`) with a recorded `friend` tile and a live `you` tile, 4 chat windows
//             (`bots`) typing to the operator, coins flow from the call into a sack, an amount pill (`prefix` + `value`
//             + `unit` + "+" unless `plus: false`) counts up by ~1.3 s.
//   journal   newspaper card (`paper` + `paperHead`) slides in; a server log panel (`logs`) scrolls; `case` pill
//             (caseCue); the operator walks in + `who` tag (whoCue); the 4 chat windows pop on `botCues` (array, one
//             per window) and all glow on stageCue.
//   trick     operator with a hijacked phone (`hijacked` pill, hijackCue); an invite card (`inviteText`) flies to the
//             victim's laptop (inviteCue, `contacts` pill); the call window opens (callCue); the friend tile becomes a
//             `recLabel` loop (recCue); a glitch popup (`glitch`, glitchCue) with a `fix` button the cursor clicks
//             (fixCue); a cartoon bug crawls into the laptop, its screen turns red + `stamp` cross (malwareCue).
//   evidence  a wall of webcam tiles fills; on seizedCue they fly into a `crate` box, `countPrefix` + `count` +
//             `countSuffix` pill (countCue); then (haulCue) the operator, a coin pile and a sack; amount pill
//             (`prefix` + `value` + `unit` + "+ " + `amountSuffix`, amountCue) and `months` pill (monthsCue).
//   bots      4 chat windows (2x2, `bots`) over the typing operator; task chips land on their cues (`tasks`
//             [{text, cue}]); a report card (`report` + `reportLines` [{text, at?}] or strings) slides in (reportCue)
//             and the window `disabledOn` (index, 0) is dimmed with a `disabled` cross stamp (disabledCue).
//   caveat    two chat windows (`banned` [{name, sub}]) get `banLabel` cross stamps (banCue); the operator keeps
//             typing, victim tiles keep lighting up (stillCue, `still` pill) and a `month` pill lands (monthCue).
// params (all optional): mode ("hook"), bots (["Chatbot A".."Chatbot D"]), callTitle ("Video call"), friend
//   ("Friend"), you ("You"), prefix ("$"), value (100), unit ("M"), plus (true), symbol (coin / sack glyph; prefix's
//   first char, "$"), paper ("Newspaper"), paperHead ("INVESTIGATION"), logs ("Server logs"), case ("Case name"),
//   who ("Hackers"), botCues ([]), hijacked ("Account hijacked"), inviteText ("Join my call?"), contacts ("To their
//   contacts"), recLabel ("RECORDED"), glitch ("Audio problem"), fix ("Click to fix"), stamp ("MALWARE"), crate
//   ("SEIZED"), count (900), countPrefix ("over "), countSuffix (" videos"), amountSuffix (""), months ("in N months"),
//   tasks ([]), report ("Threat report"), reportLines ([]), disabled ("DISABLED"), disabledOn (0), banned
//   ([{name: "Chatbot A", sub: "Company A"}, {name: "Chatbot B", sub: "Company B"}]), banLabel ("BANNED"), still
//   ("Still finding victims"), month ("Month"), cues caseCue, whoCue, stageCue, hijackCue, inviteCue, callCue,
//   recCue, glitchCue, fixCue, malwareCue, seizedCue, countCue, haulCue, amountCue, monthsCue, reportCue,
//   disabledCue, banCue, stillCue, monthCue. "" hides a pill. Defaults are generic placeholders: pass the story's
//   names and published figures exactly.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the office background, around (487, 1030), so the action and text
//   stay inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-26).
// Helpers worth reusing: chatWin (generic chat window with typing bubbles), callWin + tile (video call with a
//   recorded-loop tile and a digital glitch), miniTile (webcam tile), hooded (faceless operator), wire, coinStream,
//   sack, newspaper, logPanel, invite, cursor, bug, crate, report.
// Fits: video-call / deepfake scams, hijacked accounts, malware lures, criminals using AI tools, chatbot makers
//   banning abusive accounts, police seizing evidence.
const RED = '#ff5a52';
const BOTS = ['Chatbot A', 'Chatbot B', 'Chatbot C', 'Chatbot D'];
const pick = (v, d) => (v == null ? d : v);
let FIT = 0.86, SYM = '$';
function fitT(ctx) { if (FIT !== 1) { ctx.translate(487, 1030); ctx.scale(FIT, FIT); ctx.translate(-487, -1030); } }

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (w == null || w === '') return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  FIT = P.fit == null ? 0.86 : +P.fit;
  SYM = P.symbol || String(pick(P.prefix, '$')).trim().charAt(0) || '$';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D, at);
  else if (mode === 'journal') journal(ctx, t, info, H, K, P, D, at);
  else if (mode === 'trick') trick(ctx, t, info, H, K, P, D, at);
  else if (mode === 'evidence') evidence(ctx, t, info, H, K, P, D, at);
  else if (mode === 'bots') bots(ctx, t, info, H, K, P, D, at);
  else caveat(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D, at) {
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 720 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  K.world.office(ctx, { t, time: 'night' });
  fitT(ctx);
  const names = P.bots || BOTS;
  // call window
  callWin(ctx, H, K, 135, 470, 715, 255, t, {
    title: P.callTitle || 'Video call',
    tiles: [{ name: P.friend || 'Friend', look: LOOK.friend, rec: 1, mood: 'happy' }, { name: P.you || 'You', look: LOOK.you, mood: 'neutral', live: true }],
  });
  // operator + desk
  const ox = 487, feet = 1040;
  hooded(ctx, H, K, ox, feet - 30, 0.95, { t, type: 1 });
  K.drawDesk(ctx, ox, feet, 1.05);
  K.drawLaptop(ctx, ox, feet - 110 * 1.05 + 2, 0.55, { t, screen: 'code', typing: 1, shadow: false });
  // chat windows, typing, wired to the operator (visible from frame 0: cold open)
  const pos = [[135, 755], [135, 895], [685, 755], [685, 895]];
  pos.forEach(([x, y], i) => {
    const k = 1;
    wire(ctx, H, x < 487 ? x + 165 : x, y + 60, ox + (x < 487 ? -60 : 60), feet - 140, t + i * 0.3, info.accent, k);
    chatWin(ctx, H, K, x, y, 165, 125, t, { name: names[i], bubbles: 2 + ((Math.floor(t * 1.6 + i) % 3)), typing: true, alpha: k, small: true, seed: i });
  });
  // coins from the "You" tile into a sack by the desk
  coinStream(ctx, H, K, t, -2, [680, 690], [645, 990], 7, 0.9);
  sack(ctx, H, K, 650, feet, 0.8, t);
  // amount counter
  const kp = K.popIn(t, 0.15, 0.4);
  if (kp > 0) {
    const v = P.value == null ? 100 : +P.value;
    const n = Math.round(v * H.easeOutCubic(H.clamp((t - 0.15) / 1.2)));
    pill(ctx, H, K, 487, 772, Math.min(1.05, kp), pick(P.prefix, '$') + n + pick(P.unit, 'M') + (P.plus === false ? '' : '+'), { size: 46, accent: info.accent });
  }
}

function journal(ctx, t, info, H, K, P, D, at) {
  const tPaper = 0.1, tCase = at(P.caseCue, D * 0.18) - 0.2, tWho = at(P.whoCue, D * 0.4) - 0.4, tStage = at(P.stageCue, D * 0.92);
  const names = P.bots || BOTS;
  const cues = (P.botCues || []).map((c, i) => at(c, D * (0.62 + i * 0.07)) - 0.1);
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  K.world.office(ctx, { t, time: 'night' });
  fitT(ctx);
  // newspaper
  const kn = H.easeOutCubic(H.clamp((t - tPaper) / 0.5));
  newspaper(ctx, H, K, 135 - (1 - kn) * 500, 475, 385, 275, { name: P.paper || 'Newspaper', head: P.paperHead || 'INVESTIGATION', t });
  // server rack with logs
  const kr = H.easeOutCubic(H.clamp((t - 0.4) / 0.5));
  ctx.save(); ctx.globalAlpha = kr;
  logPanel(ctx, H, K, 545, 475, 305, 275, t, { title: pick(P.logs, 'Server logs') });
  ctx.restore();
  // case pill
  const kc = K.popIn(t, tCase, 0.4);
  if (kc > 0) pill(ctx, H, K, 487, 812, Math.min(1.05, kc), pick(P.case, 'Case name'), { size: 32, accent: info.accent });
  // operator walks in
  const walkT = H.clamp((t - tWho) / 1.1);
  const ox = H.lerp(1150, 487, H.easeOutCubic(walkT));
  if (t > tWho) {
    hooded(ctx, H, K, ox, 1040, 0.88, { t, walk: walkT < 1 });
    const kw = K.popIn(t, tWho + 1.0, 0.4);
    if (kw > 0) pill(ctx, H, K, 487, 1092, Math.min(1.05, kw), pick(P.who, 'Hackers'), { size: 28 });
  }
  // chat windows pop on their name cues
  const pos = [[140, 838], [140, 968], [680, 838], [680, 968]];
  pos.forEach(([x, y], i) => {
    const c = cues[i] != null ? cues[i] : D * (0.62 + i * 0.07);
    const k = K.popIn(t, c, 0.35);
    if (k <= 0) return;
    const glowOn = t > tStage ? 0.6 + 0.4 * Math.sin((t - tStage) * 8) : 0;
    wire(ctx, H, x < 487 ? x + 170 : x, y + 50, 487 + (x < 487 ? -50 : 50), 900, t + i * 0.3, info.accent, Math.min(1, k));
    chatWin(ctx, H, K, x, y - 60, 170, 110, t, { name: names[i], bubbles: 2, typing: true, alpha: Math.min(1, k), small: true, seed: i, scale: Math.min(1.05, k), glow: glowOn, accent: info.accent });
  });
}

function trick(ctx, t, info, H, K, P, D, at) {
  const tHij = at(P.hijackCue, D * 0.16) - 0.1, tInv = at(P.inviteCue, D * 0.3), tCall = at(P.callCue, D * 0.46) - 0.2;
  const tRec = at(P.recCue, D * 0.56) - 0.1, tGl = at(P.glitchCue, D * 0.66) - 0.1, tFix = at(P.fixCue, D * 0.74), tMal = at(P.malwareCue, D * 0.8) - 0.1;
  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 780 }, { t: tCall, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 745 }]);
  K.world.office(ctx, { t, time: 'night' });
  fitT(ctx);
  const feet = 1040;
  // left: operator with a phone (the hijacked messaging account)
  hooded(ctx, H, K, 210, feet, 0.92, { t });
  const hij = H.clamp((t - tHij) / 0.4);
  ctx.save(); ctx.translate(300, 905); ctx.rotate(-0.08);
  K.drawPhone(ctx, 0, 0, 0.62, { t, bubbles: 3, screen: 'chat', shadow: false });
  if (hij > 0) { ctx.fillStyle = H.rgba(RED, 0.35 * hij); H.roundRect(ctx, -40, -148, 80, 148, 12); ctx.fill(); }
  ctx.restore();
  const kh = K.popIn(t, tHij, 0.4);
  if (kh > 0 && t < tCall + 0.4) pill(ctx, H, K, 250, 770, Math.min(1.05, kh), pick(P.hijacked, 'Account hijacked'), { size: 26, color: RED });
  // right: the victim at a laptop
  const shocked = t > tMal + 0.3;
  const vx = 690;
  K.drawPerson(ctx, vx - 60, feet, 1.35, { t, pose: shocked ? 'sit' : 'sit-laptop', mood: shocked ? 'shocked' : (t > tGl ? 'worried' : 'happy'), skin: 1, hair: 2, hairStyle: 'long', shirt: 3, seed: 6, look: -0.3 });
  K.drawDesk(ctx, vx, feet, 1.15);
  const deskTop = feet - 110 * 1.15;
  K.drawLaptop(ctx, vx + 50, deskTop + 2, 0.55, { t, screen: t > tMal + 0.2 ? 'blank' : 'chat', shadow: false });
  if (t > tMal + 0.2) { // laptop screen turns red
    const a = 0.6 + 0.3 * Math.sin(t * 10);
    ctx.fillStyle = H.rgba(RED, a); H.roundRect(ctx, vx + 50 - 62, deskTop - 74, 124, 70, 6); ctx.fill();
  }
  // invite card flies from phone to laptop
  if (t > tInv && t < tInv + 1.6) {
    const u = H.easeInOutCubic(H.clamp((t - tInv) / 1.2));
    const x = H.lerp(300, vx + 50, u), y = H.lerp(830, deskTop - 60, u) - Math.sin(u * Math.PI) * 200;
    invite(ctx, H, K, x, y, 1 - H.clamp((t - tInv - 1.2) / 0.4), P.inviteText || 'Join my call?');
  }
  const ki = K.popIn(t, tInv + 0.3, 0.4);
  if (ki > 0 && t < tCall + 0.2) pill(ctx, H, K, 700, 770, Math.min(1.05, ki), pick(P.contacts, 'To their contacts'), { size: 26 });
  // call window
  const kcw = H.easeOutCubic(H.clamp((t - tCall) / 0.45));
  if (kcw > 0) {
    ctx.save(); ctx.globalAlpha = kcw; ctx.translate(487, 600); ctx.scale(0.85 + 0.15 * kcw, 0.85 + 0.15 * kcw); ctx.translate(-487, -600);
    const g = t > tGl ? H.clamp((t - tGl) / 0.3) * (t < tFix + 0.3 ? 0.7 + 0.3 * Math.sin(t * 9) : 0.3) : 0;
    callWin(ctx, H, K, 135, 470, 715, 265, t, {
      title: P.callTitle || 'Video call',
      tiles: [{ name: P.friend || 'Friend', look: LOOK.friend, rec: H.clamp((t - tRec) / 0.4), mood: 'happy', glitch: g, recLabel: P.recLabel || 'RECORDED' },
              { name: P.you || 'You', look: LOOK.victim, mood: t > tGl ? 'worried' : 'happy', live: true, glitch: g * 0.6 }],
    });
    ctx.restore();
  }
  // glitch popup + fix button
  const kg = K.popIn(t, tGl, 0.35);
  if (kg > 0 && t < tMal + 0.6) {
    ctx.save(); ctx.translate(487, 650); const s = Math.min(1.05, kg); ctx.scale(s, s);
    H.roundRect(ctx, -230, -70, 460, 140, 20); ctx.fillStyle = 'rgba(245,246,252,0.97)'; ctx.fill();
    K.drawWarning(ctx, -170, 30, 0.45, { pulse: t });
    ctx.font = H.font('bold', 32); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(P.glitch || 'Audio problem', -120, -28);
    const press = t > tFix ? H.clamp((t - tFix) / 0.15) * (1 - H.clamp((t - tFix - 0.25) / 0.2)) : 0;
    const bs = 1 - press * 0.08;
    ctx.save(); ctx.translate(10, 30); ctx.scale(bs, bs);
    H.roundRect(ctx, -110, -26, 220, 52, 26); ctx.fillStyle = RED; ctx.fill();
    ctx.font = H.font('ui', 28); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(P.fix || 'Click to fix', 0, 1);
    ctx.restore();
    // cursor gliding to the button
    const cu = H.easeInOutCubic(H.clamp((t - tGl - 0.2) / Math.max(0.3, tFix - tGl - 0.2)));
    cursor(ctx, H.lerp(180, 40, cu), H.lerp(120, 44, cu));
    ctx.restore();
  }
  // bug crawls from the popup into the laptop
  if (t > tMal) {
    const u = H.easeInOutCubic(H.clamp((t - tMal) / 0.8));
    const x = H.lerp(497, vx + 50, u), y = H.lerp(680, deskTop - 40, u);
    bug(ctx, H, x, y, 1.0, t);
    const ks = H.clamp((t - tMal - 0.4) / 0.5);
    if (ks > 0) K.drawStamp(ctx, 470, 870, 0.72, { kind: 'cross', text: P.stamp || 'MALWARE', land: ks });
  }
}

function evidence(ctx, t, info, H, K, P, D, at) {
  const tSeize = at(P.seizedCue, D * 0.12) - 0.2, tCount = at(P.countCue, D * 0.18) - 0.3;
  const tHaul = at(P.haulCue, D * 0.5) - 0.2, tAmt = at(P.amountCue, D * 0.62) - 0.3, tMon = at(P.monthsCue, D * 0.86) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  K.world.office(ctx, { t, time: 'night' });
  fitT(ctx);
  // wall of webcam tiles
  const cols = 9, rows = 4, gx = 138, gy = 478, tw = 76, th = 56, gap = 4;
  const filled = Math.floor(H.clamp((t + 0.3) / Math.max(0.8, tSeize + 0.8)) * cols * rows);
  const flying = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c;
    if (i >= filled) continue;
    const sx = gx + c * (tw + gap), sy = gy + r * (th + gap);
    const seized = H.clamp((t - tSeize - 0.2 - i * 0.06) / 0.3);
    miniTile(ctx, H, K, sx, sy, tw, th, t, i, seized);
    // a copy of each tile flies into the evidence crate, one after another
    const fly = H.clamp((t - tSeize - 0.2 - i * 0.06) / 0.7);
    if (fly > 0 && fly < 1) flying.push([sx, sy, fly, i]);
  }
  flying.forEach(([sx, sy, fly, i]) => {
    const u = H.easeInOutCubic(fly);
    const x = H.lerp(sx, 275 - tw * 0.3, u), y = H.lerp(sy, 900, u) - Math.sin(u * Math.PI) * 50;
    miniTile(ctx, H, K, x, y, tw * (1 - u * 0.4), th * (1 - u * 0.4), t, i);
  });
  // crate
  crate(ctx, H, K, 275, 1040, 1.0, P.crate || 'SEIZED', t);
  const kc = K.popIn(t, tCount, 0.4);
  if (kc > 0) {
    const v = P.count || 900, n = Math.round(v * H.easeOutCubic(H.clamp((t - tCount) / 1.6)));
    pill(ctx, H, K, 275, 840, Math.min(1.05, kc), (P.countPrefix || 'over ') + n.toLocaleString('en-US') + (P.countSuffix || ' videos'), { size: 36, accent: info.accent });
  }
  // haul: coin pile + sack + hooded operator
  if (t > tHaul) {
    const k = H.clamp((t - tHaul) / 0.4);
    ctx.save(); ctx.globalAlpha = k;
    hooded(ctx, H, K, 845, 1040, 0.88, { t });
    ctx.restore();
    coinStream(ctx, H, K, t, tHaul, [790, 760], [620, 1000], 8, 0.75);
    sack(ctx, H, K, 700, 1040, 1.0, t);
    const pileN = Math.floor(H.clamp((t - tHaul) / 3) * 10);
    for (let i = 0; i < pileN; i++) {
      const px = 560 + ((i % 4) - 1.5) * 34 + (Math.floor(i / 4) % 2) * 17, py = 1030 - Math.floor(i / 4) * 22;
      K.drawCoin(ctx, px, py, 0.6, { spin: 0.3 + i, symbol: SYM });
    }
  }
  const ka = K.popIn(t, tAmt, 0.4);
  if (ka > 0) {
    const v = P.value == null ? 100 : +P.value, n = Math.round(v * H.easeOutCubic(H.clamp((t - tAmt) / 1.4)));
    pill(ctx, H, K, 640, 840, Math.min(1.05, ka), (pick(P.prefix, '$') + n + pick(P.unit, 'M') + '+ ' + (P.amountSuffix || '')).trim(), { size: 38, accent: info.accent });
  }
  const km = K.popIn(t, tMon, 0.4);
  if (km > 0) pill(ctx, H, K, 600, 912, Math.min(1.05, km), pick(P.months, 'in N months'), { size: 30 });
}

function bots(ctx, t, info, H, K, P, D, at) {
  const names = P.bots || BOTS;
  const tasks = P.tasks || [];
  const tRep = at(P.reportCue, D * 0.56) - 0.2, tDis = at(P.disabledCue, D * 0.9) - 0.1;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
  K.world.office(ctx, { t, time: 'night' });
  fitT(ctx);
  const feet = 1040;
  // operator slides left once the report arrives
  const slide = H.easeInOutCubic(H.clamp((t - tRep) / 0.6));
  const ox = H.lerp(487, 270, slide);
  hooded(ctx, H, K, ox, feet - 40, 1.0, { t, type: 1 });
  K.drawDesk(ctx, ox, feet, 1.0);
  K.drawLaptop(ctx, ox, feet - 110 + 2, 0.52, { t, screen: 'code', typing: 1, shadow: false });
  // 2x2 chat windows
  const W = 350, Hh = 132;
  const pos = [[135, 475], [500, 475], [135, 619], [500, 619]];
  pos.forEach(([x, y], i) => {
    const task = tasks[i];
    const tc = task ? at(task.cue, D * (0.2 + i * 0.1)) - 0.15 : Infinity;
    const lit = t > tc;
    chatWin(ctx, H, K, x, y, W, Hh, t, { name: names[i], bubbles: 2, typing: true, alpha: Math.min(1, K.popIn(t, i * 0.08, 0.3) || 0), seed: i, glow: lit ? 0.5 : 0, accent: info.accent });
    if (task) {
      const k = K.popIn(t, tc, 0.4);
      if (k > 0) pill(ctx, H, K, x + W / 2 + 40, y + Hh - 8, Math.min(1.05, k), task.text, { size: 28, accent: info.accent });
    }
  });
  // report card slides in from the right
  if (t > tRep) {
    const u = H.easeOutCubic(H.clamp((t - tRep) / 0.5));
    const x = H.lerp(1100, 480, u), y = 785;
    report(ctx, H, K, x, y, 370, 225, { title: P.report || 'Threat report', lines: P.reportLines || [], t, start: tRep + 0.5, accent: info.accent });
    const ks = H.clamp((t - tDis) / 0.5);
    const di = P.disabledOn != null ? P.disabledOn : 0; // which chat window gets the stamp
    if (ks > 0) {
      const [wx, wy] = pos[di];
      H.roundRect(ctx, wx, wy, W, Hh, 16); ctx.fillStyle = H.rgba('#0a0c18', 0.5 * H.clamp(ks * 2)); ctx.fill();
      K.drawStamp(ctx, wx + W / 2, wy + Hh * 0.42, 0.62, { kind: 'cross', text: P.disabled || 'DISABLED', land: ks });
    }
  }
}

function caveat(ctx, t, info, H, K, P, D, at) {
  const banned = P.banned || [{ name: 'Chatbot A', sub: 'Company A' }, { name: 'Chatbot B', sub: 'Company B' }];
  const tBan = at(P.banCue, D * 0.25) - 0.1, tStill = at(P.stillCue, D * 0.62) - 0.2, tMon = at(P.monthCue, D * 0.88) - 0.2;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
  K.world.office(ctx, { t, time: 'night' });
  fitT(ctx);
  banned.forEach((b, i) => {
    const x = 135 + i * 365, y = 472;
    const ban = H.clamp((t - tBan - i * 0.25) / 0.5);
    chatWin(ctx, H, K, x, y, 350, 140, t, { name: b.name, bubbles: 2, typing: ban <= 0, alpha: 1, seed: i, dim: ban > 0.5 ? 0.55 : 0 });
    pill(ctx, H, K, x + 175, y + 192, 1, b.sub, { size: 26 });
    if (ban > 0) K.drawStamp(ctx, x + 250, y + 150, 0.55, { kind: 'cross', text: P.banLabel || 'BANNED', land: ban });
  });
  // operator keeps typing
  const feet = 1040;
  hooded(ctx, H, K, 487, feet - 30, 0.85, { t, type: 1 });
  K.drawDesk(ctx, 487, feet, 1.0);
  K.drawLaptop(ctx, 487, feet - 110 + 2, 0.52, { t, screen: 'code', typing: 1, shadow: false });
  // victims keep lighting up: a row of tiles left and right of the desk
  const spots = [[150, 740], [265, 740], [150, 845], [265, 845], [710, 740], [825, 740], [710, 845], [825, 845]];
  spots.forEach(([x, y], i) => {
    const on = H.clamp((t - tStill - i * 0.22) / 0.3);
    miniTile(ctx, H, K, x - 50, y, 100, 72, t, i + 3, on);
  });
  const kv = K.popIn(t, tStill + 0.2, 0.4);
  if (kv > 0) pill(ctx, H, K, 487, 728, Math.min(1.05, kv), pick(P.still, 'Still finding victims'), { size: 30, color: RED });
  const km = K.popIn(t, tMon, 0.4);
  if (km > 0) pill(ctx, H, K, 487, 784, Math.min(1.05, km), pick(P.month, 'Month'), { size: 30, accent: info.accent });
}

// ---------------------------------------------------------------- props
const LOOK = {
  friend: { skin: 3, hair: 0, hairStyle: 'short', shirt: '#2f5d55' },
  you: { skin: 1, hair: 2, hairStyle: 'long', shirt: '#6a3d5a' },
  victim: { skin: 1, hair: 2, hairStyle: 'long', shirt: 3 },
};

function pill(ctx, H, K, x, y, k, text, o = {}) {
  if (!text || k <= 0) return;
  text = String(text);
  const size = o.size || 28;
  ctx.save(); ctx.font = H.font('ui', size);
  const w = ctx.measureText(text).width + size * 1.4;
  const cx = H.clamp(x, 120 + w / 2, Math.max(120 + w / 2, 860 - w / 2));
  const hgt = size * 1.75;
  ctx.translate(cx, y); ctx.scale(k, k);
  H.roundRect(ctx, -w / 2, -hgt, w, hgt, hgt / 2);
  ctx.fillStyle = o.accent ? o.accent : o.color ? o.color : 'rgba(10,12,22,0.9)'; ctx.fill();
  if (!o.accent && !o.color) { ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.stroke(); }
  ctx.fillStyle = o.accent ? '#141829' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, -hgt / 2 + 1);
  ctx.restore();
}

function chatWin(ctx, H, K, x, y, w, h, t, o = {}) {
  if (o.alpha != null && o.alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  if (o.scale) { ctx.translate(x + w / 2, y + h / 2); ctx.scale(o.scale, o.scale); ctx.translate(-(x + w / 2), -(y + h / 2)); }
  if (o.glow > 0) H.glow(ctx, x + w / 2, y + h / 2, w * 0.7, o.accent || '#c4ff3a', 0.35 * o.glow);
  H.roundRect(ctx, x, y, w, h, 16); ctx.fillStyle = '#eef1f8'; ctx.fill();
  if (o.glow > 0) { ctx.lineWidth = 4; ctx.strokeStyle = o.accent || '#c4ff3a'; ctx.stroke(); }
  // title bar
  const tb = o.small ? 34 : 40;
  ctx.save(); H.roundRect(ctx, x, y, w, h, 16); ctx.clip();
  ctx.fillStyle = '#2b3255'; ctx.fillRect(x, y, w, tb); ctx.restore();
  ctx.font = H.font('ui', o.small ? 22 : 26); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.beginPath(); ctx.arc(x + 18, y + tb / 2, 6, 0, Math.PI * 2); ctx.fillStyle = '#7ee0a0'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.fillText(H.fitText ? o.name : o.name, x + 32, y + tb / 2 + 1);
  // bubbles
  const n = Math.max(1, Math.min(3, o.bubbles || 2));
  const bh = o.small ? 18 : 22, gap = o.small ? 8 : 10;
  let by = y + tb + 10;
  for (let i = 0; i < n && by + bh < y + h - 8; i++) {
    const right = (i + (o.seed || 0)) % 2 === 0;
    const bw = w * (0.45 + 0.25 * H.hash(i, o.seed || 0));
    const bx = right ? x + w - 12 - bw : x + 12;
    H.roundRect(ctx, bx, by, bw, bh, bh / 2); ctx.fillStyle = right ? '#8fa2e8' : '#cdd3e6'; ctx.fill();
    by += bh + gap;
  }
  if (o.typing && by + bh < y + h - 4) {
    for (let d = 0; d < 3; d++) {
      const a = 0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - d * 0.8));
      ctx.beginPath(); ctx.arc(x + 26 + d * 16, by + bh / 2, 5, 0, Math.PI * 2); ctx.fillStyle = H.rgba('#5a6488', a); ctx.fill();
    }
  }
  if (o.dim > 0) { H.roundRect(ctx, x, y, w, h, 16); ctx.fillStyle = H.rgba('#0a0c18', o.dim); ctx.fill(); }
  ctx.restore();
}

function callWin(ctx, H, K, x, y, w, h, t, o = {}) {
  H.roundRect(ctx, x, y, w, h, 20); ctx.fillStyle = '#1c2033'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(x + 3, y + 3, w - 6, 40);
  ctx.beginPath(); ctx.arc(x + 26, y + 23, 8, 0, Math.PI * 2); ctx.fillStyle = H.rgba(RED, 0.6 + 0.4 * Math.sin(t * 5)); ctx.fill();
  ctx.font = H.font('ui', 24); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(o.title || 'Video call', x + 44, y + 24);
  const tiles = o.tiles || [];
  const tw = (w - 30) / tiles.length;
  tiles.forEach((tl, i) => {
    const T = { x: x + 10 + i * (tw + 10), y: y + 52, w: tw - 10 + (i === tiles.length - 1 ? 0 : 0), h: h - 62 };
    tile(ctx, H, K, T, Object.assign({ t, pose: 'stand', mood: tl.mood || 'happy', talk: i === 0 ? 0.4 + 0.4 * Math.abs(Math.sin(t * 3)) : 0, seed: 11 + i }, tl.look), tl.glitch || 0, t);
    // recorded loop: film-strip edges + badge
    if (tl.rec > 0) {
      ctx.save(); ctx.globalAlpha = tl.rec;
      ctx.fillStyle = 'rgba(8,10,20,0.85)';
      ctx.fillRect(T.x, T.y, 22, T.h); ctx.fillRect(T.x + T.w - 22, T.y, 22, T.h);
      ctx.fillStyle = '#e9ecf5';
      for (let k = 0; k < 7; k++) { const yy = T.y + 8 + ((k * 30 + t * 40) % (T.h - 16)); ctx.fillRect(T.x + 6, yy, 10, 12); ctx.fillRect(T.x + T.w - 16, yy, 10, 12); }
      const lbl = tl.recLabel || 'RECORDED';
      ctx.font = H.font('display', 26); const bw = ctx.measureText(lbl).width + 56;
      const bx = T.x + T.w / 2 - bw / 2, by = T.y + 10;
      H.roundRect(ctx, bx, by, bw, 40, 10); ctx.fillStyle = RED; ctx.fill();
      // loop arrow
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx + 22, by + 20, 9, 0.4, Math.PI * 1.8); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(lbl, bx + 40, by + 21);
      ctx.restore();
    }
    if (tl.live) { ctx.beginPath(); ctx.arc(T.x + T.w - 22, T.y + 22, 8, 0, Math.PI * 2); ctx.fillStyle = '#7ee0a0'; ctx.fill(); }
    ctx.font = H.font('ui', 24);
    const nw = ctx.measureText(tl.name).width + 24;
    // name tags sit on the outer corners (the middle stays free for a pill between the tiles)
    const nx = i > 0 && i === tiles.length - 1 ? T.x + T.w - 30 - nw : T.x + 30;
    H.roundRect(ctx, nx, T.y + T.h - 42, nw, 34, 8); ctx.fillStyle = 'rgba(8,10,20,0.8)'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(tl.name, nx + 12, T.y + T.h - 24);
  });
}

// Video tile with a head-and-shoulders cartoon; g (0..1) adds a digital glitch (from deepfake-wire.js).
function tile(ctx, H, K, T, person, g, t) {
  ctx.save(); H.roundRect(ctx, T.x, T.y, T.w, T.h, 10); ctx.clip();
  const bg = ctx.createLinearGradient(T.x, T.y, T.x, T.y + T.h); bg.addColorStop(0, '#33406e'); bg.addColorStop(1, '#1b2140');
  ctx.fillStyle = bg; ctx.fillRect(T.x, T.y, T.w, T.h);
  const s = T.h / 150, cx = T.x + T.w / 2, feet = T.y + T.h * 0.46 + 212 * s;
  if (g <= 0) K.drawPerson(ctx, cx, feet, s, person);
  else {
    const n = 6, sh = T.h / n;
    for (let i = 0; i < n; i++) {
      const dx = (H.hash(i, Math.floor(t * 16)) - 0.5) * 60 * g;
      ctx.save(); ctx.beginPath(); ctx.rect(T.x, T.y + i * sh, T.w, sh + 1); ctx.clip();
      K.drawPerson(ctx, cx + dx, feet, s, person);
      ctx.restore();
    }
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const y = T.y + H.hash(i, Math.floor(t * 12) + 5) * T.h, hh = 5 + 14 * H.hash(i, 8);
      ctx.fillStyle = i % 2 ? 'rgba(255,60,90,0.4)' : 'rgba(60,200,255,0.4)';
      ctx.fillRect(T.x, y, T.w, hh * g);
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}

function miniTile(ctx, H, K, x, y, w, h, t, i, on = 1) {
  ctx.save();
  H.roundRect(ctx, x, y, w, h, 6); ctx.fillStyle = '#202744'; ctx.fill();
  ctx.save(); ctx.clip();
  const s = h / 150;
  K.drawPerson(ctx, x + w / 2, y + h * 0.46 + 212 * s, s, { t, pose: 'stand', mood: 'neutral', skin: i % 5, hair: (i * 3) % 5, hairStyle: ['short', 'long', 'bun', 'curly', 'none'][i % 5], shirt: i % 5, seed: i, shadow: false });
  ctx.restore();
  if (on > 0) { ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(RED, on); H.roundRect(ctx, x, y, w, h, 6); ctx.stroke(); ctx.beginPath(); ctx.arc(x + w - 9, y + 9, 5, 0, Math.PI * 2); ctx.fillStyle = H.rgba(RED, on * (0.6 + 0.4 * Math.sin(t * 6 + i))); ctx.fill(); }
  ctx.restore();
}

function wire(ctx, H, x0, y0, x1, y1, t, acc, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a * 0.8;
  ctx.setLineDash([8, 10]); ctx.lineDashOffset = -t * 40; ctx.lineWidth = 3; ctx.strokeStyle = H.rgba(acc, 0.7);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 30, x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  const u = (t * 0.8) % 1, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 30;
  const px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1;
  ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fillStyle = acc; ctx.fill();
  ctx.restore();
}

function coinStream(ctx, H, K, t, t0, from, to, n, life) {
  if (t < t0) return;
  for (let i = 0; i < n; i++) {
    const st = t0 + i * (life / n) * 1.3;
    if (t < st) continue;
    const u = ((t - st) / life) % 1;
    const x = H.lerp(from[0], to[0], u) + Math.sin(i * 2.1) * 20 * Math.sin(u * Math.PI);
    const y = H.lerp(from[1], to[1], u * u);
    K.drawCoin(ctx, x, y, 0.55, { spin: t * 6 + i, symbol: SYM });
  }
}

function sack(ctx, H, K, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 130);
  ctx.beginPath(); ctx.moveTo(-50, -10); ctx.quadraticCurveTo(-70, -90, -26, -118); ctx.lineTo(26, -118); ctx.quadraticCurveTo(70, -90, 50, -10); ctx.quadraticCurveTo(0, 6, -50, -10); ctx.closePath();
  ctx.fillStyle = '#b08a55'; ctx.fill();
  ctx.fillStyle = '#8f6c3e'; ctx.fillRect(-30, -126, 60, 12);
  ctx.font = H.font('display', 44); ctx.fillStyle = '#5b4222'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(SYM, 0, -58);
  ctx.restore();
}

function newspaper(ctx, H, K, x, y, w, h, o) {
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-0.04); ctx.translate(-(x + w / 2), -(y + h / 2));
  H.roundRect(ctx, x, y, w, h, 8); ctx.fillStyle = '#f3efe4'; ctx.fill();
  ctx.font = H.font('bold', 26); ctx.fillStyle = '#1b1b1b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(o.name, x + w / 2, y + 34);
  ctx.fillStyle = '#1b1b1b'; ctx.fillRect(x + 20, y + 56, w - 40, 3);
  ctx.font = H.font('display', 40); ctx.fillText(o.head, x + w / 2, y + 100);
  ctx.fillStyle = 'rgba(30,30,30,0.28)';
  for (let i = 0; i < 6; i++) { ctx.fillRect(x + 24, y + 136 + i * 24, (w - 48) * 0.47, 10); ctx.fillRect(x + w / 2 + 6, y + 136 + i * 24, (w - 48) * (i === 5 ? 0.3 : 0.47), 10); }
  ctx.restore();
}

function logPanel(ctx, H, K, x, y, w, h, t, o) {
  H.roundRect(ctx, x, y, w, h, 14); ctx.fillStyle = '#0d1122'; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(120,200,255,0.35)'; ctx.stroke();
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#9fe6ff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(o.title, x + 18, y + 26);
  ctx.save(); ctx.beginPath(); ctx.rect(x + 10, y + 50, w - 20, h - 60); ctx.clip();
  const off = (t * 40) % 26;
  for (let i = 0; i < 12; i++) {
    const yy = y + 60 + i * 26 - off;
    const lw = (w - 60) * (0.35 + 0.6 * H.hash(i + Math.floor(t * 40 / 26), 2));
    ctx.fillStyle = H.rgba('#7ee0a0', 0.55); ctx.fillRect(x + 20, yy, 36, 10);
    ctx.fillStyle = 'rgba(200,220,255,0.4)'; ctx.fillRect(x + 64, yy, lw - 44, 10);
  }
  ctx.restore();
}

function invite(ctx, H, K, x, y, a, text) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  ctx.font = H.font('ui', 24); const w = ctx.measureText(text).width + 70;
  H.roundRect(ctx, -w / 2, -28, w, 56, 14); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  // camera icon
  H.roundRect(ctx, -w / 2 + 14, -10, 24, 20, 4); ctx.fillStyle = '#5b6aa8'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w / 2 + 38, -2); ctx.lineTo(-w / 2 + 48, -8); ctx.lineTo(-w / 2 + 48, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(text, -w / 2 + 56, 1);
  ctx.restore();
}

function cursor(ctx, x, y) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.lineTo(9, 26); ctx.lineTo(16, 40); ctx.lineTo(22, 37); ctx.lineTo(15, 23); ctx.lineTo(26, 23); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#141829'; ctx.stroke();
  ctx.restore();
}

function bug(ctx, H, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#2a0f12'; ctx.lineWidth = 4;
  for (let i = -1; i <= 1; i++) for (const side of [-1, 1]) {
    const w = Math.sin(t * 20 + i + side) * 4;
    ctx.beginPath(); ctx.moveTo(side * 14, i * 10); ctx.lineTo(side * 30, i * 12 + w); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(0, 0, 18, 24, 0, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -24, 11, 0, Math.PI * 2); ctx.fillStyle = '#7a1e22'; ctx.fill();
  ctx.fillStyle = '#ffe14a'; ctx.beginPath(); ctx.arc(-4, -26, 2.5, 0, Math.PI * 2); ctx.arc(4, -26, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function crate(ctx, H, K, x, y, s, label, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  K.shadow(ctx, 0, 0, 260);
  H.roundRect(ctx, -120, -150, 240, 150, 10); ctx.fillStyle = '#8a6a44'; ctx.fill();
  ctx.fillStyle = '#6f5333'; for (let i = 0; i < 3; i++) ctx.fillRect(-120, -140 + i * 48, 240, 8);
  H.roundRect(ctx, -126, -164, 252, 22, 6); ctx.fillStyle = '#9c7a50'; ctx.fill();
  ctx.save(); ctx.rotate(-0.06);
  H.roundRect(ctx, -92, -106, 184, 52, 8); ctx.fillStyle = '#f3efe4'; ctx.fill();
  ctx.font = H.font('display', 30); ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -79);
  ctx.restore();
  ctx.restore();
}

function report(ctx, H, K, x, y, w, h, o) {
  ctx.save();
  H.roundRect(ctx, x, y, w, h, 16); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  H.roundRect(ctx, x, y, w, 50, 16); ctx.fillStyle = '#2b3255'; ctx.fill(); ctx.fillRect(x, y + 30, w, 20);
  ctx.font = H.font('ui', 24); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(o.title, x + 20, y + 26);
  (o.lines || []).forEach((ln, i) => {
    const k = H.clamp((o.t - o.start - (ln.at != null ? ln.at : i * 0.6)) / 0.3);
    if (k <= 0) return;
    ctx.globalAlpha = k;
    const lines = H.wrap(ctx, ln.text || String(ln), 'bold', 26, w - 36);
    lines.forEach((l, j) => { ctx.font = H.font('bold', 26); ctx.fillStyle = '#141829'; ctx.fillText(l, x + 20, y + 84 + i * 72 + j * 32); });
    ctx.globalAlpha = 1;
  });
  ctx.restore();
}

// Faceless hooded figure (adapted from file-room.js), anchored bottom-centre, ~120x262 at s = 1.
// o.type > 0 lifts both arms forward to a keyboard.
function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0;
  const bob = o.walk ? -Math.abs(Math.sin(t * 8)) * 6 : Math.sin(t * 1.5) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  K.shadow(ctx, 0, 0, 110);
  const cloak = '#343a5a', cloakS = '#252a44';
  for (const side of [-1, 1]) {
    const sw = o.walk ? Math.sin(t * 8 + (side > 0 ? Math.PI : 0)) * 8 : 0;
    ctx.save(); ctx.translate(side * 14 + sw, -70 + bob);
    H.roundRect(ctx, -9, 0, 18, 66, 8); ctx.fillStyle = '#14162a'; ctx.fill();
    H.roundRect(ctx, -12, 58, 30, 14, 7); ctx.fillStyle = '#0c0d18'; ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, bob);
  ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.lineTo(54, -62); ctx.quadraticCurveTo(58, -110, 34, -178); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = cloakS; ctx.fillRect(18, -190, 60, 140); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  if (o.type > 0) {
    for (const side of [-1, 1]) {
      const ty = Math.sin(t * 22 + side) * 3;
      ctx.save(); ctx.translate(side * 30, -150);
      H.roundRect(ctx, side > 0 ? -6 : -38, -2 + ty, 44, 20, 10); ctx.fillStyle = cloakS; ctx.fill();
      ctx.beginPath(); ctx.arc(side * 26, 8 + ty, 10, 0, Math.PI * 2); ctx.fillStyle = '#14162a'; ctx.fill();
      ctx.restore();
    }
  }
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}
