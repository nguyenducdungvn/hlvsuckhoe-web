/* Nội dung bài "Bóng ném cho người mới: bay qua vạch 6 mét" – khung ở js/guide.js, minh họa ở stage-bong-nem.js
   Viết 22/12/2026. Luật theo IHF (bản hiệu lực từ 1/7/2022). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-nem-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: sáu giây cuối ở Lille', t: [
    '<p>Ngày 7/8/2024, sân Pierre-Mauroy ở Lille chật kín người Pháp. Tứ kết Olympic, đội nhà dẫn Đức 29 – 28, có bóng trong tay, còn <b>sáu giây</b>. Chỉ cần giữ bóng là xong.</p><p>Họ chuyền hỏng. Sáu giây sau, Renārs Uščins của Đức ném vào lưới đúng lúc còi vang.' + C('sau', 'Xem sáu giây ấy') + '</p>',
    '<p>Pháp vừa xin hội ý để bàn cách giữ bóng. Rồi đường chuyền của Dika Mem đi lạc, Đức lao lên, Uščins gỡ hòa 29 – 29. Vào hiệp phụ, anh ghi bàn thứ 14 của riêng mình khi đồng hồ còn bốn giây, thủ môn Späth cản cú ném cuối của Pháp: 35 – 34.' + C('sau', 'Xem lại sáu giây') + '</p>',
    '<p>Ở bóng đá, dẫn một bàn và có bóng với sáu giây còn lại gần như là thắng. Ở bóng ném thì chưa. Bài này tìm xem điều gì trong luật khiến không ai được phép “giữ bóng cho hết giờ”.' + C('sau', 'Sáu giây cuối') + C('bi', 'Luật chơi tiêu cực') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: khoảng không phía trên vùng cấm', t: [
    '<p>Quanh khung thành có một vòng 6 mét, chỉ thủ môn được đặt chân xuống. Nhưng luật chỉ cấm <b>mặt sàn</b>. Người ném bật lên từ ngoài vạch, bay vào trong, ném, rồi mới rơi xuống. Mỗi bàn thắng là một lần bay.' + C('nhay', 'Xem nhảy ném') + '</p>',
    '<p>Nhìn chậm sẽ thấy người ném <b>chờ</b> trên không: thủ môn nhúc nhích trước, bóng mới rời tay. Ai chờ được lâu hơn nửa nhịp thì thắng.' + C('canh', 'Ném từ cánh') + '</p>',
    '<p>Môn này giữ được sự hào phóng: mỗi đội ghi khoảng ba mươi bàn, nên sai một lần không phải là hết. Nhưng cũng vì thế mà không ai được nghỉ, kể cả khi đang dẫn năm bàn.</p>'
  ] },
  blocks: {
    san: { title: 'Sân, bóng và bảy người', t: [
      '<ul><li>Sân <b>40 × 20 m</b>, hai khung thành rộng 3 m, cao 2 m.</li><li>Mỗi đội <b>7 người</b>, tính cả thủ môn. Thay người thoải mái, không cần xin.</li><li>Hai hiệp, mỗi hiệp 30 phút.</li><li>Bóng nhỏ, vừa bàn tay: nam trưởng thành 58 – 60 cm vòng, nữ 54 – 56 cm.</li></ul><p>' + C('d60', 'Xem đội hình trên sân') + '</p>',
      '<p>Sáu vị trí tấn công: hai <b>cánh</b> (CT, CP), ba người <b>tuyến hai</b> (HT, TT, HP) ném xa và tổ chức, và <b>pivot</b> (PV) đứng lẫn giữa hàng thủ đối phương, quay lưng về khung thành để chắn đường.' + C('nhay', 'Tuyến hai ném') + C('canh', 'Cánh ném') + '</p>',
      '<p>Vì được thay người tự do, nhiều đội có hẳn chuyên gia phòng ngự vào sân khi mất bóng rồi chạy ra khi đội tấn công. Có đội còn rút thủ môn, thêm người thứ bảy vào tấn công; mất bóng lúc đó thì đối phương chỉ việc ném vào lưới trống.' + C('phan', 'Hậu quả khi lùi chậm') + '</p>'
    ] },
    buoc: { title: 'Ba bước, ba giây', t: [
      '<p>Cầm bóng, bạn được đi <b>ba bước</b> và giữ <b>ba giây</b>. Sau đó phải chuyền, ném, hoặc đập bóng xuống sàn.</p><p>Bước thứ tư là mất bóng.' + C('buoc', 'Xem bốn bước') + '</p>',
      '<p>Mẹo của người giỏi: ba bước, đập bóng một lần, rồi ba bước nữa. Nhưng đã dẫn rồi cầm lại thì không được dẫn thêm lần hai. Bước đáp xuống khi bắt bóng trên không chưa bị tính.' + C('nhay', 'Ba bước rồi bật') + '</p>',
      '<p>Vì số bước cố định, nhịp chạy đà gần như ai cũng giống nhau: trái – phải – trái với người thuận tay phải. Hậu vệ giỏi nghe nhịp ấy để bước lên đúng lúc bước thứ ba. Người ném giỏi thì cố ý bật ở bước thứ hai để phá nhịp.' + C('nhay', 'Đếm từng bước') + '</p>'
    ] },
    vong: { title: 'Vòng 6 mét', t: [
      '<p>Chân chạm vạch 6 m <b>trước khi</b> bóng rời tay thì bàn thắng không tính.' + C('dam', 'Giẫm vòng') + C('nhay', 'Bay hợp lệ') + '</p><p>Hậu vệ cũng không được đứng trong vòng để chắn.</p>',
      '<p>Hậu vệ đứng trong vòng để cản một cú ném là lỗi nặng hơn: nếu cản mất cơ hội rõ ràng, đối phương được ném <b>7 mét</b>, giống phạt đền.' + C('bay7', 'Ném 7 mét') + '</p>',
      '<p>Pha đẹp nhất của môn này sinh ra từ đúng khe luật ấy: một người chuyền bóng bay <b>phía trên</b> vòng cấm, người khác nhảy vào bắt trên không rồi ném luôn trước khi chạm đất. Người Đức gọi là <i>kempa</i>, theo tên Bernhard Kempa, người làm nó nổi tiếng những năm 1950.</p>'
    ] },
    cham: { title: 'Va chạm và 2 phút', t: [
      '<p>Được dùng thân mình chắn trước mặt người cầm bóng. Không được kéo tay, ôm, đẩy từ phía sau hay xô người đang bay.</p><p>Phạm lỗi nặng thì ra ngoài <b>2 phút</b>, đội chơi thiếu người. Ba lần 2 phút là nghỉ luôn cả trận.' + C('bay7', 'Phạt 7 mét') + '</p>',
      '<p>Còi thổi liên tục không có nghĩa là trận đấu bạo lực. Hậu vệ cố ý phạm lỗi nhẹ từ phía trước để cắt nhịp tấn công, bóng được ném tự do ngay tại chỗ. Trọng tài phân biệt lỗi ấy với lỗi nguy hiểm bằng hướng va chạm.</p><p>Từ tháng 7/2022, ném trúng <b>đầu thủ môn</b> ở tình huống không có hậu vệ cản cũng bị 2 phút.' + C('nhay', 'Tình huống trống trải') + '</p>',
      '<p>Chơi thiếu người 2 phút ở trình độ cao thường mất khoảng một bàn. Vì thế đội đang thiếu người hay rút thủ môn để đủ sáu người tấn công, chấp nhận nguy cơ lưới trống. Đó là một phép tính, không phải liều lĩnh.</p>'
    ] },
    tieucuc: { title: 'Không được câu giờ', t: [
      '<p>Đang dẫn điểm mà chuyền qua chuyền lại, trọng tài sẽ <b>giơ tay</b>. Từ lúc đó đội có tối đa <b>bốn đường chuyền</b>. Không ném thì mất bóng.' + C('bi', 'Xem đếm ngược') + '</p>',
      '<p>Trước tháng 7/2022 con số là sáu. Rút còn bốn làm cuối trận gay cấn hơn: đội dẫn điểm vẫn phải tấn công thật. Chính vì vậy Pháp không thể chỉ đứng ôm bóng.' + C('sau', 'Pháp trong sáu giây cuối') + '</p>',
      '<p>Không có đồng hồ đếm công khai như bóng rổ, nên luật này dựa vào cảm nhận của trọng tài: tốc độ tấn công, có hướng tới khung thành không, có thay người chậm không. Đây là chỗ hay cãi nhau nhất.' + C('bi', 'Bốn đường chuyền') + '</p>'
    ] },
    thumon: { title: 'Thủ môn: người đoán', t: [
      '<p>Ở 100 km/h, bóng đi từ vạch 7 m tới khung thành trong <b>0,25 giây</b>. Thủ môn không kịp nhìn rồi mới cử động. Họ đoán.' + C('do', 'Bật lớp thời gian') + C('bay7', 'Ném 7 mét') + '</p>',
      '<p>Họ dùng cả tay lẫn chân, đứng dang rộng để người ném thấy khung thành nhỏ lại. Cản được khoảng <b>ba trong mười</b> cú ném đã là trận rất hay.' + C('canh', 'Khép góc ở cánh') + '</p>',
      '<p>Đoán không phải đoán mò. Thủ môn đọc khuỷu tay, vai, hướng chân bật, và thói quen của từng người ném đã xem trên băng hình. Người ném cũng biết điều đó, nên có cú ném rời tay ngược hẳn hướng thân mình.</p>'
    ] },
    antoan: { title: 'Muốn thử thì thử thế nào', t: [
      '<ul><li>Bắt đầu bằng ném trúng tường: 3 × 10 cú, tay cao hơn vai, bước chân đối diện lên trước.</li><li>Tập <b>rơi hai chân</b> trước khi tập bay xa.</li><li>Không cần đủ 14 người: 4 đấu 4 trên nửa sân bóng rổ là vui rồi.</li><li>Dùng bóng nhỏ, mềm. Không ném vào người không nhìn mình.</li></ul><p>' + C('nhay', 'Xem nhịp ba bước') + '</p>',
      '<p>Hai chỗ hay đau: <b>gối</b> (khi đổi hướng, khi rơi một chân) và <b>vai</b> tay ném. Tập rơi mềm, tập cơ quanh vai bằng dây chun ba buổi mỗi tuần, tăng số cú ném từ từ.</p><p>Bóng ném tay đất nện hay bãi biển mềm hơn nhiều cho người mới, và Việt Nam chơi bóng ném bãi biển rất giỏi.</p>',
      '<p>Bóng ném là một trong những môn đồng đội có tỉ lệ đứt dây chằng chéo trước cao, nhất là ở nữ trẻ. Chương trình khởi động thần kinh cơ (giữ thăng bằng, bật nhảy đáp đúng gối, đổi hướng) làm 15 phút mỗi buổi giảm chấn thương gối đáng kể trong nhiều thử nghiệm ở Na Uy và Đức. Đội trẻ nào cũng nên có.' + C('nhay', 'Nhìn lúc rơi xuống') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Vòng 6 m</b>: vùng chỉ thủ môn được chạm sàn.</li><li><b>Ném 7 m</b>: quả phạt đền.</li><li><b>Pivot</b>: người đứng giữa hàng thủ đối phương.</li><li><b>2 phút</b>: hình phạt ra ngoài.</li></ul>',
      '<ul><li><b>6–0, 5–1</b>: hai kiểu xếp hàng thủ.</li><li><b>Phản công nhanh</b>: ném dài cho cánh chạy trước.</li><li><b>Chơi tiêu cực</b>: câu giờ, chỉ còn bốn đường chuyền.</li></ul><p>' + C('d51', 'Xem 5–1') + '</p>',
      '<ul><li><b>Kempa</b>: bắt và ném trên không phía trên vòng cấm.</li><li><b>7 đấu 6</b>: bỏ thủ môn, thêm người tấn công.</li><li><b>Ném hông, ném xoáy</b>: ném dưới tay hậu vệ, hoặc cho bóng nảy đổi hướng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Cứ mỗi phút một bàn, tôi chưa kịp vỗ tay đã có bàn khác.', order: ['vong', 'san', 'buoc', 'tieucuc', 'cham', 'thumon', 'antoan', 'thuatngu'],
      notes: { vong: 'Trong mười phút đầu chỉ nhìn chân người ném và vạch 6 m. Bạn sẽ hiểu ngay vì sao người ta bay.', tieucuc: 'Thấy trọng tài giơ thẳng một tay là đếm to: bốn, ba, hai, một.' } },
    { id: 'hau-ve', name: 'Hậu vệ', icon: '🛡️', intro: 'Tôi không ghi bàn. Tôi làm người khác ghi bàn khó hơn.', order: ['cham', 'san', 'vong', 'thumon', 'buoc', 'tieucuc', 'antoan', 'thuatngu'],
      notes: { cham: 'Ngực đối diện ngực, tay ở phía tay ném của họ. Đến từ bên hông là 2 phút.', san: 'Tường 6–0 chỉ kín khi sáu người cùng dịch theo bóng. Một người đứng yên là có cửa.' } },
    { id: 'thu-mon', name: 'Thủ môn', icon: '🧤', intro: 'Bảy trên mười quả vào lưới, và người ta vẫn khen tôi bắt hay.', order: ['thumon', 'vong', 'tieucuc', 'buoc', 'cham', 'san', 'antoan', 'thuatngu'],
      notes: { thumon: 'Quên ngay quả vừa rồi. Quả kế tiếp đến sau ba mươi giây.', vong: 'Người bay càng sâu, khung thành sau lưng tôi càng rộng. Bước lên nửa mét là góc hẹp đi thấy rõ.' } },
    { id: 'giao-vien', name: 'Giáo viên thể dục', icon: '🏫', intro: 'Lớp 40 em, một nhà đa năng, một rổ bóng cũ.', order: ['antoan', 'buoc', 'vong', 'san', 'cham', 'tieucuc', 'thumon', 'thuatngu'],
      notes: { antoan: 'Chia bốn đội, sân nhỏ, bóng mềm, cấm va chạm. Luật ba bước là đủ để bắt đầu.', buoc: 'Cho các em hô to “một, hai, ba” khi chạy đà. Hai buổi sau không cần hô nữa.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi có một lần hội ý và sáu giây. Nói gì đây?', order: ['tieucuc', 'san', 'cham', 'vong', 'buoc', 'thumon', 'antoan', 'thuatngu'],
      notes: { tieucuc: 'Sáu giây cuối: chọn trước ai cầm bóng, ai là đường chuyền an toàn. Bàn thua của Pháp là một đường chuyền không ai chọn trước.', san: 'Thay người phòng ngự – tấn công được lợi ba bước chạy, mất ba bước khi bị phản công.' } }
  ],
  close: { title: 'Lời kết: trở lại Lille', verb: 'xem', t: [
    '<p>Người thua hôm ấy có Nikola Karabatić, được nhiều người coi là hay nhất lịch sử môn này. Đó là trận cuối cùng của ông. Không có cái kết đẹp nào được dành sẵn cho ai.' + C('sau', '▸ Xem lại sáu giây') + '</p>',
    '<p>Giờ bạn biết vì sao Pháp không thể đứng yên ôm bóng, và biết đếm bốn đường chuyền. Xem lại sáu giây cuối, tìm đường chuyền an toàn hơn cho họ.' + C('sau', '▸ Sáu giây, nhìn người trống') + '</p>',
    '<p>Câu hỏi ở đầu bài là vì sao dẫn một bàn, có bóng, còn sáu giây vẫn chưa thắng. Ba điều luật cùng trả lời: ba bước, ba giây, và cánh tay giơ lên của trọng tài. Không điều nào cho phép đứng yên.' + C('sau', '▸ Sáu giây cuối') + C('bi', '▸ Cánh tay giơ lên') + '</p>'
  ], challenge: [
    '<p>Đứng cách tường 6 m, chạy ba bước rồi ném trúng một tờ giấy dán ở góc cao. Mười quả trúng mấy?</p>',
    '<p>Xem một hiệp, ghi lại mỗi lần trọng tài giơ tay báo tiêu cực: đội tấn công ném được hay mất bóng?</p>',
    '<p>Quay chậm mười quả ném 7 m, ghi thủ môn cử động trước hay sau khi bóng rời tay. Bao nhiêu quả là đoán?</p>'
  ] },
  warn: '<p><b>Khi nào phải dừng</b></p><ul><li>Nghe “bụp” trong gối, gối sưng nhanh trong vài giờ: ngừng chơi, chườm lạnh, đi khám.</li><li>Bóng hoặc khuỷu tay trúng đầu rồi choáng, buồn nôn, nhìn mờ: ra sân ngay, không chơi lại trong ngày.</li><li>Đau vai kéo dài quá hai tuần khi ném: nghỉ ném và khám, đừng ném qua cơn đau.</li></ul>',
  next: [
    ['Bóng ném bãi biển', 'Bốn người, cát, và bàn xoay người được tính hai điểm.'],
    ['Khởi động 15 phút cứu đầu gối', 'Sáu động tác thăng bằng và đáp đất cho đội trẻ.'],
    ['Bóng ném xe lăn', 'Sáu người, cùng tinh thần, khác cách di chuyển.']
  ]
};
window.GUIDE.deep = {
  thumon: [
    ['Cơ chế: vì sao 7 mét là phải đoán', '<div class="calc">Bóng 100 km/h = 27,8 m/s.<br>Từ 7 m: 7 ÷ 27,8 = 0,25 s. Từ 9 m: 0,32 s.<br>Thủ môn bước lên 2,5 m: chỉ còn 4,5 ÷ 27,8 = 0,16 s.<br>Phản xạ nhìn đơn giản: khoảng 0,2 s, chưa kể thời gian đưa tay.</div><p>Bước lên làm mất thời gian nhưng thu hẹp góc. Khi đằng nào cũng không kịp nhìn, che được nhiều hơn là lựa chọn hợp lý.</p>'],
    ['Số liệu: một trận bóng ném đỉnh cao', '<table class="mini"><tr><th>Chỉ số</th><th>Cỡ điển hình</th></tr><tr><td>Bàn mỗi đội</td><td>25 – 35</td></tr><tr><td>Tỉ lệ ném vào</td><td>55 – 65%</td></tr><tr><td>Thủ môn cản</td><td>25 – 35%</td></tr><tr><td>Tốc độ ném nam</td><td>90 – 130 km/h</td></tr></table><p>Khoảng thường gặp ở giải lớn, làm tròn để dễ nhớ.</p>']
  ],
  san: [
    ['Lịch sử: từ sân cỏ 11 người vào nhà', '<p>Môn này được viết luật ở Đan Mạch và Đức quanh năm 1900 – 1920. Olympic Berlin 1936 chơi ngoài trời, 11 người trên sân bóng đá, cả trăm nghìn khán giả xem chung kết. Mùa đông Bắc Âu quá lạnh, người ta dời vào nhà, bớt còn 7 người, và bản trong nhà thắng thế từ Olympic Munich 1972.</p>']
  ],
  tieucuc: [
    ['Tranh luận: có nên thay cánh tay trọng tài bằng đồng hồ?', '<p class="debate"><b>Phía muốn đồng hồ:</b> bóng rổ có 24 giây, ai cũng thấy, khỏi cãi. <b>Phía giữ nguyên:</b> một đội tấn công kiên nhẫn suốt 40 giây vẫn có thể rất hay; đồng hồ sẽ ép ném vội. Hiện nay IHF giữ cách phán đoán, chỉ rút số đường chuyền để giảm vùng mờ.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Bóng ném là môn lớn ở <b>châu Âu</b>: Đan Mạch, Đức, Pháp, Na Uy, Tây Ban Nha, Hungary. Ở Đức, giải quốc nội có nhà thi đấu hơn mười nghìn người xem mỗi tuần. Ngoài châu Âu có Ai Cập, Hàn Quốc, Brazil.</p><p><b>Việt Nam</b> đang rất khá trong khu vực: tháng 11/2026, đội tuyển lấy cả 4 huy chương vàng giải Đông Nam Á ở Thái Lan, trong nhà lẫn bãi biển.</p>',
    '<p>Trong bốn huy chương vàng ấy, nam trong nhà thắng Philippines 35 – 31, nữ thắng chủ nhà Thái Lan 24 – 12. Bóng ném Việt Nam mạnh ở TP.HCM, Hà Nội, Bình Định, Quân đội; giải quốc gia thường có vé rẻ hoặc vào cửa tự do.</p>',
    '<p>Đan Mạch đang giữ chức vô địch thế giới nam, Na Uy giữ chức vô địch nữ. Hai nước cộng lại chỉ khoảng mười một triệu dân. Câu lạc bộ địa phương, nhà thi đấu ở từng thị trấn và chi phí thấp cho trẻ em giải thích nhiều hơn là gen cao lớn.</p>'
  ],
  events: [
    ['Giải vô địch thế giới nam', '13–31/1/2027', 'Đức (chung kết ở Cologne)', 'kênh YouTube của IHF; đài có bản quyền tại Việt Nam'],
    ['Champions League châu Âu, vòng bốn đội cuối', 'tháng 6 hằng năm', 'Cologne (nam), Budapest (nữ)', 'nền tảng trực tuyến của EHF'],
    ['Giải vô địch thế giới nữ', '30/11–19/12/2027', 'Hungary', 'kênh YouTube của IHF; đài có bản quyền'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia (xem danh sách môn khi công bố)', 'đài có bản quyền tại Việt Nam'],
    ['Giải vô địch quốc gia, giải bãi biển', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp; trang của Liên đoàn Bóng ném Việt Nam']
  ]
};
})();
