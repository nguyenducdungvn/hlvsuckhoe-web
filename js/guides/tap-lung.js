/* Nội dung bài "Tập lưng" – khung ở js/guide.js, minh họa ở stage-tap-lung.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-lung-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một bóng đèn, một người quay lưng lại', t: [
    '<p>Mùa thu 1993, ở một phòng tập dưới tầng hầm tại Birmingham, Anh, Dorian Yates vừa tập xong. Anh đứng vào đúng chỗ đã đứng năm ngoái, dưới <b>đúng một bóng đèn</b>, để người bạn chụp mấy tấm đen trắng. Chụp để so với chính mình.' + C('yates', 'Sáu tuần sau') + '</p><p>Lưng là chỗ gương không cho bạn thấy. Người ta tập nó bằng cảm giác, và bằng ảnh.</p>',
    '<p>Mấy tấm ảnh ấy sau lên tạp chí và làm cả làng thể hình sửng sốt. Lúc chụp anh nặng chừng 270 pound (122 kg), sáu tuần sau lên sân khấu còn 257 (117 kg), và thắng. Yates còn có một thói quen khác: ghi sổ từng buổi tập.' + C('yates', 'Hai con số') + C('cheota', 'Bài anh hay làm') + '</p>',
    '<p>Bài này đi theo hai thói quen đó. Lưng khó tập vì bạn không nhìn thấy nó làm việc, nên cần <b>mốc bên ngoài</b>: đường đi của khuỷu, số lần trong sổ, và một tấm ảnh cùng chỗ cùng đèn mỗi tháng.' + C('keoxa', 'Khuỷu đi xuống hông') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đôi cánh gập', t: [
    '<p>Hai bên lưng có hai tấm cơ lớn, xòe từ nách xuống thắt lưng như <b>đôi cánh gập</b>. Chúng rộng ra thì eo trông nhỏ lại, dù eo chẳng đổi gì.' + C('keoxo', 'Cơ cánh') + '</p>',
    '<p>Tập lưng còn cho một thứ ai cũng thấy ngay cả khi bạn mặc áo khoác: <b>dáng đứng</b>. Lưng giữa khỏe thì giữ vai về sau dễ hơn, đỡ phải nhắc mình “thẳng lưng lên”.' + C('cheocap', 'Bả vai khép') + '</p>',
    '<p>Trên sân khấu có câu: giải được quyết định khi các thí sinh quay lưng lại. Nhìn từ sau, giám khảo thấy bề rộng, bề dày, và những rãnh giữa các bó cơ, những thứ không giả vờ được bằng ánh đèn.</p>'
  ] },
  blocks: {
    co: { title: 'Lưng gồm những gì?', t: [
      '<p>Ba phần:</p><ul><li><b>Cơ xô</b>: hai tấm lớn hai bên. Kéo tay <b>xuống</b>.' + C('keoxo', '▶') + '</li><li><b>Lưng giữa</b>: giữa hai bả vai. Kéo tay <b>về sau</b>.' + C('cheocap', '▶') + '</li><li><b>Lưng dưới</b>: hai cột dọc xương sống. Giữ thân <b>không gập</b>.' + C('duoilung', '▶') + '</li></ul>',
      '<p>Vì có hai hướng kéo nên cần hai loại bài: <b>kéo từ trên xuống</b> (xà, cáp) và <b>kéo từ trước về</b> (chèo). Làm một loại thôi thì thiếu một nửa lưng. Tay trước và vai sau làm ké ở cả hai.' + C('keoxa', 'Trên xuống') + C('cheota', 'Trước về') + '</p>',
      '<p>Cơ xô (latissimus dorsi) bám từ xương chậu tới xương cánh tay, vắt qua cả lưng lẫn vai. Vì thế nó duỗi, khép và xoay trong cánh tay. Còn khép bả vai là việc của cơ thang giữa và cơ trám. Chèo mà bả vai đứng yên thì phần lưng giữa gần như chỉ gồng tại chỗ.</p>'
    ] },
    bai: { title: 'Sáu bài, chọn ba', t: [
      '<ul><li><b>Kéo xà</b>, chưa kéo nổi thì <b>kéo cáp xuống</b>.' + C('keoxa', '▶ Xà') + C('keoxo', '▶ Cáp') + '</li><li><b>Chèo tạ</b> hoặc <b>chèo cáp ngồi</b>.' + C('cheota', '▶ Tạ') + C('cheocap', '▶ Cáp') + '</li><li><b>Kéo cáp thẳng tay</b>.' + C('keothang', '▶') + '</li><li><b>Duỗi lưng</b>.' + C('duoilung', '▶') + '</li></ul>',
      '<p>Một buổi lưng gọn: một bài kéo xuống, một bài chèo, mỗi bài 3 hiệp. Còn sức thì thêm hai hiệp kéo thẳng tay, bài hiếm hoi tập xô mà tay trước không mỏi.' + C('keothang', 'Chỉ khớp vai động') + '</p>',
      '<p>Chèo tạ gập người khó hơn chèo cáp vì lưng dưới phải gồng suốt hiệp. Hôm nào đã làm deadlift thì chọn chèo cáp hay chèo tì ngực, để lưng dưới không thành chỗ thua trước.' + C('cheota', 'Lưng phải giữ') + C('cheocap', 'Lưng được đỡ') + '</p>'
    ] },
    cam: { title: 'Tập lưng mà chỉ thấy mỏi tay', t: [
      '<p>Ai mới tập cũng gặp. Mẹo: quên bàn tay đi. Hãy nghĩ mình đang <b>kéo khuỷu tay vào túi quần sau</b>.' + C('keoxo', 'Khuỷu đi xuống') + '</p>',
      '<p>Ba cách nữa: móc ngón cái cùng phía với bốn ngón kia, dừng một giây ở chỗ khép bả vai, và giảm tạ một phần năm. Cẳng tay mỏi trước lưng thì dùng dây quấn cổ tay cho hiệp cuối, không có gì đáng ngại.' + C('cheocap', 'Dừng một giây') + '</p>',
      '<p>“Cảm giác cơ” giúp người mới, nhưng đừng thần thánh nó. Kéo đủ đường, gắng gần hết sức, tạ tăng dần theo tháng, thì xô đang lớn dù hôm ấy bạn không thấy gì đặc biệt. Con số trong sổ đáng tin hơn cảm giác.</p>'
    ] },
    tay: { title: 'Nắm rộng hay nắm hẹp?', t: [
      '<p>Nắm chỗ nào thấy dễ chịu. Rộng hơn vai một chút là ổn cho hầu hết mọi người. Nắm thật rộng <b>không</b> làm lưng rộng hơn.' + C('tayrong', 'Xem thí nghiệm') + '</p>',
      '<p>15 người đàn ông kéo cáp với ba bề rộng. Cơ xô làm việc gần như nhau. Khác biệt là mức tạ: nắm hẹp và vừa kéo được chừng 80 kg, nắm rộng chỉ 77.' + C('tayrong', 'Ba kiểu nắm') + '</p>',
      '<p>Úp tay hay ngửa tay? Lusk và cộng sự (2010) thấy <b>úp tay</b> gọi cơ xô nhiều hơn một chút, còn rộng hẹp thì không đổi. Đó là điện cơ đo ở 12 người, không phải cơ to thêm sau nhiều tuần. Ngửa tay thì tay trước khỏe hơn nên kéo được nhiều lần hơn. Đổi qua lại theo tuần là hợp lý.</p>'
    ] },
    loi: { title: 'Ba lỗi hay gặp', t: [
      '<ul><li><b>Lưng tròn khi chèo.</b>' + C('lungcong', 'Xem') + '</li><li><b>Giật cả người.</b>' + C('giatnguoi', 'Xem') + '</li><li><b>Kéo xà nửa đường.</b>' + C('xanua', 'Xem') + '</li></ul><p>Cả ba có chung một thuốc chữa: bớt tạ, hoặc làm bản dễ hơn.</p>',
      '<p>Kiểm tra nhanh khi chèo: đặt điện thoại quay ngang hông. Đường từ mông tới gáy phải <b>phẳng và đứng yên</b> từ lần đầu tới lần cuối. Góc thân đổi quá một gang tay là bạn đang dùng đà.' + C('cheota', 'Phẳng') + C('lungcong', 'Tròn') + '</p>',
      '<p>Với xà, đoạn thả hết tay là đoạn xô dài nhất. Bỏ đoạn đó đi thì kéo được thêm vài cái cho đẹp sổ, nhưng mất phần đáng giá. Thà 4 cái trọn vẹn còn hơn 9 cái lưng chừng.' + C('xanua', 'Nửa đường') + C('keoxa', 'Trọn đường') + '</p>'
    ] },
    xa: { title: 'Từ không tới một cái xà', t: [
      '<p>Chưa kéo nổi cái nào? Làm ngược: đứng lên ghế, bắt đầu ở <b>trên cùng</b>, rồi thả xuống thật chậm trong 5 giây. Ba tới năm cái là đủ một hiệp.' + C('keoxa', 'Nhìn đường xuống') + '</p>',
      '<p>Lộ trình thường gặp:</p><ol><li>Treo người trên xà, 3 lần 20 giây.</li><li>Thả chậm 5 giây, 3 × 4.</li><li>Kéo với dây kháng lực đỡ chân, 3 × 6.</li><li>Một cái không cần dây.</li></ol><p>Song song thì kéo cáp xuống, khi nào kéo được 8 lần với chừng 80% cân nặng của mình là sắp tới nơi.' + C('keoxo', 'Kéo cáp') + '</p>',
      '<p>Kéo xà bất công với người nặng cân: sức tăng theo tiết diện cơ, còn thứ phải nâng tăng theo thể tích. Vì thế đừng so số xà với người nhẹ hơn 20 kg. So với mình tháng trước, và trừ đi cân nặng đã đổi.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Hai buổi một tuần, mỗi buổi <b>một bài kéo xuống và một bài chèo</b>. Nhớ câu này: đẩy bao nhiêu hiệp thì kéo ít nhất bấy nhiêu.' + C('keoxo', 'Kéo xuống') + C('cheocap', 'Chèo') + '</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, lưng nhận 8 hiệp mỗi tuần lúc đầu, 12 hiệp ở tuần 3 – 5, và 14 hiệp ở tuần 7 – 11. Nhiều hơn ngực là cố ý.</p>',
      '<p>Kéo xuống và chèo nên tính riêng hay chung? Ở đây tính chung cho “lưng”, vì mỗi bài đều gọi cả xô lẫn lưng giữa, chỉ khác tỉ lệ. Người thi đấu thường tách ra để tìm chỗ yếu. Bạn chưa cần.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cơ xô</b>: tấm cơ lớn hai bên lưng.</li><li><b>Chèo</b>: mọi bài kéo tạ từ trước về phía bụng.</li><li><b>Bả vai</b>: hai tấm xương hình tam giác sau vai.</li></ul>',
      '<ul><li><b>Khép bả vai</b>: kéo hai bả vai lại gần nhau.</li><li><b>Thả chậm</b>: giai đoạn hạ tạ hay hạ người có kiểm soát.</li><li><b>Dây quấn cổ tay</b>: dây móc vào thanh tạ, đỡ cho ngón tay.</li></ul>',
      '<ul><li><b>Lat pulldown</b>: kéo cáp xuống.</li><li><b>Điện cơ</b> (EMG): đo tín hiệu điện khi cơ co, chỉ báo mức huy động, không phải mức lớn lên.</li><li><b>Ly tâm</b> (eccentric): cơ dài ra trong khi vẫn gồng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'van-phong', name: 'Người ngồi cả ngày', icon: '💼', intro: 'Sáu giờ chiều, vai tôi đã ở ngang tai. Tôi muốn cái lưng biết giữ mình.', order: ['co', 'cam', 'lich', 'bai', 'loi', 'tay', 'xa', 'thuatngu'], notes: { co: 'Phần bạn cần nhất là lưng giữa. Bắt đầu từ chèo cáp ngồi.', lich: 'Hai buổi 20 phút đã hơn hẳn không buổi nào.' } },
    { id: 'xa', name: 'Người muốn một cái xà', icon: '🎯', intro: 'Mục tiêu năm nay của tôi rất ngắn: kéo được một cái xà. Một thôi.', order: ['xa', 'bai', 'cam', 'loi', 'tay', 'lich', 'co', 'thuatngu'], notes: { xa: 'Thả chậm là bài chính của bạn, không phải bài thay thế.', loi: 'Cái đầu tiên phải tính từ tay duỗi hết.' } },
    { id: 'dau-lung', name: 'Người từng đau thắt lưng', icon: '🩹', intro: 'Nghe “tập lưng” là tôi ngại. Chỗ ấy từng làm tôi nằm ba ngày.', order: ['loi', 'co', 'bai', 'cam', 'lich', 'tay', 'xa', 'thuatngu'], notes: { bai: 'Chọn những bài có chỗ tựa: kéo cáp xuống, chèo cáp, chèo tì ngực.', loi: 'Đang đau thì đi khám trước. Hết đau rồi mới tới tạ.' } },
    { id: 'gym', name: 'Người đã tập ngực nhiều', icon: '🪞', intro: 'Tôi tập thứ gì gương cho thấy. Giờ bạn bè bảo lưng tôi như trang giấy.', order: ['cam', 'lich', 'bai', 'tay', 'loi', 'co', 'xa', 'thuatngu'], notes: { cam: 'Chụp một tấm lưng hôm nay. Bạn cần nó để so.', lich: 'Tám tuần tới, đặt lưng lên đầu buổi, lúc còn sức.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: 'Bề rộng tay cầm là câu hỏi đo được. Vậy đo đi.', order: ['tay', 'co', 'xa', 'lich', 'cam', 'bai', 'loi', 'thuatngu'], notes: { tay: 'Điện cơ khác với cơ to lên. Đừng trộn hai thứ.', xa: 'Đây là bài toán bình phương và lập phương của Galileo.' } }
  ],
  close: { title: 'Lời kết: cùng chỗ, cùng đèn', verb: 'tập', t: [
    '<p>Yates không chụp ảnh để khoe. Anh chụp để biết năm nay hơn năm ngoái chỗ nào. Bạn cũng làm thế được: cùng một góc nhà, cùng một bóng đèn, mỗi tháng một tấm.' + C('cheota', '▸ Bài đầu tiên') + '</p>',
    '<p>Khuỷu đi trước, bàn tay theo sau. Kéo xuống một bài, kéo về một bài. Rồi ghi sổ.' + C('keoxo', '▸ Khuỷu vào túi quần') + '</p>',
    '<p>Bóng đèn không đổi là một phép đo tốt: nó giữ mọi thứ khác đứng yên để chỉ còn cơ thể thay đổi. Người thợ chụp hôm ấy và người làm thí nghiệm nghĩ giống nhau.' + C('yates', '▸ Hai con số cách nhau sáu tuần') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: đứng thẳng, kéo hai bả vai lại gần nhau như kẹp một cây bút, giữ 5 giây, làm 10 lần. Đó là phần lưng giữa.</p>',
    '<p>Nhờ người chụp một tấm lưng, tay chống hông, dưới một nguồn sáng từ trên. Ghi lại chỗ đứng. Bốn tuần nữa chụp lại đúng chỗ ấy.</p>',
    '<p>Kéo cáp hai buổi với hai bề rộng tay khác nhau, cùng mức tạ, ghi số lần tới khi còn chừa hai. Bạn có ra kết quả như thí nghiệm không?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Đau lưng lan xuống chân, tê bàn chân, yếu chân: không tập, đi khám. Kèm bí tiểu hoặc tê vùng yên ngựa: đi cấp cứu ngay.</li><li>Thoát vị đĩa đệm, loãng xương, mới mổ cột sống: hỏi bác sĩ hoặc chuyên viên vật lý trị liệu trước.</li><li>Kéo xà: kiểm tra xà bắt chắc chưa. Xuống bằng ghế, đừng buông tay nhảy xuống.</li><li>Đau nhói khớp vai khi treo người: đổi sang kéo cáp.</li></ul>',
  next: [['Một cây xà ở khung cửa', 'Chọn, lắp và tập cả thân trên.'], ['Deadlift có phải bài lưng không?', 'Chỗ lưng làm và chỗ lưng chỉ giữ.'], ['Lưng khom vì điện thoại', 'Tập gì, và điều gì tập không chữa được.']]
};
window.GUIDE.deep = {
  xa: [['Cơ chế: người to thiệt ở đâu?', '<div class="calc">Phóng to một người lên 10% theo mọi chiều:<br>Cân nặng × 1,1³ ≈ 1,33.<br>Tiết diện cơ (sức kéo) × 1,1² = 1,21.<br>Sức trên mỗi ki-lô cân nặng: 1,21 / 1,33 ≈ 0,91, tức kém 9%.</div><p>Phép tính lý tưởng, coi hai người đồng dạng. Nó giải thích vì sao người kéo xà giỏi thường nhỏ con.</p>']],
  tay: [['Số liệu: ba bề rộng tay cầm', '<table class="mini"><tr><th>Tay cầm</th><th>Tạ kéo được 6 lần</th></tr><tr><td>Bằng vai</td><td>80,3 kg</td></tr><tr><td>1,5 lần vai</td><td>80,0 kg</td></tr><tr><td>2 lần vai</td><td>77,3 kg</td></tr></table><p>15 nam, Andersen và cộng sự, 2014. Đo điện cơ, không đo cơ lớn thêm.</p>']],
  cam: [['Tranh luận: có cần “cảm nhận cơ” không?', '<p class="debate"><b>Phe cảm nhận:</b> không thấy lưng thì đang tập tay. <b>Phe sổ sách:</b> tạ tăng, đường đi đủ, thì cơ buộc phải làm. Cả hai có lý ở hai giai đoạn: người mới cần cảm giác để học đường đi, người cũ cần con số để biết mình có tiến không.</p>'], ['Lịch sử: người viết sổ', '<p>Yates ghi lại mọi buổi tập suốt sự nghiệp: bài, tạ, số lần, cả nhận xét. Anh tập ít hiệp hơn nhiều đối thủ, nhưng hiệp nào cũng có một con số phải vượt. Sáu lần vô địch Mr. Olympia, 1992 – 1997.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Kéo xà có ở mọi công viên. Còn lưng để ngắm thì ở sân khấu <b>thể hình</b>: chờ lúc cả hàng thí sinh quay lưng lại.</p>', '<p>Nước Anh có truyền thống riêng từ thời Yates: phòng tập nhỏ, tầng hầm, ít gương. Mỹ thì ngược lại, phòng rộng, nhiều máy. Ở Việt Nam, xà đơn công viên là nơi rất nhiều người bắt đầu.</p>', '<p>Hai thế để xem lưng là <b>xòe xô từ sau</b> và <b>gồng tay từ sau</b>. Thế đầu cho thấy bề rộng, thế sau cho thấy bề dày và rãnh cơ. Một người có thể thắng thế này mà thua thế kia. Cách chấm ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
