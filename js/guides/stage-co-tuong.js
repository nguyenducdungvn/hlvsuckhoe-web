/* Minh họa bài "Cờ tướng": bàn cờ SVG tự dựng (co-ban.js), chơi với máy, ba thế được – mất,
   xem cách đi của từng quân, lớp đo vùng khống chế, xoay bàn, chữ Việt / chữ Hán. */
(function () {
  'use strict';
  var view = document.getElementById('view'), tools = document.getElementById('tools'), out = document.getElementById('readout');
  if (!view || !window.CoBan) return;
  var vd = document.createElement('div'); vd.className = 'verdict'; view.appendChild(vd); var vdT;
  function verdict(t, cls) { vd.innerHTML = t; vd.className = 'verdict on ' + (cls || ''); clearTimeout(vdT); vdT = setTimeout(function () { vd.className = 'verdict'; }, 3600); }
  function readout(h) { out.innerHTML = h; }
  var INFO = {
    r: ['Xe', 'đi thẳng ngang dọc bao xa cũng được, không nhảy qua quân.', '9'],
    n: ['Mã', 'đi một bước thẳng rồi một bước chéo. Có quân đứng sát theo hướng đi (cản chân) thì không đi được hướng đó.', '4'],
    c: ['Pháo', 'đi như Xe; muốn ăn phải nhảy qua đúng một quân làm ngòi.', '4,5'],
    b: ['Tượng', 'đi chéo đúng hai điểm, không qua sông; điểm giữa có quân (cản mắt) thì không đi được.', '2'],
    a: ['Sĩ', 'đi chéo một điểm, chỉ trong cung.', '2'],
    k: ['Tướng', 'đi ngang dọc một điểm trong cung; không được đứng đối mặt Tướng bên kia trên một cột trống.', 'cả ván cờ'],
    p: ['Tốt', 'tiến một điểm; qua sông thì được đi ngang; không bao giờ lùi.', '1 (qua sông ≈ 2)']
  };
  var mode = 'play', user = 'w';
  var B = CoBan.create({ kind: 'xq', view: view, label: 'Bàn cờ tướng vẽ minh họa, bấm vào quân để xem nước đi',
    say: verdict,
    onSelect: function (q, n) { var I = INFO[q.t]; readout('<b>' + I[0] + (q.c === 'w' ? ' Đỏ' : ' Đen') + '</b>: ' + I[1] + ' Giá trị quy ước: ' + I[2] + '. Đang có <b>' + n + '</b> nước đi hợp lệ' + (n ? ' (chấm xanh).' : '.')); },
    onMove: function (e) { var st = e.status;
      if (st.over) { var win = st.win === user; verdict((st.win ? (win ? '🏆 Bạn thắng: ' : '😞 Bạn thua: ') : '🤝 ') + st.why, st.win ? (win ? 'good' : 'bad') : ''); if (PZ[mode] && PZ[mode].end) readout(PZ[mode].end(st, win)); return; }
      if (e.check) verdict('Chiếu!', e.byUser ? 'good' : 'bad');
      readout((e.byUser ? 'Bạn đi ' : 'Máy đi ') + '<b>' + e.note + '</b>' + (e.cap ? ' – ăn ' + INFO[e.cap.t][0] : '') + '. ' + (PZ[mode] && PZ[mode].hint ? PZ[mode].hint : '')); } });

  var DEMO = {
    r: ['3k5/9/9/4p4/9/9/2P1R4/9/9/5K3 w', 'e3', 'Xe đi thẳng tới khi gặp quân: ăn được Tốt Đen (vòng xanh), nhưng không vượt qua Tốt Đỏ của mình.'],
    n: ['3k5/9/9/9/9/4P4/4N4/9/9/5K3 w', 'e3', '<b>Cản chân mã</b>: Tốt đứng ngay trên Mã nên hai điểm phía trên bị chặn – Mã còn 6 thay vì 8 nước. So với Mã cờ vua: Mã cờ vua nhảy qua được.'],
    c: ['3k5/9/4n4/9/9/4P4/9/4C4/9/5K3 w', 'e2', '<b>Pháo cần ngòi</b>: đi thì như Xe, nhưng muốn ăn Mã Đen phải nhảy qua đúng một quân (Tốt Đỏ làm ngòi).'],
    b: ['3k5/9/9/9/9/9/3P5/4B4/9/5K3 w', 'e2', '<b>Cản mắt tượng</b>: Tốt đứng ở điểm giữa đường chéo phía trên bên trái, nên Tượng mất hướng đó. Tượng cũng không qua sông.'],
    a: ['5k3/9/9/9/9/9/9/9/4A4/3K5 w', 'e1', 'Sĩ đi chéo một điểm, chỉ quanh quẩn 5 điểm trong cung – điểm có Tướng mình thì không đi vào.'],
    k: ['3k5/9/9/9/9/9/9/9/4K4/9 w', 'e1', 'Tướng đi ngang dọc một điểm trong cung. Sang trái (cột 6) thì <b>đối mặt Tướng Đen</b> trên một cột trống – không được, nên chỉ còn 3 nước.'],
    p: ['3k5/9/9/6P2/9/9/2P6/9/9/5K3 w', 'g6', 'Tốt đã qua sông được đi thẳng và đi ngang (3 nước). Tốt chưa qua sông (bên trái) chỉ được tiến.']
  };
  var PZ = {
    mat: { fen: '3k5/9/9/9/9/R8/1r7/9/8r/4K4 w', title: 'Thế cờ: Tướng cũng biết đánh',
      intro: 'Đỏ đi, chiếu hết trong <b>một nước</b>. Đen đang dọa chiếu hết bạn bằng X2.3 (Xe xuống hàng cuối). Gợi ý: Tướng Đen không dám bước sang cột giữa – vì sao?',
      hint: 'Đen đã kịp ra đòn chưa?',
      end: function (st, win) { return win ? '<b>Đúng: X9-6.</b> Xe chiếu theo cột, Tướng Đen không chạy ngang sang giữa được vì sẽ <b>lộ mặt</b> Tướng Đỏ – chính Tướng của bạn khống chế cả cột giữa.' : 'Đen chiếu hết bạn bằng Xe ở hàng cuối. Thử lại: tìm nước chiếu mà Tướng Đen không có chỗ chạy (nhớ luật lộ mặt tướng).'; } },
    vay: { fen: '4k4/3P5/5P3/9/9/9/9/9/9/5K3 w', title: 'Thế cờ: Vây cho hết nước',
      intro: 'Đỏ đi. Tướng Đen chưa bị chiếu – nhưng nếu nó <b>không còn nước nào đi</b>, Đen thua. Tìm nước Tốt làm điều đó.',
      hint: '',
      end: function (st, win) { return win ? '<b>B4.1</b>: Tướng Đen không bị chiếu nhưng hết nước đi – trong cờ tướng thế là <b>thắng</b>. Cùng thế này ở cờ vua (thế “Hậu thừa mà hòa”) thì chỉ được <b>hòa</b>.' : 'Ván kết thúc. Bấm lại thế cờ để thử nước khác.'; } },
    dai: { fen: '4k4/9/9/9/6R2/9/9/8r/r8/3K5 w', title: 'Thế cờ: Thử chiếu dai',
      intro: 'Đen sắp chiếu hết bạn (Xe Đen xuống hàng cuối, Tướng Đỏ bị kẹt vì không được đối mặt). Bạn chỉ có một Xe: thử <b>chiếu liên tục</b> để cứu ván xem luật nói gì.',
      hint: 'Chiếu tiếp, hay đổi nước?',
      end: function (st, win) { return /chiếu dai/.test(st.why) ? 'Lặp lại nước chiếu để cầu hòa là <b>chiếu dai</b> – bị cấm và bị xử thua. Trong cờ vua, cách này lại hợp lệ (hòa vì lặp ba lần).' : 'Ván kết thúc: ' + st.why + '.'; } }
  };
  function press(attr, v) { tools.querySelectorAll('[' + attr + ']').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === v ? 'true' : 'false'); }); }
  function clearPress() { ['data-mode', 'data-pz', 'data-piece', 'data-open'].forEach(function (a) { press(a, '#'); }); }
  function newGame(ai) { mode = 'play'; user = 'w'; clearPress(); press('data-mode', ai ? 'ai' : 'two');
    B.load(null, { ai: ai ? 'b' : null, title: ai ? 'Bạn (Đỏ) – Máy (Đen)' : 'Hai người cùng máy' });
    readout(ai ? 'Bạn cầm quân <b>Đỏ</b>, đi trước. Bấm vào một quân để thấy nước đi hợp lệ. Máy nhìn trước 3 nước – đủ để trừng phạt nước hớ.' : 'Hai người thay nhau đi trên cùng máy. Đỏ đi trước.'); }
  function puzzle(k) { var z = PZ[k]; mode = k; user = 'w'; clearPress(); press('data-pz', k); B.load(z.fen, { ai: 'b', title: z.title, depth: 3 }); readout(z.intro); }
  function demo(t) { var d = DEMO[t]; mode = 'demo'; clearPress(); press('data-piece', t); B.load(d[0], { title: 'Cách đi của ' + INFO[t][0] }); B.showFrom(d[1]); readout(d[2]); }
  var OPEN = ['h2e2', 'h9g7', 'h0g2', 'b9c7', 'i0h0', 'i9h9'], NOTE = ['Pháo 2 bình 5: Pháo vào đường giữa, nhắm thẳng Tướng qua ngòi là Tốt giữa.', 'Mã 8 tiến 7: Đen lên Mã che Tốt giữa.', 'Mã 2 tiến 3: Đỏ ra Mã, mở đường cho Xe.', 'Mã 2 tiến 3: Đen lên Mã thứ hai – “bình phong” hai Mã.', 'Xe 1 bình 2: Xe Đỏ ra cột Mã vừa rời.', 'Xe 9 bình 8: Đen cũng ra Xe. Khai cuộc xong, hai bên vào trung cuộc.'];
  var opT;
  function opening() { mode = 'open'; clearPress(); press('data-open', '1'); B.load(null, { title: 'Pháo đầu – Bình phong mã' }); var i = 0; clearTimeout(opT);
    (function step() { if (mode !== 'open' || i >= OPEN.length) { if (i >= OPEN.length) readout('Sáu nước khai cuộc – đọc lại ở biên bản bên phải bàn cờ. Bấm “Hai người” để tự đi tiếp từ đầu.'); return; }
      B.play(OPEN[i]); readout('<b>' + (Math.floor(i / 2) + 1) + '. ' + B.state().log[i] + '</b> – ' + NOTE[i]); i++; opT = setTimeout(step, 1700); })(); }
  tools.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-mode')) newGame(b.getAttribute('data-mode') === 'ai');
    else if (b.hasAttribute('data-pz')) puzzle(b.getAttribute('data-pz'));
    else if (b.hasAttribute('data-piece')) demo(b.getAttribute('data-piece'));
    else if (b.hasAttribute('data-open')) opening();
    else if (b.getAttribute('data-act') === 'undo') { B.undo(); readout('Đã lùi lại.'); }
    else if (b.getAttribute('data-act') === 'reset') { if (PZ[mode]) puzzle(mode); else newGame(true); }
    else if (b.hasAttribute('data-layer')) { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); B.layer(on); if (on) readout('<b>Lớp đo</b>: mỗi giao điểm tô đỏ (Đỏ khống chế nhiều hơn), xanh (Đen nhiều hơn) hoặc tím (ngang nhau); số “a·b” là số quân Đỏ · Đen đang nhắm vào điểm đó. Pháo được tính ở các điểm sau ngòi.'); }
    else if (b.hasAttribute('data-side')) { press('data-side', b.getAttribute('data-side')); B.flip(b.getAttribute('data-side') === 'b'); }
    else if (b.hasAttribute('data-lab')) { press('data-lab', b.getAttribute('data-lab')); B.labels(b.getAttribute('data-lab')); } });
  document.addEventListener('guide:cue', function (e) { var c = e.detail;
    if (c === 'open') { press('data-side', 'b'); B.flip(true); newGame(false); readout('Bạn đang nhìn bàn cờ từ ghế quân <b>Đen</b> – chỗ ngồi của Lại Lý Huynh ở trận chung kết. Đỏ đi trước; số cột ở mép gần bạn là số cột của quân Đen.'); }
    else if (c === 'play') newGame(true);
    else if (c.indexOf('piece-') === 0) demo(c.slice(6));
    else if (c.indexOf('pz-') === 0) puzzle(c.slice(3));
    else if (c === 'opening') opening();
    else if (c === 'layer') { var lb = tools.querySelector('[data-layer]'); if (lb.getAttribute('aria-pressed') !== 'true') lb.click(); }
    else if (c === 'flip') { press('data-side', 'b'); B.flip(true); } });
  newGame(true);
})();
