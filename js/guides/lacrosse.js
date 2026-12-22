/* Nội dung bài "Lacrosse cho người mới: cây vợt có lưới và bàn thắng vàng" – khung ở js/guide.js, minh họa ở stage-lacrosse.js
   Viết 22/12/2026. Luật theo sách luật World Lacrosse Sixes 2026–2028; trận tranh đồng World Games 2025 theo World Lacrosse. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'lacrosse-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: kém ba bàn', t: [
    '<p>Thành Đô, tháng 8/2025, đại hội World Games. Úc và Nhật tranh huy chương đồng nữ. Sang nửa sau trận, Úc vẫn đang <b>kém ba bàn</b>.</p>',
    '<p>Họ gỡ từng bàn một. Hết giờ, 12-12. Vào hiệp phụ, ai ghi trước thì thắng ngay. Georgia Latch ghi.' + C('vang', 'Xem bàn thắng vàng') + '</p>',
    '<p>Trận đấu tắt như công tắc: không còn giây nào để gỡ. Môn này có tên là <b>lacrosse</b>, bản sáu người sẽ có mặt ở Olympic 2028. Người Việt gần như chưa ai chơi. Nhưng cái trò dùng vợt có lưới để truyền tay nhau một quả bóng thì đã có gần chín trăm năm.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: quả bóng không chịu nằm yên', t: [
    '<p>Người chạy hết sức, vợt đưa qua đưa lại như ru em, và bóng <b>không rơi</b>.' + C('lac', 'Xem') + '</p>',
    '<p>Cái lưới nông tới mức chỉ cần đứng khựng lại là bóng lăn ra. Nó nằm lại nhờ cổ tay cuộn đều, nhịp theo bước chân. Người chơi lâu năm làm việc ấy mà không biết mình đang làm.</p>',
    '<p>Rồi trong một nhịp cuộn, bóng bay đi. Người bên kia đưa vợt ra <b>đón như đón quả trứng</b>, lùi lại một chút cho êm. Bảy tám đường như thế nối nhau, không ai chạm tay vào bóng, và cả đội trông như đang chuyền một ý nghĩ.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Sáu đấu sáu, kể cả thủ môn. Đưa bóng vào gôn vuông 1,83 mét là một bàn.</p>',
      '<ul><li>Bốn hiệp, mỗi hiệp <b>tám phút</b>.</li><li>Mỗi lần cầm bóng có <b>30 giây</b> để sút.' + C('het', 'Hết giờ thì sao') + '</li><li>Chỉ thủ môn được chạm tay vào bóng.</li><li>Đưa bóng qua giữa sân rồi thì không được đem về.</li></ul>',
      '<p>Quanh gôn có vòng tròn bán kính 3 mét, người tấn công không được giẫm vào. Phạm lỗi thì ra ngoài 30 giây hoặc một phút, đội phải chơi thiếu người. Hòa thì đá hiệp phụ <b>bàn thắng vàng</b>.' + C('vang', 'Xem') + '</p>'
    ] },
    vot: { title: 'Cây vợt', t: [
      '<p>Cán dài chừng một mét, đầu có lưới. Nó là <b>bàn tay thứ ba</b>.' + C('lac', 'Lắc') + C('im', 'Để im') + '</p>',
      '<p>Vợt làm ba việc: giữ, bắt, và ném. Khi ném, đầu vợt đi một vòng cung dài hơn hẳn cánh tay trong cùng thời gian, nên bóng rời đi nhanh hơn nhiều.' + C('vot', 'Ném bằng vợt') + C('tay', 'Ném bằng tay') + '</p>',
      '<p>Vì thế môn này đòi <b>cả hai tay</b>. Chỉ ném được bên phải thì người thủ đứng lệch một bước là hết đường. Người tập nghiêm túc dành nửa buổi cho bên tay vụng, và mấy tháng đầu bên ấy chỉ ném trúng hàng rào.</p>'
    ] },
    chuyen: { title: 'Bóng chạy hay người chạy', t: [
      '<p>Thủ môn vừa bắt được bóng. Làm gì tiếp?' + C('chuyen', 'Chuyền') + C('chay', 'Tự chạy') + '</p>',
      '<p>Bóng bay nhanh hơn bất cứ ai. Ba đường chuyền là qua hết sân, khi đối phương còn đang <b>quay đầu lại</b>.</p>',
      '<p>Ở bản sáu người, thủ môn bắt bóng xong là thành người phát động. Không có giao bóng giữa sân sau mỗi bàn thua: thủ môn <b>nhặt bóng trong lưới ra và chơi luôn</b>. Đội vừa ghi bàn mà còn ăn mừng là mất bàn ngay.</p>'
    ] },
    dongho: { title: 'Ba mươi giây', t: [
      '<p>Đồng hồ đếm ngược cho mỗi lần cầm bóng.' + C('som', 'Sút sớm') + C('kien', 'Chờ') + C('het', 'Hết giờ') + '</p>',
      '<p>Mười giây đầu để băng qua giữa sân. Mười giây tiếp để xếp hình quanh gôn. Mười giây cuối là lúc <b>hàng thủ mỏi mắt</b> nhất.</p>',
      '<p>Gôn không nằm ở cuối sân mà lùi vào <b>mười mét</b>. Người ta có thể đứng sau gôn mà chuyền ra trước. Thủ môn lúc ấy phải ngoái đầu theo bóng, rồi quay lại đón cú sút. Đó là chỗ nhiều bàn thắng ra đời nhất, và cũng là chỗ người mới xem hay bỏ sót.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Bóng nhỏ và nhanh, đừng cố nhìn theo. Nhìn <b>đầu vợt</b>: nó cuộn là đang có bóng.' + C('lac', 'Xem') + '</p>',
      '<p>Sau mỗi cú cản phá, nhìn sang đầu sân bên kia. Ai đã chạy trước rồi? Trận bản sáu người có rất nhiều bàn, nên điều đáng xem là <b>một đội ghi ba bốn bàn liền</b> và đội kia làm gì để cắt.</p>',
      '<p>Ở chung kết nữ World Games 2025, Mỹ thắng Canada 16-8. Thủ môn Mỹ cản <b>mười một cú</b> chỉ trong hiệp đầu. Mỗi cú cản ấy là một lần phản công. Bảng điểm ghi tên người sút, nhưng trận đấu bắt đầu từ người đứng trong khung.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Một cây vợt, một quả bóng cao su, và <b>một bức tường</b>. Người chơi giỏi nào cũng từng ném bóng vào tường hàng nghìn lần.</p>',
      '<p>Đứng cách tường ba mét. Ném, bắt, năm mươi lần tay phải, năm mươi lần tay trái. Khi bắt thì để vợt <b>lùi theo bóng</b>, đừng vụt ra đón.</p>',
      '<p>Chúng tôi chưa tìm được câu lạc bộ lacrosse nào hoạt động đều ở Việt Nam. Thử trước bằng vợt nhựa trẻ em và bóng xốp, cũng ra trò. Nếu bạn đi học ở Mỹ, Canada, Nhật hay Hàn Quốc, trường đại học thường có đội nhận người <b>chưa biết gì</b>.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Stick</b>: cây vợt có lưới.</li><li><b>Goalie</b>: thủ môn.</li><li><b>Sixes</b>: bản sáu người, dùng ở Olympic.</li></ul>',
      '<ul><li><b>Cradle</b>: lắc vợt giữ bóng.' + C('lac', 'Xem') + '</li><li><b>Crease</b>: vòng tròn quanh gôn.</li><li><b>Shot clock</b>: đồng hồ 30 giây.</li><li><b>Ground ball</b>: bóng nằm dưới đất, ai xúc được thì lấy.</li></ul>',
      '<ul><li><b>Draw / face-off</b>: tranh bóng đầu hiệp.</li><li><b>Man-up</b>: đang hơn người vì đối phương bị phạt.</li><li><b>Golden goal</b>: bàn thắng vàng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'du-hoc', name: 'Sinh viên sắp du học', icon: '🎒', intro: 'Trường tôi sắp tới có đội này. Tôi muốn biết trước để khỏi ngơ ngác.', order: ['luat', 'batdau', 'vot', 'chuyen', 'dongho', 'xem', 'thuatngu'],
      notes: { batdau: 'Môn ít người biết thì ai cũng là người mới. Dễ kết bạn hơn vào đội bóng đá.', luat: 'Đồng hồ 30 giây giống bóng rổ. Tự nhiên thấy quen.' } },
    { id: 'me-ru-con', name: 'Mẹ có con nhỏ', icon: '👶', intro: 'Cái động tác lắc vợt kia, tôi làm mỗi đêm.', order: ['vot', 'xem', 'chuyen', 'luat', 'dongho', 'batdau', 'thuatngu'],
      notes: { vot: 'Dừng tay là thức dậy. Đúng thế thật.', xem: 'Người đứng trong khung ít được nhắc tên. Tôi cũng quen rồi.' } },
    { id: 'giao-hang', name: 'Người giao hàng', icon: '🛵', intro: 'Mang một thứ dễ rơi, chạy nhanh, đúng giờ. Tôi hiểu môn này.', order: ['chuyen', 'dongho', 'vot', 'luat', 'xem', 'batdau', 'thuatngu'],
      notes: { chuyen: 'Chuyển cho người gần khách hơn thì nhanh hơn tự chạy. Công ty tôi mất hai năm mới nghĩ ra.', dongho: 'Đồng hồ đếm ngược thì tôi có một cái trong điện thoại.' } },
    { id: 'thich-su', name: 'Người thích lịch sử', icon: '🪶', intro: 'Tôi đọc phần nguồn gốc trước. Phần luật để sau.', order: ['luat', 'xem', 'vot', 'dongho', 'chuyen', 'batdau', 'thuatngu'],
      notes: { luat: 'Bản ngày xưa có khi hàng trăm người, sân dài cả cây số. Nay còn sáu người và tám phút.', xem: 'Người đặt ra trò chơi này còn đang phải xin một chỗ ở Olympic. Đoạn ấy tôi đọc hai lần.' } },
    { id: 'thu-mon', name: 'Thủ môn bóng đá phong trào', icon: '🧤', intro: 'Gôn nhỏ hơn, bóng nhỏ hơn. Tôi tưởng thế là dễ.', order: ['xem', 'chuyen', 'dongho', 'luat', 'vot', 'batdau', 'thuatngu'],
      notes: { xem: 'Mười một cú cản một hiệp. Ở đội tôi, một mùa.', dongho: 'Có người đứng sau lưng mình mà chuyền. Tôi xin phép không đứng ở đó.' } }
  ],
  close: { title: 'Lời kết: trở lại Thành Đô', verb: 'xem', t: [
    '<p>Xem lại bàn thắng ấy lần cuối.' + C('vang', '▸ 13-12') + '</p>',
    '<p>Kém ba bàn thì không có cú sút nào gỡ được cả ba. Chỉ có <b>một bàn</b>, rồi một bàn nữa. Mỗi lần ba mươi giây. Đội Úc không lật ngược trận đấu, họ chỉ làm cho nó gần lại từng chút.</p>',
    '<p>Người Haudenosaunee, một trong những dân tộc đã giữ môn này qua nhiều thế kỷ, gọi nó là món quà của Đấng Sáng Tạo, chơi để làm Người vui và để chữa lành. Nghĩ thế thì đỡ sợ thua hơn. Một món quà thì đâu ai hỏi tỷ số. Ta chỉ cần <b>giữ cho nó đừng rơi</b>, rồi chuyền cho người kế tiếp.' + C('lac', '▸ Lắc đều tay') + '</p>'
  ], challenge: [
    '<p>So hai cách đưa bóng lên. Ghi lại số giây của mỗi cách, rồi đếm người áo đỏ đứng trước gôn.</p>',
    '<p>Đặt quả bóng tennis lên cái vá múc canh, chạy ba mươi mét. Lần đầu giữ im tay, lần sau cuộn nhẹ cổ tay. Lần nào rơi?</p>',
    '<p>Tìm xem một trận bản sáu người. Đếm trong một hiệp: bao nhiêu bàn đến từ phản công sau một cú cản phá?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Quả bóng cao su nặng gần 150 gam và rất cứng. Người mới tập bằng <b>bóng mềm hoặc bóng xốp</b>.</li><li>Nam thi đấu phải đội mũ có lưới che mặt. Nữ thường đeo kính bảo vệ mắt. Ai cũng cần bảo vệ răng.</li><li>Bản sáu người <b>cấm húc người</b>. Không vung vợt ngang đầu ai.</li><li>Thủ môn phải có đủ giáp ngực, giáp cổ, mũ. Không ai được đứng gôn thử cho vui.</li><li>Bị bóng đập vào ngực rồi gục xuống: gọi 115, ép tim ngay nếu không thở, nhờ người tìm máy sốc tim.</li></ul>',
  next: [
    ['Khúc côn cầu trên cỏ', 'Cũng gậy và bóng nhỏ, nhưng bóng ở dưới đất.'],
    ['Bóng ném', 'Cũng vòng cấm quanh gôn, dùng tay không.'],
    ['Bóng rổ', 'Cũng đồng hồ đếm ngược từng lần cầm bóng.']
  ]
};
window.GUIDE.deep = {
  dongho: [
    ['Tính thử: một trận có bao nhiêu lần tấn công?', '<div class="calc">4 hiệp × 8 phút = 32 phút = 1.920 giây<br>Nếu lần nào cũng dùng hết 30 giây: 1.920 ÷ 30 = 64 lần, mỗi đội 32<br>Nếu trung bình 20 giây: 1.920 ÷ 20 = 96 lần, mỗi đội 48</div><p>Vì thế tỷ số thường lên hàng chục. Kém ba bàn giữa trận chưa phải là thua.</p>']
  ],
  vot: [
    ['Số liệu: đồ nghề theo sách luật 2026 – 2028', '<table class="mini"><tr><th></th><th>Nữ</th><th>Nam</th></tr><tr><td>Vợt người chơi</td><td>90 – 110 cm</td><td>100 – 110 cm</td></tr><tr><td>Vợt thủ môn</td><td>90 – 140 cm</td><td>100 – 140 cm</td></tr><tr><td>Mũ che mặt</td><td>chỉ thủ môn</td><td>bắt buộc</td></tr></table><p>Bóng: chu vi 19,7 – 20,3 cm, nặng chừng 142 – 149 g. Húc người bị cấm ở cả hai giải.</p>']
  ],
  xem: [
    ['Tranh luận: người đặt ra trò chơi có được dự Olympic không?', '<p class="debate"><b>Nên:</b> đội Haudenosaunee, gồm những dân tộc bản địa ở vùng biên giới Mỹ và Canada, thi đấu quốc tế dưới lá cờ riêng từ lâu, và nam đang đứng thứ năm thế giới ở bản sáu người. Cả hai chính phủ Mỹ và Canada đều đã lên tiếng ủng hộ. <b>Vướng:</b> Olympic nhận đội theo ủy ban Olympic quốc gia, mà họ không có. Tới đầu tháng 11/2026, vẫn chưa có quyết định.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Mỹ, Canada</b>, rồi tới Úc, Anh, Nhật. Đội Haudenosaunee của người bản địa Bắc Mỹ là một thế lực lâu đời.</p>',
    '<p>Môn này từng có huy chương ở Olympic 1904 và 1908, Canada thắng cả hai, rồi chỉ còn biểu diễn ba lần. Los Angeles 2028 là lần trở lại sau <b>120 năm</b>. Tương lai chưa chắc: nó chưa có trong chương trình ban đầu của Brisbane 2032.</p>',
    '<p>Ở châu Á, Nhật mạnh nhất, Hàn Quốc và Philippines cũng có đội dự giải lớn. Ở Việt Nam môn này gần như chưa có.</p>'
  ],
  events: [
    ['Giải vô địch thế giới nam', '18–27/6/2027', 'Tokyo, Nhật Bản', 'mười sáu đội, bản mười người; gần Việt Nam nhất'],
    ['Giải vô địch thế giới bản sáu người', 'tháng 10/2027', 'Colorado Springs, Mỹ', 'bốn suất Olympic cho nam, bốn cho nữ'],
    ['Olympic 2028', '24–29/7/2028', 'vùng Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
