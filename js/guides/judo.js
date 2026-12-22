/* Nội dung bài "Judo cho người mới: kéo trước, ném sau" – khung ở js/guide.js, minh họa ở stage-judo.js
   Viết 22/12/2026. Luật rút gọn theo IJF, chu kỳ 2025 – 2028. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'judo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: vòng quay ở Paris', t: [
    '<p>Ngày 3/8/2024, chung kết judo đồng đội Olympic, Pháp gặp Nhật. Sau sáu trận, hai bên hòa <b>3 – 3</b>. Phải đánh thêm một trận, và hạng cân do máy rút thăm.</p><p>Vòng quay trên màn hình dừng lại: trên 90 kg. Cả nhà thi đấu gào lên, vì đó là hạng của Teddy Riner.' + C('paris', 'Xem lại trận ấy') + '</p>',
    '<p>Trước đó Nhật đã dẫn 3 – 1. Joan-Benjamin Gaba của Pháp gặp Abe Hifumi, nhà vô địch Olympic, và cầm cự gần chín phút rồi ném được đối thủ. Clarisse Agbegnenou gỡ hòa. Rồi Riner gặp lại Saito Tatsuru và thắng bằng ippon.' + C('paris', '3 – 3, rút thăm') + '</p>',
    '<p>Nhật Bản sinh ra môn này, Pháp yêu nó tới mức có nhiều người tập hơn cả Nhật. Cả hai nước đều dạy trẻ em cùng một bài học đầu tiên, không phải ném mà là <b>ngã</b>. Bài này đi theo thứ tự ấy: mất thăng bằng trước, rồi mọi thứ khác.' + C('truoc', 'Mất thăng bằng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: mượn sức', t: [
    '<p><b>Ju</b> là mềm, nhường. <b>Do</b> là con đường. Người ta đẩy mình thì mình kéo, người ta kéo thì mình bước theo, và người to lớn tự ngã vì chính sức của mình.' + C('seoi', 'Vác người to hơn') + '</p>',
    '<p>Một cú ném đẹp nhìn như <b>không tốn sức</b>. Người bị ném thường kể rằng mình không thấy gì, chỉ thấy trần nhà. Cái khoảnh khắc nhẹ bẫng đó là thứ người tập judo theo đuổi cả đời.' + C('uchi', 'Uchi-mata') + '</p>',
    '<p>Judo có một phép lịch sự lạ: người ném giữ tay áo người ngã để họ tiếp thảm an toàn. Bạn tập là người cho mình mượn thân thể để học, nên phải trả lại nguyên vẹn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Trận dài <b>4 phút</b>. Nắm áo nhau và tìm cách ném.</li><li>Ném đối thủ <b>ngửa lưng</b>, mạnh và gọn: <b>ippon</b>, thắng ngay.</li><li>Gần được như thế: <b>waza-ari</b>. Hai lần thành ippon.</li><li>Nằm đất thì ghì, siết hoặc khóa khuỷu.</li></ol><p>' + C('ippon', 'Ippon') + '</p>',
      '<ul><li>Hết giờ mà hòa: đánh tiếp không giới hạn, gọi là <b>golden score</b>, ai ghi điểm trước thì thắng.</li><li>Thụ động, phòng thủ, bước ra ngoài: phạt <b>shido</b>. Ba shido là thua.</li><li>Không được nắm chân, ôm chân từ thế đứng.</li></ul>',
      '<p>Lệnh cấm nắm chân có từ khoảng 2010 – 2013, để judo khỏi giống vật tự do và để người ta đứng thẳng mà đấu. Từ 2025, điểm <b>yuko</b> trở lại sau tám năm vắng mặt, thưởng cho những cú ném chưa trọn. Trước đó nhiều trận trôi qua bốn phút không ai có gì.' + C('yuko', 'Yuko') + '</p>'
    ] },
    kuzushi: { title: 'Bí mật nằm trước cú ném', t: [
      '<p>Người đang đứng vững thì nặng như tảng đá.' + C('dung', 'Đứng vững') + ' Người đang nhón gót thì nhẹ như cái ghế.' + C('truoc', 'Kéo về trước') + '</p><p>Judo gọi việc làm mất thăng bằng là <b>kuzushi</b>. Không có nó thì không có gì hết.</p>',
      '<p>Kéo về phía trước thì dùng đòn vác, đòn hất.' + C('seoi', 'Vác vai') + ' Đẩy về phía sau thì dùng đòn gạt chân.' + C('sau', 'Đẩy về sau') + C('osoto', 'Gạt ngoài') + '</p><p>Chọn sai chiều thì mạnh mấy cũng không ném được. Thử đi, hình bên trên cho phép bạn sai.</p>',
      '<p>Người giỏi không chờ đối thủ mất thăng bằng, họ <b>dụ</b>: đẩy một cái để đối phương đẩy lại, rồi dùng chính cái đẩy lại ấy. Vì thế đòn thứ nhất thường là câu hỏi, đòn thứ hai mới là câu trả lời.' + C('ouchi', 'Gạt trong') + C('uchi', 'rồi hất đùi') + '</p>'
    ] },
    don: { title: 'Bốn cú ném nên biết mặt', t: [
      '<ul><li><b>O-soto-gari</b>: gạt chân từ phía ngoài, đối thủ ngã ngửa.' + C('osoto', 'Xem') + '</li><li><b>O-uchi-gari</b>: gạt từ phía trong.' + C('ouchi', 'Xem') + '</li><li><b>Ippon-seoi-nage</b>: vác qua vai.' + C('seoi', 'Xem') + '</li><li><b>Uchi-mata</b>: hất bằng đùi.' + C('uchi', 'Xem') + '</li></ul>',
      '<p>Mỗi đòn có ba pha: <b>kéo lệch</b> (kuzushi), <b>vào thế</b> (tsukuri), <b>ném</b> (kake). Người mới chỉ nhìn thấy pha ba. Khi xem lại chậm, hãy nhìn hai bàn tay: tay áo bị kéo xuống trước, lưng xoay vào sau.' + C('truoc', 'Pha một') + '</p>',
      '<p>Đòn vác vai hợp với người thấp vì trọng tâm dễ chui xuống dưới trọng tâm đối phương. Đòn hất đùi hợp với người cao, chân dài. Khi xem một võ sĩ, đoán đòn tủ của họ từ vóc người rồi kiểm tra lại, bạn sẽ đúng nhiều hơn mình nghĩ.</p>'
    ] },
    diem: { title: 'Ngã thế nào thì mất mấy điểm', t: [
      '<ul><li>Ngửa trọn lưng: <b>ippon</b>, hết trận.' + C('ippon', 'Xem') + '</li><li>Gần trọn lưng: <b>waza-ari</b>.' + C('waza', 'Xem') + '</li><li>Nghiêng sườn, chạm mông: <b>yuko</b>.' + C('yuko', 'Xem') + '</li></ul>',
      '<p>Ghì cũng có điểm: giữ lưng đối thủ trên thảm <b>5 giây</b> là yuko, <b>10 giây</b> là waza-ari, <b>20 giây</b> là ippon.' + C('ghi', 'Đồng hồ ghì') + C('thoat', 'Thoát ở giây 13') + '</p>',
      '<p>Võ sĩ học cách xoay người trên không để tiếp thảm bằng bụng hoặc sườn, cứu được điểm. Nhưng cấm dùng đầu để chống khi lao xuống, và tiếp thảm kiểu “cầu vồng” bằng đầu và gót chân vẫn bị tính là ippon. Luật chọn cái cổ của người ngã thay vì chọn kịch tính.</p>'
    ] },
    dat: { title: 'Khi cả hai nằm xuống', t: [
      '<p>Ném chưa trọn thì tiếp tục dưới đất, gọi là <b>ne-waza</b>. Có ba cách thắng: <b>ghì</b> đủ giây, <b>siết</b> cổ bằng cổ áo, <b>khóa</b> khuỷu tay.' + C('ghi', 'Ghì') + '</p><p>Chịu không nổi thì vỗ hai cái. Vỗ là xong, không ai cười.</p>',
      '<p>Người bị ghì thoát bằng cách dùng hai chân kẹp một chân của người ghì, hoặc bắc cầu lật lại.' + C('thoat', 'Thoát') + ' Trọng tài chỉ cho đánh đất khi còn tiến triển. Nằm im là bị cho đứng dậy.</p>',
      '<p>Jiu-jitsu Brazil có gốc từ judo: Maeda Mitsuyo, học trò Kodokan, sang Brazil năm 1914 và dạy cho nhà Gracie. Judo giữ phần ném, nhánh kia đi sâu vào phần đất. Hai môn hôm nay nhìn khác nhau chủ yếu vì luật tính điểm khác nhau.</p>'
    ] },
    batdau: { title: 'Bài học đầu tiên là ngã', t: [
      '<p>Vài tuần đầu bạn sẽ học <b>ukemi</b>: ngã nghiêng, ngã ngửa, lăn vai, tay đập thảm, cằm thu vào ngực. Đây có lẽ là kỹ năng hữu ích nhất đời, vì ai cũng sẽ có lúc trượt chân trong nhà tắm.</p><p>Chọn lớp có thảm dày và thầy bắt học ngã trước.</p>',
      '<ul><li>Tháng 1: ngã bốn hướng, nắm áo, bước chân.</li><li>Tháng 2: hai đòn, một kéo trước, một đẩy sau.' + C('osoto', 'Gạt ngoài') + '</li><li>Tháng 3: ghì và thoát, ném nhau nhẹ nhàng.</li></ul><p>Võ phục judo dày hơn võ phục taekwondo, vì người ta sẽ kéo nó rất mạnh.</p>',
      '<p>Chấn thương thường gặp là vai, gối và ngón tay. Nguy hiểm nhất là đập đầu ở người mới chưa biết ngã. Vì vậy đừng nhận lời “ném thử một cái” khi chưa qua phần ukemi, và đừng tập ném trên sàn cứng, dù chỉ một lần.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hajime</b>: bắt đầu. <b>Matte</b>: dừng.</li><li><b>Dojo</b>: võ đường.</li><li><b>Ippon</b>: điểm trọn, thắng ngay.</li><li><b>Judoka</b>: người tập judo.</li></ul>',
      '<ul><li><b>Tori, uke</b>: người ném, người bị ném.</li><li><b>Shido</b>: lỗi nhẹ, ba lần là thua.</li><li><b>Osaekomi</b>: ghì.' + C('ghi', 'Xem') + '</li><li><b>Kumi-kata</b>: cách nắm áo.</li></ul>',
      '<ul><li><b>Kuzushi, tsukuri, kake</b>: lệch, vào thế, ném.</li><li><b>Hansoku-make</b>: truất quyền thi đấu.</li><li><b>Randori</b>: đấu tập tự do, không tính thắng thua.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-nho', name: 'Người nhỏ con', icon: '🐜', intro: 'Tôi năm mươi hai cân. Cả đời bị người ta xô. Tôi muốn hiểu cái xô ấy.', order: ['kuzushi', 'don', 'batdau', 'luat', 'diem', 'dat', 'thuatngu'],
      notes: { kuzushi: 'Người ta xô tôi, tôi không chống. Tôi bước lùi nhanh hơn họ nghĩ.', don: 'Vác vai là đòn của tôi. Thấp là lợi thế, lần đầu tiên trong đời.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con tôi hiếu động, về nhà là vật nhau với em.', order: ['batdau', 'luat', 'kuzushi', 'diem', 'don', 'dat', 'thuatngu'],
      notes: { batdau: 'Cháu sẽ học ngã trước khi học ném. Riêng điều đó đã đáng tiền học.', dat: 'Trẻ nhỏ không tập siết cổ và khóa khuỷu. Nếu lớp nào dạy, đổi lớp.' } },
    { id: 'trong-tai', name: 'Trọng tài', icon: '⚖️', intro: 'Tôi có một phần tư giây để quyết định cái lưng ấy đã chạm hết hay chưa.', order: ['diem', 'luat', 'dat', 'don', 'kuzushi', 'batdau', 'thuatngu'],
      notes: { diem: 'Bốn điều cho ippon: ngửa lưng, có lực, có tốc độ, có kiểm soát tới cuối.', luat: 'Tôi phạt thụ động để cứu trận đấu, không phải để quyết định nó.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Trọng tâm, chân đế, mô-men. Môn này là một bài giảng tĩnh học biết đi.', order: ['kuzushi', 'don', 'diem', 'dat', 'luat', 'batdau', 'thuatngu'],
      notes: { kuzushi: 'Trọng tâm ra khỏi chân đế vài centimét là trọng lực làm việc thay cho bạn.', don: 'Vác vai là một cái bập bênh. Hông càng thấp, điểm tựa càng tốt.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Họ giằng áo nhau mãi, tự dưng một người nằm ngửa và trận đấu kết thúc.', order: ['luat', 'diem', 'kuzushi', 'don', 'dat', 'batdau', 'thuatngu'],
      notes: { luat: 'Đoạn giằng áo là đoạn quan trọng nhất. Ai nắm được chỗ mình thích trước thường ném được trước.', don: 'Xem lại chậm. Lần đầu nhìn chân, lần hai nhìn tay.' } }
  ],
  close: { title: 'Lời kết: trở lại vòng quay', verb: 'xem', t: [
    '<p>Bốn phút giằng co, rồi một nhịp là hết. Giờ bạn biết trong nhịp ấy có ba việc: kéo lệch, vào thế, ném.' + C('paris', '▸ Trận thứ bảy') + '</p>',
    '<p>Sau trận, trên mạng có người Nhật ngờ rằng vòng quay bị sắp đặt. Không có bằng chứng nào. Dù quay trúng hạng nào thì cũng vẫn phải có người kéo được người kia mất thăng bằng.' + C('truoc', '▸ Kéo') + C('uchi', '▸ rồi ném') + '</p>',
    '<p>Kano Jigoro lập Kodokan năm 1882, khi mới hai mươi mốt tuổi, vì cho rằng võ thuật phải làm người ta tốt hơn chứ không chỉ mạnh hơn. Ông tóm môn này trong hai câu: dùng sức cho đúng chỗ, và mình cùng người đều được lợi. Hơn một trăm bốn mươi năm sau, bài học đầu tiên vẫn là ngã.' + C('ippon', '▸ Một ippon') + '</p>'
  ], challenge: [
    '<p>Trên hình, tìm hai đòn hợp với “Kéo về trước” và hai đòn hợp với “Đẩy về sau”.</p>',
    '<p>Nhờ một người đứng thẳng, chụm chân, đẩy nhẹ vào vai. Rồi cho họ đứng rộng chân, đẩy lại cùng lực. Cảm thấy khác không?</p>',
    '<p>Xem một trận lớn, bấm giờ từ lúc nắm được áo tới lúc ném. Làm mười lần. Con số ấy nói gì về kuzushi?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Chưa biết ngã thì không cho ai ném. Không ném nhau trên nền gạch, cát cứng, cỏ.</li><li>Đập đầu rồi đau đầu tăng, nôn, lơ mơ: đi cấp cứu. Đau cổ, tê tay chân: nằm yên, gọi 115.</li><li>Siết và khóa: vỗ sớm, và thả ngay khi bạn tập vỗ.</li></ul>',
  next: [
    ['Học ngã cho người trên năm mươi', 'Kỹ năng judo đáng mang về nhà nhất.'],
    ['Judo và vật khác nhau ở đâu', 'Có áo và không có áo.'],
    ['Xem một trận ne-waza', 'Hai người nằm đất đang nghĩ gì?']
  ]
};
window.GUIDE.deep = {
  kuzushi: [
    ['Cơ chế: vài centimét đáng giá bao nhiêu', '<div class="calc">Người 70 kg, trọng tâm cao 1 m, chân đế từ giữa người tới mũi chân khoảng 0,12 m.<br>Lực đẩy ngang ở vai (1,4 m) để bắt đầu đổ: F = 70 × 9,81 × 0,12 ÷ 1,4 ≈ 59 N, chừng 6 kg lực.<br>Khi đã nghiêng sẵn, trọng tâm chỉ còn cách mép 0,02 m: F ≈ 10 N, chừng 1 kg lực.</div><p>Số đo cơ thể là ví dụ giả định. Mọi kỹ thuật kéo áo là để đi từ dòng hai xuống dòng ba.</p>']
  ],
  diem: [
    ['Số liệu: bảng điểm chu kỳ 2025 – 2028', '<table class="mini"><tr><th>Điểm</th><th>Ném</th><th>Ghì</th></tr><tr><td>Yuko</td><td>sườn, mông, lưng trên</td><td>5 – 9 giây</td></tr><tr><td>Waza-ari</td><td>gần trọn lưng</td><td>10 – 19 giây</td></tr><tr><td>Ippon</td><td>trọn lưng, có lực, tốc độ, kiểm soát</td><td>20 giây</td></tr></table>']
  ],
  luat: [
    ['Lịch sử: ngày người Nhật im lặng', '<p>Tokyo, 23/10/1964, lần đầu judo có mặt ở Olympic. Chung kết hạng mở, Anton Geesink, người Hà Lan cao gần hai mét, ghì chặt Kaminaga Akio ngay tại Nippon Budokan. Cổ động viên Hà Lan định chạy lên thảm ăn mừng, Geesink giơ tay ngăn lại để giữ lễ với người thua. Nhiều người Nhật nói cử chỉ ấy chứng minh judo đã thật sự ra thế giới.</p>'],
    ['Tranh luận: có nên cho nắm chân trở lại?', '<p class="debate"><b>Phía muốn cho:</b> nắm chân vốn có trong judo từ đầu, cấm đi làm môn này nghèo hơn và kém thực tế. <b>Phía muốn cấm:</b> trước lệnh cấm, nhiều trận là hai người khom lưng rình chân nhau, khó xem và ít ippon. Từ 2025 luật nới một chút: được nắm dưới đai tới phần trên đùi, vẫn cấm chạm phần chân còn lại.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Hai trung tâm lớn nhất là <b>Nhật Bản</b> và <b>Pháp</b>. Ngoài ra là Georgia, Brazil, Hàn Quốc, Azerbaijan, Uzbekistan, Ý.</p><p>Ở <b>Việt Nam</b>, judo phát triển ở TP.HCM, Hà Nội và nhiều tỉnh. Hoàng Thị Tình là đại diện judo Việt Nam ở Olympic Paris 2024, hạng 48 kg. Năm 2026, đội Việt Nam giành 33 huy chương vàng giải Đông Nam Á.</p>',
    '<p>Vì sao Pháp? Judo tới Paris từ những năm 1930, được dạy như một môn giáo dục cho trẻ em, có hệ thống đai màu để giữ hứng thú và thầy được nhà nước cấp bằng. Nhiều gia đình cho con học judo như cho học bơi. Lớn lên, chúng đi mua vé xem Riner.</p>',
    '<p>Georgia chỉ có gần bốn triệu dân mà luôn có huy chương, nhờ môn vật truyền thống <i>chidaoba</i>, cũng mặc áo và ném. Ở Việt Nam, vật dân tộc các tỉnh phía Bắc có nền tảng tương tự: người tập vật làng thường học ném rất nhanh, chỉ phải tập nắm áo.</p>'
  ],
  events: [
    ['Vô địch thế giới', '7–14/6/2027', 'Astana, Kazakhstan', 'JudoTV và kênh YouTube của IJF'],
    ['Grand Slam Paris', 'đầu tháng 2 hằng năm', 'Paris, khán đài náo nhiệt nhất', 'JudoTV; đoạn hay trên YouTube'],
    ['Grand Slam Tokyo', 'cuối năm hằng năm', 'Tokyo', 'JudoTV; đoạn hay trên YouTube'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia (xem danh sách môn khi công bố)', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · 14 hạng cân và đồng đội hỗn hợp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
