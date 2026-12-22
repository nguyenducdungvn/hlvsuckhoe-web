/* Nội dung bài "Đi bộ đường rừng (trekking) cho người mới" – khung ở js/guide.js, minh họa ở stage-di-bo-duong-rung.js
   Viết 22/12/2026. Tam Đảo 4/2026 theo Dân trí, Znews; Tà Năng – Phan Dũng theo Tuổi Trẻ 2018; lưu ý mùa mưa theo Báo Văn Hóa; giờ đi theo quy tắc Naismith. Tuyến 6 km là ví dụ. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'di-bo-duong-rung-cho-nguoi-moi',
  tiers: ['Làm quen', 'Đi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba mươi sáu giờ', t: [
    '<p>Tam Đảo, Chủ nhật 19/4/2026. Nhóm mười người lên đỉnh phía Bắc. Chừng 6 giờ chiều, trong rừng trúc, một sinh viên lạc khỏi nhóm. Rồi điện thoại hết pin.' + C('tamdao', 'Xem') + '</p>',
    '<p>Bạn ấy đi men theo suối để tìm đường ra, gặp thác cao, đá trơn. Rồi làm điều đúng nhất: <b>ngồi lại trên một tảng đá lớn, chờ</b>. Hơn một trăm người đi tìm. Sáng 21/4 họ gặp bạn ấy ở đó, tỉnh táo, tự đi được.</p>',
    '<p>Tôi kể chuyện này không phải để dọa. Đi rừng là một trong những việc đẹp nhất mà hai cái chân làm được. Tôi kể vì gần như mọi thứ trong bài này đều nhằm một việc: để tối hôm đó, bạn ngồi ăn cơm ở nhà và kể.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tới bằng chân', t: [
    '<p>Có những chỗ xe không tới được. Đó không phải thiếu sót của con đường. Đó là <b>món quà</b>.</p>',
    '<p>Sau hai tiếng, điện thoại mất sóng. Mười phút đầu bồn chồn. Rồi bạn nghe thấy lá.</p>',
    '<p>Người đi cùng rừng một ngày thì thân nhau bằng cả năm uống cà phê. Vì ở quán, không ai phải chìa tay kéo ai lên dốc.</p>'
  ] },
  blocks: {
    chuyendau: { title: 'Chuyến đầu tiên', t: [
      '<ul><li><b>Trong ngày</b>, dưới 10 cây số, leo dưới 500 mét.</li><li>Đường được phép đi, có người dẫn.</li><li>Từ ba người trở lên.</li></ul>',
      '<p>Hỏi trước <b>ban quản lý</b> vườn quốc gia hoặc xã: tuyến có mở không, có phải đăng ký không. Nhiều nơi đang cấm đi tự phát, nhất là sau các vụ lạc.</p>',
      '<p>Người dẫn đường địa phương biết con dốc nào sạt tuần trước, bản đồ trên mạng thì không. Nhóm đông: một người dẫn đầu, một ở giữa, một <b>đi cuối</b>. Người đi cuối là việc quan trọng nhất và ít được chụp ảnh nhất.</p>'
    ] },
    gio: { title: 'Tính giờ, đừng tính cây số', t: [
      '<p>Mỗi <b>5 km</b> là một giờ. Mỗi <b>600 mét leo lên</b>, cộng thêm một giờ. Rừng Việt Nam thì nhân 1,5.' + C('bayh', 'Xem đi từ 7 giờ') + '</p>',
      '<p>Cùng con đường ấy, đi lúc 10 giờ thì về trong bóng tối.' + C('muoih', 'Xem') + '</p>',
      '<p>Vì vậy mỗi chuyến có một <b>giờ quay đầu</b>, định trước ở nhà, lúc còn tỉnh táo.' + C('quaydau', 'Xem') + ' Tới giờ là quay, kể cả khi đỉnh chỉ còn hai trăm mét. Trên núi, ai cũng thấy đỉnh chỉ còn hai trăm mét.</p>'
    ] },
    balo: { title: 'Ba lô', t: [
      '<ul><li>Nước <b>2 tới 3 lít</b>.</li><li>Áo mưa, áo ấm mỏng, đèn đội đầu.</li><li>Đồ ăn, thuốc, <b>còi</b>, sạc dự phòng.</li></ul>',
      '<p>Nặng thì sát lưng, nhẹ thì ra ngoài, cần gấp thì trên cùng.' + C('xepbalo', 'Xem xếp') + '</p>',
      '<p>Mang đèn cả khi đi trong ngày. Nhất là khi đi trong ngày. Giày đã đi quen, cổ cao tùy bạn, đế phải bám. Tất dự phòng nặng bằng quả trứng và đáng giá bằng cả đôi giày.</p>'
    ] },
    lac: { title: 'Lạc thì làm gì', t: [
      '<p>Lối sai thường trông rất đường hoàng.' + C('nhanhre', 'Xem') + ' Thấy lạ: <b>dừng</b>, quay lại nhánh rẽ gần nhất. Không cắt rừng.</p>',
      '<p>Không biết quay về đâu nữa: <b>ngồi yên</b>.' + C('ngoiyen', 'Xem') + ' Đi tiếp thì vòng tìm kiếm rộng ra rất nhanh.' + C('ditiep', 'Xem') + '</p>',
      '<p>Thổi còi từng hồi ba tiếng. Mặc hết áo khô vào trước khi thấy lạnh. Lót lá dưới người, vì đất lấy nhiệt nhanh hơn gió. Không đi đêm. Để đồ sáng màu ở chỗ trống. Tắt bớt ứng dụng, mỗi giờ mở máy thử sóng một lần. Ở vùng đồi cỏ như Tà Năng, nơi nhiều lối mòn đan nhau, người ta khuyên lên đồi trống gần nhất để định lại hướng, khi trời còn sáng.</p>'
    ] },
    troi: { title: 'Mưa, suối, sương', t: [
      '<p>Suối dâng nhanh hơn bạn nghĩ, kể cả khi chỗ bạn đứng <b>không mưa</b>.' + C('suoidang', 'Xem') + '</p>',
      '<p>Nước đục, có cành lá trôi, tiếng to lên: rời lòng suối ngay. Nước chảy xiết quá gối thì không qua. Không cắm trại sát suối. Cũng đừng men theo suối để tìm đường xuống: suối miền núi hay kết thúc bằng một cái thác.</p>',
      '<p>Mùa mưa, đá rêu trơn và đường mòn có thể mất hẳn sau một đêm. Có cảnh báo mưa lớn, lũ quét thì hoãn. Tiền cọc mất rồi có lại. Đi rừng được lâu thường là những người hay hoãn.</p>'
    ] },
    batdau: { title: 'Tập trước một tháng', t: [
      '<p>Mỗi tuần: hai buổi đi bộ nhanh 45 phút, một buổi <b>leo cầu thang</b> 20 phút. Cuối tuần đi dài.</p>',
      '<p>Tuần cuối, mang chiếc ba lô thật, đôi giày thật, đi hai tiếng. Chỗ nào sẽ phồng thì nó phồng ở nhà.</p>',
      '<p>Tập <b>đi xuống</b>: đùi trước đau sau chuyến đi là vì đoạn xuống, không vì đoạn lên. Bước ngắn, gối chùng, gậy chống dài hơn khi xuống. Trước ngày đi, gửi cho người nhà: tuyến nào, đi với ai, mấy giờ phải có tin, sau giờ ấy thì gọi ai.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Trekking</b>: đi bộ dài, đường tự nhiên, thường qua đêm.</li><li><b>Hiking</b>: đi bộ trong ngày trên đường mòn.</li><li><b>Porter</b>: người gùi đồ, thường kiêm dẫn đường.</li></ul>',
      '<ul><li><b>Độ leo</b>: tổng số mét đi lên cả chuyến.</li><li><b>Giờ quay đầu</b>: giờ phải quay lại.' + C('quaydau', 'Xem') + '</li><li><b>GPX</b>: tệp đường đi mở trên điện thoại.</li></ul>',
      '<ul><li><b>Quy tắc Naismith</b>: cách tính giờ của một người Scotland, năm 1892.</li><li><b>Hạ thân nhiệt</b>: lạnh tới mức lú lẫn, có thể xảy ra ở 15 độ khi ướt và có gió.</li><li><b>Không để lại dấu vết</b>: mang rác về, kể cả vỏ cam.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi mang ba lô 14 ký cho chuyến một ngày. Trong đó có một quả dưa hấu.', order: ['chuyendau', 'balo', 'gio', 'batdau', 'lac', 'troi', 'thuatngu'],
      notes: { balo: 'Quả dưa rất ngon. Tôi không bao giờ làm thế nữa.', batdau: 'Cầu thang chung cư, hai mươi phút. Hàng xóm tưởng tôi mất chìa khóa.' } },
    { id: 'truong-nhom', name: 'Trưởng nhóm', icon: '🧭', intro: 'Việc của tôi là đếm. Tám người đi, tám người về.', order: ['gio', 'lac', 'chuyendau', 'troi', 'balo', 'batdau', 'thuatngu'],
      notes: { gio: 'Nói giờ quay đầu ở bãi xe, trước mặt mọi người. Trên đỉnh thì không ai nghe.', lac: 'Mỗi nhánh rẽ, dừng đợi người cuối. Mỗi nhánh rẽ.' } },
    { id: 'nguoi-nha', name: 'Người ở nhà', icon: '🏠', intro: 'Tôi không đi. Nhưng tôi là người giữ tờ giấy ghi giờ về.', order: ['lac', 'gio', 'troi', 'chuyendau', 'balo', 'batdau', 'thuatngu'],
      notes: { gio: 'Trễ hai tiếng thì gọi ban quản lý, số ghi sẵn. Đừng đợi tới sáng.', lac: 'Nói đúng tuyến, đúng màu áo, đúng giờ cuối cùng nghe điện.' } },
    { id: 'chay-bo', name: 'Dân chạy bộ', icon: '🏃', intro: 'Tôi chạy được 21 cây. Cái dốc 2 cây này không quan tâm.', order: ['gio', 'batdau', 'balo', 'troi', 'lac', 'chuyendau', 'thuatngu'],
      notes: { gio: 'Đồng hồ báo 22 phút một cây số. Tôi tưởng nó hỏng.', batdau: 'Tim phổi thì đủ. Đùi trước thì chưa từng nghe nói tới xuống dốc.' } },
    { id: 'gia-dinh', name: 'Nhà có trẻ', icon: '👨‍👩‍👧', intro: 'Con tôi đi được bốn cây số, nếu mỗi cây số có một con bọ.', order: ['chuyendau', 'gio', 'balo', 'troi', 'lac', 'batdau', 'thuatngu'],
      notes: { gio: 'Lấy giờ người lớn nhân đôi. Trừ hao cả lúc xem kiến.', lac: 'Đeo còi vào cổ con, dạy: lạc thì ôm một cái cây và thổi.' } }
  ],
  close: { title: 'Lời kết: trở lại Tam Đảo', verb: 'về', t: [
    '<p>Sáng 21/4, hơn 7 giờ một chút, tổ tìm kiếm số 9 nhìn thấy một người ngồi trên tảng đá bên suối.' + C('tamdao', '▸ Xem lại') + '</p>',
    '<p>Tôi hay nghĩ tới hơn một trăm người kia. Không ai trong họ quen bạn ấy. Họ đi vào rừng ban đêm vì một người lạ chưa về.</p>',
    '<p>Đi rừng, nói cho cùng, là đi để rồi về. Đỉnh núi chỉ là chỗ mình quay đầu.' + C('quaydau', '▸ Quay đầu') + '</p>'
  ], challenge: [
    '<p>Tìm một con đường 6 cây số gần chỗ bạn. Tính giờ đi theo quy tắc trong bài, trước khi hỏi điện thoại.</p>',
    '<p>Lấy chiếc ba lô hay dùng ra xếp thử. Đứng một phút. Vai hay hông đang gánh?</p>',
    '<p>Mua một cái còi. Buộc vào dây ba lô, không cất trong túi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không đi một mình, không đi tuyến bị cấm hay chưa được phép.</li><li>Báo cho người nhà tuyến đường và giờ phải có tin.</li><li>Cấp cứu, cứu nạn: <b>112</b>; công an <b>113</b>; cứu hỏa, cứu nạn <b>114</b>; y tế <b>115</b>.</li><li>Bệnh tim, khớp gối, đang mang thai: hỏi bác sĩ trước.</li><li>Không uống nước suối chưa đun hay lọc, không ăn nấm, quả lạ.</li><li>Không đốt lửa trong rừng mùa khô.</li></ul>',
  next: [
    ['Đi bộ hằng ngày', 'Nơi mọi chuyến đi rừng bắt đầu.'],
    ['Chạy địa hình', 'Cũng con đường ấy, nhanh hơn.'],
    ['Chạy định hướng', 'Học đọc bản đồ như một trò chơi.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Phép tính: tuyến 6 km, leo 900 mét', '<div class="calc">lên: 6 ÷ 5 + 900 ÷ 600 = 1,2 + 1,5 = 2,7 giờ<br>nhân 1,5 cho đường rừng = chừng 4 giờ<br>nghỉ 0,5 giờ · xuống chừng 2,7 giờ<br>cả chuyến: chừng 7 giờ 15 phút</div><p>Đi lúc 7 giờ thì về 14:15. Đi lúc 10 giờ thì về 17:15, và trong rừng tối trước ngoài trời.</p>']
  ],
  lac: [
    ['Phép tính: vì sao nên ngồi yên', '<div class="calc">đi 1 km mỗi giờ, không ai biết hướng nào<br>sau 1 giờ: π × 1² ≈ 3 km²<br>sau 3 giờ: π × 3² ≈ 28 km²<br>ngồi yên trong vòng 400 m: 0,5 km²</div><p>Gấp ba thời gian thì chỗ phải tìm rộng gấp chín.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khắp nơi có núi: <b>Nepal, Thụy Sĩ, New Zealand, Nhật Bản</b>. Ở Việt Nam: Fansipan, Lảo Thẩn, Tà Xùa, Bidoup, Cúc Phương, Tà Năng – Phan Dũng. Tuyến nào cũng phải hỏi xem đang mở hay đóng.</p>',
    '<p>Môn này không có giải vô địch, và đó là một ưu điểm. Thứ gần nhất để xem là chạy địa hình và chạy định hướng.</p>',
    '<p>Mùa đẹp ở miền Bắc: tháng 10 tới tháng 4. Tây Nguyên: tháng 12 tới tháng 4. Xem phim về các tuyến dài cũng vui, nhưng để ý: máy quay luôn có <b>người gùi máy</b>.</p>'
  ],
  events: [
    ['Mùa khô Tây Nguyên', 'tháng 12 tới tháng 4', 'Lâm Đồng và lân cận', 'đi thật, có người dẫn, sau khi hỏi ban quản lý'],
    ['Mùa săn mây Tây Bắc', 'tháng 10 tới tháng 4', 'Lào Cai, Sơn La, Lai Châu', 'đi thật, có người dẫn'],
    ['Giải chạy địa hình trong nước', 'quanh năm', 'Sa Pa, Đà Lạt, Mộc Châu và nơi khác', 'có cự ly ngắn cho người đi bộ, trang của từng giải']
  ]
};
})();
