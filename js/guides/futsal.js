/* Nội dung bài "Futsal cho người mới" – khung ở js/guide.js, minh họa ở stage-futsal.js
   Viết 22/12/2026. Trận Nga – Việt Nam 2021 theo VFF, Wikipedia; luật theo Wikipedia, FIFA; lịch 2027 theo Thể thao 247. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'futsal-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: phút 39 ở Litva', t: [
    '<p>Litva, tháng 9/2021, vòng 16 đội World Cup futsal. Phút 39 trên 40, Phạm Đức Hòa ghi bàn. Việt Nam còn thua <b>2 – 3</b> trước á quân thế giới Nga, còn một phút.' + C('litva', 'Xem lại trận') + '</p>',
    '<p>Một phút trong bóng đá sân lớn là đá bổng lên cầu may. Một phút trong futsal là đủ ba, bốn lần dứt điểm, vì đồng hồ <b>dừng</b> mỗi khi bóng chết. Không ai rời ghế.' + C('litva', 'Xem') + '</p>',
    '<p>Tỷ số giữ nguyên. Nhưng một nước mà phần lớn trẻ em học đá bóng trong ngõ hẹp vừa làm á quân thế giới phải nhìn đồng hồ. Bài này giải thích vì sao sân nhỏ lại dạy được nhiều thế, và năm người xoay kiểu gì mà không đâm vào nhau.' + C('xoay', 'Xem họ xoay') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nghĩ trong nửa mét vuông', t: [
    '<p>Bóng tới chân, đối thủ đã đứng đó. Không có chỗ để chạy, chỉ có chỗ để <b>nghĩ</b>. Một cú gầm giày kéo bóng, thế là qua.' + C('xoay', 'Khoảng trống sinh ra') + '</p>',
    '<p>Bốn người trên sân đổi chỗ liên tục như bốn món đồ trong tay người tung hứng. Khoảng trống không nằm sẵn đâu đó. Nó được <b>làm ra</b>, sống chừng một giây, rồi khép lại.</p>',
    '<p>Nhiều ngôi sao bóng đá Nam Mỹ kể họ lớn lên với sân nhỏ. Sân lớn cho bạn thời gian để giấu cú chạm vụng. Sân nhỏ thì không giấu được gì.' + C('nay', 'Quả bóng không nảy') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật nhanh cho người quen bóng đá', t: [
      '<ul><li>Năm người mỗi đội, kể cả thủ môn.</li><li>Hai hiệp, mỗi hiệp <b>20 phút bóng lăn</b>.</li><li>Thay người <b>thoải mái</b>, không cần dừng trận.</li><li><b>Không có việt vị</b>.</li><li>Bóng ra biên thì <b>đá</b> vào, không ném.</li></ul>',
      '<p>Mọi quả đặt bóng phải đá trong <b>bốn giây</b>.' + C('bongiay', 'Đếm bốn giây') + ' Thủ môn giữ bóng trên phần sân nhà cũng chỉ có bốn giây.</p>',
      '<p>Mỗi đội được xin hội ý một phút trong mỗi hiệp. Thẻ đỏ thì chơi thiếu người <b>hai phút</b>, hoặc tới khi thủng lưới. Đó là lý do sau thẻ đỏ, đội kia dồn hết lên: phần thưởng có hạn sử dụng.' + C('gk', 'Đông người hơn') + '</p>'
    ] },
    bong: { title: 'Sân và quả bóng', t: [
      '<p>Sân chuẩn <b>40 × 20 m</b>, sàn cứng trong nhà. Khung thành 3 × 2 m. Bóng cỡ 4, nhỏ hơn và <b>ít nảy</b>.' + C('nay', 'Thả hai quả bóng') + '</p>',
      '<p>Thả từ hai mét, bóng futsal chỉ nảy lên 50 đến 65 cm. Nhờ vậy nó nằm yên dưới gầm giày, và người ta khống chế bằng <b>gầm giày</b> chứ không bằng lòng trong.' + C('nay', 'Xem') + '</p>',
      '<p>Ở Việt Nam, “sân 5” cỏ nhân tạo ngoài trời thường bị gọi là futsal. Nó gần giống nhưng khác: có người dùng bóng số 4 thường, sân có thể nhỏ hơn, luật tùy sân. Kỹ năng thì chuyển qua lại được khá nhiều.</p>'
    ] },
    xoay: { title: 'Đội hình và vòng xoay', t: [
      '<ul><li><b>Kim cương 1-2-1</b>: một người sau, hai cánh, một người trên cao.' + C('kc', 'Xem') + '</li><li><b>Hình vuông 2-2</b>: dễ nhất cho người mới.' + C('vuong', 'Xem') + '</li><li><b>Hàng bốn 4-0</b>: không ai đứng trên.' + C('hang', 'Xem') + '</li></ul>',
      '<p>Quy tắc cho người mới: <b>chuyền xong thì chạy</b>. Người chuyền cắt lên phía trước, người khác lùi vào chỗ vừa trống.' + C('xoay', 'Vòng xoay') + ' Hậu vệ kia phải chọn: theo người hay giữ chỗ.</p>',
      '<p>Hàng bốn trông như không có tiền đạo. Đó là cái bẫy: không có ai để kèm nên hàng thủ bị kéo lên, sau lưng họ trống nguyên hai mươi mét. Cú chạy chéo ra sau là đòn kết. Cần bốn người chuyền tốt như nhau, nên đội nghiệp dư đừng vội.' + C('hang', 'Xem') + C('xoay', 'rồi xoay') + '</p>'
    ] },
    loi: { title: 'Lỗi thứ sáu', t: [
      '<p>Trọng tài <b>đếm lỗi</b> của mỗi đội trong từng hiệp. Từ lỗi thứ sáu, đối phương được đá phạt cách khung thành 10 mét, <b>không ai được làm hàng rào</b>.' + C('sau', 'Xem') + '</p>',
      '<p>Vì vậy đội đã đủ năm lỗi đá khác hẳn: không dám vào bóng, lùi sâu, nhường nửa mét. Đội khôn nhìn bảng lỗi trước khi nhìn bảng tỷ số.' + C('sau', 'Xem quả 10 mét') + '</p>',
      '<p>Luật này là một thiết kế hay. Sân nhỏ thì phạm lỗi vặt để phá nhịp rất lời, nên người ta làm cho lỗi <b>cộng dồn</b>. Mỗi lỗi vặt là một khoản vay, lỗi thứ sáu là ngày trả nợ. Sang hiệp hai thì xóa sổ, đếm lại từ đầu.</p>'
    ] },
    gk: { title: 'Thủ môn chạy lên', t: [
      '<p>Đang thua, còn vài phút, một cầu thủ mặc áo thủ môn chạy lên thành <b>năm đánh bốn</b>.' + C('gk', 'Xem') + ' Khung thành nhà bỏ trống.</p>',
      '<p>Năm người đứng thành vòng cung quanh vùng cấm, chuyền nhanh cho tới khi có người trống ở cột xa. Mất bóng thì đối thủ sút từ sân nhà cũng vào.' + C('gk', 'Xem lại') + '</p>',
      '<p>Dùng sớm hay muộn là câu hỏi lớn của huấn luyện viên. Có đội dùng nó chỉ để giữ bóng và ru ngủ trận đấu. Con số cần nhớ: mỗi lần mất bóng có thể trả giá bằng một bàn, nên chỉ đáng khi thời gian còn lại đáng giá hơn tỷ số hiện tại.</p>'
    ] },
    choi: { title: 'Tối nay ra sân thì làm gì', t: [
      '<ol><li>Khởi động mười phút, nhất là gân kheo và cổ chân.</li><li>Giày đế bằng, không đinh.</li><li>Đá 2-2, chuyền xong thì chạy.' + C('vuong', 'Xem') + '</li><li>Mệt thì ra ngay, hai phút sau vào lại.</li></ol>',
      '<p>Ba thói quen làm bạn thành người ai cũng muốn cùng đội: nhìn quanh <b>trước khi</b> nhận bóng, chuyền vào chân thuận của bạn mình, và lùi về khi mất bóng mà không cần ai gọi.</p>',
      '<p>Tập một mình: đá bóng vào tường, khống chế bằng gầm giày, trả bằng lòng trong, 100 lần mỗi chân. Tường không bao giờ chuyền hỏng. Tập hai người: đứng cách năm mét, một chạm, đếm số lần liền không hỏng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đá biên</b>: đưa bóng vào sân bằng chân.</li><li><b>Bóng lăn</b>: đồng hồ chỉ chạy khi bóng trong cuộc.</li><li><b>Bốn giây</b>.' + C('bongiay', 'Xem') + '</li></ul>',
      '<ul><li><b>Fixo</b>: người sau cùng.</li><li><b>Ala</b>: hai cánh.</li><li><b>Pivô</b>: người trên cao, quay lưng làm tường.' + C('kc', 'Xem') + '</li><li><b>Lỗi cộng dồn</b>.' + C('sau', 'Xem') + '</li></ul>',
      '<ul><li><b>Power play</b>: thủ môn lên đá năm đánh bốn.' + C('gk', 'Xem') + '</li><li><b>Quatro zero</b>: đội hình 4-0.' + C('hang', 'Xem') + '</li><li><b>Paralela</b>: chuyền dọc biên cho người chạy song song.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người đá sân 5 mỗi tuần', icon: '👟', intro: 'Tối thứ Năm, mười người, ba người đến muộn, một người quên giày.', order: ['choi', 'xoay', 'luat', 'bong', 'loi', 'gk', 'thuatngu'],
      notes: { choi: 'Người chịu lùi về luôn được rủ đá tiếp.', xoay: 'Đừng cố 4-0. Hình vuông, chuyền xong chạy, đủ vui rồi.' } },
    { id: 'khan-gia', name: 'Người xem tuyển Việt Nam', icon: '🇻🇳', intro: 'Tôi xem bóng đá hai mươi năm. Trận futsal đầu tiên, tôi quên chớp mắt.', order: ['luat', 'loi', 'gk', 'xoay', 'bong', 'choi', 'thuatngu'],
      notes: { loi: 'Nhìn góc màn hình: số lỗi quan trọng gần bằng tỷ số.', gk: 'Thấy áo khác màu chạy lên là hai phút cuối hay nhất.' } },
    { id: 'huan-luyen', name: 'Huấn luyện viên trẻ em', icon: '📋', intro: 'Hai mươi đứa trẻ, một nửa sân, một quả bóng. Rồi tôi mua thêm bốn quả.', order: ['bong', 'xoay', 'choi', 'luat', 'loi', 'gk', 'thuatngu'],
      notes: { bong: 'Bóng ít nảy cho trẻ nhiều lần chạm thành công hơn. Chúng ở lại vì thế.', xoay: 'Dạy “chuyền xong thì chạy” trước mọi sơ đồ.' } },
    { id: 'thu-mon', name: 'Thủ môn', icon: '🧤', intro: 'Khung thành nhỏ hơn. Người ta quên nói là họ sút gần hơn.', order: ['gk', 'loi', 'luat', 'bong', 'xoay', 'choi', 'thuatngu'],
      notes: { gk: 'Thủ môn biết đá là cầu thủ thứ năm. Tập chuyền nhiều như tập bắt.', loi: 'Quả 10 mét: lao ra thu hẹp góc, đứng tối thiểu cách bóng 5 mét.' } },
    { id: 'phan-tich', name: 'Người thích chiến thuật', icon: '🧠', intro: 'Nó giống bóng rổ hơn là bóng đá. Tôi nói câu này và bị cả nhóm nhìn.', order: ['xoay', 'gk', 'loi', 'luat', 'bong', 'choi', 'thuatngu'],
      notes: { xoay: 'Chắn, cắt, đổi người kèm: đúng là ngôn ngữ bóng rổ.', gk: 'Bài toán đổi rủi ro lấy thời gian, giống rút thủ môn trong khúc côn cầu trên băng.' } }
  ],
  close: { title: 'Lời kết: trở lại phút 39', verb: 'xem', t: [
    '<p>Xem lại trận ấy. Lần này bạn biết vì sao một phút lại dài như vậy.' + C('litva', '▸ Nga – Việt Nam') + '</p>',
    '<p>Bàn đầu của Việt Nam do Nguyễn Đắc Huy ghi, ngay trong phút 18, phút mà Nga vừa nâng lên 2 – 0. Đội yếu hơn thường gục ở lúc đó. Họ đáp lại ngay.' + C('litva', '▸ Xem lại') + '</p>',
    '<p>Từ đó tới nay Việt Nam chưa trở lại World Cup. Vòng loại châu Á lại bắt đầu tháng 9/2027. Còn tối nay, sân đầu ngõ vẫn sáng đèn, và người thứ mười vẫn đang đến muộn.' + C('vuong', '▸ Ra sân') + '</p>'
  ], challenge: [
    '<p>Trên hình, xem Vòng xoay. Khoảng trống xuất hiện ở đâu, và ai vừa rời chỗ đó?</p>',
    '<p>Buổi đá tới: đếm số lần bạn nhìn quanh trước khi nhận bóng trong năm phút.</p>',
    '<p>Xem một trận có tính giờ dừng. Ghi lại phút mà mỗi đội phạm lỗi thứ năm và cách họ phòng ngự sau đó.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Sàn cứng và đổi hướng gấp: cổ chân, gối là nơi hay hỏng. Khởi động đủ, giày đế bằng còn gai.</li><li>Mang tấm lót ống chân, cả khi đá phong trào.</li><li>Sân nhỏ thì tường và cột rất gần. Đừng xoạc bóng sát biên.</li><li>Đau ngực, choáng, hụt hơi bất thường: ra sân, gọi <b>115</b>. Sân nên có máy sốc tim, hỏi chủ sân để ở đâu.</li></ul>',
  next: [
    ['Bài tập với tường', '15 phút mỗi ngày cho cú chạm đầu.'],
    ['Phòng ngự khu vực và kèm người', 'Bốn người nên khép thế nào.'],
    ['Thủ môn futsal', 'Bắt bằng chân, chuyền bằng tay.']
  ]
};
window.GUIDE.deep = {
  bong: [
    ['Cơ chế: vì sao bóng ít nảy', '<div class="calc">tỉ lệ nảy e = √(độ cao nảy ÷ độ cao thả)<br>bóng futsal: √(0,58 ÷ 2) ≈ 0,54<br>bóng sân lớn, nảy khoảng 1,45 m: √(1,45 ÷ 2) ≈ 0,85</div><p>Sau hai lần chạm đất, bóng futsal chỉ còn nảy chừng 17 cm, bóng sân lớn vẫn còn hơn một mét. Độ nảy của bóng sân lớn ở đây là mức thường gặp, để so sánh.</p>'],
    ['Số liệu: futsal và bóng đá', '<table class="mini"><tr><th></th><th>Futsal</th><th>Bóng đá</th></tr><tr><td>Số người</td><td>5</td><td>11</td></tr><tr><td>Sân quốc tế</td><td>38–42 × 20–25 m</td><td>100–110 × 64–75 m</td></tr><tr><td>Thời gian</td><td>2 × 20 phút, dừng đồng hồ</td><td>2 × 45 phút</td></tr><tr><td>Bóng</td><td>cỡ 4, 400–440 g</td><td>cỡ 5, 410–450 g</td></tr><tr><td>Việt vị</td><td>không</td><td>có</td></tr></table>']
  ],
  luat: [
    ['Lịch sử: từ một sân bóng rổ ở Montevideo', '<p>Năm 1930, thầy thể dục <b>Juan Carlos Ceriani</b> ở Uruguay cần một trò bóng đá chơi được trong nhà cho học viên YMCA. Ông ghép từ những môn có sẵn trong nhà thi đấu, và luật được in năm 1933. Nên câu “futsal giống bóng rổ” không hề oan.</p>'],
    ['Tranh luận: futsal có làm cầu thủ sân lớn giỏi hơn', '<p class="debate"><b>Phía có:</b> chạm bóng nhiều hơn, quyết định nhanh hơn, nhiều ngôi sao Nam Mỹ đi lên từ đây. <b>Phía thận trọng:</b> người ta kể chuyện những ngôi sao, còn hàng triệu đứa trẻ khác cũng đá futsal mà không ai nhắc. Nó dạy tốt phần chân và mắt; phần chạy dài, bóng bổng, giữ cự ly rộng vẫn phải học ở sân lớn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Brazil, Argentina, Tây Ban Nha, Bồ Đào Nha</b>; ở châu Á có <b>Iran, Nhật Bản, Thái Lan</b>, gần đây thêm <b>Indonesia</b>.</p><p><b>Việt Nam</b> ở nhóm khoảng hạng 20 thế giới, hai lần dự World Cup: 2016 và 2021.</p>',
    '<p>Cúp châu Á 2026 ở Jakarta, Việt Nam vào tứ kết và thua chủ nhà Indonesia 2 – 3. Trong nước có giải vô địch quốc gia hằng năm, vé vào cửa thường dễ mua, ngồi sát sân. Hiếm môn nào xem tận mắt sướng như môn này.</p>',
    '<p>Vì sao futsal hợp với Việt Nam: đất đô thị đắt, sân nhỏ quay vòng nhanh, dáng người nhỏ nhanh nhẹn không phải là bất lợi. Cái còn thiếu là số câu lạc bộ chuyên nghiệp và giải trẻ đủ dày. Lịch dưới có thể đổi khi ban tổ chức ra thông báo mới.</p>'
  ],
  events: [
    ['Vô địch quốc gia, lượt đi', '20/2 – 13/5/2027', 'Việt Nam', 'tới nhà thi đấu; kênh YouTube của đơn vị phát sóng'],
    ['Vô địch quốc gia, lượt về', '7/6 – 14/7/2027', 'Việt Nam', 'như trên'],
    ['Vòng loại Cúp châu Á 2028', '7 – 15/9/2027', 'theo bốc thăm', 'đài có bản quyền tại Việt Nam'],
    ['SEA Games 34', '18 – 29/9/2027', 'futsal thi ở Penang, Malaysia', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
