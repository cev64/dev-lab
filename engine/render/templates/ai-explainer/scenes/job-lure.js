// Scene "job-lure" (full frame, one beat per mode). A fake civilian job offer on a phone that leads somewhere else:
// AI-assisted deceptive recruitment, as a calm cartoon (no combat, no weapons, no flags, no logos, no real people;
// companies are TEXT pills only). First used 2026-12-16 (AI-written job offers luring recruits abroad, accounts banned
// by AI companies). Fits: fake-job / recruitment-scam stories, AI misuse reports, platforms banning a network of accounts.
// Defaults are neutral placeholders: pass the story's companies, firm, pay, places, counts and caveats.
// modes (params.mode); cues are narration words ("word#n" = (n+1)th time) or scene seconds; without them fractions:
//   hook    cold open, dusk street: a job seeker with a phone; a giant offer card (`tag`, `job`, `payText`) types itself
//           (AI pen chip); a dashed route draws from the phone to a dark signpost (`dest`); `stamp` ("FAKE JOB") lands ~1.5 s.
//   story   three company pills (`cos`, max 3) pop on coCues over a red network web (`same` pill); on firmCue the web
//           shrinks into a generic tower with `firm` pill (+ optional `firmSub`); on jobCue job cards (`jobs`, 2 fit, each
//           with a `pay2` line) fly onto a board titled `board`; on planCue the cards flip to backs reading `dest`
//           and the board title becomes `planText`.
//   pitch   poster card `posterHead`: pay counts to `pay` (`currency`, `payPre`, `payUnit`) on payCue, `cit1`/`cit2`
//           ribbon on citCue; a globe with pins and pills `places` (max 2) on pinCues; `mapHead` pill on mapCue.
//   office  night office: an AI robot at a desk (`ai` pill, `head` pill); three wall panels pop on trackCue / scriptCue /
//           payCue: `track` (rows fill), `scripts` (`langs` chips, 3 fit), `payroll` (rows with coins).
//   funnel  a grid of person glyphs for `steps[0].n` (drawn to scale above 190); on stepCues the lit set shrinks to each
//           `steps[i].n` ({n, label, pre}), the counter card shows the number + label; the last survivor glows red. `head`.
//   bans    three company counters (`cos`) with red account cards; on banCue a gavel strikes each in turn, cards grey
//           with a lock + `stamp` (BANNED); on removeCue a red web shatters, `removed` pill. `head` pill.
//   caveat  robot thinking at left; `head` pill; three caveat rows land on ownCue / paidCue / denyCue
//           (`rows` [{head, sub, cue, icon doc|coin|no}]).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, roundRect, easeOutCubic, easeInOutCubic, rgba, lerp } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const RED = '#ff4d5e', PAPER = '#f4f6fb', INK = '#141829';
  const mode = P.mode || 'hook';
  const pill = (x, y, k, text, o = {}) => { if (k > 0) K.drawLabel(ctx, x, y, Math.min(1.04, k), { text, size: o.size || 28, accent: !!o.accent, dot: !!o.dot }); };
  const txt = (s, x, y, kind, size, col, align = 'center', maxW = 2000, min = 18) => {
    const f = H.fitText(ctx, s, kind, size, min, maxW);
    ctx.font = f.font; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  };
  ctx.save();

  // ------------------------------------------------------------------------------------------------ hook
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 500, y: 735 }]);
    K.world.city(ctx, { t, time: 'dusk' });
    const tRoute = 0.55, tStamp = Math.min(D - 1.2, 1.5);
    // job seeker on the left, reading the phone, worried once the route shows
    const worried = t > tRoute + 0.6;
    K.drawPerson(ctx, 165, 1010, 1.7, { t, pose: 'phone', mood: worried ? 'worried' : 'happy', skin: 3, hair: 0, hairStyle: 'short', shirt: 2, seed: 4, look: 0.6 });
    // the offer card (giant phone screen)
    offerPhone(ctx, H, K, 445, 450, 0.92, t, { typed: 0.72 + t / 0.5, dim: clamp((t - tRoute - 0.4) / 0.6) * 0.45, ACC, RED, job: P.job || 'DRIVER', pay: P.payText || 'GREAT PAY', tag: P.tag || 'CIVILIAN JOB' });
    // the dashed route from the phone down to a dark signpost
    const pr = easeInOutCubic(clamp((t - tRoute) / 0.9));
    const pts = K.motion.bezier(510, 860, 580, 1010, 700, 1015, 760, 990, 40);
    if (pr > 0) {
      ctx.save(); ctx.setLineDash([16, 14]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.lineCap = 'round';
      K.motion.pathDraw(ctx, pts, pr); ctx.restore();
      if (pr < 1) { const q = K.motion.pathPoint(pts, pr); K.glow(ctx, q[0], q[1], 30, RED, 0.8); }
    }
    signpost(ctx, H, K, 760, 1010, K.popIn(t, tRoute + 0.5, 0.45), P.dest || 'ELSEWHERE', RED, t);
    if (t > tStamp) K.drawStamp(ctx, 445, 845, 0.8, { kind: 'cross', text: P.stamp || 'FAKE JOB', land: clamp((t - tStamp) / 0.5) });
  }

  // ------------------------------------------------------------------------------------------------ story
  else if (mode === 'story') {
    const cos = P.cos || ['COMPANY A', 'COMPANY B', 'COMPANY C'];
    const coT = (P.coCues || []).map((c, i) => at(c, 0.4 + i * 0.6) - 0.25);
    const tFirm = at(P.firmCue, D * 0.4) - 0.3, tJob = at(P.jobCue, D * 0.68) - 0.4, tPlan = at(P.planCue, D * 0.9) - 0.4;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#222747' });
    // company pills along the top, each with a magnifier glint
    cos.forEach((c, i) => {
      const x = 215 + i * 272, k = K.popIn(t, coT[i] ?? 0.3 + i * 0.5, 0.4);
      pill(x, 500, k, c, { size: 28, dot: true });
      // scan beams down to the web while the web is up
      const beam = clamp((t - (coT[i] ?? 0)) / 0.4) * (1 - clamp((t - tFirm) / 0.4));
      if (beam > 0) { ctx.save(); ctx.globalAlpha = 0.18 * beam; ctx.fillStyle = ACC; ctx.beginPath(); ctx.moveTo(x - 20, 505); ctx.lineTo(x + 20, 505); ctx.lineTo(487 + (x - 487) * 0.3 + 90, 820); ctx.lineTo(487 + (x - 487) * 0.3 - 90, 820); ctx.closePath(); ctx.fill(); ctx.restore(); }
    });
    // the network web: red nodes in the middle, then it shrinks into the company tower on the left
    const shrink = easeInOutCubic(clamp((t - tFirm) / 0.7));
    const wx = lerp(487, 285, shrink), wy = lerp(760, 820, shrink), ws = lerp(1, 0.25, shrink);
    if (shrink < 1) {
      ctx.save(); ctx.globalAlpha = 1 - shrink * shrink;
      web(ctx, H, wx, wy, ws, t, RED, clamp(t / 0.8));
      if (shrink === 0 && t > (coT[2] ?? 1.5) + 0.3) pill(487, 975, K.popIn(t, (coT[2] ?? 1.5) + 0.3, 0.4), P.same || 'SAME NETWORK', { accent: true });
      ctx.restore();
    }
    const bk = K.popIn(t, tFirm + 0.3, 0.5);
    if (bk > 0) {
      ctx.save(); ctx.translate(285, 1010); ctx.scale(Math.min(1.03, bk), Math.min(1.03, bk));
      K.drawBuilding(ctx, 0, 0, 0.85, { t, color: '#3a3f5c', floors: 8, lit: 0.6 });
      ctx.restore();
      pill(300, 640, K.popIn(t, tFirm + 0.45, 0.4), P.firm || 'ONE FIRM', { size: 24 });
      if (P.firmSub) pill(300, 705, K.popIn(t, tFirm + 0.65, 0.4), P.firmSub, { size: 22 });
    }
    // job board on the right; cards fly from the tower
    const jobs = P.jobs || ['DRIVER', 'PLUMBER'];
    const BX = 650;
    const boardK = K.popIn(t, tJob - 0.6, 0.45);
    if (boardK > 0) {
      ctx.save(); ctx.translate(BX, 820); ctx.scale(Math.min(1.03, boardK), Math.min(1.03, boardK));
      roundRect(ctx, -170, -220, 340, 440, 24); ctx.fillStyle = '#2c3256'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
      const flipped = t > tPlan + 0.25;
      txt(flipped ? (P.planText || 'REAL PLAN') : (P.board || 'CIVILIAN JOBS'), 0, -180, 'display', 34, flipped ? RED : '#ffffff', 'center', 300);
      ctx.restore();
    }
    jobs.forEach((j, i) => {
      const tIn = tJob + i * 0.45, u = easeOutCubic(clamp((t - tIn) / 0.6));
      if (u <= 0) return;
      const x = lerp(300, BX, u), y = lerp(720, 735 + i * 160, u) - Math.sin(u * Math.PI) * 120;
      const flip = clamp((t - tPlan - i * 0.25) / 0.45);
      const sx = Math.abs(Math.cos(flip * Math.PI)), back = flip > 0.5;
      ctx.save(); ctx.translate(x, y); ctx.rotate((1 - u) * -0.4); ctx.scale(Math.max(0.02, sx) * lerp(0.5, 1, u), lerp(0.5, 1, u));
      roundRect(ctx, -140, -62, 280, 124, 18); ctx.fillStyle = back ? '#1a0f16' : PAPER; ctx.fill();
      if (back) { ctx.lineWidth = 4; ctx.strokeStyle = RED; ctx.stroke(); txt(P.dest || 'ELSEWHERE', 0, 4, 'display', 38, RED, 'center', 250); }
      else {
        jobGlyph(ctx, -92, 0, i, ACC);
        txt(j, 30, -14, 'display', 36, INK, 'center', 170);
        txt(P.pay2 || 'FULL TIME', 30, 28, 'ui', 24, '#4a557e', 'center', 170);
      }
      ctx.restore();
    });
  }

  // ------------------------------------------------------------------------------------------------ pitch
  else if (mode === 'pitch') {
    const tPay = at(P.payCue, D * 0.12) - 0.3, tCit = at(P.citCue, D * 0.4) - 0.3, tMap = at(P.mapCue, D * 0.58) - 0.3;
    const pinT = (P.pinCues || []).map((c, i) => at(c, D * (0.75 + i * 0.1)) - 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: false });
    // poster card (left)
    const pk = K.popIn(t, 0.0, 0.45);
    ctx.save(); ctx.translate(300, 700); ctx.rotate(-0.03 + Math.sin(t * 1.2) * 0.008); ctx.scale(Math.min(1.03, pk), Math.min(1.03, pk));
    roundRect(ctx, -200, -250, 400, 500, 26); ctx.fillStyle = PAPER; ctx.fill();
    roundRect(ctx, -200, -250, 400, 80, 26); ctx.fillStyle = ACC; ctx.fill(); ctx.fillRect(-200, -200, 400, 30);
    txt(P.posterHead || 'NOW HIRING', 0, -206, 'display', 38, '#141829', 'center', 340);
    txt(P.payPre || 'UP TO', 0, -120, 'ui', 28, '#4a557e');
    const cur = P.currency ?? '$';
    const v = Math.round(K.countUp(+(P.pay ?? 3000), t, tPay, 0.9, 0));
    if (t > tPay) txt(cur + v.toLocaleString('en-US'), 0, -50, 'display', 92, INK, 'center', 360);
    else txt(cur + ' ?', 0, -50, 'display', 92, '#c3c8d8');
    txt(P.payUnit || 'A MONTH', 0, 20, 'bold', 32, '#4a557e');
    const ck = K.popIn(t, tCit, 0.45);
    if (ck > 0) {
      ctx.save(); ctx.translate(0, 140); ctx.scale(Math.min(1.04, ck), Math.min(1.04, ck)); ctx.rotate(-0.05);
      roundRect(ctx, -190, -56, 380, 112, 18); ctx.fillStyle = '#2b3a78'; ctx.fill();
      passport(ctx, roundRect, -130, 0, ACC);
      txt(P.cit1 || 'PLUS A', 40, -20, 'ui', 26, '#d9e0ff', 'center', 220);
      txt(P.cit2 || 'VISA', 40, 20, 'display', 34, '#ffffff', 'center', 230);
      ctx.restore();
    }
    ctx.restore();
    // globe with pins (right)
    const gk = K.popIn(t, tMap, 0.5);
    if (gk > 0) {
      ctx.save(); ctx.translate(705, 1030); ctx.scale(Math.min(1.03, gk), Math.min(1.03, gk));
      K.drawGlobe(ctx, 0, 0, 1.55, { t, arcs: 0 });
      ctx.restore();
      pill(705, 560, K.popIn(t, tMap + 0.1, 0.4), P.mapHead || 'ADS AIMED AT', { size: 26 });
      const places = (P.places || ['COUNTRY A', 'COUNTRY B']).slice(0, 2);
      const pinXY = [[760, 900], [640, 860]];
      places.forEach((pl, i) => {
        const k = K.popIn(t, pinT[i] ?? tMap + 0.6 + i * 0.6, 0.4); if (k <= 0) return;
        const [px, py] = pinXY[i % 2];
        ctx.save(); ctx.translate(px, py - (1 - Math.min(1, k)) * 40);
        K.glow(ctx, 0, -20, 40, RED, 0.5 + 0.2 * Math.sin(t * 5 + i));
        ctx.beginPath(); ctx.arc(0, -30, 18, Math.PI * 0.85, Math.PI * 0.15); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
        ctx.beginPath(); ctx.arc(0, -30, 7, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.restore();
        pill(705, 650 + i * 70, k, pl, { size: 26, accent: true });
      });
    }
  }

  // ------------------------------------------------------------------------------------------------ office
  else if (mode === 'office') {
    const tTrack = at(P.trackCue, D * 0.5) - 0.3, tScript = at(P.scriptCue, D * 0.65) - 0.3, tPay = at(P.payCue, D * 0.85) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 470, y: 740 }]);
    K.world.office(ctx, { t, time: 'night' });
    ctx.fillStyle = 'rgba(10,12,26,0.35)'; ctx.fillRect(0, 0, 1080, 1920);
    // the AI robot at a desk (left), working
    K.drawRobot(ctx, 255, 985, 1.35, { t, state: 'working', seed: 11 });
    K.drawDesk(ctx, 255, 1040, 1.15);
    K.drawLaptop(ctx, 255, 935, 0.8, { t, screen: 'code', typing: 1 });
    pill(255, 600, K.popIn(t, 0.1, 0.4), P.ai || 'AI ASSISTANT', { size: 26, dot: true });
    pill(255, 520, K.popIn(t, 0.5, 0.4), P.head || 'THE BACK OFFICE', { size: 28, accent: true });
    // three wall panels (right)
    const PX0 = 470, PW = 380;
    // 1) recruit tracker
    const k1 = K.popIn(t, tTrack, 0.45);
    if (k1 > 0) panel(ctx, H, PX0, 440, PW, 180, k1, P.track || 'RECRUIT TRACKER', (x0, y0) => {
      for (let r = 0; r < 4; r++) {
        const fill = clamp((t - tTrack - 0.3 - r * 0.25) / 0.3);
        ctx.fillStyle = 'rgba(255,255,255,0.1)'; roundRect(ctx, x0, y0 + r * 28, PW - 40, 20, 6); ctx.fill();
        if (fill > 0) {
          ctx.fillStyle = r % 2 ? '#8fa2ff' : ACC; roundRect(ctx, x0, y0 + r * 28, (PW - 120) * fill * (0.5 + 0.5 * ((r * 37) % 10) / 10), 20, 6); ctx.fill();
          ctx.beginPath(); ctx.arc(x0 + PW - 60, y0 + r * 28 + 10, 7, 0, Math.PI * 2); ctx.fillStyle = r < 3 ? '#6be08a' : '#c3c8d8'; ctx.fill();
        }
      }
    });
    // 2) scripts in three languages
    const k2 = K.popIn(t, tScript, 0.45);
    if (k2 > 0) panel(ctx, H, PX0, 640, PW, 180, k2, P.scripts || 'SCRIPTS', (x0, y0) => {
      (P.langs || ['EN', 'FR', 'ES']).forEach((l, i) => {
        const kk = K.popIn(t, tScript + 0.25 + i * 0.22, 0.35); if (kk <= 0) return;
        const cx = x0 + 55 + i * 115;
        ctx.save(); ctx.translate(cx, y0 + 50); ctx.scale(Math.min(1.05, kk), Math.min(1.05, kk));
        roundRect(ctx, -48, -42, 96, 84, 14); ctx.fillStyle = PAPER; ctx.fill();
        txt(l, 0, -8, 'display', 34, INK); ctx.fillStyle = '#c3c8d8'; roundRect(ctx, -30, 18, 60, 8, 4); ctx.fill();
        ctx.restore();
      });
    });
    // 3) payroll
    const k3 = K.popIn(t, tPay, 0.45);
    if (k3 > 0) panel(ctx, H, PX0, 840, PW, 180, k3, P.payroll || 'PAYROLL', (x0, y0) => {
      for (let r = 0; r < 3; r++) {
        const f = clamp((t - tPay - 0.3 - r * 0.2) / 0.3); if (f <= 0) continue;
        ctx.save(); ctx.globalAlpha = f;
        ctx.fillStyle = 'rgba(255,255,255,0.14)'; roundRect(ctx, x0, y0 + r * 34, 200, 22, 6); ctx.fill();
        ctx.restore();
        K.drawCoin(ctx, x0 + 270, y0 + r * 34 + 30, 0.42 * f, { spin: t * 3 + r, symbol: '$' });
      }
    });
  }

  // ------------------------------------------------------------------------------------------------ funnel
  else if (mode === 'funnel') {
    const steps = P.steps || [{ n: 200, label: 'ANSWERED THE AD', pre: 'ABOUT' }, { n: 60, label: 'SIGNED UP', pre: 'AT LEAST' }, { n: 15, label: 'TRAVELLED', pre: 'AT LEAST' }, { n: 1, label: 'CONFIRMED CASE', pre: '' }];
    const total = steps[0].n;
    // the grid shows at most 190 glyphs (10 rows of 19); bigger counts are drawn to scale, the card shows the real number
    const G = Math.min(total, 190), gl = n => (n >= total ? G : n > 0 ? Math.max(1, Math.round(n * G / total)) : 0);
    const sT = steps.map((s, i) => at((P.stepCues || [])[i], D * (0.2 + i * 0.22)) - 0.3);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#1f2442' });
    pill(487, 500, K.popIn(t, 0.05, 0.4), P.head || 'PER THE REPORT', { size: 26, dot: true });
    // current step
    let cur = -1; for (let i = 0; i < steps.length; i++) if (t >= sT[i]) cur = i;
    // counter card
    const ck = K.popIn(t, sT[0], 0.45);
    if (ck > 0 && cur >= 0) {
      const s = steps[cur], sw = clamp((t - sT[cur]) / 0.35);
      ctx.save(); ctx.translate(487, 600); ctx.scale(Math.min(1.03, ck), Math.min(1.03, ck));
      roundRect(ctx, -330, -62, 660, 124, 24); ctx.fillStyle = 'rgba(10,12,26,0.88)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
      ctx.globalAlpha = 0.3 + 0.7 * sw;
      const prev = cur > 0 ? steps[cur - 1].n : 0;
      const n = cur === 0 ? Math.round(K.countUp(s.n, t, sT[0], 0.8, 0)) : Math.round(lerp(prev, s.n, easeOutCubic(sw)));
      txt(String(n), -205, 4, 'display', 88, cur === steps.length - 1 ? RED : ACC, 'center', 220);
      if (s.pre) txt(s.pre, 120, -24, 'ui', 24, '#aab3d6', 'center', 380);
      txt(s.label, 120, s.pre ? 16 : 2, 'display', 32, '#ffffff', 'center', 390);
      ctx.restore();
    }
    // grid of people glyphs
    const COLS = 19, ROWS = Math.ceil(G / COLS), GX0 = 487 - (COLS - 1) * 36 / 2, GY0 = 720;
    const lit = cur < 0 ? G : gl(steps[cur].n);
    const litPrev = cur <= 0 ? G : gl(steps[cur - 1].n);
    const fade = cur <= 0 ? 1 : clamp((t - sT[cur]) / 0.6);
    for (let i = 0; i < G; i++) {
      const c = i % COLS, r = Math.floor(i / COLS);
      const appear = clamp((t - 0.1 - (c + r) * 0.02) / 0.3);
      if (appear <= 0) continue;
      const x = GX0 + c * 36, y = GY0 + r * 34;
      // pick order: the last one standing is the grid centre
      const rank = rankOf(i, COLS, ROWS);
      let a;
      if (rank < lit) a = 1; else if (rank < litPrev) a = 1 - 0.8 * fade; else a = 0.2;
      const last = cur === steps.length - 1 && rank === 0;
      ctx.save(); ctx.globalAlpha = appear * a;
      const col = last ? RED : (a > 0.5 ? (cur >= 1 ? ACC : '#dfe5ff') : '#5a6390');
      if (last) K.glow(ctx, x, y - 8, 46, RED, 0.6 + 0.2 * Math.sin(t * 4));
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(x, y - 14, 7, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, x - 9, y - 5, 18, 17, 7); ctx.fill();
      ctx.restore();
    }
  }

  // ------------------------------------------------------------------------------------------------ bans
  else if (mode === 'bans') {
    const cos = P.cos || ['COMPANY A', 'COMPANY B', 'COMPANY C'];
    const tBan = at(P.banCue, D * 0.3) - 0.35, tRem = at(P.removeCue, D * 0.62) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    K.cameraShake(ctx, t, tBan + 0.2, 0.3, 6);
    K.world.room(ctx, { t, time: 'night', lamp: false, window: false, picture: false, plant: false, wall: '#232848' });
    pill(487, 500, K.popIn(t, 0.05, 0.4), P.head || 'ACCOUNTS', { size: 28 });
    cos.forEach((c, i) => {
      const x = 215 + i * 272, tHit = tBan + i * 0.35;
      // account card
      const banned = clamp((t - tHit - 0.15) / 0.3);
      ctx.save(); ctx.translate(x, 790);
      roundRect(ctx, -105, -150, 210, 230, 22); ctx.fillStyle = banned > 0.5 ? '#3a3f55' : '#ffe3e6'; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = banned > 0.5 ? '#5a6080' : RED; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -80, 34, 0, Math.PI * 2); ctx.fillStyle = banned > 0.5 ? '#5a6080' : RED; ctx.fill();
      ctx.fillStyle = banned > 0.5 ? '#5a6080' : '#f0a6ae'; roundRect(ctx, -70, -26, 140, 18, 9); ctx.fill(); roundRect(ctx, -50, 6, 100, 14, 7); ctx.fill();
      if (banned > 0) { ctx.save(); ctx.translate(0, 64); const s = 0.42 * (1 + 0.4 * (1 - easeOutCubic(banned))); ctx.scale(s, s); K.drawLock(ctx, 0, 60, 1, { open: 0, shadow: false }); ctx.restore(); }
      ctx.restore();
      // gavel swings down on it
      const hit = clamp((t - tHit + 0.35) / 0.35);
      const gAlpha = 1 - clamp((t - tHit - 0.6) / 0.3);
      if (hit > 0 && gAlpha > 0) { ctx.save(); ctx.globalAlpha = gAlpha; K.drawGavel(ctx, x + 10, 650, 0.9, { hit, shadow: false }); ctx.restore(); }
      if (banned > 0) K.drawStamp(ctx, x, 1000, 0.62, { kind: 'cross', text: P.stamp || 'BANNED', land: clamp((t - tHit - 0.1) / 0.5) });
      pill(x, 1050, K.popIn(t, 0.15 + i * 0.15, 0.4), c, { size: 26, accent: i === 2 && t > tRem });
    });
    // the network web above the last counter, shattering on removeCue
    const rem = clamp((t - tRem) / 0.6);
    if (rem < 1) {
      ctx.save(); ctx.globalAlpha = 1 - rem;
      web(ctx, H, 487, 600, 0.55 + rem * 0.4, t, RED, 1, rem);
      ctx.restore();
    }
    if (t > tRem + 0.4) pill(487, 600, K.popIn(t, tRem + 0.4, 0.4), P.removed || 'NETWORK REMOVED', { size: 30, accent: true });
  }

  // ------------------------------------------------------------------------------------------------ caveat
  else if (mode === 'caveat') {
    const rows = P.rows || [
      { head: "COMPANIES' OWN FINDINGS", sub: 'Their reports', cue: P.ownCue, icon: 'doc' },
      { head: 'PAY NOT VERIFIED', sub: 'Per the report', cue: P.paidCue, icon: 'coin' },
      { head: 'FIRM DENIES IT', sub: 'Per news reports', cue: P.denyCue, icon: 'no' },
    ];
    const rT = rows.map((r, i) => at(r.cue, D * (0.2 + i * 0.28)) - 0.35);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 735 }]);
    K.world.room(ctx, { t, time: 'night', lamp: true, window: true, picture: false, plant: true });
    K.drawRobot(ctx, 220, 1030, 1.3, { t, state: 'thinking', seed: 5 });
    pill(487, 520, K.popIn(t, 0.05, 0.4), P.head || 'CAVEATS', { size: 30, accent: true });
    rows.forEach((r, i) => {
      const k = K.popIn(t, rT[i], 0.45); if (k <= 0) return;
      const y = 650 + i * 140, x0 = 380, w = 470;
      ctx.save(); ctx.translate(x0 + w / 2, y); ctx.scale(Math.min(1.03, k), Math.min(1.03, k)); ctx.translate(-(x0 + w / 2), -y);
      roundRect(ctx, x0, y - 60, w, 120, 22); ctx.fillStyle = 'rgba(10,12,26,0.9)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.stroke();
      // icon
      const ix = x0 + 58;
      ctx.beginPath(); ctx.arc(ix, y, 36, 0, Math.PI * 2); ctx.fillStyle = r.icon === 'no' ? RED : ACC; ctx.fill();
      ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
      if (r.icon === 'doc') { roundRect(ctx, ix - 15, y - 20, 30, 40, 4); ctx.fill(); ctx.strokeStyle = r.icon === 'no' ? RED : ACC; ctx.lineWidth = 3; for (let l = 0; l < 3; l++) { ctx.beginPath(); ctx.moveTo(ix - 9, y - 9 + l * 9); ctx.lineTo(ix + 9, y - 9 + l * 9); ctx.stroke(); } }
      else if (r.icon === 'coin') { txt('$?', ix, y + 2, 'display', 34, INK); }
      else { ctx.beginPath(); ctx.moveTo(ix - 14, y - 14); ctx.lineTo(ix + 14, y + 14); ctx.moveTo(ix + 14, y - 14); ctx.lineTo(ix - 14, y + 14); ctx.stroke(); }
      txt(r.head, x0 + 110, y - 16, 'display', 30, '#ffffff', 'left', w - 130);
      txt(r.sub, x0 + 110, y + 24, 'ui', 26, '#aab3d6', 'left', w - 130);
      ctx.restore();
    });
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------------------------------- helpers
// rank 0 = centre of the grid, then outward (deterministic), so the survivors cluster in the middle
function rankOf(i, cols, rows) {
  if (!rankOf.cache || rankOf.key !== cols * 1000 + rows) {
    const n = cols * rows, cx = (cols - 1) / 2, cy = (rows - 1) / 2;
    const idx = Array.from({ length: n }, (_, j) => j).sort((a, b) => {
      const da = Math.hypot(a % cols - cx, Math.floor(a / cols) - cy) + ((a * 7919) % 13) * 0.01;
      const db = Math.hypot(b % cols - cx, Math.floor(b / cols) - cy) + ((b * 7919) % 13) * 0.01;
      return da - db;
    });
    rankOf.cache = new Array(n); idx.forEach((j, r) => { rankOf.cache[j] = r; }); rankOf.key = cols * 1000 + rows;
  }
  return rankOf.cache[i];
}

function web(ctx, H, cx, cy, s, t, col, grow = 1, burst = 0) {
  const nodes = [];
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 + 0.3, r = i === 0 ? 0 : 120 + 50 * ((i * 37) % 5) / 5;
    const rr = r * (1 + burst * 1.5);
    nodes.push([cx + Math.cos(a) * rr * s * 1.4, cy + Math.sin(a) * rr * s * 0.9 + Math.sin(t * 1.5 + i) * 4]);
  }
  ctx.save(); ctx.strokeStyle = H.rgba(col, 0.6); ctx.lineWidth = 3 * Math.max(0.5, s);
  for (let i = 1; i < nodes.length; i++) {
    if (grow < i / nodes.length) continue;
    ctx.beginPath(); ctx.moveTo(nodes[0][0], nodes[0][1]); ctx.lineTo(nodes[i][0], nodes[i][1]); ctx.stroke();
    const j = i % (nodes.length - 1) + 1; ctx.beginPath(); ctx.moveTo(nodes[i][0], nodes[i][1]); ctx.lineTo(nodes[j][0], nodes[j][1]); ctx.stroke();
  }
  nodes.forEach(([x, y], i) => {
    if (grow < i / nodes.length) return;
    H.glow(ctx, x, y, 30 * s + 10, col, 0.4);
    ctx.beginPath(); ctx.arc(x, y, (i === 0 ? 26 : 16) * Math.max(0.4, s), 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  });
  ctx.restore();
}

function offerPhone(ctx, H, K, x, y, s, t, o) {
  const { roundRect, clamp } = H;
  const W = 330, Hh = 450;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.03);
  K.shadow(ctx, 0, Hh + 20, 260);
  roundRect(ctx, -W / 2, 0, W, Hh, 40); ctx.fillStyle = '#161927'; ctx.fill();
  ctx.save(); roundRect(ctx, -W / 2 + 14, 14, W - 28, Hh - 28, 28); ctx.clip();
  ctx.fillStyle = '#fbf7f2'; ctx.fillRect(-W / 2, 0, W, Hh);
  ctx.fillStyle = o.ACC; ctx.fillRect(-W / 2, 0, W, 86);
  const f = (s0, yy, kind, size, col) => { const ff = H.fitText(ctx, s0, kind, size, 16, W - 60); ctx.font = ff.font; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ff.text, 0, yy); };
  f(o.tag, 52, 'display', 30, '#141829');
  // lines type in
  const lines = [[o.job, 'display', 50, '#141829', 150], [o.pay, 'display', 34, '#2b3a78', 215]];
  lines.forEach(([s0, kind, size, col, yy], i) => {
    const k = clamp(o.typed - i * 0.5);
    if (k <= 0) return;
    const n = Math.max(1, Math.round(s0.length * Math.min(1, k)));
    f(s0.slice(0, n), yy, kind, size, col);
  });
  // grey copy lines + an apply button
  ctx.fillStyle = '#d7d2c6'; roundRect(ctx, -110, 262, 220, 14, 7); ctx.fill(); roundRect(ctx, -80, 290, 160, 14, 7); ctx.fill();
  roundRect(ctx, -100, 330, 200, 64, 32); ctx.fillStyle = '#2fbf71'; ctx.fill();
  f('APPLY', 362, 'display', 30, '#ffffff');
  if (o.dim > 0) { ctx.fillStyle = `rgba(30,10,20,${o.dim})`; ctx.fillRect(-W / 2, 0, W, Hh); }
  ctx.restore();
  // AI pen chip on the corner
  ctx.save(); ctx.translate(-W / 2 + 20, -6 + Math.sin(t * 6) * 6);
  roundRect(ctx, -44, -26, 88, 52, 26); ctx.fillStyle = '#141829'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = o.ACC; ctx.stroke();
  ctx.font = H.font('display', 28); ctx.fillStyle = o.ACC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('AI', 0, 2);
  ctx.restore();
  ctx.restore();
}

function signpost(ctx, H, K, x, y, k, text, RED, t) {
  if (k <= 0) return;
  const { roundRect } = H;
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.04, k), Math.min(1.04, k));
  K.shadow(ctx, 0, 0, 120);
  ctx.fillStyle = '#2a2433'; roundRect(ctx, -8, -300, 16, 300, 6); ctx.fill();
  ctx.save(); ctx.translate(0, -255); ctx.rotate(-0.04 + Math.sin(t * 2) * 0.01);
  ctx.beginPath(); ctx.moveTo(-100, -44); ctx.lineTo(70, -44); ctx.lineTo(104, 0); ctx.lineTo(70, 44); ctx.lineTo(-100, 44); ctx.closePath();
  ctx.fillStyle = '#1a0f16'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = RED; ctx.stroke();
  const f = H.fitText(ctx, text, 'display', 32, 18, 160); ctx.font = f.font; ctx.fillStyle = RED; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, -10, 2);
  ctx.restore();
  ctx.restore();
}

function jobGlyph(ctx, x, y, i, ACC) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fillStyle = '#2b3a78'; ctx.fill();
  ctx.strokeStyle = ACC; ctx.fillStyle = ACC; ctx.lineWidth = 6; ctx.lineCap = 'round';
  if (i % 2 === 0) { // steering wheel
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.moveTo(0, 0); ctx.lineTo(0, 20); ctx.stroke();
  } else { // wrench
    ctx.save(); ctx.rotate(-0.8);
    ctx.fillRect(-4, -6, 8, 30);
    ctx.beginPath(); ctx.arc(0, -14, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2b3a78'; ctx.fillRect(-4, -28, 8, 14);
    ctx.restore();
  }
  ctx.restore();
}

function passport(ctx, roundRect, x, y, ACC) {
  ctx.save(); ctx.translate(x, y);
  roundRect(ctx, -30, -40, 60, 80, 8); ctx.fillStyle = '#7a2b3e'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, -6, 14, 0, Math.PI * 2); ctx.strokeStyle = ACC; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = ACC; roundRect(ctx, -16, 20, 32, 5, 2); ctx.fill();
  ctx.restore();
}

function panel(ctx, H, x0, y0, w, h, k, title, body) {
  const { roundRect } = H;
  ctx.save(); ctx.translate(x0 + w / 2, y0 + h / 2); ctx.scale(Math.min(1.03, k), Math.min(1.03, k)); ctx.translate(-(x0 + w / 2), -(y0 + h / 2));
  roundRect(ctx, x0, y0, w, h, 20); ctx.fillStyle = 'rgba(10,12,26,0.92)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
  const f = H.fitText(ctx, title, 'display', 28, 18, w - 40); ctx.font = f.font; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x0 + 20, y0 + 32);
  body(x0 + 20, y0 + 62);
  ctx.restore();
}
