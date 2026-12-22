/* Nội dung bài "Tập đùi trước, bắp chân" – khung ở js/guide.js, minh họa ở stage-tap-dui.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-dui-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai mươi ba lần, một hơi', t: [
    '<p>Mùa hè 1992, ở Essen, Đức, hai người đàn ông bước tới cùng một giá tạ. Fred Hatfield gánh được nặng hơn: 855 pound, chừng 388 kg. Rồi tới phần hai: <b>525 pound, 238 kg</b>, ai làm được nhiều lần hơn?</p><p>Hatfield 11 lần. Tom Platz <b>23 lần</b>.' + C('essen', 'Đếm cùng họ') + '</p>',
    '<p>Cùng một động tác, hai thứ sức khác nhau. Hatfield là người gánh nặng nhất. Platz là người có đôi đùi nổi tiếng nhất làng thể hình. Người này thắng phần một, người kia thắng phần hai, và không ai trong họ squat nửa đường.' + C('essen', 'Phần hai') + C('squat', 'Squat, trọn đường') + '</p>',
    '<p>Bài này lo mặt trước của đôi chân: đùi trước và bắp chân. Mặt sau có bài riêng, <a href="tap-mong-cho-nguoi-moi.html">mông và đùi sau</a>, vì squat dù sâu tới đâu cũng gần như không làm đùi sau lớn lên. Đã có người đo.' + C('kubo', 'Xem số đo') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: khối cơ lớn nhất, bài trung thực nhất', t: [
    '<p>Đùi và mông là những khối cơ lớn nhất trên người. Tập chúng xong, bạn thở như vừa chạy cầu thang. Không ai giả vờ được ở bài này: <b>xuống được, và đứng lên được</b>, hoặc không.' + C('squat', 'Xuống, lên') + '</p>',
    '<p>Đôi chân khỏe là thứ bạn dùng mỗi ngày: lên cầu thang, bế con, đứng dậy khỏi ghế thấp. Người lớn tuổi mất tự lập thường bắt đầu từ lúc không còn đứng lên nổi bằng chân mình.</p>',
    '<p>Người thi thể hình thèm một đường cong gọi là “giọt nước”: đầu trong của đùi trước, phồng lên ngay trên gối. Nó có nhờ những lần gập gối sâu, lặp lại hàng nghìn lần, chứ không nhờ một bài bí mật nào.' + C('dadui', 'Chỉ khớp gối') + '</p>'
  ] },
  blocks: {
    co: { title: 'Đùi trước và bắp chân làm gì?', t: [
      '<ul><li><b>Đùi trước</b>: duỗi thẳng gối.' + C('dadui', '▶') + '</li><li><b>Đùi trong</b>: khép chân, giúp đứng lên khi ngồi sâu.</li><li><b>Bắp chân</b>: nhón gót.' + C('nhongot', '▶') + '</li></ul>',
      '<p>Đùi trước có bốn cơ. Ba cơ chỉ lo khớp gối. Cơ thứ tư, <b>cơ thẳng đùi</b>, vắt cả qua hông, nên khi squat một đầu dài ra thì đầu kia ngắn lại, gần như hòa. Muốn tập riêng nó thì phải có bài đá đùi.' + C('dadui', 'Đá đùi máy') + '</p>',
      '<p>Bắp chân có hai tầng. Tầng ngoài là cơ bụng chân, bám lên trên khớp gối, nên gối gập là nó chùng. Tầng trong là cơ dép, chỉ qua cổ chân. Cấu tạo ấy đoán trước được kết quả thí nghiệm nhón đứng và nhón ngồi ở phần dưới.</p>'
    ] },
    bai: { title: 'Năm bài, chọn ba', t: [
      '<ul><li><b>Squat</b>: bài chính.' + C('squat', '▶') + '</li><li><b>Đạp đùi</b>: có ghế đỡ lưng.' + C('dapdui', '▶') + '</li><li><b>Chùng chân trước sau</b>: ở nhà cũng làm được.' + C('buocchung', '▶') + '</li><li><b>Đá đùi máy</b>.' + C('dadui', '▶') + '</li><li><b>Nhón gót đứng</b>.' + C('nhongot', '▶') + '</li></ul>',
      '<p>Một buổi gọn: squat 3 hiệp, đạp đùi hoặc chùng chân 3 hiệp, nhón gót 3 hiệp. Còn sức thì thêm hai hiệp đá đùi cuối buổi. Squat đứng đầu vì nó cần đầu óc tỉnh nhất.' + C('squat', 'Đầu buổi') + C('dadui', 'Cuối buổi') + '</p>',
      '<p>Không squat được với thanh đòn thì sao? Cơ đùi trước không biết đó là squat, đạp đùi hay máy hack. Nó biết gối đã gập sâu bao nhiêu và gắng tới đâu. Squat cho thêm thăng bằng và sức toàn thân. Đó là lý do nó đứng đầu, không phải vì nó không thay được.</p>'
    ] },
    kythuat: { title: 'Ngồi xuống giữa hai gót', t: [
      '<ol><li>Chân rộng bằng vai, mũi chân hơi xòe.</li><li>Hít vào, gồng bụng.</li><li>Ngồi xuống <b>giữa hai gót chân</b>, gối đi theo hướng mũi chân.</li><li>Cả bàn chân đạp sàn, đứng lên.</li></ol>' + C('squat', 'Xem') + '<p>Chưa quen thì ôm một quả tạ trước ngực.</p>',
      '<p>Gối vượt mũi chân không phải lỗi. Người đùi dài buộc phải vậy. Hai điều cần giữ là <b>gót không nhấc</b> và gối không đổ vào trong. Cổ chân cứng làm gót nhấc thì kê gót lên hai miếng bánh tạ mỏng.' + C('gotnhac', 'Gót nhấc') + '</p>',
      '<p>Lực học của squat: tạ phải nằm trên giữa bàn chân, còn hông và gối chia nhau quãng cách. Ngồi thẳng thân thì gối gánh nhiều, ngả thân thì hông gánh nhiều. Bài <a href="tap-ta-cho-nguoi-moi.html">Tập tạ cho người mới</a> có hình cánh tay đòn để bạn tự kéo thử.</p>'
    ] },
    loi: { title: 'Ba lỗi hay gặp', t: [
      '<ul><li><b>Squat nửa đường.</b> Tạ to cho oai.' + C('squatnua', 'Xem') + '</li><li><b>Gót nhấc khỏi sàn.</b>' + C('gotnhac', 'Xem') + '</li><li><b>Đạp đùi hạ quá sâu</b>, mông cuộn khỏi đệm.' + C('mongcuon', 'Xem') + '</li></ul>',
      '<p>Với đạp đùi, hãy hạ tới khi thắt lưng <b>sắp</b> rời đệm rồi dừng. Cuộn mông là lúc lưng dưới bị ép trong tư thế gập với mức tạ rất lớn. Đặt chân cao hơn trên bàn đạp thì có thêm chỗ để xuống.' + C('mongcuon', 'Cuộn') + C('dapdui', 'Không cuộn') + '</p>',
      '<p>Squat nửa đường không vô dụng. Vận động viên bật nhảy dùng nó có chủ đích. Nhưng nếu mục tiêu là chân lớn thì bạn đang mang nhiều tạ hơn lên cột sống để nhận lại ít hơn. Đó là cuộc mua bán tệ.' + C('squatnua', 'Tạ to, đường ngắn') + '</p>'
    ] },
    sau: { title: 'Sâu tới đâu là đủ?', t: [
      '<p>Tới khi đùi <b>ngang sàn</b>, nếu gót còn chạm đất và lưng còn phẳng. Sâu hơn được thì tốt.</p><p>17 người tập mười tuần, nửa squat sâu, nửa squat nửa đường. Đùi trước to như nhau. Mông thì nhóm sâu <b>gấp ba</b>.' + C('kubo', 'Xem số') + '</p>',
      '<p>Cụ thể: mông thêm 6,7% so với 2,2%, đùi trong 6,2% so với 2,7%, đùi trước 4,9% so với 4,6%. Còn đùi sau và cơ thẳng đùi thì cả hai nhóm đều đứng yên. Vì thế giáo án cần thêm bài đá đùi và bài cuốn đùi.' + C('kubo', 'Bốn thanh') + C('squat', 'Squat sâu') + '</p>',
      '<p>Squat sâu có hại gối không? Người có gối lành: chưa thấy bằng chứng là có. Lực lên khớp gối tăng theo độ gập, nhưng diện tích tiếp xúc cũng tăng. Gối đang đau thì khác: giảm độ sâu tới mức không đau, rồi xuống dần theo tuần.</p>'
    ] },
    bapchan: { title: 'Bắp chân bướng bỉnh', t: [
      '<p>Bắp chân đi cả ngày nên quen việc. Muốn nó lớn thì <b>nhón khi đứng thẳng gối, hạ gót xuống thật sâu, dừng một giây</b>.' + C('nhongot', 'Xem') + '</p>',
      '<p>14 người tập mỗi chân một kiểu suốt 12 tuần. Chân nhón đứng: phần ngoài bụng chân thêm 12,4%. Chân nhón ngồi: 1,7%. Chênh như thế là rất lớn, hiếm thấy trong nghiên cứu tập tạ.' + C('kinoshita', 'Đứng và ngồi') + '</p>',
      '<p>Bắp chân cao hay thấp do chiều dài gân gót, không tập đổi được. Nhưng dày thêm thì được. Lỗi hay gặp là nảy ở dưới: gân gót như lò xo, nó trả lại lực thay cho cơ. Dừng một giây ở chỗ sâu nhất là để tắt cái lò xo đó.</p>'
    ] },
    lich: { title: 'Mỗi tuần bao nhiêu là đủ?', t: [
      '<p>Hai buổi chân một tuần. Buổi đầu lấy <b>squat</b> làm chính, buổi sau lấy <a href="tap-mong-cho-nguoi-moi.html">hông</a> làm chính. Đừng dồn hết vào một “ngày chân” rồi ba hôm sau xuống cầu thang bằng tay vịn.' + C('squat', 'Buổi đầu') + '</p>',
      '<p>Trong <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a> loại bốn buổi, đùi trước nhận 8 hiệp mỗi tuần lúc đầu, 12 ở tuần 3 – 5, 13 ở tuần 7 – 11. Bắp chân 4 rồi 6 hiệp. Muốn bắp chân hơn thì thêm hai hiệp nữa ở cả hai buổi.</p>',
      '<p>Với squat và đạp đùi, nên chừa lại hai cái ngay cả ở tuần gắng nhất. Hết sức ở bài này rất tốn: mệt lan sang cả buổi sau. Đá đùi và nhón gót thì có thể đi sát giới hạn vì cái giá nhỏ.' + C('dadui', 'Bài có thể gắng hết') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Squat</b>: gánh hoặc ôm tạ, ngồi xuống rồi đứng lên.</li><li><b>Chùng chân</b>: một chân trước, một chân sau, hạ gối.</li><li><b>Nhón gót</b>: kiễng chân có thêm tạ.</li></ul>',
      '<ul><li><b>Đùi ngang sàn</b>: mốc sâu thường dùng của squat.</li><li><b>Đạp đùi</b> (leg press): máy đẩy tạ bằng chân.</li><li><b>Đá đùi</b> (leg extension): máy duỗi gối.</li></ul>',
      '<ul><li><b>Cơ thẳng đùi</b> (rectus femoris): đầu đùi trước vắt qua hông.</li><li><b>Cơ bụng chân, cơ dép</b> (gastrocnemius, soleus).</li><li><b>Butt wink</b>: mông cuộn ở điểm sâu nhất.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'tron', name: 'Người hay trốn ngày chân', icon: '🙈', intro: 'Thân trên tôi cũng ra gì. Vì thế tôi toàn mặc quần dài.', order: ['bai', 'lich', 'kythuat', 'sau', 'bapchan', 'loi', 'co', 'thuatngu'], notes: { bai: 'Ba bài, 35 phút. Ngắn hơn thời gian bạn nghĩ ra lý do.', lich: 'Đặt chân vào thứ Ba. Thứ Hai ai cũng tập ngực, bạn khỏi chờ máy.' } },
    { id: 'goi', name: 'Người hay đau gối', icon: '🩹', intro: 'Bác sĩ bảo tôi tập cho đùi khỏe. Tôi chỉ sợ ngồi xuống là nhói.', order: ['sau', 'kythuat', 'bai', 'loi', 'co', 'lich', 'bapchan', 'thuatngu'], notes: { sau: 'Độ sâu của bạn là độ sâu không đau. Tháng sau nó sẽ khác.', bai: 'Bắt đầu bằng ngồi xuống ghế cao rồi đứng lên, chậm.' } },
    { id: 'chay', name: 'Người chạy bộ', icon: '🏃', intro: 'Tôi chạy 30 km một tuần. Tôi cần chân khỏe mà không nặng thêm.', order: ['lich', 'bapchan', 'bai', 'kythuat', 'sau', 'co', 'loi', 'thuatngu'], notes: { lich: 'Hai buổi 30 phút. Đừng đặt vào hôm trước ngày chạy dài.', bapchan: 'Cơ dép làm việc rất nhiều khi chạy. Nhón ngồi vẫn có ích cho bạn.' } },
    { id: 'nha', name: 'Người tập ở nhà', icon: '🏠', intro: 'Tôi có cầu thang, một cái ghế, và ba lô đựng sách.', order: ['bai', 'bapchan', 'kythuat', 'lich', 'loi', 'sau', 'co', 'thuatngu'], notes: { bai: 'Chùng chân đeo ba lô, 12 lần mỗi chân. Bạn sẽ thôi hỏi về máy.', bapchan: 'Bậc cầu thang là máy nhón gót: mũi chân trên bậc, gót thả xuống.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: 'Hai mươi ba lần với 238 kg. Khoan, để tôi tính xem đó là bao nhiêu công.', order: ['sau', 'bapchan', 'co', 'lich', 'kythuat', 'loi', 'bai', 'thuatngu'], notes: { sau: 'Đọc cả những cơ không đổi. Con số 0 cũng là kết quả.', bapchan: '12,4 so với 1,7 trên cùng một người. Khó cãi.' } }
  ],
  close: { title: 'Lời kết: lần thứ hai mươi ba', verb: 'tập', t: [
    '<p>Platz không phải người khỏe nhất hôm ấy. Anh là người chịu ngồi xuống thêm một lần nữa. Bạn cũng chỉ cần vậy.' + C('squat', '▸ Thêm một lần') + '</p>',
    '<p>Squat sâu, chùng chân, nhón gót thật chậm. Và nhớ mặt sau của đôi chân còn đang đợi.' + C('essen', '▸ Về lại Essen') + '</p>',
    '<p>Mức 23 lần đứng rất lâu, rồi có người làm được 24: Mitchell Hooper, một vận động viên strongman. Đường lên không đóng lại, nó chỉ dài.' + C('kubo', '▸ Sâu thì được gì') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: ngồi xuống ghế rồi đứng lên, tay khoanh trước ngực, trong 30 giây. Được mấy lần? Mười hai trở lên là ổn cho người ngoài sáu mươi. Bạn bao nhiêu tuổi?</p>',
    '<p>Đứng một chân trên bậc thang, nhón lên thật cao, hạ gót thật sâu, dừng một giây. Đếm tới khi không nhón nổi hết tầm. Hai chân có bằng nhau không?</p>',
    '<p>Quay ngang một hiệp squat. Tìm khung hình thấp nhất: đùi ngang sàn chưa, gót còn chạm không, lưng dưới có cuộn không? Ghi ba câu trả lời.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Squat trong giá có thanh chặn, đặt ngay dưới điểm thấp nhất của bạn.</li><li>Gối sưng, kẹt, sụm bất chợt: đi khám trước khi tập nặng.</li><li>Bắp chân đau, sưng, nóng một bên mà không do tập: có thể là cục máu đông. Đi khám ngay.</li><li>Sau buổi chân quá nặng mà đùi sưng đau dữ dội, nước tiểu màu nước trà: đi cấp cứu.</li><li>Choáng khi đứng lên: đặt tạ, ngồi xuống, uống nước.</li></ul>',
  next: [['Squat sâu khi cổ chân cứng', 'Mười phút mỗi ngày trong bốn tuần.'], ['Chân khỏe cho người chạy bộ', 'Hai buổi, ba bài.'], ['Đứng lên khỏi ghế ở tuổi bảy mươi', 'Bài tập quan trọng nhất đời.']]
};
window.GUIDE.deep = {
  sau: [['Số liệu: mười tuần squat sâu và squat nửa', '<table class="mini"><tr><th>Cơ</th><th>Sâu</th><th>Nửa</th></tr><tr><td>Mông lớn</td><td>+6,7%</td><td>+2,2%</td></tr><tr><td>Đùi trong</td><td>+6,2%</td><td>+2,7%</td></tr><tr><td>Đùi trước</td><td>+4,9%</td><td>+4,6%</td></tr><tr><td>Đùi sau</td><td>không đổi</td><td>không đổi</td></tr></table><p>17 nam, tuần hai buổi, đo thể tích bằng cộng hưởng từ. Kubo và cộng sự, 2019.</p>'], ['Cơ chế: 23 lần là bao nhiêu công?', '<div class="calc">Công một lần đứng lên = khối lượng × 9,81 × quãng đường.<br>238 kg × 9,81 × 0,6 m ≈ 1.400 J, chưa kể thân người.<br>23 lần: ≈ 32.000 J, bằng bê một xe máy 110 kg lên cao 30 m.</div><p>Quãng 0,6 m là ước lượng. Cơ thể đốt năng lượng gấp chừng bốn, năm lần số ấy, phần lớn thành nhiệt.</p>']],
  bapchan: [['Số liệu: nhón đứng và nhón ngồi', '<table class="mini"><tr><th>Cơ</th><th>Đứng</th><th>Ngồi</th></tr><tr><td>Bụng chân ngoài</td><td>+12,4%</td><td>+1,7%</td></tr><tr><td>Bụng chân trong</td><td>+9,2%</td><td>+0,6%</td></tr><tr><td>Cơ dép</td><td colspan="2">như nhau</td></tr></table><p>14 người, 12 tuần, mỗi người một chân đứng, một chân ngồi. Kinoshita và cộng sự, 2023.</p>']],
  lich: [['Tranh luận: có cần squat thanh đòn không?', '<p class="debate"><b>Cần:</b> một bài gọi đùi, mông, bụng, lưng cùng lúc, rẻ thời gian. <b>Không cần:</b> máy đạp đùi và chùng chân cho đùi trước việc tương đương mà cột sống nhẹ gánh. Người thích sức mạnh hoặc thi powerlifting thì phải squat. Người chỉ muốn chân lớn thì có quyền chọn.</p>']],
  bai: [['Lịch sử: đôi chân của Tom Platz', '<p>Platz chưa bao giờ thắng Mr. Olympia, cao nhất là hạng ba. Nhưng nhắc tới đùi, người ta nhắc anh trước mọi nhà vô địch. Có khi một chỗ thật giỏi ở lại lâu hơn một chiếc cúp.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Muốn xem squat nặng thì tìm <b>powerlifting</b>. Muốn xem đùi đẹp thì xem <b>thể hình</b>.</p>', '<p>Essen, nơi hai người ấy gặp nhau, từng có hội chợ thể hình FIBO. Hội chợ nay ở Cologne, vẫn là một trong những dịp lớn nhất châu Âu để xem người thật, tạ thật.</p>', '<p>Trên sân khấu, chân được chấm ở mọi thế, kể cả thế khoe tay: người thi luôn gồng đùi trước trước rồi mới gồng tay. Hạng classic physique và bodybuilding thấy rõ nhất. Các hạng có ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
