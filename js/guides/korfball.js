/* Nội dung bài "Korfball cho người mới" – khung ở js/guide.js, minh họa ở stage-korfball.js
   Viết 22/12/2026. Lịch sử theo Wikipedia; luật theo IKF Rules of Korfball 2023; World Games 2025 theo The World Games; giải thế giới 2027 theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'korfball-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: thầy giáo và cái giỏ', t: [
    '<p>Amsterdam, năm <b>1902</b>. Thầy giáo Nico Broekhuysen cần một trò cho cả lớp, trai lẫn gái, chơi chung. Hè năm trước thầy học ở Thụy Điển một trò ném bóng vào vòng. Thầy đem về, thay cái vòng bằng <b>cái giỏ</b>, tiếng Hà Lan là korf.' + C('chaylen', 'Xem') + '</p>',
    '<p>Hồi ấy, con trai con gái chạy chung một sân là chuyện chưa ai quen. Thầy vẫn cho chạy.</p>',
    '<p>Hơn một trăm hai mươi năm sau, đây vẫn là môn đồng đội hiếm hoi mà luật bắt mỗi đội phải có <b>bốn nam, bốn nữ</b>. Không phải nội dung hỗn hợp làm thêm cho vui. Là chính nó.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không ai thắng một mình', t: [
    '<p>Môn này <b>cấm dẫn bóng, cấm chạy khi cầm bóng</b>. Nhận bóng thì phải đứng lại, rồi chuyền.' + C('khongdan', 'Xem') + ' Nên cả trận chỉ có một cách để đi tới: nhờ người khác.</p>',
    '<p>Giỏ cao <b>ba mét rưỡi</b>. Cao thế thì người cao hay thấp cũng phải ném vồng như nhau.</p>',
    '<p>Rồi cứ hai bàn, người tấn công đổi thành phòng thủ và ngược lại.' + C('doivung', 'Xem') + ' Không có ngôi sao chỉ biết ghi bàn. Tôi từng ước nhiều cuộc họp có luật này.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ul><li>Mỗi đội tám người: <b>bốn nam, bốn nữ</b>.</li><li>Ném bóng lọt giỏ đối phương, từ trên xuống: một điểm.</li><li>Không dẫn, không chạy với bóng, không va người.</li></ul>',
      '<p>Sân 40 × 20 mét, chia đôi. Mỗi nửa có bốn người đội này, bốn người đội kia. <b>Không ai được sang nửa bên kia</b>.' + C('doivung', 'Xem') + '</p>',
      '<p>Hai hiệp, mỗi hiệp 25 phút. Có bóng ở vùng tấn công thì phải ném trong 25 giây. Nam chỉ được kèm nam, nữ kèm nữ. Bóng cỡ số 5, y như bóng đá.</p>'
    ] },
    bikem: { title: 'Bị kèm thì không được ném', t: [
      '<p>Luật lạ nhất: người thủ đứng đúng chỗ thì bạn <b>không được ném</b>, dù bạn cao hơn hai đầu.' + C('bikem', 'Xem') + '</p>',
      '<p>Đúng chỗ là: ở <b>giữa</b> bạn và giỏ, trong <b>một tầm tay</b>, mặt nhìn bạn, và đang cố chắn.' + C('thoatkem', 'Xem cách thoát') + '</p>',
      '<p>Thiếu một trong bốn là bạn được ném. Vì vậy cả trận là chuyện chạy cho người kèm trễ nửa bước. Chiều cao mất gần hết giá trị. Người thấp ở Việt Nam đọc luật này nên thấy vui.</p>'
    ] },
    nem: { title: 'Ba cách ném', t: [
      '<ul><li><b>Chạy lên</b>: nhận bóng gần giỏ, hất bằng hai tay từ dưới.' + C('chaylen', 'Xem') + '</li><li><b>Ném xa</b>: hai tay đẩy bóng vồng từ 6, 7 mét.' + C('nemxa', 'Xem') + '</li><li><b>Phạt đền</b>: đứng cách cột 2,5 mét, không ai cản.' + C('phatden', 'Xem') + '</li></ul>',
      '<p>Không có bảng rổ. Ném lệch là bóng bay thẳng ra ngoài, nên phải <b>vồng và mềm</b>.</p>',
      '<p>Giỏ nằm cách vạch cuối chừng 6,7 mét, và người ta chơi được <b>cả phía sau giỏ</b>. Đội giỏi luôn có người đứng sau để nhặt bóng. Dân bóng rổ hay quên mất phía ấy.</p>'
    ] },
    chuyen: { title: 'Chuyền và chạy', t: [
      '<p>Nhận bóng: một chân làm trụ, chân kia được xoay. Rồi chuyền. <b>Chuyền xong thì chạy ngay</b>.' + C('khongdan', 'Xem') + '</p>',
      '<p>Đội hình hay gặp: một người đứng gần giỏ nhận bóng và trả ra, một người nhặt bóng, hai người chạy.</p>',
      '<p>Người đứng gần giỏ là quan trọng nhất và ghi bàn ít nhất. Bảng điểm không có cột cho họ. Huấn luyện viên thì có.</p>'
    ] },
    namnu: { title: 'Nam nữ chung đội, chơi sao cho hay', t: [
      '<p>Đừng “nhường các bạn nữ”. Luật đã sắp cho nam kèm nam, nữ kèm nữ rồi. Cứ <b>chuyền cho người trống</b>.</p>',
      '<p>Đội mới thường có tật: bốn nam chuyền cho nhau, bốn nữ đứng nhìn. Đối thủ chỉ cần kèm bốn người.</p>',
      '<p>Mẹo của thầy cô: trong mười phút đầu, bàn chỉ tính khi <b>cả tám người đã chạm bóng</b>. Sau vài buổi thì bỏ luật ấy đi, vì không cần nữa.</p>'
    ] },
    batdau: { title: 'Bắt đầu, khi chưa có sân nào', t: [
      '<p>Ở Việt Nam tôi chưa tìm thấy câu lạc bộ thường xuyên nào. Nhưng đồ nghề rất dễ: một cột, <b>một cái thúng thủng đáy</b>, một quả bóng số 5.</p>',
      '<p>Trẻ em hạ giỏ xuống 2,5 mét. Bốn đấu bốn, nửa sân bóng rổ, một giỏ. 25 phút là đủ một tiết thể dục.</p>',
      '<p>Dạy theo thứ tự: chuyền vòng tròn, hất hai tay, luật “bị kèm”, rồi mới đổi vùng. Đừng dạy hết trong một buổi. Người chưa từng chơi môn bóng nào học môn này nhanh nhất, vì không có tật dẫn bóng để bỏ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Korf</b>: cái giỏ.</li><li><b>Vùng</b>: nửa sân; có vùng tấn công, vùng phòng thủ.</li><li><b>Bị kèm</b> (defended): không được ném.' + C('bikem', 'Xem') + '</li></ul>',
      '<ul><li><b>Chạy lên rổ</b> (running-in shot): cú hất gần giỏ.</li><li><b>Phạt tự do</b>: đá phạt kiểu của môn này, ném trực tiếp hoặc chuyền.</li><li><b>Đổi vùng</b>: sau mỗi hai bàn.' + C('doivung', 'Xem') + '</li></ul>',
      '<ul><li><b>Feeder</b>: người đứng gần giỏ, trả bóng ra.</li><li><b>Rebounder</b>: người nhặt bóng dưới giỏ.</li><li><b>Beach korfball</b>: bản bãi biển, hai hiệp sáu phút.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi nhận bóng, tôi chạy. Cả sân đứng lại nhìn tôi.', order: ['luat', 'chuyen', 'nem', 'bikem', 'batdau', 'namnu', 'thuatngu'],
      notes: { luat: 'Nhận bóng thì đứng. Nói với chân mình ba lần.', bikem: 'Tôi hỏi “thế sao tôi không được ném?”. Mười lần. Rồi hiểu.' } },
    { id: 'giao-vien', name: 'Giáo viên', icon: '🏫', intro: 'Tiết đầu tiên không ai hỏi “con gái chơi được không thầy”.', order: ['batdau', 'namnu', 'luat', 'chuyen', 'bikem', 'nem', 'thuatngu'],
      notes: { batdau: 'Cái thúng mua ở chợ. Khoét đáy, buộc dây thép. Xong thiết bị.', namnu: 'Tôi bỏ câu “ưu tiên bạn nữ” từ hôm ấy.' } },
    { id: 'dan-bong-ro', name: 'Dân bóng rổ', icon: '🏀', intro: 'Bỏ dẫn bóng, bỏ bảng, bỏ lên rổ. Tôi còn lại gì? Hóa ra còn đồng đội.', order: ['bikem', 'nem', 'chuyen', 'luat', 'namnu', 'batdau', 'thuatngu'],
      notes: { nem: 'Không có bảng thì đừng ném căng.', bikem: 'Cao mà bị kèm đúng thì đứng nhìn thôi.' } },
    { id: 'hau-ve', name: 'Người phòng thủ', icon: '🛡️', intro: 'Tôi không cần cướp bóng. Tôi chỉ cần đứng đúng chỗ, và nó phải chuyền.', order: ['bikem', 'luat', 'chuyen', 'nem', 'namnu', 'batdau', 'thuatngu'],
      notes: { bikem: 'Một tầm tay. Xa hơn gang tay là thua.', chuyen: 'Nhìn bụng người chạy. Tay với mắt nói dối.' } },
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📣', intro: 'Tôi tưởng bóng rổ quên lắp bảng.', order: ['luat', 'bikem', 'nem', 'chuyen', 'namnu', 'batdau', 'thuatngu'],
      notes: { luat: 'Đếm bàn. Cứ hai bàn là cả sân đổi chỗ, đừng hoảng.', nem: 'Nghe không có tiếng bảng. Chỉ có tiếng rơi lọt.' } }
  ],
  close: { title: 'Lời kết: cái giỏ của thầy', verb: 'chơi', t: [
    '<p>Một cú hất hai tay, bóng vồng lên ba mét rưỡi, rơi lọt qua giỏ.' + C('chaylen', '▸ Hất') + '</p>',
    '<p>Thầy Broekhuysen không định phát minh một môn thể thao. Thầy chỉ có một lớp đông, một cái sân, và không muốn em nào ngồi ngoài.</p>',
    '<p>Nếu bạn cũng đang có một nhóm lộn xộn, cao thấp, nam nữ, khỏe yếu: đi mua cái thúng.</p>'
  ], challenge: [
    '<p>Bấm “Bị kèm” rồi “Thoát kèm”. Nói xem điều kiện nào trong bốn điều đã mất.</p>',
    '<p>Ném một quả bóng vồng vào giỏ đồ giặt đặt trên nóc tủ. Mười cú, đếm trúng.</p>',
    '<p>Đá bóng cuối tuần tới, thử mười phút luật “cả đội chạm bóng mới tính bàn”.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Cột giỏ phải có đế nặng hoặc chôn chắc. Không cho trẻ đu.</li><li>Không va người, không giật bóng trên tay. Nhìn trước khi lùi.</li><li>Khởi động cổ chân, gối: môn này đứng lại và xoay liên tục.</li></ul>',
  next: [
    ['Netball', 'Cũng không dẫn bóng, cũng chia vùng.'],
    ['Bóng rổ', 'Người anh em có bảng và biết dẫn bóng.'],
    ['Đĩa ném đồng đội', 'Cũng cầm đĩa thì phải đứng lại.']
  ]
};
window.GUIDE.deep = {
  bikem: [
    ['Bảng: bốn điều kiện của một người kèm đúng', '<table class="mini"><tr><td>1</td><td>gần cột hơn người ném</td></tr><tr><td>2</td><td>mặt hướng về người ném</td></tr><tr><td>3</td><td>trong một tầm tay</td></tr><tr><td>4</td><td>đang thật sự cố chắn bóng</td></tr></table><p>Đủ bốn mà vẫn ném thì mất bóng, kể cả khi bóng vào giỏ. Theo luật của Liên đoàn Korfball quốc tế, mục 6.3.</p>']
  ],
  nem: [
    ['Phép tính: phải vồng bao nhiêu', '<div class="calc">ném từ độ cao 2 m, cách cột 6 m, giỏ cao 3,5 m<br>góc 58° → cần chừng 8,8 m/giây, đỉnh bóng cao 4,8 m<br>góc 45° → cần chừng 8,9 m/giây, nhưng bóng vào giỏ rất xiên</div><p>Tính không có sức cản không khí. Ném vồng không hề tốn sức hơn, mà miệng giỏ lại “rộng” hơn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Hà Lan</b>, rồi Bỉ, Đài Loan. Có thi đấu ở World Games, đại hội của các môn ngoài Olympic.</p>',
    '<p>World Games 2025 ở Thành Đô: Hà Lan thắng Bỉ ở chung kết trong nhà, Đài Loan giành đồng. Ở bản bãi biển, Đài Loan thắng Hà Lan.</p>',
    '<p>Xem lần đầu: đừng nhìn bóng. Chọn một cặp người tấn công và người kèm, xem họ <b>giằng nhau nửa bước</b> suốt 25 giây.</p>'
  ],
  events: [
    ['Giải vô địch thế giới IKF 2027, 24 đội', '15–24/10/2027', 'Hà Lan, 12 thành phố; chung kết ở Ahoy, Rotterdam', 'kênh YouTube của IKF'],
    ['Giải vô địch quốc gia Hà Lan', 'mùa đông tới tháng 4, tháng 5', 'Hà Lan', 'trực tuyến'],
    ['World Games 2029', '19–29/7/2029', 'Karlsruhe, Đức', 'trang The World Games']
  ]
};
})();
