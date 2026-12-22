/* Nội dung bài "Chèo kayak và SUP cho người mới: đọc gió trước khi xuống nước" – khung ở js/guide.js, minh họa ở stage-cheo-kayak-va-sup.js
   Viết 22/12/2026. Aleksander Doba theo ExplorersWeb, Wikipedia; an toàn theo RNLI; quy định Đà Nẵng theo VTV8 4/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'cheo-kayak-va-sup-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chèo vững', 'Chuyên sâu'],
  open: { title: 'Mở đầu: 110 ngày, một mái chèo, tuổi 70', t: [
    '<p>Ngày 3/9/2017, một chiếc kayak cập bến Le Conquet, nước Pháp. Người trên thuyền là Aleksander Doba, người Ba Lan, <b>70 tuổi</b>. Ông xuất phát từ New Jersey, Mỹ. Ông đã chèo 110 ngày.' + C('doba', 'Xem đường ông đi') + '</p><p>Đó là lần thứ ba ông vượt Đại Tây Dương bằng kayak.</p>',
    '<p>Giữa đường bánh lái hỏng, một tàu hàng ghé lại giúp sửa. Hai cơn bão chặn ở đoạn cuối. Ông có thể ghé một hòn đảo gần hơn, nhưng ông muốn chạm <b>đất liền</b> cho trọn.' + C('doba', 'Xem lại') + '</p>',
    '<p>Chúng ta thì chỉ định thuê ván một tiếng ở bãi tắm. Nhưng thứ quyết định chuyến đi của Doba và chuyến của bạn là một: <b>gió</b>. Bài này nói về cách ngồi, cách đứng, cách chèo thẳng, và nhất là cách nhìn gió trước khi đẩy ván ra.' + C('ra', 'Nhìn gió') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đi mà không có tiếng máy', t: [
    '<p>Năm giờ sáng, nước phẳng. Mái chèo xuống, nước tách ra, một tiếng “tủm” nhỏ. Thành phố ở sau lưng, chưa ai gọi điện cho bạn.' + C('lang', 'Nước lặng') + '</p>',
    '<p>Trên kayak bạn nhìn thế giới từ độ cao của con vịt. Trên ván đứng, bạn nhìn từ trên xuống: rong, cá, và bóng của chính mình. Hai cách nhìn, cùng một mặt nước.' + C('ngoi', 'Ngồi') + C('dung', 'Đứng') + '</p>',
    '<p>Đây là môn hiếm hoi mà chậm lại không bị coi là lười. Vào một nhánh sông hẹp, gác mái, để nước đưa. Con cò không bay. Nó coi bạn là một khúc gỗ biết điều.</p>'
  ] },
  blocks: {
    chon: { title: 'Kayak hay ván đứng', t: [
      '<ul><li><b>Kayak</b>: ngồi, mái hai đầu. Khó lật, đi xa, đỡ bị gió đẩy.' + C('ngoi', 'Xem') + '</li><li><b>Ván đứng (SUP)</b>: đứng, mái một đầu. Tập thăng bằng, nhìn đẹp, sợ gió.' + C('dung', 'Xem') + '</li></ul><p>Buổi đầu, trẻ nhỏ, người lớn tuổi: chọn kayak đôi loại ngồi trên.</p>',
      '<p>Ván cho người mới: loại bơm hơi, dài khoảng 3,2 mét, <b>rộng từ 80 cm</b>. Ván hẹp đi nhanh nhưng chòng chành. Kayak có hai loại: ngồi trên mặt (lật thì leo lại được) và ngồi trong khoang (khô hơn, nhưng phải học thoát ra).</p>',
      '<p>Cái ổn định của ván tới từ <b>bề rộng</b> nhiều hơn bề dài: độ vững ban đầu tăng xấp xỉ theo lũy thừa ba của bề rộng. Rộng thêm 10% thì vững thêm chừng 33%. Vì vậy mười phân chiều ngang đáng tiền hơn nửa mét chiều dọc.' + C('song', 'Thử có sóng') + '</p>'
    ] },
    thang: { title: 'Giữ thăng bằng', t: [
      '<p>Bắt đầu <b>quỳ</b>, chèo vài phút rồi mới đứng.' + C('quy', 'Quỳ') + '</p><p>Đứng: hai chân ngang tay cầm giữa ván, rộng bằng hông, gối mềm. Mắt nhìn <b>xa</b>, đừng nhìn chân.' + C('dung', 'Đứng') + '</p>',
      '<p>Sóng tới thì chùng gối và <b>đặt mái xuống nước</b>. Mái đang quạt là điểm tựa thứ ba. Người rút mái lên cao lúc hoảng là người sắp ngã.' + C('song', 'Có sóng') + '</p><p>Ngã thì ngã ra xa ván, ngửa người, đừng cắm đầu.</p>',
      '<p>Leo lại lên ván: bơi tới giữa ván, một tay nắm tay cầm, <b>đạp chân cho người nổi ngang</b> rồi trườn lên bụng. Ai cố đu lên từ dưới sẽ kéo lật ván vào mặt mình. Tập động tác này ở chỗ nước ngang ngực, trước khi đi đâu xa.' + C('quy', 'Lên quỳ trước') + '</p>'
    ] },
    cheo: { title: 'Chèo cho thẳng', t: [
      '<p>Chèo một bên mãi thì ván quay sang bên kia.' + C('mot', 'Xem') + ' Chèo vài nhịp rồi đổi bên.' + C('doi', 'Đổi bên') + '</p><p>Cong của mái ván đứng phải <b>hướng ra trước</b>. Gần như ai cũng cầm ngược lần đầu.</p>',
      '<ul><li>Với tới trước, cắm trọn lá mái xuống nước.</li><li>Kéo <b>người tới mái</b>, dùng lưng và hông, đừng chỉ dùng tay.</li><li>Rút ra khi mái tới ngang bàn chân.</li></ul><p>Muốn quay: quạt một vòng cung rộng.' + C('quat', 'Quạt vòng') + '</p>',
      '<p>Kéo quá bàn chân thì lực chuyển thành kéo ván chìm xuống và quay đi, tốn sức vô ích. Người chèo nhanh dùng nhịp <b>ngắn, dày, ở phía trước</b>. Với kayak, xoay thân từ hông: nếu hôm sau chỉ mỏi bắp tay thì bạn chèo sai rồi, phải mỏi hai bên sườn mới đúng.' + C('mot', 'Xem lực lệch') + '</p>'
    ] },
    gio: { title: 'Đọc gió: phần quan trọng nhất', t: [
      '<p>Gió thổi <b>từ bờ ra</b> là nguy nhất. Sát bờ nước lặng, ra xa gió mạnh dần, đi thì sướng, về không nổi.' + C('ra', 'Xem cái bẫy') + '</p><p>Đứng trên bờ, quay lưng về đất liền: gió đập vào <b>lưng</b> bạn thì đừng ra.</p>',
      '<p>Quy tắc: <b>đi ngược gió trước</b>, về xuôi gió.' + C('vao', 'Gió vào bờ') + ' Người mới dừng khi gió quá cấp 3, tức lúc lá cây rung liên tục và mặt nước bắt đầu có gợn trắng lác đác.</p><p>Bị trôi: quỳ hoặc nằm xuống, chèo sát ván. Không về được thì <b>ở lại trên ván</b> và gọi giúp.</p>',
      '<p>Lực gió tăng theo bình phương tốc độ. Người đứng trên ván là một cánh buồm cao hơn một mét rưỡi; quỳ xuống bớt gần nửa. Kayak thấp hơn nữa. Nhìn thêm hai thứ: <b>thủy triều</b> (triều rút kéo ra cửa sông) và mây dông buổi chiều.' + C('khong', 'So với lúc không gió') + '</p>'
    ] },
    do: { title: 'Đồ mang theo', t: [
      '<ul><li><b>Áo phao</b>, mặc chứ không buộc trên ván.</li><li><b>Dây buộc</b> ván vào người.</li><li>Điện thoại trong túi chống nước, <b>đeo trên người</b>.</li><li>Nước uống, mũ, kem chống nắng.</li></ul>',
      '<p>Dây buộc: ở biển, hồ thì cổ chân hoặc bắp chân. Ở <b>sông có dòng chảy</b> thì phải dùng loại tháo nhanh ở thắt lưng, vì dây ở chân mắc vào cành cây sẽ dìm bạn xuống. Đây là điều đội cứu hộ biển Anh nhắc nhiều nhất.</p>',
      '<p>Ở <b>Đà Nẵng</b>, theo quy định báo đăng năm 2026, chèo ván chỉ trong khung 4h30 – 8h và 16h – 18h, ở vùng được phép, bắt buộc áo phao và dây an toàn. Nơi khác quy định khác, hỏi đội cứu hộ của bãi. Báo cho một người trên bờ biết giờ bạn sẽ về.</p>'
    ] },
    dau: { title: 'Chèo ở đâu, thi ở đâu', t: [
      '<p>Buổi đầu nên chọn hồ kín, vịnh lặng, sông chảy chậm. Đi sáng sớm, có người biết chèo đi cùng.' + C('lang', 'Nước lặng') + '</p><p>Chưa ổn thì đừng ra biển mở.</p>',
      '<p>Trong nước, kayak quen thuộc ở Hạ Long, Lan Hạ, Cát Bà, Phong Nha; ván đứng đông ở Đà Nẵng, Nha Trang, Vũng Tàu và các hồ, sông trong thành phố. Đà Nẵng tháng 8/2026 có giải đua ván đứng với 128 người thi.</p>',
      '<p>Kayak <b>nước rút</b> và <b>vượt ghềnh</b> là môn Olympic, bài “Đua thuyền” của trang này kể riêng. Ván đứng thì chưa có ở Olympic, và từng bị hai liên đoàn, lướt sóng và canoe, giành nhau quyền quản lý. Đến giờ mỗi bên vẫn tổ chức giải thế giới của mình.' + C('doi', 'Nhịp đua') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>SUP</b>: ván chèo đứng.' + C('dung', 'Xem') + '</li><li><b>Mái chèo</b>: cán, tay cầm, lá mái.</li><li><b>Vây</b>: miếng dưới đuôi ván giúp đi thẳng.</li><li><b>Trọng tâm</b>: điểm sức nặng dồn về.' + C('quy', 'Xem') + '</li></ul>',
      '<ul><li><b>Leash</b>: dây buộc.</li><li><b>Sit-on-top</b>: kayak ngồi trên mặt.</li><li><b>Sweep</b>: quạt vòng để quay.' + C('quat', 'Xem') + '</li><li><b>Offshore wind</b>: gió từ bờ ra.' + C('ra', 'Xem') + '</li></ul>',
      '<ul><li><b>Catch</b>: lúc lá mái bám nước.</li><li><b>Brace</b>: tì mái xuống nước cho khỏi lật.</li><li><b>Eskimo roll</b>: lật thuyền rồi tự dựng lại.</li><li><b>Portage</b>: vác thuyền chạy bộ, có trong đua marathon.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'du-lich', name: 'Khách du lịch', icon: '🏖️', intro: 'Thuê một tiếng, 40 phút chụp ảnh. Tôi có kế hoạch rõ ràng.', order: ['gio', 'do', 'chon', 'thang', 'cheo', 'dau', 'thuatngu'],
      notes: { gio: 'Đọc mục này trước khi trả tiền thuê. Mất hai phút.', do: 'Chủ thuê đưa áo phao thì mặc. Ảnh vẫn đẹp, tin tôi.' } },
    { id: 'nguoi-moi', name: 'Người mới tập', icon: '🛶', intro: 'Tôi đứng được bốn giây. Bốn giây rất đẹp.', order: ['chon', 'thang', 'cheo', 'gio', 'do', 'dau', 'thuatngu'],
      notes: { thang: 'Nhìn chân là xuống nước ngay. Nhìn cái cây phía bờ bên kia.', cheo: 'Quay vòng vòng ở phút đầu là đúng giáo trình.' } },
    { id: 'gia-dinh', name: 'Gia đình có con nhỏ', icon: '👨‍👩‍👧', intro: 'Con ngồi trước, bố chèo sau. Con là thuyền trưởng, bố là động cơ.', order: ['do', 'chon', 'gio', 'thang', 'cheo', 'dau', 'thuatngu'],
      notes: { do: 'Áo phao trẻ em đúng cỡ, có dây qua háng. Phao tay không thay được.', chon: 'Kayak đôi ngồi trên mặt: lật cũng leo lại được.' } },
    { id: 'tap-luyen', name: 'Người đi tập', icon: '💪', intro: 'Hôm sau tôi đau ở những chỗ trước giờ không biết là có cơ.', order: ['cheo', 'thang', 'gio', 'dau', 'chon', 'do', 'thuatngu'],
      notes: { cheo: 'Mỏi sườn, mỏi lưng: tốt. Đau vai: xem lại cách với tay.', dau: 'Có giải phong trào, tự ghi tên được. Đừng ngại về cuối, ở đó cảnh đẹp hơn.' } },
    { id: 'lon-tuoi', name: 'Người có tuổi', icon: '🧓', intro: 'Ông Doba bảy mươi vượt biển. Tôi sáu lăm, vượt hồ Tây.', order: ['chon', 'gio', 'do', 'cheo', 'thang', 'dau', 'thuatngu'],
      notes: { chon: 'Kayak có tựa lưng. Lên xuống ở chỗ nước ngang gối cho dễ.', gio: 'Đi sáng sớm, về trước khi gió lên. Cũng là giờ đẹp nhất.' } }
  ],
  close: { title: 'Lời kết: trở lại Le Conquet', verb: 'chèo', t: [
    '<p>Xem lại đường của ông Doba. Bây giờ bạn biết mỗi khúc cong trên đó là một cơn gió.' + C('doba', '▸ 110 ngày') + '</p>',
    '<p>Bốn năm sau, tháng 2/2021, ông lên tới đỉnh Kilimanjaro ở tuổi 74. Ông xin nghỉ một chút trước khi chụp ảnh, và ra đi ở đó.' + C('doba', '▸ Xem lại') + '</p>',
    '<p>Có người đi xa vì cần tới đâu đó. Có người đi vì thích tiếng mái chèo. Tôi nghĩ ông thuộc loại thứ hai. Còn bạn, sáng mai trời lặng thì ra hồ, nhớ xem gió, và nhớ mặc áo phao.' + C('lang', '▸ Nước lặng') + '</p>'
  ], challenge: [
    '<p>Trên hình, để gió từ bờ thổi ra. Chèo ra 10 phút thì mất bao lâu để về?</p>',
    '<p>Ra bờ nước gần nhà, quay lưng về đất liền. Hôm nay gió đập vào đâu? Có nên ra không?</p>',
    '<p>Ở chỗ nước ngang ngực, cố ý ngã và leo lại lên ván năm lần. Lần thứ năm mất bao nhiêu giây?</p>'
  ] },
  warn: '<p><b>Trước khi xuống nước</b></p><ul><li>Luôn mặc áo phao, dù biết bơi. Không chèo một mình.</li><li>Không ra khi gió từ bờ thổi ra, có dông, hoặc bãi treo cờ đỏ.</li><li>Gặp nạn: ở lại với ván hoặc thuyền, giơ cao mái chèo vẫy qua lại. Gọi đội cứu hộ của bãi; tìm kiếm cứu nạn <b>112</b>, cấp cứu <b>115</b>.</li><li>Tránh luồng tàu, đập nước, gầm cầu có dòng xoáy. Không uống rượu bia trước khi chèo.</li></ul>',
  next: [
    ['Leo lại lên ván', 'Kỹ năng đáng học trước cả đứng thẳng.'],
    ['Đọc dự báo gió', 'Ba con số cần nhìn trong ứng dụng thời tiết.'],
    ['Lướt sóng', 'Khi bạn đã hết sợ nước động.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Cơ chế: vì sao về lâu gấp mấy lần', '<div class="calc">giả định: chèo 1 m/giây, gió đẩy trôi 0,5 m/giây<br>ra: 1 + 0,5 = 1,5 m/giây, 10 phút được 900 m<br>về: 1 − 0,5 = 0,5 m/giây, mất 30 phút</div><p>Gió đẩy trôi bằng đúng sức chèo thì thời gian về là <b>vô tận</b>. Mà khi mệt, sức chèo của bạn giảm chứ gió thì không.</p>']
  ],
  chon: [
    ['Số liệu: ba kiểu đi trên nước', '<table class="mini"><tr><th></th><th>Ván đứng</th><th>Kayak ngồi trên</th><th>Kayak khoang kín</th></tr><tr><td>Độ khó buổi đầu</td><td>vừa</td><td>dễ</td><td>vừa</td></tr><tr><td>Chịu gió</td><td>kém</td><td>khá</td><td>tốt</td></tr><tr><td>Lật rồi</td><td>dễ leo lại</td><td>leo lại được</td><td>phải học</td></tr></table><p>Đây là so sánh chung, từng mẫu có khác.</p>']
  ],
  dau: [
    ['Tranh luận: ván đứng thuộc về ai', '<p class="debate"><b>Liên đoàn lướt sóng:</b> nó sinh ra từ ván lướt, ở Hawaii. <b>Liên đoàn canoe:</b> nó đi bằng mái chèo, vậy là môn chèo. Năm 2020, Tòa Trọng tài thể thao xử rằng phần Olympic thuộc bên lướt sóng, còn cả hai đều được tổ chức giải. Người chèo thì vui: mỗi năm có hai giải để xem.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Kayak mạnh ở <b>châu Âu</b>: Hungary, Đức, Đan Mạch, Tây Ban Nha. Ván đứng mạnh ở <b>Mỹ, Úc, Tây Ban Nha, Pháp, Nhật Bản</b>.</p><p><b>Việt Nam</b>: ván đứng phát triển nhanh vài năm nay. Giải ở Đà Nẵng 27–30/8/2026 có 128 người đua.</p>',
    '<p>Nơi nào có nước lặng gần nhà thì nơi ấy đông người chèo. Hungary không có biển mà chèo thuộc hàng nhất thế giới, nhờ sông Danube và hồ Balaton.</p>',
    '<p>Xem lần đầu nên chọn đua <b>ván đứng quãng ngắn</b>: xuất phát chen nhau, vòng phao, ngã, leo lên, đuổi tiếp. Còn marathon thì có đoạn <b>vác thuyền chạy bộ</b>, rất đáng chờ.</p>'
  ],
  events: [
    ['Giải ván đứng thế giới của liên đoàn lướt sóng (ISA)', '5–11/4/2027', 'San Clemente, California, Mỹ', 'kênh YouTube của ISA'],
    ['Giải marathon chèo thuyền thế giới', '2–5/9/2027', 'Silkeborg, Đan Mạch', 'kênh của liên đoàn chèo thuyền quốc tế (Paddle Worldwide, tên mới của ICF)'],
    ['Giải ván đứng thế giới của Paddle Worldwide', 'dự kiến tháng 10–11/2027', 'chờ công bố chính thức', 'như trên'],
    ['Đua ván đứng Đà Nẵng', '2026: 27–30/8; 2027 xem thông báo', 'Đà Nẵng', 'ra bãi biển xem, miễn phí']
  ]
};
})();
