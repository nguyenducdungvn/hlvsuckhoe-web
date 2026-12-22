/* Nội dung bài "Tập ngực" – khung ở js/guide.js, minh họa ở stage-tap-nguc.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-nguc-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nằm xuống sàn mà đẩy', t: [
    '<p>Năm 1898 chưa ai nghĩ ra cái ghế đẩy ngực. George Hackenschmidt, 20 tuổi, nằm luôn xuống sàn, kéo thanh tạ qua mặt rồi đẩy lên <b>164 kg</b>. Hơn một trăm năm sau, kỷ lục là <b>355 kg</b>.' + C('kyluc', 'Xem ba mốc') + '</p><p>Cái ghế, đôi giày, thanh tạ đều đổi. Động tác thì không: nằm xuống, đẩy một vật nặng ra xa ngực mình.' + C('dayngang', 'Đẩy ngực ngang') + '</p>',
    '<p>Ngày 21/2/2021, Julius Maddox đẩy 355 kg mà không mặc áo trợ lực. Con số ấy không giúp gì cho bạn, trừ một chi tiết: người đẩy nặng nào cũng lo <b>nằm cho đúng</b> trước khi chạm vào tạ. Bả vai kéo về, chân đạp xuống, ngực ưỡn lên. Phần đó bạn học được ngay hôm nay.' + C('dayngang', 'Tư thế nằm') + C('kyluc', 'Ba mốc kỷ lục') + '</p>',
    '<p>Bài này không dạy đẩy thật nặng. Nó trả lời ba câu của người muốn ngực dày: chọn bài nào, đặt khuỷu tay ở đâu, và ghế dốc có đáng công dời ghế không. Câu thứ ba đã có thí nghiệm riêng.' + C('chaves', 'Kết quả ghế dốc') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một cái quạt xòe', t: [
    '<p>Cơ ngực giống <b>cái quạt</b>. Nan quạt tỏa ra từ xương đòn, xương ức, xương sườn, rồi túm lại một chỗ trên cánh tay. Mỗi hướng đẩy gọi một phần quạt.' + C('doclen', 'Nan phía trên') + '</p>',
    '<p>Vì là quạt nên không có bài nào tập được “viền trong” hay “rãnh giữa” riêng. Sợi cơ chạy ngang từ đầu này tới đầu kia, co thì co cả sợi. Rãnh sâu hay nông phần lớn do chỗ cơ bám vào xương, thứ bạn sinh ra đã có.</p>',
    '<p>Lên sân khấu, ngực đẹp là ngực có đường viền dưới rõ và phần trên đầy tới xương đòn. Người ta mất nhiều năm cho phần trên, nên bài ghế dốc có chỗ đứng riêng trong mọi giáo án.' + C('doclen', 'Ghế dốc') + '</p>'
  ] },
  blocks: {
    co: { title: 'Cơ ngực nằm ở đâu, làm gì?', t: [
      '<p>Đặt tay phải lên ngực trái rồi ép hai bàn tay vào nhau. Chỗ cứng lên là cơ ngực. Việc của nó: <b>đưa cánh tay về phía trước và vào giữa</b>, như khi ôm ai đó.' + C('epcap', 'Động tác ôm') + '</p>',
      '<p>Cơ ngực lớn có hai phần chính. <b>Phần trên</b> bám ở xương đòn, mạnh khi đẩy chếch lên. <b>Phần giữa và dưới</b> bám ở xương ức, mạnh khi đẩy ngang và đẩy xuống. Vai trước và tay sau luôn làm cùng.' + C('doclen', 'Phần trên') + C('xakep', 'Phần dưới') + '</p>',
      '<p>Nằm dưới cùng là cơ ngực bé, kéo bả vai ra trước. Tập ngực nhiều mà bỏ lưng thì vai dễ bị kéo khom. Vì thế giáo án tốt để số hiệp kéo ít nhất bằng số hiệp đẩy. Xem <a href="tap-lung-cho-nguoi-moi.html">bài tập lưng</a>.</p>'
    ] },
    bai: { title: 'Năm bài, chọn hai hoặc ba', t: [
      '<ul><li><b>Đẩy ngực ngang</b>: bài chính.' + C('dayngang', '▶') + '</li><li><b>Đẩy ghế dốc</b>: cho phần trên.' + C('doclen', '▶') + '</li><li><b>Ép cáp</b>: ngực làm, tay sau nghỉ.' + C('epcap', '▶') + '</li><li><b>Chống đẩy</b>: tập ở nhà.' + C('chongday', '▶') + '</li><li><b>Chống xà kép</b>: khi đã khỏe.' + C('xakep', '▶') + '</li></ul>',
      '<p>Cách ghép đơn giản: <b>một bài đẩy ngang, một bài đẩy dốc, một bài ép</b>. Hai bài đẩy cho bạn mức tạ để theo dõi. Bài ép cho ngực thêm việc khi tay sau đã mỏi.' + C('dayngang', 'Ngang') + C('doclen', 'Dốc') + C('epcap', 'Ép') + '</p>',
      '<p>Thanh đòn, tạ đơn hay máy? Thanh đòn dễ tăng từng nấc nhỏ. Tạ đơn xuống sâu hơn và mỗi tay tự lo phần mình. Máy an toàn khi tập một mình. Cơ không biết bạn cầm thứ gì. Nó chỉ biết đã gắng tới đâu.</p>'
    ] },
    kythuat: { title: 'Nằm cho đúng rồi hãy đẩy', t: [
      '<ol><li>Mắt nằm dưới thanh đòn.</li><li>Kéo hai bả vai lại gần nhau, ép xuống ghế.</li><li>Bàn chân đạp chắc xuống sàn.</li><li>Hạ tạ chậm tới khi chạm nhẹ ngực, rồi đẩy lên.</li></ol><p>Khuỷu tay chếch như mũi tên, đừng xòe như chữ T.' + C('khuyugon', 'Nhìn từ trên') + '</p>',
      '<p>Góc giữa cánh tay và thân: chừng <b>45 – 60 độ</b>. Hẹp quá thì tay sau làm hết. Rộng tới 90 độ thì đầu vai trước bị kéo căng nhất đúng lúc tạ nặng nhất.' + C('khuyugon', '45 – 60 độ') + C('khuyuxoe', '90 độ') + '</p>',
      '<p>Thanh tạ không đi thẳng đứng. Ở dưới nó nằm trên ngực, ở trên nó nằm trên khớp vai, nên đường đi hơi chéo. Đẩy chéo về phía đầu một chút là đang rút ngắn cánh tay đòn ở vai, chỗ yếu nhất của cú đẩy.' + C('dayngang', 'Nhìn ngang') + '</p>'
    ] },
    loi: { title: 'Ba lỗi hay gặp', t: [
      '<ul><li><b>Khuỷu xòe ngang vai.</b> Đau vai trước.' + C('khuyuxoe', 'Xem') + '</li><li><b>Nhấc mông khỏi ghế.</b> Tạ nặng quá rồi.' + C('mongnhac', 'Xem') + '</li><li><b>Đẩy nửa đường.</b> Bỏ mất đoạn ngực làm nhiều nhất.' + C('nuahanh', 'Xem') + '</li></ul>',
      '<p>Cả ba thường chung một nguyên nhân: tạ nặng hơn sức. Bớt một phần năm, làm chậm lượt hạ khoảng hai giây, chạm ngực rồi mới đẩy. Hai tuần sau bạn sẽ về lại mức tạ cũ, lần này bằng ngực.' + C('nuahanh', 'Nửa đường') + C('dayngang', 'Cả đường') + '</p>',
      '<p>Ưỡn lưng thì sao? Ưỡn <b>vừa</b>, mông vẫn chạm ghế, là tư thế chuẩn của người thi powerlifting, giúp bả vai cố định. Lỗi là khi mông rời ghế: thắt lưng gánh tạ trong tư thế không ai định cho nó gánh.' + C('mongnhac', 'Mông rời ghế') + '</p>'
    ] },
    doc: { title: 'Ghế dốc có đáng công không?', t: [
      '<p>Có, nếu bạn muốn phần ngực trên đầy hơn. Một nhóm nghiên cứu cho 47 người mới tập chia ba: chỉ đẩy ngang, chỉ đẩy dốc, trộn cả hai. Sau tám tuần, <b>đẩy dốc làm ngực trên dày hơn</b>.' + C('chaves', 'Xem số') + '</p>',
      '<p>Phần giữa và phần dưới thì ba nhóm như nhau. Sức đẩy cũng tăng như nhau. Nghĩa là đưa ghế dốc vào không làm bạn mất gì, và thêm được một chỗ thường bị thiếu.' + C('chaves', 'Ba nhóm') + '</p><p>Dốc chừng 30 độ là đủ. Dốc tới 60 độ thì thành bài vai.' + C('doclen', 'Ghế 30 độ') + '</p>',
      '<p>Đừng vội kết luận quá: người thử chưa từng tập tạ, chỉ tập mỗi tuần một buổi, trong tám tuần. Chênh lệch 0,6 cm đo bằng siêu âm. Với người tập lâu năm, chưa có thí nghiệm đủ dài để chắc như vậy.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Mới tập: <b>hai buổi có ngực mỗi tuần</b>, mỗi buổi 3 tới 5 hiệp. Buổi đầu đẩy ngang, buổi sau đẩy dốc và ép.' + C('dayngang', 'Buổi đầu') + C('doclen', 'Buổi sau') + '</p><p>Hiệp nào cũng dừng khi còn làm được chừng hai cái nữa.</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, ngực đi từ khoảng 6 hiệp một tuần (tuần 1 – 2) lên 9 (tuần 3 – 5), rồi 10 (tuần 7 – 11). Tuần 6 và 12 giảm còn 4. Đạt trần số lần ở mọi hiệp thì thêm 2,5 kg.</p>',
      '<p>Thêm hiệp thì thêm cơ, nhưng mỗi hiệp sau đóng góp ít hơn hiệp trước (Pelland và cộng sự, 2025). Đi từ 5 lên 10 hiệp đáng giá hơn nhiều so với từ 15 lên 20. Khi hiệp thứ tư tụt mất một phần ba số lần thì hôm nay ngực đã xong việc.</p>'
    ] },
    nha: { title: 'Ở nhà, không có ghế', t: [
      '<p>Chống đẩy là đủ cho nhiều tháng. Chưa làm được thì chống tay lên bàn. Làm được 20 cái thì đeo thêm ba lô.' + C('chongday', 'Chống đẩy') + '</p>',
      '<p>Thứ tự khó dần: tay trên bàn, tay trên ghế, tay trên sàn, <b>chân gác ghế</b>, đeo ba lô có sách. Mỗi nấc làm được 3 × 15 thì lên nấc sau. Muốn đường đi dài hơn, đặt hai tay lên hai chồng sách để ngực xuống sâu.' + C('chongday', 'Cả người một tấm ván') + '</p>',
      '<p>Khi chống đẩy, tay đỡ khoảng hai phần ba trọng lượng người. Người 65 kg đang đẩy chừng 42 kg, nhiều hơn mức tạ mà đa số người mới dám đặt lên thanh đòn. Muốn đi xa hơn với trọng lượng cơ thể, xem <a href="calisthenics-cho-nguoi-moi.html">calisthenics</a>.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hiệp</b>: một chuỗi lần nâng liền nhau.</li><li><b>Ghế dốc</b>: ghế dựng lưng lên một góc.</li><li><b>Người đỡ</b>: người đứng sau ghế, sẵn sàng nhấc tạ giúp bạn.</li></ul>',
      '<ul><li><b>Bả vai khép</b>: kéo hai xương vai lại gần cột sống.</li><li><b>Chừa hai</b>: dừng khi còn làm được hai cái nữa.</li><li><b>Raw</b>: đẩy không mặc áo trợ lực.</li></ul>',
      '<ul><li><b>Đầu đòn, đầu ức</b>: hai phần của cơ ngực lớn (pectoralis major).</li><li><b>Khép ngang</b> (horizontal adduction): đưa cánh tay vào giữa thân.</li><li><b>Arch</b>: độ ưỡn lưng khi đẩy ngực.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'moi', name: 'Người mới vào phòng', icon: '🚪', intro: 'Ai cũng tập ngực thứ Hai. Tôi đứng xếp hàng chờ ghế, và không chắc mình đẩy đúng.', order: ['bai', 'kythuat', 'loi', 'lich', 'co', 'doc', 'nha', 'thuatngu'], notes: { bai: 'Hết ghế thì lấy hai quả tạ đơn. Cùng một động tác.', loi: 'Nhờ ai đó quay từ phía đầu ghế. Góc ấy thấy rõ khuỷu.' } },
    { id: 'vai', name: 'Người từng đau vai', icon: '🩹', intro: 'Lần trước tôi bỏ tập ngực vì nhói ở đầu vai. Lần này tôi muốn đi chậm.', order: ['kythuat', 'loi', 'co', 'bai', 'nha', 'lich', 'doc', 'thuatngu'], notes: { kythuat: 'Bắt đầu với tạ đơn, lòng bàn tay hơi quay vào nhau. Vai thường dễ chịu hơn.', bai: 'Bỏ xà kép ra khỏi danh sách cho tới khi vai yên ba tháng.' } },
    { id: 'nu', name: 'Chị em mới tập', icon: '🌸', intro: 'Tôi sợ tập ngực thì ngực nhỏ đi, hoặc thành lực sĩ. Có đúng không?', order: ['co', 'nha', 'bai', 'kythuat', 'lich', 'doc', 'loi', 'thuatngu'], notes: { co: 'Cơ nằm dưới mô vú. Tập làm nền dày lên. Kích cỡ vú đổi chủ yếu theo lượng mỡ toàn thân.', lich: 'Số hiệp như nam. Không cần giáo án riêng.' } },
    { id: 'nha', name: 'Người chỉ tập ở nhà', icon: '🏠', intro: 'Tôi có một cái thảm và một cái ba lô. Vậy có lên ngực được không?', order: ['nha', 'kythuat', 'lich', 'co', 'loi', 'bai', 'doc', 'thuatngu'], notes: { nha: 'Được. Miễn là hiệp nào cũng gần hết sức.', kythuat: 'Đọc phần góc khuỷu: chống đẩy cũng vậy, chỉ là lật ngược người.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: 'Cho tôi xem thí nghiệm trước. Lời khuyên để sau.', order: ['doc', 'lich', 'co', 'kythuat', 'bai', 'loi', 'nha', 'thuatngu'], notes: { doc: 'Để ý cỡ mẫu và thời gian. Tám tuần, mỗi tuần một buổi.', nha: 'Kê chân lên ghế thì phần trọng lượng dồn vào tay còn tăng.' } }
  ],
  close: { title: 'Lời kết: vẫn là nằm xuống và đẩy', verb: 'tập', t: [
    '<p>Từ cái sàn năm 1898 tới chiếc ghế ở phòng tập gần nhà, chỉ có một việc: nằm cho vững, rồi đẩy. Xem lại một lượt rồi đi nhé.' + C('dayngang', '▸ Một lượt đẩy') + '</p>',
    '<p>Hackenschmidt không có ghế, và vẫn đẩy được. Bạn có ghế, có người đỡ, có cả hình để so. Thứ duy nhất còn thiếu là buổi tập.' + C('kyluc', '▸ 1898 tới nay') + '</p>',
    '<p>Nhìn lại, tiến bộ của cú đẩy suốt một thế kỷ phần lớn đến từ chỗ tựa: từ sàn lên ghế, từ ghế tới cách khóa bả vai. Muốn đẩy được nhiều hơn, hãy lo chỗ tựa trước.' + C('khuyugon', '▸ Khóa bả vai, chếch khuỷu') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: chống đẩy tới khi còn làm được chừng hai cái. Ghi con số ấy lại. Sàn khó quá thì chống lên bàn.</p>',
    '<p>Quay một hiệp đẩy ngực từ phía đầu ghế. Tạm dừng lúc tạ chạm ngực, đo góc giữa cánh tay và thân. Có nằm trong khoảng 45 – 60 độ không?</p>',
    '<p>Ghi bốn tuần liền: tổng số hiệp ngực và số lần ở hiệp cuối. Tuần nào thêm hiệp mà số lần hiệp cuối tụt hẳn, đó là chỗ bạn đã vượt mức cần.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Không đẩy thanh đòn nặng một mình nếu không có thanh chặn hay người đỡ. Tập một mình thì đừng khóa bánh tạ, để còn nghiêng cho bánh rơi ra.</li><li>Nhói ở đầu vai khi hạ tạ: dừng bài đó. Đau quá hai tuần thì đi khám.</li><li>Đau ngực kiểu bóp nghẹt, lan ra tay hay hàm, vã mồ hôi: không phải mỏi cơ. Dừng ngay, gọi 115.</li><li>Đang có bệnh tim, huyết áp cao chưa ổn, mới mổ vùng ngực: hỏi bác sĩ trước.</li></ul>',
  next: [['Tập ngực với đúng một đôi tạ đơn', 'Sáu tuần, không cần ghế.'], ['Đẩy ngực đứng tạ thì làm gì?', 'Ba cách phá mức cũ.'], ['Dây kháng lực thay cáp được không?', 'So sánh hai đường lực.']]
};
window.GUIDE.deep = {
  nha: [['Cơ chế: chống đẩy là bao nhiêu ki-lô?', '<div class="calc">Tay đỡ chừng 0,65 trọng lượng người (ước lượng, ở điểm cao nhất).<br>Người 65 kg: 65 × 0,65 ≈ 42 kg.<br>Thêm ba lô 10 kg đặt trên lưng trên: cộng gần 8 kg nữa.<br>Chống tay lên bàn: còn khoảng 0,4 → 26 kg.</div><p>Hệ số đổi theo chiều dài tay, chân. Muốn biết chính xác, đặt hai tay lên cân điện tử.</p>']],
  doc: [['Số liệu: ba nhóm, tám tuần', '<table class="mini"><tr><th>Ngực trên</th><th>Chênh lệch</th></tr><tr><td>Dốc so với ngang</td><td>+0,62 cm</td></tr><tr><td>Dốc so với trộn</td><td>+0,50 cm</td></tr><tr><td>Hai chỗ đo còn lại</td><td>không khác</td></tr></table><p>47 nam chưa tập, tuần một buổi, tám tuần. Chaves và cộng sự, 2020. Cả ba nhóm tăng sức như nhau.</p>'], ['Tranh luận: chỉ cần ghế dốc thôi?', '<p class="debate"><b>Bên nói đủ:</b> phần trên hơn, phần dưới không kém, vậy đẩy ngang làm gì? <b>Bên nói chưa:</b> đẩy ngang cho mức tạ lớn hơn, dễ theo dõi hơn, và thí nghiệm mới tám tuần. Cách dung hòa: mỗi tuần một buổi ngang, một buổi dốc.</p>']],
  kythuat: [['Lịch sử: thứ Hai và cái ghế', '<p>Suốt nửa đầu thế kỷ 20, bài thử sức chuẩn là đẩy tạ <b>đứng</b>. Ngày nay thứ Hai nào ghế đẩy ngực cũng có người xếp hàng. Bài đẩy đứng thì bị bỏ khỏi Olympic sau năm 1972. Chuyện ấy kể ở <a href="tap-vai-cho-nguoi-moi.html">bài tập vai</a>.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Đẩy ngực có ở mọi phòng tập trên thế giới. Muốn xem ngực được chấm điểm thì xem <b>thể hình</b>. Muốn xem ai đẩy nặng nhất thì xem <b>powerlifting</b>.</p>', '<p>Mỹ là nơi mê đẩy ngực nhất: có hẳn những giải chỉ thi đúng một động tác này. Ở Việt Nam, các giải thể hình quốc gia và khu vực thường có bán vé hoặc vào cửa tự do.</p>', '<p>Xem thể hình, để ý thế <b>ngực nhìn ngang</b>: người thi ép tay sát thân để ngực trên phồng lên. Đó là lúc thấy rõ ai chăm ghế dốc. Bảy thế bắt buộc có ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
