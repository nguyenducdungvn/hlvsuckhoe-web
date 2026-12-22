/* Nội dung bài "MMA cho người mới" – khung ở js/guide.js, minh họa ở stage-mma.js
   Viết 22/12/2026. Chuyện Lò Thị Phung theo Nhân Dân, Việt Nam News, Tiền Phong; luật theo Wikipedia; Asiad 20 theo New Straits Times, Khel Now. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'mma-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cô giáo và năm mươi hai giây', t: [
    '<p>Lò Thị Phung từng dạy mầm non và tiểu học ở Tây Bắc. Ngày 11/1/2026, chị đấu chung kết giải châu Á môn <b>võ tổng hợp</b>, MMA, hạng 49 ký.</p><p>Trận đấu dài <b>năm mươi hai giây</b>.' + C('phung', 'Xem lại') + '</p>',
    '<p>Chị áp sát, đưa trận đấu xuống sàn. Đối thủ lật lại được một phần. Phung không vội, khóa vị trí, rồi siết cổ đúng cách. Người kia <b>vỗ tay</b> xin thua.' + C('votay', 'Vỗ tay là gì') + '</p>',
    '<p>Sáu tháng sau, tháng 7/2026, chị lên thách đấu đai LION trong nước và thua Nguyễn Vũ Quỳnh Hoa, một sinh viên Đại học Khoa học Thái Nguyên, sau khi đấu tới hiệp cuối. Một cô giáo, một cô sinh viên. Người ta hay tưởng môn này là đánh nhau. Thật ra nó là <b>ba môn võ được nối lại</b>, và phần khó nằm ở chỗ nối.' + C('vatnga', 'Chỗ nối') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ba ngôn ngữ trong một câu', t: [
    '<p>Đứng thì đấm đá. Ôm thì vật. Nằm thì khóa siết. Ba thế giới, ba bộ luật vật lý.</p>',
    '<p>Người giỏi đi từ thế giới này sang thế giới kia mà bạn <b>không thấy vết nối</b>. Cú đấm đưa mắt đối thủ lên cao, và ngay lúc ấy vai họ đã ở ngang hông bạn.' + C('vatnga', 'Xem') + '</p>',
    '<p>Rồi có khoảnh khắc yên nhất: hai người nằm im, không ai động. Khán giả la ó. Nhưng một bàn tay đang luồn từng phân dưới cằm. Người hiểu môn này nín thở ở đúng đoạn đó.' + C('sietco', 'Từng phân') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: bốn cách kết thúc', t: [
      '<ul><li><b>Knock-out</b>, hoặc trọng tài dừng vì một người không còn tự vệ.</li><li><b>Xin thua</b>: vỗ tay ba cái.' + C('votay', 'Xem') + '</li><li>Bác sĩ hoặc góc đài xin dừng.</li><li>Hết giờ: <b>ba giám khảo</b> chấm.</li></ul>',
      '<p>Trận thường có 3 hiệp, mỗi hiệp 5 phút. Trận tranh đai 5 hiệp. Găng nhỏ chừng 110 gram, hở ngón để còn nắm được.</p>',
      '<p>Cấm: móc mắt, cắn, đánh hạ bộ, đánh gáy, húc đầu, bẻ ngón tay, và nhiều thứ nữa. “Không luật” là chuyện của năm 1993. Cú chỏ cắm thẳng từ trên xuống từng bị cấm nhiều năm, tới năm 2024 bộ luật chung mới bỏ lệnh cấm ấy. Mỗi nơi áp dụng một khác, nên luôn hỏi luật của giải.</p>'
    ] },
    bakhoang: { title: 'Ba khoảng cách', t: [
      '<ul><li><b>Đứng</b>: đấm, đá.' + C('dungdanh', 'Xem') + '</li><li><b>Ôm</b>: gối, chỏ, vật.' + C('omvat', 'Xem') + '</li><li><b>Dưới sàn</b>: giữ, đấm, khóa.' + C('duoisan', 'Xem') + '</li></ul>',
      '<p>Mỗi người đều có một khoảng cách mình thích. Trận đấu là cuộc cãi nhau xem hôm nay đấu ở đâu. Người vật giỏi muốn xuống sàn. Người đá giỏi muốn giữ khoảng hở.</p>',
      '<p>Vì vậy kỹ năng đáng giá nhất của người đứng đánh lại là <b>chống vật</b>, và của người vật lại là <b>đi vào mà không ăn đòn</b>. Bạn không cần giỏi nhất ở cả ba. Bạn cần đủ để quyết định trận đấu diễn ra ở chỗ nào.</p>'
    ] },
    noi: { title: 'Chỗ nối: từ đứng xuống sàn', t: [
      '<p>Giả vờ đấm cao, rồi hạ người ôm chân. Đó là cú quật ngã cơ bản nhất.' + C('vatnga', 'Xem') + '</p>',
      '<p>Hạ người bằng <b>gối</b>, đừng cúi lưng. Đầu áp vào sườn, mắt nhìn lên. Cúi mặt xuống là đưa cổ cho người ta siết.</p>',
      '<p>Chống lại thì <b>đẩy hông ra sau</b> và đè ngực xuống lưng họ, gọi là <i>sprawl</i>. Trong lồng, người bị ôm có thể tựa lưng vào vách để đứng dậy. Trên thảm phẳng thì không có vách nào, nên người vật được lợi hơn.' + C('tham', 'Lồng và thảm') + '</p>'
    ] },
    khoa: { title: 'Khóa, siết, và ba cái vỗ', t: [
      '<p>Siết cổ đúng cách ép hai bên cổ, không ép khí quản. Người bị siết có thể ngất <b>trong vài giây</b>.' + C('sietco', 'Xem') + '</p>',
      '<p>Vì vậy cái vỗ tay là luật thiêng. Vỗ là thả. <b>Thả ngay</b>, không đợi trọng tài. Người mới hay cố thêm một giây vì tự ái. Đừng. Vỗ sớm thì mai còn tập.' + C('votay', 'Vỗ') + '</p>',
      '<p>Vị trí đi trước, đòn khóa đi sau. Ai lao vào đòn khóa khi chưa giữ được vị trí thì thường mất cả hai. Phung ở chung kết đã làm đúng thứ tự ấy: giữ, đợi, rồi mới siết.</p>'
    ] },
    tranhcai: { title: 'Lồng hay thảm', t: [
      '<p>Tháng 9/2026, MMA lần đầu có mặt ở <b>Asiad</b>. Người ta bỏ cái lồng và cho đấu trên <b>thảm phẳng</b>.' + C('tham', 'So sánh') + '</p>',
      '<p>Lý do: hàng rào không hợp với hình ảnh Olympic mà môn này đang nhắm tới. Có hai kiểu thi, hiện đại và truyền thống.</p>',
      '<p>Nghe như chuyện trang trí, nhưng nó đổi cả lối đánh. Không còn chỗ ép người vào vách. Bù lại, trọng tài và giám khảo thấy rõ hơn. Môn này mới ngoài ba mươi tuổi. Nó vẫn đang chọn mình muốn là gì.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Bắt đầu bằng <b>một môn</b>: boxing, Muay, jiu-jitsu hay vật. Sáu tháng.</li><li>Rồi mới vào lớp MMA. TP.HCM, Hà Nội, Đà Nẵng có nhiều phòng.</li><li>Buổi đầu không ai được cho bạn đấu thật.</li></ul>',
      '<p>Hỏi trước ba câu: người mới có đấu đối kháng không? Có bắt buộc bảo hộ không? Ai được quyền dừng? Trả lời ấp úng thì đi phòng khác.</p>',
      '<p>Rất nhiều người tập nhiều năm mà không bao giờ thượng đài, và họ vui. Đấu tập nhẹ, đầu được giữ kỹ, là đủ để hiểu môn này. Tổn thương não là cộng dồn. Không có huy chương nào đổi lại được.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Takedown</b>: quật ngã.' + C('vatnga', 'Xem') + '</li><li><b>Clinch</b>: ôm ghì.' + C('omvat', 'Xem') + '</li><li><b>Tap</b>: vỗ xin thua.</li></ul>',
      '<ul><li><b>Guard</b>: nằm dưới mà vẫn dùng chân kiểm soát.</li><li><b>Mount</b>: ngồi trên bụng đối thủ.</li><li><b>Ground and pound</b>: đấm khi ở trên.' + C('duoisan', 'Xem') + '</li></ul>',
      '<ul><li><b>Sprawl</b>: đẩy hông chống ôm chân.</li><li><b>Rear naked choke</b>: siết cổ từ sau lưng.' + C('sietco', 'Xem') + '</li><li><b>TKO</b>: trọng tài dừng trận.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới xem', icon: '👀', intro: 'Tôi bật tivi, thấy hai người ôm nhau, đổi kênh. Sau này tôi hối hận.', order: ['luat', 'bakhoang', 'noi', 'khoa', 'tranhcai', 'batdau', 'thuatngu'],
      notes: { luat: 'Biết bốn cách kết thúc là hết sợ. Trọng tài đứng gần hơn mình tưởng.', khoa: 'Lúc nằm im mới là lúc căng nhất.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi đòi học. Tôi đi học trước một tháng.', order: ['batdau', 'luat', 'khoa', 'tranhcai', 'bakhoang', 'noi', 'thuatngu'],
      notes: { batdau: 'Cho con học vật hoặc jiu-jitsu trước. Không ai đấm đầu ai.', khoa: 'Thứ con tôi học được đầu tiên là vỗ tay xin thua. Và không xấu hổ.' } },
    { id: 'vo-si-boxing', name: 'Người tập quyền Anh', icon: '🥊', intro: 'Tay tôi nhanh. Rồi có người ôm hai chân tôi.', order: ['noi', 'bakhoang', 'luat', 'khoa', 'batdau', 'tranhcai', 'thuatngu'],
      notes: { noi: 'Tôi đứng quá thấp đầu, quá cao hông. Ngã trong hai giây.', bakhoang: 'Khoảng cách của tôi chỉ là một phần ba trận đấu.' } },
    { id: 'co-giao', name: 'Cô giáo', icon: '📚', intro: 'Tôi đọc tin về cô Phung cho học trò nghe. Cả lớp im.', order: ['khoa', 'luat', 'batdau', 'bakhoang', 'noi', 'tranhcai', 'thuatngu'],
      notes: { khoa: 'Biết dừng lại khi bạn mình nói đủ. Tôi dạy câu đó từ mẫu giáo.', luat: 'Có luật thì mới gọi là thể thao.' } },
    { id: 'bac-si', name: 'Bác sĩ thể thao', icon: '🩺', intro: 'Tôi ngồi sát đài. Tôi có quyền dừng, và tôi dùng.', order: ['luat', 'batdau', 'khoa', 'tranhcai', 'noi', 'bakhoang', 'thuatngu'],
      notes: { luat: 'Mắt sưng không nhìn thấy đòn là phải dừng. Võ sĩ giận tôi, mai cảm ơn.', batdau: 'Choáng đầu thì nghỉ. Đừng về nhà một mình.' } }
  ],
  close: { title: 'Lời kết: trở lại năm mươi hai giây', verb: 'đấu', t: [
    '<p>Ba cái vỗ. Cánh tay buông ra.' + C('votay', '▸ Vỗ') + '</p>',
    '<p>Người ta nhớ năm mươi hai giây. Tôi nhớ cái buông tay. Người thắng nào cũng phải biết dừng nhanh hơn mình đã siết.</p>',
    '<p>Và tôi nghĩ tới lớp học ở Tây Bắc, nơi một cô giáo từng dạy lũ trẻ: bạn nói đau thì mình thôi. <b>Hóa ra bài ấy dùng được cả ở đây.</b>' + C('phung', '▸ Xem lại') + '</p>'
  ], challenge: [
    '<p>Bấm ba nút khoảng cách. Bạn thấy mình thoải mái ở đâu nhất, và sợ ở đâu nhất?</p>',
    '<p>Xem một trận trên mạng, tắt tiếng. Mỗi lần trận đấu đổi khoảng cách thì đếm một.</p>',
    '<p>Tuần này, trong một cuộc cãi nhau, thử vỗ tay ba cái: “Tôi thua câu này.” Rồi xem chuyện gì xảy ra.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự tập siết cổ, khóa khớp ở nhà hay với trẻ em. Phải có người dạy.</li><li>Ai vỗ thì thả ngay. Ai ngất thì dừng, nâng chân, gọi người dạy; không tỉnh trong vài giây thì gọi 115.</li><li>Đòn vào đầu mà choáng, nôn, nhìn mờ: nghỉ hẳn, đi khám. Không đấu lại trong ngày.</li><li>Ép cân bằng cách nhịn nước nguy hiểm tới tính mạng. Người mới đấu ở cân nặng thật của mình.</li></ul>',
  next: [
    ['Jiu-jitsu', 'Phần dưới sàn, không ai đấm ai.'],
    ['Muay Thái', 'Phần đứng và phần ôm.'],
    ['Biết vỗ tay', 'Xin thua một câu, giữ được một người bạn.']
  ]
};
window.GUIDE.deep = {
  khoa: [
    ['Đọc chậm: vì sao siết cổ nhanh hơn nín thở', '<p>Nín thở, người ta chịu được cả phút, vì máu còn mang ô xy lên não. Siết hai bên cổ thì <b>chặn chính dòng máu ấy</b>. Não không có kho dự trữ. Đó là lý do người ta ngất sau vài giây mà không hề thấy ngạt.</p><p>Cũng vì vậy, người đang bị siết có thể không kịp biết mình sắp ngất. Vỗ sớm. Và người siết phải nhìn, không chỉ đợi.</p>']
  ],
  luat: [
    ['Số liệu: một trận trong sáu dòng', '<table class="mini"><tr><td>Hiệp</td><td>3 × 5 phút; tranh đai 5 × 5</td></tr><tr><td>Nghỉ</td><td>1 phút</td></tr><tr><td>Găng</td><td>4 oz, chừng 110 g</td></tr><tr><td>Giám khảo</td><td>3 người</td></tr><tr><td>Sân</td><td>lồng, võ đài hoặc thảm</td></tr><tr><td>Hạng cân</td><td>nhẹ nhất ở bộ luật chung là 52,2 kg; mỗi giải thêm bớt</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mỹ, Brazil, Nga và vùng Kavkaz, Nhật, Trung Á. Ở Việt Nam, <b>LION Championship</b> tổ chức nhiều đêm đấu mỗi năm ở Hà Nội và TP.HCM.</p>',
    '<p>Quàng Văn Minh có huy chương vàng SEA Games 33 năm 2025. Anh và Lò Thị Phung là hai người Việt được cử dự kỳ Asiad đầu tiên có MMA.</p>',
    '<p>Mới xem thì chọn trận hạng nhẹ. Họ nhanh, ít hạ đo ván sớm, và bạn thấy được nhiều lần đổi khoảng cách hơn. Khi khán giả la ó vì hai người nằm im, hãy nhìn bàn tay.</p>'
  ],
  events: [
    ['LION Championship', 'nhiều đêm trong năm; lịch 2027 chưa thấy công bố', 'Hà Nội, TP.HCM', 'kênh của Liên đoàn Võ thuật tổng hợp Việt Nam'],
    ['UFC', 'gần như mỗi cuối tuần', 'nhiều nước', 'xem giờ địa phương trước khi thức'],
    ['Xem lại chung kết châu Á 49 ký nữ', '11/1/2026, 52 giây', 'Trung Quốc', 'tìm “Lò Thị Phung chung kết châu Á”']
  ]
};
})();
