/* Nội dung bài "Trượt tuyết cho người mới: một phần trăm giây" – khung ở js/guide.js, minh họa ở stage-truot-tuyet.js
   Viết 22/12/2026. Luật rút gọn theo FIS; kết quả Jeongseon 2018 là số thật. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-tuyet-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cô gái không dám tháo kính', t: [
    '<p>Jeongseon, Hàn Quốc, ngày 17/2/2018. Các đài truyền hình đã công bố người vô địch. Rồi người thứ <b>26</b> xuất phát: Ester Ledecká, người Séc, vốn là dân ván đơn, sang thi ké môn hai ván.</p><p>Cô về đích, nhìn bảng, đứng im như thể đồng hồ hỏng. Cô nhanh hơn nhà vô địch <b>một phần trăm giây</b>.' + C('led', 'Xem hai người về đích') + '</p>',
    '<p>1 phút 21 giây 11. Người thứ hai, Anna Veith, 1:21,12. Đường dốc hơn hai cây số, xuống 585 mét độ cao, và khoảng cách cuối cùng chừng bề dài một cánh tay. Một tuần sau, Ledecká thắng nốt môn ván đơn của mình.' + C('led', 'Một phần trăm giây') + '</p>',
    '<p>Ở buổi họp báo cô không chịu tháo kính trượt, vì không trang điểm: cô đâu nghĩ mình sẽ phải lên truyền hình. Bài này tìm xem trong hai cây số ấy, một phần trăm giây nằm ở đâu.' + C('gon', 'Trong cách vào cua') + C('hut', 'Trong đường chạy') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: rơi có kiểm soát', t: [
    '<p>Trượt tuyết là <b>rơi xuống núi</b>, nhưng rơi có ý kiến riêng. Không có động cơ. Mọi tốc độ đến từ trọng lực, việc của người trượt là đừng phí nó.' + C('gon', 'Đường cua gọn') + '</p>',
    '<p>Người giỏi để lại trên tuyết hai vệt mảnh như bút chì. Người mới để lại một vệt rộng như chổi quét. Nhìn vết là biết ai vừa đi qua.' + C('truot', 'Vết như chổi quét') + '</p>',
    '<p>Ở đáy cua, cơ thể nặng gấp hai, ba lần bình thường. Rồi giữa hai cua là một khoảnh khắc gần như không trọng lượng. Nặng, nhẹ, nặng, nhẹ: người ta nghiện môn này vì nhịp đó.' + C('sl', 'Nhịp slalom') + '</p>'
  ] },
  blocks: {
    noidung: { title: 'Bốn nội dung đổ dốc', t: [
      '<ul><li><b>Slalom</b>: cổng sát nhau, né liên tục.' + C('sl', 'Xem') + '</li><li><b>Slalom khổng lồ</b>: cua rộng hơn.' + C('gs', 'Xem') + '</li><li><b>Super-G</b>: nhanh, chỉ chạy một lượt.' + C('sg', 'Xem') + '</li><li><b>Đổ dốc</b> (downhill): nhanh nhất, trên trăm cây số giờ.' + C('dh', 'Xem') + '</li></ul><p>Ai ít thời gian nhất thì thắng.</p>',
      '<p>Slalom và slalom khổng lồ chạy <b>hai lượt</b>, cộng giờ. Lượt hai, 30 người đầu đi theo thứ tự ngược, nên người dẫn đầu xuất phát cuối cùng: rất hợp cho truyền hình.' + C('sl', 'Slalom') + '</p>',
      '<p>Super-G không có buổi tập thử trên tuyết: chỉ được đi bộ dọc đường, nhớ từng cổng rồi chạy. Người xuất phát số 26 như Ledecká còn gặp đường đã nát. Chính vì thế ngày hôm ấy khó tin.' + C('led', 'Ledecká') + '</p>'
    ] },
    cua: { title: 'Cua gọn và cua trượt', t: [
      '<p>Ván có <b>cạnh thép</b>. Nghiêng ván cho cạnh cắn vào tuyết, ván tự vẽ một đường cong. Đó là <b>cua gọn</b>.' + C('gon', 'Cua gọn') + '</p><p>Xoay ván ngang ra thì tuyết bay đẹp mắt, nhưng đó là <b>phanh</b>.' + C('truot', 'Cua trượt') + '</p>',
      '<p>Người mới cần cua trượt để đi chậm và an toàn. Người đua chỉ dùng nó khi buộc phải. Khi xem, tìm bụi tuyết: phun nhiều là đang mất giờ.' + C('truot', 'So lại') + '</p>',
      '<p>Ván hai đầu to, giữa thắt eo. Nghiêng càng nhiều, cung càng gấp: bán kính cua xấp xỉ bán kính eo ván nhân với cosin góc nghiêng. Ván slalom eo sâu cho cua ngắn; ván đổ dốc gần như thẳng.' + C('gs', 'Cua rộng') + '</p>'
    ] },
    duong: { title: 'Đường chạy và cổng', t: [
      '<p>Phải qua <b>đúng mọi cổng</b>. Hụt một cổng là bỏ cuộc, trừ khi leo ngược lên đi lại.' + C('hut', 'Hụt cổng') + '</p>',
      '<p>Mẹo của người giỏi: làm xong phần cua <b>trước</b> cổng, chứ không phải ở cổng. Tới cổng mà mới bắt đầu quay là đã muộn, và cổng sau còn muộn hơn.' + C('gs', 'Nhìn chỗ bắt đầu cua') + '</p>',
      '<p>Đường ngắn nhất không phải đường nhanh nhất. Đi sát cổng thì ngắn nhưng gắt, ván trượt ngang. Đi rộng thì êm mà dài. Mỗi cổng là một lần đánh đổi, và người thắng thường không nhanh nhất ở chặng nào cả, chỉ ít sai nhất.' + C('hut', 'Khi tham sát cổng') + '</p>'
    ] },
    haivan: { title: 'Hai ván hay một ván', t: [
      '<ul><li><b>Ski</b>: hai ván, mặt nhìn xuống dốc, có gậy. Dễ đứng ngay buổi đầu.' + C('ski', 'Xem') + '</li><li><b>Snowboard</b>: một ván, đứng nghiêng như lướt sóng. Hai ngày đầu ngã nhiều, sau đó tiến nhanh.' + C('board', 'Xem') + '</li></ul>',
      '<p>Ngã kiểu khác nhau thì đau chỗ khác nhau. Ski hay đau <b>gối</b>, vì ván dài vặn chân. Snowboard hay đau <b>cổ tay</b>, vì chống tay khi ngã. Bảo hộ cổ tay cho snowboard là món rẻ mà đáng tiền.' + C('board', 'Cạnh trước, cạnh sau') + '</p>',
      '<p>Ledecká là người duy nhất thắng cả hai môn trong cùng một kỳ Olympic. Cô nói mình chỉ coi đó là hai cách xuống núi. Về vật lý thì đúng: một cạnh thép, một lực ép, một đường cong.' + C('led', 'Người của hai ván') + '</p>'
    ] },
    thu: { title: 'Muốn thử, ở xứ không có tuyết', t: [
      '<p>Việt Nam có khu tuyết trong nhà để chạm thử tuyết và tập đứng trên ván. Muốn học thật thì đi Hàn Quốc, Nhật, Trung Quốc vào mùa đông.</p><ul><li><b>Thuê thầy</b> ít nhất một buổi, đừng nhờ bạn dạy.</li><li>Học <b>phanh</b> trước: ván hình mũi tên, gót đẩy ra.</li><li>Ở dốc xanh lá tới khi dừng được ở chỗ mình muốn.</li></ul><p>' + C('truot', 'Phanh là thế này') + '</p>',
      '<p>Tập chân trước chuyến đi một tháng: ngồi tựa tường, bước lunge, đứng một chân. Mỗi thứ ba lượt, tuần ba buổi. Đùi khỏe thì chiều ngày đầu bạn vẫn điều khiển được ván.</p>',
      '<p>Nhiều ca chấn thương xảy ra vào buổi chiều, khi chân mỏi và tuyết đóng băng lại. Quy tắc của dân lâu năm: đừng bao giờ nói “một lượt cuối nữa thôi”. Khi thấy mình muốn nói câu đó là đã nên nghỉ.</p>'
    ] },
    luatnui: { title: 'Luật trên dốc', t: [
      '<ul><li>Người ở <b>phía dưới được ưu tiên</b>. Mình từ trên xuống thì mình phải tránh.</li><li>Dừng ở <b>mép</b> đường, đừng dừng giữa, đừng dừng chỗ khuất.</li><li>Luôn đi chậm đủ để dừng kịp.</li><li>Đội mũ.</li></ul><p>' + C('truot', 'Cách giảm tốc') + '</p>',
      '<p>Màu dốc: xanh lá hoặc xanh dương là dễ, đỏ là vừa, đen là khó; ở Mỹ là vòng tròn xanh, vuông xanh, kim cương đen. Mỗi khu tự xếp màu, nên “đỏ” nơi này có thể bằng “đen” nơi kia.</p>',
      '<p>Ra ngoài đường đã san là chuyện khác hẳn: ở đó có <b>tuyết lở</b>. Cần máy phát tín hiệu, xẻng, que dò, người biết dùng, và bản tin tuyết lở của ngày hôm đó. Bị vùi quá khoảng mười lăm phút, cơ hội sống giảm rất nhanh.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cổng</b>: hai cọc phải đi qua.</li><li><b>Cạnh</b>: mép thép của ván.</li><li><b>Phanh mũi tên</b>: hai mũi ván chụm lại.</li></ul>',
      '<ul><li><b>Carving</b>: cua gọn, không trượt ngang.' + C('gon', 'Xem') + '</li><li><b>DNF</b>: không về đích.' + C('hut', 'Xem') + '</li><li><b>Bib</b>: số áo, cũng là thứ tự xuất phát.</li></ul>',
      '<ul><li><b>Sidecut</b>: đường thắt eo của ván.</li><li><b>Fall line</b>: đường nước chảy, hướng dốc nhất.</li><li><b>Tuck</b>: tư thế gập người như quả trứng để giảm sức cản gió.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem ở xứ nóng', icon: '📺', intro: 'Tôi chưa từng chạm vào tuyết. Ai cũng xuống núi như nhau.', order: ['noidung', 'cua', 'duong', 'haivan', 'luatnui', 'thu', 'thuatngu'],
      notes: { noidung: 'Nhìn vạch xanh đỏ ở các mốc giờ. Người giỏi hay kém nhau ở nửa dưới, khi đùi đã cháy.', cua: 'Bụi tuyết là phanh. Ít bụi là nhanh.' } },
    { id: 'nguoi-moi', name: 'Du khách lần đầu', icon: '🧳', intro: 'Vé máy bay mua rồi. Bốn ngày. Tôi còn chưa biết đi giày.', order: ['thu', 'luatnui', 'haivan', 'cua', 'noidung', 'duong', 'thuatngu'],
      notes: { thu: 'Ngày đầu thầy dạy, ngày hai tự tập, ngày ba nghỉ buổi chiều. Đừng để dành sức cho ảnh.', haivan: 'Có bốn ngày thì chọn ski. Snowboard hai ngày đầu chỉ có mông là được học.' } },
    { id: 'vdv', name: 'Tay đua', icon: '⛷️', intro: 'Tôi nhắm mắt vẫn thấy từng cổng. Bốn mươi ba cổng.', order: ['duong', 'cua', 'noidung', 'haivan', 'luatnui', 'thu', 'thuatngu'],
      notes: { duong: 'Nhìn trước hai cổng. Cổng trước mặt thì chân tự biết rồi.', cua: 'Ép cạnh sớm, nhả cạnh sớm. Giữ lâu là tự hãm mình.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Thế năng biến thành động năng, và tuyết thu thuế.', order: ['cua', 'duong', 'noidung', 'haivan', 'thu', 'luatnui', 'thuatngu'],
      notes: { cua: 'Ma sát dọc ván rất nhỏ, chừng vài phần trăm. Xoay ngang ra thì lớn gấp nhiều lần.', noidung: 'Ở đổ dốc, gió là kẻ thù lớn nhất. Vì vậy mới có tư thế quả trứng.' } },
    { id: 'cuu-ho', name: 'Đội tuần tra dốc', icon: '⛑️', intro: 'Tôi thuộc mặt những khúc cua hay có người nằm.', order: ['luatnui', 'thu', 'haivan', 'cua', 'duong', 'noidung', 'thuatngu'],
      notes: { luatnui: 'Đa số vụ va chạm: người ở trên nhanh hơn khả năng dừng của mình.', haivan: 'Snowboard: cổ tay. Ski: gối. Cả hai: đầu. Tôi nhìn ván là đoán được chỗ đau.' } }
  ],
  close: { title: 'Lời kết: trở lại Jeongseon', verb: 'xem', t: [
    '<p>Người quay phim lại gần, nói: “Cô thắng rồi”. Ledecká đáp: “Không đâu, chắc nhầm”. Một phần trăm giây, mười lần nhanh hơn một cái chớp mắt.' + C('led', '▸ Xem lại') + '</p>',
    '<p>Bạn đã biết cua gọn và cua trượt. Xem lại hai người về đích, rồi chạy lại cua trượt một lần: một cái phẩy ván như thế đã tốn hơn một phần trăm giây rất nhiều.' + C('truot', '▸ Cái giá của phanh') + C('led', '▸ Về đích') + '</p>',
    '<p>Một phần trăm giây nằm ở đâu? Ở khắp nơi, nên không ở đâu cả. Đổi ngọn gió, đổi hạt tuyết là đổi người thắng. Điều Ledecká thật sự làm được là tới gần đến mức một ngọn gió có thể chọn mình.' + C('sg', '▸ Một lượt super-G') + '</p>'
  ], challenge: [
    '<p>Ngồi tựa lưng vào tường, đùi song song mặt đất, đúng 1 phút 21 giây. Đó là đùi của tay đua super-G, trừ đi phần rung lắc.</p>',
    '<p>Xem một lượt slalom với tiếng tắt, đếm số lần tuyết phun mạnh. Đoán người ấy nhanh hay chậm hơn người trước.</p>',
    '<p>Lấy bảng giờ từng chặng của một cuộc thi. Người thắng đứng đầu bao nhiêu chặng?</p>'
  ] },
  warn: '<p><b>An toàn trên tuyết</b></p><ul><li>Mũ bảo hiểm luôn đội. Chỉnh khóa ván ở cửa hàng theo cân nặng thật, đừng khai bớt.</li><li>Nghe “bụp” trong gối, gối sưng nhanh: dừng, không cố trượt xuống, gọi đội tuần tra.</li><li>Đập đầu mà choáng: nghỉ hẳn ngày đó, đi khám nếu nôn, lơ mơ, nhức đầu tăng.</li><li>Ngón tay, tai trắng bệch, mất cảm giác: vào nhà, ủ ấm từ từ, không chà tuyết. Mua bảo hiểm có ghi rõ trượt tuyết.</li></ul>',
  next: [
    ['Nhảy tuyết: bay hai trăm mét', 'Vì sao họ dạng ván thành chữ V.'],
    ['Trượt tuyết băng đồng', 'Môn sức bền nặng nhất mùa đông.'],
    ['Chuyến trượt tuyết đầu tiên từ Việt Nam', 'Chuẩn bị gì, tập gì, chi gì.']
  ]
};
window.GUIDE.deep = {
  cua: [
    ['Cơ chế: nặng gấp mấy lần ở đáy cua', '<div class="calc">Gia tốc hướng tâm: a = v² ÷ r.<br>Super-G 90 km/h (25 m/s), cua bán kính 45 m: a = 625 ÷ 45 ≈ 13,9 m/s² ≈ 1,4 g.<br>Gộp với trọng lực: √(1² + 1,4²) ≈ 1,7 lần trọng lượng, dồn phần lớn lên chân ngoài.</div><p>Bán kính là ví dụ. Mặt tuyết gồ ghề làm đỉnh lực cao hơn nhiều.</p>']
  ],
  noidung: [
    ['Số liệu: bốn nội dung', '<table class="mini"><tr><th></th><th>Tốc độ thường gặp</th><th>Thời gian một lượt</th><th>Số lượt</th></tr><tr><td>Slalom</td><td>40 – 60 km/h</td><td>~50 s</td><td>2</td></tr><tr><td>Khổng lồ</td><td>60 – 80 km/h</td><td>~70 s</td><td>2</td></tr><tr><td>Super-G</td><td>80 – 110 km/h</td><td>~80 s</td><td>1</td></tr><tr><td>Đổ dốc</td><td>90 – 140 km/h</td><td>~100 – 150 s</td><td>1</td></tr></table>'],
    ['Lịch sử: chuyện đôi ván của Ledecká', '<p>Báo chí kể rằng cô thắng bằng đôi ván mượn của ngôi sao Mỹ Mikaela Shiffrin. Chuyện ấy hay đến mức được lặp lại khắp nơi, nhưng phía Shiffrin nói không đúng như vậy. Bài này kể lại để bạn biết: một chuyện hay chưa chắc là chuyện thật.</p>']
  ],
  luatnui: [
    ['Tranh luận: mũ có làm người ta liều hơn?', '<p class="debate"><b>Phía ngờ vực:</b> đội mũ thấy an toàn nên trượt nhanh hơn, và mũ không cứu được cú đâm vào cây ở 60 km/h. <b>Phía ủng hộ:</b> tổng hợp nhiều nghiên cứu (Russell, CMAJ 2010) thấy người đội mũ ít chấn thương đầu hơn khoảng 35%, không thấy tăng chấn thương cổ. Đội mũ và đi chậm lại, làm được cả hai.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là các nước quanh dãy Alps: <b>Áo, Thụy Sĩ, Ý, Pháp</b>; rồi Na Uy, Thụy Điển, Mỹ. Châu Á: Nhật, Hàn Quốc, Trung Quốc có nhiều khu trượt, là chỗ người Việt hay tới.</p><p>Việt Nam chưa có dốc tuyết ngoài trời để tập, chỉ có khu tuyết trong nhà để làm quen.</p>',
    '<p>Mùa giải cúp thế giới chạy từ cuối tháng 10 tới tháng 3, gần như tuần nào cũng có. Chặng nên xem một lần trong đời: Kitzbühel ở Áo, tháng 1, đường đổ dốc đáng sợ nhất, cả thị trấn xuống đường.</p>',
    '<p>Mùa đông ấm lên làm đảo lộn môn này: khu trượt ở thấp phải bơm tuyết nhân tạo hoặc đóng cửa. Trung Quốc đi đường khác, xây những dốc tuyết trong nhà lớn nhất thế giới ở Thượng Hải, Quảng Châu, nơi học sinh tập quanh năm.</p>'
  ],
  events: [
    ['Hahnenkamm, cúp thế giới', 'cuối tháng 1 hằng năm', 'Kitzbühel, Áo', 'đài có bản quyền; đoạn hay trên YouTube của FIS'],
    ['Vô địch thế giới đổ dốc', '1–14/2/2027', 'Crans-Montana, Thụy Sĩ', 'đài có bản quyền; YouTube của FIS'],
    ['Vô địch thế giới snowboard và freestyle', '6–21/3/2027', 'Montafon, Áo', 'đài có bản quyền; YouTube của FIS'],
    ['Olympic mùa đông', 'năm 2030', 'dãy Alps thuộc Pháp', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
