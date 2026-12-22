/* Nội dung bài "Nhảy dây cho người mới: 238 lần trong 30 giây" – khung ở js/guide.js, minh họa ở stage-nhay-day.js
   Viết 22/12/2026. Kỷ lục theo Liên đoàn nhảy dây quốc tế IJRU; năng lượng theo nghiên cứu 1980 trên 30 người (PubMed 7421480). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-day-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đều', 'Chuyên sâu'],
  open: { title: 'Mở đầu: 238 lần trong 30 giây', t: [
    '<p>Kawasaki, Nhật Bản, hè 2025, giải nhảy dây thế giới. Cen Xiaolin, Trung Quốc, bắt đầu chạy tại chỗ với một sợi cáp mảnh. Ba mươi giây sau: <b>238 lần</b>. Gần tám lần mỗi giây.' + C('cen', 'Xem đôi chân ấy') + '</p><p>Mắt thường không thấy sợi dây. Chỉ nghe tiếng rít.</p>',
    '<p>Trọng tài không ai đếm nổi hai chân. Họ chỉ đếm <b>chân phải</b>, được 119, rồi nhân đôi.' + C('cen', 'Đếm thử') + '</p>',
    '<p>Còn sợi dây trong góc nhà bạn đang dùng để buộc thùng giấy. Nó rẻ hơn mọi máy tập, chiếm chỗ bằng một chiếc dép, và làm bạn thở dốc trong 60 giây. Bài này dạy hai điều: nhảy cho đúng, và nhảy cho <b>êm</b>.' + C('don', 'Bắt đầu') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng dây chạm đất', t: [
    '<p>Tạch, tạch, tạch. Khi đã vào nhịp, bạn không còn nghĩ tới chân nữa. Trẻ con ở đâu cũng hát theo tiếng ấy, mỗi nước một bài.' + C('don', 'Nghe bằng mắt') + '</p>',
    '<p>Hai người quay hai sợi dây ngược chiều, một người lao vào giữa. Đó là <b>double dutch</b>, lớn lên trên vỉa hè New York. Người nhảy giỏi vừa nhảy vừa chống tay, lộn, xoạc.</p>',
    '<p>Ở giải lớn, bài tự do có nhạc: dây bắt chéo, thả tay cầm bay lên rồi chụp lại, nhảy trên hai tay. Nhưng tôi vẫn thích nhất cảnh sáng sớm ở sân chung cư, một người tập một mình, dây chạm nền đều như tiếng đồng hồ.' + C('luan', 'Đổi chân') + '</p>'
  ] },
  blocks: {
    day: { title: 'Chọn dây và đo dây', t: [
      '<p>Giẫm một chân lên giữa dây, kéo hai tay cầm lên. Tới khoảng <b>nách</b> là vừa.' + C('vua', 'Dây vừa') + '</p><p>Ngắn quá thì vướng mũi giày, dài quá thì nảy lung tung.' + C('ngan', 'Ngắn') + C('dai', 'Dài') + '</p>',
      '<ul><li><b>Dây hạt nhựa</b>: nặng vừa, nghe rõ nhịp. Hợp nhất cho người mới.</li><li><b>Dây PVC</b>: đa năng.</li><li><b>Dây cáp</b>: rất nhanh, quất vào chân rất đau. Để sau.</li></ul>',
      '<p>Dây nặng quay chậm nên dễ cảm nhịp; dây nhẹ quay nhanh nhưng dễ mất dáng. Giỏi dần thì cắt ngắn dần, vì vòng quay nhỏ hơn thì cổ tay đỡ việc hơn.' + C('vua', 'Xem lại') + '</p>'
    ] },
    dang: { title: 'Dáng: cổ tay quay, chân chỉ hé', t: [
      '<ul><li>Khuỷu tay sát hông. Chỉ <b>cổ tay</b> quay.' + C('don', 'Xem') + '</li><li>Nhảy thấp, vài phân thôi.' + C('thap', 'Nhảy thấp') + '</li><li>Đáp bằng nửa bàn chân trước, gối mềm.</li><li>Mắt nhìn thẳng.</li></ul>',
      '<p>Lỗi lớn nhất là <b>nhảy cao</b>. Sợ dây nên nhảy cho chắc, thế là đáp nặng, mệt gấp đôi.' + C('cao', 'Xem lực đáp') + '</p><p>Lỗi thứ hai: co chân ra sau. Nhìn thì nhẹ nhàng, thật ra chỉ thêm việc.</p>',
      '<p>Lực đáp phụ thuộc thời gian chân ở trên không so với thời gian chạm đất. Bay lâu, chạm ngắn thì đỉnh lực vọt lên. Nhảy nhanh hơn một chút thường lại <b>êm hơn</b>, vì không kịp bay cao.' + C('cao', 'So cao') + C('thap', 'với thấp') + '</p>'
    ] },
    kieu: { title: 'Từ nhảy đơn tới nhảy kép', t: [
      '<p>Học theo thứ tự:</p><ol><li><b>Nhảy đơn</b>, hai chân cùng lúc.' + C('don', 'Xem') + '</li><li><b>Chạy tại chỗ</b>, đổi chân.' + C('luan', 'Xem') + '</li><li><b>Nhảy kép</b>, dây qua hai vòng.' + C('kep', 'Xem') + '</li></ol>',
      '<p>Trước khi đụng tới nhảy kép, hãy nhảy đơn được <b>100 cái liền</b> không vướng. Nhảy kép không cần nhảy thật cao. Cần quay cổ tay thật gọn, đúng lúc vừa rời đất.' + C('kep', 'Xem cổ tay') + '</p>',
      '<p>Kỷ lục nhảy <b>ba vòng</b> liên tiếp là 801 cú, của Minjae Kim, Hàn Quốc, năm 2026. Nội dung ba phút: Yongwen Sun, 590 lần chân phải, tức 1.180 lần nhảy. Người ta thở kiểu gì trong ba phút ấy thì tôi chưa hỏi được.' + C('luan', 'Nhịp chạy') + '</p>'
    ] },
    loi: { title: 'Tập nặng tới đâu', t: [
      '<p>Nhảy dây ở nhịp bình thường nặng cỡ <b>chạy bộ khá nhanh</b>. Vì vậy người mới chỉ cần 20 giây nhảy, 40 giây nghỉ, làm tám lần. Tám phút là đủ mệt.</p>',
      '<p>Một nghiên cứu nhỏ năm 1980 cho 30 người nhảy 125 đến 145 lần mỗi phút: mức vận động khoảng <b>11,7 đến 12,5 MET</b>, tức gần mười hai lần lúc ngồi yên, nhịp tim quanh 176. Điều hay là nhảy nhanh hơn trong khoảng ấy không tốn thêm bao nhiêu.</p>',
      '<p>Hệ quả: nhảy dây <b>khó tập nhẹ</b>. Chậm quá thì dây rơi, mà đủ nhanh thì đã nặng rồi. Muốn tập lâu thì chia nhỏ và nghỉ, đừng cố nhảy chậm. Ai muốn tập nhẹ nhàng, đều đặn thì đi bộ nhanh hoặc đạp xe dễ điều chỉnh hơn.' + C('don', 'Nhịp 120') + '</p>'
    ] },
    giaotrinh: { title: 'Bốn tuần đầu', t: [
      '<table class="mini"><tr><th>Tuần</th><th>Nhảy</th><th>Nghỉ</th><th>Số lần</th></tr><tr><td>1</td><td>20 giây</td><td>40 giây</td><td>8</td></tr><tr><td>2</td><td>30 giây</td><td>30 giây</td><td>8</td></tr><tr><td>3</td><td>40 giây</td><td>20 giây</td><td>8</td></tr><tr><td>4</td><td>60 giây</td><td>30 giây</td><td>8</td></tr></table><p>Tuần ba buổi, cách ngày.</p>',
      '<p>Khởi động năm phút: xoay cổ chân, nhón gót 20 cái, nhảy không dây 30 giây. Tập xong kéo giãn bắp chân. Ống chân hoặc gót đau thì <b>lùi một tuần</b>, đừng cố cho đủ lịch.</p>',
      '<p>Bảng trên là gợi ý của tôi, không phải phác đồ. Nguyên tắc đằng sau: tim phổi quen trong vài tuần, còn gân và xương chậm hơn nhiều. Bạn thấy khỏe không có nghĩa là gân gót đã sẵn sàng.' + C('thap', 'Giữ nhảy thấp') + '</p>'
    ] },
    thi: { title: 'Thi nhảy dây là thi gì', t: [
      '<ul><li><b>Tốc độ</b>: 30 giây hoặc 3 phút, đếm số lần.' + C('cen', 'Xem') + '</li><li><b>Tự do</b>: một bài có nhạc.</li><li><b>Double dutch</b>: hai dây, nhiều người.</li></ul>',
      '<p>Kỷ lục 30 giây: nam 119 lần chân phải, nữ 111. Ở nội dung bốn người nối nhau, mỗi người 30 giây với hai dây, đội Hồng Kông đạt 485 lần năm 2026.</p>',
      '<p>Dây thi tốc độ là cáp thép mảnh, tay cầm có vòng bi, dây ngắn tới mức gần chạm tóc. Người thi cúi người, tay để thấp, chân chỉ hé khỏi sàn. Trông không đẹp, nhưng không thừa một li nào.' + C('luan', 'Nhìn chân') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Nhảy đơn</b>: một cú, một vòng dây.' + C('don', 'Xem') + '</li><li><b>Nhảy kép</b>: một cú, hai vòng.' + C('kep', 'Xem') + '</li><li><b>Hiệp</b>: một lượt nhảy rồi nghỉ.</li></ul>',
      '<ul><li><b>Boxer step</b>: nhún đổi trọng tâm như võ sĩ.</li><li><b>Criss-cross</b>: bắt chéo tay.</li><li><b>Alternate step</b>: chạy đổi chân.' + C('luan', 'Xem') + '</li><li><b>MET</b>: bao nhiêu lần so với ngồi yên.</li></ul>',
      '<ul><li><b>Triple under</b>: ba vòng một cú.</li><li><b>Release</b>: thả tay cầm rồi chụp lại.</li><li><b>Double dutch</b>: hai dây ngược chiều.</li><li><b>False start</b>: xuất phát sớm, bị trừ điểm.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới tập', icon: '🪢', intro: 'Lần cuối tôi nhảy dây là lớp ba. Dây còn đó, đầu gối thì khác.', order: ['day', 'dang', 'giaotrinh', 'kieu', 'loi', 'thi', 'thuatngu'],
      notes: { day: 'Hai phút đo dây đỡ được hai tuần vướng chân.', dang: 'Nghe tiếng chân. Hàng xóm tầng dưới cũng đang nghe.' } },
    { id: 'giam-can', name: 'Người muốn giảm cân', icon: '⚖️', intro: 'Mạng bảo mười phút nhảy dây bằng nửa tiếng chạy. Tôi muốn tin lắm.', order: ['loi', 'giaotrinh', 'dang', 'day', 'kieu', 'thi', 'thuatngu'],
      notes: { loi: 'Nó bằng chạy nhanh cùng thời gian, không có phép màu. Cái được là không cần ra khỏi nhà.', giaotrinh: 'Nặng cân thì xen kẽ: một buổi nhảy, hai buổi đi bộ.' } },
    { id: 'van-dong-vien', name: 'Người chơi môn khác', icon: '🥊', intro: 'Võ sĩ nào cũng nhảy dây. Tôi chơi cầu lông thì có nên không?', order: ['kieu', 'loi', 'dang', 'giaotrinh', 'thi', 'day', 'thuatngu'],
      notes: { kieu: 'Đổi chân và nhảy kép dạy bàn chân rời đất nhanh. Dùng được ở mọi sân.', loi: 'Năm phút khởi động là đủ. Đừng để dành hết sức cho sợi dây.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👧', intro: 'Bài kiểm tra thể dục tuần sau. Con nói “dễ lắm”. Con vừa vướng cái thứ hai.', order: ['day', 'kieu', 'dang', 'thi', 'giaotrinh', 'loi', 'thuatngu'],
      notes: { day: 'Con lớn nhanh hơn sợi dây. Đo lại mỗi năm.', kieu: 'Chưa nhảy được thì tập quay dây một tay bên hông và nhảy theo tiếng chạm đất.' } },
    { id: 'lon-tuoi', name: 'Người ngoài 50', icon: '🦵', intro: 'Tôi hỏi đầu gối trước. Nó bảo để nó nghĩ đã.', order: ['dang', 'loi', 'giaotrinh', 'day', 'kieu', 'thi', 'thuatngu'],
      notes: { dang: 'Nhún gót không rời đất, tay quay dây tưởng tượng: tập vậy cũng đã là tập.', loi: 'Có bệnh tim, huyết áp hoặc đau khớp thì hỏi bác sĩ trước.' } }
  ],
  close: { title: 'Lời kết: trở lại Kawasaki', verb: 'nhảy', t: [
    '<p>Xem lại 30 giây ấy. Nhìn bàn chân: chúng gần như không rời sàn.' + C('cen', '▸ 238 lần') + '</p>',
    '<p>Người nhanh nhất thế giới cũng là người <b>nhảy thấp</b> nhất phòng. Bài học của ngày đầu và bài học của nhà vô địch là một.' + C('thap', '▸ Nhảy thấp') + '</p>',
    '<p>Bạn không cần 238. Mười cái liền hôm nay, mười lăm cái ngày mai. Sợi dây có cái hay là nó không khen cũng không chê, chỉ vướng vào chân bạn rồi nằm im chờ lần sau.' + C('don', '▸ Bắt đầu lại') + '</p>'
  ], challenge: [
    '<p>Trên hình, đổi nhảy cao sang nhảy thấp. Lực đáp giảm từ bao nhiêu xuống bao nhiêu lần cân nặng?</p>',
    '<p>Nhảy thật 30 giây, đếm số lần. Nhân bốn rồi so với 238.</p>',
    '<p>Nhảy đơn 100 cái liền không vướng, mỗi cú đáp êm tới mức người ngồi cạnh không ngẩng lên. Quay phim lại để kiểm tra độ cao.</p>'
  ] },
  warn: '<p><b>Trước khi nhảy</b></p><ul><li>Chọn sàn hơi đàn hồi: sàn gỗ, thảm mỏng, sân nhựa. Tránh xi măng cứng và nền trơn ướt.</li><li>Đi giày có đệm phía trước. Trần nhà và quạt trần phải cao hơn dây.</li><li>Có bệnh tim, tăng huyết áp chưa ổn, đau khớp gối, mới sinh hoặc đang mang thai: hỏi bác sĩ trước.</li><li>Đau ngực, choáng, khó thở bất thường thì dừng ngay và gọi người giúp. Cấp cứu: <b>115</b>.</li></ul>',
  next: [
    ['Double dutch cho cả xóm', 'Hai dây, ba người, một bài hát.'],
    ['Bắt chéo tay', 'Trò trông khó mà học trong một buổi chiều.'],
    ['Gân gót và ống chân', 'Vì sao nó đau sau hai tuần, và phải làm gì.']
  ]
};
window.GUIDE.deep = {
  dang: [
    ['Cơ chế: vì sao nhảy cao thì nặng', '<div class="calc">lực trung bình khi chạm đất = cân nặng × (cả nhịp ÷ thời gian chạm)<br>giả định nhịp 0,50 giây<br>nhảy thấp: chạm 0,28 giây → 1,8 lần cân nặng<br>nhảy cao: chạm 0,15 giây → 3,3 lần cân nặng</div><p>Đây là lực <b>trung bình</b>, đỉnh còn cao hơn. Con số thời gian là giả định để thấy chiều thay đổi.</p>']
  ],
  loi: [
    ['Số liệu: so mức nặng', '<table class="mini"><tr><th>Việc</th><th>MET, xấp xỉ</th></tr><tr><td>Ngồi yên</td><td>1</td></tr><tr><td>Đi bộ nhanh</td><td>4 – 5</td></tr><tr><td>Chạy 8 km/giờ</td><td>khoảng 8</td></tr><tr><td>Nhảy dây 125 – 145 lần/phút</td><td>11,7 – 12,5</td></tr></table><p>Dòng cuối là của nghiên cứu 1980 trên 30 người. Các dòng còn lại là mức thường dùng trong bảng tra hoạt động.</p>'],
    ['Tranh luận: mười phút bằng nửa giờ chạy?', '<p class="debate"><b>Phía quảng cáo:</b> một nghiên cứu cũ thấy mười phút nhảy dây mỗi ngày cải thiện tim phổi tương tự nửa giờ chạy chậm. <b>Phía thận trọng:</b> thử nghiệm ấy nhỏ, so với chạy <i>chậm</i>, và năng lượng tiêu hao thì không thể bằng nhau. Nói gọn: nhảy dây hiệu quả vì nó <b>nặng</b>, không phải vì nó thần kỳ.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Trung Quốc, Hồng Kông, Nhật Bản, Hàn Quốc</b>, rồi Mỹ và Bỉ. Ở Trung Quốc, nhảy dây nằm trong bài kiểm tra thể lực ở trường, nên người giỏi nhiều vô kể.</p><p><b>Việt Nam</b>: có trong giờ thể dục và hội thao trường. Tôi chưa tìm thấy giải vô địch quốc gia nào.</p>',
    '<p>Môn này chưa có ở Olympic. Liên đoàn nhảy dây quốc tế (IJRU) tổ chức giải thế giới hai năm một lần, có cả bảng cho lứa trẻ.</p>',
    '<p>Muốn xem ngắn: nội dung 30 giây, hết nhanh hơn một quảng cáo. Muốn xem đẹp: chung kết double dutch tự do. Xem chậm lại một nửa mới thấy họ làm gì.</p>'
  ],
  events: [
    ['Giải nhảy dây thế giới 2027', '27/6 – 4/7/2027', 'Oslofjord, Na Uy', 'kênh YouTube của IJRU'],
    ['Các giải châu lục', 'xen giữa các năm', 'châu Á, châu Âu, châu Mỹ', 'kênh YouTube của liên đoàn từng châu'],
    ['Hội thao, hội khỏe trường', 'theo năm học', 'khắp Việt Nam', 'tới sân trường, đứng gần mà nghe tiếng dây']
  ]
};
})();
