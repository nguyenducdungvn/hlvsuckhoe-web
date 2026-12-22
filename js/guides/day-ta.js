/* Nội dung bài "Đẩy tạ cho người mới: ba người trong một xăng-ti-mét" – khung ở js/guide.js, minh họa ở stage-day-ta.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'day-ta-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba người, một xăng-ti-mét', t: [
    '<p>Doha, tối 5/10/2019, chung kết đẩy tạ nam giải vô địch thế giới. Tom Walsh dẫn đầu từ quả đẩy đầu tiên: 22,90 mét. Tới lượt cuối cùng, Joe Kovacs đẩy <b>22,91</b>. Ryan Crouser bước vào sau anh, đẩy <b>22,90</b>.' + C('doha', 'Xem ba quả tạ') + '</p>',
    '<p>Ba người nằm gọn trong một xăng-ti-mét. Crouser và Walsh bằng nhau tuyệt đối, nên người ta so tiếp quả tốt thứ nhì của mỗi người: Crouser 22,71, Walsh 22,56. Crouser lấy bạc.' + C('doha', 'So quả thứ nhì') + '</p>',
    '<p>Cả buổi tối, mỗi người chỉ có sáu lần vào vòng, mỗi lần chừng hai giây. Tính ra họ thi đấu mười hai giây. Bài này xem trong hai giây ấy có những gì.' + C('xoay', 'Một lần vào vòng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: người to xoay như múa', t: [
    '<p>Người đẩy tạ giỏi thường nặng trên một trăm ký. Vậy mà họ xoay một vòng rưỡi trong cái vòng tròn rộng hơn hai mét, rồi <b>đứng khựng</b> lại ngay sát mép.' + C('xoay', 'Xem kiểu xoay') + '</p>',
    '<p>Cái đáng xem không phải cánh tay. Hãy nhìn <b>chân và hông</b>. Tay chỉ nhận phần việc cuối cùng, sau khi cả người đã làm xong.' + C('truot', 'Kiểu trượt cho dễ thấy') + '</p>',
    '<p>Quả tạ gần như không biết đến gió. Không lực nâng, không may mắn. Bảy ký hai sáu, một cú đẩy, một vết lõm trên cỏ. Đây có lẽ là cuộc thi trung thực nhất trên sân.' + C('g37', 'Đường bay') + '</p>'
  ] },
  blocks: {
    dongtac: { title: 'Hai kiểu đẩy', t: [
      '<ul><li><b>Trượt</b>: quay lưng về hướng đẩy, trượt lùi một bước rồi bật dậy.' + C('truot', 'Trượt') + '</li><li><b>Xoay</b>: quay một vòng rưỡi như ném đĩa.' + C('xoay', 'Xoay') + '</li></ul>',
      '<p>Parry O’Brien, người Mỹ, nghĩ ra kiểu quay lưng năm 1951. Trước ông, người ta đứng nghiêng. Quay lưng thì quả tạ được đẩy trên <b>quãng đường dài hơn</b>, nên có thêm thời gian để nhanh lên.' + C('truot', 'Quãng đường của quả tạ') + '</p>',
      '<p>Kiểu xoay nổi lên từ năm 1972. Nó cho tốc độ cao hơn, nhưng dễ mất thăng bằng, dễ ra khỏi vòng. Hầu hết nam đỉnh cao ngày nay xoay. Ở nữ, cả hai kiểu vẫn cùng có mặt.' + C('xoay', 'Xoay') + C('buc', 'Khi mất thăng bằng') + '</p>'
    ] },
    goc: { title: 'Đẩy cao bao nhiêu thì xa nhất', t: [
      '<p>Ai học lý cũng nhớ góc 45 độ. Người đẩy tạ giỏi lại đẩy <b>thấp hơn thế</b>.' + C('g45', '45 độ') + C('g37', '37 độ') + '</p>',
      '<p>Có hai lý do. Quả tạ rời tay ở độ cao hơn hai mét, không phải từ mặt đất. Và tay người đẩy <b>ra trước</b> khỏe hơn đẩy <b>lên trời</b>, nên góc càng dốc thì tạ rời tay càng chậm.' + C('g30', '30 độ') + '</p>',
      '<p>Nicholas Linthorne đo điều này năm 2001: mỗi người có một góc tốt nhất của riêng mình, đều dưới 45 độ. Vì vậy huấn luyện viên không bắt ai đẩy theo một con số. Tăng tốc độ đáng giá hơn chỉnh góc.' + C('g37', 'Trong mô hình này') + '</p>'
    ] },
    luat: { title: 'Luật: vòng, bục, cổ', t: [
      '<ul><li>Đẩy trong vòng tròn đường kính <b>2,135 m</b>. Phía trước có bục cao 10 cm.</li><li>Tạ phải <b>kề cổ hoặc cằm</b>, không được đưa ra sau vai.' + C('nem', 'Ném là hỏng') + '</li><li>Giẫm lên bục hay ra ngoài là hỏng.' + C('buc', 'Quá đà') + '</li></ul>',
      '<p>Tạ phải rơi trong hình quạt 34,92 độ. Đẩy xong phải đợi tạ chạm đất rồi ra <b>bằng nửa sau</b> của vòng. Chung kết thường có ba lượt cho tất cả, sau đó nhóm dẫn đầu đẩy tiếp ba lượt.</p>',
      '<p>Vì sao cấm ném? Để giữ môn này là môn <b>đẩy</b>, và để giữ cái khuỷu tay. Kiểu lộn nhào trước khi đẩy cũng từng được thử, rồi bị cấm vì quá nguy hiểm.' + C('nem', 'Tạ ra sau vai') + '</p>'
    ] },
    kyluc: { title: 'Xa tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam, 7,26 kg</td><td>23,56 m</td><td>17,39 m</td></tr><tr><td>Nữ, 4 kg</td><td>22,63 m</td><td>*</td></tr></table><p>* Kim Thị Huyền đẩy 15,92 m, huy chương đồng SEA Games 33.</p>',
      '<p>23,56 mét là của Ryan Crouser, ngày 27/5/2023. Anh cũng là người đầu tiên thắng đẩy tạ ở <b>ba kỳ Olympic liền</b>: 2016, 2020, 2024. Phan Thanh Bình giữ kỷ lục Việt Nam từ năm 2023.' + C('doha', 'Đêm anh thua') + '</p>',
      '<p>Năm 2025 Crouser đau khuỷu tay, cả mùa không thi. Anh tới giải thế giới ở Tokyo mà chưa đẩy một quả hợp lệ nào suốt hơn một năm, rồi thắng với 22,34 mét. Kỷ lục nữ thì có từ 1987, thời Liên Xô, và nhiều người ngờ rằng nó gắn với thuốc.</p>'
    ] },
    thu: { title: 'Muốn thử: bắt đầu bằng quả bóng', t: [
      '<p>Đừng bắt đầu bằng tạ sắt. Lấy <b>bóng nhồi 1 – 2 kg</b>, đứng quay ngang, gối hơi chùng. Đạp chân, xoay hông, rồi mới đẩy tay. Mười quả, nghỉ, thêm mười quả.' + C('truot', 'Thứ tự: chân, hông, tay') + '</p>',
      '<table class="mini"><tr><th>Tuần</th><th>Tập gì, hai buổi mỗi tuần</th></tr><tr><td>1 – 2</td><td>đẩy bóng nhồi hai tay từ ngực, rồi đứng ngang đẩy một tay</td></tr><tr><td>3 – 4</td><td>tạ nhẹ 2 – 3 kg, đứng tại chỗ, tạ kề cổ</td></tr><tr><td>5 – 6</td><td>thêm một bước trượt chậm</td></tr></table><p>Tạ đặt ở gốc các ngón tay, không nằm trong lòng bàn tay.</p>',
      '<p>Người mới hay đau cổ tay và ngón tay, vì để tạ đè gập bàn tay ra sau. Đau thì giảm tạ, đừng băng cho qua. Kiểu xoay nên có người dạy, vì sai chân một nhịp là ngã.' + C('xoay', 'Nhịp chân kiểu xoay') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bục</b>: thanh gỗ cong màu trắng ở mép trước vòng.</li><li><b>Vòng đẩy</b>: vòng tròn 2,135 m.</li></ul>',
      '<ul><li><b>Trượt</b> (glide) và <b>xoay</b> (spin).</li><li><b>Hỏng</b>: ghi chữ X, không đo.</li><li><b>So quả thứ nhì</b>: cách phân hạng khi bằng nhau.</li></ul>',
      '<ul><li><b>Thế bật</b> (power position): lúc hai chân đã đặt xong, hông chưa xoay.</li><li><b>Đảo chân</b> (reverse): đổi chân sau khi đẩy để khỏi ngã ra ngoài.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Tôi tưởng cứ khỏe là đẩy xa.', order: ['goc', 'dongtac', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { dongtac: 'Lần đầu xem, bỏ qua quả tạ. Nhìn hông: hông dừng thì tạ bay.', luat: 'Đẩy xa mà cờ đỏ thì nhìn xuống chân. Chín phần mười là ở đó.' } },
    { id: 'hoc-sinh', name: 'Em học sinh', icon: '🎒', intro: 'Bài kiểm tra thể dục, em đẩy được năm mét, đau tay hai ngày.', order: ['thu', 'dongtac', 'luat', 'goc', 'kyluc', 'thuatngu'],
      notes: { thu: 'Em đẩy bằng tay nên đau tay. Thử đẩy bằng chân.', luat: 'Đừng quay lại đi ra phía trước vòng. Mất oan lắm.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🏋️', intro: 'Tôi tập cả tuần để nhanh thêm một phần mười giây.', order: ['dongtac', 'goc', 'kyluc', 'luat', 'thu', 'thuatngu'],
      notes: { goc: 'Tôi không nghĩ tới góc. Tôi nghĩ tới việc giữ tạ ở lại phía sau càng lâu càng tốt.', kyluc: 'Hai mươi mét là một cánh cửa. Qua rồi thì mỗi mười xăng-ti-mét mất một năm.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Người mới xin tôi tạ nặng hơn. Tôi đưa tạ nhẹ hơn.', order: ['dongtac', 'thu', 'goc', 'luat', 'kyluc', 'thuatngu'],
      notes: { thu: 'Tạ nhẹ dạy nhanh, tạ nặng dạy chậm. Môn này cần nhanh.', dongtac: 'Quay phim từ phía sau. Lỗi của tay thường sinh ra ở chân trái.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Một vật nặng, một góc, một vận tốc. Đề thi lớp mười.', order: ['goc', 'kyluc', 'dongtac', 'luat', 'thu', 'thuatngu'],
      notes: { goc: 'Đề lớp mười quên một dữ kiện: máy phóng là con người, và nó yếu đi khi hướng lên.', luat: 'Hình quạt 34,92 độ dễ vẽ hơn bạn nghĩ: cứ 10 mét dài thì hai mép cách nhau 6 mét.' } }
  ],
  close: { title: 'Lời kết: trở lại Doha', verb: 'xem', t: [
    '<p>Kovacs thắng bằng quả cuối cùng của cả mùa giải. Hai quả hợp lệ trước đó của anh chỉ 21,63 và 21,95.' + C('doha', '▸ Xem lại ba quả tạ') + '</p>',
    '<p>Xem lại, lần này nhớ rằng mỗi quả là hai giây: đạp, xoay, khựng, buông.' + C('xoay', '▸ Hai giây') + C('doha', '▸ Một xăng-ti-mét') + '</p>',
    '<p>Crouser thua đêm ấy, rồi lập kỷ lục thế giới, rồi thắng thêm hai Olympic. Một xăng-ti-mét không định nghĩa ai cả. Nó chỉ quyết định màu của tấm huy chương.' + C('doha', '▸ Doha, lần cuối') + '</p>'
  ], challenge: [
    '<p>Ngồi bệt xuống đất, đẩy quả bóng nhồi. Rồi đứng dậy, dùng cả chân, đẩy lại. Xa hơn bao nhiêu? Phần chênh ấy là của chân và hông.</p>',
    '<p>Quay phim bạn đẩy từ bên hông. Dừng hình lúc bóng rời tay và đo góc. Đẩy thử cao hơn, thấp hơn. Góc nào của bạn xa nhất?</p>',
    '<p>Tìm bảng kết quả một chung kết có hai người bằng nhau. Tự xếp hạng bằng quả thứ nhì trước khi xem đáp án.</p>'
  ] },
  warn: '<p><b>Trước khi đẩy</b></p><ul><li>Không ai đứng trong khu tạ rơi. Người đẩy hô to, nhìn, rồi mới đẩy. Nhặt tạ khi tất cả đã dừng.</li><li>Trẻ em dùng bóng nhồi hoặc tạ nhẹ theo tuổi, có người lớn trông.</li><li>Sân ướt thì nghỉ. Vòng trơn dễ trẹo gối.</li><li>Tạ rơi trúng đầu hay ngực: không di chuyển nạn nhân, gọi 115.</li></ul>',
  next: [
    ['Ném đĩa', 'Cũng xoay người trong vòng, nhưng lần này gió biết giúp.'],
    ['Ném tạ xích', 'Cùng quả tạ 7,26 kg, thêm sợi dây, bay xa gấp gần bốn lần.'],
    ['Tập tạ', 'Năm động tác cho đôi chân và cái lưng khỏe.']
  ]
};
window.GUIDE.deep = {
  goc: [
    ['Cơ chế: tốc độ đáng giá hơn góc', '<div class="calc">Bỏ qua sức cản, tạ rời tay ở độ cao 2,1 m, góc 37°.<br>14,0 m/s → 21,7 m.<br>Nhanh thêm 1% (14,14 m/s) → 22,1 m, được gần 40 cm.<br>Tay cao thêm 10 cm → 21,8 m, được khoảng 10 cm.</div><p>Vì vậy người cao có lợi, nhưng người nhanh có lợi hơn nhiều.</p>'],
    ['Nghiên cứu: góc tốt nhất của mỗi người', '<p>Linthorne (J Sports Sci, 2001) cho vận động viên đẩy ở nhiều góc khác nhau và đo tốc độ. Góc càng cao, tốc độ rời tay càng giảm. Ghép hai chiều ấy lại, góc tốt nhất thấp hơn 45 độ và khác nhau giữa từng người. <a href="https://doi.org/10.1080/02640410152006135" rel="noopener">Bài gốc</a>.</p>']
  ],
  dongtac: [
    ['Lịch sử: người giấu nghề bên hông nhà', '<p>O’Brien tập quay lưng vì nghĩ một điều đơn giản: lực tác động càng lâu, vật càng nhanh. Ông giữ kỷ lục thế giới nhiều năm và thắng Olympic 1952, 1956. Hai mươi năm sau, Aleksandr Baryshnikov của Liên Xô đem kiểu xoay ra đấu trường lớn.</p>']
  ],
  kyluc: [
    ['Tranh luận: có nên xóa kỷ lục cũ?', '<p class="debate"><b>Phía xóa:</b> kỷ lục nữ 1987 lập trước khi có kiểm tra ngoài thi đấu; nữ ngày nay hiếm ai tới gần, và điều đó làm người tập nản lòng. <b>Phía giữ:</b> không có kết quả xét nghiệm dương tính thì không thể tước của một người chỉ vì nghi ngờ cả một thời đại.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất hiện nay là <b>Mỹ</b>, thêm New Zealand, Ý, Đức; nữ có Trung Quốc, Canada, Hà Lan. Ở <b>Việt Nam</b>, đẩy tạ có trong sách thể dục và có ở mọi kỳ Đại hội Thể thao toàn quốc.</p>',
    '<p>Ở giải điền kinh, đẩy tạ thường diễn ra cùng lúc với chạy, truyền hình hay bỏ qua. Vài giải đem hẳn vòng đẩy ra quảng trường thành phố, khán giả đứng cách vài mét. Xem kiểu đó một lần là hiểu.</p>',
    '<p>Đại hội toàn quốc 2026 ở sân Thống Nhất, Kim Thị Huyền thắng nữ với 15,07 mét. Khoảng cách với châu Á còn xa, và lý do phần lớn là thói quen: người to khỏe ở ta ít khi được mời vào vòng đẩy tạ.</p>'
  ],
  events: [
    ['Diamond League', 'tháng 5 – 8/2027', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân, ngồi gần khu ném'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
