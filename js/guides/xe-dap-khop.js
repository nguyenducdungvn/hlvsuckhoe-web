/* Xe đạp nhìn ngang có người ngồi (nạp sau nguoi-khop.js, từ 22/12/2026: xe đạp địa hình, BMX).
   var x = XeDapKhop(K, svg, {khung:'#dc2626', ao:'#dc2626', quan:'#1e3a5f', banh:33, truc:54});
   x.dat({x, y: điểm chạm đất giữa hai bánh; r: xoay cả xe lẫn người (độ); s: cỡ; hx, hy: hông so với điểm ấy; l: nghiêng thân; p: góc bàn đạp;
   buong: 1 là buông tay lái; xr, xs: riêng chiếc xe xoay và co bề ngang quanh cổ lái (cú quật xe)}) */
(function () {
  'use strict';
  window.XeDapKhop = function (K, cha, o) {
    o = o || {}; var B = o.banh || 33, T = o.truc || 54, el = K.el, TL = .62, G = el('g', {}, cha), X = el('g', {}, G), i;
    [-T, T].forEach(function (x) { el('circle', { cx: x, cy: -B, r: B - 4, fill: 'none', stroke: '#111827', 'stroke-width': 8 }, X); el('circle', { cx: x, cy: -B, r: 5, fill: '#cbd5e1' }, X); el('path', { d: 'M' + (x - B + 8) + ' ' + -B + 'h' + (2 * B - 16) + 'M' + x + ' ' + (-2 * B + 8) + 'v' + (2 * B - 16), stroke: '#94a3b8', 'stroke-width': 1.5 }, X); });
    el('path', { d: 'M' + -T + ' ' + -B + 'L-4 ' + (-B - 4) + 'L30 ' + (-B - 40) + 'L-18 ' + (-B - 34) + 'zM-18 ' + (-B - 34) + 'L-4 ' + (-B - 4), stroke: o.khung || '#dc2626', 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round' }, X);
    el('path', { d: 'M' + T + ' ' + -B + 'L30 ' + (-B - 46) + 'M34 ' + (-B - 60) + 'L30 ' + (-B - 40) + 'M22 ' + (-B - 62) + 'h22M-30 ' + (-B - 42) + 'h22', stroke: '#e2e8f0', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, X);
    var ban = el('path', { stroke: '#cbd5e1', 'stroke-width': 5, 'stroke-linecap': 'round' }, X), N = NguoiKhop(K, G, { ao: o.ao || '#dc2626', quan: o.quan || '#1e3a5f', mu: 1, tay: o.ao || '#dc2626', da: o.da }), A = { g: G, nguoi: N };
    A.dat = function (p) {
      var hx = p.hx == null ? -20 : p.hx, hy = p.hy == null ? -B - 86 : p.hy, l = p.l == null ? 48 : p.l, a = l * Math.PI / 180, q = (p.p || 0) * Math.PI / 180, dx = 17 * Math.cos(q), dy = 17 * Math.sin(q), sx = hx + 92 * TL * Math.sin(a), sy = hy - 92 * TL * Math.cos(a) + 8 * TL, by = -B - 4;
      ban.setAttribute('d', 'M' + (-4 - dx) + ' ' + (by - dy) + 'L' + (-4 + dx) + ' ' + (by + dy));
      var t = p.buong ? [[-20, -80], [40, -80]] : [[(34 - sx) / TL, (-B - 62 - sy) / TL], [(30 - sx) / TL, (-B - 62 - sy) / TL]];
      N.dat({ x: hx, y: hy, l: l, t1: t[0], t2: t[1], c1: [(-4 + dx - hx) / TL, (by + dy - 5 - hy) / TL], c2: [(-4 - dx - hx) / TL, (by - dy - 5 - hy) / TL], kt: p.buong ? -1 : 1 }); N.g.setAttribute('transform', 'translate(' + hx.toFixed(1) + ' ' + hy.toFixed(1) + ') scale(' + TL + ')');
      X.setAttribute('transform', p.xs == null ? '' : 'translate(30 ' + (-B - 50) + ') rotate(' + (p.xr || 0) + ') scale(' + p.xs.toFixed(3) + ' 1) translate(-30 ' + (B + 50) + ')');
      G.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + (p.r || 0).toFixed(1) + (p.tam ? ' 0 ' + p.tam : '') + ') scale(' + (p.s || 1) + ')'); return A;
    };
    A.hien = function (b) { G.style.display = b ? '' : 'none'; return A; };
    return A.dat({ x: 0, y: 0 });
  };
})();
