/* Nội dung bài "Trượt băng cự ly ngắn cho người mới: người còn đứng" – khung ở js/guide.js, minh họa ở stage-truot-bang-cu-ly-ngan.js
   Viết 22/12/2026. Luật theo ISU, thể thức theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-bang-cu-ly-ngan-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người cuối cùng còn đứng', t: [
    '<p>Salt Lake City, tháng 2/2002, chung kết 1000 mét nam. Năm người vào khúc cua cuối. Bốn người phía trước dính vào nhau. Steven Bradbury, người Úc, trượt một mình phía sau, cách chừng mười lăm mét.' + C('utah', 'Xem vòng rưỡi cuối') + '</p>',
    '<p>Li chạm Ohno. Ohno kéo theo Ahn và Turcotte. Cả bốn trượt vào thành sân. Bradbury đi ngang qua họ, giơ tay lên, mặt ngơ ngác. Đó là tấm vàng Olympic mùa đông <b>đầu tiên</b> của nước Úc.' + C('utah', 'Xem lại') + '</p>',
    '<p>Người ta gọi là ăn may. Anh thì nói: tôi không phải người nhanh nhất, nhưng đó là <b>chiến thuật</b> của tôi. Phải đua nhiều cuộc liền, anh lại già nhất, và biết rằng chen lên thì chỉ tăng khả năng bị kéo ngã theo. Trong môn này, chọn chỗ đứng cũng là một kỹ năng.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: nằm ra mà đi', t: [
    '<p>Ở khúc cua, họ nghiêng tới mức ngón tay trái <b>quét trên băng</b>. Người như sắp nằm xuống, mà lại đang tăng tốc.' + C('k45', 'Xem góc nghiêng') + '</p>',
    '<p>Rồi năm người cùng nghiêng một lúc, sát nhau như một đàn cá. Một khe hở mở ra trong nửa giây. Có người chui qua. Khe đóng lại.' + C('trong', 'Lọt khe') + '</p>',
    '<p>Mười giây trước khi về đích, thứ tự có thể đổi ba lần. Không môn trượt nào khác cho bạn cảm giác ấy: người dẫn đầu là người <b>đáng lo nhất</b>, vì mọi người khác đều nhìn thấy lưng họ.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật chơi trong một phút', t: [
      '<ul><li>Đường <b>111,12 mét</b>, vẽ trên sân khúc côn cầu.</li><li>Bốn tới bảy người cùng xuất phát, <b>không chia làn</b>.</li><li>Về trước là thắng. Giờ giấc không quan trọng.</li></ul>',
      '<p>Đấu loại: thường hai người đầu mỗi lượt đi tiếp, qua tứ kết, bán kết, tới chung kết A và B.</p><p>Cự ly: 500 mét (4 vòng rưỡi), 1000 mét (9 vòng), 1500 mét (13 vòng rưỡi), tiếp sức.</p>',
      '<p>Vì chỉ cần vào tốp hai nên nửa đầu cuộc 1500 mét có khi chậm như đi dạo: ai cũng muốn núp gió, chẳng ai muốn dẫn. Còn 500 mét thì khác hẳn. Xandra Velzeboer lập kỷ lục thế giới 41,399 giây ở bán kết Milano, trung bình hơn 43 km/giờ kể cả lúc xuất phát.</p>'
    ] },
    cua: { title: 'Khúc cua: vì sao phải nghiêng', t: [
      '<p>Cua rất gắt, bán kính chừng 8 mét. Muốn không văng ra thì phải ngả vào trong.' + C('k20', '20 km/giờ') + C('k45', '45 km/giờ') + '</p>',
      '<p>Càng nhanh càng ngả.' + C('k35', '35 km/giờ') + ' Ở 45 km/giờ, chân chịu sức nặng gấp hơn <b>hai lần</b> cơ thể, hai lần mỗi vòng.</p><p>Bảy cục mốc đen đánh dấu mỗi đầu sân. Trượt vào phía trong mốc là phạm luật.</p>',
      '<p>Lưỡi giày gắn <b>lệch sang trái</b> và hơi cong theo chiều cua, để khi ngả sâu thì cạnh giày không chạm băng. Đôi giày này gần như chỉ biết rẽ trái. Đầu ngón găng tay trái có miếng nhựa cứng cho trơn.</p>'
    ] },
    vuot: { title: 'Vượt: trong hay ngoài', t: [
      '<p><b>Vượt ngoài</b>: đường dài hơn, tốn sức, ít va chạm.' + C('ngoai', 'Xem') + ' <b>Vượt trong</b>: đường ngắn, phải có khe.' + C('trong', 'Xem') + '</p>',
      '<p>Nguyên tắc: người <b>đi trước</b> có quyền giữ đường của mình. Người vượt mà gây va chạm thì người vượt có lỗi. Đổi lại, người đi trước không được bẻ hướng để chặn.</p>',
      '<p>Chỗ vượt hay nhất là lúc ra khỏi cua. Người dẫn vào cua quá nhanh sẽ văng rộng, để hở cục mốc cuối. Vì thế người phía sau hay <b>chậm lại một chút trước cua</b>, đi vòng rộng, rồi cắt vào sớm.</p>'
    ] },
    phat: { title: 'Bị loại, được vớt, thẻ vàng', t: [
      '<p>Cản, đẩy, đổi hướng gây ngã: <b>bị loại</b> khỏi cuộc đua đó. Người bị hại có thể được trọng tài cho đi tiếp.</p>',
      '<p>Trọng tài xem lại video sau mỗi cuộc. Vì thế người về đích thường không dám ăn mừng ngay.</p><p>Lỗi nguy hiểm thì nhận <b>thẻ vàng</b>, mất luôn thứ hạng cả nội dung. Hai thẻ vàng thành đỏ.</p>',
      '<p>Năm 2002, Li bị loại sau cú ngã. Trọng tài hội ý khá lâu rồi quyết định <b>không đua lại</b>. Nếu quyết khác đi, sẽ không ai biết tới Bradbury. Trước đó, anh cũng vào được sâu nhờ người khác ngã hoặc bị loại.' + C('utah', 'Xem') + '</p>'
    ] },
    tiepsuc: { title: 'Tiếp sức: đẩy hông thay gậy', t: [
      '<p>Mỗi đội bốn người. Không có gậy: người đang đua <b>đẩy vào hông</b> người kế tiếp.' + C('tiep', 'Xem đẩy') + '</p>',
      '<p>Muốn đổi lúc nào cũng được, thường chừng một vòng rưỡi một lần. Riêng <b>hai vòng cuối</b> phải do một người đi hết.</p><p>Người sắp vào chạy vòng nhỏ bên trong để lấy đà. Cho nên trên sân lúc nào cũng có mười mấy người.</p>',
      '<p>Cú đẩy tốt chuyển gần hết tốc độ của người mệt sang người khỏe. Người nhận phải ngồi thấp, căng bụng, đừng nhìn lại. Ở Milano, Hà Lan giành vàng 5000 mét nam, Hàn Quốc giành vàng 3000 mét nữ. Tiếp sức hỗn hợp 2000 mét có thêm từ Bắc Kinh 2022.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<p>Đây là môn trượt tốc độ mà Việt Nam <b>tập được</b>: sân băng ở Hà Nội và TP.HCM đủ để vẽ đường đua nhỏ. Có câu lạc bộ, có giải trẻ quốc gia.</p>',
      '<p>Đồ bắt buộc khác hẳn trượt chơi: mũ cứng, găng chống cắt, bảo vệ cổ, ống đồng và gối. Lưỡi giày dài và rất sắc.</p><p>Bài đầu tiên: tư thế ngồi thấp, rồi bước chéo chân phải qua chân trái ở khúc cua.</p>',
      '<p>Trước khi lên giày chuyên dụng, hãy trượt được bằng giày thường: dừng gấp cả hai kiểu, bước chéo cả hai chiều. Trên cạn: nhảy ngang từng chân, và tập nghiêng người ở khúc cua với dây chun giữ ngang hông.' + C('k20', 'Tốc độ người mới') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Heat</b>: lượt đấu loại.</li><li><b>Final A, B</b>: chung kết và tranh hạng.</li><li><b>Block</b>: cục mốc đen.</li></ul>',
      '<ul><li><b>Crossover</b>: bước chéo ở cua.</li><li><b>Impeding</b>: cản trở.</li><li><b>Advance</b>: được vớt đi tiếp.</li><li><b>Relay exchange</b>: đẩy đổi người.' + C('tiep', 'Xem') + '</li></ul>',
      '<ul><li><b>Hawking</b>: đá lưỡi giày về phía trước để chạm vạch đích sớm vài xăng ti mét.</li><li><b>Doing a Bradbury</b>: tiếng lóng của người Úc, thắng khi không ai ngờ.' + C('utah', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Tôi chưa hiểu luật mà đã đứng bật dậy hai lần.', order: ['luat', 'vuot', 'phat', 'cua', 'tiepsuc', 'batdau', 'thuatngu'],
      notes: { luat: 'Đừng nhìn đồng hồ. Nhìn hai người đầu.', phat: 'Đợi trọng tài xem video rồi hãy ăn mừng. Vận động viên cũng thế.' } },
    { id: 'di-xe-may', name: 'Người đi xe máy', icon: '🛵', intro: 'Khe hẹp, ai cũng muốn chui, không ai nhường. Giờ tan tầm của tôi đấy.', order: ['vuot', 'phat', 'cua', 'luat', 'tiepsuc', 'batdau', 'thuatngu'],
      notes: { vuot: 'Ở đây chui sai thì bị loại. Ngoài đường thì còn tệ hơn. Đừng áp dụng.', cua: 'Nghiêng xe vào cua cũng vậy, chỉ là họ nghiêng bằng thân mình.' } },
    { id: 'choi-poker', name: 'Người chơi bài', icon: '🃏', intro: 'Bradbury bỏ bài ở đúng ván mọi người khác đặt hết tiền.', order: ['phat', 'luat', 'vuot', 'tiepsuc', 'cua', 'batdau', 'thuatngu'],
      notes: { phat: 'Anh ấy tính xác suất, chứ không ngồi cầu may. Bốn người mạnh, chen sát, ở cuộc quan trọng nhất đời họ.', luat: 'Vào tốp hai là đủ. Nên thắng vòng loại bằng sức ít nhất mới là khôn.' } },
    { id: 'ky-su', name: 'Kỹ sư cầu đường', icon: '📐', intro: 'Khúc cua bán kính 8 mét mà cho đi 45 cây số giờ. Tôi sẽ không ký bản vẽ này.', order: ['cua', 'vuot', 'luat', 'tiepsuc', 'phat', 'batdau', 'thuatngu'],
      notes: { cua: 'Đường không nghiêng thì người phải nghiêng. Lực ngang vẫn thế.', vuot: 'Đi rộng ra 2 mét là thêm 12,6 mét mỗi vòng. Hai số pi nhân hai.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con bảo muốn học môn có ngón tay chạm băng. Tôi hỏi lưỡi giày sắc cỡ nào.', order: ['batdau', 'phat', 'luat', 'cua', 'vuot', 'tiepsuc', 'thuatngu'],
      notes: { batdau: 'Hỏi câu lạc bộ về bảo vệ cổ và đệm quanh sân. Nghe câu trả lời rồi hẵng đóng tiền.', cua: 'Năm đầu con chỉ đi tốc độ nút đầu tiên. Tôi thở được.' } }
  ],
  close: { title: 'Lời kết: trở lại khúc cua cuối', verb: 'xem', t: [
    '<p>Xem lại, lần này nhìn chấm vàng suốt từ đầu. Nó không tăng tốc. Nó chỉ không ngã.' + C('utah', '▸ Salt Lake City 2002') + '</p>',
    '<p>Trước đó, năm 1994, lưỡi giày người khác cắt ngang đùi anh, mất chừng bốn lít máu, khâu 111 mũi. Năm 2000 anh gãy cổ trong buổi tập. Bác sĩ nói đừng trượt nữa.' + C('k45', '▸ Khúc cua') + '</p>',
    '<p>Thắng xong, anh không vung nắm đấm. Anh nghĩ: trời ơi, mình thắng rồi, hình như thế. Người ta nhớ mười mấy giây ấy và gọi là may. Nhưng muốn may ở khúc cua cuối của chung kết Olympic thì trước hết phải có mặt ở đó, trên đôi chân mình, sau từng ấy chuyện.' + C('utah', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, xem hai kiểu vượt. Nếu còn đúng nửa vòng, bạn chọn kiểu nào?</p>',
    '<p>Đứng cạnh tường, chống tay trái vào tường, ngả người 45 độ, chân thẳng. Giữ 20 giây. Bạn vừa thử một nửa khúc cua, đứng yên.</p>',
    '<p>Xem một cuộc 1500 mét. Trước khi còn ba vòng, đoán hai người sẽ vào tốp hai. Đúng mấy lần trên năm cuộc?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Lưỡi giày cự ly ngắn rất sắc: găng chống cắt, bảo vệ cổ, ống đồng là <b>bắt buộc</b>.</li><li>Vết cắt sâu, máu phun: ép mạnh, liên tục, gọi 115, đừng tháo giày người bị nạn nếu nghi gãy chân.</li><li>Ngã đập lưng, cổ vào thành sân mà đau cổ, tê tay chân: để nằm yên, chờ cấp cứu.</li><li>Sân công cộng: không tập vượt, không bám sát người khác.</li></ul>',
  next: [
    ['Trượt băng tốc độ', 'Mỗi người một làn, một cái đồng hồ.'],
    ['Đua mô tô', 'Cũng nghiêng để khỏi ngã, thêm 300 km/giờ.'],
    ['Khúc côn cầu trên băng', 'Cùng cái sân ấy, thêm gậy và một miếng cao su.']
  ]
};
window.GUIDE.deep = {
  cua: [
    ['Cơ chế: tính góc nghiêng', '<div class="calc">tan(góc) = v² ÷ (r × g), r = 8,5 m<br>20 km/giờ: 31 ÷ 83 → 20°<br>35 km/giờ: 95 ÷ 83 → 49°<br>45 km/giờ: 156 ÷ 83 → 62°</div><p>Sức nặng ở chân = 1 ÷ cos(góc). Ở 62° là 2,1 lần. Thật ra họ đi vòng rộng hơn đường mốc một chút, nên góc thật nhỏ hơn đôi chút.</p>']
  ],
  phat: [
    ['Số liệu: chung kết 2002', '<table class="mini"><tr><th></th><th>Giờ</th></tr><tr><td>Bradbury</td><td>1:29,109</td></tr><tr><td>Ohno</td><td>1:30,160</td></tr><tr><td>Turcotte</td><td>1:30,563</td></tr><tr><td>Ahn</td><td>1:32,519</td></tr></table><p>Ohno và Turcotte bò, lết, vươn lưỡi giày qua vạch. Giữa vàng và bạc là 1,051 giây.</p>'],
    ['Tranh luận: có xứng đáng không?', '<p class="debate"><b>Phía thấy không:</b> anh chậm nhất trong năm người, thắng vì người khác ngã. <b>Phía thấy có:</b> giữ mình không ngã là một phần của môn này, và anh đã tính trước điều đó cùng huấn luyện viên. Luật không hỏi ai nhanh nhất. Luật hỏi ai qua vạch trước.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Hàn Quốc, Hà Lan, Canada, Trung Quốc, Ý</b>. Đông Nam Á có <b>Thái Lan</b>, <b>Philippines</b>, <b>Indonesia</b>, Singapore.</p><p><b>Việt Nam</b> đã dự SEA Games và Đại hội mùa đông châu Á ở môn này.</p>',
    '<p>Tháng 2/2025, ở Cáp Nhĩ Tân, <b>Dương Trường Lập</b> là vận động viên duy nhất của Việt Nam tại Đại hội mùa đông châu Á, thi cả ba cự ly cá nhân.</p>',
    '<p>SEA Games 33, tháng 12/2025: Thái Lan giành phần lớn huy chương vàng. Việt Nam cử năm vận động viên, chưa có huy chương. Sân tập còn ít, nên mỗi buổi lên băng đều đáng giá.</p>'
  ],
  events: [
    ['Vô địch châu Âu', '15–17/1/2027', 'Dresden, Đức', 'kênh của ISU, tùy bản quyền từng nước'],
    ['Vô địch thế giới', '12–14/3/2027', 'Seoul, Hàn Quốc (sân Mokdong)', 'đài có bản quyền tại Việt Nam, kênh của ISU'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Lyon, Pháp (môn trên băng)', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
