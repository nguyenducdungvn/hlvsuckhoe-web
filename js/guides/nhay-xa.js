/* Nội dung bài "Nhảy xa cho người mới: loạt nhảy hay nhất vẫn thua" – khung ở js/guide.js, minh họa ở stage-nhay-xa.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-xa-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người nhảy hay nhất đêm ấy lại thua', t: [
    '<p>Tokyo, 30/8/1991, chung kết nhảy xa giải vô địch thế giới. Carl Lewis đã mười năm không thua ai. Đêm ấy anh nhảy bốn lần liền trên 8,80 mét. Chưa ai từng làm được thế.</p><p>Và anh <b>thua</b>.' + C('powell', 'Xem cú nhảy đã thắng anh') + '</p>',
    '<p>Ở lượt thứ năm, Mike Powell bay 8,95 mét, xa hơn kỷ lục thế giới đã đứng từ năm 1968. Lewis còn hai lượt. 8,87. Rồi 8,84. Hết.' + C('tokyo', 'Từng lượt một') + '</p>',
    '<p>Nhảy xa không lấy trung bình. Nó chỉ hỏi: lần xa nhất của anh là bao nhiêu? Bài này xem một cú nhảy tám mét gồm những gì, và vì sao một phần ba số lần nhảy ở giải lớn không được đo.' + C('van', 'Mép ván') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: trò chơi cũ nhất sân trường', t: [
    '<p>Nhảy qua vũng nước. Ai cũng từng chơi. Nhảy xa là đúng trò ấy, chỉ khác là vũng nước rộng <b>tám mét</b>.' + C('ngoi', 'Kiểu dễ nhất') + '</p>',
    '<p>Người giỏi không trông như đang nhảy. Họ trông như <b>chạy tiếp</b> trên không, thêm hai bước nữa, vào chỗ không có đất.' + C('keo', 'Chạy trên không') + '</p>',
    '<p>Cả cú bay chưa đầy một giây. Quay chậm mới thấy: ngực mở, tay vòng, rồi cả người gấp lại, hai gót với ra trước, cố chạm vào tương lai thêm vài xăng-ti-mét.' + C('uon', 'Ưỡn thân') + '</p>'
  ] },
  blocks: {
    nhip: { title: 'Bốn việc: chạy, giậm, bay, chạm', t: [
      '<ul><li><b>Chạy</b> chừng 40 mét, nhanh nhất ở bước cuối.</li><li><b>Giậm</b> một chân lên ván trắng.</li><li><b>Bay</b>, giữ thân khỏi đổ.</li><li><b>Chạm cát</b> bằng gót.' + C('powell', 'Xem đủ bốn việc') + '</li></ul>',
      '<p>Việc quan trọng nhất là việc đầu. Nhảy xa gần như là một cuộc <b>thi chạy</b>: Lewis và Powell đều chạy nhanh cỡ dân chạy 100 mét. Năm ngày trước đêm ấy, Lewis vừa phá kỷ lục thế giới 100 mét.</p>',
      '<p>Bước áp cuối dài và thấp, bước cuối ngắn lại. Nhờ vậy hông hạ xuống rồi bật lên mà ít mất tốc độ. Người mới thường làm ngược: với chân tới ván, tự phanh mình.' + C('g45', 'Phanh quá nhiều') + '</p>'
    ] },
    goc: { title: 'Bay dốc bao nhiêu', t: [
      '<p>Sách nói 45 độ là xa nhất. Người nhảy xa giậm chỉ quanh <b>20 độ</b>. Thử xem.' + C('g45', '45 độ') + C('g21', '21 độ') + C('g15', '15 độ') + '</p>',
      '<p>45 độ đúng với quả bóng được ném cùng một sức ở mọi góc. Người thì khác: muốn bật dốc hơn phải <b>trả bằng tốc độ</b>. Dốc 45 độ thì gần như phải dừng lại mà bật.' + C('g45', 'Cái giá') + '</p>',
      '<p>Linthorne và cộng sự (2005) cho vận động viên nhảy ở đủ góc rồi đo. Ghép tốc độ giảm dần vào công thức, góc tốt nhất rơi vào khoảng hơn 20 độ, sát với góc họ thật sự dùng. Cơ thể tìm ra trước, phép tính xác nhận sau.' + C('g21', '21 độ') + '</p>'
    ] },
    kieu: { title: 'Ba kiểu trên không', t: [
      '<ul><li><b>Ngồi</b>: co hai chân. Dễ nhất.' + C('ngoi', 'Ngồi') + '</li><li><b>Ưỡn</b>: mở ngực, vòng tay.' + C('uon', 'Ưỡn') + '</li><li><b>Cắt kéo</b>: chạy trên không.' + C('keo', 'Cắt kéo') + '</li></ul>',
      '<p>Không kiểu nào làm bạn bay xa thêm. Rời ván rồi thì đường bay đã định. Các kiểu chỉ giải một việc: cú giậm làm người <b>muốn lộn về trước</b>, và phải chống lại nó để còn duỗi được chân.' + C('keo', 'Quạt chân') + '</p>',
      '<p>Quạt chân và vòng tay hút bớt độ xoay của thân, như người đứng trên ghế xoay quay tay. Thập niên 1970 có người tính ngược lại: đã muốn lộn thì <b>cho lộn</b> hẳn một vòng rồi đáp. Bay được thật. Liên đoàn cấm ngay vì sợ gãy cổ.</p>'
    ] },
    luat: { title: 'Luật: mép ván và vết gần nhất', t: [
      '<ul><li>Không được giậm quá <b>mép ván</b>.' + C('pham', 'Quá vạch') + '</li><li>Đo từ mép ván tới vết chạm cát <b>gần nhất</b>.' + C('tay', 'Chống tay ra sau') + '</li><li>Giậm trước ván thì vẫn tính, chỉ thiệt.</li></ul>',
      '<p>Từ cuối năm 2021, mũi giày vượt qua <b>mặt phẳng đứng</b> của mép ván là hỏng, máy quay soi được tới milimét. Trước đó phải in vết lên dải đất nặn mới tính.' + C('van', 'Phóng to') + '</p>',
      '<p>Gió xuôi quá 2 m/s: cú nhảy vẫn tính thứ hạng, không tính kỷ lục. Lewis đêm ấy có 8,91 mét với gió 2,9. Nếu gió nhẹ hơn chút, anh đã phá kỷ lục trước Powell một lượt.' + C('tokyo', 'Lượt thứ tư') + '</p>'
    ] },
    kyluc: { title: 'Xa tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam</td><td>8,95 m</td><td>7,98 m</td></tr><tr><td>Nữ</td><td>7,52 m</td><td>6,68 m</td></tr></table><p>Kỷ lục Việt Nam: Nguyễn Tiến Trọng (2019) và Bùi Thị Thu Thảo (2017).' + C('powell', '8,95 mét') + '</p>',
      '<p>Trước Powell là Bob Beamon: Mexico 1968, 8,90 mét, hơn kỷ lục cũ tới 55 xăng-ti-mét. Thước quang học của ban tổ chức không đo xa tới thế, phải đi tìm thước dây.' + C('tokyo', '23 năm sau') + '</p>',
      '<p>Từ 1991 tới cuối 2026 chưa ai qua 8,95 với gió hợp lệ. Ở ta, Bùi Thị Thu Thảo từng vô địch Á vận hội 2018. Lứa kế tiếp có Trần Thị Loan, vàng SEA Games 33 với 6,53 mét, và Hà Thị Thúy Hằng về nhì.</p>'
    ] },
    thu: { title: 'Muốn thử: đo đà bằng bước chân', t: [
      '<p>Hố cát xới tơi, sâu, không đá. Bắt đầu với đà <b>7 – 9 bước</b>, nhảy kiểu ngồi. Tìm chân giậm: chân nào bạn đưa ra khi trượt trên sàn trơn thì chân kia thường là chân giậm.' + C('ngoi', 'Kiểu ngồi') + '</p>',
      '<ul><li>Muốn giậm trúng ván: đứng ở ván <b>chạy ngược</b> đúng số bước, đánh dấu chỗ giậm. Đó là điểm xuất phát.</li><li>Chạy đà lần nào cũng như lần nào. Đừng nhìn ván ở ba bước cuối.</li><li>Đáp bằng gót, gập gối, đổ người <b>ra trước</b>.' + C('tay', 'Đừng đổ ra sau') + '</li></ul>',
      '<p>Mỗi buổi 8 – 10 lần nhảy là đủ, chừa hai ngày nghỉ. Muốn xa hơn thì tập chạy nhanh. Trong thực tế, chạy nhanh thêm 0,1 m/s thường đáng giá cả chục xăng-ti-mét, hơn mọi chỉnh sửa trên không.' + C('g21', 'Tốc độ và góc') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Ván giậm</b>: tấm trắng rộng 20 cm.</li><li><b>Đà</b>: đoạn chạy lấy tốc độ.</li></ul>',
      '<ul><li><b>w</b> sau con số: có gió xuôi quá 2 m/s.</li><li><b>X</b>: hỏng. <b>NM</b>: cả buổi không có lần nào hợp lệ.</li></ul>',
      '<ul><li><b>Bước áp cuối</b>: bước hạ hông.</li><li><b>Góc bay</b>: hướng của trọng tâm lúc rời ván.</li><li><b>Khoảng cách thật</b>: đo từ mũi giày, không từ mép ván. Hay hơn, nhưng không phải kết quả.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Bay đẹp thế mà cờ đỏ?', order: ['luat', 'nhip', 'kieu', 'kyluc', 'goc', 'thu', 'thuatngu'],
      notes: { luat: 'Người ta soi mũi giày chứ không soi cú bay. Bay đẹp nhất buổi thường là cú hỏng.', nhip: 'Nhìn ba bước cuối. Ai phải với chân tới ván là mất nửa mét rồi.' } },
    { id: 'hoc-sinh', name: 'Học sinh', icon: '🎒', intro: 'Thi thể dục, em nhảy ba mét rưỡi, ngồi bệt ra sau, còn ba mét.', order: ['thu', 'luat', 'nhip', 'kieu', 'goc', 'kyluc', 'thuatngu'],
      notes: { thu: 'Nửa mét ấy lấy lại dễ nhất: đáp xong đổ sang bên, đừng ngồi xuống.', luat: 'Giậm trước ván vẫn được đo. Đừng dừng lại giữa chừng.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '👟', intro: 'Bốn mươi mét chạy để đặt một bàn chân vào hai mươi xăng-ti-mét.', order: ['nhip', 'luat', 'goc', 'kieu', 'kyluc', 'thu', 'thuatngu'],
      notes: { nhip: 'Gió đổi là đà đổi. Tôi dời vạch xuất phát nửa bàn chân mỗi lượt.', kyluc: 'Lewis dạy tôi một điều: nhảy hay nhất đời vẫn có thể về nhì. Cứ nhảy.' } },
    { id: 'trong-tai', name: 'Trọng tài mép ván', icon: '🚩', intro: 'Tôi nhìn một mép gỗ suốt ba tiếng.', order: ['luat', 'nhip', 'thuatngu', 'kyluc', 'thu', 'kieu', 'goc'],
      notes: { luat: 'Hồi dùng đất nặn, ai cũng cãi được. Giờ có hình rồi, họ chỉ thở dài.', thu: 'Ở giải trường, tôi nhắc các em lùi vạch đà trước khi giơ cờ lần thứ hai.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Bài toán ném xiên, có điều quả bóng biết mệt.', order: ['goc', 'nhip', 'kieu', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { goc: 'Bài học chung: công thức đúng mà giả thiết sai thì kết quả vẫn sai.', kieu: 'Trên không, tổng độ xoay không đổi. Chỉ chuyển nó từ thân sang tay chân thôi.' } }
  ],
  close: { title: 'Lời kết: trở lại Tokyo', verb: 'xem', t: [
    '<p>Trước đêm ấy, Powell gặp Lewis mười lăm lần, thua cả mười lăm. Lượt cuối anh để hỏng, rồi ngồi nhìn Lewis nhảy nốt.' + C('powell', '▸ Xem lại 8,95') + '</p>',
    '<p>Xem lại từng lượt. Từ lượt ba tới lượt sáu của Lewis, không lượt nào kém 8,83 mét.' + C('tokyo', '▸ Mười hai lượt') + '</p>',
    '<p>Người ta nhớ kẻ thắng, còn dân nhảy xa thì nhớ cả hai. Loạt nhảy đều nhất lịch sử và cú nhảy xa nhất lịch sử xảy ra trong cùng một đêm, trên cùng một hố cát.' + C('powell', '▸ Lượt thứ năm') + C('tokyo', '▸ Cả đêm') + '</p>'
  ], challenge: [
    '<p>Đếm 9 bước dài ngoài sân. Đó là gần bằng một cú nhảy của Powell. Đi lại quãng ấy một lần rồi tưởng tượng không chạm đất.</p>',
    '<p>Nhảy ba lần với đà 5 bước, ba lần với đà 9 bước. Xa hơn bao nhiêu? Đó là phần của tốc độ.</p>',
    '<p>Lấy bảng kết quả một chung kết, đếm số chữ X trên tổng số lượt. Có gần một phần ba không?</p>'
  ] },
  warn: '<p><b>Trước khi nhảy</b></p><ul><li>Xới cát, nhặt đá, thủy tinh. Cát nén cứng dễ làm gãy cổ chân.</li><li>Khởi động kỹ bắp đùi sau, chỗ hay rách nhất khi giậm.</li><li>Đau gót, đau gân gót kéo dài: nghỉ giậm nhảy vài tuần.</li><li>Không lộn nhào vào hố cát. Đập gáy: nằm yên, giữ cổ, gọi 115.</li></ul>',
  next: [
    ['Nhảy ba bước', 'Cùng đường chạy, cùng hố cát, thêm hai lần chạm đất.'],
    ['Chạy các cự ly', 'Phần quan trọng nhất của cú nhảy xa.'],
    ['Nhảy cao', 'Đổi hướng cú giậm lên trời.']
  ]
};
window.GUIDE.deep = {
  goc: [
    ['Cơ chế: tính một cú nhảy', '<div class="calc">Rời ván 9,6 m/s, góc 21°.<br>Đi ngang: 9,6 × cos 21° ≈ 9,0 m/s.<br>Đi lên: 9,6 × sin 21° ≈ 3,4 m/s.<br>Trọng tâm bắt đầu cao hơn lúc chạm cát khoảng 0,66 m → bay chừng 0,86 giây.<br>9,0 × 0,86 ≈ 7,7 m, cộng phần thân vươn trước ván và chân duỗi khi đáp ≈ 8,4 m.</div>'],
    ['Nghiên cứu: góc tốt nhất', '<p>Linthorne, Guzman và Bridgett (J Sports Sci, 2005) đo tốc độ, độ cao và góc khi rời ván của vận động viên nhảy với nhiều góc khác nhau. Tốc độ giảm rõ khi góc tăng, nên góc tốt nhất thấp hơn 45 độ rất nhiều. <a href="https://doi.org/10.1080/02640410400022011" rel="noopener">Bài gốc</a>.</p>']
  ],
  luat: [
    ['Tranh luận: bỏ tấm ván?', '<p class="debate"><b>Phía muốn bỏ:</b> khoảng một phần ba số lần nhảy ở giải lớn không được đo, khán giả chán. Năm 2025 liên đoàn thử vùng giậm rộng 40 cm, đo từ đúng chỗ đặt chân, tỉ lệ hỏng còn khoảng 13%. <b>Phía giữ:</b> giậm trúng ván là một nửa kỹ năng của môn này; Carl Lewis gọi ý tưởng ấy là trò đùa Cá tháng Tư. Tháng 12/2025, sau khi hỏi vận động viên, liên đoàn bỏ kế hoạch.</p>']
  ],
  kyluc: [
    ['Số liệu: sáu lượt của hai người', '<table class="mini"><tr><th>Lượt</th><th>Powell</th><th>Lewis</th></tr><tr><td>1</td><td>7,85</td><td>8,68</td></tr><tr><td>2</td><td>8,54</td><td>X</td></tr><tr><td>3</td><td>8,29</td><td>8,83 (gió)</td></tr><tr><td>4</td><td>X</td><td>8,91 (gió)</td></tr><tr><td>5</td><td>8,95</td><td>8,87</td></tr><tr><td>6</td><td>X</td><td>8,84</td></tr></table><p>Theo World Athletics. Chữ “gió”: xuôi quá 2 m/s.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh gần đây: <b>Hy Lạp, Jamaica, Ý, Mỹ</b>, nữ có Đức, Mỹ. Ở <b>Việt Nam</b>, nhảy xa là một trong những môn điền kinh gần gũi nhất: trường nào có hố cát là có nhảy xa.</p>',
    '<p>Mỗi người sáu lượt, cả cuộc thi chừng một giờ rưỡi. Hay nhất là ba lượt cuối, khi chỉ còn nhóm dẫn đầu và ai cũng liều. Xem kèm bảng điểm để biết người này đang cần bao nhiêu.</p>',
    '<p>Nữ Việt Nam có truyền thống ở môn này: từ Bùi Thị Thu Thảo tới Trần Thị Loan và Hà Thị Thúy Hằng, vàng SEA Games hay về tay ta. Á vận hội 2026 thì Loan đứng thứ bảy với 6,18 mét. Khoảng cách từ khu vực tới châu lục đo được bằng cát.</p>'
  ],
  events: [
    ['Diamond League', 'tháng 5 – 8/2027', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân, ngồi ngang hố cát'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
