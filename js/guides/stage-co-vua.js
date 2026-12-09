/* Minh họa bài "Cờ vua": bàn cờ SVG tự dựng (co-ban.js), chơi với máy, xem lại ván 6 Deep Blue – Kasparov 1997,
   cách đi của từng quân, năm thế luật đặc biệt (bẫy 4 nước, hòa pat, bắt tốt qua đường, nhập thành, phong cấp). */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view || !window.CoBan) return;
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.innerHTML = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3600); }
  function readout(h) { out.innerHTML = h; }
  var INFO = {
    k: ['Vua', 'đi một ô theo mọi hướng, không được bước vào ô bị khống chế.', 'vô giá – mất Vua là mất ván'],
    q: ['Hậu', 'đi ngang, dọc, chéo bao xa cũng được – như Xe cộng Tượng.', '9'],
    r: ['Xe', 'đi ngang dọc bao xa cũng được, không nhảy qua quân.', '5'],
    b: ['Tượng', 'đi chéo bao xa cũng được, cả ván chỉ ở một màu ô.', '3'],
    n: ['Mã', 'nhảy hình chữ L (2 + 1 ô) và nhảy qua được mọi quân – không bị cản chân như Mã cờ tướng.', '3'],
    p: ['Tốt', 'tiến một ô (nước đầu được hai ô), ăn chéo; tới hàng cuối thì phong cấp.', '1']
  };
  var mode = 'play', user = 'w';
  function side(c) { return c === 'w' ? 'Trắng' : 'Đen'; }
  var B = CoBan.create({ kind: 'ch', view: view, label: 'Bàn cờ vua vẽ minh họa, bấm vào quân để xem nước đi',
    say: verdict,
    onSelect: function (q, n) { var I = INFO[q.t]; readout('<b>' + I[0] + ' ' + side(q.c) + '</b>: ' + I[1] + ' Giá trị quy ước: ' + I[2] + '. Đang có <b>' + n + '</b> nước đi hợp lệ' + (n ? ' (chấm xanh).' : '.')); },
    onMove: function (e) { var st = e.status, z = PZ[mode];
      if (z && z.check && z.check(e)) return;
      if (st.over) { var win = st.win === user; verdict((st.win ? (win ? '🏆 Bạn thắng: ' : '😞 Bạn thua: ') : '🤝 ') + st.why, st.win ? (win ? 'good' : 'bad') : ''); if (z && z.end) readout(z.end(st, win)); return; }
      if (mode === 'replay') return;
      if (e.check) verdict('Chiếu!', e.byUser ? 'good' : 'bad');
      readout((e.byUser ? 'Bạn đi ' : 'Máy đi ') + '<b>' + e.note + '</b>' + (e.cap ? ' – ăn ' + INFO[e.cap.t][0] : '') + '. ' + (z && z.hint ? z.hint : '')); } });

  var DEMO = {
    k: ['4k3/8/8/8/3K4/8/8/8 w - - 0', 'd4', 'Vua đi một ô theo mọi hướng: 8 nước khi đứng giữa bàn. Về tàn cuộc, Vua trở thành quân chiến đấu.'],
    q: ['4k3/8/8/8/3Q4/8/8/4K3 w - - 0', 'd4', 'Hậu ở trung tâm khống chế 27 ô – gần nửa bàn cờ. Mạnh nhất, nên cũng dễ bị đuổi nếu ra quá sớm.'],
    r: ['4k3/8/8/8/3R4/8/8/4K3 w - - 0', 'd4', 'Xe ở đâu cũng có 14 ô (nếu đường trống). Xe thích cột mở và hàng thứ bảy.'],
    b: ['4k3/8/8/8/3B4/8/8/4K3 w - - 0', 'd4', 'Tượng chỉ đi chéo, nên Tượng ô đen mãi mãi ở ô đen. Hai Tượng bổ sung cho nhau.'],
    n: ['4k3/8/8/2ppp3/2pNp3/2ppp3/8/4K3 w - - 0', 'd4', '<b>Mã nhảy qua vòng vây</b>: tám Tốt Đen bao quanh mà Mã vẫn có đủ 8 nước. Mã cờ tướng ở thế này sẽ bị cản chân hết.'],
    p: ['4k3/8/8/3p4/4P3/8/3P4/4K3 w - - 0', 'd2', 'Tốt d2 chưa đi lần nào nên được tiến một hoặc hai ô. Tốt e4 thì ăn chéo được Tốt d5 – Tốt đi thẳng nhưng ăn chéo.']
  };
  var PZ = {
    '4': { fen: null, user: 'b', ai: 'w', script: ['e2e4', 'f1c4', 'd1h5', 'h5f7#'], title: 'Bẫy bốn nước – bạn cầm Đen',
      intro: 'Bạn cầm quân <b>Đen</b>. Máy (Trắng) sẽ thử “bẫy bốn nước”: Tượng và Hậu cùng nhắm vào ô <b>f7</b> – ô chỉ có Vua bảo vệ. Hãy ra quân bình thường nhưng để mắt tới f7.',
      hint: 'Ô f7 đang bị mấy quân nhắm?',
      end: function (st, win) { return st.win === 'w' ? '<b>Hậu ăn f7, chiếu hết.</b> Vua không ăn lại được vì Tượng c4 bảo vệ Hậu. Cách tránh: khi Hậu ra h5 và Tượng ở c4, đi <b>…g6</b> (đuổi Hậu) hoặc <b>…Hf6 / …He7</b> để che f7. Bấm “Lại thế này” để thử lại.' : 'Ván kết thúc: ' + st.why + '. Bạn đã thoát bẫy!'; } },
    pat: { fen: '7k/2Q5/6K1/8/8/8/8/8 w - - 0', user: 'w', ai: 'b', title: 'Hậu thừa mà hòa?',
      intro: 'Trắng đi, <b>chiếu hết trong một nước</b>. Trắng hơn hẳn một Hậu – nhưng có một nước “dồn” nghe rất hợp lý lại biến ván thắng thành <b>hòa pat</b>. Thử xem.',
      hint: '',
      end: function (st, win) { return win ? '<b>Chính xác.</b> Hh7# hoặc Hc8#: Vua Đen bị chiếu và không còn ô nào. Còn <b>Hf7</b> thì Vua không bị chiếu nhưng hết nước đi – cờ vua xử <b>hòa</b>, cờ tướng lại xử <b>thắng</b>.' : /pat/.test(st.why) ? '<b>Hòa pat!</b> Vua Đen không bị chiếu nhưng hết ô để đi. Bấm “Lại thế này”, tìm nước có <b>chiếu</b>.' : 'Ván kết thúc: ' + st.why + '.'; } },
    ep: { fen: '4k3/8/8/8/3Pp3/8/8/4K3 b - d3 0', user: 'b', ai: 'w', title: 'Bắt tốt qua đường – bạn cầm Đen',
      intro: 'Bạn cầm <b>Đen</b>. Trắng vừa đi Tốt <b>d2–d4</b> hai ô, lướt qua ô d3 mà Tốt e4 của bạn đang nhắm. Luật cho bạn ăn nó như thể nó chỉ đi một ô – nhưng <b>chỉ ngay nước này</b>. Bấm Tốt e4.',
      check: function (e) { if (!e.byUser) return false; var last = B.state().log.slice(-1)[0] || '';
        if (/xd3/.test(last)) { verdict('Bắt tốt qua đường!', 'good'); readout('<b>exd3</b>: Tốt Đen đi chéo vào ô d3 (ô trống) và Tốt Trắng ở d4 biến mất. Đây là nước duy nhất trong cờ vua mà quân ăn không đứng trên ô của quân bị ăn. Đi nước khác là mất quyền vĩnh viễn.'); B.ai(null); return true; }
        verdict('Bỏ lỡ rồi', 'bad'); readout('Bạn đi <b>' + last + '</b>. Quyền bắt tốt qua đường đã mất – nó chỉ có hiệu lực ngay nước sau. Bấm “Lại thế này” để thử lại.'); B.ai(null); return true; } },
    castle: { fen: 'r3k2r/8/8/8/6b1/8/8/R3K2R w KQkq - 0', user: 'w', ai: 'b', title: 'Nhập thành – bên nào được?',
      intro: 'Trắng đi. Bấm Vua e1: thử nhập thành <b>cánh Vua</b> (sang g1) và <b>cánh Hậu</b> (sang c1). Tượng Đen ở g4 đang nhắm chéo xuống <b>d1</b> – một ô Vua phải đi qua khi nhập thành cánh Hậu.',
      check: function (e) { if (!e.byUser) return false; var last = B.state().log.slice(-1)[0] || '';
        if (last.indexOf('O-O') === 0) { verdict('Nhập thành!', 'good'); readout('<b>' + last + '</b>: Vua đi hai ô, Xe nhảy qua đứng cạnh – một nước, hai quân. Cánh Hậu (O-O-O) bị cấm vì Vua phải <b>đi qua d1</b>, ô Tượng Đen khống chế; dù Xe a1 không hề bị đe dọa.'); B.ai(null); return true; }
        readout('Bạn đi <b>' + last + '</b>. Nếu Vua hoặc Xe đã đi thì quyền nhập thành bên đó mất luôn. Bấm “Lại thế này” để thử lại.'); B.ai(null); return true; } },
    promo: { fen: '8/4P1k1/8/8/8/8/8/4K3 w - - 0', user: 'w', ai: 'b', title: 'Phong cấp',
      intro: 'Trắng đi. Tốt e7 chỉ còn một bước tới hàng cuối. Đưa nó lên <b>e8</b> và xem chuyện gì xảy ra.',
      check: function (e) { if (!e.byUser) return false; var last = B.state().log.slice(-1)[0] || '';
        if (/e8/.test(last)) { verdict('Tốt thành Hậu!', 'good'); readout('<b>' + last + '</b>: Tốt tới hàng cuối được đổi thành Hậu (ở đây máy chọn Hậu; luật cho chọn cả Xe, Tượng, Mã). Vì thế có thể có 9 Hậu cùng một màu trên bàn. Cờ tướng không có luật này: Tốt tới đáy chỉ còn đi ngang.'); B.ai(null); return true; }
        return false; } }
  };
  var DB = ['e2e4', 'c7c6', 'd2d4', 'd7d5', 'b1c3', 'd5e4', 'c3e4', 'b8d7', 'e4g5', 'g8f6', 'f1d3', 'e7e6', 'g1f3', 'h7h6', 'g5e6', 'd8e7', 'e1g1', 'f7e6', 'd3g6', 'e8d8', 'c1f4', 'b7b5', 'a2a4', 'c8b7', 'f1e1', 'f6d5', 'f4g3', 'd8c8', 'a4b5', 'c6b5', 'd1d3', 'b7c6', 'g6f5', 'e6f5', 'e1e7', 'f8e7', 'c2c4'];
  var DBN = { 0: 'Kasparov (Đen) chọn phòng thủ Caro-Kann: …c6 rồi …d5.', 13: '<b>7…h6?</b> Đuổi Mã – nhưng thứ tự nước này cho phép đòn hy sinh có sẵn trong sách khai cuộc của máy.', 14: '<b>8.Mxe6!</b> Mã lao vào e6, đổi một Mã lấy hai Tốt và phá thế Vua Đen.', 17: 'Đen ăn Mã, nhưng Vua Đen kẹt ở trung tâm, không nhập thành được nữa.', 18: '<b>10.Tg6+</b> Tượng chiếu, Vua Đen phải đi bộ sang d8.', 26: 'Trắng kém một quân nhưng mọi quân đều đang đánh, còn Đen ra quân chưa xong.', 34: '<b>18.Xxe7</b> Xe Trắng hy sinh để kéo Tượng Đen rời chỗ.', 36: '<b>19.c4</b> Tốt đuổi Hậu Đen. Kasparov xin thua: 1–0. Deep Blue thắng trận 3½–2½.' };
  function press(attr, v) { tools.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === v ? 'true' : 'false'); }); }
  function clearPress() { ['data-mode', 'data-pz', 'data-piece', 'data-open'].forEach(function (a) { press(a, '#'); }); }
  var rpT;
  function stop() { clearTimeout(rpT); }
  function setFlip(b) { press('data-side', b ? 'b' : 'w'); B.flip(b); }
  function newGame(ai) { stop(); mode = 'play'; user = 'w'; clearPress(); press('data-mode', ai ? 'ai' : 'two'); setFlip(false);
    B.load(null, { ai: ai ? 'b' : null, title: ai ? 'Bạn (Trắng) – Máy (Đen)' : 'Hai người cùng máy' });
    readout(ai ? 'Bạn cầm quân <b>Trắng</b>, đi trước. Bấm vào một quân để thấy nước đi hợp lệ. Máy nhìn trước 3 nước – đủ để trừng phạt nước hớ.' : 'Hai người thay nhau đi trên cùng máy. Trắng đi trước.'); }
  function puzzle(k) { stop(); var z = PZ[k]; mode = k; user = z.user; clearPress(); press('data-pz', k); setFlip(z.user === 'b');
    B.load(z.fen, { ai: z.ai, script: z.script, title: z.title, depth: 2 }); readout(z.intro); }
  function demo(t) { stop(); var d = DEMO[t]; mode = 'demo'; clearPress(); press('data-piece', t); setFlip(false); B.load(d[0], { title: 'Cách đi của ' + INFO[t][0] }); B.showFrom(d[1]); readout(d[2]); }
  function replay() { stop(); mode = 'replay'; clearPress(); press('data-open', '1'); setFlip(false);
    B.load(null, { title: 'Deep Blue – Kasparov, ván 6, 11/5/1997' }); var i = 0, note = DBN[0];
    readout(note);
    (function step() { if (mode !== 'replay') return; if (i >= DB.length) { readout(DBN[36] + ' Bấm “Hai người” để tự bày lại từ đầu.'); return; }
      B.play(DB[i]); var mv = B.state().log[i], no = Math.floor(i / 2) + 1;
      if (DBN[i] && i) note = DBN[i];
      readout(DBN[i] && i && DBN[i].indexOf('<b>') === 0 ? DBN[i] : '<b>' + no + (i % 2 ? '…' : '.') + mv + '</b>' + (DBN[i] && i ? ' – ' + DBN[i] : ' <span style="opacity:.7">' + note + '</span>'));
      i++; rpT = setTimeout(step, DBN[i - 1] && i > 1 ? 3200 : 1300); })(); }
  tools.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-mode')) newGame(b.getAttribute('data-mode') === 'ai');
    else if (b.hasAttribute('data-pz')) puzzle(b.getAttribute('data-pz'));
    else if (b.hasAttribute('data-piece')) demo(b.getAttribute('data-piece'));
    else if (b.hasAttribute('data-open')) replay();
    else if (b.getAttribute('data-act') === 'undo') { if (mode === 'replay') return; B.undo(); readout('Đã lùi lại.'); }
    else if (b.getAttribute('data-act') === 'reset') { if (PZ[mode]) puzzle(mode); else if (mode === 'replay') replay(); else newGame(true); }
    else if (b.hasAttribute('data-layer')) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); B.layer(on); if (on) readout('<b>Lớp đo</b>: mỗi ô tô sáng (Trắng khống chế nhiều hơn), tối (Đen nhiều hơn) hoặc tím (ngang nhau); số “a·b” là số quân Trắng · Đen đang nhắm vào ô đó.'); }
    else if (b.hasAttribute('data-side')) setFlip(b.getAttribute('data-side') === 'b'); });
  document.addEventListener('guide:cue', function (e) { var c = e.detail;
    if (c === 'open') replay();
    else if (c === 'play') newGame(true);
    else if (c.indexOf('piece-') === 0) demo(c.slice(6));
    else if (c.indexOf('pz-') === 0) puzzle(c.slice(3));
    else if (c === 'layer') { var lb = tools.querySelector('[data-layer]'); if (lb.getAttribute('aria-pressed') !== 'true') lb.click(); } });
  newGame(true);
})();
