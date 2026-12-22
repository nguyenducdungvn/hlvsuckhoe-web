/* Nội dung bài "Bắn cung cho người mới: 4,9 milimét ở 70 mét" – khung ở js/guide.js, minh họa ở stage-ban-cung.js
   Viết 22/12/2026. Luật rút gọn theo World Archery; số đo hai mũi quyết định theo The Korea Times. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ban-cung-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai mũi tên cùng điểm 10', t: [
    '<p>Paris, ngày 4/8/2024, bãi cỏ trước điện Invalides. Kim Woo-jin của Hàn Quốc và Brady Ellison của Mỹ hòa nhau sau năm hiệp. Mỗi người còn <b>một mũi tên</b>.</p><p>Kim bắn: 10. Ellison bắn: cũng 10. Trọng tài mang thước ra đo. Mũi của Kim gần tâm hơn <b>4,9 milimét</b>, mỏng hơn bề ngang một chiếc bút chì.' + C('sf', 'Xem hai mũi tên') + '</p>',
    '<p>Hiệp thứ năm, cả hai cùng bắn 30 trên 30: ba mũi, ba điểm 10. Rồi tới mũi quyết định, Kim cách tâm 55,8 mm, Ellison 60,7 mm. Ở 70 mét, khoảng chênh ấy là một góc nhỏ hơn một phần hai trăm độ.' + C('sf', 'Xem cả trận') + '</p>',
    '<p>Ellison nói sau trận rằng ông hạnh phúc vì đã được bắn một trận như thế. Bài này hỏi: khi cả hai gần như không sai, thì cái gì quyết định? Có phải chỉ là may?' + C('sf', 'Mũi tên quyết định') + C('deu', 'Độ chụm của sáu mũi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đứng yên cho giỏi', t: [
    '<p>Đa số môn thể thao thưởng cho người chuyển động. Bắn cung thưởng cho người <b>biết đứng yên</b>. Nhịp tim chậm lại, hơi thở ra một nửa rồi dừng, ngón tay thả lỏng. Phần còn lại là việc của mũi tên.' + C('1', 'Bắn một mũi') + '</p>',
    '<p>Khoảnh khắc đẹp nhất là lúc <b>sau</b> khi buông: cung thủ giỏi giữ nguyên dáng, để cây cung tự đổ về trước theo dây đeo. Họ không nhìn theo tên. Kết quả đã xong từ trước rồi.</p>',
    '<p>Người Nhật có câu nói rằng tên tự rời dây như tuyết trượt khỏi lá tre. Nghe huyền bí, nhưng kỹ thuật hiện đại nói đúng điều đó: đừng mở tay ra, chỉ <b>thôi giữ</b>.' + C('giat', 'Khi tay cố mở') + '</p>'
  ] },
  blocks: {
    diem: { title: 'Bia và cách tính điểm', t: [
      '<p>Bia có mười vòng. Vòng vàng ở giữa là 10 và 9, rồi đỏ, xanh, đen, trắng. Ở Olympic, người bắn đứng cách bia <b>70 mét</b>, dài hơn nửa sân bóng đá.</p><p>Tên chạm vạch thì tính điểm <b>cao hơn</b>.' + C('sau', 'Bắn sáu mũi') + '</p>',
      '<p>Trận đấu tính theo <b>hiệp</b>: mỗi hiệp ba mũi, thắng được 2 điểm, hòa mỗi người 1 điểm. Ai tới <b>6 điểm</b> trước thì thắng. Hòa 5 – 5 thì mỗi người một mũi, gần tâm hơn thắng.' + C('sf', 'Một trận 5 – 5') + '</p>',
      '<p>Cách tính theo hiệp có từ đầu những năm 2010, để một mũi hỏng không giết cả trận: hỏng một hiệp thì chỉ mất 2 điểm. Người đứng đầu vòng loại nhờ bắn đều vì thế dễ bị loại hơn, và khán giả thì vui hơn.' + C('sau', 'Đều cỡ nào?') + '</p>'
    ] },
    cung: { title: 'Hai loại cung', t: [
      '<ul><li><b>Cung một dây</b> (recurve): hình chữ C ngược, dùng ở Olympic. Kéo hết tầm phải tự giữ trọn sức nặng.</li><li><b>Cung ba dây</b> (compound): có hai bánh xe, kéo hết tầm thì nhẹ hẳn đi, có kính ngắm.</li></ul><p>' + C('day1', 'Một dây') + C('day3', 'Ba dây') + '</p>',
      '<p>Cung một dây của nam ở đỉnh cao nặng khoảng 20 – 24 kg lực kéo; mỗi ngày tập 200 – 400 mũi là kéo tổng cộng vài tấn. Cung ba dây bắn 50 m, bia 80 cm nhưng chỉ in sáu vòng trong, vì gần như không ai bắn ra ngoài.' + C('day3', 'Xem độ chụm') + '</p>',
      '<p>Bánh lệch tâm của cung ba dây đổi cánh tay đòn khi quay: đầu hành trình nặng, cuối hành trình nhẹ còn khoảng một phần tư. Năng lượng tích được nhiều hơn mà giữ lại dễ hơn. Los Angeles 2028 là lần đầu cung ba dây vào Olympic, nội dung đôi nam nữ.</p>'
    ] },
    buong: { title: 'Lỗi lớn nhất nằm ở lúc buông', t: [
      '<p>Ngắm đúng rồi vẫn trượt, vì tay <b>giật</b> khi thả dây. Tên lệch cả chùm về một bên.' + C('giat', 'Giật dây') + C('deu', 'Buông đều') + '</p>',
      '<p>Mỏi thì người <b>xẹp</b> lại, dây trôi về trước vài milimét, tên rơi thấp. Nhìn chùm tên trên bia, huấn luyện viên đoán được lỗi mà không cần nhìn người bắn.' + C('xep', 'Xẹp người') + '</p>',
      '<p>Vì thế quy tắc là <b>chùm trước, tâm sau</b>. Sáu mũi chụm mà lệch thì chỉ cần chỉnh thước ngắm. Sáu mũi rải đều quanh tâm nhìn có vẻ đẹp hơn, nhưng chẳng có gì để chỉnh cả.' + C('giat', 'Chụm mà lệch') + '</p>'
    ] },
    gio: { title: 'Gió', t: [
      '<p>Tên bay 70 m mất hơn một giây. Từng ấy đủ cho gió đẩy nó sang vòng 7, vòng 6.' + C('gio3', 'Gió 3 m/s') + '</p><p>Cung thủ cố ý ngắm lệch về phía gió tới.' + C('bu', 'Ngắm bù') + '</p>',
      '<p>Khó ở chỗ gió thay đổi, còn đồng hồ chỉ cho <b>20 giây</b> mỗi mũi trong trận tay đôi. Người ta nhìn cờ nhỏ trên bia, dải lụa trên cung, và nhìn mũi tên của đối phương vừa đi đâu.' + C('gio6', 'Gió 6 m/s') + C('bu', 'Ngắm bù') + '</p>',
      '<p>Gió ngang đẩy tên trôi, còn gió cuộn sau khán đài thì đổi hướng giữa đường bay. Vài người chọn không bù mà <b>chờ</b> tới giây thứ mười lăm khi gió lặng. Đó là canh bạc giữa gió và cơ bắp đang mỏi dần.</p>'
    ] },
    than: { title: 'Cơ thể khi bắn', t: [
      '<p>Kéo cung bằng <b>lưng</b>, không phải bằng tay. Tưởng tượng ép hai bả vai lại gần nhau. Chân rộng bằng vai, người đứng thẳng, cằm tựa vào dây.' + C('deu', 'Xem một loạt đều') + '</p>',
      '<p>Mọi thứ phải lặp lại y hệt: dây chạm mũi, chạm cằm, cùng một chỗ. Có một miếng kim loại nhỏ (clicker) kêu “tách” khi tên kéo đủ dài, đó là tín hiệu được buông.</p>',
      '<p>Nhiều người bắn giỏi có xu hướng buông tên <b>giữa hai nhịp tim</b>, vì mỗi nhịp đập làm tay cung rung nhẹ. Truyền hình thường hiện nhịp tim: Kim Woo-jin nổi tiếng vì nhịp tim trận chung kết thấp như người đang ngồi uống trà.' + C('sf', 'Lúc căng nhất') + '</p>'
    ] },
    antoan: { title: 'Muốn thử, và luật an toàn không được phá', t: [
      '<ul><li>Chỉ bắn ở trường bắn có người hướng dẫn. Đừng bắn trong vườn nhà.</li><li><b>Không bao giờ chĩa cung có tên</b> về phía ai, kể cả đùa.</li><li>Không kéo rồi thả dây khi <b>không có tên</b>: cung có thể gãy, văng vào mặt.</li><li>Chờ hiệu lệnh cả hàng ngừng bắn mới lên nhặt tên.</li></ul><p>' + C('1', 'Mũi đầu tiên') + '</p>',
      '<p>Người mới nên bắt đầu với cung nhẹ 7 – 9 kg lực, cách bia 10 m. Đeo bao tay trước, tấm che ngón. Buộc tóc, bỏ vòng cổ, áo không rộng ở ngực. Một buổi thử ở câu lạc bộ thường có sẵn đồ.</p>',
      '<p>Chấn thương hay gặp nhất là vai, do lặp lại hàng trăm lần. Dấu hiệu là đau khi giơ tay ngang vai về đêm. Tập cơ xoay vai và cơ lưng giữa bằng dây chun, tăng số mũi không quá khoảng 10% mỗi tuần, đổi sang cung nhẹ hơn khi tập kỹ thuật.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Vòng 10</b>: rộng 12,2 cm, cỡ cái đĩa CD.</li><li><b>Hiệp</b> (set): ba mũi.</li><li><b>Mũi quyết định</b> (shoot-off): mỗi người một mũi.</li></ul>',
      '<ul><li><b>Recurve, compound</b>: cung một dây, cung ba dây.</li><li><b>Clicker</b>: miếng kêu “tách” báo kéo đủ.</li><li><b>Chùm</b> (group): nhóm vết tên.</li></ul>',
      '<ul><li><b>Pluck, collapse</b>: giật dây, xẹp người.</li><li><b>Vòng X</b>: vòng nhỏ trong vòng 10, để phân hạng khi bằng điểm vòng loại.</li><li><b>Archer’s paradox</b>: tên uốn quanh thân cung khi vừa rời dây.</li></ul><p>' + C('giat', 'Pluck') + C('xep', 'Collapse') + '</p>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Họ bắn, tôi chờ, rồi có con số hiện ra. Sao mọi người nín thở?', order: ['diem', 'gio', 'buong', 'cung', 'than', 'antoan', 'thuatngu'],
      notes: { diem: 'Cộng nhanh: 30 là hoàn hảo, 28 là tốt, 26 là đang có chuyện.', gio: 'Nhìn lá cờ nhỏ trên đỉnh bia ngay trước khi họ buông.' } },
    { id: 'cung-thu', name: 'Cung thủ mới', icon: '🏹', intro: 'Mũi đầu trúng 9. Mũi thứ hai không biết bay đi đâu.', order: ['antoan', 'than', 'buong', 'diem', 'gio', 'cung', 'thuatngu'],
      notes: { than: 'Hai tuần đầu bắn vào bia trống không có vòng điểm, cách 5 m, chỉ để nhớ tư thế.', buong: 'Mũi 9 của bạn có thể là may. Chùm sáu mũi mới là thật.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi nhìn bia trước, nhìn học trò sau.', order: ['buong', 'than', 'diem', 'gio', 'cung', 'antoan', 'thuatngu'],
      notes: { buong: 'Trái: giật dây. Thấp: xẹp. Rải: mệt hoặc sợ. Mỗi hình là một câu chuyện.', than: 'Sửa một thứ mỗi buổi. Sửa ba thứ thì học trò quên cả bốn.' } },
    { id: 'han-quoc', name: 'Tuyển thủ Hàn Quốc', icon: '🥇', intro: 'Thắng Olympic còn dễ hơn vào được đội tuyển nước tôi.', order: ['than', 'gio', 'buong', 'diem', 'cung', 'antoan', 'thuatngu'],
      notes: { than: 'Chúng tôi tập giữa sân bóng chày đang ồn, tập dưới mưa, tập với loa phát tiếng la ó.', gio: 'Gió là đề thi chung. Ai cũng gặp, người chuẩn bị rồi thì ít giật mình.' } },
    { id: 'thong-ke', name: 'Nhà thống kê', icon: '📊', intro: '4,9 milimét là tài năng hay là nhiễu? Tôi có ý kiến.', order: ['diem', 'buong', 'gio', 'than', 'cung', 'antoan', 'thuatngu'],
      notes: { diem: 'Trong một mũi, may rủi rất lớn. Trong bảy mươi hai mũi vòng loại, tài năng lộ ra.', buong: 'Độ lệch có hai phần: lệch đều và lệch ngẫu nhiên. Chỉ phần đầu là chỉnh bằng thước ngắm được.' } }
  ],
  close: { title: 'Lời kết: trở lại Invalides', verb: 'xem', t: [
    '<p>Sau khi thước đo xong, Ellison bước tới nắm tay Kim giơ lên trời. Người thua 4,9 milimét là người đầu tiên chúc mừng.' + C('sf', '▸ Xem lại hai mũi') + '</p>',
    '<p>Xem lại trận đấu, chú ý hiệp bốn: Kim đang thua 2 – 4, thua thêm một hiệp là hết. Anh thắng hiệp ấy, rồi bắn 30 điểm, rồi mới tới mũi cuối.' + C('sf', '▸ Từ hiệp bốn') + '</p>',
    '<p>May rủi có quyết định không? Với một mũi, có. Với một độ tản cỡ năm centimét, 4,9 milimét gần như là tung đồng xu. Nhưng để được đứng ở chỗ tung đồng xu ấy, cả hai đã phải loại bỏ gần hết may rủi trong hai mươi năm.' + C('deu', '▸ Độ tản sáu mũi') + C('sf', '▸ Mũi cuối') + '</p>'
  ], challenge: [
    '<p>Đứng một chân, giơ thẳng tay cầm chai nước nửa lít, nhìn vào một điểm trên tường 30 giây. Điểm ấy có đứng yên không?</p>',
    '<p>Trên sân minh họa, bật gió 6 m/s, bắn sáu mũi không bù rồi sáu mũi có bù. Chênh bao nhiêu điểm?</p>',
    '<p>Bấm “Sáu mũi” mười lần, ghi tổng điểm mỗi loạt. Loạt cao nhất và thấp nhất chênh nhau bao nhiêu, dù tay không đổi?</p>'
  ] },
  warn: '<p><b>An toàn trường bắn</b></p><ul><li>Có tiếng hô dừng là hạ cung ngay, tháo tên ra.</li><li>Tên cắm vào người: <b>không rút ra</b>, cố định tên, ép quanh vết thương, gọi 115.</li><li>Kiểm tra tên trước khi bắn: tên carbon nứt có thể vỡ và đâm vào tay.</li></ul>',
  next: [
    ['Cung trần (barebow)', 'Không thước ngắm, không cân bằng, chỉ có mắt.'],
    ['Bắn cung trên lưng ngựa', 'Hung nô, Mông Cổ, và những người đang làm nó sống lại.'],
    ['Bắn cung cho người ngồi xe lăn', 'Môn mà người khuyết tật và không khuyết tật thi chung được.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Cơ chế: 4,9 milimét là góc bao nhiêu', '<div class="calc">Góc = 4,9 mm ÷ 70.000 mm = 0,00007 radian ≈ 0,004 độ.<br>Kim: 55,8 mm → 0,046 độ. Ellison: 60,7 mm → 0,050 độ.<br>Bán kính vòng 10: 61 mm.</div><p>Mũi của Ellison chỉ còn cách mép vòng 10 đúng 0,3 milimét, và tên chạm vạch cũng vẫn được 10.</p>'],
    ['Số liệu: bốn chặng tên bay', '<table class="mini"><tr><th></th><th>Một dây, 70 m</th><th>Ba dây, 50 m</th></tr><tr><td>Tốc độ rời cung</td><td>~55 – 60 m/s</td><td>~85 – 95 m/s</td></tr><tr><td>Thời gian bay</td><td>~1,25 s</td><td>~0,55 s</td></tr><tr><td>Vòng 10 rộng</td><td>12,2 cm</td><td>8 cm</td></tr><tr><td>Rơi do trọng lực</td><td>~7 m</td><td>~1,5 m</td></tr></table><p>Cỡ điển hình, làm tròn. “Rơi” là so với đường thẳng ban đầu.</p>']
  ],
  than: [
    ['Lịch sử: vì sao là Hàn Quốc', '<p>Từ 1984, Hàn Quốc gần như độc chiếm bắn cung nữ Olympic, đội nữ thắng liền mười kỳ tính tới Paris 2024. Không phải vì truyền thống xưa: họ xây hệ thống từ những năm 1970 – 1980, học sinh tiểu học được thử cung, công ty lớn nuôi đội, và tuyển chọn đội quốc gia hằng năm qua hàng nghìn mũi tên, không miễn cho ai, kể cả nhà vô địch.</p>']
  ],
  cung: [
    ['Tranh luận: có nên để một mũi quyết định?', '<p class="debate"><b>Phía giữ:</b> kịch tính, công bằng vì cả hai cùng điều kiện, khán giả nhớ mãi. <b>Phía đổi:</b> bốn năm chuẩn bị mà tung đồng xu là phí; nên bắn thêm một hiệp. World Archery giữ mũi quyết định, và trận Paris là lý lẽ mạnh nhất cho cả hai phía.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Hàn Quốc</b>, rồi Trung Quốc, Ấn Độ, Mỹ, Đài Loan, Pháp, Thổ Nhĩ Kỳ. Ở Bhutan, bắn cung là quốc môn, mỗi làng một bãi bắn.</p><p>Ở <b>Việt Nam</b>, đội tuyển đã nhiều lần dự Olympic. Tại ASIAD 2026, hai cặp đôi nam nữ Việt Nam, cung một dây và ba dây, cùng vào tứ kết.</p>',
    '<p>Trong các cặp dự ASIAD 2026 có Lộc Thị Đào và Nguyễn Hoàng Phi Vũ ở cung ba dây. TP.HCM, Hà Nội, Đà Nẵng có câu lạc bộ cho người ngoài chơi theo giờ, thuê cung tại chỗ.</p>',
    '<p>Đài truyền hình thích bắn cung hơn trước từ khi có đấu tay đôi, nhịp tim trên màn hình và chụp bia cận cảnh. Phần khó nhất cho người phát triển môn này vẫn là đất: một trường bắn 70 m cần hơn trăm mét trống, và phía sau không được có ai.</p>'
  ],
  events: [
    ['Cúp thế giới, chặng Thượng Hải', '13–18/4/2027', 'Trung Quốc', 'kênh YouTube “World Archery”'],
    ['Cúp thế giới, chặng Antalya, Tijuana, Madrid', '4–9/5, 8–13/6, 6–11/7/2027', 'Thổ Nhĩ Kỳ, Mexico, Tây Ban Nha', 'kênh YouTube “World Archery”'],
    ['Giải vô địch thế giới', '20–27/9/2027', 'Medellín, Colombia', 'kênh YouTube “World Archery”; đài có bản quyền'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Cúp và giải vô địch quốc gia', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do']
  ]
};
})();
