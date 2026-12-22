/* Nội dung bài "Lướt sóng cho người mới: chờ, chèo, đứng dậy" – khung ở js/guide.js, minh họa ở stage-luot-song.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'luot-song-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người đứng trên không', t: [
    '<p>Teahupo’o, đảo Tahiti, ngày 29/7/2024. Gabriel Medina vừa chui ra khỏi một ống sóng dày như bức tường. Anh bật khỏi lưng sóng, chỉ một ngón tay lên trời. Ván dựng đứng bên cạnh, cũng lơ lửng.</p><p>Nhiếp ảnh gia Jérôme Brouillet bấm máy đúng lúc ấy, và tấm ảnh đi khắp thế giới. Giám khảo cho <b>9,90 trên 10</b>.' + C('medina', 'Xem con sóng kiểu Teahupo’o') + '</p>',
    '<p>9,90 là điểm một con sóng cao nhất trong lịch sử Olympic. Nhưng tấm ảnh chụp lúc mọi thứ <b>đã xong</b>: phần đáng giá là vài giây trước đó, khi anh chọn đúng con sóng, đứng dậy đúng nhịp và ở lại trong ống. Bài này nói về vài giây ấy.' + C('medina', 'Con sóng 9,90') + '</p>',
    '<p>Sóng ở Teahupo’o từ đại dương sâu gặp rạn san hô cạn rất đột ngột, nên nó không đổ thoải mà ném cả khối nước tới trước. Cùng một cơn sóng ngoài khơi, tới Mũi Né sẽ thành sóng hiền. <b>Đáy biển</b> quyết định môn này nhiều hơn gió.' + C('ran', 'Đáy rạn') + C('thoai', 'Đáy cát thoải') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: con sóng không lặp lại', t: [
    '<p>Sân tennis lúc nào cũng vậy. Còn con sóng bạn vừa cưỡi đã đi từ một cơn bão cách đây hàng nghìn cây số, tới bờ, và biến mất. Không ai cưỡi lại nó lần nữa.</p><p>Người mới đứng dậy được hai giây đã cười như trẻ con. Tuổi nào cũng thế.' + C('dung', 'Đứng dậy đúng lúc') + '</p>',
    '<p>Trong một buổi hai tiếng, thời gian thực sự đứng trên sóng chỉ vài phút. Phần còn lại là chèo, chờ, nhìn đường chân trời. Người yêu môn này yêu cả phần chờ.</p>',
    '<p>Lướt sóng dạy một kiểu tập trung lạ: bạn không ép được gì cả. Mạnh hơn cũng không làm sóng tới sớm hơn. Chỉ có thể ở đúng chỗ, sẵn sàng, rồi khi nó tới thì không do dự.</p>'
  ] },
  blocks: {
    song: { title: 'Vì sao sóng vỡ', t: [
      '<p>Ngoài khơi, sóng chỉ là cái nhấp nhô chạy qua. Vào gần bờ, chân sóng chạm đáy và chậm lại, còn đầu sóng vẫn lao tới. Tới lúc đầu vượt chân thì <b>sóng vỡ</b>.</p><p>Đáy thế nào thì sóng thế ấy:' + C('thoai', 'Cát thoải: hiền') + C('ran', 'Rạn đá: cuộn ống') + C('doc', 'Bờ dốc: đập vào bãi') + '</p>',
      '<p>Quy tắc gần đúng: sóng vỡ ở chỗ nước sâu khoảng <b>1,3 lần</b> chiều cao sóng. Sóng cao 1 m vỡ khi nước còn sâu 1,3 m. Nhìn chỗ bọt trắng bắt đầu là biết đáy ở đó cạn tới đâu.</p><p>Sóng to thì vỡ xa bờ hơn. Kéo thử chiều cao sóng để thấy.</p>',
      '<p>Gió ở xa tạo sóng; khoảng cách giữa hai con sóng tới nơi (chu kỳ) nói lên nó đi từ bao xa. Sóng chu kỳ 12 giây trở lên mang nhiều năng lượng hơn hẳn sóng 6 giây cùng chiều cao. Gió nhẹ thổi từ bờ ra giữ mặt sóng đứng lâu hơn trước khi vỡ, nên người lướt mong gió đó.</p>'
    ] },
    dungday: { title: 'Bắt sóng và đứng dậy', t: [
      '<ol><li>Buổi đầu: đứng chỗ nước ngang bụng, đợi sóng <b>đã vỡ</b> đẩy bọt trắng tới.' + C('bot', 'Sóng bọt trắng') + '</li><li>Nằm lên ván, mũi ván quay vào bờ, để sóng đẩy.</li><li>Hai tay chống ngang ngực, bật dậy <b>một nhịp</b>, chân trước chân sau, gối chùng.</li><li>Mắt nhìn vào bờ, đừng nhìn xuống ván.</li></ol>',
      '<p>Ra sóng xanh rồi thì mọi thứ là nhịp. Ở quá xa, chèo mấy sóng cũng đi qua mất.' + C('xa', 'Ở quá xa') + ' Đứng dậy muộn, sóng đã dựng, mũi ván cắm xuống.' + C('muon', 'Đứng dậy muộn') + ' Đúng nhịp thì ván tự trượt.' + C('dung', 'Đúng nhịp') + '</p>',
      '<p>Muốn sóng mang đi, ván phải chạy gần bằng tốc độ sóng. Ở vùng sắp vỡ, sóng cao 1,2 m chạy khoảng 14 km/h, trong khi người chèo khỏe chừng 5 – 6 km/h. Phần chênh ấy do trọng lực bù: sóng dựng đủ dốc thì ván trượt xuống dốc. Vì thế chỗ đứng quan trọng hơn sức chèo.</p>'
    ] },
    van: { title: 'Ván nào cho người mới', t: [
      '<p>Ván <b>dài, dày, mềm</b>. Khoảng 8 – 9 foot (2,4 – 2,7 m), mặt xốp. Ván ngắn mũi nhọn đẹp thật, nhưng người mới đứng không nổi, mà va vào thì rách da.</p><p>Luôn đeo <b>dây buộc cổ chân</b>: ván tuột ra là thành vật bay vào người khác. Thuê ván trước, đừng mua.</p>',
      '<p>Ván dài nổi nhiều, bắt sóng sớm, khó xoay. Ván ngắn xoay gắt, bay được, nhưng cần sóng dốc và người bắt sóng giỏi. Đa số người bỏ môn này vì chuyển sang ván ngắn quá sớm.</p>',
      '<p>Con số đáng nhìn là <b>thể tích</b> (lít). Người mới thường được khuyên khoảng một lít trở lên cho mỗi cân nặng; vận động viên chỉ dùng chừng 0,35 – 0,4 lít mỗi cân. Đây là kinh nghiệm của người làm ván, không phải kết quả thí nghiệm.</p>'
    ] },
    uutien: { title: 'Luật một sóng, một người', t: [
      '<p>Người <b>gần đỉnh sóng nhất</b> (chỗ vỡ đầu tiên) được đi. Người khác nhường.' + C('uutien', 'Ai được đi?') + '</p><p>Cất ván ngay trước mặt người ta gọi là <b>chen sóng</b>. Vừa vô duyên vừa nguy hiểm.' + C('chen', 'Xem chen sóng') + '</p>',
      '<p>Thêm mấy điều lịch sự: chèo ra thì đi vòng, đừng cắt ngang người đang lướt; đừng giành hết sóng; đừng buông ván khi có người sau lưng; lỡ chen thì xin lỗi. Ở bãi lạ, ngồi xem mười lăm phút trước đã.</p>',
      '<p>Khi thi đấu, quyền ưu tiên được phân bằng đĩa màu hoặc cờ. Lỗi cản trở bị phạt nặng: nếu đang dùng hệ thống ưu tiên, sóng tốt thứ hai của người phạm lỗi tính bằng 0; nếu không, bị chia đôi.' + C('phat', 'Xem mức chia đôi') + '</p>'
    ] },
    diem: { title: 'Thi đấu chấm điểm thế nào', t: [
      '<p>Mỗi lượt đấu chừng 20 – 35 phút. Lướt bao nhiêu sóng cũng được, nhưng chỉ tính <b>hai sóng tốt nhất</b>. Mỗi sóng tối đa 10, nên tổng tối đa 20.' + C('diem', 'Tập cộng điểm') + '</p>',
      '<p>Năm giám khảo, bỏ điểm cao nhất và thấp nhất, lấy trung bình ba điểm còn lại. Họ nhìn: dám làm khó, mới lạ, nhiều kiểu, nối liền nhau, và tốc độ – sức mạnh – độ trôi chảy.</p><p>Vì chỉ tính hai sóng, người đang dẫn có thể ngồi chờ, người đang thua phải chọn: nhiều sóng nhỏ hay đợi một con lớn.</p>',
      '<p>Mỗi buổi một biển khác nhau, nên điểm 8 hôm nay không so được với 8 hôm qua. Giám khảo thống nhất thang điểm bằng vài con sóng đầu buổi, rồi giữ nó tới hết ngày. Đó cũng là điều gây cãi nhau nhiều nhất.' + C('medina', 'Con sóng 9,90') + '</p>'
    ] },
    antoan: { title: 'Dòng chảy xa bờ: phần phải đọc', t: [
      '<p>Chỗ biển <b>lặng bất thường</b> giữa hai vùng sóng trắng không phải chỗ an toàn. Đó thường là <b>dòng chảy xa bờ</b>, nước dồn vào bờ tìm đường thoát ra.</p><ul><li>Đừng bơi ngược dòng.' + C('nguoc', 'Bơi ngược') + '</li><li>Bơi <b>song song với bờ</b>, ra khỏi dòng rồi mới vào.' + C('ngang', 'Bơi ngang') + '</li><li>Mệt thì nổi, giơ tay gọi.' + C('noi', 'Nổi và gọi') + '</li></ul>',
      '<p>Dòng này không kéo người xuống đáy, nó kéo <b>ra xa</b>. Người ta chết vì hoảng và kiệt sức. Đang có ván thì giữ lấy ván: nó là phao của bạn.</p><p>Vết thương hay gặp nhất là rách da do <b>chính ván của mình</b>. Ngã thì ngã dẹt, hai tay ôm đầu, ngoi lên chậm.</p>',
      '<p>Cơ quan khí tượng Mỹ (NWS) ghi: dòng chảy xa bờ thường 0,3 – 0,6 m/s, có lúc tới 2,4 m/s, nhanh hơn cả kình ngư Olympic. Ước tính hơn 100 người chết mỗi năm ở các bãi biển Mỹ. Khảo sát chấn thương lướt sóng (Nathanson, 2002): 42% là vết rách, 55% do va vào ván của chính mình, 37% ở đầu và cổ.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đỉnh sóng</b>: chỗ sóng vỡ đầu tiên.</li><li><b>Sóng bọt trắng</b>: sóng đã vỡ, dùng để tập.</li><li><b>Dây chân</b>: dây nối ván với cổ chân.</li><li><b>Chen sóng</b>: cướp sóng của người có quyền.</li></ul>',
      '<ul><li><b>Sóng xanh</b>: sóng chưa vỡ.</li><li><b>Ống sóng</b>: khoang rỗng khi sóng cuộn tới trước.</li><li><b>Cắm mũi</b>: mũi ván chúi xuống nước, người lộn qua.</li><li><b>Gió bờ</b>: gió thổi từ đất liền ra biển.</li></ul>',
      '<ul><li><b>Chu kỳ</b>: số giây giữa hai con sóng.</li><li><b>Drop in</b>: chen sóng.</li><li><b>Heat</b>: một lượt đấu.</li><li><b>Point, reef, beach break</b>: sóng vỡ quanh mũi đất, trên rạn, trên bãi cát.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người đi biển lần đầu', icon: '🏖️', intro: 'Tôi đặt một buổi học ở Mũi Né. Tôi bơi được, nhưng không giỏi.', order: ['antoan', 'dungday', 'van', 'song', 'uutien', 'diem', 'thuatngu'],
      notes: { antoan: 'Bơi yếu thì ở chỗ còn đứng được, có thầy bên cạnh. Ván nổi không thay cho biết bơi.', dungday: 'Tập bật dậy trên cát hai mươi lần trước khi xuống nước. Mệt trên cát rẻ hơn mệt dưới nước.' } },
    { id: 'cuu-ho', name: 'Cứu hộ bãi biển', icon: '🛟', intro: 'Tôi nhìn biển cả ngày. Điều tôi mong nhất là mọi người biết nhìn chỗ nước lặng.', order: ['antoan', 'song', 'uutien', 'van', 'dungday', 'diem', 'thuatngu'],
      notes: { antoan: 'Đừng bơi ra cứu khi không có phao. Gọi chúng tôi, ném cho họ thứ gì nổi được.', song: 'Sóng đập thẳng vào bãi dốc trông vui, mà là chỗ gãy cổ, trật vai nhiều nhất.' } },
    { id: 'dan-choi', name: 'Người lướt lâu năm', icon: '🏄', intro: 'Tôi nhìn bản đồ gió trước khi nhìn điện thoại. Sáng mai 5 giờ có sóng.', order: ['song', 'dungday', 'uutien', 'van', 'diem', 'antoan', 'thuatngu'],
      notes: { uutien: 'Bãi đông mà ai cũng nhường nhau thì ai cũng có sóng. Một người chen, cả bãi mất vui.', van: 'Ngày sóng nhỏ, tôi vẫn lấy ván dài ra. Không ai già đi vì đi ván dài.' } },
    { id: 'khan-gia', name: 'Người xem giải', icon: '📺', intro: 'Hai người ngồi trên ván cả mười phút không làm gì. Tôi đang bỏ lỡ điều gì?', order: ['diem', 'uutien', 'song', 'dungday', 'van', 'antoan', 'thuatngu'],
      notes: { diem: 'Lúc họ ngồi yên là lúc căng nhất: ai có quyền ưu tiên, và người ấy đang đợi con nào.', uutien: 'Nhìn màu áo và đĩa ưu tiên trên màn hình. Mất quyền vì một con sóng dở là cú sai đắt nhất.' } },
    { id: 'hai-duong', name: 'Nhà hải dương học', icon: '🌊', intro: 'Với tôi, người lướt là một cái phao biết cười, chỉ cho thấy sóng đang làm gì.', order: ['song', 'antoan', 'dungday', 'diem', 'van', 'uutien', 'thuatngu'],
      notes: { song: 'Nước không đi theo sóng, năng lượng đi. Chỉ khi vỡ, nước mới thật sự lao vào bờ.', antoan: 'Nước vào bờ thì phải ra. Dòng chảy xa bờ là hóa đơn của những con sóng trắng.' } }
  ],
  close: { title: 'Lời kết: trước khi có tấm ảnh', verb: 'nhìn biển', t: [
    '<p>Tấm ảnh ở Tahiti dừng thời gian lại. Trước nó là vài giây trong ống sóng, trước nữa là mấy phút ngồi chờ, trước nữa là một cơn bão ở đâu đó rất xa.' + C('medina', '▸ Xem lại con sóng') + '</p>',
    '<p>Giờ bạn nhìn biển khác đi rồi: chỗ trắng là chỗ cạn, chỗ lặng là dòng chảy ra, người gần đỉnh được đi trước. Xem lại con sóng ấy, để ý chỗ nước cạn đột ngột.' + C('medina', '▸ Trở lại Teahupo’o') + '</p>',
    '<p>Medina không thắng huy chương vàng năm ấy: ở bán kết, biển lặng, anh chỉ bắt được một con sóng, và về thứ ba. Cùng một người, cùng một bãi, vài ngày sau. Lướt sóng là môn mà biển có một phiếu.' + C('medina', '▸ Con sóng 9,90') + '</p>'
  ], challenge: [
    '<p>Tập bật dậy trên thảm: nằm sấp, chống tay, đứng lên một nhịp vào đúng thế chân. Mười lần dưới 2 giây mỗi lần.</p>',
    '<p>Ra bãi biển, đếm thời gian mười một đỉnh sóng đi qua một điểm rồi chia 10: bạn vừa đo chu kỳ sóng. Sau đó tìm cho được một dòng chảy xa bờ, từ trên bờ.</p>',
    '<p>Xem một lượt đấu, chấm hai sóng tốt nhất của mỗi người. Bạn lệch giám khảo bao nhiêu, ở tiêu chí nào?</p>'
  ] },
  warn: '<p><b>Trước khi xuống nước</b></p><ul><li>Không lướt một mình, không lướt khi có dông sét hay cờ đỏ.</li><li>Đập đầu, đau cổ, tê tay chân sau cú ngã: giữ yên cổ, gọi 115.</li><li>Người đuối nước được vớt lên mà không thở: thổi ngạt và ép tim ngay, gọi 115. Đừng dốc ngược.</li><li>Rách da trên san hô: rửa thật sạch, đi khám nếu sưng nóng.</li></ul>',
  next: [
    ['Mùa sóng Việt Nam: tháng nào, bãi nào', 'Mũi Né, Vũng Tàu, Đà Nẵng, theo gió mùa.'],
    ['Đọc bản tin sóng', 'Chiều cao, chu kỳ, hướng gió: ba con số đủ để quyết định.'],
    ['Nhận ra dòng chảy xa bờ từ trên bờ', 'Tập bằng hình trước, tập ngoài biển sau.']
  ]
};
window.GUIDE.deep = {
  song: [
    ['Cơ chế: sóng chạy bao nhanh khi vào cạn?', '<div class="calc">Nước cạn: tốc độ c = √(g × độ sâu).<br>Sâu 4 m: √(9,81 × 4) ≈ 6,3 m/s ≈ 23 km/h.<br>Sâu 1,5 m: √(9,81 × 1,5) ≈ 3,8 m/s ≈ 14 km/h.<br>Phía trước chậm lại, phía sau vẫn tới: sóng ngắn lại và cao lên.<br>Vỡ khi cao ≈ 0,78 × độ sâu, tức sâu ≈ 1,3 × cao.</div><p>Hệ số 0,78 là giá trị lý thuyết; thực tế đổi theo độ dốc đáy.</p>']
  ],
  uutien: [
    ['Tranh luận: “bãi của dân địa phương”?', '<p class="debate"><b>Một phía:</b> người địa phương biết dòng chảy, dọn rác, cứu người; khách nên nhường và học. <b>Phía kia:</b> biển là của chung, dọa nạt người lạ chỉ là bắt nạt có ván. Ranh giới hợp lý: tôn trọng thì được mong đợi, còn đe dọa thì không ai có quyền.</p>']
  ],
  diem: [
    ['Số liệu: thang điểm một con sóng', '<table class="mini"><tr><th>Điểm</th><th>Xếp loại</th></tr><tr><td>0,0–1,9</td><td>kém</td></tr><tr><td>2,0–3,9</td><td>tạm</td></tr><tr><td>4,0–5,9</td><td>trung bình</td></tr><tr><td>6,0–7,9</td><td>tốt</td></tr><tr><td>8,0–10</td><td>xuất sắc</td></tr></table>']
  ],
  van: [
    ['Lịch sử: từ Thái Bình Dương ra thế giới', '<p>Người Polynesia cưỡi sóng từ rất lâu trước khi người châu Âu tới. Joseph Banks, đi cùng thuyền trưởng Cook, tả cảnh này ở <b>Tahiti</b> năm 1769, cũng là hòn đảo của Teahupo’o. Peru và Ghana cũng có ghi chép xưa về người cưỡi sóng. Người đưa môn này đi xa là Duke Kahanamoku, nhà vô địch bơi Olympic người Hawaii, với buổi biểu diễn ở bãi Freshwater, Sydney, ngày 24/12/1914. Hơn một thế kỷ sau, lướt sóng vào Olympic ở Tokyo (2021).</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Quê hương là <b>Hawaii và Polynesia</b>. Ngày nay mạnh nhất là Brazil, Úc, Mỹ, rồi Pháp, Nam Phi, Nhật Bản. Gần ta có <b>Indonesia</b> (Bali) và <b>Philippines</b> (Siargao), nơi cả thế giới tới tìm sóng.</p><p>Ở Việt Nam, mùa sóng tốt là khoảng <b>tháng 9 đến tháng 12</b>: Mũi Né sóng 0,5 – 2 m, hợp người mới; Vũng Tàu; Đà Nẵng mạnh hơn và có dòng chảy xa bờ. Từ tháng 5 đến tháng 8 biển gần như phẳng.</p>',
    '<p>Môn này cần sóng dài đi từ xa, nên nước nào có bờ hướng thẳng ra đại dương rộng thì mạnh. Biển Đông hẹp hơn Thái Bình Dương, sóng chủ yếu do gió mùa đông bắc, chu kỳ ngắn. Không hoành tráng, nhưng hợp để học.</p><p>Ít người biết: Đà Nẵng từng có câu lạc bộ lướt sóng China Beach, do lính Mỹ lập trong những năm 1967 – 1969.</p>',
    '<p>Brazil không có sóng đẹp nhất, nhưng có nhiều tay ván thắng giải nhất trong mười năm qua. Lời giải thích hay được nhắc tới: sóng ở nhà yếu và lộn xộn nên họ buộc phải học tạo tốc độ, và đông người nên cạnh tranh gắt từ bé. Hợp lý, nhưng khó kiểm chứng.</p>'
  ],
  events: [
    ['WSL Championship Tour, chặng mở màn Bells Beach', '25/3–4/4/2027', 'Úc', 'worldsurfleague.com và kênh YouTube “World Surf League”'],
    ['ISA World Surfing Games', '22–30/5/2027', 'El Salvador', 'kênh YouTube “International Surfing Association”'],
    ['WSL chặng Tahiti', '26/8–5/9/2027', 'Teahupo’o', 'kênh YouTube “World Surf League”'],
    ['WSL chặng Cloud 9', '30/9–10/10/2027', 'Siargao, Philippines (gần Việt Nam nhất)', 'xem tại chỗ; kênh YouTube “World Surf League”'],
    ['WSL chặng cuối Pipeline', '8–20/12/2027', 'Oahu, Hawaii', 'kênh YouTube “World Surf League”'],
    ['Olympic Los Angeles', '15–18/7/2028', 'Trestles, San Clemente', 'kênh YouTube “Olympics”; đài có bản quyền tại Việt Nam']
  ]
};
})();
