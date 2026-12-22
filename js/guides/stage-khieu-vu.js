/* Minh họa "Khiêu vũ thể thao cho người mới": bàn chân bước theo phách của mười điệu, tiếng trống tự tạo bằng Web Audio,
   sàn đấu thu nhỏ với đường nhảy, và bảng chấm hạng theo đa số (Skating System). Nhịp độ: khoảng MPM của WDSF, lấy giá trị giữa.
   Bước là bước cơ bản dạy người mới, vẽ giản lược, không phải bài thi. */
(function () {
  'use strict';
  var K = SanKhau({ label: 'Sơ đồ bàn chân bước theo nhịp của mười điệu khiêu vũ thể thao, sàn đấu thu nhỏ và bảng chấm hạng', hint: 'Bước cơ bản giản lược · nhạc do máy tự tạo' });
  var el = K.el, txt = K.txt, set = K.set, svg = K.svg, fmt = K.fmt;
  // m: phách/ô nhịp, mpm: ô nhịp/phút [thấp, cao], len: số phách một vòng bước, st: [phách, chân, x, y, xoay, đếm], tr: tiếng [phách trong ô, 0 trầm | 1 vừa | 2 nhẹ]
  var W3 = [[0, 0], [1, 2], [2, 2]];
  var D = {
    waltz: { n: 'Waltz', g: 's', m: 3, mpm: [28, 30], sig: '3/4', len: 6, tr: W3, st: [[0, 'L', -.22, 1, 0, '1'], [1, 'R', .98, 1, 0, '2'], [2, 'L', .54, 1, 0, '3'], [3, 'R', .98, 0, 0, '1'], [4, 'L', -.22, 0, 0, '2'], [5, 'R', .22, 0, 0, '3']], d: 'Chậm, dâng lên rồi hạ xuống như con lắc. Bước hình hộp: tiến, ngang, chụm; lùi, ngang, chụm.' },
    tango: { n: 'Tango', g: 's', m: 2, mpm: [31, 33], sig: '2/4', len: 4, tr: [[0, 0], [.5, 2], [1, 1], [1.5, 2]], st: [[0, 'L', -.22, .8, -8, 'chậm'], [1, 'R', .22, 1.6, -8, 'chậm'], [2, 'L', -.22, 2.3, 0, 'nhanh'], [2.5, 'R', .9, 2.3, 0, 'nhanh'], [3, 'L', .46, 2.3, 0, 'chậm']], d: 'Không dâng hạ. Bước như mèo rình, dừng đột ngột: chậm, chậm, nhanh – nhanh – chậm.' },
    vien: { n: 'Waltz Vienna', g: 's', m: 3, mpm: [58, 60], sig: '3/4', len: 6, tr: W3, st: [[0, 'L', -.22, .8, 0, '1'], [1, 'R', .34, 1, 0, '2'], [2, 'L', -.1, 1, 0, '3'], [3, 'R', .3, .2, 0, '1'], [4, 'L', -.22, 0, 0, '2'], [5, 'R', .22, 0, 0, '3']], d: 'Nhanh gấp đôi waltz: gần 180 bước một phút, và khi thi đấu thì gần như lúc nào cũng xoay.' },
    fox: { n: 'Slow foxtrot', g: 's', m: 4, mpm: [28, 30], sig: '4/4', len: 6, tr: [[0, 0], [1, 2], [2, 1], [3, 2]], st: [[0, 'L', -.22, .9, 0, 'chậm'], [2, 'R', .22, 1.8, 0, 'chậm'], [4, 'L', -.7, 1.8, 0, 'nhanh'], [5, 'R', -.26, 1.8, 0, 'nhanh']], d: 'Trông dễ nhất, nhiều người coi là khó nhất: đi dài, trôi liền, không được thấy chỗ nối.' },
    quick: { n: 'Quickstep', g: 's', m: 4, mpm: [50, 52], sig: '4/4', len: 6, tr: [[0, 0], [1, 2], [2, 1], [3, 2]], st: [[0, 'R', .22, .9, 0, 'chậm'], [2, 'L', -.7, 1.1, 0, 'nhanh'], [3, 'R', -.26, 1.1, 0, 'nhanh'], [4, 'L', -1.1, 1.3, 0, 'chậm']], d: 'Nhanh, nhẹ, có nhảy và lướt. Như rượu sâm banh vừa bật nút.' },
    samba: { n: 'Samba', g: 'l', m: 2, mpm: [50, 52], sig: '2/4', len: 4, tr: [[0, 0], [.75, 2], [1, 1], [1.5, 2], [1.75, 2]], st: [[0, 'L', -.9, 0, 0, '1'], [.75, 'R', -1.1, -.4, 20, 'a'], [1, 'L', -.9, .02, 0, '2'], [2, 'R', .3, 0, 0, '1'], [2.75, 'L', .5, -.4, -20, 'a'], [3, 'R', .3, .02, 0, '2']], d: 'Từ Brazil. Gối nảy, hông lắc trước – sau; đếm 1 a 2.' },
    cha: { n: 'Cha-cha-cha', g: 'l', m: 4, mpm: [30, 32], sig: '4/4', len: 8, tr: [[0, 0], [1, 1], [2, 1], [3, 2], [3.5, 2]], st: [[1, 'L', -.22, .8, 0, '2'], [2, 'R', .22, 0, 0, '3'], [3, 'L', -.7, 0, 0, '4'], [3.5, 'R', -.36, 0, 0, '&'], [4, 'L', -1, 0, 0, '1'], [5, 'R', -.56, -.8, 0, '2'], [6, 'L', -1, .02, 0, '3'], [7, 'R', -.2, 0, 0, '4'], [7.5, 'L', -.55, 0, 0, '&'], [8, 'R', .22, .02, 0, '1']], d: 'Tinh nghịch. Hai bước chậm rồi ba bước nhanh “cha-cha-cha” rơi vào 4 & 1.' },
    rumba: { n: 'Rumba', g: 'l', m: 4, mpm: [25, 27], sig: '4/4', len: 8, tr: [[0, 0], [1, 1], [2, 2], [3, 1], [3.5, 2]], st: [[1, 'L', -.22, .8, 0, '2'], [2, 'R', .22, 0, 0, '3'], [3, 'L', -.8, 0, 0, '4–1'], [5, 'R', -.36, -.8, 0, '2'], [6, 'L', -.8, .02, 0, '3'], [7, 'R', .22, 0, 0, '4–1']], d: 'Chậm nhất nhóm Latin. Bước ở phách 2, 3, 4; phách 1 không bước mà để hông nói nốt.' },
    paso: { n: 'Paso doble', g: 'l', m: 2, mpm: [60, 62], sig: '2/4', len: 4, tr: [[0, 0], [1, 1]], st: [[0, 'R', .9, 0, 0, '1'], [1, 'L', .46, 0, 0, '2'], [2, 'R', 1.5, 0, 0, '3'], [3, 'L', 1.06, 0, 0, '4']], d: 'Nhạc hành khúc của trường đấu bò. Nam vào vai võ sĩ, nữ thường là tấm khăn choàng.' },
    jive: { n: 'Jive', g: 'l', m: 4, mpm: [42, 44], sig: '4/4', len: 6, tr: [[0, 0], [1, 1], [2, 0], [3, 1]], st: [[0, 'L', -.22, -.6, 0, '1'], [1, 'R', .22, .02, 0, '2'], [2, 'L', -.6, 0, 0, '3'], [2.75, 'R', -.25, 0, 0, 'a'], [3, 'L', -.8, 0, 0, '4'], [4, 'R', .05, 0, 0, '5'], [4.75, 'L', -.35, 0, 0, 'a'], [5, 'R', .22, 0, 0, '6']], d: 'Điệu cuối của bài thi Latin, khi chân đã rã rời: đá, nảy, và phải cười.' }
  };
  var cur = 'waltz', beat = 0, playing = false, sound = true, late = false, slow = 1, AC = null, si = 0, ti = 0, foot, lap = 0;
  function bpm(d) { return (d.mpm[0] + d.mpm[1]) / 2 * d.m; }
  // ===== âm thanh =====
  function hit(type, step) { if (!AC || !sound) return; var t = AC.currentTime + .01, g = AC.createGain(); g.connect(AC.destination);
    if (step) { var o1 = AC.createOscillator(); o1.type = 'triangle'; o1.frequency.value = 880; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .06); o1.connect(g); o1.start(t); o1.stop(t + .07); return; }
    var o = AC.createOscillator(); o.type = 'sine'; var f = [95, 210, 420][type], d = [.22, .13, .05][type]; o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + .05);
    g.gain.setValueAtTime([.5, .25, .1][type], t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); o.start(t); o.stop(t + d + .02); }
  // ===== hình =====
  var ti1 = txt(svg, { class: 'sk-t', x: 40, y: 52 }, ''), beats = el('g', {}, svg);
  el('rect', { x: 40, y: 150, width: 640, height: 700, rx: 14, fill: '#7a5230' }, svg); var bg = el('g', { stroke: 'rgba(0,0,0,.16)', 'stroke-width': 2 }, svg); for (var i = 1; i < 8; i++) el('line', { x1: 40 + i * 80, y1: 150, x2: 40 + i * 80, y2: 850 }, bg);
  var path = el('g', {}, svg), prints = el('g', {}, svg), CX = 370, CY = 640, SC = 178;
  function P(x, y) { return [CX + x * SC, CY - y * SC]; }
  function sole(p, c, op) { var g = el('g', { opacity: op }, p); el('ellipse', { cx: 0, cy: -20, rx: 24, ry: 34, fill: c }, g); el('ellipse', { cx: 0, cy: 34, rx: 17, ry: 20, fill: c }, g); return g; }
  var fL = sole(svg, '#38bdf8', 1), fR = sole(svg, '#fb923c', 1); txt(fL, { class: 'sk-d', 'text-anchor': 'middle', y: -12 }, 'T'); txt(fR, { class: 'sk-d', 'text-anchor': 'middle', y: -12 }, 'P');
  txt(svg, { class: 'sk-s', x: 60, y: 182 }, 'T: chân trái · P: chân phải'); 
  // sàn thu nhỏ
  txt(svg, { class: 'sk-t', x: 715, y: 182 }, 'Trên sàn đấu'); el('rect', { x: 715, y: 205, width: 310, height: 420, rx: 10, fill: '#8a5d36', stroke: '#fde68a', 'stroke-width': 3 }, svg);
  var lod = el('rect', { x: 770, y: 260, width: 200, height: 310, rx: 70, fill: 'none', stroke: '#fde68a', 'stroke-width': 3, 'stroke-dasharray': '10 9', opacity: .8 }, svg);
  var cp = el('g', {}, svg); el('circle', { cx: -11, r: 13, fill: '#0f1a2c', stroke: '#fff', 'stroke-width': 2 }, cp); el('circle', { cx: 11, r: 13, fill: '#e11d48', stroke: '#fff', 'stroke-width': 2 }, cp);
  var fl1 = txt(svg, { class: 'sk-s', x: 715, y: 665 }, ''), fl2 = txt(svg, { class: 'sk-s', x: 715, y: 700 }, ''), t1 = txt(svg, { class: 'sk-t sk-y', x: 715, y: 765 }, ''), t2 = txt(svg, { class: 'sk-s', x: 715, y: 802 }, ''), t3 = txt(svg, { class: 'sk-s', x: 715, y: 837 }, '');
  function start(d) { var s = { L: [-.22, 0, 0], R: [.22, 0, 0] }; if (d === D.jive || d === D.samba || d === D.cha || d === D.rumba) return s; return s; }
  function load(k) { cur = k; var d = D[k]; beat = 0; si = ti = 0; lap = 0; foot = start(d); foot.pL = foot.L; foot.pR = foot.R; foot.tL = foot.tR = -9;
    ti1.textContent = d.n + ' · nhịp ' + d.sig + ' · ' + d.mpm[0] + '–' + d.mpm[1] + ' ô nhịp/phút'; K.clear(beats); K.clear(path); K.clear(prints);
    var n = d.len; for (var i = 0; i < n; i++) { var one = i % d.m === 0; el('circle', { cx: 66 + i * 62, cy: 100, r: one ? 23 : 17, fill: '#22314e', stroke: one ? '#fde68a' : '#5f7599', 'stroke-width': 3 }, beats); txt(beats, { class: 'sk-s', x: 66 + i * 62, y: 107, 'text-anchor': 'middle' }, i % d.m + 1); }
    var minx = 9, maxx = -9, miny = 9, maxy = -9; d.st.concat([[0, '', -.22, 0], [0, '', .22, 0]]).forEach(function (s) { minx = Math.min(minx, s[2]); maxx = Math.max(maxx, s[2]); miny = Math.min(miny, s[3]); maxy = Math.max(maxy, s[3]); });
    SC = Math.min(185, 470 / (maxx - minx + .01), 500 / Math.max(.8, maxy - miny)); CX = 360 - (minx + maxx) / 2 * SC; CY = 520 + (miny + maxy) / 2 * SC;
    var seen = {}; d.st.forEach(function (s, i) { var p = P(s[2], s[3]), g = sole(prints, s[1] === 'L' ? '#7dd3fc' : '#fdba74', .28); g.setAttribute('transform', 'translate(' + p + ') rotate(' + s[4] + ') scale(.95)'); var key = s[2].toFixed(1) + '|' + s[3].toFixed(1); seen[key] = (seen[key] || 0) + 1; txt(prints, { class: 'sk-t sk-y', x: p[0], y: p[1] + 72 + (seen[key] - 1) * -128, 'text-anchor': 'middle' }, s[5]); });
    var tv = d.g === 's' || k === 'samba' || k === 'paso'; lod.setAttribute('opacity', tv ? .8 : 0); fl1.textContent = tv ? 'Đi vòng quanh sàn,' : 'Nhảy gần như tại chỗ,'; fl2.textContent = tv ? 'ngược chiều kim đồng hồ' : 'giữ góc sàn của mình';
    t1.textContent = Math.round(bpm(d)) + ' phách/phút'; t2.textContent = d.st.length + ' bước mỗi ' + n + ' phách'; t3.textContent = '≈ ' + Math.round(d.st.length / n * bpm(d) * 1.5) + ' bước / bài 90 giây'; place(0);
    K.say('<b>' + d.n + ' (' + (d.g === 's' ? 'Standard' : 'Latin') + ').</b> ' + d.d + ' Bấm <b>▶ Nhảy</b> để nghe nhịp và xem chân.'); }
  function place(now) { ['L', 'R'].forEach(function (f) { var a = foot['p' + f], b = foot[f], u = Math.min(1, Math.max(0, (now - foot['t' + f]) / .16)); u = u * u * (3 - 2 * u); var p = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); (f === 'L' ? fL : fR).setAttribute('transform', 'translate(' + p + ') rotate(' + (a[2] + (b[2] - a[2]) * u) + ') scale(' + (1 + .12 * Math.sin(Math.PI * u)) + ')'); }); }
  var clock = 0, bs = beats.childNodes, warn = 0;
  function wrap() { var d = D[cur]; var ev = []; d.st.forEach(function (s) { ev.push(s); }); return ev; }
  K.loop(function (dt) { var d = D[cur]; clock += dt; if (playing) { var b0 = beat; beat += dt * bpm(d) / 60 * slow; var off = late ? .38 : 0;
      // tiếng
      for (var bar = Math.floor(b0 / d.m) - 1; bar <= Math.floor(beat / d.m); bar++) d.tr.forEach(function (h) { var t = bar * d.m + h[0]; if (t >= b0 && t < beat && t >= 0) hit(h[1]); });
      // bước
      for (var L = Math.floor((b0 - off) / d.len) - 1; L <= Math.floor((beat - off) / d.len); L++) d.st.forEach(function (s) { var t = L * d.len + s[0] + off; if (L >= 0 && t >= b0 && t < beat) { if (s === d.st[0] && L > lap) { lap = L; var tr = Math.abs(foot.L[0] + .22) + Math.abs(foot.L[1]) + Math.abs(foot.R[0] - .22) + Math.abs(foot.R[1]); if (tr > .6 && d.g !== 'l' || cur === 'paso') { foot.L = [-.22, 0, 0]; foot.R = [.22, 0, 0]; foot.pL = foot.L; foot.pR = foot.R; } }
        var f = s[1]; foot['p' + f] = foot[f]; foot[f] = [s[2], s[3], s[4]]; foot['t' + f] = clock; hit(0, true); } });
      var bi = Math.floor(beat % d.len); for (var i = 0; i < d.len; i++) beats.childNodes[i * 2].setAttribute('fill', i === bi ? (late ? '#b91c1c' : '#f59e0b') : '#22314e'); }
    place(clock);
    var tv = lod.getAttribute('opacity') !== '0', a = playing || beat ? beat / d.len * .55 : 0; if (tv) { var per = 1, th = -a; set(cp, { transform: 'translate(' + (870 + 98 * Math.cos(th)) + ',' + (415 + 152 * Math.sin(th)) + ') rotate(' + (beat * (cur === 'vien' ? 120 : 22)) + ')' }); } else set(cp, { transform: 'translate(' + (820 + 16 * Math.sin(beat * Math.PI / 2)) + ',360) rotate(' + (18 * Math.sin(beat * Math.PI / 2)) + ')' }); });
  function go(on) { playing = on; if (on) { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (AC && AC.state === 'suspended') AC.resume(); } var b = K.tools.querySelector('[data-act="play"]'); b.textContent = on ? '⏸ Dừng' : '▶ Nhảy'; b.setAttribute('aria-pressed', on); }
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) go(false); });

  // ===== chấm hạng theo đa số =====
  var CN = ['Cặp A', 'Cặp B', 'Cặp C', 'Cặp D'], M0 = [[1, 1, 1, 1, 3, 3, 4], [2, 2, 2, 2, 1, 1, 1], [3, 3, 3, 3, 2, 2, 2], [4, 4, 4, 4, 4, 4, 3]], flip = false, how = 'da';
  function marks() { var m = M0.map(function (r) { return r.slice(); }); if (flip) { m[0][3] = 2; m[1][3] = 1; } return m; }
  function majority(m) { var res = [], left = [0, 1, 2, 3], need = 4, place = 1; for (var c = 1; c <= 4 && left.length; c++) { var q = left.map(function (i) { var g = m[i].filter(function (x) { return x <= c; }); return { i: i, n: g.length, s: g.reduce(function (a, b) { return a + b; }, 0) }; }).filter(function (x) { return x.n >= need; }).sort(function (a, b) { return b.n - a.n || a.s - b.s; }); q.forEach(function (x) { res[x.i] = place++; left.splice(left.indexOf(x.i), 1); }); } return res; }
  function mean(m) { var s = m.map(function (r, i) { return { i: i, s: r.reduce(function (a, b) { return a + b; }, 0) }; }).sort(function (a, b) { return a.s - b.s; }), r = []; s.forEach(function (x, k) { r[x.i] = k + 1; }); return r; }
  function board() { var m = marks(), r = how === 'da' ? majority(m) : mean(m), h = '<h3>Phiếu hạng của 7 giám khảo (ví dụ giả định)</h3><table><tr><th></th>' + 'abcdefg'.split('').map(function (x) { return '<th>' + x + '</th>'; }).join('') + '<th>Hạng</th></tr>';
    m.forEach(function (row, i) { h += '<tr><td>' + CN[i] + '</td>' + row.map(function (x, j) { return '<td' + (flip && j === 3 && i < 2 ? ' class="xau"' : '') + '>' + x + '</td>'; }).join('') + '<td><b class="' + (r[i] === 1 ? 'ok' : '') + '">' + r[i] + '</b></td></tr>'; });
    h += '</table>' + (how === 'da' ? '<p><b>Theo đa số.</b> Cặp nào được <b>ít nhất 4/7</b> giám khảo xếp nhất thì nhất. ' + (flip ? 'Giám khảo d đổi ý: giờ cặp B có 4 phiếu nhất và lên ngôi.' : 'Cặp A có 4 phiếu nhất: thắng, dù ba người còn lại xếp hạng 3, 3, 4.') + '</p>' : '<p><b>Theo tổng hạng.</b> Cộng hết phiếu: A = ' + m[0].reduce(function (a, b) { return a + b; }) + ', B = ' + m[1].reduce(function (a, b) { return a + b; }) + '. Tổng nhỏ hơn thì B thắng. Khiêu vũ không chọn cách này, vì một giám khảo cho hạng thật thấp có thể kéo cả cặp xuống.</p>'); K.board.innerHTML = h; }
  function lateMsg() { late ? (K.verdict('Lệch nhịp', 'bad'), K.say('<b>Bước trễ gần nửa phách.</b> Nghe tiếng chân (tách) rơi sau tiếng trống. Người ngồi xa cũng thấy “có gì sai sai”. Nhảy đúng nhạc là điều giám khảo nhìn trước tiên; bước đẹp mà lệch nhạc vẫn xếp sau.')) : (K.verdict('Đúng nhịp', 'good'), K.say('<b>Đúng nhịp.</b> Tiếng chân trùng tiếng trống. ' + D[cur].d)); }
  K.on({ 'data-d': function (v) { K.press('data-d', v); load(v); }, 'data-act': function (v) { if (v === 'play') go(!playing); }, 'data-late': function (v) { late = v === '1'; K.press('data-late', v); if (!playing) go(true); lateMsg(); }, 'data-spd': function (v) { slow = +v; K.press('data-spd', v); },
    'data-snd': function (v, b) { sound = K.toggle(b); }, 'data-how': function (v) { how = v; K.press('data-how', v); board(); }, 'data-flip': function (v, b) { flip = K.toggle(b); board(); } });
  K.cue(function (c) { if (D[c]) { K.press('data-d', c); load(c); go(true); } else if (c === 'lech' || c === 'dung') K.click('[data-late="' + (c === 'lech' ? 1 : 0) + '"]'); else if (c === 'daso' || c === 'tong') K.click('[data-how="' + (c === 'daso' ? 'da' : 'tb') + '"]'); else if (c === 'doiphieu') { K.click('[data-how="da"]'); K.click('[data-flip]'); } else if (c === 'cham') { K.click('[data-spd="0.5"]'); go(true); } });
  load('waltz'); board();
})();
