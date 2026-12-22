/* Nội dung bài "Dù lượn cho người mới: bay mà không có động cơ" – khung ở js/guide.js, minh họa ở stage-du-luon.js
   Viết 22/12/2026. Quy định trong nước theo Thông tư 06/2018/TT-BVHTTDL. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'du-luon-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: gần 10.000 mét, không oxy', t: [
    '<p>Ngày 14/2/2007, ở Manilla, nước Úc, Ewa Wiśnierska đang bay tập trước giải vô địch thế giới. Hai đám mây dông nhập lại, và hút chị lên. Lên mãi, tới khoảng <b>9.946 m</b>, cao hơn đỉnh Everest. Chị ngất đi. Băng phủ kín người và cánh dù.</p><p>Hơn nửa giờ sau chị tỉnh, tự lái dù đáp xuống, cách chỗ cất cánh khoảng 60 km. Người bay cùng ngày, anh He Zhongpin, không về được.' + C('dong', 'Xem đường bay ấy') + '</p>',
    '<p>Chuyện này không phải để dọa. Nó cho thấy một điều ít người mới tin: cánh dù mỏng ấy bay được <b>vì không khí đi lên</b>, và không khí có thể đi lên mạnh hơn bất cứ thứ gì phi công làm được. Cả nghề bay dù là học đọc không khí.' + C('dong', 'Trong mây dông') + C('nhiet', 'Cột khí hiền hơn') + '</p>',
    '<p>Có lúc không khí bốc lên khoảng 20 m/s, trong khi dù rơi chừng 1 m/s so với không khí. Cả khi lượn xoắn ốc để xuống nhanh, chị vẫn đi lên. Cách duy nhất chắc chắn an toàn với mây dông là <b>đã đáp xuống trước khi nó lớn</b>.' + C('dong', 'Xem lại') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ngồi trên ghế giữa trời', t: [
    '<p>Bạn chạy vài bước xuống dốc, chân hẫng, và mặt đất từ từ lùi xa. Không tiếng máy. Chỉ có gió, và đôi khi có một con chim ưng bay vòng cùng một cột khí với bạn.</p><p>Ở Mù Cang Chải tháng Chín, bên dưới là ruộng bậc thang vàng.' + C('thang', 'Bay thử một chuyến') + '</p>',
    '<p>Dù lượn gấp gọn vào một ba lô chừng 15 kg. Leo lên núi, trải ra, bay về. Không môn hàng không nào nhẹ và rẻ hơn thế.</p><p>Người bay giỏi không giỏi vì lái khéo, mà vì <b>đoán đúng</b>: chỗ nào đất nóng, đám mây nào đang lớn, con chim kia đang lên hay xuống.' + C('nhiet', 'Tìm cột khí') + '</p>',
    '<p>Kỷ lục bay đường trường là 609,9 km, do Sébastien Kayrouz lập ở Texas ngày 20/6/2021, hoàn toàn nhờ khí nóng bốc lên. Một ngày nắng, một mảnh vải, gần bằng đường chim bay từ Hà Nội tới Đà Nẵng.</p>'
  ] },
  blocks: {
    bay: { title: 'Dù bay bằng gì?', t: [
      '<p>Dù lượn <b>không phải dù nhảy</b>. Dù nhảy dùng để rơi chậm từ máy bay. Dù lượn là một cái cánh bằng vải, có những ô hứng gió phồng lên, và nó bay tới trước như máy bay giấy.</p><p>Nó luôn rơi từ từ so với không khí. Lặng gió, mỗi mét rơi đi được khoảng 9 m.' + C('thang', 'Bay về bãi') + '</p>',
      '<p>Muốn bay lâu thì tìm chỗ không khí đi lên nhanh hơn mức dù rơi: cột khí nóng trên đồng nắng, hoặc sườn núi đón gió.' + C('nhiet', 'Cột khí nóng') + C('suon', 'Sườn đón gió') + '</p>',
      '<p>Tỉ lệ lượn của dù phổ thông khoảng 9, dù thi đấu khoảng 11. Hình dạng cánh được giữ chỉ bằng áp suất khí hứng vào miệng ô phía trước, không có khung cứng nào. Đó là lý do nó gấp được vào ba lô, và cũng là lý do nó có thể cụp.' + C('cup1', 'Xem cụp cánh') + '</p>'
    ] },
    lai: { title: 'Lái bằng hai tay', t: [
      '<p>Mỗi tay cầm một dây phanh. Kéo bên nào rẽ bên đó. Kéo cả hai thì chậm lại. Thả ra thì nhanh lên.' + C('tha', 'Thả tay') + C('vua', 'Phanh nhẹ') + C('sau', 'Phanh sâu') + '</p><p>Kéo quá tay thì cánh <b>ngừng bay</b> và rơi. Đó là điều đầu tiên thầy dặn.' + C('qua', 'Xem kéo quá tay') + '</p>',
      '<p>Có hai tốc độ nên nhớ: tốc độ <b>rơi chậm nhất</b> (phanh nhẹ, để ở lâu trong khí lên) và tốc độ <b>đi xa nhất</b> (thả tay). Ngược gió thì phải đi nhanh hơn, đạp thanh tăng tốc, đổi lại cánh dễ cụp hơn.' + C('ga', 'Đạp tăng tốc') + '</p>',
      '<p>Kéo phanh tăng góc tới của cánh. Quá một góc giới hạn, luồng khí tách khỏi mặt trên và lực nâng sụt đột ngột: thất tốc. Nguy hiểm nhất không phải là lúc cánh sập mà là lúc nó bay lại, lao vọt tới trước. Vì thế bài tập này chỉ làm cao trên mặt hồ, có thuyền cứu hộ.' + C('qua', 'Thất tốc') + '</p>'
    ] },
    gio: { title: 'Gió quyết định hôm nay bay hay không', t: [
      '<p>Dù bay khoảng 38 km/h so với không khí. Gió ngược 40 km/h thì nhìn từ dưới đất, dù <b>bay lùi</b>.' + C('gio0', 'Lặng gió') + C('gio5.5', 'Gió 5,5 m/s') + C('gio11', 'Gió 11 m/s') + '</p><p>Ở Việt Nam, dù loại phổ thông chỉ được cất cánh khi gió từ 0 đến <b>5,5 m/s</b> (khoảng 20 km/h). Gió mạnh hơn thì ngồi uống trà, nói chuyện.</p>',
      '<p>Cất cánh luôn <b>ngược gió</b>. Gió nhẹ thổi thẳng vào dốc là đẹp nhất. Gió sau lưng, gió giật, gió ngang: không bay. Người bay lâu năm hay nói câu này: “Thà đứng dưới đất ước mình đang bay, còn hơn đang bay mà ước mình đứng dưới đất.”' + C('gio3', 'Gió 3 m/s') + '</p>',
      '<p>Phía khuất gió của núi có vùng khí chìm và xoáy, có thể lan ra xa hơn chiều cao ngọn núi nhiều lần. Mây cũng là đồng hồ: cụm mây nhỏ, đáy phẳng là trời tốt; mây cao hơn rộng và đang lớn nhanh là tín hiệu phải đáp.' + C('suon', 'Sườn núi và gió') + '</p>'
    ] },
    cup: { title: 'Cụp cánh: chuyện ai cũng hỏi', t: [
      '<p>Khí rối có thể làm một bên cánh xẹp xuống. Nghe đáng sợ, nhưng trên dù cho người mới, nó <b>thường tự phồng lại</b> sau vài giây.' + C('cup1', 'Cụp cánh khi còn cao') + '</p><p>Điều quyết định là <b>độ cao</b>. Cùng cú cụp đó mà sát đất thì không kịp.' + C('cup2', 'Cụp cánh sát đất') + '</p>',
      '<p>Phi công mang theo một chiếc <b>dù phụ</b>, ném ra khi cánh chính không cứu được. Nó cần chừng 120 – 180 m để mở kịp. Thế nên câu thần chú là: cao là an toàn.</p><p>Dù được xếp hạng từ EN A (hiền nhất, tự phục hồi) tới EN D (nhanh, khó tính). Người mới đi EN A.</p>',
      '<p>Kiểm định EN thử cụp cánh trong khí lặng với phi công kiểm định. Điểm A nói lên cánh phản ứng thế nào trong bài thử, không hứa điều gì về một buổi trưa nhiều khí rối. Tai nạn hay gặp ở người bay được vài năm rồi đổi lên cánh khó quá sớm.</p>'
    ] },
    antoan: { title: 'Rủi ro thật, nói thẳng', t: [
      '<p>Dù lượn là môn <b>nguy hiểm</b>, và bớt nguy hiểm đi nhiều nếu làm đúng. Phần lớn tai nạn xảy ra lúc <b>cất cánh và hạ cánh</b>, không phải lúc bay cao.</p><ul><li>Muốn thử: bay đôi với phi công có bằng, ở điểm bay được phép.</li><li>Hỏi bốn câu: bằng của phi công, dù phụ, bảo hiểm, gió hôm nay mấy m/s.</li><li>Mang giày cao cổ, mũ bảo hiểm; làm đúng lời phi công, nhất là chữ “chạy!”.</li><li>Phi công nói hôm nay không bay: cảm ơn và về.</li></ul>',
      '<p>Muốn tự bay thì đi học. Lớp cơ bản bắt đầu ở bãi tập thấp, chỉ học dựng cánh nhiều buổi liền. <b>Đừng mua dù cũ trên mạng rồi tự tập</b>: vải già đi vì nắng, dây co lại, mà mắt thường không thấy.</p>',
      '<p>Một nghiên cứu ở Đức về 283 ca tai nạn dù lượn: 181 ca xảy ra khi hạ cánh; chấn thương cột sống chiếm khoảng 35%, chân khoảng 41%. Ở Mỹ giai đoạn 1994 – 2010, ước tính khoảng 7 người thiệt mạng trên 10.000 phi công mỗi năm. Con số ấy cao hơn hầu hết môn thể thao phổ thông, và người quyết định bay nên biết.</p>'
    ] },
    luat: { title: 'Luật ở Việt Nam', t: [
      '<p>Không phải có núi là bay được. Vùng trời phải <b>xin phép</b> cơ quan quân đội, và điểm bay phải đủ điều kiện. Khách đi bay đôi không phải tự lo, nhưng nên hỏi điểm bay có phép hay chưa.</p>',
      '<p>Thông tư 06/2018 quy định: điểm cất cánh cao hơn bãi đáp ít nhất <b>70 m</b>; bãi cất cánh tối thiểu 15 × 10 m, bãi đáp 30 × 30 m; phải có dù phụ, mũ bảo hiểm, bộ đàm, máy đo độ cao hoặc định vị. Gió cho dù EN A, B là 0 – 5,5 m/s; cho dù cao cấp và thi đấu là 0 – 8,8 m/s.' + C('gio5.5', 'Bay ở mức 5,5 m/s') + '</p>',
      '<p>Phép bay do Cục Tác chiến (Bộ Tổng Tham mưu) cấp, và trước mỗi ngày bay phải báo trước cho đơn vị quản lý vùng trời. Máy bay không người lái có quy định riêng. Quy định có thể thay đổi: hãy xem văn bản mới nhất trước khi tổ chức bay.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bay đôi</b>: khách ngồi trước, phi công ngồi sau lái.</li><li><b>Cột khí nóng</b>: khối không khí ấm bốc lên từ mặt đất.</li><li><b>Dù phụ</b>: dù dự phòng, ném ra khi khẩn cấp.</li><li><b>Dây phanh</b>: hai dây lái cầm ở tay.</li></ul>',
      '<ul><li><b>Bay sườn</b>: ở trên cao nhờ gió hất lên theo sườn núi.</li><li><b>Tỉ lệ lượn</b>: đi được bao nhiêu mét khi rơi 1 m.</li><li><b>Cụp cánh</b>: một phần cánh xẹp vì khí rối.</li><li><b>Máy đo lên xuống</b> (vario): kêu tít tít khi đang lên.</li></ul>',
      '<ul><li><b>Thất tốc</b>: cánh mất lực nâng vì góc tới quá lớn.</li><li><b>EN A–D</b>: hạng kiểm định của cánh.</li><li><b>Bay đường trường</b> (XC): bay xa, nối nhiều cột khí.</li><li><b>Đáp chính xác</b>: môn thi đáp gót vào tâm bia, tính bằng xăng-ti-mét.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khach', name: 'Khách sắp bay đôi', icon: '🎒', intro: 'Tuần sau tôi đi Mù Cang Chải. Tôi sợ độ cao, mà lại rất muốn thử.', order: ['antoan', 'bay', 'gio', 'cup', 'lai', 'luat', 'thuatngu'],
      notes: { antoan: 'Sợ là bình thường. Nói với phi công, họ sẽ bay thẳng, không lượn gắt. Say xe thì ăn nhẹ trước.', gio: 'Chừa ra một ngày dự phòng. Trời không cho bay thì không ép được ai.' } },
    { id: 'hoc-vien', name: 'Học viên', icon: '🪂', intro: 'Tôi đã dựng cánh ở bãi tập hai tuần. Tôi muốn bay cao ngay.', order: ['lai', 'gio', 'cup', 'antoan', 'bay', 'luat', 'thuatngu'],
      notes: { lai: 'Hai tuần dựng cánh chưa phải là chậm. Người dựng cánh giỏi là người cất cánh không ngã.', cup: 'Tay giữ một chút lực trên dây phanh, để cảm thấy cánh nói gì. Buông tay hẳn khi khí rối là điếc.' } },
    { id: 'phi-cong', name: 'Phi công đường trường', icon: '🧭', intro: 'Tôi muốn ở trên trời sáu tiếng và đáp ở một tỉnh khác.', order: ['bay', 'gio', 'lai', 'cup', 'luat', 'antoan', 'thuatngu'],
      notes: { bay: 'Rời cột khí khi còn khỏe, đừng tham tới đáy mây. Đám mây tiếp theo mới là câu hỏi.', luat: 'Bay ra khỏi vùng được phép là hết đường xin lỗi. Xem bản đồ vùng trời trước, không phải sau.' } },
    { id: 'khi-tuong', name: 'Người đoán thời tiết', icon: '⛅', intro: 'Không khí vô hình. Tôi tìm nó qua mây, khói, cỏ và chim.', order: ['gio', 'bay', 'cup', 'antoan', 'lai', 'luat', 'thuatngu'],
      notes: { gio: 'Khói ở bãi đáp và cờ ở bãi cất cánh chỉ hai hướng khác nhau: có chuyện ở giữa. Chờ.', bay: 'Ruộng khô, mái tôn, sườn đá hướng nắng nóng trước; ao hồ và rừng nóng sau.' } },
    { id: 'nguoi-nha', name: 'Người nhà ở dưới đất', icon: '🏡', intro: 'Cuối tuần nào anh ấy cũng đi bay. Tôi muốn hiểu thật, đừng trấn an tôi.', order: ['antoan', 'cup', 'gio', 'luat', 'bay', 'lai', 'thuatngu'],
      notes: { antoan: 'Hãy hỏi “hôm nay có ai quyết định không bay không?”. Một nhóm biết bỏ chuyến là nhóm đáng tin.', cup: 'Hỏi thêm dù phụ gấp lại lần cuối khi nào. Mỗi năm một lần là câu trả lời tốt.' } }
  ],
  close: { title: 'Lời kết: xuống đất', verb: 'nhìn trời', t: [
    '<p>Ewa Wiśnierska sau đó vẫn bay trở lại. Còn điều bạn nên nhớ từ câu chuyện ấy không phải là con số 9.946 m, mà là hôm đó phần lớn phi công khác đã tránh được đám mây.' + C('dong', '▸ Xem lại đường bay') + '</p>',
    '<p>Bạn đã biết vì sao dù bay được, vì sao cao là an toàn, vì sao 5,5 m/s. Lần sau nhìn lên trời thấy cụm mây đáy phẳng, bạn sẽ biết dưới nó có một cột khí đang lên.' + C('nhiet', '▸ Vào cột khí') + C('dong', '▸ Khi mây quá lớn') + '</p>',
    '<p>Cùng một hiện tượng, không khí ấm đi lên, vừa là món quà vừa là cái bẫy, chỉ khác ở độ lớn. Nghề bay là biết mình đang ở đâu trên thang đo ấy, và chịu xuống khi còn xuống được.' + C('dong', '▸ Trở lại Manilla') + '</p>'
  ], challenge: [
    '<p>Trưa nắng, tìm một con chim đang lượn vòng không vỗ cánh. Đếm xem nó lên trong bao lâu, rồi nhìn xuống: bên dưới là gì?</p>',
    '<p>Trên sân minh họa, đặt gió 5,5 m/s và tìm cách về được bãi. Tay điều khiển nào giúp bạn đi xa hơn?</p>',
    '<p>Trong bảy ngày, mỗi sáng đoán gió lúc 14 giờ ở chỗ bạn, rồi so với dự báo và thực tế. Bao nhiêu ngày bạn sẽ được phép bay?</p>'
  ] },
  warn: '<p><b>Trước khi bay</b></p><ul><li>Đang mang thai, bệnh tim, động kinh, đau cột sống, mới mổ: không bay đôi khi chưa hỏi bác sĩ. Đã uống rượu bia: không bay.</li><li>Có ai ngã từ trên cao: đừng tháo dây, đừng kéo dậy, giữ yên đầu và lưng, gọi 115.</li><li>Dù vướng cây hay dây điện: không tự gỡ. Gần dây điện thì tránh xa và gọi điện lực.</li></ul>',
  next: [
    ['Những điểm bay dù lượn ở Việt Nam', 'Mùa nào, gió nào, cao bao nhiêu.'],
    ['Nhìn mây đoán trời', 'Tám đám mây và điều chúng báo trước.'],
    ['Đáp chính xác: môn thi tính từng xăng-ti-mét', 'Vì sao Đông Nam Á chơi hay môn này.']
  ]
};
window.GUIDE.deep = {
  bay: [
    ['Cơ chế: ngược gió thì đi được bao xa?', '<div class="calc">Tốc độ so với không khí 38 km/h ≈ 10,6 m/s, rơi ≈ 1,15 m/s.<br>Lặng gió: 10,6 ÷ 1,15 ≈ 9,2 m cho mỗi mét rơi.<br>Ngược gió 5,5 m/s: (10,6 − 5,5) ÷ 1,15 ≈ 4,4 m, còn chưa tới một nửa.<br>Ngược gió 11 m/s: âm, dù bay lùi.</div><p>Số của một cánh phổ thông, lấy tròn để minh họa.</p>'],
    ['Lịch sử: phát minh hai lần', '<p>Năm 1965, kỹ sư Mỹ David Barish bay thử một cánh vải ông làm cho chương trình vũ trụ, dọc các dốc trượt tuyết. Không mấy ai để ý. Tháng 6/1978, ba người nhảy dù ở Mieussy, nước Pháp (Jean-Claude Bétemps, André Bohn, Gérard Bosson) chán trả tiền máy bay, nên thử chạy từ sườn núi với dù của mình. Từ ngôi làng ấy, môn này lan ra khắp dãy Alps.</p>']
  ],
  cup: [
    ['Số liệu: cần cao bao nhiêu để thoát?', '<table class="mini"><tr><th>Tình huống</th><th>Độ cao thường cần</th></tr><tr><td>Cụp nhẹ một bên, dù EN A</td><td>vài chục mét</td></tr><tr><td>Ném dù phụ, mở trọn</td><td>khoảng 120–180 m</td></tr><tr><td>Mức thấp nhất dù phụ còn có thể giúp</td><td>khoảng 60 m</td></tr></table><p>Khoảng ước lượng từ tài liệu huấn luyện, thay đổi theo cánh, tải và lúc ném.</p>']
  ],
  antoan: [
    ['Tranh luận: bay đôi cho khách có nên siết chặt hơn?', '<p class="debate"><b>Siết chặt:</b> khách không đủ kiến thức để đánh giá, nên nhà nước phải kiểm tra bằng và thiết bị thường xuyên. <b>Để cộng đồng tự quản:</b> phi công địa phương hiểu gió hơn thanh tra, thủ tục nặng đẩy người ta sang bay chui. Hai phía gặp nhau ở một điểm: danh sách công khai phi công có bằng và điểm bay có phép, để khách tra được.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Dù lượn mạnh nhất quanh <b>dãy Alps</b>: Pháp, Thụy Sĩ, Áo, Đức, Ý, nơi có núi, cáp treo và đồng cỏ để đáp. Ngoài ra có Brazil, Colombia, Ấn Độ (Bir Billing), Nepal (Pokhara), Hàn Quốc.</p><p>Ở <b>Việt Nam</b>, nổi tiếng nhất là đèo Khau Phạ (Mù Cang Chải), mùa lúa chín cuối tháng 8 và tháng 9. Còn có Sơn Trà (Đà Nẵng) và nhiều điểm bay quanh Hà Nội.</p>',
    '<p>Ở Khau Phạ, điểm cất cánh cao khoảng 1.268 m, bãi đáp ở Lìm Mông chừng 740 m: chênh hơn 500 m. Festival “Bay trên mùa vàng” tổ chức hằng năm; năm 2026 khai mạc ngày 30/8. Việt Nam lần đầu dự thi dù lượn ở SEA Games 26 (2011).</p>',
    '<p>Vì sao Đông Nam Á mạnh ở môn đáp chính xác hơn là bay đường trường? Núi thấp, độ ẩm cao làm đáy mây thấp, vùng trời xin phép khó, nên bay xa ít có dịp tập. Đáp chính xác chỉ cần một quả đồi và một tấm bia. Đây là cách giải thích của người viết.</p>'
  ],
  events: [
    ['Giải vô địch thế giới đáp chính xác (FAI)', '13–21/2/2027', 'Pha Tak Suea, Nong Khai, Thái Lan (ngay bên sông Mê Kông)', 'xem tại chỗ; kênh YouTube “FAI Air Sports”'],
    ['Red Bull X-Alps', 'từ 13/6/2027, khoảng 12 ngày', 'xuyên dãy Alps, chỉ bay và đi bộ', 'redbullxalps.com có bản đồ theo dõi trực tiếp'],
    ['Giải vô địch thế giới bay đường trường (FAI)', '26/7–7/8/2027', 'Niš, Serbia', 'kênh YouTube “FAI Air Sports”; trang của ban tổ chức'],
    ['Bay trên mùa vàng', 'cuối tháng 8 đến tháng 9 hằng năm', 'đèo Khau Phạ, Mù Cang Chải', 'xem tại chỗ, miễn phí từ bãi đáp hoặc bên đường']
  ]
};
})();
