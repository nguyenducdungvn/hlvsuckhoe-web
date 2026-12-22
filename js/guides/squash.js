/* Nội dung bài "Squash cho người mới: hai người trong một căn phòng" – khung ở js/guide.js, minh họa ở stage-squash.js
   Viết 22/12/2026. Kết quả theo giải vô địch thế giới 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'squash-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: 106 phút', t: [
    '<p>Giza, Ai Cập, tháng 5/2026. Chung kết nữ thế giới. Một bên là Nour El Sherbini, <b>tám lần</b> vô địch, đang đi tìm lần thứ chín. Bên kia là Amina Orfi, 18 tuổi.</p>',
    '<p>6-11. 11-6. 11-9. 7-11. Rồi ván năm.' + C('orfi', 'Xem năm ván') + '</p>',
    '<p>Hai người đã ở trong một căn phòng kính hơn một tiếng rưỡi, thở chung một luồng khí, nghe rõ tiếng giày của nhau. 14-12, cô bé thắng, trẻ nhất từ trước tới nay. Bài này nói về một môn mà <b>không có lưới ngăn hai bên</b>. Đối thủ đứng ngay cạnh bạn, và bạn phải nhường đường cho họ đánh bại mình.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: điệu nhảy quanh chữ T', t: [
    '<p>Giữa sân có một chỗ hai vạch đỏ gặp nhau thành <b>chữ T</b>. Đánh xong, ai cũng muốn về đó.' + C('giuaT', 'Đứng ở chữ T') + '</p>',
    '<p>Một người bước vào thì người kia bước ra. Vòng quanh nhau, không chạm, không nhìn. Quay phim từ trên cao rồi tua nhanh, bạn sẽ thấy hai người như <b>một chiếc kim đồng hồ có hai đầu</b>.</p>',
    '<p>Và có tiếng động. Cú dọc tường hay thì gần như im: bóng bám tường mà trôi, không chạm vào đâu cho đối thủ mượn lực. Người chơi giỏi nghe tiếng bóng chạm tường là biết mình sắp phải chạy đi đâu.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Hai người thay phiên đánh quả bóng vào <b>tường trước</b>. Bóng nảy hai lần trên sàn mà chưa đánh thì thua pha ấy.</p>',
      '<ul><li>Bóng được chạm tường bên, tường sau, miễn là <b>tới được tường trước</b> trước khi chạm sàn.' + C('bat', 'Xem bật tường') + '</li><li>Phải trên tấm tôn thấp và dưới vạch cao nhất.</li><li>Mỗi pha một điểm. Ván <b>11 điểm</b>, hơn hai. Thắng ba trong năm ván.</li></ul>',
      '<p>Sân dài 9,75 mét, rộng 6,4 mét. Giao bóng thì một chân phải ở trong ô vuông nhỏ, bóng chạm tường trước <b>trên vạch giữa</b> rồi rơi sang phần sân sau bên kia. Giữa hai ván nghỉ 90 giây.</p>'
    ] },
    chuT: { title: 'Chữ T, chỗ ngồi ấm nhất', t: [
      '<p>Đứng ở chữ T thì góc nào cũng tới. Bị nhốt ở góc sau thì góc trước thành <b>rất xa</b>.' + C('giuaT', 'Ở chữ T') + C('goc', 'Trong góc') + '</p>',
      '<p>Thử cùng một cú bỏ nhỏ cho hai trường hợp.' + C('bo', 'Bỏ nhỏ') + ' Cú đánh không đổi. Chỗ đứng của đối thủ quyết định nó hay hay dở.</p>',
      '<p>Vì thế người giỏi ít khi tìm điểm ngay. Họ đánh sâu, đánh sâu, đánh sâu nữa, cho tới khi đối thủ về chữ T <b>chậm nửa bước</b>. Lúc ấy mới bỏ nhỏ. Người xem tưởng cú cuối là cú thắng. Thật ra điểm đã xong từ ba cú trước.</p>'
    ] },
    cu: { title: 'Bốn cú đánh', t: [
      '<ul><li><b>Dọc tường</b> (drive): sâu và sát tường.' + C('doc', 'Xem') + '</li><li><b>Chéo sân</b> (cross-court).' + C('cheo', 'Xem') + '</li><li><b>Bỏ nhỏ</b> (drop).' + C('bo', 'Xem') + '</li><li><b>Bật tường bên</b> (boast).' + C('bat', 'Xem') + '</li></ul>',
      '<p>Nếu chỉ được học một cú, hãy học cú <b>dọc tường</b>. Bóng càng sát tường, đối thủ càng khó vung vợt, và chính bạn có thêm thời gian về chữ T.</p>',
      '<p>Cú bật tường là cú cứu mạng: khi bóng đã qua sau lưng, bạn đánh vào tường bên để nó <b>tự tìm đường</b> tới tường trước. Dùng nhiều quá thì đối thủ đoán được, và đứng sẵn ở góc trước chờ.</p>'
    ] },
    bong: { title: 'Quả bóng ngủ', t: [
      '<p>Lấy bóng trong hộp ra, thả xuống: gần như <b>không nảy</b>.' + C('lanh', 'Bóng lạnh') + C('nong', 'Bóng nóng') + '</p>',
      '<p>Phải đánh nó vài phút cho nóng lên. Trước trận có bốn phút khởi động là vì vậy. Mùa đông, người ta bỏ bóng trong túi quần hoặc lăn dưới đế giày.</p>',
      '<p>Chấm màu trên bóng cho biết nó <b>nhanh hay chậm</b>. Hai chấm vàng là chậm nhất, dành cho thi đấu. Người mới mua loại này là tự làm khổ mình: đánh chưa đủ mạnh thì bóng không bao giờ nóng, và cả buổi chỉ có nhặt. Mua loại một chấm vàng hoặc chấm đỏ.</p>'
    ] },
    nhuong: { title: 'Vướng nhau thì sao', t: [
      '<p>Đánh xong, bạn phải <b>tránh ra</b> cho đối thủ thấy bóng, tới bóng, và vung vợt.</p>',
      '<ul><li><b>Let</b>: vướng thật nhưng đã cố tránh. Đánh lại.' + C('let', 'Xem') + '</li><li><b>Stroke</b>: chắn mất cú đánh. Người kia được điểm.' + C('stroke', 'Xem') + '</li><li><b>No let</b>: không vướng, hoặc bóng ấy đằng nào cũng không tới.' + C('nolet', 'Xem') + '</li></ul>',
      '<p>Ở sân chơi thường, không có trọng tài. Hai người tự quyết. Có một phép lịch sự cũ: ngờ vực thì <b>đánh lại</b>. Và một điều tuyệt đối: thấy có thể đánh trúng người thì dừng tay, dù điểm đó đẹp tới đâu.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>chữ T</b>, đừng nhìn bóng. Ai đứng đó nhiều hơn thì người ấy đang thắng.' + C('orfi', 'Xem lại') + '</p>',
      '<p>Quả bóng nhỏ và nhanh, xem trên màn hình dễ bị lạc. Từ khi có sân <b>bốn mặt kính</b> và bóng màu trắng trên nền tối, truyền hình mới bắt kịp môn này. Người ta dựng sân kính trước kim tự tháp, trong nhà ga, và ở Olympic 2028 là trong phim trường.</p>',
      '<p>Cuối trận dài, để ý <b>bàn tay trên tường</b>: người mệt hay chống tay hoặc lau mồ hôi vào kính để xin thêm vài giây. Và để ý cú bỏ nhỏ. Khi chân đã nặng, ai cũng muốn kết thúc sớm, và tấm tôn kêu “keng”.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Một cây vợt, giày <b>đế không để lại vết</b>, kính bảo vệ mắt, bóng một chấm vàng. Thuê sân theo giờ, đi hai người.</p>',
      '<p>Buổi đầu, đứng một mình, đánh dọc tường. Mục tiêu: <b>mười cú liền</b> không để bóng chạm tường bên. Sau đó hai người thay nhau đánh cùng một cú ấy, học luôn chuyện tránh đường.</p>',
      '<p>Ở Việt Nam sân squash chưa nhiều, chủ yếu trong vài câu lạc bộ và khách sạn lớn ở Hà Nội, TP.HCM. Gọi hỏi trước giờ vắng. Môn này rất nặng cho tim: <b>khỏe rồi hẵng chơi squash</b>, đừng chơi squash để cho khỏe khi đã bỏ tập nhiều năm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>T</b>: giao điểm giữa sân.' + C('giuaT', 'Xem') + '</li><li><b>Tin</b>: tấm tôn thấp ở tường trước, chạm vào là hỏng.</li><li><b>Let</b>: đánh lại.</li></ul>',
      '<ul><li><b>Drive / rail</b>: cú dọc tường.' + C('doc', 'Xem') + '</li><li><b>Boast</b>: bật tường bên.</li><li><b>Drop</b>: bỏ nhỏ.</li><li><b>Lob</b>: cú bổng qua đầu.</li></ul>',
      '<ul><li><b>Nick</b>: bóng trúng khe giữa tường và sàn, lăn luôn không nảy.</li><li><b>Tight</b>: bám sát tường.</li><li><b>Volley</b>: đánh khi bóng chưa chạm sàn, để cướp thời gian.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'o-tro', name: 'Người ở trọ', icon: '🚪', intro: 'Phòng mười hai mét vuông, hai người. Tôi chơi môn này mỗi sáng mà không biết.', order: ['nhuong', 'chuT', 'luat', 'cu', 'bong', 'xem', 'batdau', 'thuatngu'],
      notes: { nhuong: 'Mở tủ lạnh thì người kia lùi ra cửa. Không ai nói gì. Thành thạo rồi.', chuT: 'Chỗ cạnh ổ điện chính là chữ T của phòng tôi.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💼', intro: 'Có đúng bốn mươi lăm phút nghỉ trưa. Người ta bảo chơi môn này.', order: ['batdau', 'luat', 'cu', 'chuT', 'bong', 'nhuong', 'xem', 'thuatngu'],
      notes: { batdau: 'Đọc câu cuối hai lần. Tim tôi đã ngồi ghế xoay mười năm rồi.', bong: 'Quả bóng cũng cần khởi động. Tôi thì cứ tưởng mình không cần.' } },
    { id: 'kien-truc', name: 'Kiến trúc sư', icon: '📐', intro: 'Một cái hộp, bốn mặt tường, góc nào cũng dùng tới.', order: ['cu', 'chuT', 'luat', 'xem', 'nhuong', 'bong', 'batdau', 'thuatngu'],
      notes: { cu: 'Bật tường là bài hình học hồi lớp tám. Góc tới bằng góc phản xạ.', xem: 'Đổi tường gạch thành kính, và cả một môn thể thao bỗng có khán giả.' } },
    { id: 'choi-co', name: 'Người chơi cờ', icon: '♟️', intro: 'Có người gọi đây là cờ vua ở nhịp tim 180.', order: ['chuT', 'cu', 'xem', 'luat', 'nhuong', 'bong', 'batdau', 'thuatngu'],
      notes: { chuT: 'Chiếm trung tâm. Bài học đầu tiên trong mọi cuốn sách cờ.', cu: 'Cú dọc tường là nước đi chờ. Không thắng ngay, chỉ làm đối phương khó thở.' } },
    { id: 'ong-noi', name: 'Ông nội', icon: '👴', intro: 'Cháu tôi rủ đánh. Tôi xem trước đã.', order: ['luat', 'bong', 'nhuong', 'cu', 'chuT', 'xem', 'batdau', 'thuatngu'],
      notes: { bong: 'Người già với quả bóng này giống nhau: phải để cho nóng máy.', nhuong: 'Ngờ vực thì đánh lại. Ở đời áp dụng được khối chỗ.' } }
  ],
  close: { title: 'Lời kết: trở lại căn phòng kính', verb: 'xem', t: [
    '<p>Xem lại năm ván lần cuối. Để ý ván năm: 14-12, nghĩa là đã qua điểm 10 đều.' + C('orfi', '▸ Orfi và El Sherbini') + '</p>',
    '<p>Trước đó một ngày, Orfi đã đánh <b>103 phút</b> với người số một thế giới. Vậy mà hôm sau vẫn còn đủ chân cho 106 phút nữa.</p>',
    '<p>Trong một trăm lẻ sáu phút ấy, cứ vài giây, cô lại bước sang một bên, để trống đường cho người đàn chị giỏi nhất lịch sử vung vợt. Và người kia cũng vậy. Hơn thua tới tận cùng, mà vẫn <b>nhường nhau từng bước chân</b>. Có lẽ đó là cách tử tế nhất để ở chung một căn phòng.' + C('let', '▸ Dừng tay, đánh lại') + '</p>'
  ], challenge: [
    '<p>Đối thủ ở chữ T: thử bốn cú, đếm số cú ăn điểm. Đối thủ trong góc: đếm lại. Chênh nhau bao nhiêu?</p>',
    '<p>Hai người đứng trong một ô vuông ba mét, thay nhau chạm vào một bức tường, không được đụng nhau. Hai phút. Ai là người bị nhốt trong góc?</p>',
    '<p>Xem một ván trên mạng. Lấy giấy che quả bóng, chỉ nhìn hai người. Bạn vẫn đoán được ai đang thắng.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Quả bóng vừa khít hốc mắt: luôn đeo <b>kính bảo vệ</b> loại dành cho squash. Kính cận thường có thể vỡ.</li><li>Trên 40 tuổi, có bệnh tim, huyết áp, tiểu đường, hoặc bỏ tập lâu: đi khám trước, bắt đầu bằng đánh tập nhẹ.</li><li>Đau ngực, khó thở, choáng khi đang chơi: <b>dừng ngay, gọi 115</b>. Đừng cố cho hết ván.</li><li>Khởi động mười phút, nhất là bắp chân và gân gót. Nghe “bụp” sau gót chân thì dừng, đi viện.</li><li>Dừng tay khi thấy người trong đường vung vợt.</li></ul>',
  next: [
    ['Tennis', 'Cũng vợt, nhưng mỗi người một nửa sân.'],
    ['Bóng bàn', 'Căn phòng nhỏ hơn nữa, chỉ rộng bằng cái bàn.'],
    ['Cầu lông', 'Cũng chuyện giành lại chỗ giữa sân sau mỗi cú đánh.']
  ]
};
window.GUIDE.deep = {
  chuT: [
    ['Tính thử: xa bao nhiêu thì hết kịp?', '<div class="calc">bóng nảy hai lần sau 1,6 giây<br>phản xạ 0,25 giây, còn 1,35 giây để chạy<br>1,35 × 3,6 m/giây + 1,2 m tay vợt ≈ 6,1 m</div><p>Từ chữ T tới góc trước: 5 mét, kịp. Từ góc sau tới góc trước chéo: hơn 9 mét, không kịp. Cả môn squash nằm trong ba mét chênh lệch ấy. Tốc độ và giờ nảy là giả định.</p>']
  ],
  xem: [
    ['Số liệu: năm ván của Orfi và El Sherbini', '<table class="mini"><tr><th>Ván</th><th>Orfi</th><th>El Sherbini</th></tr><tr><td>1</td><td>6</td><td>11</td></tr><tr><td>2</td><td>11</td><td>6</td></tr><tr><td>3</td><td>11</td><td>9</td></tr><tr><td>4</td><td>7</td><td>11</td></tr><tr><td>5</td><td>14</td><td>12</td></tr><tr><td>Tổng</td><td>49</td><td>49</td></tr></table><p>Tổng điểm <b>bằng nhau</b>: 49 đều. Sau 106 phút, không ai hơn ai một điểm nào, chỉ khác là một người thắng ba ván.</p>'],
    ['Tranh luận: vì sao mãi tới 2028 mới vào Olympic?', '<p class="debate"><b>Người phản đối:</b> khó xem trên truyền hình, cần loại sân riêng, và Ai Cập thắng gần hết. <b>Người ủng hộ:</b> sân kính đã giải quyết chuyện xem, một căn phòng nhỏ dựng ở đâu cũng được, và rất nhiều môn khác cũng có một nước mạnh vượt trội.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Ai Cập</b> đang thống trị, cả nam lẫn nữ. Sau đó là Anh, Pháp, Mỹ, New Zealand, Úc, Malaysia, Ấn Độ, Pakistan.</p>',
    '<p>Chung kết nam thế giới 2026 cũng toàn người Ai Cập: Mostafa Asal thắng Youssef Ibrahim 11-4, 11-1, 12-10. Ở Los Angeles 2028, squash <b>lần đầu tiên</b> là môn Olympic, thi trong khu phim trường Universal, 16 nam và 16 nữ.</p>',
    '<p>Ở Đông Nam Á, Malaysia mạnh nhất. Ở Việt Nam, phong trào còn rất nhỏ. Cũng có nghĩa: ai bắt đầu hôm nay thì không phải xếp hàng lâu.</p>'
  ],
  events: [
    ['Giải vô địch thế giới PSA', '27/3–4/4/2027', 'London, Anh', 'SquashTV'],
    ['Các chặng PSA', 'quanh năm', 'Ai Cập, Anh, Mỹ, Hong Kong, Qatar', 'SquashTV'],
    ['Olympic 2028', '15–24/7/2028', 'Universal Studios, Los Angeles', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
