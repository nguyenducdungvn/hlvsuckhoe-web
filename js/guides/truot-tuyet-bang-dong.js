/* Nội dung bài "Trượt tuyết băng đồng cho người mới: con dốc cuối" – khung ở js/guide.js, minh họa ở stage-truot-tuyet-bang-dong.js
   Viết 22/12/2026. Nội dung thi và kết quả theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-tuyet-bang-dong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chỉnh lại dây gậy', t: [
    '<p>Tesero, nước Ý, 21/2/2026. Cuộc đua 50 km đã qua hơn hai giờ. Phía trước còn hai người Na Uy và một con dốc.' + C('cuoi', 'Xem con dốc cuối') + '</p>',
    '<p>Trên đoạn xuống dốc ngay trước đó, Johannes Høsflot Klæbo <b>chỉnh lại dây đeo gậy</b>. Tới chân dốc, anh lên ngang vai Martin Løwstrøm Nyenget, người đã kéo cả nhóm gần hết cuộc đua. Rồi anh tăng tốc. Nyenget theo được vài bước.' + C('cuoi', 'Xem lại') + '</p>',
    '<p>Klæbo về trước 8,9 giây. Đó là tấm vàng thứ sáu của anh trong một kỳ Olympic, sau sáu lần xuất phát. Chưa ai làm được thế ở mùa đông. Hơn hai giờ trượt, và mọi chuyện gói lại trong một con dốc. Bài này nói vì sao lại là <b>con dốc</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: vừa chạy vừa trôi', t: [
    '<p>Mỗi bước chân được trả thêm vài mét trôi không mất tiền. Người trượt giỏi trông như lúc nào cũng đang nghỉ, cho tới khi bạn nhìn đồng hồ.' + C('cheo', 'Xem bước đi chéo') + '</p>',
    '<p>Âm thanh cũng hay: gậy cắm, ván rít, hơi thở. Trong rừng thông không có khán giả thì chỉ còn ba thứ tiếng ấy.</p>',
    '<p>Ở đích thì khác. Họ đổ xuống tuyết, từng người một, nằm nghiêng mà thở. Riêng hôm ấy Klæbo qua vạch rồi <b>ngồi xuống một mình</b>. Có lẽ sáu tấm vàng cũng cần một lúc ngồi yên.</p>'
  ] },
  blocks: {
    san: { title: 'Đường đua và các nội dung', t: [
      '<ul><li>Đường vòng trên tuyết, có dốc lên, dốc xuống, đoạn bằng.</li><li>Ai qua đích trước, hoặc ít giờ nhất, thì thắng.</li><li>Dùng ván dài, hẹp, gót giày <b>không gắn chặt</b>.</li></ul>',
      '<p>Olympic 2026 có sáu nội dung mỗi giới: <b>nước rút</b> (đua loại trực tiếp), <b>10 km</b> (xuất phát lần lượt), <b>hai kiểu</b> 10 + 10 km, <b>50 km</b> xuất phát tập thể, <b>tiếp sức</b> 4 × 7,5 km, và <b>nước rút đồng đội</b>.</p>',
      '<p>Lần đầu ở Olympic, nữ trượt cùng cự ly với nam, kể cả 50 km. Tiếp sức thì hai người đầu đi kiểu cổ điển, hai người sau đi tự do, chạm tay nhau để đổi lượt.</p>'
    ] },
    kieu: { title: 'Hai kiểu trượt', t: [
      '<p><b>Cổ điển</b>: hai ván song song trong rãnh, đi như chạy bộ.' + C('cheo', 'Đi chéo') + '<br><b>Tự do</b>: ván mở chữ V, đạp ngang như patin.' + C('truot', 'Trượt chữ V') + '</p>',
      '<p>Cổ điển còn có <b>đẩy đôi</b>: chân đứng yên, cả thân gập xuống hai gậy.' + C('day', 'Đẩy đôi') + ' Tự do nhanh hơn, nên cuộc thi cổ điển cấm đạp chữ V. Phạm lỗi thì bị thẻ vàng; hai thẻ trong một cuộc là bị loại.</p>',
      '<p>Một nghiên cứu cho người trượt thử cùng một đường hai lần: một lần chỉ đẩy đôi trên ván không có sáp bám, một lần dùng đủ kiểu cổ điển. Nam hàng đầu đẩy đôi <b>nhanh hơn</b> chừng 23 giây trên 5,3 km. Nữ thì <b>chậm hơn</b> chừng 43 giây, mất ở các đoạn lên dốc. Đường càng nhiều dốc gắt thì kiểu đi chéo càng còn chỗ đứng.</p>'
    ] },
    van: { title: 'Chiếc ván biết bám và biết trôi', t: [
      '<p>Leo dốc phải bám. Xuống dốc phải trôi. Một chiếc ván làm được cả hai vì nó <b>cong như cây cung</b>.' + C('luot', 'Lúc trôi') + C('nen', 'Lúc bám') + '</p>',
      '<p>Giữa ván có lớp sáp dính. Đứng đều hai chân thì lớp ấy treo trên không. Dồn người lên một chân, ván võng xuống, sáp chạm tuyết và giữ lại.' + C('nen', 'Ấn ván xuống') + '</p>',
      '<p>Tuyết lạnh hay ướt, mới hay cũ đều cần loại sáp khác. Mỗi đội mang theo cả một xưởng làm ván. Trong cuộc 50 km có thể tạt vào <b>đổi ván mới</b> và chịu mất một quãng. Hôm ấy phần lớn đoàn đổi. Ba người Na Uy thì không, vì Nyenget đi trước đã chọn không dừng, và hai người kia theo.</p>'
    ] },
    doc: { title: 'Vì sao thắng thua ở con dốc', t: [
      '<p>Cùng một sức, lên dốc chậm chỉ bằng nửa đường bằng. Chậm thì ở đó lâu. Bung sức ở chỗ ấy là lời nhất.' + C('len', 'Bung sức lúc lên dốc') + '</p>',
      '<p>Thử bung ở chỗ khác mà so.' + C('bang', 'Đường bằng') + C('xuong', 'Xuống dốc') + ' Đường bằng thì gió ăn mất một phần. Xuống dốc thì con dốc đã làm hết việc.</p>',
      '<p>Còn một lý do nữa: trên đường bằng, người đi sau <b>núp gió</b> người đi trước, tốn ít sức hơn. Lên dốc thì gió gần như không còn, chẳng ai núp được ai. Bao nhiêu sức để dành lộ ra hết ở đó.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn ai đi <b>đầu</b>, và ai đang giấu mình ở vị trí thứ hai, thứ ba. Người dẫn suốt cuộc hiếm khi là người thắng.' + C('cuoi', 'Xem ví dụ') + '</p>',
      '<p>Xuất phát lần lượt: xem mốc giờ, không xem ai về trước. Xuất phát tập thể: chờ con dốc cuối. Nước rút: nhìn khúc cua cuối, ai giữ được phía trong.</p>',
      '<p>Ở cuộc 50 km, xem từng người rơi lại. Hôm 21/2, sau hai vòng còn khoảng hai mươi người trong nhóm đầu. Tới giữa cuộc thì còn ba, cùng một màu áo. Iversen rơi ở vòng cuối, về thứ ba, sau 30,7 giây.</p>'
    ] },
    batdau: { title: 'Tập được gì ở Việt Nam', t: [
      '<p>Không cần tuyết. <b>Đi bộ nhanh với hai cây gậy</b> trên đường dốc tập đúng kiểu tay chân đi chéo.' + C('cheo', 'Xem nhịp') + '</p>',
      '<p><b>Ván có bánh xe</b> (rollerski) là cách dân nhà nghề tập mùa hè. Nó không có phanh, nên người mới cần chỗ bằng, vắng xe, đội mũ và có người chỉ. Ở phòng tập thì có <b>máy kéo dây</b> giả động tác đẩy đôi.' + C('day', 'Xem động tác') + '</p>',
      '<p>Đi du lịch Nhật, Hàn hay châu Âu mùa đông, một buổi học băng đồng thường dễ và êm hơn trượt đổ đèo. Ngày đầu, tập đứng trên <b>một chân</b> cho ván trôi. Ai đứng một chân được ba giây là đã đi được nửa đường.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Classic</b>: cổ điển.' + C('cheo', 'Xem') + '</li><li><b>Free, skate</b>: tự do.' + C('truot', 'Xem') + '</li><li><b>Double poling</b>: đẩy đôi.' + C('day', 'Xem') + '</li></ul>',
      '<ul><li><b>Mass start</b>: xuất phát tập thể.</li><li><b>Skiathlon</b>: hai kiểu trong một cuộc.</li><li><b>Kick wax</b>: sáp bám.' + C('nen', 'Để làm gì') + '</li><li><b>Glide wax</b>: sáp trôi.</li></ul>',
      '<ul><li><b>Herringbone</b>: leo dốc kiểu xương cá, ván mở chữ V nhưng không trôi.</li><li><b>Klister</b>: sáp dẻo như mạch nha, cho tuyết cũ đã đóng băng.</li><li><b>Pit</b>: chỗ đổi ván.</li><li><b>Bonk</b>: cạn năng lượng, chân như của người khác.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Hai tiếng đồng hồ nhìn người ta đi trong rừng? Rồi tôi biết phải chờ con dốc nào.', order: ['san', 'xem', 'doc', 'kieu', 'van', 'batdau', 'thuatngu'],
      notes: { san: 'Đường vòng nên cùng một con dốc hiện ra nhiều lần. Nhìn mặt từng người ở mỗi lần ấy.', xem: 'Mở hai mươi phút cuối cũng đủ. Nhưng xem từ đầu thì mới thấy ai đã kéo hộ ai.' } },
    { id: 'chay-dia-hinh', name: 'Người chạy địa hình', icon: '⛰️', intro: 'Lên dốc thì đi bộ, xuống dốc thì thả. Để xem ván có khác gì không.', order: ['doc', 'san', 'xem', 'kieu', 'batdau', 'van', 'thuatngu'],
      notes: { doc: 'Đúng như chạy đường núi: giây nằm ở dốc lên, chấn thương nằm ở dốc xuống.', batdau: 'Hai cây gậy đi núi của bạn đã là một nửa môn này rồi.' } },
    { id: 'tho-son', name: 'Thợ sơn', icon: '🖌️', intro: 'Bôi loại nào, dày mấy lớp, trời ẩm thì đổi gì. Nghe như chuyện nhà tôi.', order: ['van', 'doc', 'kieu', 'san', 'xem', 'batdau', 'thuatngu'],
      notes: { van: 'Bôi quá tay thì dính, bôi thiếu thì trượt. Nghề nào cũng một câu ấy.', san: 'Tuyết buổi sáng và buổi trưa là hai bề mặt khác nhau.' } },
    { id: 'ke-toan', name: 'Kế toán', icon: '🧮', intro: 'Một khoản sức, ba chỗ để tiêu. Chỗ nào lãi cao nhất?', order: ['doc', 'xem', 'van', 'san', 'kieu', 'batdau', 'thuatngu'],
      notes: { doc: 'Lên dốc lời hơn hai mươi giây, đường bằng lời vài giây. Bảng cân đối quá rõ.', van: 'Đổi ván là một khoản đầu tư: chịu tụt lại bây giờ để lấy lại sau.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👦', intro: 'Con tôi sợ độ cao. Có môn tuyết nào mà không phải lao xuống dốc không?', order: ['batdau', 'kieu', 'san', 'van', 'doc', 'xem', 'thuatngu'],
      notes: { batdau: 'Trẻ học nhanh nhất khi chưa cầm gậy. Bỏ gậy đi, để con tự tìm thăng bằng.', kieu: 'Bắt đầu bằng cổ điển trong rãnh có sẵn. Ván tự giữ thẳng.' } }
  ],
  close: { title: 'Lời kết: trở lại chân dốc', verb: 'xem', t: [
    '<p>Xem lại, và chờ lúc hai chấm tới chân dốc. Trước đó, họ gần như không khác gì nhau.' + C('cuoi', '▸ Con dốc cuối') + '</p>',
    '<p>Nyenget đi đầu gần cả cuộc, chọn không đổi ván, giữ nhịp cho ba người. Klæbo thắng ở vài trăm mét. Cả hai đều cần có nhau thì mới bỏ xa được cả đoàn.' + C('len', '▸ Thử bung sức lên dốc') + '</p>',
    '<p>Cái động tác nhỏ trước con dốc ấy, chỉnh lại dây đeo gậy, có lẽ là phần dễ học nhất của anh. Việc khó nào cũng có một chân dốc. Ngay trước đó thường có vài giây rảnh tay, đủ để cài lại một cái dây.' + C('cuoi', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, bung sức ở cả ba chỗ. Chỗ nào lời nhiều giây nhất?</p>',
    '<p>Đứng một chân, mắt nhìn thẳng, 30 giây mỗi bên. Bên nào chao hơn? Trên ván, bên ấy sẽ trôi ngắn hơn.</p>',
    '<p>Tìm một con dốc gần nhà. Đi lên hai lần cùng một sức: một lần có gậy hay cây chống, một lần không. Ghi giờ và nhịp tim. Hai tay giúp được bao nhiêu?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Rollerski không có phanh. Người mới chỉ tập chỗ bằng, không có xe, đội mũ, đeo găng và bảo vệ gối, khuỷu.</li><li>Trời lạnh: mặc nhiều lớp mỏng, che tai và ngón tay. Đầu ngón tái trắng, tê là dấu hiệu tê cóng, vào chỗ ấm ngay.</li><li>Không đi một mình vào đường rừng có tuyết. Báo cho người khác biết giờ về.</li><li>Đây là môn gắng sức cao. Người có bệnh tim, huyết áp hay hen do lạnh: hỏi bác sĩ trước.</li></ul>',
  next: [
    ['Biathlon', 'Cũng đôi ván ấy, thêm một khẩu súng và một trái tim phải chậm lại.'],
    ['Nhảy tuyết', 'Người nhà bên cạnh: leo lên dốc cao nhất rồi không thèm trượt xuống.'],
    ['Chạy bộ', 'Cùng cái phổi, không cần tuyết.']
  ]
};
window.GUIDE.deep = {
  doc: [
    ['Cơ chế: một công thức, ba đoạn đường', '<div class="calc">sức = tốc độ × (dốc + ma sát + gió)<br>người và đồ 80 kg, 300 oát</div><table class="mini"><tr><th>500 m</th><th>Tốc độ</th><th>Thường</th><th>Thêm 20% sức</th></tr><tr><td>Bằng</td><td>27 km/giờ</td><td>65 giây</td><td>59 giây</td></tr><tr><td>Lên 8%</td><td>12 km/giờ</td><td>149 giây</td><td>126 giây</td></tr><tr><td>Xuống 8%</td><td>53 km/giờ</td><td>34 giây</td><td>33 giây</td></tr></table><p>Ma sát 0,03 và diện tích cản gió 0,45 m² là số giả định. Đổi số thì giây thay đổi, thứ tự ba đoạn vẫn thế.</p>']
  ],
  kieu: [
    ['Nghiên cứu: đẩy đôi suốt cuộc có lợi không?', '<p>Người thử trượt 5,3 km có 178 mét leo dốc, hai lần: một lần chỉ đẩy đôi, một lần đủ kiểu cổ điển.</p><table class="mini"><tr><th>Nhóm</th><th>Chỉ đẩy đôi</th></tr><tr><td>Nam hàng đầu</td><td>nhanh hơn khoảng 23 giây</td></tr><tr><td>Nam trẻ</td><td>không khác rõ</td></tr><tr><td>Nữ</td><td>chậm hơn khoảng 43 giây</td></tr></table><p>Nhịp tim và lượng oxy dùng không khác nhau. Chỉ khác chỗ mỏi: đẩy đôi mỏi tay, cổ điển mỏi chân. Nhóm thử nhỏ, một đường đua, nên đừng suy rộng quá.</p>']
  ],
  san: [
    ['Tranh luận: nữ có cần trượt 50 km không?', '<p class="debate"><b>Phía ủng hộ:</b> cùng một môn thì cùng cự ly; nữ chạy marathon đã mấy chục năm rồi. <b>Phía ngần ngại:</b> cuộc đua dài hơn thì khoảng cách giãn ra, ít kịch tính hơn, và lịch thi đã kín. Olympic 2026 chọn cùng cự ly. Còn có hay hơn không thì mỗi người xem một ý.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Na Uy</b> và <b>Thụy Điển</b>, <b>Phần Lan</b> coi đây là môn của cả nước. Rồi tới Ý, Pháp, Đức, Thụy Sĩ, Mỹ.</p><p><b>Việt Nam</b> không có tuyết đủ dày để tập, nên môn này còn rất lạ.</p>',
    '<p>Người thường cũng thi được. Cuộc đua <b>Vasaloppet</b> ở Thụy Điển dài 90 km, mỗi năm có hàng vạn người tham gia vào đầu tháng Ba.</p>',
    '<p>Ở vùng ấy, trẻ con nhận đôi ván đầu tiên sớm như trẻ con ở ta nhận chiếc xe đạp. Nếu muốn hiểu vì sao Na Uy ít dân mà nhiều vàng, bắt đầu từ chỗ đó.</p>'
  ],
  events: [
    ['Vô địch thế giới các môn Bắc Âu', '24/2–7/3/2027', 'Falun, Thụy Điển', 'đài có bản quyền tại Việt Nam, kênh của FIS'],
    ['Cúp thế giới', 'cuối tháng 11 tới tháng 3', 'châu Âu là chính', 'kênh của FIS, tùy bản quyền từng nước'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Dãy Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
