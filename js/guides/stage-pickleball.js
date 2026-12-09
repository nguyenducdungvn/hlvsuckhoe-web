/* Minh họa "Pickleball cho người mới": sân đánh đôi nhìn từ trên cao + mặt cắt ngang (độ cao bóng so với lưới) + bảng đọc điểm.
   Hình vẽ tự dựng. Kích thước sân, bếp, lưới theo luật USA Pickleball; đường bay và thời gian là minh họa. */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, a, t) { var e = el('text', a, p); e.textContent = t; return e; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function fmt(x, d) { return x.toFixed(d == null ? 2 : d).replace('.', ','); }
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.textContent = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3600); }
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Hình vẽ minh họa · sân đúng tỉ lệ, người và bóng phóng to'; view.appendChild(hint);

  // ===== kích thước thật (m) =====
  var L = 13.41, W = 6.10, NET = L / 2, K = 2.134, KA = NET - K, KB = NET + K, NH = 0.91, NHM = 0.86;
  var svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': 'Sân pickleball đánh đôi vẽ minh họa nhìn từ trên cao, kèm mặt cắt ngang cho thấy độ cao bóng so với lưới, và bảng đọc điểm' }, view);
  el('style', {}, svg).textContent = '.t{fill:#c9d6ea;font:500 22px "Be Vietnam Pro",sans-serif}.tt{fill:#fff;font:700 30px Literata,Georgia,serif}.sm{fill:#8fa3c4;font:500 18px "Be Vietnam Pro",sans-serif}.big{fill:#fde68a;font:700 76px "Be Vietnam Pro",sans-serif}.pl{fill:#0f1a2c;font:700 17px "Be Vietnam Pro",sans-serif}' +
    'svg.narrow .t{font-size:36px}svg.narrow .sm{font-size:29px}svg.narrow .tt{font-size:38px}svg.narrow .big{font-size:96px}';
  el('rect', { x: 0, y: 0, width: 1600, height: 1600, fill: '#0f1a2c' }, svg);

  var G = { s: 70, ox: 60, oy: 80, gy: 860, hs: 105 }; // tỉ lệ, gốc, mặt đất của mặt cắt
  function X(x) { return G.ox + x * G.s; } function Y(y) { return G.oy + y * G.s; } function SY(h) { return G.gy - h * G.hs; }

  // ===== nhìn từ trên =====
  var topG = el('g', {}, svg), top = el('g', {}, topG);
  var courtR = el('rect', { fill: '#1d5a7a', stroke: '#e2e8f0', 'stroke-width': 3 }, top);
  var kA = el('rect', { fill: '#2b7a62' }, top), kB = el('rect', { fill: '#2b7a62' }, top);
  var lines = el('g', { stroke: '#e2e8f0', 'stroke-width': 3 }, top);
  var lKA = el('line', {}, lines), lKB = el('line', {}, lines), lC1 = el('line', {}, lines), lC2 = el('line', {}, lines);
  var netL = el('line', { stroke: '#f8fafc', 'stroke-width': 6, 'stroke-dasharray': '4 4' }, top);
  var zoneG = el('g', { opacity: 0 }, top); // nhãn vùng
  var zl = [];
  function zlab(t) { var e = txt(zoneG, { class: 'sm', 'text-anchor': 'middle' }, t); e.style.fill = '#fef3c7'; zl.push(e); return e; }
  var zKA = zlab('bếp 2,13 m'), zKB = zlab('bếp 2,13 m'), zS1 = zlab('ô giao phải'), zS2 = zlab('ô giao trái'), zS3 = zlab('ô giao trái'), zS4 = zlab('ô giao phải');
  var marks = el('g', {}, top);
  var shadow = el('ellipse', { rx: 9, ry: 5, fill: 'rgba(0,0,0,.4)' }, top);
  var P = {}, PDEF = { A1: ['#38bdf8', 'Bạn'], A2: ['#7dd3fc', 'Đ.đội'], B1: ['#fb923c', 'Đ.thủ'], B2: ['#fdba74', 'Đ.thủ'] };
  Object.keys(PDEF).forEach(function (k) {
    var g = el('g', {}, top); var ring = el('circle', { r: 26, fill: 'none', stroke: '#fde68a', 'stroke-width': 4, opacity: 0 }, g);
    el('circle', { r: 19, fill: PDEF[k][0], stroke: '#0f1a2c', 'stroke-width': 3 }, g);
    txt(g, { class: 'pl', 'text-anchor': 'middle', y: 6 }, k);
    var lab = txt(g, { class: 'sm', 'text-anchor': 'middle', y: -28 }, PDEF[k][1]);
    P[k] = { g: g, ring: ring, x: 0, y: 0, lab: lab };
  });
  var ballT = el('circle', { r: 10, fill: '#e9f542', stroke: '#9aa31c', 'stroke-width': 2 }, top);
  var camLab;

  // ===== mặt cắt ngang =====
  var side = el('g', {}, svg);
  var sGround = el('line', { stroke: '#64748b', 'stroke-width': 4 }, side);
  var sKA = el('rect', { fill: 'rgba(43,122,98,.55)', height: 10 }, side), sKB = el('rect', { fill: 'rgba(43,122,98,.55)', height: 10 }, side);
  var sNet = el('rect', { fill: 'rgba(226,232,240,.25)', stroke: '#cbd5e1', 'stroke-width': 2, width: 8 }, side);
  var sNetT = txt(side, { class: 'sm', 'text-anchor': 'middle' }, '');
  var sTitle = txt(side, { class: 't' }, 'Mặt cắt ngang: bóng bay cao bao nhiêu so với lưới');
  var trail = el('polyline', { fill: 'none', stroke: 'rgba(233,245,66,.55)', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, side);
  var sPl = {}; Object.keys(PDEF).forEach(function (k) { sPl[k] = el('rect', { width: 14, rx: 6, fill: PDEF[k][0], opacity: .85 }, side); });
  var ballS = el('circle', { r: 9, fill: '#e9f542', stroke: '#9aa31c', 'stroke-width': 2 }, side);
  var clrG = el('g', { opacity: 0 }, side), clrLine = el('line', { stroke: '#fde68a', 'stroke-width': 3 }, clrG), clrT = txt(clrG, { class: 'sm' }, '');
  clrT.style.fill = '#fde68a';

  camLab = txt(svg, { class: 'sm', x: 60, y: 50 }, ''); camLab.style.fill = '#fde68a';
  // ===== bảng điểm =====
  var panel = el('g', {}, svg);
  var pBg = el('rect', { rx: 18, fill: '#16233a', stroke: '#2a3b5c', 'stroke-width': 2 }, panel);
  var pH = txt(panel, { class: 't' }, 'Bảng đọc điểm');
  var pBig = txt(panel, { class: 'big' }, '0 – 0 – 2');
  var pL = [0, 1, 2, 3, 4].map(function () { return txt(panel, { class: 'sm' }, ''); });

  var narrow = false;
  function layout() {
    narrow = view.clientWidth < 600;
    svg.classList.toggle('narrow', narrow);
    if (narrow) {
      svg.setAttribute('viewBox', '0 0 1000 1540'); view.style.aspectRatio = '1000/1540';
      G.s = 66; G.ox = 57; G.oy = 120; G.gy = 900; G.hs = 120;
      pBg.setAttribute('x', 30); pBg.setAttribute('y', 950); pBg.setAttribute('width', 940); pBg.setAttribute('height', 560);
      pH.setAttribute('x', 60); pH.setAttribute('y', 1010); pBig.setAttribute('x', 60); pBig.setAttribute('y', 1120);
      pL.forEach(function (e, i) { e.setAttribute('x', 60); e.setAttribute('y', 1180 + i * 56); });
      sTitle.setAttribute('x', 57); sTitle.setAttribute('y', 560);
    } else {
      svg.setAttribute('viewBox', '0 0 1600 900'); view.style.aspectRatio = '';
      G.s = 70; G.ox = 60; G.oy = 80; G.gy = 850; G.hs = 100;
      pBg.setAttribute('x', 1060); pBg.setAttribute('y', 60); pBg.setAttribute('width', 510); pBg.setAttribute('height', 800);
      pH.setAttribute('x', 1090); pH.setAttribute('y', 112); pBig.setAttribute('x', 1090); pBig.setAttribute('y', 210);
      pL.forEach(function (e, i) { e.setAttribute('x', 1090); e.setAttribute('y', 270 + i * 40); });
      sTitle.setAttribute('x', 60); sTitle.setAttribute('y', 560);
    }
    drawStatic(); score(); frameDraw();
  }
  function drawStatic() {
    courtR.setAttribute('x', X(0)); courtR.setAttribute('y', Y(0)); courtR.setAttribute('width', L * G.s); courtR.setAttribute('height', W * G.s);
    kA.setAttribute('x', X(KA)); kA.setAttribute('y', Y(0)); kA.setAttribute('width', K * G.s); kA.setAttribute('height', W * G.s);
    kB.setAttribute('x', X(NET)); kB.setAttribute('y', Y(0)); kB.setAttribute('width', K * G.s); kB.setAttribute('height', W * G.s);
    function ln(e, x1, y1, x2, y2) { e.setAttribute('x1', X(x1)); e.setAttribute('y1', Y(y1)); e.setAttribute('x2', X(x2)); e.setAttribute('y2', Y(y2)); }
    ln(lKA, KA, 0, KA, W); ln(lKB, KB, 0, KB, W); ln(lC1, 0, W / 2, KA, W / 2); ln(lC2, KB, W / 2, L, W / 2); ln(netL, NET, -0.3, NET, W + 0.3);
    function at(e, x, y) { e.setAttribute('x', X(x)); e.setAttribute('y', Y(y)); }
    at(zKA, NET - K / 2, W * 0.3); at(zKB, NET + K / 2, W * 0.7); at(zS1, KA / 2, W * 0.78); at(zS2, KA / 2, W * 0.28); at(zS3, (KB + L) / 2, W * 0.78); at(zS4, (KB + L) / 2, W * 0.28);
    camLab.setAttribute('y', G.oy - 30); camLab.setAttribute('x', G.ox);
    sGround.setAttribute('x1', X(-0.5)); sGround.setAttribute('x2', X(L + 0.5)); sGround.setAttribute('y1', G.gy); sGround.setAttribute('y2', G.gy);
    sKA.setAttribute('x', X(KA)); sKA.setAttribute('y', G.gy - 5); sKA.setAttribute('width', K * G.s);
    sKB.setAttribute('x', X(NET)); sKB.setAttribute('y', G.gy - 5); sKB.setAttribute('width', K * G.s);
  }

  // ===== kịch bản =====
  // đoạn bóng: [t0, t1, ax, ay, ah, bx, by, bh, đỉnh thêm]
  function seq(t, arr) { var o = []; arr.forEach(function (s) { o.push({ t0: t, t1: t + s[7], a: [s[0], s[1], s[2]], b: [s[3], s[4], s[5]], pk: s[6] }); t += s[7]; }); return o; }
  var START = { A1: [0.3, 4.6], A2: [0.6, 1.5], B1: [13.0, 1.5], B2: [KB + 0.4, 4.6] };
  function base() { var o = {}; for (var k in START) o[k] = [[0, START[k][0], START[k][1]]]; return o; }
  var SC = {};
  // hai lần nảy đúng + cả đội tiến lên
  SC.hainay = function () {
    var b = seq(0.4, [[0.3, 4.6, 0.6, 11.4, 1.6, 0, 1.6, 1.1], [11.4, 1.6, 0, 12.8, 1.5, 0.5, 0.3, 0.35], [12.8, 1.5, 0.5, 1.6, 4.0, 0, 1.7, 1.25], [1.6, 4.0, 0, 1.2, 4.1, 0.45, 0.25, 0.3],
      [1.2, 4.1, 0.45, 8.0, 2.6, 0, 1.35, 1.4], [8.0, 2.6, 0, 8.7, 2.7, 0.35, 0.15, 0.3], [8.7, 2.7, 0.35, 5.6, 3.2, 0.7, 0.35, 0.8], [5.6, 3.2, 0.7, 12.4, 4.6, 0, 0.1, 0.45]]);
    var p = base(); p.A1.push([1.9, 0.6, 4.4], [2.9, 1.2, 4.1], [4.3, 3.6, 3.9], [5.6, 4.2, 3.4]); p.A2.push([2.9, 0.9, 1.6], [4.6, 4.0, 1.7]);
    p.B1.push([1.85, 12.8, 1.5], [3.0, 12.4, 1.8], [4.1, 9.2, 1.8]); p.B2.push([4.1, 9.1, 3.2]);
    return { b: b, p: p, n: 'Hai lần nảy đúng luật', ev: [[1.5, 'mark', 'nảy 1'], [2.95, 'mark', 'nảy 2'], [5.0, 'say', 'Sau hai lần nảy, ai cũng được vô lê – kể cả bạn ở vạch bếp', 'good']],
      r: 'Giao bóng nảy (1) → đối thủ trả, bóng nảy (2) → từ quả thứ ba, bóng được đánh trên không. Để ý: cả hai người của bạn <b>tiến lên vạch bếp cùng nhau</b>.' };
  };
  SC.volesom = function () {
    var b = seq(0.4, [[0.3, 4.6, 0.6, 11.4, 1.6, 0, 1.6, 1.1], [11.4, 1.6, 0, 12.8, 1.5, 0.5, 0.3, 0.35], [12.8, 1.5, 0.5, 4.7, 1.9, 0.9, 1.3, 0.95]]);
    var p = base(); p.A2 = [[0, 4.9, 1.7]];
    return { b: b, p: p, n: 'Vô lê quả trả giao', ev: [[2.8, 'foul', 'A2'], [2.85, 'say', 'Lỗi! Quả trả giao phải được để nảy trước', 'bad']],
      r: 'Đồng đội của bạn đứng sẵn ở vạch bếp và chặn quả trả giao trên không. Đó là <b>lỗi hai lần nảy</b>: bên giao mất pha bóng. Phải chờ quả này nảy một lần.' };
  };
  SC.volebep = function () {
    var b = seq(0.3, [[9.4, 2.2, 0.35, 5.9, 2.4, 0, 0.35, 0.8], [5.9, 2.4, 0, 4.9, 2.6, 0.3, 0.05, 0.25], [4.9, 2.6, 0.3, 7.6, 3.4, 0.0, 0.5, 0.9], [7.6, 3.4, 0, 9.2, 3.7, 0.55, 0.15, 0.35], [9.2, 3.7, 0.55, 4.4, 4.3, 0.75, 0.3, 0.7]]);
    var p = base(); p.A1 = [[0, 4.1, 4.2], [2.4, 4.0, 4.3], [2.8, 4.5, 4.3]]; p.A2 = [[0, 4.0, 1.6]]; p.B1 = [[0, 9.2, 1.8], [1.6, 9.2, 3.6]]; p.B2 = [[0, 9.1, 4.6]];
    return { b: b, p: p, n: 'Vô lê khi chân chạm vạch bếp', ev: [[3.25, 'foul', 'A1'], [3.3, 'say', 'Lỗi bếp! Mũi giày chạm vạch lúc vô lê', 'bad']],
      r: 'Bạn nhích lên một chút để chặn bóng sớm – mũi giày chạm vạch bếp đúng lúc vợt chạm bóng. <b>Vạch bếp tính là bếp</b>, nên đây là lỗi, dù cú vô lê rất đẹp.' };
  };
  SC.da = function () {
    var b = seq(0.3, [[9.2, 3.0, 0.4, 4.2, 4.0, 0.95, 0.25, 0.75], [4.2, 4.0, 0.95, 9.0, 4.9, 0, 0, 0.5]]);
    var p = base(); p.A1 = [[0, 3.6, 4.2], [0.9, 4.1, 4.0], [1.5, 5.0, 3.8], [2.0, 5.2, 3.8]]; p.A2 = [[0, 4.0, 1.6]]; p.B1 = [[0, 9.2, 1.8]]; p.B2 = [[0, 9.0, 3.6]];
    return { b: b, p: p, n: 'Bị đà kéo vào bếp', ev: [[1.6, 'foul', 'A1'], [1.65, 'say', 'Lỗi do đà: vô lê xong vẫn bước vào bếp', 'bad']],
      r: 'Bạn vô lê khi chân còn ngoài bếp – đúng luật. Nhưng lực lao lên khiến bạn bước tiếp vào bếp, dù bóng đã chạm sân bên kia. Luật vẫn tính <b>lỗi</b>: phải giữ được thăng bằng ngoài bếp sau cú đánh.' };
  };
  SC.giaobep = function () {
    var b = seq(0.4, [[0.3, 4.6, 0.6, KB, 1.7, 0, 1.2, 1.0]]);
    return { b: b, p: base(), n: 'Giao bóng rơi vào bếp', ev: [[1.45, 'mark', 'chạm vạch bếp'], [1.5, 'say', 'Hỏng giao: bóng chạm vạch bếp', 'bad']],
      r: 'Quả giao phải bay qua khỏi vùng bếp bên kia. Rơi trúng vạch bếp cũng là hỏng. Mỗi người chỉ có <b>một lần</b> giao.' };
  };
  SC.dink = function () {
    var b = seq(0.3, [[4.5, 2.0, 0.4, 7.9, 4.2, 0, 0.32, 1.0], [7.9, 4.2, 0, 8.9, 4.2, 0.3, 0.1, 0.3], [8.9, 4.2, 0.3, 5.5, 2.3, 0, 0.35, 1.0], [5.5, 2.3, 0, 4.5, 2.1, 0.3, 0.1, 0.3],
      [4.5, 2.1, 0.3, 7.6, 1.6, 0, 0.3, 1.0], [7.6, 1.6, 0, 8.9, 1.7, 0.32, 0.1, 0.3], [8.9, 1.7, 0.32, 5.2, 4.4, 0, 0.36, 1.0], [5.2, 4.4, 0, 4.3, 4.5, 0.25, 0.08, 0.3]]);
    var p = base(); p.A1 = [[0, 4.2, 4.1], [4.4, 4.3, 4.4]]; p.A2 = [[0, 4.3, 2.0]]; p.B1 = [[0, 9.1, 1.8]]; p.B2 = [[0, 9.1, 4.2]];
    return { b: b, p: p, n: 'Bỏ nhỏ qua lại', ev: [[5.4, 'say', 'Bỏ nhỏ: thấp, chậm, chờ đối thủ nôn nóng', 'good']], layer: 1,
      r: 'Bốn người đứng ở vạch bếp. Bóng qua lưới chỉ cao hơn mép lưới vài chục xăng-ti-mét rồi rơi vào bếp – không ai đập mạnh được một quả thấp như vậy. Bật <b>📏 Độ cao qua lưới</b> để xem.' };
  };
  SC.drive = function () {
    var b = seq(0.3, [[0.8, 4.3, 0.7, 9.0, 3.9, 1.0, 0.25, 0.55], [9.0, 3.9, 1.0, 1.4, 4.6, 0, 0.05, 0.5]]);
    var p = base(); p.A1 = [[0, 0.8, 4.3]]; p.A2 = [[0, 0.9, 1.6]]; p.B1 = [[0, 9.1, 1.8]]; p.B2 = [[0, 9.0, 3.8]];
    return { b: b, p: p, n: 'Đánh mạnh từ cuối sân', ev: [[0.9, 'say', 'Đánh mạnh khi đối thủ đã ở vạch bếp…', ''], [1.45, 'say', '…họ chỉ cần chặn, bóng dội về chân bạn. Mất điểm!', 'bad']], layer: 1,
      r: 'Cú đánh mạnh bay thấp và nhanh, nhưng đối thủ đang đứng ở vạch bếp chỉ việc đưa vợt chặn. Bóng dội xuống chân bạn ở cuối sân. <b>Cái giá</b> của đánh mạnh sai lúc.' };
  };
  SC.tha = function () {
    var b = seq(0.4, [[0.3, 4.6, 0.6, 11.4, 1.6, 0, 1.6, 1.1], [11.4, 1.6, 0, 12.8, 1.5, 0.5, 0.3, 0.35], [12.8, 1.5, 0.5, 1.6, 4.0, 0, 1.7, 1.25], [1.6, 4.0, 0, 1.2, 4.1, 0.45, 0.25, 0.3],
      [1.2, 4.1, 0.45, 7.9, 2.4, 0, 1.6, 1.55], [7.9, 2.4, 0, 8.8, 2.5, 0.25, 0.1, 0.35], [8.8, 2.5, 0.25, 5.6, 3.3, 0, 0.35, 1.0], [5.6, 3.3, 0, 4.4, 3.4, 0.3, 0.08, 0.3]]);
    var p = base(); p.A1.push([1.9, 0.6, 4.4], [2.9, 1.2, 4.1], [4.6, 3.4, 3.9], [5.6, 4.3, 3.9]); p.A2.push([2.9, 0.9, 1.6], [4.6, 3.4, 1.7], [5.6, 4.3, 1.8]);
    p.B1.push([1.85, 12.8, 1.5], [3.0, 12.4, 1.8], [4.2, 9.1, 2.0]); p.B2.push([4.2, 9.1, 3.6]);
    return { b: b, p: p, n: 'Cú thả bóng thứ ba', ev: [[3.2, 'say', 'Đánh vồng nhẹ, lên đỉnh trước lưới, rơi vào bếp…', ''], [4.9, 'say', '…để cả đội kịp tiến lên vạch bếp', 'good']], layer: 1,
      r: 'Cú thứ ba của pha: thay vì đánh mạnh, bạn đánh vồng nhẹ cho bóng rơi vào bếp đối thủ. Trong lúc bóng bay, <b>cả hai người tiến lên cùng nhau</b>. Đỉnh đường bay nằm ở phía sân bạn.' };
  };
  SC.idle = function () { return { b: [], p: base(), n: 'Sân đánh đôi', ev: [], r: '' }; };

  var S = { sc: null, t: 0, spd: 1, cur: 'hainay', layer: false, zones: false, cam: 'top', net: NH, netAnim: null, last: 0, evDone: {} };
  function press(attr, val) { tools.querySelectorAll('[' + attr + ']').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute(attr) === String(val) ? 'true' : 'false'); }); }
  function play(name) {
    S.cur = name; S.sc = SC[name](); S.t = 0; S.evDone = {}; S.netAnim = null; S.net = NH;
    while (marks.firstChild) marks.removeChild(marks.firstChild);
    trail.setAttribute('points', ''); S.trail = [];
    for (var k in P) { P[k].ring.setAttribute('opacity', 0); P[k].ring.setAttribute('stroke', '#fde68a'); }
    score();
    if (S.sc.layer && !S.layer) setLayer(true);
    out.innerHTML = '<b>' + S.sc.n + '.</b> ' + S.sc.r;
    press('data-scen', name);
  }
  function openNet() {
    S.cur = 'open'; S.sc = { b: [], p: base(), n: '1965', ev: [], r: '' }; S.t = 0; S.evDone = {}; S.netAnim = 0; S.net = 1.52;
    while (marks.firstChild) marks.removeChild(marks.firstChild); trail.setAttribute('points', ''); S.trail = [];
    out.innerHTML = '<b>Hè 1965.</b> Lưới căng ở độ cao cầu lông, <b>1,52 m</b>: muốn qua lưới phải đánh vồng, bóng chậm. Rồi lưới hạ xuống <b>0,91 m</b>: bóng có thể bay thẳng, nhanh – và cần thêm luật để giữ trò chơi cân bằng.';
    press('data-scen', '');
  }
  function posAt(track, t) {
    var a = track[0]; if (t <= a[0]) return [a[1], a[2]];
    for (var i = 1; i < track.length; i++) { var b = track[i]; if (t <= b[0]) { var u = (t - a[0]) / (b[0] - a[0]); u = u * u * (3 - 2 * u); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; } a = b; }
    return [a[1], a[2]];
  }
  function ballAt(t) {
    var B = S.sc.b; if (!B.length) return null;
    if (t < B[0].t0) return { x: B[0].a[0], y: B[0].a[1], h: B[0].a[2], s: B[0] };
    for (var i = 0; i < B.length; i++) { var s = B[i]; if (t <= s.t1) { var u = (t - s.t0) / (s.t1 - s.t0); return { x: s.a[0] + (s.b[0] - s.a[0]) * u, y: s.a[1] + (s.b[1] - s.a[1]) * u, h: s.a[2] + (s.b[2] - s.a[2]) * u + 4 * s.pk * u * (1 - u), s: s }; } }
    var e = B[B.length - 1]; return { x: e.b[0], y: e.b[1], h: e.b[2], s: e, end: true };
  }
  function netH(x) { return S.net - (S.net === NH ? (NH - NHM) * (1 - Math.abs(x - W / 2) / (W / 2)) : 0); }
  function addMark(x, y, t, bad) {
    var g = el('g', { transform: 'translate(' + X(x) + ' ' + Y(y) + ')' }, marks);
    el('circle', { r: 16, fill: 'none', stroke: bad ? '#f87171' : '#fde68a', 'stroke-width': 3 }, g);
    var e = txt(g, { class: 'sm', 'text-anchor': 'middle', y: -22 }, t); e.style.fill = bad ? '#fca5a5' : '#fef3c7';
  }
  function frameDraw() {
    if (!S.sc) return;
    var t = S.t, k;
    for (k in P) { var p = posAt(S.sc.p[k], t); P[k].x = p[0]; P[k].y = p[1]; P[k].g.setAttribute('transform', 'translate(' + X(p[0]) + ' ' + Y(p[1]) + ')');
      sPl[k].setAttribute('x', X(p[0]) - 7); sPl[k].setAttribute('y', SY(1.7)); sPl[k].setAttribute('height', 1.7 * G.hs); }
    // lưới mặt cắt (đo ở giữa sân)
    var nh = S.net === NH ? NHM : S.net;
    sNet.setAttribute('x', X(NET) - 4); sNet.setAttribute('y', SY(nh)); sNet.setAttribute('height', nh * G.hs);
    sNetT.setAttribute('x', X(NET)); sNetT.setAttribute('y', SY(nh) - 12);
    sNetT.textContent = S.net === NH ? 'lưới 0,86 m ở giữa · 0,91 m ở cột' : 'lưới ' + fmt(S.net) + ' m';
    var b = ballAt(t);
    if (!b) { ballT.setAttribute('opacity', 0); shadow.setAttribute('opacity', 0); ballS.setAttribute('opacity', 0); }
    else {
      ballT.setAttribute('opacity', 1); shadow.setAttribute('opacity', 1); ballS.setAttribute('opacity', 1);
      ballT.setAttribute('cx', X(b.x)); ballT.setAttribute('cy', Y(b.y) - b.h * 14); shadow.setAttribute('cx', X(b.x)); shadow.setAttribute('cy', Y(b.y));
      ballT.setAttribute('r', 9 + b.h * 2.2);
      ballS.setAttribute('cx', X(b.x)); ballS.setAttribute('cy', SY(b.h) - 9);
      S.trail.push(X(b.x).toFixed(0) + ',' + (SY(b.h) - 9).toFixed(0)); if (S.trail.length > 90) S.trail.shift();
      trail.setAttribute('points', S.trail.join(' '));
      // độ cao qua lưới của đoạn đang bay
      var s = b.s, crosses = (s.a[0] - NET) * (s.b[0] - NET) < 0;
      if (S.layer && crosses) {
        var u = (NET - s.a[0]) / (s.b[0] - s.a[0]), y = s.a[1] + (s.b[1] - s.a[1]) * u, h = s.a[2] + (s.b[2] - s.a[2]) * u + 4 * s.pk * u * (1 - u), c = h - netH(y);
        clrG.setAttribute('opacity', 1);
        clrLine.setAttribute('x1', X(NET) + 14); clrLine.setAttribute('x2', X(NET) + 14); clrLine.setAttribute('y1', SY(netH(y))); clrLine.setAttribute('y2', SY(h));
        clrT.setAttribute('x', X(NET) + 24); clrT.setAttribute('y', SY((h + netH(y)) / 2) + 6);
        clrT.textContent = c > 0 ? 'qua lưới cao hơn mép ' + Math.round(c * 100) + ' cm' : 'dính lưới';
      } else clrG.setAttribute('opacity', 0);
    }
    zoneG.setAttribute('opacity', S.zones ? 1 : 0);
  }
  // sự kiện kịch bản
  function events() {
    S.sc.ev.forEach(function (e, i) {
      if (S.evDone[i] || S.t < e[0]) return; S.evDone[i] = true;
      if (e[1] === 'say') verdict(e[2], e[3]);
      else if (e[1] === 'mark') { var b = ballAt(e[0] - 0.02); if (b) addMark(b.x, b.y, e[2], e[2].indexOf('vạch') >= 0); }
      else if (e[1] === 'foul') { var p = P[e[2]]; p.ring.setAttribute('opacity', 1); p.ring.setAttribute('stroke', '#f87171'); addMark(p.x, p.y, 'lỗi', true); }
    });
  }
  function frame(now) {
    var dt = S.last ? Math.min(0.1, (now - S.last) / 1000) : 0; S.last = now; // thời gian thực
    if (S.sc) {
      S.t += dt * S.spd;
      if (S.netAnim != null) { S.netAnim += dt * S.spd; var u = clamp((S.netAnim - 1.6) / 1.4, 0, 1); S.net = 1.52 + (NH - 1.52) * u * u * (3 - 2 * u);
        if (u >= 1) { S.net = NH; S.netAnim = null; verdict('Lưới hạ còn 0,91 m – pickleball ra đời', 'good'); S.sc = SC.dink(); S.t = 0; S.evDone = { 0: true }; } }
      events(); frameDraw();
    }
    requestAnimationFrame(frame);
  }

  // ===== điểm số =====
  var SCR = { mode: 'trad', srv: 'A', num: 2, pts: { A: 0, B: 0 }, right: { A: 'A1', B: 'B1' }, cur: 'A1', over: false, log: '' };
  function newGame() { SCR.srv = 'A'; SCR.num = SCR.mode === 'trad' ? 2 : 1; SCR.pts = { A: 0, B: 0 }; SCR.right = { A: 'A1', B: 'B1' }; SCR.cur = 'A1'; SCR.over = false; SCR.log = 'Ván mới. Người đứng ô phải của bên giao giao trước.'; score(); }
  function partner(id) { return { A1: 'A2', A2: 'A1', B1: 'B2', B2: 'B1' }[id]; }
  function other(t) { return t === 'A' ? 'B' : 'A'; }
  function rally(serverWins) {
    if (SCR.over) newGame();
    var s = SCR.srv, o = other(s);
    if (SCR.mode === 'trad') {
      if (serverWins) { SCR.pts[s]++; SCR.right[s] = partner(SCR.right[s]); SCR.log = 'Bên giao thắng pha: +1 điểm, người giao đổi sang ô bên kia và giao tiếp.'; }
      else if (SCR.num === 1) { SCR.num = 2; SCR.cur = partner(SCR.cur); SCR.log = 'Bên giao thua pha: không ai có điểm, chuyển sang người giao thứ hai.'; }
      else { SCR.srv = o; SCR.num = 1; SCR.cur = SCR.right[o]; SCR.log = 'Bên giao thua pha lần thứ hai: đổi giao. Người đứng ô phải của đội kia giao trước.'; }
    } else {
      var w = serverWins ? s : o; SCR.pts[w]++;
      if (w === s) { SCR.right[s] = partner(SCR.right[s]); SCR.log = 'Bên giao thắng pha: +1 điểm, giao tiếp.'; }
      else { SCR.srv = o; SCR.cur = SCR.right[o]; SCR.log = 'Bên đỡ thắng pha: +1 điểm cho họ và họ giành quyền giao.'; }
    }
    var a = SCR.pts.A, b = SCR.pts.B;
    if ((a >= 11 || b >= 11) && Math.abs(a - b) >= 2) { SCR.over = true; SCR.log = (a > b ? 'Đội bạn' : 'Đội đối thủ') + ' thắng ván ' + Math.max(a, b) + ' – ' + Math.min(a, b) + '. Bấm tiếp để chơi ván mới.'; }
    score();
  }
  function score() {
    var s = SCR.srv, o = other(s), cur = SCR.mode === 'trad' ? SCR.cur : SCR.right[s];
    if (SCR.mode !== 'trad') SCR.cur = cur;
    pBig.textContent = SCR.mode === 'trad' ? SCR.pts[s] + ' – ' + SCR.pts[o] + ' – ' + SCR.num : SCR.pts[s] + ' – ' + SCR.pts[o];
    var side = SCR.right[s] === cur ? 'ô phải' : 'ô trái';
    pH.textContent = SCR.mode === 'trad' ? 'Bảng đọc điểm · cách truyền thống' : 'Bảng đọc điểm · pha nào cũng có điểm';
    pL[0].textContent = SCR.mode === 'trad' ? 'Đọc: điểm bên giao – điểm bên đỡ – người giao số mấy' : 'Đọc: điểm bên giao – điểm bên đỡ';
    pL[1].textContent = 'Bên giao: ' + (s === 'A' ? 'đội bạn (xanh)' : 'đội đối thủ (cam)') + ' · ' + cur + ' giao từ ' + side;
    pL[2].textContent = 'Tỉ số: đội bạn ' + SCR.pts.A + ' · đối thủ ' + SCR.pts.B + ' (ván 11, hơn 2 điểm)';
    var lg = SCR.log, cut = narrow ? 52 : 46, i = lg.lastIndexOf(' ', cut);
    pL[3].textContent = lg.length > cut ? lg.slice(0, i) : lg; pL[4].textContent = lg.length > cut ? lg.slice(i + 1) : '';
    pL[3].style.fill = pL[4].style.fill = '#e2e8f0';
    for (var k in P) { if (k === cur) { P[k].ring.setAttribute('opacity', 1); P[k].ring.setAttribute('stroke', '#fde68a'); } else if (P[k].ring.getAttribute('stroke') !== '#f87171') P[k].ring.setAttribute('opacity', 0); }
  }
  function setLayer(v) { S.layer = v; var b = tools.querySelector('[data-layer="clr"]'); if (b) b.setAttribute('aria-pressed', v ? 'true' : 'false'); }
  function setCam(c) {
    S.cam = c; press('data-cam', c);
    var cx = X(KA), cy = Y(W / 2);
    clipR.setAttribute('width', narrow ? 1000 : 1040); clipR.setAttribute('height', G.oy + W * G.s + 40);
    if (c === 'ref') { top.setAttribute('transform', 'translate(' + cx + ' ' + cy + ') scale(2) translate(' + (-cx) + ' ' + (-cy) + ')'); topG.setAttribute('clip-path', 'url(#pbClip)'); camLab.textContent = 'Mắt trọng tài vạch bếp · phóng to ×2'; }
    else { top.removeAttribute('transform'); topG.removeAttribute('clip-path'); camLab.textContent = c === 'side' ? '' : 'Nhìn từ trên cao'; }
    side.setAttribute('transform', c === 'side' ? 'translate(0 ' + (narrow ? -380 : -420) + ')' : '');
    topG.setAttribute('opacity', c === 'side' ? 0.15 : 1);
  }
  var defs = el('defs', {}, svg), clip = el('clipPath', { id: 'pbClip' }, defs), clipR = el('rect', { x: 0, y: 0, width: 1040, height: 520 }, clip);

  tools.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-scen')) play(b.getAttribute('data-scen'));
    else if (b.hasAttribute('data-pt')) { var v = b.getAttribute('data-pt'); if (v === 'new') newGame(); else rally(v === 'srv'); }
    else if (b.hasAttribute('data-mode')) { SCR.mode = b.getAttribute('data-mode'); press('data-mode', SCR.mode); newGame(); }
    else if (b.hasAttribute('data-layer')) { var l = b.getAttribute('data-layer'); if (l === 'clr') setLayer(!S.layer); else { S.zones = !S.zones; b.setAttribute('aria-pressed', S.zones ? 'true' : 'false'); } frameDraw(); }
    else if (b.hasAttribute('data-cam')) setCam(b.getAttribute('data-cam'));
    else if (b.hasAttribute('data-spd')) { S.spd = +b.getAttribute('data-spd'); press('data-spd', b.getAttribute('data-spd')); }
    else if (b.hasAttribute('data-act')) { if (S.cur === 'open') openNet(); else play(S.cur); }
  });
  function zones() { S.zones = true; var b = tools.querySelector('[data-layer="zone"]'); if (b) b.setAttribute('aria-pressed', 'true'); }
  document.addEventListener('guide:cue', function (e) {
    var c = e.detail;
    if (c === 'open') { setCam('top'); openNet(); }
    else if (c === 'san') { setCam('top'); zones(); play('idle'); verdict('Bếp 2,13 m mỗi bên lưới · vạch bếp thuộc về bếp', 'good'); }
    else if (c === 'ngang') { setCam('side'); setLayer(true); play('dink'); }
    else if (c === 'diem') { SCR.mode = 'trad'; press('data-mode', 'trad'); newGame(); verdict('Bấm “Bên giao thắng” / “Bên đỡ thắng” để đọc điểm', 'good'); }
    else if (c === 'rally') { SCR.mode = 'rally'; press('data-mode', 'rally'); newGame(); verdict('Pha nào cũng có điểm: bấm thử và so với cách cũ', 'good'); }
    else if (c === 'volebep' || c === 'da') { setCam('ref'); play(c); }
    else if (SC[c]) { if (S.cam === 'ref' || S.cam === 'side') setCam('top'); play(c); }
  });
  layout(); if (window.ResizeObserver) new ResizeObserver(function () { var n = view.clientWidth < 600; if (n !== narrow) { layout(); setCam(S.cam); } }).observe(view);
  setCam('top'); newGame(); play('hainay');
  requestAnimationFrame(frame);
})();
