/* Nội dung bài "Bóng né (dodgeball) cho người mới" – khung ở js/guide.js, minh họa ở stage-bong-ne.js
   Viết 22/12/2026. Luật theo bản bóng xốp WDBF 2026; chung kết Bangkok theo Bernama, The Rakyat Post; Sài Gòn 2012 theo Tuổi Trẻ. Tốc độ ném là ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-ne-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: vô địch thế giới mà ít ai hay', t: [
    '<p>Bangkok, tối 12/12/2026. Malaysia thắng Canada <b>8 – 3</b>, lần đầu vô địch thế giới bóng né, nội dung nam nữ chung đội. Trong đội có cả học sinh đang đi học.' + C('bangkok', 'Xem') + '</p>',
    '<p>Mấy hôm sau, một tờ báo trong nước đặt tít đại ý: chúng ta vừa có vàng thế giới, và gần như không ai để ý. Hơn 1.400 người từ 36 nước dự giải ấy. Tôi cũng vừa mới biết.</p>',
    '<p>Mà thật ra ai cũng từng chơi môn này rồi. Giờ ra chơi, một quả bóng nhựa, hai phe, đứa nào trúng thì ra. Chỉ là hồi đó không ai bảo chúng ta rằng có <b>giải thế giới</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một giây đổi phe', t: [
    '<p>Ba người còn lại đấu một người. Tưởng xong. Người ấy <b>bắt</b> được một quả. Một ra, một vào. Hai đấu hai.' + C('batbong', 'Xem') + '</p>',
    '<p>Ít môn nào mà người sắp thua lại được cả khán đài đứng về phía mình như thế này.</p>',
    '<p>Và đây là môn mà <b>tránh</b> cũng là một kỹ năng được vỗ tay. Tôi nghĩ người lớn chúng ta cần thêm vài môn như vậy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Mỗi đội <b>6 người</b>, có 6 quả bóng.</li><li>Bị ném trúng: <b>ra</b>.' + C('nemtrung', 'Xem') + '</li><li>Bắt được bóng họ ném: <b>họ ra, bạn mình vào</b>.' + C('batbong', 'Xem') + '</li><li>Hết người trước là thua ván.' + C('motvan', 'Xem một ván') + '</li></ol>',
      '<p>Giẫm ra ngoài vạch là ra. Bóng nảy sàn rồi mới trúng thì không tính. Đang cầm bóng thì được lấy nó mà <b>đỡ</b>.' + C('chanbong', 'Xem') + '</p>',
      '<p>Giữ bóng thì có <b>10 giây</b> để ném.' + C('muoigiay', 'Xem') + ' Ván quá ba phút: cấm đỡ, đánh tới khi một bên hết người. Trận gồm hai hiệp 20 phút, ai thắng nhiều ván hơn thì thắng. Có hai loại bóng thi đấu: bóng xốp và bóng vải, luật hơi khác nhau.</p>'
    ] },
    tranh: { title: 'Ba giây đầu', t: [
      '<p>Bóng nằm trên vạch giữa. Có hiệu thì chạy lên, lấy <b>ba quả bên phải</b> mình.' + C('tranhbong', 'Xem') + '</p>',
      '<p>Lấy xong phải lùi qua vạch của mình, cách vạch giữa <b>3 mét</b>, rồi mới được ném.</p>',
      '<p>Đừng cử người ném hay nhất đi tranh bóng. Cử người <b>chạy nhanh và dừng giỏi</b>. Chơi vui thì cho mỗi bên sẵn ba quả, khỏi tranh. Đỡ được khối va đầu.</p>'
    ] },
    nemb: { title: 'Ném', t: [
      '<p>Nhắm vào <b>ngực tới gối</b>. Đầu thì xa, chân thì nhỏ.</p>',
      '<p>Bước chân đối diện lên, xoay hông, vai, rồi tay. Ném một mình thì họ né được hoặc bắt được. <b>Hai người ném cùng một người, cùng lúc</b> thì khó hơn nhiều.' + C('muoigiay', 'Cả đội cùng ném') + '</p>',
      '<p>Đừng ném người đang nhìn mình chờ bắt. Ném người đang cúi nhặt bóng, đang nói chuyện, hoặc vừa ném xong còn chúi người. Nghe thì hèn. Trong môn này người ta gọi đó là <b>đọc tình huống</b>.</p>'
    ] },
    ne: { title: 'Né', t: [
      '<p>Gối chùng, nhìn <b>tay người ném</b>. Tay vung ra thì mới né.' + C('nemhut', 'Xem') + '</p>',
      '<p>Đứng cách họ xa nhất có thể mà không giẫm vạch. Quả 70 km/h bay chín mét hết chừng <b>nửa giây</b>, người ta cần gần một nửa số đó chỉ để nhận ra.</p>',
      '<p>Đứng giữa sân là ăn đòn từ hai bên. Đứng sát góc thì hết đường chạy. Chỗ tốt là gần vạch cuối, chừa mỗi bên một sải tay. Và luôn biết những quả bóng chưa ném đang ở tay ai.</p>'
    ] },
    bat: { title: 'Bắt', t: [
      '<p>Hai tay ngửa, ôm bóng vào <b>bụng</b>, cúi người trùm lên.' + C('batbong', 'Xem') + '</p>',
      '<p>Bắt được là lời hai người. Bắt hụt là mất chính mình. Vậy chỉ nên bắt quả <b>tới thẳng bụng</b>, còn lại thì né.</p>',
      '<p>Tính thử: bắt được <b>hơn một phần ba</b> số lần thì đã có lãi, nếu tính bằng số người chênh lệch. Người mới thường bắt ít hơn mức ấy. Tập với bóng xốp nhẹ, từ năm mét, hai mươi quả mỗi buổi.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Sân cầu lông hoặc sân bóng chuyền.</li><li>Sáu quả <b>bóng xốp mềm</b>. Đừng dùng bóng rổ.</li><li>Mười hai người, hoặc tám cũng vui.</li></ul>',
      '<p>Ở TP.HCM, Tuổi Trẻ từng kể về một nhóm sinh viên và dân văn phòng chơi tối thứ Hai, thứ Tư ở sân Phan Đình Phùng, từ năm 2012. Giờ muốn chơi thì tìm nhóm trên mạng xã hội, hoặc tự rủ.</p>',
      '<p>Bày cho trẻ con thì thêm một luật: ai bị loại ra ngoài phải làm mười cái nhảy rồi <b>được vào lại</b>. Nếu không, đứa chơi yếu nhất sẽ ngồi nhiều nhất, và nó mới là đứa cần chơi nhất.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Out</b>: bị loại khỏi ván.</li><li><b>Catch</b>: bắt gọn.' + C('batbong', 'Xem') + '</li><li><b>Block</b>: lấy bóng đỡ bóng.</li></ul>',
      '<ul><li><b>Opening rush</b>: tranh bóng đầu ván.</li><li><b>Burden</b>: đội đang bị buộc phải ném.</li><li><b>Set</b>: một ván.</li></ul>',
      '<ul><li><b>Trap</b>: bóng chạm sàn và tay cùng lúc, không tính là bắt.</li><li><b>No-blocking</b>: giai đoạn cấm đỡ.</li><li><b>Foam, cloth</b>: bóng xốp, bóng vải.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Hồi lớp bốn tôi luôn bị loại đầu tiên. Ba mươi năm sau tôi quay lại phục thù. Bị loại thứ hai.', order: ['luat', 'ne', 'nemb', 'bat', 'batdau', 'tranh', 'thuatngu'],
      notes: { ne: 'Tôi né rất đẹp, vào đúng quả thứ hai.', bat: 'Bắt được một quả. Tôi kể chuyện đó cả tuần.' } },
    { id: 'thay-co', name: 'Thầy cô thể dục', icon: '🏫', intro: 'Môn các em thích nhất, và cũng là môn dễ làm một em buồn nhất.', order: ['batdau', 'luat', 'tranh', 'ne', 'bat', 'nemb', 'thuatngu'],
      notes: { batdau: 'Bóng xốp. Không ném đầu. Bị loại thì được quay lại. Ba điều đó đổi hẳn tiết học.', tranh: 'Tôi bỏ hẳn phần chạy tranh. Số lần va trán giảm về không.' } },
    { id: 'cong-ty', name: 'Đội công ty', icon: '🏢', intro: 'Hoạt động gắn kết. Tôi ném trúng sếp. Chúng tôi vẫn gắn kết.', order: ['luat', 'batdau', 'nemb', 'bat', 'ne', 'tranh', 'thuatngu'],
      notes: { nemb: 'Phòng kế toán ném đồng loạt, đúng giây thứ chín. Đáng sợ.', bat: 'Người ít nói nhất phòng bắt ba quả liền. Giờ ai cũng biết tên chị.' } },
    { id: 'dan-bong-nem', name: 'Dân bóng ném', icon: '🤾', intro: 'Tay tôi mạnh. Hóa ra tay mạnh thì ném ra những quả rất dễ bắt.', order: ['nemb', 'bat', 'ne', 'luat', 'tranh', 'batdau', 'thuatngu'],
      notes: { nemb: 'Thấp xuống. Ngang gối thì không ai bắt được.', ne: 'Không có thủ môn. Tôi chính là khung thành.' } },
    { id: 'khan-gia', name: 'Người xem', icon: '📺', intro: 'Sáu quả bóng bay cùng lúc. Tôi chọn nhìn một người thôi.', order: ['luat', 'tranh', 'bat', 'nemb', 'ne', 'batdau', 'thuatngu'],
      notes: { tranh: 'Ai lùi về nhanh nhất thường thắng ván.', bat: 'Để ý hàng người ngồi ngoài: có bắt bóng là họ đứng dậy hết.' } }
  ],
  close: { title: 'Lời kết: trở lại Bangkok', verb: 'né', t: [
    '<p>Tám – ba. Họ ôm nhau trong một nhà thi đấu ở Bangkok, và ở nhà thì tối thứ Bảy vẫn bình thường.' + C('bangkok', '▸ Xem lại') + '</p>',
    '<p>Tôi nghĩ phần lớn những việc hay trên đời được làm trong cảnh ấy: gần như không ai để ý. Họ vẫn tập. Đó mới là phần khó, khó hơn ném trúng.</p>',
    '<p>Còn đứa bé luôn bị loại đầu tiên ở giờ ra chơi năm nào, nếu đang đọc bài này: gối chùng xuống, nhìn tay họ.' + C('nemhut', '▸ Né') + '</p>'
  ], challenge: [
    '<p>Bấm “Chậm”, xem cú né, tìm đúng lúc người xanh bắt đầu cúi. Trước hay sau khi tay vung ra?</p>',
    '<p>Hai người, một quả bóng mềm, năm mét. Bắt hai mươi quả vào bụng. Được mấy?</p>',
    '<p>Rủ tám người, mượn sân cầu lông một tiếng. Chơi ba ván là đủ kể một tháng.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Chỉ dùng bóng xốp hoặc bóng vải mềm.</li><li>Không cố ý ném đầu; người đang ngồi, đang ngã thì không ném.</li><li>Bỏ kính, trang sức. Cần kính thì đeo kính thể thao.</li><li>Khởi động vai và khuỷu trước, ném nhẹ mười quả đầu.</li><li>Va đầu mà choáng: nghỉ hẳn buổi đó và đi khám.</li></ul>',
  next: [
    ['Bóng ném', 'Có khung thành, để khỏi nhắm vào nhau.'],
    ['Bóng mềm', 'Ném và bắt, xa hơn nhiều.'],
    ['Kabaddi', 'Cũng chạm là ra, cũng cứu bạn vào lại.']
  ]
};
window.GUIDE.deep = {
  ne: [
    ['Phép tính: nửa giây chia thế nào', '<div class="calc">70 km/h = 19,4 m/s<br>9 m ÷ 19,4 = 0,46 giây<br>nhận ra và phản ứng: chừng 0,2 – 0,25 giây<br>còn lại để nhúc nhích: chừng 0,2 giây</div><p>Vì thế không ai né bằng cách nhìn quả bóng. Người ta nhìn vai và tay người ném.</p>']
  ],
  bat: [
    ['Phép tính: khi nào nên bắt', '<div class="calc">bắt được: họ mất 1, mình thêm 1 → lời 2<br>bắt hụt: mình mất 1 → lỗ 1<br>hòa vốn khi 2 × p = 1 × (1 − p)<br>p = 1/3</div><p>So với việc đứng yên không làm gì. Né được chắc chắn thì vẫn hơn. Và chỉ lời 2 khi bên mình đang có người ngồi ngoài.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Canada, Mỹ, Áo, Anh, Malaysia, Úc</b>. Trường học ở Mỹ thì gần như ai cũng từng chơi.</p>',
    '<p>Giải thế giới tháng 12/2026 ở Bangkok: Malaysia vàng đồng đội nam nữ bóng xốp, Úc vàng nữ bóng xốp. Kỳ 2024 ở Graz, nước chủ nhà Áo lấy cả ba nội dung bóng vải.</p>',
    '<p>Xem lần đầu: đếm <b>số người và số bóng</b> của mỗi bên. Bốn người mà không có quả nào thì tệ hơn ba người có năm quả.</p>'
  ],
  events: [
    ['Vô địch thế giới WDBF', 'kỳ tới chưa thấy công bố; các kỳ gần đây là 2022, 2024, 2026', 'kỳ 2026 ở Bangkok', 'YouTube của liên đoàn'],
    ['Vô địch châu Âu', 'thường mùa hè', 'châu Âu', 'YouTube của liên đoàn châu Âu'],
    ['Giải phong trào', 'tùy nhóm', 'TP.HCM, Hà Nội', 'mạng xã hội của các nhóm chơi']
  ]
};
})();
