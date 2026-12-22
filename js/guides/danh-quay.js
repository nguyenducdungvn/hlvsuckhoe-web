/* Nội dung bài "Đánh quay cho người mới" – khung ở js/guide.js, minh họa ở stage-danh-quay.js
   Viết 22/12/2026. Tù lu ở Bản Phố, Bắc Hà theo Báo Lào Cai; cách làm, cách chơi theo Dân Việt (21/7/2026), Báo Tuyên Quang; phép tính tốc độ quay là ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'danh-quay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: vòng thứ ba, mười hai mét', t: [
    '<p>Bản Phố, Bắc Hà. Người Mông chơi <b>tù lu</b>, tức đánh quay. Vòng một, đứng cách bốn mét. Vòng hai, tám mét. Vòng ba, <b>mười hai mét</b>. Đằng xa, một con quay to bằng quả cam đang tít trên nền đất.</p><p>Việc của bạn: ném con quay của mình trúng nó. Và con của bạn <b>phải còn quay tiếp</b>.' + C('m12', 'Xem') + '</p>',
    '<p>Trúng mà quay mình chết thì chưa ăn. Quay mình sống mà không trúng cũng chưa ăn. Phải cả hai, trong một lần vung tay.</p>',
    '<p>Mười hai mét, được phép lệch chừng tám phân. Người ta không ngắm lâu. Người ta quấn dây, bước, vung, giật. Con quay rời tay trước khi mắt kịp nghĩ. Trẻ con sân đình thì thường chơi ở ba bốn mét, và ai cũng nhớ mặt đứa đã làm mẻ con quay của mình.' + C('m4', 'Bắt đầu từ bốn mét') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: lúc nó ngủ', t: [
    '<p>Con quay tốt, quay tít, đứng <b>im phăng phắc</b>. Nhìn như không quay. Người ta gọi là quay <b>ngủ</b>.' + C('ngu', 'Xem') + '</p>',
    '<p>Rồi nó bắt đầu lảo đảo, vẽ những vòng tròn rộng dần. Cả đám trẻ nín thở. Rồi nó lăn kềnh.' + C('laodao', 'Xem') + '</p>',
    '<p>Đứng yên được là nhờ đang chuyển động rất nhanh. Tôi biết vài người cũng như thế.</p>'
  ] },
  blocks: {
    lagi: { title: 'Trò này ở đâu, tên gì', t: [
      '<p>Miền xuôi gọi <b>đánh quay</b>, <b>chơi vụ</b>, <b>đánh gụ</b>. Người Mông gọi <b>tù lu</b>. Chơi nhiều nhất dịp Tết và hội xuân.</p>',
      '<p>Có hai kiểu thi. <b>Thi lâu</b>: con nào quay lâu hơn.' + C('thilau', 'Xem') + ' <b>Thi chọi</b>: ném trúng con của người ta.' + C('m8', 'Xem') + '</p>',
      '<p>Con quay có ở khắp thế giới. Nhật có koma, Malaysia có gasing to như cái đĩa. Mỗi nơi tự nghĩ ra. Cứ có gỗ, có dây và có trẻ con thì sớm muộn cũng có con quay.</p>'
    ] },
    conquay: { title: 'Con quay tốt', t: [
      '<ul><li>Gỗ <b>cứng, nặng, khô</b>.</li><li>To chừng 7 tới 10 cm.</li><li>Trên phẳng, dưới nhọn, <b>tròn đều</b>.</li></ul>',
      '<p>Thử độ cân: đặt con quay lên mặt nước. Bên nào chìm hơn là bên ấy nặng, gọt bớt. Hoặc quay thử: rung bần bật là lệch.</p>',
      '<p>Người Mông hay dùng nghiến, lim, đinh, sến; một con tốt chơi được ba, bốn năm. Khối gỗ nên dồn <b>ra ngoài vành</b>, vì khối lượng càng xa trục thì quay càng dai. Ở thành phố, ra xưởng tiện gỗ đặt một con, bảo họ gắn một đầu đinh tròn làm chân.</p>'
    ] },
    quan: { title: 'Quấn dây và ra tay', t: [
      '<ol><li>Quấn dây từ dưới lên, sát nhau, <b>chặt tay</b>.' + C('quanday', 'Xem') + '</li><li>Vung ngang hông, thả con quay ra trước.</li><li><b>Giật</b> dây về.</li></ol>',
      '<p>Dây lanh hoặc dây dù, dài một tới ba mét, đầu kia buộc vào que chừng 40 cm. Que làm tay bạn dài ra, nên giật nhanh hơn.</p>',
      '<p>Lỗi hay gặp: giật trước khi buông, con quay bay ngược về ống chân mình. Hãy nghĩ thế này: tay ném đi, <b>cổ tay</b> kéo về. Hai việc, cách nhau một nháy mắt.</p>'
    ] },
    tit: { title: 'Vì sao nó không đổ', t: [
      '<p>Quay càng nhanh thì trục càng <b>bướng</b>. Trọng lực kéo nó đổ, nó không đổ mà chỉ đi vòng.' + C('laodao', 'Xem') + '</p>',
      '<p>Chậm dần thì vòng ấy rộng dần. Tới lúc sức quay không đủ, nó nằm.</p>',
      '<p>Muốn quay lâu: nặng, to vành, chân nhọn mà nhẵn, và <b>nền cứng</b>. Cát thì giữ chân nó lại. Nền xi măng nhẵn làm con quay của bạn tự nhiên giỏi hẳn lên.</p>'
    ] },
    choi: { title: 'Cách chơi', t: [
      '<p>Vẽ một vòng tròn. Hai người cùng quay. Quay của ai <b>chết trước</b> thì phải quay lại cho người kia ném vào.' + C('thilau', 'Xem') + '</p>',
      '<p>Ném trúng và quay mình còn sống: được điểm, được ném tiếp. Trật, hoặc quay mình chết: đổi lượt.</p>',
      '<p>Thi ở bản thì chia đội, lùi dần: 4 mét, 8 mét, 12 mét. Mỗi nơi một luật, nên <b>hỏi trước khi chơi</b>. Gần thì chọn ném thẳng từ trên bổ xuống. Xa thì ném là là, cho con quay chạm đất ngay trước mục tiêu.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một con quay gỗ, dây dù 1,5 mét.</li><li>Sân đất nện hoặc xi măng.</li><li><b>Không ai đứng phía trước.</b></li></ul>',
      '<p>Mười lần đầu chỉ cần nó đứng. Rồi đếm giây. Rồi đặt một chiếc lá làm đích, cách hai mét.</p>',
      '<p>Vài buổi là quay được. Ném trúng ở bốn mét thì cần vài tuần. Tám mét là chuyện của những người lớn lên cùng con quay. Nếu trẻ dưới sáu tuổi muốn chơi, đưa con quay vặn tay; quay gỗ ném đi nặng và cứng như hòn đá.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Tít</b>: quay nhanh, đứng thẳng.</li><li><b>Sống, chết</b>: còn quay, hết quay.</li><li><b>Tù lu</b>: đánh quay, tiếng Mông.</li></ul>',
      '<ul><li><b>Bổ</b>: ném con quay từ trên xuống trúng con khác.</li><li><b>Ngủ</b>: quay tít, đứng im.' + C('ngu', 'Xem') + '</li><li><b>Vành</b>: phần rộng nhất của con quay.</li></ul>',
      '<ul><li><b>Tiến động</b>: trục đi vòng khi bị kéo đổ.' + C('laodao', 'Xem') + '</li><li><b>Mô-men động lượng</b>: độ “bướng” của vật đang quay.</li><li><b>Gasing</b>: con quay Malaysia, có loại nặng vài ký.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Con quay của tôi đi rất xa. Nó không quay, nhưng đi rất xa.', order: ['lagi', 'conquay', 'quan', 'batdau', 'tit', 'choi', 'thuatngu'],
      notes: { quan: 'Quấn chặt. Lỏng là dây tuột, quay rơi như củ khoai.', batdau: 'Lần thứ mười bảy nó đứng. Tôi hét lên một mình.' } },
    { id: 'ong-ba', name: 'Ông bà với cháu', icon: '👴', intro: 'Năm mươi năm rồi tay tôi vẫn nhớ. Cái lưng thì không.', order: ['conquay', 'quan', 'choi', 'batdau', 'lagi', 'tit', 'thuatngu'],
      notes: { conquay: 'Hồi trước gọt bằng dao, thử trong chậu nước. Cháu thích cái chậu nước nhất.', choi: 'Tôi để cháu thắng ván đầu. Ván sau tôi không để nữa.' } },
    { id: 'nguoi-mong', name: 'Chàng trai vùng cao', icon: '⛰️', intro: 'Mùa xuân có ba thứ: rượu ngô, khèn, và con quay của tôi.', order: ['choi', 'conquay', 'quan', 'tit', 'lagi', 'batdau', 'thuatngu'],
      notes: { choi: 'Mười hai mét. Người đứng xem im hết. Tôi nghe tiếng dây.', conquay: 'Gỗ phải khô cả năm. Vội thì nứt.' } },
    { id: 'giao-vien', name: 'Cô giáo vật lý', icon: '🧪', intro: 'Tôi mang con quay vào lớp. Hôm ấy không ai ngủ, trừ con quay.', order: ['tit', 'conquay', 'quan', 'choi', 'batdau', 'lagi', 'thuatngu'],
      notes: { tit: 'Cho các em cầm trục bánh xe đạp đang quay rồi thử nghiêng. Mắt mở to hết.', conquay: 'Bài tập: gắn đất sét ngoài vành, rồi trong lõi. So số giây.' } },
    { id: 'tre-em', name: 'Trẻ mười tuổi', icon: '🧒', intro: 'Con của Tí quay bốn mươi giây. Của em bốn mươi mốt.', order: ['batdau', 'quan', 'choi', 'conquay', 'tit', 'lagi', 'thuatngu'],
      notes: { batdau: 'Bạn nào đứng trước mặt là em không ném. Luật của em.', choi: 'Mẻ một miếng cũng không sao. Vết mẻ là huy chương.' } }
  ],
  close: { title: 'Lời kết: trở lại mười hai mét', verb: 'chơi', t: [
    '<p>Dây quấn xong. Người bước tới một bước. Mọi thứ im.' + C('m12', '▸ Ném') + '</p>',
    '<p>Ông Kháng A Sáy ở Nậm Nghẹp, Sơn La, tự tay làm tù lu. Hỏi ông điều gì quan trọng nhất, ông bảo: <b>cân bằng</b>. Con quay cũng cần, người cũng cần.</p>',
    '<p>Đồ chơi bây giờ hết pin thì dừng. Con quay thì dừng khi hết sức của chính bạn. Muốn nó chạy nữa, bạn chỉ có một cách: <b>nhặt lên, quấn lại</b>.' + C('quanday', '▸ Quấn dây') + '</p>'
  ], challenge: [
    '<p>Bấm 4, 8, 12 mét, xem được phép lệch bao nhiêu độ. Rồi giơ ngón út ra trước mặt: ngón út duỗi tay che chừng một độ.</p>',
    '<p>Quay một đồng xu trên bàn. Nhìn kỹ lúc nó sắp nằm.</p>',
    '<p>Tết này, tìm một con quay. Quấn dây cho một đứa trẻ, rồi để nó giật.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không ai đứng phía trước và hai bên người ném. Con quay gỗ bay như hòn đá.</li><li>Đứng xem cách ít nhất vài mét, trẻ nhỏ đứng sau người lớn.</li><li>Kiểm tra chân quay: đinh lỏng có thể văng.</li><li>Không chơi trên đường có xe.</li></ul>',
  next: [
    ['Yoyo', 'Con quay có sợi dây không rời tay.'],
    ['Bi sắt', 'Cũng ném trúng đích, êm hơn.'],
    ['Đồng xu trên bàn', 'Ngay bây giờ.']
  ]
};
window.GUIDE.deep = {
  quan: [
    ['Phép tính: con quay quay nhanh cỡ nào', '<div class="calc">bán kính 4 cm → một vòng dây dài 2 × 3,14 × 4 ≈ 25 cm<br>dây 1,5 m → chừng 6 vòng quấn<br>giật dây 8 m/giây → 8 / 0,25 ≈ 32 vòng mỗi giây ≈ 1.900 vòng/phút</div><p>Tốc độ giật là giả định. Dây dài hơn không làm vòng quay cuối nhanh hơn, nhưng cho bạn <b>thêm thời gian</b> để kéo tay nhanh lên.</p>']
  ],
  choi: [
    ['Phép tính: được phép lệch bao nhiêu', '<div class="calc">hai con quay cùng rộng 8 cm → tâm lệch tối đa 8 cm là còn chạm<br>4 m: 0,08 / 4 → 1,1 độ<br>8 m: 0,6 độ<br>12 m: 0,4 độ</div><p>Đó mới là lệch trái phải. Ném dài ngắn thì con quay còn lăn, nên dễ hơn một chút.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất ở <b>vùng cao phía Bắc</b>: Lào Cai, Sơn La, Lai Châu, Tuyên Quang, Điện Biên, dịp Tết và hội Gầu Tào.</p>',
    '<p>Ngoài Việt Nam: <b>Kelantan</b>, Malaysia có hội thi gasing; Nhật Bản có hội thi koma; người Mông ở Mỹ đem tù lu sang tận Minnesota.</p>',
    '<p>Xem thì đứng <b>chéo phía sau</b> người ném. An toàn, và thấy trọn đường bay.</p>'
  ],
  events: [
    ['Hội Gầu Tào', 'đầu xuân, sau Tết Nguyên đán 6/2/2027', 'Lào Cai, Tuyên Quang, Lai Châu…', 'tới tận nơi; hỏi xã trước vài ngày'],
    ['Hội thi ở các xã vùng cao', 'dịp Tết, ngày hội văn hóa', 'nhiều tỉnh phía Bắc', 'báo của tỉnh'],
    ['Hội thao các dân tộc', 'lịch 2027 chưa thấy công bố', 'cấp tỉnh', 'trang của sở văn hóa, thể thao']
  ]
};
})();
