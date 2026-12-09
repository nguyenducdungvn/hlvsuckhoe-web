/* Nội dung bài "Bóng đá cho người mới" – sửa chữ ở đây, khung hiển thị ở js/guide.js */
window.GUIDE = {
  slug: 'bong-da-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem tinh', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai giây trước bàn thắng', t: [
    '<p>Một cầu thủ giữ bóng ở giữa sân, ngẩng đầu lên. Phía trước là bốn hậu vệ đứng thành một hàng ngang. Bỗng một đồng đội chạy chéo vào khe hở giữa hai hậu vệ; bóng được chuyền xuyên qua, lăn đúng vào bước chạy. Cả khán đài đứng bật dậy trước cả khi bóng vào lưới.</p><p>Đó là <b>đường chuyền xuyên tuyến</b>, khoảnh khắc kinh điển mà sân nào cũng có, từ World Cup tới sân phủi đầu ngõ. <button class="cue" data-cue="through">Xem đường chuyền trên sân 3D</button></p>',
    '<p>Một cầu thủ giữ bóng ở giữa sân, ngẩng đầu lên. Phía trước là bốn hậu vệ. Một đồng đội chạy chéo vào khe hở, bóng được chuyền xuyên qua, lăn đúng vào bước chạy. <button class="cue" data-cue="through">Xem trên sân 3D</button></p><p>Người xem tinh không nhìn cú sút. Họ nhìn <b>hai giây trước đó</b>: ai đã kéo một hậu vệ ra khỏi chỗ để mở khe hở, và người chạy đã canh nhịp ra sao để không bị việt vị. Bàn thắng là kết quả; hai giây ấy mới là bóng đá.</p>',
    '<p>Đường chuyền xuyên tuyến là giao điểm của ba thứ. <b>Không gian:</b> khe giữa trung vệ và hậu vệ biên, nơi hai người phòng ngự đều nghĩ người kia sẽ lo. <b>Thời gian:</b> bước chạy phải bắt đầu đúng lúc người chuyền chạm bóng. <b>Luật:</b> việt vị chỉ xét vị trí tại khoảnh khắc chạm bóng ấy. <button class="cue" data-cue="through">Xem lại từ góc trọng tài biên</button></p><p>Hiểu ba lớp này, ta xem một pha bóng như đọc một câu văn: có chủ ngữ (người tạo khoảng trống), vị ngữ (người khai thác) và dấu câu (luật).</p>'
  ] },
  beauty: { title: 'Vẻ đẹp & ý nghĩa: môn thể thao của khoảng trống', t: [
    '<p>Trong 90 phút, mỗi cầu thủ chỉ có bóng trong chân một quãng rất ngắn. Phần lớn thời gian, họ chạy <b>không bóng</b>: để mở ra khoảng trống cho đồng đội, hoặc để khép khoảng trống trước đối phương.</p><p>Vẻ đẹp của bóng đá là <b>sự hợp tác</b>. Một ngôi sao ghi bàn thường nhờ một người khác đã chạy chỗ, kéo hậu vệ đi theo mình rồi không hề chạm bóng. Không ai trên khán đài vỗ tay cho người ấy, nhưng đồng đội biết.</p>',
    '<p>Bóng đá đẹp vì nó <b>đơn giản mà không bao giờ lặp lại</b>: một quả bóng, hai khung thành, 22 người, nhưng không trận nào giống trận nào. Chính điều cấm kỵ “không dùng tay” buộc con người hợp tác bằng bộ phận vụng về nhất – đôi chân. Khác các môn cá nhân, một pha chạy chỗ “hy sinh” không chạm bóng vẫn có thể là đóng góp lớn nhất của một cầu thủ trong trận.</p><p>Hãy thử xem một trận mà chỉ nhìn những người không có bóng. Bạn sẽ thấy cả đội co giãn như một tấm lưới: kéo rộng ra khi có bóng, co cụm lại khi mất bóng.</p>',
    '<p>Ở tầng sâu, bóng đá là bài toán <b>chiếm hữu không gian và thời gian</b>. Đội phòng ngự giữ ba tuyến gần nhau để không còn khe hở; đội tấn công tìm cách kéo giãn họ theo chiều ngang (bám biên) và chiều dọc (chạy sau lưng). Pressing (áp sát) là cách lấy thời gian của đối phương: càng ít thời gian, càng ít lựa chọn.</p><p>Hợp tác vì thế không phải khẩu hiệu mà là cơ chế: mỗi quyết định của một người thay đổi khoảng trống của mười người còn lại.</p>'
  ] },
  blocks: {
    lichsu: { title: 'Lịch sử', t: [
      '<p>Trò đá bóng có ở nhiều nền văn hóa từ rất lâu, như môn xúc cúc (cuju) của Trung Quốc. Nhưng bóng đá hiện đại có ngày sinh rõ ràng: <b>26/10/1863</b>, Hiệp hội Bóng đá Anh (FA) ra đời ở một quán rượu tại London và thống nhất một bộ luật chung, tách hẳn khỏi môn ôm bóng chạy (về sau là rugby).</p><div class="ex"><b>Ví dụ:</b> trước 1863, mỗi trường học ở Anh đá theo luật riêng; hai đội gặp nhau phải cãi nhau xem có được cầm bóng không trước khi đá.</div>',
      '<p>Sau FA, FIFA ra đời năm 1904 ở Paris; World Cup đầu tiên diễn ra năm 1930 tại Uruguay. Luật việt vị được sửa nhiều lần: từ 1866 chỉ cần <b>ba</b> cầu thủ đối phương ở phía trước, năm 1925 giảm còn <b>hai</b>, năm 1990 cho phép đứng ngang hàng, năm 2005 làm rõ thêm. Mỗi lần sửa, cách các đội phòng ngự lại phải thay đổi.</p><div class="ex"><b>Thử nghĩ:</b> luật 1925 khiến hàng thủ không thể chỉ đứng yên chờ, vì một tiền đạo giờ dễ đứng đúng vị trí hơn. <button class="cue" data-cue="trap">Xem bẫy việt vị</button></div>',
      '<p>Luật bóng đá do <b>IFAB</b> (thành lập 1886) giữ, gồm bốn liên đoàn Anh, Scotland, Wales, Bắc Ireland và FIFA; mọi thay đổi cần ít nhất 6 trên 8 phiếu, và thường có hiệu lực từ 1/7 hằng năm. Bộ luật có 17 điều; việt vị là Điều 11.</p><p>Công nghệ đi vào luật khá muộn: VAR (trọng tài video) được đưa vào luật năm 2018; từ World Cup 2022, giải lớn dùng thêm công nghệ việt vị bán tự động. Lịch sử luật vì thế là lịch sử của một câu hỏi: làm sao cho trận đấu công bằng mà vẫn trôi chảy?</p>'
    ] },
    luat: { title: 'Luật cơ bản', t: [
      '<p>Hai đội, mỗi đội 11 người (một thủ môn). Hai hiệp, mỗi hiệp 45 phút. Bóng lăn <b>qua hết</b> vạch vôi giữa hai cột dọc là bàn thắng. Không được chạm tay vào bóng, trừ thủ môn trong vòng cấm địa của mình. Phạm lỗi thì đối phương được đá phạt; phạm lỗi trong vòng cấm thì bị phạt đền ở chấm 11 m.</p><p><b>Việt vị trong một câu:</b> lúc đồng đội chuyền bóng cho bạn, bạn không được đứng gần khung thành đối phương hơn cả quả bóng lẫn cầu thủ đối phương áp chót. <button class="cue" data-cue="offside">Thử một pha chạy sớm</button></p>',
      '<p>Việt vị chi tiết hơn: chỉ bị phạt khi cầu thủ ở vị trí việt vị <b>tham gia</b> vào pha bóng. Không có việt vị ở phần sân nhà, và không có việt vị khi nhận bóng trực tiếp từ quả ném biên, phát bóng lên hay phạt góc. Đứng ngang hàng là hợp lệ. Hình phạt: đội kia được đá phạt gián tiếp.</p><table class="mini"><tr><th>Kích thước</th><th>Theo Luật 1</th></tr><tr><td>Sân (mọi trận)</td><td>dọc 90–120 m, ngang 45–90 m</td></tr><tr><td>Sân trận quốc tế</td><td>dọc 100–110 m, ngang 64–75 m</td></tr><tr><td>Khung thành</td><td>rộng 7,32 m, cao 2,44 m</td></tr><tr><td>Chấm phạt đền</td><td>cách khung thành 11 m</td></tr></table><p>Sân 3D trong bài dựng đúng 105 × 68 m. <button class="cue" data-cue="cam-top">Nhìn từ trên cao</button></p>',
      '<p>Luật phân biệt <b>vị trí việt vị</b> (tự nó không phải lỗi) với <b>lỗi việt vị</b>: can thiệp vào lối chơi (chạm bóng), can thiệp vào đối phương (che tầm nhìn, tranh bóng) hoặc hưởng lợi (bóng bật cột, bật thủ môn tới chân). Thời điểm xét là lần chạm bóng <b>đầu tiên</b> của đồng đội. Phần cơ thể được tính là mọi phần có thể ghi bàn hợp lệ, trừ bàn tay và cánh tay.</p><p>Một tình huống hay gây tranh cãi: hậu vệ <b>cố ý</b> chơi bóng (không phải pha cứu thua) thì tiền đạo đang ở vị trí việt vị được “làm mới”, nhận bóng hợp lệ. Chữ “cố ý” là chỗ trọng tài phải phán đoán. <button class="cue" data-cue="cam-ar">Đứng vào chỗ trọng tài biên</button></p>'
    ] },
    chienthuat: { title: 'Chiến thuật', t: [
      '<p>Sơ đồ đội hình đọc từ dưới lên và không tính thủ môn: <b>4-4-2</b> nghĩa là 4 hậu vệ, 4 tiền vệ, 2 tiền đạo. Bấm đổi sơ đồ trên sân 3D để thấy 11 người xếp lại: <button class="cue" data-cue="form-442">4-4-2</button> <button class="cue" data-cue="form-433">4-3-3</button> <button class="cue" data-cue="form-352">3-5-2</button></p>',
      '<p>Mỗi sơ đồ là một lựa chọn đánh đổi. 4-4-2 chắc chắn nhưng giữa sân ít người. 4-3-3 dồn người lên tấn công nhưng hở hai cánh khi mất bóng. 3-5-2 đông ở giữa nhờ hai “hậu vệ cánh tấn công” chạy cả hành lang. <button class="cue" data-cue="runs">Hiện dòng chạy</button></p><p><b>Bẫy việt vị</b> là chiến thuật dùng chính luật: cả hàng thủ dâng lên cùng lúc ngay trước khi đối phương chuyền. Làm đúng thì “bắt” được tiền đạo; một người chậm chân là thủng lưới. <button class="cue" data-cue="trap">Xem bẫy việt vị</button></p>',
      '<p>Sơ đồ chỉ là ảnh chụp lúc giao bóng. Trong trận, đội hình <b>biến hình theo trạng thái</b>: một đội 4-3-3 khi có bóng có thể thành 2-3-5 (hai hậu vệ biên dâng ngang tiền vệ), khi mất bóng lùi về 4-5-1. Khoảnh khắc nguy hiểm nhất là <b>chuyển trạng thái</b>: vài giây ngay sau khi mất hoặc đoạt bóng, khi đội hình còn chưa kịp xếp lại.</p><p>Các khái niệm dùng để phân tích: <b>độ rộng</b> (bám biên để kéo giãn), <b>chiều sâu</b> (chạy sau lưng để đẩy hàng thủ lùi), <b>quá tải</b> (dồn nhiều người hơn đối phương vào một khu vực), và <b>chiều cao hàng thủ</b>: dâng cao thì sân nhỏ lại, dễ áp sát, nhưng sau lưng là cả một khoảng trời.</p>'
    ] },
    cachxem: { title: 'Cách xem', t: [
      '<p>Đừng chỉ nhìn quả bóng. Mỗi khi bóng ra biên, hãy liếc cả sân xem hai đội đứng thế nào. Thử chọn <b>một cầu thủ</b> và chỉ nhìn người đó trong 5 phút: anh ấy đi đâu khi đội mất bóng?</p><div class="ex"><b>Mẹo:</b> khi thấy trọng tài biên giơ cờ, hãy nhớ lại khoảnh khắc chuyền bóng chứ không phải lúc bóng vào lưới.</div>',
      '<p>Xem tinh là nhận ra <b>nhịp</b> của trận. Khi một đội mất bóng, đếm xem có bao nhiêu người lao vào áp sát ngay: đó là đội chơi pressing. Nhìn hậu vệ biên: họ dâng lên bao nhiêu lần, ai lùi về lấp chỗ? Ước lượng khoảng cách giữa hàng thủ và hàng tiền vệ: hẹp lại là đội đang ép sân, giãn ra là trận đấu sắp có biến. <button class="cue" data-cue="gaps">Đo trên sân 3D</button> Nếu có dịp, hãy ra sân xem trực tiếp một lần – trên khán đài cao, bạn thấy hình khối của cả đội mà màn hình tivi thường cắt mất.</p>',
      '<p>Các con số giúp xem sâu hơn, nếu đọc với chút nghi ngờ. <b>Kiểm soát bóng</b> không quyết định thắng thua. <b>xG</b> (bàn thắng kỳ vọng) ước lượng xác suất một cú sút thành bàn dựa trên vị trí, góc sút, kiểu kiến tạo; một quả phạt đền vào khoảng 0,75–0,8. Tổng xG cho biết đội nào tạo cơ hội tốt hơn, kể cả khi tỉ số nói khác.</p><p>Một chỉ số áp sát hay dùng là số đường chuyền đối phương được thực hiện trước mỗi lần đội mình can thiệp: càng thấp, đội càng áp sát quyết liệt.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<dl class="terms"><dt>Việt vị</dt><dd>Đứng sau hàng thủ đối phương lúc đồng đội chuyền bóng (xem phần luật).</dd><dt>Phạt đền</dt><dd>Lỗi trong vòng cấm → sút từ chấm 11 m, chỉ còn thủ môn cản.</dd><dt>Phạt góc</dt><dd>Đội phòng ngự làm bóng đi hết đường biên ngang → đối phương đá từ góc sân.</dd><dt>Ném biên</dt><dd>Bóng ra đường biên dọc → ném bằng hai tay từ sau đầu.</dd><dt>Luân lưu</dt><dd>Mỗi đội sút 5 quả phạt đền để phân thắng bại khi hòa ở trận loại trực tiếp.</dd></dl>',
      '<dl class="terms"><dt>Pressing</dt><dd>Áp sát người có bóng để lấy lại bóng nhanh.</dd><dt>Bẫy việt vị</dt><dd>Hàng thủ dâng cùng lúc để đẩy tiền đạo vào thế việt vị.</dd><dt>Wing-back</dt><dd>Hậu vệ cánh tấn công, chạy suốt hành lang biên (hay gặp ở 3-5-2).</dd><dt>Số 10</dt><dd>Tiền vệ kiến thiết đứng ngay sau tiền đạo.</dd><dt>Chuyền xuyên tuyến</dt><dd>Đường chuyền đi qua khe giữa hai hậu vệ vào khoảng trống sau lưng.</dd></dl>',
      '<dl class="terms"><dt>Half-space</dt><dd>Hai hành lang dọc nằm giữa trung lộ và biên – nơi hậu vệ khó quyết ai theo kèm.</dd><dt>Chuyển trạng thái</dt><dd>Vài giây ngay sau khi đổi quyền kiểm soát bóng.</dd><dt>xG</dt><dd>Bàn thắng kỳ vọng – xác suất cú sút thành bàn.</dd><dt>Khối đội hình</dt><dd>Hình dạng của cả đội khi phòng ngự: khối cao, khối giữa, khối thấp.</dd><dt>Quá tải</dt><dd>Đưa nhiều người hơn đối phương vào một khu vực để có người trống.</dd></dl>'
    ] }
  },
  lenses: [
    { id: 'su-gia', name: 'Sử gia', icon: '📜', intro: 'Mỗi điều luật hôm nay là vết sẹo của một trận cãi nhau ngày xưa.', order: ['lichsu', 'luat', 'chienthuat', 'cachxem', 'thuatngu'],
      notes: { chienthuat: 'Các sơ đồ thay nhau thịnh hành theo từng thập kỷ, phần lớn là phản ứng với một lần đổi luật.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi không xem quả bóng. Tôi xem mười người không có bóng.', order: ['chienthuat', 'cachxem', 'luat', 'thuatngu', 'lichsu'],
      notes: { luat: 'Huấn luyện viên giỏi biến luật thành vũ khí: bẫy việt vị là một ví dụ.' } },
    { id: 'trong-tai-bien', name: 'Trọng tài biên', icon: '🚩', intro: 'Suốt 90 phút tôi chạy ngang hàng hậu vệ áp chót, chỉ để trả lời một câu: lúc chuyền, anh ấy đứng ở đâu?', order: ['luat', 'thuatngu', 'cachxem', 'chienthuat', 'lichsu'],
      notes: { luat: 'Mẹo nghề: tai nghe tiếng chạm bóng của người chuyền, mắt nhìn người nhận.', cachxem: 'Lần tới xem trận, hãy để ý trọng tài biên chạy dọc đường biên nào và đứng ngang ai.' } },
    { id: 'cau-thu', name: 'Cầu thủ', icon: '👟', intro: 'Trên sân không có thời gian suy nghĩ. Mọi thứ phải được nghĩ sẵn từ buổi tập.', order: ['chienthuat', 'luat', 'thuatngu', 'cachxem', 'lichsu'],
      notes: { chienthuat: 'Cầu thủ nhận sơ đồ như một bản đồ: mình chạy đâu khi có bóng, về đâu khi mất bóng.' } },
    { id: 'khan-gia', name: 'Khán giả', icon: '🎟', intro: 'Tôi xem bóng đá ba mươi năm, đến giờ mới học cách nhìn ra khoảng trống.', order: ['cachxem', 'thuatngu', 'luat', 'chienthuat', 'lichsu'] }
  ],
  close: { title: 'Lời kết: xem lại đường chuyền ấy', verb: 'xem', t: [
    '<p>Giờ hãy xem lại đường chuyền xuyên tuyến ở đầu bài. <button class="cue" data-cue="through">Phát lại</button> Bạn sẽ thấy người chạy chờ đến đúng lúc đồng đội chạm bóng mới bứt tốc. Chậm nửa nhịp là mất cơ hội; sớm nửa nhịp là việt vị. Một môn thể thao có 22 người, mà cái đẹp nhất lại nằm trong nửa giây hiểu ý giữa hai người.</p>',
    '<p>Xem lại đường chuyền ở đầu bài, lần này nhìn người <b>không</b> ghi bàn: tiền đạo còn lại đã kéo trung vệ đi đâu? <button class="cue" data-cue="through">Phát lại</button> Bạn đang xem bóng đá như huấn luyện viên xem: thấy khoảng trống được tạo ra trước khi nó bị khai thác.</p>',
    '<p>Đường chuyền ở đầu bài giờ là một chuỗi quyết định: hàng thủ chọn chiều cao, tiền vệ chọn thời điểm, tiền đạo chọn góc chạy, trọng tài biên chọn chỗ đứng. <button class="cue" data-cue="cam-ar">Xem từ góc trọng tài biên</button> Mỗi người đều đúng hoặc sai trong nửa giây, và luật ghi lại kết quả.</p>'
  ], challenge: [
    '<p>Trận tới, mỗi lần trọng tài biên giơ cờ, hãy tua lại trong đầu: ai chuyền, ai chạy, hậu vệ áp chót đứng ở đâu?</p>',
    '<p>Chọn một hậu vệ biên và chỉ nhìn anh ấy trong 15 phút: bao nhiêu lần dâng lên, ai lấp chỗ trống sau lưng?</p>',
    '<p>Ghi lại 3 lần một đội mất bóng: trong 5 giây đầu có bao nhiêu người lao vào áp sát? Đội áp sát đông hơn có giành lại bóng nhanh hơn không?</p>'
  ] },
  warn: '<p><b>Ai cần lưu ý khi ra sân</b></p><ul><li>Khởi động 5–10 phút trước khi đá, nhất là các động tác đổi hướng và tăng tốc – xem bài <a href="khoi-dong-va-gian-co-dung-cach.html">Khởi động và giãn cơ đúng cách</a>.</li><li>Bóng đá phong trào có nhiều pha bứt tốc và va chạm: người có bệnh tim mạch, huyết áp chưa ổn định hoặc lâu không vận động nên hỏi bác sĩ và bắt đầu từ sân nhỏ, nhịp nhẹ.</li><li>Đá dưới trời nắng nóng: uống nước trước, trong giờ nghỉ và sau trận. Nhiều liên đoàn đã hạn chế cho trẻ nhỏ tập đánh đầu.</li></ul>',
  next: [
    ['Việt vị qua 160 năm', 'Vì sao luật cứ đổi, và mỗi lần đổi thì bóng đá thay đổi thế nào.'],
    ['Đọc trận đấu bằng xG', 'Bàn thắng kỳ vọng tính ra sao, dùng và hiểu sai thế nào.'],
    ['FIFA 11+ cho đội phủi', '20 phút khởi động chống chấn thương, làm từng bước.']
  ]
};

/* ===== TẦNG 3 – "ĐÀO SÂU" cho người đọc khó tính (hiện dưới mỗi khối khi chọn Tầng 3) ===== */
window.GUIDE.deep = {
  lichsu: [
    ['Từ luật Cambridge 1848 đến cuộc chia tay với rugby', '<p>Trước FA đã có những nỗ lực thống nhất luật. Năm 1848, sinh viên từ nhiều trường công lập Anh học ở Cambridge ngồi lại viết một bộ luật chung để có thể đá với nhau; bản gốc không còn, nhưng tinh thần của nó đi vào các cuộc họp năm 1863.</p><p>Khi FA họp ở London cuối năm 1863, điểm vỡ là hai chuyện: có được ôm bóng chạy không, và có được đá vào ống quyển đối phương (“hacking”) không. Câu lạc bộ Blackheath phản đối việc cấm “hacking” và rút khỏi FA. Những đội theo lối ôm bóng về sau lập Liên đoàn Rugby (RFU) năm 1871. Bóng đá và rugby là anh em sinh đôi tách nhau vì một điều luật.</p>'],
    ['1925: một điều luật đẻ ra một sơ đồ', '<p>Khi luật việt vị giảm từ ba xuống hai đối thủ, tiền đạo bỗng dễ đứng đúng vị trí hơn hẳn. Huấn luyện viên Herbert Chapman của Arsenal phản ứng bằng cách kéo trung vệ giữa (centre-half) lùi xuống thành hậu vệ thứ ba, tạo ra hình chữ W ở hàng sau và chữ M ở hàng trên – sơ đồ <b>WM</b> (3-2-2-3) thống trị bóng đá Anh nhiều thập kỷ.</p><p>Bài học cho người xem: mỗi khi luật đổi, hãy chờ xem huấn luyện viên đổi gì. Chiến thuật là câu trả lời của con người cho luật.</p>'],
    ['Tranh luận: VAR có làm bóng đá công bằng hơn?', '<p class="debate"><b>Ủng hộ:</b> những sai lầm rõ ràng (bàn thắng bằng tay, nhầm cầu thủ nhận thẻ) giảm hẳn. <b>Phản đối:</b> trận đấu bị ngắt quãng, niềm vui ghi bàn phải chờ, và việt vị bị xét tới từng vài centimet trong khi chính thời điểm “chạm bóng” cũng chỉ xác định được trong giới hạn khung hình camera (xem phần tính ở khối Luật). IFAB vẫn giữ nguyên tắc “can thiệp tối thiểu, lợi ích tối đa” – nghĩa là VAR chỉ nên sửa lỗi rõ ràng, nhưng ranh giới “rõ ràng” vẫn còn bị tranh cãi.</p>']
  ],
  luat: [
    ['Ba bước trọng tài xét một tình huống việt vị', '<ol class="steps"><li><b>Vị trí:</b> tại lần chạm bóng đầu tiên của đồng đội, cầu thủ có ở phần sân đối phương và gần đường biên ngang hơn cả bóng lẫn đối phương áp chót không? Tính mọi bộ phận ghi bàn được, trừ tay và cánh tay.</li><li><b>Phạm lỗi:</b> nếu ở vị trí việt vị, cầu thủ có chơi bóng, cản tầm nhìn hay tranh chấp với đối phương, hoặc hưởng lợi từ bóng bật ra không?</li><li><b>Ngoại lệ:</b> bóng từ ném biên, phát bóng, phạt góc; hoặc bóng do đối phương <i>cố ý</i> chơi (không phải pha cứu thua) – lúc ấy không phạt.</li></ol><div class="ex"><b>Thử hai tình huống:</b> (a) Đồng đội sút từ xa, một tiền đạo đứng việt vị ngay trước mặt thủ môn che tầm nhìn → <b>phạt việt vị</b>. (b) Một tiền đạo đứng việt vị ở cánh trái không làm gì, bóng được chuyền cho đồng đội đứng đúng vị trí ở cánh phải ghi bàn → <b>bàn thắng hợp lệ</b>.</div>'],
    ['Phép tính: vì sao việt vị “sát nút” khó đến vậy', '<p>Truyền hình thường quay 50 khung hình mỗi giây, tức 0,02 giây giữa hai khung. Một tiền đạo bứt tốc khoảng 8 m/s đi được:</p><div class="calc">8 m/s × 0,02 s = 0,16 m  → khoảng 16 cm giữa hai khung hình<br>Nếu hậu vệ chạy ngược chiều 6 m/s: khoảng cách tương đối thay đổi<br>(8 + 6) × 0,02 = 0,28 m giữa hai khung</div><p>Vì vậy khi chọn “khung hình chạm bóng” lệch một khung, kết luận có thể đổi. Các giải lớn dùng thêm cảm biến trong bóng và camera chuyên dụng để xác định thời điểm chạm bóng chính xác hơn – nhưng ở mức vài centimet, “đúng tuyệt đối” vẫn là điều không ai hứa được.</p>'],
    ['Những con số trong luật – và vì sao chúng lẻ', '<table class="mini"><tr><th>Con số</th><th>Ở đâu</th><th>Gốc</th></tr><tr><td>11 m</td><td>chấm phạt đền</td><td>12 yard</td></tr><tr><td>9,15 m</td><td>khoảng cách hàng rào, bán kính vòng tròn giữa sân</td><td>10 yard</td></tr><tr><td>16,5 m</td><td>vòng cấm</td><td>18 yard</td></tr><tr><td>7,32 × 2,44 m</td><td>khung thành</td><td>8 yard × 8 foot</td></tr><tr><td>68–70 cm; 410–450 g</td><td>chu vi và khối lượng bóng (Luật 2)</td><td></td></tr></table><p>Luật ra đời ở Anh nên các con số tròn trịa theo yard; khi đổi sang mét chúng trở thành những số lẻ quen thuộc.</p>']
  ],
  chienthuat: [
    ['Khối đội hình bằng con số', '<p>Bấm <button class="cue" data-cue="gaps">📏 Khoảng cách tuyến</button> trên sân 3D: đội đỏ đứng ba hàng cách nhau khoảng 12,5 m, cả khối sâu khoảng 25 m. Mười cầu thủ không thể che kín sân rộng 68 m, nên khi bóng sang một cánh, cả khối “dạt” theo, chấp nhận bỏ trống cánh xa.</p><p>Hai câu hỏi phân tích luôn đi cùng nhau: <b>khối gọn đến đâu</b> (khó chuyền xuyên qua) và <b>khối đứng cao đến đâu</b> (càng cao, khoảng trống sau lưng hậu vệ càng lớn). Không có đáp án đúng cho mọi trận – chỉ có đáp án đúng cho đối thủ hôm ấy.</p>'],
    ['Pressing có “điểm kích hoạt”', '<p>Các đội áp sát giỏi không lao lên vô tội vạ. Họ chờ tín hiệu: một đường chuyền về cho thủ môn, một cầu thủ nhận bóng quay lưng, một cú khống chế bóng hỏng, hay một đường chuyền ra biên – đường biên được gọi vui là “hậu vệ thứ mười hai” vì nó chặn mất một nửa lối thoát. Sau khi mất bóng, nhiều đội lao vào giành lại ngay trong vài giây đầu (gegenpressing), lúc đối phương chưa kịp ngẩng đầu.</p>'],
    ['Đánh đổi của bẫy việt vị', '<p>Hàng thủ dâng cao giúp ép sân, rút ngắn khoảng cách tới khung thành đối phương khi đoạt bóng. Cái giá: một người dâng chậm, cả hàng thủ “mở cửa”; một đường chuyền đúng lúc, tiền đạo đối mặt thủ môn. Vì vậy các đội chơi dâng cao thường cần một thủ môn dám rời vạch vôi để quét bóng sau lưng hậu vệ – vai trò mà ngày xưa thuộc về “hậu vệ quét”. <button class="cue" data-cue="trap">Xem lại bẫy việt vị</button></p>']
  ],
  cachxem: [
    ['xG được tính như thế nào', '<p>Mô hình xG học từ hàng trăm nghìn cú sút đã xảy ra: với mỗi cú sút mới, nó hỏi “những cú sút giống thế này – cùng khoảng cách, góc, bộ phận chạm bóng, kiểu kiến tạo, có bị áp sát không – đã thành bàn bao nhiêu phần trăm?”. Đánh đầu từ 15 m thường có xG thấp; sút chân từ giữa vòng cấm sau đường chuyền ngang thì cao hơn nhiều.</p><p><b>Giới hạn:</b> xG không biết cú sút đi vào góc chết hay vào giữa khung; với điều đó người ta dùng thêm xG sau cú sút. Và xG của một trận chỉ là vài chục cú sút – may rủi vẫn rất lớn.</p>'],
    ['PPDA: đo độ “hung hăng” khi không có bóng', '<p>Một cách tính phổ biến: số đường chuyền đối phương thực hiện ở khoảng 60% sân phía họ, chia cho số pha phòng ngự (tắc bóng, cắt bóng, phạm lỗi, tranh chấp) của đội mình ở khu vực đó.</p><div class="calc">Ví dụ giả định: đối phương chuyền 300 quả ở phần sân của họ,<br>đội mình có 30 pha tranh chấp ở đó → PPDA = 300 / 30 = 10<br>Đội khác chỉ để đối phương chuyền 7 quả cho mỗi lần can thiệp → PPDA = 7 (áp sát hơn)</div>'],
    ['Tranh luận: kiểm soát bóng nói lên điều gì?', '<p class="debate">Một đội giữ bóng 65% có thể đang làm chủ trận đấu – hoặc đang bị đối thủ chủ động nhường bóng để chờ phản công. Con số kiểm soát bóng chỉ có ý nghĩa khi đặt cạnh câu hỏi: bóng được giữ ở <b>đâu</b> trên sân, và dẫn tới <b>bao nhiêu</b> cơ hội?</p>']
  ],
  thuatngu: [
    ['Từ vựng của nhà phân tích', '<dl class="terms"><dt>Chuyền phá tuyến</dt><dd>Đường chuyền đi qua một hàng cầu thủ đối phương.</dd><dt>Người thứ ba</dt><dd>A chuyền cho B, B chạm một chạm cho C đang chạy – C mới là người được tìm.</dd><dt>Phòng ngự dự phòng</dt><dd>Số cầu thủ đứng lại phía sau khi cả đội đang tấn công, để chống phản công.</dd><dt>Khối thấp</dt><dd>Cả đội lùi sâu, đứng gần vòng cấm nhà.</dd><dt>Hậu vệ biên bó vào trong</dt><dd>Hậu vệ biên vào đá như tiền vệ trung tâm khi đội có bóng.</dd><dt>Phòng ngự khu vực</dt><dd>Mỗi người giữ một vùng thay vì bám một người.</dd><dt>Tiki-taka</dt><dd>Chuyền ngắn liên tục, di chuyển tạo tam giác để giữ bóng.</dd></dl>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" (quy tắc viết bài từ 9/12/2026) */
window.GUIDE.where = {
 "title": "Phổ biến ở đâu – giải nào để xem",
 "t": [
  "<p>Bóng đá là môn thể thao phổ biến nhất thế giới: gần như nước nào cũng có giải, làng nào cũng có sân. Lý do đơn giản: chỉ cần một quả bóng và một khoảng đất trống, luật hiểu được trong vài phút.</p><p>Châu Âu có những giải vô địch quốc gia giàu và mạnh nhất (Anh, Tây Ban Nha, Đức, Ý, Pháp); Nam Mỹ (Brazil, Argentina) là nơi bóng đá gần như là tôn giáo. Ở Việt Nam, đây là môn được xem nhiều nhất.</p>",
  "<p>Bóng đá hiện đại ra đời ở Anh năm 1863 và theo tàu buôn, kỹ sư, thủy thủ Anh đi khắp thế giới cuối thế kỷ 19. Nó bám rễ vì rẻ, chơi được trên mọi mặt sân, và vì đội bóng thường gắn với một thành phố, một khu phố – người ta cổ vũ như cổ vũ cho chính nơi mình sống.</p><p>Việt Nam ba lần vô địch Đông Nam Á (2008, 2018, 2024). Giải mạnh nhất trong nước là V.League 1.</p>",
  "<p>Theo điều tra “Big Count” của FIFA năm 2006, thế giới có khoảng 265 triệu người chơi bóng đá có tổ chức, chưa kể hàng trăm triệu người đá phong trào. World Cup 2026 ở Mỹ – Canada – Mexico là kỳ đầu tiên có 48 đội. Kỳ 2030 đặt ở Maroc, Bồ Đào Nha, Tây Ban Nha, với ba trận mở màn ở Nam Mỹ để kỷ niệm 100 năm World Cup.</p>"
 ],
 "events": [
  [
   "World Cup (FIFA)",
   "4 năm một lần, tháng 6–7; kỳ tới 2030",
   "Maroc, Bồ Đào Nha, Tây Ban Nha",
   "đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ],
  [
   "UEFA Champions League",
   "tháng 9 đến chung kết cuối tháng 5",
   "các CLB mạnh nhất châu Âu",
   "tóm tắt trận trên kênh YouTube chính thức của UEFA; trực tiếp trên đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ],
  [
   "Ngoại hạng Anh (Premier League)",
   "tháng 8 đến tháng 5",
   "Anh",
   "kênh YouTube chính thức của giải (tóm tắt); trực tiếp trên đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ],
  [
   "ASEAN Cup (AFF Cup)",
   "2 năm một lần, thường cuối năm",
   "Đông Nam Á",
   "truyền hình quốc gia và đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ],
  [
   "V.League 1",
   "khoảng tháng 8 đến tháng 6 năm sau",
   "Việt Nam",
   "kênh của VPF và các đài có bản quyền"
  ]
 ]
};
