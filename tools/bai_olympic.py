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
  ('leo-nui-cho-nguoi-moi', 'Leo núi thể thao: hông vào tường', 'Thể thao · leo trèo · cho người mới'),
  ('truot-van-cho-nguoi-moi', 'Trượt ván: cú cuối cùng', 'Thể thao · đường phố · cho người mới'),
  ('xe-dap-duong-truong-cho-nguoi-moi', 'Xe đạp đường trường: trốn gió', 'Thể thao · tốc độ · cho người mới'),
  ('xe-dap-long-chao-cho-nguoi-moi', 'Xe đạp lòng chảo: đi chậm mới khó', 'Thể thao · tốc độ · cho người mới'),
  ('bong-nuoc-cho-nguoi-moi', 'Bóng nước: không ai chạm đáy', 'Thể thao · đồng đội · cho người mới'),
  ('truot-bang-nghe-thuat-cho-nguoi-moi', 'Trượt băng nghệ thuật: bốn vòng trong hơn nửa giây', 'Thể thao · băng và tuyết · cho người mới'),
  ('truot-bang-toc-do-cho-nguoi-moi', 'Trượt băng tốc độ: vòng cuối', 'Thể thao · băng và tuyết · cho người mới'),
  ('truot-bang-cu-ly-ngan-cho-nguoi-moi', 'Trượt băng cự ly ngắn: người còn đứng', 'Thể thao · băng và tuyết · cho người mới'),
  ('curling-cho-nguoi-moi', 'Curling: sau khi đã buông tay', 'Thể thao · băng và tuyết · cho người mới'),
  ('biathlon-cho-nguoi-moi', 'Biathlon: thở gấp, tay yên', 'Thể thao · băng và tuyết · cho người mới'),
  ('truot-tuyet-bang-dong-cho-nguoi-moi', 'Trượt tuyết băng đồng: con dốc cuối', 'Thể thao · băng và tuyết · cho người mới'),
  ('nhay-tuyet-cho-nguoi-moi', 'Nhảy tuyết: nằm trên không khí', 'Thể thao · băng và tuyết · cho người mới'),
  ('xe-truot-long-mang-cho-nguoi-moi', 'Xe trượt lòng máng: bốn phần trăm giây', 'Thể thao · băng và tuyết · cho người mới'),
  ('luge-va-skeleton-cho-nguoi-moi', 'Luge và skeleton: nằm yên mà lái', 'Thể thao · băng và tuyết · cho người mới'),
  ('truot-tuyet-tu-do-cho-nguoi-moi', 'Trượt tuyết tự do: 83,71 và 83,71', 'Thể thao · băng và tuyết · cho người mới'),
  ('van-truot-tuyet-cho-nguoi-moi', 'Ván trượt tuyết: lượt thứ ba', 'Thể thao · băng và tuyết · cho người mới'),
  ('leo-nui-truot-tuyet-cho-nguoi-moi', 'Leo núi trượt tuyết: ba lần thay đồ', 'Thể thao · băng và tuyết · cho người mới'),
  ('the-duc-nhip-dieu-cho-nguoi-moi', 'Thể dục nhịp điệu: hai giây chờ một chiếc vòng', 'Thể thao · phòng tập · cho người mới'),
  ('trampoline-cho-nguoi-moi', 'Trampoline: mỗi giây trên không là một điểm', 'Thể thao · phòng tập · cho người mới'),
  ('boi-nghe-thuat-cho-nguoi-moi', 'Bơi nghệ thuật: phần không ai thấy', 'Thể thao · bể bơi · cho người mới'),
  ('boi-duong-dai-cho-nguoi-moi', 'Bơi đường dài: vòng ra sau trụ cầu', 'Thể thao · bể bơi · cho người mới'),
  ('canoe-vuot-thac-cho-nguoi-moi', 'Canoe vượt thác: chạm một cột vẫn vàng', 'Thể thao · bến thuyền · cho người mới'),
  ('bong-chuyen-bai-bien-cho-nguoi-moi', 'Bóng chuyền bãi biển: hai người và một bài hát', 'Thể thao · núi và biển · cho người mới'),
  ('rugby-7-cho-nguoi-moi', 'Rugby 7: tám mươi lăm mét sau tiếng còi', 'Thể thao · sân bóng · cho người mới'),
  ('squash-cho-nguoi-moi', 'Squash: hai người trong một căn phòng', 'Thể thao · nhà thi đấu · cho người mới'),
  ('xe-dap-dia-hinh-cho-nguoi-moi', 'Xe đạp địa hình: 36 giây sau chiếc lốp xì', 'Thể thao · trường đua · cho người mới'),
  ('bmx-cho-nguoi-moi', 'BMX: chiếc xe nhỏ và khúc cua đầu tiên', 'Thể thao · trường đua · cho người mới'),
  ('bong-mem-cho-nguoi-moi', 'Bóng mềm: quả bóng bật khỏi cổ tay', 'Thể thao · sân bóng · cho người mới'),
  ('cricket-cho-nguoi-moi', 'Cricket: sáu bóng cuối và sợi dây biên', 'Thể thao · sân bóng · cho người mới'),
  ('lacrosse-cho-nguoi-moi', 'Lacrosse: cây vợt có lưới và bàn thắng vàng', 'Thể thao · sân bóng · cho người mới'),
  ('flag-football-cho-nguoi-moi', 'Flag football: ba giây trước vạch', 'Thể thao · sân bóng · cho người mới'),
  ('ba-mon-cho-nguoi-moi', 'Ba môn phối hợp: mười lăm giây ở cây số cuối', 'Thể thao · đường đua · cho người mới'),
  ('nam-mon-cho-nguoi-moi', 'Năm môn phối hợp hiện đại: con ngựa cuối cùng', 'Thể thao · bãi cỏ · cho người mới'),
  ('vuot-rao-cho-nguoi-moi', 'Vượt rào và chướng ngại: từ thứ mười một', 'Thể thao · điền kinh · cho người mới'),
  ('di-bo-cho-nguoi-moi', 'Đi bộ thể thao: hai phút đứng yên', 'Thể thao · điền kinh · cho người mới'),
  ('muoi-mon-cho-nguoi-moi', 'Mười môn phối hợp: 20 điểm sau hai ngày', 'Thể thao · điền kinh · cho người mới'),
  ('co-vay-cho-nguoi-moi', 'Cờ vây: nước thứ 78', 'Thể thao · bàn cờ · cho người mới'),
  ('nhay-du-cho-nguoi-moi', 'Nhảy dù: người bước ra không mang dù', 'Thể thao · núi và biển · cho người mới'),
  ('nhay-day-cho-nguoi-moi', 'Nhảy dây: 238 lần trong 30 giây', 'Thể thao · phòng tập · cho người mới'),
  ('rubik-cho-nguoi-moi', 'Rubik: từ 22,95 xuống 2,51 giây', 'Thể thao · khu trò chơi · cho người mới'),
  ('yoyo-cho-nguoi-moi', 'Yoyo: ba phút ở Himeji', 'Thể thao · khu trò chơi · cho người mới'),
  ('phi-tieu-cho-nguoi-moi', 'Phi tiêu: hai người, chín mũi', 'Thể thao · nhà thi đấu · cho người mới'),
  ('cheo-kayak-va-sup-cho-nguoi-moi', 'Chèo kayak và SUP: đọc gió trước đã', 'Thể thao · bến thuyền · cho người mới'),
  ('di-bo-hang-ngay-cho-nguoi-moi', 'Đi bộ hằng ngày: 7.000 bước là đủ', 'Thể thao · sân điền kinh · cho người mới'),
  ('da-cau-cho-nguoi-moi', 'Đá cầu: bảy vàng ở Hagen', 'Thể thao · nhà thi đấu · cho người mới'),
  ('bida-cho-nguoi-moi', 'Bida ba băng: con đường vòng', 'Thể thao · nhà thi đấu · cho người mới'),
  ('yoga-cho-nguoi-moi', 'Yoga: đưa sàn nhà lên gần tay', 'Thể thao · phòng tập · cho người mới'),
  ('cau-may-cho-nguoi-moi', 'Cầu mây: Nagoya, hiệp ba', 'Thể thao · nhà thi đấu · cho người mới'),
  ('futsal-cho-nguoi-moi', 'Futsal: phút 39 ở Litva', 'Thể thao · nhà thi đấu · cho người mới'),
  ('karate-cho-nguoi-moi', 'Karate: ba người, một nhịp', 'Thể thao · võ đường · cho người mới'),
  ('vovinam-cho-nguoi-moi', 'Vovinam: đôi chân biết bay', 'Thể thao · võ đường · cho người mới'),
  ('muay-thai-cho-nguoi-moi', 'Muay Thái: tám điểm chạm', 'Thể thao · võ đường · cho người mới'),
  ('jiu-jitsu-cho-nguoi-moi', 'Jiu-jitsu: Denver, 57 giây', 'Thể thao · võ đường · cho người mới'),
  ('wushu-cho-nguoi-moi', 'Wushu: hai phần trăm điểm', 'Thể thao · võ đường · cho người mới'),
  ('pencak-silat-cho-nguoi-moi', 'Pencak silat: ngã bốn lần ở Jakarta', 'Thể thao · võ đường · cho người mới'),
  ('padel-cho-nguoi-moi', 'Padel: bức tường trả bóng', 'Thể thao · nhà thi đấu · cho người mới'),
  ('bowling-cho-nguoi-moi', 'Bowling: mười ky dựng lại', 'Thể thao · nhà thi đấu · cho người mới'),
  ('breaking-cho-nguoi-moi', 'Breaking: đứng hình ở nhịp tám', 'Thể thao · phòng tập · cho người mới'),
  ('parkour-cho-nguoi-moi', 'Parkour: con đường từ Đà Lạt', 'Thể thao · núi và biển · cho người mới'),
  ('patin-cho-nguoi-moi', 'Patin: thua một cái bánh xe', 'Thể thao · trường đua · cho người mới'),
  ('chay-dia-hinh-cho-nguoi-moi', 'Chạy địa hình: dốc thì đi bộ', 'Thể thao · núi và biển · cho người mới'),
  ('lan-cho-nguoi-moi', 'Lặn: lên khi vẫn còn dư', 'Thể thao · núi và biển · cho người mới'),
  ('keo-co-cho-nguoi-moi', 'Kéo co: sợi dây đứng yên', 'Thể thao · bãi cỏ · cho người mới'),
  ('day-gay-cho-nguoi-moi', 'Đẩy gậy: hai người, một cây tre', 'Thể thao · bãi cỏ · cho người mới'),
  ('ban-no-cho-nguoi-moi', 'Bắn nỏ: cái cuống lá ở hai mươi mét', 'Thể thao · bãi cỏ · cho người mới'),
  ('dua-thuyen-rong-cho-nguoi-moi', 'Đua thuyền rồng: chín mươi phân', 'Thể thao · bến thuyền · cho người mới'),
  ('sumo-cho-nguoi-moi', 'Sumo: người hạng bảy', 'Thể thao · võ đường · cho người mới'),
  ('kendo-cho-nguoi-moi', 'Kendo: đánh trúng chưa phải là xong', 'Thể thao · võ đường · cho người mới'),
  ('aikido-cho-nguoi-moi', 'Aikido: đổi hướng thay vì chặn', 'Thể thao · võ đường · cho người mới'),
  ('kabaddi-cho-nguoi-moi', 'Kabaddi: một hơi, đi rồi về', 'Thể thao · võ đường · cho người mới'),
  ('teqball-cho-nguoi-moi', 'Teqball: người bẻ cong cái bàn', 'Thể thao · nhà thi đấu · cho người mới'),
  ('netball-cho-nguoi-moi', 'Netball: mỗi người một ô', 'Thể thao · nhà thi đấu · cho người mới'),
  ('floorball-cho-nguoi-moi', 'Floorball: quả bóng 23 gram', 'Thể thao · nhà thi đấu · cho người mới'),
  ('ultimate-cho-nguoi-moi', 'Ultimate: môn đấu không trọng tài', 'Thể thao · bãi cỏ · cho người mới'),
  ('chay-dinh-huong-cho-nguoi-moi', 'Chạy định hướng: một tờ giấy và khu rừng', 'Thể thao · núi và biển · cho người mới'),
  ('vat-tay-cho-nguoi-moi', 'Vật tay: ván cờ trong lòng bàn tay', 'Thể thao · phòng tập · cho người mới'),
  ('polo-cho-nguoi-moi', 'Polo: đường kẻ không ai được cắt', 'Thể thao · bãi cỏ · cho người mới'),
  ('mma-cho-nguoi-moi', 'MMA: ba môn võ và những chỗ nối', 'Thể thao · võ đường · cho người mới'),
  ('kickboxing-cho-nguoi-moi', 'Kickboxing: câu hỏi đầu tiên là luật nào', 'Thể thao · võ đường · cho người mới'),
  ('vo-co-truyen-cho-nguoi-moi', 'Võ cổ truyền: bài thơ và cây roi', 'Thể thao · võ đường · cho người mới'),
  ('vat-dan-toc-cho-nguoi-moi', 'Vật dân tộc: tiếng trống sân đình', 'Thể thao · võ đường · cho người mới'),
  ('thai-cuc-quyen-cho-nguoi-moi', 'Thái cực quyền: chân đầy, chân rỗng', 'Thể thao · võ đường · cho người mới'),
  ('bong-cua-cho-nguoi-moi', 'Bóng cửa: ván cờ mười quả bóng', 'Thể thao · bãi cỏ · cho người mới'),
  ('soft-tennis-cho-nguoi-moi', 'Soft tennis: quả bóng biết bẹp', 'Thể thao · nhà thi đấu · cho người mới'),
  ('bong-da-bai-bien-cho-nguoi-moi', 'Bóng đá bãi biển: đừng để bóng chạm đất', 'Thể thao · núi và biển · cho người mới'),
  ('rugby-15-cho-nguoi-moi', 'Rugby 15: những người làm ra khe hở', 'Thể thao · sân vận động · cho người mới'),
  ('pilates-cho-nguoi-moi', 'Pilates: chậm mà run', 'Thể thao · phòng tập · cho người mới'),
  ('aerobic-cho-nguoi-moi', 'Aerobic: ba chục người, một nhịp chân', 'Thể thao · phòng tập · cho người mới'),
  ('hyrox-cho-nguoi-moi', 'HYROX: chạy một cây số, làm một việc, tám lần', 'Thể thao · phòng tập · cho người mới'),
  ('calisthenics-cho-nguoi-moi', 'Calisthenics: phòng tập không có tường', 'Thể thao · phòng tập · cho người mới'),
]
BU = [('tennis-cho-nguoi-moi', 'Tennis: trận đấu không có đồng hồ', 'Thể thao · vợt · cho người mới'),
      ('cau-long-cho-nguoi-moi', 'Cầu lông: quả cầu biết phanh', 'Thể thao · vợt · cho người mới'),
      ('bong-nem-cho-nguoi-moi', 'Bóng ném: bay qua vạch 6 mét', 'Thể thao · đồng đội · cho người mới'),
      ('khoi-dong-va-gian-co-dung-cach', 'Khởi động và giãn cơ đúng cách', 'Thể thao · nên đọc trước khi ra sân')]
def doc_tiep(slug):
    i = [m[0] for m in LOAT].index(slug)
    return (LOAT[i+1:] + LOAT[:i])[:6] + BU

SAN, KHOP = ['stage-chung.js'], ['stage-chung.js', 'nguoi-khop.js']
VO = KHOP + ['san-vo.js']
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
 trang('leo-nui', back='#nui-bien', backtxt='← Núi và biển',
  title='Leo núi thể thao cho người mới: tốc độ, boulder, leo dẫn | HLV Sức Khỏe',
  desc='Leo núi thể thao cho người chưa biết gì: tốc độ, boulder và leo dẫn khác nhau ra sao, tính điểm thế nào, vì sao hông phải sát tường. Đua thử 15 mét. Từ chung kết hơn nhau 0,02 giây ở Paris 2024.',
  ogt='Leo núi thể thao: hông vào tường', ogd='Đổi độ nghiêng của tường, đổi chỗ cái hông, xem tay phải gánh bao nhiêu.',
  kicker='Thể thao · Leo trèo · Cho người mới', h1='Leo núi thể thao: <em>hông</em> vào tường',
  dek='Có người leo mười lăm mét trong thời gian bạn đọc xong câu này. Có người mất bốn phút cho bốn mét. Cả hai đều là leo núi thể thao. Bài này bắt đầu từ thứ mà cả hai cùng phải làm đúng: chỗ của cái hông.',
  read='Đọc và thử 6–12 phút', stitle='Tường leo · nhìn ngang và nhìn thẳng', ssub='Chấm vàng: trọng tâm · lực tay là mức tối thiểu khi đứng yên · nhịp leo giữa đường đua là giả định',
  tools=row('Tường', b('data-goc','thoai','▶ Thoải')+b('data-goc','dung','▶ Đứng',True)+b('data-goc','nghieng','▶ Ngả 30°'))
       +row('Hông', b('data-hong','xa','▶ Xa tường',True)+b('data-hong','sat','▶ Sát tường'))
       +row('Tốc độ', b('data-dua','paris','▶ Paris 2024',cls='hot')+b('data-dua','kyluc','▶ Hai kỷ lục 2026',cls='hot')+b('data-dua','nguoimoi','▶ Kỷ lục và người mới',cls='hot'))
       +row('Boulder', b('data-bou','vung5','▶ Tới vùng 1')+b('data-bou','vung10','▶ Tới vùng 2')+b('data-bou','top1','▶ Đỉnh, lần đầu')+b('data-bou','top3','▶ Đỉnh, lần ba')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Leo núi thể thao có ba nội dung: tốc độ (đua 15 mét), boulder (tường thấp, không dây, tối đa 25 điểm mỗi bài) và leo dẫn (có dây, lên càng cao càng nhiều điểm). Hông sát tường thì tay đỡ mỏi. Bật JavaScript để thử.',
  src='Nguồn: Paris 2024 <a href="https://olympics.com/en/news/paris-2024-sport-climbing-indonesia-veddriq-leonardo-wins-speed-gold-sam-watson-breaks-world-record-for-bronze" rel="noopener">olympics.com</a> · Kỷ lục nam 2026: <a href="https://www.lacrux.com/en/klettern/zhao-yicheng-pulverisiert-speed-weltrekord-4-58-sekunden/" rel="noopener">LACRUX</a>, nữ: <a href="https://www.worldclimbing.com/events/world-climbing-series-krakow-2026/news/hunt-makes-history-watson-and-kusuma-dewi-take-speed-golds-in-krakow" rel="noopener">World Climbing</a> · Tường tốc độ: <a href="https://en.wikipedia.org/wiki/Speed_climbing_wall" rel="noopener">Wikipedia</a> · Cách tính điểm: <a href="https://www.climbing.com/competition/olympics/olympic-sport-climbing-scoring/" rel="noopener">Climbing</a> · Ngón tay thiếu niên: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6446347" rel="noopener">khảo sát 2019</a> · Lịch 2027: <a href="https://www.lacrux.com/en/klettern/World-Cups--World-Championships--Olympic-qualification:-World-Climbing-presents-its-2027-season-calendar./" rel="noopener">LACRUX</a> · Việt Nam: <a href="https://vietnamnews.vn/sports/1729271/vietnamese-climbers-gear-up-for-dynamic-sea-games-debut.html" rel="noopener">Việt Nam News</a> · SEA Games 34: <a href="https://olympics.com.my/seagf-revised-list-34th-sea-games/" rel="noopener">OCM</a>.'),
 trang('truot-van', back='#nui-bien', backtxt='← Núi và biển',
  title='Trượt ván cho người mới: ollie, cách chấm điểm, ba tháng đầu | HLV Sức Khỏe',
  desc='Trượt ván cho người chưa biết gì: vì sao ván bay theo chân, street và park, cách chấm điểm Olympic, bắt đầu sao cho đỡ đau. Từ cú cuối 97,08 điểm của Horigome ở Paris 2024.',
  ogt='Trượt ván: cú cuối cùng', ogd='Tách cú ollie thành năm pha, rồi chọn: an toàn hay liều?',
  kicker='Thể thao · Đường phố · Cho người mới', h1='Trượt ván: cú <em>cuối cùng</em>',
  dek='Tấm ván không buộc vào chân, vậy mà nó bay theo người. Đó là câu hỏi đầu tiên. Câu thứ hai khó hơn: còn đúng một lượt, đang đứng thứ bảy, bạn chọn cú chắc ăn hay cú gần như không thể?',
  read='Đọc và thử 6–12 phút', stitle='Mặt phẳng · nhìn ngang', ssub='Thước vàng: độ cao thật · Dưới: bảng điểm chung kết · tư thế đã giản lược',
  tools=row('Ollie', b('data-cao','thap','▶ Gờ 20 cm',True)+b('data-cao','vua','▶ Rào 50 cm')+b('data-cao','kyluc','▶ Kỷ lục 114 cm',cls='hot'))
       +row('Từng pha', b('data-pha','nen','1. Nén')+b('data-pha','dap','2. Đập đuôi')+b('data-pha','keo','3. Kéo')+b('data-pha','cao','4. San phẳng')+b('data-pha','dapxuong','5. Tiếp đất'))
       +row('Cú cuối', b('data-act','antoan','▶ An toàn, 90 điểm',cls='hot')+b('data-act','paris','▶ Liều, như Horigome',cls='hot')+b('data-act','nghin','1.000 lần')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trượt ván: cú ollie gồm nén, đập đuôi, kéo, san phẳng, tiếp đất. Street ở Paris 2024 tính lượt chạy tốt nhất cộng hai cú đơn tốt nhất, mỗi phần tối đa 100 điểm. Horigome thắng 281,14 so với 281,04. Bật JavaScript để thử.',
  src='Nguồn: chung kết 29/7/2024: <a href="https://en.wikipedia.org/wiki/Skateboarding_at_the_2024_Summer_Olympics_%E2%80%93_Men%27s_street" rel="noopener">Wikipedia</a>, <a href="https://olympics.com/en/news/paris-2024-horigome-wins-skateboarding-mens-street-final" rel="noopener">olympics.com</a>, <a href="https://www.si.com/olympics/yuto-horigome-defends-olympic-skateboarding-title-with-jaw-dropping-trick" rel="noopener">Sports Illustrated</a> · Ollie: <a href="https://en.wikipedia.org/wiki/Ollie_(skateboarding)" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/Alan_Gelfand" rel="noopener">Alan Gelfand</a> · Bảo vệ cổ tay: <a href="https://pubmed.ncbi.nlm.nih.gov/9174522/" rel="noopener">PubMed</a> · An toàn: <a href="https://www.orthoinfo.org/staying-healthy/home--recreational-safety/skateboarding-safety" rel="noopener">OrthoInfo</a> · World Skate Games 2026: <a href="https://en.wikipedia.org/wiki/2026_World_Skate_Games" rel="noopener">Wikipedia</a> · Vòng loại LA 2028: <a href="https://www.skateboarding.worldskate.org/news/1819-la28-qualification-schedule-release.html" rel="noopener">World Skate</a> · Việt Nam: <a href="https://nhandan.vn/roller-sports-viet-nam-huong-toi-tai-dai-hoi-the-thao-toan-quoc-2026-post968989.html" rel="noopener">Nhân Dân</a> · SEA Games 34: <a href="https://znews.vn/sea-games-2027-gay-tranh-cai-vi-loai-7-mon-olympic-post1705111.html" rel="noopener">Znews</a>.'),
 trang('xe-dap-duong-truong', pre=SAN, back='#truong-dua', backtxt='← Trường đua',
  title='Xe đạp đường trường cho người mới: núp gió, bứt phá, đồng đội | HLV Sức Khỏe',
  desc='Đua xe đạp đường trường cho người chưa biết gì: vì sao phải núp gió, bao giờ thì đuổi nhóm bứt phá, đồng đội làm gì, xem Tour de France sao cho hiểu. Từ 3 km cuối của Kristen Faulkner ở Paris 2024.',
  ogt='Xe đạp đường trường: trốn gió', ogd='Đổi chỗ trong đoàn, xem tốn bao nhiêu oát. Rồi chọn lúc đuổi nhóm bứt phá.',
  kicker='Thể thao · Tốc độ · Cho người mới', h1='Xe đạp đường trường: <em>trốn gió</em>',
  dek='Nhìn thì là trăm rưỡi người đạp xe cạnh nhau suốt bốn tiếng. Thật ra họ đang trốn cùng một thứ, và thay nhau chịu trận. Hiểu được gió thì hiểu vì sao người khỏe nhất thường không thắng.',
  read='Đọc và thử 6–12 phút', stitle='Đoàn đua · nhìn từ trực thăng', ssub='Xe vàng là bạn · Đỏ: chịu gió, lục: được che · Dưới: đường tới đích · tốc độ đuổi là giả định',
  tools=row('Chỗ đứng', b('data-cho','mot','▶ Một mình',True)+b('data-cho','sau','▶ Bám sau một người')+b('data-cho','dau','▶ Dẫn đầu đoàn')+b('data-cho','giua','▶ Giữa đoàn'))
       +row('Tốc độ', b('data-v','v30','30 km/giờ')+b('data-v','v40','40 km/giờ',True)+b('data-v','v50','50 km/giờ'))
       +row('Đuổi khi còn', b('data-duoi','40km','▶ 40 km',cls='hot')+b('data-duoi','30km','▶ 30 km',cls='hot')+b('data-act','paris','▶ Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đua xe đạp đường trường: ở 40 km/giờ, đi một mình tốn khoảng 300 oát, giữa đoàn chỉ chừng 55. Vì vậy nhóm bứt phá thường bị bắt lại, mỗi 10 km đoàn lớn lấy lại chừng một phút. Bật JavaScript để thử.',
  src='Nguồn: Paris 4/8/2024: <a href="https://en.wikipedia.org/wiki/Cycling_at_the_2024_Summer_Olympics_%E2%80%93_Women%27s_individual_road_race" rel="noopener">Wikipedia</a>, <a href="https://www.cyclingnews.com/races/olympic-games-2024/road-cycling-women-s-road-race/results" rel="noopener">Cyclingnews</a>, <a href="https://abcnews.go.com/Sports/wireStory/knibbs-resigns-spot-us-cycling-team-paris-olympics-111790772" rel="noopener">ABC News</a> · Lực cản trong đoàn: <a href="https://cursor.tue.nl/en/news/2018/juni/week-4/a-cyclist-in-a-peloton-experiences-considerably-less-air-resistance-than-assumed" rel="noopener">Đại học Eindhoven</a> · Nguyễn Thị Thật: <a href="https://en.wikipedia.org/wiki/Thi_That_Nguyen" rel="noopener">Wikipedia</a>, <a href="http://vov.vn/the-thao/truc-tiep-asiad-2026-ngay-thi-dau-229-the-thao-viet-nam-gianh-hcv-mon-karate-post1334666.vov" rel="noopener">VOV</a> · Tour 2027: <a href="https://www.bikeradar.com/racing/2027-tour-de-france-great-britain-grand-depart" rel="noopener">BikeRadar</a> · Giải thế giới 2027: <a href="https://www.uci.org/pressrelease/discover-the-calendar-for-the-2027-uci-cycling-world-championships-in-haute-savoie-mont-blanc/1tEIUtEoRq13aaef4p3bdx" rel="noopener">UCI</a> · LA 2028: <a href="https://www.nbcolympics.com/news/cycling-2028-los-angeles-olympics" rel="noopener">NBC Olympics</a>.'),
 trang('xe-dap-long-chao', pre=SAN, back='#truong-dua', backtxt='← Trường đua',
  title='Xe đạp lòng chảo cho người mới: nước rút, keirin, đuổi đồng đội | HLV Sức Khỏe',
  desc='Xe đạp lòng chảo cho người chưa biết gì: vì sao đường dốc 42 độ, vì sao hai tay đua đứng yên trên xe, keirin và đuổi đồng đội là gì. Từ cú đi sớm ba vòng của Jason Kenny ở Tokyo 2020.',
  ogt='Xe đạp lòng chảo: đi chậm mới khó', ogd='Nước rút tay đôi, đuổi đồng đội, keirin, và khúc cua dốc 42 độ.',
  kicker='Thể thao · Tốc độ · Cho người mới', h1='Xe đạp lòng chảo: đi <em>chậm</em> mới khó',
  dek='Xe không phanh, đường dốc như mái nhà, và hai người giỏi nhất thế giới đang cố đi chậm hơn nhau. Bài này đi từ câu hỏi vì sao họ đứng yên, tới nửa giây lơ đãng làm nên một tấm huy chương vàng.',
  read='Đọc và thử 6–12 phút', stitle='Đường gỗ 250 m · nhìn từ trên', ssub='Trên: diễn biến giản lược · Dưới: mặt cắt khúc cua và góc nghiêng cần có theo tốc độ',
  tools=row('Tay đôi', b('data-act','dungyen','▶ Đứng yên')+b('data-act','nup','▶ Lao sớm, bị bám',cls='hot')+b('data-act','lao','▶ Lao khi đối thủ lơ là',cls='hot'))
       +row('Nhiều người', b('data-act','dongdoi','▶ Đuổi đồng đội')+b('data-act','tokyo','▶ Keirin, Tokyo 2020',cls='hot'))
       +row('Khúc cua', b('data-v','k30','30 km/giờ')+b('data-v','k50','50 km/giờ',True)+b('data-v','k75','75 km/giờ')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Xe đạp lòng chảo: đường gỗ 250 mét, dốc khoảng 42 độ ở khúc cua, xe líp cố định không phanh. Người đi sau núp gió nên hai tay đua thường ghìm nhau đi rất chậm trước khi nước rút. Bật JavaScript để thử.',
  src='Nguồn: keirin 8/8/2021: <a href="https://en.wikipedia.org/wiki/Cycling_at_the_2020_Summer_Olympics_%E2%80%93_Men%27s_keirin" rel="noopener">Wikipedia</a>, <a href="https://cyclingweekly.com/news/it-was-just-too-big-an-opportunity-jason-kenny-had-nothing-to-lose-in-keirin-final-before-coming-up-with-olympic-gold" rel="noopener">Cycling Weekly</a>, <a href="https://www.britishcycling.org.uk/article/20210808-Jason-Kenny-becomes-most-decorated-Great-British-Olympian-ever-on-final-day-in-Tokyo-0" rel="noopener">British Cycling</a> · Thể thức: <a href="https://www.nbcnewyork.com/paris-2024-summer-olympics/track-cycling-rules-competition-format-2024-olympics/5534805/" rel="noopener">NBC</a> · Kỷ lục: <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_track_cycling" rel="noopener">Wikipedia</a> · Awang: <a href="https://en.wikipedia.org/wiki/Azizulhasni_Awang" rel="noopener">Wikipedia</a> · Cúp thế giới 2027: <a href="https://www.uci.org/pressrelease/the-uci-unveils-the-calendars-for-the-2026-to-2028-editions-of-the-uci-world/2OgvKmKB5XbtoUcQgAH55b" rel="noopener">UCI</a> · Giải thế giới 2027: <a href="https://www.uci.org/pressrelease/discover-the-calendar-for-the-2027-uci-cycling-world-championships-in-haute-savoie-mont-blanc/1tEIUtEoRq13aaef4p3bdx" rel="noopener">UCI</a> · Sân ở Hà Nội: <a href="https://cafebiz.vn/vingroup-xay-sports-complex-rong-400ha-tam-co-quoc-te-so-huu-san-dua-toc-do-chua-tung-xuat-hien-o-viet-nam-176260818202317356.chn" rel="noopener">CafeBiz</a>.'),
 trang('bong-nuoc', back='#be-boi', backtxt='← Bể bơi',
  title='Bóng nước cho người mới: luật, lỗi 18 giây, cách đứng nước | HLV Sức Khỏe',
  desc='Bóng nước cho người chưa biết gì: bảy người mỗi đội, 28 giây tấn công, bị đuổi 18 giây, 6 đánh 5, đạp nước kiểu que đánh trứng. Từ trận Hungary – Liên Xô ở Melbourne 1956.',
  ogt='Bóng nước: không ai chạm đáy', ogd='Nửa hồ nhìn từ trên, đôi chân nhìn từ dưới. Xem một pha 6 đánh 5.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Bóng nước: không ai <em>chạm đáy</em>',
  dek='Trên mặt nước là mười bốn cái mũ và một quả bóng vàng. Dưới mặt nước là mười bốn đôi chân không lúc nào được nghỉ. Bài này cho bạn xem cả hai tầng cùng lúc.',
  read='Đọc và thử 6–12 phút', stitle='Nửa hồ 20 × 12,5 m · nhìn từ trên', ssub='Trắng tấn công, xanh phòng thủ · Dưới: người đạp nước nhìn ngang · đường bơi đã giản lược',
  tools=row('Tình huống', b('data-act','quanh','▶ Tấn công 6 – 6')+b('data-act','loi','▶ Bị kéo, đuổi 18 giây',cls='hot')+b('data-act','honnguoi','▶ 6 đánh 5',cls='hot'))
       +row('Cú sút', b('data-act','xa','▶ Sút thẳng ngoài 6 m')+b('data-act','den','▶ Phạt đền'))
       +row('Dưới nước', b('data-dap','daptron','Đạp tròn',True)+b('data-dap','vot','Vọt lên')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng nước: bảy người mỗi đội, bốn hiệp 8 phút, 28 giây mỗi lần tấn công, không chạm đáy, cầm bóng một tay. Phạm lỗi nặng thì bị đuổi 18 giây, đội kia chơi 6 đánh 5. Bật JavaScript để thử.',
  src='Nguồn: Melbourne 1956: <a href="https://en.wikipedia.org/wiki/Blood_in_the_Water_match" rel="noopener">Wikipedia</a> · Luật: <a href="https://en.wikipedia.org/wiki/Rules_of_water_polo" rel="noopener">Wikipedia</a>, <a href="https://d1s9j44aio5gjs.cloudfront.net/2024/08/World-Aquatics-Water-Polo-rule-changes-June-2025-Summary-of-Changes.pdf" rel="noopener">thay đổi luật tháng 6/2025</a> · Chấn thương 2004 – 2017: <a href="https://pubmed.ncbi.nlm.nih.gov/30194222/" rel="noopener">PubMed</a> · Paris 2024: <a href="https://en.wikipedia.org/wiki/Water_polo_at_the_2024_Summer_Olympics" rel="noopener">Wikipedia</a> · Singapore: <a href="https://tribune.net.ph/index.php/2019/11/29/singapore-mens-water-polo-team-sees-end-to-27-title-streak/" rel="noopener">Daily Tribune</a>, <a href="https://www.activesgcircle.gov.sg/read/sea-games-2025-mens-water-polo-team-have-eye-on-future-after-young-squads-gold" rel="noopener">ActiveSG</a> · Budapest 2027: <a href="https://www.swimmingworldmagazine.com/news/competition-schedule-announced-for-2027-world-championships-in-budapest" rel="noopener">Swimming World</a> · LA 2028: <a href="https://www.nbcolympics.com/news/water-polo-2028-los-angeles-olympics" rel="noopener">NBC Olympics</a>.'),
 trang('truot-bang-nghe-thuat', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Trượt băng nghệ thuật cho người mới: cú nhảy, cách tính điểm | HLV Sức Khỏe',
  desc='Trượt băng nghệ thuật cho người chưa biết gì: vì sao phải khép tay, nhận ra cú Axel, điểm gốc và điểm chất lượng, bài ngắn và bài tự do. Thử bốn cú nhảy ở ba độ cao. Từ bài thi của Malinin và Shaidorov ở Milano 2026.',
  ogt='Trượt băng nghệ thuật: bốn vòng trong hơn nửa giây', ogd='Chọn cú nhảy, độ cao, lúc khép tay. Rồi xem có đủ vòng không.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Trượt băng nghệ thuật: <em>bốn vòng</em> trong hơn nửa giây',
  dek='Người dẫn đầu Olympic rơi xuống hạng tám chỉ sau một bài thi bốn phút. Bài này cho bạn thử chính cú nhảy ấy, tính điểm cho nó, rồi quay lại với cái ôm ở mép sân.',
  read='Đọc và thử 6–12 phút', stitle='Một cú nhảy, quay chậm bốn lần', ssub='Chiều cao và thời gian bay đúng công thức · Tốc độ xoay là giả định · Dưới: số vòng và điểm',
  tools=row('Cú nhảy', b('data-cu','c2a','Axel hai')+b('data-cu','c3a','Axel ba')+b('data-cu','c4t','Toe loop bốn',True)+b('data-cu','c4a','Axel bốn'))
       +row('Cách nhảy', b('data-cao','h40','40 cm')+b('data-cao','h50','50 cm',True)+b('data-cao','h60','60 cm')+b('data-tay','khep','Khép tay ngay',True)+b('data-tay','tre','Khép muộn'))
       +row('Chất lượng', b('data-goe','xau','Xấu, −4 bậc')+b('data-goe','vua','Bình thường',True)+b('data-goe','dep','Đẹp, +4 bậc'))
       +row('Xem', b('data-act','nhay','▶ Nhảy',cls='hot')+b('data-act','milano','▶ Milano 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trượt băng nghệ thuật: nhảy cao 50 cm thì ở trên không 0,64 giây. Muốn đủ bốn vòng phải khép tay chân thật nhanh. Điểm gồm điểm gốc của từng phần tử, cộng hoặc trừ theo chất lượng, và điểm chung cho cả bài. Bật JavaScript để thử.',
  src='Nguồn: đơn nam Milano 13/2/2026: <a href="https://www.olympedia.org/results/15000400" rel="noopener">Olympedia</a>, <a href="https://www.nbcnewyork.com/olympics/2026-milan-cortina/quad-god-ilia-malinin-finish-figure-skating/6461385/" rel="noopener">NBC New York</a>, <a href="https://www.nbcchicago.com/olympics/2026-milan-cortina/ilia-malinin-did-something-incredible-moments-after-his-devastating-skate-and-you-might-have-missed-it/3892941/?amp=1" rel="noopener">NBC Chicago</a>, <a href="https://thesun.my/sports/shaidorov-malinin-olympic-figure-skating-gold/" rel="noopener">The Sun</a> · Điểm gốc 2025 – 26: <a href="https://krigorstudio.com/blog/figure-skating-scoring-explained-goe-pcs-ijs" rel="noopener">Krigor Studio</a> · Cách chấm: <a href="https://en.wikipedia.org/wiki/ISU_Judging_System" rel="noopener">Wikipedia</a> · Luật 2026 – 27: <a href="https://www.nbcsports.com/figure-skating/news/figure-skating-rules-continue-to-be-moving-target-headed-into-2026-27-grand-prix-season" rel="noopener">NBC Sports</a>, <a href="https://www.goldenskate.com/?p=88711" rel="noopener">Golden Skate</a> · Cơ học: <a href="https://acsm.org/the-science-of-figure-skating-jumps/" rel="noopener">ACSM</a> · Giải trẻ quốc gia: <a href="https://vietnamnews.vn/sports/1802239/viet-nam-national-youth-ice-skating-championships-attract-record-112-athletes.html" rel="noopener">Việt Nam News</a> · SEA Games 33: <a href="https://thethaovietnamplus.vn/mon-truot-bang-nghe-thuat-sea-games-33-huu-hoang-va-ha-mi-xuat-tran-a48747.html" rel="noopener">Thể thao VietnamPlus</a> · Lịch 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Figure_Skating_Championships" rel="noopener">Wikipedia</a>, <a href="https://astanatimes.com/2026/06/astana-to-host-2027-four-continents-figure-skating-championships/" rel="noopener">Astana Times</a> · Olympic 2030: <a href="https://www.thestar.com.my/sport/others/2026/06/23/olympics-speed-skating-moves-to-netherlands-lyon-to-host-ice-sports-in-2030-winter-games" rel="noopener">The Star</a>, <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('truot-bang-toc-do', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Trượt băng tốc độ cho người mới: đổi làn, giày khớp mở, vòng cuối | HLV Sức Khỏe',
  desc='Trượt băng tốc độ cho người chưa biết gì: sân 400 mét, vì sao phải đổi làn và ai phải nhường, giày khớp mở, tư thế lưng thấp. Xem lại vòng cuối 1000 mét của Jordan Stolz ở Milano 2026 theo giờ thật.',
  ogt='Trượt băng tốc độ: vòng cuối', ogd='Cuộc đua 1000 mét ở Milano theo giờ thật, chỗ đổi làn, và đôi giày kêu tách tách.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Trượt băng tốc độ: <em>vòng cuối</em>',
  dek='Người dẫn đầu nghe tiếng đối thủ tới gần ở mét 800, và biết là muộn rồi. Bài này nói vì sao ở môn này, thắng không phải là nhanh lên, mà là chậm lại ít hơn.',
  read='Đọc và thử 6–12 phút', stitle='Sân 400 m · nhìn từ trên', ssub='Mốc giờ của cuộc đua là số thật, làn chạy là giả định · Dưới: tư thế và lưỡi giày',
  tools=row('Cuộc đua', b('data-act','stolz','▶ 1000 m, Milano 2026',cls='hot')+b('data-act','doilan','▶ Đổi làn đúng')+b('data-act','vuong','▶ Không nhường',cls='hot'))
       +row('Tư thế', b('data-tuthe','thap','Lưng thấp',True)+b('data-tuthe','cao','Lưng cao'))
       +row('Lưỡi giày', b('data-giay','lap','Khớp mở',True)+b('data-giay','cung','Gắn cứng')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trượt băng tốc độ: hai người mỗi lượt trên sân 400 mét, mỗi vòng đổi làn một lần, người từ làn ngoài vào được ưu tiên, xếp hạng theo đồng hồ. Bật JavaScript để thử.',
  src='Nguồn: 1000 m nam 11/2/2026: <a href="https://isu-skating.com/speed-skating/news/stolzs-signature-last-lap-jet-engine-secures-1000m-gold/" rel="noopener">ISU</a>, <a href="https://www.nbcolympics.com/news/olympic-speed-skating-mens-1000m-results" rel="noopener">NBC</a>, <a href="https://www.npr.org/2026/02/12/g-s1-109752/jordan-stolz-gold-1000-meters" rel="noopener">NPR</a> · Luật nhường đường và chạy lại: <a href="https://www.isu-skating.com/news/speed-skating-the-rules-of-the-backstretch" rel="noopener">ISU</a>, <a href="https://www.scmp.com/sport/china/article/3343275/dutch-world-champ-says-games-dream-ripped-apart-after-collision-chinese-speed-skater" rel="noopener">SCMP</a> · Giày khớp mở: <a href="https://www.isu-skating.com/news/speed-skating-and-the-clap-skate-revolution" rel="noopener">ISU</a> · Sân: <a href="https://en.wikipedia.org/wiki/Speed_skating_rink" rel="noopener">Wikipedia</a> · Kỷ lục thế giới: <a href="https://www.schaatsen.nl/documents/17403/Langebaan_records_20260318.pdf" rel="noopener">Schaatsen.nl</a> · Các môn khác ở Milano: <a href="https://www.nbcolympics.com/news/olympic-speed-skating-milan-cortina-2026-biggest-stories-highlights-replays-medal-results-and-top-athletes" rel="noopener">NBC</a>, <a href="https://en.wikipedia.org/wiki/Francesca_Lollobrigida" rel="noopener">Wikipedia</a> · Lịch 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Single_Distances_Speed_Skating_Championships" rel="noopener">Wikipedia</a>, <a href="https://isu-skating.com/news/isu-speed-skating-event-calendar-202627/" rel="noopener">ISU</a> · Olympic 2030: <a href="https://www.thestar.com.my/sport/others/2026/06/23/olympics-speed-skating-moves-to-netherlands-lyon-to-host-ice-sports-in-2030-winter-games" rel="noopener">The Star</a>, <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('truot-bang-cu-ly-ngan', pre=SAN, back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Trượt băng cự ly ngắn cho người mới: luật, vượt trong, vượt ngoài | HLV Sức Khỏe',
  desc='Trượt băng cự ly ngắn (short track) cho người chưa biết gì: vì sao nghiêng tới chạm tay xuống băng, vượt trong hay vượt ngoài, ai bị loại, đẩy hông thay gậy tiếp sức. Từ tấm vàng của Steven Bradbury năm 2002.',
  ogt='Trượt băng cự ly ngắn: người còn đứng', ogd='Vượt trong, vượt ngoài, tiếp sức, và khúc cua cuối ở Salt Lake City 2002.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Trượt băng cự ly ngắn: người <em>còn đứng</em>',
  dek='Năm người, một khúc cua gắt, không ai có làn riêng. Bài này bắt đầu từ người về nhất vì đã chọn đi sau cùng, rồi giải thích vì sao đó không hẳn là ăn may.',
  read='Đọc và thử 6–12 phút', stitle='Đường 111,12 m · nhìn từ trên', ssub='Sân đúng tỉ lệ, diễn biến giản lược · Dưới: góc nghiêng cần có theo tốc độ',
  tools=row('Tình huống', b('data-act','ngoai','▶ Vượt ngoài')+b('data-act','trong','▶ Vượt trong')+b('data-act','tiep','▶ Tiếp sức'))
       +row('Trận thật', b('data-act','utah','▶ Salt Lake City 2002',cls='hot'))
       +row('Khúc cua', b('data-v','k20','20 km/giờ')+b('data-v','k35','35 km/giờ')+b('data-v','k45','45 km/giờ',True)+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trượt băng cự ly ngắn: đường 111,12 mét, bốn tới bảy người cùng xuất phát, không chia làn, ai về trước thì thắng. Người vượt phải tự lo tránh va chạm. Bật JavaScript để thử.',
  src='Nguồn: chung kết 2002: <a href="https://www.olympedia.org/results/739" rel="noopener">Olympedia</a>, <a href="https://www.espn.co.uk/olympics/winter02/speed/story?id=1335251" rel="noopener">ESPN</a>, <a href="https://en.wikipedia.org/wiki/Steven_Bradbury" rel="noopener">Wikipedia</a>, <a href="https://olympics.com/en/news/steven-bradbury-australia-s-last-man-standing" rel="noopener">Olympics.com</a> · Luật: <a href="https://www.isu-skating.com/short-track/news/short-track-rules-regulations-and-disqualifications/" rel="noopener">ISU</a>, <a href="https://www.nbcolympics.com/news/short-track-101-rules?chrcontext=WNBC" rel="noopener">NBC</a> · Kỷ lục ở Milano: <a href="https://en.wikipedia.org/wiki/World_and_Olympic_records_set_at_the_2026_Winter_Olympics" rel="noopener">Wikipedia</a> · Dương Trường Lập: <a href="https://nhandan.vn/the-thao-viet-nam-tich-luy-nhieu-kinh-nghiem-tai-dai-hoi-the-thao-mua-dong-chau-a-2025-post859210.html" rel="noopener">Nhân Dân</a> · SEA Games 33: <a href="https://en.wikipedia.org/wiki/Short-track_speed_skating_at_the_2025_SEA_Games" rel="noopener">Wikipedia</a>, <a href="https://thethaovietnamplus.vn/truot-bang-toc-do-viet-nam-buoc-vao-tranh-tai-tai-sea-games-33-a48903.html" rel="noopener">Thể thao VietnamPlus</a> · Lịch 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Short_Track_Speed_Skating_Championships" rel="noopener">Wikipedia</a>, <a href="https://isu-skating.com/news/isu-short-track-event-calendar-202627/" rel="noopener">ISU</a> · Olympic 2030: <a href="https://www.thestar.com.my/sport/others/2026/06/23/olympics-speed-skating-moves-to-netherlands-lyon-to-host-ice-sports-in-2030-winter-games" rel="noopener">The Star</a>, <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('curling', pre=SAN, back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Curling cho người mới: luật, vì sao phải quét, cách đếm điểm | HLV Sức Khỏe',
  desc='Curling (bi đá trên băng) cho người chưa biết gì: quét để làm gì, đếm điểm thế nào, ném viên cuối lợi ra sao, luật năm viên. Ném thử cùng một viên đá, có quét và không quét. Từ viên đá cuối ở Cortina 2026.',
  ogt='Curling: sau khi đã buông tay', ogd='Ném một viên đá hai lần: để yên và có quét. Khác nhau gần ba mét.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Curling: sau khi đã <em>buông tay</em>',
  dek='Bốn người, một viên đá nặng gần hai mươi cân và hai cái chổi. Bài này giải thích vì sao họ quét, vì sao họ hét, và vì sao viên đá cuối cùng ở Cortina đi quá thẳng.',
  read='Đọc và thử 6–12 phút', stitle='Khu nhà · nhìn từ trên', ssub='Sân đúng tỉ lệ, đường đá là mô phỏng · Dưới: cả đường băng 45,7 mét',
  tools=row('Cùng một cú ném', b('data-act','nhe','▶ Để yên')+b('data-act','quet','▶ Có quét',cls='hot')+b('data-xoay','phai','Xoay thuận',True)+b('data-xoay','trai','Xoay ngược'))
       +row('Các cú khác', b('data-act','dap','▶ Đập')+b('data-act','gac','▶ Luật năm viên')+b('data-act','dem','Đếm điểm'))
       +row('Trận thật', b('data-act','cortina','▶ Viên cuối, Cortina 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Curling: hai đội ném xen kẽ tám viên đá mỗi hiệp, đá của đội nào gần tâm vòng tròn nhất thì đội đó ghi điểm. Quét băng trước viên đá làm nó đi xa hơn và thẳng hơn. Bật JavaScript để thử.',
  src='Nguồn: chung kết nam 21/2/2026: <a href="https://worldcurling.org/2026/02/mico2026-mens-gold/" rel="noopener">World Curling</a>, <a href="https://www.thegrandslamofcurling.com/news/canada-great-britain-mens-curling-gold-medal-game-recap" rel="noopener">Grand Slam of Curling</a>, <a href="https://www.nbcolympics.com/news/2026-olympic-curling-review-history-records-and-little-controversy" rel="noopener">NBC</a> · Chuyện chạm hai lần: <a href="https://www.pbs.org/newshour/world/inside-the-olympic-curling-controversy-and-allegations-of-cheating" rel="noopener">PBS</a> · Luật 2026: <a href="https://worldcurling.org/wp-content/uploads/2026/08/Rules2026.pdf" rel="noopener">World Curling</a> · Vì sao đá cong: <a href="https://www.uu.se/en/news/2013/2013-05-14-the-mechanism-that-puts-the-curl-in-curling-revealed" rel="noopener">Đại học Uppsala</a>, <a href="https://www.unsw.edu.au/newsroom/news/2022/02/the-slippery-science-of-olympic-curling--we-still-dont-know-how-" rel="noopener">UNSW</a> · Quét: <a href="https://www.mcgill.ca/oss/article/technology-you-asked/why-do-curlers-sweep" rel="noopener">McGill</a>, <a href="https://link.springer.com/article/10.1007/s12283-024-00473-5" rel="noopener">Sports Engineering 2024</a> · Đá granit: <a href="https://worldcurling.org/2026/02/olympic-curling-stone-feature/" rel="noopener">World Curling</a> · Mouat: <a href="https://en.wikipedia.org/wiki/Bruce_Mouat" rel="noopener">Wikipedia</a> · Lịch 2027: <a href="https://worldcurling.org/2026/09/2026-2027-calendar/" rel="noopener">World Curling</a>, <a href="https://results.worldcurling.org/Championship/Year/2026" rel="noopener">kết quả World Curling</a> · Olympic 2030: <a href="https://www.thestar.com.my/sport/others/2026/06/23/olympics-speed-skating-moves-to-netherlands-lyon-to-host-ice-sports-in-2030-winter-games" rel="noopener">The Star</a>, <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('biathlon', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Biathlon cho người mới: trượt tuyết, bắn súng và vòng phạt | HLV Sức Khỏe',
  desc='Biathlon (hai môn phối hợp trượt tuyết và bắn súng) cho người chưa biết gì: bắn nằm, bắn đứng, vòng phạt 150 mét, các nội dung. Bắn thử năm viên, vội hay có nhịp. Từ lần bắn cuối ở Anterselva 2026.',
  ogt='Biathlon: thở gấp, tay yên', ogd='Bắn năm viên khi tim đang đập mạnh. Vội thì nhanh hơn, rồi chạy vòng phạt.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Biathlon: thở gấp, <em>tay yên</em>',
  dek='Dẫn trước 24 giây, rồi trượt hai viên đạn. Bài này đưa bạn vào bệ bắn, với năm tấm bia vẽ đúng cỡ và một câu hỏi: bắn nhanh hay bắn chắc?',
  read='Đọc và thử 6–12 phút', stitle='Vòng trượt, trường bắn, vòng phạt', ssub='Đường trượt giản lược · Dưới: năm bia đúng cỡ, độ tản khi bắn là giả định',
  tools=row('Tư thế', b('data-tuthe','nam','Nằm, bia 45 mm',True)+b('data-tuthe','dung','Đứng, bia 115 mm'))
       +row('Nhịp bắn', b('data-nhip','cham','Có nhịp',True)+b('data-nhip','voi','Bắn vội')+b('data-act','ban','▶ Bắn năm viên',cls='hot'))
       +row('Nội dung', b('data-the','nuocrut','Nước rút')+b('data-the','truyduoi','Truy đuổi')+b('data-the','canhan','Cá nhân')+b('data-the','tiepsuc','Tiếp sức'))
       +row('Trận thật', b('data-act','anterselva','▶ Lần bắn cuối, Anterselva 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Biathlon: trượt tuyết băng đồng và bắn súng. Mỗi lần bắn năm viên vào năm bia cách 50 mét, bia nằm rộng 45 mm, bia đứng 115 mm. Trượt một viên thì đi thêm vòng phạt 150 mét. Bật JavaScript để thử.',
  src='Nguồn: truy đuổi nam 15/2/2026: <a href="https://www.biathlonworld.com/news/martin-ponsiluoma-wins-2026-milan-cortina-mens-pursuit/S6xwqQtuMnuvSVNECbTNa" rel="noopener">Biathlonworld</a>, <a href="https://www.thestar.com.my/sport/others/2026/02/15/olympics-biathlon-ponsiluoma-peaks-on-final-shoot-for-sweet-swedish-biathlon-gold" rel="noopener">The Star</a> · Vittozzi: <a href="https://www.biathlonworld.com/news/lisa-vittozzi-wins-2026-milan-cortina-womens-pursuit/6gCuWhUQoMTPFupdC4rPP9" rel="noopener">Biathlonworld</a> · Thể thức, súng, bia: <a href="https://en.wikipedia.org/wiki/Biathlon" rel="noopener">Wikipedia</a> · Nhịp tim, thời gian bắn, tốc độ trượt: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6234024" rel="noopener">tổng quan 2018</a> · Lịch sử: <a href="https://www.biathlonworld.com/discover-biathlon/history/military-origins" rel="noopener">Biathlonworld</a> · Ski bánh xe ở Thái Lan: <a href="https://www.proxcskiing.com/traditional-skiing/250-athletes-compete-at-roller-ski-nationals-in-thailand/" rel="noopener">ProXCskiing</a> · Lịch mùa 2026 – 27: <a href="https://en.wikipedia.org/wiki/2026%E2%80%9327_Biathlon_World_Cup" rel="noopener">Wikipedia</a> · Olympic 2030: <a href="https://www.thestar.com.my/sport/others/2026/06/23/olympics-speed-skating-moves-to-netherlands-lyon-to-host-ice-sports-in-2030-winter-games" rel="noopener">The Star</a>, <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('truot-tuyet-bang-dong', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Trượt tuyết băng đồng cho người mới: hai kiểu trượt, ván, con dốc cuối | HLV Sức Khỏe',
  desc='Trượt tuyết băng đồng cho người chưa biết gì: cổ điển và tự do khác nhau thế nào, vì sao ván vừa bám vừa trôi, bung sức ở đâu thì lời nhất. Từ con dốc cuối của cuộc đua 50 km và tấm vàng thứ sáu của Klæbo ở Milano Cortina 2026.',
  ogt='Trượt tuyết băng đồng: con dốc cuối', ogd='Bung thêm 20% sức ở đường bằng, lên dốc hay xuống dốc: chỗ nào lời nhiều giây nhất?',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Trượt tuyết băng đồng: <em>con dốc</em> cuối',
  dek='Hơn hai giờ trượt, và thắng thua gói lại trong một con dốc. Bài này cho bạn thử bung sức ở ba chỗ khác nhau, xem ba kiểu đi, và chiếc ván cong như cây cung vừa biết bám vừa biết trôi.',
  read='Đọc và thử 6–12 phút', stitle='Đường đua · nhìn ngang', ssub='Độ dốc vẽ phóng đại, tốc độ là phép tính giả định · Dưới: kiểu đi và chiếc ván',
  tools=row('Cuộc đua', b('data-act','cuoi','▶ Dốc cuối 50 km, 2026',cls='hot'))
       +row('Bung sức lúc', b('data-act','bang','▶ Đường bằng')+b('data-act','len','▶ Lên dốc',cls='hot')+b('data-act','xuong','▶ Xuống dốc'))
       +row('Kiểu đi', b('data-kieu','cheo','Đi chéo',True)+b('data-kieu','day','Đẩy đôi')+b('data-kieu','truot','Chữ V'))
       +row('Ván', b('data-van','luot','Trôi',True)+b('data-van','nen','Bám')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trượt tuyết băng đồng: đường vòng có dốc lên, dốc xuống, đoạn bằng; hai kiểu cổ điển và tự do; ai qua đích trước hoặc ít giờ nhất thì thắng. Bật JavaScript để thử.',
  src='Nguồn: 50 km nam 21/2/2026: <a href="https://fasterskier.com/2026/02/six-for-six-klaebo-makes-history-in-50-k-classic/" rel="noopener">FasterSkier</a>, <a href="https://www.nbcolympics.com/news/klaebo-endures-50km-achieves-historic-6-6-gold-medal-games" rel="noopener">NBC</a> · Luật: <a href="https://www.nbcolympics.com/news/cross-country-skiing-101-rules" rel="noopener">NBC</a> · Nội dung thi: <a href="https://www.nbcolympics.com/news/cross-country-skiing-2026-winter-olympics?chrcontext=WNBC" rel="noopener">NBC</a> · Đẩy đôi và kiểu cổ điển: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6430595" rel="noopener">nghiên cứu trên PMC</a> · Vasaloppet: <a href="https://vasaloppet.se/en/ski/vasaloppet/" rel="noopener">vasaloppet.se</a> · Falun 2027: <a href="https://www.visitdalarna.se/en/events/world-ski-championships-2027" rel="noopener">Visit Dalarna</a> · Olympic 2030: <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('nhay-tuyet', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Nhảy tuyết cho người mới: vạch K, ván chữ V, bù gió, phối hợp Bắc Âu | HLV Sức Khỏe',
  desc='Nhảy tuyết cho người chưa biết gì: cách tính điểm, vì sao ván xòe chữ V, vì sao gió ngược giúp bay xa, tiếp đất telemark, và phối hợp Bắc Âu. Thử nhảy trên đồi lớn, xem lại hai cú cuối của Prevc và Nikaido ở Predazzo 2026.',
  ogt='Nhảy tuyết: nằm trên không khí', ogd='Đổi ván, đổi gió, đổi kiểu tiếp đất rồi nhảy thử. Hai cú cuối ở Predazzo 2026.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Nhảy tuyết: nằm trên <em>không khí</em>',
  dek='Người ta trượt xuống một con dốc, bật lên, rồi nằm yên trong năm giây. Bài này cho bạn đổi ván, đổi gió, đổi cách chạm tuyết, và xem vì sao hơn nhau năm mét mà không ai chỉ ra được nó đến từ đâu.',
  read='Đọc và thử 6–12 phút', stitle='Đồi lớn · vạch K 128 m', ssub='Đường bay là mô phỏng, chiều dài và điểm ở Predazzo là số thật · Dưới: kiểu ván và lúc chạm tuyết',
  tools=row('Xem', b('data-act','nhay','▶ Nhảy',cls='hot')+b('data-act','prevc','▶ Predazzo 2026',cls='hot')+b('data-act','gund','▶ Phối hợp Bắc Âu'))
       +row('Ván', b('data-van','chuv','Chữ V',True)+b('data-van','ss','Song song'))
       +row('Gió', b('data-gio','lang','Lặng',True)+b('data-gio','nguoc','Ngược 1 m/giây')+b('data-gio','xuoi','Xuôi 1 m/giây'))
       +row('Chạm tuyết', b('data-dat','telemark','Telemark',True)+b('data-dat','hai','Hai chân')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy tuyết: bay tới vạch K được 60 điểm, xa hơn thì cộng, cộng điểm dáng và điểm bù gió, hai lần nhảy cộng lại. Bật JavaScript để thử.',
  src='Nguồn: đồi lớn nam 14/2/2026: <a href="https://www.olympedia.org/results/15001055" rel="noopener">Olympedia</a>, <a href="https://www.fis-ski.com/ski-jumping/news/2025-26/domen-s-double-delight-prevc-wins-second-olympic-gold" rel="noopener">FIS</a> · Cách tính điểm: <a href="https://www.teamgb.com/article/explained-ski-jumping/2EE9QZ5Xa1FDgErOtq9kBA" rel="noopener">Team GB</a>, <a href="https://nbcolympics.com/news/nordic-combined-101-rules" rel="noopener">NBC</a> · Ván chữ V: <a href="https://slate.com/business/2014/02/why-ski-jumpers-fly-in-a-v-shape.html" rel="noopener">Slate</a> · Chiều dài ván theo cân nặng: <a href="https://www.sbs.com.au/news/article/olympics-rule-change-ends-weighty-dilemma-for-athletes/pce3mjvxk" rel="noopener">SBS</a> · Đồng đội nam dừng vì tuyết: <a href="https://www.thestar.com.my/sport/others/2026/02/17/olympics-ski-jumping-controversy-scandal-and-new-competitions-shake-up-milano-cortina-games" rel="noopener">The Star</a> · Phối hợp Bắc Âu: <a href="https://www.thestar.com.my/sport/others/2026/02/17/olympics-nordic-combined-norway039s-oftebro-wins-gold-in-men039s-large-hill" rel="noopener">The Star</a>, <a href="https://fis-ski.com/nordic-combined/news/2026-27/nordic-combined-cut-from-olympic-winter-games" rel="noopener">FIS</a>, cách đổi điểm: <a href="https://en.wikipedia.org/wiki/Gundersen_method" rel="noopener">Wikipedia</a> · Lịch 2026 – 27: <a href="https://en.wikipedia.org/wiki/2026%E2%80%9327_FIS_Ski_Jumping_World_Cup" rel="noopener">Wikipedia</a>, <a href="https://www.visitdalarna.se/en/events/world-ski-championships-2027" rel="noopener">Visit Dalarna</a>.'),
 trang('xe-truot-long-mang', pre=SAN, back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Xe trượt lòng máng (bobsleigh) cho người mới: đẩy, lái, cân nặng | HLV Sức Khỏe',
  desc='Xe trượt lòng máng (bobsleigh) cho người chưa biết gì: vì sao phải đẩy nhanh, vào cua nặng gấp mấy lần, vì sao phải gắn thêm chì. Thử đổi từng thứ một trên cùng đường trượt. Từ 0,04 giây của Meyers Taylor ở Cortina 2026.',
  ogt='Xe trượt lòng máng: bốn phần trăm giây', ogd='Đẩy nhanh hơn 0,1 giây, nhẹ hơn 20 kg, quệt thành một cái: mỗi thứ đổi được bao nhiêu?',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Xe trượt lòng máng: bốn phần trăm <em>giây</em>',
  dek='Bốn lượt, gần bốn phút, hơn nhau 0,04 giây. Bài này đi tìm xem từng phần trăm giây ấy kiếm được ở đâu: lúc đẩy, lúc vào cua, hay trên bàn cân.',
  read='Đọc và thử 6–12 phút', stitle='Đường trượt · 16 khúc cua', ssub='Đường vẽ giản lược, giờ từng lượt là số thật · Dưới: khúc cua và phép thử với số giả định',
  tools=row('Cuộc đua', b('data-act','bon','▶ Lượt cuối, Cortina 2026',cls='hot'))
       +row('Vào cua', b('data-v','k90','90 km/giờ')+b('data-v','k120','120 km/giờ',True)+b('data-v','k140','140 km/giờ'))
       +row('Phép thử', b('data-thu','day','▶ Đẩy nhanh hơn 0,1 giây')+b('data-thu','nhe','▶ Nhẹ hơn 20 kg')+b('data-thu','cham','▶ Quệt thành')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Xe trượt lòng máng: đẩy xe, nhảy lên, trượt xuống đường băng, cộng giờ bốn lượt, ít giờ nhất thì thắng. Bật JavaScript để thử.',
  src='Nguồn: monobob nữ 16/2/2026: <a href="https://en.wikipedia.org/wiki/Bobsleigh_at_the_2026_Winter_Olympics_%E2%80%93_Women%27s_monobob" rel="noopener">Wikipedia</a>, <a href="https://www.nbcolympics.com/news/elana-meyers-taylor-wins-olympic-gold-last-storybook-womens-monobob-triumph?chrcontext=WCAU" rel="noopener">NBC</a> · Các nội dung khác: <a href="https://www.nbcolympics.com/news/olympic-bobsled-milan-cortina-2026-biggest-stories-highlights-replays-medal-results-and-top-athletes" rel="noopener">NBC</a> · Cân nặng: <a href="https://nbcolympics.com/post/220876" rel="noopener">NBC</a> · Đường trượt: <a href="https://en.wikipedia.org/wiki/Cortina_Sliding_Centre" rel="noopener">Wikipedia</a> · Lực đè và cách lái: <a href="https://www.smithsonianmag.com/science-nature/the-high-speed-physics-of-olympic-bobsled-luge-and-skeleton-180979529/" rel="noopener">Smithsonian</a> · Chấn động não: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6153360" rel="noopener">tổng quan trên PMC, 2018</a> · Đội Việt Nam: <a href="https://e.vnexpress.net/news/sports/vietnam-s-bobsled-team-wins-medal-at-asian-championships-4581035.html" rel="noopener">VnExpress 2023</a>, <a href="https://e.vnexpress.net/news/sports/bobsleigh-athlete-contracts-covid-loses-winter-olympics-chance-4417947.html" rel="noopener">VnExpress 2022</a> · Vô địch thế giới 2027: <a href="https://www.olympiaparken.no/en/arrangementer/vm2027" rel="noopener">Olympiaparken</a> · Olympic 2030: <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('luge-va-skeleton', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Luge và skeleton cho người mới: nằm sấp, nằm ngửa, lái bằng vai | HLV Sức Khỏe',
  desc='Luge và skeleton cho người chưa biết gì: ai nằm sấp, ai nằm ngửa, lái thế nào khi không có tay lái, ngẩng đầu thì mất bao nhiêu. Xem cuộc đua đồng đội nam nữ đầu tiên ở Olympic, Cortina 2026.',
  ogt='Luge và skeleton: nằm yên mà lái', ogd='Ấn vai nào, ép chân nào, ngẩng đầu thì mất bao nhiêu? Và cuộc đua đồng đội ở Cortina.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Luge và skeleton: <em>nằm yên</em> mà lái',
  dek='Một tấm khung thép, không tay lái, hơn 120 km/giờ. Bài này giải thích họ rẽ bằng cách nào, vì sao phải cúi đầu xuống, và vì sao người giỏi nhất là người làm ít nhất.',
  read='Đọc và thử 6–12 phút', stitle='Tư thế · nhìn ngang', ssub='Tư thế vẽ giản lược · Dưới: cách lái, và chung kết đồng đội với giờ về đích thật',
  tools=row('Xe', b('data-kieu','skeleton','Skeleton',True)+b('data-kieu','luge','Luge'))
       +row('Đầu', b('data-dau','cui','Hạ xuống',True)+b('data-dau','ngang','Ngẩng lên'))
       +row('Lái', b('data-lai','trai','Rẽ trái')+b('data-lai','thang','Đi thẳng',True)+b('data-lai','phai','Rẽ phải'))
       +row('Cuộc đua', b('data-act','hop','▶ Đồng đội, Cortina 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Skeleton nằm sấp đầu đi trước, luge nằm ngửa chân đi trước; cả hai lái bằng cách ấn vai và chân, cộng giờ các lượt, ít giờ nhất thì thắng. Bật JavaScript để thử.',
  src='Nguồn: Janine Flock: <a href="https://www.thestar.com.my/sport/others/2026/02/15/olympics-skeleton-flock-erases-pyeongchang-pain-with-brilliant-gold" rel="noopener">The Star</a>, <a href="https://www.nbcolympics.com/news/36-janine-flock-reaches-olympic-peak-first-skeleton-gold" rel="noopener">NBC</a> · Đồng đội nam nữ: <a href="https://www.skysports.com/more-sports/olympics/news/30787/13508008/winter-olympics-2026-matt-weston-and-tabby-stoecker-win-mixed-team-skeleton-gold-for-team-gb" rel="noopener">Sky Sports</a>, thể thức <a href="https://www.nbcolympics.com/post/323441" rel="noopener">NBC</a> · Weston, chiếc mũ: <a href="https://www.thestar.com.my/sport/others/2026/02/16/olympics-skeleton-triple-039firsts039-and-helmet-controversy-are-2026-legacy" rel="noopener">The Star</a> · Luge: <a href="https://www.nbcolympics.com/news/olympic-luge-milan-cortina-2026-biggest-stories-highlights-replays-medal-results-and-top-athletes" rel="noopener">NBC</a>, <a href="https://www.thestar.com.my/sport/others/2026/02/11/olympics-luge-taubitz-takes-gold-for-germany-after-fraebel-blunder" rel="noopener">The Star</a> · Khác nhau và cách lái: <a href="https://www.espn.com/olympics/story/_/id/47485471/crossDomain" rel="noopener">ESPN</a>, <a href="https://www.smithsonianmag.com/science-nature/the-high-speed-physics-of-olympic-bobsled-luge-and-skeleton-180979529/" rel="noopener">Smithsonian</a> · Việt Nam: <a href="https://e.vnexpress.net/news/sports/vietnam-s-bobsled-team-wins-medal-at-asian-championships-4581035.html" rel="noopener">VnExpress</a> · Lịch 2027: <a href="https://www.innsbruck.info/en/events/e/122285203.html" rel="noopener">Innsbruck</a>, <a href="https://www.olympiaparken.no/en/arrangementer/vm2027" rel="noopener">Olympiaparken</a> · Olympic 2030: <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('truot-tuyet-tu-do', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Trượt tuyết tự do cho người mới: mô tuyết, nhảy trên không, cách chấm điểm | HLV Sức Khỏe',
  desc='Trượt tuyết tự do cho người chưa biết gì: sáu môn nhỏ, cách chấm mô tuyết, vì sao đầu gối quyết định, vì sao phải đáp lên dốc. Đếm lại hai con số 83,71 của Woods và Kingsbury ở Milano Cortina 2026.',
  ogt='Trượt tuyết tự do: 83,71 và 83,71', ogd='Hai người bằng điểm tới hàng phần trăm. Ai vàng, và vì sao đầu gối quyết định?',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Trượt tuyết tự do: <em>83,71</em> và 83,71',
  dek='Bằng điểm tới hàng phần trăm, vậy mà chỉ một người lấy vàng. Bài này cho bạn đếm lại điểm, thử gối mềm với gối cứng, và xem vì sao cùng một cú rơi mà đáp chỗ này thì đứng, chỗ kia thì không.',
  read='Đọc và thử 6–12 phút', stitle='Mô tuyết · nhìn ngang', ssub='Mô tuyết vẽ to hơn thật, điểm và giờ là số thật · Dưới: bảng điểm và chỗ đáp',
  tools=row('Mô tuyết', b('data-goi','mem','▶ Gối mềm',True)+b('data-goi','cung','▶ Gối cứng'))
       +row('Chung kết', b('data-act','woods','▶ Đếm điểm, Livigno 2026',cls='hot'))
       +row('Nhảy trên không, đáp', b('data-dap','doc','▶ Lên dốc',True)+b('data-dap','bang','▶ Chỗ phẳng')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Mô tuyết chấm ngoặt 60, nhảy 20, tốc độ 20 điểm; bằng nhau thì xét điểm ngoặt. Bật JavaScript để thử.',
  src='Nguồn: mô tuyết nam 12/2/2026: <a href="https://www.fis-ski.com/freestyle/news/moguls-aerials-2025-26/fairy-tale-olympic-gold-for-woods-as-kingsbury-settles-for-silver-on-tiebreaker" rel="noopener">FIS</a> · Luật chấm: <a href="https://www.fis-ski.com/freestyle/news/moguls-aerials-2025-26/moguls-101-understanding-moguls-and-dual-moguls" rel="noopener">FIS</a> · Các nội dung khác: <a href="https://www.nbcolympics.com/post/327106" rel="noopener">NBC</a> · Nhảy trên không: <a href="https://www.thestar.com.my/news/world/2026/02/21/feature-two-titles-one-family-in-olympic-aerials/" rel="noopener">The Star</a> · Vô địch thế giới 2027: <a href="https://www.montafon.at/fis-ski-snowboard-wm-2027/en" rel="noopener">Montafon</a> · Nội dung mới năm 2030: <a href="https://olympics.com/ioc/news/alpes-2030-to-be-first-gender-equal-olympic-winter-games-freeride-ski-and-snowboard-and-synchro9-figure-skating-athletes-to-debut" rel="noopener">IOC</a> · Olympic 2030: <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('van-truot-tuyet', pre=SAN, back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Ván trượt tuyết (snowboard) cho người mới: lòng máng, tên cú nhảy, hai cạnh ván | HLV Sức Khỏe',
  desc='Ván trượt tuyết cho người chưa biết gì: lòng máng cao bao nhiêu, đọc tên cú nhảy, nhún thế nào để bay cao, vì sao người mới hay vấp cạnh. Từ lượt thứ ba của Choi Gaon, 17 tuổi, ở Milano Cortina 2026.',
  ogt='Ván trượt tuyết: lượt thứ ba', ogd='Ngã hai lần, còn một lượt. Bay cao 5 mét thì được bao nhiêu giây trên không?',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Ván trượt tuyết: <em>lượt</em> thứ ba',
  dek='Ngã hai lần, vẫn thắng. Bài này cho bạn chọn độ cao để xem có bao lâu trên không, thử nhún và không nhún, nghiêng ván xem vệt cong ra sao, và đọc được tên một cú nhảy dài dằng dặc.',
  read='Đọc và thử 6–12 phút', stitle='Lòng máng · nhìn cắt ngang', ssub='Vách 6,7 mét đúng tỉ lệ, độ cao nhảy là giả định · Dưới: bảng điểm thật và cạnh ván',
  tools=row('Xem', b('data-act','choi','▶ Ba lượt, Livigno 2026',cls='hot'))
       +row('Bay cao', b('data-cao','c2','2 m')+b('data-cao','c3','3 m')+b('data-cao','c5','5 m'))
       +row('Năm cú liền', b('data-bom','nhun','▶ Nhún')+b('data-bom','khong','▶ Đứng yên'))
       +row('Cạnh ván', b('data-canh','nam','Phẳng')+b('data-canh','vua','30°',True)+b('data-canh','sau','60°')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Lòng máng: ba lượt, lấy lượt cao điểm nhất; giám khảo nhìn độ cao, độ khó, sự đa dạng và độ sạch. Bật JavaScript để thử.',
  src='Nguồn: lòng máng nữ 12/2/2026: <a href="https://www.fis-ski.com/snowboard-park-and-pipe/news/2025-26/Choi-Gaon-comes-back-from-heavy-crash-to-stun-Chloe-Kim-in-Milano-Cortina-2026-Womens-Snowboard-Halfpipe-final" rel="noopener">FIS</a>, <a href="https://www.npr.org/2026/02/12/nx-s1-5712749/chloe-kim-snowboard-medal-gaon-choi-olympics" rel="noopener">NPR</a>, tranh luận về điểm <a href="https://www.nbcchicago.com/olympics/2026-milan-cortina/chloe-kim-got-silver-despite-landing-snowboardings-hardest-trick-was-it-the-right-call/3892575/" rel="noopener">NBC Chicago</a> · Luật: <a href="https://www.nbcolympics.com/news/snowboarding-101-what-know-about-olympic-halfpipe" rel="noopener">NBC</a>, <a href="https://www.nbcolympics.com/news/snowboarding-101-rules?chrcontext=WMAQ" rel="noopener">NBC</a> · Nẹp cổ tay: <a href="https://www.pubmed.gov/17414485/" rel="noopener">PubMed</a> · Việt Nam: <a href="https://e.vnexpress.net/news/sports/sandman-the-vietnamese-snowboarder-training-on-dunes-3930658.html" rel="noopener">VnExpress</a> · Vô địch thế giới 2027: <a href="https://www.montafon.at/fis-ski-snowboard-wm-2027/en" rel="noopener">Montafon</a> · Nội dung mới năm 2030: <a href="https://olympics.com/ioc/news/alpes-2030-to-be-first-gender-equal-olympic-winter-games-freeride-ski-and-snowboard-and-synchro9-figure-skating-athletes-to-debut" rel="noopener">IOC</a> · Olympic 2030: <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('leo-nui-truot-tuyet', back='#bang-tuyet', backtxt='← Băng và tuyết',
  title='Leo núi trượt tuyết (skimo) cho người mới: tấm da, lần chuyển, luật phạt | HLV Sức Khỏe',
  desc='Leo núi trượt tuyết (skimo), môn mới nhất của Olympic mùa đông: leo lên bằng ván dán da, vác ván chạy bậc, bóc da rồi đổ dốc. Thử lần chuyển ở đỉnh, xem lại tấm vàng đầu tiên của Marianne Fatton ở Bormio 2026.',
  ogt='Leo núi trượt tuyết: ba lần thay đồ', ogd='Thắng 2,38 giây nhờ thay đồ gọn. Thử bốn việc ở đỉnh dốc.',
  kicker='Thể thao · Băng và tuyết · Cho người mới', h1='Leo núi trượt tuyết: ba lần <em>thay đồ</em>',
  dek='Ba phút leo và lao, mà tấm vàng được quyết định lúc đứng yên. Bài này cho bạn xem lần thay đồ ở đỉnh dốc, tấm da biết trôi tới mà không tuột lùi, và cuộc đua đầu tiên trong lịch sử Olympic của môn này.',
  read='Đọc và thử 6–12 phút', stitle='Đường nước rút · nhìn ngang', ssub='Độ dốc vẽ phóng đại, giờ về đích là số thật · Dưới: lần chuyển và tấm da',
  tools=row('Cuộc đua', b('data-act','fatton','▶ Chung kết nữ, Bormio 2026',cls='hot'))
       +row('Chuyển ở đỉnh', b('data-tt','gon','▶ Gọn')+b('data-tt','vung','▶ Lóng ngóng')+b('data-tt','loi','▶ Da thò ra'))
       +row('Tấm da', b('data-da','toi','Đẩy tới',True)+b('data-da','lui','Tuột lùi')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Leo núi trượt tuyết: leo bằng ván dán da, vác ván lên bậc, bóc da ở đỉnh rồi đổ dốc, ai tới trước thì thắng. Bật JavaScript để thử.',
  src='Nguồn: nước rút nữ 19/2/2026: <a href="https://www.tsn.ca/olympics/article/ski-mountaineering-makes-its-olympic-debut-with-switzerlands-fatton-winning-the-first-gold-medal/" rel="noopener">TSN</a> · Luật và phạt: <a href="https://www.nbcolympics.com/post/304866" rel="noopener">NBC</a> · Thể thức: <a href="https://www.nbcolympics.com/post/305026" rel="noopener">NBC</a> · Tiếp sức: <a href="https://www.thestar.com.my/sport/others/2026/02/22/olympics-skimo-france-spain-switzerland-shine-in-sport039s-games-debut" rel="noopener">The Star</a> · Nội dung năm 2030: <a href="https://olympics.com/ioc/news/alpes-2030-to-be-first-gender-equal-olympic-winter-games-freeride-ski-and-snowboard-and-synchro9-figure-skating-athletes-to-debut" rel="noopener">IOC</a> · Olympic 2030: <a href="https://www.si.com/olympics/winter-olympics-2030-locations-dates-broadcast-info" rel="noopener">SI</a>.'),
 trang('the-duc-nhip-dieu', back='#phong-tap', backtxt='← Phòng tập',
  title='Thể dục nhịp điệu cho người mới: vòng, bóng, chùy, lụa, tung và bắt, cách chấm | HLV Sức Khỏe',
  desc='Thể dục nhịp điệu cho người chưa biết gì: bốn dụng cụ, vì sao tung cao để xoay thêm vòng, cách chấm điểm. Thử đổi độ cao và số vòng xoay xem có kịp bắt không. Từ chung kết của Darja Varfolomeev ở Paris 2024.',
  ogt='Thể dục nhịp điệu: hai giây chờ một chiếc vòng', ogd='Tung 6 mét, xoay mấy vòng thì vẫn kịp bắt? Thử đổi rồi xem.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Thể dục nhịp điệu: <em>hai giây</em> chờ một chiếc vòng',
  dek='Tung chiếc vòng lên trần nhà rồi quay lưng lại với nó. Bài này cho bạn chọn độ cao, chọn số vòng xoay, xem có kịp bắt không, và làm quen với tính nết của từng dụng cụ.',
  read='Đọc và thử 6–12 phút', stitle='Tung và bắt · nhìn ngang', ssub='Giờ bay tính theo công thức rơi, tốc độ xoay là giả định · Dưới: dụng cụ và điểm chung kết',
  tools=row('Tung cao', b('data-nem','n4','4 m')+b('data-nem','n6','6 m',True)+b('data-nem','n8','8 m'))
       +row('Xoay', b('data-xoay','x1','1 vòng')+b('data-xoay','x2','2 vòng',True)+b('data-xoay','x3','3 vòng')+b('data-xoay','x4','4 vòng'))
       +row('Dụng cụ', b('data-dc','vong','Vòng',True)+b('data-dc','bong','Bóng')+b('data-dc','chuy','Chùy')+b('data-dc','lua','Lụa'))
       +row('Xem', b('data-act','darja','▶ Bốn bài, Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Thể dục nhịp điệu: bốn bài với vòng, bóng, chùy, lụa; cộng điểm độ khó, nghệ thuật và thực hiện. Bật JavaScript để thử.',
  src='Nguồn: chung kết cá nhân 9/8/2024: <a href="https://olympics.com/en/news/paris-2024-rhythmic-gymanastics-all-around-darja-varfolomeev-results" rel="noopener">Olympics.com</a> · Thể thức và cách chấm: <a href="https://global.espn.com/olympics/story/_/id/40770332/what-rhythmic-gymnastics-olympic-format-rules-scoring" rel="noopener">ESPN</a>, <a href="https://www.gimnasticna-zveza.si/wp-content/uploads/2025/09/RG-Code-of-Points-2025-2028-valid-from-1st-April-2025.pdf" rel="noopener">luật 2025 – 2028</a> · SEA Games 31: <a href="https://en.vietnamplus.vn/sea-games-31-malaysia-grabs-gold-medal-in-rhythmic-gymnastics-post228864.vnp" rel="noopener">VietnamPlus</a> · Baku 2027: <a href="https://www.azernews.az/sports/262457.html" rel="noopener">Azernews</a> · Olympic 2028: <a href="https://www.nbcolympics.com/news/rhythmic-gymnastics-2028-los-angeles-olympics" rel="noopener">NBC</a>.'),
 trang('trampoline', back='#phong-tap', backtxt='← Phòng tập',
  title='Trampoline cho người mới: giờ bay, độ khó, tư thế, rơi đúng chỗ | HLV Sức Khỏe',
  desc='Trampoline ở Olympic cho người chưa biết gì: mười cú liền, vì sao mỗi giây trên không là một điểm, vì sao phải rơi đúng tâm lưới. Thử độ cao, thử trôi lệch, xem lại tấm vàng của Bryony Page ở Paris 2024. Kèm lời khuyên cho trẻ nhỏ.',
  ogt='Trampoline: mỗi giây trên không là một điểm', ogd='Bật cao 8 mét thì bay được bao lâu? Rơi lệch thì mất gì?',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Trampoline: mỗi <em>giây</em> trên không là một điểm',
  dek='Mười cú, khoảng hai mươi giây, hầu như không chạm vào thứ gì. Bài này cho bạn chọn độ cao, thử rơi đúng tâm và trôi dần sang bên, và nói rõ khi nào trẻ con nên và không nên nhún.',
  read='Đọc và thử 6–12 phút', stitle='Tấm lưới · nhìn ngang', ssub='Giờ bay tính theo công thức rơi, độ cao là giả định · Dưới: chỗ chạm lưới và điểm chung kết',
  tools=row('Bật cao', b('data-cao','h4','4 m')+b('data-cao','h6','6 m')+b('data-cao','h8','8 m'))
       +row('Năm cú liền', b('data-lech','giua','▶ Giữ tâm')+b('data-lech','lech','▶ Trôi dần'))
       +row('Xem', b('data-act','page','▶ Chung kết nữ, Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trampoline: mười cú liền, điểm gồm giờ bay, độ khó, tư thế và độ lệch ngang. Bật JavaScript để thử.',
  src='Nguồn: chung kết nữ 2/8/2024: <a href="https://www.nbcolympics.com/news/great-britains-bryony-page-completes-olympic-medal-set-trampoline-gold-paris?chrcontext=kyma" rel="noopener">NBC</a> · Luật: <a href="https://www.nbcchicago.com/paris-2024-summer-olympics/trampoline-gymnastics-takes-place-for-one-day-at-the-olympics-heres-what-it-is-and-how-it-works/3509705" rel="noopener">NBC Chicago</a> · Litvinovich: <a href="https://www.europeangymnastics.com/news/ivan-litvinovich-becomes-first-male-double-olympic-champion-trampoline" rel="noopener">European Gymnastics</a> · An toàn cho trẻ: <a href="https://www.healthychildren.org/English/safety-prevention/at-play/pages/Trampolines-What-You-Need-to-Know.aspx" rel="noopener">Hội Nhi khoa Mỹ</a> · Sofia 2027: <a href="https://allsportdb.com/Events/2027-Trampoline-World-Championships-20417" rel="noopener">AllSportDB</a>.'),
 trang('boi-nghe-thuat', back='#be-boi', backtxt='← Bể bơi',
  title='Bơi nghệ thuật cho người mới: đạp xoáy, cú nâng, thẻ khai độ khó, điểm nền | HLV Sức Khỏe',
  desc='Bơi nghệ thuật cho người chưa biết gì: vì sao không được chạm đáy, đôi chân đạp xoáy làm gì dưới nước, thẻ huấn luyện viên và điểm nền 0,5. Thử khai dễ, khai khó và hụt một phần. Từ tấm vàng đầu tiên của Trung Quốc ở Paris 2024.',
  ogt='Bơi nghệ thuật: phần không ai thấy', ogd='Không ai được chạm đáy. Vậy họ đẩy người lên trời bằng gì?',
  kicker='Thể thao · Bể bơi · Cho người mới', h1='Bơi nghệ thuật: phần <em>không ai thấy</em>',
  dek='Trên mặt nước là nụ cười, dưới mặt nước là đôi chân không lúc nào nghỉ. Bài này cho bạn nhìn cả hai tầng, so đều với lệch, và thử nộp một tấm thẻ khai độ khó.',
  read='Đọc và thử 6–12 phút', stitle='Bể bơi · cắt ngang', ssub='Động tác vẽ giản lược · Dưới: cách giữ người trong nước và tấm thẻ, độ khó là giả định',
  tools=row('Xem', b('data-act','nang','▶ Cú nâng',cls='hot'))
       +row('Năm đôi chân', b('data-doi','deu','▶ Đều',True)+b('data-doi','lechnhip','▶ Lệch nhịp'))
       +row('Giữ người', b('data-giu','dap','Đạp xoáy',True)+b('data-giu','quat','Quạt tay'))
       +row('Thẻ khai', b('data-the','an','Dễ',True)+b('data-the','kho','Khó')+b('data-the','truot','Khó, hụt một')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bơi nghệ thuật: khai độ khó trước, làm đúng thì được đủ điểm, thiếu thì cả phần đó về điểm nền; không được chạm đáy bể. Bật JavaScript để thử.',
  src='Nguồn: đồng đội, Paris 2024: <a href="https://www.worldaquatics.com/news/4078184/the-peoples-republic-of-China-win-first-ever-olympic-gold-in-artistic-swimming" rel="noopener">World Aquatics</a> · Cách chấm: <a href="https://olympics.com/en/news/paris-2024-olympic-games-new-artistic-swimming-judging-system" rel="noopener">Olympics.com</a> · Nam thi đấu: <a href="https://www.nbcolympics.com/news/artistic-swimming-101-rules-and-scoring?chrcontext=NSBA" rel="noopener">NBC</a> · Lịch 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Aquatics_Championships" rel="noopener">Wikipedia</a>.'),
 trang('boi-duong-dai', back='#be-boi', backtxt='← Bể bơi',
  title='Bơi đường dài 10 km cho người mới: đọc dòng nước, núp sau người khác | HLV Sức Khỏe',
  desc='Bơi đường dài (10 km ngoài trời) cho người chưa biết gì: bơi ngược dòng đi đường nào nhanh nhất, núp sau chân người khác đỡ bao nhiêu sức, bắt đầu thế nào cho an toàn. Từ cú vòng sau trụ cầu ở sông Seine, Paris 2024.',
  ogt='Bơi đường dài: vòng ra sau trụ cầu', ogd='Ba đường bơi ngược dòng, một sức. Đường nào nhanh hơn cả phút?',
  kicker='Thể thao · Bể bơi · Cho người mới', h1='Bơi đường dài: vòng ra sau <em>trụ cầu</em>',
  dek='Mười cây số, hơn nhau 5,5 giây, nhờ một cây cầu. Bài này cho bạn thử ba đường bơi ngược dòng, đo xem núp sau người khác đỡ bao nhiêu, và chỉ cách ra khỏi bể bơi mà vẫn an toàn.',
  read='Đọc và thử 6–12 phút', stitle='Khúc sông · nhìn từ trên', ssub='Tốc độ dòng nước và người bơi là giả định · Dưới: núp nước và giờ về đích thật',
  tools=row('Bơi ngược dòng', b('data-dg','giua','▶ Giữa dòng')+b('data-dg','bo','▶ Sát bờ')+b('data-dg','tru','▶ Sau trụ cầu'))
       +row('Cuộc đua', b('data-act','seine','▶ Vòng cuối, Paris 2024',cls='hot'))
       +row('Núp nước', b('data-nup','mot','Một mình')+b('data-nup','sau','Sau chân',True)+b('data-nup','hong','Ngang hông')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bơi đường dài: 10 km quanh các phao, ai chạm bảng đích trước thì thắng; được núp sau người khác. Bật JavaScript để thử.',
  src='Nguồn: 10 km nữ 8/8/2024: <a href="https://www.worldaquatics.com/news/4078426/sharon-van-rouwendaal-enters-olympic-immortality-in-winning-10km-gold-in-paris" rel="noopener">World Aquatics</a>, <a href="https://www.worldaquatics.com/news/4079772/marathon-swimming-review-rouwendaal-and-rasovszky-clinch-golds-over-training-partners" rel="noopener">World Aquatics</a> · Nước sông Seine: <a href="https://www.malaymail.com/news/sports/2024/08/08/dutch-marathoner-sharon-van-rouwendaal-drinks-seine-water-brushes-off-bacterial-concerns-to-win-gold/146423" rel="noopener">Malay Mail</a> · Núp nước: <a href="https://doi.org/10.1249/01.MSS.0000074564.06106.1F" rel="noopener">Chatard và Wilson 2003</a> (<a href="https://pubmed.ncbi.nlm.nih.gov/12840639/" rel="noopener">PubMed</a>) · SEA Games 33: <a href="https://znews.vn/my-tien-gianh-hcd-boi-10-km-viet-nam-hut-hcv-boi-1-giay-sit-sao-post1612400.html" rel="noopener">Znews</a> · Lịch 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Aquatics_Championships" rel="noopener">Wikipedia</a>.'),
 trang('canoe-vuot-thac', back='#ben-thuyen', backtxt='← Bến thuyền',
  title='Canoe vượt thác (slalom) cho người mới: cổng xanh đỏ, phạt 2 giây và 50 giây | HLV Sức Khỏe',
  desc='Canoe vượt thác (slalom) cho người chưa biết gì: cổng xanh đi xuôi, cổng đỏ đi ngược, chạm cột phạt 2 giây, bỏ cổng phạt 50 giây, K1 khác C1 thế nào. Thử ba lượt chạy, xem lại tấm vàng có lỗi của Jessica Fox ở Paris 2024.',
  ogt='Canoe vượt thác: chạm một cột vẫn vàng', ogd='Sạch tinh về nhì, chạm một cột về nhất. Thử ba lượt chạy.',
  kicker='Thể thao · Bến thuyền · Cho người mới', h1='Canoe vượt thác: chạm một cột <em>vẫn vàng</em>',
  dek='Người chạy sạch tinh về nhì, người chạm một cột về nhất. Bài này cho bạn thử chạy sạch, chạm cột, bỏ cổng, xem thế nào là qua cổng, và phân biệt kayak với canoe.',
  read='Đọc và thử 6–12 phút', stitle='Đường nước xiết · nhìn từ trên', ssub='Tám cổng thay cho hơn hai mươi, lượt thử là giả định · Dưới: lúc qua cổng và hai kiểu thuyền',
  tools=row('Lượt chạy', b('data-loi','sach','▶ Sạch')+b('data-loi','cham','▶ Chạm một cột')+b('data-loi','bo','▶ Bỏ một cổng'))
       +row('Chung kết', b('data-act','fox','▶ Fox và Lilik, 2024',cls='hot'))
       +row('Qua cổng', b('data-cot','qua','Sạch',True)+b('data-cot','camcot','Chạm cột'))
       +row('Thuyền', b('data-thuyen','k1','K1',True)+b('data-thuyen','c1','C1')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Canoe vượt thác: qua 18 tới 25 cổng đúng thứ tự, chạm cột cộng 2 giây, bỏ cổng cộng 50 giây, ít giờ nhất thì thắng. Bật JavaScript để thử.',
  src='Nguồn: C1 nữ 31/7/2024: <a href="https://www.nbcolympics.com/news/jessica-fox-wins-historic-gold-medal-c-1-usas-leibfarth-shocks-bronze?chrcontext=ktvz" rel="noopener">NBC</a> · Hai chị em Fox: <a href="https://nbcolympics.com/post/296536" rel="noopener">NBC</a> · Luật: <a href="https://www.nbcolympics.com/news/canoeing-101-olympic-rules-and-scoring" rel="noopener">NBC</a>, <a href="https://en.wikipedia.org/wiki/Canoe_slalom" rel="noopener">Wikipedia</a> · Kayak cross: <a href="https://canoeicf.com/node/90348" rel="noopener">ICF</a> · Oklahoma City: <a href="https://canoeicf.com/node/98251" rel="noopener">ICF</a>.'),
 trang('bong-chuyen-bai-bien', back='#nui-bien', backtxt='← Núi và biển',
  title='Bóng chuyền bãi biển cho người mới: chặn, cứu, ra dấu sau lưng, luật chạm tay, gió | HLV Sức Khỏe',
  desc='Bóng chuyền bãi biển cho người chưa biết gì: hai người giữ 64 mét vuông cát thế nào, vì sao không được xòe tay bỏ nhỏ, vì sao cứ đổi sân. Thử hai kiểu chặn với bốn cú đánh. Từ trận chung kết có bài Imagine ở Paris 2024.',
  ogt='Bóng chuyền bãi biển: hai người và một bài hát', ogd='Chặn dọc hay chặn chéo? Thử bốn cú đánh xem cú nào ăn điểm.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Bóng chuyền bãi biển: hai người và <em>một bài hát</em>',
  dek='Mỗi bên hai người, không ai để thay, không chỗ nào để trốn. Bài này cho bạn chọn kiểu chặn, chọn cú đánh, xem bàn tay nào là lỗi, và hiểu vì sao họ cứ đổi sân mãi.',
  read='Đọc và thử 6–12 phút', stitle='Sân cát · nhìn từ trên', ssub='Tốc độ chạy và giờ bóng bay là giả định · Dưới: bàn tay lúc bỏ nhỏ và đường bóng trong gió',
  tools=row('Bên xanh chặn', b('data-chan','doc','Dọc biên',True)+b('data-chan','cheo','Chéo'))
       +row('Bên vàng đánh', b('data-danh','dapdoc','▶ Đập dọc')+b('data-danh','dapcheo','▶ Đập chéo')+b('data-danh','long','▶ Lốp')+b('data-danh','cat','▶ Cắt sát lưới'))
       +row('Bỏ nhỏ', b('data-tay','got','Đốt ngón',True)+b('data-tay','mo','Đầu ngón'))
       +row('Gió', b('data-gio','nguoc','Ngược',True)+b('data-gio','lang','Lặng')+b('data-gio','xuoi','Xuôi'))
       +row('Xem', b('data-act','imagine','▶ Chung kết, Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng chuyền bãi biển: hai đấu hai trên sân 16 × 8 mét, thắng hai trong ba ván, 21, 21 và 15 điểm. Bật JavaScript để thử.',
  src='Nguồn: chung kết nữ 9/8/2024: <a href="https://abcnews.go.com/Sports/wireStory/brazil-beats-canada-tense-set-womens-beach-volleyball-112727812" rel="noopener">AP / ABC News</a>, <a href="https://www.nbcolympics.com/news/brazils-ana-patricia-duda-win-beach-volleyball-gold-over-canada-three-set-classic?chrcontext=kyma" rel="noopener">NBC</a> · Luật: <a href="https://www.nbcolympics.com/news/beach-volleyball-101-rules" rel="noopener">NBC</a>, <a href="https://olympics.com/en/news/beach-volleyball-indoor-difference-rules-history-olympics" rel="noopener">Olympics.com</a> · Giải thế giới 2027: <a href="https://thehagueonline.com/the-beach-volleyball-world-cup-comes-to-the-hague-in-summer-2027/" rel="noopener">The Hague Online</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>, địa điểm: <a href="https://www.cbsnews.com/losangeles/news/la28-summer-olympics-games-venue-plans" rel="noopener">CBS</a>.'),
 trang('rugby-7', back='#san-bong', backtxt='← Sân vận động',
  title='Rugby 7 cho người mới: chuyền lùi, try, sân rộng cho bảy người, cách ghi điểm | HLV Sức Khỏe',
  desc='Rugby 7 người cho người chưa biết gì: vì sao chỉ được chuyền lùi, bảy người giữ sân của mười lăm người thế nào, try là gì. Thử chuyền ra biên và húc giữa, xem lại cú chạy 85 mét của Alex Sedrick ở Paris 2024.',
  ogt='Rugby 7: tám mươi lăm mét sau tiếng còi', ogd='Bảy người giữ cái sân của mười lăm người. Chỗ hở ở đâu?',
  kicker='Thể thao · Sân vận động · Cho người mới', h1='Rugby 7: <em>tám mươi lăm mét</em> sau tiếng còi',
  dek='Trận đấu dài mười bốn phút, cái sân thì của mười lăm người. Bài này cho bạn so hai đội hình, thử hai cách tấn công, hiểu luật chuyền lùi, và xem lại cú chạy cuối trận ở Paris.',
  read='Đọc và thử 6–12 phút', stitle='Sân 100 × 70 mét · nhìn từ trên', ssub='Vị trí từng người là giả định · Dưới: chuyền lùi và cách ghi điểm',
  tools=row('Số người', b('data-san','s7','7 đấu 7',True)+b('data-san','s15','15 đấu 15'))
       +row('Tấn công', b('data-keo','ra','▶ Chuyền ra biên')+b('data-keo','dam','▶ Húc giữa'))
       +row('Chuyền bóng', b('data-chuyen','lui','Ra sau',True)+b('data-chuyen','toi','Ra trước'))
       +row('Xem', b('data-act','sedrick','▶ Mỹ và Úc, Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Rugby 7: bảy người mỗi bên, hai hiệp bảy phút, chỉ được chuyền tay ngang hoặc lùi, try 5 điểm, đá thêm 2 điểm. Bật JavaScript để thử.',
  src='Nguồn: tranh đồng nữ 30/7/2024: <a href="https://www.cbssports.com/olympics/news/2024-olympics-u-s-womens-rugby-sevens-wins-first-bronze-medal-stunning-australia-with-try-as-clock-expires" rel="noopener">CBS Sports</a>, <a href="https://www.nbcolympics.com/news/americans-shock-australia-last-second-try-win-bronze-womens-rugby?chrcontext=kyma" rel="noopener">NBC</a>, <a href="https://www.npr.org/2024/07/30/g-s1-14390/us-womens-rugby-sevens-olympic-medal" rel="noopener">NPR</a> · Luật: <a href="https://nbcolympics.com/post/11321" rel="noopener">NBC</a> · Việt Nam: <a href="https://en.vietnamplus.vn/measures-sought-to-boost-development-of-rugby-in-vietnam-post326019.vnp" rel="noopener">VietnamPlus</a> · Lịch 2027: <a href="https://www.world.rugby/news/1045878/hsbc-svns-series-and-world-championship-2027-schedule-confirmed-as-road-to-los-angeles-2028-gathers-pace" rel="noopener">World Rugby</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('squash', back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Squash cho người mới: chữ T, bốn cú đánh, bóng hai chấm vàng, let và stroke | HLV Sức Khỏe',
  desc='Squash cho người chưa biết gì: vì sao ai cũng muốn đứng ở chữ T, bốn cú đánh cơ bản, vì sao bóng lạnh không nảy, vướng nhau thì xử thế nào. Thử nhốt đối thủ vào góc rồi bỏ nhỏ. Từ trận chung kết 106 phút của Amina Orfi năm 2026.',
  ogt='Squash: hai người trong một căn phòng', ogd='Đối thủ ở chữ T hay trong góc? Cùng một cú đánh, hai kết quả.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Squash: hai người trong <em>một căn phòng</em>',
  dek='Không có lưới ngăn đôi bên, và phải nhường đường cho người đang cố thắng mình. Bài này cho bạn thử bốn cú đánh khi đối thủ đứng hai chỗ khác nhau, làm nóng quả bóng, và học cách xử lúc vướng nhau.',
  read='Đọc và thử 6–12 phút', stitle='Sân squash · nhìn từ trên', ssub='Tốc độ chạy và giờ bóng nảy là giả định · Dưới: quả bóng lạnh, nóng và lúc vướng nhau',
  tools=row('Đối thủ đứng', b('data-cho','giuaT','Ở chữ T',True)+b('data-cho','goc','Trong góc sau'))
       +row('Bạn đánh', b('data-cu','doc','▶ Dọc tường')+b('data-cu','cheo','▶ Chéo sân')+b('data-cu','bo','▶ Bỏ nhỏ')+b('data-cu','bat','▶ Bật tường bên'))
       +row('Quả bóng', b('data-nhiet','lanh','Lạnh',True)+b('data-nhiet','nong','Nóng'))
       +row('Vướng nhau', b('data-vuong','let','Let',True)+b('data-vuong','stroke','Stroke')+b('data-vuong','nolet','No let'))
       +row('Xem', b('data-act','orfi','▶ Chung kết thế giới 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Squash: hai người thay phiên đánh bóng vào tường trước, bóng nảy hai lần là thua pha ấy, ván 11 điểm, thắng ba trong năm ván. Bật JavaScript để thử.',
  src='Nguồn: chung kết 5/2026: <a href="https://www.squashinfo.com/latest-news/8563-orfi-asal-crowned-2026-world-champions-on-historic-night" rel="noopener">SquashInfo</a> · Sân và luật: <a href="https://olympics.com/en/news/squash-rules-how-to-play" rel="noopener">Olympics.com</a>, <a href="https://www.squashireland.ie/wp-content/uploads/2025/04/Rules-of-Singles-Squash-2024-V1.2.pdf" rel="noopener">luật đánh đơn 2024</a> · London 2027: <a href="https://worldsquashchamps.com/2027-worlds-for-london/" rel="noopener">PSA</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>, địa điểm: <a href="https://www.cbsnews.com/losangeles/news/la28-summer-olympics-games-venue-plans" rel="noopener">CBS</a>.'),
 trang('xe-dap-dia-hinh', pre=[*KHOP, 'xe-dap-khop.js'], back='#truong-dua', backtxt='← Trường đua',
  title='Xe đạp địa hình cho người mới: leo dốc, xuống dốc, đường khó đường vòng | HLV Sức Khỏe',
  desc='Xe đạp địa hình (băng đồng) cho người chưa biết gì: vì sao xuống dốc phải lùi mông, chọn đường khó hay đường vòng, đuổi 36 giây thế nào cho khéo. Từ cú lốp xì và ngã rẽ cuối cùng của Tom Pidcock ở Paris 2024.',
  ogt='Xe đạp địa hình: 36 giây sau chiếc lốp xì', ogd='Lốp xì, kém 36 giây, còn năm vòng. Đuổi thế nào?',
  kicker='Thể thao · Trường đua · Cho người mới', h1='Xe đạp địa hình: <em>36 giây</em> sau chiếc lốp xì',
  dek='Đang dẫn đầu thì lốp xì. Rời trạm sửa đã kém nửa phút. Bài này cho bạn xem lại cú đuổi ấy từng mốc, thử hai lối qua bãi đá, và học chỗ đặt cái mông khi xuống dốc.',
  read='Đọc và thử 6–12 phút', stitle='Đường mòn · nhìn ngang', ssub='Các khoảng cách 36, 17 và 9 giây là số thật · Dưới: tư thế xuống dốc và ngã rẽ cuối',
  tools=row('Cú đuổi', b('data-act','pid','▶ Pidcock, Paris 2024',cls='hot'))
       +row('Bãi đá', b('data-duong','kho','▶ Đường khó')+b('data-duong','vongqua','▶ Đường vòng'))
       +row('Xuống dốc', b('data-mong','lui','Mông ra sau',True)+b('data-mong','toi','Chúi tới'))
       +row('Vòng cuối', b('data-re','re','▶ Ngã rẽ dưới hàng cây')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Xe đạp địa hình băng đồng: cùng xuất phát, đi nhiều vòng đường mòn, về đích trước thì thắng; hỏng xe thì tự sửa hoặc tới trạm. Bật JavaScript để thử.',
  src='Nguồn: nội dung nam 29/7/2024: <a href="https://www.cyclingnews.com/news/tom-pidcock-overcomes-puncture-and-goes-from-chaser-to-champion-in-epic-olympic-mountain-bike-battle" rel="noopener">Cyclingnews</a>, <a href="https://www.cyclingnews.com/races/olympic-games-2024/mountain-bike-men-s-cross-country-xco/results/" rel="noopener">kết quả</a> · Cú vượt: <a href="https://www.cyclingnews.com/news/i-came-here-to-win-thats-all-i-wanted-tom-pidcock-on-his-rubbing-is-racing-dive-to-olympic-victory" rel="noopener">Cyclingnews</a> · Đinh Thị Như Quỳnh: <a href="https://vietnamnews.vn/sports/1192315/cyclist-quynh-defends-cross-country-gold.html" rel="noopener">Việt Nam News</a> · Giải thế giới 2027: <a href="https://www.uci.org/pressrelease/discover-the-calendar-for-the-2027-uci-cycling-world-championships-in-haute-savoie-mont-blanc/1tEIUtEoRq13aaef4p3bdx" rel="noopener">UCI</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('bmx', pre=[*KHOP, 'xe-dap-khop.js'], back='#truong-dua', backtxt='← Trường đua',
  title='BMX cho người mới: đua, biểu diễn, nhún qua ụ đất, khúc cua đầu tiên | HLV Sức Khỏe',
  desc='BMX cho người chưa biết gì: đua khác biểu diễn thế nào, vì sao nhún nhanh hơn bay, ba trò trên không, vì sao khúc cua đầu quyết định. Từ tấm vàng của Saya Sakakibara và 94,82 điểm của Jose Torres Gil ở Paris 2024.',
  ogt='BMX: chiếc xe nhỏ và khúc cua đầu tiên', ogd='Nhún, bay hay để trôi: cách nào qua ụ đất nhanh nhất?',
  kicker='Thể thao · Trường đua · Cho người mới', h1='BMX: chiếc xe nhỏ và <em>khúc cua đầu tiên</em>',
  dek='Một môn chưa đầy 40 giây, một môn đúng 60 giây, chung một chiếc xe bánh 20 inch. Bài này cho bạn thử ba cách qua ụ đất, ba trò trên không, và xem tám người giành nhau một khúc cua.',
  read='Đọc và thử 6–12 phút', stitle='Đường đua · nhìn ngang', ssub='Đường rút ngắn, giờ chạy là giả định · Dưới: trò trên không và khúc cua đầu',
  tools=row('Qua ụ đất', b('data-qua','nhun','▶ Nhún')+b('data-qua','bay','▶ Bay')+b('data-qua','troi','▶ Để trôi'))
       +row('Trên không', b('data-tro','lon','Lộn ngược',True)+b('data-tro','quat','Quật xe')+b('data-tro','buongtay','Buông tay'))
       +row('Paris 2024', b('data-act','saya','▶ Đua nữ',cls='hot')+b('data-act','ket','▶ Biểu diễn nam',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='BMX đua: tám người, dốc xuất phát tám mét, ai về trước thắng. BMX biểu diễn: hai lượt 60 giây, trọng tài chấm tới 100 điểm. Bật JavaScript để thử.',
  src='Nguồn: đua, Paris 2024: <a href="https://uci.org/article/olympic-games-paris-2024-sakakibara-and-daudet-win-bmx-racing-gold/01gLJoZZbZ3x3pEbdhnxqx" rel="noopener">UCI</a>, <a href="https://wtop.com/sports/2024/08/saya-sakakibara-of-australia-wins-olympic-gold-in-bmx-racing-at-the-paris-games" rel="noopener">AP / WTOP</a> · Biểu diễn: <a href="https://www.uci.org/article/olympic-games-paris-2024-bmx-freestyle-gold-for-argentinas-jose-torres-gil/72Br9ZbOIxnsFQ2KoQZEJi" rel="noopener">UCI</a> · Đường đua: <a href="https://www.uci.org/article/what-is-bmx-racing/2B94rIBNgZIOMAqiFx9C3l" rel="noopener">UCI</a> · Thể thức: <a href="https://www.nbcnewyork.com/paris-2024-summer-olympics/bmx-racing-rules-competition-format-2024-olympics/" rel="noopener">NBC</a> · Giải thế giới 2027: <a href="https://www.uci.org/pressrelease/discover-the-calendar-for-the-2027-uci-cycling-world-championships-in-haute-savoie-mont-blanc/1tEIUtEoRq13aaef4p3bdx" rel="noopener">UCI</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>, địa điểm: <a href="https://www.cbsnews.com/losangeles/news/la28-summer-olympics-games-venue-plans" rel="noopener">CBS</a>.'),
 trang('bong-mem', pre=KHOP, back='#san-bong', backtxt='← Sân vận động',
  title='Bóng mềm (softball) cho người mới: ném từ hông, ba kiểu bóng, khác bóng chày chỗ nào | HLV Sức Khỏe',
  desc='Bóng mềm cho người chưa biết gì: vì sao quả bóng không hề mềm, vì sao ném gần mà vẫn khó đánh như bóng chày, đoán nhanh hay đoán chậm. Thử ba kiểu bóng. Từ pha loại đôi ở chung kết Tokyo 2020 giữa Nhật và Mỹ.',
  ogt='Bóng mềm: quả bóng bật khỏi cổ tay', ogd='Đoán nhanh hay đoán chậm? Bóng tới gậy chưa đầy nửa giây.',
  kicker='Thể thao · Sân vận động · Cho người mới', h1='Bóng mềm: quả bóng <em>bật khỏi cổ tay</em>',
  dek='Tên là mềm mà không mềm, ném gần mà vẫn không kịp nhìn. Bài này cho bạn đứng vào chỗ người đánh, đoán ba kiểu bóng, đặt cạnh bóng chày, và xem lại pha loại hai người đã giữ tấm vàng cho Nhật.',
  read='Đọc và thử 6–12 phút', stitle='Từ tay ném tới gậy · nhìn ngang', ssub='Tốc độ từng kiểu bóng là giả định · Dưới: pha loại đôi nhìn từ trên và bảng so với bóng chày',
  tools=row('Người đánh đoán', b('data-doan','dnhanh','Bóng nhanh',True)+b('data-doan','dcham','Bóng chậm'))
       +row('Ném', b('data-bong','vut','▶ Vút lên')+b('data-bong','chui','▶ Chúi xuống')+b('data-bong','cham','▶ Chậm'))
       +row('Đặt cạnh nhau', b('data-so','mem','Bóng mềm',True)+b('data-so','bchay','Bóng chày'))
       +row('Xem', b('data-act','tokyo','▶ Loại đôi, Tokyo 2020',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng mềm: chỗ ném cách gậy 13,11 mét, ném từ dưới lên, ba người bị loại thì đổi bên, bảy lượt mỗi trận. Bật JavaScript để thử.',
  src='Nguồn: chung kết 27/7/2021: <a href="https://www.ksl.com/article/sports/olympics/japan-beats-us-2-0-turns-incredible-dp-to-win-softball-gold/50212426" rel="noopener">AP / KSL</a> · So với bóng chày: <a href="https://olympic.ca/2019/08/23/what-are-the-differences-between-baseball-and-softball/" rel="noopener">Olympic Canada</a> · Tốc độ và khoảng cách: <a href="https://www.mlb.com/news/ausl-players-execs-explain-softball-pitching-vs-baseball-pitching" rel="noopener">MLB</a> · Việt Nam: <a href="https://vbsfvietnam.com/en/home-2/" rel="noopener">VBSF</a> · Cúp thế giới 2027: <a href="https://www.softball.org.au/events-/wbsc-womens-softball-world-cup-finals-redcliffe-2027" rel="noopener">Softball Australia</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>, địa điểm: <a href="https://www.cbsnews.com/losangeles/news/la28-summer-olympics-games-venue-plans" rel="noopener">CBS</a>.'),
 trang('cricket', pre=KHOP, back='#san-bong', backtxt='← Sân vận động',
  title='Cricket cho người mới: luật T20, 4 điểm và 6 điểm, cách bị loại, xếp người giữ sân | HLV Sức Khỏe',
  desc='Cricket cho người chưa biết gì: khi nào được 1, 4, 6 điểm, bốn cách bị loại, vì sao bóng phải nảy đất, xếp người ở đâu. Thử ba cú đánh với hai cách xếp người. Từ cú bắt trên dây biên của Suryakumar Yadav năm 2024.',
  ogt='Cricket: sáu bóng cuối và sợi dây biên', ogd='Đẩy nhẹ, quất sát đất hay đánh bổng? Tùy họ đứng ở đâu.',
  kicker='Thể thao · Sân vận động · Cho người mới', h1='Cricket: sáu bóng cuối và <em>sợi dây biên</em>',
  dek='Hàng trăm triệu người mê mà phần đông người Việt chưa từng xem hết một trận. Bài này cho bạn cầm gậy thử ba cú đánh, xếp người giữ sân, đổi chỗ bóng nảy, và hiểu cú bắt bóng nổi tiếng nhất của Ấn Độ.',
  read='Đọc và thử 6–12 phút', stitle='Sân bầu dục · nhìn từ trên', ssub='Vị trí người và đường bóng là giả định · Dưới: chỗ bóng nảy và cú bắt trên dây biên',
  tools=row('Bên xanh đứng', b('data-xep','trongvong','Dồn trong vòng',True)+b('data-xep','rabien','Lùi ra biên'))
       +row('Bên vàng đánh', b('data-cu','nhe','▶ Đẩy nhẹ')+b('data-cu','satdat','▶ Sát đất')+b('data-cu','bong','▶ Đánh bổng'))
       +row('Bóng nảy', b('data-nay','ngan','Ngắn')+b('data-nay','vua','Vừa',True)+b('data-nay','yorker','Sát chân'))
       +row('Xem', b('data-act','surya','▶ Chung kết 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Cricket T20: mỗi bên đánh 120 bóng, bóng lăn tới biên 4 điểm, bay qua biên 6 điểm, mất mười người là hết lượt. Bật JavaScript để thử.',
  src='Nguồn: chung kết 2024: <a href="https://www.skysports.com/cricket/news/12123/13160873/india-win-t20-world-cup-after-astounding-suryakumar-catch" rel="noopener">Sky Sports</a> · Chung kết 2026: <a href="https://www.icc-cricket.com/news/live-india-new-zealand-chase-world-cup-glory/" rel="noopener">ICC</a> · Luật: <a href="https://olympics.com/en/news/cricket-sport-rules-players-origins-things-to-know" rel="noopener">Olympics.com</a>, <a href="https://aljazeera.com/sports/2026/2/4/a-simple-guide-to-playing-cricket" rel="noopener">Al Jazeera</a> · Việt Nam: <a href="https://en.wikipedia.org/wiki/Cricket_in_Vietnam" rel="noopener">Wikipedia</a> · Cúp thế giới 2027: <a href="https://africa.espn.com/cricket/story/_/id/49028056/mens-odi-world-cup-2027-dates-set-run-october-4-november-21" rel="noopener">ESPN</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>, địa điểm: <a href="https://www.cbsnews.com/losangeles/news/la28-summer-olympics-games-venue-plans" rel="noopener">CBS</a>.'),
 trang('lacrosse', pre=KHOP, back='#san-bong', backtxt='← Sân vận động',
  title='Lacrosse cho người mới: vợt có lưới, luật bản sáu người ở Olympic 2028 | HLV Sức Khỏe',
  desc='Lacrosse cho người chưa biết gì: vì sao bóng không rơi khỏi lưới, đồng hồ 30 giây, chuyền hay tự chạy, vì sao gôn nằm trong sân. Thử hai cách đưa bóng lên và hai cách ném. Từ bàn thắng vàng của đội Úc năm 2025.',
  ogt='Lacrosse: cây vợt có lưới và bàn thắng vàng', ogd='Bóng chạy hay người chạy? So từng giây.',
  kicker='Thể thao · Sân vận động · Cho người mới', h1='Lacrosse: cây vợt có lưới và <em>bàn thắng vàng</em>',
  dek='Một trò chơi gần chín trăm năm tuổi của người bản địa Bắc Mỹ, trở lại Olympic sau 120 năm. Bài này cho bạn so chuyền với chạy, dùng hết hay không hết 30 giây, và lắc cây vợt cho bóng khỏi rơi.',
  read='Đọc và thử 6–12 phút', stitle='Sân 70 × 36 mét · nhìn từ trên', ssub='Tốc độ người và bóng là giả định · Dưới: lắc vợt giữ bóng và hai cách ném',
  tools=row('Đưa bóng lên', b('data-len','chuyen','▶ Chuyền')+b('data-len','chay','▶ Tự chạy'))
       +row('Ba mươi giây', b('data-luc','som','▶ Sút sớm')+b('data-luc','kien','▶ Chờ')+b('data-luc','het','▶ Hết giờ'))
       +row('Cổ tay', b('data-vot','lac','Lắc',True)+b('data-vot','im','Để im'))
       +row('Ném', b('data-nem','vot','Bằng vợt',True)+b('data-nem','tay','Bằng tay'))
       +row('Xem', b('data-act','vang','▶ Bàn thắng vàng 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Lacrosse sáu người: sân 70 × 36 mét, bốn hiệp tám phút, mỗi lần cầm bóng 30 giây, chỉ thủ môn được chạm tay vào bóng. Bật JavaScript để thử.',
  src='Nguồn: <a href="https://worldlacrosse.sport/the-world-games-2025-concludes-after-five-days-in-chengdu/" rel="noopener">World Lacrosse, World Games 2025</a>, <a href="https://www.usalacrosse.com/news-media-blog/back-top-usa-doubles-canada-win-world-games" rel="noopener">USA Lacrosse</a> · Luật: <a href="https://worldlacrosse.sport/wp-content/uploads/2026/05/26-28-Sixes-Rule-Book_v2_0526.pdf" rel="noopener">sách luật 2026–2028</a>, <a href="https://www.olympics.com/ioc/news/lacrosse-rules-players-origins-things-to-know" rel="noopener">Olympics.com</a> · Đội Haudenosaunee: <a href="https://cp24.com/news/sports/2026/11/02/haudenosaunee-nationals-optimistic-about-playing-lacrosse-at-la-olympics" rel="noopener">CP24</a>, <a href="https://onondaganation.org/culture/sports/lacrosse" rel="noopener">Onondaga Nation</a> · Giải 2027: <a href="https://worldlacrosse.sport/tokyo-announced-as-host-city-for-2027-world-lacrosse-mens-championship/" rel="noopener">Tokyo</a>, <a href="https://www.nbcsports.com/olympics/news/world-lacrosse-sixes-championships-2027-colorado-springs" rel="noopener">Colorado Springs</a> · Brisbane 2032: <a href="https://www.tsn.ca/lacrosse/article/lacrosse-excluded-from-initial-2032-brisbane-olympics-program-after-returning-for-2028/" rel="noopener">TSN</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('flag-football', pre=KHOP, back='#san-bong', backtxt='← Sân vận động',
  title='Flag football cho người mới: luật 5 đấu 5, rút cờ, vùng cấm chạy, 1 hay 2 điểm | HLV Sức Khỏe',
  desc='Flag football (bóng bầu dục giật cờ) cho người chưa biết gì: bốn lần thử, rút cờ thế nào cho đúng, vì sao gần đích lại cấm chạy, lấy 1 hay 2 điểm. Thử ba bài tấn công với hai kiểu phòng thủ. Từ chung kết nữ thế giới 2026.',
  ogt='Flag football: ba giây trước vạch', ogd='Ba bài tấn công, hai kiểu phòng thủ. Bài nào lọt?',
  kicker='Thể thao · Sân vận động · Cho người mới', h1='Flag football: <em>ba giây</em> trước vạch',
  dek='Bóng bầu dục không giáp, không vật ngã, lần đầu có mặt ở Olympic năm 2028. Bài này cho bạn chọn kiểu thủ, chọn bài đánh, học rút cờ, và đứng cùng đội Mỹ ở pha bóng cuối cùng trước Canada.',
  read='Đọc và thử 6–12 phút', stitle='Sân 64 × 23 mét · nhìn từ trên', ssub='Đường chạy và kết quả từng pha là giả định · Dưới: rút cờ và chỗ thử lấy điểm thêm',
  tools=row('Bên đỏ thủ', b('data-thu','kem','Kèm người',True)+b('data-thu','vung','Giữ vùng'))
       +row('Bên vàng đánh', b('data-bai','cheo','▶ Cắt chéo')+b('data-bai','sau','▶ Chạy sâu')+b('data-bai','dua','▶ Đưa tay rồi chạy'))
       +row('Cầm bóng mà', b('data-co','thang','Chạy thẳng',True)+b('data-co','xoay','Xoay người')+b('data-co','che','Che cờ'))
       +row('Điểm thêm', b('data-them','mot','1 điểm',True)+b('data-them','hai','2 điểm'))
       +row('Xem', b('data-act','canada','▶ Pha cuối, chung kết 2026',cls='hot')+b('data-act','cam','Vùng cấm chạy')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Flag football: năm đấu năm, bốn lần thử để qua giữa sân, bốn lần nữa để vào khu đích, touchdown 6 điểm, rút cờ thay cho vật ngã. Bật JavaScript để thử.',
  src='Nguồn: giải thế giới 2026: <a href="https://www.adn.com/sports/national-sports/2026/08/17/us-men-and-canada-women-win-flag-football-world-titles-as-spots-earned-for-the-los-angeles-olympics/" rel="noopener">AP / ADN</a>, <a href="https://justwomenssports.com/reads/usa-womens-flag-football-olympics-2026/" rel="noopener">Just Women\'s Sports</a> · Luật: <a href="https://olympics.com/en/news/flag-football-rules-players-origins-things-to-know" rel="noopener">Olympics.com</a>, <a href="https://nflflag.com/flag-football-rules/how-to-play-flag-football" rel="noopener">NFL Flag</a> · Lịch: <a href="https://www.teamgb.com/article/flag-football-los-angeles-2028/4u43DOvGgexMyICIRAkNeG" rel="noopener">Team GB</a> · Hà Nội: <a href="https://betaen.vietnamplus.vn/hanoi-to-host-first-international-flag-football-tournament-this-weekend-post244002.vnp" rel="noopener">VietnamPlus</a>.'),
 trang('ba-mon', pre=[*KHOP, 'xe-dap-khop.js'], back='#truong-dua', backtxt='← Trường đua',
  title='Ba môn phối hợp (triathlon) cho người mới: cự ly, chuyển môn, nấp gió, bắt đầu từ đâu | HLV Sức Khỏe',
  desc='Ba môn phối hợp cho người chưa biết gì: bơi bao xa, đạp bao xa, chạy bao xa, vì sao thay giày cũng tính giờ, nấp gió lợi bao nhiêu. Thử hai cách chuyển môn. Từ cú đuổi 15 giây của Alex Yee ở Paris 2024.',
  ogt='Ba môn phối hợp: mười lăm giây ở cây số cuối', ogd='Bơi, đạp, chạy, và môn thứ tư là thay giày.',
  kicker='Thể thao · Trường đua · Cho người mới', h1='Ba môn phối hợp: <em>mười lăm giây</em> ở cây số cuối',
  dek='Làm ba việc liền nhau, đồng hồ không dừng, và người thắng là người biết để dành. Bài này cho bạn thử nấp gió, thử hai cách đổi giày, so quãng đường với thời gian, và xem lại cây số cuối ở Paris.',
  read='Đọc và thử 6–12 phút', stitle='Cây số cuối, khu chuyển môn và ba chặng', ssub='Sức tốn và giờ thay đồ là ước lượng · Dưới: khu chuyển môn và biểu đồ ba chặng',
  tools=row('Xem', b('data-act','yee','▶ Cây số cuối, Paris 2024',cls='hot'))
       +row('Đạp xe', b('data-gio','sau','Nấp sau nhóm',True)+b('data-gio','mot','Một mình'))
       +row('Xuống nước, lên xe', b('data-giay','san','▶ Giày gắn sẵn')+b('data-giay','mang','▶ Ngồi xỏ giày'))
       +row('Ba chặng', b('data-chia','dai','Theo quãng đường',True)+b('data-chia','lau','Theo thời gian')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Ba môn phối hợp cự ly Olympic: bơi 1,5 km, đạp xe 40 km, chạy 10 km, đồng hồ không dừng khi chuyển môn. Bật JavaScript để thử.',
  src='Nguồn: Paris 2024: <a href="https://triathlon.org/news/alex-yee-summons-enormous-comeback-to-win-remarkable-paris-2024-olympic-gold" rel="noopener">World Triathlon</a> · Luật: <a href="https://www.nbcolympics.com/news/triathlon-101-rules" rel="noopener">NBC Olympics</a> · Lịch 2027: <a href="https://triathlon.org/news/world-triathlon-congress-welcomes-new-members-and-presents-the-2027-racing-calendar" rel="noopener">World Triathlon</a> · Việt Nam: <a href="https://en.vietnamplus.vn/33rd-sea-games-duathlon-gold-sets-the-tone-for-vietnam-on-december-18-post334539.vnp" rel="noopener">VietnamPlus</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>, địa điểm: <a href="https://www.cbsnews.com/losangeles/news/la28-summer-olympics-games-venue-plans" rel="noopener">CBS</a>.'),
 trang('nam-mon', back='#san-co', backtxt='← Bãi cỏ',
  title='Năm môn phối hợp hiện đại cho người mới: đấu kiếm, vượt chướng ngại, bơi, chạy và bắn | HLV Sức Khỏe',
  desc='Năm môn phối hợp hiện đại cho người chưa biết gì: năm môn là những môn nào, vì sao bỏ cưỡi ngựa, xuất phát đuổi là gì, vì sao bắn chậm lại nhanh hơn. Thử vượt chướng ngại và bắn bia. Từ tấm vàng của Ahmed Elgendy ở Paris 2024.',
  ogt='Năm môn phối hợp hiện đại: con ngựa cuối cùng', ogd='Đang chạy hết sức thì phải đứng im mà ngắm.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Năm môn phối hợp hiện đại: <em>con ngựa cuối cùng</em>',
  dek='Một môn hơn trăm tuổi vừa phải bỏ ngựa để được ở lại Olympic. Bài này cho bạn đi thử đường chướng ngại mới, bắn năm bia lúc tim còn đập mạnh, và xem người dẫn đầu chạy trước bao nhiêu giây.',
  read='Đọc và thử 6–12 phút', stitle='Đường vượt chướng ngại · nhìn ngang', ssub='Hình chướng ngại và thời gian từng đoạn là giả định · Dưới: xuất phát đuổi và năm bia laser',
  tools=row('Vượt chướng ngại', b('data-vuot','chac','▶ Nắm chắc')+b('data-vuot','voi','▶ Vội'))
       +row('Bắn năm bia', b('data-ban','binh','▶ Bình tĩnh')+b('data-ban','voi2','▶ Bắn vội'))
       +row('Xem', b('data-act','elg','▶ Chạy và bắn, Paris 2024',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Năm môn phối hợp hiện đại: đấu kiếm, vượt chướng ngại, bơi 100 mét, chạy xen bắn súng laser; ai nhiều điểm hơn thì được chạy trước. Bật JavaScript để thử.',
  src='Nguồn: Paris 2024: <a href="https://uipmworld.org/node/195219" rel="noopener">UIPM</a> · Giải thế giới 2026: <a href="https://www.uipmworld.org/node/201852" rel="noopener">UIPM</a> · Thể thức: <a href="https://en.wikipedia.org/wiki/Modern_pentathlon" rel="noopener">Wikipedia</a> · Vượt chướng ngại: <a href="https://www.scmp.com/sport/other-sport/article/3366548/obstacle-racing-set-olympic-games-bow-modern-pentathlon-keeps-times" rel="noopener">SCMP</a> · Đường tới 2028: <a href="https://www.fppm.pt/oficial/MPN_LA28Qualification_System.pdf" rel="noopener">UIPM</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('vuot-rao', back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Chạy vượt rào và 3.000 mét chướng ngại cho người mới: rào cao bao nhiêu, ba bước, hố nước | HLV Sức Khỏe',
  desc='Chạy vượt rào cho người chưa biết gì: rào cao bao nhiêu, đụng đổ có bị loại không, vì sao đúng ba bước, qua hố nước thế nào. Thử lướt sát và bật cao. Từ cú ngược dòng của Geordie Beamish ở Tokyo 2025.',
  ogt='Vượt rào và chướng ngại: từ thứ mười một', ogd='Lướt sát hay bật cao? Mười rào, mỗi rào một chút.',
  kicker='Thể thao · Sân điền kinh · Cho người mới', h1='Vượt rào và chướng ngại: <em>từ thứ mười một</em>',
  dek='Người giỏi không nhảy qua rào, họ chạy qua nó. Bài này cho bạn đặt hai cách qua rào cạnh nhau, đứng trước hố nước, so chiều cao từng loại rào, và xem lại mười mét cuối ở Tokyo.',
  read='Đọc và thử 6–12 phút', stitle='Ba rào liền nhau · nhìn ngang', ssub='Đường bay và giờ qua rào là giả định · Dưới: hố nước và bảng so chiều cao rào',
  tools=row('Qua rào', b('data-qua','sat','▶ Lướt sát')+b('data-qua','cao','▶ Bật cao'))
       +row('Hố nước', b('data-ho','dapra','▶ Đạp lên rào')+b('data-ho','bayqua','▶ Bay thẳng'))
       +row('Cự ly', b('data-cu','r110','Nam 110 m',True)+b('data-cu','r100','Nữ 100 m')+b('data-cu','r400','400 m')+b('data-cu','r3000','Chướng ngại'))
       +row('Xem', b('data-act','beamish','▶ Rào cuối, Tokyo 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Chạy vượt rào: mười rào, đụng đổ không bị loại; nam 110 mét rào cao 106,7 cm, nữ 100 mét rào cao 83,8 cm; chướng ngại 3.000 mét có 28 rào và 7 hố nước. Bật JavaScript để thử.',
  src='Nguồn: Tokyo 2025: <a href="https://www.letsrun.com/news/2025/09/geordie-beamish-goes-from-11th-to-1st-on-last-lap-to-win-gold-in-thrilling-steeplechase-at-2025-worlds/" rel="noopener">LetsRun</a> · Paris 2024: <a href="https://worldathletics.org/competitions/olympic-games/paris24/news/article/paris-2024-olympics-report-women-100m-hurdles" rel="noopener">World Athletics</a> · Kích thước rào: <a href="https://www.scottishathletics.org.uk/wp-content/uploads/2016/04/Track-Hurdle-Steeple-Specs.pdf" rel="noopener">Scottish Athletics</a> · SEA Games 33: <a href="https://news.tuoitre.vn/vietnams-athletics-team-meets-33rd-sea-games-target-10325121717053613.htm" rel="noopener">Tuổi Trẻ</a> · Giải thế giới 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Athletics_Championships" rel="noopener">Wikipedia</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('di-bo', back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Đi bộ thể thao cho người mới: hai điều luật, thẻ đỏ, khu phạt, vì sao lắc hông | HLV Sức Khỏe',
  desc='Đi bộ thể thao cho người chưa biết gì: thế nào là bay khỏi đất, vì sao phải thẳng gối, ba thẻ đỏ thì sao, vì sao hông phải lắc. Thử ba kiểu bước. Từ hai phút phạt của Yamanishi ở Tokyo 2025.',
  ogt='Đi bộ thể thao: hai phút đứng yên', ogd='Đi nhanh hết mức mà không được chạy.',
  kicker='Thể thao · Sân điền kinh · Cho người mới', h1='Đi bộ thể thao: <em>hai phút</em> đứng yên',
  dek='Người ta hay cười cái dáng này, cho tới khi biết họ đi nhanh hơn mình chạy. Bài này cho bạn soi từng bước chân như trọng tài, đếm thẻ đỏ, xoay hông, và đứng cùng người dẫn đầu trong khu phạt.',
  read='Đọc và thử 6–12 phút', stitle='Từng bước chân · nhìn ngang', ssub='Nhịp bước và vị trí trên đường là giả định · Dưới: vòng đua có khu phạt và dấu chân nhìn từ trên',
  tools=row('Kiểu bước', b('data-buoc','dung','Đúng luật',True)+b('data-buoc','bay','Bay khỏi đất')+b('data-buoc','gap','Gập gối'))
       +row('Thẻ đỏ', b('data-the','t1','Một',True)+b('data-the','t2','Hai')+b('data-the','t3','Ba')+b('data-the','t4','Bốn'))
       +row('Hông', b('data-hong','xoay','Xoay',True)+b('data-hong','cung','Giữ cứng'))
       +row('Xem', b('data-act','phat','▶ Hai phút phạt, Tokyo 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đi bộ thể thao: luôn có một chân chạm đất, chân trước phải thẳng gối; ba thẻ đỏ thì vào khu phạt, bốn thẻ bị loại. Bật JavaScript để thử.',
  src='Nguồn: Tokyo 2025: <a href="https://worldathletics.org/competitions/world-athletics-championships/tokyo25/news/report/world-championships-tokyo-25-report-mens-20km-race-walk" rel="noopener">World Athletics</a> · Luật: <a href="https://en.wikipedia.org/wiki/Racewalking" rel="noopener">Wikipedia</a> · Cự ly mới 2026: <a href="https://trackandfieldnews.com/?p=167882" rel="noopener">Track &amp; Field News</a> · Việt Nam: <a href="https://tuoitre.vn/di-bo-20km.html" rel="noopener">Tuổi Trẻ</a> · Giải thế giới 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Athletics_Championships" rel="noopener">Wikipedia</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('muoi-mon', back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Mười môn phối hợp nam và bảy môn phối hợp nữ cho người mới: tính điểm, thứ tự môn, cách xem | HLV Sức Khỏe',
  desc='Mười môn phối hợp và bảy môn phối hợp cho người chưa biết gì: gồm những môn nào, điểm tính ra sao, vì sao môn cuối lại hay nhất. Thử đổi thành tích ra điểm. Từ cú ném lao của Leo Neugebauer ở Tokyo 2025.',
  ogt='Mười môn phối hợp: 20 điểm sau hai ngày', ogd='Không giỏi nhất ở đâu cả, và vì thế vô địch.',
  kicker='Thể thao · Sân điền kinh · Cho người mới', h1='Mười môn phối hợp: <em>20 điểm</em> sau hai ngày',
  dek='Hai ngày, mười môn, một con số. Bài này cho bạn theo từng môn cuộc đuổi điểm giữa Đức và Mỹ, thử xem tập thêm môn nào thì lời, và đứng ở vòng chạy cuối cùng khi chân ai cũng đã cạn.',
  read='Đọc và thử 6–12 phút', stitle='Khoảng cách điểm qua từng môn', ssub='Thành tích và điểm là số thật · Dưới: đổi thành tích ra điểm và đường chạy 1.500 mét',
  tools=row('Mười môn', b('data-xem','duoi','▶ Cuộc đuổi')+b('data-xem','diem','Bảng điểm'))
       +row('Nhỉnh hơn chút', b('data-doi','xa','Nhảy xa',True)+b('data-doi','nhanh','100 m')+b('data-doi','lao','Ném lao')+b('data-doi','ben','1.500 m'))
       +row('Xem', b('data-act','cuoi','▶ 1.500 mét cuối, Tokyo 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Mười môn phối hợp nam: 100 m, nhảy xa, đẩy tạ, nhảy cao, 400 m, 110 m rào, ném đĩa, nhảy sào, ném lao, 1.500 m, trong hai ngày; thành tích đổi ra điểm rồi cộng lại. Bật JavaScript để thử.',
  src='Nguồn: Tokyo 2025: <a href="https://worldathletics.org/competitions/world-athletics-championships/tokyo25/news/report/world-championships-tokyo-25-report-mens-decathlon" rel="noopener">World Athletics</a> · Bảy môn nữ: <a href="https://usatf.org/news/2025/hall-golden-in-heptathlon-for-team-usatf-on-day-8-" rel="noopener">USATF</a> · Công thức điểm: <a href="https://en.wikipedia.org/wiki/Decathlon" rel="noopener">Wikipedia</a> · Nguyễn Linh Na: <a href="https://en.vietnamplus.vn/sea-games-31-linh-na-grabs-gold-for-vietnam-in-women-s-heptathlon/228744.vnp" rel="noopener">SEA Games 31</a>, <a href="https://en.vietnamplus.vn/sea-games-32-gold-medal-rain-for-vietnam-on-may-11-afternoon-post252911.vnp" rel="noopener">SEA Games 32</a> · Giải thế giới 2027: <a href="https://en.wikipedia.org/wiki/2027_World_Athletics_Championships" rel="noopener">Wikipedia</a> · Lịch Olympic 2028: <a href="https://www.nbcsports.com/olympics/news/2028-olympic-schedule-la28-los-angeles" rel="noopener">NBC Sports</a>.'),
 trang('co-vay', pre=SAN, back='#khu-tro-choi', backtxt='← Khu trò chơi',
  title='Cờ vây cho người mới: luật, khí, hai mắt, chơi thử với máy | HLV Sức Khỏe',
  desc='Cờ vây cho người chưa biết gì: luật trong mười dòng, khí là gì, vì sao hai mắt thì sống, đếm đất thế nào. Chơi thử ván 9 × 9 với máy ngay trong trang. Từ nước 78 của Lee Sedol trước AlphaGo.',
  ogt='Cờ vây: nước thứ 78', ogd='Hết chỗ thở thì chết. Chơi thử một ván 9 × 9 với máy.',
  kicker='Thể thao · Khu trò chơi · Cho người mới', h1='Cờ vây: <em>nước thứ 78</em>',
  dek='Bàn trống, hai màu quân, mười dòng luật, và một môn khiến máy tính phải đợi thêm gần hai mươi năm. Bài này cho bạn xem từng luật trên bàn, chơi với máy, và trở lại buổi chiều ở Seoul khi con người thắng được một ván.',
  read='Đọc và thử 6–12 phút', stitle='Bàn cờ 9 × 9', ssub='Bấm lên giao điểm để đặt quân khi vào ván · Máy trong bài chơi ở mức người mới',
  tools=row('Bài học', b('data-bai','khi','Khí',True)+b('data-bai','bat','Bắt quân')+b('data-bai','mat1','Hai mắt')+b('data-bai','mat2','Một mắt')+b('data-bai','cuop','Cướp')+b('data-bai','thang','Bậc thang')+b('data-bai','dat','Đếm đất'))
       +row('Chơi với máy', b('data-van','batmot','▶ Bắt quân trước',cls='hot')+b('data-van','vanday','▶ Ván 9 × 9',cls='hot')+b('data-van','bo','Bỏ lượt'))
       +row('Xem', b('data-act','sedol','▶ Nước 78, Seoul 2016',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Cờ vây: hai người lần lượt đặt quân lên giao điểm; đám quân hết ô trống sát bên thì bị nhấc ra; ai vây được nhiều hơn thì thắng. Bật JavaScript để chơi thử.',
  src='Nguồn: Seoul 2016: <a href="https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol" rel="noopener">Wikipedia</a>, <a href="https://britgo.org/node/5458" rel="noopener">British Go Association</a> · Luật và số người chơi: <a href="https://en.wikipedia.org/wiki/Go_(game)" rel="noopener">Wikipedia</a> · Lee Sedol giải nghệ: <a href="https://thenextweb.com/news/world-champion-go-player-retires-ai-cannot-be-defeated" rel="noopener">TNW</a> · LG Cup 2025: <a href="https://en.wikipedia.org/wiki/29th_LG_Cup_World_Baduk_Championship_final_controversy" rel="noopener">Wikipedia</a> · Giải nghiệp dư thế giới 2026: <a href="https://wagc.go.art.pl/en/2026" rel="noopener">WAGC</a> · Giải quốc gia 2026: <a href="https://baovanhoa.vn/the-thao/khoi-tranh-giai-vo-dich-co-vay-co-vay-tre-quoc-gia-2026-213753.html" rel="noopener">Báo Văn Hóa</a>.'),
 trang('nhay-du', pre=KHOP, back='#nui-bien', backtxt='← Núi và biển',
  title='Nhảy dù cho người mới: rơi nhanh bao nhiêu, có an toàn không, học ở đâu | HLV Sức Khỏe',
  desc='Nhảy dù cho người chưa biết gì: rơi tự do bao lâu, vì sao có hai cái dù, đáp thế nào, nguy hiểm tới mức nào, ở Việt Nam học ở đâu. Thử đổi tư thế và độ cao mở dù. Từ cú nhảy không dù của Luke Aikins.',
  ogt='Nhảy dù: người bước ra không mang dù', ogd='Rơi 195 km/giờ mà không thấy mình đang rơi.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Nhảy dù: <em>người bước ra</em> không mang dù',
  dek='Mười giây đầu tăng tốc, rồi nằm trên gió, rồi im lặng. Bài này cho bạn chọn tư thế, chọn độ cao mở dù, kéo phanh lúc đáp, và xem lại hai phút lạ nhất của môn này.',
  read='Đọc và thử 6–12 phút', stitle='Từ cửa máy bay tới mặt đất', ssub='Thời gian được nén, sức cản là mô hình đơn giản · Dưới: lúc đáp và bốn người xếp hình',
  tools=row('Tư thế', b('data-the','bung','Nằm sấp',True)+b('data-the','lao','Cắm đầu'))
       +row('Mở dù ở', b('data-mo','m1200','1.200 m',True)+b('data-mo','m750','750 m')+b('data-mo','m225','Quên mở'))
       +row('Xem', b('data-act','nhay','▶ Nhảy',cls='hot')+b('data-act','aikins','▶ Aikins không dù, 2016',cls='hot'))
       +row('Kéo phanh', b('data-cham','dung','Đúng lúc',True)+b('data-cham','som','Sớm')+b('data-cham','muon','Muộn'))
       +row('Xếp hình', b('data-xep','sao','Ngôi sao',True)+b('data-xep','nhan','Vòng tròn')+b('data-xep','hang','Hàng ngang')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy dù: rơi sấp khoảng 195 km/giờ, mở dù quanh 1.200 mét, có dù chính, dù phụ và hộp tự mở. Bật JavaScript để thử.',
  src='Nguồn: Luke Aikins: <a href="https://www.npr.org/sections/thetwo-way/2016/07/30/488083554/luke-aikins-becomes-first-person-to-jump-from-a-plane-without-a-parachute" rel="noopener">NPR</a>, <a href="https://www.scientificamerican.com/article/how-a-skydiver-jumped-without-a-parachute-on-purpose-and-lived/" rel="noopener">Scientific American</a> · An toàn: <a href="https://uspa.org/find/faqs/safety" rel="noopener">USPA</a> · Giải thế giới 2026: <a href="https://www.skydiveaz.com/blog/2026-fai-world-skydiving-championships-recap/" rel="noopener">Skydive Arizona</a> · Khóa học trong nước: <a href="https://afamily.vn/toan-bo-trai-nghiem-hoc-nhay-du-4-thang-luyen-tap-nhu-trong-quan-doi-gay-sot-gan-ngay-le-30-4-20250421075317778.chn" rel="noopener">aFamily</a> · Hầm gió 2027: <a href="https://www.jochen-schweizer-arena.de/en/indoor-skydiving-championship-2027/" rel="noopener">Jochen Schweizer Arena</a>.'),
 trang('nhay-day', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Nhảy dây cho người mới: chọn dây, nhảy êm, lịch tập bốn tuần | HLV Sức Khỏe',
  desc='Nhảy dây cho người mới: đo dây thế nào, vì sao nên nhảy thấp, nhảy đơn tới nhảy kép, lịch tập bốn tuần. Thử nhảy cao và nhảy thấp để so lực đáp. Từ 238 lần trong 30 giây của Cen Xiaolin.',
  ogt='Nhảy dây: 238 lần trong 30 giây', ogd='Nhảy thấp mới là nhảy giỏi. So lực đáp ngay trên hình.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Nhảy dây: <em>238 lần</em> trong 30 giây',
  dek='Một sợi dây, một mét vuông, và 60 giây là thở dốc. Bài này cho bạn đo dây, so nhảy cao với nhảy thấp, học ba kiểu nhảy đầu tiên, và đứng cạnh người nhảy nhanh nhất thế giới.',
  read='Đọc và thử 6–12 phút', stitle='Người nhảy và lực đáp', ssub='Nhịp, độ cao và lực là ước lượng · Dưới: lực mỗi lần chạm đất',
  tools=row('Kiểu nhảy', b('data-kieu','don','Nhảy đơn',True)+b('data-kieu','luan','Đổi chân')+b('data-kieu','kep','Nhảy kép'))
       +row('Độ cao', b('data-cao','thap','Nhảy thấp',True)+b('data-cao','cao','Nhảy cao'))
       +row('Chiều dài dây', b('data-day','ngan','Ngắn')+b('data-day','vua','Vừa',True)+b('data-day','dai','Dài'))
       +row('Xem', b('data-act','cen','▶ 238 lần, Kawasaki 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy dây: dây dài tới nách khi giẫm một chân, khuỷu tay sát hông, cổ tay quay, nhảy thấp vài phân, đáp nửa bàn chân trước. Bật JavaScript để thử.',
  src='Nguồn: Kỷ lục: <a href="https://ijru.sport/world-records" rel="noopener">IJRU</a> · Cách đếm: <a href="https://rules.ijru.sport/judging-manual/speed/counting.html" rel="noopener">IJRU</a> · 238 lần: <a href="https://www.freepressjournal.in/viral/238-jumps-in-30-seconds-chinese-man-breaks-world-record-at-2025-world-jump-rope-championship-watch-video" rel="noopener">Free Press Journal</a> · Năng lượng: <a href="https://pubmed.ncbi.nlm.nih.gov/7421480/" rel="noopener">PubMed</a> · Giải thế giới 2027: <a href="https://ijru.sport/2027-world-championships" rel="noopener">IJRU</a>.'),
 trang('rubik', pre=SAN, back='#khu-tro-choi', backtxt='← Khu trò chơi',
  title='Rubik cho người mới: đọc công thức, bốn bước giải, chọn khối, đi thi | HLV Sức Khỏe',
  desc='Rubik cho người chưa từng giải: 26 mẩu chứ không phải 54 ô, đọc R U F, bốn bước giải, mua khối nào, đi thi ra sao. Xoay thử khối ngay trong trang. Từ Thái Minh năm 1982 tới 2,51 giây.',
  ogt='Rubik: từ 22,95 xuống 2,51 giây', ogd='Khối vẫn thế. Chỉ cách nhìn là khác.',
  kicker='Thể thao · Khu trò chơi · Cho người mới', h1='Rubik: từ 22,95 xuống <em>2,51 giây</em>',
  dek='Nhà vô địch thế giới đầu tiên là một cậu học sinh sinh ở Việt Nam. Bài này cho bạn xoay khối, soi từng loại mẩu, đi qua bốn bước giải, và xem đúng ca trộn của kỷ lục 2,51 giây.',
  read='Đọc và thử 6–12 phút', stitle='Khối rubik xoay được', ssub='Bấm để xoay từng mặt · Lời giải kỷ lục trong hình chỉ minh họa thời gian',
  tools=row('Xoay', b('data-xoay','R','R')+b('data-xoay','Rp','R’')+b('data-xoay','U','U')+b('data-xoay','Up','U’')+b('data-xoay','F','F')+b('data-xoay','Fp','F’'))
       +row('Làm', b('data-lam','tron','Trộn')+b('data-lam','tua','Tua ngược')+b('data-lam','sau','▶ R U R’ U’ sáu lần'))
       +row('Soi mẩu', b('data-khoi','nguyen','Cả khối')+b('data-khoi','tam','Tâm')+b('data-khoi','canh','Cạnh')+b('data-khoi','goc','Góc'))
       +row('Bốn bước', b('data-buoc','b1','1. Chữ thập')+b('data-buoc','b2','2. Tầng một')+b('data-buoc','b3','3. Tầng hai')+b('data-buoc','b4','4. Tầng cuối'))
       +row('Xem', b('data-act','kyluc','▶ 2,51 giây, Quảng Châu 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Rubik có 6 tâm, 12 cạnh, 8 góc. Bốn bước cho người mới: chữ thập, tầng một, tầng hai, tầng cuối. Bật JavaScript để xoay thử.',
  src='Nguồn: Kỷ lục 2,51 giây: <a href="https://ruwix.com/blog/rubiks-cube-world-record-2_51-xuanyi-geng/" rel="noopener">Ruwix</a> · Các kỷ lục trước: <a href="https://ruwix.com/the-rubiks-cube/history-of-the-world-record-evolution/" rel="noopener">Ruwix</a> · Thái Minh: <a href="https://en.wikipedia.org/wiki/Minh_Thai" rel="noopener">Wikipedia</a> · Luật thi: <a href="https://en.wikipedia.org/wiki/Speedcubing" rel="noopener">Wikipedia</a> · Bịt mắt: <a href="https://www.guinnessworldrecords.com/world-records/fastest-time-to-solve-a-rubiks-cube-blindfolded" rel="noopener">Guinness</a> · Kỷ lục Việt Nam: <a href="https://www.myhobby.vn/blogs/rubik-speedcubing/ky-luc-rubik-the-gioi-viet-nam-theo-wca" rel="noopener">MyHobby</a>.'),
 trang('yoyo', pre=KHOP, back='#khu-tro-choi', backtxt='← Khu trò chơi',
  title='Yoyo cho người mới: ném, ngủ, ba trò đầu tiên, mua quả nào | HLV Sức Khỏe',
  desc='Yoyo cho người mới: ném thế nào cho ngủ, vì sao quả thi đấu không tự lên, ba trò đầu tiên, mua quả nào, năm nội dung thi. Thử trục liền và bạc đạn. Từ chức vô địch thứ tư liên tiếp của Mir Kim.',
  ogt='Yoyo: ba phút ở Himeji', ogd='Quả yoyo giỏi nhất là quả không chịu lên.',
  kicker='Thể thao · Khu trò chơi · Cho người mới', h1='Yoyo: <em>ba phút</em> ở Himeji',
  dek='Quả yoyo hồi nhỏ xuống rồi lên. Quả của nhà vô địch xuống rồi ở lại. Bài này cho bạn ném thử, so hai loại trục, xem ba trò đầu tiên và năm nội dung thi, rồi trở lại sân khấu ở Nhật.',
  read='Đọc và thử 6–12 phút', stitle='Bàn tay, sợi dây và quả yoyo', ssub='Thời gian ngủ là mức thường gặp · Dưới: hai loại trục và năm nội dung thi',
  tools=row('Ném', b('data-nem','ngu','Ném cho ngủ')+b('data-nem','len','Ném rồi giật lên')+b('data-nem','thu','Bó dây'))
       +row('Trục', b('data-truc','go','Trục liền')+b('data-truc','bi','Bạc đạn',True))
       +row('Trò', b('data-tro','cho','▶ Dắt chó')+b('data-tro','noi','▶ Xích đu em bé')+b('data-tro','vong','▶ Vòng quanh thế giới'))
       +row('Nội dung thi', b('data-nd','a1','1A',True)+b('data-nd','a2','2A')+b('data-nd','a3','3A')+b('data-nd','a4','4A')+b('data-nd','a5','5A'))
       +row('Xem', b('data-act','mir','▶ Mir Kim, Himeji 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Yoyo: ném mạnh và thẳng, để yên tay cho quả ngủ, rồi giật nhẹ cho lên; loại thi đấu phải bó dây mới lên. Bật JavaScript để thử.',
  src='Nguồn: Giải thế giới 2026: <a href="https://forums.yoyoexpert.com/t/world-yoyo-contest-2026-results/451038" rel="noopener">YoYoExpert</a> · Mir Kim: <a href="https://yoyoarchive.org/profiles/mir-kim" rel="noopener">YoYo Archive</a> · Luật chấm: <a href="https://iyyf.org/?p=2081" rel="noopener">IYYF</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Yo-yo" rel="noopener">Wikipedia</a> · Việt Nam 2025: <a href="https://forums.yoyoexpert.com/t/vietnam-national-yo-yo-championship-2025/435570" rel="noopener">YoYoExpert</a> · Giải thế giới 2027: <a href="https://www.netjuggler.net/En/event/317-world-yo-yo-contest-2027-championnat-du-monde-de-yo-yo-a-calgary.html" rel="noopener">NetJuggler</a>.'),
 trang('phi-tieu', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Phi tiêu cho người mới: luật 501, nhắm vào đâu, cách ném | HLV Sức Khỏe',
  desc='Phi tiêu cho người chưa biết gì: luật 501, vòng đôi vòng ba, người mới nên nhắm vào đâu thay vì 20, cách đứng và ném. Ném thử 100 mũi trên hình. Từ ván chín mũi của Michael Smith.',
  ogt='Phi tiêu: hai người, chín mũi', ogd='Người mới đừng nhắm 20. Xem bản đồ chỗ nhắm.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Phi tiêu: hai người, <em>chín mũi</em>',
  dek='Vòng rộng 8 mm, đứng cách 2,37 mét. Bài này cho bạn chọn tay ném, chọn chỗ nhắm, ném một trăm mũi rồi đọc điểm trung bình, và xem lại ván phi tiêu kinh ngạc nhất ở chung kết thế giới 2023.',
  read='Đọc và thử 6–12 phút', stitle='Bảng phi tiêu đúng kích thước', ssub='Độ tản của tay ném là giả định · Bản đồ màu: nhắm vào đâu thì được bao nhiêu điểm',
  tools=row('Tay ném', b('data-tay','moi','Người mới',True)+b('data-tay','kha','Chơi đều')+b('data-tay','gioi','Thi đấu'))
       +row('Nhắm', b('data-nham','t20','Ba lần 20',True)+b('data-nham','t19','Ba lần 19')+b('data-nham','bull','Tâm')+b('data-nham','trai','Góc dưới trái'))
       +row('Ném', b('data-nem','ba','▶ Ba mũi',cls='hot')+b('data-nem','tram','▶ 100 mũi')+b('data-ban','bando','Bản đồ điểm'))
       +row('Kết ván', b('data-ket','k170','170')+b('data-ket','k121','121')+b('data-ket','k32','32'))
       +row('Xem', b('data-act','smith','▶ Ván chín mũi, 2023',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Phi tiêu 501: mỗi người bắt đầu với 501 điểm, mỗi lượt ba mũi, trừ dần về 0, mũi cuối phải trúng vòng đôi hoặc tâm đỏ. Bật JavaScript để ném thử.',
  src='Nguồn: Chung kết 2023: <a href="https://www.si.com/extra-mustard/2023/01/03/world-darts-championship-final-back-and-forth" rel="noopener">Sports Illustrated</a>, <a href="https://www.skysports.com/darts/news/12288/12779247/world-darts-championship-michael-smith-defeats-michael-van-gerwen-to-claim-glory-at-alexandra-palace" rel="noopener">Sky Sports</a> · Kích thước: <a href="https://cits.wa.gov.au/sport-and-recreation/sports-dimensions-guide/darts" rel="noopener">Bang Tây Úc</a> · Chỗ nhắm tốt nhất: <a href="https://www.stat.cmu.edu/~ryantibs/papers/darts-signif.pdf" rel="noopener">Tibshirani và cộng sự</a> · Giải 2026/27: <a href="https://arynews.tv/bigger-crowd-5m-pot-128-contenders-complete-guide-to-the-2027-pdc-world-darts-championship" rel="noopener">ARY News</a> · Lịch 2027: <a href="https://pdpa.co.uk/news/2027-pdc-calendar/" rel="noopener">PDPA</a> · Châu Á 2026: <a href="https://dartsnews.com/pdc/macau-darter-pulls-off-a-stunning-upset-with-world-darts-championship-qualification-paolo-nebrida-wins-asian-championship-and-clinches-a-second-world-darts-championship-berth" rel="noopener">DartsNews</a>.'),
 trang('cheo-kayak-va-sup', pre=KHOP, back='#ben-thuyen', backtxt='← Bến thuyền',
  title='Chèo kayak và SUP cho người mới: giữ thăng bằng, chèo thẳng, đọc gió | HLV Sức Khỏe',
  desc='Chèo kayak và ván đứng SUP cho người mới: chọn loại nào, đứng sao cho khỏi ngã, chèo sao cho thẳng, vì sao gió từ bờ ra là nguy nhất, mang đồ gì. Thử ba hướng gió. Từ chuyến 110 ngày của Aleksander Doba.',
  ogt='Chèo kayak và SUP: đọc gió trước đã', ogd='Chèo ra 10 phút, về mất bao lâu?',
  kicker='Thể thao · Bến thuyền · Cho người mới', h1='Chèo kayak và SUP: <em>đọc gió</em> trước đã',
  dek='Nước sát bờ lặng như gương, đó có khi là cái bẫy. Bài này cho bạn thử đứng, quỳ, ngồi, thử chèo một bên, xem gió đẩy mình đi đâu, và theo một ông cụ 70 tuổi vượt Đại Tây Dương bằng tay.',
  read='Đọc và thử 6–12 phút', stitle='Thăng bằng, hướng đi và gió', ssub='Tốc độ chèo và gió là giả định',
  tools=row('Tư thế', b('data-tu','dung','Đứng ván',True)+b('data-tu','quy','Quỳ')+b('data-tu','ngoi','Ngồi kayak'))
       +row('Mặt nước', b('data-song','lang','Lặng',True)+b('data-song','song','▶ Có sóng'))
       +row('Chèo', b('data-cheo','mot','▶ Một bên')+b('data-cheo','doi','Đổi bên',True)+b('data-cheo','quat','Quạt vòng'))
       +row('Gió', b('data-gio','ra','▶ Từ bờ ra',True)+b('data-gio','vao','▶ Vào bờ')+b('data-gio','khong','▶ Không gió'))
       +row('Xem', b('data-act','doba','▶ Doba, 110 ngày',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Chèo kayak và SUP: chọn nước lặng, mặc áo phao, đi ngược gió trước, không ra khi gió thổi từ bờ ra biển. Bật JavaScript để thử.',
  src='Nguồn: Aleksander Doba: <a href="https://explorersweb.com/aleksander-doba-crosses-the-atlantic-in-his-kayak-for-the-third-time-2017-09-05-28487/" rel="noopener">ExplorersWeb</a>, <a href="https://en.wikipedia.org/wiki/Aleksander_Doba" rel="noopener">Wikipedia</a> · An toàn: <a href="https://rnli.org/safety/choose-your-activity/stand-up-paddle-boarding" rel="noopener">RNLI</a> · Quy định Đà Nẵng: <a href="https://vtv8.vtv.vn/da-nang-siet-quan-ly-cheo-sup-quy-dinh-ro-khung-gio-va-vung-hoat-dong-107260402221527824.htm" rel="noopener">VTV8</a> · Giải Đà Nẵng: <a href="https://tienphong.vn/soi-noi-cuoc-dua-van-cheo-dung-tren-bien-da-nang-post1872191.tpo" rel="noopener">Tiền Phong</a> · Phán quyết 2020: <a href="https://www.sportbusiness.com/news/cas-rules-isa-and-icf-can-organise-sup-events-isa-to-govern-at-olympic-level/" rel="noopener">SportBusiness</a> · Giải 2027: <a href="https://www.totalsup.com/news/san-clemente-california-to-host-the-2027-isa-world-sup-championships/" rel="noopener">ISA</a>, <a href="https://paddleworldwide.com/competitions/2027-marathon-paddle-world-championships" rel="noopener">Paddle Worldwide</a>.'),
 trang('di-bo-hang-ngay', pre=KHOP, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Đi bộ hằng ngày: bao nhiêu bước, nhanh cỡ nào, lịch sáu tuần | HLV Sức Khỏe',
  desc='Đi bộ hằng ngày cho người mới: 7.000 bước đã được phần lớn lợi ích, nhịp 100 bước mỗi phút, ba lỗi dáng đi, lịch sáu tuần. Đổi nhịp và dáng ngay trên hình. Từ cụ Bert 86 tuổi và bốn ngày ở Nijmegen.',
  ogt='Đi bộ hằng ngày: 7.000 bước là đủ', ogd='Nói được cả câu nhưng không hát nổi: đó là đúng nhịp.',
  kicker='Thể thao · Sân điền kinh · Cho người mới', h1='Đi bộ hằng ngày: <em>7.000 bước</em> là đủ',
  dek='Con số 10.000 sinh ra từ tên một cái máy đếm bước. Bài này cho bạn thử ba nhịp đi, so ba mức bước mỗi ngày, sửa ba lỗi dáng, và đi cùng 45.761 người trong bốn ngày ở Hà Lan.',
  read='Đọc và thử 6–12 phút', stitle='Một đoạn phố, đi đúng nhịp thật', ssub='Dưới trái: nguy cơ so với 2.000 bước · Dưới phải: nửa giờ đi được bao nhiêu',
  tools=row('Nhịp', b('data-nhip','dao','Đi dạo')+b('data-nhip','nhanh','Đi nhanh',True)+b('data-nhip','rat','Rất nhanh'))
       +row('Dáng', b('data-dang','dung','Đúng',True)+b('data-dang','cui','Cúi điện thoại')+b('data-dang','sai','Sải quá dài'))
       +row('Mỗi ngày', b('data-ngay','b2','2.000 bước')+b('data-ngay','b7','7.000 bước',True)+b('data-ngay','b10','10.000 bước'))
       +row('Xem', b('data-act','nijmegen','▶ Bốn ngày ở Nijmegen',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đi bộ hằng ngày: khoảng 7.000 bước đã được phần lớn lợi ích; nhịp 100 bước mỗi phút là mức vừa, nói được mà không hát nổi. Bật JavaScript để thử.',
  src='Nguồn: Số bước: <a href="https://www.eurekalert.org/news-releases/1092159" rel="noopener">Lancet Public Health 2025, qua EurekAlert</a> · Nhịp bước: <a href="https://ijbnpa.biomedcentral.com/articles/10.1186/s12966-019-0769-6" rel="noopener">CADENCE-Adults 2019</a> · Gốc của 10.000: <a href="https://www.popsci.com/health/10000-steps-debunk-science/" rel="noopener">Popular Science</a> · Vierdaagse: <a href="https://en.wikipedia.org/wiki/International_Four_Days_Marches_Nijmegen" rel="noopener">Wikipedia</a>, <a href="https://www.4daagse.nl/en/about-the-4days-marches/history" rel="noopener">4daagse.nl</a> · Ngày 2027: <a href="https://www.nijmegenonline.nl/en/four-days-marches-nijmegen/" rel="noopener">Nijmegen Online</a> · Mức 150 phút mỗi tuần: khuyến cáo của WHO.'),
 trang('da-cau', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Đá cầu cho người mới: tâng cầu, luật hai chạm, cú cúp | HLV Sức Khỏe',
  desc='Đá cầu cho người mới: bốn chỗ để tâng, vì sao quả cầu khựng lại giữa trời, luật hai chạm, bốn chạm, cúp và chắn. Thử từng đòn trên sân đúng tỉ lệ. Từ bảy huy chương vàng thế giới của Việt Nam năm 2026.',
  ogt='Đá cầu: bảy vàng ở Hagen', ogd='Trò chơi giờ ra chơi có vua của nó. Và vua là mình.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Đá cầu: <em>bảy vàng</em> ở Hagen',
  dek='Từ vòng tròn sân trường tới tấm lưới. Bài này cho bạn tâng bằng bốn chỗ khác nhau, đếm chạm như trọng tài, so quả cầu với quả bóng, và thử bộ ba cúp, chắn, bỏ nhỏ.',
  read='Đọc và thử 6–12 phút', stitle='Sân đá cầu nhìn ngang', ssub='Lưới nam 1,60 m, đúng tỉ lệ · Dưới: đường bay của cầu và bóng, số chạm',
  tools=row('Tâng bằng', b('data-tang','trong','Má trong',True)+b('data-tang','dui','Đùi')+b('data-tang','mu','Mu bàn chân')+b('data-tang','nguc','Ngực'))
       +row('Luật', b('data-luat','hai','▶ Hai chạm')+b('data-luat','ba','▶ Ba chạm'))
       +row('Trên lưới', b('data-don','cup','▶ Cúp',cls='hot')+b('data-don','chan','▶ Chắn',cls='hot')+b('data-don','nho','▶ Bỏ nhỏ',cls='hot'))
       +row('Xem', b('data-act','so','Cầu và bóng')+b('data-act','hagen','▶ Hagen 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đá cầu: dùng chân, đùi, ngực, đầu, không dùng tay; mỗi người tối đa hai chạm liên tiếp; lưới nam 1,60 m, nữ 1,50 m. Bật JavaScript để thử.',
  src='Nguồn: Giải thế giới 2026: <a href="https://english.vov.vn/en/sports/vietnam-tops-world-shuttlecock-championships-with-seven-gold-medals-post1328971.vov" rel="noopener">VOV</a>, <a href="https://thethao.congan.com.vn/tin-tuc/giai-da-cau-vo-dich-the-gioi-2026-viet-nam-dung-nhat-toan-doan-gianh-7-hcv-1-hcb-1-hcd_197139.html" rel="noopener">Công an TP.HCM</a> · Luật và quả cầu: <a href="https://thethaothientruong.vn/tin-tuc/luat-da-cau.html" rel="noopener">Thể thao Thiên Trường</a>, <a href="https://seasia.co/2026/12/18/badminton-without-rackets-viet-nam-has-been-doing-it-for-centuries" rel="noopener">Seasia</a> · Lịch sử giải: <a href="https://en.wikipedia.org/wiki/Jianzi" rel="noopener">Wikipedia</a>.'),
 trang('bida', pre=SAN, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Bida cho người mới: ba băng, cách đứng, cách nhìn đường bi | HLV Sức Khỏe',
  desc='Bida ba băng cho người chưa biết gì: luật ba dòng, cách đứng và làm cầu tay, nhìn góc bật băng, buổi tập một giờ. Tự đánh trên bàn mô phỏng đúng tỉ lệ. Từ chung kết thế giới toàn Việt Nam 2023.',
  ogt='Bida ba băng: con đường vòng', ogd='Lệch 1,5 độ là mất điểm. Tự đánh thử một cú.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Bida ba băng: <em>con đường vòng</em>',
  dek='Bi của bạn phải đi thăm ba bức tường rồi mới được tới bi thứ hai. Bài này cho bạn ngắm và đánh trên bàn mô phỏng, đếm băng như trọng tài, và xem lại đêm hai người Việt tranh chức vô địch thế giới.',
  read='Đọc và thử 6–12 phút', stitle='Bàn 2,84 × 1,42 mét nhìn từ trên', ssub='Bấm lên bàn để chọn hướng · Dưới: chuỗi băng và bi mà bi chủ đã chạm',
  tools=row('Cú mẫu', b('data-the','truoc','▶ Ba băng trước',True)+b('data-the','sau','▶ Bi trước, băng sau')+b('data-the','thieu','▶ Thiếu băng'))
       +row('Tự đánh', b('data-act','lechtrai','↺ Lệch trái')+b('data-act','lechphai','↻ Lệch phải')+b('data-act','danh','▶ Đánh',cls='hot'))
       +row('Xem', b('data-act','ankara','▶ Ankara 2023',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bida ba băng: bi chủ phải chạm cả hai bi kia, và chạm băng ít nhất ba lần trước khi tới bi thứ hai. Bật JavaScript để tự đánh.',
  src='Nguồn: Chung kết 2023: <a href="https://tv.kozoom.com/en/all-cue-sports/news/what-a-sensational-world-champion-phuong-vinh-bao" rel="noopener">Kozoom</a>, <a href="https://vietnamnews.vn/sports/1594123/the-cue-master-vinh-s-unexpected-path-to-success.html" rel="noopener">Việt Nam News</a>, <a href="https://e.vnexpress.net/news/sports/vietnamese-player-beats-compatriot-wins-world-billiards-championship-in-1st-attempt-4651826.html" rel="noopener">VnExpress</a> · Các đời vô địch: <a href="https://en.wikipedia.org/wiki/UMB_World_Three-cushion_Championship" rel="noopener">Wikipedia</a> · Đồng đội 2026: <a href="https://dtinews.dantri.com.vn/culture-and-sport/vietnam-defeat-hosts-germany-to-win-world-billiards-championship-20260302073119263.htm" rel="noopener">Dân trí</a> · Luật, bàn, bi: <a href="https://en.wikipedia.org/wiki/Three-cushion_billiards" rel="noopener">Wikipedia</a> · Lịch 2027: <a href="https://www.umb-carom.org/calendar" rel="noopener">UMB</a>.'),
 trang('yoga', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Yoga cho người mới: sáu tư thế, cách gập người, cách thở | HLV Sức Khỏe',
  desc='Yoga cho người cứng như gỗ: sáu tư thế tháng đầu, gập người sao cho lưng không phải bù, thở 4 – 6, buổi tập 20 phút. Yoga giúp đau lưng tới đâu theo Cochrane. Xem từng tư thế trên hình.',
  ogt='Yoga: đưa sàn nhà lên gần tay', ogd='Cứng thì kê gạch. Gạch không chấm điểm ai.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Yoga: <em>đưa sàn nhà</em> lên gần tay',
  dek='Một cậu bé ốm yếu ở Mysore lớn lên thành người thầy dạy cả thế giới dùng cục gạch. Bài này cho bạn xem sáu tư thế, so hai cách gập người, thở theo vòng tròn, và đọc bằng chứng cho đúng mức.',
  read='Đọc và thử 6–12 phút', stitle='Tấm thảm nhìn ngang', ssub='Hình giản lược · Dưới: nhịp thở và số người khó chịu khi tập',
  tools=row('Tư thế', b('data-the','nui','Trái núi',True)+b('data-the','cay','Cái cây')+b('data-the','chien','Chiến binh')+b('data-the','cho','Chó úp mặt')+b('data-the','embe','Em bé')+b('data-the','nam','Xác chết'))
       +row('Gập người', b('data-gap','gang','Gắng chạm sàn')+b('data-gap','gach','Có gạch'))
       +row('Thở', b('data-tho','deu','4 – 4',True)+b('data-tho','dai','4 – 6'))
       +row('Bằng chứng', b('data-so','khongtap','So với không tập',True)+b('data-so','tapkhac','So với tập khác'))
       +row('Xem', b('data-act','chao','▶ Chào mặt trời',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Yoga cho người mới: gập từ hông, gối mềm, kê gạch khi cứng, không nín thở, đau nhói thì dừng. Bật JavaScript để xem tư thế.',
  src='Nguồn: Iyengar: <a href="https://en.wikipedia.org/wiki/B._K._S._Iyengar" rel="noopener">Wikipedia</a> · Krishnamacharya: <a href="https://en.wikipedia.org/wiki/Krishnamacharya" rel="noopener">Wikipedia</a> · Đau lưng: <a href="https://www.cochrane.org/evidence/CD010671" rel="noopener">Cochrane 2022</a> · Giải Yogasana thế giới: <a href="https://thebridge.in/yoga/india-102-golds-world-yogasana-championships-2026-56678" rel="noopener">The Bridge</a> · Giải quốc gia: <a href="https://baovephapluat.vn/the-thao-giai-tri/giai-vo-dich-yoga-quoc-gia-lan-viii-dien-ra-tai-nha-trang-khanh-hoa-tu-23-25-10-208644.html" rel="noopener">Bảo vệ pháp luật</a>, <a href="https://vyf.org.vn/cac-giai-dau/" rel="noopener">Liên đoàn Yoga Việt Nam</a>.'),
 trang('cau-may', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Cầu mây cho người mới: ba chạm, cú phát, cú lộn, người chắn | HLV Sức Khỏe',
  desc='Cầu mây cho người chưa biết gì: ba chạm không tay, ba vai trên sân, cú phát bằng chân, cú lộn và người chắn quay lưng. Xem chậm từng pha. Từ hiệp ba chung kết Asiad 2026 của nữ Việt Nam.',
  ogt='Cầu mây: Nagoya, hiệp ba', ogd='Bóng chuyền của đôi chân. Đếm: một, hai, ba, sang.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Cầu mây: Nagoya, <em>hiệp ba</em>',
  dek='Bị dẫn 8 – 13, gỡ lên 14 – 13, rồi vẫn thua hiệp. Bài này cho bạn hiểu môn mà nữ Việt Nam đang giữ vàng châu Á: đếm chạm, xem ba vai, và xem chậm một cú lộn từ lúc rời sàn tới lúc đáp.',
  read='Đọc và thử 6–12 phút', stitle='Sân cầu mây nhìn ngang', ssub='Lưới nữ 1,42 m, đúng tỉ lệ · Dưới: ba vai và điểm ba hiệp ở Nagoya',
  tools=row('Pha bóng', b('data-pha','phat','▶ Phát')+b('data-pha','bacham','▶ Ba chạm')+b('data-pha','lon','▶ Cú lộn',cls='hot')+b('data-pha','chan','▶ Bị chắn')+b('data-pha','bonho','▶ Bỏ nhỏ'))
       +row('Vai', b('data-vai','tekong','Người phát')+b('data-vai','chuyen','Người chuyền')+b('data-vai','cong','Người tấn công'))
       +row('Xem', b('data-act','nagoya','▶ Nagoya 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Cầu mây: mỗi bên tối đa ba chạm, không dùng tay, một người được chạm liên tiếp; lưới nam 1,52 m, nữ 1,42 m. Bật JavaScript để xem.',
  src='Nguồn: Chung kết Asiad 2026: <a href="https://www.vietnamplus.vn/asiad-2026-cau-may-nu-viet-nam-vuot-qua-suc-ep-de-bao-ve-tam-huy-chuong-vang-post1139827.vnp" rel="noopener">VietnamPlus</a>, <a href="https://www.hoilhpn.org.vn/web/guest/tin-chi-tiet/-/chi-tiet/cau-may-nu-viet-nam-gianh-huy-chuong-vang-asiad-2026-sau-tran-thang-nghet-tho-1007901-1.html" rel="noopener">Hội Liên hiệp Phụ nữ Việt Nam</a> · Huy chương: <a href="https://en.wikipedia.org/wiki/Sepak_takraw_at_the_2026_Asian_Games" rel="noopener">Wikipedia</a> · Sân, cầu, lịch sử: <a href="https://en.wikipedia.org/wiki/Sepak_takraw" rel="noopener">Wikipedia</a> · Hiệp 15 điểm: <a href="https://sepaktakraw.one/istaf-law-of-the-game" rel="noopener">ISTAF</a> · Giải thế giới 2027: <a href="https://voi.id/en/sports/579810" rel="noopener">VOI</a> · SEA Games 34: <a href="https://thanhnien.vn/sea-games-34-tai-malaysia-giu-nguyen-43-mon-viet-nam-bi-anh-huong-nang-ne-185261206085459014.htm" rel="noopener">Thanh Niên</a>.'),
 trang('futsal', pre=SAN, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Futsal cho người mới: luật, vòng xoay, lỗi thứ sáu, thủ môn lên | HLV Sức Khỏe',
  desc='Futsal cho người quen bóng đá: đồng hồ dừng, bốn giây, lỗi cộng dồn, quả bóng ít nảy, ba đội hình và vòng xoay, năm đánh bốn. Xem từng tình huống trên sân đúng tỉ lệ. Từ trận Nga – Việt Nam 2021.',
  ogt='Futsal: phút 39 ở Litva', ogd='Khoảng trống không nằm sẵn. Nó được làm ra.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Futsal: <em>phút 39</em> ở Litva',
  dek='Một phút ở đây dài hơn một phút trên sân lớn. Bài này cho bạn xem vòng xoay làm ra khoảng trống, đếm lỗi như trọng tài, thả hai quả bóng để so, và trở lại trận Việt Nam làm á quân thế giới phải nhìn đồng hồ.',
  read='Đọc và thử 6–12 phút', stitle='Sân 40 × 20 mét nhìn từ trên', ssub='Đỏ tấn công sang phải · Dưới: bốn giây, bảng lỗi, hai quả bóng nảy',
  tools=row('Đội hình', b('data-doi','vuong','2-2',True)+b('data-doi','kc','1-2-1')+b('data-doi','hang','4-0'))
       +row('Tình huống', b('data-act','xoay','▶ Vòng xoay',cls='hot')+b('data-act','gk','▶ Năm đánh bốn')+b('data-act','sau','▶ Lỗi thứ sáu')+b('data-act','bongiay','▶ Bốn giây')+b('data-act','nay','Thả bóng'))
       +row('Xem', b('data-act','litva','▶ Nga – Việt Nam 2021',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Futsal: năm người mỗi đội, hai hiệp 20 phút bóng lăn, không việt vị, đặt bóng phải đá trong bốn giây, từ lỗi thứ sáu bị phạt 10 mét không hàng rào. Bật JavaScript để xem.',
  src='Nguồn: Nga – Việt Nam 2021: <a href="http://en.vff.org.vn/lost-2-3-in-the-match-with-the-runner-up-of-the-world-in-round-of-16-vietnam-futsal-team-completes-the-journey-at-fifa-futsal-world-cup-2021/" rel="noopener">VFF</a>, <a href="https://en.wikipedia.org/wiki/2021_FIFA_Futsal_World_Cup" rel="noopener">Wikipedia</a> · Đội tuyển Việt Nam: <a href="https://en.wikipedia.org/wiki/Vietnam_men%27s_national_futsal_team" rel="noopener">Wikipedia</a> · Luật, bóng, lịch sử: <a href="https://en.wikipedia.org/wiki/Futsal" rel="noopener">Wikipedia</a> · Lịch 2027: <a href="https://thethao247.vn/63-lich-thi-dau-futsal-2027-lich-tuyen-viet-nam-hdbank-vdqg-va-vong-loai-chau-a-c1-d451261.html" rel="noopener">Thể thao 247</a>.'),
 trang('karate', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Karate cho người mới: ba mức điểm, senshu, kata đồng đội | HLV Sức Khỏe',
  desc='Karate cho người chưa biết gì: đấm 1 điểm, đá thân 2, đá đầu 3, cú đấm phải dừng cách da bao nhiêu, senshu và 14 giây cuối, kata ba người. Thử từng đòn trên hình. Từ huy chương vàng Asiad 2026.',
  ogt='Karate: ba người, một nhịp', ogd='Đấm hết sức rồi dừng cách da hai phân. Thử xem bạn dừng ở đâu.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Karate: <em>ba người</em>, một nhịp',
  dek='Một nửa môn này là đánh với không khí mà phải thật như có người. Nửa kia là đánh với người mà phải biết dừng. Bài này cho bạn thử ba mức điểm, ba cách dừng tay, và tìm người lệch nhịp trong một bài quyền.',
  read='Đọc và thử 6–12 phút', stitle='Thảm 8 × 8 mét, nhìn ngang', ssub='Dưới trái: bảng điểm · Dưới phải: nắm đấm trước cằm, hoặc nhịp của ba người',
  tools=row('Ra đòn', b('data-don','dam','▶ Đấm · 1')+b('data-don','than','▶ Đá thân · 2')+b('data-don','dau','▶ Đá đầu · 3',cls='hot')+b('data-don','nga','▶ Quét rồi đấm · 3'))
       +row('Dừng tay', b('data-kc','xa','Quá xa')+b('data-kc','vua','Sát da')+b('data-kc','qua','Quá tay'))
       +row('Xem', b('data-act','senshu','▶ Còn 14 giây',cls='hot')+b('data-act','kata','▶ Kata ba người',cls='hot')+b('data-act','lechnhip','▶ Lệch một nhịp')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Karate: đấm 1 điểm, đá thân 2, đá đầu hoặc đánh người đã ngã 3; hơn 8 điểm thì thắng luôn; hòa thì ai ghi điểm trước thắng. Bật JavaScript để thử.',
  src='Nguồn: Kata đồng đội nữ Asiad 2026: <a href="https://nhandan.vn/ba-co-gai-vang-mo-man-asiad-20-post990631.html" rel="noopener">Nhân Dân</a>, <a href="https://vietnamnet.vn/en/vietnam-karate-trio-in-tears-after-winning-asian-games-gold-2557784.html" rel="noopener">VietnamNet</a>, <a href="https://anninhthudo.vn/viet-nam-co-huy-chuong-vang-dau-tien-tai-asiad-2026-post669295.antd" rel="noopener">An ninh Thủ đô</a> · Luật: <a href="https://karateliitto.fi/app/uploads/2024/02/WKF_Kumite_Competition_Rules_2024.pdf" rel="noopener">WKF 2024</a> · Chung kết Tokyo 2020: <a href="https://www.aljazeera.com/sports/2021/8/7/irans-ganjzadeh-wins-karate-olympic-gold-opponent-disqualified" rel="noopener">Al Jazeera</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Karate" rel="noopener">Wikipedia</a> · Lịch 2027: <a href="https://karate.news/en/articles/wkf-2027-calendar-every-date-of-the-karate-season" rel="noopener">Karate News</a>, <a href="https://fr.apanews.net/not-to-be-missed/karate-la-wkf-devoile-son-calendrier-2027/" rel="noopener">APA</a>.'),
 trang('vovinam', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Vovinam cho người mới: đòn kẹp chân, luật, hệ đai | HLV Sức Khỏe',
  desc='Vovinam cho người chưa biết gì: vì sao kẹp chân hạ được người đứng, 21 đòn chân tấn công, luật đối kháng, ý nghĩa màu đai. Xem chậm từng đòn. Từ buổi ra mắt ở Nhà hát Lớn Hà Nội năm 1939.',
  ogt='Vovinam: đôi chân biết bay', ogd='Hai lực ngược chiều, cách nhau một ống chân. Xem chậm sẽ thấy.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Vovinam: <em>đôi chân</em> biết bay',
  dek='Clip kẹp cổ của môn này đi khắp thế giới, và ai cũng hỏi có thật không. Bài này cho bạn xem chậm bốn cách làm đối thủ ngã, thấy hai lực đi ngược chiều nhau, và hiểu cái chào tay đặt lên tim.',
  read='Đọc và thử 6–12 phút', stitle='Hai môn sinh trên thảm', ssub='Dưới trái: hai lực trên ống chân · Dưới phải: hệ đai',
  tools=row('Đòn', b('data-don','thap','▶ Kẹp chân',cls='hot')+b('data-don','co','▶ Kẹp cổ',cls='hot')+b('data-don','quetngang','▶ Quét ngã')+b('data-don','bat','▶ Bắt chân'))
       +row('Lực', b('data-luc','motphia','▶ Chỉ đẩy cổ chân')+b('data-luc','haiphia','▶ Đủ hai lực'))
       +row('Đai', b('data-dai','dai0','Lam')+b('data-dai','dai1','Vàng')+b('data-dai','dai2','Đỏ')+b('data-dai','dai3','Trắng'))
       +row('Xem', b('data-act','chao','▶ Nghiêm lễ')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Vovinam: đòn kẹp chân dùng hai lực ngược chiều, một chân đẩy cổ chân, một chân kéo sau gối; có 21 đòn chân tấn công; đai lam, vàng, đỏ, trắng. Đừng tự thử ở nhà. Bật JavaScript để xem.',
  src='Nguồn: Lịch sử: <a href="https://en.wikipedia.org/wiki/Vovinam" rel="noopener">Wikipedia</a> và tài liệu lịch sử Vovinam của Đại học Duy Tân · Luật: tài liệu luật thi đấu đối kháng Vovinam của Đại học Duy Tân (không ghi năm) · Giải thế giới 2025, 2027: <a href="https://baovanhoa.vn/the-thao/vovinam-viet-nam-bao-ve-thanh-cong-ngoi-dau-giai-the-gioi-2025-179853.html" rel="noopener">Văn Hóa</a> · Giải Paris 2026: <a href="https://www.vietnamplus.vn/vovinam-viet-vo-dao-hoi-tu-tai-paris-danh-dau-30-nam-phat-trien-toan-cau-post1126319.vnp" rel="noopener">VietnamPlus</a> · SEA Games 34: <a href="https://thanhnien.vn/sea-games-34-tai-malaysia-giu-nguyen-43-mon-viet-nam-bi-anh-huong-nang-ne-185261206085459014.htm" rel="noopener">Thanh Niên</a>.'),
 trang('muay-thai', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Muay Thái cho người mới: tám vũ khí, vòng ôm, cách chấm điểm | HLV Sức Khỏe',
  desc='Muay Thái cho người chưa biết gì: đá, đấm, gối, chỏ và tầm của từng đòn, vòng ôm không phải lúc nghỉ, chấm 10–9 hay 10–8, wai kru ba lạy. Thử từng đòn trên hình. Từ ba lần vô địch thế giới của Huỳnh Hà Hữu Hiếu.',
  ogt='Muay Thái: tám điểm chạm', ogd='Lạy ba lạy, rồi dùng cả tay, chân, gối, chỏ.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Muay Thái: <em>tám điểm chạm</em>',
  dek='Quyền Anh có hai vũ khí, môn này có tám, và một vòng ôm mà người mới xem tưởng là đang nghỉ. Bài này cho bạn thử bốn tầm đánh, xem ai giữ được cổ ai, rồi tự chấm một hiệp.',
  read='Đọc và thử 6–12 phút', stitle='Võ đài nhìn ngang', ssub='Dưới trái: tầm của từng vũ khí · Dưới phải: số đòn trúng và điểm hiệp',
  tools=row('Vũ khí', b('data-vk','dam','▶ Đấm')+b('data-vk','da','▶ Đá',cls='hot')+b('data-vk','goi','▶ Gối')+b('data-vk','cho','▶ Chỏ'))
       +row('Trên đài', b('data-act','om','▶ Vòng ôm',cls='hot')+b('data-act','dodon','▶ Đỡ bằng ống chân')+b('data-act','wai','▶ Wai kru'))
       +row('Chấm hiệp', b('data-hiep','hon5','Hơn 5 đòn')+b('data-hiep','hon10','Hơn 10')+b('data-hiep','hon17','Hơn 17'))
       +row('Xem', b('data-act','kualalumpur','▶ Kuala Lumpur 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Muay Thái: đấm, đá, gối, chỏ; nghiệp dư quốc tế ba hiệp ba phút; đòn phải trúng và có lực mới tính; người thắng hiệp được 10 điểm. Bật JavaScript để thử.',
  src='Nguồn: Huỳnh Hà Hữu Hiếu: <a href="https://english.vov.vn/en/sports/huu-hieu-wins-third-ifma-muay-world-title-with-knockout-victory-post1310345.vov" rel="noopener">VOV 2026</a>, <a href="https://en.vietnamplus.vn/muaythai-fighters-win-four-golds-from-world-championships-post320318.vnp" rel="noopener">VietnamPlus 2025</a> · Luật và cách chấm: <a href="https://muaythai.sport/wp-content/uploads/2020/08/IFMA-Rules-and-Regulations-V2.01.pdf" rel="noopener">IFMA V2.01</a> · Lịch sử, wai kru, Olympic: <a href="https://en.wikipedia.org/wiki/Muay_Thai" rel="noopener">Wikipedia</a> · Đại hội quân sự 2027: <a href="https://www.nationthailand.com/news/sport/40052428" rel="noopener">The Nation</a>, <a href="https://www.charlottesgotalot.com/8th-cism-military-world-summer-games" rel="noopener">Charlotte</a>.'),
 trang('jiu-jitsu', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Jiu-jitsu cho người mới: bốn vị trí, cách tính điểm, tap | HLV Sức Khỏe',
  desc='Jiu-jitsu Brazil cho người chưa biết gì: đánh ngã 2 điểm, vượt chân 3, cưỡi ngực và lấy lưng 4, giữ ba giây, lật từ dưới, vỗ tay xin dừng. Đi từng bậc trên hình. Từ trận 57 giây ở Denver năm 1993.',
  ogt='Jiu-jitsu: Denver, 57 giây', ogd='Người nhỏ thắng người to bằng cách nào? Leo từng bậc một.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Jiu-jitsu: Denver, <em>57 giây</em>',
  dek='Hai người ôm nhau lăn dưới sàn, trông như lộn xộn. Thật ra họ đang leo một cái thang bốn bậc. Bài này cho bạn đi từng bậc, đếm ba giây cùng trọng tài, và thấy vì sao nằm dưới chưa phải là thua.',
  read='Đọc và thử 6–12 phút', stitle='Tấm thảm nhìn ngang', ssub='Dưới trái: điểm cộng dồn · Dưới phải: đồng hồ ba giây',
  tools=row('Leo thang', b('data-vt','danhnga','▶ Đánh ngã · 2',cls='hot')+b('data-vt','vuotchan','▶ Vượt chân · 3')+b('data-vt','cuoinguc','▶ Cưỡi ngực · 4')+b('data-vt','saulung','▶ Lấy lưng · 4'))
       +row('Tình huống', b('data-act','thieu','▶ Giữ chưa đủ')+b('data-act','latnguoc','▶ Lật từ dưới · 2',cls='hot')+b('data-act','siet','▶ Siết và vỗ tay'))
       +row('Xem', b('data-act','denver','▶ Denver 1993',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Jiu-jitsu: đánh ngã 2 điểm, vượt chân 3, cưỡi ngực 4, lấy lưng 4, lật 2, phải giữ ba giây; đối thủ vỗ tay là hết trận. Bật JavaScript để xem.',
  src='Nguồn: UFC 1: <a href="https://www.sherdog.com/events/ufc-1-the-beginning-7" rel="noopener">Sherdog</a>, <a href="https://www.ufc.com/news/revisiting-ufc-1" rel="noopener">UFC</a> · Điểm và luật IBJJF: <a href="https://gymdesk.com/blog/jiu-jitsu-point-system" rel="noopener">Gymdesk</a> · Lịch sử, chấn thương: <a href="https://en.wikipedia.org/wiki/Brazilian_jiu-jitsu" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/Mitsuyo_Maeda" rel="noopener">Mitsuyo Maeda</a> · Phùng Thị Huệ: <a href="https://vietnamnews.vn/sports/1785791/phung-thi-hue-targets-asiad-spot-after-double-jujitsu-gold.html" rel="noopener">Việt Nam News</a> · Lịch 2027: <a href="https://ibjjf.com/events/european-ibjjf-jiu-jitsu-championship-2027" rel="noopener">IBJJF</a>, <a href="https://www.elitesports.com/blogs/news/ibjjf-worlds-2027-dates-venue-registration" rel="noopener">Elite Sports</a>.'),
 trang('wushu', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Wushu cho người mới: taolu, sanda, binh khí và cách chấm | HLV Sức Khỏe',
  desc='Wushu cho người chưa biết gì: taolu chấm 5 + 3 + 2, kiếm thương đao côn, cú đáp đứng yên, sanda đấm đá và quật ngã 2 điểm, rơi đài. Xem từng cảnh trên hình. Từ tấm vàng hơn 0,02 điểm của Dương Thúy Vi.',
  ogt='Wushu: hai phần trăm điểm', ogd='19,41 và 19,39. Một bước chân đắt hơn thế nhiều.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Wushu: <em>hai phần trăm</em> điểm',
  dek='Một cái tên, hai môn: múa kiếm một mình, và quật nhau trên đài cao tám mươi phân. Bài này cho bạn chọn binh khí, so hai cú đáp, chấm bốn tình huống sanda, và xem lại buổi chiều ở Incheon.',
  read='Đọc và thử 6–12 phút', stitle='Thảm taolu và lôi đài sanda', ssub='Dưới trái: mười điểm chia ba · Dưới phải: kết quả Incheon 2014',
  tools=row('Binh khí', b('data-vk','kiem','▶ Kiếm',True)+b('data-vk','thuong','▶ Thương')+b('data-vk','dao','▶ Đao')+b('data-vk','con','▶ Côn'))
       +row('Cú đáp', b('data-nhay','dapdung','▶ Đứng yên')+b('data-nhay','dapsai','▶ Lệch một bước'))
       +row('Sanda', b('data-sd','daday','▶ Đá trúng · 1')+b('data-sd','vatnga','▶ Quật ngã · 2',cls='hot')+b('data-sd','cungnga','▶ Cùng ngã')+b('data-sd','roidai','▶ Rơi đài'))
       +row('Xem', b('data-act','incheon','▶ Incheon 2014',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Wushu: taolu chấm 10 điểm gồm động tác 5, thể hiện 3, độ khó 2; sanda ba hiệp hai phút, đấm đá trúng 1 điểm, quật ngã 2 điểm. Bật JavaScript để xem.',
  src='Nguồn: Incheon 2014: <a href="https://en.wikipedia.org/wiki/Wushu_at_the_2014_Asian_Games_%E2%80%93_Women%27s_jianshu_and_qiangshu" rel="noopener">Wikipedia</a> · Asiad 2026: <a href="https://tienphong.vn/duong-thuy-vi-cay-truong-xuan-cua-wushu-viet-nam-post1878899.tpo" rel="noopener">Tiền Phong</a>, <a href="https://vietnamnews.vn/sports/1800524/tam-earns-silver-in-wushu-rowing-esport-teams-claim-bronzes-in-asiad.html" rel="noopener">Việt Nam News</a> · Dakar 2026: <a href="https://vietnamnews.vn/sports/1803566/hoang-wins-wushu-silver-in-youth-olympic-games-2026.html" rel="noopener">Việt Nam News</a> · Luật sanda: <a href="https://wushucanada.com/wp-content/uploads/2023/05/SANDA-RULES-EN-CN-1.pdf" rel="noopener">Wushu Canada</a> · Thang điểm: <a href="https://en.wikipedia.org/wiki/Wushu_(sport)" rel="noopener">Wikipedia</a>, <a href="https://www.fisu.net/app/uploads/2025/06/2026-FISU-Technical-Handbook-Wushu.pdf" rel="noopener">FISU</a> · Giải thế giới 2027: <a href="https://www.iwuf.org/en/news/gjwl/2026/1125/10654.html" rel="noopener">IWUF</a>.'),
 trang('pencak-silat', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Pencak silat cho người mới: luật, 1 – 2 – 3 điểm, bắt chân | HLV Sức Khỏe',
  desc='Pencak silat cho người chưa biết gì: đấm 1, đá 2, đánh ngã 3, gạt được trước thì cộng 1, vì sao cú đá là lời mời, seni là gì. Xem từng đòn trên hình. Từ trận ngã bốn lần rồi vẫn vàng ở Asiad 2018.',
  ogt='Pencak silat: ngã bốn lần ở Jakarta', ogd='Môn võ cho điểm người biết đỡ rồi mới đánh.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Pencak silat: <em>ngã bốn lần</em> ở Jakarta',
  dek='Cứ tới SEA Games là ta có vàng môn này, mà ít người hiểu luật. Bài này cho bạn xem ba mức điểm, điểm cộng khi gạt được trước, pha bắt chân quật ngã, và trận chung kết mà người thắng đã xuống sàn bốn lần.',
  read='Đọc và thử 6–12 phút', stitle='Hai võ sĩ trên thảm', ssub='Dưới trái: điểm của từng pha · Dưới phải: năm trọng tài ở Jakarta',
  tools=row('Đòn', b('data-don','pukulan','▶ Đấm · 1')+b('data-don','tendangan','▶ Đá · 2')+b('data-don','jatuhan','▶ Đánh ngã · 3'))
       +row('Phản đòn', b('data-don','gatdam','▶ Gạt rồi đấm · 1 + 1')+b('data-don','batchan','▶ Bắt chân quật · 1 + 3',cls='hot'))
       +row('Xem', b('data-act','jakarta','▶ Jakarta 2018',cls='hot')+b('data-act','seni','▶ Song luyện')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Pencak silat: ba hiệp hai phút, đánh vào thân, cấm đánh mặt; đấm 1 điểm, đá 2, làm ngã 3, gạt được trước rồi phản công cộng 1. Bật JavaScript để xem.',
  src='Nguồn: Chung kết 2018: <a href="https://doanhnhanplus.vn/bon-lan-bi-quat-nga-nguyen-van-tri-doat-hc-vang-pencak-silat-cho-tuyen-viet-nam-359929.html" rel="noopener">Doanh Nhân Plus</a>, <a href="https://vietnamnews.vn/sports/464803/viet-nam-win-two-golds-in-pencak-silat.html" rel="noopener">Việt Nam News</a> · Điểm: <a href="https://www.activesgcircle.gov.sg/learn/silat/scoring-in-silat" rel="noopener">ActiveSG</a> · Hiệp đấu: <a href="https://www.ums.ac.id/en/porseni-fkptkis/pencak-silat" rel="noopener">UMS</a> · Luật 2022: <a href="https://ppjp.ulm.ac.id/journal/index.php/multilateralpjkr/article/view/15456" rel="noopener">Đại học Lambung Mangkurat</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Pencak_silat" rel="noopener">Wikipedia</a> · Giải 2026: <a href="https://baovanhoa.vn/pencak-silat-viet-nam-gianh-7-hcv-xep-hang-ba-giai-the-gioi-2026.html" rel="noopener">Văn Hóa</a>, <a href="https://www.vietnamplus.vn/viet-nam-bao-ve-thanh-cong-ngoi-vo-dich-giai-pencak-silat-chau-a-2026-post1125724.vnp" rel="noopener">VietnamPlus</a>.'),
 trang('padel', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Padel cho người mới: luật, bóng sau kính, vị trí, điểm sao | HLV Sức Khỏe',
  desc='Padel cho người chưa biết gì: đất trước tường sau, cú lốp, vị trí hai người, điểm vàng và điểm sao 2026. Xem bóng bật kính trên sân đúng tỉ lệ. Từ bức tường của ông Corcuera ở Acapulco.',
  ogt='Padel: bức tường trả bóng', ogd='Bóng qua người chưa phải là hết. Đợi nửa giây.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Padel: <em>bức tường</em> trả bóng',
  dek='Bóng bay qua đầu, đập kính, rồi tự quay về tay bạn. Bài này cho bạn xem bốn pha bóng, xếp hai người trên sân, và hiểu ba cách tính khi hòa 40.',
  read='Đọc và thử 6–12 phút', stitle='Sân 20 mét nhìn ngang', ssub='Kính 3 m, lưới thép 4 m, đúng tỉ lệ · Dưới: vị trí hai người và cách tính điểm',
  tools=row('Pha bóng', b('data-pha','kinh','▶ Bóng bật kính',cls='hot')+b('data-pha','thang','▶ Kính trước đất')+b('data-pha','lop','▶ Lốp')+b('data-pha','dap','▶ Đập ra ngoài'))
       +row('Hai người', b('data-vi','len','Cùng lên',True)+b('data-vi','lui','Cùng lùi')+b('data-vi','lech','Lệch'))
       +row('Hòa 40', b('data-diem','cu','Kiểu cũ')+b('data-diem','vang','Điểm vàng')+b('data-diem','sao','Điểm sao',True)+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Padel: đánh đôi trên sân 20 × 10 mét có kính bao quanh; bóng sang sân bên kia phải chạm đất trước rồi mới được chạm tường. Bật JavaScript để xem.',
  src='Nguồn: Lịch sử: <a href="https://en.wikipedia.org/wiki/Padel_(sport)" rel="noopener">Wikipedia</a>, <a href="https://mexiconewsdaily.com/lifestyle/what-is-padel-the-sport-that-acapulco-gave-the-world" rel="noopener">Mexico News Daily</a> · Điểm sao: <a href="https://www.padelfip.com/2025/12/between-innovation-and-tradition-introducing-the-star-point-the-scoring-system-that-appeals-to-everyone/" rel="noopener">FIP</a> · Asiad 2026: <a href="https://en.wikipedia.org/wiki/Padel_at_the_2026_Asian_Games" rel="noopener">Wikipedia</a> · Vietnam Padel Open: <a href="https://vietnamnews.vn/sports/1781524/international-players-dominate-at-vietnam-padel-open-2026.html" rel="noopener">Việt Nam News</a> · Lịch 2027: <a href="https://www.padelfip.com/2026/12/premier-padel-and-international-padel-federation-accelerate-global-growth-with-landmark-2027-calendar-after-record-breaking-season/" rel="noopener">FIP</a>.'),
 trang('bowling', pre=SAN, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Bowling cho người mới: cách ném, tính điểm, cái túi, vét ky | HLV Sức Khỏe',
  desc='Bowling cho người mới: vì sao đừng ném vào giữa, góc vào 4 – 6 độ, tính strike và spare, hệ 3-6-9. Tự ném trên mô phỏng va chạm mười ky. Từ huy chương vàng SEA Games của Trần Hoàng Khôi, 16 tuổi.',
  ogt='Bowling: mười ky dựng lại', ogd='Đừng nhắm chính giữa. Tự ném thử sẽ thấy.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Bowling: mười ky <em>dựng lại</em>',
  dek='Hạ 9 ky mỗi lượt được 90 điểm, vét thêm một ky được 190. Bài này cho bạn ném vào túi, ném vào giữa, dịch từng phân, và gặp cậu bé bị bắt đánh lại từ đầu.',
  read='Đọc và thử 6–12 phút', stitle='Đường băng 18 mét nhìn từ trên', ssub='Chiều ngang phóng to 4 lần · Dưới: mười ky va chạm thật và bảng điểm',
  tools=row('Ném', b('data-kieu','moc','▶ Móc vào túi',cls='hot')+b('data-kieu','thang','▶ Thẳng vào túi')+b('data-kieu','giua','▶ Trúng giữa'))
       +row('Tự ném', b('data-act','trai','← Lệch trái')+b('data-act','phai','Lệch phải →')+b('data-act','nem','▶ Ném',cls='hot'))
       +row('Bảng điểm', b('data-bang','chin','Luôn sót một')+b('data-bang','spare','Luôn vét được',True)+b('data-bang','strike','Toàn strike'))
       +row('Xem', b('data-act','bangkok','▶ Bangkok 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bowling: mười lượt, mỗi lượt hai quả; strike được 10 cộng hai quả kế tiếp, spare được 10 cộng một quả. Bật JavaScript để ném.',
  src='Nguồn: SEA Games 33: <a href="https://e.vnexpress.net/news/sports/other-sports/thailand-apologizes-to-vietnam-after-sea-games-bowling-replay-controversy-4994580.html" rel="noopener">VnExpress</a> · Giải trẻ châu Á 2026: <a href="https://tdtt.gov.vn/news/id/96304/vietnam-wins-gold-at-the-2026-asian-youth-bowling-championships" rel="noopener">Cục Thể dục thể thao</a> · Đường băng, luật điểm: <a href="https://en.wikipedia.org/wiki/Ten-pin_bowling" rel="noopener">Wikipedia</a> · Góc vào: <a href="https://www.bowlingball.com/BowlVersity/bowling-ball-angle-of-entry" rel="noopener">BowlVersity</a> · Hệ 3-6-9: <a href="https://bowlingball.com/BowlVersity/bowling-3-6-9-spare-system" rel="noopener">BowlVersity</a> · Lịch 2027: <a href="https://abf-online.org/asp/calendar27.asp" rel="noopener">ABF</a>.'),
 trang('breaking', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Breaking cho người mới: bốn phần, nghe nhạc, cách chấm điểm | HLV Sức Khỏe',
  desc='Breaking cho người chưa nhảy bao giờ: toprock, footwork, power, freeze; đếm câu tám nhịp; năm tiêu chí chấm; ba tháng đầu tập gì. Xem người trong hình nhảy theo nhịp. Từ chung kết Asiad 2026 ở Aichi.',
  ogt='Breaking: đứng hình ở nhịp tám', ogd='Cú dừng khó hơn cú xoay. So hai lần dừng xem.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Breaking: đứng hình ở <em>nhịp tám</em>',
  dek='Tập nghìn giờ để ứng biến trong ba mươi giây. Bài này cho bạn xem bốn phần của một lượt nhảy, thấy thế nào là khớp trống và lệch trống, và ngồi vào ghế giám khảo.',
  read='Đọc và thử 6–12 phút', stitle='Vòng tròn và câu tám nhịp', ssub='110 nhịp mỗi phút · Dưới: tám nhịp và bảng chấm',
  tools=row('Bốn phần', b('data-phan','top','Toprock',True)+b('data-phan','foot','Footwork')+b('data-phan','xoay','Xoay')+b('data-phan','dong','Đứng hình'))
       +row('Dừng ở nhịp 8', b('data-nhip','khop','Khớp trống')+b('data-nhip','lech','Lệch trống'))
       +row('Chấm', b('data-act','cham','Tự chấm thử')+b('data-act','aichi','▶ Aichi 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Breaking có bốn phần: toprock, footwork, power move, freeze. Giám khảo so hai người theo kỹ thuật, vốn động tác, độ hoàn thành, tính nhạc, tính độc đáo. Bật JavaScript để xem.',
  src='Nguồn: Asiad 2026: <a href="https://sports.yahoo.co.jp/official/detail/2026100400058-spnaviow" rel="noopener">Ủy ban Olympic Nhật Bản</a> · Paris 2024: <a href="https://en.wikipedia.org/wiki/Breaking_at_the_2024_Summer_Olympics" rel="noopener">Wikipedia</a> · SEA Games 32: <a href="https://vietnamnet.vn/truong-nhom-big-toe-tiet-lo-ve-hcv-sea-games-dau-tien-cua-breaking-2144037.html" rel="noopener">VietNamNet</a> · BC One 2026, 2027: <a href="https://www.redbull.com/int-en/red-bull-bc-one-world-final-toronto-2026-winners-recap" rel="noopener">Red Bull</a>.'),
 trang('parkour', pre=KHOP, back='#nui-bien', backtxt='← Núi và biển',
  title='Parkour cho người mới: đáp đất, nhảy chính xác, vượt tường | HLV Sức Khỏe',
  desc='Parkour cho người mới: đáp êm, lăn vai, nhảy chính xác, bước an toàn qua tường, ba tháng đầu trên mặt đất. So lực của ba kiểu đáp ngay trên hình. Từ Raymond Belle và ngôi trường ở Đà Lạt.',
  ogt='Parkour: con đường từ Đà Lạt', ogd='Nhảy giỏi là đáp xuống không nghe tiếng.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Parkour: con đường từ <em>Đà Lạt</em>',
  dek='Môn của những cú nhảy trên mạng có một nhánh rễ ở Việt Nam. Bài này cho bạn so ba kiểu đáp đất, nhảy vào một gờ hẹp, vượt một bức tường, và biết vì sao người giỏi tập ở chỗ thấp.',
  read='Đọc và thử 6–12 phút', stitle='Một góc công viên nhìn ngang', ssub='Bục cao 1 m · Dưới: lực trung bình và bàn chân',
  tools=row('Đáp đất', b('data-bai','cung','▶ Đáp cứng')+b('data-bai','gap','▶ Gập gối',cls='hot')+b('data-bai','lan','▶ Lăn vai',cls='hot'))
       +row('Đi qua', b('data-bai','nhay','▶ Nhảy chính xác')+b('data-bai','vuot','▶ Bước an toàn')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Parkour: chạm đất bằng nửa trước bàn chân, gập gối, tập ở chỗ thấp, không tập trên mái nhà. Bật JavaScript để xem.',
  src='Nguồn: Raymond Belle và Việt Nam: <a href="https://vietnamnews.vn/sports/749187/parkour-a-global-sport-deeply-rooted-in-viet-nam.html" rel="noopener">Việt Nam News</a> · Lịch sử, kỹ thuật: <a href="https://en.wikipedia.org/wiki/Parkour" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/David_Belle" rel="noopener">David Belle</a> · Vô địch thế giới: <a href="https://en.wikipedia.org/wiki/Parkour_World_Championships" rel="noopener">Wikipedia</a>, <a href="https://parkourearth.org/wc-2026-results" rel="noopener">Parkour Earth 2026</a>.'),
 trang('patin', pre=KHOP, back='#truong-dua', backtxt='← Trường đua',
  title='Patin cho người mới: đứng, đẩy ngang, ba kiểu phanh, ngã đúng | HLV Sức Khỏe',
  desc='Patin cho người lớn và trẻ em mới tập: đứng thấp, đẩy sang ngang, phanh gót, chữ A, chữ T, ngã theo ba điểm, vì sao phải đeo nẹp cổ tay. Từ chung kết Hàng Châu 2023, thua 0,01 giây.',
  ogt='Patin: thua một cái bánh xe', ogd='Học phanh trước khi học nhanh. Và đừng ăn mừng sớm.',
  kicker='Thể thao · Trường đua · Cho người mới', h1='Patin: thua <em>một cái bánh xe</em>',
  dek='Một phần trăm giây dài 12 phân. Bài này cho bạn xem đẩy đúng và đẩy sai, so ba kiểu phanh, tập ngã, rồi trở lại vạch đích Hàng Châu.',
  read='Đọc và thử 6–12 phút', stitle='Con đường ven hồ', ssub='Dưới trái: quãng phanh · Dưới phải: nghiên cứu về đồ bảo hộ',
  tools=row('Đẩy', b('data-day','daydung','Sang ngang',True)+b('data-day','daysai','Ra sau'))
       +row('Phanh', b('data-phanh','got','▶ Phanh gót')+b('data-phanh','chua','▶ Chữ A')+b('data-phanh','chut','▶ Chữ T'))
       +row('An toàn', b('data-act','nga','▶ Ngã đúng')+b('data-act','baoho','Đồ bảo hộ'))
       +row('Xem', b('data-act','hangchau','▶ Hàng Châu 2023',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Patin cho người mới: hạ thấp người, đẩy sang ngang, học phanh gót trước, luôn đeo nẹp cổ tay. Bật JavaScript để xem.',
  src='Nguồn: Hàng Châu 2023: <a href="https://mothership.sg/2023/10/south-korean-roller-skater-celebrate-too-soon-lose-to-taiwan" rel="noopener">Mothership</a> · Đồ bảo hộ: <a href="https://pubmed.ncbi.nlm.nih.gov/8929359/" rel="noopener">Schieber và cộng sự, NEJM 1996</a> · Roller Sports Việt Nam: <a href="https://nhandan.vn/roller-sports-viet-nam-huong-toi-tai-dai-hoi-the-thao-toan-quoc-2026-post968989.html" rel="noopener">Nhân Dân</a> · Asiad 2026: <a href="https://en.wikipedia.org/wiki/Roller_sports_at_the_Asian_Games" rel="noopener">Wikipedia</a> · Berlin 2027: <a href="https://www.visitberlin.de/en/event/generali-berlin-marathon-2027" rel="noopener">visitBerlin</a>.'),
 trang('chay-dia-hinh', pre=KHOP, back='#nui-bien', backtxt='← Núi và biển',
  title='Chạy địa hình cho người mới: lên dốc, xuống dốc, tám tuần tập | HLV Sức Khỏe',
  desc='Chạy địa hình (trail) cho người mới: dốc thì đi bộ, xuống dốc bước ngắn, km quy đổi, mang gì, tám tuần tới giải 10 – 15 km. Xem dáng và năng lượng theo độ dốc. Từ chuyện chị Hà Thị Hậu ở Sa Pa.',
  ogt='Chạy địa hình: dốc thì đi bộ', ogd='Người giỏi cũng đi bộ. Họ chỉ đi giỏi hơn.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Chạy địa hình: dốc thì <em>đi bộ</em>',
  dek='Thiếu hai phân để vào trường thể dục, rồi về nhất trước mọi người ba mươi phút. Bài này cho bạn đổi độ dốc để xem dáng chạy, đọc đường cong năng lượng, và quy một giải núi ra đường bằng.',
  read='Đọc và thử 6–12 phút', stitle='Đường mòn trên núi', ssub='Dưới trái: năng lượng theo độ dốc · Dưới phải: km quy đổi',
  tools=row('Độ dốc', b('data-doc','doclen','Lên dốc',True)+b('data-doc','docbang','Đường bằng')+b('data-doc','docxuong','Xuống dốc'))
       +row('Quy đổi', b('data-giai','g21','21 km Sa Pa')+b('data-giai','g100','100 km Ninh Hải',True)+b('data-giai','gutmb','UTMB'))
       +row('Xem', b('data-act','sapa','▶ Một đường núi',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Chạy địa hình: lên dốc đi bộ, xuống dốc bước ngắn và nhanh, cứ leo 100 mét tính như thêm 1 km. Bật JavaScript để xem.',
  src='Nguồn: Hà Thị Hậu: <a href="https://baolaocai.vn/ha-thi-hau-va-giac-mo-top-1-the-gioi-post384573.html" rel="noopener">Báo Lào Cai</a>, <a href="https://english.vov.vn/en/sports/ha-thi-hau-finishes-third-at-ultra-trail-ninghai-2026-post1350555.vov" rel="noopener">VOV</a> · Năng lượng theo độ dốc: <a href="https://air.unimi.it/handle/2434/14705" rel="noopener">Minetti và cộng sự 2002</a> · Đà Lạt 2027: <a href="https://vietnamnet.vn/en/vietnam-to-host-first-ever-utmb-world-series-race-in-da-lat-2521137.html" rel="noopener">VietNamNet</a> · Sa Pa, Mộc Châu 2027: <a href="https://vietnamtrailseries.com/" rel="noopener">Vietnam Trail Series</a> · UTMB 2027: <a href="https://www.finishers.com/articles/quelles-sont-les-dates-de-l-utmb-2027" rel="noopener">Finishers</a>.'),
 trang('lan', pre=KHOP, back='#nui-bien', backtxt='← Núi và biển',
  title='Lặn cho người mới: bù áp tai, phổi co lại, luật một xuống một canh | HLV Sức Khỏe',
  desc='Lặn cho người mới: snorkeling, bình khí hay lặn tự do; bù áp tai; vì sao không thở dốc và không bao giờ lặn một mình. Xem phổi co lại theo độ sâu. Từ nhịp lặn của hải nữ Jeju bảy mươi tuổi.',
  ogt='Lặn: lên khi vẫn còn dư', ogd='Mười mét đầu lấy đi một nửa. Có người canh rồi hãy xuống.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Lặn: lên khi <em>vẫn còn dư</em>',
  dek='Những bà cụ bảy mươi tuổi lặn mỗi ngày, mỗi lần mười một giây. Bài này cho bạn xuống 30 mét trên hình, nhìn màng nhĩ, thấy cái chuông báo ngộp bị tắt thế nào, và nhớ một luật.',
  read='Đọc và thử 6–12 phút', stitle='Cột nước nhìn ngang', ssub='Dưới trái: màng nhĩ · Dưới phải: oxy và CO₂ (sơ đồ)',
  tools=row('Xuống', b('data-sau','s5','5 m')+b('data-sau','s10','10 m',cls='hot')+b('data-sau','s20','20 m')+b('data-sau','s30','30 m'))
       +row('Tai', b('data-tai','taibu','▶ Có bù',True)+b('data-tai','taikhong','▶ Không bù'))
       +row('Trước khi lặn', b('data-tho','thothuong','▶ Thở thường',True)+b('data-tho','thodoc','▶ Thở dốc'))
       +row('Xem', b('data-act','kem','▶ Một xuống, một canh',cls='hot')+b('data-act','jeju','▶ Hải nữ Jeju',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Lặn: bù áp tai từ mét đầu tiên, không thở dốc, không bao giờ lặn một mình, lên khi vẫn còn dư hơi. Bật JavaScript để xem.',
  src='Nguồn: Hải nữ Jeju: <a href="https://www.sciencenews.org/article/female-divers-underwater-haenyeo-korea" rel="noopener">Science News</a>, <a href="https://ich.unesco.org/en/RL/culture-of-jeju-haenyeo-women-divers-01068" rel="noopener">UNESCO</a> · An toàn: <a href="https://dan.org/alert-diver/article/hypoxia-in-breath-hold-diving/" rel="noopener">DAN</a> · Lặn ở Việt Nam: <a href="https://news.tuoitre.vn/dont-risk-it-for-a-photo-veteran-diver-warns-of-health-safety-risks-as-freediving-takes-off-in-vietnam-103260809170605531.htm" rel="noopener">Tuổi Trẻ News</a> · Kỷ lục: <a href="https://en.wikipedia.org/wiki/Constant_weight_bi-fins" rel="noopener">Wikipedia</a> · Nguyễn Thành Lộc: <a href="https://tdtt.gov.vn/news/id/95889/nguyen-thanh-loc-wins-bronze-at-the-2026-cmas-world-finswimming-championships" rel="noopener">Cục Thể dục thể thao</a> · Lịch CMAS 2027: <a href="https://www.finswimmer.com/the-2026-27-cmas-finswimming-calendar/" rel="noopener">Finswimmer</a>.'),
 trang('keo-co', pre=KHOP, back='#san-co', backtxt='← Bãi cỏ',
  title='Kéo co cho người mới: luật, dáng ngả, nhịp, cách thắng | HLV Sức Khỏe',
  desc='Kéo co cho người mới: ngả người thay vì kéo bằng tay, vì sao đội bám đất tốt hơn thì thắng, giữ rồi mới kéo, tổ chức an toàn. Từ huy chương vàng SEA Games 33 ở Bangkok và kéo co ngồi Long Biên.',
  ogt='Kéo co: sợi dây đứng yên', ogd='Kéo khỏe chưa chắc thắng. Bạn đang thi với mặt đất.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Kéo co: sợi dây <em>đứng yên</em>',
  dek='Luật sư, sinh viên và một bác sĩ trẻ thắng chủ nhà Thái Lan 2 – 1. Bài này cho bạn so ba dáng kéo, nghe tám người thành một nhịp, và hiểu vì sao đứng im lại là lúc tốn sức nhất.',
  read='Đọc và thử 6–12 phút', stitle='Hai đội, một sợi dây', ssub='Dưới trái: giữ được bao nhiêu theo góc ngả · Dưới phải: lực cả đội',
  tools=row('Dáng', b('data-dang','thaplung','▶ Ngả thấp',cls='hot')+b('data-dang','dungthang','▶ Đứng thẳng')+b('data-dang','ngoiloi','▶ Gập rồi ngồi'))
       +row('Nhịp', b('data-nhip','deunhip','▶ Đều nhịp')+b('data-nhip','lechnhip','▶ Lệch nhịp')+b('data-nhip','giu30','▶ Giữ rồi kéo',cls='hot'))
       +row('Xem', b('data-act','bangkok','▶ Bangkok 2025',cls='hot')+b('data-act','keongoi','▶ Kéo co ngồi')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Kéo co: ngả cả người ra sau, lưng thẳng, bước theo nhịp hô, không bao giờ quấn dây vào tay. Bật JavaScript để xem.',
  src='Nguồn: SEA Games 33: <a href="https://thethaovanhoa.vn/keo-co-viet-nam-gat-hai-thanh-cong-o-sea-games-2025-hua-hen-tiem-nang-phat-trien-lon-20251217113446576.htm" rel="noopener">Thể thao &amp; Văn hóa</a>, <a href="https://kenh14.vn/keo-co-viet-nam-dung-do-thai-lan-cuc-khoc-liet-gianh-luon-huy-chuong-vang-sea-games-215251217103030631.chn" rel="noopener">Kênh 14</a> · Luật: <a href="https://tugofwar-twif.org/wp-content/uploads/2025/08/TWIF-Rules-Manual-2025-final-edition-II-1.pdf" rel="noopener">TWIF 2025</a> · Di sản: <a href="https://baovanhoa.vn/van-hoa/nghi-le-va-tro-choi-keo-co-mot-thap-ky-tu-hao-di-san-viet-nam-tren-ban-do-the-gioi-180739.html" rel="noopener">Báo Văn hóa</a> · Olympic 1908: <a href="https://en.wikipedia.org/wiki/Tug_of_war_at_the_1908_Summer_Olympics" rel="noopener">Wikipedia</a> · Giải 2027: <a href="https://tugofwar-twif.org/2026/09/12/2027-twif-world-outdoor-championships-caorle-italy/" rel="noopener">TWIF</a>.'),
 trang('day-gay', pre=KHOP, back='#san-co', backtxt='← Bãi cỏ',
  title='Đẩy gậy cho người mới: luật, thế đứng, bốn đòn, an toàn | HLV Sức Khỏe',
  desc='Đẩy gậy cho người mới: vòng 5 mét, gậy tre 2 mét, thế thấp, đẩy thẳng, nâng, ghìm, mượn sức, lỗi kéo gậy. Xem lực theo thế đứng. Từ cô bé người Mông Sùng Thị Chi ở Lai Châu.',
  ogt='Đẩy gậy: hai người, một cây tre', ogd='Người thấp hơn thường thắng. Xem vì sao.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Đẩy gậy: hai người, <em>một cây tre</em>',
  dek='Cô bé người Mông lần đầu thi toàn quốc, rất lo, rồi lấy huy chương vàng. Bài này cho bạn so thế cao và thế thấp, xem bốn đòn và một lỗi, và nghe người kia thở qua cây gậy.',
  read='Đọc và thử 6–12 phút', stitle='Vòng tròn 5 mét', ssub='Dưới trái: nhìn từ trên · Dưới phải: sức giữ theo thế đứng',
  tools=row('Thế đứng', b('data-the','thapg','▶ Thấp',cls='hot')+b('data-the','caog','▶ Đứng cao'))
       +row('Đòn', b('data-don','daythang','▶ Đẩy thẳng')+b('data-don','nang','▶ Nâng')+b('data-don','ghim','▶ Ghìm')+b('data-don','muonsuc','▶ Mượn sức',cls='hot'))
       +row('Lỗi', b('data-don','keogay','▶ Kéo gậy')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đẩy gậy: hai người cầm chung một cây gậy tre dài 2 mét trong vòng tròn 5 mét, đẩy đối thủ ra ngoài hoặc làm họ ngã là thắng hiệp. Bật JavaScript để xem.',
  src='Nguồn: Luật: <a href="https://luatminhkhue.vn/quyet-dinh-23-2005-qd-ubtdtt-ban-hanh-luat-day-gay--cua-bo-truong--chu-nhiem-uy-ban-the-duc-the-thao.aspx" rel="noopener">Quyết định 23/2005/QĐ-UBTDTT</a> · Sùng Thị Chi: <a href="https://vanhoanghethuat.vn/co-gai-nho-lam-viec-lon-77750561.html" rel="noopener">Tạp chí Văn hóa Nghệ thuật</a> · Đại hội 2026: <a href="https://thethaovanhoa.vn/bac-ninh-nhat-toan-doan-mon-day-gay-tai-dai-hoi-the-thao-toan-quoc-2026-20261210100635367.htm" rel="noopener">Thể thao &amp; Văn hóa</a> · Giải câu lạc bộ 2026: <a href="https://laichau.gov.vn/tin-tuc-su-kien/so-nganh-huyen-thanh-pho/be-mac-giai-vo-dich-cac-cau-lac-bo-day-gay-quoc-gia-nam-2026.html" rel="noopener">Lai Châu</a>.'),
 trang('ban-no', pre=KHOP, back='#san-co', backtxt='← Bãi cỏ',
  title='Bắn nỏ cho người mới: luật, ngắm bù, bóp lẫy, tư thế | HLV Sức Khỏe',
  desc='Bắn nỏ cho người mới: 20 mét, đứng và quỳ, vì sao tên rơi gần một mét, bóp lẫy sao cho êm, cây nỏ tre làm thế nào, giữ an toàn và đúng luật. Từ ông Hà Văn Phong và rổ huy chương ở Phú Thọ.',
  ogt='Bắn nỏ: cái cuống lá ở hai mươi mét', ogd='Ngắm vào tâm là trượt. Thử năm mũi xem.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Bắn nỏ: <em>cái cuống lá</em> ở hai mươi mét',
  dek='Ông cất huy chương trong một cái rổ. Bài này cho bạn ngắm thẳng và ngắm bù, thấy nửa độ đi lạc bao xa, rồi bắn một loạt năm mũi của riêng mình.',
  read='Đọc và thử 6–12 phút', stitle='Trường bắn 20 mét', ssub='Chiều dài vẽ thu ngắn · Dưới: mặt bia và đường tên rơi',
  tools=row('Tư thế', b('data-the','dungban','Đứng',True)+b('data-the','quyban','Quỳ'))
       +row('Ngắm', b('data-ngam','ngamthang','▶ Ngắm thẳng')+b('data-ngam','bucao','▶ Ngắm bù',cls='hot'))
       +row('Lẫy', b('data-coc','em','▶ Bóp êm')+b('data-coc','giatco','▶ Giật lẫy'))
       +row('Bắn', b('data-act','loat','▶ Bắn năm mũi',cls='hot')+b('data-act','cuongla','▶ Cái cuống lá')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bắn nỏ: đứng cách bia 20 mét, hai tư thế đứng và quỳ, ngắm bù vì tên rơi, bóp lẫy thật chậm. Bật JavaScript để bắn thử.',
  src='Nguồn: Hà Văn Phong: <a href="https://cand.vn/Phong-su/Chuyen-ve-vua-no-xu-Muong-Ha-Van-Phong-i384099" rel="noopener">Công an Nhân dân</a> · Tăng Văn Thủy: <a href="https://baolaocai.vn/tang-van-thuy-vua-no-o-dat-yen-thang-post458729.html" rel="noopener">Báo Lào Cai</a> · Giải quốc gia 2026: <a href="https://baovanhoa.vn/the-thao/vdv-lo-thi-bich-ghi-dau-an-voi-98100-diem-tai-giai-ban-no-quoc-gia-258438.html" rel="noopener">Báo Văn hóa</a>, <a href="https://baothainguyen.vn/giai-vo-dich-ban-no-ban-na-quoc-gia-lan-thu-ix-nam-2026-thai-nguyen-gianh-33-huy-chuong-9e4m0j6q" rel="noopener">Báo Thái Nguyên</a> · Thể thức: <a href="https://datafiles.nghean.gov.vn/nan-ubnd/6660/quantritintuc20263/dieu_le_dai_hoi_2026.pdf" rel="noopener">điều lệ một đại hội xã 2026</a> · Pháp luật: <a href="https://luatvietnam.vn/hanh-chinh/luat-quan-ly-su-dung-vu-khi-vat-lieu-no-va-cong-cu-ho-tro-2024-so-42-2024-qh15-360811-d1.html" rel="noopener">Luật 42/2024/QH15</a>.'),
 trang('dua-thuyen-rong', pre=SAN, back='#ben-thuyen', backtxt='← Bến thuyền',
  title='Đua thuyền rồng cho người mới: chỗ ngồi, mái chèo, nhịp, luật | HLV Sức Khỏe',
  desc='Đua thuyền rồng, bơi chải cho người mới: ai ngồi đâu, chôn mái rồi mới kéo, vì sao lệch nhịp mất 13 giây, luật xuất phát, hội làng Việt Nam. Từ 0,256 giây ở Tam Á 2026.',
  ogt='Đua thuyền rồng: chín mươi phân', ogd='Hai mươi mái chèo, một tiếng nước.',
  kicker='Thể thao · Bến thuyền · Cho người mới', h1='Đua thuyền rồng: <em>chín mươi phân</em>',
  dek='Một trăm mét, thua 0,256 giây, chưa bằng một mái chèo. Bài này cho bạn làm cả thuyền lệch nhịp rồi đều lại, cắm mái nông và sâu, và xem hai mũi rồng tới vạch.',
  read='Đọc và thử 6–12 phút', stitle='Thuyền mười hàng chèo', ssub='Dưới trái: lúc mái chèo ở dưới nước · Dưới phải: tốc độ',
  tools=row('Cả thuyền', b('data-deu','deu','Đều',True)+b('data-deu','loan','Lệch',cls='hot'))
       +row('Mái chèo', b('data-mai','cam','Cắm sâu')+b('data-mai','nong','Cắm nông'))
       +row('Nhịp', b('data-spm','n60','Chậm, 55')+b('data-spm','n90','Nhanh, 90'))
       +row('Xem', b('data-act','tama','▶ Tam Á 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đua thuyền rồng: hai mươi người chèo nhìn hàng đầu mà theo, chôn mái chèo trước rồi mới kéo; đầu rồng chạm vạch là về đích. Bật JavaScript để xem.',
  src='Nguồn: Tam Á 2026: <a href="https://oca.asia/news/7194-china-unfazed-by-false-start-to-take-womens-100m-dragon-boat-gold.html" rel="noopener">Hội đồng Olympic châu Á</a> · SEA Games 32: <a href="https://www.vietnamplus.vn/sea-games-32-dua-thuyen-truyen-thong-gay-bat-ngo-lon-sau-20-nam-post862463.vnp" rel="noopener">VietnamPlus</a> · Luật: <a href="https://cdn.paddleworldwide.com/media/2025_icf_competition_rules_dragon_boats_final.pdf" rel="noopener">ICF 2025</a> · Hồ Tây 2026: <a href="https://dantri.com.vn/the-thao/tranh-tai-kich-tinh-giai-dua-thuyen-rong-tren-ho-tay-20261004203416216.htm" rel="noopener">Dân trí</a> · Phục hồi sau ung thư vú: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC134200" rel="noopener">PMC</a> · Lịch 2027: <a href="https://www.dragonboat.sport/news/bulletin-1-18th-idbf-world-dragon-boat-racing-championships-hong-kong-china/" rel="noopener">IDBF</a>, <a href="https://paddleworldwide.com/competitions/2027-dragon-boat-club-crew-world-championships" rel="noopener">ICF</a>.'),
 trang('sumo', pre=KHOP, back='#vo-duong', backtxt='← Võ đường',
  title='Sumo cho người mới: luật, võ đài, bốn cách thắng, thang bậc | HLV Sức Khỏe',
  desc='Sumo cho người mới: hai cách thua, vì sao ném muối, oshidashi, yorikiri, hatakikomi, uwatenage, cân nặng có quyết định không, lịch sáu giải 2027. Từ trận đấu thêm ở Fukuoka 2026.',
  ogt='Sumo: người hạng bảy', ogd='Bốn phút nhìn nhau, bốn giây đánh.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Sumo: <em>người hạng bảy</em>',
  dek='Mười lăm ngày, cùng 13 trận thắng, và một trận đấu thêm với người ở bậc cao nhất. Bài này cho bạn xem bốn cách thắng hay gặp, tính xem nhẹ cân thì phải nhanh hơn bao nhiêu, và hiểu vì sao người thắng không giơ tay.',
  read='Đọc và thử 6–12 phút', stitle='Võ đài 4,55 mét', ssub='Dưới trái: nhìn từ trên · Dưới phải: cân nặng × tốc độ',
  tools=row('Bốn đòn', b('data-don','oshi','▶ Oshidashi')+b('data-don','yori','▶ Yorikiri')+b('data-don','hataki','▶ Hatakikomi')+b('data-don','uwate','▶ Uwatenage',cls='hot'))
       +row('Cân nặng', b('data-can','nang','▶ Nặng gặp vừa')+b('data-can','nhe','▶ Nhẹ gặp vừa')+b('data-can','nhanh','▶ Nhẹ mà nhanh',cls='hot'))
       +row('Xem', b('data-act','tachiai','▶ Cú lao',cls='hot')+b('data-act','fukuoka','▶ Fukuoka 2026')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Sumo: thua khi chỗ nào ngoài bàn chân chạm đất hoặc khi ra khỏi vòng tròn 4,55 mét; không có hạng cân ở giải nhà nghề. Bật JavaScript để xem.',
  src='Nguồn: Kyushu 2026: <a href="https://combatpress.com/2026/11/grand-sumo-2026-kyushu-basho-results-onosato-reigns-supreme/" rel="noopener">Combat Press</a>, <a href="https://sumotours.net/onosato-claims-november-2026-kyushu-basho-title-after-wakamotoharu-playoff/" rel="noopener">Sumo Tours</a> · Luật, võ đài: <a href="https://en.wikipedia.org/wiki/Sumo" rel="noopener">Wikipedia</a> · Lịch 2027: <a href="https://en.japantravel.com/article/2027-grand-sumo-tournaments/70721" rel="noopener">Japan Travel</a>.'),
 trang('kendo', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Kendo cho người mới: bốn chỗ được đánh, một điểm, zanshin | HLV Sức Khỏe',
  desc='Kendo cho người mới: men, kote, do, tsuki, năm điều kiện của một điểm, vì sao ăn mừng thì mất điểm, shinai và bộ giáp, bắt đầu ở đâu. Từ giải vô địch quốc gia đầu tiên ở Tam Chúc.',
  ogt='Kendo: đánh trúng chưa phải là xong', ogd='Ba trọng tài phất cờ. Bạn giơ tay ăn mừng. Mất điểm.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Kendo: đánh trúng <em>chưa phải là xong</em>',
  dek='Từ một lớp cho trẻ em Nhật ở Hà Nội thành 23 câu lạc bộ. Bài này cho bạn đánh bốn đòn, đếm đủ năm điều kiện của một điểm, và thấy điểm bay mất vì hai giây cuối.',
  read='Đọc và thử 6–12 phút', stitle='Hai kiếm sĩ, ba lá cờ', ssub='Dưới trái: năm điều kiện · Dưới phải: trọng tài',
  tools=row('Đánh', b('data-don','men','▶ Men',cls='hot')+b('data-don','kote','▶ Kote')+b('data-don','do','▶ Do')+b('data-don','tsuki','▶ Tsuki'))
       +row('Sau khi trúng', b('data-tam','dudu','▶ Đủ')+b('data-tam','thieutam','▶ Quay lưng đi')+b('data-tam','anmung','▶ Ăn mừng',cls='hot'))
       +row('Nhịp', b('data-act','debana','▶ Đánh chặn đầu')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Kendo: đánh vào đầu, cổ tay, thân bên hoặc đâm cổ bằng kiếm tre; hai điểm là thắng; sau cú đánh phải còn giữ thế. Bật JavaScript để xem.',
  src='Nguồn: Luật: <a href="https://www.kendo-fik.org/" rel="noopener">Liên đoàn Kendo Quốc tế</a>, <a href="https://kenshi247.net/site/edinburghkendo/print/shiai.html" rel="noopener">Edinburgh Kendo</a> · Việt Nam: <a href="https://vtv.vn/the-thao/lan-dau-tien-to-chuc-giai-kendo-vo-dich-quoc-gia-101251115031513037.htm" rel="noopener">VTV</a>, <a href="https://vothuat.vn/vo-thuat-cuoc-song/vai-net-ve-phong-trao-kendo-tai-viet-nam.html" rel="noopener">vothuat.vn</a> · Giải thế giới: <a href="https://en.wikipedia.org/wiki/World_Kendo_Championship" rel="noopener">Wikipedia</a>.'),
 trang('aikido', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Aikido cho người mới: irimi, tenkan, cách ngã, có thực chiến không | HLV Sức Khỏe',
  desc='Aikido cho người mới: vì sao đổi hướng rẻ hơn chặn, irimi, tenkan, ikkyo, kotegaeshi, học ngã, có dùng để tự vệ được không, tìm võ đường ở Việt Nam. Từ chuyện ông Ueshiba.',
  ogt='Aikido: đổi hướng thay vì chặn', ogd='Lệch 20 độ chỉ tốn một phần ba sức.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Aikido: <em>đổi hướng</em> thay vì chặn',
  dek='Người lập ra môn này từng trượt khám tuyển quân vì thấp hơn một phân. Bài này cho bạn chặn thẳng rồi bước vào, so hai cột sức, xem cách ngã cho êm, và trả lời thật câu hỏi có đánh nhau được không.',
  read='Đọc và thử 6–12 phút', stitle='Hai người, không ai thua', ssub='Dưới trái: nhìn từ trên · Dưới phải: sức phải bỏ ra',
  tools=row('Khi họ lao tới', b('data-buoc','chan','▶ Chặn thẳng')+b('data-buoc','irimi','▶ Bước vào',cls='hot')+b('data-buoc','tenkan','▶ Xoay',cls='hot'))
       +row('Hai đòn', b('data-don','ikkyo','▶ Ikkyo')+b('data-don','kotegaeshi','▶ Kotegaeshi'))
       +row('Ngã', b('data-nga','ngatruoc','▶ Lăn tròn')+b('data-nga','ngacung','▶ Ngã cứng')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Aikido: không thi đấu; bước chéo vào hoặc xoay theo người tấn công thay vì chặn lại; học ngã trước khi học ném. Bật JavaScript để xem.',
  src='Nguồn: Ueshiba: <a href="https://www.aikikai.or.jp/eng/aikido/history/" rel="noopener">Aikikai</a>, <a href="https://en.wikipedia.org/wiki/Morihei_Ueshiba" rel="noopener">Wikipedia</a> · Việt Nam: <a href="https://www.aikidotenshinkaivietnam.com/2022/10/tuong-nho-giao-su-ang-thong-tri-vi-sang.html" rel="noopener">Aikido Tenshinkai Việt Nam</a>, <a href="https://tuoitre.vn/dai-hoi-lien-doan-aikido-tp-hcm-tien-toi-thanh-lap-lien-doan-aikido-viet-nam-2025113009233011.htm" rel="noopener">Tuổi Trẻ</a>.'),
 trang('kabaddi', pre=SAN, back='#vo-duong', backtxt='← Võ đường',
  title='Kabaddi cho người mới: luật, vạch bonus, super tackle, all out | HLV Sức Khỏe',
  desc='Kabaddi cho người mới: chạm rồi về, một hơi 30 giây, vạch baulk và bonus, super tackle, all out, chơi thử an toàn ở bãi cỏ. Từ chung kết Asiad 2026 Ấn Độ – Iran.',
  ogt='Kabaddi: một hơi, đi rồi về', ogd='Bảy người chờ một người.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Kabaddi: <em>một hơi</em>, đi rồi về',
  dek='Một mình bước sang sân bảy người, miệng không ngừng hô, và phải về được. Bài này cho bạn theo từng lượt: chạm, lấy điểm thưởng, hết hơi, bị bắt, và lúc chung kết Asiad đứng ở 20 – 20.',
  read='Đọc và thử 6–12 phút', stitle='Sân 13 × 10 mét', ssub='Dưới trái: hơi thở và đồng hồ · Dưới phải: điểm',
  tools=row('Người đi', b('data-raid','cham','▶ Chạm rồi về',cls='hot')+b('data-raid','bonus','▶ Điểm thưởng')+b('data-raid','hethoi','▶ Hết hơi')+b('data-raid','allout','▶ All out'))
       +row('Người chờ', b('data-thu','batduoc','▶ Khép chuỗi',cls='hot')+b('data-thu','supertackle','▶ Super tackle'))
       +row('Xem', b('data-act','aichi','▶ Asiad 2026')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Kabaddi: một người sang sân đối phương trong một hơi, chạm người rồi về vạch giữa để ghi điểm; bảy người bên kia tìm cách giữ lại. Bật JavaScript để xem.',
  src='Nguồn: Asiad 2026: <a href="https://www.outlookindia.com/sports/others/india-vs-iran-asian-games-2026-mens-kabaddi-final-indian-team-gold-medal-match-report" rel="noopener">Outlook India</a>, <a href="https://en.wikipedia.org/wiki/Kabaddi_at_the_2026_Asian_Games" rel="noopener">Wikipedia</a> · Luật: <a href="https://en.wikipedia.org/wiki/Kabaddi" rel="noopener">Wikipedia</a> · SEA Games 33: <a href="https://bongdaplus.vn/sea-games/gioi-thieu-mon-kabaddi-sea-games-33-4854882511.html" rel="noopener">Bongdaplus</a> · Pro Kabaddi 13: <a href="https://khelnow.com/kabaddi/pkl-13-not-in-2026-likely-june-july-2027" rel="noopener">Khel Now</a>.'),
 trang('teqball', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Teqball cho người mới: luật ba chạm, bàn cong, giao bóng, đánh đôi | HLV Sức Khỏe',
  desc='Teqball cho người mới: vì sao bàn phải cong, luật ba chạm, không lặp chỗ, giao bóng, đánh đôi, tập ở Việt Nam. Từ tấm huy chương đầu tiên của đoàn Việt Nam ở Asiad 2026.',
  ogt='Teqball: người bẻ cong cái bàn', ogd='Ba lần chạm, không dùng tay, không lặp chỗ.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Teqball: người <em>bẻ cong</em> cái bàn',
  dek='Tấm huy chương đầu tiên của Việt Nam ở Asiad 2026 tới từ một môn mới mười hai tuổi. Bài này cho bạn thả bóng xuống bàn phẳng rồi bàn cong, đếm ba chạm, và xem một lỗi mà ai tâng bóng giỏi cũng mắc.',
  read='Đọc và thử 6–12 phút', stitle='Cái bàn cong 3 mét', ssub='Dưới trái: góc nảy · Dưới phải: số lần chạm',
  tools=row('Mặt bàn', b('data-ban','phang','▶ Bàn phẳng')+b('data-ban','cong','▶ Bàn cong',cls='hot')+b('data-ban','satluoi','▶ Sát lưới'))
       +row('Chạm bóng', b('data-cham','bacham','▶ Ba chạm',cls='hot')+b('data-cham','haidui','▶ Lặp chỗ')+b('data-cham','danhdoi','▶ Đánh đôi'))
       +row('Xem', b('data-act','giaobong','▶ Giao bóng')+b('data-act','dap','▶ Cú đập')+b('data-act','asiad','▶ Asiad 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Teqball: đá bóng qua bàn cong, tối đa ba chạm, không dùng tay, không chạm hai lần liền bằng cùng một chỗ; ván 12 điểm. Bật JavaScript để xem.',
  src='Nguồn: Asiad 2026: <a href="https://e.vnexpress.net/news/sports/teqball-players-secure-first-medal-for-vietnam-at-2026-asian-games-5122504.html" rel="noopener">VnExpress</a>, <a href="https://thanhnien.vn/hanh-trinh-ky-dieu-cua-gia-nghi-minh-tan-va-tam-hcd-asiad-quy-nhu-vang-vui-qua-hanh-phuc-qua-185260920101733423.htm" rel="noopener">Thanh Niên</a>, <a href="https://tuoitre.vn/teqball-dong-nam-a-thong-tri-tai-asiad-vi-sao-100260920192234094.htm" rel="noopener">Tuổi Trẻ</a> · Luật: <a href="https://www.fiteq.org/about-us/teqball/rules-of-the-game" rel="noopener">FITEQ</a> · Bàn, lịch sử: <a href="https://en.wikipedia.org/wiki/Teqball" rel="noopener">Wikipedia</a>.'),
 trang('netball', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Netball cho người mới: bảy vị trí, luật ba giây, ném không bảng | HLV Sức Khỏe',
  desc='Netball cho người mới: bảy vị trí và ô của từng người, luật ba giây, bước chân, 90 phân, ném vào vành không bảng, khác bóng rổ ở đâu. Từ chung kết Glasgow 2026 và World Cup Sydney 2027.',
  ogt='Netball: mỗi người một ô', ogd='Sinh ra từ một lần đọc nhầm bản vẽ.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Netball: <em>mỗi người một ô</em>',
  dek='Giống bóng rổ mà không bảng, không dẫn bóng, và không ai được ra khỏi ô của mình. Bài này cho bạn xem ô của bảy vị trí, thử ba lỗi hay gặp, và so cú ném vòng cao với vòng thấp.',
  read='Đọc và thử 6–12 phút', stitle='Sân 30,5 × 15,25 mét', ssub='Dưới trái: bóng tới vành · Dưới phải: đồng hồ ba giây',
  tools=row('Vị trí', b('data-vt','gs','GS')+b('data-vt','ga','GA')+b('data-vt','wa','WA')+b('data-vt','c-giua','C',cls='hot')+b('data-vt','wd','WD')+b('data-vt','gd','GD')+b('data-vt','gk','GK'))
       +row('Lỗi', b('data-loi','bagiay','▶ Ba giây')+b('data-loi','motbuoc','▶ Bước chân')+b('data-loi','chinmuoi','▶ 90 phân'))
       +row('Ném', b('data-nem','vongcao','▶ Vòng cao',cls='hot')+b('data-nem','vongthap','▶ Vòng thấp'))
       +row('Xem', b('data-act','chuyen','▶ Lên bóng',cls='hot')+b('data-act','glasgow','▶ Glasgow 2026')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Netball: bảy người, mỗi người một ô trên sân; giữ bóng tối đa ba giây, không chạy khi cầm bóng, đứng cách 90 phân; ném vào vành không có bảng. Bật JavaScript để xem.',
  src='Nguồn: Glasgow 2026: <a href="https://www.silverferns.co.nz/silver-ferns/news/latest-news/glasgow-gold-for-nz-netball-team.html" rel="noopener">Silver Ferns</a> · Luật, lịch sử: <a href="https://en.wikipedia.org/wiki/Netball" rel="noopener">Wikipedia</a> · World Cup 2027: <a href="https://netball.sport/event/netball-world-cup-sydney-2027/" rel="noopener">World Netball</a>, <a href="https://en.wikipedia.org/wiki/2027_Netball_World_Cup" rel="noopener">Wikipedia</a>.'),
 trang('floorball', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Floorball cho người mới: luật, gậy, sút, bật thành, thủ môn | HLV Sức Khỏe',
  desc='Floorball cho người mới: gậy dưới đầu gối, bóng 23 gram, sút vẩy, chuyền ngang, bật thành, năm đánh bốn, vì sao thủ môn không cầm gậy. Từ chung kết thế giới Tampere tháng 12/2026.',
  ogt='Floorball: quả bóng 23 gram', ogd='Thủ môn có 0,07 giây. Và không có gậy.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Floorball: quả bóng <em>23 gram</em>',
  dek='Khúc côn cầu trong nhà bằng gậy nhựa, và một đội vừa vô địch thế giới lần đầu sau 22 năm đuổi theo. Bài này cho bạn sút, bật thành, đánh hơn người, và tính xem thủ môn có bao nhiêu thời gian.',
  read='Đọc và thử 6–12 phút', stitle='Sân 40 × 20 mét', ssub='Dưới trái: độ cao của gậy · Dưới phải: bóng bay tới gôn',
  tools=row('Với bóng', b('data-bong','sut','▶ Sút',cls='hot')+b('data-bong','chuyen','▶ Chuyền ngang')+b('data-bong','thanhsan','▶ Bật thành'))
       +row('Luật', b('data-luat','gaycao','▶ Gậy cao')+b('data-luat','thieunguoi','▶ Năm đánh bốn'))
       +row('Xem', b('data-act','phanxa','▶ Phản xạ',cls='hot')+b('data-act','tampere','▶ Tampere 2026')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Floorball: năm người và một thủ môn không gậy mỗi đội, gậy giữ dưới đầu gối, bóng nhựa thủng lỗ, bật thành được. Bật JavaScript để xem.',
  src='Nguồn: Tampere 2026: <a href="https://floorball.sport/czechia-are-new-world-floorball-champions-for-the-first-time-ever/" rel="noopener">IFF</a>, <a href="https://www.flashscore.com.au/news/czech-republic-stun-sweden-with-late-winner-to-take-maiden-world-floorball-title/r76DeEnJ/" rel="noopener">Flashscore</a> · Luật: <a href="https://en.wikipedia.org/wiki/Floorball" rel="noopener">Wikipedia</a> · Việt Nam: <a href="https://bongdaplus.vn/sea-games/gioi-thieu-mon-floorball-tai-sea-games-2023-3976032304.html" rel="noopener">Bongdaplus</a>.'),
 trang('ultimate', pre=SAN, back='#san-co', backtxt='← Bãi cỏ',
  title='Ultimate cho người mới: ném đĩa, luật, hàng dọc, tự xử lỗi | HLV Sức Khỏe',
  desc='Ultimate, ném đĩa đồng đội cho người mới: trái tay, búng, nghiêng đĩa để cong, đếm mười, hàng dọc, tự xử lỗi không trọng tài, chỗ chơi ở Việt Nam. Từ điểm cuối 13 – 12 ở World Games 2025.',
  ogt='Ultimate: môn đấu không trọng tài', ogd='Mười hai đều. Không ai thổi còi.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Ultimate: môn đấu <em>không trọng tài</em>',
  dek='Chung kết một đại hội thế giới, tỉ số 12 – 12, và có lỗi thì hai người tự nói chuyện với nhau. Bài này cho bạn ném năm kiểu đĩa, đếm tới mười, và nghe một cuộc cãi nhau lịch sự.',
  read='Đọc và thử 6–12 phút', stitle='Sân 100 × 37 mét', ssub='Dưới trái: đĩa nghiêng · Dưới phải: số đếm',
  tools=row('Ném', b('data-nem','traitay','▶ Trái tay',cls='hot')+b('data-nem','bung','▶ Búng')+b('data-nem','congtrai','▶ Nghiêng trái')+b('data-nem','congphai','▶ Nghiêng phải')+b('data-nem','dai','▶ Ném dài'))
       +row('Chơi', b('data-chien','hangdoc','▶ Hàng dọc')+b('data-chien','demmuoi','▶ Đếm mười')+b('data-chien','roi','▶ Đĩa rơi'))
       +row('Xem', b('data-act','tuxu','▶ Tự xử lỗi',cls='hot')+b('data-act','thanhdo','▶ Thành Đô 2025')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Ultimate: bảy người mỗi đội ném đĩa cho nhau, cầm đĩa không được chạy, bắt được trong vùng cuối sân là một điểm, không có trọng tài. Bật JavaScript để xem.',
  src='Nguồn: World Games 2025: <a href="https://wfdf.sport/2025/08/team-usa-wins-ultimate-gold-medal-in-thrilling-final-at-the-world-games-2025-chengdu/" rel="noopener">WFDF</a>, <a href="https://www.theworldgames.org/news/Six-Months-On-Remembering-USA-s-dramatic-gold-medal-run-at-TWG-2025-2782" rel="noopener">The World Games</a> · Luật: <a href="https://en.wikipedia.org/wiki/Ultimate_(sport)" rel="noopener">Wikipedia</a> · TP.HCM 2026: <a href="https://plo.vn/hon-200-vdv-tu-5-quoc-gia-tranh-tai-o-giai-nem-dia-lon-nhat-nam-post911699.html" rel="noopener">Pháp Luật TP.HCM</a> · Giải 2027: <a href="https://wfdf.sport/2026/10/wfdf-confirms-venue-change-for-2027-world-under-24-ultimate-championships/" rel="noopener">WFDF</a>.'),
 trang('chay-dinh-huong', pre=SAN, back='#nui-bien', backtxt='← Núi và biển',
  title='Chạy định hướng cho người mới: đọc bản đồ, xoay bản đồ, chọn đường, không lạc | HLV Sức Khỏe',
  desc='Chạy định hướng (orienteering) cho người mới: đọc màu bản đồ, xoay bản đồ, chọn đường nhanh, điểm tựa, lạc thì làm gì, tự tổ chức trong công viên. Từ chung kết Kuopio 2025 cách nhau chín giây.',
  ogt='Chạy định hướng: một tờ giấy và khu rừng', ogd='Thắng bằng chân. Thua bằng đầu.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Chạy định hướng: <em>một tờ giấy</em> và khu rừng',
  dek='Sau một tiếng rưỡi trong rừng, hai người giỏi nhất thế giới cách nhau chín giây, vì một lần đi nhầm. Bài này cho bạn thử ba con đường giữa hai lá cờ, xoay bản đồ theo hướng chạy, và học cách lạc cho đàng hoàng.',
  read='Đọc và thử 6–12 phút', stitle='Từ trạm 1 sang trạm 2', ssub='Dưới trái: bản đồ trên tay · Dưới phải: thời gian từng đường',
  tools=row('Đường đi', b('data-duong','thang','▶ Trèo thẳng')+b('data-duong','theosuoi','▶ Men suối')+b('data-duong','vongmon','▶ Vòng lối mòn',cls='hot'))
       +row('Kỹ năng', b('data-ky','docmau','▶ Đọc màu',cls='hot')+b('data-ky','xoay','▶ Xoay bản đồ',cls='hot')+b('data-ky','diemtan','▶ Điểm tựa')+b('data-ky','laclai','▶ Lạc'))
       +row('Xem', b('data-act','kuopio','▶ Kuopio 2025')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Chạy định hướng: nhận bản đồ lúc xuất phát, tìm đủ các trạm có cờ trắng cam đúng thứ tự, tự chọn đường, nhanh nhất thì thắng. Bật JavaScript để xem.',
  src='Nguồn: Kuopio 2025: <a href="https://woc2025.fi/" rel="noopener">WOC 2025</a>, <a href="https://orienteering.sport/" rel="noopener">Liên đoàn Định hướng Quốc tế</a> · Luật, lịch sử: <a href="https://en.wikipedia.org/wiki/Orienteering" rel="noopener">Wikipedia</a> · Bản đồ: <a href="https://en.wikipedia.org/wiki/Orienteering_map" rel="noopener">Wikipedia</a> · Giải 2027: <a href="https://en.wikipedia.org/wiki/World_Orienteering_Championships" rel="noopener">Wikipedia</a> · Nghiên cứu ở Việt Nam: <a href="https://vjol.info.vn/index.php/tctbgd/article/view/124950" rel="noopener">Tạp chí Thiết bị Giáo dục</a>.'),
 trang('vat-tay', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Vật tay cho người mới: luật, toproll, hook, press, tư thế tránh gãy tay | HLV Sức Khỏe',
  desc='Vật tay cho người mới: tư thế tránh gãy xương cánh tay, luật khuỷu và đệm, toproll, hook, press, buộc dây khi tuột, câu lạc bộ và giải ở Việt Nam. Từ hành trình tám năm của Nguyễn Tiến Đạt.',
  ogt='Vật tay: ván cờ trong lòng bàn tay', ogd='Học tư thế gãy tay trước. Rồi mới học thắng.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Vật tay: <em>ván cờ</em> trong lòng bàn tay',
  dek='Một người thua hoài gần Hồ Gươm, bỏ đi làm công trình, rồi quay lại lấy huy chương vàng. Bài này cho bạn xem trước hết tư thế làm gãy xương, rồi ba cách thắng, và vì sao cổ tay quan trọng hơn bắp tay.',
  read='Đọc và thử 6–12 phút', stitle='Khuỷu trên đệm', ssub='Dưới trái: góc đè · Dưới phải: tay so với vai',
  tools=row('An toàn', b('data-tu','nguy','▶ Tư thế nguy hiểm',cls='hot')+b('data-tu','dung','▶ Tư thế đúng',cls='hot'))
       +row('Ba cách thắng', b('data-don','toproll','▶ Toproll',cls='hot')+b('data-don','hook','▶ Hook')+b('data-don','press','▶ Press'))
       +row('Lỗi', b('data-loi','khuyu','▶ Nhấc khuỷu')+b('data-loi','som','▶ Đi trước tiếng Go')+b('data-loi','tuot','▶ Tuột tay'))
       +row('Xem', b('data-act','tamnam','▶ Từ 2018 tới 2026')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Vật tay: khuỷu ở trên đệm, tay kia nắm cọc, đè tay đối thủ chạm đệm là thắng, hai lỗi là thua; luôn giữ bàn tay trước ngực để tránh gãy xương. Bật JavaScript để xem.',
  src='Nguồn: Nguyễn Tiến Đạt: <a href="https://danviet.vn/tung-gac-dam-me-de-muu-sinh-o-cong-truong-chang-trai-tro-lai-va-gianh-vang-vat-tay-ngoai-hang-d1470976.html" rel="noopener">Dân Việt</a> · Giải trong nước: <a href="https://tdtt.gov.vn/" rel="noopener">Cục Thể dục thể thao</a>, <a href="https://vtv.vn/the-thao/khoi-tranh-giai-vat-tay-ifa-viet-nam-2025-101251225123232734.htm" rel="noopener">VTV</a> · Luật, chấn thương: <a href="https://en.wikipedia.org/wiki/Arm_wrestling" rel="noopener">Wikipedia</a> · Giải thế giới 2027: <a href="https://www.teamcanadaarmwrestling.ca/2027-world-championships" rel="noopener">Team Canada</a>.'),
 trang('polo', pre=SAN, back='#san-co', backtxt='← Bãi cỏ',
  title='Polo cho người mới: luật, đường bóng, ép vai, móc gậy, handicap | HLV Sức Khỏe',
  desc='Polo cho người mới: bốn người bốn ngựa, chukka 7 phút, đường bóng không được cắt ngang, ép vai, móc gậy, đổi sân sau mỗi bàn, handicap từ −2 tới 10. Từ chung kết Palermo tháng 12/2026.',
  ogt='Polo: đường kẻ không ai được cắt', ogd='51 tuổi, vô địch lần thứ hai mươi, cùng con trai.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Polo: đường kẻ <em>không ai được cắt</em>',
  dek='Tám con ngựa chạy hết sức mà không con nào đâm con nào, nhờ một đường vô hình. Bài này cho bạn thấy đường ấy, xem vì sao cắt ngang là lỗi nặng nhất, và đo xem con ngựa cần bao xa để dừng.',
  read='Đọc và thử 6–12 phút', stitle='Sân 274 × 146 mét', ssub='Dưới trái: quãng dừng · Dưới phải: handicap hoặc tỉ số',
  tools=row('Đường bóng', b('data-duong','dunglan','▶ Đường bóng',cls='hot')+b('data-duong','catngang','▶ Cắt ngang',cls='hot')+b('data-duong','phanh','▶ Quãng dừng'))
       +row('Chơi', b('data-choi','epngua','▶ Ép vai')+b('data-choi','moc','▶ Móc gậy')+b('data-choi','doichieu','▶ Đổi sân'))
       +row('Xem', b('data-act','diem','▶ Handicap')+b('data-act','palermo','▶ Palermo 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Polo: mỗi đội bốn người cưỡi ngựa, hiệp 7 phút, không được cắt ngang đường bóng, đổi sân sau mỗi bàn thắng. Bật JavaScript để xem.',
  src='Nguồn: Palermo 2026: <a href="https://pololine.com/highlight/133rd-argentine-open-la-natividad-la-dolfina-did-it-again/" rel="noopener">Pololine</a>, <a href="https://poloplus10.com/133rd-argentine-open-cathedral-of-polo-final/" rel="noopener">POLO+10</a>, <a href="https://buenosairesherald.com/sports/polo/polo-legend-adolfo-cambiaso-wins-record-tying-20th-title-in-palermo" rel="noopener">Buenos Aires Herald</a> · Luật: <a href="https://www.uspolo.org/sport/rules" rel="noopener">USPA</a>, <a href="https://www.snowpolo-stmoritz.com/tournament-2027/rules/" rel="noopener">Snow Polo St. Moritz</a> · SEA Games 2027: <a href="https://berita.rtm.gov.my/arena/senarai-berita-arena/senarai-artikel/skuad-ekuestrian-polo-sasar-tiga-emas/" rel="noopener">RTM</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Polo" rel="noopener">Wikipedia</a>.'),
 trang('mma', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='MMA cho người mới: luật, ba khoảng cách, vật ngã, siết cổ, vỗ tay xin thua | HLV Sức Khỏe',
  desc='MMA, võ tổng hợp cho người mới: bốn cách kết thúc trận, đứng, ôm, dưới sàn, vì sao vỗ tay là phải thả, lồng và thảm ở Asiad, cách bắt đầu an toàn. Từ trận 52 giây của Lò Thị Phung.',
  ogt='MMA: ba môn võ và những chỗ nối', ogd='Một cô giáo, năm mươi hai giây, ba cái vỗ tay.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='MMA: ba môn võ và <em>những chỗ nối</em>',
  dek='Một cô giáo Tây Bắc thắng chung kết châu Á trong năm mươi hai giây. Bài này cho bạn đi qua ba khoảng cách của một trận đấu, xem chỗ nối giữa chúng, và hiểu vì sao ba cái vỗ tay là luật thiêng.',
  read='Đọc và thử 6–12 phút', stitle='Đứng, ôm, dưới sàn', ssub='Dưới trái: trận đấu đang ở đâu · Dưới phải: cách kết thúc',
  tools=row('Khoảng cách', b('data-kc','dungdanh','▶ Đứng',cls='hot')+b('data-kc','omvat','▶ Ôm',cls='hot')+b('data-kc','duoisan','▶ Dưới sàn',cls='hot'))
       +row('Chỗ nối', b('data-don','vatnga','▶ Quật ngã')+b('data-don','sietco','▶ Siết cổ')+b('data-don','votay','▶ Vỗ tay'))
       +row('Xem', b('data-act','phung','▶ 52 giây',cls='hot')+b('data-act','tham','▶ Lồng và thảm')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='MMA: đấm, đá, vật, khóa trong cùng một trận; 3 hiệp 5 phút; thắng bằng hạ đo ván, xin thua, trọng tài dừng hoặc điểm; đối thủ vỗ tay là phải thả ngay. Bật JavaScript để xem.',
  src='Nguồn: Lò Thị Phung: <a href="https://nhandan.vn/giai-vo-dich-mma-chau-a-2026-lo-thi-phung-vo-dich-sau-52-giay-nghet-tho-post936310.html" rel="noopener">Nhân Dân</a>, <a href="https://vietnamnews.vn/sports/1785324/hoa-defends-lion-championship-women-s-52kg-belt.html" rel="noopener">Việt Nam News</a> · Asiad: <a href="https://vietnamnews.vn/sports/1799548/viet-nam-s-mma-fighters-ready-for-historic-asiad-debut.html" rel="noopener">Việt Nam News</a>, <a href="https://www.nst.com.my/amp/sports/others/2026/09/1537540/mma-trades-cage-mat-asian-games-suit-olympic-values" rel="noopener">New Straits Times</a> · Luật: <a href="https://en.wikipedia.org/wiki/Mixed_martial_arts" rel="noopener">Wikipedia</a>.'),
 trang('kickboxing', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Kickboxing cho người mới: point fighting, full contact, low kick, K-1 khác nhau ra sao | HLV Sức Khỏe',
  desc='Kickboxing cho người mới: bốn bộ luật và vùng được đánh, thế đứng, đòn tay, đá thấp, đá giữa, đá cao, chuỗi ba đòn, khác gì Muay Thái, cách chọn phòng tập. Từ tấm huy chương sau 23 năm của Nguyễn Hoàng.',
  ogt='Kickboxing: câu hỏi đầu tiên là luật nào', ogd='Hai mươi ba năm, và một giấc mơ còn dở.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Kickboxing: câu hỏi đầu tiên là <em>luật nào?</em>',
  dek='Ba mươi ba tuổi, đầu gối từng chấn thương, một người Đắk Lắk bước vào chung kết toàn quốc. Bài này cho bạn bấm qua bốn bộ luật để thấy chỗ nào được đánh, rồi xếp ba đòn thành một câu.',
  read='Đọc và thử 6–12 phút', stitle='Vùng được đánh, vũ khí được dùng', ssub='Dưới trái: vùng xanh là được đánh · Dưới phải: vũ khí của từng luật',
  tools=row('Luật nào', b('data-luat','diem','▶ Point fighting',cls='hot')+b('data-luat','full','▶ Full contact')+b('data-luat','lowkick','▶ Low kick')+b('data-luat','k1','▶ K-1'))
       +row('Đòn', b('data-don','damthang','▶ Đấm thẳng')+b('data-don','dathap','▶ Đá thấp')+b('data-don','dagiua','▶ Đá giữa')+b('data-don','dacao','▶ Đá cao')+b('data-don','lienhoan','▶ Ba nhịp',cls='hot'))
       +row('Xem', b('data-act','hoang','▶ Chung kết 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Kickboxing: đấm và đá, cấm chỏ; point fighting và full contact chỉ đánh trên thắt lưng, low kick thêm đá đùi, K-1 thêm gối. Bật JavaScript để xem.',
  src='Nguồn: Nguyễn Hoàng: <a href="https://tienphong.vn/post-1895765.html" rel="noopener">Tiền Phong</a> · Cúp thế giới 2026: <a href="https://tuoitre.vn/viet-nam-xep-hang-3-cup-the-gioi-o-mon-vo-giau-tinh-thuc-chien-kickboxing-20260413164925703.htm" rel="noopener">Tuổi Trẻ</a> · SEA Games 33: <a href="https://baolaocai.vn/sea-games-33-kickboxing-mang-ve-hcv-thu-42-cho-the-thao-viet-nam-post889081.html" rel="noopener">Báo Lào Cai</a> · SEA Games 34: <a href="https://english.vov.vn/en/sports/vietnam-faces-major-medal-losses-as-sea-games-34-drops-key-sports-post1346261.vov" rel="noopener">VOV</a> · Giải 2027: <a href="https://kickboxingeurope.com/news/the-wako-world-kickboxing-championships-2027-will-be-held-in-tashkent-uzbekistan/" rel="noopener">WAKO châu Âu</a> · Luật: <a href="https://en.wikipedia.org/wiki/Kickboxing" rel="noopener">Wikipedia</a>.'),
 trang('vo-co-truyen', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Võ cổ truyền Việt Nam cho người mới: bái tổ, Hùng kê quyền, roi Bình Định | HLV Sức Khỏe',
  desc='Võ cổ truyền Việt Nam cho người mới: bài quyền và lời thiệu, Hùng kê quyền, cây roi Thuận Truyền, phân thế, thi đấu, cách tìm lớp, và những câu hay nói sai về lịch sử.',
  ogt='Võ cổ truyền: bài thơ và cây roi', ogd='Hàng trăm con gà chọi cùng xòe cánh bên biển.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Võ cổ truyền: <em>bài thơ</em> và cây roi',
  dek='Trên quảng trường Quy Nhơn, hàng trăm người cùng đứng một chân. Bài này cho bạn xem con gà trống xòe cánh, cây roi rít trong gió, và vì sao mỗi thế võ là câu trả lời cho một câu hỏi.',
  read='Đọc và thử 6–12 phút', stitle='Một người, một bài, một cây roi', ssub='Dưới trái: bàn chân nhìn từ trên · Dưới phải: tốc độ đầu roi',
  tools=row('Bài quyền', b('data-bai','baito','▶ Bái tổ',cls='hot')+b('data-bai','hungke','▶ Con gà trống',cls='hot')+b('data-bai','phanthe','▶ Phân thế'))
       +row('Cây roi', b('data-roi','roi','▶ Đi roi',cls='hot')+b('data-roi','bat','▶ Bạt')+b('data-roi','dam','▶ Đâm')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Võ cổ truyền Việt Nam: tên chung của nhiều môn phái, mỗi bài quyền có lời thiệu, mở và kết bằng bái tổ, nổi tiếng nhất là quyền và roi Bình Định. Bật JavaScript để xem.',
  src='Nguồn: Liên hoan 2026: <a href="https://nhandan.vn/khai-mac-lien-hoan-vo-co-truyen-viet-nam-lan-thu-ix-gia-lai-2026-post979333.html" rel="noopener">Nhân Dân</a>, <a href="https://tienphong.vn/clip-man-nhan-man-dong-dien-hung-ke-quyen-cua-hang-tram-vo-sinh-post1864802.tpo" rel="noopener">Tiền Phong</a> · Võ sư Hồ Sừng: <a href="https://baovanhoa.vn/di-san/mot-doi-tam-huyet-voi-di-san-vo-co-truyen-39788.html" rel="noopener">Báo Văn Hóa</a> · Lịch sử, môn phái: <a href="https://vietnamnews.vn/sunday/features/1078346/the-timeless-martial-art-of-binh-dinh.html" rel="noopener">Việt Nam News</a> · Hồ sơ UNESCO: <a href="https://nhandan.vn/de-vo-co-truyen-binh-dinh-thang-hoa-post937793.html" rel="noopener">Nhân Dân</a>.'),
 trang('vat-dan-toc', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Vật dân tộc cho người mới: luật lấm lưng trắng bụng, xe đài, hội vật ngày Tết | HLV Sức Khỏe',
  desc='Vật dân tộc cho người mới: lấm lưng trắng bụng, xe đài, vật thờ, cất vó, bốc, sườn, vì sao đứng thấp khó đổ, lịch các hội vật Mai Động, Liễu Đôi, Thủ Lễ, làng Sình.',
  ogt='Vật dân tộc: tiếng trống sân đình', ogd='Ai trắng bụng thì thua. Rồi người thắng chìa tay.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Vật dân tộc: <em>tiếng trống</em> sân đình',
  dek='Mùng bốn Tết, sân đình Mai Động, hai người đóng khố múa trước khi vật. Bài này cho bạn hiểu luật trong một câu, xem vài miếng nổi tiếng, và chọn hội vật để đi Tết này.',
  read='Đọc và thử 6–12 phút', stitle='Khố đỏ gặp khố xanh', ssub='Dưới trái: thử đẩy ngang · Dưới phải: nhịp trống',
  tools=row('Nghi lễ và luật', b('data-act','xedai','▶ Xe đài',cls='hot')+b('data-act','vattho','▶ Vật thờ')+b('data-act','trangbung','▶ Trắng bụng',cls='hot'))
       +row('Miếng', b('data-mieng','catvo','▶ Cất vó',cls='hot')+b('data-mieng','boc','▶ Bốc')+b('data-mieng','suon','▶ Sườn'))
       +row('Thử và xem', b('data-act','trongtam','▶ Thử đẩy')+b('data-act','khuba','▶ Hội Khu Ba')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Vật dân tộc: đóng khố, cởi trần, múa xe đài rồi mới vật; ai nằm ngửa hai vai chạm đất là thua; cấm đấm đá, bẻ khớp, bóp cổ. Bật JavaScript để xem.',
  src='Nguồn: Mai Động: <a href="https://baovanhoa.vn/van-hoa/tinh-than-thuong-vo-o-soi-vat-dinh-mai-dong-205755.html" rel="noopener">Báo Văn Hóa</a> · Làng Sình: <a href="https://baovanhoa.vn/multimedia/no-nuc-tray-hoi-vat-truyen-thong-hon-400-nam-o-lang-sinh-xu-hue-207106.html" rel="noopener">Báo Văn Hóa</a> · Khu Ba: <a href="https://vtcnews.vn/do-vat-viet-nam-tung-don-co-truyen-ha-guc-vo-si-nga-o-hoi-lang-ar1006518.html" rel="noopener">VTC News</a> · Giải quốc gia: <a href="https://tienphong.vn/ninh-binh-gianh-2-huy-chuong-vang-tai-giai-vat-dan-toc-quoc-gia-post1885862.tpo" rel="noopener">Tiền Phong</a> · Trai rốt: <a href="https://baophapluat.vn/doc-nhat-vo-nhi-keo-vat-trai-rot-post190885.html" rel="noopener">Pháp Luật Việt Nam</a> · Luật: <a href="https://vietnam.vnanet.vn/english/print/traditional-wrestling-191852.html" rel="noopener">Báo ảnh Việt Nam</a> · An toàn: <a href="https://e.vnexpress.net/news/sports/other-sports/wrestler-dead-after-tragic-accident-at-hanoi-festival-5045035.html" rel="noopener">VnExpress</a>.'),
 trang('thai-cuc-quyen', pre=VO, back='#vo-duong', backtxt='← Võ đường',
  title='Thái cực quyền cho người mới: bài 24 thức, chuyển trọng lượng, phòng ngã | HLV Sức Khỏe',
  desc='Thái cực quyền cho người mới: chân đầy và chân rỗng, vân thủ, bạch hạc lượng xí, đơn tiên, đẩy tay, bài 24 thức, bằng chứng phòng ngã, cách bắt đầu ở công viên.',
  ogt='Thái cực quyền: chân đầy, chân rỗng', ogd='Cái bục ở Bulgaria và cái ghế đá công viên.',
  kicker='Thể thao · Võ đường · Cho người mới', h1='Thái cực quyền: chân đầy, <em>chân rỗng</em>',
  dek='Việt Nam đứng thứ ba thế giới ở môn mà bạn hay chạy ngang lúc năm giờ sáng. Bài này cho bạn thấy sức nặng chuyển từ chân này sang chân kia, và vì sao biết điều đó thì ít ngã hơn.',
  read='Đọc và thử 6–12 phút', stitle='Sức nặng đang ở chân nào', ssub='Dưới trái: trọng lượng mỗi chân · Dưới phải: tốc độ bàn tay',
  tools=row('Gốc', b('data-act','trongtam','▶ Chân đầy, chân rỗng',cls='hot')+b('data-act','deu','▶ Chậm và đều',cls='hot'))
       +row('Thế', b('data-the','vanthu','▶ Vân thủ',cls='hot')+b('data-the','bachhac','▶ Bạch hạc')+b('data-the','dontien','▶ Đơn tiên'))
       +row('Hai người và giải', b('data-act','daythu','▶ Đẩy tay')+b('data-act','bulgaria','▶ Bulgaria 2026')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Thái cực quyền: chuyển động chậm, đều, dồn hết sức nặng sang một chân rồi mới nhấc chân kia; bài nhập môn 24 thức dài chừng 6 phút. Bật JavaScript để xem.',
  src='Nguồn: Giải thế giới 2026: <a href="https://english.vov.vn/en/sports/vietnam-finish-third-with-eight-golds-at-world-taijiquan-championships-post1288358.vov" rel="noopener">VOV</a> · Phòng ngã: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10509476/" rel="noopener">tổng quan 24 thử nghiệm, 2023</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Tai_chi" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/24-form_tai_chi" rel="noopener">bài 24 thức</a>.'),
 trang('bong-cua', pre=SAN, back='#san-co', backtxt='← Bãi cỏ',
  title='Bóng cửa (gateball) cho người mới: luật, qua cổng, gõ ghép, chiến thuật | HLV Sức Khỏe',
  desc='Bóng cửa, gateball cho người mới: ba cổng một cọc, cách tính điểm, chạm và gõ ghép, đẩy bóng đối thủ ra ngoài, phút cuối, cách làm sân ở làng, ở phường. Từ câu lạc bộ làng Xuân Bách.',
  ogt='Bóng cửa: ván cờ mười quả bóng', ogd='Sáu giờ sáng, các cụ đẩy bóng nhau ra khỏi sân.',
  kicker='Thể thao · Bãi cỏ · Cho người mới', h1='Bóng cửa: ván cờ <em>mười quả bóng</em>',
  dek='Nhìn từ ngoài, đây là trò gõ bóng qua cái cổng nhỏ của các cụ. Bài này cho bạn đi một vòng ba cổng, thử cú gõ ghép tinh quái nhất, và thấy vì sao quả bóng nguy hiểm nhất là quả sắp tới lượt.',
  read='Đọc và thử 6–12 phút', stitle='Ba cổng, một cọc', ssub='Dưới trái: điểm từng bóng · Dưới phải: đồng hồ',
  tools=row('Xem luật', b('data-xem','motvong','▶ Một vòng sân',cls='hot')+b('data-xem','cong1','▶ Cổng 1')+b('data-xem','cuoi','▶ Quả cuối'))
       +row('Gõ ghép', b('data-go','ghep','▶ Chạm, gõ ghép',cls='hot')+b('data-go','dayra','▶ Đẩy ra ngoài')+b('data-go','giup','▶ Đẩy cho bạn')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng cửa: hai đội năm người, mỗi người một bóng đánh số, lần lượt qua ba cổng rồi chạm cọc; mỗi cổng 1 điểm, cọc 2 điểm, trận 30 phút. Bật JavaScript để xem.',
  src='Nguồn: Làng Xuân Bách: <a href="https://www.vietnamplus.vn/bong-cua-mon-the-thao-ua-thich-cua-cac-cao-nien-lang-xuan-bach-post486399.vnp" rel="noopener">VietnamPlus</a>, <a href="https://thanhnien.vn/ve-soc-son-xem-cac-cu-gia-u80-choi-bong-cua-luc-ga-gay-1851532977.htm" rel="noopener">Thanh Niên</a> · Luật, dụng cụ: <a href="https://gateball.or.jp/wgu/play/play_02.html" rel="noopener">Liên đoàn Gateball Thế giới</a>, <a href="https://lcsd.gov.hk/en/cscb/v41/p4.html" rel="noopener">LCSD Hồng Kông</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Gateball" rel="noopener">Wikipedia</a>.'),
 trang('soft-tennis', pre=KHOP, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Soft tennis (quần vợt mềm) cho người mới: bóng, luật, cách đếm điểm, đánh đôi | HLV Sức Khỏe',
  desc='Soft tennis cho người mới: bóng cao su 30 gam, vì sao bay chậm, đếm điểm một hai ba bốn, một mặt vợt cho cả hai bên, đánh đôi giữ và săn. Từ chung kết đôi nam nữ Asiad 2026.',
  ogt='Soft tennis: quả bóng biết bẹp', ogd='Ba lần thua 1-4, ba lần quay lại.',
  kicker='Thể thao · Nhà thi đấu · Cho người mới', h1='Soft tennis: quả bóng <em>biết bẹp</em>',
  dek='Đánh mạnh mấy nó cũng chậm lại giữa đường. Bài này so đường bay của quả bóng mềm với bóng tennis, cho bạn xem quả bóng bẹp trên dây, và kể lại chín ván của trận chung kết ở Nagoya.',
  read='Đọc và thử 6–12 phút', stitle='Cùng sân tennis, bóng nặng một nửa', ssub='Dưới trái: quả bóng phóng to · Dưới phải: tốc độ hoặc tỉ số',
  tools=row('Quả bóng', b('data-bong','nhe','▶ Bóng nhẹ',cls='hot')+b('data-bong','dep','▶ Bóng bẹp',cls='hot')+b('data-bong','xoay','▶ Xoáy'))
       +row('Cách chơi', b('data-choi','motmatvot','▶ Một mặt vợt')+b('data-choi','doi','▶ Đánh đôi')+b('data-choi','nagoya','▶ Nagoya 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Soft tennis: chơi trên sân tennis bằng bóng cao su rỗng 30 đến 31 gam, mỗi ván 4 điểm, trận 7 hoặc 9 ván, ván quyết định 7 điểm. Bật JavaScript để xem.',
  src='Nguồn: Chung kết 2026: <a href="https://focustaiwan.tw/sports/202609210023" rel="noopener">Focus Taiwan</a> · Luật: <a href="https://softtennis-istf.com/technical-rules/" rel="noopener">Liên đoàn Soft Tennis Quốc tế</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Soft_tennis" rel="noopener">Wikipedia</a> · SEA Games 2023: <a href="https://en.wikipedia.org/wiki/Soft_tennis_at_the_2023_SEA_Games" rel="noopener">Wikipedia</a>.'),
 trang('bong-da-bai-bien', pre=KHOP, back='#nui-bien', backtxt='← Núi và biển',
  title='Bóng đá bãi biển cho người mới: luật, đá phạt không hàng rào, hất bóng, xe đạp chổng ngược | HLV Sức Khỏe',
  desc='Bóng đá bãi biển cho người mới: 5 người, 3 hiệp 12 phút, đá phạt không hàng rào, hất bóng khỏi cát, đội hình thoi, chơi an toàn trên cát nóng. Từ bàn thắng phút cuối ở Seychelles 2025.',
  ogt='Bóng đá bãi biển: đừng để bóng chạm đất', ogd='Ngã không đau thì người ta dám.',
  kicker='Thể thao · Núi và biển · Cho người mới', h1='Bóng đá bãi biển: đừng để bóng <em>chạm đất</em>',
  dek='Còn một phút, 3-3, một người sút từ giữa sân. Bài này cho bạn thấy vì sao trên cát đó là nước đi hợp lý, vì sao đá phạt không ai được chắn, và vì sao ai cũng dám ngã ngửa móc bóng.',
  read='Đọc và thử 6–12 phút', stitle='Chân trần, năm người', ssub='Dưới trái: sân nhìn từ trên · Dưới phải: tỉ số hoặc đồng hồ thủ môn',
  tools=row('Trên cát', b('data-ky','nay','▶ Bóng nảy trên cát',cls='hot')+b('data-ky','hat','▶ Hất rồi sút')+b('data-ky','xedap','▶ Xe đạp chổng ngược',cls='hot'))
       +row('Luật và trận đấu', b('data-act','phat','▶ Đá phạt')+b('data-act','seychelles','▶ Chung kết 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng đá bãi biển: 5 người mỗi đội, chân trần, 3 hiệp 12 phút, không việt vị, đá phạt không có hàng rào và do chính người bị phạm lỗi thực hiện. Bật JavaScript để xem.',
  src='Nguồn: Chung kết 2025: <a href="https://beachsoccer.com/brazil-defend-their-fifa-beach-soccer-world-cup-title-in-seychelles" rel="noopener">Beach Soccer Worldwide</a> · Luật: <a href="https://inside.fifa.com/news/brief-guide-to-beach-soccer-rules" rel="noopener">FIFA</a>, <a href="https://en.wikipedia.org/wiki/Beach_soccer" rel="noopener">Wikipedia</a> · World Cup 2027: <a href="https://inside.fifa.com/news/el-salvador-make-history-hosting-beach-soccer-world-cup-2027" rel="noopener">FIFA</a> · Giải quốc gia 2026: <a href="https://tienphong.vn/da-nang-ha-hue-len-ngoi-vo-dich-bong-da-bai-bien-quoc-gia-post1864557.tpo" rel="noopener">Tiền Phong</a> · Chạy trên cát: <a href="https://pubmed.ncbi.nlm.nih.gov/9622579/" rel="noopener">Lejeune và cộng sự, 1998</a>.'),
 trang('rugby-15', pre=KHOP, back='#san-bong', backtxt='← Sân vận động',
  title='Rugby 15 cho người mới: luật, scrum, lineout, ruck, maul, ôm vật an toàn | HLV Sức Khỏe',
  desc='Rugby 15 người cho người mới: chuyền lùi, bốn cách ghi điểm, scrum, lineout, ruck, maul, luật hạ mức ôm vật từ 2026, World Cup 2027 ở Úc. Từ cú chạy của Ellie Kildunne trước 81.885 khán giả.',
  ogt='Rugby 15: những người làm ra khe hở', ogd='Máy quay theo người chạy. Ta nhìn người nằm lại.',
  kicker='Thể thao · Sân vận động · Cho người mới', h1='Rugby 15: những người <em>làm ra khe hở</em>',
  dek='Tám mươi mốt nghìn người đứng dậy khi Kildunne chạy xuyên hàng thủ. Bài này cho bạn xem khe hở ấy ở đâu ra: scrum, lineout, ruck, maul, và những người không bao giờ lên hình.',
  read='Đọc và thử 6–12 phút', stitle='Mười lăm người mỗi bên', ssub='Dưới trái: cách ghi điểm · Dưới phải: vùng được ôm vật',
  tools=row('Giành bóng', b('data-khoi','scrum','▶ Scrum',cls='hot')+b('data-khoi','lineout','▶ Lineout')+b('data-khoi','ruck','▶ Ruck',cls='hot')+b('data-khoi','maul','▶ Maul'))
       +row('Luật', b('data-luat','om','▶ Vùng ôm vật')+b('data-luat','chon','▶ Bạn chọn'))
       +row('Xem', b('data-act','kildunne','▶ Kildunne 2025',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Rugby 15: mỗi đội 15 người, 2 hiệp 40 phút, tay chỉ chuyền ngang hoặc lùi, try 5 điểm, đá thêm 2, đá phạt và đá rơi 3; chỉ ôm vật người cầm bóng. Bật JavaScript để xem.',
  src='Nguồn: Chung kết nữ 2025: <a href="https://www.skysports.com/rugby-union/news/12504/13439113/england-33-13-canada-red-roses-prove-clinical-in-history-making-womens-rugby-world-cup-final-at-twickenham" rel="noopener">Sky Sports</a> · Luật ôm vật 2026: <a href="https://www.world.rugby/news/1044753/world-rugby-lowers-legal-tackle-height-in-community-rugby" rel="noopener">World Rugby</a> · World Cup 2027: <a href="https://www.world.rugby/news/1017765/rugby-world-cup-2027-all-you-need-to-know-about-the-draw-format-pools-and-dates" rel="noopener">World Rugby</a>, <a href="https://en.wikipedia.org/wiki/2027_Rugby_World_Cup" rel="noopener">Wikipedia</a> · Ở Việt Nam: <a href="https://en.qdnd.vn/culture-sports/sports/measures-sought-to-boost-development-of-rugby-in-vietnam-582319" rel="noopener">Quân đội Nhân dân</a>, <a href="https://rugbyasia247.com/hanoi-10s-2025-everything-you-need-to-know" rel="noopener">Rugby Asia 247</a> · Luật chung: <a href="https://en.wikipedia.org/wiki/Rugby_union" rel="noopener">Wikipedia</a>.'),
 trang('pilates', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Pilates cho người mới: khe dưới lưng, The Hundred, bốn bài tháng đầu, tập ở nhà | HLV Sức Khỏe',
  desc='Pilates cho người mới: khác yoga chỗ nào, giữ khe dưới thắt lưng, thở và The Hundred, bốn bài cho tháng đầu, lớp thảm hay lớp máy, có giúp đau lưng không. Từ trại Knockaloe năm 1917.',
  ogt='Pilates: chậm mà run', ogd='Nhìn thì như nằm chơi. Nhìn gần, bụng đang run.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Pilates: <em>chậm mà run</em>',
  dek='Một người bị giữ sau hàng rào thép gai, và thứ duy nhất ông còn toàn quyền là cơ thể mình. Bài này cho bạn thấy cái khe nhỏ dưới thắt lưng, vì sao hạ chân xuống là bụng run, và bốn bài đủ cho tháng đầu.',
  read='Đọc và thử 6–12 phút', stitle='Trên một tấm thảm', ssub='Dưới trái: khe dưới thắt lưng · Dưới phải: việc của bụng',
  tools=row('Chân ở đâu', b('data-chan','chan90','▶ Gối co',True)+b('data-chan','chan45','▶ Chếch 45°')+b('data-chan','chan15','▶ Chếch 15°',cls='hot'))
       +row('Bốn bài', b('data-bai','tram','▶ The Hundred',cls='hot')+b('data-bai','cau','▶ Cầu vai')+b('data-bai','boi','▶ Bơi')+b('data-bai','cuon','▶ Cuộn lên'))
       +row('Đau lưng', b('data-so','sokhong','▶ So với không tập')+b('data-so','sokhac','▶ So với tập khác')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Pilates: các bài tập chậm trên thảm hoặc trên máy, giữ thân mình đứng yên trong khi tay chân di chuyển; người mới giữ gối co và tập 15 phút, hai ba buổi một tuần. Bật JavaScript để xem.',
  src='Nguồn: Joseph Pilates: <a href="https://www.nationalgeographic.com/premium/article/exercise-prisoner-war-camp-pilates" rel="noopener">National Geographic</a>, <a href="https://knockaloe.im/profile_428812.html" rel="noopener">Knockaloe Charitable Trust</a>, <a href="https://www.popsci.com/health/how-pilates-started/" rel="noopener">Popular Science</a> · Đau lưng: <a href="https://www.cochrane.org/CD010265/BACK_pilates-low-back-pain" rel="noopener">Cochrane</a> · The Hundred: <a href="https://www.onepeloton.com/en-GB/blog/pilates-hundred" rel="noopener">Peloton</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Joseph_Pilates" rel="noopener">Wikipedia</a>.'),
 trang('aerobic', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Aerobic cho người mới: bảy bước chân, đếm tám nhịp, bước bục, tập ở nhà và công viên | HLV Sức Khỏe',
  desc='Aerobic cho người mới: bảy bước chân cơ bản, đếm nhạc 32 nhịp, bước bục, chọn mức va chạm cho gối yếu, và thể dục aerobic thi đấu. Từ huy chương vàng thế giới của Việt Nam năm 2022.',
  ogt='Aerobic: ba chục người, một nhịp chân', ogd='Từ công viên sáu giờ sáng tới ngôi vô địch thế giới.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Aerobic: ba chục người, <em>một nhịp chân</em>',
  dek='Các cô ở công viên và năm nhà vô địch thế giới người Việt dùng cùng bảy bước chân. Bài này cho bạn xem từng bước theo nhạc, đếm được 32 nhịp, và biết khi nào nên nhảy, khi nào nên thôi.',
  read='Đọc và thử 6–12 phút', stitle='Theo nhịp nhạc', ssub='Dưới trái: 32 ô nhịp · Dưới phải: va chạm, calo hoặc điểm',
  tools=row('Bảy bước', b('data-buoc','dihanh','▶ Đi tại chỗ',True)+b('data-buoc','goi','▶ Nâng gối')+b('data-buoc','lunge','▶ Bước rộng')+b('data-buoc','buocnhay','▶ Chạy gót')+b('data-buoc','skip','▶ Đá nhỏ')+b('data-buoc','dacao','▶ Đá cao')+b('data-buoc','jack','▶ Bật dang',cls='hot'))
       +row('Nhạc và bục', b('data-nhip','vua','120 nhịp',True)+b('data-nhip','nhanh','140 nhịp')+b('data-buc','buc15','▶ Bục 15 cm')+b('data-buc','buc20','▶ Bục 20 cm'))
       +row('Xem', b('data-act','guimaraes','▶ Vô địch thế giới 2022',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Aerobic: vận động liên tục theo nhạc bằng bảy bước chân, đếm theo câu 32 nhịp; vừa sức là còn nói được một câu, 150 phút mỗi tuần. Bật JavaScript để xem.',
  src='Nguồn: Vô địch thế giới 2022: <a href="https://news.tuoitre.vn/vietnam-strikes-gold-at-world-aerobic-competition-10367709.htm" rel="noopener">Tuổi Trẻ News</a> · 2024: <a href="https://en.sggp.org.vn/vietnam-wins-silver-at-18th-fig-aerobic-gymnastics-world-championships-post112820.html" rel="noopener">SGGP</a> · Cúp thế giới 2026: <a href="https://en.sggp.org.vn/vietnam-wins-3-golds-at-2026-aerobic-gymnastics-world-cup-post125599.html" rel="noopener">SGGP</a> · Bảy bước: <a href="https://www.fig-aerobic.com/APPENDIX-07-BASIC-STEPS-DESCRIPTION_a1648.html" rel="noopener">World Gymnastics</a> · Luật, bục bước: <a href="https://en.wikipedia.org/wiki/Aerobic_gymnastics" rel="noopener">Wikipedia</a>, <a href="https://en.wikipedia.org/wiki/Step_aerobics" rel="noopener">Wikipedia</a> · Calo: <a href="https://digital.library.txst.edu/items/17f4dd0f-41c1-4dca-b4d1-89a115c37240/full" rel="noopener">Grier, 2000</a> · Lịch sử: <a href="https://vnexpress.net/aerobic-ra-doi-nhu-the-nao-2260684.html" rel="noopener">VnExpress</a>.'),
 trang('hyrox', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='HYROX cho người mới: tám trạm, mức tạ, cách giữ sức, HYROX Hà Nội 2027 | HLV Sức Khỏe',
  desc='HYROX cho người mới: chạy 1 km rồi làm một trạm, tám lần. Tám trạm, mức tạ nam nữ, vì sao đây là môn chạy, tập tám tuần, khác CrossFit chỗ nào, giải Hà Nội tháng 3/2027.',
  ogt='HYROX: chạy một cây số, làm một việc, tám lần', ogd='Nhìn tưởng môn tạ. Đo ra là môn chạy.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='HYROX: chạy một cây số, làm một việc, <em>tám lần</em>',
  dek='Tháng 3/2027 giải này lần đầu tới Hà Nội. Bài này cho bạn thử từng trạm, xem đồng hồ thật của một người bình thường chạy hết một tiếng rưỡi, và kể lại một trăm lần ném bóng quyết định ngôi vô địch thế giới.',
  read='Đọc và thử 6–12 phút', stitle='Tám trạm', ssub='Dưới trái: bản đồ tám và tám · Dưới phải: mức tạ hoặc đồng hồ',
  tools=row('Trạm 1–4', b('data-tram','ski','▶ Trượt tuyết')+b('data-tram','dayxe','▶ Đẩy xe',cls='hot')+b('data-tram','keoxe','▶ Kéo xe')+b('data-tram','burpee','▶ Chống đẩy bật xa'))
       +row('Trạm 5–8', b('data-tram','cheo','▶ Chèo')+b('data-tram','xach','▶ Xách tạ')+b('data-tram','vacbao','▶ Vác bao')+b('data-tram','nembong','▶ Ném bóng',cls='hot'))
       +row('Mức tạ', b('data-hang','munu','Nữ')+b('data-hang','munam','Nam')+b('data-hang','mupro','Nam Pro'))
       +row('Cả bài', b('data-act','cadoan','▶ Đi hết một lượt',cls='hot')+b('data-act','stockholm','▶ Stockholm 2026',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='HYROX: tám lần chạy 1 km, mỗi lần kèm một trạm: máy trượt tuyết, đẩy xe, kéo xe, chống đẩy bật xa, chèo, xách tạ, vác bao, ném bóng tường 100 lần. Bật JavaScript để xem.',
  src='Nguồn: Chung kết 2026: <a href="https://www.boxrox.com/dylan-scott-wins-2026-elite-15-singles-men-hyrox-world-championships/" rel="noopener">BOXROX</a>, <a href="https://roxfit.app/blog/hyrox-2026-world-championships-elite-15-results/" rel="noopener">ROXFIT</a> · Mức tạ: <a href="https://eu.puma.com/lt/en/articles/hyrox-weights-repetitions-distance-division" rel="noopener">PUMA</a> · Thời gian, nhịp tim: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11994925/" rel="noopener">Frontiers in Physiology, 2025</a> · Hà Nội 2027: <a href="https://hyrox.com/event/hyrox-hanoi/" rel="noopener">HYROX</a>, <a href="https://cafebiz.vn/hyrox-chinh-thuc-den-viet-nam-ve-tu-37-trieu-thi-dau-2-ngay-tai-ha-noi-thang-3-nam-sau-moi-khoi-tranh-nhung-sap-chay-ve-176261023101750466.chn" rel="noopener">CafeBiz</a> · Vô địch thế giới 2027: <a href="https://www.aap.com.au/aapreleases/cision20260619ae87837/" rel="noopener">AAP</a> · Lịch sử: <a href="https://en.wikipedia.org/wiki/Hyrox" rel="noopener">Wikipedia</a>.'),
 trang('calisthenics', pre=KHOP, back='#phong-tap', backtxt='← Phòng tập',
  title='Calisthenics cho người mới: chống đẩy, kéo xà từ con số không, lên xà, treo ngang | HLV Sức Khỏe',
  desc='Calisthenics, street workout cho người mới: bốn bậc chống đẩy, cách kéo được cái xà đầu tiên, muscle-up, front lever, lịch tập ba buổi một tuần. Từ thanh xà bố làm của Trần Hữu Huy.',
  ogt='Calisthenics: phòng tập không có tường', ogd='Chưa kéo được cái nào? Bắt đầu từ treo.',
  kicker='Thể thao · Phòng tập · Cho người mới', h1='Calisthenics: phòng tập <em>không có tường</em>',
  dek='Một cậu bé lệch vai, một ông bố tự làm thanh xà, và sáu năm sau là một ngôi vô địch. Bài này cho bạn xem mỗi bậc chống đẩy nặng bao nhiêu, đường đi tới cái kéo xà đầu tiên, và vì sao duỗi một chân ra lại nặng thêm.',
  read='Đọc và thử 6–12 phút', stitle='Thanh xà ở công viên', ssub='Dưới trái: sức nặng · Dưới phải: bậc thang',
  tools=row('Đẩy', b('data-day','ban','▶ Tay trên bàn',cls='hot')+b('data-day','goi','▶ Chống gối')+b('data-day','san','▶ Dưới sàn')+b('data-day','kechan','▶ Chân kê cao'))
       +row('Kéo', b('data-xa','treo','▶ Treo',True)+b('data-xa','hacham','▶ Hạ chậm',cls='hot')+b('data-xa','keoxa','▶ Kéo xà')+b('data-xa','lenxa1','▶ Lên xà'))
       +row('Treo ngang', b('data-don','cuon','▶ Cuộn gối')+b('data-don','motchan','▶ Một chân')+b('data-don','thang','▶ Thẳng',cls='hot'))
       +row('Xem', b('data-act','huy','▶ Chung kết 15 phút',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Calisthenics: tập bằng trọng lượng cơ thể. Chống đẩy từ tay kê cao xuống sàn, kéo xà theo thứ tự treo, hạ chậm, kéo; ba buổi mỗi tuần, cách ngày. Bật JavaScript để xem.',
  src='Nguồn: Trần Hữu Huy: <a href="https://thanhnien.vn/chang-trai-6-nam-tap-the-hinh-ngoai-duong-pho-vo-dich-cuoc-thi-suc-ben-185260323143602651.htm" rel="noopener">Thanh Niên</a> · Phong trào ở Việt Nam: <a href="https://tienphong.vn/gen-z-chon-calisthenics-de-ren-the-chat-chinh-phuc-6-mui-voi-chi-phi-hat-de-post1859710.tpo" rel="noopener">Tiền Phong</a> · Chống đẩy: <a href="https://ojs.ub.uni-konstanz.de/cpa/article/view/4457" rel="noopener">Ebben và cộng sự, 2011</a> · Hannibal: <a href="https://www.amny.com/things-to-do/hannibal-for-king-chats-famous-video-favorite-move-ahead-of-ufl-world-cup-1.13767824" rel="noopener">amNewYork</a> · Kỷ lục: <a href="https://guinnessworldrecords.com/news/2025/6/student-completes-over-2000-muscle-ups-in-24-hours-to-raise-20000-for-charity" rel="noopener">Guinness</a>, <a href="https://calibase.org/skills/front-lever/" rel="noopener">Calibase</a> · Giải: <a href="https://wswcf.org/competitions/competition-types-and-differences" rel="noopener">WSWCF</a>.'),
]
