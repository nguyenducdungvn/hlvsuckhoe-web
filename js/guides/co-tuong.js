/* Nội dung bài "Cờ tướng: chín mươi giao điểm, một dòng sông" – khung hiển thị ở js/guide.js,
   bàn cờ tương tác ở co-ban.js + stage-co-tuong.js. Viết 10/12/2026. */
window.GUIDE = {
  slug: 'co-tuong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi cho hay', 'Chuyên sâu'],
  open: { title: 'Mở đầu: trưa thứ Bảy ở Thượng Hải', t: [
    '<p>Trưa thứ Bảy 27/9/2025, ở Thượng Hải, một kỳ thủ Việt Nam 35 tuổi quê Vĩnh Long cầm quân Đen ngồi trước một tài năng trẻ 20 tuổi của chủ nhà. Gần hai giờ sau, đối thủ xin thua. <b>Lại Lý Huynh</b> trở thành nhà vô địch cờ tướng thế giới.</p><p>Từ năm 1990, chức vô địch cá nhân nam chưa từng rời khỏi tay các kỳ thủ Trung Quốc. Hôm ấy nó rời đi – bằng chính trò chơi mà ông bà ta vẫn bày ra ở vỉa hè, quán nước, sân đình. <button class="cue" data-cue="open">Ngồi vào ghế quân Đen</button></p>',
    '<p>Trận chung kết giải vô địch cờ tướng thế giới 2025 diễn ra ngày 27/9/2025 tại Thượng Hải. Lại Lý Huynh (sinh 1990, Vĩnh Long) cầm quân Đen gặp Doãn Thăng (Yin Sheng), 20 tuổi. Theo VnExpress, đối thủ xin thua sau gần hai giờ. Trước đó, Trung Quốc thắng cả 18 kỳ ở nội dung cá nhân nam cờ tiêu chuẩn kể từ giải đầu tiên năm 1990.</p><p>Việt Nam đã hai lần đứng sát ngôi vô địch: Nguyễn Thành Bảo vào chung kết năm 2009, chính Lại Lý Huynh vào chung kết năm 2023. Cả hai lần đều thua. Lần thứ ba thì khác. <button class="cue" data-cue="open">Ngồi vào ghế quân Đen</button></p>',
    '<p>Ở giải 2023 tại Houston (Mỹ), Lại Lý Huynh vào chung kết và thua Mạnh Thần (Meng Chen) ở loạt ván phân định; anh giữ được ngôi vô địch cờ nhanh – nội dung anh đã thắng năm 2022 ở Kuching (Malaysia). Hai năm sau, anh trở lại với quân Đen, quân đi sau, và thắng ván quyết định ngay trên đất Trung Quốc.</p><p>Chi tiết “cầm quân Đen” đáng để ý. Trong cờ tướng, Đỏ đi trước và thường được coi là có chút lợi thế. Thắng bằng quân Đen trong một trận chung kết nghĩa là đã chịu được thế chủ động của đối phương rồi lật lại. Bài này không chép lại ván đấu ấy; nó cho bạn ngồi vào đúng chiếc ghế đó và học từ đầu. <button class="cue" data-cue="open">Ngồi vào ghế quân Đen</button></p>'
  ] },
  beauty: { title: 'Vì sao một bàn cờ gỗ giữ chân người ta cả đời', t: [
    '<p>Cờ tướng là một trận đánh thu nhỏ: hai đạo quân, mỗi bên 16 quân, đóng ở hai bờ một con sông. Không có xúc xắc, không có may rủi – mọi điều xảy ra trên bàn đều do hai người chọn. Thắng thì vì mình nhìn xa hơn; thua thì cũng chẳng đổ cho ai được.</p><p>Cái hay là quân nào cũng có “tính cách”: Xe thẳng thắn, Pháo phải có người đỡ mới ra đòn, Mã hay bị vướng chân, Tượng chỉ giữ nhà, Tốt chậm mà không bao giờ lùi. <button class="cue" data-cue="play">Chơi thử một ván với máy</button></p>',
    '<p>Ở Việt Nam, cờ tướng là môn trí tuệ phổ biến bậc nhất: bàn cờ nhựa ở quán trà đá, “cờ thế” bày trên vỉa hè thách người qua đường, cờ người ở hội làng ngày xuân. Nó cũng là môn thể thao có giải quốc gia, có đội tuyển, có huy chương SEA Games và Asiad.</p><p>Vẻ đẹp của cờ tướng nằm ở <b>nhịp</b>: khai cuộc nhanh và dữ (Pháo đầu nhắm thẳng vào Tướng ngay nước đầu tiên), trung cuộc là những đòn phối hợp Xe – Pháo – Mã, tàn cuộc thì từng nước Tốt, từng bước Tướng đều tính bằng chân tơ kẽ tóc.</p>',
    '<p>So với cờ vua, cờ tướng có ít quân “mạnh tự do” hơn và nhiều ràng buộc hình học hơn: sông chặn Tượng, cung nhốt Tướng và Sĩ, chân Mã có thể bị chèn, Pháo cần ngòi. Chính những ràng buộc ấy làm thế cờ <b>mở nhanh</b> và đòn tấn công xuất hiện sớm. Một luật rất riêng – hai Tướng không được nhìn thẳng mặt nhau – biến cả Tướng của mình thành một quân tấn công từ xa.</p>'
  ] },
  blocks: {
    banco: { title: 'Bàn cờ: chín mươi giao điểm, một dòng sông', t: [
      '<p>Quân cờ tướng đứng trên <b>giao điểm</b> các đường kẻ, không đứng trong ô. Bàn có 9 đường dọc, 10 đường ngang: 90 giao điểm. Giữa bàn là <b>sông</b> (chữ “Sở hà – Hán giới”). Mỗi bên có một <b>cung</b> 3 × 3 vạch chéo – nơi Tướng ở.</p><p>Bảy loại quân, bấm để xem mỗi quân đi đâu: <button class="cue" data-cue="piece-r">Xe</button> <button class="cue" data-cue="piece-n">Mã</button> <button class="cue" data-cue="piece-c">Pháo</button> <button class="cue" data-cue="piece-b">Tượng</button> <button class="cue" data-cue="piece-a">Sĩ</button> <button class="cue" data-cue="piece-k">Tướng</button> <button class="cue" data-cue="piece-p">Tốt</button></p>',
      '<ul><li><b>Xe</b>: đi thẳng ngang dọc bao xa cũng được, không nhảy qua quân. Quân mạnh nhất.</li><li><b>Mã</b>: đi một bước thẳng rồi một bước chéo (hình chữ “nhật”). Nếu có quân đứng ngay cạnh theo hướng đi – <b>cản chân mã</b> – thì không đi được hướng đó.</li><li><b>Pháo</b>: đi như Xe, nhưng muốn <b>ăn</b> thì phải nhảy qua đúng một quân làm “ngòi”.</li><li><b>Tượng</b>: đi chéo đúng hai điểm, không qua sông, bị <b>cản mắt</b> nếu điểm giữa có quân.</li><li><b>Sĩ</b>: đi chéo một điểm, trong cung. <b>Tướng</b>: đi ngang dọc một điểm, trong cung.</li><li><b>Tốt</b>: tiến một điểm; qua sông rồi được đi ngang; không bao giờ lùi.</li></ul><p><button class="cue" data-cue="piece-n">Xem Mã bị cản chân</button> <button class="cue" data-cue="piece-c">Xem Pháo cần ngòi</button></p>',
      '<p>Có thể “đếm sức” mỗi quân bằng số điểm nó đi tới được. Xe giữa bàn trống luôn có 17 điểm (8 theo hàng ngang + 9 theo hàng dọc). Mã tối đa 8 điểm, nhưng mỗi chân bị chèn mất 2. Tượng có đúng 7 vị trí trên cả phần sân nhà, Sĩ có 5, Tướng có 9. Tốt có 5 vị trí xuất phát, qua sông mới mạnh lên.</p><p>Đó là lý do các quân phòng thủ (Sĩ, Tượng) được quy ước rẻ, còn Xe đắt nhất. Bật lớp đo để thấy mỗi bên đang khống chế bao nhiêu giao điểm. <button class="cue" data-cue="layer">📏 Vùng khống chế</button></p>'
    ] },
    luat: { title: 'Năm luật làm cờ tướng khác mọi trò chơi', t: [
      '<p>① <b>Lộ mặt tướng</b>: hai Tướng không được đứng trên cùng một đường dọc mà ở giữa không có quân nào. ② <b>Pháo cần ngòi</b> để ăn. ③ <b>Cản chân mã, cản mắt tượng</b>. ④ <b>Hết nước đi là thua</b> – kể cả khi không bị chiếu. ⑤ <b>Không được chiếu dai</b> để cầu hòa.</p><p>Thử tự mình “dính” từng luật: <button class="cue" data-cue="pz-mat">▶ Tướng cũng biết đánh</button> <button class="cue" data-cue="pz-vay">▶ Vây cho hết nước</button> <button class="cue" data-cue="pz-dai">▶ Thử chiếu dai</button></p>',
      '<p>Luật lộ mặt tướng nghe như luật cấm, nhưng thực ra là một <b>vũ khí</b>: Tướng của bạn khống chế cả đường dọc nó đang đứng. Trong thế “Tướng cũng biết đánh”, Tướng Đen không thể né sang giữa vì sẽ đối mặt Tướng Đỏ – và chỉ một nước Xe là đủ chiếu hết.</p><p>Luật “hết nước là thua” khác hẳn cờ vua. Trong cờ vua, đối phương không bị chiếu mà hết nước đi thì <b>hòa</b> (gọi là hòa pat). Trong cờ tướng, đó là <b>thắng</b>. Cùng một ý “vây cho đối phương hết đường”, hai trò chơi cho hai kết cục ngược nhau. Còn chiếu dai: nếu bạn chiếu đi chiếu lại cùng một kiểu để khỏi thua, luật buộc bạn phải đổi nước; cố lặp lại thì bị xử thua. <button class="cue" data-cue="pz-dai">▶ Thử chiếu dai</button></p>',
      '<p>Luật chiếu dai và “đuổi dai” là phần phức tạp nhất của cờ tướng. Bản luật của Liên đoàn Cờ tướng châu Á cấm chiếu dai (một hay nhiều quân thay nhau chiếu không ngừng) và cấm đuổi dai một quân không được bảo vệ; nếu cả hai bên cùng phạm thì có thể xử hòa. Chi tiết giữa các bộ luật (châu Á, Trung Quốc, giải phong trào) không hoàn toàn giống nhau – trọng tài là người quyết định ở giải thật.</p><p>Trên bàn minh họa, máy dùng một quy tắc đơn giản: thế cờ lặp lại lần thứ ba mà bên vừa đi đã chiếu trong cả ba nước gần nhất thì bên đó bị xử thua; lặp lại mà không phải chiếu dai thì xử hòa.</p>'
    ] },
    kyhieu: { title: 'Đọc biên bản: “P2-5” nghĩa là gì', t: [
      '<p>Người chơi cờ ghi nước đi bằng ký hiệu ngắn. <b>P2-5</b> đọc là “Pháo hai bình năm”: Pháo ở cột 2 đi ngang sang cột 5. Cột được đánh số 1 đến 9 <b>từ phải sang trái của mỗi bên</b>. Dấu chấm “.” là tiến, gạch chéo “/” là thoái (lùi), gạch ngang “-” là bình (đi ngang).</p><p>Xem nước khai cuộc phổ biến nhất được ghi thế nào ở biên bản bên phải bàn cờ: <button class="cue" data-cue="opening">▶ Pháo đầu – Bình phong mã</button></p>',
      '<p>Chữ viết tắt: X Xe, M Mã, P Pháo, T Tượng, S Sĩ, Tg Tướng, B Tốt (binh). Quân đi thẳng (Xe, Pháo, Tốt, Tướng) khi tiến hay thoái thì số sau dấu là <b>số bước</b>; quân đi chéo (Mã, Tượng, Sĩ) thì số sau dấu là <b>cột đến</b>. Ví dụ <b>M2.3</b>: Mã cột 2 tiến lên cột 3; <b>X1-2</b>: Xe cột 1 bình sang cột 2. Hai quân cùng loại trên một cột thì ghi “t” (trước) và “s” (sau): Xt.1.</p><p>Vì mỗi bên đếm cột từ tay phải mình, “cột 5” luôn là đường giữa của cả hai bên. Bấm nút góc nhìn để xoay bàn và đọc số cột từ phía quân Đen. <button class="cue" data-cue="flip">Xoay bàn sang phía Đen</button></p>',
      '<p>Ghi biên bản không chỉ để thi đấu. Kỳ thủ học bằng cách <b>đánh lại</b> những ván hay, ghi chú chỗ mình định đi khác. Máy tính và các trang chơi trực tuyến dùng hệ tọa độ khác (cột a–i, hàng 0–9, như “h2e2”), nên khi đọc sách Trung Quốc, sách Việt và phần mềm, cần một bảng chuyển. Biên bản bên phải bàn cờ minh họa ghi theo kiểu Việt; khung chữ trong mã nguồn của trang dùng tọa độ máy.</p><p>Một chỗ hay bị nhầm: với Mã, Tượng, Sĩ, “M8.7” không phải đi 7 bước mà là đến cột 7. Đọc sai một chữ số là cả ván cờ đánh lại sai từ đó.</p>'
    ] },
    chienthuat: { title: 'Ba giai đoạn của một ván cờ', t: [
      '<p><b>Khai cuộc</b> (khoảng 10 nước đầu): đưa quân ra trận, nhất là Xe. <b>Trung cuộc</b>: các quân phối hợp tấn công, đổi quân. <b>Tàn cuộc</b>: còn ít quân, từng nước Tốt và Tướng đều quan trọng.</p><p>Ba lời khuyên cho người mới: ra Xe sớm; đừng đi một quân nhiều lần khi quân khác còn ở nhà; trước mỗi nước, hỏi “đối phương vừa đe dọa gì?”. <button class="cue" data-cue="opening">▶ Xem một khai cuộc</button> <button class="cue" data-cue="play">Chơi thử với máy</button></p>',
      '<p>Khai cuộc phổ biến nhất là <b>Pháo đầu</b> (P2-5): Pháo vào đường giữa, nhắm thẳng Tướng qua ngòi là Tốt giữa. Bên Đen hay đáp bằng <b>Bình phong mã</b> (hai Mã cùng lên che đường giữa) hoặc <b>Thuận pháo</b>, <b>Nghịch pháo</b>. Trong làng cờ có câu truyền miệng “ba nước không ra Xe, ván cờ ắt thua” – nói quá, nhưng đúng tinh thần: Xe ở góc bàn là Xe chưa làm việc.</p><p>Trung cuộc có những “mẫu đòn” cần thuộc: Xe – Pháo chiếu hết trên đường giữa, Mã ngọa tào (Mã đứng sát cung chiếu cùng Xe), Pháo trùng (hai Pháo cùng một cột). Bật <b>lớp đo</b> để xem bên nào đang khống chế nhiều giao điểm hơn – thường đó là bên đang chủ động. <button class="cue" data-cue="layer">📏 Vùng khống chế</button></p>',
      '<p>Giá trị quân thay đổi theo giai đoạn. Kinh nghiệm làng cờ: <b>Pháo mạnh khi bàn còn đông quân</b> (dễ có ngòi), <b>Mã mạnh hơn khi về tàn cuộc</b> (ít quân cản chân). Tốt qua sông, nhất là Tốt áp sát cung, có thể đáng giá gần bằng một Mã.</p><p>Máy chơi trên bàn minh họa dùng đúng bảng giá trị quy ước ấy cộng một chút điểm cho Tốt qua sông, nhìn trước 3 nước. Nó đủ để trừng phạt một nước hớ, nhưng không hiểu “thế”. Các phần mềm hiện đại thì khác: chúng đã vượt xa kỳ thủ hàng đầu, và các kỳ thủ dùng chúng để soi lại ván đấu, giống hệt cờ vua.</p>'
    ] },
    vietnam: { title: 'Từ vỉa hè đến ngôi vô địch', t: [
      '<p>Ở Việt Nam, cờ tướng ở khắp nơi: quán trà đá đầu ngõ, bàn cờ kê trên ghế đẩu, cờ người ở hội làng. Từ những bàn cờ ấy đi ra các kỳ thủ thi đấu ở giải quốc gia, giải châu Á, giải thế giới – và năm 2025, một nhà vô địch thế giới.</p><p>Một lưu ý quan trọng: chơi cờ là để vui và luyện trí, <b>không cá cược</b>. “Cờ thế” bày trên vỉa hè thường là thế cờ đã được tính sẵn để người qua đường thua tiền – nên xem cho biết, đừng đặt tiền.</p>',
      '<p>Những cột mốc của cờ tướng Việt Nam ở đấu trường thế giới: Nguyễn Thành Bảo vào chung kết vô địch thế giới năm 2009; Lại Lý Huynh vô địch cờ nhanh thế giới năm 2022 (Kuching) và 2023 (Houston), vào chung kết năm 2023, rồi vô địch thế giới năm 2025 tại Thượng Hải. Anh cũng giành huy chương vàng SEA Games 2023 và huy chương ở Asiad Hàng Châu.</p><p>Muốn chơi có bài bản: tìm câu lạc bộ cờ ở nhà văn hóa, trường học; tập “cờ thế” (bài tập chiếu hết) mỗi ngày; đánh lại các ván của kỳ thủ giỏi theo biên bản.</p>',
      '<p>Về “cờ thế” ăn tiền: thế cờ được dàn sao cho nước tự nhiên nhất lại thua, còn lời giải thì dài và khuất. Người bày cờ thuộc lời giải; người qua đường nhìn vài giây rồi đặt cược. Đó là một trò lừa có tính toán, không phải thi tài – và đánh bạc là vi phạm pháp luật.</p><p>Muốn luyện thế cờ đúng cách: giải bài tập có lời giải công khai, tự đặt giới hạn thời gian, và ghi lại những thế mình giải sai để làm lại sau một tuần. <button class="cue" data-cue="pz-mat">▶ Một thế cờ nhỏ</button></p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<dl class="terms"><dt>Chiếu</dt><dd>Nước đi đe dọa ăn Tướng đối phương ngay nước sau.</dd><dt>Chiếu hết</dt><dd>Bị chiếu mà không còn cách nào gỡ: thua.</dd><dt>Cung</dt><dd>Ô 3 × 3 có hai đường chéo, nơi Tướng và Sĩ ở.</dd><dt>Sông (Sở hà – Hán giới)</dt><dd>Khoảng giữa bàn chia đôi hai bên.</dd></dl>',
      '<dl class="terms"><dt>Ngòi (pháo giá)</dt><dd>Quân đứng giữa để Pháo nhảy qua mà ăn.</dd><dt>Cản chân mã, cản mắt tượng</dt><dd>Quân chặn đường đi của Mã, Tượng.</dd><dt>Lộ mặt tướng</dt><dd>Hai Tướng trên cùng đường dọc không có quân giữa – không được để xảy ra.</dd><dt>Tiến · Thoái · Bình</dt><dd>Đi lên · đi lùi · đi ngang; ký hiệu . / -</dd></dl>',
      '<dl class="terms"><dt>Chiếu dai, đuổi dai</dt><dd>Lặp đi lặp lại nước chiếu (hoặc đuổi một quân) để cầu hòa; bị cấm.</dd><dt>Pháo đầu, Bình phong mã</dt><dd>Khai cuộc Pháo vào đường giữa; cách đáp dùng hai Mã che đường giữa.</dd><dt>Mã ngọa tào, Pháo trùng</dt><dd>Hai mẫu đòn chiếu hết kinh điển.</dd><dt>Tàn cuộc</dt><dd>Giai đoạn cuối, còn ít quân.</dd></dl>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới học', icon: '🌱', intro: 'Tôi biết bàn cờ trông thế nào nhưng chưa biết quân nào đi ra sao. Tôi muốn chơi được một ván tử tế với bố tôi.', order: ['banco', 'luat', 'chienthuat', 'kyhieu', 'vietnam', 'thuatngu'],
      notes: { banco: 'Người mới: học quân Xe và Pháo trước – hai quân này quyết định phần lớn ván cờ của người mới chơi.', luat: 'Ghi nhớ một câu: đi quân nào cũng nhìn xem có làm hai Tướng đối mặt không.' } },
    { id: 'via-he', name: 'Kỳ thủ quán trà đá', icon: '☕', intro: 'Tôi chơi mấy chục năm ở đầu ngõ, đi nhanh, nói nhiều. Tôi muốn biết vì sao mình hay thua đúng mấy kiểu quen thuộc.', order: ['chienthuat', 'luat', 'kyhieu', 'vietnam', 'banco', 'thuatngu'],
      notes: { chienthuat: 'Người chơi lâu năm hay thua vì “ra Xe muộn” và vì chỉ nhìn nước mình mà quên nước đối phương vừa đi.', vietnam: 'Đã xem nhà vô địch đánh ván nào chưa? Đánh lại một ván theo biên bản là cách tiến bộ nhanh nhất.' } },
    { id: 'su-gia', name: 'Sử gia', icon: '📜', intro: 'Trò chơi này từ đâu ra? Có phải cùng gốc với cờ vua? Vì sao trên bàn lại có chữ “Sở – Hán”?', order: ['banco', 'vietnam', 'luat', 'kyhieu', 'chienthuat', 'thuatngu'],
      notes: { banco: 'Chữ “Sở hà – Hán giới” gợi nhớ cuộc tranh hùng Sở – Hán cuối thế kỷ 3 trước Công nguyên; nhưng bàn cờ ra đời muộn hơn nhiều.', luat: 'Luật lộ mặt tướng không có ở cờ vua hay shogi – một dấu hiệu riêng của nhánh cờ Trung Hoa.' } },
    { id: 'hlv', name: 'Thầy dạy cờ cho trẻ', icon: '📋', intro: 'Tôi dạy các cháu 7–10 tuổi. Tôi cần cách dạy luật cho dễ nhớ và bài tập nhỏ để các cháu tự tìm ra.', order: ['luat', 'banco', 'chienthuat', 'kyhieu', 'vietnam', 'thuatngu'],
      notes: { luat: 'Thầy dạy cờ: cho trẻ tự “dính” luật trên bàn minh họa trước, rồi mới giải thích – trẻ nhớ lâu hơn.', kyhieu: 'Tập ghi biên bản từ buổi thứ hai: trẻ ghi được thì mới tự xem lại ván của mình được.' } },
    { id: 'lap-trinh', name: 'Người lập trình', icon: '💻', intro: 'Tôi muốn biết máy tính chơi cờ thế nào: sinh nước đi, đánh giá thế cờ, tìm nước tốt nhất.', order: ['banco', 'chienthuat', 'luat', 'kyhieu', 'vietnam', 'thuatngu'],
      notes: { banco: 'Với người lập trình, mỗi luật là một điều kiện trong hàm sinh nước đi; luật lộ mặt tướng là điều kiện “vua bị chiếu từ xa” đặc biệt.', chienthuat: 'Máy trên trang này chỉ nhìn trước 3 nước – đủ để bạn thấy vì sao độ sâu tìm kiếm quan trọng đến thế.' } }
  ],
  close: { title: 'Lời kết: ngồi vào ghế quân Đen', verb: 'ngồi vào bàn cờ', t: [
    '<p>Quay lại trưa 27/9/2025 ở Thượng Hải. Lại Lý Huynh cầm quân Đen – quân đi sau – và thắng. Bạn không cần vô địch thế giới; chỉ cần ngồi vào bàn, ra Xe sớm, và mỗi nước hỏi “đối phương muốn gì?”. <button class="cue" data-cue="open">Ngồi vào ghế quân Đen</button> <button class="cue" data-cue="play">Chơi một ván với máy</button></p>',
    '<p>Từ vỉa hè đến ngôi vô địch là một con đường dài, nhưng nó bắt đầu giống nhau: thuộc luật, ghi biên bản, giải bài tập, đánh lại ván hay, và thua thật nhiều ván rồi tự hỏi vì sao. <button class="cue" data-cue="open">Ngồi vào ghế quân Đen</button></p>',
    '<p>Cờ tướng và cờ vua có thể chung một tổ tiên xa, nhưng mỗi bên đã đi con đường riêng: một bên thưởng cho việc vây đối phương hết nước, bên kia coi đó là hòa. Học cả hai giúp bạn thấy luật chơi định hình cách người ta nghĩ như thế nào. <button class="cue" data-cue="open">Ngồi vào ghế quân Đen</button> – và đọc tiếp bài <a href="co-vua-cho-nguoi-moi.html">Cờ vua</a> để so sánh.</p>'
  ], challenge: [
    '<p>Thắng máy trên bàn minh họa một ván bằng quân Đỏ. Gợi ý: ra hai Xe trước nước thứ 8, và đừng để Pháo của mình bị ăn không.</p>',
    '<p>Ghi biên bản một ván bạn chơi với người thật (giấy bút là đủ), rồi đánh lại ở nhà và đánh dấu ba nước bạn muốn đi khác.</p>',
    '<p>Mỗi ngày giải 3 thế cờ chiếu hết trong 2 nước, trong 4 tuần. Ghi lại thời gian giải và số thế giải sai; tuần thứ tư so với tuần đầu.</p>'
  ] },
  warn: '<ul><li>Bài viết giới thiệu luật và cách chơi để giải trí, luyện trí. <b>Không cá cược</b>; cờ thế ăn tiền trên vỉa hè là trò lừa có tính toán.</li><li>Máy chơi trên trang là máy đơn giản do HLV tự viết (nhìn trước 3 nước), không phải phần mềm thi đấu.</li><li>Luật chiếu dai, đuổi dai ở giải thật theo bộ luật của ban tổ chức và quyết định của trọng tài; bàn minh họa dùng quy tắc rút gọn.</li></ul>',
  next: [
    ['Mười thế cờ chiếu hết người mới phải thuộc', 'Mã ngọa tào, Pháo trùng, Xe – Pháo đường giữa… mỗi thế một bàn tương tác.'],
    ['Tàn cuộc Tốt: khi một bước chân là thắng thua', 'Tốt qua sông, Tướng lộ mặt và những tàn cuộc kinh điển.'],
    ['Máy chơi cờ tướng nghĩ thế nào?', 'Sinh nước đi, đánh giá thế cờ, tìm kiếm alpha–beta – tự thử độ sâu 1, 2, 3.']
  ]
};
window.GUIDE.deep = {
  banco: [
    ['Số liệu: bàn cờ và giá trị quân (quy ước phổ biến)', '<table class="mini"><tr><th>Quân</th><th>Số quân mỗi bên</th><th>Số vị trí có thể đứng</th><th>Giá trị quy ước</th></tr><tr><td>Xe</td><td>2</td><td>90</td><td>9</td></tr><tr><td>Pháo</td><td>2</td><td>90</td><td>4,5</td></tr><tr><td>Mã</td><td>2</td><td>90</td><td>4</td></tr><tr><td>Tượng</td><td>2</td><td>7</td><td>2</td></tr><tr><td>Sĩ</td><td>2</td><td>5</td><td>2</td></tr><tr><td>Tướng</td><td>1</td><td>9</td><td>–</td></tr><tr><td>Tốt</td><td>5</td><td>55*</td><td>1 (qua sông ≈ 2)</td></tr></table><p>Bàn 9 × 10 = 90 giao điểm, 32 quân. *Tốt: 5 điểm xuất phát, 5 điểm ngay trước sông cùng cột, và 45 điểm bên kia sông. Giá trị quân là quy ước kinh nghiệm để máy và người mới ước lượng, không phải luật; mỗi tác giả cho con số hơi khác.</p>'],
    ['Lịch sử: “tượng hí” năm 569 và chuyện thời Đường', '<p>Văn bản sớm nhất có tên gọi “tượng” cho một trò chơi bàn cờ ở Trung Hoa là <i>Tượng kinh</i> do Bắc Chu Vũ Đế soạn năm 569 – nhưng trò “tượng hí” ấy mang màu sắc thiên văn và chưa chắc đã giống cờ tướng ngày nay. Thời Đường, các truyện kể gắn với Ngưu Tăng Nhụ (780–848) đã nhắc tới những quân cờ có tên Xe, Mã, Pháo… Cờ tướng được cho là đã gần như giống hiện nay từ khoảng thời Tống, dù mốc chính xác vẫn còn bàn cãi.</p>'],
    ['Tranh luận: cờ tướng sinh ra ở Trung Hoa hay đến từ Ấn Độ?', '<p class="debate"><b>Một phía:</b> cờ tướng là hậu duệ của chaturanga Ấn Độ (thế kỷ 6), cùng tổ tiên với cờ vua, shogi, cờ Thái – vì cùng có Vua, Xe, Mã, Tượng, Tốt và mục tiêu bắt Vua. <b>Phía kia:</b> một số nhà nghiên cứu dẫn <i>Tượng kinh</i> năm 569 – sớm hơn văn bản Ấn Độ đầu tiên nhắc tới cờ (khoảng năm 620 của Bāṇa) – để cho rằng nhánh Trung Hoa có gốc riêng. <b>Điều đang chắc:</b> trò “tượng hí” năm 569 chưa chắc là cờ tướng; còn các đặc điểm riêng (đứng trên giao điểm, sông, cung, Pháo) thì chắc chắn là sáng tạo của nhánh Trung Hoa.</p>']
  ],
  luat: [
    ['Cơ chế: vì sao “hết nước” lại thua', '<div class="calc">Cờ tướng: mục tiêu = làm đối phương <b>không còn nước đi hợp lệ</b><br>→ bị chiếu hết: thua · không bị chiếu mà hết nước: cũng thua<br>Cờ vua: mục tiêu = <b>chiếu hết</b> Vua<br>→ bị chiếu hết: thua · không bị chiếu mà hết nước: <b>hòa (pat)</b></div><p>Trong cờ tướng, Tướng bị nhốt trong cung và quân ít “tự do” hơn, nên thế hết nước xuất hiện nhiều hơn ở tàn cuộc; luật xử thắng giúp ván cờ có kết quả. Thử thế <button class="cue" data-cue="pz-vay">Vây cho hết nước</button> ở đây, rồi thử thế “Hậu thừa mà hòa” ở bài cờ vua.</p>'],
    ['Số liệu: so sánh nhanh cờ tướng và cờ vua', '<table class="mini"><tr><th></th><th>Cờ tướng</th><th>Cờ vua</th></tr><tr><td>Bàn</td><td>9 × 10 giao điểm</td><td>8 × 8 ô</td></tr><tr><td>Quân mỗi bên</td><td>16</td><td>16</td></tr><tr><td>Bên đi trước</td><td>Đỏ</td><td>Trắng</td></tr><tr><td>Vua/Tướng</td><td>chỉ trong cung</td><td>đi khắp bàn</td></tr><tr><td>Hết nước, không bị chiếu</td><td>thua</td><td>hòa</td></tr><tr><td>Phong cấp</td><td>không</td><td>Tốt thành Hậu, Xe, Tượng, Mã</td></tr><tr><td>Chiếu dai</td><td>bị cấm</td><td>được (thường thành hòa lặp ba lần)</td></tr></table>'],
    ['Tranh luận: luật chiếu dai có quá phức tạp?', '<p class="debate"><b>Một phía:</b> luật cấm chiếu dai, đuổi dai buộc bên có lợi thế phải được chơi tiếp, giữ cho cờ tướng ít ván hòa “vô vị”. <b>Phía kia:</b> các điều khoản về đuổi dai (quân nào được bảo vệ, chiếu xen đuổi…) rất phức tạp, mỗi bộ luật một khác, nhiều trường hợp phải chờ trọng tài phân xử – điều mà người chơi phong trào gần như không áp dụng được. <b>Cách làm phổ biến ở giải phong trào:</b> thỏa thuận trước một quy tắc đơn giản, như trên bàn minh họa này.</p>']
  ],
  kyhieu: [
    ['Số liệu: một khai cuộc ghi bằng hai hệ ký hiệu', '<table class="mini"><tr><th>Nước</th><th>Ký hiệu Việt</th><th>Tọa độ máy</th></tr><tr><td>1. Đỏ</td><td>P2-5</td><td>h2e2</td></tr><tr><td>1. Đen</td><td>M8.7</td><td>h9g7</td></tr><tr><td>2. Đỏ</td><td>M2.3</td><td>h0g2</td></tr><tr><td>2. Đen</td><td>M2.3</td><td>b9c7</td></tr><tr><td>3. Đỏ</td><td>X1-2</td><td>i0h0</td></tr><tr><td>3. Đen</td><td>X9-8</td><td>i9h9</td></tr></table><p>Tọa độ máy: cột a–i từ trái sang phải phía Đỏ, hàng 0–9 từ dưới lên. Đây là cách các phần mềm và trang chơi trực tuyến hay dùng (có biến thể khác).</p>']
  ],
  chienthuat: [
    ['Cơ chế: máy “nhìn trước 3 nước” nghĩa là gì', '<div class="calc">Mỗi thế khai cuộc có khoảng 40 nước hợp lệ (thế đầu: 44).<br>Nhìn 1 nước: ≈ 44 thế · 2 nước: 1.920 · 3 nước: 79.666 (con số đếm thật ở thế xuất phát)<br>Nhìn 6 nước: cỡ 10<sup>9</sup> – 10<sup>10</sup> thế</div><p>Ba con số đầu do máy đếm khi viết bài (thường gọi là “perft” – dùng để kiểm tra bộ sinh nước đi có đúng luật không). Vì số thế tăng gấp vài chục lần sau mỗi nước, máy mạnh không đếm hết mà <b>cắt tỉa</b> (alpha–beta) và dùng hàm đánh giá rất tốt để biết nhánh nào đáng xem.</p>'],
    ['Lịch sử ít người biết: “ba nước không ra Xe”', '<p>Câu truyền miệng trong làng cờ – bản tiếng Trung thường được dẫn là “tam bộ bất xuất xa, kỳ tất thâu” – là một lời răn hơn là một định luật: thực tế nhiều khai cuộc hiện đại ra Xe sau nước thứ ba. Ý của nó là Xe là quân mạnh nhất, để Xe nằm ở góc là để phí sức mạnh.</p>']
  ],
  vietnam: [
    ['Số liệu: Việt Nam ở các trận chung kết thế giới (cá nhân nam, cờ tiêu chuẩn)', '<table class="mini"><tr><th>Năm</th><th>Kỳ thủ Việt Nam</th><th>Kết quả</th></tr><tr><td>2009</td><td>Nguyễn Thành Bảo</td><td>Á quân</td></tr><tr><td>2023 (Houston)</td><td>Lại Lý Huynh</td><td>Á quân, thua ở loạt phân định</td></tr><tr><td>2025 (Thượng Hải)</td><td>Lại Lý Huynh</td><td><b>Vô địch</b></td></tr></table><p>Theo VnExpress (27/9/2025) và Wikipedia (Lại Lý Huynh). Trước 2025, kỳ thủ Trung Quốc thắng cả 18 kỳ ở nội dung này kể từ 1990.</p>'],
    ['Tranh luận: chơi cờ có làm đầu óc minh mẫn hơn?', '<p class="debate"><b>Một phía:</b> các nghiên cứu theo dõi người cao tuổi (như Verghese và cộng sự, NEJM 2003) thấy người hay chơi cờ, đọc sách, chơi nhạc ít bị sa sút trí tuệ hơn. <b>Phía kia:</b> đó là nghiên cứu quan sát – có thể chính người khỏe hơn thì chơi cờ nhiều hơn; các thử nghiệm luyện trí thường chỉ cải thiện đúng kỹ năng được luyện. <b>Cách hiểu hợp lý:</b> chơi cờ là một hoạt động trí tuệ và xã hội đáng có, nhưng không phải thuốc chữa bệnh. Muốn hiểu thêm về giữ trí sáng: xem góc <a href="https://gieomamsuckhoe.com/#tri">Trí sáng ở Gieo Mầm Sức Khỏe</a>.</p>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" (quy tắc viết bài từ 9/12/2026) */
window.GUIDE.where = {
 "title": "Phổ biến ở đâu – giải nào để xem",
 "t": [
  "<p>Cờ tướng phổ biến nhất ở <b>Trung Quốc</b> và <b>Việt Nam</b>, rồi Đài Loan, Hồng Kông, Singapore, Malaysia và các cộng đồng người Hoa khắp thế giới.</p><p>Lý do: bàn cờ rẻ, chơi được ở bất cứ đâu – vỉa hè, quán trà, công viên – và có người đứng xem, góp ý. Ở Việt Nam, cờ tướng gắn với hội làng, với các ông, các chú bên chén trà.</p>",
  "<p>Cờ tướng có mặt ở Việt Nam hàng trăm năm, trở thành một phần đời sống như cờ người ngày Tết. Việt Nam là một trong số ít nước ngoài Trung Quốc có đội tuyển đủ sức tranh ngôi vô địch thế giới – và năm 2025, Lại Lý Huynh đã làm được.</p>",
  "<p>Giải vô địch thế giới do Liên đoàn Cờ tướng thế giới tổ chức, thường hai năm một lần. Cờ tướng từng là môn thi đấu ở Đại hội Thể thao châu Á (2010 Quảng Châu, 2022 Hàng Châu). Trong nước có giải vô địch quốc gia hằng năm và nhiều giải phong trào gắn với lễ hội đầu xuân.</p>"
 ],
 "events": [
  [
   "Giải vô địch cờ tướng thế giới",
   "thường 2 năm một lần",
   "đổi nước đăng cai (2025: Thượng Hải)",
   "báo thể thao Việt Nam đưa tin; nhiều kênh YouTube bình cờ phát lại ván"
  ],
  [
   "Giải vô địch cờ tướng châu Á",
   "định kỳ",
   "châu Á",
   "trang Liên đoàn Cờ Việt Nam"
  ],
  [
   "Giải vô địch cờ tướng quốc gia",
   "hằng năm",
   "Việt Nam",
   "fanpage Liên đoàn Cờ Việt Nam; các kênh bình cờ"
  ],
  [
   "Hội cờ đầu xuân, cờ người",
   "dịp Tết, lễ hội",
   "đình làng, phố đi bộ",
   "xem tại chỗ – miễn phí"
  ]
 ]
};
