/* Nội dung bài "Parkour cho người mới" – khung ở js/guide.js, minh họa ở stage-parkour.js
   Viết 22/12/2026. Raymond Belle và Việt Nam theo Việt Nam News; lịch sử theo Wikipedia; kết quả Brno 2026 theo Parkour Earth. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'parkour-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: gốc rễ ở Đà Lạt', t: [
    '<p>Có một cậu bé tên Raymond Belle, sinh ở Việt Nam, mất cha, được đưa vào trường của quân đội Pháp ở Đà Lạt. Ở đó cậu học vượt chướng ngại vật thật nhanh. Cậu gọi cách di chuyển của mình là “le parcours”: con đường đi qua.' + C('vuot', 'Vượt một bức tường') + '</p>',
    '<p>Nhiều năm sau, ở ngoại ô Paris, con trai ông là David đem bài học ấy ra dùng với cầu thang, lan can và mái nhà để xe. Mấy người bạn tập cùng. Rồi cả thế giới tập theo. Chữ “parcours” đổi một chút, thành <b>parkour</b>.' + C('nhay', 'Nhảy chính xác') + '</p>',
    '<p>Vậy là môn thể thao của những thanh niên áo hoodie trên mạng có một nhánh rễ mọc từ cao nguyên Lâm Viên. Với người cha, đó là cách sống sót. Với người con, đó là cách <b>tự do</b>. Còn với bạn hôm nay, nó bắt đầu từ một việc rất nhỏ: học đáp xuống cho êm.' + C('gap', 'Đáp êm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: thành phố đổi nghĩa', t: [
    '<p>Bức tường thấp ở công viên, bạn đi ngang mỗi ngày. Sau một tháng tập, bạn không thấy bức tường nữa. Bạn thấy một câu hỏi.' + C('vuot', 'Một câu trả lời') + '</p>',
    '<p>Người giỏi thật chuyển động rất <b>im</b>. Nhảy ba mét, đáp xuống không nghe tiếng. Tiếng động là năng lượng bị phí, mà năng lượng phí thì đầu gối trả.' + C('lan', 'Nghe sự im lặng') + '</p>',
    '<p>Mạng xã hội cho bạn xem mái nhà cao tầng. Người tập lâu năm cho bạn xem một gờ đá cao ngang mắt cá, và họ nhảy vào đó hai trăm lần cho tới khi lần nào cũng đúng chỗ. David Belle nói đại ý: nhảy được một lần thì chưa tính là nhảy được.</p>'
  ] },
  blocks: {
    tiep: { title: 'Đáp đất: bài đầu tiên và cũng là bài cuối cùng', t: [
      '<ul><li>Chạm bằng <b>nửa trước</b> bàn chân.</li><li>Đầu gối gập theo hướng mũi chân, không chụm vào nhau.</li><li>Tay chạm nhẹ đất nếu cần.</li><li>Nghe thấy tiếng “bịch” là chưa đạt.</li></ul><p>' + C('cung', 'Đáp cứng') + C('gap', 'Đáp gập gối') + '</p>',
      '<p>Cùng một độ cao, dừng trong quãng ngắn thì lực lớn, dừng trong quãng dài thì lực nhỏ. Gập gối là cách kéo dài quãng dừng.' + C('cung', 'Xem cột lực') + ' Rơi từ một mét, đáp cứng lực trung bình gấp chừng 11 lần cân nặng. Gập sâu thì còn khoảng 3 đến 4 lần.</p>',
      '<p>Rơi cao hơn, hoặc còn đà chạy, thì <b>lăn vai</b>: chuyển hướng rơi thành hướng lăn, lực rải theo đường chéo từ một bên vai xuống hông bên kia.' + C('lan', 'Lăn vai') + ' Đừng lăn trên cột sống. Học trên cỏ, từ tư thế ngồi xổm, hai tuần rồi mới đứng.</p>'
    ] },
    nhay: { title: 'Nhảy chính xác: đứng yên được mới tính', t: [
      '<p>Nhảy từ vạch này sang vạch kia và <b>dừng lại</b>. Không bước thêm, không chới với. Vẽ phấn xuống sân là có chỗ tập.' + C('nhay', 'Xem') + '</p>',
      '<p>Mắt nhìn chỗ đáp trước khi nhảy và cho tới khi chân chạm. Tay vung từ sau ra trước, hông duỗi hết, gối co lên, rồi đưa hai bàn chân ra trước để đón mép. Trọng lượng lúc đáp nằm ngay trên bàn chân.</p>',
      '<p>Khoảng cách nên tập là khoảng bạn làm đúng <b>chín trên mười</b> lần. Đúng mười trên mười thì xa thêm nửa bàn chân. Dưới bảy thì gần lại. Độ cao thì khác: thêm độ cao là thêm hậu quả chứ không thêm kỹ năng, nên hãy để nó đứng yên thật lâu.</p>'
    ] },
    vuot: { title: 'Vượt vật cản: tay đặt, người qua', t: [
      '<p>Bức tường ngang hông: đặt một tay, đưa chân bên kia qua, bước tiếp. Cú ấy tên là <b>bước an toàn</b> (safety vault). Nghe tên là biết nên học trước.' + C('vuot', 'Xem') + '</p>',
      '<p>Khi quen: <b>lazy vault</b>, lướt chéo bên hông; rồi <b>kong</b>, hai tay chống, hai chân co giữa hai tay, như con khỉ. Mỗi cú có một việc: qua chéo, qua thẳng, qua nhanh.</p>',
      '<p>Kong là cú làm nhiều người gãy răng nhất, vì mũi chân vướng mép tường là mặt lao xuống trước. Tập trên hộp thấp có đệm, hai tay đẩy ra <b>sau</b> chứ không chỉ chống xuống, và luôn có lối thoát: nghi ngờ thì đặt một chân lên, đứng lại, cười.</p>'
    ] },
    leo: { title: 'Leo: đôi tay và sự kiên nhẫn', t: [
      '<p>Đạp tường để lên cao, hai tay bám mép, rồi kéo người lên. Bước đầu chỉ cần treo người được 20 giây và kéo xà được vài cái.</p>',
      '<p>Đạp tường: chân đặt ngang hông, đẩy <b>lên</b>, không đẩy ra. Người mới hay đặt chân quá thấp nên trượt. Khi đã bám được mép, hai chân đi lên tường như đi cầu thang, vai vượt mép rồi mới chống thẳng tay.</p>',
      '<p>Leo xuống là phần bị quên. Trước khi leo lên đâu, hãy hỏi: xuống bằng đường nào? Người tập có kỷ luật luôn biết đường xuống trước. Không biết thì đứng dưới.</p>'
    ] },
    luat: { title: 'Thi đấu, và cuộc cãi nhau về thi đấu', t: [
      '<p>Có ba kiểu thi: <b>speed</b>, chạy qua chướng ngại nhanh nhất; <b>skill</b>, vượt từng thử thách khó; <b>style</b>, biểu diễn trong thời gian giới hạn, giám khảo chấm.</p>',
      '<p>Nhiều người tập cho rằng parkour không nên có huy chương. Họ sợ cái đẹp của việc tự vượt mình bị thay bằng bảng điểm. Khi liên đoàn thể dục quốc tế (FIG) muốn quản lý môn này, cộng đồng lập một tổ chức riêng năm 2017, tên là Parkour Earth.</p>',
      '<p>Vì thế có tới hai, ba thứ cùng tên “vô địch thế giới”: của FIG năm 2022 và 2024 ở Nhật, của Parkour Earth ở Brno, Cộng hòa Séc, cuối tháng 10/2026, và của giải Sport Parkour League ở Vancouver. Ở Brno, Edward Scott người Anh thắng cả speed lẫn skill. Khi đọc tin, hãy xem ai tổ chức.' + C('nhay', 'Skill là đây') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu: ba tháng trên mặt đất', t: [
      '<ul><li>Giày chạy đế mềm, bám tốt. Không cần giày riêng.</li><li>Chỗ tập: công viên, bồn cây thấp, vạch sân.</li><li>Tháng đầu: chỉ đáp đất, nhảy vạch, bò bốn chân giữ thăng bằng.</li><li>Đi với bạn hoặc lớp có thầy.</li></ul>',
      '<p>Mỗi buổi một giờ: 15 phút làm nóng, 25 phút một kỹ thuật, 15 phút sức mạnh (ngồi xổm, chống đẩy, treo xà), 5 phút thả lỏng. Hai, ba buổi một tuần, xen ngày nghỉ. Gân chậm hơn cơ, mà môn này sống nhờ gân.</p>',
      '<p>Xin phép nơi mình tập. Lau dấu giày trên tường. Có người đi bộ thì dừng lại nhường. Danh tiếng của parkour ở khu phố bạn nằm trong tay người đang tập hôm nay. Ở Hà Nội có nhóm Highnoy hoạt động đã nhiều năm; một thành viên, Đào Đức Hiếu, từng vô địch một giải châu Á ở Singapore năm 2016.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Traceur</b>: người tập parkour, tiếng Pháp nghĩa là người vạch đường.</li><li><b>Precision</b>: nhảy chính xác.' + C('nhay', 'Xem') + '</li><li><b>Roll</b>: lăn vai.' + C('lan', 'Xem') + '</li></ul>',
      '<ul><li><b>Vault</b>: vượt vật cản có chống tay.' + C('vuot', 'Xem') + '</li><li><b>Wall run</b>: đạp tường chạy lên.</li><li><b>Climb-up</b>: kéo người qua mép tường.</li></ul>',
      '<ul><li><b>Freerunning</b>: nhánh thiên về nhào lộn, biểu diễn, do Sébastien Foucan phổ biến.</li><li><b>Yamakasi</b>: nhóm bạn đầu tiên ở Lisses.</li><li><b>Méthode naturelle</b>: phương pháp tập tự nhiên của Georges Hébert, gốc xa của các bãi tập vượt chướng ngại.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người chưa từng nhảy tường', icon: '🧱', intro: 'Tôi ba mươi tuổi, sợ độ cao, đầu gối kêu lách cách.', order: ['tiep', 'batdau', 'nhay', 'vuot', 'leo', 'luat', 'thuatngu'],
      notes: { tiep: 'Tập xuống từ một bậc thềm 20 phân. Đáp không tiếng động mười lần liền là đạt.', batdau: 'Sợ độ cao là một người bạn tốt. Cứ để nó đi cùng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👦', intro: 'Con tôi xem video nhảy mái nhà. Tôi nên cấm hay nên đăng ký lớp?', order: ['batdau', 'tiep', 'luat', 'nhay', 'vuot', 'leo', 'thuatngu'],
      notes: { batdau: 'Đăng ký lớp. Đứa trẻ có thầy sẽ thấy cái video mái nhà kia là dở, và nói cho bạn biết vì sao.', tiep: 'Hỏi con: “Hôm nay đáp có nghe tiếng không?” Câu ấy hay hơn “Có ngã không?”.' } },
    { id: 'chay-bo', name: 'Người chạy bộ', icon: '🏃', intro: 'Tôi chạy thẳng mười năm. Tới cái bồn cây thì tôi đi vòng.', order: ['vuot', 'tiep', 'nhay', 'batdau', 'leo', 'luat', 'thuatngu'],
      notes: { vuot: 'Chèn hai bức tường thấp vào đường chạy quen. Buổi chạy bỗng trẻ ra.', tiep: 'Học đáp êm giúp luôn cho dáng chạy: bước ngắn, chân dưới người, nghe tiếng mà sửa.' } },
    { id: 'tap-gym', name: 'Người tập tạ', icon: '🏋️', intro: 'Tôi nâng được 120 cân. Rồi tôi nhảy qua một cái vạch và ngã.', order: ['nhay', 'leo', 'tiep', 'vuot', 'batdau', 'luat', 'thuatngu'],
      notes: { nhay: 'Bạn thừa sức. Cái thiếu là phanh. Tập nhảy ngắn và dừng hẳn.', leo: 'Người nặng nên lên độ khó chậm: gân khuỷu chịu cả thân người mỗi lần kéo.' } },
    { id: 'khan-gia', name: 'Người xem cho đã mắt', icon: '🎬', intro: 'Xem Casino Royale xong tôi nhìn cái cần cẩu nào cũng thấy lối đi.', order: ['luat', 'nhay', 'tiep', 'vuot', 'leo', 'batdau', 'thuatngu'],
      notes: { luat: 'Xem speed trước, dễ hiểu nhất. Rồi xem skill để biết vì sao mọi người ồ lên.', nhay: 'Nhìn bàn chân lúc đáp. Có nhích thêm không? Đó là khác biệt giữa giỏi và rất giỏi.' } }
  ],
  close: { title: 'Lời kết: trở lại con đường', verb: 'tập', t: [
    '<p>Raymond Belle học cách đi qua vì ông không có lựa chọn khác. Con trai ông đi qua vì ông muốn.' + C('vuot', '▸ Đi qua') + '</p>',
    '<p>Có những bức tường ngoài đời không có cách nào tránh. Người tập parkour nhìn chúng rất lâu, thử chỗ thấp trước, ngã, đứng dậy, thử lại. Rồi một hôm tay đặt lên, người sang bên kia, và họ ngoái nhìn: ồ, nó chỉ cao tới hông.</p>',
    '<p>Ra công viên, vẽ một vạch phấn, lùi hai bàn chân. Nhảy vào, đứng yên. Vậy là bạn đã đi trên con đường bắt đầu từ Đà Lạt.' + C('nhay', '▸ Đứng yên trên vạch') + '</p>'
  ], challenge: [
    '<p>So ba kiểu đáp trên hình. Kiểu nào cột lực thấp nhất? Vì sao không phải lúc nào cũng dùng kiểu ấy?</p>',
    '<p>Đi quanh khu nhà, tìm ba bức tường thấp hơn hông mà bạn có thể vượt bằng bước an toàn. Mới tìm thôi, chưa cần vượt.</p>',
    '<p>Ngoài đời: nhảy hai chân vào một vạch phấn cách một mét, mười lần. Đếm số lần chân không nhích thêm. Tuần sau đếm lại.</p>'
  ] },
  warn: '<p><b>Ba điều không thương lượng</b></p><ul><li>Không tập trên mái nhà, lan can cao, công trường. Độ cao không dạy bạn điều gì mà mặt đất không dạy được.</li><li>Tập một mình thì chỉ tập trên mặt đất.</li><li>Kiểm tra bề mặt trước khi nhảy: ướt, rêu, lỏng thì bỏ.</li><li>Đau nhói ở gối, gót, cổ tay thì nghỉ. Trẻ em đang lớn đau dưới xương bánh chè kéo dài thì nên đi khám.</li></ul>',
  next: [
    ['Lăn vai từng bước', 'Từ ngồi xổm trên cỏ tới nhảy bậc thềm.'],
    ['Bài tập trong công viên', 'Một giờ, không cần dụng cụ.'],
    ['Lisses, thị trấn của Yamakasi', 'Bức tường đầu tiên của một môn thể thao.']
  ]
};
window.GUIDE.deep = {
  tiep: [
    ['Cơ chế: phép chia cứu đầu gối', '<div class="calc">lực trung bình ÷ cân nặng ≈ 1 + độ cao ÷ quãng dừng<br>rơi 1 m, dừng trong 10 cm → 1 + 1 ÷ 0,1 = 11 lần<br>rơi 1 m, dừng trong 40 cm → 1 + 1 ÷ 0,4 = 3,5 lần</div><p>Lực <b>cao nhất</b> trong thực tế còn lớn hơn số trung bình này. Quãng dừng 10 và 40 cm là giả định cho dễ thấy.</p>'],
    ['Tranh luận: parkour có nguy hiểm không', '<p class="debate"><b>Phía sợ:</b> có người đã chết khi nhảy mái nhà. <b>Phía tập:</b> đó là liều mạng trước máy quay, còn tập trong công viên thì chấn thương phần lớn là do đáp đất và va đập, giống nhiều môn khác. Hai câu cùng đúng. Bạn chọn câu nào là do bạn chọn chỗ tập nào.</p>']
  ],
  luat: [
    ['Số liệu: ai thắng ở Brno 2026', '<table class="mini"><tr><td>Speed</td><td>Edward Scott (Anh), Taylor Carpenter (Mỹ)</td></tr><tr><td>Skill</td><td>Edward Scott (Anh), Camila Stefaniu (Brazil)</td></tr><tr><td>Style</td><td>Larry Vivar (Mỹ), Isa Janssen (Hà Lan)</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê ở <b>Pháp</b>. Mạnh ở Anh, Mỹ, Hà Lan, Séc, Nhật Bản.</p>',
    '<p>Ở Việt Nam, parkour sống trong công viên và phòng tập nhỏ, chưa có liên đoàn riêng. Tìm nhóm ở thành phố bạn trên mạng, tới xem một buổi trước khi nhảy.</p>',
    '<p>Ở Anh, parkour được công nhận chính thức là một môn thể thao, nên có công viên parkour, có bằng huấn luyện viên, và trường học dạy trong giờ thể dục. Đó là khác biệt lớn: môn này an toàn hơn hẳn ở nơi nó được coi là đàng hoàng. Lịch thi 2027 của FIG và Parkour Earth, tới ngày 22/12/2026 tôi chưa thấy công bố.</p>'
  ],
  events: [
    ['Cúp thế giới Parkour của FIG', 'lịch 2027 chưa thấy công bố', 'năm 2026 có chặng Montpellier, Istanbul', 'kênh YouTube của FIG'],
    ['Vô địch thế giới Parkour Earth', 'chưa có lịch kỳ sau', 'kỳ 2026 ở Brno, Séc', 'xem lại trên trang parkourearth.org'],
    ['Sport Parkour League', 'thường vào tháng 8', 'Vancouver, Canada', 'kênh YouTube của giải']
  ]
};
})();
