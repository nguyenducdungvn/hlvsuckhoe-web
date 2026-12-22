/* Nội dung bài "Bắn nỏ cho người mới" – khung ở js/guide.js, minh họa ở stage-ban-no.js
   Viết 22/12/2026. Hà Văn Phong theo Công an Nhân dân 2016; Tăng Văn Thủy theo Báo Lào Cai; Lò Thị Bích theo Báo Văn hóa; thể thức theo điều lệ đại hội xã Nghĩa Mai 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ban-no-cho-nguoi-moi',
  tiers: ['Làm quen', 'Bắn có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một rổ huy chương', t: [
    '<p>Xóm Sặc, Tân Sơn, Phú Thọ. Ông <b>Hà Văn Phong</b>, người Mường, lấy huy chương ra cho nhà báo xem bằng một cái <b>rổ</b>. Khoảng bảy mươi tấm, của cả nhà: ông vô địch toàn quốc năm 2002, bà Phan vợ ông vô địch năm 2004, con gái, con trai cũng vàng.</p><p>Người ta kể ông đứng cách hai mươi mét, bắn xuyên một cái cuống lá.' + C('cuongla', 'Xem') + '</p>',
    '<p>Có một đoạn ít ai để ý. Ngày trước ông đi săn. Khi Nhà nước cấm săn thú rừng, ông <b>bỏ nỏ</b>. Nhiều năm sau mới cầm lại, để bắn vào tấm bia. Năm 1994 đi thi tỉnh, ông lấy giải cao nhất.' + C('loat', 'Năm mũi vào bia') + '</p>',
    '<p>Người ta gọi ông là vua nỏ. Ông bảo: “Vua chúa gì đâu, nỏ là đam mê, là nghề nghiệp của đời mình.” Suốt mười ba năm ông dạy bắn miễn phí cho trẻ con trong vùng, cuối tuần nào cũng dạy. Bài này nói về cây nỏ, về hai mươi mét, và về cái cuống lá.' + C('bucao', 'Vì sao phải ngắm cao hơn') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng “tách”', t: [
    '<p>Bắn nỏ gần như không có tiếng. Một tiếng “tách” khô, rồi một tiếng “phập” ở xa. Giữa hai tiếng ấy chưa tới nửa giây.' + C('em', 'Nghe bằng mắt') + '</p>',
    '<p>Trước đó là một khoảng lặng dài hơn nhiều. Người bắn nâng nỏ, thở ra, và <b>chờ</b> cho tay mình thôi run. Người giỏi biết hôm nay tay mình run bao nhiêu.</p>',
    '<p>Cây nỏ thi đấu vẫn làm theo lối cổ: cánh tre, thân gỗ, dây gai, không kính ngắm. Trong tay bạn là một thứ mà người vùng cao đã chỉnh sửa qua hàng trăm năm, chỉ bằng cách bắn, nhìn, và chuốt lại.' + C('loat', 'Xem năm mũi') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: hai mươi mét, hai tư thế', t: [
      '<ul><li>Đứng cách bia <b>20 mét</b>.</li><li>Bắn hai tư thế: <b>đứng</b> và <b>quỳ</b>.' + C('dungban', 'Đứng') + C('quyban', 'Quỳ') + '</li><li>Cộng điểm các mũi, ai cao hơn thì thắng. Vòng giữa là 10.</li></ul>',
      '<p>Ở hội xã, mỗi tư thế thường được một mũi bắn thử và năm mũi tính điểm, trong mười phút. Không được tì nỏ vào đâu cả. Mũi tên chạm vạch giữa hai vòng thì lấy điểm cao hơn.</p>',
      '<p>Bằng điểm thì đếm ai nhiều vòng 10 hơn, rồi vòng 9, vòng 8; vẫn bằng thì ai bắn xong sớm hơn thắng. Bắn nhầm sang bia người khác thì mất, còn người kia vẫn được giữ những mũi cao nhất. Đứt dây lúc đang bắn vẫn tính là một mũi.</p>'
    ] },
    cayno: { title: 'Cây nỏ: tre, gỗ, gai và bếp lửa', t: [
      '<p>Cây nỏ có bốn phần: <b>cánh</b> để bật, <b>thân</b> để giữ, <b>dây</b>, và cái <b>lẫy</b> để nhả.' + C('em', 'Xem dây bật') + '</p>',
      '<ul><li><b>Cánh</b>: ông Phong dùng luồng đá bốn, năm tuổi, chỉ lấy phía thân được nắng, treo gác bếp ít nhất một năm.</li><li><b>Thân</b>: gỗ cứng như đinh, dổi.</li><li><b>Dây</b>: bện từ sợi cây gai.</li><li><b>Tên</b>: mai hoặc bương già, dài chừng 40 cm, cũng treo gác bếp cả năm.</li></ul>',
      '<p>Vì sao phải treo gác bếp? Khói và hơi nóng làm tre khô <b>chậm</b>, nên nó dẻo mà không cong vênh. Nguyên liệu sẵn rồi, ông làm một cây mất ba ngày. Có lần khách đặt bốn mươi cây lấy gấp, ông từ chối.</p>'
    ] },
    ngam: { title: 'Ngắm: mũi tên không bay thẳng', t: [
      '<p>Mũi tên rời nỏ là bắt đầu rơi. Ngắm thẳng vào tâm thì nó cắm <b>thấp</b> hơn.' + C('ngamthang', 'Ngắm thẳng') + C('bucao', 'Ngắm bù') + '</p>',
      '<p>Nỏ không có thước ngắm, nên mỗi người tự tìm điểm ngắm riêng: đỉnh bia, một cành cây phía sau, hay đầu mũi tên trùng với vạch nào đó. Tìm được rồi thì <b>đừng đổi</b>.</p>',
      '<p>Nhanh hơn thì rơi ít hơn, nhưng không ít đi theo cách bạn nghĩ: tên nhanh gấp đôi thì rơi chỉ còn <b>một phần tư</b>. Đó là lý do người ta bỏ công chuốt cánh nỏ cho khỏe. Mặt khác, dây căng hơn thì tay kéo mỏi hơn, và tay mỏi thì run.' + C('ngamthang', 'Xem lại') + '</p>'
    ] },
    coc: { title: 'Bóp lẫy: bí mật nằm ở một ngón tay', t: [
      '<p>Lỗi phổ biến nhất không phải là ngắm sai. Là <b>giật</b>.' + C('giatco', 'Giật lẫy') + C('em', 'Bóp êm') + '</p>',
      '<p>Hãy siết lẫy chậm tới mức chính bạn cũng không biết đúng lúc nào dây bật. Biết trước là người sẽ gồng, và nòng nỏ chúi xuống.</p>',
      '<p>Thử nghĩ bằng góc: ở 20 mét, đầu nỏ lệch nửa độ là mũi tên đi lạc <b>17 cm</b>. Nửa độ ấy trên cây nỏ dài 70 cm chỉ là 6 mm ở đầu nỏ. Bạn không thấy nó lệch. Chỉ tấm bia thấy.' + C('giatco', 'Lệch nửa độ') + '</p>'
    ] },
    tuthe: { title: 'Đứng và quỳ: tìm ba điểm tựa', t: [
      '<p><b>Đứng</b>: hai chân rộng bằng vai, người hơi nghiêng, khuỷu tay đỡ áp vào sườn.' + C('dungban', 'Xem') + '</p><p><b>Quỳ</b>: một gối chạm đất, khuỷu tay kia đặt gần gối còn lại. Vững hơn hẳn.' + C('quyban', 'Xem') + '</p>',
      '<p>Nín thở quá lâu thì tay run. Hít vào, thở ra một nửa, dừng chừng ba tới năm giây, rồi bóp. Quá năm giây mà chưa bắn thì <b>hạ nỏ xuống</b>, làm lại từ đầu. Bỏ một lần ngắm không mất điểm nào.</p>',
      '<p>Không ai đứng yên tuyệt đối. Đầu nỏ luôn vẽ một hình số tám nhỏ quanh tâm. Người mới cố bắt đúng lúc nó đi qua tâm, nên giật. Người giỏi chấp nhận hình số tám ấy và chỉ làm cho nó nhỏ dần.</p>'
    ] },
    batdau: { title: 'Bắt đầu: tìm người có nỏ', t: [
      '<ul><li>Hỏi câu lạc bộ ở xã, huyện vùng cao, hoặc hội đồng hương ở thành phố.</li><li>Buổi đầu bắn ở <b>5 – 10 mét</b>, bia to, phía sau là đụn đất hoặc bao cát dày.</li><li>Học cách lên dây an toàn trước, bắn sau.</li></ul>',
      '<p>Ông Tăng Văn Thủy ở Yên Thắng, Lào Cai, chủ nhiệm một câu lạc bộ 33 người, dựng hai tấm bia ngay trong sân nhà và tập gần như mọi buổi chiều. Vợ con, hàng xóm tập theo, rồi cũng đi thi.</p>',
      '<p>Tập không cần nỏ: giơ một chai nước nửa lít thẳng tay, nhìn một chấm trên tường, giữ 20 giây, thở đều. Mỗi ngày năm lần. Nhật ký bắn thì ghi ba thứ: ngắm ở đâu, cắm ở đâu, và bạn có <b>giật</b> không. Cột thứ ba dạy nhiều nhất.' + C('loat', 'Đọc một loạt năm mũi') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cánh nỏ</b>: phần cong, tích lực.</li><li><b>Lẫy</b>: cái chốt nhả dây.</li><li><b>Bia</b>: tấm tròn mười vòng, tâm cách đất 1,5 mét.</li></ul>',
      '<ul><li><b>Lên dây</b>: kéo dây mắc vào lẫy.</li><li><b>Chụm</b>: các mũi cắm gần nhau. Chụm mà lệch thì dễ sửa; tản mát mới khó.' + C('loat', 'Xem') + '</li><li><b>Bắn ná</b>: dùng ná cao su, thi chung giải với nỏ.</li></ul>',
      '<ul><li><b>Rãnh tên</b>: đường khoét trên thân nỏ cho tên nằm.</li><li><b>Khoảng chùng</b>: quãng dây đi từ lúc căng tới lúc nghỉ, càng dài tên càng nhanh.</li><li><b>Điểm ngắm giả</b>: vật khác được chọn làm mốc thay cho tâm bia.' + C('bucao', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lần đầu', icon: '🏹', intro: 'Tôi tưởng cứ khỏe là bắn được. Cụ già bên cạnh bắn mười mũi trúng chín.', order: ['cayno', 'luat', 'tuthe', 'coc', 'ngam', 'batdau', 'thuatngu'],
      notes: { coc: 'Bóp như bóp một quả trứng luộc mà không muốn vỡ.', luat: 'Đứng sau vạch, không ai được bước lên khi chưa có lệnh.' } },
    { id: 'tho-no', name: 'Thợ làm nỏ', icon: '🪵', intro: 'Khách hỏi bao giờ xong. Tôi bảo hỏi cái bếp ấy.', order: ['cayno', 'ngam', 'coc', 'tuthe', 'luat', 'batdau', 'thuatngu'],
      notes: { cayno: 'Mỗi cây luồng một tính. Tôi chuốt hai bên cánh cho bằng nhau, chuốt tới khi tay thấy bằng.', ngam: 'Cây nỏ nào cũng lệch một chút. Biết nó lệch bao nhiêu thì nó là nỏ tốt.' } },
    { id: 'vdv', name: 'Người đi thi', icon: '🎯', intro: 'Chín mũi đầu tôi bắn bằng tay. Mũi thứ mười bắn bằng bụng dạ.', order: ['tuthe', 'coc', 'ngam', 'luat', 'cayno', 'batdau', 'thuatngu'],
      notes: { tuthe: 'Bỏ một lần ngắm là chuyện bình thường. Cố bắn mới là chuyện đáng tiếc.', luat: 'Mười phút là nhiều. Đừng nhìn đồng hồ, nhìn hơi thở.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con gái tôi muốn học. Tôi hỏi: có nguy hiểm không?', order: ['batdau', 'luat', 'coc', 'tuthe', 'cayno', 'ngam', 'thuatngu'],
      notes: { batdau: 'Có người lớn biết nghề đứng cạnh, từ mũi đầu tới mũi cuối. Không có thì thôi.', coc: 'Môn này dạy cháu chờ. Ở nhà tôi chưa dạy được.' } },
    { id: 'du-khach', name: 'Khách lên bản', icon: '🧳', intro: 'Tôi trả tiền bắn ba mũi. Cả ba mũi vào bụi chuối.', order: ['ngam', 'coc', 'cayno', 'luat', 'tuthe', 'batdau', 'thuatngu'],
      notes: { ngam: 'Ngắm cao hơn tâm. Người ta không nói đâu, vì ai ở đây cũng tưởng bạn biết rồi.', cayno: 'Hỏi ai làm cây nỏ này. Thế là có chuyện cho cả buổi chiều.' } }
  ],
  close: { title: 'Lời kết: trở lại cái cuống lá', verb: 'ngắm', t: [
    '<p>Ông Phong nói với nhà báo: “Trước nay tôi chỉ lo tre già mà măng không kịp mọc.”</p><p>Tháng 8/2026, ở Gia Lai, một cô gái đoàn Điện Biên tên Lò Thị Bích bắn được <b>98 trên 100</b> điểm.' + C('loat', '▸ Một loạt năm mũi') + '</p>',
    '<p>Măng vẫn mọc. Chỉ là ở một cánh rừng khác, và mũi tên không còn nhắm vào con thú nào.' + C('em', '▸ Bóp êm') + '</p>',
    '<p>Hai mươi mét, một cái cuống lá, một cây nỏ treo gác bếp cả năm. Muốn trúng được thứ nhỏ như thế, người ta phải chậm lại ở mọi chỗ khác.' + C('cuongla', '▸ Cái cuống lá') + '</p>'
  ], challenge: [
    '<p>Bấm “Ngắm thẳng” rồi “Ngắm bù”. Mũi tên rơi bao nhiêu phân sau 20 mét?</p>',
    '<p>Bấm “Bắn năm mũi” ở tư thế đứng, rồi quỳ. Mỗi tư thế ba loạt. Chênh trung bình bao nhiêu điểm?</p>',
    '<p>Giơ thẳng tay một chiếc bút, ngắm một chấm trên tường. Quay chậm bằng điện thoại. Đầu bút vẽ hình gì?</p>'
  ] },
  warn: '<p><b>Cây nỏ là vũ khí thật</b></p><ul><li>Theo pháp luật về quản lý vũ khí, nỏ nằm trong nhóm <b>vũ khí thô sơ</b>. Muốn sở hữu, mang đi, tập luyện phải theo quy định. Hãy hỏi công an xã và câu lạc bộ trước khi mua.</li><li>Tập ở trường bắn hoặc nơi được phép, có người phụ trách, phía sau bia là ụ đất.</li><li>Không bao giờ chĩa nỏ vào người, kể cả khi chưa lên dây. Không bắn khô (bật dây mà không có tên).</li><li>Săn bắt động vật hoang dã là phạm pháp. Bài này chỉ nói về bắn bia.</li></ul>',
  next: [
    ['Bắn cung Olympic', 'Cũng mũi tên ấy, bảy mươi mét.'],
    ['Tay run và cách sống chung với nó', 'Hơi thở, cà phê, giấc ngủ.'],
    ['Đẩy gậy: môn anh em ở hội xuân', 'Hai người, một cây tre.']
  ]
};
window.GUIDE.deep = {
  ngam: [
    ['Phép tính: rơi bao nhiêu sau 20 mét', '<div class="calc">thời gian bay = 20 m ÷ 45 m/giây = 0,44 giây<br>rơi = ½ × 9,8 × 0,44² = 0,97 m</div><p>Vậy muốn trúng tâm phải nghiêng nỏ lên khoảng 2,8 độ. Tốc độ 45 m/giây là giả định cho một cây nỏ tre khỏe; cây của bạn có thể khác. Nếu tên bay 60 m/giây thì chỉ rơi 54 cm.</p>']
  ],
  luat: [
    ['Tranh luận: có nên cho nỏ kính ngắm?', '<p class="debate"><b>Muốn giữ:</b> luật yêu cầu nỏ theo kiểu dân tộc, đó là hồn của môn này; thêm kính là thành môn khác. <b>Muốn đổi:</b> có thước ngắm thì người mới dễ vào, giải quốc tế cũng dùng. Hiện nay ở các giải trong nước, bên giữ đang thắng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ở <b>Việt Nam</b>, nỏ là môn của người Mường, Mông, Thái, Tày, Ba Na, Gia Rai và nhiều dân tộc khác, từ Tây Bắc tới Tây Nguyên.</p>',
    '<p>Giải Vô địch Bắn nỏ, Bắn ná quốc gia lần thứ IX diễn ra ở Gia Lai từ 17 tới 26/8/2026, có 48 bộ huy chương và hơn 100 người của 9 đoàn. Thái Nguyên lấy 33 huy chương.</p>',
    '<p>Trên thế giới, nỏ thể thao có liên đoàn riêng (IAU), dùng nỏ hiện đại có thước ngắm, mạnh ở Thụy Sĩ, Áo, Đức. Hai thế giới ấy ít khi gặp nhau. Ai từng cầm cả hai đều nói cây nỏ tre khó hơn.</p>'
  ],
  events: [
    ['Giải Vô địch Bắn nỏ, Bắn ná quốc gia', 'năm 2026 vào tháng 8; lịch 2027 chưa thấy công bố', 'mỗi năm một nơi', 'báo và đài tỉnh chủ nhà'],
    ['Hội xuân, ngày hội văn hóa các dân tộc', 'sau Tết 2027', 'Hòa Bình cũ, Sơn La, Lào Cai, Gia Lai…', 'tới tận nơi'],
    ['Đại hội Thể dục thể thao cấp tỉnh, cấp xã', 'theo địa phương', 'gần bạn', 'vào cửa tự do, đứng sau vạch an toàn']
  ]
};
})();
