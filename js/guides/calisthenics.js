/* Nội dung bài "Calisthenics cho người mới" – khung ở js/guide.js, minh họa ở stage-calisthenics.js
   Viết 22/12/2026. Trần Hữu Huy theo Thanh Niên (23/3/2026); chống đẩy theo Ebben và cộng sự (2011); Hannibal theo amNewYork; kỷ lục theo Guinness; giải theo WSWCF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'calisthenics-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: thanh xà bố làm', t: [
    '<p>Lớp bảy, Trần Hữu Huy bị <b>lệch vai</b>. Bao nhiêu năm đeo cặp một bên. Bác sĩ khuyên cậu tập. Bố cậu về làm một thanh xà ở nhà.</p><p>Sáu năm sau, tháng 12/2025, chàng sinh viên 19 tuổi ấy treo mình trên một thanh xà khác, trong trận chung kết sức bền ở TP.HCM. <b>Mười lăm phút.</b>' + C('huy', 'Xem') + '</p>',
    '<p>Da tay rách. Anh xoa phấn rồi kéo tiếp: kéo xà, lên xà, giữ người trên xà kép. Anh vô địch.</p>',
    '<p>Hỏi người mới nên bắt đầu thế nào, anh nói: “Quan trọng là phải bắt đầu và duy trì.” Nghe thì ai chẳng biết. Nhưng câu ấy nặng khác hẳn khi người nói nó đã treo trên một cây sắt sáu năm, và kể rằng hồi đầu mình <b>làm sai rất nhiều</b>.' + C('treo', 'Bắt đầu từ đây') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: phòng tập không có tường', t: [
    '<p>Một thanh xà ở công viên. Một mảnh sân. <b>Miễn phí</b>, mở cửa cả đêm.</p>',
    '<p>Tạ thì thêm đĩa. Ở đây cân nặng của bạn không đổi, chỉ đổi <b>hình dáng</b> của bạn. Duỗi một chân ra là nặng thêm.' + C('motchan', 'Xem') + '</p>',
    '<p>Rồi có một ngày bạn nằm ngang dưới thanh xà, song song mặt đất, không có gì đỡ. Vài giây thôi. Người đi đường tưởng ảo thuật. Bạn biết đó là <b>mười tám tháng</b>, hoặc hơn.' + C('thang', 'Xem') + '</p>'
  ] },
  blocks: {
    lagi: { title: 'Calisthenics là gì', t: [
      '<p>Tập bằng <b>trọng lượng cơ thể</b>: đẩy, kéo, ngồi xổm, giữ. Bạn đã biết nó từ giờ thể dục.</p>',
      '<p>Tên nghe lạ vì là tiếng Hy Lạp, ghép từ “đẹp” và “sức mạnh”. Bản đường phố gọi là <b>street workout</b>.</p>',
      '<p>Ba hướng đi: <b>sức bền</b> (làm nhiều lần), <b>kỹ năng</b> (giữ tĩnh, quay, tung người), và <b>đeo thêm tạ</b> (streetlifting). Người mới không cần chọn. Hai năm đầu ba hướng giống hệt nhau.</p>'
    ] },
    day: { title: 'Đẩy: chọn đúng bậc thang', t: [
      '<ol><li>Tay trên bàn, bục.' + C('ban', 'Xem') + '</li><li>Chống gối.' + C('goi', 'Xem') + '</li><li>Dưới sàn.' + C('san', 'Xem') + '</li><li>Chân kê cao.' + C('kechan', 'Xem') + '</li></ol>',
      '<p>Tay kê cao 60 cm thì chỉ đẩy <b>41%</b> cân nặng. Dưới sàn: 64%. Chọn bậc nào làm được 8 tới 12 lần gọn gàng.</p>',
      '<p>Lên bậc khi được ba hiệp mười hai lần mà lần cuối vẫn giống lần đầu. Người ta kẹt ở chống đẩy vì lên bậc bằng lòng tự ái: hông võng, khuỷu bè, cổ rướn. Xuống một bậc, làm cho đẹp, bạn lên nhanh hơn.</p>'
    ] },
    keo: { title: 'Kéo: từ con số không', t: [
      '<p>Chưa kéo được cái nào? Rất bình thường. Đi theo thứ tự:</p><ol><li><b>Treo</b> 30 giây.' + C('treo', 'Xem') + '</li><li><b>Hạ chậm</b>: nhảy lên, thả xuống trong 5 giây.' + C('hacham', 'Xem') + '</li><li><b>Kéo</b>.' + C('keoxa', 'Xem') + '</li></ol>',
      '<p>Bắt đầu mỗi lần kéo bằng <b>vai</b>: ép vai xuống xa tai rồi mới gập khuỷu. Cằm qua xà là đủ, đừng vươn cổ.</p>',
      '<p>Hạ chậm hiệu quả vì cơ chịu được nặng hơn khi đang dài ra. Ba tới năm lần, cách ngày. Đa số người tập đều sẽ có cái kéo đầu tiên trong một tới ba tháng; nặng cân thì lâu hơn, và cái đầu tiên ấy cũng đáng giá hơn.</p>'
    ] },
    lenxa: { title: 'Lên xà', t: [
      '<p>Kéo người lên rồi <b>lật qua</b> đẩy tiếp, cả hai trong một. Tên tiếng Anh là muscle-up.' + C('lenxa1', 'Xem') + '</p>',
      '<p>Nên có trước: kéo được 8 tới 10 cái, chống xà kép 10 cái. Chỗ khó là lúc <b>lật cổ tay và vai</b> ở giữa.</p>',
      '<p>Kéo thành vòng cung ra phía sau thanh xà, đừng kéo thẳng đứng. Kéo cao tới ngực dưới. Kỷ lục 24 giờ là 2.002 lần, của một nghiên cứu sinh vật lý lượng tử ở Mỹ, tháng 4/2025: hơn mười tám tiếng. Bạn cần đúng một.</p>'
    ] },
    donbay: { title: 'Giữ tĩnh: trò chơi đòn bẩy', t: [
      '<p>Treo ngang người dưới xà gọi là <b>front lever</b>. Không ai làm ngay được. Người ta gấp người lại cho nhẹ rồi mở dần ra.' + C('cuon', 'Cuộn') + C('motchan', 'Một chân') + C('thang', 'Thẳng') + '</p>',
      '<p>Giữ được 10 giây gọn ở bậc này thì thử bậc sau. Bậc sau về lại 3 giây. Vậy là đúng.</p>',
      '<p>Gân và khớp <b>chậm hơn cơ</b>. Cơ khỏe sau vài tuần, gân khuỷu, gân vai cần vài tháng. Phần lớn chấn thương của môn này nằm ở khoảng chênh ấy: thấy mình khỏe, nhảy bậc, rồi đau khuỷu nửa năm. Nguyễn Trọng Nghĩa, á quân một giải ở TP.HCM, từng nghỉ gần một năm vì tập sai kỹ thuật.</p>'
    ] },
    batdau: { title: 'Bắt đầu: ba buổi một tuần', t: [
      '<ul><li>Đẩy, kéo, ngồi xổm, giữ bụng. Mỗi thứ 3 hiệp.</li><li>Nghỉ giữa hiệp 2 phút.</li><li>Tập cách ngày. <b>Ngày nghỉ là ngày lên cơ.</b></li></ul>',
      '<p>Thử lắc mạnh thanh xà trước khi đu. Xà gắn cửa thì kiểm tra khung cửa. Nhìn xuống xem dưới chân là gì.</p>',
      '<p>Ghi sổ: ngày, bài, số lần. Môn này không có đĩa tạ để thấy mình tiến bộ, nên quyển sổ thay cho đĩa tạ. Và tập chân nữa. Ai cũng nhận ra những người không tập chân, kể cả khi họ mặc quần dài.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Push-up</b>: chống đẩy. <b>Pull-up</b>: kéo xà.</li><li><b>Dip</b>: chống xà kép.</li><li><b>Rep, set</b>: lần, hiệp.</li></ul>',
      '<ul><li><b>Negative</b>: hạ chậm.' + C('hacham', 'Xem') + '</li><li><b>Tuck</b>: cuộn gối.' + C('cuon', 'Xem') + '</li><li><b>Kipping</b>: đu lấy đà.</li></ul>',
      '<ul><li><b>Planche</b>: chống tay giữ người ngang, chân không chạm.</li><li><b>Human flag</b>: bám cột, người ngang như lá cờ.</li><li><b>Statics, dynamics</b>: giữ tĩnh, tung người. Trọng tài chấm riêng hai phần này và cả phần ghép.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Kỷ lục kéo xà của tôi là không. Tôi giữ kỷ lục ấy ba mươi năm.', order: ['lagi', 'day', 'keo', 'batdau', 'donbay', 'lenxa', 'thuatngu'],
      notes: { keo: 'Tuần đầu chỉ treo. Tay phồng. Tôi thấy mình như con lười, và vui.', day: 'Tôi bắt đầu với cái bàn bếp.' } },
    { id: 'gen-z', name: 'Học sinh, sinh viên', icon: '🎧', intro: 'Tiền phòng gym bằng mười ly trà sữa. Công viên bằng không.', order: ['keo', 'lenxa', 'donbay', 'day', 'batdau', 'lagi', 'thuatngu'],
      notes: { lenxa: 'Đừng quay phim lần đầu. Quay lần thứ năm mươi.', batdau: 'Ngủ đủ. Tớ lên hai cái kéo chỉ nhờ ngủ.' } },
    { id: 'chi-em', name: 'Người nữ', icon: '💪', intro: 'Người ta bảo phụ nữ không kéo xà được. Người ta chưa gặp tôi tháng Sáu.', order: ['keo', 'day', 'batdau', 'lagi', 'donbay', 'lenxa', 'thuatngu'],
      notes: { keo: 'Hạ chậm, cách ngày, bốn tháng. Cái đầu tiên tôi khóc.', day: 'Tay trên ghế đá trước. Không ai cấp bằng cho bậc sàn cả.' } },
    { id: 'trung-nien', name: 'Người bốn mươi', icon: '👔', intro: 'Tôi muốn bế con mà không đau vai. Vậy thôi.', order: ['batdau', 'day', 'keo', 'lagi', 'donbay', 'lenxa', 'thuatngu'],
      notes: { batdau: 'Khởi động cổ tay, vai mười phút. Tuổi này cái đó là bài tập.', donbay: 'Tôi dừng ở cuộn. Cuộn cũng đẹp.' } },
    { id: 'bo-me', name: 'Phụ huynh', icon: '👨‍👦', intro: 'Con nhờ tôi gắn thanh xà. Tôi gắn xong thì tự treo thử.', order: ['lagi', 'batdau', 'keo', 'day', 'lenxa', 'donbay', 'thuatngu'],
      notes: { batdau: 'Vít nở vào bê tông, không vào vách thạch cao. Tôi đu thử trước con.', lagi: 'Trẻ con tập bằng chính mình thì an toàn. Dạy đúng là được.' } }
  ],
  close: { title: 'Lời kết: trở lại thanh xà', verb: 'tập', t: [
    '<p>Mười lăm phút. Tay rách, phấn trắng, một cái nữa.' + C('huy', '▸ Xem lại') + '</p>',
    '<p>Trước đó là hai tiếng mỗi chiều, trong sáu năm, phần lớn một mình. Trước nữa là một ông bố tự tay làm cái xà cho con.</p>',
    '<p>Tôi không biết hôm ấy ông nghĩ gì. Có lẽ chỉ là cho cái vai con ngay lại. Nhiều thứ lớn trong đời bắt đầu như thế: <b>một người làm cho mình một cái xà vừa tầm tay với</b>.' + C('treo', '▸ Treo người lên') + '</p>'
  ], challenge: [
    '<p>Bấm bốn bậc chống đẩy, đọc số phần trăm. Nhân với cân nặng của bạn.</p>',
    '<p>Tìm thanh xà gần nhà nhất. Treo. Bấm giờ. Ghi lại con số, dù là bốn giây.</p>',
    '<p>Có ai đang cần một thanh xà vừa tầm tay không? Gắn cho họ.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Lắc thử xà trước khi đu. Không tập động tác lộn, tung trên nền bê tông.</li><li>Đau khuỷu, đau vai kiểu nhói: nghỉ động tác ấy, không “tập xuyên qua”. Quá hai tuần thì đi khám.</li><li>Trồng chuối, treo ngược: tránh khi có cao huyết áp, tăng nhãn áp, bệnh cổ.</li><li>Da tay rách thì rửa, che lại, nghỉ. Mai xà vẫn còn đó.</li></ul>',
  next: [
    ['Thể dục dụng cụ', 'Bậc thầy của cùng những động tác ấy.'],
    ['Parkour', 'Bỏ thanh xà lại, mang theo sức kéo.'],
    ['Cái bàn bếp', 'Mười cái chống đẩy, lúc chờ nước sôi.']
  ]
};
window.GUIDE.deep = {
  day: [
    ['Số liệu: mỗi bậc nặng bao nhiêu', '<table class="mini"><tr><td>Tay kê cao 60 cm</td><td>41% cân nặng</td></tr><tr><td>Chống gối</td><td>49%</td></tr><tr><td>Dưới sàn</td><td>64%</td></tr><tr><td>Chân kê cao 60 cm</td><td>74%</td></tr></table><p>Đo bằng tấm cảm lực, Ebben và cộng sự, 2011. Người 60 ký chống đẩy dưới sàn là đang đẩy chừng 38 ký.</p>']
  ],
  donbay: [
    ['Phép tính: vì sao duỗi chân lại nặng', '<div class="calc">người 60 kg, mô-men quanh vai khi treo ngang = tổng (khối lượng × khoảng cách tới vai)<br>cuộn gối: ≈ 126 N·m<br>duỗi một chân: ≈ 174 N·m<br>duỗi thẳng cả hai: ≈ 223 N·m</div><p>Cùng một người, cùng cân nặng, nặng gần gấp đôi. Chia khối lượng theo bảng của Winter (thân 50%, đầu 8%, mỗi chân 16%); khoảng cách là giả định cho người cao 1 m 70.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Người ta hay kể gốc tích ở các công viên <b>Queens, New York</b>. Tháng 7/2008, một đoạn phim bốn phút quay Hannibal Lanham trên xà lan khắp YouTube. Thanh niên Đông Âu xem, rồi ra sân sau khu chung cư.</p>',
    '<p>Liên đoàn thế giới WSWCF đặt ở <b>Latvia</b>. Nay mạnh ở Nga, Đức, Tây Ban Nha, Latvia, và cả Hồng Kông, Ấn Độ.</p>',
    '<p>Ở Việt Nam, các nhóm tập có mặt ở hầu hết công viên lớn; TP.HCM có giải mở rộng mỗi năm. Bài thi tự do: hai lượt ngắn, trọng tài chấm riêng giữ tĩnh, tung người và ghép bài. Mới xem thì xem nội dung <b>sức bền</b>, bạn đếm được bằng mắt.</p>'
  ],
  events: [
    ['Vô địch thế giới WSWCF', 'kỳ 2026: 12–15/8; ngày 2027 chưa thấy công bố', 'Riga, Latvia (2026)', 'kênh của WSWCF'],
    ['Giải sức bền TP.HCM mở rộng', 'kỳ gần nhất tháng 12/2025; kỳ sau chưa thấy công bố', 'TP.HCM', 'trang của các câu lạc bộ calisthenics'],
    ['Công viên gần bạn', 'chiều nào cũng có', 'cạnh thanh xà', 'đứng xem năm phút, rồi hỏi']
  ]
};
})();
