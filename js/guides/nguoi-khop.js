/* Người có khớp cho các sân minh họa SVG (nạp sau stage-chung.js, từ 22/12/2026: quyền Anh, taekwondo, judo, bóng rổ…).
   var a = NguoiKhop(K, svg, {ao:'#dc2626', quan:'#fff', dai:'#111', gang:'#dc2626', mu:1, sooc: màu quần ngắn, tl:1});
   a.dat(tư thế); tư thế = {x, y: hông trên sân; r: xoay cả người (độ, theo chiều kim đồng hồ); g: 1 nhìn sang phải, -1 nhìn sang trái;
   l: nghiêng thân (độ, dương là đổ tới trước); t1, t2: bàn tay so với vai; c1, c2: bàn chân so với hông; kt, kc: chiều gập khuỷu, gối}
   Số đo khi nhìn sang phải, y hướng xuống. NguoiKhop.tron(a, b, u) pha hai tư thế; NguoiKhop.dien([[t, tư thế], …], t) lấy tư thế ở giây t. */
(function () {
  'use strict';
  var DUI = 78, CANG = 78, THAN = 92, TAY = 50, CT = 48;
  var GOC = { x: 0, y: 0, r: 0, g: 1, l: 0, t1: [30, 60], t2: [-12, 66], c1: [26, 150], c2: [-26, 150], kt: 1, kc: -1 };
  function ik(ax, ay, bx, by, a, b, s) {
    var dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .01, m = Math.min(a + b - .5, Math.max(Math.abs(a - b) + 1, d)), g = Math.atan2(dy, dx), c = Math.acos((a * a + m * m - b * b) / (2 * a * m));
    return [ax + a * Math.cos(g + s * c), ay + a * Math.sin(g + s * c), ax + m * Math.cos(g), ay + m * Math.sin(g)];
  }
  function du(p) { var q = {}; for (var k in GOC) q[k] = p && p[k] != null ? p[k] : GOC[k]; return q; }
  function pha(a, b, u) { return Array.isArray(a) ? a.map(function (v, i) { return v + (b[i] - v) * u; }) : a + (b - a) * u; }
  window.NguoiKhop = function (K, cha, o) {
    o = o || {}; var G = K.el('g', {}, cha), L = {}, da = o.da || '#f2c9a0', ao = o.ao || '#dc2626', quan = o.quan || ao;
    function duong(n, c, w) { L[n] = K.el('path', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, G); }
    duong('tay2', o.tay || da, 15); if (o.gang) L.g2 = K.el('circle', { r: 17, fill: o.gang, opacity: .85 }, G);
    duong('chan2', quan, 21); duong('ban2', o.giay || da, 13); duong('than', ao, 42); if (o.dai) duong('dai', o.dai, 9);
    duong('chan1', quan, 22); duong('ban1', o.giay || da, 14); if (o.sooc) { duong('sooc2', o.sooc, 30); duong('sooc1', o.sooc, 32); }
    L.dau = K.el('circle', { r: 22, fill: da, stroke: '#0f1a2c', 'stroke-width': 1.5 }, G); L.toc = K.el('path', { fill: o.mu ? ao : '#1f2937' }, G);
    duong('tay1', o.tay || da, 16); if (o.gang) L.g1 = K.el('circle', { r: 18, fill: o.gang, stroke: '#0f1a2c', 'stroke-width': 1.5 }, G);
    var A = { g: G, tt: du() };
    A.dat = function (p) {
      p = A.tt = du(p); var s = o.tl || 1, gx = Math.abs(p.g) < .3 ? (p.g < 0 ? -.3 : .3) : p.g, a = p.l * Math.PI / 180, vx = THAN * Math.sin(a), vy = -THAN * Math.cos(a), hx = vx + 34 * Math.sin(a * .7) + 3, hy = vy - 36 * Math.cos(a * .7);
      function f(v) { return v.toFixed(1); }
      function chi(n, ax, ay, to, l1, l2, si) { var q = ik(ax, ay, ax + to[0], ay + to[1], l1, l2, si); L[n].setAttribute('d', 'M' + f(ax) + ' ' + f(ay) + 'L' + f(q[0]) + ' ' + f(q[1]) + 'L' + f(q[2]) + ' ' + f(q[3])); return q; }
      function ban(n, q) { var c = Math.atan2(q[3] - q[1], q[2] - q[0]) - 1.35; L[n].setAttribute('d', 'M' + f(q[2]) + ' ' + f(q[3]) + 'l' + f(20 * Math.cos(c)) + ' ' + f(20 * Math.sin(c))); }
      var k1 = chi('chan1', 3, 0, p.c1, DUI, CANG, p.kc), k2 = chi('chan2', -3, 0, p.c2, DUI, CANG, p.kc); ban('ban1', k1); ban('ban2', k2);
      if (o.sooc) [1, 2].forEach(function (i) { var m = (i === 1 ? k1 : k2), a = i === 1 ? 3 : -3; L['sooc' + i].setAttribute('d', 'M' + a + ' 0L' + f(a + (m[0] - a) * .62) + ' ' + f(m[1] * .62)); });
      L.than.setAttribute('d', 'M0 -4L' + f(vx * .9) + ' ' + f(vy * .9)); if (L.dai) L.dai.setAttribute('d', 'M' + f(-20 + vx * .12) + ' ' + f(vy * .12) + 'h40');
      var h1 = chi('tay1', vx, vy + 8, p.t1, TAY, CT, p.kt), h2 = chi('tay2', vx, vy + 8, p.t2, TAY, CT, p.kt);
      if (o.gang) { K.set(L.g1, { cx: f(h1[2]), cy: f(h1[3]) }); K.set(L.g2, { cx: f(h2[2]), cy: f(h2[3]) }); }
      K.set(L.dau, { cx: f(hx), cy: f(hy) }); L.toc.setAttribute('d', 'M' + f(hx + 14) + ' ' + f(hy - 17) + 'A22 22 0 1 0 ' + f(hx - 16) + ' ' + f(hy + 15) + 'Q' + f(hx - 8) + ' ' + f(hy - 6) + ' ' + f(hx + 14) + ' ' + f(hy - 17) + 'z');
      G.setAttribute('transform', 'translate(' + f(p.x) + ' ' + f(p.y) + ') rotate(' + f(p.r) + ') scale(' + (gx * s).toFixed(3) + ' ' + s + ')');
      function ra(x, y) { x *= gx * s; y *= s; var b = p.r * Math.PI / 180; return [p.x + x * Math.cos(b) - y * Math.sin(b), p.y + x * Math.sin(b) + y * Math.cos(b)]; }
      A.tay = ra(h1[2], h1[3]); A.dau = ra(hx, hy); A.nguc = ra(vx * .7, vy * .7); return A;
    };
    A.hien = function (b) { G.style.display = b ? '' : 'none'; return A; };
    return A.dat();
  };
  NguoiKhop.tron = function (a, b, u) { a = du(a); b = du(b); var q = {}; for (var k in GOC) q[k] = k === 'kt' || k === 'kc' ? (u < .5 ? a[k] : b[k]) : pha(a[k], b[k], u); return q; };
  NguoiKhop.dien = function (M, t) { if (t <= M[0][0]) return du(M[0][1]); for (var i = 1; i < M.length; i++) if (t <= M[i][0]) { var u = (t - M[i - 1][0]) / Math.max(1e-6, M[i][0] - M[i - 1][0]); return NguoiKhop.tron(M[i - 1][1], M[i][1], u * u * (3 - 2 * u)); } return du(M[M.length - 1][1]); };
  /* them(tư thế gốc, phần đổi) → tư thế mới */
  NguoiKhop.them = function (a, b) { var q = du(a); for (var k in b) q[k] = b[k]; return q; };
})();
