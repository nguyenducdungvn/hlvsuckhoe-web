/* Nội dung bài "Teqball cho người mới" – khung ở js/guide.js, minh họa ở stage-teqball.js
   Viết 22/12/2026. Asiad 2026 theo VnExpress, Thanh Niên, Tuổi Trẻ, Wikipedia; luật theo FITEQ; số đo bàn, lịch sử theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'teqball-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: tấm huy chương không ai chờ', t: [
    '<p>Aichi, Nhật Bản, 20/9/2026, ngày đầu tiên của Asiad. Cả đoàn Việt Nam 498 người chưa ai có huy chương. Tấm đầu tiên tới từ một môn mà nhiều người ở nhà phải hỏi lại tên: <b>teqball</b>.</p><p><b>Nguyễn Hoàng Minh Tân</b> và <b>Trịnh Gia Nghi</b> thắng đôi Ấn Độ 12 – 9, 12 – 6.' + C('asiad', 'Xem hai ván') + '</p>',
    '<p>Hai người mới chuyển sang từ đá cầu và cầu mây. Trước đó một trận, họ thua Thái Lan 0 – 2. Đội đi bằng tiền xã hội hóa. Gia Nghi nói: “Vui quá. Không ngờ lại có huy chương.”</p>',
    '<p>Môn này sinh năm 2014, từ một chuyện rất vụn. Một người Hungary đá bóng trên bàn bóng bàn, và bực mình vì bóng nảy không về phía ai cả. Ông <b>bẻ cong</b> cái bàn.' + C('phang', 'Bàn phẳng') + C('cong', 'Bàn cong') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ba lần chạm', t: [
    '<p>Đùi đỡ, đầu nâng, chân sút. Ba tiếng “bụp” rất khẽ, rồi một tiếng “cốp” trên mặt bàn.' + C('bacham', 'Xem') + '</p>',
    '<p>Bạn có ba lần chạm, và không được dùng <b>cùng một chỗ</b> trên người hai lần liền. Cái luật nhỏ ấy bắt ai cũng phải chơi bằng cả người.</p>',
    '<p>Không ai chạm vào ai, không ai chạm vào bàn. Hai người đứng cách nhau ba mét, và quả bóng đi vòng quanh cơ thể họ như có dây buộc. Cầu thủ giỏi nào thử lần đầu cũng cười, vì nó khó hơn họ tưởng.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: sáu điều', t: [
      '<ul><li>Bóng đá cỡ 5, bơm hơi non.</li><li>Đỡ và trả bóng trong <b>tối đa ba chạm</b>.' + C('bacham', 'Xem') + '</li><li>Mọi chỗ trên người đều được, trừ <b>tay và cánh tay</b>.</li><li>Không chạm hai lần liền bằng cùng một chỗ.' + C('haidui', 'Lỗi') + '</li><li>Không chạm vào bàn, không chạm vào đối thủ.</li><li>Ván 12 điểm, thắng hai ván là thắng trận.</li></ul>',
      '<p>Giao bóng có <b>hai lần thử</b>. Đổi giao sau mỗi hai điểm theo bản luật hiện hành của liên đoàn. Bóng trúng cạnh bàn thì đánh lại.</p><p>Đánh đôi: vẫn ba chạm cho cả đội, và phải <b>chuyền cho nhau</b> ít nhất một lần.' + C('danhdoi', 'Xem') + '</p>',
      '<p>Cũng không được trả bóng sang bằng cùng một chỗ hai lần liên tiếp: lần trước kết bằng đầu thì lần này phải kết bằng thứ khác. Mỗi ván, mỗi bên còn bị giới hạn hai cú đập làm bóng bay ra khỏi khu vực thi đấu. Luật ấy giữ cho pha bóng dài ra, thay vì ai khỏe thì đập.</p>'
    ] },
    ban: { title: 'Cái bàn cong làm được gì', t: [
      '<p>Dài 3 mét, rộng 1,7 mét. Ở giữa cao 76 phân, hai đầu thấp dần còn 56,5 phân. Lưới cao 14 phân.</p><p>Bóng rơi thẳng xuống bàn phẳng thì nảy thẳng lên. Rơi xuống bàn cong thì <b>nảy về phía người đỡ</b>.' + C('cong', 'So hai bàn') + '</p>',
      '<p>Càng gần cuối bàn, mặt càng dốc, bóng càng nảy ra xa. Càng sát lưới, bóng nảy gần như thẳng đứng, và người đỡ phải chạy lên.' + C('satluoi', 'Rơi sát lưới') + '</p>',
      '<p>Vì vậy cú đánh khó đỡ nhất không phải cú mạnh nhất. Nó là cú rơi ở chỗ mà mặt bàn đẩy bóng đi khác hướng bạn đang đứng chờ.</p>'
    ] },
    cham: { title: 'Ba chạm: đỡ, dựng, đánh', t: [
      '<ul><li><b>Chạm một</b>: đỡ cho bóng chậm lại. Đùi hoặc ngực dễ nhất.</li><li><b>Chạm hai</b>: dựng bóng lên cao, trước mặt.</li><li><b>Chạm ba</b>: trả sang.' + C('bacham', 'Xem') + '</li></ul>',
      '<p>Người mới hay vội trả sau một chạm. Cứ dùng đủ ba. Bóng dựng cao hơn đầu một gang là đủ thời gian đổi chân trụ.</p>',
      '<p>Người giỏi giấu ý định ở chạm hai. Dựng ngắn thì đối thủ chờ cú bỏ nhỏ, dựng cao thì họ lùi chờ cú đập, rồi cả hai lần đều làm ngược lại. Dân cầu mây và đá cầu vào môn này nhanh vì họ đã có sẵn chạm hai.</p>'
    ] },
    vaogiao: { title: 'Giao bóng và cú đập', t: [
      '<p>Đứng sau vạch, tung bóng lên và đá sang. Bóng phải chạm phần bàn bên kia. Hỏng lần một thì còn lần hai.' + C('giaobong', 'Xem') + '</p>',
      '<p>Theo luật hiện hành, lần thử thứ hai phải dùng một chỗ <b>không phải bàn chân</b>: đầu, đùi, ngực. Vì vậy người ta liều ở lần một.</p>',
      '<p>Cú đập bằng chân từ trên cao là cú đắt vé nhất, và cũng là cú sai nhiều nhất. Hãy đếm trong một trận: số điểm ghi được nhờ đập so với số điểm mất vì đập hỏng. Ở mức phong trào, hai con số ấy thường làm người ta thôi đập.' + C('dap', 'Cú đập') + '</p>'
    ] },
    dna: { title: 'Vì sao Đông Nam Á giỏi môn này', t: [
      '<p>Ở Asiad 2026, <b>bốn trong năm</b> tấm vàng teqball về Đông Nam Á: ba của Thái Lan, một của Myanmar. Cả vùng lấy 11 trên 20 huy chương.</p>',
      '<p>Thái Lan đưa người cầu mây sang tập, và có liên đoàn riêng từ 2020. Việt Nam chưa có liên đoàn quốc gia, nhưng đã đăng cai hai sự kiện của liên đoàn quốc tế năm 2024 ở TP.HCM.</p>',
      '<p>Đá cầu, cầu mây, bóng đá phủi: ba thứ ấy cộng lại gần như là teqball. TP.HCM đã đưa bàn và bóng về một số trung tâm thể thao phường, xã. Nếu nhà bạn có đứa trẻ tâng cầu giỏi, đây là một cánh cửa còn rất ít người đứng chờ.</p>'
    ] },
    batdau: { title: 'Bắt đầu: chưa cần mua bàn', t: [
      '<ul><li>Tập <b>tâng bóng đổi chỗ</b>: đùi, chân, đầu, đùi. Mười lần không rơi là khá rồi.</li><li>Bơm bóng non hơn bình thường.</li><li>Tìm bàn ở trung tâm thể thao, một số sân futsal và khu nghỉ.</li></ul>',
      '<p>Không có bàn cong thì kê bàn bóng bàn cũ cũng vui, chỉ là bạn sẽ hiểu ngay vì sao người ta phải bẻ cong nó.' + C('phang', 'Bàn phẳng') + '</p>',
      '<p>Lịch tập một tuần cho người mới: ba buổi, mỗi buổi 40 phút; nửa đầu tâng đổi chỗ, nửa sau đánh với một người và <b>bắt buộc dùng đủ ba chạm</b>. Tuần thứ ba hãy thử giao bóng. Tuần thứ sáu hãy thử đập.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Teq</b>: tên cái bàn cong.</li><li><b>Chạm</b>: một lần bóng chạm người.</li><li><b>Giao bóng</b>: có hai lần thử.' + C('giaobong', 'Xem') + '</li></ul>',
      '<ul><li><b>Edge ball</b>: bóng trúng cạnh bàn, đánh lại.</li><li><b>Smash</b>: cú đập.' + C('dap', 'Xem') + '</li><li><b>FITEQ</b>: liên đoàn quốc tế.</li></ul>',
      '<ul><li><b>Teqvoly, teqis, teqpong</b>: chơi cùng bàn ấy nhưng bằng tay, vợt tennis, vợt bóng bàn.</li><li><b>Para teqball</b>: dành cho người khuyết tật.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'da-phui', name: 'Dân đá phủi', icon: '⚽', intro: 'Tôi tâng được trăm quả. Lên bàn này được bốn.', order: ['luat', 'cham', 'ban', 'vaogiao', 'dna', 'batdau', 'thuatngu'],
      notes: { luat: 'Hai đùi khác nhau, trái phải tính là hai chỗ. Tôi mừng hết sức khi biết điều này.', cham: 'Bóng non hơi. Đá như ngoài sân là nó bay khỏi hàng rào.' } },
    { id: 'cau-may', name: 'Người chơi cầu mây, đá cầu', icon: '🪶', intro: 'Bóng to gấp mấy lần. Nhưng cổ chân tôi nhận ra ngay.', order: ['dna', 'cham', 'vaogiao', 'luat', 'ban', 'batdau', 'thuatngu'],
      notes: { vaogiao: 'Cú đập thì tôi có sẵn. Cái phải học là đỡ bằng ngực.', dna: 'Người Thái đi trước mình sáu năm. Chỉ sáu năm thôi.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Không ai va vào ai. Vợ tôi đồng ý ngay.', order: ['batdau', 'luat', 'ban', 'cham', 'dna', 'vaogiao', 'thuatngu'],
      notes: { batdau: 'Trẻ nhỏ dùng bóng nhẹ, hạn chế đánh đầu.', ban: 'Mép bàn bằng gỗ cứng, ngang đùi người lớn, ngang mặt trẻ con. Để ý chỗ đó.' } },
    { id: 'khan-gia', name: 'Người xem Asiad', icon: '📺', intro: 'Tôi tưởng họ biểu diễn. Hóa ra là chung kết.', order: ['luat', 'ban', 'dna', 'cham', 'vaogiao', 'batdau', 'thuatngu'],
      notes: { luat: 'Đếm chạm: một, hai, ba. Đếm được một ván là bạn thành trọng tài.', dna: 'Tìm lại trận bán kết với Thái Lan mà xem. Thua, nhưng xem để hiểu khoảng cách.' } },
    { id: 'hlv', name: 'Huấn luyện viên bóng đá', icon: '📋', intro: 'Tôi đặt một bàn cạnh sân. Chạm bóng một của cả đội khá lên.', order: ['cham', 'batdau', 'ban', 'luat', 'vaogiao', 'dna', 'thuatngu'],
      notes: { cham: 'Cầu thủ của tôi thôi sợ chân trái.', batdau: 'Mười phút khởi động, chia đội, thua thì nhặt bóng. Không ai kêu chán.' } }
  ],
  close: { title: 'Lời kết: trở lại Aichi', verb: 'chạm', t: [
    '<p>12 – 9, rồi 12 – 6. Huy chương đầu tiên của cả đoàn.' + C('asiad', '▸ Xem lại') + '</p>',
    '<p>Minh Tân nói rất hạnh phúc khi mang về tấm huy chương đầu tiên cho đất nước ở Asiad 20. Sau hai tuần, đoàn có nhiều tấm lớn hơn. Nhưng tấm đầu tiên thì chỉ có một.</p>',
    '<p>Người ta hay bỏ một trò chơi vì cái bàn không hợp. Có một người đã không bỏ. Anh ta nhìn cái bàn một lúc lâu, rồi nghĩ: hay là mình bẻ nó.' + C('cong', '▸ Bẻ cong') + '</p>'
  ], challenge: [
    '<p>Bấm “Bàn phẳng” rồi “Bàn cong”. Bóng rơi cùng một chỗ. Nó nảy ra cách nhau bao xa?</p>',
    '<p>Tâng đùi – chân – đầu – đùi, không lặp chỗ. Bạn được mấy vòng?</p>',
    '<p>Xem một ván đôi. Đội nào chuyền cho nhau ở chạm một, đội nào ở chạm hai? Ai ghi điểm nhiều hơn?</p>'
  ] },
  warn: '<p><b>Trước khi chơi</b></p><ul><li>Chừa quanh bàn ít nhất vài mét. Sàn khô, giày đế bằng.</li><li>Khởi động háng và đùi sau kỹ: cú đập chân cao là chỗ người ta căng cơ.</li><li>Trẻ em hạn chế đánh đầu, dùng bóng nhẹ và non hơi.</li><li>Không nhảy lên bàn. Gập bàn thì hai người lớn làm.</li></ul>',
  next: [
    ['Cầu mây', 'Cú lộn người mà teqball đi mượn.'],
    ['Đá cầu', 'Bài tập tâng hay nhất, giá mười nghìn.'],
    ['Futsal', 'Chạm bóng trong không gian hẹp.']
  ]
};
window.GUIDE.deep = {
  ban: [
    ['Phép tính: bàn cong đẩy bóng đi bao xa', '<div class="calc">độ dốc tại chỗ cách lưới 1,2 m ≈ 11,8 độ<br>bóng rơi thẳng → nảy lệch 2 × 11,8 = 23,6 độ<br>nảy cao 60 cm rồi rơi xuống: đi ngang chừng 1 m</div><p>Trên bàn phẳng, con số ấy là 0. Chúng tôi coi mặt bàn cong đều hình vòm từ 76 xuống 56,5 cm và bỏ qua xoáy, nên đây là ước lượng.</p>']
  ],
  dna: [
    ['Lịch sử: ba người Hungary và Ronaldinho', '<p>Ông Gábor Borsányi nghĩ ra cái bàn cong, cùng György Gattyán và Viktor Huszár lập nên môn này năm 2014. Tháng 10/2016, Ronaldinho đứng ra giới thiệu ở Budapest. Giải thế giới có từ 2017. Asiad 2026 là lần đầu teqball có huy chương chính thức ở đại hội châu Á.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Thái Lan</b>, Hungary, Romania, Brazil, Myanmar. Việt Nam đang ở nhóm khá của châu Á.</p>',
    '<p>Giải thế giới 2026 diễn ra ở Budapest từ 1 tới 6/12, khoảng 150 người của 42 nước, năm nội dung. Kênh YouTube <b>TEQ TV</b> chiếu trực tiếp và để lại bản ghi.</p>',
    '<p>Năm nội dung: đơn nam, đơn nữ, đôi nam, đôi nữ, đôi nam nữ. Ở Asiad, Hàn Quốc lấy đơn nam, Myanmar lấy đơn nữ, ba nội dung đôi đều về Thái Lan. Muốn học đánh đôi thì xem người Thái.</p>'
  ],
  events: [
    ['Xem lại giải thế giới 2026', '1 – 6/12/2026', 'Budapest', 'TEQ TV trên YouTube'],
    ['World Series 2027', 'nhiều chặng trong năm; lịch đầy đủ chưa thấy công bố', 'nhiều nước, thường có Thái Lan', 'TEQ TV, trang fiteq.org'],
    ['Xem lại tranh huy chương đồng Asiad', '20/9/2026', 'Aichi – Nagoya', 'tìm “teqball Minh Tân Gia Nghi”']
  ]
};
})();
