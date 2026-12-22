/* Nội dung bài "Bóng chuyền bãi biển cho người mới: hai người và một bài hát" – khung ở js/guide.js, minh họa ở stage-bong-chuyen-bai-bien.js
   Viết 22/12/2026. Kết quả theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-chuyen-bai-bien-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bài hát ở ván thứ ba', t: [
    '<p>Paris, 9/8/2024, tối muộn. Sân cát nằm ngay dưới chân tháp Eiffel. Chung kết nữ, ván quyết định, Brazil dẫn Canada <b>12-7</b>.</p>',
    '<p>Sau một pha tranh bóng trên mép lưới, Ana Patrícia và Brandie Wilkerson chỉ tay vào nhau, to tiếng. Trọng tài chen vào giữa, rút thẻ vàng.' + C('imagine', 'Xem ba ván') + '</p>',
    '<p>Rồi người chỉnh nhạc bật “Imagine” của John Lennon. Khán đài hát theo. Hai cô gái đang cau có <b>bật cười</b>. Mấy phút sau Brazil thắng 15-10. Bài này kể về một môn mà mỗi bên chỉ có hai người, không ai để thay, và không chỗ nào để trốn.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nói chuyện sau lưng', t: [
    '<p>Trước mỗi pha giao bóng, một người đứng sát lưới, quay lưng lại bạn mình, giấu tay sau lưng và <b>ra dấu bằng ngón tay</b>.' + C('doc', 'Một ngón: chặn dọc') + '</p>',
    '<p>Đó là một lời hứa: tôi che bên này, bạn lo bên kia. Không ai nói thành tiếng. Rồi cả hai nhảy, chạy, tin rằng người kia làm đúng phần mình.</p>',
    '<p>Hãy để ý lúc bóng còn đang bay: người cứu bóng đã bắt đầu chạy <b>trước khi</b> bàn tay kia chạm bóng. Họ đọc cái vai, cái khuỷu, cái liếc mắt. Cát làm mọi thứ chậm đi một nhịp, nên ai chờ nhìn thấy rồi mới chạy thì đã trễ.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Hai đấu hai, sân <b>16 × 8 mét</b> trên cát. Mỗi bên tối đa ba chạm rồi phải trả bóng qua lưới.</p>',
      '<ul><li>Thắng <b>hai trong ba ván</b>. Hai ván đầu tới 21, ván ba tới 15.</li><li>Phải hơn <b>hai điểm</b>, không có mức trần.' + C('imagine', 'Xem ván 26-24') + '</li><li>Mỗi pha bóng là một điểm, ai giao cũng vậy.</li><li>Không có người thay.</li></ul>',
      '<p>Sân mỗi bên 64 mét vuông cho hai người. Trong nhà là 81 mét vuông cho sáu người. Lưới cao như trong nhà: nam 2,43 mét, nữ 2,24 mét. Bóng thì non hơi hơn hẳn, để bay chậm và nghe lời gió. Mỗi bên có một lần xin nghỉ 30 giây trong một ván.</p>'
    ] },
    chan: { title: 'Chặn một nửa, cứu một nửa', t: [
      '<p>Một người nhảy chặn ở lưới. Người kia lo <b>tất cả phần sân còn lại</b>.' + C('doc', 'Chặn dọc') + C('cheo', 'Chặn chéo') + '</p>',
      '<p>Vệt tối trong hình là chỗ đôi tay chặn che được. Nếu chặn dọc biên thì người cứu đứng sang phía chéo, và ngược lại. Hai người đứng cùng một phía là lỗi lớn nhất của dân mới chơi.</p>',
      '<p>Có khi họ <b>đánh lừa</b>: đứng như sắp chặn dọc, tới lúc cuối mới nghiêng sang chéo. Hoặc không chặn nữa, lùi về cùng cứu, gọi là rút. Người chặn chạm bóng rồi thì cả đội chỉ còn <b>hai chạm</b>, khác với trong nhà.</p>'
    ] },
    danh: { title: 'Mạnh hay khéo', t: [
      '<p>Đập mạnh thì bóng đi nhanh. Đánh khéo thì bóng đi <b>đúng chỗ trống</b>.' + C('dapcheo', 'Đập chéo') + C('long', 'Lốp') + '</p>',
      '<p>Thử cả bốn cú trước kiểu chặn dọc, rồi đổi sang chặn chéo.' + C('dapdoc', 'Đập dọc') + C('cat', 'Cắt sát lưới') + ' Bạn sẽ thấy: không có cú nào lúc nào cũng thắng.</p>',
      '<p>Vì thế người bạn của tay đập luôn <b>hô to</b> trong lúc bóng còn trên cao: “dọc!”, “chéo!”, “trống!”. Tay đập không kịp nhìn sang bên kia lưới. Đôi mắt của họ là cái miệng của đồng đội.</p>'
    ] },
    tay: { title: 'Bàn tay khó tính', t: [
      '<p>Trong nhà được xòe tay bỏ nhỏ. Trên cát thì <b>không</b>. Phải gõ bằng đốt ngón hoặc cạnh bàn tay.' + C('got', 'Gõ đốt ngón') + C('mo', 'Lỗi') + '</p>',
      '<p>Chuyền hai bằng ngón tay cũng bị soi kỹ: bóng xoáy nhiều hay dính tay là thổi. Vì vậy bạn sẽ thấy họ <b>đệm bằng cẳng tay</b> để chuyền cho nhau, trông hiền mà rất khó.</p>',
      '<p>Lý do của những luật ấy: sân chỉ có hai người giữ. Nếu cho xòe tay thả bóng vào đâu cũng được thì phòng thủ coi như hết cửa, và những pha cứu bóng dài, thứ hay nhất của môn này, sẽ biến mất.</p>'
    ] },
    gio: { title: 'Gió, nắng và chuyện đổi sân', t: [
      '<p>Cứ mỗi <b>7 điểm</b> hai đội lại đổi bên, ván ba thì mỗi 5 điểm. Để không ai hưởng gió hay chịu nắng cả trận.' + C('nguoc', 'Ngược gió') + C('xuoi', 'Xuôi gió') + '</p>',
      '<p>Nhiều người tưởng đứng xuôi gió là lợi. Với cú giao thì chưa chắc: ngược gió bóng rơi gắt, dễ vào sân, được phép đánh hết sức. Xuôi gió thì cứ trôi quá vạch.</p>',
      '<p>Cát cũng là đối thủ. Cát sâu lấy đi độ bật, nên họ nhảy thẳng lên chứ ít lao tới trước. Người từ trong nhà chuyển ra thường nhảy <b>sớm quá</b>: chân lún, người lên chậm, bóng thì đã đi rồi.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>ngón tay sau lưng</b>, rồi xem có đúng như họ hứa không.' + C('cheo', 'Hai ngón: chéo') + '</p>',
      '<p>Xem bên giao bóng nhắm vào ai. Họ chọn <b>một người</b> và giao vào người đó suốt cả ván, vì ai đỡ bóng thì người ấy phải chạy lên đập. Đỡ, chạy, nhảy, rồi lại đỡ. Đến điểm thứ 15 hãy nhìn cái lưng của họ.</p>',
      '<p>Tới cuối ván hai, đếm số lần người bị nhắm chọn cú khéo thay cho cú đập. Khi chân hết lực, họ sống bằng mắt. Đội giỏi biết đổi người chuyền sang đánh ngay ở <b>chạm thứ hai</b> để cứu bạn mình một nhịp thở.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Một quả bóng, một khoảng cát, bốn người. Kẻ sân nhỏ thôi, <b>6 × 6 mét</b> mỗi bên, căng một sợi dây thay lưới.</p>',
      '<p>Buổi đầu chỉ đệm bóng qua lại. Đếm xem được bao nhiêu lần liền. Đến 20 lần hẵng tập đập. Chơi hai đấu hai sớm: chỉ khi có hai người bạn mới học được chuyện <b>che cho nhau</b>.</p>',
      '<p>Nước ta có hơn ba nghìn cây số bờ biển. Sáng sớm hoặc sau bốn giờ chiều, bãi nào cũng có người căng lưới. Chưa có biển thì sân cát trong phố cũng được, miễn cát sạch và sâu hơn một gang tay.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Block</b>: chặn.' + C('doc', 'Xem') + '</li><li><b>Dig</b>: cứu bóng.</li><li><b>Side out</b>: đỡ giao bóng và ghi điểm ngay.</li></ul>',
      '<ul><li><b>Line</b>: dọc biên. <b>Angle</b>: chéo.</li><li><b>Cut shot</b>: cắt sát lưới.' + C('cat', 'Xem') + '</li><li><b>Pokey</b>: gõ bằng đốt ngón.' + C('got', 'Xem') + '</li></ul>',
      '<ul><li><b>Pull</b>: giả vờ chặn rồi lùi về cứu.</li><li><b>Joust</b>: hai người cùng đẩy một quả bóng trên mép lưới.</li><li><b>On two</b>: đánh luôn ở chạm thứ hai.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'vo-chong', name: 'Đôi vợ chồng', icon: '💑', intro: 'Hai người giữ một mảnh sân. Nghe quen quá.', order: ['chan', 'gio', 'luat', 'danh', 'tay', 'xem', 'batdau', 'thuatngu'],
      notes: { chan: 'Anh lo tiền nhà, em lo tiền học. Khổ nhất là hôm cả hai cùng tưởng người kia lo.', gio: 'Cứ một lúc lại đổi bên. Ai cũng phải có phần nắng của mình.' } },
    { id: 'bo-doi', name: 'Người lính về hưu', icon: '🎖️', intro: 'Ra dấu bằng tay sau lưng. Tôi biết ngôn ngữ này.', order: ['luat', 'chan', 'xem', 'danh', 'gio', 'tay', 'batdau', 'thuatngu'],
      notes: { chan: 'Dấu hiệu chỉ có giá trị khi người ra dấu giữ lời.', xem: 'Nhắm vào một người cho tới khi người ấy mỏi. Chuyện cũ như trái đất.' } },
    { id: 'co-giao', name: 'Cô giáo thể dục', icon: '👩‍🏫', intro: 'Trường tôi gần biển. Tôi đang tính bỏ sân xi măng.', order: ['batdau', 'luat', 'tay', 'danh', 'chan', 'gio', 'xem', 'thuatngu'],
      notes: { batdau: 'Trên cát, đứa nhút nhát nhất cũng dám ngã.', tay: 'Cho các em đệm bằng cẳng tay trước. Đỡ đau ngón, lại đúng luật.' } },
    { id: 'nhac-si', name: 'Người chỉnh nhạc', icon: '🎧', intro: 'Nghề của tôi là chọn đúng bài, đúng lúc. Người ở Paris hôm ấy là thầy tôi.', order: ['xem', 'gio', 'luat', 'chan', 'danh', 'tay', 'batdau', 'thuatngu'],
      notes: { xem: 'Khán đài căng thì đừng tăng âm lượng. Đổi bài.', gio: 'Loa cũng phải biết hướng gió.' } },
    { id: 'thap', name: 'Người thấp', icon: '📏', intro: 'Tôi một mét sáu. Tưởng môn này không có phần mình.', order: ['danh', 'chan', 'xem', 'luat', 'tay', 'gio', 'batdau', 'thuatngu'],
      notes: { danh: 'Lốp và cắt không hỏi chiều cao. Chúng hỏi mắt.', chan: 'Người chặn thì cần cao. Người lo hai phần ba mặt sân thì cần nhanh.' } }
  ],
  close: { title: 'Lời kết: trở lại dưới chân tháp', verb: 'xem', t: [
    '<p>Xem lại ba ván lần cuối. Ván một Brazil gỡ từ 5-11. Ván hai thua đậm. Ván ba 15-10.' + C('imagine', '▸ Xem lại') + '</p>',
    '<p>Wilkerson sau đó bảo chỉ là hiểu lầm: chị đang đáp lại người nhà trên khán đài, bên kia tưởng bị trêu. Hai người giỏi nhất thế giới, đọc được cả cái nhích vai của nhau, vậy mà <b>đọc nhầm một câu nói</b>.</p>',
    '<p>Rồi một bài hát làm được việc mà trọng tài và tấm thẻ vàng không làm được. Không ai giảng hòa, không ai xin lỗi. Chỉ là cả sân cùng nhớ ra mình đang <b>chơi</b>, trên cát, một buổi tối mùa hè.' + C('doc', '▸ Một ngón tay sau lưng') + '</p>'
  ], challenge: [
    '<p>Chọn “Chặn dọc”, thử cả bốn cú đánh. Cú nào ăn điểm? Đổi sang “Chặn chéo” rồi thử lại.</p>',
    '<p>Đứng đối diện một người bạn, đệm bóng qua lại không nói câu nào. Rồi làm lại, lần này gọi tên nhau trước mỗi lần chạm. Lần nào lâu hơn?</p>',
    '<p>Xem một trận trên mạng, tắt tiếng, chỉ nhìn ngón tay sau lưng người chặn. Đoán chỗ người cứu sẽ chạy tới.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Nắng biển phản chiếu từ cát: đội mũ, bôi kem chống nắng, tránh chơi từ 10 giờ tới 15 giờ. Uống nước trước khi khát.</li><li>Cát trưa có thể làm <b>bỏng bàn chân</b>. Thử bằng mu bàn tay, nóng quá thì mang tất cát.</li><li>Đi một vòng nhặt vỏ sò, mảnh chai, que nhọn trước khi chơi.</li><li>Lần đầu trên cát, bắp chân và gân gót chịu tải lạ: chơi 30 phút rồi nghỉ, đừng chơi cả buổi.</li><li>Chóng mặt, buồn nôn, ngừng đổ mồ hôi giữa trời nắng: vào bóng mát, làm mát cơ thể ngay, và <b>gọi 115</b> nếu lơ mơ.</li></ul>',
  next: [
    ['Bóng chuyền', 'Người anh sáu người, trong nhà, có người thay.'],
    ['Lướt sóng', 'Cũng bãi biển ấy, đi ra xa hơn một chút.'],
    ['Tennis', 'Hai người một bên, và nghệ thuật che sân cho nhau.']
  ]
};
window.GUIDE.deep = {
  chan: [
    ['Tính thử: vì sao phải có người chặn?', '<div class="calc">sân mỗi bên 8 × 8 = 64 m²<br>người cứu trong 0,3 giây chạy được: 3,2 × 0,3 ≈ 1 m, với tay thêm 1 m<br>che được ≈ 3,14 × 2² ≈ 12,5 m²</div><p>Trước một cú đập mạnh, một người chỉ giữ nổi chừng một phần năm sân. Đôi tay chặn không cần chạm bóng: chỉ cần làm cho tay đập <b>không dám</b> đánh vào nửa bên ấy. Tốc độ là giả định.</p>']
  ],
  xem: [
    ['Số liệu: ba ván chung kết nữ Paris 2024', '<table class="mini"><tr><th></th><th>Brazil</th><th>Canada</th></tr><tr><td>Ván 1</td><td>26</td><td>24</td></tr><tr><td>Ván 2</td><td>12</td><td>21</td></tr><tr><td>Ván 3</td><td>15</td><td>10</td></tr><tr><td>Tổng</td><td>53</td><td>55</td></tr></table><p>Cộng lại, Canada ghi được <b>nhiều điểm hơn</b>. Môn này không hỏi bạn ghi bao nhiêu, mà hỏi bạn ghi vào lúc nào.</p>'],
    ['Tranh luận: giao bóng mãi vào một người có đẹp không?', '<p class="debate"><b>Không đẹp:</b> như bắt nạt người yếu hơn. <b>Đẹp:</b> đó là chiến thuật, và người bị nhắm có cơ hội chứng minh mình đứng vững. Nhiều đôi còn bỏ công tập cho người yếu hơn trở thành người <b>muốn</b> nhận bóng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Brazil và Mỹ</b> là hai cái nôi. Vài năm nay châu Âu lên mạnh: Na Uy, Thụy Điển, Đức, Hà Lan, Thụy Sĩ.</p>',
    '<p>Môn này được trình diễn ở Barcelona 1992 và thành môn chính thức từ Atlanta 1996. Ở Paris 2024, Mỹ trắng tay cả nam lẫn nữ, chuyện hiếm thấy.</p>',
    '<p>Đông Nam Á có Thái Lan và Indonesia thường đứng đầu ở SEA Games. Việt Nam có giải bãi biển hằng năm ở các thành phố ven biển, vé thường không khó mua, và đứng cách sân chừng ba mét là nghe được cả tiếng hai người gọi nhau.</p>'
  ],
  events: [
    ['Giải vô địch thế giới 2027', 'mùa hè 2027', 'Hà Lan: The Hague, Rotterdam, Apeldoorn', 'kênh của Volleyball World'],
    ['Olympic 2028', '15–29/7/2028', 'bãi Alamitos, Long Beach, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
