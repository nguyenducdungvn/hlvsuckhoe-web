/* Nội dung bài "Canoe vượt thác cho người mới: chạm một cột vẫn vàng" – khung ở js/guide.js, minh họa ở stage-canoe-vuot-thac.js
   Viết 22/12/2026. Kết quả theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'canoe-vuot-thac-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai giây phạt', t: [
    '<p>Paris, 31/7/2024. Elena Lilik của Đức vừa chạy một lượt <b>sạch tinh</b>: không chạm cột nào, 103,52 giây.</p>',
    '<p>Gần cuối danh sách, Jessica Fox của Úc lao xuống. Rồi, ở một cổng, chị <b>chạm cột</b>. Cộng hai giây. Khán đài ồ lên.' + C('fox', 'Xem hai lượt chạy') + '</p>',
    '<p>99,06 cộng 2 bằng 101,06. Vẫn vàng, hơn gần hai giây rưỡi. “Tôi không biết mình đã làm thế nào”, chị bảo. Vài ngày trước chị đã thắng nội dung kia, và chưa ai từng thắng cả hai trong một kỳ. Bài này nói về một môn mà <b>sai một chút không phải là hết</b>, miễn là bạn không đứng lại tiếc.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chỗ yên trong dòng dữ', t: [
    '<p>Nước đổ ầm ầm. Chiếc thuyền lách ra sau một tảng đá, và bỗng <b>đứng yên</b>, quay mũi, như có ai giữ.' + C('sach', 'Xem cú quay') + '</p>',
    '<p>Sau mỗi vật cản có một túi nước quẩn, chảy ngược lên. Dân chèo sống nhờ những cái túi ấy. Người xem thấy họ chống lại thác. Thật ra họ đang <b>mượn sức</b> của nó.</p>',
    '<p>Nhìn cái đầu của người giỏi: gần như đi trên một đường êm, trong khi thuyền bên dưới xoay, chúi, dựng đứng. Và mắt họ không nhìn cổng đang qua. Mắt họ đã ở cổng kế tiếp, có khi kế tiếp nữa.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Chạy một mình xuống đường nước xiết, qua hết các <b>cổng</b> đúng thứ tự. Giờ chạy cộng giờ phạt, ít nhất thì thắng.</p>',
      '<ul><li><b>Cổng xanh</b>: đi xuôi dòng.</li><li><b>Cổng đỏ</b>: phải quay đầu, đi <b>ngược</b> dòng.</li><li><b>Chạm cột</b>: +2 giây.' + C('cham', 'Xem') + '</li><li><b>Bỏ cổng</b>: +50 giây.' + C('bo', 'Xem') + '</li></ul>',
      '<p>Mỗi đường có 18 tới 25 cổng, ít nhất sáu cổng đỏ. Cổng là hai cây cột treo trên dây, cách nhau 1,4 tới 4 mét. Đẩy cột nghiêng quá 45 độ để lách qua cũng bị 50 giây. Cách treo cổng thì mỗi cuộc thi một khác, nên trước giờ thi họ <b>đi bộ trên bờ</b>, nhìn từng cổng, và nhớ.</p>'
    ] },
    cong: { title: 'Qua cổng thế nào là đúng', t: [
      '<p><b>Cái đầu</b> phải đi giữa hai cột, cùng một phần thuyền.' + C('qua', 'Qua sạch') + C('camcot', 'Chạm cột') + '</p>',
      '<p>Chạm bằng gì cũng tính: vai, mái chèo, mũi thuyền. Chạm một cột hay hai, một lần hay ba, cổng ấy vẫn <b>2 giây</b>.</p>',
      '<p>Vì thế, lách càng sát càng nhanh, và càng sát càng dễ chạm. Người ngồi trong thuyền ngả hẳn lưng ra sau cho cây cột <b>lướt qua mặt</b>. Mái chèo dựng đứng lên để khỏi vướng. Toàn bộ môn này là chuyện mặc cả giữa một gang tay và hai giây.</p>'
    ] },
    thuyen: { title: 'K1, C1 và kayak cross', t: [
      '<ul><li><b>K1</b>: ngồi, chèo hai đầu.' + C('k1', 'Xem') + '</li><li><b>C1</b>: quỳ, chèo một đầu.' + C('c1', 'Xem') + '</li><li><b>Kayak cross</b>: bốn người cùng lao xuống, ai về trước thắng.</li></ul>',
      '<p>C1 khó hơn: chỉ có một lưỡi chèo, muốn chèo bên kia phải vươn hẳn người qua. Nữ chỉ mới được thi C1 ở Olympic từ kỳ Tokyo.</p>',
      '<p>Kayak cross vào Olympic từ Paris. Thuyền nhựa nặng ít nhất 18 kg, <b>được phép va nhau</b>, và ở một đoạn ai cũng phải <b>lật úp rồi lộn dậy</b>. Ở tứ kết, Jessica Fox bị loại bởi chính em gái mình, Noemie. Rồi Noemie đi tiếp tới tấm vàng.</p>'
    ] },
    nuoc: { title: 'Đọc nước', t: [
      '<p>Nước trắng là chỗ có đá hoặc có hố. Nước đen, mượt là chỗ chảy nhanh và sâu. Sau tảng đá là <b>nước quẩn</b>.' + C('sach', 'Nhìn cổng 2 và 4') + '</p>',
      '<p>Muốn quay ở cổng đỏ: đưa mũi thuyền vào nước quẩn, để đuôi còn nằm trong dòng. Dòng đẩy đuôi, thuyền <b>tự quay</b>. Chỉ cần cắm mái chèo làm trục.</p>',
      '<p>Nghiêng thuyền về phía nào là chuyện sống còn. Vào nước quẩn thì nghiêng vào <b>trong</b> khúc quay, như đi xe đạp. Nghiêng ngược lại, nước leo lên mép thuyền và bạn úp trong chưa đầy một giây.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>cổng đỏ</b>. Đồng hồ chảy mà thuyền thì đứng. Ai quay gọn hơn ở đó là người thắng.' + C('fox', 'So hai lượt') + '</p>',
      '<p>Nhìn góc màn hình: +2 hiện ra thì xem người ấy có <b>chậm lại</b> không. Người giỏi không. Ngoái lại nhìn cây cột đang đung đưa là mất thêm hai giây nữa.</p>',
      '<p>So giờ chạy với giờ phạt của từng người: có người 95 cộng 4, có người 99 cộng 0. Hai cách sống, cùng một con số. Ở chung kết, người chạy sau biết điểm người trước và phải chọn liều tới đâu.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Học trong <b>nước lặng</b> trước, và học lật dậy trong bể bơi có người đỡ.</p>',
      '<p>Ba buổi đầu: ngồi thăng bằng, chèo thẳng, chèo lùi. Rồi treo hai cây tre trên hồ làm cổng, quay vòng quanh nó. Học <b>thoát khỏi thuyền khi úp</b> tới mức thành phản xạ rồi mới nghĩ tới nước chảy.</p>',
      '<p>Ở Việt Nam, thứ gần nhất là chèo kayak trên vịnh, hồ, và <b>chèo thuyền vượt thác</b> có hướng dẫn ở vài con suối miền Trung, Tây Nguyên. Đi mùa nước vừa, đừng đi sau mưa lớn. Đội tuyển chèo của ta mạnh ở đường nước phẳng, chưa có đường nước xiết nhân tạo để tập môn này.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Gate</b>: cổng.' + C('qua', 'Xem') + '</li><li><b>Upstream</b>: ngược dòng. <b>Downstream</b>: xuôi dòng.</li><li><b>Paddle</b>: mái chèo.</li></ul>',
      '<ul><li><b>Eddy</b>: nước quẩn sau vật cản.</li><li><b>Spin</b>: quay tròn thuyền để qua cổng.</li><li><b>Roll</b>: lật dậy sau khi úp.</li><li><b>Clean run</b>: lượt không phạt.' + C('sach', 'Xem') + '</li></ul>',
      '<ul><li><b>Boof</b>: hất mũi thuyền cho khỏi cắm xuống chân thác.</li><li><b>Hole</b>: hố nước cuốn ngược, có thể giữ thuyền lại.</li><li><b>Spraydeck</b>: tấm che khoang cho nước khỏi vào.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'cau-toan', name: 'Người cầu toàn', icon: '📐', intro: 'Chạm một cột, trong đầu tôi thế là hỏng cả lượt. Hóa ra không.', order: ['luat', 'cong', 'xem', 'nuoc', 'thuyen', 'batdau', 'thuatngu'],
      notes: { luat: 'Hai giây có giá của nó. Tiếc hai giây thì giá còn đắt hơn.', cong: 'Người sạch tuyệt đối về nhì. Tôi đọc lại câu này mấy lần.' } },
    { id: 'shipper', name: 'Người giao hàng', icon: '📦', intro: 'Lách giữa hai xe buýt, đúng thứ tự địa chỉ, giờ đang chạy. Ngày nào chẳng thế.', order: ['cong', 'nuoc', 'luat', 'xem', 'thuyen', 'batdau', 'thuatngu'],
      notes: { cong: 'Quẹt gương thì mất hai phút xin lỗi. Bỏ sót một đơn thì mất cả buổi.', nuoc: 'Chỗ xe buýt vừa đi qua là chỗ trống. Đường cũng có nước quẩn.' } },
    { id: 'chi-em', name: 'Hai chị em gái', icon: '👭', intro: 'Tôi là em. Hôm đó tôi loại chị mình, rồi chị là người nhảy xuống nước ôm tôi.', order: ['thuyen', 'xem', 'luat', 'cong', 'nuoc', 'batdau', 'thuatngu'],
      notes: { thuyen: 'Ở nhà chị hơn em mọi thứ. Ở khúc sông này thì chưa chắc.', xem: 'Khi hai người mình thương đua với nhau, chỉ biết nhìn cây cột.' } },
    { id: 'phuot', name: 'Dân mê suối', icon: '🏞️', intro: 'Tôi nghe tiếng nước là muốn xuống. Bài này dạy tôi đứng nhìn trước.', order: ['nuoc', 'batdau', 'luat', 'thuyen', 'cong', 'xem', 'thuatngu'],
      notes: { nuoc: 'Dân thi cũng đi bộ trên bờ cả tiếng trước khi chèo một phút rưỡi.', batdau: 'Áo phao mặc thật, cài khóa thật. Không phải để kê đầu.' } },
    { id: 'nguoi-choi-co', name: 'Người chơi cờ', icon: '♟️', intro: 'Phải nhớ cả ván trước khi đi nước đầu.', order: ['luat', 'nuoc', 'xem', 'cong', 'thuyen', 'batdau', 'thuatngu'],
      notes: { luat: 'Nhìn trên bờ, chèo trong đầu. Xuống nước chỉ là chép lại.', nuoc: 'Đừng nghĩ về cổng này. Nghĩ xem ra khỏi cổng này thì mũi thuyền hướng đi đâu.' } }
  ],
  close: { title: 'Lời kết: trở lại cây cột đang đung đưa', verb: 'xem', t: [
    '<p>Xem lại hai lượt chạy lần cuối. Thuyền vàng có lỗi. Thuyền đỏ không.' + C('fox', '▸ Fox và Lilik') + '</p>',
    '<p>Khoảnh khắc đáng xem nhất không có trong hình: cái chớp mắt ngay sau khi vai chạm cột. Chị <b>không nhìn lại</b>. Mắt đã ở cổng kế tiếp rồi.</p>',
    '<p>Có những ngày ta quẹt vào một cái cột nào đó từ sáng sớm: nói lỡ một câu, trễ một cuộc hẹn. Hai giây thôi. Phần còn lại của dòng nước vẫn đang chảy, và nó không biết ta vừa sai. Điều đắt nhất không phải là hai giây ấy, mà là <b>ngoái lại</b>.' + C('cham', '▸ Chạm rồi đi tiếp') + '</p>'
  ], challenge: [
    '<p>Bấm “Chạy sạch”, “Chạm cột”, “Bỏ cổng”. Nếu bỏ cổng 6 nhanh hơn 3 giây, thì phải nhanh hơn bao nhiêu mới đáng bỏ?</p>',
    '<p>Treo hai sợi dây ở cửa phòng, cách nhau rộng hơn vai một gang. Đi nhanh qua mười lần mà không chạm. Đi lùi thì sao?</p>',
    '<p>Đứng trên cầu nhìn một con suối. Tìm ba chỗ nước chảy ngược. Đó là ba chỗ một chiếc thuyền có thể nghỉ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Luôn mặc <b>áo phao cài chặt</b> và đội mũ cứng. Không uống rượu bia trước khi xuống nước.</li><li>Không bao giờ đi một mình, không đi sau mưa lớn: nước suối lên rất nhanh.</li><li>Bị rơi xuống nước xiết: nằm <b>ngửa, chân hướng xuôi dòng</b>, đầu gối hơi co, trôi tới chỗ nước chậm. <b>Đừng đứng dậy</b> khi nước còn chảy mạnh, chân có thể kẹt vào đá.</li><li>Tránh xa cành cây, rễ cây chắn ngang dòng và chân đập tràn: nước qua được, người thì không.</li><li>Đau, tuột khớp vai khi chèo: dừng, đỡ tay, đi viện. Không tự nắn.</li></ul>',
  next: [
    ['Đua thuyền', 'Cũng mái chèo, trên mặt nước phẳng như gương.'],
    ['Bơi đường dài', 'Đọc cùng một dòng nước, không có thuyền.'],
    ['Lướt sóng', 'Mượn sức nước thay vì chống lại nó.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: hai người đầu, C1 nữ', '<table class="mini"><tr><th></th><th>Chạy</th><th>Phạt</th><th>Tổng</th></tr><tr><td>Fox (Úc)</td><td>99,06</td><td>2</td><td>101,06</td></tr><tr><td>Lilik (Đức)</td><td>103,52</td><td>0</td><td>103,52</td></tr></table><p>Fox có thể chạm thêm một cột nữa mà vẫn vàng (103,06), nhưng không thể chạm thêm hai. Đồng thuộc về Evy Leibfarth của Mỹ, 20 tuổi, người vào chung kết với suất cuối.</p>'],
    ['Tranh luận: phạt 2 giây là nặng hay nhẹ?', '<p class="debate"><b>Quá nhẹ:</b> người ta sẵn sàng quẹt cột để đi đường ngắn, mất cái tinh tế của môn. <b>Vừa phải:</b> hơn thua ở chung kết thường dưới hai giây, một cú chạm đủ rớt khỏi bục. Nặng hơn nữa thì ai cũng chèo rón rén, và người xem mất cái thú nhìn thấy sự liều lĩnh.</p>']
  ],
  cong: [
    ['Tính thử: có nên đi sát cột?', '<div class="calc">đi sát: nhanh hơn 0,4 giây mỗi cổng, 1/10 lần chạm<br>giá phải trả trung bình = 0,1 × 2 = 0,2 giây<br>lời 0,2 giây mỗi cổng × 20 cổng = 4 giây</div><p>Nếu cứ 5 lần chạm 1 thì vừa huề. Chạm nhiều hơn thế thì nên đi rộng ra. Các con số là giả định, nhưng vận động viên thật có tính như vậy, cho <b>từng cổng</b>.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Pháp, Đức, Anh, Slovakia, Cộng hòa Séc, Slovenia, Tây Ban Nha, Úc</b>: những nơi có núi, hoặc chịu bỏ tiền xây sông nhân tạo.</p>',
    '<p>Đường nước xiết ở Olympic là <b>nhân tạo</b>: máy bơm đẩy nước lên hồ cao rồi cho đổ xuống máng bê tông. Olympic 2028 sẽ thi môn này ở <b>Oklahoma City</b>, cách Los Angeles cả nghìn cây số, vì ở đó đã có sẵn đường nước.</p>',
    '<p>Giải thế giới 2026 cũng vừa diễn ra trên chính đường nước ấy vào tháng 7. Châu Á mạnh có Trung Quốc và Nhật Bản. Ở nước ta, chèo thuyền nước phẳng là môn giàu huy chương, còn vượt thác thì chưa bắt đầu.</p>'
  ],
  events: [
    ['Cúp thế giới', 'tháng 5 tới tháng 10 hằng năm', 'chủ yếu châu Âu', 'kênh của ICF'],
    ['Olympic 2028', '14–30/7/2028', 'Oklahoma City, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
