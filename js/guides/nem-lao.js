/* Nội dung bài "Ném lao cho người mới: cú ném làm đổi luật" – khung ở js/guide.js, minh họa ở stage-nem-lao.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nem-lao-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cây lao bay hết sân', t: [
    '<p>Đông Berlin, 20/7/1984. Uwe Hohn chạy đà, ném. Cây lao bay, bay mãi, rồi cắm xuống ở <b>104,80 mét</b>. Chưa ai từng ném qua một trăm mét. Đến nay cũng chưa ai làm lại được.' + C('hohn', 'Xem cú ném') + '</p>',
    '<p>Sân cỏ giữa đường chạy chỉ dài cỡ một sân bóng, chừng một trăm lẻ mấy mét. Cây lao của Hohn gần bay ra khỏi nó. Bên kia là đường chạy, là người.' + C('hohn', 'Gần hết sân') + '</p>',
    '<p>Hai năm sau, người ta không cấm Hohn. Họ <b>đổi cây lao</b>. Bài này cho bạn ném cùng một cú bằng cây lao cũ và cây lao mới.' + C('cu', 'Lao cũ') + C('moi', 'Lao mới') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chạy rồi đứng khựng', t: [
    '<p>Trong bốn môn ném, chỉ ném lao được <b>chạy đà</b>. Người ném chạy, bắt chéo chân vài bước, rồi chân trước cắm xuống như cọc. Cả người dừng. Cây lao thì đi tiếp.' + C('moi', 'Xem cú ném') + '</p>',
    '<p>Nhìn cơ thể lúc chân cọc cắm xuống: ngực ưỡn, tay còn ở tít phía sau. Hình ấy giống hệt một cây cung đã giương. Người ta gọi đúng như vậy.' + C('nadeem', 'Cây cung của Nadeem') + '</p>',
    '<p>Đây là môn ném xưa nhất loài người, và có lẽ là môn duy nhất trên sân mà tổ tiên ta từng cần để ăn. Người cổ đại săn bằng lao trước khi có chữ viết để kể lại.</p>'
  ] },
  blocks: {
    cay: { title: 'Cây lao cũ và cây lao mới', t: [
      '<p>Lao cũ bay như <b>tàu lượn</b>, nằm ngang mãi rồi hạ xuống gần như phẳng. Lao mới chúc đầu sớm và cắm xuống.' + C('cu', 'Lao cũ') + C('moi', 'Lao mới') + '</p>',
      '<p>Từ 1/4/1986, lao nam bị dời <b>trọng tâm</b> ra trước vài xăng-ti-mét. Chỉ vậy thôi, thành tích ngắn đi khoảng một phần mười. Lao nữ đổi theo năm 1999.' + C('moi', 'Cùng cú ném, lao mới') + '</p>',
      '<p>Ai cũng kể rằng đổi vì sợ lao bay lên khán đài. Liên đoàn thế giới còn nêu một lý do chính khác: lao cũ hay <b>rơi bẹt</b>, trọng tài cãi nhau mãi đầu có chạm trước không. Lao mới cắm xuống, hết cãi.' + C('bung', 'Rơi bẹt là hỏng') + '</p>'
    ] },
    dongtac: { title: 'Chạy, bắt chéo, cắm chân, vung', t: [
      '<p>Bốn việc theo thứ tự: chạy thẳng, bắt chéo vài bước với tay đưa ra sau, <b>cắm chân trước</b>, rồi vung tay qua vai. Tay chậm nhất, và phải để nó chậm.' + C('moi', 'Xem chậm') + '</p>',
      '<p>Cú cắm chân làm nửa dưới dừng lại, nửa trên văng tới, như người ngồi xe phanh gấp. Chân gập gối lúc ấy là mất tốc độ. Đó là thứ đầu tiên huấn luyện viên soi.' + C('nadeem', 'Chân cọc') + '</p>',
      '<p>Khuỷu tay phải <b>cao hơn vai</b>. Vung ngang như ném đá thia lia thì lao cũng bay, nhưng dây chằng mặt trong khuỷu chịu hết. Người ném lao và người ném bóng chày cùng mổ một chỗ đó.</p>'
    ] },
    luat: { title: 'Luật: vạch cong, đầu trước', t: [
      '<ul><li>Lao phải cắm <b>bằng đầu</b> trước, để lại dấu là được, không cần đứng.' + C('bung', 'Rơi bằng bụng') + '</li><li>Không giẫm vạch cong cuối đường chạy.' + C('vach', 'Quá vạch') + '</li><li>Ném qua vai, cầm ở chỗ quấn dây.</li></ul>',
      '<p>Lao nam ít nhất 800 g, dài 2,6 – 2,7 m. Lao nữ 600 g, dài 2,2 – 2,3 m. Đường chạy đà ít nhất 30 mét. Khu lao rơi là hình quạt hẹp hơn các môn khác: 28,96 độ.</p>',
      '<p>Cấm quay lưng hẳn về hướng ném. Lý do: từng có người Tây Ban Nha xoay người ném lao như ném đĩa, bay rất xa, và không ai đoán được nó sẽ bay về đâu. Đuôi lao làm nhám để bay xa cũng bị cấm từ cuối 1991, các kỷ lục lập bằng nó bị xóa.</p>'
    ] },
    kyluc: { title: 'Xa tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam, 800 g</td><td>98,48 m</td><td>73,18 m</td></tr><tr><td>Nữ, 600 g</td><td>72,28 m</td><td>56,37 m</td></tr></table><p>Kỷ lục Việt Nam: Nguyễn Hoài Văn (2019) và Lò Thị Hoàng, người thắng SEA Games 31.</p>',
      '<p>98,48 mét là của Jan Železný, Cộng hòa Séc, năm 1996, bằng lao mới. Paris 2024, Arshad Nadeem ném <b>92,97 mét</b>, phá kỷ lục Olympic, đem về huy chương vàng điền kinh đầu tiên cho Pakistan.' + C('nadeem', 'Cú ném ở Paris') + '</p>',
      '<p>Người về nhì là Neeraj Chopra của Ấn Độ, 89,45 mét. Hai nước láng giềng vốn căng thẳng, hai người ném lao thì vẫn bắt tay chúc mừng nhau. Huấn luyện viên một thời của Chopra tên là <b>Uwe Hohn</b>.' + C('hohn', 'Hohn') + '</p>'
    ] },
    thu: { title: 'Muốn thử: quả bóng, rồi cây que', t: [
      '<p>Đừng cầm lao thật ngay. Ném <b>bóng nhỏ</b> qua vai, khuỷu cao, chân trái trước (nếu thuận phải). Ném vào tường, nghe tiếng bóng chạm. Tuần hai buổi, mỗi buổi ba mươi quả nhẹ.</p>',
      '<ul><li>Rồi ném lao nhựa đầu mềm loại cho trẻ em.</li><li>Đi bộ ba bước rồi ném, chưa chạy.</li><li>Nhìn lao rời tay: đầu và đuôi phải đi cùng một đường.</li></ul><p>Lao lắc đuôi là do kéo tay chệch khỏi hướng thân lao.' + C('moi', 'Lao đi thẳng') + '</p>',
      '<p>Vai và khuỷu cần thời gian. Tăng số lần ném không quá một phần mười mỗi tuần. Đau mặt trong khuỷu thì dừng hẳn, không ném qua cơn đau: đó là dây chằng, không phải cơ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Chuôi quấn dây</b>: chỗ cầm, ở gần trọng tâm.</li><li><b>Vạch cong</b>: cuối đường chạy đà.</li></ul>',
      '<ul><li><b>Bước chéo</b>: các bước ngang trước khi ném.</li><li><b>Chân cọc</b>: chân trước cắm thẳng.</li></ul>',
      '<ul><li><b>Trọng tâm</b>: điểm lao cân bằng trên một ngón tay.</li><li><b>Tâm áp lực</b>: điểm gió dồn lực vào. Nằm sau trọng tâm thì đầu lao chúc xuống.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Lao nằm bẹp trên cỏ mà vẫn được tính à?', order: ['luat', 'cay', 'dongtac', 'kyluc', 'thu', 'thuatngu'],
      notes: { luat: 'Được, miễn là đầu chạm trước. Lao thời nay cắm xiên nên bạn ít thấy cảnh ấy.', dongtac: 'Nhìn chân trước. Nó thẳng thì đợi con số đẹp.' } },
    { id: 'tre-em', name: 'Đứa trẻ hay ném đá', icon: '🪨', intro: 'Cháu ném qua được mái nhà bác Tư.', order: ['thu', 'dongtac', 'cay', 'luat', 'kyluc', 'thuatngu'],
      notes: { thu: 'Tay ném của cháu tốt đấy. Mái nhà bác Tư thì để yên, ra sân bóng.', dongtac: 'Nhiều người ném lao giỏi hồi nhỏ chỉ ném đá với ném bóng.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🎯', intro: 'Chạy hết sức thì dễ. Chạy hết sức rồi dừng trong một bước mới khó.', order: ['dongtac', 'cay', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { cay: 'Lao mới tha thứ ít hơn. Ném lệch vài độ là nó chúc đầu ngay.', kyluc: 'Chín mươi mét là câu lạc bộ. Vào rồi thì cả đời được giới thiệu bằng con số đó.' } },
    { id: 'ky-su', name: 'Kỹ sư hàng không', icon: '📐', intro: 'Một cái máy bay không cánh, không lái, không động cơ.', order: ['cay', 'dongtac', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { cay: 'Dời trọng tâm vài xăng-ti-mét, đổi cả môn thể thao. Tôi mà viết luận văn thì viết về chuyện này.', luat: 'Đuôi nhám giữ luồng khí bám lâu hơn, giống vết lõm trên quả bóng golf.' } },
    { id: 'bac-si', name: 'Bác sĩ thể thao', icon: '🩺', intro: 'Tôi gặp họ khi họ đã ném xong.', order: ['thu', 'dongtac', 'cay', 'luat', 'kyluc', 'thuatngu'],
      notes: { thu: 'Khuỷu đau nhói phía trong khi ném là đèn đỏ. Đừng chườm rồi ném tiếp.', dongtac: 'Vai và khuỷu chỉ là chỗ trả tiền. Hóa đơn viết ở hông.' } }
  ],
  close: { title: 'Lời kết: trở lại Berlin', verb: 'xem', t: [
    '<p>Hohn thôi thi đấu chỉ vài năm sau đó. Lao đổi, sổ kỷ lục mở trang mới. Con số 104,80 nằm lại một mình, không ai phá được nữa vì cây lao ấy đã thôi dùng.' + C('hohn', '▸ Xem lại cú ném') + '</p>',
    '<p>Thử ném lại bằng lao mới. Cùng tay ấy, cùng đà ấy.' + C('moi', '▸ Bằng lao mới') + C('cu', '▸ Bằng lao cũ') + '</p>',
    '<p>Ba mươi ba năm sau cú ném, ông già ném quá một trăm mét sang Ấn Độ dạy một cậu trai ném gần chín mươi. Kỷ lục thì khóa lại được, cách ném thì vẫn truyền tay.' + C('nadeem', '▸ Paris 2024') + C('hohn', '▸ Berlin 1984') + '</p>'
  ], challenge: [
    '<p>Gấp hai máy bay giấy giống nhau, kẹp ghim vào mũi một chiếc. Phóng cùng sức. Chiếc nào chúc đầu? Đó là lao mới.</p>',
    '<p>Ném một quả bóng nhỏ đứng yên, rồi ném sau ba bước và cắm chân trước. Xa thêm bao nhiêu bước chân?</p>',
    '<p>Dưới một chung kết ném lao trên YouTube, dừng hình đúng lúc chân cọc chạm đất. Ai còn để tay thẳng ở phía sau? So với bảng kết quả.</p>'
  ] },
  warn: '<p><b>Trước khi ném</b></p><ul><li>Lao là vật nhọn. Cầm đi thì đầu chúc xuống đất, không chạy khi cầm lao đi nhặt.</li><li>Chỉ ném khi phía trước trống hẳn người. Nhổ lao: nhìn phía sau trước khi rút.</li><li>Trẻ em chỉ dùng lao nhựa đầu mềm.</li><li>Bị lao đâm: <b>không rút ra</b>, giữ yên, ép quanh vết thương, gọi 115.</li></ul>',
  next: [
    ['Ném đĩa', 'Ở đó người ta đi tìm gió, còn luật thì để yên.'],
    ['Bóng chày', 'Cùng cái khuỷu tay ấy, một trăm lần mỗi trận.'],
    ['Bắn cung', 'Cây cung thật, và cái đích đứng yên.']
  ]
};
window.GUIDE.deep = {
  cay: [
    ['Cơ chế: vì sao dời vài xăng-ti-mét mà chúc đầu', '<p>Trọng lực kéo lao ở <b>trọng tâm</b>. Gió nâng lao ở <b>tâm áp lực</b>. Lao cũ có hai điểm ấy gần trùng nhau, nên gió nâng mà không lật. Lao mới dời trọng tâm ra trước, lực nâng nằm phía sau, đẩy đuôi lên và đầu xuống.</p><p>Trong mô hình của bài, cùng một cú ném, lao mới mất chừng 17 mét. Ngoài đời, thành tích của nhóm đầu giảm khoảng một phần mười ngay mùa 1986. Các nguồn ghi độ dời là 3 hoặc 4 cm.</p>'],
    ['Tranh luận: đổi dụng cụ để kìm người?', '<p class="debate"><b>Phía ủng hộ:</b> sân có giới hạn, an toàn và phán quyết rõ ràng quan trọng hơn con số. <b>Phía tiếc:</b> cú bay đẹp nhất của môn này đã bị xóa bằng một bản vẽ kỹ thuật; người khỏe được lợi, người ném khéo tay bị thiệt.</p>']
  ],
  dongtac: [
    ['Nghiên cứu: khuỷu tay người ném lao', '<p>Hadley và cộng sự (J Shoulder Elbow Surg, 2022) theo dõi 16 người ném lao mổ tái tạo dây chằng trong khuỷu. 62,5% trở lại thi đấu, trung bình sau 12,2 tháng. Số người ít nên chỉ xem như một gợi ý. <a href="https://doi.org/10.1016/j.jse.2021.10.003" rel="noopener">Bài gốc</a>.</p>']
  ],
  kyluc: [
    ['Số liệu: sáu lần ném của Nadeem ở Paris', '<table class="mini"><tr><th>Lượt</th><th>Mét</th></tr><tr><td>1</td><td>hỏng</td></tr><tr><td>2</td><td>92,97</td></tr><tr><td>3</td><td>88,72</td></tr><tr><td>4</td><td>79,40</td></tr><tr><td>5</td><td>84,87</td></tr><tr><td>6</td><td>91,79</td></tr></table><p>Kỷ lục Olympic cũ là 90,57 mét của Andreas Thorkildsen, Bắc Kinh 2008. Riêng lượt cuối của Nadeem cũng đã vượt qua nó.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Bao đời nay là môn của <b>Bắc Âu, Đức, Séc</b>. Phần Lan coi nó như môn quốc hồn. Mười năm gần đây <b>Ấn Độ, Pakistan</b> làm cả Nam Á thức đêm xem ném lao. Ở <b>Việt Nam</b>, Lò Thị Hoàng, người giữ kỷ lục quốc gia nữ, là cái tên cần nhớ.</p>',
    '<p>Chung kết ném lao nam thường đặt vào buổi tối cuối của các giải lớn. Tìm “javelin final” trên kênh chính thức là có bản đầy đủ. Nữ thì để ý Yan Ziyi của Trung Quốc, còn rất trẻ mà đã ném quá 71 mét.</p>',
    '<p>Môn này đổi bản đồ nhanh lạ thường: vô địch thế giới 2025 tới từ Trinidad và Tobago ở nam, Ecuador ở nữ. Không cần sân đẹp, không cần đường nhựa. Cần cánh tay từng ném nhiều từ nhỏ, và một người biết dạy.</p>'
  ],
  events: [
    ['Diamond League', 'tháng 5 – 8/2027, chặng đầu ở Doha', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân xem trực tiếp'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
