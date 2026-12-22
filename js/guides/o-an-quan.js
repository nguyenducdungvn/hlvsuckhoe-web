/* Nội dung bài "Ô ăn quan cho người mới" – khung ở js/guide.js, minh họa ở stage-o-an-quan.js
   Viết 22/12/2026. Luật và nguồn gốc theo Wikipedia và Luật Minh Khuê; luật mỗi nơi mỗi khác, bài chọn cách phổ biến. Chuyện Mạc Hiển Tích là chuyện truyền lại. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'o-an-quan-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hết quan, tàn dân', t: [
    '<p>Một viên phấn, hoặc một mẩu gạch non. Vẽ một hình chữ nhật trên sân, chia mười ô, thêm hai nửa vòng tròn ở hai đầu. Năm mươi viên sỏi. Hai đứa trẻ ngồi xổm. <b>Thế là đủ cho cả buổi trưa.</b>' + C('raiquan', 'Xem') + '</p>',
    '<p>Câu hò khi hết ván thì ai cũng thuộc: “Hết quan, tàn dân, thu quân, kéo về.” Tôi nghĩ đó là câu kết thúc hay nhất trong các trò chơi. Bóng đá chỉ có tiếng còi.</p>',
    '<p>Người ta kể rằng <b>Mạc Hiển Tích</b>, một vị trạng nguyên thời Lý, từng viết về phép tính trong trò này, có cả chuyện số âm ở những ô trống. Sách không còn để kiểm chứng. Nhưng đứa trẻ nào từng vay năm dân rồi nợ tới cuối ván thì hiểu số âm từ rất sớm.' + C('hetdan', 'Vay dân') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng sỏi', t: [
    '<p>Từng viên rơi xuống từng ô, đều như người ta gieo mạ. Có người bảo trò này sinh ra từ <b>ruộng lúa</b>. Nhìn tay người rải thì tôi tin.</p>',
    '<p>Rồi tới lúc ăn liền ba ô.' + C('anlien', 'Xem') + ' Không có tiếng hét nào giống tiếng hét của đứa trẻ vừa ăn quan.</p>',
    '<p>Không có may rủi trong trò này. Không xúc xắc, không bốc bài. Mọi thứ nằm trên sân, ai cũng thấy. Thua là tại mình đếm sai. Trẻ con chấp nhận điều ấy nhanh hơn người lớn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Bốc hết một ô bên mình, <b>rải từng quân</b> sang các ô kế.' + C('raiquan', 'Xem') + '</li><li>Hết quân trên tay: bốc ô kế tiếp, rải nữa.</li><li>Gặp <b>một ô trống, rồi tới ô có quân</b>: ăn ô ấy.' + C('anquan', 'Xem') + '</li></ol>',
      '<p>Gặp hai ô trống liền nhau, hoặc gặp ngay ô quan: <b>mất lượt</b>.' + C('matluot', 'Xem') + ' Hai ô quan bị ăn hết thì xong ván. Quan tính 10, dân tính 1.</p>',
      '<p>Hết dân bên mình thì lấy năm dân đã ăn ra rải.' + C('hetdan', 'Xem') + ' Xong ván, dân còn ở hàng của ai thì về tay người đó. Tổng luôn là 70. Bạn được 36 là thắng, khỏi đếm bên kia.</p>'
    ] },
    ban: { title: 'Vẽ bàn', t: [
      '<p>Chữ nhật 2 hàng × 5 ô. Hai đầu hai nửa vòng tròn là <b>ô quan</b>. Mỗi ô dân 5 viên nhỏ, mỗi ô quan 1 viên to.</p>',
      '<p>Quân gì cũng được: sỏi, hạt nhãn, hạt na, nút áo, nắp chai. Quan: một viên đá to hơn. Vẽ ô rộng bằng <b>hai bàn tay</b> thì rải không lẫn.</p>',
      '<p>Chơi ba người thì vẽ bàn hình tam giác, bốn người thì bàn vuông, mỗi cạnh một nhà. Trong nhà: một tờ giấy lớn, hoặc hộp trứng mười ô cắt bớt. Hộp trứng là bàn ô ăn quan tốt nhất mà không ai để ý.</p>'
    ] },
    dem: { title: 'Đếm trước khi bốc', t: [
      '<p>Ô có bốn quân thì đi bốn ô. Nhìn <b>ô ngay sau đó</b>: có quân thì đi tiếp, trống thì xem ô kế nữa.</p>',
      '<p>Mỗi lượt có nhiều nhất <b>mười cách đi</b>: năm ô, hai chiều. Người mới chọn ô nhiều quân. Người chơi quen thử hết mười cách trong đầu.</p>',
      '<p>Đếm xong phần mình thì đếm phần họ: sau nước này, họ ăn được gì? Ăn được 5 mà để lại 15 là lỗ. Máy khó trong bài nhìn trước bốn lượt, và đó đúng là việc nó làm.' + C('quankho', 'Chơi với máy khó') + '</p>'
    ] },
    anquanlon: { title: 'Ăn quan', t: [
      '<p>Quan bằng mười dân. Muốn ăn, ô <b>ngay trước</b> ô quan phải trống đúng lúc bạn vừa rải hết.' + C('anlien', 'Xem') + '</p>',
      '<p><b>Quan non</b>: ô quan mới có ít dân đi kèm thì chưa được ăn.' + C('quannon', 'Xem') + ' Bài này lấy mốc năm dân. Có nơi không có luật ấy, và ván kết thúc rất nhanh, rất cãi nhau.</p>',
      '<p>Quan sẽ to dần vì ai rải ngang cũng bỏ vào đó một quân. Để dành thì được nhiều hơn, mà để lâu thì người khác ăn. Trò này dạy đầu tư sớm hơn trường học vài năm.</p>'
    ] },
    muonhay: { title: 'Ba mẹo của người chơi lâu', t: [
      '<ul><li>Giữ <b>ô trống</b> bên mình: nó vừa là bẫy, vừa là lối ăn.</li><li>Đừng để ô bên mình quá đầy.</li></ul>',
      '<p>Một ô có 10 quân trở lên gọi là <b>nhà giàu</b>. Nhà giàu hay bị trộm. Thấy nhà mình giàu thì rải đi, thấy nhà họ giàu thì để ý ô trống bên cạnh.</p>',
      '<p>Cuối ván, dân nằm bên ai thì về người ấy. Vậy khi quan sắp hết, hãy rải theo chiều để quân rơi vào <b>hàng của mình</b>, và đừng đẩy sang bên kia. Nhiều ván lật ngược ở chỗ này.</p>'
    ] },
    batdau: { title: 'Chơi ngay', t: [
      '<p>Chơi với máy ở hình trên: bấm một ô hàng dưới, rồi bấm mũi tên.' + C('quande', 'Máy dễ') + '</p>',
      '<p>Với trẻ năm, sáu tuổi: bỏ luật quan non, cho đi lại, và để trẻ <b>đếm thành tiếng</b>. Đó là bài toán cộng trừ mà không ai phải ép.</p>',
      '<p>Với ông bà: vẽ bàn trên giấy cứng, dùng hạt to dễ cầm. Ngón tay nhặt, đếm, nhớ, đoán. Ông bà thường thắng, vì đã chơi trước mình năm mươi năm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Quan</b>: viên to, 10 điểm.</li><li><b>Dân</b>: viên nhỏ, 1 điểm.</li><li><b>Rải</b>: thả từng quân vào từng ô.</li></ul>',
      '<ul><li><b>Quan non</b>: quan chưa đủ dân đi kèm.' + C('quannon', 'Xem') + '</li><li><b>Nhà giàu</b>: ô có rất nhiều dân.</li><li><b>Mất lượt</b>: dừng, không ăn được gì.</li></ul>',
      '<ul><li><b>Mancala</b>: tên chung của họ trò chơi gieo hạt, có khắp châu Phi, châu Á.</li><li><b>Gieo</b>: chữ các nhà nghiên cứu dùng cho động tác rải.</li><li><b>Trò chơi thông tin đầy đủ</b>: không giấu gì, như cờ vua.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi lớn lên với điện thoại. Mẹ vẽ cho tôi cái bàn này, và thắng tôi bốn ván.', order: ['luat', 'batdau', 'dem', 'anquanlon', 'ban', 'muonhay', 'thuatngu'],
      notes: { luat: 'Đọc luật ba lần không hiểu. Chơi một ván thì hiểu.', dem: 'Tôi chọn ô nhiều quân nhất. Mẹ mỉm cười. Tôi nên để ý nụ cười đó.' } },
    { id: 'cha-me', name: 'Cha mẹ', icon: '👨‍👩‍👧', intro: 'Con tôi đếm tới bảy mươi để biết ai thắng. Ở lớp cháu chưa học tới đó.', order: ['batdau', 'ban', 'luat', 'dem', 'muonhay', 'anquanlon', 'thuatngu'],
      notes: { batdau: 'Đừng nhường lộ quá. Trẻ con biết hết.', ban: 'Sỏi thì rửa. Dưới ba tuổi thì đừng cho chơi quân nhỏ.' } },
    { id: 'ong-ba', name: 'Ông bà', icon: '👵', intro: 'Tay tôi run, nhưng rải quân thì không run. Lạ thế.', order: ['luat', 'anquanlon', 'muonhay', 'dem', 'batdau', 'ban', 'thuatngu'],
      notes: { anquanlon: 'Làng tôi ngày xưa không có quan non. Nên hôm nào cũng có đứa khóc.', muonhay: 'Mẹo thứ tư: nói chuyện nhiều vào, cho chúng nó đếm nhầm.' } },
    { id: 'lap-trinh', name: 'Người lập trình', icon: '💻', intro: 'Mười nhánh một lượt. Tôi viết xong máy chơi trong một buổi, rồi thua bà nội.', order: ['dem', 'luat', 'anquanlon', 'muonhay', 'batdau', 'ban', 'thuatngu'],
      notes: { dem: 'Bốn lượt: nhiều nhất chừng mười nghìn thế. Máy tính làm trong chớp mắt.', luat: 'Mỗi làng một luật. Hỏi khách hàng trước khi viết.' } },
    { id: 'thay-co', name: 'Thầy cô', icon: '🏫', intro: 'Tiết toán, tôi vẽ hai mươi cái bàn ra sân. Không em nào hỏi học để làm gì.', order: ['ban', 'luat', 'dem', 'batdau', 'muonhay', 'anquanlon', 'thuatngu'],
      notes: { dem: 'Bắt các em nói kết quả trước khi rải. Đó là bài tập, chúng không biết.', ban: 'Phấn mưa là trôi. Trò chơi không để lại rác.' } }
  ],
  close: { title: 'Lời kết: trở lại cái sân', verb: 'rải', t: [
    '<p>Mưa xuống thì bàn mất. Mai lại vẽ. Tôi không nhớ mình từng giữ một cái bàn ô ăn quan nào, vậy mà lúc nào cũng có một cái.' + C('raiquan', '▸ Rải một lượt') + '</p>',
    '<p>Hết quan, tàn dân, thu quân, kéo về. Kéo về là về nhà ăn cơm. Tôi thích một trò chơi mà câu cuối cùng là đi về nhà.</p>',
    '<p>Nhà bạn còn viên phấn nào không? Mẩu gạch cũng được.' + C('quande', '▸ Chơi một ván') + '</p>'
  ], challenge: [
    '<p>Thắng máy dễ một ván.' + C('quande', 'Vào ván') + '</p>',
    '<p>Trước mỗi lượt, nói ra số quân sẽ ăn được rồi mới bấm. Đúng ba lần liền là giỏi.</p>',
    '<p>Hỏi một người lớn tuổi trong nhà: hồi xưa ở quê mình chơi có quan non không? Rồi ngồi nghe, vì câu trả lời thường dài hơn câu hỏi.</p>'
  ] },
  warn: '<p><b>Lưu ý</b></p><ul><li>Quân nhỏ dễ nuốt: không để trẻ dưới ba tuổi chơi một mình.</li><li>Ngồi xổm lâu thì đứng dậy duỗi chân sau mỗi ván; người đau gối nên bày trên bàn.</li><li>Chơi ngoài sân: rửa tay trước khi ăn, tránh lòng đường và nắng trưa.</li><li>Thống nhất luật trước ván đầu.</li></ul>',
  next: [
    ['Cờ caro', 'Cũng chỉ cần giấy và một cây bút.'],
    ['Cờ vây', 'Cũng những viên tròn, lâu hơn nhiều.'],
    ['Đánh quay', 'Trò ngoài sân, cho đôi tay khác.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Phép tính: vì sao tổng là 70', '<div class="calc">10 ô × 5 dân = 50<br>2 quan × 10 = 20<br>cộng: 70 → hơn 35 là thắng</div>']
  ],
  dem: [
    ['Bảng: nhìn trước mấy lượt', '<table class="mini"><tr><td>1 lượt</td><td>10 cách</td></tr><tr><td>2 lượt</td><td>100</td></tr><tr><td>3 lượt</td><td>1.000</td></tr><tr><td>4 lượt</td><td>10.000</td></tr></table><p>Số lớn nhất có thể; ô trống thì không đi được nên thật ra ít hơn. Người chơi giỏi không tính hết, họ biết bỏ qua những cách rõ là dở.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khắp Việt Nam, nhất là <b>sân trường, sân đình, ngày hội</b>. Bảo tàng Dân tộc học ở Hà Nội có giới thiệu trò này.</p>',
    '<p>Nó thuộc họ <b>mancala</b>, gieo hạt vào hốc rồi ăn. Châu Phi, Trung Đông, Ấn Độ, Indonesia đều có trò họ hàng; mỗi nơi một số hốc, một cách ăn.</p>',
    '<p>Chưa có giải vô địch quốc gia cố định nào mà tôi tìm được. Dịp Tết và Trung thu, nhiều trường, bảo tàng, phố đi bộ có góc trò chơi dân gian. Xem người ta chơi thì để ý <b>mắt họ</b>: mắt đi trước tay vài ô.</p>'
  ],
  events: [
    ['Hội xuân, trò chơi dân gian', 'dịp Tết, mùng 1 là 6/2/2027', 'đình làng, trường học, phố đi bộ', 'đến chơi trực tiếp'],
    ['Góc trò chơi ở Bảo tàng Dân tộc học', 'cuối tuần, dịp lễ; xem lịch trước', 'Hà Nội', 'trang của bảo tàng'],
    ['Mancala ở Mind Sports Olympiad', 'thường vào tháng 8', 'London và trực tuyến', 'trang của giải']
  ]
};
})();
