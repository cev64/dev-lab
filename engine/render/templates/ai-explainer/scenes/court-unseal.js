// Scene "court-unseal" (full frame, one beat per mode). "A sealed court filing is unsealed / what each side says":
// generic courtroom (kit world, balance emblem only). First used 2026-12-25 ("meta-benefits": a less-redacted filing
// in a copyright suit against an AI company goes public).
// modes (params.mode):
//   unseal  a big court envelope (`envLabel`) sits on the bench with a red wax seal; a case pill (`case`) pops on
//           caseCue; an allegation card (`allegeHead` + `allege`) on allegeCue; on openCue the seal cracks, the flap
//           opens and a filing (`filingTitle`) slides up covered in black bars that peel off one by one (rows in
//           `keep` stay redacted: "fewer", not none), a `date` pill and a `fewer` pill land. A generic cartoon
//           person (left) and the kit robot as the AI stand-in (right, `bot` text pill) watch.
//   sides   a big balance scale over the bench: left pan card (`leftHead`, `left`), right pan card (`rightHead`,
//           `right`) pop on leftCue / rightCue, the beam tips and settles level; on bannerCue a banner (`banner`)
//           lands and on dateCue a pill (`date`) pops. A gavel rests unstruck (no ruling).
// Parties appear only as TEXT. Word allegations as allegations (the cards carry the attribution).
// params (all optional): mode ("unseal"), case ("Plaintiff v. Defendant"), allegeHead ("THE LAWSUIT CLAIMS"),
//   allege ("Claim goes here"), date (unseal "DATE" / sides "Hearing: DATE"), fewer ("Fewer black bars"),
//   bot ("AI company"), envLabel ("COURT FILING"), filingTitle ("FILING"), keep (row indices 0-8 left redacted;
//   [2, 6]), leftHead ("PLAINTIFF ALLEGES"), left ("Claim"), rightHead ("DEFENDANT SAYS"), right ("Response"),
//   banner ("Allegations, not a ruling"), gavel (true; false hides it), cues caseCue, allegeCue, openCue, leftCue, rightCue, bannerCue, dateCue.
//   Defaults are generic placeholders: pass the story's party names and wording exactly ("" hides a pill).
// Cue params are narration words ("word#n" = the (n+1)th time in this scene) or seconds; else fractions of the scene.
// fit (0.86): uniform scale of everything after the courtroom background, around (487, 1030), so the action and text
//   stay inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-25).
// Fits: court filings unsealed, redactions lifted, lawsuits against AI companies, "each side says" summaries.
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth } = H;
  const at = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const m = String(w).match(/^(.*)#(\d+)$/); const v = m ? info.timeOf(m[1], +m[2]) : info.timeOf(String(w));
    return v == null ? d : v;
  };
  const label = (x, y, k, o) => {
    if (k <= 0 || !o.text) return;
    const size = o.size || 24;
    ctx.save(); ctx.font = K.font.ui(size); ctx.letterSpacing = '1px';
    const w = ctx.measureText(String(o.text)).width + size * 1.4 + (o.dot ? size * 0.8 : 0); ctx.restore();
    x = clamp(x, 135 + w / 2, Math.max(135 + w / 2, 840 - w / 2));
    K.drawLabel(ctx, x, y, Math.min(1.04, k), o);
  };
  const card = (cx, cy, w, k, head, body, o = {}) => {
    if (k <= 0) return;
    const bs = o.size || 32;
    const lines = H.wrap(ctx, String(body || ''), 'bold', bs, w - 44);
    const h = 26 + 30 + 10 + lines.length * bs * 1.18 + 22;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(Math.min(1.04, k), Math.min(1.04, k)); if (o.rot) ctx.rotate(o.rot);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; H.roundRect(ctx, -w / 2 + 6, -h / 2 + 8, w, h, 20); ctx.fill();
    H.roundRect(ctx, -w / 2, -h / 2, w, h, 20); ctx.fillStyle = o.light ? '#f4f6fb' : 'rgba(10,12,26,0.95)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = o.light ? '#c8cde0' : H.rgba(ACC, 0.8); H.roundRect(ctx, -w / 2, -h / 2, w, h, 20); ctx.stroke();
    let hs = 22; ctx.letterSpacing = '2px'; ctx.font = H.font('ui', hs);
    while (hs > 16 && ctx.measureText(String(head || '').toUpperCase()).width > w - 44) { hs -= 1; ctx.font = H.font('ui', hs); }
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = o.light ? '#5a6285' : ACC; ctx.fillText(String(head || '').toUpperCase(), -w / 2 + 22, -h / 2 + 26 + 13);
    ctx.letterSpacing = '0px';
    ctx.font = H.font('bold', bs); ctx.fillStyle = o.light ? '#141829' : '#ffffff'; ctx.textBaseline = 'alphabetic';
    lines.forEach((ln, i) => ctx.fillText(ln, -w / 2 + 22, -h / 2 + 26 + 30 + 10 + bs * 0.92 + i * bs * 1.18));
    ctx.restore();
  };
  const mode = P.mode || 'unseal';
  const F = P.fit == null ? 0.86 : +P.fit;
  const fitT = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const keep = Array.isArray(P.keep) ? P.keep.map(Number) : [2, 6];
  const pick = (v, d) => (v == null ? d : v);

  ctx.save();
  if (mode === 'unseal') {
    const tCase = at(P.caseCue, D * 0.12) - 0.15;
    const tAllege = at(P.allegeCue, D * 0.35) - 0.2;
    const tOpen = at(P.openCue, D * 0.62) - 0.3;
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: tOpen, zoom: 1.02, x: 487, y: 720 }, { t: D, zoom: 1.06, x: 487, y: 700 }]);
    K.world.courtroom(ctx, { t });
    fitT();
    // watchers
    K.drawPerson(ctx, 165, 1040, 1.4, { t, pose: t > tOpen + 0.6 ? 'point' : 'stand', mood: 'neutral', shirt: 3, hair: 0, hairStyle: 'curly', look: 0.6, seed: 2 });
    K.drawRobot(ctx, 820, 1040, 1.05, { t, state: t > tOpen + 0.6 ? 'thinking' : 'idle', flip: true, seed: 4 });
    const bp = K.popIn(t, tCase + 0.3, 0.4);
    label(820, 770, bp * (1 - smooth((t - tAllege) / 0.3)), { text: pick(P.bot, 'AI company'), size: 26 });
    // the envelope on the bench (centre)
    const EX = 487, EY = 860;
    const open = smooth((t - tOpen) / 0.5);
    const rise = smooth((t - tOpen - 0.35) / 0.8);
    // filing sliding up out of the envelope (drawn behind the front of the envelope)
    if (rise > 0) {
      const FW = 300, FH = 380, fx = EX - FW / 2, fy = EY - 60 - rise * 330;
      ctx.save();
      ctx.beginPath(); ctx.rect(EX - 260, 200, 520, EY - 60 + 10 - 200); ctx.clip();
      H.roundRect(ctx, fx, fy, FW, FH, 10); ctx.fillStyle = '#f7f5ee'; ctx.fill();
      ctx.font = H.font('display', 22); ctx.fillStyle = '#1b2140'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      { const ff = H.fitText(ctx, String(P.filingTitle || 'FILING'), 'display', 22, 16, FW - 40); ctx.font = ff.font; ctx.fillText(ff.text, EX, fy + 34); }
      for (let r = 0; r < 9; r++) {
        const ly = fy + 70 + r * 32, lw = r % 3 === 2 ? 170 : 240;
        ctx.fillStyle = '#c2c0b6'; ctx.fillRect(fx + 30, ly, lw, 9);
        // black bars peel off one by one (some stay: "fewer", not none)
        const kept = keep.includes(r);
        const peel = kept ? 0 : smooth((t - tOpen - 1.1 - r * 0.14) / 0.35);
        if (peel < 1) {
          ctx.save(); ctx.globalAlpha = 1 - peel; ctx.translate(peel * 140, -peel * 20);
          ctx.fillStyle = '#121420'; ctx.fillRect(fx + 24, ly - 7, lw + 14, 23);
          ctx.restore();
        } else if (r === 4) {
          ctx.fillStyle = H.rgba(ACC, 0.6); ctx.fillRect(fx + 26, ly - 6, lw + 10, 21);
          ctx.fillStyle = '#7b7a72'; ctx.fillRect(fx + 30, ly, lw, 9);
        }
      }
      ctx.restore();
    }
    // envelope body
    ctx.save(); ctx.translate(EX, EY);
    K.shadow(ctx, 0, 70, 400);
    H.roundRect(ctx, -200, -70, 400, 140, 12); ctx.fillStyle = '#d9b874'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-200, 70); ctx.lineTo(0, -10); ctx.lineTo(200, 70); ctx.closePath(); ctx.fillStyle = '#c9a75f'; ctx.fill();
    // flap: closed = triangle down over the body; open = flipped up
    const fl = lerp(1, -1, open);
    ctx.beginPath(); ctx.moveTo(-200, -70); ctx.lineTo(0, -70 + 110 * fl); ctx.lineTo(200, -70); ctx.closePath();
    ctx.fillStyle = fl > 0 ? '#e5c785' : '#bf9d57'; ctx.fill();
    // seal: red wax, cracks on open
    if (open < 1) {
      const sx = 0, sy = -70 + 110 * fl;
      ctx.save(); ctx.globalAlpha = 1 - open;
      ctx.beginPath(); ctx.arc(sx - open * 30, sy, 30, 0, Math.PI * 2); ctx.fillStyle = '#c4384c'; ctx.fill();
      ctx.beginPath(); ctx.arc(sx + open * 30, sy, 30, 0, Math.PI * 2); ctx.fillStyle = '#c4384c'; ctx.fill();
      ctx.strokeStyle = '#8f2333'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(sx, sy, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#5a4216'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    { const fe = H.fitText(ctx, String(P.envLabel || 'COURT FILING'), 'display', 22, 14, 150); ctx.font = fe.font; ctx.fillText(fe.text, -184, 50); }
    ctx.restore();
    // case pill + allegation card
    const cp = K.popIn(t, tCase, 0.45);
    label(487, 470, cp, { text: pick(P.case, 'Plaintiff v. Defendant'), size: 30, accent: true });
    const ap = K.popIn(t, tAllege, 0.45) * (1 - smooth((t - tOpen - 0.2) / 0.4));
    if (ap > 0) card(487, 610, 620, ap, P.allegeHead || 'THE LAWSUIT CLAIMS', P.allege || 'Claim goes here', { size: 34 });
    // date + fewer pills
    const dp = K.popIn(t, tOpen + 0.6, 0.4);
    label(250, 560, dp, { text: pick(P.date, 'DATE'), size: 26, dot: true });
    const fp = K.popIn(t, tOpen + 2.4, 0.45);
    label(724, 560, fp, { text: pick(P.fewer, 'Fewer black bars'), size: 26 });
  } else {
    // ---- sides: a balance scale
    const tL = at(P.leftCue, D * 0.1) - 0.15;
    const tR = at(P.rightCue, D * 0.38) - 0.15;
    const tB = at(P.bannerCue, D * 0.04) - 0.1;
    const tDt = at(P.dateCue, D * 0.75) - 0.15;
    K.camera(ctx, t, [{ t: 0, zoom: 1.02, x: 487, y: 730 }, { t: D, zoom: 1.06, x: 487, y: 715 }]);
    K.world.courtroom(ctx, { t });
    fitT();
    // a gavel resting on the bench (never struck: no ruling yet)
    if (P.gavel !== false) K.drawGavel(ctx, 890, 612, 0.7, { hit: 0 });
    // tilt: left pan heavy first, right pan answers, then level
    const tilt = 0.14 * smooth((t - tL) / 0.6) * (1 - smooth((t - tR) / 0.7));
    const wob = t > tR + 0.5 ? Math.sin((t - tR - 0.5) * 5) * 0.03 * Math.exp(-(t - tR - 0.5) * 1.4) : 0;
    const ang = -tilt + wob;
    const PX = 487, PY = 525, ARM = 230;
    ctx.save();
    // post
    H.roundRect(ctx, PX - 12, PY, 24, 360, 8); ctx.fillStyle = '#e6d9b8'; ctx.fill();
    H.roundRect(ctx, PX - 90, PY + 350, 180, 26, 10); ctx.fillStyle = '#cbbd98'; ctx.fill();
    ctx.beginPath(); ctx.arc(PX, PY, 20, 0, Math.PI * 2); ctx.fillStyle = ACC; ctx.fill();
    ctx.translate(PX, PY); ctx.rotate(ang);
    H.roundRect(ctx, -ARM - 10, -8, 2 * ARM + 20, 16, 8); ctx.fillStyle = '#e6d9b8'; ctx.fill();
    ctx.restore();
    const ends = [-1, 1].map((sd) => [PX + Math.cos(ang) * ARM * sd, PY + Math.sin(ang) * ARM * sd]);
    ends.forEach(([ex, ey]) => {
      ctx.strokeStyle = '#cbbd98'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 70, ey + 120); ctx.moveTo(ex, ey); ctx.lineTo(ex + 70, ey + 120); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(ex, ey + 124, 90, 18, 0, 0, Math.PI * 2); ctx.fillStyle = '#e6d9b8'; ctx.fill();
    });
    // pan cards
    const lk = K.popIn(t, tL, 0.45), rk = K.popIn(t, tR, 0.45);
    card(280, 790, 320, lk, P.leftHead || 'PLAINTIFF ALLEGES', P.left || 'Claim', { size: 30, rot: -0.02 });
    card(694, 790, 320, rk, P.rightHead || 'DEFENDANT SAYS', P.right || 'Response', { size: 30, light: true, rot: 0.02 });
    // banner + date
    const bk = K.popIn(t, tB, 0.45);
    label(487, 470, bk, { text: pick(P.banner, 'Allegations, not a ruling'), size: 30, accent: true });
    const dk = K.popIn(t, tDt, 0.45);
    if (dk > 0) {
      // small calendar + pill
      const cx = 400, cy = 960;
      label(cx, cy + 40, dk, { text: pick(P.date, 'Hearing: DATE'), size: 28, dot: true });
    }
    // two small watchers
    K.drawRobot(ctx, 820, 1050, 0.75, { t, state: t > tR ? 'thinking' : 'idle', flip: true, seed: 4 });
  }
  ctx.restore();
}
