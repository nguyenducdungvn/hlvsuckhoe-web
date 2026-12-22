/* Nội dung bài "Trượt ván cho người mới: cú cuối cùng" – khung ở js/guide.js, minh họa ở stage-truot-van.js
   Viết 22/12/2026. Thể thức và điểm theo chung kết street nam Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-van-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: còn một cú', t: [
    '<p>Quảng trường Concorde, Paris, 29/7/2024. Yuto Horigome vừa ngã ba cú liền. Anh đang đứng <b>thứ bảy</b>, còn đúng một cú. Hai người Mỹ dẫn đầu.</p><p>Anh lăn tới tay vịn mười bậc thang.' + C('paris', 'Cú cuối') + '</p>',
    '<p>Xoay ngược 270 độ trên không, trượt mũi ván xuống tay vịn, đáp. Giám khảo cho <b>97,08</b>, cao nhất cả buổi. Tổng 281,14. Jagger Eaton có 281,04. Một phần mười điểm.' + C('paris', 'Xem lại') + '</p>',
    '<p>Nghe như liều mạng. Thật ra lúc đó anh không có lựa chọn nào khác: một cú đẹp vừa vừa, 90 điểm, vẫn trắng tay.' + C('antoan', 'Thử chọn an toàn') + ' Bài này sẽ cho bạn tự tính, sau khi biết làm sao cái ván lại <b>dính vào chân</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: thành phố nhìn bằng mắt khác', t: [
    '<p>Người thường thấy một cái tay vịn. Dân ván thấy một đường trượt. Bậc thềm, bồn hoa, vỉa hè: với họ cả thành phố là sân chơi chưa ai mở cửa.</p>',
    '<p>Ở chung kết Olympic, khi một người làm được cú khó, đối thủ gõ đuôi ván xuống đất để khen. Môn này lớn lên ở bãi đỗ xe, không có huấn luyện viên, nên ai cũng nhớ mình từng học nhờ ai.</p>',
    '<p>Phong cách ở đây là chuyện nghiêm túc. Hai người làm cùng một cú, một người trông như vừa thoát chết, người kia như vừa bước xuống vỉa hè. Giám khảo thấy được sự khác nhau, dù không có thước nào đo được nó.' + C('cao', 'Khoảnh khắc ván phẳng') + '</p>'
  ] },
  blocks: {
    noidung: { title: 'Street và park', t: [
      '<ul><li><b>Street</b>: bậc thang, tay vịn, gờ, dốc, như ngoài phố.</li><li><b>Park</b>: lòng chảo bê tông sâu, lấy đà bay lên khỏi miệng.</li></ul><p>Cả hai đều có mặt ở Olympic từ Tokyo 2020, nam và nữ.</p>',
      '<p>Street ăn ở độ khó của từng cú. Park ăn ở dòng chảy: một lượt 45 giây, không được để mất tốc độ. Người xem lần đầu thường thích park vì bay cao, rồi dần dần chuyển sang mê street.</p>',
      '<p>Ngoài Olympic còn nhiều nhánh khác: vert (máng dựng đứng), slalom, đổ đèo. Ở World Skate Games 2026 tại Paraguay, một vận động viên Nhật, Mizuho Hasegawa, thắng cả park lẫn vert nữ.</p>'
    ] },
    ollie: { title: 'Ollie: vì sao ván dính vào chân', t: [
      '<p>Không có dây, không có keo. Năm pha:' + C('nen', '1. Nén') + C('dap', '2. Đập đuôi') + C('keo', '3. Kéo') + C('cao', '4. San phẳng') + C('dapxuong', '5. Tiếp đất') + '</p><p>Rồi xem cả cú' + C('thap', 'qua gờ 20 cm') + '.</p>',
      '<p>Đuôi ván đập đất nên mũi ván bật lên. Cạnh giày trước <b>chà vào mặt nhám</b> kéo ván theo. Chân sau co lại nhường chỗ. Thứ tự đúng thì ván đi cùng bạn, sai một nhịp thì ván đi đường ván.' + C('vua', 'Rào 50 cm') + '</p>',
      '<p>Alan Gelfand, biệt danh “Ollie”, tình cờ tìm ra cú này trong hồ bơi cạn ở Florida giữa thập niên 1970. Năm 1982 <b>Rodney Mullen</b> đem nó xuống mặt đất phẳng. Từ đó mới có trượt ván đường phố như ta biết. Kỷ lục chính thức hôm nay là 114,3 cm.' + C('kyluc', 'Kỷ lục') + '</p>'
    ] },
    diem: { title: 'Chấm điểm street', t: [
      '<p>Ở Paris: hai lượt chạy 45 giây, năm cú riêng lẻ. Lấy <b>lượt tốt nhất</b> cộng <b>hai cú tốt nhất</b>. Mỗi phần tối đa 100.</p>',
      '<p>Ngã là 0 điểm cho cú đó, và không sao cả: hỏng ba cú vẫn vô địch được, như Horigome.' + C('paris', 'Bảng điểm') + ' Vì chỉ tính cú tốt nhất, luật này <b>thưởng cho người dám thử</b>.</p>',
      '<p>Giám khảo nhìn độ khó, độ sạch, tốc độ, cách dùng chướng ngại và sự khác lạ. Không có bảng giá sẵn như thể dục dụng cụ. Điểm số vì vậy phụ thuộc cả vào những gì đã xảy ra trước đó trong buổi thi.</p>'
    ] },
    tinh: { title: 'Bài toán cú cuối', t: [
      '<p>Trước cú cuối, Horigome có 184,06 điểm. Muốn thắng cần thêm hơn 96,98. An toàn hay liều?' + C('antoan', 'An toàn') + C('paris', 'Liều') + '</p>',
      '<p>Cho chạy 1.000 lần với giả định cú khó chỉ được 1 trong 5 lần.' + C('nghin', '1.000 lần') + ' Cú an toàn đáp được gần như luôn luôn, và <b>không lần nào</b> có huy chương.</p>',
      '<p>Bài học rộng hơn môn trượt ván: khi đang thua, sự chắc chắn không có giá trị nếu nó chắc chắn dẫn tới thua. Khi đang dẫn thì ngược lại. Eaton và Huston ở vị trí dẫn, và cả hai cũng ngã ở cú cuối.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>hai bàn chân lúc đáp</b>. Đặt trên hai trục bánh, lăn đi êm là cú sạch.' + C('dapxuong', 'Tiếp đất') + ' Tay chạm đất là mất điểm.</p>',
      '<p>Rồi nhìn lúc <b>vào</b> tay vịn: người đó có thấy tay vịn không? Vào quay lưng khó hơn vào quay mặt nhiều. Từ “backside”, “frontside” trong lời bình chính là nói điều này.</p>',
      '<p>Để ý chân nào ở trước. Đi ngược chân thuận gọi là <b>switch</b>, giống như viết bằng tay trái. Cùng một cú, làm switch thì đáng giá hơn hẳn, và người bình thường xem trên TV hầu như không nhận ra.</p>'
    ] },
    batdau: { title: 'Ba tháng đầu', t: [
      '<ul><li>Mua ván ở tiệm chuyên, đừng mua ván đồ chơi siêu thị.</li><li><b>Mũ, bảo vệ cổ tay</b>, bảo vệ gối và khuỷu.</li><li>Giày đế phẳng.</li><li>Tuần đầu: đứng trên cỏ, rồi đẩy, rẽ, và học dừng lại.</li></ul>',
      '<ul><li>Tháng 1: đẩy, rẽ, dừng bằng chân.</li><li>Tháng 2: xuống dốc thấp, lên vỉa.</li><li>Tháng 3: ollie, đứng yên trước rồi mới lăn.' + C('nen', 'Nén') + C('dap', 'Đập đuôi') + '</li></ul><p>Tập <b>ngã</b> từ ngày đầu: cảm thấy mất thăng bằng thì ngồi thụp xuống, lăn qua vai hay mông, đừng chống thẳng tay.</p>',
      '<p>Ollie thường mất hàng tuần tới hàng tháng. Đó là chuyện bình thường. Phần lớn người bỏ cuộc vì tập ollie quá sớm, khi chưa lăn vững. Người lớn bắt đầu ở tuổi 35, 40 vẫn học được, chỉ cần chịu khó mang đồ bảo hộ dù trông hơi ngố.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Deck, truck, wheel</b>: mặt ván, trục, bánh.</li><li><b>Nose, tail</b>: mũi, đuôi.</li><li><b>Goofy, regular</b>: chân phải trước, chân trái trước.</li><li><b>Pop</b>: cú đập đuôi.' + C('dap', 'Xem') + '</li></ul>',
      '<ul><li><b>Ollie</b>.' + C('vua', 'Xem') + '</li><li><b>Kickflip</b>: ván xoay một vòng quanh trục dọc.</li><li><b>Grind</b>: trượt bằng trục. <b>Slide</b>: trượt bằng mặt ván.</li><li><b>Bail</b>: bỏ ván nhảy ra trước khi ngã.</li></ul>',
      '<ul><li><b>Nollie</b>: ollie bằng mũi ván.</li><li><b>Switch</b>: đổi chân thuận.</li><li><b>270</b>: xoay ba phần tư vòng trước khi đáp lên tay vịn.</li><li><b>Bluntslide</b>: trượt khi bánh xe đã vượt qua và nằm trên gờ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Họ ngã suốt, rồi một người đứng dậy và được vàng. Tôi muốn hiểu vì sao.', order: ['diem', 'tinh', 'xem', 'noidung', 'ollie', 'batdau', 'thuatngu'],
      notes: { diem: 'Đừng buồn thay khi họ ngã. Luật đã tính sẵn chuyện đó.', xem: 'Nghe tiếng bánh xe. Cú sạch nghe một tiếng, cú vội nghe hai.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con xin mua ván. Tôi nhìn cái cầu thang trước nhà và thấy lo.', order: ['batdau', 'ollie', 'noidung', 'xem', 'diem', 'tinh', 'thuatngu'],
      notes: { batdau: 'Mua đồ bảo hộ cùng ngày với mua ván. Mua sau thì sẽ không bao giờ mua.', ollie: 'Khi con nói “con đang tập ollie”, nghĩa là con sẽ ngã vài trăm lần. Mặt sân phẳng và khô giúp được nhiều.' } },
    { id: 'co-giao-ly', name: 'Cô giáo vật lý', icon: '👩‍🏫', intro: 'Học sinh hỏi: ván không dính vào chân, sao nó bay theo? Câu hỏi hay hơn trong sách.', order: ['ollie', 'xem', 'tinh', 'diem', 'noidung', 'batdau', 'thuatngu'],
      notes: { ollie: 'Đòn bẩy, ma sát, rồi cả hai cùng rơi tự do. Ba bài học trong nửa giây.', tinh: 'Kỳ vọng và xác suất, không cần đồng xu nào.' } },
    { id: 'dau-tu', name: 'Người làm tài chính', icon: '📊', intro: 'Tôi đến vì bài toán cú cuối. Nó giống một quyền chọn sắp hết hạn.', order: ['tinh', 'diem', 'noidung', 'xem', 'ollie', 'batdau', 'thuatngu'],
      notes: { tinh: 'Đang thua xa thì biến động là bạn. Đang dẫn thì biến động là kẻ thù.', diem: 'Chỉ tính hai cú tốt nhất trong năm: lỗ thì bị chặn, lãi thì không.' } },
    { id: 'u40', name: 'Người 40 tuổi', icon: '🧔', intro: 'Hồi mười lăm tuổi tôi thích mà nhà không cho. Giờ không ai cấm được tôi, trừ cái lưng.', order: ['batdau', 'noidung', 'ollie', 'xem', 'diem', 'tinh', 'thuatngu'],
      notes: { batdau: 'Chọn ván mặt rộng, bánh to và mềm. Đi êm, qua được sỏi nhỏ.', noidung: 'Không ai bắt anh phải nhảy. Lướt đi trong công viên lúc sáu giờ sáng cũng là trượt ván.' } }
  ],
  close: { title: 'Lời kết: trở lại tay vịn mười bậc', verb: 'xem', t: [
    '<p>Giờ bạn đã biết anh cần bao nhiêu điểm. Xem lại cú ấy, lần này nhìn thanh màu vàng.' + C('paris', '▸ Cú cuối') + '</p>',
    '<p>Ba cú trước anh ngã cả ba. Người ngoài thấy ba lần thất bại. Theo luật chỉ lấy hai cú tốt nhất, đó là ba lần <b>chưa mất gì</b>.' + C('nghin', '▸ 1.000 lần') + '</p>',
    '<p>Eaton không thua vì chơi dở: anh có lượt chạy tốt hơn, và ba cú trên 92 điểm. Anh thua một phần mười điểm trước một người chọn đúng cú duy nhất còn có nghĩa. Ván rơi xuống trong nửa giây, phần khó là quyết định trước đó.' + C('antoan', '▸ Nếu chọn an toàn') + '</p>'
  ], challenge: [
    '<p>Bấm lần lượt năm pha của cú ollie. Pha nào mà cả hai bàn chân đều không ấn xuống ván?</p>',
    '<p>Eaton có 281,04. Nếu cú cuối của Horigome được 96,9 thì ai vô địch? Tính nhẩm.</p>',
    '<p>Tuần này, đi bộ một đoạn phố và đếm những chỗ mà một người trượt ván sẽ dừng lại nhìn. Bạn sẽ thấy con phố ấy khác đi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không trượt trên đường có xe chạy, không bám xe máy.</li><li>Trẻ dưới 6 tuổi chưa nên chơi; 6 – 10 tuổi cần người lớn ở sát bên.</li><li>Kiểm tra mặt đường: một viên sỏi đủ chặn bánh xe.</li><li>Đập đầu, dù có mũ: dừng buổi tập. Nhức đầu tăng dần, nôn, lơ mơ thì đi cấp cứu. Cổ tay sưng đau sau khi chống tay: đi chụp phim.</li></ul>',
  next: [
    ['BMX freestyle', 'Cùng công viên bê tông, thêm bánh xe và tay lái.'],
    ['Ván trượt tuyết', 'Họ hàng mùa đông, chân thì buộc chặt vào ván.'],
    ['Ngã sao cho đỡ đau', 'Bài học chung của judo, trượt ván và trượt băng.']
  ]
};
window.GUIDE.deep = {
  ollie: [
    ['Cơ chế: vì sao ván không rơi khỏi chân', '<p>Sau cú đập đuôi, ván xoay quanh cặp bánh sau và có đà đi lên. Bàn chân trước chặn và kéo mũi ván, khiến đuôi được nâng theo. Tới lúc ván phẳng, cả ván và người đều chỉ còn chịu trọng lực, <b>rơi với cùng gia tốc</b>, nên giữ được khoảng cách với nhau mà không cần dính.</p><div class="calc">Bay cao 50 cm:<br>thời gian trên không = 2 × √(2 × 0,5 ÷ 9,81) ≈ 0,64 giây</div>']
  ],
  diem: [
    ['Số liệu: ba người trên bục', '<table class="mini"><tr><th></th><th>Lượt tốt nhất</th><th>Hai cú</th><th>Tổng</th></tr><tr><td>Horigome</td><td>89,90</td><td>97,08 + 94,16</td><td>281,14</td></tr><tr><td>Eaton</td><td>91,92</td><td>95,25 + 93,87</td><td>281,04</td></tr><tr><td>Huston</td><td>93,37</td><td>93,22 + 92,79</td><td>279,38</td></tr></table>']
  ],
  noidung: [
    ['Tranh luận: trượt ván có nên ở Olympic?', '<p class="debate"><b>Phía không:</b> môn này sinh ra để không ai chấm điểm mình, đưa vào Olympic là đóng khung nó. <b>Phía có:</b> nhờ Olympic mà nhiều thành phố xây công viên ván, nhiều bé gái có chỗ tập. Nhiều vận động viên nghĩ cả hai điều cùng lúc.</p>']
  ],
  batdau: [
    ['Bằng chứng: bảo vệ cổ tay có tác dụng không', '<p>Một nghiên cứu năm 1997 thả rơi cẳng tay (của người hiến xác) có và không có đồ bảo vệ. Tay có đồ bảo vệ chịu được độ cao và năng lượng lớn hơn trước khi gãy, và gãy cũng nhẹ hơn. Ở Mỹ mỗi năm chừng 70.000 ca chấn thương trượt ván phải vào cấp cứu, khoảng một nửa là trẻ dưới 15 tuổi.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Sinh ra ở <b>California</b>. Hôm nay mạnh nhất là <b>Nhật Bản, Mỹ, Brazil</b>, thêm Úc, Tây Ban Nha.</p><p>Ở <b>Việt Nam</b>, môn này thuộc hệ thống Roller Sports. Giải các nhóm tuổi quốc gia tháng 6/2026 ở Đồng Tháp có 4 nội dung trượt ván.</p>',
    '<p>Tin không vui: SEA Games 34 <b>không có trượt ván</b>, dù đây là môn Olympic. Nhật Bản thì ngược lại, sau Tokyo 2020 họ gần như thống trị: năm 2026 cả hai chức vô địch thế giới street nam và nữ đều về Nhật.</p>',
    '<p>Tuổi của môn này rất lạ. Ở Tokyo 2020 có nhà vô địch 13 tuổi. Đường tới Los Angeles 2028 mở từ tháng 6/2026 và kéo dài tới tháng 6/2028, nên cả năm 2027 đều có giải tính điểm.</p>'
  ],
  events: [
    ['World Skateboarding Tour', 'nhiều chặng trong năm 2027', 'tính điểm xếp hạng Olympic tới 31/3/2028', 'kênh YouTube của World Skate'],
    ['Olympic Los Angeles, street', '18–20/7/2028 (dự kiến)', 'Sepulveda Basin', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles, park', '25–27/7/2028 (dự kiến)', 'Sepulveda Basin', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
