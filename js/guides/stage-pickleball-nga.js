/* Minh họa "Pickleball: lao cứu bóng hay buông bóng?": sân nhìn ngang, người chơi SVG tự dựng (không phải ảnh của ai),
   chạy lên đỡ quả bóng thả ngắn sát lưới bằng ba cách (lao một bước dài / dừng bằng bước nhỏ / buông bóng),
   từ ba chỗ đứng, với bốn mức chất lượng xương. Cán cân Lực – Sức chịu là thang điểm minh họa, không phải lực thật. */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view) return;
  var NS = 'http://www.w3.org/2000/svg', D = Math.PI / 180;
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function readout(h) { out.innerHTML = h; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  function fmt(x) { return x.toFixed(1).replace('.', ','); }
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.textContent = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3200); }
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Hình vẽ minh họa · bấm ▶ để xem lại'; view.appendChild(hint);

  var svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': 'Người chơi pickleball vẽ minh họa chạy lên đỡ quả bóng ngắn sát lưới, nhìn ngang sân, kèm cán cân lực dồn vào xương đùi và sức chịu của xương' }, view);
  el('style', {}, svg).textContent = '.t{fill:#c9d6ea;font:500 24px "Be Vietnam Pro",sans-serif}.tt{fill:#fff;font:700 32px Literata,Georgia,serif}.sm{fill:#8fa3c4;font:500 21px "Be Vietnam Pro",sans-serif}svg.narrow g.sc .sm{font-size:40px}svg.narrow g.sc .lb{font-size:36px}.lb{font:700 20px "Be Vietnam Pro",sans-serif}' +
    '.limb{fill:none;stroke-linecap:round;stroke-linejoin:round}svg.narrow .t{font-size:34px}svg.narrow .tt{font-size:42px}svg.narrow .sm{font-size:30px}';
  el('rect', { x: 0, y: 0, width: 1600, height: 1600, fill: '#0f1a2c' }, svg);

  // ===== sân nhìn ngang =====
  var M = 186.6, GY = 760, NETX = 1380, XB = NETX - 90, KX = NETX - 2.13 * M, BX = NETX - 6.7 * M;
  var scene = el('g', { class: 'sc' }, svg);
  el('rect', { x: 0, y: GY, width: 1600, height: 150, fill: '#1d4e6e' }, scene);
  el('rect', { x: KX, y: GY, width: NETX - KX, height: 150, fill: '#2b6a58' }, scene);
  el('line', { x1: BX, y1: GY, x2: BX, y2: GY + 150, stroke: '#e2e8f0', 'stroke-width': 4 }, scene);
  el('line', { x1: KX, y1: GY, x2: KX, y2: GY + 150, stroke: '#e2e8f0', 'stroke-width': 4 }, scene);
  el('text', { x: BX + 12, y: GY + 44, class: 'sm' }, scene).textContent = 'vạch cuối sân';
  el('text', { x: KX + (NETX - KX) / 2, y: GY + 44, class: 'sm', 'text-anchor': 'middle' }, scene).textContent = '“bếp” 2,13 m';
  var midLab = el('text', { x: (BX + KX) / 2, y: GY + 44, class: 'sm', 'text-anchor': 'middle' }, scene); midLab.textContent = '← khoảng 4,6 m →';
  // lưới
  var net = el('g', {}, scene);
  el('rect', { x: NETX - 5, y: GY - 0.88 * M, width: 10, height: 0.88 * M, fill: 'rgba(226,232,240,.18)', stroke: '#94a3b8', 'stroke-width': 2 }, net);
  for (var i = 1; i < 8; i++) el('line', { x1: NETX - 5, x2: NETX + 5, y1: GY - i * 0.11 * M, y2: GY - i * 0.11 * M, stroke: '#94a3b8', 'stroke-width': 1 }, net);
  el('rect', { x: NETX - 7, y: GY - 0.88 * M - 6, width: 14, height: 8, fill: '#f8fafc' }, net);
  el('line', { x1: NETX, y1: GY - 0.88 * M, x2: NETX, y2: GY - 0.88 * M - 40, stroke: 'rgba(0,0,0,0)' }, net);
  el('text', { x: NETX + 16, y: GY - 0.88 * M - 12, class: 'sm' }, scene).textContent = 'lưới';
  var oppLab = el('text', { x: NETX + 16, y: GY + 44, class: 'sm' }, scene); oppLab.textContent = 'sân đối phương';
  var marks = el('g', {}, scene); // vạch chân lúc bắt đầu
  var startMark = el('path', { d: 'M-18 0 L18 0', stroke: '#fde68a', 'stroke-width': 6, 'stroke-linecap': 'round' }, marks);

  // ===== bóng =====
  var shadow = el('ellipse', { rx: 10, ry: 3, fill: 'rgba(0,0,0,.35)', cy: GY + 2 }, scene);
  var ball = el('circle', { r: 9, fill: '#e9f542', stroke: '#9aa31c', 'stroke-width': 2 }, scene);
  var bounceMk = el('g', { opacity: 0 }, scene);
  el('text', { class: 'sm', 'text-anchor': 'middle', y: -18 }, bounceMk).textContent = 'nảy lần 2';
  el('circle', { r: 14, fill: 'none', stroke: '#f87171', 'stroke-width': 3 }, bounceMk);

  // ===== người chơi =====
  var C = { skin: '#e6b48d', skin2: '#c99572', shirt: '#38bdf8', shorts: '#1e3a8a', shoe: '#f8fafc', hair: '#2b2018', paddle: '#f97316' };
  var fall = el('g', {}, scene);
  var legB = el('path', { class: 'limb', stroke: C.skin2, 'stroke-width': 22 }, fall);
  var shoeB = el('path', { class: 'limb', stroke: '#cbd5e1', 'stroke-width': 14 }, fall);
  var armB = el('path', { class: 'limb', stroke: C.skin2, 'stroke-width': 14 }, fall);
  var torso = el('path', { class: 'limb', stroke: C.shirt, 'stroke-width': 40 }, fall);
  var shorts = el('path', { class: 'limb', stroke: C.shorts, 'stroke-width': 30 }, fall);
  var thighF = el('path', { class: 'limb', stroke: C.skin, 'stroke-width': 24 }, fall);
  var shinF = el('path', { class: 'limb', stroke: C.skin, 'stroke-width': 22 }, fall);
  var shoeF = el('path', { class: 'limb', stroke: C.shoe, 'stroke-width': 14 }, fall);
  var crack = el('path', { fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linejoin': 'round', opacity: 0 }, fall);
  var head = el('g', {}, fall);
  el('circle', { r: 21, fill: C.skin }, head);
  el('path', { d: 'M-21 -2 A21 21 0 0 1 21 -2 Q8 -14 -21 -2Z', fill: C.hair }, head);
  el('path', { d: 'M-24 -8 L24 -8', stroke: '#f8fafc', 'stroke-width': 6, 'stroke-linecap': 'round' }, head); // băng đô
  var armF = el('path', { class: 'limb', stroke: C.skin, 'stroke-width': 14 }, fall);
  var paddle = el('path', { class: 'limb', stroke: C.paddle, 'stroke-width': 26 }, fall);
  var grip = el('path', { class: 'limb', stroke: '#1f2937', 'stroke-width': 9 }, fall);

  // ===== lớp đo: lực =====
  var Lf = el('g', {}, scene);
  function mkArrow(color, label) { var g = el('g', {}, Lf); var p = el('path', { fill: 'none', stroke: color, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); var t = el('text', { class: 'lb', fill: color }, g); t.textContent = label; return { g: g, p: p, t: t }; }
  var aIn = mkArrow('#93c5fd', 'quán tính'), aGr = mkArrow('#86efac', 'phản lực mặt sân'), aG = mkArrow('#fde68a', 'trọng lực'), aTw = mkArrow('#f87171', 'lực vặn');
  function arrow(a, x1, y1, x2, y2, tx, ty) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, h = 18;
    a.p.setAttribute('d', 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + ' M' + (x2 - ux * h - uy * h * .7) + ' ' + (y2 - uy * h + ux * h * .7) + ' L' + x2 + ' ' + y2 + ' L' + (x2 - ux * h + uy * h * .7) + ' ' + (y2 - uy * h - ux * h * .7));
    a.t.setAttribute('x', tx); a.t.setAttribute('y', ty);
  }
  // ===== lớp đo: trọng tâm, chân đế, góc gối =====
  var Lg = el('g', {}, scene);
  var baseBar = el('rect', { height: 10, rx: 5, y: GY - 5, fill: '#22c55e' }, Lg);
  var plumb = el('line', { stroke: '#fde68a', 'stroke-width': 3, 'stroke-dasharray': '10 8' }, Lg);
  var com = el('circle', { r: 11, fill: '#fde68a', stroke: '#0b1424', 'stroke-width': 3 }, Lg);
  var comT = el('text', { class: 'lb', fill: '#fde68a' }, Lg); comT.textContent = 'trọng tâm';
  var kneeT = el('text', { class: 'lb', fill: '#e2e8f0' }, Lg);

  // ===== chú thích và cán cân =====
  var cap = el('text', { x: 40, y: 56, class: 'tt' }, svg), cap2 = el('text', { x: 40, y: 94, class: 'sm' }, svg);
  var gauge = el('g', {}, svg);
  el('text', { x: 0, y: 0, class: 't' }, gauge).textContent = 'Cán cân (thang minh họa)';
  el('rect', { x: 0, y: 18, width: 500, height: 26, rx: 13, fill: '#1e293b' }, gauge);
  var gFill = el('rect', { x: 0, y: 18, width: 0, height: 26, rx: 13, fill: '#fbbf24' }, gauge);
  var capLine = el('line', { y1: 8, y2: 54, stroke: '#f8fafc', 'stroke-width': 4 }, gauge);
  var capT = el('text', { y: 80, class: 'sm', 'text-anchor': 'middle' }, gauge);
  var gT = el('text', { x: 0, y: 112, class: 'sm' }, gauge);
  var scoreT = el('text', { x: 0, y: 146, class: 't' }, gauge);
  var GMAX = 8;

  // ===== trạng thái =====
  var POS = { cuoi: { x: BX + 40, n: 'cuối sân' }, giua: { x: BX + 520, n: 'giữa sân (vùng chuyển tiếp)' }, bep: { x: KX + 10, n: 'sát vạch bếp' } };
  var MOVE = { lao: { n: 'Lao một bước dài', v: 900, k: 4.0 }, buoc: { n: 'Dừng bằng 2–3 bước nhỏ', v: 620, k: 1.4 }, buong: { n: 'Buông bóng', v: 480, k: 1.0 } };
  var BONE = { khoe: { n: 'xương khỏe', c: 7.0 }, thieu: { n: 'thiếu xương', c: 5.0 }, loang: { n: 'loãng xương', c: 3.6 }, ton: { n: 'xương có tổn thương sẵn', c: 2.4 } };
  var S = { move: 'lao', pos: 'cuoi', bone: 'khoe', spd: .5, luc: true, goc: false, t: 0, P: null, peak: 0, done: false };
  var T1 = .9, T2 = 1.75; // bóng nảy lần 1, lần 2 (giây)

  function plan() {
    var x0 = POS[S.pos].x, mv = MOVE[S.move], end, dur;
    if (S.move === 'lao') { end = XB - 150; dur = Math.max(.2, (end - x0) / mv.v) * 1.12; }
    else if (S.move === 'buoc') { end = XB - 205; dur = Math.max(.35, (end - x0) / mv.v) * 1.3; }
    else { end = Math.min(x0 + 230, XB - 300); if (end < x0) end = x0; dur = .75; }
    var dist = Math.max(0, end - x0), spd = clamp(dist / 900, .12, 1);
    var tArr = .25 + dur, tc = S.move === 'lao' ? tArr + .18 : S.move === 'buoc' ? tArr + .12 : 99;
    var load = mv.k * (.6 + spd), capv = BONE[S.bone].c;
    return { x0: x0, end: end, dist: dist, spd: spd, tArr: tArr, tc: tc, got: tc <= T2, load: load, cap: capv, broke: S.move === 'lao' && load > capv, fallen: S.move === 'lao' };
  }
  function ballAt(t, P) {
    if (P.got && t >= P.tc) { // đánh trả qua lưới
      var h0 = ballAt(P.tc - 1e-4, { got: false }); var u = clamp((t - P.tc) / .7, 0, 1);
      return { x: lerp(h0.x, NETX + 230, u), h: lerp(h0.h, 130, u) + 4 * 110 * u * (1 - u), vis: u < 1 };
    }
    if (t < 0) t = 0;
    if (t < T1) { var v = t / T1; return { x: lerp(NETX + 320, XB, v), h: .95 * M * (1 - v) + 4 * 250 * v * (1 - v), vis: true }; }
    if (t < T2) { var w = (t - T1) / (T2 - T1); return { x: lerp(XB, XB - 90, w), h: 4 * 62 * w * (1 - w), vis: true }; }
    var z = t - T2; return { x: XB - 90 - Math.min(120, z * 90), h: Math.max(0, 4 * 18 * Math.min(1, z / .4) * (1 - Math.min(1, z / .4))), vis: true };
  }

  // ===== hình học người =====
  var L1 = 80, L2 = 80;
  function ik(hx, hy, tx, ty) {
    var dx = tx - hx, dy = ty - hy, d = clamp(Math.hypot(dx, dy), 20, L1 + L2 - .5), base = Math.atan2(dy, dx);
    var off = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), a = base - off;
    return [hx + L1 * Math.cos(a), hy + L1 * Math.sin(a)];
  }
  function pose(t, P) {
    var p = { px: P.x0, ph: 140, lean: 8, fa: P.x0 + 40, fah: 0, fb: P.x0 - 45, fbh: 0, aim: null, kink: 0, hands: null };
    var stride = 70;
    if (t < .25) { var b = Math.sin(t / .25 * Math.PI) * 10; p.ph = 140 - b; return p; } // bước nhún tách chân
    if (t < P.tArr) {
      var u = (t - .25) / (P.tArr - .25), e;
      if (S.move === 'lao') e = u * u * (1.6 - .6 * u); else if (S.move === 'buoc') e = ease(u); else e = 1 - Math.pow(1 - u, 2.4);
      p.px = P.x0 + P.dist * e;
      var ph = (p.px - P.x0) / stride * Math.PI, amp = S.move === 'lao' ? 60 : S.move === 'buoc' ? lerp(55, 28, u) : lerp(50, 30, u);
      p.fa = p.px + amp * Math.sin(ph); p.fb = p.px - amp * Math.sin(ph);
      p.fah = Math.max(0, Math.cos(ph)) * 34; p.fbh = Math.max(0, -Math.cos(ph)) * 34;
      p.ph = 146 - 6 * Math.abs(Math.sin(ph)); p.lean = S.move === 'lao' ? 14 + 14 * P.spd : 12 - 6 * u;
      return p;
    }
    var w = t - P.tArr; p.px = P.end;
    if (S.move === 'lao') {
      var L = ease(w / .22), F = ease((w - .3) / .55);
      p.fa = lerp(p.px + 50, p.px + 140, L); p.fb = p.px - lerp(50, 120, L); p.fbh = lerp(10, 0, L);
      p.ph = lerp(lerp(140, 92, L), 40, F); p.lean = lerp(lerp(22, 50, L), 80, F);
      p.fb = lerp(p.fb, p.px - 150, F);
      if (P.broke) p.kink = clamp((w - .2) / .12, 0, 1);
      if (F > .05) p.hands = [p.px + lerp(160, 175, F), GY - lerp(70, 6, F)];
      if (w < .5) p.aim = 1;
      return p;
    }
    if (S.move === 'buoc') {
      var B = ease(w / .25);
      p.fa = p.px + lerp(40, 75, B); p.fb = p.px - lerp(40, 65, B); p.ph = lerp(142, 116, B); p.lean = lerp(8, 24, B);
      if (P.got && w < .55) p.aim = 1;
      return p;
    }
    var Q = ease(w / .3); p.fa = p.px + 48; p.fb = p.px - 48; p.ph = lerp(140, 136, Q); p.lean = lerp(6, 4, Q);
    return p;
  }
  function draw(p, t, P) {
    var hip = [p.px, GY - p.ph];
    var fA = [p.fa, GY - p.fah - 8], fB = [p.fb, GY - p.fbh - 8];
    var kA = ik(hip[0], hip[1], fA[0], fA[1]), kB = ik(hip[0], hip[1], fB[0], fB[1]);
    var lr = p.lean * D, sh = [hip[0] + 98 * Math.sin(lr), hip[1] - 98 * Math.cos(lr)];
    var hd = [sh[0] + 34 * Math.sin(lr), sh[1] - 34 * Math.cos(lr)];
    legB.setAttribute('d', 'M' + hip + ' L' + kB + ' L' + fB);
    shoeB.setAttribute('d', 'M' + (fB[0] - 6) + ' ' + (fB[1] + 2) + ' l26 0');
    // đùi trước: gãy thì gập ở giữa
    var mx = (hip[0] + kA[0]) / 2, my = (hip[1] + kA[1]) / 2, nx = -(kA[1] - hip[1]), ny = kA[0] - hip[0], nl = Math.hypot(nx, ny) || 1;
    var kk = p.kink * 26; mx += nx / nl * kk; my += ny / nl * kk;
    thighF.setAttribute('d', 'M' + hip + ' L' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' L' + kA);
    shinF.setAttribute('d', 'M' + kA + ' L' + fA);
    shoeF.setAttribute('d', 'M' + (fA[0] - 6) + ' ' + (fA[1] + 2) + ' l26 0');
    shorts.setAttribute('d', 'M' + (hip[0] + 10 * Math.sin(lr)) + ' ' + (hip[1] - 10 * Math.cos(lr)) + ' L' + lerp(hip[0], mx, .35) + ' ' + lerp(hip[1], my, .35));
    torso.setAttribute('d', 'M' + (hip[0] + 14 * Math.sin(lr)) + ' ' + (hip[1] - 14 * Math.cos(lr)) + ' L' + sh);
    head.setAttribute('transform', 'translate(' + hd[0].toFixed(1) + ' ' + hd[1].toFixed(1) + ') rotate(' + (p.lean * .6).toFixed(1) + ')');
    crack.setAttribute('opacity', p.kink > .5 ? 1 : 0);
    if (p.kink > .5) crack.setAttribute('d', 'M' + (mx - 14) + ' ' + (my - 16) + ' l10 10 l-6 6 l12 10');
    // màu đùi theo tỉ lệ lực / sức chịu
    var r = S.peak / P.cap;
    thighF.setAttribute('stroke', p.kink > .5 ? '#ef4444' : S.luc && r > .2 ? (r < .6 ? '#fcd34d' : r < 1 ? '#fb923c' : '#ef4444') : C.skin);
    // tay cầm vợt
    var tgt;
    if (p.aim) { var bp = ballAt(t, P); tgt = [bp.x, GY - bp.h]; }
    else if (p.hands) tgt = p.hands;
    else tgt = [sh[0] + 95, sh[1] + 60];
    var dx = tgt[0] - sh[0], dy = tgt[1] - sh[1], dl = Math.hypot(dx, dy) || 1, reach = Math.min(dl, p.aim ? 175 : 130), ux = dx / dl, uy = dy / dl;
    var hand = [sh[0] + ux * Math.min(reach, 110), sh[1] + uy * Math.min(reach, 110)], el2 = [(sh[0] + hand[0]) / 2 - uy * 10, (sh[1] + hand[1]) / 2 + ux * 10];
    armF.setAttribute('d', 'M' + sh + ' L' + el2 + ' L' + hand);
    var pe = [hand[0] + ux * 62, hand[1] + uy * 62];
    grip.setAttribute('d', 'M' + hand + ' L' + (hand[0] + ux * 18) + ' ' + (hand[1] + uy * 18));
    paddle.setAttribute('d', 'M' + (hand[0] + ux * 26) + ' ' + (hand[1] + uy * 26) + ' L' + pe);
    var bh = p.hands ? [p.hands[0] - 30, p.hands[1]] : [sh[0] - 60 + 30 * Math.sin(lr), sh[1] + 90];
    armB.setAttribute('d', 'M' + sh + ' L' + ((sh[0] + bh[0]) / 2 - 8) + ' ' + ((sh[1] + bh[1]) / 2 + 6) + ' L' + bh);
    // lớp lực
    var fin = t >= P.tArr && t < P.tArr + .6;
    Lf.setAttribute('opacity', S.luc && t > .25 && t < P.tArr + 1.1 ? 1 : 0);
    var cx = hip[0] + 45 * Math.sin(lr), cy = hip[1] - 45 * Math.cos(lr);
    var inL = (S.move === 'lao' ? 70 : 40) + 90 * P.spd * (t < P.tArr ? 1 : Math.max(0, 1 - (t - P.tArr) / .5));
    arrow(aIn, cx + 20, cy - 30, cx + 20 + inL, cy - 30, cx + 32 + inL, cy - 22);
    aGr.g.setAttribute('opacity', fin && S.move !== 'buong' ? 1 : 0);
    arrow(aGr, fA[0] + 40, GY - 4, fA[0] - 10, GY - 120, fA[0] + 30, GY - 130);
    arrow(aG, cx, cy + 10, cx, cy + 120, cx + 14, cy + 140);
    aTw.g.setAttribute('opacity', fin && S.move === 'lao' ? 1 : 0);
    var tx = (hip[0] + kA[0]) / 2, ty = (hip[1] + kA[1]) / 2;
    aTw.p.setAttribute('d', 'M' + (tx - 34) + ' ' + (ty - 8) + ' A36 14 0 1 0 ' + (tx + 30) + ' ' + (ty - 14) + ' m-14 -10 l14 10 l-16 6');
    aTw.t.setAttribute('x', tx + 46); aTw.t.setAttribute('y', ty + 32);
    // lớp trọng tâm – chân đế
    Lg.setAttribute('opacity', S.goc ? 1 : 0);
    var lo = Math.min(fA[0], fB[0]) - 6, hi = Math.max(fA[0], fB[0]) + 26;
    if (p.fah > 4) lo = fB[0] - 6, hi = fB[0] + 26; if (p.fbh > 4) lo = fA[0] - 6, hi = fA[0] + 26;
    var inside = cx >= lo && cx <= hi;
    baseBar.setAttribute('x', lo); baseBar.setAttribute('width', Math.max(6, hi - lo)); baseBar.setAttribute('fill', inside ? '#22c55e' : '#ef4444');
    com.setAttribute('cx', cx); com.setAttribute('cy', cy); plumb.setAttribute('x1', cx); plumb.setAttribute('x2', cx); plumb.setAttribute('y1', cy); plumb.setAttribute('y2', GY);
    comT.setAttribute('x', cx - 150); comT.setAttribute('y', cy - 10);
    var a1 = Math.atan2(hip[1] - kA[1], hip[0] - kA[0]), a2 = Math.atan2(fA[1] - kA[1], fA[0] - kA[0]), ka = Math.abs((a1 - a2) / D); if (ka > 180) ka = 360 - ka;
    kneeT.setAttribute('x', kA[0] + 18); kneeT.setAttribute('y', kA[1] - 14); kneeT.textContent = 'gối ' + Math.round(ka) + '°';
  }

  // ===== bố cục =====
  var narrow = false;
  function layout() {
    narrow = view.clientWidth < 600;
    svg.setAttribute('viewBox', narrow ? '0 0 1100 980' : '0 0 1600 900'); svg.classList.toggle('narrow', narrow); view.style.aspectRatio = narrow ? '1100/980' : '';
    capT.setAttribute('y', narrow ? 92 : 80); gT.setAttribute('y', narrow ? 140 : 112); scoreT.setAttribute('y', narrow ? 188 : 146); midLab.setAttribute('opacity', narrow ? 0 : 1); oppLab.setAttribute('opacity', narrow ? 0 : 1);
    if (narrow) { scene.setAttribute('transform', 'translate(-75 -136) scale(.753)'); gauge.setAttribute('transform', 'translate(50 600) scale(1.3)'); cap.setAttribute('y', 66); cap2.setAttribute('y', 112); }
    else { scene.setAttribute('transform', 'translate(-40 -130) scale(1.05)'); gauge.setAttribute('transform', 'translate(1040 70)'); cap.setAttribute('y', 56); cap2.setAttribute('y', 94); }
    caption();
  }
  function caption() {
    cap.textContent = MOVE[S.move].n;
    cap2.textContent = 'Từ ' + POS[S.pos].n + ' · ' + BONE[S.bone].n + (narrow ? '' : ' · tốc độ xem ' + (S.spd === 1 ? '1×' : S.spd === .5 ? '½×' : '¼×'));
  }

  // ===== chạy =====
  function press(attr, val) { tools.querySelectorAll('[' + attr + ']').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute(attr) === String(val) ? 'true' : 'false'); }); }
  function play() {
    S.P = plan(); S.t = -.35; S.peak = 0; S.done = false; S.said = false;
    startMark.setAttribute('transform', 'translate(' + S.P.x0 + ' ' + (GY + 8) + ')');
    capLine.setAttribute('x1', S.P.cap / GMAX * 500); capLine.setAttribute('x2', S.P.cap / GMAX * 500);
    capT.setAttribute('x', S.P.cap / GMAX * 500); capT.setAttribute('text-anchor', S.P.cap / GMAX * 500 > 330 ? 'end' : 'middle'); capT.textContent = 'sức chịu của ' + BONE[S.bone].n;
    scoreT.textContent = ''; bounceMk.setAttribute('opacity', 0);
    caption();
    readout('Đối phương thả một quả bóng ngắn rơi sát lưới. Người chơi đứng ở <b>' + POS[S.pos].n + '</b>, làm một bước nhún rồi xuất phát: <b>' + MOVE[S.move].n.toLowerCase() + '</b>…');
  }
  function finish() {
    var P = S.P, pt = P.got ? '<b style="color:#86efac">Được điểm</b> (bóng qua lưới)' : '<b style="color:#fca5a5">Mất điểm</b>';
    var ld = 'Lực dồn vào đùi ≈ ' + fmt(P.load) + ' / sức chịu ' + fmt(P.cap) + ' (thang minh họa, không phải newton).';
    var h;
    if (S.move === 'lao') {
      if (P.broke) { verdict('Lực vượt sức chịu: xương đùi gãy', 'bad'); h = '<b style="color:#fca5a5">Mất:</b> lấy được bóng, nhưng phanh bằng một bước dài, chân trụ kẹt, thân xoay theo vợt rồi đổ lên cái đùi đang gập. ' + ld + ' Với ' + BONE[S.bone].n + ', cán cân lệch hẳn về phía lực.'; }
      else if (P.load > P.cap * .85) { verdict('Ngã – lần này xương chịu được, nhưng sát ngưỡng', 'bad'); h = '<b style="color:#fcd34d">Suýt:</b> ' + ld + ' Xương chịu được, nhưng chỉ còn rất ít khoảng dư. Cùng cú lao này, chỉ cần xương yếu hơn một chút là gãy – và gối, cổ chân, cổ tay vẫn có thể chấn thương.'; }
      else { verdict('Ngã chống tay – xương chịu được', ''); h = '<b>Ngã nhưng không gãy:</b> ' + ld + ' Quãng chạy ngắn nên tốc độ thấp, lực nhỏ hơn. Vẫn là một cú ngã: cổ tay và gối chịu thay.'; }
    } else if (S.move === 'buoc') {
      if (P.got) { verdict('Dừng vững, đánh trả được', 'good'); h = '<b style="color:#86efac">Được:</b> dừng bằng các bước nhỏ, trọng tâm thấp và nằm trên chân đế, không ngã. ' + ld; }
      else { verdict('Đến muộn: bóng nảy lần hai', ''); h = '<b>Mất một điểm, giữ đôi chân:</b> từ cuối sân, dừng bằng bước nhỏ thì không kịp. Đây là lý do cần <b>sửa chỗ đứng</b>: tiến lên vạch bếp sớm hơn. ' + ld; }
    } else { verdict('Buông bóng: mất 1 điểm, không mất gì khác', 'good'); h = '<b style="color:#86efac">Được:</b> không ngã, lực nhỏ. <b style="color:#fca5a5">Mất:</b> một điểm – thứ lấy lại được ở pha sau. ' + ld; }
    readout(h);
    scoreT.innerHTML = ''; scoreT.textContent = (P.got ? 'Điểm: được' : 'Điểm: mất') + ' · ' + (P.broke ? 'Chân: gãy' : P.fallen ? 'Chân: ngã' : 'Chân: an toàn');
    scoreT.setAttribute('fill', P.broke ? '#fca5a5' : P.got && !P.fallen ? '#86efac' : '#e2e8f0');
  }
  var last = performance.now();
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    var P = S.P;
    if (P) {
      S.t += dt * S.spd;
      var t = S.t, p = pose(t, P);
      // lực tức thời → cán cân
      var g;
      if (t < .25) g = 0;
      else if (t < P.tArr) g = (S.move === 'buong' ? .5 : .7) + 1.1 * P.spd * clamp((t - .25) / (P.tArr - .25), 0, 1);
      else g = P.load * clamp((t - P.tArr) / .22, 0, 1);
      S.peak = Math.max(S.peak, Math.min(g, P.load));
      gFill.setAttribute('width', Math.min(500, S.peak / GMAX * 500));
      gFill.setAttribute('fill', S.peak > P.cap ? '#ef4444' : S.peak > P.cap * .85 ? '#fb923c' : '#fbbf24');
      gT.textContent = 'Lực dồn vào xương đùi: ' + fmt(S.peak) + ' / sức chịu ' + fmt(P.cap);
      draw(p, Math.max(0, t), P);
      var b = ballAt(Math.max(0, t), P);
      ball.setAttribute('cx', b.x); ball.setAttribute('cy', GY - b.h - 9); ball.setAttribute('opacity', b.vis ? 1 : 0);
      shadow.setAttribute('cx', b.x); shadow.setAttribute('opacity', b.vis ? 1 : 0);
      if (!P.got && t >= T2) { bounceMk.setAttribute('transform', 'translate(' + (XB - 90) + ' ' + (GY - 9) + ')'); bounceMk.setAttribute('opacity', 1); }
      if (!S.done && t > Math.max(P.tArr + (S.move === 'lao' ? 1 : .6), T2 + .3)) { S.done = true; finish(); }
    }
    requestAnimationFrame(frame);
  }
  layout(); if (window.ResizeObserver) new ResizeObserver(layout).observe(view);

  function set(k, v, go) { S[k] = v; if (k === 'move' || k === 'pos' || k === 'bone') press('data-' + k, v); if (go !== false) play(); }
  tools.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-move')) set('move', b.getAttribute('data-move'));
    else if (b.hasAttribute('data-pos')) set('pos', b.getAttribute('data-pos'));
    else if (b.hasAttribute('data-bone')) set('bone', b.getAttribute('data-bone'));
    else if (b.hasAttribute('data-spd')) { S.spd = +b.getAttribute('data-spd'); press('data-spd', b.getAttribute('data-spd')); caption(); }
    else if (b.hasAttribute('data-layer')) { var l = b.getAttribute('data-layer'); S[l] = !S[l]; b.setAttribute('aria-pressed', S[l] ? 'true' : 'false'); }
    else if (b.hasAttribute('data-act')) play();
  });
  function layerOn(l) { S[l] = true; var b = tools.querySelector('[data-layer="' + l + '"]'); if (b) b.setAttribute('aria-pressed', 'true'); }
  document.addEventListener('guide:cue', function (e) {
    var c = e.detail;
    if (c === 'open') { S.move = 'lao'; S.pos = 'cuoi'; S.bone = 'khoe'; ['move', 'pos', 'bone'].forEach(function (k) { press('data-' + k, S[k]); }); play(); }
    else if (MOVE[c]) set('move', c);
    else if (c.indexOf('pos-') === 0) set('pos', c.slice(4));
    else if (c.indexOf('bone-') === 0) { S.move = 'lao'; press('data-move', 'lao'); set('bone', c.slice(5)); }
    else if (c === 'luc' || c === 'goc') { layerOn(c); play(); }
  });
  play();
  requestAnimationFrame(frame);
})();
