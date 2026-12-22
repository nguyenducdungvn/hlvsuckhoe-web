/* Minh họa "Tập tạ": người nhìn ngang, chuỗi khâu cứng, tạ giữ trên giữa bàn chân; hiện cánh tay đòn tới hông và gối.
   Kích thước giả định (cm): cẳng chân 43, đùi 43, thân 50, cánh tay 30, cẳng tay 26. Mô-men chỉ tính phần do tạ. */
(function () {
  'use strict';
  var K = SanKhau({ chuaCho: true, label: 'Người nâng tạ nhìn ngang với đường đi của tạ và cánh tay đòn tới hông, gối', hint: 'Người mẫu giả định, đúng tỉ lệ · mô-men chỉ tính phần do tạ' });
  var el = K.el, txt = K.txt, svg = K.svg, fmt = K.fmt, G = el('g', {}, svg), S = 3.3, X0 = 500, Y0 = 790, bai = 'squat', loi = 'dung', ta = 60, view = 'nang', ph = 0, MA = '#fca5a5', MB = '#7dd3fc';
  var SH = 43, TH = 43, TR = 50, UA = 30, FA = 26;
  var BAI = {
    squat: { n: 'Squat', d: 'Ngồi xuống, đứng lên, tạ trên lưng trên.', m: 'Đùi trước, mông', c: 'Đẩy cả bàn chân xuống sàn. Gối đi cùng hướng mũi chân.' },
    dead: { n: 'Deadlift', d: 'Nhấc tạ từ sàn, tạ sát ống chân.', m: 'Mông, đùi sau, lưng', c: 'Gồng bụng trước, nhấc sau. Hông và vai lên cùng lúc.' },
    bench: { n: 'Đẩy ngực', d: 'Nằm, hạ tạ tới ngực, đẩy lên trên vai.', m: 'Ngực, tay sau, vai trước', c: 'Khép nhẹ khuỷu, hai bả vai ép xuống ghế. Có người đỡ hoặc thanh chặn.' },
    row: { n: 'Chèo tạ', d: 'Gập người, kéo tạ về bụng.', m: 'Lưng, tay trước', c: 'Thân người đứng yên. Kéo bằng khuỷu, đừng giật bằng hông.' },
    ohp: { n: 'Đẩy vai', d: 'Đứng, đẩy tạ từ vai lên qua đầu.', m: 'Vai, tay sau', c: 'Siết mông và bụng, đầu lùi nhẹ cho tạ đi thẳng.' }
  };
  function ik(ax, ay, bx, by, l1, l2, side) { var dx = bx - ax, dy = by - ay, d = Math.min(l1 + l2 - .1, Math.max(Math.abs(l1 - l2) + .1, Math.hypot(dx, dy))), a = Math.atan2(dy, dx), c = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)); return [ax + l1 * Math.cos(a + side * c), ay + l1 * Math.sin(a + side * c)]; }
  // mọi tọa độ: cm, gốc ở giữa bàn chân, y hướng lên
  function tuthe(u) { // u: 0 = đứng, 1 = thấp nhất
    var off = loi === 'lech' ? 10 : 0, A = [-6, 8], q = {};
    if (bai === 'bench') { q.vai = [-14, 50]; q.hong = [36, 47]; q.goi = [72, 46]; q.co = [72, 4]; var by = 50 + 55.5 - 33.5 * u, bx = -14 + 1 + 11 * u + off * u; q.ta = [bx, by]; q.khuyu = ik(q.vai[0], q.vai[1], bx, by, UA, FA, -1); q.nam = 1; return q; }
    var sq = bai === 'squat', de = bai === 'dead', shin, thigh;
    if (sq) { shin = .5 * u; thigh = 1.48 * u; } else if (de) { shin = .13 * u; thigh = .98 * u; } else if (bai === 'row') { shin = .16; thigh = .5; } else { shin = 0; thigh = 0; }
    q.co = A; q.goi = [A[0] + SH * Math.sin(shin), A[1] + SH * Math.cos(shin)]; q.hong = [q.goi[0] - TH * Math.sin(thigh), q.goi[1] + TH * Math.cos(thigh)];
    var bx = off * (sq || de || bai === 'row' ? (bai === 'row' ? 1 : .25 + .75 * u) : u < .95 ? 1 - u * .4 : .6), tilt;
    if (sq) { var L = 45, tx = (bx + 7 - q.hong[0]) / L; tilt = Math.asin(Math.max(-.2, Math.min(.97, tx))); q.vai = [q.hong[0] + TR * Math.sin(tilt), q.hong[1] + TR * Math.cos(tilt)]; q.ta = [q.hong[0] + L * Math.sin(tilt) - 7 * Math.cos(tilt) * 1, q.hong[1] + L * Math.cos(tilt) + 7 * Math.sin(tilt)]; q.ta[0] = bx; q.khuyu = ik(q.vai[0], q.vai[1], q.ta[0] + 2, q.ta[1] - 1, UA * .8, FA * .95, 1); q.sau = 1; }
    else if (de) { var vx = bx + 1 + 2 * u; tilt = Math.asin(Math.max(-.2, Math.min(.985, (vx - q.hong[0]) / TR))); if (loi === 'cong') tilt = Math.min(1.5, tilt + .1 * u); q.vai = [q.hong[0] + TR * Math.sin(tilt), q.hong[1] + TR * Math.cos(tilt)]; var by2 = q.vai[1] - (UA + FA) + .5; q.ta = [bx, Math.max(22.5, by2)]; q.khuyu = [(q.vai[0] + q.ta[0]) / 2, (q.vai[1] + q.ta[1]) / 2]; }
    else if (bai === 'row') { tilt = 1.0; q.vai = [q.hong[0] + TR * Math.sin(tilt), q.hong[1] + TR * Math.cos(tilt)]; var x = q.vai[0] - 6 + off, lo = q.vai[1] - 54; q.ta = [x - 14 * (1 - u), lo + 30 * (1 - u)]; q.khuyu = ik(q.vai[0], q.vai[1], q.ta[0], q.ta[1], UA, FA, -1); }
    else { tilt = 0; q.vai = [q.hong[0] + 3, q.hong[1] + TR]; q.ta = [3 + bx, q.vai[1] + 2 + 53.4 * (1 - u)]; q.khuyu = ik(q.vai[0], q.vai[1], q.ta[0], q.ta[1], UA, FA, -1); }
    q.tilt = tilt; return q;
  }
  function px(p) { return [X0 + p[0] * S, Y0 - p[1] * S]; }
  function chi(p, a, b, w, c) { a = px(a); b = px(b); el('path', { d: 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1), stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, p); }
  function dau(p, q) { var t = q.nam ? [q.vai[0] - 19, q.vai[1] + 3] : [q.vai[0] + 16 * Math.sin((q.tilt || 0) * .75) + 2, q.vai[1] + 17 * Math.cos((q.tilt || 0) * .75)]; t = px(t); el('circle', { cx: t[0], cy: t[1], r: 34, fill: '#f2c9a0' }, p); }
  function than(p, q) { var a = px(q.hong), b = px(q.vai), f = loi === 'cong' && !q.nam && bai !== 'ohp', mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, k = f ? 62 * (bai === 'row' ? 1 : .15 + .85 * ph) : 0; el('path', { d: 'M' + a + 'Q' + (mx + dy / L * k) + ' ' + (my - dx / L * k) + ' ' + b, stroke: f ? '#ef4444' : '#c8502a', 'stroke-width': 58, 'stroke-linecap': 'round', fill: 'none' }, p); }
  function don(p, k, b, y, c, n, phai) { var x1 = px(k)[0], x2 = px(b)[0]; if (Math.abs(x1 - x2) < 6) return; el('path', { d: 'M' + x1 + ' ' + (y - 12) + 'v24M' + x2 + ' ' + (y - 12) + 'v24M' + x1 + ' ' + y + 'H' + x2, stroke: c, 'stroke-width': 7 }, p); txt(p, { x: phai ? Math.max(x1, x2) + 14 : Math.min(x1, x2) - 14, y: y + 9, 'text-anchor': phai ? 'start' : 'end', style: 'font:700 26px "Be Vietnam Pro",sans-serif;fill:' + c }, n + ' ' + Math.round(Math.abs(k[0] - b[0])) + ' cm'); }
  function ve(u) {
    ph = u; K.clear(G); el('rect', { width: 1060, height: 900, fill: '#17243d' }, G); el('rect', { y: Y0, width: 1060, height: 110, fill: '#2b2f3a' }, G); el('path', { d: 'M0 ' + Y0 + 'H1060', stroke: '#5b6b8c', 'stroke-width': 4 }, G);
    var q = tuthe(u), T = px(q.ta), R = 22.5 * S; txt(G, { class: 'sk-t', x: 30, y: 52 }, BAI[bai].n + ' · ' + ta + ' kg');
    if (q.nam) { el('rect', { x: px([-40, 0])[0], y: Y0 - 41 * S, width: 88 * S, height: 34, rx: 10, fill: '#475569' }, G); el('path', { d: 'M' + px([-28, 38]) + 'V' + Y0 + 'M' + px([38, 38]) + 'V' + Y0, stroke: '#475569', 'stroke-width': 18 }, G); }
    el('path', { d: 'M' + T[0] + ' 90V' + Y0, stroke: loi === 'lech' ? '#fca5a5' : '#fde68a', 'stroke-width': 4, 'stroke-dasharray': '12 12' }, G);
    if (!q.nam) { var mf = px([0, 0]); el('path', { d: 'M' + (mf[0] - 14) + ' ' + (Y0 + 34) + 'L' + mf[0] + ' ' + (Y0 + 10) + 'L' + (mf[0] + 14) + ' ' + (Y0 + 34) + 'z', fill: '#6ee7a8' }, G); txt(G, { class: 'sk-s', x: mf[0], y: Y0 + 66, 'text-anchor': 'middle' }, 'giữa bàn chân'); }
    var tam = function () { el('circle', { cx: T[0], cy: T[1], r: R, fill: '#0f172a', stroke: '#94a3b8', 'stroke-width': 6, opacity: .82 }, G); el('circle', { cx: T[0], cy: T[1], r: R * .62, fill: 'none', stroke: '#334155', 'stroke-width': 5 }, G); };
    if (!q.nam) tam();
    var g = el('g', { fill: 'none' }, G); chi(g, q.co, q.goi, 36, '#1d4e9e'); chi(g, q.goi, q.hong, 46, '#1d4e9e'); than(g, q); dau(G, q);
    var c = px(q.co); el('path', { d: 'M' + (c[0] - 26) + ' ' + (Y0 - (q.nam ? 0 : 0)) + 'h92q6 -20 -22 -24l-34 -14h-32z', fill: '#e2e8f0' }, G);
    if (q.nam) tam();
    g = el('g', { fill: 'none' }, G); var hd = q.sau ? [q.ta[0] + 2, q.ta[1] - 1] : q.ta; chi(g, q.vai, q.khuyu, 27, '#f2c9a0'); chi(g, q.khuyu, hd, 23, '#e8b98c'); el('circle', { cx: T[0], cy: T[1], r: 13, fill: '#e2e8f0', stroke: '#0f172a', 'stroke-width': 4 }, G);
    var dh = Math.abs(q.hong[0] - q.ta[0]), dg = Math.abs(q.goi[0] - q.ta[0]), dv = Math.abs(q.vai[0] - q.ta[0]), N = function (d) { return Math.round(ta * 9.81 * d / 100); };
    if (bai === 'bench' || bai === 'ohp') don(G, q.vai, q.ta, px(q.vai)[1] + (q.nam ? 60 : 50), MA, 'vai'); else { don(G, q.hong, q.ta, px(q.hong)[1], MA, 'hông'); if (bai !== 'row') don(G, q.goi, q.ta, px(q.goi)[1] + 8, MB, 'gối', 1); }
    return { h: N(dh), g: N(dg), v: N(dv), dh: dh };
  }
  var max = {}, b1;
  function bang() { var B = BAI[bai], m = max, h = '<h3>' + B.n + '</h3><p>' + B.d + '</p><p class="nh">Cơ chính: ' + B.m + '</p>'; h += bai === 'bench' || bai === 'ohp' ? '<p>Vai chịu nhiều nhất</p><p class="to" style="color:' + MA + '">' + m.v + ' N·m</p>' : '<p>Hông chịu nhiều nhất</p><p class="to" style="color:' + MA + '">' + m.h + ' N·m</p>' + (bai === 'row' ? '' : '<p>Gối: <b style="color:' + MB + '">' + m.g + ' N·m</b></p>'); if (loi === 'lech') h += '<p class="xau">Tạ ra trước 10 cm: hông hoặc vai phải trả thêm.</p>'; if (loi === 'cong') h += '<p class="xau">' + (bai === 'bench' || bai === 'ohp' ? 'Lỗi lưng cong xem rõ ở squat, deadlift, chèo tạ.' : 'Lưng cong dần dưới tải: giảm tạ, gồng bụng lại.') + '</p>'; K.board.innerHTML = h + '<p class="nh">' + B.c + '</p>'; }
  function chay() {
    view = 'nang'; K.quiet(); K.press('data-bai', bai); K.press('data-loi', loi); K.press('data-ta', 'ta' + ta); K.press('data-act', ''); max = { h: 0, g: 0, v: 0 }; for (var i = 0; i <= 20; i++) { var r = ve(i / 20); max.h = Math.max(max.h, r.h); max.g = Math.max(max.g, r.g); max.v = Math.max(max.v, r.v); } bang();
    K.say('<b>' + BAI[bai].n + '.</b> ' + (loi === 'dung' ? 'Tạ đi trên một đường gần thẳng đứng. ' : loi === 'lech' ? 'Đường tạ trôi khỏi giữa bàn chân, vạch đỏ dài ra. ' : 'Thân tô đỏ là lưng đang cong. ') + BAI[bai].c);
    K.movie({ T: 9, tick: function (t) { if (view === 'nang') ve((1 - Math.cos(t / 3 * 2 * Math.PI)) / 2); }, done: function () { ve(bai === 'ohp' || bai === 'row' ? .55 : .8); if (loi !== 'dung') K.verdict(loi === 'lech' ? 'Tạ xa người, lưng trả giá' : 'Lưng cong: hết hiệp', 'bad'); } });
  }
  function tam() {
    view = 'tuan'; K.stop(); K.quiet(); K.press('data-bai', ''); K.press('data-loi', ''); K.press('data-ta', ''); K.press('data-act', 'tamtuan'); K.clear(G); el('rect', { width: 1060, height: 900, fill: '#17243d' }, G); txt(G, { class: 'sk-t', x: 530, y: 60, 'text-anchor': 'middle' }, 'Tám tuần squat, bắt đầu từ thanh đòn 20 kg');
    var W = [20, 20, 25, 30, 22.5, 32.5, 35, 40], N = ['học đường đi', 'học đường đi', '', '', 'giảm nhẹ', '', '', ''];
    K.movie({ T: 2.4, tick: function (t) { K.clear(g); W.forEach(function (w, i) { var u = Math.max(0, Math.min(1, t * 4 - i)), h = w * 14 * u, x = 80 + i * 116; el('rect', { x: x, y: 780 - h, width: 88, height: h, rx: 8, fill: i === 4 ? '#7dd3fc' : i < 2 ? '#5b6b8c' : '#f59e0b' }, g); if (u > .9) { txt(g, { class: 'sk-t', x: x + 44, y: 764 - h, 'text-anchor': 'middle' }, String(w).replace('.', ',')); if (N[i] && h > 200) txt(g, { x: 0, y: 0, transform: 'translate(' + (x + 53) + ' 762) rotate(-90)', style: 'font:600 24px "Be Vietnam Pro",sans-serif;fill:#fff' }, N[i]); } txt(g, { class: 'sk-s', x: x + 44, y: 822, 'text-anchor': 'middle' }, K.narrow ? 'T' + (i + 1) : 'Tuần ' + (i + 1)); }); } });
    K.board.innerHTML = '<h3>Lịch ba buổi một tuần</h3><table><tr><th></th><th>Buổi 1</th><th>2</th><th>3</th></tr><tr><td>Tuần lẻ</td><td>A</td><td>B</td><td>A</td></tr><tr><td>Tuần chẵn</td><td>B</td><td>A</td><td>B</td></tr></table><p><b>A:</b> squat, đẩy ngực, chèo tạ</p><p><b>B:</b> deadlift, đẩy vai, squat nhẹ</p><p class="nh">3 hiệp × 8 – 10 lần. Đủ 3 × 10 mà còn chừa 2, 3 cái thì thêm 2,5 kg. Số kg là ví dụ giả định.</p>'; K.say('<b>Tám tuần.</b> Hai tuần đầu chỉ học đường đi. Tuần 5 giảm nhẹ để khớp nghỉ.');
  }
  var g = el('g', {}, svg);
  function xoag() { K.clear(g); }
  K.on({ 'data-bai': function (v) { xoag(); bai = v; if (loi === 'cong' && (v === 'bench' || v === 'ohp')) loi = 'dung'; chay(); }, 'data-loi': function (v) { xoag(); loi = v; if (v === 'cong' && bai !== 'row') bai = 'dead'; if (v === 'lech' && (bai === 'bench' || bai === 'ohp')) bai = 'squat'; chay(); }, 'data-ta': function (v) { xoag(); ta = +v.slice(2); chay(); }, 'data-act': function () { tam(); } });
  K.cueButtons(); chay();
})();
