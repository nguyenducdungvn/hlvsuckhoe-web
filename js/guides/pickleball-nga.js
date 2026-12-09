/* Nội dung bài "Pickleball: lao cứu bóng hay buông bóng?" – khung hiển thị ở js/guide.js, minh họa SVG ở stage-pickleball-nga.js
   Viết 10/12/2026 sau vụ ngã gãy xương đùi trên sân pickleball ở Hải Phòng (9/12/2026). Không chẩn đoán cho người bị nạn. */
window.GUIDE = {
  slug: 'pickleball-lao-cuu-bong-hay-buong-bong',
  tiers: ['Hiểu nhanh', 'Hiểu đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: nửa giây trên sân Lê Thanh Nghị', t: [
    '<p>Chiều 9/12/2026, trên một sân pickleball ở phường Lê Thanh Nghị (Hải Phòng), một chị đang đánh đôi thì bên kia thả một quả bóng ngắn sát lưới. Chị chạy từ cuối sân lên, lao người với bóng, đánh trả được – rồi mất thăng bằng, ngã chúi về phía trước và không đứng dậy được. Chân trái biến dạng. Khoảng 10 phút sau xe cấp cứu đến.</p><p>Một quả bóng ngắn, một bước lao, một cú ngã trên sân phẳng. Vì sao xương đùi – khúc xương to và chắc nhất cơ thể – lại có thể gãy? <button class="cue" data-cue="open">Xem lại pha bóng (hình vẽ minh họa)</button></p>',
    '<p>Chiều 9/12/2026, trên một sân pickleball ở phường Lê Thanh Nghị (Hải Phòng), một chị đang đánh đôi thì đối phương thả bóng ngắn sát lưới. Chị chạy từ cuối sân lên, lao người cứu bóng, đánh trả được nhưng ngã chúi về trước, chân trái biến dạng. Theo báo chí, đó là lần đầu sân phải gọi xe cấp cứu. Đến lúc viết bài, chưa có thông báo chính thức về chẩn đoán, tuổi hay bệnh nền của chị.</p><p>Bài này <b>không chẩn đoán cho người bị nạn</b>. Nó dùng pha bóng ấy để trả lời một câu hỏi mọi người chơi đều nên biết: gãy xương đùi khi lao cứu bóng là do <b>động tác</b>, do <b>xương yếu</b>, hay cả hai – và người chơi nên làm gì khác đi. <button class="cue" data-cue="open">Xem pha bóng</button></p>',
    '<p>Một bác sĩ y học thể thao xem đoạn clip đã nhận định nhiều khả năng đây là <b>gãy xương bệnh lý</b> – xương có sẵn vấn đề – vì người có xương bình thường rất hiếm khi gãy thân xương đùi trong một cú ngã như vậy. Nhưng tháng 4/2025, một người mẫu 30 tuổi ở TP.HCM cũng gãy thân xương đùi khi chơi pickleball. Hai sự việc kéo về hai phía.</p><p>Bài này đặt cả hai lên một cán cân: <b>lực</b> mà động tác dồn vào xương, và <b>sức chịu</b> của chính khúc xương. Với một người cụ thể, chỉ phim chụp và thăm khám mới nói được bên nào nặng hơn. <button class="cue" data-cue="open">Bắt đầu</button></p>'
  ] },
  beauty: { title: 'Vì sao môn “nhẹ nhàng” lại có cú ngã nặng', t: [
    '<p>Pickleball sân nhỏ, bóng nhựa nhẹ, vợt ngắn, dễ chơi – nên thu hút rất nhiều người trung niên và lớn tuổi mới quay lại vận động. Đó là điều tốt. Nhưng sân nhỏ không có nghĩa là động tác nhỏ: <b>chạy, phanh gấp, đổi hướng, với người</b> vẫn là những động tác thể thao thật sự. <button class="cue" data-cue="lao">Xem cú lao</button> <button class="cue" data-cue="buoc">Xem cách dừng an toàn</button></p>',
    '<p>Ở Mỹ, số ca gãy xương liên quan đến pickleball tăng khoảng <b>90 lần</b> trong 20 năm (2002–2022). Người bị gãy có tuổi trung bình 66, khoảng 7 trên 10 người là nữ, và hơn 9 trên 10 ca là do <b>té ngã</b> (Ghattas và cộng sự, 2024). Hay gặp nhất là gãy cổ tay vì chống tay; gãy xương đùi hiếm hơn nhưng nặng hơn, thường phải nhập viện.</p><p>Nói cách khác: cái làm người ta gãy xương trên sân pickleball không phải là quả bóng, mà là <b>cú ngã</b> – và người đang ngã là ai.</p>',
    '<p>Số ca tăng nhanh một phần vì số người chơi tăng nhanh, đặc biệt ở người trên 60. Nghiên cứu dùng dữ liệu phòng cấp cứu (NEISS) nên chỉ đếm ca, chưa tính được nguy cơ trên mỗi giờ chơi. Điều rút ra chắc chắn hơn là <b>hồ sơ người bị gãy</b>: lớn tuổi, nữ nhiều hơn nam, và hầu như luôn có một cú ngã – đúng hồ sơ của người có xương đang yếu dần sau mãn kinh.</p>'
  ] },
  blocks: {
    luat: { title: 'Hiểu luật: vì sao có quả bóng ngắn sát lưới', t: [
      '<p>Sát lưới mỗi bên có một vùng rộng 2,13 m gọi là <b>“bếp”</b> (vùng cấm vô lê): đứng trong đó thì không được đánh bóng khi bóng chưa nảy. Thêm luật <b>hai lần nảy</b>: quả giao bóng và quả trả giao bóng đều phải nảy rồi mới được đánh.</p><p>Hai luật này khiến người giỏi hay thả bóng <b>ngắn, thấp, rơi vào bếp</b> của đối phương. Ai đang đứng ở cuối sân sẽ phải chạy khoảng 4–5 m để lấy – và đó là lúc dễ lao người nhất. <button class="cue" data-cue="pos-cuoi">Đứng cuối sân</button> <button class="cue" data-cue="pos-bep">Đứng sát vạch bếp</button></p>',
      '<p>Sân pickleball dài 13,41 m, mỗi nửa 6,7 m. Từ vạch cuối sân tới vạch bếp là khoảng 4,6 m. Đường bóng thả ngắn (<i>drop</i>) và bóng nhỏ qua lại sát lưới (<i>dink</i>) là vũ khí chính của lối chơi đôi: mục tiêu là kéo đối phương khỏi chỗ đứng tốt hoặc buộc họ đánh bóng lên cao.</p><p>Vì thế người chơi có kinh nghiệm không “đuổi theo” bóng ngắn từ cuối sân. Họ <b>tiến lên vạch bếp cùng đồng đội</b> ngay khi có thể, để quả bóng ngắn chỉ còn cách một bước chân. <button class="cue" data-cue="pos-bep">Thử đứng sát vạch bếp</button></p>',
      '<p>Lối chơi đôi tiêu chuẩn: đội giao bóng bị luật hai lần nảy “giam” ở cuối sân trong hai cú đầu, nên cú đánh thứ ba thường là một quả thả ngắn để có thời gian tiến lên. Giai đoạn đi từ cuối sân lên vạch bếp gọi là <b>vùng chuyển tiếp</b> – nơi người chơi dễ bị bắt lỗi và dễ phải đổi hướng gấp nhất.</p><p>Hiểu luật là hiểu <b>đối phương muốn bạn chạy ở đâu</b>. Quả bóng ngắn sát lưới khi bạn đang ở cuối sân không phải là xui: đó là một chiến thuật. Câu trả lời đúng là chỗ đứng và bước chân, không phải một cú lao. <button class="cue" data-cue="pos-giua">Đứng giữa sân (vùng chuyển tiếp)</button></p>'
    ] },
    coche: { title: 'Nửa giây lao cứu bóng: chuyện gì xảy ra với xương đùi', t: [
      '<p>Hãy tưởng tượng một cái cân. Một bên là <b>lực</b> dồn vào xương lúc lao và ngã. Bên kia là <b>sức chịu</b> của xương. Cân lệch về phía lực thì xương gãy.</p><p>Một cú lao dài làm lực tăng vọt: chân trước cắm xuống để phanh, thân người vẫn lao tới, người xoay theo cây vợt, rồi cả cơ thể đổ lên cái đùi đang gập. <button class="cue" data-cue="lao">Xem cú lao</button> <button class="cue" data-cue="luc">Hiện các lực</button></p>',
      '<ol><li><b>Phanh bằng một bước:</b> chân trước cắm xuống, mặt sân đẩy ngược lại để hãm tốc độ. Thân người còn quán tính nên tiếp tục lao tới.</li><li><b>Vươn vợt và xoay thân:</b> vai và hông xoay theo tay cầm vợt, nhưng bàn chân bị ma sát giữ lại. Khúc xương ở giữa bị <b>vặn</b> như vặn một thanh gỗ bị giữ hai đầu.</li><li><b>Trọng tâm vượt khỏi chân đế:</b> gối gập sâu, cơ đùi không giữ nổi, người đổ về trước. Toàn bộ khối lượng dồn lên một cái đùi đang gập và đang bị vặn.</li></ol><p>Xương chịu nén rất tốt, nhưng yếu hơn nhiều trước lực xoắn và lực bẻ cong. <button class="cue" data-cue="lao">Xem từng pha (chậm)</button> <button class="cue" data-cue="goc">Hiện trọng tâm và chân đế</button></p>',
      '<p>Khi bị xoắn, ứng suất kéo lớn nhất nằm theo đường chéo khoảng 45° so với trục xương, nên vết nứt chạy vòng quanh thân xương thành <b>đường xoắn ốc</b> – “chữ ký” của lực vặn. Sức chịu xoắn của thân xương phụ thuộc chủ yếu vào <b>lớp vỏ xương đặc</b> bên ngoài: vỏ mỏng đi một chút, sức chịu giảm nhiều hơn ta nghĩ (xem phép tính bên dưới).</p><p>Vị trí gãy cũng là manh mối. Ngã nghiêng đập hông thường gãy <b>cổ xương đùi</b> – kiểu gãy kinh điển của người lớn tuổi loãng xương. <b>Thân xương đùi</b> to và dày hơn nhiều, nên gãy thân xương đùi sau một cú ngã từ tư thế đứng khiến bác sĩ đặc biệt để ý tới khả năng xương có tổn thương sẵn. <button class="cue" data-cue="bone-loang">Thử với xương loãng</button></p>'
    ] },
    xuong: { title: 'Sức chịu của xương: thứ không ai nhìn thấy', t: [
      '<p>Cùng một cú ngã, xương khỏe có thể chịu được còn xương yếu thì gãy. Và <b>loãng xương không đau</b>: không có triệu chứng gì cho tới khi gãy.</p><p>Phụ nữ mất xương nhanh nhất quanh tuổi mãn kinh. Nếu bạn trên 45 tuổi và chưa từng đo mật độ xương, bạn thật ra không biết xương mình đang ở bên nào của cán cân. <button class="cue" data-cue="bone-khoe">Xương khỏe</button> <button class="cue" data-cue="bone-loang">Xương loãng</button></p>',
      '<p>Theo dõi hơn 1.000 phụ nữ Việt Nam 40–59 tuổi, mật độ xương cổ xương đùi giảm khoảng 0,5% mỗi năm trước tuổi 45–49, rồi tăng tốc lên khoảng 1,4% mỗi năm trong giai đoạn 49–54 tuổi. Nhóm nghiên cứu đề xuất tầm soát loãng xương cho phụ nữ từ 45 tuổi (Ho-Pham và cộng sự, 2023).</p><p>Ngoài loãng xương còn những “chỗ yếu” khác bác sĩ sẽ tìm: <b>u xương</b> hoặc ổ di căn, <b>gãy do mỏi</b> (nứt nhỏ tích lũy khi tập nhiều), xương yếu do dùng <b>corticoid</b> kéo dài, và hiếm gặp là <b>gãy xương đùi không điển hình</b> ở người dùng thuốc chống loãng xương nhóm bisphosphonat nhiều năm. <button class="cue" data-cue="bone-ton">Xương có tổn thương sẵn</button></p>',
      '<p>Phụ nữ có vỏ thân xương đùi mỏng nhất có nguy cơ gãy thân xương đùi do chấn thương nhẹ cao gấp khoảng 4 lần nhóm có vỏ dày nhất (Napoli và cộng sự, 2012). Gãy không điển hình thường có <b>dấu hiệu báo trước</b>: đau âm ỉ ở đùi hoặc háng vài tuần, đôi khi cả hai bên. Ai đang dùng thuốc chống loãng xương lâu năm mà có cơn đau như vậy nên đi khám trước khi ra sân.</p><p>Bác sĩ phân biệt các khả năng dựa vào mức năng lượng của cú ngã, vị trí và hình dạng đường gãy trên phim, tiền sử đau, thuốc đang dùng, đo mật độ xương (DXA), xét nghiệm, đôi khi sinh thiết khi mổ. Một đoạn clip thì chưa đủ để kết luận.</p>'
    ] },
    dichuyen: { title: 'Vào sân: đứng đúng chỗ, bước nhỏ, biết buông', t: [
      '<p><b>Bóng có thể mất, chân thì không.</b> Ba thói quen:</p><p>① <b>Đứng đúng chỗ:</b> tiến lên gần vạch bếp cùng đồng đội, để bóng ngắn chỉ còn một bước.<br>② <b>Bước nhỏ, dừng bằng 2–3 bước</b>, trọng tâm thấp, gối hơi gập, gối cùng hướng mũi chân.<br>③ <b>Biết buông:</b> quả bóng ngoài tầm thì để nó đi. <button class="cue" data-cue="buoc">Xem dừng bằng bước nhỏ</button> <button class="cue" data-cue="buong">Xem buông bóng</button></p>',
      '<p><b>Bước nhún tách chân</b> (<i>split step</i>): ngay lúc đối phương chạm bóng, nhún nhẹ, hai chân rộng bằng vai, để sẵn sàng đi bất cứ hướng nào. Người không nhún sẽ xuất phát muộn, rồi phải bù bằng một cú lao.</p><p><b>Xoay cả bàn chân</b> theo hướng mới thay vì cắm chân rồi vặn người. <b>Không chạy giật lùi</b> để đánh bóng bổng: lùi nghiêng bằng bước chéo, vì ngã ngửa chống tay là kiểu ngã gây gãy cổ tay hay gặp nhất. Và luôn hô <b>“của tôi” / “của bạn”</b> với đồng đội để không ai phải lao vào quả bóng của người kia. <button class="cue" data-cue="goc">Xem trọng tâm so với chân đế</button></p>',
      '<p>Thử so sánh trên sân minh họa: từ cuối sân, cách dừng bằng bước nhỏ thường đến <b>muộn</b> và mất điểm; cú lao thì đến kịp nhưng dồn lực lớn nhất vào xương đùi. Từ sát vạch bếp, bước nhỏ vừa kịp bóng vừa nhẹ cho chân. Bài học cho người huấn luyện: <b>sửa chỗ đứng</b> trước, sửa cú đánh sau.</p><p>Một quy tắc dễ nhớ cho người mới và người lớn tuổi: <b>không bao giờ để hông đi trước bàn chân</b>. Khi trọng tâm đã vượt khỏi chân đế mà bóng vẫn còn xa, đó là lúc buông. <button class="cue" data-cue="pos-giua">Thử từ giữa sân</button></p>'
    ] },
    chuanbi: { title: 'Chuẩn bị cơ thể: khởi động, sức mạnh và “nuôi” xương', t: [
      '<p>✔ <b>Khởi động 10–15 phút</b>, nặng dần: chạy nhẹ, kích hoạt cơ mông, xoay khớp, vài lần đổi hướng nhanh dần.<br>✔ <b>Mỏi thì nghỉ:</b> cơ mỏi phản ứng chậm, lực dồn thẳng vào xương và dây chằng.<br>✔ <b>Giày sân</b> đế bằng, bám vừa phải; không dùng giày chạy bộ đế dày.<br>✔ Tập <b>sức mạnh chân và thăng bằng</b> 2–3 buổi mỗi tuần.</p>',
      '<p>Xương cũng cần được “nuôi”: đủ <b>canxi</b> (người lớn khoảng 1.000 mg/ngày; phụ nữ trên 50 tuổi khoảng 1.200 mg) từ sữa, sữa chua, đậu phụ, cá nhỏ ăn cả xương, tôm tép, rau xanh đậm; <b>vitamin D</b> từ nắng hợp lý, nghi thiếu thì xét nghiệm rồi bổ sung theo chỉ định; đủ đạm và đủ năng lượng.</p><p>Hỏi bác sĩ về <b>đo mật độ xương (DXA)</b> nếu bạn là phụ nữ đã mãn kinh, từng gãy xương sau cú ngã nhẹ, gầy, hút thuốc, dùng corticoid lâu ngày, hay có người thân gãy xương hông. <b>Loãng xương không có nghĩa là bỏ thể thao</b>: chỉ cần chọn lối chơi ít lao, ít xoay gấp.</p>',
      '<p>Xương thích lực tác động có nhịp và tăng dần: bài tập sức mạnh (ngồi xuống đứng lên, bước bục, đẩy hông) và nhún nhảy nhẹ khi xương còn đủ khỏe. Người tập luyện thường cần khoảng 1,2–2,0 g đạm mỗi kg cân nặng mỗi ngày; ăn kiêng quá mức mà vẫn tập nặng làm xương yếu đi (Thomas và cộng sự, 2016).</p><p>Một phép thử tại nhà: <b>đứng một chân, nhắm mắt</b>, đếm số giây giữ được. Nếu chưa tới 10 giây, hãy ưu tiên tập thăng bằng trước khi chơi những pha bóng nhanh.</p>'
    ] },
    socuu: { title: 'Khi người chơi ngã không đứng dậy được', t: [
      '<p>Dấu hiệu nghi gãy xương đùi: nghe tiếng “rắc”, đau dữ dội, không đứng dậy được, đùi biến dạng hoặc chân ngắn lại, sưng nhanh.</p><p>① <b>Gọi 115</b>. Không tự bế, dìu lên xe máy.<br>② <b>Giữ nguyên tư thế</b>, không kéo thẳng, không nắn, không bảo “đứng thử xem”.<br>③ Chèn khăn, áo gấp hai bên đùi cho đỡ xê dịch.<br>④ Giữ ấm, trấn an, không cho ăn uống (có thể phải mổ).</p>',
      '<p>Gãy thân xương đùi có thể <b>mất nhiều máu vào trong đùi</b> mà không thấy chảy ra ngoài. Da tái, vã mồ hôi, lơ mơ, mạch nhanh là dấu hiệu nặng, cần báo ngay cho tổng đài 115. Nếu có người đã được tập huấn, có thể nẹp cố định cả khớp hông và khớp gối; không biết thì chèn giữ là đủ, đừng cố.</p><p>Không xoa bóp, không đắp lá, không bó thuốc rồi chờ xem. Chủ sân nên có số cấp cứu dán ở sân, một túi sơ cứu và vài người biết sơ cứu gãy xương.</p>',
      '<p>Gãy thân xương đùi ở người lớn hầu như luôn được mổ kết hợp xương (thường là đóng đinh nội tủy) để người bệnh sớm ngồi dậy, tránh biến chứng nằm lâu. Thời gian hồi phục tính bằng tháng: người mẫu 30 tuổi gãy xương đùi năm 2025 được dự kiến cần ít nhất 6 tháng.</p><p>Sau một ca gãy xương do ngã nhẹ ở người trên 50 tuổi, các hướng dẫn về loãng xương khuyên <b>đánh giá mật độ xương và điều trị phòng gãy lần hai</b> – vì một lần gãy như vậy là dấu hiệu mạnh của xương yếu.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<dl class="terms"><dt>Bếp (vùng cấm vô lê)</dt><dd>Vùng 2,13 m sát lưới; đứng trong đó không được đánh bóng khi bóng chưa nảy.</dd><dt>Luật hai lần nảy</dt><dd>Quả giao bóng và quả trả giao bóng phải nảy rồi mới được đánh.</dd><dt>Loãng xương</dt><dd>Xương mất chất và rỗng dần, dễ gãy; không đau cho tới khi gãy.</dd><dt>Trọng tâm</dt><dd>Điểm mà khối lượng cơ thể coi như dồn vào đó.</dd></dl>',
      '<dl class="terms"><dt>Thả bóng (drop), bóng nhỏ (dink)</dt><dd>Những quả bóng ngắn, thấp, rơi vào bếp của đối phương.</dd><dt>Bước nhún tách chân (split step)</dt><dd>Nhún nhẹ, hai chân rộng bằng vai đúng lúc đối phương chạm bóng.</dd><dt>Chân đế</dt><dd>Vùng mặt sân nằm giữa hai bàn chân; trọng tâm ra khỏi vùng này thì ngã.</dd><dt>DXA</dt><dd>Phép đo mật độ xương bằng tia X liều thấp.</dd></dl>',
      '<dl class="terms"><dt>Gãy xoắn ốc</dt><dd>Đường gãy chạy vòng quanh thân xương, dấu hiệu của lực vặn.</dd><dt>Gãy xương bệnh lý</dt><dd>Gãy ở chỗ xương có tổn thương sẵn (u, di căn, nang…) với lực nhỏ.</dd><dt>Gãy xương đùi không điển hình</dt><dd>Gãy thân hoặc dưới mấu chuyển, đường gãy ngang, liên quan hiếm gặp với bisphosphonat dùng lâu.</dd><dt>Mô-men quán tính cực J</dt><dd>Đại lượng hình học quyết định sức chịu xoắn của một ống.</dd></dl>'
    ] }
  },
  lenses: [
    { id: 'nguoi-choi', name: 'Người chơi phong trào', icon: '🏓', intro: 'Tôi chơi để vui và khỏe, không phải để vô địch. Tôi muốn biết quả bóng nào đáng cứu – và quả nào nên để nó đi.', order: ['dichuyen', 'luat', 'coche', 'xuong', 'chuanbi', 'socuu', 'thuatngu'],
      notes: { dichuyen: 'Người chơi phong trào: một điểm số mất đi chỉ đáng vài giây tiếc nuối. Một cái chân gãy là sáu tháng.', luat: 'Quả bóng ngắn mà bạn hay phải lao theo phần lớn là do chỗ đứng, không phải do bạn chậm.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tối nào tôi cũng dạy người mới. Họ lao theo mọi quả bóng ngắn. Tôi cần cách dạy họ đứng đúng chỗ và dừng đúng cách.', order: ['luat', 'dichuyen', 'coche', 'chuanbi', 'socuu', 'xuong', 'thuatngu'],
      notes: { luat: 'Huấn luyện viên: dạy “tiến lên vạch bếp cùng nhau” ngay buổi đầu, trước cả kỹ thuật đánh bóng.', socuu: 'Huấn luyện viên nên là người biết sơ cứu đầu tiên trên sân, và dán số 115 ở chỗ ai cũng thấy.' } },
    { id: 'phu-nu-45', name: 'Phụ nữ tuổi 45+', icon: '🌸', intro: 'Tôi mới chơi được nửa năm và rất mê. Tôi muốn chơi lâu dài mà không phải lo cho xương.', order: ['xuong', 'chuanbi', 'dichuyen', 'coche', 'luat', 'socuu', 'thuatngu'],
      notes: { xuong: 'Nếu chị trên 45 tuổi và chưa đo mật độ xương bao giờ, đó là việc nên làm trước giải phong trào tiếp theo.', chuanbi: 'Đừng vì sợ gãy xương mà bỏ chơi: vận động đều là một phần của việc giữ xương. Chỉ cần đổi lối chơi.' } },
    { id: 'bac-si', name: 'Bác sĩ chấn thương chỉnh hình', icon: '🩺', intro: 'Một cú ngã trên sân phẳng mà gãy thân xương đùi – tôi sẽ đi tìm xem khúc xương ấy có vấn đề gì sẵn không.', order: ['coche', 'xuong', 'socuu', 'chuanbi', 'dichuyen', 'luat', 'thuatngu'],
      notes: { coche: 'Bác sĩ hỏi đầu tiên: năng lượng cú ngã lớn hay nhỏ? Năng lượng nhỏ mà gãy thân xương đùi là một lá cờ đỏ.', socuu: 'Điều bác sĩ mong nhất ở hiện trường: không ai kéo thẳng hay nắn chân trước khi xe cấp cứu đến.' } },
    { id: 'nha-vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Lực, mô-men xoắn, trọng tâm và chân đế. Tôi muốn thấy phép tính – và chỗ phép tính dừng lại.', order: ['coche', 'dichuyen', 'xuong', 'luat', 'chuanbi', 'socuu', 'thuatngu'],
      notes: { coche: 'Nhà vật lý thấy: sức chịu xoắn của một ống tỉ lệ với hiệu lũy thừa bậc bốn của bán kính – vỏ mỏng đi một chút là mất nhiều.', dichuyen: 'Ngã chỉ là chuyện hình học: hình chiếu trọng tâm ra khỏi chân đế, và không còn bước nào kịp đặt xuống.' } }
  ],
  close: { title: 'Lời kết: bóng có thể mất, chân thì không', verb: 'ra sân', t: [
    '<p>Quay lại pha bóng chiều 9/12. Một quả bóng ngắn, một người đứng ở cuối sân, một bước lao dài. Chúng ta không biết xương của chị ra sao – và cũng không cần biết để rút ra bài học cho mình: <b>đứng gần vạch bếp, dừng bằng bước nhỏ, buông quả bóng ngoài tầm, và biết xương mình</b>. <button class="cue" data-cue="open">Xem lại pha bóng</button> <button class="cue" data-cue="buoc">Xem cách khác</button></p>',
    '<p>Câu hỏi “do tư thế hay do loãng xương?” thường có đáp án là <b>cả hai, khác nhau ở tỉ lệ</b>. Người chơi kiểm soát được phía lực bằng chỗ đứng và bước chân; kiểm soát phía sức chịu bằng tập luyện, dinh dưỡng và một lần đo mật độ xương. Với một ca cụ thể, chỉ phim chụp và bác sĩ mới trả lời được. <button class="cue" data-cue="open">Xem lại pha bóng</button></p>',
    '<p>Cán cân Lực – Sức chịu là mô hình định tính, nhưng nó cho thấy điều quan trọng: hai người làm cùng một động tác có thể có kết cục rất khác nhau, và một cú lao đủ mạnh vẫn có thể làm gãy xương khỏe. Đừng vội phán xét người bị nạn khi xem clip; hãy dùng nó để sửa lối chơi của chính mình. <button class="cue" data-cue="open">Xem lại pha bóng</button></p>'
  ], challenge: [
    '<p>Buổi tới: mỗi lần đối phương chạm bóng, làm một bước nhún tách chân. Đếm xem bạn phải “lao” bao nhiêu lần – và thử giảm con số ấy xuống bằng cách tiến lên vạch bếp sớm hơn.</p>',
    '<p>Khởi động 10 phút trước trận, và hẹn với đồng đội một câu hô “của tôi / của bạn”. Nếu bạn trên 45 tuổi, hỏi bác sĩ về đo mật độ xương trong tháng này.</p>',
    '<p>Đứng một chân nhắm mắt mỗi tối, ghi lại số giây trong 4 tuần. Song song, ghi lại mọi pha bạn phải lao người trong một trận: chúng xảy ra ở đâu trên sân, sau cú đánh nào của đối phương?</p>'
  ] },
  warn: '<p><b>Cấp cứu: 115</b></p><ul><li>Nghi gãy xương đùi: không kéo thẳng, không nắn, không tự bế dìu lên xe; chèn giữ, giữ ấm, gọi 115.</li><li>Đau âm ỉ ở đùi hoặc háng kéo dài, nhất là khi đang dùng thuốc chống loãng xương nhiều năm: đi khám trước khi ra sân.</li><li>Bài viết là kiến thức phổ thông, không chẩn đoán cho người trong sự việc và không thay thế khám, điều trị của nhân viên y tế. Hình vẽ là minh họa tự dựng, không phải người thật; cán cân Lực – Sức chịu là thang điểm định tính, không phải công cụ dự đoán.</li></ul>',
  next: [
    ['Đo mật độ xương DXA: đọc chỉ số T-score', 'Ai nên đo, đo ở đâu, con số −1 và −2,5 nghĩa là gì.'],
    ['Vì sao pickleball hay gãy cổ tay', 'Cú ngã ngửa chống tay, và cách ngã an toàn hơn.'],
    ['10 phút thăng bằng cho người trên 45', 'Bài tập tại nhà giúp giữ chân đế khi ra sân.']
  ]
};
window.GUIDE.deep = {
  luat: [
    ['Số liệu: sân và bóng pickleball', '<table class="mini"><tr><th>Thông số</th><th>Giá trị</th></tr><tr><td>Sân</td><td>6,10 × 13,41 m (20 × 44 ft)</td></tr><tr><td>Bếp (vùng cấm vô lê)</td><td>2,13 m (7 ft) mỗi bên lưới</td></tr><tr><td>Từ vạch cuối sân tới vạch bếp</td><td>≈ 4,57 m</td></tr><tr><td>Lưới</td><td>0,91 m ở hai cột, 0,86 m ở giữa</td></tr><tr><td>Bóng nhựa có lỗ</td><td>khoảng 22–26,5 g</td></tr></table><p>Theo luật chính thức của USA Pickleball. Sân nhỏ bằng khoảng một phần tư sân quần vợt đôi.</p>'],
    ['Lịch sử: môn chơi của một buổi chiều hè', '<p>Pickleball ra đời năm 1965 trên đảo Bainbridge (bang Washington, Mỹ), khi ba ông bố Joel Pritchard, Bill Bell và Barney McCallum chế trò chơi cho con cái với vợt bóng bàn, bóng nhựa và lưới cầu lông. Vùng cấm vô lê được thêm vào để người cao, tay dài không đứng sát lưới đập bóng mãi – một luật sinh ra để môn chơi công bằng hơn, và cũng là lý do có những quả bóng ngắn.</p>']
  ],
  coche: [
    ['Cơ chế: vì sao vỏ xương mỏng đi một chút lại mất nhiều sức chịu', '<div class="calc">Ứng suất xoắn lớn nhất ở mặt ngoài một ống: τ = T·r<sub>ngoài</sub> / J<br>J = (π/2)·(r<sub>ngoài</sub>⁴ − r<sub>trong</sub>⁴)<br>Ví dụ giả định: r<sub>ngoài</sub> = 14 mm<br>· vỏ 6 mm → r<sub>trong</sub> = 8 mm → r⁴ chênh = 38.416 − 4.096 = 34.320<br>· vỏ 4 mm → r<sub>trong</sub> = 10 mm → r⁴ chênh = 38.416 − 10.000 = 28.416<br>→ J giảm ≈ 17%, cùng mô-men vặn T thì ứng suất tăng ≈ 21%.</div><p>Đây là phép tính cho một ống tròn đều, đặc, đồng chất – xương thật không như vậy: vỏ còn rỗng dần từ bên trong, chất lượng khoáng và các vết nứt nhỏ cũng làm giảm sức chịu. Con số chỉ để thấy xu hướng.</p>'],
    ['Số liệu: một cú ngã từ tư thế đứng không hề nhẹ', '<p>Ở người cao tuổi, cú ngã đập vào vùng hông làm nguy cơ gãy xương hông tăng khoảng 22 lần; năng lượng của một cú ngã từ độ cao đứng lớn hơn khoảng mười lần mức đủ làm gãy đầu trên xương đùi người già trong thí nghiệm (Hayes và cộng sự, 1993). Cơ thể thường “sống sót” qua cú ngã nhờ cơ, mỡ và phản xạ chống tay hấp thu bớt lực, không phải vì lực nhỏ.</p>'],
    ['Tranh luận: xem clip có kết luận được không?', '<p class="debate"><b>Một phía:</b> người có xương bình thường rất hiếm khi gãy thân xương đùi trong một cú ngã từ tư thế đứng, nên gãy kiểu này gợi ý mạnh tới xương bệnh lý. <b>Phía kia:</b> cú lao có tốc độ, chân trụ bị kẹt và thân xoay tạo mô-men vặn lớn hơn nhiều so với ngã đứng yên; ca người mẫu 30 tuổi năm 2025 cho thấy xương trẻ vẫn có thể gãy. <b>Điều chắc chắn:</b> cần phim chụp, tiền sử và xét nghiệm; clip chỉ cho thấy cơ chế, không cho thấy chất lượng xương.</p>']
  ],
  xuong: [
    ['Số liệu: gãy xương trên sân pickleball ở Mỹ (2002–2022)', '<table class="mini"><tr><th>Chỉ số</th><th>Giá trị</th></tr><tr><td>Số ca gãy xương ước tính</td><td>tăng khoảng 90 lần trong 20 năm</td></tr><tr><td>Tuổi trung bình</td><td>66</td></tr><tr><td>Nữ</td><td>khoảng 69%</td></tr><tr><td>Do té ngã</td><td>khoảng 92%</td></tr><tr><td>Hay gặp nhất</td><td>cổ tay, cẳng tay; xương đùi hiếm hơn nhưng nặng hơn</td></tr></table><p>Ghattas và cộng sự, Orthopaedic Journal of Sports Medicine 2024, dữ liệu phòng cấp cứu NEISS.</p>'],
    ['Số liệu: phụ nữ Việt mất xương nhanh nhất quanh mãn kinh', '<table class="mini"><tr><th>Giai đoạn</th><th>Mật độ xương cổ xương đùi</th></tr><tr><td>Trước 45–49 tuổi</td><td>giảm ≈ 0,5%/năm</td></tr><tr><td>49–54 tuổi</td><td>giảm ≈ 1,4%/năm</td></tr></table><p>Nghiên cứu Loãng xương Việt Nam (Ho-Pham và cộng sự, Osteoporosis International 2023). Phụ nữ có vỏ thân xương đùi mỏng nhất có nguy cơ gãy thân xương đùi do chấn thương nhẹ cao gấp khoảng 4 lần (Napoli và cộng sự, 2012).</p>'],
    ['Tranh luận: pickleball có nguy hiểm hơn các môn khác?', '<p class="debate"><b>Lo ngại:</b> số ca gãy xương và chấn thương tăng rất nhanh, nhiều ca nặng ở người lớn tuổi. <b>Phản biện:</b> số người chơi, nhất là người trên 60, cũng tăng rất nhanh; các nghiên cứu hiện có đếm ca ở phòng cấp cứu chứ chưa tính được nguy cơ trên mỗi giờ chơi, và lợi ích vận động đều đặn cho tim mạch, cơ, xương là có thật. <b>Cách hiểu hợp lý:</b> môn này không “nguy hiểm”, nhưng nó đưa nhiều người có xương yếu vào những động tác nhanh – nên cần dạy di chuyển và tầm soát xương đi kèm.</p>']
  ],
  dichuyen: [
    ['Cơ chế: trọng tâm, chân đế và quả bóng đến muộn', '<div class="calc">Ví dụ giả định: bóng thả ngắn từ lúc đối phương chạm vợt tới lúc nảy lần hai ≈ 1,5–2 s<br>Phản xạ khởi động ≈ 0,25 s<br>Từ cuối sân tới gần lưới ≈ 5 m · chạy trung bình 4 m/s → ≈ 1,25 s + 0,25 s = 1,5 s<br>Từ vạch bếp: một bước ≈ 0,8 m → ≈ 0,5 s</div><p>Đứng cuối sân, bạn chỉ vừa kịp nếu chạy hết tốc – và chạy hết tốc thì phải phanh bằng một bước lao. Đứng sát vạch bếp, bạn có thừa thời gian để dừng bằng bước nhỏ. Thời gian bóng bay phụ thuộc cú đánh; con số chỉ để so sánh.</p>'],
    ['Số liệu: kiểu ngã và kiểu gãy', '<table class="mini"><tr><th>Kiểu ngã</th><th>Hay gãy</th></tr><tr><td>Ngã ngửa khi lùi đánh bóng bổng, chống tay</td><td>Cổ tay, cẳng tay</td></tr><tr><td>Ngã nghiêng đập hông</td><td>Cổ xương đùi, vùng mấu chuyển</td></tr><tr><td>Lao tới, chân trụ kẹt, thân xoay</td><td>Cẳng chân, thân xương đùi; đứt dây chằng gối</td></tr></table><p>Tổng hợp định tính từ y văn chấn thương thể thao; không phải tỉ lệ.</p>']
  ],
  chuanbi: [
    ['Số liệu: canxi khuyến nghị mỗi ngày', '<table class="mini"><tr><th>Nhóm</th><th>Canxi (mg/ngày)</th></tr><tr><td>Người lớn 19–50 tuổi</td><td>1.000</td></tr><tr><td>Nam 51–70 tuổi</td><td>1.000</td></tr><tr><td>Nữ từ 51 tuổi, nam từ 71 tuổi</td><td>1.200</td></tr></table><p>Viện Y tế Quốc gia Hoa Kỳ (NIH, Văn phòng Thực phẩm chức năng). Ưu tiên lấy từ thức ăn; bổ sung theo chỉ định khi ăn không đủ.</p>']
  ],
  socuu: [
    ['Số liệu: gãy thân xương đùi và mất máu', '<p>Gãy kín thân xương đùi ở người lớn có thể mất khoảng 1–1,5 lít máu vào trong đùi theo các tài liệu chấn thương – đủ để gây sốc ở người lớn tuổi hoặc người có bệnh nền. Vì vậy nạn nhân cần nằm yên, giữ ấm và được vận chuyển bằng xe cấp cứu, không tự chở.</p>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" (quy tắc viết bài từ 9/12/2026) */
window.GUIDE.where = {
 "title": "Phổ biến ở đâu – giải nào để xem",
 "t": [
  "<p>Pickleball ra đời ở <b>Mỹ</b> năm 1965 và Mỹ vẫn là nơi chơi nhiều nhất: theo SFIA, năm 2025 có khoảng <b>24,3 triệu</b> người Mỹ chơi pickleball, tăng hơn 170% trong ba năm – môn thể thao tăng nhanh nhất nước Mỹ.</p><p>Lý do: sân nhỏ, vợt nhẹ, học vài buổi là chơi được, hợp cả người lớn tuổi lẫn người trẻ, và rất dễ kết bạn.</p>",
  "<p>Từ 2024, Việt Nam trở thành một trong những nơi pickleball bùng nổ nhất châu Á: sân mọc ở khắp các thành phố, nhiều người chuyển từ tennis, cầu lông sang. Việt Nam cũng bắt đầu đăng cai giải lớn: PPA Tour Asia có chặng ở TP.HCM, và Pickleball World Cup 2026 tổ chức ở Đà Nẵng – lần đầu ở châu Á.</p>",
  "<p>Ở Mỹ có hai hệ thống giải nhà nghề chính: PPA Tour (cá nhân, đánh đơn và đôi) và Major League Pickleball (đồng đội). Giải lâu đời nhất có tiếng là US Open Pickleball Championships ở Naples (Florida). Con số 24,3 triệu là người chơi ít nhất một lần trong năm; người chơi thường xuyên ít hơn nhiều.</p>"
 ],
 "events": [
  [
   "US Open Pickleball Championships",
   "tháng 4 hằng năm",
   "Naples, Florida, Mỹ",
   "kênh YouTube của giải và của PPA Tour"
  ],
  [
   "PPA Tour (và PPA Tour Asia)",
   "quanh năm; chặng TP.HCM thường giữa năm",
   "Mỹ; châu Á có chặng ở Việt Nam",
   "kênh YouTube “PPA Tour” phát trực tiếp nhiều sân"
  ],
  [
   "Pickleball World Cup",
   "2026 lần đầu ở châu Á",
   "Đà Nẵng, Việt Nam",
   "trang của ban tổ chức và báo thể thao Việt Nam"
  ],
  [
   "USA Pickleball National Championships",
   "tháng 11 hằng năm",
   "Mỹ",
   "kênh YouTube của USA Pickleball"
  ]
 ]
};
