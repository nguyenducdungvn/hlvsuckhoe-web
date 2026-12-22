/* Nội dung bài "Tập tạ cho người mới: năm động tác, tám tuần" – khung ở js/guide.js, minh họa ở stage-tap-ta.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tap-ta-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai mươi lăm năm, cùng một thanh tạ', t: [
    '<p>Năm 2001, ở Yangon, một chàng trai An Giang 25 tuổi, cao khoảng 1,58 m, vô địch thể hình thế giới. Ngày 6/12/2026, ở Vientiane, vẫn anh ấy, <b>50 tuổi</b>, vô địch lần thứ tám.</p><p>Phạm Văn Mách không có bí quyết trong cái máy đời mới. Thứ anh dùng suốt hai mươi lăm năm, phòng tập nào cũng có: thanh đòn, bánh tạ, và cách nâng không làm mình hỏng.' + C('squat', 'Xem động tác đầu tiên') + '</p>',
    '<p>Anh thi hạng người lớn, không phải hạng lão tướng, và hạng cân của anh là 55 kg. Hai tuần trước đó, anh vừa lấy huy chương bạc ở Đại hội Thể thao toàn quốc. Muốn đi được hai mươi lăm năm thì điều phải học trước tiên không phải nâng nặng, mà là <b>nâng lại được vào tuần sau</b>.' + C('squat', 'Gánh tạ') + C('dead', 'Kéo tạ từ sàn') + '</p>',
    '<p>Bài này nhìn việc nâng tạ như một bài toán đòn bẩy: thanh tạ không biết bạn khỏe hay yếu, nó chỉ biết nó cách khớp của bạn bao xa. Hiểu quãng cách ấy là hiểu phần lớn kỹ thuật.' + C('squat', 'Gánh tạ, nhìn đường đỏ') + C('lech', 'Để tạ trôi ra trước') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một đường thẳng đứng', t: [
    '<p>Nhìn người mới nâng tạ, bạn thấy thanh đòn vẽ hình chữ S. Nhìn người giỏi, nó đi <b>thẳng lên, thẳng xuống</b>, như treo trên một sợi dây vô hình. Cả người gập ra gập vào chỉ để giữ cho đường ấy thẳng.' + C('squat', 'Xem đường thẳng') + '</p>',
    '<p>Phòng tập còn có một vẻ đẹp khác: nó trung thực. Hai mươi kg hôm nay vẫn là hai mươi kg tuần sau. Bạn không phải thắng ai, chỉ cần thêm một cái so với cuốn sổ của mình.</p>',
    '<p>Với người trên bốn mươi, vẻ đẹp ấy còn thực dụng hơn: ngồi xuống đứng lên, nhấc bao gạo, cất vali lên khoang máy bay đều là squat, deadlift và đẩy vai. Động tác trong phòng tập chỉ là việc nhà, thêm bánh tạ.' + C('ohp', 'Cất vali = đẩy vai') + '</p>'
  ] },
  blocks: {
    nam: { title: 'Năm động tác gốc', t: [
      '<p>Phòng tập có cả trăm máy. Người mới chỉ cần năm động tác:</p><ul><li><b>Squat</b>: ngồi xuống, đứng lên.' + C('squat', '▶') + '</li><li><b>Deadlift</b>: nhấc tạ từ sàn.' + C('dead', '▶') + '</li><li><b>Đẩy ngực</b>: nằm, đẩy tạ lên.' + C('bench', '▶') + '</li><li><b>Chèo tạ</b>: gập người, kéo tạ về bụng.' + C('row', '▶') + '</li><li><b>Đẩy vai</b>: đứng, đẩy tạ qua đầu.' + C('ohp', '▶') + '</li></ul>',
      '<p>Năm động tác này chia theo <b>hướng lực</b>: đẩy ra trước, kéo về, đẩy lên, và hai cách dùng chân. Thiếu máy hay ngại thanh đòn thì thay bằng bản dễ hơn: squat ôm tạ trước ngực, deadlift với tạ đơn, chống đẩy, kéo cáp, đẩy vai bằng tạ đơn. Hướng lực không đổi.</p>',
      '<p>Gọi là “gốc” vì mỗi động tác dùng nhiều khớp cùng lúc, nên ít thời gian mà được nhiều cơ. Máy và bài một khớp (cuốn tay, đá đùi) không xấu; vận động viên thể hình dùng rất nhiều để sửa chỗ yếu. Chỉ là người mới chưa có chỗ yếu riêng: chỗ nào cũng cần.</p>'
    ] },
    don: { title: 'Bí mật là cái đòn bẩy', t: [
      '<p>Cầm một chai nước sát người: nhẹ. Duỗi thẳng tay ra trước: nặng. Chai nước không đổi, chỉ <b>khoảng cách</b> đổi.</p><p>Tạ cũng vậy. Để nó trôi ra xa người mười xăng-ti-mét, lưng bạn phải trả thêm rất nhiều.' + C('squat', 'Tạ trên giữa bàn chân') + C('lech', 'Tạ trôi ra trước') + '</p>',
      '<p>Khoảng cách ngang từ khớp tới đường thẳng đứng qua tạ gọi là <b>cánh tay đòn</b>. Trong hình, vạch đỏ là cánh tay đòn tới hông, vạch xanh là tới gối. Ngồi càng sâu, vạch càng dài, nên điểm khó nhất của squat là khi đùi gần song song với sàn.' + C('squat', 'Nhìn hai vạch') + '</p>',
      '<p>Đổi tư thế là chuyển việc từ khớp này sang khớp khác, không làm việc biến mất. Người đùi dài buộc phải ngả lưng nhiều hơn khi squat, vạch hông dài ra, và đó không phải lỗi. “Lưng phải thẳng đứng” là lời khuyên sai cho họ; “tạ ở trên giữa bàn chân” thì đúng cho mọi người.' + C('ta100', 'Thử 100 kg') + '</p>'
    ] },
    loi: { title: 'Ba lỗi làm người ta bỏ tập', t: [
      '<ol><li><b>Tạ trôi ra trước.</b>' + C('lech', 'Xem') + '</li><li><b>Lưng cong tròn</b> khi nhấc từ sàn.' + C('cong', 'Xem') + '</li><li><b>Tăng cân quá nhanh.</b> Tuần này được thì tuần sau thêm một chút thôi.</li></ol><p>Sửa lỗi dễ nhất: giảm tạ. Không ai trong phòng tập nhớ hôm qua bạn nâng bao nhiêu.</p>',
      '<p>Trước mỗi lần nâng, làm ba việc: hít sâu vào bụng, gồng bụng như sắp bị đấm, rồi mới nhấc. Hơi giữ trong bụng làm thân người cứng lại như lon nước chưa mở. Lên hết rồi mới thở ra.' + C('dung', 'Lưng giữ thẳng') + C('cong', 'Lưng cong') + '</p>',
      '<p>Giữ hơi gồng bụng làm huyết áp vọt lên trong vài giây. Người khỏe chịu được; người cao huyết áp chưa kiểm soát, bệnh tim, mới mổ mắt hay thoát vị thì nên thở ra đều khi nâng, dùng tạ nhẹ, và hỏi bác sĩ trước.</p><p>Lưng cong một chút dưới tạ nhẹ chưa chắc gây hại; cái đáng ngại là lưng <b>đang thẳng rồi cong dần</b> vì quá sức. Thấy vậy là hết hiệp.</p>'
    ] },
    tuan: { title: 'Tám tuần đầu tiên', t: [
      '<p>Ba buổi một tuần, cách ngày. Mỗi buổi ba động tác, mỗi động tác <b>3 hiệp, 8 tới 10 lần</b>, nghỉ hai phút giữa các hiệp. Khoảng 45 phút.</p><ul><li><b>Buổi A:</b> squat, đẩy ngực, chèo tạ.</li><li><b>Buổi B:</b> deadlift, đẩy vai, squat nhẹ.</li></ul><p>Cứ A, B, A rồi B, A, B.' + C('tamtuan', 'Xem tám tuần') + '</p>',
      '<p>Cách tăng: làm đủ 3 × 10 mà vẫn thấy còn làm thêm được hai, ba cái nữa thì buổi sau thêm <b>2,5 kg</b>. Không đủ thì giữ nguyên. Tuần 1 và 2 chỉ dùng thanh đòn 20 kg, hoặc nhẹ hơn, để học đường đi. Tuần 5 giảm nhẹ một nhịp cho khớp nghỉ.' + C('tamtuan', 'Đường tăng tạ') + ' Xong tám tuần thì sang <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a>.</p>',
      '<p>Tám tuần đầu bạn khỏe lên nhanh hơn cơ to lên, vì hệ thần kinh học cách gọi cơ dậy và phối hợp chúng. Đó là lý do đừng bỏ cuộc khi gương chưa thay đổi: con số trong sổ báo tin trước cái gương vài tuần.</p>'
    ] },
    antoan: { title: 'Tập nặng có nguy hiểm không?', t: [
      '<p>Ít hơn người ta tưởng. Thể hình là môn tạ có tỉ lệ chấn thương <b>thấp nhất</b>: khoảng một ca trong mỗi 1.000 giờ tập, hoặc ít hơn.</p><p>Ba điều bắt buộc: đẩy ngực với thanh đòn thì có người đỡ hoặc thanh chặn an toàn; khóa bánh tạ; đau nhói thì dừng.' + C('bench', 'Đẩy ngực') + '</p>',
      '<p>Chỗ hay đau: vai, thắt lưng, gối, khuỷu, cổ tay. Đa số là căng cơ và viêm gân do dồn quá nhiều quá nhanh, không phải tai nạn. Mỏi ê ẩm một, hai ngày sau buổi đầu là bình thường. Đau nhói tại khớp, tê tay chân thì không.</p>',
      '<p>So rủi ro thì phải so cả lợi ích. Tổng hợp mười sáu nghiên cứu theo dõi lâu năm: người có tập sức mạnh giảm 10 – 17% nguy cơ tử vong chung, bệnh tim mạch, ung thư và tiểu đường. Lợi nhiều nhất ở khoảng 30 – 60 phút mỗi tuần. Đây là quan sát, chưa chứng minh nhân quả, nhưng liều cần thì ít một cách đáng mừng.</p>'
    ] },
    phep: { title: 'Phép lịch sự trong phòng tập', t: [
      '<ul><li>Dùng xong cất tạ về giá.</li><li>Trải khăn lên ghế, lau mồ hôi.</li><li>Người ta đang giữa hiệp thì đợi, đừng hỏi.</li><li>Muốn dùng chung máy, hỏi: “Cho em tập xen được không?”</li></ul>',
      '<p>Sợ người khác nhìn là lý do phổ biến khiến người mới bỏ phòng tập. Thật ra họ đang nhìn gương. Đi giờ vắng, mang theo tờ giấy ghi ba động tác hôm nay, làm xong thì về.</p>',
      '<p>Chọn phòng tập: có giá squat với thanh chặn, có bánh tạ nhỏ 1,25 kg, và huấn luyện viên hỏi bạn từng đau ở đâu trước khi bán gói. Thấy họ gợi ý chất tăng cơ “không kê đơn” cho người mới thì ra về.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lần</b> (rep): một lượt nâng lên hạ xuống.</li><li><b>Hiệp</b> (set): một chuỗi lần liền nhau.</li><li><b>Thanh đòn</b>: thanh sắt dài, loại chuẩn nặng 20 kg.</li></ul>',
      '<ul><li><b>Cánh tay đòn</b>: khoảng cách ngang từ khớp tới đường tạ.</li><li><b>Gồng bụng</b> (bracing): giữ hơi, siết bụng.</li><li><b>Chừa lại</b>: số lần còn làm thêm được khi dừng hiệp.</li></ul>',
      '<ul><li><b>1RM</b>: mức tạ chỉ nâng được đúng một lần.</li><li><b>RIR</b>: số lần chừa lại.</li><li><b>Valsalva</b>: nín thở gồng bụng khi nâng.</li><li><b>Mô-men</b>: lực nhân cánh tay đòn, đơn vị N·m.</li><li><b>Deload</b>: tuần giảm nhẹ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'ngay-dau', name: 'Người đi buổi đầu tiên', icon: '🚪', intro: 'Tôi đứng ở cửa phòng tập mười phút rồi. Trong kia ai cũng biết mình phải làm gì, trừ tôi.', order: ['nam', 'tuan', 'phep', 'loi', 'don', 'antoan', 'thuatngu'],
      notes: { nam: 'Hôm nay chỉ cần ba động tác với thanh đòn không. Thế là xong một buổi thật sự.', phep: 'Cất tạ về giá là bạn đã lịch sự hơn nửa phòng tập.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi có một phút nhìn người mới. Tôi không nhìn cơ, tôi nhìn thanh tạ đi đường nào.', order: ['don', 'loi', 'nam', 'tuan', 'antoan', 'phep', 'thuatngu'],
      notes: { don: 'Đứng bên hông, nhìn đầu thanh đòn. Nó đi thẳng là tám phần đã đúng.', tuan: 'Người mới tăng được gần như mỗi buổi. Đừng phí giai đoạn ấy vào những bài lạ.' } },
    { id: 'co-chu', name: 'Cô chú ngoài năm mươi', icon: '🌿', intro: 'Bác sĩ bảo tôi tập kháng lực cho xương. Tôi sợ nhất là cái lưng.', order: ['antoan', 'nam', 'don', 'loi', 'tuan', 'phep', 'thuatngu'],
      notes: { antoan: 'Có huyết áp cao, loãng xương hay từng thay khớp thì hỏi bác sĩ trước buổi đầu.', nam: 'Bắt đầu bằng ngồi xuống ghế rồi đứng lên, tay ôm chai nước. Đó đã là squat.' } },
    { id: 'van-phong', name: 'Người ngồi văn phòng', icon: '💼', intro: 'Mỗi tuần tôi có đúng hai tiếng. Cho tôi thứ gì đáng giá nhất trong hai tiếng ấy.', order: ['tuan', 'nam', 'loi', 'don', 'antoan', 'phep', 'thuatngu'],
      notes: { tuan: 'Hai buổi vẫn được: một A, một B. Đều đặn hơn là đầy đủ.', loi: 'Ngồi cả ngày hông cứng, nên khởi động bằng vài lượt squat không tạ.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Bỏ qua phần truyền cảm hứng. Cho tôi xem lực, khoảng cách, và mô-men.', order: ['don', 'nam', 'loi', 'tuan', 'antoan', 'phep', 'thuatngu'],
      notes: { don: 'Hệ này là chuỗi khâu cứng; ràng buộc cân bằng là trọng tâm nằm trên bàn chân.', antoan: 'Đọc kỹ mẫu số: số ca trên 1.000 giờ, không phải trên số người.' } }
  ],
  close: { title: 'Lời kết: nâng lại được vào tuần sau', verb: 'tập', t: [
    '<p>Từ Yangon tới Vientiane là hai mươi lăm năm, tức cả nghìn buổi tập không có khán giả. Bạn chỉ cần buổi đầu tiên. Xem lại một lần squat cho thẳng rồi đi thôi.' + C('squat', '▸ Đường thẳng đứng') + '</p>',
    '<p>Giờ bạn biết nhìn thanh tạ thay vì nhìn cơ bắp, biết khi nào thêm 2,5 kg và khi nào đừng. Phần còn lại là cuốn sổ.' + C('tamtuan', '▸ Tám tuần') + '</p>',
    '<p>Kỹ thuật tốt không phải là một tư thế đẹp cho mọi người, mà là một ràng buộc giống nhau trên những bộ xương khác nhau: tạ ở trên giữa bàn chân. Ai giữ được ràng buộc ấy đủ lâu thì có hai mươi lăm năm.' + C('squat', '▸ Nhìn lại đường đỏ') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: đứng lên ngồi xuống ghế 10 lần, tay ôm trước ngực, không chống. Ghi lại số lần làm được trong 30 giây.</p>',
    '<p>Quay video ngang hông một hiệp squat, tạm dừng ở điểm thấp nhất, kẻ đường thẳng từ thanh tạ xuống. Nó rơi vào đâu trên bàn chân?</p>',
    '<p>Đo đùi và cẳng chân của bạn, chia cho nhau. Tỉ lệ càng lớn, bạn càng phải ngả lưng khi squat. So video của mình với một người có tỉ lệ khác.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Bệnh tim, huyết áp cao chưa ổn định, thoát vị, loãng xương nặng, đang mang thai, mới phẫu thuật: hỏi bác sĩ trước khi tập tạ.</li><li>Đau ngực, khó thở, choáng khi tập: dừng ngay, gọi 115.</li><li>Sau buổi quá nặng mà cơ sưng đau dữ dội, nước tiểu sẫm như nước trà: đi cấp cứu, có thể là tiêu cơ vân.</li><li>Không bao giờ đẩy ngực nặng một mình khi không có thanh chặn.</li></ul>',
  next: [
    ['Tập tại nhà với một đôi tạ đơn', 'Năm hướng lực, không cần giá tạ.'],
    ['Squat sâu tới đâu là đủ?', 'Cổ chân, đùi dài và những lời khuyên trái ngược.'],
    ['Tập tạ sau tuổi sáu mươi', 'Giữ cơ, giữ xương, giữ thăng bằng.']
  ]
};
window.GUIDE.deep = {
  don: [
    ['Cơ chế: mười xăng-ti-mét giá bao nhiêu?', '<div class="calc">Mô-men = khối lượng × 9,81 × cánh tay đòn.<br>Tạ 60 kg, cách hông 25 cm: 60 × 9,81 × 0,25 ≈ 147 N·m.<br>Trôi ra trước 10 cm: 60 × 9,81 × 0,35 ≈ 206 N·m.<br>Tăng 40%, bằng với việc lắp thêm 24 kg.</div><p>Chỉ tính phần do tạ, chưa tính trọng lượng thân người. Số trong hình minh họa cũng tính như vậy, với người mẫu giả định cẳng chân 43 cm, đùi 43 cm, thân 50 cm.</p>']
  ],
  antoan: [
    ['Số liệu: chấn thương trên 1.000 giờ tập', '<table class="mini"><tr><th>Môn</th><th>Ca / 1.000 giờ</th></tr><tr><td>Thể hình</td><td>0,24 – 1</td></tr><tr><td>Strongman</td><td>4,5 – 6,1</td></tr><tr><td>Highland Games</td><td>7,5</td></tr></table><p>Tổng quan Keogh và Winwood, 2017. Phần lớn là hỏi lại người tập sau khi sự việc đã qua, nên số thật có thể cao hơn. Đối tượng là người thi đấu, không phải người mới.</p>']
  ],
  tuan: [
    ['Số liệu: 2,5 kg mỗi tuần đi tới đâu?', '<div class="calc">Bắt đầu 20 kg, giữ hai tuần, rồi thêm 2,5 kg mỗi buổi squat A (khoảng 1,5 buổi một tuần).<br>Sáu tuần × 1,5 × 2,5 ≈ 22 kg, trừ tuần giảm nhẹ.<br>Hết tám tuần: khoảng 37 – 40 kg.</div><p>Ví dụ giả định cho người khỏe mạnh. Nữ, người lớn tuổi hoặc người nhẹ cân thường tăng bằng bánh 1,25 kg hay bằng số lần.</p>'],
    ['Tranh luận: tập cả người hay chia nhóm cơ?', '<p class="debate"><b>Tập cả người mỗi buổi:</b> mỗi cơ được nhắc lại nhiều lần trong tuần, lỡ một buổi không sao. <b>Chia ngày ngực, ngày lưng, ngày chân:</b> tập trung hơn, vui hơn, vận động viên thể hình hay dùng. Khi tổng số hiệp trong tuần bằng nhau, tổng hợp nghiên cứu không thấy khác biệt đáng kể về cơ. Người mới chọn cách dễ duy trì hơn, thường là cách thứ nhất.</p>']
  ],
  loi: [
    ['Lịch sử ít người biết: phòng tập từng bị bác sĩ cấm', '<p>Tới giữa thế kỷ 20, nhiều bác sĩ vẫn tin nâng tạ làm hại tim. Người góp công lớn đổi ý họ là một bác sĩ quân y Mỹ, Thomas DeLorme, dùng tạ nặng để phục hồi chân cho thương binh. Chuyện ấy ở bài <a href="co-lon-len-the-nao.html">Cơ lớn lên thế nào</a>.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Phòng tập giờ có ở khắp nơi, nhưng nâng tạ thành văn hóa rõ nhất ở <b>Mỹ, Anh, Úc và Bắc Âu</b>. Ở Việt Nam, thành phố nào cũng có phòng từ bình dân tới cao cấp, và rất nhiều nhà vô địch xuất thân từ phòng tập nhỏ ở tỉnh.</p>',
    '<p>Vì sao Mỹ? Từ những năm 1940, bãi biển và tạp chí thể hình biến phòng tập thành lối sống, rồi chuỗi phòng tập giá rẻ lan đi. Ở Việt Nam, sức hút đến từ dân số trẻ, và từ chính những người như Phạm Văn Mách ở An Giang.</p>',
    '<p>Từ cùng thanh đòn ấy mọc ra ba môn thi khác nhau. <b>Cử tạ</b> (cử giật, cử đẩy) chấm số kg và là môn Olympic. <b>Powerlifting</b> chấm tổng squat, đẩy ngực, deadlift. <b>Thể hình</b> không chấm kg nào cả. Xem cả ba, bạn sẽ thấy cùng một động tác bị kéo về ba phía.</p>'
  ],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Cử tạ, thể hình quốc gia', 'hằng năm', 'Việt Nam, nơi tổ chức đổi theo năm', 'xem tại chỗ; Liên đoàn Cử tạ – Thể hình Việt Nam']
  ]
};
})();
