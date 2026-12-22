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
]
