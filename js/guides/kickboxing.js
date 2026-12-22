/* Nội dung bài "Kickboxing cho người mới" – khung ở js/guide.js, minh họa ở stage-kickboxing.js
   Viết 22/12/2026. Nguyễn Hoàng theo Tiền Phong (20/11/2026); Cúp thế giới Bangkok 2026 theo Tuổi Trẻ; luật theo Wikipedia; giải 2027 theo WAKO châu Âu. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'kickboxing-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai mươi ba năm và một giấc mơ còn dở', t: [
    '<p>Nguyễn Hoàng, người Đắk Lắk, <b>33 tuổi</b>. Đầu gối từng chấn thương nặng. Năm 2026, anh bước vào chung kết Đại hội Thể thao toàn quốc, nội dung <b>kickboxing</b>, có lẽ là giải lớn cuối cùng của đời mình.</p><p>Hiệp hai, trọng tài dừng trận. Anh thắng.' + C('hoang', 'Xem lại') + '</p>',
    '<p>Đó là huy chương vàng đầu tiên của đoàn Đắk Lắk ở kỳ đại hội ấy. Đối thủ bị đếm ba lần. Anh nói mình không muốn kết thúc hai mươi ba năm “với một giấc mơ còn dang dở”.</p>',
    '<p>Mười tuổi anh học taekwondo. Rồi võ cổ truyền. Rồi wushu. Rồi mới tới đây. Con đường ấy rất đúng với môn này, vì kickboxing sinh ra từ việc <b>nhiều môn võ muốn đấu với nhau</b> và phải ngồi xuống thỏa thuận: được đá tới đâu?' + C('lowkick', 'Đá chân') + C('diem', 'Tính điểm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: câu dài, không phải tiếng hét', t: [
    '<p>Đấm, đấm, đá. Nghe như <b>một câu có vần</b>. Tay nói trước, chân chấm câu.' + C('lienhoan', 'Nghe nhịp') + '</p>',
    '<p>Cú đá đẹp không nằm ở chân. Nó nằm ở cái hông xoay hết, và ở bàn chân trụ đã quay trước đó.</p>',
    '<p>Xem người giỏi, bạn thấy họ đá mà không báo trước. Vì cú đấm trước đó đã che mất cái hông. <b>Mọi đòn chân hay đều được một đòn tay giấu đi.</b>' + C('dacao', 'Cú đá cao') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Một tên, nhiều luật', t: [
      '<p>Chữ kickboxing là một <b>họ</b>, không phải một môn. Hỏi trước: luật nào?</p><ul><li><b>Point fighting</b>: chạm là dừng, tính điểm.' + C('diem', 'Xem') + '</li><li><b>Full contact</b>: đánh thật, chỉ từ thắt lưng trở lên.' + C('full', 'Xem') + '</li><li><b>Low kick</b>: thêm đá đùi.' + C('lowkick', 'Xem') + '</li><li><b>K-1</b>: thêm gối.' + C('k1', 'Xem') + '</li></ul>',
      '<p>Không luật nào trong số này cho đánh <b>chỏ</b>. Ôm ghì thì bị tách ra ngay hoặc sau vài giây. Đó là khác biệt lớn nhất với Muay Thái.</p>',
      '<p>Trận nghiệp dư thường 3 hiệp, mỗi hiệp 2 phút. Kiểu K-1 nhà nghề 3 hiệp 3 phút. Ở point fighting, đá trúng đầu 2 điểm, nhảy đá trúng đầu 3 điểm, còn lại 1. Vì vậy người thi nội dung này đấu như <b>đấu kiếm</b>: nhanh, xa, vào rồi ra.</p>'
    ] },
    dung: { title: 'Đứng, thủ, thở', t: [
      '<ul><li>Hai chân rộng bằng vai, một trước một sau.</li><li>Tay ngang má. Cằm cúi.</li><li>Gót chân sau <b>hơi nhấc</b>.</li></ul>',
      '<p>Đấm xong thì tay về má. Đá xong thì chân về chỗ cũ. Nghe hiển nhiên. Chín phần mười lần ăn đòn của người mới là vì quên câu này.</p>',
      '<p>Thở ra ở mỗi đòn. Nín thở thì hai phút sau là hết pin. Người kinh nghiệm ra đòn sáu, bảy phần sức suốt hiệp, và chỉ dồn mười phần khi đã thấy chỗ hở.</p>'
    ] },
    dontay: { title: 'Đòn tay', t: [
      '<p>Bốn cú: thẳng trước, thẳng sau, móc, xốc. Học <b>hai cú đầu</b> là đủ cho ba tháng.' + C('damthang', 'Xem') + '</p>',
      '<p>Cú thẳng trước không để hạ ai. Nó để đo khoảng cách và che mắt. Cú thẳng sau mới có sức, vì hông và chân sau cùng xoay.</p>',
      '<p>Từ quyền Anh sang, bạn phải đứng cao hơn và ít cúi đầu hơn: chỗ bạn cúi xuống là chỗ một cái đầu gối hoặc cẳng chân đang tới.</p>'
    ] },
    donchan: { title: 'Đòn chân', t: [
      '<ul><li><b>Đá thấp</b> vào đùi: không đẹp, rất đau.' + C('dathap', 'Xem') + '</li><li><b>Đá giữa</b> vào sườn.' + C('dagiua', 'Xem') + '</li><li><b>Đá cao</b>: cần dẻo và cần đòn tay che.' + C('dacao', 'Xem') + '</li></ul>',
      '<p>Đá bằng <b>ống chân</b>, không bằng mu bàn chân. Xoay chân trụ cho gót hướng về đối thủ. Không xoay thì đầu gối trụ chịu hết.</p>',
      '<p>Đỡ đá thấp thì nhấc chân, đưa ống chân ra. Cả hai cùng đau, nhưng người đá đau hơn. Đùi ăn năm, sáu cú là chân nặng như chì; cuối trận người ta thua bằng chân, trong khi mặt vẫn nguyên.</p>'
    ] },
    noi: { title: 'Nối đòn: tay che, chân đánh', t: [
      '<p>Công thức đầu đời: <b>trái, phải, đá thấp</b>.' + C('lienhoan', 'Xem') + '</p>',
      '<p>Hai cú đấm làm đối thủ giơ tay và nhìn lên. Cẳng chân đi vào ở dưới. Tập chậm với bao cát, đếm to: một, hai, ba.</p>',
      '<p>Kết thúc chuỗi bằng một bước <b>ra góc</b>, đừng đứng lại ngắm. Đòn phản của đối thủ nhắm đúng chỗ bạn vừa đứng.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Phòng tập có ở hầu hết thành phố. Lớp “kickfit” chỉ đánh bao, không ai đánh bạn.</li><li>Mua: băng tay, găng 12 tới 14 oz, bọc răng. Bọc ống chân khi tập đôi.</li><li>Hai, ba buổi một tuần.</li></ul>',
      '<p>Đấu tập nhẹ chỉ bắt đầu sau vài tháng. Phòng nào cho người mới đấu thật tuần đầu thì về.</p>',
      '<p>Tháng 4/2026, đoàn Việt Nam có 52 người dự Cúp thế giới ở Thái Lan và mang về 32 huy chương vàng, đứng thứ ba, so với 4 huy chương vàng một năm trước đó. Môn này đang lớn rất nhanh ở ta. Nhưng SEA Games 2027 ở Malaysia đã bỏ kickboxing.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Jab, cross</b>: thẳng trước, thẳng sau.</li><li><b>Low kick</b>: đá thấp.' + C('dathap', 'Xem') + '</li><li><b>Combo</b>: chuỗi đòn.' + C('lienhoan', 'Xem') + '</li></ul>',
      '<ul><li><b>Check</b>: nhấc ống chân đỡ đá.</li><li><b>Teep</b>: đạp đẩy.</li><li><b>Southpaw</b>: người thuận tay trái, chân phải trước.</li></ul>',
      '<ul><li><b>WAKO</b>: liên đoàn kickboxing được Ủy ban Olympic quốc tế công nhận.</li><li><b>TKO</b>: trọng tài dừng trận.</li><li><b>Light contact</b>: đấu liên tục nhưng khống chế lực.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi đăng ký để giảm cân. Tôi ở lại vì tiếng “bộp” trên bao cát.', order: ['dung', 'dontay', 'donchan', 'noi', 'luat', 'batdau', 'thuatngu'],
      notes: { dung: 'Tay rơi xuống là thầy gõ nhẹ vào trán. Sáu tuần thì hết.', donchan: 'Đá bằng ống chân. Tôi đá bằng ngón chân, một lần.' } },
    { id: 'van-phong', name: 'Dân văn phòng', icon: '💼', intro: 'Bảy giờ tối tôi vào phòng với cả ngày họp trong vai. Tám giờ, nó rơi hết.', order: ['noi', 'dung', 'dontay', 'donchan', 'batdau', 'luat', 'thuatngu'],
      notes: { noi: 'Đếm một, hai, ba. Không còn chỗ trong đầu cho cái email.', batdau: 'Lớp không đối kháng là đủ cho tôi. Không ai cười.' } },
    { id: 'tu-taekwondo', name: 'Người từ taekwondo sang', icon: '🥋', intro: 'Chân tôi đẹp. Tay tôi để ở nhà.', order: ['luat', 'dontay', 'donchan', 'noi', 'dung', 'batdau', 'thuatngu'],
      notes: { luat: 'Hãy bắt đầu bằng point fighting. Rất gần với thứ mình đã biết.', dontay: 'Ba tháng đầu người ta đấm tôi mỗi khi tôi co chân.' } },
    { id: 'chi-em', name: 'Người nữ tập võ', icon: '💪', intro: 'Tôi không định đánh ai. Tôi định thôi rụt vai khi đi về khuya.', order: ['dung', 'donchan', 'dontay', 'batdau', 'noi', 'luat', 'thuatngu'],
      notes: { dung: 'Thế đứng đổi cách mình bước vào phòng họp.', batdau: 'Hỏi có bạn tập nữ không. Có thì vui hơn nhiều.' } },
    { id: 'tuoi-30', name: 'Người ngoài ba mươi', icon: '⏳', intro: 'Anh Hoàng 33 tuổi mới có tấm huy chương ấy. Tôi 38, tôi buộc băng tay.', order: ['batdau', 'dung', 'noi', 'donchan', 'dontay', 'luat', 'thuatngu'],
      notes: { batdau: 'Khởi động mười lăm phút. Tuổi này không phải để vội.', donchan: 'Hông cứng thì đá thấp. Đá thấp thắng nhiều trận hơn đá cao.' } }
  ],
  close: { title: 'Lời kết: trở lại hiệp hai', verb: 'tập', t: [
    '<p>Trọng tài khoát tay. Hai mươi ba năm gói lại trong hiệp hai.' + C('hoang', '▸ Xem lại') + '</p>',
    '<p>Anh Hoàng kể sau giải sẽ dành thời gian cho gia đình, cho công việc, và cho câu lạc bộ của mình. Anh còn muốn nuôi tiếp một quán cơm chay không đồng.</p>',
    '<p>Trên bao cát ở phòng anh chắc có một chỗ lõm, do hàng vạn cú đá vào đúng một điểm. <b>Người ta gọi đó là tài năng.</b>' + C('lienhoan', '▸ Một, hai, ba') + '</p>'
  ], challenge: [
    '<p>Bấm lần lượt bốn luật và nhìn hình người ở dưới trái. Vùng nào sáng thêm?</p>',
    '<p>Đứng trước gương, hai tay ngang má, hai phút. Không đấm. Chỉ giữ. Bạn sẽ hiểu.</p>',
    '<p>Nghĩ tới một việc bạn còn bỏ dở. Đặt cho nó một “giải cuối cùng”, có ngày tháng hẳn hoi.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bọc răng, băng tay, bọc ống chân khi tập đôi. Không mượn bọc răng.</li><li>Choáng, nhức đầu, buồn nôn sau đòn vào đầu: dừng, đi khám, nghỉ tới khi bác sĩ cho phép.</li><li>Xoay chân trụ khi đá. Đau gối thì nghỉ, đừng băng lại rồi tập tiếp.</li><li>Có bệnh tim, huyết áp cao, đang mang thai: hỏi bác sĩ trước.</li></ul>',
  next: [
    ['Muay Thái', 'Thêm chỏ, thêm ôm ghì, thêm nhạc.'],
    ['Quyền Anh', 'Bớt chân, để hiểu tay.'],
    ['Việc còn dở', 'Đặt ngày cho nó.']
  ]
};
window.GUIDE.deep = {
  donchan: [
    ['Phép tính: vì sao xoay hông thì chân nặng hơn', '<div class="calc">chỉ vung cẳng chân: chừng 4 kg, 10 m/giây → ½ × 4 × 10² = 200 J<br>vung cả chân cùng hông xoay: chừng 11 kg, 9 m/giây → ½ × 11 × 9² ≈ 450 J</div><p>Chậm hơn một chút mà năng lượng gấp đôi, vì có thêm khối lượng đi cùng. Khối lượng chân lấy cho người 65 ký (cả chân chừng 16 đến 17% cơ thể); tốc độ là giả định.</p>']
  ],
  luat: [
    ['Số liệu: bốn luật đặt cạnh nhau', '<table class="mini"><tr><td>Point fighting</td><td>từ thắt lưng lên, chạm là dừng</td></tr><tr><td>Full contact</td><td>từ thắt lưng lên, đánh liên tục</td></tr><tr><td>Low kick</td><td>thêm đá đùi</td></tr><tr><td>K-1</td><td>thêm gối, ôm rất ngắn</td></tr><tr><td>Chỏ</td><td>cấm ở cả bốn</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Tên gọi ra đời ở <b>Nhật Bản</b> những năm 1960, do ông bầu Osamu Noguchi đặt cho kiểu đấu pha Muay với karate. Nay mạnh ở Hà Lan, Nga, Uzbekistan, Thổ Nhĩ Kỳ, Thái Lan.</p>',
    '<p>Môn này không có ở Olympic, nhưng có ở World Games. Hoàng Thị Thùy Giang lấy huy chương vàng SEA Games 33 ở nội dung point fighting 50 ký.</p>',
    '<p>Mới xem thì chọn luật K-1: nhanh, ít ôm, hiểu ngay. Muốn thấy tốc độ thuần túy thì xem point fighting. Hai thứ ấy trông như hai môn khác nhau.</p>'
  ],
  events: [
    ['Vô địch thế giới WAKO', 'tháng 11/2027', 'Tashkent, Uzbekistan', 'kênh của WAKO'],
    ['Giải vô địch quốc gia', 'hằng năm; lịch 2027 chưa thấy công bố', 'Việt Nam', 'trang Cục Thể dục thể thao'],
    ['SEA Games 34', 'không có kickboxing', 'Malaysia, tháng 9/2027', 'xem Muay Thái và wushu thay vào nếu có trong lịch']
  ]
};
})();
