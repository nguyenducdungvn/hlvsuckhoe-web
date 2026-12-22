/* Nội dung bài "Aikido cho người mới" – khung ở js/guide.js, minh họa ở stage-aikido.js
   Viết 22/12/2026. Ueshiba theo Aikikai và Wikipedia; Việt Nam theo Aikido Tenshinkai Việt Nam, Tuổi Trẻ; IAF theo tài liệu của liên đoàn. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'aikido-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: thiếu một phân', t: [
    '<p>Đầu thế kỷ trước, chàng trai <b>Morihei Ueshiba</b> đi khám tuyển quân và trượt. Lý do: thấp. Thiếu hơn một phân. Người ta kể anh về nhà, buộc tạ vào chân, treo mình lên cành cây cho dài xương sống. Lần khám sau thì đậu.</p><p>Người thấp bé ấy về sau lập ra môn aikido.' + C('tenkan', 'Xem một vòng xoay') + '</p>',
    '<p>Chuyện hay được nhắc nhất là năm 1925. Một sĩ quan hải quân cầm kiếm gỗ tấn công ông, hết nhát này tới nhát khác. Ông tay không, chỉ <b>tránh</b>. Người sĩ quan mệt lử, không chạm được, và cũng không bị đau chỗ nào.' + C('irimi', 'Bước vào thay vì lùi') + '</p>',
    '<p>Xong chuyện, ông ra vườn đứng một mình. Ông kể lúc ấy bỗng thấy thắng người khác không còn là việc đáng làm. Chuyện do học trò và gia đình ông chép lại, bạn tin bao nhiêu tùy bạn. Nhưng từ đó có một môn võ <b>không thi đấu</b>. Bài này xem thử điều đó nghĩa là gì, và nó dùng được vào đâu.' + C('chan', 'Còn nếu chặn thẳng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: người tấn công được đỡ', t: [
    '<p>Người kia lao tới. Bạn không chặn, không lùi. Bạn xoay, đi cùng họ một đoạn, và họ tự lăn ra thảm, đứng dậy, cười.' + C('tenkan', 'Xem') + '</p>',
    '<p>Ở đa số môn, người ngã là người thua. Trong aikido, người ngã là <b>bạn tập</b>. Hai người đổi vai sau mỗi bốn lần. Ai cũng được ném, ai cũng được ngã.</p>',
    '<p>Nhìn kỹ một cặp giỏi, bạn sẽ thấy người ném giữ tay người ngã tới tận cuối, để bạn mình tiếp đất êm. Cái đẹp của môn này nằm ở chỗ ấy: đã khống chế được rồi mà vẫn còn lo cho người ta.' + C('ngatruoc', 'Ngã êm') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: không có trận đấu', t: [
      '<p>Aikido chính thống <b>không thi đấu, không xếp hạng, không huy chương</b>. Có luyện tập, có thi lên đẳng, có biểu diễn.</p><p>Vậy tập để làm gì? Để biết ngã, biết xoay, biết bình tĩnh khi có người lao tới.' + C('irimi', 'Xem') + '</p>',
      '<p>Mỗi bài tập có hai vai. <b>Uke</b> là người tấn công rồi nhận đòn. <b>Tori</b> (hay nage) là người làm đòn. Uke tốt thì tấn công thật thà, và ngã cho đúng. Không có uke tốt thì không ai giỏi lên được.</p>',
      '<p>Có ngoại lệ. Nhánh Tomiki có thi đấu, một bên cầm dao cao su. Liên đoàn Aikido Quốc tế thì viết rõ rằng thi đấu trái với tinh thần của họ. Hai bên tranh luận hơn nửa thế kỷ, vẫn uống trà với nhau.</p>'
    ] },
    nguyenly: { title: 'Nguyên lý: đổi hướng rẻ hơn chặn', t: [
      '<p>Một người nặng bảy mươi cân lao tới. Chặn đứng lại thì phải dùng hết từng ấy sức. <b>Lách sang bên</b> và đẩy nhẹ cho họ lệch hướng thì chỉ cần một phần nhỏ.' + C('chan', 'Chặn') + C('irimi', 'Lách vào') + '</p>',
      '<ul><li><b>Irimi</b>: bước vào, sát bên người họ, ra khỏi đường lao.' + C('irimi', 'Xem') + '</li><li><b>Tenkan</b>: xoay một vòng quanh chân trước, đi cùng hướng với họ.' + C('tenkan', 'Xem') + '</li></ul>',
      '<p>Hai chân của bạn là trục, người kia là vật bay quanh. Vòng tròn đủ rộng thì họ không thấy bị ép, chỉ thấy chỗ định tới bỗng không còn ở đó. Khi vòng nhỏ dần, họ mất thăng bằng. Nhìn hình tròn bên dưới: đường đỏ là họ, đường xanh là bạn.' + C('tenkan', 'Vẽ lại vòng tròn') + '</p>'
    ] },
    nga: { title: 'Ngã: thứ bạn dùng được suốt đời', t: [
      '<p>Tháng đầu bạn học <b>ngã</b>. Cuộn tròn, cằm thu, lăn chéo từ vai này sang hông kia.' + C('ngatruoc', 'Lăn') + C('ngacung', 'Ngã cứng') + '</p>',
      '<p>Lăn là kéo dài thời gian chạm đất. Cứng người là dồn cả cú ngã vào một điểm, thường là cổ tay hoặc hông.</p>',
      '<p>Nhiều người tập hai mươi năm chưa một lần dùng đòn ngoài đường, nhưng đã dùng cú lăn: trượt cầu thang, ngã xe đạp, vấp vỉa hè. Với người lớn tuổi, học ngã phải chậm và từ thấp, bắt đầu ở tư thế ngồi. Cổ, cột sống, xương yếu thì hỏi bác sĩ trước.</p>'
    ] },
    don: { title: 'Hai đòn đầu tiên', t: [
      '<p><b>Kotegaeshi</b>, xoay cổ tay ra ngoài: bạn cuộn bàn tay họ về phía ngón út, họ ngã để khỏi đau.' + C('kotegaeshi', 'Xem') + '</p><p><b>Ikkyo</b>, đòn số một: giữ khuỷu và cổ tay, ép xuống thảm.' + C('ikkyo', 'Xem') + '</p>',
      '<p>Đừng vặn cổ tay. Hãy <b>xoay cả người</b>, tay họ theo người bạn. Vặn bằng sức thì gặp người khỏe là hỏng, mà gặp người yếu là gãy.</p>',
      '<p>Các đòn khóa đều đi theo chiều tự nhiên của khớp, quá một chút. Vì thế luật không viết ra mà ai cũng giữ: bạn tập <b>đập tay</b> hai cái xuống thảm hoặc vào người mình thì buông ngay. Không cần hỏi vì sao.' + C('ikkyo', 'Đòn số một') + '</p>'
    ] },
    thucte: { title: 'Có đánh nhau được không?', t: [
      '<p>Nói thật: nếu bạn cần tự vệ trong ba tháng, aikido <b>không phải</b> lựa chọn nhanh nhất. Chạy, hét, gọi người vẫn hơn mọi đòn.</p>',
      '<p>Tập với bạn tập hợp tác khác xa gặp người muốn hại mình. Các môn có đấu tập tự do như judo, boxing, jiu-jitsu cho bạn quen với chuyện đó sớm hơn.</p>',
      '<p>Đổi lại, aikido cho thứ các môn kia ít dạy: giữ khoảng cách, nhận ra ý định, không để cơn giận của người khác kéo mình vào. Hầu hết xung đột trong đời thường kết thúc ở đó, trước khi có ai đụng tay. Một võ đường tử tế sẽ nói với bạn cả hai điều này.</p>'
    ] },
    batdau: { title: 'Bắt đầu: tìm một võ đường', t: [
      '<ul><li>TP.HCM có hơn 60 câu lạc bộ, gần 3.500 người tập thường xuyên. Hà Nội, Huế, Đà Nẵng cũng có từ lâu.</li><li>Buổi đầu mặc đồ thể thao dài tay, chân trần.</li><li>Xem một buổi: người cũ có đỡ người mới không?</li></ul>',
      '<p>Aikido vào Việt Nam năm 1958, khi ông <b>Đặng Thông Trị</b>, vừa học luật vừa học võ ở Pháp, về Sài Gòn mở lớp nhờ trên sân tập của một võ đường khác. Năm 1964 ông đi, giao lại cho em trai là Đặng Thông Phong.</p>',
      '<p>Chọn thầy theo ba dấu hiệu: học trò lâu năm có khớp cổ tay còn khỏe; người mới được ngã chậm; và thầy cho phép hỏi. Tháng 11/2025, Liên đoàn Aikido TP.HCM họp đại hội và đặt mục tiêu cùng Hà Nội lập liên đoàn quốc gia.' + C('ngatruoc', 'Cú lăn đầu tiên') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Dojo</b>: võ đường.</li><li><b>Uke</b>: người tấn công và ngã. <b>Tori</b>: người làm đòn.</li><li><b>Ukemi</b>: cách ngã.' + C('ngatruoc', 'Xem') + '</li></ul>',
      '<ul><li><b>Irimi</b>: bước vào. <b>Tenkan</b>: xoay.' + C('tenkan', 'Xem') + '</li><li><b>Hakama</b>: quần rộng nhiều nếp.</li><li><b>Hiệp khí đạo</b>: tên Hán Việt của aikido.</li></ul>',
      '<ul><li><b>Ai – ki – do</b>: hòa hợp, khí, con đường. Tên chính thức từ năm 1942.</li><li><b>Randori</b>: nhiều người lao vào một người, không báo trước đòn.</li><li><b>Ma-ai</b>: khoảng cách giữa hai người, gồm cả thời gian để vượt qua nó.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lần đầu', icon: '🌱', intro: 'Tôi sợ ngã. Một tháng sau, ngã là phần tôi thích nhất.', order: ['nga', 'luat', 'nguyenly', 'don', 'batdau', 'thucte', 'thuatngu'],
      notes: { nga: 'Chóng mặt mấy buổi đầu là bình thường. Nói với thầy, ngồi ra ngoài một lát.', don: 'Tôi hay hỏi: chân nào? Câu trả lời luôn là: hông.' } },
    { id: 'phu-nu', name: 'Phụ nữ đi học tự vệ', icon: '🚶‍♀️', intro: 'Tôi muốn về nhà lúc chín giờ tối mà không phải nắm chặt chùm chìa khóa.', order: ['thucte', 'nguyenly', 'don', 'nga', 'batdau', 'luat', 'thuatngu'],
      notes: { thucte: 'Đọc kỹ phần này. Rồi hãy quyết định học môn nào trước.', nguyenly: 'Thứ tôi dùng nhiều nhất là bước sang bên một bước, sớm.' } },
    { id: 'vo-khac', name: 'Người tập môn đối kháng', icon: '🥊', intro: 'Không thi đấu thì sao biết đòn có dùng được?', order: ['thucte', 'luat', 'nguyenly', 'don', 'nga', 'batdau', 'thuatngu'],
      notes: { luat: 'Câu hỏi đúng đấy. Có người trong giới cũng hỏi câu ấy từ thời Tomiki.', nguyenly: 'Bạn đã làm irimi rồi, lúc lách ra khỏi cú đấm thẳng. Chỉ là gọi tên khác.' } },
    { id: 'lon-tuoi', name: 'Người ngoài sáu mươi', icon: '🍵', intro: 'Bác sĩ dặn tôi đừng ngã. Tôi bèn đi học ngã.', order: ['nga', 'batdau', 'nguyenly', 'luat', 'don', 'thucte', 'thuatngu'],
      notes: { nga: 'Tôi lăn từ tư thế ngồi suốt nửa năm. Không ai giục.', batdau: 'Nói trước với thầy về cổ tay và vai cũ. Thầy giỏi có mười cách tập cho người như mình.' } },
    { id: 'quan-ly', name: 'Người hay phải họp', icon: '💼', intro: 'Có người đập bàn. Tôi bỗng nhớ tới chữ tenkan.', order: ['nguyenly', 'thucte', 'luat', 'nga', 'don', 'batdau', 'thuatngu'],
      notes: { nguyenly: 'Đứng cạnh họ, nhìn cùng một hướng với họ. Lạ là nhiều khi chỉ cần thế.', luat: 'Môn duy nhất tôi tập mà về nhà không phải kể mình thắng hay thua.' } }
  ],
  close: { title: 'Lời kết: trở lại khu vườn', verb: 'xoay', t: [
    '<p>Người từng treo mình lên cành cây cho cao thêm một phân, cuối cùng lập ra một môn mà cao thấp không còn quan trọng mấy.' + C('tenkan', '▸ Một vòng xoay') + '</p>',
    '<p>Ông mất tháng 4/1969, 86 tuổi. Buổi tập cuối cùng ông đứng lớp là hơn một tháng trước đó.</p>',
    '<p>Có người lao vào mình bằng nắm đấm, có người lao vào bằng lời. Chặn lại thì cả hai cùng đau. Bước sang bên, đi cùng họ một đoạn, có khi tới cuối vòng xoay mới nhận ra: họ chỉ mất thăng bằng thôi, và cần một chỗ để ngã cho êm.' + C('ngatruoc', '▸ Ngã êm') + '</p>'
  ], challenge: [
    '<p>Bấm “Chặn thẳng” rồi “Bước vào”. So hai cột sức ở dưới. Kém nhau mấy lần?</p>',
    '<p>Nhờ một người đi thẳng về phía bạn, chậm. Đợi tới sải tay cuối, bước chéo lên một bước và quay cùng hướng với họ. Làm mười lần.</p>',
    '<p>Trong cuộc cãi vã gần nhất, bạn chặn, lùi, hay xoay? Viết ra một câu bạn sẽ nói khác đi.</p>'
  ] },
  warn: '<p><b>Giữ khớp cho mình và cho bạn tập</b></p><ul><li>Đập tay là dừng. Luôn luôn.</li><li>Học ngã trên thảm, có người hướng dẫn. Đừng tự lăn trên nền nhà theo video.</li><li>Không ném người mới bằng những đòn buộc họ phải ngã cao, và đừng ném ngửa mạnh: đập gáy là tai nạn nguy hiểm nhất.</li><li>Đau cổ tay, khuỷu, gối do quỳ lâu: nói ngay, đổi bài, nghỉ.</li></ul>',
  next: [
    ['Judo: nhẹ nhàng thắng cứng rắn', 'Khi hai người cùng muốn ném nhau.'],
    ['Học ngã ở tuổi sáu mươi', 'Từ tư thế ngồi, trên hai lớp chăn.'],
    ['Tự vệ: việc nên làm trước mọi đòn', 'Nhìn, tránh, hét, chạy.']
  ]
};
window.GUIDE.deep = {
  nguyenly: [
    ['Phép tính: lệch hướng tốn bao nhiêu', '<div class="calc">chặn đứng: 1 phần<br>đổi hướng góc α: 2 × sin(α ÷ 2) phần<br>lệch 20° → 0,35 · lệch 40° → 0,68 · lệch 60° → 1,00</div><p>Đẩy cho lệch hai mươi độ chỉ tốn một phần ba sức chặn. Lệch tới sáu mươi độ thì tốn bằng chặn. Bài học: nhẹ thôi, và <b>sớm</b>. Đó là phép tính động lượng, tốc độ người lao giữ nguyên.</p>']
  ],
  luat: [
    ['Tranh luận: võ mà không đấu', '<p class="debate"><b>Phía không đấu:</b> có thắng thua là có người muốn làm đau người khác để lấy điểm; môn này sinh ra để ra khỏi vòng ấy. <b>Phía muốn đấu:</b> không bị thử thách thì dễ tự ru ngủ mình. Hai phía đều có thầy giỏi. Đi xem cả hai rồi hãy chọn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – nơi nào để xem',
  t: [
    '<p>Gốc ở <b>Nhật Bản</b>, đông người tập ở <b>Pháp</b>, Mỹ, Nga, Ý, Brazil. Không có giải vô địch, chỉ có <b>đại hội biểu diễn</b>.</p>',
    '<p>Ở TP.HCM, liên hoan aikido mở rộng năm 2024 có hơn 200 người biểu diễn. Aikido cũng góp mặt ở World Games 2025 tại Thành Đô, dưới dạng biểu diễn.</p>',
    '<p>Đại hội biểu diễn toàn Nhật Bản ở Nippon Budokan, thường vào cuối tháng Năm, là dịp xem được nhiều thầy trong một ngày, mỗi người vài phút. Nhánh Tomiki có giải riêng, chấm điểm dao cao su, cho ai muốn thấy aikido có tỉ số.</p>'
  ],
  events: [
    ['Đại hội biểu diễn toàn Nhật Bản', 'thường cuối tháng 5; ngày của 2027 chưa thấy công bố', 'Nippon Budokan, Tokyo', 'video trên kênh Aikikai và khán giả quay lại'],
    ['Liên hoan aikido TP.HCM', 'lịch 2027 chưa thấy công bố', 'TP.HCM', 'theo dõi trang của Liên đoàn Aikido TP.HCM'],
    ['Buổi tập mở ở võ đường gần nhà', 'quanh năm', 'khắp nơi', 'xin ngồi xem một buổi, võ đường tử tế nào cũng cho']
  ]
};
})();
