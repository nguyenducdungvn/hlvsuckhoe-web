/* Nội dung bài "Võ cổ truyền Việt Nam cho người mới" – khung ở js/guide.js, minh họa ở stage-vo-co-truyen.js
   Viết 22/12/2026. Liên hoan 2026 theo Nhân Dân, Tiền Phong; roi họ Hồ theo Báo Văn Hóa; lịch sử, môn phái theo Việt Nam News. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vo-co-truyen-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hàng trăm con gà chọi cùng xòe cánh', t: [
    '<p>Quy Nhơn, 3/8/2026. Trên quảng trường bên biển, hàng trăm võ sinh cùng co một chân, cùng xòe hai tay. Bài <b>Hùng kê quyền</b>: quyền con gà trống.' + C('hungke', 'Xem bài quyền') + '</p>',
    '<p>Đó là Liên hoan quốc tế <b>Võ cổ truyền Việt Nam</b> lần thứ chín. Mười sáu đoàn từ chín nước, bốn mươi ba đoàn trong nước. Nhiều người trong số ấy không nói tiếng Việt, nhưng thuộc tên từng thế võ.</p>',
    '<p>Rồi có những người về lại làng. Ở Thuận Truyền, võ sư Hồ Sừng, sinh năm 1938, mở võ đường từ năm 1976, giữa những năm còn rất khó khăn. Nhà ông truyền nhau <b>một cây roi</b> qua nhiều đời.' + C('roi', 'Đi roi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: lời thiệu và cây gậy', t: [
    '<p>Mỗi bài quyền có một <b>bài thơ</b> đi kèm, gọi là lời thiệu. Đọc một câu, đi một thế. Người xưa không có video, nên họ giấu động tác vào trong vần.</p>',
    '<p>Cây roi quay, và bạn nghe nó <b>rít</b>. Người múa biến mất phía sau tiếng gió.' + C('roi', 'Nghe') + '</p>',
    '<p>“Trai An Thái, gái An Vinh.” Ở đất này, con gái đi quyền là chuyện thường. Nữ tướng Bùi Thị Xuân là người vùng này. Vẻ đẹp của môn võ không nằm ở chỗ nó mạnh. Nằm ở chỗ nó <b>thuộc về cả làng</b>.</p>'
  ] },
  blocks: {
    lagi: { title: 'Võ cổ truyền là gì', t: [
      '<p>Không phải một môn. Là tên chung cho <b>rất nhiều môn phái</b> người Việt gìn giữ: Bình Định, Nam Bộ, miền Bắc. Mỗi nhà một cách đi, một lời thiệu.</p>',
      '<p>Chỗ khác với Vovinam: Vovinam do một người sáng lập năm 1938, có hệ thống thống nhất. Võ cổ truyền thì mỗi làng một nhà, liên đoàn chỉ chọn ra một số bài chung để thi.</p>',
      '<p>Vùng Bình Định, nay thuộc tỉnh Gia Lai, được xem là cái nôi. Võ phát triển mạnh thời Tây Sơn, cuối thế kỷ 18. Võ Bình Định là di sản văn hóa phi vật thể quốc gia từ 2012, và đang được đề nghị lên UNESCO. Chưa được ghi danh, dù nhiều nơi viết như đã rồi.</p>'
    ] },
    quyen: { title: 'Bài quyền', t: [
      '<p>Bắt đầu và kết thúc bằng <b>bái tổ</b>: chào thầy, chào người đi trước.' + C('baito', 'Xem') + '</p>',
      '<p>Rồi tới các thế: tấn thấp, đấm, gạt, co chân như gà, xoay. Học từng câu thiệu, đừng học cả bài một lúc.' + C('hungke', 'Con gà') + '</p>',
      '<p>Đi quyền không phải múa. Mỗi thế trả lời một tình huống: ai đó nắm tay, đấm cao, đá thấp. Thầy giỏi dạy xong một câu thì gọi một người vào <b>phân thế</b>, tức là làm thật chậm với người thật. Không có phần đó, bài quyền chỉ còn là thể dục.' + C('phanthe', 'Phân thế') + '</p>'
    ] },
    caygay: { title: 'Cây roi', t: [
      '<p>Người Bình Định gọi cây gậy dài là <b>roi</b>. Làm bằng gỗ dẻo hoặc tre đặc. Ngày xưa nhà nào cũng có: đòn gánh, sào chống ghe.</p>',
      '<ul><li><b>Bạt, chận</b>: đẩy vũ khí đối phương ra.' + C('bat', 'Xem') + '</li><li><b>Đâm</b>: đường ngắn nhất.' + C('dam', 'Xem') + '</li></ul>',
      '<p>Roi nhà họ Hồ có tiếng vì <b>vừa thủ vừa công</b>: cây gậy gạt đòn người ta, và cùng một đường ấy đi luôn vào người. Hồ Ngạnh, mất năm 1976, được xem là tay roi giỏi nhất vùng. Một trong những người thầy đầu tiên của ông là <b>mẹ ông</b>, bà Lê Thị Quỳnh Hà.</p>'
    ] },
    nguyenly: { title: 'Nhỏ thắng lớn', t: [
      '<p>Người Việt nhỏ con. Võ Việt không đứng lại đo sức. Nó <b>tránh sang bên, vào gần, đánh ngắn</b>.' + C('phanthe', 'Xem') + '</p>',
      '<p>Quyền An Vinh giả định đối thủ cao hơn mình, nên nhanh và thấp. Quyền An Thái có lực hơn. Võ chùa Long Phước nói: nhanh trước, rồi mới mạnh, rồi mới chính xác.</p>',
      '<p>Người ta hay kể sự tích: Hùng kê quyền do Nguyễn Lữ, người em út nhà Tây Sơn, nghĩ ra khi xem gà chọi. Con gà nhỏ luồn dưới cổ con gà lớn. Chuyện đẹp và được kể nhiều, nhưng là <b>truyền thuyết</b>, không phải tư liệu. Tôi vẫn thích nó.</p>'
    ] },
    thi: { title: 'Thi đấu', t: [
      '<ul><li><b>Hội thi quyền</b>: đi bài, giám khảo chấm.</li><li><b>Đối kháng</b>: đấu trên đài, có giáp, theo hạng cân.</li></ul>',
      '<p>Chấm quyền nhìn: thuộc bài, tấn vững, lực rõ, và <b>thần</b>, tức là mắt nhìn vào đâu. Quên một thế là mất nhiều điểm.</p>',
      '<p>Ở vùng Bình Định, tối cuối tuần và dịp hội có <b>võ đài</b> ngoài trời, cả nhà mang ghế đi xem. Trống chầu đánh nhịp. Chỗ hay để xem mà không cần hiểu gì trước.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Hỏi nhà văn hóa quận, trường học, chùa. Lớp võ cổ truyền có ở gần như mọi tỉnh.</li><li>Học phí thường nhẹ. Áo đen, đai vải.</li><li>Trẻ sáu, bảy tuổi học được. Người sáu mươi cũng học được.</li></ul>',
      '<p>Tuần đầu chỉ tập <b>tấn</b>. Chán. Đùi run. Cứ tập. Bài quyền đẹp hay xấu nằm ở đó.</p>',
      '<p>Đi Quy Nhơn thì ghé Bảo tàng Quang Trung xem trống trận, rồi hỏi đường vào một võ đường ở Tây Sơn. Báo năm 2021 đếm được 177 võ đường trong vùng. Gọi trước, đừng tới như đi xem xiếc.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bái tổ</b>: lời chào mở bài.' + C('baito', 'Xem') + '</li><li><b>Thiệu</b>: bài thơ của bài quyền.</li><li><b>Roi</b>: gậy dài.</li></ul>',
      '<ul><li><b>Trung bình tấn</b>: thế đứng như ngồi ghế.</li><li><b>Đinh tấn</b>: chân trước gập, chân sau thẳng.</li><li><b>Kê tấn</b>: đứng một chân như gà.' + C('hungke', 'Xem') + '</li></ul>',
      '<ul><li><b>Phân thế</b>: giải nghĩa thế võ bằng hai người.' + C('phanthe', 'Xem') + '</li><li><b>Thập bát ban</b>: mười tám món binh khí.</li><li><b>Chưởng môn</b>: người đứng đầu môn phái.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi học võ. Về nhà nó chắp tay chào bà.', order: ['batdau', 'quyen', 'lagi', 'thi', 'nguyenly', 'caygay', 'thuatngu'],
      notes: { batdau: 'Tuần đầu con đòi nghỉ vì chỉ đứng tấn. Tháng sau nó đứng giỏi hơn tôi.', quyen: 'Bái tổ xong mới được động tay. Tôi mua cả khóa vì câu đó.' } },
    { id: 'nguoi-xa', name: 'Người Việt xa quê', icon: '✈️', intro: 'Ở đây tôi học bài thiệu bằng tiếng Việt, với một ông thầy người Pháp.', order: ['lagi', 'quyen', 'nguyenly', 'caygay', 'batdau', 'thi', 'thuatngu'],
      notes: { lagi: 'Hỏi thầy của thầy là ai. Người đàng hoàng luôn trả lời được.', quyen: 'Con tôi quên tiếng Việt, nhưng thuộc mười câu thiệu.' } },
    { id: 'co-chu', name: 'Cô chú sáu mươi', icon: '🌅', intro: 'Năm giờ sáng, công viên, cây gậy cũ của ba tôi.', order: ['caygay', 'quyen', 'batdau', 'nguyenly', 'lagi', 'thi', 'thuatngu'],
      notes: { caygay: 'Quay chậm thôi. Vai mở ra, lưng thẳng lại.', batdau: 'Tập kê tấn thì vịn cây. Ngã ở tuổi này không vui.' } },
    { id: 'vo-si', name: 'Người tập võ khác', icon: '🥋', intro: 'Tôi tới để tìm đòn. Tôi về với một câu thơ.', order: ['nguyenly', 'quyen', 'caygay', 'thi', 'lagi', 'batdau', 'thuatngu'],
      notes: { nguyenly: 'Bước chéo rồi mới đánh. Môn nào cũng có, ở đây họ làm nó thành gốc.', thi: 'Lên đài đối kháng thì mọi môn giống nhau hơn mình tưởng.' } },
    { id: 'nha-su', name: 'Người yêu lịch sử', icon: '📜', intro: 'Tôi phân biệt được chuyện kể với tư liệu. Tôi giữ cả hai.', order: ['lagi', 'nguyenly', 'caygay', 'quyen', 'thi', 'batdau', 'thuatngu'],
      notes: { lagi: 'Câu “đã được UNESCO công nhận” là sai. Hồ sơ đang ở chặng đề nghị.', nguyenly: 'Truyền thuyết không cần đúng. Nhưng phải nói rõ nó là truyền thuyết.' } }
  ],
  close: { title: 'Lời kết: trở lại quảng trường', verb: 'giữ', t: [
    '<p>Hàng trăm người cùng đứng một chân. Gió biển. Không ai ngã.' + C('hungke', '▸ Co chân') + '</p>',
    '<p>Mỗi năm võ đường nhà họ Hồ có năm, sáu trăm người tới học. Họ học roi. Trước đó họ học cách ứng xử với người trong nhà.</p>',
    '<p>Cây roi không có gì đặc biệt. Một khúc tre. Thứ được truyền lại là <b>người ta đã cầm nó như thế nào</b>.' + C('baito', '▸ Chào') + '</p>'
  ], challenge: [
    '<p>Bấm “Bạt” rồi “Đâm”. Cây roi có quay về vị trí cũ giữa hai động tác không?</p>',
    '<p>Đứng tấn như ngồi ghế, lưng thẳng, ba mươi giây. Ngày mai bốn mươi. Một tháng xem được bao nhiêu.</p>',
    '<p>Hỏi ông bà, chú bác: ngày xưa trong nhà có ai biết võ không? Ghi lại một câu chuyện.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Tập roi ngoài trời, cách người khác ít nhất ba mét. Trẻ em dùng gậy ngắn, nhẹ.</li><li>Đứng tấn mà đau trước đầu gối thì nâng cao người lên. Gối không vượt xa mũi chân.</li><li>Đấu đối kháng phải có giáp, có trọng tài. Không “thử tài” ngoài đường.</li><li>Tránh lớp hứa dạy “khí công” chữa bệnh nặng thay thuốc.</li></ul>',
  next: [
    ['Vovinam', 'Người anh em trẻ hơn, có hệ thống thống nhất.'],
    ['Wushu', 'Cùng cây côn, chấm điểm theo chuẩn quốc tế.'],
    ['Hỏi chuyện ông bà', 'Tư liệu quý nhất không ở trên mạng.']
  ]
};
window.GUIDE.deep = {
  caygay: [
    ['Phép tính: vì sao đầu roi rít', '<div class="calc">roi dài 2 m, tay cầm cách đầu kia 0,5 m: phần vung dài 1,5 m<br>xoay hai vòng mỗi giây: đầu roi đi 2 × 2π × 1,5 ≈ 19 m/giây<br>tức 68 km/giờ, trong khi bàn tay chỉ đi chừng 3 m/giây</div><p>Tay đi chậm, đầu gậy đi nhanh gấp nhiều lần. Đó là cả lý do người ta dùng gậy. Chiều dài và số vòng là giả định cho người tập khá.</p>']
  ],
  lagi: [
    ['Đọc chậm: ba câu hay nói sai', '<p><b>“Có từ mấy ngàn năm.”</b> Các nhà nghiên cứu lần dấu võ Bình Định tới khoảng thế kỷ 15. Trước đó chắc chắn có võ, nhưng tư liệu thưa.</p><p><b>“Đã là di sản UNESCO.”</b> Chưa. Di sản quốc gia thì đúng, từ 2012.</p><p><b>“Đánh gục mọi môn võ khác.”</b> Người thắng là người tập, không phải tên môn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khắp Việt Nam, đậm nhất ở <b>Quy Nhơn, Tây Sơn, An Nhơn</b>, nay thuộc tỉnh Gia Lai. Ngoài nước: Pháp, Ý, Nga, Algeria, Mỹ.</p>',
    '<p>Liên hoan quốc tế có từ 2006, thường hai năm một lần, dịch theo tình hình. Đi xem <b>miễn phí</b> nhiều phần ngoài trời.</p>',
    '<p>Mùng 5 Tết có hội Đống Đa ở Tây Sơn: trống trận, võ, cờ. Nhìn những người già ngồi hàng đầu. Họ xem chân, không xem tay.</p>'
  ],
  events: [
    ['Lễ hội Đống Đa – Tây Sơn', 'mùng 4, mùng 5 Tết; năm 2027 là 9 – 10/2', 'Tây Sơn, Gia Lai', 'đến tận nơi, sáng sớm'],
    ['Giải các võ đường Bình Định', 'hằng năm; lịch 2027 chưa thấy công bố', 'Quy Nhơn', 'hỏi Liên đoàn Võ thuật cổ truyền địa phương'],
    ['Liên hoan quốc tế lần sau', 'lần thứ chín là 2 – 5/8/2026; lần sau chưa thấy công bố', 'dự kiến Quy Nhơn', 'xem lại đêm khai mạc 2026 trên VTV']
  ]
};
})();
