/* Nội dung bài "Karate cho người mới" – khung ở js/guide.js, minh họa ở stage-karate.js
   Viết 22/12/2026. Luật theo WKF Kumite Competition Rules 2024; Asiad 2026 theo Nhân Dân, VietnamNet, An ninh Thủ đô; lịch 2027 theo WKF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'karate-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba người, một nhịp', t: [
    '<p>Nhật Bản, chiều 22/9/2026. Ba cô gái mặc võ phục trắng bước ra thảm: Nguyễn Ngọc Trâm, Bùi Ngọc Nhi, Hoàng Thị Thu Uyên. Họ không đánh ai. Họ đi một bài quyền, <b>cùng một lúc</b>.' + C('kata', 'Xem ba người') + '</p><p>Năm trọng tài, năm phiếu. Huy chương vàng Asiad đầu tiên của Việt Nam ở kỳ đại hội này.</p>',
    '<p>Báo Nhân Dân kể Thu Uyên bước vào thi khi một bên gối đang sưng. Nhìn bài quyền, bạn không đoán ra ai trong ba người là chị.' + C('lechnhip', 'Nếu lệch một nhịp') + '</p>',
    '<p>Karate có hai nửa. Một nửa là <b>kata</b>, đánh với không khí mà phải thật như có người. Nửa kia là <b>kumite</b>, đánh với người mà phải dừng lại như đánh với không khí. Hiểu được chỗ ngược đời ấy là hiểu môn này.' + C('vua', 'Cú đấm biết dừng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cú đấm dừng sát da', t: [
    '<p>Nắm đấm lao tới mặt đối thủ, hết tốc độ, rồi <b>dừng</b>. Cách da chưa tới hai phân. Tay áo kêu “phạch” một tiếng, tóc người kia bay lên.' + C('vua', 'Nhìn gần') + '</p>',
    '<p>Đấm mạnh thì ai tập cũng được. Đấm mạnh rồi dừng đúng chỗ mới là karate. Quá một chút là phạm lỗi, thiếu một chút là không ai thấy.' + C('qua', 'Quá tay') + C('xa', 'Dừng quá xa') + '</p>',
    '<p>Người Nhật có chữ <i>zanshin</i>: đánh xong rồi mà tâm vẫn còn ở đó, chưa quay đi, chưa ăn mừng. Trọng tài karate chấm cả chuyện ấy. Đấm trúng rồi quay lưng cười là có thể mất điểm.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật đối kháng trong một phút', t: [
      '<ul><li>Trận người lớn: nam <b>3 phút</b>, nữ 2 phút, đồng hồ dừng khi trọng tài hô dừng.</li><li>Hơn <b>8 điểm</b> thì thắng luôn.</li><li>Thảm vuông 8 mét. Bước ra ngoài là lỗi.</li></ul><p>' + C('dam', 'Đòn một điểm') + '</p>',
      '<p>Mỗi lần có người ghi điểm, trọng tài hô dừng, hai người về vạch, rồi đánh tiếp. Vì vậy karate trông như nhiều trận rất ngắn nối nhau. Nhiều pha xong trong nửa giây.</p>',
      '<p>Lỗi chia theo nhóm: chạm quá mạnh, ra khỏi thảm, né đánh, ôm giữ, và một lỗi lạ là <i>mubobi</i>: tự đưa mình vào chỗ nguy hiểm, không phòng thủ. Karate phạt cả người không biết giữ mình.</p>'
    ] },
    diem: { title: 'Ba mức điểm: 1, 2, 3', t: [
      '<ul><li><b>Yuko</b>, 1 điểm: đấm.' + C('dam', 'Xem') + '</li><li><b>Waza-ari</b>, 2 điểm: đá vào thân.' + C('than', 'Xem') + '</li><li><b>Ippon</b>, 3 điểm: đá vào đầu' + C('dau', 'Xem') + ' hoặc đánh khi đối thủ đã ngã.' + C('nga', 'Xem') + '</li></ul>',
      '<p>Trọng tài tìm sáu thứ trong một đòn: dáng đúng, tinh thần đúng, lực dứt khoát, tâm chưa rời, đúng lúc, đúng khoảng cách. Thiếu một thứ, cờ không giơ.</p>',
      '<p>Đòn ghi điểm nhiều nhất vẫn là cú đấm một điểm, vì nó ngắn và khó đọc. Cú đá đầu ba điểm đẹp, nhưng chân nhấc lên là cả thế giới biết. Nhìn tỷ số 2 – 1 của một trận chung kết, đừng nghĩ là nghèo nàn.' + C('dau', 'Đá đầu') + '</p>'
    ] },
    kiemsoat: { title: 'Dừng tay: phần khó nhất', t: [
      '<p>Đấm vào mặt được tính khi dừng trong khoảng <b>2 cm</b>. Đá vào đầu: 5 cm. Chạm mạnh làm người kia bị thương thì bạn thua.' + C('vua', 'Đúng chỗ') + '</p>',
      '<p>Từ 16 tuổi được chạm nhẹ ngoài da khi đấm. Dưới 14 tuổi không được chạm mặt, đòn tay phải cách 5 cm, đòn chân cách 10 cm. Vì vậy trẻ em tập karate thể thao khá an toàn, nếu lớp giữ đúng luật.' + C('qua', 'Quá tay thì sao') + '</p>',
      '<p>Chỗ này làm karate thua một phiếu ở Tokyo 2020: chung kết nam trên 75 kg, người đá ngất đối thủ bị xử thua vì quá mạnh. Nhiều người xem không hiểu nổi. Người trong nghề thì hiểu, và vẫn cãi nhau tới giờ.</p>'
    ] },
    senshu: { title: 'Mười bốn giây cuối', t: [
      '<p>Hòa điểm thì sao? Ai ghi điểm <b>trước tiên</b> trong trận thì thắng. Quyền ấy gọi là <b>senshu</b>.' + C('senshu', 'Vào tình huống') + '</p>',
      '<p>Người có senshu chỉ cần hòa, nên hay chạy. Luật chặn lại: dưới 15 giây mà bị phạt vì né đánh, lùi khỏi thảm, ôm giữ thì <b>mất senshu</b>.' + C('senshu', 'Xem cái giá') + '</p>',
      '<p>Không ai có senshu thì đếm ippon, rồi waza-ari, rồi năm trọng tài phất cờ. Vì vậy điểm đầu tiên của trận đáng giá hơn một điểm. Võ sĩ giỏi thường rất cẩn thận trong ba mươi giây đầu, rồi bung.</p>'
    ] },
    kata: { title: 'Kata: đánh nhau với người vô hình', t: [
      '<p>Kata là bài quyền cố định, từng bước đã có từ nhiều đời. Thi một người hoặc ba người. Hai bên đi lần lượt, trọng tài chọn bên hơn.' + C('kata', 'Xem ba người') + '</p>',
      '<p>Muốn chấm thử, nhìn ba thứ: <b>chân</b> đứng xuống có chắc không, <b>hông</b> có quay trước tay không, và lúc <b>chậm</b> có còn căng không. Người mới nhanh ở mọi chỗ. Người giỏi biết chậm ở đâu.</p>',
      '<p>Ở vòng tranh huy chương, đội ba người phải diễn thêm phần <i>bunkai</i>: giải nghĩa bài quyền bằng cách đánh thật với nhau. Lúc đó khán giả mới thấy mỗi cái xoay tay kỳ lạ kia là để làm gì.' + C('lechnhip', 'Lệch một nhịp') + '</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Cần một bộ võ phục trắng, không cần dẻo sẵn. Ba tháng đầu là đứng, đấm, đỡ, và <b>thở</b>. Trẻ em bắt đầu được từ 5 – 6 tuổi, người năm mươi vẫn học được.</p>',
      '<ul><li>Hỏi lớp dạy hệ phái nào. Phổ biến có Shotokan, Goju-ryu, Shito-ryu, Wado-ryu.</li><li>Có hệ đánh thật tới thân như Kyokushin. Khác nhiều với luật trong bài này.</li><li>Dự thử một buổi: thầy có sửa từng người không, có bắt trẻ đấm nhau không găng không.</li></ul>',
      '<p>Đấm vào không khí nghìn lần mà duỗi thẳng khuỷu hết cỡ sẽ đau khuỷu. Giữ lại một chút, để cơ dừng chứ đừng để khớp dừng. Đứng tấn thấp quá sớm thì đau gối: đầu gối nên cùng hướng với mũi chân.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Kumite</b>: đối kháng. <b>Kata</b>: bài quyền.</li><li><b>Dojo</b>: võ đường.</li><li><b>Hajime</b>: bắt đầu. <b>Yame</b>: dừng.</li><li><b>Osu, oss</b>: tiếng chào, tùy hệ phái.</li></ul>',
      '<ul><li><b>Tsuki</b>: đấm. <b>Mawashi-geri</b>: đá vòng.' + C('than', 'Xem') + '</li><li><b>Senshu</b>: ưu tiên ghi điểm trước.' + C('senshu', 'Xem') + '</li><li><b>Jogai</b>: ra khỏi thảm.</li></ul>',
      '<ul><li><b>Kiai</b>: tiếng hét dồn hơi. Không phải để dọa, mà để bụng cứng lại đúng lúc.</li><li><b>Kime</b>: điểm dừng, chỗ toàn thân siết lại.' + C('vua', 'Xem') + '</li><li><b>Hantei</b>: trọng tài phất cờ quyết định.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con trai tôi thích đấm. Tôi muốn có người dạy cháu dừng.', order: ['kiemsoat', 'batdau', 'kata', 'luat', 'diem', 'senshu', 'thuatngu'],
      notes: { kiemsoat: 'Đọc phần này trước rồi hãy đăng ký. Đây là thứ cháu mang về nhà được.', batdau: 'Hỏi thầy: cháu đánh đau bạn thì thầy làm gì?' } },
    { id: 'vo-si', name: 'Võ sĩ kumite', icon: '🥋', intro: 'Ba phút. Có khi cả trận chỉ quyết định trong một bước chân.', order: ['senshu', 'diem', 'kiemsoat', 'luat', 'batdau', 'kata', 'thuatngu'],
      notes: { senshu: 'Có senshu rồi là đầu óc bắt đầu tính toán. Đó là lúc dễ thua nhất.', diem: 'Tôi sống bằng cú đấm một điểm. Ba điểm là quà.' } },
    { id: 'kata', name: 'Người đi quyền', icon: '🌊', intro: 'Bài quyền tôi đi mười năm rồi. Tháng trước mới hiểu một bước.', order: ['kata', 'kiemsoat', 'batdau', 'luat', 'diem', 'senshu', 'thuatngu'],
      notes: { kata: 'Tập ba người thì đừng nhìn nhau. Nghe hơi thở của người đứng giữa.', batdau: 'Tuổi nào cũng đi quyền được. Tôi có học trò bảy mươi.' } },
    { id: 'trong-tai', name: 'Trọng tài', icon: '🚩', intro: 'Tôi có nửa giây để thấy sáu thứ.', order: ['diem', 'kiemsoat', 'luat', 'senshu', 'kata', 'batdau', 'thuatngu'],
      notes: { diem: 'Tôi nhìn hông trước. Tay nhanh mà hông không đi thì không có đòn.', kiemsoat: 'Người bị đấm ôm mặt chưa chắc bị đau. Giả đau cũng bị phạt.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Hai người nhảy tới một cái, trọng tài hô dừng. Tôi chưa kịp thấy gì.', order: ['luat', 'diem', 'senshu', 'kiemsoat', 'kata', 'batdau', 'thuatngu'],
      notes: { luat: 'Nhìn tay trọng tài: chỉ xuống là một, chỉ ngang là hai, chỉ lên là ba.', kata: 'Xem kata thì tắt tiếng bình luận, nghe tiếng áo.' } }
  ],
  close: { title: 'Lời kết: trở lại thảm đấu', verb: 'xem', t: [
    '<p>Ba năm trước, chị Trâm là em út của đội vô địch Asiad. Lần này chị là chị cả, dắt hai em mới vào. Tấm vàng ở lại, người đổi.' + C('kata', '▸ Xem lại ba người') + '</p>',
    '<p>Giờ bạn biết tay trọng tài chỉ đâu là mấy điểm, biết vì sao người đang hòa lại chạy. Thử lại hàng “Dừng tay”, tìm đúng hai phân ấy.' + C('vua', '▸ Dừng sát da') + '</p>',
    '<p>Chữ <i>karate</i> ngày nay viết là “tay không”. Không vũ khí, đúng. Nhưng nhiều võ sư đọc chữ <i>không</i> ấy theo nghĩa khác: đấm hết sức mà trong lòng không muốn làm đau ai.' + C('kata', '▸ Một bài quyền nữa') + '</p>'
  ], challenge: [
    '<p>Đứng trước tường, đấm chậm rồi dừng khi nắm tay cách tường 2 cm. Mười lần. Rồi nhanh dần. Đừng để chạm.</p>',
    '<p>Rủ hai người, cùng đứng lên ngồi xuống năm lần, không đếm thành tiếng. Quay video xem ai lệch.</p>',
    '<p>Xem một trận kumite, bấm giờ từng pha từ lúc “hajime” tới “yame”. Trung bình bao nhiêu giây?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đấu tập phải có găng, bảo vệ răng, ống chân. Trẻ em thêm mũ và giáp thân.</li><li>Bị đấm hay đá vào đầu mà choáng, buồn nôn, lơ mơ: nghỉ ngay, đi khám, không đấu lại trong ngày.</li><li>Đừng đấm tường, đập gạch để “luyện tay”. Khớp ngón không lành như cũ đâu.</li></ul>',
  next: [
    ['Taekwondo, karate, vovinam: khác nhau ở đâu', 'Ba bộ võ phục, ba cách nghĩ về cú đá.'],
    ['Đứng tấn mà không đau gối', 'Góc nào an toàn, bao lâu là đủ.'],
    ['Bài quyền đầu tiên', 'Hai mươi bước, học trong hai tuần.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Con số: đòn nào đáng đánh?', '<div class="calc">Giả sử đấm trúng 25%, đá thân 14%, đá đầu 7%.<br>Mỗi lần ra đòn được: đấm 0,25 · đá thân 0,28 · đá đầu 0,21 điểm.</div><p>Gần bằng nhau. Bảng điểm được nghĩ ra để không đòn nào át hẳn đòn nào. Khả năng trúng ở đây là ví dụ, mỗi người một khác.</p>']
  ],
  kata: [
    ['Lịch sử: từ hòn đảo nhỏ', '<p>Karate sinh ra ở <b>Okinawa</b>, từ môn “te” của người đảo cộng với võ Trung Hoa. Tháng 6/1922, ông thầy giáo Gichin Funakoshi biểu diễn ở Kodokan, nhà của judo, trước mặt Kano. Từ đó Tokyo biết tới karate. Ông mượn luôn hệ đai của judo.</p><p>Tên cũ nghĩa là “tay Trung Hoa”. Năm 1933 người ta đổi sang một chữ đọc giống hệt nhưng nghĩa là “tay không”.</p>']
  ],
  kiemsoat: [
    ['Tranh luận: không đánh thật thì có phải võ?', '<p class="debate"><b>Một bên:</b> không chịu đòn thật thì ra đường sẽ bỡ ngỡ; các hệ đánh thật sinh ra vì vậy. <b>Bên kia:</b> chính vì dừng được nên mới tập được cả đời, tập được với trẻ con, và mai vẫn đi làm. Cả hai đều đúng, tùy bạn cần gì.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Nhật Bản</b>, rồi tới Pháp, Tây Ban Nha, Ý, Ai Cập, Iran. Ở <b>Việt Nam</b>, nhà văn hóa và trường học tỉnh nào cũng dễ có lớp.</p>',
    '<p>Karate vào Olympic đúng một lần, Tokyo 2020, rồi vắng ở Paris và cũng không có ở Los Angeles 2028. Vì vậy với võ sĩ karate, Asiad và giải thế giới là đỉnh cao.</p>',
    '<p>Kata đồng đội nữ là nội dung Việt Nam giữ vàng hai kỳ Asiad liền: Hàng Châu 2023 và Nhật Bản 2026. Đằng sau là một dòng chảy dài, từ Nguyễn Hoàng Ngân, người từng được gọi là nữ hoàng kata, tới các học trò của chị.</p>'
  ],
  events: [
    ['Vòng loại vô địch thế giới', '8–10/10/2027 (dự kiến)', 'Rabat, Ma Rốc', 'kênh YouTube của WKF'],
    ['Vô địch thế giới, vòng chung kết', '11–14/11/2027 (dự kiến)', 'Milan – Bergamo, Ý', 'kênh YouTube của WKF'],
    ['Karate 1 Premier League', 'Istanbul 29–31/1, Rome 11–14/3, Astana 7–9/5, Rabat 4–6/6/2027', 'bốn chặng', 'kênh YouTube của WKF'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do']
  ]
};
})();
