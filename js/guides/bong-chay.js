/* Nội dung bài "Bóng chày cho người mới: trò chơi của những lần thất bại" – khung ở js/guide.js, minh họa ở stage-bong-chay.js
   Viết 9/12/2026. Luật theo Official Baseball Rules (MLB); số liệu đồng hồ ném theo MLB 2023–2024. */
window.GUIDE = {
  slug: 'bong-chay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một đêm ở Miami', t: [
    '<p>Đêm 17/3/2026 ở Miami, trận chung kết World Baseball Classic – giải đấu giữa các đội tuyển quốc gia mạnh nhất thế giới. Venezuela gặp Mỹ. Hiệp 8, ngôi sao Mỹ Bryce Harper đánh một cú home run gỡ hòa 2 – 2. Cả sân vận động nghĩ Mỹ sẽ thắng.</p><p>Sang hiệp 9, Eugenio Suárez của Venezuela đánh một cú bóng xa, đưa đồng đội chạy về nhà. Venezuela thắng 3 – 2, lần đầu vô địch thế giới. <button class="cue" data-cue="open">Xem một cú home run (hình vẽ minh họa)</button></p>',
    '<p>Chung kết World Baseball Classic 2026: Venezuela 3 – 2 Mỹ. Home run hai điểm của Bryce Harper ở hiệp 8 gỡ hòa; cú “double” của Eugenio Suárez ở hiệp 9 mang về điểm quyết định. Trước đó, chỉ Nhật Bản (3 lần), Cộng hòa Dominica và Mỹ từng vô địch giải này.</p><p>Một trận bóng chày có thể im ắng suốt hai tiếng rồi đổi chủ trong một cú vung gậy. Muốn thấy cái hay đó, trước hết phải hiểu bảng đếm “bóng – strike – out”. <button class="cue" data-cue="dem">Tập đếm</button></p>',
    '<p>Venezuela thắng Mỹ 3 – 2 ngày 17/3/2026 ở Miami và trở thành nhà vô địch thứ tư của giải, sau Nhật (2006, 2009, 2023), Cộng hòa Dominica (2013) và Mỹ (2017). Một đất nước khoảng 28 triệu dân, nơi bóng chày là môn số một, thắng nước sinh ra bóng chày chuyên nghiệp. <button class="cue" data-cue="open">Xem home run</button></p>'
  ] },
  beauty: { title: 'Vẻ đẹp: thất bại bảy lần trong mười', t: [
    '<p>Trong bóng chày, một người đánh <b>trúng 3 lần trong 10 lần</b> đã là rất giỏi. Nghĩa là ngay cả ngôi sao cũng thất bại bảy lần. Môn này dạy người ta kiên nhẫn: chờ đúng quả bóng, rồi vung hết sức.</p>',
    '<p>Bóng chày là cuộc đấu tay đôi lặp lại hàng trăm lần trong một trận: <b>người ném</b> và <b>người đánh</b>. Quả bóng đi từ gò ném tới nhà trong khoảng 0,4 giây; người đánh có chưa tới một phần tư giây để quyết định vung hay không. Mọi thứ khác – chạy gôn, bắt bóng, ném bóng – xoay quanh khoảnh khắc ấy.</p>',
    '<p>Bóng chày là môn có nhiều số liệu nhất: mỗi cú ném, mỗi cú vung đều được ghi lại từ hơn trăm năm nay. Chính vì thế nó sinh ra “sabermetrics” – cách dùng thống kê để chọn cầu thủ, câu chuyện được kể trong phim “Moneyball”.</p>'
  ] },
  blocks: {
    san: { title: 'Sân kim cương', t: [
      '<p>Bốn gôn xếp thành hình vuông cạnh <b>27,43 m</b> (90 feet), nhìn nghiêng như viên kim cương: gôn nhà, gôn 1, gôn 2, gôn 3. Người ném đứng trên <b>gò ném</b> cách nhà 18,44 m. <button class="cue" data-cue="kc">Xem khoảng cách</button></p><p>Hai vạch trắng từ nhà chạy ra là <b>vạch foul</b>: bóng phải được đánh vào giữa hai vạch này.</p>',
      '<p>Phần sân trong (infield) là đất và cỏ quanh bốn gôn; phần sân ngoài (outfield) là bãi cỏ rộng tới rào, thường cách nhà 100–120 m. Đội phòng thủ có 9 người: ném, bắt, 4 người giữ sân trong (gôn 1, gôn 2, chặn ngắn, gôn 3) và 3 người sân ngoài (trái, giữa, phải).</p>',
      '<p>Kích thước gôn, khoảng cách ném là cố định theo luật, nhưng rào ngoài sân mỗi sân vận động một khác – có sân rào gần mà cao, có sân xa mà thấp. Vì thế có những sân “dễ home run” hơn những sân khác. Năm 2023, MLB tăng cỡ gôn từ 15 lên 18 inch (38 → 46 cm) để giảm va chạm và khuyến khích chạy cướp gôn.</p>'
    ] },
    dem: { title: 'Bóng, strike và out', t: [
      '<p>Mỗi lượt đánh là một cuộc đếm:</p><ul><li><b>Strike</b>: bóng qua vùng strike mà không vung, hoặc vung hụt, hoặc đánh ra ngoài vạch foul. Đủ <b>3 strike</b>: người đánh bị out.</li><li><b>Bóng (ball)</b>: bóng ngoài vùng strike mà không vung. Đủ <b>4 bóng</b>: được đi bộ lên gôn 1.</li></ul><p><button class="cue" data-cue="dem">Tập đếm</button> <button class="cue" data-cue="giua">Ném giữa</button> <button class="cue" data-cue="cao">Ném cao</button></p>',
      '<p><b>Vùng strike</b> là khoảng không phía trên tấm nhà (rộng 43,2 cm), từ dưới xương bánh chè tới khoảng giữa vai và thắt lưng. Chỉ cần một phần quả bóng chạm vùng này là strike. <button class="cue" data-cue="lopvung">Bật vùng strike</button> <button class="cue" data-cue="goc">Bóng sượt góc</button></p><p>Bóng foul tính strike – trừ khi đã có 2 strike. <button class="cue" data-cue="foul">Thử foul</button> <button class="cue" data-cue="vung">Vung hụt</button></p>',
      '<p>Bảng đếm được đọc “bóng trước, strike sau”: 3 – 2 là “full count”. Thống kê cho thấy người đánh làm tốt hơn hẳn khi được đếm 2 – 0 hay 3 – 1 (người ném buộc phải ném vào vùng strike), và kém hẳn khi bị 0 – 2. Ai thắng quả ném đầu tiên thường thắng cả lượt.</p>'
    ] },
    danh: { title: 'Đánh trúng, chạy gôn, ghi điểm', t: [
      '<p>Đánh trúng vào sân là người đánh phải chạy lên gôn 1. Đội phòng thủ làm người đó <b>out</b> bằng cách bắt bóng bổng trước khi chạm đất, hoặc đưa bóng tới gôn trước khi người chạy tới. Một người chạy qua đủ bốn gôn về nhà là <b>1 điểm</b>. <button class="cue" data-cue="dat">Bóng lăn đất</button> <button class="cue" data-cue="bay">Bóng bổng</button> <button class="cue" data-cue="an">Đánh trúng an toàn</button></p>',
      '<p><b>Home run</b>: bóng bay qua rào trong vùng fair, mọi người trên gôn và người đánh đều về nhà. Đầy gôn mà home run là “grand slam” – 4 điểm. <button class="cue" data-cue="hr">Xem home run</button></p><p>Người chạy bị “buộc” tiến khi người sau chiếm gôn của mình; khi đó phòng thủ chỉ cần chạm gôn phía trước (force out). Bóng bổng bị bắt thì người chạy phải chạm lại gôn cũ rồi mới được chạy (tag up).</p>',
      '<p>Cuộc đua ở gôn 1 thường chỉ chênh vài phần mười giây: người đánh nhanh chạy 27,43 m mất khoảng 4 giây; người giữ sân bắt bóng, ném 30–40 m với tốc độ 120–140 km/h. Chính khoảng cách 90 feet chọn từ thế kỷ 19 đã giữ cho cuộc đua này cân bằng đến kỳ lạ suốt hơn trăm năm.</p>'
    ] },
    hiep: { title: 'Hiệp, lượt và cách thắng', t: [
      '<p>Một trận có <b>9 hiệp</b>. Mỗi hiệp chia hai nửa: đội khách đánh trước, chủ nhà đánh sau. Đội đánh được đánh cho tới khi bị <b>3 out</b>, rồi đổi lượt. Hết 9 hiệp, đội nhiều điểm hơn thắng; hòa thì đánh thêm hiệp.</p>',
      '<p>Không có đồng hồ cho cả trận: một hiệp có thể xong trong 5 phút hoặc kéo dài nửa giờ. Nếu chủ nhà đang dẫn sau nửa đầu hiệp 9, họ khỏi cần đánh nửa sau. Ở MLB, hiệp phụ bắt đầu với một người chạy đặt sẵn ở gôn 2 để trận đấu sớm ngã ngũ.</p>',
      '<p>Vì không giới hạn thời gian, đội đang thua vẫn còn cơ hội cho tới out cuối cùng – câu nói nổi tiếng “chưa hết cho tới khi hết” (It ain’t over till it’s over) của Yogi Berra sinh ra từ bóng chày.</p>'
    ] },
    vitri: { title: 'Người ném và chín vị trí', t: [
      '<p>Người ném (pitcher) là người quan trọng nhất của đội phòng thủ. Họ ném nhiều loại bóng: bóng thẳng nhanh khoảng <b>150 km/h</b>, bóng xoáy cong, bóng đổi tốc độ. Người bắt (catcher) ngồi sau nhà, ra ký hiệu chọn loại bóng.</p>',
      '<p>Người ném chính thường ném 90–100 quả mỗi trận rồi được thay bằng người ném dự bị. Cánh tay ném chịu lực rất lớn, nên các đội giới hạn số quả ném và cho nghỉ 4–5 ngày giữa hai trận.</p>',
      '<p>Bóng xoáy đổi hướng nhờ hiệu ứng Magnus: đường may trên quả bóng làm không khí đi lệch, đẩy quả bóng cong đi vài chục phân trên đường tới nhà. Một quả bóng thẳng 150 km/h tới nhà trong khoảng 0,4 giây – người đánh phải quyết định vung khi bóng mới đi được nửa đường.</p>'
    ] },
    luatmoi: { title: 'Luật mới: đồng hồ ném', t: [
      '<p>Từ năm 2023, MLB đặt <b>đồng hồ ném</b>: người ném chỉ có một số giây để ném. Trận đấu ngắn đi gần nửa tiếng.</p>',
      '<p>Đồng hồ ném năm 2023: 15 giây khi gôn trống, 20 giây khi có người trên gôn; năm 2024 rút còn 18 giây khi có người trên gôn. Người đánh phải sẵn sàng khi đồng hồ còn 8 giây. Cùng năm 2023, MLB cấm dồn người phòng thủ về một phía sân và làm gôn to hơn.</p>',
      '<p>Thời gian trung bình một trận MLB giảm từ khoảng 3 giờ 3 phút (2022) xuống khoảng 2 giờ 40 phút (2023). Số lần cướp gôn tăng mạnh vì người ném bị giới hạn số lần ném dọa về gôn. Đây là một trong những thay đổi luật lớn nhất trong lịch sử MLB.</p>'
    ] },
    antoan: { title: 'Chơi an toàn', t: [
      '<p>Bóng chày cứng, nặng khoảng 145 g: luôn đội mũ bảo hiểm khi đánh và chạy gôn, người bắt đeo mặt nạ, giáp ngực. Trẻ em nên chơi với bóng mềm hơn.</p><ul><li>Khởi động vai và tay trước khi ném.</li><li>Đứng xa người đang tập vung gậy.</li></ul>',
      '<p>Chấn thương đáng lo nhất ở người ném trẻ là <b>khuỷu tay</b> do ném quá nhiều. Các liên đoàn trẻ ở Mỹ đặt giới hạn số quả ném theo tuổi và số ngày nghỉ. Không nên để trẻ ném hết sức nhiều ngày liền, hay ném cả năm không nghỉ.</p>',
      '<p>Chương trình “Pitch Smart” của MLB và USA Baseball đưa ra giới hạn số quả ném mỗi ngày theo tuổi và số ngày nghỉ tương ứng; ném khi tay đã mỏi là yếu tố nguy cơ lớn của chấn thương dây chằng khuỷu tay.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Strike, bóng (ball), out</b>: ba con số của bảng đếm.</li><li><b>Home run</b>: bóng bay qua rào, chạy một vòng về nhà.</li><li><b>Hiệp (inning)</b>: mỗi đội một lượt đánh.</li></ul>',
      '<ul><li><b>Đi bộ (walk)</b>: 4 bóng, lên gôn 1.</li><li><b>Strikeout</b>: out vì 3 strike.</li><li><b>Single, double, triple</b>: đánh trúng chạy được 1, 2, 3 gôn.</li><li><b>Grand slam</b>: home run khi đầy gôn.</li></ul>',
      '<ul><li><b>Force out, tag up</b>: luật chạy gôn.</li><li><b>Sacrifice fly</b>: bóng bổng bị bắt nhưng người ở gôn 3 về nhà ghi điểm.</li><li><b>ERA</b>: số điểm trung bình người ném để thủng trong 9 hiệp.</li><li><b>Pitch clock</b>: đồng hồ ném.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Tôi xem bóng chày trên mạng mà thấy người ta đứng nhiều hơn chạy. Tôi không biết nên nhìn vào đâu.', order: ['dem', 'san', 'danh', 'hiep', 'vitri', 'luatmoi', 'thuatngu', 'antoan'],
      notes: { dem: 'Nhìn bảng đếm ở góc màn hình: “2 – 2, 1 out” cho bạn biết gần hết câu chuyện của lượt đánh đó.', danh: 'Khi bóng được đánh trúng, đừng nhìn quả bóng – nhìn người chạy và gôn 1.' } },
    { id: 'nguoi-choi', name: 'Người muốn chơi thử', icon: '🧢', intro: 'Ở Hà Nội và TP.HCM đã có câu lạc bộ bóng chày. Tôi muốn biết cần gì để bắt đầu.', order: ['san', 'danh', 'dem', 'antoan', 'vitri', 'hiep', 'thuatngu', 'luatmoi'],
      notes: { antoan: 'Mũ bảo hiểm và găng bắt bóng là hai thứ đầu tiên cần có; câu lạc bộ thường cho mượn khi tập thử.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi muốn chơi bóng chày. Tôi muốn hiểu luật để cổ vũ, và biết giữ an toàn cho tay con.', order: ['dem', 'antoan', 'danh', 'san', 'vitri', 'hiep', 'thuatngu', 'luatmoi'],
      notes: { antoan: 'Hỏi huấn luyện viên xem con ném bao nhiêu quả mỗi buổi – trẻ em không nên ném quá giới hạn theo tuổi.' } },
    { id: 'thong-ke', name: 'Người mê số liệu', icon: '📊', intro: 'Tôi nghe nói bóng chày là môn của thống kê. Tôi muốn biết các con số nói gì.', order: ['dem', 'danh', 'luatmoi', 'vitri', 'hiep', 'san', 'thuatngu', 'antoan'],
      notes: { dem: 'Đếm 0 – 2 và đếm 2 – 0 là hai thế giới khác nhau trong số liệu đánh bóng.', luatmoi: 'Đồng hồ ném là một thí nghiệm lớn: cùng môn chơi, chỉ đổi nhịp, mà số lần cướp gôn tăng vọt.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một quả bóng 145 gam bay 150 km/h, đổi hướng giữa đường. Tôi muốn tính người đánh có bao nhiêu thời gian.', order: ['vitri', 'dem', 'danh', 'san', 'hiep', 'luatmoi', 'thuatngu', 'antoan'],
      notes: { vitri: 'Đường may là “cánh” của quả bóng chày: không có nó, bóng xoáy không cong nhiều như thế.' } }
  ],
  close: { title: 'Lời kết: quay lại hiệp 9 ở Miami', verb: 'xem', t: [
    '<p>Cú đánh của Suárez đến sau hàng chục lượt đánh không ra gì của cả hai đội. Bóng chày là thế: chờ đợi, thất bại, rồi một khoảnh khắc. Lần tới xem, hãy đọc bảng đếm trước mỗi quả ném. <button class="cue" data-cue="dem">Tập đếm lần nữa</button></p>',
    '<p>Bạn đã biết: bóng – strike – out, chạy gôn, home run, chín hiệp, chín vị trí và đồng hồ ném. Lần tới xem, thử đoán quả ném tiếp theo sẽ vào vùng strike hay không. <button class="cue" data-cue="lopvung">Bật vùng strike</button></p>',
    '<p>Trúng 3 trong 10 là ngôi sao. Không môn nào nói thẳng như bóng chày rằng thất bại là bình thường – và cách bạn chuẩn bị cho lần vung tiếp theo mới là điều quan trọng.</p>'
  ], challenge: [
    '<p>Xem một hiệp bóng chày, ghi bảng đếm sau mỗi quả ném. Lượt đánh nào dài nhất?</p>',
    '<p>Xem một trận, đếm số lần người đánh “đi bộ” và số lần bị strikeout. Bên nào nhiều hơn?</p>',
    '<p>Tìm số liệu: tỉ lệ đánh trúng của các cầu thủ khi đếm 0 – 2 và 2 – 0 khác nhau bao nhiêu?</p>'
  ] },
  warn: '<p><b>Lưu ý an toàn</b></p><ul><li>Bóng chày cứng: bị bóng trúng đầu, trúng mắt, choáng hay nôn – đi khám ngay.</li><li>Đau khuỷu tay ở mặt trong khi ném, nhất là ở trẻ em: ngừng ném và đi khám.</li><li>Bài viết giới thiệu luật; tập luyện nên có huấn luyện viên và đồ bảo hộ.</li></ul>',
  next: [
    ['Bóng mềm (softball) cho người mới', 'Anh em của bóng chày: bóng to hơn, ném từ dưới lên, hợp phong trào.'],
    ['Đọc một bảng tỉ số bóng chày', 'Những con số R, H, E và cách kể lại cả trận từ một dòng.'],
    ['Vì sao bóng xoáy lại cong?', 'Hiệu ứng Magnus trên sân minh họa.']
  ]
};
window.GUIDE.deep = {
  san: [
    ['Số liệu: sân và bóng', '<table class="mini"><tr><th>Thông số</th><th>Giá trị</th></tr><tr><td>Khoảng cách giữa các gôn</td><td>27,43 m (90 ft)</td></tr><tr><td>Gò ném tới nhà</td><td>18,44 m (60 ft 6 in)</td></tr><tr><td>Tấm nhà</td><td>rộng 43,2 cm (17 in)</td></tr><tr><td>Quả bóng</td><td>chu vi 22,9–23,5 cm, nặng 142–149 g</td></tr><tr><td>Gôn (MLB từ 2023)</td><td>18 × 18 inch</td></tr></table>'],
    ['Lịch sử: vì sao 60 feet 6 inch?', '<p>Khoảng cách ném được đẩy lùi ra 60 ft 6 in năm 1893, khi người ném đã quá mạnh so với người đánh. Con số lẻ “6 inch” có nhiều giai thoại (có người kể là đọc nhầm bản vẽ), nhưng không có bằng chứng chắc chắn; điều chắc chắn là từ đó tới nay nó không đổi.</p>']
  ],
  dem: [
    ['Cơ chế: người đánh có bao nhiêu thời gian?', '<div class="calc">Bóng rời tay cách nhà khoảng 16,8 m (người ném bước tới trước).<br>Tốc độ trung bình ~ 150 km/h = 41,7 m/s → t ≈ 16,8 / 41,7 ≈ 0,40 s<br>Một cú vung gậy mất khoảng 0,15 s → người đánh phải quyết định trong khoảng 0,25 s đầu.</div>']
  ],
  luatmoi: [
    ['Số liệu: các luật mới của MLB', '<table class="mini"><tr><th>Năm</th><th>Thay đổi</th></tr><tr><td>2023</td><td>đồng hồ ném 15 s (gôn trống) / 20 s (có người); cấm dồn người phòng thủ; gôn to hơn; giới hạn số lần ném dọa về gôn</td></tr><tr><td>2024</td><td>đồng hồ ném 18 s khi có người trên gôn</td></tr><tr><td>Từ 2020 (chính thức 2023)</td><td>hiệp phụ đặt sẵn người chạy ở gôn 2</td></tr></table>'],
    ['Tranh luận: nhanh hơn có làm mất chất bóng chày?', '<p class="debate"><b>Một phía:</b> trận ngắn hơn, nhiều pha chạy hơn, người xem trẻ quay lại. <b>Phía kia:</b> người ném phải gấp gáp hơn, có lo ngại về chấn thương tay; bóng chày vốn là môn “không có đồng hồ”. Số liệu chấn thương sau đồng hồ ném vẫn đang được theo dõi.</p>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" */
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Bóng chày phổ biến nhất ở <b>Mỹ</b>, <b>Nhật Bản</b>, <b>Hàn Quốc</b>, <b>Đài Loan</b> và vùng <b>Caribe – Mỹ Latinh</b> (Cộng hòa Dominica, Venezuela, Cuba, Puerto Rico, Mexico). Ở các nước này, bóng chày là môn số một hoặc số hai.</p><p>Lý do chung: bóng chày theo người Mỹ đi tới đâu thì bám rễ ở đó – qua giáo viên, thủy thủ, quân đội và giao thương từ cuối thế kỷ 19.</p>',
    '<p>Ở Mỹ, bóng chày chuyên nghiệp có từ năm 1876 và từng được gọi là “trò tiêu khiển quốc gia”. Ở Nhật, bóng chày được một giáo viên người Mỹ giới thiệu khoảng năm 1872 và nay giải bóng chày học sinh Koshien mỗi tháng 8 được cả nước theo dõi. Từ Nhật, bóng chày lan sang Hàn Quốc và Đài Loan. Ở Caribe, nhiều cầu thủ hàng đầu MLB lớn lên từ những sân đất nghèo.</p><p>Ở Việt Nam, bóng chày còn rất mới: có câu lạc bộ ở Hà Nội và TP.HCM, đội tuyển dự SEA Games lần đầu năm 2011 (hạng 4) và trở lại ở SEA Games 33 cuối năm 2025.</p>',
    '<p>MLB là giải giàu nhất, với 30 đội và mùa giải 162 trận mỗi đội, kết thúc bằng World Series vào cuối tháng 10. World Baseball Classic là giải đội tuyển quốc gia; kỳ 2026 Venezuela vô địch. Bóng chày trở lại Olympic ở Los Angeles 2028.</p>'
  ],
  events: [
    ['World Series (MLB)', 'cuối tháng 10 – đầu tháng 11 hằng năm', 'Mỹ (có một đội Canada trong giải)', 'kênh YouTube “MLB” (tóm tắt từng trận)'],
    ['World Baseball Classic', '3–4 năm một lần, tháng 3', 'Mỹ, Nhật, các nước châu Á và Mỹ Latinh', 'kênh YouTube “MLB” và “WBC”'],
    ['Koshien (giải học sinh Nhật)', 'tháng 8 hằng năm', 'Nishinomiya, Nhật Bản', 'nhiều kênh Nhật phát trực tiếp; tóm tắt trên YouTube'],
    ['Japan Series (NPB)', 'cuối tháng 10', 'Nhật Bản', 'kênh YouTube của NPB và các đội'],
    ['Bóng chày Olympic', 'Los Angeles 2028', 'Mỹ', 'đài có bản quyền Olympic tại Việt Nam']
  ]
};
