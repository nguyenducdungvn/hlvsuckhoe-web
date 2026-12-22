/* Nội dung bài "Pencak silat cho người mới" – khung ở js/guide.js, minh họa ở stage-pencak-silat.js
   Viết 22/12/2026. Chung kết 2018 theo Doanh Nhân Plus và Việt Nam News; điểm theo ActiveSG; thời gian hiệp theo UMS; lịch sử theo Wikipedia; giải 2026 theo báo Văn Hóa, VietnamPlus. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'pencak-silat-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: ngã bốn lần ở Jakarta', t: [
    '<p>Jakarta, tháng 8/2018, chung kết Asiad. <b>Nguyễn Văn Trí</b> bị quật ngã. Đứng dậy, ngã lần nữa. Đầu hiệp hai, thêm hai lần. Có trọng tài đã chấm anh kém tám điểm.' + C('jakarta', 'Xem') + '</p><p>Anh thắng trận ấy, năm trọng tài đều chọn anh. Vàng.</p>',
    '<p>Làm sao gỡ được tám điểm? Từng cú đá hai điểm một. Đối thủ người Malaysia thì nóng lên, đấm vào mặt, bị phạt. Người vừa ngã bốn lần lại là người bình tĩnh hơn.' + C('tendangan', 'Hai điểm một') + '</p>',
    '<p>Cùng buổi ấy, Trần Đình Nam cũng lấy vàng hạng 75 kg. Trong môn võ của quần đảo, người Việt đã học, đã thua, rồi đứng ngang với thầy. Tháng 7/2026, ở giải châu Á tại Đồng Nai, Việt Nam đứng trên cả Indonesia.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: con hổ rón rén', t: [
    '<p>Hai người mặc đồ đen, đứng thấp, tay mở như đang múa. Họ đi vòng quanh nhau, rất chậm. Rồi <b>một cú đá, một cái bắt chân, một người nằm sàn</b>. Tất cả trong một nhịp thở.' + C('batchan', 'Xem chậm') + '</p>',
    '<p>Phần biểu diễn tên là <i>seni</i>, nghĩa là nghệ thuật. Có đôi song luyện đánh nhau ba phút, có dao, có gậy, nhanh tới mức bạn phải tin là họ thương nhau lắm.' + C('seni', 'Ganda') + '</p>',
    '<p>Nhiều lưu phái lấy dáng của con thú: hổ, khỉ, cò. Có lối đánh gần như nằm bò trên đất, sinh ra ở nơi ruộng trơn, đứng cao là trượt. Địa hình viết nên võ thuật, cũng như nó viết nên món ăn.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật đối kháng rút gọn', t: [
      '<ul><li>Ba hiệp, mỗi hiệp <b>2 phút</b>.</li><li>Đánh vào <b>thân có giáp</b>: từ dưới cổ tới trên hạ bộ.</li><li>Cấm đánh mặt, cổ, hạ bộ.</li></ul><p>' + C('pukulan', 'Đấm') + '</p>',
      '<p>Vào trận phải đứng thế tấn, tay mở, đi bước vòng, rồi mới được đánh. Bỏ qua phần ấy cũng là lỗi. Môn này không cho bạn lao vào như đòi nợ.</p>',
      '<p>Từ bộ luật năm 2022, chuỗi đòn không còn bị giới hạn sáu động tác như trước, và nhiều cách quật được mở ra trong một khoảng vài giây. Trận đấu nhanh lên trông thấy. Clip cũ trên mạng vì vậy có chỗ khác bây giờ.</p>'
    ] },
    diem: { title: 'Một, hai, ba', t: [
      '<ul><li>Đấm trúng: <b>1</b>.' + C('pukulan', 'Xem') + '</li><li>Đá trúng: <b>2</b>.' + C('tendangan', 'Xem') + '</li><li>Làm đối thủ ngã: <b>3</b>.' + C('jatuhan', 'Xem') + '</li></ul>',
      '<p>Và một điều hiếm có: gạt hoặc né được, rồi đánh trả ngay, thì <b>cộng thêm 1</b>. Vậy là có 1 + 1, 1 + 2, 1 + 3.' + C('gatdam', '1 + 1') + C('batchan', '1 + 3') + '</p>',
      '<p>Cách tính ấy dạy người ta kiên nhẫn. Ra đòn trước được tối đa 3. Chờ, đọc, rồi phản công được 4. Hai người cùng hiểu điều đó nên mới có cảnh đi vòng quanh nhau thật lâu: cả hai đang mời.</p>'
    ] },
    batchan: { title: 'Cú đá là lời mời', t: [
      '<p>Bạn đá, chân bạn duỗi ra. Đối thủ <b>ôm lấy</b>, quét chân còn lại. Bạn nằm sàn, họ được bốn điểm.' + C('batchan', 'Xem') + '</p>',
      '<p>Muốn không bị bắt: đá nhanh, rút nhanh, và đá khi đối thủ đang bận tay. Võ sĩ giỏi giả vờ đá để dụ người ta bắt hụt.' + C('tendangan', 'Rút chân về') + '</p>',
      '<p>Trí ngã bốn lần ở Jakarta nhiều khả năng vì những pha như thế. Anh không thôi đá. Anh đổi lúc đá. Từ xa nhìn thì cùng một đòn, chỉ sớm hơn một phần tư giây.</p>'
    ] },
    nga: { title: 'Ngã rồi đứng dậy', t: [
      '<p>Ngã mất 3 điểm, không mất trận. Đứng dậy, chỉnh lại đai, vào thế.' + C('jakarta', 'Bốn lần') + '</p>',
      '<p>Bí quyết là đừng gỡ gấp. Thua 6 điểm, cần ba cú đá trúng trong bốn phút còn lại. Chia nhỏ ra thì thấy làm được. Người nóng ruột sẽ lao vào, và lại bị bắt chân.' + C('tendangan', 'Ba cú như vậy') + '</p>',
      '<p>Phần thưởng của bình tĩnh còn ở phía bên kia: đối thủ thấy bạn không gục thì bắt đầu sốt ruột. Ở Jakarta, chính người dẫn điểm mới là người phạm lỗi. Tôi kể chuyện này cho con tôi nhiều lần rồi.</p>'
    ] },
    seni: { title: 'Seni: khi võ là nghệ thuật', t: [
      '<ul><li><b>Tunggal</b>: một người, tay không, dao, gậy.</li><li><b>Ganda</b>: hai người đánh theo kịch bản.' + C('seni', 'Xem') + '</li><li><b>Regu</b>: ba người cùng một nhịp.</li></ul>',
      '<p>Một bài dài 3 phút. Tunggal và regu tính số động tác đúng, trừ lỗi. Ganda chấm độ phong phú của đòn, sự chắc chắn, và <b>phần hồn</b>. Có hẳn một cột điểm cho phần hồn.</p>',
      '<p>Võ phục đen, khăn quấn hông bằng vải songket dệt chỉ vàng, tiếng trống và kèn. Năm 2019 UNESCO ghi danh truyền thống pencak silat là di sản văn hóa phi vật thể của nhân loại.</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Ở ta, silat thường dạy ở trung tâm thể thao tỉnh, trường năng khiếu, một số trường học. Lớp phong trào ít hơn karate, taekwondo. Gọi sở văn hóa, thể thao hỏi là nhanh nhất.</p>',
      '<ul><li>Tháng đầu: thế tấn thấp, bước vòng, gạt, <b>ngã</b>.</li><li>Đủ giáp thân, ống chân, bảo vệ hạ bộ mới đấu.</li><li>Đã học võ khác thì chuyển sang khá nhanh, nhưng phải bỏ thói đánh mặt.</li></ul>',
      '<p>Đứng thấp lâu nặng gối. Tập tăng dần, giữ gối theo hướng mũi chân, và tập cơ mông, cơ đùi song song. Hai chấn thương hay gặp là gối khi bị quét và khuỷu, cổ tay khi chống tay lúc ngã.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Pukulan</b>: đấm. <b>Tendangan</b>: đá. <b>Jatuhan</b>: làm ngã.</li><li><b>Pesilat</b>: người tập silat.</li><li><b>Tanding</b>: đối kháng. <b>Seni</b>: biểu diễn.</li></ul>',
      '<ul><li><b>Kuda-kuda</b>: thế tấn.</li><li><b>Tangkapan</b>: bắt chân.' + C('batchan', 'Xem') + '</li><li><b>Guntingan</b>: đòn kẹp kéo, họ hàng của kẹp chân vovinam.</li></ul>',
      '<ul><li><b>PERSILAT</b>: liên đoàn quốc tế, lập năm 1980 ở Jakarta.</li><li><b>Salam</b>: lời chào, hai tay chắp trước ngực.</li><li><b>Silek</b>: tiếng Minangkabau, một gốc của chữ silat.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'vo-si', name: 'Võ sĩ tanding', icon: '🖤', intro: 'Tôi thích người đá trước tôi.', order: ['batchan', 'diem', 'nga', 'luat', 'batdau', 'seni', 'thuatngu'],
      notes: { batchan: 'Nhìn hông, đừng nhìn chân. Chân nói dối.', nga: 'Tôi đếm hai nhịp thở trước khi đứng lên. Trọng tài cho phép mà.' } },
    { id: 'karate', name: 'Người từ karate sang', icon: '🔁', intro: 'Tôi đấm vào mặt theo thói quen. Ba lần nhắc là hết trận.', order: ['luat', 'diem', 'batchan', 'batdau', 'nga', 'seni', 'thuatngu'],
      notes: { luat: 'Chỉ đánh thân. Đơn giản mà mất nửa năm mới quen.', batchan: 'Ở karate chân đá ra là an toàn. Ở đây chân đá ra là cái tay nắm.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con gái tôi về nhà khoe: hôm nay con ngã đẹp lắm.', order: ['nga', 'batdau', 'seni', 'luat', 'diem', 'batchan', 'thuatngu'],
      notes: { nga: 'Cháu học được chữ “đứng dậy” ở đây nhanh hơn ở bất cứ bài giảng nào.', seni: 'Không thích đấu thì có phần biểu diễn, cũng có huy chương.' } },
    { id: 'nghe-si', name: 'Người yêu múa', icon: '🪭', intro: 'Tôi đi xem võ mà cứ tưởng đi xem múa. Rồi có người bay xuống sàn.', order: ['seni', 'batchan', 'luat', 'diem', 'nga', 'batdau', 'thuatngu'],
      notes: { seni: 'Nghe tiếng trống. Người giỏi đi trước trống nửa nhịp.', batchan: 'Đẹp ở chỗ dùng sức của người kia.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Cứ SEA Games là ta có vàng môn này, mà tôi chẳng hiểu luật.', order: ['diem', 'luat', 'batchan', 'nga', 'seni', 'batdau', 'thuatngu'],
      notes: { diem: 'Một, hai, ba. Thấy ai nằm sàn là ba. Thấy bắt chân rồi quật là bốn.', luat: 'Lúc họ đi vòng quanh nhau đừng bỏ đi lấy nước.' } }
  ],
  close: { title: 'Lời kết: trở lại Jakarta', verb: 'xem', t: [
    '<p>Người ta sẽ nhớ tấm vàng. Tôi nhớ lần đứng dậy thứ tư, khi chưa ai biết là sẽ có vàng.' + C('jakarta', '▸ Xem lại') + '</p>',
    '<p>Giờ bạn đọc được trận đấu: ai mời, ai nhận, ai được cộng thêm một. Xem lại pha bắt chân, để ý tay người đỡ.' + C('batchan', '▸ 1 + 3') + '</p>',
    '<p>Môn võ này thưởng cho người biết đỡ rồi mới đánh. Ít nơi nào trên đời ghi điểm cho sự nhẫn nại rõ ràng như thế, bằng số, trên bảng điện tử.' + C('gatdam', '▸ Gạt trước đã') + '</p>'
  ], challenge: [
    '<p>Đứng tấn thấp, đùi gần song song mặt đất, giữ 30 giây. Rồi thử bước vòng tròn mà đầu không nhấp nhô.</p>',
    '<p>Thua 8 điểm, còn 3 phút. Viết ra hai cách gỡ: một cách chỉ dùng đá, một cách có bắt chân.</p>',
    '<p>Xem một trận, chỉ đếm điểm đến từ phản đòn. Chiếm bao nhiêu phần trăm?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bắt chân quật ngã chỉ tập trên thảm, có thầy, sau khi đã ngã thành thạo. Ngã không chống tay thẳng.</li><li>Đủ giáp, ống chân, bảo vệ hạ bộ, bảo vệ răng khi đấu.</li><li>Đập đầu mà choáng, buồn nôn: ngừng, đi khám trong ngày.</li></ul>',
  next: [
    ['Vovinam: đôi chân biết bay', 'Người hàng xóm cũng mê đòn kẹp.'],
    ['Cầu mây: Nagoya, hiệp ba', 'Một báu vật khác của Đông Nam Á.'],
    ['Đứng dậy sau khi bị dẫn điểm', 'Các huấn luyện viên tâm lý nói gì.']
  ]
};
window.GUIDE.deep = {
  nga: [
    ['Số liệu: năm trọng tài ở Jakarta', '<table class="mini"><tr><th>Trọng tài</th><th>Trí</th><th>Yaacob</th></tr><tr><td>1</td><td>18</td><td>15</td></tr><tr><td>2</td><td>16</td><td>14</td></tr><tr><td>3</td><td>14</td><td>13</td></tr><tr><td>4</td><td>16</td><td>14</td></tr><tr><td>5</td><td>16</td><td>12</td></tr></table><p>Báo Doanh Nhân Plus ghi năm cặp điểm này; chúng tôi hiểu là của năm trọng tài, khớp với kết quả 5 – 0. Có người chỉ thấy anh hơn đúng một điểm.</p>']
  ],
  diem: [
    ['Cơ chế: chờ hay đánh trước?', '<div class="calc">Đá trước: trúng 40% × 2 = 0,8 điểm; bị bắt chân quật 10% × 4 = mất 0,4. Còn 0,4.<br>Chờ phản đòn: bắt được 15% × 4 = 0,6; trúng đá 25% × 2 = mất 0,5. Còn 0,1.</div><p>Các tỷ lệ là ví dụ. Chỉ cần bắt chân giỏi thêm chút nữa, từ 15% lên 25%, là chờ thắng hẳn đánh trước.</p>']
  ],
  seni: [
    ['Lịch sử: từ núi Tây Sumatra', '<p>Dấu vết dạy võ có hệ thống được cho là từ thế kỷ thứ 6 ở vùng cao của người Minangkabau. Theo một cách hiểu ở đó, <i>pencak</i> là phần biểu diễn bên ngoài, <i>silat</i> là phần đánh thật giữ kín. Ngày nay hai chữ đi liền nhau, để cả Indonesia lẫn Malaysia đều thấy tên mình ở trong.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê nhà là <b>Indonesia</b>, <b>Malaysia</b>, Singapore, Brunei, miền Nam Thái Lan. <b>Việt Nam</b> thi đấu môn này từ khoảng thập niên 1990 và luôn ở nhóm đầu.</p>',
    '<p>Tháng 12/2026, giải thế giới ở Uzbekistan có 48 nước và vùng lãnh thổ. Indonesia nhất, Malaysia nhì, Việt Nam ba với bảy huy chương vàng lứa tuổi trưởng thành.</p>',
    '<p>Silat có ở Asiad 2018 vì Indonesia là chủ nhà, rồi vắng ở hai kỳ sau. Ở SEA Games thì gần như luôn có. Môn võ của khu vực sống nhờ khu vực, và đang tìm đường ra xa hơn, từng nước một.</p>'
  ],
  events: [
    ['SEA Games 34', '18–29/9/2027', 'Malaysia, một trong hai quê nhà của môn này', 'đài có bản quyền tại Việt Nam'],
    ['Giải châu Á, Đông Nam Á, thế giới', 'xen kẽ các năm, chưa thấy lịch 2027', 'xem thông báo của PERSILAT', 'kênh YouTube của PERSILAT'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do'],
    ['Hội khỏe Phù Đổng', 'theo năm học', 'các tỉnh, thành', 'đến xem trực tiếp']
  ]
};
})();
