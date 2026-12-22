/* Nội dung bài "Curling cho người mới: quét để đi thêm" – khung ở js/guide.js, minh họa ở stage-curling.js
   Viết 22/12/2026. Luật theo World Curling, bản 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'curling-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: viên đá đi quá thẳng', t: [
    '<p>Cortina, 21/2/2026, chung kết nam. Hiệp cuối, viên đá cuối. Bruce Mouat của đội Anh đang thua 6 – 8. Trong nhà có hai viên đá của Canada. Anh phải đánh bật <b>cả hai</b>.' + C('cortina', 'Xem viên cuối') + '</p>',
    '<p>Anh ngồi xuống bàn đạp, đẩy người đi, thả tay. Viên đá nặng gần hai mươi cân trượt chừng mười giây. Nó cong ít hơn anh chờ. Một viên đỏ văng ra. Viên kia nằm yên. Canada thắng 9 – 6.' + C('cortina', 'Xem lại') + '</p>',
    '<p>Mười giây ấy, không ai được chạm vào đá nữa. Chỉ còn hai người cầm chổi và một người hét. Bài này nói về những việc còn làm được <b>sau khi đã buông tay</b>.' + C('quet', 'Thử quét') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng đá gầm và phép lịch sự', t: [
    '<p>Đá lăn trên băng thì phải êm chứ? Không. Nó <b>gầm</b>, một tiếng trầm, rung cả sàn. Dân Scotland gọi môn này là trò chơi biết gầm.</p>',
    '<p>Đá đi thẳng, thẳng mãi, rồi gần tới nơi mới bắt đầu cong, chậm dần, và chui ra sau một viên khác như thể biết đường. Bạn sẽ nín thở mà không hiểu vì sao.' + C('quet', 'Xem đường cong') + '</p>',
    '<p>Trước trận, hai đội bắt tay và chúc nhau đánh hay. Thua thì tự nhận thua, bắt tay, có khi chưa cần chơi hết hiệp. Ai lỡ chạm chổi vào đá thì tự khai. Chính vì thế, chuyện cãi nhau ở Cortina 2026 mới làm người ta sốc đến vậy.</p>'
  ] },
  blocks: {
    choi: { title: 'Chơi thế nào', t: [
      '<ul><li>Hai đội, mỗi đội <b>bốn người, tám viên đá</b> một hiệp.</li><li>Ném xen kẽ về phía vòng tròn, gọi là <b>nhà</b>.</li><li>Đá của ai gần tâm nhất thì đội đó có điểm.' + C('dem', 'Tập đếm điểm') + '</li></ul>',
      '<p>Olympic đánh <b>mười hiệp</b>, hòa thì thêm hiệp phụ. Mỗi hiệp chỉ một đội có điểm: đếm số viên gần tâm hơn viên tốt nhất của đối phương.</p><p>Mỗi người ném hai viên. Người ném cuối thường là đội trưởng, gọi là <b>skip</b>.</p>',
      '<p>Mỗi đội có 38 phút suy nghĩ cho cả trận. Đá nặng từ 17,24 tới 19,96 kg, làm từ đá granit của Ailsa Craig, một hòn đảo không người ở ngoài khơi Scotland. Đường băng dài 45,7 mét, rộng tối đa 4,75 mét. Phải buông tay trước <b>vạch hog</b>, nếu không viên đá bị loại.</p>'
    ] },
    quet: { title: 'Quét để làm gì', t: [
      '<p>Chổi không chạm đá. Nó chà mặt băng <b>phía trước</b> cho ấm lên một chút, đá chậm lại ít hơn.' + C('nhe', 'Để yên') + C('quet', 'Có quét') + '</p>',
      '<p>Quét thì đá đi <b>xa hơn và thẳng hơn</b>. Không có cách nào làm nó đi ngắn lại. Nên người ném thường cố ý nhẹ tay một chút, để đồng đội còn việc mà làm.</p>',
      '<p>Hai người quét còn là cái đồng hồ: họ đoán đá sẽ dừng ở đâu rồi hô cho đội trưởng. Đội trưởng nhìn hướng, hô quét hay thôi. Từng ấy tiếng hét là một cuộc tính toán ba người, trong hai mươi giây.</p>'
    ] },
    cong: { title: 'Vì sao đá cong', t: [
      '<p>Lúc buông tay, người ném <b>xoay nhẹ</b> tay cầm. Đá xoay chậm và đi cong theo chiều xoay.' + C('phai', 'Xoay thuận') + C('trai', 'Xoay ngược') + '</p>',
      '<p>Cả đường đi nó chỉ xoay hai, ba vòng, vậy mà lệch được tới khoảng một mét rưỡi. Phần lớn độ cong nằm ở <b>đoạn cuối</b>, khi đá đã chậm.</p><p>Mặt băng cũng không phẳng: người ta phun giọt nước nhỏ cho đóng thành hạt. Đá trượt trên đầu các hạt ấy.</p>',
      '<p>Lạ là khoa học vẫn cãi nhau. Cái ly úp trượt trên bàn mà xoay thì cong <b>ngược</b> chiều với viên đá. Nhóm Uppsala cho rằng mép trước của đá cào những vết xước li ti, mép sau đi theo các vết ấy. Một nhóm Nhật Bản thử lần lượt các giả thuyết năm 2020 và chưa thấy bên nào thắng rõ.</p>'
    ] },
    chienthuat: { title: 'Viên cuối là vàng', t: [
      '<p>Đội được ném viên cuối gọi là <b>cầm búa</b>. Ai vừa ghi điểm thì hiệp sau phải ném trước, tức là mất búa.</p>',
      '<p>Cầm búa thì muốn ăn từ <b>hai điểm</b>. Nếu chỉ được một, nhiều đội cố ý để hiệp trắng, không ai có điểm, để giữ búa.</p><p>Không cầm búa thì ép đối phương ăn đúng một điểm, hoặc giỏi hơn là <b>cướp</b> điểm.</p>',
      '<p>Chung kết 2026 là ví dụ đẹp. Tám hiệp đầu hai đội chỉ ăn một hoặc hai điểm mỗi lần. Hiệp 9, Canada cầm búa và lấy <b>ba</b>. Từ 5 – 6 thành 8 – 6. Hiệp 10, đội Anh cầm búa, cần hai, và bị cướp một.' + C('cortina', 'Xem') + '</p>'
    ] },
    cunem: { title: 'Ba kiểu ném', t: [
      '<ul><li><b>Đặt</b>: dừng trong nhà.' + C('quet', 'Xem') + '</li><li><b>Gác</b>: dừng trước nhà để che.' + C('nhe', 'Xem') + '</li><li><b>Đập</b>: bật đá đối phương ra.' + C('dap', 'Xem') + '</li></ul>',
      '<p>Trong <b>năm viên đầu</b> của hiệp, không được đập đá gác của đối phương ra khỏi cuộc.' + C('gac', 'Xem luật') + ' Thiếu luật này, đội đang dẫn chỉ việc đập sạch mọi thứ là thắng.</p>',
      '<p>Có thêm một luật mới hơn: trong năm viên đầu cũng không được <b>gạt nhẹ</b> đá gác đang chạm đường giữa sang bên. Kiểu ném ấy từng giúp đội dẫn điểm né được luật cũ mà không phạm lỗi.</p>'
    ] },
    batdau: { title: 'Xem ở đâu, thử thế nào', t: [
      '<p>Tôi chưa tìm thấy sân curling nào ở Việt Nam mở cho người mới. Gần nhất là Hàn Quốc và Nhật Bản, nhiều nơi có buổi học thử cho khách.</p>',
      '<p>Muốn hiểu bằng tay thì chơi <b>curling trên sàn</b>: viên đá nhựa có bánh xe, trải thảm ra là chơi. Người ngồi xe lăn và người lớn tuổi chơi được ngay. Bi sắt cũng cùng một cái đầu: gần đích, che, đập.</p>',
      '<p>Lên băng thật thì mang giày bọc cao su, quần co giãn. Một chân đi tấm trượt, một chân đạp bàn đạp. Phần khó nhất buổi đầu là trượt người đi mà vẫn giữ thăng bằng khi viên đá đã rời tay.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>End</b>: hiệp.</li><li><b>House</b>: nhà, vòng tròn đích.</li><li><b>Hammer</b>: búa, viên cuối.</li><li><b>Sweep</b>: quét.' + C('quet', 'Xem') + '</li></ul>',
      '<ul><li><b>Draw</b>: đặt. <b>Guard</b>: gác. <b>Takeout</b>: đập.' + C('dap', 'Xem') + '</li><li><b>Steal</b>: cướp điểm khi không cầm búa.</li><li><b>Blank end</b>: hiệp trắng.</li><li><b>Hurry!</b>: quét mạnh lên!</li></ul>',
      '<ul><li><b>Weight</b>: lực ném.</li><li><b>Freeze</b>: đặt dính vào viên khác.</li><li><b>Hit and roll</b>: đập rồi lăn vào chỗ khuất.</li><li><b>Pebble</b>: hạt băng.</li><li><b>Hog line</b>: vạch phải buông tay.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Bốn người lau nhà và một người la hét. Hai tiếng sau tôi vẫn chưa tắt.', order: ['choi', 'quet', 'cunem', 'chienthuat', 'cong', 'batdau', 'thuatngu'],
      notes: { choi: 'Chỉ cần nhìn: viên gần tâm nhất màu gì?', chienthuat: 'Hỏi ngay từ đầu hiệp: ai ném cuối? Từ đó mọi thứ dễ hiểu.' } },
    { id: 'choi-co', name: 'Người chơi cờ', icon: '♟️', intro: 'Người ta gọi đây là cờ vua trên băng. Để tôi kiểm tra.', order: ['chienthuat', 'cunem', 'choi', 'quet', 'cong', 'batdau', 'thuatngu'],
      notes: { chienthuat: 'Chịu mất một hiệp để giữ quyền đi cuối. Đúng là cờ.', cunem: 'Khác cờ ở chỗ: nghĩ ra nước hay rồi vẫn có thể làm hỏng.' } },
    { id: 'noi-tro', name: 'Người lau nhà', icon: '🧹', intro: 'Tôi quét nhà mỗi ngày hai lần. Chưa ai trao huy chương.', order: ['quet', 'choi', 'cong', 'cunem', 'chienthuat', 'batdau', 'thuatngu'],
      notes: { quet: 'Tì cả người lên chổi, chà nhanh hết sức hai mươi giây. Đây là quét nhà kiểu chạy nước rút.', cong: 'Sàn không phẳng mới trơn. Điều này thì tôi không ngờ.' } },
    { id: 'nha-khoa-hoc', name: 'Nhà vật lý', icon: '🔬', intro: 'Một viên đá, một mặt băng, và chúng tôi vẫn chưa thống nhất được vì sao nó cong.', order: ['cong', 'quet', 'cunem', 'choi', 'chienthuat', 'batdau', 'thuatngu'],
      notes: { cong: 'Hãy vui khi thấy một câu hỏi đơn giản chưa có câu trả lời. Còn việc để làm.', quet: 'Ma sát sinh nhiệt, nhiệt làm giảm ma sát. Vòng tròn này tôi thích.' } },
    { id: 'ong-ba', name: 'Ông bà', icon: '👵', intro: 'Có người hơn năm mươi tuổi vẫn thi Olympic. Tôi ngồi gần tivi thêm một chút.', order: ['batdau', 'choi', 'cunem', 'quet', 'chienthuat', 'cong', 'thuatngu'],
      notes: { batdau: 'Loại đá có bánh xe chơi ngay trong phòng khách, không cần cúi nhiều.', choi: 'Tám viên mỗi bên, đếm viên gần nhất. Cháu tôi hiểu sau một hiệp.' } }
  ],
  close: { title: 'Lời kết: trở lại viên cuối', verb: 'xem', t: [
    '<p>Xem lại viên đá ấy. Bây giờ bạn biết: đi quá thẳng nghĩa là nó <b>cong ít hơn</b> người ta tính.' + C('cortina', '▸ Viên cuối cùng') + '</p>',
    '<p>Cả giải ồn ào vì chuyện chạm đá hai lần. Marc Kennedy của Canada bị tố, anh nói mình không làm. Liên đoàn phải nhắc lại luật và cử người đứng canh.' + C('gac', '▸ Khi phạm luật') + '</p>',
    '<p>Sau trận chung kết, chính Kennedy nói về đội vừa thua: đó là đội hay nhất thế giới. Còn Mouat, người đã có tấm bạc bốn năm trước đó, bảo: tôi chưa xong đâu. Viên đá rời tay rồi thì chỉ còn quét và chờ. Nhưng sang trận khác, người ta lại được cầm một viên mới.' + C('quet', '▸ Ném lại một viên') + '</p>'
  ], challenge: [
    '<p>Trên hình, bấm “Để yên” rồi “Có quét”. Hai viên đá cách nhau bao nhiêu mét?</p>',
    '<p>Úp một cái ly thủy tinh trên bàn trơn, vừa đẩy vừa xoay. Nó cong về phía nào? So với chiều cong của viên đá trên hình.</p>',
    '<p>Xem một hiệp. Trước mỗi viên, đoán: đặt, gác hay đập? Đúng 10 trên 16 viên là bạn đã nghĩ như một đội trưởng.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Trên băng, ngã ngửa đập đầu là chấn thương đáng ngại nhất. Buổi đầu nên đội mũ.</li><li>Không bao giờ lùi mà không nhìn: đá đang chạy nặng gần 20 kg.</li><li>Đừng nhấc đá lên khỏi mặt băng. Đẩy nó đi, giữ lưng.</li><li>Khởi động háng, gối, lưng trước khi trượt. Đau gối khi ngồi sâu thì dùng gậy đẩy, đứng mà ném.</li></ul>',
  next: [
    ['Bi sắt', 'Gần đích, che, đập. Không cần băng.'],
    ['Golf', 'Buông tay rồi thì chỉ còn nhìn theo.'],
    ['Khúc côn cầu trên băng', 'Cùng mặt băng, ít phép lịch sự hơn.']
  ]
};
window.GUIDE.deep = {
  quet: [
    ['Cơ chế: đá đi được bao xa', '<div class="calc">quãng đường = v² ÷ (2 × a)<br>a ≈ 0,085 m/giây² → ném 2,1 m/giây đi 25,9 m<br>quét giảm a đi 10% → 28,8 m</div><p>Nhóm nghiên cứu Nhật Bản dùng cách bấm giờ giữa hai vạch cho ra a khoảng 0,07 m/giây² trong một ví dụ. Mức giảm 10% là con số giả định để thấy cơ chế.</p>'],
    ['Bằng chứng: quét có đổi hướng được đá không', '<p>Một nghiên cứu năm 2024 cho máy bắn 78 lần. Quét <b>một nửa bên</b> đường đi thì đá lệch ra khỏi bên được quét, độ tin cậy khoảng 95%. Chính các tác giả nói kết quả này chưa phải phát hiện chắc chắn.</p>']
  ],
  chienthuat: [
    ['Số liệu: chung kết nam 2026', '<table class="mini"><tr><th>Hiệp</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr><tr><td>Canada</td><td>1</td><td>0</td><td>2</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>3</td><td>1</td></tr><tr><td>Anh</td><td>0</td><td>2</td><td>0</td><td>1</td><td>0</td><td>2</td><td>0</td><td>1</td><td>0</td><td>0</td></tr></table>'],
    ['Tranh luận: chạm hai lần', '<p class="debate"><b>Phía nghiêm:</b> đã buông tay cầm mà còn chạm vào phần đá granit khi nó đang chạy tới là phạm luật, dù chỉ một ngón tay. <b>Phía nhẹ hơn:</b> cú chạm nhỏ như vậy gần như không đổi được đường đi, và trước giờ môn này sống bằng sự tự khai. Liên đoàn chọn viết luật rõ hơn và canh kỹ hơn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê gốc là <b>Scotland</b>. Mạnh nhất hiện nay: <b>Canada, Thụy Điển, Thụy Sĩ, Anh</b>. Châu Á có <b>Hàn Quốc, Nhật Bản, Trung Quốc</b>.</p><p><b>Việt Nam</b> gần như chưa có người chơi.</p>',
    '<p>Ở Cortina 2026, Canada giành vàng nam, Thụy Điển giành vàng nữ và vàng đôi nam nữ. Cặp đôi Thụy Điển là hai anh em ruột nhà Wrana.</p>',
    '<p>Đôi nam nữ là cách dễ nhất để bắt đầu xem: hai người, tám hiệp, mỗi đội năm viên một hiệp, ngắn hơn hẳn.</p>'
  ],
  events: [
    ['Vô địch thế giới đôi nam nữ', '4–10/1/2027', 'Lohja, Phần Lan', 'kênh YouTube của World Curling, tùy vùng'],
    ['Vô địch thế giới nữ', '13–21/3/2027', 'chưa công bố nơi đăng cai lúc viết bài', 'kênh YouTube của World Curling, tùy vùng'],
    ['Vô địch thế giới nam', '26/3–4/4/2027', 'Saint John, Canada', 'kênh YouTube của World Curling, tùy vùng'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Lyon, Pháp (môn trên băng)', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
