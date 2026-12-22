/* Nội dung bài "BMX cho người mới: chiếc xe nhỏ và khúc cua đầu tiên" – khung ở js/guide.js, minh họa ở stage-bmx.js
   Viết 22/12/2026. Kết quả theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bmx-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người suýt bỏ cuộc', t: [
    '<p>Tokyo 2021, Saya Sakakibara của Úc ngã trên đường đua, chấn động não. Trong năm ấy, chị ngã thêm lần nữa. “Sau lần thứ hai, tôi thật sự nghĩ <b>vậy là hết</b>.”</p>',
    '<p>Trước đó hơn một năm, anh trai chị, Kai, cũng là tay đua, đã phải giã từ vì chấn thương não nặng trên đường đua.</p>',
    '<p>Paris, 2/8/2024. Cổng sập xuống, tám người lao khỏi con dốc cao tám mét. Chị vào khúc cua đầu tiên <b>trước tất cả</b>, và từ đó không ai chạm tới nữa.' + C('saya', 'Xem khúc cua') + ' Bài này nói về hai môn trên cùng một chiếc xe bé xíu: một môn chưa đầy 40 giây, một môn đúng 60 giây.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: người đứng yên trên mặt đất nhấp nhô', t: [
    '<p>Nhìn từ xa, chiếc xe trồi lên thụt xuống liên hồi. Nhưng <b>cái đầu</b> của người giỏi đi gần như một đường thẳng.' + C('nhun', 'Xem') + '</p>',
    '<p>Tay chân họ ăn hết những ụ đất. Không đạp một vòng nào, mà mỗi ụ lại đẩy họ nhanh thêm. Như đứa trẻ trên xích đu biết lúc nào nên duỗi chân.</p>',
    '<p>Còn ở sân biểu diễn, có một khoảnh khắc không ồn ào: đỉnh của cú nhảy. Người và xe rời nhau, chiếc xe quay một vòng, và trong tích tắc <b>không ai giữ ai</b>.' + C('quat', 'Xem') + ' Rồi hai bàn chân tìm lại đúng hai bàn đạp.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Hai môn khác hẳn nhau, chung một chiếc xe bánh <b>20 inch</b>, một tốc độ, không giảm xóc.</p>',
      '<ul><li><b>Đua</b> (racing): tám người, một vòng, ai về trước thắng.' + C('saya', 'Xem') + '</li><li><b>Biểu diễn</b> (freestyle park): mỗi người một mình, 60 giây, trọng tài chấm tới 100 điểm.' + C('ket', 'Xem') + '</li></ul>',
      '<p>Đua thì tứ kết và bán kết chạy <b>ba lượt</b>, cộng thứ hạng: về nhất 1 điểm, về nhì 2 điểm, ít điểm thì đi tiếp. Tới chung kết chỉ còn <b>một lượt</b> duy nhất. Biểu diễn thì hai lượt, lấy lượt cao hơn. Đua vào Olympic từ Bắc Kinh 2008, biểu diễn từ Tokyo.</p>'
    ] },
    xuatphat: { title: 'Tám người, một cánh cổng', t: [
      '<p>Dốc xuất phát cao <b>8 mét</b>. Bánh trước tựa vào cánh cổng sắt. Cổng sập, tất cả lao xuống, có người tới 60 km/giờ.</p>',
      '<p>Rồi tới khúc cua đầu.' + C('saya', 'Xem từ trên cao') + ' Tám người vào, chỗ thì hẹp. Ai tới trước chọn được lối đẹp nhất. Người sau phải phanh, hoặc va.</p>',
      '<p>Bốn cú đạp đầu tiên gần như định đoạt cả cuộc đua. Họ đứng thăng bằng trên cổng, dồn người về trước, và học thuộc nhịp đèn. Nhưng trước khi đèn chạy có một quãng chờ <b>dài ngắn khác nhau</b>, để không ai đoán được. Sớm một chút thì đâm vào cổng.</p>'
    ] },
    nhun: { title: 'Nhún, bay hay trôi', t: [
      '<p>Giữa đường là hàng dài ụ đất. Có ba cách qua.' + C('nhun', 'Nhún') + C('bay', 'Bay') + C('troi', 'Để trôi') + '</p>',
      '<p><b>Nhún</b> là gập người lúc xe lên ụ, duỗi ra ấn xuống ở mặt sau. Mặt dốc phía sau đẩy xe tới. Ngồi cứng đơ thì mỗi ụ lấy đi một ít tốc độ.</p>',
      '<p>Bay thì đẹp, nhưng trên không không đẩy được vào đâu. Ở đường đua, bay <b>thấp và ngắn</b> mới nhanh. Vì vậy dân đua nhảy là để qua nhanh, dân biểu diễn nhảy là để ở lâu trên trời. Cùng một chiếc xe, hai ước muốn ngược nhau.</p>'
    ] },
    bieudien: { title: 'Sáu mươi giây trên trời', t: [
      '<ul><li><b>Lộn ngược</b> (backflip): cả người và xe lộn ra sau.' + C('lon', 'Xem') + '</li><li><b>Quật xe</b> (tailwhip): chỉ chiếc xe quay.' + C('quat', 'Xem') + '</li><li><b>Buông tay</b> (no-hander).' + C('buongtay', 'Xem') + '</li></ul>',
      '<p>Trọng tài nhìn độ khó, độ cao, sự đa dạng, và cả lượt có liền mạch không. Không có bảng điểm cộng từng trò, mà là <b>một con số cho cả bài</b>.</p>',
      '<p>Các trò được chồng lên nhau: lộn hai vòng, vừa lộn vừa quật xe hai lần. Trước khi đưa ra sân gỗ, họ tập cả nghìn lần trên <b>hố mút</b>. Bạn thấy một giây trên màn hình. Phía sau nó là vài năm rơi vào mút xốp.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Đua: nhìn <b>khúc cua đầu</b>, đừng chớp mắt. Người dẫn ở đó thường thắng.' + C('saya', 'Xem lại') + '</p>',
      '<p>Biểu diễn: nhìn lúc <b>chạm đất</b>. Bánh nào xuống trước, có phải chống chân không, có phải đạp vội để lấy lại đà không. Lượt đầu ở Paris, José Torres Gil được 94,82.' + C('ket', 'Xem bảng điểm') + '</p>',
      '<p>Rồi nhìn những người đi sau phải làm gì với con số ấy. Đã có 94,82 trên bảng thì không ai đi an toàn được nữa. Logan Martin, đương kim vô địch, ngã ngay lượt đầu. Đi trước mà đi hay, bạn <b>đẩy cả sàn đấu vào thế liều</b>.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Mũ trùm cả hàm nếu tập nhảy hoặc đua, găng, bảo vệ gối và khuỷu. Xe BMX cũ, phanh ăn, lốp căng.</p>',
      '<p>Tìm một <b>đường nhún</b> (pump track): vòng tròn toàn ụ thấp, mặt nhựa. Bài tập đầu tiên: đi hết một vòng mà không đạp. Trẻ sáu tuổi cũng học được, và người lớn thường học chậm hơn.</p>',
      '<p>Trò đầu tiên là <b>bunny hop</b>: nhấc cả hai bánh qua một cái que đặt dưới đất. Tập tới khi qua được lon nước ngọt nằm ngang. Chưa làm được trò ấy thì chưa nên đụng tới dốc nhảy. Ở Hà Nội, TP.HCM, Đà Nẵng, dân chơi thường tụ ở công viên trượt ván, và họ hay chỉ cho người mới.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Gate</b>: cổng xuất phát.</li><li><b>Pump</b>: nhún lấy đà.' + C('nhun', 'Xem') + '</li><li><b>Berm</b>: khúc cua có bờ nghiêng.</li></ul>',
      '<ul><li><b>Holeshot</b>: vào khúc cua đầu trước tiên.</li><li><b>Manual</b>: đi bằng bánh sau, không đạp.</li><li><b>Tailwhip</b>: quật xe.' + C('quat', 'Xem') + '</li></ul>',
      '<ul><li><b>Rhythm section</b>: đoạn nhiều ụ liền nhau.</li><li><b>Flair</b>: lộn ngược kèm xoay nửa vòng trên vách cong.</li><li><b>Last chance</b>: vòng vớt cho người trượt tứ kết.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'chan-thuong', name: 'Người vừa khỏi chấn thương', icon: '🩹', intro: 'Sáu tháng rồi tôi chưa dám quay lại. Tôi đọc bài này vì câu “vậy là hết”.', order: ['xuatphat', 'batdau', 'nhun', 'luat', 'xem', 'bieudien', 'thuatngu'],
      notes: { xuatphat: 'Cổng nào rồi cũng sập xuống. Mình chỉ chọn được là có đứng ở đó không.', batdau: 'Bắt đầu lại từ đường nhún thấp. Không ai bắt mình trở lại con dốc tám mét.' } },
    { id: 'phu-huynh', name: 'Bố của cậu bé bảy tuổi', icon: '👨‍👦', intro: 'Con tôi xin một chiếc BMX. Tôi muốn biết mình sắp ký vào cái gì.', order: ['batdau', 'luat', 'nhun', 'xuatphat', 'bieudien', 'xem', 'thuatngu'],
      notes: { batdau: 'Mua mũ trước khi mua xe. Con phản đối cũng mua.', nhun: 'Một buổi chiều đi vòng vòng không đạp. Về ngủ một mạch.' } },
    { id: 'phi-cong', name: 'Phi công', icon: '✈️', intro: 'Nghề của tôi cũng đo bằng lúc cất cánh và lúc chạm đất.', order: ['bieudien', 'xem', 'nhun', 'xuatphat', 'luat', 'batdau', 'thuatngu'],
      notes: { bieudien: 'Hành khách chỉ nhớ cú hạ cánh. Trọng tài cũng thế.', xem: 'Phải biết mình sẽ đáp ở đâu trước khi rời mặt đất.' } },
    { id: 'ky-su', name: 'Kỹ sư cầu đường', icon: '🛣️', intro: 'Tôi mất cả đời làm cho mặt đường phẳng. Rồi có người thích nó lồi lõm.', order: ['nhun', 'xuatphat', 'luat', 'xem', 'bieudien', 'batdau', 'thuatngu'],
      notes: { nhun: 'Một ụ đất vừa lấy vừa trả năng lượng. Ngồi im thì nó chỉ lấy.', xuatphat: 'Tám làn dồn vào hai. Ở ngoài phố ta gọi đó là nút cổ chai.' } },
    { id: 'anh-em', name: 'Người anh cả', icon: '🤝', intro: 'Tôi dạy em tôi đi xe. Giờ nó đi hơn tôi rồi.', order: ['luat', 'xuatphat', 'xem', 'nhun', 'bieudien', 'batdau', 'thuatngu'],
      notes: { luat: 'Ba lượt rồi mới tới một lượt. Đời ít khi cho mình nhiều lượt vậy.', xuatphat: 'Đứng ngoài hàng rào nhìn em mình trên cổng, run hơn lúc mình đứng đó.' } }
  ],
  close: { title: 'Lời kết: trở lại cánh cổng', verb: 'xem', t: [
    '<p>Xem lại khúc cua ấy lần cuối. Chấm vàng, số 1.' + C('saya', '▸ Sakakibara') + '</p>',
    '<p>Trên hình chỉ thấy một chấm đi trước bảy chấm khác. Không thấy những buổi sáng ngồi tự hỏi có nên trở lại. Cũng không thấy người anh từng đua trước chị.</p>',
    '<p>“Không thể tin được, cảm giác không thật”, chị nói ở vạch đích. Can đảm trong môn này người ta hay tìm ở những cú lộn trên không. Có lẽ nó nằm ở chỗ khác, yên lặng hơn: lúc bánh xe tựa vào cánh cổng, đèn chưa chạy, và ta <b>vẫn ở đó</b>.' + C('nhun', '▸ Nhún qua từng ụ') + '</p>'
  ], challenge: [
    '<p>So ba cách qua ụ đất. Người ngồi im chậm hơn bao nhiêu? Thử đoán trước khi bấm.</p>',
    '<p>Trên một chiếc xe đạp bất kỳ, thả trôi qua một gờ giảm tốc thấp: một lần cứng người, một lần gập rồi duỗi. Lần nào xe trôi xa hơn?</p>',
    '<p>Xem một cuộc đua, bấm dừng ngay sau khúc cua đầu. Đoán người thắng. Rồi xem tiếp.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Mũ bảo hiểm luôn cài. Đua hoặc nhảy: mũ trùm hàm, găng, bảo vệ gối, khuỷu, cổ.</li><li>Đập đầu mà choáng, buồn nôn, lú lẫn, dù chỉ thoáng qua: <b>nghỉ hẳn, đi khám</b>. Chấn động lần hai khi chưa khỏi lần đầu rất nguy hiểm.</li><li>Đau cổ, tê tay chân: nằm yên, gọi 115.</li><li>Không tập lộn khi chưa có hố mút và người dạy.</li><li>Trên sân chung: nhìn trước khi xuống dốc, từng người một, không đứng ở chỗ người khác đáp.</li></ul>',
  next: [
    ['Trượt ván', 'Hàng xóm cùng công viên, cùng những bậc thang ấy.'],
    ['Xe đạp địa hình', 'Bánh to hơn, đường dài hơn, cũng những cú rơi.'],
    ['Xe đạp lòng chảo', 'Chiến thuật và tốc độ trong một vòng tròn.']
  ]
};
window.GUIDE.deep = {
  xuatphat: [
    ['Tính thử: xuống dốc tám mét thì nhanh bao nhiêu?', '<div class="calc">v = √(2 × 9,8 × 8) ≈ 12,5 m/giây<br>≈ 45 km/giờ</div><p>Đó là chỉ nhờ con dốc, chưa tính ma sát. Phần còn lại, từ 45 lên chừng 60 km/giờ, là do đôi chân đạp trong vài giây đầu. Vì vậy dân đua BMX có đùi to như dân chạy nước rút.</p>']
  ],
  xem: [
    ['Số liệu: chung kết biểu diễn nam, Paris 2024', '<table class="mini"><tr><th></th><th>Lượt tốt nhất</th></tr><tr><td>Torres Gil (Argentina)</td><td>94,82 (lượt 1)</td></tr><tr><td>Reilly (Anh)</td><td>93,91 (lượt 2)</td></tr><tr><td>Jeanjean (Pháp)</td><td>93,76 (lượt 2)</td></tr><tr><td>Christopher (Mỹ)</td><td>93,11 (lượt 2)</td></tr></table><p>Ba người xếp sau đều có điểm tốt nhất ở lượt hai: họ đã liều thêm, và lên thật. Chỉ là vẫn chưa đủ.</p>'],
    ['Tranh luận: có nên cho trò nguy hiểm vào thi đấu?', '<p class="debate"><b>Nên hạn chế:</b> thang điểm thưởng cho độ khó đẩy người trẻ đi quá sức. <b>Không nên:</b> môn này sinh ra từ sự liều lĩnh, cấm thì họ vẫn làm ở ngoài phố, không có bác sĩ đứng cạnh. Phần lớn đồng ý ở một điểm: phải siết chuyện <b>chấn động não</b>, ai choáng thì nghỉ, không bàn cãi.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Mỹ, Úc, Pháp, Anh, Hà Lan, Thụy Sĩ, Colombia</b> mạnh ở phần đua. Biểu diễn có thêm Argentina, Nhật Bản, Trung Quốc.</p>',
    '<p>BMX sinh ra ở California cuối những năm 1960: trẻ con bắt chước đua mô tô địa hình bằng xe đạp. Chữ X là “cross”. Ở Paris 2024, ba người Pháp chiếm <b>cả ba huy chương</b> đua nam trước khán giả nhà, và Trung Quốc có vàng biểu diễn nữ.</p>',
    '<p>Đông Nam Á có Indonesia và Thái Lan đầu tư cho đua BMX. Ở Việt Nam, đây vẫn là môn của công viên và nhóm bạn, chưa có đường đua chuẩn dốc tám mét.</p>'
  ],
  events: [
    ['Giải thế giới 2027, đua', 'chung kết 27/8/2027', 'Haute-Savoie, Pháp', 'kênh của UCI'],
    ['Giải thế giới 2027, biểu diễn', 'chung kết 4/9/2027', 'Cluses, Pháp', 'kênh của UCI'],
    ['Olympic 2028, đua', '15–16/7/2028', 'Sepulveda Basin, Los Angeles', 'đài có bản quyền tại Việt Nam'],
    ['Olympic 2028, biểu diễn', '28–29/7/2028', 'Sepulveda Basin, Los Angeles', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
