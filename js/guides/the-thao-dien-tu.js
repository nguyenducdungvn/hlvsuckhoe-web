/* Nội dung bài "Thể thao điện tử cho người mới và phụ huynh" – khung ở js/guide.js, minh họa ở stage-the-thao-dien-tu.js
   Viết 22/12/2026. SEA Games 33 theo CellphoneS Sforum; ASIAD 20 theo VTC News; giờ tập, mỏi mắt theo Mayo Clinic; chấn thương của Uzi, Faker theo Fortune; nội dung SEA Games 34 theo TalkEsport. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'the-thao-dien-tu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: mười ba ván', t: [
    '<p>Ngày 16/12/2025, Thái Lan. Năm cô gái Việt Nam ngồi thành một hàng, đeo tai nghe, mỗi người một chiếc điện thoại. Hai ngày, <b>mười ba ván, thắng cả mười ba</b>.' + C('chungket', 'Xem') + '</p>',
    '<p>Đó là huy chương vàng thể thao điện tử <b>đầu tiên</b> của Việt Nam ở SEA Games, môn Liên Quân Mobile nữ. Có lẽ ở nhiều nhà, cùng lúc ấy, một người mẹ đang nói: “Bỏ cái điện thoại xuống”.</p>',
    '<p>Cả hai đều đúng. Bài này viết cho cả hai: người muốn chơi cho hay, và người đang đứng ngoài cửa phòng, tay cầm đĩa trái cây, không biết nên gõ cửa hay nên giận.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: năm người nghĩ cùng một lúc', t: [
    '<p>Nhìn ngoài thì rối: chớp nháy, chữ bay. Nhìn trên <b>bản đồ</b> thì thấy ngay: năm chấm nhỏ tản ra, rồi bỗng tụ lại đúng một chỗ.' + C('muctieu', 'Xem') + '</p>',
    '<p>Không ai chỉ tay. Họ chỉ nói hai chữ trong tai nghe. Giống một đàn chim đổi hướng.</p>',
    '<p>Có nhà nghiên cứu ví tuyển thủ với <b>nhạc công và vũ công</b> hơn là với vận động viên điền kinh: động tác nhỏ, cực chính xác, lặp hàng nghìn lần, và chấn thương cũng ở cổ tay. Tôi thấy ví thế đẹp. Mẹ tôi mà nghe chắc vẫn bảo đi ngủ.</p>'
  ] },
  blocks: {
    lagi: { title: 'Thể thao điện tử là gì', t: [
      '<p>Chơi game <b>có luật thi đấu, có đội, có trọng tài, có giải</b>. Không phải cứ chơi game là thể thao điện tử, như đá bóng ngoài ngõ chưa phải là V-League.</p>',
      '<ul><li><b>Đấu trường năm người</b>: Liên Quân, Liên Minh Huyền Thoại.' + C('vitri', 'Xem') + '</li><li><b>Bắn súng</b>, sinh tồn.</li><li><b>Bóng đá, đua xe</b>, đối kháng một chọi một.</li></ul>',
      '<p>Môn này có huy chương chính thức ở ASIAD từ 2023. Ở ASIAD 20 năm 2026, Việt Nam được hai huy chương đồng, NARAKA và Liên Minh Huyền Thoại, hai huy chương đầu tiên của ta ở sân chơi ấy.</p>'
    ] },
    bando: { title: 'Đọc bản đồ trước, bấm nút sau', t: [
      '<p>Hai đội, ba con đường. Ai phá được <b>nhà chính</b> bên kia thì thắng. Chỉ thế.' + C('vitri', 'Xem') + '</p>',
      '<p>Mỗi đội năm vai: đường đơn, đi rừng, đường giữa, xạ thủ, trợ thủ. Người mới liếc <b>bản đồ nhỏ</b> ở góc màn hình năm giây một lần.</p>',
      '<p>Trước khi đánh, <b>đếm người</b>. Năm đấu bốn không phải hơn một chút, mà hơn hẳn.' + C('giaotranh', 'Xem') + ' Còn khi đối thủ dồn hết về một phía thì phía kia đang trống.' + C('muctieu', 'Xem') + '</p>'
    ] },
    phanxa: { title: 'Phản xạ: nhanh tới đâu là đủ', t: [
      '<p>Thử ngay: màn hình xanh thì bấm. Phần lớn mọi người quanh <b>250 phần nghìn giây</b>.' + C('phanxa', 'Thử') + '</p>',
      '<p>Tập nhiều thì nhanh hơn chút ít. Thứ tập được nhiều hơn là <b>đoán trước</b>: biết đối thủ sắp ở đâu thì không cần nhanh.</p>',
      '<p>Người mới bấm chừng 50 thao tác mỗi phút, dân chuyên 500 tới 600. Phần nhiều trong số ấy là để giữ nhịp tay. Bấm loạn cho nhiều thì chỉ hỏng nút.</p>'
    ] },
    tapluyen: { title: 'Tập, không phải cày', t: [
      '<p>Cày là chơi ván thứ mười để gỡ ván thứ chín. Tập là <b>một mục tiêu mỗi buổi</b>: hôm nay chỉ học đếm người.</p>',
      '<ol><li>10 phút khởi động.</li><li>Hai, ba ván, có mục tiêu.</li><li>Xem lại <b>một</b> pha thua.</li><li>Dừng, kể cả đang thắng.</li></ol>',
      '<p>Thua hai ván liền thì nghỉ. Đầu nóng chơi dở, ai cũng biết, chẳng ai nghỉ. Tuyển thủ chuyên nghiệp tập từ năm tiếng rưỡi tới mười tiếng mỗi ngày, có huấn luyện viên, có bác sĩ, có lương. Thiếu ba thứ sau thì đừng chép thứ đầu.</p>'
    ] },
    coithe: { title: 'Cổ tay, mắt, giấc ngủ', t: [
      '<ul><li>Ngồi tựa lưng, khuỷu vuông góc.' + C('tuthe', 'Xem') + '</li><li>Cứ 20 phút nhìn xa 20 giây.' + C('nhinxa', 'Xem') + '</li><li>Tắt máy một tiếng trước khi ngủ.</li></ul>',
      '<p>Uzi, một trong những xạ thủ hay nhất thế giới, giải nghệ năm <b>25 tuổi</b> vì tay và cổ tay. Faker nghỉ cả tháng năm 2023 vì đau dây thần kinh ở khuỷu, chữa xong trở lại, rồi vô địch thế giới ba năm liền.</p>',
      '<p>Khác nhau giữa hai câu chuyện có nhiều lý do, nhưng bài học cho chúng ta thì một: <b>tê ngón út, đau quá một tuần thì đi khám</b>. Đội mạnh nào giờ cũng có giờ tập thể lực. Chạy bộ không làm bạn bấm nhanh hơn, nó làm ván thứ năm không tệ hơn ván đầu.</p>'
    ] },
    phuhuynh: { title: 'Cho bố mẹ đứng ngoài cửa', t: [
      '<ul><li>Hỏi “<b>còn mấy phút hết ván?</b>”, đừng rút điện. Bỏ giữa chừng là bỏ bốn người bạn.</li><li>Giao hẹn theo <b>ván</b>, không theo phút.</li></ul>',
      '<p>Nên: bài vở và ngủ đủ xong rồi mới chơi; máy để phòng chung; khóa chức năng mua. Đáng lo khi con <b>bỏ ăn, bỏ ngủ, bỏ bạn, nói dối</b> về chuyện chơi suốt nhiều tháng. Khi ấy hãy tìm bác sĩ tâm lý, đừng chỉ tịch thu.</p>',
      '<p>Con bảo muốn làm tuyển thủ? Hỏi con đang hạng mấy, tập gì, xem lại trận nào. Số người sống được bằng nghề này rất ít, và nghề ngắn. Nhưng quanh nó có bình luận, tổ chức giải, lập trình, dựng hình. Ngồi xem con đánh một ván đi. Con sẽ giải thích liền ba mươi phút, dài hơn mọi cuộc nói chuyện trong tháng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Lính</b>: quân máy tự đi, hạ được thì có vàng.</li><li><b>Trụ</b>: tháp canh trên đường.</li><li><b>Gank</b>: kéo người tới úp sọt.</li></ul>',
      '<ul><li><b>Đi rừng</b>: vai chơi giữa các đường.' + C('vitri', 'Xem') + '</li><li><b>Meta</b>: lối chơi đang mạnh ở bản cập nhật này.</li><li><b>Cấm chọn</b>: phần chọn tướng trước ván.</li></ul>',
      '<ul><li><b>APM</b>: số thao tác mỗi phút.</li><li><b>Macro, micro</b>: đi nước lớn, xử lý từng ngón tay.' + C('muctieu', 'Xem') + '</li><li><b>Tilt</b>: cay cú nên chơi dở.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Ván đầu tôi chết mười hai lần. Đồng đội im lặng. Im lặng là nặng nhất.', order: ['lagi', 'bando', 'tapluyen', 'phanxa', 'coithe', 'thuatngu', 'phuhuynh'],
      notes: { bando: 'Hôm tôi bắt đầu nhìn bản đồ nhỏ, tôi chết còn sáu.', tapluyen: 'Chơi một tướng. Một thôi. Hai tuần.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩', intro: 'Tôi định vào mắng. Rồi tôi thấy nó đang động viên một đứa bạn vừa thua.', order: ['phuhuynh', 'coithe', 'lagi', 'tapluyen', 'bando', 'phanxa', 'thuatngu'],
      notes: { phuhuynh: 'Hẹn “hai ván” thì nó giữ lời. Hẹn “ba mươi phút” thì cãi nhau.', lagi: 'Hóa ra có luật thật.' } },
    { id: 'hoc-sinh', name: 'Học sinh', icon: '🎒', intro: 'Con muốn làm tuyển thủ. Mẹ bảo mẹ cũng từng muốn làm ca sĩ.', order: ['tapluyen', 'bando', 'phanxa', 'phuhuynh', 'coithe', 'lagi', 'thuatngu'],
      notes: { tapluyen: 'Xem lại trận thua. Đau hơn học toán, và có ích y như thế.', phuhuynh: 'Đưa bố mẹ đọc mục này. Đọc trước đã, kẻo hối hận.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '🎧', intro: 'Tôi không dạy tay. Tay các em nhanh hơn tôi. Tôi dạy bình tĩnh.', order: ['bando', 'tapluyen', 'coithe', 'phanxa', 'lagi', 'phuhuynh', 'thuatngu'],
      notes: { bando: 'Ai hô thì chỉ một người hô.', coithe: 'Tôi bắt cả đội ngủ trước mười hai giờ. Bị ghét. Vẫn thắng.' } },
    { id: 'khan-gia', name: 'Khán giả', icon: '📣', intro: 'Năm phút đầu tôi không hiểu gì. Phút thứ hai mươi tôi đứng lên ghế.', order: ['lagi', 'bando', 'thuatngu', 'phanxa', 'tapluyen', 'coithe', 'phuhuynh'],
      notes: { bando: 'Xem bản đồ nhỏ. Đánh nhau thì đằng nào cũng có chiếu lại.', lagi: 'Chọn một đội để theo. Khóc cùng họ, thế là thành người hâm mộ.' } }
  ],
  close: { title: 'Lời kết: trở lại hàng ghế ấy', verb: 'chơi', t: [
    '<p>Ván thứ mười ba xong. Năm chiếc điện thoại úp xuống bàn. Năm người quay sang ôm nhau.' + C('chungket', '▸ Xem lại') + '</p>',
    '<p>Trong danh sách công bố cho SEA Games 2027, Liên Quân chỉ còn nội dung nam. Nội dung các cô vừa vô địch không có tên. Huy chương thì vẫn ở đó.</p>',
    '<p>Bạn nào đang chơi: hết ván này thì nhìn ra cửa sổ hai mươi giây nhé.' + C('nhinxa', '▸ Hai mươi giây') + ' Còn ai đang đứng ngoài cửa: gõ đi. Hỏi “còn mấy phút?”.</p>'
  ], challenge: [
    '<p>Thử phản xạ năm lần, ghi số ở giữa. Mai ngủ đủ rồi thử lại.</p>',
    '<p>Ván tới, cứ năm giây liếc bản đồ nhỏ một lần. Đếm xem quên bao nhiêu lần.</p>',
    '<p>Xem một trận chuyên nghiệp, che nửa màn hình, chỉ nhìn bản đồ. Đoán chỗ đánh nhau tiếp theo.</p>'
  ] },
  warn: '<p><b>Lưu ý</b></p><ul><li>Trẻ em: chơi sau khi học, vận động và ngủ đủ (6–12 tuổi cần 9–12 tiếng, 13–18 tuổi cần 8–10 tiếng). Xem độ tuổi ghi trên từng trò.</li><li>Tê, đau cổ tay hay khuỷu quá một tuần: nghỉ và đi khám.</li><li>Không cho ai mật khẩu, mã xác nhận, dù họ bảo là bạn cùng đội. Không mua bán tài khoản.</li><li>Không cá cược. Dính vào cá cược là hết đường thi đấu.</li></ul>',
  next: [
    ['Cờ vua', 'Cũng thi đấu ngồi, cũng mệt thật.'],
    ['Cờ vây', 'Đọc bản đồ kiểu ba nghìn năm trước.'],
    ['Đi bộ hằng ngày', 'Thuốc giải cho năm ván liền.']
  ]
};
window.GUIDE.deep = {
  bando: [
    ['Phép tính: năm đấu bốn', '<div class="calc">sức một nhóm tăng theo bình phương số người<br>5² = 25, 4² = 16, chênh 9 → √9 = 3<br>bên năm người thắng và còn chừng ba người</div><p>Mô hình Lanchester, giả định hai bên giỏi ngang nhau và ai cũng đánh được ai. Ngoài đời còn tướng, đồ, và một người đồng đội đang mất mạng.</p>']
  ],
  coithe: [
    ['Bảng: một buổi chơi tử tế', '<table class="mini"><tr><td>0–10 phút</td><td>xoay cổ tay, chơi tập</td></tr><tr><td>10–50 phút</td><td>hai ván</td></tr><tr><td>50–60 phút</td><td>đứng dậy, uống nước, xem lại một pha</td></tr><tr><td>60–90 phút</td><td>một, hai ván cuối, rồi thôi</td></tr></table><p>Giả định mỗi ván 15 tới 20 phút, như game trên điện thoại. Game máy tính dài gấp đôi thì bớt một nửa số ván.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Hàn Quốc, Trung Quốc</b>. Ở Việt Nam, Liên Quân Mobile và Liên Minh Huyền Thoại có giải quốc gia thường niên, xem miễn phí trên mạng.</p>',
    '<p>Faker và đội T1 của Hàn Quốc vô địch thế giới Liên Minh Huyền Thoại ba năm liền 2023, 2024, 2025. Riêng anh có sáu chức.</p>',
    '<p>Xem lần đầu: chọn trận có bình luận tiếng Việt, và chỉ hỏi một câu suốt trận: <b>đội nào đang đông người hơn, ở đâu?</b></p>'
  ],
  events: [
    ['SEA Games 34, 13 nội dung', '18–29/9/2027', 'Malaysia', 'VTV và nền tảng của ban tổ chức'],
    ['Chung kết thế giới Liên Minh Huyền Thoại', 'cuối năm 2027; ngày chính thức chưa thấy công bố', 'Nagoya, Suwon, chung kết ở Seoul', 'kênh LoL Esports trên YouTube'],
    ['Đấu Trường Danh Vọng (Liên Quân Mobile)', 'hằng năm; lịch 2027 chưa thấy công bố', 'Việt Nam', 'kênh Liên Quân Mobile trên YouTube']
  ]
};
})();
