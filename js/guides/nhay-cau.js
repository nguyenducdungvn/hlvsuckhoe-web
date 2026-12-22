/* Nội dung bài "Nhảy cầu cho người mới: một giây rưỡi trên không" – khung ở js/guide.js, minh họa ở stage-nhay-cau.js
   Viết 22/12/2026. Luật theo World Aquatics; điểm của Quan Hongchan là điểm thật ở Tokyo 2020. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-cau-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cô bé 14 tuổi và bảy điểm 10', t: [
    '<p>Tokyo, ngày 5/8/2021. Quan Hongchan (Toàn Hồng Thiền), 14 tuổi, con một gia đình làm ruộng ở Quảng Đông, lần đầu đi thi quốc tế. Em bước ra mép cầu cao bằng tòa nhà ba tầng, quay lưng lại, và nhảy.</p><p>Mặt nước gần như không gợn. Bảy giám khảo cùng giơ <b>điểm 10</b>. Hai lượt sau, họ lại cho bảy điểm 10 nữa.' + C('quan', 'Xem năm lượt nhảy') + '</p>',
    '<p>Năm lượt của em được 82,50 – 96,00 – 95,70 – 96,00 – 96,00, tổng <b>466,20</b>, phá kỷ lục Olympic 447,70 mà Chen Ruolin giữ từ năm 2008. Lượt đầu là lượt thấp nhất: mở người không khéo một chút thôi là mất hơn mười điểm.' + C('quan', 'Xem cộng dồn từng lượt') + '</p>',
    '<p>Từ lúc rời cầu 10 m tới lúc chạm nước chỉ khoảng 1,7 giây. Trong khoảng ấy phải quay ba vòng rưỡi, dừng quay, duỗi thẳng và vào nước đứng như một cây bút. Bài này đi tìm câu trả lời cho một câu hỏi: không có gì để bám vào, làm sao người ta <b>dừng quay</b> giữa không trung?' + C('407C', 'Lao trong 3½ vòng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ồn ào rồi biến mất', t: [
    '<p>Hầu hết môn thể thao kết thúc bằng một tiếng động lớn: bóng vào lưới, chạm vạch đích. Nhảy cầu ngược lại, <b>càng im càng hay</b>. Người nhảy giỏi biến mất vào nước với một tiếng “xoẹt” như xé giấy.' + C('dung', 'Vào nước đẹp') + C('muon', 'Vào nước hỏng') + '</p>',
    '<p>Cái đẹp nằm ở sự đối nghịch: xoay tít tới mức mắt không đếm được, rồi đột nhiên đứng yên thành một đường thẳng. Người xem quen mắt sẽ nhìn đúng khoảnh khắc “mở người” ấy.</p>',
    '<p>Đây cũng là môn của nỗi sợ được luyện cho quen. Vận động viên nào cũng từng đập lưng xuống nước. Cái họ tập suốt mười năm không chỉ là động tác, mà là leo lên lại sau cú ngã đó.</p>'
  ] },
  blocks: {
    cau: { title: 'Cầu cứng, cầu mềm', t: [
      '<ul><li><b>Cầu cứng</b>: sàn bê tông cao <b>10 m</b>, không nhún. Tự bật bằng chân.</li><li><b>Cầu mềm</b>: tấm ván nhôm cao <b>3 m</b> (và 1 m), nhún như lò xo, hất người lên cao.</li></ul><p>Olympic có cả hai, nhảy một người và nhảy đôi.' + C('103B', 'Cầu mềm 3 m') + C('107B', 'Cầu cứng 10 m') + '</p>',
      '<p>Cầu mềm khó kiểu khác: ván đang rung, bước sai nhịp là bị hất lệch. Cầu cứng thì vững nhưng cao, và chỉ ở đó mới có nhóm động tác trồng chuối.' + C('6243D', 'Xem trồng chuối') + '</p>',
      '<p>Olympic có nhảy cầu từ 1904, cho nữ từ 1912, nhảy đôi từ 2000. Đứng ở 10 m nhìn xuống thấy sâu hơn nhiều, vì mắt nhìn xuyên tới đáy bể. Người ta phun nước lên mặt hồ để người nhảy thấy rõ mặt nước nằm ở đâu.' + C('do', 'Bật lớp đo tốc độ') + '</p>'
    ] },
    maso: { title: 'Đọc mã số động tác', t: [
      '<p>Mỗi động tác có một mã, như <b>407C</b>. Đọc rất dễ:</p><ul><li>Số đầu: <b>nhóm</b>, tức là đứng hướng nào và lộn về đâu.</li><li>Số thứ ba: số <b>nửa vòng</b>. Số 7 là 3½ vòng.</li><li>Chữ cuối: tư thế. A thẳng, B gập người, C ôm gối, D tự do.</li></ul><p>' + C('407C', 'Xem 407C') + C('103B', 'Xem 103B') + '</p>',
      '<p>Sáu nhóm: 1 trước, 2 sau, 3 ngược, 4 trong, 5 xoắn, 6 trồng chuối (chỉ ở cầu cứng). Nhóm 3 và 4 dễ sợ nhất, vì người lộn <b>về phía cầu</b>.' + C('301B', 'Nhóm 3') + C('407C', 'Nhóm 4') + '</p><p>Mã bốn số có thêm xoắn. 5253B: nhóm 5, hướng sau (2), năm nửa vòng lộn (2½ vòng), ba nửa vòng xoắn (1½ vòng), gập người.</p>',
      '<p>Độ khó (DD) tính bằng công thức cộng: số vòng lộn, tư thế bay, số vòng xoắn, kiểu xuất phát, và có nhìn thấy nước khi vào hay không. Vì thế cùng một động tác có độ khó khác nhau ở 3 m và 10 m.' + C('205B', '205B ở cầu mềm') + '</p>'
    ] },
    quay: { title: 'Quay nhanh, dừng quay', t: [
      '<p>Ngồi ghế xoay, dang tay rồi co tay lại: bạn quay nhanh hẳn lên. Người nhảy cầu làm y như vậy. <b>Co người thì quay nhanh, duỗi người thì quay chậm</b>.</p><p>Mở người đúng lúc thì vào nước thẳng.' + C('dung', 'Đúng lúc') + C('som', 'Quá sớm') + C('muon', 'Quá muộn') + '</p>',
      '<p>Ôm gối quay nhanh nhất nên dễ đủ vòng, nhưng điểm độ khó thấp hơn gập người. Chọn tư thế là chọn giữa chắc ăn và nhiều điểm.' + C('207C', 'Ôm gối') + C('107B', 'Gập người') + '</p><p>Không ai thực sự “dừng quay”. Họ chỉ quay chậm lại đủ để trong phần mười giây cuối trông như đứng yên.</p>',
      '<p>Rời cầu rồi thì không còn gì để đẩy, nên mômen động lượng giữ nguyên tới lúc chạm nước. Vòng quay phải “mua” ở mép cầu. Còn xoắn thì có mẹo: khi đang lộn, hạ lệch một tay là thân nghiêng đi, và một phần chuyển động lộn biến thành xoắn.' + C('5253B', 'Xem lộn có xoắn') + '</p>'
    ] },
    cham: { title: 'Bảy giám khảo, bỏ bốn', t: [
      '<p>Mỗi giám khảo cho từ 0 tới 10, lẻ nửa điểm. Có bảy người: <b>bỏ hai điểm cao nhất, bỏ hai điểm thấp nhất</b>, cộng ba điểm còn lại, rồi nhân với <b>độ khó</b>.' + C('cham', 'Xem bảy phiếu') + '</p><p>Vì thế một động tác khó làm khá có thể hơn động tác dễ làm đẹp.</p>',
      '<p>Giám khảo nhìn: tư thế xuất phát, độ cao cú bật, dáng bay, và cách vào nước. Nước bắn không phải thứ duy nhất họ chấm, nhưng là thứ họ nhớ nhất vì nó đến sau cùng.' + C('som', 'Lượt nhảy hỏng') + C('dung', 'Lượt nhảy đẹp') + '</p><p>Nữ nhảy năm lượt, nam sáu lượt. Bước chạy đà rồi dừng, làm lại từ đầu: trừ 2 điểm mỗi giám khảo.</p>',
      '<p>Điểm 10 cả bảy phiếu ở động tác độ khó 3,2 cho 30 × 3,2 = <b>96</b>, đúng con số Quan đạt hai lần. Lượt cuối em nhận sáu phiếu 10 và một phiếu 9,5; phiếu 9,5 bị gạt đi, nên vẫn tròn 96.' + C('quan', 'Xem lại từng lượt') + '</p>'
    ] },
    nuoc: { title: 'Vào nước không bắn', t: [
      '<p>Người nhảy không chắp nhọn hai tay như trong phim. Họ nắm tay này trong tay kia, <b>lật ngửa lòng bàn tay</b>, đấm phẳng xuống nước để mở một cái lỗ cho cả người chui qua.' + C('dung', 'Xem cú vào nước') + '</p>',
      '<p>Vừa xuống dưới mặt nước, họ kéo tay ra hai bên và lộn người theo chiều đang quay, kéo bọt khí xuống theo. Đó là lý do nước ít bắn. Động tác ấy tiếng Anh gọi là “rip”, vì nghe như xé vải.</p>',
      '<p>Nước bắn cao chủ yếu do hốc khí sau lưng người khép lại, đẩy một tia nước lên. Vào thẳng đứng thì hốc nhỏ, và nếu nó khép ở sâu dưới nước thì trên mặt gần như không thấy gì. Lệch vài chục độ, diện tích đập nước tăng lên nhiều lần.</p>'
    ] },
    antoan: { title: 'Muốn thử thì thử thế nào', t: [
      '<p><b>Đừng tự lao đầu xuống nước lạ.</b> Ao, sông, bãi biển, hồ bơi khách sạn: chỗ tưởng sâu có thể chỉ tới ngực. Lao đầu vào chỗ cạn có thể gãy cổ và liệt suốt đời.</p><ul><li>Chỉ nhảy ở bể có cầu nhảy, có người dạy.</li><li>Bắt đầu từ thành bể: ngồi nhảy, rồi quỳ, rồi đứng.</li><li>Lần đầu trên cao: nhảy <b>chân xuống trước</b>, người thẳng, tay khép.</li><li>Nhìn xuống chắc chắn không có ai rồi mới nhảy.</li></ul>',
      '<p>Từ 10 m, người chạm nước ở khoảng 50 km/h. Nước không cứng như bê tông, nhưng ngã sấp ở độ cao ấy đủ bầm người, bầm phổi. Vận động viên lên cầu 10 m sau nhiều năm tập ở 1 m, 3 m, 5 m và tập khô trên bạt có dây đai.' + C('do', 'Xem tốc độ theo độ cao') + '</p>',
      '<p>Một nghiên cứu đo lực trên hình nộm người (2022) ước lượng ngưỡng dễ chấn thương với người không tập: khoảng 8 m nếu đầu xuống trước, 12 m nếu tay xuống trước, 15 m nếu chân xuống trước. Đây là ước lượng trong điều kiện vào nước thẳng, không phải độ cao “an toàn” để thử.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cầu cứng, cầu mềm</b>: sàn 10 m và ván nhún 3 m.</li><li><b>Ôm gối, gập, thẳng</b>: ba tư thế bay.</li><li><b>Độ khó</b>: số nhân của mỗi động tác.</li><li><b>Mở người</b>: duỗi ra để quay chậm lại trước khi vào nước.</li></ul>',
      '<ul><li><b>Lộn trong</b> (nhóm 4): quay lưng ra nước, lộn về phía cầu.</li><li><b>Nhảy đôi</b>: hai người cùng làm, chấm cả độ đều.</li><li><b>Danh sách động tác</b>: nộp trước, không đổi giữa chừng.</li></ul>',
      '<ul><li><b>DD</b>: độ khó.</li><li><b>Rip</b>: vào nước không bắn.</li><li><b>Mômen động lượng</b>: “lượng quay”, giữ nguyên khi ở trên không.</li><li><b>Nhảy cầu độ cao</b> (high diving): môn riêng, 27 m nam, 20 m nữ, vào nước bằng chân.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Tôi chỉ biết nước bắn nhiều là dở. Còn gì để nhìn nữa không?', order: ['cham', 'maso', 'quay', 'nuoc', 'cau', 'antoan', 'thuatngu'],
      notes: { cham: 'Xem ba lượt liền rồi tự cho điểm trước khi bảng hiện. Lệch nửa điểm là bạn đã có mắt giám khảo.', maso: 'Mã động tác hiện ở góc màn hình ngay trước lượt nhảy. Đọc số thứ ba để biết mấy vòng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi mê nhảy từ thành bể. Tôi vừa mừng vừa sợ.', order: ['antoan', 'cau', 'quay', 'nuoc', 'cham', 'maso', 'thuatngu'],
      notes: { antoan: 'Đặt một luật duy nhất và giữ chặt: không lao đầu ở nơi không có người dạy và không biết độ sâu.', cau: 'Bơi vững trước đã. Lớp nhảy cầu nào cũng yêu cầu con tự vào bờ được.' } },
    { id: 'vdv', name: 'Vận động viên trẻ', icon: '🤸', intro: 'Tôi đủ vòng rồi, mà nước vẫn bắn tung tóe.', order: ['quay', 'nuoc', 'maso', 'cham', 'cau', 'antoan', 'thuatngu'],
      notes: { quay: 'Lỗi thường nằm ở mép cầu, không ở lúc mở người. Bật chưa đủ cao thì lúc nào mở cũng muộn.', nuoc: 'Tập “đấm phẳng” từ thành bể mỗi ngày. Nhàm, nhưng đó là hai điểm mỗi phiếu.' } },
    { id: 'giam-khao', name: 'Giám khảo', icon: '📝', intro: 'Tôi có hai giây để nhìn và vài giây để bấm một con số.', order: ['cham', 'quay', 'nuoc', 'maso', 'cau', 'antoan', 'thuatngu'],
      notes: { cham: 'Không được cộng điểm vì khó: độ khó đã có số nhân lo. Tôi chỉ chấm làm đẹp tới đâu.', maso: 'Làm khác mã đã đăng ký là lượt hỏng, dù đẹp mấy.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một vật cô lập tự đổi tốc độ quay mà không chạm vào đâu. Tôi muốn xem sổ sách có cân không.', order: ['quay', 'nuoc', 'cau', 'maso', 'cham', 'antoan', 'thuatngu'],
      notes: { quay: 'Sổ sách cân: mômen quán tính giảm bao nhiêu lần thì tốc độ góc tăng bấy nhiêu lần.', nuoc: 'Hai phần mười giây sau khi chạm nước mới là lúc quyết định tia nước bắn lên.' } }
  ],
  close: { title: 'Lời kết: trở lại mép cầu', verb: 'xem lại', t: [
    '<p>Mẹ của Quan bị tai nạn từ năm em 10 tuổi. Sau trận đấu, em nói muốn kiếm tiền chữa bệnh cho mẹ. Ba năm sau, ở Paris, em leo lên lại cầu 10 m và thắng thêm lần nữa.' + C('quan', '▸ Xem lại năm lượt') + '</p>',
    '<p>Giờ bạn đọc được 207C, biết vì sao co người thì quay nhanh, biết ba phiếu nào được tính. Xem lại năm lượt ấy, lần này thử đọc mã trước khi em nhảy.' + C('quan', '▸ Năm lượt, đọc mã') + '</p>',
    '<p>Câu hỏi ở đầu bài: không có gì để bám, làm sao dừng? Câu trả lời là không dừng được, chỉ sắp xếp được sao cho lúc chậm lại trùng với lúc tới nơi. Mười năm tập để căn đúng một phần mười giây.' + C('quan', '▸ Nhìn khoảnh khắc mở người') + '</p>'
  ], challenge: [
    '<p>Ngồi ghế xoay, cầm hai chai nước, nhờ người đẩy nhẹ. Dang tay rồi co tay vào ngực: đếm số vòng trong 5 giây ở mỗi tư thế.</p>',
    '<p>Xem một trận chung kết 10 m, tự chấm mười lượt trước khi bảng điểm hiện. Bao nhiêu lượt bạn lệch không quá nửa điểm?</p>',
    '<p>Quay chậm một lượt nhảy ôm gối, đo thời gian một vòng khi co và khi mở người. Tỉ số cho bạn mômen quán tính giảm bao nhiêu lần.</p>'
  ] },
  warn: '<p><b>An toàn dưới nước</b></p><ul><li><b>Không lao đầu</b> xuống chỗ không biết độ sâu. Ai đó đã lao đầu rồi đau cổ, tê tay chân: giữ đầu cổ thẳng hàng, đỡ nổi trong nước, gọi 115, đừng tự bế xốc lên.</li><li>Đập đầu mà nôn, lơ mơ, đau đầu tăng dần: đi cấp cứu.</li><li>Viêm tai, thủng màng nhĩ, bệnh võng mạc, bệnh tim: hỏi bác sĩ trước khi nhảy.</li></ul>',
  next: [
    ['Tập nhảy từ thành bể đến cầu 1 mét', 'Sáu bước, mỗi bước tập tới khi thấy chán mới lên bước sau.'],
    ['Nhảy đôi: chấm độ đều thế nào?', 'Chín hoặc mười một giám khảo, ai nhìn gì.'],
    ['Nhảy cầu 27 mét', 'Môn chỉ được vào nước bằng chân.']
  ]
};
window.GUIDE.deep = {
  quay: [
    ['Cơ chế: vì sao 3½ vòng vừa đủ trong 1,7 giây', '<div class="calc">Mômen động lượng L = I × ω không đổi khi ở trên không.<br>Ôm gối: I còn khoảng 1/3 so với duỗi thẳng, nên ω tăng gần 3 lần.<br>Bật lên 2,9 m/s từ 10 m: thời gian bay ≈ 1,7 s.<br>Cần 3½ vòng = 1.260°. Trừ 0,5 s lúc bật và lúc mở người (chậm), phải quay gần 2,8 vòng mỗi giây khi co.</div><p>Số trong sân minh họa dựng theo mô hình này, tỉ lệ I là giá trị giả định hợp lý.</p>']
  ],
  cau: [
    ['Số liệu: rơi từ mấy mét thì nhanh cỡ nào', '<table class="mini"><tr><th>Độ cao rơi</th><th>Thời gian</th><th>Tốc độ chạm nước</th></tr><tr><td>1 m</td><td>0,45 s</td><td>16 km/h</td></tr><tr><td>3 m</td><td>0,78 s</td><td>28 km/h</td></tr><tr><td>5 m</td><td>1,01 s</td><td>36 km/h</td></tr><tr><td>10 m</td><td>1,43 s</td><td>50 km/h</td></tr><tr><td>27 m</td><td>2,35 s</td><td>83 km/h</td></tr></table><p>Tính v = √(2gh), rơi thẳng, bỏ qua sức cản không khí và cú bật.</p>'],
    ['Lịch sử: từ tập xếp đến môn thi', '<p>Nhảy cầu thành môn thi ở Anh những năm 1880. Nhiều kỹ thuật lộn đến từ các vận động viên thể dục Đức và Thụy Điển, họ kê dụng cụ ra bãi biển mùa hè để tập ngã cho êm. Có lẽ vì thế mà tới giờ nhảy cầu vẫn giống thể dục dụng cụ hơn là bơi lội.</p>']
  ],
  cham: [
    ['Tranh luận: nhảy khó hay nhảy sạch?', '<p class="debate"><b>Phía độ khó:</b> có số nhân thì phải dám làm khó, không thì môn này đứng yên. <b>Phía làm sạch:</b> khi ai cũng đua độ khó, trẻ em bị ép tập nặng sớm, và khán giả xem nhiều cú ngã. Quan thắng bằng danh sách độ khó vừa phải so với nhiều nam vận động viên, nhưng làm gần như không có lỗi.</p>']
  ],
  antoan: [
    ['Câu chuyện: Seoul 1988', '<p>Ngày 19/9/1988, vòng loại cầu mềm Olympic Seoul, Greg Louganis lộn ngược 2½ vòng và <b>đập đầu vào ván</b>. Anh được khâu, trở lại nhảy tiếp ngay trong buổi ấy và thắng huy chương vàng hôm sau. Người ta hay kể nó như chuyện dũng cảm. Theo hiểu biết ngày nay về chấn động não, một cú đập đầu như vậy phải được kiểm tra kỹ trước khi cho thi tiếp.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Nhảy cầu là môn của <b>Trung Quốc</b>: ở Paris 2024, họ lấy cả <b>8 trên 8</b> huy chương vàng, lần đầu có nước làm được. Sau đó là Mỹ, Anh, Mexico, Úc, Canada, Đức.</p><p>Môn này cần bể sâu có cầu nhảy, thứ đắt và hiếm, nên không phổ biến như bơi. Nước nào xây bể và nuôi được trường năng khiếu thì nước ấy mạnh.</p>',
    '<p>Trung Quốc tuyển trẻ từ 5 – 7 tuổi, nhiều em từ thể dục dụng cụ, tập khô nhiều giờ trên bạt trước khi xuống nước. Trước đó Mỹ là nước mạnh nhất: 49 huy chương vàng Olympic, và bị vượt đúng ở Paris.</p><p>Ở Việt Nam, đội tuyển tập chủ yếu ở Hà Nội. Tại SEA Games 31 (Mỹ Đình, 5/2022), Việt Nam được 2 bạc, 2 đồng.</p>',
    '<p>Vì sao nhỏ con có lợi? Người thấp, gọn có mômen quán tính nhỏ nên quay nhanh hơn với cùng cú bật, và vào nước ít bắn hơn. Nhưng cơ thể tuổi dậy thì thay đổi rất nhanh, và nhiều nhà vô địch cầu 10 m nữ mất phong độ khi cao lên. Quan cũng từng nói về khó khăn này trước Paris.</p>'
  ],
  events: [
    ['Cúp thế giới, chặng Montreal', '25–28/2/2027', 'Canada', 'kênh YouTube “World Aquatics”'],
    ['Cúp thế giới, chặng Mexico', '4–7/3/2027', 'Mexico', 'kênh YouTube “World Aquatics”'],
    ['Siêu chung kết Cúp thế giới', '30/4–2/5/2027', 'Bắc Kinh', 'kênh YouTube “World Aquatics”'],
    ['Giải vô địch thế giới', 'nhảy cầu 26/6–4/7/2027, nhảy cầu độ cao 8–11/7', 'Budapest, Hungary', 'kênh YouTube “World Aquatics”; đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics” (xem lại Tokyo, Paris); đài có bản quyền'],
    ['SEA Games và giải vô địch quốc gia', 'SEA Games hai năm một lần', 'Đông Nam Á; Việt Nam', 'đài có bản quyền; Hiệp hội Thể thao dưới nước Việt Nam']
  ]
};
})();
