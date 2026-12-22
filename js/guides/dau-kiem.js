/* Nội dung bài "Đấu kiếm cho người mới: một giây dài nhất" – khung ở js/guide.js, minh họa ở stage-dau-kiem.js
   Viết 22/12/2026. Luật rút gọn theo Liên đoàn Đấu kiếm quốc tế (FIE). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'dau-kiem-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một giây ở London', t: [
    '<p>London, 30/7/2012, bán kết kiếm ba cạnh nữ. Shin A-lam của Hàn Quốc và Britta Heidemann của Đức hòa <b>5 – 5</b>. Hết giờ mà vẫn hòa thì Shin thắng. Đồng hồ còn <b>1 giây</b>.</p><p>Heidemann lao vào. Rồi lại lao vào. Đồng hồ vẫn báo 1 giây.' + C('giay', 'Một giây ấy') + '</p>',
    '<p>Đồng hồ hồi ấy chỉ hiện số nguyên. Có một lần nó bị bấm nhầm, trọng tài cho đặt lại về 1 giây. Heidemann chạm được, đèn sáng, 6 – 5. Shin ngồi xuống đường đấu và khóc. Theo luật, rời đi nghĩa là chấp nhận kết quả, nên cô ngồi lại <b>hơn 75 phút</b>.' + C('giay', 'Xem lại') + '</p>',
    '<p>Khiếu nại bị bác, cô thua luôn trận tranh huy chương đồng. Năm ngày sau, cô giành bạc đồng đội. Hơn một năm sau, đồng hồ đấu kiếm phải hiện phần lẻ của giây trong mười giây cuối. Đây là môn mà khoảng thời gian <b>nhỏ hơn cái chớp mắt</b> quyết định ai đúng.' + C('cung', 'Cùng chạm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cuộc trò chuyện bằng mũi thép', t: [
    '<p>Người ta gọi đấu kiếm là <b>cờ vua chạy bằng chân</b>. Một người hỏi bằng một bước tiến, người kia trả lời bằng một bước lùi. Câu hỏi thật đến sau vài câu hỏi giả.' + C('gat', 'Gạt và đánh trả') + '</p>',
    '<p>Môn này vẫn nói tiếng Pháp. Trọng tài hô <i>En garde, Prêts, Allez</i>. Đầu và cuối trận phải chào đối thủ, chào trọng tài. Không chào có thể bị phạt.</p>',
    '<p>Tiếng hét sau mỗi cú chạm không hẳn là dữ dội. Một phần là để nói với trọng tài: tôi tin điểm này của tôi. Người xem lâu năm nghe được sự khác nhau giữa tiếng hét chắc chắn và tiếng hét cầu may.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Đấu trên đường dài <b>14 m</b>, rộng chừng 1,5 – 2 m.</li><li>Vòng bảng: ai được <b>5</b> điểm trước, hoặc hết 3 phút.</li><li>Vòng loại trực tiếp: <b>15</b> điểm, ba hiệp 3 phút.</li><li>Kiếm nối điện. Chạm đúng chỗ thì đèn màu sáng.</li></ol>' + C('than', 'Chạm thân'),
      '<ul><li>Lùi cả hai chân qua vạch cuối đường đấu: đối thủ được 1 điểm.</li><li>Hòa khi hết giờ: thêm <b>1 phút</b>, ai chạm trước thắng. Trước đó máy bốc thăm một người được ưu tiên; hết phút mà vẫn hòa thì người ấy thắng.' + C('giay', 'Shin được ưu tiên') + '</li></ul>',
      '<p>Một phút không ai chạm được ai thì trọng tài dừng và phạt cả hai vì không chịu đánh: thẻ P vàng, thẻ P đỏ, rồi thẻ P đen thì người đang thua điểm bị xử thua. Luật này sinh ra vì có những trận kiếm ba cạnh hai bên đứng nhìn nhau gần hết giờ.</p>'
    ] },
    kiem: { title: 'Ba loại kiếm, ba bộ luật', t: [
      '<ul><li><b>Kiếm liễu</b> (foil): chỉ đâm, chỉ tính <b>thân</b>.' + C('lieu', 'Xem') + '</li><li><b>Kiếm ba cạnh</b> (épée): chỉ đâm, tính <b>cả người</b>.' + C('bacanh', 'Xem') + '</li><li><b>Kiếm chém</b> (sabre): đâm và chém, tính <b>từ hông lên</b>.' + C('chem', 'Xem') + '</li></ul>',
      '<p>Thử cùng một cú chạm' + C('dui', 'vào đùi') + ' với cả ba loại kiếm. Kiếm ba cạnh được điểm. Kiếm liễu sáng đèn trắng, trận dừng, không ai có điểm. Kiếm chém thì không đèn nào sáng, cứ thế đánh tiếp.</p>',
      '<p>Mỗi vùng tính điểm kể một nguồn gốc. Kiếm liễu là kiếm tập, nhắm vào chỗ chí mạng. Kiếm ba cạnh theo luật đấu tay đôi thời cũ: ai chảy máu trước thì thua, chảy ở đâu cũng được. Kiếm chém thường được kể là của kỵ binh, không chém ngựa nên chỉ tính từ hông lên; các nhà nghiên cứu còn ngờ câu chuyện này.</p>'
    ] },
    quyen: { title: 'Hai đèn cùng sáng, ai được điểm?', t: [
      '<p>Kiếm ba cạnh: <b>cả hai</b> được.' + C('bacanh', 'Chọn ba cạnh') + C('cung', 'Cùng chạm') + '</p><p>Kiếm liễu và kiếm chém: chỉ người có <b>quyền tấn công</b> được.' + C('lieu', 'Chọn kiếm liễu') + C('cung', 'Cùng chạm') + '</p>',
      '<p>Quyền tấn công thuộc về người <b>duỗi tay, đe dọa trước</b>. Người kia muốn giành lại thì phải gạt được kiếm đó, hoặc làm cho nó hụt.' + C('gat', 'Gạt') + ' Nên trong kiếm liễu, đâm bừa lúc đang bị đâm là vô ích, dù có trúng.</p>',
      '<p>Luật này khuyến khích hành xử như thể kiếm là thật: thấy mũi kiếm đang tới thì phải lo cho cái thân mình trước. Kiếm ba cạnh không cần luật ấy, vì ở đó cùng chạm là cùng mất, ai cũng tự biết sợ.</p>'
    ] },
    don: { title: 'Bốn động tác đủ để hiểu một trận', t: [
      '<ul><li><b>Xoạc chân</b> (lunge): duỗi tay trước, chân bật theo.' + C('than', 'Xem') + '</li><li><b>Gạt</b> (parry): dùng gốc kiếm đẩy mũi kiếm đối thủ.</li><li><b>Đánh trả</b> (riposte): đâm lại ngay.' + C('gat', 'Xem') + '</li><li><b>Tiến, lùi</b>: gần như toàn bộ thời gian còn lại.</li></ul>',
      '<p>Nhìn <b>bàn chân</b>, đừng nhìn mũi kiếm, vì mắt thường không theo kịp mũi kiếm. Ai làm chủ khoảng cách thì người ấy chọn được lúc đánh. Bước tiến ngắn dần thường là dấu hiệu sắp xoạc.</p>',
      '<p>Đòn giả chỉ có tác dụng nếu đối thủ tin. Người giỏi đánh thật hai lần vào cùng một chỗ để lần thứ ba làm giả. Vì thế điểm số đầu trận còn là một khoản đầu tư, có khi cố tình cho đối thủ thấy một thói quen.</p>'
    ] },
    xem: { title: 'Xem trên TV thế nào cho hiểu', t: [
      '<p>Người mới nên bắt đầu với <b>kiếm ba cạnh</b>: đèn ai sáng thì người đó có điểm, hết.' + C('bacanh', 'Ba cạnh') + '</p>',
      '<p>Kiếm chém nhanh nhất, nhiều pha chưa tới hai giây.' + C('chem', 'Kiếm chém') + ' Hãy xem trọng tài: hai tay họ kể lại câu chuyện, ai tấn công, ai gạt, ai được điểm. Đọc được tay trọng tài là đọc được môn này.</p>',
      '<p>Mỗi bên được xin xem lại băng hình. Để ý lúc nào họ xin: người có kinh nghiệm xin cả khi biết mình khó thắng, để lấy vài chục giây thở và cắt đà đối thủ.</p>'
    ] },
    batdau: { title: 'Buổi đầu cầm kiếm', t: [
      '<p>Đấu kiếm an toàn hơn vẻ ngoài: mũi kiếm tù, áo, găng, mặt nạ dày. Câu lạc bộ thường cho người mới <b>mượn đồ</b>. Đừng mua gì trong hai tháng đầu.</p><p>Mỏi nhất là đùi, không phải tay.</p>',
      '<ul><li>Tháng 1: thế đứng, tiến lùi, xoạc chân.</li><li>Tháng 2: gạt hai phía, đánh trả.' + C('gat', 'Gạt') + '</li><li>Tháng 3: đấu 5 điểm với bạn cùng lớp.</li></ul><p>Trẻ 8 – 10 tuổi học được. Người bốn mươi, năm mươi bắt đầu cũng không lạ: môn này thưởng cho cái đầu.</p>',
      '<p>Môn này lệch người: một chân luôn trước, một tay luôn làm. Hãy tập thêm bên kia. Chấn thương hay gặp là cổ chân, gối và cơ khép đùi. Khởi động háng và cổ chân kỹ trước khi xoạc.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Foil, épée, sabre</b>: kiếm liễu, ba cạnh, chém.</li><li><b>Piste</b>: đường đấu.</li><li><b>En garde</b>: vào thế.</li><li><b>Touché</b>: chạm.</li></ul>',
      '<ul><li><b>Lunge</b>: xoạc chân.' + C('dau', 'Đâm vào đầu') + '</li><li><b>Parry, riposte</b>: gạt, đánh trả.' + C('gat', 'Xem') + '</li><li><b>Right of way</b>: quyền tấn công.' + C('cung', 'Xem') + '</li></ul>',
      '<ul><li><b>Priority</b>: ưu tiên bốc thăm ở phút phụ.</li><li><b>Flèche</b>: lao cả người như mũi tên, bị cấm ở kiếm chém.</li><li><b>Remise</b>: đâm lại lần nữa mà không rút tay.' + C('tay', 'Chạm tay') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Hai người áo trắng nhích qua nhích lại, đèn sáng, cả hai cùng hét. Ai thắng vậy?', order: ['luat', 'kiem', 'xem', 'quyen', 'don', 'batdau', 'thuatngu'],
      notes: { xem: 'Bắt đầu với kiếm ba cạnh. Đèn không nói dối ở đó.', kiem: 'Nhìn áo là đoán được: áo bạc cả tay và mặt nạ là kiếm chém, chỉ có gi-lê bạc là kiếm liễu.' } },
    { id: 'choi-co', name: 'Người chơi cờ', icon: '♟️', intro: 'Người ta bảo môn này giống cờ. Tôi đến để kiểm tra lời quảng cáo đó.', order: ['don', 'quyen', 'kiem', 'luat', 'xem', 'batdau', 'thuatngu'],
      notes: { don: 'Đúng là giống cờ, chỉ khác là bạn có nửa giây cho mỗi nước.', quyen: 'Quyền tấn công chính là quyền tiên. Mất tiên thì phải đỡ trước đã.' } },
    { id: 'trong-tai', name: 'Trọng tài', icon: '🧑‍⚖️', intro: 'Hai đèn sáng, hai người cùng nhìn tôi. Tôi phải kể lại nửa giây vừa rồi.', order: ['quyen', 'luat', 'kiem', 'don', 'xem', 'batdau', 'thuatngu'],
      notes: { quyen: 'Tôi không hỏi ai chạm trước. Tôi hỏi ai có quyền chạm.', luat: 'Sau London, đồng hồ có phần lẻ của giây. Tôi biết ơn từng con số ấy.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con gái tôi mê phim kiếm hiệp. Tôi thì sợ mấy vật nhọn.', order: ['batdau', 'kiem', 'luat', 'don', 'quyen', 'xem', 'thuatngu'],
      notes: { batdau: 'Hỏi lớp xem mặt nạ kiểm tra khi nào. Câu trả lời cho bạn biết nhiều hơn tờ quảng cáo.', luat: 'Mỗi trận bắt đầu và kết thúc bằng một cái chào. Tôi thích điều đó.' } },
    { id: 'ky-su', name: 'Kỹ sư đo lường', icon: '⏱️', intro: 'Kiếm nối dây, áo dẫn điện, máy khóa đèn theo phần nghìn giây. Tôi thấy như ở nhà.', order: ['kiem', 'luat', 'quyen', 'xem', 'don', 'batdau', 'thuatngu'],
      notes: { luat: 'Bài học London: đồng hồ hiển thị số nguyên thì “1 giây” có thể là gần hai giây, cũng có thể là gần không.', kiem: 'Mỗi loại kiếm một mạch điện khác nhau. Đèn trắng của kiếm liễu là chạm vào chỗ không dẫn điện.' } }
  ],
  close: { title: 'Lời kết: trở lại một giây ấy', verb: 'xem', t: [
    '<p>Xem lại, bạn sẽ thấy những điều lúc đầu không thấy: hai đèn cùng sáng thì không tính, và người Hàn Quốc chỉ cần đứng yên một giây nữa thôi.' + C('giay', '▸ Một giây') + '</p>',
    '<p>Heidemann không làm gì sai. Cô có một giây và dùng hết nó. Cái sai nằm ở chiếc đồng hồ không nói được mình còn lại bao nhiêu phần của giây ấy.' + C('cung', '▸ Cùng chạm') + '</p>',
    '<p>Liên đoàn đề nghị tặng Shin một tấm huy chương đặc biệt, cô từ chối. Thứ còn lại sau hơn một giờ ngồi khóc là một dòng trong quy định kỹ thuật: mười giây cuối, đồng hồ phải hiện phần lẻ. Các vận động viên sau này được hưởng, phần lớn không biết nhờ ai.' + C('bacanh', '▸ Kiếm ba cạnh') + '</p>'
  ], challenge: [
    '<p>Trên hình, tìm cú chạm được tính ở kiếm chém mà không được tính ở kiếm liễu. Có hai chỗ.</p>',
    '<p>Đứng đối diện một người, cách hai sải tay, cả hai giữ nguyên khoảng cách trong một phút khi một người dẫn. Bạn vừa tập bài quan trọng nhất của môn này.</p>',
    '<p>Xem một trận kiếm chém, dừng hình trước khi trọng tài ra dấu, tự nói ai có quyền tấn công. Bao nhiêu lần bạn đúng?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không bao giờ chĩa kiếm vào người không đeo mặt nạ, kể cả kiếm nhựa, kể cả đùa.</li><li>Lưỡi kiếm gãy là vật rất nhọn: dừng ngay, thay kiếm.</li><li>Đau nhói gối hay gân gót khi xoạc: nghỉ, đi khám nếu quá một tuần.</li></ul>',
  next: [
    ['Kendo và đấu kiếm', 'Hai cách nghĩ về cùng một thanh kiếm.'],
    ['Phản xạ có tập được không', 'Phần nào do mắt, phần nào do đoán trước.'],
    ['Đấu kiếm xe lăn', 'Không lùi được thì đánh thế nào?']
  ]
};
window.GUIDE.deep = {
  kiem: [
    ['Số liệu: ba thanh kiếm đặt cạnh nhau', '<table class="mini"><tr><th></th><th>Liễu</th><th>Ba cạnh</th><th>Chém</th></tr><tr><td>Nặng tối đa</td><td>500 g</td><td>770 g</td><td>500 g</td></tr><tr><td>Tính điểm</td><td>thân</td><td>cả người</td><td>hông trở lên</td></tr><tr><td>Lực ấn mũi</td><td>500 g</td><td>750 g</td><td>không cần</td></tr><tr><td>Quyền tấn công</td><td>có</td><td>không</td><td>có</td></tr></table>']
  ],
  luat: [
    ['Cơ chế: một giây chứa được gì', '<div class="calc">Từ thế đứng, mũi kiếm cần đi chừng 1,2 – 1,5 m để chạm.<br>Tốc độ trung bình của tay và chân khi xoạc khoảng 3 – 4 m/s.<br>Thời gian: 1,4 ÷ 3,5 ≈ 0,4 giây.</div><p>Vậy trong một giây thật có thể vừa đủ cho hai lần lao vào nếu không phải lùi về. Nhiều hơn thế thì khó. Tốc độ ở đây là ước lượng.</p>']
  ],
  quyen: [
    ['Cơ chế: máy biết ai chạm trước bằng cách nào', '<p>Khi một mũi kiếm chạm, máy mở một khoảng chờ rất ngắn rồi khóa. Ở kiếm ba cạnh khoảng chờ chừng 1/25 giây: chạm cách nhau ít hơn thế thì cả hai đèn sáng. Kiếm liễu chờ lâu hơn, vào cỡ 0,3 giây, vì trọng tài còn phải xét quyền tấn công chứ không chỉ xét nhanh chậm.</p>'],
    ['Tranh luận: quyền tấn công có quá khó hiểu?', '<p class="debate"><b>Phía muốn giữ:</b> bỏ nó đi thì kiếm liễu và kiếm chém thành hai người cùng đâm nhau, không còn đối thoại. <b>Phía muốn đổi:</b> môn thể thao mà khán giả phải chờ trọng tài giải thích từng điểm thì khó có khán giả mới. Các giải đang thử đồ họa kiếm và phát lại chậm để thu hẹp khoảng cách ấy.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê của môn này là <b>Ý, Pháp, Hungary</b>. Hôm nay có thêm Hàn Quốc (kiếm chém), Nhật Bản, Mỹ, Hồng Kông.</p><p>Ở <b>Việt Nam</b>, đấu kiếm tập trung ở Hà Nội và TP.HCM. Vũ Thành An là gương mặt quen thuộc nhất. Tại SEA Games 33, đội kiếm chém nam giành vàng, thắng Malaysia 45 – 27.</p>',
    '<p>Hồng Kông là câu chuyện đáng kể: sau khi Cheung Ka Long vô địch kiếm liễu ở Tokyo và bảo vệ được tấm vàng ấy ở Paris, lớp học đấu kiếm cho trẻ em kín chỗ. Một tấm huy chương có thể xây cả một phong trào.</p>',
    '<p>Đấu kiếm có mặt ở mọi kỳ Olympic hiện đại từ 1896. Chỉ vài môn làm được như vậy. Nội dung nữ vào năm 1924, còn kiếm chém nữ phải đợi tới Athens 2004.</p>'
  ],
  events: [
    ['Vô địch thế giới', '20–28/7/2027 (dự kiến)', 'Tashkent, Uzbekistan', 'kênh YouTube của FIE'],
    ['Cúp thế giới, Grand Prix', 'từ tháng 11 tới tháng 5', 'mỗi chặng một thành phố', 'kênh YouTube của FIE'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia · không có kiếm ba cạnh nam', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '15–23/7/2028 (dự kiến)', 'Mỹ · cá nhân và đồng đội, đủ ba loại kiếm', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
