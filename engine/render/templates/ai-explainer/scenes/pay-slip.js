// Scene "pay-slip" (full frame; one mode per beat; first used 2026-12-20 for a lab's average pay per UK staff
// member). Company pay averages told with cartoon objects: a payroll printer, a company-register cabinet and a
// row of generic staff. Companies appear only as plain-text pills (no logos); people are generic kit cartoons.
// Fits: "company X's staff cost / average pay per head" stories from company accounts, pay filings, payroll news.
// Cue params are narration words ("word#n" = (n+1)th time spoken) or seconds; without them, fractions of the beat.
// modes (params.mode):
//   hook    cold open: a big PAYROLL printer is already spitting out a tall payslip at frame 0; the TOTAL row slams
//           in with `amount` (~0.7 s), two coworkers recoil (shocked), a `chip` pill lands under it (~1.3 s).
//           params: who ("Company", '' hides it), amount ("$X"), tag ("Average per staff"), chip ("On average"),
//           printer ("PAYROLL"), slip ("PAYSLIP"), total ("TOTAL")
//   filing  records hall: a folder (`folder`) flies into a `cabinet` drawer (folderCue), a `date` pill (dateCue);
//           a panel counts `cost` up (costCue), a grid of `people` tiny staff icons fills (peopleCue), then the
//           `each` result pill lands (eachCue). A clerk stands by the cabinet.
//           params: folder ("ACCOUNTS"), cabinet ("COMPANY REGISTER"), company ("Company"), date ("Filed"), cost
//           ("$X million"; a figure like "$120.8m" counts up), costLabel ("Staff costs"), people (100, <= 120 icons),
//           peopleLabel ("<people> staff"), each ("≈ $X each")
//   caveat  office: a row of six generic staff each get a "?" bubble; a dashed AVERAGE line sweeps across above
//           them; a ledger book (`book`) pops (bookCue); two pills (pill1Cue, pill2Cue).
//           params: book ("ACCOUNTS"), avg ("AVERAGE"), pill1 ("Includes share awards"), pill2 ("Not anyone's payslip")
// fit (0.86): uniform scale of everything after the background, around (487, 1030), so the action and text stay
//   inside x 60-915 under the template zoom; 1 = the original first-night layout.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = info.helpers.kit, P = info.params || {}, D = info.duration;
  const { clamp, lerp, roundRect, rgba, mixHex } = H;
  const ACC = info.accent;
  const cue = (w, fb) => {
    if (typeof w === 'number') return w;
    if (!w) return fb;
    const m = String(w).match(/^(.*)#(\d+)$/);
    const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(w);
    return v == null ? fb : v;
  };
  const pill = (x, y, p, text, o = {}) => { if (p > 0) K.drawLabel(ctx, x, y, p, Object.assign({ text, size: 28 }, o)); };
  // count a formatted figure ("$120.8m") up from 0, keeping prefix/suffix/decimals
  const countFmt = (s, u) => {
    const m = String(s).match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
    if (!m) return s;
    const dec = (m[2].split('.')[1] || '').length, v = parseFloat(m[2].replace(/,/g, '')) * clamp(u);
    let num = v.toFixed(dec);
    if (m[2].includes(',')) num = Number(num).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return m[1] + num + m[3];
  };
  const mode = P.mode || 'hook';
  ctx.save();

  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.04, x: 487, y: 700 }, { t: D, zoom: 1.0, x: 487, y: 725 }]);
    K.world.office(ctx, { t, time: 'night' }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    const amtAt = 0.65, chipAt = 1.25;
    // coworkers recoil
    const jump = K.phase(t, amtAt, amtAt + 0.35);
    const hop = Math.sin(clamp(jump) * Math.PI) * 26;
    K.drawPerson(ctx, 165, 1035 - hop, 1.45, { t, pose: t < amtAt ? 'point' : 'shrug', mood: t < amtAt ? 'neutral' : 'shocked', shirt: 1, hairStyle: 'bun', skin: 2, look: 0.6, seed: 3 });
    K.drawPerson(ctx, 812, 1035 - hop * 0.8, 1.45, { t, pose: t < amtAt ? 'stand' : 'cheer', mood: t < amtAt ? 'happy' : 'shocked', shirt: 3, hairStyle: 'short', skin: 0, look: -0.6, flip: true, seed: 9 });
    // printer
    const PX = 487, PY = 1010, PW = 380, PHh = 170;
    K.shadow(ctx, PX, PY, PW + 40);
    roundRect(ctx, PX - PW / 2, PY - PHh, PW, PHh, 22); ctx.fillStyle = '#c9d2e6'; ctx.fill();
    roundRect(ctx, PX - PW / 2, PY - PHh * 0.42, PW, PHh * 0.42, 18); ctx.fillStyle = '#9fabc4'; ctx.fill();
    roundRect(ctx, PX - PW / 2 + 30, PY - PHh - 8, PW - 60, 26, 10); ctx.fillStyle = '#2b3350'; ctx.fill(); // output slot
    ctx.font = K.font.ui(26); ctx.fillStyle = '#2b3350'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(String(P.printer || 'PAYROLL'), PX - PW / 2 + 30, PY - 40);
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(PX + 110 + i * 32, PY - 40, 9, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? (Math.sin(t * 9) > 0 ? ACC : '#4a5574') : '#4a5574'; ctx.fill(); }
    // paper rising out of the slot (already out at frame 0)
    const rise = 1 - Math.pow(1 - clamp(t / 1.0), 3);
    const top = lerp(600, 418, rise), bot = PY - PHh - 2, SW = 340, sx = PX - SW / 2;
    const wob = t < 1.0 ? Math.sin(t * 30) * 2 : 0;
    ctx.save(); ctx.translate(wob, 0);
    ctx.beginPath(); ctx.rect(sx - 20, 300, SW + 40, bot - 300); ctx.clip();
    roundRect(ctx, sx, top, SW, bot - top + 20, 10); ctx.fillStyle = '#f6f3ea'; ctx.fill();
    ctx.fillStyle = '#e4dfcf'; ctx.fillRect(sx, top + 64, SW, 3);
    ctx.font = K.font.display(30); ctx.fillStyle = '#20263d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    { const f0 = H.fitText(ctx, String(P.slip || 'PAYSLIP'), 'display', 30, 18, SW - 30); ctx.font = f0.font; ctx.fillText(String(P.slip || 'PAYSLIP'), PX, top + 36); }
    if (P.who !== '') { ctx.font = K.font.ui(24); ctx.fillStyle = '#4b5470'; ctx.fillText(String(P.who || 'Company'), PX, top + 92); }
    ctx.font = K.font.body(22); ctx.fillStyle = '#4b5470';
    const tag = String(P.tag || 'Average per staff');
    const ft = H.fitText(ctx, tag, 'body', 24, 18, SW - 30); ctx.font = ft.font; ctx.fillText(tag, PX, top + 128);
    for (let i = 0; i < 3; i++) { roundRect(ctx, sx + 30, top + 158 + i * 26, 150 - i * 20, 10, 5); ctx.fillStyle = '#d8d2c0'; ctx.fill(); roundRect(ctx, sx + SW - 110, top + 158 + i * 26, 80, 10, 5); ctx.fill(); }
    ctx.restore();
    // TOTAL row slam (outside the clip so the overshoot can grow)
    const ap = K.popIn(t, amtAt, 0.45);
    if (ap > 0) {
      const ty = top + 300;
      ctx.save(); ctx.translate(PX + wob, ty); ctx.scale(ap, ap);
      roundRect(ctx, -SW / 2 + 14, -62, SW - 28, 124, 16); ctx.fillStyle = ACC; ctx.fill();
      ctx.font = K.font.ui(22); ctx.fillStyle = mixHex(ACC, '#000000', 0.7); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(P.total || 'TOTAL'), 0, -38);
      const f2 = H.fitText(ctx, String(P.amount || '$X'), 'display', 84, 40, SW - 60); ctx.font = f2.font;
      ctx.fillText(String(P.amount || '$X'), 0, 14);
      ctx.restore();
      const b = (t - amtAt - 0.3) / 0.5;
      if (b > 0 && b < 1) { ctx.strokeStyle = rgba(ACC, 1 - b); ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r0 = 190 + 50 * b; ctx.beginPath(); ctx.moveTo(PX + Math.cos(a) * r0, ty + Math.sin(a) * r0 * 0.6); ctx.lineTo(PX + Math.cos(a) * (r0 + 24), ty + Math.sin(a) * (r0 + 24) * 0.6); ctx.stroke(); } }
    }
    pill(PX, 1058, K.popIn(t, chipAt, 0.4), String(P.chip || 'On average'), { accent: false, dot: true });
  }

  else if (mode === 'filing') {
    const folderAt = cue(P.folderCue, D * 0.12), dateAt = cue(P.dateCue, D * 0.25), costAt = cue(P.costCue, D * 0.42),
      peopleAt = cue(P.peopleCue, D * 0.6), eachAt = cue(P.eachCue, D * 0.8);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 520, y: 720 }]);
    K.world.room(ctx, { t, time: 'night', wall: '#26344a', floor: '#1a2233', window: false, lamp: false, picture: false, plant: false }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    // background shelves of cabinets
    for (let i = 0; i < 9; i++) { const x = -40 + i * 130; roundRect(ctx, x, 470, 118, 520, 8); ctx.fillStyle = 'rgba(255,255,255,0.045)'; ctx.fill(); for (let r = 0; r < 5; r++) { roundRect(ctx, x + 12, 490 + r * 100, 94, 80, 6); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill(); } }
    // main cabinet
    const CX = 335, CW = 250, CT = 560, CB = 1010;
    K.shadow(ctx, CX, CB, CW + 30);
    roundRect(ctx, CX - CW / 2, CT, CW, CB - CT, 14); ctx.fillStyle = '#8a96ad'; ctx.fill();
    roundRect(ctx, CX - CW / 2, CT, 20, CB - CT, 8); ctx.fillStyle = '#717d94'; ctx.fill();
    // plate
    roundRect(ctx, CX - 118, CT - 64, 236, 52, 12); ctx.fillStyle = '#1b2236'; ctx.fill();
    ctx.font = K.font.ui(22); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const fp = H.fitText(ctx, String(P.cabinet || 'COMPANY REGISTER'), 'ui', 24, 16, 216); ctx.font = fp.font;
    ctx.fillText(String(P.cabinet || 'COMPANY REGISTER'), CX, CT - 37);
    // drawers: top one slides open around the drop
    const open = K.phase(t, folderAt - 0.9, folderAt - 0.5) * (1 - K.phase(t, folderAt + 0.6, folderAt + 1.1));
    for (let r = 3; r >= 0; r--) {
      const y = CT + 16 + r * 108, dx = r === 0 ? open * 60 : 0;
      if (r === 0 && open > 0) { roundRect(ctx, CX - CW / 2 + 22 + dx, y - 26 * open, CW - 34, 40, 6); ctx.fillStyle = '#d8c79a'; ctx.fill(); }
      roundRect(ctx, CX - CW / 2 + 16 + dx, y, CW - 30, 92, 10); ctx.fillStyle = r === 0 && t > folderAt + 0.4 ? mixHex('#a4afc4', ACC, 0.25 * (1 - K.phase(t, folderAt + 1, folderAt + 3))) : '#a4afc4'; ctx.fill();
      roundRect(ctx, CX - 40 + dx, y + 36, 80, 18, 9); ctx.fillStyle = '#5d6880'; ctx.fill();
    }
    // flying folder
    const fu = K.phase(t, folderAt - 1.2, folderAt + 0.2, H.easeInOutCubic);
    if (fu < 1) {
      const fx = lerp(760, CX + 40, fu), fy = lerp(560, CT - 10, fu) - Math.sin(fu * Math.PI) * 120, rot = lerp(0.4, 0, fu);
      const fs = fu > 0.85 ? lerp(1, 0.6, (fu - 0.85) / 0.15) : 1;
      ctx.save(); ctx.translate(fx, fy); ctx.rotate(rot); ctx.scale(fs, fs);
      roundRect(ctx, -110, -80, 90, 30, 8); ctx.fillStyle = '#c9a85a'; ctx.fill();
      roundRect(ctx, -110, -60, 220, 150, 12); ctx.fillStyle = '#e8c97a'; ctx.fill();
      ctx.font = K.font.display(24); ctx.fillStyle = '#3b2e12'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(P.folder || 'ACCOUNTS'), 0, -8);
      if (P.company) { ctx.font = K.font.ui(18); ctx.fillText(String(P.company), 0, 34); }
      ctx.restore();
    }
    // company + date pills over the cabinet
    pill(CX, 470, K.popIn(t, folderAt + 0.2, 0.4), String(P.company || 'Company'), { size: 26, dot: true });
    pill(CX, 1060, K.popIn(t, dateAt, 0.4), String(P.date || 'Filed'), { size: 26, accent: true });
    // clerk
    K.drawPerson(ctx, 150, 1035, 1.1, { t, pose: t > folderAt && t < folderAt + 1.5 ? 'point' : 'stand', mood: 'neutral', shirt: 2, hairStyle: 'curly', skin: 3, look: 0.5, seed: 4 });
    // panel: staff costs
    const PX0 = 545, PX1 = 915, PW = PX1 - PX0;
    const cp = K.popIn(t, costAt - 0.2, 0.45);
    if (cp > 0) {
      ctx.save(); ctx.translate(PX0 + PW / 2, 560); ctx.scale(cp, cp); ctx.translate(-(PX0 + PW / 2), -560);
      roundRect(ctx, PX0, 450, PW, 210, 22); ctx.fillStyle = 'rgba(10,14,28,0.88)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = rgba(ACC, 0.5); ctx.stroke();
      ctx.font = K.font.ui(26); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(P.costLabel || 'Staff costs'), PX0 + PW / 2, 494);
      const cu = K.phase(t, costAt, costAt + 1.4, H.easeOutCubic);
      const txt = countFmt(P.cost || '$X million', cu);
      ctx.font = K.font.display(76); if (ctx.measureText(String(P.cost || '$X million')).width > PW - 30) ctx.font = H.fitText(ctx, String(P.cost || '$X million'), 'display', 76, 30, PW - 30).font; ctx.fillStyle = ACC; ctx.fillText(txt, PX0 + PW / 2, 584);
      ctx.restore();
    }
    // grid of staff icons
    const N = Math.min(120, P.people || 100), COLS = 13, step = 27;
    const gp = K.phase(t, peopleAt - 0.3, peopleAt + 1.4);
    if (gp > 0) {
      roundRect(ctx, PX0, 690, PW, 300, 22); ctx.fillStyle = rgba('#0a0e1c', 0.85 * clamp(gp * 4)); ctx.fill();
      const shown = Math.round(N * gp);
      const gx = PX0 + (PW - (COLS - 1) * step) / 2;
      for (let i = 0; i < shown; i++) {
        const c = i % COLS, r = Math.floor(i / COLS), x = gx + c * step, y = 790 + r * 26;
        const pulse = t > eachAt ? 0.5 + 0.5 * Math.sin(t * 5 - i * 0.2) : 0;
        const col = mixHex('#cfd8ee', ACC, pulse);
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - 9, 5.5, 0, Math.PI * 2); ctx.fill();
        roundRect(ctx, x - 7, y - 2, 14, 12, 5); ctx.fill();
      }
      ctx.font = K.font.ui(26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.globalAlpha = clamp(gp * 3); ctx.fillText(String(P.peopleLabel || `${N} staff`), PX0 + PW / 2, 730); ctx.globalAlpha = 1;
    }
    // result
    const ep = K.popIn(t, eachAt, 0.45);
    if (ep > 0) {
      ctx.save(); ctx.translate(PX0 + PW / 2, 1010); ctx.scale(ep, ep);
      ctx.font = K.font.display(44); const txt = String(P.each || '≈ $X each');
      const w = Math.min(PW + 20, ctx.measureText(txt).width + 50);
      roundRect(ctx, -w / 2, -40, w, 80, 40); ctx.fillStyle = ACC; ctx.fill();
      const f3 = H.fitText(ctx, txt, 'display', 44, 24, w - 40); ctx.font = f3.font;
      ctx.fillStyle = mixHex(ACC, '#000000', 0.72); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2);
      ctx.restore();
    }
  }

  else { // caveat
    const bookAt = cue(P.bookCue, D * 0.25), p1At = cue(P.pill1Cue, D * 0.45), p2At = cue(P.pill2Cue, D * 0.7);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 740 }]);
    K.world.room(ctx, { t, time: 'dusk', window: true, lamp: false, picture: false, plant: true }); { const F = P.fit == null ? 0.86 : +P.fit; if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } } // fit: keep the action inside the stage under the template zoom
    // AVERAGE line sweeping across
    const lu = K.phase(t, 0.2, 1.4, H.easeInOutCubic), LY = 690;
    ctx.save(); ctx.setLineDash([22, 14]); ctx.lineWidth = 7; ctx.strokeStyle = ACC; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(80, LY); ctx.lineTo(lerp(80, 900, lu), LY); ctx.stroke(); ctx.restore();
    pill(800, LY - 14, K.popIn(t, 1.1, 0.4), String(P.avg || 'AVERAGE'), { accent: true, size: 26 });
    // six staff with "?" bubbles
    const xs = [125, 270, 415, 560, 705, 850];
    xs.forEach((x, i) => {
      K.drawPerson(ctx, x, 1035, 1.05, { t, pose: i % 3 === 1 ? 'shrug' : 'stand', mood: i % 2 ? 'neutral' : 'happy', shirt: i % 5, skin: (i * 2) % 5, hair: i % 4, hairStyle: ['short', 'long', 'bun', 'curly', 'short', 'long'][i], look: (i - 2.5) * 0.15, seed: 20 + i });
      const bp = K.popIn(t, 0.6 + i * 0.35, 0.35);
      if (bp > 0) {
        const by = 755 + Math.sin(t * 2 + i) * 4;
        ctx.save(); ctx.translate(x, by); ctx.scale(bp, bp);
        ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(-8, 26); ctx.lineTo(0, 42); ctx.lineTo(8, 26); ctx.fill();
        ctx.font = K.font.display(36); ctx.fillStyle = '#20263d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 2);
        ctx.restore();
      }
    });
    // ledger book
    const bkp = K.popIn(t, bookAt - 0.2, 0.45);
    if (bkp > 0) K.drawRulebook(ctx, 310, 640, 0.72 * bkp, { open: K.phase(t, bookAt + 0.2, bookAt + 0.9), title: String(P.book || 'ACCOUNTS') });
    pill(310, 680, K.popIn(t, bookAt + 0.3, 0.4), String(P.book || 'ACCOUNTS'), { size: 24 });
    pill(690, 520, K.popIn(t, p1At, 0.4), String(P.pill1 || 'Includes share awards'), { size: 28, dot: true });
    pill(690, 600, K.popIn(t, p2At, 0.4), String(P.pill2 || 'Not anyone\'s payslip'), { size: 28, accent: true });
  }
  ctx.restore();
}
