/* Nội dung bài "Football kiểu Mỹ cho người mới: bốn lượt, mười yard" – khung ở js/guide.js, minh họa ở stage-bong-bau-duc.js
   Viết 22/12/2026. Luật rút gọn theo NFL; diễn biến Super Bowl LI là số thật. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-bau-duc-my-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: 3 – 28', t: [
    '<p>Houston, ngày 5/2/2017. Trận Super Bowl, tức chung kết cả mùa football Mỹ. Giữa hiệp ba, New England thua Atlanta <b>3 – 28</b>. Nhiều người đã tắt TV đi ngủ.</p><p>Chưa đầy một tiếng sau, New England thắng 34 – 28.' + C('sb', 'Xem điểm leo từng phút') + '</p>',
    '<p>Hai mươi lăm điểm là ít nhất bốn lần ghi điểm, mà trước đó chưa ai từng gỡ quá 10 điểm ở một Super Bowl. Cuối hiệp ba, các mô hình máy tính cho Atlanta 99,8% cơ hội thắng. Họ không ghi thêm điểm nào nữa.' + C('sb', 'Xem đường điểm') + '</p>',
    '<p>Đội dẫn 25 điểm chỉ cần chạy bóng cho hết giờ. Atlanta vẫn chuyền, bị quật, mất bóng, và đồng hồ dừng lại chờ đối phương. Muốn hiểu vì sao họ thua, phải hiểu cái giá của từng lựa chọn trong một lượt chơi.' + C('sb', 'Super Bowl LI') + C('chay', 'Thử chạy bóng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cờ người có tốc độ', t: [
    '<p>Mỗi pha chỉ dài khoảng <b>năm giây</b>, rồi tất cả dừng lại. Khoảng dừng ấy là lúc hai bên giấu bài, đoán bài. Người xem quen sẽ thích đoạn dừng không kém đoạn chạy.' + C('ngan', 'Gọi một lượt') + '</p>',
    '<p>Mười một người phải làm đúng mười một việc khác nhau trong cùng ba giây. Một đường chuyền đẹp là người ném thả bóng vào <b>khoảng trống</b>, nơi đồng đội chưa tới. Hai người tin nhau bằng số bước chân.' + C('dai', 'Chuyền dài') + '</p>',
    '<p>Đây là môn của chuyên môn hóa tới cực đoan: có người cả sự nghiệp chỉ đá bóng, có người chỉ giao bóng giữa hai chân. Ai đã đi làm trong một tổ chức lớn sẽ thấy quen: hầu hết mọi người làm phần việc không ai nhìn, và thành công được ghi tên người khác.</p>'
  ] },
  blocks: {
    luot: { title: 'Luật gốc: bốn lượt, mười yard', t: [
      '<p>Đội tấn công có <b>bốn lượt</b> để đưa bóng tiến <b>10 yard</b> (hơn 9 mét). Đủ thì được bốn lượt mới. Không đủ thì mất bóng.</p><p>Trên TV, vạch vàng là chỗ phải tới. Chữ “2 & 7” nghĩa là lượt hai, còn 7 yard.' + C('moi', 'Bắt đầu một đợt') + C('chay', 'Chạy') + '</p>',
      '<p>Mỗi lượt gọi là một <b>down</b>. Lượt đầu ăn 4 yard là ổn. Lượt ba còn xa là lúc cả sân biết bạn sẽ chuyền, nên khó nhất. Lượt bốn đa số đội đá bóng trả đi thay vì liều.' + C('bon', 'Lượt 4, còn 2 yard') + '</p>',
      '<p>Các đội tính bằng <b>điểm kỳ vọng</b>: đứng ở đâu, lượt mấy, còn mấy yard thì trung bình ghi được bao nhiêu. Từ khi có con số này, các đội NFL liều lượt bốn nhiều hơn hẳn so với mười năm trước.' + C('bon', 'Bạn chọn gì?') + C('punt', 'Đá trả bóng') + '</p>'
    ] },
    diem: { title: 'Ghi điểm', t: [
      '<ul><li><b>Touchdown</b>: mang hoặc bắt bóng trong vùng cuối sân, <b>6 điểm</b>.</li><li>Sau đó thử thêm: đá qua cột <b>1 điểm</b>, hoặc chơi một lượt lấy <b>2 điểm</b>.</li><li><b>Field goal</b>: đá bóng qua cột, <b>3 điểm</b>.</li></ul><p>' + C('gan', 'Sáu yard cuối') + C('cot', 'Đá cột') + '</p>',
      '<p>Vì vậy điểm số nhìn kỳ lạ: 7, 10, 17, 20, 28. Kém 8 điểm vẫn là “một lần ghi”: touchdown cộng 2. New England phải làm đúng hai lần 2 điểm mới gỡ hòa 28.' + C('sb', 'Xem hai lần 2 điểm') + '</p><p>Còn <b>safety</b>: quật người cầm bóng trong vùng cuối của chính họ, 2 điểm và được bóng.</p>',
      '<p>Đá cột tính khoảng cách từ chỗ đặt bóng, cộng thêm 17 yard so với vạch bắt đầu. Trong tầm 40 yard gần như chắc chắn vào, ngoài 55 yard là canh bạc. Trượt thì đối phương được bóng ngay tại chỗ đặt.' + C('cot', 'Đá thử') + '</p>'
    ] },
    goi: { title: 'Chạy hay chuyền', t: [
      '<p><b>Chạy</b>: ăn ít, chắc, đồng hồ vẫn trôi. <b>Chuyền ngắn</b>: bóng rơi thì không mất gì ngoài một lượt. <b>Chuyền dài</b>: ăn nhiều, nhưng dễ bị quật hoặc bị cướp.' + C('chay', 'Chạy') + C('ngan', 'Ngắn') + C('dai', 'Dài') + '</p>',
      '<p>Không cách nào tốt mãi. Chạy ba lượt liền thì hậu vệ dồn lên, và lượt thứ tư chuyền qua đầu họ sẽ trúng. Người gọi bài giỏi là người <b>không đoán được</b>.' + C('dai', 'Chuyền qua đầu') + C('cuop', 'Bị cướp bóng') + '</p>',
      '<p>Trung bình ở NFL, một lượt chuyền ăn nhiều yard hơn một lượt chạy khá rõ. Vậy sao còn chạy? Vì để ăn đồng hồ, để chắc ăn ở một hai yard cuối, và để hậu vệ không dám chỉ lo đường chuyền. Đúng chỗ Atlanta sai: đang dẫn mà không ăn đồng hồ.' + C('sb', 'Hiệp bốn của Atlanta') + '</p>'
    ] },
    nguoi: { title: 'Ai là ai trên sân', t: [
      '<ul><li><b>Quarterback</b>: người cầm trịch, nhận bóng rồi ném hoặc trao.</li><li><b>Hàng công</b>: năm người to nhất, chắn cho quarterback.</li><li><b>Người bắt</b> và <b>người chạy</b>: mang bóng đi.</li></ul><p>Bên phòng ngự làm ngược lại từng việc ấy.' + C('moi', 'Xem đội hình') + '</p>',
      '<p>Mỗi đội có ba nhóm: tấn công, phòng ngự, đá bóng, mỗi nhóm 11 người riêng. Đổi bóng là cả nhóm chạy ra, nhóm khác chạy vào. Đội NFL đăng ký 53 người vì thế.</p><p>Trong trận 2017, Tom Brady ném 62 lần, trúng 43, được 466 yard; James White bắt 14 lần và ghi 20 điểm.</p>',
      '<p>Hậu vệ có hai kiểu gác: <b>theo người</b> hoặc <b>theo vùng</b>. Trước khi giao bóng, cho một người chạy ngang: hậu vệ chạy theo là gác người, đứng yên là gác vùng. Người xem ở nhà cũng làm được trò đọc bài này.' + C('ngan', 'Thử một lượt') + '</p>'
    ] },
    gio: { title: 'Đồng hồ là đối thủ thứ hai', t: [
      '<p>Bốn hiệp, mỗi hiệp <b>15 phút</b>, nhưng trận dài hơn ba tiếng, vì đồng hồ dừng nhiều lần: khi bóng rơi, khi ra biên, khi hội ý.</p><p>Đội dẫn điểm muốn đồng hồ chạy. Đội thua muốn nó dừng.' + C('ngan', 'Bóng rơi, đồng hồ dừng') + '</p>',
      '<p>Mỗi đội có ba lần hội ý mỗi nửa trận. Hai phút cuối là một trận đấu riêng: ném ra biên để dừng giờ, đập bóng xuống đất, xếp hàng không bàn bạc.' + C('sb', 'Xem hiệp bốn') + '</p>',
      '<p>Giữa hai lượt, đội cầm bóng được tới 40 giây. Một đội dẫn điểm, chạy bóng ba lượt mà đối phương hết hội ý, có thể đốt hơn hai phút. Atlanta có nhiều lần bắt đầu lượt chơi khi đồng hồ 40 giây vẫn còn hơn chục giây.</p>'
    ] },
    antoan: { title: 'Va chạm, chấn động não và lối đi khác', t: [
      '<p>Đây là môn va chạm nặng. Người mới, trẻ em, và đa số chúng ta nên bắt đầu bằng <b>flag football</b>: không quật ngã, chỉ giật dải cờ đeo ở hông.</p><ul><li>5 đấu 5, sân nhỏ, bóng mềm.</li><li>Nam nữ chơi chung được.</li><li>Không cần giáp mũ.</li></ul><p>' + C('ngan', 'Chuyền ngắn, bài học đầu tiên') + '</p>',
      '<p>Flag football sẽ vào <b>Olympic Los Angeles 2028</b>: 5 người, sân 50 × 25 yard cộng hai vùng cuối 10 yard, bốn lượt, cấm va chạm.</p><p>Nếu chơi bản có va chạm: mũ vừa đầu, học quật bằng <b>vai</b>, đầu ngẩng, không bao giờ húc bằng đỉnh đầu. Nghi chấn động não là ra sân.</p>',
      '<p>Mũ bảo hiểm ngăn vỡ sọ, không ngăn được não lắc bên trong. Nghiên cứu năm 2017 trên JAMA tìm thấy tổn thương CTE ở 110 trong 111 bộ não hiến tặng của cựu cầu thủ NFL. Con số ấy đến từ mẫu do gia đình hiến vì nghi có bệnh, nên <b>không</b> có nghĩa 99% cầu thủ bị. Nhưng nguy cơ tăng theo số năm chơi là điều nhiều nghiên cứu cùng chỉ ra.' + C('chay', 'Nhìn chỗ va chạm') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Down</b>: một lượt chơi.</li><li><b>Touchdown</b>: 6 điểm.</li><li><b>Field goal</b>: đá cột 3 điểm.</li><li><b>Yard</b>: 0,91 mét.</li></ul>',
      '<ul><li><b>Sack</b>: quarterback bị quật trước khi ném.</li><li><b>Interception</b>: chuyền bị đối phương bắt.</li><li><b>Fumble</b>: làm rơi bóng, ai nhặt được thì được.</li><li><b>Punt</b>: đá trả bóng thật xa.</li></ul><p>' + C('cuop', 'Interception') + C('punt', 'Punt') + '</p>',
      '<ul><li><b>Red zone</b>: 20 yard cuối.</li><li><b>Blitz</b>: dồn thêm người lao vào quarterback.</li><li><b>Play-action</b>: giả vờ trao bóng rồi chuyền.</li><li><b>CTE</b>: bệnh não mạn tính liên quan va đập lặp lại.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Chạy năm giây, nghỉ bốn mươi giây. Tôi đang xem cái gì vậy?', order: ['luot', 'diem', 'goi', 'gio', 'nguoi', 'antoan', 'thuatngu'],
      notes: { luot: 'Chỉ nhìn hai con số trên góc màn hình: lượt mấy, còn mấy yard. Mọi thứ khác học sau.', goi: 'Trước mỗi lượt, đoán to “chạy” hay “chuyền”. Đúng quá nửa là bạn đã hiểu trận đấu.' } },
    { id: 'goi-bai', name: 'Người gọi bài', icon: '🎧', intro: 'Tôi có 25 giây để chọn một trong hai trăm bài.', order: ['goi', 'luot', 'gio', 'nguoi', 'diem', 'antoan', 'thuatngu'],
      notes: { goi: 'Bài hay nhất là bài trông giống hệt bài trước cho tới bước thứ ba.', gio: 'Dẫn hai lần ghi điểm trở lên thì đồng hồ là đồng đội. Đừng gọi bài khiến nó dừng.' } },
    { id: 'hang-cong', name: 'Người chắn hàng công', icon: '🧱', intro: 'Tên tôi chỉ được nhắc khi tôi làm sai.', order: ['nguoi', 'goi', 'antoan', 'luot', 'diem', 'gio', 'thuatngu'],
      notes: { nguoi: 'Xem một hiệp mà chỉ nhìn năm người chúng tôi. Bạn sẽ biết kết quả lượt chơi trước cả người xem bóng.', antoan: 'Va chạm nhỏ lặp lại mỗi lượt đáng lo không kém cú quật lên TV.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con xem phim Mỹ rồi đòi chơi. Tôi thấy họ húc nhau mà rùng mình.', order: ['antoan', 'luot', 'nguoi', 'diem', 'goi', 'gio', 'thuatngu'],
      notes: { antoan: 'Flag football cho con đủ thứ con thích ở môn này: chạy, ném, bày mưu. Bỏ lại phần húc đầu.', luot: 'Vẽ sân bằng phấn, bốn lượt, mười bước chân. Chiều cuối tuần là chơi được.' } },
    { id: 'thong-ke', name: 'Người mê con số', icon: '📈', intro: 'Mô hình bảo 99,8%. Tôi muốn biết 0,2% kia trông ra sao.', order: ['luot', 'gio', 'diem', 'goi', 'nguoi', 'antoan', 'thuatngu'],
      notes: { luot: 'Lượt 4 còn 2 yard ở giữa sân: đa số mô hình bảo liều. Đa số huấn luyện viên từng bảo đá.', diem: '99,8% nghĩa là 500 trận như thế có một trận lật. Chúng ta nhớ đúng trận đó.' } }
  ],
  close: { title: 'Lời kết: trở lại Houston', verb: 'xem', t: [
    '<p>Khi còn hơn hai phút, Julian Edelman bắt một quả bóng đã bật khỏi tay hậu vệ, cách mặt cỏ vài phân, giữa ba người cùng lao vào. Có những thứ không gọi bài trước được.' + C('sb', '▸ Xem lại 3 – 28') + '</p>',
    '<p>Bây giờ nhìn đường cam nằm ngang suốt hiệp bốn, bạn đọc được nó: mỗi lần chuyền hỏng là đồng hồ dừng, mỗi lần bị quật là lùi xa cột.' + C('sb', '▸ Nhìn đường cam') + '</p>',
    '<p>Bài học của Atlanta không phải là “đừng chủ quan”. Họ tiếp tục làm đúng cái đã giúp họ dẫn 25 điểm, trong khi bài toán đã đổi. Đổi mục tiêu khi tình thế đổi, đó là phần khó nhất của người cầm lái.' + C('sb', '▸ Hiệp bốn') + C('chay', '▸ Thử ăn đồng hồ') + '</p>'
  ], challenge: [
    '<p>Trên sân minh họa, thử ghi touchdown từ vạch 30 chỉ bằng “Chạy”. Mất bao nhiêu lượt?</p>',
    '<p>Xem một hiệp, đoán chạy hay chuyền trước mỗi lượt và ghi tỉ lệ đúng ở lượt 1, lượt 3.</p>',
    '<p>Ghi mười lần lượt 4 trong một trận: đội chọn gì, còn mấy yard, đứng ở đâu. Bạn có chọn khác không?</p>'
  ] },
  warn: '<p><b>Chấn động não: luật của người lớn</b></p><ul><li>Va đầu xong mà choáng, lơ mơ, nhức đầu, buồn nôn, nói lẫn, dù chỉ một dấu hiệu: <b>ra sân, không chơi lại trong ngày</b>.</li><li>Nôn nhiều lần, ngủ gà, co giật, yếu một bên, hai đồng tử không đều: gọi 115.</li><li>Nghi chấn thương cổ: không di chuyển, không tháo mũ, chờ cấp cứu.</li></ul>',
  next: [
    ['Flag football cho lớp học', 'Mười đứa trẻ, một quả bóng, hai dải vải.'],
    ['Bóng bầu dục Anh (rugby) khác gì?', 'Không mũ, không ném tới trước, không dừng.'],
    ['Đọc hàng thủ trong ba giây', 'Gác người hay gác vùng, nhìn vào đâu.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Cơ chế: vì sao 25 điểm cần đúng hai lần “2 điểm”', '<div class="calc">Thiếu 25 điểm. Mỗi touchdown + 1 điểm = 7. Mỗi touchdown + 2 điểm = 8.<br>New England: touchdown 6 (đá thêm trượt) → 9 – 28.<br>Đá cột 3 → 12 – 28, còn thiếu 16 = 8 + 8.<br>Hai touchdown, cả hai lần lấy 2 điểm → 28 – 28.</div><p>Mỗi lần lấy 2 điểm thành công khoảng một nửa. Hai lần liên tiếp chỉ khoảng một phần tư.</p>'],
    ['Số liệu: các mốc của Super Bowl LI', '<table class="mini"><tr><th>Thời điểm</th><th>New England</th><th>Atlanta</th></tr><tr><td>Hết hiệp 2</td><td>3</td><td>21</td></tr><tr><td>Giữa hiệp 3</td><td>3</td><td>28</td></tr><tr><td>Hết hiệp 3</td><td>9</td><td>28</td></tr><tr><td>Hết hiệp 4</td><td>28</td><td>28</td></tr><tr><td>Hiệp phụ</td><td>34</td><td>28</td></tr></table>']
  ],
  luot: [
    ['Lịch sử: vì sao phải có bốn lượt', '<p>Cuối thế kỷ 19, football Mỹ tách ra từ rugby. Có trận một đội ôm bóng cả hiệp, không ai làm gì được. Walter Camp ở đại học Yale đề nghị: đi không đủ yard sau số lượt nhất định thì phải nhả bóng. Ban đầu là ba lượt cho 5 yard, tới 1912 thành bốn lượt cho 10 yard như bây giờ. Đường chuyền về phía trước được cho phép từ 1906, một phần để giảm số người chết vì chồng đống lên nhau.</p>']
  ],
  antoan: [
    ['Tranh luận: có nên cho trẻ chơi bản va chạm?', '<p class="debate"><b>Phía cho chơi:</b> học quật đúng cách từ nhỏ với người cùng cỡ an toàn hơn học muộn; môn này kéo nhiều em khỏi đường phố. <b>Phía lùi lại:</b> não trẻ đang phát triển, số cú va tích lũy theo năm, nên chơi flag tới tuổi cấp ba. Nhiều bang và câu lạc bộ ở Mỹ đang nghiêng dần về phía sau.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đây là môn số một ở <b>Mỹ</b>: Super Bowl mỗi năm có hơn một trăm triệu người Mỹ xem. Ngoài ra có Canada (luật hơi khác), Mexico, Đức, Nhật Bản.</p><p>Ở <b>Việt Nam</b> có cộng đồng flag football tại TP.HCM, chơi từ năm 2020, nhận người mới, không cần biết trước luật.</p>',
    '<p>NFL có 32 đội, mùa giải từ tháng 9 tới tháng 1, chỉ 17 trận mỗi đội, nên trận nào cũng quan trọng. Football đại học chơi thứ Bảy, có sân hơn một trăm nghìn chỗ. Giờ Việt Nam: đa số trận NFL rơi vào rạng sáng và sáng thứ Hai.</p>',
    '<p>NFL dùng chung trần lương, đội yếu được chọn cầu thủ trẻ trước, và chia đều tiền bản quyền. Vì thế ít có đội thống trị lâu, trừ một ngoại lệ hai mươi năm tên là New England. Flag football là cách môn này đi ra thế giới, và Olympic 2028 là lần thử lớn nhất.</p>'
  ],
  events: [
    ['Super Bowl LXI', '14/2/2027 (sáng 15/2 giờ Việt Nam)', 'Inglewood, California', 'đài có bản quyền tại Việt Nam; nền tảng trực tuyến của NFL'],
    ['Mùa giải NFL 2027', 'tháng 9/2027 – tháng 1/2028', 'Mỹ, có vài trận ở nước ngoài', 'nền tảng của NFL; đoạn hay trên kênh YouTube “NFL”'],
    ['Football đại học', 'thứ Bảy, tháng 8 – tháng 12', 'Mỹ', 'đoạn hay trên YouTube'],
    ['Flag football Olympic', 'tháng 7/2028', 'Los Angeles', 'kênh YouTube “Olympics”; đài có bản quyền'],
    ['Flag football ở TP.HCM', 'theo mùa', 'Việt Nam', 'tìm “Vietnam Flag Football League” để đến xem hoặc chơi thử']
  ]
};
})();
