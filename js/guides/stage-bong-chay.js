/* Minh họa "Bóng chày cho người mới": sân kim cương nhìn từ trên cao (đúng tỉ lệ), vùng strike nhìn từ sau lưng người bắt bóng,
   bảng đếm bóng – strike – out, người chạy trên gôn và tỉ số. Hình vẽ tự dựng; kích thước theo Luật chính thức MLB;
   thời gian chạy và ném là số trung bình minh họa. */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function txt(p, a, t) { var e = el('text', a, p); e.textContent = t; return e; }
  function fmt(x, d) { return x.toFixed(d == null ? 1 : d).replace('.', ','); }
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.textContent = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3600); }
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Hình vẽ minh họa · sân đúng tỉ lệ, người và bóng phóng to'; view.appendChild(hint);
  function readout(h) { out.innerHTML = h; }

  // ===== kích thước (m) =====
  var B = 27.43, MOUND = 18.44, FENCE = 100, D = B / Math.SQRT2;
  var BASE = [[0, 0], [D, D], [0, 2 * D], [-D, D]]; // nhà, gôn 1, 2, 3
  var svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': 'Sân bóng chày vẽ minh họa nhìn từ trên cao, vùng strike và bảng đếm bóng' }, view);
  el('style', {}, svg).textContent = '.t{fill:#c9d6ea;font:500 22px "Be Vietnam Pro",sans-serif}.sm{fill:#8fa3c4;font:500 18px "Be Vietnam Pro",sans-serif}.big{fill:#fde68a;font:700 64px "Be Vietnam Pro",sans-serif}.pl{fill:#0f1a2c;font:700 15px "Be Vietnam Pro",sans-serif}.y{fill:#fde68a}' +
    'svg.narrow .t{font-size:32px}svg.narrow .sm{font-size:27px}svg.narrow .big{font-size:84px}';
  el('rect', { x: 0, y: 0, width: 1600, height: 1600, fill: '#0f1a2c' }, svg);
  var G = { s: 6.9, hx: 530, hy: 860 };
  function X(x) { return G.hx + x * G.s; } function Y(y) { return G.hy - y * G.s; }

  var field = el('g', {}, svg);
  var grass = el('path', { fill: '#1f6b3a', stroke: '#e2e8f0', 'stroke-width': 3 }, field);
  var dirt = el('path', { fill: '#8a5a32' }, field), infield = el('path', { fill: '#2a7d46' }, field);
  var foul = el('path', { fill: 'none', stroke: '#f8fafc', 'stroke-width': 3 }, field);
  var mound = el('circle', { fill: '#8a5a32', stroke: '#c79a6b', 'stroke-width': 2 }, field);
  var baseR = BASE.map(function (b, i) { return el(i ? 'rect' : 'path', i ? { width: 14, height: 14, fill: '#f8fafc' } : { fill: '#f8fafc' }, field); });
  var labG = el('g', { opacity: 0 }, field), LB = [];
  function lab(t) { var e = txt(labG, { class: 'sm y', 'text-anchor': 'middle' }, t); LB.push(e); return e; }
  lab('27,43 m'); lab('27,43 m'); lab('gò ném 18,44 m'); lab('rào ~100 m'); lab('vạch foul'); lab('vạch foul');
  var posG = el('g', {}, field), POS = {};
  var FIELDERS = { P: [0, MOUND, 'Ném'], C: [0, -3, 'Bắt'], '1B': [D + 2, D + 6, 'G1'], '2B': [10, 2 * D - 4, 'G2'], SS: [-10, 2 * D - 4, 'Chặn'], '3B': [-D - 2, D + 6, 'G3'], LF: [-38, 78, 'Trái'], CF: [0, 92, 'Giữa'], RF: [38, 78, 'Phải'] };
  Object.keys(FIELDERS).forEach(function (k) { var g = el('g', {}, posG); el('circle', { r: 12, fill: '#fb923c', stroke: '#0f1a2c', 'stroke-width': 2 }, g); txt(g, { class: 'pl', 'text-anchor': 'middle', y: 5 }, k === 'SS' ? 'SS' : k); POS[k] = g; });
  var runG = el('g', {}, field), RUN = [];
  for (var r = 0; r < 4; r++) { var gg = el('g', { opacity: 0 }, runG); el('circle', { r: 13, fill: '#38bdf8', stroke: '#0f1a2c', 'stroke-width': 3 }, gg); txt(gg, { class: 'pl', 'text-anchor': 'middle', y: 5 }, 'R'); RUN.push(gg); }
  var ball = el('circle', { r: 7, fill: '#fff', stroke: '#e11d48', 'stroke-width': 2 }, field);
  var trail = el('polyline', { fill: 'none', stroke: 'rgba(255,255,255,.4)', 'stroke-width': 3, 'stroke-dasharray': '5 6' }, field);

  // ===== vùng strike + bảng đếm =====
  var panel = el('g', {}, svg);
  var pBg = el('rect', { rx: 18, fill: '#16233a', stroke: '#2a3b5c', 'stroke-width': 2 }, panel);
  var pH = txt(panel, { class: 't' }, 'Nhìn từ sau người bắt bóng');
  var zoneG = el('g', {}, panel);
  var batter = el('path', { fill: 'rgba(148,163,184,.35)', stroke: '#94a3b8', 'stroke-width': 2 }, zoneG);
  var plate = el('path', { fill: '#f8fafc' }, zoneG);
  var zone = el('rect', { fill: 'rgba(253,230,138,.12)', stroke: '#fde68a', 'stroke-width': 3 }, zoneG);
  var grid = el('g', { stroke: 'rgba(253,230,138,.35)', 'stroke-width': 1.5, opacity: 0 }, zoneG), GL = [0, 1, 2, 3].map(function () { return el('line', {}, grid); });
  var zT = txt(zoneG, { class: 'sm y', 'text-anchor': 'middle', opacity: 0 }, 'vùng strike: rộng 43,2 cm');
  var dots = el('g', {}, zoneG), pBall = el('circle', { r: 11, fill: '#fff', stroke: '#e11d48', 'stroke-width': 2, opacity: 0 }, zoneG);
  var pBig = txt(panel, { class: 'big' }, ''), pL = [0, 1, 2, 3].map(function () { return txt(panel, { class: 'sm' }, ''); });
  var Z = { x: 0, y: 0, w: 0, h: 0 };

  var narrow = false;
  function layout() {
    narrow = view.clientWidth < 600; svg.classList.toggle('narrow', narrow);
    var px, py, pw, ph;
    if (narrow) { svg.setAttribute('viewBox', '0 0 1000 1600'); view.style.aspectRatio = '1000/1600'; G.s = 6.6; G.hx = 500; G.hy = 770; px = 30; py = 860; pw = 940; ph = 700; }
    else { svg.setAttribute('viewBox', '0 0 1600 900'); view.style.aspectRatio = ''; G.s = 6.9; G.hx = 530; G.hy = 860; px = 1060; py = 40; pw = 510; ph = 820; }
    pBg.setAttribute('x', px); pBg.setAttribute('y', py); pBg.setAttribute('width', pw); pBg.setAttribute('height', ph);
    pH.setAttribute('x', px + 30); pH.setAttribute('y', py + 48);
    var cx = narrow ? px + 260 : px + pw / 2, zy = py + 110, zh = narrow ? 300 : 260, zw = zh * 0.62;
    Z = { x: cx - zw / 2, y: zy + 40, w: zw, h: zh * 0.62 };
    zone.setAttribute('x', Z.x); zone.setAttribute('y', Z.y); zone.setAttribute('width', Z.w); zone.setAttribute('height', Z.h);
    [1, 2].forEach(function (i, j) { var a = GL[j], b = GL[j + 2]; a.setAttribute('x1', Z.x + Z.w * i / 3); a.setAttribute('x2', Z.x + Z.w * i / 3); a.setAttribute('y1', Z.y); a.setAttribute('y2', Z.y + Z.h);
      b.setAttribute('x1', Z.x); b.setAttribute('x2', Z.x + Z.w); b.setAttribute('y1', Z.y + Z.h * i / 3); b.setAttribute('y2', Z.y + Z.h * i / 3); });
    var bx = Z.x + Z.w + 30, top = zy - 20, foot = Z.y + Z.h + 90;
    batter.setAttribute('d', 'M' + (bx + 30) + ' ' + top + 'a26 26 0 1 1 0.1 0Z M' + (bx + 6) + ' ' + (top + 40) + 'h50l10 ' + (foot - top - 140) + 'h-20l-6 100h-26l-4-100h-14z');
    plate.setAttribute('d', 'M' + Z.x + ' ' + (foot + 8) + 'h' + Z.w + 'l-12 16h-' + (Z.w - 24) + 'z');
    zT.setAttribute('x', cx); zT.setAttribute('y', foot + 50);
    if (narrow) { pBig.setAttribute('x', px + 560); pBig.setAttribute('y', py + 190); pL.forEach(function (e, i) { e.setAttribute('x', px + 560); e.setAttribute('y', py + 250 + i * 44); }); }
    else { pBig.setAttribute('x', px + 30); pBig.setAttribute('y', foot + 130); pL.forEach(function (e, i) { e.setAttribute('x', px + 30); e.setAttribute('y', foot + 180 + i * 38); }); }
    drawField(); board(); place();
  }
  function drawField() {
    var a1 = Math.PI / 4, pts = [];
    for (var a = -a1; a <= a1 + 1e-6; a += a1 / 20) pts.push(X(FENCE * Math.sin(a)) + ' ' + Y(FENCE * Math.cos(a)));
    grass.setAttribute('d', 'M' + X(0) + ' ' + Y(0) + 'L' + pts.join('L') + 'Z');
    var R = 29; var arc = []; for (a = -a1; a <= a1 + 1e-6; a += a1 / 12) arc.push(X(R * Math.sin(a) * 1.2) + ' ' + Y(R * Math.cos(a) * 1.25));
    dirt.setAttribute('d', 'M' + X(0) + ' ' + Y(-3) + 'L' + arc.join('L') + 'Z');
    var m = 3.2; infield.setAttribute('d', 'M' + X(0) + ' ' + Y(m) + 'L' + X(D - m) + ' ' + Y(D) + 'L' + X(0) + ' ' + Y(2 * D - m) + 'L' + X(-D + m) + ' ' + Y(D) + 'Z');
    var fl = FENCE * Math.SQRT1_2; foul.setAttribute('d', 'M' + X(-fl) + ' ' + Y(fl) + 'L' + X(0) + ' ' + Y(0) + 'L' + X(fl) + ' ' + Y(fl));
    mound.setAttribute('cx', X(0)); mound.setAttribute('cy', Y(MOUND)); mound.setAttribute('r', 2.7 * G.s);
    BASE.forEach(function (b, i) { if (i) { baseR[i].setAttribute('x', X(b[0]) - 7); baseR[i].setAttribute('y', Y(b[1]) - 7); baseR[i].setAttribute('transform', 'rotate(45 ' + X(b[0]) + ' ' + Y(b[1]) + ')'); }
      else baseR[0].setAttribute('d', 'M' + (X(0) - 8) + ' ' + (Y(0) - 6) + 'h16v8l-8 8l-8-8z'); });
    function at(e, x, y) { e.setAttribute('x', X(x)); e.setAttribute('y', Y(y)); }
    at(LB[0], D / 2 + 9, D / 2 - 2); at(LB[1], -D / 2 - 9, D / 2 - 2); at(LB[2], 0, MOUND - 7); at(LB[3], 0, FENCE + 3); at(LB[4], fl * 0.62 + 14, fl * 0.62 - 4); at(LB[5], -fl * 0.62 - 14, fl * 0.62 - 4);
    Object.keys(FIELDERS).forEach(function (k) { var f = FIELDERS[k]; POS[k].setAttribute('transform', 'translate(' + X(f[0]) + ',' + Y(f[1]) + ')'); });
  }

  // ===== trạng thái trận =====
  var S;
  function reset() { S = { b: 0, s: 0, o: 0, inn: 1, top: true, sc: [0, 0], base: [0, 0, 0], last: '' }; dots.innerHTML = ''; board(); place(); }
  function team() { return S.top ? 0 : 1; }
  function board() { if (!S) return;
    pBig.textContent = S.b + ' – ' + S.s + ' · ' + S.o + ' out';
    var L = ['Bóng ' + S.b + '/4 · Strike ' + S.s + '/3 · Out ' + S.o + '/3', 'Hiệp ' + S.inn + (S.top ? ' (nửa đầu: khách đánh)' : ' (nửa sau: chủ nhà đánh)') + ' / 9',
      'Tỉ số: Khách ' + S.sc[0] + ' – ' + S.sc[1] + ' Chủ nhà', 'Trên gôn: ' + (S.base.some(Boolean) ? ['1', '2', '3'].filter(function (x, i) { return S.base[i]; }).map(function (x) { return 'gôn ' + x; }).join(', ') : 'trống')];
    pL.forEach(function (e, i) { e.textContent = L[i]; }); }
  function place() { if (!S) return; for (var i = 0; i < 3; i++) { RUN[i].setAttribute('opacity', S.base[i] ? 1 : 0); var b = BASE[i + 1]; RUN[i].setAttribute('transform', 'translate(' + X(b[0] + 2.5) + ',' + Y(b[1] + 2.5) + ')'); } RUN[3].setAttribute('opacity', 0); }
  function addOut(why) { S.o++; S.b = 0; S.s = 0; var msg = why;
    if (S.o >= 3) { msg += ' Đủ <b>3 out</b>: đổi lượt – đội phòng thủ vào đánh, người trên gôn bị xóa.'; S.o = 0; S.base = [0, 0, 0]; if (S.top) S.top = false; else { S.top = true; S.inn++; } verdict('3 out – đổi lượt', ''); }
    return msg; }
  function score(n) { S.sc[team()] += n; }
  function forceWalk() { var n = 0; if (S.base[0]) { if (S.base[1]) { if (S.base[2]) n = 1; S.base[2] = 1; } S.base[1] = 1; } S.base[0] = 1; score(n); return n; }
  function advance(k) { var n = 0; for (var i = 2; i >= 0; i--) if (S.base[i]) { S.base[i] = 0; if (i + k >= 3) n++; else S.base[i + k] = 1; } if (k >= 4) n++; else S.base[k - 1] = 1; score(n); return n; }

  // ===== hoạt cảnh =====
  var anims = [], t0 = 0;
  function animate(list) { anims = list; t0 = performance.now(); }
  function lerp(a, b, u) { return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; }
  function frame(now) { var t = (now - t0) / 1000;
    anims.forEach(function (a) { var u = Math.max(0, Math.min(1, (t - a.t0) / a.d)); if (t >= a.t0) a.f(u); });
    requestAnimationFrame(frame); }
  function moveBall(path, t0_, d) { return { t0: t0_, d: d, f: function (u) { var n = path.length - 1, k = Math.min(n - 1, Math.floor(u * n)), p = lerp(path[k], path[k + 1], u * n - k); ball.setAttribute('cx', X(p[0])); ball.setAttribute('cy', Y(p[1])); } }; }
  function moveRunner(i, from, to, t0_, d) { return { t0: t0_, d: d, f: function (u) { var p = lerp(BASE[from], BASE[to], u); RUN[i].setAttribute('opacity', 1); RUN[i].setAttribute('transform', 'translate(' + X(p[0] + 2.5) + ',' + Y(p[1] + 2.5) + ')'); } }; }
  function pitchAnim() { trail.setAttribute('points', ''); return moveBall([[0, MOUND], [0, 0.5]], 0, 0.42); }

  // vị trí bóng trong vùng strike: [ngang -1..1 (biên vùng = ±1), dọc 0..1 (0 = gối, 1 = ngực)]
  var PITCH = {
    giua: { at: [0.1, 0.5], call: 's', n: 'Bóng thẳng giữa vùng strike, người đánh không vung', r: 'Bóng đi qua <b>vùng strike</b> – khoảng không trên tấm nhà rộng 43,2 cm, từ dưới đầu gối tới giữa ngực người đánh. Không vung gậy vẫn bị tính <b>strike</b>.' },
    goc: { at: [0.92, 0.12], call: 's', n: 'Bóng sượt góc dưới vùng strike', r: 'Chỉ cần <b>một phần quả bóng</b> chạm mép vùng strike là strike. Người ném giỏi sống ở những góc này: khó đánh trúng mạnh, mà trọng tài vẫn tính strike.' },
    cao: { at: [0.2, 1.45], call: 'b', n: 'Bóng quá cao', r: 'Bóng đi trên vùng strike, người đánh không vung: tính một <b>bóng (ball)</b>. Đủ 4 bóng, người đánh được <b>đi bộ lên gôn 1</b>.' },
    ngoai: { at: [1.55, 0.4], call: 'b', n: 'Bóng lệch ra ngoài', r: 'Bóng lệch khỏi tấm nhà: <b>bóng (ball)</b>. Người ném cố dụ người đánh vung vào những quả này.' },
    vung: { at: [1.4, -0.35], call: 'sw', n: 'Người đánh vung gậy hụt', r: 'Bóng thấp và lệch – đáng lẽ là “ball”, nhưng người đánh đã <b>vung hụt</b>: vung là strike, dù bóng ở đâu.' },
    foul: { at: [-0.3, 0.7], call: 'f', n: 'Đánh trúng nhưng bóng bay ra ngoài vạch foul', r: '<b>Bóng foul</b> tính như strike – trừ khi đã có 2 strike: khi đó foul không làm bạn bị out, cứ thế đánh tiếp.' }
  };
  function pitch(k) { var P = PITCH[k], msg = '<b>' + P.n + '.</b> ' + P.r;
    var px = Z.x + Z.w / 2 + P.at[0] * Z.w / 2, py = Z.y + Z.h - P.at[1] * Z.h;
    pBall.setAttribute('opacity', 1); pBall.setAttribute('cx', px); pBall.setAttribute('cy', py);
    el('circle', { cx: px, cy: py, r: 6, fill: P.call === 'b' ? '#4ade80' : '#f87171', opacity: .8 }, dots);
    if (P.call === 'b') { S.b++; verdict('Bóng (ball) ' + S.b, ''); if (S.b >= 4) { var n = forceWalk(); S.b = 0; S.s = 0; msg += ' <b>4 bóng: đi bộ lên gôn 1</b>' + (n ? ', đẩy một người về nhà: +1 điểm.' : '.'); verdict('Đi bộ lên gôn 1', 'good'); } }
    else if (P.call === 'f') { if (S.s < 2) S.s++; verdict('Foul – strike ' + S.s, ''); }
    else { S.s++; verdict('Strike ' + S.s, 'bad'); if (S.s >= 3) { msg = addOut(msg + ' <b>3 strike: out</b> (strikeout).'); if (S.o) verdict('Strikeout – 1 out', 'bad'); } }
    animate([pitchAnim()]); board(); place(); readout(msg); }

  var HIT = {
    dat: function () { var spot = [-12, 34]; trail.setAttribute('points', [[0, 0], spot, BASE[1]].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      var a = [pitchAnim(), moveBall([[0, 0.5], spot], 0.45, 1.3), moveBall([spot, BASE[1]], 2.15, 0.95), moveRunner(3, 0, 1, 0.55, 4.2)];
      var forced = S.base[0]; var msg = '<b>Bóng lăn đất về phía người chặn (SS).</b> Người đánh chạy 27,43 m lên gôn 1 mất khoảng <b>4,2 giây</b>; người chặn bắt bóng sau 1,7 s, ném 35 m mất 1 s – bóng tới gôn 1 trước khoảng một giây: <b>out</b>.';
      if (forced) msg += ' Người đang ở gôn 1 bị buộc chạy lên gôn 2 (vì người đánh chiếm gôn 1) và kịp tới nơi.';
      // người chạy bị buộc tiến 1 gôn
      if (S.base[0]) { var n = 0; if (S.base[1]) { if (S.base[2]) n = 1; S.base[2] = 1; } S.base[1] = 1; S.base[0] = 0; score(n); }
      S.b = 0; S.s = 0; animate(a); setTimeout(function () { RUN[3].setAttribute('opacity', 0); place(); }, 4900); verdict('Out ở gôn 1', 'bad'); return addOut(msg); },
    bay: function () { var spot = [4, 88]; trail.setAttribute('points', [[0, 0], spot].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      animate([pitchAnim(), moveBall([[0, 0.5], spot], 0.45, 4.2)]); S.b = 0; S.s = 0; var msg = '<b>Bóng bổng ra giữa sân, cầu thủ giữa bắt gọn trước khi chạm đất: out.</b> Người trên gôn chỉ được chạy tiếp sau khi bóng đã được bắt, và phải chạm lại gôn của mình trước (tag up).';
      if (S.base[2] && S.o < 2) { S.base[2] = 0; score(1); msg += ' Người ở gôn 3 chạm gôn rồi chạy về nhà kịp: <b>+1 điểm</b> (sacrifice fly).'; }
      verdict('Bắt bổng – out', 'bad'); return addOut(msg); },
    an: function () { var spot = [30, 52]; trail.setAttribute('points', [[0, 0], spot].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      animate([pitchAnim(), moveBall([[0, 0.5], spot], 0.45, 1.6), moveRunner(3, 0, 1, 0.55, 4.0)]); S.b = 0; S.s = 0; var n = advance(1);
      setTimeout(function () { RUN[3].setAttribute('opacity', 0); place(); }, 4700);
      verdict('Đánh trúng – lên gôn 1', 'good'); return '<b>Bóng sệt xuyên qua giữa gôn 1 và gôn 2 ra sân phải (single).</b> Người đánh an toàn ở gôn 1; ai đang trên gôn được tiến ít nhất một gôn' + (n ? ' – <b>+' + n + ' điểm</b>.' : '.'); },
    hr: function () { var spot = [-22, 112]; trail.setAttribute('points', [[0, 0], spot].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '));
      var on = S.base.filter(Boolean).length, a = [pitchAnim(), moveBall([[0, 0.5], spot], 0.45, 4.5)];
      [0, 1, 2, 3].forEach(function (k) { a.push(moveRunner(3, k, (k + 1) % 4, 1 + k * 1.3, 1.3)); });
      animate(a); S.b = 0; S.s = 0; var n = advance(4); setTimeout(function () { RUN[3].setAttribute('opacity', 0); place(); }, 6400);
      verdict(n === 4 ? 'Grand slam! +4' : 'Home run! +' + n, 'good');
      return '<b>Bóng bay qua rào ngoài sân trong vùng fair: home run.</b> Người đánh và mọi người trên gôn chạy một vòng về nhà – không ai cản được. ' + (on ? on + ' người trên gôn + người đánh = <b>' + n + ' điểm</b>' + (n === 4 ? ' – “grand slam”, cú đánh giá trị nhất bóng chày.' : '.') : 'Gôn trống nên được 1 điểm.'); }
  };

  function press(attr, v) { tools.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === v ? 'true' : 'false'); }); }
  function setBases(arr, msg) { S.base = arr.slice(); place(); board(); readout(msg); }
  tools.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-pitch')) pitch(b.getAttribute('data-pitch'));
    else if (b.hasAttribute('data-hit')) { var m = HIT[b.getAttribute('data-hit')](); board(); place(); readout(m); }
    else if (b.hasAttribute('data-bases')) { var v = b.getAttribute('data-bases'); press('data-bases', v); setBases(v === 'day' ? [1, 1, 1] : v === 'g1' ? [1, 0, 0] : v === 'g3' ? [0, 0, 1] : [0, 0, 0], v === 'day' ? 'Đầy gôn: ba người trên ba gôn. Một cú home run lúc này là <b>grand slam</b> (4 điểm); một lần đi bộ cũng đẩy một người về nhà.' : 'Đặt người chạy để thử các tình huống.'); }
    else if (b.hasAttribute('data-layer')) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
      if (b.getAttribute('data-layer') === 'kc') labG.setAttribute('opacity', on ? 1 : 0); else { grid.setAttribute('opacity', on ? 1 : 0); zT.setAttribute('opacity', on ? 1 : 0); } }
    else if (b.getAttribute('data-act') === 'new') { reset(); readout('Trận mới: hiệp 1, đội khách đánh trước. Bấm các nút <b>Ném</b> để đếm bóng – strike, hoặc <b>Đánh</b> để xem điều gì xảy ra khi bóng được đánh trúng.'); } });
  document.addEventListener('guide:cue', function (e) { var c = e.detail;
    if (PITCH[c]) pitch(c);
    else if (HIT[c]) { var m = HIT[c](); board(); place(); readout(m); }
    else if (c === 'open') { reset(); setBases([1, 1, 1], ''); var m2 = HIT.hr(); board(); readout(m2); }
    else if (c === 'kc' || c === 'lopvung') { var lb = tools.querySelector('[data-layer="' + (c === 'kc' ? 'kc' : 'vung') + '"]'); if (lb.getAttribute('aria-pressed') !== 'true') lb.click(); }
    else if (c === 'dem') { reset(); readout('Thử ném: hai quả <b>bóng</b> (cao, ngoài), rồi ba <b>strike</b>. Để ý bảng đếm “bóng – strike” ở bên phải – người Mỹ đọc là “two and two”, “full count” (3 – 2).'); } });
  window.addEventListener('resize', function () { if ((view.clientWidth < 600) !== narrow) layout(); });
  reset(); layout(); ball.setAttribute('cx', X(0)); ball.setAttribute('cy', Y(MOUND)); requestAnimationFrame(frame);
  readout('Sân thật đúng tỉ lệ: bốn gôn cách nhau 27,43 m, gò ném cách nhà 18,44 m. Bấm <b>Ném</b> để đếm bóng – strike, hoặc <b>Đánh</b> để xem bóng đi đâu.');
})();
