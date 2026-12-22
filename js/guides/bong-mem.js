/* Nội dung bài "Bóng mềm cho người mới: quả bóng bật khỏi cổ tay" – khung ở js/guide.js, minh họa ở stage-bong-mem.js
   Viết 22/12/2026. Trận chung kết theo AP, 27/7/2021. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-mem-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai người bị loại trong một nhịp', t: [
    '<p>Yokohama, 27/7/2021, chung kết bóng mềm Olympic. Khán đài trống vì dịch. Nhật dẫn Mỹ 2-0, còn hai lượt nữa.</p>',
    '<p>Mỹ có người ở gôn một. Amanda Chidester quất một cú căng như dây đàn về phía gôn ba. Bóng <b>dội vào cổ tay</b> Yu Yamamoto, văng đi chỗ khác.' + C('tokyo', 'Xem pha ấy') + '</p>',
    '<p>Đáng lẽ đó là một cú đánh ăn điểm. Nhưng Mana Atsumi đứng cạnh với tay chụp được <b>trước khi bóng chạm đất</b>, rồi ném luôn về gôn hai. Hai người Mỹ bị loại. Cat Osterman, người ném của Mỹ, nói sau trận: "Như bị đấm vào bụng." Bài này kể về một môn mà mọi thứ xảy ra gần hơn bạn tưởng.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: vòng tay cối xay gió', t: [
    '<p>Người ném đứng yên. Rồi cánh tay quay trọn một vòng, thả bóng ở ngang hông.' + C('vut', 'Xem') + '</p>',
    '<p>Từ khán đài, cái vòng ấy trông mềm như múa. Từ chỗ người cầm gậy, nó là một cú roi. Bóng rời tay <b>từ dưới thấp</b>, bay lên, và mắt người ta vốn quen với những thứ rơi xuống.</p>',
    '<p>Cái đẹp nhất là <b>sự giống nhau</b>. Ba kiểu bóng khác hẳn, nhưng vòng tay phải y như một. Người ném giỏi giấu ý mình tới tận đầu ngón tay. Người đánh giỏi đọc được nó từ cái cách bóng xoay, trong khoảng thời gian bằng một cái chớp mắt.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Một bên ném và giữ sân, một bên đánh rồi chạy qua <b>bốn gôn</b>. Về lại gôn nhà là một điểm.</p>',
      '<ul><li><b>Ba người bị loại</b> thì đổi bên. Mỗi trận bảy lượt.</li><li>Ba lần đánh trượt là bị loại. Bốn quả ném lệch thì được đi bộ lên gôn một.</li><li>Bóng bị bắt trên không: người đánh bị loại.</li></ul>',
      '<p>Điều khó thấy nhất: khi bóng bị bắt trên không, người đang chạy phải <b>quay về gôn cũ</b> chạm lại trước khi đi tiếp. Chính vì thế mà cú chụp của Atsumi loại được hai người: người chạy của Mỹ đã rời gôn quá xa.' + C('tokyo', 'Xem lại') + '</p>'
    ] },
    khac: { title: 'Khác bóng chày chỗ nào', t: [
      '<p>Quả bóng to hơn, và <b>không hề mềm</b>.' + C('mem', 'Bóng mềm') + C('bchay', 'Bóng chày') + '</p>',
      '<p>Chỗ ném cách gậy 13,11 mét, so với 18,44 mét. Các gôn cách nhau 18,29 mét, so với 27,43 mét. Ném từ dưới lên thay vì qua vai. Bảy lượt thay vì chín.</p>',
      '<p>Sân nhỏ lại thì mọi quyết định đều gấp. Người giữ gôn ba của bóng mềm đứng gần gậy tới mức có khi <b>không kịp giơ găng</b>, và bóng đập vào người. Pha ở Yokohama bắt đầu đúng từ đó.</p>'
    ] },
    nem: { title: 'Ba quả bóng, một vòng tay', t: [
      '<p>Vút lên, chúi xuống, và chậm.' + C('vut', 'Vút') + C('chui', 'Chúi') + C('cham', 'Chậm') + '</p>',
      '<p>Quả vút xoáy ngược nên <b>rơi ít hơn</b> mắt chờ đợi. Nói cho đúng thì nó không bay lên, nhưng người đánh thề là có. Quả chúi thì ngược lại, cắm xuống ngay trước gậy.</p>',
      '<p>Quả chậm là quả độc nhất, vì nó đánh vào cái đầu. Người đánh đã lỡ vung theo nhịp nhanh, bóng thì còn đang ở giữa đường. Người ném giỏi dùng nó <b>rất ít</b>, để lúc nào đối phương cũng phải sợ.</p>'
    ] },
    danh: { title: 'Đoán hay chờ', t: [
      '<p>Thử đứng ở chỗ người cầm gậy: đoán nhanh, đoán chậm.' + C('dnhanh', 'Đoán nhanh') + C('dcham', 'Đoán chậm') + '</p>',
      '<p>Đợi thấy rõ rồi mới vung thì đã muộn. Nên phần lớn người đánh <b>chọn trước</b> một kiểu bóng và một chỗ, rồi bỏ qua những quả khác.</p>',
      '<p>Vì vậy bộ môn này là cuộc nói chuyện giữa người ném và người đánh, kéo dài qua nhiều lần gặp trong một trận. Lần đầu bị lừa bằng quả chậm. Lần sau đứng chờ nó. Lần sau nữa thì nó không tới.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>gậy vung sớm hay muộn</b>, đừng nhìn quả bóng.' + C('cham', 'Vung sớm') + '</p>',
      '<p>Nhìn người ở gôn một trước mỗi quả ném: họ rời gôn xa bao nhiêu. Nhìn người giữ gôn ba: họ đứng tiến lên hay lùi lại. Tiến lên là họ đang chờ một cú chạm nhẹ.</p>',
      '<p>Khi huấn luyện viên đổi người ném, hãy để ý kiểu bóng. Ở chung kết Tokyo, Nhật thay Yukiko Ueno 39 tuổi bằng Miu Goto 20 tuổi, rồi đưa Ueno <b>trở lại</b> cho lượt cuối. Bóng mềm cho phép người chính vào lại một lần. Bóng chày thì không.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Hai người, một quả bóng tập <b>loại mềm thật</b>, hai cái găng. Ném qua lại cách nhau bảy, tám mét.</p>',
      '<p>Tập ném từ dưới lên: đứng nghiêng người, tay thả lỏng, đung đưa như quả lắc, bước một bước rồi thả bóng ở ngang hông. Chưa cần quay cả vòng.</p>',
      '<p>Bản dễ nhất là <b>slow pitch</b>: bóng ném cầu vồng, chậm, ai cũng đánh trúng, nam nữ chơi chung. Ở Việt Nam, liên đoàn bóng chày và bóng mềm lập năm 2020; hỏi các câu lạc bộ bóng chày ở Hà Nội, TP.HCM, Đà Nẵng là con đường ngắn nhất.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Pitcher</b>: người ném.</li><li><b>Strike</b>: quả hợp lệ hoặc đánh trượt.</li><li><b>Out</b>: bị loại.</li><li><b>Home run</b>: đánh bóng bay ra ngoài sân.</li></ul>',
      '<ul><li><b>Rise ball</b>: quả vút lên.' + C('vut', 'Xem') + '</li><li><b>Drop ball</b>: quả chúi.' + C('chui', 'Xem') + '</li><li><b>Change-up</b>: quả chậm.</li><li><b>Bunt</b>: chìa gậy chạm nhẹ.</li></ul>',
      '<ul><li><b>Double play</b>: loại hai người trong một pha.</li><li><b>5-6-4</b>: cách ghi pha bóng theo số vị trí. 5 là gôn ba, 6 là người giữa gôn hai và ba, 4 là gôn hai.</li><li><b>Mercy rule</b>: dẫn quá xa thì dừng trận sớm.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'ba-noi-tro', name: 'Người hay bắt đồ rơi', icon: '🫙', intro: 'Tôi từng chụp được cái cốc văng khỏi tay con. Không hiểu bằng cách nào.', order: ['danh', 'xem', 'luat', 'nem', 'khac', 'batdau', 'thuatngu'],
      notes: { danh: 'Nghĩ thì không kịp. Tay phải biết trước đầu.', xem: 'Chị Atsumi đứng gần đó, và đang sẵn sàng. Tôi thấy chỉ có thế thôi.' } },
    { id: 'co-giao', name: 'Cô giáo thể dục', icon: '🏫', intro: 'Tôi cần một môn mà cả lớp cùng chơi được, kể cả em chạy chậm.', order: ['batdau', 'luat', 'khac', 'nem', 'danh', 'xem', 'thuatngu'],
      notes: { batdau: 'Ném cầu vồng, bóng mềm thật. Em nào cũng đánh trúng, thế là em nào cũng muốn chạy.', luat: 'Dạy ba điều trước: đánh, chạy, về nhà. Phần quay lại gôn để buổi sau.' } },
    { id: 'choi-bai', name: 'Dân chơi bài', icon: '🃏', intro: 'Tôi nhìn mặt người ta để đoán bài. Ở đây chỉ được nhìn tay.', order: ['nem', 'danh', 'xem', 'luat', 'khac', 'batdau', 'thuatngu'],
      notes: { nem: 'Quả chậm là lá bài không nên khoe. Dùng một lần, dọa cả trận.', danh: 'Chọn trước rồi mà đổi ý giữa chừng là hỏng cả hai.' } },
    { id: 'gan-40', name: 'Người sắp bốn mươi', icon: '🎂', intro: 'Ueno 39 tuổi, vẫn đứng ở giữa sân. Tôi đọc tới đó thì ngồi thẳng lên.', order: ['xem', 'nem', 'khac', 'danh', 'luat', 'batdau', 'thuatngu'],
      notes: { xem: 'Ra nghỉ một lúc rồi được gọi vào lại. Tôi cũng muốn có cái luật ấy ở chỗ làm.', nem: 'Tay không còn nhanh nhất thì đầu phải biết nhiều kiểu hơn.' } },
    { id: 'dan-bong-chay', name: 'Fan bóng chày', icon: '⚾', intro: 'Tôi vẫn coi đây là bản nhẹ. Rồi tôi đứng thử vào chỗ cầm gậy.', order: ['khac', 'nem', 'danh', 'luat', 'xem', 'batdau', 'thuatngu'],
      notes: { khac: 'Tính ra giây thì y như bóng chày đỉnh cao. Tôi xin rút lại chữ "nhẹ".', nem: 'Bóng chày không có quả nào đi từ hông lên. Mắt tôi chịu.' } }
  ],
  close: { title: 'Lời kết: trở lại cái cổ tay', verb: 'xem', t: [
    '<p>Xem lại pha ấy lần cuối, và để ý người số 5.' + C('tokyo', '▸ 5 – 6 – 4') + '</p>',
    '<p>Yamamoto <b>không bắt được bóng</b>. Nếu ghi vào sổ thì đó là một lần hụt. Nhưng chị đứng đúng chỗ, và cổ tay chị đổi hướng quả bóng vừa đủ để người bên cạnh với tới.</p>',
    '<p>Môn này từng biến mất khỏi Olympic sau năm 2008. Ueno ném trận thắng hôm ấy khi mới 26 tuổi, rồi đợi mười ba năm. Có những việc ta làm không trọn, nhưng <b>làm cho người kế bên kịp tới</b>. Cổ tay đau của người này là tấm vàng của cả đội.' + C('mem', '▸ Quả bóng không mềm') + '</p>'
  ], challenge: [
    '<p>Chọn đoán nhanh, rồi cho ném quả chậm. Đếm xem gậy tới trước bóng bao nhiêu.</p>',
    '<p>Hai người đứng cách nhau tám mét, ném từ dưới lên hai mươi quả bằng bóng mềm loại tập. Bao nhiêu quả bay ngang ngực bạn mình?</p>',
    '<p>Xem một lượt bóng mềm bất kỳ. Trước mỗi quả ném, đoán to lên: nhanh hay chậm. Đúng được bao nhiêu trong mười?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bóng thi đấu <b>cứng và nặng</b>. Người mới dùng bóng tập loại mềm.</li><li>Người đánh và người chạy phải đội mũ bảo hộ. Người bắt bóng sau gậy mặc đủ giáp và mặt nạ.</li><li>Trước khi vung gậy, nhìn quanh. Không ai được đứng trong tầm gậy.</li><li>Bị bóng đập vào đầu hay ngực mà choáng, khó thở: nghỉ ngay, đi khám. Bất tỉnh thì gọi 115.</li><li>Người ném cũng cần ngày nghỉ. Đau vai, đau khuỷu kéo dài thì dừng ném.</li></ul>',
  next: [
    ['Bóng chày', 'Người anh em sân lớn, ném qua vai.'],
    ['Cricket', 'Cũng gậy và bóng, nhưng bóng nảy đất trước.'],
    ['Bóng ném', 'Ném nhanh trong nhà, không có gậy.']
  ]
};
window.GUIDE.deep = {
  danh: [
    ['Tính thử: gần hơn thì nhanh bằng bao nhiêu?', '<div class="calc">Bóng mềm: buông bóng cách gậy 11,3 m, tốc độ 113 km/giờ = 31,3 m/giây<br>11,3 ÷ 31,3 ≈ 0,36 giây<br>Bóng chày: buông bóng cách gậy chừng 16,6 m, tốc độ 161 km/giờ = 44,7 m/giây<br>16,6 ÷ 44,7 ≈ 0,37 giây</div><p>Hai con số gần như bằng nhau. Phép tính bỏ qua việc bóng chậm dần vì gió, nên ngoài đời dài hơn một chút.</p>']
  ],
  khac: [
    ['Số liệu: đặt hai môn cạnh nhau', '<table class="mini"><tr><th></th><th>Bóng mềm</th><th>Bóng chày</th></tr><tr><td>Chu vi bóng</td><td>30,2 – 30,8 cm</td><td>22,9 – 23,5 cm</td></tr><tr><td>Nặng</td><td>177 – 198 g</td><td>142 – 149 g</td></tr><tr><td>Chỗ ném</td><td>13,11 m</td><td>18,44 m</td></tr><tr><td>Gôn cách gôn</td><td>18,29 m</td><td>27,43 m</td></tr><tr><td>Số lượt</td><td>7</td><td>9</td></tr></table>']
  ],
  xem: [
    ['Tranh luận: Olympic cho nữ chơi bóng mềm, nam chơi bóng chày, có công bằng không?', '<p class="debate"><b>Không:</b> phụ nữ cũng chơi bóng chày, đàn ông cũng chơi bóng mềm. Chia thế là bảo mỗi bên chỉ được một nửa. <b>Có lý:</b> bóng mềm nữ là một môn riêng, có giải mạnh, có ngôi sao riêng, chứ không phải bản thu nhỏ. Bỏ nó đi thì phụ nữ mất chỗ đứng, chưa chắc được chỗ mới.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Mỹ, Nhật, Canada, Úc, Đài Loan, Mexico</b> và nhiều nước Mỹ Latinh. Ở Mỹ, bóng mềm nữ đại học là một ngày hội lớn mỗi đầu hè.</p>',
    '<p>Olympic: có từ 1996 tới 2008, vắng hai kỳ, trở lại ở Tokyo, vắng Paris, rồi có lại ở Los Angeles 2028. Riêng bóng mềm sẽ đấu ở <b>Oklahoma City</b>, cách Los Angeles hơn hai nghìn cây số, vì ở đó có sân bóng mềm lớn sẵn.</p>',
    '<p>Ở Việt Nam, Liên đoàn Bóng chày và Bóng mềm lập cuối năm 2020. Tới nay phần lớn giải trong nước là bóng chày; bóng mềm còn rất ít người chơi.</p>'
  ],
  events: [
    ['Cúp thế giới nữ, vòng chung kết', '5–11/4/2027', 'Redcliffe, gần Brisbane, Úc', 'tám đội; suất đầu tiên đi Olympic'],
    ['Women\'s College World Series', 'khoảng cuối tháng 5, đầu tháng 6 hằng năm', 'Oklahoma City, Mỹ', 'giải đại học Mỹ, xem lại trên mạng'],
    ['Olympic 2028', '23–29/7/2028', 'Oklahoma City, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
