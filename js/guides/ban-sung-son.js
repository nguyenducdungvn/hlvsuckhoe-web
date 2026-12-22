/* Nội dung bài "Bắn súng sơn cho người mới" – khung ở js/guide.js, minh họa ở stage-ban-sung-son.js
   Viết 22/12/2026. Trận đầu tiên năm 1981 theo Mental Floss, Wikipedia; luật, tỉ lệ chấn thương theo Wikipedia; luật Việt Nam theo Luật số 42/2024/QH15; giá, địa điểm Hà Nội theo VinWonders (giá có thể đổi). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ban-sung-son-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người thắng không bắn phát nào', t: [
    '<p>Mỹ, bang New Hampshire, <b>27/6/1981</b>. Mười hai người đàn ông đi vào một khu rừng rộng bốn mươi héc-ta. Mỗi người có một khẩu súng phun sơn vốn dùng để <b>đánh dấu cây</b> và bò.</p>',
    '<p>Trong đó có người đi săn giỏi, có bác sĩ phẫu thuật bắn trúng gần nửa số người còn lại. Luật: lấy đủ cờ ở bốn trạm, ra tới điểm cuối, đừng để dính sơn.</p>',
    '<p>Hai tiếng sau, một người gác rừng tên Ritchie White bước ra với đủ bốn lá cờ. <b>Anh không bắn viên nào.</b> Cũng không ai nhìn thấy anh.' + C('ritchie', 'Xem') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nghe thấy tim mình', t: [
    '<p>Bạn nằm sau một gốc cây. Không có gì xảy ra. Bạn nghe tiếng lá, tiếng thở trong mặt nạ, và tiếng tim. Bạn nhớ ra mình có tim.</p>',
    '<p>Rồi có người chạy. Mười giây rất ồn. Rồi lại im.' + C('nupcay', 'Xem') + '</p>',
    '<p>Đẹp nhất là lúc sau trận: hai phe tháo mặt nạ, người loang lổ như bảng màu, chỉ vào nhau và cùng kể một câu chuyện, mỗi người một kiểu. Người trúng nhiều nhất thường kể hay nhất.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật chơi', t: [
      '<p>Trúng sơn, <b>viên sơn vỡ và để lại vệt</b>, là ra.' + C('tinhtrung', 'Xem') + ' Viên không vỡ thì chơi tiếp.</p>',
      '<p>Hai kiểu hay gặp: <b>cướp cờ</b> và <b>loại hết đối phương</b>. Ở Việt Nam thường chơi mỗi đội ít nhất năm người, sân trong rừng thông hoặc sân có vật che.</p>',
      '<p>Vệt sơn phải to cỡ đồng xu trở lên mới tính. Lau vệt sơn đi là gian lận, và ai cũng nhìn thấy. Bị loại thì giơ tay, hô, đi ra bằng lối quy định.</p>'
    ] },
    matna: { title: 'Mặt nạ: luật số một', t: [
      '<p><b>Trong sân, mặt nạ không bao giờ được tháo.</b> Không bao giờ. Kể cả khi mờ, kể cả khi đã bị loại.' + C('deomat', 'Xem') + '</p>',
      '<p>Mờ kính thì hô, giơ tay, để người trông sân dẫn ra ngoài rồi mới lau.</p>',
      '<p>Viên sơn bay gần 300 km/h. Vào áo thì bầm. Vào mắt thì mất mắt. Tỉ lệ chấn thương của môn này thấp, chừng 20 tới 45 người trên 100.000 người chơi mỗi năm, và thấp chính vì luật này.</p>'
    ] },
    vien: { title: 'Viên sơn', t: [
      '<p>Vỏ gelatin, bên trong là chất tan trong nước, không độc, và màu.' + C('viendan', 'Xem') + ' Giặt là sạch.</p>',
      '<p>Cỡ thường dùng đường kính <b>17 mm</b>, nặng chừng 3 gam. Có cỡ 13 mm nhẹ hơn, đỡ đau, hợp cho trẻ lớn.</p>',
      '<p>Nó không xoáy, không nhọn, nên bay không xa và không thẳng. Ngoài 30 mét là hy vọng nhiều hơn là ngắm.' + C('duongdan', 'Xem') + ' Trời ẩm viên phồng lên, dễ vỡ trong nòng.</p>'
    ] },
    nap: { title: 'Nấp và nhìn', t: [
      '<p>Nấp phía sau, <b>không dựa sát</b> vào vật che. Lùi lại một bước.' + C('nupcay', 'Xem') + '</p>',
      '<p>Ló ra ở <b>bên hông</b>, đừng ló lên trên đầu. Mỗi lần ló một chỗ khác.</p>',
      '<p>Đừng dán mắt vào người trước mặt. Người loại bạn thường ở bên cạnh. Cứ vài giây lại quay đầu nhìn hai bên, y như khi đổi làn xe.</p>'
    ] },
    dong: { title: 'Chơi theo đội', t: [
      '<p>Nói! “Hai người, bên phải, sau gốc cây đổ.” Đội nói nhiều thắng đội bắn nhiều.</p>',
      '<p>Một người giữ cho họ cúi đầu, một người chạy. Chạy ngắn, <b>ba giây</b>, từ chỗ nấp này sang chỗ nấp kia.</p>',
      '<p>Trận cướp cờ: chia ba phần, giữ nhà, lên giữa, đi vòng. Người đi vòng phải là người ít nói và không sợ gai. Mười phút không ai nhớ tới họ, và đó là lúc họ đang làm việc.' + C('ritchie', 'Xem') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Áo dài tay, quần dài, giày kín.</li><li>Thuê đồ tại sân, không cần mua gì.</li><li>Gọi trước, thường cần từ 10 người.</li></ul>',
      '<p>Quanh Hà Nội, bảng giá VinWonders ghi lại chừng <b>150.000 tới 450.000 đồng</b> một người, gồm đồ bảo hộ và một số đạn. Giá có thể đã đổi, nên gọi hỏi.</p>',
      '<p>Chỉ chơi ở <b>sân có phép, có người trông</b>. Luật năm 2024 xếp súng bắn đạn sơn vào <b>vũ khí thể thao</b>, chỉ tổ chức có giấy phép mới được trang bị. Vì vậy cá nhân đừng mua trên mạng về nhà.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Paintball</b>: bắn súng sơn.</li><li><b>Marker</b>: cây súng, nghĩa gốc là đồ đánh dấu.</li><li><b>Bunker</b>: vật che.</li></ul>',
      '<ul><li><b>Woodsball</b>: chơi trong rừng.</li><li><b>Speedball</b>: sân nhỏ, vật che bơm hơi, rất nhanh.</li></ul>',
      '<ul><li><b>Chrono</b>: máy đo tốc độ viên sơn, đo trước khi vào sân.</li><li><b>Overshooting</b>: cố bắn tiếp người đã bị loại. Đừng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi nấp rất kỹ. Kỹ tới mức hết trận họ phải đi tìm.', order: ['matna', 'luat', 'nap', 'vien', 'dong', 'batdau', 'thuatngu'],
      notes: { vien: 'Trúng có đau không? Như bị búng dây thun thật mạnh. Rồi quên.', nap: 'Cái cây nhỏ hơn tôi. Tôi vẫn tin nó.' } },
    { id: 'phong-ban', name: 'Trưởng phòng', icon: '👔', intro: 'Đi chơi tập thể. Tôi nhận ra cả phòng nhắm về một hướng.', order: ['luat', 'dong', 'matna', 'nap', 'vien', 'batdau', 'thuatngu'],
      notes: { dong: 'Cô thực tập sinh chỉ huy cả đội. Thứ Hai tôi xếp lại sơ đồ.', luat: 'Mười hai vệt. Tôi đếm. Có vài vệt cùng phe.' } },
    { id: 'nguoi-hien', name: 'Người không thích súng', icon: '🕊️', intro: 'Tôi đi vì bạn rủ. Tôi xin làm người lấy cờ.', order: ['dong', 'luat', 'matna', 'nap', 'batdau', 'vien', 'thuatngu'],
      notes: { dong: 'Trận đầu tiên trong lịch sử, người thắng cũng không bắn. Tôi thấy yên tâm.', nap: 'Đi thật chậm. Con chim trên cành còn không bay.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👪', intro: 'Con mười bốn tuổi xin đi sinh nhật bạn ở sân súng sơn. Tôi có một danh sách câu hỏi.', order: ['matna', 'batdau', 'vien', 'luat', 'nap', 'dong', 'thuatngu'],
      notes: { matna: 'Hỏi: ai trông sân, mặt nạ có ôm kín tai không, có đo tốc độ đạn không.', batdau: 'Hỏi luôn tuổi tối thiểu của sân. Mỗi nơi một khác.' } },
    { id: 'kiem-lam', name: 'Người gác rừng', icon: '🌲', intro: 'Người thắng trận đầu tiên làm nghề của tôi. Tôi không ngạc nhiên.', order: ['nap', 'dong', 'luat', 'vien', 'matna', 'batdau', 'thuatngu'],
      notes: { nap: 'Đừng nhìn cây. Nhìn khoảng trống giữa các cây.', dong: 'Rừng không giấu người ồn.' } }
  ],
  close: { title: 'Lời kết: bốn lá cờ', verb: 'đi', t: [
    '<p>Trận ấy bắt đầu từ một cuộc cãi nhau: ai sống sót giỏi hơn, dân thành phố hay dân ở rừng? Mười hai người, mười hai khẩu súng.</p>',
    '<p>Câu trả lời đi ra khỏi rừng, <b>áo sạch, đạn còn nguyên</b>.' + C('ritchie', '▸ Xem lại') + '</p>',
    '<p>Tôi giữ câu chuyện này cho những ngày xung quanh ai cũng nổ súng. Có khi việc cần làm chỉ là đi thật khẽ, lấy lá cờ của mình, rồi về.</p>'
  ], challenge: [
    '<p>Xem cảnh đường bay của viên sơn. Muốn trúng ở 30 mét thì phải ngắm cao hơn bao nhiêu?</p>',
    '<p>Ra công viên, đi bộ mười phút sao cho không làm con chim nào bay lên.</p>',
    '<p>Chơi một trận, tự đặt luật cho mình: không bắn viên nào, chỉ lấy cờ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Mặt nạ chuyên dụng, đeo suốt thời gian ở trong sân. Kính râm, kính bơi không thay được.</li><li>Nòng súng có nút hoặc túi chụp khi ra khỏi sân; ngón tay ở ngoài cò.</li><li>Không bắn ở khoảng cách dưới 3 mét, không bắn người đã giơ tay.</li><li>Không bắn vào người không chơi, con vật, xe cộ.</li><li>Trong rừng: coi chừng hố, gốc cây, rắn; mang nước.</li></ul>',
  next: [
    ['Chạy định hướng', 'Cũng rừng, cũng lấy cờ, không súng.'],
    ['Bắn súng thể thao', 'Một viên, một bia, một hơi thở.'],
    ['Bóng né', 'Cũng trúng là ra, bằng bóng xốp.']
  ]
};
window.GUIDE.deep = {
  vien: [
    ['Phép tính: viên sơn rơi bao nhiêu', '<div class="calc">tốc độ giới hạn ở nhiều sân: 280 bộ một giây ≈ <b>85 m/s</b>, chừng 307 km/h<br>bay 30 m hết ít nhất 0,35 giây<br>rơi: ½ × 9,8 × 0,35² ≈ <b>0,6 m</b></div><p>Đó là chưa tính sức cản không khí. Viên tròn, nhẹ, nên thật ra còn chậm lại nhanh và rơi nhiều hơn.</p>']
  ],
  matna: [
    ['Bảng: ba câu hỏi trước khi trả tiền', '<table class="mini"><tr><th>Hỏi</th><th>Câu trả lời tốt</th></tr><tr><td>Ai trông sân?</td><td>có người đứng trong sân suốt trận</td></tr><tr><td>Mặt nạ thế nào?</td><td>kín mắt, mũi, miệng, tai; kính không trầy</td></tr><tr><td>Có đo tốc độ đạn không?</td><td>có, trước mỗi buổi</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ra đời và đông người chơi ở <b>Mỹ</b>, cũng quen thuộc ở châu Âu và Đông Nam Á.</p>',
    '<p>Giải đỉnh cao chơi kiểu speedball: năm đấu năm, vật che bơm hơi, một ván có khi chưa tới một phút.</p>',
    '<p>Xem lần đầu: tìm <b>góc quay từ trên cao</b>. Nhìn từ mặt đất chỉ thấy sơn bay. Nhìn từ trên mới thấy người ta đang chơi cờ.</p>'
  ],
  events: [
    ['National Xball League (NXL)', 'nhiều chặng trong năm; lịch 2027 tôi chưa kiểm tra', 'Mỹ và châu Âu', 'YouTube, trang của giải'],
    ['Sân quanh Hà Nội', 'mỗi ngày, gọi trước', 'Sóc Sơn, Mỹ Đình, Tây Hồ', 'tới chơi'],
    ['Sân quanh TP. Hồ Chí Minh', 'cuối tuần, gọi trước', 'các khu du lịch, câu lạc bộ', 'tới chơi']
  ]
};
})();
