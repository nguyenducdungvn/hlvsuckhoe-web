/* Nội dung bài "Trượt tuyết tự do cho người mới: hai con số giống hệt nhau" – khung ở js/guide.js, minh họa ở stage-truot-tuyet-tu-do.js
   Viết 22/12/2026. Luật chấm mô tuyết theo FIS; kết quả theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-tuyet-tu-do-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: 83,71 và 83,71', t: [
    '<p>Livigno, nước Ý, 12/2/2026, chung kết mô tuyết nam. Cooper Woods của Úc xuống tới đích: 83,71 điểm. Mikaël Kingsbury của Canada xuống tới đích: <b>83,71 điểm</b>.' + C('woods', 'Đếm lại điểm') + '</p>',
    '<p>Kingsbury là người thắng nhiều nhất lịch sử môn này. Woods mới một lần đứng trên bục Cúp thế giới. Hai con số giống nhau tới tận hàng phần trăm, nên phải mở bảng điểm ra xem tiếp: ai <b>ngoặt</b> đẹp hơn.' + C('woods', 'Ai hơn') + '</p>',
    '<p>48,4 và 47,7. Woods lấy vàng. “Không nói nên lời”, anh bảo. Bài này bắt đầu từ chỗ đó: tại sao trong một môn đầy những cú nhào lộn, thứ được tin nhất lại là hai cái <b>đầu gối</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nửa trên đứng yên', t: [
    '<p>Nhìn người giỏi xuống dốc mô tuyết, bạn sẽ thấy hai con người ghép lại. Từ hông trở xuống thì điên cuồng. Từ hông trở lên thì như đang <b>ngồi tàu hỏa</b>.' + C('mem', 'Nhìn đường đi của hông') + '</p>',
    '<p>Rồi họ bay lên, lộn, và đáp xuống đúng giữa hai mô tuyết để ngoặt tiếp ngay. Từ lúc chạm đất tới cú ngoặt sau chưa đầy một nhịp tim.</p>',
    '<p>Ở nhảy trên không thì vẻ đẹp nằm ở chỗ khác: cú duỗi thẳng người ngay trước khi chạm tuyết. Sau ba vòng lộn, họ <b>nhìn thấy</b> mặt đất, mở tay ra, và mọi thứ chậm lại.' + C('doc', 'Chỗ đáp') + '</p>'
  ] },
  blocks: {
    mon: { title: 'Một cái tên, nhiều môn', t: [
      '<ul><li><b>Mô tuyết</b> (moguls): dốc đầy mô, hai cú nhảy.' + C('mem', 'Xem') + '</li><li><b>Nhảy trên không</b> (aerials): một cú nhào lộn từ bệ cao.' + C('doc', 'Xem') + '</li><li><b>Vượt địa hình</b> (ski cross): nhiều người đua cùng lúc.</li></ul>',
      '<ul><li><b>Lòng máng</b> (halfpipe): bay qua lại giữa hai vách.</li><li><b>Dốc nghệ thuật</b> (slopestyle): thanh trượt rồi bệ nhảy.</li><li><b>Nhảy lớn</b> (big air): một bệ khổng lồ, một cú.</li></ul><p>Chỉ ski cross là ai về trước thì thắng. Còn lại đều do giám khảo chấm.</p>',
      '<p>Olympic 2026 thêm <b>mô tuyết đấu đôi</b>: hai người xuống cùng lúc trên hai đường cạnh nhau, giám khảo chia điểm giữa hai người. Kingsbury thua ở nội dung đơn vì hòa, rồi thắng chính nội dung mới này. Kỳ 2030 sẽ có thêm freeride: thả người trượt lên một sườn núi hoang, tự chọn đường xuống.</p>'
    ] },
    goi: { title: 'Mô tuyết: hai đầu gối', t: [
      '<p>Gặp mô thì <b>co</b>, qua mô thì <b>duỗi</b>. Hông đi một đường gần thẳng.' + C('mem', 'Gối mềm') + C('cung', 'Gối cứng') + '</p>',
      '<p>Đường thi dài khoảng 250 mét, dốc trung bình 28 độ, chừng 22 giây là xong. Mỗi giây vài cú ngoặt. Ván phải luôn chạm tuyết, hai chân khép như một.</p>',
      '<p>Vì sao gối cứng lại chậm? Mỗi lần bị hất lên, ván rời tuyết, không lái được. Khi rơi xuống thì đã quá chỗ cần ngoặt. Người ta chữa bằng cách ngồi lùi lại, và thế là mất hẳn: mũi ván nhấc lên, hai chân chạy trước cái thân.' + C('cung', 'Xem lại') + '</p>'
    ] },
    diem: { title: 'Cách chấm điểm', t: [
      '<p>Mô tuyết: <b>ngoặt 60</b>, <b>nhảy 20</b>, <b>tốc độ 20</b>. Cộng lại tối đa khoảng 100.' + C('woods', 'Xem hai bảng điểm') + '</p>',
      '<p>Năm người chấm ngoặt, bỏ điểm cao nhất và thấp nhất. Hai người chấm nhảy, xét đẹp nhân với độ khó. Tốc độ so với một mốc giờ định sẵn: đúng mốc thì được mức chuẩn, nhanh hơn được thêm.</p><p>Bằng nhau thì xét điểm ngoặt trước.</p>',
      '<p>Lòng máng, dốc nghệ thuật, nhảy lớn thì chấm theo <b>ấn tượng chung</b>, thang 100: cao, khó, đa dạng, sạch. Con số chỉ để xếp hạng trong ngày hôm ấy, nên đừng đem 90 điểm hôm nay so với 90 điểm bốn năm trước.</p>'
    ] },
    dap: { title: 'Nhảy trên không: cái dốc cứu mạng', t: [
      '<p>Họ bay cao bằng nhà bốn, năm tầng rồi rơi xuống mà vẫn đứng. Nhờ <b>đáp lên dốc</b>.' + C('doc', 'Đáp lên dốc') + C('bang', 'Đáp chỗ phẳng') + '</p>',
      '<p>Tuyết ở chỗ đáp được xới tơi. Dốc chạy xuống cùng hướng với người đang rơi, nên chân chỉ chịu một phần cú dội. Bay quá xa, vượt qua khỏi dốc, là nguy hiểm nhất.</p>',
      '<p>Ở Milano Cortina, <b>Từ Mộng Đào</b> (Xu Mengtao) của Trung Quốc thắng nhảy trên không nữ, người đầu tiên giữ được tấm vàng Olympic môn này qua hai kỳ. Tấm vàng nam cũng của Trung Quốc: Vương Tâm Địch (Wang Xindi), <b>chồng chị</b>.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Mô tuyết: che nửa dưới màn hình, chỉ nhìn đầu và hai tay. Yên là giỏi. Rồi che nửa trên, nhìn hai gối có <b>khép</b> không.' + C('mem', 'Thử nhìn') + '</p>',
      '<p>Nhảy: nhìn lúc chạm đất. Ngồi bệt, chống tay, quẹt lưng đều mất điểm nặng. Ski cross: nhìn người thứ hai ở khúc cua, khe hở mở ra ở đó.</p>',
      '<p>Lòng máng nữ: xem <b>Cốc Ái Lăng</b> (Eileen Gu), người có nhiều huy chương Olympic nhất trong làng trượt tuyết tự do, sáu tấm. Ở nhảy lớn, để ý tay nắm vào ván ở đâu và giữ bao lâu: nắm hụt là một cú trừ mà người xem hay bỏ lỡ.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Phải biết trượt tuyết thường đã. Rồi mới tới mô nhỏ, đi chậm. Ở Việt Nam, tập <b>gối</b> trước.</p>',
      '<p>Ba bài không cần tuyết: ngồi tựa tường 45 giây; nhảy qua lại hai bên một vạch, tiếp đất êm; nhảy dây. Mục tiêu là đầu không nhấp nhô.' + C('mem', 'Xem hình mẫu') + '</p>',
      '<p>Nhào lộn thì tập ở <b>bạt nhún có thầy</b>, rồi bể xốp, rồi bể nước. Dân nhảy trên không tập mùa hè bằng cách trượt từ dốc nhựa, lộn và rơi xuống hồ. Trước khi được làm một cú mới trên tuyết, họ đã rơi xuống nước hàng trăm lần với cú đó.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Moguls</b>: mô tuyết.' + C('mem', 'Xem') + '</li><li><b>Aerials</b>: nhảy trên không.' + C('doc', 'Xem') + '</li><li><b>Grab</b>: nắm vào ván khi bay.</li></ul>',
      '<ul><li><b>Full</b>: lộn sau có thêm một vòng xoắn.</li><li><b>Cork</b>: xoay lệch trục.</li><li><b>720, 1080</b>: hai vòng, ba vòng.</li><li><b>Switch</b>: đi lùi.</li></ul>',
      '<ul><li><b>Absorption</b>: co gối nuốt mô.' + C('mem', 'Xem') + '</li><li><b>Pace time</b>: mốc giờ chuẩn.</li><li><b>Kicker</b>: bệ nhảy.</li><li><b>Freeride</b>: trượt trên núi hoang.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Sáu môn mang chung một cái tên. Tôi cần một tấm bản đồ.', order: ['mon', 'diem', 'xem', 'goi', 'dap', 'batdau', 'thuatngu'],
      notes: { mon: 'Hỏi một câu là đủ: môn này chấm điểm hay chạy về đích?', diem: 'Nhớ con số 60. Hơn nửa điểm nằm ở phần ít người vỗ tay nhất.' } },
    { id: 'xe-may', name: 'Người đi đường ổ gà', icon: '🛵', intro: 'Đứng nhổm lên trên hai bàn để chân, để xe tự nảy. Tôi làm việc này mỗi ngày.', order: ['goi', 'xem', 'diem', 'dap', 'mon', 'batdau', 'thuatngu'],
      notes: { goi: 'Giảm xóc tốt nhất vẫn là hai cái đầu gối.', dap: 'Xuống dốc sau cái gờ thì êm, xuống chỗ phẳng thì gãy phuộc. Cùng một lẽ.' } },
    { id: 'co-giao', name: 'Cô giáo chấm bài', icon: '📝', intro: 'Hai bài bằng điểm nhau. Tôi cũng từng phải mở ra đọc lại.', order: ['diem', 'xem', 'goi', 'mon', 'dap', 'batdau', 'thuatngu'],
      notes: { diem: 'Phải nói trước phần nào nặng hơn, thì lúc bằng nhau mới không ai cãi được.', xem: 'Bỏ điểm cao nhất, bỏ điểm thấp nhất. Giá mà thi văn cũng vậy.' } },
    { id: 'bac-si', name: 'Bác sĩ xương khớp', icon: '🩺', intro: 'Tôi nhìn thấy dây chằng trước khi nhìn thấy huy chương.', order: ['dap', 'goi', 'batdau', 'mon', 'diem', 'xem', 'thuatngu'],
      notes: { dap: 'Lực nhỏ đi vì quãng hãm dài ra. Dốc, tuyết tơi, gối gập đều làm đúng một việc ấy.', goi: 'Gối khép và hướng theo mũi chân. Gối đổ vào trong là tư thế tôi gặp nhiều nhất ở phòng khám.' } },
    { id: 'vo-chong', name: 'Đôi vợ chồng', icon: '💞', intro: 'Hai vợ chồng, hai tấm vàng, cùng một môn. Bữa cơm nhà họ nói chuyện gì nhỉ?', order: ['dap', 'xem', 'mon', 'diem', 'goi', 'batdau', 'thuatngu'],
      notes: { dap: 'Đứng dưới nhìn người nhà mình rơi từ tầng năm xuống. Chắc khó hơn tự nhảy.', xem: 'Xem hai người thì vui hơn: một người đoán điểm, một người đoán ai ngã.' } }
  ],
  close: { title: 'Lời kết: trở lại hai con số', verb: 'xem', t: [
    '<p>Đếm lại một lần nữa, chậm thôi. Hai thanh màu dừng ở cùng một chỗ, mà bên trong thì khác nhau.' + C('woods', '▸ Hai bảng điểm') + '</p>',
    '<p>Kingsbury chọn cú nhảy khó hơn. Woods ngoặt đẹp hơn một chút. Không ai sai. Luật đã nói từ trước rằng khi cân bằng, nó sẽ tin vào hai cái đầu gối.' + C('mem', '▸ Nhìn đầu gối') + '</p>',
    '<p>Mấy hôm sau, Kingsbury thắng nội dung đấu đôi. Còn ngay hôm về nhì, anh bảo: tôi rất vui với cách mình đã trượt. Có khi công việc của ta cũng có hai phần: phần ai cũng nhìn, và phần cứ lặp đi lặp lại ở giữa. Đến lúc hòa nhau, người ta sẽ mở <b>phần thứ hai</b> ra xem.' + C('woods', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, bấm gối mềm rồi gối cứng. Nhìn riêng đường chấm vàng: chỗ nào người ấy rời khỏi tuyết?</p>',
    '<p>Cầm một cốc nước đầy tám phần, đi bộ xuống cầu thang. Nước có sánh không? Làm lại, gập gối nhiều hơn.</p>',
    '<p>Xem một bài thi mô tuyết, tự chấm phần ngoặt trên 60 trước khi điểm hiện ra. Sau năm người, bạn lệch giám khảo bao nhiêu?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự tập lộn trên tuyết, cỏ hay đệm nhà. Chỉ tập ở nơi có bạt nhún, bể xốp và người dạy.</li><li>Đi trượt tuyết: luôn đội mũ bảo hiểm, chọn dốc đúng sức, không vào khu nhảy nếu chưa được hướng dẫn.</li><li>Gối sưng, lỏng, có tiếng “bụp” khi xoay: dừng, chườm lạnh, đi khám. Đừng thử lại xem còn đau không.</li><li>Tập nhảy: tối đa hai, ba buổi mỗi tuần, có ngày nghỉ. Trẻ em đau dưới xương bánh chè thì giảm nhảy.</li></ul>',
  next: [
    ['Ván trượt tuyết', 'Cũng lòng máng ấy, một tấm ván thay cho hai.'],
    ['Thể dục dụng cụ', 'Khó cộng đẹp, và một cú đáp đứng yên.'],
    ['Nhảy tuyết', 'Bay xa hơn nhiều, không lộn vòng nào.']
  ]
};
window.GUIDE.deep = {
  dap: [
    ['Cơ chế: rơi 14 mét mà như nhảy từ 5 mét', '<div class="calc">rơi 14 m → 16,6 m/giây khi chạm tuyết<br>bay ngang 6 m/giây, dốc đáp 37°<br>phần tốc độ đập thẳng vào tuyết = 16,6 × 0,80 − 6 × 0,60 ≈ 9,6 m/giây<br>bằng nhảy xuống sàn từ khoảng 5 m</div><p>Độ cao và tốc độ ngang là số giả định, bỏ qua gió cản. Phần còn lại của cú rơi biến thành tốc độ trượt xuống dốc. Cũng vì vậy mà họ đáp xong là lao đi rất nhanh.</p>']
  ],
  diem: [
    ['Số liệu: bốn người đầu, 12/2/2026', '<table class="mini"><tr><th></th><th>Điểm</th><th>Giờ</th></tr><tr><td>Woods (Úc)</td><td>83,71</td><td>22,61</td></tr><tr><td>Kingsbury (Canada)</td><td>83,71</td><td>22,79</td></tr><tr><td>Horishima (Nhật Bản)</td><td>83,44</td><td>22,23</td></tr><tr><td>Wallberg (Thụy Điển)</td><td>82,40</td><td>21,84</td></tr></table><p>Người nhanh nhất đứng thứ tư. Horishima làm cú xoay bốn vòng 1440, khó nhất trong bốn người, và về thứ ba, kém 0,27 điểm.</p>'],
    ['Tranh luận: hòa thì sao không trao hai vàng?', '<p class="debate"><b>Phía muốn xét tiếp:</b> luật có sẵn, ai cũng biết trước, và ngoặt là phần chính của môn này. <b>Phía muốn hai vàng:</b> chín người chấm không chắc phân biệt được 0,7 điểm, hòa thì cứ nhận là hòa. Nhảy cao nam ở Tokyo từng có hai người chọn chia nhau tấm vàng, và nhiều người thấy đó là khoảnh khắc đẹp nhất kỳ ấy.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Canada, Mỹ, Úc, Na Uy, Thụy Sĩ</b> và ở châu Á là <b>Trung Quốc, Nhật Bản</b>.</p><p>Úc ít tuyết mà nhiều vàng, vì họ dựng bể nước để tập nhảy quanh năm.</p>',
    '<p>Trung Quốc lấy người từ <b>thể dục dụng cụ</b> sang nhảy trên không, và thành cường quốc trong một thế hệ. Ở Milano Cortina họ thắng cả đơn nam lẫn đơn nữ.</p>',
    '<p>Với nước không có tuyết, đây là một gợi ý hay: phần khó nhất của môn này học được trong nhà tập và bên hồ bơi.</p>'
  ],
  events: [
    ['Vô địch thế giới', '6–21/3/2027', 'Montafon, Áo', 'kênh của FIS, tùy bản quyền từng nước'],
    ['Cúp thế giới', 'tháng 12 tới tháng 3', 'châu Âu, Bắc Mỹ, châu Á', 'kênh của FIS'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Dãy Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
