/* Nội dung bài "Thực đơn 12 tuần" – khung ở js/guide.js, minh họa ở stage-an-12-tuan.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'an-12-tuan-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bảy bữa của nhà vô địch', t: [
    '<p>Lúc chuẩn bị thi, một ngày của Phạm Văn Mách có <b>bảy bữa</b>: một ki-lô thịt bò, nửa ki-lô ức gà, mười lòng trắng trứng, rau, quả, mấy lít sữa. Gần như không muối. Anh gọi việc ăn nhạt ấy là <b>tra tấn</b>.' + C('anhmach', 'So với bạn') + '</p><p>Bạn không phải anh Mách. Tin vui là bạn cũng không cần ăn như anh.</p>',
    '<p>Người 60 kg tập bốn buổi một tuần cần khoảng 96 g đạm một ngày. Một tô phở, một đĩa gà rang, một khúc cá kho, một hộp sữa chua là tới. Mâm cơm nhà đã gần đủ, chỉ cần sửa vài chỗ.' + C('t2', 'Thứ Hai ăn gì') + '</p>',
    '<p>Bài này cho bạn một tuần thực đơn món Việt, tự đổi theo <b>cân nặng, chặng và ngày tập</b>. Bài <a href="an-de-len-co.html">Ăn để lên cơ</a> nói vì sao, bài này nói hôm nay mua gì.' + C('dicho', 'Giỏ đi chợ') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: mâm cơm vẫn là mâm cơm', t: [
    '<p>Thực đơn này không có hộp nhựa ức gà luộc. Nó có <b>cá kho, canh chua, đậu sốt cà, thịt rim</b>, ăn chung với cả nhà. Chỉ có phần đạm của bạn nhiều hơn một chút.' + C('cn', 'Mâm cơm Chủ nhật') + '</p>',
    '<p>Người bền bỉ nhất với chế độ ăn thường là người không phải giải thích nó với ai. Tối thứ Bảy vẫn đi ăn với bạn được.' + C('t7', 'Thứ Bảy') + '</p>',
    '<p>Ăn đều đặn mười hai tuần còn cho một món quà phụ: bạn học được cách nhìn một đĩa thức ăn và biết nó là gì. Kỹ năng ấy ở lại sau khi cuốn sổ đã đầy.</p>'
  ] },
  blocks: {
    chang: { title: 'Mười hai tuần, ba việc', t: [
      '<ul><li><b>Tuần 1 – 2: ghi lại.</b> Ăn như thường, viết ra hết.' + C('ghi', '▶') + '</li><li><b>Tuần 3 – 11: xây cơ hoặc giảm mỡ.</b> Chọn một.' + C('xay', '▶ Xây') + C('got', '▶ Giảm') + '</li><li><b>Tuần 6 và 12: ăn vừa đủ</b>, cùng lúc với tuần tập nhẹ.' + C('giu', '▶') + '</li></ul>',
      '<p>Chọn thế nào? Bụng gọn, tay chân nhỏ: <b>xây</b>, dư một chút, cân tăng chừng 0,25% mỗi tuần. Bụng đã to: <b>giảm</b>, chậm thôi, 0,5 – 0,7% cân nặng mỗi tuần. Mới tập và hơi thừa mỡ: ăn vừa đủ, đủ đạm, bạn vẫn có thể vừa thêm cơ vừa bớt mỡ.' + C('xay', 'Dư một chút') + C('got', 'Bớt một chút') + '</p>',
      '<p>Vì sao giảm chậm? Garthe và cộng sự (2011) cho vận động viên giảm cân ở hai tốc độ: nhóm 0,7% mỗi tuần còn <b>tăng</b> được phần nạc, nhóm 1,4% thì không. Dư nhiều cũng vậy: ăn dư gấp đôi không cho cơ gấp đôi, phần chênh thành mỡ (Helms và cộng sự, 2023).</p>'
    ] },
    dam: { title: 'Đạm: con số duy nhất phải nhớ', t: [
      '<p>Lấy cân nặng nhân <b>1,6</b>. Người 50 kg cần 80 g, 60 kg cần 96 g, 70 kg cần 112 g, 80 kg cần 128 g mỗi ngày.' + C('k50', '50 kg') + C('k60', '60 kg') + C('k70', '70 kg') + C('k80', '80 kg') + '</p>',
      '<p>Nhìn bằng mắt: một lạng thịt gà chín chừng 28 g đạm, một lạng cá 22 g, một quả trứng 6 g, một lạng đậu phụ 10 g, một ly sữa 6 – 7 g. Bữa chính nào cũng có <b>một lòng bàn tay thịt cá</b> là gần xong.' + C('t2', 'Thanh cam là đạm') + '</p>',
      '<p>1,6 g cho mỗi ki-lô là mức mà thêm nữa hầu như không thấy lợi trong một tổng hợp 49 nghiên cứu (Morton và cộng sự, 2018). Khoảng sai số kéo tới 2,2. Khi giảm mỡ, đi gần mức trên là hợp lý, vì đạm giữ cơ và làm no lâu. Người có bệnh thận thì khác hẳn: phải theo bác sĩ.</p>'
    ] },
    tuan: { title: 'Một tuần ăn thật', t: [
      '<p>Lật từng ngày:' + C('t2', 'T2') + C('t3', 'T3') + C('t4', 'T4') + C('t5', 'T5') + C('t6', 'T6') + C('t7', 'T7') + C('cn', 'CN') + '</p><p>Chọn cân nặng trước. Gam thịt cá trong bảng tính lúc <b>đã chín</b>.</p>',
      '<p>Món đổi được cho nhau trong cùng loại: gà đổi vịt nạc, cá kho đổi cá hấp, bò đổi lợn nạc, đậu phụ đổi trứng. Bữa sáng mua ngoài thì thêm trứng hoặc ly sữa, vì phở, bún, xôi thường <b>đủ bột mà thiếu đạm</b>.' + C('t4', 'Xôi thêm trứng') + C('t5', 'Cháo thêm trứng') + '</p>',
      '<p>Ăn chay được không? Được, nhưng phải tính. Đậu phụ, đậu nành, đậu lăng, trứng, sữa đủ sức cho 1,6 g mỗi ki-lô. Ăn thuần chay thì cần thêm B12 và có thể thêm bột đạm đậu nành cho tiện. Đổi mọi món thịt cá trong bảng sang đậu phụ thì phải nhân khối lượng lên khoảng hai lần rưỡi.</p>'
    ] },
    ngaytap: { title: 'Ngày tập và ngày nghỉ khác gì nhau?', t: [
      '<p>Khác nhau <b>một bát cơm</b>. Đạm giữ nguyên.' + C('ngaytap', 'Ngày tập') + C('ngaynghi', 'Ngày nghỉ') + '</p>',
      '<p>Trước tập một, hai tiếng: thứ dễ tiêu có bột, như chuối, khoai, nửa bát cơm. Sau tập: bữa chính kế tiếp là đủ, không cần chạy đua. Tập buổi sáng khi đói cũng được, miễn tối trước ăn tử tế và ăn sáng ngay sau đó.' + C('ngaytap', 'Bát cơm ngày tập') + '</p>',
      '<p>Có người ăn đều mọi ngày như nhau, cũng tốt. Thứ quyết định là <b>tổng cả tuần</b>. Chênh lệch ngày tập, ngày nghỉ chỉ để bữa ăn khớp với cảm giác đói, và để bạn có năng lượng đúng lúc cần.</p>'
    ] },
    bua: { title: 'Mấy bữa một ngày?', t: [
      '<p>Ba bữa chính và một bữa phụ. Không cần sáu bữa, không cần hộp cơm trong cốp xe.</p><p>Lỡ bữa trưa thì tối <b>ăn bù</b> được.' + C('tramgam', 'Dồn một bữa có phí không?') + '</p>',
      '<p>Lời đồn “mỗi bữa chỉ hấp thu được 30 g đạm” đã bị thử. Uống một lần 100 g sau tập, cơ thể vẫn dùng để xây trong hơn 12 giờ, nhiều hơn và lâu hơn so với 25 g.' + C('tramgam', 'Hai thanh') + ' Chia đều vẫn dễ chịu hơn cho cái bụng.</p>',
      '<p>Cẩn thận với cách đọc ngược: thí nghiệm ấy không nói “một ngày một bữa là tốt nhất”. Nó nói rằng nếu tổng đủ, cách chia ít quan trọng hơn người ta tưởng. Nhịn ăn gián đoạn cũng vậy: hợp với nhịp sống của bạn thì dùng, không có phép màu nào thêm.</p>'
    ] },
    cho: { title: 'Đi chợ một lần cho cả tuần', t: [
      '<p>Bấm để ra giỏ hàng theo cân nặng của bạn.' + C('dicho', 'Giỏ đi chợ') + '</p><p>Thịt cá mua về <b>chia túi từng bữa</b>, để ngăn đá, tối hôm trước bỏ xuống ngăn mát.</p>',
      '<p>Chủ nhật nấu sẵn hai món để được: thịt rim, cá kho. Trứng luộc sáu quả trong tủ lạnh. Còn lại nấu tươi 15 phút. Tuần nào bận quá: cơm bình dân, gọi <b>hai phần thịt, một phần cơm</b>, thêm đĩa rau.' + C('t6', 'Một ngày nấu nhanh') + '</p>',
      '<p>Thịt mất nước khi nấu, từ sống sang chín còn khoảng ba phần tư. Bảng trong ngày tính lúc chín, giỏ đi chợ tính lúc sống, nên hai số lệch nhau là đúng. Chọn trứng, cá, thịt thế nào cho ngon thì có <a href="https://bepcoky.com/" rel="noopener">Bếp Cô Kỹ</a>.</p>'
    ] },
    chinh: { title: 'Cân không nhúc nhích thì sao?', t: [
      '<p>Đừng sửa gì trong <b>hai tuần đầu</b>. Sau đó nhìn cân trung bình của cả tuần. Muốn tăng mà đứng yên: thêm một bát cơm. Muốn giảm mà đứng yên: bớt một bát cơm.' + C('xay', 'Xây') + C('got', 'Giảm') + '</p>',
      '<p>Mức năng lượng trong bảng là ước lượng, có thể lệch 10 – 15% với bạn. Cái cân sẽ nói mức thật. Sửa mỗi lần <b>150 – 200 kcal</b>, chờ hai tuần, rồi mới sửa tiếp. Đạm và rau không đụng tới.' + C('giu', 'Mức vừa đủ') + '</p>',
      '<p>Tuần 6 và 12 ăn về mức vừa đủ, kể cả người đang giảm mỡ. Lý do phần lớn là tâm lý và sức tập, không phải “kích hoạt trao đổi chất”. Cân có thể nhích 0,5 – 1 kg vì nước. Tuần sau nó đi.</p>'
    ] },
    them: { title: 'Bột đạm, creatine, rượu bia', t: [
      '<p>Ăn đủ thì <b>không cần mua gì</b>. Bột đạm là thức ăn tiện, dùng khi lỡ bữa. Creatine là thứ có bằng chứng tốt nhất, và cũng không bắt buộc.</p>',
      '<p>Uống bia thế nào? Càng ít càng tốt. Một buổi nhậu 5 lon là khoảng 750 kcal, chưa kể đồ nhắm, và đêm ấy ngủ kém. Có tiệc thì đặt vào hôm trước ngày nghỉ, ăn đạm trước khi uống, uống nước xen kẽ. Danh sách bổ sung đáng tiền có ở <a href="an-de-len-co.html">Ăn để lên cơ</a>.</p>',
      '<p>Coi chừng hàng “tăng cơ” không rõ nguồn: có loại trộn chất cấm hoặc hormone mà không ghi nhãn. Dấu hiệu: hứa kết quả trong vài tuần, bán qua tin nhắn, không có số đăng ký. Đọc <a href="the-hinh-sach-va-duong-tat.html">Thể hình sạch và đường tắt</a> trước khi mua.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Đạm</b>: chất xây cơ, có trong thịt, cá, trứng, đậu, sữa.</li><li><b>Kcal</b>: đơn vị năng lượng trong thức ăn, hay gọi là “calo”.</li><li><b>Ăn vừa đủ</b>: ăn bằng mức cơ thể đốt, cân đứng yên.</li></ul>',
      '<ul><li><b>Mức duy trì</b>: số kcal giữ cân, khoảng 33 kcal cho mỗi ki-lô ở người tập bốn buổi, việc nhẹ.</li><li><b>Dư, thiếu</b>: ăn trên hoặc dưới mức ấy.</li><li><b>Bữa phụ</b>: bữa nhỏ xen giữa.</li></ul>',
      '<ul><li><b>Bulk, cut</b>: giai đoạn xây, giai đoạn gọt.</li><li><b>Diet break</b>: vài ngày hay một tuần ăn về mức duy trì.</li><li><b>Leucine</b>: axit amin báo hiệu xây cơ, nhiều trong sữa, trứng, thịt.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'noi-tro', name: 'Người nấu cơm cho cả nhà', icon: '🍲', intro: 'Tôi không nấu hai mâm. Con tôi, chồng tôi và cơ của tôi ăn chung một nồi.', order: ['tuan', 'cho', 'dam', 'ngaytap', 'chang', 'bua', 'chinh', 'them', 'thuatngu'], notes: { tuan: 'Nấu như thường, bạn chỉ gắp thêm phần đạm và bớt hoặc thêm cơm.', cho: 'Số trong giỏ là phần của một mình bạn. Cộng thêm phần cả nhà.' } },
    { id: 'gay', name: 'Người gầy khó tăng cân', icon: '🥢', intro: 'Tôi ăn bao nhiêu cũng không lên. Ai cũng bảo sướng.', order: ['chang', 'chinh', 'tuan', 'bua', 'dam', 'ngaytap', 'cho', 'them', 'thuatngu'], notes: { chang: 'Ghi lại hai tuần đã. Đa số người gầy ăn ít hơn mình nghĩ.', bua: 'Khó ăn thêm thì uống: sữa, sinh tố chuối với lạc.' } },
    { id: 'bung', name: 'Người muốn bớt bụng', icon: '⚖️', intro: 'Tôi muốn giảm mà không phải nhịn cơm và cáu với cả nhà.', order: ['chang', 'dam', 'ngaytap', 'chinh', 'tuan', 'bua', 'them', 'cho', 'thuatngu'], notes: { dam: 'Đạm giữ cơ và giữ no. Bữa nào cũng phải có.', them: 'Chỉ riêng bỏ bia và nước ngọt đã đủ cho nhiều người.' } },
    { id: 'co-quan', name: 'Người ăn cơm hàng', icon: '🍱', intro: 'Trưa cơm văn phòng, tối về muộn. Bếp nhà tôi chỉ đun mì.', order: ['bua', 'tuan', 'dam', 'cho', 'ngaytap', 'chang', 'chinh', 'them', 'thuatngu'], notes: { bua: 'Trưa thiếu đạm thì chiều có sữa và trứng luộc mua ở cửa hàng tiện lợi.', cho: 'Trứng, sữa chua, cá hộp, đậu phụ: không cần biết nấu.' } },
    { id: 'so', name: 'Người thích con số', icon: '📊', intro: 'Cho tôi công thức, hệ số, sai số. Món ăn tôi tự lo.', order: ['dam', 'chinh', 'chang', 'bua', 'ngaytap', 'tuan', 'cho', 'them', 'thuatngu'], notes: { dam: '1,6 là điểm gãy của đường cong, không phải bức tường.', chinh: 'Hệ kín có phản hồi: đo cân, sửa 150 kcal, chờ hai tuần.' } }
  ],
  close: { title: 'Lời kết: không bị tra tấn', verb: 'ăn', t: [
    '<p>Anh Mách chịu ăn nhạt vì trước mặt anh là sân khấu thế giới. Trước mặt bạn là bữa cơm tối. Cứ kho cá cho ngon, và xúc thêm một miếng.' + C('t2', '▸ Bữa của thứ Hai') + '</p>',
    '<p>Đủ đạm, đúng chặng, một bát cơm thêm bớt. Lịch tập ở <a href="lich-12-tuan-cho-nguoi-moi.html">đây</a>, giấc ngủ ở <a href="nghi-12-tuan-cho-nguoi-moi.html">đây</a>.' + C('dicho', '▸ Đi chợ thôi') + '</p>',
    '<p>Bây giờ, sau những năm thi đấu đỉnh cao ấy, anh kể mình ăn chỉ còn khoảng một phần mười ngày trước. Chế độ ăn cực đoan có ngày hết hạn. Chế độ ăn của bạn nên là thứ còn dùng được khi tuần 12 đã qua.' + C('anhmach', '▸ So lại lần nữa') + '</p>'
  ], challenge: [
    '<p>Hôm nay: viết ra mọi thứ đã ăn từ sáng, kể cả cái kẹo. Khoanh tròn những món có đạm. Được mấy vòng tròn?</p>',
    '<p>Cân nặng nhân 1,6. Rồi cộng đạm ba bữa hôm qua bằng số trong bài. Thiếu bao nhiêu, và món nào bù dễ nhất?</p>',
    '<p>Cân mỗi sáng trong hai tuần, ghi tổng kcal ước lượng. Từ mức cân thay đổi, tính ngược ra mức duy trì của riêng bạn: 1 kg mỡ xấp xỉ 7.700 kcal.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Bệnh thận, gan, tiểu đường, gút, đang mang thai, cho con bú, dưới 18 tuổi: hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước, đừng theo bảng này.</li><li>Từng hoặc đang có rối loạn ăn uống: bỏ qua phần cân đong, tìm người chuyên môn đi cùng.</li><li>Dị ứng hải sản, sữa, lạc: thay món, đừng thử.</li><li>Giảm cân mà choáng, rụng tóc, mất kinh, mất ngủ: bạn ăn quá ít. Về mức vừa đủ và đi khám.</li><li>Số liệu là ước lượng cho người trưởng thành khỏe mạnh, không thay cho tư vấn riêng.</li></ul>',
  next: [['Thực đơn 12 tuần cho người ăn chay', 'Đậu, trứng, sữa và phép cộng.'], ['Ăn gì trước buổi tập sáng sớm', 'Năm lựa chọn dưới năm phút.'], ['Đọc nhãn hộp sữa và hũ bột đạm', 'Ba dòng cần nhìn.']]
};
window.GUIDE.deep = {
  chinh: [['Cơ chế: bảng này tính thế nào?', '<div class="calc">Mức duy trì ≈ 33 kcal × cân nặng. Người 60 kg: khoảng 2.000 kcal.<br>Ngày tập cộng 100, ngày nghỉ trừ 100.<br>Xây: nhân 1,07. Giảm: nhân 0,85, không xuống dưới 1.400 kcal.<br>Đạm: phần thịt, cá, trứng nhân theo cân nặng.<br>Phần còn lại lấp bằng cơm, một bát khoảng 195 kcal. Người nặng cân thêm bánh mì, chuối, sữa, khoai.</div><p>Hệ số 33 hợp với người việc nhẹ, tập ba tới năm buổi. Lao động nặng thì cao hơn. Giá trị món ăn đã làm tròn.</p>']],
  dam: [['Số liệu: đạm trong món quen', '<table class="mini"><tr><th>Món, đã chín</th><th>Lượng</th><th>Đạm</th></tr><tr><td>Thịt gà cả đùi lẫn ức</td><td>100 g</td><td>28 g</td></tr><tr><td>Ức gà luộc</td><td>100 g</td><td>31 g</td></tr><tr><td>Thịt lợn nạc rim</td><td>100 g</td><td>27 g</td></tr><tr><td>Thịt bò xào</td><td>100 g</td><td>26 g</td></tr><tr><td>Cá kho</td><td>100 g</td><td>22 g</td></tr><tr><td>Tôm rang</td><td>100 g</td><td>21 g</td></tr><tr><td>Đậu phụ</td><td>100 g</td><td>10 g</td></tr><tr><td>Trứng gà</td><td>1 quả</td><td>6 g</td></tr><tr><td>Cơm trắng</td><td>1 bát</td><td>4 g</td></tr></table><p>Số làm tròn để dễ nhớ, thay đổi theo phần thịt và cách nấu.</p>']],
  bua: [['Tranh luận: có “cửa sổ vàng” sau tập không?', '<p class="debate"><b>Có:</b> cơ nhạy với đạm hơn sau khi tập. <b>Nhưng rộng:</b> sự nhạy ấy kéo dài cả ngày, không phải 30 phút. Ăn bữa chính trong vòng vài tiếng trước hoặc sau tập là đủ. Uống vội ly đạm trong phòng thay đồ là lựa chọn, không phải luật.</p>']],
  them: [['Lịch sử ít người biết: vì sao nhà vô địch ăn nhạt?', '<p>Trước giờ thi, thí sinh bớt muối để bớt nước dưới da cho cơ hiện rõ. Việc đó kéo dài nhiều tuần thì mệt và có thể nguy hiểm. Lý Đức, một nhà vô địch khác của Việt Nam, kể mình từng ăn chừng 20 quả trứng và hai ki-lô rưỡi ức gà một ngày. Đó là chuyện nghề. Người thường bớt muối vì huyết áp là đủ lý do.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Muốn biết thức ăn làm được gì, xem một giải <b>thể hình</b>: mọi đường nét trên sân khấu đều đi qua cái bếp trước.</p>', '<p>Các nước Bắc Âu và Úc nghiên cứu dinh dưỡng thể thao rất mạnh. Còn món ăn để lên cơ thì bếp Việt không thiếu gì: cá, đậu, trứng, thịt nạc, rau, và nồi cơm chỉnh được theo từng bát.</p>', '<p>Xem giải, để ý sự khác nhau giữa người <b>gầy mà nét</b> và người <b>đầy mà nét</b>. Người sau thường xuống mỡ chậm hơn, bắt đầu sớm hơn. Bữa ăn mười hai tuần cuối viết hết lên lưng họ. Cách chấm ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
