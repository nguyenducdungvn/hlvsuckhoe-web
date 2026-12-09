/* Nội dung bài "Cờ vua: sáu mươi tư ô và một cỗ máy" – khung hiển thị ở js/guide.js,
   bàn cờ tương tác ở co-ban.js + stage-co-vua.js. Viết 10/12/2026. */
window.GUIDE = {
  slug: 'co-vua-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi cho hay', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mười chín nước ở New York', t: [
    '<p>Chiều 11/5/1997, ở New York, nhà vô địch thế giới Garry Kasparov ngồi trước một bàn cờ. Bên kia bàn không có ai – chỉ có một người vận hành đi quân thay cho <b>Deep Blue</b>, chiếc máy tính của IBM. Sau 19 nước, Kasparov đứng dậy, xin thua.</p><p>Lần đầu tiên, một nhà vô địch thế giới thua cả trận đấu trước máy tính theo luật thi đấu chuẩn. Ván cờ ngắn ấy là một trong những ván nổi tiếng nhất lịch sử – và bạn có thể xem lại từng nước ngay dưới đây. <button class="cue" data-cue="open">▶ Xem lại ván 6</button></p>',
    '<p>Đó là ván thứ sáu và cuối cùng của trận tái đấu. Năm 1996, Kasparov đã thắng Deep Blue 4–2. Năm 1997, trước ván 6, tỉ số là 2½–2½. Kasparov cầm quân Đen, chọn phòng thủ Caro-Kann, và ở nước thứ 7 đi một nước Tốt (…h6) mà sau này nhiều người cho là đi sớm một nhịp. Máy lập tức hy sinh Mã ở e6, phá tung thế phòng thủ. Chỉ 19 nước, Deep Blue thắng ván và thắng trận 3½–2½.</p><p><button class="cue" data-cue="open">▶ Xem lại ván 6</button> – để ý nước 8: Mã Trắng nhảy vào e6.</p>',
    '<p>Theo IBM, Deep Blue đánh giá khoảng 200 triệu thế cờ mỗi giây. Nhưng nước hy sinh Mã ở e6 không phải do máy “nghĩ ra” trên bàn: đó là một nước đã có trong sách khai cuộc của nó – một biến được biết là nguy hiểm cho Đen. Kasparov rơi vào đúng biến ấy. Bài học nằm ở cả hai phía: máy mạnh vì tính nhanh <b>và</b> vì được chuẩn bị kỹ; người thua không vì kém tính toán mà vì một nhầm lẫn thứ tự nước ở khai cuộc.</p><p><button class="cue" data-cue="open">▶ Xem lại ván 6</button></p>'
  ] },
  beauty: { title: 'Vì sao 64 ô chưa bao giờ cũ', t: [
    '<p>Cờ vua chỉ có 64 ô và 32 quân, luật học trong một buổi chiều. Vậy mà số ván cờ khác nhau có thể có nhiều hơn số nguyên tử trong vũ trụ nhìn thấy được. Mỗi ván là một câu chuyện riêng do hai người cùng viết. <button class="cue" data-cue="play">Chơi thử một ván với máy</button></p>',
    '<p>Cờ vua là môn thể thao trí tuệ phổ biến nhất thế giới: có Liên đoàn Cờ vua Thế giới (FIDE), hệ thống xếp hạng, danh hiệu đại kiện tướng, giải vô địch thế giới, Olympiad. Nó cũng là trò chơi gia đình: ông dạy cháu, bố mẹ chơi với con. Vẻ đẹp của cờ vua là sự <b>cân bằng</b>: Trắng đi trước có chút lợi thế, nhưng Đen có đủ tài nguyên để giữ hòa và phản công.</p>',
    '<p>Năm 1950, Claude Shannon ước tính số ván cờ có thể có vào khoảng 10<sup>120</sup> – con số được gọi là “số Shannon”. Không máy tính nào đi hết được cây ấy; mọi chương trình cờ đều phải <b>chọn</b> nhánh nào đáng xem. Đó là lý do cờ vua trở thành “con ruồi giấm” của trí tuệ nhân tạo: một bài toán nhỏ, luật rõ, nhưng đủ sâu để thử mọi ý tưởng về tìm kiếm và học máy.</p>'
  ] },
  blocks: {
    banco: { title: 'Bàn cờ và sáu loại quân', t: [
      '<p>Bàn cờ 8 × 8, ô trắng ở góc dưới bên phải mỗi người (“trắng bên phải”). Hậu đứng ở ô cùng màu với mình. Bấm để xem mỗi quân đi đâu: <button class="cue" data-cue="piece-k">Vua</button> <button class="cue" data-cue="piece-q">Hậu</button> <button class="cue" data-cue="piece-r">Xe</button> <button class="cue" data-cue="piece-b">Tượng</button> <button class="cue" data-cue="piece-n">Mã</button> <button class="cue" data-cue="piece-p">Tốt</button></p>',
      '<ul><li><b>Vua</b>: một ô theo mọi hướng. Không được đi vào ô bị khống chế.</li><li><b>Hậu</b>: như Xe cộng Tượng – quân mạnh nhất (giá trị quy ước 9).</li><li><b>Xe</b>: ngang dọc bao xa cũng được (5).</li><li><b>Tượng</b>: chéo bao xa cũng được, mãi mãi ở một màu ô (khoảng 3).</li><li><b>Mã</b>: hình chữ L, <b>nhảy qua</b> được mọi quân (3). Khác Mã cờ tướng – Mã cờ vua không bị cản chân.</li><li><b>Tốt</b>: tiến một ô (nước đầu được hai ô), ăn chéo (1).</li></ul><p><button class="cue" data-cue="piece-n">Xem Mã nhảy qua vòng Tốt</button></p>',
      '<p>Giá trị quân (9 – 5 – 3 – 3 – 1) là quy ước để ước lượng khi đổi quân, không phải luật. Hai Tượng cùng nhau thường được coi là mạnh hơn hai Mã ở thế mở; Xe mạnh dần về tàn cuộc; một Tốt sắp phong cấp có thể đáng hơn cả một Xe.</p><p>Bật <b>lớp đo</b> để thấy mỗi bên khống chế bao nhiêu ô. Ở thế xuất phát, mỗi bên khống chế 22 ô (phần lớn trên hai hàng đầu và hàng ngay trước Tốt). <button class="cue" data-cue="layer">📏 Ô khống chế</button></p>'
    ] },
    luat: { title: 'Bốn luật đặc biệt và một cái bẫy hòa', t: [
      '<p>① <b>Nhập thành</b>: Vua đi hai ô về phía Xe, Xe nhảy qua đứng cạnh Vua – một nước, hai quân. ② <b>Bắt tốt qua đường</b>: Tốt đối phương vừa đi hai ô, đứng cạnh Tốt của bạn, thì bạn được ăn như thể nó chỉ đi một ô. ③ <b>Phong cấp</b>: Tốt tới hàng cuối thành Hậu (hoặc Xe, Tượng, Mã). ④ <b>Hòa pat</b>: bên phải đi không bị chiếu nhưng không còn nước nào hợp lệ – ván hòa.</p><p><button class="cue" data-cue="pz-castle">▶ Nhập thành</button> <button class="cue" data-cue="pz-ep">▶ Bắt tốt qua đường</button> <button class="cue" data-cue="pz-promo">▶ Phong cấp</button> <button class="cue" data-cue="pz-pat">▶ Hậu thừa mà hòa?</button></p>',
      '<p>Nhập thành bị cấm khi Vua hoặc Xe đó đã từng đi, khi có quân đứng giữa, khi Vua đang bị chiếu, hoặc khi Vua phải <b>đi qua</b> hay <b>đến</b> một ô bị khống chế. Bắt tốt qua đường chỉ được làm <b>ngay nước sau</b>, bỏ lỡ là mất quyền.</p><p>Hòa pat là cái bẫy nổi tiếng nhất với người đang thắng: bạn hơn hẳn một Hậu, chỉ còn Vua đối phương lẻ loi – và một nước “ép” quá tay làm nó hết đường mà không bị chiếu. Ván thắng thành ván hòa. Trong cờ tướng, đúng thế ấy lại là <b>thắng</b>. <button class="cue" data-cue="pz-pat">▶ Thử thế “Hậu thừa mà hòa”</button></p>',
      '<p>Luật cờ của FIDE (bản có hiệu lực từ 1/1/2023) còn ba cách hòa nữa: <b>lặp lại ba lần</b> cùng một thế cờ (người chơi yêu cầu), <b>50 nước</b> liên tiếp không ăn quân và không đi Tốt (người chơi yêu cầu), và tự động hòa khi lặp lại năm lần hoặc 75 nước. Ván cũng hòa khi không bên nào còn đủ quân để chiếu hết (ví dụ Vua với Vua, Vua + Tượng với Vua).</p><p>Bàn minh họa áp dụng: chiếu hết, hòa pat, lặp lại ba lần, 50 nước và thiếu quân chiếu hết. Tốt phong cấp tự thành Hậu cho gọn – trong thi đấu bạn được chọn, và đôi khi phong thành Mã mới đúng (gọi là “phong cấp thấp”).</p>'
    ] },
    khaicuoc: { title: 'Mười nước đầu: ba nguyên tắc và bẫy bốn nước', t: [
      '<p>Ba nguyên tắc khai cuộc: <b>chiếm trung tâm</b> (các ô e4, d4, e5, d5), <b>ra quân nhẹ</b> (Mã, Tượng) trước, <b>nhập thành sớm</b> cho Vua an toàn. Đừng đưa Hậu ra quá sớm và đừng đi một quân hai lần khi chưa cần.</p><p>Cái bẫy người mới hay mắc nhất: bị chiếu hết chỉ sau 4 nước vì Tốt f7 (ô chỉ có Vua bảo vệ). Thử cầm quân Đen xem bạn có tránh được không: <button class="cue" data-cue="pz-4">▶ Bẫy bốn nước</button></p>',
      '<p>Bẫy bốn nước (Scholar’s mate): Trắng đi e4, Tượng c4, Hậu h5 (hoặc f3), cả hai cùng nhắm ô f7, rồi Hậu ăn f7 chiếu hết. Cách chặn đơn giản: …e6 hoặc …g6, …Hậu e7, hoặc …Mã f6 <b>trước</b> khi Hậu đến h5. Nếu Hậu Trắng đã ở h5, đừng đi Mã f6 – nước ấy đuổi Hậu nhưng không che f7.</p><p>Bài học rộng hơn: trước mỗi nước, hãy hỏi “đối phương vừa đi nhằm vào đâu?”. Phần lớn ván thua của người mới không do thiếu kiến thức khai cuộc, mà do bỏ qua một đe dọa một nước.</p>',
      '<p>Khai cuộc trong ván Deep Blue – Kasparov là <b>phòng thủ Caro-Kann</b> (1.e4 c6), biến Steinitz. Nước 7…h6 nhằm đuổi Mã g5, nhưng đi trước một nhịp nên cho phép 8.Mxe6! – hy sinh Mã lấy hai Tốt và thế tấn công kéo dài vào Vua Đen kẹt ở giữa. Trong thi đấu, những biến như thế được chuẩn bị ở nhà hàng chục nước; người chơi đỉnh cao dùng máy để soát lại từng biến trước giải.</p><p><button class="cue" data-cue="open">▶ Xem lại ván 6, dừng ở nước 8</button></p>'
    ] },
    may: { title: 'Máy và người: từ Deep Blue đến hôm nay', t: [
      '<p>Năm 1997 máy thắng nhà vô địch thế giới. Ngày nay, phần mềm cờ chạy trên điện thoại đã mạnh hơn mọi kỳ thủ. Nhưng con người vẫn thi đấu với nhau – như người chạy vẫn thi chạy dù ô tô nhanh hơn. Máy trở thành <b>thầy dạy</b>: chơi xong, bấm phân tích để thấy mình hớ ở đâu.</p><p>Máy trên bàn minh họa này rất đơn giản: nó chỉ nhìn trước 3 nước. <button class="cue" data-cue="play">Thử thắng nó</button></p>',
      '<p>Deep Blue mạnh nhờ phần cứng chuyên dụng và tìm kiếm cực nhanh (khoảng 200 triệu thế mỗi giây theo IBM) cộng hàm đánh giá do người viết. Năm 2017, AlphaZero của DeepMind đi con đường khác: chỉ biết luật, tự chơi với chính mình hàng triệu ván và học ra cách đánh giá thế cờ bằng mạng nơ-ron (bài báo trên tạp chí Science, 12/2018). Các phần mềm mạnh nhất ngày nay kết hợp cả hai hướng.</p><p>Mặt trái: chơi trực tuyến dễ bị gian lận bằng máy, nên các giải lớn kiểm soát thiết bị điện tử nghiêm ngặt và các trang cờ có hệ thống phát hiện gian lận.</p>',
      '<p>Máy trên trang này làm đúng ba việc của mọi chương trình cờ: <b>sinh nước đi hợp lệ</b> (đã kiểm bằng phép đếm chuẩn “perft”: 20 – 400 – 8.902 thế sau 1 – 2 – 3 nước từ thế xuất phát), <b>đánh giá thế cờ</b> (đếm giá trị quân, cộng chút điểm cho quân ở trung tâm và Tốt tiến xa), và <b>tìm kiếm</b> alpha–beta sâu 3 nước. Thiếu cái thứ tư – độ sâu và hàm đánh giá tốt – nên nó mạnh cỡ người mới chơi vài tháng.</p>'
    ] },
    hoc: { title: 'Học cờ: cho con và cho mình', t: [
      '<p>Trẻ 5–6 tuổi đã học được luật nếu học qua trò chơi nhỏ: chỉ dùng Tốt (“cuộc đua Tốt”), rồi thêm từng quân. Người lớn bắt đầu muộn vẫn tiến bộ nhanh nếu chơi đều và xem lại ván thua.</p><p>Quy tắc vàng khi chơi với trẻ: để trẻ thắng vừa đủ, và thua thì cùng tìm “nước nào làm mình thua”. Chơi cờ để vui, <b>không cá cược</b>.</p>',
      '<p>Lộ trình gợi ý: tuần 1–2 thuộc luật và chiếu hết bằng Hậu + Vua, Xe + Vua; tuần 3–6 giải mỗi ngày vài bài tập “chiếu hết trong 1–2 nước”; sau đó chơi ván có thời gian (ví dụ 15 phút + 10 giây mỗi nước) và xem lại mỗi ván thua. Việt Nam có nhiều câu lạc bộ cờ vua ở nhà văn hóa, nhà thiếu nhi, trường học; và có các đại kiện tướng như Lê Quang Liêm, Nguyễn Ngọc Trường Sơn để trẻ có hình mẫu.</p>',
      '<p>Xếp hạng Elo cho biết bạn ở đâu so với người khác. Chênh 200 điểm nghĩa là người cao hơn được kỳ vọng ghi khoảng 0,76 điểm mỗi ván (xem phép tính trong hộp Đào sâu). Đừng chạy theo con số quá sớm: với người mới, số ván đã <b>xem lại</b> quan trọng hơn số ván đã thắng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<dl class="terms"><dt>Chiếu</dt><dd>Nước đi tấn công Vua đối phương.</dd><dt>Chiếu hết</dt><dd>Vua bị chiếu mà không thoát được: thua.</dd><dt>Hòa pat</dt><dd>Không bị chiếu nhưng hết nước đi hợp lệ: hòa.</dd><dt>Nhập thành</dt><dd>Vua đi hai ô về phía Xe, Xe nhảy qua đứng cạnh.</dd></dl>',
      '<dl class="terms"><dt>Bắt tốt qua đường (en passant)</dt><dd>Ăn Tốt vừa đi hai ô như thể nó đi một ô, ngay nước sau.</dd><dt>Phong cấp</dt><dd>Tốt tới hàng cuối đổi thành quân khác.</dd><dt>Khai cuộc · Trung cuộc · Tàn cuộc</dt><dd>Ba giai đoạn của ván cờ.</dd><dt>Ký hiệu đại số</dt><dd>Cột a–h, hàng 1–8; ví dụ Me4 = Mã đến e4 (tiếng Anh: Ne4).</dd></dl>',
      '<dl class="terms"><dt>Elo</dt><dd>Hệ số xếp hạng theo kết quả so với kỳ vọng.</dd><dt>Perft</dt><dd>Phép đếm số thế cờ sau n nước để kiểm tra chương trình đúng luật.</dd><dt>Alpha–beta</dt><dd>Cách cắt bớt nhánh không cần xem khi tìm nước tốt nhất.</dd><dt>Cờ 960 (Fischer Random)</dt><dd>Biến thể xếp ngẫu nhiên hàng quân sau, giảm học thuộc khai cuộc.</dd></dl>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới học', icon: '🌱', intro: 'Tôi biết quân Mã đi hình chữ L, còn lại thì mơ hồ. Tôi muốn chơi được một ván đàng hoàng.', order: ['banco', 'luat', 'khaicuoc', 'hoc', 'may', 'thuatngu'],
      notes: { banco: 'Người mới: học Mã kỹ nhất – đó là quân hay “bất ngờ” nhất với người mới.', khaicuoc: 'Nếu chỉ nhớ một điều: đừng để ô f7 (hoặc f2) chỉ có Vua bảo vệ khi Hậu và Tượng đối phương cùng nhắm vào.' } },
    { id: 'phu-huynh', name: 'Phụ huynh có con học cờ', icon: '👨‍👧', intro: 'Con tôi bắt đầu đi học cờ. Tôi muốn hiểu đủ để chơi cùng con, và biết cho con học thế nào là vừa.', order: ['hoc', 'banco', 'luat', 'khaicuoc', 'may', 'thuatngu'],
      notes: { hoc: 'Phụ huynh: cùng con xem lại ván thua quan trọng hơn khen ván thắng.', luat: 'Trẻ rất thích luật “bắt tốt qua đường” và “phong cấp” – dùng chúng làm phần thưởng sau mỗi buổi học luật cơ bản.' } },
    { id: 'su-gia', name: 'Sử gia', icon: '📜', intro: 'Hậu từng là quân yếu nhất bàn cờ. Điều gì đã biến nó thành quân mạnh nhất – và khi nào?', order: ['banco', 'luat', 'may', 'khaicuoc', 'hoc', 'thuatngu'],
      notes: { banco: 'Trong cờ chaturanga và shatranj, quân đứng cạnh Vua chỉ đi chéo một ô; Hậu “toàn năng” xuất hiện ở châu Âu cuối thế kỷ 15.', may: 'Năm 1997 là một mốc của lịch sử máy tính, không chỉ của cờ vua.' } },
    { id: 'ky-thu', name: 'Kỳ thủ thi đấu', icon: '♟️', intro: 'Tôi chơi giải, có hệ số. Tôi muốn hiểu luật hòa cho chính xác và vì sao ván 6 năm 1997 kết thúc nhanh thế.', order: ['luat', 'khaicuoc', 'may', 'hoc', 'banco', 'thuatngu'],
      notes: { luat: 'Kỳ thủ: lặp ba lần và 50 nước là hòa <b>khi có yêu cầu</b>; năm lần và 75 nước thì trọng tài tuyên hòa.', khaicuoc: 'Ván 6 là ví dụ kinh điển của việc nhầm thứ tự nước trong một biến khai cuộc đã biết.' } },
    { id: 'may-tinh', name: 'Nhà khoa học máy tính', icon: '💻', intro: 'Sinh nước, đánh giá, tìm kiếm. Tôi muốn xem một máy cờ nhỏ được viết thế nào và vì sao độ sâu quan trọng.', order: ['may', 'banco', 'luat', 'khaicuoc', 'hoc', 'thuatngu'],
      notes: { may: 'Perft 20 – 400 – 8.902 là bài kiểm tra đầu tiên của mọi bộ sinh nước đi; sai một luật nhỏ (bắt tốt qua đường) là số lệch ngay.', luat: 'Nhập thành và bắt tốt qua đường là hai luật làm bộ sinh nước đi phức tạp nhất: cần nhớ trạng thái ngoài vị trí quân.' } }
  ],
  close: { title: 'Lời kết: mười chín nước và một cái bắt tay', verb: 'ngồi vào bàn cờ', t: [
    '<p>Quay lại chiều 11/5/1997. Kasparov thua một cỗ máy sau 19 nước – nhưng gần ba mươi năm sau, hàng trăm triệu người vẫn ngồi vào bàn cờ với nhau. Máy không làm cờ vua chết; nó làm cờ vua có thêm một người thầy. <button class="cue" data-cue="open">▶ Xem lại ván 6</button> <button class="cue" data-cue="play">Chơi một ván với máy</button></p>',
    '<p>Học từ ván 6: một nhầm lẫn thứ tự nước ở khai cuộc có thể kết thúc ván trước cả khi trung cuộc bắt đầu. Học từ thế “Hậu thừa mà hòa”: thắng thế chưa phải thắng ván. <button class="cue" data-cue="open">▶ Xem lại ván 6</button></p>',
    '<p>Cờ vua và cờ tướng có chung tổ tiên xa là chaturanga, nhưng luật đã đưa hai trò đi hai hướng: một bên coi “vây hết nước” là hòa, bên kia coi là thắng; một bên cho Tốt phong Hậu, bên kia để Tốt mãi là Tốt. Đọc bài <a href="co-tuong-cho-nguoi-moi.html">Cờ tướng</a> để so sánh. <button class="cue" data-cue="open">▶ Xem lại ván 6</button></p>'
  ], challenge: [
    '<p>Thắng máy trên bàn minh họa một ván bằng quân Trắng. Gợi ý: nhập thành trước nước thứ 10 và đếm quân trước mỗi lần đổi.</p>',
    '<p>Chiếu hết bằng Hậu + Vua với Vua trong dưới 10 nước, ba lần liên tiếp, không lần nào hòa pat.</p>',
    '<p>Trong 4 tuần, mỗi ván thua đều ghi lại nước sai đầu tiên và loại lỗi (bỏ qua đe dọa, tính sai, sai kế hoạch). Cuối tháng đếm xem loại nào nhiều nhất.</p>'
  ] },
  warn: '<ul><li>Bài viết giới thiệu luật và cách chơi để giải trí, luyện trí. <b>Không cá cược</b>.</li><li>Máy chơi trên trang là máy đơn giản do HLV tự viết (nhìn trước 3 nước), không phải phần mềm thi đấu; Tốt phong cấp tự thành Hậu.</li><li>Luật tóm tắt theo Luật cờ FIDE hiện hành; ở giải đấu, điều lệ và trọng tài là căn cứ cuối cùng.</li></ul>',
  next: [
    ['Chiếu hết bằng Xe + Vua: phương pháp “chiếc hộp”', 'Thu hẹp vùng của Vua đối phương từng bước, không sợ hòa pat.'],
    ['Cờ 960: khi không còn sách khai cuộc', 'Xếp ngẫu nhiên hàng quân sau – thử ngay trên bàn tương tác.'],
    ['AlphaZero học cờ thế nào?', 'Tự chơi với chính mình, mạng nơ-ron và tìm kiếm Monte Carlo – giải thích bằng hình.']
  ]
};
window.GUIDE.deep = {
  banco: [
    ['Cơ chế: hạt thóc trên bàn cờ', '<div class="calc">Ô 1: 1 hạt · ô 2: 2 · ô 3: 4 · … · ô 64: 2<sup>63</sup><br>Tổng = 2<sup>64</sup> − 1 = 18.446.744.073.709.551.615 hạt<br>Nếu một hạt thóc nặng khoảng 0,025 g (ví dụ giả định) → ≈ 4,6 × 10<sup>11</sup> tấn</div><p>Câu chuyện người phát minh ra cờ xin vua thưởng thóc theo cách nhân đôi là một giai thoại, không phải sự kiện có thật; nhưng phép tính thì đúng, và nó cho thấy vì sao những thứ “nhân đôi mỗi bước” – như số thế cờ – vượt khỏi trực giác rất nhanh.</p>'],
    ['Lịch sử ít người biết: Hậu từng là quân yếu nhất', '<p>Trong chaturanga (Ấn Độ, khoảng thế kỷ 6) và shatranj (Ba Tư, Ả Rập), quân đứng cạnh Vua là quân cố vấn, chỉ đi chéo một ô. Bài thơ <i>Scachs d’amor</i>, viết khoảng năm 1475 ở Valencia (Tây Ban Nha), mô tả một ván cờ được xem là ván sớm nhất có ghi chép dùng Hậu và Tượng đi như ngày nay. Từ đó cờ nhanh và dữ hơn hẳn – có lúc người ta gọi nó là “cờ của Hậu điên”.</p>']
  ],
  luat: [
    ['Số liệu: các cách kết thúc ván theo Luật cờ FIDE', '<table class="mini"><tr><th>Tình huống</th><th>Kết quả</th></tr><tr><td>Chiếu hết</td><td>bên bị chiếu hết thua</td></tr><tr><td>Hòa pat</td><td>hòa ngay</td></tr><tr><td>Thế cờ lặp lại 3 lần</td><td>hòa khi có yêu cầu đúng thủ tục</td></tr><tr><td>50 nước không ăn quân, không đi Tốt</td><td>hòa khi có yêu cầu</td></tr><tr><td>Lặp lại 5 lần hoặc 75 nước</td><td>trọng tài tuyên hòa</td></tr><tr><td>Không bên nào đủ quân chiếu hết</td><td>hòa ngay</td></tr></table><p>Luật cờ FIDE bản có hiệu lực từ 1/1/2023 (Điều 5 và 9).</p>'],
    ['Cơ chế: vì sao thế “Hậu thừa” dễ hòa', '<div class="calc">Vua Đen ở góc h8 · Vua Trắng g6 · Hậu Trắng c7, Trắng đi<br>Hh7 hoặc Hc8: chiếu hết<br>Hf7?? → Vua Đen: g8 (Hậu khống chế), g7 (Vua + Hậu), h7 (Vua Trắng) → không còn ô, không bị chiếu → <b>hòa pat</b></div><p>Mẹo tránh: ở tàn cuộc Hậu + Vua, trước mỗi nước hãy đếm số ô Vua đối phương còn đi được; nếu nước của bạn làm con số đó về 0 mà không chiếu – dừng lại.</p>'],
    ['Tranh luận: hòa pat có nên là thắng?', '<p class="debate"><b>Một phía:</b> người làm Vua đối phương hết nước đã làm chủ hoàn toàn bàn cờ; tính thắng (như cờ tướng) sẽ giảm ván hòa ở đỉnh cao và thưởng cho kỹ thuật. <b>Phía kia:</b> hòa pat là “cứu cánh” cuối cùng của bên yếu, tạo nên những tàn cuộc đẹp và khó; đổi luật sẽ làm sai lệch cả kho lý thuyết tàn cuộc. <b>Hiện trạng:</b> FIDE giữ hòa pat; một số biến thể cờ thử luật khác để nghiên cứu.</p>']
  ],
  khaicuoc: [
    ['Số liệu: ván 6 Deep Blue – Kasparov, 11/5/1997', '<p>1.e4 c6 2.d4 d5 3.Mc3 dxe4 4.Mxe4 Md7 5.Mg5 Mgf6 6.Td3 e6 7.M1f3 h6 8.Mxe6 He7 9.O-O fxe6 10.Tg6+ Vd8 11.Tf4 b5 12.a4 Tb7 13.Xe1 Md5 14.Tg3 Vc8 15.axb5 cxb5 16.Hd3 Tc6 17.Tf5 exf5 18.Xxe7 Txe7 19.c4 1–0</p><p>Ký hiệu Việt: V Vua, H Hậu, X Xe, T Tượng, M Mã (bản tiếng Anh: K, Q, R, B, N). Bàn minh họa phát lại đúng 19 nước này; máy của trang kiểm từng nước là hợp lệ.</p>'],
    ['Tranh luận: cờ vua có bị “học thuộc” quá nhiều?', '<p class="debate"><b>Một phía:</b> ở đỉnh cao, người chơi chuẩn bị khai cuộc bằng máy hàng chục nước; nhiều ván hòa vì cả hai đều thuộc lòng. Bobby Fischer đề xuất cờ 960 năm 1996 – xếp ngẫu nhiên hàng quân sau – để đưa sáng tạo trở lại. <b>Phía kia:</b> chuẩn bị là một phần của tài năng, và cờ cổ điển vẫn đầy ván quyết liệt; cờ 960 làm mất kho tri thức khai cuộc tích lũy hàng trăm năm. <b>Hiện trạng:</b> cả hai cùng tồn tại; cờ 960 có giải vô địch riêng.</p>']
  ],
  may: [
    ['Cơ chế: vì sao máy phải “cắt tỉa”', '<div class="calc">Thế xuất phát: 20 nước → 400 thế sau 2 nước → 8.902 sau 3 → 197.281 sau 4 → ≈ 4,9 triệu sau 5<br>Số Shannon (cả ván ≈ 40 cặp nước, mỗi lần ≈ 30 lựa chọn): ≈ 10<sup>120</sup></div><p>Ba con số đầu do máy của trang đếm khi viết bài; số sau là giá trị perft chuẩn được công bố. Alpha–beta cho phép bỏ qua những nhánh chắc chắn không tốt hơn nhánh đã có, nên chương trình tốt chỉ xem một phần rất nhỏ của cây mà vẫn chọn đúng.</p>'],
    ['Lịch sử: Kasparov thắng trước, thua sau', '<table class="mini"><tr><th>Năm</th><th>Nơi</th><th>Kết quả</th></tr><tr><td>2/1996</td><td>Philadelphia</td><td>Kasparov thắng 4–2 (thua ván 1)</td></tr><tr><td>5/1997</td><td>New York</td><td>Deep Blue thắng 3½–2½</td></tr></table><p>Sau trận 1997, Kasparov đề nghị đấu lại nhưng IBM cho Deep Blue “nghỉ hưu”. Nguồn: IBM (lịch sử Deep Blue); Wikipedia – Deep Blue versus Kasparov, 1997, Game 6.</p>']
  ],
  hoc: [
    ['Cơ chế: tính điểm kỳ vọng Elo', '<div class="calc">E = 1 / (1 + 10<sup>(R<sub>đối thủ</sub> − R<sub>bạn</sub>)/400</sup>)<br>Bạn 1.600, đối thủ 1.400: E = 1 / (1 + 10<sup>−0,5</sup>) ≈ 0,76<br>Sau ván: R<sub>mới</sub> = R + K × (kết quả − E)<br>Thắng, K = 20: 1.600 + 20 × (1 − 0,76) ≈ 1.605 · Thua: 1.600 − 20 × 0,76 ≈ 1.585</div><p>FIDE dùng K = 40 cho người mới (tới 30 ván) và người dưới 18 tuổi có hệ số dưới 2.300, K = 20 cho người dưới 2.400, K = 10 từ 2.400 trở lên.</p>'],
    ['Tranh luận: học cờ có làm trẻ thông minh hơn?', '<p class="debate"><b>Một phía:</b> trẻ học cờ thường tập trung tốt hơn, quen lập kế hoạch và chịu thua; nhiều trường đưa cờ vào hoạt động ngoại khóa. <b>Phía kia:</b> các tổng quan nghiên cứu cho thấy hiệu quả “chuyển” sang toán, đọc hiểu thường nhỏ và không chắc chắn khi nghiên cứu được thiết kế chặt. <b>Cách hiểu hợp lý:</b> học cờ vì cờ hay và vì niềm vui chơi cùng nhau – lợi ích khác nếu có là phần thưởng thêm. Muốn hiểu thêm về giữ trí sáng: góc <a href="https://gieomamsuckhoe.com/#tri">Trí sáng ở Gieo Mầm Sức Khỏe</a>.</p>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" (quy tắc viết bài từ 9/12/2026) */
window.GUIDE.where = {
 "title": "Phổ biến ở đâu – giải nào để xem",
 "t": [
  "<p>Cờ vua chơi ở gần như mọi nước: Liên đoàn Cờ vua thế giới (FIDE) có gần 200 liên đoàn thành viên. Mạnh nhất là <b>Nga và các nước Liên Xô cũ</b>, <b>Ấn Độ</b>, <b>Mỹ</b>, <b>Trung Quốc</b>, <b>Na Uy</b>.</p><p>Lý do: luật giống nhau ở mọi nơi, chơi được qua mạng với người ở bên kia trái đất, và trẻ em học rất nhanh.</p>",
  "<p>Liên Xô biến cờ vua thành môn được nhà nước đầu tư, với trường lớp từ cấp cơ sở – vì thế suốt nửa sau thế kỷ 20 gần như mọi nhà vô địch đều đến từ đó. Ấn Độ nổi lên nhờ Viswanathan Anand, và tháng 12/2024 Gukesh trở thành nhà vô địch thế giới trẻ nhất lịch sử. Từ năm 2020, cờ vua bùng nổ trên mạng nhờ đại dịch và phim “The Queen’s Gambit”. Ở Việt Nam, Lê Quang Liêm là kỳ thủ nổi tiếng nhất.</p>",
  "<p>Ngôi vô địch thế giới được quyết định bằng một trận tay đôi giữa nhà vô địch và người thắng giải Ứng viên. Olympiad cờ vua (đồng đội, hai năm một lần) là giải đông người nhất: kỳ thứ 46 năm 2026 ở Samarkand (Uzbekistan). Mọi giải lớn đều được phát trực tiếp miễn phí kèm bình luận và thanh đánh giá của máy.</p>"
 ],
 "events": [
  [
   "Trận tranh ngôi vô địch thế giới",
   "khoảng 2 năm một lần",
   "đổi nơi tổ chức",
   "kênh YouTube của FIDE; Chess.com, Lichess phát trực tiếp miễn phí"
  ],
  [
   "Olympiad cờ vua",
   "2 năm một lần; 2026 ở Samarkand",
   "Uzbekistan (2026)",
   "trang FIDE; Lichess phát lại mọi ván"
  ],
  [
   "Tata Steel Chess",
   "tháng 1 hằng năm",
   "Wijk aan Zee, Hà Lan",
   "kênh YouTube của giải, Chess.com"
  ],
  [
   "Norway Chess",
   "khoảng tháng 5–6",
   "Na Uy",
   "kênh của giải, Chess.com"
  ],
  [
   "Vô địch thế giới cờ nhanh và cờ chớp",
   "cuối tháng 12",
   "đổi nơi tổ chức",
   "kênh YouTube của FIDE"
  ]
 ]
};
