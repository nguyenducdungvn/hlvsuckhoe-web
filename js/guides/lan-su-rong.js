/* Nội dung bài "Lân sư rồng cho người mới" – khung ở js/guide.js, minh họa ở stage-lan-su-rong.js
   Viết 22/12/2026. Cúp Chợ Lớn 2026 theo VTV; vô địch các CLB toàn quốc 2026 theo Cục Thể dục thể thao; cọc, luật chấm theo Atlas Obscura, Wikipedia. Tốc độ nhảy là phép tính ước lượng. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'lan-su-rong-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: con lân có bốn chân, mang hai đôi giày', t: [
    '<p>Trung tâm An Đông, Thành phố Hồ Chí Minh, đầu tháng 2/2026. Gần năm mươi đội dự Cúp Chợ Lớn. Trên sân là một hàng cọc sắt cao hơn đầu người, mỗi cọc có một cái đĩa <b>to bằng cái mâm nhỏ</b>.</p><p>Con lân nhảy từ cọc này sang cọc kia, chớp mắt, rồi gãi tai.' + C('n14', 'Xem') + '</p>',
    '<p>Trong bụng nó là hai người. Người sau gần như <b>không nhìn thấy gì</b> ngoài cái lưng người trước.' + C('trong', 'Nhìn vào trong') + '</p>',
    '<p>Đội Yi Wei của Singapore vô địch mai hoa thung. Đội Miếu Bảy Bà, An Giang, về nhì, trên cả học viện thể thao Quảng Châu. Khán giả vỗ tay cho con lân. Tháo đầu lân ra, là hai thanh niên mồ hôi ướt sũng, thở như vừa chạy từ An Giang lên.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ai cũng biết là giả, ai cũng tin', t: [
    '<p>Ngay cả người lớn cũng <b>vẫy tay với con lân</b>. Vẫy với một cái đầu bằng giấy và nan tre.</p>',
    '<p>Người ta tin là vì nó biết ngủ, biết sợ, biết hờn.' + C('ngu', 'Xem lân ngủ') + ' Kỹ thuật cao nhất của môn này là làm cho bạn quên kỹ thuật.</p>',
    '<p>Người múa đuôi cả đời không ai thấy mặt. Họ khom lưng, đỡ, nâng, hứng. Tôi nghĩ nhà nào, cơ quan nào cũng có một người múa đuôi. Tết này nhớ cảm ơn họ.</p>'
  ] },
  blocks: {
    lagi: { title: 'Lân, sư, rồng khác nhau ra sao', t: [
      '<ul><li><b>Lân</b>: hai người, một sừng, mắt chớp được.</li><li><b>Sư tử Bắc</b>: hai người, lông dài kín chân.</li><li><b>Rồng</b>: thường chín người trở lên, mỗi người một cây gậy.' + C('rong', 'Xem') + '</li></ul>',
      '<p>Cái ta thấy ngày Tết, ngày khai trương là <b>lân</b>, tức sư tử phương Nam. Người miền Bắc hay gọi luôn là múa sư tử.</p>',
      '<p>Lân có hai dòng lớn: <b>Phật Sơn</b> đầu to, động tác mạnh; <b>Hạc Sơn</b> nhẹ, giống mèo hơn. Gốc gác xa xưa thì các nhà nghiên cứu còn cãi nhau. Ở Việt Nam có thêm <b>ông Địa</b>, bụng phệ, mặt cười, tay phe phẩy quạt. Lân của ta không bao giờ đi một mình.</p>'
    ] },
    haibung: { title: 'Hai người, một con vật', t: [
      '<p>Người đầu nâng đầu lân, giật dây cho mắt chớp, miệng há. Người đuôi khom lưng, <b>nắm thắt lưng</b> người đầu.' + C('trong', 'Xem') + '</p>',
      '<p>Lân đứng lên bằng hai chân: người đầu nhún, người đuôi <b>nhấc</b> và đặt bạn mình lên đùi.' + C('haixanh', 'Xem') + '</p>',
      '<p>Người đầu thường nhẹ, người đuôi thường khỏe. Họ không nói được với nhau vì trống quá to. Họ ra hiệu bằng cái siết tay ở thắt lưng, và bằng vài nghìn lần tập trước đó.</p>'
    ] },
    trong: { title: 'Nghe trống', t: [
      '<p>Trống dẫn, lân theo. Trống <b>chậm</b>: lân ngủ, lân dò.' + C('ngu', 'Xem') + ' Trống <b>dồn</b>: lân mừng, lân giận.' + C('gian', 'Xem') + '</p>',
      '<p>Một dàn có trống, chiêng và chập chõa. Người mới vào đội học <b>gõ chập chõa</b> trước khi được chạm vào đầu lân.</p>',
      '<p>Người ta kể con lân có tám vẻ: mừng, giận, buồn, vui, động, tĩnh, sợ, nghi. Người đánh trống giỏi nhìn chân lân để đánh, người múa giỏi nghe trống để bước. Ai theo ai? Hỏi hai người trong đội, sẽ được hai câu trả lời.</p>'
    ] },
    cot: { title: 'Mai hoa thung: trên cọc', t: [
      '<p>Dàn cọc thi có ít nhất <b>21 cọc</b>, cao tới chừng 2,8 mét. Mặt cọc rộng chừng <b>30 cm</b>.' + C('n10', 'Nhảy một mét') + '</p>',
      '<p>Khoảng hở giữa các cọc có chỗ tới <b>1,8 mét</b>. Hai người phải bật cùng lúc, rơi cùng lúc.' + C('n18', 'Xem') + '</p>',
      '<p>Ở giải Genting, Malaysia, chấm theo thang mười. Một cái trượt chân nhẹ mất <b>0,1 điểm</b>, và chung kết nhiều năm chỉ hơn nhau chừng ấy. Người ta tập trên vạch sơn dưới đất, rồi cọc thấp, rồi mới lên cao. Không có đường tắt, chỉ có đường ngã.</p>'
    ] },
    xanh: { title: 'Hái lộc', t: [
      '<p>Một bó rau xanh treo cao, kèm bao lì xì. Lân rình, lân sợ, lân <b>táp</b>, rồi nhả rau ra cho mọi người.' + C('haixanh', 'Xem') + '</p>',
      '<p>Rau là lộc. Bao lì xì là phần của đội. Tới tận cửa nhà, đội sẽ vái ba cái trước.</p>',
      '<p>Khó ở chỗ không vồ ngay. Con lân nào thấy rau là táp luôn thì hỏng. Phải để cho người xem kịp hỏi: nó có dám không? Đấy là kể chuyện, không phải thể dục.</p>'
    ] },
    batdau: { title: 'Bắt đầu', t: [
      '<ul><li>Tìm đoàn ở chùa, đình, nhà văn hóa phường.</li><li>Xin <b>xem một buổi tập</b>.</li><li>Giày đế mềm, chai nước to.</li></ul>',
      '<p>Mấy tháng đầu là <b>đứng tấn</b>, nhảy bục, chập chõa. Đầu lân nặng chừng vài ký, nâng mười phút là biết.</p>',
      '<p>Hỏi đoàn ba câu: có đệm dưới cọc không, có dây bảo hiểm khi tập động tác mới không, ai trông trẻ dưới mười lăm tuổi. Trả lời ậm ừ thì tìm đoàn khác. Trẻ con mê lân, và trẻ con không biết sợ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đầu lân, đuôi lân</b>: người trước, người sau.</li><li><b>Hái lộc</b>: lân táp rau xanh.</li><li><b>Ông Địa</b>: người đeo mặt nạ cười.</li></ul>',
      '<ul><li><b>Mai hoa thung</b>: dàn cọc cao, lân nhảy trên đó.' + C('n14', 'Xem') + '</li><li><b>Địa bửu</b>: lân múa dưới đất với bàn, ghế, chum.</li><li><b>Khai quang điểm nhãn</b>: lễ chấm mắt cho lân mới.</li></ul>',
      '<ul><li><b>Lân tốc độ, rồng tốc độ</b>: thi bằng đồng hồ.</li><li><b>Rồng dạ quang</b>: múa trong tối, chỉ thấy rồng.</li><li><b>Phật Sơn, Hạc Sơn</b>: hai dòng lân phương Nam.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi xin vào múa đầu lân. Họ đưa tôi cái chập chõa.', order: ['lagi', 'haibung', 'trong', 'batdau', 'xanh', 'cot', 'thuatngu'],
      notes: { batdau: 'Đứng tấn ba phút. Tôi hiểu vì sao lân hay nằm.', trong: 'Chập chõa sai một nhịp, cả con lân quay lại nhìn tôi.' } },
    { id: 'phu-huynh', name: 'Bố mẹ', icon: '👨‍👩‍👦', intro: 'Con tôi mang cái rổ đi khắp nhà. Nó bảo đấy là lân.', order: ['batdau', 'cot', 'lagi', 'xanh', 'haibung', 'trong', 'thuatngu'],
      notes: { cot: 'Hỏi về đệm trước. Hỏi về huy chương sau.', batdau: 'Con về mệt lử, ăn ba bát cơm, chín giờ ngủ. Tôi rất quý môn này.' } },
    { id: 'mua-duoi', name: 'Người múa đuôi', icon: '🦵', intro: 'Tám năm, tôi thuộc cái lưng của bạn tôi hơn mặt nó.', order: ['haibung', 'cot', 'trong', 'xanh', 'batdau', 'lagi', 'thuatngu'],
      notes: { haibung: 'Nhấc bằng chân, đừng nhấc bằng lưng. Lưng chỉ có một.', cot: 'Tôi không thấy cọc. Tôi nhớ cọc.' } },
    { id: 'gia-chu', name: 'Gia chủ', icon: '🏮', intro: 'Mùng tám khai trương, lân vào cửa. Con mèo nhà tôi dọn đi hai ngày.', order: ['xanh', 'lagi', 'trong', 'haibung', 'cot', 'batdau', 'thuatngu'],
      notes: { xanh: 'Treo rau vừa tầm. Đừng thử thách lân quá, trần nhà thấp.', trong: 'Báo trước cho hàng xóm. Trống to thật.' } },
    { id: 'khan-gia', name: 'Khán giả', icon: '📣', intro: 'Lúc nó hụt chân, cả nhà thi đấu cùng hít vào.', order: ['cot', 'trong', 'xanh', 'haibung', 'lagi', 'batdau', 'thuatngu'],
      notes: { cot: 'Nhìn chân người sau. Khó hơn chân người trước.', xanh: 'Xem mắt lân. Nó chớp đúng lúc là đội hay.' } }
  ],
  close: { title: 'Lời kết: trở lại trên đầu cọc', verb: 'múa', t: [
    '<p>Con lân đứng ở cọc cuối, một mét tám trước mặt là khoảng không.' + C('n18', '▸ Nhảy') + '</p>',
    '<p>Một người trong nghề nói: mười năm tập bằng một phút trên sân. Người ấy không than. Người ấy chỉ đang tính.</p>',
    '<p>Người sau không thấy cọc. Anh nhảy vì người trước nhảy. Trên đời, được một người tin mình tới mức ấy, thì khoác cái áo lông thú giữa trưa Tết cũng đáng.' + C('trong', '▸ Nhìn vào trong') + '</p>'
  ], challenge: [
    '<p>Bấm ba cú nhảy rồi ra sân, vạch hai vạch cách một mét tám. Đứng chụm chân, nhảy thử một mình.</p>',
    '<p>Hai người, một tấm chăn. Người sau nhắm mắt, nắm thắt lưng người trước, đi quanh nhà.</p>',
    '<p>Tết này gặp đoàn lân, chờ lúc họ bỏ đầu lân ra và đưa cho người múa đuôi một chai nước.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tự leo cọc. Chỉ tập trên cao khi đã vững dưới đất, có đệm, có thầy và người đỡ.</li><li>Người đuôi nhấc bằng đùi, lưng thẳng.</li><li>Trong đầu lân rất nóng: thay người, uống nước, thấy choáng là ra ngay.</li><li>Xem thì đứng ngoài vạch; bế trẻ nhỏ xa loa và trống.</li></ul>',
  next: [
    ['Wushu', 'Gốc của thế tấn trong múa lân.'],
    ['Võ cổ truyền', 'Nhiều đoàn lân cũng là võ đường.'],
    ['Cà kheo', 'Cũng ở trên cao, mỗi người một đôi cọc.']
  ]
};
window.GUIDE.deep = {
  cot: [
    ['Phép tính: cú nhảy một mét tám', '<div class="calc">bật cao 35 cm → ở trên không 2 × √(2 × 0,35 / 9,8) ≈ 0,53 giây<br>1,0 m → 1,9 m/giây<br>1,4 m → 2,6 m/giây<br>1,8 m → 3,4 m/giây, nhanh như chạy bộ nhẹ</div><p>Độ cao bật là giả định. Khó ở chỗ không có đà: từ đứng yên lên 3,4 mét mỗi giây, trên một cái mặt cọc 30 cm, và phải dừng lại ngay trên một cái khác.</p>']
  ],
  lagi: [
    ['Tám nội dung ở giải các câu lạc bộ toàn quốc 2026', '<table class="mini"><tr><td>Lân</td><td>truyền thống, tốc độ, thung nam, thung nam nữ</td></tr><tr><td>Rồng</td><td>truyền thống, tốc độ, tự chọn, dạ quang</td></tr></table><p>Bắc Ninh, 15–19/6/2026: 17 đoàn, hơn 300 vận động viên.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Có ở mọi nơi có <b>người Hoa và người Việt</b>. Ở ta, đông đoàn nhất là Chợ Lớn và các tỉnh miền Tây.</p>',
    '<p>Trên cọc, <b>Malaysia</b> là cái nôi, nhưng Singapore đã chấm dứt mười ba năm vô địch của họ ở giải Genting năm 2023.</p>',
    '<p>Xem lần đầu thì tìm bài mai hoa thung của chung kết Genting trên mạng, bật loa. Rồi Tết ra đường xem bản không có đệm, không có trọng tài, và có con nít chạy theo.</p>'
  ],
  events: [
    ['Tết Nguyên đán', 'mùng Một là 6/2/2027', 'khắp nơi, đông nhất ở Chợ Lớn', 'ra đường'],
    ['Cúp Chợ Lớn', 'kỳ 2026: 30/1–1/2; kỳ 2027 chưa thấy công bố', 'TP.HCM', 'HTV'],
    ['Vô địch các câu lạc bộ toàn quốc', 'kỳ 2026: tháng 6; lịch 2027 chưa thấy công bố', 'luân phiên; 2026 ở Bắc Ninh', 'trang của Cục Thể dục thể thao'],
    ['Genting World Lion Dance Championship', 'hai năm một lần', 'Malaysia', 'video của ban tổ chức']
  ]
};
})();
