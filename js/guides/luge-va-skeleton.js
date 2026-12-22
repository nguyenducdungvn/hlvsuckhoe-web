/* Nội dung bài "Luge và skeleton cho người mới: nằm yên mà lái" – khung ở js/guide.js, minh họa ở stage-luge-va-skeleton.js
   Viết 22/12/2026. Kết quả và thể thức theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'luge-va-skeleton-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: lượt cuối, lần thứ hai', t: [
    '<p>PyeongChang 2018. Janine Flock của Áo dẫn đầu skeleton nữ, còn một lượt. Chị trượt lượt ấy, rồi tụt xuống thứ tư. Hụt huy chương <b>hai phần trăm giây</b>.</p>',
    '<p>Cortina, 14/2/2026. Flock 36 tuổi, lại dẫn đầu, lại còn một lượt. Chị nằm sấp xuống, cằm sát băng, và lao đi.' + C('skeleton', 'Xem tư thế') + '</p>',
    '<p>57,28 giây. Bốn lượt của chị hơn kém nhau chưa tới sáu phần trăm giây. Lần này chị thắng, hơn người thứ nhì ba phần mười. Làm một việc nguy hiểm bốn lần <b>gần như y hệt nhau</b>: đó là cả môn thể thao này. Bài này nói họ làm bằng cách nào, khi chiếc xe không có tay lái.' + C('thang', 'Xem cách lái') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: gan dạ mà mềm', t: [
    '<p>Hơn 120 km/giờ, trên một tấm khung không to hơn cái mâm, cách băng vài phân. Mà nhìn kỹ thì người họ <b>thả lỏng</b>.' + C('skeleton', 'Skeleton') + C('luge', 'Luge') + '</p>',
    '<p>Gồng cứng thì xe nảy. Mềm thì xe ôm lấy băng. Vì thế trước giờ thi, bạn sẽ thấy họ nhắm mắt, đầu và tay đưa qua đưa lại: họ đang trượt trong trí nhớ, từng khúc cua một.</p>',
    '<p>Có một vẻ đẹp nữa, hơi buồn: gần như không ai thấy mặt họ. Mũ kín, mặt úp xuống. Chỉ khi tới đích, xe dừng, họ ngẩng lên tìm bảng giờ, lúc ấy mới có một con người.</p>'
  ] },
  blocks: {
    khac: { title: 'Hai môn khác nhau thế nào', t: [
      '<ul><li><b>Skeleton</b>: nằm sấp, đầu đi trước.' + C('skeleton', 'Xem') + '</li><li><b>Luge</b>: nằm ngửa, chân đi trước.' + C('luge', 'Xem') + '</li><li>Cả hai: ít giờ nhất thì thắng.</li></ul>',
      '<table class="mini"><tr><th></th><th>Skeleton</th><th>Luge</th></tr><tr><td>Lấy đà</td><td>chạy, nhảy lên xe</td><td>ngồi, giật tay, cào băng</td></tr><tr><td>Đo giờ tới</td><td>phần trăm giây</td><td>phần nghìn giây</td></tr><tr><td>Người trên xe</td><td>một</td><td>một hoặc hai</td></tr><tr><td>Lượt ở Olympic</td><td>bốn (đơn)</td><td>bốn (đơn)</td></tr></table>',
      '<p>Nhìn thì đầu đi trước đáng sợ hơn. Nhưng skeleton thường là môn <b>chậm nhất</b> trong ba môn trượt máng. Luge có lưỡi xe sắc và nhạy, nhanh hơn, khó giữ hơn. Hơn nhau ở luge có khi chỉ vài phần nghìn giây, ngắn hơn một cái chớp mắt hàng chục lần.</p>'
    ] },
    lai: { title: 'Lái bằng vai, gối, bắp chân', t: [
      '<p>Không có vô lăng. Muốn rẽ thì <b>ấn</b> người xuống một bên.' + C('trai', 'Rẽ trái') + C('phai', 'Rẽ phải') + '</p>',
      '<p>Skeleton: vai và gối làm khung thép xoắn đi. Luge: bắp chân ép vào hai cái càng cong ở mũi xe, vai phụ thêm. Chỉ một cái nghiêng đầu cũng đủ đổi hướng.' + C('luge', 'Xem luge') + '</p>',
      '<p>Lái nào cũng tốn: mỗi lần lưỡi xe cào băng là mất một chút tốc độ. Vì thế người giỏi lái <b>ít nhất có thể</b>.' + C('thang', 'Nằm yên') + ' Weston nói sau hai tấm vàng của mình: tôi gần như phải “chán ngắt” thì mới xong việc.</p>'
    ] },
    gio: { title: 'Cúi đầu xuống', t: [
      '<p>Ngẩng đầu lên nhìn đường là phản xạ của ai cũng có. Ở đây nó làm bạn chậm.' + C('ngang', 'Ngẩng đầu') + C('cui', 'Hạ đầu') + '</p>',
      '<p>Ở tốc độ ấy, không khí hãm xe mạnh hơn cả băng. Thêm một phần mười diện tích cản gió là mất vài phần mười giây mỗi lượt, đủ rơi từ vàng xuống ngoài bục.</p>',
      '<p>Nên họ học thuộc đường. Người ta đi bộ dọc theo máng, đếm nhịp, nhớ chỗ nào lực đè tới. Khi trượt thật, họ biết mình ở đâu nhờ <b>cảm giác nặng nhẹ</b> trên lưng hay trước ngực, không nhờ mắt.</p>'
    ] },
    dongdoi: { title: 'Cuộc đua đồng đội', t: [
      '<p>Năm 2026, skeleton lần đầu có nội dung <b>một nữ, một nam</b>: hai lượt cộng lại.' + C('hop', 'Xem chung kết') + '</p>',
      '<p>Xuất phát theo đèn: năm đèn đỏ lần lượt sáng, rồi tắt hết, như đua xe Công thức 1. Phản xạ chậm là mất giờ trước cả khi xe lăn. Người thứ hai phải chờ đường trống mới vào.</p>',
      '<p>Luge thì có <b>tiếp sức</b>: bốn xe của một nước, xe này tới đích, tay đập vào tấm bảng treo, cổng trên đỉnh mở cho xe sau. Đức lại thắng. Cũng ở Cortina, luge đôi nữ lần đầu có mặt, và người Ý lấy vàng ngay trên sân nhà, rồi thêm vàng đôi nam.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Ba con số: <b>giờ xuất phát</b>, <b>màu ở từng mốc</b>, <b>tốc độ cuối đường</b>. Xanh là hơn người đang dẫn.</p>',
      '<p>Nhìn chân và đầu. Chân quẹt băng, đầu nảy lên là có lỗi. Skeleton thì nhìn thêm quãng chạy lấy đà: ai chạy nhanh hơn chưa chắc nhảy lên xe êm hơn.' + C('skeleton', 'Xem') + '</p>',
      '<p>Chờ hai lượt sau. Ở lượt cuối, người dẫn đầu đi sau cùng, và ở đó tay nghề gặp nỗi sợ. Luge nữ ở Cortina: Merle Fräbel của Đức chỉ kém người dẫn đầu một chút, rồi va cả hai thành ngay đầu lượt ba, rơi xuống thứ hai mươi. Đồng đội Julia Taubitz thắng gần một giây, một khoảng cách rất hiếm ở môn này.' + C('hop', 'Một cú lội ngược dòng') + '</p>'
    ] },
    batdau: { title: 'Người thường thử được không', t: [
      '<p>Không tự thử trên dốc. Ở vài đường trượt nước ngoài có buổi cho người mới, xuất phát từ <b>lưng chừng</b> đường, có người dạy và đủ mũ, giáp.</p>',
      '<p>Việt Nam <b>từng có người thi</b> skeleton nữ, ở giải vô địch châu Á tháng 3/2023, PyeongChang. Chạy nhanh là lợi thế lớn khi chuyển sang môn này.</p>',
      '<p>Phần tập được ở nhà là <b>cổ</b>. Nằm sấp, nhấc đầu lên khỏi sàn chừng hai phân, giữ 15 giây × 4. Đó là việc họ phải làm trong một phút, với cái đầu nặng gấp bốn. Đau hay tê tay thì dừng.' + C('cui', 'Xem vị trí đầu') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Skeleton</b>: xe nằm sấp.' + C('skeleton', 'Xem') + '</li><li><b>Luge</b>: xe nằm ngửa.' + C('luge', 'Xem') + '</li><li><b>Slider</b>: người trượt.</li></ul>',
      '<ul><li><b>Doubles</b>: xe đôi.</li><li><b>Reaction start</b>: xuất phát theo đèn.' + C('hop', 'Xem') + '</li><li><b>Kufen</b>: càng cong ở mũi xe luge.</li><li><b>Spikes</b>: đinh ở giày hay ở đầu ngón tay.</li></ul>',
      '<ul><li><b>Oversteer</b>: lái quá tay.' + C('trai', 'Lái') + '</li><li><b>Pod</b>: tấm khuôn ôm người luge.</li><li><b>Saddle</b>: khung giữ người trên xe skeleton.</li><li><b>Track walk</b>: đi bộ xem đường trước khi trượt.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Người điên nằm sấp, người điên nằm ngửa. Tôi cần biết ai là ai.', order: ['khac', 'xem', 'dongdoi', 'lai', 'gio', 'batdau', 'thuatngu'],
      notes: { khac: 'Mẹo nhớ: skeleton thấy mũ trước, luge thấy đế giày trước.', xem: 'Nhìn màu xanh, đỏ là theo được ngay, chưa cần hiểu gì thêm.' } },
    { id: 'chay-xe', name: 'Người đi xe máy', icon: '🛵', intro: 'Vào cua thì nghiêng người. Hình như cũng một chuyện.', order: ['lai', 'gio', 'khac', 'xem', 'dongdoi', 'batdau', 'thuatngu'],
      notes: { lai: 'Đúng là một chuyện: thân người làm trước, tay chân theo sau.', gio: 'Cúi rạp trên xe máy cho nhanh thì xin đừng. Họ có máng băng, bạn thì có xe tải.' } },
    { id: 'hat', name: 'Người đi hát', icon: '🎤', intro: 'Lên sân khấu, tim đập, mà cổ phải mềm. Tôi biết việc đó.', order: ['lai', 'dongdoi', 'gio', 'xem', 'khac', 'batdau', 'thuatngu'],
      notes: { lai: 'Càng cố càng hỏng. Mềm là một thứ phải tập.', gio: 'Nhắm mắt mà đi hết cả bài trong đầu trước. Nghề nào biểu diễn cũng làm vậy.' } },
    { id: 'dong-ho', name: 'Thợ đồng hồ', icon: '⌚', intro: 'Phần nghìn giây. Cuối cùng cũng có môn đo đủ kỹ.', order: ['khac', 'dongdoi', 'xem', 'gio', 'lai', 'batdau', 'thuatngu'],
      notes: { khac: 'Ở 130 km/giờ, một phần nghìn giây là gần bốn phân. Vẫn thấy được bằng thước.', dongdoi: 'Bốn đội trong 0,29 giây. Cái đồng hồ làm việc vất vả hơn cả người.' } },
    { id: 'me-lo', name: 'Người mẹ hay lo', icon: '🫶', intro: 'Tôi chỉ muốn biết: có ai trông chừng họ không?', order: ['batdau', 'khac', 'lai', 'dongdoi', 'gio', 'xem', 'thuatngu'],
      notes: { batdau: 'Người mới luôn bắt đầu từ thấp, rồi lên cao dần. Không ai được đi thẳng lên đỉnh.', khac: 'Có mũ, có vách cao, có người trực ở từng khúc cua. Vẫn nguy hiểm, nhưng không liều.' } }
  ],
  close: { title: 'Lời kết: trở lại lượt cuối', verb: 'xem', t: [
    '<p>Thử tưởng tượng mình là người dẫn đầu, tám năm sau lần ấy. Nằm xuống, và hạ đầu.' + C('cui', '▸ Hạ đầu') + '</p>',
    '<p>Một ngày sau, trên cùng đường băng, Weston kém 0,3 giây mà lật lại được. Bốn năm trước ở Bắc Kinh, anh đứng thứ 15. Hai người, hai kiểu chờ.' + C('hop', '▸ Xem Weston') + '</p>',
    '<p>Flock không kể rằng mình đã làm điều gì phi thường ở lượt cuối. Bảng giờ cũng nói thế: 57,26 rồi 57,28. Chị làm đúng việc của mọi hôm. Chuyện cũ có khi không cần phải trả thù. Chỉ cần được làm lại, <b>và làm bình thường</b>.' + C('thang', '▸ Nằm yên') + '</p>'
  ], challenge: [
    '<p>Trên hình, chọn luge rồi rẽ trái, chọn skeleton rồi rẽ trái. Hai chấm vàng nằm khác nhau thế nào?</p>',
    '<p>Nằm ngửa, nhấc đầu lên một chút để nhìn mũi chân, giữ yên. Bao lâu thì cổ run? Người chơi luge giữ như vậy cả phút, trên băng.</p>',
    '<p>Nhắm mắt, đi trong đầu từ cửa nhà tới chỗ làm, bấm giờ. Rồi so với giờ đi thật. Trí nhớ của bạn bỏ sót những khúc cua nào?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự trượt đầu đi trước, dù là trên cỏ, cát hay cầu trượt nước. Chấn thương cổ xảy ra trong tích tắc và không sửa được.</li><li>Tập cổ: nhẹ, chậm, không giật. Có thoát vị đĩa đệm cổ, tê tay, chóng mặt thì hỏi bác sĩ trước.</li><li>Thử môn này ở nước ngoài: chỉ đi với cơ sở có người dạy, đủ mũ và giáp, và mua bảo hiểm có ghi môn này.</li><li>Sau khi va đầu mà đau đầu, buồn nôn, lơ mơ: ngừng chơi và đi khám ngay trong ngày.</li></ul>',
  next: [
    ['Xe trượt lòng máng', 'Cùng đường băng, thêm cái vỏ và ba người bạn.'],
    ['Trượt ván', 'Cũng lái bằng cách nghiêng người, nhưng đứng.'],
    ['Lướt sóng', 'Nằm sấp trên tấm ván trước khi đứng dậy.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Phép thử: ngẩng đầu mất bao nhiêu?', '<div class="calc">đường 1400 m, dốc 10% rồi 3%<br>người và xe 115 kg<br>cản gió 0,050 m² → chuẩn<br>cản gió 0,055 m² → chậm thêm khoảng 0,4 giây</div><p>Đây là mô phỏng với hệ số giả định, dùng để thấy cỡ độ lớn. Khoảng cách giữa vàng và bạc của Flock là 0,30 giây sau <b>bốn</b> lượt.</p>']
  ],
  dongdoi: [
    ['Số liệu: bốn đội đầu', '<table class="mini"><tr><th>Đội</th><th>Giờ</th></tr><tr><td>Anh: Stoecker, Weston</td><td>1:59,36</td></tr><tr><td>Đức: Kreher, Jungk</td><td>+0,17</td></tr><tr><td>Đức: Pfeifer, Grotheer</td><td>+0,18</td></tr><tr><td>Anh: Tarbit, Wyatt</td><td>+0,29</td></tr></table><p>Weston là người Anh đầu tiên giành hai huy chương trong một kỳ Olympic mùa đông. Cả hai đều vàng.</p>']
  ],
  khac: [
    ['Tranh luận: chiếc mũ ở Cortina', '<p>Vladyslav Heraskevych của Ukraina muốn thi với chiếc mũ mang tên “mũ tưởng niệm”. Ban tổ chức không cho, anh không đổi mũ, và bị loại. Chủ tịch Ủy ban Olympic quốc tế đã tới gặp để thuyết phục, nhưng không được.</p><p class="debate"><b>Phía giữ luật:</b> sân thi đấu phải để riêng khỏi mọi thông điệp, nếu không thì không biết dừng ở đâu. <b>Phía ủng hộ anh:</b> tưởng nhớ người đã mất không phải là khẩu hiệu chính trị. Chuyện này có lẽ sẽ còn được nhắc lâu hơn cả bảng xếp hạng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Luge</b>: Đức, Áo, Ý, Latvia, Mỹ. <b>Skeleton</b>: Anh, Đức, Áo, Hàn Quốc, Trung Quốc.</p>',
    '<p>Nước Anh không có đường trượt băng nào, chỉ có đường tập đẩy, mà lại là nước nhiều huy chương skeleton Olympic nhất. Họ tìm người chạy nhanh rồi dạy trượt.</p>',
    '<p>Đó là tin vui cho nước không có tuyết. <b>Việt Nam</b> cũng thử theo đường ấy, qua giải châu Á ở Hàn Quốc.</p>'
  ],
  events: [
    ['Vô địch thế giới skeleton', '15–28/2/2027', 'Lillehammer, Na Uy', 'kênh của IBSF, tùy bản quyền từng nước'],
    ['Vô địch thế giới luge', '5–7/2/2027', 'Innsbruck, Áo', 'kênh của FIL'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Dãy Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
