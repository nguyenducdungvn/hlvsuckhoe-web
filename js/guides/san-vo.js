/* Sân võ dùng chung (22/12/2026): hai người khớp nối đối mặt, nạp sau stage-chung.js và nguoi-khop.js.
   var V = SanVo(K, {a: {…màu người bên trái}, b: {…màu người bên phải}, nen, san});
   Tư thế viết theo khung "người ra đòn ở bên trái, nhìn sang phải": x là vị trí hông trên hình, y là độ hạ hông so với lúc đứng (dương là thấp hơn).
   V.dien({T, a: [[giây, tư thế]…], b: […], lat: true nếu người bên phải ra đòn, no: [[giây, 'a'|'b', 'dau'|'nguc']…], chu: [[giây, chữ]…], tick, done}).
   V.DON là các đòn dựng sẵn; V.don('dathan', {…}) diễn một đòn. Hình chiếm y từ −90 tới 550, phần dưới để bài tự vẽ. */
window.SanVo = function (K, o) {
  'use strict';
  var el = K.el, svg = K.svg, T = NguoiKhop.them, TL = 1.35, DAT = 500, HY = DAT - 150 * TL, V = { DAT: DAT, HY: HY, TL: TL };
  function mau(c) { var q = { tl: TL }; for (var k in c) q[k] = c[k]; return q; }
  el('rect', { y: -90, width: 1060, height: 640, fill: o.nen || '#1b2b48' }, svg); el('rect', { y: DAT, width: 1060, height: 50, fill: o.san || '#b91c1c' }, svg);
  V.nen = el('g', {}, svg); V.sau = el('g', {}, svg);
  V.B = NguoiKhop(K, svg, mau(o.b)); V.A = NguoiKhop(K, svg, mau(o.a)); V.truoc = el('g', {}, svg);
  var no = el('path', { d: 'M0 -40L9 -13L36 -20L16 0L36 20L9 13L0 40L-9 13L-36 20L-16 0L-36 -20L-9 -13z', fill: '#fde68a', stroke: '#b45309', 'stroke-width': 3 }, svg); no.style.display = 'none';
  V.T0 = K.txt(svg, { class: 'sk-t', x: 30, y: 42 }, ''); V.T1 = K.txt(svg, { class: 'sk-t sk-y', x: 30, y: 86 }, '');
  el('rect', { y: 550, width: 1060, height: 350, fill: '#0f1a2c' }, svg); V.duoi = el('g', {}, svg);
  V.tieu = function (a, b) { V.T0.textContent = a || ''; V.T1.textContent = b || ''; };
  var S = V.S = { x: 400, y: 0, l: 4, t1: [36, 24], t2: [50, 10], c1: [-42, 148], c2: [36, 148], kt: 1 }, R = V.R = T(S, { x: 660, g: -1 });
  var NGA = V.NGA = T(R, { x: 712, r: 88, y: 174, l: 0, c1: [70, 110], c2: [90, 96], t1: [40, 20], t2: [30, 40] });
  function chuyen(p, lat) { return T(p, lat ? { y: HY + (p.y || 0), x: 1060 - p.x, g: -(p.g == null ? 1 : p.g), r: -(p.r || 0) } : { y: HY + (p.y || 0) }); }
  V.dat = function (a, b, lat) { (lat ? V.B : V.A).dat(chuyen(a, lat)); (lat ? V.A : V.B).dat(chuyen(b, lat)); };
  V.dung = function () { K.stop(); K.quiet(); no.style.display = 'none'; V.A.hien(true); V.B.hien(true); V.dat(S, R); };
  V.tron = NguoiKhop.tron; V.them = T;
  V.dien = function (m) {
    K.stop(); K.quiet(); V.A.hien(true); V.B.hien(true);
    K.movie({ T: m.T, tick: function (t) {
      V.dat(NguoiKhop.dien(m.a, t), NguoiKhop.dien(m.b, t), m.lat); var on = null;
      (m.no || []).forEach(function (n) { if (t >= n[0] && t < n[0] + (n[3] || .2)) on = n; }); no.style.display = on ? '' : 'none';
      if (on) { var N = (on[1] === 'a') !== !!m.lat ? V.A : V.B, p = on[2] === 'chan' ? [N.tt.x + (N.tt.g < 0 ? -50 : 50), DAT - 40] : N[on[2]]; no.setAttribute('transform', 'translate(' + p[0].toFixed(0) + ' ' + p[1].toFixed(0) + ')'); }
      if (m.chu) { var c = ''; m.chu.forEach(function (x) { if (t >= x[0]) c = x[1]; }); V.T1.textContent = c; }
      if (m.tick) m.tick(t);
    }, done: function () { no.style.display = 'none'; if (m.done) m.done(); } });
  };
  var giat = T(R, { x: 690, l: -14 }), giatD = T(R, { x: 684, l: -20, t1: [30, 40], t2: [20, 50] });
  function danh(v, h, buoc, ra) { return { T: 1.5, a: [[0, S], [.32, buoc], [h, v], [h + .14, v], [1.05, S], [1.5, S]], b: [[0, R], [h, R], [h + .18, ra], [1.1, R], [1.5, R]] }; }
  function co(m, no) { m.no = no; return m; }
  var goi = T(S, { x: 440, l: -10, c1: [54, 40], c2: [-8, 154] });
  V.DON = {
    dam: co(danh(T(S, { x: 492, l: 13, t1: [98, 14], c1: [-60, 138], c2: [52, 144] }), .5, T(S, { x: 446 }), giat), [[.5, 'b', 'nguc']]),
    damdau: co(danh(T(S, { x: 500, l: 10, t1: [90, -36], c1: [-60, 138], c2: [52, 144] }), .5, T(S, { x: 446 }), giatD), [[.5, 'b', 'dau']]),
    dathan: co(danh(T(S, { x: 462, l: -34, c1: [150, -44], c2: [-4, 155], t1: [20, 50], t2: [-10, 56] }), .56, goi, giat), [[.56, 'b', 'nguc']]),
    dadau: co(danh(T(S, { x: 506, l: -52, c1: [104, -118], c2: [-6, 155], t1: [10, 52], t2: [-14, 52] }), .58, goi, giatD), [[.58, 'b', 'dau']]),
    dathap: co(danh(T(S, { x: 494, l: -12, c1: [122, 78], c2: [-10, 154], t1: [30, 30], t2: [-10, 50] }), .52, T(S, { x: 444, c1: [30, 100] }), T(R, { x: 672, c2: [10, 146] })), [[.52, 'b', 'chan']]),
    quet: { T: 1.6, a: [[0, S], [.35, T(S, { x: 470, l: 6 })], [.6, T(S, { x: 520, l: -16, c1: [110, 108], c2: [-8, 154] })], [.8, T(S, { x: 524, l: -10, c1: [96, 100], c2: [-8, 154] })], [1.2, T(S, { x: 480 })], [1.6, T(S, { x: 480 })]], b: [[0, R], [.58, R], [.78, T(R, { x: 690, y: 40, r: 34, c1: [40, 130], c2: [70, 110] })], [1.05, NGA], [1.6, NGA]], no: [[.58, 'b', 'chan']] }
  };
  V.don = function (k, m) { var d = V.DON[k], q = {}, i; for (i in d) q[i] = d[i]; for (i in m) q[i] = m[i]; V.dien(q); };
  V.xong = function () { el('rect', { x: 1060, y: -90, width: 540, height: 990, fill: '#0f1a2c' }, svg); };
  V.dat(S, R); return V;
};
