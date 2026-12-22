/* Nội dung bài "Khiêu vũ thể thao cho người mới: mười điệu, một nhịp thở chung" – khung ở js/guide.js, minh họa ở stage-khieu-vu.js
   Viết 22/12/2026. Nhịp độ và cách chấm theo WDSF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'khieu-vu-the-thao-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: điệu nhảy từng bị báo chí mắng', t: [
    '<p>Mùa hè năm 1816, waltz lần đầu xuất hiện trong một buổi dạ vũ của triều đình Anh. Tờ <i>The Times</i> viết ngay rằng họ “đau lòng” khi thấy “điệu nhảy ngoại lai khiếm nhã” ấy. Lý do: nam nữ <b>ôm nhau</b> mà nhảy.</p><p>Hơn hai trăm năm sau, cái ôm ấy được bảy giám khảo cho điểm, và các cặp nhảy tập như vận động viên điền kinh.' + C('vien', 'Nghe nhịp waltz Vienna') + '</p>',
    '<p>Trước waltz, dạ vũ châu Âu nhảy theo hàng, chạm tay là cùng. Waltz đổi hai điều: hai người thành một cặp khép kín, và cặp ấy xoay tít quanh sàn. Đó cũng là hai đặc điểm của nhóm điệu Standard ngày nay.' + C('vien', 'Waltz Vienna') + C('waltz', 'Waltz chậm') + '</p>',
    '<p>Môn này sống nhờ một mâu thuẫn: nó xuất thân từ phòng khiêu vũ, nơi nhảy cho mình vui, rồi thành thi đấu, nơi nhảy cho người khác chấm. Câu hỏi “đây là thể thao hay nghệ thuật?” theo nó suốt một thế kỷ. Đo nhịp tim thì câu trả lời nghiêng hẳn về một phía: trung bình khoảng 170 nhịp mỗi phút trong các bài thi mô phỏng.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai người, một trọng tâm', t: [
    '<p>Nhìn một cặp nhảy giỏi, bạn không thấy ai kéo ai. Họ di chuyển như một người có bốn chân. Phần khó nhất nằm ở chỗ không ai thấy: nghe nhau bằng cơ thể.</p><p>Và đây là môn thể thao hiếm hoi mà ông bà 70 tuổi với cô bé 7 tuổi cùng tập được trên một sàn.</p>',
    '<p>Người dẫn không đẩy, người theo không đoán. Tín hiệu đi qua thân người: trọng tâm người dẫn chuyển trước, người theo cảm thấy và đi cùng. Ở Standard, hai người giữ khung tay suốt bài; ở Latin, họ rời nhau ra rồi tìm lại nhau.</p>',
    '<p>Nhạc là trọng tài đầu tiên. Cùng một bước, đặt chân sớm một chút thì thành vội, muộn một chút thì thành lơi. Vũ công giỏi còn cố ý đặt chân ở mép muộn nhất của phách để kéo dài đường cong cơ thể, mà vẫn không rời nhạc.' + C('dung', 'Đúng nhịp') + C('lech', 'Lệch nhịp') + '</p>'
  ] },
  blocks: {
    muoi: { title: 'Mười điệu, hai nhóm', t: [
      '<p><b>Standard</b> (năm điệu, ôm nhau, đi vòng quanh sàn):' + C('waltz', 'Waltz') + C('tango', 'Tango') + C('vien', 'Waltz Vienna') + C('fox', 'Slow foxtrot') + C('quick', 'Quickstep') + '</p><p><b>Latin</b> (năm điệu, rời nhau, dùng hông nhiều):' + C('samba', 'Samba') + C('cha', 'Cha-cha-cha') + C('rumba', 'Rumba') + C('paso', 'Paso doble') + C('jive', 'Jive') + '</p>',
      '<p>Mỗi điệu một tính cách. Waltz là đung đưa, tango là rình rập, foxtrot là trôi, quickstep là bay. Samba là lễ hội, cha-cha-cha là trêu chọc, rumba là chuyện tình, paso doble là trường đấu bò, jive là rock and roll.</p><p>Mẹo nhận ra khi xem: Standard mặc đuôi tôm và váy dài bay; Latin mặc gọn, khoe chân và hông.</p>',
      '<p>Mỗi điệu có khoảng nhịp độ cố định để mọi cặp nhảy cùng điều kiện, đo bằng số ô nhịp mỗi phút. Thi mười điệu (Ten Dance) là bài thử toàn diện nhất, giống mười môn phối hợp của điền kinh: hiếm ai giỏi đều cả mười.</p>'
    ] },
    nhip: { title: 'Nghe nhịp trước, bước sau', t: [
      '<p>Đừng học chân trước. Hãy vỗ tay theo nhạc trước đã.</p><ul><li>Đếm <b>1 – 2 – 3</b>, tiếng đầu nặng: waltz.' + C('waltz', 'Nghe') + '</li><li>Đếm <b>1 – 2 – 3 – 4 &</b>: cha-cha-cha.' + C('cha', 'Nghe') + '</li></ul><p>Vỗ trúng tiếng nặng mười lần liền rồi hãy đứng dậy.' + C('cham', 'Chạy chậm ½') + '</p>',
      '<p>“Chậm” và “nhanh” trong lớp nhảy là <b>độ dài</b>, không phải tốc độ: một bước chậm bằng hai bước nhanh. Tango đi chậm – chậm – nhanh – nhanh – chậm.' + C('tango', 'Xem tango') + '</p><p>Rumba và cha-cha-cha bắt đầu bước ở <b>phách 2</b>, không phải phách 1. Người mới sai chỗ này nhiều nhất.' + C('rumba', 'Xem rumba') + '</p>',
      '<p>Samba có nhịp lẻ “1 a 2”: tiếng “a” rơi vào 3/4 phách, không phải nửa phách. Jive cũng vậy. Bước đều nửa phách thì không sai chân nhưng nghe ra “cứng”, giám khảo nhận ra ngay.' + C('samba', 'Samba') + C('jive', 'Jive') + '</p>'
    ] },
    buoc: { title: 'Bước đầu tiên: cái hộp', t: [
      '<p>Bước cơ bản của waltz vẽ thành một hình hộp trên sàn: <b>tiến – ngang – chụm</b>, rồi <b>lùi – ngang – chụm</b>. Sáu bước, học trong mười phút.' + C('waltz', 'Xem hai bàn chân') + '</p><p>Người theo làm ngược như soi gương: lùi trước, tiến sau.</p>',
      '<p>Hai lỗi của gần như mọi người mới: <b>nhìn xuống chân</b> (làm đổ cả khung tay) và <b>bước mà không chuyển hết trọng lượng</b> (đến bước sau không biết chân nào rảnh). Tập bước xong thì nhấc thử chân kia lên: nhấc được là đã chuyển xong.</p>',
      '<p>Vũ công không “đặt chân” mà “đẩy từ chân trụ”. Bước dài hay ngắn do chân đứng quyết định, không do chân vươn ra. Ở waltz, thân người hạ ở phách 1, dâng dần ở 2 và 3, rồi hạ ở cuối 3 để lấy đà cho ô nhịp sau.</p>'
    ] },
    cham: { title: 'Ai thắng, ai thua: phiếu đa số', t: [
      '<p>Các vòng đầu, giám khảo chỉ đánh dấu những cặp nên đi tiếp. Tới chung kết, mỗi người <b>xếp hạng</b> các cặp từ 1 trở đi. Cặp nào được <b>quá nửa</b> số giám khảo xếp nhất thì nhất.' + C('daso', 'Xem bảng phiếu') + C('doiphieu', 'Một giám khảo đổi ý') + '</p>',
      '<p>Vì sao không cộng điểm? Vì một giám khảo thiên vị có thể cho đối thủ hạng thật thấp để kéo xuống. Lấy theo đa số thì một phiếu cực đoan không kéo được ai.' + C('tong', 'Thử cộng tổng') + C('daso', 'Quay lại đa số') + '</p><p>Ở nhiều giải lớn, WDSF dùng thêm hệ thống chấm điểm tuyệt đối với bốn thành phần, mỗi thành phần tối đa 10 điểm.</p>',
      '<p>Hệ đa số tên là <b>Skating System</b>, mượn từ trượt băng nghệ thuật. Nếu không cặp nào đủ đa số hạng 1 thì xét “hạng 2 trở lên”, cứ thế; bằng nhau thì cộng các phiếu tạo nên đa số. Hệ tuyệt đối (AJS) chấm: chất lượng kỹ thuật, chuyển động theo nhạc, kỹ năng phối hợp, biên đạo và trình diễn.</p>'
    ] },
    san: { title: 'Luật trên sàn', t: [
      '<p>Các cặp Standard đi <b>ngược chiều kim đồng hồ</b> quanh sàn, như xe đi quanh bùng binh. Nhiều cặp cùng nhảy một lúc, nên phải vừa nhảy vừa tránh nhau.</p><p>Mỗi bài chỉ dài 1 phút rưỡi đến 2 phút. Nghe thì ngắn, nhưng chung kết phải nhảy năm bài liền nhau.' + C('jive', 'Bài cuối của Latin') + '</p>',
      '<p>Không được nâng bạn nhảy khỏi sàn trong các điệu thi thông thường; nâng chỉ có ở bài biểu diễn tự chọn. Trẻ em và hạng thấp bị giới hạn trang phục và danh mục bước, để thi bằng nền tảng chứ không thi bằng tiền.</p><p>Đi sàn phong trào cũng nên nhớ: cặp nhảy nhanh đi vòng ngoài, người mới và người đứng tập đi vào giữa.</p>',
      '<p>Kỹ năng tránh va chạm (floorcraft) được chấm ngầm. Cặp giỏi có vài phương án rút ngắn, đổi hướng cho mỗi góc sàn, đổi mà khán giả tưởng là bài đã dựng sẵn.</p>'
    ] },
    sucbat: { title: 'Mệt như chạy, đau như ba lê', t: [
      '<p>Khiêu vũ thể thao nặng hơn vẻ ngoài nhiều. Đo trong bài thi mô phỏng, tim đập trung bình khoảng <b>170 nhịp mỗi phút</b>. Nhảy vui thì nhẹ nhàng hơn hẳn, hợp với người lớn tuổi cần vận động mà ngại phòng tập.</p><p>Người mới: tập giày đế da lộn vừa chân, gót thấp, sàn gỗ. Đừng nhảy giày thể thao đế cao su, vì xoay người mà đế không xoay thì đầu gối chịu.</p>',
      '<p>Hay đau nhất là cổ chân, bàn chân, gối và thắt lưng; người theo ở Standard còn mỏi cổ và lưng trên vì ngả người giữ khung. Gót cao dồn trọng lượng về mũi chân: tập kỹ thuật bằng giày thấp, chỉ đổi giày cao khi chạy bài.</p>',
      '<p>Tổng quan của Beck, Redding và Wyon (2015): vũ công dùng khoảng 82–86% khả năng hấp thụ oxy tối đa khi nhảy mô phỏng, axit lactic cuối bài khoảng 6–9 mmol/L. Đó là mức của một cuộc chạy cự ly trung bình, lặp lại năm lần. Hầu hết số liệu đo ngoài giải thật, nên con số thi đấu có thể khác.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Standard, Latin</b>: hai nhóm năm điệu.</li><li><b>Người dẫn, người theo</b>: ai ra tín hiệu, ai đáp lại.</li><li><b>Phách, ô nhịp</b>: tiếng đếm và một nhóm tiếng đếm (waltz: ba phách một ô).</li></ul>',
      '<ul><li><b>Khung tay</b>: tư thế hai người giữ nhau.</li><li><b>Chậm, nhanh</b>: độ dài của bước.</li><li><b>Chụm</b>: đưa hai chân về sát nhau.</li><li><b>Ten Dance</b>: thi cả mười điệu.</li></ul>',
      '<ul><li><b>MPM</b>: số ô nhịp mỗi phút.</li><li><b>Skating System</b>: xếp hạng theo đa số.</li><li><b>AJS</b>: hệ chấm điểm tuyệt đối của WDSF.</li><li><b>Floorcraft</b>: kỹ năng đi sàn.</li><li><b>WDSF</b>: Liên đoàn Khiêu vũ thể thao thế giới.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người sắp vào lớp đầu tiên', icon: '👟', intro: 'Tôi đi một mình, hai chân trái, và rất sợ giẫm lên chân người ta.', order: ['nhip', 'buoc', 'muoi', 'san', 'sucbat', 'cham', 'thuatngu'],
      notes: { nhip: 'Không ai có “hai chân trái”. Phần lớn là chưa nghe ra tiếng nặng của nhạc.', san: 'Giẫm chân nhau thì cười, xin lỗi, nhảy tiếp. Ai trên sàn cũng từng bị.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '👏', intro: 'Mười hai cặp nhảy cùng lúc, tôi không biết nhìn vào đâu và vì sao cặp tôi thích lại bị loại.', order: ['muoi', 'cham', 'san', 'nhip', 'sucbat', 'buoc', 'thuatngu'],
      notes: { cham: 'Chọn một cặp, nhìn chân họ có trúng tiếng nặng không, rồi mới nhìn tay. Giám khảo cũng làm gần như vậy.', san: 'Nhìn các góc sàn: chỗ đông, cặp nào thoát ra đẹp là cặp giỏi.' } },
    { id: 'giam-khao', name: 'Giám khảo', icon: '📝', intro: 'Tôi có chừng một phút rưỡi để xếp hạng sáu cặp. Tôi phải nhìn gì trước?', order: ['nhip', 'cham', 'buoc', 'san', 'muoi', 'sucbat', 'thuatngu'],
      notes: { nhip: 'Nhạc trước tiên. Lệch nhạc thì mọi thứ đẹp đẽ khác đứng sau.', buoc: 'Tôi nhìn bàn chân và chân trụ. Khuôn mặt cười thì ai cũng cười được.' } },
    { id: 'ong-ba', name: 'Cặp đôi về hưu', icon: '💞', intro: 'Bốn mươi năm lấy nhau, giờ mới có buổi tối rảnh. Chúng tôi muốn nhảy một bài waltz cho tử tế.', order: ['buoc', 'nhip', 'sucbat', 'muoi', 'san', 'cham', 'thuatngu'],
      notes: { sucbat: 'Huyết áp cao hay bệnh tim thì hỏi bác sĩ trước, rồi bắt đầu bằng waltz và rumba, để jive lại sau.', buoc: 'Người dẫn cứ bước nhỏ. Bước nhỏ mà đúng nhịp đẹp hơn bước dài mà kéo nhau.' } },
    { id: 'nhac-cong', name: 'Nhạc công', icon: '🥁', intro: 'Tôi chơi trống. Tôi muốn biết chân họ nghe thấy gì trong tiếng trống của tôi.', order: ['nhip', 'muoi', 'buoc', 'cham', 'san', 'sucbat', 'thuatngu'],
      notes: { nhip: 'Samba mà đánh “a” đúng giữa phách là chết điệu. Nó phải nằm sát phách sau.', muoi: 'Waltz Vienna với waltz chậm cùng nhịp 3/4, khác nhau đúng gấp đôi tốc độ, thành hai điệu khác hẳn.' } }
  ],
  close: { title: 'Lời kết: cái ôm năm 1816', verb: 'nghe nhạc', t: [
    '<p>Điều làm tờ báo năm 1816 khó chịu chính là điều khiến người ta còn nhảy tới bây giờ: hai người ôm nhau và cùng nghe một bản nhạc. Bật lại điệu ấy, rủ một người đứng dậy.' + C('vien', '▸ Waltz Vienna') + '</p>',
    '<p>Bạn đã phân biệt được mười điệu, biết đếm chậm – nhanh, biết vì sao giám khảo dùng đa số. Lần tới nghe một bài hát, thử đoán nó nhảy được điệu gì.' + C('vien', '▸ Trở lại Vienna') + '</p>',
    '<p>Waltz từng là “khiếm nhã”, giờ là chuẩn mực trang nhã nhất. Tango, samba, jive cũng đi con đường ấy, từ khu lao động lên sàn gỗ bóng. Điệu nhảy bị chê hôm nay, biết đâu vài chục năm nữa có bảy người cầm bút chấm.' + C('vien', '▸ Nghe lại điệu bị mắng') + '</p>'
  ], challenge: [
    '<p>Mở một bài nhạc 3/4 bất kỳ, bước hình hộp trong bếp, một mình, đúng một phút không dừng.</p>',
    '<p>Nghe mười bài hát bạn thích, ghi nhịp của từng bài (3 hay 4) và điệu nào nhảy được. Bao nhiêu bài là rumba?</p>',
    '<p>Xem một trận chung kết, tự xếp hạng sáu cặp trước khi công bố, rồi so với kết quả. Lệch ở cặp nào, và bạn đã nhìn vào đâu?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Có bệnh tim, huyết áp cao, thay khớp hay loãng xương: hỏi bác sĩ trước khi tập điệu nhanh.</li><li>Đang nhảy mà đau ngực, khó thở, choáng: dừng và gọi 115.</li><li>Đau gối khi xoay: kiểm tra đế giày trước, rồi mới trách đầu gối.</li></ul>',
  next: [
    ['Chọn giày nhảy cho người mới', 'Đế da lộn, gót bao nhiêu phân, khi nào cần hai đôi.'],
    ['Rumba: vì sao không bước ở phách một?', 'Nghe và tập riêng một điệu.'],
    ['Breaking: từ góc phố tới Olympic', 'Môn anh em của khiêu vũ thể thao và một kỳ Olympic duy nhất.']
  ]
};
window.GUIDE.deep = {
  nhip: [
    ['Số liệu: nhịp độ mười điệu (WDSF)', '<table class="mini"><tr><th>Điệu</th><th>Nhịp</th><th>Ô nhịp/phút</th><th>≈ phách/phút</th></tr><tr><td>Waltz</td><td>3/4</td><td>28–30</td><td>87</td></tr><tr><td>Tango</td><td>2/4</td><td>31–33</td><td>64</td></tr><tr><td>Waltz Vienna</td><td>3/4</td><td>58–60</td><td>177</td></tr><tr><td>Slow foxtrot</td><td>4/4</td><td>28–30</td><td>116</td></tr><tr><td>Quickstep</td><td>4/4</td><td>50–52</td><td>204</td></tr><tr><td>Samba</td><td>2/4</td><td>50–52</td><td>102</td></tr><tr><td>Cha-cha-cha</td><td>4/4</td><td>30–32</td><td>124</td></tr><tr><td>Rumba</td><td>4/4</td><td>25–27</td><td>104</td></tr><tr><td>Paso doble</td><td>2/4</td><td>60–62</td><td>122</td></tr><tr><td>Jive</td><td>4/4</td><td>42–44</td><td>172</td></tr></table>'],
    ['Cơ chế: waltz Vienna quay nhanh cỡ nào?', '<div class="calc">59 ô nhịp/phút, một vòng xoay hết 2 ô nhịp (6 bước).<br>59 ÷ 2 ≈ 29 vòng mỗi phút, tức khoảng 2 giây một vòng.<br>Bài 90 giây: hơn 40 vòng, trong lúc vẫn đi quanh sàn.</div><p>Vì thế vũ công đổi chiều xoay giữa chừng, và tập để không chóng mặt.</p>']
  ],
  cham: [
    ['Tranh luận: chấm hạng hay chấm điểm?', '<p class="debate"><b>Giữ xếp hạng:</b> nhanh, khó bị một người thao túng, giám khảo chỉ cần so sánh. <b>Chuyển sang chấm điểm:</b> cặp nhảy biết mình yếu ở đâu, khán giả thấy khoảng cách; đổi lại, nhiều giám khảo cho điểm sát nhau tới mức gần như không phân biệt được. Hiện cả hai cùng tồn tại, tùy giải.</p>']
  ],
  muoi: [
    ['Lịch sử ít người biết: Blackpool và cái tên “Standard”', '<p>Lễ hội khiêu vũ Blackpool mở tuần Phục sinh năm 1920 ở phòng Empress. Các thầy dạy nhảy ở Anh những năm 1920 thống nhất cách nhảy từng điệu để dạy và chấm được, nên nhóm này mới mang tên “Standard” (chuẩn). Latin vào Blackpool muộn hơn nhiều: 1961 mới có giải nghiệp dư, 1964 mới nâng thành giải vô địch.</p>'],
    ['Tranh luận: khiêu vũ có nên vào Olympic?', '<p class="debate">Ủy ban Olympic quốc tế công nhận liên đoàn từ tháng 9/1997, nhưng Standard và Latin chưa từng là nội dung huy chương. Năm 2024, môn được chọn vào Paris lại là <b>breaking</b>, và nó không có mặt ở Los Angeles 2028. <b>Người ủng hộ</b> nói tới sức bền và độ khó; <b>người phản đối</b> nói kết quả phụ thuộc mắt giám khảo. Phía ủng hộ đáp: trượt băng nghệ thuật và thể dục dụng cụ cũng vậy.</p>']
  ],
  sucbat: [
    ['Số liệu: nhảy mô phỏng thi đấu', '<table class="mini"><tr><th>Chỉ số</th><th>Khoảng đo được</th></tr><tr><td>Nhịp tim trung bình</td><td>168–177 lần/phút</td></tr><tr><td>% nhịp tim tối đa</td><td>85–91%</td></tr><tr><td>Lactate cuối bài</td><td>6–9 mmol/L</td></tr><tr><td>Năng lượng, bài thi Latin</td><td>khoảng 160 kcal (nữ), 251 kcal (nam)</td></tr></table><p>Nguồn: tổng quan Beck và cộng sự, 2015.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khiêu vũ thể thao mạnh ở <b>châu Âu</b>: Anh là nơi đặt ra luật, còn Ý, Đức, Ba Lan, Romania và các nước Đông Âu có nhiều cặp mạnh. <b>Trung Quốc</b> và Nhật Bản đông người tập nhất châu Á.</p><p>Ở Đông Âu và Trung Quốc, trẻ em học nhảy từ mẫu giáo như học bơi. Ở Việt Nam, môn này đi hai đường: lớp nhảy của người lớn tuổi ở nhà văn hóa, và lớp thiếu nhi đi thi. Đường nào cũng đang đông.</p>',
    '<p>Đội tuyển Việt Nam rất mạnh ở Latin. Tại SEA Games 31 (Hà Nội, 5/2022), chủ nhà lấy 5 huy chương vàng, trong đó Nguyễn Đoàn Minh Trường (Phan Hiển) và Đặng Thu Hương ba vàng. Tháng 7/2026, Việt Nam đăng cai giải vô địch châu Á ở Long Hải và dẫn đầu với 21 huy chương vàng, tính cả các lứa trẻ.</p>',
    '<p>Vì sao Việt Nam mạnh Latin hơn Standard? Có thể vì phong trào trong nước gắn với sân khấu và truyền hình, nơi Latin bắt mắt hơn, và vì các thầy đầu tiên đi học về chủ yếu dạy Latin. Đây là nhận định của người viết, chưa có khảo sát nào kiểm chứng.</p>'
  ],
  events: [
    ['WDSF DanceSport Festival (có GrandSlam Standard và Latin)', '6–9/5/2027', 'Winter Gardens, Blackpool, Anh', 'kênh YouTube “DanceSportTotal” của WDSF'],
    ['Blackpool Dance Festival', '27/5–4/6/2027', 'Blackpool, Anh', 'trang blackpooldancefestival.com; tìm tên giải trên YouTube'],
    ['WDSF World Open', '3/7 (Latin) và 4/7/2027 (Standard)', 'Wuppertal, Đức', 'kênh YouTube “DanceSportTotal”'],
    ['WDSF GrandSlam Finals', 'tháng 12 (năm 2026: 12–13/12)', 'Thượng Hải, Trung Quốc (2026)', 'kênh YouTube “DanceSportTotal”'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam, nơi tổ chức đổi theo năm', 'xem tại chỗ; Liên đoàn Khiêu vũ thể thao Việt Nam']
  ]
};
})();
