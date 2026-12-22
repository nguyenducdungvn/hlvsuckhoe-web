/* Nội dung bài "Bowling cho người mới" – khung ở js/guide.js, minh họa ở stage-bowling.js
   Viết 22/12/2026. SEA Games 33 theo VnExpress; đường băng, điểm theo Wikipedia; góc vào theo USBC qua BowlVersity; lịch 2027 theo ABF. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'bowling-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi có nghĩ', 'Chuyên sâu'],
  open: { title: 'Mở đầu: đang thắng thì bị bắt đánh lại', t: [
    '<p>Bangkok, tháng 12/2025. Trần Hoàng Khôi, 16 tuổi, đang dẫn trong trận bán kết SEA Games. Sắp thắng thì ban tổ chức cho dừng: họ đã xếp nhầm đối thủ. Em phải đánh lại từ đầu, với người khác.' + C('bangkok', 'Xem lại ba trận') + '</p>',
    '<p>Khôi không cãi. Em đánh lại, thắng 226 – 149. Vào chung kết em gặp đúng người mình đang dẫn lúc nãy, Napat Buspanikokul của Thái Lan, và thắng 235 – 210. Đó là huy chương vàng SEA Games đầu tiên của bowling Việt Nam.' + C('bangkok', 'Xem lại') + '</p>',
    '<p>Sau đó liên đoàn Thái Lan gửi lời xin lỗi. Tám tháng sau, ở Jakarta, em lấy luôn vàng châu Á lứa trẻ. Điều đáng học không nằm ở cú ném nào, mà ở việc một cậu bé 16 tuổi biết <b>quên điểm cũ</b> và bước lại vạch. Mười cái ky dựng lên lần nữa thì trận đấu mới tinh.' + C('moc', 'Ném một quả') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: hai giây im lặng', t: [
    '<p>Bóng rời tay rồi, bạn không làm gì được nữa. Hai giây nó lăn, bạn đứng nghiêng người theo nó.' + C('moc', 'Xem bóng lăn') + '</p>',
    '<p>Rồi tới tiếng nổ. Ky văng tứ phía, cái cuối cùng lảo đảo, cả nhóm bạn cùng rướn cổ. Nó đổ. Người lạ ở làn bên cũng vỗ tay.</p>',
    '<p>Bowling là môn hiếm mà bà, bố và cháu tám tuổi đánh chung một ván được. Người giỏi nhất và người dở nhất cùng ngồi một băng ghế, chờ lượt, ăn chung đĩa khoai. Giữa hai lượt ném có <b>thì giờ để nói chuyện</b>, thứ mà các môn khác không cho.</p>'
  ] },
  blocks: {
    duong: { title: 'Đường băng: 18 mét và lớp dầu vô hình', t: [
      '<ul><li>Từ vạch ném tới ky đầu tiên: 18,29 mét.</li><li>Ngang chừng 1 mét, ghép từ 39 thanh gỗ hẹp.</li><li>Mười cái ky xếp thành tam giác, đỉnh quay về phía bạn.</li><li>Trên sàn có mấy mũi tên. Hãy nhìn <b>mũi tên</b>, đừng nhìn ky.</li></ul>',
      '<p>Hai phần ba đầu của đường băng có bôi dầu. Trên dầu, bóng trượt. Hết dầu, bóng bám và nếu đang xoáy thì <b>rẽ</b>.' + C('moc', 'Thấy chỗ rẽ') + ' Vì vậy ở sân người ta cấm bước qua vạch: giẫm dầu là ngã.</p>',
      '<p>Sân giải trí bôi dầu dày ở giữa, mỏng ở mép, có khi chênh hơn 10 lần. Ném lệch ra ngoài thì sàn khô kéo bóng vào, ném lệch vào trong thì dầu giữ bóng lại. Sàn đang giúp bạn. Dầu thi đấu chênh không quá 3 lần, nên cùng cú ném ấy ra giải thì hết được đỡ.</p>'
    ] },
    diem: { title: 'Tính điểm: vì sao 9 cái mà thua xa 10 cái', t: [
      '<p>Mười lượt. Mỗi lượt được ném hai quả để hạ mười ky.</p><ul><li>Hạ hết ở quả đầu: <b>strike</b>, ghi chữ X.</li><li>Hạ hết sau hai quả: <b>spare</b>, ghi dấu /.</li><li>Còn sót: đếm bao nhiêu ky thì bấy nhiêu điểm.</li></ul>',
      '<p>Spare được 10 cộng thêm <b>quả kế tiếp</b>. Strike được 10 cộng thêm <b>hai quả kế tiếp</b>. So thử ba người, ai cũng hạ 9 ky ngay quả đầu hoặc hơn:' + C('chin', 'Luôn sót một') + C('spare', 'Luôn vét được') + C('strike', 'Toàn strike') + '</p>',
      '<p>Người hạ 9 rồi trượt cái cuối cả trận được 90. Người hạ 9 rồi vét được cái cuối cả trận được 190. Một cái ky mỗi lượt, chênh <b>100 điểm</b>.' + C('spare', 'Đếm lại') + ' Giải thế giới còn có cách tính gọn hơn: strike luôn 30 điểm, không cộng dồn.</p>'
    ] },
    cu: { title: 'Cú ném: cái đung đưa', t: [
      '<ol><li>Hai tay ôm bóng trước ngực.</li><li>Đẩy bóng ra trước, để nó <b>tự rơi</b> ra sau như quả lắc.</li><li>Bước tới, chân cuối trượt nhẹ.</li><li>Bóng xuống tới mắt cá thì thả.</li></ol><p>Đừng ném. Đặt bóng xuống như đặt một đứa trẻ.</p>',
      '<p>Người thuận tay phải thường đi bốn bước: phải, trái, phải, trái. Bước đầu đi cùng lúc đẩy bóng ra. Tay không cầm bóng dang ra để giữ thăng bằng. Ném xong, giữ nguyên dáng cho tới khi bóng chạm ky.</p>',
      '<p>Sức nặng làm hết việc, cánh tay chỉ dẫn đường. Muốn bóng nhanh hơn thì đưa bóng lên cao hơn lúc đầu, đừng gồng vai. Muốn bóng móc: lúc thả, ngón cái rời lỗ trước, hai ngón giữa rời sau và lướt lên bên hông bóng, như bắt tay ai đó.' + C('moc', 'Bóng móc') + C('thang', 'Bóng thẳng') + '</p>'
    ] },
    tui: { title: 'Cái túi: đừng ném vào giữa', t: [
      '<p>Lạ mà thật: ném trúng chính giữa thường <b>tệ</b>. Bóng xuyên qua giữa, hai bên còn lại hai nhóm ky cách xa nhau.' + C('giua', 'Trúng giữa') + '</p><p>Hãy nhắm hơi lệch, vào khe giữa ky đầu và ky bên cạnh. Khe ấy gọi là <b>túi</b>.' + C('moc', 'Vào túi') + '</p>',
      '<p>Vào túi rồi còn phải vào <b>xiên</b>. Ky đổ như quân domino: mỗi cái đẩy cái sau nó chéo ra ngoài. Bóng đi thẳng dễ bị ky đẩy bật ra, bóng xiên thì đi tiếp vào trong.' + C('thang', 'Thẳng') + C('moc', 'Xiên') + '</p>',
      '<p>Hội bowling Mỹ (USBC) đo được góc vào tốt là chừng <b>4 tới 6 độ</b>, điểm chạm ở thanh gỗ 17 tới 18. Bóng ném thẳng từ mép đường băng chỉ đạt khoảng 1,5 độ, nên muốn hơn thì phải móc. Hình ở đây chạy va chạm thật của những đĩa tròn, nên kết quả thay đổi khi bạn đổi điểm chạm từng phân.' + C('trai', '← Lệch') + C('nem', 'Ném') + '</p>'
    ] },
    spare: { title: 'Vét ky: phép cộng 3 – 6 – 9', t: [
      '<p>Còn một ky lẻ loi thì đừng nhắm nó từ chỗ cũ. <b>Đổi chỗ đứng</b>, giữ nguyên mũi tên để nhìn.</p><p>Ky còn bên trái thì đứng dịch sang phải. Ky còn bên phải thì đứng dịch sang trái. Ném chéo qua đường băng, bạn có nhiều chỗ hơn.</p>',
      '<p>Dịch bao nhiêu? Đếm hàng: ky hàng hai dịch 3 thanh gỗ, hàng ba dịch 6, hàng cuối dịch 9. Người ta gọi là hệ 3 – 6 – 9. Nó là điểm khởi đầu, bạn chỉnh theo tay mình.</p>',
      '<p>Quả vét nên ném thẳng, bằng bóng nhựa trơn, để lớp dầu bớt quyền quyết định. Người chuyên nghiệp mang riêng một quả cho việc này. Một người ném strike rất ít mà vét gần hết vẫn dễ dàng qua 150 điểm.' + C('spare', 'Xem bảng') + '</p>'
    ] },
    batdau: { title: 'Bắt đầu: quả bóng vừa tay', t: [
      '<ul><li>Trọng lượng: chọn quả cầm một tay đung đưa được mà vai không nhô lên. Phần lớn người mới hợp 8 tới 12 pound (3,6 – 5,4 kg).</li><li>Ngón cái vào hết và rút ra <b>trơn</b>. Kẹt là đau, lỏng quá là phải bóp.</li><li>Thuê giày của sân. Đừng đi giày ngoài đường vào.</li></ul>',
      '<p>Ván đầu quên điểm đi. Chỉ tập một việc: bóng lăn qua đúng mũi tên thứ hai bên tay thuận. Qua được mũi tên là bạn đã kiểm soát được cú ném, còn ky là chuyện của lát nữa.</p>',
      '<p>Lợi ích sức khỏe thì khiêm tốn: bạn đứng lên ngồi xuống vài chục lần, đi vài trăm mét, vung vài chục lượt. Đừng tính nó vào phần tập nặng trong tuần. Hãy tính vào phần <b>gặp người khác</b>, thứ mà nhiều người còn thiếu hơn cả vận động.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Ky</b> (pin): cái chai gỗ.</li><li><b>Strike</b>: hạ hết ở quả đầu.</li><li><b>Spare</b>: hạ hết sau hai quả.</li><li><b>Máng</b> (gutter): rãnh hai bên, bóng rơi vào là 0.</li></ul>',
      '<ul><li><b>Túi</b> (pocket): khe giữa ky 1 và ky 3, hoặc ky 1 và ky 2 nếu bạn thuận tay trái.' + C('moc', 'Xem') + '</li><li><b>Split</b>: ky đầu đã đổ mà còn sót những ky cách xa nhau.' + C('giua', 'Xem') + '</li><li><b>Móc</b> (hook): bóng rẽ ở cuối đường.</li></ul>',
      '<ul><li><b>Turkey</b>: ba strike liền.</li><li><b>Điểm tuyệt đối</b>: 300, tức 12 strike liền.</li><li><b>Mẫu dầu</b>: cách bôi dầu trên đường băng.</li><li><b>IBF</b>: liên đoàn quốc tế.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người đi cho vui', icon: '🎳', intro: 'Quả đầu vào máng. Quả thứ hai cũng vào máng. Vẫn cười.', order: ['cu', 'batdau', 'duong', 'diem', 'tui', 'spare', 'thuatngu'],
      notes: { cu: 'Chậm lại. Bóng chậm mà thẳng hạ nhiều ky hơn bóng nhanh vào máng.', batdau: 'Có nhiều sân bật được thanh chắn máng cho trẻ em. Người lớn xin bật cũng chẳng sao.' } },
    { id: 'gia-dinh', name: 'Nhà có ba thế hệ', icon: '👨‍👩‍👧', intro: 'Bà ném được 74 điểm và nhắc lại suốt bữa tối.', order: ['batdau', 'cu', 'duong', 'diem', 'spare', 'tui', 'thuatngu'],
      notes: { batdau: 'Trẻ nhỏ dùng bóng 6 pound và máng trượt. Ông bà dùng bóng nhẹ, đi hai bước thôi.', diem: 'Muốn công bằng thì cộng thêm điểm cho người mới trước ván, như chấp cờ.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '📺', intro: 'Ai cũng hạ được chín cái. Vậy xem gì? Xem cái thứ mười.', order: ['tui', 'diem', 'duong', 'spare', 'cu', 'batdau', 'thuatngu'],
      notes: { duong: 'Dầu cạn dần sau mỗi quả. Người giỏi dịch chỗ đứng trước khi bóng bắt đầu phản.', diem: 'Hai strike liền là lúc điểm nhảy vọt. Nhìn chữ X đứng cạnh nhau.' } },
    { id: 'vat-ly', name: 'Người mê vật lý', icon: '🧲', intro: 'Bóng nặng 7 cân, ky nặng cân rưỡi. Vậy mà ky vẫn đẩy được bóng.', order: ['tui', 'duong', 'cu', 'spare', 'diem', 'batdau', 'thuatngu'],
      notes: { tui: 'Bóng chỉ chạm trực tiếp chừng bốn ky. Sáu ky còn lại do ky khác hạ.', duong: 'Dầu là bài học về ma sát: cùng một độ xoáy, có ma sát mới có chuyện rẽ.' } },
    { id: 'thi-dau', name: 'Bạn trẻ muốn thi đấu', icon: '🏅', intro: 'Anh Khôi 16 tuổi đã có vàng SEA Games. Em bắt đầu từ đâu?', order: ['spare', 'cu', 'tui', 'duong', 'diem', 'batdau', 'thuatngu'],
      notes: { spare: 'Vét cho sạch trước, móc cho đẹp sau. Bảng điểm nói thế.', cu: 'Quay chậm cú ném từ sau lưng. Vai, khuỷu, cổ tay phải nằm trên một đường.' } }
  ],
  close: { title: 'Lời kết: trở lại Bangkok', verb: 'chơi', t: [
    '<p>Khôi bước lại vạch. Bảng điểm trắng trơn. Em ném.' + C('bangkok', '▸ Ba trận của Khôi') + '</p>',
    '<p>Cái máy dựng ky không biết bạn vừa bị xử oan, vừa ném vào máng, hay vừa được một strike. Nó cứ dựng lên mười cái, thẳng hàng, như lần đầu tiên.</p>',
    '<p>Có lẽ đó là phần tử tế nhất của bowling. Mỗi lượt là một lần được bắt đầu lại, và bạn có tới <b>mười lần</b> trong một ván. Xỏ giày vào nhé.' + C('moc', '▸ Ném quả đầu') + '</p>'
  ], challenge: [
    '<p>Bấm Lệch trái, Lệch phải rồi Ném. Tìm một điểm chạm hạ đủ mười ky mà không dùng nút “Vào túi”.</p>',
    '<p>So “Luôn sót một” với “Luôn vét được”. Tự cộng ba lượt đầu của mỗi bảng ra giấy, xem có khớp không.</p>',
    '<p>Ngoài đời: ném một ván chỉ nhìn mũi tên, không nhìn ky cho tới khi bóng đi được nửa đường. So điểm với ván trước.</p>'
  ] },
  warn: '<p><b>Giữ mình trên đường băng</b></p><ul><li>Không bước qua vạch: sàn có dầu, trượt rất nhanh.</li><li>Lấy bóng ở máy trả bằng hai tay, ôm hai bên hông bóng. Đừng để ngón tay kẹt giữa hai quả.</li><li>Lưng đau thì chọn bóng nhẹ, khuỵu gối khi thả, đừng cúi gập từ thắt lưng.</li><li>Chờ làn bên ném xong rồi mới bước lên. Uống rượu bia thì đừng ném, và nhớ đừng lái xe về.</li></ul>',
  next: [
    ['Bóng móc trong bốn buổi', 'Ngón cái, cổ tay, và lòng kiên nhẫn.'],
    ['Đọc dầu', 'Nhìn bóng mà biết sàn đang khô ở đâu.'],
    ['Split 7 – 10', 'Vì sao hai cái ky ấy gần như không hạ được.']
  ]
};
window.GUIDE.deep = {
  tui: [
    ['Cơ chế: góc vào của bóng thẳng', '<div class="calc">nửa bề ngang đường băng ≈ 0,52 m · đường dài 18,29 m<br>góc lớn nhất ≈ arctan(0,52 ÷ 18,29) ≈ 1,6 độ</div><p>Con số ấy còn chưa trừ bán kính bóng. Muốn 4 tới 6 độ thì bóng phải đổi hướng ở đoạn cuối. Đó là lý do duy nhất người ta khổ công học móc.</p>'],
    ['Số liệu: bóng và ky', '<table class="mini"><tr><td>Bóng nặng nhất</td><td>16 pound (7,26 kg)</td></tr><tr><td>Đường kính bóng</td><td>chừng 21,7 cm</td></tr><tr><td>Hai ky cạnh nhau, tâm tới tâm</td><td>30,5 cm</td></tr><tr><td>Chỗ to nhất của ky</td><td>12 cm</td></tr></table>']
  ],
  diem: [
    ['Tranh luận: cách tính nào hay hơn', '<p class="debate"><b>Phía cũ:</b> cộng dồn làm trận đấu có cao trào, hai lượt cuối lật được tất cả. <b>Phía mới:</b> strike luôn 30, ai xem cũng hiểu ngay, bảng điểm không phải chờ. Giải thế giới dùng kiểu mới ở nhiều nội dung, còn sân nhà bạn hầu như chắc chắn dùng kiểu cũ.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mỹ là quê của bowling mười ky. Ở châu Á, <b>Hàn Quốc</b>, <b>Malaysia</b>, <b>Singapore</b>, <b>Nhật Bản</b> rất mạnh.</p>',
    '<p>Ở Việt Nam, sân bowling thường nằm trong trung tâm thương mại. Thể thao thành tích cao mới được đầu tư nghiêm túc khoảng năm năm, và đã có Trần Hoàng Khôi: vàng đơn nam SEA Games 33, rồi vàng đơn nam giải trẻ châu Á ở Jakarta tháng 8/2026.</p>',
    '<p>Bowling là môn biểu diễn ở Olympic Seoul 1988 và chưa bao giờ vào chính thức. Hàn Quốc đứng đầu bảng huy chương Asiad của môn này với 33 vàng. Nhờ đâu? Công ty và tỉnh thành nuôi đội bowling riêng, vận động viên có lương để tập. Lịch dưới lấy từ liên đoàn châu Á, ghi rõ là lịch sơ bộ.</p>'
  ],
  events: [
    ['Giải thanh thiếu niên châu Á', '11 – 18/7/2027', 'Hồng Kông, Trung Quốc', 'trang của Liên đoàn Bowling châu Á (ABF)'],
    ['SEA Games 34, môn bowling', '18 – 27/9/2027', 'Kuching, Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch thế giới IBF', '5 – 21/11/2027', 'Seoul, Hàn Quốc', 'kênh trực tuyến của IBF']
  ]
};
})();
