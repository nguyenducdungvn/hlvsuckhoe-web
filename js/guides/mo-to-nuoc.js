/* Nội dung bài "Mô tô nước cho người mới" – khung ở js/guide.js, minh họa ở stage-mo-to-nuoc.js
   Viết 22/12/2026. Cứu hộ Hat Yai theo The Standard; đội Việt Nam theo Báo Gia Lai; kết quả SEA Games 33 theo Thairath; lái và an toàn theo BoatTEST; quy định theo Nghị định 48/2019. Quãng đường là phép tính. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'mo-to-nuoc-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: “cứ gửi tọa độ”', t: [
    '<p>Cuối tháng 11/2025, thành phố Hat Yai, Thái Lan, nước ngập có chỗ quá hai mét. Hiệp hội mô tô nước Thái Lan đăng một câu: “<b>Cứ gửi tọa độ, đội chúng tôi sẽ tới</b>”. Hơn hai mươi chiếc chạy vào phố.' + C('cuuho', 'Xem') + '</p>',
    '<p>Trong số người lái có một nhà vô địch thế giới, Supaluk. Có một bà mẹ và em bé mới sinh kẹt trong nhà ba, bốn ngày, gần như hết đồ ăn. Họ được đưa ra.</p>',
    '<p>Hơn hai tuần sau, ở bãi biển Jomtien, SEA Games 33 thi môn này, và Việt Nam <b>lần đầu có đội dự</b>. Tôi kể theo thứ tự ấy vì tôi nghĩ đó là thứ tự đúng của môn này: biết lái cho an toàn, rồi mới tới nhanh.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: vẽ trên nước', t: [
    '<p>Đường đua ở đây xóa ngay sau khi vẽ. Mỗi chiếc xe để lại một vệt trắng, và chiếc sau phải chạy trên <b>sóng của chiếc trước</b>.' + C('vongdua', 'Xem') + '</p>',
    '<p>Loại đứng lái thì gần với nhảy múa hơn đua xe: người nghiêng một phía, xe nghiêng một phía, cả hai suýt đổ.' + C('dunglai', 'Xem') + '</p>',
    '<p>Nói thật: nó ồn. Người tắm biển không thấy đẹp chút nào. Vẻ đẹp của môn này cần <b>khoảng cách</b>, theo cả nghĩa đen.</p>'
  ] },
  blocks: {
    lai: { title: 'Điều quan trọng nhất: buông ga là hết lái', t: [
      '<p>Mô tô nước rẽ bằng <b>tia nước phụt ra sau</b>. Không phụt thì không rẽ.' + C('rega', 'Xem rẽ đúng') + '</p>',
      '<p>Gặp vật cản, phản xạ của ai cũng là buông ga và bẻ lái. Xe sẽ <b>trôi thẳng tới</b>.' + C('buongga', 'Xem') + ' Muốn tránh thì phải giữ ga mà bẻ.</p>',
      '<p>Xe đời mới tự phụt nhẹ khi bạn buông ga bẻ gấp, và nhiều xe có phanh nước. Đừng dựa vào nó. Buổi đầu, hãy tập đúng một bài: tới gần phao, giữ ga nhẹ, bẻ. Hai mươi lần. Tay phải học lại một phản xạ đã sai từ hồi đi xe đạp.</p>'
    ] },
    xe: { title: 'Hai loại xe', t: [
      '<ul><li><b>Ngồi lái</b>: to, vững, chở được người.' + C('ngoilai', 'Xem') + '</li><li><b>Đứng lái</b>: nhỏ, một người, rất khó.' + C('dunglai', 'Xem') + '</li></ul>',
      '<p>Người mới: ngồi lái. Loại đứng khi dừng thì chìm bớt xuống, phải có tốc độ mới nổi hẳn lên, y như học xe đạp mà xe đạp ướt.</p>',
      '<p>Trong thi đấu, “stock” là xe gần nguyên bản, “limited” được sửa ít, “GP” hay “open” được sửa nhiều. Ở SEA Games 33 có sáu nội dung như thế, từ xe đứng 1500 tới chạy bền.</p>'
    ] },
    dadung: { title: 'Dây tắt máy, áo phao', t: [
      '<p>Dây xoắn màu đỏ, một đầu ở xe, một đầu đeo <b>cổ tay hoặc áo phao</b>. Ngã là dây tuột, máy tắt.' + C('daytat', 'Xem') + '</p>',
      '<p>Không đeo dây thì xe chạy mất, còn bạn ở lại giữa biển. Áo phao phải cài hết khóa, giật vai không tuột.</p>',
      '<p>Mặc quần dày hoặc quần lặn: ngã ra phía sau tia nước có thể bị thương nặng. Tóc dài buộc gọn, không để dây áo lòng thòng gần <b>miệng hút nước</b> dưới bụng xe. Không lên xe từ phía sau khi máy còn nổ.</p>'
    ] },
    khoangcach: { title: 'Khoảng cách', t: [
      '<p>50 cây số một giờ là <b>14 mét mỗi giây</b>. Chưa kịp giật mình đã đi hết một chiếc xe buýt.' + C('khoangcach', 'Xem') + '</p>',
      '<p>Gần bờ, gần thuyền, gần người bơi: chạy chậm như đi bộ. Không chạy theo sau xe khác. Trước khi rẽ: <b>nhìn qua vai</b>.</p>',
      '<p>Đối đầu thì cả hai tránh sang <b>phải</b>. Ai ở bên phải mình thì được đi trước. Phần lớn va chạm là giữa hai người quen đi chơi cùng nhau, vì vui, và vì gần.</p>'
    ] },
    dua: { title: 'Đua thế nào', t: [
      '<p>Chạy vòng quanh các phao. Phao một màu rẽ trái, màu kia rẽ phải. Về trước thì thắng.' + C('vongdua', 'Xem') + '</p>',
      '<p>Xuất phát từ bãi cát, máy tắt, hiệu lệnh mới nổ máy. <b>Khúc cua đầu</b> quyết định nhiều nhất: ai vào trước thì có nước phẳng.</p>',
      '<p>Một chặng đua ngắn thường mười mấy phút, và tay là thứ hỏng trước. Cẳng tay căng cứng tới mức không bóp nổi ga. Vì thế vận động viên tập nắm, tập lưng, tập chân nhiều hơn tập máy.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<p>Lần đầu: thuê ở bãi có phao phân vùng, có người hướng dẫn, <b>đi kèm người lái</b>. Đừng nhận chìa khóa rồi tự mò.</p>',
      '<p>Theo Nghị định 48/2019, người lái phải <b>đủ 15 tuổi</b>, mặc áo phao suốt buổi, không ra khỏi vùng đã đánh dấu. Máy trên 5 sức ngựa, mà mô tô nước nào cũng hơn thế, thì phải có giấy chứng nhận lái; chưa có thì nơi cho thuê phải hướng dẫn kỹ năng an toàn trước.</p>',
      '<p>Liên đoàn Thể thao Thuyền máy Việt Nam thành lập năm 2024 ở Quy Nhơn. Đội dự SEA Games tập ở Tuần Châu, Đại Lải, Sầm Sơn. Muốn đua thật thì tìm tới câu lạc bộ của họ, đừng tập đua ở bãi tắm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Jet ski</b>: vốn là tên một hãng, nay ai cũng gọi thế.</li><li><b>Dây tắt máy</b>: ngã là máy tắt.' + C('daytat', 'Xem') + '</li><li><b>Phao</b>: mốc rẽ trên đường đua.</li></ul>',
      '<ul><li><b>Runabout</b>: xe ngồi lái.' + C('ngoilai', 'Xem') + '</li><li><b>Ski</b>: xe đứng lái.</li><li><b>Holeshot</b>: vào cua đầu tiên trước nhất.</li></ul>',
      '<ul><li><b>Impeller</b>: cánh quạt trong ống phụt.</li><li><b>Off-throttle steering</b>: mất lái khi buông ga.' + C('buongga', 'Xem') + '</li><li><b>Porpoising</b>: mũi xe nhấp nhô liên tục, do dồn người ra sau quá.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Khách du lịch', icon: '🏖️', intro: 'Tôi hỏi phanh ở đâu. Anh ấy cười. Tôi thấy không ổn.', order: ['lai', 'dadung', 'khoangcach', 'batdau', 'xe', 'dua', 'thuatngu'],
      notes: { lai: 'Không ai nói với tôi điều này cho tới hôm nay.', dadung: 'Đeo dây vào tay trước, chụp ảnh sau.' } },
    { id: 'cha-me', name: 'Cha mẹ', icon: '👨‍👩‍👧', intro: 'Con ngồi trước, bố ngồi sau. Bố sợ hơn con.', order: ['dadung', 'khoangcach', 'batdau', 'lai', 'xe', 'dua', 'thuatngu'],
      notes: { dadung: 'Áo phao đúng cỡ trẻ em. Áo người lớn thì con tuột ra dưới nước.', batdau: 'Không cho con cầm lái. Kể cả “một tí thôi”.' } },
    { id: 'tay-dua', name: 'Tay đua', icon: '🏁', intro: 'Người ta tưởng tôi tập máy. Tôi tập cẳng tay.', order: ['dua', 'lai', 'xe', 'khoangcach', 'dadung', 'batdau', 'thuatngu'],
      notes: { dua: 'Mất cua đầu thì uống nước của người khác mười phút.', lai: 'Ga là vô lăng. Ghi câu đó lên tay lái.' } },
    { id: 'cuu-ho', name: 'Người cứu hộ', icon: '🛟', intro: 'Trong phố ngập, tôi chạy chậm hơn người đi bộ. Dưới nước có xe máy, dây điện, cổng sắt.', order: ['khoangcach', 'lai', 'dadung', 'xe', 'batdau', 'dua', 'thuatngu'],
      notes: { khoangcach: 'Sóng của mình làm đổ tường nhà người ta. Chậm thôi.', lai: 'Tới gần người: tắt máy, trôi vào, đưa tay.' } },
    { id: 'nguoi-tam', name: 'Người tắm biển', icon: '🏊', intro: 'Tôi chỉ muốn bơi. Trong vùng có phao. Xin cảm ơn.', order: ['khoangcach', 'batdau', 'lai', 'dadung', 'dua', 'xe', 'thuatngu'],
      notes: { khoangcach: 'Người lái gần như không nhìn thấy cái đầu của bạn giữa sóng.', batdau: 'Thấy xe chạy vào vùng bơi thì báo cứu hộ bãi.' } }
  ],
  close: { title: 'Lời kết: trở lại con phố ngập', verb: 'đi', t: [
    '<p>Xe chạy chậm giữa hai hàng mái nhà, một bà mẹ ngồi sau, ôm một cái bọc nhỏ.' + C('cuuho', '▸ Xem lại') + '</p>',
    '<p>Kỹ năng thì vẫn thế: giữ ga vừa đủ, nhìn xa, biết dừng ở đâu. Chỉ khác lý do.</p>',
    '<p>Nếu bạn chỉ nhớ một điều: <b>buông ga là hết lái</b>.' + C('buongga', '▸ Nhìn lại lần nữa') + ' Kể cho người bạn sắp đi biển nghe. Câu ấy đáng giá hơn mọi quảng cáo.</p>'
  ], challenge: [
    '<p>Bấm “Giữ ga mà bẻ” rồi “Buông ga”. Nói bằng lời xem khác nhau ở đâu.</p>',
    '<p>Đi xe buýt, ước lượng 14 mét. Đó là một giây ở tốc độ 50.</p>',
    '<p>Lần tới ra biển, tìm hàng phao phân vùng. Xem ai ở đúng phía.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không lái khi đã uống rượu bia. Không lái lúc chạng vạng hoặc ban đêm.</li><li>Áo phao cài kín và dây tắt máy, cả lúc “chạy một vòng thôi”.</li><li>Không chạy vào vùng tắm, vùng có người lặn.</li><li>Ngã xuống nước: bơi tới xe từ phía sau, khi máy đã tắt, bám bậc mà lên.</li><li>Đi cứu người trong lũ là việc của người đã tập. Bạn hãy gọi 112.</li></ul>',
  next: [
    ['Lướt ván kéo', 'Cũng trên nước, nhưng không cầm ga.'],
    ['Đua mô tô', 'Bản trên cạn, có phanh.'],
    ['Bơi lội', 'Học môn này trước đã. Thật đấy.']
  ]
};
window.GUIDE.deep = {
  khoangcach: [
    ['Bảng: một giây đi được bao xa', '<table class="mini"><tr><td>10 km/h</td><td>2,8 m</td></tr><tr><td>30 km/h</td><td>8,3 m</td></tr><tr><td>50 km/h</td><td>13,9 m</td></tr><tr><td>80 km/h</td><td>22,2 m</td></tr></table><p>Con người cần chừng một giây để nhận ra và bắt đầu làm gì đó. Xe trên nước lại không có mặt đường để bám.</p>']
  ],
  lai: [
    ['Vì sao: tia nước là bánh lái', '<div class="calc">thuyền có bánh lái: còn trôi là còn rẽ<br>mô tô nước: không có bánh lái, tay lái chỉ xoay cái vòi phụt<br>buông ga → vòi không phụt → không có lực đẩy ngang</div><p>Vì vậy hướng dẫn an toàn nào cũng bắt đầu bằng câu: cần ga để lái.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông Nam Á có <b>Thái Lan</b> dẫn đầu: ở SEA Games 33, họ lấy năm trong sáu huy chương vàng. Tấm còn lại của Indonesia.</p>',
    '<p>Mỹ, Pháp, các nước vùng Vịnh cũng mạnh. Ở Việt Nam, Quy Nhơn từng tổ chức chặng đua quốc tế.</p>',
    '<p>Xem lần đầu: nhìn <b>khúc cua đầu tiên</b>, rồi nhìn tay ga. Người giỏi không buông ga trong cua.</p>'
  ],
  events: [
    ['Giải vô địch thế giới UIM-ABP Aquabike', 'nhiều chặng mỗi năm; lịch 2027 xem trang ban tổ chức', 'châu Âu, châu Á', 'kênh YouTube Aquabike'],
    ['Giải WGP#1 ở Pattaya', 'thường vào tháng 12', 'Pattaya, Thái Lan', 'trực tuyến'],
    ['Các chặng trong nước', 'chưa thấy công bố lịch 2027', 'Quy Nhơn và nơi khác', 'trang của liên đoàn']
  ]
};
})();
