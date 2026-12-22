/* Nội dung bài "Marathon các cự ly cho người mới: dưới hai giờ" – khung ở js/guide.js, minh họa ở stage-marathon-cac-cu-ly.js
   Viết 22/12/2026. Kỷ lục theo World Athletics tính tới tháng 12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'marathon-cac-cu-ly-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một giờ, năm mươi chín phút', t: [
    '<p>London, ngày 26/4/2026. Sabastian Sawe của Kenya chạy hết 42,195 km trong <b>1 giờ 59 phút 30 giây</b>. Lần đầu tiên có người chạy marathon dưới hai giờ trong một cuộc đua thật, có đối thủ, có đủ luật.</p><p>Suốt mấy chục năm, nhiều người tin chuyện đó sẽ không xảy ra trong đời mình.' + C('sawe', 'Xem anh ấy chạy') + '</p>',
    '<p>Nửa đầu 1:00:29. Nửa sau <b>59:01</b>. Càng chạy càng nhanh. Đoạn từ cây số 35 tới 40, chỗ mà người khác đi bộ, anh chạy mất 13 phút 42 giây. Người về nhì, Yomif Kejelcha, cũng dưới hai giờ: 1:59:41.' + C('sawe', 'Nửa sau nhanh hơn') + '</p>',
    '<p>Còn bạn và tôi, nếu xuất phát hơi quá tay, sẽ gặp một thứ ở khoảng cây số 30 – 35 mà dân chạy gọi là <b>bức tường</b>. Vì sao Sawe không gặp nó? Bài này bàn về tiêu sức, từ 5 km tới 100 km.' + C('nhanh', 'Gặp bức tường') + C('deu', 'Không gặp') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: thi cùng nhà vô địch', t: [
    '<p>Không ai được đá chung kết World Cup cùng Messi. Nhưng ở marathon, bạn chạy <b>cùng con đường, cùng buổi sáng</b> với kỷ lục gia. Chỉ là họ tắm xong rồi thì bạn mới tới nửa đường.' + C('k42', 'Đường 42 km') + '</p>',
    '<p>Hãy ra đứng ở cây số 38 của một giải bất kỳ. Người đi tập tễnh, người khóc, người lạ khoác vai người lạ. Những người về cuối chạy lâu gấp ba nhà vô địch, và chẳng ai trong số họ có tiền thưởng.' + C('cham', 'Chạy nhẹ đầu') + '</p>',
    '<p>Marathon là môn của sự <b>kiềm chế</b>. Mười cây số đầu mà thấy khỏe thì phải biết đó là lời nói dối. Vẻ đẹp nằm ở chỗ tin vào một kế hoạch lập ra từ lúc tỉnh táo.' + C('deu', 'Chạy đều') + '</p>'
  ] },
  blocks: {
    culy: { title: 'Năm cự ly ngoài đường', t: [
      '<ul><li><b>5 km</b>: khởi đầu cho mọi người.' + C('k5', 'Xem') + '</li><li><b>10 km</b>: đã phải biết giữ sức.' + C('k10', 'Xem') + '</li><li><b>Bán marathon 21,1 km</b>.' + C('k21', 'Xem') + '</li><li><b>Marathon 42,195 km</b>.' + C('k42', 'Xem') + '</li><li><b>Siêu dài</b>: 50, 100 km và hơn nữa.' + C('k100', 'Xem') + '</li></ul>',
      '<p>Chỉ một cự ly là marathon: 42,195 km. “Marathon 5 km” nghe vui tai nhưng sai. Nhiều người chạy cả đời ở 10 và 21 km, và đó là lựa chọn rất khôn ngoan: tập ít hơn, chấn thương ít hơn, vẫn đủ vui.' + C('k21', '21 km') + '</p>',
      '<p>Kỷ lục 100 km là 6:05:35 của Aleksandr Sorokin, tức mỗi cây số khoảng 3 phút 39 giây, lặp lại một trăm lần. Trong 24 giờ ông chạy được 319,6 km, xa hơn Hà Nội – Vinh.' + C('k100', '100 km') + '</p>'
    ] },
    tuong: { title: 'Bức tường', t: [
      '<p>Cơ bắp chạy bằng <b>đường dự trữ</b>. Kho ấy đủ cho khoảng 30 cây số. Hết kho, chân nặng như chì, đầu óc lờ mờ, tốc độ rơi. Đó là bức tường.' + C('nhanh', 'Xem kho cạn') + '</p>',
      '<p>Có ba cách tránh: chạy <b>chậm lại từ đầu</b>, ăn thêm <b>dọc đường</b>, và tập để cơ thể dùng mỡ nhiều hơn. Cách đầu miễn phí mà ít người làm.' + C('cham', 'Chậm lại từ đầu') + C('gel', 'Ăn gel dọc đường') + '</p>',
      '<p>Càng nhanh thì càng đốt nhiều đường thay vì mỡ. Nhanh hơn 5% có thể làm kho cạn sớm mười cây số. Người ưu tú nay nạp 90 – 120 gam đường mỗi giờ, thứ mà dạ dày phải tập mới chịu được.' + C('gel', 'Bật và tắt gel') + '</p>'
    ] },
    nhipdo: { title: 'Chia sức', t: [
      '<p>Ba cách chạy, cùng một người:</p><ul><li><b>Lao nhanh</b> rồi tắt.' + C('nhanh', 'Xem') + '</li><li><b>Đều</b>.' + C('deu', 'Xem') + '</li><li><b>Nhẹ đầu, nhanh cuối</b>.' + C('cham', 'Xem') + '</li></ul><p>Cự ly càng dài, cách đầu tiên càng đắt.</p>',
      '<p>Mẹo đơn giản: chia đường làm ba. Phần một chạy bằng <b>đầu</b>, phần hai bằng <b>chân</b>, phần ba bằng <b>tim</b>. Nếu ở cây số 5 bạn thấy mình đang vượt nhiều người, bạn đang chạy sai.' + C('deu', 'Chạy đều') + '</p>',
      '<p>Kipchoge chạy dưới hai giờ năm 2019 ở Vienna, nhưng có xe dẫn, có đội thỏ thay nhau chắn gió, nên không tính kỷ lục. Điều London 2026 chứng minh là làm được trong một cuộc đua mở, và làm bằng cách chạy nửa sau nhanh hơn.' + C('sawe', 'Đường chạy của Sawe') + '</p>'
    ] },
    tap: { title: 'Muốn chạy giải đầu tiên', t: [
      '<ul><li>Từ chưa chạy tới <b>5 km</b>: khoảng 8 tuần.</li><li>Từ 5 tới <b>10 km</b>: thêm 8 tuần.</li><li>Tới <b>21 km</b>: thêm 3 – 4 tháng.</li><li>Tới <b>42 km</b>: nên có ít nhất một năm chạy đều đặn.</li></ul><p>Đi bộ xen kẽ là được. Không ai lấy lại huy chương của bạn.' + C('k5', 'Bắt đầu từ 5 km') + '</p>',
      '<p>Phần lớn các buổi phải <b>nhẹ</b>, nói chuyện được. Mỗi tuần một buổi dài, một buổi nhanh. Ba tuần tăng, một tuần giảm. Hai tuần trước giải marathon thì bớt dần: tập thêm lúc đó chỉ làm mệt.' + C('k10', '10 km') + '</p>',
      '<p>Quy tắc “tăng 10% mỗi tuần” dễ nhớ nhưng bằng chứng yếu. Dữ liệu mới gợi ý thứ nguy hiểm hơn là <b>một buổi dài đột ngột</b> so với các buổi trong tháng trước. Nói cách khác, đừng để buổi dài tuần này gấp rưỡi buổi dài tuần trước.</p>'
    ] },
    nuoc: { title: 'Nước, nóng, và dạ dày', t: [
      '<p>Uống khi <b>khát</b>, từng ngụm. Uống quá ít thì kiệt sức, uống quá nhiều thì loãng máu, nguy hiểm hơn. Trời nóng thì chạy chậm lại, đừng cố giữ giờ đã đặt.</p><p>Đừng thử món gì lần đầu vào ngày thi.' + C('gel', 'Ăn dọc đường') + '</p>',
      '<p>Dấu hiệu uống quá nhiều: tăng cân sau khi chạy, nhức đầu, buồn nôn, tay sưng, lú lẫn. Người chạy chậm, dáng nhỏ, dừng ở mọi trạm nước là người dễ gặp nhất. Giải chạy ở Việt Nam thường xuất phát 3 – 5 giờ sáng cũng vì nóng.</p>',
      '<p>Ở Boston 2002, đo máu 488 người thì 13% bị hạ natri (Almond, NEJM 2005). Nhiệt độ thuận lợi nhất cho marathon với đa số người vào khoảng 5 – 12 °C. Chạy 28 °C ẩm ở TP.HCM mà chậm hơn mười phần trăm thì không phải bạn yếu.' + C('cham', 'Kế hoạch ngày nóng') + '</p>'
    ] },
    xem: { title: 'Xem marathon trên truyền hình', t: [
      '<p>Hai tiếng xem người ta chạy, có gì hay? Hãy nhìn <b>nhóm dẫn đầu nhỏ dần</b>: mười người, bảy, bốn, hai. Mỗi lần có người rơi là một câu chuyện.' + C('sawe', 'Lần chạy ấy') + '</p>',
      '<p>Xem ai chạy đầu gió, ai núp sau. Xem khuôn mặt ở trạm nước: người đuối thường bỏ lỡ chai. Từ cây số 35, đổi sang nhìn vai: vai nhô lên là sắp tụt.</p>',
      '<p>Giày đế dày có tấm carbon ra đời khoảng 2017 đổi cả môn này. Phép đo cho thấy tiết kiệm khoảng 4% năng lượng, tùy người. Từ đó kỷ lục rơi liên tục. Người ta đặt giới hạn đế 40 mm, và câu hỏi “bao nhiêu là của người, bao nhiêu là của giày” vẫn còn.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>FM, HM</b>: marathon, bán marathon.</li><li><b>Bib</b>: số đeo trước ngực, có chip đo giờ.</li><li><b>Pace</b>: phút cho mỗi cây số.</li><li><b>COT</b>: giờ đóng đường, tới đó chưa xong thì phải lên xe.</li></ul>',
      '<ul><li><b>Pacer</b>: người dẫn tốc, cầm bóng bay ghi giờ đích.</li><li><b>Long run</b>: buổi chạy dài trong tuần.</li><li><b>Taper</b>: giảm tập trước giải.</li><li><b>Bonk</b>: đụng tường.' + C('nhanh', 'Xem') + '</li></ul>',
      '<ul><li><b>Negative split</b>: nửa sau nhanh hơn.' + C('sawe', 'Xem') + '</li><li><b>Running economy</b>: lượng oxy tốn cho mỗi cây số.</li><li><b>BQ</b>: đạt chuẩn dự Boston.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người vừa đăng ký giải', icon: '📝', intro: 'Tôi lỡ bấm nút đăng ký 21 km lúc nửa đêm. Giờ sao?', order: ['tap', 'culy', 'nhipdo', 'nuoc', 'tuong', 'xem', 'thuatngu'],
      notes: { tap: 'Đổi sang 10 km không ai cười. Nhiều giải cho đổi cự ly trước vài tuần.', nhipdo: 'Đứng ở cuối đoàn lúc xuất phát. Khỏi bị cuốn, và suốt đường toàn được vượt người khác.' } },
    { id: 'khan-gia', name: 'Người đứng bên đường', icon: '👏', intro: 'Tôi ra cổ vũ em gái. Đợi ba tiếng, thấy nó được sáu giây.', order: ['xem', 'tuong', 'culy', 'nhipdo', 'nuoc', 'tap', 'thuatngu'],
      notes: { xem: 'Đứng ở cây số 32 – 38, đừng đứng ở đích. Ở đó người ta cần nghe tên mình nhất.', tuong: 'Đừng hô “sắp tới rồi”. Hãy hô “trông khỏe lắm”, dù không đúng.' } },
    { id: 'kinh-nghiem', name: 'Người chạy lâu năm', icon: '🎽', intro: 'Mười bốn lần marathon. Mười hai lần xuất phát quá nhanh.', order: ['nhipdo', 'tuong', 'nuoc', 'tap', 'culy', 'xem', 'thuatngu'],
      notes: { nhipdo: 'Cây số đầu tiên phải thấy chán. Không chán là sai.', nuoc: 'Gel tôi ăn trước khi thấy cần. Khi thấy cần thì đã trễ nửa tiếng.' } },
    { id: 'bac-si', name: 'Bác sĩ trạm cuối', icon: '🩺', intro: 'Tôi đứng sau vạch đích, nhìn chân và nhìn mắt.', order: ['nuoc', 'tap', 'tuong', 'nhipdo', 'culy', 'xem', 'thuatngu'],
      notes: { nuoc: 'Người lú lẫn mà đo thấy tăng cân thì tuyệt đối không cho uống thêm nước.', tap: 'Đi khám trước khi tập, không phải sáng hôm thi. Nói thật về cơn đau ngực tháng trước.' } },
    { id: 'thong-ke', name: 'Người nghiện số', icon: '📈', intro: 'Tôi có biểu đồ nhịp tim của chín trăm buổi chạy. Vợ tôi lo.', order: ['tuong', 'nhipdo', 'culy', 'xem', 'tap', 'nuoc', 'thuatngu'],
      notes: { tuong: 'Trong dữ liệu các giải lớn, tốc độ trung bình của đám đông gãy ở khoảng cây số 30. Gần như giải nào cũng vậy.', culy: 'Lấy giờ 10 km, nhân khoảng 4,6 – 4,8 là đoán được giờ marathon, nếu tập đủ buổi dài.' } }
  ],
  close: { title: 'Lời kết: trở lại London', verb: 'chạy', t: [
    '<p>Khi Sawe về đích, đồng hồ đọc 1:59:30. Phía sau anh, trên cùng con đường, còn hơn năm mươi nghìn người, nhiều người trong số họ sẽ chạy thêm bốn tiếng nữa.' + C('sawe', '▸ Xem lại') + '</p>',
    '<p>Xem lại đường tốc độ của anh, rồi xem đường của người lao nhanh lúc đầu. Hai đường cắt nhau ở đâu?' + C('sawe', '▸ Sawe') + C('nhanh', '▸ Người lao nhanh') + '</p>',
    '<p>Vì sao Sawe không gặp bức tường? Anh cũng có một kho đường như bạn. Anh nạp thêm suốt dọc đường, đốt tiết kiệm nhờ bao năm tập, và quan trọng nhất: nửa đầu anh <b>chưa tiêu hết</b>. Phần cuối cùng ấy, ai cũng học được.' + C('cham', '▸ Nhẹ đầu, nhanh cuối') + '</p>'
  ], challenge: [
    '<p>Ra đường chạy đúng 2 phút 50 giây cho mỗi cây số, tốc độ của Sawe. Giữ được bao nhiêu mét?</p>',
    '<p>Chạy 5 km với mục tiêu cây số cuối là cây số nhanh nhất. Khó hơn bạn tưởng.</p>',
    '<p>Tải kết quả một giải, tính tỉ lệ nửa sau trên nửa đầu của mọi người. Bao nhiêu phần trăm chạy được nửa sau nhanh hơn?</p>'
  ] },
  warn: '<p><b>Đường dài và trái tim</b></p><ul><li>Đột tử khi chạy hiếm: khoảng 1 trên 100.000 người chạy marathon bị ngừng tim, ít hơn ở 21 km (Kim, NEJM 2012). Hiếm không phải là không có: đau ngực, từng ngất, nhà có người đột tử trẻ thì khám trước.</li><li>Đang sốt, vừa ốm dậy: <b>bỏ giải</b>. Còn giải khác.</li><li>Thấy người gục: gọi 115, ép tim ngay, tìm máy sốc điện.</li><li>Không uống thuốc giảm đau chống viêm trước khi chạy dài, dễ hại thận và dạ dày.</li></ul>',
  next: [
    ['Chạy các cự ly trên sân', 'Từ 100 tới 10.000 mét, và kế hoạch tám tuần cho người mới.'],
    ['Chạy đường mòn', 'Lên núi, xuống suối, không ai nhìn pace.'],
    ['Ăn gì trước, trong, sau khi chạy dài', 'Kèm vài món Việt thay được gel.']
  ]
};
window.GUIDE.deep = {
  tuong: [
    ['Cơ chế: kho đường và cây số 30', '<div class="calc">Chạy tốn khoảng 1 kcal cho mỗi kg mỗi km. Người 60 kg: 60 kcal/km.<br>42,2 km: khoảng 2.530 kcal.<br>Kho đường trong cơ và gan: khoảng 1.600 – 2.000 kcal.<br>Nếu 85% năng lượng lấy từ đường: 1.700 ÷ (60 × 0,85) ≈ 33 km.</div><p>Ăn 60 gam đường mỗi giờ trong ba giờ: thêm khoảng 700 kcal, đủ để đẩy bức tường ra sau vạch đích.</p>'],
    ['Số liệu: kỷ lục các cự ly đường', '<table class="mini"><tr><th></th><th>Nam</th><th>Việt Nam, nam</th></tr><tr><td>5 km</td><td>12:49</td><td>–</td></tr><tr><td>10 km</td><td>26:31</td><td>–</td></tr><tr><td>Marathon</td><td>1:59:30</td><td>2:18:42 (Hoàng Nguyên Thanh)</td></tr><tr><td>100 km</td><td>6:05:35</td><td>–</td></tr></table><p>Nữ: marathon chạy chung với nam 2:09:56, chỉ toàn nữ 2:15:41 (Tigst Assefa). Việt Nam: 2:44:51, Hoàng Thị Ngọc Hoa.</p>']
  ],
  culy: [
    ['Lịch sử: vì sao lẻ 195 mét', '<p>Các kỳ Olympic đầu, marathon dài khoảng 40 km, mỗi nơi một khác. London 1908 đặt vạch xuất phát ở lâu đài Windsor và đích trước chỗ ngồi hoàng gia trong sân vận động: 42,195 km. Năm 1921 con số ấy thành chuẩn. Người chạy ngày nay ở cây số 41 vẫn thường nhắc tới hoàng gia Anh, không phải để khen.</p>']
  ],
  xem: [
    ['Tranh luận: kỷ lục của người hay của giày?', '<p class="debate"><b>Phía lo ngại:</b> đôi giày nhanh hơn 4% làm mọi so sánh với quá khứ vô nghĩa, và người không có tiền thì thiệt. <b>Phía bình thản:</b> đường nhựa, gel, khoa học tập luyện cũng là công nghệ; luật đã giới hạn đế 40 mm và giày phải bán ngoài thị trường. Với người chạy bốn, năm tiếng, đôi giày vừa chân đáng tiền hơn đôi giày nhanh.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Kỷ lục nằm trong tay <b>Kenya</b> và <b>Ethiopia</b>. Phong trào thì đâu cũng có: <b>Nhật</b> mê marathon tới mức giải tiếp sức ekiden đầu năm cả nước xem.</p><p>Ở <b>Việt Nam</b>, gần như cuối tuần nào cũng có giải, từ 5 km tới 42 km. Nhiều giải có cự ly trẻ em.</p>',
    '<p>Giải lâu đời nhất nước là Tiền Phong Marathon, cũng là giải vô địch quốc gia. Đường mòn có giải ở Đà Lạt, Sa Pa, Mộc Châu, thuộc hệ thống quốc tế. Chọn giải đầu tiên: gần nhà, trời mát, giờ đóng đường rộng rãi.</p>',
    '<p>Bùng nổ giải chạy cũng có mặt trái: giải tổ chức vội, thiếu nước, thiếu xe cứu thương. Trước khi đăng ký, xem năm ngoái người ta nói gì về <b>trạm nước và y tế</b>, đừng chỉ nhìn chiếc huy chương.</p>'
  ],
  events: [
    ['Vietnam Highlands Trail', '8–10/1/2027', 'Đà Lạt, 5 – 100 km', 'đăng ký chạy hoặc ra đường cổ vũ'],
    ['Tokyo, Boston, London', '7/3, 19/4, 25/4/2027', 'ba giải lớn mùa xuân', 'đài có bản quyền; đoạn hay trên YouTube'],
    ['Tiền Phong Marathon', 'tháng 3/2027', 'Bắc Ninh', 'truyền trực tuyến trên báo Tiền Phong'],
    ['Comrades và UTMB', '13/6 và 22–28/8/2027', 'Nam Phi (khoảng 91 km); Chamonix, Pháp', 'YouTube chính thức của giải'],
    ['Sydney, Berlin, Chicago, New York', '29/8, 26/9, 10/10, 7/11/2027', 'bốn giải lớn cuối năm', 'đài có bản quyền; đoạn hay trên YouTube']
  ]
};
})();
