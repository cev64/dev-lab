// Scene "ai-off-search" (full frame, one beat per mode). First used 2026-12-20 (a digital-rights group's free
// browser extension that hides AI summaries on search results pages, and its call for an off switch for everyone after
// a settlement gave schools an AI-free search mode).
// Fits: "a tool / setting hides the AI answer box on search", AI-off switches, opt-outs that only some users get,
// "AI and search are deeply integrated" arguments, which browsers / phones a tool works on, workaround caveats.
// Everything is generic: a dark browser window with text-only tabs and a generic puzzle-piece extension button, a light
// results page (query pill, a purple "AI summary" box with a sparkle glyph, plain link rows), no logos, no real
// people. Companies, groups and browsers appear only as TEXT. Defaults are neutral placeholders: pass the story's names.
// Cue params are narration words ("word#n" = (n+1)th time spoken in the scene) or scene seconds; without them fractions
// of D.
// modes (params.mode):
//  hook      cold open: night room, person beside a big browser whose results are covered by the AI box; the cursor
//            clicks the extension (~0.35 s), a lime sweep pushes the AI box off (~0.5-1.2 s), links rise, `tag` pill
//            ("JUST THE LINKS") + person cheers (~1.4 s). No cues.
//  story     same room: `group` pill (groupCue), the extension (`ext` "Just the Links") pops big then flies into the
//            toolbar button (extCue), `price` tag ("FREE", freeCue), sweep hides the AI box (hideCue), `engines` tabs
//            get lime checks (enginesCue), link rows light one by one (linksCue).
//  deal      dusk street: `company` tower and `agency` building, a cheque (`amount`) slides across (moneyCue), `agency`
//            pill (agencyCue; `ftcCue` still accepted), `charge` chip (chargeCue); on dealCue they lift away and a school rises with kids; a settings
//            card (`card`, row `row`) appears (schoolCue) and its toggle flips OFF (offCue); `dealTag` pill.
//  tangle    night: a SEARCH block chained to an AI block, jiggling; speech bubble `quote` + `quoteBy` pill (quoteCue);
//            a small school gets a toggle that flips OFF (switchCue); `only` pill + three people shrug with an
//            `others` bubble (onlyCue).
//  demand    dusk plaza: a person holds a placard (`placard`) under a `group` pill; three people walk in (everyoneCue);
//            check chips `asks` [2] land on loginCue / installCue; a check stamp `nowText` lands (nowCue).
//  browsers  night room: 6 mini browser windows named `browsers` pop on their spoken names (browserCues, default =
//            the names); two phones with `phones` names (phoneCue); a shield checks with `data` pill (dataCue).
//  caveat    night room: clean results page; a plaster patch on the address bar + `work` pill + warning (workCue);
//            small AI chips pop inside the page + `other` pill (otherCue); person shrugs.
// params: mode, query ("best pizza near me"), aiLabel ("AI summary"), tag ("JUST THE LINKS"), group ("Digital-rights
//   group"), ext ("Extension"), price ("FREE"), engines (["Search A", "Search B"]), company ("Company"), agency
//   ("Regulator"), amount ("$X MILLION"), charge ("Charges"), dealTag ("Part of the deal"), place ("SCHOOL", the
//   building sign in deal / tangle), card ("School search"),
//   row ("AI answers"), quote ("Deeply integrated"), quoteBy ("What the company had said"), only ("SCHOOLS ONLY"),
//   others ("Everyone else?"), placard ("AN OFF SWITCH FOR EVERYONE"), asks (["No login", "No extra installs"]),
//   nowText ("RIGHT NOW"), browsers ([6 names]), phones (["Phone A", "Phone B"]), data ("Collects no data"),
//   work ("Workaround"), workSub ("Not built for opting out"), other ("Other AI can still appear")
//   + cues: groupCue, extCue, freeCue, hideCue, enginesCue, linksCue, moneyCue, agencyCue (alias ftcCue), chargeCue, dealCue, schoolCue,
//   offCue, quoteCue, switchCue, onlyCue, everyoneCue, loginCue, installCue, nowCue, browserCues [6], phoneCue, dataCue,
//   workCue, otherCue.
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration;
  const { clamp, lerp, roundRect, rgba, mixHex, easeInOutCubic } = H;
  const A = K.ACCENT, TAU = Math.PI * 2;
  const at = (w, d) => {
    if (w == null) return d; if (typeof w === 'number') return w;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); return v == null ? d : v;
  };
  const mode = P.mode || 'hook';
  const rr = (x, y, w, h, r, fill) => { roundRect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); };
  const circle = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
  const text = (s, x, y, kind, size, color, align = 'left') => { ctx.font = H.font(kind, size); ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); };
  const fitSize = (s, kind, size, maxW, min = 22) => { let fs = size; ctx.font = H.font(kind, fs); while (fs > min && ctx.measureText(s).width > maxW) { fs -= 1; ctx.font = H.font(kind, fs); } return fs; };
  const ph = (a, b) => easeInOutCubic(clamp((t - a) / Math.max(1e-6, b - a)));
  const pop = (d, dur = 0.4) => K.popIn(t, d, dur);
  const label = (x, y, p, s, o = {}) => { if (p > 0) K.drawLabel(ctx, x, y, Math.min(1.05, p), Object.assign({ text: s, size: 26 }, o)); };

  // ---- sparkle glyph (generic 4-point star) ----
  function sparkle(x, y, r, fill, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU - Math.PI / 2, rad = i % 2 ? r * 0.32 : r; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  }
  function magnifier(x, y, r, col, lw = 4) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + r * 0.72, y + r * 0.72); ctx.lineTo(x + r * 1.5, y + r * 1.5); ctx.stroke(); ctx.restore();
  }
  function puzzle(x, y, s, fill) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = fill; roundRect(ctx, -11, -9, 22, 20, 4); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -11, 5.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(12, 1, 5.5, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function cursor(x, y, s, press = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 - 0.15 * press), s * (1 - 0.15 * press));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.lineTo(8, 23); ctx.lineTo(14, 36); ctx.lineTo(19, 34); ctx.lineTo(13, 21); ctx.lineTo(23, 21); ctx.closePath();
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#161927'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();
  }

  // ---- browser window: frame, text tabs, toolbar (address bar + extension button). Returns {C, ext:{x,y}, url}
  function browser(B, o = {}) {
    const tabs = o.tabs || ['Search'], n = tabs.length, tw = Math.min(200, (B.w - 30) / n);
    rr(B.x + 8, B.y + 12, B.w, B.h, 22, 'rgba(0,0,0,0.35)');
    rr(B.x, B.y, B.w, B.h, 22, '#1c2033');
    tabs.forEach((s, i) => {
      const x = B.x + 14 + tw * i, y = B.y + 8, act = i === (o.active || 0);
      rr(x + 2, y, tw - 4, 44, 12, act ? '#323a5c' : '#262b44');
      const ck = o.tabCheck ? o.tabCheck[i] || 0 : 0;
      if (ck > 0) { ctx.save(); ctx.globalAlpha = clamp(ck); ctx.strokeStyle = A.base; ctx.lineWidth = 3; roundRect(ctx, x + 3, y + 1, tw - 6, 42, 11); ctx.stroke(); ctx.restore(); }
      circle(x + 22, y + 22, 8, ck > 0.5 ? A.base : '#8a93a8');
      const fs = fitSize(String(s), 'ui', 24, tw - 50, 18);
      text(String(s), x + 38, y + 23, 'ui', fs, '#e7eaf3');
    });
    const ty = B.y + 56;
    rr(B.x + 8, ty, B.w - 16, 46, 10, '#2a3048');
    circle(B.x + 32, ty + 23, 8, '#5a6384'); circle(B.x + 58, ty + 23, 8, '#5a6384');
    const url = { x: B.x + 80, y: ty + 8, w: B.w - 160, h: 30 };
    rr(url.x, url.y, url.w, url.h, 15, '#161a2c');
    magnifier(url.x + 18, url.y + 14, 6, '#8a93a8', 2.5);
    rr(url.x + 36, url.y + 12, Math.min(260, url.w * 0.5), 7, 3, '#4a5170');
    const ex = { x: B.x + B.w - 40, y: ty + 23 }, e = o.ext || 0;
    if (e > 0) K.glow(ctx, ex.x, ex.y, 54, A.base, 0.55 * e);
    puzzle(ex.x, ex.y + 1, 1.15, e > 0.4 ? A.base : '#8a93a8');
    const C = { x: B.x + 8, y: B.y + 110, w: B.w - 16, h: B.h - 118 };
    return { C, ext: ex, url };
  }
  // ---- results page inside C. o: query, ai (1 = AI box covering, 0 = gone), aiOut (0..1 fly-out), hi (links lit 0..n),
  // extraAI (0..1 small AI chips elsewhere)
  function results(C, o = {}) {
    ctx.save(); roundRect(ctx, C.x, C.y, C.w, C.h, 12); ctx.clip();
    rr(C.x, C.y, C.w, C.h, 12, '#eef1f8');
    // query pill
    const qy = C.y + 22, qw = C.w - 60;
    rr(C.x + 30, qy, qw, 50, 25, '#ffffff'); ctx.strokeStyle = '#c9cfe0'; ctx.lineWidth = 2; roundRect(ctx, C.x + 30, qy, qw, 50, 25); ctx.stroke();
    magnifier(C.x + 58, qy + 23, 9, '#5a6384', 3.5);
    const q = String(o.query || P.query || 'best pizza near me');
    text(q, C.x + 84, qy + 26, 'body', fitSize(q, 'body', 26, qw - 80), '#2a2f45');
    const top = qy + 72, aiH = Math.min(250, C.h * 0.44);
    const ai = clamp(o.ai == null ? 1 : o.ai), out = clamp(o.aiOut || 0);
    const shift = aiH * (1 - easeInOutCubic(out)) * (ai > 0 || out < 1 ? 1 : 0);
    // links
    const rowH = 92, n = Math.ceil((C.h - 80) / rowH) + 1;
    for (let i = 0; i < n; i++) {
      const y = top + shift + 10 + i * rowH; if (y > C.y + C.h) break;
      const lit = clamp((o.hi || 0) - i);
      if (lit > 0) { rr(C.x + 20, y - 8, C.w - 40, rowH - 10, 14, rgba(A.base, 0.28 * lit)); }
      rr(C.x + 34, y, 150 + 60 * H.hash(i, 3), 9, 4, '#3f9a6b');
      rr(C.x + 34, y + 18, (C.w - 90) * (0.55 + 0.3 * H.hash(i, 5)), 18, 6, '#3557c9');
      rr(C.x + 34, y + 46, (C.w - 90) * (0.7 + 0.25 * H.hash(i, 7)), 9, 4, '#b8bfd2');
      rr(C.x + 34, y + 62, (C.w - 90) * (0.45 + 0.3 * H.hash(i, 9)), 9, 4, '#b8bfd2');
    }
    // AI summary box (flies out to the right with a tilt)
    if (ai > 0 && out < 1) {
      const k = easeInOutCubic(out), bx = C.x + 20 + k * C.w * 1.05, by = top - 4;
      ctx.save(); ctx.globalAlpha = 1 - clamp((out - 0.6) / 0.4);
      ctx.translate(bx + (C.w - 40) / 2, by + aiH / 2); ctx.rotate(0.25 * k); ctx.translate(-(bx + (C.w - 40) / 2), -(by + aiH / 2));
      const g = ctx.createLinearGradient(bx, by, bx + C.w, by + aiH); g.addColorStop(0, '#6a4bd8'); g.addColorStop(1, '#3d63d6');
      roundRect(ctx, bx, by, C.w - 40, aiH - 14, 18); ctx.fillStyle = g; ctx.fill();
      sparkle(bx + 42, by + 40, 20, '#ffffff', 0.15 * Math.sin(t * 3));
      const lab = String(P.aiLabel || 'AI summary');
      text(lab, bx + 74, by + 41, 'bold', fitSize(lab, 'bold', 30, C.w - 150), '#ffffff');
      for (let r = 0; r < 4; r++) {
        const sh = 0.55 + 0.25 * Math.sin(t * 4 - r * 0.8);
        rr(bx + 30, by + 84 + r * 34, (C.w - 110) * (0.95 - 0.13 * r - 0.1 * H.hash(r, 2)), 14, 7, rgba('#ffffff', sh));
      }
      ctx.restore();
    }
    // other AI chips (caveat)
    const ex = clamp(o.extraAI || 0);
    if (ex > 0) {
      [[C.x + C.w - 120, top + 2 * rowH + 30], [C.x + 70, top + 4 * rowH + 2]].forEach(([x, y], i) => {
        const p = K.popIn(t, (o.extraAt || 0) + i * 0.35, 0.4); if (p <= 0 || y > C.y + C.h - 30) return;
        ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.05, p), Math.min(1.05, p));
        const g = ctx.createLinearGradient(-60, -26, 60, 26); g.addColorStop(0, '#6a4bd8'); g.addColorStop(1, '#3d63d6');
        roundRect(ctx, -70, -28, 140, 56, 28); ctx.fillStyle = g; ctx.fill();
        sparkle(-38, 0, 14, '#ffffff', t * 0.8); text('AI', 0, 2, 'bold', 28, '#ffffff', 'left');
        ctx.restore();
      });
    }
    ctx.restore();
  }
  // lime sweep wiping across the AI box area while it flies out
  function sweep(C, p) {
    if (p <= 0 || p >= 1) return;
    const x = C.x + lerp(-40, C.w + 40, easeInOutCubic(p)), y0 = C.y + 80, y1 = C.y + 80 + Math.min(250, C.h * 0.44);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x - 120, 0, x + 10, 0); g.addColorStop(0, rgba(A.base, 0)); g.addColorStop(1, rgba(A.base, 0.55));
    ctx.fillStyle = g; ctx.fillRect(x - 120, y0, 130, y1 - y0); ctx.restore();
    rr(x - 6, y0 - 16, 12, y1 - y0 + 32, 6, A.base);
    for (let i = 0; i < 6; i++) sparkle(x - 30 - 60 * H.hash(i, 1), y0 + (y1 - y0) * H.hash(i, 2), 8 + 6 * H.hash(i, 3), rgba(A.light || A.base, 0.8), t * 2 + i);
  }

  // =============================================================== modes
  ctx.save();
  if (mode === 'hook' || mode === 'story' || mode === 'caveat') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 500, y: 730 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: true, plant: false }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const B = { x: 300, y: mode === 'story' ? 500 : 470, w: 585, h: mode === 'story' ? 500 : 530 };
    let tClick, tSweep, tDone, tGroup, tExt, tFree, tEng, tLinks, tWork, tOther;
    if (mode === 'hook') { tClick = 0.3; tSweep = 0.42; tDone = 1.25; }
    if (mode === 'story') {
      tGroup = at(P.groupCue, D * 0.15) - 0.1; tExt = at(P.extCue, D * 0.35) - 0.1; tFree = at(P.freeCue, D * 0.55) - 0.05;
      tSweep = at(P.hideCue, D * 0.62); tDone = tSweep + 0.85; tClick = tSweep - 0.12;
      tEng = at(P.enginesCue, D * 0.8) - 0.1; tLinks = at(P.linksCue, D * 0.9) - 0.15;
    }
    if (mode === 'caveat') { tWork = at(P.workCue, D * 0.3) - 0.15; tOther = at(P.otherCue, D * 0.65) - 0.1; }
    const swP = mode === 'caveat' ? 1 : clamp((t - tSweep) / (tDone - tSweep));
    const extOn = mode === 'caveat' ? 1 : mode === 'hook' ? clamp((t - tClick) / 0.2) : clamp((t - (tExt + 0.95)) / 0.3);
    const engines = (P.engines || ['Search A', 'Search B']).map(String);
    const tabs = mode === 'story' ? engines : [engines[0] || 'Search'];
    const tabCheck = mode === 'story' ? tabs.map((_, i) => clamp((t - tEng - i * 0.25) / 0.3)) : null;
    const W = browser(B, { tabs, ext: extOn, tabCheck });
    const hi = mode === 'hook' ? clamp((t - tDone - 0.05) / 0.12) * 4 : mode === 'story' ? clamp((t - tLinks) / 1.0) * 4 : 0;
    results(W.C, { ai: 1, aiOut: swP, hi, extraAI: mode === 'caveat' ? clamp((t - tOther) / 0.2) : 0, extraAt: tOther });
    if (mode !== 'caveat') sweep(W.C, swP);
    // the person (left), looks at the page; cheers once the box is gone
    const done = mode === 'caveat' ? false : t > tDone;
    const pose = mode === 'caveat' ? (t > tOther + 0.2 ? 'shrug' : 'point') : done ? 'cheer' : 'point';
    const mood = mode === 'caveat' ? (t > tWork ? 'neutral' : 'happy') : done ? 'happy' : 'worried';
    K.drawPerson(ctx, 200, 1040, 1.22, { t, pose, mood, look: 1, shirt: 2, hair: 1, hairStyle: 'curly', skin: 2, seed: 3 });
    // cursor to the extension button and click
    if (mode !== 'caveat') {
      const cx0 = mode === 'hook' ? W.ext.x - 70 : W.ext.x - 160, cy0 = mode === 'hook' ? W.ext.y + 70 : W.ext.y + 220;
      const k = mode === 'hook' ? ph(0, tClick) : ph(tClick - 0.6, tClick);
      const press = Math.max(0, 1 - Math.abs(t - tClick) / 0.12);
      const vis = mode === 'hook' ? 1 - clamp((t - tDone) / 0.4) : clamp((t - tClick + 0.7) / 0.2) * (1 - clamp((t - tDone) / 0.4));
      if (vis > 0) { ctx.save(); ctx.globalAlpha = vis; cursor(lerp(cx0, W.ext.x - 6, k), lerp(cy0, W.ext.y - 4, k), 1.5, press); ctx.restore(); }
      if (press > 0) { ctx.save(); ctx.strokeStyle = rgba(A.base, press); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(W.ext.x, W.ext.y, 30 + 20 * (1 - press), 0, TAU); ctx.stroke(); ctx.restore(); }
    }
    if (mode === 'hook') label(487, 452, pop(tDone + 0.1, 0.4), String(P.tag || 'JUST THE LINKS'), { accent: true, size: 30 });
    if (mode === 'story') {
      label(487, 478, pop(tGroup), String(P.group || 'Digital-rights group'), { dot: true, size: 26 });
      // the extension: pops big in the middle, then flies into the toolbar button
      const pe = clamp((t - tExt) / 1.25);
      if (pe > 0 && pe < 1) {
        const big = K.popIn(t, tExt, 0.4), fly = easeInOutCubic(clamp((pe - 0.55) / 0.45));
        const x = lerp(588, W.ext.x, fly), y = lerp(760, W.ext.y, fly), s = lerp(1.0, 0.12, fly) * Math.min(1.05, big);
        ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
        K.glow(ctx, 0, 0, 220, A.base, 0.35);
        rr(-190, -120, 380, 240, 30, 'rgba(12,14,26,0.94)'); ctx.strokeStyle = A.base; ctx.lineWidth = 4; roundRect(ctx, -190, -120, 380, 240, 30); ctx.stroke();
        puzzle(0, -30, 4.2, A.base);
        const nm = String(P.ext || 'Extension');
        text(nm, 0, 72, 'display', fitSize(nm, 'display', 38, 340), '#ffffff', 'center');
        ctx.restore();
      }
      // FREE tag swinging over the person
      const fp = pop(tFree, 0.45);
      if (fp > 0) { ctx.save(); ctx.translate(196, 700); ctx.scale(Math.min(1.05, fp), Math.min(1.05, fp)); K.drawPriceTag(ctx, 0, 0, 1.0, { t, text: String(P.price || 'FREE') }); ctx.restore(); }
    }
    if (mode === 'caveat') {
      const wp = pop(tWork, 0.45);
      if (wp > 0) {
        // plaster patch on the address bar
        ctx.save(); ctx.translate(W.url.x + W.url.w * 0.42, W.url.y + 15); ctx.rotate(-0.12); ctx.scale(Math.min(1.08, wp), Math.min(1.08, wp));
        rr(-110, -24, 220, 48, 14, '#e8c9a0'); rr(-40, -20, 80, 40, 8, '#d7b285');
        for (let i = 0; i < 6; i++) circle(-28 + (i % 3) * 28, -8 + Math.floor(i / 3) * 16, 3, '#b8915f');
        ctx.restore();
        label(560, 455, wp, String(P.work || 'Workaround'), { accent: true, size: 28 });
        K.drawWarning(ctx, 820, 640, 0.62 * Math.min(1, wp), { pulse: 0.5 + 0.5 * Math.sin(t * 5) });
      }
      // sub line under the patch, inside the page
      const sp = pop(tWork + 0.5, 0.4);
      if (sp > 0) { const s = String(P.workSub || 'Not built for opting out'); ctx.save(); ctx.globalAlpha = clamp(sp); rr(W.C.x + 30, W.C.y + 22, W.C.w - 60, 50, 25, '#1c2033'); text(s, W.C.x + W.C.w / 2, W.C.y + 48, 'ui', fitSize(s, 'ui', 26, W.C.w - 100), '#ffffff', 'center'); ctx.restore(); }
      label(560, 990, pop(tOther + 0.5), String(P.other || 'Other AI can still appear'), { size: 28 });
    }
  } else if (mode === 'deal') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    K.world.city(ctx, { t, time: 'dusk' }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const tMoney = at(P.moneyCue, D * 0.22) - 0.25, tFtc = at(P.agencyCue ?? P.ftcCue, D * 0.33) - 0.1, tCharge = at(P.chargeCue, D * 0.44) - 0.1;
    const tDeal = at(P.dealCue, D * 0.66) - 0.2, tSchool = at(P.schoolCue, D * 0.74) - 0.15, tOff = at(P.offCue, D * 0.9) - 0.2;
    const lift = ph(tDeal, tDeal + 0.7);
    // phase A: tower + agency + cheque
    if (lift < 1) {
      ctx.save(); ctx.globalAlpha = 1 - lift; ctx.translate(0, -260 * lift);
      K.drawBuilding(ctx, 210, 1040, 1.0, { t, color: '#5b6aa8', floors: 10, lit: 0.6 });
      label(210, 560, 1, String(P.company || 'Company'), { size: 28 });
      // agency building: steps, columns, pediment (generic)
      const gx = 760, gy = 1040;
      rr(gx - 150, gy - 30, 300, 30, 6, '#8f96b5'); rr(gx - 135, gy - 50, 270, 22, 5, '#a3a9c6');
      for (let i = 0; i < 5; i++) rr(gx - 115 + i * 52, gy - 250, 26, 200, 6, '#c8cde0');
      rr(gx - 140, gy - 272, 280, 24, 6, '#a3a9c6');
      ctx.beginPath(); ctx.moveTo(gx - 150, gy - 272); ctx.lineTo(gx, gy - 350); ctx.lineTo(gx + 150, gy - 272); ctx.closePath(); ctx.fillStyle = '#b5bbd4'; ctx.fill();
      label(gx, 660, pop(tFtc), String(P.agency || 'Regulator'), { size: 28, accent: true });
      // cheque slides from the tower to the agency
      const cp = pop(tMoney, 0.45), slide = ph(tMoney + 0.3, tMoney + 1.6);
      if (cp > 0) {
        const x = lerp(330, 560, slide), y = 760 + 18 * Math.sin(t * 2);
        ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05 + 0.04 * Math.sin(t * 1.7)); ctx.scale(Math.min(1.05, cp), Math.min(1.05, cp));
        rr(-170, -70, 340, 140, 14, '#f3f0dd'); ctx.strokeStyle = '#c9c29a'; ctx.lineWidth = 3; roundRect(ctx, -160, -60, 320, 120, 10); ctx.stroke();
        const am = String(P.amount || '$X MILLION');
        text(am, 0, -6, 'display', fitSize(am, 'display', 44, 290), '#1e2a3a', 'center');
        rr(-120, 36, 240, 6, 3, '#9a9370');
        ctx.restore();
      }
      label(487, 930, pop(tCharge), String(P.charge || 'Charges'), { size: 26, dot: true });
      ctx.restore();
    }
    // phase B: school rises with kids, settings card with toggle
    if (lift > 0) {
      const rise = (1 - lift) * 300;
      ctx.save(); ctx.translate(0, rise); ctx.globalAlpha = clamp(lift * 1.5);
      const sx = 487, sy = 1040;
      K.shadow(ctx, sx, sy, 480);
      rr(sx - 220, sy - 300, 440, 300, 10, '#b5523f');
      for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) if (H.hash(r * 9 + c, 4) > 0.55) rr(sx - 212 + c * 48 + (r % 2) * 20, sy - 292 + r * 30, 36, 10, 2, '#a04635');
      ctx.beginPath(); ctx.moveTo(sx - 245, sy - 296); ctx.lineTo(sx, sy - 430); ctx.lineTo(sx + 245, sy - 296); ctx.closePath(); ctx.fillStyle = '#3d3a5c'; ctx.fill();
      circle(sx, sy - 350, 34, '#f3f0dd'); ctx.strokeStyle = '#3d3a5c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx, sy - 350); ctx.lineTo(sx, sy - 372); ctx.moveTo(sx, sy - 350); ctx.lineTo(sx + 14, sy - 342); ctx.stroke();
      const lit = clamp((t - tSchool) / 0.4);
      for (let i = 0; i < 4; i++) rr(sx - 190 + i * (i > 1 ? 112 : 100) + (i > 1 ? 60 : 0), sy - 250, 70, 70, 6, mixHex('#2b3150', '#ffd98a', 0.35 + 0.6 * lit));
      rr(sx - 45, sy - 140, 90, 140, 8, '#5a3b2e'); circle(sx + 26, sy - 70, 6, '#e3c27a');
      rr(sx - 120, sy - 172, 240, 40, 8, '#f3f0dd'); { const pl = String(P.place || 'SCHOOL'); text(pl, sx, sy - 151, 'display', fitSize(pl, 'display', 28, 220, 16), '#3d3a5c', 'center'); }
      ctx.restore();
      const kp = clamp((t - tSchool) / 0.5);
      const kidPose = t > tOff + 0.3 ? 'cheer' : 'stand';
      ctx.save(); ctx.globalAlpha = clamp(lift * 1.5);
      K.drawPerson(ctx, 175, 1040, 0.95, { t, pose: kidPose, mood: 'happy', shirt: 1, hair: 2, hairStyle: 'bun', skin: 1, look: 1, seed: 11, walk: kp < 1 ? t : 0 });
      K.drawPerson(ctx, 805, 1040, 0.95, { t: t + 0.4, pose: kidPose, mood: 'happy', shirt: 3, hair: 0, hairStyle: 'short', skin: 3, look: -1, flip: true, seed: 12 });
      ctx.restore();
      // settings card
      const cp = pop(tSchool, 0.45);
      if (cp > 0) {
        const X0 = 222, X1 = 752, Y0 = 438, CH = 150;
        ctx.save(); ctx.translate(487, Y0 + CH / 2); ctx.scale(Math.min(1.04, cp), Math.min(1.04, cp)); ctx.translate(-487, -(Y0 + CH / 2));
        rr(X0, Y0, X1 - X0, CH, 24, 'rgba(12,14,26,0.94)'); ctx.strokeStyle = rgba(A.base, 0.6); ctx.lineWidth = 2; roundRect(ctx, X0, Y0, X1 - X0, CH, 24); ctx.stroke();
        magnifier(X0 + 40, Y0 + 38, 10, '#cfd5e6', 3.5);
        text(String(P.card || 'School search'), X0 + 66, Y0 + 40, 'ui', 26, '#cfd5e6');
        const row = String(P.row || 'AI answers');
        text(row, X0 + 30, Y0 + 104, 'display', fitSize(row, 'display', 36, 300), '#ffffff');
        const off = ph(tOff, tOff + 0.35), tx = X1 - 140;
        rr(tx, Y0 + 80, 104, 50, 25, mixHex(A.base, '#4a5170', off));
        circle(tx + lerp(79, 25, off), Y0 + 105, 20, '#ffffff');
        text(off > 0.5 ? 'OFF' : 'ON', tx - 18, Y0 + 106, 'ui', 26, off > 0.5 ? '#ffffff' : A.base, 'right');
        ctx.restore();
      }
      const dt = pop(tDeal + 0.5) * (1 - clamp((t - tSchool) / 0.25));
      if (dt > 0) { ctx.save(); ctx.globalAlpha = clamp(dt); label(487, 560, dt, String(P.dealTag || 'Part of the deal'), { size: 28, dot: true }); ctx.restore(); }
    }
  } else if (mode === 'tangle') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 730 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const tQuote = at(P.quoteCue, D * 0.3) - 0.15, tSwitch = at(P.switchCue, D * 0.75) - 0.2, tOnly = at(P.onlyCue, D * 0.86) - 0.15;
    // SEARCH + AI blocks chained, jiggling as one
    const jig = Math.sin(t * 6) * 3;
    const by = 545;
    ctx.save(); ctx.translate(jig, 0);
    rr(220, by, 220, 150, 24, '#eef1f8'); magnifier(290, by + 58, 22, '#3557c9', 7);
    text('SEARCH', 330, by + 122, 'display', 32, '#1c2033', 'center');
    const g = ctx.createLinearGradient(540, by, 760, by + 150); g.addColorStop(0, '#6a4bd8'); g.addColorStop(1, '#3d63d6');
    roundRect(ctx, 540, by, 220, 150, 24); ctx.fillStyle = g; ctx.fill();
    sparkle(650, by + 58, 34, '#ffffff', 0.2 * Math.sin(t * 2.5)); text('AI', 650, by + 122, 'display', 32, '#ffffff', 'center');
    // chain links
    ctx.lineWidth = 9; ctx.strokeStyle = '#9aa3bf';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(452 + i * 25, by + 75 + (i % 2 ? 0 : 0), 17, i % 2 ? 6 : 13, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
    // quote bubble + who said it
    const qp = pop(tQuote, 0.45);
    if (qp > 0) {
      K.drawSpeechBubble(ctx, 487, by - 12, 1, { text: '\u201C' + String(P.quote || 'Deeply integrated') + '\u201D', size: 38, maxW: 520, tail: 'center', pop: Math.min(1.05, qp) });
      const qb = pop(tQuote + 0.35) * (1 - clamp((t - tSwitch) / 0.3));
      if (qb > 0) { ctx.save(); ctx.globalAlpha = clamp(qb); label(487, by + 210, qb, String(P.quoteBy || 'What the company had said'), { size: 26 }); ctx.restore(); }
    }
    // bottom: small school (left) gets a switch; people (right)
    const sx = 220, sy = 1040, s = 0.5;
    ctx.save(); ctx.translate(sx, sy); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 480);
    rr(-220, -300, 440, 300, 10, '#b5523f');
    ctx.beginPath(); ctx.moveTo(-245, -296); ctx.lineTo(0, -430); ctx.lineTo(245, -296); ctx.closePath(); ctx.fillStyle = '#3d3a5c'; ctx.fill();
    for (let i = 0; i < 4; i++) rr(-190 + i * 100 + (i > 1 ? 70 : 0), -250, 70, 70, 6, '#ffd98a');
    rr(-45, -140, 90, 140, 8, '#5a3b2e');
    rr(-120, -172, 240, 44, 8, '#f3f0dd');
    ctx.restore();
    { const pl = String(P.place || 'SCHOOL'); text(pl, sx, sy - 75, 'display', fitSize(pl, 'display', 24, 110, 14), '#3d3a5c', 'center'); }
    const swp = pop(tSwitch, 0.4);
    if (swp > 0) {
      ctx.save(); ctx.translate(sx, 790); ctx.scale(Math.min(1.05, swp), Math.min(1.05, swp));
      rr(-90, -46, 180, 92, 22, 'rgba(12,14,26,0.94)'); ctx.strokeStyle = A.base; ctx.lineWidth = 3; roundRect(ctx, -90, -46, 180, 92, 22); ctx.stroke();
      const off = ph(tSwitch + 0.35, tSwitch + 0.7);
      rr(-70, -22, 84, 44, 22, mixHex(A.base, '#4a5170', off)); circle(-70 + lerp(62, 22, off), 0, 17, '#ffffff');
      text('AI', 30, 2, 'display', 30, '#ffffff', 'left');
      ctx.restore();
    }
    label(sx, 735, pop(tOnly), String(P.only || 'SCHOOLS ONLY'), { accent: true, size: 26 });
    const shrug = t > tOnly + 0.2;
    [[590, 0, 4, 'long'], [700, 2, 0, 'short'], [810, 4, 3, 'curly']].forEach(([x, sh, hr, hs], i) => {
      K.drawPerson(ctx, x, 1040, 0.98, { t: t + i * 0.3, pose: shrug ? 'shrug' : 'stand', mood: shrug ? 'worried' : 'neutral', shirt: sh, hair: hr, hairStyle: hs, skin: (i * 2) % 5, look: -1, seed: 20 + i });
    });
    const op = pop(tOnly + 0.35, 0.45);
    if (op > 0) K.drawSpeechBubble(ctx, 720, 790, 1, { text: String(P.others || 'Everyone else?'), size: 30, maxW: 300, tail: 'center', pop: Math.min(1.05, op) });
  } else if (mode === 'demand') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 480, y: 735 }]);
    K.world.city(ctx, { t, time: 'dusk' }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const tEvery = at(P.everyoneCue, D * 0.18) - 0.2, tLogin = at(P.loginCue, D * 0.3) - 0.1, tInst = at(P.installCue, D * 0.45) - 0.1, tNow = at(P.nowCue, D * 0.84) - 0.25;
    // placard holder
    const px = 230, bob = Math.sin(t * 3) * 6;
    K.drawPerson(ctx, px, 1040, 1.15, { t, pose: 'cheer', mood: 'happy', shirt: 4, hair: 3, hairStyle: 'short', skin: 0, look: 1, seed: 31, talk: info.env * 0.6 });
    rr(px - 6, 600 + bob, 12, 220, 5, '#8a6a48');
    ctx.save(); ctx.translate(px, 560 + bob); ctx.rotate(-0.04 + 0.03 * Math.sin(t * 2));
    rr(-150, -95, 300, 190, 14, '#f3f0dd'); ctx.strokeStyle = '#c9c29a'; ctx.lineWidth = 4; roundRect(ctx, -150, -95, 300, 190, 14); ctx.stroke();
    const lines = H.wrap(ctx, String(P.placard || 'AN OFF SWITCH FOR EVERYONE'), 'display', 34, 260);
    lines.forEach((ln, i) => text(ln, 0, -((lines.length - 1) * 40) / 2 + i * 40, 'display', 34, i === lines.length - 1 ? '#1e2a3a' : '#1e2a3a', 'center'));
    ctx.restore();
    label(px, 452, pop(0.1), String(P.group || 'Digital-rights group'), { dot: true, size: 26 });
    // everyone walks in
    [[470, 1, 2, 'bun'], [575, 3, 4, 'long'], [680, 0, 1, 'curly']].forEach(([x, sh, hr, hs], i) => {
      const w = ph(tEvery + i * 0.2, tEvery + i * 0.2 + 1.0);
      const xx = lerp(1180 + i * 80, x, w);
      K.drawPerson(ctx, xx, 1040, 1.0, { t: t + i * 0.37, pose: w >= 1 ? 'cheer' : 'stand', walk: w > 0 && w < 1 ? t : 0, mood: 'happy', shirt: sh, hair: hr, hairStyle: hs, skin: (i * 3 + 1) % 5, flip: w < 1, seed: 40 + i });
    });
    // asks: check chips
    const asks = (P.asks || ['No login', 'No extra installs']).map(String);
    [tLogin, tInst].forEach((tc, i) => {
      const p = pop(tc, 0.4); if (p <= 0 || !asks[i]) return;
      const x = 690, y = 500 + i * 78;
      ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.05, p), Math.min(1.05, p));
      ctx.font = H.font('ui', 28); const w = ctx.measureText(asks[i]).width + 96;
      rr(-w / 2, -30, w, 60, 30, 'rgba(12,14,26,0.9)'); ctx.strokeStyle = A.base; ctx.lineWidth = 3; roundRect(ctx, -w / 2, -30, w, 60, 30); ctx.stroke();
      circle(-w / 2 + 32, 0, 18, A.base);
      ctx.strokeStyle = A.deep; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-w / 2 + 23, 1); ctx.lineTo(-w / 2 + 30, 8); ctx.lineTo(-w / 2 + 42, -7); ctx.stroke();
      text(asks[i], -w / 2 + 62, 1, 'ui', 28, '#ffffff');
      ctx.restore();
    });
    K.drawStamp(ctx, 810, 800, 0.72, { kind: 'check', text: String(P.nowText || 'RIGHT NOW'), land: clamp((t - tNow) / 0.5) });
  } else if (mode === 'browsers') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 730 }]);
    K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const names = (P.browsers || ['Browser A', 'Browser B', 'Browser C', 'Browser D', 'Browser E', 'Browser F']).map(String);
    const cues = P.browserCues || names;
    const tPhone = at(P.phoneCue, D * 0.5) - 0.15, tData = at(P.dataCue, D * 0.82) - 0.2;
    names.slice(0, 6).forEach((nm, i) => {
      const tc = at(cues[i], D * (0.05 + i * 0.06)) - 0.15, p = pop(tc, 0.4);
      if (p <= 0) return;
      const col = i % 3, row = Math.floor(i / 3), cx = 235 + col * 252, cy = 505 + row * 160, w = 232, h = 140;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1.05, p), Math.min(1.05, p));
      rr(-w / 2 + 5, -h / 2 + 7, w, h, 16, 'rgba(0,0,0,0.35)');
      rr(-w / 2, -h / 2, w, h, 16, '#1c2033');
      rr(-w / 2 + 8, -h / 2 + 8, w - 16, 28, 8, '#2a3048');
      circle(-w / 2 + 24, -h / 2 + 22, 9, mixHex('#8a93a8', A.base, 0.0));
      const fs = fitSize(nm, 'ui', 24, w - 60, 18); text(nm, -w / 2 + 40, -h / 2 + 23, 'ui', fs, '#ffffff');
      rr(-w / 2 + 8, -h / 2 + 42, w - 16, h - 50, 8, '#eef1f8');
      for (let r = 0; r < 3; r++) { rr(-w / 2 + 20, -h / 2 + 54 + r * 24, 60 + 70 * H.hash(r, i), 8, 4, '#3557c9'); rr(-w / 2 + 20, -h / 2 + 66 + r * 24, 120 + 50 * H.hash(r, i + 9), 5, 3, '#b8bfd2'); }
      // lime check badge: AI box gone
      const ck = clamp((t - tc - 0.35) / 0.3);
      if (ck > 0) { circle(w / 2 - 30, h / 2 - 30, 22 * Math.min(1.05, K.popIn(t, tc + 0.35, 0.3)), A.base); ctx.strokeStyle = A.deep; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.globalAlpha = ck; ctx.beginPath(); ctx.moveTo(w / 2 - 40, h / 2 - 30); ctx.lineTo(w / 2 - 32, h / 2 - 22); ctx.lineTo(w / 2 - 19, h / 2 - 38); ctx.stroke(); }
      ctx.restore();
    });
    // phones
    const phones = (P.phones || ['Phone A', 'Phone B']).map(String);
    phones.slice(0, 2).forEach((nm, i) => {
      const p = pop(tPhone + i * 0.3, 0.45); if (p <= 0) return;
      const x = 200 + i * 150;
      ctx.save(); ctx.translate(x, 1030); ctx.scale(Math.min(1.05, p), Math.min(1.05, p));
      K.drawPhone(ctx, 0, 0, 0.88, { t, screen: 'blank' });
      for (let r = 0; r < 4; r++) { rr(-38, -176 + r * 36, 40 + 30 * H.hash(r, i + 4), 8, 4, '#7d9bff'); rr(-38, -164 + r * 36, 70, 5, 3, '#8a93a8'); }
      ctx.restore();
      label(x, 806, p, nm, { size: 24 });
    });
    // a person checks the phone, happy once the data shield lands
    K.drawPerson(ctx, 805, 1040, 0.95, { t, pose: 'phone', mood: t > tData + 0.6 ? 'happy' : 'neutral', shirt: 1, hair: 4, hairStyle: 'long', skin: 4, flip: true, seed: 51 });
    // shield: no data collected
    const dp = pop(tData, 0.45);
    if (dp > 0) {
      ctx.save(); ctx.translate(625, 1030); ctx.scale(Math.min(1.05, dp), Math.min(1.05, dp));
      K.drawShield(ctx, 0, 0, 1.2, { check: clamp((t - tData - 0.3) / 0.4) });
      ctx.restore();
      label(620, 790, dp, String(P.data || 'Collects no data'), { size: 26, accent: true });
    }
  }
  ctx.restore();
}
