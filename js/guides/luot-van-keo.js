/* Nội dung bài "Lướt ván kéo cho người mới" – khung ở js/guide.js, minh họa ở stage-luot-van-keo.js
   Viết 22/12/2026. Lịch sử cáp kéo theo Wikipedia (Cable skiing, Wakeboarding); luật theo IWWF Cable Wakeboard 2026; SEA Games 33 theo Wikipedia; cách học theo Velocity Island, Red Bull. Lực tay là phép tính ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'luot-van-keo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba giây đầu tiên', t: [
    '<p>Bạn ngồi xổm trên mép sàn, chân buộc vào ván, hai tay nắm thanh kéo. Trên đầu, sợi cáp chạy rì rì. Người bên cạnh nói: <b>“Đừng kéo nó. Để nó kéo mình.”</b></p><p>Bạn gật đầu. Dây căng. Bạn kéo.' + C('keotay', 'Xem chuyện gì xảy ra') + '</p>',
    '<p>Ai cũng thế. Cả đời ta được dạy là có việc thì phải <b>cố</b>. Môn này bắt đầu bằng việc không cố.' + C('ngoixom', 'Làm đúng thì thế này') + '</p>',
    '<p>Ở SEA Games 33, sân thi là hồ cáp ở Pathum Thani, Thái Lan. Người vô địch bay lên, xoay, đáp, trông nhẹ như không. Họ cũng từng ngồi trên mép sàn ấy, uống nước hồ như bạn. Chỉ là uống từ lâu rồi.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hết vòng, chưa ai nói câu nào', t: [
    '<p>Đi được trọn vòng hồ đầu tiên là một trong những niềm vui vô cớ nhất tôi biết. Bạn chỉ quay về đúng <b>chỗ cũ</b>.' + C('vongho', 'Xem') + '</p>',
    '<p>Người chơi giỏi không nhanh hơn ai. Cáp chạy một tốc độ cho tất cả. Họ chỉ <b>nghiêng</b>, tích sức căng vào dây, rồi buông ra đúng lúc.' + C('canhvan', 'Xem') + '</p>',
    '<p>Mọi người đi cùng một tốc độ, trên cùng một vòng. Khác nhau ở chỗ ai dám nghiêng. Tôi không định nói về cuộc đời đâu, nhưng nó cứ tự hiện ra.</p>'
  ] },
  blocks: {
    lagi: { title: 'Ván kéo là gì', t: [
      '<p>Đứng trên ván, hai chân ngang, được <b>cáp hoặc ca nô kéo</b>. Tiếng Anh là wakeboard.</p>',
      '<p>Hồ cáp lớn là một vòng khép kín, móc kéo cách nhau chừng <b>80 mét</b>, nhiều người chơi cùng lúc.' + C('vongho', 'Xem') + ' Hồ nhỏ có hai cột, một người đi đi về về, hợp để học.</p>',
      '<p>Kỹ sư Đức Bruno Rixen bán hệ thống cáp đầu tiên năm 1966, cho người trượt nước không cần ca nô. Riêng nước Đức giờ có hơn bảy mươi hồ cáp. Ván thì sinh ra từ dân lướt sóng Mỹ thập niên 1980, những hôm biển lặng.</p>'
    ] },
    dung: { title: 'Đứng dậy', t: [
      '<ol><li>Ngồi xổm, gối sát ngực, <b>tay thẳng</b>.</li><li>Dây kéo: cứ ngồi, đếm một, hai, ba.' + C('ngoixom', 'Xem') + '</li><li>Ván trượt rồi mới đứng, từ từ.' + C('dungday', 'Xem') + '</li></ol>',
      '<p>Mắt nhìn <b>bờ bên kia</b>. Nhìn xuống ván thì người đổ theo mắt.</p>',
      '<p>Chân trước chịu nhiều hơn khi mới đứng thì ván cắm mũi. Dồn chừng sáu phần sức nặng về chân sau, gối luôn chùng. Thanh kéo để ngang hông trước, không đưa lên ngực.</p>'
    ] },
    loi: { title: 'Hai lỗi của tất cả mọi người', t: [
      '<p><b>Kéo tay về</b>: dây chùng một nháy, rồi giật lại, bạn bay về trước.' + C('keotay', 'Xem') + '</p>',
      '<p><b>Đứng sớm</b>: ván chưa trượt, bạn thành cái cọc, nước đẩy ngã.' + C('dungsom', 'Xem') + '</p>',
      '<p>Còn lỗi thứ ba: ngã rồi mà <b>không buông tay</b>. Cáp vẫn chạy, và nó không biết bạn đang ở dưới nước. Mất thăng bằng là buông. Buông là kỹ năng, và là kỹ năng đầu tiên.</p>'
    ] },
    canh: { title: 'Nghiêng ván, vào cua', t: [
      '<p>Ván có hai cạnh. Nghiêng về gót hay về mũi chân thì ván <b>cắt</b> sang bên ấy.' + C('canhvan', 'Xem') + '</p>',
      '<p>Vào góc hồ: đi <b>hơi rộng ra ngoài</b> trước, giữ dây căng, hạ thấp người. Dây chùng ở góc là bị giật.</p>',
      '<p>Muốn nhảy thì cắt dần, gắt dần, rồi đứng bật dậy khi dây căng nhất. Lực đến từ dây, không đến từ đùi. Người mới nhảy bằng đùi, được hai gang. Người giỏi nhảy bằng dây, được hai mét.' + C('nhaycao', 'Xem') + '</p>'
    ] },
    thi: { title: 'Thi thế nào', t: [
      '<p>Mỗi người hai lượt, <b>lấy lượt tốt hơn</b>. Trọng tài cho điểm từ 1 tới 100.</p>',
      '<p>Chấm hai thứ: kỹ thuật và ấn tượng. Mũ và áo phao là bắt buộc.</p>',
      '<p>SEA Games 33 có bốn nội dung, Thái Lan lấy ba vàng, Việt Nam chưa có huy chương. Một động tác hay gặp là <b>raley</b>: bật lên rồi để cả người duỗi thẳng ra sau dây như siêu nhân.' + C('nhaycao', 'Xem') + ' Nó trông như ngã, cho tới lúc đáp.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Biết bơi.</li><li>Thuê ván, mũ, <b>áo phao vừa người</b>.</li><li>Học ở <b>cáp hai cột</b>, đi chậm.</li></ul>',
      '<p>Cáp học chạy chừng 23 tới 26 km/h, cáp lớn chừng 30. Phần nhiều người đứng được trong buổi đầu, đi gọn gàng sau ba tới năm buổi.</p>',
      '<p>Ở Việt Nam có hồ cáp ở TP.HCM và Hội An; gọi trước, vì có mùa đóng cửa. Hôm sau bạn sẽ đau cẳng tay, đau bẹn, và đau chỗ không biết gọi là gì. Uống nước, đi ngủ sớm. Tháo nhẫn trước khi xuống nước.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Wakeboard</b>: ván kéo, chân buộc vào ván.</li><li><b>Cable park</b>: hồ có cáp kéo.</li><li><b>Handle</b>: thanh cầm.</li></ul>',
      '<ul><li><b>Heelside, toeside</b>: cạnh gót, cạnh mũi chân.' + C('canhvan', 'Xem') + '</li><li><b>Switch</b>: đi ngược chân thuận.</li><li><b>Kicker</b>: bục nhảy nổi trên hồ.</li></ul>',
      '<ul><li><b>Raley</b>: người duỗi ra sau trên không.' + C('nhaycao', 'Xem') + '</li><li><b>Wakesurf</b>: lướt sóng sau ca nô, không cầm dây.</li><li><b>Load</b>: tích sức căng vào dây trước khi nhảy.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Sáu lần đầu tôi đi được tổng cộng chín mét.', order: ['lagi', 'dung', 'loi', 'batdau', 'canh', 'thi', 'thuatngu'],
      notes: { dung: 'Lần thứ bảy tôi quên không cố. Thế là đứng.', loi: 'Tôi mắc cả ba lỗi, theo đúng thứ tự.' } },
    { id: 'phu-huynh', name: 'Bố mẹ', icon: '👨‍👧‍👦', intro: 'Con tôi học trong hai mươi phút. Tôi học trong hai buổi. Trọng tâm nó thấp, tôi giải thích thế.', order: ['batdau', 'loi', 'lagi', 'dung', 'canh', 'thi', 'thuatngu'],
      notes: { batdau: 'Áo phao phải ôm. Nhấc hai vai áo lên mà cằm con tụt vào thì đổi cỡ.', loi: 'Dạy con chữ “buông” trên bờ trước.' } },
    { id: 'dan-truot-van', name: 'Dân trượt ván', icon: '🛹', intro: 'Tôi quen ngã xuống xi măng. Ở đây ngã xuống nước. Thiên đường.', order: ['canh', 'thi', 'dung', 'loi', 'lagi', 'batdau', 'thuatngu'],
      notes: { canh: 'Nghiêng cả cổ chân lẫn hông. Đừng nghiêng mỗi vai.', thi: 'Kiểu dáng cũng có điểm. Cuối cùng cũng có người hiểu.' } },
    { id: 'huan-luyen-vien', name: 'Người đứng bờ', icon: '📣', intro: 'Mỗi ngày tôi nói câu “đừng kéo” chừng hai trăm lần.', order: ['loi', 'dung', 'canh', 'batdau', 'lagi', 'thi', 'thuatngu'],
      notes: { loi: 'Người khỏe học chậm hơn. Họ có cái để kéo.', dung: 'Ghế vô hình. Ngồi yên trên đó ba giây.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💼', intro: 'Cả ngày tôi cầm con chuột. Hôm nay có cái cầm lại tôi.', order: ['batdau', 'dung', 'loi', 'lagi', 'canh', 'thi', 'thuatngu'],
      notes: { batdau: 'Đi thứ Bảy. Chủ nhật để cho cẳng tay.', dung: 'Không cố ba giây. Tôi thấy khó hơn họp.' } }
  ],
  close: { title: 'Lời kết: trở lại mép sàn', verb: 'lướt', t: [
    '<p>Dây sắp căng. Tay thẳng, gối gập, mắt nhìn bờ bên kia.' + C('ngoixom', '▸ Đi') + '</p>',
    '<p>Có những việc cố thì hỏng: ngủ, thả lỏng, và ba giây đầu của môn này.</p>',
    '<p>Rồi ván trượt, gió vào mặt, và bạn thấy mình đang đứng, không nhớ là đứng lên lúc nào. Từ đó trở đi mới là lúc được phép cố.' + C('vongho', '▸ Trọn một vòng') + '</p>'
  ], challenge: [
    '<p>Bấm hai lỗi, rồi bấm làm đúng. Đếm ba giây theo hình.</p>',
    '<p>Buộc khăn vào tay nắm cửa. Ngồi xổm, tay thẳng, ngả người ra sau, giữ ba mươi giây.</p>',
    '<p>Đặt một buổi ở cáp hai cột. Mục tiêu: ngã mười lần, cả mười lần đều buông tay.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Luôn mặc áo phao và đội mũ. Mất thăng bằng thì buông tay ngay.</li><li>Ngã xong bơi vào bờ gần nhất, tránh đường người sau.</li><li>Không quấn dây quanh tay, không đeo nhẫn.</li><li>Không lên bục nhảy khi chưa đi vững một vòng.</li><li>Từng trật vai hoặc đau lưng: hỏi bác sĩ trước.</li></ul>',
  next: [
    ['Ván diều và ván buồm', 'Vẫn được kéo, lần này bằng gió.'],
    ['Trượt ván', 'Cùng thế đứng, trên cạn.'],
    ['Lướt sóng', 'Không ai kéo cả.']
  ]
};
window.GUIDE.deep = {
  dung: [
    ['Phép tính: vì sao phải ngồi xổm', '<div class="calc">cáp 30 km/h ≈ 8,3 m/giây; người 60 kg<br>lên tốc độ trong 3 giây: 60 × 8,3 / 3 ≈ 166 N ≈ 17 kg trên tay<br>gồng, đứng dậy trong 1 giây: 500 N ≈ 51 kg</div><p>Chưa kể sức cản của nước. Ngồi xổm để dây có thời gian. Vội một chút là nặng gấp ba.</p>']
  ],
  lagi: [
    ['Phép tính: vòng hồ', '<div class="calc">móc cách nhau 80 m, cáp 8,3 m/giây<br>→ cứ gần 10 giây có một người xuất phát</div><p>Vì thế xếp hàng nhanh, và vì thế ngã rồi thì phải bơi khỏi đường đi ngay.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Đức</b> có hơn 70 hồ cáp, Ba Lan hơn 40, Mỹ chừng 50. Ở Đông Nam Á, Thái Lan và Philippines mạnh nhất.</p>',
    '<p>Ở Việt Nam còn ít, có hồ ở TP.HCM và Hội An.</p>',
    '<p>Xem thi thì để ý <b>lúc trước khi nhảy</b>: ván cắt gắt, dây căng như dây đàn. Cú nhảy đã xong ở đó, phần trên không chỉ là hậu quả.</p>'
  ],
  events: [
    ['SEA Games', 'SEA Games 34: 18–29/9/2027; chưa thấy ván kéo trong tin công bố', 'Malaysia', 'theo dõi trang của ban tổ chức'],
    ['Giải cáp thế giới của IWWF', 'lịch 2027 chưa thấy công bố đủ', 'nhiều nước', 'kênh của Liên đoàn Ván nước Quốc tế'],
    ['Giải mở ở hồ cáp địa phương', 'mùa khô', 'TP.HCM, Hội An', 'trang của hồ']
  ]
};
})();
