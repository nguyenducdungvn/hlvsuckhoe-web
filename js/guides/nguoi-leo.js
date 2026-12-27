/* Người leo nhìn từ phía sau (nạp sau stage-chung.js): tay chân đặt đúng vào tọa độ mấu trên tường, thân tự tìm chỗ.
   var N = NguoiLeo(K, nhóm, {ao, quan, da, giay}); N.dat({T, P, CT, CP: [x, y] tay trái, tay phải, chân trái, chân phải; x, y: hông (bỏ trống thì tự tính); n: nghiêng})
   N.chuoi(đầu, [[giây, 'T', [x, y]], …], dài) → hàm(t): mỗi lần dời một tay hay một chân. NguoiLeo.mau(K, nhóm, x, y, r, màu, kiểu): vẽ mấu. */
(function () {
  'use strict';
  function ik(a, b, l1, l2, s) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || .01, m = Math.min(l1 + l2 - .5, Math.max(8, d)), g = Math.atan2(dy, dx), c = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + m * m - l2 * l2) / (2 * l1 * m)))); return [a[0] + l1 * Math.cos(g + s * c), a[1] + l1 * Math.sin(g + s * c), a[0] + m * Math.cos(g), a[1] + m * Math.sin(g)]; }
  window.NguoiLeo = function (K, cha, o) {
    var G = K.el('g', {}, cha), da = o.da || '#e9b98c', L = {}, A = { g: G };
    function d(n, c, w) { L[n] = K.el('path', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, G); }
    ['CT', 'CP'].forEach(function (n) { d(n, o.quan || '#1f2937', 21); d(n + 'b', o.giay || '#f43f5e', 15); }); ['T', 'P'].forEach(function (n) { d(n, da, 14); d(n + 'b', '#f8fafc', 9); });
    d('hong', o.quan || '#1f2937', 30); L.than = K.el('path', { fill: o.ao || '#0ea5e9', stroke: o.ao || '#0ea5e9', 'stroke-width': 10, 'stroke-linejoin': 'round' }, G); L.co = K.el('path', { stroke: da, 'stroke-width': 14 }, G); L.dau = K.el('circle', { r: 19, fill: '#1f2937' }, G);
    A.dat = function (p) {
      var x = p.x, y = p.y, f = (p.CT[1] + p.CP[1]) / 2, h = Math.min(p.T[1], p.P[1]);
      if (x == null) x = (p.CT[0] + p.CP[0]) * .3 + (p.T[0] + p.P[0]) * .2; if (y == null) y = Math.min(f - 66, h + 132);
      var a = (p.n || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); function q(u, v) { return [x + u * c - v * s, y + u * s + v * c]; } function m(z) { return z[0].toFixed(1) + ' ' + z[1].toFixed(1); }
      [['T', q(-22, -62), 42, 42, -1], ['P', q(22, -62), 42, 42, 1], ['CT', q(-11, 6), 54, 54, 1], ['CP', q(11, 6), 54, 54, -1]].forEach(function (b) { var k = ik(b[1], p[b[0]], b[2], b[3], b[4]), e = [k[2], k[3]]; L[b[0]].setAttribute('d', 'M' + m(b[1]) + 'L' + m([k[0], k[1]]) + 'L' + m(e)); L[b[0] + 'b'].setAttribute('d', b[2] > 50 ? 'M' + m(e) + 'l0 -8' : 'M' + m(e) + 'l0 .1'); });
      L.hong.setAttribute('d', 'M' + m(q(-6, 0)) + 'L' + m(q(6, 0))); L.than.setAttribute('d', 'M' + m(q(-22, -62)) + 'L' + m(q(22, -62)) + 'L' + m(q(13, -6)) + 'L' + m(q(-13, -6)) + 'z'); var g = q(0, -92); L.co.setAttribute('d', 'M' + m(q(0, -66)) + 'L' + m(g)); K.set(L.dau, { cx: g[0].toFixed(1), cy: g[1].toFixed(1) }); A.tam = [x, y - 20]; return A;
    };
    A.chuoi = function (dau, M, dai) { dai = dai || .6; return function (t) { var p = {}, k, dong = null; for (k in dau) p[k] = dau[k]; M.forEach(function (m) { if (t <= m[0]) return; var u = Math.min(1, (t - m[0]) / dai), v = u * u * (3 - 2 * u), a = p[m[1]], b = m[2]; if (u < 1) dong = m[1]; p[m[1]] = [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; }); A.dat(p); return { p: p, dong: dong }; }; };
    return A;
  };
  NguoiLeo.mau = function (K, p, x, y, r, c, kieu) {
    var g = K.el('g', { transform: 'translate(' + x + ' ' + y + ')' }, p), D = { quai: 'M-1.1 -.2Q-.9 -.8 0 -.7T1.1 -.2Q1 .7 0 .8T-1.1 -.2z', be: 'M-.9 -.25H.9L.7 .3H-.7z', doc: 'M-1.2 .3A1.2 1 0 0 1 1.2 .3Q0 .75 -1.2 .3z', kep: 'M-.4 -1.2Q.1 -1.4 .4 -1.1L.5 1.1Q0 1.4 -.5 1.1z', lo: 'M-1 0A1 .9 0 1 1 1 0A1 .9 0 1 1 -1 0z', da: 'M-1 .1L-.5 -.7L.5 -.8L1 -.1L.6 .7L-.6 .8z' }[kieu || 'quai'];
    K.el('path', { d: D.replace(/-?\d*\.?\d+/g, function (n) { return (+n * r).toFixed(1); }).replace(/A([\d.]+) ([\d.]+) [\d.]+ ([\d.]+) ([\d.]+)/g, function (_, a, b, f, s) { return 'A' + a + ' ' + b + ' 0 ' + (+f ? 1 : 0) + ' ' + (+s ? 1 : 0); }), fill: c, stroke: '#0f1a2c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
    if (kieu === 'lo') K.el('ellipse', { rx: r * .45, ry: r * .38, fill: '#0f1a2c' }, g); else if (kieu !== 'da') K.el('circle', { cy: r * .05, r: 3.4, fill: '#0f1a2c' }, g); return g;
  };
})();
