/* Nội dung bài "Câu cá thể thao cho người mới" – khung ở js/guide.js, minh họa ở stage-cau-ca.js
   Viết 22/12/2026. Giải vô địch quốc gia 2025 theo Cục Thể dục thể thao Việt Nam, Nhân Dân; thả cá theo hướng dẫn của tỉnh Ontario, Canada. Nhịp câu là phép tính ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'cau-ca-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: năm mươi ba cân cá', t: [
    '<p>Hoa Động, Hải Phòng, cuối tháng 11/2025. Một trăm người ngồi cách đều nhau quanh hồ. Một cần tre hiện đại dài <b>3,6 mét</b>, một sợi dây, một cái phao bé bằng que tăm.</p><p>Sau bốn hiệp, anh Tô Tiến Dũng cân được <b>53 kg cá</b>.' + C('dithi', 'Xem') + '</p>',
    '<p>Ai bảo câu cá là ngồi không? Bốn hiệp, mỗi hiệp bảy mươi phút. Tính ra, cứ mỗi phút anh kéo lên gần <b>hai lạng</b>.</p>',
    '<p>Giải này đáng lẽ ở Đà Nẵng, bão lũ nên dời ra Hải Phòng. Người đi câu nào cũng hiểu chuyện ấy: chuẩn bị ba tuần, rồi trời quyết định. Cái tài là hôm trời cho thì mình đã sẵn sàng.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cái phao nhúc nhích', t: [
    '<p>Mặt nước phẳng. Cái phao đứng im. Bạn cũng im. Rồi nó <b>nhấp một cái</b>.' + C('nhapnhe', 'Xem') + '</p>',
    '<p>Trong nửa giây ấy, bạn quên tiền nhà, quên tin nhắn, quên cả cái lưng đau. Người ta trả nhiều tiền cho những lớp học dạy điều này.</p>',
    '<p>Phía dưới có một con vật đang phân vân. Phía trên cũng thế. Một sợi dây nối hai sự phân vân lại với nhau. Tôi nghĩ người đi câu không nghiện cá, họ nghiện <b>chữ “sắp”</b>.</p>'
  ] },
  blocks: {
    lagi: { title: 'Câu thể thao khác câu chơi', t: [
      '<p>Câu chơi: được con nào hay con ấy. Câu thể thao: <b>cùng cần, cùng giờ, cùng hồ</b>, rồi đem cân.' + C('dithi', 'Xem') + '</p>',
      '<p>Kiểu phổ biến ở giải Việt Nam là <b>câu tay</b>: cần dài không máy quay, phao nhạy, mồi bột vê bằng tay.</p>',
      '<p>Còn nhiều nhánh khác: câu lure (mồi giả) săn cá lóc, cá chẽm; câu biển; câu ruồi giả ở suối. Mỗi nhánh có một kho đồ nghề riêng, và một kiểu lý do riêng để giải thích với gia đình.</p>'
    ] },
    donghe: { title: 'Đồ nghề', t: [
      '<ul><li>Cần tay 3,6 mét.</li><li>Dây, <b>phao</b>, chì, lưỡi nhỏ.</li><li>Vợt, mồi, mũ, chai nước.</li></ul>',
      '<p>Phao mảnh thì nhạy, nhưng khó nhìn. Lưỡi nhỏ thì cá dễ nuốt, nhưng cá to dễ sổng. Mới câu, chọn phao vừa, lưỡi vừa <b>đầu mẩu bánh mì</b>.</p>',
      '<p>Chỉnh chì là việc quan trọng nhất và chán nhất: bớt dần chì cho tới khi phao chỉ ló vài vạch. Phao nổi nhiều quá thì cá phải kéo nặng, nó nhả. Mỗi gam thừa là một con cá không bao giờ bạn biết là đã có.</p>'
    ] },
    doday: { title: 'Mồi nằm ở đâu', t: [
      '<p>Cá diếc, cá chép ăn <b>sát đáy</b>. Đo đáy trước: thả dây có chì, chỉnh phao tới khi mồi vừa chạm bùn.' + C('chamday', 'Xem') + '</p>',
      '<p>Mồi lơ lửng thì hợp cá mè, cá ăn nổi.' + C('laulung', 'Xem') + '</p>',
      '<p>Mồi bột tan dần, tạo một đám mây có mùi. Thả đúng <b>một chỗ</b>, đều tay, để đám mây ấy dày lên. Người mới hay đổi chỗ liên tục. Cá đang bơi tới thì mình vừa dọn đi. Nghe quen không?</p>'
    ] },
    phao: { title: 'Đọc phao', t: [
      '<p>Phao <b>rung nhẹ</b>: cá rỉa, chờ.' + C('nhapnhe', 'Xem') + ' Phao <b>thụt mạnh</b>: giật.' + C('chimhan', 'Xem') + '</p>',
      '<p>Phao <b>nổi trồi lên</b>: cá ngậm mồi ngẩng đầu, cũng giật.' + C('troilen', 'Xem') + '</p>',
      '<p>Giật là <b>nhấc cổ tay</b>, chừng một gang. Giật cả cánh tay thì lưỡi xé miệng cá, hoặc cá bay lên cây. Tôi từng thấy cả hai. Đừng tin mọi cái nhúc nhích: gió cũng nhấp phao, và gió thì không nấu canh được.</p>'
    ] },
    lencha: { title: 'Dìu cá và thả cá', t: [
      '<p>Cá cắn rồi: giữ cần <b>cong</b>, dây căng, dìu vòng vòng tới khi cá mệt, đưa vợt xuống nước.' + C('diuca', 'Xem') + '</p>',
      '<p>Muốn thả lại thì <b>ướt tay</b> trước khi cầm, gỡ lưỡi ngay dưới nước, đừng đặt cá lên cỏ khô.' + C('thaca', 'Xem') + '</p>',
      '<p>Dùng lưỡi không ngạnh thì gỡ nhanh hơn nhiều. Chuẩn bị máy ảnh trước khi nhấc cá lên. Ngày nắng gắt, nước ấm, cá đuối sức rất nhanh: hôm ấy câu ít thôi, hoặc câu để ăn, đừng câu rồi thả cho có.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Ra hồ câu dịch vụ, <b>thuê cần</b>.</li><li>Đi sáng sớm hoặc chiều muộn.</li><li>Nhìn lên: <b>không có dây điện</b>.' + C('dodien', 'Xem') + '</li></ul>',
      '<p>Cần câu làm bằng sợi các bon, <b>dẫn điện</b>. Đây là điều quan trọng nhất cả bài.</p>',
      '<p>Ngồi cạnh một người câu giỏi, đừng hỏi gì trong nửa tiếng đầu, rồi mời một cốc trà. Câu chuyện về mồi sẽ tự tới. Nhớ xin phép ở sông hồ có chủ, tránh khu cấm và mùa cá đẻ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Phao</b>: cái que nổi báo cá cắn.</li><li><b>Thính</b>: bột có mùi rải để gọi cá.</li><li><b>Ngạnh</b>: gai ngược ở lưỡi câu.</li></ul>',
      '<ul><li><b>Câu tay, câu đài</b>: cần không máy, phao nhạy.</li><li><b>Lure</b>: mồi giả.</li><li><b>Sổng</b>: cá thoát.</li></ul>',
      '<ul><li><b>Đo đáy</b>: tìm độ sâu trước khi câu.' + C('chamday', 'Xem') + '</li><li><b>Hiệp</b>: 70 phút ở giải cá nhân, 90 phút ở giải đồng đội.</li><li><b>Thả cá</b>: câu lên rồi trả về nước.' + C('thaca', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Ba tiếng, tôi câu được một chiếc dép. Cỡ 42.', order: ['lagi', 'donghe', 'phao', 'batdau', 'doday', 'lencha', 'thuatngu'],
      notes: { phao: 'Tôi giật mười hai lần. Mười một lần là gió.', batdau: 'Hồ dịch vụ có cá thật. Đó là điểm mạnh của nó.' } },
    { id: 'phu-huynh', name: 'Bố với con', icon: '👨‍👦', intro: 'Con tôi ngồi yên được bốn mươi phút. Bác sĩ, thầy cô, mời ra xem.', order: ['batdau', 'phao', 'lencha', 'donghe', 'doday', 'lagi', 'thuatngu'],
      notes: { batdau: 'Áo phao cho con. Nước lặng cũng là nước.', lencha: 'Cho con là người thả cá. Nó nhớ mãi.' } },
    { id: 'can-thu', name: 'Cần thủ đi giải', icon: '🏆', intro: 'Bảy mươi phút, tôi không uống ngụm nước nào. Không phải vì khát.', order: ['doday', 'phao', 'donghe', 'lencha', 'lagi', 'batdau', 'thuatngu'],
      notes: { doday: 'Mồi vào đúng một cái mũ. Hai trăm lần.', donghe: 'Ba phao, chỉnh sẵn. Gió đổi thì đổi phao.' } },
    { id: 'nguoi-nha', name: 'Người ở nhà', icon: '🏠', intro: 'Chồng tôi nói cá không cắn vì trăng. Tuần trước là vì mưa.', order: ['lagi', 'batdau', 'donghe', 'lencha', 'phao', 'doday', 'thuatngu'],
      notes: { lagi: 'Anh ấy về vui. Tôi thôi hỏi cá đâu.', donghe: 'Cái cần “mua giảm giá” thứ năm trong năm nay.' } },
    { id: 'nguoi-met', name: 'Người đang mệt', icon: '😮‍💨', intro: 'Tôi đi câu để không phải nói chuyện. Cá rất tôn trọng điều đó.', order: ['phao', 'doday', 'batdau', 'lencha', 'donghe', 'lagi', 'thuatngu'],
      notes: { phao: 'Nhìn một điểm. Thở. Hết bài tập.', batdau: 'Để điện thoại trong cốp xe. Cá không gọi đâu.' } }
  ],
  close: { title: 'Lời kết: trở lại bên hồ', verb: 'câu', t: [
    '<p>Một trăm người, một trăm cái phao, không ai nói gì.' + C('dithi', '▸ Vào hiệp') + '</p>',
    '<p>Người về nhất cân được 53 kg. Người về bét có lẽ cũng thu dọn đồ, rửa vợt, rồi nói câu mà mọi người đi câu trên đời đều nói: lần sau.</p>',
    '<p>Bạn không cần đi giải. Chỉ cần một buổi sáng, một cái phao, và cho phép mình không làm gì có ích trong hai tiếng.' + C('chamday', '▸ Thả mồi') + '</p>'
  ], challenge: [
    '<p>Bấm bốn kiểu phao. Đoán: giật hay chờ, trước khi đọc chữ.</p>',
    '<p>Đặt một ly nước trước mặt, nhìn nó năm phút, không cầm điện thoại.</p>',
    '<p>Rủ bố, hoặc ông, đi câu một buổi. Không cần nói gì nhiều.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Cần câu dẫn điện. Tuyệt đối không câu, không vung cần, không dựng cần dưới đường dây điện.</li><li>Có dông thì hạ cần, rời bờ nước ngay.</li><li>Trẻ em và người không biết bơi phải mặc áo phao.</li><li>Nhìn phía sau trước khi vung. Lưỡi cắm vào da thì để nhân viên y tế lấy.</li><li>Mang dây cước hỏng về, đừng bỏ lại bờ.</li></ul>',
  next: [
    ['Chèo kayak và SUP', 'Ra giữa hồ mà nhìn cá.'],
    ['Thả diều', 'Cũng một sợi dây, nhìn lên thay vì nhìn xuống.'],
    ['Cờ vây', 'Ngồi yên, trong nhà.']
  ]
};
window.GUIDE.deep = {
  lagi: [
    ['Phép tính: nhịp của nhà vô địch', '<div class="calc">4 hiệp × 70 phút = 280 phút<br>53 kg / 280 ≈ 0,19 kg mỗi phút<br>cá chừng 3 lạng → cứ hơn 1 phút rưỡi một con, suốt gần năm tiếng</div><p>Cỡ cá là giả định. Trong hơn một phút rưỡi ấy có: vê mồi, vung cần, chờ, giật, dìu, vợt, gỡ, làm lại.</p>'],
    ['Bảng cá nhân giải vô địch quốc gia 2025', '<table class="mini"><tr><td>1. Tô Tiến Dũng</td><td>53 kg</td><td>12 điểm</td></tr><tr><td>2. Phạm Hoàng Sa</td><td>39,745 kg</td><td>15 điểm</td></tr><tr><td>3. Hoàng Trung Thống</td><td>38,225 kg</td><td>19 điểm</td></tr></table><p>Điểm <b>ít hơn</b> là hơn. Vì thế phải đều cả bốn hiệp, một hiệp nhiều cá không cứu được ba hiệp ít.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khắp nơi có nước. Câu tay thi đấu mạnh ở <b>Trung Quốc, Đài Loan, Việt Nam</b>; châu Âu có câu phao, câu cá chép; Mỹ có câu cá vược bằng mồi giả.</p>',
    '<p>Giải vô địch quốc gia 2025 có một trăm người dự ở Hải Phòng; Sapham Fishing lấy cả ba huy chương đồng đội.</p>',
    '<p>Đi xem thì đứng <b>sau lưng</b> cần thủ vài mét, nói nhỏ, đừng đổ bóng xuống mặt nước. Nhìn tay trái của họ: vê mồi mà mắt không rời phao.</p>'
  ],
  events: [
    ['Giải câu cá thể thao vô địch quốc gia', 'kỳ 2025: 29–30/11; lịch 2027 chưa thấy công bố', 'luân phiên; 2025 ở Hải Phòng', 'trang của Cục Thể dục thể thao'],
    ['Giải mở của các hồ và câu lạc bộ', 'quanh năm', 'khắp nước', 'trang của hồ câu'],
    ['Bassmaster Classic', 'tháng 3 hằng năm', 'Mỹ', 'video của ban tổ chức']
  ]
};
})();
