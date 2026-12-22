/* Phòng gym dùng chung cho loạt bài "từng nhóm cơ" (từ bản 3.30.0, nạp sau stage-chung.js).
   var G = PhongGym({label, hint, dau: 'key', bai: {key: Bài}, them: {key: hàm(G)}});
   Bài = {n: tên, s: phụ đề, v: '' nhìn ngang | 'truoc' | 'sau', a: tư thế cơ bị kéo dài, b: tư thế cơ co lại, d: [[dụng cụ, …]],
          c: [cơ chính], p: [cơ phụ], h: 'số hiệp × số lần', m: 'cảm thấy ở đâu', w: 'chữ trong bảng', x: true nếu là lỗi, do: [điểm tô đỏ]}
   Tư thế nhìn ngang, tọa độ trên sân 1060 × 550, sàn ở y = 500: {h: hông, l: độ nghiêng thân (0 đứng, 90 sấp đầu sang phải, -90 ngửa đầu sang trái),
          t, t2: bàn tay; c, c2: cổ chân; f: góc bàn chân; n: gật đầu; o: độ cong lưng; kt: -1 khi khuỷu gập ngược phía}
   Tư thế nhìn thẳng: {v: tay dang (độ), k: khuỷu gập (độ), s, cs: cả tay, cẳng tay bị rút ngắn vì chĩa về phía người xem (0–1), d: chân dang (độ), y: nhún}
   G.so({t, s, L: [[tên, giá trị, chữ, màu]], max, g}) vẽ biểu đồ thanh; G.xem(key) mở một bài. BanDoCo(K, cha, mặt) là hình người có từng nhóm cơ. */
(function () {
  'use strict';
  var TEN = { nguctren: 'ngực trên', nguc: 'ngực', vaitruoc: 'vai trước', vaigiua: 'vai giữa', vaisau: 'vai sau', taytruoc: 'tay trước', taysau: 'tay sau', cangtay: 'cẳng tay', bung: 'bụng thẳng', cheobung: 'bụng chéo', duitruoc: 'đùi trước', khep: 'đùi trong', duisau: 'đùi sau', mong: 'mông lớn', mongnho: 'mông bên', bapchan: 'bắp chân', xo: 'xô', thang: 'giữa lưng', cauvai: 'cầu vai', lungduoi: 'lưng dưới' };
  var DA = '#8fa1bb', CO = '#b4c3d8', XA = '#64748f', DO = [239, 68, 68], VANG = [251, 191, 36], NEN = [180, 195, 216];
  function mau(m, u) { return 'rgb(' + NEN.map(function (v, i) { return Math.round(v + (m[i] - v) * u); }).join(',') + ')'; }
  /* ---------- hình người nhìn thẳng / nhìn sau, mỗi nhóm cơ là một mảnh ---------- */
  var THAN = 'M0 48L11 48L12 61C24 67 37 68 43 74C47 92 44 108 41 118C38 140 32 150 32 166C32 184 38 196 39 214L3 224L0 222z';
  var TRUOC = { than: [['cauvai', 'M4 50L11 50L13 62L34 70L12 73L4 72z'], ['nguctren', 'M2 77C14 72 28 72 40 77C41 83 40 86 37 91C24 85 12 85 2 89z'], ['nguc', 'M2 91C12 87 25 87 37 93C42 103 34 115 22 116C12 117 4 114 2 110z'], ['bung', 'M2 121H15V134H2zM2 137H15V150H2zM2 153H14V166H2zM2 169H14L10 204L2 208z'], ['cheobung', 'M18 120C28 120 36 117 39 121C37 140 30 150 30 166C31 180 34 190 36 199L17 190C16 165 17 140 18 120z']],
    tay: [['taytruoc', 'M49 104C58 104 62 116 61 130C60 144 56 150 53 149C48 140 46 116 49 104z'], ['vaitruoc', 'M41 75C49 73 53 80 53 92C53 102 51 108 48 110C44 100 40 88 41 75z'], ['vaigiua', 'M48 74C58 75 64 86 63 99C62 107 58 111 55 112C56 98 55 84 48 74z']], cang: [['cangtay', 'M50 155C48 172 53 188 57 200L65 199C69 184 69 168 63 154z']],
    chan: [['khep', 'M4 224C11 226 15 232 15 246C15 262 12 272 10 274C7 258 5 240 4 224z'], ['duitruoc', 'M16 222C26 219 34 214 38 218C43 244 41 278 35 302C31 308 27 306 25 300C22 304 16 304 14 298C13 290 15 284 15 276C19 256 19 238 16 222z'], ['bapchan', 'M14 318C10 336 12 352 17 366C18 350 18 334 17 318zM35 318C40 334 38 352 33 366C32 350 32 334 32 318z']] };
  var SAU = { than: [['cauvai', 'M1 50L11 50L13 62L38 71L28 84L1 82z'], ['thang', 'M1 85L27 87L20 104L1 134z'], ['xo', 'M22 104C28 98 36 98 42 104C44 122 37 146 27 163L11 170C8 152 9 134 22 104z'], ['lungduoi', 'M1 138L8 142L10 172L17 192L1 196z'], ['mong', 'M2 200C14 190 34 194 39 210C41 228 31 242 17 242C7 242 2 234 2 226z'], ['mongnho', 'M17 188C26 178 35 180 37 192L39 205C31 194 23 193 16 196z']],
    tay: [['taysau', 'M47 106C57 102 63 112 62 128C61 142 57 150 53 150C48 140 44 118 47 106z'], ['vaisau', 'M39 74C49 72 54 82 54 94C53 103 50 107 46 108C42 98 36 86 39 74z'], ['vaigiua', 'M50 74C59 77 64 88 63 100C62 106 59 110 56 110C57 98 56 84 50 74z']], cang: [['cangtay', 'M50 155C48 172 53 188 57 200L65 199C69 184 69 168 63 154z']],
    chan: [['duisau', 'M6 246C18 249 30 246 37 238C41 262 38 288 33 306C29 310 27 304 25 296C22 304 18 310 14 306C9 288 6 266 6 246z'], ['bapchan', 'M14 316C8 332 11 350 18 362L24 356L24 316zM35 316C42 332 38 348 32 358L26 354L26 316z']] };
  window.BanDoCo = function (K, cha, mat, tl) {
    var g = K.el('g', {}, cha), D = mat === 'sau' ? SAU : TRUOC, B = { g: g, co: {}, ben: [] };
    function mieng(L, p) { L.forEach(function (m) { var e = K.el('path', { d: m[1], fill: CO, stroke: '#22314a', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, p); (B.co[m[0]] = B.co[m[0]] || []).push(e); }); }
    [1, -1].forEach(function (s) {
      var b = K.el('g', { transform: 'scale(' + s + ' 1)' }, g), c = K.el('g', {}, b);
      K.el('path', { d: 'M3 222C14 218 32 208 39 212C45 240 43 280 36 310C41 335 37 365 30 396L37 412H16L19 396C14 365 11 335 14 310C8 280 4 250 3 222z', fill: DA }, c); mieng(D.chan, c);
      K.el('path', { d: THAN, fill: DA }, b); mieng(D.than, b);
      var t = K.el('g', {}, b), f; K.el('path', { d: 'M41 74C54 72 65 84 64 102C65 120 66 136 64 152L49 154C45 136 44 116 42 100z', fill: DA }, t); mieng(D.tay, t);
      f = K.el('g', {}, t); K.el('path', { d: 'M49 151C45 170 51 188 56 204L55 214C57 222 66 222 68 213L66 203C71 186 71 168 64 150z', fill: DA }, f); mieng(D.cang, f);
      B.ben.push({ chan: c, tay: t, cang: f });
    });
    K.el('circle', { cy: 26, r: 24, fill: DA }, g); if (mat === 'sau') K.el('circle', { cy: 23, r: 24.5, fill: '#334155' }, g); else K.el('path', { d: 'M-24 22A24 24 0 0 1 24 22Q0 6 -24 22z', fill: '#334155' }, g);
    if (tl) g.setAttribute('transform', 'scale(' + tl + ')');
    B.to = function (chinh, phu, u) { u = u == null ? 1 : u; for (var k in B.co) { var m = chinh.indexOf(k) >= 0 ? mau(DO, .45 + .55 * u) : phu.indexOf(k) >= 0 ? mau(VANG, .35 + .5 * u) : CO; B.co[k].forEach(function (e) { e.setAttribute('fill', m); }); } };
    B.dat = function (p) {
      B.ben.forEach(function (b, i) { var v = p.v == null ? 6 : p.v, k = p.k || 0, s = p.s == null ? 1 : p.s;
        b.tay.setAttribute('transform', 'translate(48 84) rotate(' + (-v) + ') scale(1 ' + s.toFixed(3) + ') translate(-48 -84)'); b.cang.setAttribute('transform', 'translate(56 152) rotate(' + (-k) + ') scale(1 ' + (p.cs == null ? 1 : p.cs).toFixed(3) + ') translate(-56 -152)');
        b.chan.setAttribute('transform', 'rotate(' + (i ? 0 : -(p.d || 0)) + ' 22 205)' + (p.e ? ' rotate(' + -p.e + ' 22 205)' : '')); });
      function tay(sg) { var a = -(p.v == null ? 6 : p.v) * Math.PI / 180, k = -(p.k || 0) * Math.PI / 180, s = p.s == null ? 1 : p.s, y = 60 * (p.cs == null ? 1 : p.cs), cx = 8 + 5 * Math.cos(k) - y * Math.sin(k), cy = (68 + 5 * Math.sin(k) + y * Math.cos(k)) * s; return [sg * (48 + cx * Math.cos(a) - cy * Math.sin(a)), 84 + cx * Math.sin(a) + cy * Math.cos(a)]; }
      B.tay = [tay(1), tay(-1)];
    };
    B.dat({}); return B;
  };
  /* ---------- người nhìn ngang, có cơ ---------- */
  var S = 1.2, DUI = 78 * S, CANG = 80 * S, LUNG = 92 * S, BT = 52 * S, CT = 54 * S;
  function ik(A, T, a, b, s) { var dx = T[0] - A[0], dy = T[1] - A[1], d = Math.hypot(dx, dy) || .01, m = Math.min(a + b - .4, Math.max(Math.abs(a - b) + 1, d)), g = Math.atan2(dy, dx), c = Math.acos(Math.max(-1, Math.min(1, (a * a + m * m - b * b) / (2 * a * m)))); return [[A[0] + a * Math.cos(g + s * c), A[1] + a * Math.sin(g + s * c)], [A[0] + m * Math.cos(g), A[1] + m * Math.sin(g)]]; }
  function f1(v) { return v.toFixed(1); }
  function NguoiTap(K, cha) {
    var g = K.el('g', {}, cha), L = {}, N = { g: g };
    function p(n, a) { a.fill = a.fill || 'none'; L[n] = K.el('path', a, g); }
    function limb(n, c, w) { p(n, { stroke: c, 'stroke-width': w * S, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
    function co(n) { p(n, { fill: CO }); }
    limb('t2a', XA, 14); limb('t2b', XA, 11); limb('c2a', XA, 22); limb('c2b', XA, 14); limb('b2', XA, 10);
    limb('co', DA, 15); p('than', { fill: DA, stroke: DA, 'stroke-width': 5, 'stroke-linejoin': 'round' });
    co('thang'); co('xo'); co('lungduoi'); co('nguc'); co('bung'); co('cheobung');
    limb('c1b', DA, 14); limb('b1', DA, 11); co('bapchan'); limb('c1a', DA, 25); co('duitruoc'); co('duisau'); co('mong');
    L.dau = K.el('circle', { r: 22 * S, fill: DA }, g); p('toc', { fill: '#334155' });
    limb('t1a', DA, 17); co('taytruoc'); co('taysau'); limb('t1b', DA, 12); co('cangtay'); co('vaisau'); co('vaitruoc'); co('vaigiua');
    function bung(A, B, n, t0, t1, o, d) { var X = function (t, k) { return [A[0] + (B[0] - A[0]) * t + n[0] * k * S, A[1] + (B[1] - A[1]) * t + n[1] * k * S]; }, a = X(t0, o), b = X(t1, o), m = X((t0 + t1) / 2, o + d * 2 - 1), i = X((t0 + t1) / 2, o - d * .7); return 'M' + f1(a[0]) + ' ' + f1(a[1]) + 'Q' + f1(m[0]) + ' ' + f1(m[1]) + ' ' + f1(b[0]) + ' ' + f1(b[1]) + 'Q' + f1(i[0]) + ' ' + f1(i[1]) + ' ' + f1(a[0]) + ' ' + f1(a[1]) + 'z'; }
    function ln(n, P) { L[n].setAttribute('d', 'M' + P.map(function (q) { return f1(q[0]) + ' ' + f1(q[1]); }).join('L')); }
    function vg(A, B) { var dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1; return [dy / d, -dx / d]; }
    N.dat = function (q) {
      var a = (q.l || 0) * Math.PI / 180, U = [Math.sin(a), -Math.cos(a)], F = [Math.cos(a), Math.sin(a)], H = q.h, o = q.o || 0;
      function T(u, v) { var uu = u * LUNG, k = o * Math.sin(Math.PI * Math.max(0, Math.min(1, u))); return [H[0] + U[0] * uu + F[0] * (v - k) * S, H[1] + U[1] * uu + F[1] * (v - k) * S]; }
      var V = T(.93, 0), an = a + (q.n || 0) * Math.PI / 180 + o * .012, D = [T(1, 0)[0] + Math.sin(an) * 40 * S + Math.cos(an) * 5, T(1, 0)[1] - Math.cos(an) * 40 * S + Math.sin(an) * 5];
      var A1 = ik(V, q.t, BT, CT, q.kt < 0 ? -1 : 1), A2 = ik(V, q.t2 || q.t, BT, CT, q.kt < 0 ? -1 : 1), C1 = ik(H, q.c, DUI, CANG, -1), C2 = ik(H, q.c2 || q.c, DUI, CANG, -1);
      ln('t2a', [V, A2[0]]); ln('t2b', A2); ln('c2a', [H, C2[0]]); ln('c2b', C2); ln('c1a', [H, C1[0]]); ln('c1b', C1); ln('t1a', [V, A1[0]]); ln('t1b', A1); ln('co', [T(1, 0), D]);
      function ban(n, C, fg) { var d = Math.atan2(C[1][1] - C[0][1], C[1][0] - C[0][0]) - Math.PI / 2, x = C[1]; d = fg >= 900 ? d + .12 : (fg || 0) * Math.PI / 180; ln(n, [[x[0] - 6 * S * Math.cos(d), x[1] - 6 * S * Math.sin(d)], [x[0] + 23 * S * Math.cos(d), x[1] + 23 * S * Math.sin(d)]]); } ban('b1', C1, q.f); ban('b2', C2, q.f2 == null ? q.f : q.f2);
      function tho(P) { var s = 'M' + f1(P[0][0]) + ' ' + f1(P[0][1]); for (var i = 1; i < P.length; i++) s += 'L' + f1(P[i][0]) + ' ' + f1(P[i][1]); return s + 'z'; }
      L.than.setAttribute('d', tho([T(-.08, 13), T(.12, 14), T(.4, 14), T(.62, 20), T(.82, 21), T(.98, 10), T(1, -10), T(.85, -19), T(.6, -18), T(.35, -11), T(.1, -14), T(-.1, -16)]));
      function m(n, P) { L[n].setAttribute('d', 'M' + f1(P[0][0]) + ' ' + f1(P[0][1]) + 'Q' + f1(P[1][0]) + ' ' + f1(P[1][1]) + ' ' + f1(P[2][0]) + ' ' + f1(P[2][1]) + 'Q' + f1(P[3][0]) + ' ' + f1(P[3][1]) + ' ' + f1(P[0][0]) + ' ' + f1(P[0][1]) + 'z'); }
      m('nguc', [T(.96, 8), T(.78, 34), T(.58, 18), T(.72, 4)]); m('bung', [T(.55, 18), T(.3, 20), T(.02, 13), T(.3, 7)]); m('cheobung', [T(.5, 5), T(.25, 8), T(.08, 6), T(.25, -5)]);
      m('thang', [T(1.02, -8), T(.85, -27), T(.62, -18), T(.8, -9)]); m('xo', [T(.82, -13), T(.55, -28), T(.24, -9), T(.55, 4)]); m('lungduoi', [T(.32, -10), T(.16, -17), T(-.02, -13), T(.15, -4)]);
      var nd = vg(H, C1[0]), nc = vg(C1[0], C1[1]), nt = vg(V, A1[0]), ng = vg(A1[0], A1[1]), am = function (n) { return [-n[0], -n[1]]; };
      L.duitruoc.setAttribute('d', bung(H, C1[0], nd, .12, 1, 4, 7)); L.duisau.setAttribute('d', bung(H, C1[0], am(nd), .22, 1, 3, 7)); L.bapchan.setAttribute('d', bung(C1[0], C1[1], am(nc), .04, .66, 2, 7));
      var gm = [T(.06, -13), [T(-.1, -34)[0] * .6 + (H[0] + (C1[0][0] - H[0]) * .2 - nd[0] * 34) * .4, T(-.1, -34)[1] * .6 + (H[1] + (C1[0][1] - H[1]) * .2 - nd[1] * 34) * .4], [H[0] + (C1[0][0] - H[0]) * .34 - nd[0] * 13 * S, H[1] + (C1[0][1] - H[1]) * .34 - nd[1] * 13 * S], T(0, 3)]; m('mong', gm);
      L.taytruoc.setAttribute('d', bung(V, A1[0], nt, .24, .98, 2, 5.5)); L.taysau.setAttribute('d', bung(V, A1[0], am(nt), .2, .98, 2, 5.5)); L.cangtay.setAttribute('d', bung(A1[0], A1[1], ng, 0, .62, 1, 4.5));
      var dt = [A1[0][0] - V[0], A1[0][1] - V[1]], X = function (t, k) { return [V[0] + dt[0] * t + nt[0] * k * S, V[1] + dt[1] * t + nt[1] * k * S]; };
      m('vaitruoc', [X(-.14, 3), X(.05, 17), X(.42, 5), X(.1, 3)]); m('vaisau', [X(-.14, -3), X(.05, -17), X(.42, -5), X(.1, -3)]); m('vaigiua', [X(-.17, 0), X(.08, 13), X(.46, 0), X(.08, -13)]);
      K.set(L.dau, { cx: f1(D[0]), cy: f1(D[1]) }); var r = 22 * S, e = an; function hd(t) { return f1(D[0] + r * Math.cos(e + t)) + ' ' + f1(D[1] + r * Math.sin(e + t)); } L.toc.setAttribute('d', 'M' + hd(-.9) + 'A' + f1(r) + ' ' + f1(r) + ' 0 0 0 ' + hd(2.6) + 'Q' + f1(D[0] - 4 * Math.cos(e)) + ' ' + f1(D[1] - 4 * Math.sin(e)) + ' ' + hd(-.9) + 'z');
      N.j = { vai: T(1, -20), V: V, H: H, goi: C1[0], chan: C1[1], goi2: C2[0], chan2: C2[1], khuyu: A1[0], tay: A1[1], tay2: A2[1], dau: D, hong: T(0, 18), bung: T(.35, 22), lung: T(.35, -14), nguc: T(.7, 24), U: U, F: F }; return N;
    };
    var GOP = { nguc: ['nguc', 'nguctren'], mong: ['mong', 'mongnho'], duitruoc: ['duitruoc', 'khep'], thang: ['thang', 'cauvai'] };
    N.to = function (chinh, phu, u) { ['nguc', 'bung', 'cheobung', 'thang', 'xo', 'lungduoi', 'duitruoc', 'duisau', 'bapchan', 'mong', 'taytruoc', 'taysau', 'cangtay', 'vaitruoc', 'vaigiua', 'vaisau'].forEach(function (k) { var a = GOP[k] || [k], h = function (l) { return a.some(function (x) { return l.indexOf(x) >= 0; }); }; L[k].setAttribute('fill', h(chinh) ? mau(DO, .4 + .6 * u) : h(phu) ? mau(VANG, .3 + .5 * u) : CO); }); };
    return N;
  }
  function pha(a, b, u) { var q = {}, k; for (k in a) q[k] = a[k]; for (k in b) q[k] = b[k]; for (k in q) { var x = a[k], y = b[k]; if (x == null || y == null) { if (k === 't2' || k === 'c2') { x = x || a[k[0]]; y = y || b[k[0]]; } else { var md = k === 's' || k === 'cs' ? 1 : k === 'v' ? 6 : 0; x = x == null ? md : x; y = y == null ? md : y; } } q[k] = Array.isArray(x) ? [x[0] + (y[0] - x[0]) * u, x[1] + (y[1] - x[1]) * u] : x + (y - x) * u; } return q; }
  /* ---------- sân khấu ---------- */
  window.PhongGym = function (o) {
    var K = SanKhau({ chuaCho: true, label: o.label, hint: o.hint || 'Đỏ: cơ làm chính · vàng: cơ phụ giúp' }), el = K.el, txt = K.txt, svg = K.svg, G = { K: K }, SAN = 500;
    el('rect', { y: -90, width: 1060, height: 640, fill: '#24344f' }, svg); for (var i = 0; i < 4; i++) el('rect', { x: 60 + i * 250, y: 120, width: 200, height: 250, rx: 4, fill: '#2b3d5b' }, svg); el('rect', { y: SAN, width: 1060, height: 50, fill: '#111c30' }, svg); el('rect', { y: SAN, width: 1060, height: 5, fill: '#4b5f80' }, svg);
    var SAUG = el('g', {}, svg), NG = el('g', {}, svg), N = NguoiTap(K, NG), TH = {}, TG = el('g', { transform: 'translate(560 72) scale(1.04)' }, svg); ['truoc', 'sau'].forEach(function (m) { TH[m] = BanDoCo(K, TG, m); }); var TRUOCG = el('g', {}, svg), DOG = el('g', {}, svg), BD = el('g', {}, svg);
    var T0 = txt(svg, { class: 'sk-t', x: 30, y: 46 }, ''), T1 = txt(svg, { class: 'sk-t sk-y', x: 30, y: 88 }, ''), NH = txt(svg, { class: 'sk-t', x: 1030, y: 46, 'text-anchor': 'end' }, '');
    el('rect', { y: 550, width: 1060, height: 350, fill: '#0f1a2c' }, svg); el('rect', { x: 1060, y: -90, width: 540, height: 990, fill: '#0f1a2c' }, svg);
    var m1 = el('g', { transform: 'translate(106 566)' }, svg), m2 = el('g', { transform: 'translate(278 566)' }, svg), B1 = BanDoCo(K, m1, 'truoc', .76), B2 = BanDoCo(K, m2, 'sau', .76);
    var C1 = txt(svg, { class: 'sk-t', x: 400, y: 612, style: 'fill:#fca5a5' }, ''), C2 = txt(svg, { class: 'sk-t sk-y', x: 400, y: 658 }, ''), C2b = txt(svg, { class: 'sk-t sk-y', x: 400, y: 696 }, ''), SL = txt(svg, { class: 'sk-t', x: 400, y: 784, style: 'font-size:62px;fill:#fff' }, ''), CM = txt(svg, { class: 'sk-t', x: 400, y: 850 }, '');
    var cur = null, t = 0, dong = [], phim = false; G.N = N; G.san = SAN;
    function ta(p, r, c) { var g = el('g', {}, p); el('circle', { r: r, fill: c || '#1f2937', stroke: '#cbd5e1', 'stroke-width': 3 }, g); el('circle', { r: r * .62, fill: 'none', stroke: '#64748b', 'stroke-width': 2 }, g); el('circle', { r: 6, fill: '#e2e8f0' }, g); return g; }
    function toi(e, p) { e.setAttribute('transform', 'translate(' + f1(p[0]) + ' ' + f1(p[1]) + ')'); }
    var DC = {
      don: function (r) { var g = ta(TRUOCG, r || 40); dong.push(function (j) { toi(g, j.tay); }); },
      ganh: function (r) { var g = ta(SAUG, r || 44); dong.push(function (j) { toi(g, j.vai); }); },
      donhong: function (r) { var g = ta(TRUOCG, r || 42); dong.push(function (j) { toi(g, j.hong); }); },
      ta: function (doc) { ['tay', 'tay2'].forEach(function (k, i) { var g = el('g', {}, i ? SAUG : TRUOCG); if (doc) el('path', { d: 'M-22 0H22', stroke: '#cbd5e1', 'stroke-width': 7 }, g); [-1, 1].forEach(function (s) { if (doc) el('rect', { x: s * 24 - 8, y: -17, width: 16, height: 34, rx: 4, fill: '#1f2937', stroke: '#cbd5e1', 'stroke-width': 2.5 }, g); }); if (!doc) { el('circle', { r: 19, fill: '#1f2937', stroke: '#cbd5e1', 'stroke-width': 3 }, g); el('circle', { r: 5, fill: '#e2e8f0' }, g); } dong.push(function (j) { toi(g, j[k]); }); }); },
      ghe: function (x, y, w) { el('path', { d: 'M' + (x + 30) + ' ' + y + 'V' + SAN + 'M' + (x + w - 30) + ' ' + y + 'V' + SAN, stroke: '#64748b', 'stroke-width': 10 }, SAUG); el('rect', { x: x, y: y, width: w, height: 20, rx: 8, fill: '#c2410c' }, SAUG); },
      dem: function (x1, y1, x2, y2) { el('path', { d: 'M' + (x1 + x2) / 2 + ' ' + (y1 + y2) / 2 + 'V' + SAN, stroke: '#64748b', 'stroke-width': 10 }, SAUG); el('path', { d: 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, stroke: '#c2410c', 'stroke-width': 20, 'stroke-linecap': 'round' }, SAUG); },
      buc: function (x, w, h) { el('rect', { x: x, y: SAN - h, width: w, height: h, rx: 5, fill: '#b45309' }, SAUG); },
      xa: function (x, y) { el('path', { d: 'M' + (x - 95) + ' ' + SAN + 'V' + (y - 4) + 'H' + x, stroke: '#64748b', 'stroke-width': 10, fill: 'none' }, SAUG); el('circle', { cx: x, cy: y, r: 9, fill: '#e2e8f0' }, TRUOCG); },
      kep: function (x, y) { el('path', { d: 'M' + (x - 70) + ' ' + y + 'H' + (x + 90) + 'M' + (x + 70) + ' ' + y + 'V' + SAN, stroke: '#94a3b8', 'stroke-width': 11, fill: 'none' }, SAUG); },
      cap: function (x, y, cot) { el('path', { d: 'M' + cot + ' 105V' + SAN, stroke: '#64748b', 'stroke-width': 16 }, SAUG); el('path', { d: 'M' + cot + ' ' + y + 'H' + x, stroke: '#64748b', 'stroke-width': 9 }, SAUG); el('circle', { cx: x, cy: y, r: 13, fill: '#94a3b8' }, SAUG); var l = el('path', { stroke: '#f8fafc', 'stroke-width': 4 }, SAUG), h = el('circle', { r: 9, fill: '#e2e8f0' }, TRUOCG); dong.push(function (j) { var p = j.tay; l.setAttribute('d', 'M' + x + ' ' + y + 'L' + f1(p[0]) + ' ' + f1(p[1])); toi(h, p); }); },
      demchan: function (sau) { var c = el('circle', { r: 15, fill: '#c2410c', stroke: '#fdba74', 'stroke-width': 3 }, TRUOCG), l = el('path', { stroke: '#94a3b8', 'stroke-width': 8, fill: 'none' }, SAUG); dong.push(function (j) { var d = [j.chan[0] - j.goi[0], j.chan[1] - j.goi[1]], n = Math.hypot(d[0], d[1]), k = sau ? -24 : 24, p = [j.chan[0] - d[0] * .1 + d[1] / n * k, j.chan[1] - d[1] * .1 - d[0] / n * k]; toi(c, p); l.setAttribute('d', 'M' + f1(j.goi[0]) + ' ' + f1(j.goi[1]) + 'L' + f1(p[0]) + ' ' + f1(p[1])); }); },
      bandap: function () { var l = el('path', { stroke: '#94a3b8', 'stroke-width': 16, 'stroke-linecap': 'round' }, TRUOCG), g = ta(SAUG, 46); el('path', { d: 'M485 500L880 105', stroke: '#64748b', 'stroke-width': 12 }, SAUG); dong.push(function (j) { var c = j.chan; l.setAttribute('d', 'M' + f1(c[0] - 38) + ' ' + f1(c[1] - 62) + 'L' + f1(c[0] + 52) + ' ' + f1(c[1] + 28)); toi(g, [c[0] + 60, c[1] - 62]); }); },
      banhxe: function () { var g = ta(TRUOCG, 24, '#c2410c'); dong.push(function (j) { toi(g, j.tay); }); },
      tren: function () { el('rect', { y: 105, width: 1060, height: 445, fill: '#1b2940' }, SAUG); el('rect', { x: 505, y: 70, width: 110, height: 300, rx: 14, fill: '#c2410c' }, SAUG); var l = el('path', { stroke: '#e2e8f0', 'stroke-width': 9, 'stroke-linecap': 'round' }, TRUOCG), a = el('rect', { width: 26, height: 90, rx: 6, fill: '#1f2937', stroke: '#cbd5e1', 'stroke-width': 3 }, TRUOCG), b = el('rect', { width: 26, height: 90, rx: 6, fill: '#1f2937', stroke: '#cbd5e1', 'stroke-width': 3 }, TRUOCG); dong.push(function (j) { var y = j.hai[0][1]; l.setAttribute('d', 'M300 ' + f1(y) + 'H820'); K.set(a, { x: 306, y: f1(y - 45) }); K.set(b, { x: 788, y: f1(y - 45) }); }); },
      ngang: function (y, m, n) { el('path', { d: 'M' + m + ' ' + y + 'H' + n, stroke: '#fde68a', 'stroke-width': 3, 'stroke-dasharray': '10 8' }, SAUG); }
    };
    /* dụng cụ khi nhìn thẳng: tạ đơn ở tay, dây cáp */
    function ta2(cap) { [0, 1].forEach(function (i) { var g = el('g', {}, TRUOCG); if (cap) { var l = el('path', { stroke: '#f8fafc', 'stroke-width': 4 }, cap[0] === 'cheo' ? SAUG : TRUOCG); el('circle', { r: 9, fill: '#e2e8f0' }, g); dong.push(function (j) { var p = j.hai[i]; toi(g, p); l.setAttribute('d', 'M' + (cap[0] === 'cheo' ? (i ? 960 : 160) : i ? 160 : 960) + ' ' + cap[1] + 'L' + f1(p[0]) + ' ' + f1(p[1])); }); } else { el('path', { d: 'M-20 0H20', stroke: '#cbd5e1', 'stroke-width': 7 }, g); [-1, 1].forEach(function (s) { el('rect', { x: s * 24 - 8, y: -16, width: 16, height: 32, rx: 4, fill: '#1f2937', stroke: '#cbd5e1', 'stroke-width': 2.5 }, g); }); dong.push(function (j) { toi(g, j.hai[i]); }); } }); if (cap) [160, 960].forEach(function (x) { el('path', { d: 'M' + x + ' 105V' + SAN, stroke: '#64748b', 'stroke-width': 14 }, SAUG); el('circle', { cx: x, cy: cap[1], r: 13, fill: '#94a3b8' }, SAUG); }); }
    function don() { K.stop(); K.quiet(); phim = false; [SAUG, TRUOCG, DOG, BD].forEach(K.clear); dong = []; t = 0; ['data-bai', 'data-loi', 'data-act'].forEach(function (a) { K.press(a, cur); }); NG.style.display = TG.style.display = 'none'; NH.textContent = ''; }
    function chia(L) { return L.map(function (k) { return TEN[k] || k; }); }
    G.duoi = function (c, p, h, m) { B1.to(c, p); B2.to(c, p); C1.textContent = c.length ? 'Chính: ' + chia(c).join(', ') : ''; var q = chia(p), s = p.length ? 'Phụ: ' + q.join(', ') : ''; if (s.length > 38) { C2.textContent = 'Phụ: ' + q.slice(0, 2).join(', ') + ','; C2b.textContent = q.slice(2).join(', '); } else { C2.textContent = s; C2b.textContent = ''; } SL.textContent = h || ''; CM.textContent = m || ''; };
    function ve(u, co) { var b = o.bai[cur], p = pha(b.a, b.b || b.a, u), j; if (b.v) { var M = TH[b.v]; M.dat(p); TG.setAttribute('transform', 'translate(560 ' + (72 + (p.y || 0)).toFixed(1) + ') scale(1.04)'); j = { hai: M.tay.map(function (q) { return [560 + q[0] * 1.04, 72 + (p.y || 0) + q[1] * 1.04]; }) }; M.to(b.c, b.p || [], co); } else { N.dat(p); j = N.j; N.to(b.c, b.p || [], co); } dong.forEach(function (f) { f(j); }); if (b.do) { K.clear(DOG); b.do.forEach(function (d) { var q = Array.isArray(d) ? d : j[d]; el('circle', { cx: f1(q[0]), cy: f1(q[1]), r: 34, fill: 'none', stroke: '#ef4444', 'stroke-width': 6, 'stroke-dasharray': '12 8' }, DOG); }); } }
    G.xem = function (k, im) {
      var b = o.bai[k]; cur = k; don(); if (b.v) { TG.style.display = ''; TH.truoc.g.style.display = b.v === 'truoc' ? '' : 'none'; TH.sau.g.style.display = b.v === 'sau' ? '' : 'none'; } else NG.style.display = '';
      (b.d || []).forEach(function (d) { if (d[0] === 'ta2') ta2(d[1]); else DC[d[0]].apply(null, d.slice(1)); }); T0.textContent = b.n; T1.textContent = b.s; T1.setAttribute('class', 'sk-t ' + (b.x ? '' : 'sk-y')); T1.style.fill = b.x ? '#fca5a5' : ''; G.duoi(b.c, b.p || [], b.h, b.m); ve(0, .5);
      if (im) return; K.say('<b>' + b.n + ':</b> ' + b.s + '.'); K.board.innerHTML = '<h3>' + b.n + '</h3>' + b.w; if (b.x) K.verdict('Lỗi hay gặp', 'bad');
    };
    /* biểu đồ thanh trên sân */
    G.so = function (q) { don(); phim = true; T0.textContent = q.t; T1.textContent = q.s || ''; T1.style.fill = ''; T1.setAttribute('class', 'sk-t sk-y'); el('rect', { x: 0, y: 108, width: 1060, height: 442, fill: '#16233a' }, BD); var n = q.L.length, H = Math.min(140, 410 / n), max = q.max || Math.max.apply(null, q.L.map(function (l) { return l[1]; })), R = q.L.map(function (l, i) { var y = 128 + i * H; txt(BD, { class: 'sk-t', x: 40, y: y + 24 }, l[0]); el('rect', { x: 40, y: y + 38, width: 760, height: Math.min(46, H - 56), rx: 7, fill: '#26334d' }, BD); return [el('rect', { x: 40, y: y + 38, width: 0, height: Math.min(46, H - 56), rx: 7, fill: l[3] || '#f97316' }, BD), txt(BD, { class: 'sk-t', x: 822, y: y + 38 + Math.min(46, H - 56) / 2 + 11, style: 'font-weight:800' }, l[2]), l[1]]; });
      K.movie({ T: 1.2, tick: function (x) { var u = Math.min(1, x / 1.1); u = 1 - Math.pow(1 - u, 3); R.forEach(function (r) { r[0].setAttribute('width', f1(Math.max(4, 760 * r[2] / max * u))); }); } }); if (q.c) G.duoi(q.c, q.p || [], q.h, q.m); if (q.w) K.board.innerHTML = '<h3>' + q.t + '</h3>' + q.w; if (q.noi) K.say(q.noi); };
    G.trong = function () { don(); phim = true; NG.style.display = ''; return { sau: SAUG, truoc: TRUOCG, phu: BD, T0: T0, T1: T1, NH: NH }; };
    G.ve = function (k, u, co) { cur = k; ve(u, co == null ? 1 : co); }; G.dungcu = function (k) { K.clear(SAUG); K.clear(TRUOCG); dong = []; (o.bai[k].d || []).forEach(function (d) { DC[d[0]].apply(null, d.slice(1)); }); };
    K.loop(function (dt) { if (phim || !cur || !o.bai[cur]) return; t += Math.max(0, dt) * K.speed; var b = o.bai[cur]; if (b.giu) { ve(.5 + .5 * Math.sin(t * 2), .85 + .15 * Math.sin(t * 9)); NH.textContent = 'giữ ' + (Math.floor(t) % b.giu + 1) + '″'; return; } var x = t % 4, u, w; if (x < .4) { u = 0; w = ''; } else if (x < 1.5) { u = (x - .4) / 1.1; w = 'gắng'; } else if (x < 1.9) { u = 1; w = 'dừng'; } else { u = 1 - (x - 1.9) / 2.1; w = 'về chậm'; } var e = u * u * (3 - 2 * u); ve(e, x < .4 ? .35 : x < 1.9 ? 1 : .6); NH.textContent = w; });
    var M = { 'data-spd': function (x) { K.speed = +x; K.press('data-spd', x); }, 'data-bai': function (k) { G.xem(k); }, 'data-loi': function (k) { G.xem(k); }, 'data-act': function (k) { cur = k; o.them[k](G); K.press('data-act', k); } };
    K.on(M); K.cueButtons(); G.xem(o.dau, 1); K.board.innerHTML = o.bang; K.say(o.noi); return G;
  };
})();
