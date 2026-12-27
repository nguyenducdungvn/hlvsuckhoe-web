/* Nội dung bài "Leo núi thể thao cho người mới: hông vào tường" – khung ở js/guide.js, minh họa ở stage-leo-nui.js
   Viết 22/12/2026. Luật và điểm theo World Climbing (IFSC cũ) và cách tính ở Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'leo-nui-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai phần trăm giây', t: [
    '<p>Le Bourget, Paris 2024, chung kết leo tốc độ nam. Hai người đứng dưới bức tường <b>15 mét</b>, cao bằng tòa nhà năm tầng. Còi. Chưa kịp đọc xong câu này thì họ đã ở trên đỉnh.</p><p>Veddriq Leonardo của Indonesia: 4,75 giây. Wu Peng của Trung Quốc: 4,77.' + C('paris', 'Xem cuộc đua') + '</p>',
    '<p>Trớ trêu là người nhanh nhất hôm ấy lại không ở trong trận này. Sam Watson leo hết <b>4,74 giây</b>, kỷ lục thế giới, ở trận tranh huy chương đồng. Môn này không hỏi ai nhanh nhất. Nó hỏi ai nhanh hơn người bên cạnh, đúng lúc ấy.' + C('paris', 'Xem lại') + '</p>',
    '<p>Indonesia có vàng, và là vàng nam đầu tiên của nội dung tốc độ ở Olympic. Thế nhưng leo tốc độ chỉ là một phần ba của môn này. Hai phần còn lại chậm rãi, nhiều suy nghĩ, và bắt đầu từ một câu hỏi rất nhỏ: <b>cái hông của bạn đang ở đâu?</b>' + C('xa', 'Hông xa tường') + C('sat', 'Hông sát tường') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: bài toán viết trên tường', t: [
    '<p>Người leo gọi một đường leo là <b>bài toán</b>. Có người viết đề, có nhiều lời giải, và lời giải đẹp nhất thường là lời giải ít tốn sức nhất.</p>',
    '<p>Trước giờ thi leo dẫn và boulder, các đối thủ đứng cạnh nhau nhìn lên, tay múa trong không khí, bàn nhau cách qua đoạn khó. Hiếm có môn nào mà người ta giúp đối thủ hiểu đề trước khi vào thi.</p>',
    '<p>Người đặt đường (route setter) viết bằng nhựa và vít. Họ đoán trước bạn sẽ thử gì, giấu một cái bẫy ở đó, rồi để một lối ra ở chỗ bạn ngại nhìn. Leo xong một đường hay, cảm giác giống như vừa nói chuyện với một người chưa gặp.' + C('top1', 'Một bài boulder') + '</p>'
  ] },
  blocks: {
    noidung: { title: 'Ba nội dung, ba tính cách', t: [
      '<ul><li><b>Tốc độ</b> (speed): 15 m, hai người đua.' + C('kyluc', 'Kỷ lục') + '</li><li><b>Boulder</b>: tường thấp, không dây, bài ngắn mà khó.' + C('vung10', 'Xem') + '</li><li><b>Leo dẫn</b> (lead): tường cao, có dây, ai lên cao hơn thì hơn.</li></ul>',
      '<p>Ở tốc độ, đường leo <b>giống hệt nhau trên toàn thế giới</b>: 20 mấu tay, 11 mấu chân, tường ngả 5 độ. Người ta tập một đường ấy hàng nghìn lần. Boulder và leo dẫn thì ngược lại: đường mới tinh, trước giờ thi không ai được thử.</p>',
      '<p>Tokyo 2020 gộp cả ba làm một huy chương. Paris 2024 tách tốc độ ra. Los Angeles 2028 tách hẳn thành <b>ba nội dung riêng</b>, tổng cộng sáu bộ huy chương cho nam và nữ. Người ta mất ba kỳ Olympic để thừa nhận đây là ba môn khác nhau.</p>'
    ] },
    hong: { title: 'Cái hông quyết định cánh tay', t: [
      '<p>Người mới leo bằng tay, nên năm phút là hết tay. Bí quyết đầu tiên: <b>đưa hông lại gần tường</b>.' + C('dung', 'Tường đứng') + C('xa', 'Hông xa') + C('sat', 'Hông sát') + '</p>',
      '<p>Hông gần tường thì trọng lượng rơi xuống bàn chân. Hông xa thì tay phải kéo người lại.' + C('nghieng', 'Thử tường ngả') + ' Cách làm: xoay một bên hông vào tường, đứng bằng cạnh ngoài của giày. Dân leo gọi là <b>drop knee</b> hay <b>flag</b> tùy cái chân kia đang ở đâu.</p>',
      '<p>Mô hình ở trên là cân bằng tĩnh. Thực tế lực tay cao hơn vì bạn còn phải di chuyển, và vì khuỷu gập tốn cơ hơn khuỷu thẳng. Nên có câu thần chú thứ hai: <b>tay thẳng khi nghỉ</b>. Treo bằng xương, đừng treo bằng bắp tay.</p>'
    ] },
    diem: { title: 'Tính điểm thế nào', t: [
      '<p>Boulder: chạm và giữ được vùng 1 là <b>5</b> điểm, vùng 2 là <b>10</b>, lên đỉnh là <b>25</b>.' + C('vung5', 'Vùng 1') + C('vung10', 'Vùng 2') + C('top1', 'Đỉnh') + '</p><p>Leo dẫn: càng lên cao, mỗi mấu càng nhiều điểm.</p>',
      '<p>Mỗi lần ngã trước khi đạt điểm bị trừ <b>0,1</b>.' + C('top3', 'Lên ở lần ba') + ' Nghe nhỏ, nhưng hai người cùng lên đỉnh cả bốn bài thì 0,1 ấy là tất cả.</p>',
      '<p>Ở leo dẫn, mười mấu đầu mỗi mấu 1 điểm, mười mấu tiếp 2 điểm, rồi 3, rồi 4. Tổng cũng 100. Cách chia này nói lên một điều: đoạn dưới ai cũng qua được, trận đấu thật bắt đầu ở nửa trên. Số ở đây theo Paris 2024; thể thức từng giải có thể khác.</p>'
    ] },
    tocdo: { title: 'Leo tốc độ: thuộc lòng một bức tường', t: [
      '<p>Kỷ lục nam <b>4,58</b> giây, nữ <b>5,99</b> giây, đều lập trong năm 2026.' + C('kyluc', 'Đặt cạnh nhau') + ' So với người mới?' + C('nguoimoi', 'Xem') + '</p>',
      '<p>Xuất phát sớm là thua ngay. Phản ứng dưới <b>0,1 giây</b> cũng bị coi là xuất phát sớm, vì không ai nghe còi mà bật nhanh tới thế. Lên tới đỉnh phải <b>đập vào nút</b>. Có người leo nhanh hơn mà đập trượt.</p>',
      '<p>Đường leo cố định, vậy mà kỷ lục cứ xuống. Một phần vì người ta tìm ra đường tắt: năm 2019 trở đi, nhiều người bỏ hẳn các mấu lệch trái ở đoạn đầu và phóng thẳng lên. Chiêu ấy mang tên người nghĩ ra, <b>Tomoa skip</b>, theo Tomoa Narasaki của Nhật Bản.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Boulder: nhìn <b>chân</b>. Người sắp ngã thì chân trượt trước tay.</p><p>Tốc độ: nhìn cả hai làn, đừng nhìn một người.' + C('paris', 'Chung kết') + '</p>',
      '<p>Leo dẫn: để ý lúc họ <b>lắc tay</b>. Đó là chỗ nghỉ. Ai tìm được chỗ nghỉ mà người khác bỏ qua thì thường lên cao hơn. Khi khuỷu tay bắt đầu nhô ra như cánh gà là cẳng tay sắp hết.</p>',
      '<p>Trong boulder, người ngồi nghỉ giữa hai lần thử cũng đang thi. Bốn, năm phút cho một bài, mỗi lần thử hết mình cần chừng một, hai phút để hồi lại. Thử quá nhanh là tự lấy đi cơ hội của mình.</p>'
    ] },
    batdau: { title: 'Buổi đầu ở phòng leo', t: [
      '<p>Các thành phố lớn ở Việt Nam đã có phòng leo trong nhà. Buổi đầu chỉ cần quần áo co giãn, <b>thuê giày</b>, và cắt móng tay.</p><ul><li>Bắt đầu với boulder dễ nhất.</li><li>Học <b>cách rơi</b> trước: hai chân chạm đệm, gối gập, lăn ra sau, tay ôm ngực.</li><li>Leo xuống nửa đường rồi hẵng nhảy.</li></ul>',
      '<ul><li>Tháng 1: mỗi tuần 2 buổi, cách nhau ít nhất hai ngày.</li><li>Tháng 2: tập xoay hông, tập đứng bằng mũi giày.' + C('sat', 'Hông sát') + '</li><li>Tháng 3: học buộc nút số tám và giữ dây, có người dạy và kiểm tra.</li></ul><p>Bắp tay khỏe lên sau vài tuần. <b>Gân ngón tay</b> thì chậm hơn nhiều.</p><p>Ba bài đi kèm: <a href="tuong-leo-cho-nguoi-moi.html">bên trong bức tường leo</a>, <a href="mau-leo-cho-nguoi-moi.html">bảy dạng mấu và cách bám</a>, <a href="boulder-cho-nguoi-moi.html">buổi boulder đầu tiên</a>.</p>',
      '<p>Vì thế người mới tiến nhanh trong ba tháng rồi đau ngón tay ở tháng thứ tư. Đừng treo ván tập ngón (hangboard) trong năm đầu. Với tuổi thiếu niên thì càng phải kiêng: ngón tay còn sụn tăng trưởng, và Hội Leo núi Anh khuyên <b>đợi tới 18 tuổi</b> mới tập bật hai tay trên ván campus.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hold</b>: mấu.</li><li><b>Top</b>: lên đỉnh.' + C('top1', 'Xem') + '</li><li><b>Beta</b>: lời giải của một đường leo.</li><li><b>Crash pad</b>: đệm.</li></ul>',
      '<ul><li><b>Flash</b>: lên ngay lần đầu.</li><li><b>Zone</b>: vùng tính điểm.' + C('vung5', 'Xem') + '</li><li><b>Dyno</b>: phóng người, có lúc không tay chân nào chạm tường.</li><li><b>Crimp</b>: mấu bé, bấu bằng đầu ngón.</li></ul>',
      '<ul><li><b>Slab</b>: tường thoải.' + C('thoai', 'Xem') + '</li><li><b>Overhang</b>: tường ngả ra.' + C('nghieng', 'Xem') + '</li><li><b>Pump</b>: cẳng tay căng cứng vì mỏi.</li><li><b>On sight</b>: lên ngay lần đầu mà chưa ai mách beta.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Tôi chớp mắt một cái và chung kết đã xong. Cho tôi xem lại từ đầu.', order: ['tocdo', 'noidung', 'diem', 'xem', 'hong', 'batdau', 'thuatngu'],
      notes: { tocdo: 'Đừng cúi xuống lấy bắp rang trong lúc nghe tiếng còi.', xem: 'Boulder dễ mê nhất: ngã liên tục, rồi bỗng dưng có người làm được.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💻', intro: 'Ngồi tám tiếng mỗi ngày, vai rút lên tận tai. Bạn rủ đi leo. Tôi có sợ độ cao.', order: ['batdau', 'hong', 'noidung', 'diem', 'tocdo', 'xem', 'thuatngu'],
      notes: { batdau: 'Tường boulder cao cỡ bốn mét. Bạn leo tới đâu thấy ổn thì dừng ở đó, không ai chấm điểm.', hong: 'Cái hông cứng vì ngồi nhiều chính là thứ môn này bắt bạn mở ra.' } },
    { id: 'lap-trinh', name: 'Lập trình viên', icon: '🧩', intro: 'Người ta gọi đường leo là “problem”. Tôi hiểu ngay vì sao đồng nghiệp tôi mê.', order: ['hong', 'diem', 'noidung', 'xem', 'tocdo', 'batdau', 'thuatngu'],
      notes: { hong: 'Tối ưu trước khi thêm sức. Đổi vị trí hông rẻ hơn nhiều so với tập thêm cơ.', diem: 'Trừ 0,1 cho mỗi lần chạy lỗi. Rất công bằng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi leo tủ, leo cổng, leo cây xoài. Chi bằng cho nó leo cho đàng hoàng.', order: ['batdau', 'noidung', 'hong', 'xem', 'diem', 'tocdo', 'thuatngu'],
      notes: { batdau: 'Hỏi huấn luyện viên một câu: các cháu có tập ván campus không? Câu trả lời tốt là không.', noidung: 'Để cháu chơi cả ba nội dung. Chuyên sâu sớm vào một kiểu là cách nhanh nhất để đau một chỗ.' } },
    { id: 'ky-su', name: 'Kỹ sư kết cấu', icon: '📐', intro: 'Một thanh dầm nặng 60 kg, bốn gối tựa, mà gối nào cũng có thể trượt. Hay đấy.', order: ['hong', 'tocdo', 'diem', 'noidung', 'xem', 'batdau', 'thuatngu'],
      notes: { hong: 'Mô-men quanh bàn chân. Cánh tay đòn là khoảng từ tường tới hông. Hết phần lý thuyết.', tocdo: '15 m trong 4,58 giây là 3,3 m/giây theo phương gần thẳng đứng. Một thang máy khá nhanh.' } }
  ],
  close: { title: 'Lời kết: trở lại chân tường', verb: 'xem', t: [
    '<p>Xem lại chung kết. Lần này để ý hông của họ: gần như dán vào tường suốt 15 mét.' + C('paris', '▸ 4,75 và 4,77') + '</p>',
    '<p>Hai phần trăm giây, quy theo tốc độ trung bình, là chừng <b>sáu xăng-ti-mét</b>. Bằng một đốt rưỡi ngón tay, sau mười lăm mét.' + C('paris', '▸ Đo lại') + '</p>',
    '<p>Chưa đầy hai năm sau Paris, một cậu bé 16 tuổi, Zhao Yicheng, leo hết 4,58 giây. Thời gian ấy đủ thắng mọi người ở Paris, và sẽ có ngày không đủ. Bức tường thì vẫn 20 mấu tay, 11 mấu chân, đứng yên chờ người ta đọc nó kỹ hơn.' + C('kyluc', '▸ Kỷ lục mới') + '</p>'
  ], challenge: [
    '<p>Đứng áp bụng vào tường nhà, hai tay giơ lên chạm tường. Rồi lùi bàn chân ra hai gang mà tay vẫn giữ. Thấy ngay lưng và tay phải làm gì.</p>',
    '<p>Trên hình, tìm cách đưa lực tay xuống thấp nhất. Rồi tìm cách đưa nó lên quá một nửa trọng lượng cơ thể.</p>',
    '<p>Đứng dưới một bài boulder, đọc lời giải bằng tay không trong một phút, rồi mới leo. Bao nhiêu phần lời giải trong đầu bạn đúng?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không đi, không ngồi dưới người đang leo boulder.</li><li>Leo có dây: hai người <b>kiểm tra chéo</b> nút và khóa trước mỗi lần rời đất. Đừng học buộc dây từ video.</li><li>Nghe “bụp” ở ngón tay, sưng, đau khi bấu: nghỉ leo và đi khám. Thiếu niên đau khớp giữa ngón tay kéo dài thì cần chụp phim, vì có thể là tổn thương sụn tăng trưởng.</li></ul>',
  next: [
    ['Leo núi trượt tuyết', 'Lên bằng chân, xuống bằng ván, có mặt ở Olympic mùa đông 2026.'],
    ['Đau ngón tay ở người leo', 'Phân biệt mỏi, viêm và rách ròng rọc gân.'],
    ['Leo vách tự nhiên ở Việt Nam', 'Khác gì phòng leo, cần học thêm những gì.']
  ]
};
window.GUIDE.deep = {
  hong: [
    ['Cơ chế: tính lực tay', '<div class="calc">Lấy mô-men quanh mấu chân, tường đứng:<br>lực kéo tối thiểu = trọng lượng × (khoảng hông tới tường ÷ khoảng cách tay – chân)<br>hông cách 50 cm: 50 ÷ 190 ≈ 26%<br>hông cách 25 cm: 25 ÷ 190 ≈ 13%</div><p>Tường ngả 30° thì ngay cả hông sát, trọng tâm đã rơi ra ngoài bàn chân, nên con số không về 0 được: khoảng 39%. Kích thước cơ thể là số giả định.</p>'],
    ['Tranh luận: khỏe hay khéo?', '<p class="debate"><b>Phía khéo:</b> người mới nào cũng kéo tay quá nhiều, sửa kỹ thuật thì lên trình ngay. <b>Phía khỏe:</b> từ mức khá trở lên, sức ngón tay gần như quyết định bạn bấu được mấu nào. Cả hai đều đúng, ở hai quãng khác nhau của cùng một con đường.</p>']
  ],
  tocdo: [
    ['Số liệu: kỷ lục xuống nhanh thế nào', '<table class="mini"><tr><th>Ai</th><th>Khi nào</th><th>Giây</th></tr><tr><td>Watson (nam)</td><td>8/2024, Paris</td><td>4,74</td></tr><tr><td>Zhao Yicheng (nam)</td><td>28/4/2026, Tam Á</td><td>4,58</td></tr><tr><td>Mirosław (nữ)</td><td>8/2024, Paris</td><td>6,06</td></tr><tr><td>Hunt (nữ)</td><td>7/2026, Kraków</td><td>5,99</td></tr></table>']
  ],
  batdau: [
    ['Bằng chứng: ngón tay của người trẻ', '<p>Khảo sát 267 vận động viên leo núi thiếu niên, tuổi trung bình khoảng 14 (đăng năm 2019): 4,6% từng bị gãy mỏi sụn tăng trưởng ngón tay. Nhiều em nhầm nó với chấn thương ròng rọc gân của người lớn. Chỉ 5,7% trả lời đúng tuổi an toàn để tập campus hai tay. Đây là số tự khai, nên hãy đọc như một lời nhắc.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Nhật Bản, Mỹ, Pháp, Slovenia, Áo</b> ở boulder và leo dẫn; <b>Trung Quốc, Indonesia, Mỹ, Ba Lan</b> ở tốc độ.</p><p><b>Việt Nam</b> lần đầu dự môn này ở SEA Games 33 (2025) với năm vận động viên, thi boulder và leo dẫn. Trước đó, Phan Thanh Nhiên có huy chương bạc leo tường tốc độ ở SEA Games 2011.</p>',
    '<p>SEA Games 34 bổ sung leo núi thể thao vào giờ chót, với <b>4 nội dung</b>. Với các bạn trẻ đang tập, đó là một cái đích rất gần.</p>',
    '<p>Liên đoàn quốc tế đổi tên từ IFSC thành <b>World Climbing</b>. Từ năm 2026, cúp thế giới cũng gọi là World Climbing Series, và nội dung tốc độ bắt đầu thử đua bốn làn cùng lúc.</p>'
  ],
  events: [
    ['World Climbing Series', 'tháng 4 tới tháng 9/2027', '13 chặng: Tokyo, Thượng Hải, Bern, Chamonix…', 'kênh YouTube của World Climbing'],
    ['Vô địch thế giới', '13–21/8/2027', 'Brno, Cộng hòa Séc · có suất Olympic', 'kênh YouTube của World Climbing'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia · 4 nội dung leo núi', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '24–29/7/2028 (dự kiến)', 'Long Beach · boulder, leo dẫn, tốc độ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
