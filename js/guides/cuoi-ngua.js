/* Nội dung bài "Cưỡi ngựa cho người mới: hai vận động viên, sáu chân" – khung ở js/guide.js, minh họa ở stage-cuoi-ngua.js
   Viết 22/12/2026. Lỗi nhảy rào theo FEI Jumping Rules 2026; kết quả Rio 2016 là số thật. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'cuoi-ngua-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ông già và con ngựa ở Rio', t: [
    '<p>Năm 2000, Nick Skelton ngã ngựa gãy cổ. Bác sĩ bảo đừng bao giờ cưỡi nữa. Ông giải nghệ.</p><p>Mười sáu năm sau, ngày 19/8/2016 ở Rio, ông <b>58 tuổi</b>, cùng con ngựa Big Star nhảy qua mọi rào không chạm một thanh, và đứng lên bục cao nhất Olympic.' + C('rio', 'Xem sáu người nhảy lại') + '</p>',
    '<p>Sáu cặp hòa nhau, phải nhảy thêm một vòng ngắn. Skelton vào <b>đầu tiên</b>, không biết phải nhanh cỡ nào: sạch lỗi, 42,82 giây. Năm người sau lần lượt liều nhanh hơn, và bốn người làm rơi thanh.' + C('rio', 'So sáu cặp') + '</p>',
    '<p>Một môn mà người 58 tuổi thắng người 30, nam thi chung với nữ, và một nửa đội không biết mình đang thi Olympic. Ai mới là vận động viên ở đây, người hay ngựa? Bài này đi tìm câu trả lời qua từng bước chân.' + C('dung', 'Một cú nhảy đúng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nói chuyện bằng sức nặng', t: [
    '<p>Người và ngựa không có chung ngôn ngữ. Họ nói bằng <b>bắp chân, hông, hơi thở</b>. Con ngựa nặng nửa tấn nghe được cả lúc người trên lưng nhìn sang trái.' + C('kieu', 'Nước kiệu') + '</p>',
    '<p>Cưỡi giỏi thì người xem tưởng không làm gì cả. Đó là thứ đẹp nhất: con ngựa đi như tự nó muốn đi. Người phi nước đại đẹp thì phần thân trên gần như đứng yên giữa không trung.' + C('phi4', 'Phi nước đại') + '</p>',
    '<p>Ngựa là loài bị săn. Bản năng của nó là chạy khỏi mọi thứ lạ. Vậy mà nó chịu nhảy vào chỗ không nhìn thấy đất phía sau rào, vì tin người trên lưng. Toàn bộ môn này được dựng trên niềm tin ấy, nên cũng rất dễ bị phá bởi một lần ép quá tay.</p>'
  ] },
  blocks: {
    dangdi: { title: 'Bốn dáng đi, bốn nhịp', t: [
      '<ul><li><b>Đi bước</b>: cộp, cộp, cộp, cộp. Bốn nhịp đều.' + C('buoc', 'Xem') + '</li><li><b>Nước kiệu</b>: hai nhịp, nảy lên nảy xuống.' + C('kieu', 'Xem') + '</li><li><b>Phi nước ngắn</b>: ba nhịp rồi nghỉ, như ngựa gỗ.' + C('phi3', 'Xem') + '</li><li><b>Phi nước đại</b>: bốn nhịp dồn dập.' + C('phi4', 'Xem') + '</li></ul>',
      '<p>Nước kiệu là hai chân chéo cùng chạm đất. Vì vậy nó nảy nhất, và người mới được dạy nhấp nhô theo: lên một nhịp, xuống một nhịp. Đếm “một, hai” trong đầu là đúng.' + C('kieu', 'Nhìn hai chân chéo') + '</p>',
      '<p>Năm 1878, Eadweard Muybridge đặt một dãy máy ảnh chụp ngựa phi để trả lời câu hỏi các họa sĩ cãi nhau cả trăm năm: có lúc nào cả bốn chân rời đất không? Có. Nhưng là lúc chân <b>co lại dưới bụng</b>, không phải lúc duỗi ra như tranh vẽ.' + C('phi4', 'Tìm khoảnh khắc ấy') + '</p>'
    ] },
    nhay: { title: 'Nhảy rào: quyết định ở bước cuối', t: [
      '<p>Ngựa phải giậm nhảy <b>đúng chỗ</b>. Gần quá thì chân trước quệt rào. Xa quá thì chân sau kéo rơi thanh.' + C('dung', 'Đúng chỗ') + C('gan', 'Quá gần') + C('xa', 'Quá xa') + '</p>',
      '<p>Người cưỡi nhìn rào từ xa, đếm số bước phi còn lại, rồi xin ngựa bước dài ra hoặc ngắn lại để tới đúng điểm giậm. Rào Olympic cao tới 1,65 m, một bài có 12 – 14 lần nhảy.' + C('doi', 'Rào đôi') + C('nuoc', 'Hào nước') + '</p>',
      '<p>Mỗi bước phi trên sân thi dài khoảng 3,7 m. Người thiết kế đường đua cố ý đặt hai rào cách nhau 5 bước rưỡi: phải chọn thêm bước hay bớt bước. Bài thi khó nằm ở khoảng giữa các rào nhiều hơn ở chiều cao.' + C('gan', 'Khi thêm bước') + C('xa', 'Khi bớt bước') + '</p>'
    ] },
    loi: { title: 'Cách tính điểm phạt', t: [
      '<ul><li>Rơi một thanh: <b>4 điểm phạt</b>.</li><li>Ngựa dừng, không chịu nhảy: <b>4 điểm</b>. Lần thứ hai: <b>bị loại</b>.</li><li>Ngã: bị loại.</li><li>Quá giờ: mỗi giây <b>1 điểm</b>.</li></ul><p>Ít điểm phạt nhất thì thắng.' + C('roi', 'Cộng một lần rơi rào') + C('tu', 'Ngựa từ chối') + '</p>',
      '<p>Chạm thanh mà thanh <b>không rơi</b> thì không sao. Bằng điểm ở hạng nhất thì nhảy lại một vòng ngắn, gọi là jump-off: ít lỗi nhất, rồi mới tới nhanh nhất. Vì vậy Lamaze 42,09 giây mà vẫn thua Skelton 42,82.' + C('rio', 'Bảng Rio') + '</p>',
      '<p>Có ba môn Olympic: <b>nhảy rào</b>, <b>biểu diễn</b> (dressage, giám khảo chấm từng động tác từ 0 tới 10) và <b>phối hợp</b> (eventing: biểu diễn, băng đồng, nhảy rào trong ba bốn ngày). Đây là những nội dung Olympic hiếm hoi nam nữ thi chung hoàn toàn.' + C('xoa', 'Thử một bài thi mới') + '</p>'
    ] },
    nguoi: { title: 'Người cưỡi làm gì trên đó', t: [
      '<p>Không phải ngồi cho ngựa chở. Người cưỡi giữ thăng bằng bằng <b>đùi và lưng</b>, không bám vào dây cương. Gót chân hạ xuống, mắt nhìn tới chỗ muốn đi.' + C('buoc', 'Bắt đầu từ đi bước') + '</p>',
      '<p>Khi ngựa bay qua rào, người gập hông về trước để không kéo ngược miệng ngựa. Ngồi thẳng lúc đó giống như bị giật ngược khi đang nhảy.' + C('dung', 'Nhìn lưng người cưỡi') + '</p>',
      '<p>Cưỡi ngựa nước kiệu và phi tốn sức ngang chạy bộ chậm đến vừa. Nhưng phần khó đo hơn là phản xạ thăng bằng: hông người phải theo ba trục chuyển động của lưng ngựa. Vì vậy có liệu pháp cưỡi ngựa cho trẻ bại não, bằng chứng ở mức hỗ trợ thăng bằng, không phải chữa khỏi.</p>'
    ] },
    ngua: { title: 'Hiểu con ngựa', t: [
      '<ul><li>Tiếp cận từ <b>vai</b>, nói khẽ trước khi chạm.</li><li><b>Không đứng sau lưng</b> ngựa, cũng đừng cúi chui qua bụng nó.</li><li>Tai cụp ra sau là đang bực. Tai hướng tới là đang chú ý.</li><li>Cho ăn thì xòe phẳng bàn tay.</li></ul><p>' + C('buoc', 'Ngựa đang bình tĩnh') + '</p>',
      '<p>Mắt ngựa ở hai bên đầu, nhìn được gần như khắp nơi trừ một khe ngay trước trán và một khe sau đuôi. Nó đá vì giật mình nhiều hơn vì ác ý.</p>',
      '<p>Phúc lợi ngựa đang là câu hỏi lớn của môn này. Sau vài vụ bị quay phim, liên đoàn quốc tế siết luật roi, dây mũi và kiểm tra máu trong miệng ngựa. Người xem cũng góp phần: con ngựa quất đuôi liên tục, há miệng, trợn mắt là con ngựa không thoải mái.</p>'
    ] },
    antoan: { title: 'Muốn thử thì thử thế nào', t: [
      '<ul><li><b>Mũ cưỡi ngựa</b> đúng chuẩn, cài quai. Mũ bảo hiểm xe máy không thay được.</li><li>Giày có gót nhỏ để chân không lọt qua bàn đạp.</li><li>Buổi đầu: có người dắt, chỉ đi bước.</li><li>Đừng quấn dây cương vào tay.</li></ul><p>' + C('buoc', 'Đi bước') + '</p>',
      '<p>Việt Nam có câu lạc bộ ở Hà Nội, TP.HCM, Lâm Đồng, Đồng Nai. Hỏi trước: ngựa mấy tuổi, có áo giáp lưng cho trẻ không, thầy có bằng gì. Một buổi thường 30 – 45 phút là đủ mỏi đùi ba ngày.</p>',
      '<p>Ngã ngựa là ngã từ cao hơn hai mét, từ một con vật nặng nửa tấn đang chạy. Tỉ lệ chấn thương nặng tính theo giờ cưỡi thuộc loại cao trong các môn giải trí. Mũ giảm được chấn thương đầu, áo giáp giảm gãy sườn, không thứ nào thay được việc chọn ngựa hợp trình độ.' + C('tu', 'Khi ngựa dừng đột ngột') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Dây cương</b>: nói chuyện với miệng ngựa.</li><li><b>Bàn đạp</b>: chỗ để chân.</li><li><b>Rào đôi</b>: hai rào sát nhau, phải bay qua cả hai.</li><li><b>Điểm phạt</b>: càng ít càng tốt.</li></ul>',
      '<ul><li><b>Jump-off</b>: vòng nhảy lại phân hạng.</li><li><b>Dressage</b>: ngựa biểu diễn động tác.</li><li><b>Eventing</b>: phối hợp ba nội dung.</li></ul><p>' + C('rio', 'Jump-off Rio') + '</p>',
      '<ul><li><b>Bascule</b>: đường cong của lưng ngựa khi bay qua rào.</li><li><b>Diagonal</b>: cặp chân chéo ở nước kiệu.</li><li><b>Piaffe</b>: kiệu tại chỗ, đỉnh cao của biểu diễn.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Con ngựa làm hết, sao người được huy chương?', order: ['nhay', 'loi', 'dangdi', 'nguoi', 'ngua', 'antoan', 'thuatngu'],
      notes: { nhay: 'Đếm số bước giữa hai rào. Người này năm bước, người kia sáu bước: đó là quyết định của người, không phải của ngựa.', loi: 'Nghe tiếng gõ vào thanh gỗ. Cả khán đài sẽ quay lại nhìn xem nó có rơi không.' } },
    { id: 'con-ngua', name: 'Con ngựa', icon: '🐴', intro: 'Có mùi lạ sau hàng rào kia. Người trên lưng tôi thì đang thở đều. Vậy chắc ổn.', order: ['ngua', 'dangdi', 'nhay', 'nguoi', 'loi', 'antoan', 'thuatngu'],
      notes: { ngua: 'Tôi nhớ lâu lắm. Cả người tốt lẫn người ồn ào.', nhay: 'Hai bước cuối trước rào, tôi gần như không nhìn thấy nó nữa. Tôi nhảy theo trí nhớ.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con gái tôi vẽ ngựa suốt từ lớp một. Tôi sợ ngã, sợ cả hóa đơn.', order: ['antoan', 'ngua', 'dangdi', 'nguoi', 'nhay', 'loi', 'thuatngu'],
      notes: { antoan: 'Xem một buổi trước khi cho con học. Chỗ tốt cho trẻ chải lông, dọn chuồng trước khi lên yên.', ngua: 'Phần con học được nhiều nhất là chăm một sinh vật to hơn mình.' } },
    { id: 'nguoi-cuoi', name: 'Người mới cưỡi', icon: '🏇', intro: 'Tôi bảo đi thẳng. Nó đi ăn cỏ.', order: ['nguoi', 'dangdi', 'ngua', 'nhay', 'antoan', 'loi', 'thuatngu'],
      notes: { nguoi: 'Nó đi theo mắt và hông của bạn, không đi theo lời bạn. Nhìn bụi cỏ là tới bụi cỏ.', dangdi: 'Nước kiệu mà ê mông là đang chống lại nhịp. Hát thầm một bài hai phách.' } },
    { id: 'thu-y', name: 'Bác sĩ thú y', icon: '🩺', intro: 'Tôi là người duy nhất trong sân mong chẳng có việc gì làm.', order: ['ngua', 'dangdi', 'nhay', 'loi', 'antoan', 'nguoi', 'thuatngu'],
      notes: { dangdi: 'Muốn biết ngựa có đau chân không thì xem nước kiệu trên đường thẳng: đầu gật lên khi chân đau chạm đất.', nhay: 'Khi tiếp đất, một chân trước chịu gấp đôi hơn trọng lượng cả con. Đếm số cú nhảy mỗi tuần quan trọng hơn chiều cao.' } }
  ],
  close: { title: 'Lời kết: trở lại Rio', verb: 'xem', t: [
    '<p>Trên bục, Skelton khóc. Ông giải nghệ lần nữa năm sau, cùng ngày với Big Star. Hai vận động viên chia tay khán giả trong cùng một buổi lễ.' + C('rio', '▸ Xem lại Rio') + '</p>',
    '<p>Xem lại bảng sáu cặp. Giờ bạn hiểu vì sao 42,82 không nhanh nhất mà vẫn thắng, và vì sao vào đầu tiên lại là một lợi thế: chỉ cần sạch, để người khác phải liều.' + C('rio', '▸ Sáu cặp, sáu quyết định') + '</p>',
    '<p>Ai là vận động viên? Con ngựa cho sức bật, người cho điểm giậm. Bỏ một trong hai thì không còn cú nhảy nào. Người 58 tuổi thắng được vì phần của ông là <b>phán đoán</b>, thứ không già theo cơ bắp.' + C('dung', '▸ Một cú nhảy đúng') + '</p>'
  ], challenge: [
    '<p>Nhắm mắt nghe tiếng vó trong ba clip khác nhau, đoán dáng đi. Mở mắt kiểm tra.</p>',
    '<p>Xem một bài nhảy rào, đoán trước rào nào sẽ rơi chỉ bằng cách nhìn bước cuối.</p>',
    '<p>Quay chậm một cú nhảy, đo khoảng cách giậm và khoảng cách đáp so với chiều cao rào. Có cân đối không?</p>'
  ] },
  warn: '<p><b>Khi có người ngã ngựa</b></p><ul><li>Giữ ngựa trước, cho người khác lại gần sau.</li><li>Đau cổ, đau lưng, tê tay chân: <b>không cho ngồi dậy</b>, không tháo mũ, gọi 115.</li><li>Đập đầu thì nghỉ ít nhất trong ngày, dù thấy bình thường. Nôn, lơ mơ, nhức đầu tăng: đi cấp cứu.</li><li>Bị ngựa cắn, đá rách da: rửa sạch, khám và hỏi về tiêm uốn ván.</li></ul>',
  next: [
    ['Dressage: ngựa có biết nghe nhạc không?', 'Giám khảo chấm gì, ngựa thật sự nghe gì.'],
    ['Buổi đầu ở câu lạc bộ ngựa', 'Từ chải lông tới vòng đi bước đầu tiên.'],
    ['Ngựa đua Bắc Hà', 'Nông dân, ngựa thồ, không yên.']
  ]
};
window.GUIDE.deep = {
  nhay: [
    ['Cơ chế: đường bay của nửa tấn', '<div class="calc">Rào 1,60 m. Trọng tâm ngựa khi đứng: khoảng 1,2 m.<br>Để thân qua rào, trọng tâm phải lên khoảng 1,9 m, tức thêm 0,7 m.<br>Tốc độ đứng cần có: √(2 × 9,81 × 0,7) ≈ 3,7 m/s.<br>Thời gian trên không: 2 × 3,7 ÷ 9,81 ≈ 0,75 s. Đi tới 6 m/s: bay xa khoảng 4,5 m.</div><p>Các con số vóc dáng là giá trị điển hình. Giậm giữa đường bay thì đỉnh ở ngay trên rào.</p>'],
    ['Số liệu: lượt nhảy lại ở Rio', '<table class="mini"><tr><th>Người</th><th>Lỗi</th><th>Giây</th></tr><tr><td>Skelton</td><td>0</td><td>42,82</td></tr><tr><td>Fredricson</td><td>0</td><td>43,35</td></tr><tr><td>Lamaze</td><td>4</td><td>42,09</td></tr><tr><td>Guerdat</td><td>4</td><td>43,08</td></tr><tr><td>Farrington</td><td>8</td><td>42,23</td></tr><tr><td>Al-Thani</td><td>8</td><td>45,03</td></tr></table>']
  ],
  nguoi: [
    ['Lịch sử: Lis Hartel, 1952', '<p>Trước 1952, thi biểu diễn ngựa ở Olympic chỉ dành cho sĩ quan nam. Năm phụ nữ được dự, Lis Hartel của Đan Mạch đoạt huy chương bạc. Bà bị bại liệt, chân từ gối trở xuống gần như không cử động, phải có người bế lên ngựa. Người Thụy Điển thắng huy chương vàng năm ấy đã đỡ bà lên bục.</p>']
  ],
  ngua: [
    ['Tranh luận: có nên giữ môn ngựa ở Olympic?', '<p class="debate"><b>Phía bỏ:</b> con vật không tự chọn thi đấu; đắt đỏ; vài vụ ngược đãi bị phanh phui. <b>Phía giữ:</b> nơi duy nhất nam nữ thi chung, ngựa đỉnh cao được chăm hơn đa số ngựa khác, và luật bị nhìn vào thì mới tốt lên. Sau Tokyo 2020, năm môn phối hợp hiện đại đã bỏ phần ngựa.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>Đức, Anh, Pháp, Hà Lan, Thụy Điển, Bỉ, Mỹ</b>. Ở Mông Cổ, Kazakhstan, ngựa là đời sống hằng ngày.</p><p>Ở <b>Việt Nam</b>, nổi tiếng nhất là đua ngựa Bắc Hà (Lào Cai): nông dân cưỡi ngựa thồ, không yên, không bàn đạp. Tháng 8/2025, cuộc thi cưỡi ngựa băng đồng đầu tiên diễn ra ở Madagui, Lâm Đồng.</p>',
    '<p>Cuộc thi ở Madagui có 20 người từ 9 câu lạc bộ, đường dài 1.800 m qua suối và rừng. Môn nhảy rào ở Việt Nam còn rất mới, nhưng số câu lạc bộ tăng mỗi năm. Hội đua Bắc Hà thường vào đầu tháng 6 và dịp Quốc khánh.</p>',
    '<p>Chi phí là rào cản thật: ngựa ăn mỗi ngày dù có thi hay không. Các nước mạnh giải bài toán bằng trường ngựa công cộng, nơi trẻ em cưỡi chung ngựa của câu lạc bộ. Đức có hàng nghìn câu lạc bộ như vậy.</p>'
  ],
  events: [
    ['Chung kết World Cup nhảy rào và biểu diễn', '22–28/3/2027', 'Gothenburg, Thụy Điển', 'nền tảng trực tuyến của FEI; đoạn hay trên YouTube'],
    ['Badminton Horse Trials', '5–9/5/2027', 'Anh', 'nền tảng trực tuyến của ban tổ chức'],
    ['CHIO Aachen', '25/6–4/7/2027', 'Đức', 'đài Đức; nền tảng trực tuyến quốc tế'],
    ['Đua ngựa Bắc Hà', 'thường tháng 6 và dịp 2/9', 'Bắc Hà, Lào Cai', 'đến xem trực tiếp; xem lịch của huyện trước khi đi'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
