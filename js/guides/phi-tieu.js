/* Nội dung bài "Phi tiêu cho người mới: chín mũi" – khung ở js/guide.js, minh họa ở stage-phi-tieu.js
   Viết 22/12/2026. Số đo bảng theo hướng dẫn kích thước sân của bang Tây Úc; ván Smith – Van Gerwen theo Sports Illustrated, Sky Sports; lịch 2027 theo PDPA. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'phi-tieu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai người, chín mũi, một ván', t: [
    '<p>Luân Đôn, 3/1/2023, chung kết thế giới. Michael van Gerwen ném tám mũi hoàn hảo liên tiếp. Còn một mũi nữa là xong một ván đẹp nhất đời người. Mũi ấy trật, cách sợi dây thép một chút xíu.' + C('smith', 'Xem ván ấy') + '</p><p>Michael Smith bước lên. Anh cũng đã ném sáu mũi hoàn hảo.</p>',
    '<p>Ba lần 20. Ba lần 19. Đôi 12. Smith xong ván trong đúng <b>chín mũi</b>, con số ít nhất có thể. Người bình luận trên truyền hình nói đây là ván phi tiêu kinh ngạc nhất mà quý vị từng thấy trong đời.' + C('smith', 'Xem lại từng mũi') + '</p>',
    '<p>Một ván chín mũi đã hiếm. Hai người cùng đuổi theo nó trong cùng một ván, ở chung kết thế giới, thì gần như không ai dám viết vào phim. Bài này sẽ cho bạn thấy vì sao nó khó, và vì sao bạn <b>không nên</b> bắt chước chỗ họ nhắm.' + C('bando', 'Bạn nên nhắm vào đâu') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: im lặng nửa giây', t: [
    '<p>Khán phòng hàng nghìn người hát hò, đội mũ hóa trang. Người ném đứng im. Cánh tay gập lại, duỗi ra, <i>cộc</i>. Ba lần như thế, rồi cả nhà nổ tung: “Một trăm tám mươi!”' + C('ba', 'Ném một lượt') + '</p>',
    '<p>Môn này không cần cao, không cần trẻ, không cần chạy. Một bức tường, một cái bảng, và cùng một động tác lặp lại mười nghìn lần. Đẹp ở chỗ nó đơn giản tới mức không có gì để đổ lỗi.</p>',
    '<p>Rồi còn phần tính nhẩm. Còn 121, mũi đầu trật sang 20 đơn, phải đổi đường trong hai giây, trước mặt hàng nghìn người. Nhiều người học trừ nhanh nhờ phi tiêu hơn là nhờ sách.' + C('k121', 'Tính thử') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật 501', t: [
      '<ul><li>Mỗi người bắt đầu với <b>501 điểm</b>, trừ dần về 0.</li><li>Mỗi lượt ba mũi.' + C('ba', 'Ném') + '</li><li>Mũi cuối cùng phải trúng <b>vòng đôi</b> ngoài cùng, hoặc tâm đỏ.' + C('k32', 'Xem kết ván') + '</li></ul>',
      '<p>Trừ quá số còn lại, hoặc còn đúng 1, gọi là <b>cháy</b>: cả lượt không tính. Ai về 0 trước thì thắng một leg. Ba leg thắng là một set. Chung kết thế giới đánh tới bảy set thắng.</p><p>Người mới nên chơi <b>301</b>, và bỏ luật vòng đôi cho tới khi thấy chán.</p>',
      '<p>Vì chỉ người về trước mới thắng, 180 điểm một lượt chưa nói lên gì. Người ném trung bình 90 mà kết ván giỏi thường thắng người ném 100 mà cứ trật vòng đôi. Dân trong nghề có câu: ghi điểm để khoe, vòng đôi để ăn cơm.' + C('k170', 'Kết 170') + '</p>'
    ] },
    bang: { title: 'Cái bảng và những con số khó chịu', t: [
      '<ul><li>Vòng hẹp ngoài cùng: <b>gấp đôi</b>.</li><li>Vòng hẹp ở giữa: <b>gấp ba</b>.</li><li>Tâm xanh 25, tâm đỏ 50.</li></ul><p>Điểm to nhất một mũi không phải tâm đỏ, mà là ba lần 20: <b>60</b>.' + C('t20', 'Nhắm T20') + '</p>',
      '<p>Vòng gấp ba chỉ rộng <b>8 mm</b>, chưa bằng ngón tay út. Và hãy nhìn hai bên số 20: số <b>1</b> và số <b>5</b>. Người xếp bảng cố ý để số nhỏ kẹp số lớn, để ai ném ẩu thì bị phạt.' + C('t19', 'So với T19') + '</p>',
      '<p>Cách xếp số này thường được cho là của một thợ mộc Anh tên Brian Gamlin, năm 1896. Đó là <b>giai thoại</b>, chưa ai tìm được giấy tờ chắc chắn. Còn cái bảng tốt thì làm từ sợi sisal (một loại cây thùa) ép chặt: rút mũi ra, sợi tự khép lại.' + C('bull', 'Nhắm tâm') + '</p>'
    ] },
    nham: { title: 'Người mới nên nhắm vào đâu', t: [
      '<p>Đừng nhắm 20. Tay còn tản thì phần lớn mũi rơi vào 1 và 5. Hãy nhắm <b>góc dưới bên trái</b>, quanh số 16 và số 8.' + C('moi', 'Tay người mới') + C('t20', 'T20') + C('tram', '100 mũi') + C('trai', 'Góc trái') + C('tram', '100 mũi') + '</p>',
      '<p>Càng chụm, chỗ nên nhắm càng chạy: từ trong lòng bảng bên trái, xuống số 19, rồi mới lên 20.' + C('kha', 'Tay chơi đều') + C('bando', 'Bản đồ') + C('gioi', 'Tay thi đấu') + C('bando', 'Bản đồ') + '</p>',
      '<p>Ý này đến từ một bài báo thống kê năm 2011 của Ryan Tibshirani và đồng nghiệp: đo độ tản của chính bạn, rồi để máy tính tìm chỗ nhắm có điểm trung bình cao nhất. Muốn đo tại nhà: nhắm tâm đỏ, ném 50 mũi, ghi điểm. Điểm trung bình quy ra được độ tản.' + C('bull', 'Nhắm tâm') + '</p>'
    ] },
    nem: { title: 'Cách ném', t: [
      '<ul><li>Đứng cách mặt bảng <b>2,37 m</b>. Tâm bảng cao <b>1,73 m</b>.</li><li>Cùng chân với tay ném đứng trước.</li><li>Khuỷu tay <b>đứng yên</b>, chỉ cẳng tay gập và duỗi.</li><li>Buông xong bàn tay vẫn chỉ vào đích.</li></ul>',
      '<p>Lỗi hay gặp: vung cả vai, ném mạnh, đổi chỗ đứng sau mỗi mũi trật. Mũi phi không cần sức, nó chỉ cần đi <b>y như lần trước</b>. Hãy tìm ba mũi chụm lại một chỗ đã, chụm sai chỗ cũng được. Dời một chùm dễ hơn gom ba mũi lạc.' + C('kha', 'Chụm hơn') + '</p>',
      '<p>Mũi bay đường cong vì trọng lực, nên lúc rời tay nó hơi chếch lên. Đuôi cánh kéo phần sau lại để đầu luôn đi trước. Mũi thi đấu thường nặng 20 đến 25 gram, luật cho tới 50 gram. Người mới thử loại 22 – 24 gram là vừa.</p>'
    ] },
    ket: { title: 'Kết ván: để lại số đẹp', t: [
      '<p>Số được yêu nhất là <b>32</b>, tức đôi 16. Trật vào 16 đơn thì còn 16, ném đôi 8. Lại trật thì còn 8, ném đôi 4. Cứ chia đôi được mãi.' + C('k32', 'Xem') + '</p>',
      '<p>Số to nhất kết được trong một lượt là <b>170</b>: ba lần 20, ba lần 20, tâm đỏ.' + C('k170', 'Xem') + ' Có vài số không kết nổi trong ba mũi, như 169, 168, 166. Khi còn quanh đó, người ta ném một mũi để rời khỏi số xấu.</p>',
      '<p>Người giỏi tính ngược từ cuối: còn 81 thì mũi đầu nhắm ba lần 19, còn 24, đôi 12. Nếu trật vào 19 đơn thì còn 62, vẫn có đường. Chọn mũi đầu là chọn <b>cách trật</b> tốt nhất, y như chọn chỗ nhắm.' + C('k121', 'Kết 121') + '</p>'
    ] },
    nha: { title: 'Dựng một góc ném ở nhà', t: [
      '<p>Cần: một bảng sợi thùa, một vòng xốp quanh bảng để đỡ mũi lạc, một tấm thảm dưới sàn. Treo ở chỗ <b>không có cửa mở ra phía sau</b> và không ai đi ngang.</p>',
      '<p>Nhà có trẻ nhỏ thì chọn bảng điện tử với mũi nhựa. Loại này tự tính điểm, và ở châu Á nhiều quán dùng đúng loại đó. Khoảng cách ném hơi khác bảng sợi thùa.</p>',
      '<p>Bài tập 20 phút: khởi động 30 mũi vào nửa dưới bảng. Rồi “vòng quanh bảng”: lần lượt trúng 1 tới 20. Cuối cùng 10 phút chỉ ném vòng đôi. Ghi số mũi cần để đi hết một vòng, tuần sau so lại.' + C('tram', 'Xem 100 mũi') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bull</b>: tâm.' + C('bull', 'Xem') + '</li><li><b>Double, treble</b>: gấp đôi, gấp ba.</li><li><b>180</b>: ba mũi T20, cao nhất một lượt.</li><li><b>Oche</b> (đọc “óc-ki”): vạch đứng ném.</li></ul>',
      '<ul><li><b>Leg, set</b>: ván, hiệp.</li><li><b>Checkout</b>: cú kết ván.' + C('k170', 'Xem') + '</li><li><b>Bust</b>: cháy.</li><li><b>Nine-darter</b>: ván chín mũi.' + C('smith', 'Xem') + '</li></ul>',
      '<ul><li><b>Average</b>: điểm trung bình mỗi ba mũi. Dân thi đấu thường từ 90 trở lên.</li><li><b>Break</b>: thắng leg mà đối thủ được ném trước.</li><li><b>Bounce out</b>: mũi bật ra, không tính.</li><li><b>Cricket</b>: trò đóng các số 15 tới 20.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người ném lần đầu', icon: '🎯', intro: 'Ba mũi: một vào bảng, một vào tường, một không tìm thấy.', order: ['nham', 'nem', 'luat', 'bang', 'ket', 'nha', 'thuatngu'],
      notes: { nham: 'Nhắm chỗ dễ không phải là hèn. Đó là toán.', nem: 'Cắm được cả ba mũi vào bảng là buổi đầu thành công.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '🍿', intro: 'Tôi bật lên lúc nửa đêm định xem năm phút.', order: ['luat', 'ket', 'bang', 'nham', 'nem', 'nha', 'thuatngu'],
      notes: { luat: 'Mùa này xem đúng dịp: giải thế giới đang diễn ra tới 3/1/2027.', ket: 'Khi số còn lại xuống dưới 170, ngồi thẳng dậy.' } },
    { id: 'toan', name: 'Người thích xác suất', icon: '🎲', intro: 'Có hẳn một bài báo thống kê về chuyện nên nhắm vào đâu. Tôi đọc hết trong một tối.', order: ['nham', 'bang', 'ket', 'luat', 'nem', 'nha', 'thuatngu'],
      notes: { nham: 'Đổi độ tản tay rồi bấm bản đồ. Điểm tối ưu chạy đi như một con vật sống.', bang: 'Xếp số nhỏ cạnh số lớn là một bài toán tổ hợp. Cách xếp này khá tốt nhưng không phải tốt nhất.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💼', intro: 'Công ty treo cái bảng cạnh máy pha cà phê. Hiệu suất của tôi đổi khác, theo hướng nào thì chưa biết.', order: ['nem', 'luat', 'nham', 'nha', 'ket', 'bang', 'thuatngu'],
      notes: { nem: 'Đứng thẳng, thả vai xuống. Đây là lần hiếm hoi trong ngày bạn không gù lưng.', nha: 'Treo xa cửa ra vào. Đồng nghiệp là hữu hạn.' } },
    { id: 'gia-dinh', name: 'Gia đình', icon: '👨‍👩‍👧', intro: 'Ông nội thắng cả nhà. Ông bảo ngày xưa ném đá trúng xoài.', order: ['nha', 'nham', 'luat', 'nem', 'bang', 'ket', 'thuatngu'],
      notes: { nha: 'Trẻ con chỉ ném khi có người lớn, và ai ném thì mọi người đứng sau lưng.', luat: 'Chơi 301, bỏ luật vòng đôi. Con tập trừ, bố tập thua.' } }
  ],
  close: { title: 'Lời kết: trở lại mũi thứ chín', verb: 'ném', t: [
    '<p>Bây giờ xem lại mũi thứ chín của Van Gerwen. Bạn biết vòng ấy chỉ rộng 8 mm, đứng cách 2,37 mét.' + C('smith', '▸ Chín mũi') + '</p>',
    '<p>Smith thắng ván ấy, rồi thắng cả trận 7 – 4. Trước đó anh đã thua hai trận chung kết thế giới. Van Gerwen nói một câu ngắn: anh ấy xứng đáng.' + C('smith', '▸ Xem lại') + '</p>',
    '<p>Trật một li ở mũi thứ chín thì vẫn là một lượt ném hay nhất nhì cuộc đời. Còn chúng ta trật cả gang tay thì vẫn được rút mũi ra, bước về vạch, ném lại. Môn này tử tế ở chỗ đó.' + C('ba', '▸ Ném ba mũi') + '</p>'
  ], challenge: [
    '<p>Trên hình, với tay người mới, ném 100 mũi vào T20 rồi 100 mũi vào góc trái. Chênh nhau bao nhiêu điểm một lượt?</p>',
    '<p>Còn 100 điểm, ba mũi. Tìm một đường kết bằng vòng đôi. Rồi tìm đường thứ hai.</p>',
    '<p>Ném thật 50 mũi vào tâm, ghi điểm trung bình. So với con số trên hình khi nhắm tâm ở ba loại tay. Bạn đang ở gần loại nào?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Mũi thép là vật nhọn. Không ai đứng trước vạch khi có người đang ném. Đợi đủ ba mũi rồi mới lên rút.</li><li>Rút từng mũi, xoay nhẹ, một tay chặn mặt bảng.</li><li>Trẻ em dùng mũi nhựa, có người lớn trông. Cất mũi thép trong hộp có nắp.</li><li>Đi giày hoặc dép: mũi bật ra rơi trúng chân là tai nạn hay gặp nhất.</li><li>Đã uống rượu bia thì thôi ném.</li></ul>',
  next: [
    ['Bảng kết ván từ 170 xuống 2', 'Đường đi cho từng con số.'],
    ['Cricket, trò chơi khác trên cùng cái bảng', 'Đóng số, chặn điểm, hợp chơi nhóm.'],
    ['Bắn cung', 'Cũng là lặp lại một động tác cho tới khi nó nhàm chán.']
  ]
};
window.GUIDE.deep = {
  nham: [
    ['Cơ chế: điểm trung bình theo độ tản', '<table class="mini"><tr><th>Độ tản</th><th>Nhắm T20</th><th>Nhắm T19</th><th>Nhắm tâm</th><th>Chỗ tốt nhất</th></tr><tr><td>45 mm</td><td>34,9</td><td>37,5</td><td>36,7</td><td>39,6 (dưới trái)</td></tr><tr><td>22 mm</td><td>48,3</td><td>49,8</td><td>44,6</td><td>50,5 (gần T19)</td></tr><tr><td>7 mm</td><td>109,9</td><td>104,6</td><td>97,0</td><td>109,9 (T20)</td></tr></table><p>Điểm trung bình một lượt ba mũi, tính bằng mô hình phân bố chuẩn trên bảng đúng kích thước. Độ tản là giả định để so sánh, không phải số đo của ai.</p>']
  ],
  bang: [
    ['Số liệu: kích thước bảng', '<table class="mini"><tr><td>Đường kính cả bảng</td><td>451 mm</td></tr><tr><td>Tâm tới mép ngoài vòng đôi</td><td>170 mm</td></tr><tr><td>Tâm tới vòng ba</td><td>107 mm</td></tr><tr><td>Bề rộng vòng đôi, vòng ba</td><td>8 mm</td></tr><tr><td>Tâm đỏ</td><td>12,7 mm</td></tr><tr><td>Tâm xanh</td><td>31,8 mm</td></tr></table>']
  ],
  luat: [
    ['Tranh luận: phi tiêu có phải thể thao', '<p class="debate"><b>Phía không:</b> không chạy, không thở dốc, lại lớn lên trong quán bia. <b>Phía có:</b> có luật, có liên đoàn, có tập luyện, và độ chính xác 8 mm dưới áp lực không khác bắn súng hay bắn cung, hai môn Olympic. Anh công nhận phi tiêu là môn thể thao từ những năm 2000. Bạn thử ném nửa tiếng rồi tự bỏ phiếu.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê ở các quán rượu <b>Anh</b>. Đông khán giả nhất: <b>Anh, Hà Lan, Đức</b>. Ở châu Á có <b>Philippines, Nhật Bản, Hồng Kông</b>.</p><p>Giải thế giới <b>đang diễn ra</b> ở Luân Đôn, chung kết ngày 3/1/2027.</p>',
    '<p>Ở <b>Việt Nam</b>, phi tiêu chủ yếu có trong quán bida, quán bia và công ty. Tôi chưa tìm thấy giải vô địch quốc gia nào. Trong vùng, Paolo Nebrida của Philippines vừa vô địch châu Á 2026.</p>',
    '<p>Luke Littler, người Anh, vô địch thế giới tháng 1/2026 với tỷ số 7 – 1 và nhận một triệu bảng. Giải năm nay có 128 người, tổng thưởng 5 triệu bảng. Môn này đổi đời nhờ truyền hình: sân nhỏ, máy quay sát mặt, cao trào tới mỗi ba phút.</p>'
  ],
  events: [
    ['Vô địch thế giới PDC 2026/27', '11/12/2026 – 3/1/2027', 'Alexandra Palace, Luân Đôn', 'đài có bản quyền; đoạn hay trên kênh YouTube của PDC'],
    ['Premier League', '4/2 – 27/5/2027', 'khai mạc ở Glasgow, chung kết ở Luân Đôn', 'kênh YouTube của PDC'],
    ['Cúp thế giới (đôi, theo nước)', '10–13/6/2027', 'Frankfurt, Đức', 'kênh YouTube của PDC'],
    ['World Matchplay', '17–25/7/2027', 'Blackpool, Anh', 'kênh YouTube của PDC'],
    ['Grand Slam', '6–14/11/2027', 'Wolverhampton, Anh', 'kênh YouTube của PDC']
  ]
};
})();
