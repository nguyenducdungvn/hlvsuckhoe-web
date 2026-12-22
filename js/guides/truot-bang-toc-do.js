/* Nội dung bài "Trượt băng tốc độ cho người mới: vòng cuối" – khung ở js/guide.js, minh họa ở stage-truot-bang-toc-do.js
   Viết 22/12/2026. Thể thức theo Milano Cortina 2026; kỷ lục thế giới theo bảng ngày 18/3/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-bang-toc-do-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nghe tiếng người phía sau', t: [
    '<p>Milano, 11/2/2026, cuộc đua 1000 mét nam. Jenning de Boo của Hà Lan đang dẫn trước. Bên cạnh anh là Jordan Stolz, người Mỹ, 21 tuổi. Còn một vòng.' + C('stolz', 'Xem cuộc đua') + '</p>',
    '<p>De Boo dẫn 0,37 giây khi còn 400 mét, đúng như anh tính: phải bỏ xa trước đã. Rồi anh <b>nghe thấy</b> người kia. “Tôi nghe anh ấy tới ở mét 800, và tôi biết là muộn rồi.”' + C('stolz', 'Xem lại vòng cuối') + '</p>',
    '<p>Stolz về đích sau 1 phút 06,28 giây, kỷ lục Olympic. Vòng cuối 25,66 giây: trong 30 người hôm ấy, không ai khác xuống dưới 26. Môn này trông như hai người trượt vòng quanh. Thật ra nó là câu hỏi: <b>ai chậm lại ít hơn</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nhanh mà không vội', t: [
    '<p>Không có người nào chạy nhanh được như thế bằng chính đôi chân mình trên đường bằng. Người giỏi nhất đi 500 mét với tốc độ trung bình <b>53 km/giờ</b>, mà tay lại để sau lưng.' + C('thap', 'Tư thế thấp') + '</p>',
    '<p>Mỗi nhịp đạp dài và chậm. Người ta trôi bảy, tám mét trên một chân rồi mới đổi. Lưng gần song song mặt băng suốt mấy phút. Trông thì êm, đùi thì cháy.</p>',
    '<p>Ở khúc cua có tiếng <b>tách, tách</b> đều đặn. Đó là lưỡi giày sập về khi nhấc chân. Tắt tiếng bình luận đi mà nghe: nhịp ấy thưa dần là người đó sắp thua.' + C('lap', 'Xem lưỡi giày') + '</p>'
  ] },
  blocks: {
    san: { title: 'Sân và cuộc đua', t: [
      '<ul><li>Một vòng <b>400 mét</b>, hai làn.</li><li>Hai người mỗi lượt, đi ngược chiều kim đồng hồ.</li><li>Xếp hạng theo <b>đồng hồ</b>, không theo ai về trước trong lượt.</li></ul>',
      '<p>Cự ly nam: 500, 1000, 1500, 5000, 10.000 mét. Nữ: 500, 1000, 1500, 3000, 5000 mét. Thêm <b>đuổi đồng đội</b> ba người và <b>xuất phát tập thể</b> 16 vòng.</p><p>Bán kính khúc cua trong 25 – 26 mét, làn rộng 4 mét.</p>',
      '<p>Bốc thăm lượt chạy có ý nghĩa. Người chạy sau biết mình cần bao nhiêu giây. Người chạy cùng một đối thủ mạnh có người để đuổi. De Boo và Stolz chạy cùng lượt, và cả hai đều nhanh lên nhờ người kia.' + C('stolz', 'Xem') + '</p>'
    ] },
    doilan: { title: 'Đổi làn: luật quan trọng nhất', t: [
      '<p>Làn ngoài dài hơn, nên mỗi vòng hai người <b>đổi làn một lần</b> ở đoạn thẳng bên kia.' + C('doilan', 'Xem đổi làn') + '</p>',
      '<p>Tới cùng lúc thì ai đi trước? Người từ <b>làn ngoài</b> vào được ưu tiên. Người từ làn trong phải nhường và đi ra phía sau.' + C('vuong', 'Khi không nhường') + '</p>',
      '<p>Cũng ở bài 1000 mét ấy, Lian Ziwen của Trung Quốc không nhường, Joep Wennemars của Hà Lan phải ghìm lại. Lian bị loại. Wennemars được chạy lại, một mình, chừng nửa giờ sau, với đôi chân đã cạn. Anh về thứ năm, kém huy chương đồng 0,24 giây.</p>'
    ] },
    giay: { title: 'Đôi giày kêu tách tách', t: [
      '<p>Lưỡi giày dài và phẳng, dài hơn hẳn bàn chân. Gót <b>không gắn</b> vào lưỡi: khi đạp hết chân, gót nhấc lên mà lưỡi vẫn nằm trên băng.' + C('lap', 'Lưỡi khớp mở') + '</p>',
      '<p>Kiểu cũ gắn cứng thì mũi lưỡi cắm xuống, phải nhấc chân sớm.' + C('cung', 'Lưỡi gắn cứng') + ' Mùa 1997 – 98, khi gần như mọi người đổi giày, chín trên mười kỷ lục thế giới bị phá.</p>',
      '<p>Người nghĩ ra nó là nhà cơ sinh học Hà Lan Gerrit Jan van Ingen Schenau, từ những năm 1980. Dân nhà nghề không tin, nên nó nằm chờ hơn mười năm. Người đầu tiên thắng giải lớn bằng giày này là Tonny de Jong, năm 1997.</p>'
    ] },
    gio: { title: 'Kẻ thù là gió', t: [
      '<p>Băng rất trơn, nên thứ cản người trượt nhiều nhất là <b>không khí</b>. Cúi thấp là để trốn nó.' + C('thap', 'Lưng thấp') + C('cao', 'Đứng dậy') + '</p>',
      '<p>Sức cản tăng rất nhanh theo tốc độ. Đi nhanh gấp đôi thì phải tốn sức gấp tám để thắng gió. Vì thế mệt mà nhấc lưng lên một chút là chậm ngay, và càng khó lấy lại.</p>',
      '<p>Gió cũng giải thích vì sao kỷ lục hay ra đời ở <b>Salt Lake City</b> và <b>Calgary</b>: hai sân nằm trên cao, không khí loãng. Sân Milano gần mực nước biển. Kỷ lục thế giới 1000 mét của Stolz là 1:05,37, lập ở Salt Lake City năm 2024, nhanh hơn 0,91 giây so với hôm anh giành vàng.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>thời gian từng vòng</b> trên màn hình. Con số tăng chậm là khỏe. Tăng vọt là hết sức.' + C('stolz', 'Xem ví dụ') + '</p>',
      '<p>500 mét: nhìn 100 mét đầu. 1000 và 1500 mét: nhìn vòng cuối. 5000 và 10.000 mét: nhìn xem các vòng có <b>đều</b> không.</p><p>Có người đi sau vẫn chưa thua, vì có thể họ đang ở làn ngoài.</p>',
      '<p>Đường màu xanh trên màn hình chỉ chỗ người đang dẫn sẽ ở vào lúc đó. Nhưng nó tính theo vòng của người kia, nên một người giỏi về cuối sẽ trông như thua suốt cuộc đua. Stolz mở đầu 200 mét bằng 16,18 giây, chậm thứ tư trong cả danh sách.</p>'
    ] },
    batdau: { title: 'Tập được gì ở Việt Nam', t: [
      '<p>Việt Nam chưa có sân 400 mét. Nhưng <b>patin tốc độ</b> thì có, ở công viên và sân patin. Tư thế, nhịp đạp, cách vào cua gần giống nhau.</p>',
      '<p>Trên cạn, tập <b>tư thế ngồi trượt</b>: gối gập như ngồi ghế, lưng nằm ngang, tay sau lưng. Giữ 30 giây × 4. Rồi bước ngang từng bên, chân đạp ra hẳn phía bên cạnh.' + C('thap', 'Xem tư thế') + '</p>',
      '<p>Nhiều người giỏi đi từ patin sang. Francesca Lollobrigida, nữ vận động viên Ý giành hai tấm vàng ở Milano lúc 35 tuổi, vốn là nhà vô địch patin. Đường ngược lại cũng thường gặp: mùa hè, người trượt băng đạp xe rất nhiều.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lap</b>: một vòng.</li><li><b>Clap skate</b>: giày khớp mở.' + C('lap', 'Xem') + '</li><li><b>Crossing</b>: đoạn đổi làn.' + C('doilan', 'Xem') + '</li></ul>',
      '<ul><li><b>Inner, outer</b>: làn trong, làn ngoài.</li><li><b>Pair</b>: lượt hai người.</li><li><b>Mass start</b>: xuất phát tập thể.</li><li><b>Team pursuit</b>: đuổi đồng đội.</li></ul>',
      '<ul><li><b>Allround</b>: cộng bốn cự ly.</li><li><b>Sprint</b>: hai lần 500, hai lần 1000.</li><li><b>Reskate</b>: chạy lại.' + C('vuong', 'Khi nào') + '</li><li><b>Hoogtebaan</b>: tiếng Hà Lan, sân trên cao.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Hai người đi vòng quanh, một cái đồng hồ. Tôi định đổi kênh thì nghe câu của De Boo.', order: ['san', 'xem', 'doilan', 'gio', 'giay', 'batdau', 'thuatngu'],
      notes: { san: 'Người thắng lượt này có khi đứng thứ chín chung cuộc.', xem: 'Chỉ cần nhìn một con số: thời gian vòng vừa rồi.' } },
    { id: 'chay-bo', name: 'Người chạy bộ', icon: '🏃', intro: 'Tôi biết cảm giác ấy: tiếng bước chân của người sắp vượt mình.', order: ['xem', 'san', 'gio', 'giay', 'doilan', 'batdau', 'thuatngu'],
      notes: { xem: 'Chia sức. Bài học chung của mọi cự ly.', gio: 'Chạy bộ thì gió ít đáng kể. Ở 50 km/giờ, nó là tất cả.' } },
    { id: 'tho-giay', name: 'Thợ đóng giày', icon: '👞', intro: 'Một cái bản lề ở mũi giày mà phá chín kỷ lục. Cho tôi xem cái bản lề.', order: ['giay', 'gio', 'san', 'doilan', 'xem', 'batdau', 'thuatngu'],
      notes: { giay: 'Cả ngành cười nó hơn mười năm. Rồi cả ngành mua nó trong một mùa hè.', batdau: 'Giày patin tốc độ cổ thấp cũng vậy: vừa khít bàn chân, không lót dày.' } },
    { id: 'lai-xe', name: 'Tài xế', icon: '🚕', intro: 'Nhập làn, nhường đường, ai có quyền ưu tiên. Tôi ở nhà rồi.', order: ['doilan', 'san', 'xem', 'gio', 'giay', 'batdau', 'thuatngu'],
      notes: { doilan: 'Người từ trong ra phải nhường. Không có còi, không có xi nhan, chỉ có mắt.', gio: 'Mở cửa kính ở 80 km/giờ thò tay ra là hiểu.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con tôi trượt patin ở công viên. Con hỏi trên băng có khác không.', order: ['batdau', 'giay', 'san', 'xem', 'doilan', 'gio', 'thuatngu'],
      notes: { batdau: 'Mũ, bảo vệ cổ tay, khuỷu, gối. Rồi mới tới đôi giày đẹp.', giay: 'Giày tốc độ không dành cho người mới. Bắt đầu bằng giày thường cho vững cổ chân.' } }
  ],
  close: { title: 'Lời kết: trở lại vòng cuối', verb: 'xem', t: [
    '<p>Xem lại, và nhìn chấm cam. Nó không hề đi dở. Nó chỉ chậm lại nhiều hơn.' + C('stolz', '▸ Vòng cuối') + '</p>',
    '<p>Huấn luyện viên Bob Corby gọi Stolz là sát thủ của vòng cuối. Stolz kể đơn giản hơn: tôi vung hai tay xuống và lao hết sức có thể.' + C('thap', '▸ Tư thế thấp') + '</p>',
    '<p>Bốn năm trước, ở Bắc Kinh, Stolz đứng thứ 14 cự ly này. De Boo thì về nhì một cuộc đua mà anh đã làm đúng gần như mọi thứ. Lần tới có ai đi sát sau lưng bạn, trên đường chạy hay ở đâu cũng vậy, thử nghe xem nhịp chân họ đang nhanh lên, hay chính bạn đang chậm đi.' + C('stolz', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, bấm hai kiểu đổi làn. Người nào phải nhường, và vì sao?</p>',
    '<p>Đứng tư thế ngồi trượt, lưng ngang, trong 60 giây. Từ giây thứ mấy thì bạn nhấc lưng lên?</p>',
    '<p>Chạy bộ hay đạp xe 4 vòng như nhau, ghi giờ từng vòng. Vòng cuối chậm hơn vòng đầu bao nhiêu phần trăm? Stolz chậm hơn vòng trước 5%.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Patin tốc độ: đội mũ, bảo vệ cổ tay, khuỷu, gối. Tập ở chỗ không có xe.</li><li>Lưng dưới mỏi là chuyện thường, đau nhói hay tê xuống chân thì dừng và đi khám.</li><li>Trên sân băng công cộng: không trượt nhanh giữa chỗ đông, không đi ngược chiều.</li><li>Người có bệnh tim, huyết áp chưa ổn định: hỏi bác sĩ trước khi tập gắng sức.</li></ul>',
  next: [
    ['Trượt băng cự ly ngắn', 'Bỏ làn đi, thêm ba người nữa vào.'],
    ['Xe đạp lòng chảo', 'Cũng hình bầu dục, cũng cái lưng thấp.'],
    ['Chạy 400 mét', 'Câu chuyện chậm lại ít hơn, trên đường nhựa.']
  ]
};
window.GUIDE.deep = {
  gio: [
    ['Cơ chế: oát và gió', '<div class="calc">công suất = ½ × 1,2 × CdA × v³<br>50 km/giờ = 13,9 m/giây<br>lưng thấp, CdA 0,24 → khoảng 390 oát<br>lưng cao, CdA 0,36 → khoảng 580 oát</div><p>CdA là diện tích cản gió. Hai con số ở đây là giả định trong khoảng hợp lý, để thấy tỉ lệ. Chưa tính ma sát với băng.</p>']
  ],
  xem: [
    ['Số liệu: kỷ lục thế giới', '<table class="mini"><tr><th></th><th>Nam</th><th>Nữ</th></tr><tr><td>500 m</td><td>33,61</td><td>36,09</td></tr><tr><td>1000 m</td><td>1:05,37</td><td>1:11,61</td></tr><tr><td>1500 m</td><td>1:40,17</td><td>1:49,83</td></tr><tr><td>5000 m</td><td>5:58,52</td><td>6:39,02</td></tr></table><p>Tính tới 18/3/2026. Bảy trên tám kỷ lục trong bảng lập ở Salt Lake City. Riêng 5000 mét nam lập ở Inzell, Đức, tháng 1/2026.</p>'],
    ['Tranh luận: có nên cho chạy lại?', '<p class="debate"><b>Phía thấy ổn:</b> người bị cản có thêm một cơ hội, còn hơn mất trắng. <b>Phía chưa phục:</b> chạy lại sau nửa giờ, một mình, chân đã cạn, thì cơ hội ấy gần như chỉ có trên giấy. Wennemars nói giấc mơ của mình đã bị xé nát. Chưa ai đưa ra được cách nào công bằng hơn hẳn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Hà Lan</b> mê môn này như người Việt mê bóng đá. Rồi tới Na Uy, Mỹ, Ý, Nhật Bản, Canada, Trung Quốc.</p><p><b>Việt Nam</b> chưa có sân 400 mét. Vận động viên trong nước thi ở cự ly ngắn.</p>',
    '<p>Ở Milano, Trung Quốc có <b>Ning Zhongyan</b>: vàng 1500 mét, thắng chính Stolz, và đồng 1000 mét.</p>',
    '<p>Khi kênh nước lạnh cứng ở tỉnh Friesland, Hà Lan có thể tổ chức cuộc đua 200 km qua mười một thành phố. Lần gần nhất là năm 1997. Người ta vẫn chờ.</p>'
  ],
  events: [
    ['Vô địch châu Âu', '8–10/1/2027', 'Heerenveen, Hà Lan', 'kênh của ISU, tùy bản quyền từng nước'],
    ['Vô địch thế giới các cự ly', '25–28/2/2027', 'Bắc Kinh, Trung Quốc', 'đài có bản quyền tại Việt Nam, kênh của ISU'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Hà Lan (sân đề xuất: Heerenveen)', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
