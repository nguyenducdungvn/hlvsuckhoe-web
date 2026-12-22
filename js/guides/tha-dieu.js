/* Nội dung bài "Thả diều cho người mới" – khung ở js/guide.js, minh họa ở stage-tha-dieu.js
   Viết 22/12/2026. Hội thi Bá Dương Nội theo VOV, Kenh14, Việt Nam News; an toàn điện theo Nông nghiệp và Môi trường (27/5/2026); Duy Phường theo People's Daily. Lực kéo và độ cao là phép tính ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tha-dieu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: giám khảo cầm ống nhòm', t: [
    '<p>Làng Bá Dương Nội, ngoại thành Hà Nội, rằm tháng Ba âm lịch. Hơn bảy mươi con diều nằm chờ trên cánh đồng. Mỗi con rộng <b>hơn hai mét</b>, cõng trên lưng ít nhất <b>ba cây sáo</b>. Không con nào có đuôi.</p><p>Diều lên. Lên nữa. Tới lúc làng gọi là <b>“ăn mây”</b>, giám khảo giơ ống nhòm.' + C('saodieu', 'Xem') + '</p>',
    '<p>Ba câu hỏi: con nào bay cao, con nào đứng yên, và con nào <b>hát hay</b>. Môn thể thao nào khác chấm điểm bằng tai người dưới đất, cho một thứ ở trên trời?</p>',
    '<p>Hội này đứt đoạn vì chiến tranh và những năm đói, tới năm 1989 mới nối lại. Đầu năm 2024 thành di sản văn hóa phi vật thể quốc gia. Người giữ hội kể: tiếng sáo diều là hồn của làng. Tôi thì chỉ xin bắt đầu từ việc làm cho nó khỏi cắm đầu xuống ruộng.' + C('thadieu', 'Xem') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: sợi dây rung', t: [
    '<p>Diều lên cao rồi thì hầu như không phải làm gì. Bạn đứng đó, tay cầm sợi dây, và sợi dây <b>rung</b>. Trên kia có gió.</p>',
    '<p>Diều đứng yên là lúc nó đang làm việc nhiều nhất: gió đẩy, dây giữ, hai bên huề nhau.' + C('giovua', 'Xem') + '</p>',
    '<p>Buông dây ra thì diều không tự do hơn. Nó rơi. Các ông bố hay đem câu này ra nói với con. Các con thì nghĩ sang chuyện khác, và như thế cũng đúng.</p>'
  ] },
  blocks: {
    lagi: { title: 'Diều nào cho ai', t: [
      '<ul><li><b>Diều vải, một dây</b>: cho trẻ con, cho hôm nay.</li><li><b>Diều sáo</b>: to, có tiếng, cần vài người.</li><li><b>Diều hai dây</b>: lái được, bay hình số tám.</li></ul>',
      '<p>Mới chơi thì chọn hình <b>tam giác hoặc quả trám, có đuôi</b>. Đuôi kéo phần dưới, diều bớt lắc.</p>',
      '<p>Diều sáo Bá Dương Nội không có đuôi. Nó đứng được nhờ cánh cong đều hai bên và dây buộc đúng chỗ. Bỏ được cái đuôi là bằng tốt nghiệp của người làm diều.</p>'
    ] },
    gio: { title: 'Đọc gió', t: [
      '<p>Lá cây lay liên tục, cờ nhỏ bay: <b>vừa đẹp</b>.' + C('giovua', 'Xem') + ' Khói bay thẳng lên: về nhà ăn chè.' + C('gionhe', 'Xem') + '</p>',
      '<p>Cành to lung lay, đi ngược gió thấy nặng: đừng thả diều to.' + C('giomanh', 'Xem') + ' Gió mạnh gấp đôi thì kéo mạnh <b>gấp bốn</b>.</p>',
      '<p>Đứng xa nhà cửa và cây cối. Sau một hàng cây, gió bị quẩn, diều cứ lên rồi chao. Khoảng trống nên gấp nhiều lần chiều cao của hàng cây ấy. Bãi biển lúc gió thổi từ biển vào là lớp học tốt nhất.</p>'
    ] },
    tha: { title: 'Cách thả', t: [
      '<ol><li>Đứng <b>quay lưng về phía gió</b>.</li><li>Bạn giúp giơ diều, cách chừng hai mươi mét, mũi hướng lên.</li><li>Gió tới, bạn ấy buông, bạn kéo dây một nhịp.' + C('thadieu', 'Xem') + '</li></ol>',
      '<p><b>Không cần chạy.</b> Chạy thì không nhìn được diều, mà lại vấp. Đủ gió thì diều tự lên; không đủ thì chạy tới lúc dừng là nó rơi.</p>',
      '<p>Diều lên: thả dây chậm. Diều chững: kéo vào, thả ra, kéo vào. Diều cắm đầu: <b>nới dây</b>, đừng giật. Phản xạ của ai cũng là giật, và giật làm nó lao nhanh hơn.</p>'
    ] },
    leo: { title: 'Dây lèo', t: [
      '<p>Dây lèo là đoạn dây ngắn buộc vào thân diều. Điểm nối với dây dài quyết định diều <b>ngửa bao nhiêu</b>.' + C('leodung', 'Xem') + '</p>',
      '<p>Buộc <b>quá cao</b>: diều nằm phẳng, lên yếu, dây chùng.' + C('leocao', 'Xem') + ' Buộc <b>quá thấp</b>: diều dựng đứng như tấm bảng, kéo nặng mà chao.' + C('leothap', 'Xem') + '</p>',
      '<p>Chỉnh mỗi lần <b>nửa phân tới một phân</b>. Gió nhẹ thì hạ xuống một chút, gió mạnh thì đưa lên một chút. Đánh dấu bằng bút chỗ bay đẹp, vì lần sau bạn sẽ quên.</p>'
    ] },
    sao: { title: 'Cây sáo trên lưng diều', t: [
      '<p>Sáo là ống tre, hai đầu gắn miệng gỗ có khe. Gió lùa qua khe, sáo kêu. Ống to kêu <b>trầm</b>, ống nhỏ kêu <b>bổng</b>.' + C('saodieu', 'Xem') + '</p>',
      '<p>Luật hội Bá Dương Nội: diều sải ít nhất <b>2,2 mét</b>, ít nhất <b>ba sáo</b>. Trước khi thi, diều được kiểm tra và dán số.</p>',
      '<p>Các cụ trong làng ví dàn sáo sáu ống như tiếng mẹ gọi và tiếng con thưa. Nghệ nhân Nguyễn Văn Bồi, ngoài chín mươi tuổi, bảo rằng chỉnh sáo là khó nhất và không phải ai cũng làm được. Người ta chỉnh bằng tai, không bằng máy.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một diều vải có đuôi, một cuộn dây.</li><li>Đồng trống hoặc bãi biển.</li><li>Ngước lên: <b>không có dây điện</b>.' + C('daydien', 'Xem') + '</li></ul>',
      '<p>Đeo găng tay vải khi thả diều to. Dây chạy qua tay cứa như dao.</p>',
      '<p>Muốn tự làm: hai nan tre buộc chữ thập, dán giấy, đuôi dài gấp bốn, năm lần thân. Cân nan trên một ngón tay, bên nào nặng thì vót bớt. Con diều đầu tiên thường không bay. Con thứ ba thì có, và bạn sẽ nhớ nó hơn mọi con diều mua.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Dây lèo</b>: dây ngắn buộc ở thân diều.</li><li><b>Sải</b>: chiều rộng hai cánh.</li><li><b>Đâm</b>: diều lao đầu xuống.</li></ul>',
      '<ul><li><b>Ăn mây</b>: diều lên cao hết cỡ, đứng yên.' + C('saodieu', 'Xem') + '</li><li><b>Lái</b>: đuôi hoặc phần sau giữ hướng.</li><li><b>Chao</b>: lắc qua lắc lại.</li></ul>',
      '<ul><li><b>Góc tấn</b>: góc giữa mặt diều và gió, do dây lèo quyết định.</li><li><b>Lực nâng</b>: phần gió đẩy diều lên.</li><li><b>Tải trên diện tích</b>: cân nặng chia cho diện tích; càng nhẹ càng bay được trong gió yếu.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi chạy ba vòng sân. Con diều đi theo tôi, dưới đất.', order: ['lagi', 'gio', 'tha', 'batdau', 'leo', 'sao', 'thuatngu'],
      notes: { tha: 'Đứng yên, chờ gió. Khó nhất là chữ chờ.', gio: 'Nhìn ngọn cây, đừng nhìn điện thoại.' } },
    { id: 'phu-huynh', name: 'Bố mẹ', icon: '👨‍👧', intro: 'Mua diều cho con. Con ăn kem, còn mình thì thả tới tối.', order: ['batdau', 'gio', 'lagi', 'tha', 'leo', 'sao', 'thuatngu'],
      notes: { batdau: 'Con nhỏ đừng cho quấn dây quanh cổ tay.', lagi: 'Diều hai trăm nghìn hay năm mươi nghìn, con đều vui như nhau.' } },
    { id: 'nghe-nhan', name: 'Người làm diều', icon: '🎋', intro: 'Tre phải già, lấy ở giữa bụi. Vội lấy tre non thì diều cong như tôi.', order: ['sao', 'leo', 'lagi', 'gio', 'tha', 'batdau', 'thuatngu'],
      notes: { sao: 'Tôi nghe tiếng là biết sáo nhà ai.', leo: 'Một phân dây lèo, nửa ngày chỉnh.' } },
    { id: 'giao-vien', name: 'Thầy giáo', icon: '🧪', intro: 'Bài về lực, tôi dạy ngoài sân. Có em hỏi hôm nào cũng học lực được không.', order: ['leo', 'gio', 'tha', 'sao', 'lagi', 'batdau', 'thuatngu'],
      notes: { gio: 'Gió gấp đôi, kéo gấp bốn. Cho các em đo bằng cân lò xo.', leo: 'Đổi một thứ mỗi lần. Đó là cả môn khoa học.' } },
    { id: 'nguoi-lon', name: 'Người đang mệt', icon: '😮‍💨', intro: 'Nhìn lên trời nửa tiếng. Không ai gọi được mình vì hai tay đang bận.', order: ['gio', 'tha', 'batdau', 'lagi', 'leo', 'sao', 'thuatngu'],
      notes: { tha: 'Diều đứng rồi thì ngồi xuống cỏ. Thế thôi.', batdau: 'Đi một mình cũng được: gác diều vào bụi cỏ rồi kéo dây.' } }
  ],
  close: { title: 'Lời kết: trở lại cánh đồng', verb: 'thả', t: [
    '<p>Bảy mươi con diều trên trời. Dưới đất không ai nói to.' + C('saodieu', '▸ Nghe') + '</p>',
    '<p>Người làng chờ cả năm cho một buổi chiều có gió. Có năm trời không gió, diều đẹp mấy cũng nằm đó. Không ai trách được trời, nên họ ngồi uống trà.</p>',
    '<p>Hôm nào ngoài cửa sổ lá lay đều đều, bạn thử bỏ một việc không gấp lại. <b>Gió thì gấp</b>.' + C('giovua', '▸ Lên') + '</p>'
  ], challenge: [
    '<p>Chiều nay nhìn một ngọn cây trong một phút. Gió đủ thả diều không?</p>',
    '<p>Bấm ba mức gió rồi ba cách buộc lèo. Con diều nào kéo tay bạn mạnh nhất?</p>',
    '<p>Rủ một người, một diều, một bãi trống. Không chạy.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Tuyệt đối không thả gần đường dây điện, trạm điện, sân bay, đường xe chạy.</li><li>Diều mắc dây điện thì <b>bỏ luôn</b>. Không trèo, không lấy sào khều. Gọi điện lực, số in trên hóa đơn tiền điện nhà bạn.</li><li>Không dùng dây kim loại hay dây tráng kim loại.</li><li>Có mây dông thì thu diều ngay.</li><li>Không quấn dây quanh tay. Diều to cần người lớn.</li></ul>',
  next: [
    ['Dù lượn', 'Lần này bạn ngồi trên diều.'],
    ['Đánh quay', 'Đồ chơi gỗ, cũng một sợi dây.'],
    ['Đĩa ném', 'Gió nhẹ quá thì ném đĩa.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Phép tính: diều kéo tay bao nhiêu', '<div class="calc">diều 2,2 × 0,6 m, hình lá → chừng 1 m²<br>lực ≈ ½ × 1,2 × gió² × 1 m²<br>gió 2 m/giây → 0,2 kg · 5 m/giây → 1,5 kg · 9 m/giây → 5 kg</div><p>Hệ số lấy tròn bằng 1. Một con diều 5 kg kéo liên tục đủ lôi một đứa trẻ đi vài bước, nên diều sáo phải có người lớn giữ.</p>']
  ],
  tha: [
    ['Phép tính: diều cao bao nhiêu', '<div class="calc">độ cao ≈ dây đã thả × sin(góc nhìn lên)<br>dây 100 m, góc 30° → 50 m<br>dây 100 m, góc 60° → 87 m</div><p>Đo góc bằng nắm tay: duỗi thẳng tay, mỗi nắm che chừng 10°. Dây võng nên số thật thấp hơn một chút.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Nơi nào có <b>đồng trống và gió</b>. Ở Việt Nam đông nhất từ tháng Ba tới tháng Tám, trên đê, trên ruộng vừa gặt, trên bãi biển.</p>',
    '<p>Hội lớn nhất thế giới là ở <b>Duy Phường</b> (Weifang), Trung Quốc: kỳ thứ 43, tháng 4/2026, có 260 đội từ 57 nước và vùng lãnh thổ.</p>',
    '<p>Đi hội Bá Dương Nội thì đi buổi chiều, đứng <b>xuôi gió</b> cách bãi thả một quãng. Tiếng sáo xuống rõ hơn ở đó.</p>'
  ],
  events: [
    ['Hội thi thả diều Bá Dương Nội', '14–16 tháng 3 âm; rằm năm 2027 nhằm 21/4', 'xã Ô Diên, Hà Nội', 'tới tận nơi, vào tự do'],
    ['Liên hoan diều quốc tế Duy Phường', 'giữa tháng 4 hằng năm; lịch 2027 chưa thấy công bố', 'Sơn Đông, Trung Quốc', 'video của báo Trung Quốc có tiếng Anh'],
    ['Liên hoan diều các tỉnh biển', 'mùa hè, tùy năm', 'nhiều tỉnh ven biển', 'trang du lịch của tỉnh']
  ]
};
})();
