/* Nội dung bài "Thể hình cho người mới: điểm càng thấp càng thắng" – khung ở js/guide.js, minh họa ở stage-the-hinh.js
   Viết 22/12/2026. Luật chấm theo IFBB (Men's Bodybuilding Rules 2026); bảng điểm Mr. Olympia 2026 theo Fitness Volt. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'the-hinh-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: thắng đêm chung kết, vẫn về nhì', t: [
    '<p>Las Vegas, cuối tháng 9/2026, đêm cuối của Mr. Olympia, giải thể hình chuyên nghiệp lớn nhất thế giới. Samson Dauda bước ra với cơ thể đẹp nhất đêm ấy, và ban giám khảo chấm anh <b>nhất</b> phần chung kết.</p><p>Người nhận cúp lại là Nick Walker. Hai người cách nhau đúng <b>hai điểm</b>, nhờ phần chấm tối hôm trước.' + C('walker', 'Xem bảng điểm') + '</p>',
    '<p>Thể hình chấm ngược với đa số môn khác: mỗi điểm là một <b>thứ hạng</b>, nên càng ít càng tốt. Tối thứ Sáu, Walker được 8 điểm, Dauda 15. Tối thứ Bảy, Dauda chỉ có 5, Walker 10. Cộng lại: 18 và 20.' + C('walker', 'Cộng từng đêm') + '</p>',
    '<p>Điều thú vị nằm ở chỗ: nếu Olympia dùng luật nghiệp dư của IFBB, nơi chung kết tính lại từ số không, thì Dauda đã là nhà vô địch. Cùng những cơ thể ấy, cùng những giám khảo ấy, đổi một dòng luật là đổi tên người thắng.' + C('walker', 'Luật Olympia') + C('doiluat', 'Đổi sang luật nghiệp dư') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: điêu khắc bằng chính mình', t: [
    '<p>Người nặn tượng thêm đất vào chỗ thiếu, gọt chỗ thừa. Vận động viên thể hình làm y như vậy, chỉ khác là đất sét chính là cơ thể họ, và mỗi lần “thêm một chút” mất vài tháng.</p><p>Trên sân khấu không ai nâng tạ. Khỏe bao nhiêu không được tính. Người ta chỉ nhìn.' + C('haitay', 'Xem thế gập hai tay') + '</p>',
    '<p>Mắt người xem bị dẫn bởi <b>tỉ lệ</b>, không phải số đo. Vai rộng làm eo trông nhỏ, eo nhỏ làm vai trông rộng. Một người 80 kg cân đối có thể trông to hơn người 95 kg lệch.' + C('candoi', 'Cân đối') + C('chanque', 'Thân trên to, chân nhỏ') + '</p>',
    '<p>Môn này thú vị ở chỗ cái đẹp phải <b>giữ được dưới áp lực</b>. Mỗi thế là một lần gồng gần hết sức, trong lúc đã ăn kiêng nhiều tuần, dưới đèn nóng, miệng vẫn cười. Khán giả thấy một bức tượng; người đứng đó thì đang run chân.</p>'
  ] },
  blocks: {
    the: { title: 'Bảy thế bắt buộc', t: [
      '<p>Ở nội dung thể hình nam, ai cũng phải làm cùng bảy thế, theo cùng thứ tự, để giám khảo so cho công bằng:</p><ol><li>Gập hai tay trước' + C('haitay', '▶') + '</li><li>Xòe xô trước' + C('xotruoc', '▶') + '</li><li>Ngực ngang' + C('nguc', '▶') + '</li><li>Gập hai tay sau' + C('lung2', '▶') + '</li><li>Xòe xô sau' + C('xosau', '▶') + '</li><li>Tay sau ngang' + C('taysau', '▶') + '</li><li>Bụng và đùi' + C('bung', '▶') + '</li></ol>',
      '<p>Mỗi thế là một câu hỏi khác nhau. Gập hai tay trước hỏi về toàn thân. Xòe xô hỏi bề rộng lưng và eo. Các thế quay lưng khó giấu nhất: mông, đùi sau và lưng dưới là chỗ mỡ đi sau cùng.' + C('lung2', 'Gập hai tay sau') + '</p><p>Mẹo xem: đừng nhìn tay. Nhìn từ <b>bàn chân đi lên</b>, vì người giỏi gồng chân trước rồi mới đến thân trên.</p>',
      '<p>Vòng loại (khi đông hơn 15 người) chỉ dùng bốn thế: 1, 3, 4 và 7. Bốn thế ấy đủ cho thấy mặt trước, một bên, mặt sau và độ nét. Sau bảy thế ở chung kết là <b>posedown</b>: 30 tới 60 giây tự do tạo dáng cạnh nhau theo nhạc, vui nhất đêm và… không tính điểm.' + C('bung', 'Bụng và đùi') + '</p>'
    ] },
    nhin: { title: 'Giám khảo nhìn gì?', t: [
      '<p>Ba thứ, theo cách nói dễ hiểu:</p><ul><li><b>To</b>: cơ nhiều.</li><li><b>Cân</b>: trên – dưới, trái – phải, trước – sau hài hòa.</li><li><b>Nét</b>: ít mỡ, thấy rõ từng bó cơ.</li></ul><p>Thiếu một thứ là tụt hạng.' + C('candoi', 'Cân đối') + C('chanque', 'Bỏ quên chân') + C('bungto', 'Bụng phình') + '</p>',
      '<p>Từ chuyên môn: khối lượng (mass), cân đối (symmetry, proportion), độ nét (definition), độ tách bó (separation), độ đặc (density). Luật IFBB còn nhắc cả tư thế, dáng đi và làn da.</p><p>Bụng phình là lỗi bị soi nhiều nhất những năm gần đây: trưởng ban giám khảo có quyền loại vận động viên có bụng nhô quá mức.' + C('bungto', 'Xem bụng phình') + '</p>',
      '<p>Không có công thức cộng ba tiêu chí. Giám khảo nhìn “cả gói” rồi xếp hạng, nên hai người trung thực có thể bất đồng: người này chuộng khối lượng, người kia chuộng dáng cổ điển. Lời giải của môn thể thao này không phải là làm cho ai cũng nhìn giống nhau, mà là bỏ bớt những phiếu lệch nhất.' + C('bophieu', 'Bỏ phiếu cao và thấp') + '</p>'
    ] },
    cham: { title: 'Cách tính điểm', t: [
      '<p>Mỗi giám khảo xếp hạng tất cả: nhất, nhì, ba… Hạng nhất là 1 điểm, hạng nhì 2 điểm. Cộng lại, <b>ai ít điểm nhất thì thắng</b>.' + C('walker', 'Bảng điểm Olympia 2026') + '</p>',
      '<p>Với chín giám khảo, luật IFBB bỏ <b>hai phiếu cao nhất và hai phiếu thấp nhất</b>, cộng năm phiếu giữa. Nhờ vậy một giám khảo thiên vị khó kéo được kết quả.' + C('bophieu', 'Chín phiếu') + C('thienvi', 'Một người thiên vị') + '</p>',
      '<p>Bằng điểm thì so từng giám khảo một: người được nhiều giám khảo xếp cao hơn sẽ đứng trên (Relative Placement). Ở giải nghiệp dư IFBB, điểm vòng một chỉ để chọn sáu người vào chung kết, rồi xóa. Ở Olympia, hai đêm nặng ngang nhau.' + C('doiluat', 'Đổi luật, đổi người thắng') + '</p>'
    ] },
    hang: { title: 'Không chỉ có một kiểu cơ thể', t: [
      '<p>Đừng nghĩ thể hình chỉ có những người khổng lồ. Có nhiều nội dung:</p><ul><li><b>Thể hình</b> (bodybuilding): cơ to nhất, quần thi nhỏ, đủ bảy thế.</li><li><b>Classic physique</b>: dáng cổ điển, giới hạn cân nặng theo chiều cao.</li><li><b>Men’s physique</b>: mặc quần short, dáng đi biển.</li><li><b>Bikini, wellness, figure, fitness</b>: các nội dung nữ, từ thon gọn tới nhiều cơ.</li></ul>',
      '<p>Giải nghiệp dư chia thêm theo cân nặng hoặc chiều cao. Bảng IFBB thế giới cho nam đi từ “đến 65 kg” tới “trên 100 kg”, mỗi nấc 5 kg. Giải của WBPF có cả hạng đến 55 kg, nơi Phạm Văn Mách của Việt Nam vô địch thế giới.</p><p>Vì thế người thấp nhỏ vẫn có sân khấu công bằng, điều hiếm môn nào cho.</p>',
      '<p>Classic physique ra đời để trả lời một lời phàn nàn: thể hình mở càng ngày càng to, eo càng ngày càng mất. Giới hạn cân nặng theo chiều cao buộc người thi chọn <b>chỗ nào đáng có cơ</b>, thay vì chỗ nào cũng nhồi.' + C('bungto', 'Khi to quá mất dáng') + C('candoi', 'Dáng cổ điển') + '</p>'
    ] },
    ngay: { title: 'Một năm của người thi', t: [
      '<p>Một năm chia làm hai mùa. <b>Mùa xây</b>: ăn đủ, tập nặng, cơ và chút mỡ cùng lên. <b>Mùa gọt</b>: giảm ăn từ từ trong vài tháng để lộ cơ. Lên sân khấu xong, ăn lại bình thường.</p><p>Cơ thể trên sân khấu chỉ tồn tại <b>vài ngày</b>. Đừng lấy nó làm chuẩn cho đời thường.</p>',
      '<p>Người ta bôi sản phẩm nhuộm nâu vì đèn sân khấu làm da sáng bị phẳng, mất bóng đổ giữa các bó cơ. Trước giờ ra, họ bơm cơ nhẹ bằng dây chun ở hậu trường. Tập tạo dáng cũng là tập nặng: giữ mỗi thế mười mấy giây, lặp cả giờ.</p>',
      '<p>Ăn kiêng dài có cái giá đo được. Bốn vận động viên thể hình tự nhiên người Anh được theo dõi tám tháng: giảm trung bình 8,6 kg trước ngày thi, công suất đạp xe tối đa tụt từ 770 xuống 700 W, ba trong bốn người lo âu nhiều hơn. Hai tháng sau thi, phần lớn trở lại như cũ.</p>'
    ] },
    luat: { title: 'Những điều dễ bị loại', t: [
      '<ul><li>Đứng sai thế, hoặc không giữ được khi trọng tài gọi so.</li><li>Trang phục không đúng mẫu.</li><li>Chạm, che người bên cạnh khi đang chấm.</li><li>Dính chất cấm ở giải có kiểm tra doping.</li></ul>',
      '<p>Khoảnh khắc quyết định thường là <b>so sánh</b>: trọng tài gọi vài số ra giữa và bảo “gập hai tay trước”. Ai được gọi ra đầu tiên thường là nhóm tranh hạng cao. Ngồi khán đài, nghe thứ tự gọi số là đoán được một nửa kết quả.' + C('haitay', 'Lệnh đầu tiên') + '</p>',
      '<p>Có hai tổ chức tên gần giống nhau: <b>IFBB</b> (nghiệp dư, gốc châu Âu) và <b>IFBB Pro League</b> (chuyên nghiệp, tổ chức hệ giải dẫn tới Mr. Olympia). Luật, cách tính điểm và mức kiểm tra doping khác nhau. Việt Nam còn dự hệ giải của <b>WBPF</b>. Đọc tin “vô địch thế giới” thì xem của tổ chức nào.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Thế</b> (pose): tư thế gồng để giám khảo xem.</li><li><b>Xô</b>: cơ lưng rộng hai bên sườn, làm nên hình chữ V.</li><li><b>Nét</b>: ít mỡ, thấy rõ cơ.</li></ul>',
      '<ul><li><b>Prejudging</b>: phần chấm so sánh, thường là đêm đầu.</li><li><b>Posedown</b>: tạo dáng tự do cuối chung kết.</li><li><b>Separation</b>: khe tách giữa các bó cơ.</li><li><b>Off-season</b>: mùa xây cơ, không thi.</li></ul>',
      '<ul><li><b>Relative Placement</b>: phá thế bằng điểm bằng cách so từng giám khảo.</li><li><b>Men’s Open, 212</b>: hạng không giới hạn cân và hạng đến 212 pound (khoảng 96 kg).</li><li><b>Callout</b>: lượt gọi ra so sánh.</li><li><b>Pro card</b>: thẻ được thi chuyên nghiệp.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'lan-dau', name: 'Người lần đầu xem', icon: '👀', intro: 'Mười người bóng loáng đứng gồng. Tôi thấy ai cũng to như ai. Nhìn vào đâu bây giờ?', order: ['nhin', 'the', 'cham', 'hang', 'ngay', 'luat', 'thuatngu'],
      notes: { nhin: 'Chọn hai người đứng cạnh nhau, chỉ so eo và chân thôi. Mắt sẽ tự học dần.', cham: 'Nhớ một câu: điểm là thứ hạng, càng ít càng tốt.' } },
    { id: 'giam-khao', name: 'Giám khảo', icon: '📝', intro: 'Tôi không chấm ai khỏe. Tôi phải xếp mười lăm cơ thể vào mười lăm chỗ, không được để hai người bằng nhau.', order: ['cham', 'nhin', 'the', 'luat', 'hang', 'ngay', 'thuatngu'],
      notes: { cham: 'Tôi biết phiếu của mình có thể bị bỏ. Bị bỏ thường xuyên nghĩa là mắt tôi lệch.', the: 'Thế quay lưng là lúc tôi đổi thứ hạng nhiều nhất.' } },
    { id: 'thi-sinh', name: 'Người sắp thi lần đầu', icon: '🩳', intro: 'Còn mười hai tuần. Tôi tập sáu năm rồi mà vẫn chưa biết đứng cho đúng.', order: ['the', 'hang', 'ngay', 'luat', 'nhin', 'cham', 'thuatngu'],
      notes: { the: 'Quay video mỗi tuần. Người mới thường mất hạng vì quên gồng chân.', hang: 'Chọn nội dung hợp khung xương của mình trước, rồi mới tính chuyện thêm cơ.' } },
    { id: 'me', name: 'Mẹ của thí sinh', icon: '🍚', intro: 'Con tôi cân từng miếng ức gà, cáu cả tháng nay. Tôi muốn hiểu nó đang làm gì.', order: ['ngay', 'nhin', 'hang', 'cham', 'the', 'luat', 'thuatngu'],
      notes: { ngay: 'Cáu gắt, lạnh người, mất ngủ là dấu hiệu ăn quá ít. Hỏi con hôm nay ăn gì, đừng hỏi hôm nay nặng bao nhiêu.', luat: 'Giải có kiểm tra doping là một điểm đáng hỏi trước khi con đăng ký.' } },
    { id: 'dieu-khac', name: 'Nhà điêu khắc', icon: '🗿', intro: 'Tôi nặn người bằng đất. Họ nặn người bằng thời gian. Tôi muốn xem họ hiểu tỉ lệ tới đâu.', order: ['nhin', 'hang', 'the', 'ngay', 'cham', 'luat', 'thuatngu'],
      notes: { nhin: 'Khoảng trống giữa cánh tay và eo quan trọng ngang với cánh tay.', the: 'Trọng tâm dồn một chân, hông lệch nhẹ: tượng Hy Lạp đã đứng như vậy từ lâu.' } }
  ],
  close: { title: 'Lời kết: hai điểm ở Las Vegas', verb: 'xem', t: [
    '<p>Dauda đẹp nhất đêm chung kết. Walker tốt đều hai đêm. Luật của giải chọn người thứ hai. Bấm lại bảng điểm, giờ bạn đã biết vì sao số nhỏ hơn lại thắng.' + C('walker', '▸ Bảng điểm') + '</p>',
    '<p>Bạn đã biết bảy thế, ba điều giám khảo tìm, và cách bỏ phiếu lệch. Thử xếp hạng trước khi họ công bố.' + C('walker', '▸ Hai đêm Las Vegas') + '</p>',
    '<p>Mọi môn chấm điểm đều phải trả lời: ta thưởng cho đỉnh cao một lúc, hay cho sự ổn định? Olympia chọn cộng hai đêm, IFBB nghiệp dư chọn bắt đầu lại. Cả hai đều hợp lý, và cả hai đều có một người về nhì không ngủ được.' + C('doiluat', '▸ Thử đổi luật lần nữa') + '</p>'
  ], challenge: [
    '<p>Mở một video chung kết, tắt tiếng, chọn người bạn thấy đẹp nhất ở thế quay lưng. So với kết quả.</p>',
    '<p>Xem lượt gọi so sánh đầu tiên, ghi các số được gọi, đoán ba hạng đầu trước khi công bố.</p>',
    '<p>Tự xếp hạng sáu người ở chung kết, tính tổng chênh lệch với kết quả chính thức. Dưới 6 là mắt bạn đã khá gần giám khảo.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Cơ thể trên sân khấu là trạng thái vài ngày, không phải mức khỏe mạnh để giữ quanh năm.</li><li>Đừng tự cắt nước, dùng thuốc lợi tiểu hay chất tăng cơ để “lên nét”. Đọc bài <a href="the-hinh-sach-va-duong-tat.html">Thể hình sạch và cái giá của đường tắt</a>.</li><li>Lúc nào cũng thấy mình nhỏ, bỏ bữa, bỏ bạn vì tập: nên nói chuyện với bác sĩ hoặc chuyên gia tâm lý.</li></ul>',
  next: [
    ['Classic physique: thời đại của cái eo', 'Vì sao dáng thập niên 1970 quay lại sân khấu.'],
    ['Tập tạo dáng: mười hai tuần trước ngày thi', 'Bảy thế, từng lỗi, từng góc máy.'],
    ['Phạm Văn Mách: hai mươi lăm năm ở hạng nhẹ', 'Từ Yangon 2001 tới Vientiane 2026.']
  ]
};
window.GUIDE.deep = {
  cham: [
    ['Số liệu: Mr. Olympia 2026, hạng mở', '<table class="mini"><tr><th>Vận động viên</th><th>Thứ Sáu</th><th>Thứ Bảy</th><th>Tổng</th><th>Hạng</th></tr><tr><td>Nick Walker</td><td>8</td><td>10</td><td>18</td><td>1</td></tr><tr><td>Samson Dauda</td><td>15</td><td>5</td><td>20</td><td>2</td></tr><tr><td>Derek Lunsford</td><td>9</td><td>15</td><td>24</td><td>3</td></tr><tr><td>Andrew Jacked</td><td>20</td><td>20</td><td>40</td><td>4</td></tr></table><p>5 điểm có vẻ là mức thấp nhất có thể, tức mọi phiếu được tính đều xếp Dauda nhất đêm thứ Bảy. Đây là suy luận từ con số; nguồn không ghi số giám khảo.</p>'],
    ['Cơ chế: bỏ phiếu lệch cứu được bao nhiêu?', '<div class="calc">Chín phiếu: 1, 1, 2, 2, 2, 3, 3, 4, 6. Cộng hết: 24.<br>Bỏ hai cao, hai thấp: 2 + 2 + 2 + 3 + 3 = 12.<br>Giám khảo cho hạng 6 đổi thành hạng 1: cộng hết còn 19 (giảm 5), cách bỏ phiếu còn 10 (giảm 2).</div><p>Thiên vị vẫn có tác dụng, nhưng yếu đi hơn một nửa. Ví dụ giả định.</p>']
  ],
  nhin: [
    ['Tranh luận: to hay đẹp?', '<p class="debate"><b>Phe khối lượng:</b> đây là thể hình, không phải thi người mẫu; nhiều cơ hơn ở cùng độ nét là khó hơn. <b>Phe thẩm mỹ:</b> môn này sinh ra từ lý tưởng tượng cổ điển; eo to và bụng nhô là thất bại, dù nặng bao nhiêu. Các nội dung mới như classic physique là cách hai phe chia nhau sân khấu thay vì cãi tiếp.</p>']
  ],
  hang: [
    ['Lịch sử ít người biết: ông Sherlock Holmes đi chấm thi', '<p>Ngày 14/9/1901, Eugen Sandow tổ chức cuộc thi thể hình lớn đầu tiên ở Royal Albert Hall, London. Sáu mươi người vào vòng cuối, khoảng 15.000 khán giả. Ngồi ghế giám khảo cùng Sandow là nhà điêu khắc Charles Lawes và bác sĩ <b>Arthur Conan Doyle</b>, cha đẻ của Sherlock Holmes. Thông báo của giải viết: giải thưởng không dành cho cơ bắp to nhất, mà cho người phát triển cân đối nhất. Người thắng là William Murray ở Nottingham.</p>'],
    ['Lịch sử: từ 1.000 đô la tới 600.000 đô la', '<p>Mr. Olympia đầu tiên diễn ra ngày 18/9/1965 ở Học viện Âm nhạc Brooklyn, New York; Larry Scott thắng, tiền thưởng ghi lại là 1.000 đô la. Năm 2026, Walker nhận 600.000 đô la. Kỷ lục vẫn là tám lần vô địch, của Lee Haney (1984–1991) và Ronnie Coleman (1998–2005).</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Thể hình chuyên nghiệp có trung tâm ở <b>Mỹ</b>, nơi có Mr. Olympia và hệ thống phòng tập khổng lồ. Ở <b>châu Á</b>, các giải phong trào và nghiệp dư rất đông: Ấn Độ, Thái Lan, Hàn Quốc, Indonesia và Việt Nam đều có đội mạnh.</p><p>Việt Nam giỏi đặc biệt ở <b>hạng nhẹ</b>. Ngày 6/12/2026 ở Vientiane, Phạm Văn Mách, 50 tuổi, cao khoảng 1,58 m, vô địch thế giới hạng 55 kg. Đó là lần thứ tám.</p>',
    '<p>Vì sao châu Á nhiều hạng nhẹ? Vì hệ giải WBPF mở các hạng từ 55 kg, hợp vóc người ở đây, trong khi sân khấu chuyên nghiệp ở Mỹ chuộng hạng không giới hạn. Chi phí vào cuộc cũng thấp: một phòng tập, vài năm kiên trì.</p><p>Năm 2024, Việt Nam lần đầu nhất toàn đoàn giải vô địch thế giới WBPF. Năm 2027, Việt Nam được trao quyền đăng cai giải vô địch châu Á, dự kiến ở Quảng Ninh.</p>',
    '<p>Thể hình không có trong chương trình Olympic. Lý do thường được nêu: chấm bằng mắt, nhiều liên đoàn song song, và lịch sử doping nặng. Môn này vì thế sống bằng hệ giải riêng, khán giả riêng và mạng xã hội, khác hẳn cử tạ, môn anh em đã ở Olympic từ kỳ đầu tiên năm 1896.</p>'
  ],
  events: [
    ['Arnold Classic (Arnold Sports Festival)', '4–7/3/2027, thể hình tối 5 và 6/3', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ; theo dõi Liên đoàn Cử tạ – Thể hình Việt Nam'],
    ['Vô địch thế giới WBPF lần 18', 'cuối năm 2027', 'Thimphu, Bhutan', 'trang và kênh của WBPF'],
    ['Giải vô địch và cúp quốc gia', 'hằng năm', 'Việt Nam, nơi tổ chức đổi theo năm', 'xem tại chỗ; báo thể thao trong nước']
  ]
};
})();
