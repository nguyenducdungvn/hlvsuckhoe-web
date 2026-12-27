/* Nội dung bài "Tường leo nhân tạo" – khung ở js/guide.js, minh họa ở stage-tuong-leo.js
   Viết 28/12/2026. Lịch sử theo Wikipedia, UKClimbing, Climbing, sách 40 năm của Entre-Prises; số đo tường nhà theo REI. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
function L(u, t) { return '<a href="' + u + '-cho-nguoi-moi.html">' + t + '</a>'; }
window.GUIDE = {
  slug: 'tuong-leo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Hiểu bức tường', 'Tự dựng'],
  open: { title: 'Mở đầu: cái hành lang ở Leeds', t: [
    '<p>Năm 1964, Đại học Leeds nước Anh. Một thầy dạy thể dục tên <b>Don Robinson</b> nhìn bức tường gạch trong hành lang, rồi lấy đá trát vào đó.' + C('leeds1964', 'Xem') + '</p>',
    '<p>Ông gọi nó là <b>cái máy dạy leo</b>. Sinh viên tan học ghé vào, đi ngang vài mét, ngã, đi lại. Bốn năm sau có cậu John Syrett tới tập judo, bị thầy rủ thử một lần. Cậu bỏ luôn judo.</p>',
    '<p>Tới năm 1970, cậu đã tập chừng một nghìn giờ trên vài mét tường gạch ấy. Rồi cậu ra vách đá thật và leo một đường mà nhiều người lớn tuổi hơn không dám. Lần đầu người ta thấy rõ: có thể giỏi leo núi mà phần lớn thời gian <b>không ở trên núi</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ngọn núi viết lại được', t: [
    '<p>Núi thật đứng yên hàng triệu năm. Ngọn núi trong nhà thì tháng này một kiểu, tháng sau kiểu khác.' + C('thaoduoc', 'Xem') + '</p>',
    '<p>Mỗi màu mấu là một bài. Người mới leo bài dễ nằm ngay cạnh người giỏi leo bài khó, chung một tấm tường, chung một cái đệm. Ít môn nào xếp được hai người như thế đứng cạnh nhau.</p>',
    '<p>Rồi một buổi tối, bài bạn thích bị tháo xuống. Mấu đem rửa, tường trơ ra toàn lỗ. Hơi tiếc. Sáng hôm sau có bài mới. Người chơi lâu bảo đó là phần dạy họ nhiều nhất: đừng giữ, cứ leo tiếp.</p>'
  ] },
  blocks: {
    lichsu: { title: 'Lịch sử: ai xây trước?', t: [
      '<ul><li><b>1937</b>: vua Leopold III của Bỉ cho xây một bức tường leo gần cung điện.</li><li><b>1964</b>: hành lang Leeds.' + C('leeds1964', 'Xem') + '</li><li><b>Giữa thập niên 1980</b>: mấu nhựa tháo được, ở Pháp.</li><li><b>1987</b>: phòng leo bán vé đầu tiên.' + C('dongthoigian', 'Xem') + '</li></ul>',
      '<p>Người nghĩ ra mấu tháo được là <b>François Savigny</b>, kỹ sư trẻ hay leo đá ở rừng Fontainebleau. Anh thử gỗ, đá, đất nung, rồi chọn nhựa trộn bột silic. Những mấu đầu hình lục giác. Năm 1984, chúng có trong danh mục của một cửa hàng đồ núi lớn ở Pháp.</p>',
      '<p>Tháng 5/1987, phòng Terres Neuves mở ở Brussels. Mùa thu năm ấy, một phòng khác mở ở Seattle, nghe nói dựng hết chừng 14.000 đô la. Nơi nào cũng có người bảo mình trước. Riêng Mỹ còn có Schurman Rock ở Seattle từ năm 1939. Cứ hiểu là nhiều người cùng ngứa tay một lúc.</p>'
    ] },
    caumay: { title: 'Bên trong bức tường', t: [
      '<p>Lột lớp sơn ra thì rất đơn giản: <b>khung</b>, <b>ván ép</b>, và rất nhiều <b>lỗ</b>. Sau mỗi lỗ có một đai ốc chữ T.' + C('matcat', 'Xem mặt cắt') + '</p>',
      '<p>Mấu có một lỗ ở giữa. Bu lông xuyên qua mấu, ăn vào đai ốc sau ván. Muốn đổi thì vặn ra. Mấu nhỏ và khối lớn thường bắt thêm vít để khỏi xoay.</p>',
      '<p>Mặt ván hay phủ sơn trộn cát để đế giày bám được cả vào chỗ không có mấu. Dân leo gọi vậy là <b>đạp tường</b>. Tường của phòng lớn có khi là khung thép, tấm ghép nhiều mặt phẳng cho giống vách thật.</p>'
    ] },
    kieu: { title: 'Bốn kiểu tường bạn sẽ gặp', t: [
      '<ul><li><b>Boulder</b>: thấp, không dây, có đệm.</li><li><b>Dây trên</b>: cao, dây đã mắc sẵn trên đỉnh.</li><li><b>Leo dẫn</b>: tự móc dây lên dần.</li><li><b>Tốc độ</b>: 15 mét, đường giống nhau khắp thế giới.</li></ul>',
      '<p>Lần đầu nên thử boulder hoặc dây trên. Có phòng gắn <b>máy hãm tự động</b>: đeo đai, móc dây, leo một mình, buông tay thì máy thả từ từ. Nhớ móc dây trước khi leo. Quên bước ấy là tai nạn nặng.</p>',
      '<p>Còn có <b>spray wall</b>, bức tường ngả dày đặc mấu đủ loại, tự nghĩ bài mà leo. Và tường chuẩn kiểu bảng điện, bật đèn ở mấu nào thì bám mấu ấy, để người ở hai nước leo cùng một bài. Môn leo ba nội dung thi đấu thì đã có ' + L('leo-nui', 'bài riêng') + '.</p>'
    ] },
    dat: { title: 'Người đặt đường', t: [
      '<p>Mỗi phòng có người chuyên nghĩ bài. Tiếng Anh gọi là <b>route setter</b>. Họ vặn mấu lên, leo thử, vặn lại.' + C('thaoduoc', 'Xem đổi đường') + '</p>',
      '<p>Mỗi bài một màu. Mác ở mấu bắt đầu ghi độ khó. Độ khó là ý kiến của người đặt và vài người leo thử đầu tiên, nên bài “dễ” mà bạn không lên được thì cũng chưa nói gì về bạn cả.</p>',
      '<p>Bài hay buộc bạn đổi cách nghĩ ở đúng một chỗ. Họ giấu cách giải vào chân, vào hông, vào một mấu trông vô dụng. Nếu thấy một mấu thừa, thử nhìn lại: ít khi ai mất công vặn một cái mấu thừa.</p>'
    ] },
    goc: { title: 'Độ ngả nói gì', t: [
      '<p>Tường <b>thoải</b> thử lòng tin vào bàn chân. Tường <b>đứng</b> thử cái hông. Tường <b>ngả</b> thử bụng và ngón tay.' + C('dogoc', 'Xem') + '</p>',
      '<p>Người mới hay tránh tường ngả vì thấy sợ. Nhưng tường ngả nhẹ với mấu thật to lại dễ chịu: rơi thì rơi thẳng ra đệm, không quệt vào mấu nào.</p>',
      '<p>Tường càng ngả, chỗ rơi càng xa chân tường. Bốn mét tường ngả 30 độ thì mấu trên cùng nhô ra hai mét. Vì vậy đừng để chai nước, túi xách, em bé ở chỗ tưởng là xa.</p>'
    ] },
    nha: { title: 'Dựng một bức tường nhỏ ở nhà', t: [
      '<p>Cho trẻ con: cao ngang tầm với, mấu to, đệm dày, tường đứng. Ván ép dày <b>từ 19 mm</b>, mỏng hơn là yếu.' + C('matcat', 'Xem') + '</p>',
      '<p>Theo hướng dẫn của REI: góc ngả từ 20 tới 45 độ cho nhiều động tác nhất, mỗi tấm ván 1,2 × 2,4 mét khoan 100 tới 250 lỗ, người mới bắt đầu bằng 15 tới 20 mấu một tấm. Khoan nhiều lỗ trước, mua mấu dần sau.</p>',
      '<p>Phần khó nhất nằm ở chỗ không ai chụp ảnh: <b>cái khung và chỗ neo</b>. Người rơi, người phóng tạo lực gấp mấy lần cân nặng. Nhà ống tường gạch đơn, trần thạch cao thì không phải chỗ để treo. Hỏi thợ kết cấu một buổi rẻ hơn sửa nhà.</p>'
    ] },
    batdau: { title: 'Tới phòng leo lần đầu', t: [
      '<p>Gọi trước, hỏi ba câu: vé lẻ bao nhiêu, thuê giày bao nhiêu, có người hướng dẫn cho người mới không. Mặc đồ co giãn, cắt móng tay.</p>',
      '<p>Hà Nội có VietClimb, Arch Rock; TP.HCM có Push Climbing, Skywalk, The Challenge và nhiều nơi khác. Bài tổng hợp của Decathlon hồi cuối 2023 ghi vé người lớn phần lớn trong khoảng <b>80.000 tới 250.000 đồng</b>. Giá và địa chỉ có thể đã đổi, hãy hỏi lại.</p>',
      '<p>Đọc tiếp hai bài đi cùng: ' + L('mau-leo', 'bảy dạng mấu và cách bám') + ', rồi ' + L('boulder', 'buổi leo đầu tiên') + '. Bài trước nói về bàn tay. Bài sau nói về bàn chân, và về cách rơi.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Mấu</b> (hold): cục để bám.</li><li><b>Đai ốc chữ T</b> (T-nut): nằm sau ván.' + C('matcat', 'Xem') + '</li></ul>',
      '<ul><li><b>Set</b>: đặt đường mới.</li><li><b>Volume</b>: khối lớn gắn lên tường.</li><li><b>Kicker</b>: đoạn chân tường đứng thẳng, trước khi tường ngả ra.</li></ul>',
      '<ul><li><b>Spray wall</b>: tường dày mấu, tự nghĩ bài.</li><li><b>Auto belay</b>: máy hãm dây tự động.</li><li><b>Topo</b>: hình vẽ đường leo.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lần đầu tới', icon: '🙋', intro: 'Tôi tưởng phải có dây. Rồi thấy một cô chừng sáu mươi leo không dây, xuống, uống nước, leo tiếp.', order: ['kieu', 'batdau', 'goc', 'dat', 'caumay', 'lichsu', 'nha', 'thuatngu'],
      notes: { kieu: 'Tôi chọn bức tường thấp nhất. Nó vẫn cao hơn tôi nghĩ.', dat: 'Bài màu vàng, mức dễ nhất. Tôi ngã ở mấu thứ ba, rất tự hào.' } },
    { id: 'phu-huynh', name: 'Phụ huynh có con hay trèo', icon: '👧', intro: 'Tủ bếp nhà tôi có dấu chân ở ngăn thứ tư. Tôi quyết định cho nó một bức tường.', order: ['nha', 'goc', 'batdau', 'kieu', 'caumay', 'dat', 'lichsu', 'thuatngu'],
      notes: { nha: 'Tôi định tự khoan. Vợ tôi định gọi thợ. Vợ tôi đúng.', goc: 'Đứng nhìn chỗ rơi trước, rồi mới nhìn chỗ leo.' } },
    { id: 'tho-moc', name: 'Thợ mộc', icon: '🪚', intro: 'Ván, vít, đai ốc. Cuối cùng cũng có một môn thể thao tôi hiểu ngay.', order: ['caumay', 'nha', 'goc', 'kieu', 'dat', 'lichsu', 'batdau', 'thuatngu'],
      notes: { caumay: 'Đai ốc chữ T bấu ngược từ sau ra. Người leo càng kéo, nó càng ăn vào ván. Khéo.', nha: 'Khoan từ mặt trước ra sau thì mép lỗ đẹp ở phía người ta nhìn.' } },
    { id: 'giao-vien', name: 'Thầy cô thể dục', icon: '🏫', intro: 'Trường tôi cũng có một hành lang trống. Tôi đọc tới Leeds và nhìn nó khác đi.', order: ['lichsu', 'kieu', 'goc', 'caumay', 'nha', 'dat', 'batdau', 'thuatngu'],
      notes: { lichsu: 'Đi ngang sát đất, không ai lên cao. Ý tưởng hợp với trường học nhất lại là ý tưởng cũ nhất.', nha: 'Có tường rồi vẫn cần người trông và nội quy. Tường không tự dạy phần đó.' } },
    { id: 'ke-chuyen', name: 'Người mê chuyện cũ', icon: '📜', intro: 'Vua, thầy giáo, kỹ sư. Ba người chưa từng gặp nhau cùng xây một thứ.', order: ['lichsu', 'dat', 'caumay', 'kieu', 'goc', 'batdau', 'nha', 'thuatngu'],
      notes: { lichsu: 'Đá trát chết vào tường, nên ông thầy phải đặt đúng ngay lần đầu. Tôi thích áp lực kiểu ấy.', dat: 'Bài leo nào cũng bị tháo xuống. Nghề này không có tác phẩm để đời.' } }
  ],
  close: { title: 'Lời kết: ba hòn đá bước', verb: 'dựng', t: [
    '<p>Ở cuối bức tường Leeds có ba hòn đá để bước, nhô ra vừa đủ. Một người từng tập ở đó viết: nhô thêm chút nữa thì quá dễ, thụt vào chút nữa thì gần như không làm nổi.' + C('leeds1964', '▸ Xem lại') + '</p>',
    '<p>Sau này Robinson dựng thêm hơn bốn trăm bức tường. Nhưng bài học nằm ở ba hòn đá đầu tiên: <b>khó vừa đủ</b>.</p>',
    '<p>Người dạy giỏi nào cũng làm việc ấy cả đời, với hòn đá, với câu hỏi, với đứa con. Đặt gần quá thì nó chẳng lớn thêm. Đặt xa quá thì nó bỏ về. Đặt vừa tầm với, rồi lùi ra, và nhìn.</p>'
  ], challenge: [
    '<p>Xem cảnh đổi đường. Có mấu nào giữ nguyên chỗ không? Đường thứ hai soi gương đường thứ nhất ở đâu?</p>',
    '<p>Tường dài 3 mét, ngả 30 độ. Mấu trên cùng nhô ra bao nhiêu? (3 × 0,5.)</p>',
    '<p>Nhìn bức tường trống gần bạn nhất. Nếu chỉ được đặt năm hòn đá cho một đứa trẻ sáu tuổi, bạn đặt ở đâu?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Tường có dây: phải học cách buộc và giữ dây với người có chuyên môn. Trang này không thay được buổi học ấy.</li><li>Tường nhà: thợ kết cấu xem khung và chỗ neo; kiểm tra, vặn lại mấu thường xuyên; mấu nứt thì bỏ.</li><li>Bên dưới không để đồ, không cho ai ngồi. Đệm phải phủ hết chỗ có thể rơi.</li><li>Trẻ nhỏ leo khi có người lớn đứng cạnh.</li></ul>',
  next: [
    ['Phòng leo theo từng thành phố', 'Giá, loại tường, có lớp cho trẻ không.'],
    ['Tường leo cho trường học', 'Kiểu đi ngang sát đất, chi phí và nội quy.'],
    ['Nghề đặt đường', 'Một ngày của người vặn mấu.']
  ]
};
window.GUIDE.deep = {
  goc: [['Phép tính: đệm phải ra tới đâu', '<div class="calc">chỗ rơi = chiều dài tường × sin(góc ngả)<br>4 m, 20° → 1,4 m<br>4 m, 30° → 2,0 m<br>4 m, 45° → 2,8 m</div><p>Đó mới là điểm nằm thẳng dưới mấu cao nhất. Đang đu mà tuột thì văng xa hơn, nên đệm luôn phải ra thêm.</p>']],
  nha: [['Bảng: các con số của REI, đổi ra mét', '<table class="mini"><tr><td>Ván ép</td><td>từ 19 mm</td></tr><tr><td>Một tấm</td><td>1,2 × 2,4 m</td></tr><tr><td>Lỗ mỗi tấm</td><td>100 – 250</td></tr><tr><td>Mấu lúc đầu</td><td>15 – 20 mỗi tấm</td></tr><tr><td>Khoảng cách thanh khung</td><td>chừng 40 cm</td></tr><tr><td>Bu lông thò sau mấu</td><td>từ 19 mm</td></tr></table>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Một bài trên tạp chí Climbing ghi: Mỹ hơn 600 phòng, Nhật Bản hơn 500, Đức hơn 280. Số ấy đã vài năm, nay hẳn nhiều hơn.</p>',
    '<p>Xem lần đầu, thử để ý <b>bức tường</b> thay vì người leo: chỗ nào người đặt đường muốn khán giả ồ lên?</p>',
    '<p>Trước mỗi vòng boulder, vận động viên được đứng xem đường trước. Họ múa tay trong không khí. Đó là lúc hay nhất để đoán bài cùng họ.</p>'
  ],
  events: [
    ['World Climbing Series', 'tháng 4 tới tháng 9/2027', 'nhiều chặng trên thế giới', 'kênh YouTube của World Climbing'],
    ['Vô địch thế giới', '13–21/8/2027', 'Brno, Cộng hòa Séc', 'kênh YouTube của World Climbing'],
    ['Phòng leo gần nhà', 'ngày thay đường mới', 'hỏi lịch ở quầy', 'tới sớm một tiếng, xem họ vặn mấu']
  ]
};
})();
