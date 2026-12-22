/* Nội dung bài "Leo núi trượt tuyết cho người mới: ba phút và ba lần thay đồ" – khung ở js/guide.js, minh họa ở stage-leo-nui-truot-tuyet.js
   Viết 22/12/2026. Kết quả và thể thức theo Milano Cortina 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'leo-nui-truot-tuyet-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: tấm vàng đầu tiên của một môn', t: [
    '<p>Bormio, nước Ý, 19/2/2026, tuyết rơi dày. Sáu người phụ nữ mang ván <b>chạy lên</b> núi. Đây là lần đầu tiên môn leo núi trượt tuyết có mặt ở Olympic.' + C('fatton', 'Xem chung kết') + '</p>',
    '<p>Tới đỉnh, Marianne Fatton của Thụy Sĩ cúi xuống, bóc tấm da khỏi ván, khóa gót giày, và lao đi <b>trước</b> Emily Harrop của Pháp. 2 phút 59,77 giây. Hơn 2,38 giây.' + C('gon', 'Xem lần thay đồ') + '</p>',
    '<p>Người thứ ba, Ana Alonso Rodríguez của Tây Ban Nha, giành huy chương đồng với một dây chằng gối <b>đã đứt</b>. Ba phút, ba câu chuyện. Mà tấm vàng thì được quyết định ở chỗ ít ai ngờ: lúc họ đứng yên.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: tự mình lên tới nơi', t: [
    '<p>Trượt tuyết thường có <b>cáp treo</b> đưa lên. Ở đây thì không. Mỗi mét xuống là một mét mình đã tự leo.</p>',
    '<p>Bỏ cuộc đua đi, còn lại một sườn núi lúc sớm, tiếng ván sột soạt, hơi thở. Lên hai tiếng, xuống mười lăm phút. Người mê môn này bảo họ đi vì <b>hai tiếng</b>, không phải vì mười lăm phút.' + C('toi', 'Tiếng ván trên dốc') + '</p>',
    '<p>Còn khi thi, cái đẹp nằm ở đôi tay. Người ta đang thở như sắp vỡ ngực mà ngón tay vẫn gỡ đúng một cái móc nhỏ. Bình tĩnh ở nhịp tim ấy là thứ phải tập nhiều năm.' + C('gon', 'Xem đôi tay') + '</p>'
  ] },
  blocks: {
    cach: { title: 'Một cuộc đua gồm những gì', t: [
      '<p>Leo bằng ván. Tháo ván, <b>vác lên lưng</b>, chạy lên bậc. Mang ván lại, leo tiếp. Tới đỉnh, bóc da, đổ dốc.' + C('fatton', 'Xem cả vòng') + '</p>',
      '<p>Nước rút: một vòng, leo khoảng <b>70 mét</b> theo chiều cao, xong trong hai phút rưỡi tới ba phút. Mỗi lượt sáu người. 18 người vào vòng loại, 12 vào bán kết, 6 vào chung kết.</p>',
      '<p>Hai người đầu mỗi bán kết vào thẳng, hai suất còn lại dành cho người có giờ tốt nhất. Một buổi chiều phải đua ba lần. Người thắng không hẳn là người khỏe nhất ở lượt đầu, mà là người còn lại nhiều nhất ở lượt cuối.</p>'
    ] },
    da: { title: 'Tấm da: đi lên bằng ván', t: [
      '<p>Dưới ván dán một dải <b>lông ngắn</b>. Đẩy tới thì trôi, tuột lùi thì bám.' + C('toi', 'Đẩy tới') + C('lui', 'Tuột lùi') + '</p>',
      '<p>Như vuốt lưng mèo: xuôi thì êm, ngược thì dựng. Ngày xưa là da hải cẩu thật, nên tới giờ vẫn gọi là “da”. Bây giờ là sợi tổng hợp hoặc lông dê.</p>',
      '<p>Dốc quá thì da cũng tuột. Khi ấy phải đi chéo, quẹo gấp từng khúc; mỗi khúc quẹo phải nhấc một ván quay ngược lại. Trên đường thi nước rút có những khúc quẹo dày như răng cưa, và người ta hay ngã nhau ở đó.</p>'
    ] },
    chuyen: { title: 'Lần chuyển: thắng thua khi đứng yên', t: [
      '<p>Chỗ thay đồ gọi là <b>vùng chuyển</b>. Làm gọn hơn vài giây là vượt được một người.' + C('gon', 'Gọn') + C('vung', 'Lóng ngóng') + '</p>',
      '<p>Mỗi chỗ có vạch kẻ. Gậy phải đặt <b>nằm xuống</b>. Da phải cất <b>kín trong áo</b>. Ván phải cài chắc trên lưng. Sai thì phạt 10 giây.' + C('loi', 'Da thò ra') + '</p>',
      '<p>Tháo một thứ, mang một thứ, không được quên thứ nào, khi nhịp tim gần mức cao nhất. Dân ba môn phối hợp gọi chuyện này là “môn thứ tư”. Fatton thắng Harrop 2,38 giây: bằng một lần lỡ tay với cái khóa giày.</p>'
    ] },
    luat: { title: 'Luật và các mức phạt', t: [
      '<p>Ai <b>qua đích trước</b> thì thắng. Phạt thì cộng giờ.' + C('loi', 'Xem lỗi') + '</p>',
      '<ul><li><b>10 giây</b>: da thò khỏi áo, gậy không nằm hẳn xuống, ván cài lỏng, vào sai chỗ chuyển.</li><li><b>1 phút</b>: bỏ một cổng, chạy trước hiệu lệnh, thiếu đồ bắt buộc.</li><li>Nặng hơn nữa: loại.</li></ul>',
      '<p>Ai cũng phải mang <b>máy phát tín hiệu tìm người bị tuyết vùi</b>, kể cả trên đường thi ngắn có rào hai bên. Trên một đường đua ba phút thì gần như không dùng tới. Nhưng môn này đến từ núi hoang, và luật giữ lại điều đó.</p>'
    ] },
    tiepsuc: { title: 'Tiếp sức nam nữ', t: [
      '<p>Mỗi đội <b>một nữ, một nam</b>. Mỗi người hai vòng, thay phiên: nữ, nam, nữ, nam. Chạm tay để giao.</p>',
      '<p>Mỗi vòng leo khoảng 140 mét, cả cuộc đua chừng 30 phút. Người này đua thì người kia có mấy phút để thở, rồi lại đi. <b>Pháp</b> thắng ngày 21/2/2026: Emily Harrop, người về nhì hai ngày trước, và Thibault Anselmet.</p>',
      '<p>Đơn nam nước rút thuộc về Oriol Cardona Coll, tấm vàng Olympic mùa đông đầu tiên của Tây Ban Nha sau 54 năm. Kỳ 2030 ở Pháp, môn này được giữ lại và thêm <b>nội dung cá nhân</b>, đường dài hơn, gần với leo núi thật hơn.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Đừng nhìn người dẫn đầu. Nhìn <b>vùng chuyển</b>: ai vào trước, ai ra trước.' + C('fatton', 'Nhìn ở số 3') + '</p>',
      '<p>Ở đoạn bậc thang, nhìn tay: người mệt chống tay lên gối. Lúc bóc da, người giỏi làm bằng <b>một động tác</b>, không ngồi xuống.' + C('gon', 'So lại') + '</p>',
      '<p>Lúc đổ dốc, họ đi đôi ván nhẹ và mảnh, giày mềm hơn giày trượt thường, chân thì vừa leo xong. Vì thế khúc xuống trông vụng hơn trượt đổ đèo. Đừng coi thường: thử xuống cầu thang ngay sau khi chạy lên hai mươi tầng xem.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Phần leo thì tập ở nhà được: <b>cầu thang</b> và <b>dốc</b>. Phần tuyết phải đi nước ngoài, với người dẫn.</p>',
      '<p>Tuần đầu: leo cầu thang bộ 10 phút, còn nói được thành câu. Tuần ba: thêm 4 lượt nhanh, mỗi lượt 30 giây, nghỉ bằng đi xuống. Xuống thì chậm, vịn tay.</p>',
      '<p>Muốn thử tuyết: học trượt xuống cho chắc trước, rồi mới thuê bộ ván leo và đi trong khu có quản lý. Núi hoang cần khóa học <b>an toàn tuyết lở</b>: máy phát tín hiệu, que dò, xẻng, và biết dùng cả ba. Có đồ mà không biết dùng thì cũng như không có.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Skimo</b>: tên gọi tắt của môn này.</li><li><b>Skins</b>: tấm da dưới ván.' + C('toi', 'Xem') + '</li><li><b>Transition</b>: lần chuyển.' + C('gon', 'Xem') + '</li></ul>',
      '<ul><li><b>Kick turn</b>: quẹo gấp trên dốc, nhấc từng ván quay lại.</li><li><b>Bootpack</b>: đoạn vác ván leo bậc.</li><li><b>Heat</b>: một lượt đua sáu người.</li></ul>',
      '<ul><li><b>DVA</b>: máy phát tín hiệu tìm người bị vùi.</li><li><b>Pin binding</b>: khóa chốt, mở gót khi leo.</li><li><b>Vertical</b>: cuộc đua chỉ có leo.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'dan-van-phong', name: 'Người leo thang bộ', icon: '🏢', intro: 'Thang máy hỏng, tầng 12. Tôi hiểu môn này hơn mình tưởng.', order: ['cach', 'batdau', 'chuyen', 'da', 'xem', 'luat', 'tiepsuc', 'thuatngu'],
      notes: { cach: '70 mét chiều cao là khoảng hai mươi tầng nhà. Họ lên trong hơn hai phút, có vác ván.', batdau: 'Leo lên tốt cho tim, đi xuống mới hại gối. Lên bằng chân, xuống bằng thang máy cũng được.' } },
    { id: 'tho-may', name: 'Người thợ lành nghề', icon: '🔧', intro: 'Tôi thắng người trẻ hơn không nhờ nhanh tay. Nhờ không phải làm lại.', order: ['chuyen', 'luat', 'da', 'xem', 'cach', 'tiepsuc', 'batdau', 'thuatngu'],
      notes: { chuyen: 'Đồ để đúng một chỗ, tay tự tìm tới. Mắt để dành nhìn việc sau.', luat: 'Cất ẩu nhanh hơn chưa đầy một giây, làm lại mất mười. Nghề nào cũng tỉ giá đó.' } },
    { id: 'meo', name: 'Người nuôi mèo', icon: '🐈', intro: 'Vuốt ngược một lần là biết ngay tấm da dưới ván hoạt động ra sao.', order: ['da', 'cach', 'chuyen', 'xem', 'luat', 'tiepsuc', 'batdau', 'thuatngu'],
      notes: { da: 'Con mèo nhà tôi chỉ có một chiều đúng. Ngọn núi cũng vậy.', xem: 'Tôi chỉ nhìn lúc họ bóc da. Có người bóc như bóc tem, có người như gỡ băng dính trên lông.' } },
    { id: 'cuu-ho', name: 'Người cứu hộ núi', icon: '⛑️', intro: 'Tôi yêu môn này và sợ mùa đông của nó.', order: ['luat', 'batdau', 'da', 'chuyen', 'cach', 'tiepsuc', 'xem', 'thuatngu'],
      notes: { luat: 'Máy phát tín hiệu trên đường đua có rào nhìn thì thừa. Tôi thích cái thừa ấy.', batdau: 'Người bị vùi sống hay không là do bạn đi cùng đào kịp, trước khi chúng tôi tới.' } },
    { id: 'vo-chong-chay', name: 'Đôi bạn chạy bộ', icon: '👫', intro: 'Chúng tôi hay chờ nhau ở đầu dốc. Đua tiếp sức thì khỏi chờ.', order: ['tiepsuc', 'cach', 'xem', 'chuyen', 'da', 'luat', 'batdau', 'thuatngu'],
      notes: { tiepsuc: 'Bốn vòng, hai người. Vòng thứ ba là của người vừa mới thở lại được.', cach: 'Ba lượt trong một buổi. Phải biết chừa lại, mà chừa ít thôi.' } }
  ],
  close: { title: 'Lời kết: trở lại đỉnh dốc Bormio', verb: 'xem', t: [
    '<p>Xem lại chung kết, nhưng lần này chỉ nhìn số 3, chỗ đỉnh dốc.' + C('fatton', '▸ Chung kết nữ') + '</p>',
    '<p>Cả hai leo lên gần như cùng lúc. Một người rời đi trước. Không ai chạy nhanh hơn ai trong mấy giây ấy; chỉ có đôi tay nào <b>quen việc hơn</b>. Hai ngày sau, Harrop trở lại đúng con dốc ấy và lấy vàng tiếp sức.' + C('gon', '▸ Bốn việc') + '</p>',
    '<p>Phần lớn đời ta cũng có những chỗ chuyển như vậy: từ việc này sang việc kia, từ cơ quan về nhà, từ lên dốc sang xuống dốc. Ta hay luyện đôi chân mà quên chỗ thay giày. Lần tới khi đến một cái đỉnh nhỏ, hãy thử làm cho gọn: đặt xuống thứ không cần nữa, <b>cất cho kín</b>, khóa gót lại, rồi đi.' + C('gon', '▸ Xem một lần nữa') + '</p>'
  ], challenge: [
    '<p>Bấm “Gọn” rồi “Lóng ngóng”. Chênh bao nhiêu giây? So với khoảng cách giữa vàng và bạc.</p>',
    '<p>Leo cầu thang bộ ba tầng, tới nơi thì xỏ kim hoặc cài một chiếc cúc áo. Bấm giờ. So với lúc ngồi nghỉ.</p>',
    '<p>Chọn một việc sáng nào cũng làm, như pha cà phê hay soạn cặp cho con. Xếp lại đồ sao cho không phải quay lại lấy thứ gì. Bớt được mấy phút?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li><b>Tuyết lở</b> giết người mỗi mùa đông. Không ra khỏi vùng quản lý nếu chưa học, chưa xem dự báo tuyết lở trong ngày và không có người dẫn.</li><li>Tập leo cầu thang: đau thắt ngực, khó thở bất thường, choáng thì dừng và đi khám ngay. Người có bệnh tim, tăng huyết áp chưa kiểm soát nên hỏi bác sĩ trước.</li><li>Đầu gối đau khi xuống dốc: rút ngắn bước, bớt quãng xuống. Sưng thì nghỉ.</li><li>Thi đấu khi đứt dây chằng gối là quyết định của một vận động viên đỉnh cao cùng đội bác sĩ. Không phải tấm gương để làm theo.</li></ul>',
  next: [
    ['Trượt tuyết băng đồng', 'Cũng lên dốc bằng ván, không cần tấm da.'],
    ['Leo núi thể thao', 'Lên cao bằng tay, trên vách dựng đứng.'],
    ['Luge và skeleton', 'Ngược hẳn lại: chỉ có xuống, và nằm yên.']
  ]
};
window.GUIDE.deep = {
  chuyen: [
    ['Tính thử: năm giây ở đỉnh đáng giá bao nhiêu bước chân', '<div class="calc">leo 70 m trong 130 giây → 0,54 m mỗi giây<br>5 giây lóng ngóng ≈ 2,7 m chiều cao<br>muốn bù lại phải leo nhanh hơn khoảng 4% suốt cả đoạn</div><p>130 giây leo là số giả định. 4% nghe ít, nhưng ở mức gắng sức gần tối đa thì gần như không còn 4% nào để lấy ra. Tập cho gọn đôi tay rẻ hơn nhiều.</p>']
  ],
  da: [
    ['Tranh luận: có nên thi nước rút, khi môn này sinh ra từ núi cao?', '<p class="debate"><b>Phía ủng hộ:</b> ba phút, sáu người, máy quay thấy hết, người mới xem hiểu ngay. <b>Phía tiếc nuối:</b> hồn của môn là những chuyến dài qua đèo, tự đọc tuyết, tự chọn đường; bỏ nó đi thì còn lại một bài chạy vượt rào trên tuyết. Kỳ 2030 thêm nội dung cá nhân dài hơn, coi như một câu trả lời cho cả hai phía.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Các nước quanh dãy Alps và Pyrénées: <b>Pháp, Thụy Sĩ, Ý, Áo, Tây Ban Nha</b>.</p>',
    '<p>Ở đó nhiều người đi trước giờ làm: leo lên lúc trời còn tối, trượt xuống, rồi tới cơ quan. Ở châu Á, <b>Trung Quốc và Nhật Bản</b> có đội tuyển.</p>',
    '<p>Có những cuộc đua dài thành huyền thoại, như <b>Patrouille des Glaciers</b> ở Thụy Sĩ, đi theo đội ba người qua sông băng trong đêm, vốn bắt đầu từ quân đội miền núi. Khác hẳn bài ba phút ở Olympic.</p>'
  ],
  events: [
    ['Cúp thế giới ISMF', 'tháng 12 tới tháng 4', 'chủ yếu ở dãy Alps', 'kênh của ISMF'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'Dãy Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
