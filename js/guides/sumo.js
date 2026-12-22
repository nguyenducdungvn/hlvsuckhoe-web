/* Nội dung bài "Sumo cho người mới" – khung ở js/guide.js, minh họa ở stage-sumo.js
   Viết 22/12/2026. Kyushu 2026 theo Combat Press, Sumo Tours; luật, võ đài theo Wikipedia; lịch 2027 theo Japan Travel. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'sumo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người hạng bảy', t: [
    '<p>Fukuoka, 22/11/2026, ngày cuối của giải Kyushu. <b>Wakamotoharu</b>, đô vật hạng bảy, vừa thắng trận thứ mười ba. Cả nhà thi đấu nhìn sang phòng chờ: chỉ còn <b>Onosato</b>, một yokozuna, tức là bậc cao nhất của môn này.</p><p>Onosato cũng thắng. Hai người cùng 13 – 2. Phải đấu thêm một trận.' + C('fukuoka', 'Xem trận đấu thêm') + '</p>',
    '<p>Sumo không có hạng cân, không hiệp hai, không gỡ điểm. Mười lăm ngày gói lại trong vài giây. Người hạng bảy lao tới, người hạng nhất ôm lấy đùi anh, đẩy, và hết.' + C('oshi', 'Một trận thường') + '</p>',
    '<p>Onosato có chức vô địch thứ bảy. Wakamotoharu cúi chào, bước xuống. Trên võ đài sumo, người thắng không giơ tay, người thua không đập đất. Muốn hiểu vì sao, ta bắt đầu từ cái vòng tròn.' + C('tachiai', 'Cú lao đầu tiên') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: bốn phút cho bốn giây', t: [
    '<p>Hai người ngồi xổm, nhìn nhau. Đứng dậy. Ném một nắm <b>muối</b>. Ngồi xuống, lại nhìn. Lại đứng dậy. Người mới xem sốt ruột: sao chưa đánh?</p>',
    '<p>Rồi hai nắm tay chạm đất, và ba trăm cân thịt lao vào nhau. Thường chỉ vài giây là xong.' + C('tachiai', 'Xem cú lao') + '</p>',
    '<p>Khi đã quen, bạn sẽ thấy bốn phút kia mới là phần hay. Ai nhìn xuống trước. Ai ném muối cao hơn hôm qua. Trận đấu bắt đầu từ lúc chưa ai chạm vào ai, và nhiều khi kết thúc ở đó.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: hai cách thua', t: [
      '<p>Dễ nhất trong các môn võ. Bạn thua khi:</p><ul><li>Bất cứ chỗ nào ngoài <b>lòng bàn chân</b> chạm đất.' + C('hataki', 'Chạm tay') + '</li><li>Bạn ra <b>khỏi vòng</b>, kể cả một ngón chân.' + C('oshi', 'Ra vòng') + '</li></ul>',
      '<p>Cấm đấm, đá, nắm tóc, chọc mắt, bóp cổ, bẻ ngón tay. Còn tát, đẩy, ôm, quăng, ngáng đều được.</p><p>Trận bắt đầu khi <b>cả hai</b> người chạm tay xuống đất. Lao sớm thì làm lại.</p>',
      '<p>Hai người cùng đổ thì sao? Trọng tài phải chỉ ngay một bên, không được nói “hòa”. Năm giám khảo ngồi quanh võ đài có thể lên hội ý, và nếu vẫn không phân được thì đấu lại. Khi một người đã bị nhấc khỏi đất, người kia được chống tay trước để khỏi đè gãy bạn mình: lòng tử tế có ghi trong luật.</p>'
    ] },
    vong: { title: 'Võ đài: đất sét, rơm và muối', t: [
      '<p>Võ đài gọi là <b>dohyo</b>: nền đất sét đắp cao, vòng tròn đường kính <b>4,55 mét</b>, viền bằng bó rơm. Trên đầu treo một mái đền.</p>',
      '<p>Muối để thanh tẩy. Dậm chân để xua điều dữ. Trọng tài mặc áo lụa, cầm quạt. Mọi thứ đều từ nghi lễ Thần đạo mà ra.</p>',
      '<p>Vành rơm nhô lên một chút, và đó là thứ cứu nhiều người thua: gót chân tì được vào rơm thì còn chống lại được một nhịp. Hãy nhìn gót chân ở sát vòng, đừng nhìn mặt.' + C('uwate', 'Lật kèo ở vành rơm') + '</p>'
    ] },
    don: { title: 'Bốn cách thắng bạn sẽ gặp mỗi ngày', t: [
      '<ul><li><b>Oshidashi</b>: đẩy thẳng ra ngoài.' + C('oshi', 'Xem') + '</li><li><b>Yorikiri</b>: ôm đai, ép ngực, đưa ra.' + C('yori', 'Xem') + '</li><li><b>Hatakikomi</b>: né rồi vỗ xuống.' + C('hataki', 'Xem') + '</li><li><b>Uwatenage</b>: nắm đai ngoài, quăng.' + C('uwate', 'Xem') + '</li></ul>',
      '<p>Hiệp hội Sumo công nhận 82 đòn thắng, nhưng phần lớn trận kết thúc bằng vài đòn đầu bảng. Người ta chia đô vật thành hai kiểu: người <b>đẩy</b> và người <b>nắm đai</b>. Trận hay nhất là khi hai kiểu ấy gặp nhau.</p>',
      '<p>Né người ngay cú lao đầu, gọi là <i>henka</i>, đúng luật, và khán giả vẫn thở dài. Nhất là khi người né ở bậc cao hơn. Sumo có một bộ luật viết, và một bộ luật nữa nằm trong tiếng thở dài ấy.' + C('hataki', 'Né và vỗ') + '</p>'
    ] },
    can: { title: 'Cân nặng: to hơn thì thắng?', t: [
      '<p>Sumo nhà nghề <b>không có hạng cân</b>. Người 110 cân có thể gặp người 180 cân. Nặng là lợi thế thật, nhưng chưa đủ.' + C('nang', 'Nặng gặp vừa') + C('nhe', 'Nhẹ gặp vừa') + '</p>',
      '<p>Cú lao là khối lượng nhân tốc độ. Người nhẹ phải nhanh hơn, hoặc phải thấp hơn, hoặc phải ở chỗ khác khi người kia tới.' + C('nhanh', 'Nhẹ mà nhanh') + '</p>',
      '<p>Đô vật hạng cao nhất nặng trung bình hơn 160 cân. Bí quyết là bữa <i>chanko</i>, nồi lẩu lớn cả lò cùng ăn, sau buổi tập sáng lúc bụng rỗng. Cái giá cũng có thật: đầu gối, tiểu đường, tim mạch. Nhiều người giải nghệ xong việc đầu tiên là giảm cân. Đừng ai ăn theo họ.</p>'
    ] },
    bac: { title: 'Thang bậc: mười lăm ngày một lần xếp lại', t: [
      '<p>Mỗi năm có <b>sáu</b> giải lớn, mỗi giải 15 ngày. Thắng 8 trận trở lên thì lên hạng, thua 8 trận thì xuống. Không ai có hợp đồng giữ chỗ.</p>',
      '<p>Bậc từ trên xuống: <b>yokozuna</b>, ozeki, sekiwake, komusubi, rồi maegashira đánh số. Hạng nhất có 42 người. Hai hạng trên cùng đấu mỗi ngày một trận, các hạng dưới bảy trận mỗi giải.</p>',
      '<p>Yokozuna là bậc không bao giờ bị giáng. Khi không còn xứng thì họ <b>giải nghệ</b>. Onosato là yokozuna thứ 75 trong lịch sử. Từ hạng hai trở xuống, đô vật gần như không có lương, ở chung một lò, nấu ăn, giặt đồ cho đàn anh.' + C('fukuoka', 'Khi hạng 7 gặp hạng 1') + '</p>'
    ] },
    batdau: { title: 'Tập thử: phần nào cho người thường', t: [
      '<p>Bạn không cần nặng, và <b>đừng</b> tăng cân để tập. Sumo nghiệp dư có hạng cân, có cả nữ. Bài tập nền của họ hợp với mọi người.</p>',
      '<ul><li><b>Shiko</b>: dang chân, nhấc một chân lên cao, hạ xuống chậm, ngồi thấp. Mỗi bên mười lần.</li><li><b>Suriashi</b>: đi trượt chân ở thế ngồi thấp, chân không rời đất.</li><li><b>Đẩy tường</b>: hông thấp, khuỷu khép.</li></ul>',
      '<p>Ở Việt Nam chưa thấy nơi dạy sumo phổ biến. Người tập vật dân tộc, judo có sẵn nền rất gần. Muốn thử trò đẩy vòng với bạn: tập trên thảm, chỉ dùng hai bàn tay đẩy ngực, không lao từ xa, ngang cân.' + C('oshi', 'Thế đẩy') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Rikishi</b>: đô vật.</li><li><b>Dohyo</b>: võ đài.</li><li><b>Mawashi</b>: chiếc đai.</li><li><b>Basho</b>: giải đấu 15 ngày.</li></ul>',
      '<ul><li><b>Tachiai</b>: cú lao đầu tiên.' + C('tachiai', 'Xem') + '</li><li><b>Yusho</b>: chức vô địch.</li><li><b>Banzuke</b>: bảng xếp hạng, viết tay bằng chữ tí hon.</li></ul>',
      '<ul><li><b>Kachi-koshi</b>: đủ tám trận thắng. <b>Make-koshi</b>: ngược lại.</li><li><b>Kinboshi</b>, “sao vàng”: đô vật thường thắng một yokozuna.</li><li><b>Mono-ii</b>: giám khảo hội ý trên võ đài.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Tôi chờ bốn phút. Rồi tôi chớp mắt, thế là hết trận.', order: ['luat', 'don', 'vong', 'bac', 'can', 'batdau', 'thuatngu'],
      notes: { luat: 'Xem lại chậm luôn có. Nhìn chân.', bac: 'Chọn một người để theo cả 15 ngày. Từ ngày thứ năm là bạn mất ngủ.' } },
    { id: 'nho-con', name: 'Đô vật nhỏ con', icon: '🐜', intro: 'Tôi 110 cân. Ở đây người ta gọi tôi là bé.', order: ['can', 'don', 'luat', 'vong', 'bac', 'batdau', 'thuatngu'],
      notes: { can: 'Thấp hơn ông ấy, nhanh hơn ông ấy. Và đừng ở chỗ ông ấy tưởng.', don: 'Tôi có một trăm cách né. Dùng được một lần mỗi giải.' } },
    { id: 'judo', name: 'Người tập judo, vật', icon: '🤼', intro: 'Nắm đai rồi thì tôi thấy như ở nhà.', order: ['don', 'luat', 'can', 'batdau', 'vong', 'bac', 'thuatngu'],
      notes: { don: 'Uwatenage là anh em của những cú ném bạn đã biết. Chỉ là không có áo để nắm.', luat: 'Không có đòn nằm. Đầu gối chạm đất là xong, đứng dậy cúi chào.' } },
    { id: 'du-khach', name: 'Khách đi Nhật', icon: '🗼', intro: 'Tôi mua vé rẻ nhất, tới từ sáng. Khán đài vắng, nghe được cả tiếng thở.', order: ['bac', 'vong', 'luat', 'don', 'can', 'batdau', 'thuatngu'],
      notes: { bac: 'Buổi sáng là hạng dưới. Hai hạng trên bắt đầu sau bữa trưa. Hạng nhất từ khoảng bốn giờ chiều.', vong: 'Đừng bước lên võ đài. Kể cả để chụp ảnh.' } },
    { id: 'phu-nu', name: 'Nữ đô vật nghiệp dư', icon: '🌸', intro: 'Tôi vô địch hạng 65 cân. Tôi chưa từng được bước lên dohyo ở Tokyo.', order: ['batdau', 'luat', 'can', 'don', 'vong', 'bac', 'thuatngu'],
      notes: { vong: 'Sumo nhà nghề không cho phụ nữ lên võ đài. Ở Nhật người ta cũng đang tranh cãi chuyện này.', batdau: 'Shiko mười lần mỗi bên, mỗi sáng. Đầu gối tôi khỏe hơn hồi hai mươi tuổi.' } }
  ],
  close: { title: 'Lời kết: trở lại Fukuoka', verb: 'xem', t: [
    '<p>Hạng bảy, mười ba trận thắng, và một trận thua ở đúng chỗ đau nhất.' + C('fukuoka', '▸ Xem lại') + '</p>',
    '<p>Tháng Một, bảng xếp hạng được viết lại bằng tay. Mỗi cái tên dịch lên hay xuống theo mười lăm ngày vừa rồi, rồi mọi người lại bắt đầu từ 0 – 0.</p>',
    '<p>Người thắng cúi chào thấp như người thua. Có nơi gọi đó là lễ phép. Tôi nghĩ họ chỉ nhớ rất rõ rằng hai tháng nữa, trên cùng nắm đất này, mọi thứ có thể ngược lại.' + C('tachiai', '▸ Hai nắm tay chạm đất') + '</p>'
  ], challenge: [
    '<p>Bấm “Nặng gặp vừa”, “Nhẹ gặp vừa”, “Nhẹ mà nhanh”. Người nhẹ phải nhanh hơn bao nhiêu mới hòa?</p>',
    '<p>Tập shiko mười lần mỗi bên, thật chậm. Chân nào đứng trụ run hơn?</p>',
    '<p>Xem năm trận liền. Trước mỗi trận, nhìn cú ném muối và đoán người thắng. Bạn đúng mấy?</p>'
  ] },
  warn: '<p><b>Đừng bắt chước mấy chuyện này</b></p><ul><li>Không ăn dồn để tăng cân. Cơ thể người nhà nghề được bác sĩ và cả một lò theo dõi, mà vẫn phải trả giá.</li><li>Không lao đầu vào nhau. Va đầu, gập cổ là tai nạn nặng nhất của môn này.</li><li>Tập trên thảm hoặc cát, không tập trên nền cứng.</li><li>Đau gối thì shiko thấp vừa thôi. Đầu gối đi cùng hướng mũi chân.</li></ul>',
  next: [
    ['Vật cổ điển và vật tự do', 'Khi được phép nằm xuống đất.'],
    ['Shiko cho người ngồi văn phòng', 'Mười phút cho hông và gối.'],
    ['Một ngày ở Ryogoku', 'Từ vé sáng tới trống chiều.']
  ]
};
window.GUIDE.deep = {
  can: [
    ['Phép tính: người nhẹ phải nhanh hơn bao nhiêu', '<div class="calc">160 kg × 3 m/giây = 480<br>110 kg × 3 m/giây = 330 → bị đẩy lùi 0,56 m/giây<br>110 kg × 4,4 m/giây = 484 → hòa</div><p>Nhanh hơn gần một nửa mới bằng. Vì vậy người nhẹ hiếm khi lao thẳng. Đây là phép tính va chạm đơn giản, coi hai người dính vào nhau sau khi chạm.</p>']
  ],
  vong: [
    ['Lịch sử: từ sân đền tới Kokugikan', '<p>Sumo gắn với lễ cầu mùa ở đền từ hơn nghìn năm trước, thành trò diễn trong cung, rồi thành môn nhà nghề ở phố thị thời Edo. Vòng rơm xuất hiện để ngăn khán giả và đô vật xô vào nhau. Lịch sáu giải một năm có từ 1958.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Trung tâm là <b>Nhật Bản</b>. Nhiều nhà vô địch lớn tới từ <b>Mông Cổ</b>, và gần đây có cả người Ukraina như Aonishiki.</p>',
    '<p>Sáu giải lớn: tháng Một, Năm, Chín ở Tokyo; tháng Ba ở Osaka; tháng Bảy ở Nagoya; tháng Mười Một ở Fukuoka. Ở Việt Nam xem chương trình tóm tắt tiếng Anh của NHK World rất tiện.</p>',
    '<p>Sumo nghiệp dư có giải thế giới, có nữ, có hạng cân, và từng nằm trong World Games. Con đường vào Olympic nhiều năm nay chưa thành. SEA Games 34 không có tên môn này trong những danh sách chúng tôi đọc được.</p>'
  ],
  events: [
    ['Giải tháng Một', '10 – 24/1/2027', 'Kokugikan, Tokyo', 'NHK World có bản tóm tắt mỗi ngày'],
    ['Giải tháng Ba', 'tháng 3/2027', 'EDION Arena, Osaka', 'như trên'],
    ['Giải tháng Năm và tháng Chín', 'tháng 5 và 9/2027', 'Kokugikan, Tokyo', 'như trên'],
    ['Giải tháng Bảy', 'tháng 7/2027', 'IG Arena, Nagoya', 'như trên'],
    ['Giải Kyushu', 'tháng 11/2027', 'Fukuoka', 'nơi của câu chuyện mở đầu']
  ]
};
})();
