/* Nội dung bài "Bóng đá bãi biển cho người mới" – khung ở js/guide.js, minh họa ở stage-bong-da-bai-bien.js
   Viết 22/12/2026. Chung kết thế giới 2025 theo Beach Soccer Worldwide; luật theo FIFA, Wikipedia; giải quốc gia 2026 theo Tiền Phong, Nhân Dân. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-da-bai-bien-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một phút cuối, từ giữa sân', t: [
    '<p>Seychelles, tháng 5/2025. Chung kết World Cup <b>bóng đá bãi biển</b>: Brazil gặp Belarus, 3-3, còn khoảng một phút.</p><p>Rodrigo sút từ <b>giữa sân</b>. Vào.' + C('seychelles', 'Xem lại') + '</p>',
    '<p>Brazil từng dẫn 3-1. Belarus gỡ một, rồi gỡ nữa bằng phạt đền. Nhưng ở môn này, sút từ giữa sân không phải liều. Nó là <b>chiến thuật</b>.</p>',
    '<p>Vì trên cát, bóng lăn thì chết. Bóng nảy thì không ai đoán được. Nên người ta tìm mọi cách để quả bóng <b>không chạm đất</b>: tung lên, đỡ ngực, móc, xe đạp chổng ngược. Thứ hiếm nhất ở sân cỏ lại là chuyện hằng ngày ở đây.' + C('xedap', 'Xe đạp chổng ngược') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ngã vẫn vui', t: [
    '<p>Trên cỏ, ngã ngửa để móc bóng là chuyện liều mạng. Trên cát, ngã xuống là <b>cái nệm</b>.' + C('xedap', 'Xem') + '</p>',
    '<p>Nên ai cũng dám thử. Một trận thường có bảy, tám bàn thắng, trung bình vài phút lại một lần cả bãi biển đứng dậy.</p>',
    '<p>Và chân trần. Không ai có đôi giày xịn hơn ai. Thằng bé bán dừa và anh kỹ sư xuống sân cùng một thứ dưới chân: <b>cát nóng</b>.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ul><li>Mỗi đội <b>5 người</b>, tính cả thủ môn. Chân trần.</li><li>Ba hiệp, mỗi hiệp <b>12 phút</b>, bóng chết thì dừng đồng hồ.</li><li>Không việt vị. Thay người bao nhiêu cũng được.</li></ul>',
      '<p>Sân chừng 36 × 27 mét, khung thành 5,5 × 2,2 mét, gần bằng khung bảy người. Bóng bơm mềm hơn.</p>',
      '<p>Không có hòa. Bằng điểm thì đá thêm ba phút, rồi luân lưu. Bóng ra biên được <b>ném hoặc đá</b> vào, tùy bạn. Bị thẻ đỏ thì đội chơi thiếu người hai phút, rồi được bổ sung người khác.</p>'
    ] },
    phat: { title: 'Đá phạt: không ai được đứng chắn', t: [
      '<p>Luật hay nhất của môn này: <b>không hàng rào</b>. Chỉ người đá và thủ môn.' + C('phat', 'Xem') + '</p>',
      '<p>Và <b>chính người bị phạm lỗi</b> phải đá, trừ khi chấn thương. Có bốn giây. Vun cát thành ụ nhỏ, đặt bóng lên, lùi hai bước.</p>',
      '<p>Vì vậy phạm lỗi rất đắt, kể cả ở giữa sân. Hậu vệ giỏi học cách đứng cho đúng thay vì kéo áo. Ở đây một cái kéo áo gần như một quả phạt đền xa.</p>'
    ] },
    nang: { title: 'Nhấc bóng khỏi cát', t: [
      '<p>Đừng dẫn bóng lăn. Đưa ngón chân xuống <b>dưới</b> bóng, hất lên ngang gối, rồi sút khi nó còn trên không.' + C('hat', 'Xem') + '</p>',
      '<p>Chuyền cho bạn cũng chuyền bổng, vào ngực hoặc đùi. Chuyền sệt là chuyền cho đối thủ.' + C('nay', 'Bóng nảy trên cát') + '</p>',
      '<p>Sút trên cát: chân trụ đặt chắc trước, cát lún xong rồi mới vung. Vội nửa giây là trượt. Người giỏi có một nhịp dừng rất nhỏ mà camera quay chậm mới thấy.</p>'
    ] },
    doihinh: { title: 'Đội hình: một, hai, một', t: [
      '<p>Thủ môn, một người sau, hai cánh, một người trên. Đứng thành <b>hình thoi</b>.</p>',
      '<p>Thủ môn là người <b>phát động</b>: ném hoặc đá dài thẳng tới người trên cùng. Nhiều bàn thắng chỉ cần hai lần chạm.</p>',
      '<p>Cát lấy sức nhanh khủng khiếp. Thay cả bốn người một lúc mỗi hai, ba phút là bình thường, giống khúc côn cầu trên băng. Đội có mười hai người khỏe ngang nhau sẽ thắng đội có ba ngôi sao.</p>'
    ] },
    cat: { title: 'Cát làm gì với chân bạn', t: [
      '<p>Mỗi bước chân lún, và cát <b>nuốt mất</b> phần lực đáng lẽ đẩy bạn đi. Mười phút trên cát mệt như nửa tiếng trên cỏ.</p>',
      '<p>Đổi lại khớp gối được êm. Bù vào, cổ chân và bắp chân phải làm việc nhiều. Tuần đầu, chơi mười lăm phút thôi.</p>',
      '<p>Bước ngắn, đặt cả bàn chân, đừng chạy bằng mũi. Nghiên cứu đo người chạy trên cát khô tốn năng lượng nhiều hơn hẳn mặt cứng, chừng 1,6 lần. Cát ướt sát mép nước thì đỡ hơn nhiều.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Mười người, bốn cái áo làm khung thành, một quả bóng xì bớt hơi.</li><li>Dọn sân trước: vỏ ốc, chai, đá.</li><li>Đá lúc sáu giờ sáng hoặc sau bốn giờ chiều.</li></ul>',
      '<p>Quy Nhơn, Đà Nẵng, Nha Trang, Vũng Tàu là nơi dễ gặp người chơi.</p>',
      '<p>Giải vô địch quốc gia 2026 ở Quy Nhơn có tám đội, chia hai bảng. Đà Nẵng thắng Huế 3-1 ở chung kết tối 1/8. Đội tuyển Việt Nam thì đang ở đoạn khó: vòng chung kết châu Á 2026 thua cả ba trận. Môn này cần thêm người chơi, ngay ở bãi biển nhà mình.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Xe đạp chổng ngược</b>: ngã ngửa móc bóng qua đầu.' + C('xedap', 'Xem') + '</li><li><b>Hiệp phụ</b>: 3 phút.</li><li><b>Bóng nảy</b>: thứ không ai tin.' + C('nay', 'Xem') + '</li></ul>',
      '<ul><li><b>Scissor kick</b>: móc bóng ngang thân.</li><li><b>Flick</b>: hất bóng lên.' + C('hat', 'Xem') + '</li><li><b>Fixo, ala, pivô</b>: người sau, cánh, người trên.</li></ul>',
      '<ul><li><b>BSWW</b>: Beach Soccer Worldwide, tổ chức soạn luật từ 1992.</li><li><b>Kick-in</b>: đá biên thay ném biên.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'san-co', name: 'Dân sân cỏ', icon: '⚽', intro: 'Tôi dẫn bóng ba bước. Bóng ở lại, tôi đi.', order: ['nang', 'luat', 'cat', 'phat', 'doihinh', 'batdau', 'thuatngu'],
      notes: { nang: 'Quên dẫn bóng đi. Hất lên, đá luôn.', cat: 'Phổi tôi hỏi tôi đã làm gì nó.' } },
    { id: 'du-khach', name: 'Người đi biển', icon: '🏖️', intro: 'Tôi xuống để nằm. Có người thiếu một thủ môn.', order: ['batdau', 'luat', 'nang', 'phat', 'cat', 'doihinh', 'thuatngu'],
      notes: { batdau: 'Thoa kem chống nắng cả mu bàn chân. Tôi không thoa.', luat: 'Không việt vị. Cảm ơn trời.' } },
    { id: 'thu-mon', name: 'Thủ môn', icon: '🧤', intro: 'Không hàng rào. Chỉ có tôi, quả bóng, và một ụ cát trước mặt nó.', order: ['phat', 'doihinh', 'luat', 'nang', 'cat', 'batdau', 'thuatngu'],
      notes: { phat: 'Đứng yên tới giây cuối. Người sút cũng sợ như mình.', doihinh: 'Quả ném của tôi là đường chuyền hay nhất đội.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con ngã hai mươi lần, và chưa khóc lần nào.', order: ['batdau', 'cat', 'luat', 'nang', 'phat', 'doihinh', 'thuatngu'],
      notes: { batdau: 'Kiểm tra cát trước. Mảnh chai không báo trước.', cat: 'Hai mươi phút là đủ cho đứa tám tuổi.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi dùng cát để dạy một điều: quyết định trước khi bóng tới.', order: ['doihinh', 'nang', 'phat', 'cat', 'luat', 'batdau', 'thuatngu'],
      notes: { doihinh: 'Thay người theo cụm. Hai phút, không tiếc.', phat: 'Ai bị phạm lỗi thì người đó đá. Nên cả đội phải biết đá phạt.' } }
  ],
  close: { title: 'Lời kết: trở lại một phút cuối', verb: 'thử', t: [
    '<p>3-3. Giữa sân. Không ai chuyền an toàn cả.' + C('seychelles', '▸ Sút') + '</p>',
    '<p>Trên cỏ, cú ấy sẽ bị mắng. Trên cát, ai cũng hiểu: đợi bóng xuống đất mới là liều.</p>',
    '<p>Tôi thích một môn mà <b>ngã không đau</b> thì người ta dám làm điều đẹp. Có khi ngoài đời mình không thiếu can đảm. Mình chỉ thiếu một bãi cát.' + C('xedap', '▸ Ngã') + '</p>'
  ], challenge: [
    '<p>Bấm “Bóng nảy trên cát” ba lần. Có lần nào bóng đi giống lần trước không?</p>',
    '<p>Đứng trên cát, hất bóng lên đùi được mấy cái? Năm là giỏi.</p>',
    '<p>Tìm cho mình, hoặc cho con, một chỗ ngã không đau, để thử một điều vẫn sợ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Cát trưa hè có thể bỏng chân. Đặt mu bàn tay xuống năm giây, không chịu được thì đừng đá.</li><li>Dọn mảnh chai, vỏ ốc, lưỡi câu. Mang dép tới tận mép sân.</li><li>Uống nước mỗi lần thay người. Chóng mặt, thôi đổ mồ hôi: vào bóng râm, gọi giúp ngay.</li><li>Móc bóng ngã ngửa: tiếp đất bằng lưng trên, thu cằm, không chống tay thẳng. Và nhìn xem sau lưng có ai.</li></ul>',
  next: [
    ['Futsal', 'Ngược lại hoàn toàn: bóng luôn dưới đất.'],
    ['Bóng chuyền bãi biển', 'Cùng cát, cùng nắng, dùng tay.'],
    ['Một bãi cát', 'Tìm chỗ để ngã mà không sợ.']
  ]
};
window.GUIDE.deep = {
  phat: [
    ['Phép tính: thủ môn có bao nhiêu giây', '<div class="calc">đá phạt từ giữa sân: 18 m, bóng bay chừng 22 m/giây<br>18 ÷ 22 ≈ 0,82 giây<br>phản ứng 0,25 giây → còn 0,57 giây để đi nửa khung thành: 2,75 m</div><p>Tức là phải đổ người với tốc độ gần 5 mét mỗi giây, trên cát. Vì vậy cú sút từ giữa sân có lý. Tốc độ bóng là giả định cho người sút tốt.</p>']
  ],
  luat: [
    ['Số liệu: ba kiểu bóng đá', '<table class="mini"><tr><th></th><th>Cỏ</th><th>Trong nhà</th><th>Cát</th></tr><tr><td>Người</td><td>11</td><td>5</td><td>5</td></tr><tr><td>Thời gian</td><td>2 × 45</td><td>2 × 20</td><td>3 × 12</td></tr><tr><td>Khung thành (m)</td><td>7,32 × 2,44</td><td>3 × 2</td><td>5,5 × 2,2</td></tr><tr><td>Hàng rào</td><td>có</td><td>có</td><td>không</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Brazil, dĩ nhiên: <b>bảy lần</b> vô địch World Cup FIFA. Rồi Bồ Đào Nha, Nga, Belarus, Iran, Tahiti, Senegal, UAE.</p>',
    '<p>Ở Việt Nam có giải vô địch quốc gia hằng năm. Đội tuyển từng vô địch Đông Nam Á 2018.</p>',
    '<p>Mới xem thì chọn trận có Iran. Họ sút từ mọi nơi, và thủ môn của họ cũng vậy.</p>'
  ],
  events: [
    ['World Cup bóng đá bãi biển 2027', 'ngày chưa công bố; nước chủ nhà được chọn ngày 16/12/2026', 'El Salvador', 'FIFA+'],
    ['Giải vô địch quốc gia', 'kỳ 2026 là 23/7 – 1/8; lịch 2027 chưa thấy công bố', 'kỳ 2026 ở Quy Nhơn', 'đến tận bãi biển, vào tự do'],
    ['Xem lại chung kết 2025', 'Brazil 4-3 Belarus', 'Seychelles', 'FIFA+']
  ]
};
})();
