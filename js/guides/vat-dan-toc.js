/* Nội dung bài "Vật dân tộc cho người mới" – khung ở js/guide.js, minh họa ở stage-vat-dan-toc.js
   Viết 22/12/2026. Hội vật 2026 theo Báo Văn Hóa, VTC News, Tuổi Trẻ News; giải quốc gia theo Tiền Phong; luật theo Báo ảnh Việt Nam và điều lệ giải ở Hà Nam. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vat-dan-toc-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mùng bốn Tết, sới vật Mai Động', t: [
    '<p>Hà Nội, 20/2/2026, mùng bốn Tết. Sân đình Mai Động chật người. Trống <b>thùng thùng</b>. Hai người đàn ông đóng khố bước ra, chưa ai chạm vào ai, mà cả sân đã im.</p><p>Họ <b>múa</b> trước.' + C('xedai', 'Xe đài') + '</p>',
    '<p>Người ta gọi keo đầu tiên là <b>vật thờ</b>, để thưa với Thành hoàng rằng hội bắt đầu. Ở Mai Động, vị thần ấy là Đô úy Tam Trinh, tướng của Hai Bà Trưng, được dân làng tôn làm tổ của môn vật.' + C('vattho', 'Vật thờ') + '</p>',
    '<p>Luật thì trẻ con cũng thuộc: ai <b>lấm lưng trắng bụng</b> là thua. Thắng thì cả sân reo. Thua thì được vỗ vai. Phóng viên có mặt ở đó viết: <i>“Ở đây, không có sự cay cú ăn thua.”</i>' + C('trangbung', 'Lấm lưng trắng bụng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng trống biết trước', t: [
    '<p>Người cầm trống không đánh cho vui. Hai người còn dò nhau, trống <b>thưa</b>. Một người vào miếng, trống <b>dồn</b>. Bạn nhắm mắt cũng biết trận đang ở đâu.</p>',
    '<p>Vật cổ truyền không có điểm nhấp nháy, không thảm, không áo. Chỉ có đất, cát, và hai cái lưng trần còn hơi rét tháng Giêng.</p>',
    '<p>Rồi một người lọt xuống dưới, nhấc bổng cả trăm ký lên khỏi mặt đất. Trong nửa giây ấy <b>không còn tiếng trống nào</b>. Người đánh trống cũng quên.' + C('boc', 'Nhấc bổng') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: hai vai chạm đất', t: [
      '<ul><li>Đóng <b>khố</b>, cởi trần.</li><li>Thắng khi làm đối thủ nằm ngửa, <b>hai vai chạm đất</b>.' + C('trangbung', 'Xem') + '</li><li>Không đấm, không đá, không bẻ khớp, không bóp cổ.</li></ul>',
      '<p>Nhiều hội còn tính thắng khi <b>nhấc bổng</b> đối thủ khỏi mặt đất. Hội làng thường đánh theo keo, tới khi có người thua.' + C('boc', 'Xem') + '</p>',
      '<p>Giải chính thức có hiệp, thường hai hiệp năm phút, có trọng tài cầm chịch và người đánh trống. Mỗi làng thêm bớt vài điều, nên trước khi vào sới phải hỏi <b>lệ làng</b>. Vật tự do ở Olympic thì chấm điểm từng động tác; ở đây, một khoảnh khắc là đủ.</p>'
    ] },
    xedai: { title: 'Xe đài: múa trước khi vật', t: [
      '<p>Hai người bước nhẹ, tay uốn lượn, xoay quanh nhau. Nhìn như múa. Đó là <b>xe đài</b>.' + C('xedai', 'Xem') + '</p>',
      '<p>Nó chào thần, chào thầy, chào bà con. Nó cũng làm nóng khớp và cho mình liếc xem đối thủ chân nào trụ, chân nào nhẹ.</p>',
      '<p>Có giải ghi hẳn vào điều lệ: <b>không xe đài, hoặc làm sai, thì không được vật</b>. Mỗi vùng một kiểu tay. Người sành nhìn xe đài là đoán được quê.</p>'
    ] },
    mieng: { title: 'Vài miếng để biết mà xem', t: [
      '<ul><li><b>Cất vó</b>: lùa tay, hất một chân đối thủ lên.' + C('catvo', 'Xem') + '</li><li><b>Bốc</b>: chui thấp, nhấc bổng.' + C('boc', 'Xem') + '</li><li><b>Sườn</b>: ghé hông, lật qua sườn.' + C('suon', 'Xem') + '</li></ul>',
      '<p>Miếng nào cũng cần <b>mồi</b>: đẩy tới để họ đẩy lại, rồi mượn luôn sức ấy. Tập một miếng cho thành thói quen, đừng học mười miếng.</p>',
      '<p>Chống miếng quan trọng hơn. Bị luồn chân thì hạ thấp, chân lùi ra. Bị bốc thì móc chân mình vào chân họ. Người vật giỏi sống được mười phút dưới tay người khỏe hơn, và thắng ở phút thứ mười một.</p>'
    ] },
    congto: { title: 'Thấp là vàng', t: [
      '<p>Nhìn hình dưới trái: trọng tâm càng <b>thấp</b>, chân càng <b>rộng</b>, càng khó đổ.' + C('trongtam', 'Thử đẩy') + '</p>',
      '<p>Đầu gối gập, lưng thẳng, mông thấp. Trán tựa vai đối thủ. Tay lúc nào cũng tìm nắm, nhưng chân không bao giờ chụm.</p>',
      '<p>Cất vó hay ở chỗ nó <b>rút một chân ghế</b>. Đang hai chân, mặt đỡ rộng nửa mét. Mất một chân, mặt đỡ chỉ còn một bàn chân. Lúc ấy một đứa trẻ cũng đẩy ngã được người trăm ký.' + C('catvo', 'Rút một chân') + '</p>'
    ] },
    hoi: { title: 'Hội vật nào', t: [
      '<ul><li><b>Mai Động</b>, Hà Nội: mùng 4 Tết.</li><li><b>Liễu Đôi</b>, vùng Hà Nam cũ: mùng 5.</li><li><b>Thủ Lễ</b>, Huế: mùng 6.</li><li><b>Làng Sình</b>, Huế: mùng 10.</li></ul>',
      '<p>Ở Liễu Đôi, hội mở bằng năm keo của <b>trai rốt</b>: những bé trai sinh cuối cùng trong làng. Bé quá thì cha vật thay. Có nhà ông nội phải ra.</p>',
      '<p>Tháng 3/2026, một hội làng ở Hạ Bằng, Hà Nội mở hẳn trận thách đấu quốc tế: Việt Nam, Nga, Belarus, Pháp. Nguyễn Thế Cử, chín năm liền vô địch quốc gia vật dân tộc, thắng người Nga trong một trận phải dừng vì đối thủ chấn thương nặng. Hội vui, nhưng <b>có y tế đứng cạnh sới</b> là điều phải có.' + C('khuba', 'Luồn ra sau lưng') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Hà Nội, Bắc Ninh, Thanh Hóa, Ninh Bình, Huế có lò vật lâu đời.</li><li>Trẻ em học từ tám, chín tuổi, trên thảm.</li><li>Tháng đầu học <b>ngã</b>, chưa học thắng.</li></ul>',
      '<p>Xem hội trước đã. Đến sớm, ngồi phía trống. Hỏi cụ bên cạnh, cụ sẽ bình luận cả buổi.</p>',
      '<p>Nhiều hội cho khách đăng ký vật. Đừng, nếu bạn chưa từng tập. Người bên kia có thể là vận động viên tỉnh về quê ăn Tết. Đầu năm 2026 báo có đưa tin người tử vong sau khi vật ở hội làng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Sới</b>: sân vật.</li><li><b>Keo</b>: một trận.</li><li><b>Đô vật</b>: người vật.</li></ul>',
      '<ul><li><b>Xe đài</b>: múa chào.' + C('xedai', 'Xem') + '</li><li><b>Miếng</b>: đòn vật.' + C('suon', 'Xem') + '</li><li><b>Cầm chịch</b>: người điều khiển keo vật.</li></ul>',
      '<ul><li><b>Vật thờ</b>: keo mở hội.' + C('vattho', 'Xem') + '</li><li><b>Trai rốt</b>: bé trai sinh sau cùng trong làng.</li><li><b>Lèo</b>: giải thưởng, xưa là tấm lụa đỏ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-xem', name: 'Người đi hội', icon: '🧧', intro: 'Tôi đi xem hoa. Nghe tiếng trống, tôi quên hoa.', order: ['luat', 'xedai', 'hoi', 'mieng', 'congto', 'batdau', 'thuatngu'],
      notes: { luat: 'Một câu là hiểu hết: ai trắng bụng thì thua.', hoi: 'Mang giày cũ. Đứng gần sới là có bùn.' } },
    { id: 'ong-gia', name: 'Cụ ngồi hàng đầu', icon: '👴', intro: 'Tôi vật ở sân này năm mười bảy tuổi. Thua. Giờ tôi bình luận.', order: ['mieng', 'xedai', 'congto', 'luat', 'hoi', 'batdau', 'thuatngu'],
      notes: { mieng: 'Nhìn bàn chân. Tay nó lừa mình, chân thì không.', xedai: 'Thằng nào xe đài vội là thằng ấy đang run.' } },
    { id: 'vat-tu-do', name: 'Người tập vật tự do', icon: '🤼', intro: 'Không áo, không thảm, không điểm. Tôi lạc mất mười giây đầu.', order: ['luat', 'congto', 'mieng', 'batdau', 'xedai', 'hoi', 'thuatngu'],
      notes: { luat: 'Không có “ba điểm”. Hoặc xong, hoặc chưa.', mieng: 'Khố là tay nắm. Thứ mà vật tự do không có.' } },
    { id: 'phu-nu', name: 'Người nữ mê vật', icon: '💪', intro: 'Hội xưa không cho con gái vào sới. Giờ có nơi treo riêng một giải.', order: ['batdau', 'hoi', 'luat', 'mieng', 'congto', 'xedai', 'thuatngu'],
      notes: { batdau: 'Học ở lò tỉnh, trên thảm, rồi hẵng về hội.', hoi: 'Hỏi trước lệ làng. Có nơi mở, có nơi chưa.' } },
    { id: 'ky-su', name: 'Kỹ sư tò mò', icon: '🔧', intro: 'Một cái ghế, hai chân, và ai đó đang cưa một chân.', order: ['congto', 'mieng', 'luat', 'xedai', 'batdau', 'hoi', 'thuatngu'],
      notes: { congto: 'Hạ trọng tâm hai gang lợi hơn nặng thêm mười ký.', mieng: 'Cất vó là bài toán mặt chân đế đẹp nhất tôi từng thấy ngoài sân đình.' } }
  ],
  close: { title: 'Lời kết: trở lại sân đình', verb: 'đỡ', t: [
    '<p>Người thắng chìa tay kéo người thua dậy. Lưng người kia dính đầy cát.' + C('trangbung', '▸ Trắng bụng') + '</p>',
    '<p>Mai họ cùng ngồi một mâm. Có khi là anh em họ. Làng nhỏ, cãi nhau cả năm cũng phải gặp.</p>',
    '<p>Có lẽ vì vậy người xưa bày ra trò này vào tháng Giêng. Vật nhau một lần cho hết, có trống, có luật, có thần làm chứng. <b>Rồi phủi cát, và bắt đầu năm mới.</b>' + C('xedai', '▸ Chào nhau') + '</p>'
  ], challenge: [
    '<p>Bấm “Thử đẩy” và xem hình nào đổ trước. Rồi đứng dậy, làm đúng thế đứng khó đổ ấy.</p>',
    '<p>Tết này tìm một hội vật cách nhà dưới một tiếng xe. Đi, tắt điện thoại, nghe trống.</p>',
    '<p>Có người trong nhà bạn đang giận? Chìa tay ra trước. Người thắng luôn là người kéo người kia dậy.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Chưa từng tập thì đừng vào sới, dù bạn bè xúi, nhất là khi đã uống rượu.</li><li>Học ngã trước: thu cằm, tròn lưng, không chống tay thẳng.</li><li>Bị nhấc bổng thì đừng ưỡn cổ. Cổ là chỗ nguy hiểm nhất.</li><li>Ngã mà đau cổ, tê tay chân: nằm yên, không ai được dựng dậy, gọi 115.</li></ul>',
  next: [
    ['Vật Olympic', 'Cũng hai người, thêm thảm và bảng điểm.'],
    ['Sumo', 'Người anh em ở xa, cũng đóng khố, cũng chào thần.'],
    ['Kéo người kia dậy', 'Keo nào cũng phải kết bằng câu này.']
  ]
};
window.GUIDE.deep = {
  congto: [
    ['Phép tính: đẩy bao nhiêu thì đổ', '<div class="calc">người 80 kg, trọng lượng chừng 785 N<br>đứng thẳng, trọng tâm cao 1,0 m, mép chân cách 0,15 m: đẩy 785 × 0,15 ÷ 1,0 ≈ 118 N là đổ<br>hạ thấp còn 0,65 m, chân mở, mép cách 0,40 m: 785 × 0,40 ÷ 0,65 ≈ 483 N</div><p>Cùng một người, khó đổ hơn gấp bốn. Coi lực đẩy đặt ngang trọng tâm và người cứng như khúc gỗ; người thật còn biết bước chân.</p>']
  ],
  luat: [
    ['Số liệu: giải quốc gia 2026', '<table class="mini"><tr><td>Lần thứ</td><td>30</td></tr><tr><td>Ngày</td><td>8 – 16/10/2026, Bắc Ninh</td></tr><tr><td>Đô vật</td><td>150, từ 12 đơn vị</td></tr><tr><td>Hạng cân</td><td>18, từ 48 kg tới trên 100 kg</td></tr><tr><td>Hạng nặng nhất</td><td>Hà Văn Hiếu, Ninh Bình</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đồng bằng Bắc Bộ, Thanh Hóa, Huế. Hầu hết các hội nằm gọn trong <b>mười ngày đầu tháng Giêng</b>.</p>',
    '<p>Giải quốc gia riêng cho vật dân tộc đã tổ chức tới lần thứ 30. Nhiều đô vật Olympic của Việt Nam lớn lên từ sới làng.</p>',
    '<p>Ngồi gần trống. Người đánh trống là bình luận viên giỏi nhất, và không nói câu nào.</p>'
  ],
  events: [
    ['Hội vật Mai Động', 'mùng 4 Tết, tức 9/2/2027', 'Hà Nội', 'đến sân đình, vào tự do'],
    ['Hội vật làng Sình', 'mùng 10 tháng Giêng, tức 15/2/2027', 'Huế', 'đến trước 8 giờ sáng'],
    ['Giải vô địch quốc gia vật dân tộc', 'thường vào mùa thu; lịch 2027 chưa thấy công bố', 'luân phiên', 'trang Cục Thể dục thể thao']
  ]
};
})();
