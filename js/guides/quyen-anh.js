/* Nội dung bài "Quyền Anh cho người mới: đếm đòn trúng, đừng đếm đòn đánh" – khung ở js/guide.js, minh họa ở stage-quyen-anh.js
   Viết 22/12/2026. Luật rút gọn theo quyền Anh Olympic (World Boxing). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'quyen-anh-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: tấm huy chương trả lại sau 35 năm', t: [
    '<p>Seoul, tháng 10/1988, chung kết Olympic hạng 71 kg. Roy Jones Jr., mười chín tuổi, người Mỹ, đánh trúng <b>86 đòn</b>. Đối thủ chủ nhà Park Si-hun trúng <b>32</b>.</p><p>Trọng tài giơ tay Park lên. Jones thua 2 – 3 phiếu.' + C('seoul', 'Xem năm lá phiếu') + '</p>',
    '<p>Jones được trao cúp Val Barker dành cho võ sĩ đẹp nhất kỳ Olympic, dù chỉ có huy chương bạc. Cả ba giám khảo chấm cho Park về sau bị đình chỉ.' + C('seoul', '86 và 32') + '</p>',
    '<p>Tháng 5/2023, hai người gặp lại nhau, và Park đưa tấm huy chương vàng cho Jones. Ba mươi lăm năm, một người giữ thứ mình biết không phải của mình. Bài này hỏi một câu: ngồi cạnh võ đài, làm sao biết ai đang thắng?' + C('hiep', 'Thử làm giám khảo') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đánh trúng mà không bị trúng', t: [
    '<p>Người Anh gọi quyền Anh là <i>the sweet science</i>, môn khoa học ngọt ngào. Phần ngọt ngào không nằm ở cú đấm, mà ở chỗ <b>nghiêng đầu mười phân</b> và cú đấm của đối thủ đi vào không khí.' + C('ne', 'Né') + '</p>',
    '<p>Mỗi đòn tấn công mở ra một chỗ hở, mỗi cách thủ cũng thế. Hai người hỏi và trả lời bằng tay, nhanh hơn lời nói, trong một ô vuông không có chỗ trốn.' + C('jab', 'Câu hỏi đầu tiên: jab') + '</p>',
    '<p>Phần khó nhất để nhìn ra là khoảng cách. Võ sĩ giỏi đứng đúng chỗ mà mình với tới còn đối phương thì thiếu một gang tay, và cả trận chỉ là hai người tranh nhau cái gang tay ấy.' + C('lui', 'Một gang tay') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật Olympic trong một phút', t: [
      '<ol><li>Ba hiệp, mỗi hiệp <b>3 phút</b>, nghỉ 1 phút.</li><li>Chỉ đấm bằng mặt trước của găng, vào <b>mặt, hai bên đầu và thân</b>, từ thắt lưng trở lên.</li><li>Năm giám khảo ngồi quanh đài. Người thắng hiệp được <b>10</b>, người thua được <b>9</b> hoặc ít hơn.</li><li>Ngã thì trọng tài đếm tới 8, xem còn đánh được không.</li></ol><p>' + C('hiep', 'Chấm một hiệp') + '</p>',
      '<ul><li><b>Đánh gáy, đánh dưới thắt lưng, ôm giữ, húc đầu</b>: nhắc nhở, tái phạm thì trừ điểm.</li><li><b>Dừng trận</b> (RSC): trọng tài thấy một bên không tự bảo vệ được nữa.</li><li>Ở Olympic, từ 2016 nam không đội mũ bảo hiểm. Nữ vẫn đội.</li></ul>',
      '<p>10 – 9 là hiệp sát nút hoặc hơn rõ. 10 – 8 là áp đảo. Bị đánh ngã không tự động mất thêm điểm như ở nhà nghề, giám khảo vẫn chấm cả hiệp. Trận đấu nhà nghề có thể dài mười hai hiệp, nên phải giữ sức. Ở Olympic chỉ có chín phút, ai chậm vào trận là thua.</p>'
    ] },
    don: { title: 'Bốn cú đấm', t: [
      '<ul><li><b>Jab</b>: tay trước, thẳng, nhanh.' + C('jab', 'Jab') + '</li><li><b>Cross</b>: tay sau, thẳng, mạnh.' + C('cross', 'Cross') + '</li><li><b>Móc ngang</b>: đi vòng từ bên cạnh.' + C('hook', 'Móc') + '</li><li><b>Móc lên</b>: từ dưới lên cằm.' + C('upper', 'Móc lên') + '</li></ul>',
      '<p>Lực không đến từ cánh tay. Nó đi từ bàn chân sau, qua hông xoay, tới vai, rồi mới ra nắm đấm. Vì vậy người mới tập thường học <b>đứng và xoay</b> cả tháng trước khi được đấm mạnh.' + C('cross', 'Nhìn chân sau') + '</p>',
      '<p>Jab nhẹ nhất mà quý nhất. Nó đo khoảng cách, che mắt đối thủ, phá nhịp và mở đường cho cú sau. Đội nào cũng có người đấm nặng. Người vô địch thường là người có jab hay.' + C('jab', 'Cú jab') + '</p>'
    ] },
    thu: { title: 'Bốn cách không bị đánh', t: [
      '<p>Che, né, lùi. Và cách thứ tư là đừng làm: buông tay.</p><p>Chọn một cách rồi thử cả bốn đòn:' + C('che', 'Che cao') + C('ne', 'Né ngang') + C('lui', 'Lùi') + C('ha', 'Buông tay') + '</p>',
      '<p>Không cách nào chặn được hết. Che cao thì hở cằm từ dưới. Né sang bên thì gặp cú móc. Lùi thẳng thì cú tay sau vẫn với tới. Vì vậy đòn phải đi thành <b>chuỗi</b>: jab để đối thủ che, móc lên để phạt cái che ấy.' + C('upper', 'Phạt người che cao') + '</p>',
      '<p>Thủ hay là thủ mà còn đánh lại được. Lùi thì an toàn nhưng hết tầm phản đòn. Né thì nguy hiểm hơn, đổi lại bạn đứng ngay cạnh một người vừa đấm hụt, sườn hở, thăng bằng đã mất.' + C('ne', 'Vị trí phản đòn') + '</p>'
    ] },
    cham: { title: 'Ngồi vào ghế giám khảo', t: [
      '<p>Xem một hiệp, đếm đòn <b>trúng sạch</b>. Đòn vào găng, vào cánh tay thì bỏ qua. Người đánh nhiều chưa chắc đã trúng nhiều.</p><p>' + C('hiep', 'Bắt đầu hiệp') + C('do', 'Đỏ thắng') + C('xanh', 'Xanh thắng') + '</p>',
      '<p>Giám khảo xét theo thứ tự: số lượng và chất lượng đòn trúng vùng cho phép, rồi ai kiểm soát trận đấu bằng kỹ thuật và chiến thuật, rồi ai muốn thắng hơn.</p><p>Khán giả hay bị ba thứ đánh lừa: tiếng hò reo, người tiến tới, và âm thanh của đòn trúng găng.' + C('che', 'Nghe to mà không có điểm') + '</p>',
      '<p>Mỗi giám khảo chỉ thấy một góc. Một cú trúng ở mặt bên kia bị lưng võ sĩ che mất. Năm người, năm góc, nên hai phiếu lệch nhau là bình thường. Ba phiếu ngược hẳn với những gì cả nhà thi đấu nhìn thấy thì không.' + C('seoul', 'Seoul') + '</p>'
    ] },
    nao: { title: 'Chuyện phải nói thẳng: cái đầu', t: [
      '<p>Quyền Anh cho phép đánh vào đầu, và não thì không tập cho cứng lên được. Đánh đối kháng lâu năm làm tăng nguy cơ tổn thương não.</p><p>Tin tốt: <b>đa số người tập không cần đối kháng</b>. Đấm bao, đấm đích, nhảy dây, tập chân đã đủ khỏe và đủ vui.' + C('jab', 'Tập jab với bao cát') + '</p>',
      '<ul><li>Mũ bảo hiểm giúp khỏi rách da, bầm mặt. Nó <b>không</b> chắc ngăn được chấn động não.</li><li>Trẻ em: không đối kháng có đánh vào đầu.</li><li>Đau đầu, buồn nôn, nhớ quên sau buổi tập: nghỉ, đi khám, không tập lại tới khi bác sĩ cho phép.</li></ul>',
      '<p>Vì sao nam ở Olympic bỏ mũ? Người ta lập luận rằng mũ làm mục tiêu to hơn, che tầm nhìn ngang và khiến võ sĩ chủ quan, còn dữ liệu trước đó cho thấy số trận phải dừng vì đòn vào đầu không giảm nhờ mũ. Nhiều bác sĩ phản đối. Điều cả hai bên đồng ý: cách chắc nhất để bớt hại não là bớt số lần bị đánh trúng.</p>'
    ] },
    batdau: { title: 'Buổi tập đầu tiên', t: [
      '<p>Cần băng tay, găng 12 – 16 oz, dây nhảy và một phòng tập có huấn luyện viên đứng nhìn bạn. Đừng mua găng thi đấu.</p><p>Phòng tập tốt là nơi buổi đầu không ai rủ bạn lên đài.</p>',
      '<ul><li>Tuần 1 – 2: thế đứng, di chuyển, jab.</li><li>Tuần 3 – 4: jab rồi cross, đấm đích.</li><li>Tuần 5 – 6: móc, che, né với cây gậy mềm.</li><li>Tuần 7 – 8: ghép chuỗi, 3 hiệp 2 phút với bao cát.</li></ul><p>' + C('cross', 'Jab rồi cross') + '</p>',
      '<p>Cổ tay và khớp bàn tay đau trước tiên. Đấm bằng hai đốt ngón trỏ và giữa, cổ tay thẳng với cẳng tay. Bao cát nặng khoảng nửa cân nặng của bạn. Tập nghe nhịp thở: nín thở khi đấm là lý do người mới kiệt sức sau một phút.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hiệp</b> (round): 3 phút.</li><li><b>Đo ván</b> (knockout): ngã, đếm tới 10 không dậy được.</li><li><b>Góc đỏ, góc xanh</b>: hai bên, hai màu áo.</li><li><b>Tay thuận sau</b> (orthodox): tay phải ở sau. Người thuận tay trái thì ngược lại, gọi là <b>southpaw</b>.</li></ul>',
      '<ul><li><b>RSC</b>: trọng tài dừng trận.</li><li><b>Clinch</b>: ôm nhau để nghỉ hoặc phá nhịp.</li><li><b>Phản đòn</b> (counter): đánh vào chỗ hở khi đối thủ vừa ra đòn.</li></ul><p>' + C('ne', 'Thế phản đòn') + '</p>',
      '<ul><li><b>Split decision</b>: các giám khảo không thống nhất.</li><li><b>Ring generalship</b>: khả năng dắt trận đấu theo ý mình.</li><li><b>Sparring</b>: tập đối kháng có kiểm soát.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'giam-khao', name: 'Giám khảo', icon: '📝', intro: 'Tôi có ba phút, một góc nhìn và một nút bấm. Không ai vỗ tay cho tôi cả.', order: ['cham', 'luat', 'don', 'thu', 'nao', 'batdau', 'thuatngu'],
      notes: { cham: 'Tôi không nhìn người đang đánh. Tôi nhìn mặt người đang bị đánh.', luat: 'Chấm từng hiệp như một trận mới. Hiệp một hay tới đâu cũng không được mang sang hiệp hai.' } },
    { id: 'nguoi-moi', name: 'Người mới tập', icon: '🥊', intro: 'Tôi đi tập để giảm cân, chưa nghĩ tới chuyện đánh ai.', order: ['batdau', 'don', 'thu', 'nao', 'luat', 'cham', 'thuatngu'],
      notes: { batdau: 'Nói thẳng ngay buổi đầu: em không muốn đối kháng. Phòng tập tử tế sẽ gật đầu.', don: 'Tháng đầu đừng đấm mạnh. Bao cát không thắng được, chỉ có cổ tay thua.' } },
    { id: 'bac-si', name: 'Bác sĩ', icon: '🩺', intro: 'Tôi ngồi cạnh đài, và mong tối nay không phải đứng lên.', order: ['nao', 'luat', 'thu', 'cham', 'batdau', 'don', 'thuatngu'],
      notes: { nao: 'Người vừa bị choáng luôn nói mình ổn. Đừng hỏi họ, hãy theo dõi họ.', thu: 'Một cú né hay có giá trị y tế cao hơn mọi loại mũ.' } },
    { id: 'hlv', name: 'Người ở góc đài', icon: '🪣', intro: 'Sáu mươi giây, một chai nước, và đúng một câu để nói.', order: ['thu', 'don', 'cham', 'luat', 'nao', 'batdau', 'thuatngu'],
      notes: { thu: 'Nó che cao suốt hiệp một. Hiệp hai mình móc lên.', cham: 'Tôi nhìn giám khảo, không nhìn khán giả. Khán giả không có nút bấm.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con tôi mười hai tuổi, nằng nặc đòi đi học đấm bốc.', order: ['nao', 'batdau', 'luat', 'don', 'thu', 'cham', 'thuatngu'],
      notes: { nao: 'Hỏi thầy một câu: bao giờ các cháu đánh vào đầu nhau? Câu trả lời tốt là “không”.', batdau: 'Trẻ học được kỷ luật, chân nhanh, và biết thua. Ba thứ đó không cần đối kháng.' } }
  ],
  close: { title: 'Lời kết: trở lại Seoul', verb: 'xem', t: [
    '<p>Giờ bạn biết giám khảo phải đếm cái gì. Nhìn lại hai con số ấy một lần nữa.' + C('seoul', '▸ 86 và 32') + '</p>',
    '<p>Lần tới xem một trận sát nút, tắt tiếng đi. Không có bình luận viên, không có tiếng hò, bạn sẽ thấy khác. Rồi tự ghi điểm trước khi trọng tài giơ tay ai lên.' + C('hiep', '▸ Chấm thêm một hiệp') + '</p>',
    '<p>Olympic đã mấy lần định bỏ môn này vì chuyện chấm điểm. Nó ở lại, và sẽ có mặt ở Los Angeles 2028 dưới một liên đoàn mới. Tấm huy chương Park mang trả không sửa được kết quả trong sổ. Nhưng nó cho thấy người trong cuộc biết rất rõ thế nào là công bằng.' + C('seoul', '▸ Năm lá phiếu') + '</p>'
  ], challenge: [
    '<p>Thử hết mười sáu cặp đòn và cách thủ. Cách thủ nào bị thủng ít nhất?</p>',
    '<p>Chấm năm hiệp liên tiếp trên hình. Bạn đúng mấy hiệp?</p>',
    '<p>Xem một trận Olympic cũ, tự chấm từng hiệp theo thang 10, rồi so với bảng điểm của năm giám khảo.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bị đánh trúng đầu rồi nôn, lơ mơ, nói nhầm, đau đầu tăng dần: đi cấp cứu ngay.</li><li>Sau chấn động não, không đối kháng tới khi bác sĩ cho phép. Cú thứ hai khi não chưa hồi phục nguy hiểm hơn nhiều.</li><li>Người cao huyết áp, bệnh tim, bệnh võng mạc: hỏi bác sĩ trước khi tập nặng.</li></ul>',
  next: [
    ['Nhảy dây như võ sĩ', 'Mười phút, ba kiểu nhảy, một đôi chân nhẹ.'],
    ['Muay Thái khác quyền Anh ở đâu', 'Tám điểm chạm thay vì hai.'],
    ['Tập với bao cát tại nhà', 'Treo thế nào, đấm bao lâu, khi nào dừng.']
  ]
};
window.GUIDE.deep = {
  don: [
    ['Cơ chế: vì sao cú xoay hông nặng hơn', '<div class="calc">Lực trung bình = khối lượng hiệu dụng × thay đổi vận tốc ÷ thời gian chạm.<br>Chỉ dùng tay: 3 kg × 8 m/s ÷ 0,02 s = 1.200 N.<br>Có thân và hông theo sau: 6 kg × 8 m/s ÷ 0,02 s = 2.400 N.</div><p>Các con số là ví dụ giả định. Ý chính: tốc độ tay gần như nhau, phần khối lượng đi theo nắm đấm mới là thứ nhân đôi.</p>']
  ],
  luat: [
    ['Số liệu: Olympic và nhà nghề', '<table class="mini"><tr><th></th><th>Olympic</th><th>Nhà nghề</th></tr><tr><td>Số hiệp</td><td>3</td><td>4 – 12</td></tr><tr><td>Giám khảo</td><td>5</td><td>3</td></tr><tr><td>Mũ bảo hiểm</td><td>nam không, nữ có</td><td>không</td></tr><tr><td>Ở Los Angeles 2028</td><td>7 hạng cân nam, 7 hạng cân nữ</td><td>–</td></tr></table>'],
    ['Lịch sử: từ tay trần tới găng', '<p>Bộ luật Queensberry công bố năm 1867 bắt đeo găng, chia hiệp ba phút và đếm tới mười. Găng ra đời để giữ bàn tay, và có một hệ quả trái ngược: tay không còn đau nên người ta đấm vào đầu nhiều hơn. Nữ được đấu ở Olympic lần đầu tại London 2012.</p>']
  ],
  cham: [
    ['Tranh luận: máy chấm hay người chấm?', '<p class="debate">Sau Seoul, giám khảo bấm nút, đòn chỉ được tính khi ít nhất ba người bấm gần như cùng lúc. <b>Người ủng hộ</b> nói như thế khó gian lận. <b>Người phản đối</b> nói nó biến quyền Anh thành môn chọc nhẹ lấy điểm, đòn vào thân hầu như không ai bấm. Từ 2016 Olympic quay về thang 10 điểm, và ngay kỳ ấy lại có những kết quả gây tranh cãi.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất ở Olympic là <b>Cuba</b>, Mỹ, Uzbekistan, Kazakhstan, Anh, Ireland, Trung Quốc. Ở Mexico và Philippines, quyền Anh nhà nghề là ngày hội của cả nước.</p><p><b>Việt Nam</b>: năm 2023 Nguyễn Thị Tâm giành huy chương bạc giải vô địch nữ thế giới, thành tích cao nhất của quyền Anh Việt Nam. Ở Paris 2024 có Võ Thị Kim Ánh và Hà Thị Linh dự tranh.</p>',
    '<p>Vì sao Cuba? Sau 1962 nước này bỏ thể thao nhà nghề, dồn người giỏi vào đội tuyển, và có một trường phái riêng: chân di chuyển như khiêu vũ. Uzbekistan và Kazakhstan thì kế thừa hệ thống trường thể thao thời Liên Xô. Uzbekistan giành năm huy chương vàng ở Paris.</p>',
    '<p>Tổ chức quản lý môn này vừa thay đổi. Olympic ngừng công nhận liên đoàn cũ là IBA, và công nhận tạm thời World Boxing năm 2025. Vì vậy có lúc bạn thấy hai “giải vô địch thế giới” trong cùng một năm. Giải nằm trên đường tới Olympic là giải của World Boxing.</p>'
  ],
  events: [
    ['Vô địch thế giới World Boxing', 'tháng 4/2027', 'Astana, Kazakhstan · có suất dự Olympic', 'trang và kênh YouTube của World Boxing'],
    ['Vòng loại Olympic châu Á', 'năm 2027, chờ lịch chi tiết', 'Trung Quốc', 'kênh của World Boxing'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia (xem danh sách môn khi công bố)', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '15–30/7/2028', 'Mỹ · 14 hạng cân', 'đài có bản quyền tại Việt Nam'],
    ['Giải vô địch quốc gia', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp; báo thể thao trong nước']
  ]
};
})();
