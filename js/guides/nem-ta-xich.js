/* Nội dung bài "Ném tạ xích cho người mới: ôm quả tạ mà xoay" – khung ở js/guide.js, minh họa ở stage-nem-ta-xich.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nem-ta-xich-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: đêm bốn người qua tám mươi hai mét', t: [
    '<p>Tokyo, 16/9/2025, chung kết giải vô địch thế giới. Merlin Hummel ném 82,77 mét, xa nhất đời anh. Ở hầu hết các năm, thế là vô địch. Đêm ấy Ethan Katzberg, 23 tuổi, ném <b>84,70</b>.' + C('tokyo', 'Xem các quả tạ') + '</p>',
    '<p>Bốn người qua 82 mét trong một chung kết, chuyện chưa từng có. Người thứ tư, Mykhaylo Kokhan, ném 82,02 mà ra về tay trắng.' + C('tokyo', 'Bốn người') + '</p>',
    '<p>Vậy mà vẫn chưa ai tới gần con số 86,74 của Yuriy Sedykh, lập từ năm 1986. Bài này xem vì sao một quả tạ buộc dây bay xa hơn tám chục mét, và vì sao kỷ lục ấy đứng lâu thế.' + C('v4', 'Bốn vòng xoay') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai vật ôm nhau mà xoay', t: [
    '<p>Nắm tay một đứa trẻ rồi xoay tròn, bạn phải <b>ngả ra sau</b> để nó khỏi kéo bạn đi. Ném tạ xích là đúng trò ấy, với một đứa trẻ bằng sắt nặng hơn bảy ký.' + C('v4', 'Xem từ trên xuống') + '</p>',
    '<p>Vòng đầu thong thả. Vòng hai nhanh hơn. Vòng cuối chân gần như không kịp chạm đất. Rồi hai tay mở ra, và cả sân nín thở nghe quả tạ rơi.' + C('v3', 'Ba vòng') + '</p>',
    '<p>Người giỏi trông không như đang ném, mà như đang <b>được</b> quả tạ kéo đi và thong thả đi theo. Sức mạnh để giữ, còn tốc độ thì đến từ nhịp.' + C('dung', 'Buông đúng lúc') + '</p>'
  ] },
  blocks: {
    ten: { title: 'Tạ xích, búa: tên gọi', t: [
      '<p>Tiếng Anh gọi là <b>hammer</b>, cái búa. Sách Việt Nam gọi là <b>ném tạ xích</b> hay ném búa. Dụng cụ gồm quả tạ sắt, sợi dây thép và tay cầm. Không phải xích, cũng chẳng phải búa.' + C('v4', 'Nhìn dụng cụ') + '</p>',
      '<p>Quả tạ nặng <b>7,26 kg</b> cho nam, 4 kg cho nữ, đúng bằng môn đẩy tạ. Cả dây dài chừng 1,2 mét. Cùng một khối sắt: đẩy được 23 mét, buộc dây xoay thì được 86.</p>',
      '<p>Tên “búa” có từ thời người Scotland, Ireland ném búa thợ rèn ở hội làng. Truyền thuyết Ireland kể anh hùng Cú Chulainn từng ném cả bánh xe ở hội Tailteann. Chuyện ấy là truyền thuyết, còn cái búa cán gỗ thì có thật tới thế kỷ 19.</p>'
    ] },
    xoay: { title: 'Ba vòng hay bốn vòng', t: [
      '<p>Vung tạ qua đầu hai, ba lần lấy trớn. Rồi xoay cả người <b>ba hoặc bốn vòng</b>, mỗi vòng nhanh hơn vòng trước, và buông.' + C('v3', 'Ba vòng') + C('v4', 'Bốn vòng') + '</p>',
      '<p>Chân trái xoay từ gót sang mũi, không rời sân. Chân phải nhấc lên đặt xuống. Khi <b>cả hai chân chạm đất</b> thì quả tạ mới được kéo nhanh thêm, nên ai đặt chân phải xuống sớm là người ấy lời.</p>',
      '<p>Thêm vòng thì thêm tốc độ, nhưng thêm cả chỗ để sai. Sedykh lập kỷ lục thế giới chỉ với <b>ba vòng</b>, khi nhiều đối thủ đã xoay bốn. Lực kéo lên hai tay ở vòng cuối bằng vài người treo vào.' + C('v3', 'Bảng lực kéo') + '</p>'
    ] },
    luat: { title: 'Luật: cái lồng cao mười mét', t: [
      '<ul><li>Vòng ném 2,135 m, bằng vòng đẩy tạ, không có bục.</li><li>Phải buông cho tạ rơi trong hình quạt.' + C('som', 'Buông sớm') + C('muon', 'Buông muộn') + '</li><li>Được đeo găng tay.</li></ul>',
      '<p>Lồng lưới quanh vòng ném cao tới <b>mười mét</b> ở phía trước, có hai cánh cửa đóng mở. Tạ chạm lưới rồi vẫn rơi vào hình quạt thì vẫn tính, miễn không phạm lỗi khác.' + C('som', 'Lưới đỡ') + '</p>',
      '<p>Hình quạt từng rộng tới 90 độ, rồi hẹp dần còn 34,92. Mỗi lần hẹp là một lần có người suýt bị thương. Đứt dây giữa chừng không tính là hỏng: người ném được ném lại.' + C('dung', 'Cửa mở') + '</p>'
    ] },
    kyluc: { title: 'Con số đứng từ năm 1986', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam, 7,26 kg</td><td>86,74 m</td><td>58,79 m</td></tr><tr><td>Nữ, 4 kg</td><td>82,98 m</td><td>*</td></tr></table><p>* Lê Thị Thu Ngân ném 50,44 m, kỷ lục Đại hội Thể thao toàn quốc 2026.</p>',
      '<p>58,79 mét là kỷ lục quốc gia mới tinh của <b>Đinh Thành Nhân</b>, 20 tuổi, đoàn Vĩnh Long, lập ở sân Thống Nhất cuối tháng 11/2026. Kỷ lục cũ 58,73 mét: hơn đúng sáu xăng-ti-mét.</p>',
      '<p>Kỷ lục nữ của Anita Włodarczyk, Ba Lan, lập năm 2016. Cô là người phụ nữ duy nhất từng qua 82 mét. Còn 86,74 của Sedykh thì gắn với thời Liên Xô và những nghi vấn không khép lại được, xem phần sâu hơn.' + C('tokyo', 'So với hôm nay') + '</p>'
    ] },
    thu: { title: 'Muốn thử: tìm người dạy trước', t: [
      '<p>Môn này <b>không tự học</b>. Nhưng cảm giác xoay thì thử được: cầm dây buộc một quả bóng nhẹ trong túi lưới, đứng giữa bãi cỏ trống, xoay chậm một vòng rồi buông.' + C('dung', 'Buông lúc nào') + '</p>',
      '<ul><li>Tay thẳng, vai thả lỏng, ngồi xuống như ngồi ghế.</li><li>Đừng dùng tay kéo. Để bóng kéo tay.</li><li>Xoay chân không: gót, mũi, gót, mũi. Hết chóng mặt mới thêm vòng.</li></ul>',
      '<p>Chóng mặt sẽ bớt sau vài tuần, não quen dần với tín hiệu từ tai trong. Câu lạc bộ thường bắt đầu bằng tạ 2 – 3 kg dây ngắn, trong lồng lưới, có thầy đứng sau.' + C('som', 'Vì sao cần lồng') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Tay cầm</b>: khung thép tam giác ở đầu dây.</li><li><b>Lồng</b>: lưới cao quanh vòng ném.</li></ul>',
      '<ul><li><b>Vung trớn</b>: hai, ba vòng tạ qua đầu lúc chân đứng yên.</li><li><b>Hai chân chạm</b> và <b>một chân chạm</b>: hai nửa của mỗi vòng xoay.</li></ul>',
      '<ul><li><b>Điểm thấp, điểm cao</b>: mặt phẳng quỹ đạo nghiêng nên tạ lên xuống mỗi vòng.</li><li><b>Tiếp tuyến</b>: đường thẳng tạ đi theo khi được buông.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Sao ném xong ai cũng hét?', order: ['xoay', 'ten', 'luat', 'kyluc', 'thu', 'thuatngu'],
      notes: { xoay: 'Hét để dồn hơi, và vì tới lúc ấy họ hết cách tác động vào quả tạ rồi.', luat: 'Đừng ngồi thẳng cửa lồng. Người biết chọn chỗ chéo phía sau.' } },
    { id: 'vu-cong', name: 'Người từng học múa', icon: '🩰', intro: 'Xoay thì tôi biết. Xoay mà có người kéo thì chưa.', order: ['xoay', 'thu', 'ten', 'kyluc', 'luat', 'thuatngu'],
      notes: { xoay: 'Múa thì tìm một điểm để nhìn cho khỏi chóng mặt. Ở đây điểm nhìn là quả tạ.', thu: 'Trục xoay không nằm trong người bạn. Nó nằm đâu đó giữa bạn và quả tạ.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🔨', intro: 'Hai bàn tay tôi không bao giờ mềm lại được nữa.', order: ['xoay', 'luat', 'kyluc', 'ten', 'thu', 'thuatngu'],
      notes: { luat: 'Găng chỉ một tay, hở đầu ngón. Chai tay là chuyện của tay kia.', kyluc: 'Tám mươi mét là lúc bạn thôi nghĩ mình mạnh và bắt đầu nghĩ mình nhịp nhàng.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi dạy bằng chổi trước, tạ sau.', order: ['thu', 'xoay', 'luat', 'ten', 'kyluc', 'thuatngu'],
      notes: { thu: 'Cầm cây chổi xoay mười vòng thẳng một đường kẻ. Được thì tôi mới mở lồng.', xoay: 'Người mới kéo tạ bằng tay. Tôi bảo: đừng giúp nó, nó tự biết đường.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Máy ly tâm chạy bằng cơm.', order: ['xoay', 'kyluc', 'ten', 'luat', 'thu', 'thuatngu'],
      notes: { xoay: 'Tốc độ gấp đôi thì lực kéo gấp bốn. Đó là lý do vòng cuối nguy hiểm nhất cho cái lưng.', kyluc: 'Không khí lấy của quả tạ ba, bốn mét. Người ta hay quên vì nó tròn và nặng.' } }
  ],
  close: { title: 'Lời kết: trở lại Tokyo', verb: 'xem', t: [
    '<p>Katzberg vô địch thế giới lần đầu năm 21 tuổi, vô địch Olympic năm 22, rồi có đêm Tokyo này. Anh cao và gầy hơn hầu hết đối thủ.' + C('tokyo', '▸ Xem lại đêm Tokyo') + '</p>',
    '<p>Hai mét còn thiếu để tới 86,74 chỉ bằng chừng một phần ba mét trên giây lúc buông tay.' + C('v4', '▸ Bốn vòng') + C('tokyo', '▸ Hai mét còn thiếu') + '</p>',
    '<p>Kỷ lục ấy có thể sẽ đổ, có thể không. Trong lúc chờ, ở Vĩnh Long có một chàng trai hai mươi tuổi vừa thêm sáu xăng-ti-mét vào sổ của Việt Nam. Môn nào cũng sống nhờ những xăng-ti-mét như vậy.' + C('dung', '▸ Buông tay') + '</p>'
  ], challenge: [
    '<p>Buộc quả bóng nhẹ vào dây một mét, xoay trên đầu rồi buông, cố cho nó bay đúng hướng một gốc cây. Mấy lần thì trúng hướng?</p>',
    '<p>Bấm giờ từng vòng xoay của một người ném trong video quay chậm. Vòng cuối ngắn hơn vòng đầu bao nhiêu?</p>',
    '<p>Lấy bảng lực kéo trong minh họa. Nếu dây dài thêm 10 cm mà vẫn cùng nhịp xoay, tốc độ và lực kéo đổi ra sao?</p>'
  ] },
  warn: '<p><b>Trước khi nghĩ tới việc ném</b></p><ul><li>Tạ xích chỉ ném <b>trong lồng lưới</b>, có huấn luyện viên. Không ném ở sân trường, công viên.</li><li>Kiểm tra dây, móc, tay cầm trước mỗi lượt.</li><li>Người xem đứng ngoài khu cấm, mắt không rời quả tạ.</li><li>Tai nạn do tạ: gọi 115 ngay, không kéo nạn nhân dậy.</li></ul>',
  next: [
    ['Đẩy tạ', 'Cùng quả tạ, bỏ sợi dây.'],
    ['Ném đĩa', 'Xoay một vòng rưỡi, và nhờ gió.'],
    ['Ba lê', 'Xoay mà không ai kéo.']
  ]
};
window.GUIDE.deep = {
  xoay: [
    ['Cơ chế: ai kéo ai', '<div class="calc">Lực kéo = khối lượng × tốc độ² : bán kính.<br>7,26 kg × 29 m/s × 29 m/s : 1,8 m ≈ 3.400 N.<br>Bằng sức nặng của chừng 345 kg, dồn lên hai bàn tay.</div><p>Bán kính ở đây tính tới trục xoay chung của người và tạ, lấy tròn. Dapena và Feltner (1989) phân tích phim quay người ném tạ xích và chỉ ra tốc độ quả tạ lên xuống trong mỗi vòng, một phần do trọng lực, một phần do trục xoay di chuyển. <a href="https://doi.org/10.1016/0021-9290(89)90008-0" rel="noopener">Bài gốc</a>.</p>'],
    ['Số liệu: không khí lấy mất bao nhiêu', '<p>Dapena và cộng sự (J Sports Sci, 2003) tính rằng sức cản không khí lấy của quả tạ nam khoảng 3 mét, quả tạ nữ khoảng 4 mét. Tạ nữ nhẹ hơn nên thiệt hơn. <a href="https://doi.org/10.1080/0264041031000070921" rel="noopener">Bài gốc</a>.</p>']
  ],
  kyluc: [
    ['Tranh luận: con số của Sedykh', '<p class="debate"><b>Phía ngờ:</b> Grigory Rodchenkov, người từng điều hành phòng xét nghiệm Moskva, viết trong sách năm 2020 rằng Sedykh dùng thuốc nặng. Bốn mươi năm người ta tập khoa học hơn mà không ai tới gần. <b>Phía tin:</b> Sedykh luôn phủ nhận, chưa từng bị xét nghiệm dương tính; ông và thầy Bondarchuk có kỹ thuật ba vòng mà tới nay vẫn được đem ra dạy. Cả hai điều có thể cùng đúng.</p>']
  ],
  ten: [
    ['Lịch sử: từ búa thợ rèn tới dây thép', '<p>Olympic có ném tạ xích từ năm 1900. Người Mỹ gốc Ireland thắng gần hết những kỳ đầu, nhiều người là cảnh sát New York. Nữ phải đợi đúng một trăm năm, tới Sydney 2000.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh lâu đời: <b>Ba Lan, Hungary</b>, các nước Liên Xô cũ. Mới nổi: <b>Canada</b>, vô địch Olympic Paris cả nam lẫn nữ. Ở <b>Việt Nam</b> số người tập còn ít, nhưng kỷ lục đang nhích.</p>',
    '<p>Tạ xích không nằm trong chương trình chính của nhiều chặng Diamond League, vì lồng lưới to và cỏ sân bóng thì đắt. Muốn xem đều thì tìm loạt giải <b>Hammer Throw</b> của World Athletics Continental Tour.</p>',
    '<p>Ở Ba Lan, một buổi ném tạ xích có thể kín khán đài. Cả một thế hệ lớn lên với Włodarczyk và Fajdek trên ti vi. Môn khó xem hay dễ xem, hóa ra phần lớn là chuyện có người nhà mình trong đó hay không.</p>'
  ],
  events: [
    ['Continental Tour, loạt giải ném tạ xích', 'mùa hè 2027', 'chủ yếu châu Âu', 'trang World Athletics; kênh YouTube của giải'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân, ngồi chéo sau lồng'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
