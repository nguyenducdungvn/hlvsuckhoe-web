/* Nội dung bài "Mấu leo" – khung ở js/guide.js, minh họa ở stage-mau-leo.js
   Viết 28/12/2026. Dạng mấu, vật liệu theo Wikipedia; cách bám theo REI; lực lên ròng rọc gân: Vigouroux và cộng sự 2006 (PubMed). */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
function L(u, t) { return '<a href="' + u + '-cho-nguoi-moi.html">' + t + '</a>'; }
window.GUIDE = {
  slug: 'mau-leo-cho-nguoi-moi',
  tiers: ['Nhận mặt', 'Bám được', 'Giữ ngón tay'],
  open: { title: 'Mở đầu: bảy cái bắt tay', t: [
    '<p>Đứng trước bức tường đủ màu, người mới thấy một đống cục nhựa. Người leo lâu thấy những <b>cái bắt tay</b>.</p><p>Có cái nắm chặt lấy bạn.' + C('quai', 'Quai to') + ' Có cái chỉ chìa ra mấy đầu ngón.' + C('gobe', 'Gờ nhỏ') + '</p>',
    '<p>Có cái trơn, tròn, chẳng có gì để móc, vậy mà vẫn giữ được nếu bạn biết đứng ở đâu.' + C('macdoc', 'Mấu dốc') + '</p>',
    '<p>Bài này đi qua bảy dạng, từ thân thiện tới khó tính. Với mỗi dạng chỉ cần nhớ hai điều: <b>đặt tay thế nào</b>, và <b>người phải ở đâu</b> để cái tay ấy có ích. Điều thứ hai hay bị quên hơn.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đọc bằng da', t: [
    '<p>Mắt nhìn mấu rồi đoán. Tay chạm vào mới biết. Có mấu trông hiền mà trơn tuột, có mấu trông ghê mà lại có một chỗ lõm vừa khít ngón cái.</p>',
    '<p>Người leo giỏi chạm vào mấu rồi <b>dịch tay</b> thêm một chút, tìm chỗ ngon nhất, xong thì để yên. Tìm lâu thì mỏi, không tìm thì phí.</p>',
    '<p>Người tạc mấu cũng tạc bằng tay. Họ nặn khối xốp, sờ, gọt, sờ lại, rồi mới đổ khuôn. Nên lúc bạn đặt ngón cái vào đúng chỗ lõm ấy, có người đã đặt ngón cái của họ ở đó trước rồi.</p>'
  ] },
  blocks: {
    than: { title: 'Dễ gần: quai to và mấu kẹp', t: [
      '<p><b>Quai to</b> (jug): móc cả bàn tay. Gặp nó thì thở, lắc tay, nhìn lên.' + C('quai', 'Xem') + '</p><p><b>Mấu kẹp</b> (pinch): bốn ngón một bên, ngón cái một bên.' + C('kepngon', 'Xem') + '</p>',
      '<p>Lỗi hay gặp ở quai to là <b>bóp quá chặt</b>. Nó giữ bạn rồi, không cần bạn giữ nó. Nới lực ra tới khi gần tuột, rồi thêm lại một chút. Mức ấy là đủ.</p>',
      '<p>Ở mấu kẹp, ngón cái làm nửa công việc. Nhiều người leo cả tháng mà ngón cái vẫn chơi không. Thử chủ động tìm chỗ cho nó ở <b>mọi</b> mấu, kể cả quai to và gờ nhỏ.</p>'
    ] },
    kho: { title: 'Khó tính: gờ nhỏ và mấu lỗ', t: [
      '<p><b>Gờ nhỏ</b> (crimp, edge): chỉ vừa đầu ngón.' + C('gobe', 'Xem') + '</p><p><b>Mấu lỗ</b> (pocket): thò được một tới ba ngón.' + C('lothung', 'Xem') + '</p>',
      '<p>Gờ nhỏ thích người ở sát tường, để tay kéo thẳng xuống. Người càng ngả ra, tay càng bị kéo ra khỏi gờ. Nên mấu nhỏ mà tuột, hãy sửa cái hông trước.</p>',
      '<p>Mấu lỗ hai ngón thì dùng ngón giữa và áp út, hoặc ngón giữa với ngón trỏ, tùy tay. Lỗ một ngón là chuyện của người leo nhiều năm. Người mới có quyền đi vòng, không ai trừ điểm.</p>'
    ] },
    la: { title: 'Lạ đời: mấu dốc, mấu ngửa, khối lớn', t: [
      '<p><b>Mấu dốc</b> (sloper): úp cả lòng bàn tay, người treo thấp.' + C('macdoc', 'Xem') + '</p><p><b>Mấu ngửa</b> (undercling): lòng bàn tay ngửa lên, kéo ngược.' + C('maungua', 'Xem') + '</p><p><b>Khối lớn</b> (volume): một mảng tường nổi.' + C('khoilon', 'Xem') + '</p>',
      '<p>Mấu dốc giữ bạn bằng <b>ma sát</b>. Treo thẳng xuống thì tay bị ép vào mấu. Ngả ra thì tay bị kéo khỏi mấu.' + C('truottay', 'Xem lúc trượt') + ' Da khô, mấu sạch thì dễ hơn, nên người ta mới mang phấn và bàn chải.</p>',
      '<p>Mấu ngửa lúc còn ở trên đầu thì khổ sở, lên tới ngang hông thì bỗng khỏe. Vậy bí quyết là <b>bước chân cao</b> cho mau tới lúc ấy. Khối lớn thì cứ đặt chân lên thử, đa phần đứng được.</p>'
    ] },
    banTay: { title: 'Ba kiểu đặt ngón', t: [
      '<ul><li><b>Mở</b>: ngón thoải, dài ra.</li><li><b>Nửa kín</b>: khớp giữa gập chừng vuông góc.</li><li><b>Bấu kín</b>: gập nhọn, ngón cái khóa lên.' + C('taymo', 'Xem') + '</li></ul>',
      '<p>Bấu kín thấy chắc nhất nên người mới hay dùng. Cái giá là lực lớn dồn lên <b>vòng giữ gân</b> ở gốc ngón, thứ hồi phục rất chậm.</p>',
      '<p>Năm 2006, một nhóm ở Grenoble dựng mô hình ngón tay và ước tính: lực lên vòng A2 khi bám mấu dốc nhỏ hơn khi bấu kín tới <b>36 lần</b>. Đó là mô hình tính trong tư thế tĩnh, đừng hiểu là bấu kín nguy hiểm gấp 36 lần. Nhưng nó đủ để chọn thói quen: mở tay trước, bấu kín khi thật cần.</p>'
    ] },
    nguoi: { title: 'Mấu chỉ một hướng, người theo hướng ấy', t: [
      '<p>Mỗi mấu có một hướng kéo tốt nhất. Mặt lõm quay lên thì treo thẳng xuống. Mặt lõm quay sang phải thì ngả người sang trái.</p>',
      '<p>Mấu quay ngang gọi là <b>mấu cạnh</b> (sidepull). Kéo một bên, chân đạp bên kia, như kéo cánh cửa kẹt. Người mới hay cố kéo nó xuống, rồi bảo mấu trơn.</p>',
      '<p>Vì vậy cùng một cái mấu, người đặt đường chỉ cần xoay đi một góc là thành bài khác. Trước khi leo, nhìn từng mấu và hỏi: <b>nó muốn mình đứng ở đâu?</b> Câu này gỡ được nhiều bài hơn mười lần thử.</p>'
    ] },
    lieu: { title: 'Làm bằng gì, giữ thế nào', t: [
      '<p>Phần lớn là <b>nhựa polyurethane</b> hoặc <b>polyester</b>. Có mấu gỗ, mấu sợi thủy tinh. Phấn magie giữ tay khô.</p>',
      '<p>Polyurethane nhẹ, dai, ít mẻ. Polyester nặng và giòn hơn, nhiều nơi ở châu Âu vẫn thích. Mấu gỗ êm da, hay dùng để tập ngón. Khối lớn thường bằng gỗ hoặc sợi thủy tinh, có lỗ sẵn để gắn thêm mấu lên trên.</p>',
      '<p>Mấu bẩn thì trơn: phấn cũ, mồ hôi và cao su đế giày bít hết nhám. Chải vài nhát trước khi thử lại là phép lịch sự, mà cũng là mẹo. Lau đế giày trước khi leo thì giữ được cả tường lẫn mặt mũi.</p>'
    ] },
    tap: { title: 'Tập nhận mặt trong bốn buổi', t: [
      '<ul><li>Buổi 1: chỉ leo quai to, tập bám nhẹ tay.</li><li>Buổi 2: tìm chỗ cho ngón cái ở mọi mấu.</li><li>Buổi 3: mấu dốc trên tường thoải.' + C('macdoc', 'Xem') + '</li><li>Buổi 4: gờ nhỏ, bàn tay mở, chân thật chắc.</li></ul>',
      '<p>Mỗi tuần hai buổi, cách nhau ít nhất hai ngày. Bài dễ chiếm hơn nửa buổi. Ngón tay mỏi trước cơ bắp thì dừng, dù trong người còn hăng.</p>',
      '<p>Cơ khỏe lên sau vài tuần, gân cần nhiều tháng. Khoảng lệch ấy là chỗ người mới tiến nhanh hay bị đau. Đừng treo ván tập ngón trong năm đầu. Cách di chuyển, cách rơi thì có ở ' + L('boulder', 'bài về buổi leo đầu tiên') + '.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Jug</b>: quai to.' + C('quai', 'Xem') + '</li><li><b>Crimp</b>: gờ nhỏ.' + C('gobe', 'Xem') + '</li><li><b>Sloper</b>: mấu dốc.' + C('macdoc', 'Xem') + '</li><li><b>Pinch</b>: mấu kẹp.' + C('kepngon', 'Xem') + '</li></ul>',
      '<ul><li><b>Pocket</b>: mấu lỗ.' + C('lothung', 'Xem') + '</li><li><b>Undercling</b>: mấu ngửa.' + C('maungua', 'Xem') + '</li><li><b>Volume</b>: khối lớn.' + C('khoilon', 'Xem') + '</li><li><b>Sidepull</b>: mấu kéo ngang.</li></ul>',
      '<ul><li><b>Chip</b>: mấu chân bé xíu.</li><li><b>Mono</b>: lỗ một ngón.</li><li><b>Gaston</b>: tay đẩy ra như cạy cửa thang máy.</li><li><b>A2</b>: vòng giữ gân ở gốc ngón.' + C('taymo', 'Xem') + '</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi gọi chúng là cục đỏ, cục xanh, cục phản bội.', order: ['than', 'kho', 'la', 'nguoi', 'tap', 'banTay', 'lieu', 'thuatngu'],
      notes: { than: 'Tôi ôm cái quai to như ôm người thân ở sân bay.', la: 'Cục tròn trơn nhất lại giữ được tôi, lúc tôi thôi giãy.' } },
    { id: 'dan-may', name: 'Người gõ phím cả ngày', icon: '⌨️', intro: 'Mười ngón tay này nuôi cả nhà tôi. Tôi xin phép hỏi kỹ.', order: ['banTay', 'tap', 'than', 'kho', 'la', 'nguoi', 'lieu', 'thuatngu'],
      notes: { banTay: 'Bàn tay mở. Dán câu ấy lên màn hình.', tap: 'Hôm sau gõ phím mà ngón nhói thì nghỉ leo, đừng nghỉ gõ rồi leo tiếp.' } },
    { id: 'tho-gom', name: 'Người làm gốm', icon: '🏺', intro: 'Ai nặn cái mấu này đã nghĩ tới bàn tay người khác. Tôi nhận ra ngay.', order: ['lieu', 'la', 'than', 'nguoi', 'kho', 'banTay', 'tap', 'thuatngu'],
      notes: { lieu: 'Bề mặt nhám quá thì rách da, mịn quá thì trơn. Men gốm cũng một chuyện ấy.', la: 'Mấu dốc là cái bát úp. Tôi biết chỗ nào của cái bát thì giữ được tay.' } },
    { id: 'ky-su', name: 'Kỹ sư cơ khí', icon: '⚙️', intro: 'Lực, hướng, ma sát. Hết rồi, còn lại là can đảm.', order: ['nguoi', 'la', 'kho', 'banTay', 'than', 'lieu', 'tap', 'thuatngu'],
      notes: { la: 'Góc ma sát. Tôi học năm thứ nhất và hôm nay mới dùng.', nguoi: 'Đổi hướng lực rẻ hơn tăng lực.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👨‍👧', intro: 'Con tôi biết tên bảy loại mấu. Bảng cửu chương thì chưa.', order: ['than', 'la', 'banTay', 'tap', 'kho', 'nguoi', 'lieu', 'thuatngu'],
      notes: { banTay: 'Ngón tay trẻ còn đang lớn. Cháu kêu đau khớp giữa ngón là nghỉ và đi khám.', than: 'Chọn bài toàn quai to. Leo được nhiều thì mới mê.' } }
  ],
  close: { title: 'Lời kết: nới tay ra', verb: 'bám', t: [
    '<p>Điều người leo lâu nói với người mới nhiều nhất không phải “bám chặt vào”. Mà là <b>“nới tay ra”</b>.' + C('quai', '▸ Xem lại') + '</p>',
    '<p>Bám chặt vì sợ. Sợ thì mỏi, mỏi thì ngã, ngã thì càng sợ. Nới ra một chút, thấy vẫn còn đó, vòng ấy mới đứt.</p>',
    '<p>Bảy cái bắt tay, cái nào cũng dạy một liều lượng khác nhau. Có thứ phải giữ thật chắc. Có thứ chỉ cần áp nhẹ và đứng đúng chỗ. Phân biệt được hai thứ đó thì dùng được cả ở ngoài phòng leo.</p>'
  ], challenge: [
    '<p>Mở cửa tủ, xách túi, cầm cốc: mỗi việc giống dạng mấu nào trong bảy dạng?</p>',
    '<p>Xem cảnh mấu dốc trượt ở tốc độ Chậm. Mũi tên ra khỏi quạt sáng ở góc bao nhiêu?</p>',
    '<p>Lần tới phòng leo, chọn một bài dễ và leo ba lần, mỗi lần bám nhẹ hơn. Lần thứ ba tuột ở đâu?</p>'
  ] },
  warn: '<p><b>Giữ ngón tay</b></p><ul><li>Nghe tiếng “bụp”, sưng, đau nhói ở gốc ngón: ngừng leo và đi khám.</li><li>Tháo nhẫn trước khi leo. Nhẫn mắc vào mấu có thể lột cả ngón tay.</li><li>Lỗ một ngón, ván treo ngón: chưa dành cho người mới, càng không dành cho trẻ đang lớn.</li><li>Da rách thì nghỉ, đừng dán băng leo tiếp cho hết vé.</li></ul>',
  next: [
    ['Đau ngón tay ở người leo', 'Phân biệt mỏi, viêm và rách vòng giữ gân.'],
    ['Phấn và mồ hôi tay', 'Bột, cục, nước: loại nào hợp phòng leo.'],
    ['Chọn đôi giày leo đầu tiên', 'Chật tới đâu là vừa.']
  ]
};
window.GUIDE.deep = {
  banTay: [['Bằng chứng: con số 36 ở đâu ra', '<p>Vigouroux và cộng sự, <i>Journal of Biomechanics</i>, 2006 (tra qua PubMed, <a href="https://doi.org/10.1016/j.jbiomech.2005.08.027" rel="noopener">DOI</a>). Họ dùng mô hình ba chiều để ước tính lực căng gân và lực lên hai vòng A2, A4 trong hai kiểu bám. Khi bám mấu dốc, lực lên A2 thấp hơn 36 lần, lên A4 thấp hơn 4 lần so với bấu kín.</p><p>Đây là ước tính bằng mô hình, tư thế tĩnh. Nó nói về lực, không nói về tỉ lệ chấn thương.</p>']],
  la: [['Phép tính: vì sao 31 độ', '<div class="calc">bắt đầu trượt khi tan(góc lệch) = hệ số ma sát<br>hệ số 0,6 → 31°<br>hệ số 0,8 → 39°<br>hệ số 0,4 → 22°</div><p>Hệ số thật của da trên nhựa thay đổi theo mồ hôi, phấn, độ nhám. Vì vậy cùng một mấu, sáng mát bám được, chiều nồm thì không.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Muốn thấy đủ bảy dạng trong một buổi, xem thi <b>boulder</b>. Muốn thấy gờ nhỏ nối nhau dài hơi, xem <b>leo dẫn</b>. Cách tính điểm có ở ' + L('leo-nui', 'bài leo núi thể thao') + '.</p>',
    '<p>Vài năm nay đường thi dùng nhiều khối lớn và mấu hai mặt: nửa nhám, nửa bóng loáng. Nửa bóng là để nhìn cho đẹp, và để ai đặt chân nhầm thì biết ngay.</p>',
    '<p>Khi xem, chọn một mấu và theo dõi cả lượt thi. Mỗi người chạm vào nó một kiểu. Người lên được đỉnh thường không phải người bóp mạnh nhất.</p>'
  ],
  events: [
    ['World Climbing Series', 'tháng 4 tới tháng 9/2027', 'nhiều chặng trên thế giới', 'kênh YouTube của World Climbing'],
    ['Vô địch thế giới', '13–21/8/2027', 'Brno, Cộng hòa Séc', 'kênh YouTube của World Climbing'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
