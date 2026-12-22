/* Nội dung bài "Chạy địa hình cho người mới" – khung ở js/guide.js, minh họa ở stage-chay-dia-hinh.js
   Viết 22/12/2026. Hà Thị Hậu theo báo Lào Cai (5/2024) và VOV (11/2026); năng lượng theo Minetti 2002; lịch theo Vietnam Trail Series, Vietnamnet, Finishers. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'chay-dia-hinh-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: thiếu hai phân, thừa ba mươi phút', t: [
    '<p>Hà Thị Hậu, người Lào Cai, từng muốn làm cô giáo thể dục. Trường yêu cầu cao 1 mét 55. Chị thiếu <b>hai phân</b>. Chị lên Sa Pa dẫn khách đi bộ.' + C('sapa', 'Xem một đường núi') + '</p>',
    '<p>Mấy năm sau, sau dịch, thấy mình tăng cân, chị chạy lại. Tập chừng một tháng thì ghi tên giải 21 km ở Sa Pa. Chị về nhất, trước cả người đàn ông nhanh nhất ba mươi phút.' + C('doclen', 'Bí quyết ở con dốc') + '</p>',
    '<p>Từ đó chị vô địch 100 km ở Thái Lan, và tháng 11/2026 về thứ ba ở Ninh Hải, Trung Quốc: 100 km, leo gần 5.000 mét, 11 giờ 26 phút. Đo chiều cao thì cần cái thước. Đo một người chạy núi thì cần <b>con dốc</b>. Tin vui cho bạn: trên dốc, người giỏi cũng đi bộ.' + C('doclen', 'Đi bộ lên dốc') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: con đường không lặp lại', t: [
    '<p>Trên đường nhựa, bạn nhìn đồng hồ. Trên đường mòn, bạn nhìn chỗ đặt chân. Đầu óc không còn chỗ cho chuyện cơ quan.' + C('docbang', 'Chạy đoạn bằng') + '</p>',
    '<p>Năm giờ sáng, sương còn đọng trên lá dong, đèn đội đầu thành một chuỗi hạt sáng bò lên sườn núi. Người trước người sau không quen nhau mà cứ hỏi: “Ổn không?” Trong môn này, thấy người ngã thì dừng lại. Đó là luật, và cũng là <b>nếp</b>.</p>',
    '<p>Có một khoảnh khắc ai cũng nhớ: lên tới yên ngựa, gió thổi khô mồ hôi, thung lũng mở ra, và con đường bạn vừa đi chỉ còn là một sợi chỉ. Bạn không thắng ngọn núi. Ngọn núi cho bạn đi nhờ.</p>'
  ] },
  blocks: {
    khac: { title: 'Khác gì chạy đường nhựa', t: [
      '<ul><li>Đo bằng <b>giờ</b>, không đo bằng tốc độ.</li><li>Dốc lên thì đi bộ. Không ai cười.</li><li>Bước ngắn, nhấc chân cao hơn một chút.</li><li>Mắt nhìn trước 3 tới 5 mét, không nhìn mũi giày.</li></ul>',
      '<p>Mỗi bước rơi vào một chỗ khác, nên lực rải ra nhiều nhóm cơ, đỡ kiểu lặp y hệt mười nghìn lần. Đổi lại, cổ chân và cơ quanh hông phải làm việc liên tục. Người chạy đường nhựa giỏi vẫn mỏi lạ ở buổi đầu.' + C('docbang', 'Đường bằng') + '</p>',
      '<p>So thành tích giữa hai giải gần như vô nghĩa: cùng 21 km, một giải leo 300 mét, giải kia leo 1.500. Người ta quy đổi: cứ leo <b>100 mét</b> tính như chạy thêm <b>1 km</b> đường bằng.' + C('g21', '21 km Sa Pa') + C('g100', '100 km') + C('gutmb', 'UTMB') + '</p>'
    ] },
    len: { title: 'Lên dốc: hãy đi bộ cho giỏi', t: [
      '<p>Đi bước ngắn, gót hạ hẳn xuống, người hơi chồm tới. Dốc gắt thì chống hai tay lên đùi mà đẩy.' + C('doclen', 'Xem') + '</p><p>Vẫn nói được từng câu ngắn là đúng sức.</p>',
      '<p>Các nhà khoa học Ý đo trên máy chạy: lên dốc 20%, mỗi mét đường tốn năng lượng gấp <b>hơn hai lần rưỡi</b> đường bằng; dốc 45% thì gấp hơn năm lần. Cố chạy là đốt hết dầu ngay con dốc đầu.' + C('doclen', 'Xem đường cong') + '</p>',
      '<p>Cùng nghiên cứu ấy cho thấy đường mòn lên núi tiết kiệm nhất ở độ dốc chừng <b>20 đến 30%</b>. Thoải hơn thì đi vòng quá dài, gắt hơn thì mỗi mét quá đắt. Người vùng cao vạch đường mòn hàng trăm năm nay cũng quanh con số ấy, không cần máy đo.</p>'
    ] },
    xuong: { title: 'Xuống dốc: nơi đùi khóc', t: [
      '<p>Đừng ngả ra sau, đừng ghì gót. Bước thật ngắn, thật nhanh, gối luôn gập nhẹ, hai tay dang ra giữ thăng bằng.' + C('docxuong', 'Xem') + '</p>',
      '<p>Xuống dốc thoải là đoạn rẻ nhất: ở độ dốc 20%, mỗi mét chỉ tốn khoảng <b>một nửa</b> đường bằng. Nhưng xuống dốc gắt quá thì lại đắt dần, vì cơ phải làm phanh.' + C('docxuong', 'Đường cong') + '</p>',
      '<p>Cơ đùi vừa bị kéo dài vừa gồng, nên hôm sau đi cầu thang như ông cụ. Đau ấy thường nặng nhất ngày thứ hai và hết trong bốn, năm ngày. Cách phòng duy nhất: tập xuống dốc, ít một, từ nhiều tuần trước giải. Một buổi xuống dốc hôm nay bảo vệ đùi bạn trong vài tuần tới.</p>'
    ] },
    do: { title: 'Mang gì: nước, đèn, và cái còi', t: [
      '<ul><li>Giày đế gai, dài hơn chân nửa đốt ngón tay.</li><li>Nước: tối thiểu nửa lít cho mỗi giờ trời nóng.</li><li>Áo gió mỏng, điện thoại đầy pin, cái còi.</li><li>Đèn đội đầu nếu có khả năng về sau 5 giờ chiều.</li></ul>',
      '<p>Chạy dưới 90 phút chỉ cần nước. Lâu hơn thì ăn: chừng 30 đến 60 gam tinh bột mỗi giờ, tức một quả chuối và một cái kẹo dẻo. Ăn trước khi đói. Uống theo cơn khát, kèm chút muối nếu ra nhiều mồ hôi.</p>',
      '<p>Uống quá nhiều nước lọc trong nhiều giờ cũng nguy hiểm: muối trong máu loãng ra, đầu nhức, lú lẫn. Dấu hiệu dễ thấy là <b>tăng cân</b> trong lúc chạy và ngón tay sưng. Gậy chống giúp đùi trên giải dài, nhưng tập trước đã, vì gậy lạ tay là cây vấp.</p>'
    ] },
    tap: { title: 'Tám tuần tới giải 10 – 15 km', t: [
      '<p>Điều kiện: đang chạy được 30 phút liền trên đường bằng. Mỗi tuần ba buổi: một buổi nhẹ, một buổi dốc, một buổi dài đường mòn.</p>',
      '<ul><li>Tuần 1 – 3: buổi dài 60 – 75 phút, vừa đi vừa chạy.</li><li>Tuần 4 – 6: 90 – 120 phút, thêm dốc xuống.</li><li>Tuần 7: buổi dài nhất, bằng khoảng 80% thời gian dự kiến của giải.</li><li>Tuần 8: nghỉ bớt một nửa.</li></ul>',
      '<p>Ở thành phố không có núi? Cầu thang bộ và cầu vượt là núi của bạn: 20 phút lên xuống, tuần một lần. Thêm mười phút đứng một chân, nhón gót và bước bục. Cổ chân khỏe là thứ bảo hiểm rẻ nhất trên đường mòn.' + C('doclen', 'Dáng lên') + C('docxuong', 'Dáng xuống') + '</p>'
    ] },
    antoan: { title: 'Phép tắc trên núi', t: [
      '<ul><li>Báo cho một người biết bạn đi đường nào, về lúc mấy giờ.</li><li>Người lên dốc được ưu tiên.</li><li>Rác mang về hết, kể cả vỏ chuối.</li><li>Thấy người gặp nạn thì dừng.</li></ul>',
      '<p>Lạc thì đứng lại, đừng đi tiếp cho đỡ sốt ruột. Quay về chỗ cuối cùng còn thấy dấu đường. Ba hồi còi là tín hiệu cầu cứu. Trời sấm thì rời sống núi, tránh cây đơn độc. Mưa rừng làm suối dâng rất nhanh: nước ngang gối mà chảy xiết là không lội.</p>',
      '<p>Đường mòn là đường đi làm của bà con. Chạy qua bản thì đi chậm, chào, đừng quay phim vào nhà người ta. Đóng lại cái cổng tre mình vừa mở. Giải đi rồi thì con đường ở lại với người khác.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Trail</b>: đường mòn, chạy địa hình.</li><li><b>Độ leo tích lũy</b> (D+): cộng tất cả những đoạn lên.</li><li><b>CP</b>: trạm tiếp nước, có giờ đóng.</li></ul>',
      '<ul><li><b>Ultra</b>: dài hơn 42 km.</li><li><b>Km quy đổi</b> (km-effort): số km cộng D+ chia 100.' + C('g100', 'Tính thử') + '</li><li><b>Cut-off</b>: quá giờ là phải dừng.</li></ul>',
      '<ul><li><b>Power hiking</b>: đi bộ lên dốc có lực.' + C('doclen', 'Xem') + '</li><li><b>Singletrack</b>: đường chỉ vừa một người.</li><li><b>ITRA, UTMB Index</b>: điểm xếp hạng người chạy.</li><li><b>Running Stones</b>: “viên đá” tích lũy để được bốc thăm vào UTMB.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'chay-duong', name: 'Người chạy đường nhựa', icon: '🛣️', intro: 'Tôi chạy 5 phút một cây số. Ở đây tôi mất 14 phút và rất tự hào.', order: ['khac', 'len', 'xuong', 'do', 'tap', 'antoan', 'thuatngu'],
      notes: { khac: 'Cất đồng hồ tốc độ đi. Nhìn nhịp thở và giờ.', xuong: 'Chỗ bạn thua người bản địa nhiều nhất chính là xuống dốc.' } },
    { id: 'di-bo', name: 'Người mê đi bộ đường dài', icon: '🥾', intro: 'Tôi chỉ thích đi. Thỉnh thoảng đường đẹp quá thì chạy.', order: ['len', 'do', 'antoan', 'khac', 'xuong', 'tap', 'thuatngu'],
      notes: { len: 'Bạn đã có kỹ năng quý nhất của môn này. Người chạy phải học lại nó.', do: 'Đổi ba lô to lấy áo gùi nhỏ ôm sát, đồ còn một phần ba.' } },
    { id: 'nguoi-moi', name: 'Người ngồi văn phòng', icon: '💼', intro: 'Bạn rủ đi giải 10 km ở Mộc Châu. Tôi lỡ gật đầu.', order: ['tap', 'khac', 'do', 'len', 'xuong', 'antoan', 'thuatngu'],
      notes: { tap: 'Tám tuần là đủ nếu bạn đã chạy được nửa giờ. Chưa được thì cho mình mười sáu tuần.', khac: 'Đi bộ 60% quãng đường vẫn về đích trong giờ. Thật đấy.' } },
    { id: 'khan-gia', name: 'Người đi cổ vũ', icon: '📣', intro: 'Chồng tôi vào rừng lúc bốn giờ sáng. Tôi chờ ở đâu?', order: ['antoan', 'khac', 'do', 'tap', 'len', 'xuong', 'thuatngu'],
      notes: { antoan: 'Chờ ở trạm có đường xe vào. Mang áo khô, cháo nóng, và đừng hỏi “sao chậm thế”.', khac: 'Dự kiến giờ về: lấy km quy đổi nhân với 9 đến 12 phút cho người trung bình.' } },
    { id: 'khoa-hoc', name: 'Người thích con số', icon: '🧮', intro: 'Tôi muốn biết con dốc ấy tốn bao nhiêu bát cơm.', order: ['len', 'xuong', 'khac', 'do', 'tap', 'antoan', 'thuatngu'],
      notes: { len: 'Chạy trên đường bằng tốn khoảng 3,4 jun cho mỗi ký, mỗi mét. Dốc 45%: 18,9.', do: 'Quy ra gạo thì vui, nhưng đói trên núi là do hết đường trong cơ, chứ không phải hết mỡ.' } }
  ],
  close: { title: 'Lời kết: trở lại Sa Pa', verb: 'chạy', t: [
    '<p>Hai phân thiếu kia không ai trả lại cho chị Hậu. Chị cũng không cần nữa.' + C('sapa', '▸ Đường lên') + '</p>',
    '<p>Trên núi không có bục, không có vạch 1 mét 55. Chỉ có con dốc, và câu hỏi rất cũ: bước thêm một bước nữa được không? Phần lớn những lần tôi thấy người ta trả lời “được”, họ đang <b>đi bộ</b>.</p>',
    '<p>Chủ nhật này tìm một con đường đất. Nửa giờ đi, nửa giờ về. Dốc thì đi, bằng thì chạy, đẹp thì dừng lại nhìn. Vậy là bạn đã chạy địa hình rồi.' + C('docbang', '▸ Đoạn bằng') + '</p>'
  ], challenge: [
    '<p>Trên đường cong năng lượng, tìm độ dốc rẻ nhất. Nó nằm bên lên hay bên xuống?</p>',
    '<p>Lấy một giải bạn thích, tính km quy đổi: số km cộng độ leo chia 100. So với nửa marathon đường bằng.</p>',
    '<p>Ngoài đời: tìm một con dốc hai phút. Lần một chạy lên, lần hai đi bộ thật nhanh. So thời gian và nhịp thở. Nhiều người giật mình.</p>'
  ] },
  warn: '<p><b>Trước khi vào rừng</b></p><ul><li>Đừng chạy đường lạ một mình khi mưa, khi tối, hoặc khi điện thoại sắp hết pin.</li><li>Lú lẫn, nôn, ngừng ra mồ hôi khi trời nóng: đó là cấp cứu. Dừng, làm mát, gọi 115.</li><li>Trẹo cổ chân mà không đứng nổi bốn bước thì nghỉ và đi chụp phim.</li><li>Có bệnh tim, huyết áp, hoặc lâu không tập thì hỏi bác sĩ trước khi tập dốc.</li></ul>',
  next: [
    ['Chọn giày địa hình', 'Gai, độ rơi gót, và vì sao phải dài hơn nửa phân.'],
    ['Ăn uống cho 50 km', 'Dạ dày cũng phải tập.'],
    ['Gậy chống', 'Khi nào giúp, khi nào vướng.']
  ]
};
window.GUIDE.deep = {
  len: [
    ['Số liệu: năng lượng theo độ dốc', '<table class="mini"><tr><th>Độ dốc</th><th>Chạy, jun/kg/m</th></tr><tr><td>xuống 45%</td><td>3,9</td></tr><tr><td>xuống 20%</td><td>1,7</td></tr><tr><td>bằng</td><td>3,4</td></tr><tr><td>lên 45%</td><td>18,9</td></tr></table><p>Mười người chạy núi, đo trên máy chạy nghiêng. Minetti và cộng sự, 2002. Đường cong trên hình nối bằng công thức làm trơn mà nhóm ấy công bố.</p>']
  ],
  khac: [
    ['Cơ chế: km quy đổi', '<div class="calc">km quy đổi = km + độ leo tích lũy (m) ÷ 100<br>Ninh Hải 2026: 100,5 + 4.986 ÷ 100 ≈ 150<br>nửa marathon đường bằng: 21</div><p>Phép này bỏ qua đá, bùn, độ cao và trời tối. Dùng để ước lượng, đừng dùng để cãi nhau.</p>'],
    ['Tranh luận: có nên chạy ultra', '<p class="debate"><b>Phía mê:</b> đi bộ xen chạy cả ngày trong rừng là điều con người vốn làm được. <b>Phía can:</b> mất ngủ, ảo giác, cơ và thận chịu tải lớn. Sức khỏe không cần tới 100 km. Nếu bạn chạy vì sức khỏe, 10 tới 20 km đường mòn đã cho gần hết phần ngon.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Cái nôi là vùng <b>Alps</b>: Pháp, Ý, Thụy Sĩ. Ở châu Á, <b>Trung Quốc</b>, <b>Thái Lan</b>, <b>Nhật Bản</b> và <b>Việt Nam</b> rất sôi động.</p>',
    '<p>Tháng 1/2027, Đà Lạt có giải đầu tiên ở Việt Nam thuộc hệ thống UTMB, chạy qua LangBiang, Bidoup. Báo nước ngoài ghi khoảng 22.000 người Việt đã có điểm UTMB, 38% là nữ.</p>',
    '<p>Việt Nam có sẵn thứ mà nhiều nước phải đi tìm: đường mòn đang có người dùng, xuyên qua ruộng bậc thang và bản làng. Giải lâu năm nhất ở Sa Pa sống được nhờ điều đó. Mặt trái: một nghìn đôi giày trong một buổi sáng mưa có thể làm hỏng con đường đi làm của một bản. Hãy chọn giải có quỹ sửa đường và có người bản địa trong ban tổ chức.</p>'
  ],
  events: [
    ['Vietnam Highlands Trail by UTMB', '8 – 10/1/2027', 'Đà Lạt, Lâm Đồng', '5, 10, 20, 50 và 100 km; tới cổ vũ ở vạch đích'],
    ['Vietnam Trail Marathon', '16/1/2027', 'Mộc Châu', 'mùa hoa mận, có cự ly cho người mới'],
    ['UTMB Mont-Blanc', '22 – 28/8/2027 (dự kiến)', 'Chamonix, Pháp', 'phát trực tiếp miễn phí nhiều giờ trên kênh UTMB'],
    ['Vietnam Mountain Marathon', '23 – 26/9/2027', 'Sa Pa, Lào Cai', 'mùa lúa chín, giải của câu chuyện mở đầu']
  ]
};
})();
