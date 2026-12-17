// Scene "court-roll" (full frame, one beat per mode; "search" is best as a 2-beat span). AI searches old handwritten
// records (court rolls, ledgers, archives) and finds a famous name. First used 2026-12-17 (a historian used AI to find
// an old debt lawsuit naming a famous playwright). Fits: "AI read/searched historical archives and found X" stories,
// archive digitisation, AI-assisted history discoveries, handwriting recognition.
// Defaults are neutral placeholders (no real names, years or sums): pass the story's name, years, counts and labels.
// Everyone is a generic kit cartoon: period actors are kit people with a drawn ruff collar and a flat cap; the famous
// person is a generic figure holding a quill (never a famous portrait: no bald dome, no beard, no earring). Names
// appear only as text pills. No logos, no real seals.
// modes (params.mode):
//   hook     cold open: night archive; a big court roll, the kit robot's magnifier slides onto one line at frame 0,
//            the line lights and `name` writes in, `year` pill pops, a cross stamp `stamp` lands (~1.5 s); a small
//            quill-holding figure on the left recoils.
//   search   (2-beat span) A: a cartoon historian at a laptop, a manuscript sheet on an easel and a computer-read
//            strip (`stripLabel`) whose text `garbleText` keeps scrambling; pills `who` (whoCue), `place` (placeCue),
//            `latin` (latinCue), `hand` (handCue), `garbled` (garbledCue). B: the robot pops out of the laptop with a
//            `model` pill (modelCue), `tool` pill (toolCue); spelling chips (`spellings`) cycle fast with a `hundreds`
//            pill (spellCue); a big line counter shows `from` + `fromLabel` (fromCue) and drains through a funnel to
//            `to` + `toLabel` (toCue).
//   find     a document rises out of a laptop with heart-pulse rings + ECG (heartCue); `when` pill (whenCue); the
//            document becomes the case header (`caseHead`, `caseSub`); 2 plaintiffs (left) and 7 actors (right) pop in
//            (suedCue) with a `seven` pill; a `sum` tag swings in (sumCue); actor `star` (index 0-6) lights up with a
//            quill + `name` pill (nameCue).
//   company  an open-air wooden playhouse stage; the 7 actors on it; `who` pill (whoCue); ACTOR tags pop on each and
//            a `stamp` lands (actorsCue); actor `lead` steps forward with `leadName` + `leadSub` pills (leadCue /
//            leadSubCue); `company` banner (companyCue); a timeline chip `before` crossed -> `after` (yearsCue).
//   plague   (alias "closed") A: the stage at dusk, doors shut, boards + `closed` sign, red cross, `plague` pill
//            (plagueCue, shutCue). B (from splitCue): archive table: the robot with a magnifier (left) + `notAlone`
//            pill (aloneCue); two cartoon historians with a big ledger (right), `team` pill (teamCue), a `year2`
//            document (yearCue) + `byHand` pill; three expert figures pop in with ticks (expertsCue, `experts`) and a
//            `confirmed` stamp lands (matchCue).
// Cue params are narration words ("word#n" = (n+1)th time spoken) or numbers (scene seconds); without them events
// sit at fixed scene times.
export default function draw(ctx, t, info) {
  const P = info.params || {};
  const m = P.mode || 'hook';
  const S = mk(info);
  if (m === 'search') return search(ctx, t, info, S, P);
  if (m === 'find') return find(ctx, t, info, S, P);
  if (m === 'company') return company(ctx, t, info, S, P);
  if (m === 'plague' || m === 'closed') return plague(ctx, t, info, S, P);
  return hook(ctx, t, info, S, P);
}

function mk(info) {
  const at = (w, d) => {
    if (w == null || w === '') return d;
    if (typeof w === 'number') return w;
    const mm = String(w).match(/^(.*)#(\d+)$/);
    const v = mm ? info.timeOf(mm[1], +mm[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  return { at, H: info.helpers, K: info.helpers.kit, ACC: info.accent, D: info.duration };
}

// Layout note: the template zooms full scenes ~1.10-1.15x around (487, 500) and the docked header covers the frame
// down to y ~420, so every text item here sits at y >= 540 and x ~140-840; figures stand on y 1040.

// ---------------------------------------------------------------- hook
function hook(ctx, t, info, S, P) {
  const { H, K, ACC } = S, { clamp, lerp } = H;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.05, x: 480, y: 760 }, { t: 1.4, zoom: 1.0, x: 487, y: 725 }, { t: S.D, zoom: 1.03, x: 487, y: 735 }]);
  archiveRoom(ctx, t, S);
  // court roll
  const RX = 450, RY = 560, RW = 440, RH = 400;
  roll(ctx, S, RX, RY, RW, RH, 3);
  const LY = RY + 210;                                     // the line that matters
  const lit = clamp((t + 0.1) / 0.35);
  if (lit > 0) {
    H.roundRect(ctx, RX - RW / 2 + 18, LY - 40, (RW - 36) * lit, 58, 10); ctx.fillStyle = H.rgba(ACC, 0.85); ctx.fill();
    K.glow(ctx, RX, LY - 10, 240, ACC, 0.3 * lit);
  }
  const name = P.name || 'A. Famous Name';
  const wt = clamp((t + 0.15) / 0.75);
  if (wt > 0) {
    ctx.save(); ctx.fillStyle = '#2a1a0c'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    const f = H.fitText(ctx, name, 'display', 40, 24, RW - 60); ctx.font = 'italic ' + H.font('display', f.size);
    ctx.fillText(name.slice(0, Math.ceil(name.length * wt)), RX - RW / 2 + 30, LY);
    ctx.restore();
  }
  // robot + magnifier slides in from the right and settles under the line
  const u = H.easeOutCubic(clamp(t / 0.55));
  K.drawRobot(ctx, 800, 1040, 1.4, { t, state: t < 0.9 ? 'working' : 'happy', seed: 2 });
  magnifier(ctx, H, lerp(760, RX + 225, u), lerp(640, LY + 70, u) + Math.sin(t * 3) * 3, 1.3);
  // year pill + stamp
  const yp = K.popIn(t, 0.85, 0.4);
  if (yp > 0) K.drawLabel(ctx, RX, RY + 70, yp, { text: P.year || 'Year X', size: 40, accent: true });
  const st = clamp((t - 1.25) / 0.5);
  if (st > 0) K.drawStamp(ctx, RX - 30, 1015, 1.15, { kind: 'cross', text: P.stamp || 'FOUND', land: st });
  // the playwright stand-in recoils
  const shocked = t > 1.4;
  actor(ctx, S, 180, 1040, 1.3, { t, pose: shocked ? 'shrug' : 'stand', mood: shocked ? 'shocked' : 'neutral', quill: true, seed: 1, shirt: '#5b3a8c', hair: 1, look: 1 });
  ctx.restore();
}

// ---------------------------------------------------------------- search (2-beat span)
function search(ctx, t, info, S, P) {
  const { H, K, ACC, at, D } = S, { clamp, lerp } = H;
  const bt = info.beats || [];
  const b1 = bt[1] ? bt[1].t0 : D * 0.53;
  const tWho = at(P.whoCue, 1.6), tPlace = at(P.placeCue, 3.6), tLatin = at(P.latinCue, 7.2), tHand = at(P.handCue, 8.4);
  const tGarb = at(P.garbledCue, 11);
  const tModel = at(P.modelCue, b1 + 1.0), tTool = at(P.toolCue, b1 + 3.4), tSpell = at(P.spellCue, b1 + 5);
  const tFrom = at(P.fromCue, b1 + 7.2), tTo = at(P.toCue, b1 + 9.6);
  const inB = t >= b1 - 0.4;
  const xB = clamp((t - (b1 - 0.4)) / 0.6);

  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: b1 - 0.3, zoom: 1.04, x: 470, y: 740 }, { t: b1 + 0.4, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 735 }]);
  archiveRoom(ctx, t, S);
  // desk + historian + laptop (left), stays through both beats
  K.drawDesk(ctx, 270, 1040, 1.2);
  K.drawPerson(ctx, 175, 1040, 1.5, { t, pose: 'sit-laptop', typing: t < tGarb || inB ? 1 : 0, mood: t > tGarb && !inB ? 'worried' : 'neutral', hair: 2, hairStyle: 'curly', skin: 3, shirt: 2, look: 1, seed: 5 });
  K.drawLaptop(ctx, 320, 912, 0.75, { t, screen: inB ? 'code' : 'chat', typing: 1 });

  // ---- A: manuscript + computer-read strip
  const aA = 1 - xB;
  if (aA > 0) {
    ctx.save(); ctx.globalAlpha *= aA;
    roll(ctx, S, 650, 575, 380, 270, 11);
    const SX = 455, SY = 880, SW = 390, SH = 96;
    // scan beam from the manuscript to the strip
    const bp = 0.5 + 0.5 * Math.sin(t * 2.4);
    ctx.fillStyle = H.rgba(ACC, 0.16); ctx.beginPath(); ctx.moveTo(475, 585 + 250 * bp); ctx.lineTo(825, 585 + 250 * bp); ctx.lineTo(SX + SW - 30, SY); ctx.lineTo(SX + 30, SY); ctx.closePath(); ctx.fill();
    ctx.fillStyle = H.rgba(ACC, 0.75); ctx.fillRect(465, 585 + 250 * bp - 2, 370, 4);
    H.roundRect(ctx, SX, SY, SW, SH, 14); ctx.fillStyle = 'rgba(8,10,20,0.94)'; ctx.fill();
    ctx.strokeStyle = t > tGarb ? '#ff5a5a' : 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = H.font('ui', 22); ctx.fillStyle = '#8fa0c8'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(P.stripLabel || 'COMPUTER-READ TEXT', SX + 18, SY + 30);
    ctx.font = '700 34px monospace'; ctx.fillStyle = t > tGarb ? '#ff8a8a' : '#e8ecff';
    ctx.fillText(garble(P.garbleText || 'A Famous Name, gent', t, H), SX + 18, SY + 76);
    const wp = K.popIn(t, tWho, 0.4);
    if (wp > 0) K.drawLabel(ctx, 290, 640, wp, { text: P.who || 'Historian', size: 28, accent: true });
    const pp = K.popIn(t, tPlace, 0.4);
    if (pp > 0) K.drawLabel(ctx, 650, 560, pp, { text: P.place || 'Court records', size: 28 });
    const lp = K.popIn(t, tLatin, 0.4);
    if (lp > 0) K.drawLabel(ctx, 560, 700, lp, { text: P.latin || 'In Latin', size: 30 });
    const hp = K.popIn(t, tHand, 0.4);
    if (hp > 0) K.drawLabel(ctx, 720, 775, hp, { text: P.hand || 'Hard handwriting', size: 30 });
    const gp = K.popIn(t, tGarb, 0.4);
    if (gp > 0) { ctx.save(); ctx.translate(780, 855); ctx.rotate(-0.06); K.drawLabel(ctx, 0, 0, gp, { text: P.garbled || 'GARBLED', size: 34 }); ctx.restore(); }
    ctx.restore();
  }

  // ---- B: robot + tool + spellings + funnel counter
  if (xB > 0) {
    ctx.save(); ctx.globalAlpha *= xB;
    // robot pops out of the laptop
    const rp = H.easeOutCubic(clamp((t - tModel + 0.5) / 0.7));
    if (rp > 0) {
      K.glow(ctx, 470, 860, 180, ACC, 0.25 * rp);
      ctx.save(); ctx.globalAlpha *= clamp(rp * 1.5);
      K.drawRobot(ctx, lerp(330, 480, rp), lerp(940, 1040, rp), 0.6 + 0.5 * rp, { t, state: t > tTo ? 'happy' : 'working', seed: 4 });
      ctx.restore();
      const mp = K.popIn(t, tModel, 0.4);
      if (mp > 0) K.drawLabel(ctx, 490, 745, mp, { text: P.model || 'AI model', size: 30, accent: true });
    }
    const tp = K.popIn(t, tTool, 0.4);
    if (tp > 0) K.drawLabel(ctx, 490, 690, tp, { text: P.tool || 'Search tool', size: 28 });
    // spelling chips cycling (left column above the historian)
    const sp = K.popIn(t, tSpell - 0.2, 0.4);
    const spells = P.spellings || ['Famus', 'Phamous', 'Famouse', 'Fameous', 'Ffamous', 'Famose', 'Faymous', 'Famos', 'Phamus', 'Famoos'];
    if (sp > 0) {
      const k = Math.floor(Math.max(0, t - tSpell) * 9);
      for (let i = 0; i < 3; i++) {
        const w = spells[(k + i * 3) % spells.length];
        ctx.save(); ctx.globalAlpha *= sp * (1 - i * 0.25);
        K.drawLabel(ctx, 240, 612 + i * 48, 1, { text: w, size: 24 });
        ctx.restore();
      }
      const hp = K.popIn(t, tSpell + 0.3, 0.4);
      if (hp > 0) K.drawLabel(ctx, 300, 558, hp, { text: P.hundreds || 'Hundreds of spellings', size: 26, accent: true });
    }
    // counter + funnel (right)
    const fp = K.popIn(t, tFrom - 0.3, 0.45);
    if (fp > 0) {
      const FX = 745, FT = 690, FB = 900;
      ctx.save(); ctx.translate(FX, 0);
      ctx.beginPath(); ctx.moveTo(-135 * fp, FT); ctx.lineTo(135 * fp, FT); ctx.lineTo(26, FB - 40); ctx.lineTo(26, FB); ctx.lineTo(-26, FB); ctx.lineTo(-26, FB - 40); ctx.closePath();
      ctx.fillStyle = 'rgba(160,190,255,0.16)'; ctx.fill(); ctx.strokeStyle = 'rgba(200,215,255,0.7)'; ctx.lineWidth = 4; ctx.stroke();
      const drain = clamp((t - tFrom) / Math.max(0.6, tTo - tFrom));
      for (let i = 0; i < 26; i++) {
        const ph = ((t * 0.9 + H.hash(i, 3)) % 1);
        const x0 = (H.hash(i, 7) - 0.5) * 270, y = FT - 30 + ph * (FB - FT + 30);
        const w = 56 * (1 - ph * 0.6), x = x0 * (1 - ph * 0.9);
        if (i % 9 !== 0 && ph > 0.75) continue;
        ctx.fillStyle = i % 9 === 0 && ph > 0.75 ? ACC : 'rgba(235,225,200,0.75)';
        ctx.fillRect(x - w / 2, y, w, 6);
      }
      ctx.restore();
      const from = P.from ?? 10000, to = P.to ?? 12;
      const val = t < tFrom ? from : Math.round(from - (from - to) * H.easeInOutCubic(drain));
      const done = t >= tTo;
      ctx.save(); ctx.translate(FX, 600); ctx.scale(fp, fp);
      H.roundRect(ctx, -140, -55, 280, 110, 20); ctx.fillStyle = 'rgba(8,10,20,0.94)'; ctx.fill();
      ctx.strokeStyle = done ? ACC : 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; ctx.stroke();
      ctx.font = H.font('condensed', 80); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = done ? ACC : '#fff';
      ctx.fillText(val.toLocaleString('en-US'), 0, 4);
      ctx.restore();
      K.drawLabel(ctx, FX, 960, fp, { text: done ? (P.toLabel || 'matches left') : (P.fromLabel || 'lines of records'), size: 28, accent: done });
      if (done) K.glow(ctx, FX, 910, 90, ACC, 0.5 * clamp((t - tTo) / 0.5));
    }
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- find
function find(ctx, t, info, S, P) {
  const { H, K, ACC, at, D } = S, { clamp, lerp } = H;
  const tHeart = at(P.heartCue, 2.1), tWhen = at(P.whenCue, 3.4), tSued = at(P.suedCue, 5.6), tSum = at(P.sumCue, 6.8), tName = at(P.nameCue, 8.8);
  const star = P.star ?? 1;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 760 }, { t: tWhen, zoom: 1.0, x: 487, y: 725 }, { t: tName, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 520, y: 760 }]);
  courtHall(ctx, t, S);
  // phase 1: the document rises out of the laptop
  const rise = H.easeOutCubic(clamp((t - 0.05) / 1.0));
  const lap = 1 - clamp((t - tWhen) / 0.5);
  if (lap > 0) {
    ctx.save(); ctx.globalAlpha *= lap;
    K.drawDesk(ctx, 487, 1040, 1.4);
    K.drawLaptop(ctx, 487, 888, 1.0, { t, screen: 'blank' });
    K.glow(ctx, 487, 830, 180, ACC, 0.35);
    ctx.restore();
  }
  const DX = 470, DW = lerp(220, 440, rise), DH = lerp(130, 200, rise), DY = lerp(760, 545, rise);
  K.shadow(ctx, DX, DY + DH + 8, DW * 0.8);
  H.roundRect(ctx, DX - DW / 2, DY, DW, DH, 10); ctx.fillStyle = '#efe2c2'; ctx.fill();
  ctx.strokeStyle = '#b89c6a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(DX - DW / 2, DY, DW, DH); ctx.clip();
  ctx.strokeStyle = 'rgba(92,70,50,0.5)'; ctx.lineWidth = 3;
  const head = clamp((t - tWhen) / 0.5);
  for (let i = 0; i < 6; i++) scribble(ctx, DX - DW / 2 + 22, DY + 30 + i * 30 + head * 80, DW - 50 - (i % 3) * 40, i + 2);
  if (head > 0) {
    ctx.globalAlpha *= head;
    ctx.fillStyle = '#2a1a0c'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const f = H.fitText(ctx, P.caseHead || 'A v. B', 'display', 38, 22, DW - 50); ctx.fillText(f.text, DX, DY + 56);
    ctx.font = H.font('ui', 26); ctx.fillStyle = '#6b5236'; ctx.fillText(P.caseSub || 'Debt', DX, DY + 94);
  }
  ctx.restore();
  // heart race: pulse rings + heart + ECG line
  const hp = clamp((t - (tHeart - 1.6)) / 0.4) * (1 - clamp((t - tWhen - 0.4) / 0.5));
  if (hp > 0) {
    const beat = (t * 2.6) % 1;
    ctx.save(); ctx.globalAlpha *= hp;
    for (let r = 0; r < 2; r++) { const q = (beat + r * 0.5) % 1; ctx.strokeStyle = H.rgba('#ff5a6e', 0.6 * (1 - q)); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(790, 640, 50 + q * 80, 0, Math.PI * 2); ctx.stroke(); }
    heart(ctx, 790, 640, 52 * (1 + 0.15 * Math.exp(-beat * 8)), '#ff5a6e');
    ctx.strokeStyle = '#ff5a6e'; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const x = 160 + i * 10, ph = ((i / 64) * 3 - t * 2.6) % 1, q = ph < 0 ? ph + 1 : ph;
      const y = 790 + (q > 0.45 && q < 0.5 ? -60 : q >= 0.5 && q < 0.55 ? 40 : 0);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke(); ctx.restore();
  }
  // when pill (on the document's lower edge)
  const wp = K.popIn(t, tWhen, 0.4);
  if (wp > 0) K.drawLabel(ctx, DX, 712, wp, { text: P.when || 'Year X', size: 34, accent: true });
  // phase 2: plaintiffs vs seven actors
  const xs = [365, 450, 535, 620, 705, 790, 875].map((x) => x - 15);
  if (t > tSued - 0.6) {
    for (let i = 0; i < 2; i++) {
      const p = K.popIn(t, tSued - 0.6 + i * 0.15, 0.45);
      if (p <= 0) continue;
      ctx.save(); ctx.globalAlpha *= clamp(p);
      actor(ctx, S, 165 + i * 100, 1040, 1.05 * Math.min(1, p), { t, pose: i === 0 && t > tSued ? 'point' : 'stand', mood: 'angry', shirt: i ? '#2f4a6b' : '#6b2f3a', hair: 3 + i, hairStyle: 'short', hat: true, seed: 9 + i });
      ctx.restore();
    }
    for (let i = 0; i < 7; i++) {
      const p = K.popIn(t, tSued - 0.3 + i * 0.1, 0.45);
      if (p <= 0) continue;
      const isStar = i === star && t >= tName;
      ctx.save(); ctx.globalAlpha *= clamp(p) * (t >= tName && !isStar ? 0.6 : 1);
      if (isStar) spot(ctx, xs[i], 1040, S, clamp((t - tName) / 0.4));
      actor(ctx, S, xs[i], 1040, (isStar ? 1.0 + 0.08 * clamp((t - tName) / 0.4) : 0.92) * Math.min(1, p), { t, pose: 'stand', mood: isStar ? 'shocked' : 'worried', shirt: ACTOR_SHIRTS[i], hair: i === 3 ? 0 : i % 5, skin: (i * 2) % 5, hairStyle: i % 3 === 0 ? 'curly' : 'short', quill: i === star && t >= tName, seed: 20 + i, flip: true });
      ctx.restore();
    }
    const sp = K.popIn(t, tSued + 0.4, 0.4);
    if (sp > 0 && t < tName) K.drawLabel(ctx, 620, 772, sp * (1 - clamp((t - tName + 0.2) / 0.2)), { text: P.seven || 'Defendants', size: 28 });
  }
  // sum tag hanging from the document's left corner
  if (t > tSum - 0.1) {
    const sw = Math.sin((t - tSum) * 5) * Math.exp(-(t - tSum) * 1.6) * 0.35;
    const p = K.popIn(t, tSum - 0.1, 0.4);
    ctx.save(); ctx.translate(DX + DW / 2 + 10, 575); ctx.rotate(sw); ctx.scale(p, p);
    ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(20, 10); ctx.stroke();
    H.roundRect(ctx, -10, 10, 160, 90, 14); ctx.fillStyle = ACC; ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#10131f';
    { const f = H.fitText(ctx, String(P.sum || 'DEBT'), 'condensed', 68, 30, 140); ctx.font = f.font; ctx.fillText(f.text, 70, 57); }
    ctx.restore();
  }
  const np = K.popIn(t, tName, 0.45);
  if (np > 0) K.drawLabel(ctx, Math.max(330, xs[star] + 40), 800, np, { text: P.name || 'A. Famous Name', size: 32, accent: true });
  ctx.restore();
}

// ---------------------------------------------------------------- company
function company(ctx, t, info, S, P) {
  const { H, K, ACC, at, D } = S, { clamp } = H;
  const tWho = at(P.whoCue, 0.2), tActors = at(P.actorsCue, 3.8), tLead = at(P.leadCue, 5.6), tLeadSub = at(P.leadSubCue, 7.3);
  const tComp = at(P.companyCue, 9.0), tYears = at(P.yearsCue, 11.5);
  const lead = P.lead ?? 3, star = P.star ?? 1;
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tLead, zoom: 1.0, x: 487, y: 725 }, { t: tLead + 1.2, zoom: 1.05, x: 500, y: 760 }, { t: tComp, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  playhouse(ctx, t, S, { lit: 1 });
  const xs = [165, 275, 385, 487, 595, 705, 815];
  const step = H.easeOutCubic(clamp((t - tLead) / 0.6));
  const tagOut = clamp((t - tComp + 0.3) / 0.3);
  for (let i = 0; i < 7; i++) {
    const isLead = i === lead;
    const y = 962 + (isLead ? 50 * step : 0);
    if (isLead && step > 0) spot(ctx, xs[i], y, S, step);
    ctx.save(); ctx.globalAlpha *= t > tLead && !isLead ? 0.7 : 1;
    const cheer = t > tActors + 0.3 + i * 0.12 && t < tLead;
    actor(ctx, S, xs[i], y, 1.0 + (isLead ? 0.15 * step : 0), { t, pose: cheer ? 'cheer' : isLead && step > 0.5 ? 'point' : 'stand', mood: 'happy', shirt: ACTOR_SHIRTS[i], hair: i === lead ? 0 : i % 5, skin: (i * 2) % 5, hairStyle: i % 3 === 0 ? 'curly' : 'short', quill: i === star, seed: 20 + i, talk: isLead && t > tLead ? info.env * 0.5 : 0 });
    ctx.restore();
    const tp = K.popIn(t, tActors + i * 0.12, 0.35) * (1 - tagOut);
    if (tp > 0) maskTag(ctx, S, xs[i], 672 + (i % 2) * 14, tp);
  }
  const wp = K.popIn(t, tWho, 0.4) * (1 - clamp((t - tLead + 0.2) / 0.2));
  if (wp > 0) K.drawLabel(ctx, 487, 560, wp, { text: P.who || 'Historian', size: 30, accent: true });
  const st = clamp((t - tActors - 0.9) / 0.5);
  if (st > 0 && t < tLead - 0.1) K.drawStamp(ctx, 760, 590, 0.62, { kind: 'check', text: P.stamp || 'ALL ACTORS', land: st });
  const lo = 1 - clamp((t - tComp + 0.2) / 0.2);
  const lp = K.popIn(t, tLead, 0.4) * lo;
  if (lp > 0) K.drawLabel(ctx, 487, 560, lp, { text: P.leadName || 'Lead actor', size: 34, accent: true });
  const lsp = K.popIn(t, tLeadSub, 0.4) * lo;
  if (lsp > 0) K.drawLabel(ctx, 487, 612, lsp, { text: P.leadSub || 'later the leading man', size: 28 });
  const cp = K.popIn(t, tComp, 0.45);
  if (cp > 0) banner(ctx, S, 487, 556, cp, P.company || 'Earliest company?');
  const yp = K.popIn(t, tYears, 0.45);
  if (yp > 0) {
    ctx.save(); ctx.translate(487, 672); ctx.scale(yp, yp);
    H.roundRect(ctx, -220, -36, 440, 72, 36); ctx.fillStyle = 'rgba(8,10,20,0.92)'; ctx.fill();
    ctx.font = H.font('display', 36); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#9aa3c7'; ctx.fillText(P.before || 'Year Y', -110, 2);
    const cr = clamp((t - tYears - 0.4) / 0.3);
    ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-165, 2); ctx.lineTo(-165 + 110 * cr, 2); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillText('→', 0, 0);
    ctx.fillStyle = ACC; ctx.fillText(P.after || 'Year X', 110, 2);
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- plague
function plague(ctx, t, info, S, P) {
  const { H, K, ACC, at, D } = S, { clamp, lerp } = H;
  const tPlague = at(P.plagueCue, 0.2), tShut = at(P.shutCue, 1.3), tSplit = at(P.splitCue, 3.3);
  const tAlone = at(P.aloneCue, 4.7), tTeam = at(P.teamCue, 5.9), tYear = at(P.yearCue, 7.0), tExp = at(P.expertsCue, 10.5), tMatch = at(P.matchCue, 11.6);
  const xB = clamp((t - (tSplit - 0.35)) / 0.6);
  ctx.save();
  K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tSplit - 0.3, zoom: 1.05, x: 487, y: 760 }, { t: tSplit + 0.4, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
  if (xB < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - xB;
    playhouse(ctx, t, S, { lit: 0.25, shut: clamp((t - tShut + 0.4) / 0.5) });
    const cp = K.popIn(t, tShut, 0.4);
    if (cp > 0) {
      ctx.save(); ctx.translate(487, 800); ctx.scale(cp, cp);
      ctx.fillStyle = '#d23a3a'; ctx.fillRect(-16, -80, 32, 160); ctx.fillRect(-66, -28, 132, 32);
      ctx.restore();
      ctx.save(); ctx.translate(487, 930); ctx.rotate(-0.05); ctx.scale(cp, cp);
      H.roundRect(ctx, -160, -40, 320, 80, 8); ctx.fillStyle = '#e9dcc0'; ctx.fill(); ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 5; ctx.stroke();
      ctx.font = H.font('display', 46); ctx.fillStyle = '#7a1f1f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.closed || 'CLOSED', 0, 3);
      ctx.restore();
    }
    const pp = K.popIn(t, tPlague, 0.4);
    if (pp > 0) K.drawLabel(ctx, 487, 565, pp, { text: P.plague || 'Shut down', size: 36, accent: true });
    // a lone actor walks off, worried
    const wk = clamp(t / 3.2);
    actor(ctx, S, lerp(330, 170, wk), 1040, 1.25, { t, walk: t, mood: 'worried', shirt: ACTOR_SHIRTS[1], quill: true, flip: true, seed: 21, hair: 1 });
    ctx.restore();
  }
  if (xB > 0) {
    ctx.save(); ctx.globalAlpha *= xB;
    archiveRoom(ctx, t, S);
    K.drawDesk(ctx, 487, 1040, 1.6);
    for (let i = 0; i < 3; i++) scrollTube(ctx, H, 360 + i * 40, 840 - i * 16, 150);
    // robot (left) with a magnifier over the rolls
    K.drawRobot(ctx, 180, 1040, 1.35, { t, state: 'working', seed: 6 });
    magnifier(ctx, H, 330 + Math.sin(t * 2) * 30, 800, 1.0);
    const ap = K.popIn(t, tAlone, 0.4);
    if (ap > 0) K.drawLabel(ctx, 245, 660, ap, { text: P.notAlone || 'Not alone', size: 30 });
    // historians (right) with the 1594 record
    const hp = K.popIn(t, tTeam - 0.3, 0.45);
    if (hp > 0) {
      ctx.save(); ctx.globalAlpha *= clamp(hp);
      K.drawPerson(ctx, 700, 1040, 1.4, { t, pose: t > tYear ? 'point' : 'stand', mood: 'happy', hair: 0, hairStyle: 'long', skin: 1, shirt: 4, seed: 31, flip: true });
      K.drawPerson(ctx, 830, 1040, 1.35, { t, pose: 'stand', mood: 'neutral', hair: 2, hairStyle: 'short', skin: 4, shirt: 1, seed: 32, flip: true });
      ctx.restore();
      K.drawLabel(ctx, 760, 620, hp, { text: P.team || "Historians' team", size: 30, accent: true });
    }
    const yp = K.popIn(t, tYear - 0.1, 0.45);
    if (yp > 0) {
      ctx.save(); ctx.translate(470, 640); ctx.rotate(-0.04); ctx.scale(yp, yp);
      H.roundRect(ctx, -120, -76, 240, 160, 8); ctx.fillStyle = '#efe2c2'; ctx.fill(); ctx.strokeStyle = '#b89c6a'; ctx.lineWidth = 3; ctx.stroke();
      ctx.font = H.font('display', 46); ctx.fillStyle = '#2a1a0c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(P.year2 || 'Year Z', 0, -28);
      ctx.strokeStyle = 'rgba(92,70,50,0.55)'; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) scribble(ctx, -95, 16 + i * 20, 190 - i * 30, i + 4);
      ctx.restore();
      const bp = K.popIn(t, tYear + 1.6, 0.4);
      if (bp > 0) K.drawLabel(ctx, 470, 745, bp, { text: P.byHand || 'Found by hand', size: 28 });
    }
    const ex = [[360, 800], [470, 830], [580, 800]];
    if (t > tExp - 0.3) {
      ex.forEach(([x, y], i) => {
        const p = K.popIn(t, tExp - 0.3 + i * 0.15, 0.4);
        if (p <= 0) return;
        ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
        ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fillStyle = 'rgba(8,10,20,0.92)'; ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 4; ctx.stroke();
        ctx.strokeStyle = ACC; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-14, 2); ctx.lineTo(-3, 13); ctx.lineTo(16, -11); ctx.stroke();
        ctx.restore();
      });
      const ep = K.popIn(t, tExp, 0.4);
      if (ep > 0) K.drawLabel(ctx, 470, 895, ep, { text: P.experts || 'Experts checked', size: 28 });
    }
    const st = clamp((t - tMatch) / 0.5);
    if (st > 0) K.drawStamp(ctx, 470, 660, 1.05, { kind: 'check', text: P.confirmed || 'CONFIRMED', land: st });
    ctx.restore();
  }
  ctx.restore();
}

// ================================================================ drawing helpers
const ACTOR_SHIRTS = ['#3a6b4f', '#5b3a8c', '#8c5a2a', '#a83a3a', '#2f5a8c', '#6b6b2f', '#8c3a6b'];

// kit person + ruff collar (+ flat cap, + quill)
function actor(ctx, S, x, y, s, o) {
  const { K, H } = S;
  K.drawPerson(ctx, x, y, s, o);
  const sit = (o.pose || '').startsWith('sit');
  const walking = o.walk != null;
  const bob = walking ? -Math.abs(Math.sin(o.walk * 1.8 * Math.PI * 2)) * 5 : Math.sin((o.t || 0) * 1.6 + (o.seed || 0)) * 1.2;
  const hipY = (sit ? -78 : -104) + bob, shY = hipY - 64, headY = shY - 44;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.flip) ctx.scale(-1, 1);
  // ruff
  ctx.fillStyle = '#f6f2e6'; ctx.strokeStyle = '#c9c2ae'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); ctx.beginPath(); ctx.arc(Math.cos(a) * 26, shY - 6 + Math.sin(a) * 4, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, shY - 4, 28, 9, 0, 0, Math.PI * 2); ctx.fill();
  // doublet buttons
  ctx.fillStyle = 'rgba(255,230,160,0.9)'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, shY + 16 + i * 16, 3, 0, Math.PI * 2); ctx.fill(); }
  // flat cap
  if (o.hat) {
    ctx.fillStyle = '#1d1f2e'; ctx.beginPath(); ctx.ellipse(0, headY - 30, 40, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(2, headY - 38, 28, 14, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(18, headY - 40); ctx.quadraticCurveTo(44, headY - 62, 52, headY - 44); ctx.stroke();
  }
  // quill in the right hand
  if (o.quill) {
    const hx = 38, hy = shY + 70;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.5);
    ctx.fillStyle = '#f4f1e8'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -40, 6, -82); ctx.quadraticCurveTo(-10, -40, 0, 0); ctx.fill();
    ctx.strokeStyle = '#9a8f78'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(4, -40, 6, -80); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function archiveRoom(ctx, t, S) {
  const { K, H } = S;
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: false, floorY: 960, wall: '#2a2340' });
  // wall of scroll cubbies
  ctx.save();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
    const x = 40 + c * 112, y = 230 + r * 120;
    ctx.fillStyle = 'rgba(20,14,30,0.55)'; ctx.fillRect(x, y, 104, 112);
    for (let k = 0; k < 3; k++) { const h = H.hash(r * 9 + c, k); if (h < 0.25) continue; ctx.fillStyle = h > 0.6 ? '#d9c79c' : '#bfa978'; ctx.beginPath(); ctx.arc(x + 24 + k * 28, y + 88 - (k % 2) * 30, 13, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(90,60,30,0.6)'; ctx.beginPath(); ctx.arc(x + 24 + k * 28, y + 88 - (k % 2) * 30, 5, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
  // candle glow
  K.glow(ctx, 487, 700, 520, '#ffb85a', 0.08 + 0.02 * Math.sin(t * 5));
}

function courtHall(ctx, t, S) {
  const { K, H } = S;
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 980, wall: '#2b2a44' });
  // timber panelling + tall windows
  ctx.save();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(70,48,30,0.5)'; ctx.fillRect(30 + i * 180, 420, 12, 560); }
  ctx.fillStyle = 'rgba(70,48,30,0.5)'; ctx.fillRect(0, 960, 1080, 20);
  for (let i = 0; i < 3; i++) {
    const x = 160 + i * 380, y = 200;
    ctx.fillStyle = 'rgba(120,150,220,0.12)'; H.roundRect(ctx, x - 70, y, 140, 200, 70); ctx.fill();
    ctx.strokeStyle = 'rgba(180,200,255,0.25)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 200); ctx.moveTo(x - 70, y + 110); ctx.lineTo(x + 70, y + 110); ctx.stroke();
  }
  ctx.restore();
}

// open-air wooden playhouse: galleries, stage, two doors, canopy pillars
function playhouse(ctx, t, S, o = {}) {
  const { K, H, ACC } = S;
  const lit = o.lit ?? 1, shut = o.shut ?? 0;
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#0f1430'); g.addColorStop(0.5, '#1d2347'); g.addColorStop(1, '#141226');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  // stars
  for (let i = 0; i < 40; i++) { const x = H.hash(i, 1) * 1080, y = 120 + H.hash(i, 2) * 260; ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * H.hash(i, 3)})`; ctx.fillRect(x, y, 3, 3); }
  // galleries (three tiers) behind the stage
  ctx.fillStyle = '#4a3324'; ctx.fillRect(0, 420, 1080, 520);
  for (let r = 0; r < 3; r++) {
    const y = 440 + r * 150;
    ctx.fillStyle = '#e7dcc3'; ctx.fillRect(0, y, 1080, 120);
    for (let i = 0; i < 14; i++) { ctx.fillStyle = '#3a2618'; ctx.fillRect(i * 80, y, 12, 120); }
    ctx.fillStyle = '#3a2618'; ctx.fillRect(0, y + 110, 1080, 14);
    ctx.fillStyle = 'rgba(20,14,10,0.35)'; ctx.fillRect(0, y, 1080, 120);
  }
  // back wall of the stage (tiring house) with two doors
  ctx.fillStyle = '#5a3d28'; ctx.fillRect(110, 660, 860, 300);
  [[300, 1], [680, 1]].forEach(([dx]) => {
    ctx.fillStyle = '#2a1a10'; H.roundRect(ctx, dx - 60, 760, 120, 200, 60); ctx.fill();
    // doors swing shut
    if (shut > 0) { ctx.fillStyle = '#7a5434'; const w = 120 * H.easeOutCubic(shut); H.roundRect(ctx, dx - 60, 760, w, 200, 10); ctx.fill(); ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 3; ctx.stroke(); }
  });
  // central curtain
  ctx.fillStyle = shut > 0 ? '#4a1d2a' : '#7a2335'; ctx.fillRect(410, 740, 160, 220);
  for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(420 + i * 32, 740, 10, 220); }
  // boards across when shut
  if (shut > 0.6) {
    const b = H.easeOutCubic(Math.min(1, (shut - 0.6) / 0.4));
    ctx.save(); ctx.globalAlpha *= b; ctx.fillStyle = '#9b7a56';
    ctx.save(); ctx.translate(487, 820); ctx.rotate(0.18); ctx.fillRect(-360, -14, 720, 28); ctx.restore();
    ctx.save(); ctx.translate(487, 890); ctx.rotate(-0.14); ctx.fillRect(-360, -14, 720, 28); ctx.restore();
    ctx.restore();
  }
  // pillars + canopy
  ctx.fillStyle = '#c9a25a'; ctx.fillRect(130, 600, 26, 380); ctx.fillRect(924, 600, 26, 380);
  ctx.fillStyle = '#3a2a5a'; ctx.beginPath(); ctx.moveTo(80, 600); ctx.lineTo(1000, 600); ctx.lineTo(960, 640); ctx.lineTo(120, 640); ctx.closePath(); ctx.fill();
  // stage platform
  ctx.fillStyle = '#8a6040'; ctx.fillRect(60, 960, 960, 30);
  ctx.fillStyle = '#5e3e28'; ctx.fillRect(60, 990, 960, 70);
  for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(60 + i * 80, 990, 4, 70); }
  ctx.fillStyle = '#20182a'; ctx.fillRect(0, 1060, 1080, 860);
  // light / dark
  if (lit < 1) { ctx.fillStyle = `rgba(5,6,18,${0.55 * (1 - lit)})`; ctx.fillRect(0, 0, 1080, 1920); }
  else K.glow(ctx, 540, 900, 520, '#ffd38a', 0.12 + 0.02 * Math.sin(t * 3));
}

function roll(ctx, S, x, y, w, h, seed) {
  const { H, K } = S;
  K.shadow(ctx, x, y + h + 18, w * 0.9);
  ctx.fillStyle = '#efe2c2'; ctx.fillRect(x - w / 2, y, w, h);
  ctx.fillStyle = 'rgba(160,120,70,0.12)'; ctx.fillRect(x - w / 2, y, 18, h); ctx.fillRect(x + w / 2 - 18, y, 18, h);
  scrollTube(ctx, H, x - w / 2 - 12, y - 10, w + 24);
  scrollTube(ctx, H, x - w / 2 - 12, y + h - 8, w + 24);
  ctx.strokeStyle = 'rgba(70,45,25,0.55)'; ctx.lineWidth = 3;
  const n = Math.floor((h - 50) / 32);
  for (let i = 0; i < n; i++) scribble(ctx, x - w / 2 + 34, y + 40 + i * 32, w - 70 - ((i + seed) % 3) * 40, i + seed);
}

function scrollTube(ctx, H, x, y, w) {
  const g = ctx.createLinearGradient(0, y, 0, y + 22);
  g.addColorStop(0, '#d9c79c'); g.addColorStop(0.5, '#f4ead0'); g.addColorStop(1, '#b89c6a');
  ctx.fillStyle = g; H.roundRect(ctx, x, y, w, 22, 11); ctx.fill();
  ctx.fillStyle = '#6b4a2a'; ctx.beginPath(); ctx.arc(x, y + 11, 9, 0, Math.PI * 2); ctx.arc(x + w, y + 11, 9, 0, Math.PI * 2); ctx.fill();
}

function scribble(ctx, x, y, w, seed) {
  ctx.beginPath(); ctx.moveTo(x, y);
  const n = Math.max(6, Math.floor(w / 18));
  for (let i = 1; i <= n; i++) ctx.lineTo(x + (w * i) / n, y + Math.sin(i * 1.7 + seed) * 5 + ((i + seed) % 3 === 0 ? -7 : 0));
  ctx.stroke();
}

function magnifier(ctx, H, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.5);
  ctx.fillStyle = '#4a3326'; H.roundRect(ctx, -9, 40, 18, 70, 8); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.fillStyle = 'rgba(200,230,255,0.22)'; ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = '#c9a25a'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-14, -14, 14, Math.PI, 1.5 * Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke();
  ctx.restore();
}

function heart(ctx, x, y, r, color) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(0, r * 0.9);
  ctx.bezierCurveTo(-r * 1.4, -r * 0.1, -r * 0.7, -r * 1.1, 0, -r * 0.45);
  ctx.bezierCurveTo(r * 0.7, -r * 1.1, r * 1.4, -r * 0.1, 0, r * 0.9);
  ctx.fill(); ctx.restore();
}

function spot(ctx, x, y, S, a) {
  const { H, ACC } = S;
  ctx.save(); ctx.globalAlpha *= a;
  const g = ctx.createLinearGradient(0, y - 420, 0, y);
  g.addColorStop(0, H.rgba(ACC, 0)); g.addColorStop(1, H.rgba(ACC, 0.28));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 30, y - 420); ctx.lineTo(x + 30, y - 420); ctx.lineTo(x + 90, y); ctx.lineTo(x - 90, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = H.rgba(ACC, 0.3); ctx.beginPath(); ctx.ellipse(x, y, 90, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// comedy-mask tag ("ACTOR") above a head
function maskTag(ctx, S, x, y, p) {
  const { H, ACC } = S;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = 'rgba(8,10,20,0.88)'; ctx.fill(); ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#f4f1e8'; ctx.beginPath(); ctx.ellipse(0, 0, 17, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10131f'; ctx.beginPath(); ctx.ellipse(-6, -5, 4, 3, 0, 0, Math.PI * 2); ctx.ellipse(6, -5, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#10131f'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 4, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();
}

function banner(ctx, S, x, y, p, text) {
  const { H, ACC } = S;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  ctx.font = H.font('display', 40);
  const w = Math.min(760, ctx.measureText(text.toUpperCase()).width + 80);
  ctx.fillStyle = H.mixHex(ACC, '#000000', 0.35); ctx.beginPath(); ctx.moveTo(-w / 2 - 30, -10); ctx.lineTo(-w / 2, -10); ctx.lineTo(-w / 2, 40); ctx.lineTo(-w / 2 - 30, 40); ctx.lineTo(-w / 2 - 16, 15); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(w / 2 + 30, -10); ctx.lineTo(w / 2, -10); ctx.lineTo(w / 2, 40); ctx.lineTo(w / 2 + 30, 40); ctx.lineTo(w / 2 + 16, 15); ctx.closePath(); ctx.fill();
  H.roundRect(ctx, -w / 2, -34, w, 68, 8); ctx.fillStyle = ACC; ctx.fill();
  ctx.fillStyle = '#10131f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const f = H.fitText(ctx, text.toUpperCase(), 'display', 40, 24, w - 40); ctx.fillText(f.text, 0, 3);
  ctx.restore();
}

// deterministic OCR-garble of a string (changes ~8x/s)
function garble(s, t, H) {
  const k = Math.floor(t * 8), junk = '~#@1l|!;:%&?0';
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === ' ') { out += ' '; continue; }
    const h = H.hash(i * 31 + k, 5);
    out += h < 0.45 ? junk[Math.floor(H.hash(i, k) * junk.length)] : c;
  }
  return out;
}
