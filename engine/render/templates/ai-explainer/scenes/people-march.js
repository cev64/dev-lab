// Scene "people-march" (full frame, one beat per mode; promoted to the library from the 2026-12-06 "a London march
// demanding a public say over AI" explainer). A peaceful city street march for a say over AI, told with generic kit people
// carrying plain placards in our own short wording (no real slogans, no names, no flags, no logos). A generic dusk
// city: skyline + a scrolling row of terraced shop fronts. Modes:
//   hook     (cold open, ~3.5 s): the crowd already marching at frame 0 towards a glowing data centre on the right
//            (`dcLabel` pill); placards pump up, `banner` raised; a place pill (`place`) pops at ~0.4 s.
//            `signs` / `icons` (7 entries, front marchers left to right; null = none; "A|B" = two lines; icons
//            leaf | data | jobs | bolt | nodc) override the placards in hook and route.
//   route    (~10-15 s): route strip on top (`from` pin -> `to` pin, line draws between fromCue and toCue) while the
//            crowd walks; the street slows and a generic stone government front (black door, lantern) arrives on
//            toCue; then one pill slot below the strip shows `slots` [{text, cue, accent}] in turn (date, name, size).
//   assembly (~10-12 s): phase 1: a big rulebook between ordinary people (left, cheer on peopleCue) and a company
//            tower (right, dims + struck label on techCue); phase 2 (from tableCue): a round table of people, a
//            document writes itself, `tableLabel` pill, warning marks pop (riskCue), the document flies up into a
//            `sendLabel` pill (sendCue).
//   pause    (~8 s): a new data centre rising inside scaffolding; on pauseCue the build freezes and a big pause sign
//            lands; `what` pill (whatCue); townspeople walk to the fence with "say" bubbles (sayCue), `until` pill.
//   worries  (~10-12 s): three marchers raise icon placards (leaf | data | jobs) with a word on cue (`items`
//            [{icon, text, cue}]); then a verbatim quote card on top (quote, by, quoteCue).
//   split    (~7-9 s): two groups either side of a dashed line: right group (`right` {sign, label}) from the start,
//            question pill (`question`, qCue), left group walks in (leftCue) with its label (leftLabelCue).
// Cues are narration words ("word#n" = nth+1 time in the scene) or seconds; fallbacks are fractions of the scene.
// params: mode, place, dcLabel, banner, signs, icons; route: from, to, slots, fromCue, toCue, sizeCue; assembly: book,
// people, tech, tableLabel, sendLabel + cues; pause: title, what, say, until + cues; worries: items, quote, by,
// quoteCue; split: left, right ({sign, label}), question, qCue, leftCue, leftLabelCue, pumpCue.
// Defaults are generic placeholders: pass the story's place, names, dates and verbatim quote. Pills slide to stay
// inside x 135-840; placard and banner text stays inside it too.
// Fits: protests and marches about AI / tech / data centres, public-say or citizens'-assembly demands, "two camps".
export default function draw(ctx, t, info) {
  const H = info.helpers, K = safeKit(H), P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, rgba, mixHex, easeOutCubic } = H;
  const TAU = Math.PI * 2;
  const cue = (v, frac) => {
    if (typeof v === 'number') return v;
    if (typeof v === 'string' && v) { const [w, n] = v.split('#'); const s = info.timeOf(w, n ? parseInt(n, 10) : 0); if (s != null) return s; }
    return D * frac;
  };
  const mode = P.mode || 'hook';
  const GY = 1000;
  const pill = (x, y, k, o) => { if (k > 0.05) K.drawLabel(ctx, x, y, Math.min(1.2, k), o); };
  const pop = (at, d = 0.45) => (t < at ? 0 : K.popIn(t - at, 0, d));

  // ------------------------------------------------------------------ shared drawing
  const SHOP = ['#6b4a45', '#4f5a74', '#7a5a48', '#5a4e6e', '#4d6360', '#74504f'];
  const AWN = ['#c9785f', '#5f86c9', '#7fae6a', '#c9a25f'];
  // a row of 2-storey terraced shop fronts above the pavement, scrolled left by `scroll` px
  const shops = (scroll) => {
    const W = 230, span = W * 6;
    const x0 = -(((scroll % span) + span) % span);
    for (let rep = 0; rep < 3; rep++) for (let i = 0; i < 6; i++) {
      const x = x0 + rep * span + i * W;
      if (x > 1300 || x + W < -220) continue;
      const top = GY - 300 - (i % 2) * 30, col = SHOP[i];
      ctx.fillStyle = col; ctx.fillRect(x, top, W - 6, GY - top);
      ctx.fillStyle = mixHex(col, '#000000', 0.25); ctx.fillRect(x + W - 20, top, 14, GY - top);
      ctx.fillStyle = mixHex(col, '#ffffff', 0.15); ctx.fillRect(x - 4, top - 10, W + 2, 14);
      // upper sash windows
      for (let c = 0; c < 3; c++) {
        const on = H.hash(i * 7 + c + rep * 3, 11) > 0.4;
        roundRect(ctx, x + 22 + c * 66, top + 30, 44, 64, 4); ctx.fillStyle = on ? rgba('#ffd98a', 0.78) : '#1e1c30'; ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 22 + c * 66, top + 60, 44, 4);
      }
      // shop window + awning
      ctx.fillStyle = rgba('#ffe3a8', 0.55); ctx.fillRect(x + 18, GY - 150, W - 70, 130);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 18 + (W - 70) / 2, GY - 150, 4, 130);
      ctx.fillStyle = '#2a2638'; ctx.fillRect(x + W - 48, GY - 150, 30, 150);
      const aw = AWN[i % 4];
      ctx.beginPath(); ctx.moveTo(x + 8, GY - 176); ctx.lineTo(x + W - 14, GY - 176); ctx.lineTo(x + W - 4, GY - 146); ctx.lineTo(x - 2, GY - 146); ctx.closePath();
      ctx.fillStyle = aw; ctx.fill();
      for (let k = 0; k < 6; k++) { ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(x + 8 + k * (W - 22) / 6, GY - 176, (W - 22) / 12, 30); }
    }
  };
  const backdrop = (scroll) => {
    K.world.city(ctx, { t, time: 'dusk', groundY: GY });
    shops(scroll);
    // kerb line moving with the street
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(-200, GY, 1480, 6);
  };
  const SIGN_COLS = ['#f2f4fa', '#ffd2a8', '#c9e8ff', '#e8d6ff'];
  // a placard held up at (x, feet): content = text ("A|B" two lines) or icon kind
  const placard = (x, feet, s, i, content, raise, o = {}) => {
    const w = o.w || 150, h = o.h || 100;
    ctx.save(); ctx.translate(x, feet); ctx.scale(s, s);
    const by = lerp(-150, -262, raise) + Math.sin(t * 3 + i * 1.7) * 5 * (o.still ? 0.3 : 1);
    ctx.lineCap = 'round'; ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(16, by); ctx.lineTo(16, by + 104); ctx.stroke();
    ctx.translate(16, by - h / 2 + 6); ctx.rotate(Math.sin(t * 2 + i) * 0.04);
    roundRect(ctx, -w / 2, -h / 2, w, h, 10); ctx.fillStyle = o.color || SIGN_COLS[i % 4]; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = o.ring ? ACC : 'rgba(20,24,40,0.25)'; ctx.stroke();
    ctx.fillStyle = '#20243a'; ctx.strokeStyle = '#20243a';
    const icon = o.icon;
    let textY = 0;
    if (icon) {
      const iy = content ? -18 : 0;
      ctx.save(); ctx.translate(0, iy);
      if (icon === 'leaf') {
        ctx.fillStyle = '#2f8f5a'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 34, 0.6, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#e8f5ec'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-14, 20); ctx.lineTo(14, -20); ctx.stroke();
      } else if (icon === 'data') {
        roundRect(ctx, -24, -30, 48, 60, 6); ctx.fillStyle = '#3d4a78'; ctx.fill();
        ctx.fillStyle = '#c9e8ff'; for (let k = 0; k < 3; k++) ctx.fillRect(-14, -18 + k * 12, 28, 5);
        roundRect(ctx, 4, 6, 28, 24, 4); ctx.fillStyle = '#d64b3f'; ctx.fill();
        ctx.strokeStyle = '#d64b3f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(18, 6, 9, Math.PI, 0); ctx.stroke();
      } else if (icon === 'jobs') {
        roundRect(ctx, -32, -18, 64, 44, 6); ctx.fillStyle = '#8a5a3a'; ctx.fill();
        ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 5; roundRect(ctx, -12, -30, 24, 16, 4); ctx.stroke();
        ctx.fillStyle = '#c9a25f'; ctx.fillRect(-32, -2, 64, 5);
      } else if (icon === 'bolt') {
        ctx.beginPath(); ctx.moveTo(8, -30); ctx.lineTo(-16, 4); ctx.lineTo(0, 4); ctx.lineTo(-8, 30); ctx.lineTo(18, -6); ctx.lineTo(2, -6); ctx.closePath(); ctx.fill();
      } else if (icon === 'nodc') {
        roundRect(ctx, -24, -24, 48, 48, 6); ctx.lineWidth = 5; ctx.stroke();
        for (let k = 0; k < 3; k++) ctx.fillRect(-14, -14 + k * 12, 28, 5);
        ctx.strokeStyle = '#d64b3f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 33, 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-23, -23); ctx.lineTo(23, 23); ctx.stroke();
      }
      ctx.restore();
      textY = 30;
    }
    if (content) {
      const lines = String(content).split('|');
      let fs = o.fs || (lines.length > 1 ? 30 : 36); ctx.font = H.font('display', fs);
      while (fs > 18 && Math.max(...lines.map((l) => ctx.measureText(l).width)) > w - 18) { fs -= 2; ctx.font = H.font('display', fs); }
      ctx.fillStyle = '#20243a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      lines.forEach((l, j) => ctx.fillText(l, 0, textY + 2 + (j - (lines.length - 1) / 2) * fs * 1.05));
    }
    ctx.restore();
  };
  const PEOPLE = [
    { skin: 2, hair: 0, hs: 'curly', shirt: 2 }, { skin: 0, hair: 2, hs: 'long', shirt: 3 }, { skin: 4, hair: 0, hs: 'short', shirt: 1 },
    { skin: 1, hair: 3, hs: 'bun', shirt: 0 }, { skin: 3, hair: 1, hs: 'short', shirt: 4 }, { skin: 1, hair: 4, hs: 'long', shirt: 2 },
    { skin: 0, hair: 1, hs: 'none', shirt: 3 }, { skin: 2, hair: 2, hs: 'bun', shirt: 4 }, { skin: 4, hair: 3, hs: 'curly', shirt: 0 },
  ];
  const person = (x, f, s, i, o = {}) => {
    const p = PEOPLE[i % PEOPLE.length];
    K.drawPerson(ctx, x, f, s, { t, pose: o.pose || 'stand', walk: o.walking ? t + i * 0.13 : null, mood: o.mood || 'neutral', skin: p.skin, hair: p.hair, hairStyle: p.hs, shirt: p.shirt, seed: i * 5 + 1, talk: o.talk || 0, flip: o.flip, look: o.look });
  };
  const DEF_SIGNS = [null, null, null, null, null, null, null];   // route: icons only (slot 0 sits at the screen edge)
  const DEF_ICONS = ['leaf', 'bolt', null, 'nodc', null, 'nodc', 'bolt'];
  // crowd: back row silhouettes + front row of 7 people; banner across front marchers 2 and 4
  const crowd = (cx, feet, s, opts = {}) => {
    const walking = opts.walking !== false, raise = opts.raise == null ? 1 : opts.raise;
    const signs = opts.signs || DEF_SIGNS, icons = opts.icons || DEF_ICONS, banner = opts.banner;
    const dens = opts.density == null ? 1 : opts.density;
    for (let i = 0; i < 18; i++) {
      if (H.hash(i, 23) > dens) continue;
      const x = cx - 520 + i * 60 + (H.hash(i, 21) - 0.5) * 20;
      if (opts.backMax != null && x > opts.backMax) continue;
      const b = walking ? Math.abs(Math.sin(t * 5.6 + i)) * 5 : Math.sin(t * 2 + i) * 2;
      ctx.fillStyle = mixHex('#2a2540', '#3b3456', H.hash(i, 22));
      ctx.beginPath(); ctx.arc(x, feet - 150 * s - b, 26 * s, 0, TAU); ctx.fill();
      roundRect(ctx, x - 30 * s, feet - 128 * s - b, 60 * s, 100 * s, 18 * s); ctx.fill();
      if (i % 3 === 1) {
        const py = feet - 236 * s - b + Math.sin(t * 2.6 + i) * 3;
        ctx.fillStyle = '#8a6a4a'; ctx.fillRect(x - 2, py + 30, 4, 56 * s);
        roundRect(ctx, x - 36 * s, py - 12, 72 * s, 48 * s, 6); ctx.fillStyle = rgba(SIGN_COLS[i % 4], 0.55); ctx.fill();
      }
    }
    const xs = [-380, -265, -150, -30, 90, 210, 330];
    xs.forEach((dx, i) => {
      const x = cx + dx, f = feet + 28 + (i % 2) * 8;
      person(x, f, s, i, { walking, mood: opts.mood });
      const isBanner = banner && (i === 2 || i === 4);
      // a text placard whose board would leave x 135-840 is drawn blank (keeps text inside the safe box)
      const px = x + 16 * s, txt = signs[i] && px - 75 * s >= 135 && px + 75 * s <= 840 ? signs[i] : null;
      if (!isBanner && (txt || icons[i])) placard(x, f, s, i, txt, raise, { icon: icons[i] });
    });
    if (banner) {
      const xa = cx - 150 + 16 * s, xb = cx + 90 + 16 * s, f = feet + 28;
      const top = f - lerp(200, 335, raise) * s, hgt = 96;
      ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 8;
      [xa, xb].forEach((bx) => { ctx.beginPath(); ctx.moveTo(bx, top - 10); ctx.lineTo(bx, f - 120 * s); ctx.stroke(); });
      const L = Math.max(140, xa - 10), R = Math.min(835, xb + 10), wv = (u) => Math.sin(t * 3 + u * 6) * 5;
      ctx.beginPath(); ctx.moveTo(L, top + wv(0));
      for (let u = 0; u <= 1.0001; u += 0.1) ctx.lineTo(lerp(L, R, u), top + wv(u));
      for (let u = 1; u >= -0.0001; u -= 0.1) ctx.lineTo(lerp(L, R, u), top + hgt + wv(u));
      ctx.closePath(); ctx.fillStyle = '#f4f1e8'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = ACC; ctx.stroke();
      const words = banner.split(' '), half = Math.ceil(words.length / 2);
      const lines = words.length > 1 ? [words.slice(0, half).join(' '), words.slice(half).join(' ')] : [banner];
      let fs = 36; ctx.font = H.font('display', fs);
      while (fs > 20 && Math.max(...lines.map((l) => ctx.measureText(l).width)) > R - L - 24) { fs -= 2; ctx.font = H.font('display', fs); }
      ctx.fillStyle = '#1a1d30'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      lines.forEach((l, j) => ctx.fillText(l, (L + R) / 2, top + hgt / 2 + wv(0.5) + (j - (lines.length - 1) / 2) * fs * 1.05));
      ctx.restore();
    }
  };
  // generic stone government front with a black door and a lantern (bottom-centre x, GY)
  const govFront = (x, s) => {
    ctx.save(); ctx.translate(x, GY); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 420);
    ctx.fillStyle = '#4a3f3c'; ctx.fillRect(-200, -420, 400, 420);
    ctx.fillStyle = '#3b3230'; for (let r = 0; r < 14; r++) ctx.fillRect(-200, -420 + r * 30, 400, 2);
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(-206, -430, 412, 16);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      roundRect(ctx, -160 + c * 120, -390 + r * 120, 70, 90, 4); ctx.fillStyle = rgba('#ffd98a', 0.7); ctx.fill();
      ctx.fillStyle = '#e8e2d6'; ctx.fillRect(-166 + c * 120, -300 + r * 120, 82, 8);
    }
    // door + fanlight + lantern
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(-66, -170, 132, 170);
    roundRect(ctx, -52, -150, 104, 150, 4); ctx.fillStyle = '#111320'; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -150, 52, Math.PI, 0); ctx.fillStyle = rgba('#ffd98a', 0.55); ctx.fill();
    ctx.fillStyle = '#c9a25f'; ctx.beginPath(); ctx.arc(30, -80, 6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#20202c'; ctx.fillRect(-4, -236, 8, 30); roundRect(ctx, -20, -210, 40, 50, 8); ctx.fill();
    K.glow(ctx, 0, -186, 70, '#ffd98a', 0.55);
    ctx.fillStyle = rgba('#ffe3a8', 0.9); roundRect(ctx, -12, -202, 24, 34, 5); ctx.fill();
    // railings
    ctx.strokeStyle = '#15161f'; ctx.lineWidth = 5;
    for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(-196 + k * 18, 0); ctx.lineTo(-196 + k * 18, -60); ctx.stroke(); ctx.beginPath(); ctx.moveTo(196 - k * 18, 0); ctx.lineTo(196 - k * 18, -60); ctx.stroke(); }
    ctx.fillStyle = '#15161f'; ctx.fillRect(-200, -62, 128, 6); ctx.fillRect(72, -62, 128, 6);
    ctx.restore();
  };
  const glassCard = (x, y, w, h, a) => {
    ctx.save(); ctx.globalAlpha = a;
    roundRect(ctx, x, y, w, h, 22); ctx.fillStyle = 'rgba(10,12,24,0.9)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = rgba(ACC, 0.8); ctx.stroke();
    ctx.restore();
  };

  // ------------------------------------------------------------------ modes
  if (mode === 'hook') {
    // cold open: marching at frame 0, signs pump up fast, place pill at ~0.4 s
    const scroll = t * 70;
    K.camera(ctx, t, [{ t: 0, zoom: 1.06, x: 470, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 735 }]);
    backdrop(scroll);
    const dcx = 830 - t * 18;
    K.drawDataCenter(ctx, dcx, GY + 6, 1.2, { t, activity: 0.95 });
    pill(dcx, GY - 262, pop(0.9), { text: P.dcLabel || 'Data center', size: 26 });
    const raise = 0.55 + 0.45 * smooth(clamp((t - 0.05) / 0.9));
    crowd(300, GY, 1.0, { walking: true, raise, banner: P.banner || 'OUR SAY ON AI', mood: 'happy', backMax: 660, signs: P.signs || [null, null, null, null, null, 'PEOPLE|FIRST', null], icons: P.icons || ['bolt', 'bolt', null, null, null, null, null] });
    pill(487, 520, pop(0.35), { text: P.place || 'City', size: 28, accent: true, dot: false });
  } else if (mode === 'route') {
    const tFrom = cue(P.fromCue, 0.18), tTo = cue(P.toCue, 0.42);
    // street scroll: constant speed, easing to a stop at tTo (the gov front arrives at screen x 790)
    const v = 80, dec = 1.4, tS = Math.max(0, tTo - dec);
    const pos = (u) => (u < tS ? v * u : v * tS + v * (Math.min(u, tTo) - tS) - (v / (2 * dec)) * Math.pow(Math.min(u, tTo) - tS, 2));
    const scroll = pos(t), stopAt = pos(tTo);
    const walking = t < tTo - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 520, y: 740 }]);
    backdrop(scroll);
    const gx = 790 + (stopAt - scroll);
    if (gx < 1350) govFront(gx, 0.95);
    const arrived = smooth(clamp((t - tTo) / 0.6));
    crowd(390, GY, 1.04, { walking, raise: 0.75 + 0.25 * arrived, banner: P.banner || 'OUR SAY ON AI', signs: P.signs, icons: P.icons, mood: 'happy', density: lerp(0.6, 1, smooth(clamp((t - cue(P.sizeCue, 0.85)) / 0.8))) });
    // route strip
    const A = { x: 300, y: 560 }, B = { x: 690, y: 560 };
    const kA = pop(Math.max(0.1, tFrom - 0.5)), kB = pop(Math.max(0.3, tTo - 1.0));
    const prog = smooth(clamp((t - tFrom) / Math.max(0.5, tTo - tFrom)));
    if (kA > 0.05) {
      ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([2, 18]); ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = ACC; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(lerp(A.x, B.x, prog), A.y); ctx.stroke();
      ctx.restore();
      [A, B].forEach((p, i) => {
        const k = i ? kB : kA; if (k <= 0.05) return;
        ctx.save(); ctx.translate(p.x, p.y); ctx.scale(k, k);
        ctx.beginPath(); ctx.arc(0, 0, 16, 0, TAU); ctx.fillStyle = i && prog < 1 ? '#ffffff' : ACC; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = '#0d0f1c'; ctx.stroke(); ctx.restore();
      });
      // marcher dot travelling the route
      const mx = lerp(A.x, B.x, prog);
      K.glow(ctx, mx, A.y, 40, ACC, 0.6); ctx.beginPath(); ctx.arc(mx, A.y, 10, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill();
    }
    pill(A.x, A.y - 30, kA, { text: P.from || 'Start', size: 24 });
    pill(B.x, B.y - 30, kB, { text: P.to || 'Finish', size: 24 });
    // one pill slot under the strip; each slot replaces the previous one
    const slots = P.slots || [];
    const times = slots.map((s, i) => cue(s.cue, 0.2 + i * 0.2) - 0.15);
    slots.forEach((s, i) => {
      const t0 = times[i], t1 = i + 1 < slots.length ? times[i + 1] : 1e9;
      if (t < t0) return;
      const out = 1 - smooth(clamp((t - t1) / 0.25));
      const k = pop(t0) * out;
      pill(487, 670, k, { text: s.text, size: s.size || 28, accent: !!s.accent, dot: !s.accent });
    });
  } else if (mode === 'assembly') {
    const tPeople = cue(P.peopleCue, 0.25), tTech = cue(P.techCue, 0.38), tTable = cue(P.tableCue, 0.47);
    const tRisk = cue(P.riskCue, 0.75), tSend = cue(P.sendCue, 0.82);
    const x2 = smooth(clamp((t - (tTable - 0.35)) / 0.5)); // crossfade to phase 2
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 487, y: 745 }]);
    K.world.room(ctx, { t, time: 'dusk', window: true, lamp: true, picture: false, plant: true });
    if (x2 < 1) {
      ctx.save(); ctx.globalAlpha = 1 - x2;
      // rulebook in the middle on a lectern
      K.drawLectern(ctx, 487, 1030, 1.0);
      const open = smooth(clamp((t - 0.2) / 0.8));
      K.drawRulebook(ctx, 487, 812, 1.05, { open, title: P.book || 'AI RULES' });
      // ordinary people (left)
      const cheer = t > tPeople;
      [150, 260, 365].forEach((x, i) => person(x, 1035, 1.0, i + 1, { pose: cheer && i !== 1 ? 'cheer' : 'stand', mood: cheer ? 'happy' : 'neutral' }));
      pill(258, 700, pop(tPeople - 0.15), { text: P.people || 'Ordinary people', size: 26, accent: true });
      // company tower (right): dims and its pill is struck on techCue
      const dim = smooth(clamp((t - tTech) / 0.5));
      K.drawBuilding(ctx, 760, 1035, 0.78, { t, color: '#4f7f9a', floors: 7, lit: lerp(0.7, 0.15, dim) });
      if (dim > 0) { ctx.save(); ctx.globalAlpha = 0.45 * dim; ctx.fillStyle = '#05060c'; ctx.fillRect(660, 640, 200, 400); ctx.restore(); }
      const kT = pop(Math.max(0.4, tTech - 0.9));
      pill(760, 600, kT, { text: P.tech || 'Big tech', size: 26 });
      if (dim > 0 && kT > 0.5) {
        ctx.save(); ctx.strokeStyle = '#ff6b5e'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(680, 578); ctx.lineTo(lerp(680, 840, dim), 578 - 4 * dim); ctx.stroke(); ctx.restore();
      }
      // arrow people -> book
      if (cheer) {
        const k = smooth(clamp((t - tPeople) / 0.5));
        ctx.save(); ctx.strokeStyle = ACC; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(300, 760); ctx.lineTo(lerp(300, 395, k), lerp(760, 735, k)); ctx.stroke(); ctx.restore();
      }
      ctx.restore();
    }
    if (x2 > 0) {
      ctx.save(); ctx.globalAlpha = x2;
      // people around a round table (standing behind it), the table hides their legs
      const seats = [[230, 905, 0.92], [350, 880, 0.88], [487, 872, 0.86], [624, 880, 0.88], [744, 905, 0.92]];
      const talking = (i) => (Math.floor((t - tTable) / 1.2) % 5 === i ? info.env : 0);
      seats.forEach(([x, f, s], i) => person(x, f, s, i + 3, { pose: t > tSend && i % 2 === 0 ? 'cheer' : (t > tRisk && i === 2 ? 'point' : 'stand'), talk: talking(i), mood: 'neutral' }));
      ctx.save(); ctx.beginPath(); ctx.ellipse(487, 935, 330, 80, 0, 0, TAU); ctx.fillStyle = '#6a4a3a'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(487, 925, 330, 74, 0, 0, TAU); ctx.fillStyle = '#8a6448'; ctx.fill();
      ctx.fillStyle = '#5a3e30'; ctx.fillRect(470, 990, 34, 50); ctx.restore();
      // the recommendations document on the table, writing itself, then flying up into the send pill
      const fly = smooth(clamp((t - tSend) / 0.7));
      const lines = Math.floor(clamp((t - tTable) / Math.max(0.5, tSend - tTable)) * 6);
      if (fly < 1) {
        const dx = lerp(487, 700, fly), dy = lerp(950, 650, fly), ds = lerp(0.85, 0.3, fly);
        ctx.save(); ctx.globalAlpha = x2 * (1 - fly * 0.8);
        ctx.translate(dx, dy); ctx.rotate(lerp(-0.12, 0.2, fly)); K.drawDocument(ctx, 0, 0, ds, { lines, shadow: false }); ctx.restore();
      }
      // risk marks over the table
      if (t > tRisk) [[380, 760], [600, 750]].forEach(([x, y], i) => { const k = pop(tRisk + i * 0.2); if (k > 0) K.drawWarning(ctx, x, y, 0.55 * k, { pulse: Math.sin(t * 4) * 0.5 + 0.5 }); });
      pill(487, 560, pop(tTable + 0.3), { text: P.tableLabel || 'Panel of citizens', size: 30, accent: true });
      pill(700, 680, pop(tSend + 0.5), { text: P.sendLabel || 'Recommends rules', size: 24, dot: true });
      ctx.restore();
    }
  } else if (mode === 'pause') {
    const tPause = cue(P.pauseCue, 0.15), tWhat = cue(P.whatCue, 0.38), tSay = cue(P.sayCue, 0.8);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.05, x: 500, y: 745 }]);
    K.world.city(ctx, { t, time: 'night', groundY: GY });
    // site: dirt mound, scaffolding, the data centre rising (clipped from the bottom)
    ctx.fillStyle = '#3a2f2c'; ctx.beginPath(); ctx.ellipse(590, GY + 6, 420, 40, 0, Math.PI, 0); ctx.fill();
    const build = t < tPause ? lerp(0.35, 0.62, smooth(clamp(t / Math.max(0.3, tPause)))) : 0.62;
    const DCX = 600, DCS = 1.45, dcH = 230 * DCS;
    ctx.save(); ctx.beginPath(); ctx.rect(DCX - 260, GY + 20 - dcH * build, 520, dcH * build + 10); ctx.clip();
    K.drawDataCenter(ctx, DCX, GY + 12, DCS, { t, activity: t > tWhat ? 0.95 : 0.4 });
    ctx.restore();
    // ghost outline of the rest
    ctx.save(); ctx.setLineDash([12, 12]); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4;
    roundRect(ctx, DCX - 240, GY + 12 - 160 * DCS, 480, 160 * DCS, 18); ctx.stroke(); ctx.restore();
    // scaffolding poles
    ctx.strokeStyle = '#c9a25f'; ctx.lineWidth = 6;
    for (let k = 0; k < 6; k++) { const x = DCX - 260 + k * 104; ctx.beginPath(); ctx.moveTo(x, GY + 10); ctx.lineTo(x, GY - 270); ctx.stroke(); }
    for (let r = 0; r < 4; r++) { ctx.beginPath(); ctx.moveTo(DCX - 266, GY - 50 - r * 70); ctx.lineTo(DCX + 266, GY - 50 - r * 70); ctx.stroke(); }
    // site fence (front, left half)
    ctx.fillStyle = 'rgba(200,210,230,0.18)'; ctx.fillRect(60, GY - 70, 300, 70);
    ctx.strokeStyle = 'rgba(220,230,250,0.45)'; ctx.lineWidth = 2;
    for (let k = 0; k <= 15; k++) { ctx.beginPath(); ctx.moveTo(60 + k * 20, GY); ctx.lineTo(60 + k * 20 + 20, GY - 70); ctx.stroke(); ctx.beginPath(); ctx.moveTo(60 + k * 20 + 20, GY); ctx.lineTo(60 + k * 20, GY - 70); ctx.stroke(); }
    // the pause sign slams onto the site
    const land = clamp((t - tPause + 0.1) / 0.5);
    if (land > 0) {
      const sc = 1 + 1.2 * Math.pow(1 - easeOutCubic(clamp(land / 0.7)), 2);
      ctx.save(); ctx.translate(DCX, 720); ctx.scale(sc, sc); ctx.globalAlpha = clamp(land / 0.3);
      K.glow(ctx, 0, 0, 160, ACC, 0.35);
      ctx.beginPath(); ctx.arc(0, 0, 84, 0, TAU); ctx.fillStyle = ACC; ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = '#0d0f1c'; ctx.stroke();
      ctx.fillStyle = '#0d0f1c'; roundRect(ctx, -32, -40, 22, 80, 6); ctx.fill(); roundRect(ctx, 10, -40, 22, 80, 6); ctx.fill();
      ctx.restore();
    }
    pill(487, 540, pop(tPause - 0.1), { text: P.title || 'Pause new builds', size: 30, accent: true });
    pill(DCX, 860, pop(tWhat - 0.1), { text: P.what || 'Computer warehouses', size: 24, dot: true });
    // townspeople walk to the fence and ask for a say
    const walkIn = smooth(clamp((t - (tSay - 1.1)) / 1.0));
    if (walkIn > 0) {
      [[110, 0], [210, 1], [310, 2]].forEach(([x, i]) => {
        const xx = lerp(x - 320, x, walkIn);
        person(xx, 1040, 1.0, i + 5, { walking: walkIn < 1, mood: 'neutral', talk: t > tSay ? info.env * 0.6 : 0 });
      });
      const kb = pop(tSay - 0.1);
      if (kb > 0) K.drawSpeechBubble(ctx, 200, 745, 1, { text: P.say || 'Our say?', size: 28, tail: 'center', pop: kb });
      pill(487, 620, pop(tSay + 0.1), { text: P.until || 'Until a condition is met', size: 26 });
    }
  } else if (mode === 'worries') {
    const items = P.items || [{ icon: 'leaf', text: 'PLANET' }, { icon: 'data', text: 'DATA' }, { icon: 'jobs', text: 'JOBS' }];
    const tQ = cue(P.quoteCue, 0.75);
    K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 760 }, { t: D, zoom: 1.0, x: 487, y: 735 }]);
    backdrop(t * 12);
    crowd(487, GY - 30, 0.8, { walking: false, raise: 0.6, density: 0.8, signs: [], icons: [] });
    const xs = [240, 487, 724];   // placards (170 wide) stay inside x 135-840
    items.slice(0, 3).forEach((it, i) => {
      const at = cue(it.cue, 0.2 + i * 0.12) - 0.15;
      const r = t < at ? 0 : easeOutCubic(clamp((t - at) / 0.45));
      const f = 1045;
      person(xs[i], f, 1.1, [1, 4, 8][i], { mood: r > 0 ? 'happy' : 'neutral' });
      if (r <= 0) placard(xs[i], f, 1.1, i, null, 0, { w: 170, h: 150, color: '#c8c2b4' });
      else placard(xs[i], f, 1.1, i, it.text, 0.8 * r, { icon: it.icon, w: 170, h: 150, ring: r > 0.9 && t < at + 1.2 });
    });
    // verbatim quote card (text only)
    const kq = smooth(clamp((t - (tQ - 0.35)) / 0.4));
    if (kq > 0) {
      const y0 = lerp(420, 440, kq);
      glassCard(150, y0, 675, 190, kq);
      ctx.save(); ctx.globalAlpha = kq;
      ctx.fillStyle = ACC; ctx.font = H.font('display', 72); ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('“', 172, y0 + 4);
      const q = P.quote || 'Quote goes here.';
      let fs = 34; ctx.font = H.font('bold', fs);
      let lines = H.wrap(ctx, q, 'bold', fs, 560);
      while (lines.length > 2 && fs > 24) { fs -= 2; ctx.font = H.font('bold', fs); lines = H.wrap(ctx, q, 'bold', fs, 560); }
      ctx.fillStyle = '#ffffff'; ctx.textBaseline = 'alphabetic';
      lines.forEach((l, j) => ctx.fillText(l, 236, y0 + 62 + j * fs * 1.2));
      ctx.font = H.font('ui', 24); ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText('— ' + (P.by || 'Speaker, to Outlet'), 236, y0 + 62 + lines.length * fs * 1.2 + 14);
      ctx.restore();
    }
  } else if (mode === 'split') {
    const tQ = cue(P.qCue, 0.15), tL = cue(P.leftCue, 0.35), tLL = cue(P.leftLabelCue, 0.55), tPump = cue(P.pumpCue, 0.85);
    const L = Object.assign({ sign: 'SLOW|DOWN', label: 'Group A' }, P.left), R = Object.assign({ sign: 'OUR|SAY', label: 'Group B' }, P.right);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 735 }, { t: D, zoom: 1.04, x: 487, y: 745 }]);
    backdrop(0);
    ctx.fillStyle = 'rgba(5,6,14,0.35)'; ctx.fillRect(-200, -200, 1480, 2400);
    // divider
    ctx.save(); ctx.setLineDash([16, 14]); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(487, 600); ctx.lineTo(487, 1040); ctx.stroke(); ctx.restore();
    const pump = (at) => (t > at ? 0.85 + 0.15 * Math.abs(Math.sin((t - at) * 5)) * Math.exp(-(t - at) * 1.2) : 0.85);
    // groups sit so their placards (108 wide) stay inside x 135-840 and off the divider
    [555, 660, 765].forEach((x, i) => { person(x, 1040, 0.98, i + 2, { mood: 'happy', flip: true }); placard(x, 1040, 0.98, i, R.sign, 0.85, { color: SIGN_COLS[(i + 1) % 4], w: 108, h: 96 }); });
    pill(670, 640, pop(0.2), { text: R.label, size: 24 });
    const walkIn = smooth(clamp((t - (tL - 0.3)) / 1.1));
    if (walkIn > 0) {
      [180, 290, 400].forEach((x, i) => {
        const xx = lerp(x - 420, x, walkIn);
        person(xx, 1040, 0.98, i + 5, { walking: walkIn < 1, mood: 'neutral' });
        placard(xx, 1040, 0.98, i + 2, L.sign, pump(tPump), { color: SIGN_COLS[(i + 2) % 4], w: 108, h: 96 });
      });
      pill(290, 640, pop(tLL), { text: L.label, size: 24 });
    }
    pill(487, 540, pop(tQ - 0.1), { text: P.question || 'How far to go?', size: 30, accent: true });
  }
}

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
