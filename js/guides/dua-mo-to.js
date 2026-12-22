/* Nội dung bài "Đua mô tô cho người mới: hai phần nghìn giây" – khung ở js/guide.js, minh họa ở stage-dua-mo-to.js
   Viết 22/12/2026. Kết quả Estoril 2006 và lịch 2027 theo MotoGP. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'dua-mo-to-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai phần nghìn giây ở Estoril', t: [
    '<p>Bồ Đào Nha, ngày 15/10/2006. Sau 28 vòng, Toni Elias và Valentino Rossi ló ra khỏi khúc cua cuối, bánh sát bánh. Elias thắng <b>0,002 giây</b>. Một cái chớp mắt dài gấp năm mươi lần.' + C('estoril', 'Xem hai bánh trước') + '</p>',
    '<p>Hạng nhất 25 điểm, hạng nhì 20. Hai tuần sau ở Valencia, Rossi ngã xe, thua chức vô địch thế giới cho Nicky Hayden đúng <b>5 điểm</b>, 252 so với 247. Bằng đúng số điểm anh mất ở Estoril.' + C('estoril', 'Khoảng mười lăm centimét') + '</p>',
    '<p>Hai phần nghìn giây ấy không nằm ở vạch đích. Nó nằm trong khúc cua ngay trước đó: ai vặn ga sớm hơn, ai còn độ bám. Bài này học cách nhìn khúc cua.' + C('rong', 'Đường vào cua') + C('v100', 'Cua quá nhanh') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tì khuỷu tay xuống đường', t: [
    '<p>Xe máy là phương tiện phải <b>ngả vào chỗ nguy hiểm</b> để khỏi ngã. Muốn rẽ phải thì nghiêng sang phải. Tay đua nghiêng tới mức khuỷu tay chạm mặt đường.' + C('dua', 'Xe đua nghiêng') + '</p>',
    '<p>Nhìn cả đoàn lật xe từ trái sang phải trong một khúc chữ S, giống một đàn chim đổi hướng. Người và xe nặng hơn 220 kg mà nhẹ như một cái phẩy tay.' + C('play', 'Vào cua') + '</p>',
    '<p>Cái đẹp sâu hơn là cảm giác giới hạn. Mắt không thấy độ bám. Tay đua đọc nó qua mông, qua đầu gối, qua một rung động nhỏ ở tay lái, rồi đứng ngay sát mép suốt bốn mươi lăm phút.' + C('dua', 'Còn dư mấy độ') + '</p>'
  ] },
  blocks: {
    nghieng: { title: 'Vì sao phải nghiêng', t: [
      '<p>Vào cua, có lực kéo người ra ngoài. Nghiêng xe vào trong để cân lại. Đi càng nhanh, nghiêng càng nhiều.' + C('v40', '40 km/h') + C('v60', '60 km/h') + '</p>',
      '<p>Tốc độ gấp đôi thì lực kéo gấp <b>bốn</b>. Vì vậy từ 40 lên 80 km/h, góc nghiêng cần có nhảy từ 14 lên 45 độ, vượt sức lốp xe phố.' + C('v80', '80 km/h') + C('pho', 'Xe phố') + '</p>',
      '<p>Vì sao tay đua treo người hẳn ra ngoài xe? Để đưa trọng tâm vào trong, nhờ vậy xe <b>bớt phải nghiêng</b> mà vẫn qua cua cùng tốc độ, chừa phần lốp còn lại cho ga. Khuỷu tay chạm đất là hệ quả, không phải mục đích.' + C('dua', 'Lốp đua') + '</p>'
    ] },
    bam: { title: 'Độ bám: ngân sách không được tiêu quá', t: [
      '<p>Chỗ lốp chạm đường chỉ bằng <b>lòng bàn tay</b>. Từng đó lo cả rẽ, phanh và tăng ga. Mưa xuống, sức bám giảm mạnh.' + C('kho', 'Đường khô') + C('uot', 'Đường ướt') + '</p>',
      '<p>Tiêu hết cho việc rẽ thì không còn gì để phanh. Vì thế người ta phanh khi xe còn <b>thẳng</b>, rồi nhả dần khi nghiêng xuống. Bóp phanh gấp giữa cua là cách ngã phổ biến nhất.' + C('uot', 'Ngã vì ướt') + '</p>',
      '<p>Lốp đua chỉ dính khi nóng khoảng 100 °C, nên trước giờ xuất phát lốp được quấn chăn điện. Ra đường lúc lốp nguội là lúc hay ngã nhất. Lốp xe phố ngược lại, làm ra để chạy được từ lúc nguội.' + C('pho', 'Lốp phố') + C('dua', 'Lốp đua') + '</p>'
    ] },
    nga: { title: 'Hai kiểu ngã', t: [
      '<ul><li><b>Lowside</b>: bánh trượt, xe nằm xuống phía trong, người trượt theo sau. Thường đứng dậy được.' + C('lowside', 'Xem') + '</li><li><b>Highside</b>: bánh sau trượt rồi bất ngờ bám lại, xe bật dậy hất người lên trời. Nguy hiểm hơn nhiều.' + C('highside', 'Xem') + '</li></ul>',
      '<p>Highside hay xảy ra khi tăng ga quá sớm lúc ra cua, rồi <b>hoảng mà buông ga</b> đột ngột. Bánh sau hết quay trượt, bám cái phập. Điện tử ngày nay cắt bớt lực máy hàng trăm lần mỗi giây để tránh điều đó.' + C('highside', 'Bật lên thế nào') + '</p>',
      '<p>Áo da của tay đua có <b>túi khí</b>, tự đoán cú ngã và nổ trong vài phần trăm giây. Quanh đường là bãi sỏi rộng. Ngã ở đường đua và ngã ngoài phố là hai chuyện khác nhau: ngoài phố có cột điện, có dải phân cách, có xe ngược chiều.</p>'
    ] },
    duong: { title: 'Đường chạy và vượt nhau', t: [
      '<p>Vào từ mép <b>ngoài</b>, chạm mép <b>trong</b>, thả ra <b>ngoài</b>. Cua thành rộng hơn, đi nhanh hơn.' + C('rong', 'Ngoài – trong – ngoài') + C('trong', 'Ôm mép trong') + '</p>',
      '<p>Vượt hay nhất là ở <b>điểm phanh</b>: phanh muộn hơn đối thủ vài mét, chen vào mép trong. Cái giá là ra cua chậm, người kia có thể vượt lại. Đó là lý do hai xe cứ đổi chỗ nhau trong ba khúc cua liền.' + C('trong', 'Cái giá của mép trong') + '</p>',
      '<p>Cũng có lúc núp sau người trước trên đường thẳng để bớt gió, rồi lách ra ở phút cuối. Elias đã ra khỏi khúc cua cuối ở Estoril đúng kiểu ấy: hơi sau Rossi, nhưng nhanh hơn.' + C('estoril', 'Tới vạch đích') + '</p>'
    ] },
    giai: { title: 'Một cuộc đua diễn ra thế nào', t: [
      '<p>MotoGP là hạng cao nhất. Cuối tuần có ba phần: <b>phân hạng</b> chọn chỗ xuất phát, <b>đua ngắn</b> thứ Bảy, <b>đua chính</b> Chủ nhật khoảng 40 – 45 phút. Không vào thay lốp như ô tô, trừ khi trời đổ mưa.</p>',
      '<p>Điểm đua chính: 25, 20, 16, 13, 11 rồi giảm dần tới hạng 15. Dưới MotoGP có Moto2, Moto3 cho tay đua trẻ. Trời đổ mưa giữa chừng thì được vào <b>đổi sang chiếc xe khác</b> đã lắp lốp mưa, và quyết định vào lúc nào có thể đảo cả bảng.' + C('uot', 'Khi mưa xuống') + '</p>',
      '<p>Mùa 2027 đổi lớn: máy từ 1000 xuống <b>850 cc</b>, bớt cánh gió, cấm thiết bị hạ gầm, lốp chuyển từ Michelin sang Pirelli. Nhà vô địch 2026 là Marc Márquez. Mỗi lần luật đổi lớn, thứ tự các hãng thường xáo lại, nên đây là năm hay để bắt đầu xem.</p>'
    ] },
    baihoc: { title: 'Bài học cho xe máy ngoài phố', t: [
      '<ul><li>Giảm tốc <b>trước</b> cua, trong cua giữ ga đều.</li><li>Nhìn tới chỗ muốn đến, đừng nhìn ổ gà.</li><li>Mưa: chậm lại, tránh vạch sơn, nắp cống, lá ướt.</li><li>Bóp cả hai phanh, tăng lực dần.</li></ul><p>' + C('v60', 'Tốc độ vừa') + C('uot', 'Cùng tốc độ, trời mưa') + '</p>',
      '<p>Muốn chạy nhanh thì tới <b>trường đua</b>: có đường đóng kín, bác sĩ, luật. Ở Việt Nam có trường đua Đại Nam và một số sân tổ chức giải có giấy phép. Đua trên đường công cộng là vi phạm pháp luật, và người trả giá thường là người đi ngang qua.</p>',
      '<p>Kỹ năng đáng học nhất cho đời thường là phanh gấp đúng cách. Tìm bãi trống, học một buổi lái an toàn. Có ABS thì bóp mạnh và giữ. Không có thì bóp tăng dần, nghe tiếng lốp. Khoảng cách phanh tăng theo <b>bình phương</b> tốc độ, đúng như góc nghiêng của bạn ở trên.' + C('v40', '40') + C('v80', '80') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Góc nghiêng</b>: xe ngả bao nhiêu độ so với đứng thẳng.</li><li><b>Pole</b>: chỗ xuất phát đầu tiên.</li><li><b>Đỉnh cua</b>: chỗ gần mép trong nhất.' + C('rong', 'Xem') + '</li></ul>',
      '<ul><li><b>Lowside, highside</b>: ngã vào trong, bị hất lên.' + C('lowside', 'Thấp') + C('highside', 'Cao') + '</li><li><b>Sprint</b>: cuộc đua ngắn thứ Bảy.</li><li><b>Long lap</b>: hình phạt, phải chạy một cung vòng dài hơn.</li></ul>',
      '<ul><li><b>Trail braking</b>: vừa nhả phanh dần vừa nghiêng vào cua.</li><li><b>Traction control</b>: điện tử chống trượt bánh sau.</li><li><b>Chattering</b>: bánh rung nảy trong cua, mất bám từng hồi.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Hai mươi chiếc xe vù qua. Tôi mới nhìn được chiếc cuối.', order: ['giai', 'duong', 'nghieng', 'nga', 'bam', 'baihoc', 'thuatngu'],
      notes: { duong: 'Đừng nhìn xe dẫn đầu. Nhìn hai chiếc đang sát nhau, và đợi tới cú phanh.', giai: 'Khoảng cách dưới 1 giây là còn đánh nhau. Trên 3 giây là phải chờ người trước sai.' } },
    { id: 'tay-dua', name: 'Tay đua', icon: '🏍️', intro: 'Người ta hỏi có sợ không. Sợ mới biết mép ở đâu.', order: ['bam', 'nghieng', 'duong', 'nga', 'giai', 'baihoc', 'thuatngu'],
      notes: { bam: 'Bánh trước nhẹ bẫng trong tay là nửa giây trước khi ngã. Nửa giây là nhiều.', nga: 'Đã ngã thì buông xe ra. Người ôm xe là người đau.' } },
    { id: 'di-lam', name: 'Người đi xe máy đi làm', icon: '🛵', intro: 'Mỗi ngày hai mươi cây số, một năm bằng nửa mùa giải.', order: ['baihoc', 'bam', 'nghieng', 'nga', 'duong', 'giai', 'thuatngu'],
      notes: { baihoc: 'Mười phút đầu cơn mưa là trơn nhất, vì dầu trên đường nổi lên.', nga: 'Tôi từng lowside ở vạch sơn ướt, tốc độ 25 km/h. Trầy tay, và một bài học.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con trai tôi mê xe. Cấm thì nó giấu.', order: ['baihoc', 'nga', 'giai', 'bam', 'nghieng', 'duong', 'thuatngu'],
      notes: { baihoc: 'Thay vì cấm, đưa con tới sân đua thật xem một buổi. Nó sẽ thấy người giỏi mặc đồ bảo hộ kỹ tới mức nào.', giai: 'Các tay đua lớn bắt đầu từ xe nhỏ, trong sân kín, từ bé, có thầy.' } },
    { id: 'ky-su', name: 'Kỹ sư đường đua', icon: '🔧', intro: 'Anh ấy nói “bánh trước lạ lạ”. Việc của tôi là dịch câu đó ra số.', order: ['nghieng', 'bam', 'duong', 'nga', 'giai', 'baihoc', 'thuatngu'],
      notes: { nghieng: 'Góc nghiêng thật của xe lớn hơn công thức vài độ, vì lốp có bề dày.', bam: 'Cả ngày chỉ để trả lời: lốp mềm có sống được tới vòng 20 không.' } }
  ],
  close: { title: 'Lời kết: trở lại Estoril', verb: 'xem', t: [
    '<p>Đó là chiến thắng duy nhất của Elias ở hạng cao nhất. Một lần thắng trong đời, và nó đổi tên nhà vô địch thế giới năm ấy.' + C('estoril', '▸ Xem lại') + '</p>',
    '<p>Xem lại hai bánh trước chạm vạch. Rồi quay về khúc cua: rộng hơn thì nhanh hơn, và người ra cua nhanh hơn thắng trên đoạn thẳng.' + C('rong', '▸ Khúc cua') + C('estoril', '▸ Vạch đích') + '</p>',
    '<p>Người ta hay nói Rossi thua vì cú ngã ở Valencia. Cũng đúng. Nhưng một mùa giải là tổng của hàng nghìn khúc cua, và ở khúc cua nào cũng có thể tìm ra hai phần nghìn giây. Chỉ có điều ở Estoril, máy đo cho ta thấy nó.' + C('estoril', '▸ 0,002 giây') + '</p>'
  ], challenge: [
    '<p>Trên minh họa, tìm tốc độ lớn nhất mà xe phố không ngã trên đường ướt. Nhớ con số đó khi trời mưa.</p>',
    '<p>Xem năm vòng một cuộc đua, đếm số lần vượt ở điểm phanh và ở đoạn thẳng.</p>',
    '<p>Đo bán kính khúc cua gần nhà trên bản đồ, tính góc nghiêng ở tốc độ bạn hay đi: tan θ = v² ÷ (g × r).</p>'
  ] },
  warn: '<p><b>Khi gặp tai nạn xe máy</b></p><ul><li>Bảo vệ hiện trường trước, gọi <b>115</b>.</li><li><b>Đừng kéo nạn nhân ngồi dậy</b>, đừng vội tháo mũ nếu người đó còn thở được: có thể gãy cổ.</li><li>Máu chảy nhiều: ép thẳng lên vết thương, giữ chặt.</li><li>Mũ bảo hiểm đã va đập mạnh thì bỏ, dù nhìn còn nguyên.</li><li>Không đua trên đường công cộng.</li></ul>',
  next: [
    ['Đua ô tô cho người mới', 'Bốn bánh, thêm bài toán lốp và lực nén.'],
    ['Motocross: đua trên đất', 'Nhảy cồn, bùn, và cánh tay cứng đờ.'],
    ['Lái xe máy an toàn dưới mưa', 'Năm thói quen lấy từ đường đua.']
  ]
};
window.GUIDE.deep = {
  nghieng: [
    ['Cơ chế: công thức góc nghiêng', '<div class="calc">tan θ = v² ÷ (g × r).<br>Cua bán kính 50 m, 60 km/h (16,7 m/s): 278 ÷ 490 = 0,57 → 30°.<br>100 km/h (27,8 m/s): 772 ÷ 490 = 1,57 → 58°.<br>Lốp có hệ số bám μ thì góc lớn nhất: tan θ = μ. Phố khô 0,9 → 42°.</div><p>Khối lượng không có mặt trong công thức: xe nặng hay nhẹ đều nghiêng như nhau.</p>'],
    ['Số liệu: xe đua và xe ngoài phố', '<table class="mini"><tr><th></th><th>MotoGP</th><th>Xe tay ga 125</th></tr><tr><td>Công suất</td><td>trên 250 mã lực</td><td>~11 mã lực</td></tr><tr><td>Khối lượng</td><td>~157 kg</td><td>~110 kg</td></tr><tr><td>Tốc độ cao nhất</td><td>368,6 km/h (Mugello, 2026)</td><td>~95 km/h</td></tr><tr><td>Góc nghiêng</td><td>trên 60°</td><td>~35°, rồi cạ gầm</td></tr></table><p>Cột MotoGP là đời máy 1000 cc, hết mùa 2026.</p>']
  ],
  giai: [
    ['Lịch sử: hòn đảo đua từ năm 1907', '<p>Đảo Man nằm giữa Anh và Ireland tổ chức đua mô tô trên đường làng từ năm 1907, một vòng hơn 60 km, qua tường đá, cột đèn, cửa nhà. Hơn 250 người đã chết trên đường ấy qua các năm. Từ 1977 nó không còn thuộc giải vô địch thế giới, nhưng vẫn được tổ chức mỗi mùa hè.</p>']
  ],
  nga: [
    ['Tranh luận: có nên tiếp tục đua trên đảo Man?', '<p class="debate"><b>Phía giữ:</b> người đua là người lớn, biết rõ rủi ro, cả hòn đảo sống cùng nó. <b>Phía dừng:</b> gần như năm nào cũng có người chết; tự nguyện không làm nó thành hợp lý, và gia đình họ không được hỏi. Đường đua kín chứng minh rằng người ta có thể nhanh mà ít chết hơn nhiều.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mê nhất là <b>Ý</b> và <b>Tây Ban Nha</b>; làm xe thì có Nhật, Ý. Ở Đông Nam Á, <b>Indonesia, Thái Lan, Malaysia</b> đều có chặng MotoGP, khán đài chật kín.</p><p>Việt Nam gần: chặng Buriram ở Thái Lan bay rồi đi xe là tới, nhiều nhóm tổ chức đi xem mỗi năm.</p>',
    '<p>Trong nước, giải cúp quốc gia ở Cần Thơ đầu năm 2026 có 55 tay đua từ 28 câu lạc bộ, chạy xe 120 – 150 cc. Trường đua Đại Nam có các giải do hãng xe tổ chức. Đua xe ở Cần Thơ dịp Tết là truyền thống lâu năm của miền Tây.</p>',
    '<p>Nghịch lý: một nước có hơn bảy mươi triệu xe máy đăng ký mà gần như không có đường đua đạt chuẩn quốc tế. Các tay đua Việt phải sang Thái Lan, Malaysia để tập. Có đường đua thì người thích tốc độ mới có chỗ đi đàng hoàng.</p>'
  ],
  events: [
    ['MotoGP Thái Lan', '5–7/3/2027', 'Buriram, gần Việt Nam nhất', 'đi xem trực tiếp; đài có bản quyền'],
    ['MotoGP Nhật, Malaysia, Indonesia', '15–17/10, 22–24/10, 29–31/10/2027', 'châu Á, giờ dễ xem', 'đài có bản quyền; đoạn hay trên YouTube “MotoGP”'],
    ['MotoGP chặng cuối', '26–28/11/2027', 'Valencia, Tây Ban Nha', 'đài có bản quyền; YouTube “MotoGP”'],
    ['Isle of Man TT', '31/5–12/6/2027', 'đảo Man', 'nền tảng trực tuyến của giải'],
    ['Cúp quốc gia', 'thường dịp đầu năm', 'Cần Thơ và các tỉnh', 'đến xem trực tiếp']
  ]
};
})();
