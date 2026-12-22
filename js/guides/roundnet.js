/* Nội dung bài "Roundnet (spikeball) cho người mới" – khung ở js/guide.js, minh họa ở stage-roundnet.js
   Viết 22/12/2026. Luật, lịch sử theo Wikipedia; giải Paris 2026 theo Liên đoàn Roundnet quốc tế. Cỡ lưới là cỡ bộ đồ phổ biến. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'roundnet-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: món đồ chơi bị bỏ quên', t: [
    '<p>Nước Mỹ, cuối thập niên 1980. Một người làm đồ chơi tên Jeff Knurek nghĩ ra tấm lưới tròn đặt sát đất. Nó lên kệ một thời gian, rồi <b>biến mất</b>. Ông cũng không đăng ký bằng sáng chế.</p>',
    '<p>Có một cậu bé chơi bộ ấy với anh em tới khi nó mòn. Hai mươi năm sau, cậu bé ấy, Chris Ruder, hỏi bạn bè: hay mình làm lại nó? Năm 2008 họ bắt đầu bán, từ một tầng hầm, dưới cái tên <b>Spikeball</b>.</p>',
    '<p>Tháng 9/2026, ở Paris, <b>695 người từ 36 nước</b> thi vô địch thế giới.' + C('paris', 'Xem') + ' Tôi chép chuyện này cho những ai đang giữ một món đồ cũ mà cứ thấy tiếc.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không có phía sau', t: [
    '<p>Bóng chuyền có lưới chia đôi sân. Ở đây lưới nằm dưới chân, và <b>không ai có sân</b>.' + C('vongtron', 'Xem từ trên') + '</p>',
    '<p>Bốn người chạy quanh một cái vòng, nhào, lăn, rồi cười. Người qua đường đứng lại xem. Cứ mười người thì một người hỏi: cho chơi với.</p>',
    '<p>Trọng tài thường không có. Người chơi tự nhận lỗi, tự bắt lỗi mình. Không thống nhất được thì đánh lại quả ấy. Tôi ước nhiều chuyện khác cũng giải quyết như vậy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Hai đấu hai, đứng quanh lưới.</li><li>Đập bóng xuống lưới cho nó bật lên.</li><li>Bên kia có <b>ba lần chạm</b> để đập lại xuống lưới.' + C('bacham', 'Xem') + '</li><li>Bóng chạm đất: mất điểm.</li></ol>',
      '<p>Chạm vành cũng mất điểm.' + C('chamvanh', 'Xem') + ' Nảy hai lần trên lưới cũng vậy.' + C('haicham', 'Xem') + ' Không được bắt hay cầm bóng, không ai chạm hai lần liền.</p>',
      '<p>Quả nào cũng tính điểm, bên nào giao cũng thế. Đánh tới <b>11, 15 hoặc 21</b>, phải hơn hai điểm. Bạn cản đường đối thủ chạy tới bóng thì đánh lại, cố tình thì mất điểm.</p>'
    ] },
    giao: { title: 'Giao bóng', t: [
      '<p>Đứng cách lưới <b>2,1 mét</b>, tung lên, đập xuống.' + C('giaobong', 'Xem') + '</p>',
      '<p>Giao cho người <b>đứng đối diện</b>. Được giao hai lần. Bóng bật cao quá vai người đỡ là hỏng.</p>',
      '<p>Mới tập thì giao nhẹ, trúng giữa lưới. Trúng gần mép thì bóng bật sang ngang, khó đỡ, mà cũng dễ trúng vành. Người chơi lâu xoáy bóng để nó lệch đi sau khi bật. Tuần đầu, đừng.</p>'
    ] },
    do: { title: 'Đỡ và chuyền', t: [
      '<p>Quả đầu tiên: đỡ cho bóng lên <b>cao và gần lưới</b>. Cao thì bạn mình có thời gian.</p>',
      '<p>Quả thứ hai: nâng nhẹ lên cách lưới chừng một sải tay, hơi cao quá đầu. Rồi người đỡ ban đầu chạy vào đập.' + C('bacham', 'Xem') + '</p>',
      '<p>Dùng tay nào cũng được, bàn tay nào cũng được, nhưng <b>một tay</b>, đánh gọn, không vớt. Tập tay trái từ sớm: một nửa số bóng tới bên tay trái, bất kể bạn có thích hay không.</p>'
    ] },
    dapbo: { title: 'Đập và bỏ nhỏ', t: [
      '<p>Đập vào phần lưới <b>gần mình</b> thì bóng đi thấp, xa. Đập vào phần lưới xa thì bóng bật cao.</p>',
      '<p>Họ đứng xa thì bỏ nhỏ.' + C('bonho', 'Xem') + ' Họ đứng gần thì đập mạnh. Cùng một cú vung tay, để họ không đoán được.</p>',
      '<p>Nhìn người trước khi nhìn lưới. Chỗ trống nằm ở <b>sau lưng</b> người đang chạy tới. Đập ngược hướng chạy của họ thì không cần mạnh.</p>'
    ] },
    dichuyen: { title: 'Chạy đi đâu', t: [
      '<p>Vừa đập xong là <b>tránh ra</b>, đừng đứng cản. Rồi quay mặt lại lưới ngay.' + C('vongtron', 'Xem') + '</p>',
      '<p>Lúc họ sắp đập, hai người mình đứng hai bên, cách lưới hai, ba mét, gối chùng. Một người lo quả ngắn, một người lo quả dài.</p>',
      '<p>Mỗi pha chừng năm, mười giây, chạy hết sức, nghỉ hai mươi giây. Một tiếng như vậy là một buổi chạy biến tốc mà bạn quên mất mình đang tập. Đó là mánh khóe hay nhất của môn này.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một bộ lưới và bóng, tìm chữ “spikeball” hoặc “roundnet”.</li><li>Bãi biển, bãi cỏ, cần chừng <b>8 × 8 mét</b>.</li><li>Bốn người. Ba người thì xoay vòng.</li></ul>',
      '<p>Lưới căng vừa: thả bóng từ ngang vai thì bật lên tới <b>chừng ngang hông</b>. Bóng bơm vừa tay, bóp thấy lún nhẹ.</p>',
      '<p>Nhóm chơi ở Việt Nam còn nhỏ, chủ yếu ở các thành phố và bãi biển, hay do người từng chơi ở nước ngoài lập. Tôi chưa tìm thấy giải chính thức nào. Tức là nếu bạn mở một giải, bạn có thể đặt tên nó.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Roundnet</b>: tên môn.</li><li><b>Spikeball</b>: tên một hãng, dùng quen thành tên môn.</li><li><b>Rim</b>: vành lưới.' + C('chamvanh', 'Xem') + '</li></ul>',
      '<ul><li><b>Pocket</b>: bóng trúng sát vành, bật lệch.</li><li><b>Drop shot</b>: bỏ nhỏ.' + C('bonho', 'Xem') + '</li><li><b>Ace</b>: giao ăn điểm ngay.</li></ul>',
      '<ul><li><b>Hinder</b>: cản đường, đánh lại.</li><li><b>Rally scoring</b>: quả nào cũng có điểm.</li><li><b>Squad</b>: thi đồng đội, mười người năm cặp.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Mười phút đầu tôi đánh trúng vành mười một lần. Tôi có đếm.', order: ['luat', 'giao', 'do', 'dapbo', 'batdau', 'dichuyen', 'thuatngu'],
      notes: { do: 'Đỡ thấp quá thì bạn mình phải lăn. Bạn tôi lăn rất đẹp.', dapbo: 'Bỏ nhỏ thành công một quả. Từ đó tôi bỏ nhỏ mọi quả.' } },
    { id: 'bong-chuyen', name: 'Dân bóng chuyền', icon: '🏐', intro: 'Ba chạm, quen rồi. Rồi bóng bay ra sau lưng tôi.', order: ['luat', 'dichuyen', 'do', 'dapbo', 'giao', 'batdau', 'thuatngu'],
      notes: { dichuyen: 'Tôi đứng chờ ở phần sân mình. Không có phần sân nào.', do: 'Quen dùng hai tay. Ở đây một tay thôi.' } },
    { id: 'di-bien', name: 'Người đi biển', icon: '🏖️', intro: 'Mang một cái lưới gấp gọn. Chiều về có thêm sáu người bạn.', order: ['batdau', 'luat', 'do', 'giao', 'dapbo', 'dichuyen', 'thuatngu'],
      notes: { batdau: 'Cát ướt gần mép nước dễ chạy hơn. Trông chừng sóng, bóng nhẹ trôi nhanh.', giao: 'Có gió thì tung thấp thôi.' } },
    { id: 'cha-me', name: 'Nhà có con lớn', icon: '👨‍👩‍👧‍👦', intro: 'Con mười ba tuổi, ít nói. Bốn mươi phút quanh cái lưới, nó nói nhiều hơn cả tuần.', order: ['luat', 'batdau', 'do', 'dapbo', 'giao', 'dichuyen', 'thuatngu'],
      notes: { luat: 'Cho trẻ nhỏ chạm bốn lần, hoặc cho bóng nảy đất một cái.', batdau: 'Hai cha con một đội. Đừng chia người lớn đấu trẻ con.' } },
    { id: 'lam-do-choi', name: 'Người có một ý tưởng', icon: '💡', intro: 'Tôi đọc phần mở đầu ba lần.', order: ['batdau', 'luat', 'dichuyen', 'dapbo', 'do', 'giao', 'thuatngu'],
      notes: { luat: 'Bỏ sân đi, còn lại một cái lưới. Ý hay thường là bớt, không phải thêm.', batdau: 'Muốn người ta chơi thì hãy chơi ở chỗ có người qua lại.' } }
  ],
  close: { title: 'Lời kết: trở lại cái kệ đồ chơi', verb: 'đập', t: [
    '<p>Từ cuối thập niên 1980 tới 2008, không ai gọi đây là một môn thể thao. Nó chỉ là kỷ niệm của mấy anh em nhà nọ.</p>',
    '<p>Rồi 36 nước tới Paris.' + C('paris', '▸ Xem lại') + ' Tôi không nghĩ món đồ cũ nào cũng làm được vậy. Nhưng tôi nghĩ về những bộ cờ, quả cầu, con quay đang nằm trong ngăn tủ nhà mình.</p>',
    '<p>Chúng đâu có hỏng. Chúng chỉ đang đợi có đủ bốn người.' + C('bacham', '▸ Ba chạm') + '</p>'
  ], challenge: [
    '<p>Xem cảnh ba chạm ở tốc độ Chậm. Người đập quả thứ ba là người đã làm gì trước đó?</p>',
    '<p>Hai người, một quả bóng nhỏ, một tay: chuyền qua lại không rơi hai mươi lần, xen tay trái, tay phải.</p>',
    '<p>Lục tủ, tìm một trò chơi cũ, và rủ đủ người.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Dọn đá, vỏ chai, vỏ sò trong vòng bốn mét quanh lưới.</li><li>Hay lật cổ chân: khởi động, chơi trên mặt phẳng, đi giày nếu chơi trên cỏ.</li><li>Hô “tôi” để hai người khỏi va đầu.</li><li>Nắng biển: mũ, nước, nghỉ mỗi 20 phút.</li><li>Đừng đập khi có người đang chúi mặt sát lưới.</li></ul>',
  next: [
    ['Bóng chuyền bãi biển', 'Cũng cát, cũng hai đấu hai, lưới trên cao.'],
    ['Teqball', 'Một món đồ lạ khác, lần này là cái bàn cong.'],
    ['Đá cầu', 'Bốn người, một vòng tròn, không cần lưới.']
  ]
};
window.GUIDE.deep = {
  dichuyen: [
    ['Phép tính: một buổi chơi bằng bao nhiêu lần chạy nước rút', '<div class="calc">mỗi pha chừng 8 giây, nghỉ 20 giây<br>một phút: hai pha<br>chơi thật 40 phút: chừng 80 lần tăng tốc</div><p>Ước lượng cho nhóm chơi vui. Người thi đấu thì pha dài hơn.</p>']
  ],
  luat: [
    ['Bảng: khác bóng chuyền chỗ nào', '<table class="mini"><tr><th></th><th>Bóng chuyền</th><th>Roundnet</th></tr><tr><td>Lưới</td><td>trên đầu</td><td>dưới chân</td></tr><tr><td>Số chạm</td><td>3</td><td>3</td></tr><tr><td>Phần sân</td><td>có</td><td>không</td></tr><tr><td>Người</td><td>6 hoặc 2</td><td>2</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất ở <b>Mỹ, Đức, Ý, Thụy Sĩ, Áo</b>. Tới giữa 2025, liên đoàn quốc tế có 44 nước thành viên.</p>',
    '<p>Giải thế giới đầu tiên năm 2019. Paris 2026: Đức vô địch đồng đội nam, Mỹ đồng đội nữ và đôi nam, Thụy Sĩ đôi nữ, Ý đôi nam nữ.</p>',
    '<p>Xem lần đầu: đừng nhìn bóng. Nhìn <b>người vừa đập xong</b>, xem họ chạy đi đâu. Người giỏi chạy tới chỗ bóng sẽ trở lại, trước khi có ai đập nó.</p>'
  ],
  events: [
    ['Vô địch thế giới', 'năm 2028; nơi đăng cai công bố cuối 2027', 'chưa công bố', 'YouTube của liên đoàn quốc tế'],
    ['Các giải châu Âu, Mỹ', 'tháng 4 tới tháng 10', 'châu Âu, Mỹ', 'YouTube, Instagram của giải'],
    ['Nhóm chơi ở Việt Nam', 'cuối tuần, tùy nhóm', 'bãi biển và công viên các thành phố lớn', 'tìm chữ “spikeball” trên mạng xã hội']
  ]
};
})();
