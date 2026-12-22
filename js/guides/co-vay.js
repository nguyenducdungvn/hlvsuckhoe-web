/* Nội dung bài "Cờ vây cho người mới: nước thứ 78" – khung ở js/guide.js, minh họa ở stage-co-vay.js
   Viết 22/12/2026. Diễn biến Seoul 2016 theo Wikipedia, British Go Association; số người chơi theo khảo sát của Liên đoàn cờ vây quốc tế 2016. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'co-vay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nước thứ 78', t: [
    '<p>Seoul, 13/3/2016. Lee Sedol đã thua máy ba ván liền. Loạt đấu năm ván coi như xong. Ván thứ tư, tới nước 78, anh đặt một quân trắng chen vào giữa bàn.' + C('sedol', 'Xem nước 78') + '</p><p>Cái máy tên AlphaGo vẫn tự tin. Rồi nó bắt đầu đi những nước kỳ quặc.</p>',
    '<p>Máy đã xét tới nước ấy và gạt đi, vì theo nó gần như không người nào đi như vậy. Ở nước 79 nó chấm mình 70% cơ hội thắng. Tới nước 87, con số ấy sụp xuống. Nước 180, máy xin thua.' + C('sedol', 'Xem đường tụt dốc') + '</p>',
    '<p>Lee nói sẽ không đổi ván thắng này lấy bất cứ thứ gì trên đời. Ba năm sau anh giải nghệ, bảo rằng có một thực thể không thể bị đánh bại. Nhưng muốn hiểu vì sao cả một đất nước nín thở vì một quân cờ, bạn chỉ cần học một luật: <b>hết chỗ thở thì chết</b>.' + C('khi', 'Bắt đầu từ đây') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: vẽ đất trên tờ giấy trắng', t: [
    '<p>Cờ vua, cờ tướng mở đầu với bàn đầy quân. Cờ vây mở đầu với <b>bàn trống</b>. Mỗi quân đặt xuống là một câu nói: chỗ này của tôi. Người kia trả lời: để xem.' + C('vanday', 'Thử một ván') + '</p>',
    '<p>Quân nào cũng như quân nào. Không có vua, không có xe. Giá trị của nó nằm ở chỗ nó đứng cạnh ai. Đánh xong nhìn lại, bàn cờ giống một tấm bản đồ hai người vừa vẽ vừa cãi nhau.' + C('dat', 'Xem một tấm bản đồ') + '</p>',
    '<p>Người Trung Hoa gọi đánh cờ vây là <i>thủ đàm</i>, nói chuyện bằng tay. Có những đòn hy sinh cả đám quân ở góc này để đổi lấy nửa bàn bên kia. Nhìn người giỏi buông tay đúng lúc cũng đáng học như nhìn họ thắng.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật chỉ có mấy dòng', t: [
      '<ol><li>Hai người lần lượt đặt một quân lên <b>giao điểm</b>. Đen đi trước.</li><li>Quân đặt rồi thì không di chuyển.</li><li>Bịt hết ô trống sát bên một đám quân thì nhấc cả đám ra.' + C('bat', 'Xem bắt quân') + '</li><li>Cuối ván, ai vây được nhiều hơn thì thắng.' + C('dat', 'Xem đếm') + '</li></ol>',
      '<p>Hai điều cấm:</p><ul><li><b>Tự sát</b>: không được đặt vào chỗ hết khí, trừ khi nước ấy bắt được quân.' + C('mat2', 'Ngoại lệ') + '</li><li><b>Cướp</b>: không được ăn lại ngay lập tức làm bàn cờ quay về y như trước.' + C('cuop', 'Xem cướp') + '</li></ul><p>Bàn chuẩn 19 × 19. Người mới nên chơi <b>9 × 9</b>, mười lăm phút một ván.</p>',
      '<p>Có hai cách đếm. Luật Trung Quốc đếm đất cộng quân trên bàn. Luật Nhật đếm đất cộng số quân bắt được. Hai cách thường cho cùng một kết quả. Vì Đen đi trước có lợi nên Trắng được bù điểm, gọi là <b>komi</b>: Trung Quốc 7,5, Nhật và Hàn Quốc 6,5. Nửa điểm lẻ để không bao giờ hòa.</p>'
    ] },
    khi: { title: 'Khí: ô trống để thở', t: [
      '<p>Ô trống sát bên gọi là <b>khí</b>. Giữa bàn có 4, ở biên có 3, trong góc có 2.' + C('khi', 'Đếm khí') + '</p><p>Đứng cạnh nhau thì thở chung. Muốn cứu một quân, thường là <b>nối</b> nó với bạn.</p>',
      '<p>Còn một khí là nguy. Trước mỗi nước, tự hỏi hai câu: đám nào của mình sắp hết khí, đám nào của họ sắp hết khí.' + C('bat', 'Còn một khí') + '</p><p>Trò <b>bắt quân trước</b> luyện đúng hai câu này.' + C('batmot', 'Chơi với máy') + '</p>',
      '<p>Chạy không phải lúc nào cũng thoát. Trong <b>bậc thang</b>, mỗi bước chạy được thêm một khí rồi mất ngay. Chạy tới biên thì mất cả đám.' + C('thang', 'Xem bậc thang') + ' Người mới hay gọi đó là bài học đắt nhất, vì thường học tới lần thứ ba mới tin.</p>'
    ] },
    mat: { title: 'Hai mắt thì sống', t: [
      '<p>Một đám quân bị vây kín vẫn sống mãi nếu bên trong có <b>hai ô trống tách rời</b>. Đối thủ không thể bịt cả hai cùng lúc.' + C('mat1', 'Hai mắt') + '</p><p>Chỉ có một ô thì chết.' + C('mat2', 'Một mắt') + '</p>',
      '<p>Cả ván cờ là chuyện: đám này có làm được hai mắt không? Nếu chắc chắn được thì khỏi lo, đi chỗ khác. Nếu chắc chắn không thì cũng khỏi lo, bỏ nó đi.</p><p>Người mới thường làm ngược: cứu đám đã chết, và đi thêm một nước cho đám đã sống.</p>',
      '<p>Có <b>mắt giả</b>: trông như mắt nhưng các quân quanh nó chưa nối được với nhau, sớm muộn cũng phải tự lấp. Bài tập sống chết (tsumego) luyện đúng chuyện này. Mỗi ngày năm bài dễ, đều tay, thường tiến nhanh hơn chơi năm ván vội.' + C('mat1', 'Nhìn lại hai mắt thật') + '</p>'
    ] },
    chienthuat: { title: 'Góc, biên, rồi mới tới giữa', t: [
      '<p>Vây đất ở <b>góc</b> rẻ nhất, vì hai cạnh bàn làm sẵn hàng rào. Biên tốn hơn. Giữa bàn tốn nhất.</p><p>Vì vậy ván nào cũng mở ở góc.' + C('dat', 'Nhìn hàng rào') + '</p>',
      '<p>Ba câu cửa miệng cho người mới:</p><ul><li>Đừng đi sát quân của đối phương khi mình đang yếu.</li><li>Đi chỗ <b>to</b> trước chỗ nhỏ, dù chỗ nhỏ trông rất ngứa mắt.</li><li>Được đi trước quan trọng hơn ăn thêm hai quân.</li></ul><p>' + C('vanday', 'Áp dụng vào ván 9 × 9') + '</p>',
      '<p>Có một cách nghĩ đáng tiền: <b>trao đổi</b>. Bạn ăn góc này, tôi lấy bức tường nhìn ra giữa. Không ai lỗ ngay, nhưng ba mươi nước sau mới biết ai tính đúng. AlphaGo làm giới chuyên nghiệp sửng sốt vì nó chịu lùi ở chỗ người ta tưởng phải giành, miễn cuối cùng hơn nửa điểm.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<ul><li>Tuần đầu: chơi <b>bắt quân trước</b> trên bàn 9 × 9.' + C('batmot', 'Chơi luôn') + '</li><li>Tuần hai: ván 9 × 9 đầy đủ.' + C('vanday', 'Chơi luôn') + '</li><li>Chưa có bàn thì kẻ ô ra giấy, dùng hai loại cúc áo.</li></ul>',
      '<p>Trình độ tính từ <b>30 kyu</b>, giảm dần tới 1 kyu, rồi lên 1 dan. Chênh nhau mấy bậc thì người yếu được đặt trước bấy nhiêu quân. Nhờ vậy bố chơi với con, thầy chơi với trò vẫn cân.</p><p>Dân chơi hay khuyên: hãy <b>thua một trăm ván đầu thật nhanh</b>. Chơi xong nhớ hỏi người ta mình sai ở đâu.</p>',
      '<p>Lộ trình đo được: hết tháng một, thắng máy ở trang này ba ván 9 × 9 liền. Tháng hai, chuyển lên 13 × 13. Tháng ba, 19 × 19 với người thật, chấp quân. Mỗi ngày năm bài sống chết. Có nhiều máy chủ quốc tế chơi miễn phí; tìm câu lạc bộ thì hỏi trang Cờ vây Cafe hoặc liên đoàn cờ địa phương.</p>'
    ] },
    may: { title: 'Máy đã đổi môn này ra sao', t: [
      '<p>Máy thắng vua cờ vua từ 1997. Cờ vây cầm cự thêm gần hai mươi năm, vì mỗi nước có quá nhiều cách đi.' + C('sedol', 'Ngày con người thắng một ván') + '</p>',
      '<p>AlphaGo học từ ván của con người, rồi tự đấu với mình. Ở ván hai loạt Seoul, nước 37 của nó khiến người bình luận tưởng máy bấm nhầm. Hóa ra đó là nước hay.</p>',
      '<p>Bây giờ kỳ thủ chuyên nghiệp nào cũng tập với máy, và nhiều khai cuộc dạy hàng trăm năm đã bị sửa. Cái máy trong bài này thì yếu hơn thế rất nhiều: nó chỉ chơi bừa vài nghìn ván trong đầu rồi chọn nước thắng nhiều nhất.' + C('vanday', 'Bắt nạt nó đi') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Khí</b>: ô trống sát bên.' + C('khi', 'Xem') + '</li><li><b>Mắt</b>: ô trống nằm trong lòng một đám.</li><li><b>Đất</b>: vùng mình vây được.</li><li><b>Bắt</b>: bịt hết khí, nhấc ra.</li></ul>',
      '<ul><li><b>Atari</b>: còn một khí.' + C('bat', 'Xem') + '</li><li><b>Ko</b>: cướp.' + C('cuop', 'Xem') + '</li><li><b>Komi</b>: điểm bù cho Trắng.</li><li><b>Kyu, dan</b>: bậc trình độ.</li></ul>',
      '<ul><li><b>Sente</b>: giành quyền đi trước. <b>Gote</b>: đi xong phải nhường.</li><li><b>Joseki</b>: các nước mẫu ở góc.</li><li><b>Seki</b>: hai đám cùng sống, ai vào trước người ấy chết.</li><li><b>Moyo</b>: vùng ảnh hưởng, chưa chắc là đất.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới tinh', icon: '🌱', intro: 'Luật dài đúng mười dòng. Tôi đã đọc hợp đồng gửi xe dài hơn thế.', order: ['luat', 'khi', 'mat', 'batdau', 'chienthuat', 'may', 'thuatngu'],
      notes: { luat: 'Đọc xong dòng thứ ba là chơi được rồi. Phần còn lại học trong lúc thua.', mat: 'Đọc lại mục này sau ván đầu tiên, tự nhiên sẽ hiểu.' } },
    { id: 'co-tuong', name: 'Người chơi cờ tướng', icon: '♟️', intro: 'Không có tướng để chiếu. Vậy tôi thắng bằng cách nào?', order: ['chienthuat', 'luat', 'mat', 'khi', 'may', 'batdau', 'thuatngu'],
      notes: { chienthuat: 'Cờ tướng là một trận đánh. Cờ vây là bốn, năm trận cùng lúc, và bạn được phép thua một trận.', luat: 'Quân không di chuyển. Mất ba ván đầu tay tôi vẫn cứ muốn nhấc nó lên.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Tôi tìm trò gì cho con ngồi yên mà không cần sạc pin.', order: ['batdau', 'khi', 'luat', 'mat', 'chienthuat', 'may', 'thuatngu'],
      notes: { batdau: 'Trẻ năm, sáu tuổi chơi được trò bắt quân trước ngay buổi đầu. Đừng vội dạy đếm đất.', chienthuat: 'Trò này dạy bỏ cái nhỏ để giữ cái lớn. Tôi cũng đang học.' } },
    { id: 'lap-trinh', name: 'Người mê máy tính', icon: '🤖', intro: 'Số thế cờ hợp lệ là một con số có 171 chữ số. Tôi ngồi thẳng dậy.', order: ['may', 'khi', 'luat', 'mat', 'chienthuat', 'batdau', 'thuatngu'],
      notes: { may: 'Máy trong bài dùng cách thử ngẫu nhiên theo cây, đúng cái ý tưởng nằm dưới AlphaGo, chỉ thiếu bộ não.', khi: 'Đếm khí là bài tập lan loang kinh điển.' } },
    { id: 'nguoi-lon', name: 'Người lớn tuổi', icon: '🍵', intro: 'Một ấm trà, một bàn cờ, một người bạn biết im lặng.', order: ['mat', 'luat', 'khi', 'chienthuat', 'batdau', 'may', 'thuatngu'],
      notes: { mat: 'Nước nào cũng có thể nghĩ lâu. Không ai đuổi mình chạy cả.', batdau: 'Chơi bàn nhỏ, quân to, đèn sáng. Mắt đỡ mỏi.' } }
  ],
  close: { title: 'Lời kết: trở lại nước 78', verb: 'chơi', t: [
    '<p>Bây giờ bạn biết khí, biết mắt. Xem lại quân trắng ấy chen vào giữa bàn.' + C('sedol', '▸ Seoul, ván bốn') + '</p>',
    '<p>Lee Sedol thua cả loạt 1 – 4. Vậy mà người ta nhớ ván thắng ấy lâu hơn bốn ván thua. Có những trận mà thắng một lần là đủ kể cả đời.' + C('vanday', '▸ Tới lượt bạn') + '</p>',
    '<p>Sau này người ta phân tích và thấy nước 78 không hẳn là hoàn hảo: nếu máy trả lời đúng thì vẫn ổn. Nhưng nó đúng ở chỗ khác. Nó đặt ra câu hỏi mà đối thủ chưa từng nghĩ tới. Đánh cờ với ai cũng vậy, kể cả với máy.' + C('sedol', '▸ Xem lần cuối') + '</p>'
  ], challenge: [
    '<p>Chơi “Bắt quân trước” với máy ba ván. Ghi lại: lần nào bạn quên đếm khí?</p>',
    '<p>Thắng máy một ván 9 × 9. Trước nước đầu tiên, chỉ tay lên màn hình khoanh vùng bạn định vây.</p>',
    '<p>Thắng máy ba ván liền, rồi rủ một người chưa biết chơi và dạy họ trong năm phút. Dạy được là hiểu.</p>'
  ] },
  warn: '<p><b>Giữ sức khi chơi</b></p><ul><li>Ngồi lâu thì cứ ba mươi phút đứng dậy một lần, xoay cổ, nhìn xa.</li><li>Quân cờ là vật nhỏ, để xa trẻ dưới ba tuổi.</li><li>Chơi trên mạng: tránh các trang gắn cờ với cá cược, và đừng cho con dùng tài khoản có mục trò chuyện mở khi chưa có người lớn bên cạnh.</li></ul>',
  next: [
    ['Sống chết trong góc', 'Mười thế cờ người mới gặp mỗi ngày.'],
    ['Khai cuộc sau AlphaGo', 'Những nước ngày xưa bị thầy mắng, nay ai cũng đi.'],
    ['Cờ tướng, cờ vua, cờ vây', 'Ba cách nghĩ về một cái bàn vuông.']
  ]
};
window.GUIDE.deep = {
  khi: [
    ['Cơ chế: vì sao góc rẻ', '<div class="calc">vây 9 ô trong góc: 6 quân<br>vây 9 ô ở biên: 9 quân<br>vây 9 ô giữa bàn: 12 quân</div><p>Đếm hàng rào thẳng sát mép một ô vuông 3 × 3, chưa tính quân ở góc hàng rào. Cùng một mảnh đất mà ở giữa bàn tốn gấp đôi. Đó là lý do cả thế giới mở đầu ở góc.</p>']
  ],
  luat: [
    ['Số liệu: bàn cờ lớn tới đâu', '<table class="mini"><tr><th>Bàn</th><th>Giao điểm</th><th>Một ván</th></tr><tr><td>9 × 9</td><td>81</td><td>10 – 20 phút</td></tr><tr><td>13 × 13</td><td>169</td><td>30 phút</td></tr><tr><td>19 × 19</td><td>361</td><td>từ một giờ tới hai ngày</td></tr></table><p>Số thế cờ hợp lệ trên bàn lớn khoảng 2,1 × 10<sup>170</sup>. Thời gian một ván là mức thường gặp, không phải luật.</p>'],
    ['Tranh luận: hai quân cờ đặt sai chỗ', '<p class="debate">Đầu năm 2025, chung kết LG Cup. Kha Khiết (Ke Jie, Trung Quốc) hai lần không để quân bắt được lên nắp hộp như luật Hàn Quốc yêu cầu, bị xử thua ván hai. Ván ba lại bị nhắc, anh phản đối cách dừng ván rồi bỏ cuộc. <b>Một phía:</b> luật viết sẵn, và quân bắt được phải để chỗ dễ thấy vì đối thủ cần đếm. <b>Phía kia:</b> một lỗi thủ tục không nên quyết định chức vô địch thế giới. Hiệp hội cờ vây Trung Quốc tuyên bố không công nhận kết quả ván ba.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất ở <b>Trung Quốc, Hàn Quốc, Nhật Bản</b>. Khảo sát năm 2016 của liên đoàn quốc tế ước chừng 46 triệu người biết chơi, hơn 20 triệu người đang chơi.</p><p><b>Việt Nam</b> có giải quốc gia mỗi năm. Giải 2026 ở TP.HCM có gần 170 kỳ thủ.</p>',
    '<p>Phổ biến ở Đông Á vì ở đó có học viện, có báo đăng ván cờ, có kỳ thủ sống được bằng nghề. Tin vui gần nhất: kỳ thủ <b>Hà Quỳnh Anh</b> đứng <b>hạng 6</b> giải vô địch nghiệp dư thế giới 2026 với 6 ván thắng.</p>',
    '<p>Giải quốc gia 2026 có cờ tiêu chuẩn, cờ nhanh, cờ chớp và siêu chớp, chia theo tuổi từ U10. Đoàn tới từ TP.HCM, Đà Nẵng, Hải Phòng, Bắc Ninh, An Giang, Vĩnh Long. Xem lần đầu nên chọn cờ chớp: mỗi ván ngắn, thấy ngay ai đang vội.</p>'
  ],
  events: [
    ['Vô địch quốc gia Việt Nam', 'thường tháng 3 (2026: 21–30/3)', '2026 ở TP.HCM; 2027 chưa thấy công bố', 'trang tin cờ Việt Nam, Cờ vây Cafe'],
    ['Vô địch nghiệp dư thế giới', 'hằng năm (2026: 8–11/9)', '2026 ở Mungyeong, Hàn Quốc; 2027 chưa thấy công bố', 'trang của Liên đoàn cờ vây quốc tế (IGF)'],
    ['LG Cup, Samsung Cup', 'hằng năm, nhiều vòng', 'chủ yếu Hàn Quốc', 'kênh của Hiệp hội cờ vây Hàn Quốc'],
    ['Đại hội cờ vây châu Âu', 'mỗi mùa hè', 'đổi nước hằng năm', 'kênh của Liên đoàn cờ vây châu Âu']
  ]
};
})();
