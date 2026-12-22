/* Nội dung bài "Bridge cho người mới" – khung ở js/guide.js, minh họa và ván chơi ở stage-bridge.js
   Viết 22/12/2026. ASIAD 2018 theo GMA, Olympics.com, Inquirer; luật, điểm theo Wikipedia; Việt Nam theo Tuổi Trẻ News 2016; lịch theo Liên đoàn Bridge thế giới. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bridge-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: vận động viên 85 tuổi', t: [
    '<p>Jakarta, tháng 8/2018. Đại hội Thể thao châu Á có hơn mười nghìn người dự. Người <b>lớn tuổi nhất</b> là một ông cụ Philippines, Kong Te Yang, 85 tuổi. Ông tới để đánh bài.</p>',
    '<p>Đồng đội trẻ hơn ông từ mười tới năm mươi tuổi. Hỏi sao còn chơi, ông nói môn này <i>“có quá nhiều điều chưa chắc, quá nhiều thứ để học”</i>.</p>',
    '<p>Cũng ở giải ấy, một người Indonesia 78 tuổi, chơi từ năm lên sáu, được huy chương đồng. Đọc mẩu tin thứ nhất, tôi thấy mình lười. Đọc mẩu thứ hai, tôi thấy mình còn sớm.' + C('vanbai', 'Chơi thử một ván') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nói mà không được nói', t: [
    '<p>Bạn có một người cùng phe ngồi đối diện. Bạn không được cho họ biết bài. Bạn chỉ được nói những câu như <b>“một không chủ”</b>.' + C('dauthau', 'Nghe') + '</p>',
    '<p>Và họ hiểu. Họ nghĩ vài giây, đáp “ba không chủ”. Thế là hai người vừa kể cho nhau nghe gần hết hai mươi sáu lá, trước mặt đối thủ, đúng luật.</p>',
    '<p>Ở giải đấu, bàn bên cạnh cũng chơi <b>đúng bộ bài bạn vừa chơi</b>. Bài xấu không phải là cớ. Ai cũng cầm bài xấu ấy. Câu hỏi còn lại là: bạn đã làm gì với nó?</p>'
  ] },
  blocks: {
    luat: { title: 'Một ván, ba việc', t: [
      '<ol><li>Bốn người, hai phe, mỗi người <b>13 lá</b>.</li><li><b>Đấu thầu</b>: phe nào hứa ăn nhiều hơn thì được chơi.</li><li><b>Đánh bài</b>: giữ lời hứa.</li></ol>',
      '<p>Mỗi vòng, mỗi người ra một lá, phải <b>theo chất</b>. Lá lớn nhất của chất ấy ăn cả bốn lá, gọi là một nước. Có 13 nước.' + C('motnuoc', 'Xem') + '</p>',
      '<p>Người cùng phe với người chơi bài <b>ngửa hết bài lên bàn</b> sau lá đầu tiên, rồi ngồi yên. Người kia đánh cả hai tay. Đó là lúc hợp lý nhất để đi pha trà.</p>'
    ] },
    demdiem: { title: 'Đếm điểm trên tay', t: [
      '<p>Át 4, K 3, Q 2, J 1.' + C('tinhbai', 'Đếm') + ' Cả bộ bài có 40 điểm, chia đều thì mỗi người 10.</p>',
      '<p>Từ <b>12, 13 điểm</b> trở lên thì mở lời. Hai tay cùng phe cộng lại chừng <b>25 điểm</b> thì thường ăn được 9 nước không chủ, hoặc 10 nước có chủ cơ, bích.</p>',
      '<p>Điểm chỉ là ước lượng. Chất dài năm, sáu lá đáng giá hơn vài điểm lẻ. K đứng một mình không có lá nhỏ đi kèm thì gần như là một lá bài đẹp để ngắm.</p>'
    ] },
    dauthau: { title: 'Đấu thầu', t: [
      '<p>Mỗi lời gồm một con số và một chất.' + C('dauthau', 'Xem') + ' Số cộng với 6 là số nước hứa ăn. <b>“3 không chủ”</b> nghĩa là: 9 nước, không có chất chủ.</p>',
      '<p>Thứ tự từ thấp tới cao: <b>nhép, rô, cơ, bích, không chủ</b>. Lời sau phải cao hơn lời trước. Ba người liên tiếp bỏ lượt thì dừng.</p>',
      '<p>Mỗi cặp có một bộ quy ước riêng, và phải <b>nói cho đối thủ biết</b> nếu họ hỏi. Bí mật duy nhất là bài trên tay bạn. Liếc mắt, thở dài, gõ bàn đều là ăn gian.</p>'
    ] },
    danhbai: { title: 'Đánh bài', t: [
      '<p>Trước khi ra lá đầu tiên của bàn ngửa, dừng lại. Đếm: <b>chắc chắn ăn mấy nước?</b> Còn thiếu mấy? Lấy ở đâu?' + C('vanbai', 'Chơi') + '</p>',
      '<p>Muốn lá Q ăn được dù K ở nhà bên: đánh từ phía kia lên, <b>luồn</b> qua.' + C('luonbai', 'Xem') + ' Một nửa số lần nó thành công.</p>',
      '<p>Đánh chất dài trước, lúc còn đường về. Nhường sớm một nước phải nhường, khi tay còn đủ lá chặn. Người mới hay ăn hết Át, K ngay đầu ván, rồi ngồi nhìn chín nước còn lại đi về phía bên kia.</p>'
    ] },
    chu: { title: 'Chất chủ', t: [
      '<p>Nếu hợp đồng có chất chủ, lá chủ nhỏ nhất cũng <b>lớn hơn Át chất khác</b>. Nhưng chỉ được cắt khi hết chất đang đánh.' + C('catchu', 'Xem') + '</p>',
      '<p>Hai tay cộng lại có <b>từ 8 lá</b> một chất thì nên lấy chất ấy làm chủ.</p>',
      '<p>Thường thì rút hết chủ của đối thủ trước, để Át, K của mình khỏi bị cắt. Trừ khi bạn cần chủ ở bàn ngửa để cắt. Câu “trừ khi” này là nơi người ta chơi năm mươi năm chưa chán.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một bộ bài 52 lá, bốn người.</li><li>Tuần đầu bỏ đấu thầu, chỉ tập ăn nước.</li><li>Chơi thử với máy ngay trên trang này.' + C('vanbai', 'Chơi') + '</li></ul>',
      '<p>Cách tập nhanh tên là <b>bridge rút gọn</b>: ai cũng nói số điểm của mình; phe nhiều điểm hơn được chơi, người nhiều điểm hơn trong phe cầm bài, rồi mới hứa. Một tối là chơi được.</p>',
      '<p>Ở Việt Nam, người chơi chủ yếu ở Hà Nội và TP. Hồ Chí Minh. Có <b>hiệp hội bridge và poker</b> được cho phép thành lập từ 2014. Nhiều người chơi trực tuyến với cả thế giới.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Nước</b> (trick): bốn lá, mỗi người một lá.' + C('motnuoc', 'Xem') + '</li><li><b>Không chủ</b> (no trump): không chất nào hơn chất nào.</li><li><b>Nhà ngửa</b> (dummy): bài mở trên bàn.</li></ul>',
      '<ul><li><b>Luồn</b> (finesse): đánh cho lá vừa ăn được dù lá lớn hơn đang ở ngoài.' + C('luonbai', 'Xem') + '</li><li><b>Ván đủ</b> (game): hợp đồng từ 100 điểm nước.</li></ul>',
      '<ul><li><b>Slam</b>: hứa 12 hoặc cả 13 nước.</li><li><b>Duplicate</b>: nhiều bàn chơi cùng bộ bài rồi so.</li><li><b>HCP</b>: điểm Át 4, K 3, Q 2, J 1.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người biết tiến lên', icon: '🃏', intro: 'Tôi tưởng mình biết chơi bài. Tôi biết xả bài.', order: ['luat', 'danhbai', 'demdiem', 'chu', 'dauthau', 'batdau', 'thuatngu'],
      notes: { luat: 'Ở đây không ai hết bài trước. Ai cũng hết cùng lúc.', danhbai: 'Đánh Át ngay cho chắc? Khoan đã. Đếm trước.' } },
    { id: 'ong-ba', name: 'Người đã nghỉ hưu', icon: '👵', intro: 'Bác sĩ bảo tìm thứ gì để nghĩ, và người để gặp.', order: ['batdau', 'luat', 'demdiem', 'danhbai', 'dauthau', 'chu', 'thuatngu'],
      notes: { batdau: 'Thứ Ba, thứ Năm, hai giờ chiều. Có hẹn thì mặc áo đẹp.', demdiem: 'Quên lá nào thì ghi lại cuối ván. Quên là chuyện của ai cũng có.' } },
    { id: 'vo-chong', name: 'Hai vợ chồng', icon: '💑', intro: 'Người ta khuyên đừng chơi cùng phe. Chúng tôi không nghe.', order: ['dauthau', 'luat', 'demdiem', 'danhbai', 'chu', 'batdau', 'thuatngu'],
      notes: { dauthau: 'Một câu trên bàn, hai cách hiểu. Giống ở nhà.', danhbai: 'Quy ước của chúng tôi: chỉ bàn lại sau khi ăn tối.' } },
    { id: 'hoc-sinh', name: 'Người học toán', icon: '🧮', intro: 'Hơn năm mươi ba tỉ tỉ tỉ cách chia bài. Tôi thích ngay.', order: ['demdiem', 'danhbai', 'chu', 'luat', 'dauthau', 'batdau', 'thuatngu'],
      notes: { danhbai: 'Năm lá còn ở ngoài thì hay chia ba hai, chừng 68 phần trăm.', demdiem: 'Đếm 40 trừ bài mình trừ bài ngửa: biết họ còn bao nhiêu.' } },
    { id: 'lam-nhom', name: 'Người làm việc nhóm', icon: '🤝', intro: 'Tôi chỉ có mười lăm từ để nói với đồng đội. Họp ở cơ quan nên vậy.', order: ['dauthau', 'demdiem', 'luat', 'chu', 'danhbai', 'batdau', 'thuatngu'],
      notes: { dauthau: 'Nói điều mình có, không nói điều mình mong.', luat: 'Lúc bài mình ngửa ra bàn: tin người kia, và im.' } }
  ],
  close: { title: 'Lời kết: còn nhiều thứ để học', verb: 'đánh', t: [
    '<p>Trở lại ông cụ 85 tuổi. Bóng đá thì tuổi ấy ngồi khán đài. Bơi lội thì bơi cho khỏe. Còn ông thì <b>đứng trong đoàn vận động viên</b>, dẫn đội nước mình.</p>',
    '<p>Có hơn năm mươi ba tỉ tỉ tỉ cách chia một bộ bài.' + C('vanbai', '▸ Chia một ván') + ' Nghĩa là ván bài bạn sắp cầm, gần như chắc chắn, chưa ai trong lịch sử từng cầm.</p>',
    '<p>Tám mươi lăm tuổi mà mỗi ngày còn gặp một thứ chưa ai từng gặp. Tôi không biết gọi đó là gì ngoài trẻ.</p>'
  ], challenge: [
    '<p>Xem cảnh luồn. Nếu lá K nằm bên phải thay vì bên trái thì chuyện gì xảy ra?</p>',
    '<p>Chơi một ván với máy. Trước lá đầu tiên, đếm số nước chắc ăn rồi viết ra giấy. Cuối ván so lại.</p>',
    '<p>Rủ ba người, một buổi tối, bridge rút gọn. Người lớn tuổi nhất được chia bài trước.</p>'
  ] },
  warn: '<p><b>Chơi cho lành</b></p><ul><li>Bridge thi đấu tính điểm, không cần tiền. Có tiền vào là thành chuyện khác, và ở Việt Nam đánh bạc là phạm luật.</li><li>Ngồi lâu: mỗi tiếng đứng dậy đi vài phút.</li><li>Đừng dạy đồng đội giữa ván. Chờ xong hãy nói, và hỏi trước khi nói.</li><li>Chơi tới khuya thì khó ngủ, đầu cứ đánh lại ván vừa rồi.</li></ul>',
  next: [
    ['Cờ vây', 'Cũng cả đời chưa hết, nhưng chỉ có hai người và im lặng.'],
    ['Cờ tướng', 'Không có may rủi nào để đổ lỗi.'],
    ['Ô ăn quan', 'Nhẹ hơn, và cũng có máy để chơi cùng.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Phép tính: có bao nhiêu cách chia bài', '<div class="calc">52! ÷ (13!)⁴<br>≈ <b>53.644.737.765.488.792.839.237.440.000</b></div><p>Nếu mỗi giây một tỉ ván được chia từ lúc có vũ trụ tới giờ, vẫn chưa được một phần trăm con số ấy.</p>']
  ],
  dauthau: [
    ['Phép tính: hứa 3 không chủ được mấy điểm', '<div class="calc">nước thứ 7: 40<br>nước thứ 8 và 9: 30 + 30<br>cộng: <b>100</b>, đủ một ván<br>thưởng ván: 300 (hoặc 500 khi đang ở thế rủi ro cao)<br>tổng: <b>400</b></div>'],
    ['Bảng: từng chất đáng giá bao nhiêu', '<table class="mini"><tr><th>Chất</th><th>Mỗi nước từ nước thứ 7</th><th>Hứa mấy để đủ ván</th></tr><tr><td>nhép, rô</td><td>20</td><td>5 (11 nước)</td></tr><tr><td>cơ, bích</td><td>30</td><td>4 (10 nước)</td></tr><tr><td>không chủ</td><td>40, rồi 30</td><td>3 (9 nước)</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Mỹ, Trung Quốc, Ý, Ba Lan, Hà Lan, Na Uy</b>. ASIAD 2018 có hơn 200 người từ 14 nước dự bridge.</p>',
    '<p>Ở Việt Nam, giải bridge và poker đầu tiên khởi tranh tại Hà Nội tháng 7/2016. Lịch giải hiện nay tôi chưa tìm thấy nguồn chính thức, nên hãy hỏi thẳng câu lạc bộ.</p>',
    '<p>Xem lần đầu: chọn phòng có người bình luận và <b>mở cả bốn tay bài</b>. Bạn sẽ thấy lá đúng trước họ. Rồi che bài đối thủ lại, xem tiếp, và thấy nể.</p>'
  ],
  events: [
    ['Vô địch đồng đội thế giới', '24/8 – 4/9/2027', 'Bridgetown, Barbados', 'trang của Liên đoàn Bridge thế giới'],
    ['Vô địch trẻ thế giới', 'tháng 8/2027', 'Herning, Đan Mạch', 'trang của Liên đoàn Bridge thế giới'],
    ['Các bàn chơi trực tuyến', 'mỗi ngày', 'trên mạng', 'vào xem miễn phí ở nhiều trang bridge']
  ]
};
})();
