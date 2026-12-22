/* Nội dung bài "Polo cho người mới" – khung ở js/guide.js, minh họa ở stage-polo.js
   Viết 22/12/2026. Chung kết Palermo 12/12/2026 theo Pololine, POLO+10 và Buenos Aires Herald; luật theo USPA, Snow Polo St. Moritz và Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'polo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: năm mươi mốt tuổi, cùng con trai', t: [
    '<p>Buenos Aires, 12/12/2026. Adolfo Cambiaso <b>51 tuổi</b>, ngồi trên lưng ngựa trước chừng mười sáu ngàn người. Bên cạnh ông là con trai Poroto và hai người cháu, Camilo và Bartolomé.</p><p>Đội nhà thắng <b>20 – 8</b>.' + C('palermo', 'Xem trận đấu') + '</p>',
    '<p>Lúc đầu không dễ. Hết hiệp một họ thua 1 – 2. Camilo ăn một gậy vào mặt, đứng dậy đánh tiếp, và ghi mười một bàn.' + C('palermo', 'Từng hiệp') + '</p>',
    '<p>Đó là giải Mở rộng Argentina lần thứ 133, và là lần vô địch thứ <b>hai mươi</b> của Cambiaso, bằng kỷ lục của Juan Carlos Harriott. Một người, hai mươi lần, và lần này có con đứng cạnh. Môn ấy là <b>polo</b>: bốn người, bốn con ngựa, một quả bóng, và một đường kẻ vô hình không ai được cắt qua.' + C('catngang', 'Đường kẻ đó') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ba mươi hai cái chân', t: [
    '<p>Tám con ngựa phi nước đại, bẻ lái cùng lúc, và không con nào đâm con nào. Mặt đất <b>rung</b>. Bạn nghe trước khi thấy.</p>',
    '<p>Rồi một cái gậy dài vung lên, một tiếng “cốc” gọn, và quả bóng bay qua đầu tất cả.</p>',
    '<p>Người ta hay nói con ngựa là bảy, tám phần của môn này. Bạn thấy điều đó ở lúc quay đầu: người chỉ hơi nghiêng vai, con ngựa đã hiểu, đã khựng lại, đã đổi chân. Hai sinh vật cùng đuổi một quả bóng, và chỉ một bên biết tỉ số.' + C('phanh', 'Ngựa dừng lại') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: bốn người, bốn con ngựa', t: [
      '<ul><li>Mỗi đội <b>4 người</b>.</li><li>Dùng gậy dài đánh bóng qua hai cột gôn.</li><li>Gậy chỉ được cầm <b>tay phải</b>.</li><li>Trận chia thành các hiệp 7 phút, gọi là <b>chukka</b>.</li></ul>',
      '<p>Cứ có bàn thắng là hai đội <b>đổi sân</b>, để gió và nắng không thiên vị ai.' + C('doichieu', 'Xem') + ' Trận có từ 4 tới 8 chukka. Gôn rộng 7,3 mét, không có xà.</p>',
      '<p>Mỗi hiệp người chơi đổi ngựa. Một con chạy tối đa hai hiệp, không liền nhau. Vì vậy một người chơi hạng cao mang tới sân cả một đàn. Đó là lý do thật khiến môn này đắt: không phải cái gậy, mà là <b>số chuồng</b>.</p>'
    ] },
    duongbong: { title: 'Đường bóng: luật quan trọng nhất', t: [
      '<p>Bóng lăn tới đâu, nó vẽ ra một <b>đường vô hình</b>. Ai đang chạy dọc đường ấy thì được ưu tiên. Cắt ngang trước mặt họ là lỗi nặng nhất.' + C('dunglan', 'Đúng làn') + C('catngang', 'Cắt ngang') + '</p>',
      '<p>Hãy nghĩ tới đường cao tốc. Nhập làn thì phải chạy song song, đủ xa, không bắt người ta phanh. Bóng đổi hướng là cả con đường đổi hướng.</p>',
      '<p>Luật này không phải để đẹp. Hai con ngựa, mỗi con chừng nửa tấn, đang chạy năm mươi cây số một giờ. Không con nào dừng được trong hai mươi mét. Gần như mọi cú thổi phạt trong polo đều là một phiên bản của câu: “anh vừa cắt mặt người ta”.' + C('phanh', 'Quãng dừng') + '</p>'
    ] },
    choi: { title: 'Phòng ngự: ép vai, móc gậy', t: [
      '<ul><li><b>Ép vai</b> (ride-off): cho ngựa mình tựa vào ngựa kia, đẩy nó ra khỏi đường bóng.' + C('epngua', 'Xem') + '</li><li><b>Móc gậy</b> (hook): chặn gậy đối thủ khi họ sắp đánh.' + C('moc', 'Xem') + '</li></ul>',
      '<p>Ép thì phải chạy gần song song, vai ngựa chạm vai ngựa. Đâm chéo là phạt. Móc thì phải ở cùng phía với cú đánh, và không được với gậy qua mình ngựa người ta.</p>',
      '<p>Vị trí ghi trên áo: <b>1</b> tấn công, <b>2</b> săn bóng, <b>3</b> cầm nhịp và thường giỏi nhất, <b>4</b> giữ nhà. Nhưng khi bóng đảo chiều, ai gần gôn nhất thì phải về, bất kể áo số mấy.</p>'
    ] },
    handicap: { title: 'Handicap: mỗi người một con số', t: [
      '<p>Mỗi người chơi được chấm từ <b>−2 tới 10</b>. Người mới là −2. Mười là hoàn hảo, cả thế giới chỉ có một nhúm.' + C('diem', 'Cộng thử') + '</p>',
      '<p>Cộng bốn người lại thành số của đội. Ở nhiều giải, đội yếu hơn được <b>cho trước</b> số bàn thắng theo chênh lệch. Nhờ vậy người mới có thể đứng cùng sân với người giỏi.</p>',
      '<p>Đội của Cambiaso ở Palermo 2026 có bốn người mười, tổng <b>40</b>, mức cao nhất có thể. Đối thủ là 33. Giải này không cho trước bàn nào.</p>'
    ] },
    ngua: { title: 'Con ngựa', t: [
      '<p>Người ta gọi là <i>pony</i>, nhưng nó là ngựa trưởng thành, nhỏ con và nhanh. Đuôi được tết lại để khỏi vướng gậy. Chân quấn băng.</p>',
      '<p>Nó phải làm ba việc khó: tăng tốc ngay, dừng ngay, và <b>không sợ</b> khi một con khác lao tới sát sườn. Dạy như vậy mất nhiều năm.</p>',
      '<p>Một câu nên hỏi khi xem bất cứ môn nào có con vật: nó có được nghỉ không? Polo giới hạn mỗi con hai hiệp cách quãng, và trọng tài cho dừng khi ngựa đau. Luật ấy tốt. Thực hiện tới đâu thì tùy từng sân, và bạn có quyền để ý.' + C('doichieu', 'Đổi ngựa, đổi sân') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu: thật lòng mà nói', t: [
      '<ul><li>Chúng tôi <b>chưa tìm thấy</b> câu lạc bộ polo nào ở Việt Nam.</li><li>Bước đầu tiên là học <b>cưỡi ngựa</b>. Ở Việt Nam có nơi dạy.</li><li>Muốn thử thật: Thái Lan, Malaysia có sân và lớp cho người mới.</li></ul>',
      '<p>Còn một cách rẻ hơn: <b>polo xe đạp</b>. Ba người mỗi đội, một sân xi măng, gậy tự chế, chân chạm đất thì phải ra ngoài một nhịp. Luật đơn giản, vui thật.</p>',
      '<p>Hoặc chỉ xem. Môn này có mặt ở SEA Games 2007, 2017, 2019, và từng ở Olympic từ 1900 tới 1936. Biết luật đường bóng là bạn đã hiểu hơn nửa khán đài.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Chukka</b>: hiệp 7 phút.</li><li><b>Mallet</b>: gậy. Đánh bằng <b>cạnh</b>, không bằng đầu mút.</li><li><b>Line of the ball</b>: đường bóng.' + C('dunglan', 'Xem') + '</li></ul>',
      '<ul><li><b>Ride-off</b>: ép vai.' + C('epngua', 'Xem') + '</li><li><b>Hook</b>: móc gậy.' + C('moc', 'Xem') + '</li><li><b>Throw-in</b>: trọng tài lăn bóng vào giữa hai hàng ngựa.</li></ul>',
      '<ul><li><b>Near side, off side</b>: bên trái, bên phải con ngựa.</li><li><b>Neck shot</b>: đánh bóng luồn dưới cổ ngựa.</li><li><b>Triple Crown</b>: ba giải lớn của Argentina: Tortugas, Hurlingham, Palermo.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới xem', icon: '👀', intro: 'Tôi tưởng môn này là để đội mũ đẹp. Rồi mặt đất rung.', order: ['luat', 'duongbong', 'choi', 'ngua', 'handicap', 'batdau', 'thuatngu'],
      notes: { luat: 'Đổi sân sau mỗi bàn. Tôi tưởng đội mình tự đánh vào lưới nhà.', duongbong: 'Hiểu đường bóng rồi thì tiếng còi nào cũng có lý.' } },
    { id: 'lai-xe', name: 'Người lái xe đường dài', icon: '🚚', intro: 'Đường bóng à? Đó là luật nhường đường. Tôi sống bằng nó.', order: ['duongbong', 'choi', 'luat', 'ngua', 'handicap', 'batdau', 'thuatngu'],
      notes: { duongbong: 'Tạt đầu xe là tạt đầu ngựa. Người bị tạt luôn là người gãy.', choi: 'Ép sát mà không va. Cái này khó hơn lái xe.' } },
    { id: 'nguoi-ngua', name: 'Người chăm ngựa', icon: '🐎', intro: 'Ai cũng nhìn quả bóng. Tôi nhìn bốn cái chân.', order: ['ngua', 'luat', 'duongbong', 'choi', 'handicap', 'batdau', 'thuatngu'],
      notes: { ngua: 'Sau hiệp đấu, dắt đi bộ, dội nước, sờ từng khớp. Rồi mới hỏi tỉ số.', luat: 'Mỗi con hai hiệp thôi. Tôi canh cái đó hơn canh đồng hồ.' } },
    { id: 'ky-su', name: 'Kỹ sư tò mò', icon: '🔧', intro: 'Nửa tấn, năm mươi cây số giờ, không có phanh đĩa.', order: ['duongbong', 'ngua', 'handicap', 'luat', 'choi', 'batdau', 'thuatngu'],
      notes: { duongbong: 'Quãng dừng tăng theo bình phương vận tốc. Luật sinh ra từ đó.', handicap: 'Một hệ số để người lệch trình vẫn đấu công bằng. Ước gì công ty tôi có.' } },
    { id: 'lam-cha', name: 'Người làm cha', icon: '👨‍👦', intro: 'Ông ấy chơi với con. Tôi xem trận này vì vậy.', order: ['handicap', 'choi', 'luat', 'duongbong', 'ngua', 'batdau', 'thuatngu'],
      notes: { handicap: 'Con ông cũng là mười. Có lúc ông phải nhường đường cho nó.', choi: 'Con đánh, cha chặn hậu. Ngày trước chắc ngược lại.' } }
  ],
  close: { title: 'Lời kết: trở lại Palermo', verb: 'nhường', t: [
    '<p>Hai mươi lần vô địch. Lần này, người mặc cùng màu áo, đứng cạnh ông, là con trai.' + C('palermo', '▸ Tỉ số') + '</p>',
    '<p>Trong polo, có một câu người ta hô suốt trận: <i>“Leave it!”</i>, để đó cho tôi. Người phía trước phải tin, bỏ quả bóng ngay dưới tay mình, và chạy lên tìm người để ép.</p>',
    '<p>Tôi hay nghĩ tới cảnh ấy. Người cha năm mươi mốt tuổi nghe tiếng con gọi phía sau, và <b>nhường đường bóng</b>.' + C('dunglan', '▸ Đường bóng') + '</p>'
  ], challenge: [
    '<p>Bấm “Cắt ngang”, rồi “Quãng dừng”. Bạn sẽ hiểu vì sao lỗi đó bị phạt nặng.</p>',
    '<p>Lần tới lái xe, để ý mọi lần nhập làn. Có ai phải phanh vì bạn không?</p>',
    '<p>Tuần này, để một người trẻ hơn làm việc bạn vẫn hay giành làm. Chạy lên phía trước, dọn đường cho họ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Học ngồi ngựa vững, ở nơi có người dạy, trước khi cầm bất cứ cây gậy nào.</li><li>Mũ bảo hiểm có che mặt, ủng cao, bó gối. Mũ đã va mạnh thì bỏ.</li><li>Đi xem: đứng sau hàng rào, dắt trẻ em. Ngựa phi không dừng kịp.</li><li>Không đứng sau lưng ngựa. Tới gần từ phía vai, nói một câu cho nó biết.</li></ul>',
  next: [
    ['Cưỡi ngựa', 'Bước đầu tiên, và có khi là bước đủ.'],
    ['Khúc côn cầu trên cỏ', 'Cây gậy, quả bóng, không cần chuồng.'],
    ['Nhường đường', 'Ở ngã tư, và ở nhà.']
  ]
};
window.GUIDE.deep = {
  duongbong: [
    ['Phép tính: con ngựa cần bao xa để dừng', '<div class="calc">50 km/giờ = 13,9 m/giây<br>giả sử ngựa hãm được 4 m/giây mỗi giây<br>quãng dừng = 13,9² ÷ (2 × 4) ≈ 24 m<br>người cưỡi nhận ra chậm nửa giây: thêm 7 m, tổng chừng 31 m</div><p>Ở 30 km/giờ, tổng chỉ còn chừng 13 m. Nhanh chưa tới gấp đôi mà cần hơn gấp đôi quãng đường. Sức hãm là giả định trên cỏ khô; cỏ ướt thì dài hơn.</p>']
  ],
  luat: [
    ['Số liệu: một sân trong sáu dòng', '<table class="mini"><tr><td>Sân</td><td>274 × 146 m, chừng 4 ha</td></tr><tr><td>Gôn</td><td>rộng 7,3 m</td></tr><tr><td>Người</td><td>4 mỗi đội</td></tr><tr><td>Chukka</td><td>7 phút, thêm tối đa 30 giây</td></tr><tr><td>Ngựa</td><td>tối đa 2 chukka, không liền nhau</td></tr><tr><td>Handicap</td><td>−2 tới 10</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Thủ đô của polo là <b>Argentina</b>. Kế đó là Anh, Mỹ, Ấn Độ, Pakistan. Sân cổ nhất còn dùng nằm ở <b>Manipur</b>, Ấn Độ, nơi người ta đã chơi đều đặn từ khoảng năm 1605.</p>',
    '<p>Đông Nam Á có Thái Lan, Malaysia, Brunei, Philippines, Indonesia. SEA Games 2027 ở Malaysia sẽ có polo: đội chủ nhà đang nhắm ba huy chương vàng ở ba nội dung, theo đài RTM.</p>',
    '<p>Chỉ xem một trận trong năm thì chọn chung kết <b>Palermo</b>, thường vào giữa tháng 12. Nhìn người không có bóng. Họ đang dọn đường, và họ quyết định trận đấu.</p>'
  ],
  events: [
    ['Mở rộng Argentina, chung kết', 'hằng năm vào khoảng giữa tháng 12; ngày 2027 chưa thấy công bố', 'Palermo, Buenos Aires', 'kênh của Hiệp hội Polo Argentina'],
    ['SEA Games 34, polo', '18 – 29/9/2027; ngày thi polo chưa thấy công bố', 'Malaysia', 'VTV; ba nội dung, có nội dung nữ'],
    ['Snow Polo St. Moritz', 'cuối tháng 1 hằng năm, trên mặt hồ đóng băng', 'Thụy Sĩ', 'xem đoạn cắt trên trang giải'],
    ['Xem lại Palermo 2026', '12/12/2026, 20 – 8', 'Buenos Aires', 'tìm “133 Abierto Argentino final”']
  ]
};
})();
