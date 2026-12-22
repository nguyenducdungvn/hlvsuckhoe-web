/* Nội dung bài "Ultimate – ném đĩa đồng đội cho người mới" – khung ở js/guide.js, minh họa ở stage-ultimate.js
   Viết 22/12/2026. Chung kết World Games 2025 theo WFDF, The World Games; luật và lịch sử theo Wikipedia; giải TP.HCM 2026 theo Pháp Luật TP.HCM. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ultimate-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mười hai đều, không có trọng tài', t: [
    '<p>Thành Đô, 17/8/2025. Chung kết <b>ultimate</b>, môn ném đĩa đồng đội, ở World Games. Mỹ và Canada, <b>12 – 12</b>. Ai ghi điểm kế tiếp thì có vàng.</p><p>Trên sân có mười bốn người. Không ai thổi còi. Có lỗi thì hai người tự nói chuyện với nhau.' + C('thanhdo', 'Xem điểm cuối') + '</p>',
    '<p>Mỹ thắng 13 – 12. Trước đó họ bị dẫn. Kami Groom nhìn ra một cú ném khi đồng hồ đếm đã sát mười, và bắt được đĩa để đội vượt lên.' + C('demmuoi', 'Đếm tới mười') + '</p>',
    '<p>Nhưng giải mà nhiều người chơi môn này thích kể nhất hôm ấy lại không có huy chương. Các đội bỏ phiếu chọn đội có <b>tinh thần thi đấu</b> đẹp nhất. Đội được chọn là Đức, đội về thứ tư.' + C('tuxu', 'Tự xử lỗi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: thứ biết đợi', t: [
    '<p>Bóng rơi thì rơi. Cái đĩa thì <b>đợi</b>. Nó nằm trên không khí thêm một, hai giây, đủ cho một người đang chạy hết sức nghĩ rằng mình kịp.' + C('dai', 'Ném dài') + '</p>',
    '<p>Và nhiều khi kịp thật. Họ bay ngang người, ngón tay chạm vành đĩa cách mặt cỏ một gang.</p>',
    '<p>Nghiêng đĩa đi mười độ, nó cong sang trái. Nghiêng ngược lại, nó cong sang phải. Bạn không ném vào người bạn mình. Bạn ném vào một chỗ trống, và tin rằng ba giây nữa sẽ có người ở đó.' + C('congphai', 'Cong') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: bắt đĩa ở cuối sân là một điểm', t: [
      '<ul><li>Mỗi đội <b>7 người</b> trên cỏ, 5 người trong nhà hoặc trên cát.</li><li>Cầm đĩa thì <b>không được chạy</b>, chỉ xoay trên một chân.</li><li>Có <b>10 giây</b> để ném.' + C('demmuoi', 'Xem') + '</li><li>Đĩa chạm đất hoặc bị chặn: đổi bên.' + C('roi', 'Xem') + '</li><li>Bắt được đĩa trong vùng cuối sân: 1 điểm.</li></ul>',
      '<p>Sân 100 × 37 mét, mỗi đầu có vùng ghi điểm sâu 18 mét. Trận tới 13, 15 hoặc 17 điểm. Không va chạm người. Không ai được giật đĩa từ tay ai.</p>',
      '<p>Người kèm đứng cách một cánh tay và đếm to: “một… hai…”. Tới mười mà đĩa chưa rời tay thì mất đĩa. Chỉ một người được kèm người cầm đĩa. Hầu hết chiến thuật phòng ngự là chuyện che <b>nửa sân</b> và nhường nửa còn lại một cách có chủ ý.</p>'
    ] },
    tinhthan: { title: 'Tinh thần: ai có lỗi thì tự nói', t: [
      '<p>Không trọng tài. Bạn thấy bị phạm lỗi thì hô “foul”. Người kia đồng ý, hoặc cãi. Mỗi người nói mười lăm giây. Không xong thì <b>đĩa quay về người ném trước</b>, chơi lại.' + C('tuxu', 'Xem') + '</p>',
      '<p>Nghe như chuyện cổ tích. Nhưng giải thế giới cũng chơi như vậy, từ cuối những năm 1960 tới giờ. Sau trận, hai đội đứng xen kẽ thành vòng tròn và nói với nhau vài câu.</p>',
      '<p>Vì sao không loạn? Vì ai cũng phải biết luật, và vì ngày mai bạn vẫn gặp những người đó. Có giải thêm người quan sát để giúp khi hai bên bế tắc. Giải nhà nghề Mỹ thì dùng trọng tài, và giới chơi vẫn tranh luận xem như thế có còn là môn của mình không.</p>'
    ] },
    nem: { title: 'Hai cú ném cần học', t: [
      '<ul><li><b>Trái tay</b> (backhand): như phẩy một lá bài.' + C('traitay', 'Xem') + '</li><li><b>Búng</b> (flick): hai ngón kẹp trong vành, búng cổ tay.' + C('bung', 'Xem') + '</li></ul>',
      '<p>Bí quyết là <b>xoay</b>. Đĩa không xoay thì lật ngay. Dùng cổ tay, đừng dùng vai. Giữ đĩa ngang như bưng khay nước.</p>',
      '<p>Muốn cong thì nghiêng đĩa lúc thả, không vặn tay giữa chừng. Gió ngược làm đĩa bốc lên: ném thấp, xoay nhiều. Gió xuôi làm đĩa chìm: ném cao hơn. Cú úp ngược qua đầu gọi là <i>hammer</i>, đẹp, và người mới dùng nó quá nhiều.' + C('congtrai', 'Nghiêng trái') + C('congphai', 'Nghiêng phải') + '</p>'
    ] },
    chay: { title: 'Chạy chỗ: xếp hàng rồi cắt ra', t: [
      '<p>Cả bảy người chạy loạn thì không ai ném được. Người ta đứng thành <b>hàng dọc</b> giữa sân. Từng người một tách ra, nhận đĩa.' + C('hangdoc', 'Xem') + '</p>',
      '<p>Chạy xa ba bước, dừng gấp, quay lại. Người kèm bạn sẽ mất nửa giây, và nửa giây là đủ. Không nhận được thì chạy ra khỏi đường, nhường chỗ cho người sau.</p>',
      '<p>Đĩa bay chậm hơn bạn nghĩ, nên hãy ném <b>sớm</b> và ném trước mặt người chạy. Khi đĩa đang trên không, cả hai người đều có quyền tới nó. Khác biệt nằm ở chỗ ai đọc được nó sẽ rơi ở đâu.' + C('dai', 'Đọc đường bay') + '</p>'
    ] },
    dia: { title: 'Cái đĩa: nửa cánh, nửa con quay', t: [
      '<p>Đĩa thi đấu nặng <b>175 gram</b>, to hơn đĩa đồ chơi. Giá vài trăm nghìn, dùng được nhiều năm.</p>',
      '<p>Mặt trên cong, gió đi qua đẩy nó lên như cánh máy bay. Vòng xoay giữ nó khỏi lật, như con quay.</p>',
      '<p>Lực nâng đặt hơi lệch về phía trước tâm. Với vật không xoay, nó sẽ ngửa lên và rơi. Với đĩa xoay, lực ấy bị đổi hướng 90 độ, thành nghiêng ngang. Đó là lý do mọi cú ném yếu đều lật sang một bên ở cuối đường: vòng xoay đã cạn trước tốc độ.' + C('traitay', 'Nhìn cuối đường bay') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Có nhóm chơi ở <b>TP.HCM</b>, <b>Hà Nội</b>, Đà Nẵng, và câu lạc bộ ở RMIT, VinUni.</li><li>Tìm chữ “ultimate” hoặc “ném đĩa” trên mạng xã hội, nhắn trước rồi tới.</li><li>Mang giày đá bóng sân cỏ, hai cái áo: một sáng một tối.</li></ul>',
      '<p>Hầu hết buổi chơi là nam nữ chung đội. Người cũ sẽ dạy bạn ném trước giờ đấu mười phút. Việc đầu tiên: ném qua lại với một người, năm mươi lần, đứng gần thôi.</p>',
      '<p>Tháng 6/2026, một giải ở TP.HCM có 11 đội từ Việt Nam, Malaysia, Singapore, Thái Lan, Mỹ, hơn 200 người. Có loại giải gọi là <i>hat</i>: bạn ghi tên một mình, ban tổ chức bốc thăm chia đội. Hai ngày sau bạn về nhà với mười bốn người quen mới.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Backhand, forehand/flick</b>: trái tay, búng.</li><li><b>Pull</b>: cú ném mở màn mỗi điểm.</li><li><b>Turnover</b>: mất đĩa.' + C('roi', 'Xem') + '</li></ul>',
      '<ul><li><b>Stall</b>: đếm mười.' + C('demmuoi', 'Xem') + '</li><li><b>Cut</b>: chạy tách ra nhận đĩa.</li><li><b>Stack</b>: hàng dọc.' + C('hangdoc', 'Xem') + '</li><li><b>Layout</b>: bay người bắt đĩa.</li></ul>',
      '<ul><li><b>Universe point</b>: điểm quyết định khi hòa sát cuối.' + C('thanhdo', 'Xem') + '</li><li><b>Handler, cutter</b>: người giữ nhịp ném, người chạy.</li><li><b>Break</b>: ghi điểm khi mình là bên ném mở màn.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người đi một mình', icon: '🙋', intro: 'Tôi không quen ai. Hai tiếng sau tôi có mười ba người bạn.', order: ['batdau', 'luat', 'nem', 'tinhthan', 'chay', 'dia', 'thuatngu'],
      notes: { batdau: 'Nói thẳng là chưa biết ném. Họ tranh nhau dạy.', luat: 'Bắt được đĩa thì dừng lại. Tôi quên câu đó ba tuần.' } },
    { id: 'chay-bo', name: 'Người chạy bộ', icon: '🏃', intro: 'Tôi chạy được mười cây. Trên sân này tôi chết sau mười phút.', order: ['chay', 'luat', 'nem', 'dia', 'tinhthan', 'batdau', 'thuatngu'],
      notes: { chay: 'Toàn chạy nước rút rồi quay ngoắt. Khởi động đùi sau thật kỹ.', nem: 'Chân có sẵn. Tay thì một tháng.' } },
    { id: 'giao-vien', name: 'Người làm giáo dục', icon: '🎓', intro: 'Tôi cho lớp chơi vì muốn các em học cãi nhau cho đàng hoàng.', order: ['tinhthan', 'luat', 'batdau', 'nem', 'chay', 'dia', 'thuatngu'],
      notes: { tinhthan: 'Buổi đầu cãi mười phút một lỗi. Buổi thứ năm còn hai mươi giây.', batdau: 'Một cái đĩa, ba mươi em. Không môn nào rẻ hơn.' } },
    { id: 'ky-su', name: 'Kỹ sư tò mò', icon: '🔧', intro: 'Tôi tới vì cái đĩa. Tôi ở lại vì người.', order: ['dia', 'nem', 'chay', 'luat', 'tinhthan', 'batdau', 'thuatngu'],
      notes: { dia: 'Con quay hồi chuyển giá ba trăm nghìn. Rẻ nhất từng mua.', nem: 'Góc nghiêng quyết định hướng cong. Vòng xoay quyết định nó cong muộn hay sớm.' } },
    { id: 'dan-bong', name: 'Dân bóng đá', icon: '⚽', intro: 'Tôi ngã, nhìn quanh tìm trọng tài. Không có ai.', order: ['tinhthan', 'luat', 'chay', 'nem', 'dia', 'batdau', 'thuatngu'],
      notes: { tinhthan: 'Người ta hỏi tôi: “Anh có thấy mình phạm lỗi không?” Tôi đỏ mặt.', chay: 'Chạy chỗ thì giống bóng đá. Chỉ là phải đợi tới lượt.' } }
  ],
  close: { title: 'Lời kết: trở lại Thành Đô', verb: 'ném', t: [
    '<p>12 – 12. Một cái đĩa 175 gram nằm trên không khí.' + C('thanhdo', '▸ Điểm cuối') + '</p>',
    '<p>Người ta gọi đó là <i>universe point</i>, điểm của cả vũ trụ. Tên hơi to. Nhưng ai từng đứng trên sân lúc ấy đều thấy nó đúng.</p>',
    '<p>Môn này bắt đầu ở bãi đậu xe một trường trung học Mỹ năm 1968, do mấy cậu học trò bày ra. Họ quên không cử trọng tài. Hơn nửa thế kỷ sau vẫn chưa ai thấy cần.' + C('tuxu', '▸ Hai người nói chuyện') + '</p>'
  ], challenge: [
    '<p>Bấm “Nghiêng trái” và “Nghiêng phải”. Chỗ rơi cách nhau bao xa?</p>',
    '<p>Ném trái tay với một người, cách mười mét. Đếm số lần bắt được liên tiếp. Hai mươi là vào đội được rồi.</p>',
    '<p>Lần tới có tranh cãi, mỗi người nói mười lăm giây, không cắt lời. Không xong thì làm lại từ chỗ trước đó. Thử xem.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Khởi động đùi sau, cổ chân. Nước rút và quay ngoắt là lúc đau.</li><li>Nhìn đường chạy trước khi nhìn đĩa. Hai người cùng ngước lên trời là tai nạn nặng nhất ở đây.</li><li>Chưa biết cách thì đừng bay người. Tập trên cỏ mềm, tiếp đất bằng ngực và bụng, không chống tay thẳng.</li><li>Trời nóng: nước, mũ, nghỉ giữa điểm. Có sấm thì về.</li></ul>',
  next: [
    ['Chạy địa hình', 'Khi bạn muốn chạy mà không ai kèm.'],
    ['Flag football', 'Cũng không va chạm, cũng bắt ở cuối sân.'],
    ['Nói chuyện khi đang nóng', 'Mười lăm giây mỗi người.']
  ]
};
window.GUIDE.deep = {
  dia: [
    ['Phép tính: đĩa đợi bao lâu', '<div class="calc">bóng ném ngang từ độ cao 1,5 m: chạm đất sau 0,55 giây<br>đĩa ném dài 60 m ở tốc độ trung bình 15 m/giây: ở trên không 4 giây<br>người chạy 8 m/giây trong 4 giây: 32 m</div><p>Vì vậy người ném dài thả đĩa khi bạn mình còn cách chỗ rơi hơn ba mươi mét. Tốc độ là giả định cho người chơi khá.</p>']
  ],
  luat: [
    ['Số liệu: một trận trong sáu dòng', '<table class="mini"><tr><td>Sân</td><td>100 × 37 m, vùng cuối 18 m</td></tr><tr><td>Người</td><td>7 (cỏ), 5 (nhà, cát)</td></tr><tr><td>Thắng</td><td>13, 15 hoặc 17 điểm</td></tr><tr><td>Giữ đĩa</td><td>10 giây</td></tr><tr><td>Đĩa</td><td>175 g</td></tr><tr><td>Trọng tài</td><td>không có</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Mỹ, Canada</b>, rồi Pháp, Đức, Nhật Bản, Úc. Đông Nam Á có Philippines, Singapore. Việt Nam có tên trong Liên đoàn Đĩa bay Thế giới.</p>',
    '<p>Ultimate có ở World Games, đại hội của các môn ngoài Olympic. Trận chung kết 2025 xem lại được trên mạng.</p>',
    '<p>Năm 2027 giải lớn cho lứa dưới 24 tuổi diễn ra ở Logroño, Tây Ban Nha, sau khi đổi địa điểm từ Nhật Bản. Ba nội dung: nam, nữ, và nam nữ chung đội. Nội dung chung đội là chỗ hay nhất để hiểu môn này.</p>'
  ],
  events: [
    ['Vô địch thế giới dưới 24 tuổi', '19 – 26/6/2027', 'Logroño, Tây Ban Nha', 'kênh của WFDF'],
    ['Xem lại chung kết World Games', '17/8/2025, Mỹ 13 – 12 Canada', 'Thành Đô', 'tìm “TWG 2025 ultimate final”'],
    ['TOUC, giải mở ở TP.HCM', 'năm 2026 vào 5 – 7/6; lịch 2027 chưa thấy công bố', 'TP.HCM', 'vào xem miễn phí hay không thì hỏi ban tổ chức']
  ]
};
})();
