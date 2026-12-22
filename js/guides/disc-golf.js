/* Nội dung bài "Disc golf cho người mới" – khung ở js/guide.js, minh họa ở stage-disc-golf.js
   Viết 22/12/2026. Cú ném của James Conrad theo PDGA; luật, cỡ đĩa theo Wikipedia; sân ở Hà Nội theo UDisc; vô địch thế giới 2026 theo Innova. Tầm ném của người mới là ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'disc-golf-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bảy mươi lăm mét, không được trật', t: [
    '<p>Utah, tháng 6/2021, giải vô địch thế giới, hố cuối cùng. Paul McBeth dẫn <b>một gậy</b>. À không, môn này không có gậy. Dẫn một cú ném.</p><p>James Conrad đứng cách rổ 247 bộ, chừng <b>75 mét</b>. Chỉ có ném thẳng vào rổ mới còn cơ hội.' + C('conrad', 'Xem') + '</p>',
    '<p>Đĩa bay cong, xích kêu loảng xoảng. Hòa. Hai người đi đánh hố phụ. Đĩa của McBeth nảy xuống nước. Conrad vô địch, và nói với khán giả là anh hơi không tin nổi.</p>',
    '<p>Người ta gọi nó là cú ném đẹp nhất lịch sử môn này. Thứ anh ném là một chiếc <b>putter</b>, loại đĩa dùng để ném gần. Người mới thì hay mua loại đĩa bay xa nhất trước tiên. Chúng ta sẽ nói chuyện ấy.' + C('driverdia', 'Xem') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tiếng xích', t: [
    '<p>Golf có tiếng bóng rơi vào lỗ, nhỏ và kín đáo. Môn này có <b>tiếng xích</b>. Cả cánh rừng biết bạn vừa ném trúng.' + C('nemro', 'Nghe bằng mắt') + '</p>',
    '<p>Đĩa rời tay rồi thì không bảo được nó nữa. Bạn chỉ còn nghiêng người theo, như thể nó nhìn thấy.</p>',
    '<p>Phần lớn thời gian là đi bộ, dưới cây, với bạn bè, tìm một chiếc đĩa màu xanh lá trong bụi màu xanh lá. Tôi khuyên mua đĩa màu cam. Vẻ đẹp cũng có giới hạn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật: như golf, thay bóng bằng đĩa', t: [
      '<p>Ném từ bệ, đi tới chỗ đĩa rơi, ném tiếp, tới khi đĩa nằm trong <b>rổ xích</b>. Ít cú ném nhất là thắng.' + C('motho', 'Xem một hố') + '</p>',
      '<p>Mỗi hố thường dài <b>60 tới 120 mét</b>, sân có 9 hoặc 18 hố. Đĩa ra ngoài vạch: thường phạt thêm một cú.</p>',
      '<p>Người xa rổ hơn ném trước. Đứng sau chỗ đĩa cũ, không bước qua trước khi buông đĩa. Có hố bắt đĩa phải đi vòng bên trái hay bên phải một cái cây. Cái cây thường không đọc luật, và thường thắng.</p>'
    ] },
    dia: { title: 'Ba loại đĩa', t: [
      '<ul><li><b>Putter</b>: mép tù, chậm, đi thẳng.' + C('putterdia', 'Xem') + '</li><li><b>Mid-range</b>: tầm giữa.' + C('middia', 'Xem') + '</li><li><b>Driver</b>: mép sắc, nhanh.' + C('driverdia', 'Xem') + '</li></ul>',
      '<p>Driver chỉ bay xa khi ném <b>rất nhanh</b>. Tay mới ném thì nó cắm sang trái rồi rơi. Mua một putter và một mid, xong.</p>',
      '<p>Đĩa nặng 130 tới 180 gam, rộng chừng 21 phân, nhỏ và nặng hơn đĩa chơi ngoài bãi biển. Trên đĩa có bốn số: tốc độ, độ nổi, độ lật, độ cắt. Số đầu càng to càng khó. Người mới: chọn số đầu dưới 6.</p>'
    ] },
    cong: { title: 'Nghiêng đĩa, đĩa sẽ cong', t: [
      '<p>Người thuận phải ném trái tay: đĩa ngang thì đi thẳng, cuối đường <b>chúi sang trái</b>.' + C('thangdia', 'Xem') + '</p>',
      '<p>Nghiêng mép ngoài <b>xuống</b> (hyzer): cong trái, chắc ăn.' + C('hyzer', 'Xem') + ' Nghiêng mép ngoài <b>lên</b> (anhyzer): cong phải trước.' + C('anhyzer', 'Xem') + '</p>',
      '<p>Người thuận trái thì đảo ngược hết. Gió ngược làm đĩa <b>dễ lật</b>, gió xuôi làm đĩa rơi sớm. Gặp gió ngược: nghiêng hyzer nhiều hơn, ném thấp hơn, và chấp nhận.</p>'
    ] },
    nem: { title: 'Cú ném', t: [
      '<ol><li>Đứng <b>quay vai phải</b> về đích.</li><li>Kéo đĩa sát ngực, đường thẳng.</li><li>Hông xoay trước, tay theo sau, cổ tay bật cuối cùng.</li></ol>',
      '<p>Ném khẽ mà <b>xoáy</b> hơn là ném mạnh mà lắc. Đĩa lắc lư khi rời tay là do cổ tay, không phải do gió.</p>',
      '<p>Tập đứng yên một tháng rồi hãy thêm bước chạy đà. Ai cũng muốn chạy đà, vì trông hay. Chạy đà cộng thêm chừng hai mươi phần trăm quãng đường và tám mươi phần trăm số cây bị trúng.</p>'
    ] },
    putt: { title: 'Mười mét cuối', t: [
      '<p>Nửa số cú ném của bạn xảy ra trong <b>mười mét</b> quanh rổ.' + C('nemro', 'Xem') + '</p>',
      '<p>Nhìn <b>một mắt xích</b>, không nhìn cả rổ. Chân trước chịu lực, tay đưa thẳng lên phía đích, ngón tay bung ra.</p>',
      '<p>Đĩa phải <b>nằm lại</b> trong rổ hoặc mắc trên xích mới tính. Chạm xích rồi rơi ra thì chỉ được tiếng. Ở nhà: một cái xô, năm mét, hai mươi cú mỗi tối. Đó là cách rẻ nhất để bớt năm cú mỗi vòng.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Hai chiếc đĩa màu sáng, giày đi bộ, chai nước.</li><li>Một vòng 9 hố: chừng một tiếng.</li></ul>',
      '<p>Quanh Hà Nội có sân Ba Vì (9 hố), Hòa Lạc (9 hố), Vườn Khế (6 hố). TP.HCM và Đà Nẵng cũng có; tìm trên ứng dụng <b>UDisc</b>.</p>',
      '<p>Không có sân gần: lấy cây làm rổ, chạm thân cây là xong hố. Tự đặt 9 cây trong công viên lúc vắng người. Trẻ con hiểu luật trong ba mươi giây, và chúng sẽ đòi đi thêm vòng nữa.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Rổ</b>: cột có xích và giỏ hứng.</li><li><b>Bệ phát</b>: chỗ ném cú đầu.</li><li><b>Par</b>: số cú ném chuẩn của hố.</li></ul>',
      '<ul><li><b>Birdie, bogey</b>: kém một, thừa một cú so với par.</li><li><b>Hyzer, anhyzer</b>: hai kiểu nghiêng đĩa.' + C('hyzer', 'Xem') + '</li><li><b>Ace</b>: một cú vào rổ.</li></ul>',
      '<ul><li><b>Turn, fade</b>: lật phải lúc nhanh, cắt trái lúc chậm.</li><li><b>Overstable, understable</b>: đĩa ham cắt trái, đĩa ham lật phải.</li><li><b>Mando</b>: bắt buộc đi vòng một bên.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Hố 1: chín cú. Hố 2: tám cú. Tôi gọi đó là đà tiến bộ.', order: ['luat', 'dia', 'nem', 'batdau', 'cong', 'putt', 'thuatngu'],
      notes: { dia: 'Tôi mua driver trước. Nó đi được ba mươi mét, theo hướng của nó.', nem: 'Ném nhẹ đi thì xa hơn. Lại một môn như thế.' } },
    { id: 'gia-dinh', name: 'Cả nhà', icon: '👨‍👩‍👧', intro: 'Đi dạo thì con kêu chán. Đi dạo mà ném đĩa thì đi được ba cây số.', order: ['batdau', 'luat', 'putt', 'dia', 'nem', 'cong', 'thuatngu'],
      notes: { batdau: 'Cho con ném gần hơn. Đừng tính điểm hộ con.', putt: 'Tiếng xích làm trẻ con cười. Người lớn cũng thế, nhưng giấu.' } },
    { id: 'dan-golf', name: 'Người chơi golf', icon: '⛳', intro: 'Không tiền sân, không caddie, không quần đẹp. Và tôi vẫn đánh vào nước.', order: ['luat', 'cong', 'putt', 'nem', 'dia', 'batdau', 'thuatngu'],
      notes: { cong: 'Hyzer là cú fade của tôi. Quen ngay.', putt: 'Vẫn là mười mét cuối quyết định. Buồn thật.' } },
    { id: 'dan-dia-nem', name: 'Dân đĩa ném', icon: '🥏', intro: 'Đĩa nhỏ hơn, nặng hơn, và không ai bắt hộ tôi.', order: ['dia', 'cong', 'nem', 'putt', 'luat', 'batdau', 'thuatngu'],
      notes: { dia: 'Đừng ai đứng bắt đĩa này bằng tay. Mép nó cứng.', nem: 'Quên cú ném bổng cho đồng đội đi. Ở đây cần thấp.' } },
    { id: 'nguoi-lam-san', name: 'Người làm sân', icon: '🌳', intro: 'Tôi đi quanh khu rừng ba ngày để tìm chín đường bay. Không chặt cây nào.', order: ['batdau', 'luat', 'cong', 'dia', 'putt', 'nem', 'thuatngu'],
      notes: { batdau: 'Đặt đường bay xa lối đi bộ. Người đi dạo không biết hét “fore” là gì.', cong: 'Một cái cây đúng chỗ dạy được nhiều hơn tôi.' } }
  ],
  close: { title: 'Lời kết: trở lại hố cuối', verb: 'ném', t: [
    '<p>Còn một cú. Bảy mươi lăm mét. Không ai trách nếu trật.' + C('conrad', '▸ Ném') + '</p>',
    '<p>Conrad không chọn đĩa bay xa. Anh chọn chiếc đĩa anh tin. Nó đi đúng đường mà nó vẫn đi trong mười nghìn cú ném không ai xem.</p>',
    '<p>Còn bạn, chiều nay, một cái cây trong công viên, một chiếc đĩa màu cam. Trúng thì tự kêu “xoảng” cũng được.' + C('nemro', '▸ Mười mét') + '</p>'
  ], challenge: [
    '<p>Bấm ba độ nghiêng, đoán đĩa rơi bên nào trước khi nó rơi.</p>',
    '<p>Đặt một cái xô cách năm mét, ném mười cú bằng bất cứ thứ gì tròn và mềm.</p>',
    '<p>Mở UDisc, tìm sân gần nhà nhất. Rủ một người đi cuối tuần.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đĩa cứng, mép sắc. Không ném khi có người trong tầm bay, kể cả ở xa.</li><li>Ném lỡ về phía người thì hét to.</li><li>Khởi động vai, khuỷu, lưng; tháng đầu dưới 60 cú mỗi buổi.</li><li>Tìm đĩa trong bụi: mang giày kín, dùng gậy gạt cỏ, coi chừng rắn.</li><li>Đĩa rơi xuống nước sâu thì bỏ.</li></ul>',
  next: [
    ['Đĩa ném đồng đội', 'Đĩa to hơn, có người bắt.'],
    ['Golf', 'Cùng luật, khác chi phí.'],
    ['Đi bộ hằng ngày', 'Thứ bạn vẫn đang làm suốt cả vòng.']
  ]
};
window.GUIDE.deep = {
  dia: [
    ['Bảng: người mới ném được bao xa', '<table class="mini"><tr><td>Putter</td><td>chừng 40 m</td><td>thẳng</td></tr><tr><td>Mid-range</td><td>chừng 50 m</td><td>thẳng, cắt trái nhẹ</td></tr><tr><td>Driver</td><td>chừng 50 m</td><td>cắt trái sớm</td></tr></table><p>Ước lượng cho tay chưa ném nhanh. Driver chỉ vượt lên khi tốc độ tay đã có, thường sau vài tháng.</p>']
  ],
  putt: [
    ['Phép tính: bớt cú ở đâu', '<div class="calc">9 hố, mỗi hố 2 cú quanh rổ = 18 cú<br>nếu 5 lần vào ngay từ cú thứ nhất → bớt 5 cú<br>ném xa thêm 10 m → bớt được 1, 2 cú</div><p>Ai cũng tập ném xa. Vì thế tập ném gần là có lãi.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Đông nhất ở <b>Mỹ</b>, rồi <b>Phần Lan</b>, Thụy Điển, Estonia. Cả thế giới có hơn 16.000 sân, phần nhiều chơi miễn phí.</p>',
    '<p>Người thiết kế chiếc rổ xích đầu tiên là Ed Headrick, cũng là người hoàn thiện chiếc đĩa Frisbee, năm 1976.</p>',
    '<p>Vô địch thế giới 2026 ở Michigan: Silas Shultz thắng nam sau loạt phụ, Eveliina Salonen thắng nữ, hơn người thứ hai 17 cú. Xem thì để ý <b>đĩa nghiêng thế nào lúc rời tay</b>.</p>'
  ],
  events: [
    ['PDGA Pro Worlds', 'cuối tháng 8 hằng năm; ngày 2027 chưa thấy công bố', 'Mỹ hoặc châu Âu', 'Disc Golf Network, video tóm tắt miễn phí'],
    ['European Open', 'mùa hè', 'Phần Lan hoặc nơi khác ở châu Âu', 'Disc Golf Network'],
    ['Giải của các câu lạc bộ ở Việt Nam', 'tùy năm', 'Hà Nội, TP.HCM, Đà Nẵng', 'trang UDisc của từng sân']
  ]
};
})();
