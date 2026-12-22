/* Nội dung bài "Yoga cho người mới" – khung ở js/guide.js, minh họa ở stage-yoga.js
   Viết 22/12/2026. Iyengar và Krishnamacharya theo Wikipedia; đau lưng theo tổng quan Cochrane 2022 (21 thử nghiệm, 2.223 người); giải Yogasana 2026 theo The Bridge; giải quốc gia theo Bảo vệ pháp luật. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'yoga-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đều', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cậu bé ốm yếu ở Mysore', t: [
    '<p>Năm 1934, một cậu bé Ấn Độ gầy gò được anh rể gọi tới thành phố Mysore để tập cho khỏe. Cậu từng mắc cúm nặng, sốt rét, lao, thương hàn. Tên cậu là <b>Iyengar</b>.' + C('nui', 'Tư thế đầu tiên') + '</p>',
    '<p>Ba mươi hai năm sau, cuốn <i>Light on Yoga</i> của ông thành sách bán chạy khắp thế giới. Người nổi tiếng nhất từng học ông là nghệ sĩ vĩ cầm Yehudi Menuhin. Và thứ ông để lại cho người mới như chúng ta là một cục gạch.' + C('gach', 'Xem cục gạch') + '</p>',
    '<p>Sau một tai nạn xe máy làm lệch cột sống, ông bắt đầu dùng dây, ghế, gạch để người yếu cũng tập được. Ý nghĩ ấy đơn giản mà lớn: <b>đưa sàn nhà lên gần tay</b>, thay vì bắt lưng gập xuống gần sàn. Cả bài này là về ý nghĩ đó.' + C('gach', 'Thử') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đứng yên mà không đứng im', t: [
    '<p>Nhìn từ ngoài, người ta chỉ đang đứng một chân. Từ bên trong, cả bàn chân đang nói chuyện với sàn nhà: nghiêng, sửa, nghiêng, sửa.' + C('cay', 'Cái cây') + '</p>',
    '<p>Một chuỗi động tác đi theo hơi thở, lên thì hít, xuống thì thở ra. Tới vòng thứ ba, bạn không còn điều khiển nữa. Hơi thở dắt đi.' + C('chao', 'Chào mặt trời') + '</p>',
    '<p>Tư thế tôi thích nhất là tư thế cuối, nằm ngửa, không làm gì. Nó tên là <b>xác chết</b>. Người mới hay bỏ về trước lúc đó. Tiếc lắm, vì đó là lúc cơ thể đọc lại những gì vừa học.' + C('nam', 'Nằm xuống') + '</p>'
  ] },
  blocks: {
    tuthe: { title: 'Sáu tư thế đủ cho tháng đầu', t: [
      '<ul><li><b>Trái núi</b>: đứng thẳng.' + C('nui', 'Xem') + '</li><li><b>Cái cây</b>: đứng một chân.' + C('cay', 'Xem') + '</li><li><b>Chiến binh</b>: mở rộng, chân trước gập.' + C('chien', 'Xem') + '</li><li><b>Chó úp mặt</b>: mông lên cao.' + C('cho', 'Xem') + '</li><li><b>Em bé</b>: quỳ gập, để nghỉ.' + C('embe', 'Xem') + '</li><li><b>Xác chết</b>: nằm yên.' + C('nam', 'Xem') + '</li></ul>',
      '<p>Mỗi tư thế giữ năm hơi thở, chừng nửa phút. Trong chó úp mặt, <b>gập gối</b> để lưng dài ra; gót không chạm sàn cũng chẳng sao.' + C('cho', 'Xem') + ' Trong cái cây, đặt chân lên bắp chân hoặc đùi, <b>đừng tì vào đầu gối</b>.' + C('cay', 'Xem') + '</p>',
      '<p>Chiến binh trông tĩnh mà nặng: đùi trước giữ gần hết sức nặng cơ thể trong nửa phút. Gối trước hướng theo ngón chân, không đổ vào trong. Muốn nhẹ thì rút ngắn bước chân, đừng nhấc mông rồi giả vờ vẫn thấp.' + C('chien', 'Xem') + '</p>'
    ] },
    gap: { title: 'Gập người: chỗ hay sai nhất', t: [
      '<p>Mục tiêu không phải là chạm ngón chân. Mục tiêu là <b>gập từ hông</b>.' + C('gang', 'Gắng chạm sàn') + C('gach', 'Gối mềm, có gạch') + '</p>',
      '<p>Gối khóa cứng, cơ sau đùi căng, xương chậu không xoay nữa, thế là lưng dưới phải cong để bù. Gập gối một chút là hông lại xoay được. Kê gạch dưới tay là lưng được nghỉ.' + C('gach', 'Xem') + '</p>',
      '<p>Căng vừa phải ở <b>giữa bắp</b> thì tốt. Đau nhói ở sát xương ngồi hay sau gối là gân đang kêu, lùi lại ngay. Ai dẻo sẵn càng phải cẩn thận: họ đi hết tầm khớp dễ quá nên không nhận ra mình đang treo người trên dây chằng.' + C('gang', 'Chỗ căng') + '</p>'
    ] },
    tho: { title: 'Hơi thở dẫn đường', t: [
      '<p>Hít bằng mũi, thở bằng mũi. Không nín. Nếu phải nín thở mới giữ được tư thế thì tư thế đó đang <b>quá sức</b>.' + C('deu', 'Thở 4 – 4') + '</p>',
      '<p>Mở ngực thì hít vào, gập lại thì thở ra. Thở ra dài hơn hít vào một chút thường làm người dịu xuống.' + C('dai', 'Thở 4 – 6') + '</p>',
      '<p>Hít bốn giây, thở ra sáu giây là sáu hơi mỗi phút, chậm hơn mức thường ngày nhiều. Thấy choáng hay hụt hơi thì bỏ đếm, thở bình thường. Các kỹ thuật thở gấp hay nín lâu không dành cho người mới, và không dành cho người có bệnh tim, huyết áp hay đang mang thai.' + C('dai', 'Đếm theo hình') + '</p>'
    ] },
    duoc: { title: 'Yoga giúp được gì, không giúp được gì', t: [
      '<p>Được: thăng bằng, sức chân, độ dẻo, và một giờ không nhìn điện thoại.</p><p>Không: không chữa ung thư, không “thải độc”, không thay thuốc.</p>',
      '<p>Với đau lưng dưới kéo dài, một tổng quan gộp <b>21 thử nghiệm, 2.223 người</b> thấy: so với không tập gì, yoga đỡ hơn <b>một chút</b>. So với các bài tập lưng khác thì gần như ngang nhau.' + C('khongtap', 'So với không tập') + '</p>',
      '<p>Nói cách khác, cái có ích là <b>vận động</b>, và yoga là một cách vận động dễ chịu với nhiều người. Rủi ro cũng vậy: khó chịu, đau lưng tăng lên xảy ra nhiều hơn so với ngồi yên, nhưng tương đương các kiểu tập khác. Không thử nghiệm nào ghi nhận tai biến nặng do yoga.' + C('tapkhac', 'So với tập khác') + '</p>'
    ] },
    buoi: { title: 'Buổi tập 20 phút tại nhà', t: [
      '<ol><li>2 phút ngồi thở.</li><li>5 phút chào mặt trời, ba vòng chậm.' + C('chao', 'Xem') + '</li><li>8 phút: chiến binh, cái cây, mỗi bên hai lần.</li><li>2 phút em bé.</li><li>3 phút nằm yên.</li></ol>',
      '<p>Tập lúc bụng không no, cách bữa chính chừng hai tiếng. Thảm không trơn, chân trần. Hai quyển sách dày bọc khăn là một cục gạch tốt.</p>',
      '<p>Tuần ba buổi đều đặn hơn một buổi hai tiếng cuối tuần. Yoga nhẹ không thay được đi bộ nhanh cho tim, cũng không thay được nâng tạ cho cơ và xương. Xếp nó cạnh hai thứ kia, đừng xếp đè lên.' + C('chao', 'Vòng khởi động') + '</p>'
    ] },
    lop: { title: 'Chọn lớp, chọn thầy', t: [
      '<p>Lớp cho người mới ghi rõ <b>Hatha</b> hoặc cơ bản. <b>Vinyasa</b> thì nhanh, <b>Yin</b> thì chậm và giữ lâu. Lớp nóng thì để sau.</p>',
      '<p>Thầy tốt hỏi bạn có đau ở đâu không trước khi bắt đầu, và luôn có cách dễ hơn cho mỗi tư thế. Thầy đè lên lưng bạn cho “sâu thêm” mà không hỏi thì đổi lớp.</p>',
      '<p>Không ai cần trồng chuối để được coi là biết yoga. Các tư thế đảo ngược dồn sức nặng lên cổ và tăng áp lực ở mắt. Người có tăng nhãn áp, huyết áp cao chưa ổn, bệnh cột sống cổ thì bỏ qua chúng mà không mất gì.' + C('cho', 'Đảo ngược nhẹ') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Asana</b>: tư thế.</li><li><b>Gạch, dây</b>: đồ kê, đồ nối dài tay.' + C('gach', 'Xem') + '</li><li><b>Chào mặt trời</b>: chuỗi khởi động.' + C('chao', 'Xem') + '</li></ul>',
      '<ul><li><b>Pranayama</b>: các bài tập thở.</li><li><b>Vinyasa</b>: nối động tác theo hơi thở.</li><li><b>Savasana</b>: nằm yên cuối buổi.' + C('nam', 'Xem') + '</li></ul>',
      '<ul><li><b>Yogasana</b>: yoga thi đấu, chấm điểm tư thế.</li><li><b>Hatha</b>: nhánh yoga dùng thân thể làm trung tâm.</li><li><b>Drishti</b>: điểm nhìn cố định để giữ thăng bằng.' + C('cay', 'Thử') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người cứng như gỗ', icon: '🪵', intro: 'Tay tôi cách ngón chân một gang. Hai năm nay vẫn một gang.', order: ['gap', 'tuthe', 'tho', 'buoi', 'duoc', 'lop', 'thuatngu'],
      notes: { gap: 'Cứng thì kê gạch. Gạch không chấm điểm ai.', tuthe: 'Người cứng tập yoga giống người không biết bơi học bơi: đúng đối tượng rồi đấy.' } },
    { id: 'dau-lung', name: 'Người đau lưng', icon: '🩹', intro: 'Bác sĩ bảo vận động đi. Hàng xóm bảo yoga. Tôi hỏi cả hai.', order: ['duoc', 'gap', 'tuthe', 'tho', 'lop', 'buoi', 'thuatngu'],
      notes: { duoc: 'Đỡ một chút, không phải phép màu. Tê chân, yếu chân, sốt hay sụt cân thì đi khám trước.', gap: 'Phần này đọc hai lần. Lưng tròn cộng gắng sức là chỗ hay hỏng.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💻', intro: 'Vai tôi và tai tôi ngày càng gần nhau.', order: ['buoi', 'tho', 'tuthe', 'gap', 'duoc', 'lop', 'thuatngu'],
      notes: { buoi: 'Không có 20 phút thì làm mỗi phần chào mặt trời cạnh bàn, hai vòng.', tho: 'Thở 4 – 6 trước cuộc họp. Không ai biết bạn đang tập.' } },
    { id: 'lon-tuoi', name: 'Người ngoài 60', icon: '🧓', intro: 'Tôi muốn đứng một chân để mặc quần. Mục tiêu khiêm tốn vậy thôi.', order: ['tuthe', 'tho', 'gap', 'lop', 'buoi', 'duoc', 'thuatngu'],
      notes: { tuthe: 'Cái cây tập cạnh tường, một ngón tay chạm tường.', lop: 'Tìm lớp có ghế. Yoga với ghế là yoga thật.' } },
    { id: 'thi-dau', name: 'Người tò mò chuyện thi', icon: '🏅', intro: 'Yoga mà cũng có huy chương à? Có, cả trăm cái.', order: ['duoc', 'tuthe', 'tho', 'lop', 'gap', 'buoi', 'thuatngu'],
      notes: { tuthe: 'Người thi giữ tư thế khó thật yên. Trọng tài nhìn cái rung nhẹ ở cổ chân.', duoc: 'Đẹp để chấm điểm và tốt cho lưng là hai chuyện khác nhau.' } }
  ],
  close: { title: 'Lời kết: trở lại cục gạch', verb: 'tập', t: [
    '<p>Xem lại hai cách gập người. Cùng một tư thế, một người gắng, một người thở.' + C('gang', '▸ Gắng') + C('gach', '▸ Thở') + '</p>',
    '<p>Cậu bé ốm yếu ở Mysore không chữa bệnh bằng phép lạ. Cậu tập mỗi ngày, rồi dành cả đời tìm cách cho người yếu hơn mình cũng tập được.' + C('gach', '▸ Cục gạch') + '</p>',
    '<p>Nếu hôm nay bạn chỉ có ba phút, đừng tập tư thế khó. Nằm xuống sàn, thở ra dài hơn hít vào. Tư thế dễ nhất cũng là tư thế ít người chịu làm.' + C('nam', '▸ Nằm yên') + '</p>'
  ], challenge: [
    '<p>Đứng một chân, mắt mở, đếm giây. Đổi chân. Hai bên chênh nhau bao nhiêu?</p>',
    '<p>Tập ba vòng chào mặt trời mà không lần nào phải nín thở. Thấy nín là làm chậm lại.</p>',
    '<p>Hai tuần, sáu buổi, ghi sau mỗi buổi một câu: lưng hôm nay thế nào. Đọc lại rồi mới kết luận yoga có hợp mình không.</p>'
  ] },
  warn: '<p><b>Trước khi tập</b></p><ul><li>Đang mang thai, loãng xương, thoát vị đĩa đệm, tăng nhãn áp, huyết áp chưa ổn: hỏi bác sĩ và báo giáo viên trước.</li><li>Đau nhói, tê lan xuống chân, chóng mặt: dừng ngay.</li><li>Không trồng chuối khi chưa có người dạy trực tiếp.</li><li>Đừng bỏ thuốc vì đang tập yoga.</li></ul>',
  next: [
    ['Yoga với ghế', 'Cho người lớn tuổi và người mới mổ gối.'],
    ['Chào mặt trời, từng khung hình', 'Mười hai bước, chỗ nào hay sai.'],
    ['Pilates khác yoga ở đâu', 'Hai cái thảm giống nhau, hai ý nghĩ khác nhau.']
  ]
};
window.GUIDE.deep = {
  duoc: [
    ['Số liệu: rủi ro khi tập', '<table class="mini"><tr><th>So sánh</th><th>Yoga</th><th>Bên kia</th></tr><tr><td>Với không tập</td><td>43 trên 1.000</td><td>9 trên 1.000</td></tr><tr><td>Với bài tập khác</td><td>84 trên 1.000</td><td>91 trên 1.000</td></tr></table><p>Tỷ lệ có biến cố không mong muốn, phần lớn là đau lưng tăng. Nguồn: tổng quan Cochrane về đau lưng dưới mạn tính, 2022. Người tham gia đều biết mình tập gì, nên kết quả tự báo cáo có thể lệch.</p>'],
    ['Tranh luận: yoga là tập thể dục hay là đạo', '<p class="debate"><b>Một phía:</b> yoga là con đường tinh thần hàng nghìn năm, rút nó thành bài giãn cơ là làm nghèo nó. <b>Phía kia:</b> phần lớn chuỗi tư thế ta tập hôm nay được định hình ở Ấn Độ đầu thế kỷ 20, trong lớp của Krishnamacharya ở Mysore và các học trò, có pha thể dục thời ấy. Ai tới vì lưng đau cũng được, ai tới vì lòng rối cũng được. Tấm thảm không hỏi.</p>']
  ],
  gap: [
    ['Cơ chế: lưng gánh bao nhiêu khi gập', '<div class="calc">mô-men = sức nặng thân trên × khoảng cách ngang tới hông<br>giả định thân trên 35 kg ≈ 343 N, trọng tâm cách hông 0,30 m<br>gập ngang, tay buông: 343 × 0,30 ≈ 103 N·m<br>chống tay lên gạch, tay đỡ 10 kg ở xa hông 0,45 m: 103 − 98 × 0,45 ≈ 59 N·m</div><p>Mọi con số là ví dụ giả định. Điều cần thấy là hai cánh tay chống xuống lấy đi gần một nửa phần việc của lưng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – sự kiện nào để xem',
  t: [
    '<p>Quê ở <b>Ấn Độ</b>, đông người tập ở <b>Mỹ</b> và khắp châu Âu. Ngày 21/6 hằng năm là <b>Ngày quốc tế Yoga</b>, nhiều tỉnh thành Việt Nam tập chung ngoài trời, miễn phí.</p>',
    '<p>Yoga có thi đấu. Giải Yogasana thế giới lần đầu, tháng 6/2026 ở Ahmedabad, có 522 vận động viên từ 79 nước; Ấn Độ lấy 102 huy chương vàng. Giải vô địch quốc gia Việt Nam lần VIII thi ở Nha Trang, 23 đến 25/10/2026, có hai hạng mục Asana và Yoga nghệ thuật.</p>',
    '<p>Khi một nước lấy gần hết huy chương ở giải thế giới đầu tiên, đó vừa là niềm tự hào vừa là vấn đề: môn muốn vào các đại hội lớn cần nhiều nước mạnh hơn. Còn với người tập ở nhà, cả câu chuyện huy chương này không liên quan gì tới tấm thảm của bạn, và như thế cũng hay.</p>'
  ],
  events: [
    ['Ngày quốc tế Yoga', '21/6 hằng năm', 'khắp thế giới, nhiều tỉnh thành Việt Nam', 'theo thông báo địa phương, tới tập cùng'],
    ['Vô địch Yoga quốc gia', 'hằng năm; 2027 chưa thấy công bố ngày', 'năm 2026 ở Nha Trang', 'trang Liên đoàn Yoga Việt Nam vyf.org.vn'],
    ['Yogasana thế giới', 'lần đầu tháng 6/2026, lần sau chưa thấy công bố', 'năm 2026 ở Ahmedabad, Ấn Độ', 'kênh YouTube của World Yogasana']
  ]
};
})();
