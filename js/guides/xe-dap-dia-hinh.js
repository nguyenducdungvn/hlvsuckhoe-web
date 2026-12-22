/* Nội dung bài "Xe đạp địa hình cho người mới: ba mươi sáu giây sau chiếc lốp xì" – khung ở js/guide.js, minh họa ở stage-xe-dap-dia-hinh.js
   Viết 22/12/2026. Kết quả theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'xe-dap-dia-hinh-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chiếc lốp mềm dần', t: [
    '<p>Đồi Élancourt gần Paris, 29/7/2024. Tom Pidcock của Anh, đương kim vô địch Olympic, đang dẫn đầu. Rồi anh thấy lốp trước <b>mềm dần</b>.</p>',
    '<p>Vào tới trạm, đã mất 10 giây. Thợ chưa sẵn sàng, thêm 10 giây nữa. Thay bánh xong, anh kém 30 giây, rồi 36.' + C('pid', 'Xem cú đuổi') + '</p>',
    '<p>“Tôi biết mình còn gần năm vòng, tức là năm mươi phút, nên tôi nghĩ <b>chuyện gì cũng có thể</b>”, anh kể. Đến vòng cuối, anh bắt kịp Victor Koretzky trước hàng vạn người Pháp. Bài này kể về một môn dạy người ta đuổi theo mà không vội.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nước chảy qua đá', t: [
    '<p>Người mới đi qua bãi đá thì ghì chặt, giật cục, va đập. Người giỏi đi qua cùng chỗ ấy mà <b>đầu gần như không nhúc nhích</b>.' + C('kho', 'Xem đường khó') + '</p>',
    '<p>Chiếc xe nhảy nhót bên dưới. Tay, chân họ gập duỗi như lò xo, nuốt hết. Họ không lái chiếc xe, họ <b>để cho nó đi</b>, chỉ nhắc nhẹ hướng.</p>',
    '<p>Và mắt họ không nhìn hòn đá. Nhìn hòn đá nào thì đâm vào hòn đá ấy, ai từng đi xe đạp đều biết. Họ nhìn cái khe trống phía sau nó, rồi cái khe kế tiếp. Bánh xe tự tìm đường theo ánh mắt.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Tất cả xuất phát cùng lúc, đi nhiều vòng trên đường mòn. Ai về đích trước thì thắng. Hết.</p>',
      '<ul><li>Ở Olympic, mỗi vòng vài cây số, cả cuộc đua chừng <b>một giờ rưỡi</b>.</li><li>Hỏng xe thì tự sửa, hoặc cố tới <b>trạm kỹ thuật</b>.' + C('pid', 'Xem') + '</li><li>Ai chậm quá, sắp bị bắt vòng, sẽ được mời ra.</li></ul>',
      '<p>Xuất phát đứng hàng nào là theo <b>thứ hạng thế giới</b>, và chỗ đứng ấy rất đáng giá: sau vài trăm mét, đường thu hẹp lại chỉ vừa một người. Kẹt ở sau thì có khỏe cũng phải xếp hàng. Nội dung này gọi là băng đồng (XCO), là nội dung địa hình duy nhất ở Olympic.</p>'
    ] },
    leo: { title: 'Lên dốc bằng phổi', t: [
      '<p>Phần lớn thời gian là leo. Dốc ngắn, gắt, đất trơn, rễ cây. Phải vừa đạp mạnh vừa <b>giữ bánh sau bám đất</b>.</p>',
      '<p>Ngồi thì bánh sau nặng, bám tốt, nhưng đầu xe dễ bổng lên. Đứng thì ngược lại. Mẹo: <b>nhích mông ra mũi yên</b>, gập khuỷu, ngực hạ thấp.</p>',
      '<p>Pidcock lấy lại 36 giây chủ yếu ở các con dốc, mỗi lần vài giây.' + C('pid', 'Xem lại các mốc') + ' Anh không bung hết sức ngay. Đuổi một hơi thì tới nơi cũng hết hơi, và người đi trước chỉ cần tăng tốc thêm một lần là xong.</p>'
    ] },
    xuong: { title: 'Xuống dốc bằng gan', t: [
      '<p>Dốc càng đứng, <b>mông càng lùi ra sau</b>.' + C('lui', 'Đúng') + C('toi', 'Sai') + '</p>',
      '<p>Kẻ một đường từ trọng tâm thẳng xuống đất. Nằm giữa hai bánh thì xe đứng. Ra khỏi bánh trước thì cả người lộn qua tay lái. Chuyện chỉ có vậy.</p>',
      '<p>Phanh trước mạnh hơn phanh sau nhiều. Đừng sợ nó, nhưng <b>bóp từ từ, bằng một ngón</b>, và bóp trước khi vào chỗ khó, không phải khi đang ở trên bậc đá. Bánh đang phanh cứng thì không lăn qua được cái gì cả.</p>'
    ] },
    duong: { title: 'Đường khó hay đường vòng', t: [
      '<p>Ở những đoạn nguy hiểm, đường đua thường tách hai lối: một ngắn mà khó, một dài mà dễ.' + C('kho', 'Đường khó') + C('vongqua', 'Đường vòng') + '</p>',
      '<p>Chọn lối khó thì lời vài giây mỗi vòng. Ngã thì mất tất cả. Trước ngày đua, họ đi đi lại lại một đoạn ấy cả chục lần, có khi <b>xuống xe đi bộ</b> để nhìn từng hòn đá.</p>',
      '<p>Lối nào đúng còn tùy vòng nào. Vòng đầu chân còn tươi thì đi lối khó. Vòng cuối, mắt mờ tay run, nhiều người giỏi chọn lối vòng và <b>không thấy xấu hổ</b>. Còn Pidcock, ở vòng cuối, gặp một ngã rẽ và chọn lối không ai ngờ.' + C('re', 'Xem ngã rẽ') + '</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>khoảng cách</b> ở mỗi vòng, đừng nhìn thứ hạng. Người thứ chín đang gần lại có khi đáng xem hơn người thứ hai đang xa ra.</p>',
      '<p>Nhìn chỗ đường hẹp sắp tới. Ai cũng muốn vào đó trước. Ngay trước mỗi đoạn hẹp luôn có một cú bứt tốc ngắn.' + C('re', 'Cú vượt cuối') + '</p>',
      '<p>Nghe tiếng xe. Tiếng xích nhảy, tiếng lốp xì, tiếng đá gõ vào khung: khán giả đứng cạnh đường thường biết ai sắp gặp chuyện <b>trước cả bình luận viên</b>. Và nhìn vai: vai nhô lên tới tai là người đã mỏi.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Mũ, găng, kính. Xe địa hình cũ cũng được, miễn <b>phanh ăn</b>. Xì bớt hơi lốp so với đi phố: lốp mềm bám đất hơn.</p>',
      '<p>Tập ở bãi cỏ trước: đứng trên bàn đạp, hai bàn đạp ngang nhau, gối và khuỷu mềm. Lăn qua một khúc gỗ nhỏ. Xuống một con dốc cỏ ngắn, mông ra sau. Rồi mới tới đường mòn.</p>',
      '<p>Ở Việt Nam, đồi chè, rừng thông Đà Lạt, Sóc Sơn, Hòa Bình, Mộc Châu đều có đường đẹp. Đi <b>ít nhất hai người</b>, báo nhà biết đường đi, mang ruột xe, bơm, và nước. Gặp người đi bộ thì mình là người dừng lại.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>XCO</b>: băng đồng Olympic.</li><li><b>Singletrack</b>: đường mòn chỉ vừa một xe.</li><li><b>Tech zone</b>: trạm kỹ thuật.</li></ul>',
      '<ul><li><b>A-line / B-line</b>: đường khó / đường vòng.' + C('kho', 'Xem') + '</li><li><b>Drop</b>: bậc rơi.</li><li><b>Rock garden</b>: bãi đá.</li></ul>',
      '<ul><li><b>Hardtail</b>: chỉ nhún trước. <b>Full suspension</b>: nhún cả hai đầu.</li><li><b>Dropper</b>: cọc yên bấm nút tụt xuống.' + C('lui', 'Để làm gì') + '</li><li><b>Tubeless</b>: lốp không ruột, có keo tự vá lỗ nhỏ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-tre-viec', name: 'Người đang bị trễ', icon: '⏳', intro: 'Bạn bè tôi đã đi trước cả đoạn dài. Tôi đọc bài này vì con số 36 giây.', order: ['leo', 'xem', 'duong', 'luat', 'xuong', 'batdau', 'thuatngu'],
      notes: { leo: 'Mỗi con dốc lấy lại vài giây. Không ai lấy lại cả đời trong một buổi sáng.', xem: 'Đừng nhìn thứ hạng. Nhìn xem mình đang gần lại hay xa ra.' } },
    { id: 'tho-xe', name: 'Thợ sửa xe', icon: '🔧', intro: 'Mười giây chờ thợ. Tôi đọc tới đó mà nóng cả mặt.', order: ['luat', 'batdau', 'xuong', 'leo', 'duong', 'xem', 'thuatngu'],
      notes: { luat: 'Bánh dự phòng phải ở trên tay, không phải trong thùng.', batdau: 'Trước khi đi rừng, bóp thử phanh. Năm giây thôi.' } },
    { id: 'so-doc', name: 'Người sợ xuống dốc', icon: '😰', intro: 'Lên thì tôi lên được. Xuống thì tôi dắt bộ.', order: ['xuong', 'duong', 'batdau', 'luat', 'leo', 'xem', 'thuatngu'],
      notes: { xuong: 'Nỗi sợ kéo người tôi chúi tới. Đúng cái tư thế làm xe lật.', duong: 'Đường vòng cũng tới đích. Dắt xe cũng tới đích.' } },
    { id: 'di-lam', name: 'Người đạp xe đi làm', icon: '🚲', intro: 'Ổ gà, nắp cống, mép vỉa hè. Tôi cũng có đường địa hình của tôi.', order: ['batdau', 'xuong', 'luat', 'duong', 'leo', 'xem', 'thuatngu'],
      notes: { batdau: 'Gối và khuỷu mềm. Từ hôm đọc câu này, ổ gà nhẹ hẳn đi.', xuong: 'Bóp phanh trước khi tới chỗ xấu, đừng bóp khi đang ở trong đó.' } },
    { id: 'co-dong-vien', name: 'Người cổ vũ bên thua', icon: '📣', intro: 'Tôi thuộc phía Koretzky. Hôm đó tôi cũng la ó, giờ nghĩ lại.', order: ['xem', 'duong', 'luat', 'leo', 'xuong', 'batdau', 'thuatngu'],
      notes: { xem: 'Anh ấy về nhì trên sân nhà, hơn kém chín giây. Vẫn là ngày đẹp nhất.', duong: 'Lối phải dài hơn một chút. Chỉ một chút.' } }
  ],
  close: { title: 'Lời kết: trở lại trạm thay bánh', verb: 'xem', t: [
    '<p>Xem lại cú đuổi lần cuối. Lần này để ý lúc anh <b>đứng yên</b>.' + C('pid', '▸ Kém 36 giây') + '</p>',
    '<p>Hai mươi giây đứng nhìn người ta vượt qua, không làm được gì. Đó là đoạn khó nhất của cuộc đua, và không ai vỗ tay cho nó.</p>',
    '<p>Rồi ngã rẽ. Koretzky chọn bên phải, dài hơn. Pidcock lao bên trái. Hai người chạm nhau, khán đài la ó, và chuyện ấy tới giờ vẫn còn người cãi. Nhưng phải có mặt ở ngã rẽ ấy thì mới có gì để cãi. Mà để có mặt ở đó, anh đã phải <b>không tuyệt vọng</b> trong năm mươi phút.' + C('re', '▸ Ngã rẽ dưới hàng cây') + '</p>'
  ], challenge: [
    '<p>Bấm hai tư thế xuống dốc. Tìm đúng lúc đường nét đứt ra khỏi bánh trước.</p>',
    '<p>Dắt xe ra bãi cỏ. Đứng yên trên hai bàn đạp, không chống chân. Được mấy giây? Mười giây là đã khá.</p>',
    '<p>Trên đường quen hằng ngày, chọn một chỗ xấu. Lần này nhìn vào khoảng trống phía sau nó, đừng nhìn vào nó.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Mũ bảo hiểm luôn cài khóa. Mũ đã va đập mạnh thì <b>bỏ</b>, dù nhìn còn nguyên.</li><li>Không đi một mình, không đi sau mưa lớn. Mang điện thoại đầy pin, nước, băng gạc.</li><li>Ngã đập đầu mà lơ mơ, nôn, đau cổ: nằm yên, <b>gọi 115</b>, đừng tự đạp về.</li><li>Ngã chống tay rồi đau cổ tay hoặc xương đòn: cố định, đi chụp phim.</li><li>Đoạn nào thấy sợ thì xuống dắt. Quay lại tập ở chỗ thấp hơn.</li></ul>',
  next: [
    ['Xe đạp đường trường', 'Cũng đạp đuổi, trên mặt nhựa, núp gió sau lưng nhau.'],
    ['Chạy các cự ly', 'Bỏ chiếc xe lại, giữ lại con dốc.'],
    ['Leo núi thể thao', 'Đọc đường đi bằng mắt trước khi đặt tay.']
  ]
};
window.GUIDE.deep = {
  leo: [
    ['Tính thử: đuổi 36 giây thế nào cho khéo?', '<div class="calc">còn chừng 50 phút = 3.000 giây<br>36 ÷ 3.000 = 1,2%<br>nhanh hơn người đi trước 1,2% là vừa kịp</div><p>Nghe 36 giây thì tuyệt vọng. Nghe 1,2% thì làm được. Chia nhỏ ra cho từng con dốc, mỗi vòng chỉ cần chừng 7 giây. Đó là cách nghĩ của người còn bình tĩnh.</p>']
  ],
  xem: [
    ['Số liệu: các mốc của Pidcock', '<table class="mini"><tr><th>Lúc</th><th>So với Koretzky</th></tr><tr><td>Tới trạm</td><td>−10 giây</td></tr><tr><td>Rời trạm</td><td>−30</td></tr><tr><td>Lần đo kế tiếp</td><td>−36</td></tr><tr><td>Còn hai vòng</td><td>−17</td></tr><tr><td>Về đích</td><td>+9</td></tr></table><p>Alan Hatherly của Nam Phi về ba, sau Koretzky chừng hai giây. Ba tấm huy chương cách nhau mười một giây, sau 86 phút.</p>'],
    ['Tranh luận: cú vượt ấy có đẹp không?', '<p class="debate"><b>Không:</b> anh lao vào chỗ hẹp, buộc người kia phải nhường, chạm bánh là ngã. <b>Có:</b> cửa để hở thì được đi qua, trọng tài đã xem và không phạt. Pidcock nói thẳng: “cọ nhau mới là đua”. Bạn đứng phía nào còn tùy hôm ấy bạn cổ vũ ai.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Thụy Sĩ, Pháp, Anh, Ý, Nam Phi, Mỹ</b>. Nơi nào có núi và có người thích lấm bùn.</p>',
    '<p>Môn này sinh ra ở California những năm 1970, khi một nhóm bạn đem xe đạp cũ thả xuống đường rừng, và vào Olympic từ Atlanta 1996.</p>',
    '<p>Việt Nam có <b>Đinh Thị Như Quỳnh</b>, vô địch băng đồng nữ ở SEA Games trên sân nhà Hòa Bình tháng 5/2022, về trước người thứ hai hơn bốn phút.</p>'
  ],
  events: [
    ['Cúp thế giới UCI', 'tháng 5 tới tháng 10 hằng năm', 'châu Âu, châu Mỹ', 'đứng bên đường, gần sát người đua'],
    ['Giải vô địch thế giới 2027', '2–4/9/2027', 'Les Gets, Pháp', 'kênh của UCI'],
    ['Olympic 2028', '17 và 18/7/2028', 'vùng Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
