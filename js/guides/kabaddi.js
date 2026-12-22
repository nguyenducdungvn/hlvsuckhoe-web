/* Nội dung bài "Kabaddi cho người mới" – khung ở js/guide.js, minh họa ở stage-kabaddi.js
   Viết 22/12/2026. Asiad 2026 theo Outlook India, Pro Kabaddi, Wikipedia; Asiad 2018 theo Wikipedia; luật theo Wikipedia; SEA Games 33 theo Bongdaplus. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'kabaddi-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai mươi đều', t: [
    '<p>Tokai, Nhật Bản, 26/9/2026. Chung kết kabaddi nam Asiad, Ấn Độ gặp Iran. Có lúc bảng điểm đứng ở <b>20 – 20</b>.</p><p>Một người đàn ông bước qua vạch giữa sân, một mình, sang phía bảy người đang nắm tay nhau chờ anh. Miệng anh lẩm nhẩm không ngừng: “kabaddi, kabaddi, kabaddi…”' + C('cham', 'Theo anh vào sân') + '</p>',
    '<p>Ấn Độ thắng <b>40 – 34</b>. Vàng thứ chín. Nghe như chuyện đương nhiên, nhưng không. Tám năm trước ở Jakarta, chính Iran đã lấy tấm vàng nam sau bảy kỳ liền Ấn Độ không thua. Vua của môn này từng về nhà với tấm huy chương đồng.' + C('aichi', 'Xem bảng điểm chạy') + '</p>',
    '<p>Kabaddi không có bóng, không vợt, không lưới. Chỉ có một hơi thở, một cái vạch, và câu hỏi: chạm được ai, và có về kịp không?' + C('hethoi', 'Khi hết hơi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một người đi vào nhà bảy người', t: [
    '<p>Hãy tưởng tượng trò đuổi bắt hồi nhỏ, chỉ khác là bảy người đuổi một. Và người ấy <b>tự</b> bước vào.' + C('cham', 'Xem') + '</p>',
    '<p>Anh nhấp nhổm, giơ chân dứ, tay lướt qua một ngón chân. Bảy người dàn vòng cung, thở cùng nhịp. Ba mươi giây.</p>',
    '<p>Rồi một ngón tay chạm được một vai áo, và mọi thứ đảo chiều: người đi săn thành kẻ chạy trốn. Chỉ cần <b>một đầu ngón tay</b> qua được vạch giữa là anh sống. Khán đài đứng cả dậy vì vài phân da thịt trên một đường sơn trắng.' + C('batduoc', 'Khi không về được') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: chạm rồi về', t: [
      '<ul><li>Mỗi đội <b>7 người</b> trên sân.</li><li>Hai bên thay nhau cử một người sang đất đối phương. Người ấy gọi là <b>raider</b>.</li><li>Chạm được ai rồi <b>về tới vạch giữa</b>: mỗi người bị chạm là 1 điểm.' + C('cham', 'Xem') + '</li><li>Bị giữ lại không về được: đối phương 1 điểm.' + C('batduoc', 'Xem') + '</li></ul>',
      '<p>Mỗi lượt đi <b>30 giây</b>, và phải lẩm nhẩm “kabaddi” suốt một hơi. Ngắt hơi hoặc hít vào là mất lượt.' + C('hethoi', 'Hết hơi') + '</p>',
      '<p>Người bị chạm phải ra ngoài. Đội ghi được bao nhiêu điểm (trừ điểm thưởng) thì bấy nhiêu người được gọi vào lại, theo đúng thứ tự đã ra. Vì vậy một pha ghi điểm vừa cộng điểm vừa <b>hồi sinh</b> đồng đội, và thế trận xoay rất nhanh.</p>'
    ] },
    san: { title: 'Sân: ba vạch cần nhớ', t: [
      '<p>Sân nam dài 13 mét, rộng 10 mét; nữ 12 × 8. Vạch giữa chia đôi. Bên trong mỗi nửa có hai vạch ngang nữa.' + C('bonus', 'Xem vạch') + '</p>',
      '<ul><li><b>Vạch baulk</b>: raider phải bước qua, không thì mất lượt. Sang rồi đứng chơi là không được.</li><li><b>Vạch bonus</b>: sâu hơn. Có từ sáu người thủ trở lên mà đặt chân qua vạch này, chân kia nhấc khỏi đất, là được 1 điểm thưởng.' + C('bonus', 'Xem') + '</li></ul>',
      '<p>Hai dải dọc biên gọi là <b>lobby</b>. Bình thường bước vào là ra ngoài. Nhưng ngay khi có va chạm, lobby thành sân. Raider giỏi cố tình chạm một người ở sát biên để được mở thêm đường chạy.</p>'
    ] },
    cong: { title: 'Người đi: raider', t: [
      '<p>Raider có ba thứ: <b>tay</b> để chạm, <b>chân</b> để đá nhẹ và dứ, và <b>đường về</b>. Người mới nhớ hai thứ đầu, quên thứ ba.' + C('cham', 'Đường về') + '</p>',
      '<ul><li>Đi chéo, đừng đi thẳng vào giữa.</li><li>Luôn biết vạch giữa cách mình mấy bước.</li><li>Chạm người ở góc trước, vì họ hay sốt ruột nhất.</li></ul>',
      '<p>Ở giải nhà nghề Ấn Độ, hai lượt liền không ai ghi điểm thì lượt thứ ba là <b>được ăn cả ngã về không</b>: không ghi điểm là bị loại. Luật ấy sinh ra để chống câu giờ, và biến giây thứ hai mươi lăm thành phần hồi hộp nhất.</p>'
    ] },
    thu: { title: 'Người chờ: bảy cái chân đợi một cái cổ chân', t: [
      '<p>Bảy người thủ nắm tay nhau thành chuỗi, dàn vòng cung. Họ không đuổi. Họ <b>đợi</b> anh đi sâu thêm nửa bước.' + C('batduoc', 'Xem') + '</p>',
      '<p>Người góc ra tay trước: chụp cổ chân. Ngay lúc ấy cả chuỗi khép lại, chặn đường về. Chụp sớm nửa nhịp thì hụt, và người chụp hụt chắc chắn đã bị chạm.</p>',
      '<p>Còn ba người hoặc ít hơn mà bắt được raider thì gọi là <b>super tackle</b>, được 2 điểm.' + C('supertackle', 'Xem') + ' Đội đang ít người vì vậy vẫn nguy hiểm. Còn bị loại sạch cả bảy thì gọi là <b>all out</b>: đối phương thêm 2 điểm, rồi cả bảy vào lại.' + C('allout', 'Cả bảy ra ngoài') + '</p>'
    ] },
    tho: { title: 'Vì sao phải hô “kabaddi”', t: [
      '<p>Câu hô chứng minh bạn <b>không hít vào</b>. Một hơi là một mạng.' + C('hethoi', 'Xem thanh hơi') + '</p>',
      '<p>Người lớn nín thở ba mươi giây khi ngồi yên thì dễ. Vừa chạy, vừa vật, vừa nói thành tiếng thì khác hẳn. Hơi ra cùng tiếng nói, nên phải hô <b>nhỏ và đều</b>, đừng gào.</p>',
      '<p>Nhiều người nối môn này với các bài tập thở của yoga. Còn tên gọi thì có thuyết cho là từ tiếng Tamil, nghĩa là “nắm tay nhau”. Bangladesh, Nepal, Nam Ấn, Punjab mỗi nơi có một câu hô và một luật riêng, chơi trên đất, trên cát, trên ruộng sau mùa gặt.</p>'
    ] },
    batdau: { title: 'Chơi thử ở bãi cỏ', t: [
      '<ul><li>Mười người, một bãi cỏ hoặc cát mềm, vạch vôi. Chân trần hoặc giày mềm.</li><li>Buổi đầu chơi kiểu <b>chạm nhẹ</b>: người thủ chỉ được vỗ hai tay vào raider là tính bắt được.</li><li>Tháo đồng hồ, nhẫn, cắt móng tay.</li></ul>',
      '<p>Bài tập thở: đi bộ nhanh quanh bãi, hô “kabaddi” đều đều trong một hơi, đếm xem được bao nhiêu giây. Dừng khi thấy choáng. Tuần sau thử lại.' + C('hethoi', 'Một hơi') + '</p>',
      '<p>Học bắt thì học theo thứ tự: chụp cổ chân quỳ, giữ đùi, rồi mới tới ôm eo. Luôn giữ <b>đầu ở ngoài</b> thân người kia, đừng cúi đầu lao vào gối. Việt Nam chưa thấy câu lạc bộ kabaddi thường xuyên; hội bạn tập vật, judo là chỗ dễ rủ nhất.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Raid</b>: một lượt đi sang sân đối phương.</li><li><b>Raider</b>: người đi.</li><li><b>Anti</b>: người thủ.</li></ul>',
      '<ul><li><b>Bonus</b>: điểm thưởng khi qua vạch sâu.' + C('bonus', 'Xem') + '</li><li><b>Super raid</b>: một lượt ghi từ 3 điểm.</li><li><b>Super tackle</b>: ba người trở xuống mà bắt được.' + C('supertackle', 'Xem') + '</li></ul>',
      '<ul><li><b>All out</b>: loại sạch cả đội.' + C('allout', 'Xem') + '</li><li><b>Do-or-die</b>: lượt bắt buộc phải ghi điểm.</li><li><b>Cant</b>: câu hô liên tục.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-xem', name: 'Người mới xem', icon: '📺', intro: 'Tôi mở nhầm kênh. Một tiếng sau tôi vẫn chưa đổi.', order: ['luat', 'san', 'cong', 'thu', 'tho', 'batdau', 'thuatngu'],
      notes: { luat: 'Mỗi lượt ba mươi giây, hai bên thay nhau. Cứ thế, và không dứt ra được.', san: 'Khi trọng tài chỉ xuống chân, nhìn vạch bonus.' } },
    { id: 'raider', name: 'Raider', icon: '🏃', intro: 'Bảy người nhìn tôi. Tôi chỉ nhìn cái chân gần nhất.', order: ['cong', 'tho', 'san', 'luat', 'thu', 'batdau', 'thuatngu'],
      notes: { tho: 'Tôi hô nhỏ tới mức chỉ trọng tài nghe. Để dành hơi cho lúc bị nắm chân.', cong: 'Về được mà không có điểm vẫn là về được. Tham thì chết.' } },
    { id: 'thu', name: 'Người thủ góc', icon: '🧤', intro: 'Tôi sống cả trận để chờ một cái cổ chân.', order: ['thu', 'san', 'luat', 'cong', 'tho', 'batdau', 'thuatngu'],
      notes: { thu: 'Chụp là chụp hẳn. Nửa vời thì mất cả điểm lẫn người.', cong: 'Tôi học đi raid chỉ để biết họ ngứa ngáy ở chỗ nào.' } },
    { id: 'co-giao', name: 'Cô giáo thể dục', icon: '👩‍🏫', intro: 'Không cần mua gì cả. Ban giám hiệu duyệt ngay.', order: ['batdau', 'luat', 'tho', 'san', 'cong', 'thu', 'thuatngu'],
      notes: { batdau: 'Kiểu chạm nhẹ cho cả nam nữ chơi chung. Cấm ôm vật ở sân trường.', tho: 'Các em cười nhiều quá nên hết hơi. Cũng là một bài học.' } },
    { id: 'vat', name: 'Người tập vật', icon: '🤼', intro: 'Tôi khỏe hơn anh ta. Anh ta về tới vạch, tôi nằm đó.', order: ['thu', 'cong', 'luat', 'san', 'tho', 'batdau', 'thuatngu'],
      notes: { thu: 'Bạn chỉ có hai giây, và họ không cần thắng bạn. Họ chỉ cần dài tay hơn nửa mét.', luat: 'Không có thế nằm. Giữ được họ khỏi vạch là xong.' } }
  ],
  close: { title: 'Lời kết: trở lại vạch giữa sân', verb: 'thở', t: [
    '<p>Jakarta 2018, đồng. Hàng Châu 2023, vàng. Tokai 2026, vàng, sau một lúc 20 – 20.' + C('aichi', '▸ Bảng điểm chạy lại') + '</p>',
    '<p>Đội tuyển nữ Ấn Độ cũng từng mất vàng về tay Iran đúng năm 2018, và cũng thắng lại Iran ở Tokai cùng ngày với đội nam.</p>',
    '<p>Có những việc phải tự mình bước qua vạch, một mình, trong một hơi. Đi sâu tới đâu là do can đảm. Còn về được hay không, là do lúc nào cũng nhớ nhà mình ở phía nào.' + C('cham', '▸ Chạm rồi về') + '</p>'
  ], challenge: [
    '<p>Bấm “Chạm rồi về” ở tốc độ Chậm. Lúc nào anh quyết định quay lại? Trước hay sau khi chạm?</p>',
    '<p>Hô “kabaddi” đều đều trong một hơi khi đang đi bộ. Được bao nhiêu giây? Mười lăm là khá.</p>',
    '<p>Rủ sáu người chơi kiểu chạm nhẹ, mỗi bên ba. Để ý ai là người nắm tay bạn trước khi raider bước vào.</p>'
  ] },
  warn: '<p><b>Chơi cho vui thì chơi cho lành</b></p><ul><li>Sân mềm, không sỏi, không gần tường.</li><li>Đừng cố nín thở tới hoa mắt. Choáng là hít vào, thua một lượt không sao cả.</li><li>Cấm nắm tóc, nắm áo, kẹp cổ, bịt miệng. Cấm đè cả đống người lên một người.</li><li>Hen, bệnh tim, đang mang thai, chấn thương gối: chọn vai trọng tài.</li></ul>',
  next: [
    ['Vật tự do và vật cổ điển', 'Khi không ai cần về vạch.'],
    ['Tập thở cho người hay hụt hơi', 'Bốn, bảy, tám.'],
    ['Cầu mây', 'Một môn châu Á nữa mà Việt Nam đang có vàng Asiad.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: một trận trong sáu dòng', '<table class="mini"><tr><td>Đội</td><td>7 người trên sân, 3 – 5 dự bị</td></tr><tr><td>Thời gian</td><td>nam 2 × 20 phút, nữ 2 × 15 phút</td></tr><tr><td>Một lượt</td><td>30 giây, một hơi</td></tr><tr><td>Loại sạch đối phương</td><td>thêm 2 điểm</td></tr><tr><td>Super tackle</td><td>2 điểm</td></tr></table>']
  ],
  thu: [
    ['Phép tính: vì sao về được là rất nhanh', '<div class="calc">từ vạch bonus về vạch giữa: 4,75 m<br>chạy 5 m/giây → 0,95 giây<br>sải người và tay dài thêm 1,5 m → chỉ còn 0,65 giây</div><p>Người thủ phản xạ mất chừng 0,25 giây. Họ còn 0,4 giây để chụp được gì đó. Vì vậy ai đợi raider quay lưng rồi mới lao tới thì luôn trễ. Tốc độ chạy và phản xạ ở đây là giả định.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Là tình yêu của <b>Ấn Độ</b>, <b>Iran</b>, Bangladesh, Pakistan, Nepal. Hàn Quốc, Thái Lan, Đài Bắc Trung Hoa đang lên.</p>',
    '<p>SEA Games 33 lần đầu có kabaddi, tổ chức ở Songkhla; Việt Nam không cử đội. Giải nhà nghề Pro Kabaddi League của Ấn Độ ra đời năm 2014, làm môn làng quê thành chương trình truyền hình giờ vàng.</p>',
    '<p>Mùa gần nhất của Pro Kabaddi kết thúc ngày 31/10/2025, Dabang Delhi vô địch. Năm 2026 không có mùa giải; báo chí Ấn Độ nói mùa 13 nhiều khả năng đá vào tháng 6 – 7/2027, chờ hợp đồng truyền hình. Kabaddi từng được biểu diễn bên lề Olympic Berlin 1936, và vào Asiad từ 1990.</p>'
  ],
  events: [
    ['Pro Kabaddi League mùa 13', 'dự kiến tháng 6 – 7/2027, chưa chốt', 'Ấn Độ', 'kênh YouTube của giải có trận xem lại'],
    ['Xem lại chung kết Asiad 2026', 'bất cứ lúc nào', 'Tokai, Aichi', 'tìm “India Iran kabaddi final 2026”'],
    ['Các giải làng ở Punjab, Tamil Nadu', 'mùa đông', 'Ấn Độ', 'nếu bạn đi du lịch đúng dịp']
  ]
};
})();
