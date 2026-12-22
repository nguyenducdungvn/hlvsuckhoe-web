/* Minh họa "Thể hình": hình nhân làm bảy thế bắt buộc, ba kiểu thân hình để so tỉ lệ, và bảng điểm theo thứ hạng.
   Hình nhân vẽ bằng khớp và bó cơ hình thoi, không phỏng theo người thật nào. */
(function () {
  'use strict';
  var K = SanKhau({ chuaCho: true, label: 'Hình nhân tạo dáng thể hình trên sân khấu và bảng điểm giám khảo', hint: 'Hình nhân tượng trưng · bảng điểm Olympia 2026 là số thật · ví dụ chín giám khảo là giả định' });
  var el = K.el, txt = K.txt, svg = K.svg, G = el('g', {}, svg), DA = '#c98a5a', TOI = '#a5673c', SANG = '#e0a878', NET = '#7c4726', cur = 'haitay', dang = 'candoi';
  var DANG = {
    candoi: { n: 'Cân đối', vai: 1, eo: 1, tay: 1, chan: 1, bung: 0, t: 'Vai rộng, eo nhỏ, đùi và bắp chân theo kịp thân trên. Mắt đi từ vai xuống chân không vấp chỗ nào.' },
    chanque: { n: 'Bỏ quên chân', vai: 1.1, eo: 1, tay: 1.18, chan: .6, bung: 0, t: 'Tay và vai to hơn, nhưng đùi nhỏ. Cả thân hình trông như lộn ngược, và thế nào cũng lộ chân.' },
    bungto: { n: 'Bụng phình', vai: 1.12, eo: 1.5, tay: 1.12, chan: 1.08, bung: 1, t: 'Cơ nhiều hơn cả người cân đối, nhưng eo mất. Trưởng ban giám khảo có quyền loại nếu bụng nhô quá mức.' }
  };
  // tay: [khuỷu x,y, cổ tay x,y] so với vai phải người xem; mirror cho tay kia
  var THE = {
    haitay: { n: '1. Gập hai tay trước', k: 't', L: [96, -26, 62, -118], s: 'Khuỷu ngang vai, nắm tay xoay vào. Giám khảo nhìn toàn thân: bắp tay, eo, đùi.', hl: ['tay', 'dui'] },
    xotruoc: { n: '2. Xòe xô trước', k: 't', L: [84, 78, 4, 128], s: 'Hai tay chống eo, đẩy xô ra hai bên. Hỏi: lưng rộng tới đâu, eo nhỏ tới đâu?', hl: ['xo'], xo: 1 },
    nguc: { n: '3. Ngực ngang', k: 'n', L: [-36, 92, 74, 84], s: 'Đứng nghiêng, nắm cổ tay, nâng lồng ngực. Xem độ dày của ngực, vai, đùi sau.', hl: ['nguc'] },
    lung2: { n: '4. Gập hai tay sau', k: 's', L: [96, -26, 62, -118], s: 'Quay lưng, một chân lùi kiễng gót. Khó giấu nhất: lưng dưới, mông, đùi sau, bắp chân.', hl: ['tay', 'lung'] },
    xosau: { n: '5. Xòe xô sau', k: 's', L: [84, 78, 4, 128], s: 'Mở xô từ phía sau, lưng thành hình chữ V.', hl: ['xo'], xo: 1 },
    taysau: { n: '6. Tay sau ngang', k: 'n', L: [-44, 84, -78, 176], s: 'Đứng nghiêng, duỗi thẳng tay ra sau lưng. Xem cơ tay sau, sườn và đùi.', hl: ['tay'] },
    bung: { n: '7. Bụng và đùi', k: 't', L: [70, -84, 2, -112], s: 'Hai tay sau gáy, thở hết hơi, gồng bụng, đưa một chân ra trước. Đây là thế thử độ nét.', hl: ['bung', 'dui'], ch: 1 }
  };
  function bo(p, x1, y1, x2, y2, w1, w2, w3, f, hl) { // đoạn chi có bó cơ phình ở giữa
    var a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a), mx = x1 + (x2 - x1) * .42, my = y1 + (y2 - y1) * .42;
    function P(x, y, w) { return (x + nx * w).toFixed(1) + ' ' + (y + ny * w).toFixed(1); }
    el('path', { d: 'M' + P(x1, y1, w1) + 'Q' + P(mx, my, w2 * 1.35) + ' ' + P(x2, y2, w3) + 'A' + w3 + ' ' + w3 + ' 0 0 0 ' + P(x2, y2, -w3) + 'Q' + P(mx, my, -w2 * 1.35) + ' ' + P(x1, y1, -w1) + 'A' + w1 + ' ' + w1 + ' 0 0 0 ' + P(x1, y1, w1) + 'z', fill: f || DA, stroke: hl ? '#fde68a' : NET, 'stroke-width': hl ? 4 : 2.5, 'stroke-linejoin': 'round' }, p);
  }
  function net(p, d, w) { el('path', { d: d, fill: 'none', stroke: NET, 'stroke-width': w || 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p); }
  function nguoi(p, cx, tk, dk, s) { // (cx, 0) là đường giữa; y = 0 ở vai
    var T = THE[tk], D = DANG[dk], g = el('g', { transform: 'translate(' + cx + ' 262) scale(' + (s || 1) + ')' }, p), has = function (h) { return T.hl.indexOf(h) >= 0; }, n = T.k === 'n', sau = T.k === 's';
    var V = (n ? 46 : 88) * D.vai, E = (n ? 40 : 46) * D.eo, H = n ? 46 : 54, W = 15 * D.tay, C = D.chan;
    function chan(m) { var hx = m * (n ? 12 : 30), kx = m * (n ? 24 : 46), fx = m * (n ? 30 : 52), ky = 372, fy = 520; if (sau && m > 0) { kx += 12; fx += 28; fy = 508; } if (T.ch && m > 0) { kx += 8; fx += 12; fy = 530; }
      bo(g, kx, ky, fx, fy, 17 * (.6 + .4 * C), 30 * C, 10, n && m < 0 ? TOI : DA); bo(g, hx, 226, kx, ky, 34 * (.55 + .45 * C), 44 * C, 18 * (.6 + .4 * C), n && m < 0 ? TOI : DA, has('dui')); el('path', { d: 'M' + (fx - 10) + ' ' + (fy + 4) + 'h20l' + (n ? 26 : m * 18) + ' 20h' + (n ? -48 : -m * 18 - 26) + 'z', fill: DA, stroke: NET, 'stroke-width': 2.5 }, g);
      if (!n) { net(g, 'M' + (hx + m * 4) + ' 262Q' + (hx + m * 20 * C) + ' 310 ' + (kx - m * 4) + ' 348'); net(g, 'M' + (hx - m * 6) + ' 290Q' + (kx - m * 12) + ' 330 ' + (kx - m * 13 * C) + ' 356'); } }
    function tay(m, f) { var q = T.L, sx = m * V, ex = sx + m * q[0], ey = 14 + q[1], wx = sx + m * q[2], wy = 14 + q[3]; bo(g, ex, ey, wx, wy, W * .85, W * 1.15, W * .55, f); bo(g, sx, 14, ex, ey, W * 1.15, W * 1.75, W * .85, f, has('tay')); el('circle', { cx: wx, cy: wy, r: 13, fill: f || DA, stroke: NET, 'stroke-width': 2.5 }, g); el('circle', { cx: sx, cy: 10, r: 27 * D.vai, fill: f || DA, stroke: NET, 'stroke-width': 2.5 }, g); }
    function tayN(f, q, x0) { var sx = x0, ex = sx + q[0], ey = 14 + q[1], wx = sx + q[2], wy = 14 + q[3]; bo(g, sx, 14, ex, ey, W * 1.2, W * 1.8, W * .9, f, has('tay')); bo(g, ex, ey, wx, wy, W * .9, W * 1.15, W * .6, f); el('circle', { cx: wx, cy: wy, r: 13, fill: f, stroke: NET, 'stroke-width': 2.5 }, g); el('circle', { cx: sx, cy: 10, r: 30 * D.vai, fill: f, stroke: NET, 'stroke-width': 2.5 }, g); }
    chan(-1); chan(1);
    if (n) { if (tk === 'nguc') tayN(TOI, [52, 74, 78, 96], 16); }
    else if (tk !== 'bung') { tay(-1); tay(1); }
    // cổ, đầu
    if (tk === 'bung') { tay(-1); tay(1); }
    el('path', { d: 'M-20 -34L-30 4H30L20 -34z', fill: DA, stroke: NET, 'stroke-width': 2.5 }, g); el('ellipse', { cx: n ? 8 : 0, cy: -66, rx: 30, ry: 38, fill: DA, stroke: NET, 'stroke-width': 2.5 }, g); el('path', { d: sau ? 'M-30 -66a30 38 0 0 1 60 0q-2 26 -30 28q-28 -2 -30 -28z' : 'M' + (n ? -22 : -30) + ' -70a30 34 0 0 1 60 0q-10 -16 -30 -16t-30 16z', fill: '#23160e' }, g);
    if (!sau) { if (n) net(g, 'M24 -66h8M22 -48q6 3 12 0'); else net(g, 'M-15 -66h9M6 -66h9M-8 -47q8 6 16 0'); }
    // thân
    var X = T.xo ? 30 : 6, d;
    if (n) d = 'M-' + V + ' -4Q-' + (V + 14) + ' 70 -' + E * .8 + ' 160Q-' + (H + 10) + ' 210 -' + H + ' 250H' + H + 'Q' + (H + 2) + ' 200 ' + (E * .86 + D.bung * 34) + ' 150Q' + (V + 34) + ' 66 ' + V * .7 + ' -6z';
    else d = 'M-' + V + ' -6Q-' + (V + X) + ' 80 -' + E + ' 162Q-' + (H + 4) + ' 204 -' + (H + 6) + ' 246L0 268L' + (H + 6) + ' 246Q' + (H + 4) + ' 204 ' + E + ' 162Q' + (V + X) + ' 80 ' + V + ' -6Q0 -26 -' + V + ' -6z';
    el('path', { d: d, fill: DA, stroke: has('xo') || has('nguc') || has('lung') ? '#fde68a' : NET, 'stroke-width': has('xo') || has('nguc') || has('lung') ? 4 : 2.5, 'stroke-linejoin': 'round' }, g);
    if (D.bung && !sau) el('ellipse', { cx: n ? 26 : 0, cy: 158, rx: n ? 44 : 58, ry: 56, fill: SANG, opacity: .55 }, g);
    if (sau) { net(g, 'M0 -14V214', 4); net(g, 'M-14 20Q-52 30 -' + V * .74 + ' 4M14 20Q52 30 ' + V * .74 + ' 4M-12 70Q-46 66 -' + (V - 8) + ' 40M12 70Q46 66 ' + (V - 8) + ' 40M-8 176Q-40 140 -' + (E + 16) + ' 112M8 176Q40 140 ' + (E + 16) + ' 112M-12 196L-8 226M12 196L8 226'); }
    else if (n) { net(g, 'M-14 26Q30 22 ' + (V + 6) + ' 34Q' + (V + 14) + ' 66 34 80Q0 82 -16 62'); net(g, 'M12 108H' + (E * .8 + D.bung * 26) + 'M8 136H' + (E * .8 + D.bung * 32) + 'M6 164H' + (E * .8 + D.bung * 26) + 'M-16 100l12 10M-20 116l12 10M-22 132l12 10'); }
    else { net(g, 'M0 22V84M-8 84Q-60 92 -' + V * .82 + ' 44M8 84Q60 92 ' + V * .82 + ' 44'); if (!D.bung) net(g, 'M0 96V216M-24 98Q-30 150 -20 206M24 98Q30 150 20 206M-24 122H24M-26 150H26M-24 178H24', has('bung') ? 4.5 : 3); net(g, 'M-' + (E - 2) + ' 118l16 10M-' + (E - 2) + ' 136l16 10M' + (E - 2) + ' 118l-16 10M' + (E - 2) + ' 136l-16 10'); }
    el('path', { d: n ? 'M-' + (H + 2) + ' 214Q0 228 ' + H + ' 214L' + (H - 6) + ' 256Q10 276 -' + (H - 4) + ' 256z' : 'M-' + (H + 6) + ' 212Q0 232 ' + (H + 6) + ' 212L' + (H + 4) + ' 234Q24 250 0 278Q-24 250 -' + (H + 4) + ' 234z', fill: '#1d4e9e', stroke: '#0f1a2c', 'stroke-width': 2.5 }, g);
    if (n) { if (tk === 'nguc') tayN(DA, T.L, -10); else tayN(DA, T.L, -14); }
    return g;
  }
  function sanKhau() { K.clear(G); el('rect', { width: 1060, height: 900, fill: '#141d33' }, G); el('path', { d: 'M330 0L60 800H1000L730 0z', fill: '#fff', opacity: .07 }, G); el('path', { d: 'M430 0L250 800H810L630 0z', fill: '#fff', opacity: .07 }, G); el('ellipse', { cx: 530, cy: 806, rx: 470, ry: 52, fill: '#2a3b5c' }, G); }
  function veThe() {
    K.stop(); K.quiet(); sanKhau(); var T = THE[cur], D = DANG[dang]; nguoi(G, 530, cur, dang, 1); txt(G, { class: 'sk-t', x: 530, y: 50, 'text-anchor': 'middle' }, T.n); txt(G, { class: 'sk-s', x: 530, y: 880, 'text-anchor': 'middle' }, 'Thân hình: ' + D.n.toLowerCase());
    K.press('data-pose', cur); K.press('data-dang', dang); K.press('data-diem', '');
    K.board.innerHTML = '<h3>' + T.n + '</h3><p>' + T.s + '</p><p class="nh">Viền vàng: chỗ giám khảo nhìn trước.</p><h3 style="margin-top:.8em">' + D.n + '</h3><p>' + D.t + '</p>';
    K.say('<b>' + T.n + '.</b> ' + T.s);
  }
  function soSanh(k) { dang = k; veThe(); if (k !== 'candoi') { K.verdict(DANG[k].n, 'bad'); } }
  var OLY = [['Walker', 8, 10, '#fde68a'], ['Dauda', 15, 5, '#7dd3fc'], ['Lunsford', 9, 15, '#c4b5fd']];
  function bang(luat) {
    K.quiet(); K.clear(G); el('rect', { width: 1060, height: 900, fill: '#141d33' }, G); K.press('data-pose', ''); K.press('data-dang', ''); K.press('data-diem', luat);
    txt(G, { class: 'sk-t', x: 530, y: 56, 'text-anchor': 'middle' }, luat === 'walker' ? 'Mr. Olympia 2026: cộng cả hai đêm' : 'Thử luật nghiệp dư IFBB: chung kết tính từ 0'); txt(G, { class: 'sk-s', x: 530, y: 96, 'text-anchor': 'middle' }, 'cột càng thấp càng tốt');
    var y0 = 760, S = 22, bars = OLY.map(function (o, i) { var x = 170 + i * 290, a = el('rect', { x: x, width: 150, rx: 8, fill: '#5b6b8c' }, G), b = el('rect', { x: x, width: 150, rx: 8, fill: o[3] }, G), t = txt(G, { x: x + 75, 'text-anchor': 'middle', style: 'font:800 54px "Be Vietnam Pro",sans-serif;fill:#fff' }, ''); txt(G, { class: 'sk-t', x: x + 75, y: y0 + 44, 'text-anchor': 'middle' }, o[0]); var ta = txt(G, { class: 'sk-t', x: x + 75, 'text-anchor': 'middle', style: 'fill:#fff' }, 'T6: ' + o[1]), tb = txt(G, { class: 'sk-d', x: x + 75, 'text-anchor': 'middle' }, 'T7: ' + o[2]); return { a: a, b: b, t: t, ta: ta, tb: tb, o: o, x: x }; });
    el('path', { d: 'M110 ' + y0 + 'H950', stroke: '#9fb2cf', 'stroke-width': 3 }, G);
    var w = luat === 'walker' ? 0 : 1, sum = function (o) { return (w ? 0 : o[1]) + o[2]; };
    function dat(t) { var u = w ? Math.max(0, 1 - t / .6) : Math.min(1, t / 1), v = Math.max(0, Math.min(1, w ? 1 : (t - 1.2) / 1)); bars.forEach(function (q) { var h1 = q.o[1] * S * u, h2 = q.o[2] * S * v; K.set(q.a, { y: y0 - h1, height: h1 }); K.set(q.b, { y: y0 - h1 - h2, height: h2 }); K.set(q.t, { y: y0 - h1 - h2 - 18 }); q.t.textContent = Math.round((q.o[1] * u) + q.o[2] * v) || ''; K.set(q.ta, { y: y0 - h1 / 2 + 9 }); q.ta.style.opacity = h1 > 60 ? 1 : 0; K.set(q.tb, { y: y0 - h1 - h2 / 2 + 7 }); q.tb.style.opacity = h2 > 60 ? 1 : 0; }); }
    K.board.innerHTML = '<h3>' + (w ? 'Chỉ tính chung kết' : 'Hai đêm bằng nhau') + '</h3><table><tr><th></th><th>Thứ 6</th><th>Thứ 7</th><th>Tổng</th></tr>' + OLY.slice().sort(function (a, b) { return sum(a) - sum(b); }).map(function (o) { return '<tr><td>' + o[0] + '</td><td>' + (w ? '<s>' + o[1] + '</s>' : o[1]) + '</td><td>' + o[2] + '</td><td><b>' + sum(o) + '</b></td></tr>'; }).join('') + '</table><p class="nh">' + (w ? 'Đây là phép thử “nếu như”. Olympia không dùng luật này.' : 'Điểm là tổng thứ hạng, nên số nhỏ hơn thắng.') + '</p>';
    K.say(w ? '<b>Đổi luật, đổi người thắng.</b> Xóa điểm thứ Sáu thì Dauda có 5, Walker 10.' : '<b>18 so với 20.</b> Dauda nhất đêm chung kết, nhưng Walker đã dẫn 7 điểm từ thứ Sáu.');
    K.movie({ T: w ? 1 : 2.4, tick: dat, done: function () { K.verdict(w ? 'Dauda sẽ là nhà vô địch' : 'Walker vô địch, 18 – 20', 'good'); } });
  }
  function phieu(k) {
    K.stop(); K.quiet(); K.clear(G); el('rect', { width: 1060, height: 900, fill: '#141d33' }, G); K.press('data-pose', ''); K.press('data-dang', ''); K.press('data-diem', k);
    var tv = k === 'thienvi', P = tv ? [2, 1, 3, 2, 1, 4, 2, 3, 1] : [2, 1, 3, 2, 6, 4, 2, 3, 1], ix = P.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), bo2 = {}, tong = 0, het = 0; [0, 1, 7, 8].forEach(function (i) { bo2[ix[i][1]] = 1; });
    txt(G, { class: 'sk-t', x: 530, y: 60, 'text-anchor': 'middle' }, 'Chín giám khảo xếp hạng một vận động viên');
    P.forEach(function (p, i) { var x = 206 + (i % 3) * 324, y = 200 + Math.floor(i / 3) * 210, off = bo2[i], tvg = i === 4; het += p; if (!off) tong += p; el('rect', { x: x - 120, y: y - 84, width: 240, height: 168, rx: 18, fill: off ? '#1f2a44' : '#fff', stroke: tvg ? '#f59e0b' : 'none', 'stroke-width': 7 }, G); txt(G, { x: x, y: y + 24, 'text-anchor': 'middle', style: 'font:800 84px "Be Vietnam Pro",sans-serif;fill:' + (off ? '#5b6b8c' : '#0f1a2c') }, p); txt(G, { x: x, y: y + 66, 'text-anchor': 'middle', style: 'font:600 22px "Be Vietnam Pro",sans-serif;fill:' + (off ? '#7c8db0' : '#475569') }, off ? 'bỏ phiếu này' : 'được tính'); });
    txt(G, { class: 'sk-t', x: 530, y: 800, 'text-anchor': 'middle' }, 'Cộng năm phiếu giữa: ' + tong); txt(G, { class: 'sk-s', x: 530, y: 846, 'text-anchor': 'middle' }, 'nếu cộng hết cả chín: ' + het);
    K.board.innerHTML = '<h3>' + (tv ? 'Khung cam đổi 6 thành 1' : 'Bỏ hai cao, hai thấp') + '</h3><p class="to">' + tong + '</p><p>' + (tv ? 'Giám khảo khung cam bỗng xếp hạng nhất. Cộng cả chín phiếu thì tổng giảm 5; bỏ phiếu lệch thì chỉ giảm 2.' : 'Hạng 6 và hạng 4 bị bỏ ở đầu cao, hai phiếu hạng 1 bị bỏ ở đầu thấp.') + '</p><p class="nh">Ví dụ giả định, theo cách tính của IFBB với chín giám khảo.</p>';
    K.say('<b>Phiếu lệch bị cắt.</b> Muốn thắng, phải thuyết phục được số đông ở giữa.');
  }
  K.on({ 'data-pose': function (v) { cur = v; veThe(); }, 'data-dang': function (v) { soSanh(v); }, 'data-diem': function (v) { if (v === 'walker' || v === 'doiluat') bang(v); else phieu(v); } });
  K.cueButtons(); veThe();
})();
