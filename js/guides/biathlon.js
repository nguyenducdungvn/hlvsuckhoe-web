/* Nội dung bài "Biathlon cho người mới: thở gấp, tay yên" – khung ở js/guide.js, minh họa ở stage-biathlon.js
   Viết 22/12/2026. Thể thức theo IBU, mùa 2026 – 27. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'biathlon-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: hai viên đạn', t: [
    '<p>Anterselva, nước Ý, 15/2/2026, cuộc truy đuổi nam. Émilien Jacquelin của Pháp dẫn trước 24 giây khi trượt vào trường bắn lần cuối. Năm viên đạn nữa, một vòng nữa.' + C('anterselva', 'Xem lần bắn cuối') + '</p>',
    '<p>Anh trượt hai viên. Hai vòng phạt. Trong lúc đó Martin Ponsiluoma của Thụy Điển vào bệ bên cạnh, bắn đủ năm, và đi ra với <b>14 giây</b> dẫn trước. Từ kém 24 thành hơn 14, chỉ trong một lần bắn.' + C('anterselva', 'Xem lại') + '</p>',
    '<p>Cùng ngày, cùng trường bắn ấy, Lisa Vittozzi bắn hai mươi viên trúng cả hai mươi, và mang về cho nước Ý tấm vàng Olympic biathlon đầu tiên. Môn này ghép hai việc ghét nhau: chạy tới đứt hơi, rồi <b>đứng yên</b>.' + C('dung', 'Bắn đứng') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: vài giây im lặng', t: [
    '<p>Hàng vạn người reo. Rồi người dẫn đầu dừng lại, đặt gậy xuống, nâng súng. Cả khán đài <b>nín thở theo</b>.</p>',
    '<p>Tách. Bia trắng. Khán giả hô lên một tiếng. Tách. Bia trắng. Lại một tiếng. Tới viên thứ năm, tiếng hô là một tiếng gầm hoặc một tiếng thở dài.' + C('ban', 'Bắn năm viên') + '</p>',
    '<p>Rồi họ lao đi, súng trên lưng, phổi nóng rực, mà mặt vẫn tính toán: người trước mấy giây, người sau mấy giây. Không môn nào mà người đang dẫn một phút vẫn có thể thành hạng mười trong nửa phút đứng yên.</p>'
  ] },
  blocks: {
    luat: { title: 'Trượt, bắn, trả giá', t: [
      '<ul><li>Trượt tuyết băng đồng, súng đeo sau lưng.</li><li>Dừng lại bắn <b>năm viên</b> vào năm bia, cách 50 mét.</li><li>Trượt một viên: đi thêm một <b>vòng phạt 150 mét</b>.' + C('anterselva', 'Xem') + '</li></ul>',
      '<p>Bắn <b>nằm</b> và bắn <b>đứng</b> xen nhau. Vòng phạt tốn chừng 23 tới 25 giây. Riêng nội dung cá nhân thì không có vòng phạt: mỗi viên trượt cộng thẳng một phút.' + C('canhan', 'Cá nhân') + '</p>',
      '<p>Súng cỡ nòng 5,6 mm, nặng ít nhất <b>3,5 kg</b>, lên đạn bằng tay từng viên. Người ta mang nó suốt cuộc đua. Trượt kiểu tự do, tức là đạp chéo như trượt patin, vì nhanh hơn kiểu bước thẳng.</p>'
    ] },
    ban: { title: 'Bắn khi tim đang đập mạnh', t: [
      '<p>Bắn nằm: bia chỉ <b>45 mm</b>.' + C('nam', 'Nằm') + ' Bắn đứng: bia <b>115 mm</b>, to hơn nhiều, nhưng không có gì để tì.' + C('dung', 'Đứng') + '</p>',
      '<p>Mỗi nhịp thở làm mũi súng đi lên đi xuống. Cách làm: thở ra một phần, nín, bóp cò, rồi thở tiếp.' + C('cham', 'Có nhịp') + C('voi', 'Bắn vội') + '</p>',
      '<p>Họ không đợi tim bình tĩnh lại, vì như thế quá lâu. Khi bắn, nhịp tim vẫn vào khoảng <b>60 – 70%</b> mức tối đa. Người ta giảm tốc một chút trên đoạn cuối trước trường bắn, rồi tập bắn đúng trong trạng thái ấy hàng nghìn lần.</p>'
    ] },
    nhanh: { title: 'Bắn nhanh hay bắn chắc', t: [
      '<p>Nhanh hơn mười giây mà trượt thêm một viên thì <b>lỗ</b>.' + C('voi', 'Thử bắn vội') + '</p>',
      '<p>Nhưng chậm quá cũng thua. Người giỏi ở giải thế giới 2017 mất trung bình 27,9 giây cho cả lần vào trường bắn. Hai mươi năm trước đó là 33,5 giây.' + C('ban', 'Thử lại') + '</p>',
      '<p>Còn gió. Trước mỗi bệ có lá cờ nhỏ. Người bắn vặn ống ngắm vài nấc theo cờ. Vì thế hai người bắn cách nhau nửa phút có thể gặp hai trường bắn khác nhau. Huấn luyện viên đứng phía sau với ống nhòm, giơ tay báo lệch bao nhiêu.</p>'
    ] },
    theloai: { title: 'Các nội dung', t: [
      '<ul><li><b>Nước rút</b>: bắn hai lần.' + C('nuocrut', 'Xem') + '</li><li><b>Truy đuổi</b>: ai về trước là thắng.' + C('truyduoi', 'Xem') + '</li><li><b>Tiếp sức</b>: bốn người.' + C('tiepsuc', 'Xem') + '</li></ul>',
      '<ul><li><b>Cá nhân</b>: dài nhất, phạt nặng nhất.' + C('canhan', 'Xem') + '</li><li><b>Xuất phát đồng loạt</b>: 30 người giỏi nhất cùng đi một lúc.</li><li><b>Tiếp sức hỗn hợp</b>: nam và nữ chung đội.</li></ul>',
      '<p>Mới xem thì chọn truy đuổi hoặc xuất phát đồng loạt: người đi trước là người đang dẫn, khỏi phải tính giờ. Nước rút và cá nhân xuất phát lần lượt, nên người nhanh nhất có khi ra sân sau cùng.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nhìn <b>năm chấm đen</b> trên màn hình. Thành trắng là trúng. Đếm xem còn mấy chấm đen là biết mấy vòng phạt.' + C('dung', 'Xem') + '</p>',
      '<p>Lần bắn đứng <b>cuối cùng</b> quyết định gần hết. Hãy nhìn viên thứ năm: ai cũng biết mình sắp sạch bia, và nhiều người hỏng đúng viên đó.</p>',
      '<p>Để ý khoảng cách khi vào trường bắn. Dưới 10 giây: hai người sẽ bắn cạnh nhau, và nghe thấy tiếng súng của nhau. Có người chủ động bắn nhanh hai viên đầu chỉ để người bên cạnh nghe.</p>'
    ] },
    batdau: { title: 'Tập được gì ở Việt Nam', t: [
      '<p>Không có tuyết, không sao. Phần cốt lõi là <b>đang mệt mà phải khéo tay</b>, và cái đó tập ở đâu cũng được.</p>',
      '<p>Trò dễ nhất: chạy 200 mét, dừng lại ném năm quả bóng vào xô cách 4 mét. Trượt quả nào, chạy thêm 20 mét quả đó. Ba vòng. Chơi với trẻ con rất vui.</p>',
      '<p>Muốn gần hơn: trượt patin hoặc ski bánh xe, rồi bắn súng laser ở câu lạc bộ năm môn phối hợp nếu có. Thái Lan đã có giải ski bánh xe quốc gia với 250 người dự. Súng thật thì chỉ ở trường bắn được cấp phép, có huấn luyện viên. Việt Nam cấm tự giữ súng thể thao ở nhà.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Prone</b>: bắn nằm.' + C('nam', 'Xem') + '</li><li><b>Standing</b>: bắn đứng.</li><li><b>Penalty loop</b>: vòng phạt.</li><li><b>Clean</b>: sạch bia.</li></ul>',
      '<ul><li><b>Sprint, pursuit, individual, mass start, relay</b>: các nội dung.' + C('tiepsuc', 'Tiếp sức') + '</li><li><b>Range time</b>: thời gian ở trường bắn.</li><li><b>Spare rounds</b>: ba viên dự phòng.</li></ul>',
      '<ul><li><b>Zeroing</b>: chỉnh ống ngắm trước giờ đua.</li><li><b>Skate, classic</b>: hai kiểu trượt.</li><li><b>Áo vàng</b>: người đang dẫn điểm mùa giải.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem', icon: '🍿', intro: 'Tôi mở nhầm kênh. Một tiếng sau tôi đang hét vào năm cái chấm đen.', order: ['luat', 'xem', 'ban', 'theloai', 'nhanh', 'batdau', 'thuatngu'],
      notes: { luat: 'Trượt một viên, đi thêm một vòng nhỏ. Hiểu chừng ấy là đủ.', xem: 'Đếm chấm đen còn lại. Đó là toàn bộ kỹ năng xem môn này.' } },
    { id: 'y-ta', name: 'Điều dưỡng', icon: '💉', intro: 'Chạy ba tầng lầu rồi phải lấy ven ngay. Tôi biết cảm giác này.', order: ['ban', 'nhanh', 'luat', 'xem', 'theloai', 'batdau', 'thuatngu'],
      notes: { ban: 'Thở ra, rồi làm. Đừng nín lâu, tay run hơn.', nhanh: 'Vội một lần, làm lại từ đầu. Tính ra lúc nào cũng chậm hơn.' } },
    { id: 'ke-toan', name: 'Kế toán', icon: '🧮', intro: 'Mười giây đổi lấy 23 giây nhân xác suất. Đưa tôi cái máy tính.', order: ['nhanh', 'luat', 'theloai', 'ban', 'xem', 'batdau', 'thuatngu'],
      notes: { nhanh: 'Trung bình thì bắn chắc lời hơn. Nhưng người đang đứng thứ tư có khi vẫn nên liều.', theloai: 'Phạt một phút với phạt 23 giây là hai bài toán khác nhau, nên cách bắn cũng khác.' } },
    { id: 'tho-san', name: 'Người gác rừng', icon: '🌲', intro: 'Ngày xưa người ta trượt tuyết đi săn và đi tuần. Giờ có khán giả.', order: ['theloai', 'luat', 'ban', 'xem', 'nhanh', 'batdau', 'thuatngu'],
      notes: { theloai: 'Na Uy có cuộc đua trượt và bắn cho lính biên phòng từ thế kỷ 18.', ban: 'Đứng mà bắn thì chân mới là cái giá súng.' } },
    { id: 'phu-huynh', name: 'Phụ huynh', icon: '👩‍👧', intro: 'Con tôi năng lượng như pin mới. Tôi cần một trò dạy nó dừng lại.', order: ['batdau', 'luat', 'ban', 'xem', 'nhanh', 'theloai', 'thuatngu'],
      notes: { batdau: 'Trò chạy rồi ném bóng vào xô. Vòng thứ hai cháu tự biết đi chậm lại trước khi ném.', ban: 'Hóa ra bài học là thở ra. Tôi dùng luôn trong bếp.' } }
  ],
  close: { title: 'Lời kết: trở lại bệ bắn', verb: 'xem', t: [
    '<p>Xem lại lần bắn cuối ấy. Bây giờ bạn sẽ nhìn vòng phạt trước, rồi mới nhìn người dẫn đầu.' + C('anterselva', '▸ Anterselva') + '</p>',
    '<p>Ponsiluoma nói anh đã làm mọi thứ mình muốn làm hôm nay. Nhưng ở vòng cuối, anh rất sợ những người đuổi phía sau.' + C('dung', '▸ Bắn đứng') + '</p>',
    '<p>Jacquelin về thứ ba. Anh trượt cả thảy ba viên, Ponsiluoma một. Vittozzi thì kể: tôi chỉ biết là mình bắn sạch, và tôi mỉm cười. Có những ngày cả cuộc đua nằm gọn trong một hơi thở ra. Thử một lần đi: chạy lên hết cầu thang, rồi xâu kim.' + C('ban', '▸ Bắn thêm năm viên') + '</p>'
  ], challenge: [
    '<p>Trên hình, bắn đứng mười lần kiểu vội, mười lần kiểu có nhịp. Tổng thời gian bên nào ít hơn?</p>',
    '<p>Bật nhảy 40 cái rồi xâu kim ngay. Ghi giờ. Nghỉ năm phút, xâu lại. Chênh nhau bao nhiêu giây?</p>',
    '<p>Xem một cuộc truy đuổi. Trước lần bắn cuối, viết ra ba người bạn nghĩ sẽ có huy chương. Trúng mấy người?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Súng thật: chỉ ở trường bắn được cấp phép, có người hướng dẫn. Nòng luôn hướng về phía bia.</li><li>Chạy nặng rồi dừng đột ngột dễ choáng: đi bộ thêm vài phút.</li><li>Đau ngực, khó thở bất thường, tim đập loạn khi gắng sức: dừng ngay, gọi 115.</li><li>Ném bóng vào xô: để đường chạy và đường ném không cắt nhau.</li></ul>',
  next: [
    ['Bắn súng', 'Nửa sau của môn này, khi tim đã yên.'],
    ['Trượt tuyết', 'Cũng tuyết, nhưng chỉ có đi xuống.'],
    ['Chạy cự ly dài', 'Nửa đầu của môn này, không cần tuyết.']
  ]
};
window.GUIDE.deep = {
  ban: [
    ['Cơ chế: độ tản và tỉ lệ trúng', '<div class="calc">tỉ lệ trúng = 1 − e^(−R² ÷ 2σ²)<br>nằm: R = 22,5 mm, σ = 10 mm → 92%<br>đứng: R = 57,5 mm, σ = 29 mm → 86%</div><p>σ là độ tản của đạn. Con số trên hình là giả định, chọn cho gần với tỉ lệ trúng hay gặp ở người giỏi. Để ý: bia đứng rộng gấp hai lần rưỡi mà vẫn khó hơn.</p>']
  ],
  nhanh: [
    ['Bằng chứng: trượt nhanh hay bắn giỏi?', '<p>Một bài tổng quan năm 2018 dẫn nghiên cứu của Luchsinger và cộng sự: ở nội dung nước rút, khoảng <b>60%</b> khác biệt thành tích đến từ tốc độ trượt. Phần còn lại phần lớn là chuyện bắn. Ở nội dung cá nhân, bắn có lẽ nặng hơn vì phạt một phút.</p>'],
    ['Tranh luận: vòng phạt hay cộng giờ?', '<p class="debate"><b>Phía thích vòng phạt:</b> khán giả nhìn thấy ngay cái giá, và người bị phạt còn mệt thêm. <b>Phía thích cộng giờ:</b> công bằng hơn, vì vòng phạt có chỗ dài chỗ ngắn, tuyết nhanh tuyết chậm. Môn này giữ cả hai: cá nhân cộng giờ, còn lại chạy vòng.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Na Uy, Pháp, Thụy Điển, Đức, Ý</b>. Ở Đức và Na Uy, đây là một trong những môn mùa đông được xem nhiều nhất.</p><p><b>Việt Nam</b> chưa có người thi môn này.</p>',
    '<p>Châu Á có <b>Trung Quốc, Hàn Quốc, Nhật Bản, Kazakhstan</b>. Cúp châu Á về ski bánh xe chạy cả mùa hè, có cả nước không tuyết tham dự.</p>',
    '<p>Mùa cúp thế giới từ cuối tháng 11 tới tháng 3. Người thắng cả mùa được quả cầu pha lê, và nhiều vận động viên coi nó khó hơn một tấm huy chương.</p>'
  ],
  events: [
    ['Cúp thế giới', 'từ nay tới tháng 3/2027', 'nhiều chặng ở châu Âu', 'kênh của liên đoàn biathlon quốc tế, tùy vùng'],
    ['Vô địch thế giới', '10–21/2/2027', 'Otepää, Estonia', 'kênh của liên đoàn, đài có bản quyền tại Việt Nam'],
    ['Olympic mùa đông 2030', '1–17/2/2030', 'vùng Alps, Pháp', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
