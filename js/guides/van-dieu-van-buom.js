/* Nội dung bài "Ván diều và ván buồm cho người mới" – khung ở js/guide.js, minh họa ở stage-van-dieu-van-buom.js
   Viết 22/12/2026. Chung kết Paris 2024 theo World Sailing; kỷ lục tốc độ theo Sailing Scuttlebutt; Mũi Né theo VietnamPlus, Well Travel; Mỹ Hòa 2026 theo Cổng thông tin Khánh Hòa. Sức kéo là phép tính ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'van-dieu-van-buom-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: chọn con diều nhỏ hơn', t: [
    '<p>Marseille, 8/8/2024, chung kết ván diều nữ đầu tiên trong lịch sử Olympic. Gió yếu, chỉ chừng <b>10 hải lý</b>. Gió yếu thì ai cũng muốn diều to. Lauriane Nolot của nước chủ nhà lấy con 21 mét vuông, to nhất trong túi.</p><p>Ellie Aldridge lấy con <b>15 mét vuông</b>.' + C('aldridge', 'Xem') + '</p>',
    '<p>Diều to nhanh hơn khi đi xuôi gió. Diều nhỏ nhanh hơn khi đi ngược gió. Mà cuộc đua thì <b>bắt đầu bằng đoạn ngược gió</b>.</p>',
    '<p>Trận một, Aldridge dẫn từ đầu và giữ được. Trận hai, Nolot đuổi, rồi ngã gần phao trên. Hết. Ở tuổi hai mươi bảy, chị là người đầu tiên có huy chương vàng Olympic ở môn này. Người ta hay bảo chọn cái to cho chắc. Chị thì hỏi: to để làm gì, và ở đoạn nào?</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng ồn biến mất', t: [
    '<p>Ván đập nước phành phạch. Rồi nó nhấc lên trên cái cánh ngầm, và <b>im bặt</b>. Chỉ còn tiếng gió trong dây.' + C('foil', 'Xem') + '</p>',
    '<p>Người chơi ngả cả lưng ra ngoài, không dựa vào gì. Thật ra họ đang dựa vào gió.' + C('vandieu', 'Xem') + '</p>',
    '<p>Gió 10 hải lý, họ đi 33. Đi nhanh hơn cái đang đẩy mình. Tôi đọc lời giải thích ba lần, hiểu cả ba lần, và vẫn thấy vô lý.</p>'
  ] },
  blocks: {
    khac: { title: 'Ván diều hay ván buồm', t: [
      '<ul><li><b>Ván diều</b> (kitesurf): diều trên trời, dây 20 tới 25 mét.' + C('vandieu', 'Xem') + '</li><li><b>Ván buồm</b> (windsurf): cột buồm gắn ngay trên ván.' + C('vanbuom', 'Xem') + '</li></ul>',
      '<p>Ván buồm: học một mình được sớm hơn, ngã là buồm nằm xuống nước, không bị lôi đi. Đồ cồng kềnh.</p><p>Ván diều: đồ gọn một ba lô, bay cao, nhưng <b>bắt buộc phải học với thầy</b>.</p>',
      '<p>Ván buồm hiện đại có từ thập niên 1960, vào Olympic từ 1984. Ván diều tới Paris 2024 mới có mặt. Cả hai đều đang bỏ dần tiếng đập nước vì cánh ngầm. Ở Los Angeles 2028 vẫn có cả hai.</p>'
    ] },
    cuaso: { title: 'Cửa sổ gió', t: [
      '<p>Đứng lưng về phía gió, diều bay được trong một nửa vòm trời trước mặt. Coi nó như mặt đồng hồ. <b>12 giờ</b> là trên đầu: kéo nhẹ.' + C('c12', 'Xem') + '</p>',
      '<p><b>10 giờ hoặc 2 giờ</b>: chỗ để chạy.' + C('c10', 'Xem') + ' <b>Chính giữa, thấp</b>: vùng mạnh nhất, nơi người mới bị nhấc khỏi mặt đất.' + C('vungmanh', 'Xem') + '</p>',
      '<p>Diều lao qua giữa cửa sổ thì nó tự tạo thêm gió cho mình. Gió diều cảm thấy gấp đôi, sức kéo gấp bốn. Hiểu được điều này là hiểu vì sao người ta bay lên, và vì sao người ta vào viện.</p>'
    ] },
    khoi: { title: 'Lên ván', t: [
      '<ol><li>Ngồi trong nước, ván dưới chân, diều ở 12 giờ.</li><li>Đưa diều lao xuống <b>10 giờ hoặc 2 giờ</b>.</li><li>Để nó kéo mình đứng dậy.' + C('khoinuoc', 'Xem') + '</li></ol>',
      '<p>Lỗi hay gặp: duỗi chân quá sớm. Cứ <b>ngồi xổm</b> tới khi ván trượt rồi hãy đứng.</p>',
      '<p>Với ván buồm thì đứng trên ván, kéo dây cho buồm lên khỏi nước, hai tay nắm cần buồm, ngả người ra sau. Kéo bằng đùi. Kéo bằng lưng thì hôm sau không cúi buộc dây giày được.</p>'
    ] },
    toc: { title: 'Nhanh cỡ nào', t: [
      '<p>Kỷ lục ván diều: Rob Douglas, <b>55,65 hải lý, 103 km/h</b>, Lüderitz, 2010. Ván buồm: Antoine Albeau, <b>53,49 hải lý, 99 km/h</b>, cùng chỗ đó.</p>',
      '<p>Người mới đi chừng 20 tới 30 km/h. Trên mặt nước, cảm giác như gấp đôi.</p>',
      '<p>Đi <b>ngang gió</b> là nhanh nhất, không phải đi xuôi. Đi xuôi thì cùng lắm bằng gió, vì càng nhanh càng hết gió. Đi ngang thì tự mình làm ra thêm gió, và cánh diều ăn cả phần ấy.</p>'
    ] },
    antoan: { title: 'Buông được mới chơi được', t: [
      '<p>Bài học đầu tiên không phải lướt. Bài học đầu tiên là <b>buông</b>. Buông thanh kéo, diều mất lực.' + C('thara', 'Xem') + '</p>',
      '<p>Vẫn bị kéo? <b>Giật chốt an toàn</b>. Tập giật tới khi nhắm mắt vẫn tìm thấy chốt.</p>',
      '<p>Gió thổi <b>từ bờ ra khơi</b>: không xuống nước. Gió thổi thẳng vào bờ: coi chừng bị quăng vào kè. Tốt nhất là gió chéo vào bờ. Giữ hai chiều dài dây trống ở phía xuôi gió, vì đó là chỗ bạn sẽ đáp xuống nếu có chuyện.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Bơi được 200 mét, không hoảng.</li><li>Học thầy có chứng chỉ (IKO với ván diều).</li><li><b>9 tới 12 giờ học</b>, chia ba, bốn buổi.</li></ul>',
      '<p>Mũi Né, mùa gió từ tháng 11 tới tháng 3. Một khóa ván diều chừng 450 tới 600 đô la. Đi vào tháng 12 tới tháng 2 thì hầu như ngày nào cũng có gió.</p>',
      '<p>Đừng mua đồ trước khi học xong, và đừng mua diều cũ không có chốt an toàn đời mới, dù người bán là bạn. Buổi đầu bạn chỉ thả diều nhỏ trên cát. Buổi hai bị diều lôi trong nước. Buổi ba mới thấy cái ván.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Knot, hải lý một giờ</b>: 1,85 km/h.</li><li><b>Bar</b>: thanh cầm để lái diều.</li><li><b>Harness</b>: đai đeo ở hông, chịu lực thay tay.</li></ul>',
      '<ul><li><b>Cửa sổ gió</b>: vùng trời diều bay được.' + C('c12', 'Xem') + '</li><li><b>Trên gió, dưới gió</b>: phía gió tới, phía gió đi.</li><li><b>Off-shore</b>: gió từ bờ thổi ra, không chơi.</li></ul>',
      '<ul><li><b>Foil, cánh ngầm</b>: cánh dưới nước nâng ván lên.' + C('foil', 'Xem') + '</li><li><b>Gió biểu kiến</b>: gió bạn cảm thấy khi đang chạy.</li><li><b>Formula Kite, iQFOiL</b>: hai hạng ván Olympic.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Ngày một tôi chưa chạm vào nước. Nhưng cát thì tôi ăn khá nhiều.', order: ['khac', 'cuaso', 'antoan', 'batdau', 'khoi', 'toc', 'thuatngu'],
      notes: { cuaso: 'Diều chạy qua giữa một lần thôi, tôi hiểu ngay chữ “mạnh”.', khoi: 'Ngồi xổm. Thầy hét chữ này chừng bốn mươi lần.' } },
    { id: 'phu-huynh', name: 'Người nhà', icon: '🏖️', intro: 'Tôi ngồi trên bờ trông điện thoại, chìa khóa, và một ông chồng.', order: ['antoan', 'batdau', 'khac', 'cuaso', 'khoi', 'toc', 'thuatngu'],
      notes: { antoan: 'Gió thổi ra khơi thì không ai được xuống. Kể cả người nói “chỉ mười phút”.', batdau: 'Hỏi thầy có xuồng cứu hộ không.' } },
    { id: 'van-dong-vien', name: 'Vận động viên', icon: '🥇', intro: 'Tôi ăn cho nặng thêm. Môn này người nặng ngả được xa hơn.', order: ['toc', 'cuaso', 'khoi', 'antoan', 'khac', 'batdau', 'thuatngu'],
      notes: { toc: 'Đoạn ngược gió thắng cuộc đua. Đoạn xuôi gió chỉ thắng khán giả.', cuaso: 'Diều đứng yên là diều đang lười.' } },
    { id: 'nguoi-ban-ron', name: 'Người bận rộn', icon: '⏱️', intro: 'Bốn ngày nghỉ, một môn mới. Tôi về với một vết bầm và một chữ foil.', order: ['batdau', 'khac', 'antoan', 'cuaso', 'khoi', 'toc', 'thuatngu'],
      notes: { batdau: 'Đặt lớp từ ngày đầu. Có hôm lặng gió thì còn dời được.', khac: 'Không thích dây nhợ thì học ván buồm.' } },
    { id: 'nguoi-luot-song', name: 'Dân lướt sóng', icon: '🏄', intro: 'Trước tôi chờ sóng. Giờ tôi chờ gió. Vẫn là chờ.', order: ['khoi', 'cuaso', 'toc', 'antoan', 'batdau', 'khac', 'thuatngu'],
      notes: { khoi: 'Quên thói quen chống tay đi. Diều kéo bạn dậy.', antoan: 'Nhường người đang trên sóng. Diều to không có nghĩa là quyền to.' } }
  ],
  close: { title: 'Lời kết: trở lại Marseille', verb: 'lướt', t: [
    '<p>Hai người, hai con diều, một cái phao phía trước.' + C('aldridge', '▸ Xem lại') + '</p>',
    '<p>Aldridge nói chị biết diều to nhanh hơn lúc xuôi, diều nhỏ nhanh hơn lúc ngược. Ai trong nghề cũng biết câu đó. Chị chỉ khác ở chỗ dám làm theo điều mình biết, vào đúng ngày khó làm nhất.</p>',
    '<p>Gió thì không phải của ai. Nhưng con diều thì mình chọn. Còn khi nào bị kéo mạnh quá thì nhớ bài học đầu tiên: <b>buông được</b>.' + C('thara', '▸ Buông') + '</p>'
  ], challenge: [
    '<p>Bấm 12 giờ, 10 giờ, vùng mạnh. Xem sức kéo đổi từ bao nhiêu tới bao nhiêu.</p>',
    '<p>Ra ban công, xác định gió từ hướng nào tới bằng một sợi chỉ. Chỉ tay vào chỗ 12 giờ, 10 giờ.</p>',
    '<p>Thả một con diều nhỏ hai dây ở bãi trống. Đó là nửa khóa học ván diều.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự học ván diều. Phải có thầy, mũ, áo phao, dao cắt dây.</li><li>Không chơi khi gió thổi ra khơi, khi có dông, khi ở một mình.</li><li>Kiểm tra chốt an toàn trước <b>mỗi lần</b> xuống nước.</li><li>Tránh người tắm biển: đứng xuôi gió là vùng nguy hiểm.</li></ul>',
  next: [
    ['Thả diều', 'Nửa đầu của môn này, trên bãi cỏ.'],
    ['Lướt sóng', 'Cùng cái ván, không có gió giúp.'],
    ['Đua thuyền buồm', 'Đi ngược gió, có chỗ ngồi.']
  ]
};
window.GUIDE.deep = {
  cuaso: [
    ['Phép tính: vì sao kéo gấp bốn', '<div class="calc">diều 12 m², gió 8 m/giây (chừng 16 hải lý)<br>½ × 1,2 × 8² × 12 × 0,8 ≈ 370 N ≈ 37 kg<br>diều lao, gió nó cảm thấy gấp đôi → 4 lần → chừng 150 kg</div><p>Hệ số 0,8 là giả định, diều thật tùy góc và tùy cách kéo thanh. Nhưng số <b>gấp bốn</b> thì không tùy ai.</p>']
  ],
  toc: [
    ['Bảng: nhanh hơn gió', '<table class="mini"><tr><td>Nolot, chung kết Paris</td><td>33 hải lý trong gió 10</td><td>× 3,3</td></tr><tr><td>Rob Douglas, 2010</td><td>55,65 hải lý</td><td>103 km/h</td></tr><tr><td>Antoine Albeau</td><td>53,49 hải lý</td><td>99 km/h</td></tr><tr><td>Jenna Gibson, 2024</td><td>48,02 hải lý</td><td>89 km/h</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ở Việt Nam: <b>Mũi Né</b> đông nhất, rồi <b>Mỹ Hòa</b> (Khánh Hòa), Vũng Tàu, Đà Nẵng.</p>',
    '<p>Giải quốc tế Mỹ Hòa, 15–17/1/2026, có khoảng 200 người dự, thi đua tốc độ và thi bay cao.</p>',
    '<p>Xem Olympic thì nhìn <b>đoạn ngược gió đầu tiên</b>. Ai tới phao trên trước thì thường thắng.</p>'
  ],
  events: [
    ['Giải ván diều quốc tế Mỹ Hòa', 'kỳ 2026: 15–17/1; kỳ 2027 chưa thấy công bố', 'Khánh Hòa', 'đứng trên bãi, vào tự do'],
    ['Olympic Los Angeles 2028', 'tháng 7/2028', 'Mỹ', 'kênh có bản quyền Olympic'],
    ['GKA Kite World Tour', 'nhiều chặng trong năm; lịch 2027 chưa thấy công bố đủ', 'nhiều nước', 'video của ban tổ chức']
  ]
};
})();
