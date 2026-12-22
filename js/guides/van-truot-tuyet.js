/* Nội dung bài "Ván trượt tuyết cho người mới: lượt thứ ba" – khung ở js/guide.js, minh họa ở stage-van-truot-tuyet.js
   Viết 22/12/2026. Kết quả theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'van-truot-tuyet-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: còn đúng một lượt', t: [
    '<p>Livigno, nước Ý, 12/2/2026, tuyết rơi. Chung kết lòng máng nữ. Lượt một, Choi Gaon của Hàn Quốc ngã đau tới mức <b>bác sĩ phải chạy ra</b>. Lượt hai, em ngã ngay cú đầu tiên.' + C('choi', 'Xem ba lượt') + '</p>',
    '<p>Em 17 tuổi. Đang dẫn đầu là Chloe Kim, người Mỹ, đã thắng hai kỳ Olympic liền, 88,00 điểm. Luật cho ba lượt và chỉ lấy lượt <b>tốt nhất</b>. Nghĩa là hai cú ngã kia chưa lấy đi của Choi thứ gì, ngoài cái đau.</p>',
    '<p>Lượt ba: năm cú, cú nào cũng đứng. <b>90,25</b>. Rồi Kim xuống sau và ngã. Em bảo đó là loại chuyện chỉ thấy trong mơ. Bài này kể vì sao một môn lại cho phép người ta ngã hai lần mà vẫn thắng.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: khoảnh khắc không nặng', t: [
    '<p>Người ấy lao lên vách tuyết, ra khỏi miệng máng, và có một khoảnh khắc <b>dừng lại trên không</b>. Không lên nữa, chưa xuống.' + C('c5', 'Bay cao 5 mét') + '</p>',
    '<p>Rồi họ quay về đúng cái mép mình vừa rời, chạm ván xuống vách gần như không tiếng động. Đáp êm thì còn tốc độ. Còn tốc độ thì cú sau mới cao. Cả lượt là một <b>câu nói liền hơi</b>.</p>',
    '<p>Dân trượt ván có một từ khó dịch là “style”. Cùng một cú xoay, người thì vội vàng cho đủ vòng, người thì chậm rãi nắm vào ván, giữ lại, rồi mới buông. Điểm số cố đo thứ ấy, và lần nào cũng có người cãi. Có lẽ vì vậy mà nó còn sống.</p>'
  ] },
  blocks: {
    mon: { title: 'Mấy môn trên một tấm ván', t: [
      '<ul><li><b>Lòng máng</b> (halfpipe): bay qua lại giữa hai vách.' + C('c3', 'Xem') + '</li><li><b>Dốc nghệ thuật</b> (slopestyle): thanh trượt, rồi bệ nhảy.</li><li><b>Nhảy lớn</b> (big air): một bệ, một cú.</li></ul>',
      '<ul><li><b>Đua song song</b>: hai người lao xuống hai đường cờ cạnh nhau, ai về trước thắng.' + C('sau', 'Nghiêng ván') + '</li><li><b>Đua vượt địa hình</b> (snowboard cross): mấy người cùng một đường, có mô, có cua.</li></ul><p>Ba môn đầu chấm điểm. Hai môn sau đua thời gian và vị trí.</p>',
      '<p>Ba môn đầu ở Olympic: nhảy lớn vào từ năm 2018. Kỳ 2030 thêm đua song song đồng đội nam nữ và freeride, tức trượt tự do trên sườn núi hoang.</p>'
    ] },
    mang: { title: 'Lòng máng: cao để có thời gian', t: [
      '<p>Vách cao <b>6,7 mét</b>, bằng nhà hai tầng. Bay càng cao thì càng có lâu để xoay.' + C('c2', '2 mét') + C('c5', '5 mét') + '</p>',
      '<p>Nhưng không gấp đôi như ta tưởng. Cao gấp bốn thì thời gian mới gấp đôi. Vì thế từ hai vòng lên ba vòng là cả một quãng đường tập luyện dài.</p>',
      '<p>Mỗi lượt có năm, sáu cú. Mỗi lần qua đáy máng, ma sát ăn bớt tốc độ. Người đứng yên trên ván thì cú sau thấp hơn cú trước.' + C('khong', 'Đứng yên') + ' Người giỏi <b>nhún</b>: gập gối trước khúc cong, duỗi ra khi đang bị đè, như đẩy xích đu.' + C('nhun', 'Nhún') + '</p>'
    ] },
    diem: { title: 'Chấm điểm', t: [
      '<p>Chung kết 12 người, mỗi người <b>ba lượt</b>, lấy lượt cao nhất. Thang 100.' + C('choi', 'Xem bảng điểm') + '</p>',
      '<p>Ít nhất sáu giám khảo. Bỏ điểm cao nhất và thấp nhất, lấy trung bình. Họ nhìn <b>độ cao, độ khó, sự đa dạng, độ sạch</b>. Chống tay, ngồi xuống ván, ngã: trừ, nặng dần.</p>',
      '<p>Nhảy lớn thì khác: ba lượt, cộng hai cú tốt nhất, và hai cú ấy phải <b>khác nhau</b>. Không thể nhảy một bài tủ hai lần.</p><p>Hôm ấy Kim làm được cú khó nhất của môn này ở nữ, double cork 1080, còn Choi thì không. Choi bay cao hơn một chút và có cú đi ngược chân, hướng bị coi là khó nhất. Giám khảo không cộng điểm từng cú, họ so <b>cả lượt</b> với nhau. Nhiều người Mỹ không phục.</p><p>Điểm chỉ xếp hạng trong ngày.</p>'
    ] },
    ten: { title: 'Đọc tên một cú nhảy', t: [
      '<p>Con số là <b>độ xoay</b>. 360 là một vòng, 720 là hai, 1080 là ba.' + C('c3', 'Đếm vòng') + '</p>',
      '<p>Trước con số là hướng xoay. <b>Frontside</b>: ngực quay ra trước. <b>Backside</b>: lưng quay ra trước, không nhìn thấy chỗ đáp, khó hơn. <b>Switch</b>: đi ngược chân thuận, như người thuận tay phải viết tay trái.</p>',
      '<p><b>Cork</b> là xoay lệch trục, đầu có lúc thấp hơn chân. Double cork là chúi hai lần, triple là ba. Sau cùng là tên chỗ nắm: mute, melon, stalefish. Cú mở màn của Choi đọc đủ là “switch backside 900, nắm mute”: đi ngược chân, xoay lưng trước, hai vòng rưỡi, một tay nắm mép ván.</p>'
    ] },
    canh: { title: 'Hai cạnh: cả môn nằm ở đây', t: [
      '<p>Hai chân khóa cứng vào một tấm ván. Chỉ có hai chỗ để đứng: <b>cạnh mũi chân</b> và <b>cạnh gót</b>.' + C('nam', 'Nằm phẳng') + C('vua', 'Nghiêng') + '</p>',
      '<p>Nghiêng ván thì cạnh ăn vào tuyết và ván tự đi thành đường cong. Nghiêng nhiều, cong gắt.' + C('sau', 'Nghiêng 60°') + '</p>',
      '<p>Cái ngã kinh điển của người mới là <b>vấp cạnh</b>: đang trôi, ván gần phẳng, cạnh phía dưới dốc cắm xuống tuyết, và cả người đập xuống trong nháy mắt. Người ngã ngửa thì đập gáy, người ngã sấp thì chống tay. Chữa bằng một câu: luôn đứng trên cạnh phía trên dốc.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Ngày đầu bạn sẽ <b>ngã rất nhiều</b>. Mặc quần có đệm mông, đeo nẹp cổ tay, đội mũ. Có thầy thì đỡ một nửa.</p>',
      '<p>Thứ tự học: đứng một chân đẩy; trượt ngang trên cạnh gót; trượt ngang trên cạnh mũi; rồi mới nối hai cạnh.' + C('vua', 'Xem cạnh ván') + ' Nhiều người thấy ván khó hai ngày đầu, rồi dễ hẳn. Hai ván thì ngược lại.</p>',
      '<p>Ở Việt Nam, thứ gần nhất là <b>trượt ván đường phố</b>, <b>lướt sóng</b> và <b>trượt cát</b> ở miền Trung. Trượt cát cho bạn đúng cảm giác đứng trên cạnh. Cát ma sát lớn hơn tuyết nhiều, nên cần dốc hơn, và trưa thì bỏng chân.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Goofy</b>: chân phải trước. <b>Regular</b>: chân trái trước.</li><li><b>Grab</b>: nắm mép ván.</li><li><b>Edge</b>: cạnh ván.' + C('vua', 'Xem') + '</li></ul>',
      '<ul><li><b>Hit</b>: một cú nhảy trong máng.</li><li><b>Lip</b>: miệng máng.</li><li><b>Switch</b>: đi ngược chân.</li><li><b>Clean</b>: đáp sạch, không chống tay.</li></ul>',
      '<ul><li><b>Pumping</b>: nhún lấy đà.' + C('nhun', 'Xem') + '</li><li><b>Amplitude</b>: độ cao tính từ miệng máng.' + C('c5', 'Xem') + '</li><li><b>Transition</b>: khúc cong nối đáy với vách.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'thieu-nien', name: 'Cô bé 17 tuổi', icon: '🎒', intro: 'Bằng tuổi tôi. Hôm đó tôi đang ôn thi học kỳ.', order: ['mang', 'diem', 'ten', 'canh', 'mon', 'batdau', 'thuatngu'],
      notes: { diem: 'Lấy lượt tốt nhất, không lấy trung bình. Giá mà điểm môn Lý cũng tính như vậy.', ten: 'Đọc tên cú nhảy giống đọc một câu tiếng Anh: từng chữ một thì chữ nào cũng dễ.' } },
    { id: 'dan-skate', name: 'Dân ván phố', icon: '🛹', intro: 'Máng của chúng tôi cao ba mét và cứng. Của họ cao gấp đôi và lạnh.', order: ['mang', 'canh', 'ten', 'batdau', 'mon', 'diem', 'thuatngu'],
      notes: { mang: 'Nhún ở khúc cong, duỗi đúng lúc bị đè. Trên bê tông hay trên tuyết đều một bài.', batdau: 'Ván phố có bốn bánh để tha lỗi cho bạn. Ván tuyết chỉ có hai cạnh.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👩‍👧', intro: 'Con ngã hai lần. Tôi có cho nó xuống lần thứ ba không?', order: ['batdau', 'diem', 'canh', 'mang', 'mon', 'ten', 'thuatngu'],
      notes: { diem: 'Trước khi hỏi “con có dám không”, phải có người hỏi “con có chóng mặt không”. Người ấy là bác sĩ, không phải tôi.', batdau: 'Mũ và nẹp cổ tay mua trước, ván thuê sau.' } },
    { id: 'thay-ly', name: 'Thầy dạy Lý', icon: '🧮', intro: 'Một bài ném thẳng đứng, chỉ có điều vật được ném biết sợ.', order: ['mang', 'canh', 'diem', 'ten', 'mon', 'batdau', 'thuatngu'],
      notes: { mang: 'Thời gian tỉ lệ với căn bậc hai của độ cao. Học trò quên câu này, vận động viên thì không.', canh: 'Bán kính vệt cong co lại theo góc nghiêng. Lượng giác lớp 10, trên tuyết.' } },
    { id: 'nguoi-lam-lai', name: 'Người làm lại từ đầu', icon: '🌱', intro: 'Tôi cũng vừa hỏng hai lần. Tôi đọc bài này vì lượt thứ ba.', order: ['diem', 'mang', 'ten', 'batdau', 'canh', 'mon', 'thuatngu'],
      notes: { diem: 'Luật không trừ điểm vì những lần trước. Thường chỉ có mình ta trừ mình.', mang: 'Mỗi lần qua đáy là một lần nạp lại. Đáy không phải là chỗ kết thúc.' } }
  ],
  close: { title: 'Lời kết: trở lại miệng máng', verb: 'xem', t: [
    '<p>Hãy đứng lại với Choi trên đỉnh, trước lượt thứ ba. Tay chân còn đau. Phía dưới là cái máng vừa quật em hai lần.' + C('choi', '▸ Lượt thứ ba') + '</p>',
    '<p>Bài thi của em khi ấy không có cú khó nhất. Em chọn năm cú làm được cho <b>sạch</b>, quay theo nhiều hướng. Đó không phải liều. Đó là biết mình còn gì trong tay.</p>',
    '<p>Còn Chloe Kim, người vừa mất tấm vàng thứ ba liên tiếp, đã thi với một bên vai chấn thương năm tuần trước. Choi là đàn em từng được chị dìu dắt. Kim gọi khoảnh khắc ấy là một <b>vòng tròn khép lại</b>. Có những người đi trước giỏi tới mức cuộc thắng của người đi sau cũng có phần của họ.' + C('choi', '▸ Xem lại lần nữa') + '</p>'
  ], challenge: [
    '<p>Bấm 2 mét, 3 mét, rồi 5 mét. Đoán giờ bay trước khi con số hiện ra. Bạn đoán cao hơn hay thấp hơn?</p>',
    '<p>Đứng một chân trên sàn, xoay 180 độ rồi đứng yên hai giây. Đổi chiều. Chiều nào khó hơn là “switch” của bạn.</p>',
    '<p>Xem một bài thi lòng máng không bật tiếng bình luận. Tự ghi: cao, sạch, đa dạng. Rồi so với thứ hạng.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Luôn đội <b>mũ bảo hiểm</b> và đeo <b>nẹp cổ tay</b>: gãy cổ tay là chấn thương hay gặp ở người mới tập ván. Ngã thì nắm tay lại, ngã bằng cẳng tay hoặc mông.</li><li>Đập đầu mà nhức đầu, buồn nôn, chóng mặt, lơ mơ: nghỉ hẳn hôm đó và đi khám. Đừng trượt thêm “một lượt cuối”.</li><li>Không vào lòng máng, bệ nhảy khi chưa nối được hai cạnh. Không ra ngoài vùng có biển báo: có thể gặp tuyết lở.</li><li>Trượt cát: đi sáng sớm hoặc chiều, kiểm chân dốc có đá, có người không.</li></ul>',
  next: [
    ['Trượt ván', 'Cùng một ngôn ngữ, bốn bánh thay cho tuyết.'],
    ['Lướt sóng', 'Đứng nghiêng trên một tấm ván, dốc thì tự chạy.'],
    ['Trượt tuyết tự do', 'Cũng lòng máng ấy, hai tấm ván.']
  ]
};
window.GUIDE.deep = {
  mang: [
    ['Cơ chế: vì sao cao gấp bốn mới lâu gấp đôi', '<div class="calc">giờ bay = 2 × √(2 × cao ÷ 9,81)<br>2 m → 1,28 giây · 3 m → 1,56 giây<br>5 m → 2,02 giây · 8 m → 2,55 giây</div><p>Tính từ miệng máng lên rồi về lại miệng máng, bỏ qua gió cản. Từ 2 lên 5 mét được thêm 0,74 giây. Từ 5 lên 8 mét chỉ thêm 0,53 giây. Cùng ba mét công sức, phần thưởng nhỏ dần.</p>']
  ],
  diem: [
    ['Số liệu: ba lượt ngày 12/2/2026', '<table class="mini"><tr><th></th><th>Lượt tốt nhất</th></tr><tr><td>Choi Gaon (Hàn Quốc)</td><td>90,25 (lượt 3)</td></tr><tr><td>Chloe Kim (Mỹ)</td><td>88,00 (lượt 1)</td></tr><tr><td>Mitsuki Ono (Nhật Bản)</td><td>85,00</td></tr></table><p>Nếu lấy trung bình ba lượt, Choi không có mặt trên bục. Cách tính quyết định loại người chiến thắng.</p>'],
    ['Tranh luận: lấy lượt tốt nhất có công bằng không?', '<p class="debate"><b>Ủng hộ:</b> được phép ngã thì mới dám thử cú mới, môn mới tiến lên. <b>Phản đối:</b> người trượt đều cả ba lượt không được gì, và luật khuyến khích liều khi đã đau. Trượt băng nghệ thuật cộng cả hai bài, nên chọn sự ổn định. Lòng máng chọn đỉnh cao. Mỗi môn đang trả lời một câu hỏi khác nhau.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Mỹ, Nhật Bản, Canada, Áo, Thụy Sĩ</b>, và giờ là <b>Hàn Quốc, Trung Quốc</b>.</p>',
    '<p>Nhật Bản có tuyết dày, nhiều khu trượt gần thành phố. Ở Milano Cortina, tấm vàng lòng máng nam cũng về Nhật: Yuto Totsuka.</p>',
    '<p>Người Việt đi học ván thường chọn Hàn Quốc hoặc Nhật Bản, từ tháng 12 tới tháng 3. Tính tiền thì nhớ tính cả tiền thuê đồ, vé cáp và một buổi học: buổi học là khoản đáng tiền nhất.</p><p>Việt Nam từng có đội dự Đại hội Thể thao mùa đông châu Á ở Sapporo, Nhật Bản, năm 2017. Bảy người, trước đó <b>chỉ tập trên cát</b>. Có người tập ở đồi cát Mũi Né.</p>'
  ],
  events: [
    ['Vô địch thế giới', '6–21/3/2027', 'Montafon, Áo', 'kênh của FIS, tùy bản quyền từng nước'],
    ['Cúp thế giới', 'tháng 12 tới tháng 3', 'châu Âu, Bắc Mỹ, châu Á', 'kênh của FIS'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Dãy Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
