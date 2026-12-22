/* Nội dung bài "Thể hình sạch và cái giá của đường tắt" – khung ở js/guide.js, minh họa ở stage-duong-tat.js
   Viết 22/12/2026. Bài về an toàn: cố ý không nêu tên thuốc cụ thể, liều hay cách dùng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'the-hinh-sach-va-duong-tat',
  tiers: ['Làm quen', 'Hiểu rủi ro', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nhóm không tập mà vẫn khỏe lên', t: [
    '<p>Năm 1996, một nhóm bác sĩ ở Los Angeles công bố thí nghiệm mà giới thể thao chờ đã lâu. Họ chia 43 người đàn ông khỏe mạnh làm bốn nhóm: có tập tạ hoặc không, tiêm testosterone liều cao hoặc tiêm giả dược, trong mười tuần.</p><p>Nhóm được tiêm thuốc mà <b>không tập gì cả</b> vẫn to cơ và khỏe lên rõ rệt.' + C('nejm', 'Xem các nhóm') + '</p>',
    '<p>Cơ đùi của họ to thêm 607 mm², trong khi nhóm giả dược không tập giảm nhẹ. Nhóm vừa tiêm vừa tập tăng gần gấp đôi thế: 1.174 mm². Vậy là hết cãi: thuốc <b>có tác dụng</b>. Bài này bắt đầu từ sự thật ấy, vì nói “thuốc vô ích” là nói dối, và người trẻ biết ngay.' + C('nejm', 'So ba nhóm') + '</p>',
    '<p>Nhưng thí nghiệm chỉ đo mười tuần, có bác sĩ theo dõi, thuốc đúng nhãn, người được chọn kỹ. Câu hỏi thật sự nằm ở phần không ai đo được trong mười tuần: <b>mười năm sau thì sao?</b> Câu trả lời đến sau đó hai thập niên.' + C('tim', 'Trái tim sau nhiều năm') + C('thapnien', 'Hồ sơ Đan Mạch') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: thứ không mua được', t: [
    '<p>Cơ thể tự nhiên lên chậm, có lúc đứng yên cả năm. Nhưng mỗi xăng-ti-mét là của bạn: nghỉ một thời gian rồi tập lại, nó về nhanh. Không có ngày nào phải giấu ai điều gì.</p>',
    '<p>Người tập sạch có một lợi thế ít được nhắc: họ <b>tập được lâu</b>. Hai mươi, ba mươi năm trong phòng tập là điều mà ít người đi đường tắt có được.</p>',
    '<p>Có một câu hỏi hay để tự hỏi: nếu không ai được nhìn thấy cơ thể mình, mình còn tập không? Trả lời “có” thì đường tắt mất gần hết sức hấp dẫn.</p>'
  ] },
  blocks: {
    thuoc: { title: 'Thuốc tăng cơ là gì?', t: [
      '<p>Tên chung là <b>steroid đồng hóa</b>: testosterone và các chất giống nó. Đây là <b>thuốc</b>, bác sĩ dùng để chữa bệnh thiếu nội tiết tố và vài bệnh khác. Dùng để to cơ là dùng sai mục đích, thường ở liều cao hơn cơ thể tự làm ra rất nhiều.' + C('nejm', 'Thuốc làm được gì') + '</p>',
      '<p>Hàng bán ở chợ đen không ai kiểm. Lọ ghi một thứ, bên trong có thể là thứ khác, liều khác, hoặc không vô trùng. Người mua tự làm vật thí nghiệm mà không có bác sĩ như ở Los Angeles.</p>',
      '<p>Steroid nằm trong danh mục cấm của WADA, cấm cả trong lẫn ngoài thi đấu. Ở hệ thể hình chuyên nghiệp, kiểm tra doping thưa thớt; ở các giải mang chữ “natural” thì có thử nước tiểu hoặc máy phát hiện nói dối, chặt hay lỏng tùy tổ chức. Vì vậy đừng lấy sân khấu chuyên nghiệp làm thước đo cho người tập tự nhiên.</p>'
    ] },
    tim: { title: 'Cái giá ở trái tim', t: [
      '<p>Tim cũng là cơ. Dùng thuốc nhiều năm, tim <b>bơm yếu đi</b> và mạch máu nuôi tim <b>đóng mảng</b> sớm.' + C('tim', 'So hai trái tim') + '</p><p>Người dùng thường không thấy gì, cho tới một ngày.</p>',
      '<p>Một nghiên cứu đo tim 140 người đàn ông tập tạ lâu năm. Mỗi nhịp, tim người không dùng đẩy đi 63% lượng máu trong buồng tim; người từng dùng thuốc từ hai năm trở lên chỉ 52%. Ai đang dùng thì thấp hơn nữa, 49%; người đã ngừng thì khá hơn, 58%.' + C('tim', 'Xem phần trăm') + '</p>',
      '<p>Con số “đang dùng 49%, đã ngừng 58%” gợi ý tim hồi lại được một phần. Mảng vữa trong động mạch vành thì khác: tổng số năm dùng càng dài, mảng càng nhiều. Đây là nghiên cứu cắt ngang, chưa chứng minh nhân quả trọn vẹn, nhưng khớp với kết quả khám nghiệm tử thi: tim to, thành thất dày.</p>'
    ] },
    tinh: { title: 'Cái giá ở chuyện làm bố', t: [
      '<p>Thấy testosterone từ ngoài vào, cơ thể <b>đóng cửa xưởng</b> của mình. Tinh hoàn nhỏ lại, tinh trùng giảm mạnh.' + C('tinh', 'Xem một năm') + '</p><p>Đa số hồi phục sau khi ngừng, nhưng lâu, và <b>không phải ai cũng hồi phục</b>.</p>',
      '<p>Các bác sĩ Hà Lan theo dõi 100 người tập tạ trong một năm. Lúc đang dùng, 77% có lượng tinh trùng dưới mức thấp. Một năm sau khi bắt đầu, vẫn còn 34%. Testosterone thì về bình thường sau ba tháng ở đa số, trừ 11% vẫn thấp.' + C('tinh', 'Đường hồi phục') + '</p>',
      '<p>Quãng “xưởng đóng cửa” sau khi ngừng là lúc khó nhất: mệt, buồn, mất ham muốn, cơ tụt. Nhiều người quay lại dùng chỉ để thoát cảm giác ấy, và thế là thành vòng lặp. Đó là lý do nên ngừng dưới sự theo dõi của bác sĩ nội tiết hoặc nam khoa, nói thật mọi thứ đã dùng.</p>'
    ] },
    nuoc: { title: 'Siết nước trước giờ thi', t: [
      '<p>Vài ngày trước khi lên sân khấu, có người <b>nhịn nước</b>, uống thuốc lợi tiểu, tin rằng da sẽ mỏng và cơ nét hơn. Đây là việc có thể gây chết người trong vài giờ.' + C('nuoc', 'Nước mất đi từ đâu?') + '</p>',
      '<p>Mà nó còn không hợp lý. Cơ chứa khoảng ba phần tư là nước. Mất nước thì cơ <b>xẹp</b> theo, máu cô lại, không bơm căng được. Muối khoáng lệch thì chuột rút trên sân khấu, và tim có thể loạn nhịp.' + C('nuoc', 'Rút nước, xem cơ') + '</p>',
      '<p>Tổng quan cho vận động viên không dùng thuốc viết rõ: rút nước và chỉnh điện giải những ngày cuối có thể <b>nguy hiểm</b> và <b>có khi không đẹp hơn</b>. Bất cứ huấn luyện viên nào đưa bạn thuốc lợi tiểu trong tuần thi đều đang chơi với kali máu của bạn, thứ quyết định nhịp tim.</p>'
    ] },
    chet: { title: 'Nói thẳng về cái chết', t: [
      '<p>Ở Đan Mạch, người ta theo dõi 1.189 người đàn ông từng bị phát hiện dùng steroid ở phòng tập, trong khoảng 11 năm, so với gần 60.000 người cùng tuổi. Tỉ lệ chết của nhóm dùng thuốc cao gần <b>gấp ba</b>.' + C('thapnien', 'Mỗi chấm là một người') + '</p>',
      '<p>Một nửa số ca là nguyên nhân không tự nhiên như tai nạn, tự tử, bạo lực; nửa kia là bệnh. Người dùng thuốc có thể vốn cũng liều lĩnh hơn, nên không phải mọi khác biệt đều do thuốc. Nhưng riêng phần bệnh tật cũng đã cao gấp hơn hai lần.' + C('thapnien', 'So hai nhóm') + '</p>',
      '<p>Còn người thi thể hình? Nghiên cứu năm 2025 theo dõi 20.286 nam vận động viên từng dự giải IFBB: 121 người đã mất, trong đó 46 người đột tử do tim. Vận động viên <b>chuyên nghiệp</b> có nguy cơ đột tử do tim cao gấp năm lần nghiệp dư. Người đang thi: mỗi năm khoảng 1 trên 3.000.' + C('chuyen', 'Chuyên nghiệp và nghiệp dư') + '</p>'
    ] },
    sach: { title: 'Tập sạch thì làm gì?', t: [
      '<ul><li>Tập đều nhiều năm, tăng tạ từ từ.</li><li>Ăn đủ đạm, ngủ đủ.</li><li>So mình với mình.</li><li>Bỏ theo dõi các tài khoản làm bạn thấy mình kém cỏi.</li></ul><p>Bài <a href="co-lon-len-the-nao.html">Cơ lớn lên thế nào</a> và <a href="an-de-len-co.html">Ăn để lên cơ</a> chỉ cách làm.</p>',
      '<p>Dấu hiệu nên cảnh giác ở bạn tập hoặc con mình: lên rất nhanh trong vài tháng, mụn dày ở lưng và vai, dễ nổi nóng, ngực nam sưng đau, giấu ống tiêm hay lọ thuốc. Hỏi bằng lo lắng, đừng hỏi bằng kết tội: người bị mắng sẽ giấu, người được hỏi sẽ kể.</p>',
      '<p>Lỡ dùng rồi thì sao? Đi khám nội tiết, nói thật tên và thời gian dùng; bác sĩ cần thông tin, không cần lời thú tội. Các xét nghiệm hay được cân nhắc: công thức máu, mỡ máu, gan, thận, nội tiết tố, huyết áp, siêu âm tim. Đừng tự dùng thêm thuốc khác để “cân lại” theo lời người bán.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Steroid đồng hóa</b>: testosterone và các chất tương tự.</li><li><b>Tự nhiên</b> (natural): tập không dùng thuốc tăng cơ.</li><li><b>Giả dược</b>: mũi tiêm không có thuốc, để so sánh.</li></ul>',
      '<ul><li><b>Lợi tiểu</b>: thuốc làm thận thải nước và muối.</li><li><b>Điện giải</b>: natri, kali… giữ nhịp tim và co cơ.</li><li><b>Phân suất tống máu</b>: phần trăm máu tim đẩy đi mỗi nhịp.</li></ul>',
      '<ul><li><b>HR</b> (tỉ số nguy cơ): 2,81 nghĩa là nguy cơ cao gấp 2,81 lần.</li><li><b>Nghiên cứu cắt ngang</b>: đo một lần, không theo dõi.</li><li><b>Mặc cảm cơ bắp</b> (muscle dysmorphia): luôn thấy mình nhỏ dù đã rất to.</li><li><b>WADA</b>: Cơ quan phòng chống doping thế giới.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'duoc-ru', name: 'Người vừa được rủ dùng', icon: '💬', intro: 'Anh tập cùng bảo “một đợt thôi, ai cũng dùng cả”. Tôi hai mươi hai tuổi và đang phân vân.', order: ['thuoc', 'tinh', 'tim', 'chet', 'sach', 'nuoc', 'thuatngu'],
      notes: { thuoc: 'Câu “ai cũng dùng” là sai. Người theo dõi ở Hà Lan ước tính khoảng 4 – 6% người tập tạ phong trào dùng.', tinh: 'Hỏi thử người rủ bạn: “Anh thử tinh trùng bao giờ chưa?”' } },
    { id: 'me-cha', name: 'Cha mẹ', icon: '🏠', intro: 'Con tôi to lên nhanh quá, lại hay cáu. Tôi không biết nên mừng hay nên lo.', order: ['sach', 'thuoc', 'tinh', 'tim', 'nuoc', 'chet', 'thuatngu'],
      notes: { sach: 'Chọn lúc cả hai đang bình tĩnh, bắt đầu bằng “bố mẹ lo cho con”.', thuoc: 'Đa số bạn trẻ lên cơ nhanh ở năm đầu là do mới tập. Đừng vội kết luận.' } },
    { id: 'bac-si', name: 'Bác sĩ tim mạch', icon: '❤️', intro: 'Bệnh nhân ba mươi bốn tuổi, sáu múi, và suy tim. Tôi hỏi, anh ấy im lặng.', order: ['tim', 'chet', 'nuoc', 'tinh', 'thuoc', 'sach', 'thuatngu'],
      notes: { tim: 'Ngừng sớm thì tim có cơ hội khá lên. Đó là câu tôi luôn nói đầu tiên.', nuoc: 'Kali lệch thì điện tim lệch. Không cần đủ một ngày.' } },
    { id: 'thi-sinh', name: 'Người thi sạch', icon: '🌿', intro: 'Tôi đứng cạnh người to hơn mình mười lăm cân và biết rõ vì sao. Tôi vẫn muốn thi.', order: ['sach', 'nuoc', 'thuoc', 'tim', 'tinh', 'chet', 'thuatngu'],
      notes: { sach: 'Chọn giải có kiểm tra. So táo với táo.', nuoc: 'Tuần thi cứ uống nước như thường. Đừng thử điều gì mới trong tuần ấy.' } },
    { id: 'ban-gai', name: 'Người yêu của anh ấy', icon: '💔', intro: 'Anh nói vì sức khỏe. Nhưng anh mất ngủ, hay buồn, và không cho tôi mở tủ lạnh nhỏ.', order: ['tinh', 'sach', 'thuoc', 'tim', 'chet', 'nuoc', 'thuatngu'],
      notes: { tinh: 'Hai bạn định có con thì đây là chuyện của hai người, không phải của riêng anh ấy.', sach: 'Bạn không phải bác sĩ của anh ấy. Việc của bạn là rủ anh ấy đi gặp một người.' } }
  ],
  close: { title: 'Lời kết: tuần thứ mười một', verb: 'nói chuyện', t: [
    '<p>Thí nghiệm năm 1996 dừng ở tuần thứ mười. Đời người thì có tuần thứ mười một. Thuốc làm cơ to lên là thật; hóa đơn đến sau cũng là thật.' + C('nejm', '▸ Mười tuần đầu') + C('tim', '▸ Nhiều năm sau') + '</p>',
    '<p>Giờ bạn có thể nói chuyện với một người đang phân vân mà không cần dọa: nói đúng cái được, rồi nói đúng cái mất.' + C('thapnien', '▸ Mỗi chấm là một người') + '</p>',
    '<p>Người ta hay hỏi “giới hạn tự nhiên là bao nhiêu?”. Có lẽ câu hỏi hay hơn là: bạn muốn còn tập được ở tuổi năm mươi không? Có người vừa vô địch thế giới ở tuổi ấy, sau hai mươi lăm năm kiên trì với hạng cân của mình.' + C('nejm', '▸ Quay lại 1996') + '</p>'
  ], challenge: [
    '<p>Kể lại cho một người bạn tập nghe thí nghiệm 1996, cả phần được lẫn phần chưa đo.</p>',
    '<p>Mở mạng xã hội, đếm trong mười tài khoản thể hình bạn theo dõi, bao nhiêu người nói rõ mình có dùng thuốc hay không.</p>',
    '<p>Đọc bản tóm tắt nghiên cứu năm 2025 về đột tử ở vận động viên thể hình. Tìm một điều nghiên cứu ấy <b>không</b> chứng minh được.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Bài này để hiểu rủi ro, không phải hướng dẫn sử dụng. Bài cố ý không nêu tên thuốc hay liều.</li><li>Đang hoặc từng dùng: đi khám nội tiết hay nam khoa và nói thật. Đừng tự ngừng, tự thêm thuốc theo lời người bán.</li><li>Đau ngực, khó thở, tim đập loạn, yếu liệt, ngất: gọi <b>115</b> ngay, kể cả khi trông rất khỏe.</li><li>Buồn chán nặng, có ý nghĩ tự hại: nói ngay với người thân và đến cơ sở y tế gần nhất, hoặc gọi 115.</li></ul>',
  next: [
    ['Mặc cảm cơ bắp: khi gương nói dối', 'Vì sao người to nhất phòng vẫn thấy mình nhỏ.'],
    ['Đọc nhãn thực phẩm bổ sung', 'Dấu kiểm nghiệm nào đáng tin, chữ nào chỉ để bán hàng.'],
    ['Khám gì trước khi tập nặng?', 'Huyết áp, tiền sử gia đình, và khi nào cần siêu âm tim.']
  ]
};
window.GUIDE.deep = {
  thuoc: [
    ['Số liệu: thí nghiệm New England Journal of Medicine, 1996', '<table class="mini"><tr><th>Sau 10 tuần</th><th>Giả dược, không tập</th><th>Thuốc, không tập</th><th>Thuốc và tập</th></tr><tr><td>Diện tích cơ đùi trước</td><td>−131 mm²</td><td>+607 mm²</td><td>+1.174 mm²</td></tr><tr><td>Đẩy ngực</td><td>−1 kg</td><td>+9 kg</td><td>+22 kg</td></tr><tr><td>Squat</td><td>+3 kg</td><td>+16 kg</td><td>+38 kg</td></tr></table><p>Còn nhóm thứ tư, giả dược và có tập; bản tóm tắt của bài báo không in số của nhóm này nên bảng để trống, thay vì đoán.</p>']
  ],
  tim: [
    ['Số liệu: 140 người tập tạ, 34 – 54 tuổi', '<table class="mini"><tr><th>Phân suất tống máu</th><th>Trung bình</th></tr><tr><td>Không dùng (54 người)</td><td>63%</td></tr><tr><td>Từng dùng từ 2 năm (86 người)</td><td>52%</td></tr><tr><td>Trong đó đang dùng (58)</td><td>49%</td></tr><tr><td>Trong đó đã ngừng (28)</td><td>58%</td></tr></table><p>Baggish và cộng sự, tạp chí Circulation, 2017.</p>']
  ],
  chet: [
    ['Cơ chế: đọc con số “gấp 2,81 lần” cho đúng', '<div class="calc">Nhóm dùng thuốc: 33 người mất trong 1.189, tức khoảng 28 trên 1.000.<br>Nhóm so sánh: 578 trong 59.450, tức khoảng 10 trên 1.000.<br>28 ÷ 10 ≈ 2,8.</div><p>Vẫn có 972 trên 1.000 người dùng thuốc còn sống sau 11 năm, và đó là lý do ai cũng có thể chỉ vào một người quen “dùng mãi có sao đâu”. Rủi ro là chuyện của cả nhóm, không phải của người bạn quen.</p>'],
    ['Tranh luận: công khai hay im lặng?', '<p class="debate"><b>Nên công khai:</b> người nổi tiếng nói thật thì người trẻ thôi so sánh sai và chịu đi khám. <b>Lo ngại:</b> nói nhiều quá lại thành bình thường hóa, thành quảng cáo. Nhiều bác sĩ chọn lối giữa: nói thật về tác hại, không hướng dẫn cách dùng, và không xua đuổi người đã lỡ dùng. Bài này viết theo lối ấy.</p>']
  ],
  tinh: [
    ['Số liệu: một năm ở Haarlem, Hà Lan', '<table class="mini"><tr><th>Thời điểm</th><th>Kết quả</th></tr><tr><td>Đang dùng</td><td>77% có tổng số tinh trùng dưới 40 triệu</td></tr><tr><td>3 tháng sau khi ngừng</td><td>Testosterone trung bình đã như ban đầu; tinh trùng vẫn thấp hơn khoảng 62 triệu</td></tr><tr><td>1 năm sau khi bắt đầu</td><td>34% vẫn dưới 40 triệu; 11% testosterone vẫn thấp</td></tr></table><p>Smit và cộng sự, Human Reproduction, 2021. Nhóm tác giả lưu ý: người đã dùng nhiều trước đó có thể hồi phục kém hơn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Thể hình <b>có kiểm tra doping</b> (hay gọi là natural) mạnh nhất ở <b>Mỹ, Anh, Úc và Hàn Quốc</b>. Ở Đan Mạch, chính phòng tập phong trào cũng có thể bị kiểm tra; nhờ vậy mới có nghiên cứu nêu trong bài.</p>',
    '<p>Vì sao cần giải riêng? Vì đứng chung một sân khấu thì người không dùng thuốc gần như không có cửa. Tách ra, mắt giám khảo và khán giả được chỉnh lại theo cơ thể thật. Ở Việt Nam, giải mang tên “natural” còn ít; vận động viên đội tuyển thì chịu quy định doping của đại hội họ tham dự.</p>',
    '<p>Đừng tin chữ “natural” một cách máy móc. Hãy hỏi: thử nước tiểu hay chỉ hỏi miệng, thử bao nhiêu người, có thử ngoài mùa thi không, danh sách vi phạm có công bố không. Câu trả lời cho biết giải nghiêm tới đâu.</p>'
  ],
  events: [
    ['NPC World Natural Championships', '14–15/5/2027', 'Pittsburgh, Mỹ', 'trang npcnewsonline.com; tìm tên giải trên YouTube'],
    ['Natural Olympia (INBA/PNBA)', 'tháng 11 hằng năm (2026: 12/11)', 'Las Vegas, Mỹ', 'trang naturalbodybuilding.com; ngày 2027 xem ở đó'],
    ['WNBF World Championships', 'cuối năm, xem lịch chính thức', 'Mỹ', 'trang worldnaturalbb.com']
  ]
};
})();
