/* Nội dung bài "Pilates cho người mới" – khung ở js/guide.js, minh họa ở stage-pilates.js
   Viết 22/12/2026. Joseph Pilates ở trại Knockaloe theo National Geographic và Knockaloe Charitable Trust; hiệu quả với đau lưng theo tổng quan Cochrane; tập ở nhà, Hundred theo Peloton. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'pilates-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một cái tên trong tờ báo trại', t: [
    '<p>Đảo Man, giữa biển Ireland, tháng 1/1917. Trong hàng rào thép gai trại Knockaloe, những người Đức bị giữ vì chiến tranh tự làm một tờ báo. Một số báo tường thuật trận quyền Anh mười hiệp, có cãi nhau. Trọng tài tên là <b>Pilates</b>.</p>',
    '<p>Joseph Pilates tới trại ngày 12/9/1915 và ở đó ba năm rưỡi. Hồi nhỏ ông ốm yếu: hen, còi xương. Lớn lên ông làm võ sĩ và diễn xiếc. Ông kể rằng cách tập mang tên mình ra đời ở đó, trên sàn, <b>không cần dụng cụ gì</b>.' + C('tram', 'Xem bài đầu tiên') + '</p>',
    '<p>Chuyện ông học theo mèo hoang, chuyện ông tháo lò xo giường bệnh làm máy tập: hay, và <b>chưa ai tìm được bằng chứng</b>. Quỹ bảo tồn của trại nói thẳng như vậy. Tôi thấy phần có thật đã đủ đẹp. Một người bị nhốt, và thứ duy nhất ông còn toàn quyền là cơ thể mình. Ông gọi môn này là <b>Contrology</b>: học cách điều khiển.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chậm mà run', t: [
    '<p>Nhìn từ ngoài, một người nằm trên thảm và gần như <b>không làm gì</b>. Nhìn gần, bụng họ đang run.' + C('chan15', 'Vì sao run') + '</p>',
    '<p>Pilates không đếm nhiều. Tám lần, có khi năm. Nhưng lần thứ năm phải giống lần thứ nhất.</p>',
    '<p>Người tập lâu có một thứ dễ nhận ra: họ cúi xuống nhặt chìa khóa mà <b>không phát ra tiếng gì</b>. Không “ối”, không chống tay lên gối. Cái lưng lăn xuống từng đốt rồi lăn lên. Đó là một bài tập hẳn hoi, tên là Roll Up.' + C('cuon', 'Xem') + '</p>'
  ] },
  blocks: {
    lagi: { title: 'Pilates là gì, khác yoga chỗ nào', t: [
      '<p>Các bài tập chậm, có kiểm soát, xoay quanh <b>bụng, lưng, hông</b>. Có hai kiểu:</p><ul><li><b>Trên thảm</b>: chỉ cần cái thảm.</li><li><b>Trên máy</b> (reformer): cái giường trượt có lò xo.</li></ul>',
      '<p>Yoga hay <b>giữ</b> một tư thế và thở. Pilates thì <b>di chuyển</b> tay chân trong khi giữ thân mình đứng yên. Yoga đến từ Ấn Độ, có thiền. Pilates đến từ một võ sĩ người Đức, có lò xo.</p>',
      '<p>Lò xo trên máy làm được hai việc ngược nhau: <b>cản</b> cho nặng thêm, hoặc <b>đỡ</b> cho nhẹ đi. Vì vậy có bài nằm trên máy dễ hơn nằm trên thảm. Người mới hay tưởng máy là cấp cao. Không hẳn.</p>'
    ] },
    lung: { title: 'Khoảng hở dưới lưng', t: [
      '<p>Nằm ngửa, co gối. Luồn bàn tay dưới thắt lưng: có một <b>khe nhỏ</b>. Đó là lưng ở vị trí tự nhiên. Tập làm sao cho khe ấy không phình to ra.' + C('chan90', 'Xem') + '</p>',
      '<p>Chân càng hạ thấp, nó càng kéo lưng cong lên. Bụng phải ghì lại.' + C('chan45', 'Hạ 45 độ') + C('chan15', 'Hạ 15 độ') + '</p>',
      '<p>Quy tắc tôi dùng cho mọi bài nằm ngửa: <b>chân chỉ xuống tới chỗ lưng còn yên</b>. Khe phình ra là hết phần của bụng, tới phần của đốt sống. Nâng chân lên một chút, không ai trừ điểm.</p>'
    ] },
    tho: { title: 'Thở, và The Hundred', t: [
      '<p>Hít bằng mũi, thở ra bằng miệng. Lúc khó nhất thì <b>thở ra</b>.</p>',
      '<p>Bài mở đầu kinh điển tên là <b>The Hundred</b>, tức một trăm. Nằm, nâng đầu vai, vẫy tay: hít năm nhịp, thở ra năm nhịp, mười vòng là một trăm.' + C('tram', 'Đếm cùng') + '</p>',
      '<p>Mỏi cổ trước khi mỏi bụng thì <b>đặt đầu xuống</b>, vẫy tay tiếp. Cằm hơi thu, như kẹp một quả quýt. Gối co 90 độ cho tới khi bạn làm đủ trăm nhịp mà vẫn nói chuyện được.</p>'
    ] },
    bai: { title: 'Bốn bài cho tháng đầu', t: [
      '<ul><li><b>The Hundred</b>, gối co.' + C('tram', 'Xem') + '</li><li><b>Cầu vai</b>: đẩy hông lên.' + C('cau', 'Xem') + '</li><li><b>Bơi</b>: nằm sấp, tay chân so le.' + C('boi', 'Xem') + '</li><li><b>Cuộn lên</b>.' + C('cuon', 'Xem') + '</li></ul>',
      '<p>Mỗi bài 5 tới 8 lần, hai vòng. Mười lăm phút. Nếu Cuộn lên bị giật, co gối và nắm sau đùi kéo nhẹ.</p>',
      '<p>Bộ gốc trong sách năm 1945 của ông có 34 bài, xếp có thứ tự: gập rồi ưỡn, ngửa rồi sấp. Bạn chưa cần học hết. Chỉ cần nhớ ý ấy: <b>gập xong thì ưỡn lại</b>. Cả ngày ngồi máy tính là gập rồi, nên bài Bơi đáng giá hơn một trăm cái gập bụng.</p>'
    ] },
    dungsai: { title: 'Bốn lỗi ai cũng mắc', t: [
      '<ul><li>Nín thở.</li><li>Gồng cổ.</li><li>Nhanh.</li><li>Chân thấp quá sớm.' + C('chan15', 'Xem') + '</li></ul>',
      '<p>Đang tập mà đau nhói ở lưng dưới thì dừng, co gối ôm vào ngực. Mỏi là đúng, đau là sai.</p>',
      '<p>Với lớp máy: hỏi ai chỉnh lò xo, ai kiểm tra máy. Ở Anh, Pilates không phải nghề phải cấp phép, và báo chí 2026 ghi lại vài ca chấn thương vì máy đổ, máy sập. Lớp đông quá, thầy không nhìn thấy bạn, thì về.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một tấm thảm dày hơn thảm yoga một chút.</li><li>Tập chân trần hoặc vớ chống trượt.</li><li>Hai, ba buổi mỗi tuần, 15 tới 30 phút.</li></ul>',
      '<p>Nên học vài buổi đầu có người nhìn, vì sai ở môn này rất khó tự thấy. Lớp thảm rẻ hơn lớp máy nhiều. Sau đó tập ở nhà được.</p>',
      '<p>Sinh xong thì chờ bác sĩ hoặc nữ hộ sinh khám lại rồi mới tập bụng. Loãng xương thì tránh các bài cuộn, gập lưng mạnh. Đang mang thai thì học lớp riêng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Core</b>: thân giữa, gồm bụng, lưng, hông, đáy chậu.</li><li><b>Mat</b>: tập trên thảm.</li><li><b>Reformer</b>: máy giường trượt.</li></ul>',
      '<ul><li><b>Neutral spine</b>: lưng ở vị trí tự nhiên, còn khe nhỏ.</li><li><b>Tabletop</b>: gối và hông cùng vuông góc.' + C('chan90', 'Xem') + '</li><li><b>Roll Up</b>: cuộn lên.' + C('cuon', 'Xem') + '</li></ul>',
      '<ul><li><b>Powerhouse</b>: cách gọi cũ của core.</li><li><b>Cadillac, Wunda chair</b>: hai loại máy khác cũng do ông Pilates nghĩ ra.</li><li>Từ năm 2000, sau một vụ kiện ở New York, “pilates” là tên chung của cách tập. Ai cũng dùng được. Nên hãy hỏi thầy học ở đâu.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi tưởng đi nằm thư giãn. Phút thứ ba, bụng tôi rung như điện thoại.', order: ['lagi', 'lung', 'tho', 'bai', 'dungsai', 'batdau', 'thuatngu'],
      notes: { lung: 'Để hẳn bàn tay dưới lưng mà tập. Tuần sau thì bỏ.', tho: 'Tôi đếm được bốn mươi. Trăm là chuyện của tháng sau.' } },
    { id: 'ngoi-nhieu', name: 'Người ngồi cả ngày', icon: '💻', intro: 'Lưng tôi thẳng từ chín giờ tới chín giờ năm phút.', order: ['bai', 'lung', 'lagi', 'dungsai', 'tho', 'batdau', 'thuatngu'],
      notes: { bai: 'Bài Bơi trước giờ ăn trưa. Đóng cửa phòng họp lại đã.', dungsai: 'Tôi nín thở cả khi gõ email. Giờ mới biết.' } },
    { id: 'sau-sinh', name: 'Mẹ sau sinh', icon: '🍼', intro: 'Tôi không tìm lại eo. Tôi tìm lại cảm giác cái bụng là của mình.', order: ['batdau', 'tho', 'lung', 'bai', 'dungsai', 'lagi', 'thuatngu'],
      notes: { batdau: 'Khám trước, tập sau. Bụng tách thì có bài riêng.', tho: 'Bắt đầu từ thở. Con ngủ trên ngực cũng thở được.' } },
    { id: 'gym', name: 'Dân tập tạ', icon: '🏋️', intro: 'Tôi kéo được một trăm hai mươi ký. Tôi không cuộn lên nổi một lần cho mượt.', order: ['bai', 'dungsai', 'lung', 'tho', 'lagi', 'batdau', 'thuatngu'],
      notes: { bai: 'Cuộn lên mà giật là đang mượn đà. Tôi mượn đà mười năm rồi.', lung: 'Hạ chân 15 độ, không tạ, và run.' } },
    { id: 'dau-lung', name: 'Người đau lưng lâu năm', icon: '🧷', intro: 'Bác sĩ bảo cứ vận động. Tôi hỏi: vận động gì?', order: ['lung', 'dungsai', 'tho', 'bai', 'batdau', 'lagi', 'thuatngu'],
      notes: { lung: 'Tôi giữ gối co cả tháng đầu. Lưng cảm ơn.', dungsai: 'Tê lan xuống chân thì tôi đi khám, không tập ráng.' } }
  ],
  close: { title: 'Lời kết: trở lại hàng rào', verb: 'tập', t: [
    '<p>Trên tờ báo trại năm 1917, tên ông chỉ là tên một trọng tài. Không ai ở đó biết nó sẽ thành tên một môn tập.' + C('tram', '▸ Hít năm, thở năm') + '</p>',
    '<p>Ông mở phòng tập ở New York, viết hai cuốn sách, sống tới 83 tuổi. Vài chục năm sau, tới lượt tôi và bạn nằm xuống sàn.</p>',
    '<p>Cái hàng rào của ta không có thép gai. Nó là cái ghế, cái deadline, cái lưng cứng lúc sáu giờ sáng. <b>Phần còn toàn quyền thì vẫn thế:</b> dài bằng một tấm thảm.' + C('cuon', '▸ Cuộn lên') + '</p>'
  ], challenge: [
    '<p>Bấm ba mức chân, nhìn khe dưới lưng. Mức nào khe bắt đầu phình?</p>',
    '<p>Tối nay nằm xuống sàn, co gối, tay dưới thắt lưng. Thở ra và thử giữ khe ấy yên trong mười hơi.</p>',
    '<p>Ngày mai, mỗi lần đứng dậy khỏi ghế, đứng dậy mà không chống tay.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đau nhói, tê lan xuống chân, yếu chân: dừng và đi khám.</li><li>Đang mang thai, mới sinh, mới mổ, loãng xương: hỏi bác sĩ, học lớp riêng.</li><li>Máy reformer: chưa có người hướng dẫn thì đừng tự lên.</li><li>Đau lưng kéo dài: Pilates là một lựa chọn vận động tốt, không thay cho việc khám.</li></ul>',
  next: [
    ['Yoga', 'Cùng tấm thảm, thêm phần đứng yên.'],
    ['Thái cực quyền', 'Cũng chậm, nhưng đứng.'],
    ['Cái ghế', 'Đứng dậy năm lần, không chống tay.']
  ]
};
window.GUIDE.deep = {
  lung: [
    ['Phép tính: hai cái chân kéo lưng mạnh cỡ nào', '<div class="calc">người 55 kg: hai đùi ≈ 11 kg, hai cẳng và bàn chân ≈ 6,7 kg<br>gối co 90°: 11 × 0 + 6,7 × 0,2 m → ≈ 13 N·m<br>chân thẳng, chếch 45°: 17,7 kg × 0,42 m × cos 45° → ≈ 52 N·m<br>chân thẳng, chếch 15°: 17,7 kg × 0,42 m × cos 15° → ≈ 70 N·m</div><p>Từ gối co tới chân duỗi 45 độ, việc của bụng tăng gấp bốn. Khối lượng chân theo bảng nhân trắc của Winter; chiều dài là giả định cho người cao chừng 1 m 60.</p>']
  ],
  bai: [
    ['Bằng chứng: Pilates có giúp đau lưng không', '<table class="mini"><tr><td>So với gần như không tập</td><td>đau giảm thêm chừng 14 điểm trên thang 100, trong ba tháng đầu</td></tr><tr><td>So với bài tập khác</td><td>chưa thấy hơn rõ rệt</td></tr><tr><td>Chất lượng bằng chứng</td><td>thấp tới trung bình</td></tr><tr><td>Tác hại</td><td>nhẹ hoặc không có</td></tr></table><p>Tổng quan Cochrane gộp 10 thử nghiệm, 510 người đau lưng dưới.' + C('sokhong', 'So với không tập') + C('sokhac', 'So với tập khác') + '</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Môn này <b>không có giải đấu lớn</b>, và đó là một phần cái hay của nó. Ở Mỹ, số người tập tăng từ 9,2 lên 12,9 triệu trong vài năm, nhanh nhất trong các kiểu tập.</p>',
    '<p>Ở Việt Nam, phòng tập mọc nhiều ở Hà Nội, TP.HCM, Đà Nẵng. Lớp thảm có cả trong nhiều phòng gym.</p>',
    '<p>Muốn xem đỉnh cao thì xem các vũ công: Martha Graham từng là khách của phòng tập ông Pilates ở New York.</p>'
  ],
  events: [
    ['Pilates Day', 'mỗi năm, thường đầu tháng 5; ngày 2027 chưa thấy công bố', 'nhiều nước', 'lớp học mở, xem phòng tập gần bạn'],
    ['Xem ở nhà', 'lúc nào cũng được', 'YouTube', 'tìm “Return to Life mat”, chọn bản cho người mới'],
    ['Đảo Man', 'quanh năm', 'làng Patrick, cạnh trại Knockaloe cũ', 'trung tâm tư liệu của Knockaloe Charitable Trust']
  ]
};
})();
