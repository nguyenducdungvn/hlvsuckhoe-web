/* Nội dung bài "Khúc côn cầu cho người mới: một cây gậy, hai mặt sân" – khung ở js/guide.js, minh họa ở stage-khuc-con-cau.js
   Viết 22/12/2026. Luật rút gọn theo IIHF (trên băng) và FIH (trên cỏ). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'khuc-con-cau-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một phút bốn mươi mốt giây', t: [
    '<p>Milano, ngày 22/2/2026. Chung kết Olympic, Mỹ và Canada hòa 1 – 1, vào hiệp phụ. Jack Hughes, người vừa bị gậy đánh gãy răng trong trận, nhận đường chuyền và đưa cái đĩa cao su đen lọt qua chân thủ môn.</p><p>Hiệp phụ mới chạy <b>1 phút 41 giây</b>. Trận đấu hết ngay lập tức.' + C('ot', 'Xem bàn thắng') + '</p>',
    '<p>Canada sút nhiều hơn hẳn: thủ môn Mỹ Connor Hellebuyck cản 41 cú, bên kia Jordan Binnington cản 26. Đây là huy chương vàng nam đầu tiên của Mỹ kể từ đúng ngày 22/2/1980, trận “Phép màu trên băng” thắng Liên Xô.' + C('ot', 'Hiệp phụ 3 đấu 3') + '</p>',
    '<p>Sút nhiều hơn mười lăm quả mà vẫn thua: ở môn nào chuyện đó cũng có, nhưng ở khúc côn cầu trên băng nó gần như là thường ngày. Bài này đi qua hai môn chung một cái tên, và hỏi vì sao mặt sân khác đi thì cả trò chơi khác theo.' + C('ot', 'Bàn thắng vàng') + C('vong', 'Sang sân cỏ') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: trượt và lăn', t: [
    '<p>Trên băng, người đi 40 km/h mà gần như không có tiếng bước chân. Trên cỏ, quả bóng nhỏ dính vào đầu gậy như có nam châm. Hai kiểu đẹp khác nhau: một bên là <b>lướt</b>, một bên là <b>khéo</b>.' + C('bang', 'Sân băng') + C('co', 'Sân cỏ') + '</p>',
    '<p>Khúc côn cầu trên băng hay ở chỗ quyết định nhanh hơn suy nghĩ. Sân kín, puck dội vào thành rồi quay lại, không có bóng chết. Trên cỏ thì ngược lại, đẹp ở những đường chuyền phẳng cắt chéo cả sân.</p>',
    '<p>Cây gậy làm bàn tay dài thêm hơn một mét, và cướp đi cảm giác da chạm bóng. Mọi kỹ thuật của hai môn này là cố lấy lại cảm giác ấy.</p>'
  ] },
  blocks: {
    haimon: { title: 'Hai môn, một cái tên', t: [
      '<table class="mini"><tr><th></th><th>Trên băng</th><th>Trên cỏ</th></tr><tr><td>Người</td><td>6, kể cả thủ môn</td><td>11</td></tr><tr><td>Đánh vào</td><td>đĩa cao su (puck)</td><td>bóng cứng</td></tr><tr><td>Thời gian</td><td>3 × 20 phút</td><td>4 × 15 phút</td></tr><tr><td>Va người</td><td>được, có luật</td><td>không</td></tr></table><p>' + C('bang', 'Xem sân băng') + C('co', 'Xem sân cỏ') + '</p>',
      '<p>Sân băng 60 × 26 m có thành cao bao quanh, puck dội vào vẫn chơi. Sân cỏ 91,4 × 55 m bằng sân bóng đá hẹp, mặt cỏ nhân tạo tưới nước để bóng lăn nhanh.</p><p>Gậy trên cỏ chỉ được dùng <b>mặt phẳng</b>, bên trái; mặt tròn chạm bóng là lỗi. Không có gậy cho người thuận tay trái.' + C('chan', 'Lỗi chạm chân') + '</p>',
      '<p>Ở Anh, Ấn Độ, Pakistan, Úc nói “hockey” là trên cỏ. Ở Canada, Mỹ, Nga là trên băng. Nên khi đọc tin, nhìn tên nước trước. Tiếng Việt có hai chữ “trên băng” và “trên cỏ”, rõ hơn cả tiếng Anh.</p>'
    ] },
    vietvi: { title: 'Trên băng: việt vị và icing', t: [
      '<p>Hai vạch xanh chia sân làm ba khu. Đội tấn công không được vào khu của đối phương <b>trước puck</b>.' + C('vietvi', 'Xem việt vị') + '</p><p>Đánh puck một mạch từ nửa sân mình tới tận cuối sân bên kia mà không ai chạm: <b>icing</b>, kéo về tranh puck trước cửa nhà mình.' + C('icing', 'Xem icing') + '</p>',
      '<p>Cả hai luật đều dừng trận bằng một pha <b>tranh puck</b> (face-off): trọng tài thả đĩa giữa hai người. Đội phạm icing còn không được thay người, phải đánh tiếp khi đang mệt.' + C('icing', 'Vì sao icing đau') + '</p>',
      '<p>Việt vị trên băng chỉ xét vạch và puck, không xét hậu vệ như bóng đá. Người tấn công được giữ một mũi giày chạm vạch để “ở lại hợp lệ”, nên mới có cảnh trượt dang chân ngang vạch xanh rất đẹp mắt.' + C('vietvi', 'Nhìn chỗ vạch xanh') + '</p>'
    ] },
    ca: { title: 'Trên băng: 45 giây một ca', t: [
      '<p>Không ai trượt cả trận. Mỗi nhóm vào sân khoảng <b>45 giây</b>, dốc hết sức, rồi nhảy qua thành ra nghỉ. Nhóm khác vào ngay, trận không dừng.' + C('doi', 'Xem thay ca') + '</p>',
      '<p>Một đội có bốn nhóm tiền đạo và ba cặp hậu vệ. Ngôi sao chơi khoảng 20 phút mỗi trận, tính gộp từ hơn hai mươi lần vào sân. Thay ca sai lúc, đối phương thoát xuống một mình một thủ môn.' + C('doi', 'Bốn nhóm luân phiên') + '</p>',
      '<p>45 giây gần với giới hạn của nước rút: qua mốc đó tốc độ tụt thấy rõ. Trong nghỉ hai ba phút, cơ thể nạp lại phần lớn năng lượng tức thời. Cả môn này là một bài tập biến tốc kéo dài hai tiếng rưỡi.</p>'
    ] },
    phat: { title: 'Phạt người, chơi hơn người', t: [
      '<p>Ngáng chân, giữ người, đánh gậy cao: ra ghế phạt ngồi <b>2 phút</b>. Đội kia được chơi hơn người, gọi là <b>power play</b>.' + C('phat', 'Xem power play') + '</p>',
      '<p>Lỗi nhỏ thì thủng lưới là người bị phạt được ra. Lỗi 5 phút thì ngồi đủ, thủng mấy bàn cũng chịu. Đội thiếu người đứng thành hình vuông, che đường chuyền ngang trước khung thành.' + C('phat', 'Nhìn hình vuông') + '</p>',
      '<p>Còn đánh nhau? Ở giải NHL Bắc Mỹ, hai người đánh nhau bị phạt 5 phút rồi chơi tiếp, một tập quán cũ đang giảm dần. Ở Olympic và giải IIHF, đánh nhau là bị đuổi. Trên cỏ thì có thẻ xanh (2 phút), vàng (ít nhất 5 phút), đỏ.</p>'
    ] },
    co: { title: 'Trên cỏ: vòng sút và phạt góc ngắn', t: [
      '<p>Bàn thắng chỉ tính khi bóng được đội tấn công chạm <b>trong vòng sút</b>, hình chữ D trước khung thành.' + C('vong', 'Hợp lệ') + C('ngoai', 'Không tính') + '</p><p>Bóng chạm <b>chân</b> là lỗi. Trong vòng sút thì thành phạt góc ngắn.' + C('chan', 'Bóng chạm chân') + '</p>',
      '<p><b>Phạt góc ngắn</b> là thứ đáng chờ nhất: bóng đẩy từ biên ngang ra ngoài vòng, hãm lại, rồi vẩy vào lưới. Đội phòng ngự chỉ được năm người sau vạch. Từ lúc đẩy tới lúc sút khoảng hai giây.' + C('goc', 'Xem phạt góc ngắn') + '</p>',
      '<p>Cú <b>drag-flick</b> kéo lê bóng trên đầu gậy gần hai mét rồi mới vẩy, nên bóng được tăng tốc lâu và bay cao mà vẫn hợp luật, trong khi cú đánh thẳng đầu tiên phải thấp hơn 46 cm. Một người giỏi drag-flick có thể quyết định cả giải.' + C('goc', 'Đếm hai giây') + '</p>'
    ] },
    antoan: { title: 'Muốn thử thì thử thế nào', t: [
      '<p><b>Trên băng</b>: tới sân băng trong trung tâm thương mại, học đứng, ngã, phanh trước đã. Đội mũ, đeo găng.</p><p><b>Trên cỏ</b>: mượn gậy ở câu lạc bộ, đánh bóng tập mềm. Nhớ ba thứ: <b>bảo vệ răng, ống chân, găng tay</b>.</p><p>' + C('co', 'Sân cỏ, bắt đầu từ chuyền phẳng') + '</p>',
      '<p>Ngã trên băng: gập gối, ngồi xuống một bên hông, nắm tay lại để không bị giày cứa. Đừng chống tay thẳng ra sau, đó là cách gãy cổ tay nhanh nhất.</p><p>Trẻ em chơi trên băng: nhiều nước cấm va người trước 13 – 14 tuổi.</p>',
      '<p>Jack Hughes mất răng trong trận chung kết vì cầu thủ chuyên nghiệp chỉ bắt buộc kính che mắt, không bắt buộc che cả mặt. Người chơi phong trào nên dùng lưới hoặc kính che kín mặt. Từ vài mùa nay, thêm nhiều giải bắt buộc <b>bảo vệ cổ</b> sau những tai nạn vì lưỡi giày.' + C('ot', 'Trận đấu ấy') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Puck</b>: đĩa cao su, nặng khoảng 160 gam, được làm lạnh để không nảy.</li><li><b>Icing</b>: phá puck từ xa.</li><li><b>Power play</b>: chơi hơn người.</li><li><b>Vòng sút</b>: vùng chữ D trên sân cỏ.</li></ul>',
      '<ul><li><b>Face-off</b>: tranh puck.</li><li><b>Hat-trick</b>: ba bàn một người, khán giả ném mũ xuống băng.</li><li><b>Push, hit, flick</b>: đẩy, đánh, vẩy bóng trên cỏ.</li></ul>',
      '<ul><li><b>Five-hole</b>: khe giữa hai chân thủ môn, đúng chỗ Hughes đưa puck qua.</li><li><b>Plus/minus</b>: hiệu số bàn khi một người có mặt trên sân.</li><li><b>Shootout</b>: trên cỏ là chạy một mình từ 23 m, có 8 giây.</li></ul><p>' + C('ot', 'Xem five-hole') + '</p>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Tôi không thấy cái đĩa đâu cả. Mọi người reo thì tôi reo theo.', order: ['haimon', 'vietvi', 'ca', 'phat', 'co', 'antoan', 'thuatngu'],
      notes: { haimon: 'Đừng tìm puck. Nhìn hướng vai của người trượt, puck sẽ ở đó.', vietvi: 'Nhớ một câu: puck qua vạch xanh trước, người qua sau.' } },
    { id: 'thu-mon', name: 'Thủ môn', icon: '🥅', intro: 'Bốn mươi mốt lần đúng. Người ta sẽ nhớ một lần sai.', order: ['phat', 'co', 'vietvi', 'haimon', 'ca', 'antoan', 'thuatngu'],
      notes: { phat: 'Power play nguy hiểm vì đường chuyền ngang: tôi phải trượt hết khung thành trước khi puck tới.', co: 'Phạt góc ngắn, tôi mặc giáp như trên băng và nằm chắn cả chiều ngang.' } },
    { id: 'nguoi-viet', name: 'Người chơi ở Việt Nam', icon: '🏙️', intro: 'Nước mình có mùa đông đâu. Vậy mà tối thứ Năm nào chúng tôi cũng ra sân băng.', order: ['antoan', 'haimon', 'ca', 'co', 'vietvi', 'phat', 'thuatngu'],
      notes: { antoan: 'Đồ bảo hộ cũ mua lại từ người nước ngoài về nước, giá mềm hơn nhiều. Mũ thì mua mới.', co: 'Sân cỏ nhân tạo bóng đá bảy người là chơi được bản rút gọn.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi không chỉ đạo cầu thủ. Tôi chỉ đạo thời gian họ có mặt trên sân.', order: ['ca', 'phat', 'vietvi', 'co', 'haimon', 'antoan', 'thuatngu'],
      notes: { ca: 'Người mệt thêm mười giây trên sân đắt hơn người dở mười giây.', vietvi: 'Icing xảy ra khi nhóm đã kiệt sức. Và luật bắt đúng nhóm ấy đánh tiếp.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '⚙️', intro: 'Một mặt gần như không ma sát, một mặt tưới nước cho bớt ma sát. Tôi thích cả hai.', order: ['haimon', 'co', 'ca', 'vietvi', 'phat', 'antoan', 'thuatngu'],
      notes: { haimon: 'Gậy trên băng uốn cong như cung khi đập xuống mặt băng trước puck. Lực bật ấy mới là thứ đẩy puck đi 160 km/h.', co: 'Drag-flick là kéo dài quãng đường tăng tốc. Cùng lực, đi xa hơn thì nhanh hơn.' } }
  ],
  close: { title: 'Lời kết: trở lại Milano', verb: 'xem', t: [
    '<p>Sau trận, người ta phỏng vấn Hughes với cái miệng thiếu răng và chiếc huy chương trên cổ. Nụ cười ấy có lẽ là tấm ảnh hợp với môn này nhất.' + C('ot', '▸ Xem lại bàn thắng') + '</p>',
    '<p>Xem lại pha ghi bàn, lần này nhìn khoảng trống: ba đấu ba, sân rộng gần gấp đôi cho mỗi người, và một hậu vệ Canada đứng sai nửa bước.' + C('ot', '▸ Nhìn khoảng trống') + '</p>',
    '<p>Vì sao sút ít hơn vẫn thắng? Vì mỗi trận chỉ có vài bàn, một thủ môn hay có thể gánh cả đội, và hiệp phụ chỉ cần một lần đúng. Trên cỏ cũng vậy, chỉ khác là “một lần đúng” thường đến từ phạt góc ngắn.' + C('ot', '▸ Trên băng') + C('goc', '▸ Trên cỏ') + '</p>'
  ], challenge: [
    '<p>Lấy cây chổi và đồng xu trên sàn gạch, đẩy đồng xu qua giữa hai chân ghế. Rồi thử với quả bóng tennis trên cỏ. Cái nào khó hơn?</p>',
    '<p>Xem một hiệp trên băng, bấm giờ mười ca của cùng một người. Trung bình bao nhiêu giây?</p>',
    '<p>Ghi số cú sút và số bàn của năm trận. Đội sút nhiều hơn thắng mấy trận?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Va đầu rồi choáng, nhức đầu, buồn nôn: ra khỏi sân, không chơi lại trong ngày.</li><li>Bị lưỡi giày cứa: ấn chặt vết thương bằng vải sạch, gọi 115 nếu ở cổ hoặc máu phun.</li><li>Răng rơi: cầm phần thân răng, đừng chà chân răng, ngâm sữa, tới nha sĩ trong vòng một giờ.</li></ul>',
  next: [
    ['Học trượt băng trong năm buổi', 'Đứng, ngã, phanh, lùi, rồi mới cầm gậy.'],
    ['Ấn Độ và Pakistan: hai cường quốc sân cỏ', 'Vì sao họ thống trị rồi mất ngôi khi có cỏ nhân tạo.'],
    ['Para ice hockey', 'Ngồi trên xe trượt, hai gậy ngắn, tốc độ không kém.']
  ]
};
window.GUIDE.deep = {
  haimon: [
    ['Cơ chế: vì sao mặt sân quyết định luật chơi', '<div class="calc">Người trượt băng nước rút: khoảng 40 km/h, chạy trên cỏ: khoảng 30 km/h.<br>Sân băng mỗi người ngoài thủ môn: 1.560 m² ÷ 10 ≈ 156 m².<br>Hiệp phụ 3 đấu 3: 1.560 ÷ 6 ≈ 260 m².<br>Sân cỏ: 5.027 m² ÷ 20 ≈ 251 m².</div><p>Trên băng vừa nhanh hơn vừa chật hơn, nên va chạm là khó tránh và phải có luật cho nó. Hiệp phụ ba người thì rộng ngang sân cỏ.</p>'],
    ['Lịch sử: hai lần chia tay', '<p>Trò đánh bóng bằng gậy cong có từ Ai Cập, Hy Lạp cổ. Bản sân cỏ được viết luật ở các câu lạc bộ quanh London những năm 1870. Lính Anh mang nó tới Ấn Độ; mang tới Canada thì gặp mùa đông, và trận trong nhà đầu tiên có ghi chép diễn ra ở Montreal ngày 3/3/1875, dùng một miếng gỗ dẹt thay bóng để khỏi văng vào khán giả.</p>']
  ],
  ca: [
    ['Số liệu: hai môn theo con số', '<table class="mini"><tr><th></th><th>Trên băng</th><th>Trên cỏ</th></tr><tr><td>Bàn mỗi trận</td><td>khoảng 5 – 6</td><td>khoảng 4 – 5</td></tr><tr><td>Tốc độ sút</td><td>140 – 170 km/h</td><td>100 – 130 km/h</td></tr><tr><td>Thời gian một người trên sân</td><td>12 – 25 phút</td><td>40 – 60 phút</td></tr><tr><td>Quãng đường</td><td>5 – 8 km trượt</td><td>8 – 10 km chạy</td></tr></table><p>Khoảng thường gặp ở trình độ cao, làm tròn.</p>']
  ],
  phat: [
    ['Tranh luận: đánh nhau trên băng', '<p class="debate"><b>Phía giữ:</b> đó là van xả, có luật ngầm, ngăn những trò chơi xấu bằng gậy còn nguy hiểm hơn. <b>Phía bỏ:</b> Olympic và châu Âu cấm mà trận vẫn hay; đấm vào đầu là chấn động não, không phải truyền thống. Số vụ đánh nhau ở NHL đã giảm mạnh so với những năm 1980.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Trên băng</b>: Canada, Mỹ, Phần Lan, Thụy Điển, Séc, Thụy Sĩ. <b>Trên cỏ</b>: Hà Lan, Đức, Bỉ, Úc, Ấn Độ, Argentina. Tính cả số người chơi và hâm mộ, sân cỏ nằm trong những môn lớn nhất thế giới nhờ Nam Á.</p><p><b>Việt Nam</b> có cả hai: đội tuyển trên cỏ dự giải Tứ hùng ở Singapore tháng 5/2026, và một cộng đồng nhỏ chơi trên băng ở Hà Nội, TP.HCM.</p>',
    '<p>TP.HCM có liên đoàn hockey từ 2020 và học viện từ 2024. Đội tuyển đang được huấn luyện viên Hàn Quốc Kim Jung-chul dẫn dắt. Môn này có trong SEA Games ở cả bản sân cỏ lẫn bản trong nhà, tùy nước chủ nhà.</p>',
    '<p>Hà Lan có 18 triệu dân và hàng trăm nghìn người chơi hockey trên cỏ, câu lạc bộ nào cũng có quán cà phê của phụ huynh. Tháng 8/2026, họ và Bỉ cùng tổ chức World Cup: Đức vô địch nam lần thứ tư, Argentina thắng Hà Lan ở loạt shootout nữ.</p>'
  ],
  events: [
    ['Vô địch thế giới trên băng (nam)', 'giữa tháng 5 – 30/5/2027', 'Düsseldorf và Mannheim, Đức', 'kênh YouTube “IIHF Worlds” (đoạn hay); đài có bản quyền'],
    ['NHL, vòng tranh cúp Stanley', 'tháng 4 – tháng 6 hằng năm', 'Bắc Mỹ', 'kênh YouTube “NHL” có đoạn hay mỗi trận'],
    ['Vô địch châu Âu trên cỏ', '28/7–8/8/2027 (dự kiến)', 'London', 'nền tảng trực tuyến của EuroHockey'],
    ['Pro League trên cỏ', 'tháng 12 – tháng 6', 'nhiều nước', 'ứng dụng và trang “Watch.Hockey” của FIH'],
    ['Khúc côn cầu ở Việt Nam', 'quanh năm', 'TP.HCM, Hà Nội', 'trang của Liên đoàn Hockey TP.HCM; đến sân băng xem buổi tập tối']
  ]
};
})();
