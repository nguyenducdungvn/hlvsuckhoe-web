/* Khung ba ô cho hình minh họa (nạp sau stage-chung.js): cảnh ở trên, ba điều cần nhớ ở dưới trái, một con số ở dưới phải.
   Vẽ xong các cảnh rồi mới gọi var B = KhungBaO(K, ['data-a', …], {tên cảnh: nhóm SVG}).
   B.don(nút, cảnh): dừng phim, bấm nút, hiện đúng cảnh · B.ten(a, b): hai dòng chữ trên hình · B.so(a, b, c, tỉ lệ, đỏ?) · B.kiem(tên, [[chữ, đúng?], …])
   B.chu([[giây, chữ], …], t): lấy chữ ở giây t · KhungBaO.moc(K, nhóm): dòng thời gian, mỗi mốc một tấm. */
(function () {
  'use strict';
  window.KhungBaO = function (K, nut, canh) {
    var el = K.el, svg = K.svg, B = {};
    function t(x, y, c, s) { var a = { class: c, x: x, y: y }; if (s) a.style = s; return K.txt(svg, a, ''); }
    el('rect', { x: 14, y: 6, width: 630, height: 98, rx: 14, fill: '#0f1a2c', opacity: .82 }, svg);
    var T0 = t(30, 42, 'sk-t'), T1 = t(30, 86, 'sk-t sk-y');
    el('rect', { y: 550, width: 1060, height: 350, fill: '#0f1a2c' }, svg); el('rect', { x: 1060, y: -90, width: 540, height: 990, fill: '#0f1a2c' }, svg);
    var tL = t(30, 594, 'sk-t'), D = [0, 1, 2].map(function (j) {
      el('rect', { x: 30, y: 616 + j * 88, width: 490, height: 72, rx: 14, fill: '#1e2b45' }, svg);
      return { d: el('circle', { cx: 66, cy: 652 + j * 88, r: 14 }, svg), t: t(96, 662 + j * 88, 'sk-t') };
    });
    var a = t(560, 594, 'sk-t'), b = t(560, 706, 'sk-t sk-y', 'font-size:88px'), c = t(560, 776, 'sk-t');
    el('rect', { x: 560, y: 806, width: 460, height: 44, rx: 8, fill: '#26334d' }, svg); var th = el('rect', { x: 560, y: 806, height: 44, rx: 8 }, svg);
    B.ten = function (x, y) { if (x != null) T0.textContent = x; if (y != null) T1.textContent = y; };
    B.so = function (x, y, z, w, do_) { a.textContent = x; b.textContent = y; c.textContent = z; K.set(th, { width: Math.max(4, 460 * Math.max(0, Math.min(1, w))).toFixed(1), fill: do_ ? '#f87171' : '#34d399' }); };
    B.kiem = function (ten, L) { tL.textContent = ten; L.forEach(function (x, j) { D[j].t.textContent = x[0]; D[j].d.setAttribute('fill', x[1] ? '#34d399' : '#f87171'); }); };
    B.don = function (k, c) { K.stop(); K.quiet(); nut.forEach(function (n) { K.press(n, k); }); for (var i in canh) canh[i].style.display = i === c ? '' : 'none'; };
    B.chu = function (L, t) { var s = ''; L.forEach(function (x) { if (t >= x[0]) s = x[1]; }); return s; };
    return B;
  };
  /* dòng thời gian: L = [{nam, a, b, ve: fn(nhóm)}]; hình của mỗi mốc vẽ trong khung 440 × 300, gốc ở giữa */
  KhungBaO.moc = function (K, G, L) {
    K.el('rect', { y: -90, width: 1060, height: 640, fill: '#14243f' }, G);
    var P = L.map(function (m) {
      var g = K.el('g', {}, G), h = K.el('g', { transform: 'translate(800 270)' }, g); K.el('rect', { x: -220, y: -150, width: 440, height: 300, rx: 18, fill: '#1e3358' }, h); m.ve(h);
      K.txt(g, { class: 'sk-t sk-y', x: 40, y: 262, style: 'font-size:128px' }, m.nam); K.txt(g, { class: 'sk-t', x: 40, y: 330 }, m.a); K.txt(g, { class: 'sk-t', x: 40, y: 376 }, m.b || ''); return g;
    }), C = L.map(function (m, i) { return K.el('circle', { cx: 60 + i * 940 / (L.length - 1), cy: 490, r: 12 }, G); });
    K.el('path', { d: 'M60 490H1000', stroke: '#475a80', 'stroke-width': 4 }, G); C.forEach(function (c) { G.appendChild(c); });
    return function (i) { P.forEach(function (g, j) { g.style.display = j === i ? '' : 'none'; }); C.forEach(function (c, j) { K.set(c, { fill: j <= i ? '#fde68a' : '#475a80', r: j === i ? 17 : 11 }); }); };
  };
})();
