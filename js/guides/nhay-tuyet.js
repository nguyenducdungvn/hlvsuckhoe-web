/* Nội dung bài "Nhảy tuyết và phối hợp Bắc Âu cho người mới: nằm trên không khí" – khung ở js/guide.js, minh họa ở stage-nhay-tuyet.js
   Viết 22/12/2026. Kết quả theo Milano Cortina 2026; quyết định bỏ phối hợp Bắc Âu khỏi Olympic 2030 công bố 7/7/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-tuyet-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: kém bảy điểm', t: [
    '<p>Predazzo, nước Ý, 14/2/2026, vòng cuối trên đồi lớn. Ren Nikaido của Nhật Bản đang dẫn. Domen Prevc của Slovenia kém <b>bảy điểm</b>, và phải nhảy trước.' + C('prevc', 'Xem hai cú nhảy') + '</p>',
    '<p>Prevc bay 141,5 mét, kỷ lục của đồi. Giờ thì Nikaido ngồi trên thanh ngang, biết chính xác mình cần bao nhiêu. Vòng trước anh đã làm được hơn thế. Lần này anh rơi xuống ở 136,5 mét.' + C('prevc', 'Xem lại') + '</p>',
    '<p>“Tôi thấy như đang ngồi trong rạp chiếu phim, xem một gã nào đó làm việc của gã”, Prevc nói sau đó. Hơn kém năm mét, trong một cú bay chừng năm giây. Bài này đi tìm xem năm mét ấy từ đâu ra.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: rơi mà như đứng yên', t: [
    '<p>Người nhảy nằm rạp về trước, mặt gần chạm mũi ván, rồi <b>không làm gì nữa</b>. Trong ba bốn giây, không khí đỡ lấy họ.' + C('nhay', 'Xem một cú nhảy') + '</p>',
    '<p>Từ khán đài nhìn lên, họ đi ngang qua đầu bạn, không có tiếng động cơ nào. Chỉ có tiếng gió xé qua đôi ván, rồi một tiếng <b>bộp</b> khi chạm tuyết.</p>',
    '<p>Cái đẹp nhất nằm ở chỗ ít ai để ý: khoảng cách giữa người và mặt đồi. Nó gần như không đổi. Người nhảy bay dọc theo sườn dốc, cách mặt tuyết chỉ vài mét, như một chiếc lá lướt trên mái nhà nghiêng.</p>'
  ] },
  blocks: {
    luat: { title: 'Cách tính điểm', t: [
      '<ul><li>Bay tới <b>vạch K</b> được 60 điểm. Xa hơn thì cộng, gần hơn thì trừ.</li><li>Năm trọng tài chấm <b>dáng</b>, mỗi người tối đa 20. Bỏ điểm cao nhất và thấp nhất.</li><li>Hai lần nhảy, cộng lại.</li></ul>' + C('nhay', 'Nhảy và tính điểm'),
      '<p>Trên đồi lớn, mỗi mét là <b>1,8 điểm</b>; đồi thường là <b>2 điểm</b>. Dáng gồm lúc bay, lúc chạm tuyết và quãng trượt sau đó.' + C('hai', 'Tiếp đất bằng hai chân') + '</p>',
      '<p>Vòng hai, người dẫn đầu nhảy <b>sau cùng</b>. Nghe thì có lợi vì biết mình cần gì. Nhưng ngồi trên cao mà nghe cả thung lũng hò reo vì cú nhảy của người khác thì không phải ai cũng chịu nổi.' + C('prevc', 'Xem Nikaido') + '</p>'
    ] },
    bay: { title: 'Vì sao ván xòe chữ V', t: [
      '<p>Xòe ra thì hai ván <b>hứng gió</b> riêng, không bị thân người che.' + C('chuv', 'Ván chữ V') + C('ss', 'Ván song song') + '</p>',
      '<p>Thử nghiệm trong hầm gió cho thấy dáng chữ V có lực nâng hơn khoảng 28%. Trong bài mô phỏng ở đây, chỉ cần bớt 7% lực nâng là mất chừng hai chục mét.</p>',
      '<p>Người đưa dáng này ra trước công chúng là Jan Boklöv, Thụy Điển, năm 1985. Trước đó, năm 1969, Mirosław Graf của Ba Lan đã thử, nhưng không ai để ý. Thời ấy trọng tài chấm dáng chữ V thấp vì trông <b>xấu</b>. Bay xa mãi thì thành đẹp.</p>'
    ] },
    gio: { title: 'Gió ngược là bạn', t: [
      '<p>Nghe ngược đời: gió thổi vào mặt giúp bay <b>xa hơn</b>, vì nó đỡ đôi ván lên.' + C('nguoc', 'Gió ngược') + C('xuoi', 'Gió xuôi') + '</p>',
      '<p>Như thế thì không công bằng, nên có <b>điểm bù gió</b>: gió ngược bị trừ, gió xuôi được cộng. Hạ thanh xuất phát xuống thấp cũng được cộng điểm, vì lấy đà ngắn hơn.' + C('lang', 'Lặng gió') + '</p>',
      '<p>Màn hình có một đường vạch chỉ chỗ phải bay tới để dẫn đầu. Đường ấy đã tính cả gió, nên nó xê dịch từng người. Còn thời tiết xấu hẳn thì chịu: ở Milano Cortina, trận đồng đội nam dừng khi chỉ còn ba người vì tuyết rơi quá dày, lấy kết quả vòng trước. Nikaido nói đáng ra nên chờ thêm.</p>'
    ] },
    cham: { title: 'Chạm tuyết: chân trước, chân sau', t: [
      '<p>Tiếp đất đúng kiểu là <b>telemark</b>: một chân trước, một chân sau, hai tay dang ngang.' + C('telemark', 'Telemark') + C('hai', 'Hai chân') + '</p>',
      '<p>Bay càng xa, sườn dốc càng thoải dần, chạm tuyết càng nặng. Vì thế cú nhảy xa nhất thường là cú khó tiếp đất đẹp nhất. Người ta phải chọn: thêm hai mét hay giữ dáng.</p>',
      '<p>Vì sao rơi từ cao như thế mà không gãy chân? Vì tuyết cũng nghiêng. Người nhảy đi xuống theo sườn dốc, nên phần đập thẳng vào mặt tuyết chỉ như nhảy từ trên một cái bàn. Rơi quá vạch, xuống chỗ đất bằng, thì chuyện khác hẳn. Bởi vậy ban tổ chức hạ thanh xuất phát khi thấy ai bay quá xa.</p>'
    ] },
    phoihop: { title: 'Phối hợp Bắc Âu: nhảy rồi trượt', t: [
      '<p>Buổi sáng nhảy tuyết, buổi chiều trượt băng đồng 10 km. Người nhảy tốt nhất <b>xuất phát trước</b>. Ai qua đích trước là thắng.' + C('gund', 'Xem cách đổi điểm') + '</p>',
      '<p>15 điểm nhảy đổi thành 1 phút. Hai môn cần hai cơ thể khác nhau: nhảy cần nhẹ và bật, trượt cần bền. Người giỏi cả hai rất hiếm, và đó là cái hay.</p>',
      '<p>Ở nội dung đồi lớn năm 2026, Ryota Yamamoto của Nhật Bản đi trước, Johannes Lamparter của Áo sau 8 giây. Người thắng là Jens Lurås Oftebro của Na Uy, vượt lên ở con dốc cuối, hơn Lamparter 5,9 giây. Đó có thể là một trong những lần cuối: ngày 7/7/2026, Ủy ban Olympic quốc tế công bố môn này <b>không có</b> trong chương trình 2030.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>lúc rời bệ</b>. Bật quá sớm hay quá muộn một chút là hỏng cả cú, dù phải hai giây sau mới thấy.' + C('nhay', 'Xem lại') + '</p>',
      '<p>Sau đó nhìn đôi ván: giữ yên là tốt, vẫy tay hay lệch ván là đang chữa lỗi. Cuối cùng nhìn chân lúc chạm tuyết.</p>',
      '<p>Đừng chỉ nhìn số mét. Ilya Mizernykh của Kazakhstan bay 140,5 mét ở vòng một, xa nhất đoàn, mà chỉ được 137 điểm. Nikaido bay 140 mét được 154. Mười bảy điểm ấy nằm ở gió, ở thanh xuất phát và ở dáng. Mizernykh vẫn về thứ tám, thứ hạng Olympic cao nhất của nước mình ở môn này.</p>'
    ] },
    batdau: { title: 'Người thường tập được gì', t: [
      '<p>Ở Việt Nam không có đồi nhảy, và đây không phải môn để thử cho biết. Nhưng <b>phần bật</b> thì tập được trên sàn nhà.</p>',
      '<p>Ngồi xổm thấp, lưng song song sàn, hai tay để sau. Bật thẳng lên và ra trước, nhờ bạn đỡ ở hông. Dân nhà nghề tập đúng bài này mỗi ngày. Trẻ con ở Na Uy bắt đầu từ những ụ tuyết cao <b>vài mét</b>.</p>',
      '<p>Nhẹ cân thì bay xa hơn. Vì thế môn này từng có thời nhiều người nhịn ăn tới kiệt sức. Từ mùa 2004 – 05, luật nối <b>chiều dài ván với cân nặng so với chiều cao</b>: gầy quá thì phải dùng ván ngắn, mất lực nâng. Cái lợi bị lấy lại. Đó là một cách hay để luật chơi bảo vệ người chơi.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>K-point</b>: vạch 60 điểm.' + C('nhay', 'Xem') + '</li><li><b>Telemark</b>: chạm tuyết chân trước chân sau.' + C('telemark', 'Xem') + '</li><li><b>V-style</b>: ván chữ V.' + C('chuv', 'Xem') + '</li></ul>',
      '<ul><li><b>Hill size (HS)</b>: cỡ đồi, tính bằng mét.</li><li><b>Gate</b>: thanh ngang ngồi chờ xuất phát.</li><li><b>In-run</b>: dốc lấy đà.</li><li><b>Outrun</b>: chỗ dừng.</li></ul>',
      '<ul><li><b>Ski flying</b>: bay tuyết, đồi khổng lồ, bay trên 200 mét.</li><li><b>Gundersen</b>: cách đổi điểm nhảy ra giây.' + C('gund', 'Xem') + '</li><li><b>Super team</b>: đồng đội hai người.</li><li><b>Lucky loser</b>: người thua mà vẫn được vào vòng sau.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Ai cũng bay giống ai. Sao người này được 154, người kia 137?', order: ['luat', 'xem', 'bay', 'gio', 'cham', 'phoihop', 'batdau', 'thuatngu'],
      notes: { luat: 'Mét là thứ mắt thấy. Điểm mới là thứ quyết định.', xem: 'Chờ con số bù gió hiện ra rồi hãy mừng.' } },
    { id: 'dieu', name: 'Người chơi diều', icon: '🪁', intro: 'Diều lên nhờ gió ngược. Tôi hiểu ngay đoạn này.', order: ['gio', 'bay', 'cham', 'luat', 'xem', 'phoihop', 'batdau', 'thuatngu'],
      notes: { gio: 'Chạy ngược gió thì diều lên. Người nhảy tuyết là con diều không dây.', bay: 'Xòe hai cánh ra thì có thêm vải hứng gió.' } },
    { id: 'hoa-si', name: 'Họa sĩ', icon: '🎨', intro: 'Một môn đo bằng mét mà vẫn chấm điểm đẹp. Tôi muốn biết đẹp là thế nào.', order: ['cham', 'bay', 'luat', 'gio', 'xem', 'batdau', 'phoihop', 'thuatngu'],
      notes: { cham: 'Nét cuối của bức vẽ. Tay run ở nét cuối thì ai cũng thấy.', bay: 'Chữ V từng bị chê xấu. Mắt người ta cũng phải tập.' } },
    { id: 'nha-may', name: 'Kỹ sư', icon: '📐', intro: 'Có góc, có tốc độ, có lực nâng. Đưa tôi các con số.', order: ['bay', 'gio', 'cham', 'luat', 'phoihop', 'xem', 'batdau', 'thuatngu'],
      notes: { gio: 'Một mét mỗi giây gió đổi được khoảng mười mét. Hệ thống này nhạy quá.', luat: 'Bù gió là một mô hình. Mô hình nào cũng có sai số.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con tôi mê độ cao. Tôi thì mê con còn nguyên vẹn.', order: ['batdau', 'cham', 'luat', 'bay', 'gio', 'xem', 'phoihop', 'thuatngu'],
      notes: { batdau: 'Ai bảo con “gầy đi cho bay xa” thì đưa con về. Luật hiện nay cũng nghĩ như vậy.', cham: 'Tập chạm đất trước, tập bay sau. Môn nào cũng nên thế.' } }
  ],
  close: { title: 'Lời kết: trở lại thanh ngang', verb: 'xem', t: [
    '<p>Xem lại hai cú nhảy. Lần này hãy nghĩ tới người ngồi trên cao, nghe tiếng reo bên dưới.' + C('prevc', '▸ Hai cú nhảy cuối') + '</p>',
    '<p>Năm mét ấy từ đâu ra? Một chút ở lúc bật, một chút ở góc ván, một chút ở gió. Không ai chỉ được đúng một chỗ, kể cả Nikaido. Anh nói tấm huy chương làm vai anh nặng thêm.' + C('nguoc', '▸ Thử đổi gió') + '</p>',
    '<p>Môn này lạ ở chỗ phần khó nhất là <b>đừng làm gì</b>: đã bật rồi thì nằm yên mà tin vào không khí. Càng vẫy vùng càng rơi sớm. Prevc bảo mình như người ngồi xem phim. Có những lúc làm tốt nhất là lúc ta chịu ngồi yên xem chính mình.' + C('prevc', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, nhảy ba lần: lặng gió, gió ngược, gió xuôi. Sau khi bù điểm, lần nào được nhiều nhất?</p>',
    '<p>Giơ bàn tay ra ngoài cửa kính ô tô đang chạy chậm (khi bạn không phải người lái, và chỗ an toàn). Nghiêng tay từng chút. Góc nào nó được nâng mạnh nhất?</p>',
    '<p>Xem một cuộc thi thật. Trước khi điểm hiện ra, đoán hai con số: số mét và điểm dáng. Mười cú sau, bạn đoán dáng đúng hơn hay mét đúng hơn?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự nhảy từ ụ tuyết, mái dốc hay bờ cao để thử. Môn này chỉ tập trên đồi có người trông và dạy từng cỡ một.</li><li>Tập bật trên sàn: khởi động gối và cổ chân, có người đỡ, tiếp đất êm bằng cả bàn chân. Đau gối thì dừng.</li><li>Không ép cân, nhất là với trẻ em. Sút cân nhanh, mất kinh, hay chóng mặt là lý do để đi khám.</li><li>Đi xem ngoài trời: mặc ấm, đứng sau hàng rào, không đi lên khu vực dừng.</li></ul>',
  next: [
    ['Trượt tuyết băng đồng', 'Nửa còn lại của phối hợp Bắc Âu.'],
    ['Dù lượn', 'Cũng nhờ không khí đỡ, nhưng được bay lâu hơn năm giây.'],
    ['Nhảy cầu', 'Rơi có chấm điểm, lần này là xuống nước.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Tính lại: cú nhảy vàng của Prevc', '<div class="calc">141,5 m − 128 m = 13,5 m<br>13,5 × 1,8 = 24,3 điểm<br>60 + 24,3 = 84,3 điểm chiều dài<br>tổng cú nhảy 154,8 điểm</div><p>Còn lại 70,5 điểm là của dáng và phần bù gió, bù thanh. Dáng tối đa chỉ 60. Vậy hôm ấy có ít nhất <b>hơn mười điểm bù</b>: điều kiện khó cho người nhảy.</p>']
  ],
  phoihop: [
    ['Chuyện buồn: một môn bị bỏ', '<p>Phối hợp Bắc Âu có mặt từ kỳ Olympic mùa đông đầu tiên, năm 1924. Nó cũng là môn cuối cùng không có nội dung cho nữ.</p><p>Năm 2022, Ủy ban Olympic quốc tế từ chối đưa nữ vào vì ít nước tham dự và ít người xem ngoài châu Âu. Bốn năm sau, họ bỏ cả môn. Liên đoàn trượt tuyết nói mình đã làm được những gì được yêu cầu, và nhắm tới việc quay lại năm 2034.</p><p class="debate"><b>Phía bỏ:</b> Olympic có giới hạn người và nội dung, môn nào ít nước chơi thì nhường chỗ. <b>Phía giữ:</b> không cho nữ thi thì làm sao môn ấy lớn lên được mà chê nó nhỏ.</p>']
  ],
  bay: [
    ['Cơ chế: vì sao vài phần trăm mà thành chục mét', '<p>Người nhảy bay gần song song với sườn dốc. Khoảng cách tới mặt tuyết giảm rất chậm. Vì thế chỉ cần lực nâng tăng một chút, đường bay thoải hơn một chút, là điểm chạm lùi ra rất xa. Giống như bút chì đặt gần song song với mặt bàn: nhấc đầu bút lên một li, mũi bút chạm bàn ở chỗ khác hẳn.</p><p>Con số trong bài: hệ số nâng 0,80, hệ số cản 0,52, nặng 70 kg, rời bệ 92 km/giờ. Đều là giả định đã chỉnh cho cú nhảy thường rơi quanh vạch K.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Slovenia, Áo, Na Uy, Đức, Ba Lan</b> và <b>Nhật Bản</b>. Ở Ba Lan, người ta xem nhảy tuyết như xem bóng đá.</p>',
    '<p>Với người châu Á, Nhật Bản là cái tên lớn: Kobayashi, Nikaido. Mỗi tháng Giêng, Cúp thế giới ghé <b>Sapporo</b>, đúng mùa người Việt hay sang chơi tuyết.</p>',
    '<p>Mùa 2026 – 27 có chuyện mới: giải Bốn ngọn đồi, của nam đã tới lần thứ 75, nay mở lần đầu cho <b>nữ</b>.</p>'
  ],
  events: [
    ['Bốn ngọn đồi', 'nữ 28/12/2026–5/1/2027, nam 29/12/2026–6/1/2027', 'Đức và Áo', 'kênh của FIS, tùy bản quyền từng nước'],
    ['Cúp thế giới Sapporo', '22–24/1/2027', 'Sapporo, Nhật Bản', 'tại chỗ, kênh của FIS'],
    ['Vô địch thế giới các môn Bắc Âu', '24/2–7/3/2027', 'Falun, Thụy Điển', 'đài có bản quyền tại Việt Nam, kênh của FIS'],
    ['Bay tuyết Planica', '18–21/3/2027', 'Planica, Slovenia', 'kênh của FIS, tùy bản quyền từng nước']
  ]
};
})();
