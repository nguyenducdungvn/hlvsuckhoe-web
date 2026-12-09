/* Nội dung bài "Bóng chuyền cho người mới: ba chạm và một vòng xoay" – khung hiển thị ở js/guide.js, minh họa SVG ở stage-bong-chuyen.js
   Viết 10/12/2026. Luật theo FIVB 2025–2028. */
window.GUIDE = {
  slug: 'bong-chuyen-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: một set ở Phuket', t: [
    '<p>Ngày 23/8/2025, ở Phuket (Thái Lan), tuyển bóng chuyền nữ Việt Nam bước vào trận đầu tiên trong lịch sử ở giải vô địch thế giới. Đối thủ là Ba Lan, đội đứng thứ ba thế giới. Không ai nghĩ các cô gái Việt sẽ thắng nổi một set.</p><p>Vậy mà set đầu kết thúc <b>25 – 23</b> cho Việt Nam. Ba Lan thắng ba set sau, nhưng set ấy được báo chí gọi là “set thắng lịch sử”. <button class="cue" data-cue="open">Xem một pha ghi điểm (hình vẽ minh họa)</button></p>',
    '<p>23/8/2025, bảng G giải vô địch thế giới nữ ở Phuket. Lần đầu dự giải, Việt Nam gặp Ba Lan – hạng 3 thế giới. Set 1: Việt Nam thắng 25 – 23. Ba set sau Ba Lan áp đảo (25 – 10, 25 – 12, 25 – 22) và thắng 3 – 1. Vi Thị Như Quỳnh ghi 20 điểm; chủ công Magdalena Stysiak của Ba Lan ghi 29.</p><p>Một đội thấp hơn, thua nhiều hơn về sức bật, vẫn thắng được một set. Bóng chuyền cho phép điều đó vì nó không phải môn của một người: mỗi điểm là <b>ba chạm của ba người</b>. <button class="cue" data-cue="open">Xem ba chạm</button></p>',
    '<p>Theo Volleyball World, Ba Lan thắng 3 – 1 (23 – 25, 25 – 10, 25 – 12, 25 – 22). Đó là lần đầu tuyển nữ Việt Nam dự giải vô địch thế giới; cả ba trận vòng bảng đều thua, nhưng set thắng Ba Lan là set đầu tiên của bóng chuyền Việt Nam ở sân chơi này.</p><p>Bài này đọc bóng chuyền qua ba thứ làm nên một set như thế: <b>ba chạm</b>, <b>vòng xoay</b> và cách <b>tính điểm mọi pha</b> – thứ khiến một chuỗi ba bốn điểm liền có thể lật cả set. <button class="cue" data-cue="open">Bắt đầu</button></p>'
  ] },
  beauty: { title: 'Vẻ đẹp: không ai được giữ bóng', t: [
    '<p>Trong bóng chuyền, không ai được cầm bóng, không ai được chạm bóng hai lần liền. Mỗi đội có tối đa ba chạm để đưa bóng qua lưới. Muốn ghi điểm, cả đội phải tin nhau.</p><p>Ở Việt Nam, bóng chuyền là môn của sân đình, sân cơ quan, sân trường. Nhiều người lớn tuổi chơi <b>bóng chuyền hơi</b> – bóng nhẹ, mềm, ít đau tay – để giữ sức khỏe và gặp bạn bè.</p>',
    '<p>Ba chạm tạo ra một nhịp riêng: <b>đỡ – chuyền – đập</b>. Người đỡ biến cú giao khó thành quả bóng dễ; người chuyền hai biến quả bóng dễ thành cơ hội; người đập biến cơ hội thành điểm. Nếu một mắt xích yếu, cả chuỗi gãy.</p><p>Và có vòng xoay: sau mỗi lần giành lại quyền giao, cả đội xoay một vị trí. Ai cũng phải lên lưới, ai cũng phải xuống hàng sau. Không có chỗ cho người chỉ biết đập.</p>',
    '<p>Bóng chuyền là một trong số ít môn đồng đội mà luật cấm giữ bóng tuyệt đối. Mọi chiến thuật đều phải được thực hiện trong vài phần mười giây của mỗi lần chạm. Vì thế chuyền hai được gọi là “bộ não”: họ quyết định gần như mọi đường tấn công.</p><p>Vòng xoay buộc mỗi đội có sáu “đội hình” khác nhau trong một set. Huấn luyện viên giỏi biết đội mình mạnh ở vòng nào, yếu ở vòng nào – như biết điểm yếu của chính mình.</p>'
  ] },
  blocks: {
    san: { title: 'Sân, lưới và bóng', t: [
      '<p>Sân dài 18 m, rộng 9 m, chia đôi bằng lưới. Lưới nam cao <b>2,43 m</b>, nữ <b>2,24 m</b>. Mỗi nửa sân có một vạch cách lưới 3 m gọi là <b>vạch tấn công</b>. <button class="cue" data-cue="san">Xem sân từ trên cao</button> <button class="cue" data-cue="ngang">Xem lưới từ bên hông</button></p><p>Mỗi đội 6 người trên sân. Bóng nặng chừng 260–280 g.</p>',
      '<p>Vạch tấn công chia nửa sân thành vùng trước (sát lưới) và vùng sau. Ba người đứng hàng trên, ba người hàng dưới. Hai cột ăng-ten trên lưới đánh dấu khoảng bóng được bay qua; bóng đi ngoài ăng-ten là hỏng. <button class="cue" data-cue="lop3m">Bật vùng tấn công</button></p><p>Bóng chạm vạch biên là bóng trong. Người chơi được ra ngoài sân để cứu bóng.</p>',
      '<p>Lưới nam 2,43 m là con số đổi từ 8 feet; lưới nữ 2,24 m. Bóng chu vi 65–67 cm, nặng 260–280 g, áp suất 0,30–0,325 kg/cm². Ở giải FIVB, vùng tự do quanh sân rộng ít nhất 5 m ở biên dọc và 6,5 m ở biên ngang – để cứu bóng ngoài sân an toàn. <button class="cue" data-cue="nam">Lưới nam</button> <button class="cue" data-cue="nu">Lưới nữ</button></p>'
    ] },
    bacham: { title: 'Ba chạm: đỡ, chuyền, đập', t: [
      '<p>Mỗi đội được chạm bóng tối đa <b>ba lần</b> rồi phải đưa sang bên kia. Một người không được chạm hai lần liền.</p><ul><li><b>Đỡ (đệm bóng)</b>: hai cẳng tay ghép lại, đỡ cú giao.</li><li><b>Chuyền</b>: chuyền hai đưa bóng lên cao bằng đầu ngón tay.</li><li><b>Đập</b>: bật nhảy, đánh bóng cắm xuống sân đối thủ.</li></ul><p><button class="cue" data-cue="bacham">Xem ba chạm</button> <button class="cue" data-cue="cham4">Thử chạm lần thứ tư</button></p>',
      '<p>Chạm thứ nhất thường bằng đệm: an toàn, dễ kiểm soát hướng. Chạm thứ hai bằng chuyền bước cao tay: chính xác. Chạm thứ ba: đập, bỏ nhỏ, hoặc đẩy bóng qua. Bóng chạm người chặn bóng (chắn) <b>không tính</b> vào ba chạm. <button class="cue" data-cue="bacham">Xem lại</button></p><p>Cái giá của mỗi lựa chọn: đập mạnh ghi điểm nhanh nhưng dễ bị chắn dội lại; bỏ nhỏ qua tay chắn bất ngờ nhưng chậm, dễ bị cứu.</p>',
      '<p>Chuyền hai đứng gần lưới, thường lệch phải. Họ có vài phần mười giây để chọn: chuyền cao ra biên trái cho chủ công, chuyền nhanh ở giữa cho phụ công, hay chuyền ngược ra sau cho đối chuyền. Đội chắn bên kia cố đoán – mỗi đường chuyền là một ván cờ. Lớp đo <b>⏱ Thời gian bóng bay</b> cho thấy chênh lệch giữa bóng cao và bóng nhanh. <button class="cue" data-cue="bacham">Xem với lớp đo</button></p>'
    ] },
    xoay: { title: 'Vòng xoay và vị trí', t: [
      '<p>Sáu vị trí được đánh số 1 đến 6. Người ở <b>vị trí 1</b> (góc phải hàng sau) là người giao bóng. Mỗi lần đội bạn giành lại quyền giao, cả đội <b>xoay một bước theo chiều kim đồng hồ</b>. <button class="cue" data-cue="xoay">Xoay một lượt</button></p><p>Nhờ vậy ai cũng có lúc lên lưới, có lúc giao bóng.</p>',
      '<p>Lúc đối thủ giao bóng, đội bạn (bên đỡ giao) phải đứng đúng thứ tự: người hàng sau đứng sau người hàng trên cùng cột; trong mỗi hàng, trái – giữa – phải đúng thứ tự. Đứng sai là mất điểm. <button class="cue" data-cue="saivitri">Thử đứng sai khi đỡ giao</button> <button class="cue" data-cue="lopxoay">Xem các cặp phải giữ thứ tự</button></p><p>Từ luật 2025, <b>bên giao bóng</b> được đứng tự do; bóng rời tay người giao thì cả hai đội chạy đâu cũng được. <button class="cue" data-cue="tudo">Xem bên giao đứng tự do</button></p>',
      '<p>Người hàng sau không được bật nhảy từ trong vùng tấn công để đập bóng khi bóng cao hơn mép lưới, cũng không được chắn bóng. Muốn đập từ hàng sau, họ phải giậm nhảy từ sau vạch 3 m. <button class="cue" data-cue="hangsau">Thử đập sai từ hàng sau</button></p><p>Luật FIVB 2025–2028 bỏ yêu cầu xếp đúng vị trí với bên giao bóng – một thay đổi lớn: chuyền hai không còn phải “trốn” sau đồng đội rồi mới chạy về chỗ, đội giao có thể đứng sẵn theo đội hình phòng thủ.</p>'
    ] },
    diem: { title: 'Tính điểm: pha nào cũng có điểm', t: [
      '<p>Pha bóng nào cũng có người được điểm. Set đến <b>25 điểm</b>, phải hơn 2 điểm. Trận đấu 5 set, ai thắng 3 set trước thì thắng; set thứ 5 chỉ đến 15. <button class="cue" data-cue="diem">Thử tính điểm và xoay</button></p>',
      '<p>Đội giao bóng thắng pha: được điểm, người cũ giao tiếp. Đội đỡ giao thắng pha: được điểm, giành quyền giao <b>và xoay một bước</b>. Vì thế các bình luận viên hay nói “đội này đang kẹt ở vòng xoay số…”: họ không giành được điểm khi đỡ giao nên không xoay được. <button class="cue" data-cue="diem">Bấm thử</button></p>',
      '<p>Cách tính mọi pha (rally point) được dùng từ năm 1999, thay cho cách cũ chỉ bên giao ghi điểm, set 15. Nó làm trận đấu ngắn và dễ dự đoán thời gian cho truyền hình. Hệ quả toán học: chênh lệch nhỏ ở mỗi pha được khuếch đại thành chênh lệch lớn ở cả set – xem hộp Đào sâu.</p>'
    ] },
    vaitro: { title: 'Vai trò trên sân và libero', t: [
      '<p>Một đội thường có: <b>chuyền hai</b> (bộ não), hai <b>chủ công</b> (đập biên trái), hai <b>phụ công</b> (đập nhanh và chắn ở giữa), một <b>đối chuyền</b> (đập biên phải), và <b>libero</b> – người mặc áo khác màu, chuyên đỡ bóng ở hàng sau. <button class="cue" data-cue="libero">Cho libero vào sân</button></p>',
      '<p>Libero chỉ chơi hàng sau, không được giao bóng (theo luật FIVB), không được đập khi bóng cao hơn lưới, không được chắn. Libero vào thay người hàng sau không giới hạn số lần, thường thay cho phụ công. Libero ra đời năm 1998 để những người thấp mà đỡ giỏi có chỗ trên sân. <button class="cue" data-cue="libero">Xem libero</button></p>',
      '<p>Sơ đồ phổ biến là <b>5-1</b>: năm người tấn công, một chuyền hai. Chuyền hai và đối chuyền đứng đối diện nhau trong vòng xoay, nên luôn có một người ở hàng trên. Khi chuyền hai ở hàng sau, họ phải chạy lên lưới để chuyền – trước 2025 phải chờ bóng giao rời tay; nay khi đội mình giao, họ được đứng sẵn.</p>'
    ] },
    antoan: { title: 'Chơi an toàn, chơi lâu', t: [
      '<p>Chấn thương hay gặp nhất là <b>lật cổ chân</b> khi đáp xuống chân người khác dưới lưới. Rồi đến đau gối do bật nhảy nhiều, đau vai do đập bóng, trật ngón tay khi chắn.</p><ul><li>Khởi động kỹ cổ chân, gối, vai.</li><li>Tập đáp đất hai chân, gối hơi khuỵu.</li><li>Đừng lao qua vạch giữa sân dưới lưới.</li></ul>',
      '<p>Luật cho phép chân chạm sân đối thủ nếu một phần bàn chân vẫn ở trên vạch giữa và không cản trở họ – nhưng chính vùng ấy là nơi hay lật cổ chân nhất. Tập thăng bằng một chân vài phút mỗi ngày giúp giảm lật cổ chân tái phát.</p><p>Người lớn tuổi nên bắt đầu bằng bóng chuyền hơi: bóng nhẹ, ít va đập cẳng tay và ngón tay.</p>',
      '<p>Nghiên cứu ở các đội bóng chuyền cho thấy phần lớn ca lật cổ chân xảy ra ở vùng lưới khi đáp xuống chân người khác (Bahr và Bahr, 1997), và chương trình tập thăng bằng làm giảm số ca lật cổ chân, nhất là ở người từng bị (Verhagen và cộng sự, 2004). Đau gối kéo dài phía dưới xương bánh chè (“gối người nhảy”) cần nghỉ và tập đúng cách, đừng cố chơi qua cơn đau.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đệm bóng</b>: đỡ bằng hai cẳng tay ghép.</li><li><b>Chuyền hai</b>: người chuyền bóng cho đồng đội đập.</li><li><b>Đập</b>: bật nhảy đánh bóng mạnh qua lưới.</li><li><b>Chắn</b>: nhảy giơ tay cao sát lưới để chặn cú đập.</li><li><b>Vị trí 1–6</b>: chỗ đứng trên sân, vị trí 1 giao bóng.</li></ul>',
      '<ul><li><b>Vạch tấn công</b>: vạch cách lưới 3 m.</li><li><b>Libero</b>: người chuyên phòng thủ hàng sau, áo khác màu.</li><li><b>Chủ công, phụ công, đối chuyền</b>: vai trò tấn công ở biên trái, giữa, biên phải.</li><li><b>Lỗi vị trí</b>: bên đỡ giao đứng sai thứ tự lúc giao bóng.</li><li><b>Bốn chạm</b>: chạm bóng quá ba lần.</li><li><b>Ăng-ten</b>: hai cột trên lưới giới hạn khoảng bóng bay qua.</li></ul>',
      '<ul><li><b>5-1</b>: sơ đồ năm người tấn công, một chuyền hai.</li><li><b>Bóng nhanh</b>: chuyền thấp, phụ công đập ngay.</li><li><b>Đập hàng sau</b>: giậm nhảy sau vạch 3 m.</li><li><b>Rally point</b>: cách tính mọi pha đều có điểm.</li><li><b>Đỡ bước một</b>: chạm đầu tiên sau cú giao của đối thủ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người mới xem trên tivi', icon: '📺', intro: 'Tôi hay xem tuyển nữ Việt Nam thi đấu nhưng không hiểu vì sao trọng tài thổi còi giữa chừng, vì sao người áo khác màu cứ ra vào.', order: ['san', 'diem', 'bacham', 'vaitro', 'xoay', 'antoan', 'thuatngu'],
      notes: { vaitro: 'Người áo khác màu chính là libero – người đỡ bóng giỏi nhất đội, được ra vào không giới hạn.', xoay: 'Còi thổi ngay lúc giao bóng thường là lỗi vị trí – đội đỡ giao đứng sai thứ tự.' } },
    { id: 'phong-trao', name: 'Người chơi phong trào', icon: '🏐', intro: 'Chiều nào tôi cũng ra sân cơ quan. Tôi muốn chơi đúng luật hơn, đỡ tốt hơn, và không bị lật cổ chân nữa.', order: ['bacham', 'antoan', 'xoay', 'san', 'diem', 'vaitro', 'thuatngu'],
      notes: { bacham: 'Người chơi phong trào hay mất điểm nhất ở chạm thứ nhất. Đỡ bóng lên cao, vào giữa sân – đừng cố đỡ thẳng về lưới.', antoan: 'Sân phong trào thường thiếu vùng tự do. Dọn ghế, xe, chai nước ra xa biên trước khi chơi.' } },
    { id: 'chuyen-hai', name: 'Chuyền hai', icon: '🎯', intro: 'Tôi chạm bóng ở mọi pha. Tôi muốn hiểu sâu luật vị trí mới và cách làm khó đội chắn.', order: ['xoay', 'bacham', 'vaitro', 'diem', 'san', 'antoan', 'thuatngu'],
      notes: { xoay: 'Chuyền hai được lợi nhất từ luật 2025: khi đội mình giao, bạn đứng sẵn ở vị trí chuyền.', bacham: 'Bóng càng nhanh thì đội chắn càng ít thời gian đoán – nhưng sai số cho phép của bạn cũng nhỏ đi.' } },
    { id: 'hlv', name: 'Huấn luyện viên', icon: '📋', intro: 'Tôi cần một cách giải thích vòng xoay và luật vị trí cho học trò mới mà không mất cả buổi bên bảng.', order: ['xoay', 'diem', 'bacham', 'vaitro', 'antoan', 'san', 'thuatngu'],
      notes: { xoay: 'Huấn luyện viên: cho học trò tự xoay trên sân minh họa, rồi bật lớp “các cặp phải giữ thứ tự”.', antoan: 'Mười phút thăng bằng và đáp đất trong mỗi buổi tập là khoản đầu tư rẻ nhất chống lật cổ chân.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một quả bóng 270 gam, một cái lưới cao 2,43 mét, một cú đập hơn trăm cây số giờ. Tôi muốn tính xem người đỡ có bao nhiêu thời gian.', order: ['bacham', 'san', 'diem', 'xoay', 'vaitro', 'antoan', 'thuatngu'],
      notes: { bacham: 'Nhà vật lý: một cú đập 30 m/s đi hết 9 m trong khoảng 0,3 giây – gần bằng thời gian phản xạ của con người.', diem: 'Thắng 52% số pha nghe chẳng nhiều, nhưng tính mọi pha khuếch đại nó thành khoảng 61% cơ hội thắng set.' } }
  ],
  close: { title: 'Lời kết: quay lại set đấu ở Phuket', verb: 'ra sân', t: [
    '<p>25 – 23. Một set thắng đội hạng ba thế giới không đến từ một cú đập thần kỳ, mà từ hàng chục lần đỡ – chuyền – đập trọn vẹn, và vài lần đối thủ mắc lỗi. Lần tới xem bóng chuyền, hãy đếm ba chạm của mỗi pha. <button class="cue" data-cue="open">Xem lại pha ghi điểm</button></p>',
    '<p>Bạn đã biết: ba chạm, vòng xoay, tính mọi pha, libero, và luật vị trí mới. Lần tới xem tuyển Việt Nam, hãy để ý vòng xoay nào đội mình hay mất điểm. <button class="cue" data-cue="open">Phát lại pha bóng</button></p>',
    '<p>Một đội chỉ cần thắng 52% số pha là đã có khoảng 70% cơ hội thắng trận. Ở Phuket, Việt Nam làm được điều đó trong một set; ba set sau, Ba Lan ổn định hơn hẳn. Tính mọi pha là một cái kính phóng đại: nó thưởng cho sự ổn định qua từng pha. Đó cũng là bài học cho người tập: đều đặn quan trọng hơn bùng nổ. <button class="cue" data-cue="open">Xem lại</button></p>'
  ], challenge: [
    '<p>Xem một set bóng chuyền, mỗi pha đếm xem đội tấn công dùng mấy chạm. Có bao nhiêu pha đủ ba chạm?</p>',
    '<p>Ra sân, nhờ bạn ghi lại: 20 lần đỡ giao, bao nhiêu quả lên cao vào khu vực chuyền hai? Tập một tuần rồi đo lại.</p>',
    '<p>Xem một trận đỉnh cao, ghi lại tỉ số theo từng vòng xoay của một đội. Vòng nào đội đó thắng nhiều pha nhất khi đỡ giao?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Đau gối, đau vai kéo dài khi bật nhảy hoặc đập bóng: nghỉ và đi khám, đừng cố chơi qua cơn đau.</li><li>Lật cổ chân sưng nhiều, không chịu được sức nặng: chườm lạnh, kê cao, đi khám. Đau ngực, khó thở khi chơi: dừng ngay, gọi 115.</li><li>Bài viết mang tính giới thiệu, không thay thế huấn luyện viên hay lời khuyên y tế. Pha bóng trong minh họa là hình vẽ tự dựng, không phải pha bóng thật.</li></ul>',
  next: [
    ['Bóng chuyền hơi cho người trung niên', 'Luật riêng, cách tập, và vì sao nó hợp với khớp gối.'],
    ['Đệm bóng đúng cách trong 15 phút', 'Bài tập một mình với bức tường, đo được tiến bộ.'],
    ['Bóng chuyền bãi biển: hai người, không chỗ trốn', 'Luật khác gì bóng chuyền trong nhà.']
  ]
};
window.GUIDE.deep = {
  san: [
    ['Số liệu: sân, lưới, bóng', '<table class="mini"><tr><th>Thông số</th><th>Giá trị</th></tr><tr><td>Sân</td><td>18 × 9 m</td></tr><tr><td>Vạch tấn công</td><td>cách lưới 3 m</td></tr><tr><td>Lưới nam / nữ</td><td>2,43 m / 2,24 m</td></tr><tr><td>Ăng-ten</td><td>nhô cao 80 cm trên mép lưới</td></tr><tr><td>Bóng</td><td>chu vi 65–67 cm, nặng 260–280 g</td></tr><tr><td>Vùng tự do (giải FIVB)</td><td>≥ 5 m biên dọc, ≥ 6,5 m biên ngang</td></tr></table><p>Theo Luật bóng chuyền chính thức FIVB 2025–2028.</p>'],
    ['Lịch sử: “mintonette”', '<p>Năm 1895, William G. Morgan, giám đốc thể chất của YMCA ở Holyoke (Massachusetts, Mỹ), chế ra một trò chơi nhẹ hơn bóng rổ cho những người đàn ông trung niên, gọi là “mintonette”. Đầu năm 1896, khi Morgan trình diễn ở hội nghị YMCA tại Springfield, giáo sư Alfred Halstead nhận xét người chơi cứ “vô lê” bóng qua lại, và đề nghị tên “volley ball”. Sáu người mỗi đội có từ năm 1918; giới hạn ba chạm có từ năm 1922 (FIVB).</p>']
  ],
  bacham: [
    ['Cơ chế: người đỡ có bao nhiêu thời gian?', '<div class="calc">Ví dụ giả định: cú đập rời tay ở độ cao 3,1 m, cách lưới 1 m,<br>bóng đi 9 m tới người đỡ ở hàng sau với tốc độ trung bình 30 m/s (108 km/h)<br>t = 9 / 30 = 0,30 s<br>Thời gian phản ứng đơn giản của người: khoảng 0,2–0,25 s<br>→ còn chưa tới 0,1 s để đưa tay. Người đỡ phải đoán hướng trước khi bóng rời tay.</div><p>Vì thế đội phòng thủ đứng theo vị trí của tay chắn: tay chắn che một phần sân, người đỡ đứng ở “bóng” còn lại.</p>'],
    ['Tranh luận: chuyền nhanh hay chuyền cao?', '<p class="debate"><b>Một phía:</b> chuyền nhanh làm đội chắn không kịp ghép người, hiệu quả tấn công cao. <b>Phía kia:</b> chuyền nhanh đòi chạm thứ nhất hoàn hảo; khi đỡ giao kém, chuyền cao ra biên an toàn hơn, cho chủ công thời gian nhìn tay chắn. Đội mạnh dùng cả hai tùy chất lượng chạm thứ nhất.</p>']
  ],
  xoay: [
    ['Số liệu: luật vị trí 2025–2028', '<table class="mini"><tr><th>Thời điểm</th><th>Bên giao</th><th>Bên đỡ giao</th></tr><tr><td>Lúc người giao chạm bóng (trước 2025)</td><td>phải đúng thứ tự</td><td>phải đúng thứ tự</td></tr><tr><td>Lúc người giao chạm bóng (từ 2025)</td><td>đứng tự do</td><td>phải đúng thứ tự</td></tr><tr><td>Sau khi bóng được giao</td><td>tự do</td><td>tự do</td></tr></table><p>Luật 7.4 (FIVB 2025–2028). Thứ tự: 4 ở trái 3, 3 ở trái 2; 5 trái 6, 6 trái 1; 1 sau 2, 6 sau 3, 5 sau 4 – xét theo vị trí bàn chân chạm sân.</p>'],
    ['Tranh luận: bỏ lỗi vị trí cho bên giao có làm mất bản sắc?', '<p class="debate"><b>Một phía:</b> luật mới bớt những tiếng còi khó hiểu với khán giả, giúp đội giao vào thế phòng thủ nhanh hơn, pha bóng dài hơn. <b>Phía kia:</b> vòng xoay là nét riêng của bóng chuyền; nới cho bên giao làm giảm cái giá của vòng xoay yếu, có lợi cho đội nhiều ngôi sao. Còn quá sớm để kết luận.</p>']
  ],
  diem: [
    ['Cơ chế: tính mọi pha khuếch đại chênh lệch nhỏ', '<div class="calc">Giả định mỗi pha độc lập, đội A thắng mỗi pha với xác suất p.<br>Xác suất thắng set 25 điểm (hơn 2 điểm):<br>p = 0,50 → 50%<br>p = 0,52 → khoảng 61%<br>p = 0,55 → khoảng 76%<br>Xác suất thắng trận 5 set (set 5 đến 15): p = 0,52 → khoảng 70%; p = 0,55 → khoảng 90%</div><p>Tính bằng phép đệ quy trên tỉ số, bỏ qua lợi thế giao bóng – là ví dụ giả định để thấy xu hướng.</p>'],
    ['Lịch sử: từ 15 điểm đến 25 điểm', '<p>Trước 1999, chỉ bên giao mới ghi điểm và set đến 15; có trận kéo dài rất lâu, khó cho truyền hình. Libero (1998) và tính mọi pha (1999) là hai thay đổi lớn nhất của bóng chuyền hiện đại. Bóng chuyền vào Olympic năm 1964 ở Tokyo; đội nữ Nhật Bản giành huy chương vàng đầu tiên ngay trên sân nhà.</p>']
  ],
  antoan: [
    ['Số liệu: chấn thương thường gặp', '<table class="mini"><tr><th>Chấn thương</th><th>Hay xảy ra khi</th></tr><tr><td>Lật cổ chân</td><td>đáp xuống chân người khác ở vùng lưới</td></tr><tr><td>Gối người nhảy</td><td>bật nhảy lặp lại nhiều, tăng khối lượng tập đột ngột</td></tr><tr><td>Đau vai</td><td>đập bóng, giao bóng mạnh lặp lại</td></tr><tr><td>Trật, bong gân ngón tay</td><td>chắn bóng, chuyền sai tư thế</td></tr></table><p>Bahr R, Bahr IA. Scand J Med Sci Sports 1997; Verhagen E và cộng sự. Am J Sports Med 2004.</p>']
  ]
};
/* Mục cố định "Phổ biến ở đâu – giải nào để xem" (quy tắc viết bài từ 9/12/2026) */
window.GUIDE.where = {
 "title": "Phổ biến ở đâu – giải nào để xem",
 "t": [
  "<p>Bóng chuyền mạnh ở <b>Brazil, Ý, Ba Lan, Nhật, Thổ Nhĩ Kỳ, Mỹ, Trung Quốc</b>. Ở Đông Nam Á, <b>Thái Lan</b> (nhất là đội nữ) và Việt Nam là hai nền bóng chuyền mạnh nhất.</p><p>Lý do: chỉ cần một cái lưới và một khoảng sân nhỏ, mười hai người cùng chơi được, không va chạm người – hợp sân trường, sân cơ quan, sân đình.</p>",
  "<p>Bóng chuyền ra đời ở Mỹ năm 1895 trong hội YMCA và theo các hội YMCA, rồi quân đội Mỹ, lan ra khắp thế giới. Ở Việt Nam, đây là môn phong trào quen thuộc từ nhiều chục năm; năm 2025 đội nữ lần đầu dự giải vô địch thế giới (ở Thái Lan) và lần đầu thắng Thái Lan ở một chặng SEA V.League.</p>",
  "<p>Từ 2025, giải vô địch thế giới của FIVB tổ chức hai năm một lần với 32 đội; kỳ nữ 2027 do Mỹ và Canada đăng cai. Volleyball Nations League (VNL) diễn ra hằng năm từ khoảng tháng 5 đến tháng 7, là nơi dễ xem các đội mạnh nhất đấu nhau thường xuyên.</p>"
 ],
 "events": [
  [
   "Volleyball Nations League (VNL)",
   "hằng năm, khoảng tháng 5–7",
   "nhiều nước",
   "nền tảng Volleyball TV và kênh YouTube Volleyball World (tóm tắt)"
  ],
  [
   "Giải vô địch thế giới (FIVB)",
   "2 năm một lần; nữ 2027",
   "Mỹ và Canada (nữ 2027)",
   "kênh YouTube Volleyball World; đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ],
  [
   "Bóng chuyền Olympic",
   "4 năm một lần; Los Angeles 2028",
   "Mỹ",
   "đài và nền tảng có bản quyền tại Việt Nam (bản quyền đổi theo mùa – tìm “tên giải + bản quyền phát sóng”)"
  ],
  [
   "SEA V.League",
   "hằng năm, mùa hè",
   "Đông Nam Á (có chặng ở Việt Nam)",
   "truyền hình Việt Nam và fanpage Liên đoàn Bóng chuyền Việt Nam"
  ]
 ]
};
