/* Bộ máy bàn cờ dùng chung cho hai bài "Cờ tướng" và "Cờ vua" (HLV, 12/2026).
   - Luật đầy đủ: cờ tướng (cản chân mã, cản mắt tượng, pháo cần ngòi, lộ mặt tướng, tốt qua sông,
     hết nước đi là thua, chiếu dai bị xử thua) và cờ vua (nhập thành, bắt tốt qua đường, phong cấp,
     chiếu hết, hòa pat, lặp lại ba lần, luật 50 nước, không đủ quân chiếu hết).
   - Máy chơi đơn giản (tìm 3 nước, đếm giá trị quân) để người đọc thử sức – không phải máy mạnh.
   - Vẽ SVG tự dựng, không dùng ảnh. window.CoBan.create(...) trả về đối tượng điều khiển bàn cờ. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }

  /* ===================== LUẬT ===================== */
  var DIM = { xq: [9, 10], ch: [8, 8] };
  var XQ_START = 'rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w';
  var CH_START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0';

  function parse(kind, fen) {
    var W = DIM[kind][0], H = DIM[kind][1], parts = fen.split(' '), rows = parts[0].split('/');
    var b = new Array(W * H).fill(null);
    for (var y = 0; y < H; y++) { var x = 0, r = rows[y] || '';
      for (var i = 0; i < r.length; i++) { var ch = r[i];
        if (/\d/.test(ch)) x += +ch; else { b[y * W + x] = { t: ch.toLowerCase(), c: ch === ch.toUpperCase() ? 'w' : 'b' }; x++; } } }
    var p = { kind: kind, W: W, H: H, b: b, side: parts[1] === 'b' ? 'b' : 'w', castle: '', ep: -1, half: 0 };
    if (kind === 'ch') { p.castle = parts[2] && parts[2] !== '-' ? parts[2] : ''; p.ep = parts[3] && parts[3] !== '-' ? sqOf(p, parts[3]) : -1; p.half = +(parts[4] || 0); }
    return p;
  }
  function sqOf(p, s) { return (8 - +s[1]) * 8 + (s.charCodeAt(0) - 97); }
  function clone(p) { return { kind: p.kind, W: p.W, H: p.H, b: p.b.slice(), side: p.side, castle: p.castle, ep: p.ep, half: p.half }; }
  function opp(c) { return c === 'w' ? 'b' : 'w'; }
  function key(p) { var s = ''; for (var i = 0; i < p.b.length; i++) { var q = p.b[i]; s += q ? (q.c === 'w' ? q.t.toUpperCase() : q.t) : '.'; } return s + p.side + p.castle + p.ep; }

  /* ---- cờ tướng ---- */
  function inPal(c, x, y) { return x >= 3 && x <= 5 && y >= 0 && y <= 9 && (c === 'w' ? y >= 7 : y <= 2); }
  function ownSide(c, y) { return c === 'w' ? y >= 5 : y <= 4; }
  function xqTargets(p, s, attackOnly) {
    var W = p.W, H = p.H, x = s % W, y = (s / W) | 0, q = p.b[s], c = q.c, out = [];
    function at(xx, yy) { return xx >= 0 && xx < W && yy >= 0 && yy < H; }
    function add(xx, yy) { var t = p.b[yy * W + xx]; if (!t || t.c !== c || attackOnly) out.push(yy * W + xx); }
    var D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], X4 = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    if (q.t === 'k') D4.forEach(function (d) { var a = x + d[0], bb = y + d[1]; if (inPal(c, a, bb)) add(a, bb); });
    else if (q.t === 'a') X4.forEach(function (d) { var a = x + d[0], bb = y + d[1]; if (inPal(c, a, bb)) add(a, bb); });
    else if (q.t === 'b') X4.forEach(function (d) { var a = x + 2 * d[0], bb = y + 2 * d[1]; if (at(a, bb) && ownSide(c, bb) && !p.b[(y + d[1]) * W + x + d[0]]) add(a, bb); });
    else if (q.t === 'n') D4.forEach(function (d) { var lx = x + d[0], ly = y + d[1]; if (!at(lx, ly) || p.b[ly * W + lx]) return;
      [[d[0] * 2 + d[1], d[1] * 2 + d[0]], [d[0] * 2 - d[1], d[1] * 2 - d[0]]].forEach(function (e) { var a = x + e[0], bb = y + e[1]; if (at(a, bb)) add(a, bb); }); });
    else if (q.t === 'r') D4.forEach(function (d) { var a = x + d[0], bb = y + d[1]; while (at(a, bb)) { var t = p.b[bb * W + a]; if (!t) out.push(bb * W + a); else { if (t.c !== c || attackOnly) out.push(bb * W + a); break; } a += d[0]; bb += d[1]; } });
    else if (q.t === 'c') D4.forEach(function (d) { var a = x + d[0], bb = y + d[1], screen = false;
      while (at(a, bb)) { var t = p.b[bb * W + a];
        if (!screen) { if (!t) { if (!attackOnly) out.push(bb * W + a); } else screen = true; }
        else { if (!t) { if (attackOnly) out.push(bb * W + a); } else { if (t.c !== c || attackOnly) out.push(bb * W + a); break; } }
        a += d[0]; bb += d[1]; } });
    else if (q.t === 'p') { var f = c === 'w' ? -1 : 1; if (at(x, y + f)) add(x, y + f); if (!ownSide(c, y)) { if (at(x - 1, y)) add(x - 1, y); if (at(x + 1, y)) add(x + 1, y); } }
    return out;
  }
  function kingSq(p, c) { for (var i = 0; i < p.b.length; i++) { var q = p.b[i]; if (q && q.t === 'k' && q.c === c) return i; } return -1; }
  function facing(p) { var a = kingSq(p, 'w'), b = kingSq(p, 'b'); if (a < 0 || b < 0 || a % p.W !== b % p.W) return false;
    for (var s = b + p.W; s < a; s += p.W) if (p.b[s]) return false; return true; }

  /* ---- cờ vua ---- */
  function chTargets(p, s, attackOnly) {
    var x = s % 8, y = (s / 8) | 0, q = p.b[s], c = q.c, out = [];
    function at(a, b) { return a >= 0 && a < 8 && b >= 0 && b < 8; }
    function add(a, b) { var t = p.b[b * 8 + a]; if (!t || t.c !== c || attackOnly) out.push(b * 8 + a); }
    function slide(ds) { ds.forEach(function (d) { var a = x + d[0], b = y + d[1]; while (at(a, b)) { var t = p.b[b * 8 + a]; if (!t) out.push(b * 8 + a); else { if (t.c !== c || attackOnly) out.push(b * 8 + a); break; } a += d[0]; b += d[1]; } }); }
    var R = [[1, 0], [-1, 0], [0, 1], [0, -1]], B = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    if (q.t === 'n') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(function (d) { if (at(x + d[0], y + d[1])) add(x + d[0], y + d[1]); });
    else if (q.t === 'b') slide(B); else if (q.t === 'r') slide(R); else if (q.t === 'q') slide(R.concat(B));
    else if (q.t === 'k') R.concat(B).forEach(function (d) { if (at(x + d[0], y + d[1])) add(x + d[0], y + d[1]); });
    else if (q.t === 'p') { var f = c === 'w' ? -1 : 1;
      [-1, 1].forEach(function (dx) { var a = x + dx, b = y + f; if (!at(a, b)) return; var t = p.b[b * 8 + a];
        if (attackOnly || (t && t.c !== c) || b * 8 + a === p.ep) out.push(b * 8 + a); });
      if (!attackOnly && at(x, y + f) && !p.b[(y + f) * 8 + x]) { out.push((y + f) * 8 + x);
        var start = c === 'w' ? 6 : 1; if (y === start && !p.b[(y + 2 * f) * 8 + x]) out.push((y + 2 * f) * 8 + x); } }
    return out;
  }
  function targets(p, s, attackOnly) { return p.kind === 'xq' ? xqTargets(p, s, attackOnly) : chTargets(p, s, attackOnly); }
  function attacked(p, s, by) { for (var i = 0; i < p.b.length; i++) { var q = p.b[i]; if (q && q.c === by && targets(p, i, true).indexOf(s) >= 0) return true; } return false; }
  function inCheck(p, c) { var k = kingSq(p, c); if (k < 0) return false; if (p.kind === 'xq' && facing(p)) return true; return attacked(p, k, opp(c)); }

  function make(p, m) { // trả về thế mới
    var n = clone(p), q = n.b[m.f], cap = n.b[m.t];
    n.b[m.t] = q; n.b[m.f] = null;
    if (p.kind === 'ch') {
      n.ep = -1; n.half = (q.t === 'p' || cap) ? 0 : p.half + 1;
      if (q.t === 'p') { if (m.t === p.ep && !cap) { var ys = (m.f / 8) | 0; n.b[ys * 8 + m.t % 8] = null; }
        if (Math.abs(m.t - m.f) === 16) n.ep = (m.t + m.f) / 2;
        var ry = (m.t / 8) | 0; if (ry === 0 || ry === 7) n.b[m.t] = { t: m.promo || 'q', c: q.c }; }
      if (q.t === 'k' && Math.abs(m.t - m.f) === 2) { var row = m.f - (m.f % 8); if (m.t > m.f) { n.b[row + 5] = n.b[row + 7]; n.b[row + 7] = null; } else { n.b[row + 3] = n.b[row]; n.b[row] = null; } }
      var cs = n.castle; function rm(ch) { cs = cs.replace(ch, ''); }
      if (q.t === 'k') { if (q.c === 'w') { rm('K'); rm('Q'); } else { rm('k'); rm('q'); } }
      [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']].forEach(function (z) { if (m.f === z[0] || m.t === z[0]) rm(z[1]); });
      n.castle = cs;
    }
    n.side = opp(p.side); return n;
  }
  function legal(p, onlyFrom) {
    var res = [], c = p.side;
    for (var s = 0; s < p.b.length; s++) { var q = p.b[s]; if (!q || q.c !== c) continue; if (onlyFrom != null && s !== onlyFrom) continue;
      targets(p, s, false).forEach(function (t) { var m = { f: s, t: t }; var n = make(p, m); if (!inCheck(n, c)) res.push(m); });
      if (p.kind === 'ch' && q.t === 'k' && !inCheck(p, c)) { var row = c === 'w' ? 56 : 0; if (s === row + 4) {
        if (p.castle.indexOf(c === 'w' ? 'K' : 'k') >= 0 && !p.b[row + 5] && !p.b[row + 6] && p.b[row + 7] && p.b[row + 7].t === 'r' && !attacked(p, row + 5, opp(c)) && !attacked(p, row + 6, opp(c))) res.push({ f: s, t: row + 6, castle: 'O-O' });
        if (p.castle.indexOf(c === 'w' ? 'Q' : 'q') >= 0 && !p.b[row + 3] && !p.b[row + 2] && !p.b[row + 1] && p.b[row] && p.b[row].t === 'r' && !attacked(p, row + 3, opp(c)) && !attacked(p, row + 2, opp(c))) res.push({ f: s, t: row + 2, castle: 'O-O-O' }); } } }
    return res;
  }
  /* Vì sao một nước không đi được (để giải thích cho người đọc) */
  function whyNot(p, f, t) {
    var q = p.b[f]; if (!q) return '';
    var ps = targets(p, f, false);
    if (ps.indexOf(t) >= 0) { var n = make(p, { f: f, t: t });
      if (p.kind === 'xq' && facing(n)) return 'Nước này làm hai Tướng <b>nhìn thẳng mặt nhau</b> trên cùng một cột trống – luật cấm “lộ mặt tướng”.';
      return inCheck(p, p.side) ? 'Tướng/Vua của bạn đang bị chiếu: nước này không gỡ được.' : 'Nước này để Tướng/Vua của chính bạn bị ăn – không được đi.'; }
    if (p.kind === 'xq') { var W = p.W, fx = f % W, fy = (f / W) | 0, tx = t % W, ty = (t / W) | 0, dx = tx - fx, dy = ty - fy;
      if (q.t === 'n' && ((Math.abs(dx) === 1 && Math.abs(dy) === 2) || (Math.abs(dx) === 2 && Math.abs(dy) === 1))) {
        var lx = fx + (Math.abs(dx) === 2 ? dx / 2 : 0), ly = fy + (Math.abs(dy) === 2 ? dy / 2 : 0); if (p.b[ly * W + lx]) return '<b>Cản chân mã</b>: có quân đứng sát Mã theo hướng nó định đi, Mã không “bước” qua được.'; }
      if (q.t === 'b' && Math.abs(dx) === 2 && Math.abs(dy) === 2) { if (!ownSide(q.c, ty)) return '<b>Tượng không qua sông</b> – Tượng chỉ giữ nhà.'; if (p.b[(fy + dy / 2) * W + fx + dx / 2]) return '<b>Cản mắt tượng</b>: điểm giữa đường chéo có quân, Tượng không đi được.'; }
      if (q.t === 'c' && (dx === 0 || dy === 0) && p.b[t]) return '<b>Pháo ăn quân phải có đúng một “ngòi”</b> (một quân đứng giữa, của bên nào cũng được).';
      if ((q.t === 'k' || q.t === 'a') && !inPal(q.c, tx, ty)) return 'Tướng và Sĩ chỉ được ở trong <b>cung</b> (ô 3 × 3 có hai đường chéo).';
      if (q.t === 'p' && ownSide(q.c, fy) && dy === 0) return '<b>Tốt chưa qua sông</b> chỉ được tiến thẳng; qua sông rồi mới được đi ngang. Tốt không bao giờ lùi.'; }
    else if (q.t === 'k' && Math.abs(t - f) === 2) return 'Không nhập thành được: Vua hoặc Xe đã đi, có quân chắn, hoặc Vua đang bị chiếu / phải đi qua ô bị khống chế.';
    return '';
  }

  /* ---------- tên, ký hiệu ---------- */
  var NAME = { xq: { k: 'Tướng', a: 'Sĩ', b: 'Tượng', n: 'Mã', r: 'Xe', c: 'Pháo', p: 'Tốt' }, ch: { k: 'Vua', q: 'Hậu', r: 'Xe', b: 'Tượng', n: 'Mã', p: 'Tốt' } };
  var HAN = { w: { k: '帥', a: '仕', b: '相', n: '傌', r: '俥', c: '炮', p: '兵' }, b: { k: '將', a: '士', b: '象', n: '馬', r: '車', c: '砲', p: '卒' } };
  var GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  var XQ_LET = { k: 'Tg', a: 'S', b: 'T', n: 'M', r: 'X', c: 'P', p: 'B' }, CH_LET = { k: 'V', q: 'H', r: 'X', b: 'T', n: 'M', p: '' };
  var VAL = { xq: { k: 0, a: 2, b: 2, n: 4, r: 9, c: 4.5, p: 1 }, ch: { k: 0, q: 9, r: 5, b: 3.25, n: 3, p: 1 } };

  function xqFile(c, x) { return c === 'w' ? 9 - x : x + 1; }
  function notation(p, m) {
    var q = p.b[m.f];
    if (p.kind === 'xq') {
      var W = p.W, fx = m.f % W, fy = (m.f / W) | 0, tx = m.t % W, ty = (m.t / W) | 0, fw = q.c === 'w' ? -1 : 1;
      var lab = XQ_LET[q.t] + xqFile(q.c, fx);
      for (var yy = 0; yy < p.H; yy++) { if (yy === fy) continue; var o = p.b[yy * W + fx]; if (o && o.c === q.c && o.t === q.t) { var ahead = (yy - fy) * fw > 0; lab = XQ_LET[q.t] + (ahead ? 's' : 't'); break; } }
      var dy = (ty - fy) * fw, sign = dy > 0 ? '.' : dy < 0 ? '/' : '-', num;
      if (sign === '-') num = xqFile(q.c, tx); else num = 'abn'.indexOf(q.t) >= 0 ? xqFile(q.c, tx) : Math.abs(ty - fy);
      return lab + sign + num;
    }
    if (m.castle) return m.castle;
    var file = 'abcdefgh', sq = function (s) { return file[s % 8] + (8 - ((s / 8) | 0)); };
    var cap = p.b[m.t] || (q.t === 'p' && m.t === p.ep), s = CH_LET[q.t];
    if (q.t === 'p') s = cap ? file[m.f % 8] : '';
    else { var others = legal(p).filter(function (o) { return o.t === m.t && o.f !== m.f && p.b[o.f].t === q.t; });
      if (others.length) { var sameF = others.some(function (o) { return o.f % 8 === m.f % 8; }), sameR = others.some(function (o) { return ((o.f / 8) | 0) === ((m.f / 8) | 0); });
        s += !sameF ? file[m.f % 8] : !sameR ? (8 - ((m.f / 8) | 0)) : sq(m.f); } }
    s += (cap ? 'x' : '') + sq(m.t);
    var ry = (m.t / 8) | 0; if (q.t === 'p' && (ry === 0 || ry === 7)) s += '=' + CH_LET[m.promo || 'q'];
    return s;
  }
  function status(p, rep) { // kết thúc ván?
    var ms = legal(p), chk = inCheck(p, p.side);
    if (!ms.length) { if (p.kind === 'xq') return { over: true, win: opp(p.side), why: chk ? 'chiếu hết' : 'hết nước đi (cờ tướng: bên hết nước là thua)' };
      return chk ? { over: true, win: opp(p.side), why: 'chiếu hết' } : { over: true, win: null, why: 'hòa pat – bên phải đi không bị chiếu nhưng hết nước đi' }; }
    if (p.kind === 'ch') {
      if (p.half >= 100) return { over: true, win: null, why: 'hòa theo luật 50 nước' };
      var mat = p.b.filter(Boolean).filter(function (q) { return q.t !== 'k'; });
      if (!mat.length || (mat.length === 1 && 'bn'.indexOf(mat[0].t) >= 0)) return { over: true, win: null, why: 'hòa vì không bên nào đủ quân chiếu hết' };
      if (rep >= 3) return { over: true, win: null, why: 'hòa vì một thế cờ lặp lại ba lần' }; }
    return { over: false, check: chk };
  }

  /* ---------- máy chơi ---------- */
  var CH_CENTER = [0, 1, 2, 3, 3, 2, 1, 0];
  function evalPos(p) { // điểm cho bên p.side
    var s = 0, V = VAL[p.kind];
    for (var i = 0; i < p.b.length; i++) { var q = p.b[i]; if (!q) continue; var v = V[q.t], x = i % p.W, y = (i / p.W) | 0;
      if (p.kind === 'xq') { if (q.t === 'p' && !ownSide(q.c, y)) v += 1 - Math.abs(x - 4) * 0.1; if ((q.t === 'n' || q.t === 'r') && !ownSide(q.c, y)) v += 0.2; }
      else { if (q.t === 'n' || q.t === 'b' || q.t === 'p') v += (CH_CENTER[x] + CH_CENTER[y]) * 0.04; if (q.t === 'p') v += (q.c === 'w' ? 6 - y : y - 1) * 0.03; }
      s += q.c === p.side ? v : -v; }
    return s;
  }
  function search(p, depth, alpha, beta) {
    var ms = legal(p);
    if (!ms.length) { if (p.kind === 'ch' && !inCheck(p, p.side)) return 0; return -1000 - depth; }
    if (depth === 0) return evalPos(p);
    ms.sort(function (a, b) { return (p.b[b.t] ? VAL[p.kind][p.b[b.t].t] : 0) - (p.b[a.t] ? VAL[p.kind][p.b[a.t].t] : 0); });
    for (var i = 0; i < ms.length; i++) { var v = -search(make(p, ms[i]), depth - 1, -beta, -alpha); if (v > alpha) alpha = v; if (alpha >= beta) break; }
    return alpha;
  }
  function best(p, depth, noise) {
    var ms = legal(p), bestM = null, bestV = -1e9; depth = depth || 3;
    ms.forEach(function (m) { var v = -search(make(p, m), depth - 1, -1e9, 1e9) + (noise ? Math.random() * noise : 0); if (v > bestV) { bestV = v; bestM = m; } });
    return bestM;
  }

  /* ===================== GIAO DIỆN SVG ===================== */
  function create(o) {
    var kind = o.kind, view = o.view, W = DIM[kind][0], H = DIM[kind][1];
    var svg = el('svg', { role: 'img', 'aria-label': o.label || 'Bàn cờ minh họa' }); view.appendChild(svg);
    el('style', {}, svg).textContent = '.t{fill:#c9d6ea;font:500 26px "Be Vietnam Pro",sans-serif}.tt{fill:#fff;font:700 34px Literata,Georgia,serif}.sm{fill:#8fa3c4;font:500 22px "Be Vietnam Pro",sans-serif}' +
      '.mv{fill:#e7eefb;font:500 24px "Be Vietnam Pro",sans-serif}.pc{font-weight:700;font-family:"Be Vietnam Pro",sans-serif;pointer-events:none}.gl{font-family:"Segoe UI Symbol","Noto Sans Symbols 2","DejaVu Sans","Apple Symbols",serif;pointer-events:none}' +
      '.cell{cursor:pointer}svg.narrow .mv{font-size:30px}svg.narrow .t{font-size:32px}svg.narrow .sm{font-size:28px}svg.narrow .tt{font-size:40px}';
    el('rect', { x: -2000, y: -2000, width: 6000, height: 6000, fill: '#0f1a2c' }, svg);
    var S = { pos: parse(kind, kind === 'xq' ? XQ_START : CH_START), sel: -1, dots: [], last: null, flip: false, labels: 'vi', layer: false,
      log: [], hist: [], reps: {}, over: null, lock: false, onUser: null, ai: null, coords: true };
    var g = { board: el('g', {}, svg) }, L = {};
    var cell, ox, oy, narrow = false, panel = el('g', {}, svg);

    function layout() {
      narrow = view.clientWidth < 600;
      if (kind === 'xq') { cell = narrow ? 92 : 78; } else { cell = narrow ? 104 : 94; }
      var bw = (kind === 'xq' ? (W - 1) : W) * cell, bh = (kind === 'xq' ? (H - 1) : H) * cell;
      if (narrow) { var VW = bw + 2 * (kind === 'xq' ? 80 : 60); ox = (VW - bw) / 2; oy = kind === 'xq' ? 80 : 50; var VH = oy + bh + (kind === 'xq' ? 60 : 50) + 330;
        svg.setAttribute('viewBox', '0 0 ' + VW + ' ' + VH); view.style.aspectRatio = VW + '/' + VH; L = { px: 40, py: oy + bh + (kind === 'xq' ? 80 : 70), pw: VW - 80 }; }
      else { ox = kind === 'xq' ? 110 : 80; oy = kind === 'xq' ? 96 : 74; svg.setAttribute('viewBox', '0 0 1600 900'); view.style.aspectRatio = ''; L = { px: kind === 'xq' ? 860 : 920, py: 110, pw: kind === 'xq' ? 690 : 630 }; }
      svg.classList.toggle('narrow', narrow);
    }
    function P(s) { var x = s % W, y = (s / W) | 0; if (S.flip) { x = W - 1 - x; y = H - 1 - y; }
      return kind === 'xq' ? [ox + x * cell, oy + y * cell] : [ox + x * cell + cell / 2, oy + y * cell + cell / 2]; }

    function drawBoard() {
      g.board.innerHTML = '';
      var B = g.board;
      if (kind === 'xq') {
        var bw = (W - 1) * cell, bh = (H - 1) * cell, ln = { stroke: '#5b3a1a', 'stroke-width': 2.4 };
        el('rect', { x: ox - cell * 0.62, y: oy - cell * 0.62, width: bw + cell * 1.24, height: bh + cell * 1.24, rx: 14, fill: '#e8c98f', stroke: '#8a5a2b', 'stroke-width': 4 }, B);
        el('rect', { x: ox, y: oy, width: bw, height: bh, fill: 'none', stroke: '#5b3a1a', 'stroke-width': 4 }, B);
        for (var y = 0; y < H; y++) el('line', Object.assign({ x1: ox, x2: ox + bw, y1: oy + y * cell, y2: oy + y * cell }, ln), B);
        for (var x = 1; x < W - 1; x++) { el('line', Object.assign({ x1: ox + x * cell, x2: ox + x * cell, y1: oy, y2: oy + 4 * cell }, ln), B); el('line', Object.assign({ x1: ox + x * cell, x2: ox + x * cell, y1: oy + 5 * cell, y2: oy + bh }, ln), B); }
        [[3, 0, 5, 2], [5, 0, 3, 2], [3, 7, 5, 9], [5, 7, 3, 9]].forEach(function (d) { el('line', Object.assign({ x1: ox + d[0] * cell, y1: oy + d[1] * cell, x2: ox + d[2] * cell, y2: oy + d[3] * cell }, ln), B); });
        var rv = el('text', { x: ox + bw * 0.27, y: oy + 4.5 * cell + 10, 'text-anchor': 'middle', fill: '#7a4a1f', style: 'font:italic 700 ' + (cell * 0.36) + 'px Literata,Georgia,serif' }, B); rv.textContent = S.flip ? 'Hán giới' : 'Sở hà';
        var rv2 = el('text', { x: ox + bw * 0.73, y: oy + 4.5 * cell + 10, 'text-anchor': 'middle', fill: '#7a4a1f', style: 'font:italic 700 ' + (cell * 0.36) + 'px Literata,Georgia,serif' }, B); rv2.textContent = S.flip ? 'Sở hà' : 'Hán giới';
        if (S.coords) for (var i = 0; i < W; i++) { var bx = S.flip ? W - 1 - i : i;
          var tb = el('text', { x: ox + i * cell, y: oy + bh + cell * 0.62 + 26, 'text-anchor': 'middle', class: 'sm' }, B); tb.textContent = S.flip ? (bx + 1) : (9 - bx);
          var tt = el('text', { x: ox + i * cell, y: oy - cell * 0.62 - 10, 'text-anchor': 'middle', class: 'sm' }, B); tt.textContent = S.flip ? (9 - bx) : (bx + 1); }
      } else {
        for (var yy = 0; yy < 8; yy++) for (var xx = 0; xx < 8; xx++) el('rect', { x: ox + xx * cell, y: oy + yy * cell, width: cell, height: cell, fill: (xx + yy) % 2 ? '#8b6b4a' : '#ecdcbc' }, B);
        el('rect', { x: ox, y: oy, width: 8 * cell, height: 8 * cell, fill: 'none', stroke: '#3a2a1a', 'stroke-width': 4 }, B);
        if (S.coords) for (var k = 0; k < 8; k++) { var f = S.flip ? 7 - k : k, r = S.flip ? k + 1 : 8 - k;
          var a = el('text', { x: ox + k * cell + cell / 2, y: oy + 8 * cell + 32, 'text-anchor': 'middle', class: 'sm' }, B); a.textContent = 'abcdefgh'[f];
          var n = el('text', { x: ox - 22, y: oy + k * cell + cell / 2 + 8, 'text-anchor': 'middle', class: 'sm' }, B); n.textContent = r; }
      }
      g.marks = el('g', {}, B); g.layer = el('g', {}, B); g.pieces = el('g', {}, B); g.dots = el('g', {}, B); g.hit = el('g', {}, B);
      for (var s = 0; s < W * H; s++) { var c = P(s), r0 = kind === 'xq' ? cell * 0.48 : cell / 2;
        var h = el('rect', { x: c[0] - r0, y: c[1] - r0, width: 2 * r0, height: 2 * r0, fill: 'transparent', class: 'cell', 'data-s': s }, g.hit);
        h.addEventListener('click', onClick); }
    }
    function drawPieces() {
      g.pieces.innerHTML = ''; g.marks.innerHTML = ''; g.dots.innerHTML = ''; g.layer.innerHTML = '';
      var p = S.pos;
      if (S.last) [S.last.f, S.last.t].forEach(function (s) { var c = P(s); if (kind === 'xq') el('circle', { cx: c[0], cy: c[1], r: cell * 0.5, fill: 'rgba(250,204,21,.35)' }, g.marks); else el('rect', { x: c[0] - cell / 2, y: c[1] - cell / 2, width: cell, height: cell, fill: 'rgba(250,204,21,.42)' }, g.marks); });
      if (S.layer) drawLayer();
      var chk = !S.over && inCheck(p, p.side) ? kingSq(p, p.side) : -1;
      for (var s = 0; s < p.b.length; s++) { var q = p.b[s]; if (!q) continue; var c = P(s);
        if (s === chk) el('circle', { cx: c[0], cy: c[1], r: cell * 0.55, fill: 'rgba(239,68,68,.55)' }, g.marks);
        if (kind === 'xq') { var R = cell * 0.43, col = q.c === 'w' ? '#c0262d' : '#1d2433';
          var gp = el('g', { transform: 'translate(' + c[0] + ' ' + c[1] + ')' }, g.pieces);
          el('circle', { r: R, fill: '#f6e7c8', stroke: s === S.sel ? '#facc15' : '#7a5230', 'stroke-width': s === S.sel ? 6 : 3 }, gp);
          el('circle', { r: R * 0.8, fill: 'none', stroke: col, 'stroke-width': 2.4 }, gp);
          var txt = S.labels === 'han' ? HAN[q.c][q.t] : NAME.xq[q.t]; var fs = S.labels === 'han' ? R * 1.05 : (txt.length > 3 ? R * 0.52 : R * 0.62);
          var t = el('text', { 'text-anchor': 'middle', y: fs * 0.36, fill: col, class: 'pc', style: 'font-size:' + fs + 'px' + (S.labels === 'han' ? ';font-family:serif' : '') }, gp); t.textContent = txt; }
        else { if (s === S.sel) el('rect', { x: c[0] - cell / 2, y: c[1] - cell / 2, width: cell, height: cell, fill: 'rgba(250,204,21,.55)' }, g.marks);
          var gl = el('text', { x: c[0], y: c[1] + cell * 0.3, 'text-anchor': 'middle', class: 'gl', fill: q.c === 'w' ? '#fffdf6' : '#151515', stroke: q.c === 'w' ? '#2b2118' : '#e9e2d0', 'stroke-width': q.c === 'w' ? 2.2 : 1.2, style: 'font-size:' + (cell * 0.82) + 'px' }, g.pieces);
          gl.textContent = GLYPH[q.t] + '︎'; } }
      S.dots.forEach(function (m) { var c = P(m.t), cap = p.b[m.t] || (kind === 'ch' && p.b[m.f] && p.b[m.f].t === 'p' && m.t === p.ep);
        if (cap) el('circle', { cx: c[0], cy: c[1], r: cell * 0.47, fill: 'none', stroke: '#22c55e', 'stroke-width': 6 }, g.dots);
        else el('circle', { cx: c[0], cy: c[1], r: cell * 0.14, fill: '#22c55e', opacity: 0.85 }, g.dots); });
      drawPanel();
    }
    function drawLayer() {
      var p = S.pos, cnt = { w: new Array(W * H).fill(0), b: new Array(W * H).fill(0) };
      for (var s = 0; s < p.b.length; s++) { var q = p.b[s]; if (!q) continue; targets(p, s, true).forEach(function (t) { cnt[q.c][t]++; }); }
      var tot = { w: 0, b: 0 };
      for (var i = 0; i < W * H; i++) { var a = cnt.w[i], b = cnt.b[i]; if (!a && !b) continue; if (a) tot.w++; if (b) tot.b++;
        var c = P(i), col = a > b ? 'rgba(239,68,68,' : b > a ? 'rgba(59,130,246,' : 'rgba(168,85,247,', al = Math.min(0.2 + 0.15 * Math.max(a, b), 0.6);
        if (kind === 'xq') el('circle', { cx: c[0], cy: c[1], r: cell * 0.3, fill: col + al + ')' }, g.layer); else el('rect', { x: c[0] - cell / 2 + 3, y: c[1] - cell / 2 + 3, width: cell - 6, height: cell - 6, fill: col + al + ')', rx: 6 }, g.layer);
        var t = el('text', { x: c[0] + (kind === 'xq' ? cell * 0.3 : cell * 0.32), y: c[1] - (kind === 'xq' ? cell * 0.22 : cell * 0.28), 'text-anchor': 'middle', fill: '#fff', style: 'font:700 ' + (cell * 0.22) + 'px "Be Vietnam Pro";paint-order:stroke;stroke:#0f1a2c;stroke-width:4px' }, g.layer); t.textContent = a + '·' + b; }
      S.ctl = tot;
    }
    function drawPanel() {
      panel.innerHTML = ''; var x = L.px, y = L.py, p = S.pos, sideN = kind === 'xq' ? (p.side === 'w' ? 'Đỏ' : 'Đen') : (p.side === 'w' ? 'Trắng' : 'Đen');
      var t1 = el('text', { x: x, y: y, class: 'tt' }, panel); t1.textContent = S.title || (kind === 'xq' ? 'Cờ tướng' : 'Cờ vua');
      var st = el('text', { x: x, y: y + 44, class: 't' }, panel);
      st.textContent = S.over ? ('Hết ván: ' + S.over) : ('Đến lượt ' + sideN + (inCheck(p, p.side) ? ' – đang bị chiếu!' : ''));
      if (S.over) st.setAttribute('style', 'fill:#fde68a;font-weight:700');
      var yy = y + 86;
      if (S.layer && S.ctl) { var lt = el('text', { x: x, y: yy, class: 'sm' }, panel); lt.textContent = 'Lớp đo – số điểm khống chế: ' + (kind === 'xq' ? 'Đỏ ' : 'Trắng ') + S.ctl.w + ' · Đen ' + S.ctl.b + ' (số trên ô: bên dưới · bên trên)'; yy += 36; }
      var lg = el('text', { x: x, y: yy, class: 'sm' }, panel); lg.textContent = 'Biên bản (' + (kind === 'xq' ? 'ký hiệu Việt: . tiến · / thoái · - bình' : 'V Vua · H Hậu · X Xe · T Tượng · M Mã') + ')'; yy += 38;
      var rows = [], i0 = 0; for (var i = 0; i < S.log.length; i += 2) rows.push([i / 2 + (S.moveNo0 || 1), S.log[i], S.log[i + 1] || '']);
      var maxR = narrow ? 5 : 15; if (rows.length > maxR) { i0 = rows.length - maxR; rows = rows.slice(i0); }
      var colW = narrow ? (L.pw / 2) : L.pw / 2, perCol = narrow ? 5 : 8;
      rows.forEach(function (r, k) { var cx = x + (k >= perCol ? colW : 0), cy = yy + (k % perCol) * (narrow ? 40 : 36);
        var t = el('text', { x: cx, y: cy, class: 'mv' }, panel); t.textContent = r[0] + '. ' + r[1] + (r[2] ? '   ' + r[2] : ''); });
    }

    /* ---------- tương tác ---------- */
    function onClick(e) {
      if (S.lock || S.over) return; var s = +e.currentTarget.getAttribute('data-s'), p = S.pos, q = p.b[s];
      if (S.sel >= 0) { var m = S.dots.filter(function (d) { return d.t === s; })[0];
        if (m) { if (S.onUser && S.onUser(m) === false) return; play(m, true); return; }
        if (q && q.c === p.side) { select(s); return; }
        var why = whyNot(p, S.sel, s); if (why) o.say(why, 'bad'); S.sel = -1; S.dots = []; drawPieces(); return; }
      if (q && q.c === p.side) select(s);
      else if (q) o.say('Đang đến lượt ' + (kind === 'xq' ? (p.side === 'w' ? 'Đỏ' : 'Đen') : (p.side === 'w' ? 'Trắng' : 'Đen')) + '.', '');
    }
    function select(s) { var p = S.pos; S.sel = s; S.dots = legal(p, s); drawPieces(); if (o.onSelect) o.onSelect(p.b[s], S.dots.length, s); }
    function play(m, byUser) {
      var p = S.pos; if (!m.promo && kind === 'ch' && p.b[m.f].t === 'p' && (((m.t / 8) | 0) === 0 || ((m.t / 8) | 0) === 7)) m.promo = 'q';
      var nt = notation(p, m), capq = p.b[m.t], np = make(p, m), chk = inCheck(np, np.side);
      S.hist.push({ pos: p, last: S.last, log: S.log.slice(), reps: Object.assign({}, S.reps), checks: (S.checks || []).slice() });
      S.pos = np; S.last = m; S.sel = -1; S.dots = [];
      var k = key(np); S.reps[k] = (S.reps[k] || 0) + 1;
      S.checks = (S.checks || []).concat([{ c: p.side, chk: chk }]);
      var st = status(np, S.reps[k]);
      if (kind === 'ch' && st.over && st.win) nt += '#'; else if (chk) nt += kind === 'ch' ? '+' : '+';
      S.log.push(nt);
      // chiếu dai (cờ tướng): lặp thế lần 3 mà bên vừa đi đều chiếu trong 3 nước gần nhất
      if (kind === 'xq' && !st.over && S.reps[k] >= 3) { var mine = S.checks.filter(function (z) { return z.c === p.side; }).slice(-3);
        if (mine.length === 3 && mine.every(function (z) { return z.chk; })) st = { over: true, win: np.side, why: 'chiếu dai – ' + (p.side === 'w' ? 'Đỏ' : 'Đen') + ' chiếu lặp lại không đổi nước nên bị xử thua' };
        else st = { over: true, win: null, why: 'hòa vì lặp lại thế cờ' }; }
      if (st.over) S.over = (st.win ? ((kind === 'xq' ? (st.win === 'w' ? 'Đỏ' : 'Đen') : (st.win === 'w' ? 'Trắng' : 'Đen')) + ' thắng – ') : '') + st.why;
      drawPieces();
      if (o.onMove) o.onMove({ move: m, note: nt, cap: capq, check: chk, status: st, byUser: byUser, pos: np });
      if (!st.over && S.ai && S.ai === np.side) { S.lock = true; setTimeout(aiMove, 450); }
    }
    function aiMove() { var m = S.script && S.script.length ? scriptMove() : null; if (!m) m = best(S.pos, S.depth || 3, 0.15); S.lock = false; if (m) play(m, false); }
    function scriptMove() { var sm = S.script.shift(); var ms = legal(S.pos); var f = sqName(sm.slice(0, 2)), t = sqName(sm.slice(2, 4));
      var m = ms.filter(function (m) { return m.f === f && m.t === t; })[0] || null;
      if (!m) { S.script = []; return null; }
      if (sm.slice(-1) === '#') { var np = make(S.pos, m), st = status(np, 1); if (!(st.over && st.win)) { S.script = []; return null; } }
      return m; }
    function sqName(s) { if (kind === 'ch') return sqOf(S.pos, s); var x = s.charCodeAt(0) - 97, y = 9 - (+s.slice(1)); return y * 9 + x; }
    function moveFrom(str) { var f = sqName(str.slice(0, 2)), t = sqName(str.slice(2, 4)); return legal(S.pos).filter(function (m) { return m.f === f && m.t === t; })[0] || null; }

    var api = {
      load: function (fen, opt) { opt = opt || {}; S.pos = parse(kind, fen || (kind === 'xq' ? XQ_START : CH_START)); S.sel = -1; S.dots = []; S.last = null; S.log = []; S.hist = []; S.reps = {}; S.over = null; S.checks = [];
        S.ai = opt.ai || null; S.script = (opt.script || []).slice(); S.title = opt.title || ''; S.onUser = opt.onUser || null; S.lock = false; S.depth = opt.depth || 3; S.moveNo0 = opt.moveNo0 || 1;
        S.reps[key(S.pos)] = 1; drawPieces();
        if (S.ai && S.ai === S.pos.side) { S.lock = true; setTimeout(aiMove, 500); } },
      play: function (str) { var m = moveFrom(str); if (m) play(m, false); return !!m; },
      undo: function () { if (!S.hist.length || S.lock) return; var n = S.ai ? 2 : 1; while (n-- && S.hist.length) { var h = S.hist.pop(); S.pos = h.pos; S.last = h.last; S.log = h.log; S.reps = h.reps; S.checks = h.checks; }
        S.over = null; S.sel = -1; S.dots = []; drawPieces(); },
      show: function (sq) { S.sel = sq; S.dots = legal(S.pos, sq); drawPieces(); },
      showFrom: function (str) { api.show(sqName(str)); },
      flip: function (v) { S.flip = v; layout(); drawBoard(); drawPieces(); },
      labels: function (v) { S.labels = v; drawPieces(); },
      layer: function (v) { S.layer = v; drawPieces(); },
      ai: function (side) { S.ai = side; if (S.ai && S.ai === S.pos.side && !S.over) { S.lock = true; setTimeout(aiMove, 400); } },
      state: function () { return S; }, pos: function () { return S.pos; },
      legal: function () { return legal(S.pos); },
      relayout: function () { layout(); drawBoard(); drawPieces(); }
    };
    layout(); drawBoard(); drawPieces();
    var rw = view.clientWidth; window.addEventListener('resize', function () { if ((view.clientWidth < 600) !== (rw < 600)) { rw = view.clientWidth; api.relayout(); } else rw = view.clientWidth; });
    return api;
  }

  window.CoBan = { create: create, parse: parse, legal: legal, make: make, inCheck: inCheck, status: status, notation: notation, best: best, whyNot: whyNot, NAME: NAME, VAL: VAL, XQ_START: XQ_START, CH_START: CH_START, key: key };
})();
