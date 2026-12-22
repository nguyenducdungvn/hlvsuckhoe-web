/* Nội dung bài "Bóng đá Úc cho người mới" – khung ở js/guide.js, minh họa ở stage-bong-da-uc.js
   Viết 22/12/2026. Chung kết 2026 theo AFL và NIT; luật, lịch sử theo Wikipedia. Số lần chuyền tay, quãng chạy là con số thường gặp, làm tròn. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bong-da-uc-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nút bấm ăn mừng', t: [
    '<p>Melbourne, 26/9/2026, chung kết. Fremantle, đội chưa vô địch bao giờ, dẫn <b>17 điểm</b> khi còn chưa tới năm phút. Họ có một cái nút ăn mừng riêng để cả sân gào lên. Họ bấm nút.' + C('phutcuoi', 'Xem chuyện sau đó') + '</p>',
    '<p>Brisbane ghi bốn bàn liền. Bàn cuối tới ở những giây cuối cùng. <b>96 – 89</b>. Hơn một trăm nghìn người trên sân, một nửa ôm nhau, một nửa ngồi xuống.</p>',
    '<p>Cầu thủ hay nhất trận lại là Shai Bolton, của đội thua. Hai mươi mốt năm rồi mới có chuyện ấy. Bài học của tôi: đừng bấm nút sớm. Bài học thứ hai: môn này đáng xem hơn cái tên của nó.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: bay lên vai nhau', t: [
    '<p>Có một khoảnh khắc chỉ môn này có: một người chạy tới, tì gối lên vai người khác, và <b>bay</b>, để bắt một quả bóng.' + C('batcao', 'Xem') + '</p>',
    '<p>Rồi mọi thứ dừng lại. Anh ta đáp xuống, ôm bóng, không ai được chạm vào nữa. Từ hỗn loạn sang yên lặng trong một giây.</p>',
    '<p>Quả bóng hình bầu dục nảy đi đâu thì chỉ nó biết. Mọi kế hoạch trong môn này đều có một dòng chữ nhỏ ở cuối: trừ khi bóng nảy khác.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<ol><li>Mỗi đội <b>18 người</b>, sân bầu dục.' + C('muoitam', 'Xem sân') + '</li><li>Đá bóng qua giữa hai cột cao: <b>6 điểm</b>.' + C('saudiem', 'Xem') + '</li><li>Qua khe bên: <b>1 điểm</b>.' + C('motdiem', 'Xem') + '</li></ol>',
      '<p>Bốn hiệp, mỗi hiệp 20 phút chưa tính bù giờ. Được đá, được <b>đấm</b> bóng, không được ném. Không có việt vị.</p>',
      '<p>Tắc bóng: chỉ được ôm từ <b>vai tới gối</b>, từ phía trước hoặc bên hông. Người bị ôm mà đã có thời gian xử lý thì phải đưa bóng đi, không thì mất bóng. Ẩu với đầu là phạt nặng, và những năm gần đây càng nặng.</p>'
    ] },
    tiso: { title: 'Đọc tỉ số', t: [
      '<p>Trên màn hình ghi <b>14.12 (96)</b>. Nghĩa là 14 bàn, 12 điểm lẻ, tổng 96.</p>',
      '<p>14 × 6 + 12 = 96. Fremantle 12.17 (89): sút nhiều hơn mà ít bàn hơn.' + C('phutcuoi', 'Xem') + '</p>',
      '<p>Cộng hai con số trước dấu ngoặc thì ra số lần sút: Brisbane 26, Fremantle <b>29</b>. Sút nhiều hơn mà thua, ở một trận thường thì tiếc. Ở trận chung kết thì nhớ cả đời.</p>'
    ] },
    batbong: { title: 'Bắt bóng: linh hồn của môn', t: [
      '<p>Bóng đá đi hơn <b>15 mét</b>, chưa ai chạm, bắt gọn: được một <b>mark</b>, đứng yên đá tiếp.' + C('batcao', 'Xem') + '</p>',
      '<p>Vì vậy cả môn xoay quanh việc đá sao cho <b>đồng đội bắt được</b>. Đá thấp, xoáy ngược, vào trước ngực.</p>',
      '<p>Muốn bắt trên cao: nhìn bóng, không nhìn người; bật một chân, gối kia nâng lên để giữ chỗ; hai tay ra <b>trước mặt</b>. Bắt bằng ngón, không bằng ngực. Người lớn chơi phong trào thì nên bắt trên mặt đất. Đáp xuống mới là phần khó.</p>'
    ] },
    datay: { title: 'Đá và đấm', t: [
      '<p>Chuyền gần: bóng đặt trên một tay, tay kia <b>nắm lại đấm</b>.' + C('damtay', 'Xem') + '</p>',
      '<p>Cú đá cơ bản là <b>drop punt</b>: thả bóng thẳng đứng, đá vào đầu dưới, bóng xoay ngược về sau. Xoay đều thì bay thẳng.</p>',
      '<p>Lỗi của người mới nằm ở <b>tay thả</b>, không ở chân. Thả lệch thì chân nào cũng cứu không nổi. Đứng yên, thả bóng xuống mu bàn chân hai mươi lần không đá. Trông ngớ ngẩn. Cứ làm.</p>'
    ] },
    chay: { title: 'Chạy với bóng', t: [
      '<p>Cứ <b>15 mét</b> phải nảy bóng xuống đất một lần.' + C('naybong', 'Xem') + '</p>',
      '<p>Đầu nhọn chạm đất, nghiêng về trước, nó sẽ bật lại tay. Trời mưa thì cúi xuống chạm bóng vào cỏ.</p>',
      '<p>Mỗi người một trận chạy 12 tới 15 cây số, xen những đoạn chạy hết sức. Tập cho môn này gần với tập chạy cự ly trung bình hơn tập bóng đá.</p>'
    ] },
    batdau: { title: 'Chơi thử ở Việt Nam', t: [
      '<p>Có câu lạc bộ <b>Vietnam Swans</b>, lập bởi người Úc sống ở đây, chào đón cả người chưa biết gì.</p>',
      '<p>Bản dễ cho người mới: <b>AFL 9s</b>, chín người mỗi bên, không tắc, chỉ chạm. Sân bóng đá thường là đủ.</p>',
      '<p>Buổi đầu ở công viên: hai người, một quả bóng bầu dục, cách nhau 15 mét, đá cho người kia bắt. Không có bóng thật thì bóng bầu dục trẻ em cũng được. Hai mươi phút sau bạn sẽ cười nhiều hơn là đá trúng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Goal</b>: 6 điểm.</li><li><b>Behind</b>: 1 điểm.</li><li><b>Mark</b>: bắt gọn, được đá tự do.' + C('batcao', 'Xem') + '</li></ul>',
      '<ul><li><b>Handball</b>: chuyền bằng nắm đấm.</li><li><b>Ruckman</b>: người cao tranh bóng khi trọng tài tung lên.</li><li><b>Speccy</b>: cú bắt bay lên vai người khác.</li></ul>',
      '<ul><li><b>Footy</b>: tên thân mật của môn.</li><li><b>Siren</b>: còi hết hiệp; bóng đã đá đi thì vẫn tính.</li><li><b>Norm Smith Medal</b>: hay nhất trận chung kết.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Mười phút đầu tôi tưởng họ quên luật. Hóa ra tôi chưa biết luật.', order: ['luat', 'tiso', 'batbong', 'datay', 'chay', 'batdau', 'thuatngu'],
      notes: { tiso: 'Tôi nhìn 14.12 và nghĩ là giờ địa phương.', batbong: 'Từ lúc biết chữ mark, tôi xem được cả trận.' } },
    { id: 'bong-da', name: 'Dân bóng đá', icon: '⚽', intro: 'Sút ra ngoài mà vẫn được một điểm. Cả đời tôi thiệt thòi.', order: ['luat', 'datay', 'tiso', 'batbong', 'chay', 'batdau', 'thuatngu'],
      notes: { datay: 'Chân tôi tốt. Tay thả bóng thì như người lạ.', luat: 'Không việt vị. Tôi đứng sẵn dưới cột, không ai cấm, cũng không ai chuyền.' } },
    { id: 'rugby', name: 'Dân bóng bầu dục', icon: '🏉', intro: 'Cùng hình quả bóng. Từ đó trở đi khác hết.', order: ['datay', 'luat', 'batbong', 'chay', 'tiso', 'batdau', 'thuatngu'],
      notes: { datay: 'Tôi ném một quả rất đẹp. Còi.', chay: 'Nảy bóng khi đang chạy, tôi thử một lần ở nhà. Vỡ cái cốc.' } },
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Đồng nghiệp người Úc rủ đi tập. Tôi đến vì lịch sự. Tôi ở lại vì vui.', order: ['batdau', 'datay', 'batbong', 'luat', 'chay', 'tiso', 'thuatngu'],
      notes: { batdau: 'Hỏi buổi nào không tắc người. Có đấy.', batbong: 'Ngón tay quấn băng một ngón. Lần sau tôi xòe tay ra.' } },
    { id: 'cha-me', name: 'Cha mẹ', icon: '👨‍👩‍👧', intro: 'Con tôi học ở Úc, gọi về bảo tham gia đội footy. Tôi lên mạng xem. Tôi gọi lại ngay.', order: ['luat', 'batdau', 'chay', 'batbong', 'datay', 'tiso', 'thuatngu'],
      notes: { batdau: 'Trẻ nhỏ chơi bản không va chạm. Tôi thở được.', batbong: 'Hỏi huấn luyện viên về quy định khi bị choáng đầu. Câu đó quan trọng nhất.' } }
  ],
  close: { title: 'Lời kết: trở lại phút cuối', verb: 'đá', t: [
    '<p>Còn chưa tới năm phút, kém 17 điểm. Ba bàn mới gần bằng. Bốn bàn mới hơn.' + C('phutcuoi', '▸ Xem lại') + '</p>',
    '<p>Người ta hay nói đội thắng có niềm tin. Tôi nghĩ lúc ấy họ chỉ có việc kế tiếp: giành quả này, đá quả này. Niềm tin là chữ người khác thêm vào hôm sau.</p>',
    '<p>Còn nếu bạn là Fremantle hôm ấy, thì mùa sau lại bắt đầu từ 0 – 0. Thể thao tử tế ở chỗ đó.' + C('batcao', '▸ Bay một cái') + '</p>'
  ], challenge: [
    '<p>Đọc ngay: 9.15 là bao nhiêu điểm? 10.8 thì sao? Đội nào thắng?</p>',
    '<p>Xem lại cảnh bắt bóng ở tốc độ Chậm, tìm lúc gối chạm vai.</p>',
    '<p>Xem mười phút tóm tắt một trận AFL và đếm số lần mark.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Môn va chạm mạnh: bắt đầu bằng bản không tắc người.</li><li>Va đầu, choáng, buồn nôn: ra sân ngay, đi khám, không chơi lại trong ngày.</li><li>Ngón tay dễ trật khi bắt bóng: xòe tay, tập bóng nhẹ trước.</li><li>Đeo bảo vệ răng khi có tắc bóng.</li><li>Đừng tập nhảy lên vai nhau.</li></ul>',
  next: [
    ['Bóng bầu dục 15 người', 'Cũng quả bóng ấy, được ném.'],
    ['Bóng bầu dục Mỹ', 'Dừng nhiều hơn, mũ to hơn.'],
    ['Bóng đá', 'Sút lệch thì không có điểm nào.']
  ]
};
window.GUIDE.deep = {
  tiso: [
    ['Phép tính: đáp án thử thách', '<div class="calc">9.15 = 9 × 6 + 15 = 69<br>10.8 = 10 × 6 + 8 = 68<br>→ đội 9.15 thắng một điểm</div><p>24 lần sút thắng 18 lần sút, dù ít bàn hơn.</p>']
  ],
  luat: [
    ['Phép tính: sân rộng bao nhiêu', '<div class="calc">sân 160 × 130 m, hình bầu dục<br>π × 80 × 65 ≈ 16.300 m² ≈ 1,6 ha<br>sân bóng đá 105 × 68 = 7.140 m²<br>→ rộng gấp hơn hai lần, chia cho 36 người</div>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Gần như chỉ ở <b>Úc</b>, và ở đó thì rất lớn: trận chung kết 2026 có 100.023 người trên sân.</p>',
    '<p>Luật đầu tiên viết ở Melbourne tháng 5/1859, sớm hơn cả luật bóng đá của Anh vài năm. Ở châu Á có các câu lạc bộ người Úc xa xứ, đội Việt Nam là <b>Vietnam Swans</b>.</p>',
    '<p>Mùa giải từ tháng 3 tới tháng 9. Xem lần đầu: đừng cố theo bóng, hãy tìm <b>ai đang đứng trống ở phía trước</b>. Đó là người sắp nhận quả đá tới.</p>'
  ],
  events: [
    ['AFL, mùa giải nam', 'tháng 3 – 9/2027', 'khắp nước Úc', 'dịch vụ xem trực tuyến của AFL cho người ngoài nước Úc'],
    ['Chung kết AFL', 'cuối tháng 9/2027, đá buổi chiều', 'Melbourne', 'như trên; tóm tắt trên YouTube của AFL'],
    ['AFLW, giải nữ', 'tháng 8 – 11', 'khắp nước Úc', 'như trên']
  ]
};
})();
