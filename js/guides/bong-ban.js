/* Nội dung bài "Bóng bàn cho người mới: quả bóng nói dối" – khung ở js/guide.js, minh họa ở stage-bong-ban.js
   Viết 22/12/2026. Luật rút gọn theo ITTF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-ban-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cây vợt gãy ở Paris', t: [
    '<p>Ngày 30/7/2024, Vương Sở Khâm (Wang Chuqin) vừa thắng huy chương vàng đôi nam nữ Olympic. Trong lúc các phóng viên chen nhau chụp ảnh, có người vô tình làm gãy cây vợt chính của anh.</p><p>Hôm sau, tay vợt số một thế giới cầm vợt dự phòng ra đấu với Truls Möregårdh, người Thụy Điển hạng 26. Và thua 2 – 4.' + C('xuong', 'Vì sao cây vợt quan trọng') + '</p>',
    '<p>Tám lần gặp trước, Möregårdh chưa thắng lần nào. Lần này anh thắng và đi một mạch tới huy chương bạc. Vương nói cây vợt mới không ảnh hưởng nhiều. Có thể đúng. Nhưng ai chơi bóng bàn cũng rùng mình khi nghĩ tới việc đổi vợt trước một trận lớn.' + C('ba', 'Ba quả giao trông giống nhau') + '</p>',
    '<p>Mặt vợt quyết định bóng xoáy bao nhiêu và bật ra hướng nào. Người giỏi đánh hàng nghìn quả mỗi ngày để tay quen với <b>một</b> mặt vợt. Bài này cho bạn thấy sai mười độ ở cổ tay thì chuyện gì xảy ra.' + C('thang', 'Để vợt đứng thử xem') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cuộc trò chuyện bằng xoáy', t: [
    '<p>Nhìn từ xa, bóng bàn là hai người gõ qua gõ lại. Lại gần, bạn sẽ thấy họ đang <b>lừa nhau</b>: quả bóng bay chậm rì, đối thủ đưa vợt ra đỡ, và bóng rơi thẳng xuống lưới.' + C('xuong', 'Quả bóng nói dối') + '</p>',
    '<p>Mỗi quả bóng mang một lời nhắn viết bằng xoáy. Người đỡ có chưa tới nửa giây để đọc, tin hay không tin, rồi trả lời. Đánh hay là viết lời nhắn khó đọc.' + C('ba', 'Ba lời nhắn') + '</p>',
    '<p>Ít môn nào cho người thấp, người gầy, người có tuổi đứng ngang hàng với người trẻ khỏe như môn này. Sức mạnh có ích, nhưng thông tin có ích hơn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Giao bóng: bóng nảy bàn mình một lần, qua lưới, nảy bàn đối phương.</li><li>Sau đó mỗi bên đánh sang thẳng bàn kia. Để bóng nảy <b>hai lần</b> bên mình là thua điểm.</li><li>Ván tới <b>11 điểm</b>, phải hơn 2.</li><li>Cứ <b>2 điểm</b> thì đổi người giao.</li></ol><p>' + C('luot', 'Ai đang giao?') + '</p>',
      '<ul><li>Bóng để trên lòng bàn tay mở, tung lên ít nhất <b>16 cm</b>, đánh khi bóng đang rơi.</li><li>Không được che bóng khi giao: đối phương phải nhìn thấy.</li><li>Giao chạm lưới mà vẫn vào thì giao lại.</li><li>Đánh đôi: giao chéo từ ô phải sang ô phải, hai người phải đánh <b>luân phiên</b>.</li></ul>',
      '<p>Đơn Olympic đánh tới 4 ván thắng. Chạm mép trên của bàn là trong, chạm cạnh bên là ngoài. Tay cầm vợt tính tới cổ tay: bóng trúng ngón tay rồi qua bàn vẫn là hợp lệ. Tay không cầm vợt chạm mặt bàn thì mất điểm.</p>'
    ] },
    xoay: { title: 'Ba thứ xoáy cần biết', t: [
      '<ul><li><b>Xoáy lên</b>: bóng bay cong xuống, chạm bàn rồi chồm tới.' + C('len', 'Xoáy lên') + '</li><li><b>Xoáy xuống</b>: bay phẳng, nảy xong đi chậm, chạm vợt thì rơi.' + C('xuong', 'Xoáy xuống') + '</li><li><b>Không xoáy</b>: hiền, và vì vậy cũng dùng để lừa.' + C('khong', 'Không xoáy') + '</li></ul>',
      '<p>Cách trả lời:</p><ul><li>Gặp xoáy xuống: <b>ngửa vợt</b>.' + C('mo', 'Ngửa vợt') + '</li><li>Gặp xoáy lên: <b>úp vợt</b>.' + C('up', 'Úp vợt') + '</li><li>Không xoáy: vợt gần như đứng.' + C('thang', 'Vợt đứng') + '</li></ul><p>Chỉ có ba ô đúng trong chín ô. Thử đủ chín ô trên hình rồi hãy ra bàn.</p>',
      '<p>Còn xoáy ngang, làm bóng bật sang bên. Quả giao khó nhất trộn xoáy ngang với xoáy xuống hoặc xoáy lên, bằng <b>cùng một động tác</b>, chỉ khác chỗ vợt chạm bóng. Người đỡ phải đoán từ vài khung hình.' + C('ba', 'Đường bay gần như trùng nhau') + '</p>'
    ] },
    doc: { title: 'Đọc xoáy bằng mắt', t: [
      '<p>Nhìn <b>cây vợt</b> của đối phương lúc chạm bóng, đừng nhìn quả bóng.</p><ul><li>Vợt miết <b>xuống dưới</b> bóng: xoáy xuống.</li><li>Vợt miết <b>lên trên</b>: xoáy lên.</li><li>Vợt chạm thẳng, nghe tiếng “cốc”: ít xoáy.</li></ul><p>' + C('xuong', 'Nhìn vợt bên trái') + '</p>',
      '<p>Bóng có in nhãn. Thấy rõ chữ là bóng gần như không xoáy, thấy một vệt nhòe là xoáy nhiều. Nghe cũng được: tiếng rít nhẹ là miết, tiếng gọn là đập.' + C('khong', 'Bóng không xoáy') + '</p>',
      '<p>Bóng không xoáy sau ba quả xoáy xuống là đòn độc: đối thủ đã quen ngửa vợt, và bóng sẽ bay bổng lên cho mình đập. Muốn lừa bằng quả thứ tư thì ba quả đầu phải thật.' + C('mo', 'Ngửa vợt nhầm lúc') + '</p>'
    ] },
    vot: { title: 'Cây vợt', t: [
      '<p>Vợt có hai mặt: một <b>đen</b>, một <b>màu sáng</b> để đối phương biết bạn đánh bằng mặt nào. Người mới mua vợt dán sẵn loại “đủ dùng”, vài trăm nghìn đồng. Vợt quá nhanh làm bạn học chậm.</p>',
      '<p>Hai cách cầm: <b>cầm ngang</b> như bắt tay, dễ học trái tay. <b>Cầm dọc</b> như cầm bút, cổ tay linh hoạt, quen thuộc ở châu Á. Mặt mút láng tạo xoáy, mặt gai ngắn đánh nhanh, mặt gai dài trả ngược xoáy của đối phương.</p>',
      '<p>Mặt mút bám bóng nên lực tiếp tuyến lớn: cổ tay sai vài độ là bóng đi khác hẳn. Từ 2008 người ta cấm loại keo có dung môi bay hơi, vốn làm mặt mút căng và nảy hơn. Mặt vợt đấu giải phải nằm trong danh sách được duyệt.' + C('len', 'Mặt vợt bám xoáy') + '</p>'
    ] },
    lucdau: { title: 'Ba quả đầu quyết định', t: [
      '<p>Đa số điểm ở trình độ cao kết thúc rất sớm. Người giao đánh quả thứ nhất và <b>quả thứ ba</b>, nên quả giao tốt là quả làm cho quả thứ ba dễ.</p><p>Người mới chỉ cần: giao ngắn, xoáy xuống, sát lưới. Đối phương khó đập.' + C('xuong', 'Giao xoáy xuống') + '</p>',
      '<p>Bài kinh điển: giao ngắn xoáy xuống, đối phương đẩy lại dài và hơi cao, mình bước vào <b>giật</b>, tức đánh miết từ dưới lên. Giật là cách biến một quả xoáy xuống thành xoáy lên.' + C('len', 'Quả giật là xoáy lên') + '</p>',
      '<p>Người đỡ giỏi phá bài này bằng cách trả <b>ngắn</b>, hoặc hất trái tay ngay trên bàn. Vì vậy cuộc chiến ở đỉnh cao diễn ra trong vùng ba mươi centimét sát lưới, nơi khán giả ít để ý nhất.</p>'
    ] },
    suckhoe: { title: 'Vì sao hợp với cả nhà', t: [
      '<p>Chỗ hẹp vẫn chơi được, mưa vẫn chơi được, bảy tuổi và bảy mươi tuổi đứng cùng bàn được. Nửa giờ đánh qua lại nhẹ nhàng tương đương đi bộ nhanh.</p><p>Lịch bốn tuần: mỗi tuần ba buổi, mỗi buổi 20 phút chỉ đánh qua lại cho đều.' + C('danh', 'Đánh thử một quả') + '</p>',
      '<ul><li>Tuần 1: giữ 20 quả qua lại không rơi.</li><li>Tuần 2: giao xoáy xuống vào ô bằng tờ giấy A4.</li><li>Tuần 3: đỡ xoáy xuống.' + C('mo', 'Ngửa vợt') + '</li><li>Tuần 4: đánh ván thật.</li></ul><p>Đau khuỷu hoặc vai: nghỉ, xem lại vợt có nặng quá không.</p>',
      '<p>Có nhiều bài báo nói bóng bàn “chống lú lẫn”. Bằng chứng hiện nay chủ yếu là nghiên cứu nhỏ hoặc quan sát, chưa đủ để hứa điều đó. Điều chắc hơn: môn này rèn phản xạ, thăng bằng, và có người chờ mình ở bàn mỗi chiều.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Thuận tay, trái tay</b>: đánh bằng mặt trước hay mặt sau bàn tay.</li><li><b>Gò</b> (push): đẩy nhẹ bóng xoáy xuống trả lại.</li><li><b>Chặn</b> (block): đặt vợt cho bóng bật về.</li></ul>',
      '<ul><li><b>Giật</b> (loop): miết từ dưới lên, tạo xoáy lên mạnh.</li><li><b>Đập</b> (smash): đánh dứt điểm.</li><li><b>Cắt</b> (chop): đứng xa bàn, chém xoáy xuống để thủ.</li></ul><p>' + C('len', 'Giật') + '</p>',
      '<ul><li><b>Đối giật</b>: hai người cùng giật vào bóng xoáy lên của nhau.</li><li><b>Hất trái tay</b> (banana flick): miết cổ tay ngay trên bàn.</li><li><b>Hết đà</b> (dead ball): bóng gần như không xoáy, dùng để lừa.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'van-phong', name: 'Dân văn phòng', icon: '🏢', intro: 'Công ty có một bàn ở tầng để xe. Tôi luôn thua chú bảo vệ.', order: ['xoay', 'luat', 'lucdau', 'doc', 'vot', 'suckhoe', 'thuatngu'],
      notes: { xoay: 'Chú bảo vệ thắng tôi bằng đúng một quả giao xoáy xuống. Hóa ra chỉ cần ngửa vợt.', lucdau: 'Học một quả giao cho thật tốt. Bằng ấy đủ để hết bị cười.' } },
    { id: 'nguoi-do', name: 'Người đỡ giao bóng', icon: '👀', intro: 'Nửa giây. Đọc, tin, đưa vợt.', order: ['doc', 'xoay', 'lucdau', 'vot', 'luat', 'suckhoe', 'thuatngu'],
      notes: { doc: 'Không đọc được thì trả ngắn và nhẹ. Đừng cố đập một quả mình chưa hiểu.', xoay: 'Sai một lần thì sửa vợt mười độ. Sai hai lần cùng kiểu là mình đọc sai, không phải tay sai.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Quả cầu nhẹ 2,7 gam, quay hơn trăm vòng mỗi giây. Không khí trở thành một nhân vật.', order: ['xoay', 'vot', 'doc', 'lucdau', 'luat', 'suckhoe', 'thuatngu'],
      notes: { xoay: 'Quả bóng nhẹ đến mức lực do xoáy có lúc ngang với trọng lượng của nó.', vot: 'Va chạm có ma sát: điểm chạm trượt hay lăn sẽ quyết định xoáy sau khi bật.' } },
    { id: 'ong-ba', name: 'Ông bà', icon: '👵', intro: 'Hồi trẻ tôi chơi vợt gỗ dán. Bây giờ cháu bảo vợt đó cổ rồi.', order: ['suckhoe', 'luat', 'vot', 'xoay', 'lucdau', 'doc', 'thuatngu'],
      notes: { suckhoe: 'Khởi động cổ tay, vai, gối năm phút. Nhặt bóng thì khuỵu gối, đừng gập lưng.', vot: 'Mua cây vợt mới có mặt mút mềm. Tay đỡ đau và bóng đỡ bay lung tung.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi cho học trò tập giao bóng nhiều hơn tập đập. Ban đầu đứa nào cũng chán.', order: ['lucdau', 'xoay', 'doc', 'luat', 'vot', 'suckhoe', 'thuatngu'],
      notes: { lucdau: 'Quả giao là quả duy nhất không ai can thiệp được vào. Vậy mà người ta tập nó ít nhất.', doc: 'Tôi bắt học trò nói to loại xoáy trước khi đỡ. Nói sai thì biết mình nhìn sai chỗ.' } }
  ],
  close: { title: 'Lời kết: trở lại cây vợt gãy', verb: 'chơi', t: [
    '<p>Một cây vợt gãy không giải thích hết một trận thua. Nhưng giờ bạn đã tự thấy: cùng một quả bóng, mặt vợt nghiêng khác đi một chút là từ vào bàn thành rúc lưới.' + C('mo', '▸ Đỡ lại quả ấy') + '</p>',
    '<p>Lần tới xem một trận, hãy bỏ qua những pha đập. Nhìn quả giao và quả đỡ. Phần lớn câu chuyện nằm ở đó.' + C('ba', '▸ Ba quả giao') + '</p>',
    '<p>Möregårdh dùng một cây vợt hình lục giác, giữa một rừng vợt tròn. Trong một môn mà ai cũng cố đoán người khác đang nghĩ gì, khác người một chút cũng là một loại xoáy.' + C('khong', '▸ Một quả không xoáy') + '</p>'
  ], challenge: [
    '<p>Trên hình, tìm đủ ba ô “vào bàn” trong chín ô, không bấm quá năm lần.</p>',
    '<p>Đặt tờ A4 sát lưới bên kia, giao mười quả xoáy xuống. Trúng mấy?</p>',
    '<p>Xem một ván quốc tế, ghi mỗi điểm kết thúc ở quả thứ mấy. Bao nhiêu điểm xong trước quả thứ năm?</p>'
  ] },
  warn: '<p><b>An toàn và giữ sức</b></p><ul><li>Chừa ít nhất hai mét sau bàn, dọn ghế và quạt đứng. Ngã khi lùi là tai nạn hay gặp.</li><li>Đau khuỷu, đau vai kéo dài hơn hai tuần thì nghỉ và đi khám.</li><li>Người lớn tuổi đứng lên ngồi xuống nhặt bóng nhiều dễ chóng mặt. Dùng lưới hoặc rổ nhiều bóng để đỡ phải cúi.</li></ul>',
  next: [
    ['Tập giao bóng trong mười lăm phút', 'Một cái bàn, hai mươi quả bóng, một tờ giấy.'],
    ['Cầm dọc hay cầm ngang?', 'Vì sao kiểu cầm bút dần ít đi.'],
    ['Đánh đôi: bước ra rồi bước vào', 'Hai người, một bàn, không đâm vào nhau.']
  ]
};
window.GUIDE.deep = {
  xoay: [
    ['Cơ chế: xoáy bẻ cong đường bay ra sao', '<div class="calc">Bóng nặng 2,7 g, đường kính 40 mm. Trọng lượng: 0,0027 × 9,81 ≈ 0,026 N.<br>Bay 10 m/s, xoáy 60 vòng/giây, hệ số nâng khoảng 0,2:<br>F = ½ × 1,2 × 0,2 × 0,00126 × 10² ≈ 0,015 N.<br>Tức là hơn nửa trọng lượng của bóng.</div><p>Hệ số nâng là giá trị giả định hợp lý. Xoáy lên cộng thêm lực kéo xuống, nên đánh mạnh vẫn vào bàn.</p>'],
    ['Cơ chế: vì sao phải ngửa vợt', '<p>Bóng xoáy xuống chạm mặt mút: mặt sau của bóng đang đi xuống, ma sát đẩy cả quả bóng theo hướng ấy. Ngửa vợt là hướng lực bật lên trên để bù lại. Bóng xoáy lên thì ngược lại, nên phải úp.</p>']
  ],
  luat: [
    ['Lịch sử: ba lần đổi luật để khán giả kịp nhìn', '<table class="mini"><tr><th>Năm</th><th>Thay đổi</th><th>Để làm gì</th></tr><tr><td>2000</td><td>Bóng từ 38 lên 40 mm</td><td>bay chậm hơn, xoáy ít hơn</td></tr><tr><td>2001</td><td>Ván từ 21 xuống 11 điểm</td><td>nhiều điểm căng hơn</td></tr><tr><td>2002</td><td>Cấm che bóng khi giao</td><td>người đỡ nhìn thấy điểm chạm</td></tr></table>']
  ],
  lucdau: [
    ['Tranh luận: Trung Quốc thắng nhiều quá có hại cho bóng bàn?', '<p class="debate">Từ 1988 tới 2024, Trung Quốc giành 37 trong 42 huy chương vàng Olympic, riêng ở Paris lấy cả năm. <b>Một phía nói</b> kết quả biết trước làm người xem bỏ đi. <b>Phía kia nói</b> tiêu chuẩn ấy kéo cả thế giới giỏi lên, và những lần họ thua, như Vương ở Paris, trở thành chuyện để kể nhiều năm.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Trung Quốc</b>, rồi Nhật Bản, Hàn Quốc, Đức, Pháp, Thụy Điển, Đài Loan. Ở Trung Quốc, bàn bóng bằng xi măng có ở hầu hết công viên và trường học.</p><p>Ở <b>Việt Nam</b>, đôi Đinh Anh Hoàng – Trần Mai Ngọc giành huy chương vàng đôi nam nữ SEA Games 32 năm 2023, lần đầu sau hơn hai mươi năm.</p>',
    '<p>Môn này sinh ra ở Anh cuối thế kỷ 19 như trò tiêu khiển sau bữa tối. Nó bén rễ ở Trung Quốc vì rẻ, không cần sân rộng, và năm 1959 Dung Quốc Đoàn mang về chức vô địch thế giới đầu tiên của cả nước trong mọi môn. Từ đó bóng bàn là niềm tự hào quốc gia.</p>',
    '<p>Năm 1971, một tay vợt Mỹ lỡ chuyến xe và lên nhầm xe đội Trung Quốc ở Nhật. Cái bắt tay và tấm lụa tặng nhau hôm ấy mở đường cho đội Mỹ sang Bắc Kinh, rồi chuyến thăm của tổng thống Nixon năm 1972. Người ta gọi đó là “ngoại giao bóng bàn”.</p>'
  ],
  events: [
    ['Vô địch thế giới (đơn, đôi)', 'cuối tháng 5/2027', 'Astana, Kazakhstan', 'kênh YouTube của WTT và ITTF'],
    ['Cúp thế giới (đơn)', '29/3–4/4/2027 (dự kiến)', 'Montpellier, Pháp', 'kênh YouTube của WTT'],
    ['Singapore Smash', '18–28/2/2027 (dự kiến)', 'Singapore, giải lớn gần Việt Nam nhất', 'kênh YouTube của WTT; mua vé xem tại chỗ'],
    ['China Smash', '30/9–10/10/2027 (dự kiến)', 'Trung Quốc', 'kênh YouTube của WTT'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · có thêm đồng đội hỗn hợp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
