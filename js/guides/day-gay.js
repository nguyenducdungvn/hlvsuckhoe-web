/* Nội dung bài "Đẩy gậy cho người mới" – khung ở js/guide.js, minh họa ở stage-day-gay.js
   Viết 22/12/2026. Luật theo Quyết định 23/2005/QĐ-UBTDTT; Sùng Thị Chi theo Tạp chí Văn hóa Nghệ thuật; Đại hội 2026 theo Thể thao & Văn hóa. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'day-gay-cho-nguoi-moi',
  tiers: ['Làm quen', 'Đẩy có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cô bé bản Cư Nhà La', t: [
    '<p>Huấn luyện viên Ngô Anh Phước lên xã Sùng Phài, Lai Châu, tìm người đẩy gậy. Trường đã giới thiệu sẵn mấy em. Rồi anh gặp <b>Sùng Thị Chi</b>, cô bé người Mông sinh năm 2005, ở bản Cư Nhà La. Anh chọn Chi.</p><p>Năm 2020, giải vô địch quốc gia ở Đắk Lắk. Chi kể: “Đây là lần đầu tiên đi thi đấu giải toàn quốc, nên em rất lo.” Rồi em lấy huy chương vàng.' + C('daythang', 'Một cú đẩy thẳng') + '</p>',
    '<p>Đẩy gậy có dụng cụ rẻ nhất trong mọi môn thể thao: một cây tre dài hai mét, và một người chịu đứng ở đầu kia. Không cần sân, không cần giày. Vẽ một vòng tròn trên đất là có giải đấu.' + C('thapg', 'Vào thế') + '</p>',
    '<p>Môn này công bằng theo một kiểu lạ. Hai người cầm chung <b>một</b> cây gậy. Bạn làm gì, người kia biết ngay qua lòng bàn tay. Không giấu được. Vậy mà vẫn thắng thua được, đó mới là chuyện để kể.' + C('nang', 'Nâng đầu gậy') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai người, một cây tre', t: [
    '<p>Lúc trọng tài buông tay, cây gậy đứng im. Hai người gồng hết sức mà không ai nhúc nhích. Cây tre cong đi một chút.' + C('thapg', 'Nhìn cây gậy') + '</p>',
    '<p>Rồi một người <b>hít vào</b>. Chỉ vậy thôi. Người kia đọc được hơi thở ấy qua cây gậy, và bước tới.</p>',
    '<p>Đó là một cuộc trò chuyện bằng áp lực. Đẩy, đáp, dò, nhường. Người giỏi nghe nhiều hơn nói. Khi họ nói, chỉ một câu, và đối thủ đã ở ngoài vòng.' + C('muonsuc', 'Nhường một nhịp') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: ra khỏi vòng là thua', t: [
      '<ul><li>Vòng tròn đường kính <b>5 mét</b>.</li><li>Gậy tre dài <b>2 mét</b>, nửa đỏ nửa trắng. Mỗi người một nửa.</li><li>Đẩy đối thủ ra ngoài vòng hoặc làm họ ngã là thắng hiệp.' + C('daythang', 'Xem') + '</li><li>Thắng hai trong ba hiệp là thắng trận.</li></ul>',
      '<p>Mỗi hiệp 3 phút, nghỉ 90 giây. Còn nhiều cách thắng nữa: đối thủ <b>buông cả hai tay</b>, chạm đất bằng bất cứ chỗ nào ngoài bàn chân, hoặc đầu gậy bên họ bị nâng <b>cao quá vai</b>' + C('nang', 'Nâng') + ' hay bị ghìm <b>chạm đất</b>.' + C('ghim', 'Ghìm') + '</p>',
      '<p>Cố tình <b>kéo</b> gậy là lỗi và thua hiệp ấy.' + C('keogay', 'Kéo') + ' Ba lần nhắc thành một cảnh cáo, ba cảnh cáo là truất quyền. Chỉ được tì gậy bằng bàn tay, ngón tay, và phần thân từ thắt lưng xuống tới gối.</p>'
    ] },
    the: { title: 'Thế đứng: thấp, rộng, gót sau cắm', t: [
      '<p>Đứng như đang đẩy một chiếc xe chết máy: người đổ về trước, một chân trước gập, một chân sau duỗi dài, gót sau bám đất.' + C('thapg', 'Thấp') + C('caog', 'Đứng cao') + '</p>',
      '<ol><li>Hai chân cách nhau hơn một vai, trước sau.</li><li>Gậy sát hông, đầu gậy tì vào chỗ gập đùi.</li><li>Lưng thẳng, mắt nhìn ngực đối thủ, đừng nhìn gậy.</li><li>Tay nắm chắc nhưng khuỷu còn co một chút.</li></ol>',
      '<p>Đứng cao thì đẩy bằng tay. Đứng thấp thì đẩy bằng <b>đất</b>: lực đi từ gót sau, qua hông, vào gậy, thành một đường thẳng. Vì vậy một người nhẹ mà thấp có thể giữ được một người nặng mà cao.' + C('caog', 'So hai cột lực') + '</p>'
    ] },
    don: { title: 'Bốn đòn đầu tiên', t: [
      '<p><b>Đẩy thẳng.</b> Bước ngắn, chân sau đuổi chân trước, không bao giờ để hai chân chụm lại.' + C('daythang', 'Xem') + '</p>',
      '<ul><li><b>Nâng</b>: hạ thấp người rồi hất đầu gậy lên. Đối thủ bị nhổ khỏi đất.' + C('nang', 'Xem') + '</li><li><b>Ghìm</b>: đè gậy xuống khi đối thủ đang nâng quá tay.' + C('ghim', 'Xem') + '</li><li><b>Mượn sức</b>: đối thủ dồn tới thì xoay hông, nhường nửa bước, để họ lao qua.' + C('muonsuc', 'Xem') + '</li></ul>',
      '<p>Không đòn nào ăn được người đang vững. Trình tự của người giỏi là dò, đợi, rồi đánh: đẩy nhẹ ba lần để xem đối thủ đáp bên nào, và ra đòn đúng lúc họ đang đáp. Mượn sức mà xoay quá tay thì thành kéo gậy, và mất hiệp.' + C('keogay', 'Ranh giới') + '</p>'
    ] },
    hoi: { title: 'Hơi thở: chỗ người ta thua', t: [
      '<p>Người mới nín thở, gồng hết cỡ. Được chừng mười lăm giây thì chân run. Hãy thở <b>ngắn và đều</b>, đẩy lúc thở ra.</p>',
      '<p>Một hiệp dài 3 phút, mà đa số người mới thua trong nửa phút đầu vì xả hết sức. Hiệp đầu tiên của bạn, hãy tự hứa: ba mươi giây đầu chỉ <b>giữ</b>.' + C('thapg', 'Giữ') + '</p>',
      '<p>Người đọc gậy tốt biết lúc nào đối thủ đổi hơi: áp lực trên gậy chùng xuống rất khẽ. Vì vậy tập giấu hơi thở là một bài tập thật sự. Thở bằng bụng, vai đừng nhô.</p>'
    ] },
    hang: { title: 'Hạng cân, và bộ đồ thi', t: [
      '<p>Người lớn thi theo hạng cân, dưới 50 kg tới trên 95 kg theo luật 2005. Nam đấu nam, nữ đấu nữ.</p>',
      '<p>Đại hội Thể thao toàn quốc 2026 tổ chức đẩy gậy ở Cần Giờ, TP.HCM: 19 tỉnh thành, tám hạng cân. Bắc Ninh nhất toàn đoàn, rồi Thái Nguyên, Hải Phòng. Người ra sàn thắt đai lưng <b>đỏ</b> hoặc <b>xanh</b> để phân biệt.</p>',
      '<p>Gậy thi đường kính 4 – 5 cm, hai đầu bằng nhau, chuốt nhẵn. Vì sao tre mà không phải gỗ? Tre nhẹ, dẻo, sẵn ở mọi làng. Và cong được một chút, nên người ta cảm thấy nhau qua nó.</p>'
    ] },
    batdau: { title: 'Bắt đầu: vẽ một vòng tròn', t: [
      '<ul><li>Tìm một cây tre già, thẳng, dài hai mét. Chuốt sạch mắt, quấn vải hai đầu.</li><li>Vẽ vòng tròn trên đất hoặc cỏ, bán kính hai mét rưỡi.</li><li>Đi giày đế bám. Đất phẳng, không đá.</li><li>Tìm người ngang cân.</li></ul>',
      '<p>Buổi đầu đừng thi. Hãy chơi trò “giữ”: một người đẩy sáu phần sức, người kia chỉ giữ chân không dời, 20 giây rồi đổi. Sau mười lượt, bạn sẽ tự hạ thấp người mà không cần ai nhắc.' + C('thapg', 'Thế giữ') + '</p>',
      '<p>Tập thêm: xuống tấn trước sau, đẩy tường 20 giây, đẩy bao cát trên cỏ, plank. Đùi và mông làm việc chính. Vai khỏe mà đùi yếu thì chỉ đẩy chính mình ra sau.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Cầm gậy</b>, <b>chuẩn bị</b>: hai khẩu lệnh trước tiếng còi.</li><li><b>Hiệp</b>: tối đa 3 phút.</li><li><b>Vòng</b>: vòng tròn 5 mét.</li></ul>',
      '<ul><li><b>Trọng tâm</b>: điểm mà cả thân người cân bằng quanh nó. Càng thấp càng vững.</li><li><b>Ghìm</b>: đè đầu gậy đối thủ xuống.' + C('ghim', 'Xem') + '</li><li><b>Chụm chân</b>: hai chân sát nhau, lúc dễ thua nhất.</li></ul>',
      '<ul><li><b>Đọc gậy</b>: đoán ý đối thủ qua áp lực ở lòng bàn tay.</li><li><b>Mượn sức</b>: đổi hướng lực của đối thủ.' + C('muonsuc', 'Xem') + '</li><li><b>Vành an toàn</b>: khoảng trống tối thiểu 2 mét quanh vòng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'hoc-sinh', name: 'Học sinh thi Phù Đổng', icon: '🎒', intro: 'Em cao mà cứ bị đứa thấp hơn đẩy ra. Tức lắm.', order: ['the', 'don', 'hoi', 'luat', 'batdau', 'hang', 'thuatngu'],
      notes: { the: 'Hạ xuống thêm một gang. Rồi thêm một gang nữa.', hoi: 'Em hay nín thở. Bạn em hát thầm trong đầu, thở theo nhịp bài hát.' } },
    { id: 'thay-ban', name: 'Thầy giáo bản', icon: '🏔️', intro: 'Trường tôi không có sân bóng. Trường tôi có tre.', order: ['batdau', 'the', 'luat', 'hoi', 'don', 'hang', 'thuatngu'],
      notes: { batdau: 'Cho các em tự chuốt gậy của mình. Tự nhiên chúng giữ gậy cẩn thận hẳn.', luat: 'Tôi thổi còi sớm. Thà mất một hiệp hay còn hơn một cổ tay.' } },
    { id: 'vat', name: 'Người tập vật, judo', icon: '🤼', intro: 'Tôi quen nắm áo. Giờ ở giữa có cây tre.', order: ['don', 'the', 'luat', 'hoi', 'hang', 'batdau', 'thuatngu'],
      notes: { don: 'Mượn sức thì y hệt judo. Khác ở chỗ bạn không được kéo.', luat: 'Đọc kỹ dòng “kéo gậy”. Phản xạ của dân vật sẽ hại bạn ở đó.' } },
    { id: 'du-khach', name: 'Khách đi hội xuân', icon: '🌸', intro: 'Tôi đứng xem, có bà cụ đẩy vai: vào thử đi con.', order: ['luat', 'batdau', 'the', 'don', 'hoi', 'hang', 'thuatngu'],
      notes: { luat: 'Bước chân ra khỏi vạch là thua, cười một cái rồi đưa gậy cho người sau.', the: 'Bỏ dép quai mềm ra. Mượn đôi giày.' } },
    { id: 'phu-nu', name: 'Phụ nữ muốn khỏe chân', icon: '💪', intro: 'Chị em tôi tập ở sân nhà văn hóa. Tiếng cười nhiều hơn tiếng còi.', order: ['the', 'hoi', 'batdau', 'don', 'luat', 'hang', 'thuatngu'],
      notes: { the: 'Hai mươi giây giữ thế này bằng một bài đùi trong phòng tập.', batdau: 'Đau khớp cổ tay thì quấn thêm vải cho gậy to ra, dễ nắm hơn.' } }
  ],
  close: { title: 'Lời kết: trở lại cây tre', verb: 'thử', t: [
    '<p>Sùng Thị Chi nói em muốn sau này làm huấn luyện viên, để dạy lại cho các bạn nhỏ ở Lai Châu.' + C('daythang', '▸ Một cú đẩy nữa') + '</p>',
    '<p>Từ một người đi tìm, tới một người được tìm thấy, rồi tới lượt em đi tìm người khác. Cây gậy chuyền tay như thế.' + C('thapg', '▸ Vào thế') + '</p>',
    '<p>Hai người đứng hai đầu gậy, muốn thắng thì phải hiểu nhau. Bạn không thể đẩy một người mà bạn không chịu lắng nghe. Lạ là tôi học câu ấy từ một khúc tre.' + C('muonsuc', '▸ Nhường một nhịp') + '</p>'
  ], challenge: [
    '<p>Bấm “Đứng cao” rồi “Thấp”. Nhìn hai cột lực. Rồi đứng dậy, áp tay vào tường, thử cả hai thế.</p>',
    '<p>Đoán kết quả của năm đòn trước khi bấm. Đòn nào làm bạn ngạc nhiên?</p>',
    '<p>Rủ một người, dùng cán chổi, chơi trò “giữ” 20 giây. Hỏi họ: lúc nào anh thấy tôi yếu nhất?</p>'
  ] },
  warn: '<p><b>Trước khi vào vòng</b></p><ul><li>Gậy nứt, có dằm, đầu nhọn: bỏ. Quấn vải hoặc bịt cao su hai đầu.</li><li>Đầu gậy tì ở hông, đừng để ngang bụng hay ngực.</li><li>Phía sau hai người phải trống ít nhất 2 mét. Người ta hay ngã ngửa.</li><li>Trọng tài vui cũng phải có: một người đứng giữa, giữ gậy, hô bắt đầu và hô dừng.</li><li>Đau lưng, thoát vị, tăng huyết áp chưa ổn, có thai thì đứng ngoài cổ vũ.</li></ul>',
  next: [
    ['Kéo co: cũng cây dây ấy, đi ngược chiều', 'Bí mật nằm dưới đế giày.'],
    ['Đùi khỏe không cần tạ', 'Năm bài với một bậc thềm.'],
    ['Hội xuân vùng cao', 'Ném còn, đi cà kheo, tù lu, đẩy gậy.']
  ]
};
window.GUIDE.deep = {
  the: [
    ['Phép tính: hạ thấp được gì', '<div class="calc">sức giữ ≈ cân nặng × (khoảng từ gót sau tới trọng tâm) ÷ (độ cao của gậy)<br>đứng cao: 0,35 m ÷ 1,0 m = 35% cân nặng<br>đứng thấp: 0,65 m ÷ 0,75 m = 87%, nhưng đế giày thường chỉ bám được chừng 80%</div><p>Số đo là ví dụ cho một người cao khoảng 1,65 mét. Người 50 kg đứng thấp giữ được chừng 40 kg. Người 70 kg đứng cao giữ được 25 kg.</p>']
  ],
  luat: [
    ['Số liệu: cây gậy và cái vòng', '<table class="mini"><tr><td>Vòng</td><td>đường kính 5 m, vạch rộng 5 cm</td></tr><tr><td>Vòng tâm</td><td>đường kính 20 cm</td></tr><tr><td>Gậy</td><td>2 m, đường kính 4 – 5 cm</td></tr><tr><td>Hiệp</td><td>3 phút, nghỉ 90 giây</td></tr></table><p>Theo Luật đẩy gậy ban hành kèm Quyết định 23/2005/QĐ-UBTDTT.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đẩy gậy là môn của <b>Việt Nam</b>, mạnh nhất ở miền núi phía Bắc và Tây Nguyên. Hội xuân nào ở vùng cao cũng dễ gặp.</p>',
    '<p>Có giải vô địch quốc gia, giải các câu lạc bộ quốc gia, và có trong Hội khỏe Phù Đổng, Đại hội Thể thao toàn quốc. Tháng 3/2026, giải các câu lạc bộ tổ chức ở Lai Châu.</p>',
    '<p>Các nơi khác có họ hàng gần: người Yakut ở Siberia có mas-wrestling, hai người ngồi đạp chân vào ván mà <b>giằng</b> một cây gậy; người Inuit ở Bắc Mỹ có trò kéo gậy. Họ kéo, ta đẩy. Môn này chưa có trong SEA Games.</p>'
  ],
  events: [
    ['Hội xuân vùng cao', 'sau Tết, tháng 2 – 3/2027', 'Lai Châu, Điện Biên, Sơn La, Lào Cai…', 'tới tận nơi; hỏi phòng văn hóa xã'],
    ['Giải các câu lạc bộ đẩy gậy quốc gia', 'năm 2026 vào tháng 3; lịch 2027 chưa thấy công bố', 'mỗi năm một tỉnh', 'báo và đài tỉnh chủ nhà'],
    ['Hội khỏe Phù Đổng', 'theo năm học', 'các tỉnh', 'nhà trường, đài địa phương']
  ]
};
})();
