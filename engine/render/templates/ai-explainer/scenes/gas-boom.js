// Scene "gas-boom" (full frame). Gas power built for AI data centers. Generic shapes only: plain data-center blocks,
// cartoon gas plants with stacks, a jet engine on a flatbed truck, cartoon neighbours, a rough stylised map of the
// lower-48 US (Texas outlined) and a rough country silhouette (Canada-shaped) on a balance scale; no real borders
// detail, no logos, no real people.
// Modes (one beat each):
//   hook     cold open: a truck has just set a jet engine down beside a data center; it roars, gas stacks pop up along
//            the horizon one after another, smoke rises, the data center lights up; `tag` pill (peak < 2.5 s)
//   count    the map: `who` (whoCue) and `org` (orgCue) pills, a counter panel (`counterLabel` / `counterSub`) on
//            countCue, `firstCount` stack pins pop until firstNumCue (date chip `first` from firstCue), then the rest up
//            to `total` (moreCue -> endCue, date `second`, a "+n" pill); `total` <= 130
//   power    the full map; `pct` / `pctSub` badge (pctCue), Texas lights up + `tx` pill (txCue); on cutCue cut to plants
//            feeding a field of houses that light up, `gw` `gwUnit` / `gwSub` panel (gwCue) + `homes` pill (homeCue)
//   engines  data center + its own plant: grid cable snaps (gridCue, `grid` pill crossed), direct cable + `direct` pill
//            (directCue), waitlist board `waitTitle` / `waitSub` (waitCue), `used` turbine (usedCue), a truck brings a
//            jet engine + `jet` pill (jetCue), gauge `more` / `same` (burnCue)
//   smog     street with neighbours, plant puffing behind; `bubbleA` (coCue) and `bubbleB` (noxCue) bubbles drift in with
//            the `co` pill; haze thickens + `smog` pill (smogCue); neighbours worry + `nbr` pill (nbrCue)
//   scale    condition card `ifText` (ifCue), counter `prefix` + `tons` (counts up) + `tonsUnit` / `tonsSub` (tonsCue);
//            balance scale: a heap of plants (`left`) vs a country silhouette that drops in (`right`, canCue); the beam
//            stays tipped toward the plants; `verdict` pill
//   caveat   blueprint board (`sheet`) of planned plants; `stamp` (worstCue), half go dashed "?" + `not` pill (notCue),
//            plans shuffle + `change` pill (changeCue)
// Defaults are generic placeholders ("A watchdog group", "Research group", "+X%", "X GW", 60 then 100 pins, ...): pass
// the story's published figures exactly and attribute them in the labels ("..., says <group>").
// Cues are narration words ("word#n" = the (n+1)th time) or seconds; without them fractions of the beat.
// fit (0.86): uniform scale of everything after the sky / map-room background, around (487, 1030), so the action and
//   text stay inside x 60-915 under the template zoom; 1 = the original first-night layout (2026-12-21).
export default function draw(ctx, t, info) {
  const H = info.helpers, K = H.kit, P = info.params || {}, D = info.duration, ACC = info.accent;
  const { clamp, lerp, smooth, roundRect, mixHex, rgba } = H;
  const TAU = Math.PI * 2;
  const fract = (x) => x - Math.floor(x);
  const cue = (w, d) => {
    if (typeof w === 'number') return w;
    if (!w) return d;
    const mm = String(w).match(/^(.*)#(\d+)$/);
    const v = mm ? info.timeOf(mm[1], +mm[2]) : info.timeOf(w);
    return v == null ? d : v;
  };
  const pop = (t0) => (t < t0 ? 0 : Math.min(1.08, K.popIn(t, t0, 0.4)));
  const fin = (t0, d = 0.35) => smooth(clamp((t - t0) / d));
  const GY = 1000;
  const F = P.fit == null ? 0.86 : +P.fit;
  // fit: keep the action inside the stage under the template zoom; wide() = full-width fills that still cover the frame
  // edges under fit
  const fitIn = () => { if (F !== 1) { ctx.translate(487, 1030); ctx.scale(F, F); ctx.translate(-487, -1030); } };
  const wide = (y, h) => { if (F === 1) ctx.fillRect(0, y, 1080, h); else ctx.fillRect(-900, y, 2880, h + 1200); };
  const TOTAL = Math.max(1, Math.min(130, Math.round(P.total == null ? 100 : +P.total)));
  const FIRST = Math.max(1, Math.min(TOTAL, Math.round(P.firstCount == null ? 60 : +P.firstCount)));

  // ---------------------------------------------------------------- shared drawing
  function sky(dark = 0.6) {
    const g = ctx.createLinearGradient(0, 0, 0, GY);
    g.addColorStop(0, mixHex('#1b2350', '#070a1c', dark)); g.addColorStop(0.7, mixHex('#4a4677', '#1a2048', dark));
    g.addColorStop(1, mixHex('#d0825c', '#3a3157', dark));
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, GY);
    for (let i = 0; i < 50; i++) {
      const sx = H.hash(i, 31) * 1080, sy = H.hash(i, 32) * 640;
      ctx.globalAlpha = (0.25 + 0.5 * Math.abs(Math.sin(t * (0.7 + H.hash(i, 33)) + i))) * dark;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(sx, sy, 2.4, 2.4);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = mixHex('#2c2a4a', '#141833', dark);
    ctx.beginPath(); ctx.moveTo(0, GY);
    for (let x = 0; x <= 1080; x += 40) ctx.lineTo(x, GY - 34 - 22 * Math.sin(x * 0.006 + 1.3) - 12 * Math.sin(x * 0.017));
    ctx.lineTo(1080, GY); ctx.closePath(); ctx.fill();
  }
  function ground() {
    const g = ctx.createLinearGradient(0, GY, 0, 1920); g.addColorStop(0, '#2b3150'); g.addColorStop(0.3, '#1a1e33'); g.addColorStop(1, '#0b0d18');
    ctx.fillStyle = g; wide(GY, 1920 - GY);
    ctx.fillStyle = '#3a4166'; if (F === 1) ctx.fillRect(0, GY, 1080, 6); else ctx.fillRect(-900, GY, 2880, 6);
  }
  function boardBg() {                       // dark "map room" backdrop
    const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#0b1030'); g.addColorStop(0.5, '#111a44'); g.addColorStop(1, '#070a1c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
    ctx.strokeStyle = 'rgba(140,170,255,0.07)'; ctx.lineWidth = 2;
    for (let x = 0; x <= 1080; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1920); ctx.stroke(); }
    for (let y = 0; y <= 1920; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
  }
  // exhaust puffs rising from (x, y); k = amount 0..1
  function puffs(x, y, s, k, seed = 0, col = '#9a8a7e') {
    if (k <= 0) return;
    for (let i = 0; i < 8; i++) {
      const u = fract(t * 0.5 + H.hash(i, 41 + seed));
      const px = x - u * 60 * s + Math.sin(u * 6 + i) * 6 * s, py = y - u * 150 * s;
      const r = (8 + u * 28) * s;
      ctx.globalAlpha = k * (1 - u) * 0.6;
      ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fillStyle = mixHex(col, '#5a5560', u); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // a cartoon gas plant standing at (x, y): a boxy hall, pipes, two stacks; returns stack tops
  function gasPlant(x, y, s, o = {}) {
    const k = o.k == null ? 1 : o.k;
    if (k <= 0) return [];
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    K.shadow(ctx, 0, 0, 240);
    roundRect(ctx, -110, -110, 160, 110, 8); ctx.fillStyle = '#c9cfdf'; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(0, -110, 50, 110);
    for (let i = 0; i < 4; i++) { roundRect(ctx, -96 + i * 26, -86, 16, 40, 3); ctx.fillStyle = '#8890ab'; ctx.fill(); }
    roundRect(ctx, -40, -40, 36, 40, 3); ctx.fillStyle = '#5a6284'; ctx.fill();
    // pipes
    ctx.strokeStyle = '#7d86a6'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(50, -60); ctx.lineTo(80, -60); ctx.stroke();
    // stacks
    for (const [sx, h] of [[72, 230], [104, 190]]) {
      roundRect(ctx, sx - 14, -h, 28, h, 4); ctx.fillStyle = '#9aa2bd'; ctx.fill();
      ctx.fillStyle = '#d65a4a'; ctx.fillRect(sx - 14, -h + 16, 28, 12);
      roundRect(ctx, sx - 18, -h - 10, 36, 12, 3); ctx.fillStyle = '#6b7396'; ctx.fill();
    }
    const led = Math.sin(t * 4 + x * 0.05) > 0;
    ctx.beginPath(); ctx.arc(-90, -98, 5, 0, TAU); ctx.fillStyle = led ? '#ff6b4a' : '#4a2a2a'; ctx.fill();
    ctx.restore();
    return [{ x: x + 72 * s * k, y: y - 240 * s * k }, { x: x + 104 * s * k, y: y - 200 * s * k }];
  }
  // a jet engine (side view) centred at (x, y) bottom; spin = fan angle; heat 0..1
  function jetEngine(x, y, s, spin, heat) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    // exhaust heat behind (left)
    if (heat > 0) {
      for (let i = 0; i < 6; i++) {
        const u = fract(t * 2.2 + i / 6);
        ctx.globalAlpha = heat * (1 - u) * 0.5;
        ctx.beginPath(); ctx.ellipse(-150 - u * 140, -70 + Math.sin(u * 9 + i) * 6, 20 + u * 40, 14 + u * 22, 0, 0, TAU);
        ctx.fillStyle = u < 0.3 ? '#ffb24d' : '#a89a90'; ctx.fill();
      }
      ctx.globalAlpha = 1;
      K.glow(ctx, -150, -70, 70, '#ff9a3d', 0.55 * heat);
    }
    // nacelle
    ctx.beginPath(); ctx.moveTo(110, -125); ctx.lineTo(-100, -110); ctx.lineTo(-150, -88); ctx.lineTo(-150, -52); ctx.lineTo(-100, -30); ctx.lineTo(110, -15); ctx.closePath();
    const g = ctx.createLinearGradient(0, -125, 0, -15); g.addColorStop(0, '#eef1f8'); g.addColorStop(0.6, '#b9c0d4'); g.addColorStop(1, '#8a92ad');
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3;
    for (const px of [-40, 30]) { ctx.beginPath(); ctx.moveTo(px, -120); ctx.lineTo(px, -20); ctx.stroke(); }
    // exhaust cone
    ctx.beginPath(); ctx.moveTo(-150, -82); ctx.lineTo(-180, -70); ctx.lineTo(-150, -58); ctx.closePath(); ctx.fillStyle = '#5a6284'; ctx.fill();
    // intake (front, right): ellipse with spinning blades
    ctx.beginPath(); ctx.ellipse(110, -70, 26, 56, 0, 0, TAU); ctx.fillStyle = '#2a3048'; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.ellipse(110, -70, 22, 50, 0, 0, TAU); ctx.clip();
    ctx.strokeStyle = '#b7bfd6'; ctx.lineWidth = 5;
    for (let i = 0; i < 10; i++) {
      const a = spin + i * TAU / 10;
      ctx.beginPath(); ctx.moveTo(110, -70); ctx.lineTo(110 + Math.cos(a) * 22, -70 + Math.sin(a) * 50); ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(110, -70, 7, 14, 0, 0, TAU); ctx.fillStyle = '#e6e9f2'; ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(110, -70, 26, 56, 0, 0, TAU); ctx.strokeStyle = '#dfe3ee'; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
  }
  // flatbed truck, bottom-centre (x, y), facing left; roll = wheel angle; returns bed top-centre
  function truck(x, y, s, roll) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 420);
    roundRect(ctx, -200, -62, 300, 20, 4); ctx.fillStyle = '#3d4566'; ctx.fill();               // bed
    roundRect(ctx, -270, -130, 80, 88, 12); ctx.fillStyle = '#e08a3c'; ctx.fill();               // cab (left = front)
    roundRect(ctx, -262, -120, 40, 34, 6); ctx.fillStyle = '#9fc4ff'; ctx.fill();
    ctx.fillStyle = '#ffe9a8'; ctx.fillRect(-274, -66, 10, 12);
    for (const wx of [-240, -120, 60]) {
      ctx.beginPath(); ctx.arc(wx, -22, 22, 0, TAU); ctx.fillStyle = '#151827'; ctx.fill();
      ctx.beginPath(); ctx.arc(wx, -22, 9, 0, TAU); ctx.fillStyle = '#6b7396'; ctx.fill();
      ctx.strokeStyle = '#6b7396'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wx, -22); ctx.lineTo(wx + Math.cos(roll) * 18, -22 + Math.sin(roll) * 18); ctx.stroke();
    }
    ctx.restore();
    return { x: x - 50 * s, y: y - 62 * s };
  }
  function dataCenter(x, y, s, act = 0.8, label) { K.drawDataCenter(ctx, x, y, s, { t, activity: act, label }); }
  function pill(x, y, k, text, o = {}) {
    if (k <= 0) return;
    const size = o.size || 28;
    ctx.save(); ctx.font = H.font('ui', size);
    const hw = (ctx.measureText(text).width + size * 1.4 + (o.dot ? size * 0.8 : 0)) / 2 + 4;
    const cx = hw * 2 > 705 ? 487 : clamp(x, 135 + hw, 840 - hw);
    ctx.globalAlpha = clamp(k);
    K.drawLabel(ctx, cx, y, Math.min(1.08, k), { text, size, dot: o.dot, accent: o.accent });
    ctx.restore();
  }
  // panel with a big value (+ unit) and a sub line, centred at (x, y)
  function bigNum(x, y, k, value, unit, sub, o = {}) {
    if (k <= 0) return;
    const w = o.w || 560, h = o.h || 190;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.fillStyle = 'rgba(8,10,22,0.9)'; ctx.fill();
    ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -w / 2, -h / 2, w, h, 26); ctx.stroke();
    ctx.textBaseline = 'alphabetic';
    const vs = o.vs || 100;
    ctx.font = H.font('display', vs); const vw = ctx.measureText(value).width;
    ctx.font = H.font('bold', o.us || 44); const uw = unit ? ctx.measureText(' ' + unit).width : 0;
    const sc = Math.min(1, (w - 50) / (vw + uw));
    ctx.save(); ctx.scale(sc, sc);
    const x0 = -(vw + uw) / 2, by = (sub ? 10 : 34) / sc;
    ctx.textAlign = 'left'; ctx.font = H.font('display', vs); ctx.fillStyle = ACC; ctx.fillText(value, x0, by);
    if (unit) { ctx.font = H.font('bold', o.us || 44); ctx.fillStyle = '#ffffff'; ctx.fillText(' ' + unit, x0 + vw, by); }
    ctx.restore();
    if (sub) { ctx.textAlign = 'center'; ctx.font = H.font('ui', o.ss || 27); ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.fillText(sub, 0, h / 2 - 30); }
    ctx.restore();
  }
  // a text card (1-2 lines) centred at (x, y)
  function card(x, y, k, lines, o = {}) {
    if (k <= 0) return;
    const size = o.size || 30;
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.06, k), Math.min(1.06, k)); ctx.globalAlpha = clamp(k);
    ctx.font = H.font('bold', size);
    const w = Math.min(740, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 56), h = lines.length * size * 1.25 + 30;
    roundRect(ctx, -w / 2, -h / 2, w, h, 20); ctx.fillStyle = o.accentBg ? ACC : 'rgba(8,10,22,0.9)'; ctx.fill();
    if (!o.accentBg) { ctx.strokeStyle = rgba(ACC, 0.7); ctx.lineWidth = 3; roundRect(ctx, -w / 2, -h / 2, w, h, 20); ctx.stroke(); }
    ctx.fillStyle = o.accentBg ? '#10131f' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.25 + 2, w - 40));
    ctx.restore();
  }
  function house(x, y, s, col, lit) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    K.shadow(ctx, 0, 0, 200);
    roundRect(ctx, -90, -130, 180, 130, 6); ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(20, -130, 70, 130);
    ctx.beginPath(); ctx.moveTo(-108, -128); ctx.lineTo(0, -210); ctx.lineTo(108, -128); ctx.closePath(); ctx.fillStyle = '#5a3d4f'; ctx.fill();
    roundRect(ctx, -22, -70, 44, 70, 4); ctx.fillStyle = '#3a2a36'; ctx.fill();
    for (const wx of [-62, 38]) { roundRect(ctx, wx, -104, 30, 30, 3); ctx.fillStyle = lit ? 'rgba(255,220,140,0.95)' : '#1b2038'; ctx.fill(); }
    ctx.restore();
  }
  // tiny house icon for fields (lit 0..1)
  function miniHouse(x, y, s, lit) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = mixHex('#3a4166', '#5a6284', lit); ctx.fillRect(-14, -18, 28, 18);
    ctx.beginPath(); ctx.moveTo(-18, -17); ctx.lineTo(0, -32); ctx.lineTo(18, -17); ctx.closePath(); ctx.fillStyle = mixHex('#2a2f4a', '#6a4a5c', lit); ctx.fill();
    ctx.fillStyle = mixHex('#1b2038', '#ffdc8c', lit); ctx.fillRect(-6, -13, 12, 9);
    if (lit > 0.5) K.glow(ctx, 0, -10, 22, '#ffdc8c', 0.25 * lit);
    ctx.restore();
  }

  // ---------------------------------------------------------------- the map (rough stylised lower-48 + Texas)
  const MX0 = 128, MX1 = 852, MY0 = 610;
  const LON0 = -125, LON1 = -66.5, LAT0 = 49.6, LAT1 = 24.5;
  const MW = MX1 - MX0, MH = MW * (LAT0 - LAT1) / ((LON1 - LON0) * 0.8);
  const proj = (lon, lat) => [MX0 + (lon - LON0) / (LON1 - LON0) * MW, MY0 + (LAT0 - lat) / (LAT0 - LAT1) * MH];
  const US = [[-124.7, 48.4], [-123.9, 46.2], [-124.3, 42.0], [-122.4, 37.8], [-120.6, 34.5], [-117.1, 32.5], [-114.7, 32.7], [-111, 31.3],
    [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 25.9], [-97.4, 27.8], [-94.7, 29.4],
    [-91, 29.2], [-89.4, 29], [-89, 30.3], [-85.4, 29.7], [-84, 30], [-82.7, 28.5], [-82.6, 27], [-81, 25.2], [-80.1, 25.8], [-80.6, 28.4],
    [-81.4, 30.7], [-79, 33.6], [-76.5, 34.7], [-75.5, 35.5], [-76, 37], [-75.2, 38.6], [-74, 40.5], [-72, 41], [-70, 41.6], [-70.6, 42.6],
    [-70.2, 43.7], [-67, 44.8], [-67.8, 47.1], [-69.2, 47.4], [-71, 45], [-74.9, 45], [-76.8, 43.6], [-79, 43.3], [-79.2, 42.5], [-83, 41.8],
    [-82.5, 43], [-83.5, 46], [-84.6, 46.5], [-88, 48], [-89.6, 48], [-95.2, 49], [-123, 49]];
  const TX = [[-106.6, 32], [-103, 32], [-103, 36.5], [-100, 36.5], [-100, 34.5], [-94.5, 33.6], [-94, 31.8], [-93.8, 29.7], [-94.7, 29.4],
    [-97.4, 27.8], [-97.4, 25.9], [-99.5, 27.5], [-101.4, 29.8], [-103, 29], [-104.5, 29.6], [-106.5, 31.8]];
  const inPoly = (pts, lon, lat) => {
    let ins = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  };
  // 130 plant sites: 53 Texas, 13 Utah, 12 Ohio, 11 Pennsylvania, 41 elsewhere (deterministic)
  const SITES = (() => {
    const out = [];
    const add = (n, lon0, lon1, lat0, lat1, poly, seed) => {
      let c = 0, i = 0;
      while (c < n && i < 4000) {
        const lon = lerp(lon0, lon1, H.hash(i, seed)), lat = lerp(lat0, lat1, H.hash(i, seed + 1)); i++;
        if (poly && !inPoly(poly, lon, lat)) continue;
        if (!inPoly(US, lon, lat)) continue;
        out.push({ lon, lat, tx: poly === TX }); c++;
      }
    };
    add(53, -104, -94.5, 27, 35, TX, 101);
    add(13, -113.5, -110, 37.5, 41.5, null, 111);
    add(12, -84.3, -80.8, 38.8, 41.5, null, 121);
    add(11, -80.4, -76, 39.9, 41.8, null, 131);
    let c = 0, i = 0;
    while (c < 41 && i < 5000) {
      const lon = lerp(-121, -73, H.hash(i, 141)), lat = lerp(29, 47, H.hash(i, 142)); i++;
      if (!inPoly(US, lon, lat) || inPoly(TX, lon, lat)) continue;
      out.push({ lon, lat, tx: false }); c++;
    }
    // reveal order: a fixed shuffle
    return out.map((s, k) => ({ ...s, ord: H.hash(k, 151) })).sort((a, b) => a.ord - b.ord);
  })();
  function mapShape(o = {}) {
    const txK = o.tx || 0;
    ctx.save();
    ctx.beginPath(); US.forEach(([lo, la], i) => { const [x, y] = proj(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
    ctx.fillStyle = '#26305e'; ctx.fill();
    ctx.strokeStyle = 'rgba(170,190,255,0.55)'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); TX.forEach(([lo, la], i) => { const [x, y] = proj(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
    ctx.fillStyle = mixHex('#26305e', ACC, 0.35 * txK); ctx.fill();
    ctx.strokeStyle = txK > 0 ? rgba(ACC, 0.9 * txK) : 'rgba(170,190,255,0.25)'; ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
  }
  function stackPin(x, y, k, s = 1) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s);
    ctx.fillStyle = ACC; ctx.fillRect(-5, -22, 10, 22);
    ctx.fillStyle = '#10131f'; ctx.fillRect(-7, -24, 14, 4);
    ctx.beginPath(); ctx.arc(-3, -30 - fract(t * 0.8 + x * 0.01) * 6, 5, 0, TAU); ctx.fillStyle = 'rgba(220,210,200,0.6)'; ctx.fill();
    ctx.restore();
  }
  function pins(n, startT, endT, extraK = 0) {
    for (let i = 0; i < SITES.length; i++) {
      const s = SITES[i]; const [x, y] = proj(s.lon, s.lat);
      let k;
      if (i < n) k = startT == null ? 1 : pop(lerp(startT, endT, i / Math.max(1, n - 1)));
      else continue;
      stackPin(x, y, k, s.tx ? 1 + 0.25 * extraK * (0.5 + 0.5 * Math.sin(t * 6 + i)) : 1);
    }
  }
  function counterPanel(k, value, date, accentDate) {
    if (k <= 0) return;
    ctx.save(); ctx.translate(487, 525); ctx.scale(Math.min(1.05, k), Math.min(1.05, k)); ctx.globalAlpha = clamp(k);
    roundRect(ctx, -330, -66, 660, 132, 24); ctx.fillStyle = 'rgba(8,10,22,0.9)'; ctx.fill();
    ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -330, -66, 660, 132, 24); ctx.stroke();
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.font = H.font('display', 92); ctx.fillStyle = ACC; ctx.fillText(String(value), -300, 36);
    ctx.font = H.font('bold', 30); ctx.fillStyle = '#ffffff'; const cl = P.counterLabel || 'gas plants planned'; if (F === 1) ctx.fillText(cl, -96, -8); else ctx.fillText(cl, -96, -8, date ? 278 : 410); // fit layout: keep clear of the date chip
    ctx.font = H.font('ui', 26); ctx.fillStyle = 'rgba(255,255,255,0.78)'; const cs = P.counterSub || 'for data centers'; if (F === 1) ctx.fillText(cs, -96, 30); else ctx.fillText(cs, -96, 30, date ? 278 : 410);
    if (date) {
      ctx.textAlign = 'center';
      roundRect(ctx, 190, -30, 118, 60, 14); ctx.fillStyle = accentDate ? ACC : '#2a3360'; ctx.fill();
      ctx.font = H.font('bold', 26); ctx.fillStyle = accentDate ? '#10131f' : '#ffffff'; ctx.fillText(date, 249, 10);
    }
    ctx.restore();
  }

  ctx.save();
  const mode = P.mode || 'hook';

  // ================================================================ hook
  if (mode === 'hook') {
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 487, y: 760 }]);
    sky(0.55);
    fitIn();
    // stacks popping along the horizon
    const hor = [[530, -1, 0.72], [860, 0.2, 0.66], [690, 0.55, 0.8], [960, 0.9, 0.55], [610, 1.3, 0.5], [790, 1.6, 0.5]];
    for (const [hx, ht, hs] of hor) {
      const k = pop(ht);
      if (k <= 0) continue;
      const sc = hs * k;
      const tops = gasPlant(hx, GY - 20, sc);
      tops.forEach((tp, j) => puffs(tp.x, tp.y, 0.6, fin(ht + 0.2, 0.5), hx + j, '#9a8a7e'));
    }
    ground();
    const lit = fin(1.2, 0.8);
    dataCenter(300, GY + 20, 1.0, 0.3 + 0.7 * lit);
    // cable engine -> data center
    ctx.strokeStyle = lit > 0 ? rgba(ACC, 0.4 + 0.5 * lit) : '#3a4166'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(470, GY + 10); ctx.quadraticCurveTo(540, GY + 40, 600, GY + 6); ctx.stroke();
    for (let i = 0; i < 3 && lit > 0; i++) {
      const u = fract(t * 1.4 + i / 3); const px = lerp(600, 470, u), py = GY + 6 + Math.sin(Math.PI * u) * 24;
      K.glow(ctx, px, py, 18, ACC, 0.8 * lit);
    }
    // the truck, already parked; jet engine on its bed roaring
    const tb = truck(760, GY + 34, 0.95, 0);
    const shake = Math.sin(t * 60) * 2.5 * fin(0.1, 0.4);
    const spin = t * t * 9 + t * 6;
    jetEngine(tb.x + 10 + shake, tb.y + 4, 0.72, spin, fin(0.3, 0.8));
    pill(487, 560, pop(1.0), P.tag || 'Gas power for AI', { dot: true, accent: true, size: 30 });
  }

  // ================================================================ count
  else if (mode === 'count') {
    const tWho = cue(P.whoCue, D * 0.1), tOrg = cue(P.orgCue, D * 0.2);
    const tCount = cue(P.countCue, D * 0.36), tApr = cue(P.firstCue, D * 0.62), tFirst = cue(P.firstNumCue, D * 0.68);
    const tMore = cue(P.moreCue, D * 0.8), tEnd = cue(P.endCue, D * 0.92);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.03, x: 487, y: 740 }]);
    boardBg();
    fitIn();
    mapShape();
    // org pills (before the counter)
    const orgOut = 1 - fin(tCount - 0.2, 0.3);
    pill(487, 530, pop(tWho) * orgOut, P.who || 'A watchdog group', { dot: true, size: 28 });
    pill(487, 590, pop(tOrg) * orgOut, P.org || 'Research group', { accent: true, size: 28 });
    // pins + counter
    let v = 0;
    const pinT = (i) => i < FIRST ? tCount + 0.2 + (tFirst - tCount - 0.2) * i / Math.max(1, FIRST - 1) : tMore + 0.1 + (Math.max(0.9, tEnd - tMore + 0.3)) * (i - FIRST) / Math.max(1, TOTAL - FIRST - 1);
    for (let i = 0; i < TOTAL; i++) {
      const t0 = pinT(i); if (t < t0) continue;
      v++;
      const s = SITES[i]; const [x, y] = proj(s.lon, s.lat); stackPin(x, y, pop(t0));
    }
    const date = t >= tMore ? (P.second || 'NOW') : t >= tApr ? (P.first || 'BEFORE') : null;
    counterPanel(pop(tCount - 0.1), v, date, t >= tMore);
    if (t >= tMore + 0.2 && TOTAL > FIRST) pill(700, 1030, pop(tEnd), '+' + (TOTAL - FIRST), { accent: true, size: 30 });
  }

  // ================================================================ power
  else if (mode === 'power') {
    const tPct = cue(P.pctCue, D * 0.05), tTx = cue(P.txCue, D * 0.27);
    const tCut = cue(P.cutCue, D * 0.45), tGw = cue(P.gwCue, D * 0.55), tHome = cue(P.homeCue, D * 0.8);
    const cut = fin(tCut - 0.25, 0.5);
    if (cut < 1) {
      ctx.save(); ctx.globalAlpha = 1 - cut;
      K.camera(ctx, t, [{ t: 0, zoom: 1.03, x: 487, y: 740 }, { t: tCut, zoom: 1.06, x: 470, y: 760 }]);
      boardBg();
      fitIn();
      const txK = fin(tTx, 0.5);
      mapShape({ tx: txK });
      pins(TOTAL, null, null, txK);
      counterPanel(1, TOTAL, P.second || 'NOW', true);
      // +76% badge
      const bk = pop(tPct);
      if (bk > 0) {
        ctx.save(); ctx.translate(735, 610); ctx.rotate(-0.12); ctx.scale(bk, bk);
        roundRect(ctx, -120, -52, 240, 104, 20); ctx.fillStyle = ACC; ctx.fill();
        ctx.fillStyle = '#10131f'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
        ctx.font = H.font('display', 62); ctx.fillText(P.pct || '+X%', 0, 18);
        ctx.font = H.font('bold', 22); ctx.fillText(P.pctSub || 'IN MONTHS', 0, 44);
        ctx.restore();
      }
      const [tx0, ty0] = proj(-99.5, 31.5);
      pill(tx0, ty0 + 150, pop(tTx + 0.3), P.tx || 'Many in one state', { accent: true, size: 30 });
      ctx.restore();
    }
    if (cut > 0) {
      ctx.save(); ctx.globalAlpha = cut;
      K.camera(ctx, t, [{ t: tCut, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
      sky(0.75);
      fitIn();
      // house field on the right: rows lighting from the plants outward
      const lightU = clamp((t - tGw) / Math.max(1, tHome - tGw + 0.8));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) {
        const x = 470 + c * 50 + (r % 2) * 25, y = 840 + r * 44;
        const d = (c + r * 0.5) / 11;
        miniHouse(x, y, 1.1, smooth(clamp((lightU - d * 0.85) / 0.15)));
      }
      ground();
      // plants on the left
      for (let i = 0; i < 3; i++) {
        const tops = gasPlant(150 + i * 95, GY - 10 + i * 18, 0.5 - i * 0.04);
        tops.forEach((tp, j) => puffs(tp.x, tp.y, 0.6, 1, i * 3 + j));
      }
      // power line + pulses
      ctx.strokeStyle = rgba(ACC, 0.65); ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(330, 900); ctx.quadraticCurveTo(400, 860, 470, 880); ctx.stroke();
      for (let i = 0; i < 3; i++) { const u = fract(t * 1.2 + i / 3); K.glow(ctx, lerp(330, 470, u), 900 - Math.sin(Math.PI * u) * 24, 16, ACC, 0.9 * fin(tGw)); }
      bigNum(487, 560, pop(tGw), P.gw || 'X', P.gwUnit || 'GW', P.gwSub || 'of planned generating capacity', { w: 560, h: 190, vs: 110, us: 56 });
      pill(487, 720, pop(tHome), P.homes || 'Enough for X million homes', { accent: true, size: 28 });
    }
  }

  // ================================================================ engines
  else if (mode === 'engines') {
    const tGrid = cue(P.gridCue, D * 0.06), tDir = cue(P.directCue, D * 0.16);
    const tWait = cue(P.waitCue, D * 0.36), tUsed = cue(P.usedCue, D * 0.53);
    const tJet = cue(P.jetCue, D * 0.62), tBurn = cue(P.burnCue, D * 0.8);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 500, y: 760 }]);
    sky(0.6);
    fitIn();
    // grid pylon far right with a cable towards the data center that snaps
    const px0 = 880;
    ctx.save(); ctx.strokeStyle = '#6b7396'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(px0 - 40, GY); ctx.lineTo(px0, 640); ctx.lineTo(px0 + 40, GY); ctx.moveTo(px0 - 50, 690); ctx.lineTo(px0 + 50, 690); ctx.moveTo(px0 - 30, 790); ctx.lineTo(px0 + 30, 790); ctx.stroke();
    const snap = fin(tGrid, 0.4);
    ctx.strokeStyle = '#8a93b0'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(px0 - 50, 690);
    if (snap < 1) { ctx.quadraticCurveTo(620, 760, 400, 800); }
    else { ctx.quadraticCurveTo(px0 - 90, 760, px0 - 100, 860); }
    ctx.stroke();
    ctx.restore();
    if (t > tGrid && t < tGrid + 0.5) K.glow(ctx, px0 - 100, 760, 60, '#ffd24a', 1 - (t - tGrid) / 0.5);
    pill(px0 - 70, 600, pop(tGrid + 0.1) * (1 - fin(tWait - 0.3, 0.3)), P.grid || 'Grid', { size: 26 });
    if (t > tGrid + 0.2) {                  // cross over the grid pill
      const k = fin(tGrid + 0.2, 0.3) * (1 - fin(tWait - 0.3, 0.3));
      ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(px0 - 130, 600); ctx.lineTo(px0 - 10, 600); ctx.stroke(); ctx.restore();
    }
    ground();
    // data center (left) and its own plant (centre)
    dataCenter(250, GY + 14, 0.95, 0.85);
    const tops = gasPlant(560, GY + 6, 0.62);
    tops.forEach((tp, j) => puffs(tp.x, tp.y, 0.8, 1, j));
    const dk = fin(tDir, 0.4);
    ctx.strokeStyle = dk > 0 ? rgba(ACC, 0.4 + 0.5 * dk) : '#3a4166'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(420, GY - 30); ctx.quadraticCurveTo(450, GY - 70, 490, GY - 40); ctx.stroke();
    for (let i = 0; i < 2 && dk > 0; i++) { const u = fract(t * 1.3 + i / 2); K.glow(ctx, lerp(490, 420, u), GY - 40 - Math.sin(Math.PI * u) * 28, 16, ACC, dk); }
    pill(450, 690, pop(tDir) * (1 - fin(tWait - 0.3, 0.3)), P.direct || 'Its own power plant', { accent: true, dot: true, size: 28 });
    // waitlist board (top)
    const wk = pop(tWait) * (1 - fin(tBurn - 0.3, 0.3));
    if (wk > 0) {
      ctx.save(); ctx.translate(487, 540); ctx.scale(Math.min(1.05, wk), Math.min(1.05, wk)); ctx.globalAlpha = clamp(wk);
      roundRect(ctx, -250, -80, 500, 160, 20); ctx.fillStyle = 'rgba(8,10,22,0.92)'; ctx.fill();
      ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -250, -80, 500, 160, 20); ctx.stroke();
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.font = H.font('bold', 32); ctx.fillStyle = '#ffffff'; ctx.fillText(P.waitTitle || 'NEW TURBINES', -220, -30);
      ctx.font = H.font('ui', 26); ctx.fillStyle = ACC; ctx.fillText(P.waitSub || 'Waitlist', -220, 6);
      // scrolling queue rows
      ctx.save(); ctx.beginPath(); ctx.rect(-220, 22, 300, 48); ctx.clip();
      for (let i = 0; i < 6; i++) {
        const yy = 30 + ((i * 16 - t * 22) % 96 + 96) % 96 - 8;
        ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-220, yy, 120 + H.hash(i, 7) * 160, 7);
      }
      ctx.restore();
      // hourglass
      ctx.save(); ctx.translate(170, 0); ctx.rotate(Math.floor(t / 2) % 2 ? Math.PI * smooth(clamp(fract(t / 2) * 4)) : 0);
      ctx.fillStyle = '#c9cfdf'; ctx.fillRect(-36, -58, 72, 8); ctx.fillRect(-36, 50, 72, 8);
      ctx.beginPath(); ctx.moveTo(-28, -50); ctx.lineTo(28, -50); ctx.lineTo(4, 0); ctx.lineTo(28, 50); ctx.lineTo(-28, 50); ctx.lineTo(-4, 0); ctx.closePath();
      ctx.strokeStyle = '#c9cfdf'; ctx.lineWidth = 4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, 50); ctx.lineTo(14, 50); ctx.lineTo(0, 30); ctx.closePath(); ctx.fillStyle = ACC; ctx.fill();
      ctx.restore();
      ctx.restore();
    }
    // used turbine pops at the right of the plant
    const uk = pop(tUsed);
    if (uk > 0) {
      ctx.save(); ctx.translate(760, GY + 8); ctx.scale(0.6 * uk, 0.6 * uk);
      K.shadow(ctx, 0, 0, 230);
      roundRect(ctx, -110, -110, 220, 110, 10); ctx.fillStyle = '#a89c8c'; ctx.fill();
      ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-80, -90, 40, 26); ctx.fillRect(30, -50, 50, 20);   // patches
      ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = 3; ctx.strokeRect(-80, -90, 40, 26);
      roundRect(ctx, 70, -190, 30, 90, 4); ctx.fillStyle = '#8f8a90'; ctx.fill();
      ctx.restore();
      puffs(760 + 51 * uk, GY + 8 - 114 * uk, 0.7, uk, 9, '#8a7a70');
      pill(760, 830, pop(tUsed + 0.15) * (1 - fin(tJet - 0.2, 0.3)), P.used || 'Used turbine', { size: 26 });
    }
    // truck rolls in with a jet engine
    const arrive = clamp((t - (tJet - 0.9)) / 1.1);
    if (arrive > 0) {
      const tx = lerp(1350, 840, K.motion ? smooth(arrive) : smooth(arrive));
      ctx.save(); ctx.translate(0, 0);
      const tb = truck(tx, GY + 70, 0.7, -tx * 0.05);
      const roar = fin(tJet + 0.4, 0.6);
      jetEngine(tb.x + 6 + Math.sin(t * 50) * 1.5 * roar, tb.y + 2, 0.62, t * (3 + 14 * roar), roar);
      ctx.restore();
      pill(820, 760, pop(tJet + 0.2), P.jet || 'Even jet engines', { accent: true, dot: true, size: 28 });
    }
    // gauge: more gas, same power
    const gk = pop(tBurn);
    if (gk > 0) {
      ctx.save(); ctx.translate(487, 545); ctx.scale(Math.min(1.05, gk), Math.min(1.05, gk));
      roundRect(ctx, -280, -90, 560, 180, 22); ctx.fillStyle = 'rgba(8,10,22,0.92)'; ctx.fill();
      ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -280, -90, 560, 180, 22); ctx.stroke();
      // dial
      ctx.lineWidth = 16;
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = ['#5ad17a', '#ffc24d', '#ff5a4a'][i];
        ctx.beginPath(); ctx.arc(-160, 50, 80, Math.PI + i * Math.PI / 3, Math.PI + (i + 1) * Math.PI / 3); ctx.stroke();
      }
      const a = Math.PI + lerp(0.3, 2.75, smooth(clamp((t - tBurn - 0.2) / 1.0))) + Math.sin(t * 9) * 0.03;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-160, 50); ctx.lineTo(-160 + Math.cos(a) * 66, 50 + Math.sin(a) * 66); ctx.stroke();
      ctx.beginPath(); ctx.arc(-160, 50, 10, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.font = H.font('bold', 40); ctx.fillStyle = ACC; ctx.fillText(P.more || 'More gas', -40, -8);
      ctx.font = H.font('ui', 30); ctx.fillStyle = '#ffffff'; ctx.fillText(P.same || 'for the same power', -40, 36);
      ctx.restore();
    }
  }

  // ================================================================ smog
  else if (mode === 'smog') {
    const tCo = cue(P.coCue, D * 0.15), tNox = cue(P.noxCue, D * 0.38);
    const tSmog = cue(P.smogCue, D * 0.6), tNbr = cue(P.nbrCue, D * 0.82);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.05, x: 440, y: 770 }]);
    sky(0.5);
    fitIn();
    // plant behind on the right
    const tops = gasPlant(800, GY - 40, 0.55);
    tops.forEach((tp, j) => puffs(tp.x, tp.y, 1.1, 1, j));
    house(220, GY + 6, 1.0, '#7d6a9e', true);
    house(470, GY + 6, 0.9, '#5f7fa0', false);
    ground();
    // haze drifting from the plant over the street (right -> left), thickening on smog
    const hz = 0.35 + 0.65 * fin(tSmog - 0.2, 1.2);
    for (let i = 0; i < 18; i++) {
      const u = fract(t * 0.06 + H.hash(i, 61));
      const px = 860 - u * 950, py = 560 + H.hash(i, 62) * 330 + Math.sin(u * 4 + i) * 20;
      ctx.globalAlpha = hz * 0.22 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.arc(px, py, 90 + 60 * H.hash(i, 63), 0, TAU); ctx.fillStyle = '#b98a5c'; ctx.fill();
    }
    ctx.globalAlpha = 1;
    // molecule bubbles drifting left
    const bubble = (t0, text, y0, seed) => {
      const k = pop(t0); if (k <= 0) return;
      const u = clamp((t - t0) / 3.5);
      const x = lerp(740, 690, smooth(u)) + Math.sin(t * 2 + seed) * 8, y = y0 + Math.sin(t * 1.6 + seed) * 10;
      ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
      ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.fillStyle = 'rgba(8,10,22,0.88)'; ctx.fill();
      ctx.strokeStyle = '#d9a46a'; ctx.lineWidth = 4; ctx.stroke();
      ctx.fillStyle = '#ffd9a8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = H.font('display', 40); ctx.fillText(text, 0, 2);
      ctx.restore();
    };
    bubble(tCo, P.bubbleA || 'CO', 660, 1);
    bubble(tNox, P.bubbleB || 'NOx', 780, 2);
    pill(487, 555, pop(tCo + 0.1) * (1 - fin(tSmog - 0.2, 0.3)), P.co || 'Carbon monoxide + nitrogen oxides', { size: 26 });
    pill(487, 555, pop(tSmog), P.smog || 'NOx helps make smog', { accent: true, dot: true, size: 30 });
    // neighbours
    const worried = t > tNbr - 0.1;
    K.drawPerson(ctx, 330, GY + 34, 1.35, { t, pose: worried ? 'shrug' : 'stand', mood: worried ? 'worried' : 'neutral', hair: 1, skin: 3, shirt: 2, look: 1, seed: 3 });
    K.drawPerson(ctx, 560, GY + 34, 1.25, { t, pose: worried ? 'point' : 'phone', mood: worried ? 'worried' : 'neutral', hair: 3, hairStyle: 'curly', skin: 1, shirt: 4, look: 1, seed: 5 });
    pill(330, 660, pop(tNbr), P.nbr || 'The air next door', { accent: true, size: 28 });
  }

  // ================================================================ scale
  else if (mode === 'scale') {
    const tIf = cue(P.ifCue, 0.1), tTons = cue(P.tonsCue, D * 0.36);
    const tCan = cue(P.canCue, D * 0.74);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    boardBg();
    fitIn();
    // floor
    ctx.fillStyle = '#151a3a'; wide(GY, 920);
    ctx.fillStyle = '#2a3360'; if (F === 1) ctx.fillRect(0, GY, 1080, 5); else ctx.fillRect(-900, GY, 2880, 5);
    // condition + counter panel
    const ck = pop(tIf);
    if (ck > 0) {
      ctx.save(); ctx.translate(487, 625); ctx.scale(Math.min(1.05, ck), Math.min(1.05, ck));
      roundRect(ctx, -330, -100, 660, 200, 24); ctx.fillStyle = 'rgba(8,10,22,0.92)'; ctx.fill();
      ctx.strokeStyle = rgba(ACC, 0.6); ctx.lineWidth = 3; roundRect(ctx, -330, -100, 660, 200, 24); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.font = H.font('bold', 26); ctx.fillStyle = ACC; const tk = fin(tTons - 0.1, 0.3);
      ctx.fillText(P.ifText || 'IF ALL ARE BUILT AND RUN AT FULL CAPACITY', 0, lerp(8, -58, tk), 610);
      if (tk > 0) {
        ctx.globalAlpha = tk;
        const v = Math.round((P.tons == null ? 100 : +P.tons) * smooth(clamp((t - tTons) / 1.4)));
        const vt = (P.prefix || 'up to ') + v, ut = ' ' + (P.tonsUnit || 'million tons');
        ctx.font = H.font('display', 72); const vw = ctx.measureText(vt).width; ctx.font = H.font('bold', 40); const uw = ctx.measureText(ut).width;
        const x0 = -(vw + uw) / 2; ctx.textAlign = 'left';
        ctx.font = H.font('display', 72); ctx.fillStyle = '#ffffff'; ctx.fillText(vt, x0, 22);
        ctx.font = H.font('bold', 40); ctx.fillText(ut, x0 + vw, 22);
        ctx.textAlign = 'center'; ctx.font = H.font('ui', 27); ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.fillText(P.tonsSub || 'of greenhouse gas a year', 0, 70);
      }
      ctx.restore();
    }
    // balance scale
    const cx = 487, cy = 790, L = 215;
    const land = clamp((t - (tCan - 0.4)) / 0.6);
    const settle = t > tCan + 0.2 ? Math.exp(-(t - tCan - 0.2) * 2.5) * Math.sin((t - tCan - 0.2) * 9) * 0.08 : 0;
    const ang = lerp(0.32, 0.09, smooth(clamp((t - tCan - 0.2) / 0.5))) + settle;     // + = left pan down
    // post
    ctx.fillStyle = '#8a93b0'; roundRect(ctx, cx - 12, cy, 24, GY - cy, 6); ctx.fill();
    roundRect(ctx, cx - 90, GY - 18, 180, 22, 8); ctx.fillStyle = '#6b7396'; ctx.fill();
    // beam
    const lx = cx - Math.cos(ang) * L, ly = cy + Math.sin(ang) * L, rx = cx + Math.cos(ang) * L, ry = cy - Math.sin(ang) * L;
    ctx.strokeStyle = '#c9cfdf'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 18, 0, TAU); ctx.fillStyle = ACC; ctx.fill();
    const panDrop = 85;
    const pan = (px, py) => {
      ctx.strokeStyle = '#9aa2bd'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 95, py + panDrop); ctx.moveTo(px, py); ctx.lineTo(px + 95, py + panDrop); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px - 115, py + panDrop); ctx.quadraticCurveTo(px, py + panDrop + 46, px + 115, py + panDrop); ctx.closePath();
      ctx.fillStyle = '#c9cfdf'; ctx.fill();
      return { x: px, y: py + panDrop };
    };
    const lp = pan(lx, ly), rp = pan(rx, ry);
    // left: a heap of small gas plants
    const heap = [[-70, 0], [0, 0], [70, 0], [-35, -58], [35, -58], [0, -116]];
    heap.forEach(([dx, dy], i) => {
      const tops2 = gasPlant(lp.x + dx - 10, lp.y + dy + 2, 0.26);
      if (i >= 3) tops2.forEach((tp, j) => puffs(tp.x, tp.y, 0.35, 1, i * 2 + j));
    });
    pill(lp.x, lp.y + 62, 1, P.left || 'All planned plants', { accent: true, size: 26 });
    // right: Canada-shaped blob dropping in
    if (land > 0) {
      const yy = lerp(rp.y - 420, rp.y, Math.min(1, land * land));
      canadaBlob(rp.x, yy - 6, 1);
      pill(rp.x, rp.y + 62, pop(tCan + 0.2), P.right || 'A country, one year', { size: 26 });
    }
    // "more than" chip
    pill(487, 1050, pop(tCan + 0.9), P.verdict || 'More than a whole country', { accent: true, dot: true, size: 28 });
  }

  // ================================================================ caveat
  else if (mode === 'caveat') {
    const tWorst = cue(P.worstCue, D * 0.16), tNot = cue(P.notCue, D * 0.4), tChange = cue(P.changeCue, D * 0.75);
    K.camera(ctx, t, [{ t: 0, zoom: 1.0, x: 487, y: 725 }, { t: D, zoom: 1.04, x: 487, y: 740 }]);
    boardBg();
    fitIn();
    // blueprint sheet
    ctx.save(); ctx.translate(487, 790); ctx.rotate(-0.02);
    roundRect(ctx, -380, -230, 760, 460, 18); ctx.fillStyle = '#1d4f9a'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2;
    for (let x = -360; x <= 360; x += 40) { ctx.beginPath(); ctx.moveTo(x, -240); ctx.lineTo(x, 240); ctx.stroke(); }
    for (let y = -240; y <= 240; y += 40) { ctx.beginPath(); ctx.moveTo(-370, y); ctx.lineTo(370, y); ctx.stroke(); }
    ctx.font = H.font('bold', 26); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.textAlign = 'left'; ctx.fillText(P.sheet || 'PLANNED', -350, -190);
    ctx.restore();
    // 12 plant outlines; some fade to dashed "?" on notCue; shuffle on changeCue
    for (let i = 0; i < 12; i++) {
      const c = i % 4, r = Math.floor(i / 4);
      const sh = fin(tChange, 0.8);
      const jx = (H.hash(i, 71) - 0.5) * 60 * sh, jy = (H.hash(i, 72) - 0.5) * 30 * sh;
      const x = 230 + c * 170 + jx + Math.sin(t * 3 + i) * 3 * sh, y = 720 + r * 115 + jy;
      const gone = H.hash(i, 73) < 0.5;
      const gk = gone ? fin(tNot + i * 0.06, 0.4) : 0;
      ctx.save(); ctx.translate(x, y); ctx.scale(0.75, 0.75);
      ctx.globalAlpha = 1 - 0.55 * gk;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.setLineDash(gk > 0.5 ? [10, 8] : []);
      ctx.strokeRect(-55, -55, 80, 55);
      ctx.strokeRect(30, -110, 18, 110); ctx.strokeRect(54, -90, 16, 90);
      ctx.setLineDash([]);
      if (gk > 0) {
        ctx.globalAlpha = gk; ctx.fillStyle = ACC; ctx.font = H.font('display', 56); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('?', -15, -30);
      }
      ctx.restore();
    }
    if (t > tWorst) K.drawStamp(ctx, 640, 700, 1.0, { kind: 'cross', text: P.stamp || 'WORST CASE', land: (t - tWorst) / 0.45 });
    pill(487, 1045, pop(tNot) * (1 - fin(tChange - 0.2, 0.25)), P.not || 'Not all will be built', { accent: true, dot: true, size: 30 });
    pill(487, 1045, pop(tChange), P.change || 'Plans change fast', { size: 28 });
  }

  ctx.restore();

  // Canada-shaped blob (rough, stylised), bottom-centre at (x, y)
  function canadaBlob(x, y, k) {
    const C = [[-141, 60], [-141, 69.6], [-128, 70], [-115, 68.6], [-100, 68], [-95, 68], [-90, 64], [-94, 59], [-88, 56], [-82, 52],
      [-79, 55], [-78, 60], [-74, 62], [-70, 61], [-65, 60], [-61, 56], [-56, 52], [-60, 47], [-66, 44.5], [-70, 46], [-75, 45], [-80, 43],
      [-83, 42], [-84, 46], [-89, 48], [-95, 49], [-123, 49], [-127, 51], [-131, 54], [-134, 58], [-137, 59]];
    const w = 175, lon0 = -141, lon1 = -56, la0 = 72, la1 = 42;
    const h = w * (la0 - la1) / ((lon1 - lon0) * 0.55);
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.beginPath();
    C.forEach(([lo, la], i) => { const px = -w / 2 + (lo - lon0) / (lon1 - lon0) * w, py = -h + (la0 - la) / (la0 - la1) * h; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.closePath();
    ctx.fillStyle = '#d9dff0'; ctx.fill(); ctx.strokeStyle = '#8a93b0'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke();
    // a few smoke wisps over it (its yearly emissions)
    for (let i = 0; i < 4; i++) {
      const u = fract(t * 0.4 + i / 4);
      ctx.globalAlpha = (1 - u) * 0.5; ctx.beginPath(); ctx.arc(-60 + i * 40, -h * 0.6 - u * 60, 10 + u * 18, 0, TAU); ctx.fillStyle = '#9a8a7e'; ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
}
