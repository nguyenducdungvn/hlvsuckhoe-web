/* Nội dung bài "Flag football cho người mới: ba giây trước vạch" – khung ở js/guide.js, minh họa ở stage-flag-football.js
   Viết 22/12/2026. Giải vô địch thế giới Düsseldorf 2026 theo AP và Just Women's Sports. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'flag-football-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: còn ba giây', t: [
    '<p>Düsseldorf, 16/8/2026, chung kết nữ thế giới. Canada dẫn Mỹ 27-20. Mỹ đứng ngay trước vạch, <b>còn ba giây</b>, còn đúng một lần thử.</p>',
    '<p>Mỹ là nơi đẻ ra môn này. Họ đang giữ chức vô địch. Năm người áo vàng xếp hàng, năm người áo đỏ chờ.' + C('canada', 'Xem pha cuối') + '</p>',
    '<p>Pha bóng ấy không vào được khu đích. Hết giờ. Canada vô địch thế giới lần đầu sau <b>mười hai năm</b>. Bài này nói về một môn bóng bầu dục không giáp, không vật ngã, sẽ có mặt ở Olympic 2028. Thứ duy nhất bị giật khỏi người là một dải vải ở hông.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hẹn nhau ở một chỗ chưa có ai', t: [
    '<p>Người ném thả bóng <b>trước khi</b> bạn mình quay đầu lại.' + C('cheo', 'Xem') + '</p>',
    '<p>Bóng bay tới một khoảng cỏ trống. Một giây sau, có người chạy tới đúng chỗ ấy, đưa tay ra, và bóng ở đó. Hai người không nhìn nhau. Họ đã hẹn từ trước, trong những buổi chiều tập đi tập lại một đường chạy.</p>',
    '<p>Bỏ hết mũ giáp ra, ta thấy được <b>gương mặt</b> họ. Thấy người nhận cười lúc đã qua được người kèm. Thấy người ném nín thở. Môn bóng bầu dục hóa ra không phải chuyện va đập. Nó là chuyện tin rằng người kia sẽ tới.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Năm đấu năm. Mỗi người đeo hai dải cờ ở hông. Bị <b>rút cờ</b> khi đang cầm bóng là pha đó dừng.' + C('thang', 'Xem') + '</p>',
      '<ul><li>Có <b>bốn lần thử</b> để qua giữa sân.</li><li>Qua rồi thì có thêm bốn lần để vào khu đích.</li><li>Vào được là <b>touchdown</b>, 6 điểm.</li><li>Không qua được thì mất bóng.</li></ul>',
      '<p>Sân 64 mét dài, 23 mét rộng, kể cả hai khu đích. Hai hiệp, mỗi hiệp 20 phút, đồng hồ chạy gần như liên tục. Người ném có <b>bảy giây</b> để ném. Không đá bóng, không vật, không cản bằng thân người.</p>'
    ] },
    co: { title: 'Dải cờ ở hông', t: [
      '<p>Được né, không được che.' + C('xoay', 'Xoay người') + C('che', 'Che cờ') + '</p>',
      '<p>Người cầm bóng có thể xoay, đổi hướng, giảm tốc rồi bứt lên. Nhưng lấy tay hay lấy bóng <b>gạt tay người ta ra</b> thì bị phạt. Nhảy qua đầu hay lao người tới cũng không được.</p>',
      '<p>Bên thủ học một điều đầu tiên: nhìn hông. Đầu lắc, vai lắc, mắt liếc, đều là nói dối. <b>Hông đi đâu thì người đi đó.</b> Rồi hạ thấp người, tới gần, và rút. Đừng với tay từ xa.</p>'
    ] },
    tancong: { title: 'Ba bài và hai kiểu thủ', t: [
      '<p>Cùng một bài, gặp hai kiểu thủ khác nhau là hai kết quả.' + C('kem', 'Kèm người') + C('vung', 'Giữ vùng') + '</p>',
      '<p>Kèm người thì phải <b>chạy nhanh hơn</b> người kèm.' + C('sau', 'Chạy sâu') + ' Giữ vùng thì phải tìm <b>khe giữa hai vùng</b>.' + C('cheo', 'Cắt chéo') + '</p>',
      '<p>Người ném nhìn hàng thủ trong hai ba giây trước khi có bóng, đoán xem họ đang kèm người hay giữ vùng, rồi đổi bài. Hàng thủ biết thế nên <b>giả vờ</b> cái này rồi làm cái kia. Phần lớn trận đấu diễn ra trước khi bóng rời tay.</p>'
    ] },
    camchay: { title: 'Năm yard không được chạy', t: [
      '<p>Ngay trước khu đích và trước vạch giữa sân có một dải <b>cấm chạy</b>.' + C('cam', 'Xem') + '</p>',
      '<p>Đứng trong đó thì chỉ được chuyền. Nghĩa là càng gần đích, bên thủ càng <b>dễ đoán</b>. Đi được tám chín phần đường rồi, phần cuối mới là khó nhất.</p>',
      '<p>Đội khôn tính trước chuyện này: đôi khi họ cố dừng ở <b>vạch thứ sáu</b> thay vì vạch thứ ba, để lần sau vẫn được chạy lẫn chuyền. Lùi xa đích một chút mà rộng đường hơn.</p>'
    ] },
    diem: { title: 'Một hay hai điểm', t: [
      '<p>Sau mỗi touchdown có một pha thêm.' + C('mot', '1 điểm') + C('hai', '2 điểm') + '</p>',
      '<p>Đứng ở vạch 5 yard, vào được thì thêm 1. Lùi ra vạch 10 yard thì thêm 2. Nghe như chỉ là gan, thật ra là <b>phép tính</b>.</p>',
      '<p>Chung kết ấy cách nhau bảy điểm, 27 và 20. Nếu Mỹ ghi được pha cuối, họ lên 26, rồi phải chọn: lấy 1 để <b>hòa</b>, hay liều lấy 2 để thắng luôn. Câu hỏi ấy họ không bao giờ được trả lời.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Mười người, một bãi cỏ, một quả bóng, và mười cái khăn <b>giắt hờ</b> vào cạp quần. Chơi được ngay.</p>',
      '<p>Học ném trước: ngón tay đặt lên đường chỉ khâu, khuỷu cao ngang vai, vung ra và để bóng <b>lăn khỏi ngón trỏ</b> cho nó xoáy. Bóng xoáy đều thì bay thẳng.</p>',
      '<p>Rồi tập ba đường chạy: thẳng năm bước rồi dừng, cắt chéo, chạy sâu. Hà Nội và TP.HCM có vài đội flag football gồm cả người Việt lẫn người nước ngoài, từng tổ chức giải với đội Singapore. Tìm trên mạng xã hội bằng chính chữ "flag football".</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Quarterback (QB)</b>: người ném.</li><li><b>Touchdown</b>: vào khu đích, 6 điểm.</li><li><b>Down</b>: một lần thử.</li></ul>',
      '<ul><li><b>Snap</b>: đưa bóng qua chân để bắt đầu pha.</li><li><b>Rusher</b>: người lao vào ép người ném, đứng cách 7 yard.</li><li><b>Slant</b>: cắt chéo.' + C('cheo', 'Xem') + '</li><li><b>No-run zone</b>: vùng cấm chạy.' + C('cam', 'Xem') + '</li></ul>',
      '<ul><li><b>Man coverage / zone coverage</b>: kèm người và giữ vùng.</li><li><b>Interception</b>: bên thủ chụp được bóng ném.</li><li><b>Flag guarding</b>: che cờ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'co-be', name: 'Cô bé mười hai tuổi', icon: '🎀', intro: 'Con trai lớp em chơi không cho em chơi, bảo là nguy hiểm. Cái này đâu có vật.', order: ['luat', 'co', 'batdau', 'tancong', 'diem', 'camchay', 'thuatngu'],
      notes: { luat: 'Em giật khăn quàng của bạn suốt. Hóa ra đó là một môn thể thao.', batdau: 'Mười cái khăn thì lớp em có sẵn.' } },
    { id: 'to-truong', name: 'Tổ trưởng bán hàng', icon: '📞', intro: 'Bốn lần gọi không chốt được thì khách thuộc về người khác. Quá quen.', order: ['camchay', 'diem', 'tancong', 'luat', 'co', 'batdau', 'thuatngu'],
      notes: { camchay: 'Chín phần đường thì trơn tru. Chữ ký cuối cùng mới là vùng cấm chạy.', diem: 'Lấy một cho chắc hay đòi hai. Cuối quý nào tôi cũng đứng ở đó.' } },
    { id: 'bo-lo', name: 'Bố lo con chấn thương', icon: '🩹', intro: 'Con tôi mê football Mỹ. Tôi xem mấy cú va đầu rồi mất ngủ.', order: ['co', 'luat', 'batdau', 'camchay', 'tancong', 'diem', 'thuatngu'],
      notes: { co: 'Chỉ rút một dải vải. Tôi thở ra được một hơi.', luat: 'Vẫn chạy nhanh, vẫn có thể ngã. Nhưng không ai cố ý húc vào con mình.' } },
    { id: 'dao-dien', name: 'Biên đạo múa', icon: '💃', intro: 'Năm người, năm đường chạy, một nhịp. Cho tôi xem lại nào.', order: ['tancong', 'co', 'camchay', 'diem', 'luat', 'batdau', 'thuatngu'],
      notes: { tancong: 'Người ném thả bóng theo phách, không theo mắt. Bạn diễn tới trễ nửa phách là hỏng.', co: 'Hông dẫn, vai theo. Tôi dạy câu này hai mươi năm rồi.' } },
    { id: 'hoai-nghi', name: 'Người không ưa đồ Mỹ', icon: '🤨', intro: 'Lại một môn dừng dừng chạy chạy. Thôi được, năm phút.', order: ['diem', 'luat', 'camchay', 'co', 'tancong', 'batdau', 'thuatngu'],
      notes: { diem: 'Đội Mỹ thua ở môn của chính họ. Tôi bắt đầu thấy thích.', luat: 'Đồng hồ chạy liên tục, hết bốn mươi phút là về. Tôi rút lại một nửa lời chê.' } }
  ],
  close: { title: 'Lời kết: trở lại ba giây cuối', verb: 'xem', t: [
    '<p>Xem lại pha ấy lần cuối, lần này nhìn năm người <b>áo đỏ</b>.' + C('canada', '▸ Còn ba giây') + '</p>',
    '<p>Trong hình này họ không làm gì ngoạn mục. Mỗi người chỉ đứng cạnh đúng người của mình, không rời ra, cho tới khi đồng hồ hết.</p>',
    '<p>Mười hai năm trước là lần cuối Canada đứng ở chỗ cao nhất. Từ đó tới nay, cúp cứ ở nhà người khác. Rồi một ngày, tất cả rút lại còn ba giây và một việc rất nhỏ: <b>ở lại bên cạnh</b>. Phần nhiều những chiến thắng ta quý nhất cũng trông như thế, chẳng có gì để kể ngoài việc đã không bỏ đi.' + C('kem', '▸ Mỗi người kèm một người') + '</p>'
  ], challenge: [
    '<p>Chạy cả ba bài khi bên đỏ kèm người, rồi đổi sang giữ vùng chạy lại. Bài nào thay đổi nhiều nhất?</p>',
    '<p>Hai người, mỗi người giắt một cái khăn vào cạp quần sau, trong vòng tròn năm mét. Ai rút được trước? Nhớ nhìn hông.</p>',
    '<p>Xem một trận flag football. Trước mỗi pha, đoán: kèm người hay giữ vùng? Bạn nhìn vào đâu để biết?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không vật không có nghĩa là không va. <b>Đụng đầu</b> khi hai người cùng nhảy bắt bóng là chuyện hay gặp. Choáng, buồn nôn, lơ mơ thì ra sân, không chơi lại trong ngày, đi khám.</li><li>Khởi động kỹ cổ chân, gối, đùi sau trước khi chạy nước rút.</li><li>Tháo nhẫn, đồng hồ. Quần <b>không túi</b>: ngón tay mắc vào túi lúc rút cờ rất dễ gãy.</li><li>Đeo bảo vệ răng. Giày đinh nhựa, không đinh sắt.</li><li>Dọn sân trước khi chơi: đá, chai, hố nhỏ.</li></ul>',
  next: [
    ['Football kiểu Mỹ', 'Bản gốc, đủ giáp mũ và mười một người.'],
    ['Rugby 7', 'Cũng bóng bầu dục, nhưng chỉ chuyền lùi.'],
    ['Bóng rổ', 'Cũng năm người, cũng kèm người hay giữ vùng.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Tính thử: lấy 1 hay lấy 2?', '<div class="calc">Giả sử vào được từ vạch 5 yard: 6 lần trong 10 → 0,6 × 1 = 0,6 điểm<br>Giả sử vào được từ vạch 10 yard: 4 lần trong 10 → 0,4 × 2 = 0,8 điểm</div><p>Với hai con số giả định này, lấy 2 lời hơn về lâu dài. Nhưng khi chỉ cần 1 điểm để hòa ở giây cuối thì "về lâu dài" không còn nữa.</p>']
  ],
  luat: [
    ['Số liệu: so với football kiểu Mỹ', '<table class="mini"><tr><th></th><th>Flag, Olympic</th><th>Football Mỹ (NFL)</th></tr><tr><td>Người trên sân</td><td>5 mỗi bên</td><td>11 mỗi bên</td></tr><tr><td>Sân, kể cả khu đích</td><td>64 × 23 m</td><td>110 × 49 m</td></tr><tr><td>Thời gian</td><td>2 × 20 phút</td><td>4 × 15 phút</td></tr><tr><td>Dừng người cầm bóng</td><td>rút cờ</td><td>vật ngã</td></tr></table>']
  ],
  camchay: [
    ['Tranh luận: bỏ vật ngã thì còn là football không?', '<p class="debate"><b>Không còn:</b> sức mạnh và sự lì đòn là một nửa của môn gốc. <b>Còn, và rõ hơn:</b> đường chạy, cú ném, cách đọc hàng thủ, tất cả vẫn đó. Bỏ mũ giáp đi thì môn này mới tới được sân trường, tới con gái, tới những nước không có tiền mua giáp. Mỹ thua Canada ở trận chung kết nữ là một dấu hiệu của điều ấy.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Mỹ, Canada, Mexico</b>, rồi tới Ý, Anh, Nhật, Panama. Ở Mỹ nhiều bang đã đưa bản nữ thành môn thi chính thức của trường trung học.</p>',
    '<p>Los Angeles 2028 là lần đầu môn này có ở Olympic. Mỗi giải sáu đội. Qua giải thế giới 2026, đã có vé: Mỹ và Canada ở cả hai giải, Ý ở giải nam, Mexico ở giải nữ.</p>',
    '<p>Ở Việt Nam có các câu lạc bộ nhỏ tại Hà Nội và TP.HCM. Giải quốc tế đầu tiên ở Hà Nội mang tên <b>Turkey Bowl</b>, có năm đội, trong đó một đội từ Singapore.</p>'
  ],
  events: [
    ['Vòng loại Olympic, chặng Montréal', '1–4/6/2028', 'Montréal, Canada', 'những suất Olympic cuối cùng'],
    ['Vòng loại Olympic, chặng Orlando', '8–11/6/2028', 'Orlando, Mỹ', 'những suất Olympic cuối cùng'],
    ['Olympic 2028', '15–22/7/2028', 'Exposition Park, Los Angeles, Mỹ', 'chung kết nam 21/7, nữ 22/7; đài có bản quyền tại Việt Nam']
  ]
};
})();
