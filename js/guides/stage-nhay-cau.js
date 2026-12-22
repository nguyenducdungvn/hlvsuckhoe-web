/* Minh họa "Nhảy cầu cho người mới": hố nhảy nhìn ngang đúng tỉ lệ (cầu cứng 10 m, cầu mềm 3 m), thân người rơi tự do và quay theo
   bảo toàn mômen động lượng; mở người sớm/đúng/muộn làm lệch góc vào nước; 7 giám khảo, bỏ 2 cao 2 thấp, nhân độ khó.
   Điểm chấm trong mô phỏng là minh họa; bốn lượt có tên "Quan" dùng điểm thật của chung kết 5/8/2021. */
(function () {
  'use strict';
  var K = SanKhau({ label: 'Hố nhảy cầu nhìn ngang với cầu 10 mét và 3 mét, người nhảy quay và vào nước, kèm phiếu điểm bảy giám khảo', hint: 'Chiều cao đúng tỉ lệ · người phóng to 1,5 lần · điểm mô phỏng' });
  var el = K.el, txt = K.txt, set = K.set, svg = K.svg, fmt = K.fmt, S = 45, WY = 620, PX = 330;
  function Y(h) { return WY - h * S; }
  el('rect', { x: 0, y: 0, width: 1060, height: WY, fill: '#13233d' }, svg); el('rect', { x: 200, y: WY, width: 860, height: 235, fill: '#1c6ea4' }, svg); el('rect', { x: 200, y: WY, width: 860, height: 7, fill: '#8fd3f4' }, svg);
  el('path', { d: 'M0 ' + (WY - 14) + 'H200V855H1060V900H0z', fill: '#3b4a63' }, svg); txt(svg, { class: 'sk-s', x: 1030, y: 838, 'text-anchor': 'end' }, 'sâu khoảng 5 m');
  el('path', { d: 'M96 ' + Y(10) + 'H146V' + (WY - 14) + 'H96z', fill: '#5a6b87' }, svg); el('rect', { x: 96, y: Y(10), width: PX - 96, height: 14, fill: '#cbd5e1' }, svg); el('rect', { x: 110, y: Y(3), width: PX - 110, height: 6, fill: '#fbbf24' }, svg); el('rect', { x: 110, y: Y(3) + 6, width: 90, height: 24, fill: '#5a6b87' }, svg);
  txt(svg, { class: 'sk-t', x: 20, y: Y(10) - 16 }, 'cầu cứng 10 m'); txt(svg, { class: 'sk-t', x: 20, y: Y(3) - 14 }, 'cầu mềm 3 m');
  var meas = el('g', { opacity: 0 }, svg), tr = el('polyline', { fill: 'none', stroke: 'rgba(255,255,255,.4)', 'stroke-width': 3, 'stroke-dasharray': '5 8' }, svg), snaps = el('g', { opacity: .34 }, svg), man = el('g', {}, svg), spl = el('g', {}, svg);
  // ===== người: đầu ở phía −y khi đứng; mặt quay về +x =====
  var SK = '#f2c9a0', SU = '#e11d48';
  function body(p, pose) { K.clear(p); function l(x1, y1, x2, y2, w, c) { el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c || SK, 'stroke-width': w, 'stroke-linecap': 'round' }, p); }
    if (pose === 'A') { l(0, 6, 0, 62, 10); l(0, -26, 0, 6, 15, SU); el('circle', { cx: 0, cy: -44, r: 9, fill: SK }, p); l(0, -30, 0, -76, 7); l(0, 60, 0, 70, 6); }
    else if (pose === 'C') { l(-10, 14, 14, -8, 12); l(14, -8, 2, 24, 9); l(-10, 14, 0, -14, 16, SU); el('circle', { cx: 9, cy: -25, r: 9, fill: SK }, p); l(2, -12, 14, 6, 6); }
    else { l(-20, 8, 44, -14, 10); l(-20, 8, 12, -20, 15, SU); el('circle', { cx: 26, cy: -29, r: 9, fill: SK }, p); l(12, -18, 40, -14, 6); } }
  // dir: chiều quay (+1 = theo kim đồng hồ), face: hướng mặt, half: số nửa vòng, tw: số nửa vòng xoắn, start: góc đầu (180 = trồng chuối)
  var D = {
    '103B': { h: 3, dd: 1.6, half: 3, pose: 'B', dir: 1, face: 1, n: 'Lao trước 1½ vòng, gập', g: 'Nhóm 1: đứng quay mặt ra nước, lộn về phía trước.' },
    '107B': { h: 10, dd: 3.0, half: 7, pose: 'B', dir: 1, face: 1, n: 'Lao trước 3½ vòng, gập', g: 'Nhóm 1: lao trước.' },
    '205B': { h: 3, dd: 3.0, half: 5, pose: 'B', dir: 1, face: -1, n: 'Lộn sau 2½ vòng, gập', g: 'Nhóm 2: đứng quay lưng ra nước, lộn ngửa ra sau.' },
    '207C': { h: 10, dd: 3.3, half: 7, pose: 'C', dir: 1, face: -1, n: 'Lộn sau 3½ vòng, ôm gối', g: 'Nhóm 2: quay lưng ra nước, lộn ngửa ra sau.' },
    '301B': { h: 3, dd: 1.9, half: 1, pose: 'B', dir: -1, face: 1, n: 'Lao ngược ½ vòng, gập', g: 'Nhóm 3 (ngược): mặt hướng ra nước nhưng lộn ngửa về phía cầu.' },
    '407C': { h: 10, dd: 3.2, half: 7, pose: 'C', dir: -1, face: -1, n: 'Lao trong 3½ vòng, ôm gối', g: 'Nhóm 4 (trong): lưng hướng ra nước nhưng lộn về phía trước, tức là về phía cầu.' },
    '5253B': { h: 10, dd: 3.2, half: 5, pose: 'B', dir: 1, face: -1, tw: 3, n: 'Lộn sau 2½ vòng, xoắn 1½ vòng, gập', g: 'Nhóm 5: có xoắn quanh trục dọc thân.' },
    '6243D': { h: 10, dd: 3.2, half: 4, pose: 'C', dir: 1, face: -1, tw: 3, arm: 1, n: 'Trồng chuối, lộn sau 2 vòng, xoắn 1½ vòng', g: 'Nhóm 6: xuất phát từ tư thế trồng chuối, chỉ có ở cầu cứng.' }
  };
  var POSE = { A: 'thẳng người', B: 'gập người', C: 'ôm gối', D: 'tự do' }, code = '103B', open = 'dung', T = 0, run = false, slow = 1, sim = null, ddOn = false, q = null;
  var QUAN = [['107B', 82.5], ['407C', 96], ['207C', 95.7], ['6243D', 96], ['5253B', 96]], qi = -1, qsum = 0;
  function make(c, op) { var d = D[c], v0 = d.h === 3 ? 4.9 : d.arm ? 1.3 : 2.9, h0 = d.h + (d.arm ? .75 : 1), g = 9.81, hEnd = 1.0, tt = (v0 + Math.sqrt(v0 * v0 + 2 * g * (h0 - hEnd))) / g, k = d.pose === 'C' ? 2.9 : 2.3, t1 = .2, t3 = d.half <= 1 ? .45 : .3, sh = { som: .07, dung: 0, muon: -.07 }[op] * (d.half < 3 ? 2.5 : 1);
    var th = d.half * Math.PI, ws = th / (t1 + k * (tt - t1 - t3) + t3), t2 = tt - t3 - sh;
    var f = function (t) { var a; if (t <= t1) a = ws * t; else if (t <= t2) a = ws * t1 + ws * k * (t - t1); else a = ws * t1 + ws * k * (t2 - t1) + ws * (t - t2); return a; };
    var dev = (f(tt) - th) * 180 / Math.PI; return { d: d, c: c, v0: v0, h0: h0, T: tt, f: f, t1: t1, t2: t2, dev: dev, vx: d.h === 3 ? 1.15 : 1.0, ve: Math.sqrt(v0 * v0 + 2 * g * (h0 - hEnd)), ws: ws, k: k }; }
  function com(m, t) { return [PX + 8 + m.vx * t * S * 1.25, Y(m.h0 + m.v0 * t - 4.905 * t * t)]; }
  function draw(p, m, t) { var c = com(m, t), d = m.d, pose = t > m.t1 && t < m.t2 ? d.pose : 'A', a = (d.arm ? Math.PI : 0) + d.dir * m.f(Math.min(t, m.T)), sx = d.face; if (d.tw && t > m.t1) { var u = Math.min(1, (t - m.t1) / (m.t2 - m.t1) * 1.5); sx *= Math.cos(d.tw * Math.PI * u); if (u < 1) pose = 'A'; if (Math.abs(sx) < .25) sx = sx < 0 ? -.25 : .25; }
    if (d.half === 1) pose = t > .3 && t < m.T * .62 ? 'B' : 'A'; body(p, pose); p.setAttribute('transform', 'translate(' + c + ') rotate(' + a * 180 / Math.PI + ') scale(' + sx + ',1)'); }
  function scores(dev, base) { var a = Math.abs(dev), s = base != null ? base : a < 5 ? 9 : Math.max(1.5, 8.6 - a / 9), off = [0, .5, -.5, 0, .5, -.5, 0]; return off.map(function (o) { return Math.max(0, Math.min(10, Math.round((s + o) * 2) / 2)); }); }
  function mark(sc) { var idx = sc.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return a[0] - b[0]; }), cut = {}; [0, 1, 5, 6].forEach(function (i) { cut[idx[i][1]] = 1; }); return { cut: cut, sum: idx.slice(2, 5).reduce(function (a, b) { return a + b[0]; }, 0) }; }
  function decode(c) { var d = D[c], L = c.slice(-1); return '<p><b>' + c + '</b>: ' + d.g + ' ' + (d.half / 2 + '').replace('.5', '½').replace(/^0/, '') + ' vòng lộn' + (d.tw ? ', ' + (d.tw / 2 + '').replace('.5', '½') + ' vòng xoắn' : '') + ', tư thế ' + L + ' (' + POSE[L] + ').</p>'; }
  function board(res) { var d = D[code], h = '<h3>' + d.n + '</h3>' + decode(code); if (!res) h += '<p class="nh">Độ khó (DD): <b>' + fmt(d.dd) + '</b>. Bảy giám khảo chờ chấm…</p>';
    else if (res.q) { h += '<p>Chung kết Tokyo, lượt ' + (qi + 1) + ': <span class="to">' + fmt(res.p, 2) + '</span></p><p class="nh">= tổng ba phiếu giữa ' + fmt(res.p / d.dd, 1) + ' × độ khó ' + fmt(d.dd) + (res.p / d.dd > 29.9 ? ' (cả ba phiếu đều 10)' : '') + '</p><p>Cộng dồn: <b class="ok">' + fmt(qsum, 2) + '</b></p>' + (qi === 4 ? '<p class="ok">466,20 điểm, kỷ lục Olympic.</p>' : ''); }
    else { h += '<table><tr>' + res.sc.map(function (x, i) { return '<td>' + (res.m.cut[i] ? '<s>' + fmt(x) + '</s>' : '<b>' + fmt(x) + '</b>') + '</td>'; }).join('') + '</tr></table><p class="nh">Bỏ hai phiếu cao nhất, hai phiếu thấp nhất.</p><p>' + fmt(res.m.sum) + ' × ' + fmt(d.dd) + ' =</p><p class="to">' + fmt(res.m.sum * d.dd, 2) + '</p>'; }
    K.board.innerHTML = h; }
  function play(c, op) { code = c; open = op || open; sim = make(code, qi >= 0 ? 'dung' : open); T = 0; run = true; K.quiet(); K.clear(spl); K.clear(snaps); board(); var p = []; for (var t = 0; t <= sim.T; t += .03) p.push(com(sim, t).join(',')); tr.setAttribute('points', p.join(' '));
    K.clear(meas); [0, .5, .75, 1].forEach(function (f) { var t = sim.T * f, c = com(sim, t), v = Math.abs(sim.v0 - 9.81 * t); el('circle', { cx: c[0], cy: c[1], r: 6, fill: '#fde68a' }, meas); txt(meas, { class: 'sk-s sk-y', x: Math.max(c[0], 400) + 80, y: c[1] + 6 }, fmt(t, 2) + ' s · ' + Math.round(v * 3.6) + ' km/h'); });
    K.say('<b>' + code + ' · ' + D[code].n + ' từ ' + D[code].h + ' m.</b> ' + { dung: 'Mở người đúng lúc: thân duỗi thẳng, tay vào nước trước, bắn nước ít.', som: '<b>Mở người quá sớm</b>: tay chân duỗi ra làm vòng quay chậm lại, người chưa kịp quay hết thì đã tới nước.', muon: '<b>Mở người quá muộn</b>: còn quay nhanh thêm một nhịp nữa, chân đổ qua đầu khi vào nước.' }[qi >= 0 ? 'dung' : open] + ' <span style="opacity:.75">Cả lượt nhảy dài ' + fmt(sim.T, 2) + ' giây; chạm nước khoảng ' + Math.round(sim.ve * 3.6) + ' km/h.</span>'); }
  function splash(dev) { var c = com(sim, sim.T), a = Math.min(1, Math.abs(dev) / 45), n = 5 + Math.round(a * 34); for (var i = 0; i < n; i++) spl.appendChild(el('circle', { cx: c[0], cy: WY, r: 3 + a * 5, fill: '#cfeeff', 'data-vx': (Math.random() - .5) * (60 + a * 330), 'data-vy': -(50 + Math.random() * (60 + a * 420)) })); el('ellipse', { cx: c[0], cy: WY + 4, rx: 26 + a * 90, ry: 5 + a * 8, fill: 'none', stroke: '#e6f7ff', 'stroke-width': 3 }, spl); }
  var snapT = 0;
  K.loop(function (dt) { if (!sim) return; dt *= slow; if (run) { T += dt; snapT += dt; if (snapT > sim.T / 7 && T < sim.T) { snapT = 0; draw(el('g', {}, snaps), sim, T); }
      if (T >= sim.T) { run = false; draw(man, sim, sim.T); splash(qi >= 0 ? 2 : sim.dev); land(); } else draw(man, sim, T); }
    else if (T >= sim.T) { T += dt; var c = com(sim, sim.T), s = Math.min(150, (T - sim.T) * 330); man.setAttribute('opacity', Math.max(0, 1 - s / 150)); var a = (sim.d.arm ? 180 : 0) + sim.d.dir * sim.f(sim.T) * 180 / Math.PI; man.setAttribute('transform', 'translate(' + c[0] + ',' + (c[1] + s) + ') rotate(' + a + ')');
      spl.querySelectorAll('circle').forEach(function (e) { var vy = +e.getAttribute('data-vy') + 620 * dt, y = +e.getAttribute('cy') + vy * dt; e.setAttribute('data-vy', vy); e.setAttribute('cx', +e.getAttribute('cx') + e.getAttribute('data-vx') * dt); e.setAttribute('cy', y); if (y > WY + 6) e.setAttribute('opacity', 0); }); }
    if (run) man.setAttribute('opacity', 1); });
  function land() { if (qi >= 0) { qsum += QUAN[qi][1]; board({ q: 1, p: QUAN[qi][1] }); K.verdict('Lượt ' + (qi + 1) + ': ' + fmt(QUAN[qi][1], 2) + ' điểm', 'good'); if (qi < 4) { clearTimeout(q); q = setTimeout(function () { if (qi < 0) return; qi++; play(QUAN[qi][0]); }, 2600 / Math.max(slow, .5)); } else { q = setTimeout(function () { K.say('<b>466,20 điểm.</b> Lượt 2 và lượt 4 được cả bảy giám khảo cho 10; lượt cuối sáu phiếu 10 và một phiếu 9,5. Hoạt hình chỉ minh họa động tác, không phải băng ghi hình.'); }, 600); } return; }
    var sc = scores(sim.dev); board({ sc: sc, m: mark(sc) }); var a = Math.abs(sim.dev); K.verdict(a < 5 ? 'Vào nước thẳng – ít bắn nước' : (sim.dev < 0 ? 'Quay thiếu ' : 'Quay quá ') + Math.round(a) + '° – bắn nước to', a < 5 ? 'good' : 'bad'); }
  function stopQ() { qi = -1; clearTimeout(q); }
  function quan() { stopQ(); qi = 0; qsum = 0; K.press('data-dive', ''); play(QUAN[0][0]); }
  K.on({ 'data-dive': function (v) { stopQ(); K.press('data-dive', v); play(v); }, 'data-open': function (v) { stopQ(); K.press('data-open', v); play(code, v); }, 'data-spd': function (v) { slow = +v; K.press('data-spd', v); }, 'data-act': function (v) { if (v === 'quan') quan(); else { stopQ(); play(code); } }, 'data-layer': function (v, b) { meas.setAttribute('opacity', K.toggle(b) ? 1 : 0); } });
  K.cue(function (c) { if (D[c]) { stopQ(); K.press('data-dive', c); K.press('data-open', 'dung'); play(c, 'dung'); } else if (c === 'quan') quan(); else if (c === 'som' || c === 'muon' || c === 'dung') K.click('[data-open="' + c + '"]'); else if (c === 'do') { var b = K.tools.querySelector('[data-layer]'); if (b.getAttribute('aria-pressed') !== 'true') b.click(); stopQ(); play(code); } else if (c === 'cham') { K.click('[data-spd="0.25"]'); stopQ(); play(code); } });
  play('103B', 'dung');
})();
