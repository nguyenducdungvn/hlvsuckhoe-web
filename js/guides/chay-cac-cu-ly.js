/* Nội dung bài "Chạy các cự ly cho người mới: năm phần nghìn giây" – khung ở js/guide.js, minh họa ở stage-chay-cac-cu-ly.js
   Viết 22/12/2026. Kỷ lục theo World Athletics và danh sách kỷ lục Việt Nam tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'chay-cac-cu-ly-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: tám người, mười hai phần trăm giây', t: [
    '<p>Paris, tối 4/8/2024, chung kết 100 mét nam. Tám người về đích gần như cùng lúc. Không ai biết ai thắng, kể cả người thắng. Noah Lyles đi tới vỗ vai Kishane Thompson: chắc là cậu rồi.</p><p>Bảng điện hiện lên: Lyles, <b>9,784 giây</b>. Thompson, <b>9,789</b>.' + C('lyles', 'Xem tấm ảnh đích') + '</p>',
    '<p>Người về thứ tám chạy 9,91 giây. Ở nhiều kỳ Olympic trước, thành tích ấy có huy chương. Tối đó là hạng cuối. Còn Lyles thì ở mốc 30 mét đang đứng chót.' + C('lyles', 'Tám thân người') + '</p>',
    '<p>Đứng chót ở 30 mét mà thắng ở 100 mét, vậy anh ấy tăng tốc ở cuối? Không. Không ai tăng tốc ở cuối 100 mét cả. Bài này bắt đầu từ sự hiểu lầm đó, rồi đi dần tới 10.000 mét.' + C('100', 'Chạy 100 mét') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ai cũng từng chơi môn này', t: [
    '<p>Bạn đã chạy đua trước khi biết đọc. Không môn nào gần gũi hơn. Vì vậy ai cũng hiểu được người vừa về đích <b>nhanh tới mức nào</b>, bằng chính cái chân của mình.' + C('nguoi', 'Đặt mình cạnh nhà vô địch') + '</p>',
    '<p>Mỗi cự ly một gương mặt. 100 mét thì bình thản, má rung lên. 400 mét là gương mặt của người đang chìm. 1500 mét là gương mặt đang tính toán.' + C('400', 'Vòng sân đau nhất') + '</p>',
    '<p>Khẩu hiệu “nhanh hơn, cao hơn, mạnh hơn” nghe như nói về cơ bắp. Nhưng xem kỹ thì cái đẹp ở đường chạy là sự <b>thả lỏng</b>: cùng tốc độ, người giỏi trông như ít cố hơn. Hàm không nghiến, vai không gồng.' + C('800', 'Hai vòng sân') + '</p>'
  ] },
  blocks: {
    culy: { title: 'Từ 100 tới 10.000 mét', t: [
      '<ul><li><b>100, 200, 400 m</b>: chạy nước rút, mỗi người một ô riêng.' + C('100', '100') + C('200', '200') + C('400', '400') + '</li><li><b>800, 1500 m</b>: cự ly trung bình.' + C('800', '800') + C('1500', '1500') + '</li><li><b>5000, 10.000 m</b>: cự ly dài, 12 vòng rưỡi và 25 vòng.' + C('5000', '5000') + C('10000', '10.000') + '</li></ul>',
      '<p>Sân tiêu chuẩn một vòng 400 mét ở ô trong cùng. Vì ô ngoài dài hơn, vạch xuất phát phải xếp <b>lệch bậc thang</b>. Người đứng trước không hề được lợi.' + C('lech', 'Vì sao đứng lệch') + '</p>',
      '<p>Từ 800 m trở lên, người ta được chạy vào ô trong, và chiến thuật xuất hiện: núp sau người khác đỡ gió, chọn lúc bứt. Đứng ở ô hai suốt một khúc cua là chạy thêm gần bốn mét.' + C('800', '800 mét') + C('1500', '1500 mét') + '</p>'
    ] },
    nhipdo: { title: 'Ba đoạn của một cú nước rút', t: [
      '<p>100 mét có ba đoạn: <b>lao ra</b>, <b>nhanh nhất</b> ở khoảng 50 – 70 mét, rồi <b>chậm dần</b>. Ai cũng chậm dần. Người trông như tăng tốc là người chậm lại ít nhất.' + C('100', 'Nhìn đồ thị') + '</p>',
      '<p>Đường 400 mét chạy gần hết sức từ đầu, nên 100 mét cuối ai cũng chậm hẳn đi. Vì vậy người ta gọi nó là cú nước rút dài nhất và đau nhất.' + C('400', '400 mét') + '</p>',
      '<p>Từ 1500 mét trở lên, kỷ lục thường đến khi chạy <b>đều</b>, hoặc nửa sau nhanh hơn chút ít. Ở giải vô địch thì khác: cả đoàn chạy chậm rồi vòng cuối bung hết. Cùng cự ly mà là hai môn khác nhau.' + C('5000', '5000 mét') + '</p>'
    ] },
    luat: { title: 'Luật: xuất phát, ô chạy, vạch đích', t: [
      '<ul><li>Chạy trước tiếng súng một lần: <b>bị loại ngay</b>.' + C('phamquy', 'Phạm quy') + '</li><li>Về đích tính bằng <b>thân người</b>, không tính đầu hay tay.</li><li>Giẫm sang ô bên trong ở khúc cua có thể bị loại.</li></ul>',
      '<p>Máy đo cả phản xạ: rời bàn đạp <b>dưới 0,1 giây</b> sau tiếng súng cũng là phạm quy, vì người ta cho rằng tai người không nghe nhanh thế được.' + C('phamquy', 'Dưới 0,1 giây') + '</p>',
      '<p>Gió thổi xuôi quá <b>2 m/s</b> thì thành tích vẫn tính hạng nhưng không được công nhận kỷ lục, áp dụng cho 100, 200 mét. Ảnh đích hiện đại chụp hàng nghìn vạch mỗi giây, nhờ vậy mới có con số 9,784 và 9,789.' + C('lyles', 'Ảnh đích') + '</p>'
    ] },
    tiepsuc: { title: 'Tiếp sức', t: [
      '<p>Bốn người, một chiếc gậy. Phải trao gậy <b>trong vùng 30 mét</b>. Người sau chạy trước khi nhận, không quay lại nhìn, chỉ xòe tay ra sau.' + C('tiepsuc', 'Trao gậy') + '</p>',
      '<p>Kỷ lục 4×100 mét nam là 36,84 giây, trung bình 9,21 giây mỗi người, nhanh hơn kỷ lục 100 mét. Không phải họ nhanh hơn: ba người sau được lấy đà.' + C('tiepsuc', 'Lấy đà') + '</p>',
      '<p>Đội có bốn người chậm hơn vẫn có thể thắng nhờ gậy không giảm tốc. Mỹ là nước mạnh nhất về tốc độ mà nhiều lần rơi gậy ở Olympic. Nhật từng có huy chương bạc dù không người nào chạy dưới 10 giây.' + C('tiepsuc', 'Tốc độ của cây gậy') + '</p>'
    ] },
    kyluc: { title: 'Người Việt nhanh tới đâu', t: [
      '<p>Kỷ lục 100 mét nam Việt Nam là <b>10,35 giây</b> của Ngần Ngọc Nghĩa, nữ <b>11,34</b> của Vũ Thị Hương. Nguyễn Thị Oanh thắng 5000 mét ở <b>năm kỳ SEA Games liền</b>.</p><p>Còn bạn?' + C('nguoi', 'Ba người cùng chạy') + '</p>',
      '<table class="mini"><tr><th></th><th>Thế giới, nam</th><th>Việt Nam, nam</th></tr><tr><td>100 m</td><td>9,58</td><td>10,35</td></tr><tr><td>400 m</td><td>43,03</td><td>45,50</td></tr><tr><td>800 m</td><td>1:40,91</td><td>1:48,97</td></tr><tr><td>1500 m</td><td>3:26,00</td><td>3:45,31</td></tr><tr><td>5000 m</td><td>12:35,36</td><td>14:04,82</td></tr></table><p>Cột 400 mét là của Tạ Ngọc Tưởng, lập tháng 7/2026.' + C('400', '400 mét') + '</p>',
      '<table class="mini"><tr><th></th><th>Thế giới, nữ</th><th>Việt Nam, nữ</th></tr><tr><td>100 m</td><td>10,49</td><td>11,34</td></tr><tr><td>400 m</td><td>47,60</td><td>51,83</td></tr><tr><td>800 m</td><td>1:53,28</td><td>2:00,91</td></tr><tr><td>1500 m</td><td>3:48,68</td><td>4:09,58</td></tr><tr><td>5000 m</td><td>13:58,06</td><td>15:53,48</td></tr></table><p>Vài kỷ lục nữ thế giới có từ thập niên 1980, thời kiểm tra doping còn lỏng, và nhiều người nghi ngờ. Chúng vẫn nằm trong sách.</p>'
    ] },
    thu: { title: 'Muốn bắt đầu chạy: tám tuần', t: [
      '<p>Quy tắc vàng: chạy chậm tới mức <b>vẫn nói chuyện được</b>. Tuần ba buổi, cách ngày.</p><table class="mini"><tr><th>Tuần</th><th>Mỗi buổi</th></tr><tr><td>1 – 2</td><td>chạy 1 phút, đi bộ 2 phút, lặp 8 lần</td></tr><tr><td>3 – 4</td><td>chạy 2, đi 2, lặp 7 lần</td></tr><tr><td>5 – 6</td><td>chạy 5, đi 2, lặp 4 lần</td></tr><tr><td>7</td><td>chạy 10, đi 2, lặp 2 – 3 lần</td></tr><tr><td>8</td><td>chạy liền 20 – 25 phút</td></tr></table>',
      '<p>Đau hay mệt? Mệt thì đi bộ. Đau một chỗ, đau tăng dần, đau cả khi nghỉ thì dừng vài ngày. Lặp lại một tuần không phải là thất bại. Giày vừa chân, thấy êm là đủ, không cần đôi đắt nhất.' + C('nguoi', 'Tốc độ của người tập') + '</p>',
      '<p>Một tổng hợp nghiên cứu (Videbæk, 2015) thấy người mới chạy bị chấn thương khoảng <b>17,8 lần trên 1000 giờ</b>, người chạy thường xuyên 7,7. Lý do hay được nhắc là gân và xương thích nghi chậm hơn tim phổi: sau một tháng thấy khỏe, nhưng ống chân chưa kịp. Đó là lúc cần giữ mình lại nhất.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Ô chạy</b>: làn riêng, rộng 1,22 m.</li><li><b>Bàn đạp</b>: chỗ tì chân lúc xuất phát.</li><li><b>Pace</b>: số phút cho mỗi cây số.</li></ul>',
      '<ul><li><b>PB, SB</b>: thành tích tốt nhất đời, tốt nhất năm.</li><li><b>Thỏ</b>: người dẫn tốc thuê, bỏ cuộc giữa chừng.</li><li><b>FS</b>: phạm quy xuất phát.' + C('phamquy', 'Xem') + '</li></ul>',
      '<ul><li><b>Negative split</b>: nửa sau nhanh hơn nửa đầu.</li><li><b>Ngưỡng lactate</b>: tốc độ mà vượt qua thì mỏi tăng vọt.</li><li><b>VO₂max</b>: lượng oxy tối đa cơ thể dùng được.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem mỗi bốn năm', icon: '📺', intro: 'Mười giây là hết. Tôi vừa cúi nhặt điều khiển.', order: ['nhipdo', 'culy', 'luat', 'tiepsuc', 'kyluc', 'thu', 'thuatngu'],
      notes: { nhipdo: 'Xem lại bản quay chậm, nhìn từ mét 60. Ai còn thả lỏng hàm thì người đó thắng.', culy: 'Ở 1500 mét đừng nhìn người dẫn đầu. Nhìn người đang đứng thứ ba, sát mép ngoài.' } },
    { id: 'nguoi-moi', name: 'Người chưa chạy bao giờ', icon: '👟', intro: 'Tôi chạy tới cột đèn thứ hai thì thở như bễ.', order: ['thu', 'nhipdo', 'culy', 'kyluc', 'luat', 'tiepsuc', 'thuatngu'],
      notes: { thu: 'Bạn không yếu, bạn chạy quá nhanh. Chậm lại tới mức thấy hơi ngượng là đúng tốc độ.', nhipdo: 'Người mới chạy 5 km y như chạy 100 mét: lao ra rồi tắt. Lao chậm lại.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🏃', intro: 'Bốn năm tập để có mười giây. Tôi không tiếc giây nào.', order: ['nhipdo', 'luat', 'tiepsuc', 'culy', 'kyluc', 'thu', 'thuatngu'],
      notes: { luat: 'Nghe súng, đừng đoán súng. Đoán đúng được một phần trăm giây, đoán sai mất cả mùa.', tiepsuc: 'Tôi chạy khi người trước giẫm lên vạch dấu. Không nhìn mặt, chỉ nhìn vạch.' } },
    { id: 'giao-vien', name: 'Thầy giáo thể dục', icon: '🧑‍🏫', intro: 'Cả lớp ghét bài chạy bền. Tại tôi, không phải tại chúng nó.', order: ['tiepsuc', 'thu', 'culy', 'nhipdo', 'luat', 'kyluc', 'thuatngu'],
      notes: { tiepsuc: 'Muốn cả lớp thích chạy thì đừng bắt chạy vòng tròn. Chia đội, đưa một cây gậy.', thu: 'Chấm theo mức tiến bộ của từng em, đừng chấm theo đồng hồ của em nhanh nhất.' } },
    { id: 'nha-khoa-hoc', name: 'Nhà sinh lý học', icon: '🔬', intro: 'Mỗi cự ly là một câu hỏi: đốt gì, trong bao lâu.', order: ['culy', 'nhipdo', 'thu', 'kyluc', 'tiepsuc', 'luat', 'thuatngu'],
      notes: { culy: '100 mét gần như không cần thở. 800 mét thì đã hơn nửa năng lượng đến từ oxy.', kyluc: 'Nữ chậm hơn nam khoảng 10 – 12% ở hầu hết cự ly. Khoảng cách ấy gần như không đổi mấy chục năm nay.' } }
  ],
  close: { title: 'Lời kết: trở lại vạch đích Paris', verb: 'xem', t: [
    '<p>Lyles bị hen suyễn từ nhỏ. Sau khi thắng, anh viết rằng mình có hen, dị ứng, chứng khó đọc, lo âu, trầm cảm, nhưng những thứ đó không quyết định anh là ai.' + C('lyles', '▸ Xem lại ảnh đích') + '</p>',
    '<p>Nhìn lại tám thân người, rồi nhìn đồ thị 100 mét. Giờ bạn biết Lyles không tăng tốc: anh chậm lại ít hơn bảy người kia.' + C('100', '▸ Đồ thị') + C('lyles', '▸ Vạch đích') + '</p>',
    '<p>Từ 100 tới 10.000 mét, câu hỏi luôn là một: có chừng này sức, tiêu thế nào cho vừa hết đúng lúc chạm vạch. Bạn tập chạy tám tuần ngoài công viên cũng đang giải đúng bài toán ấy.' + C('10000', '▸ Hai mươi lăm vòng') + '</p>'
  ], challenge: [
    '<p>Bấm giờ chạy 100 mét của bạn (khởi động kỹ trước). Lấy tốc độ ấy, bạn cách nhà vô địch bao nhiêu mét khi anh ta về đích?</p>',
    '<p>Chạy hai lần 1 km: lần một xuất phát nhanh, lần hai chạy đều. Nghỉ 15 phút ở giữa. Lần nào dễ chịu hơn?</p>',
    '<p>Lấy giờ từng 1000 mét của một chung kết 10.000 mét. Vòng cuối nhanh hơn trung bình bao nhiêu phần trăm?</p>'
  ] },
  warn: '<p><b>Trước khi chạy</b></p><ul><li>Có bệnh tim, từng ngất, đau ngực khi gắng sức, hoặc trên 45 tuổi đã lâu không vận động: đi khám trước.</li><li>Đang chạy mà đau ngực, hồi hộp, choáng: dừng ngay, ngồi xuống, gọi người. Không đỡ thì gọi 115.</li><li>Trời nóng ẩm: chạy sáng sớm, mang nước. Lơ mơ, ngừng đổ mồ hôi, người nóng ran là sốc nhiệt: làm mát ngay và gọi 115.</li><li>Khởi động 10 phút trước mọi bài chạy nhanh, bắp đùi sau dễ rách nhất.</li></ul>',
  next: [
    ['Marathon và các cự ly đường dài', 'Từ 5 km tới 100 km, chạy ngoài phố.'],
    ['Chạy vượt rào', 'Ba bước giữa hai rào, không được thêm bước thứ tư.'],
    ['Chọn giày chạy', 'Nghiên cứu nói gì, người bán nói gì.']
  ]
};
window.GUIDE.deep = {
  culy: [
    ['Cơ chế: vạch xuất phát lệch bao nhiêu', '<div class="calc">Mỗi ô rộng 1,22 m. Một vòng có hai nửa hình tròn, tức một hình tròn đủ.<br>Ô kế bên dài thêm: 2 × 3,1416 × 1,22 ≈ 7,67 m.<br>Ô 8 so với ô 1: hơn 53 m trên một vòng.</div><p>Ô 2 thực tế lệch 7,04 m, vì người chạy ô 1 được đo cách mép 30 cm còn các ô khác 20 cm.</p>'],
    ['Số liệu: năng lượng đến từ oxy', '<table class="mini"><tr><th>Cự ly</th><th>Phần từ oxy, khoảng</th></tr><tr><td>100 m</td><td>10 – 20%</td></tr><tr><td>400 m</td><td>40 – 45%</td></tr><tr><td>800 m</td><td>60 – 70%</td></tr><tr><td>1500 m</td><td>75 – 85%</td></tr><tr><td>5000 m trở lên</td><td>trên 90%</td></tr></table><p>Các nghiên cứu đo ra số khác nhau, bảng này ghi khoảng thường gặp.</p>']
  ],
  luat: [
    ['Tranh luận: một lần phạm quy là loại?', '<p class="debate"><b>Phía giữ:</b> trước đây ai cũng được thử một lần, nên người ta cố tình đoán súng, cuộc đua bị hoãn mãi. <b>Phía đổi:</b> năm 2011 Usain Bolt bị loại khỏi chung kết 100 mét thế giới vì một cái nhích; khán giả mất người họ tới xem. Và mốc 0,1 giây cũng bị nghi ngờ: vài thí nghiệm đo được phản xạ nhanh hơn thế.</p>']
  ],
  kyluc: [
    ['Lịch sử: Jesse Owens đào hố', '<p>Trước khi có bàn đạp, người chạy mang xẻng nhỏ ra sân đào hai cái hố để tì chân. Jesse Owens chạy 10,3 giây ở Berlin 1936 trên đường xỉ than, từ hai cái hố như vậy. Đem ông lên đường nhựa hôm nay, với giày hôm nay, khoảng cách với hiện tại chắc nhỏ hơn con số trên giấy nhiều.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Nước rút: <b>Mỹ, Jamaica</b>, gần đây thêm Botswana. Đường dài: <b>Kenya, Ethiopia, Uganda</b>. Cự ly trung bình thì châu Âu đang trở lại với Na Uy, Anh.</p><p>Ở <b>Việt Nam</b>, điền kinh là môn mang về nhiều huy chương SEA Games nhất nhì. Sân Mỹ Đình có giải quốc gia hằng năm, vé rẻ hoặc tự do.</p>',
    '<p>Diamond League là loạt giải hằng năm, từ khoảng tháng 5 tới đầu tháng 9, mỗi buổi gói trong hai giờ, rất hợp để bắt đầu xem. Muốn tự chạy, gần như tỉnh nào cũng có nhóm chạy bộ ở công viên.</p>',
    '<p>Vì sao Iten ở Kenya hay Bekoji ở Ethiopia sinh ra nhiều nhà vô địch? Độ cao, dáng người, chạy từ nhỏ, và cả một nền kinh tế quanh việc chạy. Chưa ai tìm được “gen chạy bộ” giải thích đủ. Có lẽ phần lớn là vì ở đó, đứa trẻ nào cũng biết một người hàng xóm từng vô địch thế giới.</p>'
  ],
  events: [
    ['Diamond League', 'tháng 5 – 9/2027', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân xem trực tiếp'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
