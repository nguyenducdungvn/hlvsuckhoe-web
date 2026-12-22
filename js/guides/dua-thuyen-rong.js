/* Nội dung bài "Đua thuyền rồng cho người mới" – khung ở js/guide.js, minh họa ở stage-dua-thuyen-rong.js
   Viết 22/12/2026. Tam Á 2026 theo Hội đồng Olympic châu Á; Kampot 2023 theo VietnamPlus; luật theo ICF 2025; Hồ Tây 2026 theo Dân trí. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'dua-thuyen-rong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chèo có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chín mươi phân', t: [
    '<p>Sông Tam Á, Trung Quốc, 24/4/2026. Chung kết 100 mét nữ. Thuyền Việt Nam sốt ruột quá, chèo trước lệnh. Trọng tài gọi cả bốn thuyền quay lại vạch.</p><p>Xuất phát lần hai. Chủ nhà về đích <b>28,260</b> giây. Việt Nam <b>28,516</b>.' + C('tama', 'Xem hai mũi thuyền') + '</p>',
    '<p>Chênh 0,256 giây. Đổi ra nước là khoảng chín mươi phân, chưa bằng một mái chèo. Tấm bạc ấy nằm giữa mười hai người, chia đều thì mỗi người thiếu vài phân.' + C('loan', 'Một mái lệch') + '</p>',
    '<p>Ba năm trước ở Kampot, SEA Games 32, chuyện ngược lại. Thuyền ba nữ Việt Nam thắng Campuchia <b>0,076</b> giây. Ban đầu đội còn chẳng có thuyền loại ấy để tập, phải mượn thuyền canoe. Môn này sống bằng những con số như vậy.' + C('deu', 'Khi mọi mái trùng nhau') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai mươi mái chèo, một tiếng nước', t: [
    '<p>Đứng trên bờ, nhắm mắt. Thuyền chưa đều nghe <i>lộp bộp</i> như mưa rào. Thuyền đều nghe <b>một</b> tiếng. Phập. Rồi im. Rồi phập.' + C('deu', 'Đều') + C('loan', 'Lệch') + '</p>',
    '<p>Khoảng im ấy là lúc thuyền trườn. Người chèo gọi là “thuyền chạy”. Ai đã một lần ngồi trong đó đều nhớ: mũi thuyền nhấc lên một chút, nước dưới ván đổi giọng.</p>',
    '<p>Không ai trong hai mươi người nhìn thấy cả con thuyền. Họ chỉ thấy lưng người trước mặt. Cái đẹp mà khán giả vỗ tay là thứ duy nhất họ không được xem.' + C('deu', 'Xem giùm họ') + '</p>'
  ] },
  blocks: {
    thuyen: { title: 'Con thuyền: ai ngồi đâu', t: [
      '<ul><li><b>Hai mươi</b> người chèo, ngồi mười hàng đôi.</li><li>Một người <b>đánh trống</b> ở mũi, quay mặt lại.</li><li>Một người <b>lái</b> đứng ở đuôi.</li></ul><p>Có thuyền nhỏ mười người chèo. Hội làng thì mỗi nơi một kiểu.' + C('deu', 'Xem thuyền') + '</p>',
      '<ul><li><b>Hàng 1 – 3</b>: người giữ nhịp. Cần đều hơn cần khỏe.</li><li><b>Hàng 4 – 7</b>: “buồng máy”, người to khỏe ngồi đây.</li><li><b>Hàng 8 – 10</b>: người dẻo và chắc tay, vì nước ở đuôi đã bị xáo.</li></ul>',
      '<p>Thuyền tiêu chuẩn quốc tế dài hơn 12 mét, không tính đầu và đuôi rồng, nặng ít nhất 245 kg. Xếp chỗ là cả một bài toán: hai mạn phải ngang cân, mũi và đuôi phải ngang cân. Đổi chỗ hai người đôi khi nhanh hơn tập thêm một tháng.</p>'
    ] },
    mai: { title: 'Một mái chèo: với, cắm, kéo, rút', t: [
      '<ol><li><b>Với</b>: xoay hông, vươn tay ra trước.</li><li><b>Cắm</b>: thả lưỡi chèo ngập hẳn xuống nước.</li><li><b>Kéo</b>: ngả thân, đưa thuyền tới chỗ mái chèo.</li><li><b>Rút</b>: nhấc lên khi tay ngang hông.</li></ol><p>' + C('cam', 'Cắm sâu') + C('nong', 'Cắm nông') + '</p>',
      '<p>Lỗi hay gặp nhất: kéo khi lưỡi chèo chưa ngập. Nước bắn tung, tay mệt, thuyền đứng yên. Hãy <b>chôn mái chèo trước, rồi mới kéo</b>.</p>',
      '<p>Kéo quá hông thì lưỡi chèo bắt đầu múc nước lên, tức là dìm đuôi thuyền xuống. Mái chèo tốt nằm gọn ở phía trước người. Lực chính đến từ xoay thân, tay chỉ nối thân với nước; ai mỏi bắp tay trước là đang chèo sai.' + C('cam', 'Xem lại') + '</p>'
    ] },
    nhip: { title: 'Nhịp: nhìn, đừng nghe', t: [
      '<p>Ai cũng tưởng cả thuyền chèo theo trống. Thật ra họ nhìn <b>mái chèo của hàng đầu</b>. Trống giúp khán giả, và giúp cả thuyền thở cùng nhau.' + C('deu', 'Xem') + '</p>',
      '<p>Đua 200 mét, thuyền giỏi chèo trên 80 nhịp một phút, lúc nước rút còn hơn thế. Đội mới cứ giữ 50 – 60 cho đều đã.' + C('n60', '60 nhịp') + C('n90', '90 nhịp') + '</p>',
      '<p>Nhịp nhanh mà ngắn chưa chắc hơn nhịp chậm mà dài. Quãng thuyền đi được sau mỗi nhịp mới là thứ để đo. Bài tập: giữ nguyên tốc độ mà bớt năm nhịp mỗi phút. Làm được là mái chèo của bạn đã dài hơn.' + C('n60', 'So hai nhịp') + '</p>'
    ] },
    dua: { title: 'Một cuộc đua: ba đoạn', t: [
      '<p>Lệnh là “chú ý… <b>xuất phát</b>”. Chèo trước lệnh thì bị nhắc, lần hai là bị loại. Thuyền về đích khi <b>đầu rồng</b> chạm vạch, đủ người trên thuyền.' + C('tama', 'Tam Á') + '</p>',
      '<ul><li><b>Xuất phát</b>: năm, sáu mái sâu và chậm để nhấc thuyền khỏi chỗ.</li><li><b>Tăng tốc</b>: mươi mái ngắn, nhanh.</li><li><b>Giữ</b>: dài, đều. Thua hay thắng nằm ở đoạn này, khi không ai hò reo nữa.</li></ul>',
      '<p>Cự ly quốc tế là 200, 500 và 2.000 mét. Hai nghìn mét là đua đuổi, có ba lần quay đầu, và ở đó người lái là ngôi sao: ôm phao gọn hay rộng chênh nhau cả chiều dài thuyền.</p>'
    ] },
    hoi: { title: 'Bơi chải: thuyền của làng', t: [
      '<p>Người Bắc gọi là <b>bơi chải</b>. Đua thuyền ở hội làng có trước mọi liên đoàn: để cầu mưa, để nhớ một vị tướng giỏi thủy chiến, để tạ ơn sông.</p>',
      '<p>Ở Hà Nội, tháng 10/2026, hồ Tây có 48 đội thuyền rồng dự giải mở rộng. Đội Tây Hồ thắng nội dung chính, Đại học Thủy Lợi thắng khối trường. Miền Trung, miền Nam có đua thuyền ngày Tết; người Khmer Nam Bộ có <b>đua ghe ngo</b> dịp Ok Om Bok.</p>',
      '<p>Chuyện gốc hay được kể nhất đến từ Trung Quốc: dân chài chèo thuyền ra sông tìm nhà thơ Khuất Nguyên, đánh trống cho cá sợ. Nhưng cư dân lúa nước cả Đông Nam Á đều có thuyền đua, và hình thuyền dài đông người chèo đã có trên trống đồng Đông Sơn. Sông nào cũng có một người để nhớ.</p>'
    ] },
    batdau: { title: 'Bắt đầu: ngồi vào thuyền', t: [
      '<ul><li>Phải biết bơi, và vẫn mặc <b>áo phao</b>.</li><li>Tìm câu lạc bộ ở Hà Nội, Đà Nẵng, TP.HCM, Cần Thơ. Nhiều công ty có đội.</li><li>Mang giày cũ, áo mau khô, găng nếu da tay mỏng.</li></ul>',
      '<p>Hai buổi đầu chỉ chèo chậm và nhìn người trước. Hãy quên tốc độ. Tuần thứ ba mới nghĩ tới sức. Môn này hợp người ngại chơi một mình, và hợp cả tuổi năm mươi.' + C('n60', 'Nhịp của người mới') + '</p>',
      '<p>Có những đội toàn phụ nữ từng chữa ung thư vú, bắt đầu từ một nghiên cứu ở Canada năm 1996. Thời ấy người ta khuyên họ đừng vận động tay nhiều. Họ ngồi vào thuyền rồng, và kết quả làm y học đổi lời khuyên. Ngày nay các đội như thế có ở hàng chục nước. Ai đang điều trị thì hỏi bác sĩ trước.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bơi chải</b>: đua thuyền ở miền Bắc.</li><li><b>Mạn</b>: bên thuyền. Bạn chèo mạn trái hoặc mạn phải.</li><li><b>Mái</b>: một nhịp chèo.</li></ul>',
      '<ul><li><b>Giữ nhịp</b>: hai người hàng đầu.</li><li><b>Buồng máy</b>: các hàng giữa.</li><li><b>Thuyền chạy</b>: quãng trườn giữa hai mái.' + C('deu', 'Xem') + '</li></ul>',
      '<ul><li><b>Bắt nước</b>: khoảnh khắc lưỡi chèo ngập và ăn nước.' + C('cam', 'Xem') + '</li><li><b>ICF, IDBF</b>: hai liên đoàn quốc tế cùng tổ chức giải thế giới.</li><li><b>Ghe ngo</b>: thuyền đua dài của người Khmer Nam Bộ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-cheo', name: 'Người chèo hàng giữa', icon: '🚣', intro: 'Tôi thấy đúng một thứ suốt cuộc đua: cái lưng áo số bảy.', order: ['mai', 'nhip', 'thuyen', 'dua', 'batdau', 'hoi', 'thuatngu'],
      notes: { nhip: 'Lúc mệt nhất thì đừng nhìn nước. Nhìn người trước.', mai: 'Chôn rồi mới kéo. Tôi lẩm nhẩm câu ấy năm trăm mét.' } },
    { id: 'trong', name: 'Người đánh trống', icon: '🥁', intro: 'Tôi là người duy nhất thấy hai mươi khuôn mặt.', order: ['nhip', 'dua', 'thuyen', 'mai', 'hoi', 'batdau', 'thuatngu'],
      notes: { dua: 'Tôi không hô nhanh lên. Tôi hô dài ra.', thuyen: 'Người nhẹ mới được ngồi ghế trống. Luật bắt phải đánh thật, không được ngồi chơi.' } },
    { id: 'lai', name: 'Người lái', icon: '🧭', intro: 'Tôi đứng sau cùng. Ai làm sai tôi biết trước.', order: ['dua', 'thuyen', 'nhip', 'mai', 'batdau', 'hoi', 'thuatngu'],
      notes: { dua: 'Mỗi lần tôi bẻ lái là một lần hãm thuyền. Lái giỏi là gần như không lái.', batdau: 'Tôi đếm áo phao trước khi rời bến. Lần nào cũng đếm.' } },
    { id: 'cong-ty', name: 'Đội công ty', icon: '🏢', intro: 'Trưởng phòng chèo mạn trái, thực tập sinh giữ nhịp. Tuần sau họp thấy khác hẳn.', order: ['batdau', 'thuyen', 'nhip', 'mai', 'dua', 'hoi', 'thuatngu'],
      notes: { thuyen: 'Xếp chỗ theo cân nặng, đừng xếp theo chức vụ.', nhip: 'Người giữ nhịp nói thì cả thuyền nghe, kể cả sếp.' } },
    { id: 'ba-con', name: 'Bà con xem hội', icon: '🎏', intro: 'Tôi đứng trên bờ từ sáu giờ. Thuyền làng tôi áo đỏ.', order: ['hoi', 'dua', 'nhip', 'thuyen', 'mai', 'batdau', 'thuatngu'],
      notes: { hoi: 'Thắng thì lợn quay. Thua cũng lợn quay, nhưng ăn lặng hơn.', dua: 'Nhìn khoảng cách giữa hai mái. Thuyền nào trườn dài thì thuyền ấy thắng.' } }
  ],
  close: { title: 'Lời kết: trở lại sông Tam Á', verb: 'chèo', t: [
    '<p>Chín mươi phân. Lần này thua. Ở Kampot, còn ít hơn thế nhiều, lại thắng.' + C('tama', '▸ Xem lại vạch đích') + '</p>',
    '<p>Giờ bạn biết trong khoảng ấy có gì: một mái cắm nông, một người ngẩng lên nhìn thuyền bên cạnh, một nhịp trễ.' + C('loan', '▸ Một thuyền lệch') + '</p>',
    '<p>Ít có nơi nào mà việc tốt nhất bạn làm được là làm y như người ngồi trước. Hai mươi người thôi muốn nổi bật, và con thuyền nhấc mũi lên khỏi mặt nước.' + C('deu', '▸ Một tiếng nước') + '</p>'
  ], challenge: [
    '<p>Bấm “Lệch” rồi “Đều”. Nhìn hàng chấm bên dưới. Thuyền chênh nhau mấy cây số một giờ?</p>',
    '<p>Rủ ba người ngồi hàng dọc trên sàn, làm động tác chèo, không ai được đếm. Quay phim lại. Sau bao lâu thì đều?</p>',
    '<p>Xem một trận chung kết 500 mét. Che nửa đầu, chỉ xem 200 mét cuối. Đoán thuyền thắng từ tiếng nước.</p>'
  ] },
  warn: '<p><b>Trước khi rời bến</b></p><ul><li>Ai cũng mặc áo phao, kể cả người bơi giỏi. Thuyền đông người mà lật là chuyện khác hẳn bơi một mình.</li><li>Lật thì bám thuyền, đếm người ngồi cạnh trước, rồi đếm cả thuyền.</li><li>Dông, sét, gió giật thì vào bờ. Không có cuộc đua nào đáng.</li><li>Đau vai, đau lưng dưới kéo dài: đổi mạn chèo, nghỉ, đi khám. Chèo mãi một mạn làm người lệch.</li></ul>',
  next: [
    ['Kayak và SUP', 'Cũng mặt nước ấy, chỉ một mình bạn.'],
    ['Xoay hông: gốc của mọi cú kéo', 'Mười phút trên thảm.'],
    ['Hội đua ghe ngo', 'Mùa trăng tháng mười ở Sóc Trăng cũ.']
  ]
};
window.GUIDE.deep = {
  nhip: [
    ['Phép tính: lệch nhịp mất bao nhiêu', '<div class="calc">tốc độ thuyền tỉ lệ với căn bậc ba của công suất<br>lệch nhịp phí mất 25% công → tốc độ còn ∛0,75 = 0,91</div><p>Mất 9% nghe ít. Trên 500 mét với thuyền về đích 2 phút 12 giây, đó là khoảng <b>13 giây</b>. Con số 25% là giả định của chúng tôi cho một đội mới. Còn quy luật căn bậc ba là của nước: muốn nhanh gấp đôi phải khỏe gấp tám.</p>']
  ],
  dua: [
    ['Phép tính: 0,256 giây dài bao nhiêu', '<div class="calc">100 m ÷ 28,516 giây = 3,51 m/giây<br>3,51 × 0,256 = 0,90 m</div><p>Đó là tốc độ trung bình cả cuộc. Lúc về đích thuyền nhanh hơn trung bình một chút, nên khoảng cách thật có thể quanh một mét.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Trung Quốc</b>, <b>Indonesia</b>, Thái Lan, Myanmar, Philippines. Canada, Đức, Mỹ có hàng trăm câu lạc bộ.</p>',
    '<p>Việt Nam giành hai vàng ở SEA Games 32: thuyền ba nữ và thuyền mười hai người nam nữ. Đó là lần đầu dự lại môn này sau hai mươi năm. Tháng 4/2026 có thêm bạc 100 mét nữ ở Đại hội Thể thao bãi biển châu Á.</p>',
    '<p>Thế giới có hai liên đoàn song song: IDBF gốc Hồng Kông, chuyên thuyền rồng; và ICF, liên đoàn canoe. Mỗi bên có giải vô địch thế giới riêng, nên khi đọc “vô địch thế giới” hãy nhìn thêm hai chữ cái đầu.</p>'
  ],
  events: [
    ['Hội làng, đua thuyền Tết', 'từ Tết 2027 (6/2)', 'khắp các tỉnh có sông', 'đứng trên bờ, đến sớm'],
    ['Giải bơi chải thuyền rồng Hà Nội mở rộng', 'năm 2026 vào đầu tháng 10; lịch 2027 chưa thấy công bố', 'hồ Tây, Hà Nội', 'miễn phí, dọc đường ven hồ'],
    ['Vô địch thế giới IDBF', '16 – 24/10/2027', 'Hồng Kông', 'kênh của ban tổ chức'],
    ['Vô địch thế giới các câu lạc bộ ICF', '28 – 31/10/2027', 'Puerto Princesa, Philippines', 'kênh của liên đoàn'],
    ['Đua ghe ngo, lễ Ok Om Bok', 'rằm tháng 10 âm lịch, giữa tháng 11/2027', 'Nam Bộ', 'đài truyền hình địa phương']
  ]
};
})();
