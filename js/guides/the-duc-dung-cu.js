/* Nội dung bài "Thể dục dụng cụ cho người mới: khó cộng đẹp" – khung ở js/guide.js, minh họa ở stage-the-duc-dung-cu.js
   Viết 22/12/2026. Luật rút gọn theo Code of Points 2025 – 2028 của Liên đoàn Thể dục quốc tế. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'the-duc-dung-cu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người chờ tới lượt cuối', t: [
    '<p>Paris, 29/7/2024, chung kết đồng đội nam. Suốt buổi tối, một người đeo kính ngồi ở ghế đội Mỹ, không thi gì cả. Dụng cụ cuối cùng là ngựa vòng. Người cuối cùng của đội là anh: Stephen Nedoroscik.</p><p>Anh bỏ kính ra, đi tới con ngựa, và làm một bài duy nhất. <b>14,866</b>.' + C('paris', 'Xem lại') + '</p>',
    '<p>Đội Mỹ giành đồng, huy chương đồng đội nam đầu tiên của họ từ năm <b>2008</b>. Năm hôm sau, ở chung kết riêng ngựa vòng, anh lại giành đồng với 15,300. Cả sự nghiệp của anh chỉ có một dụng cụ.' + C('ngua', 'Ngựa vòng') + '</p>',
    '<p>Câu chuyện ấy chỉ có nghĩa khi hiểu cách cộng điểm: ở chung kết đồng đội, mỗi dụng cụ có ba người lên, và <b>cả ba điểm đều tính</b>. Không có điểm nào được bỏ đi. Một cú ngã ở lượt cuối là mất tất cả. Bài này đi từ chỗ đó.' + C('nga', 'Ngã trừ một điểm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: giấu đi cái khó', t: [
    '<p>Trong hầu hết các môn, người ta cho bạn thấy họ cố gắng tới đâu. Ở đây, để lộ cố gắng là <b>mất điểm</b>. Bài hay nhất là bài trông như không tốn sức.' + C('de', 'Một bài gọn') + '</p>',
    '<p>Khoảnh khắc đẹp nhất thường là lúc <b>đứng im</b>: hai chân cắm xuống thảm, không nhích. Cả khán đài thở ra cùng lúc.' + C('trung', 'Tiếp đất') + '</p>',
    '<p>Nhiều động tác mang tên người đầu tiên làm được ở giải lớn. Simone Biles có năm động tác mang tên mình. Tên trong bảng luật tồn tại lâu hơn kỷ lục, vì mỗi lần ai đó làm lại, trọng tài phải viết cái tên ấy ra.</p>'
  ] },
  blocks: {
    diem: { title: 'Điểm từ đâu ra', t: [
      '<p><b>Điểm = D + E.</b> D là độ khó, cộng dần lên. E là độ đẹp, bắt đầu từ 10 rồi trừ dần xuống.' + C('trung', 'Xem một bài') + '</p>',
      '<p>D cộng giá trị <b>8 động tác</b> khó nhất và các nhóm động tác bắt buộc. E trừ 0,1 cho lỗi nhỏ, 0,3 cho lỗi vừa, 0,5 cho lỗi lớn, <b>1,0 cho một cú ngã</b>. Thử làm giám khảo:' + C('nho', '−0,1') + C('vuaphai', '−0,3') + C('lon', '−0,5') + C('nga', '−1,0') + C('xoa', 'làm lại') + '</p>',
      '<p>Vì thế không còn điểm 10 tuyệt đối như Nadia Comăneci năm 1976. Hệ thống mở này dùng từ 2006. Bài khó quá thì E tụt, bài dễ quá thì D thấp. Từ 2025, nam và nữ đều tính 8 động tác (trước đó nam tính 10), để các bài gọn hơn và vận động viên đỡ quá tải.</p>'
    ] },
    dungcu: { title: 'Tám dụng cụ', t: [
      '<p>Nam sáu:' + C('san', 'sàn') + C('ngua', 'ngựa vòng') + C('vong', 'vòng treo') + C('chong', 'nhảy chống') + C('kep', 'xà kép') + C('don', 'xà đơn') + '</p><p>Nữ bốn:' + C('chong', 'nhảy chống') + C('lech', 'xà lệch') + C('cau', 'cầu') + C('san', 'sàn') + '</p>',
      '<p>Hai dụng cụ làm người ta sợ nhất là <b>ngựa vòng</b> của nam và <b>cầu thăng bằng</b> của nữ.' + C('cau', 'Rộng 10 cm') + ' Cả hai không cần sức nhiều bằng cần không run. Bảng xếp hạng đồng đội hay đổi chủ ở đúng hai chỗ này.</p>',
      '<p>Mỗi dụng cụ chọn một loại cơ thể. Vòng treo cần vai và ngực rất khỏe, chân nhẹ.' + C('vong', 'Vòng treo') + ' Ngựa vòng lại hợp với người tay dài, hông nhỏ. Vì vậy chuyên gia một dụng cụ như Nedoroscik mới có chỗ đứng: đội chỉ có năm người, giữ một ghế cho anh là một canh bạc có tính toán.</p>'
    ] },
    chon: { title: 'Bài khó hay bài chắc?', t: [
      '<p>Bấm thử ba bài:' + C('de', 'dễ') + C('trung', 'vừa') + C('kho', 'khó') + '. Bài khó có trần cao nhất, và hay kết thúc bằng cái mông chạm thảm.</p>',
      '<p>Chạy mỗi bài một nghìn lượt.' + C('nghin', 'Xem bảng') + ' Bài vừa có điểm trung bình cao nhất. Nhưng nếu chỉ thi <b>một lượt</b> và cần hơn bảy người khác, bài khó mới đưa bạn lên bục.</p>',
      '<p>Vì vậy cùng một người có thể mang hai bài khác nhau: bài chắc cho vòng loại và thi đồng đội, bài khó cho chung kết đơn môn. Khi bình luận viên nói “hôm nay cô ấy hạ độ khó”, đó thường là quyết định của huấn luyện viên sau khi nhìn bảng điểm của đối thủ.</p>'
    ] },
    xem: { title: 'Xem gì cho ra lỗi', t: [
      '<p>Nhìn ba chỗ: <b>mũi chân</b> có duỗi không, <b>hai gối</b> có sát nhau không, <b>tiếp đất</b> có bước không. Mỗi thứ sai là một lần trừ.' + C('nho', 'Lỗi nhỏ') + '</p>',
      '<p>Ở xà đơn và xà lệch, đếm những lần <b>buông tay bay qua xà</b>. Ở vòng treo, xem dây có đung đưa không. Ở sàn, xem chân có ra khỏi vạch không.' + C('don', 'Xà đơn') + '</p>',
      '<p>Luật chu kỳ này thưởng 0,1 cho cú tiếp đất đứng im với động tác xuống đủ khó ở nội dung nam, trừ ngựa vòng. Con số nhỏ, nhưng nó trả tiền cho điều khán giả thích nhất. Chung kết xà đơn ở Paris là ví dụ ngược: gần như ai cũng ngã, và người làm gọn nhất thắng.</p>'
    ] },
    doi: { title: 'Thi đồng đội và những luật ít ai kể', t: [
      '<p>Đội có <b>5 người</b>. Chung kết: mỗi dụng cụ 3 người lên, tính cả 3.' + C('paris', 'Lượt cuối cùng') + '</p><p>Ngoài đồng đội còn có toàn năng (một người thi hết) và chung kết từng dụng cụ.</p>',
      '<p>Mỗi nước chỉ được <b>hai người</b> vào mỗi chung kết cá nhân. Nên có lúc người đứng thứ tư vòng loại phải ngồi nhà vì hai đồng đội xếp trên. Tới Los Angeles 2028 có thêm nội dung <b>đồng đội nam nữ</b>.</p>',
      '<p>Đội được khiếu nại điểm D ngay sau khi điểm hiện lên, trong thời gian rất ngắn. Ở chung kết sàn nữ Paris, huy chương đồng đổi chủ vì một khiếu nại, rồi đổi lại vì tòa trọng tài cho rằng khiếu nại ấy nộp muộn bốn giây. Vụ việc còn kéo dài qua các tòa án sau đó.</p>'
    ] },
    batdau: { title: 'Cho trẻ, và cho người lớn', t: [
      '<p>Trẻ 4 – 6 tuổi học lộn, treo, giữ thăng bằng là nền tốt cho <b>mọi môn</b> về sau. Lớp tốt là lớp trẻ cười nhiều, và có nhiều nệm.</p><p>Người lớn bắt đầu được, với mục tiêu khác: treo xà, chống đẩy, trồng chuối dựa tường.</p>',
      '<ul><li>Tháng 1: lăn trước, lăn sau, treo xà 20 giây, giữ thân thẳng.</li><li>Tháng 2: trồng chuối dựa tường, chống xà kép.' + C('kep', 'Xà kép') + '</li><li>Tháng 3: bánh xe, lộn có thầy đỡ.</li></ul><p>Không tự tập lộn ngược trên nệm nhà.</p>',
      '<p>Tập từ nhỏ với cường độ cao có mặt trái: chấn thương sụn tăng trưởng ở cổ tay, rối loạn ăn uống, và ở một số nơi là bạo hành trong huấn luyện. Câu hỏi nên hỏi ở phòng tập: con tôi nói đau thì thầy làm gì? Phụ huynh có được vào xem không?</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>D-score, E-score</b>: điểm khó, điểm thực hiện.</li><li><b>Toàn năng</b>: một người thi hết các dụng cụ.</li><li><b>Stick</b>: tiếp đất đứng im.' + C('de', 'Xem') + '</li></ul>',
      '<ul><li><b>Giant</b>: vòng quay lớn trên xà.' + C('trung', 'Xem') + '</li><li><b>Release</b>: buông tay rồi bắt lại xà.</li><li><b>Dismount</b>: động tác xuống.</li><li><b>Salto</b>: lộn trên không.</li></ul>',
      '<ul><li><b>Tuck, pike, layout</b>: lộn ôm gối, gập thân, thẳng người.</li><li><b>Iron cross</b>: thế chữ thập trên vòng treo.' + C('vong', 'Vòng treo') + '</li><li><b>Code of Points</b>: bộ luật tính điểm, đổi bốn năm một lần.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Ai cũng bay, ai cũng giỏi. Sao người này 13 mà người kia 15?', order: ['diem', 'xem', 'dungcu', 'chon', 'doi', 'batdau', 'thuatngu'],
      notes: { diem: 'Điểm khó in sẵn trên TV trước khi họ nhảy lên. Tôi chỉ việc ngồi trừ điểm đẹp.', xem: 'Tôi chỉ nhìn chân lúc tiếp đất. Đúng được bảy phần rồi.' } },
    { id: 'giam-khao', name: 'Giám khảo', icon: '📝', intro: 'Tôi ghi ký hiệu nhanh như tốc ký, không được nhìn xuống giấy.', order: ['diem', 'xem', 'doi', 'dungcu', 'chon', 'batdau', 'thuatngu'],
      notes: { diem: 'Tôi không chấm hay hay dở. Tôi chỉ trừ.', doi: 'Khiếu nại chỉ được hỏi điểm khó. Điểm đẹp thì không ai được cãi.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi quyết định ai lên trước, ai lên sau, và ai không lên.', order: ['chon', 'doi', 'dungcu', 'diem', 'xem', 'batdau', 'thuatngu'],
      notes: { chon: 'Thi đồng đội, tôi mua sự chắc chắn. Chung kết đơn môn, tôi mua vé số.', doi: 'Người lên cuối phải là người ngủ được đêm trước.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con tôi trồng chuối từ ghế sofa. Tôi muốn cháu trồng chuối ở chỗ có nệm hơn.', order: ['batdau', 'dungcu', 'diem', 'xem', 'chon', 'doi', 'thuatngu'],
      notes: { batdau: 'Tôi chọn lớp cho phụ huynh ngồi xem. Lớp nào kéo rèm thì tôi đi về.', dungcu: 'Cháu thích xà đơn. Tôi thích cái hố xốp bên dưới xà đơn.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '🌀', intro: 'Một con lắc biết co chân. Môn này là chương mô-men động lượng, có nhạc nền.', order: ['dungcu', 'chon', 'xem', 'diem', 'doi', 'batdau', 'thuatngu'],
      notes: { dungcu: 'Trên xà đơn, chỗ thấp nhất là chỗ nặng nhất. Hai bàn tay chịu mấy lần cân nặng ở đó.', chon: 'Thêm một vòng lộn là thêm thời gian bay, hoặc co người chặt hơn. Không có cách thứ ba.' } }
  ],
  close: { title: 'Lời kết: trở lại con ngựa', verb: 'xem', t: [
    '<p>14,866 giờ không còn là một con số trống. Nó là điểm khó cộng điểm đẹp, không một lần chạm chân, không một lần khựng, sau cả một buổi tối ngồi chờ.' + C('paris', '▸ Lượt cuối') + '</p>',
    '<p>Người ta gọi anh là “anh ngựa vòng”. Các đội khác có người giỏi sáu dụng cụ. Đội Mỹ chọn một người giỏi đúng một, đặt vào đúng chỗ, đúng lúc.' + C('ngua', '▸ Ngựa vòng') + '</p>',
    '<p>Ở Việt Nam, Nguyễn Văn Khánh Phong cũng là chuyên gia một dụng cụ: vòng treo, á quân ASIAD 19 với 14,600 điểm. Đặng Ngọc Xuân Thiện chọn ngựa vòng. Khi không thể giỏi tất cả, giỏi thật sự một thứ là một chiến lược.' + C('vong', '▸ Vòng treo') + '</p>'
  ], challenge: [
    '<p>Bấm “Bài khó” cho tới khi tiếp đất được. Mất mấy lần? Rồi tưởng tượng bạn chỉ có một.</p>',
    '<p>Treo xà, duỗi thẳng người, mũi chân duỗi, hai gối sát nhau, 15 giây. Nhờ ai đó làm giám khảo và trừ điểm bạn.</p>',
    '<p>Xem một bài trên YouTube, tự trừ điểm E từ 10. Lệch với giám khảo dưới 0,5 là rất giỏi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự tập lộn, nhào, trồng chuối tự do khi không có người đỡ và nệm. Ngã đập cổ: giữ nguyên tư thế, gọi 115.</li><li>Trẻ đau cổ tay, đau gót kéo dài quá hai tuần: nghỉ tập và đi khám.</li><li>Kiểm tra xà treo ở nhà trước khi dùng. Loại kẹp khung cửa hay tuột.</li></ul>',
  next: [
    ['Treo xà mỗi ngày một phút', 'Bài tập rẻ nhất cho vai và lưng.'],
    ['Nhào lộn trên lưới', 'Cũng lộn, nhưng cao tám mét.'],
    ['Thể dục nhịp điệu', 'Vòng, bóng, chùy, lụa.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Số liệu: thang trừ điểm E', '<table class="mini"><tr><th>Lỗi</th><th>Trừ</th><th>Ví dụ</th></tr><tr><td>Nhỏ</td><td>0,1</td><td>mũi chân, gối hơi chùng, bước nhỏ</td></tr><tr><td>Vừa</td><td>0,3</td><td>tách chân rõ, bước dài</td></tr><tr><td>Lớn</td><td>0,5</td><td>sai tư thế nặng, suýt ngã</td></tr><tr><td>Ngã</td><td>1,0</td><td>rơi khỏi dụng cụ, chống tay xuống thảm</td></tr></table>']
  ],
  dungcu: [
    ['Cơ chế: hai bàn tay chịu bao nhiêu', '<div class="calc">Người 60 kg quay trên xà đơn từ thế trồng chuối, trọng tâm cách xà 1 m.<br>Xuống tới đáy, vận tốc: v² = 2 × 9,81 × 2 ≈ 39, v ≈ 6,3 m/s.<br>Lực ở tay: m × (g + v²/r) = 60 × (9,81 + 39) ≈ 2.940 N, gần 300 kg lực.</div><p>Bằng năm lần cân nặng, bỏ qua ma sát và việc co duỗi người. Vì vậy họ quấn da ở tay.</p>']
  ],
  chon: [
    ['Tranh luận: có nên trả thêm điểm cho cái khó?', '<p class="debate"><b>Phía muốn thưởng độ khó:</b> không thưởng thì chẳng ai mở ra cái mới, môn này sẽ đứng yên. <b>Phía muốn hạ bớt:</b> cuộc đua độ khó trả bằng khớp gối, cổ chân và cái cổ của người còn rất trẻ. Có động tác bị cấm hẳn, có động tác được cho điểm thấp để không ai muốn liều.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Nam: <b>Nhật Bản, Trung Quốc</b>, rồi Anh, Mỹ, Ukraina. Nữ: <b>Mỹ, Brazil, Ý</b>, Romania, Trung Quốc.</p><p><b>Việt Nam</b> có chỗ đứng ở từng dụng cụ: Nguyễn Văn Khánh Phong (vòng treo), Đặng Ngọc Xuân Thiện (ngựa vòng), Nguyễn Thị Quỳnh Như vừa thắng nhảy chống ở World Challenge Cup 2026 với 13,175 điểm.</p>',
    '<p>Philippines có Carlos Yulo, hai huy chương vàng ở Paris 2024, sàn và nhảy chống. Một phòng tập nhỏ ở Manila đủ để thay đổi cách cả khu vực nhìn môn này. SEA Games từ đó có một nhà vô địch Olympic trên sàn.</p>',
    '<p>Đội nam Nhật ở Paris lật ngược thế cờ trước Trung Quốc ở dụng cụ cuối cùng, xà đơn, sau một cú ngã của đối thủ. Muốn hiểu vì sao người ta nói “chưa xong xà đơn thì chưa xong”, hãy tìm xem lại chung kết ấy.</p>'
  ],
  events: [
    ['Vô địch thế giới', '29/9–8/10/2027 (dự kiến)', 'Thành Đô, Trung Quốc', 'đoạn hay trên kênh YouTube của FIG'],
    ['Cúp thế giới từng dụng cụ', 'từ tháng 2 tới tháng 4', 'mỗi chặng một thành phố', 'xem lịch và kết quả ở trang FIG'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · có thêm đồng đội nam nữ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
