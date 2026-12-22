/* Nội dung bài "Slackline cho người mới" – khung ở js/guide.js, minh họa ở stage-slackline.js
   Viết 22/12/2026. Eo Messina theo Euronews; kiểu dây, lịch sử, tai nạn theo Wikipedia; kỷ lục theo Guinness. Lực căng là phép tính. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'slackline-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: còn tám mươi mét', t: [
    '<p>Tháng 7/2024, eo biển Messina, giữa nước Ý và đảo Sicilia. Một sợi dây rộng <b>1,9 cm</b>, dài 3.646 mét, treo cao hơn trăm mét trên mặt biển. Jaan Roose, người Estonia, bước ra.</p>',
    '<p>Gần ba tiếng. Gió có lúc 38 cây số một giờ. Anh đi được hơn ba cây rưỡi, xa hơn kỷ lục thế giới hơn tám trăm mét. Rồi <b>còn chừng tám mươi mét</b>, anh ngã.' + C('messina', 'Xem') + '</p>',
    '<p>Dây an toàn giữ anh lại. Theo luật, ngã một lần là không tính kỷ lục. Anh leo lên, đi nốt tám mươi mét cuối. Lúc ấy không còn kỷ lục nào để đi tới cả.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một sợi dây biết trả lời', t: [
    '<p>Đi trên dây xiếc, dây căng cứng. Dây này thì <b>chùng</b>. Bạn run, nó run. Bạn thở ra, nó êm.' + C('buocdi', 'Xem') + '</p>',
    '<p>Mười phút đầu bạn chỉ nghĩ tới cái chân. Một tiếng sau bạn nhận ra mình đã không nghĩ gì khác suốt một tiếng.</p>',
    '<p>Ở công viên, người đi đường dừng lại nhìn. Bao giờ cũng có một đứa trẻ hỏi thử được không. Nó ngã, cười, đứng lên. Người lớn ngã thì nhìn quanh xem có ai thấy không. Đó là khác biệt duy nhất.</p>'
  ] },
  blocks: {
    day: { title: 'Sợi dây', t: [
      '<p>Người mới dùng dây <b>rộng 5 cm</b>, dài 10 tới 15 mét, treo <b>thấp ngang gối</b>.</p>',
      '<p>Dây 2,5 cm thì rung hơn, khó hơn, đi được xa. Bộ cho người mới thường có tăng đơ kiểu cóc để siết và hai tấm lót bảo vệ cây.</p>',
      '<p>Càng dài thì càng võng.' + C('dovong', 'Xem') + ' Dây võng ít thì lực kéo vào cây rất lớn, có khi cả nửa tấn. Đó là lý do phải chọn cây to và siết vừa đủ.</p>'
    ] },
    dungday: { title: 'Đứng lên được', t: [
      '<p>Đặt một chân dọc theo dây. Mắt nhìn đầu dây bên kia. Dồn hết người lên chân ấy, <b>đứng dậy một mạch</b>.' + C('lenday', 'Xem') + '</p>',
      '<p>Chân run bần bật là bình thường. Cơ chưa quen việc sửa thăng bằng nhanh như thế. Chừng nửa tiếng sau nó tự bớt, không cần bạn làm gì.</p>',
      '<p>Gối chùng, hông thấp, chân kia lơ lửng làm bánh lái. Đứng được <b>mười giây trên mỗi chân</b> rồi hãy nghĩ tới bước.</p>'
    ] },
    tay: { title: 'Hai cánh tay', t: [
      '<p>Giơ hai tay <b>cao ngang đầu</b>, lòng bàn tay thả lỏng. Người nghiêng trái thì tay đánh sang trái.' + C('buocdi', 'Xem') + '</p>',
      '<p>Nghe ngược đời. Nhưng tay vung về phía đang ngã thì thân được đẩy lại phía kia. Thân bạn biết việc này từ lâu, chỉ cần đừng ghì tay xuống.</p>',
      '<p>Người mới sửa bằng cả vai. Người chơi lâu sửa bằng cổ tay và hông. Nhìn vào sẽ thấy họ gần như đứng im, và sợi dây thì đang làm việc cật lực dưới chân họ.</p>'
    ] },
    buoc: { title: 'Bước đi', t: [
      '<p>Bàn chân đặt <b>dọc</b> theo dây, gót trước, rồi cả bàn. Bước ngắn. Mắt vẫn nhìn đầu dây.</p>',
      '<p>Sắp ngã thì <b>nhảy xuống</b>, hai chân chạm đất.' + C('nhayxuong', 'Xem') + ' Đừng cố bám. Dây thấp là để nhảy xuống.</p>',
      '<p>Tới giữa dây là khó nhất, vì ở đó võng và lắc nhiều nhất. Ba bước trước khi tới giữa, thở ra và hạ người.</p>'
    ] },
    kieu: { title: 'Các kiểu chơi', t: [
      '<p><b>Trickline</b>: dây nhún, nhào lộn.' + C('nhundai', 'Xem') + ' <b>Longline</b>: đi xa. <b>Waterline</b>: trên mặt nước, ngã thì ướt.</p>',
      '<p><b>Highline</b>: treo trên cao, giữa hai vách núi, có dây an toàn buộc vào người.' + C('messina', 'Xem') + '</p>',
      '<p>Highline là chuyện của người có thầy, có đội dựng dây hai lớp. Từ 2009 tới 2025, hiệp hội quốc tế ghi nhận 10 ca tử vong ở highline. Con số nhỏ. Nhưng nó nằm ở đây để bạn đừng tự học qua mạng.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Bộ dây 5 cm, 15 mét, có lót cây.</li><li>Hai cây to hơn vòng tay ôm nhỏ, cỏ mềm.</li><li>Chân trần hoặc giày đế mỏng.</li></ul>',
      '<p>Mỗi buổi 30 phút, tuần ba buổi. Tuần một: đứng từng chân. Tuần hai: ba bước. Tuần ba: hết dây, nếu trời thương.</p>',
      '<p>Ở Việt Nam, người chơi tụ nhóm nhỏ ở bãi biển, công viên, phòng leo núi. Hỏi ban quản lý trước khi buộc vào cây. Tôi chưa tìm thấy hội chính thức.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Slackline</b>: dây chùng.</li><li><b>Tăng đơ cóc</b>: cái cần gạt để siết dây.</li></ul>',
      '<ul><li><b>Leash</b>: dây an toàn nối người với dây.</li><li><b>Võng</b>: độ trũng khi có người đứng.' + C('dovong', 'Xem') + '</li></ul>',
      '<ul><li><b>Rodeo</b>: dây rất chùng, không căng.</li><li><b>Exposure turn</b>: đứng xoay ngang giữa trời, nhìn thẳng xuống. Nghe tên là biết.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Chân tôi run như máy khâu. Tôi không điều khiển máy khâu ấy.', order: ['day', 'dungday', 'tay', 'buoc', 'batdau', 'kieu', 'thuatngu'],
      notes: { dungday: 'Lần thứ ba mươi mốt, tôi đứng được bốn giây. Tôi kể lại chuyện này nhiều hơn bốn giây.', buoc: 'Bước đầu tiên dễ. Bước thứ hai mới là bước.' } },
    { id: 'nguoi-chay', name: 'Người hay lật cổ chân', icon: '🦶', intro: 'Bác sĩ bảo tập thăng bằng. Tôi tìm được cách vui hơn đứng một chân đánh răng.', order: ['dungday', 'tay', 'day', 'batdau', 'buoc', 'kieu', 'thuatngu'],
      notes: { dungday: 'Cổ chân đang đau thì chờ khỏi hẳn, hỏi người điều trị rồi hãy lên dây.', tay: 'Hai tháng sau, đi vỉa hè gập ghềnh tôi không nhìn xuống nữa.' } },
    { id: 'thien', name: 'Người hay lo', icon: '🧘', intro: 'Ngồi thiền thì tôi nghĩ tới việc. Đứng trên dây thì không kịp nghĩ.', order: ['tay', 'dungday', 'buoc', 'day', 'batdau', 'kieu', 'thuatngu'],
      notes: { tay: 'Thở ra. Dây êm. Hóa ra nãy giờ là tôi rung nó.', buoc: 'Nhìn cuối dây. Nhìn chân là nhìn cái sợ.' } },
    { id: 'leo-nui', name: 'Dân leo núi', icon: '🧗', intro: 'Ngày mưa không leo được, bạn tôi căng dây giữa hai gốc cây. Từ đó mất luôn ngày nắng.', order: ['kieu', 'day', 'dungday', 'tay', 'buoc', 'batdau', 'thuatngu'],
      notes: { kieu: 'Môn này vốn do dân leo núi nghĩ ra lúc rảnh.', day: 'Lực ngang gấp mấy lần người. Ai từng buộc neo sẽ tôn trọng gốc cây.' } },
    { id: 'gia-dinh', name: 'Gia đình đi cắm trại', icon: '🏕️', intro: 'Tôi đi pha trà. Quay lại thì cả nhà xếp hàng trước sợi dây.', order: ['batdau', 'day', 'dungday', 'buoc', 'tay', 'kieu', 'thuatngu'],
      notes: { batdau: 'Căng thêm một dây ngang đầu cho trẻ vịn. Tự tin hẳn.', buoc: 'Dẫn tay con đi, nhưng để con tự đứng.' } }
  ],
  close: { title: 'Lời kết: tám mươi mét cuối', verb: 'bước', t: [
    '<p>Tôi cứ nghĩ về đoạn sau khi anh ngã. Kỷ lục mất rồi. Người mỏi. Có thể bảo thuyền tới đón, không ai trách.</p>',
    '<p>Anh leo lại lên dây và đi tiếp.' + C('messina', '▸ Xem lại') + ' Tới bờ bên kia, anh nói mình siêu vui, hơi mệt.</p>',
    '<p>Chúng ta hay được dạy đi cho tới đích. Ít ai dạy đi tiếp khi cái đích đã bị gạch đi rồi. Tám mươi mét ấy không có trong sách kỷ lục. Tôi chép nó vào đây.</p>'
  ], challenge: [
    '<p>Xem cảnh bước đi ở tốc độ Chậm. Khi người nghiêng sang một bên, hai tay đánh về phía nào?</p>',
    '<p>Đứng một chân trên nền nhà, mắt nhìn một điểm xa, 30 giây. Rồi nhắm mắt, thử lại.</p>',
    '<p>Nghĩ tới một việc mình đã bỏ dở vì không còn được tính điểm. Làm nốt một đoạn nhỏ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Dây ngang gối, không cao hơn. Bên dưới là cỏ hoặc cát, không gốc cây, không đá.</li><li>Chỉ buộc vào cây to khỏe, có lót; không buộc vào cột, tường, xe.</li><li>Không ai đứng thẳng hàng phía sau tăng đơ khi siết.</li><li>Treo khăn màu lên dây cho người đi đường và xe đạp thấy; xong thì tháo.</li><li>Trên cao, trên nước sâu: chỉ đi với người có chuyên môn.</li></ul>',
  next: [
    ['Leo núi thể thao', 'Nơi môn này bắt đầu.'],
    ['Yoga', 'Cũng thăng bằng, trên mặt đất đứng yên.'],
    ['Lướt sóng', 'Một mặt phẳng khác không chịu nằm im.']
  ]
};
window.GUIDE.deep = {
  day: [
    ['Phép tính: gốc cây chịu bao nhiêu', '<div class="calc">người 60 kg đứng giữa dây dài 15 m, dây võng 0,4 m<br>lực kéo mỗi đầu ≈ trọng lượng × dài ÷ (4 × võng)<br>= 60 × 15 ÷ 1,6 ≈ <b>560 kg lực</b></div><p>Để võng 0,8 m thì còn một nửa. Vì vậy siết hết cỡ không làm bạn giỏi hơn, chỉ làm cái cây khổ hơn.</p>']
  ],
  kieu: [
    ['Bảng: ba con số ở eo Messina', '<table class="mini"><tr><td>Dây dài</td><td>3.646 m</td></tr><tr><td>Thời gian</td><td>2 giờ 57 phút</td></tr><tr><td>Kỷ lục được công nhận</td><td>2.710 m (Pháp, 2022)</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Bắt đầu từ dân leo núi ở <b>Mỹ</b> cuối thập niên 1970, nay mạnh ở Đức, Pháp, Thụy Sĩ, Estonia, Brazil.</p>',
    '<p>Tháng 10/2025, sáu người đi highline cao chừng <b>1.008 mét</b> bên trên thác Angel, Venezuela, thác cao nhất thế giới. Họ đặt tên sợi dây là “Amanöm”, nghĩa là đẹp nhất.</p>',
    '<p>Xem lần đầu: đừng xem cảnh quay từ máy bay. Tìm cảnh quay <b>bàn chân</b>. Bạn sẽ thấy sợi dây không bao giờ đứng yên, kể cả khi người đứng yên.</p>'
  ],
  events: [
    ['Các liên hoan highline', 'mùa hè', 'Pháp, Thụy Sĩ, Ba Lan, Brazil…', 'trang của Hiệp hội Slackline quốc tế'],
    ['Phim về Jaan Roose', 'lúc nào cũng được', 'trên mạng', 'YouTube, tìm “Jaan Roose Messina”'],
    ['Nhóm chơi ở Việt Nam', 'chiều cuối tuần, tùy nhóm', 'bãi biển, công viên, phòng leo núi', 'tìm chữ “slackline” trên mạng xã hội']
  ]
};
})();
