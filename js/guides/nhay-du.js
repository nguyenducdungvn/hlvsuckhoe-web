/* Nội dung bài "Nhảy dù cho người mới: người bước ra không mang dù" – khung ở js/guide.js, minh họa ở stage-nhay-du.js
   Viết 22/12/2026. Luke Aikins theo NPR, Scientific American; thống kê an toàn theo Hiệp hội nhảy dù Mỹ USPA; khóa học trong nước theo aFamily 4/2025. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-du-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người bước ra không mang dù', t: [
    '<p>California, 30/7/2016. Ở độ cao 7.600 mét, Luke Aikins bước ra khỏi máy bay. Anh <b>không mang dù</b>. Bên dưới, đợi anh, là một tấm lưới rộng 30 × 30 mét.' + C('aikins', 'Xem cú rơi ấy') + '</p><p>Hai phút sau anh nằm trong lưới. Rồi đứng dậy.</p>',
    '<p>Ban đầu người ta bắt anh đeo dù cho chắc. Anh thấy đeo vào còn nguy hiểm hơn, vì thêm khối nặng sau lưng lúc rơi vào lưới. Khi máy bay đang lên, yêu cầu ấy mới được bỏ.' + C('aikins', 'Xem lại giây cuối') + '</p>',
    '<p>Aikins đã nhảy chừng 18.000 lần trước hôm đó. Tôi kể chuyện này không phải để ai bắt chước. Tôi kể vì nó cho thấy một điều ngược với tưởng tượng: người đang rơi <b>lái được mình</b>, chính xác tới vài mét. Phần còn lại của bài nói về những người có mang dù.' + C('nhay', 'Nhảy có dù') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không có cảm giác rơi', t: [
    '<p>Ai cũng tưởng sẽ thấy hẫng như tàu lượn. Người nhảy thì kể: chỉ có gió. Sau mười giây, bạn <b>nằm trên không khí</b>, như nằm trên một cái đệm rất ồn.' + C('nhay', 'Xem') + '</p>',
    '<p>Rồi dù mở. Im bặt. Từ 195 km/giờ xuống tốc độ người đi xe đạp. Nghe được tiếng chó sủa dưới đất. Nhiều người bảo đó mới là phần hay nhất.</p>',
    '<p>Khi bốn người cùng rơi, họ đứng yên so với nhau. Nắm tay, buông ra, xoay, nắm chân. Một điệu nhảy ở tốc độ của tàu nhanh, không có sàn, và kết thúc đúng 35 giây.' + C('nhan', 'Xếp vòng tròn') + '</p>'
  ] },
  blocks: {
    roi: { title: 'Rơi nhanh tới đâu thì thôi', t: [
      '<p>Mười giây đầu nhanh dần. Rồi gió đẩy lên mạnh bằng sức nặng kéo xuống, tốc độ <b>đứng lại</b>. Nằm sấp: khoảng 195 km/giờ.' + C('bung', 'Nằm sấp') + '</p><p>Cắm đầu thì nhanh hơn nhiều.' + C('lao', 'Cắm đầu') + '</p>',
      '<p>Nhảy từ 4.000 mét, bạn có <b>gần một phút</b> rơi tự do, rồi bốn đến sáu phút dưới dù.' + C('nhay', 'Nhảy thử') + '</p><p>Ưỡn bụng ra, tay chân mở: cơ thể tự ổn định. Hạ một vai là xoay. Duỗi chân là trôi tới.</p>',
      '<p>Có hẳn môn thi <b>tốc độ</b>: cắm đầu, ép người, đo tốc độ trung bình tốt nhất trong ba giây. Giải thế giới 2026 ở Eloy, Mỹ: Sebastián García Gutiérrez, Tây Ban Nha, thắng với 540,59 km/giờ, hơn người thứ hai 1,43. Tàu cao tốc nhìn theo cũng phải nể.' + C('lao', 'Xem') + '</p>'
    ] },
    du: { title: 'Hai cái dù và một cái hộp nhỏ', t: [
      '<p>Trên lưng có <b>hai</b> cái dù: chính và phụ. Dù chính trục trặc thì cắt bỏ, mở dù phụ.</p><p>Thêm một hộp điện tử nhỏ. Nếu tới gần đất mà vẫn rơi quá nhanh, nó tự bung dù phụ.' + C('m225', 'Xem nó làm việc') + '</p>',
      '<p>Độ cao mở dù là quy tắc sống còn. Học viên mở ở quanh 1.200 đến 1.500 mét.' + C('m1200', '1.200 m') + ' Người nhiều kinh nghiệm được mở thấp hơn.' + C('m750', '750 m') + ' Mở sớm là mua thời gian để sửa lỗi.</p>',
      '<p>Dù phụ ở Mỹ phải do thợ có chứng chỉ gấp và kiểm tra lại mỗi 180 ngày, dù chưa dùng lần nào. Hộp tự động thường đặt để cắt dây khi còn khoảng 225 mét mà tốc độ rơi vẫn rất cao. Nó là lưới cuối cùng, không phải kế hoạch.' + C('m225', 'Còn mấy giây') + '</p>'
    ] },
    dap: { title: 'Đáp: nơi hay bị thương nhất', t: [
      '<p>Gần đất, kéo hai tay cầm xuống cho dù ngóc lên. Đúng lúc thì chạm nhẹ như bước xuống bậc thềm.' + C('dung', 'Đúng lúc') + '</p><p>Sớm quá hay muộn quá đều đau.' + C('som', 'Sớm') + C('muon', 'Muộn') + '</p>',
      '<p>Khách nhảy đôi chỉ cần nhớ một việc: <b>nhấc chân lên</b> khi huấn luyện viên bảo. Người ngồi phía sau lo phần còn lại.</p><p>Học viên thì luyện lăn người: chân khép, gối chùng, không chống tay.</p>',
      '<p>Dù hiện đại là một cái cánh, nên đáp phải <b>ngược gió</b>, như máy bay. Rẽ gấp ở sát đất để lấy tốc độ trông rất oai và là một trong những cách chết hay gặp nhất của người <b>có</b> kinh nghiệm, dưới một cái dù mở hoàn hảo.' + C('muon', 'Lao xuống') + '</p>'
    ] },
    antoan: { title: 'Nguy hiểm tới mức nào', t: [
      '<p>Ở Mỹ năm 2025 có khoảng 3,47 triệu cú nhảy, <b>16 người chết</b>. Tức chưa tới nửa người trên một trăm nghìn cú nhảy.</p><p>Hiếm, nhưng không phải không có. Và nó phụ thuộc nơi bạn chọn.</p>',
      '<p>Trước khi trả tiền ở nước ngoài, hỏi bốn câu:</p><ul><li>Nơi này thuộc hiệp hội nào?</li><li>Huấn luyện viên nhảy đôi có chứng chỉ gì?</li><li>Dù phụ kiểm tra lần cuối khi nào?</li><li>Gió bao nhiêu thì các anh nghỉ?</li></ul><p>Nơi tử tế sẽ thích bạn hỏi. Bảo hiểm du lịch thường <b>không</b> trả cho nhảy dù, đọc kỹ.</p>',
      '<p>Những con số trung bình che mất một chuyện: phần lớn người chết là người có kinh nghiệm, không phải khách nhảy đôi lần đầu. Dù mở tốt rồi, họ thử một vòng cua thấp. Quen tay là lúc nên sợ trở lại một chút.' + C('dung', 'Nhìn lại cú đáp') + '</p>'
    ] },
    vietnam: { title: 'Người Việt muốn nhảy thì làm sao', t: [
      '<p>Trong nước chỉ có hai nơi học nhảy dù: <b>Câu lạc bộ Hàng không phía Bắc</b> và <b>phía Nam</b>. Mỗi năm một khóa, chừng 50 đến 60 người, học khoảng bốn tháng.</p><p>Chưa có dịch vụ nhảy đôi cho khách du lịch như ở Thái Lan.</p>',
      '<p>Theo báo đăng năm 2025, học phí chừng 13 đến 15 triệu đồng, học viên phải trên 40 kg và qua khám sức khỏe. Học viên nhảy dù tròn: rơi khoảng ba giây rồi dù tự bung. Khác hẳn cú rơi một phút trong phim.' + C('m1200', 'Mở dù cao') + '</p>',
      '<p>Muốn cảm giác rơi mà chưa muốn ra khỏi máy bay thì có <b>hầm gió</b>: quạt thổi từ dưới lên, bạn nằm trên luồng khí. Dân thi xếp hình tập trong đó hàng trăm giờ. Nhiều nước trong vùng có; ở trong nước thì hỏi kỹ xem đó là hầm gió thật hay chỉ là trò quạt thổi.' + C('bung', 'Tư thế trong hầm gió') + '</p>'
    ] },
    mon: { title: 'Thi nhảy dù là thi gì', t: [
      '<ul><li><b>Xếp hình</b>: bốn hoặc tám người, đếm số hình trong thời gian quy định.' + C('sao', 'Xem') + '</li><li><b>Tốc độ</b>: ai rơi nhanh nhất.' + C('lao', 'Xem') + '</li><li><b>Đáp chính xác</b>: đặt gót chân vào một đích nhỏ bằng đồng xu lớn.</li></ul>',
      '<p>Đội bốn người có 35 giây mỗi vòng, tính từ lúc rời máy bay. Người thứ năm bay phía trên quay phim cho trọng tài.' + C('hang', 'Đổi hình') + '</p>',
      '<p>Giải thế giới 2026 ở Eloy: Pháp vàng nội dung bốn người, còn Mỹ và Bỉ <b>hòa nhau 257 điểm</b> sau nhiều vòng. Một lần chạm tay hụt là mất huy chương. Vì vậy trên mặt đất họ tập đi trên ván lăn, lặp cả chuỗi hình như vũ công.' + C('nhan', 'Vòng tròn') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Rơi tự do</b>: đoạn trước khi mở dù.' + C('nhay', 'Xem') + '</li><li><b>Dù chính, dù phụ</b>: hai cái dù trên lưng.</li><li><b>Nhảy đôi</b>: khách buộc trước ngực huấn luyện viên.</li></ul>',
      '<ul><li><b>Flare</b>: kéo phanh lúc đáp.' + C('dung', 'Xem') + '</li><li><b>AAD</b>: hộp tự mở dù phụ.' + C('m225', 'Xem') + '</li><li><b>AFF</b>: khóa học rơi tự do có hai huấn luyện viên kèm.</li><li><b>Drop zone</b>: khu nhảy dù.</li></ul>',
      '<ul><li><b>Terminal velocity</b>: tốc độ đứng lại.</li><li><b>Cutaway</b>: cắt bỏ dù chính.</li><li><b>Swoop</b>: lướt sát đất ở tốc độ cao.</li><li><b>Wingsuit</b>: bộ đồ có cánh.</li><li><b>BASE</b>: nhảy từ vật cố định. Môn khác, nguy hiểm hơn nhiều.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'du-khach', name: 'Người sắp nhảy đôi', icon: '✈️', intro: 'Tôi đã đặt chỗ ở Pattaya. Mẹ tôi chưa biết.', order: ['roi', 'antoan', 'dap', 'du', 'vietnam', 'mon', 'thuatngu'],
      notes: { roi: 'Ưỡn bụng, ngẩng đầu, thở. Việc của bạn chỉ có vậy.', antoan: 'Bốn câu hỏi, chụp màn hình lại. Rồi gọi cho mẹ.' } },
    { id: 'nguoi-so', name: 'Người sợ độ cao', icon: '🫣', intro: 'Tôi đứng ghế thay bóng đèn đã run. Tôi chỉ đọc thôi nhé.', order: ['du', 'roi', 'dap', 'antoan', 'mon', 'vietnam', 'thuatngu'],
      notes: { du: 'Hai cái dù và một cái hộp. Người ta cũng sợ, nên mới làm ba lớp.', roi: 'Lạ là nhiều người sợ độ cao vẫn nhảy được: trên ấy cao tới mức hết thấy cao.' } },
    { id: 'hoc-vien', name: 'Người muốn học', icon: '🎓', intro: 'Bốn tháng học, vài cú nhảy, và một cái ba lô nặng.', order: ['vietnam', 'du', 'dap', 'roi', 'antoan', 'mon', 'thuatngu'],
      notes: { vietnam: 'Theo dõi trang của hai câu lạc bộ, khóa tuyển mỗi năm một lần.', dap: 'Tập lăn trên thảm tới khi thấy chán. Chán là tốt.' } },
    { id: 'vat-ly', name: 'Người thích vật lý', icon: '📐', intro: 'Một vật rơi có thể tự đổi sức cản bằng cách... cử động đầu gối.', order: ['roi', 'dap', 'du', 'mon', 'antoan', 'vietnam', 'thuatngu'],
      notes: { roi: 'Gấp đôi tốc độ thì sức cản gấp bốn. Vì thế mới có điểm đứng lại.', dap: 'Kéo phanh là đổi tốc độ ngang lấy lực nâng, một lần duy nhất.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '📺', intro: 'Trọng tài cũng xem qua ti vi, nên tôi không thấy mình thua kém.', order: ['mon', 'roi', 'dap', 'du', 'antoan', 'vietnam', 'thuatngu'],
      notes: { mon: 'Chọn một người trong đội, chỉ nhìn tay họ. Dễ theo hơn nhìn cả bốn.', dap: 'Đáp chính xác xem được bằng mắt thường, hợp với buổi đầu.' } }
  ],
  close: { title: 'Lời kết: trở lại tấm lưới', verb: 'xem', t: [
    '<p>Xem lại Aikins. Bây giờ bạn biết anh đang nằm trên gió, và lái bằng tay, bằng vai.' + C('aikins', '▸ Hai phút không dù') + '</p>',
    '<p>Chú ý giây cuối: anh lật ngửa để đáp bằng lưng. Lật sớm thì mất tầm nhìn, lật muộn thì hỏng. Cả đời tập cho một giây ấy.' + C('aikins', '▸ Giây cuối') + '</p>',
    '<p>Còn người bình thường nhảy để làm gì? Có người bảo để hết sợ. Tôi nghĩ không hết đâu. Họ chỉ biết thêm là mình vẫn bước ra được <b>trong lúc</b> đang sợ. Điều đó mang về nhà dùng được nhiều việc.' + C('nhay', '▸ Bước ra') + '</p>'
  ], challenge: [
    '<p>Nhảy trên hình ở hai tư thế. Cắm đầu thì thời gian rơi ngắn đi bao nhiêu giây?</p>',
    '<p>Mở dù ở 750 mét thay vì 1.200 mét: bạn mất đi bao nhiêu giây để xử lý khi có trục trặc?</p>',
    '<p>Tìm trên bản đồ khu nhảy dù gần nơi bạn sắp du lịch. Trả lời đủ bốn câu hỏi an toàn trước khi đặt chỗ.</p>'
  ] },
  warn: '<p><b>Nói rõ</b></p><ul><li>Bài này để hiểu và để xem, <b>không dạy nhảy dù</b>. Chỉ nhảy với đơn vị được cấp phép và huấn luyện viên có chứng chỉ.</li><li>Không nên nhảy khi có bệnh tim, động kinh, vấn đề cột sống, đang mang thai, hoặc mới phẫu thuật. Hỏi bác sĩ trước.</li><li>Không nhảy sau khi lặn biển có bình khí trong vòng 24 giờ, và không nhảy sau khi uống rượu.</li><li>Tai đang nghẹt, đang cảm nặng thì hoãn: đổi áp suất nhanh rất đau tai.</li></ul>',
  next: [
    ['Dù lượn', 'Cất cánh bằng chân, ở lại trên trời bằng gió.'],
    ['Trong hầm gió', 'Bay cách mặt sàn hai mét.'],
    ['Bộ đồ có cánh', 'Đổi độ cao lấy quãng đường.']
  ]
};
window.GUIDE.deep = {
  roi: [
    ['Cơ chế: tốc độ đứng lại', '<div class="calc">sức nặng = sức cản<br>m·g = ½ · ρ · v² · (Cd·A)<br>80 kg, ρ = 1,0 kg/m³, Cd·A ≈ 0,54 m² (giả định, nằm sấp)<br>v ≈ 54 m/giây ≈ 195 km/giờ</div><p>Cắm đầu làm Cd·A nhỏ lại còn chưa tới một nửa, nên v tăng lên khoảng 290.</p>']
  ],
  antoan: [
    ['Số liệu: Mỹ, năm 2025', '<table class="mini"><tr><td>Số cú nhảy</td><td>3,47 triệu</td></tr><tr><td>Người chết</td><td>16</td></tr><tr><td>Trên 100.000 cú</td><td>0,46</td></tr></table><p>Nguồn: Hiệp hội nhảy dù Mỹ (USPA). Nước khác có thể khác, và Việt Nam không công bố con số tương đương.</p>'],
    ['Tranh luận: chuyến bay của Aikins', '<p class="debate"><b>Một phía:</b> đó là kỹ thuật được chuẩn bị rất lâu, với đội ngũ đông và nhiều lần thả thử, nên không phải liều. <b>Phía kia:</b> làm được một lần trên truyền hình trực tiếp không có nghĩa là nên làm, và luôn có người trẻ xem rồi muốn thử thứ dễ hơn mà nguy hiểm hơn. Tôi khâm phục anh, và mong đừng ai làm lại.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất ở <b>Mỹ</b>, rồi Pháp, Đức, Anh, Úc. Du khách châu Á hay nhảy đôi ở <b>Thái Lan</b>.</p><p><b>Việt Nam</b>: hai câu lạc bộ hàng không, nhảy theo khóa và trong các dịp lễ.</p>',
    '<p>Mỹ có hàng trăm khu nhảy dù, đất rộng, trời khô. Eloy ở Arizona và Perris ở California là hai nơi dân trong nghề nào cũng muốn tới một lần.</p>',
    '<p>Muốn xem bay mà không cần trời đẹp: giải <b>trong hầm gió</b>. Máy quay đặt sát, thấy rõ từng cái chạm tay, trận nào cũng ngắn.</p>'
  ],
  events: [
    ['Giải thế giới trong hầm gió', '15–20/3/2027', 'Taufkirchen, gần Munich, Đức', 'phát trên mạng của Liên đoàn hàng không quốc tế (FAI)'],
    ['Giải thế giới ngoài trời', 'hai năm một lần (2026: 18–24/10 ở Eloy, Mỹ)', 'đổi nước', 'phim và kết quả trên trang FAI'],
    ['Cúp thế giới 2027', 'chưa xác nhận được ngày', 'chưa xác nhận', 'xem lịch của FAI'],
    ['Nhảy dù trình diễn dịp lễ', 'theo năm', 'một số tỉnh, thành ở Việt Nam', 'báo địa phương đưa tin trước, tới xem miễn phí']
  ]
};
})();
