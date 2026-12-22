/* Nội dung bài "Sambo và kurash cho người mới" – khung ở js/guide.js, minh họa ở stage-sambo-kurash.js
   Viết 22/12/2026. Luật kurash theo IKA; luật sambo bản 2022 và lịch sử theo Wikipedia; kết quả của Việt Nam theo VOV, Cục Thể dục thể thao. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'sambo-kurash-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người mang judo về Moskva', t: [
    '<p>Tokyo, tháng 10/1911. Một cậu trai mồ côi sinh ở đảo Sakhalin, tên <b>Vasili Oshchepkov</b>, được nhận vào Kodokan, nhà của judo. Cậu học tới nhị đẳng, hiếm người nước ngoài nào khi ấy làm được.' + C('oshchepkov', 'Xem') + '</p>',
    '<p>Ông đem môn ấy về Moskva dạy, trộn thêm các kiểu vật của nhiều dân tộc. Tháng 10/1937 ông bị bắt, bị nghi làm gián điệp cho Nhật, và mất trong tù cùng tháng. Năm sau, môn ông góp tay dựng nên được công nhận là môn thể thao. Tên ông thì mãi về sau mới được nhắc lại.</p>',
    '<p>Môn ấy là <b>sambo</b>. Cách đó mấy nghìn cây số, ở Uzbekistan, người ta quật nhau trong đám cưới từ rất lâu rồi mà không cần ai công nhận. Môn đó là <b>kurash</b>. Bài này kể cả hai, vì chúng cùng bắt đầu bằng việc nắm áo nhau.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nắm áo nhau tử tế', t: [
    '<p>Hai người nắm cổ áo nhau mà không ai giận ai. Tôi nghĩ ngoài đời ta làm việc đầu rất giỏi, việc sau thì chưa.' + C('aokurash', 'Xem chào') + '</p>',
    '<p>Kurash đẹp ở chỗ <b>sạch</b>: đứng, quật, xong, đứng dậy. Không có đoạn nào người xem phải hỏi “họ đang làm gì dưới kia thế”.' + C('halol', 'Halol') + '</p>',
    '<p>Sambo đẹp ở chỗ <b>nối</b>: cú quật chưa hết thì tay đã tìm chân đối thủ. Như một câu nói dài không có dấu phẩy.' + C('khoachan', 'Khóa chân') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Hai luật, đặt cạnh nhau', t: [
      '<table class="mini"><tr><th></th><th>Sambo</th><th>Kurash</th></tr><tr><td>Đánh đứng</td><td>có</td><td>có</td></tr><tr><td>Đánh dưới đất</td><td>có</td><td><b>không</b></td></tr><tr><td>Khóa chân, tay</td><td>có</td><td>không</td></tr><tr><td>Siết cổ</td><td>không</td><td>không</td></tr></table>',
      '<p>Sambo thể thao đánh <b>5 phút</b>, dẫn 8 điểm thì thắng sớm. Kurash: nam <b>4 phút</b>, nữ <b>3 phút</b>.' + C('aosambo', 'Áo sambo') + C('aokurash', 'Áo kurash') + '</p>',
      '<p>Có thêm <b>sambo chiến đấu</b>: đội mũ, đeo găng, được đấm đá. Đó là một môn khác về độ đau. Bài này nói bản thể thao, bản mà bạn có thể đi làm bình thường vào sáng thứ Hai.</p>'
    ] },
    quat: { title: 'Quật thế nào thì thắng ngay', t: [
      '<p>Sambo: đối thủ <b>ngửa lưng</b>, còn mình <b>vẫn đứng</b>.' + C('quattron', 'Xem') + ' Mình ngã theo thì chỉ được điểm.' + C('ngatheo', 'Xem') + '</p>',
      '<p>Kurash: hai bả vai chạm thảm, có lực. Trọng tài hô <b>Halol</b>.' + C('halol', 'Xem') + ' Rơi nghiêng là <b>Yonbosh</b>, hai lần thành thắng.' + C('yonbosh', 'Xem') + '</p>',
      '<p>Cả hai môn đều quật bằng hông và bằng thời điểm. Đẩy một cái, họ đẩy lại, mình xoay theo cái đẩy ấy. Ai tập judo sẽ thấy quen. Chỗ khác: sambo được nắm quần, nắm chân; kurash thì cấm, chạm vào là phạt.</p>'
    ] },
    duoidat: { title: 'Dưới đất, chỉ sambo', t: [
      '<p>Ghì lưng họ trên thảm <b>20 giây</b>: hai điểm.' + C('ghihai', 'Xem') + '</p>',
      '<p>Hoặc khóa khớp cho tới khi họ xin thua.' + C('khoachan', 'Xem') + ' Từ lúc vào đòn khóa, có tối đa một phút.</p>',
      '<p>Khóa chân là phần làm sambo nổi tiếng trong giới võ. Nó cũng là phần dễ hỏng gối nhất. Nơi dạy tử tế sẽ để bạn tập ngã và ghì vài tháng trước khi cho đụng tới chân ai. Nơi dạy khóa chân ngay buổi đầu thì nên tìm nơi khác.</p>'
    ] },
    nguongoc: { title: 'Hai cái tên', t: [
      '<p><b>Sambo</b> là chữ ghép tiếng Nga, nghĩa là tự vệ không vũ khí. <b>Kurash</b> là tiếng Uzbek, nghĩa quen hiểu là đạt tới đích bằng cách chính trực.</p>',
      '<p>Ngoài Oshchepkov, sambo còn có <b>Viktor Spiridonov</b>, người bị thương tay trái trong chiến tranh nên dựng một lối đánh mềm, mượn sức.</p>',
      '<p>Kurash là môn lễ hội của Trung Á, đấu ở đám cưới, ngày mùa. Liên đoàn quốc tế lập năm 1998, luật viết lại cho gọn, và từ 2018 môn này có ở Á vận hội. Lễ hội thì vẫn còn, giải thưởng có khi là một con cừu.</p>'
    ] },
    xem: { title: 'Xem, nhìn vào đâu', t: [
      '<ul><li>Nhìn <b>hông</b>, đừng nhìn tay.</li><li>Ai kéo được người kia bước trước, người ấy sắp quật.</li></ul>',
      '<p>Kurash: hết giờ mà hòa thì xét điểm, xét phạt. Nghe trọng tài: <b>Tanbeh</b>, <b>Dakki</b>, <b>G‘irrom</b> là ba mức phạt, mức cuối là mất trận.</p>',
      '<p>Sambo: để ý khoảnh khắc sau cú quật. Người giỏi không ngắm thành quả. Nửa giây ấy họ đã nằm ở vị trí ghì. Trọng tài cho đứng lên khi dưới đất không ai làm gì thêm.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<p>Kurash có đội tuyển quốc gia và nhiều tỉnh có lớp, thường chung thầy với <b>judo</b>. Hỏi trung tâm thể thao tỉnh.</p>',
      '<p>Sambo ít lớp hơn. Lối vào dễ nhất vẫn là một năm <b>judo</b> hoặc vật, rồi học thêm luật.</p>',
      '<p>Tháng đầu chỉ có một việc: <b>học ngã</b>. Cằm gập vào ngực, tay đập thảm, thở ra. Người lớn hay sốt ruột ở đoạn này. Nhưng trong hai môn đều nói về quật, một nửa số lần người bị quật là bạn. Tôi tính rất rộng rãi rồi đấy.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Halol</b>: thắng trọn trong kurash.' + C('halol', 'Xem') + '</li><li><b>Yonbosh</b>: ngã sườn.</li><li><b>Chala</b>: gần được, điểm nhỏ.</li></ul>',
      '<ul><li><b>Kurtka</b>: áo sambo.</li><li><b>Yaktak</b>: áo kurash.</li><li><b>Ta’zim</b>: cúi chào.</li></ul>',
      '<ul><li><b>Bolevoy</b>: đòn khóa làm đau, tiếng Nga.</li><li><b>Combat sambo</b>: sambo chiến đấu, có đấm đá.</li><li><b>IKA, FIAS</b>: liên đoàn kurash, liên đoàn sambo quốc tế.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi đăng ký vì cái áo. Buổi đầu họ dạy tôi ngã sáu mươi lần.', order: ['luat', 'quat', 'batdau', 'duoidat', 'xem', 'nguongoc', 'thuatngu'],
      notes: { batdau: 'Lần thứ sáu mươi mốt, tôi trượt ở nhà tắm và ngã đúng kỹ thuật.', quat: 'Tôi nhìn tay thầy. Thầy quật tôi bằng hông.' } },
    { id: 'dan-judo', name: 'Dân judo', icon: '🥋', intro: 'Quen tới tám phần. Hai phần còn lại làm tôi bị phạt.', order: ['luat', 'quat', 'duoidat', 'xem', 'nguongoc', 'batdau', 'thuatngu'],
      notes: { luat: 'Sang sambo thì quên siết cổ. Sang kurash thì quên nằm.', duoidat: 'Ghì đủ hai mươi giây, tôi đứng lên ăn mừng. Trận vẫn còn.' } },
    { id: 'phu-huynh', name: 'Cha mẹ', icon: '👨‍👩‍👧', intro: 'Con tôi muốn học võ. Tôi muốn nó về nhà đủ tay chân.', order: ['batdau', 'luat', 'quat', 'nguongoc', 'duoidat', 'xem', 'thuatngu'],
      notes: { batdau: 'Hỏi thầy đúng một câu: tháng đầu dạy gì? Trả lời “ngã” thì tôi đóng tiền.', luat: 'Kurash không bẻ, không siết. Tôi thấy dễ thở.' } },
    { id: 'khan-gia', name: 'Khán giả', icon: '📺', intro: 'Tôi xem một trận kurash. Tôi cúi xuống lấy hạt dưa. Hết trận.', order: ['xem', 'quat', 'luat', 'duoidat', 'nguongoc', 'batdau', 'thuatngu'],
      notes: { xem: 'Từ đó tôi để hạt dưa lên bàn trước.', quat: 'Bấm Chậm mà xem cái hông.' } },
    { id: 'thich-su', name: 'Người thích sử', icon: '📜', intro: 'Tôi đọc về một môn võ và gặp cả một thế kỷ.', order: ['nguongoc', 'luat', 'quat', 'duoidat', 'xem', 'batdau', 'thuatngu'],
      notes: { nguongoc: 'Một môn học thuộc về ai, khi người mang nó về không còn được nhắc tên?', luat: 'Luật nào cũng là một cuộc tranh cãi đã xong.' } }
  ],
  close: { title: 'Lời kết: tên người thầy', verb: 'quật', t: [
    '<p>Oshchepkov được minh oan năm 1957, hai mươi năm sau khi mất.' + C('oshchepkov', '▸ Xem lại') + '</p>',
    '<p>Trong hai mươi năm ấy, học trò của ông vẫn dạy những đòn ông dạy. Người ta bỏ được một cái tên ra khỏi sách. Khó bỏ một cú xoay hông ra khỏi cơ thể người đã học nó.</p>',
    '<p>Nên nếu có ai dạy bạn một điều gì hay, cứ nhắc tên họ. Mất có hai giây.' + C('halol', '▸ Một cú Halol') + '</p>'
  ], challenge: [
    '<p>Xem hai cú quật của sambo, đoán cú nào thắng luôn trước khi bảng hiện.</p>',
    '<p>Tìm trên mạng một trận kurash, tắt tiếng, tự hô Halol hay Yonbosh, rồi so với trọng tài.</p>',
    '<p>Kể cho ai đó nghe tên người đã dạy bạn một việc bạn vẫn làm mỗi ngày.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tập quật, khóa ở nhà hay trên nền cứng. Phải có thảm và thầy.</li><li>Học ngã trước, ít nhất một tháng.</li><li>Bị khóa thì đập tay sớm. Bạn tập đập tay thì nhả ngay.</li><li>Đau cổ, lưng, gối, từng mổ dây chằng: hỏi bác sĩ trước.</li><li>Choáng, đau đầu sau cú ngã: nghỉ tập và đi khám.</li></ul>',
  next: [
    ['Judo', 'Người thầy chung.'],
    ['Vật', 'Không có áo để nắm.'],
    ['Jiu-jitsu', 'Nơi dưới đất mới là nhà.']
  ]
};
window.GUIDE.deep = {
  quat: [
    ['Bảng: cùng một cú quật, bốn môn chấm khác nhau', '<table class="mini"><tr><th>Ngửa lưng</th><th>Kết quả</th></tr><tr><td>Judo</td><td>ippon, thắng</td></tr><tr><td>Kurash</td><td>Halol, thắng</td></tr><tr><td>Sambo, mình đứng</td><td>thắng</td></tr><tr><td>Sambo, mình ngã theo</td><td>4 điểm</td></tr></table>']
  ],
  duoidat: [
    ['Phép tính: thắng sớm ở sambo', '<div class="calc">quật, ngã theo: 4 điểm<br>+ ghì 20 giây: 2 điểm<br>+ quật nghiêng: 2 điểm<br>= 8 điểm → dẫn 8 là thắng sớm</div>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Kurash mạnh nhất ở <b>Uzbekistan</b>, rồi Tajikistan, Turkmenistan, Iran, Ấn Độ. Sambo mạnh ở <b>Nga</b> và các nước quanh đó.</p>',
    '<p>Việt Nam đứng <b>thứ hai</b> giải kurash vô địch châu Á 2025 ở Hàn Quốc, với ba huy chương vàng. Trần Thị Thanh Thủy thắng hạng 87 kg. Tháng 6/2026 ở Dushanbe, chị được bạc, đội thêm bốn huy chương đồng.</p>',
    '<p>Á vận hội tháng 9/2026: Uzbekistan lấy bốn vàng, Việt Nam không có huy chương môn này. Sambo được Ủy ban Olympic quốc tế công nhận tạm thời năm 2018, chưa có trong chương trình thi.</p>'
  ],
  events: [
    ['Vô địch thế giới sambo', '5 – 7/11/2027', 'nơi tổ chức chưa thấy công bố chắc chắn', 'trang và YouTube của FIAS'],
    ['Vô địch châu Á kurash', 'thường giữa năm; ngày 2027 chưa thấy công bố', 'châu Á', 'YouTube của liên đoàn'],
    ['Vô địch kurash quốc gia', 'hằng năm', 'tùy tỉnh đăng cai', 'báo thể thao trong nước']
  ]
};
})();
