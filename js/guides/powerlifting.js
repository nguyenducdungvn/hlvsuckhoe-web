/* Nội dung bài "Powerlifting cho người mới" – khung ở js/guide.js, minh họa ở stage-powerlifting.js
   Viết 22/12/2026. Kết quả TP.HCM 17/5/2026 theo OpenPowerlifting; luật, lịch sử theo Wikipedia; lịch 2027 theo Liên đoàn Powerlifting quốc tế. Các mức tập là gợi ý. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'powerlifting-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: gần tám lần thân mình', t: [
    '<p>TP.HCM, 17/5/2026, giải tuyển chọn quốc gia. Một người phụ nữ nặng <b>44,3 kg</b> bước vào dưới thanh đòn 142,5 kg. Chị ngồi xuống. Chị đứng lên.' + C('doanlan', 'Xem cả ngày của chị') + '</p>',
    '<p>Tên chị là Đoàn Thị Lan. Hết ngày, ba lần nâng tốt nhất cộng lại được <b>352,5 kg</b>. Bao xi măng 50 kg thì đó là bảy bao, và chị nhẹ hơn một bao.</p>',
    '<p>Cùng hôm ấy, người nâng nặng nhất, Dương Hoàng Hiệp, đạt tổng 827,5 kg. Anh nặng 123,7 kg, tức chừng 6,7 lần thân mình. Tính theo cách ấy thì chị Lan khỏe hơn. Môn này có công thức để so hai người khác cỡ như vậy.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không cãi được', t: [
    '<p>Không ai chấm điểm đẹp xấu. Thanh đòn lên, hoặc không lên. Có hôm tôi thấy điều đó <b>dễ chịu</b> lạ lùng.</p>',
    '<p>Phòng thi ồn ào tới lúc người nâng chạm tay vào đòn. Rồi im. Rồi cả phòng hét giúp một người lạ. Đối thủ cũng hét.</p>',
    '<p>Bạn không thi với người bên cạnh nhiều bằng thi với <b>cuốn sổ</b> của mình ba tháng trước. Cuốn sổ không khen, nhưng nó nhớ.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: ba bài, mỗi bài ba lần', t: [
      '<ol><li><b>Gánh đùi</b>.' + C('ganh', 'Xem') + '</li><li><b>Nằm đẩy</b>.' + C('namday', 'Xem') + '</li><li><b>Kéo đất</b>.' + C('keodat', 'Xem') + '</li></ol><p>Lấy lần tốt nhất của mỗi bài, cộng lại. Ai tổng cao hơn trong hạng cân thì thắng.</p>',
      '<p>Mỗi bài được nâng <b>ba lần</b>. Hỏng cả ba lần ở một bài thì không có tổng. Ba trọng tài, mỗi người một đèn: hai đèn trắng là được.</p>',
      '<p>Có hai kiểu thi: <b>classic</b> chỉ có đai lưng, bó gối kiểu ống; <b>equipped</b> mặc áo quần bó rất cứng, giúp nâng thêm hàng chục ký. Xem số kỷ lục thì nhớ hỏi kiểu nào.</p>'
    ] },
    ganhdui: { title: 'Gánh đùi', t: [
      '<p>Vác đòn trên lưng, ngồi xuống tới khi <b>nếp hông thấp hơn đầu gối</b>, rồi đứng lên.' + C('ganh', 'Xem') + '</p>',
      '<p>Chưa đủ sâu là lỗi hay gặp nhất.' + C('chuasau', 'Xem') + ' Tập với đòn không, quay video ngang, tới khi mười lần như một.</p>',
      '<p>Hít đầy bụng trước khi xuống, giữ, đứng qua đoạn khó mới thở ra. Gối đi theo hướng mũi chân. Người có huyết áp cao: đừng nín thở nâng nặng, hỏi bác sĩ trước.</p>'
    ] },
    namday: { title: 'Nằm đẩy', t: [
      '<p>Hạ đòn chạm ngực, <b>đứng yên</b>, chờ lệnh, rồi đẩy.' + C('namday', 'Xem') + '</p>',
      '<p>Nảy đòn trên ngực thì lên dễ, nhưng ở giải là hỏng.' + C('nayta', 'Xem') + '</p>',
      '<p>Từ 2023, luật thêm: khi đòn chạm ngực, khuỷu phải xuống ít nhất <b>ngang khớp vai</b>. Trước đó có người ưỡn lưng cao tới mức đòn chỉ đi vài phân. Mạng xã hội cười, rồi luật sửa.</p>'
    ] },
    keodat: { title: 'Kéo đất', t: [
      '<p>Từ sàn, kéo tới khi đứng thẳng. Bài đơn giản nhất để hiểu, và là bài cuối ngày, khi ai cũng mệt.' + C('keodat', 'Xem') + '</p>',
      '<p>Hai kiểu đều được: <b>chân hẹp</b>' + C('keohep', 'Xem') + ' và <b>chân rộng</b>.' + C('keorong', 'Xem') + '</p>',
      '<p>Lưng giữ nguyên một dáng từ đầu tới cuối. Nếu nó đổi dáng giữa đường thì hôm nay nặng quá rồi. Đòn đi sát ống chân, vì vậy người ta mang tất dài. Không phải để cho đẹp.</p>'
    ] },
    kehoach: { title: 'Ba tháng đầu', t: [
      '<p>Tuần ba buổi, mỗi buổi hai bài, <b>3 hiệp × 5 lần</b>. Bắt đầu bằng đòn không, 20 kg.</p>',
      '<p>Mỗi buổi thêm 2,5 kg nếu cả năm lần đều đẹp. Hiệp nào cũng nên còn dư sức làm thêm <b>hai lần</b> nữa.</p>',
      '<p>Rồi sẽ có hôm không thêm được. Bình thường. Bớt mười phần trăm, tập lại một tuần. Ngủ và ăn đủ đạm giải quyết được nhiều hơn một chương trình mới tải trên mạng.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Phòng tập có <b>khung gánh</b> với thanh chặn hai bên.</li><li>Giày đế cứng, phẳng. Đừng mang giày chạy.</li><li>Một người biết chỉnh động tác.</li></ul>',
      '<p>Ba buổi đầu chỉ học dáng. Đặt thanh chặn thấp hơn điểm thấp nhất của bạn hai phân: hỏng thì ngồi xuống, để đòn nằm lại trên đó.</p>',
      '<p>Muốn thử giải: tìm giải phong trào của câu lạc bộ. Lần đầu, chọn mức mở màn mà bạn làm được <b>ba lần</b> trong một ngày xấu trời. Mục tiêu là chín lần nâng, chín lần đèn trắng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Squat, bench, deadlift</b>: gánh đùi, nằm đẩy, kéo đất.</li><li><b>Total</b>: tổng ba bài.</li><li><b>1RM</b>: mức nặng nhất nâng được một lần.</li></ul>',
      '<ul><li><b>Rack</b>: lệnh cất tạ, cũng là cái giá đỡ.</li><li><b>Lockout</b>: duỗi thẳng ở cuối.</li><li><b>Sumo</b>: kéo chân rộng.' + C('keorong', 'Xem') + '</li></ul>',
      '<ul><li><b>GL points</b>: điểm quy đổi để so người khác hạng cân.</li><li><b>RPE</b>: tự chấm độ nặng từ 1 tới 10.</li><li><b>Classic, equipped</b>: có hay không có đồ bó trợ lực.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Đòn không thôi đã 20 kg. Không ai nói trước với tôi điều đó.', order: ['batdau', 'ganhdui', 'namday', 'keodat', 'kehoach', 'luat', 'thuatngu'],
      notes: { batdau: 'Hỏi mượn thanh nhỏ 10 kg. Không ai cười. Thật.', kehoach: 'Tuần đầu tôi thấy quá nhẹ. Tuần tám tôi hiểu vì sao.' } },
    { id: 'phu-nu', name: 'Chị em', icon: '💪', intro: 'Tôi sợ to như đàn ông. Ba năm rồi, tôi vẫn đang chờ.', order: ['ganhdui', 'kehoach', 'keodat', 'batdau', 'namday', 'luat', 'thuatngu'],
      notes: { ganhdui: 'Thứ thay đổi trước tiên là cầu thang. Nó ngắn lại.', kehoach: 'Đừng nhìn cân thể trọng. Nhìn cuốn sổ.' } },
    { id: 'dan-the-hinh', name: 'Dân thể hình', icon: '🏋️', intro: 'Tôi tập cho cơ đẹp. Ở đây không ai hỏi cơ nào, chỉ hỏi bao nhiêu.', order: ['luat', 'namday', 'ganhdui', 'keodat', 'kehoach', 'batdau', 'thuatngu'],
      notes: { namday: 'Dừng một nhịp trên ngực, tôi mất mười ký. Hóa ra mười ký ấy là của cái lò xo.', luat: 'Chín lần nâng trong một ngày. Nghe ít, cho tới lần thứ bảy.' } },
    { id: 'nguoi-lon-tuoi', name: 'Người ngoài năm mươi', icon: '🧓', intro: 'Tôi không cần nặng. Tôi cần đứng dậy khỏi ghế thấp mà không ai phải đỡ.', order: ['batdau', 'ganhdui', 'keodat', 'kehoach', 'namday', 'luat', 'thuatngu'],
      notes: { batdau: 'Khám trước, nhất là huyết áp và cột sống. Rồi ngồi xuống đứng lên với cái ghế.', kehoach: 'Mỗi buổi thêm một ký thôi. Tôi không vội.' } },
    { id: 'nguoi-do', name: 'Người đứng đỡ tạ', icon: '🤝', intro: 'Tôi đứng sau, hai tay chờ sẵn, và mong mình vô dụng suốt buổi.', order: ['namday', 'ganhdui', 'batdau', 'keodat', 'luat', 'kehoach', 'thuatngu'],
      notes: { namday: 'Hỏi trước: định làm mấy lần, khi nào thì tôi cầm vào.', keodat: 'Bài này không ai đỡ. Nặng quá thì đặt xuống, đừng cố.' } }
  ],
  close: { title: 'Lời kết: chị Lan bước vào dưới đòn', verb: 'nâng', t: [
    '<p>Trở lại TP.HCM. Trên lưng chị là hơn ba người bằng chị.' + C('doanlan', '▸ Xem lại') + '</p>',
    '<p>Bao nhiêu ký thì tôi không biết chị đã bắt đầu từ đâu. Tôi chỉ biết thanh đòn nào cũng nặng hai mươi ký như nhau, trước khi người ta lắp thêm gì vào.</p>',
    '<p>Hai mươi ký ấy đang nằm ở phòng tập gần nhà bạn. Nó không đi đâu cả. Nó kiên nhẫn hơn tôi.' + C('ganh', '▸ Gánh đùi') + '</p>'
  ], challenge: [
    '<p>Xem lại hai lần gánh, chỉ nhìn vạch vàng, đoán đèn trắng hay đỏ trước khi đèn sáng.</p>',
    '<p>Ngồi xuống đứng lên không tạ mười lần, nhờ người nhà quay ngang. Nếp hông có qua đầu gối không?</p>',
    '<p>Mua một cuốn sổ. Ghi ngày, bài, số ký, số lần. Sáu tuần sau mở lại trang đầu.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đau lưng, thoát vị, bệnh tim, huyết áp cao, đang mang thai: hỏi bác sĩ trước.</li><li>Gánh và nằm đẩy phải có thanh chặn hai bên hoặc người đỡ.</li><li>Nằm đẩy một mình không có thanh chặn: đừng khóa đầu đòn, để còn nghiêng cho đĩa rơi ra.</li><li>Đau nhói ở khớp hay lưng thì dừng ngay buổi đó.</li><li>Đừng thử mức nặng nhất trong ba tháng đầu.</li></ul>',
  next: [
    ['Cử tạ', 'Hai kiểu đưa tạ qua đầu, và là môn Olympic.'],
    ['Tập tạ cho người mới', 'Năm động tác nền, không cần thi.'],
    ['Thể hình', 'Cùng phòng tập, khác câu hỏi.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Phép tính: ai khỏe hơn ai', '<div class="calc">Đoàn Thị Lan: 352,5 ÷ 44,3 = 7,96 lần<br>Nguyễn Khắc Hoài: 652,5 ÷ 73,1 = 8,93 lần<br>Dương Hoàng Hiệp: 827,5 ÷ 123,7 = 6,69 lần</div><p>Chia cho cân nặng thì người nhẹ luôn có lợi, và nam nữ khác nhau. Vì vậy giải dùng <b>GL points</b>, công thức riêng cho nam và nữ. Hôm ấy chị Lan được 103,88 điểm, cao nhất trong các nữ.</p>']
  ],
  kehoach: [
    ['Bảng: mười hai tuần gánh đùi', '<table class="mini"><tr><td>Tuần 1, 2</td><td>20 kg</td><td>học dáng</td></tr><tr><td>Tuần 4</td><td>chừng 30 kg</td><td>5 lần đẹp</td></tr><tr><td>Tuần 8</td><td>chừng 45 kg</td><td>bắt đầu phải nghỉ lâu</td></tr><tr><td>Tuần 12</td><td>chừng 55 kg</td><td>ghi sổ, ăn mừng</td></tr></table><p>Ước lượng cho người lớn khỏe mạnh cỡ trung bình. Bạn chậm hơn cũng đúng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Mỹ</b>, châu Âu, và rất nhiều ở mạng xã hội. Liên đoàn quốc tế có từ 1972, giải nữ từ 1980.</p>',
    '<p>Đây <b>không phải</b> môn Olympic, hay bị nhầm với cử tạ. Nó có ở World Games, đại hội của các môn ngoài Olympic. Paralympic thì có nằm đẩy từ 1984; Lê Văn Công đã đưa huy chương vàng môn ấy về Việt Nam ở Rio 2016.</p>',
    '<p>Xem giải thì nhìn <b>ba cái đèn</b>, rồi đoán lần nâng tới họ gọi bao nhiêu ký. Phần hay nhất là bài kéo đất cuối cùng: ai cũng biết mình cần đúng bao nhiêu để thắng.</p>'
  ],
  events: [
    ['Cúp Đông Á và Đông Nam Á', '27/2 – 3/3/2027', 'Bạch Sa, Hải Nam, Trung Quốc', 'trang của liên đoàn quốc tế'],
    ['Vô địch thế giới Classic', '4 – 12/6/2027', 'Sun City, Nam Phi', 'phát trực tiếp trên YouTube của liên đoàn quốc tế (thường lệ)'],
    ['Vô địch châu Á', '1 – 10/12/2027', 'Tashkent, Uzbekistan', 'trang của liên đoàn châu Á'],
    ['Giải trong nước', 'tùy năm; 2026 là 17/5', 'TP.HCM và nơi khác', 'kết quả từng người trên OpenPowerlifting']
  ]
};
})();
