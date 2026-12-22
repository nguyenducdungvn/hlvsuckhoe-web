/* Nội dung bài "Boccia và goalball cho người mới" – khung ở js/guide.js, minh họa ở stage-boccia-goalball.js
   Viết 22/12/2026. Boccia ở Hà Nội theo Báo Văn Hóa; chung kết goalball Paris 2024 theo Japan Times; luật theo Wikipedia. Thời gian phản ứng là phép tính ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'boccia-goalball-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người đứng quay lưng lại sân', t: [
    '<p>Nhà thi đấu Cầu Giấy, Hà Nội, tháng 11/2026. Một vận động viên ngồi xe lăn, trước mặt là một cái máng dốc. Người trợ thủ xoay máng, đặt bóng lên. Người trợ thủ ấy <b>quay lưng lại sân</b>. Luật cấm quay đầu nhìn.' + C('mangdoc', 'Xem') + '</p>',
    '<p>Mọi quyết định là của người ngồi xe: lệch trái một chút, cao lên, dừng. Bóng lăn. Một bài báo viết về buổi ấy có câu này: cần giúp sức <b>không có nghĩa là phải nhường quyền quyết định</b>.</p>',
    '<p>Môn đó là <b>boccia</b>. Bài này còn kể một môn nữa, <b>goalball</b>, nơi cả sân bịt mắt và khán giả phải im lặng để nghe quả bóng.' + C('bitmat', 'Xem') + ' Hai môn dành riêng cho người khuyết tật, không môn nào là bản rút gọn của môn khác.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: năm nghìn người nín thở', t: [
    '<p>Trong goalball, khán giả <b>không được reo</b> khi bóng đang lăn. Cả nhà thi đấu im, chỉ có tiếng chuông trong quả bóng.' + C('bitmat', 'Xem') + '</p>',
    '<p>Bóng vào lưới, rồi mới được hét. Tiếng hét ấy bị giữ lại mười giây nên to gấp đôi.</p>',
    '<p>Còn boccia thì chậm. Một quả bóng da lăn hai mét, chạm nhẹ quả khác, đổi hết cục diện.' + C('dayjack', 'Xem') + ' Không ai chạy, và tim ai cũng chạy. Tôi xem hai môn này xong thì thấy mình đã hiểu chữ “thể thao” hơi hẹp.</p>'
  ] },
  blocks: {
    lagi: { title: 'Hai môn, cho ai', t: [
      '<ul><li><b>Boccia</b>: cho người bại não và người liệt nặng tay chân.' + C('satjack', 'Xem') + '</li><li><b>Goalball</b>: cho người khiếm thị.' + C('nemgoal', 'Xem') + '</li></ul>',
      '<p>Boccia vào Paralympic năm 1984. Goalball ra đời năm 1946, do Hans Lorenzen và Sepp Reindle nghĩ ra để giúp cựu binh mù sau chiến tranh.</p>',
      '<p>Cả hai đều chơi chung được: người lành ngồi xuống ghế ném boccia, hoặc đeo bịt mắt chơi goalball, là <b>bình đẳng ngay</b>. Trường học nào muốn dạy về hòa nhập, xin mời thử một tiết. Hiệu quả hơn mười bài phát biểu.</p>'
    ] },
    boccialuat: { title: 'Luật boccia', t: [
      '<p>Ném quả bóng trắng, gọi là <b>jack</b>, ra trước. Mỗi bên <b>sáu quả</b>, đỏ hoặc xanh. Ai có bóng gần jack nhất thì thắng lượt.' + C('satjack', 'Xem') + '</p>',
      '<p>Điểm: đếm số bóng của bên thắng nằm gần jack hơn quả gần nhất của đối thủ. Trận cá nhân bốn lượt. Bên đang <b>xa hơn</b> thì ném tiếp.</p>',
      '<p>Sân 12,5 × 6 mét, sàn phẳng. Bóng nặng 275 gam, có quả mềm, quả cứng: mềm thì dừng ngay, cứng thì lăn. Ném, lăn, đẩy bằng chân, hay dùng máng đều được, tùy hạng.</p>'
    ] },
    bocciachien: { title: 'Ba nước hay của boccia', t: [
      '<ul><li><b>Đặt sát</b>: dán bóng vào jack.' + C('satjack', 'Xem') + '</li><li><b>Chặn đường</b>: để bóng nằm giữa jack và đối thủ.' + C('chanduong', 'Xem') + '</li><li><b>Đẩy jack</b>: dời đích về phía mình.' + C('dayjack', 'Xem') + '</li></ul>',
      '<p>Nhìn thì giống bi sắt. Khác ở chỗ quả đích nhẹ, <b>đẩy đi rất dễ</b>, nên dẫn trước chưa chắc.</p>',
      '<p>Người giỏi ném jack tới đúng cự ly mà đối thủ ghét. Có người ném xa thì chuẩn, gần thì hỏng. Ván cờ bắt đầu từ quả bóng trắng, trước khi có quả màu nào lăn ra.</p>'
    ] },
    hang: { title: 'Bốn hạng boccia', t: [
      '<ul><li><b>BC1</b>: ném bằng tay hoặc chân, có trợ thủ.</li><li><b>BC2</b>: ném bằng tay, tự làm.</li><li><b>BC3</b>: dùng máng, có trợ thủ.' + C('mangdoc', 'Xem') + '</li><li><b>BC4</b>: liệt nặng do nguyên nhân khác, tự làm.</li></ul>',
      '<p>Ở BC3, vận động viên có thể thả bóng bằng tay, bằng que gắn ở đầu, hay ngậm ở miệng.</p>',
      '<p>Trợ thủ quay lưng, không nói, không ra hiệu. Họ là đôi tay, không phải cái đầu. Nhiều cặp là mẹ và con. Bạn thử nghĩ xem, ở nhà, có bao nhiêu lần mình giúp ai đó mà không nói thêm câu nào.</p>'
    ] },
    goalluat: { title: 'Luật goalball', t: [
      '<p>Mỗi đội <b>ba người</b>, tất cả bịt mắt kín. Lăn quả bóng có <b>chuông</b> vào khung thành rộng chín mét bên kia.' + C('nemgoal', 'Xem') + '</p>',
      '<p>Bên thủ nằm ngang người ra chắn. Bắt được bóng thì phải ném trả trong <b>mười giây</b>.</p>',
      '<p>Sân 18 × 9 mét, đúng bằng sân bóng chuyền. Vạch kẻ có dây chìm bên dưới để sờ bằng tay chân mà biết mình ở đâu. Hai hiệp, mỗi hiệp mười hai phút. Bóng nặng 1,25 ký, ở đỉnh cao rời tay hơn 60 km/h, tới nơi chưa đầy một giây.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<p><b>Boccia</b>: người bại não ở miền Bắc chơi từ năm 2021. Có câu lạc bộ, nhóm chơi ở Hà Nội, Bắc Ninh, Hưng Yên, Đà Nẵng.</p>',
      '<p>Hỏi hội gia đình người bại não (CPFAV), hoặc Ủy ban Paralympic Việt Nam. Ở nhà: hai màu bóng vải, một quả trắng, sàn nhà.</p>',
      '<p><b>Goalball</b>: hỏi trường và hội người mù ở tỉnh. Muốn thử một buổi: khăn bịt mắt, một quả bóng bọc trong túi ni lông cho kêu, sàn sạch, dán dây dưới băng keo làm vạch. Lăn thôi, đừng ném. Và mọi người phải thật im.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Jack</b>: quả bóng trắng, là đích.</li><li><b>Bịt mắt</b>: ai cũng đeo, kể cả người mù hẳn.</li><li><b>Paralympic</b>: Olympic của người khuyết tật.</li></ul>',
      '<ul><li><b>Lượt (end)</b>: ném hết bóng của hai bên.</li><li><b>Máng (ramp)</b>: máng dốc cho hạng BC3.' + C('mangdoc', 'Xem') + '</li><li><b>Trung phong</b>: người đứng giữa hàng thủ goalball.</li></ul>',
      '<ul><li><b>Penalty goalball</b>: một người giữ cả khung chín mét.</li><li><b>Bàn thắng vàng</b>: ghi trước ở hiệp phụ là thắng.' + C('banvang', 'Xem') + '</li><li><b>Phân hạng</b>: xếp người có mức khuyết tật tương đương thi với nhau.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'gia-dinh', name: 'Gia đình có con khuyết tật', icon: '👩‍👦', intro: 'Lần đầu con tôi cãi trọng tài. Tôi khóc vì mừng.', order: ['batdau', 'lagi', 'hang', 'boccialuat', 'bocciachien', 'goalluat', 'thuatngu'],
      notes: { batdau: 'Buổi đầu chỉ cần ngồi xem. Con tự đòi buổi hai.', hang: 'Con quyết định. Mẹ xoay máng. Mẹ học được nhiều nhất.' } },
    { id: 'nguoi-moi', name: 'Người chưa biết gì', icon: '🙋', intro: 'Tôi bịt mắt vào, bước ba bước, rồi đứng im. Trên sàn phẳng.', order: ['lagi', 'boccialuat', 'goalluat', 'bocciachien', 'hang', 'batdau', 'thuatngu'],
      notes: { goalluat: 'Họ lao ra chắn một quả bóng không nhìn thấy. Tôi thì sợ cái bàn.', boccialuat: 'Dễ hiểu trong một phút. Khó trong một đời.' } },
    { id: 'giao-vien', name: 'Giáo viên thể dục', icon: '🏫', intro: 'Tiết ấy cả lớp chơi được. Cả lớp, không trừ ai.', order: ['batdau', 'boccialuat', 'goalluat', 'lagi', 'bocciachien', 'hang', 'thuatngu'],
      notes: { batdau: 'Bóng vải và băng dính. Kinh phí chừng một bữa sáng.', goalluat: 'Lớp ồn nhất trường tự nhiên im phăng phắc.' } },
    { id: 'van-dong-vien', name: 'Vận động viên', icon: '🥇', intro: 'Đừng khen tôi nghị lực. Khen quả bóng vừa rồi.', order: ['bocciachien', 'goalluat', 'hang', 'boccialuat', 'lagi', 'batdau', 'thuatngu'],
      notes: { bocciachien: 'Giữ quả cuối. Người giữ quả cuối giữ ván.', goalluat: 'Tôi nghe bóng rời tay họ, nghe luôn họ đang mệt.' } },
    { id: 'khan-gia', name: 'Khán giả', icon: '📣', intro: 'Môn duy nhất tôi bị nhắc vì vỗ tay.', order: ['goalluat', 'bocciachien', 'lagi', 'boccialuat', 'hang', 'batdau', 'thuatngu'],
      notes: { goalluat: 'Tắt chuông điện thoại. Thật sự tắt.', bocciachien: 'Đợi quả thứ sáu. Mọi thứ lật ở đó.' } }
  ],
  close: { title: 'Lời kết: trở lại cái máng dốc', verb: 'chơi', t: [
    '<p>Người trợ thủ vẫn quay lưng. Vận động viên nhìn quả bóng trắng, và gật đầu.' + C('mangdoc', '▸ Lăn') + '</p>',
    '<p>Ở Paris 2024, chung kết goalball nam, Nhật và Ukraine hòa 3-3. Sang hiệp phụ, Yuto Sano ghi bàn thắng vàng. Bịt mắt, anh biết bóng vào bằng tai: còi, rồi tiếng hét bị giữ lại nãy giờ.' + C('banvang', '▸ Nghe') + '</p>',
    '<p>Giúp một người đôi khi là làm hộ. Nhiều khi hơn là <b>đưa cái máng, rồi quay lưng lại</b>.</p>'
  ], challenge: [
    '<p>Bấm ba nước boccia, đoán xem bên nào được mấy điểm.</p>',
    '<p>Bịt mắt, ngồi xuống sàn, nhờ người lăn một quả bóng bọc túi ni lông. Chỉ tay về phía nó.</p>',
    '<p>Tìm một trận goalball trên mạng, xem năm phút, tai đeo tai nghe.</p>'
  ] },
  warn: '<p><b>Lưu ý</b></p><ul><li>Hỏi trước khi giúp. Không đẩy xe lăn của ai khi chưa được đồng ý.</li><li>Người bại não nên hỏi bác sĩ hoặc kỹ thuật viên phục hồi chức năng về tư thế ngồi trước khi tập nhiều.</li><li>Goalball cho người mới: chỉ lăn bóng, đeo bảo vệ khuỷu và gối, sàn không vật cản.</li><li>Bịt mắt đi lại phải có người dẫn.</li></ul>',
  next: [
    ['Bi sắt', 'Họ hàng gần của boccia, chơi ngoài sân.'],
    ['Bowling', 'Cũng lăn, cũng chờ, ồn hơn.'],
    ['Bi đá trên băng', 'Cũng đẩy bóng của nhau, trên băng.']
  ]
};
window.GUIDE.deep = {
  goalluat: [
    ['Phép tính: chưa tới một giây', '<div class="calc">bóng 60 km/h ≈ 16,7 m/giây<br>đi chừng 14 m từ chỗ buông tới hàng thủ → 0,84 giây<br>trong lúc đó: nghe hướng, quyết định, duỗi cả người ra</div><p>Ba người nằm ngang che chừng 6 trên 9 mét khung thành. Ba mét còn lại, họ che bằng tai.</p>']
  ],
  boccialuat: [
    ['Ví dụ tính điểm', '<table class="mini"><tr><td>Đỏ cách jack</td><td>8, 15, 30 cm</td></tr><tr><td>Xanh gần nhất</td><td>22 cm</td></tr><tr><td>Kết quả</td><td>đỏ được 2 điểm</td></tr></table><p>Quả 30 cm của đỏ không tính, vì xanh có quả gần hơn nó.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Boccia mạnh ở <b>Hàn Quốc, Thái Lan, Anh, Hồng Kông</b>. Goalball mạnh ở <b>Brazil, Nhật, Thổ Nhĩ Kỳ, Ukraine</b>.</p>',
    '<p>ASEAN Para Games 13, tháng 1/2026, Nakhon Ratchasima: boccia có 56 người từ 8 nước, Singapore dẫn đầu với 4 huy chương vàng.</p>',
    '<p>Goalball nữ: Thổ Nhĩ Kỳ thắng ba Paralympic liền. Sevda Altunoluk ghi bốn bàn ở chung kết Paris. Xem lần đầu thì nhắm mắt ba mươi giây, chỉ nghe.</p>'
  ],
  events: [
    ['Paralympic Los Angeles 2028', '15–27/8/2028', 'Mỹ', 'kênh YouTube của Ủy ban Paralympic Quốc tế'],
    ['ASEAN Para Games 14', 'sau SEA Games 34, năm 2027; ngày chưa thấy công bố', 'Malaysia', 'trang của ban tổ chức'],
    ['Các buổi chơi boccia ở Hà Nội', 'hỏi câu lạc bộ', 'Hà Nội, Bắc Ninh, Hưng Yên, Đà Nẵng', 'trang của hội người bại não']
  ]
};
})();
