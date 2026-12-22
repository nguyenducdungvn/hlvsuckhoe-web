/* Nội dung bài "Lịch tập 12 tuần" – khung ở js/guide.js, minh họa ở stage-lich-12-tuan.js
   Viết 22/12/2026. */
(function () {
function C(k, t) { return ' <button class="cue" data-cue="' + k + '">' + t + '</button>'; }
window.GUIDE = {
  slug: 'lich-12-tuan-cho-nguoi-moi',
  tiers: ['Làm quen', 'Tập đúng', 'Chuyên sâu'],
  open: { title: 'Mở đầu: bảy trăm năm mươi nghìn người bắt đầu', t: [
    '<p>Năm 2002, ở Mỹ, hơn <b>750.000 người</b> gửi thư xin bộ hồ sơ của một cuộc thi: thay đổi vóc dáng trong 12 tuần. Có giáo án, có thực đơn, có giải thưởng lớn. Mười hai tuần sau, chỉ khoảng <b>5%</b> đi hết.' + C('nam2002', 'Nhìn hai thanh') + '</p><p>Giáo án của họ không tệ. Chỉ là phần lớn mọi người dừng lại giữa đường.</p>',
    '<p>Cuộc thi ấy do một hãng thực phẩm bổ sung mở, và muốn thi thì phải mua sản phẩm của hãng. Bỏ phần bán hàng đi, còn lại một bài học tốt: <b>12 tuần đủ dài để thấy mình đổi, đủ ngắn để nhìn thấy đích</b>. Vậy phải thiết kế lịch cho người ở tuần thứ chín, chứ không phải người hăng hái ở tuần đầu.' + C('nam2002', '750.000 và 5%') + C('c4', 'Tuần 7 – 9') + '</p>',
    '<p>Lịch này dành cho người đã xong tám tuần đầu ở bài <a href="tap-ta-cho-nguoi-moi.html">Tập tạ cho người mới</a>, hoặc đã tập đều hai tới sáu tháng. Nó có hai tuần nhẹ đặt sẵn, có luật cho buổi lỡ, và chỉ yêu cầu bạn chọn đúng một con số trước khi bắt đầu.' + C('b4', 'Bốn buổi') + C('lobuoi', 'Khi lỡ buổi') + '</p>'
  ] },
  beauty: { title: 'Vẻ đẹp: sóng, không phải dốc', t: [
    '<p>Nhìn hàng cột bên dưới hình: nó không leo thẳng lên. Nó <b>lên, lùi, lên cao hơn, rồi lùi</b>, như sóng. Người đi đường dài nào cũng đi như vậy.' + C('c3', 'Chỗ sóng lùi') + '</p>',
    '<p>Một kế hoạch tốt cho bạn sự nhẹ nhõm: tối thứ Hai không phải nghĩ “hôm nay tập gì”. Mở sổ, làm theo, về nhà ăn cơm.</p>',
    '<p>Bạn sẽ thuộc lịch vào khoảng tuần thứ tư. Từ lúc đó, phòng tập thôi là nơi phải quyết định và thành nơi để làm. Sự lặp lại mà người ngoài thấy chán chính là phần dễ chịu nhất.' + C('c2', 'Tuần 3 – 5') + '</p>'
  ] },
  blocks: {
    chon: { title: 'Chọn số buổi: ba, bốn hay năm?', t: [
      '<p>Chọn số buổi bạn đi được <b>cả trong tuần bận nhất</b>.</p><ul><li><b>Ba buổi</b>: mỗi buổi tập cả người.' + C('b3', 'Xem') + '</li><li><b>Bốn buổi</b>: hai buổi thân trên, hai buổi thân dưới. Đa số nên chọn.' + C('b4', 'Xem') + '</li><li><b>Năm buổi</b>: ngắn hơn, chia nhỏ hơn.' + C('b5', 'Xem') + '</li></ul>',
      '<p>Chia kiểu nào cũng được, miễn mỗi nhóm cơ được gọi <b>khoảng hai lần một tuần</b>. Một tổng hợp 14 nghiên cứu, 392 người: khi số hiệp bằng nhau, tập cả người hay chia nhóm cho kết quả như nhau (Ramos-Campo và cộng sự, 2024).' + C('b4', 'Hai lần một tuần') + '</p>',
      '<p>Vậy số buổi để làm gì? Để có chỗ đặt số hiệp. Ba buổi thì mỗi buổi phải nhồi, tới hơn một tiếng ở tuần nặng. Năm buổi thì mỗi buổi thong thả nhưng dễ lỡ. Bốn buổi là chỗ cân bằng: tới 83 hiệp một tuần ở đỉnh, trong khi ba buổi chỉ chứa được 60.' + C('nhomco', 'Tổng theo nhóm cơ') + '</p>'
    ] },
    chang: { title: 'Sáu chặng của mười hai tuần', t: [
      '<ul><li><b>Tuần 1 – 2</b>, làm quen.' + C('c1', '▶') + '</li><li><b>Tuần 3 – 5</b>, xây.' + C('c2', '▶') + '</li><li><b>Tuần 6</b>, nhẹ.' + C('c3', '▶') + '</li><li><b>Tuần 7 – 9</b>, xây cao hơn.' + C('c4', '▶') + '</li><li><b>Tuần 10 – 11</b>, gắng nhất.' + C('c5', '▶') + '</li><li><b>Tuần 12</b>, nhẹ và đo lại.' + C('c6', '▶') + '</li></ul>',
      '<p>Hai thứ đổi theo chặng: <b>số hiệp</b> và <b>mức gắng</b>. Hai hiệp mỗi bài lên ba, rồi bốn cho hai bài đầu buổi. Chừa lại ba cái, rồi hai, rồi một. Danh sách bài thì giữ nguyên cả 12 tuần để còn so được.' + C('c1', 'Chừa ba') + C('c5', 'Chừa một') + '</p>',
      '<p>Vì sao bài không đổi? Mỗi lần đổi bài, vài tuần đầu bạn tiến nhanh vì học động tác, rồi tưởng nhầm đó là cơ. Giữ nguyên thì số trong sổ nói đúng chuyện. Bài nào gây đau thì đổi ngay, bằng bài cùng hướng lực.</p>'
    ] },
    buoi: { title: 'Lịch bốn buổi, viết ra giấy', t: [
      '<p><b>Thứ Hai, thân trên A</b>: đẩy ngực, chèo tạ, đẩy ghế dốc, kéo cáp xuống, nâng ngang, tay sau.</p><p><b>Thứ Ba, thân dưới A</b>: squat, cuốn đùi, đạp đùi, đá đùi, nhón gót, bụng.</p><p><b>Thứ Năm, thân trên B</b>: đẩy vai, kéo xà, ép cáp, chèo cáp, vai sau, tay trước, tay sau.</p><p><b>Thứ Sáu, thân dưới B</b>: hip thrust, deadlift chân gần thẳng, squat Bulgaria, cuốn đùi, nhón gót, treo nâng chân.</p>' + C('b4', 'Xem trên hình'),
      '<p>Hai bài đầu buổi: 6 – 10 lần, nghỉ 2 – 3 phút. Các bài sau: 10 – 15 lần, nghỉ 1 – 1,5 phút. Cách làm từng bài có ở bảy bài riêng: <a href="tap-nguc-cho-nguoi-moi.html">ngực</a>, <a href="tap-lung-cho-nguoi-moi.html">lưng</a>, <a href="tap-vai-cho-nguoi-moi.html">vai</a>, <a href="tap-tay-cho-nguoi-moi.html">tay</a>, <a href="tap-dui-cho-nguoi-moi.html">đùi</a>, <a href="tap-mong-cho-nguoi-moi.html">mông</a>, <a href="tap-bung-cho-nguoi-moi.html">bụng</a>.</p>',
      '<p>Phòng tập đông thì đổi thứ tự trong cùng buổi, trừ hai bài đầu. Thiếu máy thì thay theo hướng lực: đẩy ngang thay đẩy ngang, kéo dọc thay kéo dọc. Trước hai bài đầu, làm hai tới ba hiệp khởi động với nửa mức tạ, không tính vào số hiệp.' + C('nhomco', 'Mỗi nhóm cơ bao nhiêu hiệp') + '</p>'
    ] },
    tang: { title: 'Khi nào thì thêm tạ?', t: [
      '<p>Khi <b>mọi hiệp</b> đều đạt số lần cao nhất trong khoảng. Ví dụ khoảng 6 – 10: đủ 10, 10, 10 thì buổi sau thêm nấc nhỏ nhất.' + C('tangta', 'Xem ví dụ') + '</p>',
      '<p>Thêm tạ rồi thì số lần sẽ tụt, còn 8 hay 7. Bình thường. Leo lại từ đó. Mỗi buổi chỉ cần <b>một</b> bài nhích lên một chút là buổi ấy có lãi. Hai tuần liền không bài nào nhích: ngủ, ăn và mức gắng, kiểm tra theo đúng thứ tự đó.' + C('tangta', 'Trần rồi mới thêm') + '</p>',
      '<p>Cách này gọi là tăng kép: tăng số lần trước, tăng tạ sau. Nó hợp với bài có nấc tạ thô, như tạ đơn nhảy 2 kg một. Với nâng tạ ngang, từ 6 lên 8 kg là tăng một phần ba, nên phải có khoảng số lần rộng, 12 – 20, mới leo nổi.</p>'
    ] },
    lo: { title: 'Lỡ buổi, ốm, đi công tác', t: [
      '<p>Lỡ một buổi: <b>dời, đừng bỏ, đừng gộp</b>. Buổi thứ Ba thành thứ Tư, cả dãy lùi một ngày.' + C('lobuoi', 'Xem dãy lùi') + '</p>',
      '<p>Lỡ một tuần: làm lại đúng tuần đó. Lỡ hai tuần: lùi về chặng trước, bớt một nấc tạ. Ốm sốt: nghỉ hẳn, khỏi rồi vào lại bằng một tuần nhẹ.' + C('c3', 'Tuần nhẹ') + ' Đi công tác mà khách sạn không có phòng tập: chống đẩy, chùng chân, plank, 25 phút.</p>',
      '<p>Mất ít hơn bạn sợ nhiều. Có thí nghiệm cho nghỉ hẳn mười tuần ở giữa, sau đó người ta lấy lại gần như mọi thứ trong khoảng năm tuần. Chi tiết ở bài <a href="nghi-12-tuan-cho-nguoi-moi.html">nghỉ ngơi trong 12 tuần</a>. Thứ khó lấy lại là thói quen, nên khi bận hãy tập ngắn thay vì không tập.</p>'
    ] },
    do: { title: 'Đo gì ở tuần 1 và tuần 12?', t: [
      '<ul><li>Một tấm ảnh trước, một sau, một ngang. Cùng chỗ, cùng đèn, cùng quần.</li><li>Vòng tay, vòng đùi, vòng bụng.</li><li>Cân nặng trung bình cả tuần.</li><li>Mức tạ của năm bài chính.</li></ul>' + C('c6', 'Tuần 12'),
      '<p>Mong đợi hợp lý sau 12 tuần cho người tập chưa tới một năm, ăn đủ: nam thêm chừng 1 – 2 kg cơ, nữ khoảng một nửa. Tạ ở bài chính tăng 10 – 25%. Đây là ước lượng thận trọng, người lệch lên lệch xuống đều nhiều.</p>',
      '<p>Đừng cân hằng ngày rồi buồn. Cân nặng dao động 1 – 2 kg vì nước, muối, bữa tối. Lấy trung bình bảy ngày, so với trung bình bảy ngày của tuần trước. Và đừng đo vòng tay ngay sau buổi tập.</p>'
    ] },
    sau: { title: 'Xong 12 tuần thì sao?', t: [
      '<p>Nghỉ vài ngày. Xem lại sổ và ảnh. Rồi làm lại 12 tuần nữa, bắt đầu với <b>mức tạ mới</b>.' + C('c1', 'Về lại tuần 1') + '</p>',
      '<p>Vòng hai chỉ nên đổi một tới ba thứ: bài nào nhàm hoặc gây đau thì thay, nhóm cơ nào chậm thì thêm hai tới bốn hiệp mỗi tuần, nhóm nào đã vừa ý thì bớt để nhường sức.' + C('nhomco', 'Xem nhóm nào ít') + '</p>',
      '<p>Sau hai, ba vòng bạn sẽ thôi là người theo lịch và thành người viết lịch. Muốn biết vì sao cơ lớn lên thì đọc <a href="co-lon-len-the-nao.html">Cơ lớn lên thế nào</a>. Ai rủ bạn đi đường tắt thì đọc <a href="the-hinh-sach-va-duong-tat.html">bài này</a> trước.</p>'
    ] },
    thuatngu: { title: 'Thuật ngữ', t: [
      '<ul><li><b>Hiệp, lần</b>: 3 × 10 là ba hiệp, mỗi hiệp mười lần.</li><li><b>Chừa hai</b>: dừng khi còn làm được hai cái nữa.</li><li><b>Tuần nhẹ</b>: tuần bớt hiệp, bớt tạ để lại sức.</li></ul>',
      '<ul><li><b>Trên – dưới</b>: chia buổi theo thân trên, thân dưới.</li><li><b>Đẩy – kéo – chân</b>: chia theo hướng lực.</li><li><b>Tăng kép</b>: tăng số lần, rồi tăng tạ.</li></ul>',
      '<ul><li><b>RIR</b> (reps in reserve): số lần chừa lại.</li><li><b>Deload</b>: tuần nhẹ.</li><li><b>Hiệp quy đổi</b>: bài chính tính 1, bài phụ tính nửa.</li><li><b>Chu kỳ</b> (mesocycle): một khối vài tuần có mục tiêu chung.</li></ul>'
    ] }
  },
  lenses: [
    { id: 'ban', name: 'Người bận', icon: '💼', intro: 'Tuần nào của tôi cũng có một cuộc họp đột xuất. Lịch nào chịu được tôi?', order: ['chon', 'lo', 'buoi', 'tang', 'chang', 'do', 'sau', 'thuatngu'], notes: { chon: 'Chọn ba buổi. Tuần nào rảnh thì thêm một buổi đi bộ.', lo: 'Hai bài đầu buổi là phần đáng giá nhất. Có 25 phút thì làm đúng hai bài ấy.' } },
    { id: 'hang-hai', name: 'Người đang rất hăng', icon: '🔥', intro: 'Cho tôi sáu buổi. Bảy cũng được. Tôi đã mua xong đôi giày mới.', order: ['chang', 'chon', 'lo', 'buoi', 'tang', 'do', 'sau', 'thuatngu'], notes: { chang: 'Hai tuần đầu phải thấy hơi dễ. Nếu thấy khó là bạn đang vay sức của tuần 9.', chon: '750.000 người kia cũng hăng ở tuần đầu.' } },
    { id: 'nu', name: 'Chị em', icon: '🌸', intro: 'Lịch này có phải viết cho đàn ông không? Tôi cần đổi gì?', order: ['buoi', 'chon', 'chang', 'tang', 'do', 'lo', 'sau', 'thuatngu'], notes: { buoi: 'Bài và số hiệp giữ nguyên. Muốn ưu tiên mông thì thêm hai hiệp hip thrust.', chang: 'Ngày hành kinh mệt thì lấy đó làm buổi nhẹ. Không có luật nào bắt nghỉ.' } },
    { id: 'tro-lai', name: 'Người quay lại sau nhiều năm', icon: '↩️', intro: 'Hồi hai mươi tuổi tôi đẩy được 80 kg. Giờ tôi ba mươi tám.', order: ['chang', 'tang', 'lo', 'chon', 'buoi', 'do', 'sau', 'thuatngu'], notes: { chang: 'Kéo dài chặng làm quen thành bốn tuần. Cơ nhớ nhanh hơn gân.', tang: 'Bắt đầu bằng nửa mức tạ ngày xưa. Bạn sẽ đi lên rất nhanh.' } },
    { id: 'ky-su', name: 'Kỹ sư', icon: '📐', intro: 'Cho tôi bảng số hiệp, biến điều khiển, và tiêu chí dừng.', order: ['chang', 'buoi', 'tang', 'do', 'chon', 'lo', 'sau', 'thuatngu'], notes: { chang: 'Biến điều khiển: hiệp và số lần chừa. Biến giữ nguyên: bài, thứ tự.', do: 'Sai số thước dây cỡ nửa xăng-ti-mét. Đo ba lần, lấy số giữa.' } }
  ],
  close: { title: 'Lời kết: người ở tuần thứ chín', verb: 'tập', t: [
    '<p>Trong hai mươi người bắt đầu năm ấy, một người đi hết. Người đó chưa chắc khỏe nhất. Người đó chỉ vẫn tới phòng tập vào thứ Hai của tuần thứ chín.' + C('c4', '▸ Tuần thứ chín') + '</p>',
    '<p>Chọn số buổi, viết ra giấy, dán lên tủ lạnh. Cơm nước thế nào có <a href="an-12-tuan-cho-nguoi-moi.html">thực đơn 12 tuần</a> lo.' + C('b4', '▸ Lịch bốn buổi') + '</p>',
    '<p>Kế hoạch tối ưu trên giấy thua kế hoạch vừa đủ mà bạn làm hết. Bill Phillips, người mở cuộc thi ấy, từng nói: “Tôi biết một nửa những gì mình làm là không có tác dụng.” Ghi sổ là cách để biết nửa nào.' + C('nam2002', '▸ Hai thanh của năm 2002') + '</p>'
  ], challenge: [
    '<p>Ngay bây giờ: mở lịch điện thoại, đặt buổi tập cho cả tuần tới, đúng giờ, đúng tên buổi. Một người bạn cũng đang định bắt đầu? Gửi bài này cho họ và hẹn giờ.</p>',
    '<p>Viết ra ba chuyện dễ làm bạn bỏ dở nhất trong 12 tuần tới, và một câu trả lời sẵn cho mỗi chuyện.</p>',
    '<p>Lấy lịch bạn đang tập, đếm số hiệp quy đổi cho mười nhóm cơ. Nhóm nào dưới 6, nhóm nào trên 20? Vì sao lại thế?</p>'
  ] },
  warn: '<p><b>Lưu ý sức khỏe</b></p><ul><li>Lịch này cho người trưởng thành khỏe mạnh, đã biết động tác cơ bản. Chưa từng tập thì làm tám tuần đầu trước.</li><li>Bệnh tim, huyết áp cao, tiểu đường, đang mang thai, từng mổ xương khớp: hỏi bác sĩ trước.</li><li>Đau khớp kéo dài quá hai tuần, mất ngủ, tim lúc nghỉ nhanh hơn hẳn: chuyển sang tuần nhẹ ngay, không chờ tuần 6.</li><li>Đau ngực, khó thở, ngất: gọi 115.</li></ul>',
  next: [['Lịch 12 tuần chỉ với tạ đơn ở nhà', 'Bốn buổi, một góc phòng.'], ['Vòng hai: tự viết lịch cho mình', 'Chọn chỗ yếu, chia lại số hiệp.'], ['Tập tạ và chạy bộ trong cùng một tuần', 'Xếp thế nào để không cản nhau.']]
};
window.GUIDE.deep = {
  chang: [['Số liệu: số hiệp mỗi tuần, lịch bốn buổi', '<table class="mini"><tr><th>Nhóm cơ</th><th>T1–2</th><th>T3–5</th><th>T6, 12</th><th>T7–11</th></tr><tr><td>Ngực</td><td>6</td><td>9</td><td>4</td><td>10</td></tr><tr><td>Lưng</td><td>8</td><td>12</td><td>6</td><td>14</td></tr><tr><td>Vai (cả ba mặt)</td><td>10</td><td>15</td><td>7</td><td>17</td></tr><tr><td>Tay trước</td><td>6</td><td>9</td><td>4</td><td>10</td></tr><tr><td>Tay sau</td><td>7</td><td>10,5</td><td>4,5</td><td>11,5</td></tr><tr><td>Đùi trước</td><td>8</td><td>12</td><td>5</td><td>13</td></tr><tr><td>Đùi sau</td><td>7</td><td>10,5</td><td>6</td><td>13</td></tr><tr><td>Mông</td><td>9</td><td>13,5</td><td>7,5</td><td>16,5</td></tr><tr><td>Bắp chân, bụng</td><td>4</td><td>6</td><td>2</td><td>6</td></tr></table><p>Bài chính tính 1, bài phụ tính nửa. Hình minh họa tự cộng từ danh sách bài, bạn đổi số buổi là bảng đổi theo.</p>'], ['Cơ chế: vì sao sóng mà không phải dốc thẳng?', '<div class="calc">Mệt tan trong vài ngày tới một, hai tuần. Cơ mới mất đi chậm hơn nhiều.<br>Bớt nửa số hiệp trong một tuần: mệt giảm mạnh, cơ gần như giữ nguyên.<br>Kết quả: tuần 7 bạn bắt đầu với sức cao hơn tuần 5.</div><p>Đây là cách hiểu phổ biến, dựa trên mô hình thể lực – mệt mỏi. Bằng chứng trực tiếp cho tuần nhẹ còn ít, xem bài nghỉ ngơi.</p>']],
  chon: [['Tranh luận: mỗi nhóm cơ một lần hay hai lần một tuần?', '<p class="debate"><b>Một lần:</b> kiểu cổ điển của dân thể hình, mỗi ngày một nhóm cơ, dồn hết sức. <b>Hai lần:</b> hiệp thứ mười hai trong cùng một buổi kém chất lượng hơn hiệp thứ sáu của buổi khác. Khi tổng số hiệp bằng nhau, khác biệt đo được rất nhỏ (Schoenfeld và cộng sự, 2019). Hai lần thắng ở chỗ dễ làm: lỡ một buổi vẫn còn một buổi.</p>']],
  sau: [['Lịch sử: cuộc thi 12 tuần', '<p>Cuộc thi bắt đầu năm 1997, gắn với cuốn sách <b>Body for Life</b> của Bill Phillips và hãng bổ sung EAS. Người dự thi gửi ảnh trước và sau. Người thắng nhận tới 50.000 đô la. Kiểu “ảnh trước – ảnh sau trong 12 tuần” mà bạn thấy khắp mạng hôm nay phần nhiều là con cháu của nó.</p>']]
};
window.GUIDE.where = {
  title: 'Phổ biến ở đâu – giải nào để xem',
  t: ['<p>Kiểu “12 tuần đổi dáng” phổ biến khắp thế giới, từ phòng tập ở Mỹ tới các nhóm mạng ở Việt Nam. Muốn xem người ta chuẩn bị xa hơn 12 tuần thì xem các giải <b>thể hình</b>.</p>', '<p>Phòng tập Việt Nam hay mở cuộc thi đổi dáng nội bộ vào đầu năm và trước hè. Tham gia thì vui, nhưng đọc kỹ thể lệ: có bắt mua gói huấn luyện hay thực phẩm bổ sung không?</p>', '<p>Người thi thể hình chuyên nghiệp cũng dùng khối 12 – 16 tuần, nhưng đó là khối <b>gọt mỡ</b> sau nhiều tháng xây. Một năm của họ có ở bài <a href="the-hinh-cho-nguoi-moi.html">Thể hình</a>. Các mốc dưới đây là ngày họ phải xong.</p>'],
  events: [
    ['Arnold Sports Festival (thể hình, strongman, nhiều môn tạ)', '4–7/3/2027', 'Columbus, Ohio, Mỹ', 'trang arnoldsports.com; tìm tên giải trên YouTube'],
    ['Thể hình ở SEA Games 34', 'trong khoảng 18–29/9/2027', 'Malaysia', 'truyền hình và kênh thể thao trong nước; lịch từng nội dung công bố sau'],
    ['Mr. Olympia', '7–10/10/2027', 'Las Vegas, Mỹ', 'kênh chính thức của Mr. Olympia; truyền trực tiếp thường phải trả phí'],
    ['Vô địch thể hình châu Á (WBPF)', '2027, chưa công bố ngày', 'Việt Nam, dự kiến Quảng Ninh', 'xem tại chỗ'],
    ['Vô địch thể hình thế giới (WBPF) lần 18', 'cuối 2027', 'Thimphu, Bhutan', 'trang của WBPF và báo thể thao trong nước']
  ]
};
})();
