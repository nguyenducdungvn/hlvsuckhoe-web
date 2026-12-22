/* Nội dung bài "Cử tạ cho người mới: ba lần, không hơn" – khung ở js/guide.js, minh họa ở stage-cu-ta.js
   Viết 22/12/2026. Luật rút gọn theo Liên đoàn Cử tạ quốc tế (IWF). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'cu-ta-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ba lần bước lên bục', t: [
    '<p>Paris, tối 7/8/2024, hạng 61 kg nam. Trịnh Văn Vinh bước lên bục, trước mặt là <b>128 kg</b>. Hỏng. Anh quay lại, vẫn 128 kg. Hỏng. Lần thứ ba, vẫn 128 kg. Tạ lại rơi.</p><p>Cuộc thi của anh dừng ở đó, không có một con số nào.' + C('vinh', 'Xem lại') + '</p>',
    '<p>Trước đó anh từng cử được 129, 130 và 131 kg ở các giải quốc tế, và năm 2017 từng lên tới 136. Đầu gối đau lâu ngày mới hồi phục được chừng tám phần. Tối hôm ấy anh không phải người duy nhất: hai lực sĩ mạnh khác cùng hạng cũng không qua được phần cử giật.' + C('vinh', 'Ba lần 128 kg') + '</p>',
    '<p>Môn này có một điều khoản lạnh lùng: <b>không được giảm tạ</b>. Đã gọi 128 thì chỉ có thể cử lại 128 hoặc nặng hơn. Vì thế con số mở màn là một quyết định, không chỉ là sức. Bài này cho bạn thử ra quyết định ấy.' + C('nang', 'Mở màn sát giới hạn') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một giây im lặng', t: [
    '<p>Trước mỗi lần cử, khán đài tự nhiên im. Người ta nghe được tiếng phấn xoa vào tay. Rồi chừng một giây, tất cả xảy ra.' + C('giat', 'Cử giật') + '</p>',
    '<p>Nhìn chậm lại, bạn sẽ thấy điều bất ngờ: người ta <b>không nâng tạ qua đầu</b>. Người ta kéo nó lên ngang bụng, rồi chui xuống dưới nó nhanh hơn nó kịp rơi.' + C('giat', 'Xem chậm') + '</p>',
    '<p>Lực sĩ cử tạ hạng nhẹ thường bật cao và chạy nước rút mười mét đầu rất nhanh. Môn này nhìn như thi sức mạnh, thật ra là thi <b>công suất</b>: nhiều sức trong thật ít thời gian. Phần còn lại là can đảm ngồi xuống dưới một vật nặng gấp đôi mình.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Hai phần: <b>cử giật</b> rồi <b>cử đẩy</b>.</li><li>Mỗi phần được cử <b>ba lần</b>.</li><li>Lấy lần tốt nhất mỗi phần, cộng lại thành <b>tổng cử</b>.</li><li>Ai có tổng cử cao nhất thì thắng.</li></ol>' + C('vua', 'Thử ba lần'),
      '<ul><li>Ba trọng tài, ba đèn. Hai đèn trắng trở lên là được.</li><li>Tạ trên bục chỉ tăng dần: ai gọi nhẹ hơn thì lên trước.</li><li>Có <b>1 phút</b> để bắt đầu, 2 phút nếu vừa cử xong lại lên tiếp.</li><li>Bằng tổng cử: ai đạt con số ấy trước thì xếp trên.</li></ul>',
      '<p>Hỏng cả ba lần cử giật thì không còn tổng cử để tính. Dân cử tạ quốc tế gọi là <b>bomb out</b>. Ở giải thế giới vẫn có huy chương riêng cho từng phần, nên có người vẫn cử đẩy tiếp. Olympic chỉ trao huy chương theo tổng cử.' + C('nghin', 'Bao nhiêu phần trăm?') + '</p>'
    ] },
    kieu: { title: 'Giật và đẩy khác nhau chỗ nào', t: [
      '<p><b>Cử giật</b>: một mạch từ sàn lên quá đầu, tay nắm rộng.' + C('giat', 'Xem') + '</p><p><b>Cử đẩy</b>: lên vai, nghỉ một nhịp, rồi từ vai lên quá đầu.' + C('day', 'Xem') + '</p>',
      '<p>Cử đẩy luôn nặng hơn, vì có chỗ nghỉ. Người cân đối thường cử giật được khoảng <b>80%</b> mức cử đẩy. Ai giật 100 mà đẩy 140 là khỏe chân hơn khéo. Ai giật 100 mà đẩy 115 là khéo hơn khỏe.</p>',
      '<p>Cho tới năm 1972 còn phần thứ ba là <b>cử ép</b> (press), đẩy tạ từ vai lên chỉ bằng tay. Người ta ngả lưng ngày một nhiều để gian lận bằng ngực, trọng tài không phân xử nổi, lại hại lưng. Sau Olympic Munich, phần này bị bỏ.</p>'
    ] },
    chien: { title: 'Trận cờ của những con số', t: [
      '<p>Chọn mức mở màn:' + C('nhe', '120, an toàn') + C('vua', '126, vừa sức') + C('nang', '130, sát giới hạn') + '. Thử vài lần, xem có hối hận không.</p>',
      '<p>Trong phòng khởi động, huấn luyện viên liên tục <b>đổi số</b>. Được đổi hai lần trước mỗi lượt. Gọi nặng lên một kilôgam để có thêm vài phút thở. Hoặc gọi thấp rồi đổi phút chót để đối thủ phải lên bục sớm.' + C('nghin', 'Tính rủi ro') + '</p>',
      '<p>Lượt cử đẩy cuối cùng là lúc hay nhất: ai cũng biết mình cần bao nhiêu. Người đang thứ tư có thể gọi một mức chưa từng cử, vì hỏng cũng vẫn thứ tư. Người đang nhất thì ngồi khoác khăn, chờ, không làm được gì. Hạng hai có khi khó ngồi yên hơn cả.</p>'
    ] },
    mau: { title: 'Đọc tạ bằng màu', t: [
      '<p>Đĩa to có màu cố định: <b>đỏ 25, xanh lam 20, vàng 15, lục 10</b>.' + C('mau', 'Xem') + '</p><p>Đếm một bên, nhân đôi, cộng 25 (đòn nam 20 kg và hai khóa 5 kg).</p>',
      '<p>Nữ dùng đòn 15 kg, nhỏ hơn, nên cộng 20 thay vì 25. Đĩa nhỏ bên ngoài dùng để chỉnh từng kilôgam. Thử bấm' + C('day', 'cử đẩy') + ' rồi tự cộng thanh tạ bên dưới hình.</p>',
      '<p>Đĩa bọc cao su nên thả từ trên đầu xuống không vỡ sàn. Đòn tạ thi đấu có hai đặc tính ít ai để ý: nó <b>xoay</b> trên ổ bi để cổ tay không bị vặn, và nó <b>dẻo</b>. Lực sĩ giỏi canh nhịp nhún để đòn uốn rồi bật lại, được cho thêm một chút lực miễn phí.</p>'
    ] },
    xem: { title: 'Nhìn gì trong một giây', t: [
      '<p>Nhìn <b>đường đi của tạ</b>, đường chấm vàng trên hình. Nó phải sát người.' + C('giat', 'Xem') + ' Tạ trôi ra xa một gang tay là gần như chắc chắn rơi về phía trước.</p>',
      '<p>Ba lỗi hay bị đèn đỏ: khuỷu tay gập rồi mới duỗi thẳng (press-out), khuỷu chạm đùi hoặc gối khi lên vai, và thả tạ trước hiệu lệnh. Khi tạ đã trên đầu, phải <b>đứng yên</b>, hai chân ngang hàng, chờ tiếng còi.' + C('day', 'Thu chân') + '</p>',
      '<p>Từ năm 2025, các hạng cân đổi toàn bộ. Kỷ lục thế giới bắt đầu lại từ mức chuẩn, nên đừng so kỷ lục hôm nay với bảng của năm 2024. Ở Los Angeles 2028, nam có hạng 65, 75, 85, 95, 110 và trên 110 kg; nữ 53, 61, 69, 77, 86 và trên 86 kg.</p>'
    ] },
    batdau: { title: 'Có nên tập không?', t: [
      '<p>Nên, nếu có người dạy. Buổi đầu dùng <b>gậy gỗ</b> hoặc đòn rỗng. Kỹ thuật trước, cân nặng tính sau.</p><p>Tỉ lệ chấn thương của cử tạ có huấn luyện không cao hơn bóng đá. Tập một mình theo video thì lại là chuyện khác.</p>',
      '<ul><li>Tháng 1: ngồi xổm sâu, giữ lưng thẳng, giữ gậy trên đầu.</li><li>Tháng 2: kéo từ ngang đùi, rồi từ gối, rồi từ sàn.' + C('giat', 'Giật') + '</li><li>Tháng 3: nối cả động tác với tạ nhẹ.</li></ul><p>Giày cử tạ có gót cứng, cao chừng 2 cm, giúp ngồi sâu mà lưng vẫn thẳng.</p>',
      '<p>Học cách <b>bỏ tạ</b> ngay từ tuần đầu: giật hỏng thì đẩy tạ ra trước và lùi, hoặc để rơi ra sau và bước tới. Không cố cứu. Trẻ em tập kỹ thuật với tạ nhẹ có người giám sát là an toàn; chuyện “tập tạ làm lùn” chưa có bằng chứng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Snatch</b>: cử giật.' + C('giat', 'Xem') + '</li><li><b>Clean and jerk</b>: cử đẩy.' + C('day', 'Xem') + '</li><li><b>Tổng cử</b>: hai mức tốt nhất cộng lại.</li><li><b>Good lift</b>: lần cử được tính.</li></ul>',
      '<ul><li><b>Clean</b>: đưa tạ lên vai. <b>Jerk</b>: từ vai lên quá đầu.</li><li><b>Opener</b>: mức mở màn.' + C('nhe', 'An toàn') + '</li><li><b>Press-out</b>: duỗi khuỷu muộn, lỗi.</li></ul>',
      '<ul><li><b>Split jerk</b>: đẩy xoạc chân. <b>Power</b>: đỡ tạ mà không ngồi sâu.</li><li><b>Bomb out</b>: hỏng cả ba lần.</li><li><b>Sinclair</b>: hệ số để so sánh giữa các hạng cân.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Bật TV lên thấy một người hét, nhấc, thả. Mười giây. Tôi vừa xem cái gì vậy?', order: ['luat', 'kieu', 'xem', 'mau', 'chien', 'batdau', 'thuatngu'],
      notes: { luat: 'Ba lần, lấy lần tốt nhất, hai kiểu cộng lại. Hết luật.', mau: 'Đếm đĩa đỏ là trò tôi thích nhất. Đọc số trước cả bình luận viên.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi đứng cạnh bàn đổi tạ với một cây bút và một cái đầu đang tính.', order: ['chien', 'luat', 'mau', 'xem', 'kieu', 'batdau', 'thuatngu'],
      notes: { chien: 'Mức mở màn phải là mức em ấy cử được cả khi đang ốm. Tôi tự nhủ câu ấy trước mỗi giải.', luat: 'Lượt đầu để có tên trên bảng. Hai lượt sau mới để giành huy chương.' } },
    { id: 'gym', name: 'Người đi phòng tập', icon: '🏋️', intro: 'Tôi đẩy ngực được 90 kg. Tôi tưởng thế là khỏe.', order: ['kieu', 'batdau', 'xem', 'luat', 'mau', 'chien', 'thuatngu'],
      notes: { kieu: 'Tạ ở phòng tập đi chậm. Tạ ở đây phải đi nhanh, không thì nó không lên.', batdau: 'Để cái tôi ở tủ đồ. Hai tuần đầu tôi tập với gậy gỗ.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Vật nặng, quãng đường, thời gian. Cho tôi ba số, tôi nói được bạn khỏe cỡ con gì.', order: ['xem', 'kieu', 'mau', 'chien', 'luat', 'batdau', 'thuatngu'],
      notes: { xem: 'Tạ chỉ cần có đủ vận tốc để đi thêm vài chục xăng-ti-mét. Người thì phải đi xuống nhanh hơn rơi tự do.', mau: 'Đòn dẻo là một cái lò xo nằm ngang.' } },
    { id: 'me', name: 'Mẹ của vận động viên', icon: '👵', intro: 'Tôi không xem được. Tôi ngồi dưới bếp nghe tiếng reo.', order: ['luat', 'chien', 'batdau', 'kieu', 'mau', 'xem', 'thuatngu'],
      notes: { luat: 'Tạ rơi thì nghe một tiếng rầm. Rồi tôi chờ xem có tiếng reo theo sau không.', batdau: 'Cháu nó gầy lắm lúc bắt đầu. Thầy chỉ cho cầm gậy.' } }
  ],
  close: { title: 'Lời kết: trở lại 128 kg', verb: 'xem', t: [
    '<p>Giờ bạn biết vì sao ba lần đều là 128: luật không cho giảm, mà chưa được 128 thì lên cao hơn cũng chẳng ích gì.' + C('vinh', '▸ Ba lần') + '</p>',
    '<p>Sau đó anh nói mình đã cố nhưng không may. Một lực sĩ khác của Việt Nam, Trần Lê Quốc Toàn, về thứ tư ở London 2012, rồi mười năm sau mới nhận huy chương đồng, vì người xếp trên bị phát hiện dùng chất cấm.' + C('nhe', '▸ Chọn lại') + '</p>',
    '<p>Môn này đo người ta bằng một con số, nên những buổi tối không có con số nào rất khó kể. Nhưng 128 kg đã rời sàn ba lần, bởi một người nặng 61 kg với một đầu gối đau. Hai điều ấy cũng là thông số.' + C('giat', '▸ Cử giật') + '</p>'
  ], challenge: [
    '<p>Bấm “126, vừa sức” năm lần. Ghi lại mức tốt nhất mỗi buổi, rồi làm lại với “120, an toàn”. Bạn chọn mức nào cho học trò?</p>',
    '<p>Trên một video thi đấu, dừng hình, đếm đĩa một bên và đọc số tạ. So với bảng điểm.</p>',
    '<p>Ngồi xổm sâu, hai tay giơ thẳng cầm cây gậy trên đầu, giữ 20 giây, gót không rời đất. Làm được là bạn đã có nửa cú cử giật.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự học cử giật, cử đẩy với tạ nặng. Cần thầy, sàn cao su và đĩa bọc cao su.</li><li>Có bệnh tim, huyết áp cao chưa kiểm soát, thoát vị: hỏi bác sĩ trước.</li><li>Đau nhói lưng, tê lan xuống chân: dừng tập và đi khám.</li></ul>',
  next: [
    ['Ngồi xổm sâu cho người ngồi văn phòng', 'Lấy lại một tư thế mà trẻ con làm rất dễ.'],
    ['Cử tạ và powerlifting khác nhau thế nào', 'Hai môn, năm kiểu nâng, một thanh đòn.'],
    ['Đọc bảng tổng cử', 'Từ con số đoán ra cả chiến thuật.']
  ]
};
window.GUIDE.deep = {
  xem: [
    ['Cơ chế: công suất của một cú giật', '<div class="calc">Tạ 128 kg được kéo từ sàn lên chừng 1 m trong 0,8 giây.<br>Công: 128 × 9,81 × 1 ≈ 1.256 J.<br>Công suất trung bình: 1.256 ÷ 0,8 ≈ 1.570 W, chưa tính phần nâng chính cơ thể.</div><p>Bằng một chiếc ấm đun nước siêu tốc, trong chưa đầy một giây. Quãng đường và thời gian là ước lượng.</p>']
  ],
  chien: [
    ['Số liệu: mở màn cao thì được gì', '<p>Trong mô hình của bài, lực sĩ có mức tốt nhất 130 kg. Mở màn 120 thì gần như không bao giờ hỏng cả ba. Mở màn 130 thì cứ khoảng mười lăm buổi có một buổi ra về tay trắng, đổi lại mức trung bình cao hơn vài kilôgam. Khả năng thành công là số giả định, nhưng hình dạng của sự đánh đổi thì giống thật.' + C('nghin', 'Chạy lại 1.000 buổi') + '</p>']
  ],
  luat: [
    ['Lịch sử: môn thể thao suýt mất chỗ vì doping', '<p>Khi mẫu thử của Bắc Kinh 2008 và London 2012 được xét nghiệm lại bằng máy mới, hàng chục lực sĩ cử tạ bị tước huy chương. Số hạng cân ở Olympic giảm từ 15 xuống 10 ở Paris 2024, và có lúc môn này chưa chắc có mặt ở Los Angeles. Sau khi liên đoàn thay lãnh đạo và giao việc kiểm tra cho tổ chức độc lập, cử tạ được giữ lại, và năm 2028 có 12 hạng.</p>'],
    ['Tranh luận: trao huy chương muộn mười năm', '<p class="debate"><b>Phía ủng hộ xét lại:</b> công bằng tới muộn vẫn là công bằng, và người gian lận không bao giờ được yên tâm. <b>Phía băn khoăn:</b> người nhận muộn mất buổi lễ, mất tiền thưởng, mất cả những năm đẹp nhất của sự nghiệp; hệ thống nên bắt được sớm thay vì sửa sau.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Trung Quốc và Triều Tiên</b>. Ngoài ra có Indonesia, Thái Lan, Ấn Độ, Ai Cập, Gruzia, Armenia, Bulgaria, Colombia, Mỹ.</p><p><b>Việt Nam</b> từng có huy chương bạc Olympic của Hoàng Anh Tuấn (Bắc Kinh 2008, tổng cử 290 kg). Tại ASIAD 2026, Trần Minh Trí giành đồng hạng 65 kg với 139 + 170 = 309 kg.</p>',
    '<p>Đông Nam Á rất mạnh ở hạng nhẹ, vì chiều cao thấp thì quãng đường nâng ngắn hơn. Indonesia có Eko Yuli Irawan với huy chương ở bốn kỳ Olympic liên tiếp. SEA Games môn này đôi khi khó hơn giải châu Âu.</p>',
    '<p>Armenia chưa tới ba triệu dân mà đăng cai giải thế giới 2027, vì ở đó cử tạ là môn quốc hồn. Việt Nam có truyền thống ở TP.HCM, Hà Nội, Đà Nẵng, Bắc Ninh, Lào Cai. Muốn xem tận mắt, giải vô địch quốc gia thường mở cửa tự do và rất ít người xem.</p>'
  ],
  events: [
    ['Vô địch thế giới', '21/9–3/10/2027 (dự kiến)', 'Yerevan, Armenia', 'kênh trực tuyến của IWF'],
    ['Vô địch châu Á', 'mùa xuân hằng năm', 'xem lịch IWF', 'kênh trực tuyến của IWF'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Olympic Los Angeles', '14–30/7/2028', 'Mỹ · 6 hạng nam, 6 hạng nữ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
