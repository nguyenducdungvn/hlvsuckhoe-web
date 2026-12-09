/* Minh họa "Bóng chuyền cho người mới": sân 18 × 9 m nhìn từ trên cao + mặt cắt ngang (lưới, độ cao bóng, bật nhảy) + bảng điểm và vòng xoay.
   Hình vẽ tự dựng, không phải pha bóng thật. Kích thước sân, lưới theo luật FIVB 2025–2028; đường bay và thời gian là minh họa. */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, a, t) { var e = el('text', a, p); e.textContent = t; return e; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function fmt(x, d) { return x.toFixed(d == null ? 2 : d).replace('.', ','); }
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.textContent = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3600); }
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Hình vẽ minh họa · sân đúng tỉ lệ, người và bóng phóng to'; view.appendChild(hint);

  var L = 18, W = 9, NET = 9, A3 = 3;
  var svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': 'Sân bóng chuyền vẽ minh họa nhìn từ trên cao với sáu người mỗi đội, mặt cắt ngang cho thấy lưới và độ cao bóng, bảng điểm và sơ đồ vòng xoay' }, view);
  el('style', {}, svg).textContent = '.t{fill:#c9d6ea;font:500 22px "Be Vietnam Pro",sans-serif}.sm{fill:#8fa3c4;font:500 18px "Be Vietnam Pro",sans-serif}.big{fill:#fde68a;font:700 64px "Be Vietnam Pro",sans-serif}.pl{fill:#0f1a2c;font:700 15px "Be Vietnam Pro",sans-serif}.pn{fill:#0f1a2c;font:700 19px "Be Vietnam Pro",sans-serif}' +
    'svg.narrow .t{font-size:34px}svg.narrow .sm{font-size:28px}svg.narrow .big{font-size:84px}svg.narrow .pn{font-size:30px}';
  el('rect', { x: 0, y: 0, width: 1600, height: 1600, fill: '#0f1a2c' }, svg);
  var G = { s: 50, ox: 70, oy: 80, gy: 850, hs: 70 };
  function X(x) { return G.ox + x * G.s; } function Y(y) { return G.oy + y * G.s; } function SY(h) { return G.gy - h * G.hs; }

  // ===== nhìn từ trên =====
  var defs = el('defs', {}, svg), clipR = el('rect', { x: 0, y: 0, width: 1000, height: 600 }, el('clipPath', { id: 'vbClip' }, defs));
  var topG = el('g', {}, svg), top = el('g', {}, topG);
  var free = el('rect', { fill: '#2a4d6b', rx: 6 }, top);
  var courtR = el('rect', { fill: '#c2773a', stroke: '#f8fafc', 'stroke-width': 3 }, top);
  var zA = el('rect', { fill: 'rgba(253,230,138,.0)' }, top), zB = el('rect', { fill: 'rgba(253,230,138,.0)' }, top);
  var lA = el('line', { stroke: '#f8fafc', 'stroke-width': 3 }, top), lB = el('line', { stroke: '#f8fafc', 'stroke-width': 3 }, top);
  var netL = el('line', { stroke: '#f8fafc', 'stroke-width': 7 }, top);
  var ant1 = el('circle', { r: 6, fill: '#ef4444' }, top), ant2 = el('circle', { r: 6, fill: '#ef4444' }, top);
  var zLabA = txt(top, { class: 'sm', 'text-anchor': 'middle', opacity: 0 }, 'vùng tấn công 3 m'), zLabB = txt(top, { class: 'sm', 'text-anchor': 'middle', opacity: 0 }, 'vùng tấn công 3 m');
  var ovG = el('g', {}, top), marks = el('g', {}, top);
  var shadow = el('ellipse', { rx: 9, ry: 5, fill: 'rgba(0,0,0,.4)' }, top);
  var ROLE = { CH: ['#38bdf8', 'CH', 'chuyền hai'], CC1: ['#60a5fa', 'CC', 'chủ công'], PC1: ['#93c5fd', 'PC', 'phụ công'], DC: ['#2563eb', 'ĐC', 'đối chuyền'], CC2: ['#60a5fa', 'CC', 'chủ công'], PC2: ['#93c5fd', 'PC', 'phụ công'], LB: ['#facc15', 'L', 'libero'] };
  var P = {};
  function mkP(id, col, lab) {
    var g = el('g', {}, top), ring = el('circle', { r: 21, fill: 'none', stroke: '#f87171', 'stroke-width': 4, opacity: 0 }, g);
    var c = el('circle', { r: 16, fill: col, stroke: '#0f1a2c', 'stroke-width': 3 }, g); txt(g, { class: 'pl', 'text-anchor': 'middle', y: 5 }, lab);
    P[id] = { g: g, ring: ring, c: c, x: 0, y: 0, z: 0 }; return P[id];
  }
  Object.keys(ROLE).forEach(function (k) { mkP(k, ROLE[k][0], ROLE[k][1]); });
  for (var i = 1; i <= 6; i++) mkP('O' + i, '#fb923c', '');
  var ballT = el('circle', { r: 10, fill: '#fef9c3', stroke: '#2563eb', 'stroke-width': 3 }, top);
  var camLab;

  camLab = txt(svg, { class: 'sm' }, ''); camLab.style.fill = '#fde68a';
  // ===== mặt cắt =====
  var side = el('g', {}, svg);
  var sGround = el('line', { stroke: '#64748b', 'stroke-width': 4 }, side);
  var sNet = el('rect', { fill: 'rgba(226,232,240,.25)', stroke: '#e2e8f0', 'stroke-width': 2, width: 8 }, side);
  var sAnt = el('rect', { fill: '#ef4444', width: 4 }, side);
  var sNetT = txt(side, { class: 'sm', 'text-anchor': 'middle' }, '');
  var sTitle = txt(side, { class: 't' }, 'Mặt cắt ngang: lưới, độ cao bóng và bật nhảy');
  var trail = el('polyline', { fill: 'none', stroke: 'rgba(254,249,195,.55)', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, side);
  var sPl = {}; Object.keys(P).forEach(function (k) { sPl[k] = el('rect', { width: 12, rx: 5, fill: k[0] === 'O' ? '#fb923c' : ROLE[k][0], opacity: .8 }, side); });
  var ballS = el('circle', { r: 9, fill: '#fef9c3', stroke: '#2563eb', 'stroke-width': 3 }, side);
  var tLab = txt(side, { class: 'sm', opacity: 0 }, ''); tLab.style.fill = '#fde68a';

  // ===== bảng =====
  var panel = el('g', {}, svg), pBg = el('rect', { rx: 18, fill: '#16233a', stroke: '#2a3b5c', 'stroke-width': 2 }, panel);
  var pH = txt(panel, { class: 't' }, 'Bảng điểm và vòng xoay'), pBig = txt(panel, { class: 'big' }, '0 – 0');
  var pL = [0, 1, 2, 3].map(function () { return txt(panel, { class: 'sm' }, ''); });
  var mini = el('g', {}, panel), miniCells = [];
  var MPOS = { 4: [0, 0], 3: [1, 0], 2: [2, 0], 5: [0, 1], 6: [1, 1], 1: [2, 1] };
  for (var q = 1; q <= 6; q++) { var cg = el('g', {}, mini); var r = el('rect', { width: 140, height: 76, rx: 10, fill: '#22324f', stroke: '#3b4f74' }, cg);
    var n = txt(cg, { class: 'sm', x: 10, y: 24 }, 'VT ' + q); var rl = txt(cg, { class: 'pn', x: 10, y: 60 }, ''); miniCells[q] = { g: cg, r: r, rl: rl }; }
  var miniNet = el('line', { stroke: '#f8fafc', 'stroke-width': 5 }, mini), miniLab = txt(mini, { class: 'sm' }, 'lưới');

  var narrow = false;
  function layout() {
    narrow = view.clientWidth < 600; svg.classList.toggle('narrow', narrow);
    var px, py, cw;
    if (narrow) {
      svg.setAttribute('viewBox', '0 0 1000 1640'); view.style.aspectRatio = '1000/1640';
      G.s = 46; G.ox = 86; G.oy = 120; G.gy = 930; G.hs = 64;
      pBg.setAttribute('x', 30); pBg.setAttribute('y', 990); pBg.setAttribute('width', 940); pBg.setAttribute('height', 620);
      px = 60; py = 1050; cw = 284;
    } else {
      svg.setAttribute('viewBox', '0 0 1600 900'); view.style.aspectRatio = '';
      G.s = 46; G.ox = 120; G.oy = 80; G.gy = 860; G.hs = 56;
      pBg.setAttribute('x', 1080); pBg.setAttribute('y', 40); pBg.setAttribute('width', 490); pBg.setAttribute('height', 820);
      px = 1100; py = 92; cw = 146;
    }
    pH.setAttribute('x', px); pH.setAttribute('y', py); pBig.setAttribute('x', px); pBig.setAttribute('y', py + (narrow ? 100 : 82));
    pL.forEach(function (e, i) { e.setAttribute('x', px); e.setAttribute('y', py + (narrow ? 150 : 128) + i * (narrow ? 44 : 34)); });
    var my = py + (narrow ? 340 : 290);
    for (var q = 1; q <= 6; q++) { var m = MPOS[q]; miniCells[q].g.setAttribute('transform', 'translate(' + (px + m[0] * (cw + 8)) + ' ' + (my + m[1] * 84) + ')'); miniCells[q].r.setAttribute('width', cw); }
    miniNet.setAttribute('x1', px); miniNet.setAttribute('x2', px + 3 * cw + 16); miniNet.setAttribute('y1', my - 12); miniNet.setAttribute('y2', my - 12);
    miniLab.setAttribute('x', px + 3 * cw + 24 > (narrow ? 960 : 1560) ? px : px + 3 * cw + 24); miniLab.setAttribute('y', my - 22);
    sTitle.setAttribute('x', G.ox); sTitle.setAttribute('y', narrow ? 640 : 600);
    camLab.setAttribute('x', G.ox); camLab.setAttribute('y', G.oy - 40);
    drawStatic(); panelDraw(); frameDraw();
  }
  function rect(e, x, y, w, h) { e.setAttribute('x', X(x)); e.setAttribute('y', Y(y)); e.setAttribute('width', w * G.s); e.setAttribute('height', h * G.s); }
  function line(e, x1, y1, x2, y2) { e.setAttribute('x1', X(x1)); e.setAttribute('y1', Y(y1)); e.setAttribute('x2', X(x2)); e.setAttribute('y2', Y(y2)); }
  function drawStatic() {
    rect(free, -1.3, -0.6, L + 2.6, W + 1.2); rect(courtR, 0, 0, L, W); rect(zA, NET - A3, 0, A3, W); rect(zB, NET, 0, A3, W);
    line(lA, NET - A3, 0, NET - A3, W); line(lB, NET + A3, 0, NET + A3, W); line(netL, NET, -0.4, NET, W + 0.4);
    ant1.setAttribute('cx', X(NET)); ant1.setAttribute('cy', Y(0)); ant2.setAttribute('cx', X(NET)); ant2.setAttribute('cy', Y(W));
    zLabA.setAttribute('x', X(NET) - 10); zLabA.setAttribute('y', Y(W + 0.45)); zLabA.setAttribute('text-anchor', 'end'); zLabB.setAttribute('x', X(NET) + 10); zLabB.setAttribute('y', Y(W + 0.45)); zLabB.setAttribute('text-anchor', 'start');
    sGround.setAttribute('x1', X(-1)); sGround.setAttribute('x2', X(L + 1)); sGround.setAttribute('y1', G.gy); sGround.setAttribute('y2', G.gy);
    clipR.setAttribute('width', narrow ? 1000 : 1060); clipR.setAttribute('height', Y(W + 0.8));
  }

  // ===== đội hình =====
  var HP = { 1: [2.0, 7.4], 2: [7.4, 7.4], 3: [7.4, 4.5], 4: [7.4, 1.6], 5: [2.0, 1.6], 6: [2.0, 4.5] };
  var OP = { 1: [16.0, 1.6], 2: [10.6, 1.6], 3: [10.6, 4.5], 4: [10.6, 7.4], 5: [16.0, 7.4], 6: [16.0, 4.5] };
  var ST = { rot: ['', 'CH', 'CC1', 'PC1', 'DC', 'CC2', 'PC2'], libero: false, net: 2.24, layer3: false, layerT: false, layerO: false, cam: 'top' };
  function posOf(role) { for (var q = 1; q <= 6; q++) if (ST.rot[q] === role) return q; return 0; }
  function onCourt() { // vai → vị trí, có libero thay phụ công hàng sau
    var m = {}; for (var q = 1; q <= 6; q++) m[ST.rot[q]] = q;
    if (ST.libero) { for (var r in m) if ((r === 'PC1' || r === 'PC2') && [1, 5, 6].indexOf(m[r]) >= 0) { m.LB = m[r]; delete m[r]; } }
    return m;
  }
  function roleAt(q) { var m = onCourt(); for (var r in m) if (m[r] === q) return r; }
  function baseTracks() {
    var t = {}, m = onCourt();
    for (var r in ROLE) t[r] = m[r] ? [[0, HP[m[r]][0], HP[m[r]][1], 0]] : null;
    for (var q = 1; q <= 6; q++) t['O' + q] = [[0, OP[q][0], OP[q][1], 0]];
    return t;
  }
  function mv(tr, id, pts) { tr[id] = tr[id].concat(pts); }

  // ===== kịch bản =====
  function seq(t, arr) { var o = []; arr.forEach(function (s) { o.push({ t0: t, t1: t + s[7], a: [s[0], s[1], s[2]], b: [s[3], s[4], s[5]], pk: s[6] }); t += s[7]; }); return o; }
  function attacker() { var r = roleAt(4); return r === 'CH' ? roleAt(3) : r; }
  function rally(opts) {
    var tr = baseTracks(), pass = roleAt(6), setter = 'CH', hit = opts.hit || attacker();
    if (setter === pass) pass = roleAt(5);
    tr.O1 = [[0, 18.6, 1.6, 0]];
    var b = seq(0.3, [[18.6, 1.6, 2.7, 2.6, 4.4, 0.75, 1.8, 1.25], [2.6, 4.4, 0.75, 8.1, 6.0, 2.7, 2.2, 1.05]].concat(opts.tail || [[8.1, 6.0, 2.7, opts.hx || 8.3, opts.hy || 1.7, 3.2, 1.4, 1.0], [opts.hx || 8.3, opts.hy || 1.7, 3.2, 14.2, 3.2, 0, 0, 0.36]]));
    var tc = 2.6 + 1.0; // lúc đập
    var p6 = tr[pass][0]; mv(tr, pass, [[1.2, 2.6, 4.4, 0]]);
    var sp = tr[setter][0]; mv(tr, setter, [[1.3, sp[1], sp[2], 0], [2.4, 8.1, 6.0, 0], [2.6, 8.1, 6.0, 0.25], [2.8, 8.1, 6.0, 0]]);
    if (opts.hitFrom) { tr[hit] = [[0, opts.hitFrom[0], opts.hitFrom[1], 0]]; }
    var hp = tr[hit][tr[hit].length - 1];
    if (!opts.tail) mv(tr, hit, [[2.2, opts.runX || 5.6, (opts.hy || 1.7) - 0.4, 0], [3.2, (opts.hx || 8.3) - 0.3, opts.hy || 1.7, 0], [3.45, opts.hx || 8.3, opts.hy || 1.7, 0.9], [3.75, (opts.hx || 8.3) + (opts.into || 0), opts.hy || 1.7, 0]]);
    if (!opts.tail) { mv(tr, 'O2', [[2.9, 9.45, 1.5, 0], [3.4, 9.45, 1.5, 0.7], [3.8, 9.45, 1.5, 0]]); mv(tr, 'O3', [[2.9, 9.45, 2.3, 0], [3.4, 9.45, 2.3, 0.7], [3.8, 9.45, 2.3, 0]]); }
    return { b: b, p: tr, tc: tc, hit: hit, pass: pass };
  }
  var SC = {
    bacham: function () { var r = rally({}); r.n = 'Ba chạm: đỡ – chuyền – đập'; r.ev = [[1.55, 'mark', '1 đỡ', 0], [2.6, 'mark', '2 chuyền', 0], [3.6, 'mark', '3 đập', 0], [4.0, 'say', 'Đỡ – chuyền – đập: điểm!', 'good']];
      r.r = 'Đối thủ giao bóng. Người hàng sau <b>đỡ</b> bóng lên cao về phía lưới; <b>chuyền hai</b> chạy lên chuyền bóng ra biên trái; <b>chủ công</b> lấy đà, bật nhảy, <b>đập</b>. Ba chạm, ba người.'; return r; },
    open: function () { var r = SC.bacham(); r.n = 'Pha ghi điểm (minh họa)'; r.ev[3] = [4.0, 'say', '25 – 23! Set thắng (hình vẽ minh họa)', 'good']; r.score = [25, 23];
      r.r = 'Hình vẽ minh họa một pha đỡ – chuyền – đập ghi điểm, <b>không phải pha bóng thật</b> ở Phuket. Set 1 trận Việt Nam – Ba Lan ngày 23/8/2025 kết thúc 25 – 23 cho Việt Nam.'; return r; },
    cham4: function () {
      var r = rally({ tail: [[8.1, 6.0, 2.7, 6.2, 3.4, 1.0, 1.0, 1.0], [6.2, 3.4, 1.0, 4.4, 2.2, 1.0, 1.5, 0.9], [4.4, 2.2, 1.0, 13.5, 4.0, 0, 1.4, 1.2]] });
      var a = roleAt(3) === 'CH' ? roleAt(2) : roleAt(3), c = roleAt(5) === r.pass ? roleAt(1) : roleAt(5);
      mv(r.p, a, [[2.8, 6.2, 3.4, 0]]); mv(r.p, c, [[3.6, 4.4, 2.2, 0]]);
      r.n = 'Chạm lần thứ tư'; r.ev = [[1.55, 'mark', '1', 0], [2.6, 'mark', '2', 0], [3.6, 'mark', '3', 0], [4.5, 'mark', '4!', 1], [4.55, 'say', 'Lỗi bốn chạm: điểm cho đối thủ', 'bad']];
      r.r = 'Chuyền hai chuyền hỏng, đồng đội đệm cứu (chạm 3), rồi thêm một người nữa đưa bóng qua lưới – <b>chạm lần thứ tư</b>. Trọng tài thổi còi ngay, đối thủ được điểm.'; return r; },
    luoi: function () { var r = rally({ into: 0.75 }); r.n = 'Chạm lưới sau cú đập'; r.ev = [[3.55, 'mark', '3 đập', 0], [3.75, 'net', '', 1], [3.8, 'say', 'Lỗi chạm lưới: đập xong lao vào lưới', 'bad']];
      r.r = 'Cú đập đẹp, nhưng đà người đưa chủ công va vào lưới giữa hai ăng-ten khi pha bóng chưa kết thúc. <b>Chạm lưới là lỗi</b>, điểm thuộc về đối thủ – cú đập vô nghĩa.'; return r; },
    hangsau: function () {
      var back = roleAt(1) === 'CH' || roleAt(1) === 'LB' ? roleAt(5) : roleAt(1); if (back === 'LB') back = roleAt(6);
      var r = rally({ hit: back, hx: 7.4, hy: 6.8, runX: 4.6 }); r.n = 'Đập sai từ hàng sau';
      r.ev = [[3.4, 'foul', back, 1], [3.6, 'say', 'Lỗi: người hàng sau giậm nhảy trong vùng 3 m', 'bad']]; r.layer3 = true;
      r.r = 'Người ở <b>hàng sau</b> chạy lên, giậm nhảy <b>trong</b> vạch 3 m và đập bóng khi bóng cao hơn mép lưới. Đó là lỗi tấn công hàng sau. Muốn đập, họ phải giậm nhảy sau vạch 3 m.'; return r; },
    saivitri: function () {
      var tr = baseTracks(), a = roleAt(2), c = roleAt(3);
      tr[a] = [[0, HP[2][0], HP[2][1], 0], [0.8, 7.0, 3.6, 0]]; tr[c] = [[0, HP[3][0], HP[3][1], 0], [0.8, 7.6, 6.2, 0]];
      tr.O1 = [[0, 18.6, 1.6, 0]];
      return { b: seq(0.3, [[18.6, 1.6, 2.7, 18.6, 1.6, 2.7, 0.3, 1.0]]), p: tr, n: 'Đứng sai vị trí khi đỡ giao', overlap: true,
        ev: [[1.3, 'foul', a, 1], [1.3, 'foul', c, 1], [1.35, 'say', 'Còi! Lỗi vị trí của bên đỡ giao', 'bad']],
        r: 'Hai người hàng trên đổi chỗ trước khi đối thủ giao: vị trí 3 đứng bên phải vị trí 2. Bên đỡ giao phải giữ đúng thứ tự <b>lúc bóng được giao</b> – đứng sai là mất điểm. Bật lớp <b>Các cặp phải giữ thứ tự</b> để thấy đường đỏ.' }; },
    tudo: function () {
      var tr = baseTracks(), sv = roleAt(1);
      tr[sv] = [[0, -0.6, 7.4, 0]];
      var free = [[7.8, 6.6], [3.0, 7.6], [7.6, 1.2], [5.6, 4.0], [2.4, 2.0]], k = 0;
      for (var q = 2; q <= 6; q++) { var r0 = roleAt(q); tr[r0] = [[0, HP[q][0], HP[q][1], 0], [0.8, free[k][0], free[k][1], 0]]; k++; }
      return { b: seq(0.3, [[-0.6, 7.4, 2.6, 13.6, 2.4, 0, 2.0, 1.3]]), p: tr, n: 'Bên giao đứng tự do (luật 2025)', overlap: true,
        ev: [[1.6, 'say', 'Không lỗi: từ 2025 bên giao được đứng tự do', 'good']],
        r: 'Đội bạn giao bóng. Các đồng đội đứng sẵn theo đội hình phòng thủ, không theo thứ tự vòng xoay – theo luật FIVB 2025–2028, <b>bên giao không bị bắt lỗi vị trí</b>. Chỉ bên đỡ giao phải đứng đúng.' }; },
    idle: function () { return { b: [], p: baseTracks(), n: '', ev: [], r: '' }; }
  };

  var S = { sc: null, t: 0, spd: 1, cur: 'bacham', last: 0, evDone: {}, trail: [], netBad: 0 };
  function press(attr, val) { tools.querySelectorAll('[' + attr + ']').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute(attr) === String(val) ? 'true' : 'false'); }); }
  function setLayer(k, v) { ST[k] = v; var b = tools.querySelector('[data-layer="' + k + '"]'); if (b) b.setAttribute('aria-pressed', v ? 'true' : 'false'); }
  function play(name) {
    S.cur = name; S.sc = SC[name](); S.t = 0; S.evDone = {}; S.trail = []; S.netBad = 0;
    while (marks.firstChild) marks.removeChild(marks.firstChild);
    for (var k in P) P[k].ring.setAttribute('opacity', 0);
    if (S.sc.layer3) setLayer('layer3', true); if (S.sc.overlap) setLayer('layerO', true);
    if (S.sc.score) { SCR.pts = { H: S.sc.score[0], O: S.sc.score[1] }; SCR.log = 'Set 1: Việt Nam 25 – 23 Ba Lan (23/8/2025).'; panelDraw(); }
    if (S.sc.r) out.innerHTML = '<b>' + S.sc.n + '.</b> ' + S.sc.r;
    press('data-scen', name);
  }
  function posAt(track, t) {
    var a = track[0]; if (t <= a[0]) return a.slice(1);
    for (var i = 1; i < track.length; i++) { var b = track[i]; if (t <= b[0]) { var u = (t - a[0]) / (b[0] - a[0]); u = u * u * (3 - 2 * u); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, (a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * u]; } a = b; }
    return a.slice(1);
  }
  function ballAt(t) {
    var B = S.sc.b; if (!B.length) return null;
    if (t < B[0].t0) return { x: B[0].a[0], y: B[0].a[1], h: B[0].a[2], s: B[0] };
    for (var i = 0; i < B.length; i++) { var s = B[i]; if (t <= s.t1) { var u = (t - s.t0) / (s.t1 - s.t0); return { x: s.a[0] + (s.b[0] - s.a[0]) * u, y: s.a[1] + (s.b[1] - s.a[1]) * u, h: s.a[2] + (s.b[2] - s.a[2]) * u + 4 * s.pk * u * (1 - u), s: s }; } }
    var e = B[B.length - 1]; return { x: e.b[0], y: e.b[1], h: e.b[2], s: e, end: true };
  }
  function addMark(x, y, t, bad) {
    var g = el('g', { transform: 'translate(' + X(x) + ' ' + Y(y) + ')' }, marks);
    el('circle', { r: 14, fill: 'none', stroke: bad ? '#f87171' : '#fde68a', 'stroke-width': 3 }, g);
    var e = txt(g, { class: 'sm', 'text-anchor': 'middle', y: -20 }, t); e.style.fill = bad ? '#fca5a5' : '#fef3c7';
  }
  function overlap() {
    while (ovG.firstChild) ovG.removeChild(ovG.firstChild);
    if (!ST.layerO || !S.sc) return;
    var m = onCourt(), at = {}, freeNow = S.sc.b.length && S.t > S.sc.b[0].t1 && S.cur !== 'saivitri'; for (var r in m) at[m[r]] = P[r];
    function chk(a, b, behind) { var A = at[a], B = at[b]; if (!A || !B) return; var ok = behind ? A.x < B.x : A.y < B.y;
      if (freeNow) { el('line', { x1: X(A.x), y1: Y(A.y), x2: X(B.x), y2: Y(B.y), stroke: 'rgba(148,163,184,.45)', 'stroke-width': 2, 'stroke-dasharray': '3 6' }, ovG); return; }
      el('line', { x1: X(A.x), y1: Y(A.y), x2: X(B.x), y2: Y(B.y), stroke: ok ? '#4ade80' : '#f87171', 'stroke-width': ok ? 3 : 6, 'stroke-dasharray': ok ? '6 6' : '' }, ovG); }
    chk(1, 2, true); chk(6, 3, true); chk(5, 4, true); chk(4, 3); chk(3, 2); chk(5, 6); chk(6, 1);
  }
  function frameDraw() {
    if (!S.sc) return;
    var t = S.t, k;
    for (k in P) {
      var tr = S.sc.p[k];
      if (!tr) { P[k].g.setAttribute('opacity', 0); sPl[k].setAttribute('opacity', 0); continue; }
      var p = posAt(tr, t); P[k].x = p[0]; P[k].y = p[1]; P[k].z = p[2] || 0;
      P[k].g.setAttribute('opacity', 1); P[k].g.setAttribute('transform', 'translate(' + X(p[0]) + ' ' + Y(p[1]) + ') scale(' + (1 + P[k].z * 0.35) + ')');
      sPl[k].setAttribute('opacity', .8); sPl[k].setAttribute('x', X(p[0]) - 6); sPl[k].setAttribute('y', SY(1.8 + P[k].z)); sPl[k].setAttribute('height', 1.8 * G.hs);
    }
    sNet.setAttribute('x', X(NET) - 4); sNet.setAttribute('y', SY(ST.net)); sNet.setAttribute('height', 1.0 * G.hs);
    sNet.setAttribute('stroke', S.netBad ? '#f87171' : '#e2e8f0'); sNet.setAttribute('stroke-width', S.netBad ? 6 : 2);
    sAnt.setAttribute('x', X(NET) - 2); sAnt.setAttribute('y', SY(ST.net + 0.8)); sAnt.setAttribute('height', 0.8 * G.hs);
    sNetT.setAttribute('x', X(NET)); sNetT.setAttribute('y', SY(ST.net + 0.8) - 10); sNetT.textContent = 'lưới ' + (ST.net > 2.3 ? 'nam' : 'nữ') + ' ' + fmt(ST.net) + ' m';
    var b = ballAt(t);
    if (!b) { ballT.setAttribute('opacity', 0); shadow.setAttribute('opacity', 0); ballS.setAttribute('opacity', 0); tLab.setAttribute('opacity', 0); }
    else {
      ballT.setAttribute('opacity', 1); shadow.setAttribute('opacity', 1); ballS.setAttribute('opacity', 1);
      ballT.setAttribute('cx', X(b.x)); ballT.setAttribute('cy', Y(b.y) - b.h * 9); ballT.setAttribute('r', 8 + b.h * 1.6);
      shadow.setAttribute('cx', X(b.x)); shadow.setAttribute('cy', Y(b.y));
      var sy = SY(Math.min(b.h, 5.6)) - 9; ballS.setAttribute('cx', X(b.x)); ballS.setAttribute('cy', sy);
      S.trail.push(X(b.x).toFixed(0) + ',' + sy.toFixed(0)); if (S.trail.length > 110) S.trail.shift(); trail.setAttribute('points', S.trail.join(' '));
      if (ST.layerT && !b.end) { tLab.setAttribute('opacity', 1); tLab.setAttribute('x', X(b.x) + 16); tLab.setAttribute('y', sy - 14); tLab.textContent = 'bóng bay ' + fmt(b.s.t1 - b.s.t0) + ' s'; }
      else tLab.setAttribute('opacity', 0);
    }
    var z = ST.layer3 ? 'rgba(253,230,138,.28)' : 'rgba(253,230,138,0)'; zA.setAttribute('fill', z); zB.setAttribute('fill', z);
    zLabA.setAttribute('opacity', ST.layer3 ? 1 : 0); zLabB.setAttribute('opacity', ST.layer3 ? 1 : 0);
    overlap();
  }
  function events() {
    S.sc.ev.forEach(function (e, i) {
      if (S.evDone[i] || S.t < e[0]) return; S.evDone[i] = true;
      if (e[1] === 'say') verdict(e[2], e[3]);
      else if (e[1] === 'mark') { var b = ballAt(e[0]); if (b) addMark(b.x, b.y, e[2], e[3]); }
      else if (e[1] === 'foul') { var p = P[e[2]]; if (p) { p.ring.setAttribute('opacity', 1); addMark(p.x, p.y, 'lỗi', true); } }
      else if (e[1] === 'net') { S.netBad = 1; netL.setAttribute('stroke', '#f87171'); setTimeout(function () { netL.setAttribute('stroke', '#f8fafc'); }, 1600); }
    });
  }
  function frame(now) {
    var dt = S.last ? Math.min(0.1, (now - S.last) / 1000) : 0; S.last = now;
    if (S.sc) { S.t += dt * S.spd; events(); frameDraw(); }
    requestAnimationFrame(frame);
  }

  // ===== điểm, vòng xoay =====
  var SCR = { pts: { H: 0, O: 0 }, srv: 'O', sets: { H: 0, O: 0 }, over: false, log: 'Set mới. Đối thủ giao trước, đội bạn đỡ giao.' };
  function rotate(anim) {
    var o = ST.rot.slice(); for (var q = 1; q <= 6; q++) ST.rot[q] = o[q === 6 ? 1 : q + 1];
    if (anim) { var tr = baseTracks(), m = onCourt(); // di chuyển từ chỗ cũ sang chỗ mới
      for (var r in tr) { if (r[0] === 'O' || !tr[r]) continue; var old = P[r]; tr[r] = [[0, old.x, old.y, 0], [1.1, HP[m[r]][0], HP[m[r]][1], 0]]; }
      S.cur = 'xoay'; S.sc = { b: [], p: tr, n: '', ev: [], r: '' }; S.t = 0; S.evDone = {}; while (marks.firstChild) marks.removeChild(marks.firstChild); press('data-scen', ''); }
    panelDraw();
  }
  function point(home) {
    if (SCR.over) newSet();
    var w = home ? 'H' : 'O'; SCR.pts[w]++;
    if (SCR.srv !== w) { SCR.srv = w; if (home) { rotate(true); SCR.log = 'Đội bạn thắng khi đỡ giao: +1 điểm, giành quyền giao và xoay một bước.'; } else SCR.log = 'Đối thủ thắng khi đỡ giao: +1 điểm, họ giành quyền giao.'; }
    else SCR.log = (home ? 'Đội bạn' : 'Đối thủ') + ' thắng khi đang giao: +1 điểm, người cũ giao tiếp, không xoay.';
    var a = SCR.pts.H, b = SCR.pts.O;
    if ((a >= 25 || b >= 25) && Math.abs(a - b) >= 2) { SCR.over = true; SCR.sets[w]++; SCR.log = (home ? 'Đội bạn' : 'Đối thủ') + ' thắng set ' + Math.max(a, b) + ' – ' + Math.min(a, b) + '. Bấm tiếp để sang set mới.'; }
    panelDraw();
    if (S.cur !== 'xoay') out.innerHTML = '<b>Tính điểm.</b> ' + SCR.log;
    else out.innerHTML = '<b>Xoay vòng.</b> ' + SCR.log + ' Người từ vị trí 2 lùi về vị trí 1 để giao bóng.';
  }
  function newSet() { SCR.pts = { H: 0, O: 0 }; SCR.srv = 'O'; SCR.over = false; SCR.log = 'Set mới. Đối thủ giao trước, đội bạn đỡ giao.'; panelDraw(); }
  function panelDraw() {
    pBig.textContent = SCR.pts.H + ' – ' + SCR.pts.O;
    pL[0].textContent = 'Đội bạn (xanh) – đối thủ (cam) · set ' + SCR.sets.H + ' – ' + SCR.sets.O;
    pL[1].textContent = 'Đang giao: ' + (SCR.srv === 'H' ? 'đội bạn, người ở vị trí 1' : 'đối thủ');
    var lg = SCR.log, cut = narrow ? 50 : 44, i = lg.lastIndexOf(' ', cut);
    pL[2].textContent = lg.length > cut ? lg.slice(0, i) : lg; pL[3].textContent = lg.length > cut ? lg.slice(i + 1) : '';
    pL[2].style.fill = pL[3].style.fill = '#e2e8f0';
    var m = onCourt();
    for (var q = 1; q <= 6; q++) { var r = null; for (var k in m) if (m[k] === q) r = k;
      miniCells[q].rl.textContent = r ? ROLE[r][1] + ' · ' + ROLE[r][2].split(' ')[0] + (q === 1 ? ' 🏐' : '') : '';
      miniCells[q].r.setAttribute('fill', r === 'LB' ? '#5b4b12' : q === 1 ? '#1e3a5f' : '#22324f'); }
  }
  function setCam(c) {
    ST.cam = c; press('data-cam', c);
    var cx = X(NET), cy = Y(W * 0.62);
    if (c === 'ref') { top.setAttribute('transform', 'translate(' + cx + ' ' + cy + ') scale(1.8) translate(' + (-cx) + ' ' + (-cy) + ')'); topG.setAttribute('clip-path', 'url(#vbClip)'); camLab.textContent = 'Mắt trọng tài thứ hai (cạnh cột lưới) · phóng to ×1,8'; }
    else { top.removeAttribute('transform'); topG.removeAttribute('clip-path'); camLab.textContent = c === 'side' ? '' : 'Nhìn từ trên cao · đội bạn bên trái'; }
    side.setAttribute('transform', c === 'side' ? 'translate(0 ' + (narrow ? -420 : -400) + ')' : '');
    topG.setAttribute('opacity', c === 'side' ? 0.15 : 1);
  }
  function setNet(v) { ST.net = v === 'nam' ? 2.43 : 2.24; press('data-net', v); frameDraw(); }

  tools.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-scen')) play(b.getAttribute('data-scen'));
    else if (b.hasAttribute('data-pt')) { var v = b.getAttribute('data-pt'); if (v === 'new') { newSet(); out.innerHTML = '<b>Set mới.</b> ' + SCR.log; } else point(v === 'h'); }
    else if (b.hasAttribute('data-rot')) { rotate(true); out.innerHTML = '<b>Xoay vòng.</b> Cả đội xoay một bước theo chiều kim đồng hồ: người ở vị trí 2 lùi về vị trí 1 để giao bóng, người ở vị trí 1 sang vị trí 6.'; }
    else if (b.hasAttribute('data-lib')) { ST.libero = !ST.libero; b.setAttribute('aria-pressed', ST.libero ? 'true' : 'false'); panelDraw(); play('idle');
      out.innerHTML = ST.libero ? '<b>Libero vào sân</b> (áo vàng), thay phụ công đang ở hàng sau. Libero không giao bóng, không chắn, không đập khi bóng cao hơn lưới; ra vào không giới hạn.' : '<b>Libero ra sân</b>, phụ công trở lại.'; }
    else if (b.hasAttribute('data-layer')) { var l = b.getAttribute('data-layer'); setLayer(l, !ST[l]); frameDraw(); }
    else if (b.hasAttribute('data-net')) setNet(b.getAttribute('data-net'));
    else if (b.hasAttribute('data-cam')) setCam(b.getAttribute('data-cam'));
    else if (b.hasAttribute('data-spd')) { S.spd = +b.getAttribute('data-spd'); press('data-spd', b.getAttribute('data-spd')); }
    else if (b.hasAttribute('data-act')) play(SC[S.cur] ? S.cur : 'bacham');
  });
  document.addEventListener('guide:cue', function (e) {
    var c = e.detail;
    if (c === 'san') { setCam('top'); setLayer('layer3', true); play('idle'); verdict('Sân 18 × 9 m · vạch tấn công cách lưới 3 m', 'good'); }
    else if (c === 'lop3m') { setLayer('layer3', true); frameDraw(); verdict('Vùng tấn công: 3 m mỗi bên lưới', 'good'); }
    else if (c === 'ngang') { setCam('side'); play('bacham'); }
    else if (c === 'nam' || c === 'nu') { setCam('side'); setNet(c); play('bacham'); }
    else if (c === 'xoay') { setCam('top'); rotate(true); out.innerHTML = '<b>Xoay vòng.</b> Người ở vị trí 2 lùi về vị trí 1 để giao bóng; mọi người dịch một bước theo chiều kim đồng hồ.'; }
    else if (c === 'lopxoay') { setLayer('layerO', true); play('idle'); verdict('Đường xanh: đúng thứ tự · đường đỏ: sai', 'good'); }
    else if (c === 'diem') { newSet(); out.innerHTML = '<b>Tính điểm.</b> Bấm “Đội bạn thắng pha” / “Đối thủ thắng pha”. Để ý: đội bạn chỉ xoay khi thắng pha lúc đang đỡ giao.'; verdict('Bấm các nút “thắng pha” bên dưới', 'good'); }
    else if (c === 'libero') { var bt = tools.querySelector('[data-lib]'); if (!ST.libero && bt) bt.click(); }
    else if (c === 'bacham') { if (ST.cam !== 'top') setCam('top'); setLayer('layerT', true); play('bacham'); }
    else if (SC[c]) { if (ST.cam !== 'top' && c !== 'open') setCam('top'); play(c); }
  });
  layout(); if (window.ResizeObserver) new ResizeObserver(function () { var n = view.clientWidth < 600; if (n !== narrow) { layout(); setCam(ST.cam); } }).observe(view);
  setCam('top'); panelDraw(); play('bacham');
  requestAnimationFrame(frame);
})();
