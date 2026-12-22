/* Phần dùng chung cho các sân minh họa SVG viết từ 22/12/2026 (tennis, khiêu vũ, nhảy cầu, dù lượn, lướt sóng và loạt 13 bài bản 3.4.0).
   var K = SanKhau({label, hint}) → hình vẽ trong khung 1060 × 900 (K.svg); bảng chữ HTML (K.board) nằm bên phải khi màn hình rộng,
   tự chuyển xuống dưới hình khi hẹp. K.loop(fn(dt, now)) chạy theo thời gian thực; K.cue(fn) nhận nút ▶ trong bài.
   Từ bản 3.4.0: K.actor (chấm người chơi có chữ), K.arrow (mũi tên), K.movie (phim ngắn theo mốc thời gian, tốc độ K.speed)
   (Từ bản 3.5.0: o.chuaCho = true → nhãn kết luận nằm ở chân bảng chữ khi màn hình rộng, và có dải trống riêng phía trên hình khi hẹp, không che tiêu đề.)
   và K.cueButtons() – nút ▶ trong bài có data-cue="x" sẽ bấm hộ nút công cụ có thuộc tính data-…="x". */
window.SanKhau = function (o) {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  var NS = 'http://www.w3.org/2000/svg', K = { view: view, tools: tools, narrow: false };
  K.el = function (n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  K.set = function (e, a) { for (var k in a) e.setAttribute(k, a[k]); return e; };
  K.txt = function (p, a, t) { var e = K.el('text', a, p); e.textContent = t; return e; };
  K.fmt = function (x, d) { return x.toFixed(d == null ? 1 : d).replace('.', ','); };
  K.clear = function (g) { while (g.firstChild) g.removeChild(g.firstChild); };
  var st = document.createElement('style');
  st.textContent = '.sk-t{fill:#dbe6f5;font:600 22px "Be Vietnam Pro",sans-serif}.sk-s{fill:#9fb2cf;font:500 18px "Be Vietnam Pro",sans-serif}.sk-y{fill:#fde68a}.sk-d{fill:#0f1a2c;font:700 17px "Be Vietnam Pro",sans-serif}' +
    '.view>svg.hep .sk-t{font-size:30px}.view>svg.hep .sk-s{font-size:26px}.view>svg.hep .sk-d{font-size:20px}' +
    '.sk-bang{position:absolute;right:1.6%;top:4%;bottom:7%;width:31%;overflow:auto;background:#16233a;border:1px solid #2a3b5c;border-radius:14px;padding:14px 16px;font-size:.9rem;line-height:1.5;color:#dbe6f5;touch-action:pan-y}' +
    '.sk-bang.duoi{position:static;width:auto;margin:10px 12px 0;overflow:visible}.sk-bang h3{margin:0 0 6px;font-size:1rem;color:#fff}.sk-bang p{margin:.35em 0}.sk-bang .to{font:700 1.9rem/1.2 "Be Vietnam Pro",sans-serif;color:#fde68a;margin:.1em 0}' +
    '.sk-duoi{margin:8px 14px 0;font-size:.75rem;color:#9fb2cf}@media(max-width:560px){.view .verdict{font-size:.78rem;padding:5px 11px;top:6px}}.sk-bang table{width:100%;border-collapse:collapse;margin:.4em 0}.sk-bang td,.sk-bang th{padding:3px 5px;text-align:center;border-bottom:1px solid #2a3b5c;font-weight:500}.sk-bang th{color:#9fb2cf;font-size:.8rem}.sk-bang td:first-child,.sk-bang th:first-child{text-align:left}.sk-bang s{opacity:.45}.sk-bang .nh{color:#9fb2cf;font-size:.84rem}.sk-bang .ok{color:#6ee7a8}.sk-bang .xau{color:#fca5a5}' +
    (o.chuaCho ? '.view .verdict{left:82.9%;top:auto;bottom:10%}.view .verdict.hep{left:50%;bottom:auto;top:3px;width:max-content;max-width:94%}' : '');
  document.head.appendChild(st);
  K.svg = K.el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': o.label }, view);
  K.el('rect', { y: -90, width: 1600, height: 990, fill: '#0f1a2c' }, K.svg);
  K.board = document.createElement('div'); K.board.className = 'sk-bang'; view.appendChild(K.board);
  var vd = document.createElement('div'), vt; vd.className = 'verdict'; view.appendChild(vd);
  K.verdict = function (t, c) { vd.textContent = t; vd.className = 'verdict on ' + (K.narrow ? 'hep ' : '') + (c || ''); clearTimeout(vt); vt = setTimeout(function () { vd.className = 'verdict'; }, 4200); };
  K.quiet = function () { clearTimeout(vt); vd.className = 'verdict'; };
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = o.hint; view.appendChild(hint);
  K.say = function (h) { out.innerHTML = h; };
  K.press = function (attr, v) { tools.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === String(v) ? 'true' : 'false'); }); };
  K.toggle = function (b) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); return on; };
  /* map: {'data-x': function(giá trị, nút)} – nút nào có thuộc tính nào thì gọi hàm tương ứng */
  K.on = function (map) { tools.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; for (var k in map) if (b.hasAttribute(k)) { map[k](b.getAttribute(k), b); return; } }); };
  K.cue = function (fn) { document.addEventListener('guide:cue', function (e) { fn(e.detail); }); };
  K.click = function (sel) { var b = tools.querySelector(sel); if (b) b.click(); };
  /* người chơi / vật thể: chấm tròn có chữ, .at(x, y) để đặt chỗ */
  K.actor = function (p, color, label, r, dark) {
    var g = K.el('g', {}, p); K.el('circle', { r: r || 17, fill: color, stroke: '#0f1a2c', 'stroke-width': 2.5 }, g);
    if (label) { var t = K.txt(g, { y: 6, 'text-anchor': 'middle', style: 'font:700 ' + ((r || 17) < 15 ? 13 : 16) + 'px "Be Vietnam Pro",sans-serif;fill:' + (dark ? '#fff' : '#0f1a2c') }, label); g.label = t; }
    g.at = function (x, y) { g.x = x; g.y = y; g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); return g; };
    g.show = function (on) { g.style.display = on ? '' : 'none'; return g; };
    return g.at(0, 0);
  };
  K.arrow = function (p, x1, y1, x2, y2, color, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 6 + (w || 4) * 2, g = K.el('g', { stroke: color || '#fde68a', 'stroke-width': w || 4, fill: 'none', 'stroke-linecap': 'round' }, p);
    K.el('path', { d: 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, 'stroke-dasharray': dash || 'none' }, g);
    K.el('path', { d: 'M' + (x2 - h * Math.cos(a - .5)) + ' ' + (y2 - h * Math.sin(a - .5)) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - h * Math.cos(a + .5)) + ' ' + (y2 - h * Math.sin(a + .5)) }, g); return g;
  };
  /* phim ngắn: {T: giây, map: fn(x, y) → [px, py], paths: [[actor, [[t, x, y], …]], …], events: [[t, fn], …], tick: fn(t), done: fn} */
  var mv = null, mt = 0, mi = 0, mloop = false; K.speed = 1;
  function where(P, t) { var n = P.length; if (t <= P[0][0]) return [P[0][1], P[0][2]]; for (var i = 1; i < n; i++) if (t <= P[i][0]) { var a = P[i - 1], b = P[i], u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]); return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; } return [P[n - 1][1], P[n - 1][2]]; }
  function frame() { mv.paths.forEach(function (p) { var q = where(p[1], mt); if (mv.map) q = mv.map(q[0], q[1]); p[0].at(q[0], q[1]); }); if (mv.tick) mv.tick(mt); while (mv && mv.events && mi < mv.events.length && mv.events[mi][0] <= mt) { var f = mv.events[mi++][1]; f(); } }
  K.stop = function () { mv = null; };
  K.movie = function (m) { mv = m; m.paths = m.paths || []; mt = 0; mi = 0; frame(); if (!mloop) { mloop = true; K.loop(function (dt) { if (!mv) return; var m0 = mv; mt = Math.max(0, Math.min(mv.T, mt + dt * K.speed)); frame(); if (mv === m0 && mt >= m0.T) { mv = null; if (m0.done) m0.done(); } }); } };
  K.cueButtons = function () { K.cue(function (c) { var L = tools.querySelectorAll('button'); for (var i = 0; i < L.length; i++) for (var j = 0; j < L[i].attributes.length; j++) { var a = L[i].attributes[j]; if (a.name.indexOf('data-') === 0 && a.value === c) { if (/^data-(layer|gel|bu)$/.test(a.name) && L[i].getAttribute('aria-pressed') === 'true') return; L[i].click(); return; } } }); };
  function layout() {
    K.narrow = view.clientWidth < 820; K.svg.classList.toggle('hep', K.narrow); K.board.classList.toggle('duoi', K.narrow);
    K.svg.setAttribute('viewBox', !K.narrow ? '0 0 1600 900' : o.chuaCho ? '0 -90 1060 990' : '0 0 1060 900'); view.style.aspectRatio = !K.narrow ? '' : o.chuaCho ? '1060/990' : '1060/900';
    hint.classList.toggle('sk-duoi', K.narrow); if (K.narrow) { view.parentNode.insertBefore(K.board, view.nextSibling); view.parentNode.insertBefore(hint, K.board); } else { view.insertBefore(K.board, vd); view.appendChild(hint); }
  }
  window.addEventListener('resize', layout); layout();
  K.loop = function (fn) { var last = performance.now(); function f(now) { var dt = Math.min(0.25, (now - last) / 1000); last = now; fn(dt, now); requestAnimationFrame(f); } requestAnimationFrame(f); };
  return K;
};
