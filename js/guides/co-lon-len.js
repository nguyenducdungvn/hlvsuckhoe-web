/* Nội dung bài "Cơ lớn lên thế nào: mấy cái cuối cùng" – khung ở js/guide.js, minh họa ở stage-co-lon-len.js
   Viết 22/12/2026. Số liệu từ các tổng hợp nghiên cứu ghi ở mục Nguồn của trang. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'co-lon-len-the-nao',
  tiers: ['Làm quen', 'Tập khôn', 'Chuyên sâu'],
  open: { title: 'Mở đầu: con số 3 × 10 ra đời trong bệnh viện', t: [
    '<p>Cuối Thế chiến thứ hai, các quân y viện Mỹ chật kín lính bị thương chân tay. Tập hồi phục kiểu cũ nhẹ nhàng và rất lâu. Năm 1945, một bác sĩ quân y tên Thomas DeLorme làm điều ngược đời: cho họ <b>nâng nặng</b>.</p><p>Họ khỏe lại nhanh hơn hẳn. Tới năm 1948, ông gút lại công thức: ba hiệp, mỗi hiệp mười lần, nặng dần. Đó là “3 × 10” mà phòng tập nào hôm nay cũng treo trên tường.' + C('delorme', 'Xem ba hiệp của DeLorme') + '</p>',
    '<p>DeLorme từng tập tạ để hồi phục sau một trận ốm nặng hồi nhỏ, nên ông tin cách ấy trước khi có số liệu. Ý chính của ông không phải con số mười, mà là chữ <b>nặng dần</b>: tạ phải theo kịp người.' + C('delorme', 'Ba hiệp nặng dần') + '</p>',
    '<p>Tám mươi năm sau, hàng trăm thí nghiệm đã thử mọi biến thể: nặng hay nhẹ, ba hiệp hay ba mươi, tới kiệt sức hay dừng sớm. Kết quả bất ngờ là phần lớn con số <b>ít quan trọng</b> hơn ta tưởng, và hai con số quan trọng hơn ta tưởng.' + C('t30', 'Tạ nhẹ 30%') + C('t80', 'Tạ nặng 80%') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cơ thể tin vào điều lặp lại', t: [
    '<p>Cơ không lớn lên trong phòng tập. Ở đó nó chỉ nhận một lời nhắn: “việc này còn quay lại”. Nó lớn lên sau đó, khi bạn ăn và ngủ.</p>',
    '<p>Cơ thể rất tiết kiệm: nuôi thêm cơ tốn kém, nên nó chỉ xây khi thấy <b>bằng chứng lặp đi lặp lại</b>. Một buổi tập kinh hoàng không thuyết phục được nó. Ba mươi buổi vừa đủ thì có.</p>',
    '<p>Có một điều đẹp trong những lần cuối của một hiệp: thanh tạ chậm lại dù bạn cố hết sức. Không phải bạn lười đi. Đó là lúc những sợi cơ khỏe nhất, vốn chỉ dậy khi thật cần, được gọi tới.' + C('d0', 'Xem những lần cuối') + '</p>'
  ] },
  blocks: {
    tinhieu: { title: 'Tín hiệu: lực căng', t: [
      '<p>Cơ gồm rất nhiều sợi nhỏ. Tạ nhẹ, cơ thể chỉ gọi vài sợi dậy. Khi mệt hoặc khi tạ nặng, nó phải gọi <b>gần hết</b>. Sợi nào bị kéo căng thì nhận được lời nhắn “lớn lên đi”.' + C('t60', 'Xem các sợi được gọi') + '</p>',
      '<p>Vì thế hiệp dừng quá sớm gần như không gửi được gì: các sợi khỏe nhất vẫn ngủ.' + C('d6', 'Dừng khi còn 6 cái') + C('d2', 'Dừng khi còn 2 cái') + '</p><p>Cảm giác nóng rát, căng phồng hay đau ngày hôm sau <b>không phải</b> thước đo. Chúng chỉ đi kèm.</p>',
      '<p>Lý thuyết được ủng hộ nhiều nhất hiện nay là lực căng cơ học: từng sợi cơ cảm nhận tải và khởi động việc xây protein. Thứ tự gọi sợi từ nhỏ tới lớn gọi là nguyên lý kích thước. Vai trò riêng của tổn thương cơ và của “bơm” máu vẫn đang được bàn.' + C('t80', 'Tạ nặng: gọi gần hết từ đầu') + '</p>'
    ] },
    nang: { title: 'Nặng hay nhẹ?', t: [
      '<p>Cả hai đều làm cơ to lên, miễn là bạn tập <b>gần tới lúc không nâng nổi nữa</b>.' + C('t80', 'Nặng: khoảng 8 lần') + C('t30', 'Nhẹ: vài chục lần') + '</p><p>Tạ vừa, khoảng 6 tới 15 lần, là dễ chịu nhất: không quá nặng cho khớp, không quá lâu cho phổi.</p>',
      '<p>Tổng hợp 21 thí nghiệm so tạ nhẹ (tới 60% mức tối đa) với tạ nặng, đều tập tới kiệt sức: cơ to lên <b>như nhau</b>. Nhưng muốn nâng được nặng hơn thì phải tập nặng: sức mạnh tối đa tăng nhiều hơn hẳn ở nhóm tạ nặng.</p>',
      '<p>Đây là tin tốt cho người đau khớp, người lớn tuổi, người chỉ có tạ nhỏ ở nhà. Đánh đổi là tạ nhẹ buộc bạn phải đi rất sát kiệt sức mới gọi đủ sợi cơ, và ba mươi lần squat tới kiệt sức thì khó chịu hơn tám lần nhiều.' + C('t30', 'Nhìn các sợi dậy muộn') + '</p>'
    ] },
    dung: { title: 'Dừng ở đâu?', t: [
      '<p>Hãy dừng khi thấy <b>còn làm được thêm một, hai cái nữa</b>. Đủ để cơ nhận lời nhắn, còn sức cho hiệp sau, và ít bị sai tư thế.' + C('d2', 'Chừa 2 cái') + '</p><p>Dấu hiệu dễ thấy: thanh tạ chậm hẳn lại dù bạn đẩy hết sức.</p>',
      '<p>Càng gần kiệt sức, cơ càng được kích thích, nhưng cái giá là mệt. Hai tổng hợp nghiên cứu gần đây cho hai câu trả lời hơi khác nhau: một cái không thấy “kiệt sức hoàn toàn” hơn “gần kiệt sức”, một cái thấy cơ lớn thêm khi dừng gần hơn. Cả hai cùng nói: dừng quá sớm là phí.' + C('d0', 'Tới kiệt sức') + C('d6', 'Dừng quá sớm') + '</p>',
      '<p>Người mới đoán số lần chừa lại rất kém, thường tưởng còn hai mà thật ra còn năm. Cách hiệu chỉnh: thỉnh thoảng, ở một động tác an toàn như máy đạp chân hay cuốn tay, làm tới khi thật sự không nổi nữa, rồi so với con số bạn đoán. Đừng làm việc này với squat hay đẩy ngực một mình.</p>'
    ] },
    hiep: { title: 'Bao nhiêu hiệp một tuần?', t: [
      '<p>Đếm số hiệp cho mỗi nhóm cơ trong <b>một tuần</b>. Khoảng <b>10 hiệp</b> là mốc tốt để nhắm tới. Người mới, 4 tới 6 hiệp đã có kết quả rõ.' + C('s4', '4 hiệp') + C('s10', '10 hiệp') + '</p><p>Chia ra hai buổi hay ba buổi đều được.</p>',
      '<p>Nhiều hiệp hơn thì cơ lớn hơn, nhưng <b>mỗi hiệp thêm vào lại được ít hơn hiệp trước</b>. Từ 0 lên 10 hiệp là món hời; từ 20 lên 30 là trả đắt cho phần rất nhỏ.' + C('s10', '10 hiệp') + C('s20', '20 hiệp') + '</p>',
      '<p>Tổng hợp mới nhất gồm 67 nghiên cứu, 2.058 người, tính cả hiệp gián tiếp bằng nửa hiệp: đẩy ngực là một hiệp cho ngực và nửa hiệp cho tay sau. Tính kiểu ấy, nhiều người phát hiện mình đã tập tay sau khá nhiều mà không cần bài riêng.</p><p>Số buổi mỗi tuần gần như không ảnh hưởng tới cơ khi tổng số hiệp bằng nhau; chỉ sức mạnh được lợi khi tập thường xuyên hơn.</p>'
    ] },
    nghi: { title: 'Nghỉ, ngủ và giờ tập', t: [
      '<ul><li>Giữa hai hiệp: nghỉ <b>một phút rưỡi tới ba phút</b>. Vội quá thì hiệp sau hụt sức.</li><li>Cùng một nhóm cơ: cách khoảng hai ngày.</li><li>Ngủ đủ. Thiếu ngủ là bỏ dở phần xây.</li></ul>',
      '<p>Nghỉ ngắn dưới một phút từng được tin là “đốt” nhiều hơn. Tổng hợp chín nghiên cứu cho thấy nghỉ trên 60 giây có lợi hơn một chút, còn trên 90 giây thì không thấy khác biệt rõ nữa.</p><p>Sáng hay chiều? Cơ lớn như nhau. Tập giờ nào bạn đi đều được.</p>',
      '<p>Vì sao nghỉ dài lại có lợi? Vì giữ được số lần và số kg ở các hiệp sau, tức giữ được khối lượng tập. Nếu chỉ có 30 phút, tập ghép hai nhóm cơ đối nhau (đẩy ngực rồi chèo tạ) là cách nghỉ mà không đứng chơi.</p>'
    ] },
    baolau: { title: 'Bao lâu thì thấy?', t: [
      '<p>Khoảng <b>một tháng</b> thấy khỏe hơn. <b>Hai tới ba tháng</b> thấy áo chật ở vai. Một năm thì người lâu ngày gặp lại sẽ hỏi.</p><p>Người mới lên nhanh nhất. Đó là giai đoạn đẹp, đừng đổi giáo án mỗi tuần.</p>',
      '<p>Vài tuần đầu cân có thể tăng một, hai kg: phần lớn là nước và tinh bột dự trữ trong cơ, chưa phải cơ mới. Đo bằng ba thứ cùng lúc: sổ tạ, thước dây ở tay và đùi, ảnh chụp cùng chỗ cùng ánh sáng, mỗi tháng một lần.</p>',
      '<p>Mỗi người đáp ứng rất khác nhau với cùng một giáo án, có người gấp vài lần người khác. Gen chi phối một phần lớn, và không ai biết trước mình thuộc nhóm nào. Vậy nên so mình với mình ba tháng trước là phép so duy nhất công bằng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lần, hiệp</b>: một lượt nâng, và một chuỗi lượt liền nhau.</li><li><b>Kiệt sức</b>: cố hết sức mà không nâng nổi thêm lần nào.</li><li><b>Chừa lại</b>: số lần còn làm được khi bạn dừng.</li></ul>',
      '<ul><li><b>Phì đại cơ</b>: cơ to lên.</li><li><b>Khối lượng tập</b>: tổng số hiệp có chất lượng trong tuần.</li><li><b>Tăng dần tải</b>: mỗi thời gian thêm tạ hoặc thêm lần.</li></ul>',
      '<ul><li><b>1RM</b>: mức tạ nâng được đúng một lần.</li><li><b>RIR</b>: số lần chừa lại.</li><li><b>Nguyên lý kích thước</b>: sợi nhỏ được gọi trước, sợi lớn sau.</li><li><b>Hiệp gián tiếp</b>: hiệp mà nhóm cơ chỉ phụ giúp, tính nửa.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'tap-mai', name: 'Người tập mãi không lên', icon: '🤷', intro: 'Hai năm, tuần ba buổi, mồ hôi đủ cả. Áo vẫn cỡ cũ. Tôi sai ở đâu?', order: ['dung', 'hiep', 'nang', 'nghi', 'tinhieu', 'baolau', 'thuatngu'],
      notes: { dung: 'Thử quay lại hiệp cuối của bạn. Thanh tạ có chậm lại không? Nếu không, bạn đang dừng sớm.', hiep: 'Mở sổ ra đếm. Nhiều người tập ngực 18 hiệp và chân 3 hiệp.' } },
    { id: 'moi-tap', name: 'Người mới tập tháng đầu', icon: '🌱', intro: 'Trên mạng mỗi người nói một kiểu. Tôi chỉ muốn biết phải làm gì chiều nay.', order: ['tinhieu', 'dung', 'nang', 'hiep', 'nghi', 'baolau', 'thuatngu'],
      notes: { hiep: 'Chiều nay: ba động tác, mỗi cái ba hiệp. Về.', baolau: 'Chụp một tấm ảnh hôm nay. Ba tháng nữa mới xem lại.' } },
    { id: 'bac-si', name: 'Bác sĩ phục hồi chức năng', icon: '🩺', intro: 'Bệnh nhân của tôi yếu một bên chân sau mổ gối. Tôi quan tâm liều, giống như kê thuốc.', order: ['hiep', 'nang', 'dung', 'tinhieu', 'nghi', 'baolau', 'thuatngu'],
      notes: { nang: 'Tạ nhẹ mà gần kiệt sức vẫn giữ được cơ: rất hữu ích khi khớp chưa chịu được tải.', hiep: 'Có liều tối thiểu, có liều tối ưu, và có liều chỉ thêm mệt.' } },
    { id: 'nha-khoa-hoc', name: 'Người đọc nghiên cứu', icon: '🔬', intro: 'Đừng cho tôi lời khuyên. Cho tôi cỡ mẫu, thời gian, và chỗ các tác giả cãi nhau.', order: ['nang', 'dung', 'hiep', 'nghi', 'tinhieu', 'baolau', 'thuatngu'],
      notes: { dung: 'Hai tổng hợp, hai cách phân loại “kiệt sức”, hai kết luận. Đọc phần phương pháp trước.', hiep: 'Đa số thí nghiệm kéo dài vài tháng, trên người trẻ, phần đông là nam.' } },
    { id: 'phu-huynh', name: 'Bố của cậu bé mười sáu', icon: '👨‍👦', intro: 'Con trai tôi muốn “to như trên TikTok” trước hè. Tôi nên nói gì với nó?', order: ['baolau', 'tinhieu', 'nang', 'dung', 'nghi', 'hiep', 'thuatngu'],
      notes: { baolau: 'Trước hè thì chưa kịp to, nhưng kịp khỏe. Hãy giúp con đo sức chứ đừng đo gương.', nghi: 'Với tuổi này, thêm một tiếng ngủ đáng giá hơn thêm một buổi tập.' } }
  ],
  close: { title: 'Lời kết: trở lại quân y viện', verb: 'tập', t: [
    '<p>DeLorme không biết gì về sợi cơ được gọi hay tổng hợp 67 nghiên cứu. Ông chỉ thấy: nâng gần hết sức, nghỉ, rồi lần sau nặng hơn một chút. Tám mươi năm sau, lời khuyên vẫn vừa một dòng.' + C('delorme', '▸ Ba hiệp nặng dần') + '</p>',
    '<p>Hai con số đáng nhớ: <b>chừa một, hai cái</b>, và <b>khoảng mười hiệp mỗi nhóm cơ mỗi tuần</b>. Còn lại là chọn thứ bạn sẽ làm đều.' + C('d2', '▸ Chừa 2 cái') + '</p>',
    '<p>Khoa học tập luyện tiến bộ chủ yếu bằng cách bớt đi luật lệ: không cần đúng tám lần, không cần đúng sáu mươi giây, không cần đau. Thứ còn lại sau khi bớt hết là nỗ lực đủ gần giới hạn, lặp đủ nhiều.' + C('delorme', '▸ Trở lại 1948') + '</p>'
  ], challenge: [
    '<p>Hiệp cuối cùng hôm nay, trước khi bắt đầu hãy đoán mình làm được bao nhiêu lần. Rồi đếm.</p>',
    '<p>Lập bảng số hiệp của tuần này cho ngực, lưng, chân, vai, tay. Nhóm nào dưới 5?</p>',
    '<p>Quay một hiệp ở máy đạp chân tới kiệt sức, đo thời gian từng lần. Từ lần thứ mấy tốc độ tụt quá một phần tư?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Chỉ tập tới kiệt sức ở động tác an toàn, có thanh chặn hoặc người đỡ.</li><li>Cơ sưng đau dữ dội, yếu hẳn, nước tiểu sẫm màu sau buổi tập: đi cấp cứu ngay.</li><li>Có bệnh tim, huyết áp cao, mới phẫu thuật: hỏi bác sĩ trước khi tăng cường độ.</li></ul>',
  next: [
    ['Đọc cuốn sổ tập như đọc biểu đồ', 'Khi nào thêm tạ, thêm lần, hay nghỉ một tuần.'],
    ['Đau cơ ngày hôm sau nói lên điều gì?', 'Và vì sao hết đau không có nghĩa là hết tác dụng.'],
    ['Tập ít nhất bao nhiêu để giữ cơ?', 'Cho mùa bận rộn, chuyến công tác, và tuần Tết.']
  ]
};
window.GUIDE.deep = {
  hiep: [
    ['Số liệu: mỗi hiệp thêm vào đáng bao nhiêu?', '<div class="calc">Tổng hợp năm 2017 (15 nghiên cứu): mỗi hiệp thêm trong tuần, cơ lớn thêm khoảng <b>0,37 điểm phần trăm</b>.<br>Nhóm nhiều hiệp hơn nhóm ít hiệp trung bình 3,9 điểm phần trăm.</div><p>Con số ấy là đường thẳng trung bình. Tổng hợp năm 2025 với 67 nghiên cứu vẽ một đường cong: vẫn đi lên, nhưng thoải dần. Đường trong hình minh họa chỉ mô phỏng hình dạng ấy.</p>'],
    ['Tranh luận: có “quá nhiều” không?', '<p class="debate"><b>Phe nhiều hiệp:</b> các tổng hợp chưa thấy điểm mà thêm hiệp làm cơ nhỏ đi, trong phạm vi đã thử. <b>Phe vừa đủ:</b> thí nghiệm chỉ kéo vài tháng và thường chỉ tăng cho một, hai nhóm cơ; làm vậy cho cả người, quanh năm, thì khớp và giấc ngủ trả giá. Cả hai cùng đồng ý: hiệp chất lượng tính, hiệp cho có thì không.</p>']
  ],
  nang: [
    ['Cơ chế: vì sao tạ nhẹ cũng được?', '<p>Với tạ nặng, gần như mọi sợi phải vào việc ngay từ lần đầu. Với tạ nhẹ, các sợi nhỏ làm trước; chúng mệt, các sợi lớn được gọi thay. Đi đủ sát kiệt sức thì cuối cùng sợi nào cũng đã làm việc.</p><div class="calc">Ví dụ giả định: 80% mức tối đa, làm được 8 lần, cả 8 lần đều gọi gần hết sợi.<br>30% mức tối đa, làm được khoảng 35 lần, chỉ chừng chục lần cuối là như vậy.<br>Dừng ở lần 25: gần như chưa bắt đầu.</div>']
  ],
  dung: [
    ['Hai nghiên cứu, hai câu trả lời', '<table class="mini"><tr><th>Tổng hợp</th><th>Cách so</th><th>Kết quả về cơ</th></tr><tr><td>Refalo, 2023 (15 nghiên cứu)</td><td>Kiệt sức với không kiệt sức</td><td>Kiệt sức thật sự: không hơn rõ rệt</td></tr><tr><td>Robinson, 2024</td><td>Ước lượng số lần chừa lại, vẽ đường</td><td>Càng gần kiệt sức, cơ càng lớn thêm; sức mạnh thì gần như không đổi</td></tr></table><p>Nhóm thứ hai tự ghi rõ đây là phân tích thăm dò, số lần chừa lại là ước lượng. Khuyến nghị “chừa một, hai cái” của bài nằm ở vùng cả hai cùng chấp nhận.</p>']
  ],
  tinhieu: [
    ['Giai thoại: Milo và con bê', '<p>Chuyện kể rằng Milo xứ Croton, đô vật Hy Lạp thế kỷ 6 trước Công nguyên, mỗi ngày vác một con bê; bê lớn dần, ông khỏe dần, tới lúc vác được cả con bò. Đây là truyền thuyết. Nó nói đúng nguyên lý, nhưng quên một điều: con bê lớn đều mãi, còn cơ người thì không.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khoa học về tập tạ phát triển mạnh nhất ở <b>Mỹ, Brazil, Úc, New Zealand và Bắc Âu</b>, nơi các trường thể thao có phòng thí nghiệm riêng. Còn nơi áp dụng thì ở khắp mọi phòng tập, kể cả ở Việt Nam.</p>',
    '<p>Vì sao lại là các nước ấy? Phòng tập đông, nhiều sinh viên tình nguyện, và một thế hệ nhà khoa học vốn là người tập thể hình. Vì vậy phần lớn số liệu là của người trẻ, đa số là nam. Phụ nữ, người trên sáu mươi và người châu Á được đo ít hơn nhiều.</p>',
    '<p>Muốn thấy kết quả của nhiều năm tập đúng thì xem các giải <b>có kiểm tra doping</b>: cơ thể ở đó gần với giới hạn tự nhiên hơn sân khấu chuyên nghiệp. So hai nơi cạnh nhau là một bài học về việc nên lấy ai làm hình mẫu.</p>'
  ],
  events: [
    ['NPC World Natural Championships (có kiểm tra doping)', '14–15/5/2027', 'Pittsburgh, Mỹ', 'trang npcnewsonline.com; tìm tên giải trên YouTube'],
    ['Arnold Sports Festival', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ']
  ]
};
})();
