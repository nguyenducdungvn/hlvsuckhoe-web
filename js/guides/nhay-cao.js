/* Nội dung bài "Nhảy cao cho người mới: chàng trai quay lưng lại" – khung ở js/guide.js, minh họa ở stage-nhay-cao.js
   Viết 22/12/2026. Kỷ lục và luật theo World Athletics, tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nhay-cao-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người nhảy ngược', t: [
    '<p>Mexico, 20/10/1968, chung kết nhảy cao Olympic. Ai cũng qua xà bằng bụng. Riêng một sinh viên Mỹ cao gầy, đi hai chiếc giày khác màu, chạy vòng vòng rồi <b>quay lưng lại</b>, ngã ngửa qua xà. Khán đài cười. Rồi thôi cười.' + C('lung', 'Xem kiểu nhảy ấy') + '</p>',
    '<p>Dick Fosbury không hỏng lần nào tới 2,22 mét. Ở mức 2,24, anh qua ở lần thử cuối cùng và lấy huy chương vàng. Vài năm sau, gần như cả thế giới nhảy theo anh.' + C('lung', 'Lưng qua xà') + C('up', 'Kiểu cũ: úp bụng') + '</p>',
    '<p>Anh nghĩ ra nó năm mười sáu tuổi, vì học kiểu của mọi người mãi không được. Bài này cho bạn thử cùng một cú giậm với ba kiểu qua xà, và xem kiểu của cậu học trò kém ấy hơn ở đâu.' + C('cat', 'Kiểu xưa nhất') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một giây nằm trên không', t: [
    '<p>Người nhảy cao chạy tới nhẹ như đang nghĩ chuyện khác. Rồi một chân đóng xuống, và họ nằm ngang trên không, <b>lưng cong như cây cầu</b>, cách mặt đất hơn hai mét.' + C('lung', 'Cây cầu') + '</p>',
    '<p>Không có dụng cụ gì đỡ. Không sào, không lấy đà dài. Chỉ có một chân. Trong mọi môn trên sân, đây là môn đo thẳng nhất câu hỏi: con người nhảy cao được bao nhiêu?</p>',
    '<p>Và là môn mà <b>ai cũng kết thúc bằng thất bại</b>. Người vô địch cũng nhảy cho tới khi hỏng ba lần. Khác nhau ở chỗ hỏng ở mức nào.' + C('roi', 'Lần cuối của mọi người') + '</p>'
  ] },
  blocks: {
    kieu: { title: 'Ba kiểu, một cú giậm', t: [
      '<ul><li><b>Cắt kéo</b>: ngồi thẳng, từng chân qua.' + C('cat', 'Cắt kéo') + '</li><li><b>Úp bụng</b>: lăn sấp qua xà.' + C('up', 'Úp bụng') + '</li><li><b>Lưng qua xà</b>: kiểu Fosbury.' + C('lung', 'Lưng') + '</li></ul>',
      '<p>Trong hình, chấm xanh là <b>trọng tâm</b>, điểm giữa của toàn bộ sức nặng cơ thể. Cả ba kiểu đưa nó lên cùng một độ cao. Xà thì mỗi kiểu qua được một mức, vì thân người xếp quanh chấm ấy khác nhau.' + C('cat', 'Thấp nhất') + C('lung', 'Cao nhất') + '</p>',
      '<p>Cong lưng thì đầu và chân thõng xuống hai bên, nên trọng tâm nằm <b>ngoài cơ thể</b>, bên dưới lưng. Người bay qua trên xà, trọng tâm có thể lướt qua dưới xà. Giống cái vòng tay: tâm của nó là khoảng không.' + C('lung', 'Nhìn chấm xanh') + '</p>'
    ] },
    da: { title: 'Vì sao chạy vòng', t: [
      '<p>Đà chừng mười bước: đoạn đầu thẳng, đoạn sau <b>cong như chữ J</b>. Chạy cong thì người nghiêng vào trong.' + C('da', 'Nhìn từ trên') + '</p>',
      '<p>Lúc giậm, thân bật từ nghiêng sang thẳng đứng. Cú bật ấy tạo sẵn độ xoay để lưng nằm ngang ra khi lên tới đỉnh. Nhảy lên rồi mới tìm cách xoay thì không kịp.' + C('lung', 'Độ xoay có sẵn') + '</p>',
      '<p>Chân giậm là chân <b>xa xà</b>. Nó đặt xuống trước thân người, gần như thẳng, đổi một phần tốc độ chạy thành tốc độ đi lên. Đà nhanh hơn thì tốt, tới khi cái chân ấy khuỵu.' + C('haichan', 'Chỉ một chân') + '</p>'
    ] },
    luat: { title: 'Luật: một chân, ba lần', t: [
      '<ul><li>Giậm bằng <b>một chân</b>.' + C('haichan', 'Hai chân là hỏng') + '</li><li>Xà rơi là hỏng. Rung mà không rơi thì được.' + C('roi', 'Xà rơi') + '</li><li>Hỏng ba lần liền thì dừng.</li></ul>',
      '<p>Bằng mức nhau thì xét ai hỏng <b>ít hơn ở mức đó</b>, rồi ít hơn trong cả cuộc thi. Vẫn bằng nhau ở hạng nhất thì có thể nhảy phân định, hoặc cùng nhận hạng nhất.' + C('tokyo', 'Tokyo') + C('paris', 'Paris') + '</p>',
      '<p>Được bỏ mức. Hỏng một lần ở 2,30 rồi xin nhảy thẳng 2,33 thì ở mức mới chỉ còn hai lần. Vì là ba lần hỏng <b>liền nhau</b>, bất kể ở mức nào.</p>'
    ] },
    kyluc: { title: 'Cao tới đâu', t: [
      '<table class="mini"><tr><th></th><th>Thế giới</th><th>Việt Nam</th></tr><tr><td>Nam</td><td>2,45 m</td><td>2,25 m</td></tr><tr><td>Nữ</td><td>2,10 m</td><td>1,94 m</td></tr></table><p>Kỷ lục Việt Nam: Nguyễn Duy Bằng (2004) và Bùi Thị Nhung (2005), hơn hai mươi năm chưa ai vượt.</p>',
      '<p>2,45 mét của Javier Sotomayor, Cuba, có từ 27/7/1993. Khung thành bóng đá cao 2,44. Kỷ lục nữ thì mới: Yaroslava Mahuchikh, Ukraina, 2,10 mét, tháng 7/2024.</p>',
      '<p>2,25 mét của Nguyễn Duy Bằng năm 2004 đúng bằng mức thắng Á vận hội 2026. Còn SEA Games 33, Bùi Thị Kim Anh giành vàng nữ với 1,86 mét, qua ở lần thử thứ ba.</p>'
    ] },
    hoa: { title: 'Hai lần hòa, hai cách kết', t: [
      '<p>Tokyo 2021: Barshim và Tamberi bằng nhau tuyệt đối. Barshim hỏi trọng tài: <b>“Hai huy chương vàng được không?”</b> Được. Họ ôm nhau.' + C('tokyo', 'Bảng nhảy') + '</p>',
      '<p>Paris 2024: Hamish Kerr và Shelby McEwen cũng hòa ở 2,36. Lần này họ chọn <b>nhảy tiếp</b>. Hỏng, hạ xà, hỏng, hạ xà. Kerr thắng ở 2,34.' + C('paris', 'Nhảy phân định') + '</p>',
      '<p>Lựa chọn dừng có trong luật từ năm 2009. Trước đó hòa ở hạng nhất thì phải nhảy tiếp. Nhiều người yêu Tokyo, nhiều người thích Paris. Hai cách đều đúng luật.' + C('tokyo', 'Tokyo') + C('paris', 'Paris') + '</p>'
    ] },
    thu: { title: 'Muốn thử: cắt kéo trước', t: [
      '<p>Bắt đầu bằng <b>cắt kéo</b>, xà là sợi dây thun cao ngang đùi. Chạy chéo năm bước, giậm chân xa, đá từng chân qua, đáp bằng chân.' + C('cat', 'Cắt kéo') + '</p>',
      '<ul><li>Kiểu lưng chỉ tập khi có <b>đệm dày</b>. Không tập trên cát, trên cỏ hay đệm mỏng.</li><li>Tập nằm ngửa nâng hông làm cây cầu.</li><li>Tập đứng quay lưng, bật ngả lên đệm trước khi có đà.</li></ul>' + C('lung', 'Đáp bằng lưng trên'),
      '<p>Trước Fosbury, chỗ rơi thường là cát hay mùn cưa, ngã ngửa xuống đó là gãy cổ. Kiểu của ông chỉ sống được vì đúng lúc ấy các trường ở Mỹ bắt đầu có đệm xốp. Phát minh nào cũng cần chỗ rơi êm.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Xà</b>: thanh ngang dài 4 m, gác hờ trên hai giá.</li><li><b>Chân giậm</b>: chân bật lên.</li></ul>',
      '<ul><li><b>O, X, gạch ngang</b>: qua, hỏng, bỏ mức.</li><li><b>Fosbury flop</b>: kiểu lưng qua xà.</li></ul>',
      '<ul><li><b>Trọng tâm</b>: điểm cân bằng của cơ thể, dời theo tư thế.</li><li><b>Nhảy phân định</b> (jump-off): mỗi người một lần ở mỗi mức cho tới khi có người thắng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem lần đầu', icon: '📺', intro: 'Rung thế kia mà xà không rơi à?', order: ['kieu', 'luat', 'hoa', 'kyluc', 'da', 'thu', 'thuatngu'],
      notes: { luat: 'Có người nằm trên đệm nhìn xà rung, chắp tay khấn. Khấn được, giữ xà thì không.', kieu: 'Nhìn gót chân. Hông ai cũng qua, gót mới là chuyện.' } },
    { id: 'hoc-sinh', name: 'Học sinh thấp nhất lớp', icon: '🎒', intro: 'Em cao mét rưỡi. Thầy đừng bắt em nhảy cao.', order: ['thu', 'kieu', 'da', 'luat', 'kyluc', 'hoa', 'thuatngu'],
      notes: { thu: 'Lấy mức nhảy trừ đi chiều cao. Tính vậy có khi em nhất lớp.', kieu: 'Stefan Holm cao 1,81 mà nhảy 2,40, vô địch Olympic 2004. Hơn đầu mình 59 xăng-ti-mét.' } },
    { id: 'vdv', name: 'Vận động viên', icon: '🎽', intro: 'Tôi sống giữa hai lần thử. Lúc nhảy thì nhanh lắm.', order: ['da', 'kieu', 'luat', 'hoa', 'kyluc', 'thu', 'thuatngu'],
      notes: { da: 'Tôi đếm nhịp, không nhìn xà. Bước cuối phải nhanh hơn bước áp cuối.', hoa: 'Muốn chia vàng thì phải tin người kia cũng xứng đáng như mình. Khó hơn 2,37 đấy.' } },
    { id: 'sang-che', name: 'Người thích sáng chế', icon: '💡', intro: 'Tôi tới đây vì Fosbury, không vì nhảy cao.', order: ['kieu', 'thu', 'da', 'kyluc', 'hoa', 'luat', 'thuatngu'],
      notes: { kieu: 'Anh ấy không tìm kiểu mới. Anh ấy tìm cách bớt thua, mỗi tuần sửa một chút.', thu: 'Cùng lúc ấy ở Canada, Debbie Brill cũng tự nghĩ ra kiểu gần giống. Ý tưởng chín thì rụng nhiều chỗ.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Cho tôi khối lượng, cho tôi một chân.', order: ['kieu', 'da', 'kyluc', 'luat', 'hoa', 'thu', 'thuatngu'],
      notes: { kieu: 'Đường bay của trọng tâm định đoạt ngay lúc rời đất. Trên không chỉ còn việc xếp hành lý.', da: 'Đà cong là cách mua độ xoay bằng tiền tốc độ. Giá rất hời.' } }
  ],
  close: { title: 'Lời kết: trở lại Mexico', verb: 'xem', t: [
    '<p>Fosbury học kỹ sư xây dựng. Sau Olympic ông về trường học tiếp, rồi sống bằng nghề ấy ở một thị trấn nhỏ. Kiểu nhảy thì ở lại, mang tên ông.' + C('lung', '▸ Xem lại kiểu Fosbury') + '</p>',
    '<p>Cho ba kiểu nhảy cùng một lần nữa. Cùng cái chân ấy, cùng cú giậm ấy.' + C('cat', '▸ Cắt kéo') + C('up', '▸ Úp bụng') + C('lung', '▸ Lưng') + '</p>',
    '<p>Báo chí hồi ấy tả ông như con cá giãy trên thuyền. Ông thấy hay, và để nguyên tên “flop”. Người ta cười một cách làm mới thường chỉ trong khoảng thời gian nó chưa thắng.' + C('lung', '▸ 1968') + '</p>'
  ], challenge: [
    '<p>Lấy một miếng bìa cắt hình trăng khuyết, thử đặt thăng bằng trên đầu ngón tay. Điểm cân bằng nằm ở đâu? Có nằm trên miếng bìa không?</p>',
    '<p>Đo mức bạn nhảy qua bằng cắt kéo, trừ đi chiều cao cơ thể. So với bạn bè bằng con số ấy.</p>',
    '<p>Che kết quả một chung kết nhảy cao, chỉ nhìn bảng O và X. Tự xếp hạng khi có người bằng mức nhau.</p>'
  ] },
  warn: '<p><b>Trước khi nhảy</b></p><ul><li>Kiểu lưng qua xà: chỉ khi có <b>đệm nhảy cao đúng loại</b> và người hướng dẫn.</li><li>Đáp bằng lưng trên và vai, cằm gập vào ngực, không đáp bằng gáy.</li><li>Khởi động cổ chân, gân gót kỹ. Đau gân dưới xương bánh chè là dấu hiệu giậm quá nhiều.</li><li>Rơi đập gáy, tê tay chân: nằm yên, giữ cổ, gọi 115.</li></ul>',
  next: [
    ['Nhảy sào', 'Cũng qua xà, có thêm cây sào năm mét.'],
    ['Nhảy xa', 'Cùng cú giậm, đổi hướng.'],
    ['Cầu lông', 'Người Việt nhảy cao nhiều nhất là ở sân này.']
  ]
};
window.GUIDE.deep = {
  kieu: [
    ['Cơ chế: vì sao trọng tâm nằm ngoài người', '<p>Trọng tâm là trung bình vị trí của mọi phần cơ thể, tính theo sức nặng. Đứng thẳng, nó ở quanh rốn. Gập hay ưỡn người thành hình cung, trung bình ấy rơi vào khoảng trống phía trong cung.</p><div class="calc">Hình người trong bài chia thành 11 điểm có sức nặng riêng.<br>Cùng cho trọng tâm lên 2,20 m, máy dò tư thế để qua xà cao nhất:<br>cắt kéo 1,92 m · úp bụng 2,18 m · lưng 2,25 m.</div><p>Đây là mô hình phẳng, giản lược. Ngoài đời úp bụng và lưng qua xà gần nhau hơn: năm 1978 vẫn có người lập kỷ lục thế giới bằng kiểu úp bụng, Vladimir Yashchenko.</p>'],
    ['Lịch sử: các kiểu nối nhau', '<table class="mini"><tr><th>Kiểu</th><th>Mốc</th></tr><tr><td>Cắt kéo và biến thể</td><td>1,97 m, Sweeney, 1895</td></tr><tr><td>Lăn nghiêng</td><td>2,01 m, Horine, 1912</td></tr><tr><td>Úp bụng</td><td>2,13 m, Dumas, 1956; 2,28 m, Brumel, 1963</td></tr><tr><td>Lưng qua xà</td><td>vàng Olympic 1968; kỷ lục nay 2,45 m</td></tr></table>']
  ],
  da: [
    ['Cơ chế: một mét ấy cần bao nhiêu tốc độ', '<div class="calc">Trọng tâm lúc rời đất khoảng 1,3 – 1,4 m với người cao.<br>Muốn lên 2,40 m phải nâng thêm khoảng 1,0 m.<br>v = √(2 × 9,81 × 1,0) ≈ 4,4 m/s theo phương thẳng đứng.</div><p>Bật tại chỗ, người khỏe chỉ được chừng 3 – 3,5 m/s. Phần thêm là nhờ đà chạy, đổi hướng qua cái chân giậm trong chưa tới hai phần mười giây.</p>']
  ],
  hoa: [
    ['Tranh luận: có nên cho chia vàng?', '<p class="debate"><b>Phía ủng hộ:</b> hai người đã bằng nhau trên mọi tiêu chí của luật; bắt nhảy tới khi kiệt sức chỉ đo ai mệt chậm hơn. <b>Phía phản đối:</b> thi đấu là để có người thắng; và nếu dừng được thì hai người thân nhau có thể thỏa thuận. Paris cho thấy cả hai lựa chọn đều có người xem.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất gần đây: nam <b>New Zealand, Hàn Quốc, Qatar, Ý</b>; nữ <b>Ukraina, Úc</b>. Ở <b>Việt Nam</b>, nhảy cao có trong chương trình thể dục, và từng là niềm tự hào ở Đông Nam Á thời Nguyễn Duy Bằng, Bùi Thị Nhung.</p>',
    '<p>Châu Âu có những giải <b>chỉ có nhảy cao</b>, nhạc bật theo từng người chạy đà, khán giả ngồi sát đệm. Xem trên mạng cũng thấy không khí. Ở giải lớn, chọn xem từ lúc còn khoảng năm người.</p>',
    '<p>SEA Games 33, Bùi Thị Kim Anh qua 1,86 mét ở lần thử thứ ba, sau hai lần làm rơi xà. Kỷ lục quốc gia cao hơn thế tám xăng-ti-mét và đã đứng hơn hai mươi năm. Người ta đợi cô, hoặc đợi em học sinh nào đang đá chân qua sợi dây thun.</p>'
  ],
  events: [
    ['Diamond League', 'tháng 5 – 8/2027', 'nhiều thành phố', 'YouTube chính thức có đoạn hay; đài có bản quyền'],
    ['Vô địch thế giới', '11–19/9/2027', 'Bắc Kinh, giờ gần giống Việt Nam', 'đài có bản quyền; kênh YouTube “World Athletics”'],
    ['SEA Games 34', '18–29/9/2027', 'Malaysia', 'đài có bản quyền tại Việt Nam'],
    ['Vô địch quốc gia', 'thường nửa cuối năm', 'Việt Nam', 'đến sân, ngồi khán đài cạnh đệm nhảy'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
