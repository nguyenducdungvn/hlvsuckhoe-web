/* Nội dung bài "Đua ô tô cho người mới: năm chiếc xe, sáu mươi mốt phần trăm giây" – khung ở js/guide.js, minh họa ở stage-dua-o-to.js
   Viết 22/12/2026. Kết quả Monza 1971 là số thật; luật xe theo Công thức 1 mùa 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'dua-o-to-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: năm chiếc xe ở Monza', t: [
    '<p>Nước Ý, ngày 5/9/1971. Vòng cuối cùng, năm chiếc xe ra khỏi khúc cua Parabolica như một chùm. Peter Gethin, người Anh, chưa từng thắng chặng nào, đang ở giữa. Anh lao ra, giơ tay ăn mừng khi mũi xe vừa chạm vạch.</p><p>Hơn người thứ hai: <b>0,01 giây</b>.' + C('monza', 'Xem năm chiếc về đích') + '</p>',
    '<p>Từ hạng nhất tới hạng năm chỉ cách nhau 0,61 giây, sau 55 vòng, hơn ba trăm cây số. Tốc độ trung bình 242,6 km/h, giữ kỷ lục hơn ba mươi năm. Gethin sau đó không thắng thêm chặng nào nữa.' + C('monza', 'Peterson, Cevert, Hailwood, Ganley') + '</p>',
    '<p>Vì sao năm chiếc xe khác nhau dính vào nhau suốt cả cuộc đua? Vì ở Monza ngày ấy, không ai chạy một mình mà nhanh được. Câu trả lời nằm trong không khí.' + C('nap', 'Nấp gió') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: vẽ một đường cong ở 200 cây số giờ', t: [
    '<p>Ai cũng đạp ga được trên đường thẳng. Đua xe đẹp ở <b>khúc cua</b>: chiếc xe chạm đúng mép trong, trôi ra đúng mép ngoài, vòng nào cũng y như vòng trước.' + C('dung', 'Đường cong đẹp') + '</p>',
    '<p>Rồi vẻ đẹp của cả đội: hơn hai mươi người thay bốn bánh xe trong khoảng <b>hai giây</b>. Không ai nói câu nào. Đó là một điệu múa ngắn nhất thế giới.' + C('lop', 'Bài toán lốp') + '</p>',
    '<p>Và vẻ đẹp của ý tưởng: người ta lật ngược cánh máy bay để ép xe xuống đất, từ đó ô tô bám được đường hơn cả trọng lượng của nó cho phép.' + C('n-300', 'Lực nén') + '</p>'
  ] },
  blocks: {
    cua: { title: 'Bốn cách vào một khúc cua', t: [
      '<ul><li><b>Ngoài – trong – ngoài</b>: cua rộng nhất, giữ được tốc độ.' + C('dung', 'Xem') + '</li><li><b>Chạm trong quá sớm</b>: hết đường, văng ra sỏi.' + C('som', 'Xem') + '</li><li><b>Chạm muộn</b>: chậm lúc đầu, thoát ra nhanh.' + C('muon', 'Xem') + '</li><li><b>Ôm mép trong</b>: ngắn mà chậm.' + C('trong', 'Xem') + '</li></ul>',
      '<p>Sau khúc cua là đường thẳng dài thì chọn <b>chạm muộn</b>: xe thẳng sớm, đạp ga sớm, tốc độ lúc ra cua còn theo mình suốt đoạn thẳng. Người ta nói: vào chậm, ra nhanh.' + C('muon', 'Ra nhanh') + '</p>',
      '<p>Người mới hầu như luôn chạm sớm, vì mắt bị hút vào mép trong. Lúc đầu thấy nhanh, tới nửa cua mới biết hết đường. Lái xe trên đèo cũng vậy: vào cua sớm quá thì cuối cua sẽ lấn sang làn ngược chiều.' + C('som', 'Hết đường') + '</p>'
    ] },
    gio: { title: 'Nấp gió', t: [
      '<p>Xe trước xẻ không khí, để lại phía sau một khoảng loãng. Xe sau chui vào đó, ít bị cản hơn, tăng tốc rồi lách ra vượt. Đi xe đạp sau xe tải cũng thấy, nhưng <b>đừng thử</b>.' + C('nap', 'Nấp rồi vượt') + '</p>',
      '<p>Ở Monza 1971 đường toàn đoạn thẳng, ai dẫn đầu là người phá gió cho kẻ sau. Không ai muốn dẫn quá sớm ở vòng cuối. Năm sau người ta thêm hai khúc chicane, và kiểu về đích thành chùm ấy gần như biến mất.' + C('monza', 'Chùm năm xe') + '</p>',
      '<p>Ở đường thẳng nấp gió có lợi, vào cua thì hại: không khí rối làm cánh xe sau mất lực nén, xe trượt, lốp nóng. Luật mới sinh ra để giảm chuyện đó. Từ 2026, F1 bỏ DRS, thay bằng cánh tự đổi góc cho mọi xe và phần điện cộng thêm cho xe bám sau trong vòng một giây.</p>'
    ] },
    nen: { title: 'Lực nén', t: [
      '<p>Cánh xe đua là cánh máy bay lộn ngược: gió <b>đè xe xuống</b>. Càng nhanh càng bám.' + C('n-100', '100 km/h') + C('n-200', '200 km/h') + C('n-300', '300 km/h') + '</p>',
      '<p>Vì thế mới có chuyện ngược đời: có khúc cua đi 150 thì trượt mà đi 220 thì qua. Tay đua phải tin vào thứ không nhìn thấy.' + C('n-200', 'So hai tốc độ') + '</p>',
      '<p>Lực nén tăng theo bình phương tốc độ, và lực cản cũng vậy. Cánh to: nhanh ở cua, chậm ở đường thẳng. Monaco dựng cánh to nhất, Monza gọt mỏng nhất. Phần lớn lực nén của xe hiện nay đến từ <b>gầm xe</b>, chỗ khán giả không thấy.' + C('n-300', 'Ở 300 km/h') + '</p>'
    ] },
    lop: { title: 'Lốp và những lần vào pit', t: [
      '<p>Lốp <b>mềm</b> nhanh mà mau mòn. Lốp <b>cứng</b> chậm hơn mà bền. Vào thay mất khoảng 22 giây cả đi lẫn về. Vậy nên thay mấy lần?' + C('lop', 'Trời mát') + C('nong', 'Trời nóng') + '</p>',
      '<p>Trời mát, lốp bền, dừng một lần là lợi. Trời nóng, lốp mòn nhanh, dừng hai lần có khi lợi hơn. Hai đội cùng tính mà ra hai đáp án thì người xem có một cuộc đua hay.' + C('nong', 'Khi trời nóng') + '</p>',
      '<p>Hai mẹo nên biết: vào <b>sớm hơn</b> đối thủ một vòng để chạy lốp mới lúc họ còn lốp cũ, gọi là undercut. Hoặc chờ có tai nạn, cả đoàn chạy chậm sau xe an toàn, lúc ấy vào pit rẻ gần một nửa. Vì vậy một cú va ở cuối đoàn có thể đổi người thắng.' + C('lop', 'Đồ thị một lần, hai lần') + '</p>'
    ] },
    cacloai: { title: 'Không chỉ có F1', t: [
      '<ul><li><b>Công thức 1</b>: xe một chỗ, bánh hở, nhanh nhất ở cua.</li><li><b>Le Mans</b>: chạy 24 giờ, ba người lái thay nhau.</li><li><b>Rally</b>: từng xe một, trên đường đất, có người ngồi cạnh đọc đường.</li><li><b>Go-kart</b>: xe nhỏ, nơi gần như mọi tay đua bắt đầu.</li></ul>',
      '<p>Một cuối tuần F1: chạy thử, phân hạng ngày thứ Bảy, đua Chủ nhật khoảng một tiếng rưỡi. Mười người đầu có điểm: 25, 18, 15, 12, 10, 8, 6, 4, 2, 1. Có hai bảng vô địch: tay đua và đội.</p>',
      '<p>Mùa 2026 xe nhỏ và nhẹ hơn, khoảng 768 kg, động cơ chia gần đều giữa xăng và điện, nhiên liệu bền vững. Nhà vô địch là Kimi Antonelli, 20 tuổi, trẻ nhất lịch sử. Anh bắt đầu, như mọi người, bằng xe go-kart.' + C('dung', 'Bài học đầu tiên của go-kart') + '</p>'
    ] },
    thu: { title: 'Muốn thử', t: [
      '<p>Tới một sân <b>go-kart</b> có quản lý. Đội mũ, buộc tóc, không khăn quàng. Ba vòng đầu đi chậm để nhớ đường. Rồi tập đúng một điều: vào chậm, ra nhanh.' + C('muon', 'Vào chậm, ra nhanh') + '</p>',
      '<p>Chọn sân có rào cao su, có người phất cờ, tách trẻ em khỏi người lớn. Trường đua mô phỏng trên máy tính cũng tốt thật: nhiều tay đua chuyên nghiệp tập trên đó, và không ai phải sửa xe.</p>',
      '<p>Kỹ năng đua mang ra đường công cộng được ba thứ: nhìn xa, phanh lúc xe còn thẳng, tay lái mượt. Còn tốc độ thì để lại trong sân. Trong xe thường, dây an toàn cho <b>mọi ghế</b> cứu được nhiều người hơn mọi kỹ năng lái.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Pit</b>: chỗ dừng thay lốp.</li><li><b>Đỉnh cua</b> (apex): điểm gần mép trong nhất.' + C('dung', 'Xem') + '</li><li><b>Cờ ca rô</b>: hết đua. <b>Cờ vàng</b>: có nguy hiểm, cấm vượt. <b>Cờ đỏ</b>: dừng.</li></ul>',
      '<ul><li><b>Undercut</b>: vào pit sớm để vượt.</li><li><b>Xe an toàn</b>: dẫn cả đoàn chạy chậm khi có sự cố.</li><li><b>Thiếu lái, thừa lái</b>: mũi xe trôi ra ngoài, đuôi xe văng ra ngoài.</li></ul>',
      '<ul><li><b>Slipstream</b>: vùng khí loãng sau xe trước.' + C('nap', 'Xem') + '</li><li><b>Dirty air</b>: khí rối làm mất lực nén.</li><li><b>Degradation</b>: độ xuống của lốp theo vòng.' + C('nong', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Xe chạy vòng vòng. Đang yên thì mọi người hét lên. Tôi lỡ gì?', order: ['cacloai', 'lop', 'gio', 'cua', 'nen', 'thu', 'thuatngu'],
      notes: { lop: 'Bên trái màn hình có chữ S, M, H cạnh tên. Đó là loại lốp. Người có lốp mới hơn sẽ đuổi kịp.', gio: 'Khoảng cách dưới một giây là chuẩn bị có chuyện.' } },
    { id: 'tay-dua', name: 'Tay đua', icon: '🏎️', intro: 'Cổ tôi phải giữ cái đầu nặng gấp năm. Mỗi cua. Bảy mươi vòng.', order: ['cua', 'nen', 'gio', 'lop', 'cacloai', 'thu', 'thuatngu'],
      notes: { cua: 'Tôi không nhìn đỉnh cua. Tôi nhìn chỗ ra cua, đỉnh cua tự tới.', lop: 'Giữ lốp là lái chậm hơn mình có thể, và không để ai biết.' } },
    { id: 'chien-thuat', name: 'Người tính chiến thuật', icon: '📊', intro: 'Tôi có mười giây để nói vào hay không vào.', order: ['lop', 'gio', 'cua', 'nen', 'cacloai', 'thu', 'thuatngu'],
      notes: { lop: 'Đáp án đúng nhất trên giấy mà trả xe ra giữa đám đông thì vẫn là sai.', gio: 'Ở Monaco không vượt được, nên chỗ xuất phát quý hơn lốp mới.' } },
    { id: 'ky-su', name: 'Kỹ sư khí động', icon: '🌬️', intro: 'Tôi vẽ thứ không ai thấy, để ép thứ ai cũng thấy.', order: ['nen', 'gio', 'cua', 'lop', 'cacloai', 'thu', 'thuatngu'],
      notes: { nen: 'Chưa tới 200 km/h, lực nén đã bằng trọng lượng xe. Về lý thuyết, xe có thể chạy trên trần nhà.', gio: 'Xe sau mất lực nén thì tay đua gọi là “xe tự nhiên ngu đi”.' } },
    { id: 'tre-em', name: 'Bé chín tuổi', icon: '🧒', intro: 'Con muốn lái xe đỏ. Xe đỏ nhanh nhất.', order: ['thu', 'cua', 'cacloai', 'nen', 'gio', 'lop', 'thuatngu'],
      notes: { thu: 'Bấm giờ từng vòng. Con phanh sớm hơn mà vòng lại nhanh hơn, và con không hiểu vì sao. Giờ thì hiểu.', nen: 'Thò bàn tay ra quạt máy, úp xuống rồi ngửa lên. Đó là cánh xe đua.' } }
  ],
  close: { title: 'Lời kết: trở lại Monza', verb: 'xem', t: [
    '<p>Gethin kể rằng anh giơ tay lên thật sớm để trọng tài nghĩ là mình thắng. Hóa ra anh thắng thật.' + C('monza', '▸ Xem lại') + '</p>',
    '<p>Xem lại năm chiếc xe, giờ bạn biết phải nhìn gì: ai núp sau ai, và ai chọn đúng lúc để chui ra.' + C('nap', '▸ Nấp gió') + C('monza', '▸ Về đích') + '</p>',
    '<p>Đua xe hiện đại an toàn hơn, thông minh hơn, và khó có lại năm chiếc trong 0,61 giây. Jackie Stewart, nhà vô địch thế giới năm 1971, còn hỏng máy phải bỏ cuộc hôm ấy. Người ta vẫn tranh nhau xem nên giữ phần may rủi ấy lại bao nhiêu.' + C('monza', '▸ Năm chiếc') + '</p>'
  ], challenge: [
    '<p>Trên minh họa, so tốc độ ra cua của bốn đường chạy. Sau cua là đường thẳng 1 km thì chọn đường nào?</p>',
    '<p>Xem một chặng, đoán vòng vào pit của người dẫn đầu trước khi nó xảy ra. Sai dưới ba vòng là giỏi.</p>',
    '<p>Tải thời gian từng vòng của hai tay đua, vẽ khoảng cách. Chỉ ra vòng nào là lúc undercut ăn điểm.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Chỉ chạy nhanh trong sân có phép. Đua hay bám đuôi xe tải trên đường công cộng là liều mạng mình và mạng người khác.</li><li>Go-kart: tóc dài, khăn, dây áo phải giấu kín, từng có người chết vì cuốn vào trục bánh.</li><li>Sau va chạm mà đau cổ, tê tay: ngồi yên trong xe, chờ y tế, gọi 115.</li><li>Đi xem đua đường đất: đứng sau dây, phía <b>trong</b> cua và trên cao, đừng đứng ngoài cua.</li></ul>',
  next: [
    ['Đua mô tô cho người mới', 'Hai bánh, góc nghiêng và hai phần nghìn giây.'],
    ['Rally: người ngồi bên cạnh', 'Đọc đường bằng giọng nói ở 150 km/h.'],
    ['24 giờ Le Mans', 'Ngủ, ăn, lái, rồi lại lái.']
  ]
};
window.GUIDE.deep = {
  nen: [
    ['Cơ chế: lực nén và khúc cua', '<div class="calc">Ví dụ xe cộng người 800 kg, lực nén gấp 1,4 lần trọng lượng ở 200 km/h, μ = 1,4.<br>Ở 100 km/h: lực nén 0,35 lần → gia tốc ngang 1,4 × 1,35 ≈ 1,9 g.<br>Ở 200 km/h: 1,4 × 2,4 ≈ 3,4 g.<br>Ở 300 km/h: lực nén 3,1 lần → 1,4 × 4,1 ≈ 5,7 g.</div><p>Con số tròn để thấy quy luật. Thực tế lốp kém bám dần khi bị ép quá nặng.</p>'],
    ['Số liệu: xe F1 mùa 2026', '<table class="mini"><tr><td>Khối lượng tối thiểu</td><td>768 kg</td></tr><tr><td>Rộng, khoảng cách trục</td><td>1,9 m; 3,4 m</td></tr><tr><td>Nguồn lực</td><td>gần 50% điện, 50% đốt trong</td></tr><tr><td>Nhiên liệu</td><td>bền vững</td></tr><tr><td>Hỗ trợ vượt</td><td>thêm điện khi cách dưới 1 giây</td></tr></table>']
  ],
  gio: [
    ['Lịch sử: cái giá của Monza cũ', '<p>Một năm trước chiến thắng của Gethin, Jochen Rindt chết ở chính đường đua này khi chạy thử, và trở thành nhà vô địch thế giới duy nhất được trao danh hiệu sau khi mất. Những khúc chicane thêm vào năm 1972, rào chắn, mũ kín, quầng titan trên đầu tay đua ngày nay, thứ nào cũng có một cái tên ở phía sau.</p>']
  ],
  cacloai: [
    ['Tranh luận: người lái hay chiếc xe?', '<p class="debate"><b>Phía xe:</b> đưa tay đua giỏi nhất vào chiếc xe cuối bảng thì vẫn ở cuối bảng; các nghiên cứu thống kê cho rằng đội xe giải thích phần lớn kết quả. <b>Phía người:</b> hai người cùng một chiếc xe vẫn cách nhau cả bậc, và ngày mưa thì thứ tự đảo lộn. So một tay đua với đồng đội của họ là cách công bằng nhất ta có.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Anh</b> (đa số đội F1 đặt xưởng ở đó), <b>Ý</b>, <b>Đức</b>, Pháp, Nhật, và Mỹ với thế giới đua riêng. Gần Việt Nam có chặng <b>Singapore</b> chạy đêm, năm nào cũng có nhiều người Việt sang xem.</p><p>Hà Nội từng xây xong đường đua cho chặng F1 năm 2020, rồi phải hủy vì dịch.</p>',
    '<p>Sôi động nhất ở <b>Việt Nam</b> là xe địa hình: giải VOC ở Đồng Mô cuối tháng 10/2026 có 176 tay lái của 88 đội, năm đầu tiên nằm trong hệ thống giải vô địch quốc gia. Đi xem được, bùn văng tới chỗ đứng.</p>',
    '<p>Đua xe là môn đắt nhất hành tinh, một mùa go-kart quốc tế của một đứa trẻ có thể bằng giá một căn nhà. Vì vậy nhiều nơi mở con đường khác: đua mô phỏng. Đã có người từ trò chơi điện tử bước lên bục podium ở Le Mans.</p>'
  ],
  events: [
    ['Công thức 1, mở màn', '12–14/3/2027', 'Bahrain', 'đài có bản quyền; đoạn hay trên YouTube “FORMULA 1”'],
    ['F1 ở châu Á', '9–11/4, 16–18/4, 8–10/10/2027', 'Nhật, Trung Quốc, Singapore', 'đi xem trực tiếp; đài có bản quyền'],
    ['F1 Ý, đúng đường đua trong bài', '3–5/9/2027', 'Monza', 'đài có bản quyền; YouTube “FORMULA 1”'],
    ['Indy 500 và 24 giờ Le Mans', '30/5 và 12–13/6/2027', 'Mỹ, Pháp', 'đài có bản quyền; nền tảng trực tuyến của giải'],
    ['Xe địa hình VOC', 'thường cuối tháng 10', 'Đồng Mô, Hà Nội', 'đến xem trực tiếp']
  ]
};
})();
