/* Nội dung bài "Bi lắc cho người mới" – khung ở js/guide.js, minh họa ở stage-bi-lac.js
   Viết 22/12/2026. Lịch sử theo Smithsonian, Wikipedia (nguồn gốc còn tranh cãi); luật, giải thế giới theo Wikipedia và ITSF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bi-lac-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bằng sáng chế bị mưa cuốn mất', t: [
    '<p>Tây Ban Nha, giữa những năm nội chiến. Một thanh niên tên Alejandro Finisterre bị thương trong một trận bom, nằm viện dưỡng thương. Theo lời kể, anh nghĩ: người không chạy được thì đá bóng bằng gì? Và anh nhờ một người thợ mộc làm một cái bàn.</p>',
    '<p>Anh có giấy sáng chế năm 1937. Rồi anh chạy sang Pháp, gặp bão, <b>tờ giấy mất</b>.</p>',
    '<p>Nói cho công bằng: một người Anh, Harold Thornton, đã được cấp bằng cho trò tương tự từ ngày <b>1/11/1923</b>. Còn ai nghĩ ra đầu tiên thì tới giờ vẫn cãi. Tôi thích phiên bản có cơn mưa. Nhưng thích thì không phải là bằng chứng.' + C('doihinh', 'Xem cái bàn') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai mươi hai người, bốn bàn tay', t: [
    '<p>Mười một cầu thủ mỗi bên, không ai than mệt, không ai đòi lương. Chỉ có hai người đứng ngoài là toát mồ hôi.</p>',
    '<p>Người mới xoay tít tay cầm và cười. Người chơi lâu <b>đứng im</b>. Bóng nằm dưới chân cầu thủ một giây, hai giây. Rồi một tiếng “cộc”, và bạn nhìn thấy bóng trong gôn trước khi nghe thấy nó.' + C('cuonran', 'Xem') + '</p>',
    '<p>Vô địch thế giới đơn nữ năm 2025 thi cho nước Đức, tên My Linh Tran. Tôi đọc cái tên ấy, và tự nhiên thấy cái bàn bi lắc ở quán nước đầu ngõ có vẻ sang hơn hẳn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Mỗi bên giữ bốn thanh.</li><li>Đưa bóng vào gôn bên kia.</li><li><b>Không được xoay tròn tay cầm.</b>' + C('xoaytron', 'Xem') + '</li></ol>',
      '<p>Xoay quá một vòng, trước hay sau khi chạm bóng, đều là lỗi. Bóng bắn trúng làm thanh tự quay thì không sao.</p>',
      '<p>Đánh tới <b>5, 7, 10 hay 11</b> bàn tùy giải. Kiểu bàn Pháp chơi tới 7 và phải hơn hai. Chơi ở quán thì luật quán: ai thua trả tiền nước.</p>'
    ] },
    doihinh: { title: 'Đội hình 1 – 2 – 5 – 3', t: [
      '<p>Thủ môn một, hậu vệ hai, tiền vệ năm, tiền đạo ba.' + C('doihinh', 'Xem') + '</p>',
      '<p>Đánh đôi: một người giữ <b>thủ môn và hậu vệ</b>, một người giữ <b>tiền vệ và tiền đạo</b>. Đổi chỗ sau mỗi ván cho khỏi cãi nhau.</p>',
      '<p>Đánh đơn thì hai tay cho bốn thanh. Tay trái ở thủ môn khi phòng thủ, nhảy sang tiền vệ khi có bóng. Người mới hay quên thủ môn. Thủ môn nhớ chuyện đó lâu lắm.</p>'
    ] },
    cam: { title: 'Cầm và đứng', t: [
      '<p>Nắm tay cầm <b>lỏng</b>, bằng ngón tay, không bằng cả nắm đấm. Đứng gần bàn, khuỷu tay gập.</p>',
      '<p>Lực tới từ <b>cổ tay gập nhanh</b>, không từ vai. Chân cầu thủ quay chừng một phần tư vòng là đủ.' + C('sutkeo', 'Xem') + '</p>',
      '<p>Chùi tay khô. Người thi đấu quấn băng hoặc đeo găng, vì tay cầm trượt nửa phân là bóng đi lệch cả gang.</p>'
    ] },
    sut: { title: 'Sút', t: [
      '<p>Kéo bóng ngang sang chỗ trống, rồi sút thẳng.' + C('sutkeo', 'Xem') + ' Hai động tác, một nhịp.</p>',
      '<p>Kiểu <b>cuộn</b>: ghim bóng dưới chân, tựa cổ tay lên tay cầm, đẩy ngang rồi cuộn mạnh.' + C('cuonran', 'Xem') + ' Rất nhanh, và khó đoán.</p>',
      '<p>Đừng nhìn gôn. Nhìn <b>khe hở</b> giữa thủ môn và hậu vệ, nó mở ra khoảng nửa giây một lần. Chờ. Người thủ sẽ động đậy trước.</p>'
    ] },
    chuyen: { title: 'Chuyền và thủ', t: [
      '<p>Hàng năm người chuyền lên hàng ba người, qua khe giữa hai tiền vệ bên kia.' + C('chuyenkhe', 'Xem') + '</p>',
      '<p>Thủ: hậu vệ che một nửa gôn, thủ môn che nửa còn lại.' + C('chekhe', 'Xem') + ' Đừng để hai người đứng <b>thẳng hàng</b>, vì như vậy chỉ che được một chỗ.</p>',
      '<p>Di chuyển nhỏ và bất ngờ, rồi dừng. Lắc qua lắc lại đều đều thì người sút đếm nhịp được. Khi bóng ở chân mình, việc đầu tiên là dừng nó lại.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Bàn ở quán cà phê, khu vui chơi, văn phòng.</li><li>Bốn người là vui nhất.</li><li>Cấm xoay từ ván đầu tiên.</li></ul>',
      '<p>Mua bàn cho nhà: chọn bàn <b>nặng, chân điều chỉnh được</b>, thanh trượt êm. Bàn nhẹ thì sau ba bàn thắng nó đi sang phòng khác.</p>',
      '<p>Tập một mình mười phút: dừng bóng 20 lần, chuyền từ hàng năm lên hàng ba 20 lần, sút 20 lần. Tôi chưa tìm thấy hệ thống giải bi lắc quốc gia ở Việt Nam; hội nhóm chủ yếu ở công ty và quán.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Foosball</b>: tên tiếng Anh, lấy từ chữ bóng đá trong tiếng Đức.</li><li><b>Thanh</b>: cây sắt gắn cầu thủ.</li></ul>',
      '<ul><li><b>Pull shot</b>: kéo rồi sút.' + C('sutkeo', 'Xem') + '</li><li><b>Snake shot</b>: ghim rồi cuộn.' + C('cuonran', 'Xem') + '</li></ul>',
      '<ul><li><b>ITSF</b>: liên đoàn thế giới.</li><li><b>Năm loại bàn chính thức</b> (tính tới 2019): Bonzini, Roberto Sport, Garlando, Tornado, Leonhart. Bàn khác nhau thì cách chơi cũng khác.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người hay xoay', icon: '🌀', intro: 'Tôi xoay hết sức. Bóng vào gôn. Gôn nhà.', order: ['luat', 'cam', 'doihinh', 'sut', 'chuyen', 'batdau', 'thuatngu'],
      notes: { luat: 'Hóa ra xoay là lỗi. Hai mươi năm nay không ai nói.', cam: 'Nắm lỏng ra thì tôi mới biết mình đang gồng.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💼', intro: 'Bàn đặt cạnh máy pha cà phê. Năng suất có giảm. Tình đồng nghiệp thì tăng.', order: ['doihinh', 'luat', 'chuyen', 'cam', 'sut', 'batdau', 'thuatngu'],
      notes: { doihinh: 'Sếp giữ thủ môn. Cả phòng sút rất nhiệt tình.', batdau: 'Mười phút, rồi về bàn làm việc. Mười phút thôi. Thật đấy.' } },
    { id: 'cha-con', name: 'Bố và con', icon: '👨‍👦', intro: 'Con đứng trên ghế nhựa. Bố đứng khom. Vừa bằng nhau.', order: ['luat', 'batdau', 'cam', 'sut', 'chuyen', 'doihinh', 'thuatngu'],
      notes: { batdau: 'Coi chừng ngón tay và mặt con: đầu thanh bên kia thò ra lúc bố kéo.', sut: 'Con ghi bàn thì ăn mừng cả vòng nhà.' } },
    { id: 'ngoi-xe-lan', name: 'Người ngồi xe lăn', icon: '🧑‍🦽', intro: 'Không ai phải nhường ai. Chúng tôi cùng đánh bằng tay.', order: ['cam', 'luat', 'sut', 'chuyen', 'doihinh', 'batdau', 'thuatngu'],
      notes: { cam: 'Bàn vừa tầm, khuỷu tay ngang tay cầm là được.', luat: 'Giải thế giới có cả nội dung xe lăn.' } },
    { id: 'hau-ve', name: 'Người chỉ thích thủ', icon: '🧱', intro: 'Không ai nhớ tên hậu vệ. Tôi thấy vậy lại hay.', order: ['chuyen', 'doihinh', 'cam', 'luat', 'sut', 'batdau', 'thuatngu'],
      notes: { chuyen: 'Đứng im. Đứng im. Động đậy một cái. Đứng im.', sut: 'Sút từ hàng hậu vệ xuyên cả bàn. Mỗi tháng một lần, kể được cả năm.' } }
  ],
  close: { title: 'Lời kết: người không chạy được', verb: 'cầm', t: [
    '<p>Bỏ hết chuyện ai nghĩ ra trước. Cứ giữ lại câu hỏi: người không chạy được thì đá bóng bằng gì?</p>',
    '<p>Bằng cái bàn này. Ở đây chân ai cũng gắn vào một thanh sắt. Đứa trẻ và ông ngoại, người đi nạng và người chạy marathon, <b>đứng quanh nó thì ngang nhau</b>.' + C('ghiban', '▸ Xem một bàn thắng') + '</p>',
    '<p>Tờ giấy sáng chế ướt mưa rồi mất, có khi lại hay. Không ai sở hữu nó, nên quán nào cũng có một cái.</p>'
  ], challenge: [
    '<p>Xem cảnh che khe ở tốc độ Chậm. Hậu vệ và thủ môn đứng thẳng hàng hay lệch nhau?</p>',
    '<p>Rủ ba người, đánh một ván tới 10, cấm xoay. Ai xoay thì mất bóng.</p>',
    '<p>Dừng bóng hẳn lại trước mỗi cú sút, cả ván. Xem tỉ số có khác không.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đầu thanh thò ra phía bên kia: trẻ em đứng xa mặt bàn, đừng cúi sát.</li><li>Không thò tay vào bàn khi có người đang cầm thanh.</li><li>Đau cổ tay thì nghỉ, đừng sút tiếp cho bõ.</li><li>Bóng nhỏ, nhà có em bé thì cất đi.</li><li>Kê bàn chắc, xa kính và cầu thang.</li></ul>',
  next: [
    ['Bóng đá', 'Bản gốc, có chạy.'],
    ['Futsal', 'Sân nhỏ, bóng nhanh, cũng cần khe hở.'],
    ['Bida', 'Một môn khác của quán nước, cần im lặng hơn.']
  ]
};
window.GUIDE.deep = {
  chuyen: [
    ['Phép tính: hai người che được bao nhiêu gôn', '<div class="calc">gôn rộng chừng 20 cm, chân cầu thủ chừng 2,5 cm, bóng 3,5 cm<br>một cầu thủ chặn được: 2,5 + 3,5 = 6 cm<br>hai người lệch nhau: 12 cm, tức <b>60%</b><br>hai người thẳng hàng: 6 cm, tức 30%</div><p>Cỡ bàn mỗi hãng một khác, đây là số tròn để thấy vì sao phải đứng lệch.</p>']
  ],
  luat: [
    ['Bảng: ba kiểu chơi theo loại bàn', '<table class="mini"><tr><th>Kiểu</th><th>Đặc điểm</th></tr><tr><td>Mỹ</td><td>nhanh, mạnh</td></tr><tr><td>Pháp</td><td>cầu thủ nặng, bóng bần nhẹ, kéo bóng nhiều</td></tr><tr><td>Đức</td><td>khống chế bóng là chính</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Đức, Áo, Mỹ, Pháp, Ý, Tây Ban Nha, Bỉ</b>.</p>',
    '<p>Giải thế giới 2025 ở Zaragoza, Tây Ban Nha, 23 – 29/6. Đơn nam: Stefan Burmetler (Áo). Đơn nữ: My Linh Tran (Đức).</p>',
    '<p>Xem lần đầu: chọn góc quay từ trên xuống, tốc độ 0,25. Ở tốc độ thật, bạn chỉ thấy <b>hai người đứng im rồi một người buồn</b>.</p>'
  ],
  events: [
    ['Giải vô địch thế giới ITSF', 'kỳ kế tiếp là 2028; ngày và nơi tôi chưa thấy công bố', 'chưa rõ', 'YouTube, trang của ITSF'],
    ['Các chặng của ITSF', 'quanh năm', 'châu Âu, Mỹ', 'YouTube của từng giải'],
    ['Giải ở công ty, quán', 'tùy nơi', 'khắp Việt Nam', 'đứng cạnh bàn mà xem']
  ]
};
})();
