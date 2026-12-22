/* Nội dung bài "Kéo co cho người mới" – khung ở js/guide.js, minh họa ở stage-keo-co.js
   Viết 22/12/2026. SEA Games 33 theo Thể thao & Văn hóa, Kênh 14, Wikipedia; luật theo TWIF 2025; di sản theo Báo Văn hóa; Olympic 1908 theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'keo-co-cho-nguoi-moi',
  tiers: ['Làm quen', 'Kéo có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: luật sư, sinh viên và một bác sĩ trẻ', t: [
    '<p>Bangkok, 16/12/2025. Lần đầu tiên kéo co có mặt ở SEA Games. Đội Việt Nam có người là luật sư, người là nhân viên văn phòng, có sinh viên, có một bác sĩ trẻ. Ban ngày đi làm, tối đi tập, hơn một năm trời.</p><p>Chung kết hỗn hợp, bốn nam bốn nữ, gặp chủ nhà Thái Lan. Thắng <b>2 – 1</b>.' + C('bangkok', 'Xem lại ba lượt') + '</p>',
    '<p>Cùng ngày, tám cô gái Việt Nam cũng vào chung kết với Thái Lan. Thắng trước một lượt, rồi thua hai. Kéo xong, cả hai đội nằm vật ra thảm, không ai đứng dậy nổi. Người thắng cũng vậy.' + C('giu30', 'Ba mươi giây giữ dây') + '</p>',
    '<p>Kéo co ở kỳ ấy là môn biểu diễn, huy chương không tính vào bảng tổng. Họ biết điều đó từ trước. Bài này kể vì sao một trò ai cũng từng chơi lại có người dành cả năm để tập, và vì sao kéo khỏe chưa chắc thắng.' + C('dungthang', 'Khỏe mà thua') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: sợi dây đứng yên', t: [
    '<p>Khoảnh khắc hay nhất của kéo co là lúc sợi dây <b>không nhúc nhích</b>. Mười sáu người ngả hết mình về hai phía, mặt đỏ, và lá cờ ở giữa đứng im.' + C('giu30', 'Xem') + '</p>',
    '<p>Nhìn thì tưởng không có gì xảy ra. Thật ra ai cũng đang làm hết sức chỉ để giữ nguyên chỗ cũ. Rồi một gót chân trượt đi một phân, và mọi thứ đổ theo.</p>',
    '<p>Không có ngôi sao trong môn này. Người thứ năm trong hàng làm đúng hệt việc của người thứ hai. Đội kéo hay là đội mà bạn không chỉ ra được ai giỏi nhất.' + C('deunhip', 'Tám người, một lực') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: hai lượt thắng', t: [
      '<ul><li>Mỗi đội <b>8 người</b>, thi theo tổng cân nặng của cả đội.</li><li>Kéo đối thủ đi đủ <b>4 mét</b> là thắng một lượt (sân ngoài trời).</li><li>Thắng hai trong ba lượt là thắng trận. Sau mỗi lượt đổi sân.</li></ul><p>' + C('thaplung', 'Xem một lượt') + '</p>',
      '<p>Trọng tài ra lệnh bốn nhịp: cầm dây, căng dây, giữ yên, <b>kéo</b>. Trong nhà thì dấu giữa dây chỉ cần qua vạch bên của mình, nên trận nhanh hơn.</p><p>Lỗi hay gặp: <b>ngồi</b> xuống đất, ngồi lên chân mình, khóa dây, trèo tay trên dây, chống tay xuống sân.' + C('ngoiloi', 'Ngồi là lỗi') + '</p>',
      '<p>Hai lần cảnh cáo trong một lượt là mất lượt ấy. Dây dài ít nhất 33,5 mét, chu vi 100 – 125 mm, không được thắt nút hay làm quai. Chỉ người cuối hàng, gọi là <b>mỏ neo</b>, được vắt dây chéo qua lưng và lên vai.</p>'
    ] },
    dang: { title: 'Dáng: ngả người, thẳng lưng', t: [
      '<p>Đừng kéo bằng tay. Tay chỉ là cái móc. Hãy <b>ngả cả người ra sau</b>, chân đạp xuống đất, lưng thẳng.' + C('thaplung', 'Ngả đúng') + C('dungthang', 'Đứng thẳng') + '</p>',
      '<ol><li>Hai tay sát nhau, lòng bàn tay ngửa lên, dây kẹp sát sườn.</li><li>Tay gần như duỗi thẳng.</li><li>Hông không gập. Từ vai tới gót là một đường.</li><li>Bước những bước rất ngắn, gót bám trước.</li></ol>',
      '<p>Người gập hông như đang ngồi ghế thì lưng dưới chịu hết lực, và mông sắp chạm đất, tức là sắp phạm lỗi. Muốn thấp thì hạ bằng cách <b>nghiêng</b>, đừng hạ bằng cách gập.' + C('ngoiloi', 'Gập rồi ngồi') + '</p>'
    ] },
    dat: { title: 'Sự thật: bạn thi với mặt đất', t: [
      '<p>Hai đầu một sợi dây căng luôn chịu lực gần bằng nhau. Vậy ai thắng? Đội nào <b>bám đất</b> tốt hơn. Kéo co thật ra là cuộc thi đẩy trái đất bằng chân.' + C('thaplung', 'Nhìn bàn chân') + '</p>',
      '<p>Vì thế trước khi nghĩ tới bắp tay, hãy nhìn đế giày. Giày cao su sạch trên sàn khô thắng giày trơn, dù người mang nó nhẹ hơn.</p>',
      '<p>Bám đất phụ thuộc hai thứ: đế giày với mặt sân, và trọng lượng đè xuống. Vì vậy người ta chia hạng theo tổng cân. Còn góc ngả quyết định bạn <b>dùng được bao nhiêu</b> phần bám ấy. Đứng thẳng, bạn bị nhổ khỏi chỗ trước khi chân kịp trượt.' + C('dungthang', 'Bị nhổ') + '</p>'
    ] },
    nhip: { title: 'Nhịp: tám người thành một', t: [
      '<p>Đội mới hay giật mạnh ai nấy giật. Tám cú giật lệch nhau thì đối thủ chỉ phải đỡ từng cú một.' + C('lechnhip', 'Lệch nhịp') + C('deunhip', 'Đều nhịp') + '</p>',
      '<p>Cần một người hô. Hô ngắn, đều, cả đội <b>bước</b> theo tiếng hô chứ đừng giật tay theo. Người hô hay đứng ngoài hàng, nhìn được chân hai đội.</p>',
      '<p>Đội tuyển Việt Nam ở Bangkok có một lối đánh rõ ràng: giữ chắc khoảng ba mươi giây đầu cho đối thủ mỏi, rồi mới dồn lực. Khi cả đội kia vừa đổi hơi thở là lúc dây đi.' + C('giu30', 'Giữ rồi mới kéo') + '</p>'
    ] },
    vietnam: { title: 'Kéo co làng: ngồi mà kéo', t: [
      '<p>Ở Long Biên, Hà Nội, hội đền Trấn Vũ có lối kéo co <b>ngồi</b>. Hai đội ngồi bệt dưới đất, chân co chân duỗi, sợi dây song luồn qua lỗ một cột gỗ.' + C('keongoi', 'Xem') + '</p>',
      '<p>Ngày 2/12/2015, UNESCO ghi danh nghi lễ và trò chơi kéo co là di sản của nhân loại, hồ sơ chung của Việt Nam, Campuchia, Hàn Quốc và Philippines. Việt Nam còn có kéo song ở Hương Canh, kéo mỏ, kéo co ở làng Hữu Chấp, và nhiều lối kéo của người Tày, Giáy, Thái.</p>',
      '<p>Nhiều hội làng, thắng thua có ý riêng: người ta kéo để cầu mưa thuận gió hòa, có nơi sắp trước để bên tượng trưng cho mùa màng phải thắng. Dây bằng song, mây, tre hoặc cây rừng. Cùng một sợi dây, có chỗ là cuộc thi, có chỗ là lời khấn.' + C('keongoi', 'Xem lại') + '</p>'
    ] },
    batdau: { title: 'Tổ chức một trận vui mà an toàn', t: [
      '<ul><li>Dây to, mềm, dài, cầm vừa tay. Đừng dùng dây phơi hay dây dù nhỏ.</li><li><b>Không quấn dây vào tay, vào người.</b></li><li>Xếp hai đội ngang cân, đừng xếp ngang số người.</li><li>Dọn sạch sỏi đá phía sau mỗi đội.</li></ul>',
      '<p>Hôm trước ngày hội thể thao công ty, tập đúng một thứ trong mười lăm phút: cả đội cùng ngả, giữ yên hai mươi giây, rồi cùng bước ba bước. Đội nào tập trước mười lăm phút thường thắng đội chưa tập.' + C('deunhip', 'Bài tập') + '</p>',
      '<p>Muốn tập nghiêm túc: kéo xà, giữ người treo, gánh đùi, và tập với một vật nặng buộc ròng rọc. Cơ quan trọng nhất là những cơ <b>giữ yên</b>: cẳng tay, lưng, mông. Lượt kéo trong nhà có khi dài hơn một phút, và cả phút ấy là một cái plank có người giằng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lượt</b>: một lần kéo từ lệnh tới lúc dây qua vạch.</li><li><b>Mỏ neo</b>: người cuối hàng.</li><li><b>Dấu giữa</b>: băng màu hoặc lá cờ ở giữa dây.</li></ul>',
      '<ul><li><b>Khóa dây</b>: cầm sao cho dây không trượt tự do, là lỗi.</li><li><b>Hạng cân</b>: tổng cân cả đội, như 600 kg nam, 560 kg hỗn hợp ở SEA Games 33.</li><li><b>Người hô</b>: huấn luyện viên đứng bên, ra nhịp.</li></ul>',
      '<ul><li><b>TWIF</b>: liên đoàn kéo co quốc tế.</li><li><b>Giữ dây</b>: đứng yên chịu lực để đối thủ tốn hơi.' + C('giu30', 'Xem') + '</li><li><b>Trèo dây</b>: hai tay thay nhau nắm lần lên, là lỗi.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'cong-ty', name: 'Người tổ chức hội thao', icon: '📣', intro: 'Sếp bảo có kéo co. Tôi lo dây đứt hơn lo đội thua.', order: ['batdau', 'luat', 'dang', 'nhip', 'dat', 'vietnam', 'thuatngu'],
      notes: { batdau: 'Mua dây tử tế. Khoản này đừng tiết kiệm.', luat: 'Đội cơ quan đấu nhau cứ kéo qua 2 mét là đủ vui, khỏi cần 4.' } },
    { id: 'mo-neo', name: 'Người đứng cuối', icon: '⚓', intro: 'Tôi không thấy đối thủ. Tôi chỉ thấy bảy cái lưng.', order: ['dang', 'dat', 'nhip', 'luat', 'batdau', 'vietnam', 'thuatngu'],
      notes: { dang: 'Thấp nhất hàng là tôi. Tôi trượt thì cả đội trượt.', nhip: 'Tôi nghe tiếng hô qua sợi dây trước khi nghe bằng tai.' } },
    { id: 'co-giao', name: 'Cô giáo thể dục', icon: '👩‍🏫', intro: 'Lớp tôi ba mươi đứa, đứa nào cũng muốn đứng đầu.', order: ['dang', 'batdau', 'nhip', 'dat', 'luat', 'vietnam', 'thuatngu'],
      notes: { batdau: 'Nhắc trước khi phát dây: không quấn vào tay. Nhắc lại lần nữa.', dat: 'Cho hai đội đổi giày với nhau rồi kéo lại. Các em nhớ bài ấy lâu lắm.' } },
    { id: 'lang', name: 'Người làng có hội', icon: '🏮', intro: 'Ông tôi kéo, bố tôi kéo. Tôi ở xa, đến ngày thì về.', order: ['vietnam', 'dang', 'nhip', 'luat', 'dat', 'batdau', 'thuatngu'],
      notes: { vietnam: 'Ở làng, trước khi kéo phải lễ. Thắng rồi cũng lễ.', luat: 'Luật quốc tế cấm ngồi. Luật làng tôi bắt ngồi. Cả hai đều đúng.' } },
    { id: 'khan-gia', name: 'Người xem', icon: '📺', intro: 'Hai mươi giây không ai nhúc nhích. Vậy mà tôi nín thở.', order: ['luat', 'nhip', 'dat', 'dang', 'vietnam', 'batdau', 'thuatngu'],
      notes: { nhip: 'Nhìn chân người thứ tư, thứ năm. Dây sắp đi về phía nào, chân họ báo trước.', dat: 'Đội đứng cao dần lên là đội sắp thua.' } }
  ],
  close: { title: 'Lời kết: trở lại Bangkok', verb: 'kéo', t: [
    '<p>Tấm huy chương vàng ấy không nằm trong bảng tổng sắp. Hôm sau, người luật sư lại đi làm, người sinh viên lại đi học.' + C('bangkok', '▸ Xem lại ba lượt') + '</p>',
    '<p>Giờ bạn biết họ thắng nhờ đâu: thấp hơn, đều hơn, và chịu đứng yên lâu hơn. Không điều nào trong ba điều ấy cần một bắp tay to.' + C('giu30', '▸ Giữ ba mươi giây') + '</p>',
    '<p>Có nhiều việc trong đời giống sợi dây lúc đứng im. Nhìn từ ngoài thì chẳng thấy gì tiến lên. Chỉ người đang ngả mình ở trong hàng mới biết, giữ được nguyên chỗ này đã là tất cả sức mình.' + C('deunhip', '▸ Tám người, một lực') + '</p>'
  ], challenge: [
    '<p>Bấm “Đứng thẳng” rồi “Ngả thấp”. Nhìn hai cột lực ở dưới. Chênh nhau mấy lần?</p>',
    '<p>Nắm hai đầu một chiếc khăn với một người bạn, cùng ngả ra. Người nhẹ hơn tìm cách thắng mà không giật.</p>',
    '<p>Xem một trận trong nhà của giải thế giới. Bấm giờ quãng dây đứng yên lâu nhất. Đoán đội thắng ở giây thứ hai mươi.</p>'
  ] },
  warn: '<p><b>Sợi dây căng là thứ nguy hiểm</b></p><ul><li>Tuyệt đối không quấn dây quanh bàn tay, cổ tay, hông. Dây siết lại có thể gãy, đứt ngón.</li><li>Đừng kéo hàng trăm người bằng dây không rõ sức chịu. Dây đứt bật lại rất mạnh.</li><li>Thua thì buông theo lệnh, đừng đột ngột thả tay: đội kia sẽ ngã ngửa cả hàng.</li><li>Đau lưng, thoát vị đĩa đệm, thoát vị bẹn, tăng huyết áp chưa ổn, có thai: hôm nay làm người hô.</li></ul>',
  next: [
    ['Đẩy gậy: đi ngược lại sợi dây', 'Cũng hai người, cũng trọng tâm, mà đẩy thay vì kéo.'],
    ['Tay nắm khỏe trong sáu tuần', 'Treo xà, xách nước, vắt khăn.'],
    ['Đi hội kéo co ngồi', 'Tháng ba âm lịch, đền Trấn Vũ.']
  ]
};
window.GUIDE.deep = {
  dat: [
    ['Phép tính: ngả bao nhiêu thì kéo được bao nhiêu', '<div class="calc">lực kéo tối đa ≈ cân nặng × 0,9 × tan(góc ngả)<br>ngả 10° → 16% cân nặng · ngả 25° → 42% · ngả 40° → 76%</div><p>Đây là mô hình đơn giản: coi người như một thanh thẳng, trọng tâm và tay cầm cao gần bằng nhau. Bám đất cũng có giới hạn, trong hình chúng tôi giả định là 80% cân nặng. Đội 600 kg ngả 40° giữ được chừng 450 kg.</p>']
  ],
  luat: [
    ['Lịch sử: đôi giày cảnh sát năm 1908', '<p>Kéo co từng là môn Olympic, từ 1900 tới 1920. Ở London 1908, cảnh sát Liverpool mang ủng đi tuần ra kéo và thắng lượt đầu quá dễ. Đội Mỹ khiếu nại đôi ủng, bị bác, và bỏ cuộc. Chung kết: cảnh sát thành phố London thắng chính Liverpool. Cả ba huy chương về tay cảnh sát Anh.</p><p>Hơn trăm năm sau, luật quốc tế vẫn dành hẳn một mục cho gót giày.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở châu Âu (Thụy Sĩ, Hà Lan, Anh, Ireland), và ở châu Á có <b>Đài Bắc Trung Hoa</b>, nơi kéo co trong nhà là môn học đường.</p>',
    '<p>SEA Games 33 là lần đầu kéo co góp mặt, dưới dạng biểu diễn. Việt Nam có 1 vàng, 3 bạc, 1 đồng trong năm nội dung. SEA Games 34 tại Malaysia: chưa thấy kéo co trong những danh sách môn mà chúng tôi đọc được.</p>',
    '<p>Kéo co chia hai thế giới: ngoài trời trên cỏ, đinh gót cắm đất, một lượt có thể kéo dài nhiều phút; và trong nhà trên thảm cao su, nhanh, nghẹt thở. Đội tuyển Việt Nam từng sang Đài Bắc Trung Hoa tập trước SEA Games.</p>'
  ],
  events: [
    ['Hội đền Trấn Vũ', '3/3 âm lịch, tức 9/4/2027', 'Long Biên, Hà Nội', 'tới tận nơi, xem kéo co ngồi'],
    ['Vô địch thế giới ngoài trời', '23 – 26/9/2027', 'Caorle, Ý', 'kênh YouTube của TWIF; lịch chi tiết chưa công bố'],
    ['Hội khỏe Phù Đổng, hội thao địa phương', 'quanh năm', 'gần nhà bạn', 'xem miễn phí, có khi còn bị rủ vào kéo']
  ]
};
})();
