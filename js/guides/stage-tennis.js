/* Minh họa "Tennis cho người mới": sân 23,77 × 10,97 m nhìn từ trên + mặt cắt đường bóng (trọng lực, lực cản, lực Magnus do xoáy,
   độ nảy theo mặt sân) + bảng điểm (15–30–40, đều, lợi thế, tie-break, set cuối theo luật hiện hành và luật 2010).
   Kích thước sân, lưới theo Luật Quần vợt ITF 2026; hệ số cản, xoáy và nảy là số minh họa. */
(function () {
  'use strict';
  var K = SanKhau({ label: 'Sân tennis nhìn từ trên cao và mặt cắt ngang cho thấy đường bóng bay, nảy; kèm bảng điểm', hint: 'Sân đúng tỉ lệ · người và bóng phóng to · đường bay là mô hình' });
  var el = K.el, txt = K.txt, set = K.set, fmt = K.fmt, svg = K.svg;
  var L = 23.77, W = 10.97, NET = L / 2, SV = 6.40, AL = 1.37, NH = 0.914, NP = 1.07, S = 40, OX = 54, OY = 62, GY = 852, HS = 46;
  function X(x) { return OX + x * S; } function Y(y) { return OY + y * S; } function H(h) { return GY - h * HS; }
  var SURF = { co: { n: 'cỏ', c: '#3f7d43', e: 0.66, mu: 0.42 }, cung: { n: 'cứng', c: '#2b5f94', e: 0.74, mu: 0.58 }, dat: { n: 'đất nện', c: '#b4592f', e: 0.80, mu: 0.76 } }, surf = 'cung';
  var court = el('rect', { x: X(0), y: Y(0), width: L * S, height: W * S, stroke: '#fff', 'stroke-width': 3 }, svg);
  var box = el('rect', { fill: 'rgba(253,230,138,.3)' }, svg), lg = el('g', { stroke: '#fff', 'stroke-width': 3 }, svg);
  function ln(x1, y1, x2, y2) { el('line', { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2) }, lg); }
  ln(0, AL, L, AL); ln(0, W - AL, L, W - AL); ln(NET - SV, AL, NET - SV, W - AL); ln(NET + SV, AL, NET + SV, W - AL); ln(NET - SV, W / 2, NET + SV, W / 2); ln(0, W / 2, .25, W / 2); ln(L - .25, W / 2, L, W / 2);
  el('line', { x1: X(NET), y1: Y(-.5), x2: X(NET), y2: Y(W + .5), stroke: '#f8fafc', 'stroke-width': 6, 'stroke-dasharray': '4 4' }, svg);
  var names = el('g', { opacity: 0 }, svg);
  [['vạch cuối sân', 0.2, 3.2, 'start'], ['ô giao bóng', NET + 3.2, 3.4, 'middle'], ['vạch giao bóng 6,40 m', NET + SV + .15, 7.4, 'start'], ['hành lang đánh đôi 1,37 m', 4.6, .95, 'middle'], ['lưới 0,914 m ở giữa', NET, -.65, 'middle']].forEach(function (a) { txt(names, { class: 'sk-s sk-y', x: X(a[1]), y: Y(a[2]), 'text-anchor': a[3] }, a[0]); });
  function player(c, t) { var g = el('g', {}, svg); el('circle', { r: 18, fill: c, stroke: '#0f1a2c', 'stroke-width': 3 }, g); txt(g, { class: 'sk-d', y: 6, 'text-anchor': 'middle' }, t); return g; }
  var pA = player('#38bdf8', 'A'), pB = player('#fb923c', 'B');
  var tT = el('polyline', { fill: 'none', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, svg), mk = el('g', {}, svg), bT = el('circle', { r: 9, fill: '#d9f04a', stroke: '#5b6b12', 'stroke-width': 2 }, svg);
  txt(svg, { class: 'sk-t', x: X(0), y: 560 }, 'Mặt cắt ngang: bóng cao bao nhiêu, nảy thế nào');
  var gr = el('line', { x1: 20, x2: 1040, y1: GY, y2: GY, 'stroke-width': 6 }, svg);
  el('rect', { x: X(NET) - 4, y: H(NH), width: 8, height: NH * HS, fill: 'rgba(226,232,240,.4)', stroke: '#e2e8f0', 'stroke-width': 2 }, svg);
  var ghost = el('polyline', { fill: 'none', stroke: 'rgba(248,113,113,.6)', 'stroke-width': 3, 'stroke-dasharray': '3 7' }, svg);
  var tS = el('polyline', { fill: 'none', stroke: 'rgba(255,255,255,.6)', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, svg), sp = el('g', {}, svg);
  var sA = el('rect', { width: 14, height: 1.8 * HS, y: H(1.8), rx: 6, fill: '#38bdf8' }, svg), sB = el('rect', { width: 14, height: 1.8 * HS, y: H(1.8), rx: 6, fill: '#fb923c' }, svg);
  var bS = el('circle', { r: 8, fill: '#d9f04a', stroke: '#5b6b12', 'stroke-width': 2 }, svg);

  // ===== vật lý: a = g + cản k·v² + Magnus kL·v² (xoáy lên kéo bóng xuống) =====
  var KD = 0.0196;
  function sim(o, ang) { // o: x0,h0,v(m/s),spin (-1..1), let
    var x = o.x0, h = o.h0, vx = o.v * Math.cos(ang), vy = o.v * Math.sin(ang), t = 0, dt = .004, P = [], b = null, km = .0125 * o.spin, let_ = o.let, n = 0;
    while (t < 6 && x < L + 5) {
      if (n++ % 4 === 0) P.push({ t: t, x: x, h: h, v: Math.hypot(vx, vy) });
      var v = Math.hypot(vx, vy); vx += (-KD * v * vx + km * v * vy) * dt; vy += (-9.81 - KD * v * vy - km * v * vx) * dt;
      if (let_ && x < NET && x + vx * dt >= NET) { vx *= .15; vy = 1.5; let_ = false; }
      x += vx * dt; h += vy * dt; t += dt;
      if (h <= .033 && vy < 0) { P.push({ t: t, x: x, h: .033, v: Math.hypot(vx, vy) }); if (b) break; b = { t: t, x: x, v: Math.hypot(vx, vy) };
        var q = SURF[surf], ex = vx; vx -= Math.min(q.mu * (1 + q.e) * -vy * (1 - .45 * o.spin), .45 * vx); vy = -vy * q.e; h = .034; b.v2 = Math.hypot(vx, vy); b.ex = ex; b.h2 = vy * vy / 19.62; }
    }
    P.b = b || { t: t, x: x, v: 0, v2: 0, h2: 0 }; P.ang = ang; return P;
  }
  function netH(P) { for (var i = 1; i < P.length; i++) if (P[i].x >= NET) return P[i].h; return 0; }
  function aim(o, xt, lo, hi) { var best = null, bd = 9e9; for (var a = lo; a <= hi; a += .1) { var p = sim(o, a * Math.PI / 180), d = Math.abs(p.b.x - xt) + (!o.let && netH(p) < NH + .06 ? 50 : 0); if (d < bd) { bd = d; best = p; } } return best; }
  var mode = 'don', cur = null, last = 'giao', T = 0, run = false, spd = 1, meas = false;
  var SC = {
    giao: { a: [0, 6.3], b: [23.9, 3.0], y: [6.3, 4.5], o: { x0: .3, h0: 2.8, v: 52, spin: .15 }, xt: 17.7, lo: -14, hi: 4, serve: 1, n: 'Giao một, phẳng', r: 'Đứng sau vạch cuối, giao <b>chéo sân</b> vào ô giao đối diện. Bóng phẳng ~190 km/h chỉ có một khe rất hẹp giữa mép lưới và vạch giao bóng, nên quả giao một hay hỏng: được ăn cả, ngã còn quả thứ hai.', ok: 'Giao tốt – đối thủ có chưa tới 0,7 giây' },
    xoay: { a: [0, 6.3], b: [24.4, 2.4], y: [6.3, 2.6], o: { x0: .3, h0: 2.75, v: 40, spin: 1 }, xt: 17.2, lo: -8, hi: 12, serve: 1, n: 'Giao hai, xoáy lên (kick)', r: 'Chậm hơn (~145 km/h) nhưng xoáy lên kéo bóng cắm xuống sau lưới: bóng qua lưới cao hơn hẳn mà vẫn rơi trong ô, rồi <b>nảy vọt cao</b>. An toàn hơn, đổi lại đối thủ có thêm thời gian.', ok: 'Giao hai trong ô' },
    let: { a: [0, 6.3], b: [23.9, 3.0], y: [6.3, 4.6], o: { x0: .3, h0: 2.8, v: 48, spin: .1, let: true }, let: 1, serve: 1, n: 'Bóng giao chạm mép lưới rồi vào ô', r: 'Bóng giao quệt mép lưới, vẫn rơi đúng ô: gọi là <b>let</b>, giao lại quả đó, không mất lượt. Nếu chạm lưới rồi rơi ngoài ô thì là lỗi giao.', ok: 'Let – giao lại' },
    chan: { a: [0.12, 6.3], b: [23.9, 3.0], y: [6.3, 4.5], o: { x0: .5, h0: 2.8, v: 52, spin: .15 }, xt: 17.7, lo: -14, hi: 4, serve: 1, foot: 1, n: 'Lỗi chân khi giao', r: 'Quả giao rất đẹp, nhưng chân <b>giẫm vạch cuối sân</b> trước khi vợt chạm bóng: lỗi chân, tính như giao hỏng. Được nhảy vào sân, miễn là đánh bóng xong mới chạm đất trong sân.', bad: 'Lỗi chân (foot fault) – tính là giao hỏng' },
    kep: { a: [0, 6.3], b: [23.9, 3.0], y: [6.3, 4.4], o: { x0: .3, h0: 2.8, v: 52, spin: 0 }, xt: 19.3, lo: -14, hi: 4, serve: 1, n: 'Giao quá vạch', r: 'Bóng rơi quá vạch giao bóng 6,40 m: hỏng. Mỗi điểm được giao <b>hai quả</b>; hỏng cả hai là <b>lỗi kép</b>, đối thủ được điểm mà không cần đánh.', bad: 'Ngoài ô giao – hỏng quả này' },
    top: { a: [-.4, 7.2], b: [24, 5], y: [7.2, 3.2], o: { x0: 0, h0: .9, v: 31, spin: 1 }, xt: 21.6, lo: 0, hi: 25, n: 'Cú xoáy lên (topspin)', r: 'Vợt quét từ dưới lên, bóng xoáy về trước. Không khí đẩy bóng <b>xuống</b> (hiệu ứng Magnus), nên đánh mạnh ~110 km/h, qua lưới cao mà vẫn rơi trong sân.', ok: 'Trong sân, sát vạch cuối' },
    phang: { a: [-.4, 7.2], b: [24, 5], y: [7.2, 3.2], o: { x0: 0, h0: .9, v: 31, spin: 0 }, like: 'top', n: 'Cùng cú đó, bỏ xoáy', r: 'Cùng góc, cùng tốc độ với cú xoáy lên (đường đỏ mờ), chỉ bỏ xoáy: bóng bay thẳng <b>ra ngoài</b>. Đây là lý do người chơi hiện đại dám đánh mạnh: xoáy giữ bóng trong sân.' },
    cat: { a: [-.4, 4.6], b: [23.2, 6], y: [4.6, 7.6], o: { x0: 0, h0: .9, v: 23, spin: -.8 }, xt: 20.4, lo: 0, hi: 22, n: 'Cú cắt (slice)', r: 'Vợt cắt từ trên xuống, bóng xoáy ngược: bay là là, lơ lửng lâu, rồi <b>nảy thấp</b>. Bắt đối thủ phải khuỵu gối nhấc bóng lên. Thử đổi sang sân cỏ để thấy nó khó chịu hơn nữa.', ok: 'Trong sân, nảy thấp' },
    lob: { a: [-.4, 6], b: [14.6, 5.4], y: [6, 5], o: { x0: 0, h0: .8, v: 21.5, spin: .3 }, xt: 22.4, lo: 38, hi: 70, n: 'Bóng bổng (lob)', r: 'Đối thủ lên lưới thì phần sân sau lưng trống. Lob đưa bóng qua đầu họ. Non tay thì thành quả bóng dâng để bị đập.', ok: 'Qua đầu đối thủ, trong sân' },
    vach: { a: [-.4, 5], b: [24, 6], y: [5, W - AL], o: { x0: 0, h0: .9, v: 29, spin: .8 }, xt: 20.8, lo: 0, hi: 25, n: 'Bóng chạm vạch', r: 'Bóng chạm vạch, dù chỉ một mép, là <b>bóng trong</b>: vạch thuộc về sân. Khi tự chơi không có trọng tài, mỗi người bắt bóng bên sân mình; nghi ngờ thì xử lợi cho đối thủ.', ok: 'Chạm vạch = trong' },
    hanh: { a: [-.4, 5], b: [24, 6], y: [5, W - .6], o: { x0: 0, h0: .9, v: 28, spin: .8 }, xt: 20, lo: 0, hi: 25, n: 'Rơi vào hành lang', r: 'Bóng rơi vào dải 1,37 m hai bên. Đánh đơn là <b>ngoài</b>, đánh đôi là <b>trong</b>. Bấm Đánh đơn / Đánh đôi để đổi. Riêng quả giao bóng thì đánh đôi cũng không được dùng hành lang.' }
  };
  function build(k) { var s = SC[k]; if (s.like) return sim(s.o, build(s.like).ang);
    if (s.let) { var best, bd = 9; for (var a = -10; a < 0; a += .05) { var q = sim({ x0: s.o.x0, h0: s.o.h0, v: s.o.v, spin: s.o.spin }, a * Math.PI / 180), d = Math.abs(netH(q) - NH - .02); if (d < bd) { bd = d; best = a; } } return sim(s.o, best * Math.PI / 180); }
    return aim(s.o, s.xt, s.lo, s.hi); }
  function yAt(s, P, x) { var u = (x - s.o.x0) / (P.b.x - s.o.x0); return s.y[0] + (s.y[1] - s.y[0]) * u; }
  function pts(P, f) { return P.map(f).join(' '); }
  function play(k) { last = k; var s = SC[k], P = build(k); cur = { s: s, P: P }; T = 0; run = true; cur.done = false; K.quiet(); K.clear(mk); K.clear(sp);
    set(tT, { points: pts(P, function (q) { return X(q.x).toFixed(1) + ',' + Y(yAt(s, P, q.x)).toFixed(1); }) }); set(tS, { points: pts(P, function (q) { return X(q.x).toFixed(1) + ',' + H(q.h).toFixed(1); }) });
    set(ghost, { points: s.like ? pts(build(s.like), function (q) { return X(q.x).toFixed(1) + ',' + H(q.h).toFixed(1); }) : '' });
    pA.setAttribute('transform', 'translate(' + X(s.a[0] - .45) + ',' + Y(s.a[1]) + ')'); pB.setAttribute('transform', 'translate(' + X(Math.min(s.b[0], 24.2)) + ',' + Y(s.b[1]) + ')'); set(sA, { x: X(s.a[0]) - 14 }); set(sB, { x: X(Math.min(s.b[0], 24.2)) });
    if (s.serve) set(box, { x: X(NET), y: Y(AL), width: SV * S, height: (W / 2 - AL) * S, opacity: 1 }); else set(box, { opacity: 0 });
    if (s.foot) { el('ellipse', { cx: X(.02), cy: Y(6.75), rx: 13, ry: 7, fill: '#f87171' }, mk); }
    if (meas) { var nh = netH(P); txt(sp, { class: 'sk-s sk-y', x: X(NET), y: H(Math.max(nh, NH)) - 16, 'text-anchor': 'middle' }, 'qua lưới ' + fmt(nh, 2) + ' m'); txt(sp, { class: 'sk-s sk-y', x: X(s.o.x0) + 26, y: H(s.o.h0) - 14 }, Math.round(s.o.v * 3.6) + ' km/h');
      txt(sp, { class: 'sk-s sk-y', x: X(Math.min(P.b.x, 20.4)), y: GY + 34, 'text-anchor': 'middle' }, 'chạm đất ' + Math.round(P.b.v * 3.6) + ' → ' + Math.round(P.b.v2 * 3.6) + ' km/h · nảy ' + fmt(P.b.h2, 2) + ' m'); }
    K.say('<b>' + s.n + '.</b> ' + s.r + ' <span style="opacity:.75">Mặt sân ' + SURF[surf].n + ' · bay ' + fmt(P.b.t, 2) + ' giây rồi nảy.</span>');
  }
  function judge() { var s = cur.s, P = cur.P, y = s.y[1], c = 'good', t; if (s.bad) return [s.bad, 'bad']; if (netH(P) < NH - .02) return ['Bóng vào lưới', 'bad'];
    var y0 = mode === 'don' ? AL : 0; if (P.b.x > L + .03 || y < y0 - .04 || y > W - y0 + .04) { c = 'bad'; t = 'Bóng ngoài' + (P.b.x > L ? ' (dài ' + fmt(P.b.x - L, 1) + ' m)' : ' khi đánh ' + (mode === 'don' ? 'đơn' : 'đôi')); } else t = s.ok || 'Bóng trong khi đánh ' + (mode === 'don' ? 'đơn' : 'đôi'); return [t, c]; }
  K.loop(function (dt) { if (!cur) return; var P = cur.P; if (run) T += dt * spd; var i = 0; while (i < P.length - 1 && P[i + 1].t < T) i++; var q = P[i];
    set(bT, { cx: X(q.x), cy: Y(yAt(cur.s, P, q.x)) }); set(bS, { cx: X(q.x), cy: H(q.h) });
    if (!cur.done && T >= P.b.t) { cur.done = true; var j = judge(); K.verdict(j[0], j[1]); el('circle', { cx: X(P.b.x), cy: Y(cur.s.y[1]), r: 13, fill: 'none', stroke: j[1] === 'good' ? '#4ade80' : '#f87171', 'stroke-width': 4 }, mk); }
    if (T > P[P.length - 1].t) run = false; });
  function paint() { set(court, { fill: SURF[surf].c }); set(gr, { stroke: SURF[surf].c }); }

  // ===== bảng điểm =====
  var S0, rule = 'nay', N = ['Bạn', 'Đối thủ'], PT = ['0', '15', '30', '40'];
  function fresh() { S0 = { need: 2, p: [0, 0], g: [0, 0], sets: [], w: [0, 0], srv: 0, tb: false, over: '', note: '' }; N = ['Bạn', 'Đối thủ']; }
  function fin() { return S0.w[0] + S0.w[1] === 2; }
  function goal() { return fin() ? 10 : 7; }
  function server() { if (!S0.tb) return S0.srv; var n = S0.p[0] + S0.p[1]; return Math.floor((n + 1) / 2) % 2 ? 1 - S0.srv : S0.srv; }
  function winSet(i) { S0.sets.push(S0.g.slice()); S0.w[i]++; S0.note = N[i] + ' thắng set ' + S0.g[0] + '–' + S0.g[1] + '.'; S0.g = [0, 0]; S0.tb = false; if (S0.w[i] === S0.need) S0.over = N[i] + ' thắng trận'; }
  function winGame(i, tb) { var brk = !tb && server() !== i; S0.g[i]++; S0.p = [0, 0]; S0.srv = 1 - S0.srv; S0.note = N[i] + ' thắng game' + (brk ? ' khi đối phương giao: bẻ giao (break)!' : '.'); var a = S0.g[i], b = S0.g[1 - i];
    if (tb || (a >= 6 && a - b >= 2)) winSet(i); else if (a === 6 && b === 6 && !(fin() && rule === 'cu')) { S0.tb = true; S0.note = '6–6: chơi tie-break ' + goal() + ' điểm.'; } }
  function point(i) { if (S0.over) return; S0.note = ''; S0.p[i]++; var a = S0.p[i], b = S0.p[1 - i]; if (a >= (S0.tb ? goal() : 4) && a - b >= 2) winGame(i, S0.tb); board(); }
  function call() { var a = S0.p[0], b = S0.p[1]; if (S0.tb) return a + ' – ' + b; if (a >= 3 && b >= 3) return a === b ? '40 – 40 (đều)' : 'Lợi thế ' + N[a > b ? 0 : 1]; return PT[a] + ' – ' + PT[b]; }
  function board() { var sv = server(), n = S0.p[0] + S0.p[1], h = '<h3>Bảng điểm · ' + (S0.need === 3 ? '5 set thắng 3' : '3 set thắng 2') + '</h3><table><tr><th></th>' + S0.sets.map(function (x, i) { return '<th>Set ' + (i + 1) + '</th>'; }).join('') + (S0.over ? '' : '<th>Set này</th>') + '</tr>';
    [0, 1].forEach(function (i) { h += '<tr><td>' + (sv === i && !S0.over ? '🎾 ' : '') + N[i] + '</td>' + S0.sets.map(function (x) { return '<td>' + x[i] + '</td>'; }).join('') + (S0.over ? '' : '<td><b>' + S0.g[i] + '</b></td>') + '</tr>'; });
    h += '</table><p class="to">' + (S0.over || call()) + '</p>';
    if (!S0.over) h += '<p>' + N[sv] + ' giao từ bên <b>' + (n % 2 ? 'trái' : 'phải') + '</b>' + (S0.tb ? ' · tie-break đến ' + goal() + ', hơn 2, đổi sân sau mỗi 6 điểm' : '') + '</p>';
    if (S0.note) h += '<p class="ok">' + S0.note + '</p>';
    h += '<p class="nh">Set cuối: ' + (rule === 'cu' ? 'luật Wimbledon 2010, không tie-break, phải hơn 2 game' : 'luật Grand Slam từ 2022, 6–6 thì tie-break 10 điểm') + '.</p>'; K.board.innerHTML = h; }
  function final66() { fresh(); S0.sets = [[6, 4], [3, 6]]; S0.w = [1, 1]; S0.g = [6, 6]; S0.tb = rule !== 'cu'; S0.note = 'Set cuối, 6–6.'; board(); }
  function marathon() { rule = 'cu'; K.press('data-rule', 'cu'); fresh(); N = ['Isner', 'Mahut']; S0.need = 3; S0.sets = [[6, 4], [3, 6], [6, 7], [7, 6]]; S0.w = [2, 2]; S0.g = [69, 68]; S0.srv = 1; S0.p = [3, 2]; S0.note = 'Set 5 Wimbledon 2010, ngày thứ ba. Isner cần đúng một điểm: bấm “Bên A (bạn) thắng điểm”.'; board(); play('top');
    K.say('<b>69 – 68, set năm.</b> Hai ngày trước, set này bắt đầu ở 0 – 0. Bảng điểm bên cạnh rút gọn (chỉ hiện hai set trước đó). Bấm <b>Bên A (bạn) thắng điểm</b> để kết thúc, hoặc cho bên B thắng để trận đấu… lại kéo dài. Đổi sang “Luật từ 2022” rồi bấm “Set cuối 6–6” để thấy ngày nay nó dừng ở đâu.'); }
  K.on({ 'data-scen': function (v) { K.press('data-scen', v); play(v); }, 'data-surf': function (v) { surf = v; K.press('data-surf', v); paint(); play(last); }, 'data-mode': function (v) { mode = v; K.press('data-mode', v); play(last === 'vach' ? 'vach' : 'hanh'); },
    'data-pt': function (v) { if (v === 'new') { fresh(); board(); } else if (v === 'g0' || v === 'g1') { if (!S0.over) { S0.p = [0, 0]; winGame(+v[1], S0.tb); board(); } } else if (v === '66') final66(); else if (v === 'im') marathon(); else point(+v); },
    'data-rule': function (v) { rule = v; K.press('data-rule', v); if (S0.g[0] === 6 && S0.g[1] === 6) S0.tb = !(fin() && v === 'cu'); board(); },
    'data-layer': function (v, b) { var on = K.toggle(b); if (v === 'do') { meas = on; play(last); } else names.setAttribute('opacity', on ? 1 : 0); },
    'data-spd': function (v) { spd = +v; K.press('data-spd', v); play(last); }, 'data-act': function () { play(last); } });
  K.cue(function (c) { if (SC[c]) { K.press('data-scen', c); play(c); } else if (c === 'marathon') marathon(); else if (c === '66') { rule = 'nay'; K.press('data-rule', 'nay'); final66(); } else if (c === 'diem') { fresh(); board(); K.say('Bấm <b>Bên A (bạn) thắng điểm</b> vài lần: 15, 30, 40, rồi thắng game. Cho hai bên cùng tới 40 để thấy “đều” và “lợi thế”.'); }
    else if (c === 'do' || c === 'ten') { if (tl(c).getAttribute('aria-pressed') !== 'true') tl(c).click(); else play(last); } else if (SURF[c]) K.click('[data-surf="' + c + '"]'); else if (c === 'don' || c === 'doi') K.click('[data-mode="' + c + '"]'); });
  function tl(c) { return K.tools.querySelector('[data-layer="' + c + '"]'); }
  paint(); fresh(); board(); play('giao');
})();
