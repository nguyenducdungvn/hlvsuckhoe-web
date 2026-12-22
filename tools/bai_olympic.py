# Loạt bài các môn Olympic còn thiếu (từ 22/12/2026). make_guides.py nạp danh sách TRANG ở đây; cách dùng như cũ:
#   python3 tools/make_guides.py <slug> …  rồi  python3 tools/noi_dung_tinh.py
# doc_tiep(slug): sáu bài kế tiếp trong loạt này, thiếu thì lấy thêm từ BU.

def b(attr, val, txt, on=False, cls=''):
    return f'<button type="button" {attr}="{val}" aria-pressed="{"true" if on else "false"}"{f" class={chr(34)}{cls}{chr(34)}" if cls else ""}>{txt}</button>'

def row(lab, inner):
    return f'<div class="row"><span class="lab">{lab}</span>{inner}</div>'

LOAT = [
  ('bong-ro-cho-nguoi-moi', 'Bóng rổ: phép nhân của cú ba điểm', 'Thể thao · đồng đội · cho người mới'),
  ('bong-ban-cho-nguoi-moi', 'Bóng bàn: quả bóng nói dối', 'Thể thao · vợt · cho người mới'),
  ('quyen-anh-cho-nguoi-moi', 'Quyền Anh: đếm đòn trúng', 'Thể thao · đối kháng · cho người mới'),
  ('taekwondo-cho-nguoi-moi', 'Taekwondo: đòn sáu điểm và cái giá của nó', 'Thể thao · đối kháng · cho người mới'),
  ('judo-cho-nguoi-moi', 'Judo: kéo trước, ném sau', 'Thể thao · đối kháng · cho người mới'),
  ('vat-cho-nguoi-moi', 'Vật: giữ lưng khỏi thảm', 'Thể thao · đối kháng · cho người mới'),
  ('dau-kiem-cho-nguoi-moi', 'Đấu kiếm: một giây dài nhất', 'Thể thao · đối kháng · cho người mới'),
  ('cu-ta-cho-nguoi-moi', 'Cử tạ: ba lần, không hơn', 'Thể thao · sức mạnh · cho người mới'),
  ('ban-sung-cho-nguoi-moi', 'Bắn súng: không ai đứng yên được', 'Thể thao · chính xác · cho người mới'),
  ('the-duc-dung-cu-cho-nguoi-moi', 'Thể dục dụng cụ: khó cộng đẹp', 'Thể thao · biểu diễn · cho người mới'),
]
BU = [('tennis-cho-nguoi-moi', 'Tennis: trận đấu không có đồng hồ', 'Thể thao · vợt · cho người mới'),
      ('cau-long-cho-nguoi-moi', 'Cầu lông: quả cầu biết phanh', 'Thể thao · vợt · cho người mới'),
      ('bong-nem-cho-nguoi-moi', 'Bóng ném: bay qua vạch 6 mét', 'Thể thao · đồng đội · cho người mới'),
      ('khoi-dong-va-gian-co-dung-cach', 'Khởi động và giãn cơ đúng cách', 'Thể thao · nên đọc trước khi ra sân')]
def doc_tiep(slug):
    i = [m[0] for m in LOAT].index(slug)
    return (LOAT[i+1:] + LOAT[:i])[:6] + BU

SAN, KHOP = ['stage-chung.js'], ['stage-chung.js', 'nguoi-khop.js']
def trang(ten, pre=KHOP, back='#vo-duong', backtxt='← Võ đường', date='22/12/2026', **k):
    slug = ten + '-cho-nguoi-moi'
    return dict(slug=slug, date=date, data=ten, stage=f'stage-{ten}.js', pre=pre, three=False, back=back, backtxt=backtxt, more=doc_tiep(slug), **k)

TRANG = [
 trang('bong-ro', back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Bóng rổ cho người mới: luật, cú ba điểm và pha chắn | HLV Sức Khỏe',
  desc='Bóng rổ cho người chưa biết gì: 2 điểm hay 3 điểm, 24 giây, năm lỗi, vì sao phải ném cao, pha chắn rồi cắt, bóng rổ 3x3. Ném thử 100 cú mỗi chỗ trên sân đúng tỉ lệ. Từ bốn cú ba điểm của Curry ở Paris 2024.',
  ogt='Bóng rổ: phép nhân của cú ba điểm', ogd='Ném từ bốn chỗ, đổi góc ném, thêm người kèm. Rồi tính xem cú nào đáng ném nhất.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Bóng rổ: <em>phép nhân</em> của cú ba điểm',
  dek='Ném xa thì khó vào hơn, vậy sao ai cũng thích ném xa? Bài này cho bạn tự ném hàng trăm cú trên sân đúng tỉ lệ, tự tính điểm, rồi xem năm người phối hợp thế nào để có được một cú ném trống.',
  read='Đọc và thử 6–12 phút', stitle='Nửa sân FIBA · vạch ba điểm 6,75 m', ssub='Trên: đường bóng nhìn ngang · Dưới phải: sân nhìn từ trên · Dưới trái: điểm trung bình mỗi cú · sai số tay là giả định',
  tools=row('Chỗ ném', b('data-cho','ro','Sát rổ')+b('data-cho','phat','Ném phạt')+b('data-cho','trung','Tầm trung')+b('data-cho','ba','Ba điểm',True))
       +row('Góc ném', b('data-goc','thap','Thấp')+b('data-goc','dep','Cao vừa, ~50°',True)+b('data-goc','cao','Rất cao')+b('data-kem','kem','Có người kèm'))
       +row('Ném', b('data-act','nem','▶ Một cú',cls='hot')+b('data-act','tram','▶ 100 cú mỗi chỗ',cls='hot')+b('data-mau','curry','▶ Paris 2024',cls='hot'))
       +row('Chắn rồi cắt', b('data-chan','lui','▶ Họ lùi')+b('data-chan','doi','▶ Họ đổi người')+b('data-chan','kep','▶ Họ kẹp hai')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng rổ: năm người mỗi đội, vành cao 3,05 m. Trong vạch được 2 điểm, ngoài vạch 6,75 m được 3, ném phạt được 1. Có 24 giây để ném. Bốn hiệp, mỗi hiệp 10 phút. Phạm lỗi năm lần thì ra sân. Bật JavaScript để ném thử.',
  src='Nguồn: luật và kích thước sân rút gọn theo FIBA · Chung kết Paris 2024: <a href="https://www.fiba.basketball/en/news/its-stephs-world-currys-hot-shooting-gets-usa-another-gold" rel="noopener">FIBA</a> (98 – 87, Curry 24 điểm, 8/12 cú ba điểm, bốn cú trong 132 giây) · Cúp thế giới 2027: <a href="https://en.wikipedia.org/wiki/2027_FIBA_Basketball_World_Cup" rel="noopener">Wikipedia</a> · VBA 2026: <a href="https://nhandan.vn/saigon-heat-vo-dich-vba-2026-post991436.html" rel="noopener">Nhân Dân</a> · 3x3 nữ SEA Games 32: VOH, SGGP. Quỹ đạo tính theo ném xiên, bỏ qua lực cản; tỉ lệ ném vào là kết quả của sai số tay giả định.'),
 trang('bong-ban', pre=SAN, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Bóng bàn cho người mới: đọc xoáy và đỡ giao bóng | HLV Sức Khỏe',
  desc='Bóng bàn cho người chưa biết gì: luật 11 điểm, đổi giao, xoáy lên và xoáy xuống, khi nào ngửa vợt, khi nào úp vợt. Tự đỡ chín kiểu trên bàn đúng tỉ lệ. Từ cây vợt gãy của Vương Sở Khâm ở Paris 2024.',
  ogt='Bóng bàn: quả bóng nói dối', ogd='Ba kiểu xoáy, ba cách để vợt, chín kết quả. Tìm đủ ba ô vào bàn.',
  kicker='Thể thao · Vợt · Cho người mới', h1='Bóng bàn: quả bóng <em>nói dối</em>',
  dek='Quả bóng bay chậm, nhìn hiền khô, bạn đưa vợt ra đỡ và nó rơi thẳng xuống lưới. Bóng không hỏng, tay bạn cũng không hỏng. Bài này cho bạn thấy xoáy đã làm gì, và nghiêng vợt bao nhiêu thì đỡ được.',
  read='Đọc và thử 6–12 phút', stitle='Bàn 2,74 m · lưới 15,25 cm', ssub='Trên: nhìn ngang, đúng tỉ lệ · Dưới: chín cách kết hợp xoáy và mặt vợt · hệ số nảy và ma sát là giá trị hợp lý, không phải số đo',
  tools=row('Quả giao', b('data-xoay','len','Xoáy lên')+b('data-xoay','khong','Không xoáy')+b('data-xoay','xuong','Xoáy xuống',True))
       +row('Mặt vợt của bạn', b('data-vot','up','Úp vợt')+b('data-vot','thang','Vợt đứng',True)+b('data-vot','mo','Ngửa vợt'))
       +row('Xem', b('data-act','danh','▶ Đỡ lại',cls='hot')+b('data-act','ba','So ba quả giao')+b('data-act','luot','Ai đang giao?')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng bàn: ván tới 11 điểm, hơn 2 điểm mới thắng, cứ 2 điểm đổi người giao. Gặp xoáy xuống thì ngửa vợt, gặp xoáy lên thì úp vợt, không xoáy thì để vợt gần như đứng. Bật JavaScript để đỡ thử.',
  src='Nguồn: luật rút gọn theo ITTF · Vương Sở Khâm – Möregårdh, 31/7/2024: <a href="https://www.ittf.com/2025/07/31/one-year-ago-the-day-truls-moregard-stunned-the-world-no" rel="noopener">ITTF</a>, <a href="https://sports.inquirer.net/577311/paris-olympics-china-world-no-1-loses-after-table-tennis-bat-broken/amp" rel="noopener">AFP qua Inquirer</a> · SEA Games 32: Nhân Dân, Tuổi Trẻ · Lịch 2027: ITTF, <a href="https://www.globalgameguide.com/article/2027-wtt-ittf-table-tennis-schedule" rel="noopener">Global Game Guide</a> (dự kiến, xem lại trước ngày thi đấu). Đường bay trong minh họa tính theo trọng lực, lực cản và lực Magnus với hệ số giả định.'),
 trang('quyen-anh',
  title='Quyền Anh cho người mới: luật, bốn cú đấm, cách chấm điểm | HLV Sức Khỏe',
  desc='Quyền Anh Olympic cho người chưa biết gì: ba hiệp ba phút, thang 10 điểm, bốn cú đấm, bốn cách thủ, và chuyện chấn động não. Tự chấm một hiệp như giám khảo. Từ trận Roy Jones Jr. – Park Si-hun ở Seoul 1988.',
  ogt='Quyền Anh: đếm đòn trúng, đừng đếm đòn đánh', ogd='Chọn đòn, chọn cách thủ, rồi ngồi vào ghế giám khảo chấm một hiệp.',
  kicker='Thể thao · Đối kháng · Cho người mới', h1='Quyền Anh: đếm đòn <em>trúng</em>, đừng đếm đòn đánh',
  dek='Một người trúng 86 đòn thua một người trúng 32 đòn. Chuyện có thật, ở chung kết Olympic. Bài này cho bạn thử bốn cú đấm với bốn cách thủ, rồi tự chấm một hiệp xem mắt mình có bị đánh lừa không.',
  read='Đọc và thử 6–12 phút', stitle='Võ đài · đỏ gặp xanh', ssub='Chọn đòn và cách thủ để xem đòn có tới không · hiệp đấu để chấm là mô phỏng ngẫu nhiên',
  tools=row('Đỏ đánh', b('data-dam','jab','▶ Jab',True)+b('data-dam','cross','▶ Cross')+b('data-dam','hook','▶ Móc ngang')+b('data-dam','upper','▶ Móc lên'))
       +row('Xanh thủ', b('data-thu','che','Che cao',True)+b('data-thu','ne','Né ngang')+b('data-thu','lui','Lùi')+b('data-thu','ha','Buông tay'))
       +row('Làm giám khảo', b('data-gk','hiep','▶ Xem một hiệp',cls='hot')+b('data-gk','do','Đỏ thắng')+b('data-gk','xanh','Xanh thắng'))
       +row('Xem', b('data-act','seoul','▶ Seoul 1988',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Quyền Anh Olympic: ba hiệp, mỗi hiệp 3 phút, năm giám khảo. Người thắng hiệp được 10 điểm, người thua 9 hoặc ít hơn. Chỉ tính đòn trúng sạch vào đầu và thân bằng mặt trước găng. Bật JavaScript để chấm thử một hiệp.',
  src='Nguồn: luật rút gọn theo quyền Anh Olympic, World Boxing · Seoul 1988: <a href="https://en.wikipedia.org/wiki/Roy_Jones_Jr." rel="noopener">Roy Jones Jr.</a>, <a href="https://en.wikipedia.org/wiki/Park_Si-hun" rel="noopener">Park Si-hun</a> (Wikipedia) · Mũ bảo hiểm, thang điểm: <a href="https://en.wikipedia.org/wiki/Boxing_at_the_Summer_Olympics" rel="noopener">Wikipedia</a> · LA 2028 có quyền Anh: <a href="https://olympics.com/ioc/news/boxing-to-be-part-of-la28-sports-programme" rel="noopener">IOC</a> · Giải thế giới 2027: <a href="https://24.kz/en/805319-astana-to-host-2027-world-boxing-championships-with-olympic-quotas-at-stake" rel="noopener">24.kz</a> · Nguyễn Thị Tâm 2023: <a href="https://nhandan.vn/nguyen-thi-tam-gianh-ngoi-a-quan-boxing-the-gioi-post744824.html" rel="noopener">Nhân Dân</a>. Hiệp đấu trong minh họa là mô phỏng, không phải trận có thật.'),
 trang('taekwondo',
  title='Taekwondo cho người mới: luật mới 2026, cách tính điểm | HLV Sức Khỏe',
  desc='Taekwondo cho người chưa biết gì: năm đòn từ 1 tới 6 điểm theo luật từ 1/6/2026, gam-jeom, giáp cảm biến, mười giây cuối. Thử đánh chắc và đánh lớn. Từ huy chương bạc của Trần Hiếu Ngân ở Sydney 2000.',
  ogt='Taekwondo: đòn sáu điểm và cái giá của nó', ogd='Thua năm điểm, còn mười giây, một đòn. Bạn chọn đòn nào?',
  kicker='Thể thao · Đối kháng · Cho người mới', h1='Taekwondo: đòn <em>sáu điểm</em> và cái giá của nó',
  dek='Đá vào giáp được hai điểm, xoay người đá vào đầu được sáu. Vậy sao không ai xoay suốt trận? Bài này cho bạn xem từng đòn, tính xem đòn nào đáng đánh, rồi đặt bạn vào mười giây cuối khi đang thua.',
  read='Đọc và thử 6–12 phút', stitle='Thảm đấu 8 × 8 m · hiệp 2 phút', ssub='Điểm theo luật World Taekwondo từ 1/6/2026 · khả năng trúng và phản đòn là số giả định',
  tools=row('Ra đòn', b('data-don','dam','▶ Đấm giáp · 1')+b('data-don','than','▶ Đá giáp · 2')+b('data-don','dau','▶ Đá đầu · 3')+b('data-don','xthan','▶ Xoay, giáp · 4')+b('data-don','xdau','▶ Xoay, đầu · 6',cls='hot'))
       +row('Cả hiệp', b('data-hiep','chac','▶ Đánh chắc',cls='hot')+b('data-hiep','lon','▶ Đánh lớn',cls='hot'))
       +row('Tình huống', b('data-act','muoi','▶ Còn 10 giây, thua 5',cls='hot')+b('data-act','bien','▶ Lùi ra ngoài thảm')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Taekwondo: ba hiệp 2 phút, thắng hai hiệp là thắng. Đấm giáp 1 điểm, đá giáp 2, đá đầu 3, xoay người đá giáp 4, xoay người đá đầu 6 (luật từ 1/6/2026). Mỗi lỗi gam-jeom cho đối phương 1 điểm. Bật JavaScript để thử.',
  src='Nguồn: <a href="https://taekwondo-canada.com/wp-content/uploads/2026/08/2026-06-New-Rules-Kyorugi-WT.pdf" rel="noopener">thay đổi luật từ 1/6/2026</a> (Taekwondo Canada) và luật thi đấu World Taekwondo cùng ngày · Sydney 2000: <a href="https://en.wikipedia.org/wiki/Taekwondo_at_the_2000_Summer_Olympics_%E2%80%93_Women%27s_57_kg" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/Tr%E1%BA%A7n_Hi%E1%BA%BFu_Ng%C3%A2n" rel="noopener">Trần Hiếu Ngân</a> · Giải thế giới 2027: <a href="https://allsportdb.com/Events/2027-World-Taekwondo-Championships-21024" rel="noopener">AllSportDB</a> (dự kiến). Một số giải cho đánh khác thể thức; xem điều lệ từng giải. Khả năng trúng trong minh họa là giả định.'),
 trang('judo',
  title='Judo cho người mới: ippon, bốn cú ném, cách ngã | HLV Sức Khỏe',
  desc='Judo cho người chưa biết gì: ippon, waza-ari, yuko, ghì 5 – 10 – 20 giây, và vì sao phải kéo lệch trước khi ném. Thử bốn đòn với ba chiều kéo. Từ vòng quay rút thăm trong chung kết đồng đội Pháp – Nhật ở Paris 2024.',
  ogt='Judo: kéo trước, ném sau', ogd='Chọn chiều kéo, chọn đòn. Sai chiều thì mạnh mấy cũng không ném được.',
  kicker='Thể thao · Đối kháng · Cho người mới', h1='Judo: <em>kéo</em> trước, ném sau',
  dek='Người đứng vững nặng như tảng đá. Người nhón gót nhẹ như cái ghế. Cả môn judo nằm ở khoảng cách giữa hai câu ấy. Bài này cho bạn tự kéo, tự chọn đòn, và tự thấy vì sao vào đòn sai chiều thì không ném được ai.',
  read='Đọc và thử 6–12 phút', stitle='Thảm judo · trắng ném xanh', ssub='Trên: nhìn ngang · Dưới: trọng tâm và hai bàn chân của người xanh, nhìn từ trên · động tác đã giản lược',
  tools=row('Kéo', b('data-keo','dung','Đứng vững',True)+b('data-keo','truoc','Kéo về trước')+b('data-keo','sau','Đẩy về sau'))
       +row('Vào đòn', b('data-don','osoto','▶ O-soto-gari',cls='hot')+b('data-don','ouchi','▶ O-uchi-gari',cls='hot')+b('data-don','seoi','▶ Ippon-seoi-nage',cls='hot')+b('data-don','uchi','▶ Uchi-mata',cls='hot'))
       +row('Tiếp thảm', b('data-diem','ippon','Ippon',True)+b('data-diem','waza','Waza-ari')+b('data-diem','yuko','Yuko'))
       +row('Xem', b('data-act','ghi','▶ Ghì 20 giây')+b('data-act','thoat','▶ Thoát ở giây 13')+b('data-act','paris','▶ Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Judo: trận 4 phút. Ném đối thủ ngửa trọn lưng là ippon, thắng ngay. Gần trọn là waza-ari, hai lần thành ippon. Tiếp thảm bằng sườn là yuko. Ghì 5 giây yuko, 10 giây waza-ari, 20 giây ippon. Ba shido là thua. Bật JavaScript để thử.',
  src='Nguồn: <a href="https://www.ijf.org/news/show/new-rules-what-to-remember" rel="noopener">luật mới chu kỳ 2025 – 2028</a> (IJF), <a href="https://en.wikipedia.org/wiki/Judo_rules" rel="noopener">Judo rules</a> · Chung kết đồng đội Paris 3/8/2024: <a href="https://www.ijf.org/news/show/the-paris-olympic-mixed-team-champions-are-france" rel="noopener">IJF</a>, <a href="https://en.wikipedia.org/wiki/Judo_at_the_2024_Summer_Olympics_%E2%80%93_Mixed_team" rel="noopener">Wikipedia</a> · Giải thế giới 2027: <a href="https://allsportdb.com/Events/2027-World-Judo-Championships-21153" rel="noopener">AllSportDB</a> · Judo Việt Nam: Lao Động, VietnamNet. Mức lệch trọng tâm trong minh họa là minh họa, không phải số đo.'),
 # đợt 2
 trang('vat',
  title='Vật cho người mới: vật tự do, vật cổ điển, cách tính điểm | HLV Sức Khỏe',
  desc='Môn vật Olympic cho người chưa biết gì: ghim hai vai, đòn 1 – 2 – 4 – 5 điểm, vật tự do khác vật cổ điển chỗ nào, vì sao có trận dừng sớm. Thử từng đòn. Từ đôi giày Mijaín López để lại trên thảm Paris 2024.',
  ogt='Vật: giữ lưng khỏi thảm', ogd='Năm cách lấy điểm, hai kiểu vật. Một đòn được phép ở kiểu này lại bị cấm ở kiểu kia.',
  kicker='Thể thao · Đối kháng · Cho người mới', h1='Vật: giữ <em>lưng</em> khỏi thảm',
  dek='Không đấm, không đá, không có áo để nắm. Cả môn vật xoay quanh một câu hỏi: lưng ai chạm thảm trước. Bài này cho bạn thử từng đòn, cộng điểm, rồi tìm cách thắng trước khi hết giờ.',
  read='Đọc và thử 6–12 phút', stitle='Thảm vật · đỏ ra đòn, xanh chống', ssub='Điểm cộng dồn tới khi đủ chênh lệch để dừng trận · động tác đã giản lược',
  tools=row('Kiểu vật', b('data-kieu','tudo','Vật tự do',True)+b('data-kieu','codien','Vật cổ điển'))
       +row('Ra đòn', b('data-don','chan','▶ Ôm chân · 2',cls='hot')+b('data-don','lan','▶ Lăn · 2',cls='hot')+b('data-don','quat','▶ Ném bổng · 5',cls='hot')+b('data-don','bien','▶ Đẩy ra ngoài · 1'))
       +row('Xem', b('data-act','vai','▶ Ghim hai vai')+b('data-act','giay','▶ Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Vật: hai hiệp 3 phút. Ghim hai vai đối thủ xuống thảm là thắng ngay. Đẩy ra ngoài 1 điểm, quật ngã 2, ném bổng 4 hoặc 5. Vật tự do hơn 10 điểm là dừng, vật cổ điển hơn 8. Vật cổ điển cấm dùng chân và nắm dưới thắt lưng. Bật JavaScript để thử.',
  src='Nguồn: luật rút gọn theo <a href="https://uww.org" rel="noopener">UWW</a> · Chung kết 130 kg Paris 6/8/2024: <a href="https://abcnews.go.com/Sports/wireStory/cuban-greco-roman-wrestler-mijain-lopez-wins-record-112619192" rel="noopener">AP qua ABC News</a>, <a href="https://en.wikipedia.org/wiki/Mija%C3%ADn_L%C3%B3pez" rel="noopener">Wikipedia</a> · Giải thế giới 2027: <a href="https://uww.org/article/las-vegas-host-2027-world-championships" rel="noopener">UWW</a> · SEA Games 33: <a href="https://en.qdnd.vn/culture-sports/sports/sea-games-33-vietnam-add-golds-in-esports-and-fencing-as-wrestling-delivers-breakthrough-success-585945" rel="noopener">Quân đội Nhân dân</a> · SEA Games 34 bỏ môn vật: <a href="https://english.vov.vn/en/sports/vietnam-faces-major-medal-losses-as-sea-games-34-drops-key-sports-post1346261.vov" rel="noopener">VOV</a>.'),
 trang('dau-kiem',
  title='Đấu kiếm cho người mới: ba loại kiếm, quyền tấn công | HLV Sức Khỏe',
  desc='Đấu kiếm cho người chưa biết gì: kiếm liễu, kiếm ba cạnh, kiếm chém khác nhau ra sao, chạm chỗ nào được tính, hai đèn cùng sáng thì ai có điểm. Từ một giây dài nhất của Shin A-lam ở London 2012.',
  ogt='Đấu kiếm: một giây dài nhất', ogd='Chọn kiếm, chọn chỗ chạm, xem đèn nào sáng.',
  kicker='Thể thao · Đối kháng · Cho người mới', h1='Đấu kiếm: một <em>giây</em> dài nhất',
  dek='Hai người áo trắng, hai cái đèn, và trọng tài nói tiếng Pháp. Bài này tách môn đấu kiếm thành ba câu hỏi: kiếm gì, chạm vào đâu, và nếu cùng chạm thì ai được điểm.',
  read='Đọc và thử 6–12 phút', stitle='Đường đấu 14 m · kiếm nối điện', ssub='Trên: hai kiếm thủ · Dưới: chỗ tính điểm tô màu lục · tư thế và khoảng cách đã giản lược',
  tools=row('Loại kiếm', b('data-kiem','lieu','Kiếm liễu',True)+b('data-kiem','bacanh','Kiếm ba cạnh')+b('data-kiem','chem','Kiếm chém'))
       +row('Chạm vào', b('data-cham','than','▶ Thân',True)+b('data-cham','tay','▶ Tay')+b('data-cham','dau','▶ Đầu')+b('data-cham','dui','▶ Đùi'))
       +row('Tình huống', b('data-act','cung','▶ Cùng chạm',cls='hot')+b('data-act','gat','▶ Gạt và đánh trả',cls='hot')+b('data-act','giay','▶ London 2012',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đấu kiếm: kiếm liễu chỉ tính phần thân, kiếm ba cạnh tính cả người, kiếm chém tính từ hông trở lên. Cùng chạm thì ở kiếm ba cạnh cả hai có điểm, ở hai loại kia chỉ người có quyền tấn công được điểm. Vòng loại trực tiếp đấu tới 15 điểm. Bật JavaScript để thử.',
  src='Nguồn: <a href="https://static.fie.org/uploads/35/179354-technical%20rules%20ang.pdf" rel="noopener">luật kỹ thuật FIE</a> · London 30/7/2012: <a href="https://en.wikipedia.org/wiki/Fencing%27s_Never-Ending_Second" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/Shin_A-lam" rel="noopener">Shin A-lam</a>, <a href="https://fencing.net/5742/the-longest-second/" rel="noopener">fencing.net</a> · Giải thế giới 2027: <a href="https://allsportdb.com/Events/2027-World-Fencing-Championships-20467" rel="noopener">AllSportDB</a> · LA 2028: <a href="https://fencing.net/guides/los-angeles-2028-olympics/" rel="noopener">fencing.net</a> · SEA Games 33: Quân đội Nhân dân · SEA Games 34: VOV.'),
 trang('cu-ta', back='#phong-tap', backtxt='← Phòng tập',
  title='Cử tạ cho người mới: cử giật, cử đẩy, chọn mức tạ | HLV Sức Khỏe',
  desc='Cử tạ Olympic cho người chưa biết gì: cử giật, cử đẩy, ba lần cử, vì sao không được giảm tạ, đọc mức tạ bằng màu đĩa. Tự chọn mức mở màn. Từ ba lần 128 kg của Trịnh Văn Vinh ở Paris 2024.',
  ogt='Cử tạ: ba lần, không hơn', ogd='Mở màn an toàn hay sát giới hạn? Bạn chọn, rồi xem ba lần cử.',
  kicker='Thể thao · Sức mạnh · Cho người mới', h1='Cử tạ: <em>ba lần</em>, không hơn',
  dek='Nhìn thì tưởng ai khỏe hơn là thắng. Thật ra người ta không nâng tạ qua đầu mà chui xuống dưới nó, và trận đấu nằm một nửa ở con số viết trên giấy. Bài này cho bạn xem kỹ thuật, rồi cho bạn ngồi ghế huấn luyện viên.',
  read='Đọc và thử 6–12 phút', stitle='Bục cử tạ · nhìn ngang', ssub='Chấm vàng: đường đi của thanh tạ · Dưới: đĩa tạ đúng màu · khả năng thành công là số giả định',
  tools=row('Kỹ thuật', b('data-cu','giat','▶ Cử giật',True)+b('data-cu','day','▶ Cử đẩy'))
       +row('Mở màn', b('data-muc','nhe','▶ 120, an toàn',cls='hot')+b('data-muc','vua','▶ 126, vừa sức',cls='hot')+b('data-muc','nang','▶ 130, sát giới hạn',cls='hot')+b('data-act','nghin','1.000 buổi'))
       +row('Xem', b('data-act','vinh','▶ Paris 2024',cls='hot')+b('data-act','mau','Đọc màu đĩa')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Cử tạ: cử giật và cử đẩy, mỗi phần ba lần, lấy lần tốt nhất cộng lại thành tổng cử. Hỏng thì chỉ được cử lại mức đó hoặc nặng hơn. Đĩa đỏ 25 kg, xanh lam 20, vàng 15, lục 10. Bật JavaScript để thử.',
  src='Nguồn: luật rút gọn theo <a href="https://iwf.sport/weightlifting_/competition-flow/" rel="noopener">IWF</a> · Trịnh Văn Vinh 7/8/2024: <a href="https://tuoitre.vn/vi-sao-luc-si-trinh-van-vinh-khong-vuot-qua-chinh-minh-tai-olympic-2024-20240808110101396.htm" rel="noopener">Tuổi Trẻ</a> · Hạng cân LA 2028: <a href="https://iwf.sport/2025/11/03/bodyweight-categories-for-the-2028-olympics-in-los-angeles-are-defined/" rel="noopener">IWF</a> · Trần Lê Quốc Toàn: <a href="https://vietnamnet.vn/en/weightlifter-s-olympic-medal-arrives-9-years-late-2068471.html" rel="noopener">VietNamNet</a> · Trần Minh Trí ở ASIAD 2026: <a href="https://english.vov.vn/en/sports/asiad-20-vietnam-weightlifting-wins-first-medal-in-mens-65kg-category-post1335664.vov" rel="noopener">VOV</a> · Giải thế giới 2027: <a href="https://allsportdb.com/Events/2027-World-Weightlifting-Championships-21517" rel="noopener">AllSportDB</a>. Lực sĩ trong phần chọn mức tạ là giả định.'),
 trang('ban-sung', pre=SAN, back='#san-co', backtxt='← Bãi cỏ',
  title='Bắn súng cho người mới: vùng rung, bóp cò, cách tính 10,9 | HLV Sức Khỏe',
  desc='Bắn súng thể thao cho người chưa biết gì: vòng 10 rộng 11,5 mm, vì sao điểm ngắm luôn rung, bóp cò êm, chung kết loại dần. Tự bắn trên bia đúng tỉ lệ. Từ viên 10,7 của Hoàng Xuân Vinh ở Rio 2016.',
  ogt='Bắn súng: không ai đứng yên được', ogd='Điểm ngắm đang rung. Canh vùng xanh rồi bóp cò.',
  kicker='Thể thao · Chính xác · Cho người mới', h1='Bắn súng: không ai <em>đứng yên</em> được',
  dek='Vòng 10 rộng bằng cái cúc áo, cách bạn mười mét, và tay bạn đang run. Tay nhà vô địch Olympic cũng run. Bài này cho bạn cầm thử điểm ngắm ấy, rồi kể xem người giỏi làm khác bạn ở chỗ nào.',
  read='Đọc và thử 6–12 phút', stitle='Bia súng ngắn hơi 10 m', ssub='Vòng 10 rộng 11,5 mm, đúng tỉ lệ · thanh bên phải: thời gian giữ súng · độ rung là giả định',
  tools=row('Người bắn', b('data-ai','moi','Người mới',True)+b('data-ai','thu','Xạ thủ')+b('data-ai','run','Tim đập nhanh'))
       +row('Ngón tay', b('data-co','em','Bóp êm',True)+b('data-co','giat','Giật cò'))
       +row('Bắn', b('data-act','bop','Bóp cò',cls='hot')+b('data-act','muoi','▶ Mười viên')+b('data-act','rio','▶ Rio 2016',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bắn súng ngắn hơi: đứng, cầm một tay, cách bia 10 m. Vòng 10 rộng 11,5 mm. Vòng loại 60 viên, tám người vào chung kết, người thấp điểm bị loại dần. Chung kết tính tới phần mười, tối đa 10,9 mỗi viên. Bật JavaScript để bắn thử.',
  src='Nguồn: <a href="https://en.wikipedia.org/wiki/ISSF_10_meter_air_pistol" rel="noopener">10 m súng ngắn hơi</a> · Rio 6/8/2016: <a href="https://en.wikipedia.org/wiki/Shooting_at_the_2016_Summer_Olympics_%E2%80%93_Men%27s_10_metre_air_pistol" rel="noopener">Wikipedia</a>; London 2012: <a href="https://en.wikipedia.org/wiki/Ho%C3%A0ng_Xu%C3%A2n_Vinh" rel="noopener">Hoàng Xuân Vinh</a>; cách tập: <a href="https://news.tuoitre.vn/shooter-hoang-xuan-vinh-vietnams-first-olympic-gold-medalist-is-actually-short-sighted-1035142.htm" rel="noopener">Tuổi Trẻ News</a> · Trịnh Thu Vinh 11/2026: <a href="https://znews.vn/viet-nam-co-suat-du-olympic-2028-dau-tien-post1695547.html" rel="noopener">Znews</a> · Lịch 2027: <a href="https://www.issf-sports.org/news/4846" rel="noopener">ISSF</a> · Thay đổi chung kết: <a href="https://www.ssusa.org/content/la28-shooting-event-finals-will-be-faster-and-better-built-for-broadcast/" rel="noopener">SSUSA</a>. Độ rung và người bắn trong hình là giả định.'),
 trang('the-duc-dung-cu', back='#phong-tap', backtxt='← Phòng tập',
  title='Thể dục dụng cụ cho người mới: điểm D, điểm E, tám dụng cụ | HLV Sức Khỏe',
  desc='Thể dục dụng cụ cho người chưa biết gì: điểm khó cộng điểm đẹp, ngã trừ một điểm, tám dụng cụ của nam và nữ, vì sao chọn bài khó hay bài chắc. Từ lượt ngựa vòng cuối cùng của Nedoroscik ở Paris 2024.',
  ogt='Thể dục dụng cụ: khó cộng đẹp', ogd='Chọn bài dễ, vừa hay khó. Rồi xem có đứng được không.',
  kicker='Thể thao · Biểu diễn · Cho người mới', h1='Thể dục dụng cụ: <em>khó</em> cộng đẹp',
  dek='Ai cũng bay, ai cũng đẹp, mà người 13 điểm, người 15 điểm. Bài này cho bạn chọn bài thi, làm giám khảo trừ điểm, và hiểu vì sao có lúc người ta cố tình không làm động tác khó nhất của mình.',
  read='Đọc và thử 6–12 phút', stitle='Xà đơn và tám dụng cụ', ssub='Trên: một bài xà đơn rút gọn · Dưới: tám dụng cụ · mức điểm và khả năng ngã là số giả định',
  tools=row('Chọn bài', b('data-bai','de','▶ Dễ',cls='hot')+b('data-bai','trung','▶ Vừa',cls='hot')+b('data-bai','kho','▶ Khó',cls='hot')+b('data-act','nghin','1.000 lượt'))
       +row('Trừ điểm E', b('data-loi','nho','−0,1')+b('data-loi','vuaphai','−0,3')+b('data-loi','lon','−0,5')+b('data-loi','nga','Ngã −1,0')+b('data-loi','xoa','Làm lại'))
       +row('Dụng cụ', b('data-dc','san','Sàn')+b('data-dc','ngua','Ngựa vòng')+b('data-dc','vong','Vòng treo')+b('data-dc','chong','Nhảy chống')+b('data-dc','kep','Xà kép')+b('data-dc','don','Xà đơn',True)+b('data-dc','lech','Xà lệch')+b('data-dc','cau','Cầu thăng bằng'))
       +row('Xem', b('data-act','paris','▶ Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Thể dục dụng cụ: điểm bằng độ khó D cộng thực hiện E. E bắt đầu từ 10, lỗi nhỏ trừ 0,1, vừa 0,3, lớn 0,5, ngã 1,0. Nam thi sáu dụng cụ, nữ thi bốn. Chung kết đồng đội mỗi dụng cụ ba người, tính cả ba. Bật JavaScript để thử.',
  src='Nguồn: <a href="https://www.insidegymnastics.com/news-features/breaking-down-the-2028-code-mens-gymnastics-olympics/" rel="noopener">thay đổi luật tính điểm nam 2025 – 2028</a>, FIG Code of Points · Nedoroscik 29/7/2024: <a href="https://www.ksl.com/article/51083312/stephen-nedoroscik-waited-his-whole-life-for-one-routine-the-us-pommel-horse-specialist-nailed-it" rel="noopener">AP qua KSL</a>, <a href="https://www.cbsnews.com/news/stephen-nedoroscik-pommel-horse-final-2024-paris-olympics" rel="noopener">CBS News</a> · Khiếu nại ở chung kết sàn nữ: <a href="https://www.npr.org/2024/08/11/g-s1-16509/us-gymnast-jordan-chiles-bronze-medal-return" rel="noopener">NPR</a> · Việt Nam: <a href="https://nhandan.vn/buoc-chay-da-hoan-hao-post966961.html" rel="noopener">Nhân Dân</a>, <a href="https://tienphong.vn/post-1877654.html" rel="noopener">Tiền Phong</a> · Giải thế giới 2027: <a href="https://allsportdb.com/Events/2027-World-Artistic-Gymnastics-Championships-16129" rel="noopener">AllSportDB</a> · LA 2028: NBC Los Angeles.'),
]
