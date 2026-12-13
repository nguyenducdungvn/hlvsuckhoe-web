/* Minh họa "Giải thưởng golf": hố golf nhìn từ trên cao vẽ bằng SVG (tự dựng, không phải sân thật),
   sáu khung: Hole-in-one (thử vận may), Nearest to the Pin, Nearest to the Line, Longest Drive,
   thẻ điểm Best Gross / Best Net / Stableford (WHS hoặc New Peoria), và thang tên điểm Birdie → Condor.
   Có nút phóng to / thu nhỏ / về khung, kéo để di chuyển khi đã phóng to.
   Vị trí bóng, cự ly và điểm của bốn người chơi là ví dụ giả định. */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view) return;
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function tx(p, x, y, s, cls, anchor) { var t = el('text', { x: x, y: y, class: cls || 't' }, p); if (anchor) t.setAttribute('text-anchor', anchor); t.textContent = s; return t; }
  function clear(g) { while (g.firstChild) g.removeChild(g.firstChild); }
  function fmt(x, d) { return x.toFixed(d === undefined ? 1 : d).replace('.', ','); }
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function readout(h) { out.innerHTML = h; }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  view.classList.add('wide');
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.textContent = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3400); }
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Hình vẽ minh họa · số liệu ví dụ giả định'; view.appendChild(hint);

  // ===== nút phóng to / thu nhỏ =====
  var zb = document.createElement('div'); zb.className = 'zoom-btns';
  zb.innerHTML = '<button type="button" data-z="in" aria-label="Phóng to">＋</button><button type="button" data-z="out" aria-label="Thu nhỏ">－</button><button type="button" data-z="fit" aria-label="Về vừa khung">⤢</button>';
  view.appendChild(zb);
  var st = document.createElement('style');
  st.textContent = '.zoom-btns{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px;z-index:4}' +
    '.zoom-btns button{width:38px;height:38px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(10,18,30,.78);color:#fff;font:700 20px/1 "Be Vietnam Pro",sans-serif;cursor:pointer;touch-action:manipulation}' +
    '.zoom-btns button:focus-visible{outline:3px solid #fbbf24}.view.zoomed{cursor:grab}.view.zoomed.drag{cursor:grabbing}' +
    '.tools button:disabled{opacity:.35;cursor:default}';
  document.head.appendChild(st);

  var W = 1600, H = 900;
  var svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': 'Hố golf vẽ minh họa nhìn từ trên cao để giải thích các giải Hole-in-one, Nearest to the Pin, Nearest to the Line, Longest Drive và thẻ điểm Best Gross, Best Net' }, view);
  el('style', {}, svg).textContent =
    '.t{fill:#e2ecf5;font:500 24px "Be Vietnam Pro",sans-serif}.tt{fill:#fff;font:700 34px Literata,Georgia,serif}.sm{fill:#b8c7dc;font:500 20px "Be Vietnam Pro",sans-serif}' +
    '.lb{fill:#0b1424;font:700 18px "Be Vietnam Pro",sans-serif}.ds{fill:#fff;font:700 22px "Be Vietnam Pro",sans-serif;paint-order:stroke;stroke:#0b1424;stroke-width:6px}' +
    '.cd{fill:#e2ecf5;font:500 21px "Be Vietnam Pro",sans-serif}.cdb{fill:#fff;font:700 22px "Be Vietnam Pro",sans-serif}' +
    'svg.narrow .t{font-size:32px}svg.narrow .tt{font-size:42px}svg.narrow .sm{font-size:28px}svg.narrow .ds{font-size:30px}svg.narrow .lb{font-size:28px}';
  el('rect', { x: -3000, y: -3000, width: 8000, height: 8000, fill: '#0f1a2c' }, svg);

  // ===== khung nhìn (viewBox) =====
  var vb = { x: 0, y: 0, w: W, h: H };
  function setVB() { svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h); view.classList.toggle('zoomed', vb.w < W - 1); }
  function zoom(f, cx, cy) {
    var nw = Math.max(W / 5, Math.min(W, vb.w * f)), nh = nw * H / W;
    if (cx === undefined) { cx = vb.x + vb.w / 2; cy = vb.y + vb.h / 2; }
    vb.x = cx - (cx - vb.x) * nw / vb.w; vb.y = cy - (cy - vb.y) * nh / vb.h; vb.w = nw; vb.h = nh; clampVB(); setVB();
  }
  function clampVB() { vb.x = Math.max(0, Math.min(W - vb.w, vb.x)); vb.y = Math.max(0, Math.min(H - vb.h, vb.y)); }
  function fit() { vb = { x: 0, y: 0, w: W, h: H }; setVB(); }
  function focus(cx, cy, f) { vb.w = W / f; vb.h = H / f; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; clampVB(); setVB(); }
  zb.addEventListener('click', function (e) {
    var b = e.target.closest('[data-z]'); if (!b) return; var z = b.getAttribute('data-z');
    if (z === 'in') zoom(1 / 1.5); else if (z === 'out') zoom(1.5); else fit();
  });
  var drag = null;
  view.addEventListener('pointerdown', function (e) {
    if (vb.w >= W - 1 || e.target.closest('button')) return;
    drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y }; view.classList.add('drag'); try { view.setPointerCapture(e.pointerId); } catch (er) {}
  });
  view.addEventListener('pointermove', function (e) {
    if (!drag) return; var r = svg.getBoundingClientRect(), s = vb.w / r.width;
    vb.x = drag.vx - (e.clientX - drag.x) * s; vb.y = drag.vy - (e.clientY - drag.y) * s; clampVB(); setVB();
  });
  function endDrag() { drag = null; view.classList.remove('drag'); }
  view.addEventListener('pointerup', endDrag); view.addEventListener('pointercancel', endDrag);
  view.addEventListener('wheel', function (e) {
    if (!e.ctrlKey && vb.w >= W - 1) return; // không chiếm cuộn trang khi chưa phóng to
    e.preventDefault(); var r = svg.getBoundingClientRect();
    var cx = vb.x + (e.clientX - r.left) / r.width * vb.w, cy = vb.y + (e.clientY - r.top) / r.height * vb.h;
    zoom(e.deltaY > 0 ? 1.2 : 1 / 1.2, cx, cy);
  }, { passive: false });

  // ===== các lớp =====
  var gHole3 = el('g', {}, svg), gHoleD = el('g', {}, svg), gCard = el('g', {}, svg), gTen = el('g', {}, svg);
  var gMark = el('g', {}, svg), gAnim = el('g', {}, svg);
  var title = tx(svg, 800, 52, '', 'tt', 'middle');

  // ---------- hố par 3 (Hole-in-one, Nearest to the Pin) ----------
  var TEE3 = { x: 170, y: 470 }, PIN = { x: 1445, y: 480 }, PX3 = (PIN.x - TEE3.x) / 160; // 160 m → px/m
  (function () {
    var g = gHole3;
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#1f4d2b' }, g);
    for (var i = 0; i < 26; i++) el('circle', { cx: 60 + (i * 397) % 1540, cy: 110 + (i * 211) % 760, r: 34 + (i % 4) * 9, fill: '#183f22' }, g);
    el('path', { d: 'M120 430 Q600 380 1160 410 Q1500 430 1520 470 Q1500 520 1160 520 Q600 540 120 512 Z', fill: '#2f7a3d' }, g);
    el('ellipse', { cx: 860, cy: 640, rx: 230, ry: 95, fill: '#1e6aa8', stroke: '#7fb8e6', 'stroke-width': 3 }, g);
    tx(g, 860, 648, 'hồ nước', 'sm', 'middle');
    el('ellipse', { cx: 1350, cy: 450, rx: 170, ry: 125, fill: '#3fa34d' }, g); // vành (fringe)
    el('ellipse', { cx: 1350, cy: 450, rx: 150, ry: 108, fill: '#56c463' }, g); // green
    el('ellipse', { cx: 1230, cy: 600, rx: 70, ry: 34, fill: '#e8d9a8' }, g);
    el('ellipse', { cx: 1560, cy: 540, rx: 36, ry: 58, fill: '#e8d9a8' }, g);
    tx(g, 1230, 652, 'bẫy cát', 'sm', 'middle');
    el('rect', { x: TEE3.x - 26, y: TEE3.y - 40, width: 52, height: 80, rx: 8, fill: '#3b8f49', stroke: '#9be3a6', 'stroke-width': 2 }, g);
    tx(g, TEE3.x, TEE3.y + 72, 'bệ phát bóng', 'sm', 'middle');
    tx(g, 1350, 594, 'green', 'sm', 'middle');
    // cờ
    el('circle', { cx: PIN.x, cy: PIN.y, r: 6, fill: '#0b1424' }, g);
    el('line', { x1: PIN.x, y1: PIN.y, x2: PIN.x, y2: PIN.y - 70, stroke: '#f8fafc', 'stroke-width': 4 }, g);
    el('path', { d: 'M' + PIN.x + ' ' + (PIN.y - 70) + ' l44 12 l-44 12 Z', fill: '#ef4444' }, g);
    // thước
    for (var m = 0; m <= 160; m += 40) { var x = TEE3.x + m * PX3; el('line', { x1: x, y1: 830, x2: x, y2: 846, stroke: '#cbd5e1', 'stroke-width': 2 }, g); tx(g, x, 874, m + ' m', 'sm', 'middle'); }
    el('line', { x1: TEE3.x, y1: 838, x2: PIN.x, y2: 838, stroke: '#cbd5e1', 'stroke-width': 2 }, g);
  })();
  function onGreen(p) { var dx = (p.x - 1350) / 150, dy = (p.y - 450) / 108; return dx * dx + dy * dy <= 1; }
  function onFringe(p) { var dx = (p.x - 1350) / 170, dy = (p.y - 450) / 125; return dx * dx + dy * dy <= 1; }
  function inEll(p, cx, cy, rx, ry) { var dx = (p.x - cx) / rx, dy = (p.y - cy) / ry; return dx * dx + dy * dy <= 1; }
  function lie3(p) {
    if (inEll(p, 860, 640, 230, 95)) return 'water';
    if (inEll(p, 1230, 600, 70, 34) || inEll(p, 1560, 540, 36, 58)) return 'bunker';
    if (onGreen(p)) return 'green'; if (onFringe(p)) return 'fringe'; return 'rough';
  }
  var LIE = { water: 'hồ nước', bunker: 'bẫy cát', green: 'trên green', fringe: 'vành green', rough: 'cỏ rough', fairway: 'fairway' };

  // ---------- hố dài (Nearest to the Line, Longest Drive) ----------
  var TEED = { x: 90, y: 450 }, PXD = 1440 / 300, FWH = 18 * PXD; // fairway rộng 36 m
  (function () {
    var g = gHoleD;
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#1f4d2b' }, g);
    for (var i = 0; i < 26; i++) el('circle', { cx: 40 + (i * 433) % 1560, cy: 120 + (i * 173) % 740, r: 30 + (i % 4) * 9, fill: '#183f22' }, g);
    el('rect', { x: TEED.x + 120 * PXD, y: TEED.y - FWH, width: 175 * PXD, height: 2 * FWH, rx: 70, fill: '#3a9147' }, g);
    for (var k = 0; k < 9; k++) el('rect', { x: TEED.x + (120 + k * 20) * PXD, y: TEED.y - FWH, width: 10 * PXD, height: 2 * FWH, fill: 'rgba(255,255,255,.04)' }, g);
    el('ellipse', { cx: TEED.x + 232 * PXD, cy: TEED.y + 6, rx: 34, ry: 26, fill: '#e8d9a8' }, g);
    el('ellipse', { cx: TEED.x + 205 * PXD, cy: TEED.y - FWH - 46, rx: 60, ry: 28, fill: '#e8d9a8' }, g);
    el('rect', { x: TEED.x - 22, y: TEED.y - 36, width: 44, height: 72, rx: 8, fill: '#3b8f49', stroke: '#9be3a6', 'stroke-width': 2 }, g);
    tx(g, TEED.x + 120 * PXD + 10, TEED.y - FWH - 14, 'fairway (cỏ cắt ngắn)', 'sm');
    tx(g, TEED.x + 20, TEED.y - FWH - 120, 'cỏ rough', 'sm');
    for (var m = 0; m <= 300; m += 50) { var x = TEED.x + m * PXD; el('line', { x1: x, y1: 820, x2: x, y2: 836, stroke: '#cbd5e1', 'stroke-width': 2 }, g); tx(g, x, 866, m + ' m', 'sm', 'middle'); }
    el('line', { x1: TEED.x, y1: 828, x2: TEED.x + 300 * PXD, y2: 828, stroke: '#cbd5e1', 'stroke-width': 2 }, g);
  })();
  var lineD = el('line', { x1: TEED.x, y1: TEED.y, x2: TEED.x + 300 * PXD, y2: TEED.y, stroke: '#fde047', 'stroke-width': 3, 'stroke-dasharray': '14 10' }, gHoleD);
  function lieD(p) {
    var m = (p.x - TEED.x) / PXD;
    if (inEll(p, TEED.x + 232 * PXD, TEED.y + 6, 34, 26) || inEll(p, TEED.x + 205 * PXD, TEED.y - FWH - 46, 60, 28)) return 'bunker';
    if (m >= 120 && m <= 295 && Math.abs(p.y - TEED.y) <= FWH) return 'fairway';
    return 'rough';
  }

  // ---------- bóng ----------
  var COL = ['#f8fafc', '#fde047', '#fb923c', '#60a5fa', '#f472b6'];
  var NAMES = ['An', 'Bình', 'Cúc', 'Đức', 'Én'];
  function ballAt(g, p, i, label) {
    el('circle', { cx: p.x + 3, cy: p.y + 4, r: 10, fill: 'rgba(0,0,0,.35)' }, g);
    el('circle', { cx: p.x, cy: p.y, r: 10, fill: COL[i % 5], stroke: '#0b1424', 'stroke-width': 2 }, g);
    if (label) { var b = el('g', {}, g), r = el('rect', { x: p.x + 12, y: p.y - 34, width: label.length * 11 + 14, height: 26, rx: 13, fill: COL[i % 5] }, b), t = tx(b, p.x + 19, p.y - 15, label, 'lb');
      try { var bb = t.getBBox(); if (bb.width) { r.setAttribute('width', bb.width + 14); r.setAttribute('height', bb.height + 6); r.setAttribute('y', bb.y - 3); } } catch (er) {} }
  }

  // ===== trạng thái =====
  var S = { mode: 'ntp', rule: true, one: true, hc: 'whs', who: 'pt', par: 5, shots: [], tries: 0, aces: 0, dots: [] };
  var btn = function (sel) { return Array.prototype.slice.call(tools.querySelectorAll(sel)); };
  function press(attr, val) { btn('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute(attr) === String(val))); }); }

  // ---------- Nearest to the Pin ----------
  var NTP0 = [{ x: 1380, y: 430 }, { x: 1506, y: 488 }, { x: 1550, y: 525 }, { x: 1330, y: 520 }, { x: 905, y: 625 }];
  function newNTP(scripted) {
    var sd = S.who === 'pro' ? 6 : 13;
    S.shots = scripted ? NTP0.slice() : NAMES.map(function () { return { x: PIN.x + gauss() * sd * PX3 * 1.2, y: PIN.y + gauss() * sd * PX3 * 0.8 }; });
  }
  function drawNTP() {
    clear(gMark); title.textContent = 'Nearest to the Pin · hố par 3 · 160 m';
    var best = -1, bd = 1e9, rows = [];
    S.shots.forEach(function (p, i) {
      var d = Math.hypot(p.x - PIN.x, p.y - PIN.y) / PX3, l = lie3(p), ok = S.rule ? l === 'green' : l !== 'water';
      rows.push({ i: i, d: d, l: l, ok: ok }); if (ok && d < bd) { bd = d; best = i; }
    });
    rows.forEach(function (r) {
      var p = S.shots[r.i];
      el('line', { x1: PIN.x, y1: PIN.y, x2: p.x, y2: p.y, stroke: r.ok ? (r.i === best ? '#fde047' : 'rgba(255,255,255,.7)') : 'rgba(248,113,113,.8)', 'stroke-width': r.i === best ? 4 : 2, 'stroke-dasharray': r.ok ? '' : '8 6' }, gMark);
      ballAt(gMark, p, r.i, NAMES[r.i] + ' · ' + fmt(r.d) + ' m' + (r.ok ? '' : ' ✗'));
    });
    rows.sort(function (a, b) { return a.d - b.d; });
    readout('<b>Nearest to the Pin</b> (gần cờ nhất) – mỗi người một cú phát bóng trên hố par 3 được chỉ định. ' +
      (S.rule ? 'Luật thường gặp: <b>bóng phải dừng trên green</b>; bóng ở vành green, bẫy cát hay hồ nước đều không tính.' : 'Bạn đã <b>tắt</b> luật “phải nằm trên green”: chỉ loại bóng xuống hồ.') +
      '<br>' + rows.map(function (r) { return (r.i === best ? '🏆 ' : '') + '<b>' + NAMES[r.i] + '</b> ' + fmt(r.d) + ' m, ' + LIE[r.l] + (r.ok ? '' : ' (không tính)'); }).join(' · ') +
      (best >= 0 ? '<br>Người thắng: <span class="big">' + NAMES[best] + ' – ' + fmt(bd) + ' m</span>' : '<br>Không ai đủ điều kiện: giải để trống hoặc dồn sang lần sau (tùy điều lệ).'));
  }

  // ---------- Nearest to the Line / Longest Drive ----------
  var NTL0 = [{ m: 160, off: -4.2 }, { m: 232, off: 0.6 }, { m: 205, off: 9.5 }, { m: 168, off: 27 }, { m: 194, off: -1.8 }];
  var LD0 = [{ m: 214, off: -6 }, { m: 249, off: 24 }, { m: 236, off: 8 }, { m: 191, off: -2 }, { m: 228, off: -15 }];
  function newD(scripted) {
    var base = S.who === 'pro' ? 272 : 196, sd = S.who === 'pro' ? 9 : 22, sw = S.who === 'pro' ? 10 : 17;
    if (scripted) { S.shots = (S.mode === 'ntl' ? NTL0 : LD0).map(function (o) { return { x: TEED.x + o.m * PXD, y: TEED.y + o.off * PXD }; }); return; }
    S.shots = NAMES.map(function () { var m = Math.min(298, base + gauss() * sd); return { x: TEED.x + m * PXD, y: TEED.y + gauss() * sw * PXD }; });
  }
  function drawD() {
    clear(gMark); var ntl = S.mode === 'ntl';
    lineD.style.display = ntl ? '' : 'none';
    title.textContent = ntl ? 'Nearest to the Line · vạch vàng giữa fairway' : 'Longest Drive · phát bóng xa nhất';
    var best = -1, bv = ntl ? 1e9 : -1, rows = [];
    S.shots.forEach(function (p, i) {
      var m = (p.x - TEED.x) / PXD, off = Math.abs(p.y - TEED.y) / PXD, l = lieD(p), ok = S.rule ? l === 'fairway' : true;
      var v = ntl ? off : m; rows.push({ i: i, m: m, off: off, l: l, ok: ok });
      if (ok && (ntl ? v < bv : v > bv)) { bv = v; best = i; }
    });
    rows.forEach(function (r) {
      var p = S.shots[r.i];
      if (ntl) el('line', { x1: p.x, y1: TEED.y, x2: p.x, y2: p.y, stroke: r.ok ? (r.i === best ? '#fde047' : '#fff') : '#f87171', 'stroke-width': r.i === best ? 4 : 2, 'stroke-dasharray': r.ok ? '' : '8 6' }, gMark);
      else el('path', { d: 'M' + TEED.x + ' ' + TEED.y + ' Q' + ((TEED.x + p.x) / 2) + ' ' + (Math.min(TEED.y, p.y) - 150) + ' ' + p.x + ' ' + p.y, fill: 'none', stroke: r.ok ? (r.i === best ? '#fde047' : 'rgba(255,255,255,.55)') : 'rgba(248,113,113,.8)', 'stroke-width': r.i === best ? 4 : 2, 'stroke-dasharray': r.ok ? '' : '8 6' }, gMark);
      ballAt(gMark, p, r.i, NAMES[r.i] + ' · ' + (ntl ? fmt(r.off) + ' m' : Math.round(r.m) + ' m') + (r.ok ? '' : ' ✗'));
    });
    rows.sort(function (a, b) { return ntl ? a.off - b.off : b.m - a.m; });
    readout((ntl ? '<b>Nearest to the Line</b> – đo khoảng cách vuông góc từ bóng tới vạch kẻ giữa fairway; giải thưởng cho cú phát bóng <b>thẳng</b> nhất. '
      : '<b>Longest Drive</b> – đo từ bệ phát bóng tới chỗ bóng dừng; giải thưởng cho cú phát bóng <b>xa</b> nhất. ') +
      (S.rule ? 'Luật thường gặp: <b>bóng phải dừng trên fairway</b>; bóng vào rough hay bẫy cát không tính, dù xa hay sát vạch đến đâu.' : 'Bạn đã <b>tắt</b> luật “phải nằm trên fairway”: thử xem người thắng đổi thế nào.') +
      '<br>' + rows.map(function (r) { return (r.i === best ? '🏆 ' : '') + '<b>' + NAMES[r.i] + '</b> ' + (ntl ? fmt(r.off) + ' m lệch' : Math.round(r.m) + ' m') + ', ' + LIE[r.l] + (r.ok ? '' : ' (không tính)'); }).join(' · ') +
      (best >= 0 ? '<br>Người thắng: <span class="big">' + NAMES[best] + ' – ' + (ntl ? fmt(bv) + ' m' : Math.round(bv) + ' m') + '</span>' : ''));
  }

  // ---------- Hole-in-one ----------
  var ODDS = { pt: 12500, pro: 2500 };
  function drawHIO() {
    clear(gMark); title.textContent = 'Hole-in-one · một cú từ bệ phát bóng vào thẳng lỗ';
    var sd = S.who === 'pro' ? 7 : 14;
    S.dots.forEach(function (d) { el('circle', { cx: d.x, cy: d.y, r: d.ace ? 12 : 3.2, fill: d.ace ? '#fde047' : 'rgba(255,255,255,.55)', stroke: d.ace ? '#0b1424' : 'none' }, gMark); });
    var o = ODDS[S.who], exp = S.tries / o, yrs = Math.round(o / (4 * 52));
    readout('<b>Hole-in-one</b>: cú đánh <b>đầu tiên</b> từ bệ phát bóng rơi thẳng vào lỗ (đường kính lỗ 108 mm). Tỉ lệ ước tính của các công ty bảo hiểm giải thưởng: khoảng <b>1/' + num(o) + '</b> cú cho ' + (S.who === 'pro' ? 'tay golf chuyên nghiệp' : 'người chơi phong trào') + '.' +
      '<br>Bạn đã thử <b>' + num(S.tries) + '</b> cú · vào lỗ <b>' + S.aces + '</b> lần · kỳ vọng ≈ ' + fmt(exp, exp < 1 ? 2 : 1) + ' lần.' +
      '<br>Ví dụ giả định: chơi 1 vòng mỗi tuần, mỗi vòng 4 hố par 3 → khoảng ' + yrs + ' năm mới “đến lượt” một lần, tính theo trung bình.' +
      (S.aces ? '<br><span class="big">Bạn đã có ' + S.aces + ' Hole-in-one! Theo truyền thống, người ghi được phải mời cả câu lạc bộ một chầu.</span>' : ''));
    return sd;
  }
  function tryShots(n) {
    var o = ODDS[S.who], sd = S.who === 'pro' ? 7 : 14, ace = 0;
    for (var i = 0; i < n; i++) {
      var a = Math.random() < 1 / o, p = a ? { x: PIN.x, y: PIN.y } : { x: PIN.x + gauss() * sd * PX3 * 1.3, y: PIN.y + gauss() * sd * PX3 * 0.8 };
      if (a) ace++; if (S.dots.length < 3000 || a) S.dots.push({ x: p.x, y: p.y, ace: a });
    }
    S.tries += n; S.aces += ace; drawHIO();
    verdict(ace ? '⛳ HOLE-IN-ONE!' : (n === 1 ? 'Chưa vào. Thử lại?' : num(n) + ' cú, ' + (ace || 'không') + ' lần vào lỗ'), ace ? 'good' : '');
  }
  var raf = 0;
  function playAce() {
    cancelAnimationFrame(raf); clear(gAnim); setMode('hio', true);
    var land = { x: PIN.x - 3.2 * PX3, y: PIN.y + 6 }, t0 = performance.now(), T1 = 2200, T2 = 1300;
    var sh = el('ellipse', { rx: 9, ry: 5, fill: 'rgba(0,0,0,.4)' }, gAnim), b = el('circle', { r: 10, fill: '#fff', stroke: '#0b1424', 'stroke-width': 2 }, gAnim);
    var tr = el('path', { fill: 'none', stroke: 'rgba(255,255,255,.6)', 'stroke-width': 3, 'stroke-dasharray': '6 8' }, gAnim), d = '';
    function step(now) {
      var u = (now - t0), x, y, h;
      if (u < T1) { var s = u / T1; x = TEE3.x + (land.x - TEE3.x) * s; y = TEE3.y + (land.y - TEE3.y) * s; h = Math.sin(Math.PI * s) * 260; }
      else { var v = Math.min(1, (u - T1) / T2), e = 1 - (1 - v) * (1 - v); x = land.x + (PIN.x - land.x) * e; y = land.y + (PIN.y - land.y) * e; h = Math.max(0, Math.sin(Math.PI * Math.min(1, v * 3)) * 14 * (1 - v)); }
      d += (d ? ' L' : 'M') + x.toFixed(1) + ' ' + (y - h).toFixed(1); tr.setAttribute('d', d);
      sh.setAttribute('cx', x); sh.setAttribute('cy', y + 4); b.setAttribute('cx', x); b.setAttribute('cy', y - h); b.setAttribute('r', 10 + h / 40);
      if (u < T1 + T2) raf = requestAnimationFrame(step);
      else { b.setAttribute('r', 0); sh.setAttribute('rx', 0); verdict('⛳ HOLE-IN-ONE! Bóng rơi trước cờ ~3 m rồi lăn vào lỗ', 'good'); }
    }
    raf = requestAnimationFrame(step);
  }

  // ---------- Thẻ điểm ----------
  var PAR = [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 3, 5, 4, 4, 3, 4, 4, 5];
  var SI = [7, 3, 15, 11, 1, 9, 17, 5, 13, 8, 16, 4, 2, 12, 18, 6, 14, 10];
  var PEO = [3, 6, 9, 11, 14, 18]; // 6 hố bí mật của New Peoria (2 par 3, 2 par 4, 2 par 5)
  var PL = [{ n: 'An', hc: 6, s: [4, 5, 3, 5, 4, 4, 3, 5, 5, 4, 3, 5, 5, 4, 3, 5, 4, 5] },
            { n: 'Bình', hc: 18, s: [5, 6, 4, 6, 5, 6, 4, 5, 6, 5, 4, 6, 5, 5, 4, 4, 5, 5] },
            { n: 'Cúc', hc: 28, s: [6, 5, 4, 7, 6, 5, 4, 6, 6, 6, 4, 7, 6, 6, 4, 6, 5, 7] },
            { n: 'Đức', hc: 12, s: [5, 4, 4, 6, 5, 4, 4, 5, 5, 5, 3, 6, 5, 5, 4, 5, 5, 5] }];
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function calc() {
    return PL.map(function (p) {
      var g = sum(p.s), b9 = sum(p.s.slice(9)), hc = p.hc;
      if (S.hc === 'peo') { var ps = sum(PEO.map(function (h) { return Math.min(p.s[h - 1], 2 * PAR[h - 1]); })); hc = Math.max(0, Math.round((ps * 3 - 72) * 0.8)); }
      var stb = 0; p.s.forEach(function (x, i) { var r = Math.floor(p.hc / 18) + (SI[i] <= p.hc % 18 ? 1 : 0); stb += Math.max(0, 2 + PAR[i] + r - x); });
      return { n: p.n, g: g, hc: hc, net: g - hc, b9: b9 - hc / 2, stb: stb, s: p.s };
    });
  }
  function drawCard() {
    clear(gCard); title.textContent = 'Thẻ điểm 18 hố · Best Gross, Best Net, Stableford';
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#0f1a2c' }, gCard);
    var R = calc(), x0 = 40, cw = 56, nx = 190, y0 = 110, rh = 62, tx0 = x0 + nx + 18 * cw;
    el('rect', { x: x0, y: y0, width: tx0 - x0 + 4 * 72, height: rh * 6, rx: 14, fill: '#f8fafc' }, gCard);
    for (var i = 0; i < 18; i++) {
      var cx = x0 + nx + i * cw + cw / 2, peo = S.hc === 'peo' && PEO.indexOf(i + 1) >= 0;
      if (peo) el('rect', { x: cx - cw / 2, y: y0, width: cw, height: rh * 6, fill: 'rgba(251,191,36,.35)' }, gCard);
      tx(gCard, cx, y0 + 40, String(i + 1), 'lbx', 'middle').setAttribute('style', 'fill:#0b1424;font:700 22px "Be Vietnam Pro",sans-serif');
      tx(gCard, cx, y0 + rh + 40, String(PAR[i]), '', 'middle').setAttribute('style', 'fill:#475569;font:600 22px "Be Vietnam Pro",sans-serif');
    }
    var hd = ['Gross', 'HC', 'Net', 'Stbl'];
    hd.forEach(function (h, j) { tx(gCard, tx0 + j * 72 + 36, y0 + 40, h, '', 'middle').setAttribute('style', 'fill:#0b1424;font:700 20px "Be Vietnam Pro",sans-serif'); });
    tx(gCard, x0 + 16, y0 + 40, 'Hố', '').setAttribute('style', 'fill:#0b1424;font:700 22px "Be Vietnam Pro",sans-serif');
    tx(gCard, x0 + 16, y0 + rh + 40, 'Par 72', '').setAttribute('style', 'fill:#475569;font:600 22px "Be Vietnam Pro",sans-serif');
    // xếp hạng
    var byG = R.slice().sort(function (a, b) { return a.g - b.g; }), bg = byG[0];
    var pool = R.filter(function (r) { return !(S.one && r === bg); });
    pool.sort(function (a, b) { return a.net - b.net || a.b9 - b.b9; });
    var bn = pool[0], tie = pool[1] && pool[1].net === bn.net;
    var bs = R.slice().sort(function (a, b) { return b.stb - a.stb; })[0];
    R.forEach(function (r, k) {
      var y = y0 + rh * (k + 2);
      el('line', { x1: x0, y1: y, x2: tx0 + 4 * 72, y2: y, stroke: '#cbd5e1', 'stroke-width': 1.5 }, gCard);
      tx(gCard, x0 + 16, y + 40, r.n, '').setAttribute('style', 'fill:#0b1424;font:700 23px "Be Vietnam Pro",sans-serif');
      r.s.forEach(function (x, i) {
        var cx = x0 + nx + i * cw + cw / 2, dlt = x - PAR[i];
        if (dlt < 0) el('circle', { cx: cx, cy: y + 32, r: 19, fill: 'none', stroke: '#dc2626', 'stroke-width': 2.5 }, gCard);
        if (dlt > 0) el('rect', { x: cx - 18, y: y + 14, width: 36, height: 36, fill: 'none', stroke: dlt > 1 ? '#1d4ed8' : '#64748b', 'stroke-width': 2 }, gCard);
        tx(gCard, cx, y + 40, String(x), '', 'middle').setAttribute('style', 'fill:#0b1424;font:600 22px "Be Vietnam Pro",sans-serif');
      });
      [r.g, r.hc, r.net, S.hc === 'whs' ? r.stb : '–'].forEach(function (v, j) {
        var on = (j === 0 && r === bg) || (j === 2 && r === bn) || (j === 3 && S.hc === 'whs' && r === bs);
        if (on) el('rect', { x: tx0 + j * 72 + 4, y: y + 8, width: 64, height: 46, rx: 10, fill: j === 0 ? '#fde047' : j === 2 ? '#86efac' : '#93c5fd' }, gCard);
        tx(gCard, tx0 + j * 72 + 36, y + 40, String(v), '', 'middle').setAttribute('style', 'fill:#0b1424;font:' + (on ? 800 : 600) + ' 23px "Be Vietnam Pro",sans-serif');
      });
    });
    el('line', { x1: tx0, y1: y0, x2: tx0, y2: y0 + rh * 6, stroke: '#94a3b8', 'stroke-width': 2 }, gCard);
    el('line', { x1: x0 + nx, y1: y0, x2: x0 + nx, y2: y0 + rh * 6, stroke: '#94a3b8', 'stroke-width': 2 }, gCard);
    var ly = y0 + rh * 6 + 46;
    tx(gCard, x0, ly, '○ đỏ = dưới par (birdie)   □ xám = bogey   □ xanh = double bogey trở lên' + (S.hc === 'peo' ? '   ▮ vàng = 6 hố bí mật New Peoria' : ''), 'sm');
    tx(gCard, x0, ly + 52, '🏆 Best Gross: ' + bg.n + ' ' + bg.g + ' gậy', 't');
    tx(gCard, x0 + 470, ly + 52, '🏆 Best Net: ' + bn.n + ' ' + bn.net + (tie ? ' (hòa ' + pool[1].n + ', thắng nhờ 9 hố sau)' : ''), 't');
    if (S.hc === 'whs') tx(gCard, x0 + 1150, ly + 52, '🏆 Stableford: ' + bs.n + ' ' + bs.stb + ' điểm', 't');
    var pe = S.hc === 'peo';
    readout('<b>Gross</b> = tổng số gậy thật. <b>Net</b> = Gross trừ <b>handicap</b> (HC – số gậy được chấp theo trình độ). ' +
      (pe ? '<b>New Peoria</b>: ai cũng chưa có handicap; ban tổ chức bí mật chọn <b>6 hố</b> (tô vàng), cộng điểm 6 hố đó × 3, trừ par 72, nhân 0,8 ra HC. Cùng thẻ điểm, kết quả đổi hẳn – có phần may rủi.'
        : 'Handicap ở đây là chỉ số chính thức (Hệ thống Handicap Thế giới – WHS). Stableford chấm điểm từng hố sau khi chấp gậy: par = 2 điểm, birdie = 3, bogey = 1.') +
      '<br>' + (S.one ? '<b>Mỗi người một giải</b>: ' + bg.n + ' đã nhận Best Gross nên không xét Best Net.' : 'Bạn cho phép <b>một người nhận hai giải</b>: xem ' + bg.n + ' có “ẵm” cả Best Net không.') +
      (tie ? ' Hai người bằng Net → so <b>9 hố sau</b> (countback), rồi 6, 3, hố cuối.' : '') +
      '<br><span class="big">Best Gross ' + bg.n + ' (' + bg.g + ') · Best Net ' + bn.n + ' (' + bn.net + ')</span>');
  }

  // ---------- Tên điểm ----------
  var TEN = [[-4, 'Condor', 'kền kền khoang cổ – cực hiếm'], [-3, 'Albatross', 'hải âu lớn – Mỹ gọi double eagle'], [-2, 'Eagle', 'đại bàng'], [-1, 'Birdie', '“một cú như chim”'], [0, 'Par', 'số gậy chuẩn'], [1, 'Bogey', 'hơn par 1 gậy'], [2, 'Double bogey', 'hơn par 2 gậy']];
  function bird(g, x, y, s, c) {
    el('path', { d: 'M' + (x - 40 * s) + ' ' + (y - 6 * s) + ' Q' + (x - 18 * s) + ' ' + (y - 26 * s) + ' ' + x + ' ' + y + ' Q' + (x + 18 * s) + ' ' + (y - 26 * s) + ' ' + (x + 40 * s) + ' ' + (y - 6 * s), fill: 'none', stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  }
  function drawTen() {
    clear(gTen); title.textContent = 'Tên điểm trên một hố par ' + S.par;
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#0f1a2c' }, gTen);
    var y = 120, rh = 96;
    TEN.forEach(function (r, k) {
      var sc = S.par + r[0], ok = sc >= 1, yy = y + k * rh, hio = sc === 1;
      el('rect', { x: 120, y: yy, width: 1360, height: rh - 12, rx: 18, fill: ok ? (r[0] < 0 ? 'rgba(253,224,71,.14)' : 'rgba(255,255,255,.06)') : 'rgba(255,255,255,.02)', stroke: hio ? '#fde047' : 'rgba(255,255,255,.15)', 'stroke-width': hio ? 4 : 1.5 }, gTen);
      if (r[0] < 0) for (var b = 0; b < -r[0]; b++) bird(gTen, 220 + b * 70, yy + 52, 0.8 + 0.12 * -r[0], ok ? '#fde047' : '#475569');
      tx(gTen, 560, yy + 54, (r[0] > 0 ? '+' : r[0] < 0 ? '−' : '±') + Math.abs(r[0]), 'tt', 'middle').style.opacity = ok ? 1 : .3;
      var t = tx(gTen, 640, yy + 54, r[1] + (ok ? ' = ' + sc + ' gậy' : ' – không thể trên hố par ' + S.par), 't'); t.style.opacity = ok ? 1 : .35; t.style.fontWeight = 700;
      var s2 = tx(gTen, 1060, yy + 54, hio ? '⛳ đồng thời là Hole-in-one' : r[2], 'sm'); s2.style.opacity = ok ? 1 : .35; if (hio) s2.style.fill = '#fde047';
    });
    readout('Tên điểm tính theo <b>par</b> của hố. Chơi trên hố par ' + S.par + ': ' + (S.par === 3 ? '<b>Hole-in-one chính là eagle</b>; không thể có albatross hay condor.' : S.par === 4 ? '<b>Hole-in-one chính là albatross</b> – tức là phát bóng một cú hơn 250–300 m vào lỗ.' : 'albatross là 2 gậy (như cú của Gene Sarazen năm 1935), <b>condor</b> là Hole-in-one trên par 5 – mới chỉ vài lần được ghi nhận, chưa lần nào ở giải chuyên nghiệp.') +
      '<br>Giải “Eagle”, “Birdie” ở giải phong trào thường trao cho người có eagle/birdie (hoặc nhiều birdie nhất); ở Masters, mỗi eagle được tặng một đôi cốc pha lê.');
  }

  // ===== điều phối =====
  var ROW = { thu: '[data-act]', rule: '[data-rule]', one: '[data-one]', hc: '[data-hc]', who: '[data-who]', par: '[data-par]' };
  var USE = { hio: ['thu', 'who'], ntp: ['thu', 'rule', 'who'], ntl: ['thu', 'rule', 'who'], ld: ['thu', 'rule', 'who'], card: ['one', 'hc'], ten: ['par'] };
  function enable() {
    Object.keys(ROW).forEach(function (k) { btn(ROW[k]).forEach(function (b) { b.disabled = USE[S.mode].indexOf(k) < 0; }); });
    btn('[data-act]').forEach(function (b) {
      var a = b.getAttribute('data-act');
      if (a === 'one1' || a === 'many' || a === 'ace') b.disabled = S.mode !== 'hio';
      if (a === 'new') b.disabled = !(S.mode === 'ntp' || S.mode === 'ntl' || S.mode === 'ld');
    });
  }
  function render() {
    gHole3.style.display = (S.mode === 'hio' || S.mode === 'ntp') ? '' : 'none';
    gHoleD.style.display = (S.mode === 'ntl' || S.mode === 'ld') ? '' : 'none';
    gCard.style.display = S.mode === 'card' ? '' : 'none'; gTen.style.display = S.mode === 'ten' ? '' : 'none';
    if (S.mode !== 'hio') { cancelAnimationFrame(raf); clear(gAnim); }
    if (S.mode === 'ntp') drawNTP(); else if (S.mode === 'ntl' || S.mode === 'ld') drawD(); else if (S.mode === 'hio') drawHIO();
    else { clear(gMark); if (S.mode === 'card') drawCard(); else drawTen(); }
    press('data-rule', S.rule ? '1' : '0'); press('data-one', S.one ? '1' : '0'); press('data-hc', S.hc); press('data-who', S.who); press('data-par', S.par); press('data-mode', S.mode);
    var rb = tools.querySelector('[data-rule]'); if (rb) rb.textContent = S.mode === 'ntp' ? '✔ Bóng phải nằm trên green' : '✔ Bóng phải nằm trên fairway';
    enable();
  }
  function setMode(m, keep) {
    if (S.mode !== m || !keep) { S.mode = m; vd.className = 'verdict'; if (m === 'ntp') newNTP(true); if (m === 'ntl' || m === 'ld') newD(true); }
    render(); if (!keep) home();
  }
  tools.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.hasAttribute('data-mode')) { setMode(b.getAttribute('data-mode')); return; }
    if (b.hasAttribute('data-rule')) { S.rule = !S.rule; render(); return; }
    if (b.hasAttribute('data-one')) { S.one = !S.one; render(); return; }
    if (b.hasAttribute('data-hc')) { S.hc = b.getAttribute('data-hc'); render(); return; }
    if (b.hasAttribute('data-who')) { S.who = b.getAttribute('data-who'); S.tries = 0; S.aces = 0; S.dots = []; if (S.mode !== 'hio') { if (S.mode === 'ntp') newNTP(false); else newD(false); } render(); return; }
    if (b.hasAttribute('data-par')) { S.par = +b.getAttribute('data-par'); render(); return; }
    var a = b.getAttribute('data-act');
    if (a === 'new') { if (S.mode === 'ntp') newNTP(false); else newD(false); render(); }
    if (a === 'one1') tryShots(1);
    if (a === 'many') tryShots(1000);
    if (a === 'ace') playAce();
  });
  document.addEventListener('guide:cue', function (e) {
    var c = e.detail;
    if (c === 'open' || c === 'ace') { playAce(); return; }
    if (c === 'odds') { setMode('hio'); tryShots(1000); return; }
    if (c === 'hio' || c === 'ntp' || c === 'ntl' || c === 'ld' || c === 'card' || c === 'ten') { setMode(c); return; }
    if (c === 'ntp-rule') { S.rule = false; setMode('ntp'); S.rule = false; render(); focus(1440, 480, 2.2); verdict('Tắt luật “trên green”: người thắng đổi!', 'bad'); return; }
    if (c === 'peoria') { S.hc = 'peo'; setMode('card'); return; }
    if (c === 'double') { S.one = false; S.hc = 'whs'; setMode('card'); return; }
    if (c === 'sarazen') { S.par = 5; setMode('ten'); return; }
    if (c === 'condor') { S.par = 5; setMode('ten'); focus(700, 170, 1.8); return; }
    if (c === 'albatross4') { S.par = 4; setMode('ten'); return; }
    if (c === 'zoom-green') { setMode('ntp', true); focus(1440, 470, 2.4); return; }
  });
  function isNarrow() { return view.clientWidth < 600; }
  function home() {
    if (!isNarrow()) { fit(); return; }
    var F = { ntp: [1330, 470, 2], hio: [1000, 470, 1.25], ntl: [TEED.x + 205 * PXD, 450, 1.7], ld: [TEED.x + 215 * PXD, 450, 1.7], card: [470, 330, 1.7], ten: [760, 420, 1.3] }[S.mode];
    focus(F[0], F[1], F[2]);
  }
  zb.querySelector('[data-z="fit"]').addEventListener('click', function (e) { e.stopPropagation(); home(); });
  function narrow() { svg.classList.toggle('narrow', isNarrow()); }
  window.addEventListener('resize', narrow); narrow();
  newNTP(true); render(); home();
})();
