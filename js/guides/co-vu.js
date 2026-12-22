/* Nội dung bài "Cổ vũ thể thao (cheerleading) cho người mới" – khung ở js/guide.js, minh họa ở stage-co-vu.js
   Viết 22/12/2026. Johnny Campbell theo Euronews; chấn thương, đội hình theo Wikipedia; giải ICU 2026, lịch 2027 theo ICU; giải ở TP.HCM năm 2020 theo UEF. Lực và thời gian bay là phép tính. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'co-vu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: anh chàng nhảy qua hàng rào', t: [
    '<p>Ngày 2/11/1898, Đại học Minnesota, Mỹ. Một trận bóng bầu dục. Anh sinh viên Johnny Campbell bỏ chỗ ngồi trên cao, <b>nhảy qua hàng rào</b> xuống sân, quay lưng lại trận đấu, và bắt nhịp cho cả khán đài hô.' + C('campbell', 'Xem') + '</p>',
    '<p>Người ta coi đó là ngày sinh của môn này. Người đầu tiên là <b>một chàng trai</b>. Mãi năm 1923 trường ấy mới cho nữ tham gia.</p>',
    '<p>Bây giờ môn này có giải thế giới, có người bay lên cao hơn ba mét, và nhiều đội không còn cổ vũ cho ai nữa. Họ tự là trận đấu.' + C('tungnguoi', 'Xem') + ' Nhưng câu hỏi của Campbell vẫn còn nguyên: làm sao cho mấy nghìn người lạ thở cùng một nhịp?</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tin nhau bằng tay', t: [
    '<p>Người trên cao đứng thẳng, cười, hai tay giơ chữ V. Trông như chẳng sợ gì. Nhìn xuống dưới: <b>ba người đang nín thở</b>.' + C('nangvai', 'Xem') + '</p>',
    '<p>Người bay chỉ có một việc khó: <b>không tự cứu mình</b>. Cứ siết người lại và để đồng đội đỡ. Thử nghĩ xem lần cuối bạn làm được điều ấy là khi nào.</p>',
    '<p>Hai mươi người giơ tay cùng một tích tắc thì đẹp như một người khổng lồ.' + C('demtam', 'Xem') + ' Lệch nhau một phần tư giây thì đẹp như chợ sáng. Chợ cũng đẹp, nhưng ban giám khảo không chấm thế.</p>'
  ] },
  blocks: {
    lagi: { title: 'Môn này gồm những gì', t: [
      '<ul><li><b>Nâng người</b> (stunt).' + C('nangdui', 'Xem') + '</li><li><b>Tung người</b>.' + C('tungnguoi', 'Xem') + '</li><li><b>Nhào lộn, nhảy</b>.</li><li><b>Hô và động tác tay</b>.' + C('demtam', 'Xem') + '</li></ul>',
      '<p>Một bài thi dài chừng <b>hai phút rưỡi</b>, chạy một mạch. Đội từ 5 tới 36 người, nam nữ đều được.</p>',
      '<p>Có hai nhánh: <b>cổ vũ</b> có nâng, tung; và <b>cổ vũ biểu diễn</b> chỉ nhảy múa với bông tua, hip hop, jazz. Ai sợ độ cao thì nhánh sau vẫn đủ mệt.</p>'
    ] },
    vaitro: { title: 'Bốn vai trong một nhóm', t: [
      '<ul><li><b>Hai người đế</b> (base): đứng hai bên, đỡ chân.</li><li><b>Người sau</b> (back spot): đứng sau, đỡ cổ chân và lưng.</li><li><b>Người bay</b> (flyer): đứng trên.</li></ul>',
      '<p>Người đứng sau là người <b>đếm nhịp</b> và là người cuối cùng giữ cái đầu của bạn.' + C('nangvai', 'Xem') + ' Hãy chọn người cẩn thận nhất đội vào vai này, đừng chọn người rảnh nhất.</p>',
      '<p>Người bay không phải cứ nhẹ nhất. Giữ thân cứng, không cựa, quan trọng hơn vài cân. <b>Đừng bao giờ bảo ai giảm cân để được bay</b>. Trong môn này, rối loạn ăn uống là chuyện có thật, và nó bắt đầu từ một câu nói đùa như thế.</p>'
    ] },
    bacthang: { title: 'Lên từng bậc', t: [
      '<ol><li>Giữ thăng bằng, plank, đứng tấn.</li><li><b>Đứng trên đùi</b>.' + C('nangdui', 'Xem') + '</li><li><b>Ngang vai</b>.' + C('nangvai', 'Xem') + '</li><li>Duỗi hết tay, rồi mới tới tung.</li></ol>',
      '<p>Mỗi bậc làm được <b>mười lần liền không rơi</b> rồi mới sang bậc sau. Học cách xuống trước khi học cách lên.' + C('batdo', 'Xem') + '</p>',
      '<p>Người đế nâng bằng <b>chân</b>, không bằng lưng: khuỵu gối, lưng thẳng, rồi đứng lên. Người bay dậm nhẹ và khóa gối. Tất cả cùng theo một tiếng đếm. Nâng lệch nhau nửa nhịp thì người bay thành cái bập bênh.</p>'
    ] },
    dem: { title: 'Đếm tám', t: [
      '<p>Mọi thứ chạy theo tám nhịp: năm, sáu, bảy, tám, rồi vào.' + C('demtam', 'Xem') + '</p>',
      '<p>Tay phải <b>dừng gọn</b>, không vẩy. Chữ V cao, chữ V thấp, chữ T: nắm tay chặt, cổ tay thẳng, vai hạ.</p>',
      '<p>Tập trước gương thì ai cũng đều. Tập <b>quay lưng lại gương</b> mới biết. Hô bằng bụng, thấp giọng, từng chữ một. Hô bằng cổ họng thì hết hiệp một là mất tiếng, và hôm sau bạn sẽ gọi trà đá bằng tay.</p>'
    ] },
    ngaru: { title: 'Rơi, và ai đỡ', t: [
      '<p>Rơi là chuyện sẽ xảy ra. Luật của nhóm: <b>không ai bỏ chạy</b>. Tất cả đưa tay lên, đỡ đầu và lưng trước.' + C('batdo', 'Xem') + '</p>',
      '<p>Người bay: khép người, tay sát thân. <b>Đừng chống tay xuống</b>, đừng vung tay.</p>',
      '<p>Ở Mỹ, 96 phần trăm ca chấn động não trong môn này liên quan tới nâng, tung. Va đầu thì nghỉ ngay hôm ấy, đi khám, và chỉ tập lại khi bác sĩ cho phép. Không có buổi biểu diễn nào của trường quan trọng tới mức phải tập nốt.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<p>Tìm câu lạc bộ có <b>huấn luyện viên</b> và <b>thảm</b>. Ở Hà Nội, TP.HCM nhiều trường đại học, trung học có đội.</p>',
      '<p>Chưa có thầy và thảm: chỉ tập hô, động tác tay, nhảy, sức mạnh. <b>Tuyệt đối không nâng trên sân xi măng</b>, kể cả “thử một cái quay clip”.</p>',
      '<p>Lịch tuần: hai buổi sức mạnh (squat, chống đẩy, plank, kiễng chân), hai buổi kỹ thuật, một buổi ghép. Chi phí chủ yếu là giày đế mềm nhẹ và áo đội. Bông tua tự làm bằng dây ni lông cũng được, và nhà bạn sẽ có sợi ni lông tới Tết.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đế, bay, sau</b>: base, flyer, back spot.' + C('nangvai', 'Xem') + '</li><li><b>Bông tua</b>: pom.</li><li><b>Đếm tám</b>: một câu tám nhịp.</li></ul>',
      '<ul><li><b>Prep</b>: người bay đứng ngang vai người đế.</li><li><b>Cradle</b>: thả xuống nằm gọn trong tay.' + C('batdo', 'Xem') + '</li><li><b>Tumbling</b>: nhào lộn.</li></ul>',
      '<ul><li><b>Extension</b>: người đế duỗi hết tay.</li><li><b>Basket toss</b>: tung người.' + C('tungnguoi', 'Xem') + '</li><li><b>Pyramid</b>: nhiều nhóm nâng nối vào nhau.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi nghĩ sẽ được cầm bông tua. Tuần đầu tôi được plank.', order: ['lagi', 'dem', 'batdau', 'vaitro', 'bacthang', 'ngaru', 'thuatngu'],
      notes: { dem: 'Tôi giơ nhầm tay phải. Mọi người giơ nhầm theo. Đó là ngày tôi hiểu sức mạnh.', vaitro: 'Xin làm người sau. Học được nhiều nhất.' } },
    { id: 'cha-me', name: 'Cha mẹ', icon: '👩‍👧', intro: 'Con bảo là “nhảy thôi mẹ”. Tôi tới xem. Con đang ở trên cao hai mét.', order: ['ngaru', 'batdau', 'bacthang', 'vaitro', 'lagi', 'dem', 'thuatngu'],
      notes: { batdau: 'Hỏi ba câu: có thảm không, thầy học ở đâu, rơi thì làm gì.', vaitro: 'Nghe ai bảo con giảm cân thì tới gặp thầy ngay hôm ấy.' } },
    { id: 'nguoi-de', name: 'Người đế', icon: '💪', intro: 'Không ai chụp ảnh tôi. Tôi ở dưới mọi tấm ảnh.', order: ['vaitro', 'bacthang', 'ngaru', 'dem', 'lagi', 'batdau', 'thuatngu'],
      notes: { bacthang: 'Lưng thẳng. Lưng thẳng. Lưng thẳng.', ngaru: 'Bạn ấy chạm đất thì là lỗi của tôi. Tôi sống với luật ấy, thấy cũng hay.' } },
    { id: 'nguoi-bay', name: 'Người bay', icon: '🕊️', intro: 'Bí quyết là siết mông và cười. Thật.', order: ['ngaru', 'bacthang', 'vaitro', 'dem', 'lagi', 'batdau', 'thuatngu'],
      notes: { ngaru: 'Khó nhất là không vung tay khi sợ.', bacthang: 'Khóa gối. Nhìn xa. Đừng nhìn xuống đếm bạn.' } },
    { id: 'khan-gia', name: 'Cổ động viên', icon: '📣', intro: 'Tôi hô suốt ba mươi năm trên khán đài. Nay mới biết là mình tập sai cổ họng.', order: ['dem', 'lagi', 'vaitro', 'bacthang', 'ngaru', 'batdau', 'thuatngu'],
      notes: { dem: 'Hô ngắn thôi. Bốn chữ. Rồi nghỉ bốn nhịp.', lagi: 'Hóa ra họ cũng có trận của họ.' } }
  ],
  close: { title: 'Lời kết: qua hàng rào', verb: 'hô', t: [
    '<p>Một người nhảy xuống sân, quay lưng lại trận đấu, nhìn lên khán đài và giơ tay.' + C('campbell', '▸ Hô') + '</p>',
    '<p>Anh không ghi bàn nào hôm ấy. Người ta vẫn nhớ tên anh, sau hơn một trăm hai mươi năm.</p>',
    '<p>Lần tới bạn thấy một người đang cố mà sắp nản, trên sân, trong lớp, ở nhà: bạn không cần biết nhào lộn. Hô lên một câu là đủ.</p>'
  ], challenge: [
    '<p>Bấm “Đếm tám”, giơ tay theo năm người trên hình. Quay phim lại, xem có dừng gọn không.</p>',
    '<p>Hô một câu bốn chữ bằng bụng, mười lần, không khản tiếng.</p>',
    '<p>Cuối tuần này, tới cổ vũ một trận không ai xem: giải lớp, giải phường. Xem họ chơi khác đi thế nào.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không nâng, không tung khi thiếu huấn luyện viên, thiếu thảm, thiếu người đứng sau.</li><li>Va đầu, đau cổ: dừng, giữ yên cổ, gọi 115 nếu tê tay chân, nôn, lơ mơ.</li><li>Tháo khuyên tai, vòng tay, cắt móng tay, buộc tóc.</li><li>Không ai bị ép bay, và không ai bị ép giảm cân.</li><li>Đang mệt hoặc đang giận nhau: hôm nay chỉ tập tay.</li></ul>',
  next: [
    ['Aerobic', 'Cùng nhịp, chân ở mặt đất.'],
    ['Thể dục dụng cụ', 'Nơi học nhào lộn bài bản.'],
    ['Breaking', 'Cũng nhảy, cũng đấu, một mình.']
  ]
};
window.GUIDE.deep = {
  bacthang: [
    ['Phép tính: tung lên bao lâu', '<div class="calc">bàn chân rời tay, lên thêm 1,1 m rồi về chỗ cũ<br>thời gian = 2 × √(2 × 1,1 ÷ 9,81) ≈ 0,95 giây<br>tốc độ lúc về tới tay ≈ 4,6 m/giây</div><p>Người 45 kg được đỡ êm trong nửa mét thì lực trung bình trên các cánh tay chừng 140 kg. Chia cho ba, bốn người, và phải khuỵu gối cùng lúc.</p>']
  ],
  ngaru: [
    ['Bảng: khi nào được lên bậc', '<table class="mini"><tr><td>Đứng trên đùi</td><td>10 lần liền, có người sau</td></tr><tr><td>Ngang vai</td><td>10 lần, xuống êm cả 10</td></tr><tr><td>Duỗi hết tay</td><td>khi thầy cho phép, có thảm dày</td></tr><tr><td>Tung</td><td>chỉ với huấn luyện viên có chứng nhận</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất ở <b>Mỹ</b>. Phần Lan, Mexico, Nhật Bản, Thái Lan cũng mạnh.</p>',
    '<p>Giải thế giới tháng 4/2026 ở Florida có hơn 5.000 vận động viên từ 50 nước. Ủy ban Olympic Quốc tế công nhận liên đoàn của môn này, nhưng Olympic chưa có nội dung nào.</p>',
    '<p>SEA Games 34 ở Malaysia xếp cổ vũ vào môn <b>trình diễn</b>. Ở TP.HCM từng có giải Infinity Cheer cuối năm 2020 với 11 đội từ Hà Nội và TP.HCM. Xem thì nhìn <b>người đứng sau</b>, ai cũng quên họ.</p>'
  ],
  events: [
    ['Giải vô địch thế giới ICU', '21–23/4/2027', 'Orlando, Mỹ', 'kênh của Liên đoàn Cổ vũ quốc tế'],
    ['SEA Games 34, trình diễn', '18–29/9/2027', 'Malaysia', 'nền tảng của ban tổ chức'],
    ['Giải vô địch châu Á ICU', '16–18/10/2027', 'Osaka, Nhật Bản', 'kênh của Liên đoàn Cổ vũ quốc tế']
  ]
};
})();
