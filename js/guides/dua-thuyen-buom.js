/* Nội dung bài "Đua thuyền buồm cho người mới: đi ngược gió" – khung ở js/guide.js, minh họa ở stage-dua-thuyen-buom.js
   Viết 22/12/2026. Luật rút gọn theo Racing Rules of Sailing của World Sailing; kết quả San Francisco 2013 là số thật. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'dua-thuyen-buom-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: thua một đều tám', t: [
    '<p>Vịnh San Francisco, tháng 9/2013. Cúp nước Mỹ, chiếc cúp thể thao quốc tế lâu đời nhất còn được tranh. Ai được chín điểm trước thì thắng. New Zealand dẫn <b>8 – 1</b>. Họ chỉ cần thắng thêm một lần, trong tám lần còn lại.</p><p>Họ thua cả tám.' + C('ac', 'Xem từng chặng') + '</p>',
    '<p>Đội Mỹ, Oracle, bị phạt trước giải nên hai chặng thắng đầu không được tính. Giữa giải họ thay người chỉ chiến thuật, sửa thuyền mỗi đêm, và học được cách đi ngược gió nhanh hơn. Ngày 25/9 họ thắng chặng cuối, cách 44 giây.' + C('ac', '1 – 8 thành 9 – 8') + '</p>',
    '<p>Có một ngày New Zealand đã dẫn hơn một cây số, gần tới đích, thì trọng tài hủy: gió quá yếu, hết giới hạn 40 phút. Làm sao gió lại quyết định được nhiều đến thế? Và làm sao một con thuyền không máy đi được <b>ngược</b> gió?' + C('g45', 'Đi chéo ngược gió') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: đọc thứ vô hình', t: [
    '<p>Không ai thấy gió. Nhưng người đi buồm chỉ tay ra xa: <b>“kìa, gió đang tới”</b>. Họ thấy mặt nước sẫm lại, lăn tăn như có ai vuốt ngược lông mèo.' + C('g90', 'Đón gió ngang') + '</p>',
    '<p>Khi buồm căng đúng, tiếng phần phật tắt hẳn. Chỉ còn tiếng nước chạy dọc thân thuyền. Người ta ra biển vì cái im lặng đó.' + C('g45', 'Buồm căng') + '</p>',
    '<p>Buồm là nghề xưa nhất mà vẫn còn mới. Cùng một nguyên lý đưa người Polynesia qua Thái Bình Dương, nay nhấc cả con thuyền nặng mấy tấn bay trên mặt nước nhanh gấp ba lần gió.' + C('foil', 'Bay trên nước') + '</p>'
  ] },
  blocks: {
    huong: { title: 'Thuyền đi được hướng nào', t: [
      '<p>Mọi hướng, trừ <b>thẳng vào gió</b>. Đâm thẳng vào gió thì buồm phất phơ, thuyền dừng.' + C('g0', 'Thẳng vào gió') + '</p><ul><li>Chéo lên ngược gió.' + C('g45', 'Xem') + '</li><li>Ngang gió.' + C('g90', 'Xem') + '</li><li>Chéo xuôi, thường nhanh nhất.' + C('g120', 'Xem') + '</li><li>Xuôi hẳn.' + C('g180', 'Xem') + '</li></ul>',
      '<p>Nhiều người tưởng xuôi gió là nhanh nhất. Không phải: đi xuôi thì thuyền <b>chạy trốn gió</b>, càng nhanh càng ít gió. Đi ngang, đi chéo thì buồm hoạt động như cánh máy bay.' + C('g180', 'Xuôi') + C('g120', 'Chéo xuôi') + '</p>',
      '<p>Ngược gió, buồm tạo lực chủ yếu sang <b>ngang</b>, chỉ một phần về trước. Cái vây dưới bụng thuyền chặn phần ngang, thế là chỉ còn phần tiến. Buồm và vây là hai cái cánh, một trong gió, một trong nước. Thiếu một là trôi.' + C('g45', 'Hai chiếc cánh') + '</p>'
    ] },
    tack: { title: 'Muốn tới phía gió thì đi chữ chi', t: [
      '<p>Phao nằm đúng hướng gió thổi tới. Không đi thẳng được thì đi chéo trái, rồi chéo phải. Mỗi lần đổi bên gọi là <b>trở buồm</b>.' + C('choi', 'Tự lái') + C('tack', 'Đổi mạn') + '</p>',
      '<p>Mỗi lần đổi mất đà vài giây. Đổi ít thì đỡ mất, nhưng đi xa về một bên là đánh cược: gió ở bên đó có mạnh hơn không? Hai thuyền tách ra hai phía là lúc cuộc đua bắt đầu hay.' + C('choi', 'Đua với máy') + '</p>',
      '<p>Gió không bao giờ đứng yên, nó đảo qua đảo lại vài độ. Gió đảo về phía có lợi thì đi tiếp, bất lợi thì đổi mạn ngay. Người giỏi đổi mạn <b>theo gió</b>, người mới đổi mạn khi gần hết chỗ. Đảo năm độ là đủ lật thứ tự cả đoàn.</p>'
    ] },
    luat: { title: 'Luật nhường đường', t: [
      '<ul><li>Gió thổi vào bên <b>trái</b> thuyền mình thì phải nhường thuyền đón gió bên <b>phải</b>.' + C('man', 'Xem') + '</li><li>Cùng bên thì thuyền ở <b>phía gió</b> nhường thuyền ở dưới.' + C('tren', 'Xem') + '</li></ul>',
      '<p>Thuyền có quyền đi vẫn phải cho người kia đủ thời gian để tránh. Phạm lỗi thì tự <b>xoay thuyền hai vòng</b> để chịu phạt. Môn này xưa nay phần lớn dựa vào việc người ta tự nhận lỗi.' + C('man', 'Hô “Starboard!”') + '</p>',
      '<p>Xuất phát là lúc luật quan trọng nhất: vạch tưởng tượng giữa phao và thuyền trọng tài, đồng hồ đếm ngược, và cả đoàn lượn lờ tranh chỗ. Vượt vạch sớm một mét là phải quay lại. Nhiều cuộc đua xong ngay từ phút đầu.' + C('tren', 'Ép lên phía gió') + '</p>'
    ] },
    foil: { title: 'Thuyền biết bay', t: [
      '<p>Gắn một cánh nhỏ <b>dưới nước</b>. Chạy đủ nhanh, cánh nâng cả con thuyền lên. Thân không còn chạm nước, tốc độ vọt lên.' + C('foil', 'Xem') + '</p>',
      '<p>Cúp 2013 là lần đầu cả thế giới thấy điều này: hai con thuyền dài 22 mét bay trên vịnh, nhanh nhất 47,57 hải lý giờ, khoảng 88 km/h, khi gió chỉ chừng một nửa.' + C('ac', 'San Francisco') + '</p>',
      '<p>Cách nhanh hơn gió: thuyền chạy chéo tự tạo ra gió thổi ngược vào mình. Cộng với gió thật, thành <b>gió biểu kiến</b> mạnh hơn. Ít sức cản thì vòng lặp ấy đi được rất xa. Đổi lại, thuyền thăng bằng trên hai cái cánh bằng bàn tay, và lật là lật thật.' + C('foil', 'Gió biểu kiến') + '</p>'
    ] },
    xem: { title: 'Xem một cuộc đua', t: [
      '<p>Hỏi ba câu: gió từ đâu tới? Phao tiếp theo ở đâu? Hai thuyền đang ở hai bên hay cùng bên?</p><p>Thuyền trông như đi sai hướng thường là đang đi đúng.' + C('choi', 'Nhìn từ trên') + '</p>',
      '<p>Ở Olympic, mỗi loại thuyền đua khoảng mười chặng, <b>về nhất được 1 điểm</b>, về nhì 2 điểm, ít điểm nhất thì thắng. Được bỏ chặng tệ nhất. Chặng cuối tính gấp đôi. Vì vậy có người về thứ tám mà vẫn ôm nhau.</p>',
      '<p>Đấu tay đôi như Cúp nước Mỹ lại khác: chỉ cần nhanh hơn <b>một</b> đối thủ. Người dẫn trước không cần chạy nhanh nhất, chỉ cần đứng giữa đối thủ và gió, cho họ ăn gió bẩn. Người đi sau thì phải liều tách ra.' + C('ac', 'Loạt tay đôi') + '</p>'
    ] },
    thu: { title: 'Muốn thử', t: [
      '<p>Biết bơi, mặc <b>áo phao</b>, đi với thầy. Buổi đầu học ba thứ: gió từ đâu tới, cách dừng thuyền (quay mũi vào gió), cách dựng thuyền khi lật.' + C('g0', 'Cái phanh của thuyền buồm') + '</p><p>Việt Nam có câu lạc bộ ở Nha Trang, Đà Nẵng, Vũng Tàu, Mũi Né, Hạ Long.</p>',
      '<p>Trẻ em học trên thuyền Optimist, nhỏ như bồn tắm, một người lái. Từ 8 tuổi là học được. Người lớn có thể bắt đầu bằng thuyền hai thân cho đỡ lật, hoặc ván buồm nếu thích ướt.</p>',
      '<p>Cẩn thận với <b>thanh ngang dưới buồm</b> (boom): nó quét qua đầu khi đổi mạn, và là thủ phạm hàng đầu gây chấn thương. Lúc nghe “chuẩn bị, trở!” thì cúi xuống trước, thắc mắc sau.' + C('tack', 'Lúc buồm quét qua') + '</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Trở buồm</b> (tack): đổi mạn khi đi ngược gió.' + C('tack', 'Xem') + '</li><li><b>Hải lý/giờ</b> (knot): bằng 1,852 km/h.</li><li><b>Mạn trái, mạn phải</b>: tính khi nhìn về mũi thuyền.</li></ul>',
      '<ul><li><b>Lái qua gió xuôi</b> (gybe): đổi mạn khi đi xuôi, buồm quật mạnh hơn.</li><li><b>Layline</b>: đường mà từ đó đi thẳng một mạch là tới phao.</li><li><b>Tactician</b>: người chỉ chiến thuật.</li></ul>',
      '<ul><li><b>Gió biểu kiến</b>: gió mà người trên thuyền cảm thấy.</li><li><b>VMG</b>: phần tốc độ thật sự hướng về đích.' + C('g45', 'Đi 45 độ') + '</li><li><b>Lift, header</b>: gió đảo có lợi, bất lợi.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'khan-gia', name: 'Người xem trên bờ', icon: '🔭', intro: 'Hai cánh buồm trắng tách ra hai hướng. Ai đang thắng?', order: ['xem', 'huong', 'tack', 'luat', 'foil', 'thu', 'thuatngu'],
      notes: { xem: 'Chờ tới lúc hai thuyền gặp lại nhau ở giữa. Ai phải tránh, người đó đang thua.', huong: 'Tìm một lá cờ trên bờ. Biết hướng gió là hiểu được nửa cuộc đua.' } },
    { id: 'nguoi-lai', name: 'Người cầm lái', icon: '⛵', intro: 'Tôi nhìn buồm, nhìn nước, nhìn đối thủ. Không nhìn đồng hồ.', order: ['huong', 'tack', 'luat', 'foil', 'xem', 'thu', 'thuatngu'],
      notes: { huong: 'Mép buồm vừa rung nhẹ là đúng. Rung mạnh là quá gần gió, im phắc là đang phí.', luat: 'Có quyền đi mà để va thuyền thì vẫn về muộn. Quyền không vá được lỗ thủng.' } },
    { id: 'chien-thuat', name: 'Người chỉ chiến thuật', icon: '🧭', intro: 'Bên trái có mây. Bên phải có đối thủ. Tôi có tám giây.', order: ['tack', 'xem', 'luat', 'huong', 'foil', 'thu', 'thuatngu'],
      notes: { tack: 'Dẫn trước thì bám theo đối thủ, họ đổi mình đổi. Đang thua thì đi chỗ khác.', xem: 'Đừng hỏi gió bây giờ. Hỏi gió năm phút nữa.' } },
    { id: 'ngu-dan', name: 'Ngư dân già', icon: '🎣', intro: 'Hồi xưa ghe ông nội tôi cũng chạy buồm. Không ai phát huy chương.', order: ['huong', 'thu', 'tack', 'luat', 'xem', 'foil', 'thuatngu'],
      notes: { huong: 'Ghe chạy vát, chúng tôi gọi vậy. Con nít mười tuổi ở làng biển nào cũng biết.', thu: 'Trước khi ra, nhìn trời phía sau lưng. Dông không bao giờ tới từ phía mình đang ngắm.' } },
    { id: 'vat-ly', name: 'Nhà vật lý', icon: '⚙️', intro: 'Một cánh trong khí, một cánh trong nước. Phần còn lại là tổng vectơ.', order: ['huong', 'foil', 'tack', 'xem', 'luat', 'thu', 'thuatngu'],
      notes: { foil: 'Nước đặc hơn khí tám trăm lần. Cánh dưới nước vì vậy nhỏ hơn buồm nhiều mà lực ngang nhau.', huong: 'Buồm không bị gió đẩy. Buồm bẻ hướng gió, và phản lực đẩy thuyền.' } }
  ],
  close: { title: 'Lời kết: trở lại San Francisco', verb: 'xem', t: [
    '<p>Người dân New Zealand dậy từ sáng sớm suốt một tuần, chờ một chiến thắng. Bốn năm sau, họ giành lại cúp. Rồi giữ nó tới tận bây giờ.' + C('ac', '▸ Xem lại loạt đua') + '</p>',
    '<p>Xem lại bảng 1 – 8. Rồi tự lái một chặng ngược gió: khoảng cách vài chục mét là một lần đổi mạn sai lúc.' + C('choi', '▸ Tự lái') + C('ac', '▸ 1 – 8 thành 9 – 8') + '</p>',
    '<p>Thuyền không máy đi ngược gió bằng cách không đối đầu với nó: chéo đi một góc, rồi góc kia. Oracle ngược dòng cũng bằng cách đó, mỗi đêm sửa một chút, chưa bao giờ đi thẳng tới chiến thắng.' + C('g45', '▸ Đi chéo') + C('ac', '▸ Tám chặng liền') + '</p>'
  ], challenge: [
    '<p>Ra ngoài trời, nhắm mắt, xoay mặt tới khi hai tai nghe gió đều nhau. Mở mắt: đó là hướng gió. Kiểm tra bằng lá cờ.</p>',
    '<p>Trên minh họa, đua ba lần: đổi mạn 1 lần, 3 lần, 6 lần. Lần nào nhanh nhất?</p>',
    '<p>Đi 45 độ so với gió ở 6 hải lý/giờ, tốc độ thật về phía gió là bao nhiêu? Còn đi 60 độ ở 7,5 hải lý/giờ?</p>'
  ] },
  warn: '<p><b>An toàn trên nước</b></p><ul><li>Áo phao mặc từ trên bờ, cài hết khóa.</li><li>Xem dự báo gió và dông trước khi đi. Báo người trên bờ giờ về.</li><li>Thuyền lật: <b>ở lại với thuyền</b>, đừng bơi vào bờ. Thuyền nổi và dễ thấy hơn cái đầu người.</li><li>Đuối nước không còn thở: thổi ngạt và ép tim ngay, gọi 115. <b>Không dốc ngược, không vác chạy.</b></li></ul>',
  next: [
    ['Chèo thuyền: tám người một nhịp', 'Cũng trên nước, nhưng quay lưng về đích.'],
    ['Một mình vòng quanh thế giới', 'Vendée Globe: ba tháng, không ghé bờ nào.'],
    ['Ghe bầu Việt Nam', 'Ông cha ta từng chạy buồm tới đâu.']
  ]
};
window.GUIDE.deep = {
  huong: [
    ['Cơ chế: tốc độ có ích về phía gió', '<div class="calc">VMG = tốc độ thuyền × cos(góc với gió).<br>45°, 5,0 hải lý/giờ: 5,0 × 0,71 = 3,5.<br>35°, 3,8 hải lý/giờ: 3,8 × 0,82 = 3,1.<br>60°, 5,8 hải lý/giờ: 5,8 × 0,5 = 2,9.</div><p>Tốc độ là ví dụ cho thuyền nhỏ. Đi sát gió quá thì chậm, đi rộng quá thì xa: góc tốt nằm ở giữa.</p>']
  ],
  xem: [
    ['Số liệu: thuyền đua và tốc độ', '<table class="mini"><tr><th>Loại</th><th>Dài</th><th>Tốc độ cao, khoảng</th></tr><tr><td>Optimist (trẻ em)</td><td>2,3 m</td><td>5 – 8 hải lý/giờ</td></tr><tr><td>ILCA 7 (một người)</td><td>4,2 m</td><td>12 – 15</td></tr><tr><td>Nacra 17 (hai thân, cánh ngầm)</td><td>5,2 m</td><td>25 – 28</td></tr><tr><td>AC75 (Cúp nước Mỹ)</td><td>~21 m</td><td>trên 50</td></tr></table>'],
    ['Lịch sử: chiếc cúp lâu đời nhất', '<p>Năm 1851, thuyền buồm <i>America</i> từ New York thắng cuộc đua vòng quanh đảo Wight của người Anh. Chiếc cúp mang tên con thuyền, không phải tên nước. Người Mỹ giữ nó 132 năm liền cho tới 1983, khi đội Úc thắng. Olympic hiện đại đầu tiên mãi 1896 mới có.</p>']
  ],
  foil: [
    ['Tranh luận: thuyền bay còn là thuyền buồm?', '<p class="debate"><b>Phía hoài cổ:</b> đua ở 80 km/h, đội mũ bảo hiểm, người đạp máy cấp lực cho buồm; chẳng ai trong chúng ta từng đi con thuyền giống thế. <b>Phía đổi mới:</b> cúp này luôn là cuộc thi kỹ thuật từ 1851, và nhờ nó mà ván cánh ngầm nay có mặt ở mọi bãi biển. Hai phía đều đúng về con thuyền mình yêu.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p>Mạnh ở <b>New Zealand, Úc, Anh, Pháp, Hà Lan, Ý, Tây Ban Nha</b>. Ở Pháp, người đi biển một mình vòng quanh thế giới nổi tiếng như cầu thủ.</p><p><b>Việt Nam</b> có hơn ba nghìn cây số bờ biển và phong trào đang lên: tháng 12/2026 Hạ Long có lễ hội thuyền buồm với 11 đội, ba trong số đó là đội Việt Nam.</p>',
    '<p>Đoàn đua vòng quanh thế giới Clipper từng ghé Hạ Long năm 2024. Khánh Hòa có giải thuyền buồm hằng năm. Muốn xem gần, vịnh Nha Trang mùa gió nhẹ là khán đài tốt nhất nước.</p>',
    '<p>Người Việt xưa đi buồm giỏi: ghe bầu miền Trung chở hàng dọc biển nhiều thế kỷ, lái bằng sao và gió mùa. Rồi máy nổ tới, cánh buồm biến mất trong vòng một đời người. Môn thể thao này, theo một cách nào đó, là một cuộc trở về.</p>'
  ],
  events: [
    ['SailGP Hồng Kông', '23–24/1/2027', 'Hồng Kông, gần Việt Nam', 'kênh YouTube “SailGP”; đi xem trực tiếp'],
    ['Cúp nước Mỹ lần thứ 38', 'từ 10/7/2027, ai thắng 7 chặng trước', 'Naples, Ý', 'kênh YouTube “America’s Cup”; đài có bản quyền'],
    ['Vô địch thế giới các lớp Olympic', '15–23/1 (thuyền một người) và 22/7–1/8/2027', 'Fortaleza, Brazil; Gdynia, Ba Lan', 'kênh YouTube “World Sailing”'],
    ['Giải thuyền buồm Khánh Hòa', 'hằng năm', 'vịnh Nha Trang', 'đứng trên bờ xem, miễn phí'],
    ['Olympic Los Angeles', 'tháng 7/2028', 'Mỹ', 'kênh YouTube “Olympics”; đài có bản quyền']
  ]
};
})();
