/* Nội dung bài "Rugby 7 cho người mới: tám mươi lăm mét sau tiếng còi" – khung ở js/guide.js, minh họa ở stage-rugby-7.js
   Viết 22/12/2026. Kết quả theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'rugby-7-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: vài bước trước vạch nhà', t: [
    '<p>Paris, 30/7/2024, trận tranh đồng nữ. Úc dẫn Mỹ 12-7. Đồng hồ đang trôi về không.</p>',
    '<p>Alex Sedrick nhận bóng chỉ cách vạch cuối sân <b>nhà mình</b> vài bước. Trước mặt chị là cả sân, và cả đội Úc.' + C('sedrick', 'Xem cú chạy') + '</p>',
    '<p>Chị húc qua một người, rồi chạy. <b>Tám mươi lăm mét</b>. Đặt bóng xuống khi còi hết giờ đã vang: 12-12. Người đá chính đang ngồi ngoài, nên chị tự đá. 14-12. Bài này kể về một trận bóng chỉ dài mười bốn phút, trong đó phút cuối dài bằng mười ba phút kia cộng lại.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chạy tới, chuyền lui', t: [
    '<p>Bóng cầm tay chỉ được chuyền <b>ra sau</b>. Vậy mà cả đội cứ tiến lên.' + C('lui', 'Xem') + '</p>',
    '<p>Nhìn từ trên cao, bảy người trải thành một đường chéo như đàn chim. Người ở đầu đường chéo có bóng, hút lấy một đối thủ, rồi <b>cho đi</b> đúng lúc bị ôm. Người sau nhận, lại hút một người nữa, lại cho đi.</p>',
    '<p>Đỉnh cao không phải là cú chạy cuối cùng mà ai cũng vỗ tay. Đó là người chuyền thứ ba: chấp nhận bị húc ngã để bạn mình có <b>nửa mét trống</b>. Lên hình chỉ thấy một người nằm dưới cỏ, ngước nhìn theo.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Mỗi bên <b>bảy người</b>, trên sân của mười lăm người. Hai hiệp, mỗi hiệp bảy phút, nghỉ hai phút.</p>',
      '<ul><li>Đặt bóng xuống sau vạch cuối của đối phương: <b>try</b>, 5 điểm, được đá thêm lấy 2 điểm.</li><li>Tay chỉ được chuyền <b>ngang hoặc lùi</b>.' + C('toi', 'Xem lỗi') + '</li><li>Chỉ được ôm vật người <b>đang cầm bóng</b>, từ vai trở xuống.</li></ul>',
      '<p>Bị vật ngã thì phải <b>nhả bóng ra</b> ngay. Hết giờ, trận chưa dừng: chơi tiếp tới khi bóng chết. Nhờ luật ấy mà có cú chạy của Sedrick. Thẻ vàng là ra ngoài hai phút, nghe ít, nhưng là một phần bảy trận đấu, và sáu người giữ sân của mười lăm.</p>'
    ] },
    san: { title: 'Cái sân quá rộng', t: [
      '<p>Cùng một cái sân, bớt đi hơn nửa số người.' + C('s15', '15 người') + C('s7', '7 người') + '</p>',
      '<p>Với mười lăm người, hàng phòng thủ gần như kín bề ngang. Với bảy người, giữa hai người có khoảng <b>hơn chục mét</b>. Một bước đổi hướng là đủ lọt.</p>',
      '<p>Vì thế họ chọn người khác hẳn: ít người to nặng, nhiều người chạy nhanh. Có người từng là vận động viên điền kinh. Cả trận chỉ mười bốn phút, nhưng một ngày họ đá <b>hai ba trận</b>, và trận nào cũng chạy nước rút liên tục.</p>'
    ] },
    tancong: { title: 'Tìm chỗ hở', t: [
      '<p>Kéo người ta về một bên, rồi đưa bóng sang bên kia.' + C('ra', 'Chuyền ra biên') + C('dam', 'Húc giữa') + '</p>',
      '<p>Bên phòng thủ thường để một người lùi sâu coi những cú đá. Vậy là phía trước chỉ còn <b>sáu người</b> chống bảy. Đâu đó luôn dư ra một người.</p>',
      '<p>Kiên nhẫn là vũ khí. Đội giỏi có khi chuyền <b>lùi lại</b> hai chục mét, làm người xem sốt ruột, chỉ để kéo hàng phòng thủ chạy ngang cho mỏi. Rồi một khe mở ra, và mười giây sau là try.</p>'
    ] },
    diem: { title: 'Ghi điểm thế nào', t: [
      '<p>Try 5 điểm. Đá thêm 2 điểm. Đá phạt hay đá sống vào khung: 3 điểm, nhưng ở bảy người <b>hiếm ai đá</b>.</p>',
      '<p>Cú đá thêm phải đá kiểu <b>thả bóng chạm đất rồi mới đá</b>, thẳng hàng với chỗ vừa đặt bóng. Vì vậy người ghi try thường ráng chạy vòng vào giữa khung rồi mới đặt xuống, dù bị đuổi sát.' + C('sedrick', 'Xem Sedrick') + '</p>',
      '<p>Bên vừa ghi điểm lại là bên <b>giao bóng</b>, ngược với bóng đá. Nên một đội có thể ghi ba try liền mà bên kia chưa chạm bóng lần nào. Cú giao bóng cao, vừa tầm nhảy, đáng giá như một đường chuyền quyết định.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Đừng nhìn quả bóng. Nhìn <b>hai đầu hàng phòng thủ</b>, xem bên nào đang thiếu người.' + C('ra', 'Xem lại') + '</p>',
      '<p>Nhìn lúc có người bị vật ngã: ai đứng dậy <b>nhanh hơn</b>. Trận này thắng thua ở chỗ đứng dậy, vì người còn nằm là người đang thiếu trên sân.</p>',
      '<p>Ở phút cuối, đếm xem đội đang dẫn có đá bóng ra ngoài để kết thúc không. Úc hôm ấy đang dẫn, chỉ cần một pha cản nữa. Một người ôm hụt, và không còn ai phía sau.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Chơi bản <b>không va chạm</b> trước: chạm hai tay vào hông thay cho vật ngã. Năm đấu năm, trên sân cỏ nhỏ.</p>',
      '<p>Bài tập đầu tiên: bốn người chạy hàng ngang, chuyền lùi từ đầu này tới đầu kia mà không rơi. Nghe dễ. Làm được khi đang chạy nhanh thì đã khá.</p>',
      '<p>Chỉ tập ôm vật khi có người dạy và trên thảm hoặc cỏ mềm, bắt đầu từ tư thế quỳ. Điều học đầu tiên là <b>để đầu ở bên hông</b> đối thủ, không bao giờ ở phía trước đùi họ. Ở Hà Nội và TP.HCM có câu lạc bộ rugby nhận người mới, nhiều đội có cả nữ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Try</b>: đặt bóng xuống sau vạch cuối.' + C('ra', 'Xem') + '</li><li><b>Conversion</b>: cú đá thêm.</li><li><b>Tackle</b>: ôm vật.</li></ul>',
      '<ul><li><b>Knock-on</b>: làm rơi bóng ra phía trước.</li><li><b>Ruck</b>: hai bên đẩy nhau trên quả bóng nằm đất.' + C('dam', 'Xem') + '</li><li><b>Scrum</b>: ba đấu ba, cúi khóa vai đẩy.</li></ul>',
      '<ul><li><b>Sweeper</b>: người lùi sâu coi cú đá.</li><li><b>Offload</b>: chuyền bóng ngay lúc đang bị ôm ngã.</li><li><b>Fend</b>: chống thẳng tay đẩy người tới vật mình.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'chay-bo', name: 'Dân chạy bộ', icon: '🏃', intro: 'Tôi quen chạy đường thẳng, không ai chặn. Tám mươi lăm mét này khác lắm.', order: ['san', 'tancong', 'luat', 'xem', 'diem', 'batdau', 'thuatngu'],
      notes: { san: 'Mỗi trận hàng chục cú nước rút. Bài biến tốc của tôi nghe hiền quá.', tancong: 'Chạy nhanh là một chuyện. Chạy nhanh vào đúng chỗ trống là chuyện khác.' } },
    { id: 'quan-ly', name: 'Trưởng nhóm', icon: '📋', intro: 'Bảy người làm việc của mười lăm người. Công ty tôi cũng thế.', order: ['san', 'luat', 'tancong', 'diem', 'xem', 'batdau', 'thuatngu'],
      notes: { san: 'Bớt người thì không thể làm y như cũ. Phải chọn bỏ chỗ nào.', tancong: 'Chuyền lùi hai chục mét trông như thụt lùi. Sếp tôi không hiểu chỗ này.' } },
    { id: 'me-con-gai', name: 'Mẹ của một cô bé hiếu động', icon: '👧', intro: 'Con tôi hay húc. Cô giáo mời lên hai lần rồi.', order: ['batdau', 'luat', 'san', 'xem', 'tancong', 'diem', 'thuatngu'],
      notes: { batdau: 'Bản chạm hông là đủ vui. Phần ôm vật để thầy dạy, từ tư thế quỳ.', luat: 'Hóa ra môn trông dữ nhất lại có nhiều điều cấm nhất.' } },
    { id: 'bong-da', name: 'Dân bóng đá', icon: '⚽', intro: 'Tôi định cười cái luật chuyền lùi. Rồi tôi thử.', order: ['luat', 'diem', 'tancong', 'san', 'xem', 'batdau', 'thuatngu'],
      notes: { luat: 'Bị thổi mà không ai cãi trọng tài. Lạ thật.', diem: 'Ghi bàn xong lại được giao bóng. Đội mạnh cứ thế mà đi.' } },
    { id: 'nguoi-tre-hen', name: 'Người hay trễ', icon: '⏰', intro: 'Còi đã vang mà vẫn chưa hết. Tôi thích luật này.', order: ['xem', 'luat', 'diem', 'tancong', 'san', 'batdau', 'thuatngu'],
      notes: { xem: 'Đang dẫn thì hãy kết thúc cho xong. Đừng để hở một pha.', luat: 'Hết giờ là hết giờ của đồng hồ. Bóng còn sống thì mình còn chơi.' } }
  ],
  close: { title: 'Lời kết: trở lại vạch cuối sân nhà', verb: 'xem', t: [
    '<p>Xem lại cú chạy ấy lần cuối. Để ý lúc bóng vừa tới tay.' + C('sedrick', '▸ Tám mươi lăm mét') + '</p>',
    '<p>Đứng ở chỗ ấy, còn vài giây, kém năm điểm, cách tính hợp lý nhất là thua cho đẹp. Sedrick <b>không tính</b>. Trước mặt có một người, chị húc qua người ấy. Rồi mới tới người kế tiếp, mà lần này không có người kế tiếp.</p>',
    '<p>Rồi đến cú đá. Chị bảo mình đâu phải người đá, đội còn mấy người đá giỏi hơn. Nhưng họ không ở trên sân. Có những việc lớn rơi vào tay ta không phải vì ta giỏi nhất, mà vì ta là <b>người đang đứng ở đó</b>.' + C('ra', '▸ Đường chuyền ra biên') + '</p>'
  ], challenge: [
    '<p>So hai cách tấn công. Trong pha húc giữa, đếm xem còn bao nhiêu người vàng đang đứng.</p>',
    '<p>Ba người chạy hàng ngang qua sân, chỉ được chuyền lùi. Đi hết 30 mét mà không rơi bóng. Bóng nào cũng được.</p>',
    '<p>Xem một trận, đừng nhìn bóng trong đúng một phút. Chỉ nhìn người lùi sâu nhất. Người ấy đang tính gì?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bị va vào đầu mà choáng, lơ mơ, buồn nôn, quên chuyện vừa xảy ra: <b>ra sân ngay, không chơi lại trong ngày</b>, đi khám.</li><li>Ngã xong đau cổ hoặc tê tay chân: <b>nằm yên, không ai được kéo dậy</b>, gọi 115.</li><li>Không ôm trên vai, không nhấc bổng rồi thả đầu xuống đất, không kéo cổ áo.</li><li>Đeo dụng cụ bảo vệ răng. Tháo đồng hồ, nhẫn, khuyên tai.</li><li>Người mới và trẻ em: chơi bản không va chạm. Tập ôm vật phải có huấn luyện viên.</li></ul>',
  next: [
    ['Football kiểu Mỹ', 'Cũng quả bóng bầu dục, nhưng được ném tới trước.'],
    ['Bóng ném', 'Bảy người một bên, trong nhà, cũng tìm chỗ hở.'],
    ['Vật', 'Chỉ giữ lại phần ôm và ngã.']
  ]
};
window.GUIDE.deep = {
  san: [
    ['Tính thử: mỗi người giữ bao nhiêu sân?', '<div class="calc">100 × 70 = 7.000 m²<br>15 người mỗi bên: 7.000 ÷ 30 ≈ 233 m² một người<br>7 người mỗi bên: 7.000 ÷ 14 = 500 m² một người</div><p>Năm trăm mét vuông là gần bằng hai sân tennis. Và phải giữ nó trong lúc tim đang đập hết cỡ.</p>']
  ],
  xem: [
    ['Số liệu: trận tranh đồng nữ, Paris 2024', '<table class="mini"><tr><th></th><th>Mỹ</th><th>Úc</th></tr><tr><td>Hiệp một</td><td>7</td><td>7</td></tr><tr><td>Còn dưới 90 giây</td><td>7</td><td>12</td></tr><tr><td>Hết trận</td><td>14</td><td>12</td></tr></table><p>Maddison Levi của Úc ghi try thứ 14 của chị ở kỳ ấy trong trận này, nhiều nhất từ trước tới nay trong một kỳ Olympic, và vẫn ra về không huy chương.</p>'],
    ['Tranh luận: bảy người có làm hỏng rugby không?', '<p class="debate"><b>Có:</b> mất những pha dồn đống, mất người to nặng, mất cái dai dẳng tám mươi phút. <b>Không:</b> nó mở cửa cho Fiji, Kenya, Tây Ban Nha, cho phụ nữ, và cho người lần đầu xem hiểu được ngay. Fiji có tấm vàng Olympic đầu tiên trong lịch sử nước mình, ở Rio 2016, nhờ chính môn này.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Fiji, New Zealand, Úc, Nam Phi, Pháp, Anh, Mỹ</b>. Ở Fiji, đây gần như là môn của cả nước.</p>',
    '<p>Rugby 7 vào Olympic từ Rio 2016. Paris 2024: New Zealand vàng nữ, Pháp vàng nam trên sân nhà. Giải Hong Kong mỗi mùa xuân nổi tiếng vì khán đài hóa trang cũng vui như trên sân.</p>',
    '<p>Ở Việt Nam môn này còn nhỏ. Tháng 9/2025, ngành thể thao đã họp với liên đoàn rugby Đông Nam Á để bàn cách đưa vào trường học, và phía ta nhắc rằng <b>phụ nữ tham gia rất tích cực</b>.</p>'
  ],
  events: [
    ['SVNS chặng Singapore', '30–31/1/2027', 'Singapore', 'gần nhất với người Việt, bay hai tiếng'],
    ['Giải vô địch thế giới SVNS, chặng Hong Kong', '9–11/4/2027', 'Kai Tak, Hong Kong', 'kênh của World Rugby'],
    ['Chặng Valladolid và Bordeaux', '21–23/5 và 28–30/5/2027', 'Tây Ban Nha, Pháp', 'kênh của World Rugby'],
    ['Olympic 2028', '12–18/7/2028', 'vùng Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
