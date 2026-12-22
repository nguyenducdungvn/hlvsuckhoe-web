/* Nội dung bài "Breaking cho người mới" – khung ở js/guide.js, minh họa ở stage-breaking.js
   Viết 22/12/2026. Nagoya 2026 theo Sports Navi (Ủy ban Olympic Nhật); Paris 2024 theo Wikipedia; SEA Games 32 theo VietNamNet; BC One 2027 theo Red Bull. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'breaking-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chung kết ở Aichi, ba hiệp', t: [
    '<p>Aichi, Nhật Bản, 3/10/2026, chung kết Asiad. Hai người bước ra sàn tròn. Một bên là Shigekix của chủ nhà. Bên kia là Hongten, đàn anh người Hàn Quốc. Không ai biết trước DJ sẽ bật bài gì.' + C('aichi', 'Xem tỷ số') + '</p>',
    '<p>Shigekix thắng cả ba hiệp, 22 phiếu trên 27. Anh kể đã mất nửa năm để dựng những đoạn chưa ai thấy: đưa ra cú tủ trước, rồi khi mọi người tưởng đã biết hết, đổi sang một cấu trúc khác hẳn.' + C('aichi', 'Xem lại') + '</p>',
    '<p>Cùng ngày, em gái anh, Ayane, vào bán kết và <b>quên sạch bài</b> vì muốn thắng quá. Hai anh em, một ngày, hai đầu của cùng một nghề. Breaking là thứ bạn tập hàng nghìn giờ để rồi phải ứng biến trong ba mươi giây, với bản nhạc người khác chọn.' + C('dong', 'Khoảnh khắc đứng hình') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cú dừng', t: [
    '<p>Người ta hay nhớ những vòng xoay. Hãy thử nhìn chỗ khác: lúc họ <b>dừng</b>.' + C('dong', 'Xem đứng hình') + '</p>',
    '<p>Nhạc đang dồn, người đang quay, và đúng tiếng trống cuối cùng, cả cơ thể khựng lại trên một bàn tay. Nửa giây. Cả phòng cùng hít vào.' + C('khop', 'Dừng khớp trống') + '</p>',
    '<p>Môn này sinh ra ở Bronx, New York, đầu những năm 1970, trong những bữa tiệc khu phố. Trẻ con nhà nghèo chờ đúng đoạn nhạc chỉ còn trống, gọi là <b>break</b>, để nhảy ra giữa vòng tròn. Không ai có gì trong tay ngoài sàn nhà. Đến giờ, thứ đẹp nhất của nó vẫn là vòng tròn: ai vào giữa cũng được, và ai vào cũng phải là <b>chính mình</b>.</p>'
  ] },
  blocks: {
    bonphan: { title: 'Bốn phần của một lượt nhảy', t: [
      '<ul><li><b>Toprock</b>: nhảy đứng, để chào.</li><li><b>Footwork</b>: hai tay chống sàn, chân chạy vòng quanh.</li><li><b>Power move</b>: những cú xoay.</li><li><b>Freeze</b>: đứng hình.</li></ul><p>' + C('top', 'Toprock') + C('foot', 'Footwork') + C('xoay', 'Xoay') + C('dong', 'Đứng hình') + '</p>',
      '<p>Một lượt tử tế có đủ mở, thân và kết. Toprock cho biết bạn nghe thấy gì trong bản nhạc. Footwork cho thấy đôi chân. Power cho thấy sức. Freeze là dấu chấm câu. Lượt chỉ có xoay giống một bài văn toàn dấu chấm than.' + C('top', 'Bắt đầu từ đây') + '</p>',
      '<p>Chỗ khó nhất là <b>chỗ nối</b>. Từ đứng xuống sàn thế nào cho không giống ngồi phịch xuống? Từ vòng xoay ra footwork thế nào cho không hụt nhịp? Giám khảo và dân trong nghề nhìn chỗ nối nhiều hơn nhìn động tác.' + C('foot', 'Xem footwork') + '</p>'
    ] },
    nhac: { title: 'Nhạc: tiếng trống là ông chủ', t: [
      '<p>Đếm một tới tám cùng nhạc. Tiếng “bùm” ở một và ba, tiếng “chát” ở hai và bốn. Bước theo tiếng ấy.' + C('khop', 'Khớp') + '</p><p>Dừng đúng tiếng thì ai cũng thấy đã. Dừng lệch thì không ai biết vì sao mà vẫn thấy gờn gợn.' + C('lech', 'Lệch') + '</p>',
      '<p>Khi đấu, DJ chọn nhạc, người nhảy không được biết trước. Vì thế họ học cách nghe <b>cấu trúc</b>: cứ tám nhịp là một câu, cuối câu thường có một tiếng nhấn. Đoán được tiếng nhấn là có chỗ để đứng hình.</p>',
      '<p>Hình ở đây chạy nhịp 110 lần mỗi phút, chừng một nhịp trong 0,55 giây. Lệch 0,2 giây đã đủ để mắt thường khó chịu. Người giỏi cố ý trễ một chút rồi đuổi kịp, như ca sĩ nhả chữ. Khác nhau ở chỗ: họ <b>chọn</b> trễ.' + C('lech', 'Nghe chỗ trễ') + '</p>'
    ] },
    cham: { title: 'Chấm điểm: năm câu hỏi', t: [
      '<p>Hai người đấu, chín giám khảo. Mỗi hiệp, mỗi giám khảo chọn một người. Ai được nhiều phiếu hơn thì thắng hiệp ấy.</p><p>Họ hỏi năm câu: khéo không, phong phú không, sạch không, đúng nhạc không, có gì riêng không.' + C('cham', 'Tự chấm thử') + '</p>',
      '<p>Tên chính thức ở Paris 2024: kỹ thuật, vốn động tác, độ hoàn thành, tính nhạc, tính độc đáo. Mỗi tiêu chí nặng bằng nhau, <b>20%</b>. Vậy nên người xoay ít mà nghe nhạc hay vẫn có thể thắng.' + C('cham', 'Kéo thử') + '</p>',
      '<p>Chấm kiểu so sánh có cái hay: không có thang điểm cứng để ai cũng chạy theo một bài. Cái dở: hai người khác hẳn nhau thì so kiểu gì? Chín giám khảo hay chia phiếu 5 – 4, và khán giả hay la ó. Tỷ số Aichi ghi tổng phiếu cả trận: ba hiệp nhân chín người là 27 phiếu.' + C('aichi', '22 – 5') + '</p>'
    ] },
    luat: { title: 'Đấu tay đôi: phép tắc trong vòng tròn', t: [
      '<ul><li>Lần lượt từng người, mỗi lượt chừng 30 tới 60 giây.</li><li>Không chạm vào đối thủ.</li><li>Trêu chọc bằng điệu bộ thì được, xúc phạm thì không.</li><li>Xong trận thì ôm nhau hoặc đập tay.</li></ul>',
      '<p>“Trả bài” là phần vui nhất. Bạn vừa làm một cú, tôi vào làm lại cú ấy, hay hơn, rồi thêm một câu của mình. Lặp lại y nguyên của người khác gọi là <b>cắn</b> (biting), điều cấm kỵ nhất trong nghề.</p>',
      '<p>Ở Paris 2024, breaking lần đầu vào Olympic: Phil Wizard của Canada và Ami của Nhật lấy vàng. Los Angeles 2028 không có môn này. Người trong nghề chia hai phe, tiếc và nhẹ nhõm. Vòng tròn thì vẫn ở đó, vì nó chưa bao giờ cần huy chương để tồn tại.</p>'
    ] },
    tap: { title: 'Tập gì trong ba tháng đầu', t: [
      '<ol><li>Tháng một: ba bước toprock và đếm nhạc.</li><li>Tháng hai: <b>six-step</b>, sáu bước vòng quanh hai tay.</li><li>Tháng ba: một cú đứng hình thấp, gọi là <b>baby freeze</b>.</li></ol><p>Chưa đụng tới xoay.' + C('foot', 'Six-step') + '</p>',
      '<p>Mỗi buổi 45 phút: 10 phút làm nóng cổ tay, vai, cổ; 25 phút tập; 10 phút nhảy tự do, sai cũng nhảy. Phần cuối quan trọng nhất và hay bị bỏ nhất.</p>',
      '<p>Baby freeze: khuỷu tay tì vào hông, đầu chạm nhẹ sàn, trọng lượng dồn vào <b>hai bàn tay</b>, chứ đừng dồn vào cổ. Giữ được mười giây bằng tay mới nâng dần chân. Muốn học windmill hay xoay đầu thì phải có thầy, thảm, và một cái cổ đã tập khỏe từ trước.' + C('dong', 'Trọng lượng ở tay') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu: sàn nhà và đôi giày cũ', t: [
      '<ul><li>Sàn gỗ hoặc gạch phẳng, khô, rộng chừng 2 × 2 mét.</li><li>Giày đế bằng, đừng dày quá.</li><li>Quần dài che gối, áo dài tay cho đỡ rát.</li><li>Loa nhỏ và một danh sách nhạc funk.</li></ul>',
      '<p>Tìm nhóm (crew) gần nhà. Ở nhiều thành phố họ tập buổi tối trong công viên, nhà văn hóa. Tới, chào, ngồi xem một buổi, rồi hỏi: “Cho em tập chung được không?” Gần như không ai lắc đầu.</p>',
      '<p>Bao nhiêu tuổi thì muộn? Tay trống trong vòng tròn không hỏi giấy khai sinh. Ayumi của Nhật giành bạc ở Aichi 2026 khi đã ngoài bốn mươi. Người bắt đầu ở tuổi ba mươi, bốn mươi nên dành gấp đôi thời gian cho cổ tay và vai, và hoãn những cú rơi. Toprock và footwork đủ vui cho cả đời.' + C('top', 'Toprock') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>B-boy, b-girl</b>: người nhảy breaking.</li><li><b>Battle</b>: trận đấu tay đôi.</li><li><b>Cypher</b>: vòng tròn, ai vào nhảy cũng được.</li><li><b>Crew</b>: nhóm.</li></ul>',
      '<ul><li><b>Toprock, footwork, power, freeze</b>: bốn phần.' + C('xoay', 'Power') + '</li><li><b>Six-step</b>: bài footwork đầu tiên của mọi người.</li><li><b>Windmill</b>: cối xay gió, lăn vòng trên lưng và vai.</li></ul>',
      '<ul><li><b>Biting</b>: bắt chước nguyên động tác của người khác.</li><li><b>Set</b>: một lượt đã dựng sẵn.</li><li><b>Flow</b>: độ liền mạch giữa các phần.</li><li><b>WDSF</b>: liên đoàn quản lý breaking ở Asiad và Olympic.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người chưa nhảy bao giờ', icon: '🕺', intro: 'Tôi nhảy như cái tủ lạnh. Có hy vọng gì không?', order: ['nhac', 'tap', 'bonphan', 'batdau', 'luat', 'cham', 'thuatngu'],
      notes: { nhac: 'Vỗ tay đúng tiếng “chát” trong một bài là xong buổi đầu tiên.', tap: 'Ba bước toprock làm thật kỹ đẹp hơn mười bước làm vội.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '🧒', intro: 'Con tôi muốn quay bằng đầu. Tôi muốn ngất.', order: ['tap', 'batdau', 'luat', 'bonphan', 'nhac', 'cham', 'thuatngu'],
      notes: { tap: 'Hỏi thầy đúng một câu: bao lâu mới cho xoay đầu? Câu trả lời “khi cổ và vai đủ khỏe” là thầy tốt.', luat: 'Đứa trẻ học được cách thua, ôm đối thủ, rồi về tập tiếp. Món ấy hiếm.' } },
    { id: 'khan-gia', name: 'Khán giả', icon: '📺', intro: 'Cả hai đều ghê. Sao người kia thắng?', order: ['cham', 'nhac', 'bonphan', 'luat', 'tap', 'batdau', 'thuatngu'],
      notes: { cham: 'Tự bỏ phiếu ngay khi hiệp vừa xong, trước khi giám khảo giơ bảng. Bạn sẽ khá lên rất nhanh.', nhac: 'Tắt mắt một giây, nghe tiếng nhấn, rồi mở ra xem họ có đứng hình ở đó không.' } },
    { id: 'the-duc', name: 'Người từ thể dục dụng cụ', icon: '🤸', intro: 'Tôi trồng chuối một tay được. Vậy là tôi biết breaking rồi chứ?', order: ['nhac', 'bonphan', 'cham', 'tap', 'luat', 'batdau', 'thuatngu'],
      notes: { nhac: 'Bạn có sẵn sức. Cái thiếu là nhịp. Làm mọi thứ chậm lại một nửa và để nhạc dẫn.', bonphan: 'Bỏ thói quen duỗi mũi chân. Ở đây người ta thích một thân người có gai góc.' } },
    { id: 'lon-tuoi', name: 'Người ngoài bốn mươi', icon: '🎧', intro: 'Thời tôi có băng cát-xét và một tấm bìa các-tông.', order: ['batdau', 'nhac', 'tap', 'luat', 'bonphan', 'cham', 'thuatngu'],
      notes: { batdau: 'Hongten và Ayumi, hai người vào chung kết Asiad 2026, đều đã ngoài bốn mươi.', tap: 'Cổ tay là nơi than phiền đầu tiên. Tập chống đẩy trên nắm tay hoặc trên thanh cầm trước khi tập six-step dài.' } }
  ],
  close: { title: 'Lời kết: trở lại Aichi', verb: 'nhảy', t: [
    '<p>Chung kết nữ hôm ấy, Ayumi thua cả ba hiệp, không được phiếu nào. Chị nói chị đã nhảy theo cách của mình.' + C('aichi', '▸ Hai trận chung kết') + '</p>',
    '<p>Hongten thua, ôm Shigekix. Ayane quên bài ở bán kết, tới trận tranh huy chương đồng lại đem động tác mới ra thử. Không ai trong số họ về nhà rồi bỏ nhảy cả.</p>',
    '<p>Vòng tròn có một điều rất tử tế: nó luôn khép lại sau lưng bạn và mở ra cho người kế. Bật một bài có tiếng trống rõ, đếm tới tám. Ở nhịp thứ tám, <b>đứng lại</b>.' + C('khop', '▸ Nhịp thứ tám') + '</p>'
  ], challenge: [
    '<p>Nghe một bài bất kỳ, gõ ngón tay theo, tìm ra nhịp số 1 của mỗi câu tám. Tìm được là bạn đã nghe như người nhảy.</p>',
    '<p>Dùng bảng tự chấm: cho một người toàn xoay và một người toàn nhạc. Ai thắng khi năm tiêu chí nặng bằng nhau?</p>',
    '<p>Ngoài đời: học ba bước toprock, quay video 30 giây hôm nay và đúng ba tuần sau. Đặt hai video cạnh nhau.</p>'
  ] },
  warn: '<p><b>Giữ cái cổ và hai cổ tay</b></p><ul><li>Không tự học xoay đầu, windmill, nhào lộn trên sàn cứng. Tìm thầy và thảm.</li><li>Làm nóng cổ tay, vai, cổ ít nhất 10 phút.</li><li>Đau cổ, tê tay, chóng mặt sau một cú rơi thì dừng hẳn và đi khám.</li><li>Tập trên nền khô, dọn đồ quanh mình, để chừa chỗ cho đôi chân quét.</li></ul>',
  next: [
    ['Six-step từng bước', 'Sáu dấu chân, vẽ phấn lên sàn.'],
    ['Nghe nhạc funk', 'Mười bản để biết câu tám nằm ở đâu.'],
    ['Từ Bronx tới Hà Nội', 'Đoạn nhạc chỉ còn trống đã đi xa thế nào.']
  ]
};
window.GUIDE.deep = {
  cham: [
    ['Số liệu: hai trận chung kết Aichi 2026', '<table class="mini"><tr><td>Nam: Shigekix (Nhật) – Hongten (Hàn Quốc)</td><td>3 – 0, phiếu 22 – 5</td></tr><tr><td>Nữ: Royal (Trung Quốc) – Ayumi (Nhật)</td><td>3 – 0, phiếu 27 – 0</td></tr><tr><td>Bán kết nam: Shigekix – Issin</td><td>3 – 0, phiếu 26 – 1</td></tr></table>'],
    ['Tranh luận: breaking có nên là thể thao', '<p class="debate"><b>Phía có:</b> sàn tốt, thầy có lương, trẻ con có đường đi. <b>Phía không:</b> đặt thang điểm lên một nền văn hóa đường phố thì nó sẽ mòn bớt cá tính. Cả hai phía đều tới dự cùng một cypher sau giải. Có lẽ đó là câu trả lời.</p>']
  ],
  nhac: [
    ['Cơ chế: câu tám nhịp', '<div class="calc">110 nhịp mỗi phút → một nhịp 0,55 giây<br>một câu tám nhịp ≈ 4,4 giây<br>lượt 45 giây ≈ mười câu</div><p>Mười câu là đủ để kể một chuyện: hai câu chào, ba câu chân, ba câu xoay, hai câu kết.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Nhật Bản, Hàn Quốc, Trung Quốc, Mỹ, Pháp</b> và <b>Hà Lan</b>.</p>',
    '<p>Việt Nam có vàng SEA Games 32 năm 2023 ở nội dung nữ: Huỳnh Như, nghệ danh Shun, thắng đồng đội Nguyễn Thị Hồng Trâm (Tinie Rawk) trong một trận chung kết toàn Việt Nam.</p>',
    '<p>Hàn Quốc dẫn đầu thế giới từ đầu những năm 2000 vì nhà nước coi b-boy là một thứ xuất khẩu văn hóa. Nhật Bản đi đường khác: hàng nghìn lớp nhảy cho trẻ em, nên lứa nào cũng dày. Giải nhà nghề có tiếng nhất là Red Bull BC One; năm 2026 ở Toronto, Jet Leg của Ý và Syssy của Pháp vô địch. Lịch giải WDSF năm 2027 tôi chưa thấy công bố đủ nên không ghi ngày.</p>'
  ],
  events: [
    ['Red Bull BC One World Final', '23/10/2027', 'Cape Town, Nam Phi', 'phát trực tiếp trên Red Bull TV'],
    ['Giải vô địch thế giới WDSF', 'ngày 2027 chưa công bố', 'theo dõi worlddancesport.org', 'kênh YouTube của WDSF'],
    ['Cypher ở thành phố bạn', 'thường tối cuối tuần', 'công viên, nhà văn hóa', 'tới xem miễn phí, vỗ tay đúng nhịp']
  ]
};
})();
