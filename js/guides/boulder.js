/* Nội dung bài "Boulder: buổi leo đầu tiên" – khung ở js/guide.js, minh họa ở stage-boulder.js
   Viết 28/12/2026. Chấn thương: Auer 2021, Beurienne 2025, Müller 2024, Jemmett 2026 (PubMed); bài tập chân: Climbing; nhập môn: BMC. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
function L(u, t) { return '<a href="' + u + '-cho-nguoi-moi.html">' + t + '</a>'; }
function D(u) { return ' (<a href="https://doi.org/' + u + '" rel="noopener">DOI</a>)'; }
window.GUIDE = {
  slug: 'boulder-cho-nguoi-moi',
  tiers: ['Buổi đầu', 'Leo khéo', 'Lên trình'],
  open: { title: 'Mở đầu: hãy học rơi trước', t: [
    '<p>Môn nào cũng dạy cách làm trước, cách hỏng sau. Boulder nên học ngược lại.</p><p>Tường cao chừng bốn mét, không dây, bên dưới là đệm. Bạn <b>sẽ rơi</b>, ngay buổi đầu, nhiều lần. Vậy bài một là rơi.' + C('ngadung', 'Xem') + '</p>',
    '<p>Hai chân chạm cùng lúc, gối gập, ngồi xuống, lăn ra sau, tay ôm ngực. Đứng ngay trên đệm mà tập mười lần, chưa cần leo. Trông hơi buồn cười. Ai cũng từng buồn cười như thế.</p>',
    '<p>Biết rơi rồi, người ta leo khác hẳn: bớt gồng, dám với, nhìn được chân mình. Hóa ra <b>học rơi là học leo</b>, chỉ là bắt đầu từ đầu bên kia.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ngồi nhìn cũng là tập', t: [
    '<p>Phòng boulder có một cảnh lạ: phần lớn mọi người đang ngồi. Họ leo hai mươi giây rồi nghỉ ba phút, nhìn lên, chỉ trỏ.</p>',
    '<p>Người lạ cổ vũ nhau. Có người vừa ngã ở đúng chỗ bạn ngã, quay sang hỏi: “Chân trái để đâu nhỉ?” Thế là quen.</p>',
    '<p>Mỗi bài boulder là một câu đố đủ ngắn để nhớ hết trong đầu. Đêm về nằm nhắm mắt vẫn leo lại được từng bước. Có khi sáng ra thì biết lời giải, dù chưa chạm vào tường.' + C('giaibai', 'Xem một bài') + '</p>'
  ] },
  blocks: {
    roi: { title: 'Rơi cho đúng', t: [
      '<p><b>Chân, mông, lưng. Tay ôm ngực.</b>' + C('ngadung', 'Rơi đúng') + '</p><p>Đừng chống tay ra sau.' + C('ngachong', 'Rơi sai') + '</p>',
      '<p>Lên tới đỉnh thì <b>leo xuống</b> bằng mấu to, còn thấp mới nhảy.' + C('leoxuong', 'Xem') + ' Từ 2,9 mét, bàn chân chạm đệm ở chừng 27 km/giờ. Từ nửa mét thì chỉ 11.</p>',
      '<p>Nhìn đệm trước khi leo, để không rơi vào khe hai tấm, vào chai nước, vào người khác. Khi đang leo mà thấy sắp tuột, chủ động buông hai tay cùng lúc thì dễ rơi thẳng hơn là cố níu một tay.</p>'
    ] },
    chan: { title: 'Bàn chân im lặng', t: [
      '<p>Đứng bằng <b>ngón cái</b>, không bằng giữa bàn chân. Mắt nhìn mấu cho tới khi chân chạm hẳn vào nó.' + C('chanim', 'Xem') + '</p>',
      '<p>Bài tập <b>chân im</b>: leo bài thật dễ, chân nào kêu cộp thì xuống làm lại. Mười phút đầu mỗi buổi. Đây là bài tập rẻ nhất và lời nhất của môn này.</p>',
      '<p>Mẹo của huấn luyện viên: dán một dải băng dính ngang mũi giày. Đứng sai chỗ thì chân trượt khác đi, biết ngay. Nặng hơn thì nhờ bạn đứng nghe.</p>'
    ] },
    tay: { title: 'Tay thẳng, gối chùng', t: [
      '<p>Khi đứng nghỉ, nhìn đường, đổi chân: <b>tay duỗi thẳng</b>, hạ người bằng đầu gối.' + C('taythang', 'Xem') + '</p>',
      '<p>Muốn lên thì <b>chân đẩy</b>, tay chỉ giữ cho khỏi bật ra. Nghĩ tới leo thang: không ai kéo mình lên thang bằng tay cả.</p>',
      '<p>Cái hông kéo lại gần tường thì lực tay giảm hẳn. Phần đó đã có mô hình tính số ở ' + L('leo-nui', 'bài leo núi thể thao') + ', mục “Cái hông quyết định cánh tay”.</p>'
    ] },
    canbang: { title: 'Cánh cửa bật ra', t: [
      '<p>Đang bám tay phải, đứng chân phải mà nhấc tay trái: người xoay ra như <b>cánh cửa</b>. Sửa bằng cách vắt chân trái sang phải.' + C('cocheo', 'Xem') + '</p>',
      '<p>Kiểu ấy gọi là <b>cờ chân</b> (flag). Chân vắt không cần mấu nào, chỉ cần duỗi ra để giữ thăng bằng. Cách khác: đổi chân, để tay trái đi với chân phải, chéo nhau.</p>',
      '<p>Quy tắc dễ nhớ: <b>tay này, chân kia</b>. Định với bằng tay trái thì đứng vững trên chân trái hoặc vắt nó đi, đừng để nó lửng lơ. Sau vài tháng cơ thể tự làm, và bạn quên mất là mình từng phải nghĩ.</p>'
    ] },
    docbai: { title: 'Đọc bài trước khi chạm tường', t: [
      '<p>Tìm mấu bắt đầu, mấu đỉnh. Lấy tay múa trong không khí theo thứ tự trái, phải.' + C('giaibai', 'Xem') + '</p>',
      '<p>Rồi đọc lại lần hai, lần này <b>chỉ đọc chân</b>. Người mới đếm tay kỹ mà quên chân, lên tới giữa bài thì đứng hình.</p>',
      '<p>Ngã ở đâu thì hỏi ba câu theo đúng thứ tự: chân đứng chỗ nào, hông ở đâu, rồi mới tới tay. Thử lại thì chỉ đổi <b>một thứ</b> mỗi lần. Đổi ba thứ một lúc mà lên được thì cũng không biết nhờ cái gì.</p>'
    ] },
    lichtap: { title: 'Tám tuần đầu', t: [
      '<ul><li>Tuần 1–2: tập rơi, chân im, bài dễ nhất.</li><li>Tuần 3–4: tay thẳng, hông gần tường.</li><li>Tuần 5–6: cờ chân, đọc bài.</li><li>Tuần 7–8: mỗi buổi thử một bài khó hơn sức.</li></ul>',
      '<p>Mỗi tuần <b>hai buổi</b>, mỗi buổi 60 tới 90 phút, cách nhau ít nhất hai ngày. Khởi động 10 phút: đi nhanh, xoay vai, bóp mở bàn tay, leo ba bài thật dễ.</p>',
      '<p>Dừng khi còn leo được thêm một bài, đừng dừng khi hết leo nổi. Lúc mệt là lúc chân ẩu, rơi xấu. Hội Leo núi Anh cũng nhắc vậy: nghỉ trước khi kiệt. Xen một buổi kéo ngược: chống đẩy, tập vai sau, vì leo chỉ toàn kéo.</p>'
    ] },
    dodung: { title: 'Đồ dùng và phép lịch sự', t: [
      '<p><b>Giày thuê</b>: vừa khít, ngón chạm mũi, không đau. Quần áo co giãn. Phấn thì mượn trước, mua sau. Đừng đi giày leo vào nhà vệ sinh.</p>',
      '<p>Không đi dưới người đang leo. Không leo chen vào đường của người khác. Đừng mách lời giải khi chưa ai hỏi, có người đang tận hưởng cái chưa biết.</p>',
      '<p>Giày mũi cong quặp để sau. Trong khảo sát 507 người leo boulder nói tiếng Đức, nhóm đi giày cong nhiều bị chấn thương nặng hơn thường xuyên hơn. Có thể vì họ leo khó hơn, nhưng người mới dù sao cũng chưa cần tới nó.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Boulder</b>: leo thấp, không dây.</li><li><b>Problem</b>: một bài.</li><li><b>Beta</b>: lời giải.</li><li><b>Top</b>: đỉnh.</li></ul>',
      '<ul><li><b>Flag</b>: cờ chân.' + C('cocheo', 'Xem') + '</li><li><b>Flash</b>: lên ngay lần đầu.</li><li><b>Smear</b>: đạp thẳng đế giày lên tường, không cần mấu.</li><li><b>Match</b>: hai tay cùng một mấu.</li></ul>',
      '<ul><li><b>Barn door</b>: cánh cửa bật ra.' + C('cocheo', 'Xem') + '</li><li><b>Heel hook</b>: móc gót.</li><li><b>Crux</b>: chỗ khó nhất của bài.</li><li><b>Project</b>: bài thử hoài chưa xong, và vẫn nhớ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-so', name: 'Người sợ độ cao', icon: '😨', intro: 'Tôi đứng ghế thay bóng đèn còn run. Bạn tôi bảo: tường này cũng chỉ là cái ghế hơi cao.', order: ['roi', 'chan', 'tay', 'lichtap', 'docbai', 'canbang', 'dodung', 'thuatngu'],
      notes: { roi: 'Rơi thử từ mấu thứ nhất. Rồi mấu thứ hai. Tới mấu thứ tư thì tôi cười.', tay: 'Lúc sợ, tay tôi tự co lại. Nhận ra được là đã thẳng ra một nửa.' } },
    { id: 'gym', name: 'Dân phòng gym', icon: '💪', intro: 'Tôi kéo xà hai mươi cái. Một cô bé mười tuổi leo xong bài tôi vừa ngã.', order: ['tay', 'chan', 'canbang', 'docbai', 'roi', 'lichtap', 'dodung', 'thuatngu'],
      notes: { tay: 'Sức kéo giúp tôi giấu lỗi chân được đúng ba tuần.', chan: 'Chân im. Tôi tưởng dễ. Tôi kêu như tàu hỏa.' } },
    { id: 'phu-huynh', name: 'Phụ huynh đi cùng con', icon: '👨‍👦', intro: 'Tôi trả tiền vé trẻ em. Nửa tiếng sau tôi ra quầy mua thêm vé người lớn.', order: ['roi', 'dodung', 'docbai', 'chan', 'lichtap', 'tay', 'canbang', 'thuatngu'],
      notes: { dodung: 'Dạy con trước tiên: không chạy dưới tường. Đó là luật giao thông ở đây.', docbai: 'Con tôi đọc bài bằng cách leo luôn. Đôi khi nó đúng.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💻', intro: 'Cả ngày sửa bài của người khác. Tối đi giải bài của tường.', order: ['docbai', 'lichtap', 'roi', 'tay', 'chan', 'canbang', 'dodung', 'thuatngu'],
      notes: { docbai: 'Đổi một thứ mỗi lần thử. Tôi mang câu này về cả chỗ làm.', lichtap: 'Hai buổi một tuần. Buổi thứ ba là để kể cho đồng nghiệp nghe.' } },
    { id: 'nguoi-lon-tuoi', name: 'Người ngoài năm mươi', icon: '🧓', intro: 'Tôi hỏi: tuổi này leo được không? Người ở quầy đáp: cô chú leo sáng thứ Ba đông lắm.', order: ['roi', 'tay', 'chan', 'lichtap', 'dodung', 'docbai', 'canbang', 'thuatngu'],
      notes: { roi: 'Tôi leo xuống hết, không nhảy lần nào. Vẫn tính là leo.', lichtap: 'Có bệnh tim, loãng xương, khớp thay rồi thì hỏi bác sĩ trước.' } }
  ],
  close: { title: 'Lời kết: xuống bằng đường đã lên', verb: 'leo', t: [
    '<p>Buổi đầu, ai cũng nhìn đỉnh. Rồi tới đỉnh, quay đầu lại, và nhận ra chưa ai dạy mình <b>xuống</b>.' + C('leoxuong', '▸ Xem lại') + '</p>',
    '<p>Leo xuống khó hơn leo lên, vì mắt không ở chỗ bàn chân. Nhưng nó tập đúng thứ người mới thiếu: chậm, êm, biết chân mình đang ở đâu.</p>',
    '<p>Người ta chụp ảnh ở đỉnh. Tôi thì muốn vỗ tay cho người leo xuống hết, đặt chân lên đệm nhẹ như lúc bước ra khỏi giường, rồi ngồi xuống cạnh người lạ và hỏi: bài kia chân trái để đâu nhỉ?</p>'
  ], challenge: [
    '<p>Đứng trên nệm, ngồi xuống rồi lăn ra sau, tay ôm ngực, cằm cúi. Mười lần. Lần nào tay tự chống ra?</p>',
    '<p>Đứng một chân cạnh tường, nhấc tay cùng bên. Người xoay về đâu? Vắt chân kia sang rồi thử lại.</p>',
    '<p>Xem cảnh đọc bài, dừng mắt ở mấu thứ tư. Đoán xem tay nào sẽ tới đó, rồi xem mình đúng không.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bị đau cổ chân, gối, khuỷu sau cú rơi mà không chống chân được, biến dạng, tê: đi cấp cứu, đừng tự nắn.</li><li>Rơi đập đầu, cổ: nằm yên, gọi 115.</li><li>Đang có thai, loãng xương, mới mổ, bệnh tim: hỏi bác sĩ trước khi leo.</li><li>Trẻ em luôn có người lớn trông, và không chơi trên đệm dưới tường.</li></ul>',
  next: [
    ['Tập vai cho người leo', 'Mười phút kéo ngược để vai khỏi tròn.'],
    ['Leo dây trên lần đầu', 'Đai, nút số tám, người giữ dây.'],
    ['Leo vách tự nhiên ở Việt Nam', 'Khác gì phòng leo, cần học thêm những gì.']
  ]
};
window.GUIDE.deep = {
  roi: [
    ['Bằng chứng: người ta đau ở đâu', '<p>Bốn nghiên cứu, tra qua PubMed, mỗi cái nhìn từ một phía:</p><ul><li>507 người leo trong nhà, theo dõi 12 tháng: 44% có ít nhất một chấn thương, phần lớn nhẹ, 63% ở tay. Chấn thương chân ít hơn nhưng nặng hơn, và hay do rơi, do nhảy xuống' + D('10.1016/j.wem.2021.02.002') + '.</li><li>245 người từng đau vì rơi ở Pháp: 85% là rơi ngoài ý muốn, bong gân cổ chân đứng đầu' + D('10.3389/fspor.2025.1609133') + '.</li><li>176 ca vào một trung tâm chấn thương ở Anh: rơi trung bình từ 2,9 m, gãy cổ chân chiếm 40%' + D('10.1016/j.injury.2026.113359') + '.</li><li>30 ca trật khuỷu ở Munich: chủ yếu từ cú rơi thấp xuống đệm' + D('10.1007/s00402-024-05397-0') + '.</li></ul><p>Đọc chung lại: đa số chuyện nhỏ nằm ở ngón và tay, còn chuyện lớn thường tới từ cú tiếp đất. Kiểu lăn ra sau trong bài là cách các phòng leo hay dạy. Tôi chưa thấy nghiên cứu nào đo xem nó giảm được bao nhiêu ca.</p>'],
    ['Phép tính: tốc độ lúc chạm đệm', '<div class="calc">v = √(2 × 9,8 × độ cao)<br>0,5 m → 11 km/giờ<br>1,5 m → 20 km/giờ<br>2,9 m → 27 km/giờ</div>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Các thành phố lớn ở Việt Nam đều có phòng leo; tên và giá tham khảo có ở ' + L('tuong-leo', 'bài về tường leo') + '.</p>',
    '<p>Từ Olympic Los Angeles 2028, boulder có <b>bộ huy chương riêng</b>, tách khỏi leo dẫn và tốc độ.</p>',
    '<p>Xem thi boulder thì để ý lúc họ <b>rơi</b>. Vận động viên giỏi rơi hàng chục lần một buổi, và rơi rất đẹp: gập, lăn, đứng dậy, quay lại nhìn tường.</p>'
  ],
  events: [
    ['World Climbing Series', 'tháng 4 tới tháng 9/2027', 'nhiều chặng, có boulder', 'kênh YouTube của World Climbing'],
    ['Vô địch thế giới', '13–21/8/2027', 'Brno, Cộng hòa Séc', 'kênh YouTube của World Climbing'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Long Beach', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
