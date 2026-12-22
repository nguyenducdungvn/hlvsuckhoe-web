/* Nội dung bài "Cầu mây cho người mới" – khung ở js/guide.js, minh họa ở stage-cau-may.js
   Viết 22/12/2026. Chung kết Asiad 2026 theo VietnamPlus và Hội Liên hiệp Phụ nữ Việt Nam; số đo sân, lưới, cầu theo Wikipedia; hiệp 15 điểm theo ISTAF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'cau-may-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: Nagoya, hiệp ba', t: [
    '<p>Nagoya, Nhật Bản, sáng 3/10/2026. Chung kết cầu mây bốn nữ Asiad. Việt Nam thắng hiệp một, thua hiệp hai trong gang tấc, và bây giờ là hiệp ba với <b>Thái Lan</b>.' + C('nagoya', 'Xem ba hiệp') + '</p><p>15 – 11. Vàng.</p>',
    '<p>Hiệp hai mới là hiệp đáng nhớ. Bị dẫn 8 – 13, các cô gỡ lên 14 – 13, chỉ còn một điểm là vô địch. Rồi thua 15 – 17. Phải bước ra sân lần nữa khi tấm huy chương vừa tuột khỏi tay.' + C('nagoya', 'Xem lại') + '</p>',
    '<p>Hai huấn luyện viên đều từng là cầu thủ dự Asiad. Bà Trần Thị Vui kể trận thua Thái Lan ở King’s Cup trước đó dạy cả đội một điều: có cơ hội thì phải lấy. Môn này nhìn như xiếc, nhưng thắng thua nằm ở những chuyện bình thường như vậy.' + C('phat', 'Bắt đầu từ cú phát') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: bóng chuyền của đôi chân', t: [
    '<p>Hãy tưởng tượng bóng chuyền, bỏ hai tay đi. Người đập bóng nhảy lên, lộn ngược trên không, đá quả cầu qua lưới, rồi đáp xuống bằng chính chân vừa đá.' + C('lon', 'Xem cú lộn') + '</p>',
    '<p>Từ lúc rời sàn tới lúc đáp chưa đầy một giây. Trong chừng ấy, họ nhìn cầu, nhìn người chắn, chọn góc. Khán giả chỉ kịp “ồ”.' + C('chan', 'Rồi bị chắn') + '</p>',
    '<p>Quả cầu ngày xưa đan bằng mây, tiếng chạm khô và giòn. Bây giờ là nhựa tổng hợp, có mười hai lỗ. Tên môn vẫn giữ chữ <b>mây</b>. Có những cái tên sống lâu hơn thứ nó gọi.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: ba chạm, không tay', t: [
      '<ul><li>Mỗi bên có tối đa <b>ba chạm</b> rồi phải đưa cầu sang.' + C('bacham', 'Xem') + '</li><li>Dùng chân, đùi, ngực, vai, đầu. <b>Không</b> tay và cánh tay.</li><li>Cầu chạm đất bên nào, bên kia được điểm.</li></ul>',
      '<p>Khác bóng chuyền ở một điểm rất lớn: <b>một người được chạm liên tiếp</b>, thậm chí cả ba lần. Không có xoay vòng vị trí.' + C('bacham', 'Đếm chạm') + '</p>',
      '<p>Điểm số đã đổi: tài liệu cũ ghi hiệp 21 điểm, còn các giải quốc tế gần đây đánh hiệp <b>15 điểm</b>, thắng hai trong ba hiệp, cách biệt hai điểm. Nhìn tỷ số ở Nagoya là thấy. Giải phong trào có thể vẫn dùng 21, nên hỏi trước.' + C('nagoya', '15 – 11, 15 – 17, 15 – 11') + '</p>'
    ] },
    vaitro: { title: 'Ba vai trên sân', t: [
      '<ul><li><b>Người phát</b> (tekong): đứng sau, phát cầu và đỡ.' + C('tekong', 'Chỗ đứng') + '</li><li><b>Người chuyền</b>: gần lưới, nâng cầu lên.' + C('chuyen', 'Chỗ đứng') + '</li><li><b>Người tấn công</b>: gần lưới, đá qua.' + C('cong', 'Chỗ đứng') + '</li></ul>',
      '<p>Đội hình ba người gọi là <b>regu</b>. Có nội dung đôi hai người, và nội dung bốn người như trận ở Nagoya. Đồng đội là ba regu đấu với ba regu.</p>',
      '<p>Người chuyền là vai ít được vỗ tay nhất và quan trọng nhất. Quả nâng sát lưới quá thì bị chắn, xa quá thì người đá lộn chỉ còn cách đá bổng. Nhìn một đội mạnh, hãy nhìn quả nâng có <b>giống nhau</b> mười lần liền không.' + C('lon', 'Nâng rồi lộn') + '</p>'
    ] },
    phat: { title: 'Cú phát bằng lòng bàn chân', t: [
      '<p>Đồng đội tung cầu, người phát vung chân cao ngang đầu, đánh cầu qua lưới.' + C('phat', 'Xem') + '</p>',
      '<p>Người phát giữ một chân trong <b>vòng tròn</b> bán kính 30 cm. Chân kia vung lên tới quá vai. Đánh lúc cầu cao thì đường cầu đi xuống, bên kia khó đỡ.' + C('phat', 'Nhìn điểm chạm') + '</p>',
      '<p>Vì sao phát là vũ khí lớn? Vì đó là quả duy nhất không ai cản, và bên nhận phải dùng một trong ba chạm để đỡ. Đỡ hỏng thì người nâng phải chạy, người tấn công chỉ còn nước đá trả. Một quả phát khó làm hỏng cả chuỗi ba chạm.' + C('bacham', 'Chuỗi ba chạm') + '</p>'
    ] },
    congthu: { title: 'Lộn, cắt, chắn', t: [
      '<p>Có hai cách đá cầu xuống: <b>lộn người</b> đá ngược qua vai' + C('lon', 'Xem') + ' và <b>quay lưng</b> vung chân qua đầu. Bên kia chống bằng lưng và chân, nhảy lên sát lưới.' + C('chan', 'Xem chắn') + '</p>',
      '<p>Người chắn thường <b>quay lưng</b> về phía cầu, vừa để rộng mặt chắn vừa để khỏi trúng mặt. Người tấn công thấy lưng chắn thì đổi hướng hoặc bỏ nhỏ ra sau.' + C('bonho', 'Bỏ nhỏ') + '</p>',
      '<p>Cú lộn mạnh vì chân đánh từ trên xuống và cầu ở cao hơn lưới. Cái giá là người đá mất một nhịp để đáp và quay lại. Cầu bị chắn dội về đúng lúc ấy thì sân thiếu một người. Vì vậy hai người kia phải <b>đứng che</b> sau lưng, chứ không đứng xem.' + C('chan', 'Dội về') + '</p>'
    ] },
    dungcu: { title: 'Sân, lưới, cầu', t: [
      '<ul><li>Sân <b>13,4 × 6,1 m</b>, bằng sân cầu lông đôi.</li><li>Lưới nam cao <b>1,52 m</b> ở giữa, nữ <b>1,42 m</b>.</li><li>Cầu nhựa to hơn quả bưởi nhỏ một chút, nặng 150 đến 180 gram.</li></ul>',
      '<p>Cầu nữ hơi to và nhẹ hơn cầu nam. Người mới nên tìm loại mềm có lớp cao su. Cầu nhựa cứng vào mu bàn chân buổi đầu đau lắm, và đau thì người ta né.</p>',
      '<p>Có sẵn sân cầu lông thì hạ lưới xuống là chơi được. Phòng thấp dưới 8 mét vẫn tập nâng và tâng tốt. Giày đế mỏng, bám, thân mềm để cổ chân xoay được.</p>'
    ] },
    tap: { title: 'Bắt đầu mà không cần lộn', t: [
      '<ol><li>Tâng bằng má trong, bắt lại, rồi hai cái, rồi năm cái.</li><li>Tâng bằng đùi và đầu.</li><li>Hai người đứng cách ba mét, mỗi người ba chạm.</li><li>Qua lưới thấp, chơi ba đấu ba.</li></ol>',
      '<p>Bạn có thể chơi vui cả năm mà không lộn một lần. Đá trả bằng má trong, đánh đầu qua lưới, bỏ nhỏ: chừng ấy đã đủ thắng ở sân phong trào.' + C('bonho', 'Bỏ nhỏ') + '</p>',
      '<p>Muốn học lộn thì phải có thảm dày, có người dạy, và học <b>ngã</b> trước khi học đá. Khớp háng và gân kheo cần nhiều tháng để đủ mềm. Đội tuyển trông nhẹ như không vì họ đã ngã hàng nghìn lần trên thảm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Regu</b>: đội ba người.</li><li><b>Tekong</b>: người phát.' + C('tekong', 'Xem') + '</li><li><b>Chuyền</b>: quả nâng cho người tấn công.</li></ul>',
      '<ul><li><b>Cú lộn</b> (roll spike): đá ngược khi lộn người.' + C('lon', 'Xem') + '</li><li><b>Chắn</b>: cản bằng lưng, chân.' + C('chan', 'Xem') + '</li><li><b>Bỏ nhỏ</b>.' + C('bonho', 'Xem') + '</li></ul>',
      '<ul><li><b>Sepak</b>: tiếng Mã Lai, “đá”.</li><li><b>Takraw</b>: tiếng Thái, chỉ quả cầu đan.</li><li><b>Quadrant</b>: nội dung bốn người.</li><li><b>ISTAF</b>: liên đoàn quốc tế.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người chưa từng xem', icon: '👀', intro: 'Tôi thấy một người lộn ngược trên tivi. Tôi tưởng mình đổi nhầm sang kênh xiếc.', order: ['luat', 'vaitro', 'congthu', 'phat', 'dungcu', 'tap', 'thuatngu'],
      notes: { luat: 'Đếm to: một, hai, ba, sang. Năm phút là xem được.', congthu: 'Cú lộn đẹp nhất thường đến từ một quả nâng đẹp trước đó.' } },
    { id: 'khan-gia', name: 'Người cổ vũ Việt Nam', icon: '🇻🇳', intro: 'Hai huy chương vàng Asiad. Tôi hét khản cả giọng trong phòng họp.', order: ['congthu', 'vaitro', 'luat', 'phat', 'tap', 'dungcu', 'thuatngu'],
      notes: { congthu: 'Thái Lan mạnh cú lộn. Mình thắng nhờ chắn, đỡ, và lì.', vaitro: 'Khi máy quay chiếu người lộn, bạn thử nhìn hai người còn lại.' } },
    { id: 'da-cau', name: 'Người chơi đá cầu', icon: '🪶', intro: 'Quả này không có lông. Nó không tự quay đầu xuống.', order: ['dungcu', 'luat', 'tap', 'phat', 'vaitro', 'congthu', 'thuatngu'],
      notes: { dungcu: 'Cầu nặng hơn mười lần quả cầu lông gà. Khóa cổ chân lại.', luat: 'Đá cầu một người hai chạm, ở đây một người được cả ba.' } },
    { id: 'hoc-sinh', name: 'Học sinh, sinh viên', icon: '🎒', intro: 'Trường có sân cầu lông trống mỗi chiều thứ Tư.', order: ['tap', 'dungcu', 'luat', 'vaitro', 'phat', 'congthu', 'thuatngu'],
      notes: { tap: 'Sáu người, một quả cầu mềm, hạ lưới xuống. Thế là có câu lạc bộ.', congthu: 'Đừng quay clip lộn trên sàn xi măng. Thật đấy.' } },
    { id: 'huan-luyen', name: 'Người thích chiến thuật', icon: '🧩', intro: 'Ba người giữ 41 mét vuông. Ai che ai?', order: ['vaitro', 'phat', 'congthu', 'luat', 'tap', 'dungcu', 'thuatngu'],
      notes: { vaitro: 'Xem ai lùi về khi người tấn công nhảy lên.', phat: 'Phát vào người chuyền, không phát vào người đỡ giỏi nhất. Tính ra rất lời.' } }
  ],
  close: { title: 'Lời kết: trở lại hiệp ba', verb: 'xem', t: [
    '<p>Xem lại ba hiệp. Dừng ở 14 – 13 của hiệp hai, rồi nghĩ xem mình sẽ bước vào hiệp ba thế nào.' + C('nagoya', '▸ Ba hiệp') + '</p>',
    '<p>Họ bước vào và lại thắng 15 – 11, đúng tỷ số hiệp đầu. Như thể hiệp hai chưa từng xảy ra. Hoặc đúng hơn, như thể họ đã <b>cất nó đi</b>.' + C('nagoya', '▸ Xem lại') + '</p>',
    '<p>Đây là môn Việt Nam bảo vệ được huy chương vàng Asiad, và phần lớn chúng ta không biết luật. Bây giờ bạn biết rồi: ba chạm, không tay. Lần tới có trận, rủ thêm một người ngồi xem.' + C('bacham', '▸ Ba chạm') + '</p>'
  ], challenge: [
    '<p>Trên hình, xem Chắn rồi Bỏ nhỏ. Người tấn công nên nhìn vào đâu trước khi chọn?</p>',
    '<p>Mở một trận trên mạng, tắt tiếng, tự đếm chạm trong mười pha. Bao nhiêu pha dùng đủ ba?</p>',
    '<p>Ghi lại mười quả phát: bao nhiêu quả làm bên nhận không nâng được quả đẹp? Con số ấy thường đoán được đội thắng.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự học cú lộn trên sàn cứng. Phải có thảm dày và người hướng dẫn.</li><li>Khởi động háng, gân kheo, cổ chân, cổ ít nhất mười phút.</li><li>Đánh đầu với cầu nhựa cứng: người mới và trẻ em nên dùng cầu mềm, tập ít.</li><li>Va đầu, choáng, buồn nôn sau khi ngã: nghỉ ngay và đi khám.</li></ul>',
  next: [
    ['Cú lộn, học từ cái ngã', 'Ba tháng đầu chỉ nằm trên thảm.'],
    ['Đội đôi: hai người giữ cả sân', 'Ai nâng, ai đá, ai che.'],
    ['Đá cầu', 'Người anh em họ có lông.']
  ]
};
window.GUIDE.deep = {
  dungcu: [
    ['Số liệu: nam và nữ', '<table class="mini"><tr><th></th><th>Nam</th><th>Nữ</th></tr><tr><td>Lưới, ở giữa</td><td>1,52 m</td><td>1,42 m</td></tr><tr><td>Lưới, ở cột</td><td>1,55 m</td><td>1,45 m</td></tr><tr><td>Chu vi cầu</td><td>42 – 44 cm</td><td>43 – 45 cm</td></tr><tr><td>Cầu nặng</td><td>170 – 180 g</td><td>150 – 160 g</td></tr></table>']
  ],
  congthu: [
    ['Cơ chế: vì sao phải lộn', '<div class="calc">lưới nữ 1,42 m, chạm cầu ở 1,95 m, cách lưới 0,5 m<br>muốn qua lưới dư 10 cm: xuống tối đa 0,43 m trên 0,5 m ngang ≈ 41°<br>chạm cầu ở 1,60 m: xuống tối đa 0,08 m trên 0,5 m ≈ 9°</div><p>Cao thêm 35 cm thì góc dốc hơn bốn lần. Muốn đưa bàn chân lên gần hai mét, cách gọn nhất là lật cả người.</p>']
  ],
  luat: [
    ['Lịch sử: cái tên hai thứ tiếng', '<p>Trò đá cầu mây có ở khắp Đông Nam Á, mỗi nước một tên. Năm 1960, các nước họp ở Kuala Lumpur để thống nhất luật và đặt tên chung: <b>sepak</b> của tiếng Mã Lai ghép với <b>takraw</b> của tiếng Thái. Một cái tên hòa giải, dài đúng bằng hai cái tôi.</p>'],
    ['Tranh luận: hiệp 15 điểm hay 21', '<p class="debate"><b>Phía 15:</b> trận gọn, dễ phát sóng, điểm nào cũng căng. <b>Phía 21:</b> hiệp dài cho đội bị dẫn thời gian sửa, bớt may rủi. Ở Nagoya, hiệp hai đổi dẫn hai lần trong vài phút cuối. Người xem thích. Huấn luyện viên thì chắc già đi vài tuổi.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Thái Lan, Malaysia</b>, rồi <b>Việt Nam, Indonesia, Hàn Quốc, Myanmar</b>. Ở Việt Nam, đội nữ là đội giữ vàng.</p>',
    '<p>Asiad 2026, nữ Việt Nam lấy <b>hai vàng</b>: đôi và bốn người. Đây là lần đầu từ năm 2006 có hai vàng ở một kỳ Asiad. Nội dung bốn người là bảo vệ thành công tấm vàng của kỳ trước.</p>',
    '<p>Môn này gốc Đông Nam Á nên SEA Games gần như luôn có. Ra khỏi châu Á thì ít nước chơi, nên đường tới Olympic còn xa. Trong nước, số nơi đào tạo không nhiều, và người chơi phong trào lại càng ít. Vô địch châu lục mà sân làng vắng là một nghịch lý đáng nghĩ.</p>'
  ],
  events: [
    ['SEA Games 34', '18 – 29/9/2027', 'cầu mây thi ở Penang, Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch thế giới 2027', 'chưa thấy công bố ngày', 'Makassar, Indonesia', 'kênh YouTube của ISTAF'],
    ['Vô địch quốc gia', 'hằng năm', 'luân phiên các tỉnh', 'theo lịch của Cục Thể dục thể thao']
  ]
};
})();
