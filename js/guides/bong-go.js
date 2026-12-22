/* Nội dung bài "Bóng gỗ (woodball) cho người mới" – khung ở js/guide.js, minh họa ở stage-bong-go.js
   Viết 22/12/2026. Nguồn gốc theo Taipei Times; luật theo tài liệu của Đại học Trung văn Hồng Kông; Việt Nam 2012 theo TTXVN và Dân trí; Đà Nẵng 2016 theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-go-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: quả cầu ở đầu tay vịn', t: [
    '<p>Đài Loan, 1990. Ông Weng Ming-hui muốn chơi golf mà không tốn tiền như golf. Ông nhìn <b>quả cầu gỗ ở đầu tay vịn cầu thang</b>. Rồi ông nhìn một chai bia.' + C('taycauthang', 'Xem') + '</p>',
    '<p>Quả cầu thành bóng. Cái chai nằm ngang, gắn thêm cán, thành cây vồ. Ông mất hai năm để chỉnh cỡ. Hồi bé tôi cũng tháo thử quả cầu ở cầu thang. Tôi chỉ được một trận mắng.</p>',
    '<p>Tháng 9/2012, đội Việt Nam sang Malaysia dự cúp thế giới với <b>chín người</b>, trong khi giải có hơn 200 vận động viên từ 14 nước. Họ mang về huy chương vàng đồng đội nam, lần đầu tiên. Ở nhà ít ai biết môn ấy là môn gì. Bài này để sửa chuyện đó.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng lách cách', t: [
    '<p>Gỗ gõ vào gỗ, rồi một lúc sau là tiếng chiếc ly lật: <b>lách cách</b>. Môn này nghe hay hơn nhìn.' + C('nhecong', 'Xem') + '</p>',
    '<p>Bóng không bay. Nó lăn, qua từng cọng cỏ, từng chỗ trũng mà mắt bạn không thấy. Mặt đất viết lại cú đánh của bạn.</p>',
    '<p>Ông bà, cha mẹ và một đứa bé mười tuổi chơi chung một lượt, không ai phải nhường. Đứa bé thường thắng. Nó gần mặt đất hơn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Đánh bóng từ vạch xuất phát.</li><li>Đi theo, đánh tiếp.</li><li>Bóng qua <b>cổng</b>, chiếc ly lật lên: xong đường.</li></ol><p>Ai ít gậy hơn thì thắng.' + C('motduong', 'Xem một đường') + '</p>',
      '<p>Một sân có <b>12 đường</b>, dài 30 tới 130 mét, rộng 3 tới 10 mét. Bóng lăn ra ngoài vạch: <b>cộng một gậy</b>, đặt lại ở chỗ bóng ra.' + C('rabien', 'Xem') + '</p>',
      '<p>Hai cách thi: <b>đấu gậy</b>, cộng hết số gậy của cả sân; và <b>đấu đường</b>, thắng từng đường một, ai thắng nhiều đường hơn thì thắng. Hỏng một đường ở cách thứ hai thì chỉ mất một đường. Người hay nóng nên chọn cách ấy.</p>'
    ] },
    dungcu: { title: 'Ba món, đều bằng gỗ', t: [
      '<ul><li><b>Bóng</b>: 9,5 phân, 350 gam.</li><li><b>Vồ</b>: dài chừng 90 phân, đầu hình cái chai.</li><li><b>Cổng</b>: hai cái chai gỗ, giữa treo một chiếc ly.</li></ul>',
      '<p>Mặt đánh là <b>đáy chai</b>, bọc cao su. Đánh bằng cổ chai thì vui, nhưng không ai dạy.</p>',
      '<p>Bóng nặng gấp bảy, tám lần bóng golf mà không bay, nên vồ phải đi <b>xuyên qua</b> bóng, đừng dừng lại ở bóng. Cỏ cao thì bóng lăn ngắn hẳn: sáng sớm, cỏ còn sương, đánh mạnh hơn.</p>'
    ] },
    vung: { title: 'Cú vung', t: [
      '<p>Đứng rộng bằng vai, hai tay cầm vồ, đưa ra sau rồi thả xuống như <b>quả lắc</b>.' + C('vungvo', 'Xem') + '</p>',
      '<p>Vai đưa, cổ tay để yên. Mắt nhìn chỗ quả bóng <b>đã nằm</b>, kể cả khi nó không còn ở đó.</p>',
      '<p>Lệch hướng hầu hết do mặt vồ, không do tay yếu. Đặt vồ sau bóng, chỉnh cho đáy chai vuông góc với hướng đi, rồi mới bước chân vào. Làm đúng thứ tự ấy mỗi lần, kể cả khi bạn bè giục.</p>'
    ] },
    duongdi: { title: 'Nghĩ đường đi', t: [
      '<p>Đừng cố một cú tới nơi. Đặt bóng ở chỗ <b>cú sau dễ đánh</b>.' + C('khucquanh', 'Xem') + '</p>',
      '<p>Đường cong: dừng đúng khuỷu. Cắt góc là ra biên. Mặt đất nghiêng: nhắm lên phía cao, để dốc đưa bóng về.</p>',
      '<p>Mạnh thêm hai mươi phần trăm thì lệch cũng xa thêm chừng ấy. Đường rộng 5 mét, bóng lăn 40 mét: chỉ được lệch 2,5 mét mỗi bên, tức chừng <b>ba độ rưỡi</b>. Lăn 20 mét thì được bảy độ. Hai cú ngắn thường rẻ hơn một cú dài.</p>'
    ] },
    cong: { title: 'Qua cổng', t: [
      '<p>Vồ đưa ngắn, bóng lăn chậm, chiếc ly lật.' + C('nhecong', 'Xem') + '</p>',
      '<p>Trúng chai thì bóng dội ra.' + C('dungchai', 'Xem') + ' Đứng chính diện, cổng rộng nhất. Đứng chéo, nó khép lại.</p>',
      '<p>Tập ở nhà: hai chai nước, cách nhau hơn quả bóng một chút, lăn từ hai mét. Được tám trên mười thì lùi ra ba mét. Người chơi giỏi không đánh xa hơn bạn nhiều. Họ chỉ không bao giờ đánh hai cú trước cổng.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Bãi cỏ phẳng, công viên, bãi biển đều được.</li><li>Giày thấp, mũ, nước.</li><li>Một bộ gồm bóng, vồ và cổng dùng chung cho cả nhóm.</li></ul>',
      '<p>Chưa có bộ đồ: tìm câu lạc bộ, trường thể thao hoặc sở thể thao tỉnh. Các đội trong nước vẫn tập và có giải vô địch hằng năm, thường ít được báo nhắc tới.</p>',
      '<p>Tự bày sáu đường quanh công viên bằng dây và cọc, mỗi đường dài một kiểu. Cho người lớn tuổi đánh trước. Một vòng mười hai đường là vài cây số đi bộ mà không ai để ý.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Vồ</b> (mallet): cây gậy đánh.</li><li><b>Cổng</b> (gate): hai chai và chiếc ly.</li><li><b>Đường bóng</b> (fairway): từ vạch xuất phát tới cổng.</li></ul>',
      '<ul><li><b>OB</b>: ra ngoài biên.' + C('rabien', 'Xem') + '</li><li><b>Đấu gậy</b> (stroke): cộng tổng số gậy.</li><li><b>Đấu đường</b> (fairway): thắng từng đường.</li></ul>',
      '<ul><li><b>Bóng gỗ bãi biển</b>: luật gần giống, đánh trên cát.</li><li><b>IWbF</b>: liên đoàn bóng gỗ quốc tế.</li><li><b>Đường thẳng, đường cong</b>: hai kiểu đường; sân nào cũng có cả hai.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi đánh cú đầu vào gốc cây. Gỗ gặp gỗ. Nghe rất hay.', order: ['luat', 'dungcu', 'vung', 'cong', 'duongdi', 'batdau', 'thuatngu'],
      notes: { vung: 'Tôi ngẩng lên xem bóng đi đâu. Nó đi đúng chỗ tôi không muốn.', cong: 'Bốn cú tới cổng, năm cú trước cổng. Tôi kể thật.' } },
    { id: 'ong-ba', name: 'Ông bà', icon: '🧓', intro: 'Không phải chạy, không ai đập bóng vào mặt mình. Tôi chơi được.', order: ['batdau', 'luat', 'vung', 'cong', 'dungcu', 'duongdi', 'thuatngu'],
      notes: { batdau: 'Sáu đường thôi. Còn sức thì đi thêm, đừng cố cho đủ mười hai.', vung: 'Lưng tôi yếu nên vồ đưa ngắn. Bóng vẫn tới.' } },
    { id: 'dan-golf', name: 'Người chơi golf', icon: '⛳', intro: 'Tôi quen cho bóng bay qua mọi thứ. Ở đây tôi phải làm quen lại với mặt đất.', order: ['duongdi', 'vung', 'cong', 'luat', 'dungcu', 'batdau', 'thuatngu'],
      notes: { duongdi: 'Mười hai đường mà toàn cú gạt. Tôi từng nghĩ mình gạt giỏi.', vung: 'Bớt xoay hông đi một nửa.' } },
    { id: 'thay-co', name: 'Thầy cô', icon: '🏫', intro: 'Ba mươi em, sân cỏ sau trường, không em nào phải đứng nhìn.', order: ['luat', 'batdau', 'duongdi', 'cong', 'vung', 'dungcu', 'thuatngu'],
      notes: { batdau: 'Chia nhóm bốn em, mỗi nhóm bắt đầu ở một đường khác nhau.', duongdi: 'Bài toán góc lệch này tôi đem luôn vào tiết hình học.' } },
    { id: 'nguoi-xem', name: 'Người xem', icon: '📺', intro: 'Tôi mở lên xem một phút cho biết. Rồi hết buổi chiều.', order: ['luat', 'duongdi', 'cong', 'vung', 'dungcu', 'batdau', 'thuatngu'],
      notes: { duongdi: 'Trước mỗi cú, đoán xem họ định dừng bóng ở đâu.', cong: 'Tắt tiếng thì phí. Nghe tiếng ly lật.' } }
  ],
  close: { title: 'Lời kết: trở lại cái cầu thang', verb: 'lăn', t: [
    '<p>Hàng triệu người đã đi qua quả cầu gỗ ở đầu tay vịn. Có một người dừng lại.' + C('taycauthang', '▸ Xem lại') + '</p>',
    '<p>Tôi thích các môn sinh ra kiểu ấy. Chúng nhắc rằng trò chơi có sẵn trong nhà mình rồi, chỉ là đang bận làm việc khác.</p>',
    '<p>Nhà bạn có cầu thang không? Đừng tháo. Lấy một quả bóng và hai chai nước là được.' + C('nhecong', '▸ Lách cách') + '</p>'
  ], challenge: [
    '<p>Xem cú “ra biên”, đoán trước số gậy trên bảng khi bóng được đặt lại.</p>',
    '<p>Hai chai nước, một quả bóng, hai mét. Mười lần. Ghi lại được mấy lần.</p>',
    '<p>Tìm một bãi cỏ gần nhà và vẽ ra giấy sáu đường bóng quanh những cái cây có sẵn.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Vồ bằng gỗ, vung mạnh: không ai đứng trong vòng ba mét quanh người đánh.</li><li>Bóng 350 gam lăn nhanh đập vào mắt cá là đau thật. Đừng đứng trên đường bóng.</li><li>Nắng: chơi sáng sớm hoặc chiều muộn, mang nước.</li><li>Đau lưng thì đưa vồ ngắn, gối hơi chùng.</li></ul>',
  next: [
    ['Golf', 'Người anh họ giàu có.'],
    ['Bi sắt', 'Cũng lăn, cũng đo từng phân.'],
    ['Disc golf', 'Vẫn là đi từ bệ tới đích, bằng đĩa.']
  ]
};
window.GUIDE.deep = {
  duongdi: [
    ['Phép tính: được lệch bao nhiêu độ', '<div class="calc">đường rộng 5 m → mỗi bên 2,5 m<br>lăn 40 m: góc = arctan(2,5 ÷ 40) ≈ 3,6°<br>lăn 20 m: góc = arctan(2,5 ÷ 20) ≈ 7,1°</div><p>Tính khi đứng giữa đường và bóng lăn thẳng. Mặt cỏ thật còn thêm phần của nó.</p>']
  ],
  dungcu: [
    ['Bảng: ba quả bóng lăn trên cỏ', '<table class="mini"><tr><td>Bóng gỗ</td><td>9,5 cm</td><td>350 g</td></tr><tr><td>Bóng golf</td><td>4,3 cm</td><td>46 g</td></tr><tr><td>Bi sắt</td><td>7,05 – 8 cm</td><td>650 – 800 g</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông ở <b>Đài Loan, Thái Lan, Malaysia, Indonesia</b>. Khoảng 45 nước có người chơi.</p>',
    '<p>Bản bãi biển có mặt ở Đại hội thể thao bãi biển châu Á từ 2008. Năm 2016 ở <b>Đà Nẵng</b>, Việt Nam đứng thứ hai môn này, sau Thái Lan, với ba huy chương vàng.</p>',
    '<p>Cúp thế giới tháng 7/2026 ở Perlis, Malaysia: Indonesia nhất toàn đoàn phần người lớn. Xem thì để ý <b>họ dừng bóng ở đâu trước cổng</b>, chỗ ấy quyết định nhiều hơn cú đánh dài.</p>'
  ],
  events: [
    ['Cúp thế giới', 'tháng 7 (2026); lịch lần tới chưa thấy công bố', '2026 ở Malaysia', 'trang và YouTube của các liên đoàn'],
    ['Đại hội thể thao bãi biển châu Á', 'tùy kỳ', 'châu Á', 'truyền hình nước chủ nhà'],
    ['Giải trong nước', 'tùy năm', 'nhiều tỉnh', 'báo và trang thể thao địa phương']
  ]
};
})();
