/* Nội dung bài "Kendo cho người mới" – khung ở js/guide.js, minh họa ở stage-kendo.js
   Viết 22/12/2026. Luật theo FIK và bản luật do Edinburgh Kendo dịch; Việt Nam theo VTV, vothuat.vn; giải thế giới theo Wikipedia, FIK. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'kendo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cái lớp dành cho trẻ con người khác', t: [
    '<p>Hà Nội, 1999. Có một lớp kendo mở cho con em người Nhật sống ở thành phố. Thầy Nhật, trò Nhật. Vài năm sau, mấy người Việt tới xin tập cùng.</p><p>Tháng 11/2025, ở Tam Chúc, Ninh Bình: gần <b>250</b> người của 23 câu lạc bộ ba miền dự giải vô địch quốc gia đầu tiên do Liên đoàn Kendo Việt Nam tổ chức.' + C('men', 'Một đòn vào đầu') + '</p>',
    '<p>Chủ tịch liên đoàn, ông Đỗ Trí Nhân, nói thẳng: trước đây kendo Việt Nam “chủ yếu mang tính phong trào, tự phát”. Hai mươi mấy năm, người trước dạy người sau, trong những phòng tập thuê theo giờ.</p>',
    '<p>Môn này có một điều luật lạ đến mức nghe xong ai cũng hỏi lại. Bạn đánh trúng, đánh đẹp, ba trọng tài đã phất cờ. Bạn giơ tay ăn mừng. Điểm bị <b>hủy</b>.' + C('anmung', 'Xem điểm bay mất') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chỗ trống trước tiếng hét', t: [
    '<p>Hai người mặc giáp xanh chàm, đầu kiếm tre chạm nhẹ vào nhau. Không ai động đậy. Rồi một tiếng hét, một tiếng dậm chân, một tiếng “chát”. Cả ba là <b>một</b> tiếng.' + C('men', 'Nghe') + '</p>',
    '<p>Người Nhật gọi là <i>ki – ken – tai</i>: khí, kiếm, thân cùng tới một lúc. Lệch nhau một chút thôi, tai bạn nghe được ngay, dù bạn chưa từng tập.</p>',
    '<p>Đánh xong họ chạy qua, quay lại, kiếm vẫn giơ. Đó là <b>zanshin</b>, cái tâm còn ở lại. Người ta không chấm cú đánh. Người ta chấm cả người đánh, trước, trong và sau.' + C('thieutam', 'Đánh rồi quay đi') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: hai điểm là thắng', t: [
      '<ul><li>Trận người lớn <b>5 phút</b>.</li><li>Ai được <b>hai điểm</b> trước thì thắng. Hết giờ mà ai có một điểm thì người ấy thắng.</li><li>Sân vuông hoặc chữ nhật, mỗi cạnh 9 – 11 mét, sàn gỗ, chân trần.</li><li>Ba trọng tài, mỗi người một cờ đỏ một cờ trắng. Hai cờ là có điểm.</li></ul>',
      '<p>Hòa thì đánh thêm, ai ghi trước thắng. Lỗi gồm bước ra ngoài, rơi kiếm, ngáng chân, xô đẩy, ghì nhau quá lâu mà không đánh. <b>Hai lỗi thành một điểm</b> cho đối thủ.</p>',
      '<p>Thi đồng đội thường năm người, đánh lần lượt, mỗi vị trí một tên: từ <i>senpo</i> mở màn tới <i>taisho</i> chốt. Người mở màn thua nhanh thì cả đội đổi chiến thuật. Vì vậy có người cả trận chỉ cần <b>không thua</b>, và không thua cho hay là một nghệ thuật.</p>'
    ] },
    dich: { title: 'Bốn chỗ được đánh', t: [
      '<ul><li><b>Men</b>: đầu.' + C('men', 'Xem') + '</li><li><b>Kote</b>: cổ tay.' + C('kote', 'Xem') + '</li><li><b>Do</b>: thân bên.' + C('do', 'Xem') + '</li><li><b>Tsuki</b>: đâm cổ, chỉ người lớn có đẳng cấp mới dùng.' + C('tsuki', 'Xem') + '</li></ul>',
      '<p>Đánh trúng chỗ khác không tính gì. Phải trúng bằng <b>một phần ba phía đầu</b> của thanh kiếm tre, và bằng đúng phía lưỡi. Vừa đánh vừa hô tên chỗ mình đánh.</p>',
      '<p>Kote nhanh nhất, men đẹp nhất, do cần gan nhất vì phải lách qua sát người đối thủ. Nhìn một người, bạn đoán được tính qua đòn họ chọn khi bị dồn. Và men vẫn là đòn được kính trọng nhất: đi thẳng, không giấu.' + C('do', 'Lách qua') + '</p>'
    ] },
    diem: { title: 'Một điểm cần năm thứ', t: [
      '<p>Trúng thôi chưa đủ. Trọng tài đòi: tinh thần dồn đủ, tư thế đúng, trúng đúng chỗ, bằng đúng phần kiếm đúng góc lưỡi, và <b>zanshin</b>.' + C('dudu', 'Đủ năm') + C('thieutam', 'Thiếu một') + '</p>',
      '<p>Sổ tay trọng tài của liên đoàn quốc tế viết rõ: sau cú đánh mà tỏ ra phấn khích quá mức một cách không đúng mực thì cú đánh coi như không hợp lệ.' + C('anmung', 'Ăn mừng') + '</p>',
      '<p>Nhiều người ở môn khác thấy điều này khắc nghiệt. Người kendo giải thích thế này: đối thủ vừa cho bạn cơ hội để giỏi hơn. Ăn mừng trước mặt họ là quên mất ai đã giúp mình. Bạn có thể không đồng ý. Nhưng thử một tháng, xem tính mình đổi đi đâu.</p>'
    ] },
    nhip: { title: 'Nhịp: đánh lúc họ định đánh', t: [
      '<p>Người mới đánh khi mình sẵn sàng. Người giỏi đánh khi <b>đối thủ</b> vừa khởi động.' + C('debana', 'Đánh chặn đầu') + '</p>',
      '<p>Có ba lúc vàng: khi họ vừa định đánh, khi họ vừa đánh hụt, và khi họ đang lùi. Cả ba đều là lúc tâm họ dính vào một việc.</p>',
      '<p>Làm sao biết họ định đánh? Mũi kiếm hạ xuống một phân, vai cứng lại, hơi thở dừng. Trước khi ra đòn, hai bên giành nhau <b>đường giữa</b> bằng cách ép nhẹ mũi kiếm. Ai mất đường giữa thì mọi cú đánh sau đó đều muộn. Phần lớn trận đấu là chuyện ấy, và máy quay không quay được.' + C('debana', 'Xem lại chậm') + '</p>'
    ] },
    do: { title: 'Bộ giáp và thanh tre', t: [
      '<p>Kiếm tập gọi là <b>shinai</b>: bốn thanh tre bó lại, dài tối đa 120 cm cho người lớn, chừng nửa ký. Nó mềm và biết cong, nên đánh vào giáp thì đau ít, kêu nhiều.</p>',
      '<ul><li><b>Men</b>: mũ có lưới sắt.</li><li><b>Kote</b>: găng dày.</li><li><b>Do</b>: giáp thân.</li><li><b>Tare</b>: giáp hông, có túi vải ghi tên và câu lạc bộ.</li></ul>',
      '<p>Kiểm tra shinai trước <b>mỗi</b> buổi: thanh tre nứt, xước dằm là cất ngay. Tai nạn nặng hiếm hoi của môn này tới từ mảnh tre gãy lọt qua lưới mũ. Người mới tập ba bốn tháng chưa cần mua giáp, đừng vội.</p>'
    ] },
    batdau: { title: 'Bắt đầu: chân trước, kiếm sau', t: [
      '<p>Tháng đầu chỉ có <b>chân</b>: chân phải trước, gót trái nhấc, trượt trên sàn mà đầu không nhấp nhô. Rồi vung kiếm, đếm to, hàng trăm lần.' + C('men', 'Nhìn bàn chân') + '</p>',
      '<ul><li>Có câu lạc bộ ở Hà Nội, TP.HCM, Đà Nẵng và nhiều tỉnh. Tới xem một buổi trước.</li><li>Buổi đầu mặc đồ thể thao, chân trần, mượn shinai.</li><li>Tuổi nào cũng tập được. Ở Nhật, người bảy mươi vẫn đấu với sinh viên, và hay thắng.</li></ul>',
      '<p>Đẳng cấp đi từ kyu tới dan, không có đai màu. Kỳ thi thực hành cao nhất là <b>bát đẳng</b>, nổi tiếng là một trong những kỳ thi khó đỗ nhất nước Nhật. Trước khi vào tập người ta ngồi yên một phút. Phút ấy tính vào buổi tập.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Shinai</b>: kiếm tre.</li><li><b>Bogu</b>: bộ giáp.</li><li><b>Hajime</b>, <b>yame</b>: bắt đầu, dừng.</li><li><b>Rei</b>: chào.</li></ul>',
      '<ul><li><b>Ippon</b>: một điểm.' + C('dudu', 'Xem') + '</li><li><b>Kiai</b>: tiếng hét dồn khí.</li><li><b>Kamae</b>: thế thủ.</li><li><b>Hansoku</b>: lỗi.</li></ul>',
      '<ul><li><b>Zanshin</b>: tâm còn ở lại sau đòn.</li><li><b>Debana</b>: đòn đánh đúng lúc đối thủ khởi động.' + C('debana', 'Xem') + '</li><li><b>Tsubazeriai</b>: hai chuôi kiếm ghì nhau.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lần đầu', icon: '🥢', intro: 'Tôi tới vì phim kiếm hiệp. Thầy bắt tôi đi bộ trượt chân suốt một giờ.', order: ['batdau', 'do', 'dich', 'luat', 'diem', 'nhip', 'thuatngu'],
      notes: { batdau: 'Phồng rộp chân trái là chuyện của tháng đầu. Dán băng, tập tiếp.', do: 'Shinai mượn của câu lạc bộ trước. Đừng mua katana trang trí trên mạng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con tôi nhút nhát. Hôm đầu tiên hét được một tiếng, tôi suýt khóc.', order: ['batdau', 'diem', 'do', 'luat', 'dich', 'nhip', 'thuatngu'],
      notes: { diem: 'Thắng mà không vênh, thua mà không xấu hổ. Tôi đóng tiền học vì điều này.', do: 'Hỏi thầy ai kiểm tra kiếm của trẻ trước mỗi buổi.' } },
    { id: 'vo-si', name: 'Người đi thi', icon: '🥋', intro: 'Năm phút. Có khi tôi chỉ vung kiếm bốn lần.', order: ['nhip', 'diem', 'dich', 'luat', 'do', 'batdau', 'thuatngu'],
      notes: { nhip: 'Tôi thắng bằng cách làm cho họ muốn đánh trước.', luat: 'Đừng để mất lỗi vì đứng sát vạch. Tôi đã thua một chung kết như vậy.' } },
    { id: 'dau-kiem', name: 'Người đấu kiếm', icon: '🤺', intro: 'Chúng tôi có đèn báo. Họ có ba người và ba lá cờ.', order: ['diem', 'luat', 'nhip', 'dich', 'do', 'batdau', 'thuatngu'],
      notes: { diem: 'Ở môn của tôi, trúng là trúng. Ở đây trúng mới là bắt đầu.', nhip: 'Chuyện nhịp thì hai bên hiểu nhau ngay, khỏi phiên dịch.' } },
    { id: 'lon-tuoi', name: 'Người ngoài năm mươi', icon: '🍵', intro: 'Con tôi bảo bố điên. Giờ nó đưa tôi đi tập.', order: ['nhip', 'batdau', 'dich', 'diem', 'do', 'luat', 'thuatngu'],
      notes: { nhip: 'Chân chậm đi thì mắt phải sớm hơn. Môn này chịu cho mình đổi như thế.', batdau: 'Khởi động gân gót thật kỹ. Gân gót là chỗ người lớn tuổi hay đứt nhất.' } }
  ],
  close: { title: 'Lời kết: trở lại sàn gỗ', verb: 'tập', t: [
    '<p>Từ một lớp cho trẻ con người khác, thành 250 người và 23 câu lạc bộ. Không ai trong số họ được trả tiền để làm việc đó.' + C('men', '▸ Một đòn vào đầu') + '</p>',
    '<p>Tháng 5/2027, giải vô địch thế giới lần thứ 20 diễn ra ở Tokyo. Bạn sẽ thấy người thắng cúi chào, lùi ra, và chỉ khi tháo mũ xong mới có người bật khóc.</p>',
    '<p>Có những niềm vui giữ lại được một lát thì sâu hơn. Họ không cấm vui. Họ chỉ xin bạn đợi tới khi người kia đã được chào.' + C('dudu', '▸ Đủ năm điều') + '</p>'
  ], challenge: [
    '<p>Bấm “Đủ”, “Quay lưng đi”, “Ăn mừng”. Cú đánh giống hệt nhau. Khác ở giây thứ mấy?</p>',
    '<p>Đứng chân phải trước, trượt tới lui năm mét, đầu đội một quyển sách mỏng. Rơi mấy lần?</p>',
    '<p>Hôm nay khi có tin vui, đợi mười giây rồi hãy nói ra. Để ý xem mười giây ấy có gì.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Kiểm tra shinai trước mỗi buổi. Nứt, tưa, có dằm thì bỏ.</li><li>Chưa mặc giáp thì không ai được đánh vào bạn.</li><li>Khởi động gân gót và bắp chân kỹ. Đứt gân gót là chấn thương nặng hay gặp ở người lớn tập kendo.</li><li>Nóng, mũ kín, tập nặng: uống nước đều, choáng thì tháo mũ ngồi xuống ngay.</li><li>Trúng đầu mà choáng, buồn nôn thì nghỉ và đi khám.</li></ul>',
  next: [
    ['Đấu kiếm Olympic', 'Ba loại kiếm, một ngọn đèn.'],
    ['Aikido: khi không ai muốn thắng', 'Cũng áo rộng, cũng cúi chào.'],
    ['Ngồi yên một phút', 'Bài tập trước mọi bài tập.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: một trận trong bảy dòng', '<table class="mini"><tr><td>Thời gian</td><td>5 phút, đánh thêm nếu hòa</td></tr><tr><td>Thắng</td><td>2 điểm trước</td></tr><tr><td>Sân</td><td>cạnh 9 – 11 m</td></tr><tr><td>Shinai người lớn</td><td>dài tối đa 120 cm, nặng khoảng nửa ký</td></tr><tr><td>Trọng tài</td><td>3 người, cần 2 cờ</td></tr></table>']
  ],
  diem: [
    ['Lịch sử: ngày đội Nhật thua', '<p>Giải vô địch thế giới có từ 1970. Đồng đội nam Nhật Bản chưa từng thua cho tới năm <b>2006</b>, khi họ gục trước đội Mỹ ở bán kết. Trận chung kết năm ấy là Mỹ gặp Hàn Quốc. Một môn đem dạy cho cả thế giới thì sớm muộn cũng có ngày học trò thắng thầy.</p>'],
    ['Tranh luận: có nên vào Olympic?', '<p class="debate"><b>Phía muốn:</b> thêm người biết, thêm tiền cho câu lạc bộ. <b>Phía không:</b> vào Olympic thì phải dễ hiểu, có đèn báo, có ăn mừng; và khi ấy còn gì là kendo. Cho tới nay, phía thứ hai vẫn đông hơn trong giới lãnh đạo môn này.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất là <b>Nhật Bản</b>, rồi <b>Hàn Quốc</b> (gọi là kumdo). Mạnh dần ở Mỹ, Pháp, Brazil, Đài Bắc Trung Hoa.</p>',
    '<p>Việt Nam từng có huy chương bạc đơn nam ở giải Đông Nam Á năm 2007 và nhiều lần sau đó. Liên đoàn Kendo Việt Nam ra mắt tháng 1/2025.</p>',
    '<p>Giải thế giới ba năm một lần. Năm 2024, cả bốn người đứng đầu đơn nam và cả bốn người đứng đầu đơn nữ đều là người Nhật. Giải toàn Nhật Bản ngày 3/11 hằng năm được truyền hình trực tiếp, và nhiều người coi nó còn khó thắng hơn giải thế giới.</p>'
  ],
  events: [
    ['Vô địch thế giới lần thứ 20', '27 – 30/5/2027', 'Nippon Budokan, Tokyo', 'kênh của ban tổ chức và FIK'],
    ['Vô địch toàn Nhật Bản', '3/11 hằng năm', 'Tokyo', 'NHK; trích đoạn trên YouTube'],
    ['Vô địch quốc gia Việt Nam', 'năm 2025 vào tháng 11; lịch 2027 chưa thấy công bố', 'theo năm', 'trang của Liên đoàn Kendo Việt Nam']
  ]
};
})();
