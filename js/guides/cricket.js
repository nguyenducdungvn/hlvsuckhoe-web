/* Nội dung bài "Cricket cho người mới: sáu bóng cuối và sợi dây biên" – khung ở js/guide.js, minh họa ở stage-cricket.js
   Viết 22/12/2026. Chung kết T20 World Cup 2024 theo Sky Sports; 2026 theo ICC. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'cricket-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: buông ra để giữ được', t: [
    '<p>Barbados, tháng 6/2024. Chung kết cricket thế giới. Nam Phi cần <b>16 điểm trong sáu bóng cuối</b> để thắng Ấn Độ.</p>',
    '<p>David Miller đánh bổng ngay quả đầu tiên. Bóng bay cao, thẳng về phía dây biên. Qua dây là sáu điểm. Suryakumar Yadav chạy tới, bắt được, nhưng đà kéo anh <b>ra ngoài</b>.' + C('surya', 'Xem cú bắt') + '</p>',
    '<p>Chân chạm dây khi tay còn cầm bóng là hỏng. Anh tung nó lên, bước ra, bước vào, bắt lại. Miller bị loại. Ấn Độ thắng <b>bảy điểm</b>. Bài này giúp bạn hiểu vì sao cả một đất nước nín thở vì một bước chân.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: sự kiên nhẫn có tiếng nổ', t: [
    '<p>Một môn mà phần lớn thời gian là <b>chờ</b>. Rồi một tiếng gậy, và cả sân chạy.' + C('bong', 'Xem') + '</p>',
    '<p>Mười một người áo xanh rải trên một bãi cỏ rộng bằng hai sân bóng đá. Giữa bãi là một dải đất hẹp, nơi hai người đứng nhìn nhau. Gần như cả trận đấu diễn ra trong hai chục mét ấy.</p>',
    '<p>Cricket là môn của <b>vùng trống</b>. Người đánh giỏi không đánh mạnh nhất, mà đánh vào chỗ không có ai. Người bắt giỏi thì đoán trước một nhịp cái chỗ ấy ở đâu. Xem lâu, bạn bắt đầu thấy những khoảng cỏ xanh biết nói.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Một bên ném, một bên đánh. Bên đánh gom điểm, rồi <b>đổi vai</b>. Ai nhiều điểm hơn thì thắng.</p>',
      '<ul><li>Đánh xong, hai người chạy đổi đầu cho nhau: <b>1 điểm</b>.</li><li>Bóng lăn tới dây biên: <b>4 điểm</b>.' + C('satdat', 'Xem') + '</li><li>Bóng bay qua dây biên: <b>6 điểm</b>.' + C('bong', 'Xem') + '</li><li>Mất mười người là hết lượt đánh.</li></ul>',
      '<p>Bản ở Olympic là <b>T20</b>: mỗi bên 20 lượt, mỗi lượt sáu bóng, tức 120 bóng. Một người ném tối đa bốn lượt. Trận kéo dài chừng ba tiếng. Bản xưa nhất, Test, kéo tới năm ngày, và vẫn có thể hòa.</p>'
    ] },
    loai: { title: 'Bốn cách mất mạng', t: [
      '<p>Người đánh bảo vệ ba cái cọc sau lưng. Cọc đổ là <b>bị loại</b>.' + C('yorker', 'Bóng sát chân') + '</p>',
      '<ul><li><b>Bowled</b>: bóng trúng cọc.</li><li><b>Caught</b>: bị bắt trên không.</li><li><b>Run out</b>: đang chạy thì cọc bị đánh đổ.</li><li><b>LBW</b>: chân che mất đường bóng vào cọc.</li></ul>',
      '<p>LBW là luật khó nhất, vì trọng tài phải đoán: <b>nếu không có cái chân</b> thì bóng có trúng cọc không. Ngày nay có máy dựng lại đường bay. Trước đây chỉ có một người, một cái mũ, và một ngón tay giơ lên trời.</p>'
    ] },
    nem: { title: 'Quả bóng nảy đất', t: [
      '<p>Khác bóng chày, bóng ở đây <b>nảy xuống đất trước</b>.' + C('ngan', 'Ngắn') + C('vua', 'Vừa') + C('yorker', 'Sát chân') + '</p>',
      '<p>Cùng một tay ném, đổi chỗ nảy vài mét là thành quả bóng khác. Nảy xa thì vọt lên ngực. Nảy sát chân thì gậy không kịp hạ.</p>',
      '<p>Lại còn hai trường phái. <b>Ném nhanh</b> chạy đà dài, dọa bằng tốc độ. <b>Ném xoáy</b> đi vài bước, bóng chậm, nhưng chạm đất thì rẽ ngang. Đất càng khô, nứt, bóng xoáy càng khó đoán. Vì thế trước trận, ai cũng ra cúi nhìn mặt đất.</p>'
    ] },
    sapxep: { title: 'Xếp người giữ sân', t: [
      '<p>Mười một người không thể che hết. Phải <b>chọn chỗ để hở</b>.' + C('trongvong', 'Dồn vào') + C('rabien', 'Lùi ra') + '</p>',
      '<p>Dồn vào trong thì chặn được những cú đẩy nhẹ, nhưng một cú bổng là mất sáu điểm. Lùi ra biên thì bắt được cú bổng, nhưng cho họ chạy từng điểm một.' + C('nhe', 'Đẩy nhẹ') + '</p>',
      '<p>Đội trưởng đổi người sau từng quả bóng, theo người đánh thuận tay nào, thích đánh hướng nào. Có khi người ta <b>để hở có chủ ý</b>: chừa một khoảng trống mời gọi, rồi ném đúng quả bóng mà đánh vào đó thì rất dễ bị bắt.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn hai con số ở góc màn hình: <b>cần bao nhiêu điểm, còn bao nhiêu bóng</b>. Cả trận nằm ở đó.</p>',
      '<p>Cần ít hơn số bóng thì bên đánh cứ thong thả. Cần gấp đôi số bóng thì phải liều, mà liều thì dễ bị bắt.' + C('bong', 'Đánh bổng') + '</p>',
      '<p>Tháng 6/2024, Nam Phi từng cần <b>30 điểm trong 30 bóng</b>, gần như cầm chắc. Rồi Jasprit Bumrah ném hai lượt chỉ cho sáu điểm. Không có cú nào nổ. Chỉ là những quả bóng không đánh được, hết quả này tới quả khác, cho tới khi con số kia tự lớn lên.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Trẻ con Ấn Độ chơi trong ngõ bằng <b>quả bóng tennis quấn băng keo</b>, một cái gậy, và một chồng gạch làm cọc. Thế là đủ.</p>',
      '<p>Hai người cũng chơi được: một ném, một đánh, sáu quả thì đổi. Đánh trúng cho lăn qua vạch là một điểm. Bị bắt hoặc đổ cọc là đổi người.</p>',
      '<p>Khi ném, tay vung vòng qua đầu và <b>giữ khuỷu gần như thẳng</b>. Gập rồi duỗi khuỷu như ném đá là sai luật. Ở Hà Nội và TP.HCM có các đội của người nước ngoài sống ở Việt Nam; họ thường vui khi có người Việt tới xem và xin chơi thử.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Batter</b>: người đánh.</li><li><b>Bowler</b>: người ném.</li><li><b>Wicket</b>: bộ ba cọc, và cũng là một lần bị loại.</li><li><b>Over</b>: một lượt sáu bóng.</li></ul>',
      '<ul><li><b>Boundary</b>: dây biên, và cú đánh tới đó.' + C('surya', 'Xem') + '</li><li><b>Yorker</b>: bóng nảy sát chân.' + C('yorker', 'Xem') + '</li><li><b>Wide</b>: ném quá xa, cho không một điểm.</li><li><b>Duck</b>: bị loại khi chưa được điểm nào.</li></ul>',
      '<ul><li><b>176-7</b>: 176 điểm, mất bảy người.</li><li><b>Death overs</b>: mấy lượt cuối, đánh liều nhất.</li><li><b>Dot ball</b>: quả bóng không điểm. Tên nghe hiền, mà bóp nghẹt.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'dan-cong-nghe', name: 'Người có đồng nghiệp Ấn Độ', icon: '💻', intro: 'Hôm có chung kết, cả nhóm bên đó biến mất. Giờ tôi hiểu vì sao.', order: ['luat', 'xem', 'loai', 'nem', 'sapxep', 'batdau', 'thuatngu'],
      notes: { luat: 'Bốn điểm, sáu điểm, mười người. Biết ba con số là nói chuyện được rồi.', xem: 'Câu mở đầu tuyệt vời cho cuộc họp thứ Hai: "Còn mấy bóng nữa?"' } },
    { id: 'nguoi-nong', name: 'Người nóng tính', icon: '🌶️', intro: 'Ba tiếng đồng hồ. Tôi hỏi ngay: có bản ngắn hơn không?', order: ['xem', 'nem', 'luat', 'sapxep', 'loai', 'batdau', 'thuatngu'],
      notes: { xem: 'Họ thắng nhờ những quả chẳng có gì xảy ra. Tôi thì chịu không nổi quả thứ hai.', nem: 'Quả sát chân đánh vào người sốt ruột. Là tôi.' } },
    { id: 'ke-toan', name: 'Kế toán', icon: '🧾', intro: 'Điểm chia cho bóng, còn lại chia cho còn lại. Môn này của tôi.', order: ['xem', 'luat', 'sapxep', 'loai', 'nem', 'batdau', 'thuatngu'],
      notes: { xem: 'Từ mỗi bóng một điểm lên gần ba điểm. Nợ không trả thì lãi chồng lên.', sapxep: 'Nguồn lực mười một người, mặt bằng rộng gấp đôi. Phân bổ thôi.' } },
    { id: 'choi-ngo', name: 'Người lớn lên trong ngõ', icon: '🧱', intro: 'Ngày xưa tôi đá bóng bằng dép làm gôn. Gạch làm cọc thì cũng thế.', order: ['batdau', 'luat', 'loai', 'nem', 'sapxep', 'xem', 'thuatngu'],
      notes: { batdau: 'Bóng tennis quấn băng keo. Tôi đã thấy mình đi tìm cuộn băng.', loai: 'Trong ngõ nhà tôi sẽ có luật thứ năm: bay vào nhà bà Tư là loại.' } },
    { id: 'danh-bong-chay', name: 'Fan bóng chày', icon: '⚾', intro: 'Cũng gậy, cũng bóng. Sao họ đánh xong mà không thèm chạy?', order: ['nem', 'luat', 'loai', 'sapxep', 'xem', 'batdau', 'thuatngu'],
      notes: { nem: 'Bóng nảy đất trước. Mất một buổi tôi mới thôi khó chịu.', luat: 'Đánh trúng rồi vẫn được đứng yên, đánh tiếp quả sau. Xa xỉ thật.' } }
  ],
  close: { title: 'Lời kết: trở lại sợi dây biên', verb: 'xem', t: [
    '<p>Xem lại cú bắt ấy lần cuối. Để ý lúc hai tay anh <b>trống không</b>.' + C('surya', '▸ Tung lên, bước ra') + '</p>',
    '<p>Trong khoảnh khắc đó, chiếc cúp đang bay lơ lửng một mình. Bản năng của ai cũng là ôm chặt lấy. Ôm chặt thì cả hai cùng rơi ra ngoài.</p>',
    '<p>Muốn làm được thế phải tập hàng nghìn lần, đến khi việc buông tay không còn đáng sợ. Có những thứ ta chỉ giữ được bằng cách <b>dám thả nó ra đúng lúc</b>, đặt lại chân cho vững, rồi đưa tay đón về.' + C('rabien', '▸ Người đứng chờ ở biên') + '</p>'
  ], challenge: [
    '<p>Cho bên xanh lùi ra biên rồi đánh bổng. Đổi sang dồn vào vòng, đánh lại y như thế. Khác nhau bao nhiêu điểm?</p>',
    '<p>Một quả bóng tennis, một cái chai làm cọc, hai người. Mỗi người ném sáu quả cho bóng nảy đất một lần. Ai làm đổ chai nhiều hơn?</p>',
    '<p>Xem năm lượt cuối của một trận T20. Sau mỗi lượt, viết ra hai số: còn cần bao nhiêu, còn bao nhiêu bóng. Lúc nào bạn biết ai thắng?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bóng da thi đấu rất cứng. Người mới chơi bóng tennis hoặc bóng nhựa mềm.</li><li>Đánh bóng da phải có <b>mũ có lưới che mặt, giáp ống chân, găng, và đồ che hạ bộ</b>.</li><li>Không đứng quá gần trước mặt người đánh khi không đội mũ.</li><li>Chơi ngoài nắng lâu: uống nước đều, đội mũ, nghỉ trong bóng râm. Chóng mặt, hết mồ hôi, lú lẫn là dấu hiệu say nắng nặng, gọi 115.</li><li>Bóng bay ra đường thì <b>dừng lại nhìn xe</b> trước đã.</li></ul>',
  next: [
    ['Bóng chày', 'Cũng gậy và bóng, nhưng có bốn gôn.'],
    ['Bóng mềm', 'Bóng ném từ hông, tới gậy chưa đầy nửa giây.'],
    ['Khúc côn cầu trên cỏ', 'Một môn khác mà Ấn Độ từng thống trị.']
  ]
};
window.GUIDE.deep = {
  xem: [
    ['Tính thử: áp lực lớn lên thế nào', '<div class="calc">Còn 30 bóng, cần 30 điểm: 30 ÷ 30 = 1 điểm một bóng<br>24 bóng sau đó chỉ được 14 điểm<br>Còn 6 bóng, cần 16 điểm: 16 ÷ 6 ≈ 2,7 điểm một bóng</div><p>Riêng hai lượt của Bumrah: 12 bóng, 6 điểm, tức nửa điểm một bóng. Mỗi quả như thế không ghi gì lên bảng, nhưng đẩy gánh nặng sang quả kế tiếp.</p>'],
    ['Số liệu: hai trận chung kết của Ấn Độ', '<table class="mini"><tr><th></th><th>2024, Barbados</th><th>2026, Ahmedabad</th></tr><tr><td>Ấn Độ</td><td>176-7</td><td>255-5</td></tr><tr><td>Đối thủ</td><td>Nam Phi 169-8</td><td>New Zealand 159</td></tr><tr><td>Hơn nhau</td><td>7 điểm</td><td>96 điểm</td></tr></table><p>Năm 2026, Ấn Độ là đội đầu tiên bảo vệ được chức vô địch, và là đội đầu tiên có ba lần vô địch T20 thế giới.</p>']
  ],
  luat: [
    ['Tranh luận: T20 có giết chết cricket không?', '<p class="debate"><b>Có:</b> cái hay của cricket là thời gian. Rút năm ngày còn ba tiếng thì chỉ còn đánh mạnh. <b>Không:</b> nhờ ba tiếng ấy mà nước khác mới xem, mà Olympic mới nhận. Và những quả bóng của Bumrah cho thấy bản ngắn vẫn có chỗ cho sự kiên nhẫn.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Ấn Độ, Pakistan, Bangladesh, Sri Lanka, Úc, Anh, Nam Phi, New Zealand</b> và các đảo vùng Caribe. Tính số người xem, đây là một trong những môn lớn nhất thế giới.</p>',
    '<p>Olympic mới có cricket đúng một lần, ở Paris 1900. Los Angeles 2028 là lần thứ hai, cách nhau <b>128 năm</b>. Thi bản T20, cho cả nam và nữ.</p>',
    '<p>Ở Việt Nam, câu lạc bộ cricket Hà Nội có từ đầu những năm 1990, phần lớn người chơi là người nước ngoài. Đội Việt Nam từng dự SEA Games 2017 ở Kuala Lumpur. Tới cuối năm 2026, ta chưa là thành viên của hội đồng cricket quốc tế.</p>'
  ],
  events: [
    ['IPL, giải các câu lạc bộ Ấn Độ', 'mỗi năm, khoảng tháng 3 tới tháng 5', 'các thành phố Ấn Độ', 'dịch vụ có bản quyền; nhiều đoạn hay trên mạng'],
    ['Cúp thế giới nam, bản 50 lượt', '4/10 – 21/11/2027', 'Nam Phi, Zimbabwe, Namibia', 'kênh của ICC'],
    ['Olympic 2028, nữ', '12–20/7/2028', 'Pomona, vùng Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam'],
    ['Olympic 2028, nam', '22–29/7/2028', 'Pomona, vùng Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
