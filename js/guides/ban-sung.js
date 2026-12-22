/* Nội dung bài "Bắn súng cho người mới: không ai đứng yên được" – khung ở js/guide.js, minh họa ở stage-ban-sung.js
   Viết 22/12/2026. Luật rút gọn theo Liên đoàn Bắn súng quốc tế (ISSF). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ban-sung-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: viên đạn cuối ở Rio', t: [
    '<p>Rio, 6/8/2016. Chung kết 10 m súng ngắn hơi nam còn hai người. Hoàng Xuân Vinh kém Felipe Almeida Wu của chủ nhà Brazil <b>0,2 điểm</b>. Viên vừa rồi anh chỉ được 9,2. Còn đúng một viên.</p><p>Anh nâng súng. <b>10,7</b>.' + C('rio', 'Xem lại') + '</p>',
    '<p>Wu được 10,1. Tổng <b>202,5 – 202,1</b>. Đó là huy chương vàng Olympic đầu tiên của Việt Nam. Khán đài hôm ấy cổ vũ cho người của nước chủ nhà.' + C('rio', 'Viên 10,7') + '</p>',
    '<p>Bốn năm trước ở London, cũng chung kết, ở nội dung 50 m, anh bắn một viên 7,3 và mất huy chương đồng vì <b>0,1 điểm</b>. Tay người không bao giờ đứng yên. Vậy ở viên cuối, trong tiếng ồn ấy, người ta làm gì? Bài này trả lời câu đó.' + C('run', 'Tim đập nhanh') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chuyện xảy ra bên trong', t: [
    '<p>Nhìn từ ngoài, chẳng có gì: một người đứng nghiêng, duỗi một tay. Mọi thứ ồn ào đều ở bên trong lồng ngực. Bấm thử, rồi bạn sẽ thấy khó tới đâu.' + C('bop', 'Bóp cò') + '</p>',
    '<p>Xạ thủ giỏi hay <b>hạ súng xuống mà không bắn</b>. Đưa lên, thấy không ổn, hạ xuống, thở, làm lại. Biết bỏ một phát là kỹ năng khó hơn bắn trúng.</p>',
    '<p>Người ta kể rằng xạ thủ hàng đầu bóp cò giữa hai nhịp tim. Có nghiên cứu thấy dấu hiệu như vậy ở súng trường, nơi cả người dựa vào súng. Còn với súng ngắn cầm một tay, độ rung của cánh tay lớn hơn nhịp tim nhiều, nên câu chuyện đẹp ấy có lẽ chỉ đúng một phần.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Súng ngắn hơi: đứng, cầm <b>một tay</b>, cách bia <b>10 m</b>.</li><li>Vòng loại bắn <b>60 viên</b> trong 75 phút. Mỗi viên tối đa 10.</li><li>Tám người vào chung kết.</li><li>Chung kết bắn dần, người thấp điểm nhất bị loại dần.</li></ol>' + C('muoi', 'Bắn mười viên'),
      '<ul><li>Chung kết tính tới <b>phần mười</b>: viên đẹp nhất là 10,9.</li><li>Tổng cộng 24 viên. Sau vài loạt đầu, cứ hai viên lại loại một người, tới khi còn hai người bắn hai viên cuối.</li><li>Ở Rio 2016, chung kết là 20 viên, nên tổng điểm hồi ấy thấp hơn bây giờ.</li></ul>',
      '<p>Từ 2026, luật chung kết được viết lại cho gọn hơn trước Los Angeles: mọi chung kết cá nhân đều có tám người, và TV sẽ chiếu đường ngắm của xạ thủ khi họ đang giữ súng. Nghĩa là bạn sẽ thấy đúng cái chấm rung như trong hình ở trên.' + C('thu', 'Chấm rung của xạ thủ') + '</p>'
    ] },
    bia: { title: 'Vòng 10 nhỏ tới đâu', t: [
      '<p>Vòng 10 của súng ngắn hơi rộng <b>11,5 mm</b>, bằng cúc áo sơ mi. Từ 10 m. Bằng một tay.' + C('moi', 'Người mới ngắm') + '</p>',
      '<p>Mỗi vòng rộng thêm 8 mm. Đạn 4,5 mm chỉ cần <b>chạm mép</b> là được tính vòng cao hơn. Vì thế lệch tâm chưa tới 8 mm vẫn được 10. Còn 10,9 thì phải lệch dưới 1 mm.' + C('bop', 'Thử') + '</p>',
      '<p>Bia súng trường hơi còn khó tin hơn: vòng 10 chỉ là một chấm <b>nửa milimét</b>. Ở đó 10,0 không còn là giỏi. Xạ thủ vào chung kết trung bình trên 10,5 mỗi viên, và một viên 9,8 có thể làm mất huy chương.</p>'
    ] },
    ngam: { title: 'Rung thì cứ rung', t: [
      '<p>Lỗi của người mới là chờ điểm ngắm đứng yên rồi mới bóp cò. Nó sẽ không đứng yên. Xạ thủ chấp nhận một <b>vùng rung</b>, và làm cho vùng ấy nhỏ lại.' + C('thu', 'Vùng rung xạ thủ') + '</p>',
      '<p>Mắt nhìn <b>đầu ruồi</b>, không nhìn bia. Bia mờ đi là đúng. Súng ngắn bắn lệch chủ yếu vì góc: đầu ruồi lệch nửa milimét so với khe ngắm thì viên đạn lệch cả chục milimét trên bia.</p>',
      '<p>Thời điểm tốt là khoảng <b>4 tới 8 giây</b> sau khi đưa súng lên. Trước đó tay chưa lắng, sau đó cơ mỏi, mắt mờ dần.' + C('bop', 'Canh vùng xanh') + ' Quá tám giây thì hạ súng. Kỷ luật nằm ở chỗ ấy, vì ai cũng muốn cố thêm một giây.</p>'
    ] },
    co: { title: 'Ngón tay quyết định', t: [
      '<p>Thử hai kiểu bóp cò:' + C('em', 'bóp êm') + C('giat', 'giật cò') + ', mỗi kiểu mười viên.' + C('muoi', 'Bắn') + ' Cụm đạn trôi đi đâu?</p>',
      '<p>Bóp êm nghĩa là tăng lực đều cho tới khi súng nổ, và người bắn hơi bất ngờ. Biết trước lúc nổ thì cổ tay tự gồng lên để đỡ, kéo nòng xuống.' + C('giat', 'Giật cò') + '</p>',
      '<p>Bài tập kinh điển là <b>bắn khô</b>: không đạn, trên nền tường trắng, chỉ nhìn đầu ruồi có nhảy khi bóp cò không. Xạ thủ tuyển tập khô nhiều hơn tập đạn thật. Ở nơi thiếu đạn và thiếu bia điện tử, đó cũng là cách tập rẻ nhất.</p>'
    ] },
    noi: { title: 'Có bao nhiêu môn bắn', t: [
      '<ul><li><b>Súng ngắn</b>: 10 m hơi, 25 m.</li><li><b>Súng trường</b>: 10 m hơi, 50 m ba tư thế.</li><li><b>Bắn đĩa bay</b>: trap, skeet, dùng súng săn.</li></ul>',
      '<p>Muốn xem hồi hộp, xem <b>25 m súng ngắn thể thao nữ</b>: bắn nhanh năm viên một loạt, trúng thì đèn xanh, trượt thì đèn đỏ. Muốn xem đẹp, xem bắn đĩa bay: đĩa đất sét vỡ thành khói.</p>',
      '<p>Nội dung 50 m súng ngắn, nơi Hoàng Xuân Vinh giành thêm huy chương bạc ở Rio, đã bị bỏ khỏi Olympic sau kỳ ấy để nhường chỗ cho nội dung đồng đội nam nữ. Cả sự nghiệp của một số xạ thủ biến mất chỉ bằng một dòng quyết định.</p>'
    ] },
    batdau: { title: 'Tập ở đâu, bắt đầu thế nào', t: [
      '<p>Chỉ tập ở <b>trường bắn hoặc câu lạc bộ có phép</b>, có huấn luyện viên. Ở Việt Nam, súng hơi thể thao cũng thuộc diện quản lý; tự mua, tự giữ là phạm luật.</p>',
      '<ul><li>Buổi đầu: quy tắc an toàn, thế đứng, cách thở.</li><li>Tháng đầu: bắn khô, rồi bắn vào bia trắng không vòng, chỉ xem cụm đạn.</li><li>Sau đó mới tính điểm.' + C('muoi', 'Cụm đạn') + '</li></ul><p>Môn này hợp với người trầm tính, và tuổi nghề rất dài. Hoàng Xuân Vinh vô địch Olympic khi gần 42 tuổi.</p>',
      '<p>Xạ thủ tập thể lực nhiều hơn người ngoài nghĩ: giữ hơn một kilôgam ở đầu cánh tay duỗi, hàng trăm lần mỗi buổi, đứng lệch người. Vai, lưng dưới và cổ là chỗ hay đau. Bài tập lưng, bụng và vai bên đối diện là bắt buộc.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Air pistol</b>: súng ngắn hơi.</li><li><b>Đầu ruồi, khe ngắm</b>: hai bộ phận để ngắm.</li><li><b>Cụm đạn</b>: các vết đạn gần nhau tới đâu.' + C('muoi', 'Xem') + '</li></ul>',
      '<ul><li><b>Vùng rung</b> (hold): vùng điểm ngắm đi qua khi giữ súng.' + C('moi', 'Của người mới') + '</li><li><b>Bắn khô</b>: tập không đạn.</li><li><b>Shoot-off</b>: bắn thêm khi bằng điểm.</li></ul>',
      '<ul><li><b>Inner ten</b> (X): viên 10 sát tâm, dùng để phân hạng khi bằng điểm vòng loại.</li><li><b>Follow-through</b>: giữ nguyên tư thế sau khi nổ.</li><li><b>Quota</b>: suất dự Olympic, tính cho quốc gia.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem Rio', icon: '📺', intro: 'Đêm ấy tôi dậy lúc hai giờ sáng, không hiểu luật, vẫn khóc.', order: ['luat', 'bia', 'ngam', 'co', 'noi', 'batdau', 'thuatngu'],
      notes: { luat: 'Lúc ấy tôi chỉ biết: xanh lên nghĩa là mình. Giờ tôi biết vì sao 9,2 làm bình luận viên im bặt.', bia: 'Cúc áo sơ mi. Từ đầu này sang đầu kia phòng khách nhà tôi, gấp đôi.' } },
    { id: 'xa-thu', name: 'Xạ thủ', icon: '🎯', intro: 'Tôi có 75 phút, 60 viên, và một cái đầu hay nói chuyện.', order: ['ngam', 'co', 'bia', 'luat', 'batdau', 'noi', 'thuatngu'],
      notes: { ngam: 'Tôi không cố giữ yên. Tôi cố đừng phá nó.', co: 'Viên tệ nhất luôn là viên tôi muốn nhất.' } },
    { id: 'bac-si', name: 'Bác sĩ', icon: '🩺', intro: 'Nhịp tim tăng, tay run, đồng tử giãn. Đó là phản ứng cứu mạng, và nó phá viên đạn.', order: ['co', 'ngam', 'batdau', 'bia', 'luat', 'noi', 'thuatngu'],
      notes: { ngam: 'Thuốc chẹn beta làm tim chậm, tay bớt run, nên bị cấm trong môn này.', batdau: 'Đứng lệch người hàng nghìn giờ. Hãy tập bên còn lại.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Một milimét ở đầu nòng thành bao nhiêu ở bia? Với tôi thế là đủ thú vị.', order: ['bia', 'ngam', 'co', 'luat', 'noi', 'batdau', 'thuatngu'],
      notes: { bia: 'Bia điện tử định vị viên đạn bằng âm thanh hoặc tia hồng ngoại, chính xác tới phần mười milimét.', ngam: 'Sai góc nhân với mười mét. Sai vị trí thì không nhân với gì cả.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi ít nói, không thích chạy. Tôi nghe nói có một môn hợp với cháu.', order: ['batdau', 'luat', 'noi', 'ngam', 'co', 'bia', 'thuatngu'],
      notes: { batdau: 'Điều đầu tiên thầy dạy là hướng nòng súng. Tôi yên tâm từ lúc ấy.', noi: 'Cháu thích súng trường hơi vì nó tĩnh. Tôi thích vì nó rẻ hơn đĩa bay nhiều.' } }
  ],
  close: { title: 'Lời kết: trở lại viên cuối', verb: 'xem', t: [
    '<p>Viên 10,7 lệch tâm chừng hai milimét. Viên 9,2 trước đó lệch hơn mười bốn. Khoảng cách giữa hai viên ấy là khoảng cách giữa bạc và vàng.' + C('rio', '▸ Viên cuối') + '</p>',
    '<p>Anh từng cho đồng đội đứng quanh hò hét khi mình tập, để quen với tiếng ồn. Tới Rio, khán đài làm đúng việc ấy.' + C('run', '▸ Tim đập nhanh') + '</p>',
    '<p>Mười năm sau, tháng 11/2026, một xạ thủ khác cũng tên Vinh, Trịnh Thu Vinh, giành bạc thế giới 25 m súng ngắn thể thao ở Doha và mang về suất đầu tiên của Việt Nam tới Los Angeles 2028. Ở Paris chị từng về thứ tư. Môn này dạy người ta quay lại, nâng súng lên, và thở.' + C('bop', '▸ Bắn một viên') + '</p>'
  ], challenge: [
    '<p>Chọn “Người mới”, bắn mười viên trong vùng xanh. Được trên 90 điểm là bạn có thiên phú canh giờ.</p>',
    '<p>Duỗi thẳng một tay, chỉ ngón trỏ vào một chấm nhỏ trên tường cách ba mét, giữ 10 giây. Nhìn đầu ngón tay, đừng nhìn chấm. Đó là vùng rung của bạn.</p>',
    '<p>Khi xem chung kết, đếm số lần mỗi người hạ súng xuống không bắn. Người hạ nhiều có phải người yếu không?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Luôn coi súng như đang có đạn. Nòng luôn hướng về bia, ngón tay ngoài cò cho tới lúc bắn.</li><li>Súng hơi vẫn gây thương tích nặng, nhất là mắt. Đeo kính bảo vệ; bắn súng nổ phải đeo bịt tai.</li><li>Chỉ tập ở nơi có phép và có người hướng dẫn.</li></ul>',
  next: [
    ['Thở để bớt run', 'Dùng được cả khi thuyết trình.'],
    ['Bắn cung', 'Cũng một điểm ngắm rung, thêm gió.'],
    ['Biathlon', 'Trượt tuyết tới hụt hơi rồi phải bắn cho trúng.']
  ]
};
window.GUIDE.deep = {
  bia: [
    ['Cơ chế: từ khoảng cách ra điểm', '<div class="calc">Vòng 10 bán kính 5,75 mm, đạn bán kính 2,25 mm: chạm vòng 10 khi tâm đạn lệch dưới 5,75 + 2,25 = 8 mm.<br>Mỗi 0,1 điểm ứng với 0,8 mm.<br>Viên 10,7: lệch từ 1,6 tới 2,4 mm. Viên 9,2: lệch từ 13,6 tới 14,4 mm.</div>']
  ],
  ngam: [
    ['Cơ chế: vì sao phải nhìn đầu ruồi', '<div class="calc">Khoảng cách khe ngắm tới đầu ruồi khoảng 0,32 m. Bia cách 10 m.<br>Đầu ruồi lệch 0,5 mm so với khe: góc lệch 0,5 ÷ 320.<br>Trên bia: 10.000 × 0,5 ÷ 320 ≈ 15,6 mm, từ vòng 10 ra vòng 9.<br>Cả khẩu súng dịch song song 5 mm: trên bia chỉ lệch 5 mm, vẫn là 10.</div><p>Sai góc đáng sợ gấp nhiều lần sai vị trí.</p>'],
    ['Số liệu: ba nội dung súng ngắn và súng trường', '<table class="mini"><tr><th>Nội dung</th><th>Vòng 10</th><th>Vòng loại</th></tr><tr><td>10 m súng ngắn hơi</td><td>11,5 mm</td><td>60 viên</td></tr><tr><td>10 m súng trường hơi</td><td>0,5 mm</td><td>60 viên</td></tr><tr><td>50 m súng trường 3 tư thế</td><td>10,4 mm</td><td>60 viên</td></tr></table>']
  ],
  luat: [
    ['Tranh luận: chung kết nên bắt đầu lại từ 0?', '<p class="debate"><b>Phía ủng hộ:</b> từ 2013, điểm vòng loại không mang vào chung kết, nên tới viên cuối vẫn có thể đảo ngược, khán giả mới muốn xem. <b>Phía phản đối:</b> người bắn 60 viên hay nhất có thể mất tất cả vì một viên xấu trong 24 viên. Hoàng Xuân Vinh ở Rio thắng theo luật mới; ở London, theo luật cũ, anh từng thua chỉ 0,1.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Trung Quốc, Hàn Quốc, Ấn Độ</b>, rồi Đức, Ý, Pháp, Mỹ, Serbia.</p><p>Với <b>Việt Nam</b>, đây là môn thể thao Olympic thành công nhất: Hoàng Xuân Vinh một vàng, một bạc ở Rio 2016. Tại ASIAD 2026, đội súng ngắn hơi nữ giành đồng. Tháng 11/2026, Trịnh Thu Vinh giành bạc thế giới.</p>',
    '<p>Ở Ấn Độ, bắn súng bùng lên sau tấm vàng của Abhinav Bindra năm 2008; hôm nay nước này có hàng trăm trường bắn tư nhân và chủ nhà cúp thế giới 2027. Ở Đức, mỗi làng gần như có một hội bắn súng, mùa hè có lễ hội rước vua bắn súng.</p>',
    '<p>Giải bắn súng rất dễ xem trực tuyến và gần như không ai xem. Hãy thử một chung kết 10 m súng ngắn hơi: chừng nửa giờ, tám người thành bảy, thành sáu, mỗi viên một bảng xếp hạng mới.</p>'
  ],
  events: [
    ['Cúp thế giới New Delhi', '21–30/4/2027', 'Ấn Độ', 'kênh YouTube của ISSF'],
    ['Cúp thế giới Munich', '22–29/5/2027', 'Đức', 'kênh YouTube của ISSF'],
    ['Vô địch thế giới súng trường, súng ngắn', '28/10–9/11/2027', 'Daegu, Hàn Quốc', 'kênh YouTube của ISSF'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
