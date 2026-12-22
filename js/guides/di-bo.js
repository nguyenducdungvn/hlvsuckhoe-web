/* Nội dung bài "Đi bộ thể thao cho người mới: hai phút đứng yên" – khung ở js/guide.js, minh họa ở stage-di-bo.js
   Viết 22/12/2026. 20 km nam Tokyo 2025 theo World Athletics; giải đồng đội 2026 theo Track & Field News. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'di-bo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai phút đứng yên', t: [
    '<p>Tokyo, 20/9/2025, nam đi bộ 20 km. Toshikazu Yamanishi, người đứng đầu thế giới, dẫn trên đường quê nhà. Rồi bảng điện hiện lên: anh phải vào <b>khu phạt</b>.</p>',
    '<p>Hai phút. Đứng yên, nhìn mọi người đi qua.' + C('phat', 'Xem lại') + ' Khi được ra, cuộc đua đã là của người khác.</p>',
    '<p>Người ấy là Caio Bonfim của Brazil. Anh vượt ba người ở vòng cuối. "Tôi đánh rơi nhẫn cưới ở cây số thứ ba", anh kể. Bài này nói về một môn mà người ta hay cười cái dáng, và nói về việc đi nhanh hết mức <b>mà không được chạy</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cái dáng không ai muốn khen', t: [
    '<p>Hông lắc, tay đánh, chân thẳng băng.' + C('dung', 'Xem') + ' Lần đầu thấy, gần như ai cũng cười.</p>',
    '<p>Nhìn thêm một phút. Cái đầu <b>không nhấp nhô</b>. Vai yên. Mọi thứ ồn ào đều nằm dưới thắt lưng, còn phía trên phẳng như mặt nước. Họ đang đi với tốc độ mà phần lớn chúng ta phải chạy hết sức mới kịp.</p>',
    '<p>Đây là vẻ đẹp của người <b>làm việc trong một giới hạn</b>. Thơ có luật, cờ có luật. Ở đây luật là: đừng rời mặt đất. Trong cái khung chật ấy, người ta tìm ra một cách di chuyển chưa ai từng cần tới, và giữ nó suốt hai mươi mốt cây số.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật chỉ có hai câu', t: [
      '<ul><li>Luôn có <b>một chân chạm đất</b>.' + C('bay', 'Bay là sai') + '</li><li>Chân trước phải <b>thẳng gối</b>, từ lúc chạm đất tới khi thân đi qua.' + C('gap', 'Gập là sai') + '</li></ul>',
      '<p>Câu thứ nhất phân biệt đi với chạy. Câu thứ hai chặn người ta đi khuỵu gối, vì khuỵu gối thì thành chạy lén.</p>',
      '<p>Trọng tài xét bằng <b>mắt thường</b>. Máy quay chậm cho thấy hầu như ai đi nhanh cũng rời đất trong vài phần trăm giây, và luật chấp nhận điều đó: chỉ tính cái mắt người nhìn thấy. Đây là chỗ bị cãi nhiều nhất của môn này.</p>'
    ] },
    the: { title: 'Thẻ đỏ và khu phạt', t: [
      '<p>Trọng tài đứng rải dọc vòng đua.' + C('t1', 'Một thẻ') + C('t2', 'Hai') + C('t3', 'Ba') + C('t4', 'Bốn') + '</p>',
      '<p>Trước tiên là <b>bảng vàng</b> nhắc nhở, có hình lượn sóng hoặc hình dấu góc. Vẫn sai thì thành thẻ đỏ gửi về bàn trưởng. Mỗi trọng tài chỉ được đưa <b>một thẻ đỏ</b> cho một người.</p>',
      '<p>Ba thẻ thì vào khu phạt, ở 20 km là hai phút. Thêm một thẻ nữa thì bị loại. Bảng điện bên đường ghi số thẻ của từng người, nên ở những vòng cuối ai cũng biết <b>ai đang sợ</b>. Người có hai thẻ không dám bứt tốc. Người biết đối thủ có hai thẻ thì bứt.</p>'
    ] },
    hong: { title: 'Vì sao phải lắc hông', t: [
      '<p>Không được bay, không được gập gối. Vậy muốn bước dài thêm thì lấy ở đâu?' + C('xoay', 'Xoay hông') + C('cung', 'Hông cứng') + '</p>',
      '<p>Lấy ở <b>hông</b>. Hông bên nào đưa chân tới thì xoay tới theo. Dấu chân vì thế nằm gần như trên một đường thẳng, thay vì hai hàng.</p>',
      '<p>Phần còn lại là nhịp. Người giỏi bước nhanh như người chạy 800 mét, nhưng <b>kéo dài hơn một tiếng</b>. Tay gập chín mươi độ, đánh thấp và gọn. Tay nhanh thì chân nhanh theo. Ngày hôm sau chỗ đau nhất của người mới là ống chân phía trước, cái cơ mà bình thường ta không biết là có.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>bảng thẻ</b> trước, nhìn người sau.' + C('phat', 'Vì sao') + '</p>',
      '<p>Rồi nhìn đầu gối và cái đầu. Đầu bắt đầu nhấp nhô là sắp có bảng vàng. Đường đua là một vòng ngắn đi lại nhiều lần, nên đứng một chỗ bạn thấy cả cuộc đua.</p>',
      '<p>Từ năm 2026, cự ly chính là <b>nửa marathon và marathon</b> thay cho 20 và 35 km. Người ta cũng đang thử một miếng cảm biến trong giày để đo lúc rời đất. Nếu nó được dùng chính thức, cuộc cãi nhau trăm năm về mắt người có thể kết thúc. Hoặc bắt đầu một cuộc khác.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Đi bộ <b>như thường ngày</b>, chỉ nhanh hơn một chút, tới khi nói chuyện thấy hơi hụt hơi. Hai mươi phút.</p>',
      '<p>Rồi thêm từng thứ một: gập khuỷu tay chín mươi độ; đặt gót xuống trước, mũi chân hướng lên; tưởng tượng đang đi trên một vạch kẻ. Mỗi thứ tập một tuần.</p>',
      '<p>Không cần đi đúng luật thi mới có lợi. Đi nhanh ít va đập hơn chạy, hợp với người nặng cân, người lớn tuổi, người vừa tập lại. Ở Việt Nam, <b>Nguyễn Thị Thanh Phúc</b> là người mở đường: kỷ lục quốc gia ở Olympic London 2012, rồi hơn mười năm liền gần như không có đối thủ trong nước.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Race walking</b>: đi bộ thể thao.</li><li><b>Loss of contact</b>: rời mặt đất.' + C('bay', 'Xem') + '</li><li><b>Bent knee</b>: gập gối.' + C('gap', 'Xem') + '</li></ul>',
      '<ul><li><b>Yellow paddle</b>: bảng vàng nhắc nhở.</li><li><b>Red card</b>: thẻ đỏ.' + C('t1', 'Xem') + '</li><li><b>Penalty zone</b>: khu phạt.</li></ul>',
      '<ul><li><b>Chief judge</b>: trọng tài trưởng, người giơ bảng loại.</li><li><b>Cadence</b>: nhịp bước mỗi phút.</li><li><b>RWECS</b>: hệ thống cảm biến đo rời đất đang thử.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'co-hang-xom', name: 'Bà đi bộ quanh hồ mỗi sáng', icon: '🌅', intro: 'Tôi đi hai vòng hồ mười mấy năm nay. Hóa ra tôi có họ hàng với Olympic.', order: ['batdau', 'luat', 'hong', 'xem', 'the', 'thuatngu'],
      notes: { batdau: 'Gót trước, tay gập. Mai tôi thử. Mấy bà bạn chắc cười.', luat: 'Một chân luôn chạm đất. Ở tuổi tôi thì đó là lời bác sĩ dặn.' } },
    { id: 'nguoi-hay-voi', name: 'Người luôn vội', icon: '⏱️', intro: 'Tôi đi nhanh trong hành lang bệnh viện vì không ai được chạy. Tôi tập môn này tám năm rồi.', order: ['luat', 'the', 'xem', 'hong', 'batdau', 'thuatngu'],
      notes: { luat: 'Chạy thì bệnh nhân hoảng. Đi nhanh mà mặt vẫn bình thường mới là nghề.', the: 'Vội quá thì phải đứng lại, mất nhiều hơn cái mình được. Biết rồi mà vẫn phạm.' } },
    { id: 'luat-su', name: 'Luật sư', icon: '⚖️', intro: 'Một điều luật dựa vào "mắt thường nhìn thấy". Tôi mở sổ ra.', order: ['luat', 'the', 'xem', 'hong', 'batdau', 'thuatngu'],
      notes: { luat: 'Ai cũng phạm, chỉ ai bị thấy mới có tội. Không mới.', the: 'Ba người độc lập cùng kết luận mới phạt. Thiết kế khá đấy.' } },
    { id: 'hay-bi-cuoi', name: 'Người từng bị cười vì cách đi', icon: '🫂', intro: 'Hồi đi học họ nhại dáng tôi. Tôi vào đây với chút tò mò.', order: ['hong', 'xem', 'luat', 'batdau', 'the', 'thuatngu'],
      notes: { hong: 'Cái làm người ta cười chính là cái làm họ đi nhanh. Tôi đọc chậm lại câu này.', xem: 'Không ai trong số họ nhìn sang khán đài. Tôi để ý điều đó.' } },
    { id: 'phi-cong', name: 'Người mê máy móc', icon: '📟', intro: 'Cảm biến trong giày, đo tới phần nghìn giây. Sao giờ mới có?', order: ['xem', 'luat', 'the', 'hong', 'batdau', 'thuatngu'],
      notes: { xem: 'Đo được rồi thì phải định lại: rời đất bao lâu mới là chạy? Máy không trả lời hộ.', luat: 'Luật viết cho mắt người. Đưa máy vào là phải viết lại luật.' } }
  ],
  close: { title: 'Lời kết: trở lại khu phạt', verb: 'xem', t: [
    '<p>Xem lại hai phút ấy.' + C('phat', '▸ Đứng yên') + '</p>',
    '<p>Yamanishi về thứ 28, chậm hơn Bonfim bốn phút. Trừ hai phút phạt đi thì vẫn còn hai phút nữa. Thời gian bị dừng lại đo được bằng đồng hồ. <b>Cái nhịp bị mất thì không.</b></p>',
    '<p>Còn Bonfim, anh tới từ một đất nước mê bóng đá, tập một môn làm người ta cười. Ba lần liền anh đi lướt qua cái nhìn ấy. Có những việc chỉ đẹp với người chịu nhìn lâu hơn một phút. Cứ đi. Một chân luôn chạm đất, <b>từng bước, từng bước, không bước nào ăn gian</b>.' + C('dung', '▸ Đúng luật') + '</p>'
  ], challenge: [
    '<p>Bấm nút Chậm, xem kiểu bay khỏi đất. Rồi trả về tốc độ thường. Mắt bạn còn thấy được không?</p>',
    '<p>Đi 100 mét thật nhanh, gối thẳng, một chân luôn chạm đất. Bấm giờ. Rồi so: người giỏi đi 100 mét ấy trong chừng 24 giây.</p>',
    '<p>Xem một cuộc đua đi bộ. Chọn một người, theo dõi năm phút, tự làm trọng tài. Bạn có dám giơ bảng không?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đau ống chân phía trước khi mới tập là thường. <b>Đau nhói một điểm</b> trên xương thì dừng, đi khám.</li><li>Tăng quãng đường từ từ, mỗi tuần thêm chút ít.</li><li>Đi trên đường: ngược chiều xe, mặc đồ sáng, bớt đeo tai nghe.</li><li>Trời nóng thì đi sớm, mang nước. Tức ngực, chóng mặt, vã mồ hôi lạnh: dừng ngay, gọi 115.</li><li>Đang đau khớp háng, đau lưng: tập đi nhanh thường thôi, chưa cần xoay hông.</li></ul>',
  next: [
    ['Marathon và các cự ly', 'Khi được phép bay khỏi mặt đất.'],
    ['Vượt rào và chướng ngại', 'Môn mà mỗi lần rời đất phải thật ngắn.'],
    ['Chạy các cự ly', 'So nhịp bước: đi bộ thể thao gần với 800 mét.']
  ]
};
window.GUIDE.deep = {
  hong: [
    ['Tính thử: họ đi nhanh tới đâu?', '<div class="calc">20 km trong 1 giờ 18 phút 35 giây = 4.715 giây<br>4.715 ÷ 20 ≈ 236 giây = 3 phút 56 một cây số<br>20.000 ÷ 4.715 ≈ 4,24 m mỗi giây = 15,3 km/giờ<br>100 m: 100 ÷ 4,24 ≈ 23,6 giây</div><p>Người chạy phong trào thường mất năm tới bảy phút cho một cây số.</p>']
  ],
  the: [
    ['Số liệu: nam 20 km, Tokyo 2025', '<table class="mini"><tr><td>1. Bonfim, Brazil</td><td>1:18:35</td></tr><tr><td>2. Wang Zhaozhao, Trung Quốc</td><td>1:18:43</td></tr><tr><td>3. McGrath, Tây Ban Nha</td><td>1:18:45</td></tr><tr><td>28. Yamanishi, Nhật</td><td>1:22:39</td></tr></table><p>Nhất và ba cách nhau mười giây, sau hai mươi cây số. Bonfim còn vừa có bạc 35 km một tuần trước đó.</p>']
  ],
  luat: [
    ['Tranh luận: có nên để máy xét thay người?', '<p class="debate"><b>Nên:</b> mắt người mệt, thiên vị, đứng góc khác nhau thì thấy khác nhau. Cảm biến thì công bằng với mọi người. <b>Khoan:</b> nếu máy đo đúng từng phần nghìn giây thì gần như ai cũng phạm. Phải đặt ra một mức cho phép, và mức ấy vẫn là do người chọn. Luật "mắt thường" nghe lỏng lẻo, nhưng nó giữ cho môn này trông giống đi bộ.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Trung Quốc, Nhật, Tây Ban Nha, Ý, Ecuador, Peru, Mexico, Brazil</b>. Nam Mỹ đang lên rất nhanh.</p>',
    '<p>Môn này có ở Olympic từ đầu thế kỷ 20. Cự ly 50 km dài nhất đã bỏ sau Tokyo 2020. Los Angeles 2028 chỉ còn <b>nửa marathon</b>, nam và nữ.</p>',
    '<p>Ở Việt Nam, hai chị em Nguyễn Thị Thanh Phúc và Nguyễn Thành Ngưng ở Đà Nẵng giữ môn này suốt nhiều năm. Tại SEA Games 33, Thanh Phúc đau lại chấn thương cũ giữa cuộc đua 20 km và lỡ tấm vàng.</p>'
  ],
  events: [
    ['Giải vô địch thế giới điền kinh', '11–19/9/2027', 'Bắc Kinh, Trung Quốc', 'đài có bản quyền tại Việt Nam'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'các đài trong nước'],
    ['Olympic 2028', '27/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
