// Scene "recorder-breach" (full frame, one beat per mode; first used 2027-01-02, the AI voice-recorder cloud breach).
// A notetaking gadget's cloud storage reached by an intruder, as a cartoon: a GENERIC upright voice recorder (dark
// slab, little screen with a waveform, red REC dot, mic grille; no logo, no real product shape) on a meeting desk, a
// cartoon cloud labelled in plain text, file cards of three kinds (recording = waveform, transcript = lines,
// AI summary = sparkle + bullets) and a faceless hooded figure (generic, never a real person). Metaphor only.
// Fits: recorder / notetaker / voice-app breaches, cloud-storage incidents, "people you recorded are in it too".
// modes (params.mode); cue params are narration words ("word#n" = the (n+1)th time) or scene seconds; without them
// fractions of the beat:
//   hook      cold open: cards already stream out of the cloud into the hooded figure's sack at frame 0, alarm tint,
//             a person by the desk looks up shocked, `stamp` (ACCESSED) lands on the cloud by ~0.7 s. params: cloud, stamp
//   story     office meeting: two people talk, sound rings flow into the recorder; `org` + `device` pill (orgCue);
//             a notes card rises up a dashed line into the cloud (notesCue); `date` pill (dateCue); the cloud flashes
//             red, a hooded figure peeks out from behind it + `alert` pill (alertCue). params: org, device, cloud, date, alert
//   data      big cloud; `files` [3] fly out one by one on `fileCues` and light red, label pills; `subset` pill
//             (subsetCue); cards dim under a big "?" + `count` pill (countCue).
//   notice    cloud (left): padlock snaps on (shutCue) + `shut` pill, a beacon + `police` pill (policeCue); a file card
//             with "?" + `which` pill (whichCue); right: an envelope flies to a phone, `mail` notification (mailCue);
//             a `free` ticket pops (freeCue).
//   bystander meeting desk: the `owner` (left) and two other people all talk into the recorder; on youCue the other two
//             light up + `other` pill; on wordsCue their speech cards fly into the recorder; on helpCue an envelope
//             reaches only the owner (`mail`, check) and a red `noMail` pill lands over the others; `by` pill (byCue).
const RED = '#ff5a52';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  ctx.save();
  if (mode === 'hook') hook(ctx, t, info, H, K, P, D);
  else if (mode === 'story') story(ctx, t, info, H, K, P, D, at);
  else if (mode === 'data') data(ctx, t, info, H, K, P, D, at);
  else if (mode === 'notice') notice(ctx, t, info, H, K, P, D, at);
  else bystander(ctx, t, info, H, K, P, D, at);
  ctx.restore();
}

// ---------------------------------------------------------------- modes
function hook(ctx, t, info, H, K, P, D) {
  const ACC = info.accent;
  const tStamp = Math.min(0.7, D * 0.25);
  K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 740 }, { t: D, zoom: 1.07, x: 487, y: 730 }]);
  if (t > tStamp + 0.2) K.cameraShake(ctx, t, tStamp + 0.25, 0.35, 8);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: true, picture: false, plant: true });
  const alarm = 0.5 + 0.5 * Math.sin(t * 9);
  ctx.save(); ctx.globalAlpha = 0.06 + 0.07 * alarm; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  // upload link recorder -> cloud
  const CX = 440, CY = 560, CW = 430;
  dashLink(ctx, H, 330, 760, CX - 40, CY + 80, t, ACC, 0.55);
  cloud(ctx, H, CX, CY, CW, { label: P.cloud || 'Cloud storage', hot: 0.6 + 0.4 * alarm, crack: 1 });
  // desk + recorder + a shocked person
  K.drawDesk(ctx, 330, 1035, 1.05);
  recorder(ctx, H, 330, 918, 1.05, { t, acc: ACC, rings: 1 });
  K.drawPerson(ctx, 180, 1040, 1.3, { t, pose: 'shrug', mood: 'shocked', look: 0.6, skin: 1, hair: 2, hairStyle: 'long', shirt: 2, seed: 3 });
  // hooded figure (flipped: sack faces left) catches the stream of cards
  const hx = 790;
  hooded(ctx, H, K, hx, 1035, 1.15, { t, sack: true, flip: true });
  const sx = hx - 102, sy = 1035 - 142 * 1.15;
  for (let i = 0; i < 12; i++) {
    const born = -1.3 + i * 0.27, age = ((t - born) % 3.24 + 3.24) % 3.24;
    const u = H.clamp(age / 1.3); if (u >= 1) continue;
    const e = H.easeInOutCubic(u);
    const x = H.lerp(CX + 90, sx, e), y = H.lerp(CY + 30, sy, e) - Math.sin(u * Math.PI) * (110 + 50 * H.hash(i, 3));
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 4, u * 6);
    fileCard(ctx, H, x, y, 0.85 - 0.3 * u, i % 3, ACC, { hot: 1, tilt: (u - 0.5) * 0.6 }); ctx.restore();
  }
  K.drawStamp(ctx, CX + 140, CY + 75, 0.72, { kind: 'cross', text: P.stamp || 'ACCESSED', land: (t - tStamp) / 0.5 });
}

function story(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tOrg = at(P.orgCue, D * 0.12) - 0.15, tNotes = at(P.notesCue, D * 0.35) - 0.2;
  const tDate = at(P.dateCue, D * 0.5) - 0.2, tAlert = at(P.alertCue, D * 0.72) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: tAlert, zoom: 1.02, x: 487, y: 720 }, { t: D, zoom: 1.05, x: 500, y: 700 }]);
  K.world.office(ctx, { t, time: 'dusk' });
  const hot = t > tAlert ? 0.5 + 0.5 * Math.sin((t - tAlert) * 8) : 0;
  if (t > tAlert) { ctx.save(); ctx.globalAlpha = 0.05 + 0.05 * hot; ctx.fillStyle = RED; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); }
  // cloud appears with the notes
  const CX = 580, CY = 545, CW = 380;
  const cp = K.popIn(t, tNotes - 0.4, 0.5);
  // hooded figure peeking from behind the cloud (drawn first so the cloud covers its body)
  if (t > tAlert) {
    const k = H.easeOutCubic(H.clamp((t - tAlert) / 0.8));
    ctx.save(); ctx.globalAlpha = 0.95;
    hooded(ctx, H, K, CX + 185 + 30 * (1 - k), CY + 190 - 60 * k, 0.62, { t, flip: true });
    ctx.restore();
  }
  if (cp > 0) {
    ctx.save(); ctx.translate(CX, CY); ctx.scale(cp, cp); ctx.translate(-CX, -CY);
    cloud(ctx, H, CX, CY, CW, { label: P.cloud || 'Cloud storage', hot: t > tAlert ? hot : 0 });
    ctx.restore();
  }
  if (t > tAlert) K.drawWarning(ctx, CX - CW * 0.42, CY - 30, 0.42 * K.popIn(t, tAlert + 0.1, 0.35), { pulse: hot, shadow: false });
  // meeting desk, recorder, two talkers
  const DX = 487, DY = 1035;
  K.drawDesk(ctx, DX, DY, 1.25);
  const talkA = 0.5 + 0.5 * Math.sin(t * 1.3), talkB = 1 - talkA;
  K.drawPerson(ctx, 215, 1040, 1.35, { t, pose: 'stand', mood: t > tAlert ? 'worried' : 'happy', talk: talkA * 0.8, look: 0.5, skin: 0, hair: 1, hairStyle: 'short', shirt: 0, seed: 11 });
  K.drawPerson(ctx, 765, 1040, 1.35, { t, pose: t > tAlert ? 'shrug' : 'stand', mood: t > tAlert ? 'worried' : 'happy', talk: talkB * 0.8, look: -0.5, flip: true, skin: 3, hair: 0, hairStyle: 'bun', shirt: 3, seed: 12 });
  const RY = DY - 137;
  // sound rings from the talkers towards the recorder
  [[290, talkA], [690, talkB]].forEach(([x0, a], side) => {
    for (let j = 0; j < 3; j++) {
      const u = ((t * 0.9 + j / 3 + side * 0.5) % 1);
      const x = H.lerp(x0, DX + (side ? 50 : -50), u), y = H.lerp(790, RY - 90, u);
      ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * (0.4 + 0.6 * a); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(x, y, 16 + 8 * u, side ? Math.PI * 0.6 : -Math.PI * 0.4, side ? Math.PI * 1.4 : Math.PI * 0.4); ctx.stroke(); ctx.restore();
    }
  });
  recorder(ctx, H, DX, RY, 1.0, { t, acc: ACC });
  // notes card rises from the recorder into the cloud (loops gently)
  if (t > tNotes) {
    dashLink(ctx, H, DX, RY - 160, CX - 60, CY + 70, t, ACC, 0.7 * K.fadeIn(t, tNotes, 0.4));
    for (let j = 0; j < 2; j++) {
      const age = t - tNotes - j * 1.2; if (age < 0) continue;
      const u = (age % 2.4) / 2.4, e = H.easeInOutCubic(u);
      const x = H.lerp(DX, CX - 60, e), y = H.lerp(RY - 190, CY + 60, e);
      ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 4, u * 8); fileCard(ctx, H, x, y, 0.8, (j + Math.floor(age / 2.4)) % 3, ACC, {}); ctx.restore();
    }
  }
  // pills
  const op = K.popIn(t, tOrg, 0.4) * (1 - K.fadeIn(t, tAlert - 0.2, 0.3));
  if (op > 0) K.drawLabel(ctx, DX, 712, op, { text: `${P.org || 'Company'} · ${P.device || 'AI voice recorder'}`, size: 28 });
  const dp = K.popIn(t, tDate, 0.4);
  if (dp > 0) K.drawLabel(ctx, 245, 470, dp, { text: P.date || 'Date', size: 30, dot: true, accent: true });
  const ap = K.popIn(t, tAlert + 0.2, 0.4);
  if (ap > 0) K.drawLabel(ctx, DX, 712, ap, { text: P.alert || 'Unauthorized activity', size: 30 });
}

function data(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const F = P.files || ['Recordings', 'Transcripts', 'AI summaries'];
  const cues = P.fileCues || [];
  const tF = F.map((_, i) => at(cues[i], D * (0.18 + i * 0.12)) - 0.25);
  const tSub = at(P.subsetCue, D * 0.6) - 0.3, tCount = at(P.countCue, D * 0.78) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: tCount, zoom: 1.03, x: 487, y: 730 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
  K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false });
  const CX = 487, CY = 585, CW = 470;
  const dim = H.smooth((t - tCount) / 0.5);
  // red scan beam sweeping across the cloud once the first file is out
  if (t > tF[0]) {
    const sw = CX + 220 * Math.sin((t - tF[0]) * 1.6);
    ctx.save(); ctx.globalAlpha = 0.18 * (1 - dim); ctx.fillStyle = RED; ctx.fillRect(sw - 30, CY - 80, 60, 170); ctx.restore();
  }
  cloud(ctx, H, CX, CY, CW, { label: P.cloud || 'Cloud storage', hot: t > tF[0] ? 0.35 * (1 - dim) : 0 });
  const xs = [225, 487, 749];
  F.forEach((name, i) => {
    if (t < tF[i]) return;
    const u = H.clamp((t - tF[i]) / 0.7), e = H.easeOutBack ? H.easeOutBack(u) : H.easeOutCubic(u);
    const x = H.lerp(CX, xs[i], H.easeOutCubic(u)), y = H.lerp(CY, 800, e);
    const pulse = 0.5 + 0.5 * Math.sin((t - tF[i]) * 5);
    ctx.save(); ctx.globalAlpha = 1 - 0.6 * dim;
    K.glow(ctx, x, y, 130, RED, (0.15 + 0.15 * pulse) * (1 - dim));
    fileCard(ctx, H, x, y, 1.55, i, ACC, { hot: 1 - dim });
    ctx.restore();
    const lp = K.popIn(t, tF[i] + 0.3, 0.35);
    if (lp > 0) { ctx.save(); ctx.globalAlpha = 1 - 0.5 * dim; K.drawLabel(ctx, xs[i], 925, lp, { text: name, size: 26 }); ctx.restore(); }
  });
  const sp = K.popIn(t, tSub, 0.4);
  if (sp > 0) K.drawLabel(ctx, CX, 688, sp, { text: P.subset || 'A subset of customers', size: 28, accent: true });
  if (t > tCount) {
    const qp = K.popIn(t, tCount, 0.5), wob = Math.sin((t - tCount) * 3) * 0.06;
    ctx.save(); ctx.translate(CX, 805); ctx.rotate(wob); ctx.scale(qp, qp);
    ctx.font = H.font('display', 210); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(6,7,14,0.9)'; ctx.strokeText('?', 0, 0); ctx.fillStyle = ACC; ctx.fillText('?', 0, 0);
    ctx.restore();
    const cp = K.popIn(t, tCount + 0.25, 0.4);
    if (cp > 0) K.drawLabel(ctx, CX, 1000, cp, { text: P.count || 'How many? Not disclosed', size: 30 });
  }
}

function notice(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tMail = at(P.mailCue, D * 0.1) - 0.3, tShut = at(P.shutCue, D * 0.2) - 0.2, tPol = at(P.policeCue, D * 0.33) - 0.2;
  const tWhich = at(P.whichCue, D * 0.55) - 0.3, tFree = at(P.freeCue, D * 0.8) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
  K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
  // cloud (left) with a padlock + beacon
  const CX = 290, CY = 535, CW = 360;
  const locked = H.clamp((t - tShut) / 0.4);
  cloud(ctx, H, CX, CY, CW, { label: P.cloud || 'Cloud storage', hot: t < tShut ? 0.25 : 0 });
  if (t > tPol) {
    const bl = 0.5 + 0.5 * Math.sin((t - tPol) * 7), bp = K.popIn(t, tPol, 0.35);
    const bx = CX + 120, by = CY - 70;
    ctx.save(); ctx.translate(bx, by); ctx.scale(bp, bp);
    H.roundRect(ctx, -26, -6, 52, 16, 5); ctx.fillStyle = '#2b3050'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -6, 20, Math.PI, 0); ctx.fillStyle = H.mixHex('#3a6bd9', '#8fb4ff', bl); ctx.fill();
    ctx.restore();
    K.glow(ctx, bx, by - 8, 90, '#5d8cff', 0.25 * bl * bp);
  }
  if (t > tShut - 0.1) {
    const drop = H.easeOutCubic(H.clamp((t - tShut + 0.1) / 0.35));
    K.drawLock(ctx, CX + 150, CY + 110 - 60 * (1 - drop), 0.7, { open: 1 - locked });
  }
  const shp = K.popIn(t, tShut + 0.3, 0.4);
  if (shp > 0) K.drawLabel(ctx, CX, 700, shp, { text: P.shut || 'Access shut down', size: 27, accent: true });
  const plp = K.popIn(t, tPol + 0.2, 0.4);
  if (plp > 0) K.drawLabel(ctx, CX, 770, plp, { text: P.police || 'Law enforcement told', size: 27 });
  // which files: a card with a "?"
  if (t > tWhich) {
    const wp = K.popIn(t, tWhich, 0.45);
    ctx.save(); ctx.translate(CX, 880); ctx.scale(wp, wp); ctx.translate(-CX, -880);
    fileCard(ctx, H, CX - 40, 885, 1.2, 0, ACC, { tilt: -0.08 });
    fileCard(ctx, H, CX + 40, 880, 1.2, 1, ACC, { tilt: 0.08 });
    const bob = Math.sin((t - tWhich) * 3) * 4;
    ctx.font = H.font('display', 90); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(6,7,14,0.9)'; ctx.strokeText('?', CX, 880 + bob); ctx.fillStyle = ACC; ctx.fillText('?', CX, 880 + bob);
    ctx.restore();
    const lp = K.popIn(t, tWhich + 0.3, 0.4);
    if (lp > 0) K.drawLabel(ctx, CX, 1000, lp, { text: P.which || 'Which files? Not listed yet', size: 26 });
  }
  // right: a phone gets the email
  const PX = 715, PY = 1010, PS = 1.2;
  K.drawPhone(ctx, PX, PY, PS, { t, screen: 'blank' });
  if (t > tMail - 0.9 && t < tMail + 0.1) {
    const u = H.easeInOutCubic(H.clamp((t - tMail + 0.9) / 0.9));
    const x = H.lerp(CX + 150, PX, u), y = H.lerp(CY + 40, PY - 170, u) - Math.sin(u * Math.PI) * 120;
    envelope(ctx, H, x, y, 1.0, 0, ACC);
  }
  const np = K.popIn(t, tMail, 0.4);
  if (np > 0) {
    const ny = PY - 330;
    ctx.save(); ctx.translate(PX, ny); ctx.scale(np, np);
    H.roundRect(ctx, -135, -46, 270, 92, 20); ctx.fillStyle = '#ffffff'; ctx.fill();
    envelope(ctx, H, -92, 0, 0.55, 0, ACC);
    ctx.font = H.font('bold', 24); ctx.fillStyle = '#141829'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const txt = P.mail || 'Email'; const ft = H.fitText(ctx, txt, 'bold', 24, 16, 170); ctx.font = ft.font; ctx.fillText(txt, -56, -10);
    ctx.font = H.font('body', 20); ctx.fillStyle = '#5a6380'; ctx.fillText('Security notice', -56, 18);
    ctx.restore();
    const ring = (t - tMail) % 1.4;
    if (ring < 0.6) { ctx.strokeStyle = H.rgba(ACC, 1 - ring / 0.6); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(PX, ny, 150 + ring * 70, -0.5, 0.5); ctx.stroke(); ctx.beginPath(); ctx.arc(PX, ny, 150 + ring * 70, Math.PI - 0.5, Math.PI + 0.5); ctx.stroke(); }
  }
  // the 90-days ticket
  if (t > tFree) {
    const fp = K.popIn(t, tFree, 0.5), sw = Math.sin((t - tFree) * 2.2) * 0.05;
    ctx.save(); ctx.translate(PX, 500); ctx.rotate(-0.06 + sw); ctx.scale(fp, fp);
    ticket(ctx, H, 0, 0, P.free || '90 days free', ACC);
    ctx.restore();
  }
}

function bystander(ctx, t, info, H, K, P, D, at) {
  const ACC = info.accent;
  const tYou = at(P.youCue, D * 0.2) - 0.2, tWords = at(P.wordsCue, D * 0.4) - 0.2;
  const tHelp = at(P.helpCue, D * 0.72) - 0.3, tBy = at(P.byCue, D * 0.62) - 0.3;
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 740 }, { t: D, zoom: 1.04, x: 495, y: 740 }]);
  K.world.office(ctx, { t, time: 'night' });
  const DX = 420, DY = 1035, RY = DY - 121;
  K.drawDesk(ctx, DX, DY, 1.1);
  const lit = H.clamp((t - tYou) / 0.4);
  const people = [
    { x: 170, flip: false, skin: 1, hair: 2, hairStyle: 'long', shirt: 2, seed: 21, owner: true },
    { x: 640, flip: true, skin: 4, hair: 0, hairStyle: 'short', shirt: 1, seed: 22 },
    { x: 805, flip: true, skin: 2, hair: 3, hairStyle: 'curly', shirt: 4, seed: 23 },
  ];
  people.forEach((p, i) => {
    if (!p.owner && lit > 0) K.glow(ctx, p.x, 880, 150, ACC, 0.22 * lit);
    const talk = 0.5 + 0.5 * Math.sin(t * 1.7 + i * 2.1);
    const got = p.owner && t > tHelp;
    K.drawPerson(ctx, p.x, 1040, 1.25, { t, pose: got ? 'phone' : 'stand', talk: t < tHelp ? talk * 0.7 : 0,
      mood: !p.owner && t > tHelp ? 'worried' : 'neutral', look: p.owner ? 0.6 : -0.6, flip: p.flip, skin: p.skin, hair: p.hair, hairStyle: p.hairStyle, shirt: p.shirt, seed: p.seed });
    // sound rings into the recorder
    if (t < tHelp + 0.5) for (let j = 0; j < 2; j++) {
      const u = ((t * 0.8 + j / 2 + i * 0.33) % 1);
      const x0 = p.x + (p.owner ? 50 : -50), x = H.lerp(x0, DX + (p.x < DX ? -40 : 40), u), y = H.lerp(800, RY - 90, u);
      ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.6 * (1 - H.clamp((t - tHelp) / 0.5)); ctx.strokeStyle = ACC; ctx.lineWidth = 5; ctx.lineCap = 'round';
      const a0 = p.x < DX ? -0.4 : 0.6;
      ctx.beginPath(); ctx.arc(x, y, 14 + 8 * u, Math.PI * a0, Math.PI * (a0 + 0.8)); ctx.stroke(); ctx.restore();
    }
  });
  recorder(ctx, H, DX, RY, 0.95, { t, acc: ACC });
  // speech cards from the two others fly into the recorder
  if (t > tWords) {
    [people[1], people[2]].forEach((p, i) => {
      for (let j = 0; j < 2; j++) {
        const age = t - tWords - i * 0.35 - j * 1.0; if (age < 0) continue;
        const u = (age % 2.0) / 2.0, e = H.easeInOutCubic(u);
        const x = H.lerp(p.x - 20, DX + 10, e), y = H.lerp(760, RY - 110, e) - Math.sin(u * Math.PI) * 80;
        ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 4, u * 8) * (1 - H.clamp((t - tHelp) / 0.4));
        speechChip(ctx, H, x, y, 0.9 - 0.3 * u, ACC); ctx.restore();
      }
    });
  }
  // pills
  const opp = K.popIn(t, 0.1, 0.4);
  if (opp > 0) K.drawLabel(ctx, 170, 700, opp, { text: P.owner || 'Customer', size: 27, accent: t > tHelp });
  const yp = K.popIn(t, tYou + 0.1, 0.4);
  if (yp > 0) K.drawLabel(ctx, 722, 700, yp, { text: P.other || 'Recorded', size: 27, accent: true });
  // help: envelope lands with the owner only
  if (t > tHelp - 0.8 && t < tHelp + 0.05) {
    const u = H.easeInOutCubic(H.clamp((t - tHelp + 0.8) / 0.8));
    envelope(ctx, H, H.lerp(487, 215, u), H.lerp(470, 800, u) - Math.sin(u * Math.PI) * 60, 1.0, 0, ACC);
  }
  if (t > tHelp) {
    const mp = K.popIn(t, tHelp, 0.4);
    ctx.save(); ctx.translate(170, 610); ctx.scale(mp, mp);
    envelope(ctx, H, 0, 0, 1.0, 1, ACC);
    ctx.restore();
    const ck = K.popIn(t, tHelp + 0.2, 0.35);
    if (ck > 0) { ctx.save(); ctx.translate(222, 585); ctx.scale(ck, ck); ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
      ctx.strokeStyle = '#141829'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-3, 8); ctx.lineTo(11, -8); ctx.stroke(); ctx.restore(); }
    const np = K.popIn(t, tHelp + 0.35, 0.4);
    if (np > 0) {
      ctx.save(); ctx.translate(722, 612); ctx.rotate(-0.05); ctx.scale(np, np);
      ctx.font = H.font('display', 30); const w = ctx.measureText(P.noMail || 'No email').width + 80;
      H.roundRect(ctx, -w / 2, -30, w, 60, 30); ctx.fillStyle = RED; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-w / 2 + 22, -10); ctx.lineTo(-w / 2 + 42, 10); ctx.moveTo(-w / 2 + 42, -10); ctx.lineTo(-w / 2 + 22, 10); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(P.noMail || 'No email', -w / 2 + 56, 2);
      ctx.restore();
    }
  }
  const bp = K.popIn(t, tBy, 0.4);
  if (bp > 0) K.drawLabel(ctx, 487, 470, bp, { text: P.by || 'Per the report', size: 26 });
}

// ---------------------------------------------------------------- props
function recorder(ctx, H, x, y, s, o = {}) {
  const t = o.t || 0, acc = o.acc || '#c4ff3a';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(0, 0, 62, 10, 0, 0, Math.PI * 2); ctx.fill();
  H.roundRect(ctx, -46, -160, 92, 160, 22); ctx.fillStyle = '#3e4570'; ctx.fill();
  H.roundRect(ctx, -42, -156, 84, 152, 19); ctx.fillStyle = '#2a2f50'; ctx.fill();
  // screen with a live waveform
  H.roundRect(ctx, -32, -140, 64, 40, 8); ctx.fillStyle = '#0d1126'; ctx.fill();
  for (let i = 0; i < 9; i++) {
    const h = 6 + 24 * Math.abs(Math.sin(t * 6 + i * 1.3)) * (0.5 + 0.5 * Math.sin(t * 1.7 + i));
    ctx.fillStyle = acc; H.roundRect(ctx, -26 + i * 6, -120 - h / 2, 4, h, 2); ctx.fill();
  }
  // REC dot
  const pulse = 0.5 + 0.5 * Math.sin(t * 5);
  ctx.beginPath(); ctx.arc(0, -78, 11, 0, Math.PI * 2); ctx.fillStyle = H.mixHex('#8a2b2b', RED, pulse); ctx.fill();
  if (pulse > 0.6) { ctx.beginPath(); ctx.arc(0, -78, 18, 0, Math.PI * 2); ctx.strokeStyle = H.rgba(RED, 0.4); ctx.lineWidth = 3; ctx.stroke(); }
  // mic grille
  ctx.fillStyle = '#50587f';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { ctx.beginPath(); ctx.arc(-20 + c * 10, -48 + r * 11, 2.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

function cloud(ctx, H, cx, cy, w, o = {}) {
  const hot = o.hot || 0;
  const blobs = [[-0.3, 0.05, 0.2], [-0.08, -0.12, 0.26], [0.2, -0.05, 0.22], [0.36, 0.08, 0.14], [-0.42, 0.12, 0.11]];
  const path = () => {
    ctx.beginPath();
    blobs.forEach(([bx, by, r]) => { ctx.moveTo(cx + bx * w + r * w, cy + by * w); ctx.arc(cx + bx * w, cy + by * w, r * w, 0, Math.PI * 2); });
    const x0 = cx - w * 0.5, y0 = cy, ww = w, hh = w * 0.22, rr = w * 0.11;
    ctx.moveTo(x0 + rr, y0); ctx.arcTo(x0 + ww, y0, x0 + ww, y0 + hh, rr); ctx.arcTo(x0 + ww, y0 + hh, x0, y0 + hh, rr);
    ctx.arcTo(x0, y0 + hh, x0, y0, rr); ctx.arcTo(x0, y0, x0 + ww, y0, rr); ctx.closePath();
  };
  ctx.save();
  ctx.shadowColor = hot > 0 ? H.rgba(RED, 0.6 * hot) : 'rgba(150,180,255,0.35)'; ctx.shadowBlur = 40;
  path(); ctx.fillStyle = H.mixHex('#dfe6f7', '#ffc9c4', hot * 0.6); ctx.fill('nonzero');
  ctx.restore();
  // underside shade
  ctx.save(); path(); ctx.clip('nonzero');
  ctx.fillStyle = H.mixHex('#b7c3e3', '#e89a94', hot * 0.6); ctx.fillRect(cx - w, cy + w * 0.13, w * 2, w * 0.2);
  if (o.crack) {
    ctx.strokeStyle = '#3a1520'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(cx + w * 0.26, cy - w * 0.24); ctx.lineTo(cx + w * 0.21, cy - w * 0.12); ctx.lineTo(cx + w * 0.3, cy - w * 0.04); ctx.lineTo(cx + w * 0.25, cy + w * 0.1); ctx.stroke();
  }
  ctx.restore();
  // label inside
  if (o.label) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2b3158';
    const ft = H.fitText(ctx, o.label, 'bold', Math.round(w * 0.085), 22, w * 0.7); ctx.font = ft.font;
    ctx.fillText(o.label, cx - w * 0.05, cy + w * 0.03);
    ctx.restore();
  }
}

function fileCard(ctx, H, x, y, s, kind, acc, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(s, s);
  if (o.hot) { ctx.shadowColor = H.rgba(RED, 0.8 * o.hot); ctx.shadowBlur = 24; }
  ctx.beginPath(); ctx.moveTo(-40, -50); ctx.lineTo(22, -50); ctx.lineTo(40, -32); ctx.lineTo(40, 50); ctx.lineTo(-40, 50); ctx.closePath();
  ctx.fillStyle = '#f4f6fb'; ctx.fill(); ctx.shadowBlur = 0;
  ctx.beginPath(); ctx.moveTo(22, -50); ctx.lineTo(22, -32); ctx.lineTo(40, -32); ctx.closePath(); ctx.fillStyle = '#c9d2ea'; ctx.fill();
  if (o.hot) { ctx.strokeStyle = H.rgba(RED, o.hot); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, -50); ctx.lineTo(22, -50); ctx.lineTo(40, -32); ctx.lineTo(40, 50); ctx.lineTo(-40, 50); ctx.closePath(); ctx.stroke(); }
  if (kind === 0) {
    ctx.fillStyle = '#3b4672';
    for (let i = 0; i < 9; i++) { const h = 10 + 34 * Math.abs(Math.sin(i * 1.9 + 0.5)); H.roundRect(ctx, -30 + i * 7, 4 - h / 2, 4.5, h, 2); ctx.fill(); }
    ctx.beginPath(); ctx.arc(-24, -34, 7, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill();
  } else if (kind === 1) {
    ctx.fillStyle = '#8a93b5';
    [-30, -16, -2, 12, 26].forEach((yy, i) => { H.roundRect(ctx, -28, yy, i === 4 ? 34 : 56, 6, 3); ctx.fill(); });
  } else {
    // sparkle + bullet lines
    ctx.fillStyle = H.mixHex(acc, '#3b4672', 0.25);
    ctx.beginPath(); const sx = -20, sy = -28;
    for (let k = 0; k < 8; k++) { const r = k % 2 ? 4 : 13, a = k * Math.PI / 4; ctx.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
    [0, 16, 32].forEach((yy) => { ctx.fillStyle = '#3b4672'; ctx.beginPath(); ctx.arc(-24, yy - 2, 4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#8a93b5'; H.roundRect(ctx, -14, yy - 5, 44, 6, 3); ctx.fill(); });
  }
  ctx.restore();
}

function envelope(ctx, H, x, y, s, open, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -40, -27, 80, 54, 7); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.strokeStyle = '#8a93b5'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-38, -24); ctx.lineTo(0, open ? -50 : 4); ctx.lineTo(38, -24); ctx.stroke();
  ctx.beginPath(); ctx.arc(26, -18, 8, 0, Math.PI * 2); ctx.fillStyle = acc; ctx.fill();
  ctx.restore();
}

function ticket(ctx, H, x, y, text, acc) {
  ctx.save(); ctx.translate(x, y);
  ctx.font = H.font('display', 34); const w = Math.max(240, ctx.measureText(text).width + 70), h = 96;
  ctx.beginPath();
  ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, -14); ctx.arc(w / 2, 0, 14, -Math.PI / 2, Math.PI / 2, true);
  ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.lineTo(-w / 2, 14); ctx.arc(-w / 2, 0, 14, Math.PI / 2, -Math.PI / 2, true); ctx.closePath();
  ctx.fillStyle = acc; ctx.fill();
  ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(20,24,41,0.45)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-w / 2 + 14, -h / 2 + 12); ctx.lineTo(w / 2 - 14, -h / 2 + 12); ctx.moveTo(-w / 2 + 14, h / 2 - 12); ctx.lineTo(w / 2 - 14, h / 2 - 12); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#141829'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 3);
  ctx.restore();
}

function speechChip(ctx, H, x, y, s, acc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  H.roundRect(ctx, -36, -24, 72, 48, 16); ctx.fillStyle = '#f4f6fb'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-10, 22); ctx.lineTo(-20, 38); ctx.lineTo(4, 22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3b4672'; [-16, 0, 16].forEach((dx) => { ctx.beginPath(); ctx.arc(dx, 0, 5, 0, Math.PI * 2); ctx.fill(); });
  ctx.restore();
}

function dashLink(ctx, H, x0, y0, x1, y1, t, acc, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = acc; ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.lineDashOffset = -t * 40;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 - 60, (y0 + y1) / 2, x1, y1); ctx.stroke();
  ctx.restore();
}

// faceless hooded figure (same look as the library's signup-breach / unknowns helpers)
function hooded(ctx, H, K, x, y, s, o = {}) {
  const t = o.t || 0, walk = !!o.walk;
  const ph = t * 1.8 * Math.PI * 2, bob = walk ? -Math.abs(Math.sin(ph)) * 5 : Math.sin(t * 1.5) * 1.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  K.shadow(ctx, 0, 0, 110);
  const cloak = '#343a5a', cloakS = '#252a44';
  for (const side of [-1, 1]) {
    const a = walk ? Math.sin(ph + (side > 0 ? Math.PI : 0)) * 0.35 : 0;
    ctx.save(); ctx.translate(side * 14, -70 + bob); ctx.rotate(a);
    H.roundRect(ctx, -9, 0, 18, 66, 8); ctx.fillStyle = '#14162a'; ctx.fill();
    H.roundRect(ctx, -12, 58, 30, 14, 7); ctx.fillStyle = '#0c0d18'; ctx.fill();
    ctx.restore();
  }
  ctx.translate(0, bob);
  ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.lineTo(54, -62); ctx.quadraticCurveTo(58, -110, 34, -178); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = cloakS; ctx.fillRect(18, -190, 60, 140); ctx.restore();
  ctx.strokeStyle = cloak; ctx.lineWidth = 17; ctx.lineCap = 'round';
  if (o.sack) {
    ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(56, -128); ctx.lineTo(74, -138); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(74, -140); ctx.quadraticCurveTo(140, -150, 128, -70); ctx.quadraticCurveTo(110, -36, 74, -50); ctx.quadraticCurveTo(52, -90, 74, -140); ctx.closePath();
    ctx.fillStyle = '#6b5a44'; ctx.fill(); ctx.strokeStyle = '#4f4232'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(102, -142, 30, 9, 0.1, 0, Math.PI * 2); ctx.fillStyle = '#2e261c'; ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(26, -160); ctx.lineTo(50, -190); ctx.lineTo(60, -205); ctx.stroke();
  }
  ctx.save(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-34, -178); ctx.quadraticCurveTo(-58, -110, -54, -62); ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -262); ctx.quadraticCurveTo(46, -250, 44, -200); ctx.quadraticCurveTo(42, -170, 0, -168); ctx.quadraticCurveTo(-42, -170, -44, -200); ctx.quadraticCurveTo(-46, -244, 0, -262); ctx.closePath();
  ctx.fillStyle = cloak; ctx.fill(); ctx.strokeStyle = 'rgba(160,190,255,0.35)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -204, 26, 25, 0, 0, Math.PI * 2); ctx.fillStyle = '#07080f'; ctx.fill();
  const blink = ((t + 0.7) % 3.1) < 0.12;
  for (const ex of [-6, 14]) { ctx.beginPath(); ctx.ellipse(ex, -206, 5, blink ? 1 : 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#9fe6ff'; ctx.fill(); }
  ctx.restore();
}
