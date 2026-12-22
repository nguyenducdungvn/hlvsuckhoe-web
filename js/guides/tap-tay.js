/* Nội dung bài "Tập tay trước, tay sau" – khung ở js/guide.js, minh họa ở stage-tap-tay.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-tay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cậu bé 54 ki-lô ở Idaho', t: [
    '<p>Ở thị trấn Blackfoot, bang Idaho, có một cậu 17 tuổi nặng <b>120 pound, chừng 54 kg</b>, vai hẹp. Cậu nhặt được cuốn tạp chí thể hình cũ và bắt đầu tập tay. Mười năm sau, năm 1965, Larry Scott bước lên nhận danh hiệu <b>Mr. Olympia đầu tiên</b> trong lịch sử, với đôi tay to gần 20 inch, hơn 50 cm.</p><p>Bài làm nên đôi tay ấy giờ mang tên anh.' + C('cuonghe', 'Cuốn ghế Scott') + '</p>',
    '<p>Scott không có khung xương đẹp. Vai hẹp thì không đổi được, nên anh dồn công vào thứ đổi được. Người thầy của anh, Vince Gironda, đưa cho anh cái ghế có đệm nghiêng: cánh tay nằm hẳn trên đệm, hết đường gian lận.' + C('cuonghe', 'Ghế nghiêng') + C('vungnguoi', 'Gian lận là thế này') + '</p>',
    '<p>Chuyện hay hơn nằm ở sáu mươi năm sau. Ghế Scott có thật sự hơn không? Có người đã đem nó ra đo, so với ghế dốc. Câu trả lời: mỗi bài làm dày <b>một đầu</b> của cùng một bắp tay.' + C('kassiano', 'Xem kết quả') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai bên của một cái cần', t: [
    '<p>Cánh tay có hai nhóm cơ thay phiên nhau: <b>tay trước gập</b>, <b>tay sau duỗi</b>. Một bên co thì bên kia thả. Cả đời chúng chưa bao giờ nghỉ cùng lúc khi bạn cầm bát cơm.</p>',
    '<p>Điều làm người mới ngạc nhiên: phần lớn bề dày cánh tay nằm ở <b>phía sau</b>. Muốn tay to mà chỉ cuốn tay trước là đang trang trí phần nhỏ hơn.' + C('saudau', 'Phần lớn hơn') + '</p>',
    '<p>Đỉnh bắp tay nhọn hay dài tùy chỗ gân bám, cái đó sinh ra đã định. Nên người biết chuyện không so đỉnh bắp tay với nhau. Họ so mình với mình, bằng cái thước dây.</p>'
  ] },
  blocks: {
    co: { title: 'Cánh tay gồm những gì?', t: [
      '<p><b>Tay trước</b> gập khuỷu, như khi bế con.' + C('cuondung', '▶') + ' <b>Tay sau</b> duỗi khuỷu, như khi đẩy cửa.' + C('daycap', '▶') + ' Tay sau chiếm khoảng <b>hai phần ba</b> bề dày cánh tay.</p>',
      '<p>Tay trước có hai đầu, tay sau có ba. Đầu dài của cả hai đều vắt qua khớp vai. Vì thế <b>vị trí cánh tay</b> làm đổi bài: để tay ra sau thân thì đầu dài tay trước căng, giơ tay qua đầu thì đầu dài tay sau căng.' + C('cuondoc', 'Tay sau thân') + C('saudau', 'Tay qua đầu') + '</p>',
      '<p>Nằm dưới bắp tay trước là cơ cánh tay (brachialis), chỉ biết gập khuỷu. Nó dày lên thì đẩy bắp tay nhô ra. Cuốn tay kiểu cầm búa, lòng bàn tay quay vào nhau, dồn thêm việc cho nó và cho cẳng tay.</p>'
    ] },
    bai: { title: 'Hai bài trước, hai bài sau', t: [
      '<p><b>Tay trước:</b></p><ul><li>Cuốn tạ đứng.' + C('cuondung', '▶') + '</li><li>Cuốn ghế dốc hoặc ghế Scott.' + C('cuondoc', '▶ Dốc') + C('cuonghe', '▶ Scott') + '</li></ul><p><b>Tay sau:</b></p><ul><li>Đẩy cáp xuống.' + C('daycap', '▶') + '</li><li>Duỗi tay sau đầu.' + C('saudau', '▶') + '</li></ul>',
      '<p>Mỗi buổi thân trên chọn <b>một bài trước, một bài sau</b>, làm cuối buổi. Lưng và ngực đã làm mỏi tay sẵn, nên hai, ba hiệp là đủ. Làm xen kẽ hai bài, nghỉ một phút, tiết kiệm được nửa thời gian.' + C('cuondung', 'Trước') + C('daycap', 'Sau') + '</p>',
      '<p>Chỉ có hai bài để chọn? <b>Cuốn ghế dốc và duỗi tay sau đầu.</b> Cả hai đặt cơ vào chỗ dài. Với tay sau thì bằng chứng khá rõ. Với tay trước thì mới là dấu hiệu.</p>'
    ] },
    kythuat: { title: 'Khuỷu tay là cái bản lề', t: [
      '<p>Cánh cửa mở nhờ bản lề đứng yên. Tập tay cũng vậy: <b>khuỷu ghim một chỗ</b>, chỉ cẳng tay chuyển động.' + C('cuondung', 'Khuỷu ghim sườn') + '</p>',
      '<p>Đi hết đường: dưới cùng tay gần thẳng, trên cùng dừng trước khi khuỷu trôi ra trước. Hạ xuống chừng hai giây. Đoạn dưới của bài cuốn là đoạn mọi người bỏ, cũng là đoạn cơ dài nhất.' + C('khuyutroi', 'Khuỷu trôi') + C('daycap', 'Bản lề của tay sau') + '</p>',
      '<p>Mức tạ nặng nhất với bạn ở chỗ nào phụ thuộc bài. Cuốn đứng khó nhất ở giữa đường, khi cẳng tay nằm ngang. Ghế Scott khó nhất gần dưới cùng. Đó là lý do hai bài làm dày hai chỗ khác nhau, và vì sao xuống dưới cùng ở ghế Scott phải thật từ tốn.</p>'
    ] },
    loi: { title: 'Hai lỗi, một nguyên nhân', t: [
      '<ul><li><b>Vung người.</b> Lưng nâng hộ tay.' + C('vungnguoi', 'Xem') + '</li><li><b>Khuỷu trôi ra trước.</b> Vai nhảy vào làm.' + C('khuyutroi', 'Xem') + '</li></ul><p>Cả hai vì tạ quá nặng. Dựa lưng vào tường mà cuốn, bạn sẽ biết mức tạ thật.</p>',
      '<p>Chừng nào còn giữ được khuỷu thì hiệp còn tính. Từ lúc phải vung, những lần ấy không ghi vào sổ. Quy tắc này nghe khắt khe, nhưng nhờ nó mà con số trong sổ nói thật.' + C('vungnguoi', 'Không tính') + C('cuondung', 'Tính') + '</p>',
      '<p>Người tập lâu năm đôi khi vung nhẹ có chủ ý ở vài lần cuối để kéo dài lượt hạ. Đó là kỹ thuật, vì họ kiểm soát được lượt xuống. Còn vung từ lần đầu tiên thì chỉ là chọn sai tạ.</p>'
    ] },
    dau: { title: 'Giơ tay qua đầu: bất ngờ ở tay sau', t: [
      '<p>21 người tập mỗi tay một kiểu: tay này duỗi <b>qua đầu</b>, tay kia duỗi <b>sát thân</b>. Sau 12 tuần, tay giơ cao to hơn rõ, dù cầm tạ nhẹ hơn.' + C('maeo', 'Xem số') + '</p>',
      '<p>Cả bắp tay sau: thêm 19,9% so với 13,9%. Riêng đầu dài: 28,5% so với 19,6%. Vậy nếu chỉ chọn một bài tay sau, chọn bài giơ tay qua đầu.' + C('maeo', 'Bốn thanh') + C('saudau', 'Bài ấy') + '</p>',
      '<p>Lạ ở chỗ hai đầu ngắn, vốn không vắt qua vai, cũng to hơn khi giơ cao. Tác giả đoán có thể do máu bị hạn chế ở tư thế ấy, chưa chứng minh. Còn mức tạ thấp hơn 34 – 39% là món quà cho người đau khuỷu.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Tay đã làm ké trong mọi bài đẩy và kéo. Thêm <b>4 – 6 hiệp riêng cho mỗi bên</b> mỗi tuần là đủ cho người mới.' + C('cuondoc', 'Tay trước') + C('saudau', 'Tay sau') + '</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, kể cả phần làm ké, tay trước nhận 6 rồi 9 rồi 10 hiệp mỗi tuần, tay sau 7 rồi 10,5 rồi 11,5. Số lẻ vì bài phụ tính nửa hiệp.</p>',
      '<p>Ngày riêng cho tay? Người thi đấu có, vì họ đã đầy những chỗ khác. Bạn mà dành hẳn một trong ba buổi cho tay thì chân và lưng trả giá. Muốn ưu tiên tay, đặt bài tay lên <b>đầu buổi</b> trong tám tuần, tổng số hiệp giữ nguyên.</p>'
    ] },
    do: { title: 'Đo tay thế nào cho đỡ tự lừa?', t: [
      '<p>Đo <b>buổi sáng, trước khi tập</b>, gồng tay, thước dây vòng qua chỗ to nhất. Mỗi tháng một lần thôi. Đo sau khi tập tay sẽ to hơn vì cơ đang căng máu, vài tiếng là xẹp.</p><p>Thêm được nửa xăng-ti-mét một tháng đã là nhanh.' + C('cuondung', 'Tập tiếp') + '</p>',
      '<p>Vòng tay gồm cả mỡ. Tay to thêm 2 cm trong lúc bụng to thêm 8 cm thì đừng mừng vội. Cách đơn giản: ghi vòng tay cùng với vòng bụng, xem tay có đi nhanh hơn không.</p>',
      '<p>Thử tính: tay 34 cm chu vi lên 36 cm. Coi mặt cắt là hình tròn, diện tích tăng 12%. Vòng tay tăng ít mà cơ tăng nhiều, nên thước dây luôn làm bạn nản sớm hơn đáng ra.' + C('kassiano', 'Đo bằng siêu âm') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Tay trước, tay sau</b>: cơ mặt trước và mặt sau cánh tay.</li><li><b>Cuốn</b>: gập khuỷu đưa tạ lên.</li><li><b>Ghế Scott</b>: ghế có đệm nghiêng để tựa cánh tay.</li></ul>',
      '<ul><li><b>Đầu dài</b>: phần cơ vắt qua cả khớp vai.</li><li><b>Làm xen kẽ</b> (superset): hai bài nối nhau rồi mới nghỉ.</li><li><b>Căng máu</b> (pump): cơ phồng tạm thời khi tập.</li></ul>',
      '<ul><li><b>Biceps, triceps, brachialis</b>: tay trước, tay sau, cơ cánh tay.</li><li><b>Preacher curl</b>: cuốn ghế Scott.</li><li><b>Gần, xa</b> (proximal, distal): phía vai, phía khuỷu của cùng một cơ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'gay', name: 'Người tay nhỏ', icon: '📏', intro: 'Cổ tay tôi nhỏ, áo phông rộng thùng thình. Larry Scott lúc 17 tuổi chắc hiểu tôi.', order: ['co', 'dau', 'bai', 'lich', 'kythuat', 'do', 'loi', 'thuatngu'], notes: { co: 'Tay sau là hai phần ba. Bắt đầu từ đó.', do: 'Ăn không đủ thì tay không to. Xem bài thực đơn 12 tuần.' } },
    { id: 'voi', name: 'Người ít thời gian', icon: '⏱️', intro: 'Cuối buổi tôi còn đúng tám phút. Làm gì cho tay?', order: ['bai', 'lich', 'dau', 'kythuat', 'loi', 'co', 'do', 'thuatngu'], notes: { bai: 'Tám phút: cuốn ghế dốc và duỗi sau đầu, xen kẽ, ba vòng.', lich: 'Tuần nào bận quá thì bỏ tay, đừng bỏ lưng và chân.' } },
    { id: 'khuyu', name: 'Người đau khuỷu', icon: '🩹', intro: 'Tôi cứ tập tay nặng là mặt trong khuỷu nhức cả tuần.', order: ['kythuat', 'loi', 'dau', 'bai', 'co', 'lich', 'do', 'thuatngu'], notes: { kythuat: 'Đổi sang tạ đơn, lòng bàn tay quay vào nhau. Bớt siết tay cầm.', dau: 'Tạ nhẹ hơn mà vẫn hiệu quả: tin tốt cho khuỷu của bạn.' } },
    { id: 'chi-em', name: 'Chị em lo “bắp tay bà nội trợ”', icon: '🌸', intro: 'Mặt sau cánh tay tôi nhão. Tập có gọn lại không?', order: ['co', 'dau', 'do', 'bai', 'kythuat', 'lich', 'loi', 'thuatngu'], notes: { co: 'Tập làm cơ dày và chắc lên. Lớp mỡ ở trên thì giảm theo toàn thân, không giảm riêng một chỗ.', do: 'Chụp ảnh thay cho đo: cùng áo, cùng đèn.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: 'Mỗi người hai tay: thiết kế thí nghiệm đẹp nhất mà tạo hóa cho sẵn.', order: ['dau', 'do', 'co', 'kythuat', 'lich', 'bai', 'loi', 'thuatngu'], notes: { dau: 'Hai tay cùng ngủ, cùng ăn, cùng gen. Khác nhau đúng một thứ.', do: 'Chu vi là phép đo thô. Siêu âm và cộng hưởng từ mới tách được cơ.' } }
  ],
  close: { title: 'Lời kết: tập thứ đổi được', verb: 'tập', t: [
    '<p>Larry Scott không đổi được bờ vai hẹp. Anh đổi được đôi tay, và tên anh còn nằm trên một cái ghế ở mọi phòng tập. Lần tới thấy cái ghế ấy, bạn biết phải làm gì rồi.' + C('cuonghe', '▸ Ghế mang tên một người') + '</p>',
    '<p>Một bài trước, một bài sau, khuỷu đứng yên. Rồi đi ăn cơm.' + C('saudau', '▸ Tay qua đầu') + '</p>',
    '<p>Cái ghế nghiêng năm ấy sinh ra để chặn gian lận. Sáu mươi năm sau, siêu âm cho thấy nó làm dày phía khuỷu, còn ghế dốc làm dày phía vai. Trực giác của người thợ đi trước, máy đo theo sau và chỉnh lại cho chính xác.' + C('kassiano', '▸ Hai đầu của một bắp tay') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: tựa lưng vào tường, gáy, mông, khuỷu đều chạm tường. Cuốn hai chai nước 15 lần mà không để thứ gì rời tường.</p>',
    '<p>Đo vòng tay lúc gồng, sáng mai, trước khi ăn. Viết con số ấy ở trang đầu cuốn sổ. Bốn tuần nữa đo lại.</p>',
    '<p>Tự làm thí nghiệm kiểu Maeo trong tám tuần: tay trái duỗi qua đầu, tay phải duỗi sát thân, cùng số hiệp, cùng mức gắng. Đo trước và sau. Nhớ rằng bạn chỉ là một người.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Nghe “bực” một tiếng ở khuỷu hay vai, bắp tay co rúm lại hoặc bầm tím: có thể đứt gân. Đi khám ngay trong ngày.</li><li>Ở ghế Scott, đừng thả rơi tạ ở đoạn dưới cùng. Khóa bánh tạ, xuống chậm.</li><li>Tê ngón tay, yếu tay cầm kéo dài: ngưng tập, đi khám.</li><li>Tập quá nhiều ngay buổi đầu mà hôm sau tay sưng, đau dữ dội, nước tiểu sẫm màu: đi cấp cứu.</li></ul>',
  next: [['Cẳng tay và lực nắm', 'Phần tay lộ ra khi mặc áo dài tay.'], ['Tập tay với một sợi dây chun', 'Bốn bài, bỏ vừa túi áo.'], ['Mr. Olympia 1965', 'Đêm đầu tiên của một danh hiệu.']]
};
window.GUIDE.deep = {
  do: [['Cơ chế: vòng tay tăng ít, cơ tăng nhiều', '<div class="calc">Coi cánh tay là hình tròn: diện tích = chu vi² / (4π).<br>34 cm: 34² / 12,57 ≈ 92 cm².<br>36 cm: 36² / 12,57 ≈ 103 cm².<br>Chu vi tăng 6%, diện tích tăng 12%. Xương không đổi, nên phần cơ còn tăng nhiều hơn.</div><p>Phép tính gần đúng, giả sử lớp mỡ không đổi.</p>']],
  dau: [['Số liệu: hai kiểu duỗi tay sau', '<table class="mini"><tr><th>Phần cơ</th><th>Qua đầu</th><th>Sát thân</th></tr><tr><td>Cả tay sau</td><td>+19,9%</td><td>+13,9%</td></tr><tr><td>Đầu dài</td><td>+28,5%</td><td>+19,6%</td></tr></table><p>21 người lớn, 12 tuần, tuần hai buổi, 5 × 10. Đo thể tích bằng cộng hưởng từ. Maeo và cộng sự, 2022.</p>']],
  bai: [['Tranh luận: bài nhiều khớp đã đủ cho tay chưa?', '<p class="debate"><b>Đủ:</b> kéo xà và đẩy ngực đã gọi tay rồi, thêm nữa là phí. <b>Chưa đủ:</b> trong đẩy ngực, đầu dài tay sau làm rất ít; muốn cả cánh tay đều thì phải có bài riêng. Người chỉ cần khỏe thì theo ý đầu. Người muốn tay to thì vài hiệp riêng là món đầu tư rẻ.</p>']],
  kythuat: [['Lịch sử: cái ghế có trước tên của nó', '<p>Tiếng Anh gọi bài này là <b>preacher curl</b>, vì người tập trông như mục sư đứng sau bục giảng. Vince Gironda dùng nó ở phòng tập của ông tại Bắc Hollywood. Larry Scott thắng Olympia hai năm liền, 1965 và 1966, và cái ghế thành “ghế Scott”.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Danh hiệu mà Larry Scott mở hàng năm 1965 vẫn còn: <b>Mr. Olympia</b>, mỗi năm một lần, ở Las Vegas.</p>', '<p>Nước Mỹ những năm 1960, bãi biển California và các phòng tập nhỏ là nơi thể hình hiện đại lớn lên. Ở Việt Nam, đôi tay to là thứ người ta khoe đầu tiên, nên ghế Scott có mặt cả ở những phòng tập bình dân nhất.</p>', '<p>Tay được chấm ở thế <b>gồng hai tay trước</b> và <b>khoe tay sau nhìn ngang</b>. Ai thích so sức thay vì so dáng thì có <a href="vat-tay-cho-nguoi-moi.html">vật tay</a>, môn mà cổ tay và cẳng tay quan trọng hơn bắp tay.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
