/* Nội dung bài "Xe đạp lòng chảo cho người mới: đi chậm mới khó" – khung ở js/guide.js, minh họa ở stage-xe-dap-long-chao.js
   Viết 22/12/2026. Thể thức theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'xe-dap-long-chao-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: “nếu họ để hở thì em đi nhé?”', t: [
    '<p>Izu, Nhật Bản, 8/8/2021, ngày cuối của Olympic Tokyo. Trước chung kết keirin, Jason Kenny hỏi huấn luyện viên: nếu họ để hở một khoảng thì em cứ đi luôn nhé?</p><p>Xe máy dẫn đường vừa rẽ ra. Kenny ngoái lại. Có một khoảng hở.' + C('tokyo', 'Xem 3 vòng cuối') + '</p>',
    '<p>Còn <b>ba vòng</b>, 750 mét. Ở trình độ này, đi sớm như vậy coi như biếu huy chương cho người bám sau. Nhưng Matthew Glaetzer, người ngay sau, lại đang quay đầu nhìn các đối thủ khác. Khoảng hở rộng ra. Kenny kể: vòng cuối cùng dài như nửa tiếng.' + C('tokyo', 'Xem lại') + '</p>',
    '<p>Anh thắng 0,763 giây, tấm vàng Olympic thứ bảy. Một cuộc đua dưới một phút, và nó được định đoạt trong nửa giây có người nhìn nhầm hướng. Môn này là vậy: rất nhanh, và <b>phần khó nhất là lúc đi chậm</b>.' + C('dungyen', 'Đứng yên trên xe') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cái bát gỗ', t: [
    '<p>Đường đua lòng chảo là một cái bát gỗ bóng loáng, dài 250 mét, thành bát dựng cỡ <b>42 độ</b>. Đứng dưới chân nhìn lên, bạn sẽ không tin là có người đi xe đạp trên đó.' + C('k50', 'Đi 50 km/giờ') + '</p>',
    '<p>Trong nhà thi đấu có tiếng bánh xe lướt trên gỗ, nghe như tiếng xé lụa dài. Chiếc xe thì tối giản tới cùng: một líp cố định, <b>không phanh</b>, không đề. Muốn chậm lại thì chân ghì bàn đạp.</p>',
    '<p>Nước rút tay đôi bắt đầu bằng hai người đi bộ trên bánh xe, liếc nhau, có khi đứng hẳn.' + C('dungyen', 'Đứng yên') + ' Rồi trong mười giây họ đạt hơn 70 km/giờ. Hiếm có môn nào đi từ im lặng sang bùng nổ nhanh đến thế.</p>'
  ] },
  blocks: {
    duong: { title: 'Đường đua và chiếc xe', t: [
      '<ul><li>Một vòng <b>250 m</b>, đi ngược chiều kim đồng hồ.</li><li>Vạch <b>đen</b>: đường ngắn nhất.</li><li>Vạch <b>đỏ</b>: ranh giới làn nước rút.</li><li>Vạch <b>xanh</b>: phía trên là chỗ nghỉ, chỗ chờ.</li></ul>',
      '<p>Khi đã vào nước rút dưới vạch đỏ thì người dẫn <b>không được lượn ra</b> cản, người sau không được chui xuống bên trong. Muốn vượt phải vượt phía ngoài, tức là đi đường dài hơn.</p>',
      '<p>Chỗ cao là kho dự trữ. Đường chênh nhau chừng 4 – 5 mét từ chân lên đỉnh dốc; lao từ trên xuống là lấy lại phần sức đã bỏ ra khi leo. Tay đua hay lượn lên cao trước khi tấn công cũng vì thế.' + C('nup', 'Xem cú vượt') + '</p>'
    ] },
    doc: { title: 'Vì sao đường phải nghiêng', t: [
      '<p>Vào cua phải ngả người. Càng nhanh càng ngả nhiều. Đường nghiêng sẵn thì bánh xe vẫn bám.' + C('k50', '50 km/giờ') + C('k75', '75 km/giờ') + '</p>',
      '<p>Đi <b>chậm</b> trên dốc mới nguy.' + C('k30', '30 km/giờ') + ' Người đứng gần thẳng mà mặt gỗ dốc 42 độ, lốp trượt xuống. Buổi đầu ở sân lòng chảo, câu nghe nhiều nhất là: đạp đi, đừng dừng.</p>',
      '<p>Ở 75 km/giờ, góc ngả cần thiết là hơn 60 độ, vượt xa mặt dốc. Phần chênh do lốp chịu. Cơ thể bị ép xuống yên nặng gấp hơn hai lần, rồi nhẹ đi ở đoạn thẳng, rồi lại nặng. Mỗi vòng hai lần như thế.</p>'
    ] },
    rut: { title: 'Nước rút tay đôi: ai dẫn thì thiệt', t: [
      '<p>Hai người, ba vòng, thắng hai lần là qua. Người đi sau <b>núp gió</b> rồi vượt.' + C('nup', 'Bị bám') + ' Nên lúc đầu chẳng ai chịu dẫn.' + C('dungyen', 'Đứng yên') + '</p>',
      '<p>Vậy sao vẫn có người đi sớm mà thắng? Vì họ chọn lúc đối thủ không nhìn.' + C('lao', 'Lao khi đối thủ lơ là') + ' Mở được mười mét trong hai giây đầu thì người sau hết chỗ núp gió.</p>',
      '<p>Vòng loại là <b>200 mét tính giờ</b>, lấy đà từ trên cao. Kỷ lục thế giới nam là 8,857 giây của Matthew Richardson, tháng 8/2025, ở sân Konya nằm trên cao nguyên: trung bình hơn 81 km/giờ bằng sức hai chân.</p>'
    ] },
    dongdoi: { title: 'Các nội dung còn lại', t: [
      '<ul><li><b>Đuổi đồng đội</b>: 4 người, 4 km.' + C('dongdoi', 'Xem') + '</li><li><b>Nước rút đồng đội</b>: 3 người, 3 vòng, mỗi vòng bớt một.</li><li><b>Keirin</b>: xe máy dẫn 3 vòng, rồi 3 vòng tự do.' + C('tokyo', 'Xem') + '</li></ul>',
      '<ul><li><b>Madison</b>: hai người thay nhau, nắm tay <b>quăng</b> đồng đội vào cuộc đua. Nam 50 km, nữ 30 km.</li><li><b>Omnium</b>: bốn cuộc đua trong một ngày, cộng điểm. Trong đó có <b>loại dần</b>: cứ hai vòng người cuối bị mời ra.</li></ul>',
      '<p>Ở đuổi đồng đội, đồng hồ dừng khi người <b>thứ ba</b> về đích, nên đội được phép “đốt” một người giữa chừng. Đội Đan Mạch đi 4 km trong 3 phút 39,977 giây hồi tháng 2/2026. Bốn người giữ khoảng cách vài gang tay ở 65 km/giờ, trên xe không phanh.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nước rút: nhìn <b>cái đầu</b> người đi trước. Lúc người đó thôi ngoái lại là lúc người sau tấn công.' + C('lao', 'Xem') + '</p><p>Đuổi đồng đội: nhìn đồng hồ từng nửa vòng.</p>',
      '<p>Keirin: để ý ai đứng ngay sau xe máy và ai đứng thứ hai. Người thứ hai quyết định số phận người thứ nhất. Ở Tokyo, người thứ hai ngoái nhìn đúng lúc không nên.</p>',
      '<p>Madison trông như hỗn loạn. Mẹo: chỉ người ở <b>dưới thấp</b> đang đua, người đi trên cao đang nghỉ. Cứ mười vòng có một lần nước rút ăn điểm 5 – 3 – 2 – 1, lần cuối nhân đôi. Hơn cả đoàn trọn một vòng thì được cộng 20 điểm.</p>'
    ] },
    batdau: { title: 'Muốn thử thì sao', t: [
      '<p>Việt Nam <b>chưa có</b> sân lòng chảo trong nhà đạt chuẩn quốc tế để người mới vào thử. Dự án ở khu đô thị thể thao phía nam Hà Nội có một sân 4.000 – 5.000 chỗ. Gần nhất hiện nay là các sân ở Malaysia và Thái Lan.</p>',
      '<p>Trong lúc chờ, tập cái dùng được cho cả hai: <b>chân quay đều và nhanh</b>. Xe thường, số nhẹ, 5 lần × 1 phút ở 100 vòng/phút, mông không nảy trên yên. Rồi tập đi thật chậm theo đường thẳng ở bãi trống.</p>',
      '<p>Nếu có dịp vào sân thật: đi một vòng ở dải phẳng màu xanh dưới cùng, tăng tốc lên vạch đen, rồi mới lên vạch đỏ, vạch xanh. Luôn nhìn ra sau vai trước khi đổi làn. Và không bao giờ ngừng đạp, vì xe líp cố định sẽ hất chân bạn lên. Đừng đi xe không phanh ngoài đường phố.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Velodrome</b>: sân lòng chảo.</li><li><b>Track stand</b>: đứng yên.' + C('dungyen', 'Xem') + '</li><li><b>Fixed gear</b>: líp cố định.</li><li><b>Derny</b>: xe máy dẫn tốc.</li></ul>',
      '<ul><li><b>Keirin</b>.' + C('tokyo', 'Xem') + '</li><li><b>Pursuit</b>: đuổi.' + C('dongdoi', 'Xem') + '</li><li><b>Repechage</b>: vòng vớt cho người thua.</li><li><b>Flying 200</b>: 200 mét lấy đà.</li></ul>',
      '<ul><li><b>Côte d’azur</b>: dải phẳng màu xanh dưới cùng.</li><li><b>Handsling</b>: quăng tay trong madison.</li><li><b>Scratch, tempo, elimination, points</b>: bốn phần của omnium.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Hai vận động viên Olympic đứng yên trên xe đạp. Khán giả nín thở. Tôi thì chưa hiểu.', order: ['rut', 'duong', 'doc', 'dongdoi', 'xem', 'batdau', 'thuatngu'],
      notes: { rut: 'Coi như trò ai nói trước là thua.', xem: 'Tối đua lòng chảo có rất nhiều cuộc ngắn. Nhỡ một cuộc cũng không sao, năm phút sau có cuộc khác.' } },
    { id: 'nguoi-choi-bai', name: 'Người chơi cờ', icon: '♞', intro: 'Nước đi hay nhất là chờ. Tôi thích môn này từ câu đó.', order: ['rut', 'xem', 'dongdoi', 'duong', 'doc', 'batdau', 'thuatngu'],
      notes: { rut: 'Trong cờ gọi là thế khó đi: ai phải đi trước thì hỏng thế.', dongdoi: 'Đốt một người để ba người về nhanh hơn. Thí quân có tính toán.' } },
    { id: 'phi-cong', name: 'Phi công', icon: '✈️', intro: 'Góc nghiêng, lực ép, tốc độ rơi. Đồng nghiệp của tôi đi xe đạp à?', order: ['doc', 'duong', 'rut', 'dongdoi', 'xem', 'batdau', 'thuatngu'],
      notes: { doc: 'Lượn vòng nghiêng 60 độ là 2 lần trọng lực. Máy bay hay xe đạp cũng cùng một công thức.', duong: 'Đổi độ cao lấy tốc độ. Bài học đầu tiên của mọi phi công.' } },
    { id: 'tho-moc', name: 'Thợ mộc', icon: '🪵', intro: 'Người ta bảo mặt sân toàn bằng gỗ, cong hai chiều, chạy bao nhiêu năm không vênh. Cho tôi xem.', order: ['duong', 'doc', 'batdau', 'rut', 'dongdoi', 'xem', 'thuatngu'],
      notes: { duong: 'Hàng chục cây số nan gỗ hẹp đóng chạy theo chiều xe. Một cái dằm ở đây là chuyện lớn.', doc: 'Từ phẳng lên 42 độ rồi về phẳng, không một chỗ gãy. Đó mới là tay nghề.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con gái tôi đạp rất nhanh. Tôi hỏi xe có phanh không. Huấn luyện viên bảo không.', order: ['batdau', 'doc', 'duong', 'rut', 'dongdoi', 'xem', 'thuatngu'],
      notes: { batdau: 'Trên sân, không ai có phanh nên không ai phanh gấp trước mặt con. Nghe ngược đời mà có lý.', doc: 'Con hỏi sao đi chậm lại ngã. Tôi cho cháu bấm nút 30 km/giờ.' } }
  ],
  close: { title: 'Lời kết: trở lại khoảng hở', verb: 'xem', t: [
    '<p>Xem lại, và lần này nhìn chấm đỏ. Nửa giây nhìn lại phía sau, rồi cả cuộc đua ở phía trước.' + C('tokyo', '▸ 3 vòng cuối') + '</p>',
    '<p>Kenny bảo anh không có gì để mất. Mấy ngày trước đó anh thi nước rút cá nhân không thành công. Người đang được kỳ vọng hẳn đã ngồi yên chờ vòng cuối.' + C('lao', '▸ Lao đúng lúc') + '</p>',
    '<p>Azizulhasni Awang của Malaysia về nhì, gọi nước đi ấy là đáng sợ, và là một nước đi hay. Giữa anh và người thứ ba chỉ có một phần trăm giây. Còn Kenny ở phía trước, một mình, trên chiếc xe không phanh, đợi cho hết cái nửa tiếng dài nhất đời mình.' + C('tokyo', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, tốc độ nào làm người đua vuông góc với mặt gỗ?</p>',
    '<p>Ở bãi trống, đội mũ, đạp xe thật chậm theo một đường thẳng 10 mét. Ai lâu hơn mà không chống chân thì thắng. Bạn vừa đua nước rút, phần đầu.</p>',
    '<p>Xem một trận nước rút, tắt tiếng. Bấm tay đúng lúc bạn nghĩ có người sẽ tấn công. Lệch bao nhiêu giây?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Xe líp cố định không phanh chỉ dành cho sân, <b>không đi ngoài đường</b>.</li><li>Trong sân: giữ hướng thẳng, nhìn sau vai rồi mới đổi làn, không dừng trên dốc.</li><li>Ngã trên gỗ dễ bị dằm và bỏng da: rửa sạch, lấy hết dằm, xem lại mũi tiêm uốn ván.</li><li>Va đầu: thay mũ, nghỉ tập, theo dõi trong 24 – 48 giờ.</li></ul>',
  next: [
    ['Xe đạp đường trường', 'Cũng chuyện trốn gió, kéo dài năm tiếng.'],
    ['BMX', 'Bánh nhỏ, tám người, một con dốc xuất phát.'],
    ['Trượt băng tốc độ', 'Cùng đường đua hình bầu dục, cùng cái lưng cúi thấp.']
  ]
};
window.GUIDE.deep = {
  doc: [
    ['Cơ chế: tính góc nghiêng', '<div class="calc">tan(góc) = v² ÷ (r × g), r ≈ 23 m<br>30 km/giờ: 69 ÷ 226 → 17°<br>50 km/giờ: 193 ÷ 226 → 41°<br>75 km/giờ: 434 ÷ 226 → 63°</div><p>Sức nặng cảm nhận = 1 ÷ cos(góc). Ở 63° là 2,2 lần. Bán kính lấy theo khúc cua của đường 250 m, từng sân khác nhau chút ít.</p>']
  ],
  rut: [
    ['Số liệu: 200 mét lấy đà', '<table class="mini"><tr><th></th><th>Giây</th><th>km/giờ</th></tr><tr><td>Richardson (nam), 8/2025</td><td>8,857</td><td>81,3</td></tr><tr><td>Finucane (nữ), 2/2026</td><td>9,759</td><td>73,8</td></tr></table><p>Cả hai ở Konya, Thổ Nhĩ Kỳ, sân nằm trên cao nên không khí loãng hơn. Tính ở sân gần mực nước biển, kỷ lục nam là 9,088 giây của Harrie Lavreysen ở Paris 2024.</p>'],
    ['Tranh luận: sân trên cao có công bằng?', '<p class="debate"><b>Phía thấy ổn:</b> ai cũng có thể tới đó thử, và luật không cấm. <b>Phía chưa phục:</b> không khí loãng giúp nhanh hơn mà không khỏe hơn, nên kỷ lục đang đo cả tấm vé máy bay. Người ta thường ghi thêm một bảng riêng cho sân gần mực nước biển.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Hà Lan, Anh, Đan Mạch, Đức, Úc, New Zealand</b>. Châu Á có <b>Nhật Bản</b> (keirin là môn nhà nghề ở đó từ năm 1948), Trung Quốc, Malaysia.</p><p><b>Việt Nam</b> mạnh ở đường trường, còn lòng chảo thì thiếu sân tập đã nhiều năm.</p>',
    '<p>Người hâm mộ Đông Nam Á có <b>Azizulhasni Awang</b>, người Malaysia cao 1,68 mét, đã giành cả bạc và đồng Olympic ở keirin. Sân Nilai gần Kuala Lumpur tổ chức một chặng cúp thế giới năm 2026.</p>',
    '<p>Giải vô địch thế giới 2026 ở Thượng Hải. Năm 2027 giải nhập vào đại hội xe đạp chung ở Pháp, đua trên sân của Olympic Paris.</p>'
  ],
  events: [
    ['Cúp thế giới (Track World Cup)', '2–4/4, 23–25/4 và 30/4–2/5/2027', 'Milton (Canada), Hồng Kông, Trung Quốc', 'kênh YouTube của UCI'],
    ['Vô địch thế giới', '26–30/8/2027', 'Saint-Quentin-en-Yvelines, gần Paris', 'kênh YouTube của UCI, đài có bản quyền'],
    ['Olympic Los Angeles', '25–30/7/2028 (dự kiến)', 'Carson', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
