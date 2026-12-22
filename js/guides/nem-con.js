/* Nội dung bài "Ném còn cho người mới" – khung ở js/guide.js, minh họa ở stage-nem-con.js
   Viết 22/12/2026. Cột, vòng, quả còn, ý nghĩa theo Luật Minh Khuê, VnExpress, cổng thông tin Thái Nguyên; lễ hội ba nước theo VNS, Báo Lào Cai. Tốc độ ném là phép tính. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nem-con-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cả làng ngửa cổ', t: [
    '<p>Giữa cánh đồng vừa gặt có một cây mai cao chừng ba mươi mét. Trên ngọn là một cái vòng, dán giấy, đề chữ Nhật và chữ Nguyệt. Cả làng đứng dưới, ngửa cổ.</p>',
    '<p>Người ta tin rằng nếu cả hội không ai ném lọt, <b>năm ấy dân bản kém may</b>. Chuyện này VnExpress ghi lại từ một hội Lồng Tồng.' + C('hoilang', 'Xem') + '</p>',
    '<p>Tôi nghĩ tới người ném quả thứ một trăm. Tay mỏi. Chín mươi chín quả trước đã rơi xuống ruộng. Quả này không còn là của riêng họ nữa.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một cái đuôi nhiều màu', t: [
    '<p>Quả còn bay có đuôi. Tua vải xanh, đỏ, vàng xòe ra, uốn một đường qua nền trời xám tháng Giêng.' + C('lotvong', 'Xem') + '</p>',
    '<p>Bên trong là hạt: thóc, hạt bông, có nơi thêm hạt vừng, hạt cải. Người ta ném lên trời đúng thứ mà ít hôm nữa sẽ gieo xuống đất.</p>',
    '<p>Ở nhiều hội của người Tày, lúc tan hội, thầy cúng rạch quả còn, tung hạt ra cho mọi người hứng về trộn vào giống nhà mình. Tôi chưa thấy môn nào có lễ trao giải đẹp hơn thế.</p>'
  ] },
  blocks: {
    quacon: { title: 'Quả còn', t: [
      '<p>Một túi vải vuông nhồi hạt, một sợi dây, mấy chùm tua.' + C('mauquacon', 'Xem') + '</p>',
      '<p>Mảnh vải chừng <b>18 cm mỗi cạnh</b>, gấp chéo bốn góc vào, nhồi thóc hoặc hạt bông, khâu kín. Dây dài khoảng nửa sải tay. Tua gắn ở góc và dọc dây.</p>',
      '<p>Còn thường có 4 tới 8 múi, người khéo làm tới 12 múi, mỗi múi một màu. Tua không chỉ để đẹp: nó kéo lại phía sau, giữ cho quả còn bay đầu đi trước, giống đuôi diều.</p>'
    ] },
    luat: { title: 'Luật chơi', t: [
      '<p>Ném quả còn <b>lọt qua vòng</b> trên ngọn cột. Ai lọt trước, người ấy có thưởng.' + C('lotvong', 'Xem') + '</p>',
      '<p>Cột cao từ <b>10 mét</b> (nhiều nơi của người Thái, người Mường) tới <b>20, 30 mét</b> (nhiều nơi của người Tày, người Nùng). Vòng rộng chừng 50 tới 70 cm.</p>',
      '<p>Có nơi dán giấy kín vòng: một mặt đỏ là mặt trời, một mặt vàng là mặt trăng, ném thủng giấy mới tính. Có nơi chia đội, tính điểm. Không có một bộ luật chung cho cả nước, nên tới hội nào thì hỏi hội ấy.</p>'
    ] },
    nem: { title: 'Cách ném', t: [
      '<ol><li>Nắm giữa dây hoặc cuối dây.</li><li>Quay vài vòng bên hông.</li><li>Buông khi quả còn đang đi lên.</li></ol><p>' + C('quayday', 'Xem') + '</p>',
      '<p>Buông <b>sớm</b> thì bay ra trước mặt. Buông <b>muộn</b> thì bay ngược ra sau đầu, và mọi người tản ra rất nhanh.</p>',
      '<p>Quay chậm và đều hơn là quay mạnh. Vòng quay cuối cùng quyết định, các vòng trước chỉ để tay nhớ nhịp. Vai thả lỏng, mắt nhìn vòng chứ không nhìn quả còn.</p>'
    ] },
    ngam: { title: 'Ngắm sao cho lọt', t: [
      '<p>Vòng dựng đứng. Quả còn phải <b>bay ngang qua</b>, không phải rơi từ trên xuống.</p>',
      '<p>Vậy nên hãy ném để quả còn <b>lên tới đỉnh đường bay đúng chỗ cái vòng</b>. Lúc ấy nó đi chậm nhất và đi ngang.' + C('lotvong', 'Xem') + '</p>',
      '<p>Nhanh hơn chừng <b>3 phần trăm</b> là đã bay cao hơn nửa mét, đúng bằng bề rộng cái vòng.' + C('quacao', 'Xem') + ' Vì vậy người ném giỏi không ném mạnh. Họ ném y như lần trước.</p>'
    ] },
    ynghia: { title: 'Ném cho người, ném cho trời', t: [
      '<p>Có hai kiểu. Ném qua vòng để cầu mùa. Và <b>ném cho nhau</b>, trai một bên, gái một bên.' + C('giaoduyen', 'Xem') + '</p>',
      '<p>Lúc đầu ném qua lại cho vui. Rồi có người chỉ ném cho một người. Ở nhiều nơi người Mường, bên thua để lại một vật làm tin, tan hội thì quay lại lấy. Nghĩa là có cớ để gặp lần nữa.</p>',
      '<p>Vòng tròn là trời đất, mặt trời và mặt trăng; quả còn lọt qua là âm dương hòa hợp. Người Thái còn gọi nó là hình con rồng. Mỗi dân tộc kể một cách, và tôi nghĩ không cần chọn cách nào đúng nhất.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một quả còn: tự khâu, hoặc mua ở hội.</li><li>Một bãi trống, không dây điện.</li><li>Một cái vòng treo cao 3 mét, rồi nâng dần.</li></ul>',
      '<p>Tự làm cho trẻ: chiếc tất cũ, một nắm gạo, buộc dây 50 cm, gắn vài dải ruy băng. Nhẹ thôi, chừng một quả cam nhỏ.</p>',
      '<p>Tập ba bước: ném cho bạn bắt cách 8 mét; ném qua vòng thấp; rồi mới lên cột 10 mét. Ném hai mươi quả thì nghỉ, vì vai làm việc nhiều hơn bạn tưởng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Quả còn</b>: túi vải nhồi hạt, có dây.' + C('mauquacon', 'Xem') + '</li><li><b>Cây còn</b>: cột tre, mai có vòng ở ngọn.</li></ul>',
      '<ul><li><b>Lồng Tồng</b>: hội xuống đồng của người Tày, Nùng.</li><li><b>Tọt con vong</b>: ném còn qua vòng, tiếng Thái.</li></ul>',
      '<ul><li><b>Cây mai</b>: một loài tre to, thẳng, cao, hay dùng làm cột.</li><li><b>Con cuống</b>: tên người Thái gọi cả quả còn lẫn dây, tua.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Khách đi hội', icon: '🎒', intro: 'Tôi ném quả đầu tiên. Nó bay ra sau lưng.', order: ['luat', 'nem', 'quacon', 'ngam', 'ynghia', 'batdau', 'thuatngu'],
      notes: { nem: 'Bác đứng cạnh cười, rồi cầm tay tôi quay thử một vòng.', luat: 'Ném được bao nhiêu quả cũng được. Ruộng rộng mà.' } },
    { id: 'nguoi-khau', name: 'Người khâu còn', icon: '🪡', intro: 'Cả buổi tối cho một quả. Sáng mai nó bay ba giây.', order: ['quacon', 'ynghia', 'luat', 'nem', 'ngam', 'batdau', 'thuatngu'],
      notes: { quacon: 'Nhồi chặt quá thì cứng, lỏng quá thì méo. Bóp vào thấy hạt chạy nhẹ là vừa.', batdau: 'Đường khâu gấp đôi ở chỗ buộc dây. Chỗ ấy hay bung nhất.' } },
    { id: 'thay-co', name: 'Thầy cô', icon: '🏫', intro: 'Một tiết thể dục, một tiết thủ công, một tiết vật lý. Một túi vải.', order: ['batdau', 'quacon', 'nem', 'luat', 'ngam', 'ynghia', 'thuatngu'],
      notes: { ngam: 'Cho học sinh quay phim chậm, tìm đỉnh đường bay. Các em tự nhìn ra.', batdau: 'Chia hàng, mọi người ném cùng một chiều, rồi cùng đi nhặt.' } },
    { id: 'nguoi-tre', name: 'Người trẻ xa quê', icon: '🏙️', intro: 'Mẹ gọi: mùng mười có về không. Tôi nhìn lịch họp.', order: ['ynghia', 'luat', 'quacon', 'nem', 'ngam', 'batdau', 'thuatngu'],
      notes: { ynghia: 'Bà nội bảo hồi ấy ông ném trượt vòng suốt. Ông chỉ ném trúng bà.', luat: 'Cột vẫn chỗ cũ. Chỉ có tôi thấp đi so với trong trí nhớ.' } },
    { id: 'nguoi-tinh', name: 'Người thích tính toán', icon: '📐', intro: 'Một cái vòng nửa mét, cao mười mét. Tôi lấy giấy ra.', order: ['ngam', 'nem', 'luat', 'quacon', 'batdau', 'ynghia', 'thuatngu'],
      notes: { ngam: 'Sai ba phần trăm là trượt. Bác nông dân bên cạnh không tính gì, ném lọt.', nem: 'Góc buông mới là ẩn số khó nhất.' } }
  ],
  close: { title: 'Lời kết: quả thứ một trăm', verb: 'ném', t: [
    '<p>Trở lại cánh đồng. Cái vòng vẫn ở đó, chưa ai làm thủng tờ giấy.</p>',
    '<p>Điều tôi thích nhất ở niềm tin kia là nó khiến không ai đứng ngoài. Một người ném lọt, <b>cả bản được năm lành</b>.' + C('hoilang', '▸ Xem lại') + ' Cho nên khi bạn trượt, người ta không cười bạn. Người ta nhặt quả còn, đưa lại, bảo: thử nữa đi.</p>',
    '<p>Tôi không biết trò này có làm lúa tốt hơn không. Nhưng một nơi mà ai cũng mong người khác ném trúng thì chắc là một nơi được mùa.</p>'
  ], challenge: [
    '<p>Xem hai cảnh lọt vòng và quá cao ở tốc độ Chậm. Lúc ở ngang vòng, quả còn đang đi lên, đi ngang hay đi xuống?</p>',
    '<p>Khâu một quả còn từ tất cũ và gạo. Ném qua một cái vòng treo cao ba mét, hai mươi quả, đếm số lần lọt.</p>',
    '<p>Hỏi một người lớn tuổi: hồi trẻ hội xuân làng mình chơi gì.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Tránh xa dây điện, cây cao, đường xe chạy.</li><li>Không ai đứng dưới chân cột hay sau lưng người đang quay dây.</li><li>Nhồi hạt, đừng nhồi sỏi đá.</li><li>Cột phải do người có nghề dựng, chằng dây chắc; gió lớn thì hạ.</li><li>Khởi động vai trước khi ném.</li></ul>',
  next: [
    ['Bắn nỏ', 'Một môn khác của hội xuân vùng cao, cần tay yên.'],
    ['Đẩy gậy', 'Hai người, một cây tre, mười giây im lặng.'],
    ['Ném lao', 'Cũng là chuyện góc và nhịp, dài hơn nhiều.']
  ]
};
window.GUIDE.deep = {
  ngam: [
    ['Phép tính: ném lên vòng cao 10 mét', '<div class="calc">tay buông ở cao chừng 1,8 m, cần lên thêm 8,2 m<br>vận tốc đi lên = căn của (2 × 9,8 × 8,2) ≈ <b>12,7 m/s</b><br>thời gian lên ≈ 1,3 giây<br>đứng cách cột 8 m: đi ngang 6,2 m/s<br>tổng lại ≈ <b>14,1 m/s, chừng 51 km/h</b></div><p>Chưa tính sức cản không khí. Tua vải làm chậm lại, nên thật ra phải ném nhanh hơn một chút.</p>'],
    ['Phép tính: sai 3% thì lệch bao nhiêu', '<div class="calc">độ cao tỉ lệ với bình phương vận tốc<br>1,03 × 1,03 = 1,061<br>8,2 m × 0,061 ≈ <b>0,5 m</b></div><p>Bằng cả bề ngang vòng.</p>']
  ],
  luat: [
    ['Bảng: mỗi vùng một cây còn', '<table class="mini"><tr><th></th><th>Thái, Mường (nhiều nơi)</th><th>Tày, Nùng (nhiều nơi)</th></tr><tr><td>Cột</td><td>tre, chừng 10 m</td><td>mai, 20 – 30 m</td></tr><tr><td>Vòng</td><td>50 – 70 cm</td><td>có dán giấy đỏ, vàng</td></tr><tr><td>Hạt nhồi</td><td>thóc, hạt bông</td><td>thêm vừng, cải</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khắp vùng núi phía Bắc và miền tây Nghệ An, Thanh Hóa: người Thái, Tày, Nùng, Mường. Mùa chính là <b>tháng Giêng</b>.</p>',
    '<p>Có cả <b>lễ hội ném còn ba nước</b> Việt Nam – Lào – Trung Quốc, hai năm một lần, luân phiên. Lần thứ 9 ở Điện Biên, 19 – 21/12/2025.</p>',
    '<p>Hội Lồng Tồng Ba Bể năm 2026 còn có cuộc thi <b>khâu còn</b>: 19 đội, mỗi đội ba người, một tiếng phải xong ít nhất mười quả. Nếu chỉ xem được một thứ, tôi sẽ xem cuộc ấy.</p>'
  ],
  events: [
    ['Hội Lồng Tồng Ba Bể', 'mùng 9 và mùng 10 tháng Giêng (năm 2027 là 14 – 15/2)', 'khu vực hồ Ba Bể, Thái Nguyên', 'tới tận nơi'],
    ['Lễ hội ném còn ba nước', 'hai năm một lần; kỳ 2027 tôi chưa thấy công bố', 'vùng biên Việt Nam, Lào, Trung Quốc', 'báo và đài các tỉnh'],
    ['Hội xuân các xã vùng cao', 'sau Tết', 'Điện Biên, Sơn La, Lạng Sơn, Cao Bằng, Tuyên Quang, Nghệ An…', 'hỏi trước ngày với xã']
  ]
};
})();
