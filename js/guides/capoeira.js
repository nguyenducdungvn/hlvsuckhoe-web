/* Nội dung bài "Capoeira cho người mới" – khung ở js/guide.js, minh họa ở stage-capoeira.js
   Viết 22/12/2026. Lịch sử, kỹ thuật theo Wikipedia; vòng tròn capoeira theo UNESCO. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'capoeira-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai tháng tù vì nhào lộn', t: [
    '<p>Brazil, năm 1890. Bộ luật hình sự mới có một điều phạt những ai <i>“tập các bài nhanh nhẹn và khéo léo của thân thể, gọi là capoeira”</i> ngoài đường phố. Mức án: <b>hai tới sáu tháng tù</b>. Người cầm đầu thì gấp đôi.</p>',
    '<p>Người ta vẫn tập. Ở khu nghèo, ở bến cảng, ở Bahia. Môn này do những người gốc Phi bị bắt làm nô lệ và con cháu họ giữ lại.</p>',
    '<p>Năm 2014, UNESCO ghi vòng tròn capoeira vào danh sách di sản của nhân loại.' + C('vongroda', 'Xem') + ' Từ nhà tù tới di sản mất một trăm hai mươi bốn năm. Trong ngần ấy năm, các động tác hầu như không phải xin lỗi ai.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đá nhau mà như hỏi thăm', t: [
    '<p>Hai người bước vào giữa vòng. Một người đá. Người kia <b>không đỡ</b>, chỉ cúi xuống cho cái chân bay qua, rồi từ chỗ cúi ấy trả lời bằng một cú khác.' + C('xoaychan', 'Xem') + '</p>',
    '<p>Người ta không nói đánh, người ta nói <b>chơi</b>. Mục đích không phải hạ nhau mà là cho thấy: tôi có thể, và tôi không làm.</p>',
    '<p>Cả vòng tròn hát và vỗ tay. Cây đàn một dây quyết định nhanh hay chậm.' + C('danmotday', 'Nghe nhịp') + ' Tôi không biết môn võ nào khác mà ban nhạc có quyền ra lệnh.</p>'
  ] },
  blocks: {
    vong: { title: 'Vòng tròn', t: [
      '<p>Mọi người đứng thành vòng, hát, vỗ tay. Hai người vào giữa, <b>bắt tay</b>, rồi chơi.' + C('vongroda', 'Xem') + '</p>',
      '<p>Muốn vào thay thì xin ở chỗ cây đàn, chờ một nhịp hợp lý rồi bước vào giữa hai người. Người giữ đàn dừng thì cuộc chơi dừng.</p>',
      '<p>Vòng tròn gọi là <b>roda</b>, đọc gần như “hô-đa”. Có lúc hai người cùng đi bộ một vòng để thở và nhìn nhau. Đi như vậy cũng là một nước cờ.</p>'
    ] },
    ginga: { title: 'Ginga: bước đu đưa', t: [
      '<p>Mọi thứ bắt đầu từ đây: lùi một chân ra sau, về giữa, lùi chân kia.' + C('duadua', 'Xem') + ' Tay cùng bên với chân lùi thì <b>che mặt</b>.</p>',
      '<p>Vẽ một hình tam giác trên sàn. Hai chân thay nhau đi tới đỉnh phía sau. Gối chùng, hông thấp.</p>',
      '<p>Ginga không phải khởi động. Nó giữ cho bạn <b>không bao giờ đứng yên</b>, nên không ai biết cú đá bắt đầu lúc nào. Người tập mười năm vẫn sửa ginga.</p>'
    ] },
    ne: { title: 'Né, không đỡ', t: [
      '<p>Chân tới thì <b>hạ người xuống</b>, tay che đầu, mắt vẫn nhìn họ.' + C('xoaychan', 'Xem') + '</p>',
      '<p>Vì sao không đỡ? Một cái chân quay nặng hơn cánh tay bạn nhiều. Cúi thì không tốn gì cả, lại đứng sẵn ở chỗ thuận để đáp lại.</p>',
      '<p>Né về phía <b>đuôi</b> của cú đá, cùng chiều nó đang quay. Né ngược chiều là đi tìm nó.</p>'
    ] },
    da: { title: 'Đá và quét', t: [
      '<p><b>Meia lua de compasso</b>: chống tay xuống sàn, xoay lưng, gót chân vẽ một vòng.' + C('xoaychan', 'Xem') + '</p>',
      '<p><b>Bênção</b>, nghĩa là “ban phước”: đạp thẳng vào bụng.' + C('banphuoc', 'Xem') + ' Nhận phước lành bằng bàn chân: người đặt tên hẳn có óc hài hước.</p>',
      '<p><b>Rasteira</b>: khi họ đứng một chân, ngồi thấp và quét chân trụ.' + C('quetchan', 'Xem') + ' Người giỏi chỉ đặt chân vào đúng chỗ rồi dừng, để họ biết là đã ngã.</p>'
    ] },
    nhao: { title: 'Lộn nghiêng', t: [
      '<p><b>Aú</b>, đọc “a-u”: lộn nghiêng, tay này rồi tay kia, chân này rồi chân kia.' + C('lonnghieng', 'Xem') + '</p>',
      '<p>Khác thể dục dụng cụ: khuỷu hơi gập, mắt <b>nhìn đối phương</b> chứ không nhìn sàn, chân có thể gập lại che bụng.</p>',
      '<p>Tập trên cỏ hoặc thảm. Bắt đầu từ lộn thấp, mông không cần qua đầu. Aú là một cách đi, không phải để khoe. Nói vậy chứ ai cũng khoe.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Chân trần hoặc giày đế mềm, quần rộng.</li><li>Tuần đầu chỉ cần ginga.</li><li>Học vỗ tay và một câu hát.</li></ul>',
      '<p>Hai buổi một tuần. Thêm ở nhà mười phút: ginga theo nhạc, ngồi xổm sâu, chống tay ngang vai.</p>',
      '<p>Ở Việt Nam, các nhóm còn nhỏ và hay đổi chỗ. Tôi chưa tìm thấy danh sách chính thức, nên hãy tìm chữ “capoeira” cùng tên thành phố, và xin tới xem một buổi trước khi ghi tên.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Roda</b>: vòng tròn.' + C('vongroda', 'Xem') + '</li><li><b>Ginga</b>: bước đu đưa.' + C('duadua', 'Xem') + '</li><li><b>Berimbau</b>: đàn một dây.</li></ul>',
      '<ul><li><b>Mestre</b>: thầy, bậc cao nhất.</li><li><b>Batizado</b>: lễ nhận dây đầu tiên; thường kết thúc bằng việc bạn nằm dưới đất.</li></ul>',
      '<ul><li><b>Angola</b>: lối chơi thấp, chậm, nhiều mưu.</li><li><b>Regional</b>: lối nhanh hơn, do thầy Bimba lập đầu thập niên 1930.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tay phải, chân phải, cùng một lúc. Tôi tưởng mình biết tay nào là tay phải.', order: ['ginga', 'vong', 'ne', 'da', 'nhao', 'batdau', 'thuatngu'],
      notes: { ginga: 'Buổi thứ tư, tự nhiên nó khớp. Tôi không dám dừng lại để ăn mừng.', ne: 'Cúi muộn nửa giây. Gió từ gót chân anh ấy rất mát.' } },
    { id: 'nhac-cong', name: 'Người chơi nhạc', icon: '🎶', intro: 'Tôi tới vì cây đàn có một dây. Ở lại vì cả phòng cùng hát.', order: ['vong', 'ginga', 'batdau', 'ne', 'da', 'nhao', 'thuatngu'],
      notes: { vong: 'Tôi chơi chậm lại, hai người kia chậm lại. Quyền lực thật dịu dàng.', ginga: 'Chân sau chạm sàn đúng phách. Ra là một điệu nhạc có hai chân.' } },
    { id: 'vo-si', name: 'Người tập võ khác', icon: '🥋', intro: 'Tôi giơ tay đỡ. Mọi người cười, rất hiền.', order: ['ne', 'da', 'ginga', 'vong', 'nhao', 'batdau', 'thuatngu'],
      notes: { ne: 'Bỏ thói quen đỡ mất nửa năm.', da: 'Cú đá tới từ dưới đất đi lên, sau lưng. Không sách nào của tôi có góc ấy.' } },
    { id: 'nguoi-nhut-nhat', name: 'Người nhút nhát', icon: '🫣', intro: 'Tôi đứng ở vòng ngoài ba buổi, chỉ vỗ tay. Không ai giục.', order: ['vong', 'batdau', 'ginga', 'ne', 'nhao', 'da', 'thuatngu'],
      notes: { vong: 'Buổi thứ tư có người chìa tay ra. Tôi nắm.', batdau: 'Vỗ tay cũng là đang chơi. Thầy nói thế.' } },
    { id: 'me-tre', name: 'Mẹ của đứa trẻ hiếu động', icon: '🤸', intro: 'Nó lộn trên ghế sô pha. Tôi tìm một chỗ người ta cho phép lộn.', order: ['nhao', 'vong', 'ginga', 'ne', 'batdau', 'da', 'thuatngu'],
      notes: { nhao: 'Thảm, thầy, và ghế sô pha được nghỉ hưu.', ne: 'Trò chơi đầu tiên: không được chạm vào bạn. Khó hơn đánh nhiều.' } }
  ],
  close: { title: 'Lời kết: vòng tròn', verb: 'chơi', t: [
    '<p>Bộ luật năm 1890 phạt người ta vì nhanh nhẹn và khéo léo. Đọc lại, tôi thấy điều họ sợ có lẽ không phải mấy cú đá.</p>',
    '<p>Họ sợ <b>vòng tròn</b>.' + C('vongroda', '▸ Xem lại') + ' Những người không có gì trong tay đứng lại thành một vòng, hát cùng một bài, và nhìn vào giữa. Đứng như vậy thì khó mà bảo họ là không có gì.</p>',
    '<p>Bây giờ ai cũng được đứng vào. Có một chỗ trống ngay cạnh người đang vỗ tay kia.' + C('danmotday', '▸ Nghe nhịp') + '</p>'
  ], challenge: [
    '<p>Xem cảnh ginga ở tốc độ Chậm. Khi chân phải lùi, tay nào che mặt?</p>',
    '<p>Bật một bài nhạc chậm, ginga ba phút không dừng. Nghỉ. Thêm ba phút.</p>',
    '<p>Rủ một người, đứng cách nhau hai mét, “đá” chậm như dưới nước và né. Luật duy nhất: không ai được chạm ai.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Động tác nhào lộn, đá xoay: học với thầy, trên thảm hoặc cỏ.</li><li>Khởi động cổ tay, lưng, gân kheo ít nhất mười phút.</li><li>Tập đôi thì giữ khoảng cách, đá chậm trước.</li><li>Đau cổ tay, đau lưng dưới kéo dài: dừng, đi khám.</li><li>Đang mang thai, có bệnh cột sống: hỏi bác sĩ trước.</li></ul>',
  next: [
    ['Breaking', 'Cũng vòng tròn, cũng nhạc, cũng chống tay xuống đất.'],
    ['Võ cổ truyền', 'Một môn khác từng phải giấu mình trong điệu múa.'],
    ['Arnis', 'Lại một câu chuyện cấm đoán, và một cây gậy.']
  ]
};
window.GUIDE.deep = {
  vong: [
    ['Bảng: từ cấm tới di sản', '<table class="mini"><tr><td>1890</td><td>luật cấm trên cả nước</td></tr><tr><td>đầu thập niên 1930</td><td>thầy Bimba mở trường ở Salvador</td></tr><tr><td>1937</td><td>trường được cấp phép</td></tr><tr><td>1941</td><td>thầy Pastinha lập trung tâm capoeira Angola</td></tr><tr><td>1953</td><td>tổng thống Vargas gọi đây là môn thể thao thật sự của dân tộc</td></tr><tr><td>2014</td><td>UNESCO ghi danh</td></tr></table>']
  ],
  ne: [
    ['Phép tính: vì sao không đỡ', '<div class="calc">một chân nặng chừng 16% cơ thể, một cánh tay chừng 5%<br>người 60 kg: chân 9,6 kg, tay 3 kg<br>chân nặng hơn <b>ba lần</b>, lại còn đang quay</div><p>Tỉ lệ trung bình trong sách giải phẫu, từng người có khác.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê ở <b>Bahia, Brazil</b>. Nay có nhóm ở hầu khắp châu Âu, Mỹ, Nhật Bản, Indonesia…</p>',
    '<p>Môn này không có một giải thế giới duy nhất. Nhiều nhóm lớn tổ chức giải riêng, còn nhiều thầy thì nói thẳng: <b>roda không chấm điểm</b>.</p>',
    '<p>Xem lần đầu: chọn một roda ngoài phố ở Salvador thay vì một video biểu diễn. Ít nhào lộn hơn, nhiều nụ cười hơn. Và nhìn <b>cây đàn</b>: khi nó đổi nhịp, hai người trong vòng đổi theo.</p>'
  ],
  events: [
    ['Roda ngoài phố ở Salvador', 'quanh năm', 'khu phố cổ Pelourinho, Bahia', 'YouTube, hoặc một chuyến đi xa'],
    ['Lễ batizado của từng nhóm', 'mỗi năm một lần', 'nơi nhóm sinh hoạt', 'hỏi nhóm gần bạn, thường mở cửa cho khách'],
    ['Nhóm ở Việt Nam', 'tùy nhóm', 'các thành phố lớn', 'tìm chữ “capoeira” trên mạng xã hội']
  ]
};
})();
