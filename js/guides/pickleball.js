/* Nội dung bài "Pickleball cho người mới: trò chơi của sự kiên nhẫn" – khung hiển thị ở js/guide.js, minh họa SVG ở stage-pickleball.js
   Viết 10/12/2026. Bài anh em: pickleball-lao-cuu-bong-hay-buong-bong (an toàn, cú ngã). */
window.GUIDE = {
  slug: 'pickleball-cho-nguoi-moi',
  tiers: ['Làm quen', 'Chơi đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: cái lưới bị hạ xuống', t: [
    '<p>Mùa hè năm 1965, trên đảo Bainbridge gần Seattle (Mỹ), hai ông bố Joel Pritchard và Bill Bell đi chơi golf về thì thấy lũ trẻ ngồi chán. Trong vườn có một sân cầu lông nhưng không đủ vợt. Họ lấy vợt bóng bàn, một quả bóng nhựa đục lỗ, và căng lưới ở độ cao cầu lông: <b>1,52 mét</b>.</p><p>Quả bóng nảy rất tốt trên nền nhựa đường. Thế là họ hạ lưới xuống <b>0,91 mét</b>. Chỉ một quyết định ấy đã sinh ra cả một môn thể thao. <button class="cue" data-cue="open">Xem cái lưới hạ xuống</button></p>',
    '<p>Mùa hè 1965, đảo Bainbridge (bang Washington, Mỹ). Joel Pritchard và Bill Bell, sau này thêm Barney McCallum, chế trò chơi cho con trên một sân cầu lông ở sân sau: vợt bóng bàn, bóng nhựa đục lỗ, lưới ban đầu cao 60 inch (1,52 m). Thấy bóng nảy tốt trên mặt nhựa đường, họ hạ lưới xuống 36 inch (0,91 m) – gần bằng lưới tennis.</p><p>Lưới cao thì bóng phải đánh vồng, chậm và hiền. Lưới thấp thì có thể đập thẳng, nhanh và mạnh. Phần lớn luật pickleball về sau là để <b>giữ thăng bằng giữa hai điều đó</b>. <button class="cue" data-cue="open">So hai độ cao lưới</button></p>',
    '<p>Theo lịch sử chính thức của USA Pickleball: hè 1965, Pritchard, Bell và McCallum dựng trò chơi trên sân cầu lông nhà Pritchard; lưới hạ từ 60 xuống 36 inch; sân cố định đầu tiên xây năm 1967; một công ty được lập năm 1972 để bảo vệ môn chơi; luật in lần đầu tháng 3/1984. Năm 2023, Mỹ có khoảng 8,9 triệu người chơi (SFIA).</p><p>Bài này đọc luật như một chuỗi phản ứng: lưới thấp → cú đập quá dễ → <b>luật hai lần nảy</b> và <b>vùng bếp</b> ra đời để kéo trận đấu về phía kiên nhẫn. <button class="cue" data-cue="open">Bắt đầu từ cái lưới</button></p>'
  ] },
  beauty: { title: 'Vẻ đẹp: môn của những cú đánh nhẹ', t: [
    '<p>Pickleball chơi trên sân nhỏ bằng sân cầu lông đánh đôi, vợt đặc, bóng nhựa đục lỗ bay chậm. Người mới cầm vợt chừng một buổi là đã đánh qua lại được – vì thế người già, người trẻ, cả gia đình chơi chung được.</p><p>Nhưng điều làm người ta mê là: ở trình độ cao, điểm số không thuộc về người đánh mạnh nhất, mà thuộc về người <b>kiên nhẫn nhất</b> – người dám đánh nhẹ thêm một quả nữa.</p>',
    '<p>Ở Việt Nam, pickleball bùng lên từ năm 2024. Một khảo sát của PPA Tour Asia công bố cuối 2025 cho thấy 88% người được hỏi ở các đô thị Việt Nam biết môn này, tỉ lệ người chơi cao hơn hẳn các nước láng giềng; tay vợt Việt chiếm 4 trong 5 vị trí đầu bảng đơn nam PPA lúc đó (Tuổi Trẻ, 11/2025).</p><p>Cái hay của môn này là sự <b>đánh đổi</b> hiện ra trong từng pha: đánh mạnh thì nhanh nhưng dễ hỏng; đánh nhẹ thì an toàn nhưng phải chờ. Ai chọn đúng lúc người đó thắng.</p>',
    '<p>Pickleball là bài học về thiết kế luật: hai quy tắc đơn giản (hai lần nảy, không vô lê trong bếp) biến một trò “ai đập mạnh hơn” thành một trò chơi chiến thuật có nhịp riêng – chậm, chậm, chậm, rồi bùng nổ.</p><p>Người chơi lâu năm hay nói: “Đừng thắng điểm, hãy để đối thủ thua điểm.” Một cú bỏ nhỏ hoàn hảo không ghi điểm ngay, nó chỉ đặt đối thủ vào thế phải đánh một quả khó hơn.</p>'
  ] },
  blocks: {
    san: { title: 'Sân, vợt và bóng', t: [
      '<p>Sân dài 13,41 m, rộng 6,10 m – đúng bằng sân cầu lông đánh đôi. Hai bên lưới có một dải dài 2,13 m gọi là <b>vùng bếp</b> (tên chính thức: vùng cấm vô lê). Lưới cao 0,91 m ở hai bên, 0,86 m ở giữa. <button class="cue" data-cue="san">Xem sân từ trên cao</button></p><p>Vợt đặc, không có dây, to hơn vợt bóng bàn. Bóng nhựa nhẹ, có lỗ nên bay chậm. Chơi đôi là phổ biến nhất.</p>',
      '<p>Kích thước: sân 20 × 44 feet (6,10 × 13,41 m); bếp 7 feet (2,13 m) mỗi bên; lưới 36 inch ở cột, 34 inch ở giữa. Vạch giữa chia mỗi nửa sân thành hai ô giao bóng trái – phải (vạch giữa không kéo vào bếp). <button class="cue" data-cue="san">Xem sân</button> <button class="cue" data-cue="ngang">Xem độ cao lưới từ bên hông</button></p><p>Bóng trong nhà có nhiều lỗ nhỏ, bóng ngoài trời ít lỗ to hơn, cứng hơn và nhanh hơn. Người mới nên tập trên sân có đường kẻ rõ vùng bếp.</p>',
      '<p>Lưới thấp ở giữa (0,86 m) và cao ở hai cột (0,91 m) – 5 cm chênh lệch ấy khiến cú đánh chéo qua giữa lưới an toàn hơn cú đánh dọc biên. Cộng thêm đường chéo sân dài khoảng 14,7 m so với 13,41 m dọc biên (√(6,10² + 13,41²)), người chơi giỏi thường ưu tiên đánh chéo. <button class="cue" data-cue="ngang">Đo lưới</button></p>'
    ] },
    giao: { title: 'Giao bóng và đếm điểm', t: [
      '<p>Giao bóng <b>từ dưới lên</b>, đứng sau vạch cuối sân, đánh chéo sang ô đối diện. Bóng phải bay qua cả vùng bếp bên kia – rơi vào bếp, kể cả chạm vạch bếp, là hỏng. <button class="cue" data-cue="giaobep">Thử giao bóng rơi vào bếp</button></p><p>Cách đếm truyền thống: <b>chỉ bên giao bóng mới ghi điểm</b>. Ván đến 11 điểm, phải hơn 2 điểm. Khi đánh đôi, người giao đọc ba số: điểm mình – điểm đối thủ – mình là người giao thứ mấy. <button class="cue" data-cue="diem">Tập đọc điểm</button></p>',
      '<p>Khi giao: vợt chạm bóng dưới thắt lưng, đầu vợt không cao hơn cổ tay, tay vung theo đường vòng lên. Hoặc dùng <b>giao thả bóng</b>: thả bóng cho nảy rồi đánh, lúc ấy không bị bó tư thế. Mỗi người chỉ được giao một lần, không có giao lại như tennis.</p><p>Đánh đôi: cả hai người bên giao lần lượt giao, mất hai lượt mới đổi giao sang đối thủ – trừ lượt đầu ván, chỉ một người giao. Vì thế ván mở đầu bằng câu <b>“0 – 0 – 2”</b>. Bên giao thắng pha thì người giao đổi ô và giao tiếp; thua pha thì chuyển sang người thứ hai hoặc mất quyền giao. <button class="cue" data-cue="diem">Đọc điểm từng pha</button></p>',
      '<p>Từ năm 2026, luật USA Pickleball ghi rõ cách tính <b>mọi pha đều có điểm</b> (rally scoring) cho các thể thức được phép, bên cạnh cách truyền thống. Tính mọi pha giúp trận đấu có thời lượng dự đoán được – điều ban tổ chức giải rất cần – nhưng làm mất cảm giác “phải giành lại quyền giao”. <button class="cue" data-cue="rally">So hai cách tính</button></p><p>Mẹo của trọng tài: ở cách truyền thống, khi bên giao có điểm chẵn, người giao đầu tiên của ván đứng ô bên phải. Nếu ai đó đứng sai ô, nhìn điểm là biết.</p>'
    ] },
    bep: { title: 'Hai lần nảy và vùng bếp', t: [
      '<p>Hai luật làm nên pickleball:</p><p><b>1. Hai lần nảy.</b> Quả giao phải nảy rồi bên kia mới đánh; quả trả giao cũng phải nảy rồi bên giao mới đánh. Sau hai lần nảy đó, ai cũng được đánh bóng trên không (vô lê). <button class="cue" data-cue="hainay">Xem hai lần nảy đúng</button> <button class="cue" data-cue="volesom">Thử vô lê quá sớm</button></p><p><b>2. Không vô lê trong bếp.</b> Muốn đánh bóng trên không thì chân phải ở ngoài vùng bếp. Bóng đã nảy thì vào bếp đánh thoải mái. <button class="cue" data-cue="volebep">Thử vô lê khi chân chạm vạch bếp</button></p>',
      '<p>Vạch bếp tính là bếp: mũi giày chạm vạch lúc vô lê là lỗi. Và luật còn bắt cả <b>đà người</b>: vô lê xong, nếu quán tính đẩy bạn bước vào bếp – kể cả sau khi bóng đã chết – vẫn là lỗi. Kính, mũ, vợt rơi vào bếp cũng vậy. <button class="cue" data-cue="da">Thử bị đà kéo vào bếp</button></p><p>Vì sao có luật này? Nếu được đứng sát lưới đập bóng trên không, người cao tay dài sẽ đập mọi quả xuống chân đối thủ. Bếp đẩy người chơi lùi 2,13 m, nên cú đập phải đi xa hơn và dễ bị trả lại hơn.</p>',
      '<p>Hai lần nảy giữ bên giao ở cuối sân thêm một nhịp, nên bên đỡ giao có lợi thế: họ tiến lên vạch bếp trước. Bên giao phải dùng cú thứ ba để “mua thời gian” tiến lên – đó là lý do <b>cú thả bóng thứ ba</b> trở thành kỹ năng quan trọng nhất của người chơi trung cấp. <button class="cue" data-cue="tha">Xem cú thả thứ ba</button></p>'
    ] },
    loichoi: { title: 'Lối chơi: bỏ nhỏ, đánh mạnh, thả bóng', t: [
      '<p>Có ba kiểu cú đánh người mới nên biết:</p><ul><li><b>Bỏ nhỏ</b>: đánh nhẹ cho bóng rơi vào bếp đối thủ. Họ khó đập mạnh một quả thấp. <button class="cue" data-cue="dink">Xem bỏ nhỏ</button></li><li><b>Đánh mạnh</b>: bóng thấp, nhanh. Hay nhưng dễ ra ngoài hoặc dính lưới. <button class="cue" data-cue="drive">Xem đánh mạnh</button></li><li><b>Thả bóng</b>: từ cuối sân đánh vồng nhẹ rơi vào bếp, để mình kịp tiến lên. <button class="cue" data-cue="tha">Xem thả bóng</button></li></ul>',
      '<p>Mỗi cú có cái giá của nó. Đánh mạnh từ cuối sân: nếu đối thủ đã đứng ở vạch bếp, họ chỉ cần chặn vô lê, bóng dội về chân bạn. Thả bóng: nếu bóng cao quá lưới chừng nửa mét, đối thủ đập ngay. Bỏ nhỏ: an toàn nhưng phải chịu được 10–20 quả qua lại mà không nôn nóng.</p><p>Quy tắc vàng khi đánh đôi: <b>hai người tiến lên vạch bếp cùng nhau</b>, đứng ngang hàng, chừa khoảng giữa nhỏ. Một người lên một người ở lại sẽ hở một đường chéo rất lớn. <button class="cue" data-cue="tha">Xem cả đội tiến lên</button></p>',
      '<p>Lớp đo “Độ cao qua lưới” cho thấy: cú bỏ nhỏ tốt qua lưới chỉ cao hơn mép lưới 10–30 cm và rơi xuống trước khi tới tầm đập. Cú thả bóng từ cuối sân đi quãng 11–12 m, phải lên đỉnh <em>trước</em> lưới để khi rơi qua lưới bóng đã đi xuống. <button class="cue" data-cue="tha">Xem đường bay</button> <button class="cue" data-cue="drive">So với cú đánh mạnh</button></p>'
    ] },
    antoan: { title: 'Chơi lâu dài, không chấn thương', t: [
      '<p>Pickleball nhẹ nhàng nhưng không vô hại. Chấn thương hay gặp: lật cổ chân, căng cơ bắp chân, đau khuỷu tay, và ngã khi lùi về sau đỡ bóng bổng.</p><ul><li>Khởi động 5–10 phút trước khi chơi.</li><li>Đi giày đế bám cho sân cứng, không đi giày chạy bộ đế dày cao.</li><li>Bóng bổng qua đầu: quay người chạy chéo về sau, <b>không đi giật lùi</b>.</li><li>Quả bóng ngoài tầm: buông. Một điểm số không đáng một cái chân.</li></ul>',
      '<p>Ngã giật lùi là kiểu ngã nguy hiểm nhất ở người lớn tuổi: đập hông, đập cổ tay, đập đầu. Tập thói quen hô <b>“của tôi / của bạn”</b> với đồng đội để hai người không lao vào cùng một quả. Mắt kính bảo hộ nên có – bóng nhựa cứng ở cự ly vạch bếp đến mắt rất nhanh.</p><p>Bài <a href="pickleball-lao-cuu-bong-hay-buong-bong.html">Pickleball: lao cứu bóng hay buông bóng?</a> phân tích kỹ một cú ngã gãy xương đùi khi lao theo bóng ngắn, và cách đứng để không phải lao.</p>',
      '<p>Nghiên cứu ở Mỹ cho thấy số ca gãy xương liên quan pickleball tăng mạnh theo số người chơi, phần lớn ở người trên 60 tuổi và nhiều nhất là do ngã (Ghattas và cộng sự, 2024). Môn này vẫn là lựa chọn vận động tốt: chơi đều giúp tăng sức bền và giao lưu. Điều cần là chuẩn bị đúng – thăng bằng, sức cơ đùi, và biết dừng.</p>'
    ] },
    xem: { title: 'Xem một trận như người trong nghề', t: [
      '<p>Lần tới xem một trận đôi, đừng nhìn bóng. Hãy nhìn <b>chân của bốn người</b>: đội nào lên được vạch bếp trước, đội đó thường thắng pha bóng.</p>',
      '<p>Đếm số quả bỏ nhỏ trong mỗi pha. Pha nào dài nhất? Ai là người “nóng ruột” đánh mạnh trước? Thường người đánh mạnh khi bóng còn thấp là người mất điểm. Nhìn thêm vị trí đứng lúc giao bóng: người đỡ giao đứng sâu cuối sân, đồng đội của họ đã đứng sẵn ở vạch bếp.</p>',
      '<p>Ở trình độ chuyên nghiệp, có những pha “đánh lén” (erne): người chơi nhảy qua góc bếp, đáp chân ngoài sân để vô lê sát lưới mà không phạm luật bếp. Và cú “ATP” đánh vòng ngoài cột lưới: bóng không cần bay qua trên lưới, chỉ cần rơi vào sân. Cả hai là hệ quả trực tiếp của luật bếp.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Bếp (kitchen)</b>: vùng 2,13 m sát lưới, không được vô lê khi đứng trong đó.</li><li><b>Vô lê</b>: đánh bóng khi bóng chưa chạm sân.</li><li><b>Bỏ nhỏ (dink)</b>: cú đánh nhẹ rơi vào bếp đối thủ.</li><li><b>Hai lần nảy</b>: quả giao và quả trả giao đều phải nảy.</li></ul>',
      '<ul><li><b>Vùng cấm vô lê (NVZ)</b>: tên chính thức của bếp; vạch bếp thuộc vùng này.</li><li><b>Giao thả bóng (drop serve)</b>: thả bóng cho nảy rồi giao.</li><li><b>Đổi giao (side out)</b>: quyền giao chuyển sang đối thủ.</li><li><b>Cú thả thứ ba (third shot drop)</b>: cú thứ ba của pha, đánh vồng vào bếp để tiến lên.</li><li><b>Đánh mạnh (drive)</b>: cú bóng thấp, nhanh.</li><li><b>Bóng bổng (lob)</b>: đánh vồng qua đầu người đứng ở bếp.</li></ul>',
      '<ul><li><b>Erne</b>: nhảy qua góc bếp để vô lê sát lưới.</li><li><b>ATP (around the post)</b>: đánh vòng ngoài cột lưới.</li><li><b>Tính mọi pha (rally scoring)</b>: pha nào cũng có điểm, bên nào thắng pha thì ghi.</li><li><b>Hỏng do đà (momentum)</b>: quán tính sau cú vô lê đưa người vào bếp.</li><li><b>Reset</b>: cú đánh nhẹ đưa bóng nhanh trở lại thành bóng chậm vào bếp.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới cầm vợt', icon: '🏓', intro: 'Bạn bè rủ tôi ra sân tuần sau. Tôi chỉ cần biết đứng đâu, giao thế nào, đếm điểm ra sao để không làm hỏng cuộc chơi.', order: ['san', 'giao', 'bep', 'antoan', 'loichoi', 'xem', 'thuatngu'],
      notes: { giao: 'Người mới: đừng xấu hổ khi đọc nhầm điểm – ai cũng nhầm “0 – 0 – 2” trong tuần đầu.', bep: 'Hai luật này là 80% những gì bạn cần nhớ trong buổi đầu.' } },
    { id: 'cau-long', name: 'Người chơi cầu lông, tennis', icon: '🏸', intro: 'Tôi quen đập mạnh, lên lưới chặn. Sang pickleball thì bị phạt lỗi bếp liên tục và đánh mạnh lại toàn mất điểm.', order: ['bep', 'loichoi', 'giao', 'san', 'xem', 'antoan', 'thuatngu'],
      notes: { bep: 'Thói quen lên sát lưới chặn bóng của bạn chính là thứ luật bếp sinh ra để ngăn.', loichoi: 'Người từ tennis sang thường thua những người bỏ nhỏ kiên nhẫn. Hãy tập “chịu” 10 quả bỏ nhỏ trước khi đánh mạnh.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi dạy nhóm người mới mỗi tối. Tôi cần trình tự dạy sao cho họ chơi được ngay mà không hình thành thói quen xấu.', order: ['bep', 'giao', 'loichoi', 'antoan', 'san', 'xem', 'thuatngu'],
      notes: { loichoi: 'Huấn luyện viên: dạy “tiến lên cùng nhau” trước khi dạy bất kỳ cú đánh đẹp nào.', antoan: 'Buổi đầu tiên nên có năm phút dạy cách chạy lùi chéo và câu hô “của tôi / của bạn”.' } },
    { id: 'tuoi-50', name: 'Người trên 50 tuổi', icon: '🌿', intro: 'Tôi muốn một môn vận động vui, có bạn chơi, nhưng không muốn chấn thương. Pickleball có hợp với tôi không?', order: ['antoan', 'san', 'giao', 'bep', 'loichoi', 'xem', 'thuatngu'],
      notes: { antoan: 'Từ 50 tuổi, hai việc nên làm trước khi mê môn này: tập thăng bằng một chân, và hỏi bác sĩ nếu có loãng xương hay bệnh tim.', loichoi: 'Bỏ nhỏ là lối chơi hợp với người lớn tuổi: ít chạy, nhiều tính toán.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một quả bóng nhẹ có lỗ, một cái lưới thấp ở giữa. Tôi muốn thấy vì sao đường bay lại quyết định chiến thuật.', order: ['loichoi', 'san', 'bep', 'giao', 'xem', 'antoan', 'thuatngu'],
      notes: { loichoi: 'Nhà vật lý: bóng có lỗ chịu lực cản lớn so với khối lượng, nên mất tốc độ nhanh – cú đánh mạnh từ xa đến nơi đã chậm đi nhiều.', san: 'Năm xăng-ti-mét lưới thấp hơn ở giữa đổi được cả một trường phái đánh chéo.' } }
  ],
  close: { title: 'Lời kết: quay lại cái lưới năm 1965', verb: 'ra sân', t: [
    '<p>Nếu năm 1965 cái lưới vẫn ở độ cao 1,52 m, có lẽ đã chẳng có pickleball – chỉ có một trò cầu lông chơi bằng vợt gỗ. Hạ lưới xuống làm trò chơi nhanh hơn, rồi luật bếp và hai lần nảy kéo nó chậm lại vừa đủ. Bây giờ bạn đã biết vì sao người chơi giỏi lại đánh nhẹ. <button class="cue" data-cue="open">Xem lại cái lưới hạ xuống</button></p>',
    '<p>Nhớ ba điều: giao từ dưới lên qua khỏi bếp; để bóng nảy hai lần đầu; vô lê thì chân ngoài bếp. Còn lại là kiên nhẫn và tiến lên cùng đồng đội. <button class="cue" data-cue="open">Phát lại khoảnh khắc 1965</button></p>',
    '<p>Pickleball là ví dụ hiếm hoi về một môn thể thao mà luật được thêm vào để làm trò chơi <em>chậm</em> đi. Mỗi luật là một phản ứng với điểm mạnh quá đà – lưới thấp, người cao, cú đập. Hiểu điều đó, bạn sẽ chơi bằng đầu chứ không chỉ bằng tay. <button class="cue" data-cue="open">Xem lại hai độ cao lưới</button></p>'
  ], challenge: [
    '<p>Buổi tới: chơi một ván chỉ được bỏ nhỏ trong bếp (cả bốn người đứng ở vạch bếp). Đếm xem pha dài nhất được bao nhiêu quả.</p>',
    '<p>Tự đọc điểm to rõ trước mỗi lần giao suốt một trận. Thử 10 cú thả thứ ba, đếm bao nhiêu quả rơi vào bếp mà không bị đập.</p>',
    '<p>Quay video một ván, đếm số lần đội bạn lên vạch bếp cùng nhau và số điểm thắng – thua ứng với mỗi trường hợp. So sánh sau 4 tuần.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Có bệnh tim, huyết áp chưa ổn định, loãng xương, mới mổ khớp: hỏi bác sĩ trước khi chơi đều đặn.</li><li>Đau ngực, khó thở, choáng váng khi chơi: dừng ngay. Cấp cứu: 115.</li><li>Bài viết mang tính giới thiệu, không thay thế huấn luyện viên hay lời khuyên y tế. Sân và người trong minh họa là hình vẽ tự dựng.</li></ul>',
  next: [
    ['Cú thả thứ ba: tập thế nào cho đúng', 'Bài tập 15 phút, đo được số quả rơi vào bếp.'],
    ['Pickleball và tennis: chuyển môn không chấn thương', 'Những thói quen cần bỏ và giữ.'],
    ['Mười phút thăng bằng trước khi ra sân', 'Cho người trên 45 tuổi.']
  ]
};
window.GUIDE.deep = {
  san: [
    ['Số liệu: sân, lưới, vợt và bóng', '<table class="mini"><tr><th>Thông số</th><th>Giá trị</th><th>Gốc</th></tr><tr><td>Sân</td><td>6,10 × 13,41 m</td><td>20 × 44 ft</td></tr><tr><td>Vùng bếp</td><td>2,13 m mỗi bên</td><td>7 ft</td></tr><tr><td>Lưới ở cột / ở giữa</td><td>0,91 / 0,86 m</td><td>36 / 34 in</td></tr><tr><td>Vợt</td><td>dài + rộng ≤ 61 cm, dài ≤ 43 cm</td><td>24 / 17 in</td></tr><tr><td>Bóng</td><td>đường kính ≈ 7,3–7,5 cm, nặng ≈ 22–26,5 g</td><td>luật thiết bị USA Pickleball</td></tr></table><p>Số liệu theo luật chính thức USA Pickleball; inch, feet đổi ra mét và làm tròn.</p>'],
    ['Lịch sử: cái tên “pickle”', '<p>Có hai giai thoại. Một: Joan Pritchard đặt tên theo “pickle boat” – chiếc thuyền của đội chèo ghép từ những người thừa ở các đội khác, giống trò chơi ghép từ đồ của nhiều môn. Hai: theo tên con chó Pickles của nhà Pritchard. USA Pickleball cho biết con chó sinh năm 1968, sau khi trò chơi đã có tên, nên ủng hộ giai thoại chiếc thuyền.</p>']
  ],
  giao: [
    ['Cơ chế: vì sao bên đỡ giao thắng nhiều hơn?', '<div class="calc">Bên giao: giao → chờ bóng trả về nảy → mới được tiến lên.<br>Bên đỡ: trả giao xong là tiến lên ngay.<br>Ví dụ giả định: bên giao thắng mỗi pha với xác suất p = 0,45.<br>Số điểm một người giao ghi được trước khi mất lượt = p / (1 − p) = 0,45 / 0,55 ≈ 0,8<br>Cả đội (hai người giao) ≈ 1,6 điểm mỗi vòng giao.</div><p>Vì thế cách đếm truyền thống làm ván kéo dài: rất nhiều pha kết thúc mà không ai có điểm.</p>'],
    ['Tranh luận: tính mọi pha hay giữ cách cũ?', '<p class="debate"><b>Một phía:</b> tính mọi pha làm trận ngắn, dễ xếp lịch, dễ hiểu với khán giả mới; nhiều giải chuyên nghiệp đã dùng. <b>Phía kia:</b> cách cũ tạo ra những màn “giành lại quyền giao” rất kịch tính, và luật 2026 vẫn hạn chế tính mọi pha ở một số giải vô địch. Chưa có câu trả lời chung – mỗi giải tự chọn.</p>']
  ],
  bep: [
    ['Số liệu: lỗi bếp hay gặp', '<table class="mini"><tr><th>Tình huống</th><th>Lỗi?</th></tr><tr><td>Vô lê, mũi giày chạm vạch bếp</td><td>Lỗi</td></tr><tr><td>Vô lê ngoài bếp, đà kéo bước vào bếp sau khi bóng chết</td><td>Lỗi</td></tr><tr><td>Vào bếp đánh quả đã nảy</td><td>Không lỗi</td></tr><tr><td>Đứng trong bếp khi bóng chưa tới, bước ra rồi mới vô lê</td><td>Không lỗi, nếu hai chân đã chạm đất ngoài bếp</td></tr><tr><td>Nhảy qua góc bếp, đáp ngoài sân rồi vô lê (erne)</td><td>Không lỗi</td></tr></table>'],
    ['Lịch sử: luật cũ đã từng khác', '<p>Luật hai lần nảy và vùng bếp có từ những năm đầu, khi nhóm Bainbridge nhận ra người đứng sát lưới đập bóng quá dễ. Luật giao bóng thay đổi nhiều lần; giao thả bóng được cho thử từ năm 2021 rồi đưa hẳn vào luật từ 2022, giúp người mới khỏi lo bị bắt lỗi tư thế giao.</p>']
  ],
  loichoi: [
    ['Cơ chế: vì sao bóng có lỗ bay chậm', '<div class="calc">Lực cản F = ½·ρ·Cd·A·v²<br>Tốc độ giới hạn khi rơi: v = √(2mg / (ρ·Cd·A))<br>Bóng pickleball (m ≈ 0,026 kg, đường kính 7,4 cm, Cd ≈ 0,5 – giả định): v ≈ 14 m/s<br>Bóng tennis (m ≈ 0,058 kg, đường kính 6,7 cm, Cd ≈ 0,55): v ≈ 22 m/s<br>→ Bóng pickleball nhẹ so với kích thước, mất tốc độ nhanh hơn nhiều.</div><p>Hệ số cản Cd thật của bóng có lỗ thay đổi theo hướng lỗ và tốc độ; con số trên là ví dụ giả định để thấy xu hướng.</p>'],
    ['Tranh luận: bỏ nhỏ hay đánh mạnh?', '<p class="debate"><b>Một phía:</b> lối đánh mạnh (“bangers”) gây áp lực, hợp với người trẻ có phản xạ tốt, và ở sân ngoài trời có gió thì bỏ nhỏ khó kiểm soát. <b>Phía kia:</b> lối bỏ nhỏ kiên nhẫn thắng được người mạnh hơn, ít chấn thương hơn. Trình độ cao thường pha trộn: bỏ nhỏ chờ một quả cao, rồi mới tăng tốc.</p>']
  ],
  antoan: [
    ['Số liệu: ai hay bị chấn thương', '<p>Phân tích dữ liệu cấp cứu ở Mỹ 2002–2022 (Ghattas và cộng sự, Orthop J Sports Med 2024) cho thấy gãy xương do pickleball tăng mạnh theo số người chơi, tuổi trung bình người bị gãy khoảng 66, đa số do ngã. Khoảng 92% do té ngã, khoảng 69% là nữ; hay gặp nhất là cổ tay, cẳng tay.</p>']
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
