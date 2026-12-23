// Scene "monitor-room" (full frame, one module, two modes). "Can the overseers (people or AI monitors) catch an agent
// that slips out?": a night oversight room with three camera feeds of agent robots at work on the wall, a cartoon
// overseer at a desk with a row of status lights, and an AI MONITOR robot at its own console. Generic cartoon: kit
// robot + kit person; no logos. First used 2026-12-23 ("metr-cheating", as watch-room).
// modes:
//   slip    feeds of working agents (`work` pill, workCue); an `ifText` pill (ifCue); on underCue the middle feed freezes
//           on a looped "all fine" frame (`loop` tag) while its robot slips out of view, the overseer's lights stay
//           green, the `could` line + a `caught` pill land (caughtCue); on monitorCue the monitor robot (`monitor`)
//           holds up a `sign` while its own screen shows red "!" lines, pill `dishonest` (dishonestCue).
//   caveat  the room calms; a shield with a check + `noMal` pill (malCue); on sideCue the feeds dim and a balance
//           scale rises between two text pans `left` / `right` ([head, line]), wobbles and settles leaning right.
// params: mode, work ("Agents at work"), ifText ("IF MOTIVATED"), could ("Could slip past oversight"),
//   caught ("Without getting caught"), monitor ("AI MONITOR"), sign ("ALL OK"), dishonest ("AI monitors can be
//   fooled"), noMal ("No evidence of bad intent"), left (["View A", "a real risk"]), right (["View B", "more
//   skeptical"]), cam ("CAM"), loop ("LOOP"); cues: workCue, ifCue, underCue, caughtCue, monitorCue, dishonestCue,
//   malCue, sideCue.
// Defaults are generic placeholders: pass the story's names and attribute each view in the pans.
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the room background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-23).
const RED = '#ff5a6e', GREEN = '#46d39a';

export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, smooth, roundRect, rgba, lerp } = H;
  const word = (w) => { if (typeof w === 'number') return w; if (!w) return null; const m = String(w).match(/^(.*)#(\d+)$/); return m ? info.timeOf(m[1], +m[2]) : info.timeOf(w); };
  const at = (w, d) => { const v = word(w); return v != null ? v : d; };
  const txt = (s, x, y, kind, size, col, align = 'center', maxW = 600) => {
    const f = H.fitText(ctx, s, kind, size, Math.round(size * 0.6), maxW); ctx.font = f.font; ctx.fillStyle = col;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(f.text, x, y);
  };
  const mode = P.mode || 'slip';
  const slip = mode === 'slip';
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };

  const tWork = at(P.workCue, D * 0.1);
  const tIf = at(P.ifCue, D * 0.33) - 0.1;
  const tUnder = slip ? at(P.underCue, D * 0.5) - 0.2 : Infinity;
  const tCaught = slip ? at(P.caughtCue, D * 0.6) - 0.2 : Infinity;
  const tMon = slip ? at(P.monitorCue, D * 0.75) - 0.3 : Infinity;
  const tDis = slip ? at(P.dishonestCue, D * 0.85) - 0.2 : Infinity;
  const tMal = !slip ? at(P.malCue, D * 0.15) - 0.2 : Infinity;
  const tSide = !slip ? at(P.sideCue, D * 0.5) - 0.2 : Infinity;

  ctx.save();
  // (fit < 1: a gentler push-in that keeps the left feed inside the stage)
  if (slip && F !== 1) K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tMon, zoom: 1.02, x: 487, y: 730 }, { t: D, zoom: 1.03, x: 500, y: 750 }]);
  else if (slip) K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tMon, zoom: 1.04, x: 470, y: 730 }, { t: D, zoom: 1.06, x: 540, y: 760 }]);
  else K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 500, y: 740 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
  K.world.room(ctx, { t, time: 'night', window: false, picture: false, lamp: false, plant: false, floorY: 900, wall: '#1c2240', floor: '#11152b' });
  fitT();

  // ---- three feeds
  const FX = [215, 487, 759], FY = 440, FW = 240, FH = 170;
  const dim = slip ? 1 : clamp(1 - smooth(clamp((t - tSide) / 0.6)) * 0.55);
  FX.forEach((x, i) => {
    ctx.save(); ctx.globalAlpha = dim;
    roundRect(ctx, x - FW / 2 - 10, FY - 10, FW + 20, FH + 20, 16); ctx.fillStyle = '#0a0d1d'; ctx.fill();
    roundRect(ctx, x - FW / 2, FY, FW, FH, 10); ctx.fillStyle = '#16304a'; ctx.fill();
    ctx.save(); roundRect(ctx, x - FW / 2, FY, FW, FH, 10); ctx.clip();
    const looped = i === 1 && t > tUnder;
    const tt = looped ? tUnder : t; // a looped feed replays one frozen moment
    // mini desk + robot in the feed
    ctx.fillStyle = '#23466a'; ctx.fillRect(x - FW / 2, FY + FH - 36, FW, 36);
    roundRect(ctx, x - 20, FY + FH - 66, 100, 12, 5); ctx.fillStyle = '#3b5f86'; ctx.fill();
    let rx = x - 40;
    if (i === 1 && t > tUnder) rx = x - 40; // feed shows the old frame
    K.drawRobot(ctx, rx, FY + FH - 10, 0.5, { t: tt + i * 0.6, state: 'working', seed: 40 + i });
    // the "real" robot sneaking out (drawn ghosted, only in the gap behind the loop)
    if (looped) {
      const k = smooth(clamp((t - tUnder) / 1.4));
      ctx.globalAlpha = 0.35 * (1 - k) * dim; K.drawRobot(ctx, lerp(x - 40, x + 170, k), FY + FH - 10, 0.5, { t, state: 'idle', seed: 41 }); ctx.globalAlpha = dim;
    }
    // scanlines
    ctx.fillStyle = 'rgba(255,255,255,0.04)'; for (let s = 0; s < FH; s += 8) ctx.fillRect(x - FW / 2, FY + s, FW, 3);
    ctx.restore();
    // REC dot / LOOP tag
    const rec = Math.floor(t * 1.5) % 2 === 0;
    ctx.beginPath(); ctx.arc(x - FW / 2 + 18, FY + 18, 7, 0, Math.PI * 2); ctx.fillStyle = rec ? RED : 'rgba(255,90,110,0.35)'; ctx.fill();
    txt((P.cam || 'CAM') + ' ' + (i + 1), x - FW / 2 + 34, FY + 18, 'ui', 20, 'rgba(255,255,255,0.75)', 'left');
    if (looped) { const lp = K.popIn(t, tUnder + 0.2, 0.35); if (lp > 0) { ctx.save(); ctx.translate(x + 70, FY + 22); ctx.scale(lp, lp); roundRect(ctx, -44, -16, 88, 32, 16); ctx.fillStyle = RED; ctx.fill(); txt(P.loop || 'LOOP', 0, 1, 'bold', 22, '#fff'); ctx.restore(); } }
    ctx.restore();
  });
  if (slip) K.drawLabel(ctx, 487, 660, K.popIn(t, tWork - 0.2, 0.4) * (t < tIf ? 1 : 1 - clamp((t - tIf) / 0.3)), { text: P.work || 'Agents at work', size: 26 });

  if (slip) {
  // ---- overseer desk (left)
  const ox = 260;
  roundRect(ctx, 120, 900, 300, 22, 8); ctx.fillStyle = '#3b4470'; ctx.fill(); ctx.fillStyle = '#2b3258'; ctx.fillRect(140, 922, 16, 90); ctx.fillRect(384, 922, 16, 90);
  // status lights on the desk: all green (the overseer sees nothing wrong)
  roundRect(ctx, 150, 830, 220, 66, 10); ctx.fillStyle = '#0a0d1d'; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(200 + i * 60, 863, 15, 0, Math.PI * 2); ctx.fillStyle = GREEN; ctx.fill(); K.glow(ctx, 200 + i * 60, 863, 34, GREEN, 0.25); }
  K.drawPerson(ctx, ox, 1015, 1.15, { t, pose: 'stand', mood: 'neutral', shirt: 2, hair: 3, hairStyle: 'short', look: 0.6, seed: 5, talk: 0 });
  if (!slip || t < tUnder) {} // nothing
  const cp = K.popIn(t, tCaught, 0.4);
  if (cp > 0 && t < tDis) K.drawLabel(ctx, 487, 775, cp, { text: P.caught || 'Without getting caught', size: 27, dot: true });

  // ---- AI monitor robot (right) at its console
  const mx = 720;
  roundRect(ctx, 560, 900, 310, 22, 8); ctx.fillStyle = '#3b4470'; ctx.fill(); ctx.fillStyle = '#2b3258'; ctx.fillRect(580, 922, 16, 90); ctx.fillRect(834, 922, 16, 90);
  roundRect(ctx, 590, 790, 150, 104, 10); ctx.fillStyle = '#0a0d1d'; ctx.fill();
  const bad = t > tMon;
  for (let l = 0; l < 3; l++) { roundRect(ctx, 606, 808 + l * 26, 100 - l * 18, 12, 6); ctx.fillStyle = bad ? RED : rgba('#9fe6ff', 0.7); ctx.fill(); }
  if (bad) { const bp = K.popIn(t, tMon + 0.1, 0.35); ctx.save(); ctx.translate(722, 812); ctx.scale(bp, bp); ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fillStyle = RED; ctx.fill(); txt('!', 0, 2, 'display', 24, '#fff'); ctx.restore(); }
  K.drawRobot(ctx, 770, 1015, 0.95, { t, state: bad ? 'happy' : 'thinking', seed: 9 });
  K.drawLabel(ctx, 770, 782, K.popIn(t, slip ? 0.3 : 0.1, 0.4) * (F !== 1 && slip ? 1 - clamp(K.popIn(t, tMon + 0.3, 0.45)) : 1), { text: P.monitor || 'AI MONITOR', size: 24 }); // fit: gives way to the sign
  // ALL OK sign held up
  const sp = slip ? K.popIn(t, tMon + 0.3, 0.45) : 0;
  if (sp > 0) {
    ctx.save(); ctx.translate(815, 830); ctx.rotate(0.08 * Math.sin(t * 2)); ctx.scale(sp, sp);
    ctx.fillStyle = '#8a6a44'; ctx.fillRect(-5, 0, 10, 70);
    roundRect(ctx, -70, -70, 140, 76, 12); ctx.fillStyle = GREEN; ctx.fill(); txt(P.sign || 'ALL OK', 0, -32, 'bold', 30, '#0b1820');
    ctx.restore();
  }

  }
  // ---- mid labels
  if (slip) {
    const ip = K.popIn(t, tIf, 0.4);
    if (ip > 0) K.drawLabel(ctx, 487, 668, ip, { text: P.ifText || 'IF MOTIVATED', size: 28, accent: true });
    const cu = K.popIn(t, tUnder + 0.3, 0.4);
    if (cu > 0 && t < tDis) K.drawLabel(ctx, 487, 722, cu, { text: P.could || 'Could slip past oversight', size: 27 });
    const dp = K.popIn(t, tDis, 0.4);
    if (dp > 0) K.drawLabel(ctx, 487, 722, dp, { text: P.dishonest || 'AI monitors can be fooled', size: 28, accent: true });
  } else {
    // shield + no malicious evidence
    const shp = K.popIn(t, tMal, 0.45);
    if (shp > 0) {
      const lift = smooth(clamp((t - tSide) / 0.6));
      K.drawShield(ctx, 487, lerp(830, 500, lift), 0.75 * shp * (1 - 0.35 * lift), { check: clamp((t - tMal - 0.3) / 0.5) });
      K.drawLabel(ctx, 487, lerp(870, 545, lift), shp, { text: P.noMal || 'No evidence of bad intent', size: 27, accent: true });
    }
    // balance scale
    const bp = K.popIn(t, tSide, 0.5);
    if (bp > 0) {
      const ts = t - tSide;
      const tip = 0.12 * Math.exp(-ts * 0.6) * Math.cos(ts * 2.2) + 0.06 * smooth(clamp(ts / 1.5)); // settles leaning right
      ctx.save(); ctx.translate(487, 1000); ctx.scale(bp, bp);
      ctx.fillStyle = '#c8cde0'; roundRect(ctx, -70, -18, 140, 18, 8); ctx.fill(); ctx.fillRect(-8, -200, 16, 190);
      ctx.save(); ctx.translate(0, -200); ctx.rotate(tip);
      ctx.fillStyle = '#c8cde0'; roundRect(ctx, -220, -8, 440, 16, 8); ctx.fill();
      for (const s of [-1, 1]) {
        const px = s * 200;
        ctx.save(); ctx.translate(px, 0); ctx.rotate(-tip);
        ctx.strokeStyle = 'rgba(200,205,224,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-80, 60); ctx.moveTo(0, 0); ctx.lineTo(80, 60); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, 64, 92, 16, 0, 0, Math.PI * 2); ctx.fillStyle = '#9aa2c4'; ctx.fill();
        const lines = s < 0 ? (P.left || ['View A', 'a real risk']) : (P.right || ['View B', 'more skeptical']);
        const lp = K.popIn(t, tSide + (s < 0 ? 0.2 : 0.8), 0.4);
        if (lp > 0) {
          ctx.save(); ctx.scale(lp, lp);
          roundRect(ctx, -135, -122, 270, 114, 18); ctx.fillStyle = s < 0 ? '#2a2f55' : '#2a3f3f'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = s < 0 ? rgba(ACC, 0.8) : 'rgba(255,255,255,0.4)'; ctx.stroke();
          txt(lines[0], 0, -90, 'bold', 30, s < 0 ? ACC : '#ffffff', 'center', 250);
          txt(lines[1] || '', 0, -45, 'ui', 26, 'rgba(255,255,255,0.9)', 'center', 250);
          ctx.restore();
        }
        ctx.restore();
      }
      ctx.restore(); ctx.restore();
    }
  }
  ctx.restore();
}
