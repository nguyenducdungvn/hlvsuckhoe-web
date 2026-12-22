/* Phần dùng chung cho các sân minh họa SVG viết từ 22/12/2026 (tennis, khiêu vũ, nhảy cầu, dù lượn, lướt sóng).
   var K = SanKhau({label, hint}) → hình vẽ trong khung 1060 × 900 (K.svg); bảng chữ HTML (K.board) nằm bên phải khi màn hình rộng,
   tự chuyển xuống dưới hình khi hẹp. K.loop(fn(dt, now)) chạy theo thời gian thực; K.cue(fn) nhận nút ▶ trong bài. */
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
    '.sk-duoi{margin:8px 14px 0;font-size:.75rem;color:#9fb2cf}@media(max-width:560px){.view .verdict{font-size:.78rem;padding:5px 11px;top:6px}}.sk-bang table{width:100%;border-collapse:collapse;margin:.4em 0}.sk-bang td,.sk-bang th{padding:3px 5px;text-align:center;border-bottom:1px solid #2a3b5c;font-weight:500}.sk-bang th{color:#9fb2cf;font-size:.8rem}.sk-bang td:first-child,.sk-bang th:first-child{text-align:left}.sk-bang s{opacity:.45}.sk-bang .nh{color:#9fb2cf;font-size:.84rem}.sk-bang .ok{color:#6ee7a8}.sk-bang .xau{color:#fca5a5}';
  document.head.appendChild(st);
  K.svg = K.el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': o.label }, view);
  K.el('rect', { width: 1600, height: 900, fill: '#0f1a2c' }, K.svg);
  K.board = document.createElement('div'); K.board.className = 'sk-bang'; view.appendChild(K.board);
  var vd = document.createElement('div'), vt; vd.className = 'verdict'; view.appendChild(vd);
  K.verdict = function (t, c) { vd.textContent = t; vd.className = 'verdict on ' + (c || ''); clearTimeout(vt); vt = setTimeout(function () { vd.className = 'verdict'; }, 4200); };
  K.quiet = function () { clearTimeout(vt); vd.className = 'verdict'; };
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = o.hint; view.appendChild(hint);
  K.say = function (h) { out.innerHTML = h; };
  K.press = function (attr, v) { tools.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === String(v) ? 'true' : 'false'); }); };
  K.toggle = function (b) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); return on; };
  /* map: {'data-x': function(giá trị, nút)} – nút nào có thuộc tính nào thì gọi hàm tương ứng */
  K.on = function (map) { tools.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; for (var k in map) if (b.hasAttribute(k)) { map[k](b.getAttribute(k), b); return; } }); };
  K.cue = function (fn) { document.addEventListener('guide:cue', function (e) { fn(e.detail); }); };
  K.click = function (sel) { var b = tools.querySelector(sel); if (b) b.click(); };
  function layout() {
    K.narrow = view.clientWidth < 820; K.svg.classList.toggle('hep', K.narrow); K.board.classList.toggle('duoi', K.narrow);
    K.svg.setAttribute('viewBox', K.narrow ? '0 0 1060 900' : '0 0 1600 900'); view.style.aspectRatio = K.narrow ? '1060/900' : '';
    hint.classList.toggle('sk-duoi', K.narrow); if (K.narrow) { view.parentNode.insertBefore(K.board, view.nextSibling); view.parentNode.insertBefore(hint, K.board); } else { view.insertBefore(K.board, vd); view.appendChild(hint); }
  }
  window.addEventListener('resize', layout); layout();
  K.loop = function (fn) { var last = performance.now(); function f(now) { var dt = Math.min(0.25, (now - last) / 1000); last = now; fn(dt, now); requestAnimationFrame(f); } requestAnimationFrame(f); };
  return K;
};
