/* Nội dung bài "Nhảy sào cho người mới: mỗi lần một xăng-ti-mét" – khung ở js/guide.js, minh họa ở stage-nhay-sao.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-sao-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bốn lần chạy ở Uppsala', t: [
    '<p>Uppsala, Thụy Điển, tối 12/3/2026. Armand Duplantis chạy đà bốn lần trong cả buổi. Lần một qua 5,65 mét. Lần hai 5,90. Lần ba 6,08. Lần bốn, xà đặt ở <b>6,31 mét</b>, cao hơn mọi mức loài người từng qua.' + C('mondo', 'Xem lần thứ tư') + '</p>',
    '<p>Anh qua, ngay lần thử đầu. Đó là kỷ lục thế giới thứ mười lăm của anh. Kỷ lục trước là 6,30. Trước nữa là 6,29, rồi 6,28.' + C('kyluc', 'Mười lăm bậc thang') + '</p>',
    '<p>Bốn lần chạy, bốn lần qua, không thừa một bước. Bài này xem một người chạy bằng hai chân dưới đất làm thế nào mà năm giây sau đã lộn ngược trên mái nhà.' + C('b1', 'Từ bước chạy đầu') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đổi tốc độ lấy độ cao', t: [
    '<p>Người chạy hết sức, cắm sào, sào cong oằn. Có một khoảnh khắc người ta treo lơ lửng, <b>không lên cũng không xuống</b>. Rồi sào bật, và họ bay.' + C('b3', 'Khoảnh khắc sào cong') + '</p>',
    '<p>Đây là môn duy nhất trên sân mà bạn thấy được năng lượng bằng mắt: nó nằm ngay trong đường cong của cây sào.' + C('mondo', 'Ba thanh năng lượng') + '</p>',
    '<p>Đỉnh cú nhảy là lúc yên nhất. Tay đã buông, sào đang đổ, người cong quanh xà, chưa rơi. Các tay nhảy kể rằng trên đó im lặng lạ thường, dù dưới kia là cả sân vận động.' + C('b4', 'Trên đỉnh') + '</p>'
  ] },
  blocks: {
    buoc: { title: 'Bốn nhịp của một cú nhảy', t: [
      '<ul><li><b>Chạy đà</b> chừng hai chục bước, mũi sào hạ dần.' + C('b1', 'Đà') + '</li><li><b>Cắm sào</b> vào hố, hai tay đẩy cao.' + C('b2', 'Cắm') + '</li><li><b>Cuộn người</b> lộn ngược.' + C('b3', 'Cuộn') + '</li><li><b>Đẩy tay</b>, qua xà, rơi.' + C('b4', 'Qua') + '</li></ul>',
      '<p>Nhịp khó nhất là nhịp hai. Trong một phần mười giây, tay phải lên cao hết cỡ đúng lúc chân giậm. Sớm hay muộn một chút là sào giật ngược vào vai.' + C('b2', 'Cắm và giậm') + '</p>',
      '<p>Người giỏi không kéo mình lên bằng tay. Họ <b>vung</b>: chân giậm quét tới như quả lắc, hông lên ngang tay, rồi duỗi thẳng dọc theo sào đang bật. Kéo sớm thì mất cú vung, sào bật mà người chưa lộn xong.' + C('b3', 'Vung, không kéo') + '</p>'
    ] },
    sao: { title: 'Cây sào', t: [
      '<p>Sào ngày nay bằng <b>sợi thủy tinh</b>, có loại thêm sợi carbon. Nó cong gần thành nửa vòng tròn rồi bật thẳng. Sào tre ngày xưa thì hầu như không cong.' + C('tre', 'Sào tre') + '</p>',
      '<p>Gỗ tần bì, rồi tre từ đầu thế kỷ 20, rồi nhôm và thép sau 1945, rồi sợi thủy tinh đầu thập niên 1960. Cornelius Warmerdam nhảy 4,77 mét bằng tre năm 1942, mười lăm năm sau vẫn chưa ai phá.' + C('tre', '4,77 bằng tre') + C('mondo', '6,31 bằng sợi thủy tinh') + '</p>',
      '<p>Luật không giới hạn vật liệu hay chiều dài sào. Cái giới hạn là người: sào cứng và dài hơn trả lại nhiều hơn, nhưng chỉ khi bạn đủ nhanh để uốn nó. Mang sào quá cứng thì nó đẩy bạn ngược về.' + C('cham', 'Bị trả ngược') + '</p>'
    ] },
    luat: { title: 'Luật: ba lần thử mỗi mức', t: [
      '<ul><li>Mỗi mức xà được thử tối đa ba lần. Hỏng <b>ba lần liền</b> là dừng.</li><li>Chạm xà không sao. Xà rơi mới hỏng.' + C('cham_xa', 'Xà rơi') + '</li><li>Được bỏ qua mức thấp để giữ sức.</li></ul>',
      '<p>Bỏ mức là chỗ có chiến thuật: hỏng một lần ở 5,80 có thể để dành hai lần còn lại cho 5,85. Bằng nhau thì xét ai hỏng ít hơn ở mức cuối, rồi ít hơn trong cả cuộc thi.</p>',
      '<p>Không được đặt bàn tay dưới lên trên bàn tay kia sau khi rời đất, tức không được <b>leo</b> sào. Không được dùng tay giữ xà cho khỏi rơi, một mẹo từng thịnh hành tới mức có tên riêng là “volzing”.' + C('b4', 'Tay rời sào') + '</p>'
    ] },
    kyluc: { title: 'Cao tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam</td><td>6,31 m</td><td>4,91 m</td></tr><tr><td>Nữ</td><td>5,06 m</td><td>4,20 m</td></tr></table><p>Kỷ lục Việt Nam: Nguyễn Văn Huệ (2015) và Lê Thị Phương (2011).' + C('viet', 'Hoài Yên, 3,81 m') + '</p>',
      '<p>5,06 mét của Yelena Isinbayeva có từ 28/8/2009. Bà là người phụ nữ đầu tiên qua 5 mét. Nữ chỉ có nội dung này ở Olympic từ năm 2000.' + C('nu', '5,06 mét') + '</p>',
      '<p>Duplantis nâng kỷ lục từ 6,17 (2/2020) lên 6,31, mỗi lần đúng một xăng-ti-mét. Anh cũng thua được: ngày 7/6/2026, ngay tại Stockholm quê nhà, Kurtis Marschall chấm dứt chuỗi bốn mươi trận thắng của anh.' + C('kyluc', 'Mười lăm kỷ lục') + '</p>'
    ] },
    antoan: { title: 'Nguy hiểm nằm ở đâu', t: [
      '<p>Không nằm trên cao. Nằm ở <b>hố cắm</b>: thiếu tốc độ, sào không dựng nổi, người rơi ngược xuống nền cứng.' + C('cham', 'Thiếu đà') + '</p>',
      '<p>Vì vậy đệm bây giờ rộng hơn nhiều và ôm quanh hố cắm. Người có kinh nghiệm thấy đà không tới thì <b>chạy thẳng qua</b>, không giậm. Chạy qua không xấu hổ. Đó là kỹ năng.' + C('cham', 'Đáng lẽ nên chạy qua') + '</p>',
      '<p>Barry Boden và cộng sự ghi lại 32 tai nạn thảm khốc ở Mỹ giai đoạn 1982 – 1998, nửa số đó chết. Sau khi đổi đệm và luật, tỉ lệ tử vong giảm từ khoảng 1 xuống 0,22 ca mỗi năm. Phần lớn tai nạn còn lại vẫn ở quanh hố cắm.</p>'
    ] },
    thu: { title: 'Muốn thử: sào ngắn trên cát', t: [
      '<p>Môn này cần người dạy. Bài đầu tiên không có xà: cầm sào ngắn, đi ba bước, cắm xuống hố cát, để sào <b>đưa mình qua</b> như đu một nhánh cây. Chân tiếp đất trước.' + C('tre', 'Đu bằng sào cứng') + '</p>',
      '<ul><li>Hít xà đơn, treo người gập chân lên cao: tập ở nhà được.</li><li>Tập chạy cầm sào trước khi tập nhảy.</li><li>Tay nắm thấp lúc đầu, mỗi buổi nhích lên một chút.</li></ul>',
      '<p>Người từng tập thể dục dụng cụ học nhanh nhất, vì đã quen lộn ngược. Người chạy nhanh học lâu hơn nhưng đi xa hơn. Ở Việt Nam, chỉ vài trung tâm huấn luyện lớn có hố sào. Hỏi xin xem một buổi tập trước đã.' + C('viet', 'Ở Việt Nam') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Xà</b>: thanh ngang phải qua, dài 4,5 m.</li><li><b>Hố cắm</b>: hốc ở cuối đường chạy, sâu khoảng 20 cm.</li></ul>',
      '<ul><li><b>Bỏ mức</b> (pass): không nhảy ở mức này, ghi dấu gạch.</li><li><b>XXO</b>: hỏng hai, qua ở lần ba.</li></ul>',
      '<ul><li><b>Độ cứng sào</b>: ghi theo cân nặng người nhảy.</li><li><b>Tầm nắm</b>: khoảng từ mũi sào tới tay trên.</li><li><b>Chạy qua</b> (run-through): bỏ cú giậm giữa chừng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Sao anh ấy không nhảy hẳn 6,40 cho xong?', order: ['kyluc', 'buoc', 'luat', 'sao', 'antoan', 'thu', 'thuatngu'],
      notes: { kyluc: 'Mỗi xăng-ti-mét là một tối vui. Nếu là bạn, bạn có nhảy hết trong một lần không?', luat: 'Đừng bỏ đi khi còn hai người. Lúc ấy họ bắt đầu bỏ mức để dọa nhau.' } },
    { id: 'tre-em', name: 'Đứa trẻ thích trèo cây', icon: '🌳', intro: 'Con nhảy mương bằng cành tre rồi. Khác gì?', order: ['thu', 'sao', 'buoc', 'antoan', 'luat', 'kyluc', 'thuatngu'],
      notes: { sao: 'Không khác mấy đâu. Ở Hà Lan người ta thi nhảy mương bằng sào thật.', antoan: 'Khác ở chỗ này: mương thì mềm, nền sân thì cứng.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🎽', intro: 'Hành lý của tôi dài năm mét. Hãng bay ghét tôi.', order: ['buoc', 'sao', 'antoan', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { sao: 'Tôi mang cả bó, mỗi cây một độ cứng. Gió xuôi thì lấy cây cứng hơn.', buoc: 'Nghĩ tới xà là hỏng. Nghĩ tới hai bước cuối.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👪', intro: 'Con tôi muốn tập môn này. Tôi đang tìm cớ để từ chối.', order: ['antoan', 'thu', 'luat', 'buoc', 'sao', 'kyluc', 'thuatngu'],
      notes: { antoan: 'Đến xem cái đệm. Đệm cũ, hở quanh hố cắm thì đưa con về.', thu: 'Hỏi thầy: “Khi nào thì thầy bảo các em chạy qua?”. Thầy trả lời ngay được là thầy tốt.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Lò xo dài năm mét, tải trọng tám mươi ký, chạy bằng chân.', order: ['sao', 'buoc', 'kyluc', 'antoan', 'luat', 'thu', 'thuatngu'],
      notes: { sao: 'Lò xo nào cũng trả lại ít hơn phần nó nhận. Phần thiếu do tay và bụng người nhảy bù vào.', buoc: 'Tốc độ vào trong bình phương. Nhanh thêm một phần mười thì cao thêm hai phần mười.' } }
  ],
  close: { title: 'Lời kết: trở lại Uppsala', verb: 'xem', t: [
    '<p>Duplantis tập nhảy sào từ hồi bé xíu, trên cái hố sào bố dựng ngay sau nhà ở Louisiana. Bố anh từng nhảy 5,80. Mẹ anh là vận động viên bảy môn phối hợp.' + C('mondo', '▸ Xem lại 6,31') + '</p>',
    '<p>Xem lại một lần nữa, và lần này đừng nhìn anh. Nhìn cây sào: nó nhận gì, và trả lại lúc nào.' + C('b3', '▸ Cây sào cong') + C('mondo', '▸ Cả cú nhảy') + '</p>',
    '<p>Mười lăm kỷ lục, tổng cộng cao thêm mười bốn xăng-ti-mét: bề ngang một bàn tay xòe chưa hết. Tiến bộ ở đỉnh cao trông như thế. Ở chỗ bạn đứng, nó thường nhanh hơn nhiều.' + C('kyluc', '▸ Mười bốn xăng-ti-mét') + '</p>'
  ], challenge: [
    '<p>Ra ngoài, tìm một vật cao 6,31 mét gần nhà: mái nhà, cột đèn, tầng hai. Đứng dưới nhìn lên một phút.</p>',
    '<p>Treo người trên xà đơn, co gối đưa bàn chân lên chạm xà. Được mấy lần? Đó là nhịp thứ ba của cú nhảy.</p>',
    '<p>Đo tốc độ chạy nhanh nhất của bạn trên 20 mét, rồi dùng phép tính ở phần sâu hơn. Tốc độ ấy đổi được bao nhiêu mét độ cao?</p>'
  ] },
  warn: '<p><b>Trước khi nghĩ tới việc nhảy</b></p><ul><li>Chỉ tập ở nơi có đệm đủ rộng, che kín quanh hố cắm, và có huấn luyện viên.</li><li>Sào nứt, xước sâu: bỏ. Sào gãy lúc cong rất nguy hiểm.</li><li>Đà không tới thì chạy qua, không giậm.</li><li>Ngã đập đầu, gáy, lưng: <b>không di chuyển</b>, giữ yên đầu cổ, gọi 115.</li></ul>',
  next: [
    ['Nhảy cao', 'Cũng qua xà, chỉ với một cái chân.'],
    ['Nhảy cầu', 'Lộn ngược ở độ cao mười mét, rồi rơi xuống nước.'],
    ['Dù lượn', 'Lên cao rồi ở lại trên đó.']
  ]
};
window.GUIDE.deep = {
  buoc: [
    ['Cơ chế: tốc độ đổi ra bao nhiêu mét', '<div class="calc">Đổi hết tốc độ thành độ cao: h = v² : (2 × 9,81).<br>10,3 m/s → 5,41 m.<br>Trọng tâm người chạy vốn ở độ cao khoảng 1,2 m → 6,6 m.</div><p>Thực tế có mất mát khi cắm sào và phải chừa tốc độ để đi ngang qua xà. Bù lại, cơ tay và thân đẩy thêm. Phép tính này chỉ cho thấy vì sao người nhảy sào phải là người chạy nhanh.</p><p>Chạy chậm còn 9,3 m/s thì chỉ được 4,41 m: mất trọn một mét.</p>']
  ],
  antoan: [
    ['Số liệu: hai nghiên cứu cách nhau mười một năm', '<table class="mini"><tr><th></th><th>1982 – 1998</th><th>2003 – 2011</th></tr><tr><td>Tai nạn thảm khốc</td><td>32</td><td>19</td></tr><tr><td>Tử vong mỗi năm</td><td>khoảng 1,0</td><td>0,22</td></tr></table><p>Boden và cộng sự, Am J Sports Med, <a href="https://doi.org/10.1177/03635465010290011301" rel="noopener">2001</a> và <a href="https://doi.org/10.1177/0363546512446682" rel="noopener">2012</a>. Ở nhóm sau, 74% xảy ra khi rơi trong hoặc quanh hố cắm. Tuổi trung bình của nhóm đầu là 17,5.</p><p>Chấn thương nhẹ thì thường gặp hơn nhiều: trong một khảo sát (Edouard và cộng sự, <a href="https://doi.org/10.3389/fspor.2019.00020" rel="noopener">2019</a>), 77,4% người nhảy sào bị ít nhất một lần trong mười hai tháng.</p>']
  ],
  kyluc: [
    ['Tranh luận: nhích từng xăng-ti-mét có đẹp không?', '<p class="debate"><b>Phía chê:</b> anh ấy rõ ràng nhảy được cao hơn, chia nhỏ ra là để lấy thưởng. <b>Phía bênh:</b> nhờ vậy môn này có mặt ở trang nhất mỗi năm vài lần, cả làng được lợi. Và chưa chắc mức cao hơn đã nằm trong tay: mỗi buổi chỉ có vài lần nhảy còn đủ sức.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Thụy Điển, Mỹ, Pháp, Hy Lạp, Úc</b>. Đông Nam Á có <b>EJ Obiena</b> của Philippines, vô địch châu Á 2026 với 5,91 mét. Ở <b>Việt Nam</b>, Nguyễn Phạm Hoài Yên vừa lập kỷ lục Đại hội 3,81 mét ở nội dung nữ.</p>',
    '<p>Mùa đông có thi trong nhà, chỗ xem gần như sát đường chạy, và nhiều kỷ lục được lập ở đó. Mùa hè có Diamond League. Một buổi nhảy sào kéo dài hai giờ, nên xem từ lúc còn bốn người trở đi là vừa.</p>',
    '<p>Hố sào, đệm và một bó sào tốn hơn mọi môn khác trên sân. Vì vậy nước nào có một người giỏi thường nhờ một ông bố hay một ông thầy bướng bỉnh tự dựng lấy cái hố. Duplantis là vậy, Obiena cũng con nhà nòi.</p>'
  ],
  events: [
    ['Mùa thi trong nhà', 'tháng 1 – 3/2027', 'chủ yếu châu Âu', 'trang World Athletics; YouTube của từng giải'],
    ['Diamond League', 'tháng 5 – 8/2027, có Stockholm 6/6', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
