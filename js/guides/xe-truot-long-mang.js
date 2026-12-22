/* Nội dung bài "Xe trượt lòng máng cho người mới: đẩy năm giây, trôi một phút" – khung ở js/guide.js, minh họa ở stage-xe-truot-long-mang.js
   Viết 22/12/2026. Kết quả và luật theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'xe-truot-long-mang-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bốn phần trăm giây', t: [
    '<p>Cortina, 16/2/2026, xe trượt một người nữ. Sau ba lượt, Laura Nolte của Đức dẫn đầu. Elana Meyers Taylor của Mỹ, 41 tuổi, mẹ của ba đứa con, kém 0,15 giây. Còn một lượt.' + C('bon', 'Xem lượt cuối') + '</p>',
    '<p>Đây là kỳ Olympic thứ năm của Meyers Taylor. Trong tủ nhà chị có ba huy chương bạc, hai huy chương đồng. Chưa có vàng. Lượt cuối, chị đi 59,51 giây. Nolte xuất phát sau, và giữa đường, xe <b>trượt ngang</b> một thoáng.' + C('bon', 'Xem lại') + '</p>',
    '<p>Cộng bốn lượt, gần bốn phút: 3 phút 57,93 giây và 3 phút 57,97 giây. Hơn nhau 0,04. Môn này nhìn từ ngoài như trò cầu trượt cho người lớn. Nhìn vào bảng giờ thì mới thấy từng phần trăm giây phải <b>đi kiếm ở đâu</b>.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cái ầm rồi mất hút', t: [
    '<p>Đứng cạnh đường trượt, bạn nghe trước khi thấy. Băng rung lên, một tiếng ầm, một vệt màu, rồi im. Cả chiếc xe đi ngang qua bạn trong <b>nửa giây</b>.</p>',
    '<p>Đẹp nhất là lúc xuất phát: những người to khỏe nhất nước chạy hết tốc lực, rồi từng người <b>nhảy gọn</b> vào một cái thùng hẹp mà không đụng nhau.' + C('day', 'Vì sao phải nhanh') + '</p>',
    '<p>Người lái giỏi thì trông như không lái. Xe leo lên vách, lượn qua, xuống đúng chỗ, không một cú giật. Nếu bạn thấy tay lái làm việc nhiều, tức là có chuyện rồi.' + C('k120', 'Xem khúc cua') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật chơi trong nửa phút', t: [
      '<ul><li>Đẩy xe, nhảy lên, trượt xuống đường băng.</li><li>Nhiều lượt, <b>cộng giờ</b> lại. Ít giờ nhất thì thắng.</li><li>Xe không có động cơ. Phanh chỉ để dùng <b>sau khi qua đích</b>.</li></ul>',
      '<p>Olympic có bốn nội dung: <b>nam hai người</b>, <b>nam bốn người</b>, <b>nữ hai người</b>, <b>nữ một người</b> (monobob). Mỗi nội dung bốn lượt, đo tới phần trăm giây.' + C('bon', 'Bốn lượt cộng lại') + '</p>',
      '<p>Xe một người dùng cùng một kiểu xe cho mọi nước, nên ít phụ thuộc nhà ai giàu hơn. Có lẽ vì vậy mà ở Cortina, bục trao huy chương monobob có hai người Mỹ, còn ba nội dung kia người Đức lấy hết vàng và bạc.</p>'
    ] },
    day: { title: 'Năm giây đầu: đẩy', t: [
      '<p>Cả đội chạy đà đẩy xe chừng 50 mét rồi nhảy lên. Đó là lúc duy nhất <b>sức người</b> có tác dụng.' + C('day', 'Đẩy nhanh hơn 0,1 giây') + '</p>',
      '<p>Lời 0,1 giây ở trên thì xuống tới dưới thành nhiều hơn, vì xe nhanh hơn suốt cả đường. Trong mô phỏng ở đây, 0,1 thành hơn 0,3 giây. Nhưng đẩy giỏi mà lái dở thì vẫn thua.</p>',
      '<p>Người đẩy thường là dân chạy nước rút, bóng bầu dục, cử tạ chuyển sang. Họ học nhảy lên xe trong vài tháng. Học <b>lái</b> thì mất nhiều năm. Vì vậy người lái lớn tuổi không hiếm, và 41 tuổi vẫn có thể giành vàng.</p>'
    ] },
    cua: { title: 'Khúc cua: nặng gấp bốn', t: [
      '<p>Vào cua, xe tự leo lên vách băng. Càng nhanh càng leo cao, và người bị <b>đè</b> xuống ghế.' + C('k90', '90 km/giờ') + C('k140', '140 km/giờ') + '</p>',
      '<p>Đường ở Cortina có 16 khúc cua. Người lái kéo hai cái vòng nối dây tới lưỡi xe trước. Vào cua sớm quá thì bị quăng xuống sớm. Muộn quá thì leo cao, đi đường dài.' + C('k120', 'Xem góc leo') + '</p>',
      '<p>Khúc cua cho người ta mất giờ, hiếm khi cho lời. Mỗi lần xe trượt ngang, lưỡi xe cào băng như cái phanh. Đáng sợ là cái chậm ấy đi theo tới tận đích.' + C('cham', 'Quệt thành ở giữa đường') + '</p>'
    ] },
    can: { title: 'Cân nặng: chuyện công khai', t: [
      '<p>Xe càng nặng thì xuống dốc càng nhanh, vì gió khó hãm hơn.' + C('nhe', 'Nhẹ hơn 20 kg') + ' Nên luật đặt <b>mức tối đa</b> cho cả xe lẫn người.</p>',
      '<table class="mini"><tr><th>Xe</th><th>Tối đa cả người</th></tr><tr><td>Nam bốn người</td><td>630 kg</td></tr><tr><td>Nam hai người</td><td>390 kg</td></tr><tr><td>Nữ hai người</td><td>325 kg</td></tr><tr><td>Nữ một người</td><td>247 kg</td></tr></table><p>Đội nhẹ hơn được gắn thêm chì vào <b>xe</b>, không được đeo trên người.</p>',
      '<p>Gắn chì thì đủ cân, nhưng phải đẩy thêm chừng ấy lúc xuất phát. Bởi vậy ai cũng muốn cân nặng nằm ở cơ bắp hơn là ở cục chì. Đây là một trong ít môn mà nữ vận động viên nói về việc <b>tăng cân</b> thoải mái như nói về tăng tốc.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn ba thứ theo thứ tự: <b>giờ xuất phát</b>, màu <b>xanh hay đỏ</b> ở từng mốc, và <b>tốc độ</b> ở cuối đường.' + C('bon', 'Xem ví dụ') + '</p>',
      '<p>Xanh là đang nhanh hơn người dẫn đầu. Nếu xuất phát xanh mà giữa đường chuyển đỏ, tức là lái hỏng một khúc cua phía trên. Để ý phần đuôi xe: đuôi văng là mất giờ.</p>',
      '<p>Lượt cuối, người dẫn đầu xuất phát <b>sau cùng</b>, trên mặt băng đã bị nhiều xe cày qua. Họ biết giờ phải đạt. Nolte dẫn từ lượt một tới lượt ba. Chỉ một lần xe lệch, sau gần bốn phút, là đủ.</p>'
    ] },
    batdau: { title: 'Người Việt với môn này', t: [
      '<p>Việt Nam không có đường trượt, nhưng <b>có đội</b>. Tháng 3/2023, Trần Thị Đoan Trang giành huy chương đồng xe một người nữ ở giải vô địch châu Á, tại PyeongChang, Hàn Quốc. Trước đó chị là tay đua mô tô nữ hàng đầu trong nước.</p>',
      '<p>Ở nước không có đường băng, phần tập được là <b>phần đẩy</b>, với xe có bánh trên đường ray. Muốn thử phần đẩy: chạy nước rút 30 mét, đẩy xe tập trong phòng, bật xa tại chỗ.' + C('day', 'Phần đẩy') + '</p>',
      '<p>Khách du lịch có thể ngồi xe taxi lòng máng ở một số đường trượt châu Âu, có người lái thật. Người có vấn đề về cổ, lưng, tim hay đang mang thai thì không nên. Một phút ấy, cái đầu của bạn sẽ nặng gấp mấy lần bình thường.' + C('k120', 'Nặng bao nhiêu') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bobsleigh, bobsled</b>: xe trượt lòng máng.</li><li><b>Pilot</b>: người lái.</li><li><b>Brakeman</b>: người đẩy sau cùng, kéo phanh khi đã qua đích.</li><li><b>Monobob</b>: xe một người.' + C('bon', 'Xem') + '</li></ul>',
      '<ul><li><b>Heat, run</b>: một lượt trượt.</li><li><b>Push time</b>: giờ đẩy.' + C('day', 'Xem') + '</li><li><b>Runners</b>: lưỡi thép dưới xe.</li><li><b>Ballast</b>: chì gắn thêm.' + C('nhe', 'Xem') + '</li></ul>',
      '<ul><li><b>Line</b>: đường đi trong cua.</li><li><b>Skid</b>: xe trượt ngang.' + C('cham', 'Xem') + '</li><li><b>Kreisel</b>: khúc cua vòng tròn.</li><li><b>Sled head</b>: tiếng lóng, cái đầu ong ong sau một ngày trượt.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Xe nào cũng ầm một cái rồi xong. Ai nhanh hơn thì tôi chịu.', order: ['luat', 'xem', 'day', 'cua', 'can', 'batdau', 'thuatngu'],
      notes: { luat: 'Bốn lượt cộng lại, qua hai ngày. Một lượt đẹp chưa nói lên điều gì.', xem: 'Mắt không phân biệt được 0,04 giây. Phải nhìn con số, và nhìn mặt người.' } },
    { id: 'day-xe', name: 'Người từng đẩy xe chết máy', icon: '🛻', intro: 'Đẩy cho lăn là nặng nhất. Lăn rồi thì chạy theo muốn đứt hơi.', order: ['day', 'can', 'luat', 'cua', 'xem', 'batdau', 'thuatngu'],
      notes: { day: 'Khác nhau ở chỗ họ phải nhảy lên xe, và chiếc xe ấy không đợi ai.', can: 'Xe nặng hơn thì đẩy khổ hơn mà trôi nhanh hơn. Đời vẫn vậy.' } },
    { id: 'lai-xe', name: 'Tài xế đường đèo', icon: '🚛', intro: 'Mười sáu khúc cua, không phanh. Tôi muốn xem họ vào cua thế nào.', order: ['cua', 'xem', 'can', 'day', 'luat', 'batdau', 'thuatngu'],
      notes: { cua: 'Vào chậm ra nhanh thì tôi biết. Ở đây không có vào chậm, chỉ có vào đúng.', can: 'Chở nặng xuống đèo trôi nhanh thế nào, dân lái xe tải hiểu hơn ai hết.' } },
    { id: 'me', name: 'Người mẹ đi làm', icon: '👩‍🍼', intro: 'Bốn mươi mốt tuổi, ba đứa con, và một tấm vàng. Tôi đọc vì chuyện đó.', order: ['day', 'batdau', 'can', 'luat', 'xem', 'cua', 'thuatngu'],
      notes: { day: 'Người lái giỏi lên theo tuổi. Nghề của mình cũng có phần như thế.', batdau: 'Trên bục hôm ấy có hai người mẹ. Chị đứng thứ ba sinh con năm 2024.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '🔧', intro: 'Lực, ma sát, gió. Cho tôi xem đổi từng thứ một thì sao.', order: ['can', 'cua', 'day', 'xem', 'luat', 'batdau', 'thuatngu'],
      notes: { can: 'Phép thử sạch nhất trong bài: đổi đúng một biến.', cua: 'Bán kính nhỏ một nửa thì lực ngang gấp đôi. Tốc độ gấp đôi thì gấp bốn.' } }
  ],
  close: { title: 'Lời kết: trở lại lượt cuối', verb: 'xem', t: [
    '<p>Xem lại lượt thứ tư, và nhìn con số màu đỏ đếm ngược về không.' + C('bon', '▸ Lượt cuối') + '</p>',
    '<p>Ba bạc, hai đồng, rồi một vàng. “Tôi không biết nói sao cho hết điều này”, Meyers Taylor bảo. Nolte vài hôm sau thắng nội dung hai người. Xe lệch một thoáng không làm chị thành người lái dở.' + C('cham', '▸ Thử một cú quệt') + '</p>',
    '<p>Năm kỳ Olympic là mười sáu năm. Trong mười sáu năm ấy, khoảng cách giữa chị và tấm vàng có khi chỉ bằng một lần xe chạm thành. Nếu bạn đang làm một việc lâu rồi mà cứ về nhì, chuyện này không hứa gì với bạn cả. Nó chỉ cho biết rằng lượt cuối <b>vẫn là một lượt</b>.' + C('bon', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, chạy cả ba phép thử. Đẩy nhanh hơn 0,1 giây có bù được một cú quệt thành không?</p>',
    '<p>Bấm giờ 30 mét chạy tay không, rồi 30 mét đẩy một vật nặng có bánh trên nền phẳng. Bạn mất bao nhiêu phần trăm?</p>',
    '<p>Xem một lượt thi thật, chỉ nhìn đuôi xe. Đếm số lần đuôi văng, đoán xem mốc giờ kế tiếp xanh hay đỏ. Đúng mấy lần trên mười?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự trượt xe, thùng, phao xuống đường dốc có xe cộ hay có vật cản. Trò này gây tai nạn nặng ở xứ tuyết mỗi mùa đông.</li><li>Đẩy vật nặng: khởi động kỹ gân kheo và bắp chân, lưng thẳng. Đau nhói ở đùi sau thì dừng ngay.</li><li>Đi xe taxi lòng máng: không đi nếu đau cổ, đau lưng, bệnh tim, tăng huyết áp chưa ổn định, mang thai. Sau đó đau đầu, buồn nôn, lú lẫn thì đi khám.</li><li>Đứng xem: không thò tay, điện thoại qua thành đường trượt.</li></ul>',
  next: [
    ['Luge và skeleton', 'Cùng đường băng ấy, bỏ cái vỏ xe đi.'],
    ['Chạy 100 mét', 'Năm giây đầu của môn này, không có xe.'],
    ['Xe đạp lòng chảo', 'Cũng vách nghiêng, cũng đọc đường đi.']
  ]
};
window.GUIDE.deep = {
  cua: [
    ['Cơ chế: nặng gấp mấy lần?', '<div class="calc">lực ngang = v² ÷ (g × bán kính)<br>120 km/giờ = 33,3 m/giây, bán kính 35 m<br>33,3² ÷ (9,81 × 35) = 3,2 lần trọng lượng<br>cộng với sức nặng của chính mình: 3,4 lần</div><p>Bán kính 35 mét là số giả định. Tài liệu về các đường trượt nói lúc vào cua ở khoảng 129 km/giờ, người ta có thể chịu tới chừng <b>5 lần</b> trọng lượng.</p>'],
    ['Nghiên cứu: cái đầu ong ong', '<p>Dân trong nghề có từ riêng, “sled head”: nhức đầu, lơ mơ sau những ngày trượt nhiều lượt. Một bài tổng quan năm 2018 lọc 844 tài liệu, giữ lại <b>chín</b> bài. Chấn động não chiếm khoảng 13 – 15% số chấn thương ở các giải lớn, cao hơn khúc côn cầu hay trượt tuyết. Riêng “sled head” thì chỉ tìm được đúng <b>một</b> báo cáo, từ năm 1986, về tám người chơi luge.</p><p class="debate"><b>Phía lo ngại:</b> rung và lực đè lặp lại hàng trăm lượt có thể gây hại dù không ngã. <b>Phía thận trọng:</b> chưa ai biết đó là chấn động nhẹ hay chỉ là mỏi cổ, và chưa đo được ngưỡng nào là nguy hiểm. Tác giả bài tổng quan kết luận bằng một câu ngắn: cần nghiên cứu gấp.</p>']
  ]
};
window.GUIDE.deep.luat = [
  ['Số liệu: vàng ở Cortina 2026', '<table class="mini"><tr><th>Nội dung</th><th>Vàng</th><th>Hơn người thứ nhì</th></tr><tr><td>Nam hai người</td><td>Lochner, Fleischhauer (Đức)</td><td>1,34 giây</td></tr><tr><td>Nam bốn người</td><td>Đức</td><td>0,57 giây</td></tr><tr><td>Nữ hai người</td><td>Nolte, Levi (Đức)</td><td>0,53 giây</td></tr><tr><td>Nữ một người</td><td>Meyers Taylor (Mỹ)</td><td>0,04 giây</td></tr></table><p>Ở nội dung nam hai người, cả ba huy chương về tay Đức. Hơn 1,34 giây ở môn này là một vực sâu.</p>']
];
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Đức</b> đứng riêng một góc. Rồi tới Thụy Sĩ, Mỹ, Canada, Áo, Ý, Anh, Hàn Quốc.</p><p>Cả thế giới chỉ có chưa tới hai mươi đường trượt nhân tạo, nên ai có đường ở nhà thì lợi rất nhiều.</p>',
    '<p><b>Việt Nam</b> từng ở rất gần Olympic 2022. Đoan Trang mắc Covid đúng một ngày trước vòng loại ở Winterberg, nước Đức.</p><p>Bộ phim “Cool Runnings” kể về đội Jamaica năm 1988 là cửa vào dễ nhất cho cả nhà.</p>',
    '<p>St. Moritz, Thụy Sĩ, còn một đường trượt làm bằng <b>băng tự nhiên</b>, mỗi mùa đông đắp lại từ đầu bằng tuyết và nước. Đây là nơi môn này ra đời, cuối thế kỷ 19.</p>'
  ],
  events: [
    ['Vô địch thế giới', '15–28/2/2027', 'Lillehammer, Na Uy', 'kênh của IBSF, tùy bản quyền từng nước'],
    ['Cúp thế giới', 'cuối tháng 11 tới tháng 2', 'châu Âu, Bắc Mỹ, châu Á', 'kênh của IBSF'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Dãy Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
