/* Nội dung bài "Bóng rổ cho người mới: phép nhân của cú ba điểm" – khung ở js/guide.js, minh họa ở stage-bong-ro.js
   Viết 22/12/2026. Luật rút gọn theo FIBA. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-ro-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: 132 giây ở Paris', t: [
    '<p>Tối 10/8/2024, chung kết bóng rổ nam Olympic ở Paris. Còn ba phút, đội Mỹ chỉ hơn chủ nhà Pháp <b>ba điểm</b>, và cả nhà thi đấu đang hét tên nước Pháp.</p><p>Rồi Stephen Curry ném từ rất xa. Vào. Ném nữa. Vào. Bốn cú liền trong 132 giây. Mỹ thắng 98 – 87.' + C('curry', 'Ném thử từ chỗ ấy') + '</p>',
    '<p>Curry hôm đó ghi 24 điểm, toàn bộ bằng cú ba điểm: ném 12, vào 8. Hai mươi năm trước, huấn luyện viên nào cũng mắng cầu thủ dám ném như thế khi trận đấu đang căng. Bài này kể vì sao bây giờ người ta lại vẽ cả chiến thuật để có được cú ném đó.' + C('tram', 'Ném 100 cú mỗi chỗ') + '</p>',
    '<p>Bốn cú liền cùng vào, với một người ném vào 40%, có xác suất khoảng 2,6%. Ta nhớ đêm Paris vì nó hiếm. Nhưng quyết định ném thì không hề liều lĩnh: nó là kết quả của một phép nhân mà bóng rổ mất gần bốn mươi năm mới chịu tin.' + C('curry', 'Xem lại phép nhân') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: năm người thở cùng một nhịp', t: [
    '<p>Sân nhỏ, mười người to lớn chạy hết tốc lực, vậy mà hiếm khi đâm vào nhau. Đứng đủ gần bạn sẽ nghe tiếng giày rít, tiếng gọi nhau, và tiếng <b>“xoẹt”</b> khi bóng qua lưới không chạm vành.' + C('dep', 'Một cú ném cao đẹp') + '</p>',
    '<p>Vẻ đẹp của bóng rổ nằm ở chỗ ai cũng làm được mọi việc. Người cao hai mét mốt cũng dẫn bóng, người thấp cũng nhảy tranh bóng bật bảng. Cầu thủ đổi vai cho nhau liên tục mà không ai ra lệnh.' + C('doi', 'Xem hai người đổi vai') + '</p>',
    '<p>Một pha bóng hay thường kết thúc bằng cú ném <b>trông rất dễ</b>. Người xem tiếc vì không có gì ngoạn mục, còn người hiểu thì biết bốn người kia vừa làm việc cật lực để nó dễ như vậy.' + C('kep', 'Ba đường chuyền, một cú ném') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật đủ để xem một trận', t: [
      '<ol><li>Mỗi đội năm người trên sân. Đưa bóng vào rổ đối phương, vành cao <b>3,05 m</b>.</li><li>Trong vạch vòng cung: <b>2 điểm</b>. Ngoài vạch: <b>3 điểm</b>. Ném phạt: <b>1 điểm</b>.</li><li>Đi thì phải <b>đập bóng</b>. Ôm bóng mà bước quá là lỗi chạy bước.</li><li>Có <b>24 giây</b> để ném chạm vành.</li><li>Bốn hiệp, mỗi hiệp 10 phút. Hòa thì đánh thêm 5 phút.</li></ol>' + C('ba', 'Vạch ba điểm ở đâu'),
      '<ul><li><b>Lỗi cá nhân</b>: phạm lỗi 5 lần là ra sân.</li><li><b>Lỗi đồng đội</b>: từ lỗi thứ 5 trong một hiệp, đối phương được ném phạt hai quả.</li><li><b>8 giây</b> để đưa bóng qua nửa sân, qua rồi không được đưa về.</li><li><b>3 giây</b>: người tấn công không được đứng lì trong khu hình thang dưới rổ.</li></ul><p>Ném chạm vành mà giành lại được bóng thì chỉ có thêm 14 giây.' + C('phat', 'Ném phạt') + '</p>',
      '<p>Đồng hồ 24 giây là phát minh cứu cả môn này. Trước khi có nó, đội đang dẫn cứ việc giữ bóng. Ngày 22/11/1950, một trận nhà nghề ở Mỹ kết thúc với tỉ số 19 – 18. Bốn năm sau, đồng hồ ném ra đời, và bóng rổ thành môn của tốc độ.</p>'
    ] },
    nem: { title: 'Một cú ném tử tế', t: [
      '<p>Bóng to gần bằng nửa vành rổ. Ném <b>thấp</b> thì nhìn từ quả bóng, vành rổ dẹt như một khe hẹp.' + C('thap', 'Ném thấp') + ' Ném <b>cao vừa</b> thì vành rổ mở ra.' + C('dep', 'Khoảng 50 độ') + '</p><p>Người mới hầu như ai cũng ném quá thấp.</p>',
      '<ul><li>Chân rộng bằng vai, gối chùng. <b>Lực đến từ chân</b>, tay chỉ dẫn hướng.</li><li>Khuỷu tay nằm dưới bóng, không chĩa ra ngoài.</li><li>Cổ tay gập xuống khi thả, như thò tay vào hũ kẹo để trên cao.</li></ul><p>Có người kèm thì mọi thứ xấu đi.' + C('kem', 'Thêm người kèm') + '</p>',
      '<p>Ném cao hơn nữa thì vành rổ mở rộng thêm, sao người ta không làm? Vì phải ném mạnh hơn, và sai số của tay tăng theo sức.' + C('cao', 'Ném rất cao') + ' Góc tốt nhất là chỗ hai thứ ấy gặp nhau, thường quanh 50 độ, tùy chiều cao và khoảng cách.</p>'
    ] },
    pheptinh: { title: 'Phép nhân làm đổi cả môn', t: [
      '<p>Ném gần dễ vào hơn, nhưng chỉ được 2. Ném xa khó hơn, nhưng được 3.</p><p>Vào 45 trên 100 cú hai điểm: 90 điểm. Vào 37 trên 100 cú ba điểm: <b>111 điểm</b>.' + C('tram', 'Tự kiểm tra') + '</p>',
      '<p>Vì vậy cú ném <b>tầm trung</b> dần biến mất: xa gần bằng ba điểm mà chỉ được hai.' + C('trung', 'Tầm trung') + ' Bóng rổ hiện đại chọn hai chỗ: sát rổ và ngoài vạch.' + C('ro', 'Sát rổ') + '</p>',
      '<p>Nhưng vào những phút cuối, khi phòng ngự bịt cả hai chỗ ấy, người biết ném tầm trung lại quý như vàng. Con số trung bình đúng cho cả mùa giải, chưa chắc đúng cho một pha bóng cụ thể.</p>'
    ] },
    chan: { title: 'Chắn rồi cắt: câu hỏi hay nhất', t: [
      '<p>Xem mười pha bóng thì chừng nửa số bắt đầu như sau: một người cao chạy lên <b>đứng làm tường</b>, người cầm bóng vòng qua bức tường ấy. Hai người phòng ngự phải quyết định trong nháy mắt.</p><p>' + C('lui', 'Họ lùi lại') + C('doi', 'Họ đổi người') + C('kep', 'Họ kẹp hai') + '</p>',
      '<p>Mỗi câu trả lời của phòng ngự mở ra một lỗ hổng khác:</p><ul><li>Lùi về giữ rổ: người cầm bóng trống.' + C('lui', 'Xem') + '</li><li>Đổi người: có chỗ lệch cỡ.' + C('doi', 'Xem') + '</li><li>Kẹp hai: bốn đánh ba ở phía sau.' + C('kep', 'Xem') + '</li></ul>',
      '<p>Đội giỏi không học thuộc bài. Họ học <b>đọc người chắn thứ hai</b>, tức người đang kèm bức tường. Người ấy đứng cao hay thấp là câu trả lời đã có, chỉ còn việc chuyền tới đúng chỗ trước khi phòng ngự xoay xong.</p>'
    ] },
    baba: { title: 'Bóng rổ 3x3: môn Olympic thứ hai', t: [
      '<p>Ba người, <b>một rổ</b>, mười phút. Ai tới <b>21 điểm</b> trước thì thắng luôn. Trong vạch được 1, ngoài vạch được 2. Chỉ có <b>12 giây</b> để ném.</p><p>Đây chính là bóng rổ bạn thấy ở sân trường và công viên.' + C('ba', 'Cú ném ngoài vạch') + '</p>',
      '<p>Ghi điểm xong, đối phương lấy bóng ngay dưới rổ và phải đưa ra ngoài vạch rồi mới tấn công. Không có lúc nào đứng nghỉ, và huấn luyện viên không được ngồi chỉ đạo trên sân. 3x3 vào Olympic từ Tokyo 2020.</p>',
      '<p>Cú ném xa trong 3x3 đáng giá <b>gấp đôi</b> cú gần (2 so với 1), không phải gấp rưỡi. Áp phép nhân ở trên vào: ném xa vào 30% đã bằng ném gần vào 60%. Vì vậy phòng ngự 3x3 bám rất sát ngoài vạch.' + C('tram', 'Nghĩ lại bằng thanh điểm') + '</p>'
    ] },
    batdau: { title: 'Muốn chơi thì bắt đầu thế nào', t: [
      '<p>Một đôi giày có đế bám, một quả bóng, một sân trường mở cổng buổi chiều. Bóng cỡ 7 cho nam, cỡ 6 cho nữ, cỡ 5 cho trẻ em.</p><p>Bốn tuần đầu: đứng cách rổ hai mét, ném cho vào mười quả rồi mới lùi một bước.' + C('ro', 'Đứng gần thôi') + '</p>',
      '<ul><li>Tuần 1: dẫn bóng bằng tay không thuận, mỗi ngày 5 phút.</li><li>Tuần 2: lên rổ, chạy chậm, nhảy bằng một chân.</li><li>Tuần 3: chuyền và di chuyển, hai người.</li><li>Tuần 4: đánh 3x3 nửa sân.</li></ul><p>Đau nhất là <b>cổ chân</b>. Đừng đứng dưới rổ mà không nhìn, vì hay giẫm lên chân người khác khi rơi xuống.</p>',
      '<p>Chấn thương nặng hay gặp là đứt dây chằng chéo trước gối, thường không do va chạm mà do tiếp đất hoặc đổi hướng với đầu gối đổ vào trong. Tập tiếp đất bằng hai chân, gối cùng hướng mũi chân, có bằng chứng tốt là giảm được nguy cơ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lên rổ</b> (layup): chạy tới sát rổ rồi đặt bóng lên.</li><li><b>Bật bảng</b> (rebound): giành bóng sau cú ném hụt.</li><li><b>Kiến tạo</b> (assist): đường chuyền dẫn tới bàn.</li><li><b>Úp rổ</b> (dunk): dùng tay ấn thẳng bóng vào.</li></ul>',
      '<ul><li><b>Chắn</b> (screen): đứng yên làm tường cho đồng đội.</li><li><b>Hình thang</b> (paint): khu sơn màu dưới rổ.</li><li><b>Chạy bước</b> (travelling): ôm bóng đi quá số bước.</li><li><b>Câu giờ ném</b> (shot clock): đồng hồ 24 giây.</li></ul>',
      '<ul><li><b>Drop, switch, blitz</b>: lùi, đổi người, kẹp hai khi gặp pha chắn.</li><li><b>eFG%</b>: tỉ lệ ném có tính cú ba điểm đáng giá gấp rưỡi.</li><li><b>Mismatch</b>: cặp kèm lệch cỡ.</li></ul><p>' + C('doi', 'Mismatch là đây') + '</p>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới xem', icon: '🍿', intro: 'Bóng vào rổ thì vui, nhưng sao lúc được 2 lúc được 3?', order: ['luat', 'pheptinh', 'nem', 'chan', 'baba', 'batdau', 'thuatngu'],
      notes: { luat: 'Nhìn chân người ném. Chân đứng ngoài vạch là 3, giẫm vạch là 2.', chan: 'Thử một trận chỉ nhìn người không cầm bóng. Bạn sẽ thấy một môn khác.' } },
    { id: 'hau-ve', name: 'Người dẫn bóng', icon: '🏀', intro: 'Có bốn đồng đội, 24 giây và một thằng cao hơn mình đang chặn đường.', order: ['chan', 'pheptinh', 'nem', 'luat', 'baba', 'batdau', 'thuatngu'],
      notes: { chan: 'Tôi không nhìn người kèm mình. Tôi nhìn người kèm bức tường.', nem: 'Ném hụt ba cú đầu thì cú thứ tư vẫn phải ném, nếu nó trống.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Mỗi pha bóng là một khoản đầu tư. Tôi muốn lãi trung bình, không cần đẹp.', order: ['pheptinh', 'chan', 'luat', 'nem', 'baba', 'batdau', 'thuatngu'],
      notes: { pheptinh: 'Tôi không mắng cú ném hụt. Tôi mắng cú ném tồi mà vẫn vào.', luat: 'Đội mình đã có bốn lỗi trong hiệp này? Đổi cách phòng ngự ngay.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con bảo chơi bóng rổ để cao. Có thật không?', order: ['batdau', 'luat', 'nem', 'baba', 'chan', 'pheptinh', 'thuatngu'],
      notes: { batdau: 'Chưa có bằng chứng bóng rổ làm trẻ cao hơn. Người cao chọn bóng rổ thì đúng hơn. Nhưng chạy nhảy, ngủ đủ và ăn đủ thì tốt thật.', nem: 'Bóng và rổ phải vừa tuổi. Trẻ ném bóng cỡ 7 sẽ học sai động tác.' } },
    { id: 'thong-ke', name: 'Người mê số liệu', icon: '📊', intro: 'Tôi xem bảng thống kê trước, xem trận đấu sau.', order: ['pheptinh', 'nem', 'chan', 'baba', 'luat', 'batdau', 'thuatngu'],
      notes: { pheptinh: 'Hỏi trước: được bao nhiêu điểm mỗi lần cầm bóng? Tỉ lệ ném vào chỉ là một nửa câu chuyện.', baba: 'Trong 3x3 cú xa đáng gấp đôi. Đổi luật tính điểm là đổi cả cách chơi.' } }
  ],
  close: { title: 'Lời kết: trở lại Paris', verb: 'chơi', t: [
    '<p>Giờ bạn biết vì sao cú ném ấy được 3 điểm, vì sao phải ném cao, và vì sao có người chạy lên đứng làm tường. Xem lại cú ném đêm đó đi.' + C('curry', '▸ 132 giây') + '</p>',
    '<p>Lần tới xem một trận, hãy chọn một người không cầm bóng mà theo dõi trong năm phút. Bạn sẽ thấy cú ném được làm ra từ rất lâu trước khi bóng rời tay.' + C('kep', '▸ Bốn đánh ba') + '</p>',
    '<p>Năm 1891, thầy giáo James Naismith treo hai giỏ đựng đào lên lan can để học trò khỏi buồn chân trong mùa đông. Ông không tính tới cú ném từ bảy mét. Trò chơi hay là trò chơi mà người sau còn tìm ra điều người trước chưa thấy.' + C('tram', '▸ Một trăm cú nữa') + '</p>'
  ], challenge: [
    '<p>Đứng cách rổ hai mét, ném hai mươi quả. Đếm số lần bóng không chạm vành.</p>',
    '<p>Ghi lại vị trí mọi cú ném của một đội trong một hiệp. Bao nhiêu cú là tầm trung?</p>',
    '<p>Bật “Người kèm” rồi ném 100 cú mỗi chỗ, so với lúc không kèm. Chỗ nào mất nhiều điểm nhất? Đó là chỗ nên tạo khoảng trống.</p>'
  ] },
  warn: '<p><b>An toàn trên sân</b></p><ul><li>Lật cổ chân: ngừng chơi, chườm lạnh, băng ép, kê cao. Không đứng được bốn bước thì đi chụp phim.</li><li>Đừng treo người lên vành rổ ở sân công cộng: trụ rổ cũ có thể đổ.</li><li>Đau ngực, choáng, ngất khi chơi: dừng ngay và đi khám tim, kể cả người trẻ.</li></ul>',
  next: [
    ['Ném phạt: vì sao người giỏi vẫn hụt', 'Mười lăm giây một mình với cái vành.'],
    ['Đọc bảng thống kê bóng rổ', 'Từ điểm số tới eFG% trong năm phút.'],
    ['3x3 ở sân trường', 'Tổ chức một giải nhỏ với tám đội.']
  ]
};
window.GUIDE.deep = {
  nem: [
    ['Cơ chế: vành rổ hẹp lại bao nhiêu', '<div class="calc">Vành rổ rộng 45 cm, bóng rộng khoảng 24 cm.<br>Bóng rơi với góc φ thì khe nhìn thấy là 45 × sin φ.<br>φ = 90° (thẳng từ trên): 45 cm · φ = 45°: 32 cm · φ = 32°: 24 cm.</div><p>Dưới khoảng 32 độ, khe hẹp hơn quả bóng: không thể vào sạch, chỉ còn trông vào cú nảy trên vành.</p>'],
    ['Số liệu: kích thước sân', '<table class="mini"><tr><th>Hạng mục</th><th>FIBA</th><th>NBA</th></tr><tr><td>Sân</td><td>28 × 15 m</td><td>28,65 × 15,24 m</td></tr><tr><td>Vạch ba điểm</td><td>6,75 m (góc 6,60)</td><td>7,24 m (góc 6,71)</td></tr><tr><td>Thời gian</td><td>4 × 10 phút</td><td>4 × 12 phút</td></tr><tr><td>Số lỗi ra sân</td><td>5</td><td>6</td></tr></table>']
  ],
  pheptinh: [
    ['Tranh luận: cú ba điểm có làm bóng rổ nhạt đi?', '<p class="debate"><b>Phía chê:</b> đội nào cũng ném như đội nào, trận đấu thành cuộc thi ném xa, ai trúng hôm đó thì thắng. <b>Phía khen:</b> nhờ sợ cú ném xa mà phòng ngự phải giãn ra, dưới rổ mới có chỗ cho người nhỏ con đột phá. Nhiều người đề nghị lùi vạch hoặc bỏ cú ba điểm ở góc. Chưa liên đoàn lớn nào chịu thử.</p>']
  ],
  luat: [
    ['Lịch sử: trận đầu tiên kết thúc 1 – 0', '<p>Tháng 12/1891 ở Springfield, Mỹ, James Naismith chia mười tám học viên làm hai đội chín người. Mỗi lần bóng vào giỏ phải có người trèo lên lấy ra. Cả trận có đúng một bàn. Bộ luật đầu tiên có mười ba điều, và cấm chạy khi cầm bóng, điều vẫn còn tới hôm nay.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Mỹ</b>: từ 1936 tới 2024, đội nam vắng ngôi vô địch Olympic rất ít lần. Cuồng nhiệt nhất có lẽ là <b>Philippines</b> và <b>Litva</b>, nơi đầu ngõ nào cũng có rổ. Ngoài ra là Serbia, Tây Ban Nha, Pháp, Đức, Úc, Trung Quốc.</p><p>Ở <b>Việt Nam</b> có giải nhà nghề VBA. Saigon Heat vô địch mùa 2026, thắng Hanoi Buffaloes 3 – 1 ở loạt chung kết.</p>',
    '<p>Vì sao Philippines mê bóng rổ dù người không cao? Người Mỹ đưa môn này vào trường học từ đầu thế kỷ 20, sân thì nhỏ, bóng thì rẻ, một cái rổ đóng lên cột điện là chơi được. Ở Việt Nam, bóng rổ lớn nhanh qua trường học và sinh viên. Đội 3x3 nữ với hai chị em Trương Thảo My, Trương Thảo Vy từng giành huy chương vàng SEA Games 32.</p>',
    '<p>3x3 là cửa hẹp nhưng sáng cho các nước nhỏ: chỉ cần bốn người giỏi thay vì mười hai. Latvia vô địch Olympic Tokyo, Hà Lan vô địch ở Paris. Cả hai nước đều không thuộc nhóm mạnh nhất ở bóng rổ năm người.</p>'
  ],
  events: [
    ['Cúp thế giới FIBA (nam)', '27/8–12/9/2027', 'Doha, Qatar · 32 đội', 'kênh YouTube của FIBA (tóm tắt); đài có bản quyền tại Việt Nam'],
    ['NBA', 'tháng 10 tới tháng 6 hằng năm', 'Mỹ và Canada', 'kênh YouTube của NBA (tóm tắt mỗi trận); đài có bản quyền'],
    ['VBA', 'mùa 2026 từ tháng 5 tới tháng 9; lịch 2027 chờ công bố', 'Hà Nội, TP.HCM và các thành phố khác', 'kênh chính thức của VBA; mua vé xem tại sân'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · bóng rổ và 3x3', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
