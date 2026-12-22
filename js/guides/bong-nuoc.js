/* Nội dung bài "Bóng nước cho người mới: không ai chạm đáy" – khung ở js/guide.js, minh họa ở stage-bong-nuoc.js
   Viết 22/12/2026. Luật theo World Aquatics, bản sửa áp dụng từ tháng 6/2025. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-nuoc-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: trận đấu không có phút cuối', t: [
    '<p>Melbourne, 6/12/1956, bán kết bóng nước Olympic. Hungary dẫn Liên Xô <b>4 – 0</b>. Còn chừng một phút, Ervin Zádor nghe tiếng còi, ngoái nhìn trọng tài. Một cú đấm trúng mắt anh.</p><p>Máu chảy xuống nước. Khán giả tràn xuống thành hồ. Trận đấu dừng ở đó.</p>',
    '<p>Một tháng trước, xe tăng Liên Xô vào Budapest. Các cầu thủ Hungary biết tin khi đã rời nhà đi thi đấu. Trên khán đài là rất nhiều người Hungary xa xứ. Dưới nước, chẳng ai còn chơi một trận bóng bình thường.' + C('loi', 'Lỗi bị đuổi hôm nay') + '</p>',
    '<p>Người ta gọi đó là trận “Máu trong nước”. Chuyện nước hồ đỏ quạch là <b>nói quá</b>, nhưng tấm ảnh Zádor với con mắt rách thì có thật. Hungary được xử thắng, rồi hạ Nam Tư 2 – 1 ở chung kết, không có Zádor. Bài này kể môn thể thao nằm bên dưới tấm ảnh ấy.' + C('daptron', 'Dưới mặt nước') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: phần chìm', t: [
    '<p>Trên mặt nước bạn thấy những cái đầu đội mũ và quả bóng vàng. Dưới mặt nước, mười bốn đôi chân đang quay liên tục.' + C('daptron', 'Nhìn xuống') + ' Phần lớn trận đấu nằm ở nơi khán giả không thấy.</p>',
    '<p>Khoảnh khắc đẹp nhất là lúc một người <b>vọt lên khỏi nước tới ngang hông</b>, một tay giữ bóng, đứng yên trên không trong gần một giây.' + C('vot', 'Vọt lên') + ' Không có sàn để giậm. Người đó tự làm ra cái sàn bằng hai cẳng chân.</p>',
    '<p>Ở Budapest, bóng nước là chuyện của cả thành phố: hồ bơi ngoài trời, nước ấm, ông dạy cháu. Một môn chơi trong nước đang chảy đi khắp nơi mà lại giữ được ký ức lâu đến vậy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Mỗi đội <b>7 người</b>: sáu người và một thủ môn.</li><li>Bốn hiệp, mỗi hiệp <b>8 phút</b> bóng sống.</li><li>Cầm bóng bằng <b>một tay</b>, trừ thủ môn.</li><li>Không được chạm đáy.</li><li>Có <b>28 giây</b> để sút.' + C('quanh', 'Một pha tấn công') + '</li></ol>',
      '<p>Sút xong mà giành lại được bóng thì đồng hồ chỉ còn <b>18 giây</b>. Đang cầm bóng thì được phép bị cản, bị đè. <b>Buông bóng ra</b> thì không ai được đụng vào bạn nữa. Nên có một cảnh lạ: người bị kèm chặt cố tình thả bóng để đối phương phạm lỗi.</p>',
      '<p>Từ giữa năm 2025, sân của nam rút từ 30 m xuống <b>25 m</b>, bằng sân nữ, và thời gian tấn công từ 30 giây xuống 28. Mục đích là nhanh hơn, ít bơi qua bơi lại hơn. Hòa thì sút luân lưu.</p>'
    ] },
    loi: { title: 'Ba loại lỗi, ba cái giá', t: [
      '<ul><li><b>Lỗi thường</b>: một tiếng còi, ném phạt, chơi tiếp.</li><li><b>Lỗi bị đuổi</b>: ra góc hồ <b>18 giây</b>.' + C('loi', 'Xem') + '</li><li><b>Phạt đền</b>: ném từ vạch 5 m.' + C('den', 'Xem') + '</li></ul>',
      '<p>Còi thổi liên tục, có trận vài chục lần. Đừng sốt ruột: lỗi thường gần như là một phần của cách chơi. Bị phạm lỗi thường ở ngoài <b>vạch 6 m</b> thì được sút ngay.' + C('xa', 'Sút thẳng') + ' Người thủ vì vậy phải nghĩ trước khi phạm lỗi ở xa.</p>',
      '<p>Ba lỗi cá nhân (bị đuổi hoặc gây phạt đền) là nghỉ hết trận. Cố ý đánh người thì đội phải chơi thiếu người <b>bốn phút</b>, và đối phương được phạt đền. Luật này viết ra để không có một Melbourne thứ hai.</p>'
    ] },
    honnguoi: { title: 'Sáu đánh năm', t: [
      '<p>Mười tám giây hơn người là cơ hội lớn nhất trận.' + C('honnguoi', 'Xem 6 đánh 5') + ' Bốn người trước khung thành, hai người ngoài, chuyền tới khi có người hở.</p>',
      '<p>Để ý <b>thủ môn</b>: đường chuyền ngang bắt thủ môn bơi từ cột này sang cột kia. Bóng bay nhanh hơn người bơi. Sau hai, ba đường chuyền thì một góc khung thành sẽ trống.</p>',
      '<p>Hàng thủ năm người không cố kèm hết, vì không thể. Họ chọn: chừa người sút xa nhất, góc hẹp nhất, và trông vào thủ môn. Tấn công hay là buộc họ phải chọn lại nhiều lần trong ba giây.</p>'
    ] },
    chan: { title: 'Đứng mà không có sàn', t: [
      '<p>Kiểu đạp chân tên là <b>đạp tròn</b> (eggbeater, que đánh trứng). Hai cẳng chân quay ngược chiều nhau.' + C('daptron', 'Xem') + '</p>',
      '<p>Đạp kiểu ếch thì hai chân đẩy cùng lúc, người nhấp nhô. Đạp tròn thì chân này đẩy khi chân kia thu về, lực nâng gần như đều, hai tay rảnh. Muốn sút thì ép mạnh cả hai.' + C('vot', 'Vọt lên') + '</p>',
      '<p>Gối gập, háng mở, xoay liên tục, nên đau mặt trong gối là chuyện quen thuộc. Người mới học nên tập háng và cổ chân mềm trước, rồi mới tăng thời gian. Hai phút đạp tròn đầu tiên sẽ rất dài.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>trung phong</b>, người ở giữa ngay trước khung thành, quay lưng lại.' + C('quanh', 'Bóng vào giữa') + ' Bóng tới đó thì hoặc có bàn, hoặc có lỗi.</p>',
      '<p>Thấy một người bơi về góc hồ thì đếm nhẩm 18 giây. Và nhìn cánh tay người sút: vọt cao, khuỷu cao thì còn đổi được góc. Khi hông đã chìm thì cú sút hết hơi.' + C('vot', 'Vọt lên') + '</p>',
      '<p>Cuộc đấu đổi bằng lượt thay người và những lần hội ý, giống bóng rổ. Thử ghi lại số lần hơn người và số bàn từ đó của mỗi đội. Cuối trận, con số ấy thường giải thích tỉ số gọn hơn mọi lời bình.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở đâu', t: [
      '<p>Cần bơi vững trước: <b>400 m không nghỉ</b> và đứng nước được vài phút. Thiếu cái này thì mọi thứ khác đều vô ích.</p><p>Tập với bạn ở hồ vừa ngang ngực cũng vui, chỉ là đừng gọi đó là bóng nước.</p>',
      '<ul><li>Tháng 1: đạp tròn, 5 lần × 1 phút.' + C('daptron', 'Xem') + '</li><li>Tháng 2: bơi sải <b>ngẩng đầu</b>, dẫn bóng giữa hai tay.</li><li>Tháng 3: chuyền, bắt một tay, sút.</li></ul><p>Bơi sải ngẩng đầu mỏi cổ. Đó là cái giá để thấy đồng đội.</p>',
      '<p>Vai là chỗ mệt nhất: vừa bơi vừa ném. Tập kéo dây chun cho nhóm cơ xoay vai từ ngày đầu, đừng đợi đau. Luôn đội <b>mũ có che tai</b>: nó bảo vệ màng nhĩ khỏi bóng và khuỷu tay.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Center forward</b>: trung phong.</li><li><b>Exclusion</b>: bị đuổi 18 giây.' + C('loi', 'Xem') + '</li><li><b>Penalty</b>: phạt đền.' + C('den', 'Xem') + '</li><li><b>Cap</b>: mũ có che tai.</li></ul>',
      '<ul><li><b>Man-up, 6 on 5</b>: hơn người.' + C('honnguoi', 'Xem') + '</li><li><b>Eggbeater</b>: đạp tròn.</li><li><b>Counter-attack</b>: phản công, bơi hết tốc lực.</li><li><b>Dry pass</b>: chuyền vào tay, bóng không chạm nước.</li></ul>',
      '<ul><li><b>Wet pass</b>: chuyền xuống mặt nước cho trung phong.</li><li><b>Lob</b>: sút bổng qua đầu thủ môn.</li><li><b>Skip shot</b>: sút cho bóng nảy mặt nước.</li><li><b>Brutality</b>: lỗi bạo lực, đội thiếu người bốn phút.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Còi thổi suốt mà không ai dừng lại. Tôi đang xem cái gì vậy?', order: ['luat', 'loi', 'honnguoi', 'xem', 'chan', 'batdau', 'thuatngu'],
      notes: { loi: 'Một tiếng còi ngắn thì cứ xem tiếp. Hai tiếng ngắn một tiếng dài là có người ra góc hồ.', xem: 'Tìm người đứng trước khung thành. Mọi chuyện sẽ xảy ra quanh người đó.' } },
    { id: 'boi-loi', name: 'Người bơi hằng ngày', icon: '🏊', intro: 'Tôi bơi hai cây số mỗi sáng. Chắc chơi được môn này. (Tôi đã nhầm.)', order: ['chan', 'batdau', 'luat', 'loi', 'honnguoi', 'xem', 'thuatngu'],
      notes: { chan: 'Bơi xa giỏi không giúp bạn đứng yên. Đứng yên mới là phần mệt.', batdau: 'Bơi sải ngẩng đầu 25 mét, rồi hỏi lại cái cổ của mình.' } },
    { id: 'bong-ro', name: 'Người chơi bóng rổ', icon: '🏀', intro: 'Trung phong, vòng cung, đồng hồ tấn công. Nghe quen quá.', order: ['honnguoi', 'luat', 'xem', 'loi', 'chan', 'batdau', 'thuatngu'],
      notes: { honnguoi: 'Tưởng tượng mỗi lỗi cá nhân là 18 giây đối phương chơi năm đánh bốn.', luat: '28 giây, sút xong giành lại thì 18. Bóng rổ là 24 và 14. Hai môn đang nhìn bài nhau.' } },
    { id: 'lich-su', name: 'Người mê lịch sử', icon: '📜', intro: 'Tôi đến vì tấm ảnh năm 1956. Ở lại vì những thứ xung quanh nó.', order: ['loi', 'luat', 'honnguoi', 'chan', 'xem', 'batdau', 'thuatngu'],
      notes: { loi: 'Đọc luật về đánh người rồi nghĩ lại chuyện một phút cuối ở Melbourne.', luat: 'Bóng nước vào Olympic từ năm 1900, là môn đồng đội đầu tiên ở đây.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👦', intro: 'Con tôi bơi giỏi nhưng chán đếm vòng. Có môn nào trong hồ mà vui hơn không?', order: ['batdau', 'chan', 'luat', 'loi', 'xem', 'honnguoi', 'thuatngu'],
      notes: { batdau: 'Trẻ chán bơi vòng thường mê ngay khi có quả bóng. Hãy kiếm cho cháu một hồ và ba người bạn.', loi: 'Có va chạm, nhưng có trọng tài ở cả hai bên thành hồ.' } }
  ],
  close: { title: 'Lời kết: trở lại Melbourne', verb: 'xem', t: [
    '<p>Zádor ghi hai bàn trong trận ấy. Người ta nhớ con mắt của anh, ít ai nhớ hai bàn thắng. Bạn thì giờ đã biết ghi một bàn khó thế nào.' + C('honnguoi', '▸ Một bàn thắng') + '</p>',
    '<p>Nếu xảy ra hôm nay, người đánh sẽ bị đuổi hẳn, đội đó chơi thiếu người bốn phút, và Hungary được ném phạt đền. Năm 1956, trọng tài chỉ có thể dừng trận.' + C('den', '▸ Phạt đền') + '</p>',
    '<p>Zádor không về nước. Anh cùng một số đồng đội ở lại phương Tây. Bảy mươi năm sau, giải vô địch thế giới 2027 lại diễn ra ở Budapest, bên những hồ bơi nơi môn này được dạy từ ông sang cháu. Nước hồ thì chẳng giữ lại vết gì.' + C('daptron', '▸ Vẫn những đôi chân ấy') + '</p>'
  ], challenge: [
    '<p>Trên hình 6 đánh 5, tìm xem ai là người hở trước khi bóng tới người đó.</p>',
    '<p>Ở chỗ nước không chạm chân và có cứu hộ, đứng nước một phút với hai tay giơ khỏi mặt nước. Đếm xem tay bạn rơi xuống mấy lần.</p>',
    '<p>Xem một hiệp, đếm số lần hơn người và số bàn từ đó của mỗi đội. So với tỉ số.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Chỉ tập nước sâu khi có cứu hộ và đã đứng nước vững.</li><li>Không dìm người, kể cả đùa, kể cả “trong luật người ta vẫn làm”.</li><li>Đội mũ che tai, cắt móng tay móng chân.</li><li>Trúng đầu mà choáng, buồn nôn: lên bờ ngay, không vào lại trong ngày, và đi khám.</li></ul>',
  next: [
    ['Bơi nghệ thuật', 'Cũng đạp tròn, nhưng theo nhạc và lộn ngược.'],
    ['Đứng nước cho người lớn', 'Kỹ năng đáng học nhất nếu bạn chỉ học một thứ.'],
    ['Đau vai ở người bơi', 'Dấu hiệu sớm và cách giảm tải.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: hồ và khung thành', '<table class="mini"><tr><th></th><th></th></tr><tr><td>Dài × rộng</td><td>25 × 20 m</td></tr><tr><td>Khung thành</td><td>3 × 0,9 m</td></tr><tr><td>Vạch</td><td>2 m, 5 m, 6 m</td></tr><tr><td>Thời gian tấn công</td><td>28 giây, sau đó 18</td></tr><tr><td>Bị đuổi</td><td>18 giây</td></tr></table>'],
    ['Tranh luận: rút sân, rút giờ có hay hơn?', '<p class="debate"><b>Phía ủng hộ:</b> khán giả mới thích nhịp nhanh, nam nữ cùng một sân thì dễ hiểu. <b>Phía lo ngại:</b> sân ngắn làm mất những pha phản công bơi dài, và khu trước khung thành đã chật lại càng chật.</p>']
  ],
  chan: [
    ['Cơ chế: vọt lên cao tới đâu', '<div class="calc">Người nổi trong nước gần như không trọng lượng. Khi nửa thân trên ra khỏi nước,<br>phần nhô lên (chừng 40% cơ thể) không còn được nước đỡ.<br>Người 85 kg: 0,4 × 85 = 34 kg phải đỡ hoàn toàn bằng chân.</div><p>Vì vậy không ai giữ được tư thế ấy lâu. Cú sút phải xong trước khi chìm. Tỉ lệ 40% là ước lượng.</p>']
  ],
  loi: [
    ['Bằng chứng: chấn thương ở giải lớn', '<p>Thống kê bốn kỳ Olympic và bốn giải thế giới từ 2004 tới 2017 ghi nhận 381 chấn thương, khoảng 14 trên 100 vận động viên. Nhiều nhất là rách da và bầm ở <b>đầu</b>, rồi tới bong gân tay. Hơn một nửa do va chạm với người khác. Phần lớn nhẹ: chừng ba phần tư không phải nghỉ buổi nào.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Trái tim của môn này là <b>Hungary, Serbia, Croatia, Tây Ban Nha, Ý, Hy Lạp, Mỹ</b>. Paris 2024: nam Serbia vàng, nữ Tây Ban Nha vàng.</p><p>Ở <b>Việt Nam</b> đây còn là môn hiếm. Khi ta làm chủ nhà SEA Games 31, thể thao dưới nước chỉ có bơi, nhảy cầu và lặn.</p>',
    '<p>Trong khu vực, ông vua là <b>Singapore</b>: đội nam của họ vô địch 27 kỳ SEA Games liên tiếp, cho tới khi Indonesia chặn lại năm 2019. Năm 2025 họ lại giành vàng. Danh sách bổ sung của SEA Games 34 có thêm bóng nước <b>nữ</b>.</p>',
    '<p>Los Angeles 2028 lần đầu có <b>12 đội nữ</b>, bằng số đội nam. Nội dung nữ mới vào Olympic từ Sydney 2000, đúng một trăm năm sau nội dung nam.</p>'
  ],
  events: [
    ['Vô địch thế giới', '26/6–9/7/2027', 'Budapest, Hungary', 'kênh YouTube và ứng dụng của World Aquatics'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Champions League châu Âu', 'mùa thu tới mùa hè', 'các câu lạc bộ', 'kênh YouTube của European Aquatics'],
    ['Olympic Los Angeles', '12–23/7/2028 (dự kiến)', 'Long Beach · 12 đội nam, 12 đội nữ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
