/* Nội dung bài "Bơi đường dài cho người mới: vòng ra sau trụ cầu" – khung ở js/guide.js, minh họa ở stage-boi-duong-dai.js
   Viết 22/12/2026. Kết quả theo Paris 2024 và SEA Games 33. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'boi-duong-dai-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: gần hai tiếng, và một cây cầu', t: [
    '<p>Paris, sáng 8/8/2024. Hai người phụ nữ bơi ngược dòng sông Seine, vai kề vai. Họ tập chung với nhau. Đã gần hai tiếng, và vẫn chưa ai bỏ được ai.' + C('seine', 'Xem vòng cuối') + '</p>',
    '<p>Trước mặt là cầu Concorde. Moesha Johnson của Úc đi đường của mình. Sharon van Rouwendaal của Hà Lan <b>vòng sang phải</b>, nấp vào sau trụ cầu, chỗ nước chảy yếu.' + C('tru', 'Thử nấp sau trụ') + '</p>',
    '<p>Ra khỏi cầu, cô đã ở phía trước. 2 giờ 3 phút 34,2 giây. Hơn <b>5,5 giây</b> sau mười cây số. Không phải vì khỏe hơn. Vì đọc được dòng sông. Bài này dạy bạn đọc nước, bắt đầu bằng ba con đường.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: một đàn người trong nước', t: [
    '<p>Nhìn từ trên cao, đoàn bơi giống một đàn cá: kéo dài, co lại, đổi người đầu, rồi lại kéo dài.</p>',
    '<p>Nhìn gần thì khác. Tay đập vào chân nhau, nước bắn vào miệng, kính bị quệt lệch. Không có vạch kẻ dưới đáy. Muốn biết mình ở đâu phải <b>ngẩng mắt lên</b> khỏi mặt nước, mỗi lần chừng một giây, hàng trăm lần.</p>',
    '<p>Có người thích môn này đúng vì điều đó. Bể bơi là phòng thí nghiệm, mọi thứ giống nhau. Còn ngoài kia mỗi buổi sáng nước một khác. Người giỏi không ép con sông theo mình, họ <b>thương lượng</b> với nó.' + C('giua', 'Đi thẳng vào dòng') + '</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Mười cây số, nhiều vòng quanh các <b>phao</b>. Ai chạm bảng đích trước thì thắng.</p>',
      '<ul><li>Bơi kiểu gì cũng được, ai cũng chọn trườn sấp.</li><li>Phải vòng <b>đúng phía</b> của phao.</li><li>Cấm kéo chân, dìm, cản người khác: cờ vàng là cảnh cáo, cờ đỏ là loại.</li></ul>',
      '<p>Được <b>ăn uống</b> dọc đường: huấn luyện viên đứng trên cầu phao, chìa ra một cây sào dài có cốc nước ở đầu. Người bơi lật ngửa, uống trong vài giây, vứt cốc, bơi tiếp. Lấy hụt cốc là chuyện lớn: hai tiếng thì cơ thể đã cạn nhiều đường dự trữ.</p>'
    ] },
    dong: { title: 'Đọc dòng nước', t: [
      '<p>Giữa sông chảy mạnh, sát bờ chảy yếu, sau vật cản gần như đứng yên.' + C('giua', 'Giữa dòng') + C('bo', 'Sát bờ') + C('tru', 'Sau trụ cầu') + '</p>',
      '<p>Đi <b>ngược</b> thì tìm chỗ nước chậm. Đi <b>xuôi</b> thì ngược lại, ra giữa dòng mà hưởng. Đường ngắn nhất ít khi là đường nhanh nhất.</p>',
      '<p>Vì sao đi ngược dòng thiệt nhiều thế? Vì bạn ở trong chỗ xấu <b>lâu hơn</b> chỗ tốt. Mất thêm giờ khi ngược không được trả lại đủ khi xuôi. Xem phép tính ở cuối mục này.</p>'
    ] },
    nup: { title: 'Núp sau chân người khác', t: [
      '<p>Bơi ngay sau bàn chân người trước, sức cản bớt chừng <b>một phần năm</b>.' + C('sau', 'Núp sau') + C('mot', 'Một mình') + '</p>',
      '<p>Bơi ngang hông thì đỡ ít hơn, khoảng 6 tới 7 phần trăm, nhưng nhìn được đường và dễ bứt.' + C('hong', 'Ngang hông') + '</p>',
      '<p>Nên người dẫn đầu luôn khó xử: dẫn thì được chọn đường, mà mất sức cho cả đoàn. Johnson dẫn từ lúc nhảy xuống. Tới vòng bốn, cô cùng van Rouwendaal kéo cả nhóm đứt làm đôi, bỏ tốp sau gần 20 giây. Dẫn như vậy có lý, vì chỉ còn <b>ba người</b> chia nhau ba huy chương.</p>'
    ] },
    kieu: { title: 'Kỹ thuật khác bể bơi ở đâu', t: [
      '<ul><li><b>Ngẩng mắt</b>: mỗi 6 tới 10 sải, nhô mắt khỏi nước tìm phao.</li><li><b>Thở hai bên</b>: sóng đánh bên nào thì thở bên kia.</li><li><b>Tay cao</b>: vung qua ngọn sóng.</li></ul>',
      '<p>Không có thành bể để đạp. Trong bể 50 mét, cứ 50 mét bạn được một lần đẩy miễn phí. Ở sông thì không. Nên giờ 10 km ngoài trời luôn chậm hơn con số ta nhẩm từ bể.</p>',
      '<p>Ngẩng đầu cao thì hông chìm. Cách làm gọn: chỉ nhô <b>đôi mắt</b> như cá sấu, rồi xoay mặt sang bên mà thở như thường. Người mới hay làm hai việc một lúc, nhấc cả đầu lên vừa nhìn vừa thở, và tự phanh mình lại.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Hai phần ba đầu đừng nhìn người dẫn. Nhìn xem đoàn đã <b>đứt</b> chưa.' + C('seine', 'Ba người dẫn') + '</p>',
      '<p>Nhìn ở mỗi phao: khúc quẹo hẹp, ai ở ngoài phải bơi vòng xa hơn. Nhìn chỗ tiếp nước: có người bỏ qua lần cuối để trộm vài giây.</p>',
      '<p>Ở vòng cuối, đếm nhịp tay. Khi người ta định bứt, nhịp tay tăng lên trước cả tốc độ. Ở Paris, hạng tư kém hạng nhất <b>41,5 giây</b>, mà hạng tư, năm, sáu chỉ cách nhau hơn hai giây: hai cuộc đua trong một cuộc đua.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Bơi được <b>1.000 mét liền</b> trong bể trước đã. Lần đầu ra ngoài: bám sát bờ, đi hai người, có phao kéo.</p>',
      '<p>Trong bể tập được nhiều thứ: nhắm mắt bơi 10 sải rồi mở ra xem lệch bao nhiêu; ngẩng mắt mỗi 8 sải; ba người bơi chung một làn cho quen va chạm; bơi 400 mét không đạp thành.</p>',
      '<p>Tăng quãng dài nhất mỗi tuần thêm khoảng 10%. Nước ta có nhiều giải bơi biển cự ly 500 mét tới 5 km. Chọn giải có <b>xuồng cứu hộ dày</b> và phao rõ, đừng chọn theo cự ly cho oai.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Open water</b>: vùng nước mở, tức sông, hồ, biển.</li><li><b>Sighting</b>: ngẩng mắt tìm đường.</li><li><b>Drafting</b>: núp sau người khác.' + C('sau', 'Xem') + '</li></ul>',
      '<ul><li><b>Pack</b>: đoàn bơi.</li><li><b>Feed</b>: tiếp nước, tiếp đường.</li><li><b>Pontoon</b>: cầu phao.</li><li><b>Eddy</b>: vùng nước quẩn sau vật cản.' + C('tru', 'Xem') + '</li></ul>',
      '<ul><li><b>Negative split</b>: nửa sau nhanh hơn nửa đầu.</li><li><b>Wetsuit</b>: áo giữ nhiệt, luật cho phép hay bắt buộc tùy nhiệt độ nước.</li><li><b>Tow float</b>: phao kéo sau lưng cho người ta nhìn thấy.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'cheo-do', name: 'Người lái đò', icon: '🛶', intro: 'Sáu mươi năm trên một khúc sông. Tôi biết chỗ nào nước nghỉ.', order: ['dong', 'nup', 'xem', 'luat', 'kieu', 'batdau', 'thuatngu'],
      notes: { dong: 'Đi ngược thì nép bờ, đi xuôi thì ra giữa. Ông tôi dạy câu này trước khi dạy cầm chèo.', batdau: 'Nước êm mặt chưa chắc êm đáy. Hỏi người ở bờ trước khi xuống.' } },
    { id: 'boi-be', name: 'Người quen bơi bể', icon: '🏊', intro: 'Tôi bơi 2 cây mỗi sáng. Ra hồ được 200 mét thì muốn quay vào.', order: ['kieu', 'batdau', 'nup', 'dong', 'luat', 'xem', 'thuatngu'],
      notes: { kieu: 'Cái làm tôi mệt không phải tay, mà là không thấy vạch đen dưới đáy.', batdau: 'Nhắm mắt bơi 10 sải, tôi đâm vào dây phao bên phải. Lần nào cũng bên phải.' } },
    { id: 'xe-dap', name: 'Dân xe đạp đường trường', icon: '🚴', intro: 'Núp gió, thay nhau kéo, đứt đoàn. Hóa ra dưới nước cũng vậy.', order: ['nup', 'xem', 'dong', 'luat', 'kieu', 'batdau', 'thuatngu'],
      notes: { nup: 'Chúng tôi được đỡ nhiều hơn, vì đi nhanh hơn. Nhưng luật chơi về tình cảm thì y hệt.', xem: 'Đứt đoàn là lúc hay nhất. Từ giây đó, người ta không còn đua với sáu chục người nữa.' } },
    { id: 'ban-than', name: 'Hai người bạn tập', icon: '🤝', intro: 'Tập chung mỗi ngày, rồi một hôm chỉ một người được vàng.', order: ['xem', 'nup', 'dong', 'kieu', 'luat', 'batdau', 'thuatngu'],
      notes: { xem: 'Johnson kể cô biết cả ba đều chắc huy chương, chỉ chưa biết màu gì.', nup: 'Người bạn tốt là người chịu kéo lượt của mình.' } },
    { id: 'me-lo', name: 'Bà mẹ hay lo', icon: '🧕', intro: 'Con đòi đăng ký bơi biển. Tôi đọc phần an toàn trước.', order: ['batdau', 'luat', 'dong', 'kieu', 'nup', 'xem', 'thuatngu'],
      notes: { batdau: 'Phao kéo màu cam, hai trăm nghìn. Rẻ nhất trong mọi thứ con xin.', dong: 'Nước chảy mạnh hơn sức con thì đừng cãi với nó, bơi ngang ra.' } }
  ],
  close: { title: 'Lời kết: trở lại cầu Concorde', verb: 'xem', t: [
    '<p>Xem lại vòng cuối một lần. Hai mũ, một cây cầu, một cú vòng sang phải.' + C('seine', '▸ Vòng cuối') + '</p>',
    '<p>Van Rouwendaal bảo: phải làm <b>đúng lúc</b>, và rẽ phải đúng lúc. Làm sớm thì bạn tập của cô cũng sẽ rẽ theo. Làm muộn thì hết cầu.' + C('tru', '▸ Vệt nước chậm') + '</p>',
    '<p>Ai cũng có lúc bơi ngược dòng, và phản xạ đầu tiên là quạt mạnh hơn. Đôi khi việc nên làm là ngẩng mắt lên một giây, xem <b>nước chậm ở đâu</b>. Có thể đi vòng một chút. Có thể trông như không can đảm. Nhưng con sông không chấm điểm can đảm.' + C('bo', '▸ Bám bờ') + '</p>'
  ], challenge: [
    '<p>Bấm cả ba đường bơi rồi xem bảng giờ. Đường nào xa hơn mà nhanh hơn?</p>',
    '<p>Ở bể: nhắm mắt bơi 10 sải thật chậm (có người trông). Bạn lệch sang bên nào? Đó là bên tay yếu hay tay thở?</p>',
    '<p>Đứng trên một cây cầu, nhìn xuống sau trụ. Thả mắt theo một chiếc lá. Tìm chỗ chiếc lá quay ngược lại.</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li><b>Không bao giờ bơi một mình</b> ở sông, hồ, biển. Đeo phao kéo màu sáng, có người trên bờ hoặc xuồng đi kèm.</li><li>Không bơi sau mưa lớn, gần cống xả, đập, tàu thuyền. Nước đục làm tăng nguy cơ bệnh đường ruột và da.</li><li>Bị dòng rút ở biển: đừng bơi thẳng vào bờ. Thả nổi, giơ tay gọi, bơi <b>ngang</b> dọc theo bờ rồi mới vào.</li><li>Chuột rút: lật ngửa, thở, duỗi mũi chân về phía mình. Run, nói lắp, tay cứng là dấu hiệu lạnh quá mức: lên bờ ngay.</li><li>Người có bệnh tim, động kinh phải hỏi bác sĩ trước.</li></ul>',
  next: [
    ['Bơi lội', 'Bốn kiểu bơi, trong làn nước có vạch kẻ.'],
    ['Xe đạp đường trường', 'Cũng núp, cũng đứt đoàn, trên cạn.'],
    ['Canoe vượt thác', 'Đọc nước ở mức cao nhất.']
  ]
};
window.GUIDE.deep = {
  dong: [
    ['Tính thử: ngược rồi xuôi có bù nhau không?', '<div class="calc">bơi 1,35 m/giây, đi 500 m rồi quay lại<br>nước lặng: 1.000 ÷ 1,35 = 741 giây<br>dòng 0,5 m/giây: ngược 500 ÷ 0,85 = 588, xuôi 500 ÷ 1,85 = 270<br>cộng = 858 giây, chậm hơn 117 giây</div><p>Dòng càng mạnh, thiệt càng nhiều. Vì thế giành được một chút nước chậm ở đoạn ngược quý hơn giành một chút nước nhanh ở đoạn xuôi. Tốc độ là số giả định.</p>']
  ],
  nup: [
    ['Bằng chứng: núp ở đâu thì lợi nhất', '<p>Nghiên cứu của Chatard và Wilson (2003) cho 11 người bơi sau người dẫn ở các khoảng cách khác nhau và đo sức cản khi kéo thụ động. Sát chân tới cách 50 cm: sức cản giảm <b>20–21%</b>. Ở bên cạnh, tốt nhất là lùi 50 tới 100 cm sau bàn tay người dẫn: giảm <b>6–7%</b>. Nhịp tim, axit lactic và cảm giác mệt đều thấp hơn khi núp.</p><p>Giới hạn: đo trong bể, nhóm nhỏ. Ngoài sông có sóng và va chạm, con số sẽ khác. <a href="https://doi.org/10.1249/01.MSS.0000074564.06106.1F" rel="noopener">Bài gốc</a>.</p>']
  ],
  luat: [
    ['Tranh luận: có nên thi ở sông Seine?', '<p class="debate"><b>Nên:</b> đó là trái tim thành phố, và việc làm sạch sông còn lại sau Olympic. <b>Không nên:</b> chất lượng nước lên xuống theo từng trận mưa, lịch thi và buổi tập bị đe dọa đổi, sức khỏe vận động viên không nên là thứ đem ra thử. Van Rouwendaal thì vừa cười vừa kể mình đã nuốt không ít nước sông.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh nhất: <b>Hungary, Ý, Đức, Hà Lan, Úc, Brazil</b>.</p><p><b>Việt Nam:</b> ở SEA Games 33, ngày 18/12/2025, <b>Mai Trần Tuấn Anh</b> giành bạc 10 km nam, kém người thắng đúng một giây. <b>Võ Thị Mỹ Tiên</b> giành đồng nữ.</p>',
    '<p>Tuấn Anh bơi 1 giờ 56 phút 38 giây. Một giây trong gần hai tiếng: chừng một phần bảy nghìn. Nguyễn Huy Hoàng, người quen thuộc của các cự ly dài trong bể, về thứ tư.</p>',
    '<p>Đi biển ở Việt Nam mùa hè là gặp giải bơi phong trào. Đứng ở chỗ phao quẹo đầu tiên mà xem: đông, lộn xộn, và học được nhiều nhất.</p>'
  ],
  events: [
    ['Vô địch thế giới', '3–8/7/2027', 'Budapest, Hungary', 'kênh của World Aquatics, tùy bản quyền'],
    ['Olympic 2028', '14–30/7/2028', 'Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
