/* Nội dung bài "Tennis cho người mới: trận đấu không có đồng hồ" – khung hiển thị ở js/guide.js, minh họa ở stage-tennis.js
   Viết 22/12/2026. Luật theo ITF Rules of Tennis 2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'tennis-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bảng điểm chết trước người chơi', t: [
    '<p>Wimbledon, tháng 6 năm 2010, sân 18. John Isner và Nicolas Mahut đánh vòng một, một trận không mấy ai để ý. Họ đánh từ thứ Ba sang thứ Tư. Tới 47 – 47 của set cuối thì <b>bảng điểm điện tử đứng hình</b>, vì không ai nghĩ một set có thể dài đến thế. Thứ Năm họ quay lại, và Isner thắng <b>70 – 68</b>.</p><p>Tổng cộng 11 giờ 5 phút. Tennis không có đồng hồ: chừng nào chưa ai thắng điểm cuối, trận đấu còn tiếp tục.' + C('marathon', 'Tự đánh điểm cuối cùng ấy') + '</p>',
    '<p>Isner – Mahut (22–24/6/2010) dài 183 game; riêng set năm 138 game, kéo hơn 8 tiếng. Mahut thắng nhiều điểm hơn (502 so với 478) mà vẫn thua trận. Cách tính điểm của tennis là như vậy: không phải ai được nhiều điểm hơn thì thắng, mà ai thắng <b>đúng những điểm quan trọng</b>.' + C('marathon', 'Vào set năm, 69 – 68') + C('66', 'Luật bây giờ dừng ở đâu?') + '</p>',
    '<p>Hai người giao tổng cộng 216 quả ace (113 và 103). Khi quả giao mạnh tới mức gần như không ai bẻ được game giao của ai, mà set cuối lại bắt buộc hơn 2 game, trận đấu mất cơ chế dừng. Wimbledon đặt tie-break ở 12 – 12 từ năm 2019; từ 2022 cả bốn Grand Slam dùng chung tie-break 10 điểm khi set cuối 6 – 6.' + C('66', 'So hai luật trên bảng điểm') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một mình giữa sân', t: [
    '<p>Trên sân đơn chỉ có bạn. Không ai thay người, không ai chuyền cho, không ai để đổ lỗi. Đang thua 0 – 5 vẫn có thể thắng, vì điểm số không bao giờ hết giờ.</p><p>Và cái tiếng “bộp” khi bóng vào đúng giữa mặt vợt: ai chơi được một lần là nhớ mãi.</p>',
    '<p>Mỗi điểm là một cuộc mặc cả giữa <b>mạnh</b> và <b>chắc</b>. Đánh sát vạch thì dễ ăn điểm và dễ ra ngoài. Xoáy lên cho bạn cả hai một chút: đánh mạnh mà bóng vẫn cắm xuống trong sân.' + C('top', 'Có xoáy') + C('phang', 'Bỏ xoáy đi') + '</p>',
    '<p>Tennis thưởng cho người chọn đúng điểm để liều. Ở 40 – 0, mất một điểm chẳng sao; ở 30 – 40, mất một điểm là mất game. Cùng một cú đánh, cùng xác suất, giá trị khác hẳn nhau. Tay vợt lớn không đánh hay hơn ở mọi điểm, họ <b>ít tệ đi</b> ở điểm lớn.</p>'
  ] },
  blocks: {
    diem: { title: 'Tính điểm: 15, 30, 40', t: [
      '<p>Điểm đầu gọi là 15, điểm thứ hai 30, điểm thứ ba 40, thêm điểm nữa là <b>thắng game</b>. Cùng tới 40 thì gọi là <b>đều</b>: từ đó phải hơn hai điểm liền.</p><ul><li><b>6 game</b>, hơn ít nhất 2, là thắng một <b>set</b>.</li><li>6 – 6 thì đánh loạt <b>tie-break</b>: ai tới 7 điểm trước, hơn 2, thắng set.</li><li>Thường thắng 2 set là thắng trận.</li></ul><p>' + C('diem', 'Tập bấm điểm') + '</p>',
      '<p>Sau đều, ai thắng một điểm thì có <b>lợi thế</b>; thắng tiếp là được game, thua thì về đều. Thắng game khi đối phương giao gọi là <b>bẻ giao</b> (break): thường một lần bẻ giao đã đủ thắng set.</p><p>Trong tie-break, người giao đầu giao 1 quả, rồi mỗi bên giao 2 quả luân phiên; cứ 6 điểm đổi sân.' + C('66', 'Xem tie-break set cuối') + '</p>',
      '<p>Cách đếm nhiều tầng (điểm → game → set) làm người thắng nhiều điểm hơn vẫn có thể thua. Đôi nam, đôi nữ chuyên nghiệp hay dùng <b>no-ad</b>: tới 40 đều thì đánh đúng một điểm quyết định, bên đỡ được chọn ô. Grand Slam nam đánh 5 set thắng 3, nữ 3 set thắng 2.</p>'
    ] },
    san: { title: 'Sân, lưới và vạch', t: [
      '<p>Sân dài <b>23,77 m</b>. Đánh đơn rộng <b>8,23 m</b>; đánh đôi dùng thêm hai hành lang hai bên thành <b>10,97 m</b>. Lưới cao 0,914 m ở giữa, 1,07 m ở cột.' + C('ten', 'Hiện tên các vạch') + '</p><p>Bóng chạm vạch là <b>trong</b>, dù chỉ chạm một mép.' + C('vach', 'Bóng chạm vạch') + C('hanh', 'Bóng rơi vào hành lang') + '</p>',
      '<p>Lưới thấp nhất ở giữa, nên đánh chéo sân vừa có lưới thấp hơn, vừa có đường bay dài hơn. Người mới cứ đánh chéo là đúng; đánh dọc biên là cú để kết thúc điểm.</p><p>Bóng được nảy tối đa một lần. Chưa nảy mà đánh luôn gọi là <b>vô lê</b>. Người hay vợt chạm lưới khi bóng còn sống là mất điểm.</p>',
      '<p>Các con số lẻ đến từ đơn vị Anh: 78 foot dài, 27 foot rộng, 36 foot khi đánh đôi, vạch giao bóng cách lưới 21 foot, lưới giữa đúng 3 foot. Lưới chùng xuống 15 cm ở giữa là cố ý: một dải vải giữ nó ở 0,914 m.</p>'
    ] },
    giao: { title: 'Giao bóng: hai cơ hội', t: [
      '<p>Đứng sau vạch cuối, tung bóng, đánh <b>chéo sân</b> vào ô giao đối diện. Quả đầu bên phải, điểm sau bên trái, cứ thế đổi. Được giao <b>hai quả</b>; hỏng cả hai mất điểm.' + C('giao', 'Giao một') + C('xoay', 'Giao hai') + C('kep', 'Giao hỏng') + '</p><p>Bóng quệt lưới rồi vẫn vào ô: giao lại, không sao cả.' + C('let', 'Xem let') + '</p>',
      '<p>Quả một đánh hết sức vì còn quả hai. Quả hai đánh xoáy, chậm và cao hơn, để chắc ăn. Nhìn cú giao hai của một người là biết họ tự tin tới đâu.</p><p>Chân không được chạm vạch cuối trước khi vợt chạm bóng.' + C('chan', 'Lỗi chân') + ' Giữa hai điểm có tối đa 25 giây.</p>',
      '<p>Kỷ lục tốc độ được ATP công nhận là 253 km/h, cũng của Isner (2016). Ở tốc độ ấy bóng tới người đỡ sau khoảng nửa giây: người đỡ phải đoán từ cú tung bóng, trước khi vợt chạm bóng.' + C('do', 'Bật lớp đo') + '</p>'
    ] },
    cudanh: { title: 'Bốn cú đánh nên biết', t: [
      '<ul><li><b>Thuận tay</b> và <b>trái tay</b>: hai cú cơ bản, đánh sau khi bóng nảy.</li><li><b>Xoáy lên</b>: quét vợt từ dưới lên, bóng cắm xuống trong sân.' + C('top', 'Xem') + '</li><li><b>Cắt</b>: bóng bay là là, nảy thấp.' + C('cat', 'Xem') + '</li><li><b>Lob</b>: đưa bóng qua đầu người đang đứng ở lưới.' + C('lob', 'Xem') + '</li></ul>',
      '<p>Muốn bóng xoáy lên, mặt vợt gần như thẳng đứng và <b>đi từ thấp lên cao</b>, không phải úp vợt xuống. Lỗi hay gặp là cố “gạt” bằng cổ tay: vừa hỏng bóng vừa đau khuỷu.</p><p>Mỗi cú có giá riêng: xoáy lên an toàn nhưng nảy cao vừa tầm đối thủ; cắt làm khó đối thủ nhưng bóng chậm, dễ bị người lên lưới trừng phạt.</p>',
      '<p>Xoáy tạo lực Magnus vuông góc với đường bay. Xoáy lên cho lực hướng xuống, nên góc đánh cho phép rộng ra; xoáy ngược cho lực nâng, bóng lơ lửng. Bấm hai nút để so cùng một cú có và không có xoáy.' + C('top', 'Có xoáy') + C('phang', 'Không xoáy') + '</p>'
    ] },
    matsan: { title: 'Ba mặt sân, ba môn khác nhau', t: [
      '<p>Tennis là môn hiếm hoi đổi cả mặt sân theo mùa:</p><ul><li><b>Đất nện</b> (Roland-Garros): bóng chậm, nảy cao, đánh dài hơi.' + C('dat', 'Thử') + '</li><li><b>Cỏ</b> (Wimbledon): bóng nhanh, nảy thấp.' + C('co', 'Thử') + '</li><li><b>Sân cứng</b> (Úc, Mỹ): ở giữa. Hầu hết sân ở Việt Nam là loại này.' + C('cung', 'Thử') + '</li></ul>',
      '<p>Trên đất nện, người chơi trượt tới bóng, vết bóng in lại trên sân. Trên cỏ, cú cắt và quả giao mạnh có giá hơn. Vì thế một tay vợt vô địch cả ba mặt sân được coi là trọn vẹn.</p><p>Bật lớp đo rồi đổi mặt sân, để ý tốc độ sau khi nảy.' + C('do', 'Bật lớp đo') + '</p>',
      '<p>Hai đại lượng quyết định: hệ số nảy (bóng giữ lại bao nhiêu vận tốc dọc) và ma sát (mất bao nhiêu vận tốc ngang). Đất nện có cả hai đều cao, nên bóng vừa chậm lại vừa nảy lên. Hệ số trong sân minh họa là giá trị giả định để thấy xu hướng.</p>'
    ] },
    dondoi: { title: 'Đánh đơn, đánh đôi', t: [
      '<p>Người mới ở Việt Nam thường bắt đầu bằng <b>đánh đôi</b>: chạy ít hơn, vui hơn, chia tiền sân. Đánh đôi được dùng hành lang hai bên, trừ lúc giao bóng.' + C('doi', 'Đánh đôi') + C('don', 'Đánh đơn') + '</p>',
      '<p>Trong đánh đôi, một người giao, người kia đứng gần lưới bên phần sân còn lại. Nguyên tắc đơn giản: <b>cùng lên, cùng lùi</b>. Đội nào chiếm được lưới cả hai người thường thắng điểm. Bóng vào giữa hai người thì người đánh thuận tay lấy, và phải gọi to “tôi!”.</p>',
      '<p>Thứ tự giao cố định trong một set: bốn người lần lượt, mỗi người một game. Bên đỡ cũng cố định ai đỡ ô phải, ai đỡ ô trái đến hết set. Đôi mạnh dùng tín hiệu tay sau lưng để báo người đứng lưới sẽ cắt sang bên nào.</p>'
    ] },
    antoan: { title: 'Chơi lâu mà không đau khuỷu', t: [
      '<p>Chấn thương nổi tiếng nhất mang tên môn này: <b>khuỷu tay quần vợt</b>, đau mặt ngoài khuỷu khi cầm nắm. Cách phòng:</p><ul><li>Tăng số buổi từ từ, đừng từ 0 lên 4 buổi một tuần.</li><li>Đánh trái tay hai tay nếu khuỷu yếu; đừng gồng cổ tay.</li><li>Vợt vừa cán, dây đừng căng quá. Bóng cũ, ướt thì nặng tay.</li><li>Trời nắng: mũ, nước, nghỉ khi đổi sân.</li></ul>',
      '<p>Các nghiên cứu ghi nhận 14–41% người chơi từng bị khuỷu tay quần vợt. Đau quá hai tuần thì nên nghỉ và đi khám, thay vì quấn băng đánh tiếp. Bài tập kéo giãn và nâng tạ nhẹ chậm cho cẳng tay thường được chuyên viên phục hồi chỉ định.</p>',
      '<p>Tổng quan trên British Journal of Sports Medicine (Pluim và cộng sự, 2006) thấy số liệu chấn thương dao động rất rộng, 0,04 đến 3 ca mỗi 1.000 giờ chơi, và khi đó chưa có thử nghiệm ngẫu nhiên nào về cách phòng ngừa. Nghĩa là các lời khuyên phía trên hợp lý, nhưng bằng chứng còn mỏng.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Game, set</b>: thắng đủ 4 điểm được game, đủ 6 game được set.</li><li><b>Đều</b> (deuce): 40 – 40.</li><li><b>Ace</b>: giao bóng mà đối thủ không chạm được.</li><li><b>Let</b>: giao lại vì bóng quệt lưới.</li><li><b>Tie-break</b>: loạt điểm quyết định khi 6 – 6.</li></ul>',
      '<ul><li><b>Lợi thế</b> (advantage): hơn một điểm sau đều.</li><li><b>Bẻ giao</b> (break): thắng game đối phương giao.</li><li><b>Vô lê</b>: đánh khi bóng chưa nảy.</li><li><b>Lỗi kép</b>: hỏng cả hai quả giao.</li><li><b>Lỗi tự đánh hỏng</b>: mất điểm dù không bị ép.</li></ul>',
      '<ul><li><b>Magnus</b>: lực do bóng xoáy khi bay.</li><li><b>Kick</b>: quả giao xoáy lên, nảy vọt.</li><li><b>No-ad</b>: đều thì đánh một điểm quyết định.</li><li><b>Grand Slam</b>: bốn giải Úc, Pháp, Wimbledon, Mỹ.</li><li><b>Challenger</b>: hạng giải nam ngay dưới ATP Tour.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'nguoi-moi', name: 'Người mới cầm vợt', icon: '🎾', intro: 'Bạn rủ ra sân tối thứ Bảy. Tôi chưa biết đếm điểm và sợ làm hỏng cuộc chơi.', order: ['diem', 'san', 'giao', 'dondoi', 'cudanh', 'antoan', 'matsan', 'thuatngu'],
      notes: { diem: 'Cứ đọc to điểm trước mỗi quả giao, điểm người giao đọc trước. Cả sân sẽ sửa giúp bạn.', giao: 'Buổi đầu cứ giao nhẹ như đưa bóng vào ô. Không ai cười quả giao chậm, chỉ ai cũng ngán lỗi kép.' } },
    { id: 'khan-gia', name: 'Người xem Grand Slam', icon: '📺', intro: 'Tôi thức đêm xem chung kết mà không hiểu vì sao người thắng ít điểm hơn lại vô địch.', order: ['diem', 'giao', 'matsan', 'cudanh', 'san', 'dondoi', 'thuatngu', 'antoan'],
      notes: { diem: 'Đừng nhìn tổng điểm, hãy nhìn số lần bẻ giao: thường một lần là đủ một set.', matsan: 'Xem cùng một tay vợt ở Paris rồi ở Wimbledon ba tuần sau: họ đứng ở chỗ khác hẳn trên sân.' } },
    { id: 'trong-tai', name: 'Trọng tài biên', icon: '⚖️', intro: 'Bóng đi 200 km/h, chạm vạch hay không chỉ hơn nhau vài milimét. Tôi phải hô ngay.', order: ['san', 'giao', 'diem', 'dondoi', 'matsan', 'cudanh', 'thuatngu', 'antoan'],
      notes: { san: 'Tôi nhìn vạch, không nhìn bóng. Mắt không đuổi kịp bóng, nhưng thấy được chỗ nó chạm.', giao: 'Lỗi chân hay bị bỏ qua ở sân phong trào, tới khi gặp giải có trọng tài thì thành thói quen khó sửa.' } },
    { id: 'pickle', name: 'Người đang chơi pickleball', icon: '🏓', intro: 'Tôi chơi pickleball quen rồi, giờ thử sân to. Sao bóng cứ bay ra ngoài?', order: ['cudanh', 'san', 'giao', 'antoan', 'dondoi', 'diem', 'matsan', 'thuatngu'],
      notes: { cudanh: 'Bóng tennis nặng và nảy hơn, dây vợt lại đẩy bóng. Đánh phẳng như pickleball là ra ngoài: phải học xoáy lên.', san: 'Sân tennis dài hơn sân pickleball hơn 10 m. Chân bạn sẽ biết trước đầu.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một quả bóng quay thì bẻ cong đường bay của chính nó. Tôi muốn thấy bằng số.', order: ['cudanh', 'matsan', 'giao', 'san', 'diem', 'dondoi', 'antoan', 'thuatngu'],
      notes: { cudanh: 'Hai cú “có xoáy” và “bỏ xoáy” trên sân minh họa có cùng tốc độ và góc. Khác nhau chỉ ở lực Magnus.', giao: 'Quả giao phẳng 190 km/h gần như là một đường thẳng nghiêng xuống: trọng lực chưa kịp làm gì nhiều.' } }
  ],
  close: { title: 'Lời kết: điểm cuối cùng', verb: 'ra sân', t: [
    '<p>Ở sân 18 bây giờ có một tấm biển ghi lại trận 70 – 68. Người thua đánh hay hơn ở nhiều điểm hơn, chỉ không phải ở điểm cuối. Bạn thử đánh điểm ấy xem.' + C('marathon', '▸ 69 – 68, điểm quyết định') + '</p>',
    '<p>Bạn đã biết: 15 – 30 – 40, đều và lợi thế, hai quả giao, xoáy lên giữ bóng trong sân, ba mặt sân. Lần tới xem một trận, hãy đếm số cơ hội bẻ giao thay vì đếm điểm.' + C('marathon', '▸ Trở lại sân 18') + '</p>',
    '<p>Luật đã đổi, sẽ không còn set 70 – 68 nào nữa. Người thì thở phào, người thì tiếc. Còn bảng điểm sân 18 đã chết ở 47 – 47 vẫn là lời khen thật nhất dành cho hai người: họ đi xa hơn cả trí tưởng tượng của người lập trình.' + C('marathon', '▸ Đánh lại điểm cuối') + '</p>'
  ], challenge: [
    '<p>Đứng ở vạch giao bóng (gần lưới), đánh qua lại nhẹ với bạn. Mục tiêu: 20 lần liền không hỏng. Đạt rồi mới lùi về cuối sân.</p>',
    '<p>Giao 20 quả hai (xoáy, chậm). Vào ô được 14 quả trở lên là bạn đã có quả giao dùng được trong trận.</p>',
    '<p>Xem một set chuyên nghiệp, ghi mỗi điểm kết thúc vì ăn điểm trực tiếp hay vì đánh hỏng. Tỉ lệ nào lớn hơn? So với trận của chính bạn.</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Đau khuỷu, vai hay cổ tay kéo dài quá hai tuần: nghỉ và đi khám.</li><li>Nghe “bụp” ở bắp chân hay gót rồi không nhón chân được: dừng ngay, nghĩ tới đứt gân gót.</li><li>Chơi trời nắng mà choáng, buồn nôn, ngừng ra mồ hôi: vào bóng râm, làm mát, gọi 115 nếu lơ mơ. Đau ngực thì dừng và gọi 115.</li></ul>',
  next: [
    ['Khuỷu tay quần vợt: vì sao đau và tập gì', 'Gân nào bị đau, bài tập nào có bằng chứng.'],
    ['Chọn vợt và dây cho người mới', 'Nặng nhẹ, cỡ cán, căng bao nhiêu kg.'],
    ['Đánh đôi: đứng đâu khi bạn mình giao?', 'Sân minh họa cho từng tình huống.']
  ]
};
window.GUIDE.deep = {
  diem: [
    ['Cơ chế: thắng nhiều điểm hơn mà vẫn thua', '<div class="calc">Isner – Mahut: 478 điểm so với 502 điểm, Isner thắng.<br>Ví dụ giả định: set 1 thua 0–6 (0 điểm so với 24), set 2 và 3 thắng 7–6 sát nút (mỗi set 40 so với 40):<br>tổng 80 so với 104 điểm, tỉ số set 2 – 1: người ít điểm hơn thắng.</div><p>Điểm thừa trong một set thắng đậm không mang sang set sau được.</p>'],
    ['Lịch sử: vì sao 15, 30, 40?', '<p>Không ai biết chắc. Một bài thơ của Charles d’Orléans năm 1435 đã nhắc tới “bốn mươi lăm”, nên số 40 có lẽ là 45 nói tắt. Chuyện kim đồng hồ quay từng phần tư nghe hay nhưng khó đúng: đồng hồ thời ấy chưa có kim phút. “Love” (không điểm) cũng vậy: có người nói từ chữ Pháp “l’œuf” (quả trứng), có người nói từ “chơi vì yêu thích, không ăn tiền”.</p>'],
    ['Tranh luận: bỏ set cuối không giới hạn, được hay mất?', '<p class="debate"><b>Một phía:</b> người thắng trận marathon hầu như không còn sức cho vòng sau (Isner thua ngay trận kế tiếp), lịch thi đấu vỡ, nguy cơ chấn thương. <b>Phía kia:</b> những trận ấy là lý do người ta nhớ tennis; tie-break rút ngắn đúng khoảnh khắc đáng xem nhất. Cả bốn Grand Slam đã chọn phía thứ nhất từ 2022.</p>']
  ],
  cudanh: [
    ['Cơ chế: xoáy kéo bóng xuống bao nhiêu?', '<div class="calc">Bóng nặng ~58 g, bán kính ~3,3 cm, bay 31 m/s (~110 km/h).<br>Lực cản: a = ½·ρ·C<sub>d</sub>·A·v²/m ≈ 0,0196 × 31² ≈ 19 m/s², gần gấp đôi trọng lực.<br>Lực Magnus khi xoáy mạnh (C<sub>L</sub> ≈ 0,35): a ≈ 0,0125 × 31² ≈ 12 m/s².<br>Bóng xoáy lên vì thế “rơi” như thể trọng lực tăng hơn gấp đôi.</div><p>Hệ số lấy tròn để minh họa.</p>']
  ],
  san: [
    ['Số liệu: sân, lưới, bóng (ITF 2026)', '<table class="mini"><tr><th>Thông số</th><th>Giá trị</th></tr><tr><td>Dài</td><td>23,77 m (78 ft)</td></tr><tr><td>Rộng đơn / đôi</td><td>8,23 m / 10,97 m</td></tr><tr><td>Vạch giao bóng</td><td>cách lưới 6,40 m</td></tr><tr><td>Lưới</td><td>1,07 m ở cột, 0,914 m ở giữa</td></tr><tr><td>Bóng</td><td>56,0–59,4 g; đường kính 6,54–6,86 cm (loại 2)</td></tr><tr><td>Giữa hai điểm</td><td>tối đa 25 giây</td></tr><tr><td>Đổi sân / hết set</td><td>90 giây / 120 giây</td></tr></table>']
  ],
  antoan: [
    ['Tranh luận: tennis giúp sống lâu hơn gần 10 năm?', '<p class="debate"><b>Con số có thật:</b> nghiên cứu tim mạch Copenhagen theo dõi 8.577 người khoảng 25 năm, người chơi tennis sống lâu hơn người ít vận động 9,7 năm; cầu lông 6,2; bóng đá 4,7; bơi 3,4; chạy bộ 3,2. <b>Nhưng</b> đây là quan sát, không phải thử nghiệm: người chơi tennis thường khá giả hơn, có bạn bè, có thời gian, và người ốm yếu không ra sân được. Có thể kết luận: chơi đều, có bạn chơi cùng là tốt. Chưa thể kết luận: cầm vợt là thêm 10 năm.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Khoảng <b>106 triệu người</b> chơi tennis (báo cáo ITF 2024), đông ở Mỹ, Trung Quốc, Ấn Độ và khắp châu Âu, Úc. Môn này mạnh ở nơi có nhiều sân công cộng, câu lạc bộ lâu đời và một giải Grand Slam ngay trong nước.</p><p>Ở Việt Nam, tennis theo người Pháp tới, lâu nay là môn của công chức và doanh nhân vì sân đắt. Vài năm nay nhiều sân chuyển sang pickleball, nhưng năm 2026 các giải quốc tế đã trở lại.</p>',
    '<p>Tennis sân cỏ ra đời ở Anh năm 1874, khi thiếu tá Walter Wingfield bán trọn bộ lưới, vợt và bóng cho các nhà có vườn; giải Wimbledon mở năm 1877. Từ Anh, nó đi theo tàu buôn và thuộc địa.</p><p>Tay vợt Việt Nam nổi bật nhất là Lý Hoàng Nam: vô địch đôi trẻ Wimbledon 2015, hạng cao nhất 231 thế giới (11/2022), sau này chuyển sang pickleball. Năm 2026, Phan Thiết đăng cai bốn giải ATP Challenger 50.</p>',
    '<p>Vì sao tay vợt Việt Nam khó lên cao? Tennis chuyên nghiệp là môn tự trả tiền: muốn có điểm phải đi đánh vài chục giải mỗi năm, tự lo vé, khách sạn, huấn luyện viên. Nước có nhiều giải nhỏ trong nước (Ý, Pháp, Mỹ) nuôi được nhiều tay vợt hơn. Đó là lý do bốn giải Challenger ở Phan Thiết đáng kể hơn vẻ ngoài của nó.</p>'
  ],
  events: [
    ['Úc mở rộng', '17–31/1/2027', 'Melbourne, sân cứng', 'kênh YouTube “Australian Open TV” (tóm tắt); đài có bản quyền tại Việt Nam'],
    ['Roland-Garros (Pháp mở rộng)', '23/5–6/6/2027', 'Paris, đất nện', 'kênh YouTube “Roland-Garros”; đài có bản quyền'],
    ['Wimbledon', '28/6–11/7/2027', 'London, sân cỏ', 'kênh YouTube “Wimbledon” (có nhiều trận kinh điển); đài có bản quyền'],
    ['Mỹ mở rộng (US Open)', 'khoảng 29/8–12/9/2027', 'New York, sân cứng', 'kênh YouTube “US Open Tennis Championships”; đài có bản quyền'],
    ['Davis Cup (nam), Billie Jean King Cup (nữ)', 'nhiều đợt trong năm', 'đấu theo quốc gia', 'trang của Liên đoàn Quần vợt quốc tế'],
    ['ATP Challenger ở Việt Nam', 'năm 2026 có 4 giải (tháng 1 và tháng 5)', 'Phan Thiết', 'xem tại chỗ; trang ATP Tour; lịch 2027 xem ở Liên đoàn Quần vợt Việt Nam']
  ]
};
})();
