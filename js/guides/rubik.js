/* Nội dung bài "Rubik cho người mới: từ 22,95 xuống 2,51 giây" – khung ở js/guide.js, minh họa ở stage-rubik.js
   Viết 22/12/2026. Kỷ lục theo Speedsolving, Ruwix, Guinness; kỷ lục Việt Nam theo trang kỷ lục WCA (xem qua MyHobby). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'rubik-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tự giải', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cậu học sinh tên Thái Minh', t: [
    '<p>Budapest, 5/6/1982, giải rubik vô địch thế giới đầu tiên. Người thắng là một học sinh 16 tuổi từ Los Angeles, <b>sinh ra ở Việt Nam</b>, tên Thái Minh. Cậu giải trong 22,95 giây.</p><p>Bốn mươi bốn năm sau, kỷ lục là <b>2,51 giây</b>.' + C('kyluc', 'Xem 2,51 giây dài bao nhiêu') + '</p>',
    '<p>Đầu tháng 10/2026, ở Quảng Châu, Geng Xuanyi nhấc khối lên, xoay khoảng 32 nước, đặt xuống. Gần 13 nước mỗi giây. Bạn đọc xong câu này thì cậu ấy đã giải hai khối.' + C('kyluc', 'Đúng ca trộn hôm ấy') + '</p>',
    '<p>Từ 22,95 xuống 2,51, khối rubik không đổi. Vẫn từng ấy màu, từng ấy mẩu. Cái thay đổi là <b>cách nhìn</b>: người ta thôi xoay từng ô mà bắt đầu xoay cả cụm. Bài này đi đúng con đường ấy, từ đầu.' + C('nguyen', 'Bắt đầu với khối nguyên') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: rối tới đâu cũng có đường về', t: [
    '<p>Trộn cho thật rối. Nhìn vào chẳng thấy lối nào. Vậy mà luôn có một con đường về, không quá <b>20 nước</b>.' + C('tron', 'Trộn thử') + C('tua', 'Về nguyên') + '</p>',
    '<p>Làm bốn nước <b>R U R’ U’</b> lặp đi lặp lại. Khối rối tung, rối hơn nữa, rồi tới lần thứ sáu bỗng về nguyên. Lần đầu thấy, nhiều người thử lại năm lần vì không tin.' + C('sau', 'Xem điều đó') + '</p>',
    '<p>Ernő Rubik là một thầy giáo dạy kiến trúc ở Hungary. Năm 1974 ông làm khối này để nghĩ về không gian, rồi tự mình mắc kẹt với nó. Người đẻ ra câu đố cũng phải mò như bạn. Tôi thấy điều đó rất an ủi.' + C('tam', 'Nhìn vào cái trục') + '</p>'
  ] },
  blocks: {
    mau: { title: 'Không phải 54 ô màu, mà là 26 mẩu', t: [
      '<ul><li><b>6 tâm</b>, một màu, không bao giờ đổi chỗ cho nhau.' + C('tam', 'Xem tâm') + '</li><li><b>12 cạnh</b>, hai màu.' + C('canh', 'Xem cạnh') + '</li><li><b>8 góc</b>, ba màu.' + C('goc', 'Xem góc') + '</li></ul><p>Hiểu điều này là bỏ được sai lầm đầu tiên: bóc từng ô màu.</p>',
      '<p>Vì tâm đứng yên, mặt có tâm xanh <b>phải</b> là mặt xanh. Muốn xong một mặt “thật”, bốn cạnh của nó còn phải khớp màu với các tâm bên hông. Xong một mặt mà hông lệch thì chưa xong gì cả.</p>',
      '<p>Nếu bạn tháo khối ra rồi lắp bừa, chỉ một phần mười hai số cách lắp là giải được. Lắp nhầm một góc bị xoay thì ngồi tới sáng cũng không về. Gặp khối “không thể giải”, hãy nghi có ai đã tháo nó.' + C('goc', 'Nhìn các góc') + '</p>'
    ] },
    chucai: { title: 'Bảng chữ cái để đọc công thức', t: [
      '<p><b>R</b> là mặt phải, <b>U</b> mặt trên, <b>F</b> mặt trước. Xoay theo chiều kim đồng hồ.' + C('R', 'R') + C('U', 'U') + C('F', 'F') + '</p><p>Thêm dấu phẩy là xoay ngược.' + C('Rp', 'R’') + C('Up', 'U’') + C('Fp', 'F’') + '</p>',
      '<p>Còn <b>L</b> trái, <b>D</b> đáy, <b>B</b> sau. Số 2 là nửa vòng, như R2. “Theo chiều kim đồng hồ” nghĩa là khi bạn <b>nhìn thẳng vào mặt đó</b>, nên L trông như đi ngược với R. Ai cũng nhầm chỗ này một lần.</p>',
      '<p>Nhờ bảng chữ này, một ca trộn viết được thành một dòng. Ca kỷ lục là B2 D2 B2 D R2 U’ F2 D’ U’ B’ D2 B2 U2 R2 D F D’ F2 R. Trộn đúng dòng ấy, bạn cầm trên tay đúng khối ở Quảng Châu.' + C('kyluc', 'Thử') + '</p>'
    ] },
    cach: { title: 'Bốn bước cho người mới', t: [
      '<ol><li><b>Chữ thập</b> ở một mặt.' + C('b1', 'Bước 1') + '</li><li><b>Tầng một</b>: bốn góc.' + C('b2', 'Bước 2') + '</li><li><b>Tầng hai</b>: bốn cạnh.' + C('b3', 'Bước 3') + '</li><li><b>Tầng cuối</b>.' + C('b4', 'Bước 4') + '</li></ol><p>Đa số người lớn mất một, hai cuối tuần. Trẻ con nhanh hơn, và sẽ nhắc bạn điều đó.</p>',
      '<p>Bước 2 chỉ cần một câu thần chú: đặt góc cần tìm ngay phía trên chỗ của nó, rồi lặp <b>R U R’ U’</b> tới khi nó ngồi đúng.' + C('sau', 'Câu thần chú') + '</p><p>Bước 4 chia nhỏ: chữ thập trên, khớp cạnh, đặt góc đúng chỗ, xoay góc. Mỗi việc một công thức.</p>',
      '<p>Dân thi đấu đi đường <b>CFOP</b>: chữ thập, rồi nhét góc và cạnh thành từng cặp (F2L), rồi tầng cuối trong hai công thức (OLL, PLL). Tổng cộng 78 công thức cho tầng cuối. Kỷ lục 2,51 giây gộp thêm bước nữa: làm chữ thập kèm luôn hai cặp, rồi kết tầng cuối bằng <b>một</b> công thức.' + C('kyluc', 'Xem') + '</p>'
    ] },
    nhanh: { title: 'Nhanh là nhìn trước, không phải xoay nhanh', t: [
      '<p>Người mới xoay rồi dừng, tìm, xoay, dừng. Người giỏi xoay <b>chậm mà không dừng</b>, vì trong lúc tay làm cặp này thì mắt đã tìm cặp sau.' + C('tua', 'Xoay liền mạch') + '</p>',
      '<p>Lên dưới một phút: thuộc cách bốn bước. Dưới 30 giây: học nhét cặp. Dưới 15 giây: học trọn công thức tầng cuối và nhìn trước. Mỗi mốc thường tốn vài tháng, và mốc sau lâu hơn mốc trước.</p>',
      '<p>Bài tập ít người chịu làm: bật máy đếm nhịp, mỗi nhịp một nước, giải cả khối <b>không dừng lần nào</b>. Dừng một lần là máy đếm nhịp đang nhanh quá so với mắt bạn, vặn chậm lại.' + C('0.4', 'Bật tốc độ chậm') + C('tron', 'Rồi trộn') + '</p>'
    ] },
    thi: { title: 'Đi thi thì sao', t: [
      '<p>Mỗi vòng giải <b>năm lần</b>. Bỏ lần nhanh nhất và lần chậm nhất, lấy trung bình ba lần còn lại. Ai cũng đăng ký được, chậm mấy cũng được.</p>',
      '<p>Trước mỗi lần có <b>15 giây</b> nhìn khối, không được xoay. Đặt xuống mà còn lệch một nước thì cộng 2 giây. Lệch hơn thì lần đó coi như bỏ.</p><p>Tự tay úp hai bàn tay lên đồng hồ, nhấc lên là chạy, đập xuống là dừng.</p>',
      '<p>Kỷ lục trung bình thế giới là <b>3,51 giây</b>, của Yiheng Wang (Trung Quốc), tháng 6/2026. Kỷ lục Việt Nam: <b>Đỗ Quang Hưng</b>, 3,58 giây một lần và 5,59 giây trung bình, tháng 11/2026. Ở vòng có kỷ lục 2,51, bốn lần còn lại của Geng là 3,99, 3,21, 4,42 và 4,75. Nhanh nhất thế giới cũng có lần chậm.</p>'
    ] },
    mua: { title: 'Mua khối nào', t: [
      '<p>Mua khối <b>3 × 3 loại xoay trơn có nam châm</b>, tầm một, hai trăm nghìn đồng là dùng tốt cả năm. Khối quà tặng rít tay làm người ta bỏ cuộc sớm.</p>',
      '<p>Khối mới nên chỉnh ốc cho vừa tay: lỏng quá thì bung, chặt quá thì khựng. Nhỏ một giọt dầu silicon mỗi vài tuần. Đừng dùng dầu ăn hay dầu máy, nhựa sẽ hỏng.</p>',
      '<p>Còn 2 × 2 (chỉ có góc, hợp trẻ nhỏ), kim tự tháp, 4 × 4, 5 × 5, khối giải bằng một tay, khối giải bịt mắt. Giải bịt mắt là ghi nhớ cả khối trước, rồi mới nhắm mắt xoay. Kỷ lục được Guinness ghi nhận năm 2026: <b>11,56 giây</b>, tính cả lúc nhớ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Trộn</b>: xáo trước khi giải.' + C('tron', 'Xem') + '</li><li><b>Tâm, cạnh, góc</b>: ba loại mẩu.</li><li><b>Công thức</b>: chuỗi nước viết sẵn cho một tình huống.</li></ul>',
      '<ul><li><b>F2L</b>: xong hai tầng dưới.' + C('b3', 'Xem') + '</li><li><b>OLL, PLL</b>: hai bước của tầng cuối.</li><li><b>Inspection</b>: 15 giây nhìn trước.</li><li><b>DNF</b>: lần giải không tính.</li></ul>',
      '<ul><li><b>TPS</b>: số nước mỗi giây.</li><li><b>Look-ahead</b>: nhìn trước.</li><li><b>X-cross</b>: chữ thập kèm luôn một cặp.</li><li><b>Ao5</b>: trung bình năm lần, bỏ hai đầu.</li><li><b>Số của Chúa</b>: 20.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người chưa từng giải', icon: '🧩', intro: 'Khối ấy nằm trong ngăn kéo từ năm 2009, xong đúng một mặt.', order: ['mau', 'chucai', 'cach', 'nhanh', 'mua', 'thi', 'thuatngu'],
      notes: { mau: 'Xong một mặt là chuyện may rủi. Xong một tầng mới là biết làm.', cach: 'Làm bước một thật nhiều lần cho chán đi, rồi hãy qua bước hai.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con tôi xin mua khối thứ bảy. Nó bảo khối này khác.', order: ['mua', 'mau', 'cach', 'thi', 'nhanh', 'chucai', 'thuatngu'],
      notes: { mua: 'Một khối tốt hơn ba khối rẻ. Khối thứ bảy thì quả thật có khác, nhưng ít thôi.', thi: 'Giải đấu rất hiền: các em đứng trộn khối và chấm giờ cho nhau.' } },
    { id: 'toan', name: 'Người thích toán', icon: '➗', intro: '43 tỷ tỷ cách xáo, và tối đa 20 nước để về. Tôi cần một cốc cà phê.', order: ['mau', 'chucai', 'nhanh', 'cach', 'thi', 'mua', 'thuatngu'],
      notes: { mau: 'Con số 43 tỷ tỷ đếm được bằng giai thừa, xem ở tầng 3.', chucai: 'R U R’ U’ là một giao hoán tử. Các công thức hay đều xây từ thứ này.' } },
    { id: 'thi-dau', name: 'Người muốn nhanh', icon: '⏱️', intro: 'Một phút hai mươi. Tôi muốn dưới ba mươi giây trước Tết.', order: ['nhanh', 'cach', 'thi', 'mua', 'chucai', 'mau', 'thuatngu'],
      notes: { nhanh: 'Tay bạn đã đủ nhanh. Mắt thì chưa.', cach: 'Bỏ thói quen làm tầng một rồi tầng hai. Gộp lại.' } },
    { id: 'nguoi-lon', name: 'Người ngoài 40', icon: '👓', intro: 'Học công thức ở tuổi này giống học số điện thoại mới. Được, nhưng phải gọi nhiều lần.', order: ['cach', 'mau', 'chucai', 'mua', 'nhanh', 'thi', 'thuatngu'],
      notes: { cach: 'Mỗi tối một bước, ghi ra giấy dán cạnh ấm trà.', nhanh: 'Không cần nhanh. Giải xong trong lúc chờ ấm nước sôi là vui rồi.' } }
  ],
  close: { title: 'Lời kết: từ Thái Minh tới Geng Xuanyi', verb: 'xoay', t: [
    '<p>22,95 giây của năm 1982 từng là nhanh nhất thế giới. Bây giờ một em học sinh chăm tập vài tháng có thể làm được.' + C('kyluc', '▸ Xem lại 2,51 giây') + '</p>',
    '<p>Thái Minh không có video dạy, không có khối trơn, không có ai ghi sẵn công thức cho cậu. Sau giải, cậu viết hẳn một cuốn sách chỉ cách giải cho người khác.' + C('b1', '▸ Bước một của bạn') + '</p>',
    '<p>Kỷ lục nào rồi cũng bị phá. Cái còn lại là buổi tối bạn đặt mẩu cuối cùng vào chỗ và gọi cả nhà ra xem. Cảm giác ấy ở giây thứ ba hay ở phút thứ ba mươi thì cũng giống nhau.' + C('tua', '▸ Về nguyên') + '</p>'
  ], challenge: [
    '<p>Trên hình, bấm Trộn, rồi chỉ dùng mắt tìm mẩu cạnh <b>trắng đỏ</b>. Nó đang nằm ở đâu trên hình trải?</p>',
    '<p>Với khối thật, làm chữ thập năm lần liền mà không nhìn hướng dẫn. Lần thứ năm mất bao lâu?</p>',
    '<p>Giải năm lần, bỏ lần nhanh nhất và chậm nhất, tính trung bình ba lần. Ghi lại ngày hôm nay. Một tháng sau đo lại.</p>'
  ] },
  warn: '<p><b>Giữ tay</b></p><ul><li>Tập nhiều giờ liền dễ đau cổ tay, đau gốc ngón cái. Cứ 20 phút nghỉ một lần, duỗi và xoay cổ tay.</li><li>Tê ngón tay hoặc đau kéo dài hơn hai tuần thì nghỉ tập và đi khám.</li><li>Khối nhỏ có mẩu bung ra được, để xa trẻ dưới ba tuổi. Khối có nam châm mà vỡ thì vứt ngay: nuốt nhiều viên nam châm rất nguy hiểm.</li></ul>',
  next: [
    ['Từng bước giải tầng cuối', 'Sáu công thức, có hình xoay chậm.'],
    ['Khối 2 × 2 cho bé', 'Chỉ có góc, xong trong một buổi chiều.'],
    ['Giải bịt mắt', 'Biến khối rubik thành một câu chuyện để nhớ.']
  ]
};
window.GUIDE.deep = {
  mau: [
    ['Cơ chế: 43 tỷ tỷ từ đâu ra', '<div class="calc">góc: 8! cách xếp × 3⁷ cách xoay<br>cạnh: 12! cách xếp × 2¹¹ cách lật<br>chia 2 vì không đổi được đúng hai mẩu<br>= 43.252.003.274.489.856.000</div><p>Mẩu góc thứ tám và cạnh thứ mười hai bị ép hướng theo các mẩu trước, nên số mũ là 7 và 11.</p>'],
    ['Lịch sử: số 20', '<p>Năm 2010, một nhóm nghiên cứu dùng máy tính chứng minh thế nào cũng về được trong tối đa <b>20 nước</b>, nếu nửa vòng cũng tính là một nước. Con người thì đi đường vòng: người mới tốn hơn một trăm nước, dân thi đấu khoảng 55 đến 60.</p>']
  ],
  thi: [
    ['Số liệu: kỷ lục rơi xuống thế nào', '<table class="mini"><tr><th>Năm</th><th>Người</th><th>Giây</th></tr><tr><td>1982</td><td>Thái Minh</td><td>22,95</td></tr><tr><td>2018</td><td>Yusheng Du</td><td>3,47</td></tr><tr><td>2023</td><td>Max Park</td><td>3,13</td></tr><tr><td>2025</td><td>Xuanyi Geng</td><td>3,05</td></tr><tr><td>2/2026</td><td>Teodor Zajder</td><td>2,76</td></tr><tr><td>10/2026</td><td>Xuanyi Geng</td><td>2,51</td></tr></table>'],
    ['Tranh luận: một lần hay trung bình', '<p class="debate"><b>Phía một lần:</b> con số nhanh nhất ai cũng hiểu, và nó làm người ngoài muốn xem. <b>Phía trung bình:</b> một lần có thể gặp ca trộn may, trung bình năm lần mới nói ai giỏi. Giải đấu xếp hạng bằng trung bình, còn báo chí đăng con số một lần. Cả hai đều có lý của mình.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Các kỷ lục gần đây chủ yếu tới từ <b>Trung Quốc</b>, <b>Ba Lan</b> và <b>Mỹ</b>. Giải thế giới 2025 ở Seattle có 1.864 người dự.</p><p><b>Việt Nam</b> có nhiều giải chính thức mỗi năm, có cả giải vô địch quốc gia.</p>',
    '<p>Rẻ, nhỏ, có video dạy miễn phí, không cần sân: vì thế môn này lan nhanh trong trường học. Kỷ lục Việt Nam 3,58 giây của Đỗ Quang Hưng chỉ cách kỷ lục thế giới khoảng một giây.</p>',
    '<p>Mọi giải chính thức nằm trên trang của Hiệp hội khối lập phương thế giới (WCA), lọc theo Việt Nam là ra lịch. Đăng ký sớm, vì giải trong nước thường hết chỗ.</p>'
  ],
  events: [
    ['Vô địch thế giới WCA 2027', '22–25/7/2027', 'Uppsala, Thụy Điển', 'kênh YouTube của giải và của WCA'],
    ['Vô địch Việt Nam', 'hằng năm', 'đổi thành phố', 'xem lịch ở trang WCA, mục Việt Nam'],
    ['Giải WCA địa phương', 'quanh năm', 'Hà Nội, TP.HCM và nhiều tỉnh', 'tới xem miễn phí, tự đăng ký thi']
  ]
};
})();
