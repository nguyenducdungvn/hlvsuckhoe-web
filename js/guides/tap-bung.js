/* Nội dung bài "Tập bụng" – khung ở js/guide.js, minh họa ở stage-tap-bung.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-bung-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chín giờ ba mươi tám phút', t: [
    '<p>Ngày 20/5/2023, ở Pilsen, nước Séc, Josef Šálek chống hai khuỷu tay xuống sàn và giữ thẳng người. Anh đứng dậy sau <b>9 giờ 38 phút 47 giây</b>.' + C('pilsen', 'Xem kỷ lục') + '</p><p>Bạn cần bao nhiêu? Khoảng <b>40 giây</b>.' + C('plank', 'Đủ rồi') + '</p>',
    '<p>Một năm sau, ở Canada, bà DonnaJean Wilde, 58 tuổi, nhà giáo về hưu, giữ được 4 giờ 30 phút. Đáng phục, và là bằng chứng rằng người ta tập được sức chịu đựng tới mức nào. Nhưng nó không phải con đường tới cái bụng sáu múi.' + C('pilsen', 'Hai kỷ lục') + '</p>',
    '<p>Bụng là nhóm cơ bị hiểu lầm nhiều nhất: người ta tập nó để giảm mỡ, thứ mà nó không làm được. Bài này tách hai việc ra. <b>Tập bụng để có cơ. Ăn uống để thấy cơ.</b>' + C('vispute', 'Sáu tuần chỉ tập bụng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cái đai sống', t: [
    '<p>Bụng là một <b>cái đai</b> quấn quanh người, bằng cơ. Nó siết lại mỗi khi bạn nhấc đồ, ho, cười, ném bóng. Cười nhiều quá thì đau bụng, chính là đau cái đai ấy.</p>',
    '<p>Sáu múi, bốn múi hay tám múi do những dải gân chia ngang, bạn sinh ra đã có sẵn. Hai bên lệch nhau cũng là chuyện thường. Không bài nào làm nó đều lại được.' + C('gapbung', 'Cơ thẳng bụng') + '</p>',
    '<p>Người thi thể hình có một thế riêng cho bụng: tay sau đầu, một chân đưa ra trước, thở hết ra. Trong một giây ấy, thấy cả chế độ ăn của ba tháng.</p>'
  ] },
  blocks: {
    mo: { title: 'Tập bụng có giảm mỡ bụng không?', t: [
      '<p><b>Không.</b> 24 người chia hai nhóm. Một nhóm tập bụng bảy bài, năm ngày một tuần, suốt sáu tuần. Mỡ bụng hai nhóm <b>như nhau</b>.' + C('vispute', 'Xem số') + '</p><p>Muốn mỡ bụng giảm thì cả người phải giảm mỡ, mà việc đó nằm ở bữa ăn.</p>',
      '<p>Nhưng nhóm tập có được thứ khác: họ gập được 47 lần, nhóm kia 32. Cơ bụng khỏe và dày lên thật. Khi nào lớp mỡ mỏng đi, cơ dày sẽ hiện rõ hơn. Nên vẫn đáng tập.' + C('vispute', 'Ba thanh') + '</p>',
      '<p>Vì sao không đốt mỡ tại chỗ? Cơ lấy mỡ từ máu, mà máu nhận mỡ từ khắp nơi. Vài thí nghiệm nhỏ gần đây thấy có chút ảnh hưởng tại chỗ khi tập kèm rất nhiều vận động sức bền, nhưng hiệu ứng bé và chưa chắc. Đừng xây kế hoạch trên đó. Xem <a href="an-12-tuan-cho-nguoi-moi.html">thực đơn 12 tuần</a>.</p>'
    ] },
    co: { title: 'Cái đai gồm những gì?', t: [
      '<ul><li><b>Bụng thẳng</b>: từ ngực xuống, gập người lại.' + C('gapbung', '▶') + '</li><li><b>Hai bên sườn</b>: xoay và nghiêng người.</li><li><b>Lớp trong</b>: quấn ngang như dây lưng, giữ cho lưng vững.' + C('deadbug', '▶') + '</li></ul>',
      '<p>Bụng có hai việc: <b>gập</b> và <b>chống lại lực kéo</b>. Gập bụng tập việc đầu. Plank, lăn bánh xe, con bọ ngửa tập việc sau. Trong đời thường việc sau hay dùng hơn: xách một túi nặng bên phải là bụng bên trái đang làm.' + C('capquy', 'Gập') + C('banhxe', 'Chống lại') + '</p>',
      '<p>“Bụng trên” và “bụng dưới” là một cơ. Cả dải co cùng lúc, dù bài cuộn hông có thể nhấn phần dưới hơn đôi chút. Năm 1997, Axler và McGill đo 12 bài bụng: <b>không bài nào</b> tập đủ mọi phần, nên cần ghép.</p>'
    ] },
    bai: { title: 'Sáu bài, chọn hai', t: [
      '<ul><li><b>Gập bụng ngắn</b>.' + C('gapbung', '▶') + '</li><li><b>Con bọ ngửa</b>.' + C('deadbug', '▶') + '</li><li><b>Plank</b>.' + C('plank', '▶') + '</li><li><b>Gập bụng với cáp</b>.' + C('capquy', '▶') + '</li><li><b>Treo nâng chân</b>.' + C('treochan', '▶') + '</li><li><b>Lăn bánh xe</b>.' + C('banhxe', '▶') + '</li></ul>',
      '<p>Người mới: con bọ ngửa và gập bụng ngắn. Tập được vài tháng: <b>gập với cáp</b> và <b>treo nâng chân</b>. Hai bài này thêm tạ hay thêm độ khó được, nên cơ dày lên được, giống mọi nhóm cơ khác.' + C('capquy', 'Thêm tạ được') + C('treochan', 'Khó dần được') + '</p>',
      '<p>Bánh xe hai trăm nghìn đồng là một trong những bài khó nhất. Chưa giữ được lưng thì quỳ trước tường, lăn tới khi bánh chạm tường. Mỗi tuần lùi ra thêm một gang tay.' + C('banhxe', 'Lưng không võng') + '</p>'
    ] },
    loi: { title: 'Ba lỗi hay gặp', t: [
      '<ul><li><b>Tay kéo cổ.</b>' + C('keoco', 'Xem') + '</li><li><b>Plank võng lưng.</b> Lúc lưng võng là hết hiệp, đồng hồ nói gì mặc nó.' + C('plankvong', 'Xem') + '</li><li><b>Ngồi bật dậy hết người.</b> Cơ hông kéo, bụng đứng xem.' + C('gapcao', 'Xem') + '</li></ul>',
      '<p>Gập bụng ngắn thôi: chỉ bả vai rời sàn, thở ra hết khi lên. Tưởng tượng kéo xương sườn lại gần xương chậu. Hai tay đặt nhẹ bên tai hoặc khoanh trước ngực.' + C('gapbung', 'Đúng') + C('keoco', 'Sai') + '</p>',
      '<p>Gập bụng có làm hỏng đĩa đệm không? Lo ngại ấy đến phần lớn từ thí nghiệm gập đốt sống lợn hàng vạn lần trên máy. Người sống có cơ, có nghỉ, có thích nghi. Lưng lành thì vài chục lần một buổi là ổn. Người từng thoát vị nên chọn các bài chống lại.' + C('deadbug', 'Lưng áp sàn') + '</p>'
    ] },
    gong: { title: 'Gồng bụng: kỹ năng cho mọi bài tạ', t: [
      '<p>Tưởng tượng có ai sắp đấm nhẹ vào bụng bạn. Bụng tự <b>cứng lên cả vòng</b>, không hóp vào. Đó là gồng. Dùng nó mỗi khi nhấc thứ gì nặng.' + C('deadbug', 'Tập gồng') + '</p>',
      '<p>Thử nằm ngửa, luồn tay dưới thắt lưng. Gồng để ép tay xuống sàn, rồi duỗi từ từ một tay và chân đối diện. Tay dưới lưng còn bị ép thì còn đúng. Hết ép là dừng.' + C('deadbug', 'Con bọ ngửa') + '</p>',
      '<p>Gồng làm áp lực trong ổ bụng tăng, biến thân người thành một khối trụ có khí nén đỡ cho cột sống. Nín thở trong lúc nặng nhất làm khối ấy cứng nhất, cũng làm huyết áp tăng vọt. Người có bệnh tim mạch nên thở ra khi lên.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Hai, ba lần một tuần, mỗi lần 3 hiệp, làm <b>cuối buổi</b>. Không cần tập bụng mỗi ngày. Nó là cơ, nó cũng cần nghỉ.' + C('gapbung', 'Cuối buổi') + '</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, bụng có 4 hiệp riêng mỗi tuần lúc đầu rồi 6. Phần còn lại nó làm ké khi squat, chèo, deadlift. Muốn bụng dày hơn thì thêm một bài cáp ở ngày thân trên.' + C('capquy', 'Bài thêm') + '</p>',
      '<p>Plank quá một phút thì sao? Được, nhưng bạn đang tập sức bền. Muốn khó hơn: nhấc một chân, đặt tay xa hơn về trước, hoặc chuyển sang bánh xe. Khó hơn trong thời gian ngắn hơn, đúng nguyên tắc của mọi bài xây cơ.' + C('plank', '40 giây, siết mông') + '</p>'
    ] },
    thay: { title: 'Bao giờ thì thấy múi?', t: [
      '<p>Khi lớp mỡ đủ mỏng. Nam thường ở khoảng <b>10 – 15% mỡ</b>, nữ khoảng <b>18 – 23%</b>. Người nào cũng có múi, chỉ là đang được đắp chăn.</p>',
      '<p>Tính thử: nam 70 kg, 22% mỡ, muốn xuống 14%. Phải bớt chừng 6 – 7 kg mỡ. Giảm 0,5% cân nặng mỗi tuần thì mất khoảng bốn tháng. Nghĩa là không có “sáu múi trong 30 ngày”, trừ người đã gầy sẵn.' + C('vispute', 'Đốt mỡ không ở đây') + '</p>',
      '<p>Và không bắt buộc phải thấy. Mức mỡ của người lên sân khấu chỉ giữ được vài ngày, kèm mệt, lạnh, mất ngủ, nữ có thể mất kinh. Bụng phẳng, khỏe, đi khám máu đẹp là một đích đến tốt hơn cho gần hết chúng ta.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Plank</b>: chống khuỷu tay và mũi chân, giữ người thẳng.</li><li><b>Gập bụng ngắn</b>: chỉ nâng bả vai khỏi sàn.</li><li><b>Sáu múi</b>: cơ bụng thẳng nhìn thấy qua da.</li></ul>',
      '<ul><li><b>Gồng bụng</b> (bracing): siết cả vòng bụng.</li><li><b>Cơ chéo</b>: hai bên sườn.</li><li><b>Phần trăm mỡ</b>: khối mỡ chia cho cân nặng.</li></ul>',
      '<ul><li><b>Cơ thẳng bụng, cơ ngang bụng</b> (rectus abdominis, transversus abdominis).</li><li><b>Giảm mỡ tại chỗ</b> (spot reduction).</li><li><b>Chống duỗi, chống xoay</b>: nhóm bài giữ thân không bị kéo lệch.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'bung-bia', name: 'Người có bụng bia', icon: '🍺', intro: 'Tôi gập bụng mỗi tối trước khi ngủ. Cái bụng vẫn ở đó, còn cổ thì đau.', order: ['mo', 'thay', 'loi', 'bai', 'lich', 'gong', 'co', 'thuatngu'], notes: { mo: 'Bớt hai lon bia một ngày là bớt khoảng 300 kcal. Không bài bụng nào làm được thế.', loi: 'Đau cổ vì tay đang kéo. Khoanh tay trước ngực là hết.' } },
    { id: 'lung', name: 'Người hay đau lưng', icon: '🩹', intro: 'Người ta khuyên tôi tập “cơ lõi”. Tôi không biết lõi ở đâu.', order: ['gong', 'co', 'bai', 'loi', 'lich', 'mo', 'thay', 'thuatngu'], notes: { gong: 'Lõi là cả cái đai. Bắt đầu từ con bọ ngửa.', bai: 'Bỏ qua bánh xe và ngồi bật dậy trong ba tháng đầu.' } },
    { id: 'me', name: 'Mẹ sau sinh', icon: '🤱', intro: 'Bụng tôi mềm và có một khe ở giữa. Tôi tập lại được chưa?', order: ['gong', 'loi', 'bai', 'co', 'lich', 'mo', 'thay', 'thuatngu'], notes: { gong: 'Khe ở giữa là hai cơ bụng thẳng tách nhau. Hỏi bác sĩ hoặc chuyên viên phục hồi trước.', loi: 'Thấy bụng nhô thành chóp khi gập thì dừng bài đó.' } },
    { id: 'sau-mui', name: 'Người muốn sáu múi', icon: '🎬', intro: 'Tôi có ba tháng trước mùa biển. Nói thật cho tôi biết đi.', order: ['thay', 'mo', 'bai', 'lich', 'co', 'loi', 'gong', 'thuatngu'], notes: { thay: 'Ba tháng đủ để giảm chừng 4 – 6% cân nặng. Tự tính xem còn cách bao xa.', bai: 'Chọn bài thêm tạ được. Múi dày thì hiện sớm hơn.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: '9 giờ 38 phút hay 40 giây, cái nào có lợi hơn tính theo phút?', order: ['mo', 'lich', 'co', 'thay', 'gong', 'bai', 'loi', 'thuatngu'], notes: { mo: 'Mẫu nhỏ, 24 người, nhưng thiết kế gọn và câu hỏi rõ.', thay: 'Tự thay số của bạn vào phép tính.' } }
  ],
  close: { title: 'Lời kết: bốn mươi giây của bạn', verb: 'tập', t: [
    '<p>Šálek cần hơn chín tiếng để vào sách kỷ lục. Bạn cần bốn mươi giây, giữ lưng thẳng, rồi đứng dậy đi nấu một bữa tử tế.' + C('plank', '▸ Bắt đầu đếm') + '</p>',
    '<p>Một bài gập có tạ, một bài chống lại, hai lần một tuần. Phần còn lại nằm trong bếp.' + C('capquy', '▸ Gập với cáp') + '</p>',
    '<p>Kỷ lục trả lời câu “người ta chịu được bao lâu”. Tập luyện hỏi câu khác: “bao nhiêu là vừa đủ để đổi”. Phân biệt hai câu ấy, bạn tiết kiệm được rất nhiều giờ nằm sàn.' + C('pilsen', '▸ 9:38:47') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: plank, nhờ người bấm giờ và báo ngay khi lưng bạn võng. Ghi con số ấy, đó là con số thật.</p>',
    '<p>Làm con bọ ngửa với một tờ giấy dưới thắt lưng. Nhờ ai kéo tờ giấy. Giữ được giấy qua 8 lần mỗi bên không?</p>',
    '<p>Tính số ki-lô mỡ bạn cần bớt để xuống mức mình muốn, rồi chia cho 0,5% cân nặng mỗi tuần. Ra bao nhiêu tuần? Đó là thời hạn thật.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Có khối phồng ở rốn hay bẹn khi gắng sức: có thể là thoát vị. Đi khám trước khi tập bụng.</li><li>Sau sinh hoặc sau mổ bụng: chờ bác sĩ cho phép.</li><li>Đau bụng dữ dội, sốt, nôn không phải là “đau cơ do tập”. Đi khám ngay.</li><li>Đang ăn kiêng mà choáng, mất kinh, mất ngủ kéo dài: bạn đang ăn quá ít. Dừng giảm cân và đi khám.</li></ul>',
  next: [['Con bọ ngửa: tám nấc khó dần', 'Từ người đau lưng tới vận động viên.'], ['Đọc chỉ số mỡ trên cân điện tử', 'Vì sao sáng một số, tối một số.'], ['Bụng sau sinh', 'Khe giữa bụng và thứ tự tập lại.']]
};
window.GUIDE.deep = {
  mo: [['Số liệu: sáu tuần chỉ tập bụng', '<table class="mini"><tr><th>Đo</th><th>Kết quả</th></tr><tr><td>Cân nặng, % mỡ</td><td>không khác nhóm chứng</td></tr><tr><td>Vòng bụng, nếp mỡ</td><td>không khác</td></tr><tr><td>Số lần gập được</td><td>47 so với 32</td></tr></table><p>24 người, 7 bài, mỗi bài 2 × 10, năm ngày một tuần. Vispute và cộng sự, 2011.</p>']],
  thay: [['Cơ chế: tính ngược từ số múi', '<div class="calc">Nam 70 kg, 22% mỡ: mỡ 15,4 kg, phần còn lại 54,6 kg.<br>Muốn 14% mỡ, giữ nguyên phần còn lại: 54,6 / 0,86 ≈ 63,5 kg.<br>Phải bớt 6,5 kg.<br>Mỗi tuần 0,5% × 70 = 0,35 kg → khoảng 19 tuần.</div><p>Cách đo mỡ tại nhà có thể lệch vài phần trăm. Coi đây là bậc độ lớn.</p>']],
  co: [['Lịch sử: 12 bài lên bàn cân', '<p>Axler và McGill gắn điện cực cho chín người, đo 12 bài bụng, rồi chia mức làm việc của cơ cho lực ép lên cột sống. Các kiểu <b>gập ngắn</b> cho tỉ lệ tốt nhất. Nghiên cứu nhỏ và cũ, nhưng là một trong những lần đầu có người hỏi: bài này “đắt” bao nhiêu cho cái lưng?</p>']],
  lich: [['Tranh luận: có cần tập bụng riêng không?', '<p class="debate"><b>Không cần:</b> squat và deadlift đã gọi bụng. <b>Cần:</b> chúng gọi bụng ở mức giữ, không đủ để cơ thẳng bụng dày lên. Mục tiêu là khỏe lưng thì ý đầu gần đúng. Mục tiêu là múi thì ý sau đúng.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Plank là môn thi vui ở rất nhiều phòng tập và công ty. Kỷ lục chính thức do <b>Guinness</b> ghi. Còn cơ bụng để ngắm thì ở các giải <b>thể hình</b>.</p>', '<p>Thi plank rộ lên ở nhiều nước từ những năm 2010, vì không cần dụng cụ và ai cũng hiểu luật. Ở Việt Nam nó hay có trong ngày hội thể thao cơ quan. Nếu tổ chức, hãy đặt mức trần vài phút và có người nhìn lưng.</p>', '<p>Trong bảy thế bắt buộc của thể hình có một thế dành riêng cho bụng và đùi. Xem người thi thở ra hết rồi mới gồng: họ đang làm ngược với gồng khi nâng tạ. Chi tiết ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
