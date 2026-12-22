# Loạt tập thể hình (22/12/2026): bảy nhóm cơ và ba bài kế hoạch 12 tuần. make_guides.py tự nạp.
# Hình bảy nhóm cơ dùng chung js/guides/phong-gym.js; ba bài kế hoạch chỉ dùng stage-chung.js (riêng lịch tập mượn bản đồ cơ của phong-gym.js).
from bai_olympic import b, row, trang

DOI = 'https://doi.org/'
W = 'https://en.wikipedia.org/wiki/'
def a(u, t): return f'<a href="{u}" rel="noopener">{t}</a>'
def nc(ten, doi): return a(DOI + doi, ten)

LOAT_GYM = [
  ('lich-12-tuan-cho-nguoi-moi', 'Lịch tập 12 tuần: viết cho người ở tuần thứ chín', 'Thể hình · kế hoạch 12 tuần'),
  ('nghi-12-tuan-cho-nguoi-moi', 'Nghỉ ngơi 12 tuần: cơ lớn lên lúc bạn không làm gì', 'Thể hình · kế hoạch 12 tuần'),
  ('an-12-tuan-cho-nguoi-moi', 'Thực đơn 12 tuần: bạn không phải nhà vô địch', 'Thể hình · kế hoạch 12 tuần'),
  ('tap-nguc-cho-nguoi-moi', 'Tập ngực: nằm xuống, rồi đẩy', 'Thể hình · nhóm cơ'),
  ('tap-lung-cho-nguoi-moi', 'Tập lưng: cùng chỗ, cùng đèn', 'Thể hình · nhóm cơ'),
  ('tap-vai-cho-nguoi-moi', 'Tập vai: cú đẩy bị khai tử', 'Thể hình · nhóm cơ'),
  ('tap-tay-cho-nguoi-moi', 'Tập tay: thứ đổi được', 'Thể hình · nhóm cơ'),
  ('tap-dui-cho-nguoi-moi', 'Tập đùi và bắp chân: thêm một lần nữa', 'Thể hình · nhóm cơ'),
  ('tap-mong-cho-nguoi-moi', 'Tập mông và đùi sau: động cơ phía sau', 'Thể hình · nhóm cơ'),
  ('tap-bung-cho-nguoi-moi', 'Tập bụng: bốn mươi giây là đủ', 'Thể hình · nhóm cơ')]
NEN = [('tap-ta-cho-nguoi-moi', 'Tập tạ: năm động tác, tám tuần', 'Thể hình · chưa tập bao giờ thì đọc trước'),
       ('co-lon-len-the-nao', 'Cơ lớn lên thế nào', 'Thể hình · hiểu cơ thể'),
       ('an-de-len-co', 'Ăn để lên cơ', 'Thể hình · dinh dưỡng')]
LOI_KHUYEN = 'Liều tập: ' + nc('Pelland và cộng sự, 2025', '10.1007/s40279-025-02344-w') + ' (PubMed)'

def nut(attr, ds):
    """ds: [(giá trị, chữ, 1 = đang chọn | 2 = nổi bật | 0)]"""
    return ''.join(b('data-' + attr, v, t, k == 1, 'hot' if k == 2 else '') for v, t, k in ds)

def bai(ten, pre, title, desc, ogt, ogd, h1, dek, stitle, ssub, tools, noscript, src, kicker='Thể hình · Nhóm cơ · Phòng tập'):
    slug = ten + '-cho-nguoi-moi'
    i = [m[0] for m in LOAT_GYM].index(slug)
    return trang(ten, pre=pre, back='#phong-tap', backtxt='← Phòng tập', title=title + ' | HLV Sức Khỏe', desc=desc, ogt=ogt, ogd=ogd,
                 kicker=kicker, h1=h1, dek=dek, read='Đọc và thử 6–12 phút', stitle=stitle, ssub=ssub, tools=tools,
                 noscript=noscript + ' Bật JavaScript để xem hình.', src='Nguồn: ' + src + '.', more=LOAT_GYM[i+1:] + LOAT_GYM[:i] + NEN)

def coc(ten, bt, loi, act, **k):
    """Trang một nhóm cơ: hàng Bài tập, Lỗi hay gặp, Thí nghiệm."""
    return bai(ten, ['stage-chung.js', 'phong-gym.js'],
               tools=row('Bài tập', nut('bai', bt)) + row('Lỗi hay gặp', nut('loi', loi))
               + row('Thí nghiệm, chuyện kể', nut('act', act) + b('data-spd', '1', '1×', True) + b('data-spd', '0.4', 'Chậm')),
               stitle='Trong phòng tập', ssub='Trên: động tác · Dưới: cơ chính màu đỏ, cơ phụ màu vàng', **k)

GYM = [
 bai('lich-12-tuan', ['stage-chung.js', 'phong-gym.js'],
  title='Lịch tập thể hình 12 tuần: 3, 4 hoặc 5 buổi, số hiệp, tuần nhẹ, cách tăng tạ',
  desc='Lịch tập thể hình 12 tuần cho người đã tập vài tháng: chọn 3, 4 hay 5 buổi, sáu chặng, số hiệp cho từng nhóm cơ, khi nào tăng tạ, lỡ buổi thì làm sao, đo gì ở tuần 1 và tuần 12.',
  ogt='Lịch tập 12 tuần', ogd='Viết cho người ở tuần thứ chín, không phải tuần đầu.', h1='Lịch tập 12 tuần: viết cho người ở <em>tuần thứ chín</em>',
  dek='Ai cũng bắt đầu được. Hai mươi người thì một người đi hết. Bài này cho bạn cái lịch chịu được cả tuần bận, buổi lỡ và hôm chán, rồi nói rõ hôm nào tập gì, mấy hiệp, bao giờ thêm tạ.',
  stitle='Tuần của bạn, và mười hai tuần', ssub='Trên: bảy ngày, bấm vào từng ngày · Dưới: tổng số hiệp mỗi tuần', kicker='Thể hình · Kế hoạch 12 tuần · Phòng tập',
  tools=row('Số buổi', nut('so', [('b3', '3 buổi', 0), ('b4', '4 buổi', 1), ('b5', '5 buổi', 0)]))
       + row('Chặng', nut('ch', [('c1', 'Tuần 1 – 2', 1), ('c2', '3 – 5', 0), ('c3', '6, nhẹ', 0), ('c4', '7 – 9', 0), ('c5', '10 – 11', 0), ('c6', '12, đo', 0)]))
       + row('Xem', nut('act', [('nhomco', 'Hiệp mỗi nhóm cơ', 2), ('tangta', '▶ Khi nào thêm tạ', 0), ('lobuoi', 'Lỡ một buổi', 0), ('nam2002', '▶ Năm 2002', 0)])),
  noscript='Lịch 12 tuần, bốn buổi: thứ Hai thân trên A, thứ Ba thân dưới A, thứ Năm thân trên B, thứ Sáu thân dưới B. Tuần 1–2 hai hiệp mỗi bài, tuần 3–5 ba hiệp, tuần 6 nhẹ, tuần 7–11 thêm một hiệp cho hai bài đầu, tuần 12 nhẹ và đo lại.',
  src='Cuộc thi 12 tuần, số người bỏ cuộc: ' + a('https://www.outsideonline.com/health/training-performance/mr-big/', 'Outside') + ' · Nghiên cứu tra qua PubMed: cả người hay chia buổi ' + nc('Ramos-Campo 2024', '10.1519/JSC.0000000000004774') + ', tần suất ' + nc('Schoenfeld 2019', '10.1080/02640414.2018.1555906') + ', số hiệp ' + nc('Pelland 2025', '10.1007/s40279-025-02344-w') + ' · Danh sách bài, số hiệp và mức chừa do người viết xếp từ các nguồn trên'),
 bai('nghi-12-tuan', ['stage-chung.js'],
  title='Nghỉ ngơi khi tập thể hình: ngủ mấy tiếng, cách mấy ngày, tuần nhẹ, tắm đá',
  desc='Nghỉ ngơi trong kế hoạch tập 12 tuần: ngủ bao nhiêu để giữ cơ, cách mấy ngày tập lại một nhóm cơ, tuần nhẹ làm thế nào, tắm đá có hại không, nghỉ Tết có mất cơ không. Có đèn báo tập hay nghỉ.',
  ogt='Nghỉ ngơi trong 12 tuần', ogd='Cơ lớn lên lúc bạn không làm gì.', h1='Nghỉ ngơi 12 tuần: cơ lớn lên lúc bạn <em>không làm gì</em>',
  dek='Cùng khẩu phần, khác giờ ngủ: một bên mất mỡ, một bên mất phần nạc. Bài này coi nghỉ là một phần của giáo án, có liều lượng hẳn hoi, và cho bạn một cái đèn xanh đỏ để hỏi mỗi sáng.',
  stitle='Đèn báo buổi sáng, và những con số về nghỉ', ssub='Bảng đèn và đường cong hồi phục là mô hình của người viết · các biểu đồ khác là số đo', kicker='Thể hình · Kế hoạch 12 tuần · Phòng tập',
  tools=row('Sáng nay', nut('dh', [('nguit', 'Ngủ ít', 0), ('nhuc', 'Nhức lâu', 0), ('tatut', 'Tạ tụt', 0), ('cau', 'Chán tập', 0), ('khop', 'Đau khớp', 0), ('timnhanh', 'Tim nhanh', 0)]))
       + row('Tập lại sau', nut('cach', [('g24', '24 giờ', 0), ('g72', '72 giờ', 2), ('g168', '7 ngày', 0)]))
       + row('Đã đo', nut('xem', [('ngu14', '▶ Ngủ và mỡ', 2), ('motdem', '▶ Đêm trắng', 0), ('tamda', '▶ Tắm đá', 0), ('tuannhe', '▶ Tuần nhẹ', 0), ('nghi10', 'Nghỉ 10 tuần', 0)])),
  noscript='Nghỉ khi tập tạ: ngủ từ bảy tiếng, cách hai ba ngày mới tập lại cùng nhóm cơ, tuần 6 và 12 bớt nửa số hiệp, đừng tắm đá ngay sau buổi tạ, nghỉ hai tuần gần như không mất cơ.',
  src='Nghiên cứu tra qua PubMed: ngủ và ăn kiêng ' + nc('Nedeltcheva 2010', '10.7326/0003-4819-153-7-201010050-00006') + ', một đêm trắng ' + nc('Lamon 2021', '10.14814/phy2.14660') + ', tuần nhẹ ' + nc('Rogerson 2024', '10.1186/s40798-024-00691-y') + ' và ' + nc('Coleman 2024', '10.7717/peerj.16777') + ', nước lạnh ' + nc('Roberts 2015', '10.1113/JP270570') + ', các cách hồi phục ' + nc('Dupuy 2018', '10.3389/fphys.2018.00403') + ', nghỉ mười tuần ' + nc('Halonen 2024', '10.1111/sms.14739')),
 bai('an-12-tuan', ['stage-chung.js'],
  title='Thực đơn tăng cơ 12 tuần món Việt: theo cân nặng, ngày tập, ngày nghỉ, giỏ đi chợ',
  desc='Thực đơn tăng cơ, giảm mỡ 12 tuần bằng món Việt: bảy ngày đổi theo cân nặng 50, 60, 70, 80 kg, ngày tập và ngày nghỉ, bao nhiêu đạm mỗi bữa, giỏ đi chợ cho cả tuần, cân đứng yên thì chỉnh gì.',
  ogt='Thực đơn 12 tuần', ogd='Phở, cá kho, đậu sốt cà. Đủ đạm, không tra tấn.', h1='Thực đơn 12 tuần: bạn <em>không phải</em> nhà vô địch',
  dek='Nhà vô địch ăn bảy bữa, một ki-lô bò, không muối. Bạn thì không cần. Chọn cân nặng, chọn chặng, lật từng ngày: phở, cá kho, đậu sốt cà vẫn ở đó, chỉ có lượng là đổi.',
  stitle='Mâm cơm của bạn hôm nay', ssub='Thanh cam: gam đạm mỗi bữa · năng lượng là ước lượng, có thể lệch 10 – 15%', kicker='Thể hình · Kế hoạch 12 tuần · Phòng tập',
  tools=row('Cân nặng', nut('can', [('k50', '50 kg', 0), ('k60', '60 kg', 1), ('k70', '70 kg', 0), ('k80', '80 kg', 0)]) + nut('tap', [('ngaytap', 'Ngày tập', 1), ('ngaynghi', 'Ngày nghỉ', 0)]))
       + row('Chặng', nut('ch', [('ghi', 'Tuần 1 – 2', 1), ('xay', 'Xây cơ', 0), ('got', 'Giảm mỡ', 0), ('giu', 'Tuần nhẹ', 0)]))
       + row('Ngày', nut('ngay', [('t2', 'T2', 1), ('t3', 'T3', 0), ('t4', 'T4', 0), ('t5', 'T5', 0), ('t6', 'T6', 0), ('t7', 'T7', 0), ('cn', 'CN', 0)]))
       + row('Xem', nut('act', [('dicho', 'Giỏ đi chợ', 2), ('anhmach', '▶ Nhà vô địch ăn gì', 0), ('tramgam', '▶ Dồn một bữa', 0)])),
  noscript='Thực đơn 12 tuần: đạm 1,6 g cho mỗi ki-lô cân nặng; tuần 1–2 ghi lại, tuần 3–11 dư hoặc bớt một chút, tuần 6 và 12 ăn vừa đủ. Ngày nghỉ bớt một bát cơm, đạm giữ nguyên.',
  src='Khẩu phần Phạm Văn Mách, Lý Đức: ' + a('https://e.vnexpress.net/news/sports/20-eggs-a-day-the-extreme-unapologetic-diet-of-vietnamese-sports-legends-4868298.html', 'VnExpress') + ' · Nghiên cứu tra qua PubMed: đạm ' + nc('Morton 2018', '10.1136/bjsports-2017-097608') + ', một bữa nhiều đạm ' + nc('Trommelen 2023', '10.1016/j.xcrm.2023.101324') + ', giảm cân chậm ' + nc('Garthe 2011', '10.1123/ijsnem.21.2.97') + ', ăn dư ' + nc('Helms 2023', '10.1186/s40798-023-00651-y') + ' · Năng lượng và đạm từng món là giá trị làm tròn do người viết tổng hợp'),
 coc('tap-nguc', [('dayngang', '▶ Đẩy ngang', 1), ('doclen', '▶ Ghế dốc', 2), ('epcap', '▶ Ép cáp', 0), ('chongday', '▶ Chống đẩy', 0), ('xakep', '▶ Xà kép', 0), ('khuyugon', 'Góc khuỷu', 0)],
  [('khuyuxoe', '▶ Khuỷu xòe', 0), ('mongnhac', '▶ Nhấc mông', 0), ('nuahanh', '▶ Nửa đường', 0)], [('chaves', '▶ Ghế dốc có hơn?', 2), ('kyluc', '▶ 164 tới 355 kg', 0)],
  title='Tập ngực cho người mới: 5 bài, góc khuỷu, ghế dốc, chống đẩy tại nhà',
  desc='Tập ngực cho người mới: đẩy ngực ngang, ghế dốc, ép cáp, chống đẩy, xà kép; đặt khuỷu bao nhiêu độ, ba lỗi hay gặp, ghế dốc có làm ngực trên dày hơn không, mỗi tuần mấy hiệp.',
  ogt='Tập ngực: nằm xuống, rồi đẩy', ogd='Năm bài, ba lỗi, một thí nghiệm về ghế dốc.', h1='Tập ngực: nằm xuống, <em>rồi đẩy</em>',
  dek='Bài tập ai cũng làm, và ít ai được chỉ cách nằm. Xem cơ nào đỏ lên ở từng bài, khuỷu nên chếch bao nhiêu, và ghế dốc có đáng công dời ghế không.',
  noscript='Tập ngực: đẩy ngang, đẩy ghế dốc 30 độ, ép cáp; khuỷu chếch 45–60 độ, bả vai khép, mông không rời ghế; hai buổi một tuần.',
  src='Kỷ lục đẩy ngực: ' + a(W + 'Progression_of_the_bench_press_world_record', 'Wikipedia') + ' · Ghế dốc và ghế ngang: ' + nc('Chaves và cộng sự, 2020', '10.70252/FDNB1158') + ' (PubMed) · ' + LOI_KHUYEN),
 coc('tap-lung', [('keoxa', '▶ Kéo xà', 0), ('keoxo', '▶ Kéo cáp xuống', 0), ('cheota', '▶ Chèo tạ', 1), ('cheocap', '▶ Chèo cáp', 0), ('keothang', '▶ Kéo thẳng tay', 0), ('duoilung', '▶ Duỗi lưng', 0)],
  [('lungcong', '▶ Lưng cong', 0), ('giatnguoi', '▶ Giật người', 0), ('xanua', '▶ Xà nửa đường', 0)], [('tayrong', '▶ Nắm rộng hay hẹp?', 2), ('yates', '▶ Mùa thu 1993', 0)],
  title='Tập lưng cho người mới: kéo xà, chèo tạ, cách cảm nhận lưng, sửa lỗi',
  desc='Tập lưng xô cho người mới: kéo xà, kéo cáp xuống, chèo tạ, chèo cáp; nắm rộng hay hẹp, vì sao tập lưng mà mỏi tay, lộ trình tới cái xà đầu tiên, ba lỗi hay gặp, mỗi tuần mấy hiệp.',
  ogt='Tập lưng: cùng chỗ, cùng đèn', ogd='Tập chỗ gương không cho bạn thấy.', h1='Tập lưng: <em>cùng chỗ, cùng đèn</em>',
  dek='Lưng là chỗ gương không cho bạn thấy, nên hay bị quên. Bài này cho bạn thấy nó làm việc thế nào, vì sao cứ tập lưng là mỏi tay, và đường đi từ không tới một cái xà.',
  noscript='Tập lưng: một bài kéo xuống (xà, cáp) và một bài chèo mỗi buổi; kéo khuỷu về túi quần sau, lưng phẳng, thả hết tay; số hiệp kéo ít nhất bằng số hiệp đẩy.',
  src='Ảnh Dorian Yates 1993: ' + a('https://www.bodybuilding.com/fun/dorian_yates_interview_1993_gym_shots.htm', 'Bodybuilding.com') + ' · Sổ tập: ' + a('https://generationiron.com/dorian-yates-training-journal/', 'Generation Iron') + ' · Bề rộng tay cầm: ' + nc('Andersen 2014', '10.1097/JSC.0000000000000232') + ', ' + nc('Lusk 2010', '10.1519/JSC.0b013e3181ddb0ab') + ' (PubMed) · ' + LOI_KHUYEN),
 coc('tap-vai', [('dayvai', '▶ Đẩy vai', 1), ('nangngang', '▶ Nâng tạ ngang', 2), ('nangcap', '▶ Nâng cáp', 0), ('vaisau', '▶ Vai sau', 0)],
  [('ngalung', '▶ Ngả lưng', 0), ('nhuncovai', '▶ Nhún cổ', 0), ('vungta', '▶ Vung tạ', 0)], [('munich', '▶ Trước 1972', 2), ('baphan', '▶ Bài nào gọi vai giữa?', 0), ('tadonhaycap', '▶ Tạ đơn hay cáp?', 0)],
  title='Tập vai cho người mới: đẩy vai, nâng tạ ngang, vai sau, tránh đau vai',
  desc='Tập vai cho người mới: đẩy vai, nâng tạ ngang, nâng cáp, vai sau; vai giữa cần bài nào, tạ đơn hay cáp, ba lỗi hay gặp, vai kêu lục cục có sao không, mỗi tuần mấy hiệp.',
  ogt='Tập vai: cú đẩy bị khai tử', ogd='Ba mặt của một bờ vai, bốn bài là đủ.', h1='Tập vai: <em>cú đẩy</em> bị khai tử',
  dek='Một nội dung Olympic biến mất vì người ta cứ ngả lưng thêm một chút. Phòng tập hôm nay vẫn ngả y như vậy. Bài này chỉ ba mặt của bờ vai, và cách nâng nhẹ mà đúng chỗ.',
  noscript='Tập vai: đẩy vai, nâng tạ ngang, vai sau; nâng tới ngang vai như rót hai ấm nước, cổ dài, không vung người; đẩy ngực gần như không tập vai giữa.',
  src='Nội dung đẩy ở cử tạ Olympic: ' + a(W + 'Clean_and_press', 'Wikipedia') + ' · Nghiên cứu tra qua PubMed: điện cơ ' + nc('Campos 2020', '10.2478/hukin-2020-0033') + ', tạ đơn và cáp ' + nc('Larsen 2025', '10.3389/fphys.2025.1611468') + ' · ' + LOI_KHUYEN),
 coc('tap-tay', [('cuondung', '▶ Cuốn đứng', 1), ('cuondoc', '▶ Cuốn ghế dốc', 0), ('cuonghe', '▶ Ghế Scott', 2), ('daycap', '▶ Đẩy cáp xuống', 0), ('saudau', '▶ Duỗi sau đầu', 0)],
  [('vungnguoi', '▶ Vung người', 0), ('khuyutroi', '▶ Khuỷu trôi', 0)], [('maeo', '▶ Giơ tay qua đầu', 2), ('kassiano', '▶ Dốc hay Scott?', 0)],
  title='Tập tay trước, tay sau cho người mới: 5 bài, đo tay, mỗi tuần mấy hiệp',
  desc='Tập tay trước và tay sau cho người mới: cuốn tạ đứng, cuốn ghế dốc, ghế Scott, đẩy cáp, duỗi tay sau đầu; vì sao giơ tay qua đầu lại hơn, cách đo vòng tay cho đúng, lỗi vung người.',
  ogt='Tập tay: thứ đổi được', ogd='Cậu bé 54 kg và cái ghế mang tên anh.', h1='Tập tay: tập <em>thứ đổi được</em>',
  dek='Cậu bé vai hẹp ở Idaho không đổi được khung xương, nên đổi đôi tay, rồi thành Mr. Olympia đầu tiên. Bài này cho bạn năm bài, hai lỗi, và phần tay to hơn mà ai cũng quên.',
  noscript='Tập tay: một bài tay trước, một bài tay sau cuối buổi thân trên; khuỷu đứng yên như bản lề; duỗi tay sau đầu làm tay sau to hơn duỗi sát thân.',
  src='Larry Scott: ' + a(W + 'Larry_Scott_(bodybuilder)', 'Wikipedia') + ', ' + a('https://fitnessvolt.com/larry-scott-history/', 'Fitness Volt') + ' · Nghiên cứu tra qua PubMed: tay sau ' + nc('Maeo 2022', '10.1080/17461391.2022.2100279') + ', tay trước ' + nc('Kassiano 2025', '10.1055/a-2517-0509') + ' · ' + LOI_KHUYEN),
 coc('tap-dui', [('squat', '▶ Squat', 1), ('dapdui', '▶ Đạp đùi', 0), ('buocchung', '▶ Chùng chân', 0), ('dadui', '▶ Đá đùi', 0), ('nhongot', '▶ Nhón gót', 0)],
  [('squatnua', '▶ Squat nửa', 0), ('gotnhac', '▶ Gót nhấc', 0), ('mongcuon', '▶ Mông cuộn', 0)], [('essen', '▶ Essen 1992', 2), ('kubo', '▶ Squat sâu hay nửa?', 0), ('kinoshita', '▶ Nhón đứng hay ngồi?', 0)],
  title='Tập đùi trước và bắp chân cho người mới: squat, đạp đùi, nhón gót',
  desc='Tập đùi trước và bắp chân cho người mới: squat, đạp đùi, chùng chân, đá đùi, nhón gót đứng; squat sâu tới đâu, gối vượt mũi chân có sao không, vì sao nhón đứng hơn nhón ngồi.',
  ogt='Tập đùi: thêm một lần nữa', ogd='525 pound, 23 lần, một hơi.', h1='Tập đùi: <em>thêm một lần nữa</em>',
  dek='Mùa hè 1992, một người gánh 238 kg rồi đứng lên ngồi xuống hai mươi ba lần. Bạn chỉ cần bắt đầu bằng cái ghế trong bếp. Xem ngồi sâu tới đâu thì cơ nào đỏ lên.',
  noscript='Tập đùi: squat tới khi đùi ngang sàn, gót chạm đất, lưng phẳng; thêm đạp đùi hoặc chùng chân; nhón gót khi đứng thẳng gối; hai buổi một tuần.',
  src='Platz và Hatfield 1992: ' + a('https://barbend.com/news/tom-platz-fred-hatfield-squat-contest/', 'BarBend') + ' · Mức 24 lần: ' + a('https://fitnessvolt.com/mitchell-hooper-platz-squat-record', 'Fitness Volt') + ' · Nghiên cứu tra qua PubMed: độ sâu ' + nc('Kubo 2019', '10.1007/s00421-019-04181-y') + ', bắp chân ' + nc('Kinoshita 2023', '10.3389/fphys.2023.1272106') + ' · ' + LOI_KHUYEN),
 coc('tap-mong', [('hipthrust', '▶ Hip thrust', 1), ('rdl', '▶ Deadlift chân gần thẳng', 0), ('cuondui', '▶ Cuốn đùi', 0), ('bulgaria', '▶ Bulgaria', 0), ('dangchan', '▶ Dang chân', 0)],
  [('uonlung', '▶ Ưỡn lưng', 0), ('rdlcong', '▶ Lưng tròn', 0)], [('plotkin', '▶ Hip thrust hay squat?', 2), ('ngoinam', '▶ Cuốn ngồi hay nằm?', 0)],
  title='Tập mông và đùi sau cho người mới: hip thrust, deadlift, cuốn đùi',
  desc='Tập mông và đùi sau cho người mới: hip thrust, deadlift chân gần thẳng, cuốn đùi ngồi, squat Bulgaria, dang chân; hip thrust hay squat, lỗi ưỡn lưng, tập ở nhà với ghế sofa.',
  ogt='Tập mông, đùi sau: động cơ phía sau', ogd='Một ý nghĩ giữa trận đấu, và một kết quả hòa.', h1='Tập mông và đùi sau: <em>động cơ</em> phía sau',
  dek='Một thầy thể lực ngồi xem võ, thấy người bị đè không hất nổi hông, bèn ra nhà xe ghép máy. Bài tập ấy giờ ở khắp nơi. Xem nó làm gì, thua gì, và phần đùi sau cần thêm bài nào.',
  noscript='Tập mông và đùi sau: hip thrust, deadlift chân gần thẳng, cuốn đùi ngồi; cẳng chân đứng ở đỉnh, lưng phẳng khi cúi; hip thrust và squat làm mông lớn ngang nhau.',
  src='Chuyện hip thrust: ' + a('https://bretcontreras.com/the-evolution-of-the-hip-thrust/', 'Bret Contreras') + ' · Nghiên cứu tra qua PubMed: hip thrust và squat ' + nc('Plotkin 2023', '10.3389/fphys.2023.1279170') + ', ' + nc('bản đính chính 10/2026', '10.3389/fphys.2026.1987823') + ', cuốn đùi ' + nc('Maeo 2021', '10.1249/MSS.0000000000002523') + ' · ' + LOI_KHUYEN),
 coc('tap-bung', [('gapbung', '▶ Gập bụng', 1), ('capquy', '▶ Gập với cáp', 0), ('treochan', '▶ Treo nâng chân', 0), ('banhxe', '▶ Bánh xe', 0), ('plank', '▶ Plank', 0), ('deadbug', '▶ Con bọ ngửa', 0)],
  [('keoco', '▶ Kéo cổ', 0), ('plankvong', '▶ Plank võng', 0), ('gapcao', '▶ Ngồi bật dậy', 0)], [('vispute', '▶ Có giảm mỡ bụng?', 2), ('pilsen', '▶ 9 giờ 38 phút', 0)],
  title='Tập bụng cho người mới: có giảm mỡ bụng không, 6 bài, plank bao lâu',
  desc='Tập bụng cho người mới: tập bụng có giảm mỡ bụng không, sáu bài từ gập bụng, plank tới bánh xe, lỗi kéo cổ và võng lưng, bao lâu thấy sáu múi, gồng bụng khi nâng tạ.',
  ogt='Tập bụng: bốn mươi giây là đủ', ogd='Tập để có cơ. Ăn để thấy cơ.', h1='Tập bụng: <em>bốn mươi giây</em> là đủ',
  dek='Có người plank chín tiếng rưỡi. Có người gập bụng mỗi tối mà cái bụng vẫn ở đó. Bài này tách hai việc: tập để có cơ, ăn để thấy cơ, và chỉ bạn sáu bài đáng làm.',
  noscript='Tập bụng: không làm giảm mỡ bụng tại chỗ; hai ba lần một tuần, một bài gập có tạ và một bài chống lại lực kéo; plank 20–40 giây, lưng võng thì dừng.',
  src='Kỷ lục plank: Guinness World Records · Nghiên cứu tra qua PubMed: mỡ bụng ' + nc('Vispute 2011', '10.1519/JSC.0b013e3181fb4a46') + ', 12 bài bụng ' + a('https://pubmed.ncbi.nlm.nih.gov/9219209/', 'Axler và McGill 1997') + ' · ' + LOI_KHUYEN),
]
