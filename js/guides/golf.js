/* Nội dung bài "Golf cho người mới" – sửa chữ ở đây, khung hiển thị ở js/guide.js */
window.GUIDE = {
  slug: 'golf-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem tinh', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một hồ nước và một quyết định', t: [
    '<p>Sáng sớm, cỏ còn ướt sương. Một người đứng ở bệ phát bóng của hố par 4. Phía trước là đường cỏ thẳng tắp; bên phải, một hồ nước cắt chéo ngang đường tới lá cờ. Đánh vòng thì an toàn nhưng xa. Đánh cắt qua hồ thì gần hơn hẳn – nếu bóng bay đủ xa.</p><p>Không có trọng tài nào đứng bên cạnh. Quyết định là của anh ấy, và việc đếm từng gậy cũng vậy. <button class="cue" data-cue="risk">Thử cắt qua hồ</button> <button class="cue" data-cue="safe">Thử đánh an toàn</button></p>',
    '<p>Bệ phát bóng, hố par 4, một hồ nước bên phải. <button class="cue" data-cue="risk">Thử cắt qua hồ</button> <button class="cue" data-cue="safe">Thử đánh an toàn</button></p><p>Người mới thấy golf là cú vung gậy. Người xem tinh thấy golf là <b>một chuỗi quyết định</b>: cầm gậy nào, nhắm vào đâu, chấp nhận rủi ro bao nhiêu. Và sau mỗi quyết định, một điều hiếm thấy trong thể thao: chính người chơi tự ghi điểm cho mình.</p>',
    '<p>Hố par 4 với hồ nước chắn chéo là một bài toán kỳ vọng. Phương án mạo hiểm rút ngắn đường tới cờ, nhưng mỗi lần bóng xuống nước tốn thêm một gậy phạt. Phương án an toàn dài hơn nhưng gần như không bao giờ mất gậy oan. <button class="cue" data-cue="risk">Chơi phương án mạo hiểm</button> <button class="cue" data-cue="safe">Chơi phương án an toàn</button></p><p>Chơi mỗi phương án nhiều lần trên sân 3D và so điểm trung bình: đó chính là cách các tuyển thủ và caddie lập kế hoạch cho từng hố.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp & ý nghĩa: trung thực và kiên nhẫn', t: [
    '<p>Golf là cuộc chơi giữa bạn, sân và chính mình. Không ai cản phá, không ai phòng ngự. Golf có từ nhiều thế kỷ trước trên những bãi cát ven biển Scotland – năm 1457 nhà vua còn phải ra lệnh cấm vì dân mải chơi mà bỏ tập bắn cung. Người chơi tự đếm gậy, tự ghi thẻ điểm, và nếu lỡ phạm luật mà không ai thấy thì <b>tự báo phạt</b>.</p><p>Thắng, trước hết, là trung thực với chính mình. Vẻ đẹp của golf là <b>sự trung thực</b> và <b>kiên nhẫn</b>: một cú đánh hỏng không thể sửa, chỉ có thể bình tĩnh đánh cú tiếp theo cho tốt.</p>',
    '<p>Hệ thống handicap (điểm chấp) cho phép người mới và người giỏi chơi cùng nhau mà vẫn công bằng: mỗi người cạnh tranh với khả năng của chính mình. Từ năm 2020, Hệ thống Handicap Thế giới (WHS) thống nhất cách tính trên toàn cầu.</p><p>Vì thế golf có thể chơi suốt đời: người 70 tuổi vẫn có thể thắng người 30 tuổi – bằng sự chính xác, bằng kinh nghiệm đọc sân, và bằng cái đầu lạnh.</p>',
    '<p>Ở tầng sâu, golf là nghệ thuật <b>quản lý sai số</b>. Không ai đánh trúng đích mọi lần; câu hỏi là khi cú đánh lệch thì nó lệch về đâu. Người chơi giỏi nhắm vào nơi mà cả “vùng rơi” đều chơi tiếp được, chứ không nhắm vào nơi đẹp nhất. <button class="cue" data-cue="club-driver">Xem vùng rơi của driver</button></p><p>Trung thực vì thế không chỉ là đạo đức; nó là nền móng của cả hệ thống: điểm chấp chỉ đúng khi mọi người tự ghi điểm đúng.</p>'
  ] },
  blocks: {
    lichsu: { title: 'Lịch sử', t: [
      '<p>Golf hiện đại hình thành ở <b>Scotland</b>. Bộ luật thành văn sớm nhất được biết đến ra đời năm <b>1744</b>, gồm 13 điều, do một hội người chơi golf ở Edinburgh soạn. Sân Old Course ở St Andrews năm 1764 rút từ 22 xuống 18 hố – con số trở thành chuẩn cho đến hôm nay.</p><div class="ex"><b>Ví dụ:</b> một vòng golf 18 hố ngày nay vẫn mang dấu vết của quyết định gộp hố ở St Andrews hơn 260 năm trước.</div>',
      '<p>Ngày nay luật golf do hai tổ chức cùng viết: <b>The R&A</b> (St Andrews) và <b>USGA</b> (Mỹ). Năm 1938, họ giới hạn mỗi người mang tối đa <b>14 gậy</b>, vì có người mang tới hai, ba chục cây. Năm 2019 là lần cải cách luật lớn nhất trong nhiều thập kỷ; bản cập nhật gần nhất có hiệu lực từ 1/1/2023.</p><p>Golf trở lại Olympic năm 2016 ở Rio, sau hơn một thế kỷ vắng bóng.</p>',
      '<p>Lịch sử golf cũng là lịch sử quả bóng: từ bóng gỗ, bóng da nhồi lông vũ, đến bóng nhựa gutta-percha giữa thế kỷ 19, rồi bóng lõi cao su cuối thế kỷ 19, mỗi lần đổi bóng là bóng bay xa hơn. Vì thế R&A và USGA giữ cả quy chuẩn thiết bị bên cạnh luật chơi: khi bóng và gậy làm sân trở nên “ngắn”, họ phải cân nhắc giới hạn lại để giữ thử thách của các sân cổ.</p>'
    ] },
    luat: { title: 'Luật cơ bản', t: [
      '<p>Mục tiêu: đưa bóng từ bệ phát bóng vào lỗ với <b>ít gậy nhất</b>. Mỗi hố có một <b>par</b> – số gậy chuẩn (3, 4 hoặc 5). Một vòng thường 18 hố, tổng par khoảng 70–72. Bóng nằm đâu đánh đó. Mỗi người mang tối đa 14 gậy. Lỗ golf rộng 108 mm.</p><div class="ex"><b>Đếm điểm:</b> hố par 4 mà bạn đánh 3 gậy là <b>birdie</b> (−1), 4 gậy là <b>par</b>, 5 gậy là <b>bogey</b> (+1).</div>',
      '<p>Hai tình huống phạt hay gặp nhất:</p><table class="mini"><tr><th>Tình huống</th><th>Xử lý</th></tr><tr><td>Bóng vào khu vực phạt (hồ, mương, cọc đỏ hoặc vàng)</td><td>Cộng <b>1 gậy phạt</b>, thả bóng theo các cách luật cho phép, ví dụ ngoài mép nơi bóng bay qua bờ</td></tr><tr><td>Bóng ra ngoài biên (cọc trắng) hoặc mất bóng</td><td>Cộng 1 gậy phạt và đánh lại từ chỗ cũ (“gậy và khoảng cách”)</td></tr></table><p><button class="cue" data-cue="pen">Hiện vùng phạt</button> <button class="cue" data-cue="risk">Thử để bóng rơi xuống hồ</button> Hai kiểu thi đấu: <b>đấu gậy</b> (tổng số gậy cả vòng) và <b>đấu lỗ</b> (thắng từng hố).</p>',
      '<p>Luật 3.3b: trong đấu gậy, người chơi chịu trách nhiệm về điểm từng hố trên thẻ. Nộp thẻ có điểm một hố <b>thấp hơn</b> thực tế → <b>truất quyền</b>; cao hơn thực tế → giữ nguyên điểm cao đó. Luật không trừng phạt người tự làm khó mình, chỉ trừng phạt người làm lợi cho mình. <button class="cue" data-cue="risk">Thử lờ gậy phạt đi</button></p><p>Một số thay đổi từ năm 2019 người chơi phong trào hay gặp: thời gian tìm bóng giảm từ 5 xuống 3 phút; thả bóng từ độ cao đầu gối; được để nguyên cờ trong lỗ khi gạt bóng trên green.</p>'
    ] },
    chienthuat: { title: 'Kỹ thuật & chiến lược', t: [
      '<p>Mỗi loại gậy cho một kiểu bóng. <b>Driver</b> bay xa nhất nhưng khó thẳng; <b>gậy sắt</b> ngắn hơn, chính xác hơn; <b>wedge</b> đánh bổng, rơi nhẹ; <b>putter</b> gạt bóng lăn trên green. Bấm thử từng gậy: <button class="cue" data-cue="club-driver">Driver</button> <button class="cue" data-cue="club-iron7">Sắt 7</button> <button class="cue" data-cue="club-wedge">Wedge</button> <button class="cue" data-cue="club-putter">Putter</button></p>',
      '<p>Người chơi giỏi lập kế hoạch <b>ngược từ green</b>: muốn đánh cú thứ hai bằng gậy nào, từ khoảng cách nào, thì cú phát bóng phải rơi ở đâu. Thường câu trả lời không phải là “càng xa càng tốt”.</p><p>Một nguyên tắc dễ nhớ: <b>nhắm về phía rộng</b> của fairway, xa phía có nước hay bẫy cát. Hỏng một chút ở phía an toàn chỉ mất vài mét; hỏng ở phía hồ là mất một gậy. <button class="cue" data-cue="cam-top">Nhìn hố từ trên cao</button></p>',
      '<p>Cú driver bay 200 m mà mặt gậy lệch chỉ 5° là bóng đã chệch khoảng 17 m sang ngang. Với người chơi phong trào, các cú đánh tỏa ra thành một hình bầu dục khá rộng. <button class="cue" data-cue="club-driver">Đánh 10 lần để thấy vùng rơi</button></p><p>Chiến lược hiện đại tính <b>kỳ vọng gậy</b>: với mỗi phương án, nhân xác suất từng kết quả với số gậy dự kiến. Phương án mạo hiểm có lợi khi người chơi đủ xa và đủ thẳng để tỉ lệ xuống nước thấp; với đa số người chơi, đi vòng an toàn cho điểm trung bình tốt hơn.</p>'
    ] },
    cachxem: { title: 'Cách xem', t: [
      '<p>Khi xem golf, hãy đoán trước người chơi sẽ cầm gậy nào. Nhìn tư thế chuẩn bị: họ ngắm hướng gió, thử vung, rồi mới đánh. Để ý bảng điểm: số âm là tốt (dưới par), số dương là hơn par.</p>',
      '<p>Xem tinh là nhìn chiến lược trên từng hố: ai dám cắt góc, ai đánh an toàn; ai “đặt bóng” để cú tiếp theo có góc đẹp. Xem caddie: họ không chỉ mang túi gậy mà còn đo khoảng cách, đọc gió, đọc green và giữ tinh thần cho người chơi.</p>',
      '<p>Golf có một thống kê nổi tiếng: <b>strokes gained</b> (gậy kiếm được), do giáo sư Mark Broadie phát triển. Mỗi cú đánh được so với số gậy trung bình mà người chơi chuyên nghiệp cần để hoàn thành hố từ vị trí đó. Nhờ vậy ta biết một tuyển thủ thắng nhờ cú phát bóng, cú tiếp cận green hay cú gạt bóng – chứ không chỉ nhìn tổng điểm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<dl class="terms"><dt>Par</dt><dd>Số gậy chuẩn của một hố.</dd><dt>Birdie / Bogey</dt><dd>Kém par một gậy (tốt) / hơn par một gậy.</dd><dt>Fairway</dt><dd>Đường cỏ ngắn từ bệ phát bóng tới green.</dd><dt>Green</dt><dd>Vùng cỏ rất ngắn quanh lỗ, nơi gạt bóng.</dd><dt>Tee</dt><dd>Bệ phát bóng (và chiếc cọc nhỏ kê bóng).</dd></dl>',
      '<dl class="terms"><dt>Handicap</dt><dd>Điểm chấp: cho biết trình độ, giúp người khác trình độ thi đấu công bằng.</dd><dt>Caddie</dt><dd>Người mang gậy và cố vấn cho người chơi.</dd><dt>Bunker</dt><dd>Bẫy cát.</dd><dt>Khu vực phạt</dt><dd>Hồ, mương, suối – bóng vào bị cộng 1 gậy.</dd><dt>OB</dt><dd>Ngoài biên – phạt “gậy và khoảng cách”.</dd></dl>',
      '<dl class="terms"><dt>Strokes gained</dt><dd>Số gậy hơn/kém mức trung bình ở mỗi cú đánh.</dd><dt>Độ tỏa</dt><dd>Vùng rơi của nhiều cú đánh cùng một gậy.</dd><dt>Lie</dt><dd>Tình trạng chỗ bóng nằm (cỏ ngắn, cỏ dài, cát, dốc).</dd><dt>Quản lý sân</dt><dd>Lập kế hoạch đánh để giảm rủi ro.</dd><dt>Loft</dt><dd>Độ nghiêng mặt gậy – càng lớn bóng càng bổng, càng ngắn.</dd></dl>'
    ] }
  },
  lenses: [
    { id: 'su-gia', name: 'Sử gia', icon: '📜', intro: 'Mười tám hố, mười bốn gậy – mỗi con số trong golf đều có một câu chuyện.', order: ['lichsu', 'luat', 'chienthuat', 'cachxem', 'thuatngu'] },
    { id: 'thay-day', name: 'Thầy dạy golf', icon: '📋', intro: 'Tôi không dạy học trò đánh xa hơn. Tôi dạy họ đánh hỏng ít tốn kém hơn.', order: ['chienthuat', 'luat', 'thuatngu', 'cachxem', 'lichsu'],
      notes: { chienthuat: 'Bài tập đầu tiên của thầy: đánh 10 bóng cùng một gậy và vẽ lại vùng rơi.' } },
    { id: 'trong-tai', name: 'Trọng tài luật', icon: '⚖️', intro: 'Ở golf, trọng tài chủ yếu trả lời câu hỏi của người chơi – vì người chơi tự phạt mình trước.', order: ['luat', 'thuatngu', 'lichsu', 'chienthuat', 'cachxem'],
      notes: { luat: 'Khi nghi ngờ, người chơi có thể đánh hai bóng rồi hỏi trọng tài sau – luật cho phép cách đó trong đấu gậy.' } },
    { id: 'golfer', name: 'Người chơi', icon: '🏌️', intro: 'Cú đánh vừa rồi đã qua. Tôi chỉ còn cú tiếp theo.', order: ['chienthuat', 'cachxem', 'luat', 'thuatngu', 'lichsu'] },
    { id: 'caddie', name: 'Caddie', icon: '🎒', intro: 'Tôi mang 14 cây gậy, nhưng việc chính là giúp anh ấy chọn đúng một cây – và giữ cái đầu lạnh.', order: ['cachxem', 'chienthuat', 'thuatngu', 'luat', 'lichsu'],
      notes: { cachxem: 'Caddie đọc gió bằng ngọn cây và lá cờ, đọc green bằng cách đi quanh lỗ.' } }
  ],
  close: { title: 'Lời kết: trở lại bệ phát bóng', verb: 'ra sân', t: [
    '<p>Quay lại bệ phát bóng ở đầu bài. Giờ bạn biết hồ nước không chỉ là cảnh đẹp: nó là một gậy phạt đang chờ. Và bạn biết, nếu bóng có rơi xuống nước mà không ai thấy, người chơi golf thật sự vẫn tự cộng gậy ấy. <button class="cue" data-cue="safe">Chơi lại hố</button></p>',
    '<p>Bệ phát bóng ở đầu bài giờ là một bàn cờ: bạn nhìn thấy fairway, hồ, bẫy cát và cả vùng rơi của từng cây gậy. Chọn đánh an toàn không phải là nhát gan; đó là chơi theo đúng khả năng của mình.</p>',
    '<p>Hồ nước ở đầu bài là một bài toán xác suất mà người chơi phải giải trong vài chục giây, dưới áp lực, rồi tự ghi kết quả một cách trung thực. Golf dạy ta một điều hiếm: chơi giỏi và chơi thật thà là cùng một kỹ năng.</p>'
  ], challenge: [
    '<p>Lần tới xem golf, trước mỗi cú đánh hãy đoán người chơi cầm gậy nào và nhắm vào đâu. Đoán đúng mấy lần?</p>',
    '<p>Ra sân tập, đánh 10 bóng cùng một gậy. Đếm bao nhiêu bóng rơi trong một vùng rộng 20 m – đó là “fairway” của riêng bạn.</p>',
    '<p>Chọn một hố bạn hay chơi, ước lượng xác suất xuống nước của phương án mạo hiểm và tính kỳ vọng gậy cho hai phương án.</p>'
  ] },
  warn: '<p><b>Ai cần lưu ý</b></p><ul><li>Cú vung golf xoay thân mạnh: người đau lưng, thoát vị đĩa đệm, mới mổ vai hay khớp háng nên hỏi bác sĩ, và luôn khởi động trước – xem <a href="khoi-dong-va-gian-co-dung-cach.html">Khởi động và giãn cơ đúng cách</a>.</li><li>Một vòng 18 hố có thể đi bộ nhiều cây số dưới nắng: đội mũ, bôi kem chống nắng, uống nước đều.</li><li>Có sấm sét: rời sân ngay, không trú dưới cây đứng một mình.</li></ul>',
  next: [
    ['Luật golf cho người chơi phong trào', 'Những thay đổi từ 2019 và 2023 hay gặp nhất trên sân.'],
    ['Strokes gained', 'Đo từng cú đánh bằng con số – cách tuyển thủ tìm điểm yếu.'],
    ['Handicap thế giới (WHS)', 'Điểm chấp tính thế nào và vì sao phải ghi điểm trung thực.']
  ]
};

/* ===== TẦNG 3 – "ĐÀO SÂU" cho người đọc khó tính ===== */
window.GUIDE.deep = {
  lichsu: [
    ['1457: bị cấm để còn tập bắn cung', '<p>Một đạo luật của quốc hội Scotland dưới thời vua James II năm 1457 cấm cả golf lẫn bóng đá, vì dân mải chơi mà bỏ tập bắn cung – thứ cần cho chiến tranh. Lệnh cấm không ngăn được ai: golf tiếp tục sống trên những dải đất cát ven biển (links) mà cừu và gió đã san phẳng.</p><p>Năm 1744, hội người chơi golf ở Leith (Edinburgh) viết 13 điều luật đầu tiên. Năm 1754, Hội golf St Andrews ra đời; năm 1834 được vua William IV ban danh hiệu “Royal and Ancient” – tức R&A ngày nay.</p>'],
    ['Quả bóng thay đổi, sân phải dài ra', '<p>Bóng nhồi lông vũ đắt và dễ hỏng; bóng nhựa gutta-percha (giữa thế kỷ 19) rẻ và bền, giúp golf phổ biến; bóng lõi cao su cuối thế kỷ 19 bay xa hơn hẳn. Mỗi bước tiến của bóng lại làm các sân cổ “ngắn” đi.</p><p>Cuối năm 2023, R&A và USGA công bố sẽ siết chuẩn thử nghiệm độ xa của bóng, dự kiến áp dụng cho giải chuyên nghiệp từ 2028 và cho mọi người chơi từ 2030.</p><p class="debate"><b>Tranh luận:</b> người ủng hộ nói phải giữ các sân lịch sử khỏi bị “vô hiệu hóa” và tránh xây sân ngày càng dài, tốn đất, tốn nước. Người phản đối nói người chơi phong trào hầu như không đánh xa tới mức gây vấn đề, nên không cần bị ảnh hưởng.</p>']
  ],
  luat: [
    ['Bóng vào hồ: các cách xử lý theo Luật 17', '<ol class="steps"><li><b>Đánh luôn</b> như bóng đang nằm (nếu đánh được) – không bị phạt.</li><li><b>Gậy và khoảng cách:</b> cộng 1 gậy, đánh lại từ chỗ vừa đánh.</li><li><b>Lùi theo đường thẳng:</b> cộng 1 gậy, giữ điểm bóng bay qua mép hồ thẳng hàng với cờ, lùi xa bao nhiêu tùy ý rồi thả.</li><li><b>Thả bên cạnh</b> (chỉ với khu vực phạt cọc đỏ): cộng 1 gậy, thả trong phạm vi 2 chiều dài gậy tính từ điểm bóng bay qua mép, không gần lỗ hơn.</li></ol><p>Trên sân 3D, bài dùng cách 4. Một cú đánh hỏng vì vậy tốn ít nhất 1 gậy, nhưng chọn cách gỡ khôn ngoan có thể cứu cả hố.</p>'],
    ['Thẻ điểm: chỗ luật nghiêm khắc nhất', '<p>Trong đấu gậy, một người khác (người ghi điểm) chứng nhận thẻ, nhưng chính người chơi chịu trách nhiệm điểm từng hố. Luật 3.3b:</p><ul><li>Ghi <b>cao hơn</b> số gậy thật → giữ nguyên số cao đó.</li><li>Ghi <b>thấp hơn</b> → truất quyền.</li><li>Ngoại lệ (từ 2019): nếu điểm thấp hơn chỉ vì người chơi <i>không biết</i> mình đã bị phạt, không bị truất quyền mà phải cộng gậy phạt bị bỏ sót và thêm 2 gậy phạt.</li></ul><p>Ngoại lệ ấy cho thấy tinh thần của luật golf: phân biệt người lỡ không biết với người cố tình không khai. <button class="cue" data-cue="risk">Thử lại tình huống “lờ đi”</button></p>'],
    ['Những con số trong luật và thiết bị', '<table class="mini"><tr><th>Con số</th><th>Ý nghĩa</th></tr><tr><td>108 mm</td><td>đường kính lỗ (4,25 inch), sâu ít nhất 101,6 mm</td></tr><tr><td>≥ 42,67 mm; ≤ 45,93 g</td><td>đường kính và khối lượng bóng</td></tr><tr><td>14</td><td>số gậy tối đa (từ 1938)</td></tr><tr><td>3 phút</td><td>thời gian tìm bóng (từ 2019, trước là 5)</td></tr><tr><td>độ cao đầu gối</td><td>độ cao thả bóng khi được gỡ (từ 2019)</td></tr></table>']
  ],
  chienthuat: [
    ['Tính kỳ vọng gậy cho hố ở đầu bài', '<p>Giả sử (số liệu minh họa cho một người chơi phong trào):</p><div class="calc">AN TOÀN: không xuống nước. 70% xong hố 4 gậy, 30% xong 5 gậy<br>  E = 0,7×4 + 0,3×5 = 4,30 gậy<br>MẠO HIỂM: 55% qua hồ (khi đó 30% xong 3 gậy, 70% xong 4 gậy → 3,70)<br>          45% xuống nước (trung bình 5,5 gậy kể cả phạt)<br>  E = 0,55×3,70 + 0,45×5,5 = 4,51 gậy<br>HOÀ VỐN khi: p×3,70 + (1−p)×5,5 = 4,30  →  p ≈ 0,67</div><p>Nghĩa là người này chỉ nên cắt qua hồ nếu qua được ít nhất 2 lần trong 3. Chơi mỗi phương án nhiều lần trên sân 3D (ở Tầng 2–3 bài sẽ cộng điểm trung bình cho bạn) để thấy con số của chính mô phỏng.</p>'],
    ['Độ lệch nhỏ, hậu quả lớn', '<p>Độ lệch ngang ≈ quãng bay × sin(góc lệch):</p><table class="mini"><tr><th>Quãng bay</th><th>Lệch 3°</th><th>Lệch 6°</th></tr><tr><td>130 m (sắt 7)</td><td>≈ 7 m</td><td>≈ 14 m</td></tr><tr><td>200 m (driver)</td><td>≈ 10 m</td><td>≈ 21 m</td></tr></table><p>Fairway thường rộng vài chục mét, nên chỉ vài độ lệch là đủ đưa bóng ra cỏ dài hay xuống nước. Vì thế người chơi giỏi chọn gậy ngắn hơn khi đường đánh hẹp. <button class="cue" data-cue="club-driver">Đánh thử driver</button></p>'],
    ['Strokes gained: chấm điểm từng cú đánh', '<p>Với mỗi vị trí trên sân, người ta tính từ dữ liệu hàng triệu cú đánh “số gậy trung bình còn cần để xong hố”. Khi đó:</p><div class="calc">Gậy kiếm được = (kỳ vọng trước cú đánh) − (kỳ vọng sau cú đánh) − 1<br>Ví dụ giả định: phát bóng hố par 4, kỳ vọng 4,0<br>  sau cú phát bóng còn kỳ vọng 2,8  →  4,0 − 2,8 − 1 = +0,2 (tốt hơn trung bình)<br>  nếu bóng vào cỏ dài, còn 3,3      →  4,0 − 3,3 − 1 = −0,3</div><p>Nhờ cách tính này, phân tích của giáo sư Mark Broadie chỉ ra rằng các cú đánh dài (phát bóng, tiếp cận green) thường tạo khác biệt giữa tuyển thủ nhiều hơn người ta vẫn nghĩ, so với cú gạt.</p>']
  ],
  cachxem: [
    ['Đọc bảng điểm một giải đấu', '<p><b>−12</b> nghĩa là tổng số gậy thấp hơn tổng par 12 gậy; <b>E</b> là bằng par. Cột “thru” cho biết người chơi đã xong mấy hố hôm nay. Ở các giải 4 vòng (72 hố), sau 2 vòng thường có <b>vòng loại cắt</b>: chỉ những người điểm tốt nhất được chơi tiếp cuối tuần.</p>'],
    ['Vì sao khán giả im lặng', '<p>Golf là môn hiếm hoi mà hàng nghìn người cùng nín thở trước mỗi cú đánh: một tiếng máy ảnh lúc người chơi vung gậy có thể làm hỏng cả cú đánh. Sự im lặng ấy là một phần của trò chơi – và tiếng reo bùng lên khi bóng lăn xuống lỗ vì thế mới vang dội đến vậy.</p>']
  ],
  thuatngu: [
    ['Handicap tính thế nào (WHS)', '<div class="calc">Điểm chênh của một vòng = (113 / Slope Rating) × (Số gậy đã điều chỉnh − Course Rating − PCC)<br>Handicap Index = trung bình 8 điểm chênh tốt nhất trong 20 vòng gần nhất<br>Course Handicap = Handicap Index × (Slope / 113) + (Course Rating − Par)</div><p><b>Course Rating</b> là số gậy một người chơi giỏi (handicap 0) dự kiến đánh trên sân đó; <b>Slope</b> đo độ khó tăng thêm với người chơi kém hơn (113 là mức chuẩn); <b>PCC</b> là điều chỉnh khi thời tiết, sân bãi hôm ấy khác thường. Vì công thức dựa hoàn toàn vào điểm tự ghi, một người khai gian sẽ làm sai cả hệ thống – trung thực không chỉ là đạo đức mà là kỹ thuật.</p>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" (quy tắc viết bài từ 9/12/2026) */
window.GUIDE.where = {
 "title": "Phổ biến ở đâu – giải nào để xem",
 "t": [
  "<p>Golf phổ biến nhất ở <b>Mỹ</b> – nơi có nhiều sân golf nhất thế giới – rồi đến Anh (Scotland là quê hương của golf), Nhật, Hàn Quốc, Canada, Úc.</p><p>Lý do: golf cần đất rộng, cỏ được chăm kỹ và khá tốn tiền, nên phát triển mạnh ở những nơi vừa có đất vừa có tầng lớp trung lưu đông.</p>",
  "<p>Ở Scotland, golf từng chơi trên những dải đất cát ven biển không trồng trọt được – miễn phí, ai cũng chơi. Sang Mỹ và Nhật, golf gắn với câu lạc bộ, gặp gỡ làm ăn. Hàn Quốc trở thành cường quốc golf nữ sau năm 1998, khi Pak Se-ri vô địch US Women’s Open và truyền cảm hứng cho cả một thế hệ.</p><p>Ở Việt Nam, sân golf mọc nhiều ở ven đô và vùng du lịch biển; người chơi phần lớn là doanh nhân và khách du lịch golf.</p>",
  "<p>Golf nam có bốn giải lớn nhất (“major”): The Masters (tháng 4, Augusta, Mỹ), PGA Championship (tháng 5), US Open (tháng 6), The Open (tháng 7, Anh). Golf nữ có năm major của LPGA. Ryder Cup – đồng đội châu Âu đấu Mỹ – được nhiều người coi là giải hấp dẫn nhất để xem vì đấu theo từng lỗ, từng cặp.</p>"
 ],
 "events": [
  [
   "The Masters",
   "tháng 4 hằng năm",
   "Augusta, Georgia, Mỹ",
   "kênh YouTube chính thức của giải (tóm tắt từng ngày)"
  ],
  [
   "The Open Championship",
   "tháng 7 hằng năm",
   "một sân ven biển ở Anh",
   "kênh YouTube “The Open”"
  ],
  [
   "US Open, PGA Championship",
   "tháng 6 và tháng 5",
   "Mỹ",
   "kênh YouTube của USGA và PGA of America"
  ],
  [
   "Ryder Cup",
   "2 năm một lần; 13–19/9/2027",
   "Adare Manor, Ireland",
   "kênh YouTube “Ryder Cup”; trực tiếp trên đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ]
 ]
};
