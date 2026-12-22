/* Nội dung bài "Tập mông, đùi sau" – khung ở js/guide.js, minh họa ở stage-tap-mong.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-mong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một ý nghĩ giữa trận đấu', t: [
    '<p>Tối 10/10/2006, ở Mỹ, một thầy dạy thể lực tên Bret Contreras ngồi nhà xem võ. Trên màn hình, một võ sĩ bị đè dưới sàn. Anh nghĩ: sao anh ta không <b>hất hông lên</b>? Rồi anh nghĩ tiếp: mà có bài tập nào dạy hất hông có tạ đâu nhỉ?</p><p>Anh ra nhà xe, ghép hai cái máy lại, đeo 180 pound (81 kg) lên hông, và đẩy.' + C('hipthrust', 'Bài ấy đây') + '</p>',
    '<p>Hai mươi năm sau, bài đẩy hông có ở mọi phòng tập, có cả máy riêng. Người nghĩ ra nó thì viết và dạy về nó suốt từ ấy. Cuối cùng cũng có một nhóm đem nó thi với squat, đo mông trước và sau chín tuần. Kết quả: <b>hòa</b>.' + C('plotkin', 'Xem kết quả') + '</p>',
    '<p>Bài này nói về mặt sau của đôi chân: mông và đùi sau. Nó cũng là một ví dụ hay về cách đọc nghiên cứu, vì chính Contreras là đồng tác giả của thí nghiệm ấy, và máy đẩy hông dùng trong đó do công ty của anh tặng. Kết quả lại không thiên vị bài của anh.' + C('plotkin', 'Hip thrust và squat') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: động cơ nằm phía sau', t: [
    '<p>Cơ mông là <b>động cơ</b> của người: chạy, nhảy, leo dốc, đứng dậy đều nhờ nó đẩy. Cái gương trong phòng tập chỉ cho thấy đằng trước, nên động cơ hay bị quên.' + C('rdl', 'Mở máy') + '</p>',
    '<p>Mông tròn hơn không phải nhờ siết bằng quần hay bằng dây chun màu hồng. Nó giống mọi cơ khác: cần tạ tăng dần, đủ thức ăn, và vài tháng.</p>',
    '<p>Nhìn người đi bộ từ phía sau: khung chậu giữ ngang hay lắc sang bên? Người giữ nó ngang là <b>mông bên</b>, một cơ nhỏ ít ai gọi tên. Nó khỏe thì bước chân êm.' + C('dangchan', 'Mông bên') + '</p>'
  ] },
  blocks: {
    co: { title: 'Mông và đùi sau làm gì?', t: [
      '<ul><li><b>Mông lớn</b>: đẩy hông ra trước, đứng thẳng dậy.' + C('hipthrust', '▶') + '</li><li><b>Mông bên</b>: giữ khung chậu khi đứng một chân.' + C('dangchan', '▶') + '</li><li><b>Đùi sau</b>: gập gối, và phụ mông duỗi hông.' + C('cuondui', '▶') + '</li></ul>',
      '<p>Đùi sau có hai việc nên cần <b>hai loại bài</b>: một bài cúi ở hông với chân gần thẳng, một bài cuốn gối. Chỉ làm một loại thì có phần cơ bị bỏ sót. Squat thì gần như không gọi nó.' + C('rdl', 'Cúi hông') + C('cuondui', 'Cuốn gối') + '</p>',
      '<p>Đùi sau vắt qua cả hông lẫn gối, trừ đầu ngắn của cơ nhị đầu đùi, đầu này chỉ qua gối. Vì thế đầu ngắn chỉ được tập khi cuốn gối. Còn ba cơ dài kia được căng nhất khi hông gập và gối thẳng, đúng tư thế cúi.</p>'
    ] },
    bai: { title: 'Năm bài, chọn ba', t: [
      '<ul><li><b>Hip thrust</b>, đẩy hông.' + C('hipthrust', '▶') + '</li><li><b>Deadlift chân gần thẳng</b>.' + C('rdl', '▶') + '</li><li><b>Cuốn đùi ngồi</b>.' + C('cuondui', '▶') + '</li><li><b>Squat Bulgaria</b>, một chân gác ghế.' + C('bulgaria', '▶') + '</li><li><b>Dang chân đứng</b>.' + C('dangchan', '▶') + '</li></ul>',
      '<p>Một buổi gọn: một bài <b>đẩy hông</b>, một bài <b>cúi hông</b>, một bài <b>cuốn gối</b>. Ba hiệp mỗi bài. Dang chân làm cuối buổi, vài phút là xong.' + C('hipthrust', 'Đẩy') + C('rdl', 'Cúi') + C('cuondui', 'Cuốn') + '</p>',
      '<p>Squat Bulgaria đáng ghét và đáng làm: mỗi chân tự lo, tạ nhỏ mà việc lớn, lưng nhẹ gánh. Ngả thân ra trước thêm một chút thì mông làm nhiều hơn, đứng thẳng thân thì đùi trước làm nhiều hơn.' + C('bulgaria', 'Nhìn thân người') + '</p>'
    ] },
    kythuat: { title: 'Bản lề ở hông', t: [
      '<p>Hai tay đang bê đầy đồ, cửa xe mở. Bạn làm gì? <b>Đẩy mông ra sau</b> để đóng cửa. Đó chính là bài deadlift chân gần thẳng.' + C('rdl', 'Xem') + '</p><p>Gối hơi chùng, lưng phẳng, tạ trượt sát đùi.</p>',
      '<p>Với hip thrust: mép ghế nằm dưới bả vai, bàn chân đặt sao cho lúc lên cao nhất <b>cẳng chân thẳng đứng</b>. Cằm hơi cúi, mắt nhìn đầu gối. Lên tới khi thân ngang sàn thì dừng, siết mông một giây.' + C('hipthrust', 'Cẳng chân đứng') + '</p>',
      '<p>Cúi tới đâu là đủ? Tới khi mông không lùi thêm được nữa. Từ đó mà xuống tiếp là lưng cuộn, đùi sau không căng thêm. Với nhiều người, điểm đó chỉ ngang dưới gối. Tạ chạm sàn không phải mục tiêu.</p>'
    ] },
    loi: { title: 'Hai lỗi hay gặp', t: [
      '<ul><li><b>Ưỡn lưng ở đỉnh hip thrust.</b> Cao thêm được là nhờ lưng, không nhờ mông.' + C('uonlung', 'Xem') + '</li><li><b>Lưng tròn khi cúi.</b>' + C('rdlcong', 'Xem') + '</li></ul>',
      '<p>Mẹo cho lỗi thứ nhất: kéo xương sườn xuống như sắp ho, rồi mới đẩy hông. Mẹo cho lỗi thứ hai: nhờ ai đặt một cây gậy dọc lưng, gậy phải chạm <b>gáy, lưng trên và xương cùng</b> suốt lượt cúi.' + C('rdlcong', 'Gậy sẽ rời lưng') + C('rdl', 'Gậy còn chạm') + '</p>',
      '<p>“Không cảm nhận được mông” hay bị gọi là “mông ngủ quên”. Cơ mông không ngủ; nếu nó ngủ, bạn không đứng lên khỏi ghế được. Thường chỉ là tạ quá nhẹ, đường đi quá ngắn, hoặc bạn đang ưỡn lưng thay vì duỗi hông.</p>'
    ] },
    hoa: { title: 'Hip thrust hay squat?', t: [
      '<p>Cả hai đều làm mông lớn, <b>ngang nhau</b>. Squat kéo theo đùi trước và đùi trong lớn hơn. Bạn muốn gì thì chọn cái đó.' + C('plotkin', 'Xem thí nghiệm') + '</p>',
      '<p>34 người mới tập, chín tuần. Mông hai nhóm lên gần bằng nhau, chênh lệch nhỏ hơn sai số. Đùi trước nhóm squat hơn 3,6 cm², đùi trong hơn 2,5 cm². Đùi sau thì cả hai gần như không lớn.' + C('plotkin', 'Ba thanh') + C('cuondui', 'Nên còn cần bài này') + '</p>',
      '<p>Tháng 10/2026, tạp chí đăng bản đính chính: nêu rõ máy tập do công ty của một đồng tác giả tặng, và nghiên cứu được đăng ký sau khi đã bắt đầu. Số liệu và kết luận không đổi. Đọc như vậy để thấy: biết ai trả tiền là một phần của việc đọc nghiên cứu, không phải lý do để vứt nó đi.</p>'
    ] },
    duisau: { title: 'Cuốn đùi: ngồi hay nằm?', t: [
      '<p>Phòng tập có cả hai máy thì chọn máy <b>ngồi</b>.' + C('ngoinam', 'Vì sao') + '</p>',
      '<p>20 người, mỗi người một chân cuốn ngồi, một chân cuốn nằm, 12 tuần. Chân ngồi thêm 14%, chân nằm thêm 9%. Ngồi thì hông gập, đùi sau bị kéo dài sẵn từ trước khi bắt đầu.' + C('ngoinam', 'Hai thanh') + C('cuondui', 'Máy ngồi') + '</p>',
      '<p>Cùng một chủ đề lặp lại ở tay sau, bắp chân và đùi sau: tập cơ ở <b>chỗ dài</b> thường cho nhiều hơn. Chưa phải định luật, vì vài cơ khác cho kết quả lẫn lộn. Nhưng nếu hai bài ngang giá, hãy nghiêng về bài làm cơ căng dài.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Hai buổi chân một tuần. Buổi thứ hai dành cho mặt sau: <b>đẩy hông trước, cúi hông sau, cuốn gối cuối</b>.' + C('hipthrust', 'Bài đầu') + '</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, mông nhận 9 hiệp mỗi tuần lúc đầu, rồi 13,5, rồi 16,5. Đùi sau 7, 10,5 rồi 13. Mông nhiều vì squat, cúi hông và Bulgaria đều gọi nó.</p>',
      '<p>Mông chịu được nhiều hiệp, nhưng thắt lưng thì không. Deadlift nặng và hip thrust nặng cùng một buổi là hai lần đòi hỏi lưng dưới. Đổi thứ tự theo tuần, hoặc thay một bài bằng Bulgaria khi lưng mỏi từ hôm trước.' + C('bulgaria', 'Bài thay') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hip thrust</b>: tựa lưng vào ghế, đẩy hông lên có tạ.</li><li><b>Deadlift</b>: nhấc tạ bằng cách duỗi hông.</li><li><b>Cuốn đùi</b>: gập gối kéo tạ về phía mông.</li></ul>',
      '<ul><li><b>RDL</b>: deadlift chân gần thẳng (Romanian deadlift).</li><li><b>Bản lề hông</b>: gập ở hông, lưng giữ phẳng.</li><li><b>Mông bên</b> (gluteus medius): cơ giữ khung chậu.</li></ul>',
      '<ul><li><b>Duỗi hông</b> (hip extension).</li><li><b>Cơ nhị đầu đùi</b>: đùi sau phía ngoài, có đầu dài và đầu ngắn.</li><li><b>Đính chính</b> (correction): bản sửa chính thức của một bài báo khoa học.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'chi-em', name: 'Chị em muốn vòng ba', icon: '🍑', intro: 'Tôi tập với dây chun ba tháng rồi. Mông chỉ nóng lên chứ không tròn lên.', order: ['bai', 'hoa', 'lich', 'kythuat', 'loi', 'co', 'duisau', 'thuatngu'], notes: { bai: 'Đổi dây chun lấy thanh đòn. Bắt đầu bằng thanh 20 kg có đệm.', lich: 'Ăn thiếu thì mông không có gì để xây. Xem bài thực đơn 12 tuần.' } },
    { id: 'lung', name: 'Người mỏi thắt lưng', icon: '🩹', intro: 'Cúi nhặt cái bút cũng phải chống tay. Người ta bảo tại mông yếu.', order: ['kythuat', 'loi', 'co', 'bai', 'lich', 'duisau', 'hoa', 'thuatngu'], notes: { kythuat: 'Học bản lề hông với cây gậy trước, một tuần không tạ.', loi: 'Đau đang cấp thì khám, đừng tự chữa bằng tạ.' } },
    { id: 'da-bong', name: 'Người đá bóng', icon: '⚽', intro: 'Mùa trước tôi rách đùi sau khi đang bứt tốc. Tôi không muốn có lần hai.', order: ['duisau', 'co', 'bai', 'lich', 'kythuat', 'hoa', 'loi', 'thuatngu'], notes: { duisau: 'Thêm bài hạ người chậm kiểu Nordic, 2 hiệp ít lần, cách xa ngày đá.', lich: 'Đùi sau nặng thì đặt sau trận, không đặt trước trận.' } },
    { id: 'nha', name: 'Người tập ở nhà', icon: '🏠', intro: 'Ghế sofa, một cái chăn, bình nước 20 lít. Đủ chưa?', order: ['bai', 'kythuat', 'loi', 'lich', 'co', 'hoa', 'duisau', 'thuatngu'], notes: { bai: 'Đẩy hông một chân trên sofa. Dễ quá thì đặt bình nước lên hông.', kythuat: 'Kê ghế sát tường để khỏi trượt.' } },
    { id: 'so', name: 'Người đọc nghiên cứu', icon: '🔍', intro: 'Người bán máy tham gia nghiên cứu về cái máy. Cho tôi xem kỹ chỗ này.', order: ['hoa', 'duisau', 'co', 'lich', 'kythuat', 'bai', 'loi', 'thuatngu'], notes: { hoa: 'Kết quả đi ngược lợi ích của người tài trợ thì đáng tin hơn, nhưng vẫn phải lặp lại.', lich: 'Người thử đều mới tập. Người lâu năm có thể khác.' } }
  ],
  close: { title: 'Lời kết: hất hông lên', verb: 'tập', t: [
    '<p>Một bài tập nổi tiếng thế giới bắt đầu từ câu “sao không ai làm thế nhỉ?” trong nhà để xe. Hôm nay bạn chỉ cần một cái ghế và một thanh tạ.' + C('hipthrust', '▸ Đẩy hông') + '</p>',
    '<p>Đẩy hông, cúi hông, cuốn gối. Ba động từ cho mặt sau của đôi chân.' + C('rdl', '▸ Đóng cửa xe') + '</p>',
    '<p>Điều đáng quý ở câu chuyện này không phải là bài tập. Là việc người nghĩ ra nó chịu đem nó đi đo, rồi chấp nhận chữ “hòa”.' + C('plotkin', '▸ Kết quả hòa') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: đứng cách tường một bàn chân, quay lưng lại, đẩy mông ra sau tới khi chạm tường mà lưng vẫn phẳng. Lùi ra thêm nửa bàn chân, làm lại. Mười lần.</p>',
    '<p>Đẩy hông một chân, mỗi bên tới khi còn chừa hai. Hai bên chênh nhau mấy lần? Chênh quá ba thì tập bên yếu trước.</p>',
    '<p>Tìm một nghiên cứu bạn hay nghe trích về tập luyện. Đọc đúng hai mục: ai tài trợ, và bao nhiêu người tham gia. Ghi lại xem bạn có đổi ý không.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Hip thrust phải có đệm bọc thanh đòn, ghế kê sát tường, bánh tạ khóa chặt.</li><li>Đau lưng lan xuống chân, tê hoặc yếu bàn chân: không tập, đi khám.</li><li>Đang mang thai hoặc mới sinh: hỏi bác sĩ sản khoa trước khi tập tạ, nhất là các bài đặt tạ lên bụng dưới.</li><li>Đùi sau đau nhói đột ngột, bầm tím sau khi bứt tốc hay cúi nặng: ngưng ngay, đi khám.</li></ul>',
  next: [['Nordic: bài phòng rách đùi sau', 'Hai hiệp một tuần cho người đá bóng.'], ['Tập sau sinh: bắt đầu từ đâu?', 'Thứ tự an toàn, có bác sĩ đi cùng.'], ['Deadlift từ sàn', 'Bài nặng nhất trong phòng tập.']]
};
window.GUIDE.deep = {
  hoa: [['Số liệu: chín tuần, hai bài', '<table class="mini"><tr><th>Cơ</th><th>Ai hơn</th></tr><tr><td>Mông</td><td>ngang nhau</td></tr><tr><td>Đùi trước</td><td>squat, +3,6 cm²</td></tr><tr><td>Đùi trong</td><td>squat, +2,5 cm²</td></tr><tr><td>Đùi sau</td><td>cả hai gần như không lớn</td></tr></table><p>18 người hip thrust, 16 người squat, đo cộng hưởng từ. Plotkin và cộng sự, 2023; đính chính 10/2026 về tài trợ và xung đột lợi ích, kết luận giữ nguyên.</p>']],
  kythuat: [['Cơ chế: vì sao cẳng chân phải thẳng đứng?', '<div class="calc">Hip thrust tạ 80 kg, tạ cách khớp hông gần như 0, cách điểm tựa ở lưng khoảng 45 cm, bàn chân cách điểm tựa khoảng 95 cm.<br>Sàn đỡ ở chân: 80 × 9,81 × 45 / 95 ≈ 370 N.<br>Cẳng chân đứng: lực đi qua gối, đùi trước gần như nghỉ.<br>Bàn chân đặt gần mông hơn 10 cm: thêm chừng 37 N·m ở gối, đùi trước vào làm.</div><p>Kích thước là giá trị giả định, bỏ qua trọng lượng thân người.</p>']],
  bai: [['Lịch sử: cái nhà xe của Contreras', '<p>Lần thử đầu tiên anh dùng một máy tập lưng và một máy đung đưa chân ghép lại, bốn bánh 45 pound treo bằng dây lưng. Tới lần thứ mười mông đã nóng ran, anh làm đủ mười lăm. Anh kể lại đêm ấy trên trang của mình, và vẫn nhớ đúng ngày.</p>']],
  duisau: [['Tranh luận: có nên luôn tập ở “chỗ dài”?', '<p class="debate"><b>Nên:</b> tay sau, đùi sau, bắp chân đều cho thấy lợi thế. <b>Khoan đã:</b> ở tay trước, ghế dốc và ghế Scott chỉ đổi <b>chỗ</b> dày lên, không đổi tổng. Dùng nó như tiêu chí phụ khi chọn bài, đừng bỏ bài bạn đang tiến bộ.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Phần mông và chân sau được chấm kỹ nhất ở các hạng nữ: <b>bikini, wellness, figure</b>. Ở Việt Nam, các giải thể hình đều có hạng nữ.</p>', '<p>Hạng wellness phổ biến trước ở Brazil rồi mới lan ra thế giới. Nó dành cho phụ nữ có hông và đùi khỏe, thứ từng bị xem là “quá” ở hạng khác.</p>', '<p>Mông khỏe còn để thắng chứ không chỉ để đẹp: chạy nước rút, cử tạ, vật, nhảy xa. Lần tới xem vạch xuất phát 100 m, nhìn hông người chạy bật mở. Đọc thêm bài <a href="chay-cac-cu-ly-cho-nguoi-moi.html">Chạy các cự ly</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
