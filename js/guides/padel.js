/* Nội dung bài "Padel cho người mới" – khung ở js/guide.js, minh họa ở stage-padel.js
   Viết 22/12/2026. Luật, sân theo Wikipedia; điểm sao và lịch 2027 theo FIP; Asiad 2026 theo Wikipedia; Vietnam Padel Open theo Việt Nam News. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'padel-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bức tường dựng lên để giữ bóng', t: [
    '<p>Acapulco, Mexico, cuối những năm 1960. Ông Enrique Corcuera muốn có sân bóng ở nhà mà đất hẹp quá. Bóng cứ bay sang bãi bên cạnh. Ông xây tường quanh sân cho đỡ phải đi nhặt.' + C('kinh', 'Bóng bật kính') + '</p>',
    '<p>Rồi ông nhận ra: bóng đập tường bật lại, vẫn đánh tiếp được. Cái hàng rào chống mất bóng thành luật chơi. Bạn bè gọi đùa trò ấy là “padel Corcuera”.' + C('kinh', 'Xem lại') + '</p>',
    '<p>Hơn nửa thế kỷ sau, liên đoàn quốc tế đếm được khoảng 25 triệu người chơi ở hơn 90 nước. Tháng 9/2026, padel lần đầu có huy chương ở Asiad. Tất cả bắt đầu từ một người lười đi nhặt bóng. Bài này nói về bức tường ấy, và về việc học cách <b>chờ</b>.' + C('thang', 'Khi nào tường hại bạn') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cú đánh thứ hai', t: [
    '<p>Trong tennis, bóng qua người là hết. Trong padel, bóng qua người mới bắt đầu có chuyện: nó đập kính rồi quay về.' + C('kinh', 'Xem') + '</p>',
    '<p>Người mới hay hoảng, lùi thật nhanh, vung vợt thật vội. Người quen thì quay lưng lại lưới, đi theo quả bóng như đi theo một người bạn, đợi nó chạm kính, rồi mới đánh.</p>',
    '<p>Có một khoảng chừng nửa giây, cả sân im lặng nhìn bóng rời tấm kính. Ai cũng tưởng điểm đã xong, trừ người đang đứng chờ. Môn này thưởng cho sự kiên nhẫn, và nó thưởng rất <b>lộ liễu</b>.</p>'
  ] },
  blocks: {
    san: { title: 'Sân: cái hộp kính 10 × 20 mét', t: [
      '<ul><li>Dài 20 mét, rộng 10 mét, nhỏ hơn một phần ba sân tennis đôi.</li><li>Hai đầu là kính cao 3 mét, thêm lưới thép tới 4 mét.</li><li>Lưới giữa sân cao 88 cm ở giữa, 92 cm ở hai bên.</li><li>Bốn người chơi, luôn đánh đôi.</li></ul>',
      '<p>Vợt không có dây. Nó là một tấm dày có đục lỗ, có dây đeo vào cổ tay và dây ấy là bắt buộc. Bóng giống bóng tennis mà hơi non hơn, nên nảy hiền.</p><p>Sân nhỏ nên ít phải chạy xa. Đổi lại, bạn phải đổi hướng liên tục.' + C('len', 'Hai người đứng đâu') + '</p>',
      '<p>Phần lưới thép hai bên là nơi bóng cư xử khó đoán nhất, vì mắt lưới bẻ góc nảy. Người chơi giỏi cố tình đánh vào mép giữa kính và lưới. Còn kính thì thật thà: vào góc nào, ra gần góc ấy.' + C('kinh', 'Góc bật') + '</p>'
    ] },
    luat: { title: 'Luật: đất trước, tường sau', t: [
      '<p>Chỉ cần nhớ một câu: sang sân bên kia, bóng phải chạm <b>đất trước</b>, rồi muốn chạm tường gì thì chạm.' + C('kinh', 'Đúng') + C('thang', 'Hỏng') + '</p><p>Bóng nảy lần thứ hai dưới đất là mất điểm.</p>',
      '<ul><li><b>Giao bóng</b>: thả bóng nảy một lần, đánh từ dưới, ngang thắt lưng trở xuống, chéo sân. Được hai lần.</li><li>Giao xong bóng nảy rồi chạm <b>lưới thép</b> là lỗi. Chạm kính thì được.</li><li>Đánh bóng vào kính <b>bên mình</b> để nó bật qua lưới: hợp lệ.</li><li>Người chạm lưới giữa là mất điểm.</li></ul>',
      '<p>Cú đập mạnh có thể nảy đất rồi bay vọt ra khỏi cái hộp cao 4 mét. Ở sân cho phép, đối thủ được <b>chạy ra cửa</b> và đánh bóng vào lại từ bên ngoài. Đó là hình ảnh đẹp nhất của padel, và là lý do sân thi đấu phải có khoảng trống quanh cửa.' + C('dap', 'Đập ra ngoài') + '</p>'
    ] },
    diem: { title: 'Tính điểm, và cái tên “điểm sao”', t: [
      '<p>Điểm giống tennis: 15, 30, 40, rồi hết ván. Sáu ván thắng một hiệp, cách hai. Thắng hai hiệp là thắng trận.</p><p>Chơi vui thì hòa 40 – 40 cứ đánh một điểm quyết định, gọi là <b>điểm vàng</b>.' + C('vang', 'Điểm vàng') + '</p>',
      '<p>Từ năm 2026, các giải nhà nghề dùng <b>điểm sao</b>: hòa 40 – 40 thì chơi lợi điểm như tennis, nhưng chỉ hai lần. Lần thứ ba về hòa thì đánh đúng một điểm, ai thắng lấy ván.' + C('sao', 'Điểm sao') + '</p>',
      '<p>Ba kiểu là ba triết lý. Lợi điểm kiểu cũ thưởng người bền, mà ván có thể dài vô tận. Điểm vàng gọn và kịch tính, mà một quả bóng chạm mép lưới có thể quyết định cả ván. Điểm sao ở giữa: cho bạn hai cơ hội sửa sai, rồi buộc phải chọn.' + C('cu', 'Kiểu cũ') + C('sao', 'Điểm sao') + '</p>'
    ] },
    vitri: { title: 'Vị trí: lưới là của ai', t: [
      '<p>Hai người trong một đội đi với nhau như bị buộc dây: <b>cùng lên, cùng lùi</b>.' + C('len', 'Cùng lên') + C('lui', 'Cùng lùi') + '</p><p>Một người trên, một người dưới là để lộ cả một đường chéo.' + C('lech', 'Lệch') + '</p>',
      '<p>Đội nào giữ được lưới thì đội ấy hay thắng điểm. Đội ở cuối sân có một việc: đánh <b>lốp</b> qua đầu, buộc đối thủ lùi, rồi lên thế chỗ.' + C('lop', 'Cú lốp') + '</p>',
      '<p>Vì thế padel không phải là cuộc thi đánh mạnh. Nó là trò giành một dải đất rộng hai mét sát lưới. Cú lốp tốt rơi sâu, gần kính, để bóng bật ra thấp. Lốp ngắn thì thành quà.' + C('lop', 'Xem lại') + C('dap', 'Quà đây') + '</p>'
    ] },
    cu: { title: 'Bốn cú học trước', t: [
      '<ol><li><b>Bóng sau kính</b>: quay người, đi theo, đợi, đánh nhẹ.</li><li><b>Lốp</b>: từ dưới lên, cao và sâu.</li><li><b>Chặn trên lưới</b> (vô lê): vợt ở trước ngực, đẩy, đừng vung.</li><li><b>Bandeja</b>: cú trên đầu đánh vừa phải, để giữ chỗ ở lưới.</li></ol>',
      '<p>Sai lầm lớn nhất với bóng sau kính là đứng quá gần kính. Hãy chừa một sải tay. Bóng rời kính sẽ đi về phía bạn, chứ bạn không phải với theo nó.' + C('kinh', 'Đếm: đất, kính, đánh') + '</p>',
      '<p>Đập mạnh hết sức thường có hại: bóng bật kính quay lại giữa sân, cho đối thủ một quả dễ. Chỉ đập khi đủ gần lưới để bóng nảy vọt khỏi sân. Còn lại, bandeja: xoáy cắt, rơi góc, và hai người vẫn đứng ở lưới.' + C('dap', 'Đập') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu: buổi đầu tiên', t: [
      '<ul><li>Rủ đủ bốn người. Ai cũng mới càng vui.</li><li>Thuê vợt tại sân, đừng mua vội.</li><li>Giày đế tennis hoặc cầu lông, đừng đi giày chạy.</li><li>20 phút đầu chỉ đánh qua lại nhẹ nhàng, chưa tính điểm.</li></ul>',
      '<p>Sau đó tập đúng một thứ: một người lốp cho bóng rơi sát kính, người kia để bóng bật ra rồi mới đánh. Mười lần được sáu là bạn đã chơi được padel.' + C('kinh', 'Bài tập') + '</p>',
      '<p>Vợt cho người mới nên tròn đầu, nhẹ, mặt mềm: điểm ngọt nằm giữa và rộng. Vợt đầu kim cương dồn nặng lên trên, đập khỏe mà trật là đau khuỷu. Khi thấy khuỷu ngoài nhức sau buổi chơi, nghỉ một tuần và nắm cán <b>lỏng</b> hơn, trước khi nghĩ tới cây vợt mới.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lốp</b>: đánh bóng cao qua đầu đối thủ.</li><li><b>Vô lê</b>: đánh khi bóng chưa chạm đất.</li><li><b>Bóng sau kính</b>: để bóng chạm kính rồi mới đánh.</li></ul>',
      '<ul><li><b>Bandeja</b>: cú trên đầu đánh vừa, tiếng Tây Ban Nha nghĩa là cái khay.</li><li><b>Điểm vàng</b>: một điểm quyết định khi hòa 40.</li><li><b>Điểm sao</b>: một điểm quyết định sau hai lần lợi điểm.' + C('sao', 'Xem') + '</li></ul>',
      '<ul><li><b>Víbora</b>: “con rắn”, cú trên đầu xoáy cắt mạnh hơn bandeja.</li><li><b>Por tres</b>: đập cho bóng bay ra qua vách bên cao 3 mét.</li><li><b>FIP</b>: liên đoàn quốc tế. <b>Premier Padel</b>: hệ thống giải nhà nghề.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lần đầu cầm vợt', icon: '🎾', intro: 'Tôi đánh hụt, quay lại thì bóng tự về. Môn gì mà tử tế thế.', order: ['luat', 'san', 'cu', 'vitri', 'diem', 'batdau', 'thuatngu'],
      notes: { luat: 'Đất trước, tường sau. Cả buổi đầu chỉ cần câu này.', cu: 'Chờ thêm nửa giây so với bản năng. Luôn là thêm, chưa bao giờ là bớt.' } },
    { id: 'pickleball', name: 'Người đang chơi pickleball', icon: '🥒', intro: 'Tôi đã quen đánh đôi và sân nhỏ. Vậy bức tường này để làm gì?', order: ['san', 'luat', 'vitri', 'cu', 'diem', 'batdau', 'thuatngu'],
      notes: { san: 'Không có vùng cấm vô lê. Bạn được đứng sát lưới.', vitri: 'Tư duy giành lưới y hệt pickleball. Chỉ khác là đối thủ có thêm cú lốp và bức tường để sống sót.' } },
    { id: 'tennis', name: 'Người quen tennis', icon: '🎯', intro: 'Tôi đập một quả thật đẹp. Nó quay về và tôi thua điểm.', order: ['cu', 'vitri', 'luat', 'san', 'diem', 'batdau', 'thuatngu'],
      notes: { cu: 'Rút ngắn cú vung còn một nửa. Vợt không dây không cần đà dài.', vitri: 'Quên cuối sân đi. Ở đó bạn chỉ đang chờ để được lên lưới.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '📺', intro: 'Một điểm mà bóng qua lưới ba chục lần. Tôi quên cả ăn.', order: ['vitri', 'diem', 'luat', 'cu', 'san', 'batdau', 'thuatngu'],
      notes: { vitri: 'Đừng nhìn bóng. Nhìn xem đội nào đang đứng ở lưới, và họ mất lưới lúc nào.', diem: 'Khi trọng tài hô điểm sao, đội đỡ giao được chọn bên nhận.' } },
    { id: 'nhom-ban', name: 'Nhóm bạn bốn người', icon: '👫', intro: 'Hai người giỏi, hai người mới. Có chơi chung được không?', order: ['batdau', 'diem', 'san', 'luat', 'vitri', 'cu', 'thuatngu'],
      notes: { batdau: 'Được. Chia mỗi đội một người giỏi, và cấm đập mạnh vào người mới.', diem: 'Chơi điểm vàng cho nhanh, đổi đội sau mỗi bốn ván.' } }
  ],
  close: { title: 'Lời kết: trở lại Acapulco', verb: 'chơi', t: [
    '<p>Ông Corcuera xây tường để bóng khỏi đi mất. Rồi chính bức tường trả bóng lại cho ông.' + C('kinh', '▸ Đất, kính, đánh') + '</p>',
    '<p>Tháng 10/2026, ở Nagoya, hai cặp đầu tiên trong lịch sử nhận vàng padel châu Á: nữ Nhật Bản, nam Qatar. Trận nào cũng có những quả bóng tưởng đã chết sống lại từ tấm kính.</p>',
    '<p>Có những thứ mình dựng lên để chặn, về sau lại thành chỗ để bật. Lần tới bóng bay qua đầu, bạn đừng chạy theo. Quay người, đi cùng nó một đoạn, và đợi.' + C('lop', '▸ Đợi một cú lốp') + '</p>'
  ], challenge: [
    '<p>Xem “Bóng bật kính” ở tốc độ Chậm. Đếm thành tiếng ba nhịp: đất, kính, đánh. Đánh sau nhịp thứ ba.</p>',
    '<p>Bấm bốn pha bóng. Trước mỗi pha, đoán xem điểm thuộc về bên nào. Bạn đúng mấy?</p>',
    '<p>Ngoài đời: đứng cách một bức tường ba mét, ném bóng cho nó nảy đất rồi đập tường, và bắt bằng một tay. Được mười lần liền là mắt bạn đã quen.</p>'
  ] },
  warn: '<p><b>Giữ mình trong cái hộp kính</b></p><ul><li>Luôn đeo dây vợt vào cổ tay. Vợt tuột tay trong sân hẹp là chuyện nguy hiểm.</li><li>Đừng lùi mà không nhìn: kính cứng, trụ thép còn cứng hơn. Quay người rồi hãy chạy.</li><li>Gọi “của tôi” với bóng giữa hai người. Va nhau và trúng vợt bạn cùng đội là tai nạn hay gặp.</li><li>Bóng nhỏ vừa hốc mắt. Người đứng lưới nên đeo kính bảo vệ.</li></ul>',
  next: [
    ['Bandeja từng bước', 'Cái khay, cổ tay và chỗ đặt chân.'],
    ['Lưới thép hai bên', 'Đoán hướng một quả bóng không chịu nói thật.'],
    ['Padel hay pickleball', 'Chọn môn nào khi chỉ có hai buổi mỗi tuần.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: cái hộp', '<table class="mini"><tr><td>Sân</td><td>20 × 10 m</td></tr><tr><td>Kính cuối sân</td><td>3 m, thêm 1 m lưới thép</td></tr><tr><td>Lưới giữa</td><td>88 cm ở giữa, 92 cm hai bên</td></tr><tr><td>Vạch giao bóng</td><td>cách lưới 6,95 m</td></tr></table>'],
    ['Cơ chế: vì sao đợi lại dễ hơn', '<div class="calc">bóng tới nhanh → nảy đất, mất một phần tốc độ → chạm kính, mất thêm một phần<br>quả bóng bật ra chậm hơn hẳn quả bóng bay tới</div><p>Đánh trước kính là đánh quả bóng nhanh nhất. Đánh sau kính là đánh quả bóng đã nguội. Trong hình, chúng tôi giả định bóng giữ 74% tốc độ dọc khi nảy đất và 70% tốc độ ngang khi rời kính.</p>']
  ],
  diem: [
    ['Tranh luận: điểm vàng có công bằng không', '<p class="debate"><b>Phía thích:</b> trận gọn, truyền hình dễ xếp giờ, ván nào cũng có đỉnh. <b>Phía chê:</b> chơi hay cả ván rồi thua vì một quả chạm mép lưới. Điểm sao năm 2026 là lời giảng hòa. Bạn thử cả ba kiểu với nhóm mình rồi hãy chọn phe.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Tây Ban Nha</b> và <b>Argentina</b>. Đang lên rất nhanh ở Ý, Pháp, Thụy Điển và vùng Vịnh.</p>',
    '<p>Ở Việt Nam, padel còn non trẻ. Tháng 5/2026, giải Vietnam Padel Open đầu tiên ở TP.HCM có hơn 100 người dự, trong đó Lê Vũ Hoài An thắng nội dung đôi nam nữ bán chuyên cùng một tay vợt Hà Lan. Tại Asiad 2026 có 13 đoàn dự padel, chưa có Việt Nam.</p>',
    '<p>Người Tây Ban Nha có padel từ năm 1974, khi hoàng thân Alfonso de Hohenlohe dựng hai sân ở Marbella sau một lần chơi nhà Corcuera. Vì sao pickleball vào Việt Nam trước? Một sân pickleball chỉ cần kẻ vạch và căng lưới. Một sân padel cần kính, khung thép và nền móng. Hệ thống Premier Padel 2027 có 25 giải ở 16 nước; trang chủ mới công bố tháng cho phần lớn các giải.</p>'
  ],
  events: [
    ['Qatar Major', 'tháng 4/2027', 'Doha, Qatar', 'Red Bull TV và kênh của Premier Padel; xem lại quyền phát theo năm'],
    ['Italy Major', 'giữa năm 2027', 'Rome, Ý', 'như trên'],
    ['Premier Padel Finals', '6 – 12/12/2027', 'Barcelona, Tây Ban Nha', '16 nam và 16 nữ đứng đầu mùa giải'],
    ['Các giải của Liên đoàn Quần vợt Việt Nam', 'lịch 2027 chưa công bố', 'TP.HCM, Hà Nội', 'tới sân xem, gần tới mức nghe được tiếng thở']
  ]
};
})();
