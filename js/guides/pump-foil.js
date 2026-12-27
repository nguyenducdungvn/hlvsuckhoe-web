/* Nội dung bài "Pump foil" – khung ở js/guide.js, minh họa ở stage-pump-foil.js
   Viết 28/12/2026. Kỷ lục theo AXIS Foils (hãng tài trợ) và Foiling Freaks; người chơi Việt Nam theo Mực Tím 5/2026; kỹ thuật theo MACkite, Sroka, Slingshot, Unifoil, REAL; lịch sử theo Wikipedia, Yachting World, HAWAIʻI Magazine. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
function L(u, t) { return '<a href="' + u + '-cho-nguoi-moi.html">' + t + '</a>'; }
window.GUIDE = {
  slug: 'pump-foil-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: sáu tiếng không chạm nước', t: [
    '<p>Hồ Ägeri, Thụy Sĩ, mùa thu 2026. Không sóng, không gió, không máy. Một người đứng trên tấm ván ngắn, nhún đều đều. Ván bay cách mặt nước chừng nửa mét.' + C('nhunnhip', 'Xem') + '</p>',
    '<p>Anh nhún như thế <b>97,2 km</b>, chín vòng hồ, sáu tiếng một phút. Tên anh là Nicolas Iten, sinh ra ngay bên cái hồ này.' + C('chinvong', 'Xem') + '</p>',
    '<p>Bốn tháng trước đó anh đi được 78 km. Còn trước nữa thì sao? Anh thấy môn này qua một tấm ảnh trên báo, chần chừ gần một năm mới thử, và theo lời anh, người ta thường phải thử <b>vài trăm lần</b> mới nhún nổi những nhịp đầu. Bài này dành cho vài trăm lần ấy.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: bỗng dưng im lặng', t: [
    '<p>Lúc ván rời mặt nước, tiếng nước vỗ dưới ván tắt hẳn. Người chơi nào cũng kể về khoảnh khắc ấy.</p>',
    '<p>Bên dưới, cái cánh lượn lên lượn xuống như con cá heo. Bên trên, người nhún theo. Hai đường cong lệch nhau nửa nhịp.' + C('nhunnhip', 'Xem vệt cánh') + '</p>',
    '<p>Iten nói anh thích cái tự do và sự im lặng trên mặt nước. Nghe nhẹ tênh. Tim anh lúc ấy đập 154 lần một phút. Môn này là như vậy: nhìn thì như lướt, làm thì như leo cầu thang mãi không tới tầng.</p>'
  ] },
  blocks: {
    foil: { title: 'Foil là gì', t: [
      '<p><b>Foil</b> là cái cánh chìm dưới nước, nối với ván bằng một cây trụ. Ván đi đủ nhanh thì cánh nâng cả người lên khỏi mặt nước, giống cánh máy bay.</p>',
      '<p>Kéo nó đi bằng gì thì thành môn ấy: <b>sóng</b> (surf foil), <b>cánh buồm cầm tay</b> (wing foil), <b>diều</b> (kite foil), <b>buồm</b> (windfoil), <b>động cơ điện</b> (eFoil). Bằng <b>đôi chân</b> thì gọi là pump foil.</p>',
      '<p>Ván bay êm ở Hồ Tây mà báo gọi là “ván phản lực” thường là loại chạy điện, giá có khi cả trăm triệu. Pump foil không có máy. Diều và buồm có foil đã vào Olympic Paris 2024; chuyện diều, buồm có ở ' + L('van-dieu-van-buom', 'bài ván diều, ván buồm') + '.</p>'
    ] },
    lichsu: { title: 'Lịch sử: hơn một thế kỷ', t: [
      '<ul><li><b>1906</b>: Enrico Forlanini, người Ý, cho thuyền bay trên cánh ngầm.</li><li><b>1972</b>: Mike Murphy và Bob Woolley gắn cánh dưới ván quỳ.</li><li><b>Khoảng 2000</b>: Laird Hamilton đem foil ra sóng lớn.</li><li><b>2016</b>: Kai Lenny làm cả thế giới chú ý.</li></ul>' + C('suviec', 'Xem dòng thời gian'),
      '<p>Việc <b>nhún để đi tới</b> thì có từ trước tấm ván. Năm 1998, Thụy Điển có Trampofoil: một khung có cánh, người đứng nhún cho cả cỗ máy lướt đi. Năm 2016, đoạn phim Kai Lenny đứng trên ván chèo có gắn foil ngoài khơi Maui lan khắp nơi. Anh cũng được nhắc tới như người mở đường cho kỹ thuật nhún ván.</p>',
      '<p>Rồi người ta thử bỏ luôn con sóng. Khoảng 2018, họ phóng từ cầu bằng dây chun, bằng tời. Cánh mới nổi được ở tốc độ thấp ra đời, thế là chỉ cần chạy vài bước và nhảy. Tháng 5/2024, Berlin có những cuộc thi chính thức đầu tiên. Năm 2025, môn này có nhà vô địch thế giới. Còn ai là người đầu tiên nhảy từ cầu thì tôi chưa tìm được nguồn nào nói chắc.</p>'
    ] },
    visao: { title: 'Vì sao nhún mà đi được', t: [
      '<p>Đạp xuống, cánh hơi chúi và <b>lao tới</b>. Nhả chân, cánh đang có đà nên <b>tự nổi lên</b>. Lên rồi lại đạp xuống.' + C('nhunnhip', 'Xem') + '</p>',
      '<p>Giống chim vỗ cánh, chỉ khác là cả người bạn làm cái bắp cánh. Sức của chân biến thành đà đi tới. Ngừng nhún thì đà hết dần, chậm quá một mức là chìm.</p>',
      '<p>Mức ấy tùy cỡ cánh. Cánh càng to càng bay chậm được.' + C('cocanh', 'Xem phép tính') + ' Hãy coi mỗi nhịp là một lần nạp thêm đà. Người mới hay nghĩ mình phải nhún để <b>lên</b>. Thật ra là nhún để <b>đi</b>, còn lên là việc của cánh.</p>'
    ] },
    dungcu: { title: 'Chọn đồ cho người mới', t: [
      '<ul><li><b>Cánh trước</b> quanh 2.000 cm².' + C('cocanh', 'Xem') + '</li><li><b>Trụ</b> 70 tới 80 cm.</li><li><b>Ván</b> ngắn, cứng, chừng 80 tới 100 cm.</li><li><b>Mũ</b> và <b>áo đỡ va đập</b>.</li></ul>',
      '<p>Mỗi hãng khuyên một khác. MACkite bảo người chưa biết foil nên dùng cánh trên 2.000 cm². Slingshot bảo ít nhất 1.300. Càng nặng cân càng cần cánh to. Nếu được mượn thì mượn cánh to nhất.</p>',
      '<p>Giá: báo Mực Tím tháng 5/2026 dẫn một người chơi ở TP.HCM, ván carbon đặt từ Pháp <b>14 tới 15 triệu</b>, bộ cánh <b>khoảng 20 triệu</b>. Anh cũng dặn đừng tự đóng ván gỗ: lực nhún làm gãy. Trước khi mua, học vài buổi bằng đồ của thầy đã.</p>'
    ] },
    roicau: { title: 'Bí quyết 1: rời cầu', t: [
      '<p>Chạy ba tới năm bước, đẩy ván đi, <b>chân sau lên trước</b>, chân trước theo ngay, rồi nhún liền.' + C('roicau', 'Xem') + '</p>',
      '<ul><li>Cầu cao chừng hai phần ba cây trụ, khoảng 30 tới 60 cm trên mặt nước.</li><li>Hai tay giữ ván tới lúc người rời cầu.</li><li>Chạy với mũi ván hơi cúi, ván phẳng.</li><li>Đáp <b>êm</b>, gối chùng. Đáp mạnh là chìm ngay.</li><li>Bốn, năm nhịp đầu mạnh, rồi giãn ra.</li></ul>',
      '<p>Tập trên cạn trước: vạch hai chỗ đặt chân trên ván, để ván (đã tháo cánh) trên cỏ, bước lên năm mươi lần không nhìn chân. Dưới nước bạn chỉ có chừng một giây, không đủ để nghĩ. Mà cũng đừng đứng chờ xem mình có nổi không. Nhún đã, mừng sau.</p>'
    ] },
    nhun: { title: 'Bí quyết 2: nhịp nhún', t: [
      '<p><b>Đạp, nhả, lướt.</b> Lúc nhả phải nhẹ hẳn người, như sắp bước lên bậc thang.' + C('nhunnhip', 'Xem') + '</p>',
      '<ul><li>Lực đi từ <b>hông và chân</b>, tay thả lỏng giữ nhịp.</li><li>Người hơi gập ở hông, ngực trên mũi chân.</li><li>Mắt nhìn bờ xa.</li><li>Cánh đi <b>ngay dưới mặt nước</b>.' + C('canhtroi', 'Xem') + '</li></ul>',
      '<p>Ba lỗi phổ biến theo một hãng làm foil: nhún quá nhanh, gập gối quá sâu, đứng thẳng đơ. Bài tập của họ: nhún một nhịp rồi lướt <b>hai giây</b>, thêm dần thành hai, ba, bốn nhịp. Tập đoạn lướt này nên có đà sẵn, chẳng hạn sau thuyền kéo.</p>'
    ] },
    nga: { title: 'Bí quyết 3: ngã xa cái cánh', t: [
      '<p>Ngã <b>về phía ván đang đi</b>, càng xa cánh càng tốt. Đừng ôm, đừng cứu ván.' + C('chuimui', 'Chúi mũi') + '</p>',
      '<p>Cánh cứng, mép mỏng, gây rách da và gãy xương được. Mũ và áo đỡ va đập là đồ bắt buộc với người mới, thêm bộ đồ lặn mỏng dài tay dài chân.</p>',
      '<p>Nước phải <b>đủ sâu</b>: ít nhất hơn chiều dài trụ 60 cm, tức chừng 1,3 tới 1,4 mét, ở chỗ cầu và cả quãng ván có thể tới. Dưới cầu không có xích, dây neo, cọc. Không ai bơi trong vòng 30 mét. Ngoi lên thì đưa tay che đầu trước.</p>'
    ] },
    lotrinh: { title: 'Lộ trình và chuyện ở Việt Nam', t: [
      '<ol><li>Bơi giỏi. Học ngã.</li><li>Tập bước lên ván trên cạn.</li><li>Rời cầu, đứng được một giây.</li><li>Ba nhịp, rồi <b>mười nhịp liền</b>.</li><li>Một phút.</li></ol>',
      '<p>Anh Lê Minh Quân ở TP.HCM kể với Mực Tím: hơn <b>20 buổi liên tục</b> mới đứng vững, mười nhịp liền thì coi như tốt nghiệp vỡ lòng, sau này anh được hơn 100 nhịp, chừng một phút. Nhóm anh phải lên một hồ ở Đồng Nai để tập. Ở Cát Bà có anh Phạm Văn Dương vừa chơi vừa dạy.</p>',
      '<p>Theo anh Quân ước lượng hồi tháng 5/2026, cả nước <b>chưa tới 20 người</b> chơi thuần thục. Ít người nghĩa là khó tìm thầy, nhưng cũng nghĩa là hỏi ai người ta cũng quý. Đường vòng nhanh hơn cho nhiều người: học foil sau thuyền kéo hoặc với cánh cầm tay trước, quen cảm giác bay rồi mới ra cầu.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Pump</b>: nhún.' + C('nhunnhip', 'Xem') + '</li><li><b>Dock start</b>: xuất phát từ cầu.' + C('roicau', 'Xem') + '</li><li><b>Mast</b>: cây trụ.</li></ul>',
      '<ul><li><b>Front wing</b>: cánh trước, tạo lực nâng.</li><li><b>Stabilizer</b>: cánh sau, giữ thăng bằng.</li><li><b>Fuselage</b>: thanh nối hai cánh.</li><li><b>Breach</b>: cánh trồi khỏi nước.' + C('canhtroi', 'Xem') + '</li></ul>',
      '<ul><li><b>Aspect ratio</b>: độ thon của cánh. Cánh thon dài lướt xa, cánh bầu dễ tính.</li><li><b>Downwind</b>: đi theo sóng gió ngoài khơi, nối con sóng này sang con sóng khác.</li><li><b>Freefoil</b>: nhún mãi không dừng, kiểu của Iten.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Lần một: rơi. Lần hai: rơi. Lần ba tôi rơi có phong cách hơn.', order: ['foil', 'roicau', 'nhun', 'nga', 'dungcu', 'lotrinh', 'visao', 'lichsu', 'thuatngu'],
      notes: { roicau: 'Tôi nhảy lên ván đứng yên. Nó đứng yên thật, ở dưới đáy.', nhun: 'Ba nhịp đầu tiên trong đời tôi kéo dài hai giây. Tôi kể trong hai tuần.' } },
    { id: 'luot-song', name: 'Dân lướt sóng', icon: '🏄', intro: 'Biển lặng cả tuần. Tôi nhìn cái cầu gỗ và bắt đầu có ý nghĩ.', order: ['roicau', 'nhun', 'visao', 'nga', 'dungcu', 'lichsu', 'foil', 'lotrinh', 'thuatngu'],
      notes: { nhun: 'Quen đứng sóng thì hay đợi sóng đẩy. Ở đây không ai đẩy cả.', nga: 'Ván lướt đập vào người thì bầm. Cánh thì khác. Tôi mua mũ.' } },
    { id: 'chay-bo', name: 'Dân chạy bộ', icon: '🏃', intro: 'Tim 154, sáu tiếng. Tôi đọc lại hai lần. Rồi đi tìm quần bơi.', order: ['visao', 'nhun', 'lotrinh', 'foil', 'roicau', 'nga', 'dungcu', 'lichsu', 'thuatngu'],
      notes: { visao: 'Chạy là ngã về phía trước rồi đỡ lại. Nhún foil cũng vậy, chỉ là đỡ bằng cánh.', lotrinh: 'Một phút đầu tiên mệt hơn năm cây số. Đùi tôi làm chứng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con gái gửi tôi đoạn phim, kèm ba chữ: “Con muốn học”.', order: ['nga', 'dungcu', 'lotrinh', 'foil', 'roicau', 'nhun', 'visao', 'lichsu', 'thuatngu'],
      notes: { nga: 'Tôi hỏi thầy đúng ba câu: nước sâu bao nhiêu, mũ đâu, ai đứng trên bờ.', dungcu: 'Thuê trước. Đam mê tuổi mười lăm có hạn sử dụng khác nhau.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Nước đặc hơn không khí tám trăm lần. Vì thế cái cánh bé tí ấy nâng được tôi.', order: ['visao', 'dungcu', 'foil', 'lichsu', 'nhun', 'roicau', 'nga', 'lotrinh', 'thuatngu'],
      notes: { visao: 'Một nhóm ở Lausanne vừa viết hẳn một mô hình cơ học cho môn này. Kết luận dễ chịu: nhún vừa phải là đi ổn định được.', dungcu: 'Lực nâng theo bình phương vận tốc. Chậm đi một chút là mất nhiều.' } }
  ],
  close: { title: 'Lời kết: còn thiếu 2,8 cây số', verb: 'nhún', t: [
    '<p>Trước mùa hè, Iten nói lần sau muốn vượt 100 km. Tháng 10 anh dừng ở 97,2. Anh viết: chưa được 100, nhưng rất vui được khép lại mùa giải này như thế.' + C('chinvong', '▸ Xem lại') + '</p>',
    '<p>Từ mười nhịp tới chín vòng hồ là một quãng xa. Nhưng mười nhịp đầu và mười nhịp cuối giống hệt nhau: đạp, nhả, lướt.' + C('nhunnhip', '▸ Một nhịp') + '</p>',
    '<p>Nhiều việc trong đời chìm vì ta cứ cố giữ mình ở trên cao. Môn này dạy khác đi một chút: đừng lo chuyện cao, lo giữ cho mình <b>còn đang đi</b>. Đi thì nổi. Và nhớ nhả ra, vì chính lúc nhả là lúc được nâng lên.</p>'
  ], challenge: [
    '<p>Xem nhịp nhún ở tốc độ Chậm. Lúc người thấp nhất thì cánh đang ở đâu trên vệt chấm?</p>',
    '<p>Đứng trước bậc thang thấp, nhún theo nhịp 0,6 giây trong một phút, không nhảy. Bạn vừa làm xong 100 nhịp. Đùi thấy sao?</p>',
    '<p>Kẻ hai dấu chân trên sàn, cách nhau rộng bằng vai. Chạy ba bước rồi đáp đúng hai dấu, chân sau trước, không nhìn xuống. Mười lần được mấy?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Phải bơi tốt. Không tập một mình. Có người trên bờ, có điện thoại.</li><li>Mũ, áo đỡ va đập, đồ dài che da. Bọc mép cánh khi mang vác.</li><li>Đo độ sâu trước, soi gầm cầu tìm cọc, xích, dây neo.</li><li>Tránh xa người bơi, thuyền, chỗ cấm. Hỏi người quản lý hồ, bến.</li><li>Buổi đầu nên có thầy. Vết cắt sâu, đập đầu: lên bờ và đi cấp cứu ngay.</li></ul>',
  next: [
    ['Wing foil cho người mới', 'Cánh cầm tay, gió nhẹ, vùng nào ở Việt Nam hợp.'],
    ['eFoil: ván bay chạy điện', 'Giá, chỗ thuê, quy định.'],
    ['Đo sức chân cho môn nhún', 'Bài tập đùi, bắp chân, thăng bằng trên cạn.']
  ]
};
window.GUIDE.deep = {
  visao: [
    ['Phép tính: chậm tới đâu thì chìm', '<div class="calc">lực nâng = ½ × ρ × v² × S × C<br>người và ván 75 kg → cần 735 N<br>ρ = 1.000 kg/m³, C = 0,8 (giả định)<br>S = 0,200 m² → 10,9 km/giờ<br>S = 0,175 m² → 11,7 km/giờ<br>S = 0,120 m² → 14,1 km/giờ</div><p>C thật thay đổi theo hình cánh và góc cánh, nên đây là phép ước lượng để thấy chiều thay đổi. Iten dùng cánh 1.750 và đi trung bình 16,1 km/giờ.</p>'],
    ['Nghiên cứu: mô hình của EPFL', '<p>Yim và Gallaire (Lausanne, bản thảo 2026 trên arXiv) dựng một mô hình tối giản: ván đi tới, lên xuống và ngửa cúi. Theo mô hình, nhún vừa phải với góc ngửa nhỏ là đủ để tiến ổn định; cánh trước lo phần lớn lực nâng, cánh sau lo giữ cho khỏi ngửa cúi. Bản thảo, nên có thể còn được sửa.</p>']
  ],
  lotrinh: [
    ['Bảng: từ mười nhịp tới chín vòng hồ', '<table class="mini"><tr><th>Mốc</th><th>Số</th></tr><tr><td>“Tốt nghiệp” vỡ lòng</td><td>10 nhịp liền</td></tr><tr><td>Anh Quân, TP.HCM</td><td>hơn 100 nhịp, chừng 1 phút</td></tr><tr><td>Iten, một giờ</td><td>20,13 km</td></tr><tr><td>Iten, 6/2026</td><td>78 km, 5 giờ 3 phút</td></tr><tr><td>Iten, mùa thu 2026</td><td>97,2 km, 6 giờ 1 phút</td></tr></table><p>Số của Iten do anh và hãng tài trợ công bố, trang Foiling Freaks ghi là kỷ lục. Tôi chưa thấy Guinness xác nhận.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất ở <b>Thụy Sĩ, Đức, Áo, Pháp</b>, những nơi nhiều hồ, nhiều cầu gỗ. Ở <b>Việt Nam</b>: nhóm nhỏ ở TP.HCM tập tại Đồng Nai, có người dạy ở Cát Bà.</p>',
    '<p>Giải thế giới 2026 kết thúc đầu tháng 9 ở hồ Traunsee, Áo. Vô địch: <b>Edan Fiander</b> (Thụy Sĩ) và <b>Marnie Bertram</b> (Đức). Thi đua vòng phao ngắn, sát bờ, rất dễ xem.</p>',
    '<p>Xem lần đầu, nhìn <b>đoạn vòng phao</b>. Vòng là mất đà, nên ai nhún thêm hai nhịp trước khi rẽ thường ra khỏi phao trước.</p>'
  ],
  events: [
    ['Cúp thế giới eFoil và Pump Foil (SFT)', '13–15/8/2027', 'Munich, Đức · khu đua thuyền Olympic', 'surffoilworldtour.com'],
    ['Chặng cuối mùa', 'năm 2026 là đầu tháng 9', 'hồ Traunsee, Áo', 'chờ lịch 2027 trên surffoilworldtour.com'],
    ['Nicolas Iten và mốc 100 km', 'chưa hẹn ngày', 'các hồ ở Thụy Sĩ', 'YouTube, tìm “Nicolas Iten pump foil”']
  ]
};
})();
