/* Nội dung bài "Floorball cho người mới" – khung ở js/guide.js, minh họa ở stage-floorball.js
   Viết 22/12/2026. Chung kết Tampere 13/12/2026 theo IFF, Flashscore; luật và số đo theo Wikipedia; SEA Games 2023 theo Bongdaplus. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'floorball-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: còn ba phút bốn mươi lăm', t: [
    '<p>Tampere, Phần Lan, 13/12/2026. Chung kết thế giới <b>floorball</b> nam, trước 12.072 khán giả. Cộng hòa Séc gặp Thụy Điển. Séc chưa bao giờ vô địch. Thụy Điển đã mười lần.</p><p>Tỉ số 1 – 1, còn <b>3 phút 45 giây</b>. Bóng tới gậy <b>Matěj Havlas</b>.' + C('tampere', 'Xem trận đấu') + '</p>',
    '<p>2 – 1. Lần đầu tiên trong lịch sử.</p><p>Trước đó, ở bán kết, Séc bị chủ nhà Phần Lan dẫn 3 – 1. Người gỡ hòa khi còn hai phút cũng là Havlas.' + C('sut', 'Một cú sút') + '</p>',
    '<p>Môn này thì tội nghiệp hơn nhà vô địch của nó: quả bóng nhựa thủng lỗ, cây gậy nhựa nhẹ hơn chai nước, chơi trong nhà thể chất trường học. Vậy mà quả bóng ấy bay được gần 200 km/h, và người giữ gôn đứng chờ nó <b>bằng tay không, không gậy</b>.' + C('phanxa', 'Thủ môn có bao lâu?') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng lách cách', t: [
    '<p>Quả bóng nặng <b>23 gram</b>, có 26 lỗ. Nó lăn kêu lách cách trên sàn gỗ, nảy vào thành sân thấp, quay lại đúng gậy bạn.' + C('thanhsan', 'Bật thành') + '</p>',
    '<p>Không giày trượt, không giáp nặng. Mười người chạy hết sức trong một phút, rồi nhảy ra, người khác nhảy vào, trận đấu không dừng.</p>',
    '<p>Người lần đầu cầm gậy ngạc nhiên vì nó nhẹ. Nhẹ tới mức bạn dám thử thứ mình không dám ở môn khác: xoay người, đưa bóng qua sau lưng, sút khi đang ngã. Hỏng cũng chỉ là một tiếng lách cách lăn ra góc.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: gọn trong năm dòng', t: [
      '<ul><li>Mỗi đội <b>6 người</b>, kể cả thủ môn.</li><li>Ba hiệp, mỗi hiệp 20 phút.</li><li>Gậy không giơ cao quá <b>đầu gối</b> khi chơi bóng.' + C('gaycao', 'Xem') + '</li><li>Không đánh vào gậy, không đẩy sau lưng, không nằm chắn.</li><li>Không dùng tay, không đánh đầu.</li></ul>',
      '<p>Lỗi nặng thì ra ngoài <b>hai phút</b>, đội chơi thiếu người.' + C('thieunguoi', 'Năm đánh bốn') + '</p><p>Hòa thì đánh thêm 10 phút, ai ghi trước thắng. Vẫn hòa thì sút luân lưu.</p>',
      '<p>Chân được đỡ bóng, và từ lần sửa luật 2022, chạm chân nhiều lần cũng được. Nhưng ghi bàn thì phải bằng gậy. Thủ môn quỳ trong vòng cấm, không có gậy, được dùng tay và ném bóng ra. Cuối trận bị dẫn, đội nào cũng rút thủ môn ra, thay bằng người thứ sáu.</p>'
    ] },
    san: { title: 'Sân: cái thành thấp là đồng đội', t: [
      '<p>Sân 40 × 20 mét, quây bằng thành cao <b>50 phân</b>, góc bo tròn. Bóng đập thành vẫn chơi tiếp.' + C('thanhsan', 'Bật thành') + '</p>',
      '<p>Vì vậy bạn có thêm một người chuyền bóng: cái thành. Góc tới bằng góc ra, tập năm phút là quen.</p>',
      '<p>Gôn cao 115 phân, rộng 160 phân, và người ta chơi được cả <b>phía sau</b> gôn. Một người đứng sau gôn cầm bóng làm thủ môn phải ngoái đầu, và chỗ nguy hiểm là ngay trước mặt anh ta, chỗ anh ta vừa quay đi.</p>'
    ] },
    gay: { title: 'Gậy và bóng', t: [
      '<p>Gậy nặng tối đa 350 gram, đứng thẳng thì dài tới <b>ngang rốn</b>. Tay thuận nắm giữa hay nắm trên đều được, thử cả hai rồi hãy chọn.</p>',
      '<ul><li>Lưỡi cong về trái hoặc phải: mua đúng phía mình.</li><li>Gậy mềm (số cao) dễ sút cho người mới, gậy cứng cho người khỏe.</li><li>Người cao thường bị đau lưng vì mua gậy ngắn.</li></ul>',
      '<p>Bóng thủng lỗ, đường kính 72 mm, nhẹ nên gió cản rất mạnh. Rời gậy nhanh khủng khiếp rồi chậm hẳn sau mười mét. Vì vậy cú sút từ xa trông dữ mà dễ bắt, còn cú sút từ bốn mét thì gần như không ai kịp.' + C('phanxa', 'Tính thử') + '</p>'
    ] },
    ky: { title: 'Ba việc với bóng', t: [
      '<ul><li><b>Giữ</b>: úp lưỡi gậy lên bóng, đẩy qua lại.</li><li><b>Chuyền</b>: đẩy dài theo sàn.' + C('chuyen', 'Xem') + '</li><li><b>Sút</b>: kéo bóng từ sau hông ra trước rồi vẩy.' + C('sut', 'Xem') + '</li></ul>',
      '<p>Đầu ngẩng lên. Bóng kêu, bạn nghe được nó ở đâu, nên không cần nhìn xuống nhiều như bạn tưởng.</p>',
      '<p>Cú vẩy cổ tay ra nhanh nhất và khó đọc nhất, vì lưỡi gậy chạm bóng suốt quãng đường. Cú quật thì mạnh hơn nhưng báo trước nửa giây. Ở hạng cao, phần lớn bàn thắng tới từ <b>đường chuyền ngang</b> trước gôn: thủ môn quỳ không trượt sang kịp.' + C('chuyen', 'Chuyền ngang') + '</p>'
    ] },
    doi: { title: 'Đội hình: chạy một phút, nghỉ hai phút', t: [
      '<p>Hai hậu vệ, một trung tâm, hai tiền đạo. Chạy hết sức chừng một phút rồi ra. Thay người không cần xin phép.</p>',
      '<p>Khi mất bóng, đội lùi về thành hình thoi che trước gôn, nhường hai góc xa. Khi có bóng, trung tâm lùi lại đỡ, hai cánh chạy rộng.</p>',
      '<p>Hơn người trong hai phút phạt, đội giỏi không vội sút. Họ chuyền quanh cho khối phòng ngự lệch đi nửa bước. Bàn gỡ của Thụy Điển ở chung kết vào đúng lúc hơn người, còn hơn một phút thì hết hiệp hai.' + C('thieunguoi', 'Xem') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<p>Cần: một phòng tập sàn phẳng, gậy nhựa, bóng thủng lỗ. Không có thành thì dùng ghế băng nằm ngang.</p>',
      '<ul><li>Bốn đánh bốn, gôn nhỏ, không thủ môn.</li><li>Kính bảo hộ cho trẻ em.</li><li>Luật vàng: <b>gậy dưới gối</b>. Nhắc nhau mỗi năm phút.</li></ul>',
      '<p>Việt Nam không dự floorball ở SEA Games 2023 vì môn này chưa phổ biến ở ta. Singapore, Thái Lan, Philippines, Malaysia thì có đội từ lâu. Một số trường quốc tế ở TP.HCM và Hà Nội có dạy trong giờ thể chất. Hỏi trường gần nhà là đường ngắn nhất.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Stick, blade</b>: gậy, lưỡi gậy.</li><li><b>Rink</b>: thành sân.</li><li><b>Face-off</b>: hai người tranh bóng giữa sân.</li></ul>',
      '<ul><li><b>Wrist shot</b>: cú vẩy.' + C('sut', 'Xem') + '</li><li><b>Power play</b>: đánh hơn người.' + C('thieunguoi', 'Xem') + '</li><li><b>High stick</b>: gậy cao.' + C('gaycao', 'Xem') + '</li></ul>',
      '<ul><li><b>Slot</b>: khoảng nguy hiểm trước gôn.</li><li><b>Zorro</b>: nhấc bóng dính trên lưỡi gậy bằng lực xoay, trò của dân mạng và đôi khi của trận thật.</li><li><b>IFF</b>: liên đoàn quốc tế, lập năm 1986.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người lần đầu', icon: '🏑', intro: 'Tôi cầm gậy năm phút là sút được. Trúng cái đồng hồ treo tường.', order: ['luat', 'gay', 'ky', 'san', 'doi', 'batdau', 'thuatngu'],
      notes: { luat: 'Gậy dưới gối. Tôi viết ba chữ ấy lên cổ tay.', gay: 'Mượn gậy hai buổi rồi hãy mua. Tôi mua nhầm phía.' } },
    { id: 'thay-giao', name: 'Thầy giáo thể dục', icon: '👨‍🏫', intro: 'Trời mưa, ba mươi đứa trẻ, một cái phòng. Tôi mang gậy nhựa ra.', order: ['batdau', 'luat', 'san', 'ky', 'gay', 'doi', 'thuatngu'],
      notes: { batdau: 'Kính bảo hộ trước, vui sau.', luat: 'Ai giơ gậy cao thì ngồi ghế hai phút, như người lớn. Chúng nó thích cả hình phạt.' } },
    { id: 'thu-mon', name: 'Thủ môn', icon: '🧤', intro: 'Tôi quỳ, không gậy. Ai cũng hỏi tôi có bị làm sao không.', order: ['san', 'gay', 'ky', 'luat', 'doi', 'batdau', 'thuatngu'],
      notes: { gay: 'Cú từ bốn mét tôi không phản xạ. Tôi đoán, và làm mình to ra.', ky: 'Đường chuyền ngang là thứ tôi ghét nhất đời.' } },
    { id: 'khuc-con-cau', name: 'Dân khúc côn cầu', icon: '🥍', intro: 'Nhẹ quá. Tôi quật một cái, gậy bay khỏi tay.', order: ['ky', 'gay', 'luat', 'san', 'doi', 'batdau', 'thuatngu'],
      notes: { ky: 'Cổ tay thôi, đừng dùng vai.', luat: 'Dùng được cả hai mặt lưỡi gậy. Tự do hẳn.' } },
    { id: 'khan-gia', name: 'Người xem', icon: '📺', intro: 'Tôi không thấy quả bóng đâu. Tôi nghe thấy nó.', order: ['doi', 'luat', 'san', 'gay', 'ky', 'batdau', 'thuatngu'],
      notes: { doi: 'Nhìn ghế dự bị. Đội nào thay người sớm hơn thì hiệp ba còn chân.', san: 'Khi bóng ra sau gôn, nhìn vào khoảng trống trước gôn.' } }
  ],
  close: { title: 'Lời kết: trở lại Tampere', verb: 'sút', t: [
    '<p>3 phút 45 giây. Một đường chuyền của đội trưởng Filip Langer, một cú sút của Havlas.' + C('tampere', '▸ Xem lại') + '</p>',
    '<p>Thụy Điển có mặt ở mọi trận chung kết trong lịch sử giải. Đội kia thì đã về nhì hai lần, 2004 và 2022, trước khi tới ngày hôm nay.</p>',
    '<p>Một quả bóng 23 gram, nhẹ hơn cái bánh quy. Người ta đuổi theo nó hai mươi hai năm. Nghe thì buồn cười, cho tới khi thấy họ khóc.' + C('sut', '▸ Cú sút') + '</p>'
  ], challenge: [
    '<p>Kéo mắt theo thanh “phản xạ”. Từ mấy mét thì thủ môn bắt đầu kịp?</p>',
    '<p>Dùng một cây chổi và quả bóng nhựa, đẩy qua lại hai mươi lần mà không nhìn xuống. Nghe tiếng thôi.</p>',
    '<p>Đứng xa tường ba mét, bật bóng vào tường cho trúng một chiếc dép. Bạn ngắm vào đâu trên tường?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Mắt là chỗ phải lo nhất: bóng nhỏ, gậy vung. Trẻ em nên đeo kính bảo hộ.</li><li>Gậy luôn dưới gối, cả lúc vung ra sau.</li><li>Giày đế trong nhà. Trẹo cổ chân là chấn thương hay gặp.</li><li>Thủ môn cần mũ có lưới, đệm gối. Không ai đứng gôn với cái đầu trần.</li></ul>',
  next: [
    ['Khúc côn cầu trên cỏ', 'Người anh họ, bóng cứng hơn nhiều.'],
    ['Futsal', 'Cùng cái sân, đổi gậy lấy chân.'],
    ['Lacrosse', 'Gậy có lưới, bóng trên không.']
  ]
};
window.GUIDE.deep = {
  gay: [
    ['Phép tính: thủ môn có bao nhiêu thời gian', '<div class="calc">200 km/h = 55,6 m/giây<br>từ 4 m: 0,07 giây<br>từ 10 m: 0,18 giây<br>từ 20 m: 0,36 giây</div><p>Người nhanh cần chừng 0,2 – 0,25 giây chỉ để bắt đầu cử động. Vậy dưới 12 mét là đoán, trên 14 mét mới là phản xạ. Phép tính chưa trừ gió cản; tính vào thì thủ môn có thêm được chút ít.</p>']
  ],
  luat: [
    ['Lịch sử: từ nhà thể chất Thụy Điển', '<p>Cuối những năm 1960, người ta đem bộ gậy nhựa đồ chơi kiểu Mỹ về chơi trong nhà ở Thụy Điển. Luật viết ra năm 1981. Bây giờ 80 nước là thành viên, chừng 377.000 người đăng ký thi đấu tính tới 2019. Giải thế giới nam có từ 1996, và Séc là nước thứ ba từng vô địch, sau Thụy Điển và Phần Lan.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Thụy Điển, Phần Lan, Séc, Thụy Sĩ</b>. Ở Đông Nam Á: Singapore, Thái Lan, Philippines, Malaysia.</p>',
    '<p>Giải thế giới nam vào tháng 12 năm chẵn, nữ vào tháng 12 năm lẻ. Liên đoàn quốc tế thường chiếu trực tiếp trên mạng. Floorball có ở World Games từ 2017.</p>',
    '<p>Trận nên xem lại: bán kết Séc – Phần Lan 2026, từ phút 50. Nhìn cách Séc bị dẫn 3 – 1 mà không ai cuống. Giải quốc nội Thụy Điển, Phần Lan mùa đông tuần nào cũng có.</p>'
  ],
  events: [
    ['Vô địch thế giới nữ 2027', 'tháng 12/2027; ngày chi tiết chưa kiểm được', 'Turku, Phần Lan', 'kênh YouTube của IFF'],
    ['Xem lại chung kết nam 2026', '13/12/2026', 'Tampere, Phần Lan', 'tìm “WFC 2026 final Czechia Sweden”'],
    ['Giải quốc nội Thụy Điển, Phần Lan', 'tháng 9 tới tháng 4', 'Bắc Âu', 'trích đoạn trên YouTube']
  ]
};
})();
