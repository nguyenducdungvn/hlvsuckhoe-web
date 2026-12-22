/* Nội dung bài "Xe đạp đường trường cho người mới: trốn gió" – khung ở js/guide.js, minh họa ở stage-xe-dap-duong-truong.js
   Viết 22/12/2026. Lực cản trong đoàn theo mô phỏng của Đại học Eindhoven (2018). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'xe-dap-duong-truong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba người nhìn nhau', t: [
    '<p>Paris, 4/8/2024. Đã gần bốn giờ và hơn 150 cây số. Bốn người phụ nữ dẫn đầu, ba tấm huy chương, còn <b>3 km</b>. Kristen Faulkner, 31 tuổi, người Alaska, đứng lên bàn đạp và đi luôn.</p><p>Ba người kia nhìn nhau.' + C('paris', 'Xem 3 km cuối') + '</p>',
    '<p>Trong ba người ấy có Marianne Vos và Lotte Kopecky, hai tên tuổi lớn nhất của môn này. Họ thừa sức đuổi. Nhưng ai kéo thì người đó chắn gió cho hai người còn lại, rồi thua họ ở nước rút. Thế là <b>không ai kéo</b>. Faulkner thắng 58 giây.' + C('paris', 'Xem lại') + '</p>',
    '<p>Muốn hiểu vì sao ba người khỏe lại chịu thua một người, bạn chỉ cần hiểu một thứ không nhìn thấy: <b>gió</b>.' + C('mot', 'Một mình') + C('giua', 'Giữa đoàn') + ' Bốn mươi năm rồi nước Mỹ mới lại có vàng ở cuộc đua này. Nó đến trong khoảnh khắc ba người cùng chờ người khác làm trước.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một đàn chim biết tính toán', t: [
    '<p>Nhìn từ trực thăng, một đoàn đua trăm rưỡi người thở như một con vật: phình ra trên đường rộng, kéo thành sợi khi gió ngang, dồn lại trước khúc cua.' + C('giua', 'Trong đoàn') + '</p>',
    '<p>Đây là môn mà đối thủ phải <b>hợp tác</b>. Hai kẻ thù trong nhóm bứt phá chia nhau từng phút chắn gió, vì tách ra thì cả hai cùng bị bắt. Rồi tới cây số cuối họ lại trở thành kẻ thù.</p>',
    '<p>Và đây là sân vận động dài nhất thế giới, không bán vé. Người ta kê ghế nhựa trước cửa nhà, đợi ba tiếng, để nhìn ba mươi giây. Ai từng đứng bên quốc lộ mùa Cúp Truyền hình thì hiểu ba mươi giây ấy đáng giá thế nào.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ul><li><b>Đua đồng hàng</b>: cùng xuất phát, ai qua vạch trước thì thắng.</li><li><b>Tính giờ cá nhân</b>: xuất phát lần lượt, một mình với đồng hồ, <b>cấm núp gió</b>.</li><li><b>Đua nhiều chặng</b>: cộng thời gian các ngày. Ít nhất thì mặc áo vàng.</li></ul>',
      '<p>Trong đua nhiều chặng có nhiều cuộc đua chồng lên nhau: tổng thời gian (áo vàng), điểm nước rút (thường là áo xanh), leo núi, tay đua trẻ, đồng đội. Người thắng một chặng có khi đứng cuối bảng chung, và vẫn mãn nguyện.</p>',
      '<p>Cả nhóm về cùng nhau thì được tính <b>cùng một thời gian</b>. Luật nhỏ này định hình cả môn: đội có áo vàng không cần thắng, chỉ cần không để ai đi quá xa. Phần lớn sức của đoàn được dùng để giữ cho không có chuyện gì xảy ra.</p>'
    ] },
    gio: { title: 'Gió: đối thủ thật sự', t: [
      '<p>Ở 40 km/giờ, một mình tốn chừng <b>300 oát</b>.' + C('mot', 'Một mình') + ' Bám sau một người còn khoảng hai phần ba.' + C('sau', 'Bám sau') + ' Giữa đoàn thì gần như đi dạo.' + C('giua', 'Giữa đoàn') + '</p>',
      '<p>Đổi tốc độ mà xem.' + C('v30', '30') + C('v40', '40') + C('v50', '50') + ' Công thắng gió tăng theo <b>lập phương</b> tốc độ. Từ 40 lên 50 km/giờ, nhanh hơn một phần tư mà tốn gần gấp đôi sức.</p>',
      '<p>Năm 2018, nhóm của Bert Blocken ở Đại học Eindhoven mô phỏng một đoàn <b>121 tay đua</b>. Người ở giữa và cuối đoàn chỉ chịu 5 – 10% lực cản so với đi một mình. Trước đó người ta tưởng là 50 – 70%. Con số này giải thích vì sao đoàn lớn gần như luôn bắt được kẻ chạy trốn.</p>'
    ] },
    butpha: { title: 'Bứt phá: canh bạc năm tiếng', t: [
      '<p>Vài người lao đi từ sớm. Đoàn lớn <b>cố ý</b> để họ đi. Câu hỏi là khi nào thì đuổi.' + C('40km', 'Đuổi từ 40 km') + C('30km', 'Đuổi từ 30 km') + '</p>',
      '<p>Quy tắc truyền miệng: mỗi <b>10 km</b> lấy lại được <b>1 phút</b>. Nhóm trước hơn 4 phút thì phải bắt đầu đuổi khi còn hơn 40 km. Bắt sớm quá cũng dở: có người khác đi tiếp, lại phải đuổi từ đầu.</p>',
      '<p>Nguyễn Thị Thật từng ở trong một nhóm như vậy ở Paris 2024. Nhóm đi sớm, có lúc hơn đoàn lớn sáu phút, rồi bị bắt lại. Cô về thứ 73. Bảng kết quả chỉ ghi con số ấy, chứ không ghi mấy chục cây số cô dẫn đầu cuộc đua Olympic.</p>'
    ] },
    vai: { title: 'Mỗi đội là một cỗ máy', t: [
      '<ul><li><b>Đội trưởng</b>: người được cả đội giữ sức cho.</li><li><b>Người phục vụ</b> (domestique): chắn gió, lấy nước.' + C('dau', 'Dẫn đoàn') + '</li><li><b>Chuyên nước rút</b>: 200 mét cuối.</li><li><b>Leo núi</b>: nhẹ cân, sống trên dốc.</li></ul>',
      '<p>Tiếng Pháp <i>domestique</i> nghĩa là người giúp việc. Có người cả đời không thắng chặng nào mà được cả đoàn kính trọng. Khi đội trưởng thủng lốp, họ đưa bánh xe của mình, rồi đứng bên đường chờ.</p>',
      '<p>Ở Olympic, các đội rất nhỏ, tối đa bốn người và không có bộ đàm. Không ai đủ quân để khống chế cuộc đua. Vì thế đường đua Olympic hay có người thắng bất ngờ, và Faulkner là ví dụ đẹp.' + C('paris', 'Xem') + '</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn hai con số ở góc màn hình: <b>còn bao nhiêu km</b> và <b>cách nhau bao lâu</b>. Lấy số phút nhân mười. Lớn hơn số km còn lại thì nhóm trước có cửa thắng.</p>',
      '<p>Rồi nhìn đầu đoàn: màu áo nào đang kéo thì đội đó muốn đuổi. Đoàn kéo thành một hàng dài nghĩa là tốc độ rất cao.' + C('dau', 'Đầu đoàn') + ' Đoàn phình ra như cái quạt là mọi người đang nghỉ.</p>',
      '<p>Khi có <b>gió ngang</b>, vùng ít gió nằm chếch bên cạnh chứ không phải phía sau. Đoàn xếp thành hàng chéo, và mặt đường chỉ đủ chỗ cho chừng chục người. Ai không chen được thì bị cắt đuôi. Những phút ấy trông tẻ nhạt trên màn hình mà lại quyết định cả tuần đua.</p>'
    ] },
    batdau: { title: 'Bắt đầu đạp đường trường', t: [
      '<ul><li>Xe <b>vừa khổ</b> quan trọng hơn xe đắt.</li><li>Yên cao vừa đủ để gối còn hơi cong khi chân ở điểm thấp nhất.</li><li>Mũ, đèn trước sau, hai chai nước.</li><li>Tuần đầu: 3 buổi, mỗi buổi 45 phút, nói chuyện được.</li></ul>',
      '<ul><li>Tháng 1: quay chân nhẹ và đều, 80 – 90 vòng/phút.</li><li>Tháng 2: một buổi dài cuối tuần, tăng dần tới 2 giờ.</li><li>Tháng 3: đi nhóm, học bám bánh.' + C('sau', 'Bám sau') + '</li></ul><p>Đi quá 90 phút thì ăn một chút mỗi 30 – 40 phút, trước khi thấy đói.</p>',
      '<p>Bám bánh là kỹ năng cần người dạy. Để cách nửa thân xe trong vài tháng đầu. <b>Đừng nhìn bánh trước mặt</b>, nhìn qua vai người đó. Không phanh gấp, không đổi hướng đột ngột, không để bánh trước của mình chồng lên bánh sau của họ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Peloton</b>: đoàn lớn.' + C('giua', 'Xem') + '</li><li><b>Breakaway</b>: nhóm bứt phá.' + C('40km', 'Xem') + '</li><li><b>Sprint</b>: nước rút.</li><li><b>Áo vàng</b>: dẫn đầu tổng thời gian.</li></ul>',
      '<ul><li><b>Draft</b>: núp gió.' + C('sau', 'Xem') + '</li><li><b>Domestique</b>: người phục vụ đội.</li><li><b>Lead-out</b>: kéo đồng đội vào nước rút.</li><li><b>Bonk</b>: cạn đường, chân bỗng dưng rỗng.</li></ul>',
      '<ul><li><b>Echelon</b>: đội hình chéo khi có gió ngang.</li><li><b>GC</b>: xếp hạng tổng.</li><li><b>Gruppetto</b>: nhóm cuối cùng ở chặng núi, dắt nhau về cho kịp giờ.</li><li><b>Watt/kg</b>: công suất trên cân nặng, thước đo khi leo dốc.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Bốn tiếng đạp xe rồi thắng nhau nửa bánh. Tôi có nên xem từ đầu không?', order: ['luat', 'gio', 'butpha', 'xem', 'vai', 'batdau', 'thuatngu'],
      notes: { xem: 'Lần đầu thì xem 40 km cuối. Nghiện rồi hẵng xem cả buổi.', butpha: 'Cứ cổ vũ cho nhóm đi trước. Họ hầu như luôn thua, nên lần họ thắng rất đã.' } },
    { id: 'shipper', name: 'Người giao hàng', icon: '🛵', intro: 'Ngày nào tôi cũng chạy ngược gió trên cầu. Tôi hiểu môn này hơn người ta tưởng.', order: ['gio', 'batdau', 'vai', 'luat', 'butpha', 'xem', 'thuatngu'],
      notes: { gio: 'Cúi thấp người xuống. Miễn phí, và ai cũng làm được.', vai: 'Có người chắn gió cho mình cả ngày. Trong đời thường tôi gọi đó là đồng nghiệp tốt.' } },
    { id: 'quan-ly', name: 'Người quản lý', icon: '🧭', intro: 'Ba người giỏi cùng chờ nhau, và người thứ tư thắng. Tôi họp kiểu đó mỗi tuần.', order: ['butpha', 'vai', 'gio', 'xem', 'luat', 'batdau', 'thuatngu'],
      notes: { butpha: 'Ai cũng thấy việc cần làm. Ai cũng biết người làm sẽ thiệt. Đó là lúc việc không được làm.', vai: 'Domestique được trả lương để đội trưởng thắng. Hãy hỏi xem trong đội bạn, người chắn gió có được nhắc tên không.' } },
    { id: 'ky-su', name: 'Kỹ sư khí động', icon: '💨', intro: 'Lập phương của vận tốc. Tôi đọc tới đó là thấy vui trong lòng.', order: ['gio', 'butpha', 'xem', 'vai', 'luat', 'batdau', 'thuatngu'],
      notes: { gio: 'Mô phỏng 121 người, ba tỉ ô lưới, 54 giờ tính cho mỗi đoàn. Để trả lời một câu mà tay đua nào cũng biết bằng cẳng chân.', butpha: 'Bốn người chia nhau gió so với một trăm người chia nhau gió. Phần còn lại là số học.' } },
    { id: 'tuoi-60', name: 'Người 60 tuổi', icon: '👵', intro: 'Bác sĩ bảo đi xe đạp cho đỡ gối. Tôi không định thi, nhưng muốn đi cho đúng.', order: ['batdau', 'gio', 'luat', 'xem', 'vai', 'butpha', 'thuatngu'],
      notes: { batdau: 'Số nhẹ, quay nhanh. Đạp nặng mới hại gối.', gio: 'Đi ngược gió lúc đi, xuôi gió lúc về. Bí quyết của mọi người già khôn ngoan.' } }
  ],
  close: { title: 'Lời kết: trở lại 3 km cuối', verb: 'xem', t: [
    '<p>Giờ xem lại, đừng nhìn Faulkner. Nhìn chấm màu lục, ba người phía sau.' + C('paris', '▸ 3 km cuối') + '</p>',
    '<p>Từng người trong họ đều quyết định đúng cho riêng mình. Cộng lại thành sai cho cả ba. Faulkner thì đã tập đúng kiểu đi muộn như thế suốt năm ấy.' + C('sau', '▸ Người bám sau') + '</p>',
    '<p>Cô vào đội tuyển với tư cách người thay thế. Vài năm trước đó cô còn làm việc văn phòng. Gió thổi như nhau vào cả bốn người. Chỉ một người thôi chờ ai đó chắn hộ.' + C('mot', '▸ Một mình trước gió') + '</p>'
  ], challenge: [
    '<p>Trên hình, tìm chỗ đứng và tốc độ để tốn đúng khoảng 80 oát. Có bao nhiêu cách?</p>',
    '<p>Lần đạp xe tới, tìm một đoạn ngược gió. Đi thẳng lưng một phút, cúi thấp một phút, cùng một nhịp chân. Nhìn đồng hồ tốc độ.</p>',
    '<p>Xem 40 km cuối của một chặng đua. Dùng quy tắc “10 km một phút” để đoán nhóm trước có thoát không, trước khi bình luận viên nói.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Mũ, đèn, áo sáng màu. Đi hàng một khi có xe.</li><li>Đừng núp gió sau xe tải hay xe máy: phanh xe đạp thua xa.</li><li>Xuống dốc: phanh cả hai bánh <b>trước</b> khi vào cua.</li><li>Đau ngực, choáng, hồi hộp bất thường khi gắng sức: dừng và đi khám. Trên 40 tuổi, lâu không vận động thì nên khám trước khi tập nặng.</li></ul>',
  next: [
    ['Xe đạp lòng chảo', 'Cũng là chuyện trốn gió, gói trong 250 mét.'],
    ['Đo công suất ở nhà', 'FTP là gì, đo thế nào cho đáng tin.'],
    ['Đau gối khi đạp xe', 'Bốn chỗ đau, bốn cách chỉnh xe.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Cơ chế: tính 300 oát từ đâu ra', '<div class="calc">40 km/giờ = 11,1 m/giây<br>gió: 0,5 × 1,2 × 0,32 × 11,1³ ≈ 263 W<br>lăn: 83 kg × 9,81 × 0,004 × 11,1 ≈ 36 W<br>tổng ≈ 300 W</div><p>0,32 m² là diện tích cản của người ngồi tay thấp; 83 kg là cả người và xe. Đường bằng, không gió. Bỏ qua ma sát xích.</p>'],
    ['Số liệu: công suất theo chỗ đứng và tốc độ', '<table class="mini"><tr><th></th><th>30</th><th>40</th><th>50 km/giờ</th></tr><tr><td>Một mình</td><td>140</td><td>300</td><td>560</td></tr><tr><td>Bám sau một người</td><td>95</td><td>195</td><td>355</td></tr><tr><td>Giữa đoàn</td><td>35</td><td>55</td><td>80</td></tr></table><p>Đơn vị oát, làm tròn.</p>']
  ],
  butpha: [
    ['Cơ chế: vì sao là một phút cho mười cây số', '<div class="calc">nhóm trước 43 km/giờ: 10 km mất 837 giây<br>đoàn lớn 47 km/giờ: 10 km mất 766 giây<br>lấy lại: 71 giây</div><p>Quy tắc chỉ đúng khi chênh nhau chừng 4 km/giờ. Đường dốc, gió ngược, hay nhóm trước còn khỏe thì con số đổi ngay.</p>']
  ],
  vai: [
    ['Tranh luận: có nên bỏ bộ đàm?', '<p class="debate"><b>Phía bỏ:</b> không có bộ đàm thì tay đua phải tự nghĩ, cuộc đua khó đoán hơn, như ở Olympic. <b>Phía giữ:</b> bộ đàm báo tai nạn, dầu loang, khúc cua nguy hiểm. Liên đoàn quốc tế đã thử hạn chế ở vài giải mà chưa bên nào thuyết phục được bên nào.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê ở <b>Pháp, Bỉ, Ý, Tây Ban Nha, Hà Lan</b>. Lớn mạnh thêm có Slovenia, Anh, Đan Mạch, Mỹ, Colombia.</p><p>Ở <b>Việt Nam</b>, Cúp Truyền hình TP.HCM mỗi tháng Tư kéo người ra đứng dọc quốc lộ. Năm 2026 giải có hơn hai mươi chặng.</p>',
    '<p><b>Nguyễn Thị Thật</b>, tay đua An Giang, là người đi xa nhất của xe đạp Việt Nam: vô địch châu Á 2018 và 2022, bạc ASIAD 2014, vô địch SEA Games 32, từng đua cho các đội châu Âu. Tới ASIAD 2026 thì khó khăn hơn, cô về thứ 27.</p>',
    '<p>Năm 2027 giải vô địch thế giới gộp gần như mọi môn xe đạp vào một chỗ, ở Haute-Savoie, Pháp. Cuộc đua nữ được xếp vào ngày bế mạc, chỗ xưa nay thường dành cho nam.</p>'
  ],
  events: [
    ['Cúp Truyền hình TP.HCM', 'thường vào tháng 4', 'nhiều tỉnh thành Việt Nam', 'truyền hình trong nước, hoặc ra đứng bên đường'],
    ['Tour de France', 'từ 2/7/2027', 'xuất phát ở Edinburgh, Scotland', 'đài có bản quyền tại Việt Nam'],
    ['Tour de France nữ', 'từ 30/7/2027', 'xuất phát ở Leeds, Anh', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch thế giới', 'nam 29/8, nữ 5/9/2027', 'Sallanches, Haute-Savoie, Pháp', 'kênh YouTube của UCI, đài có bản quyền'],
    ['Olympic Los Angeles', '19, 22 và 23/7/2028 (dự kiến)', 'xuất phát ở bãi biển Venice', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
