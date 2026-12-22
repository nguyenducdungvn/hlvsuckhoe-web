/* Nội dung bài "Netball cho người mới" – khung ở js/guide.js, minh họa ở stage-netball.js
   Viết 22/12/2026. Chung kết Glasgow 2026 theo Silver Ferns; luật và lịch sử theo Wikipedia; World Cup 2027 theo World Netball, Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'netball-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mười sáu năm', t: [
    '<p>Glasgow, 3/8/2026. New Zealand gặp Jamaica ở chung kết <b>netball</b> Đại hội Khối Thịnh vượng chung. Hết hiệp ba, New Zealand hơn năm bàn. Ở môn này, năm bàn có thể bay mất trong ba phút.</p><p>Hết trận: <b>56 – 48</b>. Lần cuối họ có tấm vàng này là 16 năm trước.' + C('glasgow', 'Xem bốn hiệp') + '</p>',
    '<p>Đội phó Kate Heffernan nói: “Tôi không tin nổi. Tôi tự hào quá.” Georgia, chị em ruột của cô, cũng ở trên sân.</p><p>Hơn 20 triệu người chơi netball ở hơn 80 nước. Ở Việt Nam, hầu như chưa ai chơi. Nó giống bóng rổ, mà không có bảng, không dẫn bóng, không chạy khi cầm bóng.</p>',
    '<p>Và nó sinh ra từ một <b>lần đọc nhầm</b>. Cuối thế kỷ 19, một cô giáo Mỹ nhìn bản vẽ sân bóng rổ, thấy mấy đường kẻ gợi ý chỗ đứng, và hiểu thành vạch cấm. Mỗi người chỉ được ở trong ô của mình. Cái nhầm ấy đẹp tới mức người ta giữ lại hơn một trăm năm.' + C('c-giua', 'Ô của người trung tâm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: quả bóng không được chờ', t: [
    '<p>Cầm bóng <b>ba giây</b> là phải buông. Không được chạy với bóng. Vậy nên người chạy là sáu người còn lại.' + C('bagiay', 'Xem') + '</p>',
    '<p>Bóng gần như không bao giờ chạm đất. Từ đầu sân tới vòng ném chừng bốn, năm đường chuyền, mỗi đường chưa tới một giây.</p>',
    '<p>Ở nhiều môn, một ngôi sao có thể tự mình đi hết sân. Ở đây thì không thể, vì luật không cho. Người giỏi nhất đội cũng phải trao bóng đi sau ba giây. Tôi không biết môn nào nói về sự tin cậy rõ hơn thế.' + C('chuyen', 'Một pha lên bóng') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: bốn điều không', t: [
      '<ul><li><b>Không giữ</b> quá ba giây.' + C('bagiay', 'Xem') + '</li><li><b>Không dẫn</b>, không chạy khi cầm bóng.' + C('motbuoc', 'Xem') + '</li><li><b>Không áp sát</b> dưới 90 phân khi người ta đang cầm bóng.' + C('chinmuoi', 'Xem') + '</li><li><b>Không ra khỏi ô</b> của mình.' + C('c-giua', 'Xem ô') + '</li></ul>',
      '<p>Trận bốn hiệp, mỗi hiệp 15 phút. Mỗi quả vào rổ là một bàn, chỉ hai người của mỗi đội được ném.</p><p>Luật bước chân: bắt bóng bằng chân nào chạm đất trước thì chân ấy là chân trụ. Nhấc lên được, nhưng phải buông bóng trước khi nó chạm đất lại.</p>',
      '<p>Lỗi chạm người và lỗi áp sát bị phạt bằng quả phạt tại chỗ, và người phạm lỗi phải <b>đứng sang bên cạnh, không được tham gia</b> cho tới khi bóng rời tay. Trong vài giây ấy đội kia thừa một người. Người phòng ngự giỏi vì vậy học cách thua một chút không gian để khỏi mất cả thân mình.</p>'
    ] },
    baynguoi: { title: 'Bảy người, bảy cái áo có chữ', t: [
      '<p>Mỗi người đeo yếm ghi vị trí. Bấm thử để thấy ô của từng người:</p><ul><li><b>GS</b>, <b>GA</b>: hai người được ném.' + C('gs', 'GS') + C('ga', 'GA') + '</li><li><b>WA</b>, <b>C</b>, <b>WD</b>: nối bóng.' + C('wa', 'WA') + C('c-giua', 'C') + C('wd', 'WD') + '</li><li><b>GD</b>, <b>GK</b>: giữ rổ.' + C('gd', 'GD') + C('gk', 'GK') + '</li></ul>',
      '<p><b>C</b> đi được nhiều nhất: cả sân, trừ hai vòng ném. <b>GS</b> và <b>GK</b> chỉ có một phần ba sân, nhưng đó là phần ba nóng nhất.</p>',
      '<p>Vì mỗi người kèm đúng một người đối diện, trận đấu là bảy cuộc đấu tay đôi chồng lên nhau. Huấn luyện viên đổi hai người đổi yếm cho nhau có thể lật cả trận: ở Glasgow, New Zealand đưa một người trung tâm xuống đá WD, và đưa đội phó vào giữa.</p>'
    ] },
    nem: { title: 'Ném: không có bảng để nhờ', t: [
      '<p>Cột cao 3,05 mét, vành rộng 38 phân, <b>không có bảng</b> phía sau. Bóng phải rơi từ trên xuống.' + C('vongcao', 'Vòng cao') + C('vongthap', 'Vòng thấp') + '</p>',
      '<p>Bóng netball to gần bằng quả bóng đá, đường kính chừng 22 phân. Vành chỉ rộng hơn một gang tay. Bay thấp thì cái vành như khép lại.</p>',
      '<p>Người ném không bị nhảy lên chặn sát mặt như bóng rổ, vì đối thủ phải giữ 90 phân. Bù lại cô ấy đứng yên, và ai cũng nhìn. Ở hạng cao nhất, tay ném hàng đầu vào trên chín phần mười. Đó là chuyện của hơi thở nhiều hơn của cơ bắp.</p>'
    ] },
    chaycho: { title: 'Chạy chỗ: nghề của người không có bóng', t: [
      '<p>Muốn nhận bóng thì <b>chạy một nhịp giả</b> rồi mới chạy thật. Hướng mắt về người cầm bóng, tay đưa ra chỗ muốn nhận.' + C('chuyen', 'Xem') + '</p>',
      '<p>Đừng cùng chạy vào một chỗ. Người gần nhận ngắn, người xa mở rộng. Bóng luôn cần hai lựa chọn trong ba giây.</p>',
      '<p>Chuyền vào <b>khoảng trống trước mặt</b> bạn mình, không phải vào người. Bóng ngang ngực cho đường ngắn, qua đầu cho người ném đứng sát rổ. Khi người ném cao hơn hẳn, cả đội chỉ còn một câu hỏi: đưa được bóng lên cao chưa?</p>'
    ] },
    sosanh: { title: 'Khác bóng rổ ở chỗ nào', t: [
      '<ul><li>7 người thay vì 5.</li><li>Không dẫn bóng, không bảng.</li><li>Mỗi người có ô riêng.</li><li>Không va chạm.</li></ul>',
      '<p>Sân dài hơn một chút: 30,5 × 15,25 mét. Vòng ném là nửa hình tròn bán kính 4,9 mét, ngoài đó không ai được ném.</p>',
      '<p>Hai môn cùng một gốc. Bóng rổ sang Anh năm 1893 qua một cô giáo dạy thể dục cho nữ sinh, rồi rẽ nhánh dần. Tới 1901 có bộ luật netball đầu tiên. Nó thành môn của nữ, theo tàu thủy đi Úc, New Zealand, Jamaica. Bây giờ nam cũng chơi, và có giải riêng.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<p>Rủ mười bốn người ra một sân bóng rổ, dùng bóng rổ cỡ nhỏ hoặc bóng đá, ném vào rổ và <b>cấm chạm bảng</b>. Viết chữ lên yếm. Thế là có netball.</p>',
      '<ul><li>Ít người thì chơi năm người, bỏ WA và WD.</li><li>Mười phút đầu chỉ chuyền, chưa ném.</li><li>Cử một người đếm “một, hai, ba” thật to.</li></ul>',
      '<p>Đây là môn hợp cho giờ thể dục nữ sinh cấp hai, ba: ít va chạm, ai cũng được chạm bóng, và không ai độc diễn được. SEA Games 34 ở Malaysia năm 2027 có tên netball, nên biết đâu bạn sẽ thấy nó trên tivi trước khi thấy ngoài sân.' + C('bagiay', 'Tập ba giây') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bib</b>: yếm ghi vị trí.</li><li><b>Goal circle</b>: vòng ném.</li><li><b>Centre pass</b>: phát bóng giữa sân, hai đội thay phiên.</li></ul>',
      '<ul><li><b>Footwork</b>: lỗi bước chân.' + C('motbuoc', 'Xem') + '</li><li><b>Obstruction</b>: lỗi áp sát dưới 90 phân.' + C('chinmuoi', 'Xem') + '</li><li><b>Offside</b>: ra khỏi ô của mình.</li></ul>',
      '<ul><li><b>Turnover</b>: cướp được bóng.</li><li><b>Gain</b>: cướp được bóng rồi ghi bàn.</li><li><b>Fast5</b>: bản rút gọn năm người, có cú ném hai điểm.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người chưa nghe tên', icon: '❓', intro: 'Tôi tưởng là bóng lưới, bóng ném gì đó. Rồi tôi xem hết trận.', order: ['luat', 'sosanh', 'baynguoi', 'nem', 'chaycho', 'batdau', 'thuatngu'],
      notes: { baynguoi: 'Đọc chữ trên yếm, bạn biết ngay ai được làm gì. Môn nào cũng nên thế.', nem: 'Lúc ném cả nhà thi đấu im phăng phắc. Lạ lắm.' } },
    { id: 'co-giao', name: 'Cô giáo thể dục', icon: '👩‍🏫', intro: 'Lớp tôi có hai em luôn đứng ngoài. Môn này không cho đứng ngoài.', order: ['batdau', 'luat', 'baynguoi', 'chaycho', 'sosanh', 'nem', 'thuatngu'],
      notes: { batdau: 'Mỗi hiệp đổi yếm một lần. Em nào cũng được ném.', luat: 'Các em tự đếm ba giây cho nhau. Lớp ồn mà vui.' } },
    { id: 'bong-ro', name: 'Người chơi bóng rổ', icon: '🏀', intro: 'Tay tôi cứ muốn đập bóng xuống sàn.', order: ['sosanh', 'luat', 'chaycho', 'nem', 'baynguoi', 'batdau', 'thuatngu'],
      notes: { luat: 'Tháng đầu tôi bị thổi bước chân suốt. Dừng hai chân cùng lúc là cách dễ nhất.', nem: 'Không có bảng. Tôi mới biết mình dựa vào nó nhiều thế nào.' } },
    { id: 'nguoi-nem', name: 'Người ném', icon: '🎯', intro: 'Ba giây. Tôi thở ra ở giây thứ hai.', order: ['nem', 'baynguoi', 'chaycho', 'luat', 'sosanh', 'batdau', 'thuatngu'],
      notes: { nem: 'Trăm quả mỗi ngày, cùng một điệu bộ. Kể cả ngày chán.', chaycho: 'Đứng sai một bước là đường chuyền tới chậm nửa giây.' } },
    { id: 'phong-ngu', name: 'Người giữ rổ', icon: '🧤', intro: 'Tôi được đứng cách cô ấy 90 phân, và được giơ tay.', order: ['luat', 'baynguoi', 'chaycho', 'nem', 'sosanh', 'batdau', 'thuatngu'],
      notes: { luat: 'Bước lùi rồi hãy giơ tay. Giơ tay trước là bị thổi.', chaycho: 'Tôi nhìn hông cô ấy. Mặt và tay thì nói dối.' } }
  ],
  close: { title: 'Lời kết: trở lại Glasgow', verb: 'chuyền', t: [
    '<p>16 – 13, 28 – 25, 41 – 36, 56 – 48. Chưa lúc nào thật an toàn.' + C('glasgow', '▸ Xem lại') + '</p>',
    '<p>Tháng 8/2027, World Cup diễn ra ở Sydney. Jamaica sẽ ở đó, và họ nhớ con số 48.</p>',
    '<p>Một người đọc nhầm mấy vạch kẻ, và hơn trăm năm sau hai mươi triệu người vẫn chạy trong những cái ô ấy. Có khi cái nhầm hay nhất đời mình đang nằm trong một bản vẽ mình đọc chưa kỹ.' + C('chuyen', '▸ Bóng đi tiếp') + '</p>'
  ], challenge: [
    '<p>Bấm lần lượt bảy vị trí. Ai được đi nhiều đất nhất? Ai ít nhất?</p>',
    '<p>Cầm một quả bóng, bắt và chuyền trong ba giây, mười lần với một người bạn. Lần nào bạn quên đếm?</p>',
    '<p>Trong nhóm của bạn ở chỗ làm, việc nằm ở tay ai quá ba giây?</p>'
  ] },
  warn: '<p><b>Đầu gối và cổ chân</b></p><ul><li>Môn này dừng gấp rất nhiều. Chấn thương dây chằng gối là nỗi lo lớn nhất, nhất là ở nữ.</li><li>Tập tiếp đất: hai chân, gối gập, gối đi theo hướng mũi chân.</li><li>Mang giày có đế bám sân trong nhà, không mang giày chạy bộ.</li><li>Tháo nhẫn, cắt móng tay ngắn. Trọng tài kiểm tra thật.</li></ul>',
  next: [
    ['Bóng rổ', 'Người chị em có bảng.'],
    ['Bóng ném', 'Cũng ba giây, cũng vòng cung.'],
    ['Tập tiếp đất cho đầu gối', 'Năm phút trước mỗi buổi.']
  ]
};
window.GUIDE.deep = {
  nem: [
    ['Phép tính: cái vành khép lại', '<div class="calc">vành 38 cm, bóng 22 cm<br>rơi thẳng 90 độ: khe hở 38 cm → thừa 16 cm<br>rơi 50 độ: 38 × sin 50 = 29 cm → thừa 7 cm<br>rơi 35 độ: 38 × sin 35 = 21,8 cm → không lọt sạch</div><p>Vì vậy người ném netball đưa bóng lên rất cao. Dưới khoảng 35 độ, bóng bắt buộc phải chạm vành.</p>']
  ],
  sosanh: [
    ['Số liệu: netball trong sáu dòng', '<table class="mini"><tr><td>Sân</td><td>30,5 × 15,25 m, chia ba</td></tr><tr><td>Hiệp</td><td>4 × 15 phút</td></tr><tr><td>Cột</td><td>3,05 m, không bảng</td></tr><tr><td>Vành</td><td>38 cm</td></tr><tr><td>Vòng ném</td><td>bán kính 4,9 m</td></tr><tr><td>Giữ bóng</td><td>3 giây</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Là môn của <b>Úc, New Zealand, Jamaica, Anh</b>, Nam Phi, Uganda, Malawi. Ở Đông Nam Á có <b>Singapore</b>, Malaysia, Brunei.</p>',
    '<p>World Cup 2027 ở Sydney có 16 đội, trong đó châu Á có Singapore và Hồng Kông. Netball chưa từng có ở Olympic.</p>',
    '<p>Giải nhà nghề mạnh nhất là Super Netball của Úc, mùa thường bắt đầu vào nửa đầu năm. Úc đã vô địch World Cup 12 lần. SEA Games 34 đưa netball trở lại danh sách môn thi, và chủ nhà Malaysia có truyền thống mạnh ở vùng này.</p>'
  ],
  events: [
    ['World Cup 2027', '25/8 – 5/9/2027', 'Qudos Bank Arena, Sydney', 'kênh và trang của World Netball'],
    ['SEA Games 34', '18 – 29/9/2027', 'Malaysia', 'theo dõi đài truyền hình giữ bản quyền'],
    ['Super Netball', 'mùa 2027, lịch chi tiết chưa kiểm được', 'Úc', 'trích đoạn trên YouTube của giải']
  ]
};
})();
