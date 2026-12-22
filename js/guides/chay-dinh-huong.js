/* Nội dung bài "Chạy định hướng cho người mới" – khung ở js/guide.js, minh họa ở stage-chay-dinh-huong.js
   Viết 22/12/2026. Kuopio 2025 theo ban tổ chức WOC 2025 và Liên đoàn Định hướng Quốc tế; luật, bản đồ, lịch sử theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'chay-dinh-huong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chín giây sau một tiếng rưỡi', t: [
    '<p>Kuopio, Phần Lan, 10/7/2025. Tove Alexandersson chạy một mình trong rừng. Chị có tấm bản đồ, cái la bàn, và 13,3 cây số phải tự tìm đường. Chị là người giỏi nhất thế giới.</p><p>Tới trạm số 19, chị <b>đi nhầm</b>.' + C('kuopio', 'Xem đoạn cuối') + '</p>',
    '<p>Rồi nhầm thêm một lần nữa. Chị về đích sau 1 giờ 35 phút 00 giây. Simona Aebersold, người Thụy Sĩ, về đích sau 1 giờ 34 phút 51 giây. Hai người xuất phát cách nhau, mỗi người một mình trong rừng. Khoảng cách giữa họ là <b>chín giây</b>.' + C('kuopio', 'Chín giây') + '</p>',
    '<p>Chín giây trên một tiếng rưỡi là chưa tới hai phần nghìn. Bạn dừng lại, nhìn bản đồ, tự hỏi “mình đang ở đâu nhỉ”, là hết chín giây rồi. Môn này gọi là <b>chạy định hướng</b>, orienteering. Người ta thắng bằng chân. Người ta thua bằng đầu.' + C('laclai', 'Lạc thì làm gì') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: khi tờ giấy khớp với khu rừng', t: [
    '<p>Bạn nhìn bản đồ: sau ngọn đồi này sẽ có một tảng đá. Bạn chạy qua đồi. <b>Có một tảng đá.</b></p>',
    '<p>Lần đầu thấy vậy, ai cũng cười một mình. Mấy nét vẽ nâu, xanh trên tờ giấy bỗng thành sườn dốc, thành con suối, đúng chỗ, đúng hướng.' + C('docmau', 'Đọc màu') + '</p>',
    '<p>Hai người cùng xuất phát, cùng bản đồ, và đi hai con đường khác hẳn nhau. Một người trèo thẳng qua đồi. Một người vòng xa theo lối mòn. Không ai chắc mình đúng. Rồi họ gặp nhau ở cùng một lá cờ.' + C('thang', 'Trèo thẳng') + C('vongmon', 'Đi vòng') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: đủ cờ, đúng thứ tự, nhanh nhất', t: [
      '<ul><li>Bạn nhận bản đồ <b>đúng lúc xuất phát</b>.</li><li>Tìm các trạm có <b>cờ trắng cam</b>, đúng thứ tự.</li><li>Mỗi trạm chạm thẻ điện tử một cái.</li><li>Đi đường nào tùy bạn.</li><li>Thiếu một trạm là không có kết quả.</li></ul>',
      '<p>Trên bản đồ, <b>tam giác</b> là xuất phát, <b>vòng tròn</b> là trạm, <b>hai vòng lồng nhau</b> là đích. Người chạy xuất phát cách nhau ít nhất một phút, để không ai đi theo ai.</p>',
      '<p>Không được dùng máy định vị chỉ đường. Đồng hồ GPS chỉ được ghi lại để về nhà xem. Có vài kiểu thi: <b>nước rút</b> trong phố hay công viên, <b>trung bình</b>, <b>dài</b>, <b>tiếp sức</b>, và thi đêm có đèn đội đầu.</p>'
    ] },
    bando: { title: 'Bản đồ: màu trắng là rừng', t: [
      '<p>Điều lạ nhất: <b>trắng là rừng dễ chạy</b>, không phải chỗ trống. Vàng là đồng cỏ. Xanh lá là bụi rậm, càng đậm càng khó chui. Xanh dương là nước.' + C('docmau', 'Xem từng màu') + '</p>',
      '<p>Nét <b>nâu</b> là đường đồng mức, thường cách nhau 5 mét độ cao. Nét sát nhau là dốc. Nét thưa là thoải. Nét đen là lối mòn, nhà, đá.</p>',
      '<p>Tỉ lệ 1:15.000 hoặc 1:10.000 cho rừng, 1:4.000 cho phố. Ở 1:10.000, một phân trên giấy là một trăm mét ngoài đời. Các vạch xanh dương song song là hướng bắc từ, để khỏi phải chỉnh la bàn.</p>'
    ] },
    xoay: { title: 'Xoay bản đồ, đừng xoay đầu', t: [
      '<p>Quy tắc số một: <b>xoay tờ giấy</b> cho hướng bắc trên giấy trùng hướng bắc ngoài đời. Khi ấy thứ bên trái bản đồ nằm bên trái bạn.' + C('xoay', 'Xem') + '</p>',
      '<p>Mỗi lần đổi hướng chạy, xoay lại. Ngón cái bấm vào chỗ mình đang đứng và nhích theo từng đoạn. Người ta gọi là <i>đọc bản đồ bằng ngón cái</i>.</p>',
      '<p>Bản đồ điện thoại đã xoay hộ bạn nhiều năm nay, nên cơ bắp này yếu đi. Tập ở nơi quen: công viên gần nhà, đường về cơ quan. Mười phút là đầu bắt đầu nhớ lại.</p>'
    ] },
    chonduong: { title: 'Chọn đường: ngắn chưa chắc nhanh', t: [
      '<p>Từ trạm này sang trạm kia có ba lối: trèo thẳng, men suối, vòng lối mòn. Lối vòng dài nhất. Và thường <b>nhanh nhất</b>.' + C('vongmon', 'Lối mòn') + C('thang', 'Thẳng') + C('theosuoi', 'Men suối') + '</p>',
      '<p>Leo dốc tốn sức gấp nhiều lần chạy bằng. Một quy tắc hay dùng: mỗi mét leo lên tính như <b>mười mét</b> chạy bằng. Đồi cao 40 mét thì cộng thêm 400 mét.</p>',
      '<p>Người giỏi hỏi ba câu, theo thứ tự: vào trạm bằng hướng nào thì khó trượt nhất? Tới chỗ đó bằng đường nào? Rồi mới tới: ra khỏi trạm này về phía nào? Họ chọn đường <b>từ đích ngược về</b>.' + C('diemtan', 'Điểm tựa') + '</p>'
    ] },
    dieuhuong: { title: 'Ba mẹo để không lạc', t: [
      '<ul><li><b>Tay vịn</b>: đi dọc suối, lối mòn, hàng rào.' + C('theosuoi', 'Xem') + '</li><li><b>Điểm tựa</b>: chỗ dễ thấy gần trạm, tới đó rồi mới chậm lại tìm.' + C('diemtan', 'Xem') + '</li><li><b>Hàng rào chặn</b>: thứ báo cho bạn biết đã đi quá.</li></ul>',
      '<p>Lạc rồi thì sao? <b>Dừng.</b> Đừng chạy nhanh hơn. Xoay bản đồ, hỏi: lần cuối mình chắc chắn là ở đâu? Quay lại đó.' + C('laclai', 'Xem') + '</p>',
      '<p>Lỗi thật sự hiếm khi là “không biết mình ở đâu”. Nó là <b>tưởng mình biết</b>. Người ta thấy một tảng đá, muốn nó là tảng đá trên bản đồ, và bẻ cả khu rừng cho vừa. Hãy tìm ba dấu hiệu khớp nhau, không phải một.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Chúng tôi <b>chưa tìm thấy giải đều đặn</b> nào ở Việt Nam. Bạn có thể tự làm.</li><li>In bản đồ một công viên từ OpenStreetMap. Đánh dấu tám điểm.</li><li>Đi tìm, chụp ảnh từng điểm. Bấm giờ.</li></ul>',
      '<p>Trẻ em thích trò này hơn người lớn. Giấu ở mỗi điểm một chữ cái, ghép đủ thành một từ. Lần đầu đi bộ thôi.</p>',
      '<p>Trong quân đội và trường công an, dùng bản đồ là bài học chính thức. Một nghiên cứu với 320 học viên thấy phần lớn thuộc ký hiệu, nhưng còn lúng túng khi đem bản đồ ra thực địa. Đúng chỗ mà môn thể thao này dạy tốt nhất. Đi rừng thật thì cần người quen đường.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Control</b>: trạm, có cờ trắng cam.</li><li><b>Leg</b>: đoạn giữa hai trạm.</li><li><b>Contour</b>: đường đồng mức.' + C('docmau', 'Xem') + '</li></ul>',
      '<ul><li><b>Handrail</b>: tay vịn.' + C('theosuoi', 'Xem') + '</li><li><b>Attack point</b>: điểm tựa.' + C('diemtan', 'Xem') + '</li><li><b>Punch</b>: chạm thẻ ở trạm.</li></ul>',
      '<ul><li><b>Relocate</b>: tìm lại chỗ đứng sau khi lạc.' + C('laclai', 'Xem') + '</li><li><b>Mispunch</b>: thiếu hoặc sai trạm, mất kết quả.</li><li><b>Park-O</b>: định hướng trong công viên.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người hay lạc', icon: '🧭', intro: 'Tôi lạc trong cả trung tâm thương mại. Nên tôi thử.', order: ['xoay', 'bando', 'dieuhuong', 'luat', 'chonduong', 'batdau', 'thuatngu'],
      notes: { xoay: 'Hóa ra tôi không dốt đường. Tôi cầm bản đồ ngược.', dieuhuong: 'Chữ “dừng” cứu tôi nhiều hơn cái la bàn.' } },
    { id: 'chay-bo', name: 'Người chạy bộ', icon: '🏃', intro: 'Tôi nhanh gấp đôi bác đó. Bác ấy về trước tôi hai mươi phút.', order: ['chonduong', 'luat', 'bando', 'dieuhuong', 'xoay', 'batdau', 'thuatngu'],
      notes: { chonduong: 'Chạy chậm lại mười phần trăm, đúng đường. Đó là bí quyết duy nhất.', luat: 'Không ai để đuổi theo. Lạ và hơi buồn, rồi quen.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Tôi đưa con tờ bản đồ và bảo: con dẫn đường đi.', order: ['batdau', 'xoay', 'bando', 'luat', 'dieuhuong', 'chonduong', 'thuatngu'],
      notes: { batdau: 'Con đi sai hai lần. Tôi cắn răng không nói. Lần thứ ba con đúng.', xoay: 'Trẻ xoay giấy tự nhiên. Người lớn mới ngại.' } },
    { id: 'ky-su', name: 'Kỹ sư tò mò', icon: '🔧', intro: 'Tìm đường ngắn nhất trên đồ thị, bằng chân, khi thiếu ô xy.', order: ['chonduong', 'bando', 'dieuhuong', 'xoay', 'luat', 'batdau', 'thuatngu'],
      notes: { chonduong: 'Trọng số cạnh là thời gian, không phải chiều dài.', dieuhuong: 'Điểm tựa làm giảm sai số trước khi cần độ chính xác. Rất kỹ thuật.' } },
    { id: 'phuot', name: 'Người đi rừng', icon: '🌲', intro: 'Điện thoại hết pin ở cây số thứ mười hai. Từ đó tôi học.', order: ['bando', 'dieuhuong', 'xoay', 'chonduong', 'batdau', 'luat', 'thuatngu'],
      notes: { bando: 'Đọc được đường đồng mức là biết mai có mệt không.', dieuhuong: 'Lạc thì theo suối xuống? Không phải lúc nào cũng đúng. Quay lại chỗ chắc thì luôn đúng hơn.' } }
  ],
  close: { title: 'Lời kết: trở lại Kuopio', verb: 'đi', t: [
    '<p>Trong rừng không có bảng tỉ số. Tove không biết mình đang thua chín giây.' + C('kuopio', '▸ Đoạn cuối') + '</p>',
    '<p>Chị có 23 huy chương vàng thế giới, ngang người giỏi nhất lịch sử môn này. Và chị vẫn đi nhầm, như bạn, như tôi.</p>',
    '<p>Môn này không dạy người ta khỏi lạc. Nó dạy cách <b>nhận ra mình lạc sớm hơn</b>, và quay lại mà không tự ái.' + C('laclai', '▸ Quay lại') + '</p>'
  ], challenge: [
    '<p>Bấm cả ba đường: thẳng, men suối, lối mòn. Đoán trước đường nào nhanh, rồi nhìn thanh thời gian.</p>',
    '<p>Hôm nay đi một nơi quen mà tắt bản đồ điện thoại. Vẽ lại đường ra giấy khi về nhà.</p>',
    '<p>In bản đồ một công viên, chấm tám điểm, rủ một đứa trẻ. Để nó dẫn. Bạn không được nói gì.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Người mới tập trong công viên, ban ngày, đi có đôi. Hẹn giờ quay về, quá giờ thì có người đi tìm.</li><li>Mang còi, nước, điện thoại sạc đầy bọc túi chống nước. Điện thoại để cứu mình, không để ăn gian.</li><li>Mặc quần dài khi vào chỗ rậm. Về nhà kiểm tra vắt, ve. Coi chừng rắn, tổ ong.</li><li>Mưa giông: ra khỏi đồi trống và gốc cây lớn. Suối đang dâng thì không lội qua.</li></ul>',
  next: [
    ['Chạy địa hình', 'Cùng khu rừng, có người đánh dấu đường hộ.'],
    ['Đi bộ hằng ngày', 'Phiên bản không lạc.'],
    ['Biết mình đang ở đâu', 'Hỏi lại: lần cuối mình chắc chắn là khi nào?']
  ]
};
window.GUIDE.deep = {
  chonduong: [
    ['Phép tính: đồi hay lối mòn', '<div class="calc">rừng: 7 phút/km, lối mòn: 4 phút 30 giây/km<br>thẳng: 0,7 km rừng + leo 40 m (tính như 0,4 km) = 1,1 km × 7 = 7,7 phút<br>vòng: 1 km lối mòn × 4,5 = 4,5 phút, cộng 0,1 km rừng = 5,2 phút</div><p>Dài hơn gần một nửa mà nhanh hơn hai phút rưỡi. Tốc độ là giả định cho người chạy khá; bạn thay số của mình vào. Hình minh họa tính theo đúng cách này.</p>']
  ],
  bando: [
    ['Số liệu: bản đồ trong sáu dòng', '<table class="mini"><tr><td>Trắng</td><td>rừng chạy được</td></tr><tr><td>Vàng</td><td>đất trống, cỏ</td></tr><tr><td>Xanh lá</td><td>bụi rậm; đậm là chui không nổi</td></tr><tr><td>Nâu</td><td>đường đồng mức, 5 m một nét</td></tr><tr><td>Xanh dương</td><td>nước; vạch thẳng là hướng bắc</td></tr><tr><td>Tím hoặc đỏ</td><td>đường thi và các trạm</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đây là môn của <b>Thụy Điển, Na Uy, Phần Lan, Thụy Sĩ</b>. Ở đó trẻ con học đọc bản đồ gần như cùng lúc học đạp xe.</p>',
    '<p>Từ “orienteering” có từ năm 1886 ở một trường sĩ quan Thụy Điển. Cuộc thi đầu tiên cho dân thường diễn ra ở Na Uy năm 1897. Giải thế giới có từ 1966.</p>',
    '<p>Xem trên màn hình rất lạ mà cuốn. Người ta gắn thiết bị định vị cho từng người chạy, và bạn thấy các chấm màu đi trên bản đồ. Bạn biết một chấm đang lạc <b>trước</b> khi người đó biết.</p>'
  ],
  events: [
    ['Vô địch thế giới (rừng)', '14 – 18/7/2027', 'Veszprém, Hungary', 'trang của Liên đoàn Định hướng Quốc tế'],
    ['Xem lại cự ly dài nữ', '10/7/2025, chín giây', 'Kuopio, Phần Lan', 'tìm “WOC 2025 long distance women”'],
    ['Việt Nam', 'chưa thấy lịch giải đều đặn', '', 'tự tổ chức ở công viên, tám điểm là đủ']
  ]
};
})();
