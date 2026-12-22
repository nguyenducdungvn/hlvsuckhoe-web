/* Nội dung bài "Muay Thái cho người mới" – khung ở js/guide.js, minh họa ở stage-muay-thai.js
   Viết 22/12/2026. Luật theo IFMA Rules and Regulations V2.01; Huỳnh Hà Hữu Hiếu theo VOV và VietnamPlus; lịch sử theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'muay-thai-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cô gái tên Ớt Tiểu', t: [
    '<p>Kuala Lumpur, tháng 6/2026. Chung kết giải Muay vô địch thế giới, hạng dưới 45 kg nữ. Cô gái nặng chưa bằng một bao xi măng bước vào, và <b>dồn đối thủ từ tiếng chuông đầu</b>.' + C('kualalumpur', 'Xem') + '</p><p>Huỳnh Hà Hữu Hiếu thắng knock-out. Lần thứ ba liên tiếp vô địch thế giới. Người hâm mộ gọi cô là Ớt Tiểu.</p>',
    '<p>Năm trước đó, chung kết ở Thổ Nhĩ Kỳ, cô hạ võ sĩ chủ nhà ngay hiệp một. Nhỏ người thường thắng bằng điểm. Cô này thì không.</p>',
    '<p>Người Thái gọi môn này là nghệ thuật của <b>tám chi</b>. Quyền Anh cho bạn hai nắm tay; ở đây có thêm hai chỏ, hai gối, hai ống chân. Và một thứ không tính trong tám: vòng ôm, nơi trận đấu thường được quyết định mà khán giả mới xem tưởng là đang nghỉ.' + C('om', 'Vòng ôm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ba lạy trước khi đánh', t: [
    '<p>Trước trận, hai võ sĩ quỳ xuống, chắp tay, <b>lạy ba lạy</b>. Rồi múa một bài chậm rãi, theo tiếng kèn tiếng trống.' + C('wai', 'Wai kru') + '</p>',
    '<p>Mỗi võ đường có điệu múa riêng, người sành nhìn là biết học trò ai. Nhạc chưa dừng: khi đánh, nhạc sẽ nhanh dần theo hiệp. Ban nhạc ngồi cạnh đài, nhìn trận mà thổi.</p>',
    '<p>Tôi thích khoảnh khắc người thầy gỡ vòng <i>mongkon</i> trên đầu học trò. Vài giây thôi. Sau đó cậu ta chỉ còn một mình, và sẽ dùng chỏ. Dịu dàng tới thế rồi dữ dội tới thế, trong cùng một phút.' + C('cho', 'Cú chỏ') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ul><li>Nghiệp dư quốc tế: <b>3 hiệp × 3 phút</b>, có mũ, giáp ống chân, giáp chỏ. Chuyên nghiệp ở Thái Lan thường 5 hiệp.</li><li>Đánh được cả người trừ <b>hạ bộ</b>.</li><li>Cấm húc đầu, cắn, đánh người đã ngã.</li></ul>',
      '<p>Đòn chỉ tính khi <b>trúng và có lực</b>. Đánh trúng găng, cẳng tay, ống chân của người đỡ thì bỏ.' + C('dodon', 'Đỡ bằng ống chân') + '</p>',
      '<p>Quật ngã mà không kèm đòn đánh thì không có điểm. Ba lần nhắc cùng một lỗi thành một cảnh cáo, ba cảnh cáo thì bị loại. Lứa 12 – 13 tuổi không được dùng chỏ và gối vào đầu, 10 – 11 tuổi không được đánh đầu.</p>'
    ] },
    vukhi: { title: 'Bốn vũ khí, bốn tầm', t: [
      '<ul><li><b>Đá</b>, xa nhất, bằng ống chân.' + C('da', 'Xem') + '</li><li><b>Đấm</b>.' + C('dam', 'Xem') + '</li><li><b>Gối</b>.' + C('goi', 'Xem') + '</li><li><b>Chỏ</b>, gần nhất.' + C('cho', 'Xem') + '</li></ul>',
      '<p>Cả trận là chuyện giành <b>khoảng cách</b>. Người cao đứng xa mà đá. Người thấp phải lọt qua tầm đá, tầm đấm, để vào tầm gối và chỏ.</p>',
      '<p>Cú đá Muay Thái khác taekwondo: hông xoay hết, chân gần như thẳng, trúng bằng xương ống. Không rút về mà để nó văng qua. Chậm hơn, nhưng đỡ bằng tay thì tay tê cả hiệp.' + C('dodon', 'Nên phải đỡ bằng chân') + '</p>'
    ] },
    vongom: { title: 'Vòng ôm không phải lúc nghỉ', t: [
      '<p>Hai người ôm cổ nhau. Quyền Anh sẽ tách ra. Muay Thái để đánh tiếp, bằng gối.' + C('om', 'Xem') + '</p>',
      '<p>Nhìn <b>tay ai ở trong</b>. Người luồn được hai tay vào trong, khóa sau gáy đối thủ, là người điều khiển. Người kia phải luồn lại, hoặc xoay ra. Giằng nhau mười giây là thở dốc.' + C('goi', 'Gối từ vòng ôm') + '</p>',
      '<p>Kéo cổ xuống không chỉ để đau. Đầu cúi thì lưng cong, lưng cong thì mất thăng bằng, và gối đi lên đúng lúc mặt đi xuống. Không đánh gì thì trọng tài hô “yaek”, tách ra.</p>'
    ] },
    chamdiem: { title: 'Chấm điểm: đếm đòn sạch', t: [
      '<p>Mỗi hiệp, người hơn được 10, người kém được 9 hoặc ít hơn. Kém nhiều thì 8, 7.' + C('hon5', 'Hơn 5 đòn') + '</p>',
      '<p>Theo bản luật IFMA chúng tôi đọc: hơn 1 – 7 đòn là 10 – 9; hơn 8 – 14 là 10 – 8; hơn 15 – 21 là 10 – 7.' + C('hon10', 'Hơn 10') + C('hon17', 'Hơn 17') + '</p>',
      '<p>Ở các sân Bangkok cách chấm truyền thống khác: đá vào thân và gối quý hơn đấm, hiệp ba bốn nặng hơn hiệp đầu, và người bị trúng mà mặt không đổi được khen. Vì vậy cùng một trận, hai nơi có thể cho hai người thắng.</p>'
    ] },
    waikru: { title: 'Wai kru, mongkon, và cái tên Nai Khanom Tom', t: [
      '<p><b>Wai kru</b> là lạy thầy. Mongkon là vòng đội đầu, prajioud là băng vải trên bắp tay.' + C('wai', 'Xem ba lạy') + '</p>',
      '<p>Chuyện kể: năm 1767 kinh đô Ayutthaya thất thủ, một tù binh tên Nai Khanom Tom đánh thắng liền mười võ sĩ Miến Điện và được thả. Ngày 17/3 hằng năm Thái Lan kỷ niệm Ngày Muay Thái.</p>',
      '<p>Nhiều nhà nghiên cứu cho rằng chuyện ấy phần lớn là huyền thoại, được kể lại mạnh hơn vào thế kỷ hai mươi. Găng tay và hiệp có giờ cũng mới có từ thời vua Rama VII, sau khi có người chết trên đài vì quấn dây thừng. Môn võ “nghìn năm” này trẻ hơn ta tưởng.</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Mua găng 10 – 12 oz, băng quấn tay, bảo vệ răng. Buổi đầu là nhảy dây, đứng tấn, đấm đá vào đích thầy cầm. Không ai bắt bạn đấu.</p>',
      '<ul><li>Tuần 2 buổi là đủ cho tháng đầu.</li><li>Đá bao bằng ống chân sẽ rát. Đó là chuyện thường, vài tuần thì quen. Đừng lăn chai cho “chai chân”.</li><li>Đau nhói ở một điểm trên xương là chuyện khác: nghỉ, đi khám.</li></ul>',
      '<p>Một giờ tập đốt năng lượng rất nhiều, nên nhiều người đến để giảm cân. Được. Nhưng tập đấu có đánh vào đầu là quyết định riêng, phải nghĩ kỹ: não không mọc lại cơ như bắp tay. Bạn có thể tập cả đời mà không cần đấu.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Teep</b>: đạp trước, giữ khoảng cách.</li><li><b>Tae</b>: đá. <b>Mat</b>: đấm. <b>Khao</b>: gối. <b>Sok</b>: chỏ.</li><li><b>Kru</b>: thầy.</li></ul>',
      '<ul><li><b>Clinch</b>: vòng ôm.' + C('om', 'Xem') + '</li><li><b>Check</b>: co ống chân đỡ đá.' + C('dodon', 'Xem') + '</li><li><b>Pad</b>: đích cầm tay.</li></ul>',
      '<ul><li><b>Yaek</b>: tách ra.</li><li><b>Femur</b> (feemeu): lối đánh khéo, tránh né. <b>Khao</b> cũng chỉ lối đánh dồn ép bằng gối.</li><li><b>Mae mai</b>: các thế mẫu cổ, nay thi biểu diễn theo cặp.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💼', intro: 'Tan làm, tôi đá cái bao một giờ. Về nhà ngủ như trẻ con.', order: ['batdau', 'vukhi', 'waikru', 'vongom', 'luat', 'chamdiem', 'thuatngu'],
      notes: { batdau: 'Nói với thầy ngay từ đầu là bạn không muốn đấu. Thầy tử tế sẽ gật.', vukhi: 'Tôi thích teep nhất. Đạp một cái, người ta phải đứng xa ra.' } },
    { id: 'vo-si', name: 'Võ sĩ', icon: '🥊', intro: 'Tám vũ khí thì phải lo đỡ tám hướng.', order: ['vongom', 'vukhi', 'chamdiem', 'luat', 'waikru', 'batdau', 'thuatngu'],
      notes: { vongom: 'Giữ được cổ là tôi nghỉ, còn người ta thì không.', chamdiem: 'Đấm nhiều mà yếu thì trọng tài không đếm. Tôi học điều đó sau một trận thua.' } },
    { id: 'quyen-anh', name: 'Người từ quyền Anh sang', icon: '🔁', intro: 'Tôi cúi né như thói quen, và ăn ngay một gối.', order: ['vukhi', 'vongom', 'luat', 'chamdiem', 'batdau', 'waikru', 'thuatngu'],
      notes: { vukhi: 'Đứng thẳng hơn, chân trước nhẹ hơn. Dồn sức vào chân trước là bị đá gãy nhịp.', vongom: 'Bỏ ngay ý nghĩ “ôm là nghỉ”.' } },
    { id: 'phu-nu', name: 'Phụ nữ mới tập', icon: '🌶️', intro: 'Tôi sợ bầm chân. Rồi tôi thấy mình đứng thẳng hơn.', order: ['batdau', 'waikru', 'vukhi', 'luat', 'vongom', 'chamdiem', 'thuatngu'],
      notes: { batdau: 'Dự thử một buổi, để ý cách thầy và bạn tập cầm đích cho mình.', waikru: 'Ở nhiều phòng, nữ được múa wai kru như nam. Ngày xưa thì không.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Tôi xem hai người ôm nhau và tưởng họ mệt.', order: ['luat', 'vongom', 'chamdiem', 'vukhi', 'waikru', 'batdau', 'thuatngu'],
      notes: { vongom: 'Nhìn đầu ai cúi thấp hơn. Người đó đang thua đoạn này.', luat: 'Nghe nhạc: nhạc nhanh lên là trận sắp nóng.' } }
  ],
  close: { title: 'Lời kết: trở lại Kuala Lumpur', verb: 'xem', t: [
    '<p>Bốn mươi lăm ký. Ba lần vô địch thế giới. Hạng cân sinh ra để người nhỏ cũng có chỗ đứng, và Hữu Hiếu đứng ở đó như người khổng lồ.' + C('kualalumpur', '▸ Xem lại') + '</p>',
    '<p>Giờ bạn đã biết nhìn tay ai ở trong, đầu ai cúi thấp. Xem lại vòng ôm, đoán ai sắp ăn gối.' + C('om', '▸ Vòng ôm') + '</p>',
    '<p>Muay Thái là môn dữ mà bắt đầu bằng cái lạy. Tôi nghĩ hai chuyện đó dính vào nhau: phải nhớ mình từ đâu ra thì mới dám dùng hết tám vũ khí mà không biến thành người khác.' + C('wai', '▸ Ba lạy') + '</p>'
  ], challenge: [
    '<p>Đứng một chân, co gối kia lên ngang hông, giữ 20 giây. Đó là thế đỡ đá. Mỗi bên ba lần.</p>',
    '<p>Xem một hiệp, chỉ đếm đòn trúng sạch của một bên. Rồi đổi bên. So với điểm trọng tài.</p>',
    '<p>Xem hai trận: một ở giải nghiệp dư quốc tế, một ở Bangkok. Bao nhiêu phần trăm thời gian là vòng ôm?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đấu tập phải có găng 14 – 16 oz, mũ, ống chân, bảo vệ răng, và thỏa thuận mức lực trước.</li><li>Trúng đầu mà choáng, buồn nôn, quên: ngừng, đi khám, nghỉ đấu tới khi bác sĩ cho phép.</li><li>Ép cân bằng cách nhịn nước rất nguy hiểm, nhất là với tuổi teen.</li></ul>',
  next: [
    ['Quyền Anh: đếm đòn trúng', 'Khi chỉ còn hai vũ khí.'],
    ['Quấn băng tay cho đúng', 'Ba phút giữ được cổ tay ba năm.'],
    ['Đấu tập mà không hại não', 'Những phòng tập đã đổi cách.']
  ]
};
window.GUIDE.deep = {
  chamdiem: [
    ['Tự tính: ba hiệp cộng lại', '<div class="calc">Hiệp 1: đỏ hơn 5 đòn → 10 – 9<br>Hiệp 2: xanh hơn 3 đòn → 9 – 10<br>Hiệp 3: đỏ hơn 9 đòn → 10 – 8<br>Tổng: 29 – 27.</div><p>Một hiệp thắng đậm gỡ được hai hiệp thua sít sao. Vì vậy hiệp cuối không ai buông.</p>']
  ],
  waikru: [
    ['Để ý: Muay Thái và Olympic', '<p>Ủy ban Olympic Quốc tế công nhận liên đoàn IFMA đầy đủ từ tháng 7/2021. Được công nhận không có nghĩa là có trong chương trình: Los Angeles 2028 không có môn này. World Games thì có từ 2017.</p>']
  ],
  vukhi: [
    ['Tranh luận: chỏ có nên cho phép?', '<p class="debate"><b>Phía cho phép:</b> bỏ chỏ thì không còn là Muay Thái, người đánh gần mất nghề. <b>Phía cấm ở phong trào:</b> chỏ rạch da, nhiều trận dừng vì máu chứ không vì hơn kém. Nhiều giải chọn đường giữa: mang giáp chỏ, hoặc chỉ cho từ một lứa tuổi.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê nhà là <b>Thái Lan</b>, nơi trẻ con ở quê đã lên đài hội làng. Ở <b>Việt Nam</b>, phòng tập mọc rất nhanh ở thành phố, và đội tuyển thuộc nhóm mạnh của thế giới nghiệp dư.</p>',
    '<p>Ở Bangkok, hai sân nổi tiếng là Lumpinee và Rajadamnern, tối nào trong tuần cũng có thể có trận. Đi du lịch thì hỏi vé hạng ba: ngồi xa nhưng không khí ở đó.</p>',
    '<p>Hàng xóm có những môn anh em: Kun Khmer của Campuchia, Lethwei của Myanmar, Muay Lào. Tên gọi là chuyện nhạy cảm, SEA Games 2023 từng vướng vì chủ nhà đổi tên môn. Xem kỹ thuật thì giống nhau tới tám phần.</p>'
  ],
  events: [
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch thế giới IFMA', 'năm 2027, chưa thấy công bố ngày', 'xem lịch của IFMA', 'kênh trực tuyến của IFMA'],
    ['Đại hội thể thao quân sự thế giới', '25/6–4/7/2027, lần đầu có Muay', 'Charlotte, Mỹ', 'kênh của ban tổ chức'],
    ['Rajadamnern, Lumpinee', 'nhiều tối mỗi tuần', 'Bangkok, Thái Lan', 'đến xem trực tiếp'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do']
  ]
};
})();
