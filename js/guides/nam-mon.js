/* Nội dung bài "Năm môn phối hợp hiện đại cho người mới: con ngựa cuối cùng" – khung ở js/guide.js, minh họa ở stage-nam-mon.js
   Viết 22/12/2026. Paris 2024 và giải thế giới 2026 theo UIPM. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'nam-mon-cho-nguoi-moi',
  tiers: ['Làm quen', 'Xem hiểu', 'Chuyên sâu'],
  open: { title: 'Mở đầu: người cưỡi con ngựa cuối cùng', t: [
    '<p>Versailles, 10/8/2024, chung kết nam năm môn phối hợp. Ahmed Elgendy của Ai Cập là người <b>cuối cùng</b> cưỡi ngựa ra sân.</p>',
    '<p>Anh nhảy đẹp, giữ ngôi đầu, rồi bơi, rồi chạy và bắn. Về đích trước người thứ hai 13 giây.' + C('elg', 'Xem phần chạy bắn') + '</p>',
    '<p>Sau hôm ấy, con ngựa biến khỏi môn này. Từ Los Angeles 2028, thay vào chỗ nó là một đường <b>vượt chướng ngại</b>: vòng, thang khỉ, tường. "Tôi vui vì thắng ở kỳ Olympic này, với lần cưỡi ngựa cuối cùng", Elgendy nói. Bài này kể về một môn hơn trăm tuổi, đang phải đổi mình để được ở lại.</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: từ bão tới lặng trong một hơi thở', t: [
    '<p>Đang chạy hết sức thì phải <b>đứng im</b> và ngắm vào một chấm nhỏ.' + C('binh', 'Xem') + '</p>',
    '<p>Tim đập chừng một trăm bảy mươi nhịp. Ngực phập phồng. Cánh tay cầm súng phải nằm yên trong khi cả người đang gào lên đòi thở. Có người làm được trong chín giây.</p>',
    '<p>Vẻ đẹp của môn này không nằm ở từng phần, vì ở từng phần luôn có người khác giỏi hơn. Nó nằm ở <b>những chỗ nối</b>: từ hung hăng của lưỡi kiếm sang êm của nước, từ vội của bước chạy sang lặng của ngón tay. Ít môn nào bắt một người đổi tâm trạng nhiều lần đến thế trong một buổi chiều.</p>'
  ] },
  blocks: {
    luat: { title: 'Luật trong một phút', t: [
      '<p>Năm việc: <b>đấu kiếm, vượt chướng ngại, bơi, chạy và bắn</b>. Hai việc cuối gộp làm một.</p>',
      '<ul><li>Ba phần đầu lấy điểm.</li><li>Phần cuối, ai nhiều điểm hơn thì được <b>chạy trước</b>: hơn một điểm, đi trước một giây.' + C('elg', 'Xem') + '</li><li>Nên ai chạm vạch trước là vô địch, không cần cộng trừ gì nữa.</li></ul>',
      '<p>Cách xuất phát đuổi ấy là phát minh hay nhất của môn này: người xem không cần hiểu bốn phần trước vẫn theo dõi được phần cuối. Cả buổi chung kết gói trong chừng hai tiếng.</p>'
    ] },
    kiem: { title: 'Đấu kiếm: một nhát là xong', t: [
      '<p>Gặp <b>tất cả</b> mọi người, mỗi trận chỉ tới <b>một nhát</b> trúng, tối đa một phút.</p>',
      '<p>Dùng kiếm ba cạnh, chạm đâu cũng tính. Một phút không ai đâm trúng thì cả hai cùng thua. Thắng bảy phần mười số trận được 250 điểm; mỗi trận hơn hoặc kém là cộng hoặc trừ năm điểm.</p>',
      '<p>Đấu một nhát là chuyện khác hẳn đấu mười lăm nhát. Không có thì giờ dò xét, không có cơ hội sửa. Người đứng hàng đầu thế giới môn kiếm cũng có thể thua người hạng ba mươi. Vì thế ai cũng mang vào đây một vẻ <b>căng như dây đàn</b>, và sau mỗi trận phải quên ngay để vào trận kế.</p>'
    ] },
    vuotcn: { title: 'Vượt chướng ngại: phần mới', t: [
      '<p>Tám chướng ngại trên đường dài 60 tới 70 mét, đua từng đôi.' + C('chac', 'Nắm chắc') + C('voi', 'Vội') + '</p>',
      '<p>Mỗi giây là <b>ba điểm</b>, đắt hơn bơi nhiều. Rơi khỏi vòng thì phải làm lại. Nên ai cũng muốn nhanh, mà nhanh quá là mất gấp đôi.</p>',
      '<p>Tháng 8/2026, Jana Attia của Ai Cập đi hết đường trong <b>25,17 giây</b>, mốc tốt nhất của nữ. Dân năm môn bỗng phải tập đu xà, bám tường như vận động viên leo núi. Với người lớn tuổi trong nghề, đó là học lại từ đầu. Với một đứa trẻ hay leo trèo, đó là tin vui.</p>'
    ] },
    boi: { title: 'Bơi: bỗng thành đoạn nghỉ', t: [
      '<p>Chỉ <b>100 mét</b> tự do, chưa tới một phút với người giỏi.</p>',
      '<p>Bơi trong 1 phút 10 giây được 250 điểm. Nhanh hơn hay chậm hơn mỗi hai phần mười giây là một điểm. Trước đây là 200 mét, nay rút ngắn một nửa.</p>',
      '<p>Vì thế một người bơi rất giỏi cũng chỉ hơn người khác mươi mười lăm điểm. Nhưng nhớ rằng mươi điểm là <b>mươi giây</b> ở phần cuối. Và nước còn một việc nữa: nó làm mát, làm lặng, trước khi mọi thứ lại nổi lên.</p>'
    ] },
    chayban: { title: 'Chạy và bắn', t: [
      '<p>Chạy, bắn cho đủ năm bia, chạy tiếp, lặp lại.' + C('binh', 'Bình tĩnh') + C('voi2', 'Bắn vội') + '</p>',
      '<p>Súng laser, bia cách mười mét. Bắn bao nhiêu phát cũng được, tối đa <b>50 giây</b> một lần dừng. Trúng đủ năm thì đi.</p>',
      '<p>Chạy nhanh hơn người khác mười giây phải mất mấy năm tập. Bắn hỏng vài phát là mất đúng mười giây ấy. Người giỏi học cách <b>chậm lại một chút</b> ở mấy chục mét trước trường bắn, cho nhịp thở lắng xuống. Trông như phí thì giờ. Đó là khoản lời nhất cuộc đua.</p>'
    ] },
    xem: { title: 'Xem thi đấu, nhìn vào đâu', t: [
      '<p>Nếu chỉ có hai mươi phút, xem <b>phần chạy bắn</b>. Ai ở đầu là đang thắng thật.' + C('elg', 'Xem lại') + '</p>',
      '<p>Đừng nhìn người chạy, nhìn trường bắn. Thứ hạng đổi ở đó. Đếm bia xanh của người dẫn đầu và người thứ hai.</p>',
      '<p>Ở chung kết nữ thế giới 2026, Farida Khalil của Ai Cập xuất phát trước hơn nửa phút. Tới trường bắn, súng laser của chị <b>không hoạt động</b>. Súng thay cũng hỏng. Hai vận động viên khác cho chị mượn súng của mình. Chị về nhì. Blanka Guzi của Hungary đuổi kịp và vô địch. Bảng điểm không ghi ai đã cho mượn súng.</p>'
    ] },
    batdau: { title: 'Bắt đầu thế nào', t: [
      '<p>Bắt đầu bằng <b>hai</b>: chạy và bắn. Chạy 400 mét, dừng lại ném trúng năm cái lon, chạy tiếp. Ba vòng.</p>',
      '<p>Thay súng bằng bóng tennis, thay bia bằng lon. Điều cần học vẫn y như thật: tim đang đập mà tay phải lặng.</p>',
      '<p>Muốn thử vượt chướng ngại: phòng leo núi và sân tập ninja cho trẻ em có ở các thành phố lớn. Đu xà ngang mười giây, rồi hai mươi giây, là đủ biết còn thiếu gì. Ở Việt Nam, năm môn phối hợp còn rất mới, đội tuyển thường là người <b>chuyển từ môn khác sang</b>.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Pentathlon</b>: năm môn.</li><li><b>Laser run</b>: chạy xen bắn.' + C('binh', 'Xem') + '</li><li><b>Obstacle</b>: vượt chướng ngại.' + C('chac', 'Xem') + '</li></ul>',
      '<ul><li><b>Épée</b>: kiếm ba cạnh, chạm toàn thân.</li><li><b>Ranking round</b>: vòng đấu kiếm gặp tất cả.</li><li><b>Handicap start</b>: xuất phát đuổi.</li></ul>',
      '<ul><li><b>UIPM</b>: liên đoàn quốc tế của môn này.</li><li><b>Monkey bars</b>: thang khỉ.</li><li><b>Buzzer</b>: nút bấm dừng đồng hồ.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'yeu-ngua', name: 'Người yêu ngựa', icon: '🐴', intro: 'Tôi vào đây để tiễn một con ngựa. Nói trước là tôi đang giận.', order: ['vuotcn', 'luat', 'xem', 'kiem', 'boi', 'chayban', 'batdau', 'thuatngu'],
      notes: { vuotcn: 'Ở Tokyo có con ngựa hoảng loạn, bị quất, bị đấm. Cả thế giới thấy. Tôi thà nhớ nó còn hơn thấy nó khổ.', xem: 'Cho mượn súng. Thôi, tôi bớt giận rồi.' } },
    { id: 'lam-nhieu-viec', name: 'Người biết mỗi thứ một chút', icon: '🧰', intro: 'Sửa điện được, nấu ăn được, không giỏi gì hẳn. Có môn cho tôi à?', order: ['luat', 'kiem', 'boi', 'vuotcn', 'chayban', 'xem', 'batdau', 'thuatngu'],
      notes: { luat: 'Không cần nhất ở đâu cả. Chỉ cần đừng bét ở đâu.', chayban: 'Chậm lại một chút trước việc khó. Vợ tôi nói câu này mười năm nay.' } },
    { id: 'me-nong', name: 'Người hay run tay', icon: '🫨', intro: 'Tôi run khi ký tên trước mặt người khác. Họ thì bắn súng lúc tim đập 170.', order: ['chayban', 'xem', 'kiem', 'luat', 'vuotcn', 'boi', 'batdau', 'thuatngu'],
      notes: { chayban: 'Thở ra trước, rồi mới bóp cò. Tôi sẽ thử với cây bút.', kiem: 'Một nhát, một phút, không làm lại. Chắc tôi ngất.' } },
    { id: 'be-leo-treo', name: 'Bé chín tuổi hay leo trèo', icon: '🐒', intro: 'Con đu được hết thang khỉ ở công viên. Mẹ bảo xuống. Ở đây họ cho huy chương.', order: ['vuotcn', 'batdau', 'chayban', 'boi', 'luat', 'kiem', 'xem', 'thuatngu'],
      notes: { vuotcn: 'Nắm chắc cái này rồi mới buông cái kia. Con biết từ lâu rồi.', batdau: 'Ném lon thì nhà con có. Lon của bố.' } },
    { id: 'bao-tang', name: 'Người làm bảo tàng', icon: '🏛️', intro: 'Môn này do chính người lập ra Olympic nghĩ ra. Tôi để ý xem họ giữ gì, bỏ gì.', order: ['luat', 'vuotcn', 'kiem', 'xem', 'boi', 'chayban', 'batdau', 'thuatngu'],
      notes: { luat: 'Giữ được cái cốt là một người làm nhiều việc. Đồ vật thì thay được.', vuotcn: 'Mỗi lần thay một món cũ, luôn có người khóc và có người lần đầu bước vào.' } }
  ],
  close: { title: 'Lời kết: trở lại Versailles', verb: 'xem', t: [
    '<p>Xem lại phần chạy cuối ấy.' + C('elg', '▸ Hơn 13 giây') + '</p>',
    '<p>Người ta kể rằng môn này được nghĩ ra theo hình ảnh một người lính lạc sau lưng địch: cưỡi con ngựa lạ, dùng kiếm, dùng súng, bơi qua sông, chạy về. Nay không còn ai đi lính kiểu ấy. Ngựa đi rồi. Súng cũng chỉ còn là tia sáng.</p>',
    '<p>Vậy cái gì còn lại? Còn một con người phải làm <b>nhiều việc khác nhau, trong cùng một ngày, mà vẫn là mình</b>. Câu chuyện ấy thì chưa cũ. Sáng nay bạn đã đổi vai mấy lần rồi?' + C('chac', '▸ Con đường mới') + '</p>'
  ], challenge: [
    '<p>Cho chạy đường chướng ngại hai lần, một lần vội. Đổi số giây chênh lệch ra điểm: mỗi giây ba điểm.</p>',
    '<p>Chạy tại chỗ thật nhanh một phút, rồi thử xâu kim. Bao nhiêu nhịp thở thì xâu được?</p>',
    '<p>Xem một phần chạy bắn. Ở mỗi lần dừng, đoán ai ra trước. Bạn nhìn vào tay hay vào ngực họ?</p>'
  ] },
  warn: '<p><b>An toàn</b></p><ul><li>Đu xà, leo tường: phải có <b>đệm dày và người trông</b>. Tập rơi xuống bằng hai chân trước đã.</li><li>Bàn tay phồng rộp thì nghỉ. Đu tiếp là rách.</li><li>Laser dùng trong thi đấu là loại yếu, nhưng vẫn <b>không chiếu vào mắt ai</b>. Đừng thay bằng đèn laser mua ngoài chợ.</li><li>Kiếm: phải có mặt nạ, áo giáp, và thầy dạy. Không đùa bằng gậy nhọn.</li><li>Không bơi một mình. Chạy hết sức xong đừng nhảy ngay xuống nước lạnh.</li></ul>',
  next: [
    ['Đấu kiếm', 'Xem riêng phần kiếm, khi không chỉ có một nhát.'],
    ['Hai môn phối hợp mùa đông', 'Cũng chạy xong bắn, nhưng trên tuyết.'],
    ['Cưỡi ngựa', 'Nơi những con ngựa vẫn còn ở lại.']
  ]
};
window.GUIDE.deep = {
  boi: [
    ['Tính thử: đổi mọi thứ ra giây', '<div class="calc">Nhanh hơn 1 giây ở đường chướng ngại = 3 điểm = đi trước 3 giây<br>Nhanh hơn 1 giây ở 100 m bơi = 5 điểm = đi trước 5 giây<br>Thắng thêm 1 trận kiếm = 5 điểm = đi trước 5 giây</div><p>Tính theo từng giây thì bơi đắt hơn. Nhưng ở bể bơi, hơn nhau một giây rất khó; ở đường chướng ngại, tuột tay một lần là mất cả chục giây.</p>']
  ],
  xem: [
    ['Số liệu: chung kết nam, Paris 2024', '<table class="mini"><tr><th></th><th>Điểm</th><th>So với nhất</th></tr><tr><td>Elgendy, Ai Cập</td><td>1.555</td><td></td></tr><tr><td>Sato, Nhật</td><td>1.542</td><td>kém 13</td></tr><tr><td>Malan, Ý</td><td>1.536</td><td>kém 19</td></tr><tr><td>Hernandez, Mexico</td><td>1.532</td><td>kém 23</td></tr></table><p>1.555 điểm là kỷ lục thế giới, và vì nội dung cưỡi ngựa đã bỏ, có lẽ sẽ không ai so được với nó nữa.</p>']
  ],
  vuotcn: [
    ['Tranh luận: bỏ ngựa đi, có còn là môn cũ?', '<p class="debate"><b>Không còn:</b> cưỡi một con ngựa lạ là phần riêng nhất của môn này, buộc con người phải thương lượng với một sinh vật khác. <b>Nên bỏ:</b> con ngựa không được hỏi ý kiến. Vụ ngựa bị đánh ở Tokyo cho thấy điều đó. Ngựa lại đắt, nhiều nước không thể có. Dây và tường thì nơi nào cũng dựng được, trẻ em nào cũng muốn thử.</p>']
  ]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: [
    '<p><b>Hungary, Ai Cập, Anh, Pháp, Ý, Hàn Quốc, Nhật</b>. Ở Ai Cập, đây là một môn trẻ em thi đông như hội.</p>',
    '<p>Môn này có ở Olympic từ Stockholm 1912, nữ từ Sydney 2000. Los Angeles 2028 là kỳ đầu tiên có vượt chướng ngại thay cho cưỡi ngựa.</p>',
    '<p>Ở Đông Nam Á, môn này từng có ở vài kỳ SEA Games, nhưng SEA Games 34 năm 2027 bỏ ra khỏi chương trình. Ở Việt Nam còn rất ít người tập.</p>'
  ],
  events: [
    ['Cúp thế giới 2027', 'nhiều chặng, ngày chưa công bố', 'Cairo, Pazardzhik, Kaunas, Los Angeles, Budapest', 'kênh UIPM trên mạng'],
    ['Giải vô địch thế giới', 'năm 2027, ngày chưa công bố', 'Budapest, Hungary', 'kênh UIPM trên mạng'],
    ['Olympic 2028', '15–18/7/2028', 'Sepulveda Basin, Los Angeles, Mỹ', 'đài có bản quyền tại Việt Nam']
  ]
};
})();
