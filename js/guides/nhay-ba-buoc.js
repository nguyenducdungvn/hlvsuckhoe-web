/* Nội dung bài "Nhảy ba bước cho người mới: hai kỷ lục trong hai mươi phút" – khung ở js/guide.js, minh họa ở stage-nhay-ba-buoc.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-ba-buoc-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai mươi phút ở Gothenburg', t: [
    '<p>Gothenburg, Thụy Điển, 7/8/1995. Jonathan Edwards, người Anh, cao 1,82 mét mà nặng có 71 ký, chạy lượt đầu tiên và bay <b>18,16 mét</b>. Kỷ lục thế giới.' + C('haimuoi', 'Xem hai lượt') + '</p>',
    '<p>Chừng hai mươi phút sau, lượt thứ hai: <b>18,29 mét</b>. Lại kỷ lục thế giới. Hơn ba mươi năm rồi, con số ấy vẫn đứng.' + C('edwards', '18,29 mét') + '</p>',
    '<p>Anh không phải người khỏe nhất sân hôm đó, và trông cũng không giống. Bài này xem ba cú bật nối nhau đi được mười tám mét bằng cách nào, và vì sao người nhẹ lại có lợi.' + C('luc', 'Mỗi lần chạm đất') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hòn đá thia lia', t: [
    '<p>Ném hòn đá dẹt xuống ao, nó nảy, nảy, nảy rồi mới chìm. Nhảy ba bước giỏi trông đúng như vậy: người <b>lướt</b> trên đường chạy, chạm nhẹ hai cái rồi bay vào cát.' + C('edwards', 'Ba lần bay') + '</p>',
    '<p>Nghe cũng hay. Tiếng chân của người giỏi đều như gõ nhịp: bộp, bộp, bộp. Người mới thì bộp, bộp bộp: nhịp giữa bị nuốt mất.' + C('tham', 'Nhịp giữa bị nuốt') + '</p>',
    '<p>Đây là môn của sự <b>tiết kiệm</b>. Có một mớ tốc độ, phải chia cho ba cú bật, và mỗi lần chạm đất lại bị đánh thuế. Ai tham ở cú đầu thì hết tiền ở cú cuối.' + C('dau', 'Tiêu trước') + C('cuoi', 'Để dành') + '</p>'
  ] },
  blocks: {
    nhip: { title: 'Cùng, khác, cát', t: [
      '<ul><li><b>Bước nhảy</b>: giậm chân nào, rơi xuống <b>đúng chân đó</b>.</li><li><b>Bước bộ</b>: rơi xuống <b>chân kia</b>.</li><li><b>Nhảy</b>: bay vào cát.' + C('edwards', 'Đếm chân') + '</li></ul>',
      '<p>Trái, trái, phải, cát. Hoặc phải, phải, trái, cát. Đếm nhầm là hỏng, dù nhảy xa tới đâu.' + C('saichan', 'Sai chân') + '</p>',
      '<p>Vì nhịp một và nhịp hai cùng dùng một chân, người ta thường để <b>chân khỏe</b> gánh hai nhịp đầu, chân kia lo cú cuối. Tay thì vung hai bên hoặc vung đôi, tùy trường phái.' + C('edwards', 'Nhìn chân') + '</p>'
    ] },
    chia: { title: 'Chia mười tám mét làm ba', t: [
      '<p>Nhịp giữa luôn <b>ngắn nhất</b>, khoảng ba phần mười tổng quãng đường. Hai nhịp kia chia nhau phần còn lại.' + C('can', 'Chia đều') + '</p>',
      '<p>Có người dồn vào nhịp đầu, có người để dành cho nhịp cuối. Cả hai đều từng cho nhà vô địch. Không có tỉ lệ đúng cho mọi người.' + C('dau', 'Dồn nhịp đầu') + C('cuoi', 'Để dành') + '</p>',
      '<p>Nhưng có một tỉ lệ sai: nhịp đầu quá cao, quá xa. Lúc rơi xuống, lực dội lớn tới mức chân khuỵu, nhịp giữa chỉ còn là cái chống đỡ. Đo từng nhịp trên cát mềm là cách chữa.' + C('tham', 'Quá tham') + '</p>'
    ] },
    luat: { title: 'Luật: ván xa hơn, đúng chân', t: [
      '<ul><li>Ván giậm cách hố cát ít nhất <b>13 mét</b> với nam, <b>11 mét</b> với nữ ở giải lớn.' + C('nu', 'Ván 11 mét') + '</li><li>Phải đúng chân.' + C('saichan', 'Sai chân') + '</li><li>Quá mép ván là hỏng, như nhảy xa.</li></ul>',
      '<p>Chân đang co mà quệt xuống đường chạy thì <b>không</b> tính là hỏng nữa. Ngày trước thì có, và gây cãi vã bất tận. Gió xuôi quá 2 m/s: tính hạng, không tính kỷ lục.</p>',
      '<p>Ở giải học sinh có thêm ván 7 hoặc 9 mét. Chọn ván quá xa là lỗi nguy hiểm nhất của người mới: không tới được hố cát, đáp bằng hai chân xuống nền cứng.' + C('nu', 'Từ ván tới cát') + '</p>'
    ] },
    kyluc: { title: 'Xa tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam</td><td>18,29 m</td><td>16,67 m</td></tr><tr><td>Nữ</td><td>15,74 m</td><td>14,15 m</td></tr></table><p>Kỷ lục Việt Nam: Nguyễn Văn Hùng (2013) và Vũ Thị Mến (2017).' + C('nu', '14,15 mét') + '</p>',
      '<p>15,74 mét của Yulimar Rojas, Venezuela, lập năm 2022. Đây là môn đầu tiên có nhà vô địch Olympic thời hiện đại: James Connolly, Mỹ, năm 1896. Nữ thì phải đợi đúng một trăm năm, tới 1996.' + C('edwards', 'Kỷ lục nam') + '</p>',
      '<p>Trước khi có 18,29, Edwards đã bay 18,43 mét hồi tháng 6/1995, nhưng gió xuôi 2,4 m/s nên không được công nhận. Ở lượt kỷ lục, ông giậm còn cách mép ván chừng 11 xăng-ti-mét. Tính từ mũi giày thì xa hơn 18,29 nữa.' + C('haimuoi', 'Hai lượt') + '</p>'
    ] },
    luc: { title: 'Cái giá mỗi lần chạm đất', t: [
      '<p>Đang bay nhanh cỡ một chiếc xe máy trong phố, rơi xuống <b>một chân</b>, và phải bật lên ngay. Chân ở trên đất chưa tới hai phần mười giây.' + C('luc', 'Ba lần chạm đất') + '</p>',
      '<p>Một nghiên cứu năm 2000 đo được lực đỉnh ở nhịp giữa tới <b>15,2 lần</b> trọng lượng cơ thể. Hiếm môn nào bắt một cái chân chịu thế. Vì vậy người nhẹ như Edwards có lợi.' + C('luc', '15 lần') + '</p>',
      '<p>Mỗi lần chạm đất lại lâu hơn một chút: 0,139, rồi 0,157, rồi 0,177 giây, vì tốc độ đã mất dần. Người giỏi là người mất ít. Họ quét bàn chân về sau ngay trước khi chạm, để đất không phanh họ lại.' + C('luc', 'So ba lần') + '</p>'
    ] },
    thu: { title: 'Muốn thử: trên cỏ, thật nhẹ', t: [
      '<p>Đứng trên <b>cỏ mềm</b>, không chạy đà. Đọc to “cùng, khác, đáp” và nhảy theo. Chỉ cần đúng chân, chưa cần xa.' + C('edwards', 'Đếm theo hình') + '</p>',
      '<ul><li>Rồi thêm 3 – 5 bước đà, vẫn trên cỏ.</li><li>Đặt ba vật mềm cách đều nhau để tập ba nhịp dài bằng nhau.</li><li>Mỗi buổi không quá 6 – 8 lần, mỗi tuần một, hai buổi.</li></ul>' + C('can', 'Ba nhịp đều'),
      '<p>Nên học nhảy xa trước, có chân khỏe và gót quen giậm rồi mới sang. Trẻ đang tuổi lớn hay đau gót và đầu gối, tập bật nhiều thì đau hơn. Đau là nghỉ, không phải là cố.' + C('luc', 'Vì sao phải nhẹ') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bước nhảy</b> (hop): cùng chân.</li><li><b>Bước bộ</b> (step): khác chân.</li><li><b>Nhảy</b> (jump): vào cát.</li></ul>',
      '<ul><li><b>w</b>: gió quá mức cho phép.</li><li><b>Ván 13, ván 11</b>: khoảng cách từ ván tới hố cát.</li></ul>',
      '<ul><li><b>Tỉ lệ nhịp</b>: phần trăm quãng đường mỗi nhịp.</li><li><b>Chạm chủ động</b>: quét chân về sau trước khi tiếp đất.</li><li><b>Thời gian tiếp đất</b>: càng ngắn càng ít mất tốc độ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Sao không nhảy một phát cho xong?', order: ['nhip', 'chia', 'luat', 'kyluc', 'luc', 'thu', 'thuatngu'],
      notes: { nhip: 'Nhắm mắt nghe tiếng chân. Ba tiếng đều nhau thì mở mắt ra xem con số.', kyluc: 'Vỗ tay theo nhịp khi vận động viên giơ tay xin. Họ thích thật.' } },
    { id: 'tre-em', name: 'Đứa trẻ chơi ô ăn quan, lò cò', icon: '🧒', intro: 'Đây là lò cò mà.', order: ['thu', 'nhip', 'chia', 'luat', 'luc', 'kyluc', 'thuatngu'],
      notes: { nhip: 'Đúng rồi, lò cò một cái, bước một cái, rồi nhảy bằng hai chân.', thu: 'Chơi lò cò trên đất mềm giỏi rồi thì môn này cháu học nhanh lắm.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🎽', intro: 'Gót chân tôi biết trước thời tiết.', order: ['chia', 'luc', 'nhip', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { chia: 'Nhịp giữa là nhịp của người kiên nhẫn. Phải đợi, đừng vội đặt chân.', luc: 'Tôi đếm số lần giậm trong tuần như người ta đếm tiền.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Em nào cũng muốn nhảy cú đầu thật xa.', order: ['thu', 'chia', 'luc', 'nhip', 'luat', 'kyluc', 'thuatngu'],
      notes: { chia: 'Tôi đặt cái nón ở nhịp hai và bắt các em nhìn nón, không nhìn hố cát.', luc: 'Đau ống chân kéo dài thì cho đi chụp. Gãy xương do mỏi không chờ hết mùa.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Một hệ nảy ba lần, mỗi lần mất năng lượng.', order: ['chia', 'luc', 'nhip', 'kyluc', 'luat', 'thu', 'thuatngu'],
      notes: { luc: 'Lực đỉnh kéo dài vài phần nghìn giây. Lấy trung bình cả lúc chạm đất thì chỉ vài lần cân nặng.', chia: 'Bài toán tối ưu có ba biến và một ràng buộc. Cơ thể giải bằng cảm giác.' } }
  ],
  close: { title: 'Lời kết: trở lại Gothenburg', verb: 'xem', t: [
    '<p>Ngày ấy Edwards bỏ qua phần lớn các lượt còn lại. Người về nhì, Brian Wellman, đạt 17,62 mét (có gió mạnh hơn mức cho phép), một thành tích rất tốt, và kém gần bảy mươi xăng-ti-mét.' + C('edwards', '▸ Xem lại 18,29') + '</p>',
    '<p>Xem lại, lần này đếm: cùng, khác, cát. Rồi nhìn hai lần chạm đất ngắn tới mức nào.' + C('edwards', '▸ Ba nhịp') + C('luc', '▸ Chạm đất') + '</p>',
    '<p>Cuối tháng 11/2026, ở sân Thống Nhất, Trần Văn Diện nhảy 15,89 mét, Hồ Trọng Mạnh Hùng 15,88. Sau ba cú bật và gần mười sáu mét, một xăng-ti-mét. Môn này công bằng một cách tàn nhẫn như vậy.' + C('motcm', '▸ Một xăng-ti-mét') + C('haimuoi', '▸ Hai mươi phút') + '</p>'
  ], challenge: [
    '<p>Trên cỏ, đứng yên và nhảy “cùng, khác, đáp”. Đo bằng bàn chân. Lần sau giảm cú đầu, tăng cú giữa. Có xa hơn không?</p>',
    '<p>Ghi âm tiếng chân của bạn khi nhảy ba bước. Ba tiếng có cách đều nhau không?</p>',
    '<p>Quay chậm một cú nhảy trên YouTube, bấm giờ từng nhịp bay. Nhịp nào ngắn nhất? Người ấy thuộc phái dồn đầu hay để dành?</p>'
  ] },
  warn: '<p><b>Trước khi nhảy</b></p><ul><li>Đừng nhảy ba bước trên xi măng, gạch.</li><li>Chọn ván gần, chắc chắn tới được hố cát.</li><li>Trẻ em chỉ tập nhẹ trên cỏ, không thi hết sức.</li><li>Đau gót, đau ống chân, đau gối khi giậm: nghỉ. Đau khi đi bộ hoặc về đêm: đi khám.</li></ul>',
  next: [
    ['Nhảy xa', 'Bỏ hai nhịp đầu, giữ lại cú cuối.'],
    ['Chạy các cự ly', 'Tốc độ là cái vốn để chia làm ba.'],
    ['Bóng rổ', 'Hai bước lên rổ, người anh em của ba bước.']
  ]
};
window.GUIDE.deep = {
  chia: [
    ['Cơ chế: vì sao tham nhịp đầu thì thua', '<p>Bay càng cao thì rơi càng mạnh. Nhịp đầu cao thêm 10 cm, tốc độ rơi lúc chạm đất tăng theo, và cái chân duy nhất phải hãm hết chỗ ấy trước khi bật tiếp. Hãm lâu thì thân đi qua mất, nhịp giữa ngắn lại.</p><div class="calc">Rơi từ đỉnh cao hơn chỗ chạm 0,30 m: 2,4 m/s.<br>Rơi từ 0,45 m: 3,0 m/s, nhanh hơn khoảng 22%.<br>Năng lượng phải hãm: gấp 1,5 lần.</div><p>Các tỉ lệ trong minh họa là giả định để so sánh, không phải số đo của một người.</p>']
  ],
  luc: [
    ['Nghiên cứu: đo lực dưới bàn chân', '<p>Perttunen và cộng sự (J Sports Sci, 2000) cho vận động viên nhảy trên tấm đo lực và lót cảm biến trong giày. Thời gian tiếp đất ba lần giậm là 0,139, 0,157 và 0,177 giây. Lực đỉnh ở nhịp giữa trung bình bằng 15,2 lần trọng lượng cơ thể. <a href="https://doi.org/10.1080/026404100402421" rel="noopener">Bài gốc</a>.</p>']
  ],
  luat: [
    ['Tranh luận: sao không bỏ luật đúng chân?', '<p class="debate"><b>Phía hỏi:</b> cho nhảy tùy ý ba lần, xem kiểu nào xa nhất, như nhảy cao đã làm. <b>Phía giữ:</b> bỏ luật ấy thì thành môn khác, và ba nhịp cùng một chân có thể làm hỏng cái chân. Thật ra người xưa đã thử nhiều kiểu: các kỳ thi ở Ireland thế kỷ 19 có cả kiểu hai nhịp cùng chân rồi nhảy, chính Connolly thắng năm 1896 bằng kiểu đó.</p>']
  ],
  kyluc: [
    ['Số liệu: hơn nhau một xăng-ti-mét', '<table class="mini"><tr><th>Cuộc thi</th><th>Nhất</th><th>Nhì</th></tr><tr><td>Đại hội toàn quốc 2026, nam</td><td>Trần Văn Diện 15,89</td><td>Hồ Trọng Mạnh Hùng 15,88</td></tr><tr><td>Đại hội toàn quốc 2026, nữ</td><td>Hà Thị Thúy Hằng 13,52</td><td>Vũ Thị Ngọc Hà 13,38</td></tr><tr><td>SEA Games 33, nam</td><td>Hồ Trọng Mạnh Hùng 16,33</td><td>Anura (Malaysia) 16,29</td></tr></table><p>Thúy Hằng lên ngôi nhất ở lượt nhảy cuối cùng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Cuba</b> và những người gốc Cuba nhảy cho Tây Ban Nha, Bồ Đào Nha, Ý; nữ có <b>Venezuela, Dominica, Cuba</b>. Ở <b>Việt Nam</b>, đây là môn ta hay có huy chương SEA Games, cả nam lẫn nữ.</p>',
    '<p>Khán giả vỗ tay theo nhịp là truyền thống của môn này. Ngồi xem ở sân, thấy vận động viên giơ tay lên đầu vỗ là họ đang xin bạn. Vỗ chậm rồi nhanh dần theo bước chạy.</p>',
    '<p>Cuba nhỏ, nghèo, mà sinh ra gần hết những người nhảy ba bước giỏi. Người ta hay nói tới các thầy ở đó, tới cách tập bật nhảy từ nhỏ trên nền mềm, tới việc đứa trẻ nào có chân nảy cũng được để ý. Tài năng thì nơi nào cũng có. Con mắt nhìn ra nó thì hiếm hơn.</p>'
  ],
  events: [
    ['Diamond League', 'tháng 5 – 8/2027', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân, ngồi ngang ván giậm'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
