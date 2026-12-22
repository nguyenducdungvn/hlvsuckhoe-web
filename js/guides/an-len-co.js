/* Nội dung bài "Ăn để lên cơ: chậm mà được nhiều hơn" – khung ở js/guide.js, minh họa ở stage-an-len-co.js
   Viết 22/12/2026. Đạm: Morton và cộng sự 2018; tốc độ giảm cân: Garthe và cộng sự 2011; dư năng lượng: Helms và cộng sự 2023. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'an-de-len-co',
  tiers: ['Làm quen', 'Ăn có tính', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai nhóm vận động viên ở Oslo', t: [
    '<p>Trường Thể thao Na Uy từng chia 24 vận động viên làm hai nhóm. Cả hai cùng phải giảm cân, cùng tập tạ bốn buổi một tuần. Một nhóm giảm <b>chậm</b>, một nhóm giảm <b>nhanh gấp đôi</b>.</p><p>Cuối cùng hai nhóm nhẹ đi bằng nhau, khoảng 5,6% cân nặng. Nhưng nhóm chậm mất nhiều mỡ hơn, và còn <b>lên thêm cơ</b>.' + C('nauy', 'Xem hai nhóm') + '</p>',
    '<p>Nhóm chậm đi trong tám tuần rưỡi, nhóm nhanh hơn năm tuần. Khối nạc của nhóm chậm tăng 2,1%, nhóm nhanh gần như đứng yên. Mỡ giảm 31% so với 21%. Vội vàng tiết kiệm được ba tuần và trả bằng cơ.' + C('nauy', 'So kết quả') + '</p>',
    '<p>Thí nghiệm ấy nhỏ, và các vận động viên vừa được thêm bài tập tạ nên dễ lên cơ. Nhưng nó đánh trúng câu hỏi mà cả bài này xoay quanh: với cơ bắp, <b>tốc độ</b> thay đổi cân nặng quan trọng gần bằng hướng đi.' + C('nauy', 'Oslo, 2011') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: mâm cơm nhà đã gần đủ', t: [
    '<p>Người mới tập hay nghĩ phải có hộp bột to, ức gà luộc nhạt và sáu bữa một ngày. Không cần. Mâm cơm Việt có cá kho, trứng rán, đậu phụ, bát canh đã đi được phần lớn quãng đường.' + C('com', 'Dựng một ngày ăn') + '</p>',
    '<p>Ăn để lên cơ không phải là ăn kiêng, mà là <b>ăn đủ và đều</b>. Phần thiếu ở nhiều người Việt là bữa sáng: một bát phở ít thịt hay ổ xôi chỉ có mươi gam đạm. Thêm hai quả trứng là khác hẳn.</p>',
    '<p>Người thi đấu cân từng gam vì họ đuổi theo vài phần trăm cuối, trong vài tháng. Mang lối ăn ấy vào đời thường thì mất nhiều hơn được: mất bữa cơm chung. Cơ to thêm mà nhà bớt người ngồi cùng thì tính vào lỗ.</p>'
  ] },
  blocks: {
    dam: { title: 'Đạm: bao nhiêu là đủ?', t: [
      '<p>Lấy số kg của bạn nhân với <b>1,6</b>. Người 60 kg cần khoảng <b>96 g đạm</b> một ngày.' + C('c60', 'Tính cho 60 kg') + C('c70', '70 kg') + '</p><p>Dễ hình dung: một quả trứng khoảng 6 g, một lạng thịt gà hay cá chín khoảng 20 – 30 g, một bìa đậu phụ khoảng 10 g trở lên.</p>',
      '<p>Chia ra ba, bốn bữa cho dễ ăn, mỗi bữa 20 – 40 g. Không cần uống bột trong vòng ba mươi phút sau tập: tổng cả ngày quan trọng hơn giờ giấc.' + C('com', 'Chia một ngày') + '</p><p>Bột đạm chỉ là thức ăn tiện lợi. Ăn đủ rồi thì uống thêm không để làm gì.</p>',
      '<p>Con số 1,6 đến từ tổng hợp 49 thí nghiệm, 1.863 người: thêm đạm thì cơ lên nhiều hơn, tới khoảng 1,6 g/kg thì đường nằm ngang. Đang giảm cân thì nên cao hơn. Với người thi đấu không dùng thuốc, khuyến nghị là 2,3 – 3,1 g cho mỗi kg <b>khối nạc</b>, không phải mỗi kg cân nặng.</p>'
    ] },
    xay: { title: 'Mùa xây: dư một chút thôi', t: [
      '<p>Muốn lên cơ, ăn nhiều hơn bình thường <b>một chút</b>: thêm một bát cơm con, hoặc một cốc sữa và quả chuối mỗi ngày.' + C('tang', 'Xem 12 tuần tăng') + '</p><p>Cân lên khoảng nửa kg tới một kg mỗi tháng là đẹp. Lên nhanh hơn thì phần thêm chủ yếu là mỡ.' + C('nhanh', 'Thử ăn dư nhiều') + '</p>',
      '<p>Dư khoảng 5 – 10% năng lượng, tức 100 – 200 kcal với người ăn 2.000 kcal. Mỗi tuần cân ba buổi sáng, lấy trung bình; so trung bình tuần này với tuần trước, đừng so từng ngày.' + C('cham', 'Tăng chậm') + '</p>',
      '<p>Một thí nghiệm năm 2023 cho người đã tập lâu ăn vừa đủ, dư 5% hoặc dư 15% trong tám tuần. Tăng cân nhanh hơn chủ yếu làm <b>dày lớp mỡ</b> dưới da, chứ không làm đùi hay tay sau to hơn rõ rệt. Mẫu chỉ còn 17 người vì dịch COVID-19, nên hãy coi đây là gợi ý, không phải phán quyết.' + C('nhanh', 'Dư nhiều đi đâu?') + '</p>'
    ] },
    got: { title: 'Mùa gọt: giữ cơ, bỏ mỡ', t: [
      '<p>Giảm khoảng <b>0,5 tới 0,7%</b> cân nặng mỗi tuần. Người 70 kg là chừng nửa cân. Vẫn tập tạ như cũ, vẫn ăn đủ đạm.' + C('giam', 'Xem 12 tuần giảm') + '</p><p>Bỏ tập tạ để chạy bộ cho nhanh gầy là cách mất cơ nhanh nhất.</p>',
      '<p>Cắt ở đâu trước? Nước ngọt, bia, đồ chiên, phần cơm thêm vì ngon miệng. Giữ lại: thịt cá trứng đậu, rau, một phần cơm quanh giờ tập.' + C('cham', 'Giảm chậm') + C('nhanh', 'Giảm nhanh') + '</p>',
      '<p>Người càng ít mỡ thì càng phải đi chậm, vì cơ thể có ít mỡ để rút. Khuyến nghị cho người thi không dùng thuốc là 0,5 – 1% một tuần. Dấu hiệu đi quá đà: lạnh, cáu, ngủ kém, sức tụt ở mọi động tác, với nữ là mất kinh. Gặp dấu hiệu cuối thì dừng và đi khám.</p>'
    ] },
    cungluc: { title: 'Vừa lên cơ vừa giảm mỡ được không?', t: [
      '<p>Được, nếu bạn là <b>người mới tập</b>, tập lại sau nghỉ dài, hoặc đang dư mỡ. Ăn vừa đủ, đủ đạm, tập đều. Cân gần như đứng yên mà quần lỏng, áo chật vai.' + C('giu', 'Giữ cân, đổi người') + '</p>',
      '<p>Càng tập lâu và càng ít mỡ thì càng khó. Lúc ấy người ta mới chia mùa xây và mùa gọt. Người bình thường không cần chia mùa: chỉ cần đừng để cân chạy quá xa rồi phải gọt gấp.</p>',
      '<p>Nhóm giảm chậm ở Oslo chính là ví dụ: thâm hụt 19% năng lượng mà khối nạc vẫn tăng 2,1%. Họ là vận động viên giỏi môn của mình, nhưng với <b>tập tạ có hệ thống</b> thì nhiều người còn mới.' + C('nauy', 'Xem lại Oslo') + '</p>'
    ] },
    bot: { title: 'Thực phẩm bổ sung: danh sách ngắn', t: [
      '<p>Danh sách có ích rất ngắn:</p><ul><li><b>Bột đạm</b>: tiện, không bắt buộc.</li><li><b>Creatine</b>: giúp thêm một chút sức, nhiều nghiên cứu.</li><li><b>Cà phê</b> trước buổi tập: tỉnh hơn.</li></ul><p>Phần còn lại của kệ hàng chủ yếu bán hy vọng.</p>',
      '<p>Mua thì xem giấy công bố, nơi bán rõ ràng, tốt nhất có dấu kiểm nghiệm chất cấm của bên thứ ba. Hàng “lên cơ sau hai tuần” đáng ngại nhất: hoặc vô dụng, hoặc có thứ không ghi trên nhãn.</p>',
      '<p>Tổng quan cho người thi không dùng thuốc nêu ba chất có bằng chứng: creatine, caffeine và beta-alanine. Các thứ khác chưa đủ hoặc không có tác dụng. Người có bệnh thận nên hỏi bác sĩ trước khi tăng đạm hay dùng creatine.</p>'
    ] },
    sai: { title: 'Bốn hiểu lầm hay gặp', t: [
      '<ul><li>“Ăn đêm là thành mỡ.” Tổng cả ngày mới quyết định.</li><li>“Phải ăn sáu bữa.” Ba bữa đủ là được.</li><li>“Cơm làm béo.” Cơm cho sức để tập; ăn dư mới béo.</li><li>“Nữ ăn đạm, tập tạ sẽ to như nam.” Không dễ vậy đâu.</li></ul>',
      '<p>Còn một hiểu lầm ngược: “ăn sạch” thì ăn bao nhiêu cũng được. Hạt, bơ, sinh tố, yến mạch rất tốt và cũng rất nhiều năng lượng. Mùa gọt mà không xuống cân thì thường là do những món lành này.</p>',
      '<p>Ám ảnh với việc ăn “sạch”, sợ ăn ngoài, giấu bữa, ăn bù tới đau bụng là dấu hiệu rối loạn ăn uống, gặp nhiều hơn ở các môn chấm ngoại hình. Đó là bệnh, có cách chữa, không phải thiếu ý chí.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đạm</b> (protein): vật liệu xây cơ.</li><li><b>Kcal</b>: đơn vị năng lượng của thức ăn.</li><li><b>Khối nạc</b>: cân nặng trừ đi mỡ.</li></ul>',
      '<ul><li><b>Dư năng lượng</b>: ăn nhiều hơn dùng.</li><li><b>Thâm hụt</b>: ăn ít hơn dùng.</li><li><b>Mùa xây, mùa gọt</b> (bulk, cut).</li></ul>',
      '<ul><li><b>Recomp</b>: lên cơ và giảm mỡ cùng lúc.</li><li><b>g/kg</b>: gam cho mỗi kg cân nặng mỗi ngày.</li><li><b>Mức duy trì</b>: năng lượng giữ cân đứng yên.</li><li><b>DXA</b>: máy đo mỡ, xương và khối nạc.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'gay', name: 'Người gầy ăn mãi không lên', icon: '🥢', intro: 'Tôi ăn “rất nhiều” mà cân đứng yên từ hồi đại học. Bạn bè bảo tôi sướng.', order: ['xay', 'dam', 'sai', 'cungluc', 'bot', 'got', 'thuatngu'],
      notes: { xay: 'Ghi lại đủ ba ngày xem “rất nhiều” là bao nhiêu. Thường là một bữa rất nhiều, hai bữa rất ít.', dam: 'Uống bớt thay vì ăn thêm: sữa, sữa đậu nành dễ hơn bát cơm thứ ba.' } },
    { id: 'bung-bia', name: 'Người bụng bia', icon: '🍺', intro: 'Tay chân tôi gầy, bụng thì không. Tôi nên tăng hay nên giảm trước?', order: ['cungluc', 'got', 'dam', 'sai', 'xay', 'bot', 'thuatngu'],
      notes: { cungluc: 'Bạn là người được lợi nhất: mới tập và có mỡ dự trữ. Giữ cân, tập tạ, đủ đạm.', got: 'Tính cả bia. Vài cốc một tối bằng một bữa cơm.' } },
    { id: 'nguoi-nau', name: 'Người nấu cơm trong nhà', icon: '🍲', intro: 'Một đứa đòi tăng cân, một ông đòi giảm mỡ. Tôi chỉ nấu một mâm thôi.', order: ['dam', 'cungluc', 'sai', 'xay', 'got', 'bot', 'thuatngu'],
      notes: { dam: 'Nấu chung một mâm, chia khác nhau ở bát cơm. Cá, thịt, trứng, đậu thì ai cũng cần.', sai: 'Đừng luộc riêng ức gà. Cá kho nhạt tay, đậu sốt cà cũng là đạm.' } },
    { id: 'an-chay', name: 'Người ăn chay', icon: '🌱', intro: 'Mọi bài đều nói ức gà. Tôi ăn đậu. Tôi có lên cơ được không?', order: ['dam', 'xay', 'bot', 'cungluc', 'got', 'sai', 'thuatngu'],
      notes: { dam: 'Được. Đậu phụ, đậu nành, tempeh, đậu các loại, và trứng sữa nếu bạn dùng; trộn nhiều nguồn và ăn dư ra một chút.', bot: 'Người ăn chay hay đáp ứng tốt với creatine vì bữa ăn gần như không có.' } },
    { id: 'thi-dau', name: 'Người chuẩn bị thi', icon: '🏆', intro: 'Tôi có mười sáu tuần. Tôi sợ mất cơ hơn sợ đói.', order: ['got', 'dam', 'bot', 'sai', 'cungluc', 'xay', 'thuatngu'],
      notes: { got: 'Bắt đầu sớm hơn bạn nghĩ. Mười sáu tuần chậm thắng tám tuần vội.', dam: 'Tính theo khối nạc, và để dành tinh bột quanh giờ tập.' } }
  ],
  close: { title: 'Lời kết: ba tuần của nhóm chậm', verb: 'ăn', t: [
    '<p>Nhóm chậm ở Oslo mất thêm ba tuần. Đổi lại họ có cơ mà nhóm nhanh không có. Trong đời thường, chẳng ai chấm bạn sau năm tuần cả. Cứ đi chậm.' + C('nauy', '▸ Xem lại hai nhóm') + '</p>',
    '<p>Bạn đã có ba con số: 1,6 g đạm mỗi kg, dư 5 – 10% khi xây, giảm 0,5 – 0,7% mỗi tuần khi gọt. Phần còn lại là đi chợ.' + C('com', '▸ Dựng một ngày ăn') + '</p>',
    '<p>Dinh dưỡng thể hình ồn ào vì nó bán được hàng. Phần có bằng chứng thì ngắn, rẻ và hơi buồn tẻ: đủ đạm, đúng hướng, đúng tốc độ, đủ lâu.' + C('nauy', '▸ Oslo lần cuối') + '</p>'
  ], challenge: [
    '<p>Ngày mai, ghi lại mọi món có đạm bạn ăn. Cộng lại, so với cân nặng nhân 1,6.</p>',
    '<p>Cân ba sáng một tuần trong bốn tuần. Tính phần trăm thay đổi mỗi tuần. Bạn đang đi nhanh hay chậm?</p>',
    '<p>Ước tính mức duy trì thật của mình: ghi ăn hai tuần, lấy năng lượng trung bình, chỉnh theo cân thay đổi (1 kg mỡ xấp xỉ 7.700 kcal). So với công thức trên hình.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Bệnh thận, gan, tiểu đường, gout, đang mang thai hoặc cho con bú, dưới 18 tuổi: hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước khi đổi chế độ ăn.</li><li>Con số trong bài là trung bình cho người khỏe mạnh, không phải đơn kê riêng cho bạn.</li><li>Sợ ăn, ăn bù rồi nôn, mất kinh, choáng ngất: hãy đi khám, đừng cố thêm.</li></ul>',
  next: [
    ['Một tuần đi chợ cho người tập tạ', 'Bảy ngày, món Việt, tính theo giá chợ.'],
    ['Creatine: sự thật và lời đồn', 'Nước trong cơ, thận, rụng tóc.'],
    ['Ăn cỗ, ăn Tết mà không bỏ cuộc', 'Tính theo tuần thay vì theo bữa.']
  ]
};
window.GUIDE.deep = {
  got: [
    ['Số liệu: thí nghiệm Oslo, 2011', '<table class="mini"><tr><th></th><th>Nhóm chậm</th><th>Nhóm nhanh</th></tr><tr><td>Số người</td><td>13</td><td>11</td></tr><tr><td>Mục tiêu giảm mỗi tuần</td><td>0,7%</td><td>1,4%</td></tr><tr><td>Cắt năng lượng</td><td>19%</td><td>30%</td></tr><tr><td>Thời gian</td><td>8,5 tuần</td><td>5,3 tuần</td></tr><tr><td>Cân nặng</td><td>−5,6%</td><td>−5,5%</td></tr><tr><td>Mỡ</td><td>−31%</td><td>−21%</td></tr><tr><td>Khối nạc</td><td>+2,1%</td><td>−0,2%</td></tr></table><p>Nhóm nhanh thực tế chỉ giảm được khoảng 1,0% một tuần: tới người có chuyên gia kèm cũng khó giữ tốc độ ấy.</p>']
  ],
  dam: [
    ['Cơ chế: 96 g đạm trong một ngày ăn Việt', '<div class="calc">Sáng: 2 quả trứng và bát phở có thịt: khoảng 12 + 20 = 32 g<br>Trưa: một lạng cá, bìa đậu, 2 bát cơm: khoảng 20 + 10 + 8 = 38 g<br>Tối: một lạng thịt gà chín, cơm, rau: khoảng 27 + 6 = 33 g<br>Cộng: khoảng 103 g, đủ cho người 60 kg (96 g).</div><p>Số gam làm tròn; thực phẩm mỗi nơi mỗi khác.</p>'],
    ['Tranh luận: 1,6 hay 2,2?', '<p class="debate"><b>Phe 1,6:</b> đó là điểm đường cong nằm ngang ở tổng hợp 49 thí nghiệm. <b>Phe 2,2:</b> khoảng tin cậy khá rộng, và ăn dư đạm với người khỏe ít rủi ro, nên lấy mức cao cho chắc. Khác nhau giữa hai phe, tính ra cơ, rất nhỏ. Tính ra tiền thịt thì không nhỏ.</p>']
  ],
  xay: [
    ['Cơ chế: vì sao dư nhiều không thêm cơ?', '<p>Cơ được xây với tốc độ có trần, do tập luyện, tuổi, gen quyết định. Năng lượng là gạch: thiếu thì thợ đứng chơi, thừa thì gạch chất đống ngoài sân, và đống ấy là mỡ.</p><div class="calc">Dư 200 kcal mỗi ngày × 30 ngày = 6.000 kcal, xấp xỉ 0,8 kg.<br>Dư 700 kcal mỗi ngày × 30 ngày = 21.000 kcal, xấp xỉ 2,7 kg, trong khi cơ mới của người mới tập chừng nửa tới một kg.</div><p>Phép tính gần đúng, lấy 7.700 kcal cho mỗi kg.</p>']
  ],
  sai: [
    ['Một ca bệnh đáng nhớ: ăn bù sau ngày thi', '<p>Một vận động viên thể hình 28 tuổi ở Hàn Quốc thi xong, ăn thả cửa bốn ngày, chủ yếu tinh bột, lên 10 kg. Ngày thứ năm, hai chân liệt. Kali máu còn 1,8 mmol/L (bình thường khoảng 3,5 – 5), kèm tiêu cơ vân. Anh hồi phục sau bảy ngày nằm viện. Bác sĩ viết báo cáo để nhắc: sau kiêng dài, hãy ăn trở lại <b>từ từ</b>.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mỗi nền thể hình có một kiểu ăn. Mỹ có ức gà và yến mạch, Brazil có cơm và đậu, Ấn Độ có sữa, trứng và nhiều người ăn chay, Iran có cơm và thịt nạc. Việt Nam có cá, trứng, đậu phụ. Nước nào cũng có người vô địch.</p>',
    '<p>Vì sao khác mà vẫn được? Vì cơ thể chỉ hỏi ba câu: đủ đạm chưa, đủ năng lượng chưa, có đều không. Nó không hỏi món đó tên gì. Giá rẻ và dễ mua là lý do chính khiến mỗi nước chọn mỗi kiểu.</p>',
    '<p>Muốn xem kết quả của việc gọt đúng cách, hãy nhìn các hạng nhẹ ở giải WBPF, sân mạnh của Việt Nam. Hạng cân theo từng nấc 5 kg khiến người thi phải tính: giảm xuống hạng dưới để cao to hơn đối thủ, hay ở lại hạng trên để khỏi mất cơ.</p>'
  ],
  events: [
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thế giới WBPF lần 18', 'cuối năm 2027', 'Thimphu, Bhutan', 'trang và kênh của WBPF'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí']
  ]
};
})();
