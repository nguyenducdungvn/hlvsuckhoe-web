/* Nội dung bài "Yoyo cho người mới: ba phút ở Himeji" – khung ở js/guide.js, minh họa ở stage-yoyo.js
   Viết 22/12/2026. Kết quả giải thế giới theo YoYoExpert, YoYo Archive; lịch sử theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'yoyo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: lần thứ tư liên tiếp', t: [
    '<p>Himeji, Nhật Bản, tháng 8/2026, giải yoyo thế giới. Mir Kim, người Hàn Quốc, bước ra với một quả yoyo và một bản nhạc. Ba phút sau, Mir Kim là nhà vô địch thế giới <b>lần thứ tư liên tiếp</b>.' + C('mir', 'Xem sân khấu') + '</p><p>Còn quả yoyo hồi nhỏ của bạn thì xuống được, và không chịu lên.</p>',
    '<p>2023 ở Osaka, 2024 ở Cleveland, 2025 ở Praha, 2026 ở Himeji. Bốn thành phố, một người đứng nhất nội dung chính.' + C('mir', 'Xem lại') + ' Ở năm 2026, bài diễn được chấm 98,1 điểm.</p>',
    '<p>Điều lạ là quả yoyo thi đấu <b>không tự leo lên tay</b>. Giật bao nhiêu nó cũng quay tít dưới kia. Hiểu vì sao người ta cố ý làm ra một quả yoyo “hỏng” như thế là hiểu cả môn này.' + C('thu', 'Xem cách nó về tay') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một sợi dây, và những hình không ở lại', t: [
    '<p>Yoyo ngủ ở cuối dây. Hai bàn tay luồn vào, sợi dây thành cái nôi, thành ngôi sao, thành tháp. Rồi buông ra, mất sạch.' + C('noi', 'Xích đu em bé') + '</p>',
    '<p>Người giỏi không làm nhanh, họ làm <b>đúng nhịp</b>. Tiếng trống rơi vào đúng lúc quả yoyo đáp xuống dây. Một cú đáp nhỏ bằng hạt gạo mà cả rạp thở ra.</p>',
    '<p>Môn này đẹp kiểu của người ngồi một mình trong phòng tập ba trăm lần cho một động tác dài hai giây. Khán giả thấy hai giây. Người chơi nhớ ba trăm lần kia.' + C('a1', 'Xem các nội dung thi') + '</p>'
  ] },
  blocks: {
    ngu: { title: 'Ba việc đầu tiên: ném, ngủ, thu', t: [
      '<ol><li><b>Ném</b>: gập tay như khoe bắp, thả xuống qua lưng bàn tay.' + C('len', 'Xem') + '</li><li><b>Ngủ</b>: tới cuối dây thì để yên tay, đừng giật.' + C('ngu', 'Xem') + '</li><li><b>Thu</b>: giật nhẹ cho nó lên.</li></ol>',
      '<p>Quả không ngủ thường vì tay ném nhẹ quá, hoặc giật theo phản xạ. Tập ném mạnh, thẳng, rồi <b>hạ tay theo</b> một chút lúc hết dây để đỡ cú nảy.</p><p>Quả bị nghiêng dần rồi cọ dây là do ném lệch cổ tay. Đứng trước gương, nhìn nó đi thẳng một đường.</p>',
      '<p>Loại thi đấu phải thu bằng động tác <b>bó dây</b> (bind): gấp một đoạn dây rồi nhét vào khe. Khe kẹp lấy dây, thế là nó cuốn lên.' + C('thu', 'Xem bó dây') + ' Tập động tác này khi yoyo còn quay mạnh, vì lúc sắp dừng nó không đủ sức leo.</p>'
    ] },
    truc: { title: 'Vì sao nó ngủ được', t: [
      '<p>Dây không buộc cứng vào trục, nó chỉ <b>vòng lỏng</b> quanh trục. Vì vậy trục quay được bên trong cái vòng ấy.' + C('go', 'Trục liền') + '</p><p>Quả có <b>bạc đạn</b> thì trơn hơn nhiều, ngủ rất lâu.' + C('bi', 'Bạc đạn') + '</p>',
      '<ul><li>Trục liền: ngủ chừng 10 đến 20 giây.</li><li>Bạc đạn: từ một tới bốn phút.</li></ul><p>Muốn ngủ lâu thì khối lượng dồn ra <b>vành</b>, như bánh đà. Nhìn quả thi đấu: giữa mỏng, vành dày.' + C('bi', 'Nhìn khe') + '</p>',
      '<p>Kỷ lục ngủ được ghi nhận năm 2012 là <b>30 phút 28 giây</b>. Ném lên bếp nồi cơm, quay lại vẫn còn quay. Trơn quá cũng có cái giá: dây không đủ bám để kéo quả lên, nên mới phải bó dây. Dễ ngủ và dễ về là hai thứ khó được cùng lúc.' + C('thu', 'Xem lại') + '</p>'
    ] },
    tro: { title: 'Ba trò đầu tiên', t: [
      '<ul><li><b>Dắt chó đi dạo</b>: ngủ, hạ chạm sàn, đi theo.' + C('cho', 'Xem') + '</li><li><b>Xích đu em bé</b>: căng dây thành nôi.' + C('noi', 'Xem') + '</li><li><b>Vòng quanh thế giới</b>: quay cả vòng lớn.' + C('vong', 'Xem') + '</li></ul>',
      '<p>Làm xích đu trước <b>khi chưa quay</b>: cầm quả treo yên, tập gấp dây tay không mười lần. Thuộc hình rồi mới ném. Hầu hết trò khó đều tập được kiểu này.</p><p>Vòng quanh thế giới cần hai mét trống, và một cái dây mới.</p>',
      '<p>Bước qua cửa kế tiếp là <b>đáp lên dây</b> (trapeze): quả vòng qua ngón trỏ tay kia rồi đáp đúng lên sợi dây. Từ đó mọi trò 1A mở ra. Người tập đều mỗi ngày nửa tiếng thường tới được đây trong vài tuần.' + C('noi', 'Quay lại xích đu') + '</p>'
    ] },
    chon: { title: 'Mua quả nào', t: [
      '<p>Người mới mua loại <b>có thể giật lên</b> (responsive), trục bạc đạn hẹp. Đừng mua ngay loại thi đấu, bạn sẽ tưởng nó hỏng.</p><p>Dây dài tới rốn là vừa.' + C('ngu', 'Xem dây') + '</p>',
      '<p>Nhiều bộ bán kèm hai bạc đạn: một hẹp để giật, một rộng để chơi trò. Mua một quả, dùng được cả năm. Dây là đồ tiêu hao, thay khi xơ hoặc mỗi tuần nếu chơi nhiều. Mua hẳn gói vài chục sợi.</p>',
      '<p>Dây xoắn dần theo cách ném, chặt quá thì quả tự nhảy lên, lỏng quá thì không về. Thỉnh thoảng thả quả treo lủng lẳng cho dây tự xả. Bạc đạn bẩn thì rửa bằng dung môi, để khô; nhỏ dầu nhiều quá lại làm nó bám.' + C('bi', 'Nhìn bạc đạn') + '</p>'
    ] },
    thi: { title: 'Năm nội dung thi', t: [
      '<ul><li><b>1A</b>: một quả, trò với dây.' + C('a1', 'Xem') + '</li><li><b>2A</b>: hai quả, quay liên tục.' + C('a2', 'Xem') + '</li><li><b>3A</b>: hai quả ngủ dài.' + C('a3', 'Xem') + '</li><li><b>4A</b>: quả rời hẳn dây.' + C('a4', 'Xem') + '</li><li><b>5A</b>: đầu dây gắn vật nặng thay vì ngón tay.' + C('a5', 'Xem') + '</li></ul>',
      '<p>Bài chung kết dài ba phút. Khoảng 60% điểm là kỹ thuật, trọng tài bấm máy đếm từng động tác. 40% là trình diễn: nhạc, dàn dựng, làm chủ sân.</p><p>Quả dừng quay bị trừ 1, phải đổi quả trừ 3, đứt dây trừ 5.</p>',
      '<p>Vì vậy người thi để sẵn vài quả cùng loại trên bàn. Dây rối thì vứt sang bên, chụp quả mới, tiếp tục đúng nhịp nhạc. Người thắng 2026 các nội dung còn lại: Chun Hay Chan (2A), Tomoya Kurita (3A), Koyo Hashimoto (4A), Jihoo Lee (5A).' + C('a4', 'Xem 4A') + '</p>'
    ] },
    su: { title: 'Từ bình gốm Hy Lạp tới Santa Barbara', t: [
      '<p>Một chiếc bình Hy Lạp khoảng năm 440 trước Công nguyên vẽ một cậu bé chơi yoyo. Món này già hơn hầu hết các đồ chơi trong nhà bạn, cộng lại.</p>',
      '<p>Cơn sốt hiện đại tới từ <b>Philippines</b>. Pedro Flores mở xưởng ở Santa Barbara, Mỹ, năm 1928. Tháng 11/1929, các xưởng làm tới 300.000 quả mỗi ngày. Ông Duncan mua lại, và cái tên ấy thành tên hãng ai cũng biết.</p>',
      '<p>Chữ “yo-yo” đến từ tiếng Ilocano của Philippines. Còn chuyện yoyo từng là <b>vũ khí</b> của thợ săn Philippines thì không có bằng chứng, nhiều khả năng do quảng cáo thêu dệt. Nghe hay thật, nhưng cứ thử săn con gì bằng quả yoyo rồi biết.' + C('go', 'Quả ngày xưa') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Ngủ</b> (sleeper): quay ở cuối dây.' + C('ngu', 'Xem') + '</li><li><b>Trục</b>: thanh nối hai nửa.</li><li><b>Khe</b>: chỗ dây nằm.</li><li><b>Bạc đạn</b>: vòng bi quanh trục.</li></ul>',
      '<ul><li><b>Responsive</b>: giật là lên.' + C('len', 'Xem') + '</li><li><b>Unresponsive</b>: phải bó dây.' + C('thu', 'Xem') + '</li><li><b>Mount</b>: thế đáp lên dây.</li><li><b>Counterweight</b>: vật nặng của 5A.</li></ul>',
      '<ul><li><b>Tech</b>: chuỗi động tác dày đặc trong lòng dây.</li><li><b>Grind</b>: cho quả quay trên da hoặc áo.</li><li><b>Regeneration</b>: nạp lại lực quay mà không thu về tay.</li><li><b>Clicker</b>: máy bấm đếm của trọng tài.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🪀', intro: 'Tôi ném xuống. Nó nằm đó. Chúng tôi nhìn nhau.', order: ['ngu', 'chon', 'tro', 'truc', 'thi', 'su', 'thuatngu'],
      notes: { ngu: 'Ném được một cú thẳng là qua nửa chặng rồi.', chon: 'Hỏi người bán đúng một câu: quả này giật có lên không?' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👦', intro: 'Con đòi mua. Tôi mua hai quả. Quả thứ hai không phải cho con.', order: ['chon', 'ngu', 'tro', 'su', 'truc', 'thi', 'thuatngu'],
      notes: { chon: 'Cắt dây theo chiều cao của con, đừng để dây dài của người lớn.', tro: 'Vòng quanh thế giới chỉ chơi ngoài sân. Đèn trần nhà tôi có thể làm chứng.' } },
    { id: 'thap-nien-90', name: 'Người từng chơi hồi nhỏ', icon: '📼', intro: 'Hồi lớp năm tôi là số một xóm. Để coi còn nhớ không.', order: ['tro', 'truc', 'chon', 'ngu', 'thi', 'su', 'thuatngu'],
      notes: { truc: 'Không phải bạn chơi kém đi. Quả yoyo đã đổi hẳn.', tro: 'Dắt chó đi dạo vẫn ăn tiền trước mặt trẻ con.' } },
    { id: 'vat-ly', name: 'Người thích vật lý', icon: '🌀', intro: 'Một bánh đà treo trên một sợi dây có ma sát thay đổi được. Tuyệt.', order: ['truc', 'ngu', 'chon', 'tro', 'thi', 'su', 'thuatngu'],
      notes: { truc: 'Quả quay nhanh thì khó nghiêng, y như bánh xe đạp đang chạy.', ngu: 'Lúc rơi, phần lớn năng lượng biến thành quay chứ không phải tốc độ.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '🎶', intro: 'Tôi không biết trò đó tên gì. Tôi chỉ biết mình vừa quên uống nước.', order: ['thi', 'tro', 'truc', 'su', 'ngu', 'chon', 'thuatngu'],
      notes: { thi: 'Mới xem thì chọn 4A: quả yoyo bay khỏi dây, ai cũng hiểu là khó.', tro: 'Biết ba trò này là nhận ra được cái nền của mọi bài thi.' } }
  ],
  close: { title: 'Lời kết: trở lại Himeji', verb: 'ném', t: [
    '<p>Xem lại bài diễn. Lần này bạn biết quả yoyo đang ngủ, và nó sẽ không tự về.' + C('mir', '▸ Ba phút ở Himeji') + '</p>',
    '<p>Bốn năm liền đứng nhất nghĩa là bốn năm liền phải có bài mới. Khán giả nhớ bài cũ rất kỹ, và đối thủ còn nhớ kỹ hơn.' + C('mir', '▸ Xem lại') + '</p>',
    '<p>Một món đồ chơi xuống rồi lên, trẻ con chán trong mười phút. Có người thấy trong đó đủ chuyện để làm cả đời. Khác nhau có lẽ chỉ ở chỗ: cú ném thứ mười một.' + C('ngu', '▸ Ném lại') + '</p>'
  ], challenge: [
    '<p>So quả trục liền với quả bạc đạn trên hình. Quả nào ngủ lâu hơn, và mất đi điều gì?</p>',
    '<p>Với quả thật: ném cho ngủ 10 giây rồi giật lên, mười lần liền. Được mấy lần?</p>',
    '<p>Học xích đu em bé tới khi làm được năm lần liền. Rồi làm lại, đúng nhịp một bài hát bạn thích.</p>'
  ] },
  warn: '<p><b>Chơi cho an toàn</b></p><ul><li>Dang tay quay một vòng, không chạm ai mới bắt đầu. Đứng xa kính, ti vi và đầu em bé.</li><li>Dây xơ là dây sắp đứt. Quả kim loại văng ra ở cuối dây rất đau. Quả kim loại không dành cho trẻ nhỏ.</li><li>Dây đeo ngón giữa, nằm giữa khớp một và khớp hai. Ngón tím hay tê thì nới ra ngay.</li><li>Tập trò khó gần mặt thì đeo kính.</li></ul>',
  next: [
    ['Đáp lên dây trong bảy ngày', 'Mỗi ngày một động tác, mười lăm phút.'],
    ['Kendama', 'Người anh em bằng gỗ của Nhật Bản.'],
    ['Rubik', 'Thêm một món bỏ túi khiến người ta quên giờ ngủ.']
  ]
};
window.GUIDE.deep = {
  truc: [
    ['Cơ chế: năng lượng nằm ở đâu', '<div class="calc">giả định: quả 65 g, quay 5.000 vòng/phút<br>mô men quán tính khoảng 4 × 10⁻⁵ kg·m²<br>năng lượng quay ≈ ½ × 4 × 10⁻⁵ × 524² ≈ 5,5 J<br>rơi 1 mét chỉ cho 0,065 × 9,81 × 1 ≈ 0,6 J</div><p>Gần hết sức quay tới từ <b>cú ném</b>, không phải từ trọng lực. Thả nhẹ cho nó rơi thì chỉ ngủ được chốc lát.</p>']
  ],
  thi: [
    ['Số liệu: chuỗi vô địch 1A gần đây', '<table class="mini"><tr><th>Năm</th><th>Nơi</th><th>Vô địch 1A</th></tr><tr><td>2023</td><td>Osaka</td><td>Mir Kim</td></tr><tr><td>2024</td><td>Cleveland</td><td>Mir Kim</td></tr><tr><td>2025</td><td>Praha</td><td>Mir Kim</td></tr><tr><td>2026</td><td>Himeji</td><td>Mir Kim</td></tr></table>'],
    ['Tranh luận: đếm động tác hay chấm cái đẹp', '<p class="debate"><b>Một phía:</b> phải đếm động tác thì mới công bằng, đẹp là chuyện mỗi người một ý. <b>Phía kia:</b> vì đếm nên ai cũng nhồi thật nhiều động tác nhỏ, xem từ hàng ghế thứ mười chẳng thấy gì. Tỉ lệ 60 và 40 là chỗ hai phía tạm bắt tay nhau.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Nhật Bản</b>, nước có nhiều chức vô địch thế giới nhất. Sau đó là <b>Mỹ</b>, <b>Hàn Quốc</b>, và nhiều người giỏi ở châu Á.</p><p><b>Việt Nam</b> có giải vô địch quốc gia. Giải 2025 diễn ra ở Quận 4 cũ, TP.HCM, ngày 7/12.</p>',
    '<p>Nhật có hẳn những đợt sốt yoyo cả nước cuối thập niên 1990, trẻ con thời ấy nay là huấn luyện viên. Ở Việt Nam cộng đồng nhỏ mà thân: đi giải một lần là quen gần hết.</p>',
    '<p>Muốn xem một bài để hiểu hết môn này, tìm bài chung kết 1A năm 2026 của Mir Kim. Xem lần một có tiếng, lần hai tắt tiếng chỉ nhìn tay trái.</p>'
  ],
  events: [
    ['Giải yoyo thế giới 2027', '4–7/8/2027', 'Calgary, Canada', 'kênh YouTube của giải'],
    ['Vô địch châu Á – Thái Bình Dương', 'hằng năm', 'đổi thành phố', 'kênh YouTube của ban tổ chức'],
    ['Vô địch Việt Nam', '2025: 7/12; các năm sau xem thông báo', 'TP.HCM', 'các hội nhóm yoyo Việt Nam, vào xem tận nơi']
  ]
};
})();
