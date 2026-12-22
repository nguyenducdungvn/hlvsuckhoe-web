/* Nội dung bài "Lặn cho người mới" – khung ở js/guide.js, minh họa ở stage-lan.js
   Viết 22/12/2026. Hải nữ Jeju theo Science News và UNESCO; an toàn theo DAN; kỷ lục theo Wikipedia, SSI; Nguyễn Thành Lộc theo Cục Thể dục thể thao. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'lan-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: những bà cụ bảy mươi tuổi ở Jeju', t: [
    '<p>Đảo Jeju, Hàn Quốc. Mỗi sáng, một nhóm phụ nữ mặc đồ lặn đi xuống biển bắt bào ngư. Không bình khí. Tuổi trung bình của họ là <b>bảy mươi</b>. Người ta gọi họ là haenyeo, hải nữ.' + C('jeju', 'Lặn cùng các bà') + '</p>',
    '<p>Các nhà khoa học gắn máy đo lên bảy người và đếm 1.786 lần lặn. Mỗi lần chỉ chừng 11 giây, sâu một tới năm mét. Nổi lên thở 9 giây, rồi xuống tiếp. Hơn nửa thời gian làm việc, họ ở dưới nước.' + C('jeju', 'Xem nhịp') + '</p>',
    '<p>Nhìn các bà, ta học được điều mà người mới hay hiểu ngược. Lặn giỏi không phải là nín thật lâu. Lặn giỏi là lên khi <b>vẫn còn dư</b>, để ngày mai lại xuống. UNESCO ghi danh văn hóa hải nữ năm 2016. Trước mỗi chuyến, họ cầu thần biển Jamsugut cho bình an, rồi người lành nghề dẫn người mới đi.' + C('s5', 'Năm mét') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chỗ không ai gọi được mình', t: [
    '<p>Đầu vừa chìm xuống, tiếng ồn tắt. Chỉ còn tim mình đập, chậm dần.' + C('s5', 'Xuống năm mét') + '</p>',
    '<p>Nắng xuyên qua mặt nước thành những dải sáng lắc lư trên cát. Một con cá nhỏ dừng lại nhìn bạn, chẳng ngạc nhiên gì. Bạn lơ lửng, không nặng, không vội, và không trả lời tin nhắn nào.</p>',
    '<p>Khi mặt chạm nước và ta nín thở, nhịp tim tự chậm lại, máu dồn về tim và não. Cá voi có phản xạ ấy, hải cẩu có, em bé cũng có. Bạn không phải học. Bạn chỉ <b>nhớ lại</b>.</p>'
  ] },
  blocks: {
    kieu: { title: 'Ba cách nhìn xuống biển', t: [
      '<ul><li><b>Bơi với ống thở</b> (snorkeling): nổi trên mặt, nhìn xuống. Ai bơi được là chơi được.</li><li><b>Lặn bình khí</b> (scuba): thở dưới nước, có thầy, có bằng.</li><li><b>Lặn tự do</b> (freediving): một hơi thở, xuống rồi lên.</li></ul>',
      '<p>Ở Nha Trang, Phú Quốc, Phú Quý, người ta hay chào “lặn trải nghiệm” với bình khí: thầy giữ bạn suốt buổi, sâu vài mét. Muốn tự đi với bạn lặn thì học khóa vỡ lòng 3 – 4 ngày. Lặn tự do cũng có khóa hai, ba ngày, và đừng bỏ qua dù bạn bơi giỏi.</p>',
      '<p>Nguy hiểm của hai môn khác hẳn nhau. Bình khí: bạn thở khí nén, nên <b>nín thở khi nổi lên</b> là vỡ phổi. Lặn tự do: bạn mang đúng một phổi khí từ mặt nước, nó co rồi giãn về như cũ, nhưng bạn có thể ngất.' + C('s20', 'Phổi co giãn') + ' Đừng đem thói quen môn này sang môn kia.</p>'
    ] },
    ap: { title: 'Áp suất: phần đông nhất ở mười mét đầu', t: [
      '<p>Càng xuống sâu, nước càng ép. Xuống 10 mét, không khí trong phổi co lại còn <b>một nửa</b>.' + C('s10', 'Mười mét') + '</p>',
      '<p>10 mét đầu ép một nửa. 10 mét kế chỉ ép thêm từ một nửa còn một phần ba.' + C('s20', 'Hai mươi') + C('s30', 'Ba mươi') + ' Thay đổi lớn nhất nằm ngay gần mặt nước, đúng chỗ người mới hay chủ quan.</p>',
      '<p>Phổi co thì người nặng tương đối hơn trong nước. Ở vài mét đầu bạn phải đạp để xuống. Tới chừng 10 – 15 mét thì đứng yên. Sâu hơn, bạn <b>rơi</b> tự do, và phải đạp để lên. Người lặn tính sẵn sức cho chiều về, vì chiều về mới là chiều leo dốc.' + C('s30', 'Chiều về') + '</p>'
    ] },
    tai: { title: 'Tai: đau là đã muộn', t: [
      '<p>Màng nhĩ bị nước ép vào trong. Phải <b>bù khí</b> từ bên trong: bịt mũi, thổi thật nhẹ cho tới khi nghe “bụp”.' + C('taibu', 'Có bù') + C('taikhong', 'Không bù') + '</p><p>Làm ngay từ mét đầu tiên, và cứ mỗi mét một lần.</p>',
      '<p>Không bù được thì <b>lên lại một mét</b>, thử lại nhẹ nhàng. Không được nữa thì hôm nay nghỉ. Đừng bao giờ cố xuyên qua cơn đau: màng nhĩ có thể rách, nước lạnh tràn vào làm bạn chóng mặt mất hướng ngay dưới nước.</p>',
      '<p>Bịt mũi thổi mạnh từ phổi (Valsalva) dễ hiểu mà khó dùng khi chúc đầu xuống. Người lặn tự do học <b>Frenzel</b>: khóa họng lại, dùng lưỡi như cái pít-tông đẩy khí lên tai. Tập trên giường, trước gương, mỗi ngày năm phút. Đang nghẹt mũi thì không lặn, và đừng xịt thuốc thông mũi để ráng.' + C('taibu', 'Xem màng nhĩ') + '</p>'
    ] },
    ngat: { title: 'Vì sao không bao giờ lặn một mình', t: [
      '<p>Người lặn tự do có thể <b>ngất mà không báo trước</b>, thường là khi đã gần tới mặt nước. Có người kèm, họ được kéo lên, thở lại sau vài giây. Không có ai thì chết đuối.</p><p>Hồ bơi cũng vậy. Nước ngang ngực cũng vậy.' + C('kem', 'Một xuống, một canh') + '</p>',
      '<p>Vì sao thở dốc trước khi lặn lại nguy hiểm? Cảm giác “ngộp” do khí thải CO₂ tăng, chứ không phải do thiếu oxy. Thở dốc xả bớt CO₂, nên bạn hết thấy ngộp trong khi oxy vẫn cạn.' + C('thothuong', 'Thở thường') + C('thodoc', 'Thở dốc') + ' Cái chuông báo động bị tắt.</p>',
      '<p>Khi nổi lên, áp suất giảm, oxy trong phổi loãng đi rất nhanh, nên mười mét cuối là chỗ hay ngất nhất, và cả vài giây <b>sau khi</b> đã ngoi lên. Tổ chức an toàn lặn DAN khuyên người canh phải nhìn bạn mình ít nhất 30 giây sau khi nổi. Nghỉ trên mặt nước tối thiểu gấp đôi thời gian vừa lặn.' + C('kem', 'Luật của đôi') + '</p>'
    ] },
    kythuat: { title: 'Kỹ thuật: ít mà êm', t: [
      '<ol><li>Nằm sấp trên mặt nước, thở bằng ống, thật chậm, hai phút.</li><li>Một hơi vào đầy, nhả ống ra khỏi miệng.</li><li>Gập người ở hông, đưa hai chân lên trời.</li><li>Để sức nặng của chân đẩy bạn xuống, rồi mới đạp.</li></ol>',
      '<p>Đạp chân từ hông, gối gần thẳng, biên độ vừa. Mặt nhìn vào sợi dây trước mặt, đừng ngửa cổ nhìn đáy. Cằm thu vào thì tai cũng dễ bù hơn.' + C('s10', 'Xem dáng') + '</p>',
      '<p>Thứ tốn oxy nhất là sự căng thẳng. Hàm cắn chặt, vai gồng, tay nắm: thả hết ra. Người giỏi dùng ít sức tới mức trông như đang ngủ. Khi lên tới mặt nước, <b>thở vào trước</b>: hít nhanh, giữ một nhịp, thở ra nửa hơi, hít tiếp, ba lần. Đó là lúc cần oxy nhất.</p>'
    ] },
    batdau: { title: 'Bắt đầu: bốn việc trước khi ra biển', t: [
      '<ul><li>Bơi được 200 mét liền, thả nổi được 10 phút.</li><li>Khám nếu có bệnh tim, hen, động kinh, viêm tai, từng tràn khí phổi, hoặc đang mang thai.</li><li>Học với thầy có bằng còn hạn (AIDA, SSI, PADI, CMAS…).</li><li>Mặt nạ thử trên mặt: hít mũi một cái, buông tay, nó phải dính.</li></ul>',
      '<p>Khóa lặn tự do vỡ lòng thường gồm lý thuyết, hồ bơi và hai buổi biển tới 10 – 20 mét. Phần quý nhất là phần <b>cứu hộ</b>. Thầy nào làm qua loa phần ấy thì tìm thầy khác.</p>',
      '<p>Đừng đạp chân gần san hô: một cú quạt vây bẻ gãy thứ mọc mất mười năm. Mặc áo chống nắng dài tay thay cho kem. Không sờ, không cho cá ăn, không nhặt gì về. Lặn bình khí xong thì chờ ít nhất 18 – 24 giờ mới đi máy bay hoặc lên đèo cao, và đừng lặn tự do ngay sau khi lặn bình khí.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bù áp</b> (equalize): đẩy khí lên tai cho cân.' + C('taibu', 'Xem') + '</li><li><b>Bạn lặn</b> (buddy): người canh cho bạn.' + C('kem', 'Xem') + '</li><li><b>Vây</b>: chân vịt.</li></ul>',
      '<ul><li><b>Static</b>: nằm yên nín thở. <b>Dynamic</b>: bơi ngang dưới nước.</li><li><b>Constant weight</b>: xuống lên bằng sức mình, không đổi tạ.</li><li><b>Blackout</b>: ngất vì thiếu oxy.</li></ul>',
      '<ul><li><b>Phản xạ lặn</b>: tim chậm lại khi mặt chạm nước.</li><li><b>Co thắt</b>: cơ hoành giật khi CO₂ tăng.</li><li><b>Frenzel</b>: bù áp bằng lưỡi.</li><li><b>AIDA, CMAS</b>: hai tổ chức quốc tế công nhận kỷ lục.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'du-lich', name: 'Khách đi biển một lần', icon: '🏝️', intro: 'Tôi chỉ muốn một tấm ảnh với rùa.', order: ['kieu', 'tai', 'ngat', 'batdau', 'ap', 'kythuat', 'thuatngu'],
      notes: { kieu: 'Ống thở và áo phao là đủ để thấy rùa. Tấm ảnh không cần sâu.', ngat: 'Đừng nín thở lâu cho người khác quay phim. Nhiều tai nạn bắt đầu bằng câu “một kiểu nữa”.' } },
    { id: 'boi', name: 'Người bơi giỏi', icon: '🏊', intro: 'Tôi bơi hai cây số mỗi sáng. Xuống năm mét thì tai tôi hét lên.', order: ['tai', 'ap', 'ngat', 'kythuat', 'kieu', 'batdau', 'thuatngu'],
      notes: { tai: 'Phổi khỏe không giúp gì cho tai. Đây là kỹ năng mới hoàn toàn.', ngat: 'Người bơi giỏi thuộc nhóm nguy cơ vì tự tin. Nín thở bơi dài trong hồ một mình là chuyện chết người.' } },
    { id: 'lo-au', name: 'Người hay lo âu', icon: '🫧', intro: 'Nghe nói lặn làm người ta bình yên. Tôi thì cứ nghĩ tới cá mập.', order: ['kythuat', 'kieu', 'tai', 'batdau', 'ap', 'ngat', 'thuatngu'],
      notes: { kythuat: 'Nửa đầu khóa học là học thở và thả lỏng trên thảm. Học tới đó rồi thôi cũng đã đáng tiền.', kieu: 'Nói với thầy trước buổi học là bạn hay hoảng. Thầy tốt sẽ mừng vì được biết.' } },
    { id: 'khan-gia', name: 'Người mê kỷ lục', icon: '🎬', intro: 'Hơn trăm mét, một hơi thở. Tôi nín theo và bỏ cuộc ở giây 40.', order: ['ap', 'ngat', 'kythuat', 'tai', 'kieu', 'batdau', 'thuatngu'],
      notes: { ap: 'Ở 130 mét, phổi bị ép còn chừng một phần mười bốn. Máu dồn vào lồng ngực để lấp chỗ.', ngat: 'Trong giải, thợ lặn an toàn đón họ từ mấy chục mét. Kỷ lục là việc của cả một đội.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi thi nín thở với bạn trong hồ bơi.', order: ['ngat', 'batdau', 'kieu', 'tai', 'kythuat', 'ap', 'thuatngu'],
      notes: { ngat: 'Cấm trò này trong hồ bơi, không có ngoại lệ. Cứu hộ trên bờ thấy đứa trẻ nằm im dưới đáy cũng tưởng nó đang chơi.', kieu: 'Bơi với ống thở, có người lớn cách một tầm tay, là cách làm quen tốt nhất.' } }
  ],
  close: { title: 'Lời kết: trở lại Jeju', verb: 'lặn', t: [
    '<p>Mười một giây dưới nước. Chín giây trên mặt. Rồi lại xuống.' + C('jeju', '▸ Nhịp của hải nữ') + '</p>',
    '<p>Khi ngoi lên, các bà thở ra thành một tiếng huýt dài gọi là <b>sumbisori</b>. Đứng trên ghềnh đá nghe tiếng huýt ấy, người nhà biết bà vẫn ổn. Và các bà luôn xuống biển theo nhóm.</p>',
    '<p>Biển không cần bạn chứng minh gì. Nó đã ở đó rất lâu và ngày mai vẫn còn. Lên khi vẫn còn dư một hơi. Đó là cả bài học, và là cách để tới năm bảy mươi tuổi bạn vẫn được xuống.' + C('kem', '▸ Có người canh') + '</p>'
  ], challenge: [
    '<p>Bấm lần lượt 5, 10, 20, 30 mét. Đoạn nào quả bóng phổi co nhiều nhất?</p>',
    '<p>So “Thở thường” với “Thở dốc”. Chỉ ra đoạn nguy hiểm: oxy đã xuống vạch đỏ mà chuông chưa kêu.</p>',
    '<p>Ngoài đời, trên giường: nằm yên, thở chậm hai phút, bốn giây vào, tám giây ra. Đo nhịp tim trước và sau. Không nín thở, không ở dưới nước.</p>'
  ] },
  warn: '<p><b>Bốn luật bằng mạng người</b></p><ul><li><b>Không bao giờ</b> lặn hoặc nín thở dưới nước một mình, kể cả trong hồ bơi, kể cả nước nông.</li><li>Không thở dốc trước khi lặn.</li><li>Lặn bình khí: không bao giờ nín thở, lên thật chậm.</li><li>Sau khi lặn mà đau ngực, khó thở, tê yếu, lú lẫn, ho ra máu: thở oxy nếu có, gọi 115 ngay và nói rõ là vừa lặn.</li></ul>',
  next: [
    ['Bù áp kiểu Frenzel', 'Năm bài tập trên giường, trước gương.'],
    ['Khóa lặn bình khí đầu tiên', 'Bốn ngày học gì, hỏi thầy câu nào.'],
    ['Bơi vây chân vịt', 'Môn đua mà Việt Nam có huy chương thế giới.']
  ]
};
window.GUIDE.deep = {
  ap: [
    ['Cơ chế: định luật của cái bong bóng', '<div class="calc">thể tích = thể tích trên mặt ÷ (1 + độ sâu ÷ 10)<br>10 m: ÷ 2 = 50% · 20 m: ÷ 3 = 33% · 30 m: ÷ 4 = 25%<br>130 m: ÷ 14 = 7%</div><p>Nước biển cứ khoảng 10 mét thêm một lần áp suất khí quyển. Công thức là định luật Boyle, đúng cho không khí trong phổi, trong tai và trong mặt nạ.</p>'],
    ['Số liệu: người ta xuống tới đâu', '<table class="mini"><tr><td>Hải nữ Jeju, đi làm mỗi ngày</td><td>1 – 5 m</td></tr><tr><td>Lặn chụp ảnh thường gặp ở Việt Nam</td><td>5 – 10 m</td></tr><tr><td>Kỷ lục nam, chân vịt đôi</td><td>129 m, Alexey Molchanov</td></tr><tr><td>Kỷ lục nữ, chân vịt đôi</td><td>109 m, Alessia Zecchini</td></tr></table>']
  ],
  ngat: [
    ['Tranh luận: thở mấy hơi trước khi xuống', '<p class="debate"><b>Phía lớp cũ:</b> thở sâu vài phút cho “đầy oxy”. <b>Phía an toàn:</b> máu người khỏe vốn đã gần đầy oxy, thở thêm chỉ xả CO₂. DAN coi hai hơi đầy là mức có lẽ an toàn vừa phải, và nhắc rằng “thở khởi động” chỉ là tên khác của thở dốc. Hãy thở bình thường, rồi một hơi sâu.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Lặn biển ở Việt Nam: <b>Nha Trang</b>, <b>Phú Quốc</b>, <b>Phú Quý</b>, Côn Đảo, Cù Lao Chàm. Mùa đẹp thường từ tháng 3 tới tháng 8, tùy vùng.</p>',
    '<p>Việt Nam còn có một môn thi ít người biết: <b>bơi vây chân vịt</b>. Tháng 6/2026 ở Incheon, Nguyễn Thành Lộc giành đồng thế giới ở nội dung 50 mét nín thở, 14,22 giây. Đó là huy chương thế giới thứ hai của Việt Nam, sau Lưu Nguyễn Đức Tâm năm 2018.</p>',
    '<p>Hy Lạp, Ý, Pháp mạnh về lặn tự do nhờ nghề mò bọt biển và san hô ở Địa Trung Hải; Nhật, Hàn nhờ hải nữ. Nghề mất dần thì môn thể thao lớn lên. Có hai hệ thống kỷ lục song song là AIDA và CMAS, nên khi đọc “kỷ lục thế giới” hãy xem ai công nhận. Lịch vô địch thế giới lặn tự do 2027 tôi chưa thấy công bố.</p>'
  ],
  events: [
    ['Cúp thế giới bơi vây chân vịt CMAS, chặng 2', '4 – 7/3/2027', 'Lignano Sabbiadoro, Ý', 'kênh trực tuyến của CMAS'],
    ['Cúp thế giới bơi vây chân vịt CMAS, chặng 3', '16 – 18/4/2027', 'Aix-en-Provence, Pháp', 'như trên'],
    ['Vô địch thế giới lặn tự do AIDA', 'lịch 2027 chưa thấy công bố', 'theo dõi aidainternational.org', 'có máy quay lặn theo dây, xem rất đã'],
    ['Lễ hội hải nữ Jeju', 'thường vào mùa thu', 'Jeju, Hàn Quốc', 'có bảo tàng hải nữ mở quanh năm']
  ]
};
})();
