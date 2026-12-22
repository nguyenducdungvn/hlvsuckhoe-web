/* Nội dung bài "Wushu cho người mới" – khung ở js/guide.js, minh họa ở stage-wushu.js
   Viết 22/12/2026. Incheon 2014 theo Wikipedia; Asiad 2026 theo Tiền Phong và Việt Nam News; luật sanda theo bản Wushu Canada đăng; thang điểm taolu theo Wikipedia; giải thế giới 2027 theo IWUF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'wushu-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai phần trăm điểm', t: [
    '<p>Incheon, Hàn Quốc, ngày 21/9/2014. Buổi sáng, <b>Dương Thúy Vi</b> đi bài kiếm. Buổi chiều, chị cầm cây thương ra thảm lần nữa. Xong hai bài, chị đứng nhìn bảng điểm.' + C('incheon', 'Xem') + '</p><p>19,41. Người thứ hai 19,39. Vàng.</p>',
    '<p>Hai phần trăm điểm. Một bàn chân nhích khi tiếp đất đã đắt hơn thế nhiều lần. Đó là tấm vàng duy nhất của đoàn Việt Nam ở kỳ Asiad ấy.' + C('dapsai', 'Một bước chân') + '</p>',
    '<p>Tháng 9/2026, ở Nhật Bản, chị vẫn ra thảm. Ba mươi ba tuổi, kỳ Asiad thứ năm. Đồng, 19,413. Chị kể từng muốn nghỉ từ sau Incheon, rồi được động viên mà thi thêm ba kỳ. Có những người ở lại vì chưa đi hết bài.' + C('thuong', 'Cây thương') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hét, rồi im', t: [
    '<p>Chạy, bật, xoay trên không, đáp xuống, và <b>đứng im phăng phắc</b>. Cả nhà thi đấu im theo.' + C('dapdung', 'Cú đáp') + '</p>',
    '<p>Wushu biểu diễn đẹp ở chỗ đổi nhịp: nhanh như roi rồi dừng như tượng. Kiếm thì mềm' + C('kiem', 'Kiếm') + ', đao thì dữ' + C('dao', 'Đao') + ', thương thì rung' + C('thuong', 'Thương') + ', côn thì quét' + C('con', 'Côn') + '. Mỗi thứ một tính người.</p>',
    '<p>Người ta hay chê: đẹp mà không đánh được. Rồi họ xem nửa kia của môn này, nơi hai người mang găng quật nhau xuống đài cao tám mươi phân. Cùng một cái tên. Tôi thích cả hai, vào những ngày khác nhau.' + C('vatnga', 'Nửa kia') + '</p>'
  ] },
  blocks: {
    haimon: { title: 'Một tên, hai môn', t: [
      '<ul><li><b>Taolu</b>: đi bài một mình, tay không hoặc có binh khí, chấm điểm.' + C('kiem', 'Xem') + '</li><li><b>Sanda</b> (tán thủ): đối kháng thật, đấm, đá, vật.' + C('daday', 'Xem') + '</li></ul>',
      '<p>Vận động viên hai bên gần như không đổi chỗ. Người taolu tập như thể dục dụng cụ. Người sanda tập như võ sĩ đài. Ở Asiad 2026, Việt Nam có huy chương ở cả hai: Thúy Vi đồng kiếm – thương, Đinh Văn Tâm bạc sanda 56 kg.</p>',
      '<p>Còn <b>thái cực quyền</b> cũng là một phần của taolu. Bài thi đấu khác bài các bác tập ở công viên: có nhảy, có đứng một chân rất lâu, và chấm tới từng độ rung.</p>'
    ] },
    taolu: { title: 'Taolu: mười điểm chia ba', t: [
      '<p><b>5</b> điểm cho động tác đúng, <b>3</b> cho thể hiện, <b>2</b> cho độ khó. Sai thì trừ từng phần mười.' + C('dapdung', 'Trọn điểm') + '</p>',
      '<p>Độ khó phải khai trước, gồm cú nhảy, cú giữ thăng bằng và <b>cách nối</b> vào thế sau. Nhảy đủ vòng mà đáp phải bước thêm là mất phần nối.' + C('dapsai', 'Đáp lệch') + '</p>',
      '<p>Bài trường quyền, nam quyền, đao, kiếm, thương, côn dài chừng 1 phút 20 giây; thái cực gần 3 phút. Tám mươi giây chạy nước rút vừa múa vừa nhảy vừa nín thở để đứng im. Nhìn ngực họ sau khi chào thì biết.</p>'
    ] },
    binhkhi: { title: 'Bốn binh khí, bốn tính cách', t: [
      '<ul><li><b>Kiếm</b>: hai lưỡi, thẳng, nhẹ.' + C('kiem', 'Xem') + '</li><li><b>Đao</b>: một lưỡi, chém rộng.' + C('dao', 'Xem') + '</li><li><b>Thương</b>: dài hơn người, có tua đỏ.' + C('thuong', 'Xem') + '</li><li><b>Côn</b>: gậy dẻo.' + C('con', 'Xem') + '</li></ul>',
      '<p>Kiếm và thương thường đi cặp trong một nội dung, đao và côn một cặp khác. Phải giỏi cả ngắn lẫn dài. Tổng điểm hai bài mới là kết quả.' + C('incheon', 'Cộng hai bài') + '</p>',
      '<p>Cái tua đỏ trên đầu thương không phải để đẹp. Người xưa bảo nó che mắt đối thủ và chặn máu chảy xuống cán. Lưỡi thi đấu ngày nay mỏng, rung kêu, không sắc. Tiếng kêu ấy là một phần của bài.</p>'
    ] },
    sanda: { title: 'Sanda: đấm, đá, và quật', t: [
      '<p>Ba hiệp hai phút. Mang găng, mũ, giáp. Đấm đá trúng: 1 điểm.' + C('daday', 'Xem') + ' Làm đối thủ ngã mà mình còn đứng: 2 điểm.' + C('vatnga', 'Xem') + '</p>',
      '<p>Đánh trên <b>đài cao 80 cm</b>, rộng 8 mét, không dây. Rơi xuống hai lần trong một hiệp là thua hiệp.' + C('roidai', 'Rơi đài') + ' Cả hai cùng ngã thì người ngã sau được 1.' + C('cungnga', 'Cùng ngã') + '</p>',
      '<p>Cấm chỏ, gối và đánh đầu người đã ngã ở luật nghiệp dư. Hơn 12 điểm trong một hiệp thì trọng tài có thể cho thắng cả trận. Chỗ hay nhất là <b>bắt chân</b>: đối thủ đá cao là họ cho bạn mượn một cái cần cẩu.' + C('vatnga', 'Mượn chân') + '</p>'
    ] },
    batdau: { title: 'Muốn học thì bắt đầu thế nào', t: [
      '<p>Taolu: trẻ em nên bắt đầu từ 6 – 8 tuổi, học ép dẻo từ từ, nhào lộn trên đệm. Sanda: từ tuổi thiếu niên, học vật ngã trước.</p><p>Người lớn chưa từng tập? <b>Thái cực</b> và bài căn bản là cửa vào dễ nhất.</p>',
      '<ul><li>Hỏi lớp dạy taolu, sanda hay võ cổ truyền: ba thứ khác nhau.</li><li>Sàn tập nhảy phải có đệm hoặc thảm lò xo.</li><li>Binh khí tập ban đầu là gậy nhựa, gỗ nhẹ.</li></ul>',
      '<p>Đau nhất ở môn này là <b>gối và cổ chân</b>, vì đáp một chân sau khi xoay. Quy tắc: gối theo hướng mũi chân khi đáp, và chưa đáp êm được cú nhảy thấp thì chưa thêm vòng.</p>'
    ] },
    congvien: { title: 'Thái cực ở công viên', t: [
      '<p>Năm giờ rưỡi sáng, các bác mặc áo lụa trắng đi bài hai mươi bốn thức. Đó cũng là wushu. Có thể là phần đông người tập nhất.</p>',
      '<p>Bài 24 thức soạn năm 1956 để ai cũng học được, từ vài chục động tác rút gọn của bài cổ. Đi hết chừng năm sáu phút.</p>',
      '<p>Nhiều nghiên cứu cho thấy thái cực giúp người lớn tuổi <b>bớt ngã</b>. Không cần tin vào luồng khí nào cả: đứng một chân chậm rãi, dồn trọng tâm từ chân này sang chân kia, mỗi ngày, là đủ giải thích.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Wushu</b>: võ thuật, đọc theo tiếng Trung.</li><li><b>Trường quyền</b>, <b>nam quyền</b>: lối phương Bắc vươn dài, lối phương Nam thấp chắc.</li><li><b>Tán thủ</b>: tên cũ của sanda.</li></ul>',
      '<ul><li><b>Nandu</b>: động tác độ khó.' + C('dapdung', 'Xem') + '</li><li><b>Duilian</b>: đối luyện, đánh theo kịch bản.</li><li><b>Leitai</b>: lôi đài.' + C('roidai', 'Xem') + '</li></ul>',
      '<ul><li><b>Cung bộ, mã bộ, hư bộ</b>: ba thế đứng gốc.</li><li><b>Kungfu</b>: vốn nghĩa là công phu, tài luyện lâu mà có. Nấu ăn giỏi cũng là kungfu.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con bé múa kiếm nhựa trong phòng khách. Tôi mất hai cái bình hoa.', order: ['batdau', 'haimon', 'binhkhi', 'taolu', 'sanda', 'congvien', 'thuatngu'],
      notes: { batdau: 'Ép dẻo mà con khóc là sai cách. Dẻo cần tháng, không cần nước mắt.', binhkhi: 'Mua gậy nhựa trước. Cây thương để sau, và để ở lớp.' } },
    { id: 'taolu', name: 'Vận động viên taolu', icon: '🗡️', intro: 'Tám mươi giây. Tôi tập nó sáu tiếng một ngày.', order: ['taolu', 'binhkhi', 'haimon', 'batdau', 'congvien', 'sanda', 'thuatngu'],
      notes: { taolu: 'Khó nhất không phải nhảy. Khó nhất là đứng im khi tim đập một trăm tám.', binhkhi: 'Cây thương phải rung ở đầu. Nó rung ở tay là hỏng.' } },
    { id: 'sanda', name: 'Võ sĩ sanda', icon: '🥊', intro: 'Người ta đấu trong lồng, trong dây. Tôi đấu trên một cái bàn lớn.', order: ['sanda', 'haimon', 'batdau', 'taolu', 'binhkhi', 'congvien', 'thuatngu'],
      notes: { sanda: 'Luôn biết mép đài ở đâu sau lưng mình. Biết bằng bàn chân.', batdau: 'Học ngã một năm rồi hãy nghĩ tới đấu.' } },
    { id: 'cong-vien', name: 'Bác tập công viên', icon: '🌳', intro: 'Tôi đi bài này hai mươi năm. Cái lưng cảm ơn tôi mỗi sáng.', order: ['congvien', 'batdau', 'haimon', 'taolu', 'binhkhi', 'sanda', 'thuatngu'],
      notes: { congvien: 'Đừng xuống thấp quá. Thấp không được thêm điểm nào ở công viên.', batdau: 'Đứng cuối hàng, bắt chước người trước mặt. Tháng sau là thuộc.' } },
    { id: 'khan-gia', name: 'Người mới xem', icon: '📺', intro: 'Ai cũng nhảy đẹp. Tôi không biết ai hơn.', order: ['taolu', 'haimon', 'sanda', 'binhkhi', 'congvien', 'batdau', 'thuatngu'],
      notes: { taolu: 'Chỉ nhìn bàn chân lúc đáp. Ai bước thêm là bạn biết ngay.', sanda: 'Người đứng gần giữa đài thường là người đang điều khiển trận.' } }
  ],
  close: { title: 'Lời kết: trở lại Incheon', verb: 'xem', t: [
    '<p>Mười hai năm giữa hai bảng điểm: 19,41 và 19,413. Gần như bằng nhau. Màu huy chương khác, vì thế giới giỏi lên. Còn chị thì vẫn giữ được mình ở đó.' + C('incheon', '▸ Xem lại') + '</p>',
    '<p>Giờ bạn biết nhìn bàn chân lúc đáp, biết mười điểm chia làm ba. Thử so hai cú đáp lần nữa.' + C('dapsai', '▸ Đáp lệch') + C('dapdung', '▸ Đáp đứng') + '</p>',
    '<p>Khán giả nhớ cú bay. Người đi bài nhớ hai giây đứng im. Tôi nghĩ kỹ năng khó nhất trong nhiều nghề cũng vậy: làm xong một việc lớn, rồi đứng cho vững.' + C('kiem', '▸ Một bài kiếm') + '</p>'
  ], challenge: [
    '<p>Nhảy tại chỗ xoay nửa vòng, đáp xuống và đứng im ba giây. Đếm xem mười lần thì mấy lần không bước thêm.</p>',
    '<p>Xem một nội dung taolu, ghi số lần “bước thêm” của từng người. So thứ tự của bạn với bảng điểm.</p>',
    '<p>Xem một trận sanda, đếm điểm đến từ quật ngã và điểm đến từ đấm đá. Bên nào nhiều hơn?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Không tập nhảy xoay trên nền gạch, bê tông. Đáp một chân sau khi xoay là lúc dây chằng gối dễ đứt nhất.</li><li>Binh khí: đứng cách người khác hơn một thân cộng chiều dài binh khí.</li><li>Sanda: đủ găng, mũ, giáp, bảo vệ răng, và tập ngã trước. Choáng đầu thì nghỉ, đi khám.</li></ul>',
  next: [
    ['Karate: cú đấm dừng sát da', 'Một môn khác cũng chấm bài quyền.'],
    ['Thái cực 24 thức trong sáu tuần', 'Mỗi tuần bốn động tác.'],
    ['Thể dục dụng cụ', 'Nơi cú đáp cũng quyết định tất cả.']
  ]
};
window.GUIDE.deep = {
  taolu: [
    ['Số liệu: ba người ở Incheon', '<table class="mini"><tr><th></th><th>Kiếm</th><th>Thương</th><th>Tổng</th></tr><tr><td>Dương Thúy Vi (Việt Nam)</td><td>9,71</td><td>9,70</td><td><b>19,41</b></td></tr><tr><td>Li Yi (Macau)</td><td>9,69</td><td>9,70</td><td>19,39</td></tr><tr><td>Seo Hee-ju (Hàn Quốc)</td><td>9,61</td><td>9,63</td><td>19,24</td></tr></table>'],
    ['Số liệu: Nagoya 2026', '<table class="mini"><tr><th></th><th>Tổng</th></tr><tr><td>Yao Yang (Trung Quốc)</td><td>19,546</td></tr><tr><td>Kida Nanoha (Nhật Bản)</td><td>19,446</td></tr><tr><td>Dương Thúy Vi (Việt Nam)</td><td>19,413</td></tr></table>']
  ],
  sanda: [
    ['Tranh luận: có nên cho chỏ và gối?', '<p class="debate"><b>Phía muốn thêm:</b> giải chuyên nghiệp đã cho, khán giả thích. <b>Phía giữ luật nghiệp dư:</b> bỏ chỏ gối thì hai người dám áp sát, và phần vật, linh hồn của sanda, mới có đất. Tôi nghiêng về phía sau.</p>']
  ],
  haimon: [
    ['Lịch sử: vào sân chơi Olympic trẻ', '<p>Wushu lần đầu có huy chương ở Olympic trẻ Dakar 2026, và Việt Nam cũng giành được một tấm bạc. Chưa phải Olympic lớn, nhưng là cánh cửa mà môn này gõ từ trước Bắc Kinh 2008.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất là <b>Trung Quốc</b>. Theo sau có Hồng Kông, Macau, Iran (sanda), Indonesia, Malaysia, Nhật Bản, và <b>Việt Nam</b>, thường xuyên có vô địch thế giới từ thập niên 1990.</p>',
    '<p>Ở ta, Hà Nội là cái nôi của taolu. Sanda mạnh ở nhiều tỉnh phía Bắc. Hội khỏe Phù Đổng cũng có wushu, nên học sinh có đường thi đấu từ sớm.</p>',
    '<p>Vì sao wushu chưa vào Olympic? Hai môn trong một tên làm người ngoài khó hiểu, và phần chấm điểm nghệ thuật luôn bị hỏi về công bằng. Môn trượt băng nghệ thuật cũng từng trả lời những câu ấy.</p>'
  ],
  events: [
    ['Vô địch thế giới lần thứ 18', '6–14/11/2027', 'Manila, Philippines', 'kênh YouTube của IWUF'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Cúp thế giới taolu, sanda', 'xen kẽ các năm', 'thường ở Trung Quốc', 'kênh YouTube của IWUF'],
    ['Giải vô địch quốc gia, giải trẻ', 'hằng năm', 'Việt Nam', 'đến xem trực tiếp, thường vào cửa tự do']
  ]
};
})();
