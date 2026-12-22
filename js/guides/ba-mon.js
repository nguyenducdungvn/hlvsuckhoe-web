/* Nội dung bài "Ba môn phối hợp cho người mới: mười lăm giây trên đại lộ Saint-Germain" – khung ở js/guide.js, minh họa ở stage-ba-mon.js
   Viết 22/12/2026. Cuộc đua Paris theo World Triathlon. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'ba-mon-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: kém mười lăm giây', t: [
    '<p>Paris, 31/7/2024. Bơi sông Seine xong, đạp xe xong, giờ là cây số cuối của phần chạy. Hayden Wilde dẫn một mình. Alex Yee chạy sau, <b>kém mười lăm giây</b>.</p>',
    '<p>Mười lăm giây ở tốc độ ấy là gần chín mươi mét. Trên truyền hình, người ta đã bắt đầu nói về tấm vàng của Wilde.' + C('yee', 'Xem cây số cuối') + '</p>',
    '<p>Rồi mười giây. Rồi năm. Yee vượt ngay trước khúc cua cuối, khi tấm thảm xanh đã ở trước mặt. Anh thắng <b>sáu giây</b>. Bài này kể về một môn mà bạn phải làm ba việc liền nhau, và việc khó nhất là để dành.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đổi thân thể ba lần', t: [
    '<p>Từ nằm ngang trong nước, sang gập người trên yên, rồi đứng thẳng mà chạy.' + C('san', 'Xem lúc đổi') + '</p>',
    '<p>Mỗi chặng đòi một con người khác. Nước đòi mềm. Xe đòi lì. Đường chạy đòi nhẹ. Hai phút đầu sau khi xuống xe, đôi chân <b>không chịu nghe lời</b>: chúng vẫn đang quay vòng, trong khi mặt đất bảo phải bước.</p>',
    '<p>Người xem tinh ý nhìn vào đúng hai phút ấy. Ai tìm lại được dáng chạy của mình trước thì đi trước. Đó là một kiểu trưởng thành thu nhỏ: chưa kịp quen vai này đã phải sang vai khác.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Bơi, đạp, chạy, một mạch. <b>Đồng hồ không dừng</b>, kể cả khi thay giày. Ai qua đích trước thì thắng.</p>',
      '<ul><li>Cự ly Olympic: bơi 1,5 km, đạp 40 km, chạy 10 km.' + C('dai', 'Xem tỷ lệ') + '</li><li>Phải đội mũ và cài khóa trước khi chạm vào xe.</li><li>Không được ngồi lên xe trong khu chuyển môn: qua vạch rồi mới lên.</li></ul>',
      '<p>Đồ bơi giữ ấm chỉ được mặc khi nước đủ lạnh. Lên xe trước vạch, xuống xe sau vạch, vứt mũ bơi ra ngoài thùng: đều bị phạt giờ. Ngoài nội dung cá nhân, Olympic có <b>tiếp sức hỗn hợp</b> hai nam hai nữ, mỗi người làm một bản rất ngắn của cả ba môn.</p>'
    ] },
    boi: { title: 'Bơi: chỉ 3% quãng đường', t: [
      '<p>Chặng ngắn nhất, và là chặng làm người mới <b>sợ nhất</b>.' + C('lau', 'Tính theo phút') + '</p>',
      '<p>Mấy chục người cùng nhảy xuống, cùng rẽ một cái phao. Bị đạp vào mặt, bị kéo chân là chuyện thường. Người khôn bơi sát sau chân người trước: nước ở đó nhẹ hơn.</p>',
      '<p>Ở Paris, dòng Seine chảy xiết. Yee lên bờ kém người đầu 27 giây, Wilde kém chừng một phút. Hai người về nhất và nhì chung cuộc đều <b>không ở nhóm đầu</b> khi ra khỏi nước. Nhưng cũng không ở quá xa.</p>'
    ] },
    dap: { title: 'Đạp: nấp gió hay một mình', t: [
      '<p>Ở Olympic được đạp sát sau lưng nhau.' + C('sau', 'Trong nhóm') + C('mot', 'Một mình') + '</p>',
      '<p>Người dẫn đầu cắt gió, người sau hưởng. Vì vậy cả nhóm mấy chục người hay về tới khu chuyển môn <b>cùng lúc</b>. Ở Paris, tới vòng áp chót có chừng 32 người đi chung.</p>',
      '<p>Vậy đạp để làm gì, nếu ai cũng tới cùng lúc? Để <b>làm mỏi chân người khác</b> và giữ chân mình. Cứ mỗi khúc cua, người cuối nhóm phải bứt lại một lần. Bốn mươi cây số có hàng trăm lần như thế. Còn ở giải dài như Ironman, nấp gió bị cấm, và mọi chuyện đổi khác hoàn toàn.</p>'
    ] },
    chuyen: { title: 'Môn thứ tư', t: [
      '<p>Lúc đổi từ bơi sang xe, từ xe sang chạy.' + C('san', 'Giày gắn sẵn') + C('mang', 'Ngồi xỏ giày') + '</p>',
      '<p>Mọi thứ xếp sẵn theo thứ tự tay sẽ với tới: mũ ngửa ra, quai mở, kính nằm trong mũ, giày chạy mở rộng miệng. <b>Tập lúc đầu óc còn tỉnh</b>, để lúc mệt thì tay tự làm.</p>',
      '<p>Người ở đỉnh cao mất chưa tới một phút cho cả lần đổi, kể cả đoạn chạy. Người phong trào có khi mất bảy tám phút. Muốn nhanh hơn năm phút ở phần chạy thì phải tập cả năm. Muốn nhanh hơn năm phút ở đây chỉ cần <b>một buổi chiều</b> trong sân nhà.</p>'
    ] },
    chay: { title: 'Chạy bằng chân đã mỏi', t: [
      '<p>Mười cây số, sau gần một tiếng rưỡi. Ai còn chân thì thắng.' + C('yee', 'Xem Yee') + '</p>',
      '<p>Wilde chạy rất nhanh ở đầu, bỏ xa mọi người. Yee không đuổi theo ngay. Anh giữ nhịp của mình, và khoảng cách cứ rộng ra. Nhìn thì như <b>đã bỏ cuộc</b>.</p>',
      '<p>Rồi người trước chậm lại. Trong khoảng 1,45 km cuối, Yee nhanh hơn chừng 20 giây. Phần lớn những cú lật ngược ở môn này trông như một cú bứt tốc, thật ra là <b>một người không chậm đi</b>, còn người kia thì có.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Cự ly ngắn nhất cho người mới: bơi 750 mét, đạp 20 km, chạy 5 km, gọi là <b>sprint</b>. Có nơi còn có bản ngắn hơn nữa.</p>',
      '<p>Ai cũng có một môn yếu, thường là bơi. Dành nửa thời gian cho nó. Xe thì xe gì cũng được, miễn phanh ăn. Mỗi tuần một buổi <b>đạp xong chạy luôn</b> mười phút, để chân quen cảm giác lạ ấy.</p>',
      '<p>Không biết bơi thì có <b>duathlon</b>: chạy, đạp, chạy. Việt Nam đang mạnh ở đây, Phạm Tiến Sản đã có vàng SEA Games ba kỳ. Giải phong trào ba môn ở Đà Nẵng, Nha Trang, Hạ Long, Vũng Tàu thường có mỗi năm; xem lịch của ban tổ chức trước khi ghi tên.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Triathlon</b>: ba môn phối hợp.</li><li><b>Duathlon</b>: chạy, đạp, chạy.</li><li><b>Sprint</b>: cự ly ngắn, bằng nửa Olympic.</li></ul>',
      '<ul><li><b>T1, T2</b>: hai lần chuyển môn.' + C('san', 'Xem T1') + '</li><li><b>Drafting</b>: nấp gió.' + C('sau', 'Xem') + '</li><li><b>Brick</b>: buổi tập ghép đạp với chạy.</li></ul>',
      '<ul><li><b>Wetsuit</b>: đồ bơi giữ ấm, giúp nổi hơn.</li><li><b>70.3 và Ironman</b>: cự ly 113 km và 226 km.</li><li><b>Negative split</b>: nửa sau nhanh hơn nửa đầu.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'me-ba-con', name: 'Mẹ ba con', icon: '👩‍👧‍👦', intro: 'Nấu cơm, rửa bát, dạy học, không nghỉ giữa giờ. Tôi có tính là ba môn không?', order: ['chuyen', 'luat', 'boi', 'dap', 'chay', 'batdau', 'thuatngu'],
      notes: { chuyen: 'Xếp sẵn mọi thứ từ tối hôm trước. Sáng nào tôi chẳng làm thế.', chay: 'Đừng đuổi theo ai lúc đầu buổi. Đến chín giờ tối mới biết ai còn sức.' } },
    { id: 'so-nuoc', name: 'Người sợ nước', icon: '🌊', intro: 'Tôi đạp được, chạy được. Phần kia thì cho tôi xin.', order: ['batdau', 'boi', 'luat', 'chuyen', 'dap', 'chay', 'thuatngu'],
      notes: { batdau: 'Có bản không phải bơi. Tôi đọc lại câu ấy hai lần.', boi: 'Chỉ 3% quãng đường mà chiếm 100% giấc mơ xấu của tôi.' } },
    { id: 'van-phong', name: 'Người làm ba dự án', icon: '🗂️', intro: 'Vừa dứt cuộc họp này đã sang cuộc họp khác. Đầu tôi vẫn còn ở phòng trước.', order: ['chuyen', 'chay', 'dap', 'boi', 'luat', 'batdau', 'thuatngu'],
      notes: { chuyen: 'Thời gian mất ở giữa hai việc nhiều hơn tôi tưởng.', dap: 'Để người khác cắt gió một lúc không phải là lười. Miễn tới lượt mình thì lên.' } },
    { id: 'chay-lau-nam', name: 'Dân marathon', icon: '👟', intro: 'Mười cây số thì nhằm nhò gì. Khoan, sau 40 cây số đạp xe à?', order: ['chay', 'dap', 'chuyen', 'luat', 'boi', 'batdau', 'thuatngu'],
      notes: { chay: 'Hai cây số đầu, chân tôi là chân người khác.', dap: 'Đạp thế nào để còn chạy được. Đó mới là câu hỏi.' } },
    { id: 'nam-muoi', name: 'Người vừa tròn năm mươi', icon: '🎈', intro: 'Bác sĩ bảo đổi môn cho đỡ mòn khớp. Tôi hiểu theo nghĩa rộng.', order: ['luat', 'batdau', 'boi', 'dap', 'chay', 'chuyen', 'thuatngu'],
      notes: { luat: 'Ba môn nghe ghê, nhưng mỗi thứ một ít. Đỡ chán hơn chạy mãi một đường.', batdau: 'Bản sprint. Đi khám tim trước đã, rồi ghi tên sau.' } }
  ],
  close: { title: 'Lời kết: trở lại đại lộ Saint-Germain', verb: 'xem', t: [
    '<p>Xem lại cây số cuối ấy lần nữa, lần này nhìn khoảng cách, đừng nhìn người.' + C('yee', '▸ Kém 15 giây') + '</p>',
    '<p>Khi khoảng cách đang rộng ra, thật khó tin rằng mình đang làm đúng. Yee chạy phần lớn quãng đường ấy trong cảnh trông như thua.</p>',
    '<p>Còn Wilde, anh lên bờ kém cả phút, đã đuổi được cả thế giới, rồi mất vàng ở mấy trăm mét cuối. Cuộc đua dài không trao giải cho người từng dẫn đầu. Nó cũng không chê người từng tụt lại. Nó chỉ hỏi một câu, ở cây số cuối: <b>bạn còn để dành được gì không?</b>' + C('sau', '▸ Nấp gió, để dành chân') + '</p>'
  ], challenge: [
    '<p>So biểu đồ quãng đường với biểu đồ thời gian. Chặng nào thay đổi nhiều nhất?</p>',
    '<p>Đạp xe tại chỗ hoặc ngoài đường mười phút, xuống xe là chạy bộ ngay ba phút. Chân bạn mất bao lâu mới là chân của bạn?</p>',
    '<p>Xem một cuộc đua ba môn. Lúc cả nhóm vào khu chuyển môn, bấm giờ người nhanh nhất và người chậm nhất. Cách nhau mấy giây?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li><b>Không bao giờ bơi một mình</b> ở sông, hồ, biển. Cần có người trông, phao kéo màu sáng, và biết dòng chảy.</li><li>Đang bơi mà tức ngực, khó thở bất thường: lật ngửa, giơ tay gọi cứu hộ. Đừng cố cho xong.</li><li>Đội mũ bảo hiểm mỗi lần lên xe. Nấp gió chỉ tập với người quen, trên đường vắng.</li><li>Trời nóng: tập sáng sớm, uống nước đều. Lú lẫn, da nóng ran là say nắng nặng, gọi 115 và làm mát ngay.</li><li>Trên 40 tuổi, hoặc có bệnh tim, huyết áp: đi khám trước khi ghi tên thi.</li></ul>',
  next: [
    ['Bơi đường dài', 'Mười cây số ngoài trời, cũng ở sông Seine.'],
    ['Xe đạp đường trường', 'Cả một môn chỉ để nói về gió.'],
    ['Marathon và các cự ly', 'Khi chỉ còn đôi chân và rất nhiều cây số.']
  ]
};
window.GUIDE.deep = {
  chay: [
    ['Tính thử: mười lăm giây là bao xa?', '<div class="calc">Chạy 10 km trong 29 phút 30 giây = 1.770 giây<br>10.000 ÷ 1.770 ≈ 5,6 m mỗi giây<br>15 giây × 5,6 ≈ 85 m</div><p>Muốn gỡ 15 giây trong 1,45 km thì mỗi cây số phải nhanh hơn chừng mười giây. Với người đang chạy gần hết sức, đó là một khoảng rất lớn. (29 phút 30 là số giả định để tính.)</p>'],
    ['Số liệu: Yee và Wilde ở Paris 2024', '<table class="mini"><tr><th></th><th>Yee</th><th>Wilde</th></tr><tr><td>Lên bờ</td><td>kém 27 giây</td><td>kém chừng 1 phút</td></tr><tr><td>Chuông vòng cuối</td><td>kém 15 giây</td><td>dẫn đầu</td></tr><tr><td>Về đích</td><td>nhất</td><td>kém 6 giây</td></tr></table><p>Léo Bergère của Pháp về ba, kém Yee chừng mười giây.</p>']
  ],
  dap: [
    ['Tranh luận: cho nấp gió có làm hỏng phần đạp xe không?', '<p class="debate"><b>Có:</b> ai đạp giỏi nhất cũng bị nhóm nuốt mất, cuối cùng chỉ còn là cuộc thi chạy. <b>Không:</b> nó làm cuộc đua sống động, buộc phải bơi tốt để kịp nhóm, và đẩy chiến thuật lên cao. Vì vậy hai trường phái cùng tồn tại: Olympic cho nấp, giải dài thì cấm.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Anh, Pháp, Đức, New Zealand, Úc, Na Uy, Tây Ban Nha</b> mạnh nhất. Môn này sinh ra ở California những năm 1970, và vào Olympic từ Sydney 2000.</p>',
    '<p>Los Angeles 2028 sẽ đua ở bãi biển Venice, gần nơi môn này ra đời. Tháng 7/2027 có một giải thử ngay ở thành phố ấy.</p>',
    '<p>Ở Việt Nam, hai môn phối hợp chạy và đạp đang là thế mạnh ở SEA Games; ba môn thì phong trào đông dần theo các giải ven biển. SEA Games 34 năm 2027 có ba môn phối hợp trong chương trình.</p>'
  ],
  events: [
    ['Giải thế giới T50, chặng Yokohama', '15/5/2027', 'Yokohama, Nhật Bản', 'kênh của World Triathlon'],
    ['Giải thế giới T50, chặng Los Angeles', '16–18/7/2027', 'Los Angeles, Mỹ', 'kênh của World Triathlon; chạy thử trước Olympic'],
    ['Chung kết mùa giải T50', '8–12/9/2027', 'Hamburg, Đức', 'kênh của World Triathlon'],
    ['Olympic 2028', '15, 16 và 20/7/2028', 'bãi biển Venice, Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
