/* Nội dung bài "Chạy vượt chướng ngại vật cho người mới" – khung ở js/guide.js, minh họa ở stage-vuot-chuong-ngai.js
   Viết 22/12/2026. Kết quả 2025, 2026 theo UIPM; SEA Games theo Wikipedia; kỷ lục 2023 theo Guinness. Phần tập luyện là gợi ý chung cho người khỏe mạnh. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vuot-chuong-ngai-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai người, một con số', t: [
    '<p>Trung Quốc, cuối hè 2026, chung kết 100 mét vượt chướng ngại vật. Hai người bám vòng, leo tường, đập nút. Đồng hồ hiện: <b>23,622 giây</b>. Và <b>23,622 giây</b>.' + C('hoa', 'Xem') + '</p>',
    '<p>Không ai hơn ai một phần nghìn. Ban tổ chức trao <b>hai huy chương vàng</b>. Một người Mỹ, Luke Beckstrand. Một người Israel, Gal Shrim.</p>',
    '<p>Beckstrand nói: <i>“Gal là một vận động viên tuyệt vời, nên cả hai chúng tôi đều xứng đáng.”</i> Tôi đọc câu ấy hai lần. Môn này đầy tường. Không có bức nào ở giữa hai người đó.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: trò chơi ở sân trường', t: [
    '<p>Đu xà. Đi thăng bằng. Leo tường. Hồi bé ta làm hết những việc này mỗi giờ ra chơi, và bị mắng. Bây giờ người ta gọi nó là <b>thể thao</b>, và phát huy chương.</p>',
    '<p>Đẹp nhất là lúc chuyền vòng: người ta không kéo mình đi bằng tay. Người ta <b>đu</b>, để cú đu mang mình đi.' + C('vongtreo', 'Xem') + '</p>',
    '<p>Ở các giải phong trào, người lạ dừng lại làm thang cho nhau leo tường. Mất hai mươi giây. Tôi chưa thấy ai tiếc hai mươi giây ấy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật và cự ly', t: [
      '<p>Chạy từ vạch xuất phát tới nút bấm cuối, <b>qua hết chướng ngại vật</b>. Ai nhanh hơn thì thắng.</p>',
      '<p>Giải thế giới có <b>100 mét, 400 mét, 3 km</b>, thêm tiếp sức và đồng đội. Vòng cuối 100 mét đấu loại trực tiếp, hai người hai làn.' + C('hoa', 'Xem') + '</p>',
      '<p>Rơi xuống thì sao? Tùy giải: có nơi cho thử lại, có nơi tính là không hoàn thành.' + C('roivong', 'Xem') + ' Giải phong trào thường cho chạy một vòng phạt hoặc tập bù tại chỗ rồi đi tiếp. Đọc kỹ luật của giải bạn ghi tên.</p>'
    ] },
    dutay: { title: 'Đu bằng tay', t: [
      '<p>Vòng treo, thang ngang, bánh xe quay.' + C('vongtreo', 'Xem') + ' Bí quyết: <b>đu người</b>, đừng kéo tay.</p>',
      '<p>Bánh xe lớn thì để nó làm việc: bám vào, dồn sức nặng, nó quay và chở bạn sang bên kia.' + C('banhxe', 'Xem') + '</p>',
      '<p>Chuyển tay lúc người ở <b>cuối cú đu</b>, khi tay cũ nhẹ nhất. Chờ ở giữa thì phải bắt đầu đu lại từ đầu, bằng những ngón tay đã mỏi.</p>'
    ] },
    thangbang: { title: 'Chân và thăng bằng', t: [
      '<p>Bậc nghiêng: đặt <b>nửa trước bàn chân</b>, bật ngay, bậc này đẩy sang bậc kia.' + C('bacnghieng', 'Xem') + '</p>',
      '<p>Cầu thăng bằng: mắt nhìn <b>cuối cầu</b>, không nhìn chân.' + C('caudi', 'Xem') + '</p>',
      '<p>Chậm lại nửa giây trên cầu vẫn nhanh hơn ngã. Sau phần tay mỏi là phần chân, nên thở ra thật dài trước khi bước lên cầu.</p>'
    ] },
    tuong: { title: 'Bức tường cuối', t: [
      '<p>Chạy lấy đà, đạp lên, với tay bám mép, kéo mình lên, đập nút.' + C('tuongcuoi', 'Xem') + '</p>',
      '<p>Đừng nhảy sớm. <b>Chạy lên tường</b> hai, ba bước rồi mới với.</p>',
      '<p>Bước đạp cuối quyết định chiều cao: ngực gần tường, đạp xuống dưới chứ không đạp ra sau. Bám được bằng hai bàn tay rồi thì đưa một khuỷu lên trước, người theo sau.</p>'
    ] },
    tap: { title: 'Tập gì ở nhà', t: [
      '<ul><li>Treo người trên xà: 3 lần, mỗi lần tới khi gần mỏi.</li><li>Chạy 200 mét rồi leo cầu thang.</li><li>Đi trên vạch kẻ, mắt nhìn xa.</li></ul>',
      '<p>Ba buổi một tuần: một buổi chạy nhanh ngắn, một buổi kéo xà và treo, một buổi chơi ở công viên có thang ngang. <b>Bàn tay cần nghỉ hai ngày</b> giữa hai buổi treo.</p>',
      '<p>Khi treo được 45 giây, thử chuyền thang. Khi kéo xà được 5 cái, thử tường. Khi làm được cả hai lúc đang thở dốc, hãy ghi tên thi.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Công viên có xà, thang ngang.</li><li>Giày chạy đế bám, dây buộc chặt.</li><li>Một người bạn đứng dưới.</li></ul>',
      '<p>Phòng tập leo núi trong nhà, parkour và calisthenics là ba chỗ gần nhất với môn này ở Việt Nam. Tôi chưa tìm thấy liên đoàn riêng.</p>',
      '<p>Giải đầu tiên: chọn cự ly ngắn nhất, đi cùng nhóm, và đặt mục tiêu <b>tới đích với đủ hai chiếc giày</b>. Có bùn thì mục tiêu này khó hơn bạn nghĩ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>OCR</b>: viết tắt của chạy vượt chướng ngại vật.</li><li><b>Rig</b>: giàn treo vòng, thanh, dây.' + C('vongtreo', 'Xem') + '</li></ul>',
      '<ul><li><b>Grip</b>: sức nắm của bàn tay.</li><li><b>Finish wall</b>: tường cuối.' + C('tuongcuoi', 'Xem') + '</li></ul>',
      '<ul><li><b>UIPM</b>: liên đoàn năm môn phối hợp hiện đại, nay quản cả môn này.</li><li><b>Ninja</b>: kiểu thi như chương trình truyền hình, ít chạy, nhiều bám.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi treo xà được mười một giây. Giây thứ mười hai tôi nằm dưới đất.', order: ['luat', 'tap', 'thangbang', 'dutay', 'tuong', 'batdau', 'thuatngu'],
      notes: { tap: 'Tuần sau mười sáu giây. Tôi khoe với cả cơ quan.', tuong: 'Lần đầu tôi ôm bức tường. Nó không ôm lại.' } },
    { id: 'chay-bo', name: 'Dân chạy bộ', icon: '🏃', intro: 'Chạy thì tôi chạy được. Rồi có cái vòng treo giữa đường.', order: ['dutay', 'luat', 'tap', 'tuong', 'thangbang', 'batdau', 'thuatngu'],
      notes: { dutay: 'Đôi chân mười năm luyện tập treo lủng lẳng, chẳng giúp được gì.', luat: '100 mét trong 23 giây nghe chậm. Bạn thử mà xem.' } },
    { id: 'tre-em', name: 'Đứa trẻ mười tuổi', icon: '🧒', intro: 'Người lớn thi trò này thật hả?', order: ['dutay', 'thangbang', 'tuong', 'batdau', 'luat', 'tap', 'thuatngu'],
      notes: { dutay: 'Dễ mà. Đu như khỉ ấy.', batdau: 'Con đi trước, bố đứng dưới đỡ nhé.' } },
    { id: 'nhom-ban', name: 'Nhóm đồng nghiệp', icon: '🧑‍🤝‍🧑', intro: 'Phòng kế toán, mười người, một bức tường ba mét.', order: ['luat', 'tuong', 'batdau', 'tap', 'dutay', 'thangbang', 'thuatngu'],
      notes: { tuong: 'Chị trưởng phòng đứng dưới làm thang cho cả phòng. Lên lương hay không, tôi vẫn quý chị.', batdau: 'Đừng ai làm anh hùng. Người chậm nhất quyết định tốc độ.' } },
    { id: 'tuoi-50', name: 'Người năm mươi', icon: '🧔', intro: 'Con trai hỏi: bố có leo nổi không. Tôi nhìn bức tường.', order: ['tap', 'batdau', 'thangbang', 'luat', 'dutay', 'tuong', 'thuatngu'],
      notes: { tap: 'Ba tháng treo xà trước cửa bếp. Vợ tôi treo khăn lên đó.', thangbang: 'Tập thăng bằng có ích cả khi không thi. Nhất là khi không thi.' } }
  ],
  close: { title: 'Lời kết: một phần nghìn giây', verb: 'vượt', t: [
    '<p>Trở lại hai con số giống hệt nhau.' + C('hoa', '▸ Xem lại') + ' Một phần nghìn giây, với tốc độ ấy, là chừng <b>bốn milimét</b>. Hai người chạy một trăm mét, qua hết chướng ngại, và cách nhau chưa tới bốn milimét.</p>',
    '<p>Người ta có thể bắt họ chạy lại. Hoặc tìm một cách nào đó để có một người thua.</p>',
    '<p>Rồi người ta làm việc đơn giản hơn: lấy thêm một tấm huy chương. Tôi nghĩ nhiều bức tường khác cũng qua được theo cách ấy.</p>'
  ], challenge: [
    '<p>Xem cảnh chuyền vòng ở tốc độ Chậm. Người ta đổi tay khi thân người ở trước hay ở ngay dưới vòng?</p>',
    '<p>Bấm giờ treo xà hôm nay. Ghi lại. Bốn tuần sau đo lại.</p>',
    '<p>Dẫn một đứa trẻ ra công viên có thang ngang. Cho nó dạy bạn.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Dưới xà, vòng phải có đệm, cát hoặc nước; không tập trên bê tông.</li><li>Tháo nhẫn trước khi bám.</li><li>Đau vai hay khuỷu kéo dài thì dừng.</li><li>Có bệnh tim, tăng huyết áp, đang mang thai: hỏi bác sĩ trước.</li><li>Đừng nhảy cắm đầu xuống nước đục hay bùn.</li></ul>',
  next: [
    ['Parkour', 'Cũng tường, cũng nhảy, không có đồng hồ.'],
    ['Leo núi thể thao', 'Bàn tay khỏe hơn, và nghĩ nhiều hơn.'],
    ['Hyrox', 'Chạy xen bài tập, không phải leo.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Phép tính: 23,622 giây nhanh cỡ nào', '<div class="calc">100 m ÷ 23,622 s ≈ <b>4,23 m/s</b>, chừng 15 km/h<br>trong 0,001 giây: 4,2 mm</div><p>Mười lăm cây số một giờ là tốc độ của một người chạy bộ khá, chạy đường bằng. Họ giữ được tốc độ ấy cả khi đang treo người trên vòng.</p>']
  ],
  dutay: [
    ['Bảng: 11 chướng ngại của đường 100 mét, giải thế giới 2025', '<table class="mini"><tr><th>Loại</th><th>Tên</th></tr><tr><td>chân</td><td>bậc nghiêng, cầu thăng bằng</td></tr><tr><td>tay</td><td>bánh xe lớn, thang dốc, vòng treo, mấu bám, vòng tròn bay, bánh xe bước dài</td></tr><tr><td>tường</td><td>vượt trên, chui dưới, tường cuối</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ở Đông Nam Á, <b>Philippines</b> là số một: thắng cả bốn huy chương vàng SEA Games 2023. Năm ấy Mark Julius Rodelas chạy 100 mét hết 25,092 giây, kỷ lục Guinness lúc đó.</p>',
    '<p>Giải vô địch thế giới đầu tiên dưới mái nhà UIPM diễn ra ở Bắc Kinh, tháng 10/2025, có người từ 39 nước và vùng lãnh thổ.</p>',
    '<p>Muốn xem ở Olympic: <b>năm môn phối hợp hiện đại</b> đã bỏ cưỡi ngựa, thay bằng đường vượt chướng ngại. Los Angeles 2028 sẽ là lần đầu.</p>'
  ],
  events: [
    ['Vô địch thế giới (UIPM)', 'mỗi năm; lịch 2027 tôi chưa thấy công bố', 'từng nước đăng cai', 'YouTube của UIPM'],
    ['Olympic Los Angeles 2028, năm môn phối hợp', 'tháng 7/2028', 'Mỹ', 'đài có bản quyền Olympic'],
    ['Các giải phong trào kiểu Spartan', 'nhiều đợt trong năm', 'Thái Lan, Philippines, Nhật Bản, Đài Loan…', 'trang của giải']
  ]
};
})();
