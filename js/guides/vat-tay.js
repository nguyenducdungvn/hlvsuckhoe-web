/* Nội dung bài "Vật tay cho người mới" – khung ở js/guide.js, minh họa ở stage-vat-tay.js
   Viết 22/12/2026. Chuyện Nguyễn Tiến Đạt theo Dân Việt (29/10/2026); giải trong nước theo Cục Thể dục thể thao và VTV; giải thế giới 2027 theo Team Canada. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vat-tay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người thợ hồ quay lại bàn', t: [
    '<p>Năm 2018, gần Hồ Gươm, Nguyễn Tiến Đạt đứng vào một cái bàn vật tay. Anh thua. Rồi thua tiếp. Anh cứ <b>thua hoài</b>.</p><p>Tháng 10/2026, cũng ở Hà Nội, anh lấy huy chương vàng hạng Ngoại hạng.' + C('tamnam', 'Tám năm') + '</p>',
    '<p>Ở giữa là một quãng dài. Anh từng đau cột sống khi tập tạ nên chuyển sang môn này, tự học qua video. Rồi anh phải bỏ, đi làm công trình, có ngày mười bốn tiếng. Tháng 11/2024 anh quay lại.' + C('tamnam', 'Xem') + '</p>',
    '<p>Anh nói: <i>“Từ những lần thất bại đầu tiên đến vị trí bây giờ của mình là một hành trình dài.”</i> Ai cũng từng vật tay, ở căng tin, ở quán nước. Ít ai biết nó có luật, có kỹ thuật, và có một <b>tư thế làm gãy xương</b> mà bạn phải học trước mọi thứ khác.' + C('nguy', 'Xem tư thế đó') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ván cờ trong lòng bàn tay', t: [
    '<p>Hai bàn tay nắm nhau. Nhìn như không có gì xảy ra. Bên trong, các ngón tay đang <b>đánh nhau từng phân</b>.</p>',
    '<p>Ai cuộn được cổ tay người kia trước thì gần như thắng. Trận đấu có khi đã xong trước tiếng “Go”.' + C('toproll', 'Xem') + '</p>',
    '<p>Môn này không có chỗ nấp. Không vợt, không giày, không gió. Mặt hai người cách nhau ba gang, bạn nghe được hơi thở của họ. Rồi xong, và gần như ai cũng bắt tay lần nữa, lần này nhẹ hơn.</p>'
  ] },
  blocks: {
    antoan: { title: 'Trước hết: đừng để gãy tay', t: [
      '<p>Xương cánh tay có thể <b>gãy xoắn</b> khi vật tay. Nó hay xảy ra với người mới, không phải với dân chuyên. Nguyên nhân là một tư thế: vai và thân xoay đi, bàn tay bị bỏ lại phía sau.' + C('nguy', 'Tư thế nguy hiểm') + '</p>',
      '<ul><li>Luôn <b>nhìn vào bàn tay mình</b>.</li><li>Giữ tay ở <b>trước ngực</b>, vai theo sau tay.' + C('dung', 'Tư thế đúng') + '</li><li>Sắp thua mà tay đã ra ngoài vai: <b>thả</b>.</li></ul>',
      '<p>Vì sao xoắn? Cẳng tay gập vuông góc thành một cái cần dài. Người ta đẩy vào đầu cần, còn vai bạn vặn ngược lại. Cả hai lực gặp nhau ở thân xương cánh tay. Cơ khỏe không cứu được, vì chính cơ của bạn đang góp nửa lực vặn.</p>'
    ] },
    luat: { title: 'Luật: khuỷu ở yên trên đệm', t: [
      '<ul><li>Khuỷu tay nằm trên <b>đệm</b>, tay kia nắm <b>cọc</b>.</li><li>Trọng tài hô “Ready… Go!”.</li><li>Đè tay đối thủ xuống ngang đệm chạm là thắng.</li><li>Nhấc khuỷu khỏi đệm là lỗi.' + C('khuyu', 'Xem') + '</li></ul>',
      '<p>Khởi động trước tiếng “Go” bị cảnh cáo. Hai cảnh cáo thành một lỗi. <b>Hai lỗi là thua.</b>' + C('som', 'Xem') + ' Hai bên không tự nắm tay xong được thì trọng tài sắp tay cho.</p>',
      '<p>Tuột tay thì trọng tài buộc hai bàn tay lại bằng <b>dây</b> rồi đấu tiếp.' + C('tuot', 'Xem') + ' Có dây, sức kéo của ngón tay bớt quan trọng, còn sức cuộn trong tăng lên. Vì vậy có người cố ý để tuột, khi tính rằng có dây mình lợi hơn.</p>'
    ] },
    don: { title: 'Ba cách thắng', t: [
      '<ul><li><b>Toproll</b>: kéo ngón tay đối thủ bật ra.' + C('toproll', 'Xem') + '</li><li><b>Hook</b>: cuộn cổ tay vào trong, kéo về mình.' + C('hook', 'Xem') + '</li><li><b>Press</b>: đưa vai lên sau bàn tay rồi ép xuống.' + C('press', 'Xem') + '</li></ul>',
      '<p>Toproll đánh vào <b>ngón và cổ tay</b>, hợp người tay dài. Hook đánh vào <b>bắp tay</b>, hợp người cẳng tay to. Press dùng tay sau và sức nặng thân.</p>',
      '<p>Chúng khắc nhau, nhưng không theo vòng tròn gọn gàng. Ai chiếm được cổ tay thì được chọn kiểu. Người giỏi có một đòn chính và một đường lui: toproll không ăn thì chìm xuống hook. Press mạnh nhất ở cuối trận, và phải có vai nằm sau tay.</p>'
    ] },
    suc: { title: 'Sức từ đâu ra', t: [
      '<p>Không phải từ bắp tay. Từ <b>cổ tay, ngón tay, và lưng</b>. Cái bắp tay to giữ góc khuỷu, còn thân người mới là thứ kéo.</p>',
      '<p>Giữ khuỷu gập, đừng để tay duỗi ra. Kéo đối thủ <b>về phía mình</b> trước, rồi mới đè xuống. Đè ngang ngay từ đầu là lỗi của mọi quán nước.' + C('toproll', 'Kéo trước') + '</p>',
      '<p>Gân lớn chậm hơn cơ. Ba tháng đầu cơ đã khỏe mà gân khuỷu thì chưa, nên người mới hay đau mặt trong khuỷu. Một tuần đấu bàn một, hai lần là đủ. Các buổi còn lại tập cổ tay, ngón tay với dây hoặc tạ nhẹ.</p>'
    ] },
    ban: { title: 'Cái bàn', t: [
      '<p>Bàn thi đấu có hai <b>đệm khuỷu</b>, hai <b>đệm chạm</b>, hai cọc nắm. Người ta đứng, không ngồi, vì đứng thì chân góp được sức.</p>',
      '<p>Bàn cà phê thì trơn, thấp, và không có vạch nào. Khuỷu trượt là mất tư thế. Muốn thử cho đàng hoàng thì tới nơi có bàn thật.</p>',
      '<p>Thi đấu chia theo <b>hạng cân</b>, và theo <b>tay trái, tay phải</b> riêng. Một giải lớn ở Việt Nam chia nam thành 57, 63, 70, 78, 86 và trên 86 ký.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Tìm câu lạc bộ <b>vật tay</b> ở Hà Nội, TP.HCM và nhiều tỉnh, thường tập nhờ trong phòng gym.</li><li>Nói rõ mình mới. Người cũ sẽ cho bạn nắm tay chậm trước.</li><li>Khởi động khuỷu, cổ tay, vai mười phút.</li></ul>',
      '<p>Buổi đầu đừng đấu hết sức. Đẩy sáu phần, học giữ cổ tay thẳng. Thua nhiều là chuyện bình thường. Tiến Đạt cũng bắt đầu bằng một chuỗi thua.</p>',
      '<p>Giải trong nước ngày một nhiều: IFA Việt Nam cuối tháng 12/2025, giải sức mạnh ở SECC TP.HCM tháng 8/2026 có cả khách quốc tế, Hà Nội mở rộng tháng 10/2026. Muốn đăng ký thì hỏi ban tổ chức có hạng cho người mới không.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Toproll, hook, press</b>: kéo ngón, cuộn trong, ép vai.</li><li><b>Pin</b>: đè chạm, thắng.</li><li><b>Peg</b>: cọc nắm.</li></ul>',
      '<ul><li><b>Elbow foul</b>: lỗi nhấc khuỷu.' + C('khuyu', 'Xem') + '</li><li><b>Strap</b>: dây buộc tay.' + C('tuot', 'Xem') + '</li><li><b>Cup</b>: gập cổ tay vào trong.</li></ul>',
      '<ul><li><b>Pronation</b>: xoay sấp cẳng tay, linh hồn của toproll.' + C('toproll', 'Xem') + '</li><li><b>King’s move</b>: ngả người ra sau, tay gần duỗi, để cầm cự.</li><li><b>Break arm position</b>: tư thế gãy tay.' + C('nguy', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi vô địch căng tin. Ở câu lạc bộ, tôi thua một người nhẹ hơn mười lăm ký.', order: ['antoan', 'luat', 'don', 'suc', 'ban', 'batdau', 'thuatngu'],
      notes: { antoan: 'Câu đầu tiên họ dạy: nhìn tay mình. Tôi tưởng họ đùa.', don: 'Anh ấy không khỏe hơn. Anh ấy cầm được ngón tay tôi.' } },
    { id: 'tap-ta', name: 'Người tập tạ', icon: '🏋️', intro: 'Tôi đẩy ngực trăm ký. Cổ tay tôi thì như cọng bún.', order: ['suc', 'don', 'antoan', 'luat', 'ban', 'batdau', 'thuatngu'],
      notes: { suc: 'Bắt đầu với tạ nhẹ như ngày đầu vào phòng. Gân không biết bạn đẩy ngực bao nhiêu.', antoan: 'Người khỏe mà mới là người dễ gãy nhất. Chính sức mình vặn mình.' } },
    { id: 'chi-em', name: 'Người nữ chơi vật tay', icon: '💪', intro: 'Các anh cười. Rồi các anh xếp hàng xin đấu lại.', order: ['don', 'antoan', 'luat', 'suc', 'batdau', 'ban', 'thuatngu'],
      notes: { don: 'Toproll không cần tay to. Cần ngón tay dai.', batdau: 'Hỏi trước câu lạc bộ có chị em tập không, và giải có hạng nữ không.' } },
    { id: 'bac-si', name: 'Bác sĩ chấn thương', icon: '🩺', intro: 'Tôi gặp ca này sau Tết, sau tiệc công ty, sau trận bóng.', order: ['antoan', 'suc', 'luat', 'ban', 'don', 'batdau', 'thuatngu'],
      notes: { antoan: 'Nghe tiếng “rắc” ở cánh tay thì không nắn, không xoa. Cố định rồi đi viện.', suc: 'Đau mặt trong khuỷu quá hai tuần là phải nghỉ và đi khám.' } },
    { id: 'tho-ho', name: 'Người lao động', icon: '🧱', intro: 'Tay tôi xách vữa mười năm. Hóa ra nó đang tập.', order: ['suc', 'batdau', 'antoan', 'luat', 'don', 'ban', 'thuatngu'],
      notes: { suc: 'Cẳng tay có sẵn. Phải học kỹ thuật, không thì vẫn thua cậu văn phòng.', batdau: 'Một cái bàn, hai người. Môn này không hỏi mình làm nghề gì.' } }
  ],
  close: { title: 'Lời kết: trở lại Hồ Gươm', verb: 'nắm', t: [
    '<p>Một người thua hoài. Rồi bỏ. Rồi quay lại.' + C('tamnam', '▸ Tám năm') + '</p>',
    '<p>Huy chương thì đẹp. Nhưng chỗ tôi thích là tháng 11/2024, khi chưa có gì cả. Một người làm công trình cả ngày, tối đến lại đặt khuỷu lên bàn.</p>',
    '<p>Bàn tay của bạn nhớ nhiều hơn bạn nghĩ. Chỉ cần đừng bỏ nó lại phía sau vai.' + C('dung', '▸ Tay trước ngực') + '</p>'
  ], challenge: [
    '<p>Bấm “Tư thế đúng” rồi “Tư thế nguy hiểm”. Nhìn hình dưới phải: bàn tay nằm đâu so với vai?</p>',
    '<p>Nắm tay một người bạn, đẩy ba phần sức, chỉ giữ cổ tay thẳng trong hai mươi giây. Không ai cần thắng.</p>',
    '<p>Nghĩ về một thứ bạn từng bỏ vì phải đi làm. Tuần này, đặt lại khuỷu lên bàn một buổi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đừng vật tay hết sức khi đã uống rượu bia, khi chưa khởi động, hay để “thử xem ai hơn”.</li><li>Không quay mặt đi, không xoay vai qua bàn tay. Tay ra ngoài vai thì thả ngay.</li><li>Trẻ em và tuổi đang lớn: xương chưa cứng, đừng cho đấu hết sức.</li><li>Nghe tiếng “rắc”, cánh tay đau dữ hoặc cổ tay không nhấc lên được: cố định, đi cấp cứu, không nắn.</li></ul>',
  next: [
    ['Kéo co', 'Cùng một câu hỏi, nhiều người hơn.'],
    ['Tập tạ', 'Cho cổ tay thôi làm mắt xích yếu.'],
    ['Quay lại', 'Thứ bạn từng bỏ vẫn còn ở đó.']
  ]
};
window.GUIDE.deep = {
  antoan: [
    ['Phép tính: cánh tay chịu lực vặn bao nhiêu', '<div class="calc">hai người ghì nhau ở bàn tay: giả sử 30 kg lực, tức chừng 300 N<br>cẳng tay từ khuỷu tới bàn tay: 0,33 m<br>lực vặn lên xương cánh tay: 300 × 0,33 ≈ 100 N·m</div><p>Cỡ lực người ta dùng để siết ốc bánh xe ô tô. Khi tay ở trước ngực, cơ ngực và lưng chia bớt. Khi tay bị bỏ lại sau vai, xương gánh gần hết. Con số 30 kg là giả định.</p>']
  ],
  don: [
    ['Phép tính: vì sao kéo ngón tay lại thắng', '<div class="calc">lực đặt ở lòng bàn tay, cách cổ tay 7 cm: 200 N × 0,07 = 14 N·m<br>lực đặt ở đầu ngón, cách cổ tay 15 cm: 200 N × 0,15 = 30 N·m</div><p>Cùng một sức kéo, đẩy được tay đối thủ ra tới đầu ngón là cổ tay họ phải gánh gấp đôi. Đó là toàn bộ bí mật của toproll. Các số đo là ước lượng cho một bàn tay người lớn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Đông Âu, Trung Á, Mỹ, Canada</b>. Ở Việt Nam, video vật tay có rất đông người xem, và câu lạc bộ mọc lên cùng phòng gym.</p>',
    '<p>Tháng 8/2026, giải ở SECC TP.HCM có Dmytro Mocherniuk thắng hạng mở. Nguyễn Triệu Vỹ thắng hạng 70 ký <b>cả hai tay</b>.</p>',
    '<p>Khi xem, đừng nhìn bắp tay. Nhìn <b>cổ tay</b>: cổ tay ai ngửa ra trước, người đó đang thua. Rồi nhìn khoảng cách giữa bàn tay và ngực: ai kéo được về phía mình thì đang giữ thế.</p>'
  ],
  events: [
    ['Vô địch thế giới lần thứ 50', '22 – 30/8/2027', 'Sudbury, Canada', 'trang của Team Canada Armwrestling'],
    ['IFA Việt Nam', 'năm 2025 vào 26 – 28/12; lịch sau chưa thấy công bố', 'Việt Nam', 'tin thể thao VTV'],
    ['Giải mở rộng Hà Nội', 'năm 2026 vào tháng 10; lịch 2027 chưa thấy công bố', 'Hà Nội', 'trang các câu lạc bộ vật tay Hà Nội']
  ]
};
})();
