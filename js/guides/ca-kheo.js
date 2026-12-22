/* Nội dung bài "Cà kheo cho người mới" – khung ở js/guide.js, minh họa ở stage-ca-kheo.js
   Viết 22/12/2026. Đua cà kheo Thịnh Lộc 20/4/2023 theo VnExpress; cà kheo Nam Định theo Infonet; Nghĩa Đô 2026 theo Nhân Dân, Báo Lào Cai; Namur theo Wikipedia. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ca-kheo-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: lá cờ cắm trong cái cốc', t: [
    '<p>Bãi biển làng Yên Điềm, Hà Tĩnh, sáng 20/4/2023. Mười tám ngư dân đứng trên những cây tre cao chừng <b>hai mét</b>. Chạy một trăm mét, cúi xuống rút lá cờ, chạy về, cắm cờ vào cái cốc. <b>Ngã là loại.</b>' + C('thinhloc', 'Xem') + '</p>',
    '<p>Hai người ngã. Anh Nguyễn Hồng Doãn về nhất. Giải thưởng: năm trăm nghìn đồng.</p>',
    '<p>Không ai trong số họ học cà kheo để thi. Nhiều đời nay, dân biển ở đây đứng trên cà kheo, đẩy lưới ra xa bờ hàng trăm mét để kiếm con tép, con moi. Cây tre làm cho chân dài ra vừa đủ để <b>đứng trên con sóng</b>. Thuyền lớn về rồi, nghề vãn dần. Cái dáng đi thì họ giữ lại.' + C('di2', 'Dáng đi ấy') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cao thêm hai gang, thấy khác hẳn', t: [
    '<p>Bước lên một đôi cà kheo thấp thôi, bạn đã nhìn thấy <b>nóc tủ lạnh nhà mình</b>. Lâu rồi chưa lau.</p>',
    '<p>Người đi giỏi không gồng. Họ <b>rơi</b> về phía trước, và mỗi bước là một lần đỡ kịp.' + C('di1', 'Xem') + '</p>',
    '<p>Trên cà kheo không có đứng yên. Mỗi chân chạm đất ở một điểm nhỏ như đồng xu. Bạn chỉ đứng được khi đang nhúc nhích. Tôi nghĩ nhiều chuyện khác trong đời cũng vậy, nhưng không môn nào nói thẳng ra như môn này.' + C('dungim', 'Thử đứng im') + '</p>'
  ] },
  blocks: {
    lagi: { title: 'Cà kheo là gì, ai đi', t: [
      '<p>Hai cây gậy có chỗ đặt chân. Đứng lên, cầm hai đầu, và đi.</p>',
      '<p>Ở vùng biển Nam Định, Hà Tĩnh, đó là <b>nghề</b>: cào ngao, xúc tép ở chỗ nước sâu. Ở miền núi, người ta đi cà kheo qua suối cho khỏi ướt, khỏi lạnh chân.</p>',
      '<p>Nay nó sống bằng hai cách: <b>hội thao</b> các dân tộc, và <b>biểu diễn</b>. Ở Nam Định có đội diễn hơn mười tiết mục, tất cả trên cà kheo. Bên Bỉ, thành phố Namur có trò hai đội cà kheo xô nhau ngã, chơi từ hơn sáu trăm năm trước, UNESCO ghi danh năm 2021.</p>'
    ] },
    lam: { title: 'Chọn hoặc làm một đôi', t: [
      '<ul><li>Chỗ đặt chân cao <b>20 tới 30 cm</b>.' + C('thap', 'Xem') + '</li><li>Đầu gậy cao tới nách khi đã đứng lên.</li><li>Tre già, thẳng, không nứt.</li></ul>',
      '<p>Bậc đặt chân phải chịu được <b>gấp đôi cân nặng</b> của bạn: bắt bu lông xuyên thân, hoặc chêm gỗ rồi quấn dây. Đinh thì sẽ tuột.</p>',
      '<p>Dân biển ngâm tre dưới bùn, hun khói cho mối mọt chừa ra, rồi mới làm. Người đi loại cao buộc thêm một vòng ở <b>đầu gối</b>, để gậy và cẳng chân thành một khối. Buộc như thế rất vững, và ngã thì không nhảy ra được. Người mới đừng buộc.</p>'
    ] },
    len: { title: 'Lên và đứng', t: [
      '<ol><li>Tựa lưng vào tường. Hai gậy hơi chếch ra trước.</li><li>Đặt một chân lên bậc.</li><li>Nhún, đưa chân kia lên.' + C('lengay', 'Xem') + '</li></ol>',
      '<p>Lên được rồi thì <b>giậm chân tại chỗ</b>, bước nhỏ và nhanh. Đừng cố đứng im.' + C('dungim', 'Vì sao') + '</p>',
      '<p>Mắt nhìn ngang, xa chừng mười mét. Nhìn xuống chân thì đầu kéo người gập, và bạn đi theo cái đầu. Người đi kèm đứng <b>phía trước</b>, vì người mới hay ngã tới.</p>'
    ] },
    di: { title: 'Đi, rẽ, và ngã cho khéo', t: [
      '<p>Kéo gậy lên bằng tay <b>cùng lúc</b> với nhấc chân. Tay phải với chân phải. Khác hẳn đi bộ.' + C('di1', 'Xem') + '</p>',
      '<p>Bước ngắn. Muốn rẽ thì giậm và xoay từng chút, đừng bẻ gậy.</p>',
      '<p>Thấy sắp ngã thì <b>thả gậy, nhảy xuống</b>, chạm đất bằng hai chân, gối gập.' + C('ngaxuong', 'Xem') + ' Với đôi 30 phân thì đó chỉ là bước xuống một bậc thang. Bởi vậy đừng vội lên cao: từ hai mét, bạn chạm đất với tốc độ của một chiếc xe đạp đang lao nhanh.' + C('caolon', 'So chiều cao') + '</p>'
    ] },
    thi: { title: 'Khi người ta thi', t: [
      '<p>Dễ hiểu nhất: chạy <b>từ đây tới kia</b>. Ai về trước thắng. Rơi chân xuống đất thì tùy luật: có nơi loại, có nơi cho lên đi tiếp tại chỗ.' + C('thinhloc', 'Xem') + '</p>',
      '<p>Hội thao các dân tộc hay có chạy cự ly ngắn, chạy tiếp sức, chia nam nữ. Đọc điều lệ của từng giải, vì chiều cao bậc và cách phạt mỗi nơi một khác.</p>',
      '<p>Nghĩa Đô, Lào Cai, tháng 11/2026 thi ba kiểu rất đáng bắt chước: <b>cà kheo đẹp</b> (chấm đôi gậy), <b>đôi chân mây</b> (đi loại cao từ 1,2 mét), và <b>vượt địa hình khó</b>. Hơn sáu trăm người cùng đi cà kheo trong một phần diễn, có cả cán bộ xã.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Sân đất, sân cỏ, phẳng. <b>Không tập trên gạch ướt.</b></li><li>Giày đế mỏng, mềm.</li><li>Mười phút một lần, có người đi kèm.</li></ul>',
      '<p>Phần lớn người ta đi được mười bước trong buổi đầu, trẻ con còn nhanh hơn. Chưa được thì hạ bậc xuống 15 phân.</p>',
      '<p>Lộ trình: 30 phân đi vững một vòng sân, quay đầu được, nhặt được cái mũ dưới đất; rồi mới lên 50. Trên 60 phân thì đội mũ bảo hiểm, đeo bảo vệ cổ tay và gối, và cần người dạy.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Kheo</b>: gọi tắt của cà kheo.</li><li><b>Bậc</b> hay <b>bàn đạp</b>: chỗ đặt chân.</li><li><b>Đi kheo</b>: đi trên cà kheo, cũng là tên nghề.</li></ul>',
      '<ul><li><b>Nén kheo</b>: vòng dây giữ gậy với đầu gối, cho người đi thạo.</li><li><b>Te, xiệp</b>: tên vài loại lưới đẩy; mỗi vùng gọi một kiểu.</li></ul>',
      '<ul><li><b>Échasseurs</b>: những người đi cà kheo ở Namur, Bỉ.</li><li><b>Peg stilts</b>: loại cà kheo biểu diễn buộc vào chân, không cầm tay.</li><li><b>Kỷ lục Việt Nam</b>: năm 2005 ghi nhận đôi cà kheo cao 4,8 mét ở Nam Định.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi ba mươi tư tuổi và vừa cao một mét chín mươi.', order: ['lagi', 'lam', 'len', 'di', 'batdau', 'thi', 'thuatngu'],
      notes: { len: 'Tựa tường. Bỏ qua lòng tự trọng ở bước này.', di: 'Tay phải đi với chân phải. Não tôi mất năm phút để đồng ý.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi rời cái điện thoại được bốn mươi phút. Tôi bấm giờ.', order: ['batdau', 'lam', 'len', 'di', 'lagi', 'thi', 'thuatngu'],
      notes: { lam: 'Tôi làm bậc 20 phân. Con đòi 40. Chúng tôi thương lượng bằng số vòng sân.', batdau: 'Con đi trước, tôi đi kèm. Rồi con đi kèm tôi.' } },
    { id: 'thay-the-duc', name: 'Thầy cô thể dục', icon: '📣', intro: 'Mười đôi tre, bốn mươi học sinh, một tiếng cười dài.', order: ['thi', 'batdau', 'len', 'di', 'lam', 'lagi', 'thuatngu'],
      notes: { thi: 'Tiếp sức đi: em nào ngã thì lên lại tại chỗ, không loại ai.', batdau: 'Kiểm tra từng bậc trước giờ học. Từng cái một.' } },
    { id: 'dan-bien', name: 'Người con vùng biển', icon: '🌊', intro: 'Ông tôi đứng ngoài kia, nước tới bậc, sương chưa tan.', order: ['lagi', 'lam', 'di', 'thi', 'len', 'batdau', 'thuatngu'],
      notes: { lagi: 'Đi trên cạn khó hơn dưới nước. Dưới nước có sóng đỡ, và ngã thì mềm.', thi: 'Hội làng, cả xóm ra bãi. Ai cũng có một người để hò tên.' } },
    { id: 'nguoi-dien', name: 'Người biểu diễn', icon: '🎭', intro: 'Khán giả nhìn mặt tôi. Tôi nghĩ về hai đồng xu dưới đất.', order: ['di', 'len', 'lam', 'batdau', 'thi', 'lagi', 'thuatngu'],
      notes: { di: 'Không bao giờ đứng im. Tôi nhún theo nhạc, và gọi đó là vũ đạo.', batdau: 'Có người dọn đường đi trước. Luôn luôn.' } }
  ],
  close: { title: 'Lời kết: trở lại cái cốc', verb: 'đi', t: [
    '<p>Lá cờ nhỏ, cái cốc nhỏ, và một người cao ba mét rưỡi cúi xuống.' + C('thinhloc', '▸ Xem lại') + '</p>',
    '<p>Để cúi được như thế mà không ngã, anh đã đứng trên kheo cả ngàn buổi sáng, vì một rổ tép chứ không vì năm trăm nghìn.</p>',
    '<p>Bạn thì chỉ cần hai cây tre, một bức tường, và một người đứng trước mặt sẵn sàng đỡ. Buông tường ra. <b>Bước đi, đừng đứng im.</b>' + C('di1', '▸ Bước') + '</p>'
  ], challenge: [
    '<p>Bấm “Đứng im” và đếm xem được mấy giây.</p>',
    '<p>Đứng một chân, nhắm mắt. Được mười giây chưa? Đó là bài khởi động của môn này.</p>',
    '<p>Hỏi người lớn tuổi nhất nhà xem hồi nhỏ có đi cà kheo không. Rồi ngồi nghe.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Người mới: bậc không quá 30 cm, không buộc gậy vào chân.</li><li>Tránh xa đường xe, dây điện, bậc thềm, nền ướt.</li><li>Ngã chống tay rất dễ gãy cổ tay. Tập nhảy xuống bằng chân trước khi tập đi.</li><li>Loãng xương, chóng mặt, đang mang thai: xem người khác đi cũng vui.</li></ul>',
  next: [
    ['Đẩy gậy', 'Cũng cây tre, lần này nắm ngang.'],
    ['Ném còn, đánh quay', 'Hàng xóm của cà kheo ở hội xuân.'],
    ['Nóc tủ lạnh', 'Lau đi.']
  ]
};
window.GUIDE.deep = {
  di: [
    ['Phép tính: ngã từ trên cao nhanh cỡ nào', '<div class="calc">tốc độ chạm đất = căn(2 × 9,8 × chiều cao bậc)<br>30 cm → 2,4 m/giây ≈ 9 km/giờ<br>120 cm → 4,8 m/giây ≈ 17 km/giờ<br>200 cm → 6,3 m/giây ≈ 23 km/giờ</div><p>Năng lượng thì tăng theo chiều cao: từ hai mét nặng gấp gần bảy lần từ ba mươi phân.</p>'],
    ['Phép tính: bước dài ra bao nhiêu', '<div class="calc">chân 85 cm, bước 70 cm<br>thêm 30 cm → (85 + 30) / 85 × 70 ≈ 95 cm<br>thêm 120 cm → ≈ 169 cm<br>thêm 200 cm → ≈ 235 cm</div><p>Giữ nguyên góc mở chân. Vì vậy người đi kheo trông thong thả mà đi nhanh hơn bạn chạy lúp xúp.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Ở ta: ven biển Nam Định, Hà Tĩnh, và nhiều hội thao miền núi, từ Lào Cai tới Gia Lai.</p>',
    '<p>Trên thế giới: Bỉ có đấu cà kheo ở Namur; vùng Landes nước Pháp từng có người chăn cừu đi kheo qua đầm lầy.</p>',
    '<p>Môn này chưa có giải quốc gia riêng. Nó nằm trong các ngày hội, nên lịch theo <b>hội làng</b>, không theo liên đoàn.</p>'
  ],
  events: [
    ['Hội thao các dân tộc thiểu số', 'nhiều tỉnh, thường mùa xuân; lịch 2027 chưa thấy công bố', 'Gia Lai, Khánh Hòa, Lào Cai…', 'báo của tỉnh'],
    ['Hội chùa Chân Tiên', 'đầu tháng 3 âm lịch', 'Thịnh Lộc cũ, Hà Tĩnh', 'ra bãi biển Yên Điềm buổi sáng'],
    ['Đấu cà kheo Namur', 'chủ nhật thứ ba của tháng 9, tức 19/9/2027', 'Namur, Bỉ', 'trang echasseurs.org']
  ]
};
})();
