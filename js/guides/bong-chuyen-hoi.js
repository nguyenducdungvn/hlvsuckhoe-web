/* Nội dung bài "Bóng chuyền hơi cho người mới" – khung ở js/guide.js, minh họa ở stage-bong-chuyen-hoi.js
   Viết 22/12/2026. Luật theo Luật Bóng chuyền hơi (Tổng cục TDTT ban hành 2014); giải Sơn La 2026 theo Báo Văn Hóa. Tốc độ bóng là phép tính sức cản không khí, có ghi giả định. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-chuyen-hoi-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: năm giờ rưỡi, sân nhà văn hóa', t: [
    '<p>Sơn La, tháng 8/2026. <b>240 vận động viên</b> từ mười xã, phường về một sân vận động, đánh liền năm ngày. Họ ở tuổi trung niên và tuổi ông bà.</p><p>Bóng của họ màu vàng, to hơn bóng chuyền, và <b>nhẹ bằng hai quả trứng gà</b>.' + C('baycham', 'Xem nó bay') + '</p>',
    '<p>Không có giải nào phát trực tiếp giờ vàng. Nhưng năm giờ rưỡi sáng mai, ở hàng nghìn sân nhà văn hóa, sẽ có mười người đang gọi nhau: “Của bà, của bà!”. Rồi bóng rơi giữa hai bà.</p>',
    '<p>Đây là môn hiếm hoi mà người bảy mươi có thể chơi đồng đội, có tính điểm, có cãi nhau, và hôm sau vẫn đi được. Tôi nghĩ phần cãi nhau cũng tốt cho sức khỏe.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: quả bóng biết chờ', t: [
    '<p>Bóng thường đập xuống thì phải phản xạ. Quả này bay một đoạn thì <b>chậm lại</b>, như đợi mình chạy tới.' + C('baycham', 'Xem') + '</p>',
    '<p>Vì thế một pha bóng dài lắm. Hai bên cứu qua cứu lại, người xem cười, người chơi cũng cười, chỉ người đếm điểm là mệt.' + C('bacham', 'Xem một pha') + '</p>',
    '<p>Bóng chuyền thường đẹp ở cú kết thúc. Bóng chuyền hơi đẹp ở chỗ <b>chưa kết thúc</b>.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ul><li>Mỗi bên <b>năm người</b>.</li><li>Chạm tối đa <b>ba lần</b> rồi phải trả bóng.' + C('bacham', 'Xem') + '</li><li>Bóng chạm sân bên kia là được điểm.</li></ul>',
      '<p>Sân <b>12 × 6 mét</b>. Lưới nam 2,2 mét, nữ 2 mét. Nam trên 65, nữ trên 60 được hạ thêm 20 phân.' + C('luoi', 'Xem') + '</p>',
      '<p>Hai hiệp đầu tới 25, hiệp ba tới 15, phải hơn hai điểm. Ai thắng pha bóng thì được điểm, dù bên nào phát. Người phát có tám giây kể từ tiếng còi. Nhiều đội hạ lưới hoặc thêm người theo lệ riêng. Lệ nào cũng được, miễn nói trước khi đánh.</p>'
    ] },
    vach: { title: 'Vạch hai mét: luật hay nhất', t: [
      '<p>Gần lưới có một vạch, cách lưới hai mét. Đứng <b>trong vạch</b> thì không được đập bóng ở trên mép lưới.' + C('loivach', 'Xem lỗi') + '</p>',
      '<p>Muốn đập thì lùi ra <b>sau vạch</b> rồi bật.' + C('dapsau', 'Xem') + ' Trong vạch thì chỉ được đẩy bóng vồng qua.</p>',
      '<p>Luật này làm bóng phải đi xa hơn mới tới đối thủ, nên ai cũng kịp đỡ. Nó cũng làm người cao không còn là vua. Bật từ sau vạch, rơi xuống trong vạch thì vẫn đúng. Giẫm lên vạch lúc bật là lỗi, và cả sân sẽ nhìn thấy, trừ người đập.</p>'
    ] },
    bachachan: { title: 'Ba cú chạm', t: [
      '<ol><li><b>Đỡ</b>: hai cẳng tay chụm, gối khuỵu, hất nhẹ lên cao.</li><li><b>Chuyền</b>: mười ngón tay trên trán.</li><li><b>Trả</b>: đập, hoặc đặt bóng vào chỗ trống.</li></ol>',
      '<p>Bóng nhẹ nên <b>đừng vung tay</b>. Để nó rơi xuống tay rồi đứng gối lên. Đỡ mạnh là bóng bay sang sân bên cạnh, nơi các bà đang tập dưỡng sinh.</p>',
      '<p>Cú thứ nhất quyết định cú thứ ba. Đỡ cao, giữa sân, thì đồng đội có thời gian. Bóng hơi cho bạn nhiều thời gian hơn bóng chuyền thường, chừng một phần ba, nên lỗi hay gặp là <b>đánh sớm quá</b>.' + C('baycham', 'Xem') + '</p>'
    ] },
    phat: { title: 'Phát bóng', t: [
      '<p>Đứng sau vạch cuối sân, tay kia đỡ bóng, vung từ dưới lên, chạm bằng <b>gốc bàn tay</b>.' + C('phatbong', 'Xem') + '</p>',
      '<p>Đánh cao tay thì phải mạnh gấp rưỡi bóng thường, vì bóng mau chậm. Người mới cứ phát thấp tay, cao và sâu.</p>',
      '<p>Phát vào giữa hai người đứng cạnh nhau. Không phải vì chỗ ấy trống, mà vì cả hai sẽ nhường. Lịch sự là điểm yếu lớn nhất của môn này.</p>'
    ] },
    doihinh: { title: 'Năm người đứng đâu', t: [
      '<p><b>Ba trước, hai sau</b>.' + C('sodo', 'Xem') + ' Giành lại được quyền phát thì cả đội xoay một chỗ, theo chiều kim đồng hồ. Hai người hàng sau không được lên lưới chắn bóng.</p>',
      '<p>Gọi to “<b>tôi</b>” trước khi chạm. Người không gọi thì tránh ra.</p>',
      '<p>Hầu hết va chạm xảy ra khi hai người cùng nhìn lên trời mà lùi. Quy ước: bóng giữa thì người <b>bên trái</b> lấy, bóng sau đầu thì người đứng sau lấy. Dán quy ước ấy lên cột lưới. Đọc hộ tổ trưởng.</p>'
    ] },
    batdau: { title: 'Bắt đầu, nhất là khi đã có tuổi', t: [
      '<ul><li>Bóng hơi, giày đế bằng chống trượt, bó gối nếu gối hay đau.</li><li>Khởi động <b>10 phút</b>, đừng bớt.</li></ul>',
      '<p>Buổi đầu chỉ chuyền vòng tròn, 20 phút. Tuần hai mới qua lưới. Tháng đầu <b>không bật nhảy</b>.</p>',
      '<p>Có bệnh tim, huyết áp, tiểu đường, xương yếu, vừa thay khớp: hỏi bác sĩ trước. Tiểu đường thì mang theo kẹo. Sáng rét phải ấm người trong nhà rồi mới ra sân. Người từ 60 trở lên nên thêm hai buổi tập sức chân và thăng bằng mỗi tuần, vì ngã là chuyện đáng sợ hơn thua.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đỡ bước một</b>: cú chạm đầu tiên.</li><li><b>Chuyền hai</b>: người đưa bóng cho đồng đội đập.</li><li><b>Bỏ nhỏ</b>: đặt nhẹ bóng sát lưới.</li></ul>',
      '<ul><li><b>Khu 2 mét</b>: khu gần lưới, không được đập.' + C('loivach', 'Xem') + '</li><li><b>Chắn</b>: giơ tay cản ở lưới.</li><li><b>Dính bóng</b>: giữ bóng trên tay quá lâu, lỗi.</li></ul>',
      '<ul><li><b>Xoay vòng</b>: đổi chỗ theo chiều kim đồng hồ.' + C('sodo', 'Xem') + '</li><li><b>Bốn chạm</b>: quá ba lần, lỗi.</li><li><b>Hội ý</b>: mỗi hiệp hai lần, mỗi lần một phút.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-lon-tuoi', name: 'Người lớn tuổi', icon: '👵', intro: 'Bác sĩ bảo đi bộ. Đi bộ một mình buồn lắm bác sĩ ạ.', order: ['batdau', 'luat', 'bachachan', 'doihinh', 'vach', 'phat', 'thuatngu'],
      notes: { batdau: 'Mười phút khởi động là mười phút hỏi thăm nhau. Không mất đâu cả.', luat: 'Lưới hạ hai mươi phân. Tuổi già cũng có đặc quyền.' } },
    { id: 'con-chau', name: 'Con cháu', icon: '🧑', intro: 'Tôi hỏi mẹ đi đâu. Mẹ bảo có trận. Giọng như cầu thủ.', order: ['batdau', 'luat', 'vach', 'bachachan', 'phat', 'doihinh', 'thuatngu'],
      notes: { batdau: 'Tặng mẹ đôi giày chống trượt. Hơn mọi hộp quà Tết.', bachachan: 'Vào đánh cùng một buổi đi. Bạn sẽ thua.' } },
    { id: 'dan-bong-chuyen', name: 'Dân bóng chuyền', icon: '🏐', intro: 'Tôi bật lên, vung tay, bóng chưa tới. Tôi rơi xuống, bóng mới tới.', order: ['vach', 'bachachan', 'phat', 'luat', 'doihinh', 'batdau', 'thuatngu'],
      notes: { bachachan: 'Chờ. Rồi chờ thêm một nhịp nữa.', vach: 'Đập từ sau hai mét, bóng tới nơi đã hiền rồi.' } },
    { id: 'to-truong', name: 'Tổ trưởng', icon: '📣', intro: 'Tôi giữ bóng, giữ lưới, giữ hòa khí. Cái cuối khó nhất.', order: ['doihinh', 'luat', 'batdau', 'vach', 'phat', 'bachachan', 'thuatngu'],
      notes: { doihinh: 'Chia đội bốc thăm. Đừng để hai vợ chồng cùng đội, trừ khi họ xin.', luat: 'Có tranh cãi thì đánh lại. Đánh lại luôn đúng.' } },
    { id: 'khan-gia', name: 'Người đi ngang', icon: '🚶', intro: 'Tôi định xem một phút. Sau đó tôi nhặt bóng, rồi họ thiếu người.', order: ['luat', 'bachachan', 'batdau', 'vach', 'phat', 'doihinh', 'thuatngu'],
      notes: { luat: 'Đếm tới ba là hiểu luật.', batdau: 'Họ nói “thiếu một chân”. Đó là lời mời đấy.' } }
  ],
  close: { title: 'Lời kết: quả bóng rơi giữa hai người', verb: 'ra sân', t: [
    '<p>Đỡ, chuyền, trả. Rồi lại đỡ. Bóng vàng bay chậm trong nắng sớm.' + C('bacham', '▸ Một pha nữa') + '</p>',
    '<p>Nếu ở nhà bạn có một người hay ngồi một mình buổi sáng, hãy hỏi xem sân nhà văn hóa gần nhất đánh lúc mấy giờ. Đi cùng buổi đầu. Buổi thứ hai họ sẽ không cần bạn nữa.</p>',
    '<p>Bóng rơi giữa hai người thì không ai có lỗi cả. Nhặt lên, cười, đánh quả khác.</p>'
  ], challenge: [
    '<p>Rủ ba người đứng vòng tròn, đếm xem chuyền được mấy cái không rơi.</p>',
    '<p>Bấm “Bóng bay chậm” và nói xem quả nào tới trước, trễ hơn bao nhiêu.</p>',
    '<p>Trận tới, gọi “tôi” ở mọi quả bóng của mình. Đếm số lần va nhau.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đau ngực, khó thở, choáng, vã mồ hôi lạnh: dừng ngay, ngồi xuống, gọi 115. Đừng cố hết hiệp.</li><li>Sân phải khô. Lau trước khi đánh, cất hết chai nước quanh sân.</li><li>Không lùi mà ngửa mặt lên trời: xoay người rồi chạy.</li><li>Trên 60: tránh đánh lúc rét đậm và lúc nắng gắt.</li></ul>',
  next: [
    ['Bóng chuyền', 'Anh cả của môn này, nhanh và đau tay hơn.'],
    ['Thái cực quyền', 'Giữ thăng bằng để không ngã khi lùi.'],
    ['Đi bộ hằng ngày', 'Cho những sáng không đủ người.']
  ]
};
window.GUIDE.deep = {
  bachachan: [
    ['Phép tính: vì sao bóng chờ mình', '<div class="calc">bóng hơi 110 g, chu vi 81 cm; bóng chuyền 270 g, chu vi 66 cm<br>cùng rời tay 15 m/giây, đi 6 mét<br>bóng hơi còn 6,7 m/giây, tới sau 0,61 giây<br>bóng chuyền còn 12 m/giây, tới sau 0,45 giây</div><p>Giả định hệ số cản 0,47, bay ngang, không xoáy. Bóng to mà nhẹ thì không khí giữ lại nhiều hơn.</p>']
  ],
  luat: [
    ['Bảng: hai môn khác nhau chỗ nào', '<table class="mini"><tr><td></td><td>Bóng hơi</td><td>Bóng chuyền</td></tr><tr><td>Người</td><td>5</td><td>6</td></tr><tr><td>Sân</td><td>12 × 6 m</td><td>18 × 9 m</td></tr><tr><td>Lưới nam</td><td>2,2 m</td><td>2,43 m</td></tr><tr><td>Bóng</td><td>100–120 g</td><td>260–280 g</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khắp <b>Việt Nam</b>, từ thành phố tới bản làng, ở nhà văn hóa, sân đình, sân kho cũ.</p>',
    '<p>Luật chính thức do Tổng cục Thể dục thể thao ban hành năm 2014. Nhiều tỉnh có giải riêng cho trung niên và người cao tuổi mỗi năm.</p>',
    '<p>Các nước cũng có môn bóng chuyền bóng nhẹ cho người lớn tuổi, luật mỗi nơi mỗi khác. Đi xem giải phường mình là hay nhất: vé không mất tiền, và bạn quen nửa số vận động viên.</p>'
  ],
  events: [
    ['Giải của xã, phường, câu lạc bộ', 'quanh năm, đông nhất dịp 1/10 (Ngày Quốc tế Người cao tuổi)', 'nhà văn hóa gần nhà', 'ra sân'],
    ['Giải cấp tỉnh', 'tùy tỉnh; Sơn La 2026 đánh 2–6/8', 'trung tâm thể thao tỉnh', 'ra sân, trang của sở văn hóa'],
    ['Giải toàn quốc cho trung, cao tuổi', 'lịch 2027 chưa thấy công bố', 'Việt Nam', 'hỏi hội người cao tuổi phường']
  ]
};
})();
