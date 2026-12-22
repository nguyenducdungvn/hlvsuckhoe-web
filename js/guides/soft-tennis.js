/* Nội dung bài "Soft tennis cho người mới" – khung ở js/guide.js, minh họa ở stage-soft-tennis.js
   Viết 22/12/2026. Chung kết đôi nam nữ Asiad 21/9/2026 theo Focus Taiwan; luật theo Liên đoàn Soft Tennis Quốc tế; lịch sử theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'soft-tennis-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ván thứ chín ở Nagoya', t: [
    '<p>Asiad, Nagoya, 21/9/2026. Chung kết đôi nam nữ môn <b>soft tennis</b>, quần vợt mềm. Đài Loan gặp chủ nhà Nhật Bản, trên quê hương của môn này.</p><p>Bốn ván đều. Còn đúng <b>một ván</b>.' + C('nagoya', 'Xem lại chín ván') + '</p>',
    '<p>Dư Khải Văn và Hoàng Thi Viện đã thua ba ván với tỉ số 1-4. Vậy mà ván nào thua xong họ cũng bám lại được. Ván cuối 7-5. Đó là huy chương vàng đầu tiên của đoàn ở kỳ Asiad ấy.</p>',
    '<p>Huấn luyện viên nói: khi một người bị khóa, người kia phải <b>nhanh chóng bình tĩnh lại</b>. Môn này chơi bằng quả bóng cao su mềm nặng ba mươi gam. Đánh mạnh mấy nó cũng chậm lại giữa đường. Nên người ta phải thắng bằng thứ khác.' + C('nhe', 'Vì sao nó chậm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: quả bóng biết bẹp', t: [
    '<p>Khi chạm vợt, bóng <b>bẹp dí</b> như cái bánh. Rồi phồng lại, và bay.' + C('dep', 'Xem') + '</p>',
    '<p>Nó ở trên dây lâu hơn bóng nỉ một chút. Người chơi giỏi dùng đúng cái “một chút” ấy để vuốt cho bóng xoáy và <b>chúi xuống</b> cuối đường.' + C('xoay', 'Xoáy') + '</p>',
    '<p>Âm thanh cũng khác. Không phải tiếng “bốp”. Là tiếng <b>“póc”</b>, tròn và nhẹ. Cả sân trường trung học Nhật chiều nào cũng vang tiếng đó.</p>'
  ] },
  blocks: {
    khac: { title: 'Khác tennis chỗ nào', t: [
      '<ul><li>Bóng <b>cao su, rỗng, không nỉ</b>, nặng 30 tới 31 gam. Bóng tennis nặng chừng 58.</li><li>Sân và luật chung gần như tennis.</li><li>Vợt nhẹ, căng dây lỏng hơn.</li></ul>',
      '<p>Nhẹ một nửa mà to gần bằng, nên gió và không khí giữ nó lại rất nhanh.' + C('nhe', 'So đường bay') + '</p>',
      '<p>Hệ quả: khó ăn điểm bằng một cú giao bóng. Các pha bóng dài. Người ta di chuyển đối thủ, đợi một quả ngắn, rồi người đứng lưới kết thúc. Nó gần với <b>cầu lông đôi</b> hơn bạn tưởng.</p>'
    ] },
    diem: { title: 'Tính điểm: 1, 2, 3, 4', t: [
      '<p>Không có 15, 30, 40. Đếm <b>một, hai, ba, bốn</b>. Bốn điểm là được một ván. 3-3 thì phải hơn hai.</p>',
      '<p>Trận bảy ván: ai được bốn ván trước là thắng. Trận chín ván: năm ván. Không có “set” như tennis.</p>',
      '<p>Nếu hòa ván tới cuối, <b>ván quyết định</b> chơi tới 7 điểm, mỗi người giao hai quả rồi đổi. Chung kết Nagoya đi đúng con đường ấy: 4-4, rồi 7-5.' + C('nagoya', 'Xem') + '</p>'
    ] },
    motmat: { title: 'Một mặt vợt cho cả hai bên', t: [
      '<p>Cầm vợt như <b>nhặt cái chảo</b> nằm úp trên sàn. Thuận tay hay trái tay đều đánh bằng <b>cùng một mặt vợt</b>.' + C('motmatvot', 'Xem') + '</p>',
      '<p>Người từ tennis sang hay lúng túng nhất chỗ này. Bù lại không cần đổi cách cầm, nên phản ứng nhanh.</p>',
      '<p>Trái tay kiểu này buộc khuỷu nâng cao và mặt vợt quay ra như gạt nước kính xe. Tập chậm trước gương: từ thuận tay, xoay cẳng tay, mặt vợt ấy vẫn nhìn về phía lưới.</p>'
    ] },
    doi: { title: 'Đôi: một người đánh, một người săn', t: [
      '<p>Đánh đôi là linh hồn của môn này. Một người ở <b>cuối sân</b> giữ bóng, một người ở <b>lưới</b> chờ cắt.' + C('doi', 'Xem') + '</p>',
      '<p>Người cuối sân đánh sâu, chéo, kiên nhẫn. Người ở lưới giả vờ bước, rụt lại, rồi lao ra đúng một lần.</p>',
      '<p>Người ở lưới giỏi không cần chạm bóng nhiều. Chỉ cần đối thủ <b>lo</b> về họ, là đường bóng đã lệch đi nửa mét. Nửa mét ấy ra ngoài sân.</p>'
    ] },
    danh: { title: 'Cú đánh', t: [
      '<p>Vung <b>dài và qua</b>, đừng đập. Đánh mạnh ngắn thì bóng bẹp rồi bay lung tung.' + C('dep', 'Xem') + '</p>',
      '<p>Để bóng rơi xuống ngang gối rồi vuốt từ dưới lên. Xoáy tới giúp bóng cao qua lưới mà vẫn rơi trong sân.' + C('xoay', 'Xem') + '</p>',
      '<p>Giao bóng cắt từ thấp dưới thắt lưng cũng có, và rất khó chịu: bóng nảy thấp rồi lạng ngang. Trên sân trong nhà, có người sống cả sự nghiệp bằng quả ấy.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Môn này còn hiếm ở ta. Nhưng sân thì có sẵn: <b>sân tennis nào cũng được</b>.</li><li>Mua bóng soft tennis qua mạng. Vợt tennis cũ của trẻ em dùng tạm được.</li><li>Hỏi các cộng đồng người Nhật, người Hàn ở Hà Nội, TP.HCM.</li></ul>',
      '<p>Rất hợp cho người mới, trẻ em, người đau khuỷu: bóng nhẹ, tay chịu ít.</p>',
      '<p>Rủ bốn người, nửa sân, đánh nhẹ qua lại. Mười phút là có pha bóng mười lần chạm. Với bóng tennis thường, người mới mất vài tháng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Ván</b> (game): tới 4 điểm.</li><li><b>Ván quyết định</b>: tới 7 điểm.' + C('nagoya', 'Xem') + '</li><li><b>Lob</b>: bóng bổng sâu.</li></ul>',
      '<ul><li><b>Zen-ei</b>: người đứng lưới.</li><li><b>Koh-ei</b>: người cuối sân.' + C('doi', 'Xem') + '</li><li><b>Shoot</b>: cú đánh thẳng, thấp, nhanh.</li></ul>',
      '<ul><li><b>Western grip</b>: cầm kiểu nhặt chảo.' + C('motmatvot', 'Xem') + '</li><li><b>Deuce</b>: 3-3, phải hơn hai điểm.</li><li><b>ISTF</b>: liên đoàn quốc tế.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'tennis', name: 'Người chơi tennis', icon: '🎾', intro: 'Tôi giao quả mạnh nhất đời mình. Nó tới nơi như một lá thư.', order: ['khac', 'motmat', 'danh', 'diem', 'doi', 'batdau', 'thuatngu'],
      notes: { motmat: 'Trái tay của tôi về lại mẫu giáo.', danh: 'Đừng đập. Vuốt. Tôi viết câu này lên cán vợt.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Bóng trúng mặt con tôi. Nó cười. Tôi mua luôn hai hộp.', order: ['batdau', 'khac', 'diem', 'danh', 'doi', 'motmat', 'thuatngu'],
      notes: { batdau: 'Đếm một, hai, ba, bốn. Con bảy tuổi tự ghi điểm được.', khac: 'Bóng nhẹ thì cổ tay con đỡ mỏi.' } },
    { id: 'cap-doi', name: 'Hai vợ chồng', icon: '💑', intro: 'Đánh đôi với nhau. Ván đầu im lặng. Ván hai có nói chuyện.', order: ['doi', 'diem', 'khac', 'danh', 'batdau', 'motmat', 'thuatngu'],
      notes: { doi: 'Khi anh cuống, em phải chậm lại. Huấn luyện viên Đài Loan nói y vậy.', diem: 'Thua 1-4 vẫn chỉ là một ván.' } },
    { id: 'hoc-nhat', name: 'Người học tiếng Nhật', icon: '🗾', intro: 'Anime nào có câu lạc bộ trường học cũng có sân này ở phía sau.', order: ['khac', 'doi', 'motmat', 'danh', 'diem', 'batdau', 'thuatngu'],
      notes: { khac: 'Bóng nỉ thời đó đắt, phải nhập. Người ta dùng bóng cao su, và giữ luôn.', thuatngu: 'Zen là trước, koh là sau. Học hai chữ, được một môn.' } },
    { id: 'dau-khuyu', name: 'Người đau khuỷu tay', icon: '🩹', intro: 'Tennis cho tôi cái khuỷu này. Soft tennis cho tôi quay lại sân.', order: ['khac', 'danh', 'motmat', 'batdau', 'doi', 'diem', 'thuatngu'],
      notes: { khac: 'Bóng nhẹ một nửa, cú sốc lên tay cũng nhẹ đi.', danh: 'Hỏi bác sĩ trước. Rồi bắt đầu bằng mười phút.' } }
  ],
  close: { title: 'Lời kết: trở lại ván thứ chín', verb: 'bám', t: [
    '<p>4-4. Một ván nữa. Họ nhìn nhau, gật một cái.' + C('nagoya', '▸ Ván cuối') + '</p>',
    '<p>Quả bóng ấy không cho ai thắng bằng một cú mạnh. Nó bắt người ta đánh thêm một quả nữa, rồi một quả nữa.</p>',
    '<p>Có những việc trong đời cũng vậy. Bạn dồn hết sức, và nó tới nơi chậm rì. <b>Thì đánh thêm một quả nữa.</b>' + C('doi', '▸ Hai người') + '</p>'
  ], challenge: [
    '<p>Bấm “Bóng nhẹ” và nhìn hai thanh dưới trái: tới vạch cuối sân mỗi quả còn bao nhiêu phần tốc độ?</p>',
    '<p>Cầm một cái chảo, giả đánh thuận tay rồi trái tay, chỉ dùng mặt đáy. Khuỷu tay bạn đi đâu?</p>',
    '<p>Lần tới bạn mình cuống, thử làm người chậm lại trước.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Khởi động vai, cổ tay. Bóng nhẹ nhưng vung vẫn nhiều.</li><li>Đánh đôi: thống nhất ai bắt quả giữa sân, kêu to.</li><li>Sân ướt thì nghỉ. Bóng cao su trên sân ướt trượt rất xa, người cũng vậy.</li><li>Đau khuỷu kéo dài trên hai tuần thì đi khám, đừng chỉ đổi môn.</li></ul>',
  next: [
    ['Tennis', 'Cùng sân, bóng nặng gấp đôi.'],
    ['Cầu lông', 'Cùng thứ kiên nhẫn, không cho bóng chạm đất.'],
    ['Thêm một quả nữa', 'Với việc bạn đang nản.']
  ]
};
window.GUIDE.deep = {
  khac: [
    ['Phép tính: bóng chậm đi bao nhiêu', '<div class="calc">lực cản làm tốc độ giảm theo quãng đường: v = v₀ × e^(−kx), k = ½ × ρ × Cd × A ÷ m<br>tennis: ½ × 1,2 × 0,55 × 0,0035 ÷ 0,058 ≈ 0,020 mỗi mét<br>soft tennis: ½ × 1,2 × 0,50 × 0,0034 ÷ 0,0305 ≈ 0,033 mỗi mét<br>sau 24 m: tennis còn e^(−0,48) ≈ 62%, soft tennis còn e^(−0,80) ≈ 45%</div><p>Đánh cùng 100 km/giờ thì tới cuối sân một quả còn 62, một quả còn 45. Khối lượng bóng theo luật; hệ số cản là giá trị thường dùng cho bóng nỉ và bóng trơn, chưa tính xoáy.</p>']
  ],
  diem: [
    ['Số liệu: chín ván ở Nagoya', '<table class="mini"><tr><td>Đài Loan</td><td>2</td><td>5</td><td>4</td><td>1</td><td>1</td><td>4</td><td>1</td><td>4</td><td><b>7</b></td></tr><tr><td>Nhật Bản</td><td>4</td><td>3</td><td>2</td><td>4</td><td>4</td><td>0</td><td>4</td><td>1</td><td><b>5</b></td></tr></table><p>Cộng lại: 29 điểm và 27 điểm. Cách nhau hai quả bóng sau cả một trận chung kết.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ra đời ở <b>Nhật Bản năm 1884</b>, khi bóng tennis thật còn đắt và hiếm. Mạnh nhất: Nhật, Hàn Quốc, Đài Loan. Liên đoàn quốc tế có 60 thành viên tính tới 2022.</p>',
    '<p>Có ở Asiad từ thập niên 1990. SEA Games 2023 ở Campuchia cũng có, và không thấy tên Việt Nam trong bảng huy chương.</p>',
    '<p>Khi xem, đừng nhìn người đánh. Nhìn người đứng lưới. Cả trận xoay quanh việc họ bước hay không bước.</p>'
  ],
  events: [
    ['Asiad 2030', 'lịch thi đấu chưa thấy công bố', 'Doha, Qatar', 'xem lại Nagoya 2026 trên kênh của ban tổ chức'],
    ['Giải vô địch thế giới', 'bốn năm một lần; kỳ gần nhất 2024 ở Anseong, Hàn Quốc', 'kỳ sau chưa thấy công bố', 'softtennis-istf.com'],
    ['Giải học sinh toàn Nhật', 'mùa hè hằng năm', 'Nhật Bản', 'tìm “ソフトテニス インターハイ”']
  ]
};
})();
