/* Phần dùng chung cho tám bài ném – đẩy – nhảy (bản 3.6.0, 22/12/2026). Nạp sau stage-chung.js.
   var D = DienKinh(K):
   - D.nguoi(cha, tỉ lệ px/m, màu áo) → hình người khớp nối; .ve(x, y, thế) đặt hông tại (x, y); .dat(x, ySàn, thế) đặt chân chạm sàn; .m giữ tọa độ các khớp (px).
     thế = {t: thân nghiêng, h: đầu, q: xoay cả người quanh hông, a, b: tay [vai, khuỷu], l, r: chân [hông, gối], x: cos góc xoay quanh trục đứng (1 = mặt sang phải, −1 = quay lưng)} – độ; 0 = buông thẳng xuống, dương = ra trước (sang phải).
   - D.kf([[t, thế], …], t) nội suy giữa các thế; D.chay(pha, sải) thế chạy; D.bay({...}) đường bay có lực cản, lực nâng, gió; D.noi(bảng, x) nội suy tuyến tính. */
window.DienKinh = function (K) {
  'use strict';
  var el = K.el, R = Math.PI / 180, D = {}, DA = '#f2c9a0', DA2 = '#d9a877', QU = '#1d4e9e', QU2 = '#173c79';
  var L = { than: .56, dau: .115, co: .2, tay: .31, cang: .31, dui: .46, ong: .47, ban: .2 };
  D.noi = function (P, x) { if (x <= P[0][0]) return P[0][1]; for (var i = 1; i < P.length; i++) if (x <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return P[P.length - 1][1]; };
  function mix(a, b, u) { return a + (b - a) * u; }
  D.tron = function (A, B, u) { var o = {}; ['t', 'h', 'q'].forEach(function (k) { o[k] = mix(A[k] || 0, B[k] || 0, u); }); ['a', 'b', 'l', 'r'].forEach(function (k) { var x = A[k] || [0, 0], y = B[k] || [0, 0]; o[k] = [mix(x[0], y[0], u), mix(x[1], y[1], u)]; }); return o; };
  D.kf = function (F, t) { if (t <= F[0][0]) return F[0][1]; for (var i = 1; i < F.length; i++) if (t <= F[i][0]) { var u = (t - F[i - 1][0]) / (F[i][0] - F[i - 1][0]); return D.tron(F[i - 1][1], F[i][1], u * u * (3 - 2 * u)); } return F[F.length - 1][1]; };
  D.chay = function (f, s) { var a = Math.sin(f * 2 * Math.PI), c = Math.cos(f * 2 * Math.PI); s = s || 1; return { t: 8, a: [-42 * a * s, 85], b: [42 * a * s, 85], l: [14 + 44 * a * s, 28 + 62 * Math.max(0, c)], r: [14 - 44 * a * s, 28 + 62 * Math.max(0, -c)] }; };
  D.nguoi = function (p, S, ao) {
    var g = el('g', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, p), o = { g: g, m: {}, S: S };
    function chi(c, w) { return el('path', { stroke: c, 'stroke-width': w * S }, g); }
    var tayB = chi(DA2, .085), chanR = chi(QU2, .13), giayR = chi('#cbd5e1', .085), chanL = chi(QU, .14), giayL = chi('#f8fafc', .09), than = chi(ao || '#c8502a', .235), dau = el('circle', { r: L.dau * S, fill: DA }, g), tayA = chi(DA, .09);
    function P(a) { return a.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(''); }
    o.tinh = function (x, y, z) {
      var q = (z.q || 0) * R, xo = z.x == null ? 1 : z.x, cq = Math.cos(q), sq = Math.sin(q), m = {};
      function T(dx, dy) { dx *= xo; return [x + (dx * cq - dy * sq) * S, y + (dx * sq + dy * cq) * S]; }
      function dx(a, l) { return [Math.sin(a * R) * l, Math.cos(a * R) * l]; }
      var t = (z.t || 0) * R, vx = Math.sin(t) * L.than, vy = -Math.cos(t) * L.than, hd = t + (z.h || 0) * R;
      m.hong = T(0, 0); m.vai = T(vx, vy); m.dau = T(vx + Math.sin(hd) * L.co, vy - Math.cos(hd) * L.co);
      [['a', 'khA', 'tayA'], ['b', 'khB', 'tayB']].forEach(function (k) { var A = z[k[0]] || [0, 0], e = dx(A[0], L.tay), f = dx(A[0] + A[1], L.cang); m[k[1]] = T(vx + e[0], vy + e[1]); m[k[2]] = T(vx + e[0] + f[0], vy + e[1] + f[1]); });
      [['l', 'goiL', 'chanL', 'muiL'], ['r', 'goiR', 'chanR', 'muiR']].forEach(function (k) { var A = z[k[0]] || [0, 0], e = dx(A[0], L.dui), s = A[0] - A[1], f = dx(s, L.ong), c = dx(s + 82, L.ban); m[k[1]] = T(e[0], e[1]); m[k[2]] = T(e[0] + f[0], e[1] + f[1]); m[k[3]] = T(e[0] + f[0] + c[0], e[1] + f[1] + c[1]); });
      return m;
    };
    o.ve = function (x, y, z) { var m = o.m = o.tinh(x, y, z); than.setAttribute('d', P([m.hong, m.vai])); dau.setAttribute('cx', m.dau[0]); dau.setAttribute('cy', m.dau[1]); tayA.setAttribute('d', P([m.vai, m.khA, m.tayA])); tayB.setAttribute('d', P([m.vai, m.khB, m.tayB])); chanL.setAttribute('d', P([m.hong, m.goiL, m.chanL])); chanR.setAttribute('d', P([m.hong, m.goiR, m.chanR])); giayL.setAttribute('d', P([m.chanL, m.muiL])); giayR.setAttribute('d', P([m.chanR, m.muiR])); return m; };
    o.dat = function (x, y, z) { var m = o.tinh(x, 0, z), d = Math.max(m.chanL[1], m.muiL[1], m.chanR[1], m.muiR[1]) + .045 * S; return o.ve(x, y - d, z); };
    // treo người sao cho bàn tay gần nằm đúng điểm H; đặt trọng tâm vào điểm C (khối lượng từng phần làm tròn theo bảng nhân trắc)
    o.treo = function (H, z) { var m = o.tinh(0, 0, z); return o.ve(H[0] - m.tayA[0], H[1] - m.tayA[1], z); };
    o.tam = function (m) { var x = 0, y = 0, P = [[m.dau, .08], [m.hong, .27], [m.vai, .23], [m.khA, .025], [m.khB, .025], [m.tayA, .025], [m.tayB, .025], [m.goiL, .1], [m.goiR, .1], [m.chanL, .06], [m.chanR, .06]]; P.forEach(function (q) { x += q[0][0] * q[1]; y += q[0][1] * q[1]; }); return [x, y]; };
    o.datTam = function (C, z) { var c = o.tam(o.tinh(0, 0, z)); return o.ve(C[0] - c[0], C[1] - c[1], z); };
    o.hien = function (b) { g.style.display = b ? '' : 'none'; };
    return o;
  };
  // đường bay: v (m/s), goc (độ), h (m), m (kg), A (m²), cd, cl: hàm theo góc tới (độ) hoặc số, the: hàm (t, góc bay) → góc nghiêng vật (độ), gio (m/s, dương = xuôi)
  D.bay = function (o) {
    var t = 0, x = 0, y = o.h, vx = o.v * Math.cos(o.goc * R), vy = o.v * Math.sin(o.goc * R), P = [[0, 0, y, o.goc]], dt = .01, w = o.gio || 0, k = .5 * 1.2 * (o.A || 0) / (o.m || 1), day = o.day || 0;
    while (t < 12) { var rx = vx - w, V = Math.hypot(rx, vy), gb = Math.atan2(vy, rx) / R, th = o.the ? o.the(t, Math.atan2(vy, vx) / R) : gb, al = th - gb, cd = typeof o.cd === 'function' ? o.cd(al) : o.cd || 0, cl = o.cl ? o.cl(al) : 0;
      var ax = k * V * (-cd * rx - cl * vy), ay = k * V * (-cd * vy + cl * rx) - 9.81, y0 = y, x0 = x; vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; t += dt;
      if (y <= day) { var u = (y0 - day) / (y0 - y); x = x0 + (x - x0) * u; P.push([t, x, day, th]); break; } P.push([t, x, y, th]); }
    return { P: P, xa: x, T: t, cao: Math.max.apply(null, P.map(function (p) { return p[2]; })) };
  };
  D.tai = function (B, t) { var P = B.P, i = Math.min(P.length - 1, Math.max(0, t / .01)), j = Math.floor(i), n = Math.min(P.length - 1, j + 1), u = i - j; return [0, 1, 2, 3].map(function (k) { return P[j][k] + (P[n][k] - P[j][k]) * u; }); };
  D.duong = function (B, X, Y, t) { var s = '', n = B.P.length; for (var i = 0; i < n; i += 4) { if (t != null && B.P[i][0] > t) break; s += (s ? 'L' : 'M') + X(B.P[i][1]).toFixed(1) + ' ' + Y(B.P[i][2]).toFixed(1); } if (t == null || t >= B.T) s += 'L' + X(B.xa).toFixed(1) + ' ' + Y(B.P[n - 1][2]).toFixed(1); return s; };
  // thước mét dưới mặt đất
  D.thuoc = function (p, X, y, a, b, buoc, don) { for (var i = a; i <= b + 1e-6; i += buoc) { el('path', { d: 'M' + X(i) + ' ' + y + 'v14', stroke: '#fff', 'stroke-width': 3, opacity: .8 }, p); K.txt(p, { class: 'sk-s', x: X(i), y: y + 42, 'text-anchor': 'middle', style: 'fill:#fff' }, i + (don && i + buoc > b + 1e-6 ? ' ' + don : '')); } };
  D.nen = function (p, y, c) { el('rect', { y: -90, width: 1060, height: 990, fill: '#17243d' }, p); el('rect', { y: y, width: 1060, height: 900 - y, fill: c || '#2f6f4a' }, p); };
  D.che = function () { el('rect', { x: 1060, y: -90, width: 540, height: 990, fill: '#0f1a2c' }, K.svg); };
  D.chu = function (p, x, y, s, o) { o = o || {}; return K.txt(p, { class: o.c || 'sk-t', x: x, y: y, 'text-anchor': o.a || 'start', style: (o.m ? 'fill:' + o.m + ';' : '') + (o.s ? 'font-size:' + o.s + 'px;' : '') + (o.v ? 'paint-order:stroke;stroke:#14301f;stroke-width:6px;' : '') }, s); };
  // thước phóng to để so thành tích sát nhau: M = [[nhãn, mét, màu], …], hiện lần lượt
  D.soke = function (tua, a, b, buoc, M, ghi, xong) {
    var G = el('g', {}, K.svg), n = M.length, cao = 610 / n, X = function (m) { return 60 + (m - a) / (b - a) * 936; }, i, so = buoc < .1 ? 2 : buoc < 1 ? 1 : 0; D.nen(G, 900); el('rect', { y: 120, width: 1060, height: 610, fill: '#2f6f4a' }, G); D.chu(G, 26, 52, tua);
    for (i = 0; i <= Math.round((b - a) / buoc); i++) { el('path', { d: 'M' + X(a + i * buoc) + ' 120V730', stroke: '#fff', 'stroke-width': 2, opacity: .3 }, G); if (i % 2 === 0) D.chu(G, X(a + i * buoc), 772, K.fmt(a + i * buoc, so), { c: 'sk-s', a: 'middle' }); }
    var N = M.map(function (d, i) { var g = el('g', { opacity: 0 }, G), x = X(d[1]), y = 120 + cao * (i + .5), t = x < 480; el('path', { d: 'M' + x + ' 120V730', stroke: d[2], 'stroke-width': 3, 'stroke-dasharray': '8 8', opacity: .8 }, g); el('circle', { cx: x, cy: y, r: 14, fill: d[2], stroke: '#0f172a', 'stroke-width': 3 }, g); D.chu(g, x + (t ? 26 : -26), y + 9, d[0] + ' · ' + K.fmt(d[1], 2), { a: t ? 'start' : 'end', m: d[2], v: 1 }); return g; });
    D.chu(G, 26, 846, ghi, { c: 'sk-s' }); K.movie({ T: n * .8 + .6, tick: function (t) { N.forEach(function (g, i) { g.setAttribute('opacity', Math.max(0, Math.min(1, t * 1.25 - i))); }); }, done: xong }); return G;
  };
  // vòng ném nhìn từ trên: bán kính r (m), tỉ lệ s; trả hàm đổi mét → px; hướng ném sang phải
  D.vong = function (p, cx, cy, r, s, dai) { var a = 17.46 * R, l = dai || 400; el('path', { d: 'M' + cx + ' ' + cy + 'L' + (cx + l * Math.cos(a)) + ' ' + (cy - l * Math.sin(a)) + 'L' + (cx + l * Math.cos(a)) + ' ' + (cy + l * Math.sin(a)) + 'z', fill: '#3a7d55', stroke: '#fff', 'stroke-width': 3 }, p); el('circle', { cx: cx, cy: cy, r: r * s, fill: '#8a94a6', stroke: '#fff', 'stroke-width': 5 }, p); el('path', { d: 'M' + (cx) + ' ' + (cy - r * s - 34) + 'V' + (cy - r * s) + 'M' + cx + ' ' + (cy + r * s) + 'v34', stroke: '#fff', 'stroke-width': 5 }, p); return function (x, y) { return [cx + x * s, cy + y * s]; }; };
  return D;
};
