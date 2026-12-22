/* Nội dung bài "Vật cho người mới: giữ lưng khỏi thảm" – khung ở js/guide.js, minh họa ở stage-vat.js
   Viết 22/12/2026. Luật rút gọn theo Liên đoàn Vật thế giới (UWW). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'vat-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: đôi giày ở giữa thảm', t: [
    '<p>Paris, tối 6/8/2024. Mijaín López, 41 tuổi, người Cuba, vừa thắng chung kết vật cổ điển hạng 130 kg với tỉ số <b>6 – 0</b>. Ông cúi xuống, tháo giày, đặt giữa thảm, rồi đi chân không ra ngoài.</p><p>Người trong nghề hiểu ngay: ông giải nghệ.' + C('giay', 'Xem lại') + '</p>',
    '<p>Đó là tấm huy chương vàng thứ <b>năm</b> liên tiếp của ông ở cùng một nội dung: 2008, 2012, 2016, 2020, 2024. Chưa vận động viên Olympic nào làm được điều đó. Đối thủ hôm ấy, Yasmani Acosta, cũng là người Cuba, sang Chile để tìm cơ hội vì ở nhà đã có López.' + C('giay', 'Năm tấm vàng') + '</p>',
    '<p>Ở Paris, ông thắng bốn trận, tổng cộng để mất đúng hai điểm. Môn này không cho ai đấm, đá hay siết cổ. Tất cả xoay quanh một câu hỏi: <b>lưng ai chạm thảm trước</b>. Bài này đi từ câu hỏi ấy.' + C('vai', 'Hai vai chạm thảm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không có gì để giấu', t: [
    '<p>Không găng, không áo để nắm, không vũ khí. Hai người, một tấm thảm tròn. Đây có lẽ là môn thể thao cổ nhất còn được thi đấu, và trẻ con ở đâu cũng tự biết chơi.' + C('chan', 'Ôm chân') + '</p>',
    '<p>Một cú ném bổng năm điểm là khoảnh khắc lạ: người ném phải <b>tự ngã ngửa trước</b> thì mới ném được người kia.' + C('quat', 'Ném bổng') + '</p>',
    '<p>Đô vật nói về “cảm giác tay”: chạm vào người đối thủ là biết sức họ đang dồn về đâu. Mắt đến sau. Vì thế người khiếm thị cũng vật được, chỉ cần một điều chỉnh nhỏ: hai bên chạm tay nhau trước khi bắt đầu.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Hai hiệp, mỗi hiệp <b>3 phút</b>, nghỉ 30 giây.</li><li>Ghim được <b>hai vai</b> đối thủ xuống thảm: thắng ngay.' + C('vai', 'Xem') + '</li><li>Không ghim được thì tính điểm.</li><li>Hơn quá xa thì trọng tài dừng trận.</li></ol>',
      '<ul><li>Vật tự do hơn đủ <b>10 điểm</b> là dừng.' + C('tudo', 'Tự do') + '</li><li>Vật cổ điển hơn đủ <b>8 điểm</b> là dừng.' + C('codien', 'Cổ điển') + '</li><li>Hòa điểm: xét ai có đòn lớn hơn, ai ít bị phạt hơn, rồi ai ghi điểm sau cùng.</li></ul>',
      '<p>Ghi điểm sau cùng thắng khi hòa là luật rất hay: người đang hòa mà bất lợi luôn biết mình phải tấn công. Huấn luyện viên còn có quyền xin xem lại băng hình. Xin sai thì đối thủ được 1 điểm.</p>'
    ] },
    kieu: { title: 'Hai kiểu vật, một khác biệt', t: [
      '<p><b>Vật tự do</b> được dùng cả tay lẫn chân.' + C('tudo', 'Tự do') + ' <b>Vật cổ điển</b> cấm nắm dưới thắt lưng.' + C('codien', 'Cổ điển') + '</p><p>Thử chọn cổ điển rồi bấm' + C('chan', 'Ôm chân') + ' xem sao.</p>',
      '<p>Vì cấm chân, vật cổ điển có nhiều cú <b>ném bổng</b> hơn: không ôm chân được thì phải bốc cả người lên.' + C('quat', 'Ném bổng') + ' Vật tự do thì nhanh, thấp, giống rình mồi.</p><p>Ở Olympic, nam thi cả hai kiểu, nữ chỉ thi tự do.</p>',
      '<p>Tên “cổ điển” hay “Hy Lạp – La Mã” là do người Pháp thế kỷ 19 đặt cho sang. Vật thời Hy Lạp cổ khác hẳn, có lẽ gần với vật tự do hơn. Còn vật dân tộc Việt Nam giống vật tự do ở chỗ được bốc chân, nhưng thắng bằng “lấm lưng trắng bụng” hoặc nhấc bổng đối thủ.</p>'
    ] },
    diem: { title: 'Mỗi đòn giá bao nhiêu', t: [
      '<ul><li>Đẩy ra ngoài: <b>1 điểm</b>.' + C('bien', 'Xem') + '</li><li>Quật ngã rồi ở trên: <b>2 điểm</b>.' + C('chan', 'Xem') + '</li><li>Lăn cho lưng đối thủ quay về thảm: <b>2 điểm</b>.' + C('lan', 'Xem') + '</li><li>Ném bổng: <b>4 hoặc 5 điểm</b>.' + C('quat', 'Xem') + '</li></ul>',
      '<p>Để ý đòn lăn. Một lần 2 điểm, nhưng khóa được rồi thì lăn hai, ba vòng liền. Rất nhiều trận đang 2 – 0 thành 10 – 0 trong mười giây.' + C('lan', 'Lăn') + '</p><p>Người bị ở dưới mà lật ngược lên trên được 1 điểm.</p>',
      '<p>Bốn điểm hay năm điểm tùy đường bay: chân đối thủ rời thảm và vẽ một cung lớn thì năm, thấp hơn mà rơi thẳng vào thế nguy hiểm thì bốn. “Thế nguy hiểm” nghĩa là lưng nghiêng về phía thảm quá góc vuông. Cả bảng điểm của môn vật là một thước đo xem cái lưng gần thảm tới đâu.</p>'
    ] },
    luoi: { title: 'Ôm nhau mãi thì sao?', t: [
      '<p>Không ai được đứng ôm để giữ điểm. Trọng tài nhắc người <b>thụ động</b>, nhắc rồi thì phạt.</p>',
      '<p>Ở vật tự do, người bị nhắc có 30 giây phải ghi được điểm, không thì đối thủ được 1. Ở vật cổ điển, đối thủ được 1 điểm và được chọn đánh tiếp dưới đất, người bị phạt nằm sấp chịu trận.' + C('lan', 'Thế nằm sấp') + '</p>',
      '<p>Nhiều trận cổ điển đỉnh cao được quyết định bởi đúng một lần nằm sấp ấy. Người giỏi phòng thủ dạt hai tay, dán hông xuống thảm và chịu đựng 30 giây dài nhất đời. Người giỏi tấn công chỉ cần một khóa bụng cho đúng.</p>'
    ] },
    ky: { title: 'Ba thứ đáng nhìn', t: [
      '<p>Nhìn <b>đầu và hai bàn tay</b>. Ai kéo được gáy đối thủ xuống trước thường tấn công trước.</p><p>Nhìn <b>hông</b>. Hông thấp hơn là đang có lợi.' + C('chan', 'Hông thấp') + '</p>',
      '<p>Nhìn <b>mép thảm</b>. Một điểm đẩy ra ngoài nghe nhỏ, nhưng ở vòng bán kết thì đó thường là cả trận.' + C('bien', 'Mép thảm') + ' Người bị dồn ra mép hay liều, và lúc liều là lúc ăn đòn lớn.</p>',
      '<p>Khi đối thủ lao vào ôm chân, cách đỡ cơ bản là <b>hất hai chân ra sau</b> và dồn hông xuống lưng họ (sprawl). Từ thế ấy có thể vòng ra sau lưng lấy 2 điểm. Nên một cú ôm chân hụt không phải là hòa, nó là món quà.</p>'
    ] },
    batdau: { title: 'Bắt đầu từ đâu', t: [
      '<p>Tìm lớp có <b>thảm thật</b> và thầy dạy ngã, dạy lăn trước. Giày vật cổ cao, đế mỏng; tháng đầu đi chân không cũng được.</p><p>Vật rất mệt. Buổi đầu ba phút là hết hơi, ai cũng vậy.</p>',
      '<ul><li>Tháng 1: ngã, lăn, thế đứng, di chuyển.</li><li>Tháng 2: ôm một chân, ôm hai chân, cách đỡ.' + C('chan', 'Ôm hai chân') + '</li><li>Tháng 3: vật nhẹ có thầy đứng cạnh, chia theo cân nặng.</li></ul><p>Đô vật thi đấu cân mỗi buổi sáng, nhưng người mới thì đừng ép cân.</p>',
      '<p>Hai chuyện sức khỏe hay bị bỏ qua. Một là <b>nấm da và nhiễm trùng da</b>: tắm ngay sau tập, lau thảm mỗi ngày, có vết lạ thì nghỉ. Hai là <b>tai súp lơ</b>: vành tai bị chà nhiều, tụ máu rồi biến dạng. Sưng tai thì đi khám sớm trong một, hai ngày, và lần sau đội bảo vệ tai.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Freestyle</b>: vật tự do.</li><li><b>Greco-Roman</b>: vật cổ điển.</li><li><b>Fall</b> (pin): ghim hai vai.' + C('vai', 'Xem') + '</li><li><b>Đô vật</b>: người chơi vật.</li></ul>',
      '<ul><li><b>Takedown</b>: quật ngã, 2 điểm.</li><li><b>Gut wrench</b>: khóa bụng lăn.' + C('lan', 'Xem') + '</li><li><b>Step-out</b>: ra ngoài thảm.' + C('bien', 'Xem') + '</li><li><b>Challenge</b>: xin xem lại băng hình.</li></ul>',
      '<ul><li><b>Technical superiority</b>: thắng vì chênh lệch điểm.</li><li><b>Par terre</b>: thế đánh dưới đất.</li><li><b>Repechage</b>: vòng vớt cho người đã thua nhà vào chung kết.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Hai người ôm nhau, trọng tài giơ ngón tay, bảng điểm nhảy. Tôi không hiểu gì hết.', order: ['luat', 'diem', 'kieu', 'ky', 'luoi', 'batdau', 'thuatngu'],
      notes: { diem: 'Chỉ cần nhìn cái lưng. Lưng ai quay về thảm thì người kia có điểm.', kieu: 'Thấy ai ôm chân thì đó là vật tự do. Xong.' } },
    { id: 'lang', name: 'Người làng vật', icon: '🥁', intro: 'Quê tôi có sới vật ngày xuân, có trống. Tôi muốn biết vật Olympic khác gì.', order: ['kieu', 'luat', 'diem', 'ky', 'luoi', 'batdau', 'thuatngu'],
      notes: { kieu: 'Bốc chân, sườn, gồng: nhiều miếng của sới làng dùng được ngay ở vật tự do.', luat: 'Ở làng, lấm lưng là hết. Ở đây hai vai phải chạm cùng lúc, và có đồng hồ.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Cháu nhà tôi khỏe, hiếu động, hay vật nhau với bạn ở sân trường.', order: ['batdau', 'luat', 'luoi', 'ky', 'diem', 'kieu', 'thuatngu'],
      notes: { batdau: 'Đừng để thầy ép cân trẻ đang lớn. Đó là câu hỏi đầu tiên tôi hỏi khi đi xem lớp.', luat: 'Không đấm đá, không siết cổ. Có luật thì đỡ hơn ở sân trường nhiều.' } },
    { id: 'chien-thuat', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi giữ quyền xem lại băng hình trong túi suốt sáu phút.', order: ['diem', 'luoi', 'ky', 'luat', 'kieu', 'batdau', 'thuatngu'],
      notes: { diem: 'Dẫn 6 – 0 ở cổ điển là còn đúng một đòn lăn nữa thì về sớm.', luoi: 'Bị nhắc thụ động khi đang hòa là tín hiệu phải đổi kế hoạch, ngay.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Tôi thấy hai khối lượng, một điểm tựa, và rất nhiều mô-men.', order: ['ky', 'diem', 'kieu', 'luat', 'luoi', 'batdau', 'thuatngu'],
      notes: { ky: 'Hông thấp hơn là điểm tựa nằm dưới trọng tâm đối phương. Còn lại là hình học.', kieu: 'Cấm chân thì phải nâng trọng tâm đối thủ lên. Vì thế cổ điển mới có những cú bay.' } }
  ],
  close: { title: 'Lời kết: trở lại đôi giày', verb: 'xem', t: [
    '<p>Giờ bạn biết con số 6 – 0 nói gì: đối thủ không một lần đưa được lưng López lại gần thảm.' + C('giay', '▸ Đôi giày') + '</p>',
    '<p>Trong chung kết ấy, Acosta mất cả trận tìm một chỗ nắm mà không thấy. Sau trận hai người ôm nhau, rồi López mới đi tháo giày. Acosta gọi ông là huyền thoại.' + C('codien', '▸ Vật cổ điển') + '</p>',
    '<p>Đôi giày để lại không phải để khoe. Nó nói rằng thảm này từ nay thuộc về người khác. Ở sới vật làng, người giữ giải năm trước cũng phải ra sới chờ người đến thách. Hai nơi cách nhau nửa vòng trái đất, cùng một ý.' + C('vai', '▸ Hai vai') + '</p>'
  ], challenge: [
    '<p>Trên hình, chọn vật cổ điển rồi tìm cách thắng sớm (hơn đủ 8 điểm) với ít đòn nhất.</p>',
    '<p>Xem một trận trên YouTube, tắt tiếng, tự hô điểm trước khi bảng nhảy. Đúng năm lần trong mười là khá.</p>',
    '<p>Xem hai trận cùng hạng cân, một tự do, một cổ điển. Đếm số lần hai người rời thảm. Kiểu nào bay nhiều hơn, và vì sao?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không ném bổng nhau khi chưa có thầy và thảm dày. Đau cổ, tê tay chân sau khi ngã: nằm yên, gọi 115.</li><li>Không ép cân bằng cách nhịn nước. Trẻ đang lớn thì không ép cân.</li><li>Có vết loét, mẩn đỏ trên da: nghỉ tập cho tới khi được khám.</li></ul>',
  next: [
    ['Vật dân tộc Việt Nam', 'Sới, trống, keo vật và giải ngày xuân.'],
    ['Tập cổ khỏe cho người chơi đối kháng', 'Bài tập nhỏ, tác dụng lớn.'],
    ['Judo và vật khác nhau ở đâu', 'Có áo và không có áo.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Số liệu: bảng điểm rút gọn', '<table class="mini"><tr><th>Tình huống</th><th>Điểm</th></tr><tr><td>Đối thủ bước ra ngoài, phạt thụ động</td><td>1</td></tr><tr><td>Lật ngược thế từ dưới lên trên</td><td>1</td></tr><tr><td>Quật ngã, ở trên và kiểm soát</td><td>2</td></tr><tr><td>Đưa lưng đối thủ quay về thảm (lăn)</td><td>2</td></tr><tr><td>Quật thẳng vào thế nguy hiểm</td><td>4</td></tr><tr><td>Ném bổng đường bay lớn</td><td>5</td></tr></table>']
  ],
  ky: [
    ['Cơ chế: vì sao hông thấp thì thắng', '<div class="calc">Hai người 80 kg xô nhau với lực ngang F = 300 N.<br>Người A đẩy ở độ cao 1,1 m, người B ở 0,8 m.<br>Mô-men làm A ngửa ra sau quanh gót: 300 × 1,1 = 330 N·m; làm B ngửa: 300 × 0,8 = 240 N·m.</div><p>Cùng một lực, người cao hơn bị lật nhiều hơn chừng 40%. Số đo là ví dụ giả định.</p>']
  ],
  kieu: [
    ['Lịch sử: suýt bị loại khỏi Olympic', '<p>Tháng 2/2013, ban điều hành Ủy ban Olympic quốc tế đề nghị bỏ môn vật khỏi các môn cốt lõi từ năm 2020. Vật có mặt ở Olympic hiện đại từ 1896 và ở Olympic cổ đại từ trước đó rất lâu. Liên đoàn thay chủ tịch, đổi luật cho dễ hiểu hơn, thêm hạng cân cho nữ. Tháng 9 cùng năm, vật được bỏ phiếu cho trở lại.</p>'],
    ['Tranh luận: có nên giữ cả hai kiểu?', '<p class="debate"><b>Phía muốn giữ:</b> hai kiểu là hai nghệ thuật khác nhau, bỏ cổ điển là mất những cú ném đẹp nhất. <b>Phía muốn đổi:</b> khán giả khó phân biệt, và cổ điển không có nội dung nữ nên khó cân bằng nam nữ. Tới Los Angeles 2028, cả hai vẫn còn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Vật tự do mạnh nhất ở vùng Kavkaz của Nga, <b>Iran, Mỹ, Nhật Bản</b> (nhất là nữ), Gruzia, Azerbaijan, Ấn Độ. Vật cổ điển có thêm Cuba, Thổ Nhĩ Kỳ, Hungary.</p><p>Ở <b>Việt Nam</b>, vật có gốc rất sâu ở các hội xuân miền Bắc. Tại SEA Games 33 cuối năm 2025, đội vật Việt Nam giành <b>10 huy chương vàng</b>.</p>',
    '<p>Ở Iran, đô vật được mến như cầu thủ bóng đá ở nơi khác. Ở Mỹ, vật là môn thi đấu của trường học, nhà thi đấu đại học kín chỗ. Ở Nhật, Yoshida Saori và Icho Kaori đưa vật nữ thành chuyện cả nước biết; Icho có bốn huy chương vàng Olympic liên tiếp.</p>',
    '<p>Tin buồn cho người hâm mộ Việt Nam: SEA Games 34 ở Malaysia năm 2027 đã rút môn vật khỏi chương trình, theo danh sách công bố cuối năm 2026. Muốn xem đô vật Việt Nam, hãy tìm giải trong nước và giải châu Á.</p>'
  ],
  events: [
    ['Vô địch thế giới', '11–19/9/2027', 'Las Vegas, Mỹ', 'UWW+ (trang của liên đoàn); đoạn hay trên YouTube'],
    ['Vô địch châu Á', 'mùa xuân hằng năm', 'xem lịch UWW', 'UWW+'],
    ['Hội vật đầu xuân', 'tháng Giêng âm lịch', 'nhiều làng ở Bắc Ninh, Hà Nội, Nam Định, Huế', 'đến tận sới, đứng sát dây'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · tự do nam, tự do nữ, cổ điển nam', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
