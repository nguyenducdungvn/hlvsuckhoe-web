/* Minh họa "Cầu lông cho người mới": sân nhìn từ trên cao + mặt cắt ngang (đường cầu bay tính bằng lực cản không khí)
   + bảng đọc điểm (ô giao theo điểm chẵn – lẻ, đánh đơn / đánh đôi). Hình vẽ tự dựng; kích thước sân, lưới,
   độ cao giao cầu 1,15 m theo Luật BWF. Đường bay dùng mô hình lực cản bậc hai, tốc độ rơi giới hạn ~6,8 m/s (minh họa). */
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
  var hint = document.createElement('div'); hint.className = 'hint'; hint.textContent = 'Hình vẽ minh họa · sân đúng tỉ lệ, người và cầu phóng to'; view.appendChild(hint);
  function readout(h) { out.innerHTML = h; }

  // ===== kích thước thật (m), Luật BWF =====
  var L = 13.40, W = 6.10, NET = 6.70, SS = 1.98, DL = 0.76, SG = 0.46, NH = 1.55, NHC = 1.524, SV = 1.15;
  var svg = el('svg', { viewBox: '0 0 1600 900', role: 'img', 'aria-label': 'Sân cầu lông vẽ minh họa nhìn từ trên cao, kèm mặt cắt ngang cho thấy đường cầu bay và bảng đọc điểm' }, view);
  el('style', {}, svg).textContent = '.t{fill:#c9d6ea;font:500 22px "Be Vietnam Pro",sans-serif}.sm{fill:#8fa3c4;font:500 18px "Be Vietnam Pro",sans-serif}.big{fill:#fde68a;font:700 76px "Be Vietnam Pro",sans-serif}.pl{fill:#0f1a2c;font:700 17px "Be Vietnam Pro",sans-serif}.y{fill:#fde68a}' +
    'svg.narrow .t{font-size:34px}svg.narrow .sm{font-size:28px}svg.narrow .big{font-size:96px}';
  el('rect', { x: 0, y: 0, width: 1600, height: 1600, fill: '#0f1a2c' }, svg);
  var G = { s: 70, ox: 60, oy: 80, gy: 850, hs: 36 };
  function X(x) { return G.ox + x * G.s; } function Y(y) { return G.oy + y * G.s; } function SY(h) { return G.gy - h * G.hs; }

  // nhìn từ trên
  var top = el('g', {}, svg);
  var courtR = el('rect', { fill: '#1f6b52', stroke: '#e2e8f0', 'stroke-width': 3 }, top);
  var hlS = el('rect', { fill: 'rgba(253,230,138,.28)' }, top), hlR = el('rect', { fill: 'rgba(56,189,248,.25)' }, top);
  var lines = el('g', { stroke: '#e2e8f0', 'stroke-width': 3 }, top), LN = [];
  for (var i = 0; i < 9; i++) LN.push(el('line', {}, lines));
  var netL = el('line', { stroke: '#f8fafc', 'stroke-width': 6, 'stroke-dasharray': '4 4' }, top);
  var zoneG = el('g', { opacity: 0 }, top), ZL = [];
  function zlab(t) { var e = txt(zoneG, { class: 'sm y', 'text-anchor': 'middle' }, t); ZL.push(e); return e; }
  zlab('vạch giao ngắn 1,98 m'); zlab('vạch giao dài (đôi)'); zlab('biên dọc đánh đơn');
  var marks = el('g', {}, top);
  var P = {}, PDEF = { A1: ['#38bdf8', 'Bạn'], A2: ['#7dd3fc', 'Đ.đội'], B1: ['#fb923c', 'Đ.thủ'], B2: ['#fdba74', 'Đ.thủ'] };
  Object.keys(PDEF).forEach(function (k) {
    var g = el('g', {}, top); el('circle', { r: 19, fill: PDEF[k][0], stroke: '#0f1a2c', 'stroke-width': 3 }, g);
    txt(g, { class: 'pl', 'text-anchor': 'middle', y: 6 }, k); txt(g, { class: 'sm', 'text-anchor': 'middle', y: -28 }, PDEF[k][1]); P[k] = { g: g, x: 0, y: 0 };
  });
  var shT = el('g', {}, top); el('circle', { r: 9, fill: '#fff', stroke: '#94a3b8', 'stroke-width': 2 }, shT);
  var trailT = el('polyline', { fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 3, 'stroke-dasharray': '5 6' }, top);

  // mặt cắt
  var side = el('g', {}, svg);
  var sGround = el('line', { stroke: '#64748b', 'stroke-width': 4 }, side);
  var sNet = el('rect', { fill: 'rgba(226,232,240,.25)', stroke: '#cbd5e1', 'stroke-width': 2, width: 8 }, side);
  var sTitle = txt(side, { class: 't' }, 'Mặt cắt ngang: cầu bay cao bao nhiêu, nhanh bao nhiêu');
  var hG = el('g', { opacity: 0 }, side), hSv = el('line', { stroke: '#fde68a', 'stroke-width': 2, 'stroke-dasharray': '8 6' }, hG), hSvT = txt(hG, { class: 'sm y' }, 'giao cầu: cả quả cầu thấp hơn 1,15 m'), hNT = txt(hG, { class: 'sm y', 'text-anchor': 'middle' }, 'lưới 1,55 m (giữa 1,524 m)');
  var trailS = el('polyline', { fill: 'none', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, side);
  var spG = el('g', {}, side);
  var sPl = {}; ['A1', 'B1'].forEach(function (k) { sPl[k] = el('rect', { width: 14, rx: 6, fill: PDEF[k][0], opacity: .85 }, side); });
  var shS = el('circle', { r: 8, fill: '#fff', stroke: '#94a3b8', 'stroke-width': 2 }, side);

  // bảng điểm
  var panel = el('g', {}, svg);
  var pBg = el('rect', { rx: 18, fill: '#16233a', stroke: '#2a3b5c', 'stroke-width': 2 }, panel);
  var pH = txt(panel, { class: 't' }, 'Bảng đọc điểm'), pBig = txt(panel, { class: 'big' }, '0 – 0');
  var pL = [0, 1, 2, 3, 4, 5].map(function () { return txt(panel, { class: 'sm' }, ''); });

  var narrow = false;
  function layout() {
    narrow = view.clientWidth < 600; svg.classList.toggle('narrow', narrow);
    if (narrow) { svg.setAttribute('viewBox', '0 0 1000 1540'); view.style.aspectRatio = '1000/1540'; G.s = 66; G.ox = 57; G.oy = 90; G.gy = 900; G.hs = 44;
      pBg.setAttribute('x', 30); pBg.setAttribute('y', 960); pBg.setAttribute('width', 940); pBg.setAttribute('height', 550);
      pH.setAttribute('x', 60); pH.setAttribute('y', 1020); pBig.setAttribute('x', 60); pBig.setAttribute('y', 1125); pL.forEach(function (e, i) { e.setAttribute('x', 60); e.setAttribute('y', 1185 + i * 52); }); sTitle.setAttribute('y', 560);
    } else { svg.setAttribute('viewBox', '0 0 1600 900'); view.style.aspectRatio = ''; G.s = 70; G.ox = 60; G.oy = 80; G.gy = 850; G.hs = 36;
      pBg.setAttribute('x', 1060); pBg.setAttribute('y', 60); pBg.setAttribute('width', 510); pBg.setAttribute('height', 800);
      pH.setAttribute('x', 1090); pH.setAttribute('y', 112); pBig.setAttribute('x', 1090); pBig.setAttribute('y', 205); pL.forEach(function (e, i) { e.setAttribute('x', 1090); e.setAttribute('y', 265 + i * 40); }); sTitle.setAttribute('y', 560); }
    sTitle.setAttribute('x', G.ox); drawStatic(); score(); draw(curT);
  }
  function ln(e, x1, y1, x2, y2) { e.setAttribute('x1', X(x1)); e.setAttribute('y1', Y(y1)); e.setAttribute('x2', X(x2)); e.setAttribute('y2', Y(y2)); }
  function rect(e, x1, y1, x2, y2) { e.setAttribute('x', X(Math.min(x1, x2))); e.setAttribute('y', Y(Math.min(y1, y2))); e.setAttribute('width', Math.abs(x2 - x1) * G.s); e.setAttribute('height', Math.abs(y2 - y1) * G.s); }
  function drawStatic() {
    rect(courtR, 0, 0, L, W);
    ln(LN[0], 0, SG, L, SG); ln(LN[1], 0, W - SG, L, W - SG); ln(LN[2], NET - SS, 0, NET - SS, W); ln(LN[3], NET + SS, 0, NET + SS, W);
    ln(LN[4], DL, 0, DL, W); ln(LN[5], L - DL, 0, L - DL, W); ln(LN[6], 0, W / 2, NET - SS, W / 2); ln(LN[7], NET + SS, W / 2, L, W / 2); ln(LN[8], 0, 0, 0, 0);
    ln(netL, NET, -0.3, NET, W + 0.3);
    ZL[0].setAttribute('x', X(NET - SS)); ZL[0].setAttribute('y', Y(-0.15)); ZL[1].setAttribute('x', X(DL + 0.2)); ZL[1].setAttribute('y', Y(W + 0.45)); ZL[2].setAttribute('x', X(10)); ZL[2].setAttribute('y', Y(SG - 0.1));
    sGround.setAttribute('x1', X(-0.5)); sGround.setAttribute('x2', X(L + 0.5)); sGround.setAttribute('y1', G.gy); sGround.setAttribute('y2', G.gy);
    sNet.setAttribute('x', X(NET) - 4); sNet.setAttribute('y', SY(NH)); sNet.setAttribute('height', NH * G.hs);
    hSv.setAttribute('x1', X(0)); hSv.setAttribute('x2', X(NET)); hSv.setAttribute('y1', SY(SV)); hSv.setAttribute('y2', SY(SV)); hSvT.setAttribute('x', X(0.1)); hSvT.setAttribute('y', SY(SV) - 10);
    hNT.setAttribute('x', X(NET)); hNT.setAttribute('y', SY(NH) - 12);
  }

  // ===== vật lý quả cầu: lực cản bậc hai, tốc độ rơi giới hạn VT =====
  var g0 = 9.81, VT = 6.8, KD = g0 / (VT * VT);
  function sim(x0, h0, v0, ang, dir) {
    var vx = v0 * Math.cos(ang) * dir, vh = v0 * Math.sin(ang), x = x0, h = h0, t = 0, dt = 0.004, pts = [{ t: 0, x: x, h: h, v: v0 }];
    while (h > 0 && t < 8) { var v = Math.sqrt(vx * vx + vh * vh); vx -= KD * v * vx * dt; vh -= (g0 + KD * v * vh) * dt; x += vx * dt; h += vh * dt; t += dt;
      if (Math.round(t / dt) % 5 === 0 || h <= 0) pts.push({ t: t, x: x, h: Math.max(0, h), v: v }); }
    return pts;
  }
  function aim(x0, h0, v0, xt, dir, high) { var best = null, bd = 1e9;
    for (var a = -35; a <= 80; a += 0.5) { if (high === 'flat' ? (a < -15 || a > 15) : high ? a < 20 : a > 45) continue; var p = sim(x0, h0, v0, a * Math.PI / 180, dir), xe = p[p.length - 1].x, d = Math.abs(xe - xt); if (d < bd) { bd = d; best = p; } }
    return best; }
  function netClear(p) { for (var i = 1; i < p.length; i++) if ((p[i - 1].x - NET) * (p[i].x - NET) <= 0) return p[i].h; return 99; }

  // ===== kịch bản =====
  var mode = 'don', SC = {};
  function shot(o) { // o: from [x,y,h], to [x,y], v (km/h), high
    var dir = o.to[0] > o.from[0] ? 1 : -1, p = aim(o.from[0], o.from[2], o.v / 3.6, o.to[0], dir, o.high);
    var x0 = o.from[0], x1 = p[p.length - 1].x; p.forEach(function (q) { var u = (q.x - x0) / ((x1 - x0) || 1); q.y = o.from[1] + (o.to[1] - o.from[1]) * u; });
    return p; }
  SC.giao = function () { return { pos: { A1: [4.2, 4.3], B1: [9.6, 1.8] }, p: shot({ from: [4.4, 4.3, 0.95], to: [12.9, 1.6], v: 95, high: true }), n: 'Giao cầu cao sâu (đánh đơn)',
    r: 'Giao từ <b>ô bên phải</b> (điểm của bạn đang chẵn) sang <b>ô chéo</b> phía đối thủ. Lúc vợt chạm cầu, cả quả cầu phải <b>thấp hơn 1,15 m</b>, vợt đánh từ dưới lên, hai chân đứng yên chạm sàn. Bật <b>Lớp đo</b> để thấy vạch 1,15 m.', ok: 'Giao đúng luật' }; };
  SC.giaoloi = function () { var r = SC.giao(); r.p = shot({ from: [4.4, 4.3, 1.28], to: [12.9, 1.6], v: 95, high: true }); r.n = 'Giao cầu quá cao'; r.bad = 'Lỗi giao cầu: chạm cầu cao hơn 1,15 m';
    r.r = 'Cùng cú giao nhưng chạm cầu ở <b>1,28 m</b> – cao hơn vạch 1,15 m. Trọng tài giao cầu đo bằng một thước cố định trên giá: lỗi, mất điểm và mất quyền giao. Luật “độ cao cố định” này được BWF áp dụng từ năm 2018, thay cho cách cũ dựa vào eo và xương sườn từng người.'; return r; };
  SC.phong = function () { return { pos: { A1: [1.2, 3.0], B1: [9.0, 3.0] }, p: shot({ from: [1.2, 3.0, 2.6], to: [12.9, 3.4], v: 160, high: true }), n: 'Phông cầu cao sâu (clear)',
    r: 'Cú phông đẩy đối thủ về cuối sân, cho bạn thời gian về giữa. Để ý đường bay ở mặt cắt: cầu đi lên nhanh rồi <b>rơi gần như thẳng đứng</b> – vì lông cầu hãm tốc rất mạnh. Rời vợt ~160 km/h, chạm sàn chỉ còn khoảng 20–25 km/h.', ok: 'Cầu trong – sâu tận cuối sân' }; };
  SC.dap = function () { return { pos: { A1: [4.2, 2.6], B1: [10.8, 3.4] }, p: shot({ from: [4.4, 2.6, 2.9], to: [10.2, 4.3], v: 320, high: false }), n: 'Đập cầu (smash)',
    r: 'Nhảy lên đập cầu ở độ cao ~2,9 m, cầu rời vợt khoảng <b>320 km/h</b>, chưa tới 0,2 giây đã cắm xuống sân bên kia – lúc chạm sàn chỉ còn khoảng một phần tư tốc độ ban đầu. Kỷ lục được Guinness ghi nhận năm 2023 là 565 km/h trong một buổi thử nghiệm; không quả bóng nào trong thể thao hãm tốc nhanh như quả cầu.', ok: 'Đập cắm xuống – điểm!' }; };
  SC.bonho = function () { return { pos: { A1: [1.6, 3.4], B1: [11.6, 3.0] }, p: shot({ from: [1.6, 3.4, 2.5], to: [8.45, 2.4], v: 60, high: 'flat' }), n: 'Bỏ nhỏ (drop)',
    r: 'Cùng động tác giơ vợt như phông cầu, nhưng chạm nhẹ: cầu lướt qua lưới rồi rơi trước vạch giao ngắn. Đối thủ đứng cuối sân phải lao lên – đó là lúc dễ lật cổ chân, đứt gân gót nhất. Đánh hay là <b>che giấu</b>: phông, bỏ nhỏ và đập phải trông giống nhau đến phút cuối.', ok: 'Cầu rơi sát lưới' }; };
  SC.vach = function () { return { pos: { A1: [3.0, 3.0], B1: [9.0, 3.0] }, p: shot({ from: [3.0, 3.0, 2.4], to: [11.4, W - SG], v: 110, high: false }), n: 'Cầu chạm vạch',
    r: 'Cầu rơi đúng lên vạch biên dọc đánh đơn. Luật cầu lông: <b>chạm vạch là cầu trong</b> – vạch thuộc về sân. Trọng tài biên nhìn chỗ đế cầu chạm sàn đầu tiên, không nhìn lông cầu.', ok: 'Chạm vạch = cầu trong' }; };
  SC.bien = function () { return { pos: { A1: [3.0, 3.0], B1: [9.0, 3.0] }, p: shot({ from: [3.0, 3.0, 2.4], to: [11.2, W - 0.22], v: 110, high: false }), n: 'Rơi giữa hai vạch biên',
    r: 'Cầu rơi vào dải hẹp 0,46 m giữa biên đánh đơn và biên đánh đôi. Bấm <b>Đánh đơn / Đánh đôi</b> rồi chạy lại: cùng một chỗ rơi, đánh đơn là <b>ngoài</b>, đánh đôi là <b>trong</b>. Ngược lại khi giao cầu đánh đôi, ô giao lại <b>ngắn hơn</b> (dừng ở vạch giao dài 0,76 m trước biên cuối).' }; };
  function judge(s, p) { var e = p[p.length - 1], x = e.x, y = e.y, side = x > NET, nc = netClear(p);
    if (nc < (Math.abs(y - W / 2) < 0.3 ? NHC : NH)) return ['Cầu chạm lưới', 'bad'];
    var y0 = mode === 'don' ? SG : 0, y1 = mode === 'don' ? W - SG : W;
    if (!side || x > L || y < y0 - 0.02 || y > y1 + 0.02) return ['Cầu ngoài (' + (mode === 'don' ? 'đánh đơn' : 'đánh đôi') + ')', 'bad'];
    return [s.ok || 'Cầu trong (' + (mode === 'don' ? 'đánh đơn' : 'đánh đôi') + ')', 'good']; }

  var cur = null, curT = 0, t0 = 0, spd = 1, run = false, lastName = 'giao', layerH = false;
  function play(name) { lastName = name; cur = SC[name](); curT = 0; t0 = performance.now(); run = true;
    var p = cur.p, e = p[p.length - 1]; marks.innerHTML = '';
    trailT.setAttribute('points', p.map(function (q) { return X(q.x) + ',' + Y(q.y); }).join(' ')); trailS.setAttribute('points', p.map(function (q) { return X(q.x) + ',' + SY(q.h); }).join(' '));
    spG.innerHTML = ''; if (layerH) [0, 0.15, 0.35, 0.6].forEach(function (f) { var q = p[Math.min(p.length - 1, Math.round(f * (p.length - 1)))]; txt(spG, { class: 'sm y', x: X(q.x) + 8, y: SY(q.h) - 12 }, Math.round(q.v * 3.6) + ' km/h'); });
    if (layerH) { var q = p[p.length - 1]; txt(spG, { class: 'sm y', x: X(q.x) + 8, y: SY(0.4) }, Math.round(q.v * 3.6) + ' km/h'); }
    readout('<b>' + cur.n + '.</b> ' + cur.r + ' <span style="opacity:.75">Thời gian bay: ' + fmt(e.t, 2) + ' s.</span>');
    for (var k in P) { var ps = cur.pos[k]; P[k].g.style.display = ps || (mode === 'doi') ? '' : 'none'; }
    var pd = mode === 'doi' ? { A2: [cur.pos.A1[0] < 3 ? 4.6 : 1.8, W - cur.pos.A1[1]], B2: [cur.pos.B1[0] > 10 ? 8.8 : 11.6, W - cur.pos.B1[1]] } : {};
    for (k in P) { var pp = cur.pos[k] || pd[k]; if (pp) { P[k].x = pp[0]; P[k].y = pp[1]; P[k].g.setAttribute('transform', 'translate(' + X(pp[0]) + ',' + Y(pp[1]) + ')'); } }
    ['A1', 'B1'].forEach(function (k) { sPl[k].setAttribute('x', X(P[k].x) - 7); sPl[k].setAttribute('y', SY(1.75)); sPl[k].setAttribute('height', 1.75 * G.hs); }); }
  function draw(t) { if (!cur) return; var p = cur.p, i = 0; while (i < p.length - 1 && p[i + 1].t < t) i++; var q = p[i];
    shT.setAttribute('transform', 'translate(' + X(q.x) + ',' + Y(q.y) + ')'); shS.setAttribute('cx', X(q.x)); shS.setAttribute('cy', SY(q.h)); }
  function frame(now) { if (run && cur) { curT = (now - t0) / 1000 * spd; var e = cur.p[cur.p.length - 1];
      if (curT >= e.t) { curT = e.t; run = false; draw(curT); var j = cur.bad ? [cur.bad, 'bad'] : judge(cur, cur.p); verdict(j[0], j[1]);
        el('circle', { cx: X(e.x), cy: Y(e.y), r: 14, fill: 'none', stroke: j[1] === 'good' ? '#4ade80' : '#f87171', 'stroke-width': 4 }, marks); }
      else draw(curT); }
    requestAnimationFrame(frame); }

  // ===== bảng điểm: tính mọi pha, 21 điểm, hơn 2, chạm 30 =====
  var S;
  function newGame() { S = { a: 0, b: 0, srv: 'A', last: null, over: null, aR: 'A1', bR: 'B1' }; score(); }
  function point(w) { if (S.over) return; var mine = w === 'A' ? 'a' : 'b';
    if (w === S.srv && mode === 'doi') { if (w === 'A') S.aR = S.aR === 'A1' ? 'A2' : 'A1'; else S.bR = S.bR === 'B1' ? 'B2' : 'B1'; }
    S[mine]++; S.last = w === S.srv ? 'giữ giao' : 'giành giao'; S.srv = w;
    var hi = Math.max(S.a, S.b), d = Math.abs(S.a - S.b); if ((hi >= 21 && d >= 2) || hi === 30) S.over = (S.a > S.b ? 'Bạn' : 'Đối thủ') + ' thắng ván ' + S.a + ' – ' + S.b + (hi === 30 ? ' (chạm 30: điểm thứ 30 thắng luôn)' : '');
    score(); }
  function score() { if (!S) return; var sv = S.srv === 'A' ? S.a : S.b, right = sv % 2 === 0;
    var who = mode === 'doi' ? (S.srv === 'A' ? (right ? S.aR : (S.aR === 'A1' ? 'A2' : 'A1')) : (right ? S.bR : (S.bR === 'B1' ? 'B2' : 'B1'))) : (S.srv === 'A' ? 'A1' : 'B1');
    pBig.textContent = S.a + ' – ' + S.b;
    var lines = [(mode === 'don' ? 'Đánh đơn' : 'Đánh đôi') + ' · ván đến 21, hơn 2 điểm, chạm 30',
      'Giao cầu: ' + (S.srv === 'A' ? 'bên bạn' : 'đối thủ') + ' (' + who + ')',
      'Điểm bên giao ' + sv + (right ? ' – chẵn → ô PHẢI' : ' – lẻ → ô TRÁI'),
      S.last ? 'Pha vừa rồi: bên thắng ' + S.last : 'Bấm “Bên bạn thắng pha” / “Đối thủ thắng pha”',
      mode === 'doi' ? 'Đôi: chỉ bên giao thắng pha mới đổi ô cho nhau' : 'Đơn: người giao đổi ô theo điểm của mình',
      S.over || (Math.max(S.a, S.b) >= 20 && S.a === S.b ? 'Hòa ' + S.a + ': phải hơn 2 điểm' : '')];
    pL.forEach(function (e, i) { e.textContent = lines[i] || ''; });
    // tô ô giao / ô đỡ
    var aSide = S.srv === 'A', yS1 = right === aSide ? W / 2 : 0, yS2 = right === aSide ? W : W / 2;
    var fy0 = mode === 'don' ? SG : 0, fy1 = mode === 'don' ? W - SG : W, back = mode === 'don' ? 0 : DL;
    function clampY(a, b) { return [Math.max(a, fy0), Math.min(b, fy1)]; }
    var sy = clampY(yS1, yS2), ry = clampY(W - yS2, W - yS1);
    if (aSide) { rect(hlS, back, sy[0], NET - SS, sy[1]); rect(hlR, NET + SS, ry[0], L - back, ry[1]); }
    else { rect(hlS, NET + SS, W - sy[1], L - back, W - sy[0]); rect(hlR, back, W - ry[1], NET - SS, W - ry[0]); } }

  function press(attr, v) { tools.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === v ? 'true' : 'false'); }); }
  tools.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-scen')) { press('data-scen', b.getAttribute('data-scen')); play(b.getAttribute('data-scen')); }
    else if (b.hasAttribute('data-mode')) { mode = b.getAttribute('data-mode'); press('data-mode', mode); newGame(); play(lastName); }
    else if (b.hasAttribute('data-pt')) { var v = b.getAttribute('data-pt'); if (v === 'new') newGame(); else point(v); }
    else if (b.hasAttribute('data-layer')) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
      if (b.getAttribute('data-layer') === 'h') { layerH = on; hG.setAttribute('opacity', on ? 1 : 0); play(lastName); } else zoneG.setAttribute('opacity', on ? 1 : 0); }
    else if (b.hasAttribute('data-spd')) { spd = +b.getAttribute('data-spd'); press('data-spd', b.getAttribute('data-spd')); play(lastName); }
    else if (b.getAttribute('data-act') === 'play') play(lastName); });
  document.addEventListener('guide:cue', function (e) { var c = e.detail;
    if (SC[c]) { press('data-scen', c); play(c); }
    else if (c === 'open') { press('data-scen', 'dap'); play('dap'); }
    else if (c === 'don' || c === 'doi') { mode = c; press('data-mode', c); newGame(); play('bien'); }
    else if (c === 'diem') { newGame(); [0, 1, 2].forEach(function () { }); readout('Bấm <b>Bên bạn thắng pha</b> vài lần và để ý ô vàng (ô giao) đổi phải – trái theo điểm chẵn – lẻ của bên giao.'); }
    else if (c === 'do') { var lb = tools.querySelector('[data-layer="h"]'); if (lb.getAttribute('aria-pressed') !== 'true') lb.click(); else play(lastName); }
    else if (c === 'vung') { var zb = tools.querySelector('[data-layer="z"]'); if (zb.getAttribute('aria-pressed') !== 'true') zb.click(); } });
  window.addEventListener('resize', function () { if ((view.clientWidth < 600) !== narrow) layout(); });
  newGame(); layout(); play('giao'); requestAnimationFrame(frame);
})();
