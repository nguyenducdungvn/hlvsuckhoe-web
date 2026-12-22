/* Nội dung bài "Aerobic cho người mới" – khung ở js/guide.js, minh họa ở stage-aerobic.js
   Viết 22/12/2026. Vô địch thế giới 2022 theo Tuổi Trẻ News; luật theo Wikipedia và World Gymnastics; bục bước theo Wikipedia, luận văn Grier (2000); lịch sử theo VnExpress. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'aerobic-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chưa tới hai phần mười điểm', t: [
    '<p>Guimarães, Bồ Đào Nha, tháng 6/2022. Năm người Việt Nam bước ra giữa sàn mười mét vuông vức. Nhạc nổi lên. Chừng <b>chín mươi giây</b> sau, họ đứng im, thở.</p><p>Bảng điểm: 20,738. Hungary: 20,572. <b>Việt Nam vô địch thế giới.</b>' + C('guimaraes', 'Xem lại') + '</p>',
    '<p>Nguyễn Chế Thanh, Lê Hoàng Phong, Trần Ngọc Thúy Vi, Nguyễn Việt Anh, Vương Hoài An. Tháng trước đó, họ vừa lấy ba huy chương vàng SEA Games ở nhà.</p>',
    '<p>Còn ở công viên gần nhà bạn, sáu giờ sáng, chừng ba chục cô cũng đang bước trái, bước phải, vỗ tay. Cùng một môn, cùng những bước chân ấy. Bài này nói về <b>cả hai</b>, và chủ yếu là về sáu giờ sáng.' + C('dihanh', 'Bước đầu tiên') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ba chục người, một nhịp chân', t: [
    '<p>Nhạc có nhịp. Chân rơi đúng nhịp. Ba chục bàn chân <b>chạm đất cùng một lúc</b>, và bạn nghe được nó trong ngực.' + C('buocnhay', 'Nghe') + '</p>',
    '<p>Bước thì đơn giản. Cái khó là không dừng. Nhạc aerobic không có chỗ nghỉ, bài này nối bài kia.</p>',
    '<p>Và có một điều ít ai nói: tập chung thì <b>dễ hơn tập một mình</b>. Người bên cạnh giơ tay, tay bạn tự giơ theo. Hôm nào mệt, cái nhịp chung ấy kéo bạn đi hết bài.</p>'
  ] },
  blocks: {
    lagi: { title: 'Aerobic là gì', t: [
      '<p>Vận động <b>theo nhạc, liên tục</b>, đủ để thở nhanh mà chưa tới mức hết hơi. Nghĩa gốc của chữ là “có dưỡng khí”.</p>',
      '<p>Năm 1968, bác sĩ Kenneth Cooper viết về cách tập cho tim khỏe. Rồi Jackie Sorensen ghép nó với nhảy. Rồi Jane Fonda đưa nó vào phòng khách của cả thế giới bằng băng hình.</p>',
      '<p>Ngày nay chữ này chỉ hai thứ: <b>lớp aerobic</b> ở phòng tập, công viên; và <b>thể dục aerobic</b>, môn thi đấu có trọng tài, có động tác khó, vô địch thế giới từ 1995. Zumba, dance fitness, bục bước là họ hàng của thứ nhất.</p>'
    ] },
    bay: { title: 'Bảy bước chân', t: [
      '<p>Mọi bài đều ghép từ bảy bước. Học ba bước đầu trước.</p><ul><li><b>Đi tại chỗ</b>.' + C('dihanh', 'Xem') + '</li><li><b>Nâng gối</b>.' + C('goi', 'Xem') + '</li><li><b>Bước rộng</b>.' + C('lunge', 'Xem') + '</li><li><b>Chạy gót</b>.' + C('buocnhay', 'Xem') + '</li><li><b>Đá nhỏ</b>.' + C('skip', 'Xem') + '</li><li><b>Đá cao</b>.' + C('dacao', 'Xem') + '</li><li><b>Bật dang</b>.' + C('jack', 'Xem') + '</li></ul>',
      '<p>Ba bước đầu luôn có một chân dưới đất, gọi là <b>ít va chạm</b>. Bốn bước sau có lúc hai chân cùng rời sàn. Đau gối thì cứ ở lại ba bước đầu, tim vẫn được tập.</p>',
      '<p>Người thi đấu làm đúng bảy bước ấy nhưng tới tận cùng: gối nâng tối thiểu 90 độ, đá thẳng gối tới 150 độ trở lên, và tay làm một việc khác hẳn chân.</p>'
    ] },
    nhip: { title: 'Đếm tám', t: [
      '<p>Nhạc tập chia thành từng <b>tám nhịp</b>. Bốn lần tám là một câu, 32 nhịp. Hết câu thì đổi bước.' + C('dihanh', 'Xem ô nhịp') + '</p>',
      '<p>Lạc nhịp thì làm gì? Đi tại chỗ, nghe tới số một của câu sau, rồi vào lại. Ai cũng lạc. Cô đứng đầu hàng cũng từng lạc.</p>',
      '<p>Lớp có bục thường dùng nhạc 118 tới 122 nhịp mỗi phút. 128 là mức hãng làm ra bài tập này từng coi là nhanh nhất nên dùng. Nhanh hơn thì bàn chân không kịp đặt trọn lên bục.' + C('nhanh', 'Thử nhạc nhanh') + '</p>'
    ] },
    buc: { title: 'Bước bục', t: [
      '<p>Bước lên, bước lên, bước xuống, bước xuống. Bục cao <b>10 tới 20 cm</b>. Người mới dùng mức thấp nhất.' + C('buc15', 'Xem') + '</p>',
      '<p>Đặt <b>trọn bàn chân</b> lên bục, đừng để gót ló ra ngoài. Xuống thì gần bục, đừng nhảy lùi.</p>',
      '<p>Bài này sinh ra từ một cái đầu gối đau. Năm 1986, Gin Miller, vận động viên aerobic ở Atlanta, tập phục hồi bằng cách bước lên xuống bậc hiên nhà. Tới năm 1995 có hơn mười một triệu người bước theo.' + C('buc20', 'Nâng bục lên') + '</p>'
    ] },
    thidau: { title: 'Thể dục aerobic: khi có trọng tài', t: [
      '<p>Sàn 10 × 10 mét, một bài chừng 80 tới 90 giây. Có đơn, đôi, ba người, năm người, tám người.' + C('guimaraes', 'Năm người') + '</p>',
      '<p>Điểm gồm ba phần cộng lại: <b>nghệ thuật</b> (tối đa 10), <b>thực hiện</b> (từ 10 trừ xuống), và <b>độ khó</b> sau khi chia theo hệ số. Các động tác khó gồm chống tay, bật nhảy, xoay, xoạc.</p>',
      '<p>Chính vì độ khó bị chia nhỏ, sạch sẽ quan trọng hơn liều lĩnh. Ở Guimarães 2022, đội ba người của Hungary có điểm khó thấp nhất trong nhóm mà vẫn vô địch. Việt Nam hạng ba, kém hạng nhì <b>0,005 điểm</b>.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Giày có đế êm, <b>không tập chân trần trên gạch</b>.</li><li>Nước, khăn.</li><li>Đứng hàng giữa, hơi lệch: thấy cô giáo, không ai thấy bạn.</li></ul>',
      '<p>Tuần đầu 20 phút, ba buổi. Khởi động năm phút, cuối bài đi chậm năm phút, đừng dừng cái rụp.</p>',
      '<p>Đo sức bằng miệng: còn <b>nói được một câu</b> là vừa, chỉ nói được từng chữ là quá, còn hát được là hơi nhẹ. Khuyến cáo chung là 150 phút vừa sức mỗi tuần, chia bao nhiêu buổi tùy bạn.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Warm up, cool down</b>: khởi động, thả lỏng.</li><li><b>Low impact</b>: luôn có một chân dưới đất.</li><li><b>High impact</b>: có nhảy.</li></ul>',
      '<ul><li><b>Knee lift</b>: nâng gối.' + C('goi', 'Xem') + '</li><li><b>Jumping jack</b>: bật dang tay chân.' + C('jack', 'Xem') + '</li><li><b>Grapevine</b>: bước đan chéo sang ngang.</li></ul>',
      '<ul><li><b>BPM</b>: số nhịp mỗi phút.</li><li><b>AMP</b>: chuỗi bước và tay trong bài thi đấu.</li><li><b>World Gymnastics</b>: tên mới của Liên đoàn Thể dục Quốc tế, nơi viết luật.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Cả lớp quay trái. Tôi quay phải. Tôi với cô giáo nhìn nhau.', order: ['lagi', 'bay', 'nhip', 'batdau', 'buc', 'thidau', 'thuatngu'],
      notes: { nhip: 'Chân trước, tay sau. Tuần đầu tôi để hai tay chống hông.', batdau: 'Buổi thứ ba tôi hết xấu hổ. Tin tôi đi.' } },
    { id: 'co-cong-vien', name: 'Cô tập ở công viên', icon: '🌳', intro: 'Tôi sáu mươi hai. Mưa thì chúng tôi vào mái hiên ủy ban.', order: ['bay', 'batdau', 'nhip', 'buc', 'lagi', 'thidau', 'thuatngu'],
      notes: { bay: 'Ba bước không nhảy là đủ cho cả bài. Nhảy để tụi nhỏ.', batdau: 'Nghỉ một buổi là có người gọi điện hỏi. Đó là thuốc bổ đấy.' } },
    { id: 'me-ban', name: 'Người bận con mọn', icon: '👶', intro: 'Tôi có đúng hai mươi phút, và một đứa bé ôm chân.', order: ['batdau', 'bay', 'nhip', 'buc', 'lagi', 'thidau', 'thuatngu'],
      notes: { batdau: 'Hai mươi phút tính là hai mươi phút. Đừng chờ có một tiếng.', bay: 'Nâng gối thì bé cười. Bật dang thì bé khóc.' } },
    { id: 'anh-chong', name: 'Anh chồng bị rủ', icon: '🧔', intro: 'Tôi là người đàn ông duy nhất. Tôi cũng là người mệt đầu tiên.', order: ['lagi', 'nhip', 'bay', 'buc', 'batdau', 'thidau', 'thuatngu'],
      notes: { lagi: 'Ai bảo đây là môn của phụ nữ thì tập thử mười phút.', nhip: 'Tôi đếm nhẩm như hồi đi đều trong quân đội. Hiệu quả.' } },
    { id: 'hoc-sinh', name: 'Học sinh trong đội trường', icon: '🎒', intro: 'Thi quận tháng sau. Em đứng góc trái, em phải cười.', order: ['thidau', 'nhip', 'bay', 'buc', 'batdau', 'lagi', 'thuatngu'],
      notes: { thidau: 'Đều nhau ăn điểm hơn một người giỏi. Thầy nói một trăm lần rồi.', bay: 'Gối phải vuông. Em treo sợi dây ngang eo để tập.' } }
  ],
  close: { title: 'Lời kết: trở lại Guimarães', verb: 'nhảy', t: [
    '<p>Nhạc tắt. Năm người đứng im, chờ số hiện lên.' + C('guimaraes', '▸ Xem lại') + '</p>',
    '<p>Họ hơn đội nhì chừng một phần sáu điểm. Một phần sáu ấy là một cái gối thẳng hơn, một bàn chân chạm đất sớm hơn nửa nhịp cho kịp bạn mình.</p>',
    '<p>Sáu giờ sáng mai, không ai chấm điểm bạn. Vẫn có một cô ở hàng bên liếc sang, thấy bạn lạc nhịp, và <b>vỗ tay to hơn một chút</b> để bạn bắt lại.' + C('dihanh', '▸ Đếm tám') + '</p>'
  ], challenge: [
    '<p>Bấm từng bước chân và làm theo hình, mỗi bước một câu 32 nhịp. Hết bảy bước là bạn vừa tập ba phút.</p>',
    '<p>Mở một bài hát bạn thích. Đếm một tới tám. Tìm cho ra chữ “một”.</p>',
    '<p>Rủ một người. Môn này tập hai người thì khó bỏ hơn.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đau ngực, choáng, khó thở bất thường: dừng, ngồi, gọi người. Không đỡ thì gọi 115.</li><li>Đau gối, cổ chân: bỏ các bước nhảy, hạ bục.</li><li>Sàn cứng và giày mòn là lý do phổ biến khiến người ta đau ống chân.</li><li>Có bệnh tim, huyết áp chưa ổn: hỏi bác sĩ trước khi vào lớp.</li></ul>',
  next: [
    ['Khiêu vũ thể thao', 'Thêm một người nắm tay.'],
    ['Nhảy dây', 'Cũng theo nhịp, chỉ cần hai mét vuông.'],
    ['Công viên gần nhà', 'Sáu giờ sáng, đứng hàng giữa.']
  ]
};
window.GUIDE.deep = {
  buc: [
    ['Phép tính: nâng bục 5 cm thì tốn thêm bao nhiêu', '<div class="calc">bục 15 cm: 2,64 + 0,07 × cân nặng (kg) = calo mỗi phút<br>bục 20 cm: 3,68 + 0,07 × cân nặng<br>người 55 kg: 6,5 và 7,5 calo mỗi phút → 30 phút: 195 và 225 calo</div><p>Công thức từ luận văn đo trên 30 phụ nữ tập bục (Grier, 2000). Cùng nghiên cứu ấy: nhạc 125 hay 130 nhịp không khác nhau. Muốn nặng hơn thì nâng bục, đừng vặn nhanh nhạc.</p>']
  ],
  thidau: [
    ['Số liệu: chung kết nhóm năm người, 2022', '<table class="mini"><tr><td>Việt Nam</td><td>20,738</td></tr><tr><td>Hungary</td><td>20,572</td></tr><tr><td>Ý</td><td>20,077</td></tr></table><p>Năm 2024 ở Pesaro, Việt Nam lấy huy chương bạc với 20,622 điểm, sau Trung Quốc 20,794.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Tập phong trào thì ở <b>đâu cũng có</b>. Thi đấu thì mạnh ở Trung Quốc, Hungary, Ý, Hàn Quốc, Tây Ban Nha, Nhật Bản. Và Việt Nam.</p>',
    '<p>Việt Nam có một huy chương vàng, một bạc, hai đồng ở các kỳ vô địch thế giới. Tháng 4/2026, lứa trẻ mang về ba huy chương vàng từ Cúp thế giới ở Tokyo, trong đó Tạ Ngọc Cát Tường góp mặt ở hai.</p>',
    '<p>Mới xem thì chọn nhóm năm người. Đừng nhìn người nhảy cao nhất. Nhìn <b>khoảng cách giữa năm người</b>: nó đổi liên tục mà luôn đều.</p>'
  ],
  events: [
    ['Cúp thế giới Suzuki', 'thường tháng 4 hằng năm; ngày 2027 chưa thấy công bố', 'Tokyo, Nhật Bản', 'kênh của World Gymnastics'],
    ['Vô địch thế giới', 'hai năm một lần, kỳ gần nhất 11–13/9/2026', 'Pamplona, Tây Ban Nha', 'xem lại trên Eurovision Sport'],
    ['Giải trẻ, giải học sinh', 'hằng năm; lịch 2027 chưa thấy công bố', 'Việt Nam', 'trang Cục Thể dục thể thao']
  ]
};
})();
