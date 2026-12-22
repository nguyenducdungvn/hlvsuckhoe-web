/* Nội dung bài "Tập vai" – khung ở js/guide.js, minh họa ở stage-tap-vai.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-vai-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cú đẩy bị khai tử', t: [
    '<p>Trước năm 1972, cử tạ Olympic có ba nội dung. Một trong ba là <b>đứng thẳng, đẩy tạ từ vai lên đầu</b>. Rồi các lực sĩ phát hiện: ngả lưng ra sau thì đẩy được nặng hơn. Mỗi năm họ ngả thêm một chút.' + C('munich', 'Xem họ ngả') + '</p><p>Sau Munich 1972, nội dung ấy bị bỏ hẳn. Trọng tài không ai thống nhất được thế nào là “ngả quá”.</p>',
    '<p>Tháng 4/1972, Vasily Alekseyev đẩy 236,5 kg, mức cao nhất trong lịch sử nội dung này. Luật ghi không được ngả “quá mức”. Bao nhiêu là quá mức thì mỗi người một ý, và một trọng tài từ năm 1964 đã gọi điều ấy là chỗ yếu của luật.' + C('munich', 'Từ thẳng tới ngả') + C('ngalung', 'Lỗi ấy ngày nay') + '</p>',
    '<p>Vì sao ngả lưng lại đẩy được nhiều hơn? Vì khi ngả, cú đẩy vai <b>biến thành cú đẩy ngực dốc</b>. Ngực trên nhảy vào làm. Nghĩa là câu chuyện khai tử một môn thi cũng là bài học đầu tiên về vai: tư thế quyết định cơ nào làm việc.' + C('dayvai', 'Đẩy thẳng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: khung của cả dáng người', t: [
    '<p>Áo sơ mi treo trên <b>vai</b>, không phải trên ngực hay bụng. Vai tròn và rộng thêm một chút là cả dáng người đổi, dù cân nặng y nguyên.' + C('nangngang', 'Bài cho bề ngang') + '</p>',
    '<p>Vai là khớp linh hoạt nhất cơ thể: ném, bơi, gãi lưng, với đồ trên cao, đều nhờ nó. Linh hoạt thì kém vững. Giữ cho nó vừa khỏe vừa êm là một nghề.</p>',
    '<p>Người thi thể hình gọi vai tròn là “nắp”, vì cơ úp lên đầu cánh tay như cái nắp nồi. Muốn tròn đều phải đủ ba mặt: trước, bên, sau. Mặt trước hầu như ai cũng thừa, mặt sau hầu như ai cũng thiếu.' + C('vaisau', 'Mặt sau') + '</p>'
  ] },
  blocks: {
    co: { title: 'Ba mặt của một bờ vai', t: [
      '<ul><li><b>Vai trước</b>: đưa tay ra trước. Đã làm ké trong mọi bài đẩy ngực.</li><li><b>Vai giữa</b>: đưa tay sang ngang. Cho bề rộng.' + C('nangngang', '▶') + '</li><li><b>Vai sau</b>: kéo tay ra sau. Hay bị quên nhất.' + C('vaisau', '▶') + '</li></ul>',
      '<p>Đo tín hiệu cơ ở 13 người, kết quả rất gọn: đẩy ngực gần như <b>không gọi</b> vai giữa và vai sau. Nâng tạ ngang gọi vai giữa nhiều nhất. Vậy nên chỉ đẩy ngực thôi thì vai sẽ lệch về trước.' + C('baphan', 'Xem bảng số') + '</p>',
      '<p>Dưới lớp cơ delta còn bốn cơ nhỏ gọi là chóp xoay, giữ đầu xương cánh tay nằm giữa ổ khớp. Chúng không làm vai to, nhưng khi mệt thì đầu xương trượt lên và cấn. Vì thế bài nặng cho vai nên đứng đầu buổi, không phải cuối.</p>'
    ] },
    bai: { title: 'Bốn bài là đủ', t: [
      '<ul><li><b>Đẩy vai</b> bằng tạ đơn, ngồi tựa lưng.' + C('dayvai', '▶') + '</li><li><b>Nâng tạ ngang</b>.' + C('nangngang', '▶') + '</li><li><b>Nâng cáp ngang</b>, thay cho tạ khi muốn đổi.' + C('nangcap', '▶') + '</li><li><b>Dang vai sau</b>.' + C('vaisau', '▶') + '</li></ul>',
      '<p>Đã đẩy ngực hai buổi một tuần thì vai trước gần đủ việc. Dành sức cho <b>nâng ngang và vai sau</b>. Hai bài này dùng tạ nhẹ, 12 tới 20 lần, nghỉ ngắn, làm cuối buổi cũng được.' + C('nangngang', 'Bên') + C('vaisau', 'Sau') + '</p>',
      '<p>Không cần bài “nâng tạ ra trước”. Không cần kéo tạ sát người lên cằm nếu vai bạn hay cấn: động tác ấy vừa giơ cao vừa xoay trong, đúng tổ hợp nhiều khớp vai không thích.</p>'
    ] },
    kythuat: { title: 'Rót hai ấm nước', t: [
      '<p>Nâng tạ ngang: cầm hai quả tạ nhẹ, khuỷu hơi gập. Nâng sang hai bên như đang <b>rót nước từ hai cái ấm</b>, tới ngang vai thì dừng. Hạ chậm.' + C('nangngang', 'Xem') + '</p>',
      '<p>Ba chi tiết đổi hẳn bài này: tay hơi chếch ra <b>trước</b> chừng 20 – 30 độ thay vì ngang tuyệt đối, khuỷu dẫn đường chứ không phải bàn tay, và cổ dài ra. Thấy vai chạm tai là cầu vai đã cướp việc.' + C('nhuncovai', 'Vai chạm tai') + '</p>',
      '<p>Với đẩy vai: ghế gần thẳng đứng, bụng gồng, khuỷu hơi trước thân. Đẩy tới khi tạ nằm trên khớp vai, tai lộ ra giữa hai cánh tay. Ghế ngả thêm mỗi nấc là nhường thêm việc cho ngực trên, như các lực sĩ năm 1972.' + C('dayvai', 'Đường thẳng') + '</p>'
    ] },
    loi: { title: 'Ba lỗi hay gặp', t: [
      '<ul><li><b>Ngả lưng để đẩy.</b> Đau thắt lưng.' + C('ngalung', 'Xem') + '</li><li><b>Nâng quá cao, nhún cổ.</b>' + C('nhuncovai', 'Xem') + '</li><li><b>Vung tạ.</b> Hông làm hộ vai.' + C('vungta', 'Xem') + '</li></ul>',
      '<p>Nâng ngang với 4 kg làm đúng khó hơn 10 kg làm bằng đà. Thử ngồi xuống ghế mà nâng: hông hết đường giúp. Mức tạ còn lại chính là mức thật của vai bạn.' + C('vungta', 'Có đà') + C('nangngang', 'Không đà') + '</p>',
      '<p>Vì sao tạ nhẹ mà nặng thế? Tay duỗi ngang là cánh tay đòn dài nhất của cơ thể. Quả tạ 5 kg cách khớp vai 60 cm đòi hỏi cơ delta, vốn bám cách khớp vài xăng-ti-mét, một lực gấp hàng chục lần.</p>'
    ] },
    taca: { title: 'Tạ đơn hay cáp?', t: [
      '<p>Thứ nào trống thì dùng thứ đó. 24 người nâng một tay bằng tạ, một tay bằng cáp suốt tám tuần. Hai bên vai to lên <b>như nhau</b>.' + C('tadonhaycap', 'Xem kết quả') + '</p>',
      '<p>Tạ đơn nặng nhất ở trên cao, gần như nhẹ tênh lúc tay buông. Cáp thì căng ngay từ dưới. Trên giấy, cáp có vẻ hơn. Trong thực tế, đo ra không thấy khác.' + C('nangcap', 'Cáp') + C('nangngang', 'Tạ') + '</p>',
      '<p>Thí nghiệm ấy là bài học về cách đọc lời khuyên: “căng đều suốt đường đi” nghe rất hợp lý, nhưng <b>hợp lý chưa phải là đo được</b>. Larsen và cộng sự (2025) dùng cách so chắc tay: mỗi người là đối chứng của chính mình.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Hai buổi một tuần: buổi đầu <b>đẩy vai</b>, buổi nào cũng thêm 2 – 3 hiệp <b>nâng ngang</b> hoặc <b>vai sau</b>.' + C('dayvai', 'Đẩy') + C('vaisau', 'Vai sau') + '</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, cả ba mặt vai cộng lại nhận chừng 10 hiệp mỗi tuần lúc đầu, 15 hiệp ở tuần 3 – 5, 17 hiệp ở tuần 7 – 11. Số nghe nhiều vì đã tính cả phần vai làm ké khi đẩy ngực và chèo.</p>',
      '<p>Thêm tạ cho nâng ngang rất khó: từ 5 lên 6 kg là tăng 20%. Hãy leo bằng số lần, 12 lên 20, rồi mới đổi quả tạ. Hoặc kẹp thêm miếng nam châm 0,5 kg. Đây là bài mà sự kiên nhẫn thắng mức tạ.</p>'
    ] },
    dau: { title: 'Vai kêu, vai đau', t: [
      '<p>Vai <b>kêu lục cục mà không đau</b> thường không sao. Vai <b>đau nhói</b> khi giơ tay thì dừng bài đó lại, đừng tập xuyên qua cơn đau.</p><p>Thử đổi: tạ đơn thay thanh đòn, lòng bàn tay quay vào nhau, dừng ở ngang tai.' + C('dayvai', 'Tạ đơn') + '</p>',
      '<p>Khởi động cho vai mất ba phút: xoay tay vòng nhỏ tới vòng lớn, kéo dây chun ngang ngực 15 cái, rồi hai hiệp nhẹ của chính bài sắp tập. Vai lạnh mà vào tạ nặng ngay là cách nhanh nhất để nghỉ một tháng.</p>',
      '<p>Đau vai khi tập tạ thường là chuyện quá tải gân, nghĩa là tăng quá nhanh hơn là một động tác “cấm”. Giảm số hiệp đẩy còn một nửa trong hai tuần, giữ các bài kéo, rồi tăng lại từ từ là bước đầu hợp lý. Không đỡ thì cần người khám.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cầu vai</b>: khối cơ từ cổ xuống vai.</li><li><b>Vai sau</b>: phần cơ vai nhìn thấy từ phía lưng.</li><li><b>Cáp</b>: dây kéo gắn với chồng tạ trong máy.</li></ul>',
      '<ul><li><b>Nâng ngang</b> (lateral raise): đưa tạ sang hai bên.</li><li><b>Chóp xoay</b>: bốn cơ nhỏ giữ khớp vai.</li><li><b>Điện cơ</b>: đo tín hiệu cơ khi gồng.</li></ul>',
      '<ul><li><b>Delta</b> (deltoid): cơ vai, ba bó trước, giữa, sau.</li><li><b>Mặt phẳng bả vai</b>: hướng chếch ra trước 20 – 30 độ so với ngang người.</li><li><b>%MVIC</b>: tín hiệu cơ so với lúc gồng tối đa.</li><li><b>Clean and press</b>: tên nội dung cử tạ đã bỏ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'gay', name: 'Người vai hẹp', icon: '👔', intro: 'Áo sơ mi nào tôi mặc cũng xuôi xuống. Tôi muốn hai cái vai biết giữ cái áo.', order: ['co', 'bai', 'kythuat', 'lich', 'loi', 'taca', 'dau', 'thuatngu'], notes: { co: 'Xương đòn dài ngắn là trời cho. Vai giữa dày lên là phần của bạn.', lich: 'Nâng ngang mỗi buổi tập thân trên, đừng dồn vào một ngày.' } },
    { id: 'kho-chiu', name: 'Người vai hay kêu', icon: '🩹', intro: 'Giơ tay lấy đồ trên tủ là vai tôi kêu. Tôi có nên tập vai không?', order: ['dau', 'loi', 'kythuat', 'co', 'bai', 'taca', 'lich', 'thuatngu'], notes: { dau: 'Kêu mà không đau thì tập được. Đau thì khám trước.', bai: 'Bắt đầu từ vai sau và nâng ngang tới dưới ngang vai.' } },
    { id: 'the-thao', name: 'Người chơi cầu lông, bóng chuyền', icon: '🏸', intro: 'Tôi vung tay qua đầu cả trăm lần mỗi buổi. Vai tôi cần khỏe, chứ không cần to.', order: ['co', 'dau', 'bai', 'lich', 'kythuat', 'taca', 'loi', 'thuatngu'], notes: { bai: 'Ưu tiên vai sau và các bài kéo. Hôm có trận thì bỏ đẩy vai.', dau: 'Đừng tập vai nặng ngay hôm trước ngày thi đấu.' } },
    { id: 'nha', name: 'Người tập ở nhà', icon: '🏠', intro: 'Tôi có hai chai nước 1,5 lít. Vai có cần nhiều hơn không?', order: ['kythuat', 'bai', 'loi', 'lich', 'taca', 'co', 'dau', 'thuatngu'], notes: { kythuat: 'Hai chai nước là đủ để học nâng ngang. Làm tới 20 lần sẽ hiểu.', bai: 'Đẩy vai có thể thay bằng chống đẩy mông cao, đầu chúi xuống.' } },
    { id: 'su', name: 'Người thích chuyện cũ', icon: '📜', intro: 'Một môn thi biến mất vì không ai định nghĩa nổi chữ “quá mức”. Kể tiếp đi.', order: ['loi', 'kythuat', 'taca', 'co', 'bai', 'lich', 'dau', 'thuatngu'], notes: { loi: 'Lỗi số một của phòng tập hôm nay chính là kỹ thuật của năm 1972.', taca: 'Tạ hay cáp cũng là một “ai cũng biết” đã được đem ra đo.' } }
  ],
  close: { title: 'Lời kết: đứng thẳng mà đẩy', verb: 'tập', t: [
    '<p>Các lực sĩ năm 1972 ngả ra sau để nâng thêm vài ki-lô, và mất cả môn thi. Bạn đứng thẳng, nâng nhẹ hơn một chút, và giữ được cái vai.' + C('dayvai', '▸ Đẩy thẳng') + '</p>',
    '<p>Đẩy một bài, nâng ngang một bài, vai sau một bài. Ấm nước rót từ từ thôi.' + C('nangngang', '▸ Rót hai ấm nước') + '</p>',
    '<p>Khi luật không đo được thì người ta lách. Khi giáo án không ghi tư thế thì chính bạn cũng lách, từng chút một, mà không hay. Ghi thêm một dòng trong sổ: “lưng thẳng”.' + C('munich', '▸ Xem lại cú ngả') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: cầm hai chai nước đầy, nâng sang ngang tới ngang vai, 15 lần, thật chậm. Đếm xem tới lần thứ mấy thì vai nóng lên.</p>',
    '<p>Ngồi xuống ghế nâng ngang với mức tạ bạn vẫn dùng khi đứng. Được bao nhiêu lần? Chênh lệch chính là phần hông đã làm hộ.</p>',
    '<p>Đếm số hiệp trong tuần của bạn cho ba mặt vai: đẩy ngực tính nửa cho vai trước, chèo tính nửa cho vai sau. Mặt nào dưới 6 hiệp?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Đau vai về đêm, không giơ nổi tay, hoặc yếu hẳn sau một lần ngã hay nâng nặng: đi khám, có thể rách gân.</li><li>Từng trật khớp vai: hỏi bác sĩ trước khi đẩy tạ qua đầu.</li><li>Đau vai trái kèm tức ngực, khó thở, vã mồ hôi: gọi 115.</li><li>Đẩy tạ qua đầu làm huyết áp tăng trong chốc lát. Huyết áp cao chưa ổn thì dùng tạ nhẹ, thở ra khi đẩy.</li></ul>',
  next: [['Vai cho người chơi cầu lông', 'Mười phút, hai buổi một tuần.'], ['Trồng chuối và chống đẩy vai', 'Vai khỏe không cần tạ.'], ['Cử tạ Olympic còn lại gì sau 1972?', 'Cử giật và cử đẩy.']]
};
window.GUIDE.deep = {
  loi: [['Cơ chế: quả tạ 5 kg nặng bao nhiêu với vai?', '<div class="calc">Mô-men do tạ: 5 × 9,81 × 0,60 ≈ 29 N·m.<br>Do cánh tay (chừng 3,5 kg, trọng tâm cách vai 0,28 m): ≈ 10 N·m.<br>Cộng lại: ≈ 39 N·m.<br>Cơ delta kéo với cánh tay đòn chừng 3 cm: 39 / 0,03 ≈ 1.300 N, bằng sức nặng của khoảng 130 kg.</div><p>Số đo cơ thể là giá trị ước lượng. Cấp độ thì đúng: tạ nhẹ, cơ không nhẹ.</p>']],
  co: [['Số liệu: bài nào gọi phần nào?', '<table class="mini"><tr><th>Bài</th><th>Trước</th><th>Giữa</th><th>Sau</th></tr><tr><td>Đẩy vai</td><td>33,3</td><td>27,9</td><td>11,4</td></tr><tr><td>Nâng ngang</td><td>21,2</td><td>30,3</td><td>24,0</td></tr><tr><td>Đẩy ngực</td><td>21,4</td><td>5,0</td><td>3,5</td></tr><tr><td>Ép ngực</td><td>18,8</td><td>3,4</td><td>2,5</td></tr></table><p>% mức gồng tối đa, 13 nam. Campos và cộng sự, 2020.</p>']],
  kythuat: [['Lịch sử: chữ “quá mức”', '<p>Năm 1964, một trọng tài quốc tế viết rằng câu “không ngả quá mức” là điểm yếu của luật, vì mỗi người hiểu một khác. Tám năm sau, thay vì định nghĩa lại, người ta bỏ luôn nội dung. Cử tạ từ đó chỉ còn cử giật và cử đẩy. Xem <a href="cu-ta-cho-nguoi-moi.html">bài Cử tạ</a>.</p>']],
  lich: [['Tranh luận: có cần đẩy vai không?', '<p class="debate"><b>Không cần:</b> vai trước đã đủ việc nhờ đẩy ngực, thời gian ấy để nâng ngang. <b>Nên có:</b> đẩy vai gọi cả vai giữa gần bằng nâng ngang, và là sức thật khi cất đồ lên cao. Ít thời gian thì theo ý đầu. Có bốn buổi một tuần thì giữ một bài đẩy.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Muốn thấy vai đẹp thì xem <b>thể hình</b>. Muốn thấy vai khỏe thì xem <b>strongman</b>: họ đẩy cả khúc gỗ qua đầu.</p>', '<p>Cú đẩy đứng bị cử tạ bỏ rơi năm 1972 vẫn sống ở các giải strongman tại Anh, Iceland, Mỹ và ở mọi phòng tập. Khúc gỗ, quả tạ đơn khổng lồ, thanh trục xe: thứ gì cũng đẩy.</p>', '<p>Ở thể hình, hạng <b>men’s physique</b> chấm rất nặng phần vai và eo, vì thí sinh mặc quần dài tới gối. Đó là nơi bài nâng ngang có giá nhất. Các hạng có ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
