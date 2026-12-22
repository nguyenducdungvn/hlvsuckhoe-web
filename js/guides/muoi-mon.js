/* Nội dung bài "Mười môn, bảy môn phối hợp cho người mới: 20 điểm sau hai ngày" – khung ở js/guide.js, minh họa ở stage-muoi-mon.js
   Viết 22/12/2026. Kết quả Tokyo 2025 theo World Athletics và USATF; điểm từng môn tính theo công thức chính thức. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'muoi-mon-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cú ném của đời mình', t: [
    '<p>Tokyo, 21/9/2025, chiều ngày thứ hai của mười môn phối hợp. Leo Neugebauer của Đức đã đi qua tám môn. Suốt cả tám, anh <b>ở phía sau</b> Kyle Garland của Mỹ.' + C('duoi', 'Xem cuộc đuổi') + '</p>',
    '<p>Môn thứ chín là ném lao, không phải môn mạnh của anh. Anh cầm lao lên, chạy đà, và ném xa hơn kỷ lục cả đời mình <b>hơn năm mét</b>. 64,34 mét.</p>',
    '<p>Hơn Garland đúng 15 điểm. Còn một môn nữa, 1.500 mét, khi chân đã không còn là của mình. Bài này kể về những người không giỏi nhất ở đâu cả, và vì thế được gọi là vận động viên giỏi nhất thế giới.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: cả sân ôm nhau', t: [
    '<p>Xong môn cuối cùng, tất cả nằm lăn ra đường chạy. Rồi họ đứng dậy, nắm tay nhau, <b>đi một vòng quanh sân</b>. Người nhất và người bét, cùng hàng.</p>',
    '<p>Không môn điền kinh nào khác có cảnh ấy. Hai ngày trời họ ăn cùng, chờ cùng, mượn băng dính của nhau, vỗ tay khi đối thủ qua xà. Đối thủ thật sự nằm ở chỗ khác: <b>bảng điểm của chính mình</b>.' + C('diem', 'Xem bảng điểm') + '</p>',
    '<p>Cái đẹp của môn này là sự <b>không hoàn hảo được chấp nhận</b>. Mỗi người có một hai môn dở. Họ biết trước, tính trước, đi qua nó, rồi bắt đầu môn kế tiếp như chưa có gì xảy ra.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Nam <b>mười môn</b>, nữ <b>bảy môn</b>, hai ngày liền. Thành tích mỗi môn đổi ra điểm, cộng lại, ai nhiều hơn thì thắng.' + C('diem', 'Xem') + '</p>',
      '<ul><li>Nam ngày một: 100 m, nhảy xa, đẩy tạ, nhảy cao, 400 m.</li><li>Nam ngày hai: 110 m rào, ném đĩa, nhảy sào, ném lao, 1.500 m.</li><li>Nữ: 100 m rào, nhảy cao, đẩy tạ, 200 m; rồi nhảy xa, ném lao, 800 m.</li></ul>',
      '<p>Mỗi môn nhảy xa và ném chỉ có <b>ba lần thử</b>. Hỏng cả ba là không điểm, và gần như hết hy vọng. Ở Tokyo, Simon Ehammer nhảy xa 7,97 mét rồi không có thành tích ở một môn sau đó, đành bỏ cuộc. Sander Skotheim nhảy cao 2,14 mét rồi bị loại ở môn rào.</p>'
    ] },
    diem: { title: 'Điểm tính thế nào', t: [
      '<p>Nhỉnh hơn một chút, được thêm bao nhiêu?' + C('xa', 'Nhảy xa') + C('nhanh', '100 m') + C('lao', 'Lao') + C('ben', '1.500 m') + '</p>',
      '<p>Mỗi môn có một công thức. Thành tích ở hạng tốt thế giới chừng 900 tới 1.000 điểm. Công thức hơi <b>thưởng thêm</b> cho phần đỉnh: từ giỏi lên rất giỏi được nhiều điểm hơn từ kém lên trung bình.</p>',
      '<p>Vì vậy người mười môn luôn làm toán. Một tháng tập nhảy sào được thêm hai mươi phân, tức chừng sáu mươi điểm. Cùng một tháng ấy tập đẩy tạ được bao nhiêu? Họ không tập cái mình thích. Họ tập cái <b>còn lời</b>.</p>'
    ] },
    ngay: { title: 'Hai ngày, mười lần khởi động', t: [
      '<p>Ngày đầu là ngày của <b>tốc độ</b>. Ngày sau là ngày của <b>kỹ thuật và lì đòn</b>.' + C('duoi', 'Xem hai ngày') + '</p>',
      '<p>Bắt đầu từ sáng, kết thúc lúc tối muộn. Giữa hai môn có khi nửa tiếng, có khi ba tiếng. Phải nguội đi rồi nóng lại mười lần. Ăn lúc nào, nằm lúc nào, bó chân lúc nào, đều là chiến thuật.</p>',
      '<p>Đêm giữa hai ngày là lúc khó nhất. Vừa chạy xong 400 mét, chân cứng như gỗ, sáng mai môn đầu tiên là <b>chạy qua mười cái rào</b>. Ngủ được hay không cũng là một phần của môn này.</p>'
    ] },
    cuoi: { title: 'Môn cuối cùng', t: [
      '<p>1.500 mét. Không ai trong số họ thích nó.' + C('cuoi', 'Xem') + '</p>',
      '<p>Tới đây mỗi người đều có một <b>con số riêng</b>: phải về trước ai mấy giây, được thua ai mấy giây. Thứ hạng trên đường chạy không có nghĩa gì. Người về thứ năm có thể là người vô địch.</p>',
      '<p>Ở Tokyo, Ayden Owens-Delerme phải hơn Neugebauer chừng 17 giây để có vàng. Anh hơn <b>14 giây</b>. Neugebauer chạy 4 phút 31,89, không nhanh, nhưng đủ. Tổng điểm 8.804 và 8.784. Hai mươi điểm, chưa bằng mười phân nhảy xa.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Đừng hỏi ai nhất môn này. Hỏi: <b>so với chính họ</b>, hôm nay hơn hay kém?' + C('diem', 'Xem') + '</p>',
      '<p>Mở bảng điểm trực tiếp, chọn hai người, theo khoảng cách sau từng môn. Biết trước ai mạnh môn nào thì sẽ thấy: có người dẫn 200 điểm mà vẫn lo, vì môn dở còn ở phía trước.</p>',
      '<p>Garland dẫn 314 điểm sau môn rào. Ba môn sau đó Neugebauer gỡ sạch: đĩa, sào, lao. Người xem một mình môn ném đĩa không hiểu vì sao người Đức trên khán đài <b>nhảy lên</b>. Người theo từ đầu thì hiểu.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Thử <b>ba môn</b> trong một buổi chiều: chạy 60 mét, nhảy xa tại chỗ, ném bóng. Ghi lại. Tháng sau làm lại.</p>',
      '<p>Với trẻ em, đây là cách học thể thao tốt: chạm vào nhiều thứ trước khi chọn một. Đứa trẻ chạy chậm có thể ném rất xa. Đứa ném dở có thể nhảy cao.</p>',
      '<p>Với người lớn, bí quyết là đừng tập cả mười. Chọn một môn chạy, một môn nhảy, một môn ném, mỗi tuần mỗi thứ một buổi. Ở Việt Nam, Nguyễn Linh Na có vàng bảy môn nữ ở hai kỳ SEA Games 31 và 32; muốn tập bài bản thì tìm <b>trung tâm huấn luyện điền kinh</b> của tỉnh.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Decathlon</b>: mười môn, nam.</li><li><b>Heptathlon</b>: bảy môn, nữ.</li><li><b>PB</b>: kỷ lục cá nhân.</li></ul>',
      '<ul><li><b>Combined events</b>: các nội dung phối hợp.</li><li><b>No height</b>: không qua được mức xà nào, 0 điểm.</li><li><b>Virtual lead</b>: dẫn điểm tạm tính ngay trong lúc chạy môn cuối.' + C('cuoi', 'Xem') + '</li></ul>',
      '<ul><li><b>Scoring tables</b>: bảng đổi thành tích ra điểm.</li><li><b>NM</b>: ba lần ném đều hỏng.</li><li><b>Götzis</b>: thị trấn ở Áo, nơi có giải phối hợp nổi tiếng mỗi cuối tháng 5.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'hieu-truong', name: 'Phụ huynh nhìn học bạ', icon: '📒', intro: 'Con tôi mười môn, không môn nào mười điểm. Tôi đang buồn thì đọc được bài này.', order: ['diem', 'luat', 'xem', 'ngay', 'cuoi', 'batdau', 'thuatngu'],
      notes: { diem: 'Mỗi môn chín điểm là vô địch thế giới. Tôi gấp học bạ lại, đi mua kem.', xem: 'So với chính nó tháng trước. Tôi hứa sẽ thử.' } },
    { id: 'y-ta', name: 'Người trực hai ca', icon: '🌙', intro: 'Ca đầu còn nói cười. Ca sau thì chỉ đếm giờ.', order: ['ngay', 'cuoi', 'luat', 'diem', 'xem', 'batdau', 'thuatngu'],
      notes: { ngay: 'Nguội đi rồi phải nóng lại. Đúng là lúc ba giờ sáng.', cuoi: 'Môn cuối không cần giỏi. Cần đi tới nơi.' } },
    { id: 'chu-quan', name: 'Chủ quán nhỏ', icon: '🍲', intro: 'Nấu, rửa, thu tiền, sửa ống nước. Tôi làm đủ, không cái nào nhất phố.', order: ['diem', 'xem', 'luat', 'cuoi', 'ngay', 'batdau', 'thuatngu'],
      notes: { diem: 'Tập cái còn lời, chứ không phải cái mình thích. Tôi đang nghĩ tới cuốn sổ nợ.', xem: 'Có ngày thua cả tám việc. Việc thứ chín cứu cả ngày.' } },
    { id: 'chuyen-gia', name: 'Chuyên gia một nghề', icon: '🔬', intro: 'Hai mươi năm tôi chỉ làm một việc. Tôi tới để cãi nhau.', order: ['xem', 'diem', 'luat', 'ngay', 'cuoi', 'batdau', 'thuatngu'],
      notes: { xem: 'Nhảy xa 7,62 mét. Đúng là không vào nổi chung kết môn riêng. Nhưng xong anh ta còn làm chín việc nữa.', diem: 'Được rồi. Có những bài toán mà người giỏi một thứ không giải được.' } },
    { id: 'ban-tre', name: 'Bạn trẻ chưa chọn nghề', icon: '🧭', intro: 'Ai cũng hỏi tôi giỏi nhất cái gì. Tôi không biết. Tôi thích nhiều thứ.', order: ['batdau', 'diem', 'ngay', 'luat', 'xem', 'cuoi', 'thuatngu'],
      notes: { batdau: 'Chạm vào nhiều thứ trước khi chọn. Hoặc chọn luôn việc chạm vào nhiều thứ.', ngay: 'Bắt đầu lại mười lần trong hai ngày. Vậy mà tôi sợ bắt đầu lại một lần.' } }
  ],
  close: { title: 'Lời kết: trở lại vòng chạy cuối', verb: 'xem', t: [
    '<p>Xem lại 1.500 mét ấy.' + C('cuoi', '▸ Hơn 20 điểm') + '</p>',
    '<p>Tối hôm đó, Neugebauer không về nhất đường chạy. Trong mười môn, anh có môn chưa tới 750 điểm. Nếu chấm từng việc một, ta có thể chỉ ra rất nhiều chỗ anh kém.</p>',
    '<p>Nhưng đời không chấm từng việc một. Nó <b>cộng lại</b>. Hôm nay bạn có thể đã hỏng việc thứ hai, dở việc thứ tư, thua cả tám việc đầu. Trời chưa tối. Việc thứ chín đang chờ, và biết đâu đó lại là <b>cú ném của đời mình</b>.' + C('duoi', '▸ Việc thứ chín') + '</p>'
  ], challenge: [
    '<p>Chạy lại biểu đồ. Khoảng cách lớn nhất là sau môn nào? Và mất mấy môn để gỡ hết?</p>',
    '<p>Tự làm "ba môn" trong nhà: gập bụng một phút, đứng một chân nhắm mắt, ném tất vào giỏ mười lần. Môn nào tập một tuần thì lên nhanh nhất?</p>',
    '<p>Viết ra mười việc bạn làm hôm qua, tự cho điểm từng việc. Cộng lại. Rồi nhìn: việc nào chỉ cần cố thêm chút là được thêm nhiều nhất?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đổi môn thì phải <b>khởi động lại</b>, kể cả khi vừa mới xong môn trước.</li><li>Ném lao, đẩy tạ, ném đĩa: không ai được đứng trong sân ném. Chỉ nhặt khi mọi người đã dừng.</li><li>Nhảy sào, nhảy cao kiểu lưng: chỉ tập khi có đệm đúng chuẩn và có thầy.</li><li>Trẻ em chưa cần đủ mười môn. Ba, bốn môn nhẹ, dụng cụ nhẹ là vừa.</li><li>Nghỉ ít nhất vài ngày sau một buổi tập nặng nhiều môn. Đau nhói khớp là dấu hiệu dừng.</li></ul>',
  next: [
    ['Ném lao', 'Môn thứ chín, môn đã đổi mọi thứ ở Tokyo.'],
    ['Nhảy sào', 'Môn khó học nhất trong mười môn.'],
    ['Năm môn phối hợp hiện đại', 'Cũng nhiều môn một người, nhưng có kiếm và súng.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Tính thử: 64,34 mét ra 803 điểm', '<div class="calc">Công thức ném lao nam: 10,14 × (mét − 7)<sup>1,08</sup><br>10,14 × 57,34<sup>1,08</sup> ≈ 803 điểm<br>Với kỷ lục cũ 58,99 m: 723 điểm<br>Hơn 80 điểm</div><p>Chung cuộc anh hơn người thứ hai 20 điểm. Không có cú ném ấy, anh về nhì.</p>']
  ],
  xem: [
    ['Số liệu: Neugebauer và Garland, từng môn', '<table class="mini"><tr><th></th><th>Neugebauer</th><th>Garland</th></tr><tr><td>100 m</td><td>10,80</td><td>10,51</td></tr><tr><td>Nhảy xa</td><td>7,62</td><td>7,92</td></tr><tr><td>Đẩy tạ</td><td>16,70</td><td>17,02</td></tr><tr><td>Nhảy cao</td><td>1,99</td><td>2,11</td></tr><tr><td>400 m</td><td>48,27</td><td>48,73</td></tr><tr><td>110 m rào</td><td>14,80</td><td>14,30</td></tr><tr><td>Ném đĩa</td><td>56,15</td><td>48,06</td></tr><tr><td>Nhảy sào</td><td>5,10</td><td>4,80</td></tr><tr><td>Ném lao</td><td>64,34</td><td>59,78</td></tr><tr><td>Tổng, sau 1.500 m</td><td>8.804</td><td>8.703</td></tr></table>']
  ],
  luat: [
    ['Tranh luận: vì sao nữ chỉ bảy môn?', '<p class="debate"><b>Nên lên mười:</b> phụ nữ đã thi đủ mười môn ở vài giải, đã có kỷ lục được công nhận. Giữ bảy là giữ một suy nghĩ cũ. <b>Nên giữ bảy:</b> bảy môn nữ có lịch sử và ngôi sao riêng. Anna Hall của Mỹ vô địch ở Tokyo 2025 với 6.888 điểm. Đổi sang mười môn là xóa bảng so sánh của mấy chục năm.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Đức, Mỹ, Pháp, Na Uy, Estonia, Canada, Anh, Bỉ, Hà Lan</b>. Nước Estonia nhỏ bé mà có nhà vô địch Olympic 2000 và vô địch châu Âu 2024.</p>',
    '<p>Mười môn có ở Olympic từ Stockholm 1912, bảy môn nữ từ Los Angeles 1984. Los Angeles 2028 là lần bảy môn trở về nơi bắt đầu.</p>',
    '<p>Ở Việt Nam, bảy môn phối hợp nữ là thế mạnh, với hai tấm vàng SEA Games liền của Nguyễn Linh Na, còn mười môn nam thì ít người theo hơn. Cả hai đều có trong giải điền kinh vô địch quốc gia hằng năm.</p>'
  ],
  events: [
    ['Hypo Meeting', 'mỗi năm, khoảng cuối tháng 5', 'Götzis, Áo', 'kênh của ban tổ chức trên mạng'],
    ['Giải vô địch thế giới điền kinh', '11–19/9/2027', 'Bắc Kinh, Trung Quốc', 'đài có bản quyền; giờ gần Việt Nam'],
    ['Olympic 2028, mười môn nam', '16–17/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam'],
    ['Olympic 2028, bảy môn nữ', '21–22/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
