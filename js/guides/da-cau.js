/* Nội dung bài "Đá cầu cho người mới" – khung ở js/guide.js, minh họa ở stage-da-cau.js
   Viết 22/12/2026. Hagen 2026 theo VOV, Công an TP.HCM; luật theo bản luật đá cầu lưu hành ở Việt Nam và Seasia; hai cách tính điểm khác nhau được ghi rõ. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'da-cau-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có lưới', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bảy trận chung kết ở Hagen', t: [
    '<p>Hagen, nước Đức, 30/8/2026. Giải đá cầu vô địch thế giới. Việt Nam vào chung kết bảy nội dung và <b>thắng cả bảy</b>.' + C('hagen', 'Xem bảng huy chương') + '</p><p>Trò chơi của sân trường, giờ ra chơi, có vua của nó. Và vua là mình.</p>',
    '<p>Hơn 150 người từ 13 nước và vùng lãnh thổ. Ở đơn nam, Hồ Phước Sang thắng Kevin Or của Hồng Kông 2 – 0. Trung Quốc đứng thứ hai với một huy chương vàng.' + C('hagen', 'Xem lại') + '</p>',
    '<p>Rất ít môn thể thao mà người Việt có thể nói câu “cả thế giới đang đuổi theo mình”. Vậy mà hỏi mười người thì chín người chỉ nhớ đá cầu là đứng vòng tròn tâng cho khỏi rơi. Bài này đi từ cái vòng tròn ấy tới tấm lưới.' + C('trong', 'Tâng một quả') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: giữ cho nó đừng rơi', t: [
    '<p>Vòng tròn năm người, một quả cầu. Không ai thắng, không ai thua. Cả nhóm chỉ có một việc: đừng để nó chạm đất.' + C('trong', 'Tâng má trong') + '</p>',
    '<p>Rồi có tấm lưới, và mọi thứ đảo ngược. Bây giờ bạn muốn nó rơi, ở phía bên kia. Người đứng quay lưng về lưới, chân vung qua đầu, quả cầu cắm xuống. Bàn chân làm việc của bàn tay.' + C('cup', 'Xem cú cúp') + '</p>',
    '<p>Quả cầu tự nói cho bạn biết mình đá đúng hay sai. Trúng đế thì tiếng “tách” gọn, cầu lên thẳng. Trúng lông thì nó lảo đảo bay sang nhà hàng xóm. Ít dụng cụ nào thật thà như vậy.</p>'
  ] },
  blocks: {
    tang: { title: 'Bốn chỗ để tâng', t: [
      '<ul><li><b>Má trong</b> bàn chân: dễ nhất, học trước.' + C('trong', 'Xem') + '</li><li><b>Đùi</b>: đỡ cầu cao, đưa nó về trước mặt.' + C('dui', 'Xem') + '</li><li><b>Mu bàn chân</b>: cứu cầu thấp.' + C('mu', 'Xem') + '</li><li><b>Ngực</b>: chặn cầu tới nhanh.' + C('nguc', 'Xem') + '</li></ul><p>Tay và cánh tay thì <b>không được</b>.</p>',
      '<p>Tâng má trong: gối mở sang bên, cổ chân khóa cứng, bàn chân nâng lên <b>ngang như cái khay</b>. Chờ cầu rơi tới ngang gối mới đón. Đón sớm quá thì cầu bay ra trước.' + C('trong', 'Xem khay chân') + '</p>',
      '<p>Đùi và ngực dùng để <b>hãm</b>, chân dùng để <b>đẩy</b>. Chạm một cho êm, chạm hai cho đúng chỗ. Người giỏi nhìn thảnh thơi vì chạm một của họ đã đặt cầu đúng nơi chân sẽ tới.' + C('hai', 'Hai chạm') + '</p>'
    ] },
    cau: { title: 'Vì sao quả cầu bay lạ vậy', t: [
      '<p>Đế nặng, lông nhẹ. Đá kiểu gì nó cũng tự xoay cho <b>đế đi trước</b>.</p><p>Nó bay lên nhanh, rồi bỗng chậm lại, rồi rơi gần như thẳng đứng.' + C('so', 'So với quả bóng') + '</p>',
      '<p>Quả cầu thi đấu nặng khoảng <b>14 gram</b>, cao khoảng 13 cm. Nhẹ mà cản gió nhiều, nên đá mạnh gấp đôi không xa gấp đôi.' + C('so', 'Xem hai đường bay') + '</p>',
      '<p>Vì cầu chậm lại rất nhanh, một cú đá bổng cho đối thủ nhiều thời gian hơn bạn nghĩ. Muốn ăn điểm thì phải đánh từ gần lưới, khi cầu chưa kịp chậm. Tất cả chiến thuật của môn này nằm trong câu đó.' + C('cup', 'Đánh gần lưới') + '</p>'
    ] },
    luat: { title: 'Có lưới thì tính thế nào', t: [
      '<ul><li>Sân dài <b>11,88 m</b>, rộng <b>6,1 m</b>, giống sân cầu lông đôi hụt hai đầu.</li><li>Lưới nam cao <b>1,60 m</b>, nữ <b>1,50 m</b>.</li><li>Cầu rơi bên nào, bên kia được điểm.</li></ul>',
      '<p>Một người chỉ được chạm <b>hai lần liên tiếp</b>.' + C('hai', 'Đúng luật') + C('ba', 'Chạm lần ba') + ' Đá đôi và đồng đội, mỗi bên có tối đa <b>bốn chạm</b> rồi phải đưa cầu sang.</p><p>Thắng hai trong ba hiệp.</p>',
      '<p>Mỗi nơi tính điểm một kiểu: có bản luật 21 điểm, hiệp ba 15 điểm và tối đa 17; có bản theo luật quốc tế để cả ba hiệp 21. Trước khi chơi giải, đọc điều lệ của <b>đúng giải đó</b>. Phần không đổi là cách biệt hai điểm và lệnh cấm dùng tay.' + C('ba', 'Lỗi ba chạm') + '</p>'
    ] },
    cong: { title: 'Cú cúp và người chắn', t: [
      '<p>Đòn đẹp nhất: đứng quay lưng về lưới, vung chân qua đầu, đập cầu <b>cắm xuống</b> sân bên kia.' + C('cup', 'Xem') + '</p>',
      '<p>Bên kia chống bằng cách nhảy lên, ưỡn ngực chắn sát lưới.' + C('chan', 'Xem chắn') + ' Người tấn công thấy ngực chắn thì đổi sang bỏ nhỏ qua đầu.' + C('nho', 'Bỏ nhỏ') + '</p>',
      '<p>Đây là oẳn tù tì ba bước: cúp mạnh thắng người đứng lùi, chắn thắng cúp mạnh, bỏ nhỏ thắng người chắn. Chỉ có một đòn thì sau năm điểm là bị bắt bài.' + C('cup', 'Cúp') + C('chan', 'Chắn') + C('nho', 'Bỏ nhỏ') + '</p>'
    ] },
    tap: { title: 'Bốn tuần từ 3 quả lên 30 quả', t: [
      '<ol><li>Tuần 1: thả cầu bằng tay, đá một cái, <b>bắt lại</b>. 50 lần.</li><li>Tuần 2: đá hai cái rồi bắt.</li><li>Tuần 3: năm cái liền.</li><li>Tuần 4: đổi chân, xen đùi.</li></ol>',
      '<p>Đừng đếm kỷ lục, hãy đếm <b>độ cao</b>. Cầu lên ngang mặt là đẹp. Cao quá đầu thì khó đoán, thấp hơn ngực thì vội. Mười quả đều tay hơn ba mươi quả chạy theo cầu.' + C('trong', 'Xem độ cao') + '</p>',
      '<p>Có người tập cùng thì đứng cách ba mét, mỗi người hai chạm: một đỡ, một trả. Bài này dạy luôn luật hai chạm mà không cần lưới. Chân yếu tập một phần ba số lần, vì cầu không hỏi bạn thuận chân nào.' + C('hai', 'Xem hai chạm') + '</p>'
    ] },
    dungcu: { title: 'Cầu, giày và chỗ chơi', t: [
      '<p>Một quả cầu, một đôi giày đế bằng, một khoảng trống bằng cái chiếu. Hết. Đây là lý do nó sống trong mọi sân trường.</p>',
      '<p>Cầu lông gà đế nhựa mềm, vài nghìn đồng, là đủ để tâng. Tập lưới thì dùng loại thi đấu bốn lông, đế cao su, nặng chừng 14 gram. Cầu nhẹ quá gặp gió là chịu.</p>',
      '<p>Không có lưới thì căng một sợi dây ngang ngực người lớn. Chơi ngoài trời, chọn lúc lặng gió. Sàn đá hoa ướt mồ hôi rất trơn, và cú cúp là lúc bạn đứng một chân.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Tâng</b>: đá giữ cầu trên không.' + C('trong', 'Xem') + '</li><li><b>Phát</b>: đá mở đầu.</li><li><b>Chạm</b>: một lần cầu đụng người.' + C('hai', 'Xem') + '</li></ul>',
      '<ul><li><b>Cúp</b>: vung chân qua đầu đánh cắm xuống.' + C('cup', 'Xem') + '</li><li><b>Chắn</b>: nhảy lên cản bằng ngực.' + C('chan', 'Xem') + '</li><li><b>Bỏ nhỏ</b>: đưa nhẹ sát lưới.' + C('nho', 'Xem') + '</li></ul>',
      '<ul><li><b>Vạch tấn công</b>: cách lưới 1,98 m.</li><li><b>Kiến tử</b>: tên Hán Việt của trò này ở Trung Quốc (jianzi).</li><li><b>ISF</b>: Liên đoàn đá cầu quốc tế, lập ở Hà Nội năm 1999.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người tâng được ba quả', icon: '🪶', intro: 'Ba quả là kỷ lục của tôi. Quả thứ tư luôn thuộc về bụi cây.', order: ['tang', 'tap', 'cau', 'dungcu', 'luat', 'cong', 'thuatngu'],
      notes: { tang: 'Khay chân phẳng, thế thôi. Cầu bay ra trước là khay đang nghiêng.', tap: 'Đá một cái rồi bắt. Nghe trẻ con nhưng đó là bài tập đúng.' } },
    { id: 'dan-van-phong', name: 'Dân văn phòng', icon: '🏢', intro: 'Bốn giờ chiều, sân sau công ty, sáu người mang giày da.', order: ['dungcu', 'tang', 'luat', 'tap', 'cong', 'cau', 'thuatngu'],
      notes: { dungcu: 'Để sẵn một đôi giày đế bằng dưới bàn. Giày da và cú cúp không hợp nhau.', luat: 'Vòng tròn thì khỏi luật. Có lưới thì thống nhất hai chạm trước khi cãi nhau.' } },
    { id: 'phu-huynh', name: 'Phụ huynh, thầy cô', icon: '🏫', intro: 'Con tôi cần kiểm tra đá cầu. Tôi cần ai đó dạy tôi trước.', order: ['tang', 'dungcu', 'tap', 'luat', 'cau', 'cong', 'thuatngu'],
      notes: { tang: 'Cho trẻ buộc cầu vào sợi dây cầm tay, đá hoài không phải nhặt.', cong: 'Khoan dạy cú cúp. Ngã ngửa là tai nạn thật.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '📺', intro: 'Tôi chỉ định xem một điểm. Cú cúp đầu tiên làm tôi ngồi lại cả trận.', order: ['luat', 'cong', 'cau', 'tang', 'tap', 'dungcu', 'thuatngu'],
      notes: { luat: 'Đếm chạm theo họ: một, hai, sang. Nhìn ra ngay ai đang khó.', cong: 'Nhìn người chắn trước, rồi mới nhìn người đá.' } },
    { id: 'cau-long', name: 'Người chơi môn khác', icon: '🏸', intro: 'Tôi chơi cầu lông mười năm. Hóa ra tôi chưa từng dùng tới bàn chân.', order: ['cau', 'cong', 'luat', 'tang', 'tap', 'dungcu', 'thuatngu'],
      notes: { cau: 'Đường cầu quen lắm: nhanh, chậm, rơi thẳng.', cong: 'Bỏ nhỏ và đập đều có ở đây, chỉ khác là làm bằng chân.' } }
  ],
  close: { title: 'Lời kết: trở lại Hagen', verb: 'đá', t: [
    '<p>Bảy trận chung kết, bảy lần quốc ca. Xem lại, và nhớ rằng mỗi người trong số họ từng tâng được đúng ba quả.' + C('hagen', '▸ Bảy vàng') + '</p>',
    '<p>Họ thắng bằng thứ bạn vừa học: chạm một cho êm, chạm hai cho đúng chỗ.' + C('hai', '▸ Hai chạm') + '</p>',
    '<p>Liên đoàn thế giới của môn này được lập ở Hà Nội. Quả cầu thì có ở mọi hàng tạp hóa. Giữa hai thứ ấy là một cái sân, và chiều nay sân đang trống.' + C('trong', '▸ Tâng một quả') + '</p>'
  ], challenge: [
    '<p>Trên hình, bấm Cúp rồi Chắn rồi Bỏ nhỏ. Đòn nào thắng đòn nào?</p>',
    '<p>Tâng mười quả mà cầu không lần nào cao quá đầu.</p>',
    '<p>Hai người, không lưới, mỗi người đúng hai chạm. Giữ được 20 lượt qua lại. Quay phim để kiểm tra có ai lén chạm lần ba.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Khởi động háng, gối, cổ chân ít nhất năm phút. Động tác mở gối hay làm căng cơ háng.</li><li>Sàn khô, không sỏi. Lau mồ hôi rơi trên sàn.</li><li>Cú cúp chỉ tập khi đã đứng vững một chân, trên thảm hoặc cỏ, có người trông.</li><li>Cầu bay ra đường thì <b>để đó</b>, nhìn xe rồi hãy nhặt. Dặn trẻ câu này trước mọi câu khác.</li></ul>',
  next: [
    ['Cú cúp từng bước', 'Từ đá lăng thấp tới vung qua đầu.'],
    ['Đá đôi: ai đứng đâu', 'Bốn chạm chia cho hai người.'],
    ['Cầu mây', 'Người anh em họ dùng quả bóng đan, cũng cấm tay.']
  ]
};
window.GUIDE.deep = {
  cau: [
    ['Cơ chế: quả cầu và quả bóng cùng tốc độ', '<div class="calc">sức cản tăng theo bình phương tốc độ<br>khi rơi đều: sức cản = trọng lượng<br>giả định cầu rơi đều ở khoảng 6 m/giây<br>→ lúc rời chân 12 m/giây, sức cản gấp (12 ÷ 6)² = 4 lần trọng lượng</div><p>Bốn lần trọng lượng kéo ngược lại, nên nó khựng ngay. Con số 6 m/giây là giả định để tính, không phải số đo của quả cầu thi đấu.</p>']
  ],
  luat: [
    ['Lịch sử: từ sân đình tới liên đoàn', '<p>Đá cầu ở Việt Nam thường được kể là có từ thế kỷ 11; mốc này theo truyền thống và khó kiểm chứng. Có giấy tờ rõ ràng thì: Liên đoàn đá cầu quốc tế lập ngày 11/11/1999 tại Hà Nội, giải thế giới đầu tiên ở Újszász, <b>Hungary</b>, năm 2000, và môn này vào SEA Games 22 năm 2003 trên sân nhà.</p>'],
    ['Tranh luận: vì sao mạnh nhất mà ít được thi', '<p class="debate"><b>Phía tiếc:</b> đây là mỏ vàng của Việt Nam mà SEA Games hiếm khi có. <b>Phía kia:</b> nước chủ nhà chọn môn, và một môn mà một nước thắng bảy trên chín nội dung thì khó thuyết phục nước khác bỏ tiền vào. Muốn đá cầu lớn lên, có khi Việt Nam phải dạy cho đối thủ giỏi hơn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Việt Nam, Trung Quốc, Hồng Kông</b>. Ở châu Âu có <b>Đức, Hungary</b>.</p><p>Trong nước, đá cầu có ở giờ thể dục, công viên, hội khỏe và Đại hội Thể thao toàn quốc.</p>',
    '<p>Năm 2025 thế giới thi giải đồng đội, Việt Nam lấy hai huy chương vàng. Năm 2026 thi đủ chín nội dung ở Đức, lấy bảy. Trò này rẻ và cần ít chỗ, nên nó bám rễ ở nơi sân nhỏ, trường đông.</p>',
    '<p>Đại hội Thể thao toàn quốc lần thứ 10 cuối năm 2026 có mười nội dung đá cầu ở TP.HCM. Tôi chưa tìm được ngày và nơi của giải thế giới 2027, nên bảng dưới để trống phần đó cho trung thực.</p>'
  ],
  events: [
    ['Giải vô địch thế giới', 'chưa thấy công bố cho 2027', 'năm 2026 ở Hagen, Đức', 'tìm “shuttlecock world championship” trên YouTube'],
    ['Vô địch quốc gia, giải trẻ', 'hằng năm', 'luân phiên các tỉnh', 'theo lịch của Cục Thể dục thể thao'],
    ['Hội khỏe Phù Đổng', 'theo năm học', 'các trường, các tỉnh', 'tới sân trường xem tận mắt']
  ]
};
})();
