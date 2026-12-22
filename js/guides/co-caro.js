/* Nội dung bài "Cờ caro cho người mới" – khung ở js/guide.js, minh họa ở stage-co-caro.js
   Viết 22/12/2026. Luật các kiểu, chứng minh của Allis, vô địch thế giới theo Wikipedia (Gomoku). Luật chặn hai đầu là cách chơi phổ biến ở Việt Nam. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'co-caro-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: trang cuối quyển vở', t: [
    '<p>Trang cuối quyển vở ô ly, hai màu mực, tiết Địa. Bạn đánh <b>O</b>. Bên kia đánh <b>X</b>, và cười.</p><p>Bạn nhìn kỹ. Nó có hai hàng ba. Bạn chặn được một.' + C('doiba', 'Xem') + '</p>',
    '<p>Trò này nhỏ tới mức không ai gọi là môn. Nhưng năm 1994, nhà khoa học máy tính Victor Allis phải dùng máy tính mới chứng minh được một điều mà học sinh nào cũng ngờ: <b>ai đi trước, đi đúng, thì thắng</b>.</p>',
    '<p>Bàn 15 × 15, 225 ô. Vì người đi trước lợi quá, các giải lớn phải nghĩ ra luật khai cuộc riêng để chia lại phần may.' + C('swaphai', 'Xem') + ' Giải vô địch thế giới có thật, và nhà vô địch hai kỳ 2023, 2025 là Pavel Laube, người Séc. Anh không bị thu vở.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một nước, hai lời hứa', t: [
    '<p>Nước hay nhất trong cờ caro không ăn quân, không ồn ào. Nó chỉ tạo ra <b>hai mối đe dọa cùng lúc</b>.' + C('bonba', 'Xem') + '</p>',
    '<p>Đối thủ chỉ có một nước. Họ nhìn, rồi đặt bút xuống. Không ai bắt họ thua. Họ chỉ hết tay.</p>',
    '<p>Người giỏi thấy điều ấy từ mười nước trước. Họ dắt bạn đi: chặn đây, chặn đây, chặn đây. Tới lúc ngẩng lên, mọi nước chặn của bạn đều đang giúp họ. Có những cuộc cãi nhau cũng như vậy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật', t: [
      '<ul><li>Hai người, một người X, một người O, lần lượt.</li><li><b>Năm quân liền nhau</b>: ngang, dọc, chéo, là thắng.</li></ul>',
      '<p>Cách chơi quen ở Việt Nam: năm quân mà bị <b>chặn cả hai đầu</b> thì chưa thắng.' + C('handau', 'Xem') + '</p>',
      '<p>Kiểu tự do thì cứ năm là thắng. Kiểu Renju của Nhật cấm người đi trước làm đôi ba, đôi bốn và hàng sáu, để bớt lợi thế. Trước ván hãy thống nhất: có tính chặn hai đầu không. Hầu hết những lần cãi nhau vì caro là vì câu này.</p>'
    ] },
    bathoang: { title: 'Ba thoáng: chuông báo cháy', t: [
      '<p>Ba quân liền, <b>hai đầu trống</b>. Không chặn ngay thì nước sau nó thành bốn thoáng, và hết cách.' + C('batho', 'Xem') + '</p>',
      '<p>Vậy luật số một: thấy ba thoáng thì <b>chặn</b>, trừ khi chính bạn thắng được trước.</p>',
      '<p>Chú ý ba thoáng <b>nhảy cóc</b>: hai quân, một ô trống, một quân. Mắt người thích đường liền nên hay sót kiểu này. Trước mỗi nước, quét bốn hướng quanh quân vừa đặt của đối thủ. Mất ba giây, đỡ được nửa số ván thua.</p>'
    ] },
    doi: { title: 'Nước đôi', t: [
      '<p><b>Đôi ba</b>: một quân tạo hai hàng ba thoáng.' + C('doiba', 'Xem') + '</p>',
      '<p><b>Bốn ba</b>: một hàng bốn và một hàng ba. Mạnh hơn, vì hàng bốn bắt buộc phải chặn ngay.' + C('bonba', 'Xem') + '</p>',
      '<p>Muốn có nước đôi thì đặt quân ở <b>chỗ giao</b> của hai đường. Vì thế quân đi chéo quý hơn quân đi thẳng: nó mở ra nhiều đường giao. Người mới xếp hàng ngang. Người khá xếp hình thoi.</p>'
    ] },
    cong: { title: 'Công hay thủ', t: [
      '<p>Nước chặn hay nhất là nước <b>vừa chặn vừa xây</b> hàng của mình.</p>',
      '<p>Thứ tự nghĩ mỗi lượt: mình có thắng ngay không? Nó có thắng ngay không? Mình có nước đôi không? Nó có không? Rồi mới tới chuyện đẹp.</p>',
      '<p>Đừng đánh hết các nước bốn sớm. Mỗi nước bốn bắt đối thủ chặn, tức là <b>cho họ một quân</b>. Giữ lại tới khi nó nối được vào nước đôi. Người chơi hay có những chuỗi ép dài hai mươi, bốn mươi nước. Bạn thì ba nước trước đã.</p>'
    ] },
    khai: { title: 'Mấy nước đầu', t: [
      '<p>Đi giữa bàn. Đi trước thì cứ công. Đi sau thì đặt <b>sát</b> quân đầu, tốt nhất là chéo.</p>',
      '<p>Đi sau mà đánh xa ra góc là tặng đối thủ một nước. Mà họ đã hơn sẵn một nước.</p>',
      '<p>Ở giải lớn dùng luật <b>Swap2</b>: người thứ nhất đặt ba quân, người thứ hai chọn bên, hoặc đặt thêm hai quân rồi trả quyền chọn lại.' + C('swaphai', 'Xem') + ' Nhờ vậy người đi trước chỉ còn thắng chừng 52%, thay vì 67% như hồi thập niên 1980. Giống chia bánh: một người cắt, người kia chọn.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Một tờ giấy ô, hai cây bút.</li><li>Hoặc chơi với máy ngay trên trang này.' + C('mayde', 'Chơi') + '</li></ul>',
      '<p>Mười ván đầu: chỉ tập <b>thấy ba thoáng</b>. Mười ván sau: tập tạo nước đôi. Thắng máy dễ ba ván liền thì lên máy khó.' + C('maykho', 'Chơi') + '</p>',
      '<p>Thua thì đếm lùi: tìm nước mà từ đó bạn chỉ còn biết chặn. Ván cờ thua ở nước ấy, không phải ở nước cuối. Chơi với trẻ con thì đổi lượt đi trước sau mỗi ván, và đừng nhường lộ quá, chúng nó biết.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Thoáng</b>: hai đầu còn trống.</li><li><b>Chặn</b>: đặt quân ở đầu hàng của đối thủ.</li><li><b>Nước đôi</b>: tạo hai mối đe dọa.</li></ul>',
      '<ul><li><b>Bốn thoáng</b>: bốn quân, hai đầu trống, thắng chắc.' + C('batho', 'Xem') + '</li><li><b>Đôi ba, bốn ba</b>: hai kiểu nước đôi.</li><li><b>Tiên</b>: người đi trước.</li></ul>',
      '<ul><li><b>Gomoku</b>: tên quốc tế, từ tiếng Nhật, nghĩa là năm quân.</li><li><b>Renju</b>: gomoku có thêm nước cấm.</li><li><b>Swap2</b>: luật chia lại lợi thế khai cuộc.' + C('swaphai', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'hoc-sinh', name: 'Học sinh', icon: '✏️', intro: 'Tôi giỏi caro nhất lớp. Vở Địa của tôi cũng dày nhất lớp.', order: ['luat', 'bathoang', 'doi', 'cong', 'batdau', 'khai', 'thuatngu'],
      notes: { bathoang: 'Thua vì không thấy ba thoáng thì gọi là ngủ.', batdau: 'Ra chơi mới được chơi. Tôi nói câu này sau khi bị thu vở.' } },
    { id: 'phu-huynh', name: 'Bố mẹ', icon: '👩‍👦', intro: 'Quán phở, chờ mười phút, một tờ giấy lót. Không ai cầm điện thoại.', order: ['batdau', 'luat', 'bathoang', 'cong', 'doi', 'khai', 'thuatngu'],
      notes: { batdau: 'Trẻ sáu tuổi chơi được. Bảy tuổi là nó bắt đầu thắng.', cong: 'Hỏi con “nó định làm gì?”. Câu ấy dùng được cả ngoài bàn cờ.' } },
    { id: 'lap-trinh', name: 'Người viết phần mềm', icon: '💻', intro: 'Bài tập năm hai của tôi. Con máy tôi viết thắng tôi ngay ván đầu. Vừa tự hào vừa buồn.', order: ['khai', 'cong', 'doi', 'bathoang', 'luat', 'batdau', 'thuatngu'],
      notes: { khai: 'Trò đã giải xong từ 1994. Vậy mà tôi vẫn thua.', cong: 'Chấm điểm từng hàng bốn, hàng ba, cộng lại. Đủ thắng người thường.' } },
    { id: 'ong-ba', name: 'Ông với cháu', icon: '👴', intro: 'Hồi xưa chơi bằng que vạch xuống đất. Mưa là hòa.', order: ['luat', 'batdau', 'bathoang', 'cong', 'doi', 'khai', 'thuatngu'],
      notes: { luat: 'Nhà tôi tính chặn hai đầu. Từ thời bố tôi.', bathoang: 'Cháu nhắc ông chặn. Ông giả vờ không thấy.' } },
    { id: 'ky-thu', name: 'Kỳ thủ', icon: '🏆', intro: 'Người ta cười khi nghe tôi thi caro. Rồi ngồi xuống, và thôi cười.', order: ['doi', 'khai', 'cong', 'bathoang', 'luat', 'batdau', 'thuatngu'],
      notes: { doi: 'Nước bốn là đạn. Bắn hết sớm thì còn gì.', khai: 'Swap2: đặt ba quân sao cho chính mình không biết nên chọn bên nào.' } }
  ],
  close: { title: 'Lời kết: trở lại trang cuối', verb: 'chơi', t: [
    '<p>Hai hàng ba, bạn chặn được một. Bây giờ bạn biết nó bắt đầu từ đâu.' + C('doiba', '▸ Xem lại') + '</p>',
    '<p>Người ta đã chứng minh xong trò này. Ai đi trước thì thắng, nếu đi đúng cả. Nhưng chẳng ai đi đúng cả, nên hai đứa trẻ vẫn chơi được suốt một mùa hè.</p>',
    '<p>Phần lớn những thứ hay đều như vậy: đã có lời giải ở đâu đó, và mình vẫn muốn tự làm.' + C('mayde', '▸ Một ván') + '</p>'
  ], challenge: [
    '<p>Chơi với máy dễ, thắng một ván. Rồi thua máy khó một ván cho cân.</p>',
    '<p>Bấm “Ba thoáng”, che phần chữ, chỉ ra hai ô phải chặn.</p>',
    '<p>Tối nay, một tờ giấy, hai cây bút, một người trong nhà.</p>'
  ] },
  warn: '<p><b>Lưu ý</b></p><ul><li>Môn này không gây chấn thương, trừ khi chơi trong giờ học.</li><li>Chơi vui, không cá cược.</li><li>Ngồi lâu thì đứng dậy, nhìn xa.</li></ul>',
  next: [
    ['Cờ vây', 'Cùng bàn cờ, sâu hơn nghìn lần.'],
    ['Cờ tướng', 'Có tướng để mà mất.'],
    ['Cờ vua', 'Nước đôi ở đó gọi là chĩa đôi.']
  ]
};
window.GUIDE.deep = {
  khai: [
    ['Bảng: người đi trước lợi bao nhiêu', '<table class="mini"><tr><td>Không luật khai cuộc</td><td>đi đúng thì luôn thắng</td><td>chứng minh 1994</td></tr><tr><td>Giải thế giới 1989, 1991</td><td>thắng 67%</td><td>luật Pro</td></tr><tr><td>Luật Swap2, từ 2009</td><td>chừng 52%</td><td>gần cân bằng</td></tr></table>']
  ],
  bathoang: [
    ['Phép đếm: vì sao bốn thoáng là hết', '<div class="calc">bốn thoáng: thắng được ở 2 ô<br>đối thủ có 1 nước → chặn được 1 ô<br>còn 1 ô → thắng</div><p>Mọi nước đôi đều là phép tính này. Cả môn cờ caro là đi tìm một nước mà đối thủ cần hai nước để trả lời.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Việt Nam, mọi trường học. Trung Quốc, Nhật Bản, Hàn Quốc, và rất mạnh ở <b>Séc, Ba Lan, Estonia, Nga</b>.</p>',
    '<p>Giải vô địch thế giới hai năm một lần: 2023 ở Budapest, 2025 ở Brno, Pavel Laube thắng cả hai.</p>',
    '<p>Xem ván hay thì che nước tiếp theo, tự đoán. Sai nhiều, nhưng sai như thế thì khá lên.</p>'
  ],
  events: [
    ['Vô địch thế giới gomoku', 'hai năm một lần, kỳ tới 2027; ngày chưa thấy công bố', 'luân phiên', 'trang của Liên đoàn Renju Quốc tế'],
    ['Giải trực tuyến', 'quanh năm', 'trên mạng', 'các trang chơi gomoku'],
    ['Hội thao trường, cơ quan', 'tùy nơi', 'khắp nước', 'rủ người ngồi cạnh']
  ]
};
})();
