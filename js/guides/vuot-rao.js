/* Nội dung bài "Vượt rào và chạy chướng ngại cho người mới: từ thứ mười một" – khung ở js/guide.js, minh họa ở stage-vuot-rao.js
   Viết 22/12/2026. Chung kết 3.000 m chướng ngại Tokyo 2025 theo LetsRun; 100 m rào Paris 2024 theo World Athletics. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vuot-rao-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bàn chân trên mặt', t: [
    '<p>Tokyo, tháng 9/2025, vòng loại 3.000 mét chướng ngại. Geordie Beamish ngã ở vòng cuối, và bị một bàn chân <b>giẫm lên mặt</b>. Anh đứng dậy, chạy tiếp, về thứ hai.</p>',
    '<p>Hai ngày sau là chung kết. Chuông báo vòng cuối, anh đang <b>thứ mười một</b>. Phía trước có Soufiane El Bakkali, người đã thắng cả bốn giải lớn gần nhất.' + C('beamish', 'Xem đoạn cuối') + '</p>',
    '<p>Còn mười mét, Beamish bắt kịp. Hơn nhau bảy phần trăm giây. Anh nói về cú ngã hôm trước: "Tôi thật lòng nghĩ đó là một điều may." Bài này nói về những cái rào trên đường chạy, và những người học cách qua chúng mà không dừng lại.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không ai nhảy cả', t: [
    '<p>Người giỏi không nhảy qua rào. Họ <b>chạy qua</b> nó.' + C('sat', 'Xem') + '</p>',
    '<p>Nhìn cái đầu của họ từ xa: nó đi gần như một đường thẳng, như thể trên đường không có gì. Mọi thứ xảy ra ở dưới. Chân trước duỗi ra như lưỡi kéo mở, thân gập xuống ôm lấy nó, chân sau vòng ngang hông.</p>',
    '<p>Mười cái rào, mười lần y như nhau, cách nhau đúng ba bước. Tám người cạnh nhau làm cùng một động tác lệch nhau vài phần trăm giây, trông như <b>một con sóng</b> đi qua sân. Rồi có người chạm đầu gối vào rào, và con sóng vỡ ở chỗ ấy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Chạy trong làn của mình, qua đủ <b>mười rào</b>, về trước thì thắng. Đụng đổ rào <b>không bị loại</b>, chỉ chậm đi.</p>',
      '<ul><li>Nước rút có rào: nam 110 mét, nữ 100 mét.' + C('r110', 'Nam') + C('r100', 'Nữ') + '</li><li>Một vòng sân có rào: 400 mét, cả nam và nữ.' + C('r400', 'Xem') + '</li><li>3.000 mét chướng ngại: rào nặng và hố nước.' + C('r3000', 'Xem') + '</li></ul>',
      '<p>Bị loại khi cố ý đẩy rào, khi chân kéo lê <b>bên ngoài</b> rào và thấp hơn mặt rào, hoặc cản người ở làn bên cạnh. Ở chung kết nữ 100 mét rào Paris 2024, nhất và nhì cách nhau 0,01 giây: 12,33 và 12,34.</p>'
    ] },
    quarao: { title: 'Lướt hay bật', t: [
      '<p>Cùng một cái rào, hai cách qua.' + C('sat', 'Lướt sát') + C('cao', 'Bật cao') + '</p>',
      '<p>Ở trên không thì không ai đẩy bạn đi tới được. Nên bí quyết là <b>xuống đất sớm</b>. Giậm nhảy từ xa rào, đáp xuống gần rào, hông chỉ nhấc lên vừa đủ.</p>',
      '<p>Chân sau là phần khó nhất với người mới. Nó phải mở ra ngang hông như mở cánh cửa, gối dẫn trước, mũi chân kéo lên. Người tập đứng cạnh rào làm động tác ấy hàng nghìn lần <b>khi đang đi bộ</b>, trước khi được chạy.</p>'
    ] },
    babuoc: { title: 'Ba bước giữa hai rào', t: [
      '<p>Rào nam cách nhau 9,14 mét, rào nữ 8,50 mét.' + C('r110', 'Xem') + ' Ai cũng chạy <b>đúng ba bước</b>.</p>',
      '<p>Ba bước để luôn giậm bằng cùng một chân. Bốn bước thì phải biết giậm cả hai chân. Năm bước thì đã chậm rồi. Vì thế đường chạy này không hỏi bạn chạy nhanh bao nhiêu, mà hỏi <b>nhịp chân có nhanh</b> trong khoảng chật ấy không.</p>',
      '<p>Ở 400 mét rào thì khác: giữa hai rào là 35 mét. Đầu vòng người ta chạy mười ba, mười bốn bước. Mệt rồi bước ngắn lại, thành mười lăm, và phải đổi chân. Người thua thường không thua ở tốc độ, mà ở chỗ <b>tới rào sai chân</b>.</p>'
    ] },
    honuoc: { title: 'Hố nước', t: [
      '<p>Mỗi vòng một lần, bảy lần cả cuộc đua.' + C('dapra', 'Đạp lên rào') + C('bayqua', 'Bay thẳng') + '</p>',
      '<p>Rào ở đây là thanh gỗ nặng, không đổ. Sau nó là hố dài 3,66 mét, đáy <b>dốc lên</b>: nhảy càng xa càng cạn. Đạp lên thanh rào rồi phóng ra thì ướt một chân. Rơi sát rào thì ướt tới gối.</p>',
      '<p>Hai mươi tám rào và bảy hố nước, xen trong ba cây số chạy hết sức. Tới vòng cuối, chân nặng như đeo đá, và cái rào trông <b>cao hơn</b> lúc đầu. Nó vẫn đúng 91,4 xăng-ti-mét.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Ở nước rút: nhìn <b>cái đầu</b>. Đầu ai nhấp nhô ít là người ấy qua rào giỏi.' + C('sat', 'Xem') + '</p>',
      '<p>Ở 400 mét rào: nhìn từ rào thứ sáu trở đi. Ai phải bước vụn trước rào là đang gãy nhịp. Ở chướng ngại: nhìn người đứng <b>thứ năm tới thứ mười</b> khi còn một vòng.</p>',
      '<p>Beamish thích chạy cuối đoàn. Vòng cuối ở Tokyo anh chạy hết 57,16 giây. Khi El Bakkali dẫn ba mét ở rào cuối, ai cũng nhìn El Bakkali. Lần tới, hãy nhìn <b>phía sau</b> người ấy.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Rào đầu tiên là <b>một cái chổi đặt trên hai chồng sách</b>, cao hai mươi phân. Chạy qua nó, đừng nhảy.</p>',
      '<p>Đặt năm cái như thế, cách nhau sao cho bạn chạy được ba bước ở giữa. Bước ngắn thì đặt gần lại. Nhịp quan trọng hơn chiều cao.</p>',
      '<p>Rồi tập độ mở của hông: ngồi dưới sàn, một chân duỗi trước, một chân gập ngang sau, cúi người tới. Khó chịu là đúng chỗ rồi. Lên rào thật thì dùng loại <b>gãy đổ được</b> và có thầy. Ở Việt Nam, điền kinh có trong trường năng khiếu và câu lạc bộ ở hầu hết tỉnh thành.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hurdles</b>: chạy vượt rào.</li><li><b>Steeplechase</b>: chạy chướng ngại.' + C('r3000', 'Xem') + '</li><li><b>Water jump</b>: hố nước.' + C('dapra', 'Xem') + '</li></ul>',
      '<ul><li><b>Lead leg</b>: chân đi trước.</li><li><b>Trail leg</b>: chân kéo theo sau.</li><li><b>Three-step rhythm</b>: nhịp ba bước.</li></ul>',
      '<ul><li><b>Stutter</b>: bước vụn trước rào vì lệch nhịp.</li><li><b>Touchdown time</b>: giờ chạm đất sau mỗi rào, để đo nhịp.</li><li><b>Bell lap</b>: vòng cuối, có chuông.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'di-lam-lai', name: 'Người vừa đi làm lại sau ốm', icon: '🩹', intro: 'Nghỉ ba tháng. Ngày đầu quay lại đã vấp. Tôi đọc chuyện anh Beamish mấy lần.', order: ['xem', 'luat', 'quarao', 'honuoc', 'babuoc', 'batdau', 'thuatngu'],
      notes: { xem: 'Cuối đoàn cũng là một chỗ đứng. Miễn là còn trong đoàn.', luat: 'Đụng đổ rào không bị loại. Tôi cần biết điều đó trước khi bắt đầu.' } },
    { id: 'nhac-trong', name: 'Người chơi trống', icon: '🥁', intro: 'Ba bước, rào. Ba bước, rào. Tôi gõ theo được.', order: ['babuoc', 'quarao', 'xem', 'luat', 'honuoc', 'batdau', 'thuatngu'],
      notes: { babuoc: 'Mệt thì nhịp giãn ra. Đánh trống cũng vậy, tới bài cuối là biết.', quarao: 'Cái rào là phách mạnh. Nhấn quá thì trễ phách sau.' } },
    { id: 'co-giao-vien', name: 'Thầy dạy thể dục cấp hai', icon: '🏫', intro: 'Trường tôi có đúng hai cái rào gỉ. Cho tôi cách khác.', order: ['batdau', 'quarao', 'babuoc', 'luat', 'honuoc', 'xem', 'thuatngu'],
      notes: { batdau: 'Chổi và sách thì lớp nào cũng có. Mai thử luôn.', quarao: 'Dạy các em chạy qua, đừng dạy nhảy. Tôi dạy ngược mười năm rồi.' } },
    { id: 'thap-nguoi', name: 'Người thấp bé', icon: '📏', intro: 'Rào nam cao 106,7 xăng-ti-mét. Tôi cao một mét sáu hai.', order: ['luat', 'babuoc', 'honuoc', 'quarao', 'xem', 'batdau', 'thuatngu'],
      notes: { luat: '110 mét thì thôi. Nhưng 400 mét rào và chướng ngại thì còn chuyện để nói.', babuoc: 'Người ta ba bước, tôi bốn bước. Thế thì tôi học giậm bằng cả hai chân.' } },
    { id: 'so-nga', name: 'Người sợ ngã', icon: '🙈', intro: 'Tôi đứng trước cái rào thấp nhất và thấy mình dừng lại. Chân không chịu đi.', order: ['batdau', 'quarao', 'honuoc', 'xem', 'babuoc', 'luat', 'thuatngu'],
      notes: { batdau: 'Hai mươi phân thì đổ cũng chẳng sao. Bắt đầu ở chỗ đổ cũng chẳng sao.', honuoc: 'Biết trước là sẽ ướt thì lại đỡ sợ.' } }
  ],
  close: { title: 'Lời kết: trở lại rào cuối cùng', verb: 'xem', t: [
    '<p>Xem lại đoạn cuối ấy.' + C('beamish', '▸ Bảy phần trăm giây') + '</p>',
    '<p>Hai người qua cùng một cái rào. Một người đã thắng bốn giải lớn liền. Một người hai ngày trước còn nằm dưới đất, mặt có vết giày. Cái rào thì không biết gì về chuyện đó.</p>',
    '<p>Người chạy rào không mơ một con đường bằng phẳng. Họ đã đo sẵn: rào cao bao nhiêu, cách nhau mấy bước. Điều họ tập là <b>giữ nguyên nhịp của mình khi gặp nó</b>, qua vừa đủ cao, và chạm đất là chạy tiếp. Ngã thì đứng dậy. Đôi khi còn chạy nhanh hơn trước.' + C('sat', '▸ Lướt sát rào') + '</p>'
  ], challenge: [
    '<p>Chạy cả hai kiểu qua rào, nhìn đường nét đứt. Đo bằng mắt: hông nhấc cao hơn bao nhiêu lần?</p>',
    '<p>Đặt ba cái gối thành hàng trong nhà, chạy chậm qua với đúng ba bước ở giữa. Phải dời gối mấy lần mới vừa chân?</p>',
    '<p>Xem một trận 400 mét rào. Đếm số bước giữa hai rào của người dẫn đầu, ở đầu vòng và ở cuối vòng. Có đổi không?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Rào phải đặt <b>đúng chiều</b>: chân đế quay về phía người chạy tới, để đụng vào là đổ. Không chạy ngược qua rào.</li><li>Người mới dùng rào mềm hoặc vật nhẹ dễ đổ. Không dùng ghế, bàn, dây căng.</li><li>Khởi động kỹ hông, đùi sau, gân gót. Môn này hay làm rách cơ đùi sau.</li><li>Sân ướt thì nghỉ tập rào.</li><li>Ngã chống tay mà cổ tay sưng đau, hoặc đầu gối không duỗi được: dừng, chườm lạnh, đi khám.</li></ul>',
  next: [
    ['Chạy các cự ly', 'Khi trên đường không có gì cản.'],
    ['Nhảy xa', 'Cũng chạy đà đúng nhịp, rồi một lần giậm.'],
    ['Đi bộ thể thao', 'Môn ngược lại: cấm bay khỏi mặt đất.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: rào từng cự ly', '<table class="mini"><tr><th></th><th>Cao</th><th>Tới rào đầu</th><th>Giữa hai rào</th></tr><tr><td>Nam 110 m</td><td>106,7 cm</td><td>13,72 m</td><td>9,14 m</td></tr><tr><td>Nữ 100 m</td><td>83,8 cm</td><td>13 m</td><td>8,50 m</td></tr><tr><td>Nam 400 m</td><td>91,4 cm</td><td>45 m</td><td>35 m</td></tr><tr><td>Nữ 400 m</td><td>76,2 cm</td><td>45 m</td><td>35 m</td></tr></table>']
  ],
  quarao: [
    ['Tính thử: bay cao thêm thì mất bao nhiêu?', '<div class="calc">Hông nhấc 0,2 m: rơi xuống mất √(2 × 0,2 ÷ 9,8) ≈ 0,20 giây<br>Hông nhấc 0,45 m: rơi xuống mất √(2 × 0,45 ÷ 9,8) ≈ 0,30 giây<br>Cả lên lẫn xuống: 0,40 và 0,61 giây<br>Mười rào: chậm hơn chừng 2 giây</div><p>Hai giây ở 110 mét là cách nhau gần hai mươi mét. Độ cao là số giả định.</p>']
  ],
  xem: [
    ['Tranh luận: chạy cuối đoàn có phải là liều?', '<p class="debate"><b>Liều:</b> ở cuối dễ bị kẹt, dễ vấp người ngã, và nếu phía trước tăng tốc sớm thì không gỡ kịp. <b>Khôn:</b> đi sát mép trong, không ai chen, thấy hết mọi người, và để dành được cú rút cuối. Cách ấy chỉ đúng với người có cú rút thật sự nhanh. Beamish biết mình có.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Rào nước rút: <b>Mỹ, Jamaica, Pháp</b>. Rào 400 mét: Mỹ, Na Uy, Brazil, Hà Lan. Chướng ngại: <b>Kenya, Ethiopia, Maroc</b> và nay thêm New Zealand.</p>',
    '<p>Các nội dung này có trong mọi kỳ Olympic hiện đại từ rất sớm. Nữ chạy 3.000 mét chướng ngại thì mới từ Bắc Kinh 2008.</p>',
    '<p>Đây là chỗ mạnh của điền kinh Việt Nam. Ở SEA Games 33, Quách Thị Lan có vàng 400 mét rào nữ; Nguyễn Thị Oanh và Nguyễn Trung Cường có vàng 3.000 mét chướng ngại nữ và nam. Với Oanh, đó là tấm vàng SEA Games <b>thứ mười lăm</b>.</p>'
  ],
  events: [
    ['Diamond League', 'mỗi năm, khoảng tháng 5 tới tháng 9', 'nhiều thành phố', 'kênh của giải trên mạng'],
    ['Giải vô địch thế giới điền kinh', '11–19/9/2027', 'Bắc Kinh, Trung Quốc', 'đài có bản quyền; cùng múi giờ gần Việt Nam'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'các đài trong nước'],
    ['Olympic 2028', 'tháng 7/2028', 'sân Coliseum, Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
