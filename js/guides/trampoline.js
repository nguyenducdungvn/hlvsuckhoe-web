/* Nội dung bài "Trampoline cho người mới: mỗi giây trên không là một điểm" – khung ở js/guide.js, minh họa ở stage-trampoline.js
   Viết 22/12/2026. Kết quả theo Paris 2024. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'trampoline-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: còn thiếu một màu', t: [
    '<p>Paris, 2/8/2024. Bryony Page của nước Anh đứng trên tấm lưới, 33 tuổi. Ở nhà chị đã có một tấm <b>bạc</b> năm 2016 và một tấm <b>đồng</b> ở kỳ sau. Cổ chân đang đau. Hôm qua, lúc tập, chị vừa trẹo cổ.' + C('page', 'Xem bài thi') + '</p>',
    '<p>Bài thi có mười cú. Không có lượt thứ hai. Mười cú là khoảng hai mươi giây, và hầu hết hai mươi giây ấy chị <b>không chạm vào thứ gì</b>.' + C('h6', 'Lên cao 6 mét') + '</p>',
    '<p>56,480 điểm. Đủ bộ ba màu. Người thứ tư, đương kim vô địch, kém chưa tới một điểm. Bài này nói xem một điểm ấy nằm ở đâu: trong giây bay, trong tư thế, hay ở chỗ bàn chân chạm xuống.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chỗ cao nhất thì yên nhất', t: [
    '<p>Người ta tưởng trampoline là nhún. Thật ra nó là <b>bay</b>, có xen vài cái nhún rất ngắn.' + C('h8', 'Bay cao 8 mét') + '</p>',
    '<p>Trước bài thi, họ bật thẳng người vài cú, mỗi cú một cao, không lộn. Khán đài im dần theo. Rồi họ thu người lại, và mọi thứ bắt đầu.</p>',
    '<p>Nhìn những người giỏi nhất, bạn sẽ thấy một điều lạ: họ lộn <b>xong sớm</b>. Hai, ba vòng gói trong nửa đầu của cú bay, rồi duỗi thẳng người, và cứ thế rơi, thong thả như đang đứng đợi. Cái đẹp nằm ở khoảng thời gian thừa ấy.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p><b>Mười cú</b> liền nhau, mỗi cú một kiểu lộn. Không được nghỉ, không được nhún trung gian.</p>',
      '<p>Vòng loại 16 người, chung kết <b>8 người</b>, mỗi người một bài. Điểm vòng loại không mang theo.</p>',
      '<p>Chạm vào thứ gì khác ngoài mặt lưới, như đệm hay lò xo, là <b>bài dừng ở đó</b>, chỉ tính các cú đã làm. Vì vậy khi ai đó bắt đầu trôi ra mép, cả nhà thi đấu nín thở. Ở chung kết Paris, một người Trung Quốc ngã, và lần đầu từ năm 2000 bục trampoline không có ai của Trung Quốc.</p>'
    ] },
    diem: { title: 'Bốn loại điểm cộng lại', t: [
      '<ul><li><b>Giờ bay</b>: mỗi giây một điểm.' + C('h4', '4 mét') + C('h8', '8 mét') + '</li><li><b>Độ khó</b></li><li><b>Tư thế</b></li><li><b>Đúng chỗ</b>: càng gần giữa lưới càng tốt.' + C('giua', 'Gần tâm') + '</li></ul>',
      '<p>Tư thế: năm giám khảo, mỗi người trừ tối đa 0,5 cho một cú, bỏ điểm cao nhất và thấp nhất, cộng ba điểm còn lại, <b>tối đa 30</b>. Giờ bay và chỗ rơi do <b>máy</b> đo.</p>',
      '<p>Bốn thứ kéo nhau. Bay cao thì có giờ để lộn khó, mà lộn khó thì dễ lệch, lệch thì cú sau thấp đi. Mỗi người chọn một điểm cân bằng khác nhau. Có người thắng bằng độ khó, có người thắng bằng mười cú gần như giống hệt nhau.</p>'
    ] },
    bay: { title: 'Bay cao: đạp vào lưới lúc nào', t: [
      '<p>Lưới không tự đẩy bạn lên cao. Bạn phải <b>đứng cứng</b> đúng lúc nó bật lại.' + C('h6', 'Xem') + '</p>',
      '<p>Gối mềm thì lưới đẩy vào chỗ không, năng lượng mất hết. Vì vậy họ chạm lưới với người thẳng như cây cột, tay vung lên cùng nhịp lưới.</p>',
      '<p>Lên 4 mét thì có 1,81 giây, lên 8 mét có 2,55 giây. Gấp đôi độ cao, chỉ thêm bốn phần mười giờ bay. Nhưng thêm 0,74 giây là thêm cả một vòng lộn, nhân mười cú là hơn <b>bảy điểm</b>.</p>'
    ] },
    lech: { title: 'Ở yên một chỗ khi đang bay', t: [
      '<p>Mỗi lần rơi lệch một chút, cú sau lệch thêm.' + C('lech', 'Trôi dần') + C('giua', 'Giữ tâm') + '</p>',
      '<p>Trên lưới có kẻ ô. Rơi trong ô giữa: không bị trừ. Ra ô ngoài: trừ dần. Bốn góc là xấu nhất.</p>',
      '<p>Người lệch không sửa được trên không. Rời lưới rồi thì trọng tâm bay theo đường đã định, vung tay kiểu gì cũng vậy. Chỉ sửa được ở <b>lần chạm kế tiếp</b>, trong khoảng ba phần mười giây. Nên muốn cú này rơi đúng chỗ, phải lo từ cú trước.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>chân</b> lúc chạm lưới: có ở gần dấu cộng không. Nhìn <b>mũi chân</b> trên không: có duỗi và khép không.' + C('page', 'Nhìn thử') + '</p>',
      '<p>Đếm to từng cú tới mười. Hầu hết lỗi lớn rơi vào cú bảy, tám, chín, khi đã thấp đi mà bài vẫn khó.</p>',
      '<p>Nghe huấn luyện viên. Ở mỗi bên lưới có người đứng cầm sẵn tấm đệm, để đẩy vào nếu người trên kia rơi ra ngoài. Họ không nhìn vẻ đẹp. Họ nhìn đúng một thứ: người ấy sẽ <b>rơi xuống đâu</b>.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Học ở <b>câu lạc bộ có thầy</b>. Bài đầu tiên không phải nhún cao, mà là <b>dừng lại</b>: chạm lưới, gập gối, đứng im.</p>',
      '<p>Thứ tự: bật thẳng; bật ôm gối; bật dang chân; ngồi rồi đứng; nửa vòng xoay. Mọi thứ phải làm ở giữa lưới, mười cú liền, rồi mới tính tới lộn.</p>',
      '<p>Ở khu vui chơi trampoline: <b>mỗi ô một người</b>, không lộn, không vào ô có người lớn đang nhún. Khi hai người nhún lệch nhịp, tấm lưới có thể dồn sức của người nặng vào đúng lúc người nhẹ chạm xuống. Đứa bé luôn là bên chịu thiệt.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bed</b>: mặt lưới.</li><li><b>Tuck</b>: ôm gối. <b>Pike</b>: gập người, chân thẳng. <b>Straight</b>: thẳng người.</li></ul>',
      '<ul><li><b>Time of flight</b>: giờ bay.' + C('h6', 'Xem') + '</li><li><b>Horizontal displacement</b>: độ lệch ngang.' + C('lech', 'Xem') + '</li><li><b>Kick-out</b>: duỗi người ra sau khi lộn.</li></ul>',
      '<ul><li><b>Triff</b>: ba vòng lộn. <b>Miller</b>: hai vòng lộn kèm ba vòng xoắn.</li><li><b>Spotter</b>: người cầm đệm đứng canh.</li><li><b>Synchro</b>: hai người hai lưới, cùng nhịp (không có ở Olympic).</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-33', name: 'Người qua tuổi 30', icon: '🕯️', intro: 'Ba mươi ba tuổi, đau cổ chân, vẫn còn một việc chưa xong. Tôi hiểu.', order: ['diem', 'bay', 'xem', 'luat', 'lech', 'batdau', 'thuatngu'],
      notes: { diem: 'Hơn người thứ nhì 0,42 điểm. Tám năm, và 0,42.', bay: 'Không cần gồng suốt. Chỉ cần cứng đúng ba phần mười giây.' } },
    { id: 'be-gai', name: 'Bé gái 8 tuổi', icon: '🎈', intro: 'Ở khu vui chơi con nhảy cao nhất. Cô ấy cao gấp mấy lần con?', order: ['bay', 'batdau', 'lech', 'xem', 'luat', 'diem', 'thuatngu'],
      notes: { bay: 'Con đếm “một, hai” là cô ấy mới rơi xuống. Con thì chưa kịp đếm “một”.', batdau: 'Chú ở khu vui chơi bảo mỗi ô một bạn. Hóa ra là có lý do thật.' } },
    { id: 'thay-ly', name: 'Thầy dạy Lý', icon: '🧮', intro: 'Bài toán ném thẳng đứng, mười lần liền, và phải trúng chỗ cũ.', order: ['bay', 'lech', 'diem', 'luat', 'xem', 'batdau', 'thuatngu'],
      notes: { bay: 'Giờ bay tỉ lệ với căn bậc hai của độ cao. Tôi sẽ mang bài này vào lớp.', lech: 'Rời lưới rồi thì trọng tâm không nghe lời ai nữa. Đó là Newton, không phải huấn luyện viên.' } },
    { id: 'me-hai-con', name: 'Mẹ của hai đứa nhỏ', icon: '👩‍👧‍👦', intro: 'Chủ nhật nào chúng cũng đòi đi nhún. Tôi đọc phần an toàn trước.', order: ['batdau', 'lech', 'luat', 'bay', 'diem', 'xem', 'thuatngu'],
      notes: { batdau: 'Một ô một đứa. Đứa còn lại ngồi ngoài cầm chai nước.', luat: 'Dân chuyên nghiệp có người cầm đệm đứng bốn phía. Con tôi chỉ có tôi.' } },
    { id: 'dan-mua', name: 'Người múa', icon: '🩰', intro: 'Tôi nhìn mũi chân trước, điểm số sau.', order: ['xem', 'diem', 'lech', 'bay', 'luat', 'batdau', 'thuatngu'],
      notes: { xem: 'Duỗi mũi chân ở độ cao tám mét, khi không ai nhắc. Thói quen tốt là như vậy.', diem: 'Máy đo giờ và đo chỗ. Con người chỉ còn chấm cái đẹp. Phân công như thế cũng hay.' } }
  ],
  close: { title: 'Lời kết: trở lại tấm lưới ở Paris', verb: 'xem', t: [
    '<p>Xem lại một lần. Bốn cú trên hình, mười cú ngoài đời.' + C('page', '▸ Page, 56,480') + '</p>',
    '<p>Người giành đồng, Sophiane Methot của Canada, vào chung kết ở suất <b>cuối cùng</b>. Chị từng lỡ cả kỳ Tokyo vì chấn thương. Còn nhà vô địch Tokyo thì về thứ tư. Mười cú không nhớ gì về những bài trước đó.</p>',
    '<p>Có một điều môn này nói rất rõ: đang bay thì không sửa được. Chỉ sửa được ở lúc chạm xuống, và lúc ấy rất ngắn. Nên khi cuộc sống cho ta một lần chạm đất, dù hơi đau, đừng vội bực. Đó là chỗ duy nhất có thể <b>đổi hướng</b>.' + C('giua', '▸ Về lại tâm') + '</p>'
  ], challenge: [
    '<p>Bấm 4, 6, 8 mét. Đoán giờ bay trước khi số hiện ra. Sau ba lần bạn đoán gần hơn chưa?</p>',
    '<p>Dán một chữ thập trên sàn. Bật nhảy tại chỗ mười cái, mắt nhìn thẳng. Dừng lại nhìn xuống: lệch bao nhiêu gang tay? Về phía nào?</p>',
    '<p>Xem một bài thi, tắt tiếng, đếm to từng cú. Cú nào thấp hơn hẳn cú trước? Có trùng với lúc họ rơi lệch không?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Hội Nhi khoa Mỹ khuyên <b>không cho trẻ chơi trampoline ở nhà</b>; chỉ nên tập nơi có người dạy và thiết bị đúng. Trẻ dưới 6 tuổi không nhún.</li><li>Nếu vẫn chơi: mỗi lần một người, có người lớn nhìn, <b>không lộn</b>, có lưới chắn và đệm che lò xo.</li><li>Ngã đập cổ, tê tay chân, không cử động được: <b>không kéo dậy</b>, giữ yên đầu cổ, gọi 115.</li><li>Cổ chân, gối sưng sau khi nhún: nghỉ, chườm lạnh, đi khám nếu không chống chân được.</li></ul>',
  next: [
    ['Thể dục dụng cụ', 'Cũng lộn, nhưng tiếp đất thì phải đứng yên.'],
    ['Nhảy cầu', 'Cũng xoay rồi duỗi, đón bằng mặt nước.'],
    ['Trượt tuyết tự do', 'Nhiều người tập nhào lộn trên lưới trước khi lên tuyết.']
  ]
};
window.GUIDE.deep = {
  bay: [
    ['Cơ chế: tám mét là bao nhiêu sức', '<div class="calc">rơi từ 8 m: tốc độ chạm lưới = √(2 × 9,81 × 8) ≈ 12,5 m/giây ≈ 45 km/giờ<br>lưới hãm trong khoảng 0,15 giây rồi đẩy lên trong 0,15 giây<br>gia tốc trung bình = 25 ÷ 0,3 ≈ 84 m/giây² ≈ 8,5 lần trọng lực</div><p>Cộng thêm sức nặng của chính mình, đôi chân chịu gần mười lần cân nặng, mười lần liền. Thời gian chạm lưới 0,3 giây là số giả định.</p>']
  ],
  diem: [
    ['Số liệu: chung kết nữ, Paris 2024', '<table class="mini"><tr><th></th><th>Điểm</th></tr><tr><td>Page (Anh)</td><td>56,480</td></tr><tr><td>Bardzilouskaya (trung lập)</td><td>56,060</td></tr><tr><td>Methot (Canada)</td><td>55,650</td></tr><tr><td>Zhu Xueying (Trung Quốc)</td><td>55,510</td></tr></table><p>Zhu được cao hơn 1,21 điểm ở vòng loại. Chỉ cần lặp lại chính mình là chị có vàng. Đó thường là việc khó nhất.</p>'],
    ['Tranh luận: để máy chấm hết có được không?', '<p class="debate"><b>Nên:</b> máy đã đo giờ bay và chỗ rơi, không ai cãi; camera đo góc khớp cũng làm được rồi. <b>Không nên:</b> tư thế đẹp không phải chỉ là góc độ, và nếu mọi thứ đều đo được thì mọi bài thi sẽ giống nhau. Hiện giờ môn này đang ở giữa: máy đo hai phần, người chấm phần còn lại.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Trung Quốc, Belarus, Anh, Canada, Nhật Bản, Úc</b>.</p><p>Có ở Olympic từ năm 2000, chỉ hai nội dung: đơn nam và đơn nữ.</p>',
    '<p>Canada có huy chương nữ ở hầu như mọi kỳ. Ivan Litvinovich, thi với tư cách trung lập, là người đàn ông đầu tiên thắng hai kỳ liền, 2021 và 2024.</p>',
    '<p>Giải thế giới còn có <b>đôi đồng nhịp</b>, nhào lộn đường băng và lưới đôi mini, vui và dễ hiểu hơn cả nội dung Olympic. Ở Việt Nam, trampoline chủ yếu nằm trong khu vui chơi và trong phần khởi động của thể dục dụng cụ, xiếc.</p>'
  ],
  events: [
    ['Vô địch thế giới', '10–13/11/2027', 'Sofia, Bulgaria', 'kênh của Liên đoàn Thể dục Thế giới'],
    ['Olympic 2028', '14–30/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
