/* Nội dung bài "Thái cực quyền cho người mới" – khung ở js/guide.js, minh họa ở stage-thai-cuc-quyen.js
   Viết 22/12/2026. Giải thế giới 2026 theo Cục Thể dục thể thao và VOV; phòng ngã theo tổng quan 24 thử nghiệm (PMC10509476); lịch sử, bài 24 thức theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'thai-cuc-quyen-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: năm giờ sáng, và một bục vinh quang', t: [
    '<p>Năm giờ sáng, công viên nào cũng có một nhóm người đứng <b>như đang ở dưới nước</b>. Tay đẩy một thứ không ai thấy. Bạn chạy ngang, nghĩ: để già rồi tính.</p><p>Bulgaria, 30/4/2026. Giải vô địch thế giới <b>thái cực quyền</b> khép lại. Đoàn Việt Nam đứng <b>thứ ba</b>, tám huy chương vàng.' + C('bulgaria', 'Trên bục') + '</p>',
    '<p>Nguyễn Trọng Lâm một mình lấy ba tấm vàng. Đoàn Trung Quốc, quê hương của môn này, cũng chỉ hơn ta một tấm. Vậy ra đây là môn <b>thi đấu</b>, có người trẻ, có điểm số.</p>',
    '<p>Và cũng là một trong số ít bài tập được thử nghiệm cẩn thận trên người lớn tuổi. Gộp 24 nghiên cứu, người tập ít bị ngã hơn người không tập chừng <b>một phần tư</b>. Hai chuyện ấy, cái bục và cái ghế đá công viên, cùng dựa vào một thứ: bạn có biết sức nặng của mình <b>đang ở chân nào</b> không?' + C('trongtam', 'Chân nào') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: chậm mà không dừng', t: [
    '<p>Chậm thì dễ. Dừng cũng dễ. <b>Chậm mà không dừng</b> thì rất khó. Thử giơ tay lên trong mười giây, đều như nhau. Bạn sẽ thấy nó giật.' + C('deu', 'Chậm và đều') + '</p>',
    '<p>Người giỏi đi bài như kéo một sợi tơ. Kéo nhanh thì đứt, kéo giật thì đứt. Hơi thở đi theo tay lúc nào không hay.</p>',
    '<p>Người ta hay hỏi: tập thế thì mệt gì? Hãy thử đi vân thủ, đầu gối gập, năm phút. Đùi bạn sẽ trả lời. <b>Cái nhẹ nhàng bên trên được đỡ bằng cái nặng nhọc bên dưới.</b>' + C('vanthu', 'Vân thủ') + '</p>'
  ] },
  blocks: {
    lagi: { title: 'Là võ, là thể dục, là thiền', t: [
      '<p>Vốn là một môn <b>võ</b> Trung Quốc, có từ khoảng thời Minh – Thanh, ở Hà Nam. Nay hầu hết người ta tập để khỏe.</p>',
      '<p>Năm dòng chính: Trần, Dương, Vũ, Ngô, Tôn. Bạn thấy ở công viên thường là <b>dòng Dương</b>: to, chậm, đều. Dòng Trần có những cú bật nhanh bất ngờ.</p>',
      '<p>Năm 2020 UNESCO ghi danh môn này. Năm 1956, một nhóm thầy ở Bắc Kinh rút gọn bài dài thành <b>24 thức</b> để ai cũng học được. Bài 24 thức chừng sáu phút, và gần như là bài nhập môn của cả thế giới.</p>'
    ] },
    trongtam: { title: 'Bí mật: chân đầy, chân rỗng', t: [
      '<p>Lúc nào cũng phải biết sức nặng ở <b>chân nào</b>. Chân chịu lực gọi là đầy. Chân kia rỗng, nhấc lên được ngay.' + C('trongtam', 'Xem') + '</p>',
      '<p>Bước bằng <b>chân rỗng</b>. Đặt gót xuống nhẹ như đặt cốc nước, rồi mới dồn người sang. Đi bộ bình thường, ta ngã nhẹ về phía trước ở mỗi bước. Ở đây thì không ngã chút nào.</p>',
      '<p>Đó có lẽ là lý do nó giúp người lớn tuổi. Phần lớn cú ngã xảy ra lúc <b>chuyển trọng lượng</b>: đứng dậy, xoay người, bước qua bậu cửa. Bài quyền là sáu phút tập đúng việc đó, chậm tới mức sửa được.</p>'
    ] },
    the: { title: 'Ba thế để bắt đầu', t: [
      '<ul><li><b>Vân thủ</b>, tay mây: hai tay thay nhau vẽ vòng trước mặt.' + C('vanthu', 'Xem') + '</li><li><b>Bạch hạc lượng xí</b>, hạc trắng xòe cánh: một tay lên, một tay xuống.' + C('bachhac', 'Xem') + '</li><li><b>Đơn tiên</b>, roi đơn: một tay móc, một tay đẩy.' + C('dontien', 'Xem') + '</li></ul>',
      '<p>Học <b>chân trước</b>, tay sau. Đi hết bài mà tay buông thõng. Khi chân thuộc rồi thì tay tự có chỗ.</p>',
      '<p>Lưng thẳng như có sợi chỉ treo đỉnh đầu. Vai rơi xuống. Khuỷu luôn thấp hơn cổ tay. Người dẫn chuyển động là <b>eo</b>, tay chỉ là cái đuôi. Tay đi trước eo là dấu hiệu rõ nhất của người mới.</p>'
    ] },
    daythu: { title: 'Đẩy tay: nói chuyện bằng da', t: [
      '<p>Hai người chạm cổ tay, đẩy qua đẩy lại, tìm lúc người kia mất thăng bằng. Đó là <b>thôi thủ</b>.' + C('daythu', 'Xem') + '</p>',
      '<p>Bị đẩy thì đừng chống. <b>Xoay eo</b> cho lực trượt qua. Người đẩy hụt một cái, lúc ấy bạn đẩy nhẹ thôi.</p>',
      '<p>Có cả thi đấu thôi thủ. Nhưng tập với bạn trong công viên mới là chỗ hiểu: bạn sẽ cảm được ý định của người ta qua một điểm chạm bằng đồng xu, trước khi họ kịp làm. Người ta gọi là <b>nghe kình</b>.</p>'
    ] },
    suckhoe: { title: 'Sức khỏe: điều gì chắc, điều gì chưa', t: [
      '<p><b>Khá chắc</b>: giúp người lớn tuổi đứng vững hơn, ít ngã hơn.</p><p><b>Chưa chắc</b>: chữa bệnh này bệnh kia. Đừng bỏ thuốc.</p>',
      '<p>Tổng quan năm 2023 gộp 24 thử nghiệm: nguy cơ bị ngã giảm còn 0,76 so với nhóm không tập. Tập từ <b>ba buổi một tuần</b> thì còn 0,67.</p>',
      '<p>Các tác giả cũng ghi rõ: nghiên cứu nhỏ, chưa đồng đều, và có dấu hiệu những kết quả không đẹp ít được công bố. Nghĩa là hiệu quả thật có thể nhỏ hơn một chút. Nhưng rẻ, ít rủi ro, và vui, thì chờ gì thêm.</p>'
    ] },
    batdau: { title: 'Bắt đầu ở Việt Nam', t: [
      '<ul><li>Ra công viên lúc năm, sáu giờ sáng. Đứng cuối hàng. Làm theo. Không ai đuổi.</li><li>Hỏi: “Nhóm mình đi bài mấy thức?” Bài <b>24</b> là tốt nhất.</li><li>Giày đế bằng, mềm. Áo rộng.</li></ul>',
      '<p>Mười phút mỗi ngày hơn hai tiếng cuối tuần. Học hết 24 thức mất hai, ba tháng. Cứ ba thức một tuần.</p>',
      '<p>Muốn thi đấu thì tìm câu lạc bộ <b>wushu</b> của tỉnh: thái cực quyền và thái cực kiếm là nội dung chính thức. Người trẻ đi bài thi trông rất khác công viên: tấn sâu, có cú đá treo chân cao hơn vai trong mấy giây.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>24 thức</b>: bài rút gọn, sáu phút.</li><li><b>Vân thủ</b>: tay mây.' + C('vanthu', 'Xem') + '</li><li><b>Hư, thực</b>: chân rỗng, chân đầy.' + C('trongtam', 'Xem') + '</li></ul>',
      '<ul><li><b>Thôi thủ</b>: đẩy tay.' + C('daythu', 'Xem') + '</li><li><b>Thái cực kiếm</b>: bài với kiếm.</li><li><b>Thu công</b>: thế kết, đứng yên thở.</li></ul>',
      '<ul><li><b>Phát kình</b>: bật lực ngắn, rõ nhất ở dòng Trần.</li><li><b>Lãm tước vĩ</b>: nắm đuôi chim sẻ, chuỗi bốn động tác gốc.</li><li><b>Taolu</b>: thi bài quyền ở wushu.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'co-chu', name: 'Cô chú sáu mươi', icon: '🌅', intro: 'Tôi ngã một lần ở bậu cửa. Con tôi khóc. Hôm sau tôi ra công viên.', order: ['suckhoe', 'trongtam', 'batdau', 'the', 'lagi', 'daythu', 'thuatngu'],
      notes: { trongtam: 'Giờ tôi đứng một chân đánh răng được. Tay vẫn để gần bồn rửa.', batdau: 'Tuần đầu tôi quay nhầm hướng cả bài. Bà bên cạnh kéo áo tôi, cười.' } },
    { id: 'van-phong', name: 'Người ngồi nhiều', icon: '💼', intro: 'Tôi hai mươi chín tuổi. Tôi là người trẻ nhất nhóm, và mỏi nhất.', order: ['the', 'trongtam', 'batdau', 'lagi', 'suckhoe', 'daythu', 'thuatngu'],
      notes: { the: 'Vân thủ năm phút giữa giờ chiều. Vai tôi hạ xuống một phân.', trongtam: 'Cả ngày tôi không biết mình đứng bằng chân nào.' } },
    { id: 'nguoi-voi', name: 'Người hay vội', icon: '⏱️', intro: 'Tôi đi hết bài sáu phút trong hai phút rưỡi. Cả nhóm nhìn tôi.', order: ['trongtam', 'the', 'lagi', 'daythu', 'batdau', 'suckhoe', 'thuatngu'],
      notes: { trongtam: 'Chậm lại mới thấy mình toàn ngã tới trước.', the: 'Thở theo tay. Tay không vội được thì mình cũng thôi vội.' } },
    { id: 'vo-si', name: 'Người tập võ', icon: '🥋', intro: 'Tôi cười, cho tới khi một ông bảy mươi chạm vào cổ tay tôi.', order: ['daythu', 'trongtam', 'lagi', 'the', 'suckhoe', 'batdau', 'thuatngu'],
      notes: { daythu: 'Tôi đẩy mạnh, và rơi vào khoảng không.', lagi: 'Không phải phép lạ. Là bảy mươi năm nghe bằng da.' } },
    { id: 'bac-si', name: 'Bác sĩ lão khoa', icon: '🩺', intro: 'Tôi kê thái cực quyền như kê thuốc. Liều: ba buổi một tuần.', order: ['suckhoe', 'trongtam', 'the', 'batdau', 'lagi', 'daythu', 'thuatngu'],
      notes: { suckhoe: 'Gãy cổ xương đùi đổi cả cuộc đời một người. Phòng được một ca là đáng.', batdau: 'Loãng xương, thay khớp, chóng mặt: nói với tôi trước.' } }
  ],
  close: { title: 'Lời kết: trở lại công viên', verb: 'chậm lại', t: [
    '<p>Năm giờ sáng. Bạn chạy ngang nhóm người đứng như dưới nước. Lần này bạn nhìn <b>bàn chân</b> họ.' + C('trongtam', '▸ Chân đầy') + '</p>',
    '<p>Người đứng trên bục ở Bulgaria và bà cụ hàng cuối đang làm cùng một việc. Dồn người sang, rồi mới nhấc chân kia.</p>',
    '<p>Phần lớn cú ngã trong đời, không chỉ ngã ngoài đường, đến từ chỗ ta <b>bước đi khi chưa đứng vững</b>.' + C('vanthu', '▸ Tay mây') + '</p>'
  ], challenge: [
    '<p>Bấm “Chân đầy, chân rỗng” và nhìn hai cột ở dưới trái. Chân nhấc lên khi cột của nó còn bao nhiêu?</p>',
    '<p>Tối nay đứng một chân khi đánh răng, tay gần bồn rửa. Đếm. Đổi chân.</p>',
    '<p>Mai rủ ba hoặc mẹ ra công viên. Đứng cuối hàng cùng nhau, và làm sai cùng nhau.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đầu gối theo hướng mũi chân, không vượt xa mũi chân. Đau gối thì đứng cao lên.</li><li>Sàn khô, phẳng, có chỗ vịn khi mới tập thế một chân.</li><li>Đang chóng mặt, mới mổ, loãng xương nặng: hỏi bác sĩ trước.</li><li>Đừng bỏ thuốc vì ai đó nói tập là khỏi. Tập là để thêm vào, không để thay.</li></ul>',
  next: [
    ['Yoga', 'Cũng chậm, cũng thở, nằm nhiều hơn.'],
    ['Wushu', 'Nơi thái cực quyền có bảng điểm.'],
    ['Đứng vững', 'Rồi hẵng bước.']
  ]
};
window.GUIDE.deep = {
  suckhoe: [
    ['Số liệu: con số 0,76 nghĩa là gì', '<div class="calc">giả sử 100 người lớn tuổi, một năm có 30 người bị ngã ít nhất một lần<br>nhóm tập: 30 × 0,76 ≈ 23 người<br>tập từ ba buổi một tuần: 30 × 0,67 ≈ 20 người</div><p>Cứ một trăm người tập đều thì có chừng bảy tới mười người khỏi một lần ngã. Con số 30 trên 100 là giả định thường dùng cho người trên 65 tuổi; 0,76 và 0,67 lấy từ tổng quan 24 thử nghiệm năm 2023.</p>']
  ],
  lagi: [
    ['Số liệu: bài 24 thức trong sáu dòng', '<table class="mini"><tr><td>Ra đời</td><td>1956, Bắc Kinh</td></tr><tr><td>Thời gian</td><td>chừng 6 phút</td></tr><tr><td>Mở đầu</td><td>khởi thế: hai tay nâng, hạ</td></tr><tr><td>Lặp hai lần</td><td>đơn tiên</td></tr><tr><td>Khó nhất với người mới</td><td>hạ thế độc lập: ngồi thấp rồi đứng một chân</td></tr><tr><td>Kết</td><td>thu thế</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Trung Quốc, và gần như <b>mọi công viên</b> trên thế giới lúc sáng sớm. Ở Việt Nam, hầu hết là các nhóm dưỡng sinh.</p>',
    '<p>Trong thi đấu, thái cực quyền nằm trong wushu, có ở Asiad từ 1990. Giải thế giới riêng năm 2026 có 46 nội dung, 15 nước và vùng lãnh thổ có huy chương.</p>',
    '<p>Khi xem thi đấu, đừng nhìn tay. Nhìn <b>đỉnh đầu</b>. Người giỏi di chuyển cả sân mà đầu gần như không nhấp nhô.</p>'
  ],
  events: [
    ['SEA Games 34, wushu', '18 – 29/9/2027; ngày thi chưa thấy công bố', 'Malaysia', 'VTV; tìm nội dung thái cực quyền, thái cực kiếm'],
    ['Giải dưỡng sinh các tỉnh', 'rải rác cả năm', 'Việt Nam', 'hỏi nhóm ở công viên gần nhà'],
    ['Công viên gần nhà', 'mỗi sáng, 5 giờ', 'nơi bạn ở', 'đứng cuối hàng']
  ]
};
})();
