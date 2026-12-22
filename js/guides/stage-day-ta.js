/* Minh họa "Đẩy tạ": trên là đường bay đúng tỉ lệ, dưới là người trong vòng 2,135 m (nhìn ngang, phóng to). Kiểu trượt và kiểu xoay;
   mô hình góc ra tay: càng ngẩng cao tay càng yếu (theo ý của Linthorne 2001, số trong mô hình là giả định); chung kết Doha 2019 dùng thành tích thật. */
(function () {
  'use strict';
  var K = SanKhau({ chuaCho: true, label: 'Người đẩy tạ trong vòng ném và đường bay của quả tạ', hint: 'Đường bay đúng tỉ lệ · quả tạ và người phóng to · tốc độ, góc là mô hình' }), D = DienKinh(K);
  var el = K.el, chu = D.chu, fmt = K.fmt, G = el('g', {}, K.svg), S = 150, CX = 430, YS = 838, YT = 372, kieu = 'xoay', goc = 37, loi = '';
  function X(m) { return 74 + m * 39.5; } function Y(h) { return YT - h * 39.5; }
  function v(a) { return 14.9 - .035 * Math.max(0, a - 20) - .0006 * (a - 20) * (a - 20); }
  function bay(a, v0) { return D.bay({ v: v0 || v(a), goc: a, h: 2.2, m: 7.26, A: .0104, cd: .47 }); }
  var CO = [-62, 222], Z = {
    thap: { t: 62, h: -20, a: CO, b: [70, 20], l: [70, 88], r: [-25, 45] }, da: { t: 58, h: -10, a: CO, b: [60, 30], l: [55, 80], r: [-70, 10] },
    ghi: { t: 40, a: CO, b: [70, 10], l: [45, 75], r: [-38, 6] }, day: { t: -14, h: -4, a: CO, b: [95, 20], l: [-22, 38], r: [30, 8] },
    dung: { t: 4, a: [20, 130], b: [40, 70], l: [-14, 20], r: [20, 4] }, ra: { t: 12, h: 4, a: [133, 4], b: [-40, 60], l: [-20, 6], r: [14, 0] }, giu: { t: 26, a: [70, 20], b: [-50, 40], l: [24, 34], r: [-40, 30] },
    xoayA: { t: 22, a: CO, b: [80, 10], l: [30, 50], r: [-14, 34] }, xoayB: { t: 16, a: CO, b: [70, 30], l: [18, 40], r: [-46, 70] }, nem: { t: -20, a: [-120, -60], b: [80, 20], l: [-22, 38], r: [30, 8] }
  };
  function nen(cao) { K.clear(G); D.nen(G, YT, '#2f6f4a'); el('rect', { y: 432, width: 1060, height: 468, fill: '#1b2a45' }, G); el('rect', { y: YS, width: 1060, height: 62, fill: '#6b7280' }, G); chu(G, 26, 48, cao); chu(G, 26, 476, 'Trong vòng ném · đường kính 2,135 m', { c: 'sk-s' });
    var r = 1.0675 * S; el('path', { d: 'M' + (CX - r) + ' ' + (YS + 5) + 'H' + (CX + r), stroke: '#fff', 'stroke-width': 9 }, G); el('rect', { x: CX + r - 2, y: YS - .1 * S, width: 17, height: .1 * S + 6, fill: '#fde68a' }, G); chu(G, CX + r + 26, YS + 38, 'bục 10 cm', { c: 'sk-s' }); chu(G, CX - r, YS + 38, 'phía sau', { c: 'sk-s' }); }
  function qua(p, r) { return el('circle', { r: r, fill: '#e5e7eb', stroke: '#0f172a', 'stroke-width': 3 }, p); }
  function dat(c, p) { c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); }
  function bang(B, v0) { K.board.innerHTML = '<h3>' + (kieu === 'xoay' ? 'Kiểu xoay' : 'Kiểu trượt') + ' · góc ' + goc + '°</h3><p class="to">' + fmt(B.xa, 2) + ' m</p><p>Tốc độ ra tay <b>' + fmt(v0, 1) + ' m/s</b> (' + Math.round(v0 * 3.6) + ' km/h)<br>Bay trong <b>' + fmt(B.T, 1) + ' giây</b>, cao nhất ' + fmt(B.cao, 1) + ' m</p><p>' + (kieu === 'xoay' ? 'Quay một vòng rưỡi lấy đà. Tạ đi quãng dài hơn trước khi rời tay.' : 'Đứng quay lưng, lùi một bước dài. Dễ học và ít phạm quy hơn.') + '</p><p class="nh">Tạ nam 7,26 kg, tạ nữ 4 kg. Tốc độ và góc trong hình là mô hình.</p>'; }
  function dien(tip) {
    K.quiet(); K.press('data-kieu', kieu); K.press('data-goc', 'g' + goc); K.press('data-loi', loi); K.press('data-act', ''); nen('Đường bay của quả tạ (mét)'); D.thuoc(G, X, YT, 0, 24, 2);
    var xo = kieu === 'xoay', B = bay(goc), v0 = v(goc), mo = [30, 37, 45].filter(function (a) { return a !== goc; });
    mo.forEach(function (a) { el('path', { d: D.duong(bay(a), X, Y), fill: 'none', stroke: '#93a7c9', 'stroke-width': 2.5, 'stroke-dasharray': '6 9', opacity: .6 }, G); });
    var dg = el('path', { fill: 'none', stroke: '#fde68a', 'stroke-width': 5 }, G), nho = D.nguoi(G, 39.5, '#c8502a'), ng = D.nguoi(G, S, '#c8502a'), q1 = qua(G, 14), q2 = qua(G, 8), nhan = chu(G, 0, 0, '', { a: 'middle', m: '#fde68a' });
    var T0 = xo ? 2.1 : 1.7, F = xo ? [[0, Z.xoayA], [.5, Z.xoayB], [1.1, Z.xoayB], [1.45, Z.day], [1.8, loi === 'nem' ? Z.nem : Z.dung], [T0, Z.ra], [T0 + .6, Z.giu]] : [[0, Z.thap], [.55, Z.da], [.95, Z.ghi], [1.3, Z.day], [1.5, loi === 'nem' ? Z.nem : Z.dung], [T0, Z.ra], [T0 + .6, Z.giu]];
    var PH = xo ? [[0, 180], [.45, 260], [1.1, 480], [1.55, 690], [T0, 720]] : [[0, 180], [.8, 190], [1.35, 330], [T0, 360]], PX = xo ? [[0, -.72], [.5, -.62], [1.15, .1], [T0, .48], [T0 + .6, loi === 'buc' ? .98 : .55]] : [[0, -.62], [.45, -.5], [.95, .02], [T0, .42], [T0 + .6, loi === 'buc' ? .98 : .52]];
    var xong = 0, tha = null;
    K.movie({ T: T0 + B.T + .3, tick: function (t) {
      var z = D.kf(F, t); z.x = Math.cos(D.noi(PH, t) * Math.PI / 180); var cx = D.noi(PX, t), m = ng.dat(CX + cx * S, YS, z), m2 = nho.dat(X(-.3), YT, z);
      if (t < T0) { dat(q1, [m.tayA[0] + 4, m.tayA[1] - 8]); dat(q2, m2.tayA); tha = m.tayA.slice(); }
      else { var u = t - T0, p = D.tai(B, u), w = goc * Math.PI / 180; dat(q1, [tha[0] + Math.cos(w) * u * 1300, tha[1] - Math.sin(w) * u * 1300]); q1.style.display = u > .28 ? 'none' : ''; dat(q2, [X(p[1]), Y(p[2])]); dg.setAttribute('d', D.duong(B, X, Y, u)); }
      if (loi && t > T0 + .5 && !xong) { xong = 1; K.verdict(loi === 'buc' ? 'Đạp lên bục: phạm quy' : 'Ném như ném bóng: phạm quy', 'bad'); }
    }, done: function () { nhan.textContent = loi ? 'không tính' : fmt(B.xa, 2) + ' m'; nhan.setAttribute('x', X(Math.min(B.xa, 22))); nhan.setAttribute('y', YT - 26); if (!loi) K.verdict('Hợp lệ: ' + fmt(B.xa, 2) + ' m', 'good'); } });
    bang(B, v0); K.say(tip || (goc === 37 ? '<b>Góc 37°.</b> Trong mô hình này, đây là chỗ tốc độ và độ cao gặp nhau. Hai đường mờ là góc 30° và 45°.' : goc === 45 ? '<b>Góc 45°.</b> Sách vật lý bảo 45° là xa nhất, nhưng tay người đẩy lên cao yếu hơn đẩy ra trước, nên quả tạ rời tay chậm hơn.' : '<b>Góc 30°.</b> Tạ rời tay nhanh hơn, nhưng rơi sớm hơn.'));
  }
  // chung kết Doha 5/10/2019: [vòng, người, thành tích]
  var DH = [[1, 'Walsh', 22.90], [1, 'Crouser', 22.36], [2, 'Romani', 22.53], [4, 'Crouser', 22.71], [6, 'Kovacs', 22.91], [6, 'Crouser', 22.90]], MA = { Walsh: '#93c5fd', Crouser: '#fca5a5', Kovacs: '#6ee7a8', Romani: '#fde68a' };
  function doha() {
    K.quiet(); ['data-kieu', 'data-goc', 'data-loi'].forEach(function (a) { K.press(a, '-'); }); K.press('data-act', 'doha'); K.clear(G);
    G.appendChild(D.soke('Doha 5/10/2019: phóng to đoạn 22,2 – 23,0 mét', 22.2, 23, .1, DH.map(function (d) { return ['lượt ' + d[0] + ' · ' + d[1], d[2], MA[d[1]]]; }), 'Hai vạch bên phải cách nhau đúng 1 xăng-ti-mét', function () { K.verdict('Kovacs thắng 1 cm', 'good'); }));
    K.board.innerHTML = '<h3>Bốn người trên 22,5 mét</h3><table><tr><th></th><th>Tốt nhất</th><th>Tốt nhì</th></tr><tr><td>Kovacs</td><td><b>22,91</b></td><td>21,95</td></tr><tr><td>Crouser</td><td>22,90</td><td><b>22,71</b></td></tr><tr><td>Walsh</td><td>22,90</td><td>22,56</td></tr><tr><td>Romani</td><td>22,53</td><td>22,13</td></tr></table><p class="nh">Hai người bằng nhau 22,90 thì so quả tốt thứ hai: Crouser bạc, Walsh đồng.</p>'; K.say('<b>Walsh dẫn từ quả đầu tiên tới quả gần cuối.</b> Rồi Kovacs đẩy 22,91 ở lượt thứ sáu, Crouser đáp lại 22,90 ngay sau đó.');
  }
  K.on({ 'data-kieu': function (k) { kieu = k; loi = ''; dien(k === 'xoay' ? '<b>Kiểu xoay.</b> Một vòng rưỡi trong cái vòng hẹp hơn một chiếc giường đôi, rồi dừng khựng ngay trước bục.' : '<b>Kiểu trượt.</b> Quay lưng, đạp chân, trượt lùi một bước, xoay hông rồi mới đẩy. Tay là phần cuối cùng.'); }, 'data-goc': function (k) { goc = +k.slice(1); loi = ''; dien(); }, 'data-loi': function (k) { loi = k; dien(k === 'buc' ? '<b>Quá đà.</b> Được chạm mặt trong của bục, không được giẫm lên trên hay ra ngoài. Quả đẩy xa mấy cũng bỏ.' : '<b>Tạ rời khỏi cổ, ra sau vai.</b> Luật bắt tạ phải kề cổ hoặc cằm cho tới lúc đẩy. Ném 7 ký như ném bóng còn dễ hỏng khuỷu tay.'); }, 'data-act': function () { doha(); }, 'data-spd': function (k) { K.speed = +k; K.press('data-spd', k); } });
  D.che(); K.cueButtons(); dien();
})();
