/* Nội dung bài "Arnis cho người mới" – khung ở js/guide.js, minh họa ở stage-arnis.js
   Viết 22/12/2026. Nguồn gốc theo Rappler, AFP/ABS-CBN; huy chương SEA Games 2023 theo Wikipedia; luật thi đấu theo tài liệu dạy học của Philippines, từng giải có thể khác. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'arnis-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai người Việt ở Phnom Penh', t: [
    '<p>Tháng 5/2023, SEA Games ở Phnom Penh. Môn arnis, võ gậy của người Philippines. Nước này đứng đầu, dĩ nhiên. Nhưng hai trong mười hai tấm huy chương vàng về tay người Việt: <b>Bùi Đình Quyết</b> và <b>Vũ Thị Thanh Bình</b>.' + C('phnompenh', 'Xem') + '</p>',
    '<p>Hôm ấy ít ai ở nhà để ý. Cái tên nghe cứ như một loại thuốc.</p>',
    '<p>Còn đây là chuyện người Philippines hay kể: thời Tây Ban Nha cai trị, dân không được mang đao kiếm. Họ bèn tập bằng <b>gậy</b>, có khi giấu bài tập trong điệu múa. Sử sách chưa chứng minh hết chuyện này. Nhưng cây gậy thì vẫn còn đó.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai cây gậy trò chuyện', t: [
    '<p>Hai người, bốn cây gậy mây, gõ vào nhau: trên, dưới, trên. Cộc, cộc, cộc. Nhắm mắt lại thì tưởng <b>nhạc</b>.' + C('songgay', 'Nghe') + '</p>',
    '<p>Bài tập ấy tên sinawali, nghĩa là <b>đan</b>, như đan chiếu. Đường gậy bắt chéo qua lại như sợi ngang, sợi dọc.</p>',
    '<p>Nhiều môn võ dạy tay không trước, vũ khí sau. Môn này làm ngược lại: cầm gậy từ buổi đầu. Vì cây gậy chỉ là cánh tay dài thêm bảy mươi phân, và mọi đường đánh bỏ gậy ra vẫn đúng.</p>'
  ] },
  blocks: {
    luat: { title: 'Thi đấu thế nào', t: [
      '<p>Hai kiểu. <b>Anyo</b>: đi bài, chấm điểm đẹp và chắc. <b>Đối kháng</b>: mặc giáp, đội mũ, đánh nhau bằng một cây gậy.' + C('hiepdau', 'Xem') + '</p>',
      '<p>Theo một bộ luật đang được dạy trong trường học Philippines: <b>hai hiệp, mỗi hiệp một phút</b>, nghỉ 30 giây, ba giám khảo, sân vuông 8 mét. Không đánh dưới đùi, không đấm đá.</p>',
      '<p>Rơi gậy là mất điểm; rơi ba lần thì thua.' + C('tuocgay', 'Xem') + ' SEA Games có cả nội dung gậy bọc đệm và gậy mây thật. Luật từng giải có khác nhau.</p>'
    ] },
    cay: { title: 'Cây gậy', t: [
      '<p>Gậy mây dài chừng <b>71 cm</b>, to bằng ngón chân cái, nhẹ và dẻo.</p>',
      '<p>Mây tốt vì khi hỏng nó <b>tưa ra</b> thành sợi, chứ không gãy thành mảnh nhọn như gỗ cứng.</p>',
      '<p>Cầm chừa cán lại một khoảng bằng nắm tay. Đoạn chừa ấy không thừa: nó để móc, để gạt, để giữ cổ tay người kia khi tước gậy.</p>'
    ] },
    goc: { title: 'Đánh theo góc', t: [
      '<p>Người ta không học tên đòn, người ta học <b>số</b>. Số 1: chéo từ trên phải xuống. Số 2: chéo từ trên trái xuống.' + C('namgoc', 'Xem') + '</p>',
      '<p>Số 3 và 4: ngang vào sườn, hai bên. Số 5: đâm thẳng vào bụng. Nhiều trường phái dạy <b>mười hai</b> góc; năm góc đầu khá giống nhau.</p>',
      '<p>Cái hay của góc: gậy, dao, cái ô, bàn tay không, đi cùng một đường thì đỡ cùng một cách. Học năm góc là học được cho cả tủ đồ.</p>'
    ] },
    danh: { title: 'Một cú đánh', t: [
      '<p>Chân bước, hông xoay, vai, khuỷu, rồi mới tới cổ tay.' + C('chemcheo', 'Xem') + ' Gậy tới sau cùng và nhanh nhất.</p>',
      '<p>Đừng gồng cổ tay từ đầu. <b>Lỏng khi đi, chặt khi chạm</b>, rồi lỏng ngay để kéo về.</p>',
      '<p>Đầu gậy nhanh gấp nhiều lần bàn tay. Vì vậy khoảng cách là tất cả: đứng ngoài tầm đầu gậy một gang, hoặc bước hẳn vào trong. Ở lưng chừng là chỗ đau nhất.</p>'
    ] },
    do: { title: 'Đỡ và tước', t: [
      '<p>Đỡ bằng gậy, <b>tay kia đỡ phía sau</b> hoặc sẵn sàng giữ cổ tay họ.' + C('dogay', 'Xem') + '</p>',
      '<p>Tước gậy: đỡ, giữ cổ tay, xoay ngược chiều ngón cái họ.' + C('tuocgay', 'Xem') + ' Ngón cái là chỗ yếu nhất của mọi cái nắm tay.</p>',
      '<p>Người giỏi không cố tước. Họ đánh trúng <b>bàn tay cầm gậy</b> trước. Người tập xưa gọi là nhổ nanh con rắn. Tập thì đánh vào gậy của nhau, đừng đánh vào tay thật.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Hai cây gậy mây, hoặc ống nhựa bọc xốp.</li><li>Kính bảo hộ khi tập đôi.</li><li>Khoảng trống hai sải tay mỗi bên.</li></ul>',
      '<p>Tuần đầu, một mình trước gương: năm góc, mỗi góc hai mươi lần, mỗi tay. Tuần hai, hai người gõ gậy theo nhịp chậm.' + C('songgay', 'Xem') + '</p>',
      '<p>Việt Nam có đội tuyển dự SEA Games, nên có người dạy; lớp cho người ngoài thì còn ít. Hỏi trung tâm thể thao tỉnh, thành, hoặc tìm chữ “arnis”, “eskrima”, “kali”.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Arnis, eskrima, kali</b>: ba tên, cùng một nhà.</li><li><b>Baston</b>: cây gậy.</li></ul>',
      '<ul><li><b>Sinawali</b>: bài hai gậy đan nhau.' + C('songgay', 'Xem') + '</li><li><b>Anyo</b>: bài quyền.</li><li><b>Laban</b>: đối kháng.</li></ul>',
      '<ul><li><b>Solo baston</b>: một gậy.</li><li><b>Espada y daga</b>: một dài, một ngắn.</li><li><b>Padded stick</b>: gậy bọc đệm.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Buổi đầu tôi tự gõ vào đầu gối mình ba lần.', order: ['cay', 'goc', 'danh', 'do', 'luat', 'batdau', 'thuatngu'],
      notes: { cay: 'Nhẹ hơn tôi tưởng. Đau hơn tôi tưởng.', goc: 'Một, hai, ba, bốn, năm. Đếm to lên thì tay tự đi.' } },
    { id: 'nguoi-nhac', name: 'Người đánh trống', icon: '🥁', intro: 'Tôi vào vì tiếng gõ. Rồi ở lại.', order: ['cay', 'do', 'goc', 'danh', 'batdau', 'luat', 'thuatngu'],
      notes: { do: 'Đỡ đúng nhịp thì nghe cộc. Đỡ trễ thì nghe tôi kêu.', danh: 'Cổ tay lỏng, y như cầm dùi.' } },
    { id: 'vo-si', name: 'Người tập võ khác', icon: '🥋', intro: 'Mười năm tay không. Cây gậy đầu tiên tới từ góc tôi không nhìn thấy.', order: ['danh', 'do', 'goc', 'luat', 'cay', 'batdau', 'thuatngu'],
      notes: { danh: 'Tầm xa hơn bảy mươi phân. Mọi khoảng cách tôi biết đều sai.', do: 'Đưa tay trần ra đỡ gậy: chỉ làm một lần.' } },
    { id: 'phu-nu', name: 'Người nhỏ con', icon: '👩', intro: 'Tôi nặng 45 ký. Cây gậy không hỏi tôi bao nhiêu ký.', order: ['cay', 'goc', 'danh', 'do', 'batdau', 'luat', 'thuatngu'],
      notes: { danh: 'Tốc độ ở đầu gậy, không ở bắp tay.', batdau: 'Ngoài đường thì chạy vẫn tốt hơn mọi môn võ.' } },
    { id: 'co-giao', name: 'Cô giáo thể dục', icon: '👩‍🏫', intro: 'Ở Philippines, môn này nằm trong giờ thể dục. Tôi đọc mà ghen.', order: ['batdau', 'cay', 'goc', 'do', 'danh', 'luat', 'thuatngu'],
      notes: { cay: 'Lõi xốp bơi cắt đôi, quấn băng dính. Bốn mươi cây, một buổi chiều.', do: 'Gõ gậy theo nhịp bài hát. Lớp ồn, nhưng ồn đúng nhịp.' } }
  ],
  close: { title: 'Lời kết: thứ không cấm được', verb: 'tập', t: [
    '<p>Người ta cấm lưỡi đao. Người ta không cấm được <b>đường đi của lưỡi đao</b>. Nó ở lại trong cổ tay, trong điệu múa, trong cây gậy mây chẳng ai buồn tịch thu.</p>',
    '<p>Bốn trăm năm sau, năm 2009, Philippines ghi vào luật: đây là môn thể thao quốc gia. Rồi nó đi ra ngoài, tới Phnom Penh, tới tay hai người Việt.' + C('phnompenh', '▸ Xem lại') + '</p>',
    '<p>Tôi nghĩ những thứ đáng giữ thường nhẹ như thế. Không ai để ý khi bạn mang nó đi.' + C('songgay', '▸ Nghe tiếng gậy') + '</p>'
  ], challenge: [
    '<p>Xem cảnh hai gậy ở tốc độ Chậm. Ba nhịp là trên, dưới, trên; tay nào đi trước?</p>',
    '<p>Cuộn hai tờ báo thật chặt. Tập năm góc trước gương, mỗi góc mười lần.</p>',
    '<p>Rủ một người, gõ gậy báo theo một bài hát cả hai cùng thuộc.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Tập đôi phải đeo kính, đánh chậm, đánh vào gậy chứ không vào người.</li><li>Không đánh vào đầu, cổ, tay khi chưa có giáp.</li><li>Kiểm tra gậy: tưa nhiều thì bỏ.</li><li>Trần thấp, đèn chùm, trẻ con: nhìn trước khi vung.</li><li>Bài này để hiểu môn thể thao, không thay thầy dạy, và không để đánh nhau.</li></ul>',
  next: [
    ['Kendo', 'Một cây kiếm tre, và một tiếng hét.'],
    ['Đấu kiếm', 'Cùng chuyện khoảng cách, khác cây.'],
    ['Pencak silat', 'Người hàng xóm Đông Nam Á, tay không là chính.']
  ]
};
window.GUIDE.deep = {
  danh: [
    ['Phép tính: vì sao đầu gậy nhanh', '<div class="calc">cẳng tay quay quanh khuỷu: bàn tay cách khuỷu chừng 0,35 m<br>đầu gậy cách khuỷu: 0,35 + 0,6 = 0,95 m<br>cùng tốc độ quay: 0,95 ÷ 0,35 ≈ <b>2,7 lần</b></div><p>Chưa kể cổ tay bẻ thêm ở cuối cú đánh. Con số ước lượng, để thấy vì sao gậy mây nhẹ mà vẫn đau.</p>']
  ],
  luat: [
    ['Bảng: hai kiểu thi', '<table class="mini"><tr><th></th><th>Anyo</th><th>Đối kháng</th></tr><tr><td>Mặc</td><td>đồ biểu diễn</td><td>giáp, mũ</td></tr><tr><td>Gậy</td><td>một, hai, hoặc binh khí khác</td><td>một; bọc đệm hoặc gậy mây</td></tr><tr><td>Chấm</td><td>đẹp, chắc, khó</td><td>số đòn, hiệu quả, làm chủ sân</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê nhà là <b>Philippines</b>, nơi luật năm 2009 đưa arnis vào giờ thể dục ở trường. Có lớp ở Mỹ, châu Âu, Úc, thường dưới tên eskrima hoặc kali.</p>',
    '<p>SEA Games có arnis khi nước chủ nhà chọn: 2005, 2019, 2023. Năm 2023, Philippines 6 vàng; Campuchia, Myanmar, Việt Nam mỗi nước 2.</p>',
    '<p>Xem lần đầu: chọn <b>anyo đồng đội</b> trước. Ba người, sáu cây gậy, một nhịp. Xem đối kháng sau, vì nó nhanh tới mức mắt thường chỉ thấy hai cái mũ.</p>'
  ],
  events: [
    ['SEA Games', 'hai năm một lần; kỳ 2027 tôi chưa thấy arnis được xác nhận', 'nước chủ nhà', 'VTV và các kênh thể thao'],
    ['Palarong Pambansa', 'mỗi năm', 'Philippines, đại hội học sinh cả nước', 'YouTube'],
    ['Giải vô địch arnis Việt Nam', 'theo lịch ngành thể thao; hỏi trước', 'tùy tỉnh đăng cai', 'tới tận nơi']
  ]
};
})();
