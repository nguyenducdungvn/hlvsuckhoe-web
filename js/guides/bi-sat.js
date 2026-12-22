/* Nội dung bài "Bi sắt cho người mới: gần hơn một gang tay" – khung ở js/guide.js, minh họa ở stage-bi-sat.js
   Viết 22/12/2026. Luật rút gọn theo FIPJP. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bi-sat-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người đàn ông không chạy được nữa', t: [
    '<p>La Ciotat, một thị trấn biển miền nam nước Pháp, khoảng năm 1907 – 1910. Jules Lenoir từng chơi bi rất giỏi, kiểu chơi phải chạy ba bước lấy đà. Bệnh thấp khớp làm ông không chạy được nữa, chỉ ngồi nhìn.</p><p>Một người bạn, Ernest Pitiot, đề nghị: <b>thôi thì đứng yên mà ném</b>. Môn bi sắt ra đời từ đó.' + C('nua', 'Ném thử một viên') + '</p>',
    '<p>Người Provence gọi kiểu đứng ấy là <i>pieds tanqués</i>, hai chân cắm xuống đất, đọc trại thành <b>pétanque</b>. Giải đầu tiên tổ chức năm 1910. Một luật đặt ra vì một người bệnh, giờ có khoảng 800.000 người đăng ký chơi thi đấu trên thế giới.' + C('moi', 'Bắt đầu một đợt') + '</p>',
    '<p>Bỏ đi phần chạy, người ta tưởng môn này thành dễ. Điều ngược lại xảy ra: khi ai cũng đứng yên, khác biệt chỉ còn ở bàn tay và cái đầu. Bài này tìm xem trong một cú ném không quá nửa giây ấy có những quyết định gì.' + C('carreau', 'Cú ném khó nhất') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ông và cháu cùng một sân', t: [
    '<p>Hiếm môn nào người bảy mươi thắng người hai mươi một cách sòng phẳng như bi sắt. Không cần khỏe hơn, chỉ cần <b>đều hơn</b>.</p><p>Và có tiếng “cạch” khi hai viên bi chạm nhau. Ai chơi rồi sẽ nhớ tiếng đó.' + C('carreau', 'Nghe bằng mắt') + '</p>',
    '<p>Giữa hai cú ném là khoảng lặng: cả đội cúi xuống đo, bàn, chỉ vào một hòn sỏi. Môn này có nhiều trò chuyện hơn vận động, và đó là một phần lý do người ta chơi tới già.' + C('dem', 'Cúi xuống đếm') + '</p>',
    '<p>Một viên bi giỏi không phải viên nằm sát bi gỗ, mà là viên nằm <b>đúng chỗ gây khó</b>: chắn trước đường lăn, buộc đối phương phải bắn. Đẹp ở bi sắt là đẹp kiểu nước cờ.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Vẽ vòng tròn, đứng vào, hai chân không rời đất.</li><li>Ném <b>bi gỗ</b> ra xa 6 – 10 m.</li><li>Ném bi sắt của mình sao cho gần bi gỗ.</li><li>Bên nào <b>đang xa hơn thì ném tiếp</b>, tới khi gần hơn hoặc hết bi.</li><li>Tới <b>13 điểm</b> là thắng.</li></ol><p>' + C('moi', 'Chơi thử một đợt') + '</p>',
      '<p>Một đấu một hoặc hai đấu hai: mỗi người ba bi. Ba đấu ba: mỗi người hai bi. Luật “ai xa thì ném tiếp” khiến có lúc một đội phải ném liền bốn, năm bi, và hết sạch đạn trong khi đối phương vẫn còn.' + C('lan', 'Tới lượt bạn') + '</p>',
      '<p>Còn bi khi đối phương đã hết là lúc ghi điểm lớn: từng viên thêm vào vòng là thêm một điểm. Vì vậy người giỏi tính <b>số bi còn lại</b> trước khi tính khoảng cách.' + C('vong', 'Bật vòng tính điểm') + '</p>'
    ] },
    dem: { title: 'Đếm điểm không cãi nhau', t: [
      '<p>Hết bi, xem viên nào <b>gần bi gỗ nhất</b>. Đội có viên ấy được điểm, đội kia 0.</p><p>Được mấy điểm? Đếm số bi của đội đó nằm gần hơn viên <b>tốt nhất của đối phương</b>.' + C('dem', 'Xem ví dụ 2 điểm') + '</p>',
      '<p>Không chắc thì đo. Thước dây là vật dụng bắt buộc của dân chơi bi. Đo xong mới được nhặt bi. Hai viên bằng nhau tuyệt đối thì đợt đó không ai được điểm, nếu mọi bi đã ném hết.' + C('vong', 'Vòng tính điểm') + '</p>',
      '<p>Bi gỗ được phép di chuyển khi bị chạm, miễn còn trong sân. Đang thua, người ta bắn thẳng vào <b>bi gỗ</b> cho nó văng khỏi sân: nếu cả hai bên đều còn bi thì đợt ấy hủy, không ai có điểm. Đây là lối thoát hiểm hợp lệ của môn này.</p>'
    ] },
    nem: { title: 'Ba kiểu ném gần', t: [
      '<ul><li><b>Lăn</b>: thả thấp, chạm đất sớm, lăn dài.' + C('lan', 'Lăn') + '</li><li><b>Nửa bổng</b>: rơi ở nửa đường.' + C('nua', 'Nửa bổng') + '</li><li><b>Bổng</b>: bay cao, rơi gần đích rồi đứng lại.' + C('bong', 'Bổng') + '</li></ul><p>Úp lòng bàn tay xuống khi thả. Bi sẽ xoáy ngược và dừng nhanh hơn.</p>',
      '<p>Chọn kiểu theo <b>đất</b>, không theo sở thích. Đất phẳng: lăn. Đất sỏi: cho bi bay qua đoạn xấu. Trước khi ném, đi tới chỗ định cho bi rơi mà nhìn.' + C('soi', 'Đổi sang sân sỏi') + C('bong', 'Ném bổng trên sỏi') + '</p>',
      '<p>Ngắm <b>chỗ rơi</b> chứ đừng ngắm bi gỗ. Người chơi khá chọn một điểm rơi cỡ cái đĩa, và tập ném trúng điểm đó. Phần lăn còn lại do mặt đất quyết định, và mặt đất thì đọc được.</p>'
    ] },
    ban: { title: 'Bắn', t: [
      '<p>Đối phương có viên quá sát? Ném thẳng vào nó cho văng đi. Đó là <b>bắn</b>.</p><p>Đẹp nhất là <b>carreau</b>: bi của mình bắn trúng rồi đứng lại đúng chỗ ấy.' + C('carreau', 'Carreau') + C('truot', 'Bắn trượt') + '</p>',
      '<p>Mỗi đội ba người thường có một người chuyên đặt, một người chuyên bắn, một người ở giữa biết cả hai. Người bắn giỏi quốc tế trúng tám, chín trên mười ở 7 – 8 m.' + C('ban', 'Thử bắn trong ván') + '</p>',
      '<p>Bắn hay đặt? Tính thế này: nếu bắn trúng, mình được gì, mất gì; nếu trượt thì sao. Bi đối phương nằm xa bi gỗ một gang tay mà mình còn nhiều bi thì cứ đặt. Nó nằm sát rạt thì hầu như chỉ còn cách bắn.' + C('truot', 'Cái giá của cú trượt') + '</p>'
    ] },
    bi: { title: 'Bi, sân và cách bắt đầu', t: [
      '<p>Một bộ ba bi tập giá vài trăm nghìn đồng. Sân là bất cứ khoảnh đất nào dài khoảng 12 – 15 m: sân đình, công viên, sân trường.</p><p>Bi nặng 650 – 800 gam. Tay nhỏ thì chọn bi nhỏ.' + C('cung', 'Sân đất nện') + '</p>',
      '<p>Bi thi đấu có đường kính 70,5 – 80 mm, có khắc số và trọng lượng. Người hay đặt thích bi nhỏ, nặng, có rãnh để bám đất. Người hay bắn thích bi to, nhẹ hơn, mềm hơn để ít nảy khi trúng.</p>',
      '<p>Thép mềm làm giảm độ nảy, tức hệ số phục hồi nhỏ, nên bi bắn dễ đứng lại sau va chạm. Đổi lại nó mau mòn, sứt. Người ta không được nung lại bi để làm mềm: bi bị thử độ cứng ở giải lớn.' + C('carreau', 'Hai bi truyền chuyển động') + '</p>'
    ] },
    suckhoe: { title: 'Vì sao hợp với người lớn tuổi', t: [
      '<p>Đi lại nhẹ, đứng thăng bằng, cúi nhặt, tính toán, và quan trọng nhất: <b>có bạn</b>. Một buổi chơi hai tiếng là vài nghìn bước chân mà không ai để ý.</p><p>Đau lưng thì dùng nam châm buộc dây để nhặt bi, khỏi cúi.' + C('lan', 'Bắt đầu bằng ném lăn') + '</p>',
      '<p>Người có bệnh khớp nên chọn bi nhẹ, ném lăn, khởi động cổ tay và vai. Môn này không thay được bài tập tăng cơ và đi bộ nhanh, nhưng là thứ dễ giữ được lâu năm nhất.</p>',
      '<p>Bằng chứng riêng về bi sắt còn ít, đa số là nghiên cứu nhỏ. Điều chắc chắn hơn là hai thành phần của nó, vận động nhẹ đều đặn và giao tiếp xã hội, gắn với sức khỏe tốt hơn ở người cao tuổi trong nhiều nghiên cứu theo dõi dài hạn. Gắn với, chưa phải chứng minh là nguyên nhân.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bi gỗ</b> (cochonnet, “con heo con”): đích ngắm, 30 mm.</li><li><b>Đặt</b>: ném cho gần.</li><li><b>Bắn</b>: đánh văng bi đối phương.</li><li><b>Đợt</b> (mène): ném hết bi là một đợt.</li></ul>',
      '<ul><li><b>Lăn, nửa bổng, bổng</b>: ba kiểu đặt.</li><li><b>Carreau</b>: bắn trúng và thế chỗ.</li><li><b>Fanny</b>: thua trắng 0 – 13. Ở Pháp, người thua phải làm một thủ tục vui để tạ lỗi.</li></ul><p>' + C('carreau', 'Carreau') + '</p>',
      '<ul><li><b>Donnée</b>: điểm rơi đã chọn trước.</li><li><b>Au fer</b>: bắn trúng thẳng vào bi, không chạm đất trước.</li><li><b>Tête-à-tête, doublette, triplette</b>: một, hai, ba người mỗi đội.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-lon-tuoi', name: 'Người lớn tuổi', icon: '👴', intro: 'Bác sĩ dặn vận động nhẹ. Tôi ghét đi bộ một mình.', order: ['suckhoe', 'luat', 'dem', 'nem', 'bi', 'ban', 'thuatngu'],
      notes: { suckhoe: 'Rủ thêm ba người. Môn này không ai chơi một mình quá hai buổi.', nem: 'Kiểu lăn không cần sức vai. Học kiểu này trước.' } },
    { id: 'khan-gia', name: 'Người đi ngang qua sân', icon: '🚶', intro: 'Mấy chú đứng cúi xuống chỉ trỏ gì mà say sưa vậy?', order: ['luat', 'dem', 'ban', 'nem', 'bi', 'suckhoe', 'thuatngu'],
      notes: { luat: 'Nhìn xem ai vừa ném. Nếu cùng một đội ném liên tiếp là đội ấy đang ở thế yếu.', dem: 'Họ đang cãi nhau vì một đốt ngón tay. Đứng thêm năm phút, sẽ có người lấy thước ra.' } },
    { id: 'nguoi-ban', name: 'Người bắn', icon: '🎯', intro: 'Ném trúng thì im lặng. Trượt thì cả sân thở dài.', order: ['ban', 'bi', 'luat', 'nem', 'dem', 'suckhoe', 'thuatngu'],
      notes: { ban: 'Nhìn chân viên bi, không nhìn đỉnh. Ném hơi thấp vẫn trúng, ném hơi cao là mất.', bi: 'Bi của tôi to và nhẹ hơn bi của người đặt. Mượn nhầm là hỏng cả ván.' } },
    { id: 'doi-truong', name: 'Đội trưởng', icon: '♟️', intro: 'Còn hai bi, đối phương còn ba. Cả hai đứa đang nhìn tôi.', order: ['dem', 'ban', 'luat', 'nem', 'bi', 'suckhoe', 'thuatngu'],
      notes: { dem: 'Tôi đếm bi còn lại trước, đếm khoảng cách sau.', ban: 'Thua một điểm đợt này không sao. Thua bốn điểm mới là hỏng. Bắn để tránh bốn.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Hai quả cầu bằng thép nặng bằng nhau. Bài toán đẹp nhất trong sách giáo khoa.', order: ['ban', 'nem', 'bi', 'dem', 'luat', 'suckhoe', 'thuatngu'],
      notes: { ban: 'Carreau hoàn hảo cần va chính tâm và bi đang xoáy ngược. Lệch tâm vài milimét là bi mình cũng trôi.', nem: 'Bay cao thì rơi dốc, năng lượng tan vào đất, bi ít lăn. Bay thấp thì ngược lại.' } }
  ],
  close: { title: 'Lời kết: trở lại La Ciotat', verb: 'chơi', t: [
    '<p>Sân bóng ở La Ciotat nơi Lenoir ném những viên đầu tiên giờ vẫn còn, mang tên ông. Một người bạn chịu đổi luật vì một người khác, và hàng triệu người được chơi theo.' + C('nua', '▸ Ném một viên') + '</p>',
    '<p>Giờ bạn biết đếm điểm, biết chọn lăn hay bổng. Chơi thử một đợt với máy, lần này nhìn mặt sân trước khi bấm.' + C('soi', '▸ Sân sỏi') + C('moi', '▸ Đợt mới') + '</p>',
    '<p>Câu hỏi ở đầu bài: đứng yên rồi thì còn gì để giỏi? Còn chọn chỗ rơi, chọn lúc bắn, và chấp nhận thua một điểm để khỏi thua bốn. Bớt đi một luật, trò chơi không nghèo hơn mà sâu hơn.' + C('carreau', '▸ Xem lại carreau') + '</p>'
  ], challenge: [
    '<p>Đặt một cái đĩa cách 6 m, ném mười quả cam hoặc bi sao cho rơi trúng đĩa. Trúng mấy?</p>',
    '<p>Trên sân minh họa, chơi năm đợt chỉ ném lăn, năm đợt chỉ ném bổng, trên sân sỏi. So tổng điểm.</p>',
    '<p>Ghi một trận thật: mỗi lần bắn, kết quả và số bi hai bên còn lại. Bắn lúc nào thì lời?</p>'
  ] },
  warn: '<p><b>An toàn quanh sân bi</b></p><ul><li>Viên bi nặng hơn nửa ký. Không ai đứng gần đích hay đi ngang khi có người ném, trẻ nhỏ đứng sau người ném.</li><li>Bi trúng đầu: chườm lạnh, theo dõi 24 giờ, đi khám ngay nếu nôn, lơ mơ, nhức đầu tăng.</li><li>Chơi trưa nắng: mũ, nước, nghỉ trong bóng râm. Chóng mặt thì ngồi xuống ngay.</li></ul>',
  next: [
    ['Tự làm sân bi sắt sau nhà', 'Bốn thanh gỗ, một xe đất, nửa ngày công.'],
    ['Bốc bi, đánh đáo, bi sắt', 'Ba trò ném của ba tuổi khác nhau.'],
    ['Curling: bi sắt trên băng', 'Cùng cách đếm điểm, thêm hai cây chổi.']
  ]
};
window.GUIDE.deep = {
  ban: [
    ['Cơ chế: vì sao carreau đứng lại được', '<div class="calc">Hai bi cùng khối lượng m, bi 1 tới với tốc độ v, bi 2 đứng yên, va chính tâm.<br>Hệ số nảy e: sau va, v₁ = v(1 − e)/2, v₂ = v(1 + e)/2.<br>Nếu e = 0,7: bi 1 còn 15% tốc độ, bi 2 nhận 85%.<br>15% còn lại bị xoáy ngược và ma sát với đất triệt tiêu nốt.</div><p>Số 0,7 là ví dụ giả định để thấy tỉ lệ.</p>'],
    ['Số liệu: khoảng cách và sai số tay', '<table class="mini"><tr><th>Cự ly</th><th>Lệch 1° sang ngang</th><th>Bề rộng để còn chạm bi</th></tr><tr><td>6 m</td><td>10,5 cm</td><td>±7,5 cm</td></tr><tr><td>8 m</td><td>14 cm</td><td>±7,5 cm</td></tr><tr><td>10 m</td><td>17,5 cm</td><td>±7,5 cm</td></tr></table><p>Bắn trúng ở 8 m nghĩa là hướng tay sai không quá nửa độ.</p>']
  ],
  luat: [
    ['Lịch sử: bi sắt tới Việt Nam', '<p>Người Pháp mang bi sắt sang từ đầu thế kỷ 20. Môn này ở lại lâu nhất tại các tỉnh Nam Bộ, nhất là vùng có đông đồng bào Khmer như Sóc Trăng, Trà Vinh, nơi sân chùa rộng và mát. Nhiều tuyển thủ quốc gia lớn lên từ những sân ấy.</p>']
  ],
  suckhoe: [
    ['Tranh luận: bi sắt có phải là thể thao?', '<p class="debate"><b>Phía hoài nghi:</b> không đổ mồ hôi thì sao gọi là thể thao; bi sắt đã nhiều lần xin vào Olympic mà chưa được. <b>Phía ủng hộ:</b> bắn súng, bắn cung cũng đứng yên; độ chính xác và thần kinh cũng là thể lực. Có lẽ câu hỏi đáng hơn là: môn nào khiến một người bảy mươi tuổi chịu ra khỏi nhà mỗi chiều?</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Pháp</b>, rồi <b>Thái Lan</b>, Madagascar, Bỉ, Tây Ban Nha, Campuchia, Lào. Ở Thái Lan, môn này lan rộng nhờ hoàng thái hậu Srinagarindra yêu thích.</p><p><b>Việt Nam vô địch thế giới</b>: ngày 12/10/2025 ở Pháp, bốn cô gái Nguyễn Thị Thi, Lại Thị Dung, Nguyễn Thị Thúy Kiều, Nguyễn Thị Như Ý thắng Thái Lan 13 – 1 ở chung kết bộ ba nữ.</p>',
    '<p>Đó là lần thứ hai liên tiếp: năm 2024 bộ ba nữ Việt Nam cũng đã vô địch thế giới. SEA Games thường có bi sắt với nhiều bộ huy chương, vì cả Đông Dương đều chơi. Muốn xem tận mắt, đến sân bi ở Sóc Trăng, Trà Vinh, An Giang hoặc các câu lạc bộ ở TP.HCM, Hà Nội.</p>',
    '<p>Vì sao người ít biết? Bi sắt không có ngôi sao triệu đô, truyền hình khó quay vì nhịp chậm. Nhưng số người chơi không đăng ký ở Pháp ước tính hàng triệu, gấp nhiều lần số có thẻ. Đây là môn của sân làng hơn là của sân vận động.</p>'
  ],
  events: [
    ['Vô địch thế giới (đơn, đôi, đôi nam nữ)', '2–5/9/2027', 'Gothenburg, Thụy Điển', 'trang và kênh YouTube của FIPJP'],
    ['Mondial La Marseillaise', 'đầu tháng 7 hằng năm', 'Marseille, hơn mười nghìn người dự', 'truyền hình Pháp; đoạn hay trên YouTube'],
    ['Masters de Pétanque', 'mùa hè hằng năm', 'nhiều thành phố ở Pháp', 'YouTube, tìm “Masters de Pétanque”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia (xem danh sách môn khi công bố)', 'đài có bản quyền tại Việt Nam'],
    ['Giải vô địch quốc gia, giải các tỉnh', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do']
  ]
};
})();
