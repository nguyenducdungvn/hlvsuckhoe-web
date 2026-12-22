/* Nội dung bài "Nghỉ ngơi trong 12 tuần" – khung ở js/guide.js, minh họa ở stage-nghi-12-tuan.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nghi-12-tuan-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mười người, hai lần mười bốn đêm', t: [
    '<p>Mười người thừa cân vào ở trong một phòng nghiên cứu tại Chicago. Họ ăn kiêng hai đợt, mỗi đợt <b>14 ngày</b>, cùng khẩu phần. Chỉ một thứ khác: đợt này được nằm ngủ 8 tiếng rưỡi, đợt kia 5 tiếng rưỡi.</p><p>Cân giảm gần như nhau. Nhưng khi ngủ ít, thứ mất đi phần lớn <b>không phải mỡ</b>.' + C('ngu14', 'Xem mất gì') + '</p>',
    '<p>Ngủ đủ: mất 1,4 kg mỡ. Ngủ thiếu: 0,6 kg mỡ, còn phần nạc thì mất 2,4 kg. Nói cách khác, cái cân bảo hai đợt như nhau, và cái cân đã nói dối.' + C('ngu14', 'Bốn thanh') + '</p>',
    '<p>Bài này coi nghỉ là <b>một phần của giáo án</b>, có liều lượng như tạ: ngủ mấy tiếng, cách mấy ngày, tuần nào nhẹ. Và nó tách điều đã đo được với điều mới chỉ là thói quen của giới tập tạ.' + C('g72', 'Cách ba ngày') + C('tuannhe', 'Tuần nhẹ') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cơ lớn lên lúc bạn không làm gì', t: [
    '<p>Trong phòng tập, bạn chỉ <b>đặt hàng</b>. Hàng được làm ở nhà, lúc ăn, lúc ngủ, lúc ngồi nhìn mưa.' + C('g72', 'Hai buổi, và khoảng giữa') + '</p>',
    '<p>Người Việt có câu “ăn được ngủ được là tiên”. Dân thể hình nói dài hơn, tốn tiền hơn, rồi cũng về lại đúng câu ấy.</p>',
    '<p>Biết nghỉ còn là một kiểu tự tin. Người sợ mất cơ sau hai ngày nghỉ thường là người chưa tin vào những gì mình đã làm. Số liệu đứng về phía người chịu nghỉ.' + C('nghi10', 'Nghỉ hẳn mười tuần') + '</p>'
  ] },
  blocks: {
    ngu: { title: 'Ngủ: bài tập số một', t: [
      '<p>Người lớn cần <b>từ bảy tiếng trở lên</b>. Đang tập nặng thì nhắm tới bảy tiếng rưỡi, tám tiếng.' + C('ngu14', 'Vì sao') + '</p><p>Một đêm thức trắng không phá hỏng gì lớn, nhưng hôm sau đừng tập nặng.' + C('motdem', 'Ngày hôm sau') + '</p>',
      '<p>Sau một đêm trắng, 13 người trẻ có tốc độ xây đạm cơ giảm 18%, testosterone giảm 24%, cortisol tăng 21%. Việc nên làm: đi bộ, ăn đủ đạm, tối đi ngủ sớm, dời buổi tập một ngày.' + C('motdem', 'Ba con số') + C('nguit', 'Đèn vàng') + '</p>',
      '<p>Mẹo có tác dụng thật đa phần nhàm chán: dậy cùng một giờ kể cả Chủ nhật, phòng tối và mát, cà phê dừng trước giờ ngủ tám tiếng, tập nặng xong cách giờ ngủ ít nhất một tiếng rưỡi. Bột trước tập buổi tối thường chứa rất nhiều caffeine, đó hay là thủ phạm.</p>'
    ] },
    khoang: { title: 'Bao lâu thì tập lại cùng một nhóm cơ?', t: [
      '<p>Khoảng <b>hai tới ba ngày</b>. Trong lúc ấy cứ tập nhóm khác: hôm nay ngực, mai chân, là ổn.' + C('g72', 'Cách ba ngày') + C('g24', 'Ngày nào cũng tập') + '</p>',
      '<p>Còn hơi mỏi có tập được không? Được, nếu mỏi giảm hẳn sau khởi động và mức tạ không tụt. Đau tới mức xuống cầu thang phải vịn thì chờ thêm một ngày. Nhức nhiều <b>không</b> có nghĩa là tập tốt, nó thường báo rằng bạn vừa làm thứ gì lạ.' + C('nhuc', 'Bấm “nhức quá hai ngày”') + '</p>',
      '<p>Mỗi tuần một lần cũng lên cơ, nếu buổi ấy đủ hiệp.' + C('g168', 'Cách bảy ngày') + ' Chỗ yếu của cách đó là phải nhồi: tới hiệp thứ mười, mười hai cho cùng một nhóm cơ thì hiệp nào cũng mệt. Chia đôi ra hai buổi thì mỗi hiệp khỏe hơn. Đường cong trong hình là mô hình để hiểu ý, không phải số đo.</p>'
    ] },
    den: { title: 'Sáng nay tập hay nghỉ?', t: [
      '<p>Bấm những dấu hiệu đúng với bạn sáng nay. <b>Đèn xanh</b> thì đi tập, <b>vàng</b> thì tập nửa buổi, <b>đỏ</b> thì nghỉ hoặc đi bộ.' + C('nguit', 'Ngủ ít') + C('cau', 'Chán tập') + C('khop', 'Đau khớp') + '</p>',
      '<p>Hai dấu hiệu nên coi trọng nhất: <b>tạ tụt hai buổi liền</b> dù ăn ngủ bình thường, và <b>đau nhói ở khớp</b>. Cái đầu bảo bạn đang mệt tích lũy, cái sau bảo có chỗ đang quá tải. Chán tập một hôm thì chưa nói lên gì.' + C('tatut', 'Tạ tụt') + C('khop', 'Khớp') + '</p>',
      '<p>Nhịp tim lúc vừa thức dậy cao hơn thường lệ chừng mười nhịp có thể là sắp ốm, thiếu ngủ, hay mệt.' + C('timnhanh', 'Bấm thử') + ' Đồng hồ thông minh cho nhiều chỉ số hơn, như biến thiên nhịp tim, nhưng từng ngày lên xuống rất nhiễu. Nhìn xu hướng cả tuần, đừng để cái đồng hồ quyết định thay cho mình.</p>'
    ] },
    nhe: { title: 'Tuần 6 và tuần 12: tuần nhẹ', t: [
      '<p>Vẫn tới phòng tập đủ buổi. <b>Bớt một nửa số hiệp</b>, bớt tạ một chút. Về sớm, ngủ sớm.' + C('tuannhe', 'Người ta làm thế nào') + '</p>',
      '<p>Hỏi 246 người thi sức mạnh và thể hình: trung bình cứ 5,6 tuần họ có một tuần nhẹ, kéo dài 6,4 ngày. Lịch 12 tuần đặt nó ở tuần 6 và 12 là theo thói quen ấy.' + C('tuannhe', 'Hai con số') + '</p>',
      '<p>Nói thật: bằng chứng rằng tuần nhẹ giúp cơ lớn nhanh hơn thì <b>chưa có</b>. Một thí nghiệm cho nghỉ hẳn một tuần giữa chín tuần: cơ to như nhau, sức tăng kém hơn một chút. Vì vậy ở đây là tập nhẹ chứ không nghỉ hẳn, và lý do là để khớp và đầu óc dễ thở, để bạn còn đi tiếp tới tuần 12.</p>'
    ] },
    da: { title: 'Tắm đá, xoa bóp, giãn cơ, xông hơi', t: [
      '<ul><li><b>Xoa bóp</b>: đỡ nhức thật.</li><li><b>Đi bộ nhẹ</b>: miễn phí, dễ chịu.</li><li><b>Tắm đá ngay sau buổi tạ</b>: đỡ nhức, nhưng cơ lên kém hơn.' + C('tamda', 'Xem') + '</li></ul>',
      '<p>21 người tập 12 tuần. Nhóm đạp xe nhẹ sau buổi tập có sợi cơ to thêm 17%. Nhóm ngâm nước lạnh mười phút thì không thấy tăng rõ. Nên trong 12 tuần xây cơ, để đá cho cốc trà. Mùa thi đấu dày trận thì lại là chuyện khác.' + C('tamda', 'Hai thanh') + '</p>',
      '<p>Tổng hợp 99 nghiên cứu về hồi phục: xoa bóp giảm nhức và mệt nhiều nhất, giãn cơ sau tập thì gần như không giảm nhức. Giãn cơ vẫn tốt cho độ dẻo, chỉ đừng trông vào nó để hết đau. Còn xông hơi: dễ chịu, bằng chứng cho cơ bắp còn mỏng, và nhớ uống nước.</p>'
    ] },
    mat: { title: 'Nghỉ dài có mất cơ không?', t: [
      '<p>Về quê ăn Tết hai tuần: <b>gần như không mất gì</b>. Quần áo thấy lỏng ra vì cơ bớt nước, vài buổi là đầy lại.' + C('nghi10', 'Nghỉ tới mười tuần') + '</p>',
      '<p>Thí nghiệm ở Phần Lan: một nhóm tập 20 tuần liền, nhóm kia tập 10, nghỉ hẳn 10, rồi tập lại 10. Lúc nghỉ có mất, nhưng khoảng năm tuần đầu trở lại lấy về gần hết. Tới cuối, hai nhóm <b>bằng nhau</b>.' + C('nghi10', 'Đường màu cam') + '</p>',
      '<p>Vì sao nhanh thế? Có hai cách giải thích: nhân tế bào thêm vào sợi cơ lúc tập vẫn nằm lại khi nghỉ, và hệ thần kinh nhớ động tác. Cái đầu còn đang tranh cãi ở người. Dù cách nào đúng, người từng tập là người có vốn.</p>'
    ] },
    ngay: { title: 'Ngày nghỉ làm gì?', t: [
      '<p>Đi bộ 20 – 40 phút, nấu ăn cho mấy hôm tới, ngủ trưa một chút. <b>Vẫn ăn đủ đạm</b>: cơ đang xây trong hôm nay, không phải hôm qua.' + C('g72', 'Khoảng giữa hai buổi') + '</p>',
      '<p>Chơi thể thao vui vào ngày nghỉ được không? Được: cầu lông nhẹ, bơi, đạp xe. Đá bóng hết mình 90 phút thì phải tính nó là một buổi chân. Lịch bốn buổi có thứ Tư và cuối tuần để chỗ cho việc đó. Xem <a href="lich-12-tuan-cho-nguoi-moi.html">lịch 12 tuần</a>.</p>',
      '<p>Căng thẳng công việc cũng lấy từ cùng một cái ví. Tuần có hạn chót, con ốm, hay chuyển nhà thì tự coi là tuần nhẹ, dù lịch ghi khác.' + C('cau', 'Cáu, chán tập') + ' Muốn học cách thở để dễ ngủ, có bài <a href="https://gieomamsuckhoe.com/bai-viet/tho-4-7-8-truoc-khi-ngu.html" rel="noopener">thở 4-7-8</a>.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hồi phục</b>: khoảng thời gian để cơ thể lấy lại sức.</li><li><b>Tuần nhẹ</b>: tuần tập ít hơn có chủ ý.</li><li><b>Phần nạc</b>: mọi thứ không phải mỡ: cơ, nước, nội tạng, xương.</li></ul>',
      '<ul><li><b>Nhức muộn</b>: ê ẩm một, hai ngày sau buổi tập lạ.</li><li><b>Hồi phục chủ động</b>: vận động nhẹ thay vì nằm yên.</li><li><b>Cortisol</b>: nội tiết tố tăng khi căng thẳng.</li></ul>',
      '<ul><li><b>DOMS</b>: nhức cơ khởi phát muộn.</li><li><b>MPS</b>: tốc độ tổng hợp đạm cơ.</li><li><b>Tập quá mức</b> (overtraining): tụt sức kéo dài hàng tháng, hiếm ở người tập phong trào.</li><li><b>HRV</b>: biến thiên nhịp tim.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'cu-dem', name: 'Người hay thức khuya', icon: '🌙', intro: 'Một giờ sáng tôi vẫn xem video hướng dẫn hồi phục.', order: ['ngu', 'den', 'khoang', 'ngay', 'nhe', 'da', 'mat', 'thuatngu'], notes: { ngu: 'Tắt video này và đi ngủ. Bài này vẫn ở đây sáng mai.', den: 'Hai đêm liền dưới 6 tiếng thì tự coi là đèn vàng.' } },
    { id: 'so-nghi', name: 'Người sợ nghỉ', icon: '😰', intro: 'Nghỉ một hôm là tôi thấy mình nhỏ đi trong gương.', order: ['mat', 'nhe', 'khoang', 'den', 'ngay', 'ngu', 'da', 'thuatngu'], notes: { mat: 'Cái bạn thấy là nước và đường dự trữ. Hai bữa cơm là về.', nhe: 'Nếu nghỉ tập làm bạn lo tới mất ngủ, hãy nói chuyện với một người chuyên môn.' } },
    { id: 'bo-me', name: 'Bố mẹ có con nhỏ', icon: '🍼', intro: 'Bảy tiếng ngủ liền là chuyện của người khác. Tôi thì ba khúc.', order: ['den', 'ngu', 'ngay', 'khoang', 'nhe', 'mat', 'da', 'thuatngu'], notes: { den: 'Giai đoạn này đèn vàng là màu bình thường. Nửa buổi vẫn là một buổi.', ngu: 'Giấc trưa 20 phút không thay được đêm, nhưng cứu được buổi chiều.' } },
    { id: 'lon-tuoi', name: 'Người trên năm mươi', icon: '🌿', intro: 'Tôi nhức lâu hơn hồi trẻ. Có phải tập ít đi không?', order: ['khoang', 'den', 'nhe', 'ngay', 'ngu', 'da', 'mat', 'thuatngu'], notes: { khoang: 'Để cách ba ngày cho cùng một nhóm cơ. Ba buổi cả người thì đổi bài giữa các buổi.', nhe: 'Tuần nhẹ mỗi bốn tuần là hợp lý hơn sáu.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: 'Cái nào đã đo, cái nào chỉ là truyền miệng? Tách ra cho tôi.', order: ['ngu', 'da', 'nhe', 'mat', 'khoang', 'den', 'ngay', 'thuatngu'], notes: { nhe: 'Đây là chỗ thói quen đi trước bằng chứng.', ngu: '10 người và 13 người. Nhỏ, nhưng mỗi người là đối chứng của chính mình.' } }
  ],
  close: { title: 'Lời kết: ba tiếng mỗi đêm', verb: 'nghỉ', t: [
    '<p>Mười người ở Chicago không tập thêm gì, không ăn khác gì. Họ chỉ được nằm trên giường thêm ba tiếng, và cơ thể chọn đốt mỡ thay vì đốt phần nạc. Tối nay, đi ngủ sớm nhé.' + C('ngu14', '▸ Xem lại') + '</p>',
    '<p>Ngủ đủ, cách hai ba ngày, hai tuần nhẹ, đi bộ ngày nghỉ. Danh sách ngắn, không phải mua gì.' + C('tuannhe', '▸ Tuần nhẹ') + '</p>',
    '<p>Nghiên cứu nghỉ ngơi còn nhiều khoảng trống. Nhưng những điều chắc nhất lại rẻ nhất: ngủ và kiên nhẫn. Thứ đắt tiền hơn, như bồn nước đá, lại là thứ cần cân nhắc.' + C('tamda', '▸ Bồn nước đá') + '</p>'
  ], challenge: [
    '<p>Tối nay: đặt chuông báo <b>đi ngủ</b>, không phải báo thức. Lấy giờ dậy trừ đi tám tiếng.</p>',
    '<p>Một tuần liền, mỗi sáng ghi ba thứ: mấy tiếng ngủ, nhịp tim lúc vừa thức, và màu đèn theo bạn đoán. Cuối tuần so với mức tạ.</p>',
    '<p>Tuần 6, làm đúng tuần nhẹ. Tuần 7, ghi mức tạ của năm bài chính và so với tuần 5. Có gì đổi không? Cỡ mẫu là một, nhưng đó là bạn.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Mất ngủ quá ba tháng, ngủ ngáy kèm ngưng thở, ban ngày gật gù: đi khám giấc ngủ.</li><li>Mệt kéo dài nhiều tuần dù đã nghỉ, sụt cân, hồi hộp, mất kinh: đi khám, không phải chuyện giáo án.</li><li>Đừng dùng thuốc giảm đau để tập xuyên qua cơn đau khớp.</li><li>Ngâm nước lạnh, xông hơi nóng: người bệnh tim, huyết áp cao, đang mang thai cần hỏi bác sĩ. Không làm một mình, không làm sau khi uống rượu.</li><li>Nhức dữ dội, cơ sưng, nước tiểu sẫm màu: đi cấp cứu.</li></ul>',
  next: [['Ngủ trưa của người tập chiều', 'Bao lâu là vừa, lúc nào là muộn.'], ['Cà phê trước tập', 'Liều, giờ, và cái giá buổi tối.'], ['Trở lại sau chấn thương', 'Bốn nấc, không nhảy cóc.']]
};
window.GUIDE.deep = {
  ngu: [['Số liệu: hai đợt ăn kiêng, hai giờ ngủ', '<table class="mini"><tr><th>Nằm ngủ</th><th>Mỡ mất</th><th>Nạc mất</th></tr><tr><td>8,5 tiếng</td><td>1,4 kg</td><td>1,5 kg</td></tr><tr><td>5,5 tiếng</td><td>0,6 kg</td><td>2,4 kg</td></tr></table><p>10 người thừa cân, trung niên, không tập tạ, 14 ngày mỗi đợt. Nedeltcheva và cộng sự, 2010. Phần nạc gồm cả nước. Người có tập tạ và đủ đạm sẽ mất nạc ít hơn.</p>']],
  khoang: [['Cơ chế: vì sao không phải nghỉ càng lâu càng tốt?', '<div class="calc">Sau một buổi tập, có hai thứ cùng tồn tại:<br>Mệt: lớn, tan nhanh (vài ngày).<br>Thích nghi: nhỏ, tan chậm (vài tuần).<br>Sức hôm nay = nền + thích nghi − mệt.<br>Tập lại khi mệt đã tan mà thích nghi còn: đường đi lên.</div><p>Mô hình thể lực – mệt mỏi, ra đời từ những năm 1970. Các hằng số trong hình do người viết chọn để minh họa.</p>']],
  da: [['Tranh luận: có nên bỏ hẳn nước lạnh?', '<p class="debate"><b>Bỏ:</b> phản ứng viêm sau tập là một phần của tín hiệu xây cơ, làm lạnh là vặn nhỏ tín hiệu. <b>Giữ:</b> ngâm cách buổi tập nhiều giờ, hoặc vào ngày không tập tạ, thì có lẽ ít hại hơn, mà nhiều người thấy tỉnh táo dễ chịu. Thích thì để vào buổi sáng ngày nghỉ.</p>']],
  mat: [['Lịch sử ít người biết: tuần nhẹ ra đời từ đâu?', '<p>Các huấn luyện viên cử tạ Đông Âu giữa thế kỷ 20 đã xếp tuần nặng, tuần nhẹ xen nhau, vì lực sĩ của họ tập gần như mỗi ngày. Thói quen ấy lan sang phòng tập của người thường. Bạn tập bốn buổi một tuần, nên cần nó ít hơn họ.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Không có giải nào chấm ai nghỉ giỏi hơn. Nhưng ở mọi giải <b>thể hình</b>, người nghỉ sai trong tuần cuối lộ ra ngay trên sân khấu: da phù, cơ xẹp, mặt mệt.</p>', '<p>Các đội thể thao lớn giờ có người lo riêng giấc ngủ cho vận động viên, nhất là khi bay lệch múi giờ. Văn hóa nghỉ trưa của người Việt là một lợi thế mà nhiều nước đang cố học lại.</p>', '<p>Xem giải, để ý khoảng cách giữa vòng loại và chung kết. Ở Mr. Olympia hai phần này thường nằm ở hai ngày khác nhau: thí sinh phải ăn, ngủ, giữ nước đúng trong một đêm. Có người đổi hạng vì cái đêm ấy. Chuyện chấm điểm ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
