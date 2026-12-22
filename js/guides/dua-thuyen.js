/* Nội dung bài "Đua thuyền cho người mới: tám người một nhịp" – khung ở js/guide.js, minh họa ở stage-dua-thuyen.js
   Viết 22/12/2026. Gồm rowing, canoe, kayak, thuyền rồng, ghe ngo. Kết quả Sydney 2000 là số thật. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'dua-thuyen-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nếu thấy tôi lại gần con thuyền', t: [
    '<p>Năm 1996, vừa giành huy chương vàng Olympic thứ tư, Steve Redgrave thở không ra hơi nói với phóng viên: “Ai thấy tôi lại gần một con thuyền thì cứ bắn tôi đi”.</p><p>Bốn năm sau, ở Sydney, ông 38 tuổi, mắc tiểu đường, và lại ngồi trên thuyền.' + C('sydney', 'Xem ngày 23/9/2000') + '</p>',
    '<p>Bốn người Anh: Cracknell, Redgrave, Foster, Pinsent. Dẫn từ đầu. Hai trăm mét cuối, thuyền Ý bắt đầu ăn lại từng nửa mét. Đích: Anh 5 phút 56 giây 24, Ý 5:56,62. Chênh <b>0,38 giây</b>.' + C('sydney', 'Sáu thuyền về đích') + '</p>',
    '<p>Hỏi bất kỳ ai trên thuyền Ý, họ sẽ nói thêm mười mét nữa là thắng. Vậy cái gì giữ được bốn con người đang kiệt sức không vỡ ra trong mười mét ấy? Câu trả lời là một thứ rất đơn giản, và rất khó: <b>cùng nhịp</b>.' + C('deu', 'Cùng nhịp') + C('lech', 'Lệch nhịp') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: biến mất vào người khác', t: [
    '<p>Khi cả thuyền kéo đúng cùng một lúc, có cảm giác nó <b>nhấc lên</b> và tự chạy. Dân chèo gọi đó là <i>swing</i>. Có người chèo cả mùa chỉ gặp vài phút, và nhớ suốt đời.' + C('deu', 'Đều nhịp') + '</p>',
    '<p>Không ai trên thuyền tám người là ngôi sao. Kéo khỏe hơn người bên cạnh mà sớm hơn một chút là làm thuyền chậm đi. Môn này dạy người giỏi nhất cách chờ.' + C('lech', 'Khi có người vội') + '</p>',
    '<p>Ở Sóc Trăng, hơn năm mươi người ngồi trên một chiếc ghe ngo dài như con rắn, tiếng còi, tiếng trống, tiếng cả bờ sông hò. Chiếc ghe ấy là của chùa, của cả phum sóc. Người chèo thay mặt cho làng mình.' + C('loai', 'So các loại thuyền') + '</p>'
  ] },
  blocks: {
    loai: { title: 'Ba họ nhà chèo', t: [
      '<ul><li><b>Rowing</b>: ngồi quay lưng về đích, mái chèo <b>gắn</b> vào thuyền.</li><li><b>Canoe, kayak</b>: nhìn về phía trước, mái <b>cầm tay</b>. Kayak có hai đầu mái, canoe một đầu.</li><li><b>Thuyền rồng, ghe ngo</b>: đông người, có trống hoặc còi giữ nhịp.</li></ul><p>' + C('loai', 'Xem sáu loại') + '</p>',
      '<p>Vì sao rowing nhanh nhất? Ghế <b>trượt</b> được, nên lực đến từ đôi chân chứ không chỉ từ tay. Mái dài, tựa vào cọc, thành một cái đòn bẩy. Đổi lại, người chèo không thấy mình đang đi đâu.' + C('deu', 'Nhìn chân họ') + '</p>',
      '<p>Rowing Olympic xưa nay thi 2.000 m; ở Los Angeles 2028 rút còn <b>1.500 m</b> vì chỗ thi không đủ dài, và thêm nội dung chạy ra biển rồi chèo. Canoe, kayak nước lặng thi 200 – 1.000 m, nước xiết thì lách qua cổng.' + C('loai', 'Tốc độ từng loại') + '</p>'
    ] },
    nhip: { title: 'Một nhịp chèo có bốn phần', t: [
      '<ol><li><b>Vào nước</b>: thả mái xuống.</li><li><b>Kéo</b>: đạp chân, ngả lưng, rồi mới co tay.</li><li><b>Ra nước</b>: nhấc mái.</li><li><b>Trả tay</b>: trượt lên lại, thong thả.</li></ol><p>' + C('r20', 'Xem chậm, 20 nhịp') + '</p>',
      '<p>Sức chia khoảng: chân 60%, lưng 30%, tay 10%. Người mới làm ngược lại, nên mỏi tay trước khi ấm người.' + C('r30', '30 nhịp') + '</p>',
      '<p>Mẹo ít người để ý: khi trả tay, tám người nặng gần tám tạ trượt ngược về phía đuôi, kéo con thuyền nhẹ một tạ chạy tới. Trượt vội thì đập vào cuối ray, thuyền khựng. Vì vậy câu cửa miệng của huấn luyện viên là <b>“từ từ khi về”</b>.' + C('r20', 'Trả tay thong thả') + '</p>'
    ] },
    deu: { title: 'Vì sao phải đều', t: [
      '<p>Hai người kéo lệch nhau thì thuyền <b>giật và lắc</b>. Sức vẫn tốn y nguyên mà thuyền chậm hẳn.' + C('lech', 'Lệch') + C('deu', 'Đều') + '</p>',
      '<p>Người ngồi gần đuôi nhất đặt nhịp, gọi là <b>stroke</b>. Cả thuyền nhìn lưng người phía trước mà theo. Thuyền tám có thêm một người nhỏ con cầm lái và hô, gọi là cox: không chèo, nhưng là người duy nhất thấy đường.' + C('r30', 'Theo nhịp') + '</p>',
      '<p>Sức cản của nước tăng theo bình phương tốc độ, nên tốc độ dao động càng nhiều càng phí. Người ta từng thử cho hai nhóm chèo xen kẽ để thuyền chạy đều hơn, trên lý thuyết có lợi, nhưng ngoài đời các mái vướng nhau và không ai giữ được.' + C('lech', 'Dao động của thuyền') + '</p>'
    ] },
    dua: { title: 'Sáu phút chia làm bốn', t: [
      '<p>Xuất phát dồn dập, rồi hạ xuống nhịp đều, giữ, và nước rút.' + C('r40', '40 nhịp') + C('r30', '30 nhịp') + C('r40', 'Lại 40') + '</p><p>Đến phút thứ ba thì ai cũng muốn dừng. Môn này bắt đầu từ đó.</p>',
      '<p>Dẫn trước có lợi đặc biệt: ngồi quay lưng về đích, người dẫn <b>nhìn thấy</b> mọi đối thủ, còn người đi sau chỉ nghe. Vì vậy ai cũng lao nhanh lúc đầu, dù biết là không tiết kiệm.' + C('sydney', 'Dẫn từ đầu tới cuối') + '</p>',
      '<p>Một cuộc đua 2.000 m dùng khoảng 70 – 80% năng lượng từ oxy, phần còn lại là vay. Người chèo đỉnh cao có dung tích phổi và lượng oxy tối đa thuộc hàng lớn nhất trong các môn. Sau đích, họ gục xuống mái chèo không phải để làm dáng.' + C('sydney', 'Những mét cuối') + '</p>'
    ] },
    ghengo: { title: 'Ghe ngo và thuyền rồng', t: [
      '<p>Mỗi rằm tháng Mười âm lịch, lễ <b>Óc Om Bóc</b> của đồng bào Khmer Nam Bộ, hàng chục ghe ngo đua trên sông Maspero. Ghe dài <b>22 – 27 mét</b>, hơn năm mươi tay chèo, vẽ hình con vật ở mũi.' + C('loai', 'Ghe ngo bên cạnh các thuyền khác') + '</p>',
      '<p>Ngày trước ghe đục từ <b>một thân cây</b>, nay ghép ván vì hết cây lớn. Mỗi ghe thuộc một ngôi chùa, chỉ hạ thủy dịp lễ. Cuộc đua năm 2026 ngày 23/11 có hơn tám mươi ghe, nam 1.200 mét, nữ 1.000 mét.</p>',
      '<p>Ghe dài và hẹp vì tốc độ của thân thuyền tăng theo căn bậc hai chiều dài, nhưng dài quá thì thân <b>oằn</b> khi năm chục người cùng nhún. Thợ ghe căng một thanh gỗ dọc lòng để giữ cong. Đó là kỹ thuật truyền miệng, và khớp với sách cơ học.</p>'
    ] },
    thu: { title: 'Muốn thử', t: [
      '<p>Dễ nhất là <b>kayak ngồi trên</b> ở hồ, sông êm: mười phút là đi được. Mặc áo phao, đi hai người, đi buổi sáng ít gió.</p><p>Không gần nước thì ra phòng tập tìm <b>máy chèo</b>. Nhớ thứ tự: chân, lưng, tay; về thì ngược lại.' + C('r20', '20 nhịp là đủ') + '</p>',
      '<p>Bài tập cho người mới: 5 lần × 3 phút, nhịp 18 – 22, nghỉ 1 phút. Chèo là một trong ít bài tập dùng cả chân, lưng, tay mà không dồn lực lên gối như chạy. Đau thắt lưng thì giữ lưng thẳng, bớt ngả, hoặc hỏi người biết sửa động tác.</p>',
      '<p>Chấn thương thường gặp nhất của dân chèo là <b>thắt lưng</b>, rồi tới xương sườn do mỏi, cổ tay và phồng tay. Phần lớn đến từ tăng tải nhanh và lưng gù khi vào nước. Thà ngắn tầm mà lưng thẳng còn hơn với xa mà cong lưng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Nhịp</b>: số lần kéo mỗi phút.' + C('r30', '30') + '</li><li><b>Mái đôi, mái đơn</b>: mỗi người hai mái hay một mái.</li><li><b>Cox</b>: người cầm lái và hô.</li></ul>',
      '<ul><li><b>Sculling, sweep</b>: chèo hai mái, chèo một mái.</li><li><b>K2, C1</b>: kayak hai người, canoe một người.</li><li><b>Bắt cua</b> (catch a crab): mái kẹt dưới nước, có khi hất người ra khỏi thuyền.</li></ul>',
      '<ul><li><b>Catch, drive, finish, recovery</b>: bốn phần của nhịp.' + C('r20', 'Xem') + '</li><li><b>Split</b>: thời gian cho mỗi 500 m.</li><li><b>Check</b>: cú khựng của thuyền khi người trượt về quá vội.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Họ ngồi quay lưng về đích. Ai nghĩ ra chuyện này?', order: ['loai', 'dua', 'deu', 'nhip', 'ghengo', 'thu', 'thuatngu'],
      notes: { dua: 'Nhìn khoảng cách giữa các vũng xoáy trên mặt nước. Vũng xa nhau là thuyền đang lướt tốt.', deu: 'Nhìn các lưỡi mái cùng ra khỏi nước. Lệch một lưỡi là thấy ngay.' } },
    { id: 'tay-cheo', name: 'Tay chèo ghế số 5', icon: '🚣', intro: 'Suốt sáu phút tôi chỉ thấy một cái gáy.', order: ['nhip', 'deu', 'dua', 'loai', 'thu', 'ghengo', 'thuatngu'],
      notes: { nhip: 'Nghe tiếng mái vào nước. Một tiếng “tụp” là đúng. “Tụ-tụp” là có người sai, thường là mình.', dua: 'Mét thứ 1.200, đầu tôi bắt đầu thương lượng. Tôi đếm mười nhịp, rồi mười nhịp nữa.' } },
    { id: 'cox', name: 'Người cầm lái', icon: '📣', intro: 'Tôi nặng năm mươi lăm ký, hét vào mặt tám người to gấp đôi.', order: ['deu', 'dua', 'nhip', 'loai', 'ghengo', 'thu', 'thuatngu'],
      notes: { deu: 'Tôi không nói “cố lên”. Tôi nói “ghế ba, vào sớm hơn”. Cụ thể thì người ta mới sửa được.', dua: 'Nói dối đúng một lần mỗi cuộc đua: “còn hai mươi nhịp thôi”.' } },
    { id: 'soc-trang', name: 'Bà con Sóc Trăng', icon: '🐉', intro: 'Ghe chùa mình năm nay sơn lại đầu rồng. Cả sóc ra sông từ khuya.', order: ['ghengo', 'deu', 'loai', 'nhip', 'dua', 'thu', 'thuatngu'],
      notes: { ghengo: 'Con trai tôi tập trên khô trước, ngồi trên giàn tre ven bờ, cả tháng. Rồi mới xuống nước.', deu: 'Ông chỉ huy đứng mũi, nhún. Năm chục người nhìn ông mà thở.' } },
    { id: 'bac-si', name: 'Bác sĩ thể thao', icon: '🩺', intro: 'Tim to, phổi lớn, lưng đau. Tôi đoán ra nghề của họ trước khi hỏi.', order: ['thu', 'nhip', 'dua', 'deu', 'loai', 'ghengo', 'thuatngu'],
      notes: { thu: 'Máy chèo tốt cho người khớp gối yếu, nhưng phải học động tác trước khi tăng sức cản.', dua: 'Redgrave thi với bệnh tiểu đường, đo đường huyết nhiều lần mỗi ngày và có bác sĩ theo sát. Đừng bắt chước một mình.' } }
  ],
  close: { title: 'Lời kết: trở lại Sydney', verb: 'xem', t: [
    '<p>Vừa qua đích, Pinsent bò dọc thuyền về phía Redgrave, ôm ông, rồi rơi xuống nước. Năm huy chương vàng, năm kỳ Olympic liên tiếp, hai mươi năm.' + C('sydney', '▸ Xem lại') + '</p>',
    '<p>Xem lại hai trăm mét cuối. Thuyền Anh không nhanh lên nữa. Họ chỉ <b>không vỡ nhịp</b>, và chừng ấy là vừa đủ.' + C('sydney', '▸ Sáu thuyền') + C('deu', '▸ Đều nhịp') + '</p>',
    '<p>Từ hồ Penrith tới sông Maspero, luật chỉ có một: con thuyền chạy bằng phần sức mọi người dùng <b>cùng một lúc</b>. Phần sức dùng riêng, dù lớn đến đâu, chỉ làm nước tung tóe.' + C('lech', '▸ Dùng riêng') + C('deu', '▸ Dùng chung') + '</p>'
  ], challenge: [
    '<p>Hai người ngồi nối nhau trên sàn, cùng làm động tác chèo, người sau nhắm mắt. Giữ đều được mấy nhịp?</p>',
    '<p>Trên máy chèo, giữ cùng một tốc độ ở nhịp 20 rồi nhịp 28. Nhịp nào mệt hơn?</p>',
    '<p>Lấy giờ từng 500 m của một chung kết 2.000 m. Đoạn nào nhanh nhất, chậm nhất? Có giống marathon không?</p>'
  ] },
  warn: '<p><b>An toàn trên nước</b></p><ul><li>Áo phao cho mọi người, cả người bơi giỏi. Không uống rượu bia trước khi chèo, kể cả ngày hội.</li><li>Lật thuyền: bám vào thuyền, giơ tay gọi. Đừng bỏ thuyền bơi vào bờ.</li><li>Đuối nước không còn thở: thổi ngạt và ép tim ngay, gọi 115. <b>Không dốc ngược nạn nhân.</b></li><li>Người tiểu đường, bệnh tim: hỏi bác sĩ trước khi tập nặng, luôn mang theo đường.</li></ul>',
  next: [
    ['Đua thuyền buồm cho người mới', 'Cùng mặt nước, không cần sức tay, cần đọc gió.'],
    ['Máy chèo: mười lỗi thường gặp', 'Sửa xong thì hết đau lưng.'],
    ['Đêm trước hội ghe ngo', 'Chuyện của những người đóng ghe.']
  ]
};
window.GUIDE.deep = {
  deu: [
    ['Cơ chế: thêm người có nhanh hơn không?', '<div class="calc">Sức cản ∝ diện tích ướt × v². Công suất cần ∝ diện tích × v³.<br>n người: công suất ∝ n, diện tích ∝ n^(2/3).<br>v³ ∝ n ÷ n^(2/3) = n^(1/3) → v ∝ n^(1/9).<br>8 người so với 1 người: 8^(1/9) ≈ 1,26 lần nhanh hơn.</div><p>Thực tế thuyền tám nhanh hơn thuyền một khoảng 1,2 lần. Một phép tính bốn dòng mà gần đúng đến thế là chuyện hiếm.</p>']
  ],
  dua: [
    ['Số liệu: Sydney, 23/9/2000', '<table class="mini"><tr><th>Thuyền</th><th>Giờ</th><th>Kém</th></tr><tr><td>Anh</td><td>5:56,24</td><td></td></tr><tr><td>Ý</td><td>5:56,62</td><td>0,38</td></tr><tr><td>Úc</td><td>5:57,61</td><td>1,37</td></tr><tr><td>Slovenia</td><td>5:58,34</td><td>2,10</td></tr><tr><td>Mỹ</td><td>6:02,34</td><td>6,10</td></tr><tr><td>New Zealand</td><td>6:09,13</td><td>12,89</td></tr></table><p>Ở 5,6 m/s, 0,38 giây là khoảng 2,1 mét, trên con thuyền dài hơn 13 mét.</p>']
  ],
  ghengo: [
    ['Lịch sử: đua thuyền cổ hơn thể thao', '<p>Trên trống đồng Đông Sơn, hơn hai nghìn năm trước, đã có hình những chiếc thuyền dài đầy người đội mũ lông chim, tay cầm mái chèo. Không ai biết chắc họ đang đua, đang tế lễ hay ra trận. Có thể ngày ấy ba việc đó chưa tách ra. Hội đua thuyền ngày nay ở Quảng Bình, Quảng Ngãi, Sóc Trăng vẫn bắt đầu bằng một lễ cúng.</p>']
  ],
  loai: [
    ['Tranh luận: rút xuống 1.500 mét?', '<p class="debate"><b>Phía tiếc:</b> 2.000 mét là linh hồn của môn này, nơi sức bền gặp ý chí; đổi vì chỗ thi là đổi cái gốc theo cái ngọn. <b>Phía chịu:</b> xây hồ mới tốn hàng trăm triệu đô rồi bỏ hoang; người xem trẻ thích ngắn và thích chèo biển. Los Angeles 1984 cũng từng có nội dung chèo chỉ dài 1.000 mét cho nữ.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Rowing mạnh ở <b>Anh, Hà Lan, Romania, New Zealand, Đức, Ý</b>. Canoe, kayak: <b>Hungary, Đức</b>, Trung Quốc. Thuyền rồng: cả vùng Đông Á, Đông Nam Á.</p><p><b>Việt Nam</b> chèo giỏi hơn nhiều người nghĩ: rowing nữ nhiều năm có huy chương châu Á. Tháng 9/2026, Nguyễn Thị Hương và Diệp Thị Hương giành huy chương đồng ASIAD, tấm huy chương canoe đầu tiên của ta ở đấu trường này.</p>',
    '<p>Xem tận mắt thì có ba kiểu: hội <b>ghe ngo</b> ở Sóc Trăng (nay thuộc Cần Thơ), hội đua thuyền trên sông Kiến Giang, Quảng Bình dịp Quốc khánh, và các giải rowing quốc gia ở Hồ Tây, Thủy Nguyên. Cả ba đều vào cửa tự do.</p>',
    '<p>Cuộc đua thuyền nổi tiếng nhất thế giới lại không phải Olympic, mà là trận giữa hai trường Oxford và Cambridge trên sông Thames, có từ 1829. Hai trường đại học, một buổi chiều, hàng trăm nghìn người đứng hai bờ. Nghe quen, nếu bạn từng tới Sóc Trăng.</p>'
  ],
  events: [
    ['Oxford – Cambridge', 'khoảng cuối tháng 3 – đầu tháng 4', 'sông Thames, London', 'YouTube “The Boat Race”; đài có bản quyền'],
    ['Cúp thế giới canoe, kayak', '27–30/5/2027', 'Duisburg, Đức', 'YouTube “Planet Canoe”'],
    ['Vô địch thế giới rowing', '23–29/8/2027', 'Lucerne, Thụy Sĩ', 'YouTube và trang của World Rowing'],
    ['Hội đua ghe ngo Óc Om Bóc', 'rằm tháng Mười âm lịch, khoảng giữa tháng 11', 'Sóc Trăng, Cần Thơ', 'ra bờ sông Maspero từ sáng sớm; đài địa phương'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia (xem danh sách môn khi công bố)', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
