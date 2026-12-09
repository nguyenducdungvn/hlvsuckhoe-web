/* Nội dung bài "Cầu lông cho người mới: quả cầu biết phanh" – khung hiển thị ở js/guide.js, minh họa SVG ở stage-cau-long.js
   Viết 9/12/2026. Luật theo Luật Cầu lông BWF (giao cầu độ cao cố định 1,15 m từ 2018). */
window.GUIDE = {
  slug: 'cau-long-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: quả cầu nhanh nhất và chậm nhất', t: [
    '<p>Quả cầu lông nặng chưa tới 6 gam, làm từ 16 chiếc lông gắn vào một đế bần. Khi bị đập, nó có thể rời vợt nhanh hơn một chiếc xe đua – năm 2023, Guinness ghi nhận một cú đập thử nghiệm <b>565 km/h</b>. Vậy mà chỉ một tích tắc sau, chính quả cầu ấy đã chậm hẳn lại.</p><p>Không môn thể thao nào có “quả bóng” vừa nhanh nhất vừa biết phanh như thế. <button class="cue" data-cue="open">Xem một cú đập (hình vẽ minh họa)</button></p>',
    '<p>Kỷ lục 565 km/h của tay vợt Ấn Độ Satwiksairaj Rankireddy được đo trong một buổi thử nghiệm năm 2023, không phải trong trận đấu. Trong trận, các cú đập nhanh nhất cũng đã vượt 400 km/h. Nhưng lông cầu tạo lực cản rất lớn: quả cầu mất phần lớn tốc độ trước khi tới người đỡ.</p><p>Chính cái “phanh” ấy làm nên cầu lông: cú đánh mạnh nhất không phải lúc nào cũng hay nhất. <button class="cue" data-cue="open">Xem cú đập</button> <button class="cue" data-cue="do">Bật đo tốc độ</button></p>',
    '<p>Quả cầu có tốc độ rơi giới hạn chỉ khoảng 6–7 m/s (dưới 25 km/h): thả từ trên cao, nó không bao giờ rơi nhanh hơn thế. Một quả cầu rời vợt 300 km/h vì vậy phải “trả” lại tốc độ rất nhanh cho không khí. Sân minh họa dưới đây tính đường bay bằng mô hình lực cản đó. <button class="cue" data-cue="do">Bật đo tốc độ</button> <button class="cue" data-cue="phong">Xem cú phông cầu rơi thẳng</button></p>'
  ] },
  beauty: { title: 'Vẻ đẹp: lừa bằng cùng một động tác', t: [
    '<p>Ở Việt Nam, cầu lông có lẽ là môn dễ bắt đầu nhất: hai cây vợt, một quả cầu, một khoảng sân. Sáng sớm ở công viên, tối ở nhà thi đấu phường, đâu đâu cũng nghe tiếng cầu.</p><p>Nhưng ở trình độ cao, cầu lông là môn của sự đánh lừa: cùng một cú giơ vợt, cầu có thể bay sâu cuối sân, cắm xuống giữa sân, hay rơi nhẹ sát lưới.</p>',
    '<p>Vì quả cầu hãm tốc mạnh, người đỡ luôn có thêm một phần giây để phản ứng – nếu đoán đúng. Vì thế người đánh giỏi giấu ý định đến phút cuối: <b>phông</b>, <b>bỏ nhỏ</b> và <b>đập</b> bắt đầu bằng cùng một tư thế. <button class="cue" data-cue="bonho">Xem bỏ nhỏ</button> <button class="cue" data-cue="phong">So với phông cầu</button></p>',
    '<p>Cầu lông là cuộc đấu giữa thời gian và không gian: đẩy đối thủ ra bốn góc sân (13,4 m × 5,18 m khi đánh đơn) để mở khoảng trống, rồi kết thúc bằng cú cầu họ không kịp tới. Một trận đánh đơn đỉnh cao có thể có hàng trăm lần đổi hướng chạy và bật nhảy.</p>'
  ] },
  blocks: {
    san: { title: 'Sân, lưới và quả cầu', t: [
      '<p>Sân dài <b>13,40 m</b>, rộng <b>6,10 m</b> khi đánh đôi và <b>5,18 m</b> khi đánh đơn. Lưới cao <b>1,55 m</b> ở hai cột, võng xuống 1,524 m ở giữa. <button class="cue" data-cue="vung">Xem tên các vạch</button></p><p>Quả cầu thi đấu có 16 lông, nặng 4,74–5,50 g. Ở nhà, cầu nhựa rẻ và bền hơn.</p>',
      '<p>Sân cầu lông có nhiều vạch nhất trong các môn vợt vì cùng một sân dùng cho cả đánh đơn và đánh đôi:</p><ul><li><b>Vạch giao ngắn</b> cách lưới 1,98 m.</li><li><b>Vạch giao dài đánh đôi</b> cách biên cuối 0,76 m.</li><li><b>Biên dọc đánh đơn</b> nằm trong biên đôi 0,46 m.</li></ul><p><button class="cue" data-cue="bien">Thử cầu rơi giữa hai biên</button></p>',
      '<p>Cầu lông thi đấu trong nhà vì quả cầu quá nhẹ, gió nhẹ cũng làm lệch đường bay. Luật BWF còn có cách “thử tốc độ cầu”: đánh một cú từ cuối sân, cầu phải rơi trong một khoảng quy định gần biên cuối bên kia; nhà sản xuất làm nhiều “tốc độ” cầu khác nhau cho các vùng khí hậu và độ cao khác nhau.</p>'
    ] },
    giao: { title: 'Giao cầu: thấp hơn 1,15 m', t: [
      '<p>Giao cầu từ dưới lên, chéo sân, vào ô giao của đối thủ. Lúc vợt chạm cầu, <b>cả quả cầu phải thấp hơn 1,15 m</b> tính từ mặt sân. Hai chân đứng yên, chạm sàn. <button class="cue" data-cue="giao">Xem giao đúng</button> <button class="cue" data-cue="giaoloi">Xem giao lỗi</button></p>',
      '<p>Trước 2018, luật nói cầu phải thấp hơn eo người giao – mỗi trọng tài hiểu một kiểu, người cao có lợi. BWF đổi sang <b>độ cao cố định 1,15 m</b>, đo bằng một thước kẻ trong suốt đặt trước mặt trọng tài giao cầu. <button class="cue" data-cue="do">Bật vạch 1,15 m</button></p><p>Đánh đơn hay giao cầu <b>cao sâu</b> về cuối sân; đánh đôi hay giao <b>ngắn</b>, sát vạch giao ngắn, vì ô giao đôi ngắn hơn và người đỡ đứng rất gần.</p>',
      '<p>Giao cầu là cú đánh duy nhất người chơi có toàn quyền chuẩn bị. Ở đánh đôi đỉnh cao, gần như mọi quả giao đều ngắn và thấp: chỉ cần cầu bay lên cao hơn mép lưới vài phân, người đỡ đã có thể đập ngay. Lỗi giao cầu gồm: cầu cao hơn 1,15 m, chân rời sàn hay bước, đánh vào lông trước đế, cố tình chậm trễ.</p>'
    ] },
    diem: { title: 'Tính điểm và ô giao', t: [
      '<p>Pha nào cũng có điểm. Ván đến <b>21 điểm</b>, phải hơn 2 điểm; nếu hòa 29 – 29 thì ai được điểm thứ 30 thắng. Trận đấu 3 ván, thắng 2 là thắng. <button class="cue" data-cue="diem">Tập đọc điểm</button></p><p>Mẹo nhớ ô giao: điểm của bên giao <b>chẵn thì giao bên phải</b>, <b>lẻ thì bên trái</b>.</p>',
      '<p>Thắng pha khi đang giao: được điểm, giao tiếp, đổi ô theo điểm mới. Thắng pha khi đang đỡ: được điểm và giành quyền giao. Ở đánh đôi, chỉ khi <b>bên giao thắng pha</b> thì hai người bên đó mới đổi ô cho nhau; bên đỡ đứng nguyên. <button class="cue" data-cue="doi">Tập với đánh đôi</button></p><p>Khi một bên được 11 điểm, hai bên nghỉ 60 giây; giữa hai ván nghỉ 2 phút.</p>',
      '<p>Cách tính điểm 21 mọi pha được BWF áp dụng từ năm 2006, thay cho cách cũ 15 điểm chỉ bên giao mới ghi điểm. Trận đấu ngắn lại, dễ xếp lịch truyền hình hơn – nhưng mỗi pha đều quan trọng, không còn những đoạn “đổi giao” kéo dài mà tỉ số đứng yên.</p>'
    ] },
    cudanh: { title: 'Bốn cú đánh cơ bản', t: [
      '<ul><li><b>Phông cầu</b> (clear): đánh cao sâu về cuối sân. <button class="cue" data-cue="phong">Xem</button></li><li><b>Đập cầu</b> (smash): đánh mạnh cắm xuống. <button class="cue" data-cue="dap">Xem</button></li><li><b>Bỏ nhỏ</b> (drop): đánh nhẹ, cầu rơi sát lưới. <button class="cue" data-cue="bonho">Xem</button></li><li><b>Đẩy cầu</b> (drive): đánh ngang, nhanh, qua sát mép lưới.</li></ul>',
      '<p>Mỗi cú có cái giá riêng. Phông cầu an toàn nhưng cho đối thủ thời gian. Đập cầu ghi điểm nhanh nhưng làm bạn mất thăng bằng; nếu bị đỡ lại, bạn hở cả sân. Bỏ nhỏ bất ngờ nhưng nếu cao quá lưới sẽ bị đối thủ “vê lưới” hay đập ngay.</p><p>Cầu chạm vạch là <b>cầu trong</b>. <button class="cue" data-cue="vach">Xem cầu chạm vạch</button></p>',
      '<p>Vì lực cản lớn, cú phông cầu bay theo đường không đối xứng: lên nhanh, xuống gần như thẳng đứng, nên người đánh cuối sân phải đón cầu ở ngay trên đầu. Cú đập mất khoảng ba phần tư tốc độ trước khi chạm sàn bên kia – người đỡ giỏi tận dụng đúng khoảng thời gian ấy. <button class="cue" data-cue="do">Bật đo tốc độ rồi xem từng cú</button></p>'
    ] },
    dondoi: { title: 'Đánh đơn và đánh đôi', t: [
      '<p>Đánh đơn: sân hẹp (5,18 m) mà dài, người chơi chạy nhiều, thắng bằng sức bền và cách điều cầu. Đánh đôi: sân rộng (6,10 m), cầu nhanh, thắng bằng phản xạ và phối hợp. <button class="cue" data-cue="don">Sân đánh đơn</button> <button class="cue" data-cue="doi">Sân đánh đôi</button></p>',
      '<p>Đánh đôi có hai đội hình cơ bản: <b>trước – sau</b> khi tấn công (một người đập ở cuối, một người chặn ở lưới) và <b>song song</b> khi phòng thủ (mỗi người giữ một nửa sân theo chiều dọc). Đổi qua lại giữa hai đội hình đúng lúc là kỹ năng khó nhất của đánh đôi.</p><p>Đánh đôi nam nữ (đôi hỗn hợp): thường nữ đứng lưới, nam đánh cuối sân.</p>',
      '<p>Ô giao đánh đôi ngắn hơn (dừng ở vạch giao dài 0,76 m trước biên cuối) nhưng rộng hơn; ô giao đánh đơn dài tới biên cuối nhưng hẹp. Sau quả giao, cả sân đều được dùng – vạch giao dài đánh đôi chỉ có tác dụng với quả giao.</p>'
    ] },
    antoan: { title: 'Chơi an toàn, chơi lâu', t: [
      '<p>Chấn thương hay gặp: <b>lật cổ chân</b>, đau gối, đau vai, và nguy hiểm nhất với người trung niên là <b>đứt gân gót</b> (gân Achilles) khi bật lùi hay lao lên đỡ cầu ngắn. Đánh đôi còn có nguy cơ bị cầu bay trúng mắt.</p><ul><li>Khởi động kỹ 10 phút, nhất là bắp chân và cổ chân.</li><li>Đi giày cầu lông đế mềm, bám sàn – không dùng giày chạy bộ.</li><li>Người đứng lưới khi đánh đôi: giơ vợt che mặt, đừng quay đầu nhìn đồng đội đập.</li></ul>',
      '<p>Đứt gân gót thường xảy ra ở người 30–50 tuổi, chơi thất thường (cuối tuần mới chơi), khi đạp mạnh để lao lên. Nhiều người kể lại cảm giác “như ai đá vào gót chân” rồi không nhón chân được nữa. Tập tăng sức bắp chân (nhón gót chậm) và đừng chơi khi quá mệt giúp giảm nguy cơ.</p>',
      '<p>Các khảo sát chấn thương cầu lông cho thấy phần lớn chấn thương ở chi dưới (cổ chân, gối, gân gót), phần còn lại ở vai và khuỷu tay; chấn thương mắt hiếm nhưng nặng. Nhiều liên đoàn khuyến cáo trẻ em và người đánh đôi đeo kính bảo vệ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Phông cầu</b>: đánh cao sâu về cuối sân.</li><li><b>Đập cầu</b>: đánh mạnh cắm xuống.</li><li><b>Bỏ nhỏ</b>: đánh nhẹ rơi sát lưới.</li><li><b>Ván</b>: đến 21 điểm.</li></ul>',
      '<ul><li><b>Vạch giao ngắn, vạch giao dài</b>: giới hạn ô giao.</li><li><b>Vê lưới</b>: đánh nhẹ khi cầu sát mép lưới.</li><li><b>Đẩy cầu</b>: cú đánh ngang nhanh.</li><li><b>Trước – sau, song song</b>: đội hình đánh đôi.</li></ul>',
      '<ul><li><b>Tốc độ cầu</b>: độ “nặng” của quả cầu, chọn theo khí hậu.</li><li><b>Độ cao giao cầu cố định</b>: 1,15 m, từ 2018.</li><li><b>BWF</b>: Liên đoàn Cầu lông thế giới.</li><li><b>Super 1000, 750, 500…</b>: hạng giải BWF World Tour.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'via-he', name: 'Người đánh cầu buổi sáng', icon: '🌅', intro: 'Sáng nào tôi cũng đánh cầu ở công viên với hàng xóm. Tôi chưa bao giờ đếm điểm đúng luật.', order: ['diem', 'cudanh', 'san', 'giao', 'antoan', 'dondoi', 'thuatngu'],
      notes: { diem: 'Thử đếm điểm đúng luật một lần: ván 21 điểm qua nhanh hơn bạn nghĩ, và ai cũng có lượt giao.', antoan: 'Sân ngoài trời có gió và mặt sân trơn: giày bám tốt quan trọng hơn vợt xịn.' } },
    { id: 'clb', name: 'Người chơi câu lạc bộ', icon: '🏸', intro: 'Tối nào tôi cũng ra nhà thi đấu đánh đôi. Tôi muốn giao cầu đúng luật và bớt đau gối.', order: ['giao', 'dondoi', 'cudanh', 'antoan', 'diem', 'san', 'thuatngu'],
      notes: { giao: 'Ở câu lạc bộ, lỗi giao cầu cao gần như không ai bắt – cho tới ngày bạn đi đánh giải phong trào có trọng tài.', antoan: 'Người 35–50 tuổi chơi đôi tối muộn sau ngày làm việc mệt là nhóm hay đứt gân gót nhất.' } },
    { id: 'khan-gia', name: 'Người xem trên tivi', icon: '📺', intro: 'Tôi xem các giải lớn nhưng không hiểu vì sao trọng tài hay bắt lỗi giao cầu và vì sao cầu “chạm vạch” lại tính điểm.', order: ['diem', 'giao', 'cudanh', 'dondoi', 'san', 'thuatngu', 'antoan'],
      notes: { giao: 'Thước kẻ trong suốt trước mặt trọng tài giao cầu chính là vạch 1,15 m.', cudanh: 'Khi tay vợt xin xem lại băng (challenge), máy dựng lại đúng điểm đế cầu chạm sàn.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi dạy trẻ em và người mới. Tôi muốn một cách cho học trò thấy vì sao phải che giấu cú đánh.', order: ['cudanh', 'giao', 'dondoi', 'antoan', 'diem', 'san', 'thuatngu'],
      notes: { cudanh: 'Cho học trò so phông cầu và bỏ nhỏ trên sân minh họa: cùng điểm xuất phát, khác hẳn chỗ rơi.', antoan: 'Mười phút tập bước chân và nhón gót mỗi buổi rẻ hơn nhiều so với một ca đứt gân.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một vật nặng 5 gam bay 300 km/h rồi rơi chậm hơn một chiếc lá. Tôi muốn tính xem lực cản làm việc thế nào.', order: ['cudanh', 'san', 'giao', 'diem', 'dondoi', 'antoan', 'thuatngu'],
      notes: { cudanh: 'Lực cản tỉ lệ với bình phương vận tốc: đi nhanh gấp đôi thì bị hãm gấp bốn.', san: 'Tốc độ rơi giới hạn ~6,8 m/s nghĩa là lực cản bằng trọng lượng ở đúng tốc độ đó.' } }
  ],
  close: { title: 'Lời kết: đánh chậm để thắng nhanh', verb: 'ra sân', t: [
    '<p>Cú đập 565 km/h làm người ta trầm trồ, nhưng phần lớn điểm trong cầu lông đến từ những cú đặt cầu đúng chỗ. Lần tới ra sân, thử đếm điểm đúng luật và để ý ô giao đổi theo điểm chẵn – lẻ. <button class="cue" data-cue="diem">Tập đọc điểm</button></p>',
    '<p>Bạn đã biết: sân hai loại biên, giao cầu dưới 1,15 m, ván 21 điểm, bốn cú đánh và hai đội hình đánh đôi. Lần tới xem một trận đánh đôi, hãy để ý lúc nào họ đứng trước – sau, lúc nào đứng song song. <button class="cue" data-cue="doi">Xem sân đánh đôi</button></p>',
    '<p>Quả cầu biết phanh nên cầu lông thưởng cho người đoán đúng hơn người đánh mạnh. Đó cũng là lý do một tay vợt nhỏ con, chạy nhanh, đọc trận tốt vẫn thắng được người to khỏe hơn.</p>'
  ], challenge: [
    '<p>Ra sân, chơi một ván 21 điểm đúng luật, đổi ô giao theo điểm chẵn – lẻ. Có ai nhầm ô không?</p>',
    '<p>Nhờ bạn đứng cạnh giơ một cây gậy ở 1,15 m, giao 20 quả. Bao nhiêu quả đúng luật?</p>',
    '<p>Xem một trận đánh đơn đỉnh cao, đếm xem mỗi pha bóng có bao nhiêu cú phông, bỏ nhỏ, đập. Cú nào kết thúc pha nhiều nhất?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Đau nhói ở gót chân như bị đá, không nhón chân được: dừng chơi ngay, nghĩ tới đứt gân gót, đi khám sớm.</li><li>Cầu trúng mắt, nhìn mờ hay thấy chớp sáng: đi khám mắt ngay trong ngày.</li><li>Đau ngực, khó thở, choáng khi chơi: dừng lại, gọi 115.</li></ul>',
  next: [
    ['Cầu lông cho người trung niên', 'Khởi động, giày, cách chơi đôi để bớt chấn thương gối và gân gót.'],
    ['Đánh đôi: trước – sau hay song song?', 'Sân minh họa cho từng tình huống.'],
    ['Chọn vợt, cước và quả cầu', 'Nặng nhẹ, cứng mềm, căng bao nhiêu kg là vừa.']
  ]
};
window.GUIDE.deep = {
  san: [
    ['Số liệu: sân, lưới, cầu', '<table class="mini"><tr><th>Thông số</th><th>Giá trị</th></tr><tr><td>Sân đánh đôi</td><td>13,40 × 6,10 m</td></tr><tr><td>Sân đánh đơn</td><td>13,40 × 5,18 m</td></tr><tr><td>Vạch giao ngắn</td><td>cách lưới 1,98 m</td></tr><tr><td>Vạch giao dài đôi</td><td>cách biên cuối 0,76 m</td></tr><tr><td>Lưới</td><td>1,55 m ở cột, 1,524 m ở giữa</td></tr><tr><td>Quả cầu</td><td>16 lông, 4,74–5,50 g</td></tr></table>'],
    ['Lịch sử: từ Poona tới Badminton House', '<p>Trò đánh cầu bằng vợt có ở nhiều nước châu Á từ lâu. Sĩ quan Anh ở Ấn Độ chơi một biến thể gọi là “Poona” vào thế kỷ 19. Tên “badminton” được cho là đến từ Badminton House, dinh thự của Công tước Beaufort ở Anh, nơi trò chơi được giới thiệu khoảng năm 1873. Hiệp hội Cầu lông Anh ra đời năm 1893, giải All England tổ chức lần đầu năm 1899, cầu lông vào Olympic chính thức từ Barcelona 1992.</p>']
  ],
  cudanh: [
    ['Cơ chế: vì sao quả cầu “biết phanh”', '<div class="calc">Lực cản F = k·v², trọng lượng P = m·g.<br>Tốc độ rơi giới hạn khi F = P: v<sub>t</sub> = √(m·g / k) ≈ 6,8 m/s.<br>Gia tốc hãm do cản: a = g·(v / v<sub>t</sub>)²<br>Ở 300 km/h (83 m/s): a ≈ 9,81 × (83/6,8)² ≈ 1.460 m/s² – gần 150 lần trọng lực.<br>Vì thế quả cầu mất phần lớn tốc độ chỉ trong vài phần mười giây.</div><p>Sân minh họa dùng đúng mô hình này; con số thật còn phụ thuộc loại cầu, nhiệt độ và độ cao.</p>'],
    ['Tranh luận: kỷ lục tốc độ đo thế nào?', '<p class="debate"><b>Một phía:</b> kỷ lục 565 km/h (2023) được Guinness công nhận với thiết bị đo chuẩn. <b>Phía kia:</b> đó là cú đánh thử nghiệm trong điều kiện được sắp đặt, không phải trong trận; tốc độ đo được còn phụ thuộc vị trí máy đo ngay sau mặt vợt. Cả hai đều đúng: con số nói lên giới hạn của vợt và cổ tay, không nói lên cú đập trung bình trong trận.</p>']
  ],
  giao: [
    ['Số liệu: thay đổi luật giao cầu', '<table class="mini"><tr><th>Thời điểm</th><th>Quy định độ cao</th></tr><tr><td>Trước 2018</td><td>cầu thấp hơn eo người giao (xương sườn dưới cùng); đầu vợt chĩa xuống</td></tr><tr><td>Từ 2018 (thử nghiệm ở giải lớn, rồi đưa vào luật)</td><td>cả quả cầu thấp hơn 1,15 m tính từ mặt sân lúc chạm vợt</td></tr></table>']
  ],
  antoan: [
    ['Số liệu: chấn thương thường gặp', '<table class="mini"><tr><th>Chấn thương</th><th>Hay xảy ra khi</th></tr><tr><td>Lật cổ chân</td><td>đổi hướng gấp, đáp sai chân</td></tr><tr><td>Đứt gân gót</td><td>bật lùi, lao lên đỡ cầu ngắn; người trung niên chơi thất thường</td></tr><tr><td>Đau vai, khuỷu tay</td><td>đập cầu nhiều, kỹ thuật sai</td></tr><tr><td>Chấn thương mắt</td><td>đánh đôi, người đứng lưới quay đầu</td></tr></table>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" */
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Cầu lông mạnh nhất ở <b>châu Á</b>: Trung Quốc, Indonesia, Malaysia, Nhật Bản, Hàn Quốc, Ấn Độ, Thái Lan – và một ngoại lệ ở châu Âu là <b>Đan Mạch</b>. Ở Indonesia và Malaysia, cầu lông gần như là môn thể thao quốc gia.</p><p>Lý do: chơi được trong nhà (khí hậu nóng, mưa nhiều), sân nhỏ, rẻ, cả nhà cùng chơi được. Ở Việt Nam, đây là một trong những môn phong trào phổ biến nhất.</p>',
    '<p>Cầu lông theo người Anh đến các thuộc địa và các nước châu Á từ đầu thế kỷ 20, rồi bám rễ vì hợp khí hậu và nhà ở chật. Indonesia giành huy chương vàng Olympic đầu tiên của nước mình nhờ cầu lông (1992). Việt Nam có Nguyễn Tiến Minh – từng lọt vào nhóm 10 tay vợt nam hàng đầu thế giới – và Nguyễn Thùy Linh là tay vợt nữ số một Việt Nam những năm gần đây.</p>',
    '<p>BWF chia giải thành các hạng: Olympic, giải vô địch thế giới, giải đồng đội (Thomas Cup cho nam, Uber Cup cho nữ, Sudirman Cup hỗn hợp), rồi BWF World Tour (Super 1000, 750, 500, 300, 100) và giải chung kết cuối năm. All England (từ 1899) là giải lâu đời nhất và vẫn là một trong bốn giải Super 1000.</p>'
  ],
  events: [
    ['All England Open', 'tháng 3 hằng năm', 'Birmingham, Anh', 'kênh YouTube “BWF TV” (trực tiếp, tóm tắt)'],
    ['Giải vô địch thế giới (BWF)', 'hằng năm trừ năm Olympic; 17–23/8/2026', 'New Delhi, Ấn Độ (2026)', 'kênh YouTube “BWF TV”'],
    ['Thomas Cup và Uber Cup', '2 năm một lần (năm chẵn)', 'Horsens, Đan Mạch (2026)', 'kênh YouTube “BWF TV”'],
    ['BWF World Tour Finals', 'tháng 12', 'châu Á', 'kênh YouTube “BWF TV”'],
    ['Vietnam Open', 'hằng năm, khoảng tháng 8–9', 'TP.HCM', 'xem tại chỗ; báo thể thao Việt Nam']
  ]
};
