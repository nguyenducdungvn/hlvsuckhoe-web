/* Nội dung bài "Ném đĩa cho người mới: làm bạn với gió ngược" – khung ở js/guide.js, minh họa ở stage-nem-dia.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nem-dia-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cánh đồng lộng gió ở Oklahoma', t: [
    '<p>Ngày 13/4/2025, ở một bãi ném giữa đồng cỏ thị trấn Ramona, nước Mỹ. Không khán đài, không mái che, chỉ có gió. Mykolas Alekna, 22 tuổi, ném chiếc đĩa hai ký đi <b>75,56 mét</b>.' + C('ramona', 'Xem sáu lần ném') + '</p>',
    '<p>Quả đầu tiên của anh đã là 72,21 mét. Quả thứ năm phá kỷ lục thế giới. Cũng ở bãi ấy hôm ấy, mười một người khác ném xa nhất đời mình.' + C('ramona', 'Sáu quả của Alekna') + '</p>',
    '<p>Người ta kéo nhau tới Ramona vì gió ở đó thổi mạnh, và thổi <b>ngược</b>. Nghe vô lý: ném ngược gió mà xa hơn. Bài này giải thích vì sao.' + C('nguoc', 'Bật gió ngược') + C('xuoi', 'Bật gió xuôi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: bức tượng biết chuyển động', t: [
    '<p>Bạn đã thấy môn này trước khi biết tên nó: bức tượng người ném đĩa của Myron, làm cách đây gần hai nghìn năm trăm năm. Người Hy Lạp thấy ở đó cơ thể đẹp nhất ngay <b>trước</b> khi nó bung ra.</p>',
    '<p>Người ném ngày nay xoay một vòng rưỡi. Đĩa rời tay còn tự quay tít, nhờ vậy nó nằm yên trên không như một con thuyền nhỏ.' + C('lang', 'Đường bay không gió') + '</p>',
    '<p>Đĩa bay hay là đĩa <b>không lắc</b>. Nó lên, nằm nghiêng, trôi một quãng tưởng như không chịu rơi, rồi sà xuống. Người ném biết kết quả từ lúc ngón trỏ rời vành đĩa.' + C('nguoc', 'Trôi') + '</p>'
  ] },
  blocks: {
    gio: { title: 'Vì sao thích gió ngược', t: [
      '<p>Chiếc đĩa là một cái <b>cánh</b>. Gió thổi ngược làm không khí lùa qua cánh nhanh hơn, và nâng nó lên lâu hơn. Giống diều: phải chạy ngược gió diều mới lên.' + C('nguoc', 'Ngược gió') + C('lang', 'Lặng gió') + '</p>',
      '<p>Trong mô hình của bài, cùng một cú ném: lặng gió được khoảng 67 mét, gió ngược 8 m/s được khoảng 73. Gió xuôi thì ngắn đi.' + C('xuoi', 'Gió xuôi') + '</p>',
      '<p>Nhưng cánh dựng quá thì thành tấm chắn. Đĩa ngửa nhiều so với luồng gió sẽ <b>mất lực nâng</b>, sức cản tăng vọt. Gió càng ngược càng phải ném thấp và phẳng.' + C('ngua', 'Ngửa đĩa quá tay') + C('phang', 'Đĩa phẳng') + '</p>'
    ] },
    dongtac: { title: 'Một vòng rưỡi', t: [
      '<p>Đứng quay lưng về hướng ném. Vung đĩa, xoay một vòng rưỡi trên hai chân thay nhau, rồi buông. Đĩa rời tay qua <b>ngón trỏ</b>, nên nó tự quay.' + C('phang', 'Xem cú ném') + '</p>',
      '<p>Tay ném đi <b>sau cùng</b>. Chân và hông xoay trước, kéo căng người như dây cung, đĩa bị bỏ lại phía sau. Người mới hay làm ngược: vung tay thật mạnh ngay từ đầu.</p>',
      '<p>Xoay để làm gì? Để đĩa đi một quãng đường dài trước khi buông. Đứng yên ném thì ngắn hơn hẳn. Cái giá là canh thời điểm: buông lệch vài phần trăm giây là chệch cả chục độ.' + C('quat', 'Buông lệch') + '</p>'
    ] },
    luat: { title: 'Luật: vòng, lồng, hình quạt', t: [
      '<ul><li>Vòng ném rộng <b>2,50 m</b>, có lồng lưới bao quanh.</li><li>Đĩa nam 2 kg, nữ 1 kg.</li><li>Đĩa phải rơi trong hình quạt.' + C('quat', 'Ngoài quạt là hỏng') + '</li></ul>',
      '<p>Chạm vào mép vòng hay ra trước khi đĩa rơi là hỏng. Ra phải ra bằng nửa sau. Hình quạt rộng 34,92 độ, cứ 10 mét thì hai mép cách nhau 6 mét, nên trọng tài dùng thước dây là vẽ được.' + C('quat', 'Hình quạt') + '</p>',
      '<p>Kỷ lục chạy 100 mét và nhảy xa chỉ được công nhận khi gió xuôi không quá 2 m/s. Ném đĩa <b>không có giới hạn nào</b> về gió. Đó là gốc của cuộc cãi nhau ở Ramona.' + C('ramona', 'Ramona') + '</p>'
    ] },
    kyluc: { title: 'Xa tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam, 2 kg</td><td>75,56 m</td><td>55,17 m</td></tr><tr><td>Nữ, 1 kg</td><td>76,80 m</td><td>*</td></tr></table><p>* Lê Thị Cẩm Dung ném 49,34 m, huy chương đồng SEA Games 33. Kỷ lục nam là của Đỗ Tấn Trưởng, năm 2019.</p>',
      '<p>Trước Alekna, kỷ lục 74,08 mét của Jürgen Schult đứng từ 1986 tới 2024. Alekna phá nó cũng ở Ramona, với 74,35. Cha anh, Virgilijus, hai lần vô địch Olympic.' + C('ramona', 'Năm sau') + '</p>',
      '<p>Lạ là anh chưa có vàng Olympic. Paris 2024 thuộc về Roje Stona của Jamaica, giải thế giới 2025 thuộc về Daniel Ståhl. Trong sân vận động có khán đài, gió yếu và quẩn, ném xa kỷ lục khó hơn nhiều.</p>'
    ] },
    thu: { title: 'Muốn thử: chiếc đĩa mềm', t: [
      '<p>Bắt đầu bằng <b>đĩa cao su</b> 600 g tới 1 kg, trên bãi cỏ rộng, không ai đứng trước. Đứng ngang, vung tay thẳng, buông ở ngang vai. Chỉ cần đĩa quay đều, chưa cần xa.' + C('phang', 'Đĩa phẳng') + '</p>',
      '<ul><li>Tập lăn đĩa trên cỏ cho nó đi thẳng: học được cách đĩa rời ngón trỏ.</li><li>Ném đứng tại chỗ hai tuần rồi hãy xoay.</li><li>Đĩa lắc là do buông bằng cả bàn tay. Để nó lăn khỏi ngón trỏ.</li></ul>',
      '<p>Tập xoay thì bỏ đĩa ra, tập chân không trước. Chưa thuộc chân mà cầm đĩa xoay là đĩa bay đi đâu không ai biết, kể cả bạn.' + C('quat', 'Đi đâu không ai biết') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Vành đĩa</b>: viền kim loại, chỗ ngón tay móc vào.</li><li><b>Lồng ném</b>: lưới chữ U che ba phía.</li></ul>',
      '<ul><li><b>Lực nâng</b>: phần lực của gió đẩy đĩa lên.</li><li><b>Hình quạt</b>: khu đĩa được rơi.</li></ul>',
      '<ul><li><b>Góc tới</b>: góc giữa mặt đĩa và luồng gió đập vào nó.</li><li><b>Thất tốc</b> (stall): góc tới lớn quá, lực nâng sụp. Với đĩa, khoảng dưới 30 độ một chút.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Sao họ lại chờ? Lặng gió thì ném đi chứ.', order: ['gio', 'dongtac', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { gio: 'Họ chờ đúng một cơn gió ngược. Nhìn lá cờ nhỏ đầu sân, đừng nhìn người ném.', luat: 'Mỗi người có một phút. Chờ gió quá thì mất lượt.' } },
    { id: 'phi-cong', name: 'Người chơi diều', icon: '🪁', intro: 'Tôi biết gió. Tôi chưa biết đĩa.', order: ['gio', 'thu', 'dongtac', 'kyluc', 'luat', 'thuatngu'],
      notes: { gio: 'Diều dựng đứng thì sụp. Đĩa cũng vậy, chỉ khác là không có dây để giật lại.', thu: 'Diều có đuôi để khỏi lắc. Đĩa thì quay để khỏi lắc.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🥏', intro: 'Tôi ném bằng tai: vành đĩa rời ngón tay kêu một tiếng, tôi biết ngay.', order: ['dongtac', 'gio', 'kyluc', 'luat', 'thu', 'thuatngu'],
      notes: { dongtac: 'Muốn nhanh ở cuối thì phải chịu chậm ở đầu. Câu này tôi mất ba năm mới tin.', kyluc: 'Kỷ lục ở đồng cỏ là một chuyện, huy chương trong sân kín là chuyện khác. Tôi muốn cả hai.' } },
    { id: 'giao-vien', name: 'Thầy giáo thể dục', icon: '🧑‍🏫', intro: 'Một cái đĩa sắt, ba mươi học sinh. Tôi không ngủ được.', order: ['thu', 'luat', 'dongtac', 'gio', 'kyluc', 'thuatngu'],
      notes: { thu: 'Đĩa cao su, đứng một hàng, ném cùng lúc, nhặt cùng lúc. Không ngoại lệ.', dongtac: 'Cho các em ném vòng nhựa trước. Cùng một động tác, không ai sợ.' } },
    { id: 'nha-su', name: 'Người mê sử', icon: '🏺', intro: 'Tôi tới vì bức tượng.', order: ['kyluc', 'dongtac', 'gio', 'luat', 'thu', 'thuatngu'],
      notes: { dongtac: 'Người xưa có xoay không thì chưa ai chắc. Tượng chỉ giữ lại một khoảnh khắc.', kyluc: 'Al Oerter thắng bốn Olympic liền từ 1956 tới 1968, lần nào cũng không phải người được đoán thắng.' } }
  ],
  close: { title: 'Lời kết: trở lại cánh đồng', verb: 'xem', t: [
    '<p>Sáu quả của Alekna hôm ấy: quả ngắn nhất cũng 70,32 mét. Không phải một cơn gió may.' + C('ramona', '▸ Xem lại sáu quả') + '</p>',
    '<p>Giờ bạn biết vì sao anh tới nơi lộng gió, và vì sao chỉ gió thôi chưa đủ: đĩa phải nằm phẳng.' + C('nguoc', '▸ Gió ngược') + C('ngua', '▸ Đĩa ngửa') + '</p>',
    '<p>Gió ngược với đa số chúng ta là chuyện bực mình. Với người ném đĩa, đó là thứ họ lái xe cả ngày để tìm. Khác nhau ở chỗ cầm cái cánh nghiêng thế nào.' + C('ramona', '▸ 75,56 mét') + '</p>'
  ], challenge: [
    '<p>Ra bãi cỏ có gió, ném đĩa nhựa đồ chơi theo gió rồi ngược gió, mỗi bên năm lần. Bên nào đĩa ở trên không lâu hơn?</p>',
    '<p>Ném năm lần giữ đĩa phẳng, năm lần ngửa đĩa lên. Đếm bước chân tới chỗ rơi. Chênh bao nhiêu?</p>',
    '<p>Bạn là người viết luật. Ném đĩa có nên có giới hạn gió không? Viết luật của bạn trong ba câu, rồi thử tự bẻ nó.</p>'
  ] },
  warn: '<p><b>Trước khi ném</b></p><ul><li>Chỉ ném khi phía trước và <b>hai bên</b> trống người. Đĩa tuột tay bay ngang rất hay gặp.</li><li>Người xem đứng sau lồng lưới, không dựa vào lưới.</li><li>Đi nhặt đĩa cùng lúc, đi bộ, không ném trả lại.</li><li>Đĩa trúng đầu: để nạn nhân nằm yên, theo dõi tỉnh táo, gọi 115.</li></ul>',
  next: [
    ['Ném lao', 'Cũng là chuyện của gió, và một lần luật phải đổi cây lao.'],
    ['Ném tạ xích', 'Xoay ba, bốn vòng thay vì một vòng rưỡi.'],
    ['Dù lượn', 'Một cái cánh lớn hơn, chở được cả bạn.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Cơ chế: 8 m/s gió đáng bao nhiêu', '<div class="calc">Đĩa rời tay khoảng 25 m/s. Lực nâng tỉ lệ với bình phương tốc độ gió lùa qua đĩa.<br>Lặng gió: 25 × 25 = 625.<br>Gió ngược 8 m/s: 33 × 33 = 1089, gấp 1,7 lần.<br>Gió xuôi 8 m/s: 17 × 17 = 289, chưa bằng một nửa.</div><p>Sức cản cũng tăng theo cùng tỉ lệ, nên gió ngược mạnh mãi thì hết lợi. Con số mét trong hình là của mô hình, dùng hệ số khí động gần đúng.</p>'],
    ['Tranh luận: “doping thời tiết”?', '<p class="debate"><b>Phía chê:</b> kỷ lục phải so được với nhau; chọn đồng cỏ có gió đẹp để ném thì so với ai. Một cây bút thể thao Thụy Điển gọi đó là doping bằng thời tiết. <b>Phía bênh:</b> gió ở đó ai cũng có như nhau, và người ném vẫn phải biết dùng. Liên đoàn thế giới nói luật không đặt giới hạn gió cho môn này, kỷ lục hợp lệ. Đo gió cho một vật bay 70 mét cũng khó: đo ở đâu, cao bao nhiêu?</p>']
  ],
  dongtac: [
    ['Lịch sử: từ tượng đá tới vòng ném', '<p>Ném đĩa có trong năm môn phối hợp của Hy Lạp cổ, rồi biến mất. Thập niên 1870, thầy giáo Christian Georg Kohlrausch ở Magdeburg, Đức, dựng lại nó cho học trò. Năm 1900, František Janda-Suk của Bohemia đem kiểu xoay cả người ra Olympic và được bạc. Nữ có nội dung này từ Olympic 1928.</p>']
  ],
  kyluc: [
    ['Vì sao nữ ném xa hơn nam', '<p>Đĩa nữ 1 kg, đĩa nam 2 kg. Cầm vật nhẹ bằng một nửa, tốc độ rời tay cao hơn, và gió nâng nó dễ hơn. Kỷ lục nữ 76,80 mét của Gabriele Reinsch có từ 1988, thời Đông Đức, khi chương trình doping nhà nước đang chạy. Nó vẫn nằm trong sách.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Nam mạnh nhất là <b>Lithuania, Thụy Điển, Đức, Úc, Jamaica</b>; nữ là <b>Mỹ</b> với Valarie Allman. Ở <b>Việt Nam</b>, ném đĩa tập nhiều ở các trung tâm thể thao tỉnh và Đại hội Thể thao toàn quốc.</p>',
    '<p>Muốn xem ném xa kỷ lục thì tìm các giải nhỏ mùa xuân ở Mỹ, thường phát trực tuyến. Muốn xem kịch tính thì xem Olympic và giải thế giới, nơi gió không giúp ai.</p>',
    '<p>Một chiếc đĩa cao su rẻ và bền, bãi cỏ thì trường quê nào cũng có. Thứ thiếu là người dạy và cái lưới. Vì vậy ở ta đĩa thường tới tay các em khá muộn.</p>'
  ],
  events: [
    ['Các giải ném ở Ramona', 'tháng 4 hằng năm', 'Oklahoma, Mỹ', 'phát trực tuyến; tìm “Oklahoma Throws Series”'],
    ['Diamond League', 'tháng 5 – 8/2027', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
