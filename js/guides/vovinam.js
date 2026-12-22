/* Nội dung bài "Vovinam cho người mới" – khung ở js/guide.js, minh họa ở stage-vovinam.js
   Viết 22/12/2026. Lịch sử theo tài liệu Đại học Duy Tân và Wikipedia; luật theo tài liệu luật đối kháng của Đại học Duy Tân; giải 2025 theo báo Văn Hóa. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vovinam-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: Nhà hát Lớn, 1939', t: [
    '<p>Hà Nội, năm 1939. Trên sân khấu Nhà hát Lớn không có đào kép. Có một nhóm thanh niên và người thầy hai mươi bảy tuổi tên là <b>Nguyễn Lộc</b>. Họ cúi chào, rồi quật nhau xuống sàn gỗ.' + C('chao', 'Cái chào') + '</p><p>Người ta vỗ tay cho một thứ chưa có trong từ điển: võ của người Việt, có tên riêng.</p>',
    '<p>Ông bắt đầu dạy thử cho vài người bạn từ mùa thu năm trước. Mùa xuân 1940, lớp công khai đầu tiên mở ở Trường Sư phạm Hà Nội. Đất nước lúc ấy đang bị đô hộ. Dạy thanh niên đứng thẳng cũng là một cách nói.</p>',
    '<p>Hơn tám mươi năm sau, tháng 11/2025, giải vô địch thế giới ở Bali có hơn sáu trăm võ sĩ từ hai mươi sáu nước và vùng lãnh thổ. Người Algeria, người Campuchia hô khẩu lệnh <b>bằng tiếng Việt</b>. Tôi nghĩ người thầy trẻ năm nào sẽ thích nghe lắm.' + C('co', 'Đòn làm nên tên tuổi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đôi chân biết bay', t: [
    '<p>Một người chạy tới, bật lên, hai chân <b>kẹp vào cổ</b> đối thủ, xoay người, và cả hai cùng xuống thảm. Xem lần đầu ai cũng hỏi: làm thật à?' + C('co', 'Xem chậm') + '</p>',
    '<p>Thật. Nhưng cái đẹp nằm ở người ngã. Họ biết trước một phần mười giây, nương theo, đập tay xuống thảm rồi bật dậy. Có người bay được là vì có người biết ngã.</p>',
    '<p>Các võ sư kể đòn này lấy ý từ chiến trận xưa, bộ binh đánh kỵ binh. Khó kiểm chứng. Điều chắc chắn là ngày nay không môn nào khác dạy nó bài bản như vậy, đánh số từ một tới hai mươi mốt.' + C('thap', 'Bản tầm thấp') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật đối kháng rút gọn', t: [
      '<ul><li>Ba hiệp, mỗi hiệp 2 – 3 phút tùy giải.</li><li>Mang găng, mũ, giáp.</li><li>Đấm, đá trúng: 1 điểm. Đá trúng đầu, quật ngã: 2 điểm.</li><li>Cấm chỏ, gối, đánh gáy, họng, hạ bộ, khớp gối.</li></ul><p>' + C('quetngang', 'Quét ngã') + '</p>',
      '<p>Có một điều luật rất lạ: cả trận mà <b>không dùng đòn chân tấn công lần nào thì bị trừ điểm</b>. Môn phái muốn giữ thứ làm nên mình, nên viết hẳn vào luật.' + C('thap', 'Đòn ấy đây') + '</p>',
      '<p>Kẹp trúng cổ bằng các đòn từ số 11 trở lên, còn siết khi đối thủ chạm thảm, thì thắng tuyệt đối. Bản luật chúng tôi đọc không ghi năm, và mỗi giải có điều lệ riêng, nên xem điều lệ trước khi thi.' + C('co', 'Kẹp cổ') + '</p>'
    ] },
    donchan: { title: 'Đòn chân tấn công: hai lực ngược chiều', t: [
      '<p>Vì sao một người nằm lại hạ được một người đứng? Vì một chân <b>đẩy</b> phía trước cổ chân, chân kia <b>kéo</b> phía sau gối. Ống chân thành đòn bẩy.' + C('motphia', 'Chỉ một lực') + C('haiphia', 'Đủ hai lực') + '</p>',
      '<p>Có 21 đòn, xếp theo độ cao: từ cổ chân, gối, hông, tới cổ. Số càng lớn càng cao, càng khó, càng nguy hiểm. Từ 1 tới 10 được 2 điểm khi quật ngã.' + C('thap', 'Tầm thấp') + C('co', 'Tầm cao') + '</p>',
      '<p>Lực vặn bằng lực nhân với khoảng cách giữa hai chỗ đặt lực. Đặt hai chân sát nhau thì đẩy bao nhiêu cũng yếu; đặt cách nhau một ống chân thì nhẹ mà đổ. Người mới thường hỏng vì hai chân dính vào nhau.' + C('haiphia', 'Xem mũi tên') + '</p>'
    ] },
    cuongnhu: { title: 'Cứng gặp mềm', t: [
      '<p>Nguyên lý của môn phái là <b>cương nhu phối triển</b>: cứng và mềm dựa vào nhau mà lớn. Người ta đá mạnh, mình không đỡ mạnh. Mình ôm lấy cú đá.' + C('bat', 'Bắt chân') + '</p>',
      '<p>Vì vậy bài học đầu tiên không phải tấn công mà là <b>phản đòn</b>: gặp đấm thẳng làm gì, gặp đá thấp làm gì. Mỗi đòn có một câu trả lời, tập theo cặp, đổi vai liên tục.</p>',
      '<p>Vovinam nhận rất nhiều từ vật dân tộc: thế đứng thấp, ôm, bốc, quăng. Rồi thêm đấm đá. Thêm về sau nữa là khóa gỡ, kiếm, côn, mã tấu, và cả quạt.</p>'
    ] },
    dai: { title: 'Đai: từ biển vào tới xương', t: [
      '<p>Người mới đeo đai <b>lam</b>, cùng màu võ phục.' + C('dai0', 'Lam') + ' Rồi <b>vàng</b>' + C('dai1', 'Vàng') + ', <b>đỏ</b>' + C('dai2', 'Đỏ') + ', và <b>trắng</b>' + C('dai3', 'Trắng') + '.</p><p>Đai trắng chỉ dành cho người đứng đầu môn phái.</p>',
      '<p>Các võ sư giải thích: vàng là võ ngấm vào da, đỏ là vào máu, trắng là vào tới xương. Mỗi màu có ba cấp hoặc hơn. Từ lam tới vàng thường mất vài năm.</p>',
      '<p>Có nơi thêm đai đen giữa lam và vàng, để người ngoài dễ so với judo, karate. Một chi tiết nhỏ mà nói nhiều: môn võ muốn đi ra thế giới thì phải học cách tự giới thiệu.' + C('dai1', 'Ngang đai đen') + '</p>'
    ] },
    quyen: { title: 'Quyền và biểu diễn', t: [
      '<p>Ngoài đối kháng, vovinam thi rất nhiều <b>bài quyền</b>: đơn, đôi, đồng đội, có binh khí. Giải thế giới 2025 có 45 nội dung thì 26 là quyền.</p>',
      '<p>Các bài <b>song luyện</b>, đa luyện là chỗ khán giả thích nhất: hai người, bốn người đánh nhau theo kịch bản, với tốc độ thật.' + C('co', 'Một khoảnh khắc') + '</p>',
      '<p>Tên bài đọc lên nghe như thơ cổ: Tinh hoa lưỡng nghi kiếm pháp, Lão mai quyền, Long hổ quyền. Nhiều bài mới soạn trong thế kỷ hai mươi. Mới không có nghĩa là không quý.</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Tìm câu lạc bộ ở nhà thiếu nhi, trường học, công viên: ở ta rất dễ gặp, học phí thường nhẹ. Võ phục màu xanh lam, tập chân trần.</p><p>Ba tháng đầu: chào' + C('chao', 'Nghiêm lễ') + ', đứng tấn, đấm đá cơ bản, và <b>học ngã</b>.</p>',
      '<ul><li>Hỏi thầy: bao lâu mới được tập đòn chân bay? Câu trả lời tốt là “lâu lắm”.</li><li>Chỗ tập phải có thảm dày khi học quật ngã.</li><li>Người đứng tuổi học được, bỏ phần bay nhảy, giữ phần quyền và phản đòn.</li></ul>',
      '<p>Đòn kẹp chân dồn lực vào khớp gối của người bị kẹp. Người ấy phải thả lỏng, ngã theo, không gồng. Vì vậy chỉ tập với bạn tập quen, có thầy đứng cạnh, và tăng tốc độ sau cùng.' + C('motphia', 'Tập từng lực một') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Vovinam</b>: từ “Võ Việt Nam”.</li><li><b>Việt Võ Đạo</b>: phần đạo, thêm vào sau.</li><li><b>Môn sinh</b>: người học. <b>Chưởng môn</b>: người đứng đầu.</li><li><b>Nghiêm lễ</b>: lệnh chào.' + C('chao', 'Xem') + '</li></ul>',
      '<ul><li><b>Đòn chân tấn công</b>: nhóm 21 đòn dùng chân quật ngã.' + C('thap', 'Xem') + '</li><li><b>Chiến lược</b>: chuỗi đòn soạn sẵn để áp sát.</li><li><b>Song luyện</b>: bài đánh đôi.</li></ul>',
      '<ul><li><b>Cương nhu phối triển</b>: cứng mềm dựa nhau.</li><li><b>Chém quét</b>: tay chém cổ, chân quét gót, hai lực ngược chiều như kẹp chân.' + C('quetngang', 'Nửa dưới của nó') + '</li><li><b>Hồng đai, hoàng đai, lam đai</b>: đỏ, vàng, xanh.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧‍👦', intro: 'Ngày xưa tôi tập ở sân trường. Giờ đến lượt hai đứa nhỏ.', order: ['batdau', 'cuongnhu', 'dai', 'donchan', 'luat', 'quyen', 'thuatngu'],
      notes: { batdau: 'Xem thầy dạy ngã có kỹ không. Bay thì đứa nào cũng thích, ngã mới là bài khó.', dai: 'Ở nhà tôi treo cái đai lam cũ cạnh cái mới của con.' } },
    { id: 'mon-sinh', name: 'Môn sinh', icon: '💙', intro: 'Tập ba năm thì tôi mới hiểu vì sao thầy bắt tập ngã suốt mùa hè đầu.', order: ['donchan', 'cuongnhu', 'quyen', 'luat', 'dai', 'batdau', 'thuatngu'],
      notes: { donchan: 'Đừng nghĩ tới bay. Nghĩ tới hai cái mũi tên.', quyen: 'Bạn tập song luyện là người tôi tin hơn cả tin mình.' } },
    { id: 'viet-kieu', name: 'Người xa quê', icon: '✈️', intro: 'Ở Paris, tôi nghe một cậu tóc vàng hô “nghiêm, lễ”. Tự nhiên cay mắt.', order: ['dai', 'quyen', 'cuongnhu', 'donchan', 'batdau', 'luat', 'thuatngu'],
      notes: { quyen: 'Con tôi học đếm một tới mười bằng tiếng Việt ở lớp võ.', dai: 'Thầy người Pháp giải thích màu đai hay hơn tôi.' } },
    { id: 'vat-ly', name: 'Giáo viên vật lý', icon: '📐', intro: 'Hai lực song song ngược chiều. Tôi dạy bài này mười năm mà không nghĩ ra ví dụ hay thế.', order: ['donchan', 'cuongnhu', 'luat', 'quyen', 'batdau', 'dai', 'thuatngu'],
      notes: { donchan: 'Cho học sinh hất ngã cái bút bằng hai ngón tay. Hiểu ngay ngẫu lực.', cuongnhu: 'Bắt chân đá rồi quét chân trụ là lấy mất điểm tựa. Vẫn bài học ấy.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📱', intro: 'Tôi thấy clip kẹp cổ trên mạng, tưởng đóng phim.', order: ['luat', 'donchan', 'quyen', 'cuongnhu', 'dai', 'batdau', 'thuatngu'],
      notes: { luat: 'Đối kháng thật ít bay hơn clip. Đấm đá là chính, bay là lúc bất ngờ.', quyen: 'Muốn xem bay thì xem đa luyện.' } }
  ],
  close: { title: 'Lời kết: trở lại Nhà hát Lớn', verb: 'xem', t: [
    '<p>Nguyễn Lộc mất năm 1960, mới bốn mươi tám tuổi. Học trò là Lê Sáng gánh tiếp hơn nửa thế kỷ. Nhà hát Lớn vẫn đứng đó. Lần tới đi ngang, bạn sẽ nhớ có hôm người ta đã cúi chào nhau trên sân khấu ấy, tay đặt lên tim.' + C('chao', '▸ Cúi chào') + '</p>',
    '<p>Giờ bạn nhìn được hai mũi tên trong một đòn kẹp chân, thứ mà clip trên mạng không kể. Xem lại, bấm Chậm.' + C('thap', '▸ Kẹp chân') + '</p>',
    '<p>Một môn võ sống được nhờ hai thứ: có cái riêng, và chịu mở cửa. Vovinam giữ hai mươi mốt đòn chân, và nhận cả đai đen vì khách. Tôi thấy ở đó một cách làm người Việt giữa thế giới.' + C('co', '▸ Đòn số cao') + '</p>'
  ], challenge: [
    '<p>Dựng một cây bút trên bàn. Hất ngã nó bằng hai ngón tay: ngón dưới đẩy, ngón trên kéo. Rồi thử chỉ một ngón.</p>',
    '<p>Đặt tay phải lên ngực trái, cúi chào một người trong nhà trước bữa cơm. Xem họ làm gì.</p>',
    '<p>Tìm một trận đối kháng vovinam, đếm xem mỗi võ sĩ dùng đòn chân tấn công mấy lần, thành công mấy lần.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li><b>Đừng tự thử kẹp chân, kẹp cổ</b> theo clip hay theo hình ở đây. Đòn này có thể làm đứt dây chằng gối hoặc chấn thương cổ. Chỉ tập với thầy, trên thảm.</li><li>Học ngã trước, học quật sau. Ngã phải thu cằm, không chống tay thẳng.</li><li>Đập đầu mà choáng, buồn nôn: nghỉ, đi khám trong ngày.</li></ul>',
  next: [
    ['Học ngã: bài học hữu ích nhất của mọi môn võ', 'Tuổi sáu mươi càng cần.'],
    ['Vật dân tộc', 'Sới vật đầu xuân và luật “lấm lưng trắng bụng”.'],
    ['Karate, taekwondo, vovinam: chọn môn nào', 'Hỏi con ba câu trước khi đăng ký.']
  ]
};
window.GUIDE.deep = {
  donchan: [
    ['Cơ chế: vì sao phải lệch độ cao?', '<div class="calc">Lực đẩy 200 N ở cổ chân, lực kéo 200 N ở sau gối, cách nhau 0,4 m.<br>Mô-men xoay = 200 × 0,4 = 80 N·m.<br>Nếu hai chân chỉ cách nhau 0,1 m: còn 20 N·m.</div><p>Con số lực là ví dụ. Ý chính: khoảng cách giữa hai chân quan trọng ngang sức mạnh.</p>']
  ],
  quyen: [
    ['Số liệu: giải thế giới 2025', '<table class="mini"><tr><th>Đoàn</th><th>Vàng</th><th>Bạc</th></tr><tr><td>Việt Nam</td><td>24</td><td>1</td></tr><tr><td>Algeria</td><td>9</td><td>10</td></tr><tr><td>Campuchia</td><td>7</td><td>11</td></tr></table><p>Báo Văn Hóa, 11/2025. Algeria mạnh từ lâu, và là chủ nhà dự kiến của giải 2027.</p>']
  ],
  luat: [
    ['Để ý: có hai giải “thế giới”', '<p>Vovinam ở nước ngoài có hơn một tổ chức. Tháng 7/2026, liên đoàn châu Âu tổ chức một giải thế giới ở Paris, bốn năm một lần, khoảng mười lăm nước. Giải ở Bali 2025 là của liên đoàn khác, hai năm một lần. Đọc tin thì nhìn tên tổ chức để khỏi lẫn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê nhà là <b>Việt Nam</b>. Ngoài nước mạnh có Algeria, Campuchia, Pháp, Ý, Nga, Iran, Ấn Độ.</p><p>Muốn xem gần thì tới hội thao học sinh, sinh viên: vovinam gần như luôn có mặt.</p>',
    '<p>Môn này từng có trong vài kỳ SEA Games, thường khi nước chủ nhà ủng hộ. Kỳ 2027 ở Malaysia, danh sách báo Việt Nam đăng cuối năm 2026 không nhắc tới vovinam, nên đừng vội đặt vé.</p>',
    '<p>Người Việt mang võ đi theo nhiều đợt: du học, tị nạn, làm ăn. Lớp võ đầu tiên ở nhiều thành phố châu Âu bắt đầu trong phòng thể dục của trường, dạy bằng hai thứ tiếng. Bây giờ thầy đứng lớp ở đó phần đông là người bản xứ.</p>'
  ],
  events: [
    ['Vô địch thế giới lần thứ 9', 'năm 2027, dự kiến', 'Algeria', 'trang của Liên đoàn Vovinam Việt Nam và thế giới'],
    ['Vô địch châu Á, Cúp thế giới', 'xen kẽ các năm', 'đổi nước chủ nhà', 'báo thể thao Việt Nam'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do'],
    ['Hội khỏe Phù Đổng, giải sinh viên', 'theo năm học', 'các tỉnh, thành', 'đến xem trực tiếp']
  ]
};
})();
