/* Nội dung bài "Đi bộ hằng ngày cho người mới" – khung ở js/guide.js, minh họa ở stage-di-bo-hang-ngay.js
   Viết 22/12/2026. Số bước: phân tích gộp 57 nghiên cứu, Lancet Public Health 2025; nhịp bước: CADENCE-Adults 2019; Vierdaagse: Wikipedia, 4daagse.nl. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'di-bo-hang-ngay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Đi đều', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người đi bộ lần thứ 71', t: [
    '<p>Nijmegen, Hà Lan, tháng 7/2018. Một cụ ông 86 tuổi tên Bert van der Lans đi hết bốn ngày đường dài. Đó là lần thứ <b>71</b> cụ hoàn thành chuyến đi này. Hai bên đường người ta tặng hoa lay ơn.' + C('nijmegen', 'Đi thử bốn ngày') + '</p>',
    '<p>Chuyến đi ấy tên là <b>Vierdaagse</b>, nghĩa là bốn ngày. Mỗi ngày 30, 40 hoặc 50 km tùy tuổi. Năm 2026 có 45.761 người xuất phát, 42.137 người về đích. Không ai được xếp hạng.' + C('nijmegen', 'Xem bốn ngày') + '</p>',
    '<p>Năm đầu tiên, 1909, có 306 người lính và mười người dân. Hơn một thế kỷ sau, môn dễ nhất thế giới vẫn kéo được cả một thành phố ra đường. Bài này không bắt bạn đi 40 km. Nó hỏi ba việc nhỏ hơn: đi <b>bao nhiêu</b>, đi <b>nhanh cỡ nào</b>, và làm sao để <b>mai còn đi</b>.' + C('nhanh', 'Bắt đầu') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tốc độ của người nhìn thấy mọi thứ', t: [
    '<p>Đi xe máy, bạn thấy con phố. Đi bộ, bạn thấy cây khế nhà số 12 đã có quả. Chậm vừa đủ để nhìn, nhanh vừa đủ để tới nơi.' + C('dao', 'Đi dạo') + '</p>',
    '<p>Đi cạnh nhau, hai người không phải nhìn vào mắt nhau, nên nhiều chuyện khó lại dễ nói hơn. Tôi có vài cuộc trò chuyện quan trọng nhất đời mình trên vỉa hè, không phải ở bàn ăn.</p>',
    '<p>Mỗi bước là một cú ngã được đỡ kịp: thân đổ tới, chân kia vươn ra. Đi bộ tiết kiệm sức vì cơ thể lên xuống như một con lắc lộn ngược, đổi độ cao thành tốc độ rồi đổi lại. Bạn làm việc đó hàng nghìn lần một ngày mà không cần nghĩ.' + C('nhanh', 'Nhìn hông lên xuống') + '</p>'
  ] },
  blocks: {
    baonhieu: { title: 'Bao nhiêu bước thì đủ', t: [
      '<p>Không cần 10.000. Khoảng <b>7.000 bước</b> đã được phần lớn lợi ích.' + C('b7', 'Xem 7.000') + '</p><p>Đang đi 2.000 thì lên 4.000 đã là bước tiến thật sự.' + C('b2', 'Xem 2.000') + '</p>',
      '<p>Một phân tích gộp 57 nghiên cứu đăng năm 2025 thấy: người đi 7.000 bước mỗi ngày có nguy cơ tử vong <b>thấp hơn 47%</b> so với người đi 2.000. Lên 10.000 thì gần như không thấp hơn nữa.' + C('b10', 'Xem 10.000') + '</p>',
      '<p>Đọc cho đúng: đây là <b>mối liên quan</b>. Người khỏe thì đi được nhiều, nên một phần chênh lệch có thể đến từ việc họ vốn khỏe. Các tác giả đã cố điều chỉnh, nhưng không thể gạt hết. Điều chắc hơn là hình dạng đường cong: đoạn đầu dốc nhất. Người đi ít nhất được lợi nhiều nhất khi đi thêm.' + C('b7', 'Xem cột') + '</p>'
    ] },
    nhanh: { title: 'Nhanh cỡ nào', t: [
      '<p>Thử nói chuyện khi đi. Vẫn nói được cả câu, nhưng <b>không hát nổi</b>: đó là đi nhanh vừa phải.' + C('nhanh', 'Đi nhanh') + '</p><p>Hát được cả bài thì bạn đang đi dạo.' + C('dao', 'Đi dạo') + '</p>',
      '<p>Muốn có số thì đếm bước. Khoảng <b>100 bước mỗi phút</b> là mức vừa, khoảng <b>130</b> là mức nặng.' + C('rat', '130 bước') + '</p><p>Đếm trong 15 giây rồi nhân bốn: được 25 bước là đạt 100.</p>',
      '<p>Mốc 100 và 130 đến từ nghiên cứu đo trực tiếp trên 76 người từ 21 đến 40 tuổi. Người lớn tuổi, chân dài hay ngắn, đường dốc đều làm lệch vài bước. Hãy coi đó là mốc để thử, còn hơi thở mới là trọng tài.' + C('nhanh', '100 bước') + '</p>'
    ] },
    dang: { title: 'Dáng đi: ba lỗi hay gặp', t: [
      '<ul><li>Mắt nhìn trước mặt, cách 10 đến 20 mét.' + C('dung', 'Dáng đúng') + '</li><li>Đừng vừa đi vừa cúi vào điện thoại.' + C('cui', 'Cúi đầu') + '</li><li>Đừng cố sải chân thật dài.' + C('sai', 'Sải quá dài') + '</li></ul>',
      '<p>Muốn đi nhanh hơn thì <b>bước nhiều hơn</b>, không bước dài hơn. Chân vươn quá xa trước thân thì gót chống xuống như phanh, đầu gối nhận phần dư.' + C('sai', 'Xem') + '</p><p>Tay gập nhẹ, đánh trước sau. Tay nhanh thì chân tự nhanh theo.</p>',
      '<p>Cái đầu nặng chừng 5 kg. Cúi về trước càng nhiều, cánh tay đòn càng dài, cơ gáy càng phải kéo. Nhưng lý do lớn hơn để cất điện thoại là xe cộ và nắp cống.' + C('cui', 'Xem lại') + '</p>'
    ] },
    lich: { title: 'Sáu tuần đầu', t: [
      '<table class="mini"><tr><th>Tuần</th><th>Mỗi ngày</th><th>Trong đó đi nhanh</th></tr><tr><td>1</td><td>15 phút</td><td>3 × 1 phút</td></tr><tr><td>2</td><td>20 phút</td><td>4 × 1 phút</td></tr><tr><td>3</td><td>20 phút</td><td>4 × 2 phút</td></tr><tr><td>4</td><td>25 phút</td><td>4 × 3 phút</td></tr><tr><td>5</td><td>30 phút</td><td>3 × 5 phút</td></tr><tr><td>6</td><td>30 phút</td><td>20 phút liền</td></tr></table><p>Tuần năm ngày.</p>',
      '<p>Không có nửa tiếng liền thì chia ba lần mười phút. Buộc nó vào việc đã có sẵn: sau bữa trưa, lúc đưa con đi học, lúc gọi điện cho mẹ. Chờ có hứng mới đi thì sẽ không đi.</p>',
      '<p>Lịch trên là gợi ý của tôi, không phải phác đồ. Đích cuối là <b>150 phút vừa sức mỗi tuần</b>, mức WHO khuyên cho người lớn, thêm hai buổi tập sức mạnh. Đi bộ chăm tim phổi tốt, nhưng cơ đùi và cơ lưng vẫn cần được nâng cái gì đó.' + C('nhanh', 'Nhịp cần giữ') + '</p>'
    ] },
    giay: { title: 'Giày, đường và nắng', t: [
      '<p>Giày vừa chân, mũi còn dư chừng một đốt ngón tay út, đế không trơn. Không cần giày đắt. Tất khô quan trọng hơn người ta tưởng.</p>',
      '<ul><li>Mùa nóng: đi trước 7 giờ sáng hoặc sau 6 giờ chiều, mang nước.</li><li>Đi tối: áo sáng màu, đi ngược chiều xe nếu đường không có vỉa hè.</li><li>Trời mưa: hành lang chung cư, siêu thị, cầu thang bộ đều tính.</li></ul>',
      '<p>Nóng không phải chuyện nhỏ. Năm 2006, ngày đầu Vierdaagse nắng dữ, <b>hai người chết</b>, ban tổ chức hủy ba ngày còn lại. Đó là những người đã tập. Ngày oi thì rút ngắn quãng đường, không ai trừ điểm.</p>'
    ] },
    dai: { title: 'Khi muốn đi xa', t: [
      '<p>Đi được 30 phút dễ dàng rồi thì thử một buổi cuối tuần dài hơn: 5 km, rồi 8, rồi 10. Mỗi tuần thêm một chút thôi.' + C('dao', 'Đi thong thả') + '</p>',
      '<p>Đi dài thì hỏng ở <b>bàn chân</b> trước, không phải ở phổi. Phồng rộp đến từ ẩm và cọ xát: đi tất khô, thấy nóng rát chỗ nào thì dừng dán chỗ đó ngay.</p>',
      '<p>Vierdaagse 40 km một ngày, đi chừng 5 km mỗi giờ là tám tiếng trên đường, bốn ngày liền. Người ta tập từ mùa đông. Năm 2026 có 3.624 người bỏ cuộc, gần 8%. Bỏ cuộc đúng lúc cũng là một kỹ năng.' + C('nijmegen', 'Xem bốn ngày') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đi nhanh</b>: nói được, hát không nổi.' + C('nhanh', 'Xem') + '</li><li><b>Nhịp bước</b>: số bước mỗi phút.</li><li><b>Sải chân</b>: độ dài một bước.' + C('sai', 'Xem') + '</li></ul>',
      '<ul><li><b>MET</b>: gấp mấy lần lúc ngồi yên.</li><li><b>Mức vừa</b>: từ 3 MET.</li><li><b>Mức nặng</b>: từ 6 MET.' + C('rat', 'Xem') + '</li></ul>',
      '<ul><li><b>Phân tích gộp</b>: gom nhiều nghiên cứu lại để tính chung.</li><li><b>Volkssport</b>: phong trào đi bộ không xếp hạng, ai đi hết đường đều được ghi nhận.</li><li><b>Đi bộ thể thao</b>: môn thi có luật thẳng gối, xem <a href="di-bo-cho-nguoi-moi.html">bài riêng</a>.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người ngồi cả ngày', icon: '🪑', intro: 'Đồng hồ báo tôi đi được 1.900 bước. Trong đó 400 bước là đi tìm điện thoại.', order: ['baonhieu', 'lich', 'nhanh', 'dang', 'giay', 'dai', 'thuatngu'],
      notes: { baonhieu: 'Bạn là người được lợi nhiều nhất từ 2.000 bước kế tiếp.', lich: 'Tuần đầu cố tình dễ. Dễ để ngày mai còn muốn đi.' } },
    { id: 'lon-tuoi', name: 'Người lớn tuổi', icon: '👵', intro: 'Sáng nào tôi cũng ra công viên. Đi thì ít, chào hỏi thì nhiều.', order: ['nhanh', 'giay', 'dang', 'baonhieu', 'lich', 'dai', 'thuatngu'],
      notes: { nhanh: 'Chào hỏi xong, xen vào mỗi vòng một đoạn đi nhanh một phút.', giay: 'Đế bám và đường phẳng đáng giá hơn mọi thứ. Ngã một lần tốn cả năm.' } },
    { id: 'giam-can', name: 'Người muốn giảm cân', icon: '⚖️', intro: 'Tôi đi 40 phút rồi thưởng cho mình một ly trà sữa. Hình như có gì sai.', order: ['nhanh', 'baonhieu', 'lich', 'dang', 'dai', 'giay', 'thuatngu'],
      notes: { nhanh: 'Đi bộ giữ cân tốt hơn là làm tụt cân. Phần tụt nằm ở bữa ăn.', lich: 'Đi sau bữa ăn cũng là cách rời bàn ăn sớm.' } },
    { id: 'me-bim', name: 'Người bận con nhỏ', icon: '🍼', intro: 'Thời gian rảnh của tôi có từng mẩu mười phút.', order: ['lich', 'giay', 'baonhieu', 'nhanh', 'dang', 'dai', 'thuatngu'],
      notes: { lich: 'Ba mẩu mười phút cộng lại vẫn là nửa tiếng.', giay: 'Đẩy xe nôi là đi bộ có tạ. Giữ lưng thẳng, tay cầm ngang khuỷu.' } },
    { id: 'du-lich', name: 'Người mê đường dài', icon: '🎒', intro: 'Tôi đọc về Nijmegen lúc nửa đêm và đã xem giá vé.', order: ['dai', 'giay', 'lich', 'nhanh', 'dang', 'baonhieu', 'thuatngu'],
      notes: { dai: 'Trước khi mơ 40 km, hãy đi hai ngày liền, mỗi ngày 15 km. Ngày thứ hai mới là bài thi.', giay: 'Đừng mang giày mới đi đường dài.' } }
  ],
  close: { title: 'Lời kết: trở lại Nijmegen', verb: 'đi', t: [
    '<p>Đi lại bốn ngày ấy một lần nữa, lần này nhìn con số người còn lại mỗi ngày.' + C('nijmegen', '▸ Bốn ngày') + '</p>',
    '<p>Cụ Bert không đi nhanh. Cụ đi <b>71 lần</b>. Trong môn này, đều đặn là cách duy nhất để giỏi.' + C('nhanh', '▸ Nhịp 100') + '</p>',
    '<p>Không ai tặng hoa lay ơn cho chuyến đi quanh khu nhà tối nay. Nhưng cây khế nhà số 12 vẫn ở đó, và quả thì mỗi hôm một khác.' + C('dao', '▸ Đi dạo') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ, đi trong 15 giây và đếm bước. Nhân bốn. Bạn đang ở mức nào trên hình?</p>',
    '<p>Ba ngày liền ghi số bước mà không cố đi thêm. Lấy trung bình, cộng 1.000. Đó là đích tuần tới.</p>',
    '<p>Đi 30 phút với nhịp 100 thì được bao nhiêu bước? Còn thiếu bao nhiêu để tới 7.000, và phần thiếu ấy nằm ở đâu trong ngày của bạn?</p>'
  ] },
  warn: '<p><b>Trước khi đi</b></p><ul><li>Đau ngực, khó thở bất thường, choáng, vã mồ hôi lạnh: dừng ngay, gọi <b>115</b>.</li><li>Có bệnh tim, tiểu đường có vết loét bàn chân, hoặc vừa phẫu thuật: hỏi bác sĩ trước khi tăng quãng đường.</li><li>Đau bắp chân cứ đi là đau, nghỉ là hết, lặp lại nhiều lần: nên đi khám mạch máu.</li><li>Đường tối không vỉa hè: mặc áo sáng, tháo tai nghe.</li></ul>',
  next: [
    ['Từ đi bộ sang chạy bộ', 'Chín tuần xen kẽ, không vội.'],
    ['Đi bộ đường dài ở Việt Nam', 'Chuẩn bị cho một ngày 20 km có dốc.'],
    ['Gậy đi bộ', 'Khi nào nó giúp đầu gối, khi nào chỉ vướng tay.']
  ]
};
window.GUIDE.deep = {
  baonhieu: [
    ['Lịch sử: con số 10.000 từ đâu ra', '<p>Từ một cái máy đếm bước. Năm 1965, hãng Yamasa Tokei Keiki của Nhật bán máy tên <b>Manpo-kei</b>, nghĩa là “máy đo vạn bước”. Con số được chọn phần lớn vì nghe hay và dễ nhớ. Sáu mươi năm sau nó vẫn nằm trong đồng hồ của bạn.</p>'],
    ['Số liệu: 7.000 so với 2.000 bước', '<table class="mini"><tr><th>Kết cục</th><th>Nguy cơ thấp hơn</th></tr><tr><td>Tử vong mọi nguyên nhân</td><td>47%</td></tr><tr><td>Sa sút trí tuệ</td><td>38%</td></tr></table><p>Với đái tháo đường týp 2, mức giảm là 22% ở 10.000 bước và 27% ở 12.000 bước. Nguồn: phân tích gộp trên Lancet Public Health, 2025.</p>'],
    ['Tranh luận: có nên bỏ hẳn mốc 10.000', '<p class="debate"><b>Phía bỏ:</b> con số không có gốc khoa học và làm người mới nản. <b>Phía giữ:</b> ai đang đi 10.000 thì cứ đi, không có hại, và một mốc tròn giúp người ta nhớ. Cả hai phía đồng ý một chuyện: thêm bước nào tốt bước ấy, nhất là khi bạn đang ở mức thấp.</p>']
  ],
  nhanh: [
    ['Cơ chế: từ nhịp bước ra quãng đường', '<div class="calc">tốc độ = nhịp × độ dài bước<br>100 bước/phút × 0,70 m = 70 m/phút = 4,2 km/giờ<br>130 bước/phút × 0,75 m = 97,5 m/phút ≈ 5,9 km/giờ</div><p>Độ dài bước là ví dụ giả định. Đo của bạn: đi 20 bước, lấy quãng đường chia 20.</p>'],
    ['Số liệu: nhịp bước và mức nặng', '<table class="mini"><tr><th>Bước mỗi phút</th><th>Mức nặng</th></tr><tr><td>100</td><td>khoảng 3 MET, vừa</td></tr><tr><td>110</td><td>khoảng 4 MET</td></tr><tr><td>120</td><td>khoảng 5 MET</td></tr><tr><td>130</td><td>khoảng 6 MET, nặng</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – sự kiện nào để tham gia',
  t: [
    '<p>Ở đâu cũng có. Nhưng đi bộ thành ngày hội thì phải kể <b>Hà Lan</b>, với Vierdaagse ở Nijmegen.</p><p><b>Việt Nam</b>: công viên, bờ hồ, vỉa hè lúc năm giờ sáng. Các thành phố thường có buổi đi bộ đồng hành, gây quỹ.</p>',
    '<p>Vierdaagse lớn vì ban đầu là bài tập của quân đội rồi mở cho dân. Năm 2026 có người của 77 nước đăng ký, khoảng một phần tư là đi lần đầu. Châu Âu còn có cả phong trào đi bộ cuối tuần không xếp hạng.</p>',
    '<p>Ở thành phố Việt Nam, trở ngại không phải ý chí mà là vỉa hè, nắng và khói xe. Vì vậy giờ đi và cung đường đáng chọn kỹ hơn đôi giày. Muốn xem đi bộ như một môn thi có thẻ đỏ thì xem <a href="di-bo-cho-nguoi-moi.html">đi bộ thể thao</a>.</p>'
  ],
  events: [
    ['Vierdaagse lần thứ 109', '20 – 23/7/2027', 'Nijmegen, Hà Lan', 'trang 4daagse.nl; đăng ký thường mở vào đầu năm'],
    ['Đi bộ đồng hành, gây quỹ', 'rải rác cả năm', 'nhiều tỉnh, thành', 'theo thông báo của địa phương'],
    ['Đi bộ thể thao SEA Games 34', '18 – 29/9/2027', 'Malaysia', 'lịch môn điền kinh; đài có bản quyền tại Việt Nam']
  ]
};
})();
