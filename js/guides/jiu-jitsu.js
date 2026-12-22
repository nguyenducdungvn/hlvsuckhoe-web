/* Nội dung bài "Jiu-jitsu cho người mới" – khung ở js/guide.js, minh họa ở stage-jiu-jitsu.js
   Viết 22/12/2026. UFC 1 theo Sherdog và UFC; điểm, thời gian trận theo luật IBJJF (Gymdesk tóm tắt bản 6.1); lịch sử theo Wikipedia; Phùng Thị Huệ theo Việt Nam News. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'jiu-jitsu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: Denver, 57 giây', t: [
    '<p>Denver, Mỹ, ngày 12/11/1993. Tám võ sĩ của tám môn vào một cái lồng, đánh loại trực tiếp trong một đêm, không chia hạng cân. Có một anh gầy mặc áo judo trắng tên <b>Royce Gracie</b>. Ít người để ý anh.' + C('denver', 'Xem') + '</p><p>Bán kết, anh gặp Ken Shamrock cơ bắp cuồn cuộn. Năm mươi bảy giây sau, Shamrock vỗ tay xuống sàn xin thua.</p>',
    '<p>Ba trận đêm ấy kéo dài 2 phút 18, 57 giây và 1 phút 44. Ba lần đối thủ xin thua. Anh hầu như không đấm ai. Cả thế giới võ thuật đi về nhà và nằm nghĩ.</p>',
    '<p>Cái họ vừa thấy là một câu trả lời cho câu hỏi rất cũ: người nhỏ thắng người to bằng cách nào? Trả lời: <b>đưa trận đấu xuống sàn</b>, nơi cú đấm mất chỗ lấy đà, rồi đi từng bậc một, không vội.' + C('danhnga', 'Bậc đầu tiên') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ván cờ bằng cơ thể', t: [
    '<p>Người ngoài nhìn vào thấy hai người ôm nhau lăn dưới đất. Người trong nghề thấy một <b>ván cờ</b>: anh đưa tay ra đây thì tôi luồn chân vào kia.' + C('vuotchan', 'Một nước đi') + '</p>',
    '<p>Đẹp nhất là khi người nằm dưới thắng. Không môn đối kháng nào cho người đang bị đè nhiều đường sống như vậy.' + C('latnguoc', 'Lật từ dưới') + '</p>',
    '<p>Và có một cử chỉ rất đẹp: cái <b>vỗ tay</b>. Hai cái nhẹ thôi, người kia buông ra ngay. Mỗi buổi tập bạn thua mười lần, cười mười lần, rồi bắt tay làm lại. Ít nơi nào dạy cách thua tử tế như thế.' + C('siet', 'Vỗ') + '</p>'
  ] },
  blocks: {
    bacthang: { title: 'Cái thang bốn bậc', t: [
      '<ol><li><b>Đánh ngã</b>: 2 điểm.' + C('danhnga', 'Xem') + '</li><li><b>Vượt qua chân</b> đối thủ: 3 điểm.' + C('vuotchan', 'Xem') + '</li><li><b>Cưỡi ngực</b>: 4 điểm.' + C('cuoinguc', 'Xem') + '</li><li><b>Lấy lưng</b>: 4 điểm.' + C('saulung', 'Xem') + '</li></ol>',
      '<p>Điểm lớn dần vì vị trí tốt dần. Bảng điểm là tấm bản đồ: nó chỉ cho bạn nên đi về đâu. Lật từ dưới lên được 2, gối đè bụng cũng 2.' + C('latnguoc', 'Lật') + '</p>',
      '<p>Câu cửa miệng của môn này là “vị trí trước, khóa siết sau”. Người mới hay vồ lấy cái tay để khóa khi còn đang ngồi chênh vênh. Mất cả hai. Leo lên bậc chắc rồi hãy tìm đường kết thúc.</p>'
    ] },
    luat: { title: 'Luật thi đấu', t: [
      '<ul><li>Đai trắng người lớn đánh <b>5 phút</b>, đai đen 10 phút, một hiệp duy nhất.</li><li>Đối thủ vỗ tay xin thua là hết trận, bất kể điểm.' + C('siet', 'Siết') + '</li><li>Không đấm, không đá.</li></ul>',
      '<p>Mỗi vị trí phải giữ <b>ba giây</b> mới có điểm. Giữ chưa đủ thì được một <b>lợi thế</b>, dùng để phân thắng thua khi bằng điểm.' + C('thieu', 'Hai giây') + '</p>',
      '<p>Phạt: lần đầu nhắc, lần hai cho đối thủ một lợi thế, lần ba cho hai điểm, lần tư loại. Nằm ôm giữ mà không làm gì cũng bị phạt. Đai trắng bị cấm nhiều đòn, nhất là các đòn vặn gót chân.</p>'
    ] },
    guard: { title: 'Nằm dưới không phải là thua', t: [
      '<p>Nằm ngửa mà hai chân còn quấn quanh người đối thủ, bạn đang ở thế <b>guard</b>. Chân khỏe hơn tay, và chân bạn đang rảnh.' + C('latnguoc', 'Thử lật') + '</p>',
      '<p>Vì vậy có người vừa vào trận đã ngồi xuống, kéo đối thủ vào chân mình. Khán giả ngơ ngác. Họ thì đang về nhà.</p>',
      '<p>Guard đóng, guard mở, nửa guard, guard nhện: mỗi kiểu là một thế giới. Nhưng ở ngoài đời, nằm dưới một người đang đấm mình là chuyện khác hẳn. Giỏi guard để thi đấu, và biết <b>đứng dậy</b> để tự vệ, là hai việc phải tập riêng.</p>'
    ] },
    ketthuc: { title: 'Khóa và siết', t: [
      '<p><b>Siết</b> là ép vào cổ. <b>Khóa</b> là bẻ khớp quá chiều. Cả hai dừng lại ngay khi người kia vỗ tay.' + C('siet', 'Xem') + '</p>',
      '<p>Siết đúng thì ép hai bên cổ, chứ không bóp khí quản. Người bị siết không vỗ sẽ lịm đi sau vài giây tới mười mấy giây. Khóa thì không có giai đoạn “thấy khó chịu” dài như vậy: đau là đã sát mép.</p>',
      '<p>Quy tắc vàng ở phòng tập: vỗ <b>sớm</b>, buông <b>ngay</b>. Vỗ bằng tay, bằng chân, hoặc kêu lên, cái nào cũng tính. Người không chịu vỗ không dũng cảm hơn ai, họ chỉ nghỉ tập lâu hơn.</p>'
    ] },
    dai: { title: 'Năm màu đai, khoảng mười năm', t: [
      '<p>Người lớn: trắng, xanh, tím, nâu, đen. Tới đai đen trung bình <b>khoảng mười năm</b>. Không có đường tắt, và không ai giục.</p>',
      '<p>Không có bài thi quyền. Thầy nhìn bạn lăn với người khác rồi quyết. Trên mỗi đai có vạch nhỏ, tối đa bốn vạch, để đỡ sốt ruột.</p>',
      '<p>Nhiều người bỏ ở đai xanh. Hết cái háo hức của người mới, chưa tới cái sâu của người cũ. Ai qua được đoạn ấy thường ở lại rất lâu. Tôi thấy chuyện này đúng với cả nghề nghiệp, cả hôn nhân.</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Buổi đầu chỉ cần quần áo thể thao gọn, không khóa kéo, cắt móng tay chân, tháo nhẫn. Có hai kiểu: mặc áo (<b>gi</b>) và không mặc (<b>no-gi</b>). Học kiểu nào trước cũng được.</p>',
      '<ul><li>Ba tháng đầu, mục tiêu duy nhất là <b>sống sót</b>: thở, giữ cổ, giữ khuỷu sát người.</li><li>Chọn phòng có người lớn tuổi, có nữ, có người béo người gầy. Đó là dấu hiệu tốt.</li><li>Từ chối lăn với ai làm bạn sợ là chuyện bình thường.</li></ul>',
      '<p>Chấn thương thi đấu của môn này ở khoảng 9 tới 39 ca trên một nghìn lượt, thấp hơn nhiều môn đánh đấm, nhưng các cách đo khác nhau nên chỉ xem để ước chừng. Hay gặp ở gối, vai, cổ và ngón tay. Khởi động cổ, và vỗ sớm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Tap</b>: vỗ xin dừng.' + C('siet', 'Xem') + '</li><li><b>Guard</b>: thế dùng chân giữ đối thủ.</li><li><b>Mount</b>: cưỡi ngực.' + C('cuoinguc', 'Xem') + '</li><li><b>Roll</b>: lăn, đấu tập.</li></ul>',
      '<ul><li><b>Pass</b>: vượt guard.' + C('vuotchan', 'Xem') + '</li><li><b>Sweep</b>: lật.' + C('latnguoc', 'Xem') + '</li><li><b>Hooks</b>: hai chân móc khi lấy lưng.' + C('saulung', 'Xem') + '</li></ul>',
      '<ul><li><b>Newaza</b>: phần đánh dưới sàn; ở Asiad và giải JJIF đây là tên nội dung gần với BJJ nhất.</li><li><b>Ju-jitsu fighting</b>: nội dung khác, có cả đấm đá có kiểm soát.</li><li><b>Shrimp</b>: động tác co người như con tôm để thoát, bài tập đầu tiên của mọi người.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nho-nguoi', name: 'Người nhỏ con', icon: '🐜', intro: 'Tôi nặng 48 ký. Lần đầu lật được anh 80 ký, tôi ngồi cười một mình.', order: ['guard', 'bacthang', 'ketthuc', 'batdau', 'luat', 'dai', 'thuatngu'],
      notes: { guard: 'Hông tôi phải nhanh hơn tay họ. Tay thì tôi không đấu nổi.', bacthang: 'Với người to, tôi không cưỡi ngực. Tôi lấy lưng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👦', intro: 'Con tôi học được cách giữ một bạn đang giận mà không đánh bạn.', order: ['batdau', 'ketthuc', 'dai', 'bacthang', 'luat', 'guard', 'thuatngu'],
      notes: { ketthuc: 'Trẻ nhỏ có luật riêng, nhiều đòn khóa siết bị cấm. Hỏi rõ lớp.', batdau: 'Vệ sinh thảm và cắt móng là câu hỏi nên hỏi đầu tiên.' } },
    { id: 'thi-dau', name: 'Người thi đấu', icon: '🏅', intro: 'Năm phút. Hai điểm đầu tiên quyết định người kia phải làm gì.', order: ['luat', 'bacthang', 'guard', 'ketthuc', 'dai', 'batdau', 'thuatngu'],
      notes: { luat: 'Tôi đếm một hai ba thành tiếng trong đầu. Đừng buông ở giây thứ hai.', bacthang: 'Dẫn hai điểm rồi thì thời gian là đồng đội của bạn.' } },
    { id: 'trung-nien', name: 'Người bốn mươi lăm tuổi', icon: '🧔', intro: 'Bác sĩ bảo tôi vận động. Tôi không ngờ là vận động kiểu này.', order: ['batdau', 'dai', 'ketthuc', 'guard', 'bacthang', 'luat', 'thuatngu'],
      notes: { batdau: 'Hai buổi một tuần, chọn bạn lăn, nói trước cái vai đau.', dai: 'Tôi không vội. Mười năm nữa đằng nào tôi cũng già thêm mười tuổi.' } },
    { id: 'ky-thu', name: 'Người chơi cờ', icon: '♟️', intro: 'Khai cuộc, trung cuộc, tàn cuộc. Chỉ khác là quân cờ biết đổ mồ hôi.', order: ['bacthang', 'guard', 'ketthuc', 'luat', 'dai', 'batdau', 'thuatngu'],
      notes: { bacthang: 'Bốn bậc thang là bốn giai đoạn. Thí quân sớm thường là dại.', ketthuc: 'Vỗ tay là lật vua. Rồi bày lại ván mới.' } }
  ],
  close: { title: 'Lời kết: trở lại Denver', verb: 'xem', t: [
    '<p>Gần tám mươi năm trước đêm ấy, một võ sư Nhật tên Maeda, cao 1 mét 64, đặt chân tới Brazil. Từ thầy tới trò, một ý tưởng đi vòng quanh trái đất rồi mới vào cái lồng ở Denver.' + C('denver', '▸ 57 giây') + '</p>',
    '<p>Giờ bạn đã biết bốn bậc thang. Đi lại từ đầu, lần này đếm ba giây cùng trọng tài.' + C('danhnga', '▸ Bậc một') + '</p>',
    '<p>Người ta hay bảo môn này dạy cách thắng người to hơn. Tập lâu mới thấy nó dạy điều khác: ở dưới cùng, bị đè, khó thở, vẫn bình tĩnh tìm một khe hở bằng bàn tay. Có những ngày ngoài đời, tôi cần đúng bài học ấy.' + C('latnguoc', '▸ Từ dưới lên') + '</p>'
  ], challenge: [
    '<p>Nằm ngửa, co chân, đẩy hông ra sau như con tôm, đi hết chiều dài phòng. Mười lượt là biết hông mình yếu cỡ nào.</p>',
    '<p>Xem một trận, tắt bảng điểm, tự tính. Nhớ đếm đủ ba giây.</p>',
    '<p>Chọn một trận mà người thắng bằng siết đang bị dẫn điểm. Tìm giây phút người dẫn điểm bắt đầu chủ quan.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li><b>Không thử siết cổ, khóa khớp ở nhà</b>, kể cả đùa. Chỉ tập khi có thầy.</li><li>Vỗ sớm, buông ngay. Nghe tiếng “bụp” ở gối hay khuỷu thì dừng tập và đi khám.</li><li>Da nổi mẩn tròn, mụn mủ: nghỉ tới khi khỏi. Bệnh da lây rất nhanh trên thảm.</li></ul>',
  next: [
    ['Judo: kéo trước, ném sau', 'Người anh cả của môn này.'],
    ['Vật: ai ở dưới thì thua', 'Luật ngược hẳn, kỹ thuật thì họ hàng.'],
    ['Người lớn tuổi học ngã', 'Bài học đáng tiền nhất ở phòng võ.']
  ]
};
window.GUIDE.deep = {
  bacthang: [
    ['Cộng thử: một chuỗi trọn vẹn', '<div class="calc">Đánh ngã 2 + vượt chân 3 + cưỡi ngực 4 + lấy lưng 4 = <b>13</b>.<br>Lật từ dưới 2 + vượt 3 + cưỡi 4 = 9.<br>Vượt chân và leo thẳng lên cưỡi trong một mạch: vẫn 3 + 4 = 7, chỉ cần đếm ba giây ở vị trí cuối.</div>']
  ],
  dai: [
    ['Lịch sử: từ Kodokan tới Rio', '<p>Mitsuyo Maeda là đai đen judo của Kodokan, tới Brazil năm 1914. Carlos Gracie học judo từ năm 1917, theo gia đình kể thì học thẳng từ Maeda; có nhà nghiên cứu cho rằng phần lớn là từ một học trò của ông. Em trai Hélio nhỏ con, nên cả nhà dồn vào phần dưới sàn và đòn bẩy. Royce là con của Hélio.</p>']
  ],
  ketthuc: [
    ['Để ý: jujitsu ở Asiad là môn nào?', '<p>Asiad gọi là <b>ju-jitsu</b>, thi nội dung newaza theo luật của liên đoàn JJIF, gần giống BJJ nhưng không hệt. Ở Hàng Châu 2023, Phùng Thị Huệ mang về tấm đồng hạng 48 kg nữ, huy chương duy nhất của jujitsu Việt Nam kỳ đó. Năm 2026 đội Việt Nam được 12 vàng ở giải châu Á.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Brazil</b> và <b>Mỹ</b>. Ở châu Á có Các Tiểu vương quốc Ả Rập, nơi môn này được dạy trong trường học, rồi Nhật, Hàn Quốc, Kazakhstan.</p><p>Ở <b>Việt Nam</b>, các thành phố lớn đều có phòng tập, nhiều nơi có lớp cho nữ và trẻ em.</p>',
    '<p>Có nhiều liên đoàn song song: IBJJF tổ chức giải BJJ lớn nhất; JJIF là bên có mặt ở Asiad; ADCC là giải không mặc áo, hai năm một lần. Đọc tin “vô địch thế giới” thì nhìn xem của ai.</p>',
    '<p>Môn này chưa vào Olympic. Một lý do là khó xem với người ngoài: trận hay nhất nhìn qua ống kính có khi là hai người nằm yên. Ai hiểu thì nín thở, ai không hiểu thì chuyển kênh.</p>'
  ],
  events: [
    ['Vô địch châu Âu IBJJF', '13–23/1/2027', 'xem trang ibjjf.com', 'trang của IBJJF và kênh trực tuyến trả phí'],
    ['Vô địch thế giới IBJJF', '17–20/6/2027 (theo Elite Sports)', 'Long Beach, California, Mỹ', 'trang của IBJJF và kênh trực tuyến trả phí'],
    ['Vô địch thế giới, châu Á của JJIF', 'hằng năm', 'đổi nước chủ nhà', 'kênh YouTube của JJIF'],
    ['Giải quốc gia và giải mở', 'nhiều lần trong năm', 'Hà Nội, TP.HCM', 'đến xem trực tiếp']
  ]
};
})();
