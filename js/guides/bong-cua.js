/* Nội dung bài "Bóng cửa cho người mới" – khung ở js/guide.js, minh họa ở stage-bong-cua.js
   Viết 22/12/2026. Làng Xuân Bách theo VietnamPlus và Thanh Niên (2022); luật theo Liên đoàn Gateball Thế giới, LCSD Hồng Kông, Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-cua-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: sáu giờ sáng ở làng Xuân Bách', t: [
    '<p>Sóc Sơn, Hà Nội. Sáu giờ sáng, sân nhà văn hóa đã có tiếng gõ <b>cốc, cốc</b>. Các cụ đang chơi <b>bóng cửa</b>, tên quốc tế là gateball.</p><p>Cụ lớn tuổi nhất ở câu lạc bộ từng được báo ghi là 88.' + C('motvong', 'Một vòng sân') + '</p>',
    '<p>Môn này về làng cuối những năm 1990. Mỗi làng cử một người đi học một tháng rồi về dạy lại. Lúc đầu ít ai chơi, vì lạ quá. Gậy thì các cụ tự đẽo.</p>',
    '<p>Bà Nguyễn Thị Xuân, đội trưởng, nói với phóng viên: <i>“Tôi quyết tâm là phải chơi môn bóng cửa này tới năm 100 tuổi.”</i> Nhìn từ ngoài, đây là trò gõ bóng qua cái cổng nhỏ. Đứng vào sân mới biết: nó là <b>cờ</b>, chơi bằng mười quả bóng, và có đồng hồ.' + C('dayra', 'Nước cờ') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hiền mà không hiền', t: [
    '<p>Không ai chạy. Không ai chạm ai. Vậy mà có tiếng cười to nhất công viên.</p>',
    '<p>Vì có cú <b>gõ ghép</b>: bạn đặt bóng mình sát bóng người ta, giẫm lên bóng mình, gõ một cái. Bóng mình đứng im. Bóng kia bay ra khỏi sân.' + C('dayra', 'Xem') + '</p>',
    '<p>Cũng cú ấy, đổi hướng, lại là món quà: đẩy bóng đồng đội tới đúng trước cổng.' + C('giup', 'Xem') + ' <b>Cùng một động tác, tặng hay hại là ở hướng gậy.</b></p>'
  ] },
  blocks: {
    luat: { title: 'Luật: ba cổng, một cọc', t: [
      '<ul><li>Hai đội, mỗi đội 5 người. Đội đỏ cầm bóng <b>lẻ</b>, đội trắng bóng <b>chẵn</b>.</li><li>Đánh theo số: 1, 2, 3… tới 10, rồi quay lại 1.</li><li>Bóng phải qua cổng 1, 2, 3 <b>đúng thứ tự</b>, rồi chạm cọc giữa sân.' + C('motvong', 'Xem') + '</li></ul>',
      '<p>Mỗi cổng <b>1 điểm</b>, cọc <b>2 điểm</b>. Một quả tối đa 5 điểm, cả đội tối đa 25. Trận dài 30 phút.</p>',
      '<p>Mỗi lượt được đánh một cú, trong <b>10 giây</b>. Qua cổng thì được đánh thêm. Chạm bóng khác thì được gõ ghép rồi đánh thêm. Người giỏi nối các quyền ấy lại, đi một lượt mà thăm nửa sân.' + C('ghep', 'Gõ ghép') + '</p>'
    ] },
    cong1: { title: 'Cổng 1: cửa ải đầu', t: [
      '<p>Từ ô xuất phát, bóng phải lọt cổng 1 thì mới được <b>vào sân</b>. Trượt thì nhặt lên, đợi vòng sau.' + C('cong1', 'Thử') + '</p>',
      '<p>Cổng rộng 22 phân, bóng chừng 7 phân rưỡi, cách 4 mét. Đứng thẳng hàng, hai chân song song, gậy đưa như <b>quả lắc</b> giữa hai chân.</p>',
      '<p>Đội có một người chưa vào được sân là thiếu một quân cờ, và đối thủ biết. Nhưng cũng có đội cố ý để bóng cuối ở ngoài thật lâu: một quả chưa vào thì chưa ai đẩy ra được.</p>'
    ] },
    ghep: { title: 'Chạm và gõ ghép', t: [
      '<p>Bóng bạn chạm bóng khác: <b>chạm</b>. Bạn cầm quả kia đặt sát bóng mình, giẫm chân lên bóng mình, rồi gõ.' + C('ghep', 'Xem') + '</p>',
      '<ul><li>Bóng đối thủ: đẩy <b>ra ngoài sân</b>.' + C('dayra', 'Xem') + '</li><li>Bóng đồng đội: đẩy <b>tới trước cổng</b>.' + C('giup', 'Xem') + '</li></ul>',
      '<p>Bóng bị đẩy ra ngoài thì lượt sau chỉ được đánh vào sân từ chỗ ra, không được qua cổng hay chạm ai. Tức là mất trọn một lượt. Mỗi lượt của mười bóng dài chừng hai, ba phút. Trong trận ba mươi phút, một lượt là món tiền lớn.</p>'
    ] },
    chienthuat: { title: 'Cờ có mười quân', t: [
      '<p>Luôn nhìn <b>số tiếp theo</b>. Bóng 4 của địch sắp đánh? Đừng để bóng 3 của mình nằm gần nó.</p>',
      '<p>Đội trưởng đứng trong sân, chỉ gậy, nói từng bước. Người đánh lo cú gõ. Hai việc, hai người.</p>',
      '<p>Bóng nguy hiểm nhất không phải bóng nhiều điểm nhất, mà là bóng <b>sắp tới lượt</b>. Đẩy nó ra trước. Một nước đẹp là đẩy bóng bạn tới cạnh bóng địch, đúng lúc bóng bạn sẽ đánh trước bóng địch.</p>'
    ] },
    cuoigio: { title: 'Năm phút cuối', t: [
      '<p>Đỏ đánh trước, nên trắng được đánh <b>sau cùng</b>. Hết giờ, trắng còn một quả nữa.' + C('cuoi', 'Xem') + '</p>',
      '<p>Vì vậy đỏ phải dẫn từ sớm và dọn sân. Trắng chỉ cần giữ một quả sống gần cọc.</p>',
      '<p>Từ phút 25, trọng tài báo giờ, và nhịp chơi đổi hẳn. Đội dẫn dùng đủ mười giây. Đội thua chạy bước nhỏ. Các cụ tám mươi tuổi, và tôi thề là họ chạy.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Sân phẳng 20 × 15 mét: đất nện, cỏ thấp, nhựa đều được.</li><li>Ba cổng bằng sắt phi 10 uốn, một cọc, mười quả bóng, vài cây gậy.</li><li>Bộ bóng dùng nhiều năm. Chia mười người thì rất nhẹ.</li></ul>',
      '<p>Chưa đủ mười người thì mỗi người đánh hai quả. Bốn người là vui.</p>',
      '<p>Rủ con cháu. Đây là một trong số ít môn mà ông bà bảy mươi, cháu mười tuổi đấu ngang nhau thật, không ai phải nhường. Ở Indonesia có đội toàn người trẻ, và đầu năm 2026 họ thắng cả hai nội dung ở một giải mở tại Bangkok.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cổng</b> (gate): khung sắt chữ U.</li><li><b>Cọc đích</b>: giữa sân, 2 điểm.' + C('motvong', 'Xem') + '</li><li><b>Chạm</b> (touch).</li></ul>',
      '<ul><li><b>Gõ ghép</b> (spark): giẫm bóng mình, gõ cho bóng kia đi.' + C('ghep', 'Xem') + '</li><li><b>Bóng ngoài</b> (outball): bóng đã ra khỏi sân.</li></ul>',
      '<ul><li><b>Agari</b>: bóng đã chạm cọc, xong phần mình.</li><li><b>WGU</b>: Liên đoàn Gateball Thế giới, lập năm 1985.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'ong-ba', name: 'Ông bà', icon: '👵', intro: 'Tôi ra sân để khỏi ở nhà nghe đầu gối kêu. Giờ tôi ra để thắng ông hàng xóm.', order: ['batdau', 'luat', 'cong1', 'ghep', 'chienthuat', 'cuoigio', 'thuatngu'],
      notes: { batdau: 'Ngày nắng gắt thì nghỉ. Trận đấu còn đó.', chienthuat: 'Nhớ mười con số, ai qua cổng nào. Đầu tôi tập nhiều hơn chân.' } },
    { id: 'chau', name: 'Cháu mười tuổi', icon: '🧒', intro: 'Ông nói đây là trò người già. Ông thua cháu 14-9.', order: ['luat', 'cong1', 'ghep', 'batdau', 'chienthuat', 'cuoigio', 'thuatngu'],
      notes: { ghep: 'Cháu thích nhất là đẩy bóng ông ra ngoài. Ông cười mà không cười.', cong1: 'Đừng nhìn cổng. Nhìn bóng.' } },
    { id: 'co-thu', name: 'Người chơi cờ', icon: '♟️', intro: 'Mười quân, đi lần lượt, biết trước ai đi sau ai. Ai bảo đây không phải cờ?', order: ['chienthuat', 'ghep', 'luat', 'cuoigio', 'cong1', 'batdau', 'thuatngu'],
      notes: { chienthuat: 'Tính ba quả tới. Quả thứ tư thì để trời.', cuoigio: 'Tàn cuộc có đồng hồ. Rất đau tim.' } },
    { id: 'can-bo', name: 'Người lo phong trào', icon: '📋', intro: 'Tôi cần một môn cho năm mươi cụ, một cái sân và rất ít tiền.', order: ['batdau', 'luat', 'cuoigio', 'chienthuat', 'cong1', 'ghep', 'thuatngu'],
      notes: { batdau: 'Dạy một người cho kỹ, rồi người ấy dạy cả làng. Xuân Bách đã làm vậy.', cuoigio: 'Cần một cái loa và một người đọc giờ.' } },
    { id: 'con-xa', name: 'Người con ở xa', icon: '📱', intro: 'Gọi về lúc sáu rưỡi sáng, mẹ không nghe máy. Mẹ đang giẫm lên quả bóng số bảy.', order: ['ghep', 'chienthuat', 'batdau', 'luat', 'cong1', 'cuoigio', 'thuatngu'],
      notes: { batdau: 'Quà Tết: một cây gậy tốt, vừa tay mẹ.', chienthuat: 'Hỏi mẹ hôm nay đẩy ai ra. Cuộc gọi dài thêm nửa tiếng.' } }
  ],
  close: { title: 'Lời kết: trở lại sáu giờ sáng', verb: 'gõ', t: [
    '<p>Cốc. Quả bóng số 7 lăn qua cổng. Có người vỗ tay, có người giả vờ giận.' + C('motvong', '▸ Một vòng') + '</p>',
    '<p>Các cụ không nói là đang tập thể dục. Các cụ nói: mai ra sớm nhé.</p>',
    '<p>Tôi nghĩ đó là bài thuốc thật. Không phải cú gõ. Là câu <b>“mai ra sớm nhé”</b>, và có người đợi nếu mình không ra.' + C('giup', '▸ Đẩy cho bạn') + '</p>'
  ], challenge: [
    '<p>Bấm “Đẩy ra ngoài” rồi “Đẩy cho bạn”. Hai cú gõ khác nhau ở chỗ nào?</p>',
    '<p>Đặt hai quyển sách cách nhau một gang làm cổng. Từ bốn mét, lăn một quả bóng qua. Mười lần được mấy?</p>',
    '<p>Hỏi một người lớn tuổi trong nhà: sáng mai có ai đợi mình ở đâu không? Nếu không, bạn đợi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Cổng sắt thấp, rất dễ vấp. Sơn trắng hoặc buộc nơ đỏ, và đi vòng qua.</li><li>Khi gõ ghép, chân giẫm bóng phải đi giày. Gõ trúng ngón chân đau lắm.</li><li>Trời nóng: nón, nước, nghỉ trước chín giờ sáng.</li><li>Đang chóng mặt thì ngồi làm trọng tài. Vẫn là chơi.</li></ul>',
  next: [
    ['Bi sắt', 'Cũng sân đất, cũng đẩy bóng người ta đi.'],
    ['Cờ vây', 'Cùng trò tính trước, ngồi mà chơi.'],
    ['Đợi nhau', 'Môn tập bền nhất là môn có người chờ mình.']
  ]
};
window.GUIDE.deep = {
  cong1: [
    ['Phép tính: cổng 1 dễ hay khó', '<div class="calc">cổng rộng 22 cm, bóng 7,5 cm → tâm bóng được lệch (22 − 7,5) ÷ 2 ≈ 7,2 cm mỗi bên<br>cách 4 m: góc lệch cho phép ≈ 7,2 ÷ 400 ≈ 1 độ</div><p>Một độ là chừng độ rộng ngón tay út khi bạn duỗi thẳng tay ra. Nghe nhỏ, nhưng người tập đều vào chín trên mười lần. Đây là số tính cho sân phẳng tuyệt đối; sân làng có những viên sỏi riêng của nó.</p>']
  ],
  luat: [
    ['Số liệu: một trận bóng cửa', '<table class="mini"><tr><td>Sân</td><td>20 × 15 m</td></tr><tr><td>Cổng</td><td>rộng 22 cm, cao 19 cm</td></tr><tr><td>Bóng</td><td>10 quả, đỏ lẻ, trắng chẵn</td></tr><tr><td>Thời gian</td><td>30 phút, mỗi cú 10 giây</td></tr><tr><td>Điểm</td><td>3 cổng + cọc 2 = tối đa 5 mỗi bóng</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ra đời ở <b>Nhật Bản năm 1947</b>, do Suzuki Kazunobu nghĩ ra từ môn croquet khi cao su còn khan hiếm. Nay mạnh ở Nhật, Hàn, Trung Quốc, Đài Loan, Brazil, Indonesia.</p>',
    '<p>Ở Việt Nam môn này sống trong các câu lạc bộ người cao tuổi, rải rác vài tỉnh. Xuân Bách ở Sóc Sơn là nơi hay được báo nhắc.</p>',
    '<p>Muốn xem thì đừng tìm trên tivi. Tìm nhà văn hóa. Ngồi xuống ghế đá, năm phút sau sẽ có người đưa bạn cây gậy.</p>'
  ],
  events: [
    ['Giải vô địch thế giới WGU lần thứ 13', 'dời sang 2026; chúng tôi chưa thấy kết quả công bố', 'xem trang WGU', 'gateball.or.jp/wgu'],
    ['Thailand Open Masters Games', 'kỳ 2026 là 7 – 11/1; kỳ sau chưa thấy công bố', 'Bangkok', 'có nội dung 5 người và 3 người'],
    ['Câu lạc bộ người cao tuổi', 'sáng sớm hoặc chiều mát', 'nhà văn hóa xã, phường', 'hỏi hội người cao tuổi']
  ]
};
})();
