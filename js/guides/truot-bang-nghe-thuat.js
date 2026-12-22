/* Nội dung bài "Trượt băng nghệ thuật cho người mới: bốn vòng trong hơn nửa giây" – khung ở js/guide.js, minh họa ở stage-truot-bang-nghe-thuat.js
   Viết 22/12/2026. Điểm gốc theo bảng mùa 2025 – 26 (mùa Olympic Milano Cortina); số phần tử theo luật mùa 2026 – 27. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'truot-bang-nghe-thuat-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cái ôm ở mép sân', t: [
    '<p>Milano, 13/2/2026. Ilia Malinin, 21 tuổi, người Mỹ, thắng liền 14 giải trước đó. Anh dẫn đầu sau bài ngắn. Ai cũng chờ anh làm cú nhảy chưa ai làm được ở Olympic: Axel bốn vòng.' + C('milano', 'Xem bảng điểm') + '</p>',
    '<p>Anh bật lên, và chỉ xoay <b>một</b> vòng. Rồi một cú bốn vòng nữa thành hai. Rồi anh ngã. Rồi ngã lần nữa. Người dẫn đầu rơi xuống hạng tám. Mikhail Shaidorov, thứ năm sau bài ngắn, có bài tự do hay nhất đời mình và mang về cho Kazakhstan tấm vàng Olympic đầu tiên của môn này.' + C('milano', 'Xem lại') + '</p>',
    '<p>Trước khi rời sân, Malinin đi tới ôm Shaidorov. Anh khóc khi bài vừa dứt, và vẫn làm được việc đó. Bài này nói về hơn nửa giây trên không, nơi mọi chuyện xảy ra. Còn cái ôm thì ta sẽ quay lại sau.' + C('c4a', 'Thử Axel bốn vòng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chỗ khó giấu trong chỗ mềm', t: [
    '<p>Nhìn từ khán đài, họ như không có trọng lượng. Đứng sát sân, bạn sẽ nghe tiếng lưỡi giày nghiến băng, tiếng thở, và tiếng <b>phập</b> khi họ tiếp băng.' + C('c3a', 'Axel ba vòng') + '</p>',
    '<p>Cái hay nằm ở chỗ nối. Một cú nhảy khó mà lao tới từ xa, ai cũng thấy là sắp nhảy. Cũng cú ấy, nhưng bật ra từ giữa một bước xoay, đúng nốt nhạc, thì nổi da gà.</p>',
    '<p>Người giỏi lướt cả chục mét bằng một cạnh lưỡi giày, không đạp thêm nhịp nào. Tốc độ sinh ra từ đầu gối và độ nghiêng. Đó là phần khó học nhất và ít người xem để ý nhất.</p>'
  ] },
  blocks: {
    nhay: { title: 'Cú nhảy: xoay được bao nhiêu trong hơn nửa giây', t: [
      '<p>Rời băng rồi thì không còn gì để đẩy. Muốn xoay nhanh hơn chỉ có một cách: <b>thu tay chân sát người</b>.' + C('khep', 'Khép tay ngay') + C('tre', 'Khép muộn') + '</p>',
      '<p>Nhảy cao 50 cm thì ở trên không 0,64 giây.' + C('h50', '50 cm') + ' Cao thêm 10 cm chỉ được thêm 0,06 giây.' + C('h60', '60 cm') + ' Nên người ta dồn sức vào xoay nhanh, chừng <b>6 vòng mỗi giây</b>, hơn là nhảy cho cao.</p>',
      '<p>Vòng xoay không chỉ diễn ra trên không. Người trượt đã bắt đầu xoay khi lưỡi giày còn chạm băng, và mở tay ra để hãm ngay trước khi tiếp băng. Thiếu một phần tư vòng là trọng tài kỹ thuật ghi ký hiệu. Thiếu nhiều hơn thì điểm gốc bị hạ.' + C('h40', 'Nhảy thấp') + '</p>'
    ] },
    kieu: { title: 'Sáu kiểu nhảy, nhận ra một kiểu là đủ', t: [
      '<p>Chỉ cần nhớ <b>Axel</b>: cú duy nhất bật lên khi mặt đang nhìn về phía trước. Năm kiểu kia đều đi lùi mà bật.' + C('c2a', 'Axel hai vòng') + '</p>',
      '<ul><li>Ba kiểu <b>chống mũi giày</b> xuống băng: toe loop, flip, Lutz.' + C('c4t', 'Toe loop bốn vòng') + '</li><li>Ba kiểu bật bằng <b>cạnh lưỡi</b>: Salchow, loop, Axel.</li><li>Vì bật khi nhìn tới mà tiếp băng thì lùi, Axel luôn dư <b>nửa vòng</b>.</li></ul>',
      '<p>Thứ tự từ dễ tới khó: toe loop, Salchow, loop, flip, Lutz, Axel. Flip và Lutz nhìn giống nhau. Khác ở cạnh lưỡi giày của chân trụ trước lúc bật: flip nghiêng vào trong, Lutz nghiêng ra ngoài, tức là ngược chiều xoay. Lutz khó hơn vì vậy.</p>'
    ] },
    diem: { title: 'Cách tính điểm: khó, rồi đẹp', t: [
      '<p>Mỗi phần tử có <b>điểm gốc</b>. Trọng tài cho thêm từ −5 tới +5 bậc, tùy làm đẹp hay xấu.' + C('dep', 'Làm đẹp') + C('xau', 'Làm xấu') + '</p>',
      '<p>Mỗi bậc bằng 10% điểm gốc. Nên một cú bốn vòng làm hỏng có khi thua một cú ba vòng làm đẹp. Ngã thì bị trừ thêm 1 điểm.</p><p>Phần thứ hai chấm cả bài: bố cục, cách trình diễn, kỹ năng trượt.</p>',
      '<p>Các giải lớn có chín trọng tài. Điểm cao nhất và thấp nhất bị bỏ, còn lại lấy trung bình. Một tổ kỹ thuật riêng xem lại chậm để đếm vòng và xem cạnh lưỡi. Mấy cú nhảy cuối bài được nhân 1,1 vì lúc đó chân đã mỏi.</p>'
    ] },
    bai: { title: 'Hai bài thi và bốn nội dung', t: [
      '<p>Mỗi người thi hai lần: <b>bài ngắn</b> rồi <b>bài tự do</b>, cộng điểm lại. Bài tự do nặng điểm hơn hẳn.' + C('milano', 'Xem ví dụ') + '</p>',
      '<ul><li><b>Đơn nam, đơn nữ</b>.</li><li><b>Đôi</b>: nâng qua đầu, ném đồng đội cho bay xoay.</li><li><b>Khiêu vũ trên băng</b>: không nhảy lớn, chấm bước chân và sự khớp nhau.</li></ul><p>Olympic có thêm thi đồng đội.</p>',
      '<p>Từ mùa 2026 – 27, bài tự do của đơn chỉ còn <b>sáu</b> phần tử nhảy (trước là bảy) và hai chuỗi nhảy liên tiếp (trước là ba). Người chuyên nhảy bốn vòng mất bớt chỗ kiếm điểm. Bạn xem lại băng cũ thì đừng ngạc nhiên khi đếm lệch.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>chỗ tiếp băng</b>. Một chân, đi lùi, chân kia duỗi ra sau, trôi êm: tốt. Chống tay, chạm chân kia, khựng lại: mất điểm.' + C('nhay', 'Xem một cú nhảy') + '</p>',
      '<p>Đếm vòng khó lắm, đừng cố. Hãy nghe: cú nhảy gọn có <b>một</b> tiếng khi tiếp băng, cú thiếu vòng hay có tiếng cào.</p><p>Giữa các cú nhảy, nhìn xem họ có phải đạp liên tục để giữ tốc độ không.</p>',
      '<p>Ở góc màn hình thường có ô nhỏ xanh, vàng, đỏ cho từng phần tử. Vàng là đang xem lại. Người đang dẫn mà thấy hai ô vàng liền nhau thì đừng vội mừng.</p>'
    ] },
    batdau: { title: 'Bắt đầu từ đâu', t: [
      '<p>Ra sân băng, thuê giày, <b>buộc chặt ở cổ chân</b>. Buổi đầu học ba việc: ngã, đứng dậy, dừng lại. Mang găng tay. Đội mũ cũng không ai cười.</p>',
      '<p>Gối luôn hơi gập, mắt nhìn xa. Muốn ngã thì ngồi xuống và nghiêng sang một bên hông, rút tay lại.</p><p>Việt Nam có sân băng trong nhà ở Hà Nội và TP.HCM, có lớp cho trẻ em và người lớn.</p>',
      '<p>Tập trên cạn được rất nhiều: đứng một chân nhắm mắt 30 giây, nhảy xoay một vòng tiếp đất bằng một chân, nhảy dây. Vận động viên cũng tập xoay trên cạn trước khi mang ra băng, vì ngã trên thảm rẻ hơn nhiều.' + C('c2a', 'Mục tiêu nhiều năm') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Quad</b>: cú nhảy bốn vòng.' + C('c4t', 'Xem') + '</li><li><b>Axel</b>: nhảy khi nhìn tới.' + C('c3a', 'Xem') + '</li><li><b>Spin</b>: xoay tại chỗ.</li></ul>',
      '<ul><li><b>GOE</b>: bậc chất lượng, −5 tới +5.' + C('dep', 'Xem') + '</li><li><b>Combo</b>: hai, ba cú nhảy liền nhau.</li><li><b>Pop</b>: bật lên rồi bung sớm, bốn vòng thành một.</li><li><b>Step sequence</b>: chuỗi bước chân.</li></ul>',
      '<ul><li><b>Ký hiệu q, &lt;, &lt;&lt;</b>: thiếu đúng một phần tư vòng, thiếu hơn, thiếu từ nửa vòng.</li><li><b>Dấu e</b>: bật sai cạnh lưỡi.</li><li><b>Euler</b>: bước nhảy nối, dùng để ghép Axel với Salchow.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '🍿', intro: 'Tôi thấy ai cũng đẹp. Vậy sao người này 291 điểm, người kia 264?', order: ['xem', 'diem', 'bai', 'nhay', 'kieu', 'batdau', 'thuatngu'],
      notes: { xem: 'Xem năm bài liền là mắt bạn tự biết cú nào êm, cú nào gượng.', diem: 'Khó nhân đẹp. Thiếu một vế là mất nhiều.' } },
    { id: 'giao-vien-ly', name: 'Giáo viên vật lý', icon: '🧲', intro: 'Bài giảng của tôi về mô men quán tính có váy và nhạc.', order: ['nhay', 'kieu', 'diem', 'xem', 'bai', 'batdau', 'thuatngu'],
      notes: { nhay: 'Mô men động lượng giữ nguyên từ lúc rời băng. Bán kính giảm thì tốc độ góc tăng.', kieu: 'Nửa vòng dư của Axel nghe ít. Ở 6 vòng mỗi giây, nó là thêm 0,08 giây phải kiếm ra ở đâu đó.' } },
    { id: 'vu-cong', name: 'Vũ công', icon: '💃', intro: 'Tôi không nhìn cú nhảy. Tôi nhìn cái họ làm giữa hai cú nhảy.', order: ['bai', 'xem', 'diem', 'kieu', 'nhay', 'batdau', 'thuatngu'],
      notes: { bai: 'Khiêu vũ trên băng là phần gần với sàn tập của tôi nhất. Không có cú nhảy nào để núp.', xem: 'Tay kết thúc ở đâu, mắt nhìn đi đâu. Người hay thì động tác nào cũng đi hết.' } },
    { id: 'ke-toan', name: 'Kế toán', icon: '🧾', intro: 'Một bảng điểm có dòng gốc, dòng cộng, dòng trừ. Cuối cùng cũng có môn viết cho tôi.', order: ['diem', 'bai', 'nhay', 'kieu', 'xem', 'batdau', 'thuatngu'],
      notes: { diem: 'Rủi ro cao, lãi cao. Bốn vòng làm xấu còn 5,70. Ba vòng rưỡi làm đẹp được 11,20.', bai: 'Bớt một phần tử nhảy là cắt bớt một dòng doanh thu lớn.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con tôi mê cái váy. Tôi mê ý nghĩ con học được cách ngã.', order: ['batdau', 'xem', 'bai', 'diem', 'kieu', 'nhay', 'thuatngu'],
      notes: { batdau: 'Hỏi lớp học xem buổi đầu dạy gì. Nơi tốt trả lời ngay: dạy ngã.', nhay: 'Con đòi học bốn vòng. Huấn luyện viên bảo: tuần này học đứng bằng một chân đã.' } }
  ],
  close: { title: 'Lời kết: trở lại cái ôm', verb: 'xem', t: [
    '<p>Bây giờ xem lại hai cột điểm ấy. Bạn biết mỗi milimét màu vàng tốn những gì.' + C('milano', '▸ Milano 2026') + '</p>',
    '<p>Rời sân, Malinin nói anh không ngờ tới chuyện này. Về sau anh nghĩ, có lẽ mình đã quá chắc là sẽ ổn. Shaidorov thì nói: không gì là không thể.' + C('c4a', '▸ Axel bốn vòng') + '</p>',
    '<p>Hai câu ấy đi với nhau rất hợp. Môn này không cho ai chỗ bám trong hơn nửa giây trên không, kể cả người giỏi nhất. Rồi lưỡi giày chạm băng, và người ta lại là hai người bạn, ở mép sân, một người đang khóc và một người chưa tin.' + C('milano', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Trên hình, chọn nhảy cao và khép tay ngay. Cú khó nhất bạn làm được đủ vòng là cú nào?</p>',
    '<p>Ngồi ghế xoay, dang hai tay, nhờ người đẩy nhẹ rồi thu tay vào ngực. Bạn vừa làm đúng việc họ làm trên không. Xoay nhẹ thôi, kẻo chóng mặt.</p>',
    '<p>Xem một bài thi, tắt tiếng bình luận. Tự ghi cú nào tốt, cú nào hỏng, rồi so với bảng điểm. Bạn trùng mấy cú?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Ngã chống tay dễ gãy cổ tay: rút tay lại, ngã nghiêng sang hông. Mang găng để lưỡi giày người khác không cứa vào ngón.</li><li>Đập đầu xuống băng: dừng ngay. Đau đầu tăng, nôn, lơ mơ, nói lẫn thì đi cấp cứu.</li><li>Trẻ em chưa nên tập nhảy nhiều vòng dày đặc. Đau gót, đau cẳng chân kéo dài thì nghỉ và đi khám.</li><li>Lưỡi giày cứa sâu: ép chặt bằng khăn sạch, gọi 115.</li></ul>',
  next: [
    ['Trượt băng cự ly ngắn', 'Cùng mặt sân ấy, năm người và một khúc cua.'],
    ['Thể dục dụng cụ', 'Cũng khó cộng đẹp, nhưng tiếp đất bằng hai chân.'],
    ['Khiêu vũ thể thao', 'Phần tay, mắt và nhạc, trên sàn gỗ.']
  ]
};
window.GUIDE.deep = {
  nhay: [
    ['Cơ chế: tính thời gian bay', '<div class="calc">thời gian = 2 × √(2 × chiều cao ÷ 9,81)<br>40 cm → 0,57 giây<br>50 cm → 0,64 giây<br>60 cm → 0,70 giây</div><p>Xoay 6 vòng mỗi giây trong 0,64 giây được 3,8 vòng. Phần còn thiếu là phần xoay khi lưỡi giày còn chạm băng. Hình ở trên giả định phần ấy là 0,4 vòng.</p>'],
    ['Bằng chứng: đo được những gì', '<p>Nhóm của Deborah King dùng phim ba chiều để tính: khi bật cú bốn vòng, người nặng 68 kg đạp xuống băng khoảng 1.300 niutơn, tức gấp đôi trọng lượng cơ thể, và xoay nhanh hơn 6 vòng mỗi giây. Đây là số tính ra từ phim, chưa phải đo trực tiếp dưới lưỡi giày.</p>']
  ],
  diem: [
    ['Số liệu: điểm gốc', '<table class="mini"><tr><th></th><th>Ba vòng</th><th>Bốn vòng</th></tr><tr><td>Toe loop</td><td>4,20</td><td>9,50</td></tr><tr><td>Salchow</td><td>4,30</td><td>9,70</td></tr><tr><td>Loop</td><td>4,90</td><td>10,50</td></tr><tr><td>Flip</td><td>5,30</td><td>11,00</td></tr><tr><td>Lutz</td><td>5,90</td><td>11,50</td></tr><tr><td>Axel</td><td>8,00</td><td>12,50</td></tr></table><p>Bảng mùa 2025 – 26. Mùa 2026 – 27 có chỉnh nhẹ.</p>'],
    ['Tranh luận: nhảy nhiều quá?', '<p class="debate"><b>Phía ủng hộ cắt bớt cú nhảy:</b> bài thi đang thành danh sách cú nhảy, chân trẻ mau hỏng, bước trượt bị bỏ quên. <b>Phía phản đối:</b> thể thao là để đi tới giới hạn, và khán giả đến vì cú bốn vòng. Luật mùa này nghiêng về phía thứ nhất.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Nhật Bản, Mỹ, Hàn Quốc, Canada, Pháp, Ý</b>. Từ Milano, thêm <b>Kazakhstan</b>.</p><p><b>Việt Nam</b> có giải trẻ quốc gia hằng năm. Giải 2026 ở Hà Nội lập kỷ lục 112 vận động viên, gồm cả trượt tốc độ.</p>',
    '<p>Ở SEA Games 33 tại Thái Lan, tháng 12/2025, <b>Nguyễn Cao Hà Mi</b> và <b>Nguyễn Hữu Hoàng</b> thi cho Việt Nam.</p>',
    '<p>Mùa giải chạy từ tháng 10 tới tháng 3: sáu chặng Grand Prix, chung kết, giải châu lục, rồi giải thế giới. Người châu Á không dự giải châu Âu mà dự <b>Bốn châu lục</b>.</p>'
  ],
  events: [
    ['Bốn châu lục', '9–14/2/2027', 'Astana, Kazakhstan', 'kênh YouTube của ISU, tùy bản quyền từng nước'],
    ['Vô địch thế giới', '15–21/3/2027', 'Tampere, Phần Lan', 'đài có bản quyền tại Việt Nam, kênh của ISU'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Lyon, Pháp (môn trên băng)', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
