/* Nội dung bài "Thể dục nhịp điệu cho người mới: hai giây chờ một chiếc vòng" – khung ở js/guide.js, minh họa ở stage-the-duc-nhip-dieu.js
   Viết 22/12/2026. Kết quả theo Paris 2024; cách chấm theo luật 2025–2028. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'the-duc-nhip-dieu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai giây chờ một chiếc vòng', t: [
    '<p>Paris, 9/8/2024. Darja Varfolomeev, 17 tuổi, tung chiếc vòng lên trần nhà. Và <b>quay lưng lại với nó</b>.' + C('n6', 'Tung 6 mét') + '</p>',
    '<p>Trong khoảng hai giây, cô xoay người, chạy tới, không ngẩng lên. Cả nhà thi đấu nhìn chiếc vòng. Chỉ mình cô không nhìn. Rồi cô đưa tay ra, và nó <b>ở đó</b>.' + C('x2', 'Xoay hai vòng') + '</p>',
    '<p>Bốn bài như thế, bốn dụng cụ, 142,850 điểm. Tấm vàng Olympic đầu tiên của nước Đức ở môn này.' + C('darja', 'Xem bốn bài') + ' Người ta hay gọi thể dục nhịp điệu là môn của sự mềm mại. Đúng một nửa. Nửa kia là <b>toán về thời gian</b>, làm bằng cả cơ thể.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: dụng cụ như có sự sống', t: [
    '<p>Quả bóng lăn từ đầu ngón tay này, qua ngực, tới đầu ngón tay kia, không ai giữ nó.' + C('bong', 'Bóng') + ' Dải lụa vẽ những vòng xoắn chưa kịp tan thì vòng mới đã tới.' + C('lua', 'Lụa') + '</p>',
    '<p>Người giỏi làm cho bạn quên mất là có một người đang điều khiển. Bạn thấy quả bóng <b>muốn</b> đi như vậy.</p>',
    '<p>Và khi hỏng thì hỏng rất thật. Chùy rơi xuống thảm nghe rõ mồn một, lăn ra ngoài vạch, và người ấy phải chạy theo nhặt trong lúc nhạc vẫn chơi. Không có môn nào mà lỗi trông <b>cô đơn</b> đến thế. Có lẽ vì vậy mà những bài trọn vẹn khiến người xem muốn khóc.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Cá nhân: <b>bốn bài</b>, mỗi bài một dụng cụ, 75 tới 90 giây, cộng cả bốn.' + C('darja', 'Bốn bài') + '</p>',
      '<p>Đồng đội: <b>năm người</b> trên thảm, hai bài, mỗi bài 2 phút 15 tới 2 phút 30. Một bài cả năm cầm cùng loại dụng cụ, một bài trộn hai loại.</p>',
      '<p>Ở Olympic chỉ có nữ thi. Thảm vuông 13 mét, bước ra ngoài là trừ. Ở Los Angeles 2028, vòng loại cá nhân lấy <b>10 người</b> vào chung kết. Nhạc giờ được có lời, nên mỗi bài mang hẳn một nhân vật, một câu chuyện.</p>'
    ] },
    dungcu: { title: 'Bốn dụng cụ, bốn tính nết', t: [
      '<ul><li><b>Vòng</b>: lăn, xoay, chui.' + C('vong', 'Xem') + '</li><li><b>Bóng</b>: không được nắm.' + C('bong', 'Xem') + '</li><li><b>Chùy</b>: hai cái.' + C('chuy', 'Xem') + '</li><li><b>Lụa</b>: không lúc nào yên.' + C('lua', 'Xem') + '</li></ul>',
      '<p>Cầm bóng mà các ngón tay co lại, bấm vào bóng, là lỗi. Bóng phải <b>nằm</b> trên lòng bàn tay mở. Lụa dài 6 mét, buộc vào một cái que; chỉ cần quạt chậm lại nửa nhịp là đuôi lụa rơi xuống sàn.</p>',
      '<p>Lụa sợ nhất là <b>gió máy lạnh</b> và <b>nút thắt</b>. Thắt nút giữa bài thì phải chọn: gỡ, mất vài giây; hay chạy ra lấy dải dự phòng đặt cạnh thảm, chịu trừ điểm. Người có kinh nghiệm quyết định trong một nhịp thở.</p>'
    ] },
    tung: { title: 'Tung và bắt: có đủ giờ không', t: [
      '<p>Tung càng cao càng có lâu để xoay.' + C('n4', '4 mét') + C('n8', '8 mét') + ' Nhưng cao quá thì rơi mạnh, khó bắt.</p>',
      '<p>Xoay càng nhiều vòng trong lúc chờ thì càng nhiều điểm.' + C('x1', '1 vòng') + C('x4', '4 vòng') + ' Tên gọi của nó nghe rất hợp: động tác <b>mạo hiểm</b>.</p>',
      '<p>Bắt bằng tay, trước mặt, là cách rẻ nhất. Bắt sau lưng, bắt bằng chân, bắt khi đang nằm, bắt mà không nhìn thấy: mỗi cách cộng thêm một chút. Thế nên họ hay chọn đúng cách trông vô lý nhất. Sai một gang tay là mất cả động tác.</p>'
    ] },
    diem: { title: 'Cách chấm điểm', t: [
      '<p>Ba nhóm giám khảo: <b>độ khó</b>, <b>nghệ thuật</b>, <b>thực hiện</b>. Cộng ba con số lại.</p>',
      '<p>Độ khó cộng lên không có trần: khó của thân người (nhảy, giữ thăng bằng, xoay) và khó của dụng cụ. Nghệ thuật và thực hiện thì ngược lại, bắt đầu từ mười rồi <b>trừ xuống</b>.</p>',
      '<p>Rơi dụng cụ bị trừ nặng nhất, và nặng hơn nữa nếu phải chạy xa để nhặt. Nhưng cái mất lớn hơn thường không thấy trên màn hình: cả động tác khó đang làm dở cũng <b>không được tính</b>. Vì vậy một cú rơi trông nhỏ mà bảng điểm tụt rất sâu.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Lần đầu, cứ nhìn <b>dụng cụ</b>. Lần sau, nhìn <b>bàn tay không cầm gì</b>: nó có đang múa không?' + C('chuy', 'Nhìn chùy') + '</p>',
      '<p>Nhìn lúc xoay: gót có nhấc cao không, chân nhấc lên có giữ yên không. Nhìn lúc tung: người ấy có <b>phải chạy vội</b> không. Phải vội tức là cú tung đã lệch.</p>',
      '<p>Ở nội dung đồng đội, đừng nhìn người đẹp nhất. Nhìn các <b>khoảng cách</b> giữa năm người. Và đón khoảnh khắc năm dụng cụ cùng lên trời một lúc: không ai bắt lại cái của mình.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Trẻ em: chọn lớp có <b>chơi</b> trước, dẻo sau. Người lớn: một quả bóng nhựa, một bản nhạc, mười phút.</p>',
      '<p>Ba bài ở nhà: lăn bóng dọc cánh tay, không nắm; tung bóng, vỗ tay một cái, hai cái, ba cái rồi bắt; xoay tròn một vòng rồi bắt. Rất tốt cho phối hợp tay mắt, và cho <b>thăng bằng</b> của người lớn tuổi, có ghế đứng cạnh.</p>',
      '<p>Dẻo tới từ từ: giãn cơ khi người đã nóng, giữ 20 tới 30 giây, căng mà không đau. Nếu thầy cô <b>ngồi lên người trẻ để ép dẻo</b>, hoặc nói về cân nặng của trẻ trước lớp, hãy đổi lớp. Làng thể dục đã có những bài học rất buồn về chuyện này.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hoop</b>: vòng. <b>Ball</b>: bóng. <b>Clubs</b>: chùy. <b>Ribbon</b>: lụa.' + C('lua', 'Xem') + '</li><li><b>Group</b>: đồng đội năm người.</li></ul>',
      '<ul><li><b>Risk</b>: tung cao, xoay ít nhất hai vòng, bắt lại.' + C('x2', 'Xem') + '</li><li><b>Pivot</b>: xoay trên một chân.</li><li><b>Leap</b>: bật xoạc.</li></ul>',
      '<ul><li><b>Mastery</b>: khéo léo riêng với dụng cụ mà không cần tung cao.</li><li><b>Exchange</b>: năm người đổi dụng cụ cho nhau trên không.</li><li><b>Leotard</b>: áo thi đấu, thường đính đá bằng tay.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-xem', name: 'Người xem lần đầu', icon: '🎀', intro: 'Tôi tưởng chỉ là múa với dải lụa. Rồi tôi đếm số vòng xoay.', order: ['luat', 'dungcu', 'tung', 'xem', 'diem', 'batdau', 'thuatngu'],
      notes: { luat: 'Bốn bài, bốn con người khác nhau trong một buổi. Diễn viên cũng ít ai phải vậy.', tung: 'Thử tung chìa khóa nhà rồi xoay một vòng. Tôi vừa làm vỡ cái chén.' } },
    { id: 'tung-hung', name: 'Nghệ sĩ xiếc', icon: '🤹', intro: 'Nghề tôi là tung và bắt. Tôi không bao giờ quay lưng.', order: ['tung', 'dungcu', 'xem', 'diem', 'luat', 'batdau', 'thuatngu'],
      notes: { tung: 'Bí mật ở lúc buông tay. Buông đúng thì không cần nhìn nữa.', dungcu: 'Chùy là dễ thương nhất: nó báo cho tay biết nó đang quay tới đâu.' } },
    { id: 'me-con-gai', name: 'Mẹ của một bé gái', icon: '👩‍👧', intro: 'Con mê lụa. Tôi muốn con thích lâu, không muốn con đau.', order: ['batdau', 'dungcu', 'luat', 'diem', 'xem', 'tung', 'thuatngu'],
      notes: { batdau: 'Tôi hỏi cô giáo một câu: nếu cháu không dẻo thì sao? Câu trả lời quyết định chỗ học.', dungcu: 'Que tre và ruy băng gói quà cũng bay được. Chiều nay nhà tôi thành sân thi.' } },
    { id: 'ba-ngoai', name: 'Bà ngoại', icon: '👵', intro: 'Tôi tung quả bóng cho cháu. Cháu bảo bà bắt giỏi.', order: ['batdau', 'xem', 'dungcu', 'tung', 'luat', 'diem', 'thuatngu'],
      notes: { batdau: 'Tung, vỗ tay một cái, bắt. Ngồi ghế làm cũng được. Mỗi ngày một trăm cái.', xem: 'Nhìn bàn tay không cầm gì. Hồi xưa thầy dạy múa cũng dặn tôi đúng câu ấy.' } },
    { id: 'ky-su', name: 'Kỹ sư đường sắt', icon: '🚄', intro: 'Tàu phải tới đúng giây. Tôi thấy mình trong môn này.', order: ['tung', 'diem', 'luat', 'xem', 'dungcu', 'batdau', 'thuatngu'],
      notes: { tung: 'Dư 0,7 giây là lãng phí, dư 0,1 là liều. Nghề nào cũng tìm chỗ ở giữa.', diem: 'Một lỗi nhỏ kéo theo cả một chuyến trễ. Bảng điểm và bảng giờ tàu giống nhau.' } }
  ],
  close: { title: 'Lời kết: trở lại chiếc vòng trên trần nhà', verb: 'xem', t: [
    '<p>Tung thêm một lần nữa. Lần này nhìn người, đừng nhìn vòng.' + C('n6', '▸ Tung') + '</p>',
    '<p>Cô không nhìn vì cô <b>đã biết</b>. Biết từ lúc buông tay, nhờ mười mấy nghìn lần trước đó. Người ta gọi đó là tự tin. Có lẽ đúng hơn là ký ức.</p>',
    '<p>Trong đời cũng có những thứ mình đã tung lên rồi: một lá đơn, một đứa con đi học xa, một lời xin lỗi vừa gửi. Ngửa cổ đứng chờ cũng không làm nó rơi nhanh hơn. Trong lúc ấy, cứ <b>xoay phần của mình</b> cho trọn. Rồi nhớ đưa tay ra.' + C('x3', '▸ Ba vòng') + '</p>'
  ], challenge: [
    '<p>Giữ độ cao 6 mét, tăng dần số vòng xoay. Tới mấy vòng thì rơi? Phải tung cao bao nhiêu mới cứu được?</p>',
    '<p>Tung một quả bóng mềm, vỗ tay càng nhiều cái càng tốt rồi bắt. Kỷ lục của bạn là mấy? Tung cao hơn có thêm được bao nhiêu cái vỗ?</p>',
    '<p>Xem một bài thi lụa. Tìm khoảnh khắc nào dải lụa đứng yên. Nếu không tìm thấy, bạn vừa xem một bài rất giỏi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không ép dẻo bằng cách <b>đè, ngồi lên người trẻ</b>. Đau nhói là dừng.</li><li>Trẻ tập nhiều mà đau lưng khi ngửa ra sau kéo dài quá hai tuần: đi khám, có thể là nứt đốt sống do quá tải.</li><li>Bữa ăn không phải phần thưởng hay hình phạt. Trẻ bỏ bữa, sụt cân, em gái mất kinh nguyệt: gặp bác sĩ sớm.</li><li>Người lớn tuổi tập tung bóng: đứng cạnh ghế hoặc ngồi, sàn khô, không xoay người nếu hay chóng mặt.</li></ul>',
  next: [
    ['Thể dục dụng cụ', 'Người chị cùng nhà: dụng cụ đứng yên, người bay.'],
    ['Trượt băng nghệ thuật', 'Cũng nhạc, cũng xoay, trên lưỡi thép.'],
    ['Ba lê', 'Nơi bàn chân của môn này học bài đầu tiên.']
  ]
};
window.GUIDE.deep = {
  tung: [
    ['Tính thử: mỗi vòng xoay thêm phải trả bao nhiêu mét', '<div class="calc">cần = số vòng × 0,55 giây + 0,35 giây để bắt<br>2 vòng: 1,45 giây → tung cao hơn tay 2,6 m<br>3 vòng: 2,00 giây → 4,9 m<br>4 vòng: 2,55 giây → 8,0 m</div><p>Vòng thứ ba đòi thêm 2,3 mét, vòng thứ tư đòi thêm 3,1 mét. Tới lúc nào đó thì trần nhà, hay cánh tay, nói không. Tốc độ xoay là số giả định.</p>']
  ],
  diem: [
    ['Số liệu: chung kết cá nhân, Paris 2024', '<table class="mini"><tr><th></th><th>Tổng bốn bài</th></tr><tr><td>Varfolomeev (Đức)</td><td>142,850</td></tr><tr><td>Kaleyn (Bulgaria)</td><td>140,600</td></tr><tr><td>Raffaeli (Ý)</td><td>136,300</td></tr></table><p>Vàng hơn bạc 2,250, bạc hơn đồng 4,300. Varfolomeev là người duy nhất có hơn một bài vượt 36 điểm.</p>'],
    ['Tranh luận: khó hơn hay đẹp hơn?', '<p class="debate"><b>Phía kỹ thuật:</b> không có trần cho độ khó thì môn mới tiến, và số đo giảm bớt thiên vị. <b>Phía nghệ thuật:</b> bài thi có lúc kín đặc động tác tới mức không còn chỗ để thở, nhạc thành tiếng nền. Luật được sửa gần như mỗi bốn năm để kéo hai phía lại gần nhau, và chưa lần nào làm cả hai vừa lòng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Bulgaria, Ý, Đức, Ukraine, Israel, Tây Ban Nha</b>, và ở châu Á là <b>Trung Quốc, Nhật Bản, Uzbekistan</b>.</p>',
    '<p>Trung Quốc thắng nội dung đồng đội ở Paris 2024. Trong khu vực, Malaysia là đội mạnh: họ lấy vàng ngay tại Hà Nội ở SEA Games 31.</p>',
    '<p>Ở Việt Nam môn này còn nhỏ, các lớp chủ yếu ở Hà Nội và Thành phố Hồ Chí Minh, đông nhất là bé gái từ 5 tới 10 tuổi. Đi xem một buổi biểu diễn cuối khóa của các bé là cách rẻ nhất để biết con mình có thích không.</p>'
  ],
  events: [
    ['Vô địch thế giới', '15–19/9/2027', 'Baku, Azerbaijan', 'kênh của Liên đoàn Thể dục Thế giới'],
    ['Olympic 2028', '27–29/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
