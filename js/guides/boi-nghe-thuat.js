/* Nội dung bài "Bơi nghệ thuật cho người mới: phần không ai thấy" – khung ở js/guide.js, minh họa ở stage-boi-nghe-thuat.js
   Viết 22/12/2026. Kết quả theo Paris 2024; cách chấm theo World Aquatics. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'boi-nghe-thuat-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba lần về nhì', t: [
    '<p>Bốn kỳ Olympic. Ba lần liền, đội Trung Quốc về <b>nhì</b> ở nội dung đồng đội. Paris, tối 7/8/2024, tám người lại đứng bên thành bể.' + C('nang', 'Xem một cú nâng') + '</p>',
    '<p>996,1389 điểm. Hơn đội Mỹ gần <b>82 điểm</b>. Tấm vàng Olympic đầu tiên của họ ở môn này. Trong đội có hai chị em sinh đôi, Vương Liễu Ý và Vương Thiến Ý. Tuổi trung bình cả đội gần 26.</p>',
    '<p>Huấn luyện viên Trương Hiểu Hoan bảo: không có lần về nhì ở Tokyo thì không có ngày hôm nay. Bài này kể vì sao một môn trông toàn nụ cười và kim tuyến lại được làm từ những thứ rất khác: <b>nín thở, tính toán, và đôi chân không bao giờ nghỉ</b>.' + C('dap', 'Nhìn đôi chân') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tám người thành một', t: [
    '<p>Mười sáu cái chân cùng nhô lên khỏi mặt nước, cùng một góc, cùng một lúc. Bạn không thấy tám người nữa. Bạn thấy <b>một hình</b>.' + C('deu', 'Đều nhau') + '</p>',
    '<p>Lệch vài phần mười giây thôi là hình vỡ.' + C('lechnhip', 'Lệch nhịp') + ' Mắt ta nhạy đến lạ với chuyện này, dù không ai dạy.</p>',
    '<p>Và họ làm vậy khi đang lộn ngược, mắt mở trong nước có clo, không nhìn thấy nhau rõ. Loa đặt dưới nước cho họ nghe nhạc. Phần còn lại là <b>đếm</b>. Hàng nghìn giờ đếm cùng nhau, tới khi tám cái đầu có chung một chiếc đồng hồ.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Olympic có hai nội dung: <b>đôi</b> và <b>đồng đội</b> tám người. Luật quan trọng nhất: <b>không được chạm đáy bể</b>.' + C('nang', 'Xem') + '</p>',
      '<ul><li><b>Bài kỹ thuật</b>: có những động tác bắt buộc.</li><li><b>Bài tự do</b>: tự sáng tác.</li><li><b>Bài nhào lộn</b>: chỉ dành cho đồng đội, nhiều cú nâng và tung.</li></ul><p>Cộng điểm các bài lại.</p>',
      '<p>Trước kia tên là bơi đồng diễn, đổi thành bơi nghệ thuật từ năm 2017. Từ kỳ Paris, <b>nam</b> được phép thi đồng đội, tối đa hai người mỗi đội. Kỳ ấy không đội nào đưa nam vào danh sách, và nhiều người đã rất buồn.</p>'
    ] },
    giu: { title: 'Dưới nước: máy đánh trứng', t: [
      '<p>Muốn nửa người nhô lên khỏi nước, hai tay múa, thì chân phải <b>đạp xoáy</b>.' + C('dap', 'Đạp xoáy') + '</p>',
      '<p>Hai cẳng chân quay ngược chiều nhau. Lúc nào cũng có một chân đang ép nước xuống, nên người không nhấp nhô. Thủ môn bóng nước cũng sống nhờ động tác này.</p>',
      '<p>Khi lộn ngược thì đổi vai: hai <b>cẳng tay</b> quạt qua quạt lại, lòng bàn tay nghiêng như cánh, giữ cho hai chân đứng thẳng trên không.' + C('quat', 'Quạt tay') + ' Thử giơ một chân lên khỏi mặt nước trong bể mà xem. Cái chân ở trên không nặng hơn bạn nghĩ nhiều, vì nước không đỡ nó nữa.</p>'
    ] },
    nang: { title: 'Cú nâng: đạp vào nước', t: [
      '<p>Cả đội chồng thành tháp dưới nước, rồi cùng đạp. Người trên cùng <b>bay lên</b>.' + C('nang', 'Xem cú nâng') + '</p>',
      '<p>Mỗi người một việc: người làm <b>bệ</b>, nhóm <b>đẩy</b> bên dưới, và người <b>bay</b>. Tháp nghiêng một chút là cú bay thành cú ngã.</p>',
      '<p>Không có sàn để đạp, nên lực chỉ bằng lượng nước họ kịp ép xuống trong một khoảnh khắc. Đạp không cùng lúc thì lực tản ra và chẳng ai bay cả. Vì vậy tiếng đếm dưới nước quan trọng hơn bắp thịt.</p>'
    ] },
    the: { title: 'Tấm thẻ: khai trước, làm sau', t: [
      '<p>Trước khi thi, huấn luyện viên nộp <b>thẻ</b> ghi từng động tác và độ khó. Làm đủ thì ăn đủ.' + C('an', 'Khai dễ') + C('kho', 'Khai khó') + '</p>',
      '<p>Thiếu một vòng xoay so với thẻ? Độ khó của <b>cả phần đó</b> bị kéo về điểm nền, thường là <b>0,5</b>.' + C('truot', 'Hụt một phần') + '</p>',
      '<p>Trọng tài kỹ thuật dò từng dòng, có quay chậm để xem lại. Ở giải thế giới 2024, đội Mexico đứng thứ ba vòng loại rồi dính hai lần điểm nền ở chung kết và rơi xuống thứ mười. Từ khi có luật này, người ta thôi hỏi “đội nào đẹp hơn” mà hỏi “đội nào <b>dám khai</b>, và làm được đúng điều đã khai”.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Lần đầu: nhìn <b>đầu ngón chân</b>. Chúng có lên cùng một độ cao không?' + C('deu', 'Tập nhìn') + '</p>',
      '<p>Lần hai: khi có máy quay dưới nước, đừng rời mắt. Lần ba: để ý lúc chìm hẳn, đếm xem bao nhiêu giây mới có người thở lại.</p>',
      '<p>Khi điểm hiện ra thấp bất ngờ, hãy tìm chữ <b>BM</b> trên bảng: đó là điểm nền. Có khi cả đội cười rạng rỡ suốt bài rồi đứng sững trước bảng điểm. Họ không biết mình thiếu nửa vòng xoay cho tới lúc đó.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Bơi vững, nổi ngửa được 5 phút không cố gắng. Rồi học <b>đạp xoáy</b> và <b>quạt tay</b>.' + C('quat', 'Xem lại') + '</p>',
      '<p>Bài trong bể: nằm ngửa, hai tay sát hông quạt nhẹ cho người đi về phía đầu, 25 mét; đạp xoáy 30 giây, tay ngang nước, rồi tay giơ lên trời. Người lớn làm hai bài này cũng khỏe lưng, khỏe hông.</p>',
      '<p>Việt Nam có vài lớp bơi nghệ thuật cho trẻ ở các thành phố lớn. Hỏi trước hai điều: có dạy <b>nín thở an toàn</b> không, và có người lớn nào ngồi trên bờ <b>chỉ để nhìn</b> không. Nếu cả hai câu trả lời đều lúng túng thì tìm chỗ khác.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Eggbeater</b>: đạp xoáy.' + C('dap', 'Xem') + '</li><li><b>Sculling</b>: quạt tay.' + C('quat', 'Xem') + '</li><li><b>Lift</b>: cú nâng.</li></ul>',
      '<ul><li><b>Hybrid</b>: chuỗi động tác chân khi lộn ngược.</li><li><b>Coach card</b>: tấm thẻ khai.</li><li><b>Base mark</b>: điểm nền.' + C('truot', 'Xem') + '</li></ul>',
      '<ul><li><b>Declared difficulty</b>: tổng độ khó đã khai.</li><li><b>Technical controller</b>: trọng tài dò thẻ.</li><li><b>Barracuda</b>: phóng hai chân thẳng lên khỏi nước.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-ve-nhi', name: 'Người hay về nhì', icon: '🥈', intro: 'Ba lần liền về nhì, mười hai năm. Tôi muốn biết họ nghĩ gì.', order: ['the', 'nang', 'xem', 'luat', 'giu', 'batdau', 'thuatngu'],
      notes: { the: 'Khai dễ thì chắc chắn về nhì. Họ đã khai khó.', nang: 'Người bay lên chỉ thấy khán đài. Người làm bệ chỉ thấy bọt nước. Huy chương thì giống nhau.' } },
    { id: 'ke-toan', name: 'Kế toán trưởng', icon: '📒', intro: 'Kê khai trước, đối chiếu sau, sai một dòng thì mất cả mục. Quen lắm.', order: ['the', 'luat', 'xem', 'nang', 'giu', 'batdau', 'thuatngu'],
      notes: { the: 'Đừng khai cái mình không chứng minh được. Tôi nói câu này mỗi mùa quyết toán.', xem: 'Tìm chữ BM. Trên sổ của tôi nó màu đỏ.' } },
    { id: 'co-hop-xuong', name: 'Người hát hợp xướng', icon: '🎼', intro: 'Hát hay không khó. Hát như một người mới khó.', order: ['xem', 'nang', 'luat', 'the', 'giu', 'batdau', 'thuatngu'],
      notes: { xem: 'Giọng nào nghe rõ riêng ra là giọng đang sai, dù nó đẹp.', nang: 'Cả bè phải lấy hơi cùng một chỗ. Dưới nước thì càng phải thế.' } },
    { id: 'be-boi', name: 'Bé tập bơi', icon: '🐸', intro: 'Con đạp như ếch được rồi. Đạp như máy đánh trứng thì con chìm.', order: ['giu', 'batdau', 'nang', 'xem', 'luat', 'the', 'thuatngu'],
      notes: { giu: 'Con thử giơ một chân lên trời. Con chìm ngay. Thầy cười.', batdau: 'Thầy bảo muốn nín thở thì phải có thầy đứng cạnh. Không được thi với bạn.' } },
    { id: 'bac-si', name: 'Bác sĩ hô hấp', icon: '🫁', intro: 'Tôi thích môn này, trừ những lúc họ nín thở.', order: ['batdau', 'giu', 'nang', 'xem', 'the', 'luat', 'thuatngu'],
      notes: { batdau: 'Thở gấp thật nhiều trước khi lặn không cho thêm ôxy, chỉ làm tắt chuông báo động. Rất nguy hiểm.', giu: 'Vừa làm việc nặng vừa không được thở. Cơ thể ghét điều này, và học được cách chịu nó.' } }
  ],
  close: { title: 'Lời kết: trở lại thành bể ở Paris', verb: 'xem', t: [
    '<p>Xem lại cú nâng, lần này nhìn những người <b>không bay</b>.' + C('nang', '▸ Cú nâng') + '</p>',
    '<p>Trên truyền hình ta nhớ người lộn trên không. Tám tấm huy chương thì trao cho cả những người lúc ấy đang ở dưới, đạp hết sức vào một thứ không chịu đứng yên.' + C('dap', '▸ Đôi chân') + '</p>',
    '<p>Phần lớn những thứ đẹp đẽ quanh ta đều có một tầng nước như vậy: bữa cơm, lớp học, một gia đình êm ấm. Người ngoài thấy nụ cười. Ai ở trong mới biết có đôi chân đang <b>quạt không ngừng</b>. Hôm nay, thử cúi xuống nhìn một lần, và cảm ơn người đang giữ cho mình nổi.' + C('deu', '▸ Một nhịp') + '</p>'
  ], challenge: [
    '<p>Ở tấm thẻ, bấm cả ba lựa chọn. Nếu cứ mười lần bạn hụt ba, nên khai dễ hay khai khó?</p>',
    '<p>Ngồi ghế, nhấc hai bàn chân khỏi sàn, quay hai cẳng chân ngược chiều nhau. Được mấy vòng trước khi chúng quay cùng chiều?</p>',
    '<p>Hai người đứng quay lưng vào nhau, bật một bài hát, cùng giơ tay ở mỗi nhịp thứ tám. Nhờ người thứ ba xem có đều không.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li><b>Không thở gấp nhiều hơi trước khi lặn</b> và không thi nín thở. Có thể ngất dưới nước mà không hề thấy báo trước.</li><li>Tập lặn, tập nín thở luôn phải có người biết cứu đứng ngay bên cạnh, mắt nhìn vào mình.</li><li>Không tự tập cú nâng, cú tung: dễ va đầu, gãy cổ ở chỗ nước nông.</li><li>Người bị ngất dưới nước: đưa lên, gọi 115, nếu không thở thì thổi ngạt và ép tim ngay. Tỉnh lại vẫn phải đi viện.</li></ul>',
  next: [
    ['Bóng nước', 'Cũng đạp xoáy, mà phải ném bóng và bị dìm.'],
    ['Nhảy cầu', 'Chung bể, chung thẻ điểm khó, một giây rưỡi.'],
    ['Trượt băng nghệ thuật', 'Cũng khai động tác trước, trên nước đông cứng.']
  ]
};
window.GUIDE.deep = {
  the: [
    ['Tính thử: liều tới mức nào thì còn lời?', '<div class="calc">bài an toàn: độ khó 13,0 × điểm 8 = 104,0<br>bài khó làm đủ: 17,8 × 8 = 142,4<br>bài khó hụt một phần: 14,4 × 8 = 115,2<br>bài khó hụt hai phần: khoảng 11,2 × 8 = 90</div><p>Với những con số giả định này, đội chỉ hụt một phần vẫn nên khai khó. Đội hay hụt hai phần thì không. Biết đúng <b>sức thật</b> của mình là nửa cuộc thi.</p>'],
    ['Tranh luận: thẻ khai làm môn này công bằng hơn hay khô hơn?', '<p class="debate"><b>Công bằng hơn:</b> đội mới, nước nhỏ có đường đi lên bằng độ khó đo được, không phải chờ tiếng tăm. <b>Khô hơn:</b> bài thi thành danh sách phải đánh dấu, một lỗi nhỏ xóa mất cả một phần đẹp, khán giả không hiểu vì sao. Huấn luyện viên đội Mỹ từng ví hệ thống mới như một <b>em bé</b>: còn phải lớn.</p>']
  ],
  luat: [
    ['Số liệu: đồng đội, Paris 2024', '<table class="mini"><tr><th></th><th>Tổng ba bài</th></tr><tr><td>Trung Quốc</td><td>996,1389</td></tr><tr><td>Mỹ</td><td>914,3421</td></tr><tr><td>Tây Ban Nha</td><td>900,7319</td></tr></table><p>Trước giải thế giới 2022, Trung Quốc mới có một tấm vàng thế giới trong 49 năm. Sau giải 2024, họ có mười lăm.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Trung Quốc, Tây Ban Nha, Mỹ, Nhật Bản, Hy Lạp, Ý, Canada, Mexico</b>.</p>',
    '<p>Trung Quốc thuê Anna Tarrés, người từng đưa Tây Ban Nha lên đỉnh, về dạy cùng Trương Hiểu Hoan. Trong khu vực Đông Nam Á, Singapore, Malaysia và Thái Lan có đội tuyển tập đều.</p>',
    '<p>Ở Việt Nam, môn này còn rất mới. Xem trên màn hình thì nên chọn bản phát có <b>máy quay dưới nước</b>. Xem bản không có, bạn mất một nửa bài thi.</p>'
  ],
  events: [
    ['Vô địch thế giới', '10–17/7/2027', 'Budapest, Hungary', 'kênh của World Aquatics, tùy bản quyền'],
    ['Olympic 2028', '14–30/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
