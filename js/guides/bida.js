/* Nội dung bài "Bida cho người mới: ba băng" – khung ở js/guide.js, minh họa ở stage-bida.js
   Viết 22/12/2026. Ankara 2023 theo Kozoom, Việt Nam News; lịch 2027 theo UMB; bàn, bi theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bida-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai người Việt, một bàn, một chức vô địch', t: [
    '<p>Ankara, Thổ Nhĩ Kỳ, 10/9/2023. Chung kết bida ba băng thế giới. Hai người cầm cơ đều đến từ Việt Nam. Bao Phương Vinh thắng Trần Quyết Chiến <b>50 – 34</b>.' + C('ankara', 'Xem trận ấy') + '</p>',
    '<p>Đầu năm 2022, Vinh chưa có tên trong ba nghìn người đứng đầu bảng xếp hạng. Hai mươi tháng sau, anh là nhà vô địch thế giới. Trước đó anh học kinh tế ở Úc và từ chối mấy lời mời làm việc để về đánh bida.' + C('ankara', 'Xem lại') + '</p>',
    '<p>Đó là chức vô địch thế giới đầu tiên của Việt Nam ở môn này. Trong 95 năm của giải, mới ba lần chung kết là hai người cùng nước. Vinh nói cách nghĩ toán học và hình học đã giúp anh. Bài này sẽ cho bạn thấy hình học ấy trông ra sao, bằng cách tự đánh một cú.' + C('truoc', 'Đánh thử') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: con đường vòng', t: [
    '<p>Hai trái bi nằm cách nhau một gang tay. Người mới đánh thẳng. Người giỏi cho bi chạy đi thăm ba bức tường rồi mới quay về.' + C('truoc', 'Ba băng rồi mới tới bi') + '</p>',
    '<p>Trong phòng chỉ có tiếng phấn xoay và tiếng bi. Cú đánh rời cơ rồi, không ai làm gì được nữa. Bạn đứng đó ba giây, cả người nghiêng theo trái bi như thể nghiêng thì nó sẽ rẽ.</p>',
    '<p>Bida là môn hiếm mà người ngồi chờ không phải là người nghỉ. Ngồi trên ghế, bạn nhìn đối thủ ghi điểm và không được làm gì cả. Học đánh mất một năm. Học <b>ngồi</b> mất lâu hơn.</p>'
  ] },
  blocks: {
    loai: { title: 'Bida nào là bida nào', t: [
      '<ul><li><b>Bida lỗ</b> (pool): sáu lỗ, đẩy bi vào lỗ. Dễ vui ngay buổi đầu.</li><li><b>Carom</b>: bàn không lỗ, ba bi. Bi của bạn phải chạm cả hai bi kia.</li><li><b>Snooker</b>: bàn to, lỗ nhỏ, 22 bi. Khó nhất với người mới.</li></ul>',
      '<p>Carom có nhiều kiểu. <b>Libre</b>: chạm hai bi là được điểm. <b>Một băng</b>: phải chạm một băng trước. <b>Ba băng</b>: phải chạm ba lần băng trước khi tới bi thứ hai.' + C('truoc', 'Ba băng') + ' Bài này nói về ba băng, môn Việt Nam đang ở nhóm mạnh nhất thế giới.</p>',
      '<p>Bida lỗ phạt sai số góc bằng miệng lỗ, ba băng phạt bằng quãng đường. Bi đi bảy, tám mét, chạm bốn lần, nên lệch một chút lúc đầu thành lệch cả gang tay lúc cuối.' + C('sau', 'Xem đường dài') + C('thieu', 'Lệch 1,5 độ') + '</p>'
    ] },
    luat: { title: 'Luật ba băng trong ba dòng', t: [
      '<ul><li>Ba bi: trắng, vàng, đỏ. Bạn đánh một bi, gọi là <b>bi chủ</b>.</li><li>Bi chủ phải chạm <b>cả hai bi kia</b>.</li><li>Trước khi chạm bi thứ hai, nó phải chạm băng <b>ít nhất ba lần</b>.' + C('sau', 'Xem') + '</li></ul><p>Được thì một điểm và đánh tiếp. Hụt thì ngồi xuống.</p>',
      '<p>Băng có thể nằm trước hay sau bi thứ nhất, miễn đủ ba lần.' + C('truoc', 'Ba băng trước') + C('sau', 'Bi trước, băng sau') + ' Chạm đi chạm lại một băng cũng tính. Thiếu một lần là không điểm, dù có chạm cả hai bi.' + C('thieu', 'Thiếu băng') + '</p>',
      '<p>Các trận lớn đánh tới 50 điểm. Một <b>lượt cơ</b> là một lần đứng dậy cho tới khi hụt. Lấy điểm chia lượt cơ ra <b>trung bình</b>: khoảng 1 là trình độ quốc gia, từ 1,5 trở lên là tầm thế giới. Ở Ankara, Vinh hết 33 lượt cho 50 điểm, tức khoảng 1,5.' + C('ankara', 'Xem điểm') + '</p>'
    ] },
    dung: { title: 'Đứng, cầm cơ, và một cây cầu bằng tay', t: [
      '<ul><li>Đứng sao cho cằm ở ngay trên cây cơ.</li><li>Tay trước làm <b>cầu</b>: đặt chắc xuống bàn, cơ trượt qua ngón cái và ngón trỏ.</li><li>Tay sau cầm lỏng như cầm một con chim.</li><li>Đẩy cơ <b>đi qua</b> bi, đừng chọc rồi giật lại.</li></ul>',
      '<p>Cẳng tay sau vuông góc với cơ lúc đầu cơ chạm bi. Khuỷu tay đứng yên, chỉ cẳng tay đung đưa như quả lắc. Ngắm ba nhịp chậm, nhịp thứ tư mới đánh. Xoa phấn trước <b>mỗi</b> cú, vì đầu cơ không phấn sẽ trượt.</p>',
      '<p>Đánh vào giữa bi thì nó lăn thẳng. Lệch trái hay phải thì có <b>xoáy ngang</b>, bi ra khỏi băng với góc khác. Cao thì bi đi theo, thấp thì bi lùi. Người mới hãy đánh giữa bi trong một tháng. Xoáy là gia vị, đừng nêm khi chưa nấu chín. Hình trong bài cố ý không có xoáy.' + C('thieu', 'Xem') + '</p>'
    ] },
    goc: { title: 'Nhìn ra đường đi', t: [
      '<p>Bi chạm băng thì bật ra gần giống ánh sáng gặp gương: vào góc nào ra góc ấy.' + C('truoc', 'Xem các góc') + '</p><p>Hãy bấm thẳng lên bàn trong hình để tự chọn hướng.</p>',
      '<p>Dọc theo thành bàn có các chấm, gọi là <b>kim cương</b>. Chúng chia bàn thành ô đều nhau. Người chơi đếm chấm để biết bi sẽ tới đâu, thay vì đoán.</p><p>Thử xê dịch một độ rồi đánh lại, xem đường cuối lệch bao nhiêu.' + C('lechtrai', 'Lệch trái') + C('danh', 'Đánh') + '</p>',
      '<p>Chọn cú nào khi có hai cách? Chọn cú có <b>đích to</b>. Bi thứ hai nằm sát góc là đích to, vì bi chủ tới từ băng bên này hay bên kia đều trúng. Bi thứ hai nằm giữa bàn là đích nhỏ. Người giỏi đếm đường sai mà vẫn trúng trước khi đếm đường đúng.' + C('sau', 'Xem lại') + '</p>'
    ] },
    tap: { title: 'Buổi tập một giờ', t: [
      '<ol><li>10 phút: đánh bi chủ thẳng tới băng xa, cho nó <b>quay về đúng đầu cơ</b>.</li><li>20 phút: libre, chỉ cần chạm hai bi.</li><li>20 phút: một băng.</li><li>10 phút: ba băng, cho vui.</li></ol>',
      '<p>Bài đầu tiên nghe chán mà quyết định tất cả. Bi quay về lệch trái nghĩa là bạn đánh lệch tâm mà không biết. Mười lần về đúng tám thì cơ của bạn đã thẳng.</p>',
      '<p>Khi hụt, đừng xếp lại bi ngay. Nói thành tiếng: “mạnh quá”, “dày quá”, “thiếu băng”. Cú hụt có tên thì lần sau sửa được. Rồi xếp đúng thế ấy và đánh lại ba lần.' + C('thieu', 'Một cú hụt') + '</p>'
    ] },
    quan: { title: 'Vào quán bida cho đúng phép', t: [
      '<ul><li>Không đi ngang tầm mắt người đang ngắm.</li><li>Không đặt ly nước lên thành bàn.</li><li>Không ngồi lên bàn. Mặt bàn là đá, vải là thứ đắt tiền.</li><li>Đối thủ đánh hay thì gõ nhẹ cơ hoặc khen một tiếng.</li></ul>',
      '<p>Bida từng bị coi là chốn ăn chơi. Quán bây giờ sáng đèn, nhiều nơi cấm hút thuốc, có lớp cho trẻ. Vẫn nên chọn quán không khói và nói “không” với chuyện độ tiền. Tiền vào bàn thì vui ra khỏi cửa.</p>',
      '<p>Bàn carom thi đấu được <b>sưởi nóng</b>, thường cao hơn nhiệt độ phòng khoảng 5 độ, để vải khô và bi lăn đều. Trời nồm miền Bắc mà bàn không sưởi thì băng chết, bi ì. Hôm ấy đánh dở có khi thật sự là tại thời tiết.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bi chủ</b>: bi bạn đánh.</li><li><b>Băng</b>: thành bàn có cao su.</li><li><b>Cơ</b>: cây gậy.</li><li><b>Lượt cơ</b>: một lần đứng đánh tới khi hụt.</li></ul>',
      '<ul><li><b>Ba băng</b>: chạm băng ba lần trước bi thứ hai.' + C('sau', 'Xem') + '</li><li><b>Băng trước</b>: chạm băng rồi mới tới bi thứ nhất.' + C('truoc', 'Xem') + '</li><li><b>Dày, mỏng</b>: trúng nhiều hay ít mặt bi.</li></ul>',
      '<ul><li><b>Trung bình</b> (average): điểm chia lượt cơ.</li><li><b>Series</b>: số điểm liền trong một lượt.</li><li><b>Kim cương</b>: chấm mốc trên thành bàn.</li><li><b>UMB</b>: Liên đoàn carom thế giới.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người cầm cơ lần đầu', icon: '🎱', intro: 'Cú đầu tiên của tôi, bi đứng yên còn phấn thì bay.', order: ['dung', 'loai', 'luat', 'tap', 'goc', 'quan', 'thuatngu'],
      notes: { dung: 'Làm cây cầu tay cho chắc trước. Cơ rung là do cầu rung.', tap: 'Bi quay về đúng đầu cơ là niềm vui đầu tiên và bền nhất.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '📺', intro: 'Họ đi quanh bàn hai vòng, ngắm trần nhà, rồi đánh nhẹ hều.', order: ['luat', 'goc', 'loai', 'dung', 'quan', 'tap', 'thuatngu'],
      notes: { luat: 'Đếm băng thành tiếng cùng người bình luận. Vui hơn hẳn.', goc: 'Đoán đường trước khi họ đánh. Đoán trúng một trong năm là đã khá.' } },
    { id: 'toan', name: 'Người thích hình học', icon: '📐', intro: 'Góc tới bằng góc phản xạ. Rồi tôi gặp vải, xoáy và ma sát.', order: ['goc', 'luat', 'dung', 'loai', 'tap', 'quan', 'thuatngu'],
      notes: { goc: 'Trong hình, bi mất chừng 14% tốc độ vuông góc mỗi lần chạm băng, nên góc ra luôn bẹt hơn góc vào.', dung: 'Xoáy ngang là số hạng bạn bỏ qua ở bậc một và trả giá ở băng thứ ba.' } },
    { id: 'bida-lo', name: 'Người quen bida lỗ', icon: '🕳️', intro: 'Tôi tìm lỗ suốt mười phút. Bàn này không có lỗ.', order: ['loai', 'luat', 'goc', 'dung', 'tap', 'quan', 'thuatngu'],
      notes: { loai: 'Bỏ thói quen nhìn bi mục tiêu. Ở đây bi chủ mới là nhân vật chính.', goc: 'Đường ba băng chính là cú thoát snooker, làm đi làm lại.' } },
    { id: 'gia-dinh', name: 'Người nhà của dân bida', icon: '🏠', intro: 'Anh ấy bảo đánh một ván rồi về. Tôi học để biết một ván là bao lâu.', order: ['quan', 'loai', 'luat', 'dung', 'goc', 'tap', 'thuatngu'],
      notes: { quan: 'Quán sạch khói, không độ tiền: hai điều kiện đáng đem ra thương lượng.', luat: 'Một trận 50 điểm của dân chuyên thường quanh một đến hai giờ. Của anh ấy thì chưa rõ.' } }
  ],
  close: { title: 'Lời kết: trở lại Ankara', verb: 'chơi', t: [
    '<p>Xem lại đường điểm. Khi tỷ số sát nhất, Vinh đánh một lượt <b>tám điểm</b>.' + C('ankara', '▸ 50 – 34') + '</p>',
    '<p>Cú cuối vào, anh chỉ cười và bắt tay đàn anh. Không ai hét. Ba năm sau, ở giải 2026, anh lại vào chung kết và thua Eddy Merckx của Bỉ. Trong môn này, ngồi xuống ghế là chuyện của mọi người.</p>',
    '<p>Trái bi không biết bạn hạng mấy. Nó chỉ biết góc và lực. Đánh một cú nữa nhé, lần này đoán trước nó sẽ dừng ở đâu.' + C('truoc', '▸ Ba băng') + '</p>'
  ], challenge: [
    '<p>Trên hình, bấm lên bàn để chọn hướng rồi Đánh. Bạn cần mấy lần để ghi một điểm?</p>',
    '<p>Từ cú “Bi trước, băng sau”, lệch trái và phải từng chút. Cửa trúng rộng bao nhiêu độ?</p>',
    '<p>Ngoài đời: đánh bi thẳng tới băng xa mười lần. Bao nhiêu lần nó quay về chạm đầu cơ? Ghi lại, tháng sau so.</p>'
  ] },
  warn: '<p><b>Giữ mình ở quán bida</b></p><ul><li>Đứng cúi lâu dễ mỏi lưng và cổ. Cứ 30 phút đứng thẳng, xoay vai, đi vài vòng.</li><li>Chọn quán không khói thuốc. Khói của người khác cũng là khói.</li><li>Đánh ăn tiền là đánh bạc, vừa phạm luật vừa hỏng tình bạn.</li><li>Trẻ em chơi có người lớn đi cùng, và về đúng giờ.</li></ul>',
  next: [
    ['Hệ kim cương từng bước', 'Ba phép trừ để tới đúng góc.'],
    ['Bida lỗ 9 bi', 'Luật, cú phá, và nghệ thuật núp bi.'],
    ['Snooker', 'Vì sao 147 là con số ai cũng mơ.']
  ]
};
window.GUIDE.deep = {
  goc: [
    ['Cơ chế: phép trừ trên thành bàn', '<div class="calc">hệ “góc 5”: điểm xuất phát − điểm tới ở băng ba = điểm nhắm ở băng một<br>ví dụ: xuất phát 5, muốn tới 2 → nhắm 3</div><p>Công thức này dành cho bi có <b>xoáy thuận</b>, và mỗi bàn lệch một chút. Người chơi giỏi đánh thử vài cú đầu để biết bàn hôm nay “dài” hay “ngắn”. Hình trong bài không có xoáy nên không theo đúng hệ này.</p>'],
    ['Số liệu: bàn và bi', '<table class="mini"><tr><td>Mặt bàn, tính trong lòng băng</td><td>2,84 × 1,42 m</td></tr><tr><td>Đường kính bi</td><td>61 – 61,5 mm</td></tr><tr><td>Nặng</td><td>205 – 220 g</td></tr><tr><td>Mặt đá</td><td>có sưởi điện khi thi quốc tế</td></tr></table>']
  ],
  luat: [
    ['Số liệu: con số để nể', '<table class="mini"><tr><td>Trung bình 1,0</td><td>trình độ quốc gia</td></tr><tr><td>Trung bình 1,5 trở lên</td><td>tầm thế giới</td></tr><tr><td>Series dài nhất ở một trận Cúp thế giới</td><td>26 điểm, Torbjörn Blomdahl</td></tr><tr><td>Trận 50 điểm nhanh nhất ở giải câu lạc bộ</td><td>6 lượt cơ, Eddy Merckx, 2011</td></tr></table>'],
    ['Tranh luận: bida có phải thể thao', '<p class="debate"><b>Phía không:</b> không thở dốc, có thể vừa chơi vừa uống nước. <b>Phía có:</b> liên đoàn quốc tế, tập sáu tiếng một ngày, và độ chính xác dưới áp lực. SEA Games có bida, Olympic thì chưa. Đứng cúi hai tiếng rồi hãy cãi tiếp.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ba băng mạnh ở <b>Bỉ, Hà Lan, Thổ Nhĩ Kỳ, Hàn Quốc</b> và <b>Việt Nam</b>. TP.HCM có chặng Cúp thế giới hằng năm.</p>',
    '<p>Tháng 3/2026, đội Việt Nam thắng chủ nhà Đức để vô địch thế giới đồng đội. Giải cá nhân 2026 ở Blois, Pháp: Eddy Merckx vô địch, Bao Phương Vinh á quân. Người Pháp mang carom sang Việt Nam từ thời thuộc địa, quán có ở khắp thành phố, và lớp trẻ có đàn anh để đuổi theo.</p>',
    '<p>Hàn Quốc có cả giải nhà nghề riêng, trả tiền cao, nên nhiều tay cơ giỏi rời hệ thống UMB sang đó. Khán giả vì thế phải xem hai nơi. Lịch dưới là của UMB, có thể đổi cho tới khi thư mời chính thức được gửi.</p>'
  ],
  events: [
    ['Vô địch thế giới đồng đội', '18 – 21/2/2027', 'Viersen, Đức', 'trang và kênh trực tuyến UMB công bố'],
    ['Cúp thế giới chặng TP.HCM', '17 – 23/5/2027', 'TP.HCM', 'mua vé tới xem, rất gần bàn'],
    ['SEA Games 34, snooker và bida', '18 – 29/9/2027', 'Penang, Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch thế giới cá nhân', '20 – 24/10/2027', 'Ankara, Thổ Nhĩ Kỳ', 'trang và kênh trực tuyến UMB công bố']
  ]
};
})();
