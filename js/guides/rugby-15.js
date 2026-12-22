/* Nội dung bài "Rugby 15 cho người mới" – khung ở js/guide.js, minh họa ở stage-rugby-15.js
   Viết 22/12/2026. Chung kết World Cup nữ 2025 theo Sky Sports; World Cup 2027 theo World Rugby, Wikipedia; luật ôm thấp theo World Rugby (2026). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'rugby-15-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: tám mươi mốt nghìn người, và một khe hở', t: [
    '<p>Twickenham, London, 27/9/2025. Chung kết World Cup <b>rugby nữ</b>, Anh gặp Canada. 81.885 người trên khán đài, đông nhất từ trước tới nay cho một trận rugby nữ.</p><p>Phút thứ 5, Canada dẫn trước. Phút thứ 8, Ellie Kildunne nhận bóng giữa một rừng người.' + C('kildunne', 'Xem') + '</p>',
    '<p>Chị bước sang một bên, một nhịp, và <b>chạy xuyên qua</b>. Anh thắng 33-13. Trước đó họ đã thua hai trận chung kết liên tiếp, 2017 và 2022.</p>',
    '<p>Khe hở ấy không tự có. Tám người nặng cân đã húc, đẩy, ngã xuống rồi đứng lên suốt mấy phút để hàng thủ phải dồn vào giữa. Bóng bầu dục mười lăm người là câu chuyện về <b>những người làm ra khe hở cho người khác chạy qua</b>.' + C('ruck', 'Người dọn đường') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ai cũng có chỗ', t: [
    '<p>Người cao hai mét. Người một mét sáu lăm. Người trăm hai chục ký. Người chạy nhanh như gió. <b>Môn này cần tất cả.</b></p>',
    '<p>Tám người phía trước giành bóng. Bảy người phía sau dùng bóng. Không ai làm được việc của người kia.' + C('scrum', 'Tám và bảy') + '</p>',
    '<p>Hết trận, hai đội đứng thành hai hàng vỗ tay cho nhau đi qua. Người vừa húc nhau tám mươi phút gọi trọng tài là <b>“thưa ngài”</b>. Đẹp nhất, với tôi, là lúc đó.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ul><li>Mỗi đội <b>15 người</b>. Hai hiệp, mỗi hiệp 40 phút.</li><li>Tay chỉ được chuyền <b>ngang hoặc lùi</b>. Chân thì đá tới thoải mái.</li><li>Chỉ được ôm vật người <b>đang cầm bóng</b>.</li></ul>',
      '<p>Làm rơi bóng về phía trước là lỗi, đối phương được đẩy <b>scrum</b>. Bóng ra biên thì <b>lineout</b>.' + C('scrum', 'Scrum') + C('lineout', 'Lineout') + '</p>',
      '<p>Bị vật ngã thì phải <b>nhả bóng ngay</b>. Đó là câu luật sinh ra cả trận đấu: cứ vài giây lại có một cuộc giành bóng mới dưới đất, và ai tới trước, đứng vững hơn thì được.' + C('ruck', 'Ruck') + '</p>'
    ] },
    diem: { title: 'Điểm: 5, 2, 3, 3', t: [
      '<ul><li><b>Try</b>, đặt bóng xuống sau vạch: 5 điểm.</li><li><b>Đá thêm</b> sau try: 2.</li><li><b>Đá phạt</b>: 3.</li><li><b>Đá rơi</b> giữa trận: 3.</li></ul>',
      '<p>Được phạt gần khung, đội trưởng phải chọn: lấy chắc 3 điểm, hay đá ra biên rồi đánh try?' + C('chon', 'Bạn chọn') + '</p>',
      '<p>Nhìn đồng hồ và tỉ số thì đoán được. Kém 2 điểm, còn ba phút: ba điểm. Kém 6: phải đánh. Kém 4, còn năm phút, mưa: lúc đó mới là rugby.</p>'
    ] },
    scrum: { title: 'Scrum: tám người thành một', t: [
      '<p>Tám người mỗi bên khoác vai, cúi xuống, khóa vào nhau và <b>đẩy</b>. Bóng lăn vào giữa.' + C('scrum', 'Xem') + '</p>',
      '<p>Ba người hàng đầu, hai người khóa hàng hai, ba người hàng sau. Người gầy đứng đây là gãy. Lưng phải <b>phẳng</b>, đẩy bằng chân.</p>',
      '<p>Trọng tài hô ba nhịp để hai bên vào khớp êm. Scrum đỉnh cao tạo lực chừng hơn một tấn mỗi bên. Trẻ em và phong trào có luật riêng, không được đẩy xa. Đừng bao giờ thử với bạn bè trên bãi cỏ.</p>'
    ] },
    lineout: { title: 'Lineout: nhấc nhau lên trời', t: [
      '<p>Hai hàng người đứng song song. Người ném đưa bóng vào giữa. Mỗi bên <b>nhấc bổng</b> một người lên bắt.' + C('lineout', 'Xem') + '</p>',
      '<p>Trước khi ném có người hô một mật mã, kiểu “bảy, hai, xanh”. Chỉ đội mình biết ai sẽ nhảy.</p>',
      '<p>Bắt được sát vạch đối phương thì cả đội quấn vào thành <b>maul</b>, một khối người đẩy bóng đi. Khối ấy đi chậm như xe lu, và rất khó cản đúng luật.' + C('maul', 'Maul') + '</p>'
    ] },
    omthap: { title: 'Ôm vật: thấp, và khóa tay', t: [
      '<p>Vai chạm <b>đùi hoặc hông</b>, hai tay khóa chặt, đầu nằm phía ngoài.' + C('om', 'Vùng được ôm') + '</p>',
      '<p>Chạm đầu, chạm cổ là lỗi nặng, có thể bị đuổi. Từ 1/7/2026, rugby phong trào trên thế giới hạ mức cho phép xuống <b>chấn thủy hoặc thắt lưng</b>, tùy liên đoàn từng nước.</p>',
      '<p>Quy định ấy dựa trên hai năm thử ở mười nước, hơn 150.000 pha ôm vật được xem lại. Người bị ôm thấp ít bị chấn động não, và người ôm cũng vậy. Môn này từng bị chê là chậm thay đổi. Lần này nó đổi thật.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Bắt đầu bằng <b>touch rugby</b>, chạm là dừng. Không ôm vật.</li><li>Hanoi Dragons, Saigon Geckos, đội ở Đà Nẵng nhận người mới, nam lẫn nữ.</li><li>Giày đinh, bọc răng. Thế là đủ.</li></ul>',
      '<p>Ở ta chủ yếu chơi 7 và 10 người, vì khó gom đủ ba mươi người một buổi.</p>',
      '<p>Tháng 9/2025, Cục Thể dục thể thao đã bàn với liên đoàn Đông Nam Á về việc đưa rugby vào trường học và xây lộ trình phát triển. Ai vào lúc này là vào <b>từ đầu</b>.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Try</b>: đặt bóng xuống sau vạch.</li><li><b>Scrum</b>: khối đẩy.' + C('scrum', 'Xem') + '</li><li><b>Ruck</b>: giành bóng dưới đất.' + C('ruck', 'Xem') + '</li></ul>',
      '<ul><li><b>Maul</b>: khối người đứng, bóng trên tay.' + C('maul', 'Xem') + '</li><li><b>Knock-on</b>: làm rơi bóng về trước.</li><li><b>Fly-half</b>: số 10, người cầm nhịp.</li></ul>',
      '<ul><li><b>Prop, hooker</b>: hàng đầu, số 1, 3 và 2.</li><li><b>Turnover</b>: cướp được bóng.</li><li><b>TMO</b>: trọng tài xem băng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới xem', icon: '👀', intro: 'Một đống người nằm lên nhau. Tôi hỏi: bóng đâu? Bạn tôi nói: đúng câu hỏi rồi đấy.', order: ['luat', 'diem', 'scrum', 'lineout', 'omthap', 'batdau', 'thuatngu'],
      notes: { luat: 'Bị ngã là phải nhả bóng. Hiểu câu này là hiểu tám mươi phần trăm.', diem: 'Try 5 điểm, và phải đặt xuống thật.' } },
    { id: 'nang-can', name: 'Người nặng cân', icon: '🐘', intro: 'Mười hai năm đi học tôi đứng làm khung thành. Ở đây người ta xin tôi đứng số ba.', order: ['scrum', 'batdau', 'omthap', 'luat', 'diem', 'lineout', 'thuatngu'],
      notes: { scrum: 'Lưng phẳng, đẩy bằng chân. Lần đầu tiên cơ thể tôi là đáp án.', batdau: 'Không ai bảo tôi giảm cân trước đã.' } },
    { id: 'phu-nu', name: 'Người nữ muốn thử', icon: '💪', intro: 'Tám mươi mốt nghìn người xem họ. Tôi mua đôi giày đinh.', order: ['batdau', 'omthap', 'luat', 'scrum', 'diem', 'lineout', 'thuatngu'],
      notes: { batdau: 'Hanoi Dragons và Saigon Geckos đều có đội nữ dự Hanoi 10s 2025.', omthap: 'Buổi đầu tôi học ngã. Buổi hai tôi thôi sợ.' } },
    { id: 'quan-ly', name: 'Trưởng nhóm', icon: '📋', intro: 'Tám người giành bóng, bảy người dùng bóng. Công ty tôi toàn người muốn dùng bóng.', order: ['scrum', 'diem', 'lineout', 'luat', 'omthap', 'batdau', 'thuatngu'],
      notes: { scrum: 'Ai làm phần việc không lên hình? Tôi gọi tên họ trước.', diem: 'Ba điểm chắc hay năm điểm có thể. Thứ Hai nào cũng câu này.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Tôi sợ. Rồi tôi thấy con gọi trọng tài là “thưa cô”.', order: ['omthap', 'batdau', 'luat', 'diem', 'scrum', 'lineout', 'thuatngu'],
      notes: { omthap: 'Hỏi câu lạc bộ: con bị choáng thì ai quyết định cho nghỉ? Phải có câu trả lời ngay.', batdau: 'Touch rugby tới mười hai, mười ba tuổi. Không vội.' } }
  ],
  close: { title: 'Lời kết: trở lại khe hở', verb: 'dọn đường', t: [
    '<p>Kildunne chạy qua. Cả sân đứng dậy.' + C('kildunne', '▸ Xem lại') + '</p>',
    '<p>Máy quay đi theo chị. Tua lại, nhìn phía sau: có mấy người đang lồm cồm bò dậy, phủi cỏ, và cười. Họ biết khe hở ấy ở đâu ra.</p>',
    '<p>Trong bất cứ việc gì đáng kể, cũng có người chạy qua và có người <b>nằm lại dưới đất để mở đường</b>. Hôm nay thử đi tìm người thứ hai, và nói cảm ơn.' + C('ruck', '▸ Người dọn đường') + '</p>'
  ], challenge: [
    '<p>Bấm “Bạn chọn” và đoán trước khi hình trả lời. Kém 6 điểm, bạn đá hay đánh?</p>',
    '<p>Xem năm phút một trận bất kỳ. Chỉ đếm: từ lúc có người ngã tới lúc bóng ra, mấy giây?</p>',
    '<p>Nghĩ tới một việc lớn bạn từng làm được. Ai đã đẩy scrum cho bạn? Nhắn cho họ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự tập scrum hay ôm vật khi chưa có người dạy. Cổ là chỗ không sửa được.</li><li>Nghi chấn động não thì ra sân ngay, không quay lại hôm đó, và đi khám.</li><li>Bọc răng vừa khít. Tháo nhẫn, khuyên tai, đồng hồ.</li><li>Ôm vật: đầu ở phía ngoài người ta, mắt mở, không cúi mặt.</li></ul>',
  next: [
    ['Rugby 7', 'Cùng cái sân, nửa số người, một phần sáu thời gian.'],
    ['Bóng bầu dục Mỹ', 'Người em họ được ném bóng tới trước.'],
    ['Cảm ơn người dọn đường', 'Hôm nay, trước năm giờ chiều.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Phép tính: ba điểm chắc hay bảy điểm mơ', '<div class="calc">đá phạt trước khung, trúng chừng 85%: 0,85 × 3 ≈ 2,6 điểm<br>đá ra biên, lineout, đánh try: thành công chừng 35%, có try thì trung bình 5 + 0,75 × 2 = 6,5<br>0,35 × 6,5 ≈ 2,3 điểm</div><p>Gần bằng nhau. Nên quyết định thật nằm ở tỉ số, đồng hồ, và mắt của mấy người hàng đầu: họ còn đẩy nổi không? Các tỉ lệ là giả định để minh họa.</p>']
  ],
  omthap: [
    ['Số liệu: mười lăm con số trên áo', '<table class="mini"><tr><td>1, 2, 3</td><td>hàng đầu: đẩy scrum</td></tr><tr><td>4, 5</td><td>khóa: cao nhất, bắt lineout</td></tr><tr><td>6, 7, 8</td><td>hàng sau: ôm vật, cướp bóng</td></tr><tr><td>9, 10</td><td>đưa bóng ra, cầm nhịp</td></tr><tr><td>12, 13</td><td>trung tâm: húc và chuyền</td></tr><tr><td>11, 14, 15</td><td>cánh và hậu vệ cuối: chạy</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>New Zealand, Nam Phi, Pháp, Anh, Ireland, Wales, Scotland, Úc, Argentina, Nhật, Fiji. World Cup nam 2027 lần đầu có <b>24 đội</b>.</p>',
    '<p>Hồng Kông lần đầu dự World Cup, cùng bảng New Zealand và chủ nhà Úc. Với châu Á, đó là chuyện lớn.</p>',
    '<p>Mới xem thì chọn trận Fiji hoặc Nhật. Họ chuyền nhiều, ít đẩy, dễ yêu ngay. Sáu quốc gia châu Âu thì để tháng thứ hai, khi bạn đã biết nhìn scrum.</p>'
  ],
  events: [
    ['World Cup nam 2027', '1/10 – 13/11/2027', 'Úc; khai mạc ở Perth, chung kết ở Sydney', 'trận tối ở Úc là buổi chiều ở Việt Nam'],
    ['Six Nations', 'tháng 2 – 3 hằng năm', 'châu Âu', 'đêm thứ Bảy, Chủ nhật giờ Việt Nam'],
    ['Hanoi 10s', 'kỳ 2025 là 22/3; kỳ sau xem trang ban tổ chức', 'Hà Nội', 'trang Đại Việt Rugby']
  ]
};
})();
