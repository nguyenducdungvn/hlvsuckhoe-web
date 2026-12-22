/* Nội dung bài "Patin cho người mới" – khung ở js/guide.js, minh họa ở stage-patin.js
   Viết 22/12/2026. Hàng Châu 2023 theo Mothership; đồ bảo hộ theo Schieber và cộng sự, NEJM 1996; Đại hội Thể thao toàn quốc theo Nhân Dân. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'patin-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mười mét cuối ở Hàng Châu', t: [
    '<p>Hàng Châu, 2/10/2023, chung kết tiếp sức 3.000 mét patin tốc độ Asiad. Người chạy cuối của Hàn Quốc dẫn đầu. Còn vài mét, anh đứng thẳng dậy, giơ hai nắm tay ăn mừng. Bên cạnh, Hoàng Ngọc Lâm (Huang Yu-lin) của Đài Bắc Trung Hoa <b>thọc chân trước ra</b>.' + C('hangchau', 'Xem vạch đích') + '</p>',
    '<p>4 phút 5,692 giây và 4 phút 5,702 giây. Chênh một phần trăm giây. Ở tốc độ ấy, một phần trăm giây dài chừng 12 phân, gần bằng đường kính một cái bánh xe.' + C('hangchau', 'Xem lại') + '</p>',
    '<p>Jung Cheol-won xin lỗi cả đội và người hâm mộ, gọi đó là một sai lầm lớn. Mất vàng, anh và một đồng đội mất luôn suất miễn nghĩa vụ quân sự. Huang thì kể: thấy đối thủ lơi lỏng, anh lao vào vạch mà không nghĩ gì thêm. Bài này sẽ dạy bạn lướt, dạy bạn <b>dừng</b>, và nhắc bạn một điều: đừng dừng sớm quá.' + C('got', 'Dừng bằng gót') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đẩy một cái, đi mười mét', t: [
    '<p>Đi bộ thì mỗi bước là một bước. Patin thì đẩy một cái, rồi thôi, cứ để mình trôi.' + C('daydung', 'Xem') + '</p>',
    '<p>Chiều mát, đường ven hồ vừa quét, gió đi ngược vào mặt. Tiếng bánh xe rì rì đều đều. Có một nhịp rất riêng: đẩy, trôi, đẩy, trôi. Ai bắt được nhịp ấy thì quên cả việc mình đang tập thể dục.</p>',
    '<p>Người lớn đi patin hay ngượng. Đứa trẻ sáu tuổi lướt qua, ngoái lại nhìn bạn đang ôm cột đèn. Cứ ngượng đi. Môn này trả lại cho người lớn một cảm giác đã quên từ hồi học đi xe đạp: hôm qua chưa được, <b>hôm nay được</b>.</p>'
  ] },
  blocks: {
    dung: { title: 'Đứng: thấp xuống, đổ tới trước', t: [
      '<ul><li>Hai chân rộng bằng hông, mũi hơi mở như chữ V.</li><li>Gối gập, <b>đẩy vào lưỡi giày</b>.</li><li>Tay để phía trước, nhìn thấy được hai bàn tay mình.</li><li>Sợ ngã ra sau thì hạ thấp hơn, đừng đứng thẳng lên.</li></ul>',
      '<p>Tập đứng trên cỏ trước. Cỏ giữ bánh xe lại nên bạn chỉ lo giữ người. Nhấc từng chân, đếm tới năm. Đứng một chân được năm giây trên cỏ thì mới ra đường nhựa.</p>',
      '<p>Vì sao người mới ngã ngửa? Vì khi sợ, họ duỗi gối và ngả ra sau, trọng tâm đi ra sau gót, bánh xe lăn tiếp về trước. Phản xạ đúng ngược với bản năng: sợ thì <b>ngồi xuống và chồm tới</b>.' + C('nga', 'Ngã đúng') + '</p>'
    ] },
    day: { title: 'Đẩy: sang bên, đừng ra sau', t: [
      '<p>Bánh xe lăn tới trước nên không thể đạp ra sau như khi chạy. Phải đẩy <b>sang ngang</b>.' + C('daydung', 'Đẩy ngang') + C('daysai', 'Đẩy ra sau') + '</p>',
      '<p>Dồn hết người lên một chân, trôi, chân kia đẩy ra ngang rồi thu về sát gót. Mũi, gối và ngón chân của chân trụ nằm trên một đường thẳng. Càng trôi lâu trên một chân, bạn càng giỏi.</p>',
      '<p>Vận động viên cúi thấp, lưng gần song song mặt đất, vì gió là đối thủ chính khi đã nhanh. Đi chơi thì đừng bắt chước: thế ấy đốt đùi trong ba phút. Bạn chỉ cần gối gập khoảng 120 độ.' + C('hangchau', 'Tư thế đua') + '</p>'
    ] },
    phanh: { title: 'Phanh: học trước khi học nhanh', t: [
      '<p>Giày cho người mới có cục cao su ở gót. Đưa chân có phanh ra trước, <b>nhấc mũi lên</b>, ngồi xuống như ngồi ghế.' + C('got', 'Phanh gót') + '</p>',
      '<p>Không có phanh gót thì hai cách: chữ A, hai mũi chụm vào, hai gót đẩy ra' + C('chua', 'Chữ A') + '; hoặc chữ T, một chân kéo ngang phía sau' + C('chut', 'Chữ T') + '. Chữ A dễ học, chữ T mòn bánh.</p>',
      '<p>Gấp đôi tốc độ thì quãng phanh dài gấp <b>bốn</b>. Đi 10 km/giờ, phanh gót hết chừng hai mét. Đi 20 thì hết tám mét, chưa kể thời gian bạn kịp nhận ra. Đường dốc là chuyện khác hẳn: đừng xuống dốc nào mà bạn chưa đứng dừng được giữa chừng.' + C('got', 'So ba kiểu phanh') + '</p>'
    ] },
    nga: { title: 'Ngã: ai cũng ngã, nên ngã cho đẹp', t: [
      '<ol><li>Hạ thấp người ngay.</li><li>Chồm tới trước, để <b>đệm gối</b> chạm trước.</li><li>Rồi tới đệm khuỷu, rồi bảo vệ cổ tay.</li><li>Nắm tay lại, đừng xòe ngón.</li></ol><p>' + C('nga', 'Xem ngã') + '</p>',
      '<p>Chống tay thẳng khi ngã ngửa là cách gãy cổ tay phổ biến nhất. Nẹp cổ tay có thanh nhựa cứng để bàn tay trượt đi thay vì bẻ gập. Tập ngã mười lần trên cỏ, có đủ đồ, trước khi tập đi.</p>',
      '<p>Một nghiên cứu ở Mỹ năm 1996 so người trượt bị thương các kiểu: người <b>không</b> đeo nẹp cổ tay có khả năng bị thương cổ tay cao gấp khoảng 10 lần, và không đeo đệm khuỷu thì khuỷu cũng tăng khoảng 9 lần. Đệm gối có xu hướng đỡ, nhưng số liệu chưa đủ chắc. Mũ thì nghiên cứu ấy không đủ người để kết luận, chứ không phải là mũ vô ích.' + C('baoho', 'Xem số liệu') + '</p>'
    ] },
    giay: { title: 'Chọn giày: cổ chân là chìa khóa', t: [
      '<p>Giày vừa khít, gót không nhấc lên, ngón chân chạm nhẹ mũi khi đứng thẳng và rời ra khi khuỵu gối. Cổ giày cứng. Bóp cổ giày mà nó xẹp là <b>đồ chơi</b>, đừng mua.</p>',
      '<p>Bánh 72 – 80 mm cho người mới: thấp, dễ đứng. Bánh to 90 – 110 mm đi nhanh và êm, nhưng cao và khó phanh hơn. Độ cứng ghi chữ A: 78A đến 85A hợp đường ngoài trời.</p>',
      '<p>Thuê hai buổi trước khi mua. Giày cho trẻ có loại nới được cỡ, dùng hai, ba năm. Tiền còn dư mua nẹp cổ tay loại tốt trước, rồi mới tới đèn nháy.' + C('baoho', 'Vì sao') + '</p>'
    ] },
    loai: { title: 'Patin có những nhánh nào', t: [
      '<ul><li><b>Đi dạo, thể dục</b>: hồ, công viên, đường kín xe.</li><li><b>Tốc độ</b>: đua trên sân vòng hoặc đường nhựa.</li><li><b>Freestyle slalom</b>: lượn qua hàng cốc nhỏ.</li><li><b>Nghệ thuật</b>, khúc côn cầu, đường phố.</li></ul>',
      '<p>Slalom là nhánh trẻ em Việt Nam mê nhất: cốc cách nhau 80 phân, lượn chéo chân, một chân, xoay. Chỉ cần sân phẳng nhỏ và một hộp cốc nhựa.</p>',
      '<p>Patin tốc độ là một trong những môn sinh ra nhiều nhà vô địch trượt băng: cùng cách đẩy ngang, cùng thế thấp. Nhiều người đua trên băng ở Olympic mùa đông lớn lên trên bánh xe, vì nơi họ sống không có băng. Nước mình cũng không có băng.' + C('daydung', 'Cùng một cách đẩy') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Inline</b>: bốn bánh một hàng.</li><li><b>Quad</b>: bốn bánh hai hàng, kiểu cổ điển.</li><li><b>Phanh gót</b>: cục cao su sau giày.' + C('got', 'Xem') + '</li></ul>',
      '<ul><li><b>Chữ A, chữ T</b>: hai cách phanh bằng bánh.' + C('chut', 'Chữ T') + '</li><li><b>Trôi</b> (glide): đoạn không đẩy.</li><li><b>Crossover</b>: chân này bắt chéo qua chân kia để vào cua.</li></ul>',
      '<ul><li><b>Frame</b>: thanh giữ bánh.</li><li><b>ABEC</b>: độ chính xác của vòng bi, ít quan trọng hơn quảng cáo nói.</li><li><b>Drafting</b>: núp gió sau người trước.</li><li><b>World Skate</b>: liên đoàn quốc tế.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lớn mới tập', icon: '🛼', intro: 'Tôi ôm cột đèn. Cột đèn không chê tôi.', order: ['dung', 'nga', 'phanh', 'day', 'giay', 'loai', 'thuatngu'],
      notes: { dung: 'Nhìn được hai bàn tay mình thì bạn đang đứng đúng.', nga: 'Mười cú ngã có chủ ý trên cỏ xóa được phần lớn nỗi sợ.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👧', intro: 'Con xin đôi giày có đèn. Tôi xin con đội cái mũ.', order: ['giay', 'nga', 'phanh', 'dung', 'loai', 'day', 'thuatngu'],
      notes: { giay: 'Bóp cổ giày thử. Mềm oặt thì cất tiền đi.', phanh: 'Quy tắc nhà: chưa phanh được thì chưa ra khỏi sân.' } },
    { id: 'chay-bo', name: 'Người chạy bộ đau gối', icon: '🏃', intro: 'Bác sĩ bảo bớt chạy. Tôi nhìn cháu tôi lướt qua.', order: ['day', 'dung', 'phanh', 'nga', 'giay', 'loai', 'thuatngu'],
      notes: { day: 'Ít dộng hơn chạy, mà đùi và mông làm việc nhiều hơn hẳn. Hai buổi mỗi tuần, 30 phút.', nga: 'Đổi lại, bạn nhận thêm rủi ro ngã. Đeo đủ đồ là một phần của đơn thuốc.' } },
    { id: 'khan-gia', name: 'Người xem đua', icon: '📺', intro: 'Mười người thành một đoàn tàu, rồi vỡ tung ở vòng cuối.', order: ['loai', 'day', 'phanh', 'dung', 'nga', 'giay', 'thuatngu'],
      notes: { loai: 'Nhìn người đứng thứ hai và ba trong hàng. Họ đang núp gió, để dành cho vòng cuối.', day: 'Về đích tính ở bánh trước. Vì thế ai cũng thọc một chân ra.' } },
    { id: 'truot-bang', name: 'Người quen trượt băng', icon: '⛸️', intro: 'Tôi quen dừng bằng cạnh lưỡi. Đường nhựa không cho tôi làm thế.', order: ['phanh', 'giay', 'day', 'dung', 'nga', 'loai', 'thuatngu'],
      notes: { phanh: 'Đây là chỗ khác nhất. Hãy quên phanh kiểu khúc côn cầu trong ba tháng đầu.', day: 'Cách đẩy giống tới chín phần. Bạn sẽ thấy vui ngay.' } }
  ],
  close: { title: 'Lời kết: trở lại vạch đích', verb: 'lướt', t: [
    '<p>Một phần trăm giây. Mười hai phân. Một cái bánh xe.' + C('hangchau', '▸ Vạch đích') + '</p>',
    '<p>Người ta hay kể chuyện này để cười anh chàng ăn mừng sớm. Tôi thích nhìn người kia hơn. Còn mười mét, đang thua, và anh vẫn trượt cho hết mười mét ấy.</p>',
    '<p>Trên đôi patin, bạn sẽ có nhiều buổi muốn cởi giày ra giữa chừng. Trôi thêm một đoạn nữa thôi. Biết đâu cái bánh trước của bạn đã <b>qua vạch</b> rồi.' + C('daydung', '▸ Đẩy, rồi trôi') + '</p>'
  ], challenge: [
    '<p>Xem cảnh vạch đích ở tốc độ Chậm. Dừng mắt ở bánh trước của cả hai người. Bạn có thấy khoảng cách không?</p>',
    '<p>So ba kiểu phanh. Nếu trước mặt năm mét có một đứa trẻ chạy ra, kiểu nào kịp ở 10 km/giờ?</p>',
    '<p>Ngoài đời: đứng một chân trên cỏ, đi giày patin, đếm giây. Mỗi buổi ghi lại. Tới mười giây thì ra sân nhựa.</p>'
  ] },
  warn: '<p><b>Đồ bảo hộ là một phần của đôi giày</b></p><ul><li>Mũ, nẹp cổ tay, đệm khuỷu, đệm gối. Nẹp cổ tay đừng bao giờ bỏ.</li><li>Đi ở sân, công viên, đường cấm xe. Đừng đi chung với ô tô và xe máy.</li><li>Tránh đường ướt, cát, lá khô, nắp cống. Bánh nhỏ vấp là người bay.</li><li>Ngã xong đau cổ tay, sưng dưới ngón cái, hoặc choáng đầu thì đi khám, đừng cố trượt tiếp.</li></ul>',
  next: [
    ['Slalom qua hàng cốc', 'Ba kiểu lượn đầu tiên, sân hẹp cũng tập được.'],
    ['Vào cua chéo chân', 'Vì sao chân ngoài phải tin chân trong.'],
    ['Bảo dưỡng bánh và vòng bi', 'Đảo bánh, lau bi, mười phút mỗi tháng.']
  ]
};
window.GUIDE.deep = {
  phanh: [
    ['Cơ chế: quãng phanh', '<div class="calc">quãng phanh = tốc độ² ÷ (2 × độ hãm)<br>10 km/giờ = 2,8 m/giây; phanh gót hãm chừng 2 m/giây² → khoảng 1,9 m<br>20 km/giờ → khoảng 7,7 m</div><p>Độ hãm 2 (gót), 1,5 (chữ T), 1,2 (chữ A) là giả định cho người mới trên nhựa khô. Người giỏi làm tốt hơn nhiều.</p>']
  ],
  nga: [
    ['Số liệu: nghiên cứu đồ bảo hộ', '<table class="mini"><tr><td>Không nẹp cổ tay</td><td>tỉ số chênh 10,4 (khoảng tin cậy 2,9 – 36,9)</td></tr><tr><td>Không đệm khuỷu</td><td>9,5 (2,6 – 34,4)</td></tr><tr><td>Không đệm gối</td><td>2,2 (0,7 – 7,2), chưa đủ ý nghĩa thống kê</td></tr></table><p>Tỉ số chênh không hẳn là “gấp mười lần nguy cơ”, nhưng chỉ rõ hướng: đeo thì hơn hẳn không đeo.</p>'],
    ['Tranh luận: đồ bảo hộ có làm người ta liều hơn', '<p class="debate"><b>Phía ngờ:</b> đeo đủ thì đi nhanh hơn, ngã đau hơn. <b>Phía tin:</b> với người mới, phần lớn cú ngã xảy ra khi đứng yên hoặc đi rất chậm, và đúng lúc ấy nẹp cổ tay cứu bạn. Cứ đeo, rồi vẫn đi chậm.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Patin tốc độ mạnh ở <b>Colombia</b>, <b>Ý</b>, <b>Đài Loan</b>, <b>Hàn Quốc</b>. Đi dạo thì ở đâu có đường phẳng là có.</p>',
    '<p>Năm 2026, Roller Sports lần đầu vào chương trình chính thức của Đại hội Thể thao toàn quốc. Giải các nhóm tuổi quốc gia tháng 6/2026 ở Đồng Tháp có 197 vận động viên từ 11 tỉnh thành, nhỏ nhất 6 tuổi.</p>',
    '<p>Colombia là chuyện lạ: một nước nhiệt đới, không giàu, mà nhiều năm đứng đầu thế giới. Các thành phố làm sân patin công cộng, lớp cho trẻ em rẻ, và cuối tuần nhiều đại lộ cấm xe để người dân trượt, đạp, chạy. Có đường thì có nhà vô địch. Tại Asiad 2026, phần roller chỉ còn trượt ván. Lịch vô địch thế giới patin tốc độ năm 2027 tôi chưa thấy World Skate công bố.</p>'
  ],
  events: [
    ['Berlin Marathon, phần patin', '25/9/2027', 'Berlin, Đức', '42,195 km trên phố cấm xe, một ngày trước giải chạy'],
    ['Vô địch thế giới patin tốc độ', 'lịch 2027 chưa thấy công bố', 'theo dõi worldskate.org', 'kênh World Skate TV'],
    ['Các giải Roller Sports quốc gia', 'thường từ tháng 6 tới cuối năm', 'nhiều tỉnh thành', 'tới xem, vào cửa thường miễn phí']
  ]
};
})();
