/* Nội dung bài "HYROX cho người mới" – khung ở js/guide.js, minh họa ở stage-hyrox.js
   Viết 22/12/2026. Chung kết Stockholm 6/2026 theo BOXROX và ROXFIT; cự ly, mức tạ theo PUMA; thời gian từng phần theo Frontiers in Physiology 2025; Hà Nội 2027 theo hyrox.com và CafeBiz. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'hyrox-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi được', 'Chuyên sâu'],
  open: { title: 'Mở đầu: năm quả bóng cuối ở Stockholm', t: [
    '<p>Stockholm, tháng 6/2026, chung kết thế giới HYROX. Sau tám cây số chạy và bảy trạm, còn đúng một việc: ném quả bóng nặng lên tường <b>một trăm lần</b>.</p><p>Tim Wenisch dẫn đầu. Tới quả sáu mươi, anh phải đặt bóng xuống thở.' + C('stockholm', 'Xem lại') + '</p>',
    '<p>Dylan Scott vào trạm này ở vị trí thứ sáu. Lúc ấy anh chỉ còn kém <b>năm quả</b>. Anh ném xong một trăm quả trong 3 phút 44 giây, rồi nước rút qua mặt người dẫn đầu: 53 phút 47 giây.</p>',
    '<p>Wenisch còn bị phạt thêm 15 giây vì một lần ném không đủ, rơi khỏi ngôi nhì. Môn này đẹp ở chỗ đó. Ai cũng khỏe. Người thắng là người <b>còn làm đúng khi đã kiệt</b>. Bạn và tôi không cần 53 phút. Người nghiệp dư mất chừng một tiếng rưỡi, và về đích là được.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: ai cũng làm cùng một việc', t: [
    '<p>Nhà vô địch và cô kế toán chạy <b>cùng một đường</b>, đẩy cùng một chiếc xe trượt, trong cùng một ngày. Chỉ khác mức tạ và cái đồng hồ.</p>',
    '<p>Bài thi không đổi. Ở Hà Nội hay Hồng Kông cũng tám và tám. Nên bạn thi với chính mình năm ngoái được.</p>',
    '<p>Trạm nào cũng là một việc có thật: đẩy, kéo, xách, vác. Không ai cần học cách xách hai cái xô. <b>Người ta chỉ quên mất mình từng làm thế.</b>' + C('xach', 'Xem') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Tám và tám', t: [
      '<p>Chạy <b>1 km</b>, làm một trạm. Lặp lại <b>tám lần</b>. Hết.' + C('cadoan', 'Đi hết một lượt') + '</p>',
      '<p>Thi một mình, thi đôi (cùng chạy, chia nhau việc ở trạm), hoặc tiếp sức bốn người (mỗi người hai lượt chạy, hai trạm). Người mới nên thi <b>đôi</b> hoặc <b>tiếp sức</b>.</p>',
      '<p>Trọng tài đếm từng lần. Làm thiếu, làm sai thì bị bắt làm lại hoặc cộng giờ. Ở Stockholm, một vận động viên hàng đầu bị loại vì rời máy trượt tuyết trước khi đủ 1.000 mét.</p>'
    ] },
    tram1: { title: 'Bốn trạm đầu', t: [
      '<ol><li><b>Máy trượt tuyết</b>, 1.000 m: kéo hai tay từ trên xuống.' + C('ski', 'Xem') + '</li><li><b>Đẩy xe trượt</b>, 50 m.' + C('dayxe', 'Xem') + '</li><li><b>Kéo xe trượt</b>, 50 m.' + C('keoxe', 'Xem') + '</li><li><b>Chống đẩy bật xa</b>, 80 m.' + C('burpee', 'Xem') + '</li></ol>',
      '<p>Đẩy xe: người thấp, tay duỗi, <b>bước ngắn</b>. Kéo xe: ngả người ra sau, dùng lưng và hông, đừng dùng mỗi bắp tay.</p>',
      '<p>Chống đẩy bật xa là trạm làm nhiều người mới vỡ kế hoạch. Đừng nhảy hết cỡ. Nhảy vừa, bước chân lên thay vì bật, và thở ra mỗi lần đứng dậy. 80 mét, mỗi cú một mét, là tám chục lần nằm xuống đứng lên.</p>'
    ] },
    tram2: { title: 'Bốn trạm sau', t: [
      '<ol start="5"><li><b>Máy chèo</b>, 1.000 m.' + C('cheo', 'Xem') + '</li><li><b>Xách tạ đi</b>, 200 m.' + C('xach', 'Xem') + '</li><li><b>Vác bao bước dài</b>, 100 m.' + C('vacbao', 'Xem') + '</li><li><b>Ném bóng tường</b>, 100 lần.' + C('nembong', 'Xem') + '</li></ol>',
      '<p>Máy chèo là chỗ để <b>hạ nhịp tim</b>, không phải chỗ để đua. Xách tạ thì đi một mạch, đặt xuống rồi nhấc lên tốn hơn đi thêm.</p>',
      '<p>Vác bao: gối sau phải chạm sàn. Ném bóng: hông xuống dưới gối, bóng chạm vạch. Hai trạm này nằm cuối, lúc đùi đã cạn, nên hãy tập chúng <b>sau khi chạy</b>, đừng tập lúc còn tươi.</p>'
    ] },
    ta: { title: 'Mức tạ', t: [
      '<p>Cự ly giống nhau cho mọi người. Chỉ khác cân nặng.' + C('munu', 'Nữ mở rộng') + C('munam', 'Nam mở rộng') + '</p>',
      '<p>Hạng mở rộng (Open) là hạng cho đa số. Hạng Pro nặng hơn hẳn, đừng đăng ký vì tò mò.' + C('mupro', 'Nam Pro') + '</p>',
      '<p>Số ghi ở đẩy xe là <b>tính cả xe</b>. Nhưng thảm mỗi nơi ma sát một kiểu, nên 152 ký ở phòng bạn có thể nhẹ hơn hoặc nặng hơn 152 ký ngày thi. Ai cũng kêu. Không ai sai.</p>'
    ] },
    nhip: { title: 'Giữ sức: đây là môn chạy', t: [
      '<p>Nhìn thì tưởng môn tạ. Đo ra thì <b>hơn sáu mươi phần trăm thời gian là chạy</b>.' + C('cadoan', 'Xem đồng hồ') + '</p>',
      '<p>Cây số đầu chạy chậm hơn bạn muốn. Cây số cuối bạn sẽ cảm ơn mình.</p>',
      '<p>Trong một nghiên cứu, thứ gắn chặt nhất với thành tích là <b>sức bền</b>, không phải sức mạnh: người có khả năng dùng oxy cao và tập bền nhiều thì về sớm. Nhịp tim trung bình 171, gần như cả bài ở mức rất nặng. Nên hãy chạy nhiều, và tập trạm cho gọn.</p>'
    ] },
    batdau: { title: 'Bắt đầu: tám tuần', t: [
      '<ul><li>Chạy được <b>5 km</b> không dừng rồi hãy tính.</li><li>Ba buổi một tuần: một chạy dài, một chạy ngắt quãng, một ghép trạm.</li><li>Giày chạy, đế bám. Găng tay tùy bạn.</li></ul>',
      '<p>Buổi ghép đầu tiên, không cần máy: chạy 500 m, 20 bước dài, chạy 500 m, 10 chống đẩy bật xa, chạy 500 m, xách hai can nước 100 m. Hai vòng.</p>',
      '<p>CrossFit khác gì? CrossFit <b>đổi bài mỗi ngày</b> và có cử tạ, đu xà, trồng chuối. HYROX một bài duy nhất, không động tác kỹ thuật cao. Người thích bất ngờ chọn cái trước, người thích đo tiến bộ chọn cái sau. Nhiều phòng dạy cả hai.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Sled</b>: xe trượt.</li><li><b>Wall ball</b>: bóng ném tường.' + C('nembong', 'Xem') + '</li><li><b>Lunge</b>: bước dài hạ gối.</li></ul>',
      '<ul><li><b>Roxzone</b>: khu chuyển giữa đường chạy và trạm. Đi bộ ở đây cũng tính giờ.</li><li><b>No rep</b>: lần làm không được tính.</li><li><b>Wave</b>: đợt xuất phát.</li></ul>',
      '<ul><li><b>Hybrid</b>: tập cả chạy lẫn tạ.</li><li><b>Compromised running</b>: chạy khi chân đã mỏi sau trạm.</li><li><b>Elite 15</b>: mười lăm người mạnh nhất mỗi hạng, thi riêng.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới', icon: '🙋', intro: 'Tôi mua vé rồi mới tra xem wall ball là gì.', order: ['luat', 'tram1', 'tram2', 'ta', 'nhip', 'batdau', 'thuatngu'],
      notes: { luat: 'Thi đôi lần đầu. Có người để nhìn mà cười.', ta: 'Hạng mở rộng. Mở rộng nghĩa là cho mình.' } },
    { id: 'dan-chay', name: 'Dân chạy bộ', icon: '🏃', intro: 'Tôi chạy nửa marathon mỗi tháng. Chiếc xe trượt không quan tâm.', order: ['nhip', 'tram1', 'ta', 'tram2', 'luat', 'batdau', 'thuatngu'],
      notes: { tram1: 'Năm mươi mét đẩy xe là quãng dài nhất đời tôi.', batdau: 'Thêm hai buổi tạ. Đừng bớt chạy.' } },
    { id: 'dan-ta', name: 'Dân tập tạ', icon: '🏋️', intro: 'Tôi tưởng mình được sinh ra cho môn này. Tới cây số thứ ba.', order: ['nhip', 'luat', 'batdau', 'tram2', 'tram1', 'ta', 'thuatngu'],
      notes: { nhip: 'Chạy chậm. Chậm nữa. Chậm tới mức xấu hổ.', tram2: 'Tạ thì nhẹ. Thở thì không.' } },
    { id: 'doi-ban', name: 'Hai người thi đôi', icon: '👯', intro: 'Chúng tôi quen nhau mười năm. Trạm tám suýt nghỉ chơi.', order: ['luat', 'tram2', 'tram1', 'nhip', 'ta', 'batdau', 'thuatngu'],
      notes: { tram2: 'Ném bóng chia hai chục một lượt. Bàn trước, đừng bàn lúc thở.', nhip: 'Chạy theo người chậm hơn. Luôn luôn.' } },
    { id: 'tuoi-50', name: 'Người năm mươi', icon: '⏳', intro: 'Con tôi rủ. Tôi bảo để bố xem lại cái gối đã.', order: ['batdau', 'nhip', 'ta', 'luat', 'tram1', 'tram2', 'thuatngu'],
      notes: { batdau: 'Tôi đi khám tim trước. Bác sĩ hỏi tôi thi cái gì, tôi vẽ ra giấy.', tram1: 'Tôi bước chân lên chứ không bật. Vẫn được tính.' } }
  ],
  close: { title: 'Lời kết: trở lại bức tường', verb: 'thi', t: [
    '<p>Quả bóng rời tay, chạm vạch, rơi xuống. Chín mươi chín. Một trăm.' + C('stockholm', '▸ Xem lại') + '</p>',
    '<p>Người thắng ở Stockholm tới bức tường này sau năm người khác. Cả buổi chỉ cần anh còn đủ sức cho một trăm lần cuối.</p>',
    '<p>Tháng 3/2027, ở Đông Anh, sẽ có rất nhiều người đứng trước bức tường ấy, đùi run, tay run. Nếu bạn là một trong số đó và phải đặt bóng xuống, thì <b>cứ đặt</b>. Thở ba hơi. Nhặt lên. Không ai ghi hình chỗ đặt xuống; người ta nhớ chỗ nhặt lên.' + C('nembong', '▸ Một lần nữa') + '</p>'
  ], challenge: [
    '<p>Bấm “Đi hết một lượt” và xem đồng hồ. Đoán xem chạy chiếm bao nhiêu phần rồi hãy nhìn.</p>',
    '<p>Xách hai can nước 10 lít đi 200 mét. Đừng đặt xuống. Đó là một phần tám của môn này.</p>',
    '<p>Chạy một cây số, rồi hai chục bước dài, rồi chạy lại một cây số. So hai lần chạy.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Bài này gần như toàn bộ ở mức rất nặng. Trên 40 tuổi hoặc có bệnh tim, huyết áp: đi khám trước.</li><li>Đau ngực, choáng, lú lẫn, ngừng đổ mồ hôi giữa trời nóng: dừng ngay, gọi nhân viên y tế.</li><li>Nước tiểu sẫm màu như nước trà sau buổi quá sức: đi viện.</li><li>Đau nhói ở lưng khi kéo xe: bỏ trạm đó, giảm tạ.</li></ul>',
  next: [
    ['Chạy các cự ly', 'Sáu phần mười của môn này.'],
    ['Tập tạ', 'Bốn phần còn lại.'],
    ['Hai can nước', 'Có sẵn ở nhà.']
  ]
};
window.GUIDE.deep = {
  nhip: [
    ['Số liệu: một tiếng rưỡi đi đâu', '<div class="calc">11 người tập phong trào, bài thi mô phỏng, hạng mở rộng<br>tổng: 86,5 phút · chạy: 51,2 phút · trạm: 32,8 phút<br>nhanh nhất: đẩy xe 2,1 phút · kéo xe 2,6 · xách tạ 2,7<br>axit lactic cao nhất: ở trạm ném bóng</div><p>Theo Frontiers in Physiology, 2025. Các số là trung vị nên cộng lại không khít. Mẫu nhỏ, nên hiểu là “cỡ chừng ấy”.</p>'],
    ['Phép tính: chạy vội cây số đầu lời được gì', '<div class="calc">nhanh hơn 20 giây ở cây số 1: lời 20 giây<br>mệt sớm, chậm 10 giây ở mỗi cây số từ 4 tới 8: lỗ 50 giây<br>→ lỗ ròng 30 giây</div><p>Con số giả định, nhưng ai thi lần đầu cũng kể lại đúng câu chuyện này.</p>']
  ],
  ta: [
    ['Bảng tạ mùa 2026/27', '<table class="mini"><tr><th></th><th>Nữ mở rộng</th><th>Nam mở rộng, Nữ Pro</th><th>Nam Pro</th></tr><tr><td>Đẩy xe</td><td>102 kg</td><td>152 kg</td><td>202 kg</td></tr><tr><td>Kéo xe</td><td>78 kg</td><td>103 kg</td><td>153 kg</td></tr><tr><td>Xách tạ</td><td>2 × 16 kg</td><td>2 × 24 kg</td><td>2 × 32 kg</td></tr><tr><td>Bao cát</td><td>10 kg</td><td>20 kg</td><td>30 kg</td></tr><tr><td>Bóng</td><td>4 kg</td><td>6 kg</td><td>9 kg</td></tr></table>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Giải đầu tiên ở <b>Hamburg, Đức</b>, tháng 4/2018, có 650 người. Mùa 2025/26: chừng 1,5 triệu lượt người ở gần trăm thành phố.</p>',
    '<p>Người sáng lập là Christian Toetzke và Moritz Fürste, nhà vô địch Olympic khúc côn cầu trên cỏ. Kỷ lục thế giới tới lúc tôi viết: nam 51 phút 59 giây, nữ 54 phút 26 giây, cùng lập ở Warsaw tháng 4/2026.</p>',
    '<p>Giải đầu tiên ở Việt Nam mở bán vé từ 22/10/2026. Vé thi đơn hạng mở rộng chừng 3,7 triệu đồng, vé xem chừng 340 nghìn một ngày. Đi xem một ngày trước khi mua vé thi là một ý hay.</p>'
  ],
  events: [
    ['AIA HYROX Hà Nội', '6–7/3/2027', 'Trung tâm Triển lãm Việt Nam, Đông Anh', 'mua vé xem, hoặc mạng xã hội của HYROX'],
    ['Vô địch thế giới', '10–13/6/2027', 'AsiaWorld-Expo, Hồng Kông', 'kênh YouTube của HYROX'],
    ['Các chặng châu Á', 'rải trong năm', 'Bangkok, Singapore, Hồng Kông và nơi khác', 'lịch trên hyrox.com']
  ]
};
})();
