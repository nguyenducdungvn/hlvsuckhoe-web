/* Nội dung bài "Taekwondo cho người mới: đòn sáu điểm và cái giá của nó" – khung ở js/guide.js, minh họa ở stage-taekwondo.js
   Viết 22/12/2026. Luật rút gọn theo World Taekwondo, bản có hiệu lực từ 1/6/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'taekwondo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: tấm huy chương đầu tiên', t: [
    '<p>Sydney, ngày 28/9/2000. Trần Hiếu Ngân, hai mươi sáu tuổi, người Tuy Hòa, bước lên thảm đấu trận chung kết hạng dưới 57 kg. Trước hôm ấy, Việt Nam <b>chưa từng có một huy chương Olympic nào</b>.</p><p>Chị thua võ sĩ Hàn Quốc Jung Jae-eun và nhận huy chương bạc. Cả nước thức để xem.' + C('than', 'Đòn chân cơ bản') + '</p>',
    '<p>Đó cũng là kỳ Olympic đầu tiên taekwondo là môn chính thức. Hồi ấy trọng tài chấm bằng mắt, mỗi đòn trúng được một điểm. Bây giờ giáp và mũ có cảm biến, đòn to nhất được <b>sáu điểm</b>, và trận đấu khác hẳn.' + C('xdau', 'Đòn sáu điểm') + '</p>',
    '<p>Một môn võ khi vào Olympic phải trả lời câu hỏi khó: thưởng cho cái gì? Thưởng cho chắc thì ai cũng đá thấp. Thưởng cho đẹp thì ai cũng liều. Bảng điểm của taekwondo đã đổi nhiều lần để tìm điểm cân bằng, và lần gần nhất là tháng 6 năm nay.' + C('lon', 'Thử chỉ đánh đòn lớn') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chân nhanh như tay', t: [
    '<p>Bàn chân đi từ mặt thảm tới mũ của đối thủ trong khoảng <b>một phần ba giây</b>, rồi về chỗ cũ như chưa có gì xảy ra. Người ta gọi taekwondo là môn đấu kiếm bằng chân.' + C('dau', 'Đá vào đầu') + '</p>',
    '<p>Vẻ đẹp của nó ở khoảng cách. Hai người nhún nhảy ngoài tầm, dò nhau, giả vờ. Rồi một người bước vào nửa bước và mọi thứ xong trong một nhịp.' + C('xthan', 'Xoay người') + '</p>',
    '<p>Đòn xoay là lời đánh cược: có một khoảnh khắc bạn <b>quay lưng</b> về phía đối thủ và không nhìn thấy gì. Tin vào cảm giác khoảng cách tới mức dám không nhìn, đó là thứ mất mười năm để có.' + C('xdau', 'Quay lưng rồi đá') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Ba hiệp, mỗi hiệp <b>2 phút</b>. Thắng <b>hai hiệp</b> trước là thắng.</li><li>Đá vào giáp hoặc đầu, đấm vào giáp. Không đấm vào mặt, không đá dưới thắt lưng.</li><li>Đòn càng khó càng nhiều điểm.</li><li>Hơn nhau <b>15 điểm</b> thì hiệp dừng luôn (trừ bán kết và chung kết).</li></ol><p>' + C('chac', 'Xem một hiệp') + '</p>',
      '<p>Lỗi gọi là <b>gam-jeom</b>, mỗi lỗi cho đối phương 1 điểm:</p><ul><li>Ra khỏi thảm, dù chỉ một phần bàn chân.' + C('bien', 'Bước ra ngoài') + '</li><li>Ngã, né đánh, ôm giữ, đánh sau khi trọng tài hô dừng.</li></ul><p>Trong 10 giây cuối hiệp, né đánh cho đối phương <b>2 điểm</b>.</p>',
      '<p>Hiệp hòa thì xét lần lượt: ai nhiều điểm đòn xoay hơn, ai dùng đòn giá trị cao hơn, ai chạm cảm biến nhiều hơn, rồi mới tới trọng tài. Thứ tự này là một thông điệp: khi hòa, người dám đánh khó được thưởng.</p>'
    ] },
    diem: { title: 'Năm đòn, năm giá', t: [
      '<ul><li>Đấm vào giáp: <b>1</b>.' + C('dam', 'Xem') + '</li><li>Đá vào giáp: <b>2</b>.' + C('than', 'Xem') + '</li><li>Đá vào đầu: <b>3</b>.' + C('dau', 'Xem') + '</li><li>Xoay người đá giáp: <b>4</b>.' + C('xthan', 'Xem') + '</li><li>Xoay người đá đầu: <b>6</b>.' + C('xdau', 'Xem') + '</li></ul>',
      '<p>Đòn đáng đánh nhất là đòn nào? Lấy điểm nhân với khả năng trúng. Đá giáp trúng 40% thì mỗi lần được 0,8 điểm. Xoay đá đầu trúng 9% thì được 0,54. Nhưng khi đang thua đậm, chỉ đòn lớn mới cứu được.' + C('chac', 'Đánh chắc') + C('lon', 'Đánh lớn') + '</p>',
      '<p>Từ 1/6/2026, xoay đá đầu tăng từ 5 lên 6 điểm và khoảng cách dừng hiệp nới từ 12 lên 15. Hai thay đổi đi cùng nhau: đòn lớn được thưởng thêm, và người bị dẫn có thêm thời gian để gỡ. Khả năng trúng trong bài là số giả định, số thật tùy hạng cân và trình độ.</p>'
    ] },
    cambien: { title: 'Áo giáp biết đếm', t: [
      '<p>Trong giáp và mũ có cảm biến, trong tất có miếng từ. Đá đúng chỗ, đủ mạnh thì bảng điểm <b>tự nhảy</b>. Cú đấm và phần cộng thêm của đòn xoay do trọng tài góc bấm.' + C('than', 'Cảm biến ở giáp') + '</p>',
      '<p>Mỗi hạng cân có ngưỡng lực riêng cho giáp. Mũ thì nhạy hơn, chạm rõ là có điểm. Huấn luyện viên giơ thẻ để xin xem lại băng hình khi máy hoặc trọng tài bỏ sót.' + C('dau', 'Chạm mũ') + '</p>',
      '<p>Máy công bằng nhưng máy cũng tạo ra lối đánh riêng: giơ chân trước lên, giữ lơ lửng, chọc cho chạm cảm biến. Nhiều võ sĩ cũ than rằng đó không còn là đá nữa. Các lần sửa luật sau này đều cố kéo người ta về với cú đá thật.</p>'
    ] },
    chienthuat: { title: 'Mười giây cuối', t: [
      '<p>Bạn thua 3 – 8, còn mười giây, một đòn. Đánh gì?</p><p>' + C('muoi', 'Vào tình huống') + '</p><p>Rồi chọn một đòn ở hàng “Ra đòn”.</p>',
      '<p>Người đang dẫn muốn lùi. Nhưng thảm chỉ rộng 8 mét, lùi mãi là ra ngoài, và né đánh lúc này mất 2 điểm.' + C('bien', 'Cái giá của lùi') + ' Vì vậy mười giây cuối thường hỗn loạn và hay nhất hiệp.</p>',
      '<p>Đánh ba hiệp riêng thay vì cộng dồn điểm là để chuyện này xảy ra nhiều lần trong một trận. Thua hiệp một 0 – 15 hay 7 – 8 đều như nhau, hiệp hai bắt đầu lại từ số không. Người thua đậm được cơ hội thật, còn người dẫn không được phép nghỉ.</p>'
    ] },
    vothuat: { title: 'Thảm đấu và võ đường là hai chuyện', t: [
      '<p>Tên môn có ba phần: <b>tae</b> là chân, <b>kwon</b> là nắm tay, <b>do</b> là con đường. Ở võ đường bạn học chào, học quyền, học thở, rồi mới học đấu.</p><p>Màu đai đi từ trắng, vàng, xanh lá, xanh dương, đỏ tới đen, mỗi nơi có thể khác đôi chút.</p>',
      '<p><b>Quyền</b> (poomsae) là bài động tác một mình, chấm bằng điểm kỹ thuật và thể hiện. Đây là nội dung Việt Nam rất mạnh ở khu vực. Tập quyền hợp với người không thích va chạm, và với người lớn tuổi.</p>',
      '<p>Cái tên taekwondo được chọn năm 1955, khi các võ đường Hàn Quốc sau chiến tranh tìm cách gộp lại. Phần lớn những người sáng lập từng học karate thời Nhật chiếm đóng. Câu chuyện “hai nghìn năm lịch sử” mà nhiều võ đường kể có phần là mong muốn hơn là chứng cứ.</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Võ phục, một chai nước, và đôi chân chưa cần dẻo. Độ dẻo đến sau vài tháng. Trẻ em thường bắt đầu từ 5 – 6 tuổi.</p><p>Ba tháng đầu: thế đứng, đá trước, đá vòng cầu ngang thắt lưng.' + C('than', 'Đá vòng cầu') + '</p>',
      '<ul><li>Hỏi thầy: có tập quyền không, bao lâu mới đấu, đấu có đủ giáp, mũ, bảo vệ răng, ống chân không.</li><li>Giãn cơ sau buổi tập, khi người còn nóng.</li><li>Đau háng, đau sau đùi là dấu hiệu đá cao quá sớm.</li></ul>',
      '<p>Chấn thương hay gặp nhất là ở chân: bầm mu bàn chân, bong gân cổ chân, căng cơ đùi. Đòn vào đầu có thể gây chấn động não, nên trẻ nhỏ cần luật riêng, hạn chế đá đầu. Tập đá chậm và giữ chân trên cao tốt cho hông hơn là cố vung cho mạnh.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Chung, hong</b>: xanh, đỏ.</li><li><b>Si-jak</b>: bắt đầu. <b>Kal-yeo</b>: dừng lại.</li><li><b>Dojang</b>: võ đường.</li><li><b>Vòng cầu</b> (dollyo chagi): cú đá phổ biến nhất.</li></ul>',
      '<ul><li><b>Gam-jeom</b>: lỗi, đối phương được điểm.' + C('bien', 'Ví dụ') + '</li><li><b>Kyorugi</b>: đối kháng.</li><li><b>Poomsae</b>: quyền.</li></ul>',
      '<ul><li><b>PSS</b>: hệ thống giáp và mũ điện tử.</li><li><b>Dwi-hurigi</b>: đá móc xoay người, đòn cho sáu điểm khi trúng đầu.' + C('xdau', 'Xem') + '</li><li><b>Woo-se-girok</b>: thắng nhờ ưu thế khi hiệp hòa.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con hiền quá, hay bị bắt nạt. Tôi muốn cháu tự tin hơn.', order: ['vothuat', 'batdau', 'luat', 'diem', 'cambien', 'chienthuat', 'thuatngu'],
      notes: { vothuat: 'Võ đường tốt dạy cháu nói to, đứng thẳng, biết xin lỗi. Đá cao đến sau.', batdau: 'Dự thử một buổi. Xem thầy làm gì khi có đứa khóc.' } },
    { id: 'vo-si', name: 'Võ sĩ', icon: '🥋', intro: 'Thảm rộng tám mét. Lúc lên đài tôi thấy nó bé như cái chiếu.', order: ['chienthuat', 'diem', 'luat', 'cambien', 'batdau', 'vothuat', 'thuatngu'],
      notes: { chienthuat: 'Dẫn hai điểm là nguy hiểm nhất: mình muốn giữ, còn nó không còn gì để mất.', diem: 'Tôi đá giáp cả hiệp để nó hạ tay xuống. Rồi mới đá đầu.' } },
    { id: 'trong-tai', name: 'Trọng tài', icon: '🟨', intro: 'Máy đếm điểm. Tôi đếm những gì máy không thấy.', order: ['luat', 'cambien', 'diem', 'chienthuat', 'vothuat', 'batdau', 'thuatngu'],
      notes: { luat: 'Từ tháng 6, tôi nhìn mép bàn chân. Một phần ra ngoài vạch là đủ.', cambien: 'Đòn xoay phải xoay thật. Lắc hông một cái không gọi là xoay.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Hai người nhún nhảy mãi, rồi bảng điểm nhảy mà tôi chưa kịp thấy gì.', order: ['diem', 'luat', 'chienthuat', 'cambien', 'vothuat', 'batdau', 'thuatngu'],
      notes: { diem: 'Nhìn bảng điểm nhảy bao nhiêu là biết đòn gì: 2 là giáp, 3 là đầu, 4 với 6 là có xoay.', chienthuat: 'Nếu chỉ có một phút để xem, hãy xem phút cuối của mỗi hiệp.' } },
    { id: 'thong-ke', name: 'Người tính xác suất', icon: '🎲', intro: 'Sáu nhân chín phần trăm. Bốn nhân mười bảy phần trăm. Tôi thích môn này.', order: ['diem', 'chienthuat', 'cambien', 'luat', 'batdau', 'vothuat', 'thuatngu'],
      notes: { diem: 'Kỳ vọng thấp không có nghĩa là không nên đánh. Khi đang thua, bạn cần độ biến động, không cần trung bình.', chienthuat: 'Người dẫn điểm muốn ít pha bóng. Người bị dẫn muốn nhiều. Cả hiệp là cuộc giành giật nhịp độ.' } }
  ],
  close: { title: 'Lời kết: trở lại Sydney', verb: 'xem', t: [
    '<p>Trần Hiếu Ngân giải nghệ sau tấm huy chương ấy và ở lại dạy đội trẻ. Mười sáu năm sau, Việt Nam mới có huy chương vàng Olympic đầu tiên, ở môn bắn súng. Con đường được mở từ một thảm đấu taekwondo.' + C('than', '▸ Một cú đá') + '</p>',
    '<p>Giờ bạn đọc được bảng điểm: 2 là giáp, 3 là đầu, 4 và 6 là xoay. Vào lại tình huống mười giây cuối, xem bạn chọn gì.' + C('muoi', '▸ Còn 10 giây') + '</p>',
    '<p>Chữ cuối trong tên môn là <i>do</i>, con đường. Luật sẽ còn đổi, cảm biến sẽ còn nhạy hơn. Thứ không đổi là lúc hai người cúi chào nhau trước khi đánh, và cúi chào lần nữa khi đã xong.' + C('chac', '▸ Thêm một hiệp') + '</p>'
  ], challenge: [
    '<p>Đứng một chân, giữ chân kia ngang thắt lưng trong 20 giây, mỗi bên ba lần. Bên nào yếu hơn?</p>',
    '<p>Chạy năm hiệp “Đánh chắc” và năm hiệp “Đánh lớn”. Kiểu nào thắng nhiều hơn, kiểu nào cho tỉ số chênh lệch hơn?</p>',
    '<p>Xem một trận Olympic, ghi đòn ghi điểm của từng bên. Bao nhiêu phần trăm số điểm đến từ đòn xoay?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đấu tập phải đủ giáp, mũ, bảo vệ răng, ống chân, hạ bộ. Thiếu một thứ thì chỉ tập đích.</li><li>Bị đá vào đầu mà choáng, buồn nôn, nhìn mờ: ngừng, đi khám, không đấu lại trong ngày.</li><li>Đừng ép dẻo cho trẻ bằng cách đè. Đau nhói ở háng là phải dừng.</li></ul>',
  next: [
    ['Karate, taekwondo, vovinam: khác nhau ở đâu', 'Ba bộ võ phục trắng, xanh và ba con đường.'],
    ['Đá cao mà không đau háng', 'Mười hai tuần giãn cơ có đo.'],
    ['Quyền: đấu với chính mình', 'Vì sao poomsae hợp với tuổi năm mươi.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Cơ chế: khi thua, nên chọn đòn nào?', '<div class="calc">Thua 5 điểm, còn một đòn. Khả năng lật ngược:<br>đá giáp (2 điểm): 0% · đá đầu (3): 0% · xoay đá giáp (4): 0%<br>xoay đá đầu (6): 9%.<br>Thua 5 điểm, còn ba đòn đá giáp, mỗi đòn trúng 40%: cần cả ba, 0,4³ ≈ 6%.</div><p>Khả năng trúng là ví dụ giả định. Đòn kỳ vọng thấp nhất lại là đòn duy nhất cứu được bạn.</p>'],
    ['Số liệu: bảng điểm đổi theo năm', '<table class="mini"><tr><th>Đòn</th><th>Sydney 2000</th><th>Trước 6/2026</th><th>Từ 6/2026</th></tr><tr><td>Đá giáp</td><td>1</td><td>2</td><td>2</td></tr><tr><td>Đá đầu</td><td>1</td><td>3</td><td>3</td></tr><tr><td>Xoay đá giáp</td><td>1</td><td>4</td><td>4</td></tr><tr><td>Xoay đá đầu</td><td>1</td><td>5</td><td>6</td></tr></table>']
  ],
  cambien: [
    ['Tranh luận: cảm biến cứu hay làm hỏng môn này?', '<p class="debate"><b>Phía ủng hộ:</b> hết cảnh trọng tài thiên vị; ở Bắc Kinh 2008, một võ sĩ tức giận đã đá cả trọng tài. <b>Phía phản đối:</b> võ sĩ học cách chạm cảm biến thay vì học đá, và trận đấu thành màn giơ chân khều nhau. Luật mới cộng điểm cho đòn xoay là cách tìm đường giữa.</p>']
  ],
  luat: [
    ['Lịch sử: đường vào Olympic', '<p>Taekwondo biểu diễn ở Seoul 1988 và Barcelona 1992, thành môn chính thức từ Sydney 2000. Ở Olympic chỉ có bốn hạng cân nam và bốn hạng cân nữ, ít hơn nhiều so với giải thế giới, nên võ sĩ thường phải lên hoặc xuống cân để dự.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê hương là <b>Hàn Quốc</b>. Mạnh trên thế giới còn có Iran, Thổ Nhĩ Kỳ, Anh, Trung Quốc, Mexico, Thái Lan. Panipak Wongpattanakit của Thái Lan vô địch hai kỳ Olympic liền, Tokyo và Paris.</p><p>Ở <b>Việt Nam</b>, taekwondo có mặt ở hầu hết tỉnh thành, nhà văn hóa quận nào cũng dễ có lớp buổi tối.</p>',
    '<p>Vì sao lan nhanh? Hàn Quốc cử võ sư đi khắp thế giới từ những năm 1960, và ở miền Nam Việt Nam môn này được dạy từ thời ấy. Dụng cụ ít, học theo đai có mốc rõ ràng, trẻ em tập được. Đó là cách một môn võ chỉ mang tên này từ 1955 có mặt ở hơn hai trăm quốc gia và vùng lãnh thổ.</p>',
    '<p>Ở Olympic, taekwondo là môn hay cho các nước nhỏ có huy chương đầu tiên: Việt Nam năm 2000, Afghanistan năm 2008, Jordan có huy chương vàng đầu tiên năm 2016. Hạng cân nhiều, dụng cụ rẻ, một người giỏi là đủ, không cần cả một đội.</p>'
  ],
  events: [
    ['Vô địch thế giới', '7–13/7/2027 (dự kiến)', 'Astana, Kazakhstan', 'kênh YouTube của World Taekwondo'],
    ['Grand Prix', 'vài chặng mỗi năm; năm 2027 có chặng ở Manchester, Anh', 'nhiều nước', 'kênh YouTube của World Taekwondo'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia (xem danh sách môn khi công bố)', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · 8 hạng cân', 'đài có bản quyền tại Việt Nam'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do']
  ]
};
})();
