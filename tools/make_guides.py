# Sinh các trang bài tương tác (bóng đá, golf, bơi lội, nhạc cổ điển, hội họa, sáng tác bài hát, ba lê, múa dân gian, đệm guitar, vòng xoắn Ulam) từ một khung chung.
# Chạy: python3 tools/make_guides.py  → ghi đè bai-viet/<slug>.html
# Nội dung chữ nằm ở js/guides/<tên>.js (window.GUIDE); phần minh họa ở js/guides/stage-<tên>.js.
# Muốn sửa tiêu đề, mô tả, nút công cụ, nguồn: sửa danh sách PAGES bên dưới rồi chạy lại.
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATE = '24/11/2026'
IMPORTMAP = '<script type="importmap">{"imports":{"three":"../js/vendor/three/three.module.min.js","three/addons/":"../js/vendor/three/addons/"}}</script>'

def b(attr, val, txt, on=False, cls=''):
    return f'<button type="button" {attr}="{val}" aria-pressed="{"true" if on else "false"}"{" class=" + chr(34) + cls + chr(34) if cls else ""}>{txt}</button>'

def row(lab, inner):
    return f'<div class="row"><span class="lab">{lab}</span>{inner}</div>'

SPORT_MORE = [('tennis-cho-nguoi-moi', 'Tennis: trận đấu không có đồng hồ', 'Thể thao · vợt · cho người mới'),
              ('luot-song-cho-nguoi-moi', 'Lướt sóng: chờ, chèo, đứng dậy', 'Thể thao · biển · cho người mới'),
              ('nhay-cau-cho-nguoi-moi', 'Nhảy cầu: một giây rưỡi trên không', 'Thể thao · dưới nước · cho người mới'),
              ('du-luon-cho-nguoi-moi', 'Dù lượn: bay mà không có động cơ', 'Thể thao · trên không · cho người mới'),
              ('khieu-vu-the-thao-cho-nguoi-moi', 'Khiêu vũ thể thao: mười điệu, một nhịp thở', 'Thể thao · khiêu vũ · cho người mới'),
              ('cau-long-cho-nguoi-moi', 'Cầu lông: quả cầu biết phanh', 'Thể thao · vợt · cho người mới'),
              ('bong-chay-cho-nguoi-moi', 'Bóng chày: thất bại bảy lần trong mười', 'Thể thao · đồng đội · cho người mới'),
              ('pickleball-cho-nguoi-moi', 'Pickleball: trò chơi của sự kiên nhẫn', 'Thể thao · đánh đôi · cho người mới'),
              ('bong-chuyen-cho-nguoi-moi', 'Bóng chuyền: ba chạm và một vòng xoay', 'Thể thao · đồng đội · cho người mới'),
              ('pickleball-lao-cuu-bong-hay-buong-bong', 'Pickleball: lao cứu bóng hay buông bóng?', 'Thể thao · an toàn · bài học từ một cú ngã'),
              ('khoi-dong-va-gian-co-dung-cach', 'Khởi động và giãn cơ đúng cách', 'Thể thao · nên đọc trước khi ra sân'),
              ('bong-da-cho-nguoi-moi', 'Bóng đá: môn của khoảng trống', 'Thể thao · đồng đội'),
              ('golf-cho-nguoi-moi', 'Golf: trò chơi của sự trung thực', 'Thể thao · cá nhân'),
              ('boi-loi-cho-nguoi-moi', 'Bơi lội: làm bạn với nước', 'Thể thao · cá nhân')]
# 13 bài bản 3.4.0 (22/12/2026). doc_tiep(slug): sáu bài kế tiếp trong danh sách này + ba bài thể thao cũ, để “Đọc tiếp” không quá dài.
MOI_340 = [
  ('bong-nem-cho-nguoi-moi', 'Bóng ném: bay qua vạch 6 mét', 'Thể thao · đồng đội · cho người mới'),
  ('bong-bau-duc-my-cho-nguoi-moi', 'Football kiểu Mỹ: bốn lượt, mười yard', 'Thể thao · đồng đội · cho người mới'),
  ('khuc-con-cau-cho-nguoi-moi', 'Khúc côn cầu: một cây gậy, hai mặt sân', 'Thể thao · đồng đội · cho người mới'),
  ('bi-sat-cho-nguoi-moi', 'Bi sắt: gần hơn một gang tay', 'Thể thao · chính xác · cho người mới'),
  ('ban-cung-cho-nguoi-moi', 'Bắn cung: 4,9 milimét ở 70 mét', 'Thể thao · chính xác · cho người mới'),
  ('cuoi-ngua-cho-nguoi-moi', 'Cưỡi ngựa: hai vận động viên, sáu chân', 'Thể thao · cùng con vật · cho người mới'),
  ('truot-tuyet-cho-nguoi-moi', 'Trượt tuyết: một phần trăm giây', 'Thể thao · mùa đông · cho người mới'),
  ('chay-cac-cu-ly-cho-nguoi-moi', 'Chạy các cự ly: năm phần nghìn giây', 'Thể thao · điền kinh · cho người mới'),
  ('marathon-cac-cu-ly-cho-nguoi-moi', 'Marathon các cự ly: bức tường ở km 30', 'Thể thao · đường dài · cho người mới'),
  ('dua-mo-to-cho-nguoi-moi', 'Đua mô tô: nghiêng để khỏi ngã', 'Thể thao · tốc độ · cho người mới'),
  ('dua-o-to-cho-nguoi-moi', 'Đua ô tô: đường ngắn nhất không nhanh nhất', 'Thể thao · tốc độ · cho người mới'),
  ('dua-thuyen-buom-cho-nguoi-moi', 'Đua thuyền buồm: đi ngược gió', 'Thể thao · gió và nước · cho người mới'),
  ('dua-thuyen-cho-nguoi-moi', 'Đua thuyền: cùng một nhịp', 'Thể thao · sông nước · cho người mới'),
]
def doc_tiep(slug):
    i = [m[0] for m in MOI_340].index(slug)
    return (MOI_340[i+1:] + MOI_340[:i])[:6] + SPORT_MORE[i % 6:i % 6 + 3]

# Loạt thể hình bản 3.5.0 (22/12/2026), khu "Phòng tập". doc_tiep_gym(slug): bốn bài còn lại trong loạt + ba bài thể thao khác.
GYM_350 = [
  ('the-hinh-cho-nguoi-moi', 'Thể hình: điểm càng thấp càng thắng', 'Thể thao · thể hình · cho người mới'),
  ('tap-ta-cho-nguoi-moi', 'Tập tạ: năm động tác, tám tuần', 'Thể hình · tập luyện · cho người mới'),
  ('co-lon-len-the-nao', 'Cơ lớn lên thế nào: mấy cái cuối cùng', 'Thể hình · khoa học tập luyện'),
  ('an-de-len-co', 'Ăn để lên cơ: chậm mà được nhiều hơn', 'Thể hình · dinh dưỡng'),
  ('the-hinh-sach-va-duong-tat', 'Thể hình sạch và cái giá của đường tắt', 'Thể hình · an toàn'),
]
def doc_tiep_gym(slug):
    return [m for m in GYM_350 if m[0] != slug] + [MOI_340[7], MOI_340[8], SPORT_MORE[0]]

# Loạt điền kinh bản 3.6.0 (22/12/2026), khu "Sân điền kinh". doc_tiep_dk(slug): bảy bài còn lại trong loạt + hai bài gần gũi.
DK_360 = [
  ('day-ta-cho-nguoi-moi', 'Đẩy tạ: ba người trong một xăng-ti-mét', 'Thể thao · điền kinh · cho người mới'),
  ('nem-dia-cho-nguoi-moi', 'Ném đĩa: làm bạn với gió ngược', 'Thể thao · điền kinh · cho người mới'),
  ('nem-lao-cho-nguoi-moi', 'Ném lao: cú ném làm đổi luật', 'Thể thao · điền kinh · cho người mới'),
  ('nem-ta-xich-cho-nguoi-moi', 'Ném tạ xích: ôm quả tạ mà xoay', 'Thể thao · điền kinh · cho người mới'),
  ('nhay-sao-cho-nguoi-moi', 'Nhảy sào: mỗi lần một xăng-ti-mét', 'Thể thao · điền kinh · cho người mới'),
  ('nhay-cao-cho-nguoi-moi', 'Nhảy cao: chàng trai quay lưng lại', 'Thể thao · điền kinh · cho người mới'),
  ('nhay-xa-cho-nguoi-moi', 'Nhảy xa: loạt nhảy hay nhất vẫn thua', 'Thể thao · điền kinh · cho người mới'),
  ('nhay-ba-buoc-cho-nguoi-moi', 'Nhảy ba bước: hai kỷ lục trong hai mươi phút', 'Thể thao · điền kinh · cho người mới'),
]
def doc_tiep_dk(slug):
    return [m for m in DK_360 if m[0] != slug] + [m for m in MOI_340 if m[0].startswith('chay-')] + [GYM_350[1]]

ART_MORE = [('nhac-co-dien-cho-nguoi-moi', 'Nhạc cổ điển: nghệ thuật của thời gian', 'Nghệ thuật · âm nhạc'),
            ('hoi-hoa-cho-nguoi-moi', 'Hội họa: học cách nhìn ánh sáng', 'Nghệ thuật · hội họa'),
            ('sang-tac-bai-hat-cho-nguoi-moi', 'Sáng tác bài hát: tám chữ đầu tiên', 'Nghệ thuật · âm nhạc'),
            ('ba-le-cho-nguoi-moi', 'Ba lê: đối thoại với trọng lực', 'Nghệ thuật · múa'),
            ('mua-dan-gian-viet-nam', 'Múa dân gian Việt: tay, nón và vòng xòe', 'Nghệ thuật · múa'),
            ('dem-guitar-bon-hop-am', 'Đệm guitar bốn hợp âm', 'Nghệ thuật · âm nhạc')]

SAFE_MORE = [('no-khi-gas-va-no-binh-gas', 'Nổ khí gas hay nổ bình gas?', 'An toàn · căn bếp 3D'),
             ('binh-chua-chay-trong-nha', 'Bình chữa cháy trong nhà', 'An toàn · 15 giây đầu tiên'),
             ('thoat-nan-chay-chung-cu', 'Thoát nạn khi cháy chung cư', 'An toàn · khói đi đường nào'),
             ('so-cuu-bong-dung-cach', 'Sơ cứu bỏng đúng cách', 'An toàn · 20 phút nước mát')]

SCI_MORE = [('ham-so-hay-quan-so', 'Hàm số hay Quan số? Dịch toán học bằng chữ Hán', 'Khoa học · toán học & chữ nghĩa'),
            ('vong-xoan-ulam-so-nguyen-to', 'Vòng xoắn Ulam: khi con mắt gặp số nguyên tố', 'Khoa học · toán học')]

DRIVE_MORE = [('no-khi-gas-va-no-binh-gas', 'Nổ khí gas hay nổ bình gas?', 'An toàn · căn bếp 3D'),
              ('thoat-nan-chay-chung-cu', 'Thoát nạn khi cháy chung cư', 'An toàn · khói đi đường nào'),
              ('tho-4-7-8-truoc-khi-ngu', 'Thở 4–7–8 trước khi ngủ', 'Giấc ngủ · ngủ đủ trước khi lái'),
              ('vong-xoan-ulam-so-nguyen-to', 'Vòng xoắn Ulam: khi con mắt gặp số nguyên tố', 'Khoa học · toán học')]

PAGES = [
 dict(slug='day-ta-cho-nguoi-moi', date='22/12/2026', data='day-ta', stage='stage-day-ta.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Đẩy tạ cho người mới: ba người trong một xăng-ti-mét | HLV Sức Khỏe',
  desc='Đẩy tạ cho người chưa biết gì: kiểu trượt và kiểu xoay, vì sao góc tốt nhất thấp hơn 45 độ, vòng đẩy 2,135 m, thế nào là hỏng. Chung kết Doha 2019 với 22,91, 22,90 và 22,90 mét. Kỷ lục thế giới, Việt Nam và cách tập an toàn.',
  ogt='Đẩy tạ: ba người trong một xăng-ti-mét', ogd='Chọn kiểu đẩy, chọn góc, xem quả tạ 7,26 kg bay tới đâu và vì sao 45 độ không phải là xa nhất.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Đẩy tạ: ba người trong <em>một xăng-ti-mét</em>',
  dek='Sáu lần vào vòng, mỗi lần hai giây, và ba người đàn ông kết thúc cách nhau một xăng-ti-mét. Bài này cho bạn chọn kiểu đẩy, đổi góc, phạm lỗi thử, rồi hiểu vì sao chân mới là thứ đẩy tạ.',
  read='Đọc và thử 7–14 phút', stitle='Vòng đẩy tạ, nhìn ngang', ssub='Độ dài đúng tỉ lệ · đường bay tính từ góc và tốc độ · tốc độ là giả định của mô hình',
  tools=row('Kiểu đẩy', b('data-kieu','truot','▶ Trượt')+b('data-kieu','xoay','▶ Xoay',True))
       +row('Góc đẩy', b('data-goc','g30','30°')+b('data-goc','g37','37°',True)+b('data-goc','g45','45°'))
       +row('Phạm lỗi', b('data-loi','buc','▶ Giẫm lên bục',cls='hot')+b('data-loi','nem','▶ Tạ ra sau vai',cls='hot'))
       +row('Doha 2019', b('data-act','doha','▶ 22,91 và hai lần 22,90',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đẩy tạ: đứng trong vòng tròn 2,135 m, tạ kề cổ, đẩy bằng một tay. Tạ nam 7,26 kg, nữ 4 kg. Góc đẩy tốt nhất thường dưới 45 độ. Giẫm lên bục hay đưa tạ ra sau vai là hỏng. Bật JavaScript để xem minh họa.',
  src='Nguồn: chung kết Doha 2019: <a href="https://worldathletics.org/news/report/world-championships-doha-2019-mens-shot-put-r" rel="noopener">World Athletics</a> · Góc đẩy: Linthorne 2001 (<a href="https://doi.org/10.1080/02640410152006135" rel="noopener">J Sports Sci</a>, qua PubMed) · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026) · Đại hội Thể thao toàn quốc 2026: <a href="https://thethao.sggp.org.vn/nhieu-ky-luc-trong-ngay-ap-chot-mon-dien-kinh-post884468.html" rel="noopener">SGGP</a>. Đường bay trong hình là mô hình có sức cản không khí, không phải số đo một cú đẩy thật.',
  more=doc_tiep_dk('day-ta-cho-nguoi-moi')),
 dict(slug='nem-dia-cho-nguoi-moi', date='22/12/2026', data='nem-dia', stage='stage-nem-dia.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Ném đĩa cho người mới: làm bạn với gió ngược | HLV Sức Khỏe',
  desc='Ném đĩa cho người chưa biết gì: vì sao ngược gió lại bay xa hơn, xoay một vòng rưỡi, đĩa phẳng và đĩa ngửa, hình quạt 34,92 độ. Alekna ném 75,56 mét ở Ramona năm 2025. Kỷ lục thế giới, Việt Nam và cách tập với đĩa cao su.',
  ogt='Ném đĩa: làm bạn với gió ngược', ogd='Đổi hướng gió, nghiêng chiếc đĩa, xem vì sao ném ngược gió lại xa hơn sáu mét.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Ném đĩa: làm bạn với <em>gió ngược</em>',
  dek='Kỷ lục thế giới được lập trên một cánh đồng, vì ở đó gió thổi ngược. Bài này cho bạn đổi hướng gió, nghiêng chiếc đĩa, xem nó bay như cánh diều, rồi tự quyết định kỷ lục ấy có công bằng không.',
  read='Đọc và thử 7–14 phút', stitle='Bãi ném đĩa, nhìn ngang và nhìn từ trên', ssub='Độ dài đúng tỉ lệ · lực nâng và sức cản tính gần đúng · gió 8 m/s',
  tools=row('Gió', b('data-gio','nguoc','▶ Ngược gió')+b('data-gio','lang','▶ Lặng gió',True)+b('data-gio','xuoi','▶ Xuôi gió'))
       +row('Chiếc đĩa', b('data-the','phang','Phẳng',True)+b('data-the','ngua','▶ Ngửa quá tay',cls='hot'))
       +row('Luật', b('data-act','quat','▶ Buông lệch, ngoài quạt',cls='hot'))
       +row('Ramona 2025', b('data-act','ramona','▶ Sáu quả của Alekna',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Ném đĩa: xoay một vòng rưỡi trong vòng tròn 2,50 m. Đĩa nam 2 kg, nữ 1 kg, phải rơi trong hình quạt 34,92 độ. Gió ngược vừa phải nâng đĩa bay xa hơn. Bật JavaScript để xem minh họa.',
  src='Nguồn: Ramona 13/4/2025: <a href="https://trackandfieldnews.com/?p=126111" rel="noopener">Track & Field News</a>, <a href="https://global.espn.com/olympics/story/_/id/44728472/record-breaking-discus-event-dismissed-weather-doping" rel="noopener">ESPN</a> · Luật: World Athletics · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026). Hệ số khí động trong hình là số gần đúng, đường bay là mô hình, không phải số đo một cú ném thật.',
  more=doc_tiep_dk('nem-dia-cho-nguoi-moi')),
 dict(slug='nem-lao-cho-nguoi-moi', date='22/12/2026', data='nem-lao', stage='stage-nem-lao.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Ném lao cho người mới: cú ném làm đổi luật | HLV Sức Khỏe',
  desc='Ném lao cho người chưa biết gì: chạy đà, bước chéo, chân cọc, thế nào là hỏng. Vì sao cây lao bị đổi năm 1986 sau cú ném 104,80 mét của Uwe Hohn. Arshad Nadeem 92,97 mét ở Paris 2024. Kỷ lục Việt Nam, tập an toàn cho vai và khuỷu.',
  ogt='Ném lao: cú ném làm đổi luật', ogd='Ném cùng một cú bằng cây lao cũ và cây lao mới, xem vì sao chỉ dời trọng tâm vài xăng-ti-mét mà đổi cả môn.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Ném lao: cú ném làm <em>đổi luật</em>',
  dek='Năm 1984 có người ném cây lao gần bay ra khỏi sân. Người ta không cấm anh, người ta đổi cây lao. Bài này cho bạn ném cùng một cú bằng hai cây lao, và thấy vài xăng-ti-mét nặng tới đâu.',
  read='Đọc và thử 7–14 phút', stitle='Đường chạy đà và sân cỏ, nhìn ngang', ssub='Độ dài đúng tỉ lệ · hình người vẽ to hơn thật · đường bay là mô hình khí động đơn giản',
  tools=row('Cây lao', b('data-lao','cu','▶ Lao cũ, trước 1986')+b('data-lao','moi','▶ Lao mới'))
       +row('Cú ném lịch sử', b('data-act','hohn','▶ Hohn, 104,80 m',True)+b('data-act','nadeem','▶ Nadeem, Paris 2024'))
       +row('Phạm lỗi', b('data-loi','bung','▶ Lao rơi bằng bụng',cls='hot')+b('data-loi','vach','▶ Quá vạch',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Ném lao: chạy đà, bước chéo, cắm chân trước rồi vung tay qua vai. Lao nam ít nhất 800 g, nữ 600 g, đầu phải chạm đất trước. Năm 1986 lao nam được dời trọng tâm ra trước nên chúc đầu sớm hơn. Bật JavaScript để xem minh họa.',
  src='Nguồn: lịch sử cây lao: <a href="https://worldathletics.org/news/feature/history-javelin-implement-specifications" rel="noopener">World Athletics</a>; luật và kích thước: <a href="https://worldathletics.org/disciplines/throwing/javelin-throw" rel="noopener">World Athletics</a> · Khuỷu tay: Hadley và cộng sự 2022 (<a href="https://doi.org/10.1016/j.jse.2021.10.003" rel="noopener">J Shoulder Elbow Surg</a>, qua PubMed) · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026). Đường bay trong hình là mô hình; độ dài 104,80 và 92,97 là số thật.',
  more=doc_tiep_dk('nem-lao-cho-nguoi-moi')),
 dict(slug='nem-ta-xich-cho-nguoi-moi', date='22/12/2026', data='nem-ta-xich', stage='stage-nem-ta-xich.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Ném tạ xích cho người mới: ôm quả tạ mà xoay | HLV Sức Khỏe',
  desc='Ném tạ xích (ném búa) cho người chưa biết gì: ba vòng hay bốn vòng, lực kéo mấy trăm ký, buông sớm và buông muộn, lồng lưới mười mét. Katzberg 84,70 mét ở Tokyo 2025, kỷ lục 86,74 của Sedykh từ 1986, kỷ lục Việt Nam 2026.',
  ogt='Ném tạ xích: ôm quả tạ mà xoay', ogd='Xoay ba hay bốn vòng, xem lực kéo tăng từng vòng, rồi buông sớm, đúng, muộn.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Ném tạ xích: <em>ôm quả tạ</em> mà xoay',
  dek='Cùng quả tạ 7,26 kg: đẩy thì được hai mươi ba mét, buộc dây rồi xoay thì hơn tám mươi. Bài này cho bạn xoay từng vòng, xem lực kéo lên hai tay, và thử buông sớm một phần mười vòng.',
  read='Đọc và thử 7–14 phút', stitle='Vòng ném và lồng lưới, nhìn từ trên xuống', ssub='Vòng ném đúng tỉ lệ · tốc độ từng vòng là mô hình · lực kéo tính từ khối lượng, tốc độ, bán kính',
  tools=row('Số vòng', b('data-vong','v3','▶ Ba vòng')+b('data-vong','v4','▶ Bốn vòng',True))
       +row('Lúc buông', b('data-tha','som','▶ Sớm một chút',cls='hot')+b('data-tha','dung','▶ Đúng lúc',True)+b('data-tha','muon','▶ Muộn một chút',cls='hot'))
       +row('Tokyo 2025', b('data-act','tokyo','▶ Bốn người quá 82 mét',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Ném tạ xích, còn gọi ném búa: quả tạ 7,26 kg (nữ 4 kg) buộc dây thép dài khoảng 1,2 m, xoay ba hoặc bốn vòng trong vòng tròn 2,135 m có lồng lưới rồi buông. Bật JavaScript để xem minh họa.',
  src='Nguồn: luật và kết quả Tokyo 2025: World Athletics · Sức cản không khí: Dapena và cộng sự 2003 (<a href="https://doi.org/10.1080/0264041031000070921" rel="noopener">J Sports Sci</a>); tốc độ quả tạ: Dapena và Feltner 1989 (<a href="https://doi.org/10.1016/0021-9290(89)90008-0" rel="noopener">J Biomech</a>), qua PubMed · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026) · Kỷ lục quốc gia 58,79 m: Dân trí, Tuổi Trẻ 11/2026. Tốc độ từng vòng trong hình là mô hình.',
  more=doc_tiep_dk('nem-ta-xich-cho-nguoi-moi')),
 dict(slug='nhay-sao-cho-nguoi-moi', date='22/12/2026', data='nhay-sao', stage='stage-nhay-sao.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Nhảy sào cho người mới: mỗi lần một xăng-ti-mét | HLV Sức Khỏe',
  desc='Nhảy sào cho người chưa biết gì: chạy đà, cắm sào, cuộn người, đẩy qua xà. Tốc độ đổi thành độ cao thế nào, sào tre và sào sợi thủy tinh, vì sao chạy chậm lại nguy hiểm. Duplantis 6,31 mét năm 2026, kỷ lục Việt Nam.',
  ogt='Nhảy sào: mỗi lần một xăng-ti-mét', ogd='Xem tốc độ chui vào cây sào rồi biến thành độ cao, từng nhịp một, từ sào tre tới 6,31 mét.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Nhảy sào: mỗi lần <em>một xăng-ti-mét</em>',
  dek='Mười lăm kỷ lục thế giới, mỗi lần cao thêm một xăng-ti-mét. Bài này cho bạn xem năng lượng đi từ chân vào cây sào rồi lên trời, thử sào tre, và hiểu vì sao chỗ nguy hiểm lại nằm dưới đất.',
  read='Đọc và thử 7–14 phút', stitle='Hố sào, nhìn ngang', ssub='Chiều cao đúng tỉ lệ · chuyển động dựng lại theo dạng chung · ba thanh năng lượng để minh họa',
  tools=row('Ai nhảy', b('data-ai','mondo','▶ Duplantis, 6,31',True)+b('data-ai','nu','▶ Isinbayeva, 5,06')+b('data-ai','viet','▶ Hoài Yên, 3,81')+b('data-ai','tre','▶ Sào tre, 4,77'))
       +row('Từng nhịp', b('data-buoc','b1','1. Đà')+b('data-buoc','b2','2. Cắm')+b('data-buoc','b3','3. Cuộn')+b('data-buoc','b4','4. Qua'))
       +row('Khi hỏng', b('data-loi','cham','▶ Chạy đà chậm',cls='hot')+b('data-loi','cham_xa','▶ Làm rơi xà',cls='hot'))
       +row('Kỷ lục', b('data-act','kyluc','▶ Mười lăm bậc',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy sào: chạy đà, cắm sào vào hố sâu khoảng 20 cm, sào cong rồi bật, người lộn ngược qua xà. Mỗi mức có ba lần thử. Kỷ lục thế giới nam 6,31 m, nữ 5,06 m. Bật JavaScript để xem minh họa.',
  src='Nguồn: Uppsala 12/3/2026: <a href="https://worldathletics.org/news/report/duplantis-breaks-world-pole-vault-record-in-uppsala" rel="noopener">World Athletics</a> · Tai nạn: Boden và cộng sự <a href="https://doi.org/10.1177/03635465010290011301" rel="noopener">2001</a>, <a href="https://doi.org/10.1177/0363546512446682" rel="noopener">2012</a>; chấn thương: Edouard và cộng sự <a href="https://doi.org/10.3389/fspor.2019.00020" rel="noopener">2019</a> (qua PubMed) · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026). Dáng người và cây sào trong hình là dựng lại, không phải phim đo.',
  more=doc_tiep_dk('nhay-sao-cho-nguoi-moi')),
 dict(slug='nhay-cao-cho-nguoi-moi', date='22/12/2026', data='nhay-cao', stage='stage-nhay-cao.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Nhảy cao cho người mới: chàng trai quay lưng lại | HLV Sức Khỏe',
  desc='Nhảy cao cho người chưa biết gì: cắt kéo, úp bụng, lưng qua xà kiểu Fosbury, vì sao trọng tâm có thể đi dưới xà, chạy đà chữ J, luật ba lần thử. Hai huy chương vàng Tokyo và trận nhảy phân định Paris. Kỷ lục Việt Nam, cách bắt đầu.',
  ogt='Nhảy cao: chàng trai quay lưng lại', ogd='Cùng một cú giậm, ba kiểu qua xà. Nhìn chấm xanh trọng tâm đi dưới thanh xà.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Nhảy cao: chàng trai <em>quay lưng</em> lại',
  dek='Năm 1968 một sinh viên quay lưng lại với thanh xà, cả khán đài cười, rồi cả thế giới nhảy theo. Bài này cho bạn giậm cùng một cú với ba kiểu, và nhìn trọng tâm lướt qua dưới xà.',
  read='Đọc và thử 7–14 phút', stitle='Thanh xà, nhìn dọc từ đầu này sang đầu kia', ssub='Đúng tỉ lệ · chấm xanh là trọng tâm · hình người giản lược, tư thế do máy dò',
  tools=row('Kiểu nhảy', b('data-kieu','cat','▶ Cắt kéo')+b('data-kieu','up','▶ Úp bụng')+b('data-kieu','lung','▶ Lưng qua xà',True))
       +row('Đà', b('data-act','da','▶ Vì sao chạy vòng'))
       +row('Phạm lỗi', b('data-loi','roi','▶ Xà rơi',cls='hot')+b('data-loi','haichan','▶ Giậm hai chân',cls='hot'))
       +row('Khi hòa', b('data-act','tokyo','▶ Tokyo: hai vàng',cls='hot')+b('data-act','paris','▶ Paris: nhảy tiếp',cls='hot'))
       +row('Xem', b('data-lop','tam','Trọng tâm',True)+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy cao: giậm bằng một chân, qua xà không làm rơi, ba lần hỏng liền thì dừng. Ba kiểu chính là cắt kéo, úp bụng và lưng qua xà. Kiểu lưng cong cho trọng tâm đi dưới xà. Bật JavaScript để xem minh họa.',
  src='Nguồn: Olympic Mexico 1968, Tokyo 2021, Paris 2024: World Athletics, Olympics.com, <a href="https://en.wikipedia.org/wiki/High_jump" rel="noopener">Wikipedia</a> · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026). Mức xà của ba kiểu trong hình tính từ hình người giản lược 11 điểm khối lượng, không phải số đo vận động viên.',
  more=doc_tiep_dk('nhay-cao-cho-nguoi-moi')),
 dict(slug='nhay-xa-cho-nguoi-moi', date='22/12/2026', data='nhay-xa', stage='stage-nhay-xa.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Nhảy xa cho người mới: loạt nhảy hay nhất vẫn thua | HLV Sức Khỏe',
  desc='Nhảy xa cho người chưa biết gì: chạy đà, giậm ván, ba kiểu trên không, vì sao góc tốt nhất chỉ khoảng 20 độ, đo từ đâu, thế nào là hỏng. Powell 8,95 mét và Carl Lewis ở Tokyo 1991. Kỷ lục Việt Nam và cách đo đà cho người mới.',
  ogt='Nhảy xa: loạt nhảy hay nhất vẫn thua', ogd='Chọn góc bay, chọn kiểu trên không, xem quá vạch một xăng-ti-mét, và cả đêm Tokyo 1991.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Nhảy xa: loạt nhảy hay nhất <em>vẫn thua</em>',
  dek='Bốn lần liền trên 8,80 mét, chưa ai làm được, và vẫn về nhì. Bài này cho bạn thử góc 15, 21, 45 độ, ba kiểu trên không, và phóng to mép ván nơi một phần ba số cú nhảy bị bỏ.',
  read='Đọc và thử 7–14 phút', stitle='Ván giậm và hố cát, nhìn ngang', ssub='Dài và cao cùng tỉ lệ · tốc độ và góc là giả định của mô hình · kết quả Tokyo 1991 là số thật',
  tools=row('Tokyo 1991', b('data-ai','powell','▶ Powell, 8,95 m',True)+b('data-act','tokyo','▶ Từng lượt với Lewis',cls='hot'))
       +row('Góc bay', b('data-goc','g15','15°')+b('data-goc','g21','21°')+b('data-goc','g45','45°'))
       +row('Trên không', b('data-bay','ngoi','▶ Ngồi')+b('data-bay','uon','▶ Ưỡn thân')+b('data-bay','keo','▶ Cắt kéo'))
       +row('Luật', b('data-act','van','▶ Phóng to mép ván')+b('data-loi','pham','▶ Quá vạch',cls='hot')+b('data-loi','tay','▶ Chống tay ra sau',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy xa: chạy đà, giậm một chân lên ván 20 cm, bay và rơi xuống hố cát. Đo từ mép ván tới vết chạm cát gần nhất. Mũi giày qua mép ván là hỏng. Góc bay tốt nhất chỉ hơn 20 độ. Bật JavaScript để xem minh họa.',
  src='Nguồn: Tokyo 1991: <a href="https://worldathletics.org/news/feature/mike-powell-long-jump-world-record-tokyo-1991-carl-lewis" rel="noopener">World Athletics</a> · Vùng giậm 40 cm: <a href="https://www.irishexaminer.com/sport/othersport/arid-41753544.html" rel="noopener">Irish Examiner</a> 12/2025 · Góc bay: Linthorne và cộng sự 2005 (<a href="https://doi.org/10.1080/02640410400022011" rel="noopener">J Sports Sci</a>, qua PubMed) · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026). Đường bay trong hình là mô hình.',
  more=doc_tiep_dk('nhay-xa-cho-nguoi-moi')),
 dict(slug='nhay-ba-buoc-cho-nguoi-moi', date='22/12/2026', data='nhay-ba-buoc', stage='stage-nhay-ba-buoc.js', pre='stage-chung.js stage-dien-kinh.js', three=False, back='#san-dien-kinh', backtxt='← Sân điền kinh',
  title='Nhảy ba bước cho người mới: hai kỷ lục trong hai mươi phút | HLV Sức Khỏe',
  desc='Nhảy ba bước (nhảy tam cấp) cho người chưa biết gì: cùng chân, khác chân, rồi vào cát; chia ba nhịp thế nào, sai chân là hỏng, lực dội gấp 15 lần cân nặng. Edwards 18,29 mét năm 1995. Kỷ lục Việt Nam và cách tập nhẹ trên cỏ.',
  ogt='Nhảy ba bước: hai kỷ lục trong hai mươi phút', ogd='Đếm chân: cùng, khác, cát. Chia mười tám mét làm ba nhịp và xem tham nhịp đầu thì mất gì.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Nhảy ba bước: hai kỷ lục trong <em>hai mươi phút</em>',
  dek='Một người đàn ông 71 ký phá kỷ lục thế giới, nghỉ hai mươi phút, rồi phá tiếp. Bài này giúp bạn đếm đúng chân, chia quãng đường làm ba, và hiểu vì sao mỗi lần chạm đất đều phải trả giá.',
  read='Đọc và thử 7–14 phút', stitle='Ván giậm, đường chạy và hố cát, nhìn ngang', ssub='Dài và cao cùng tỉ lệ · cách chia ba nhịp là giả định · tổng độ dài ghi tên người là số thật',
  tools=row('Ai nhảy', b('data-ai','edwards','▶ Edwards, 18,29 m',True)+b('data-ai','nu','▶ Vũ Thị Mến, 14,15 m'))
       +row('Chia ba nhịp', b('data-ti','can','Đều nhau')+b('data-ti','dau','Dồn nhịp đầu')+b('data-ti','cuoi','Để dành cuối')+b('data-ti','tham','▶ Quá tham',cls='hot'))
       +row('Luật', b('data-loi','saichan','▶ Rơi sai chân',cls='hot'))
       +row('Con số', b('data-act','luc','▶ Lực dội')+b('data-act','haimuoi','▶ Hai mươi phút',cls='hot')+b('data-act','motcm','▶ Hơn nhau 1 cm',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Nhảy ba bước: giậm chân nào thì nhịp một rơi xuống đúng chân đó, nhịp hai rơi xuống chân kia, nhịp ba bay vào hố cát. Ván cách hố cát 13 m (nam) hoặc 11 m (nữ) ở giải lớn. Bật JavaScript để xem minh họa.',
  src='Nguồn: Gothenburg 7/8/1995: World Athletics, <a href="https://en.wikipedia.org/wiki/Triple_jump" rel="noopener">Wikipedia</a> · Lực và thời gian tiếp đất: Perttunen và cộng sự 2000 (<a href="https://doi.org/10.1080/026404100402421" rel="noopener">J Sports Sci</a>, qua PubMed) · Kỷ lục thế giới và Việt Nam: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a>, báo chí trong nước (xem 12/2026) · Đại hội Thể thao toàn quốc 2026: <a href="https://thethao.sggp.org.vn/nhieu-ky-luc-trong-ngay-ap-chot-mon-dien-kinh-post884468.html" rel="noopener">SGGP</a>. Tỉ lệ ba nhịp trong hình là giả định.',
  more=doc_tiep_dk('nhay-ba-buoc-cho-nguoi-moi')),
 dict(slug='the-hinh-cho-nguoi-moi', date='22/12/2026', data='the-hinh', stage='stage-the-hinh.js', pre='stage-chung.js', three=False, back='#phong-tap', backtxt='← Phòng tập',
  title='Thể hình cho người mới: điểm càng thấp càng thắng | HLV Sức Khỏe',
  desc='Thể hình (bodybuilding) cho người chưa biết gì: bảy thế bắt buộc, giám khảo nhìn gì, cách tính điểm theo thứ hạng, các nội dung thi. Vì sao Samson Dauda thắng đêm chung kết Mr. Olympia 2026 mà vẫn về nhì. Thể hình Việt Nam và giải nào để xem.',
  ogt='Thể hình: điểm càng thấp càng thắng', ogd='Tự xem bảy thế bắt buộc, đổi ba kiểu thân hình, và cộng lại bảng điểm Mr. Olympia 2026.',
  kicker='Thể thao · Thể hình · Cho người mới', h1='Thể hình: điểm <em>càng thấp</em> càng thắng',
  dek='Trên sân khấu không ai nâng tạ. Người ta đứng, gồng, và được xếp hạng. Bài này cho bạn xem bảy thế bắt buộc, học cách nhìn như giám khảo, rồi tự cộng bảng điểm của một đêm mà người thắng chung kết lại về nhì.',
  read='Đọc và thử 6–12 phút', stitle='Sân khấu và bàn giám khảo', ssub='Hình nhân tượng trưng làm bảy thế · bảng điểm Olympia 2026 là số thật',
  tools=row('Bảy thế', b('data-pose','haitay','1 Gập tay trước',True)+b('data-pose','xotruoc','2 Xòe xô trước')+b('data-pose','nguc','3 Ngực ngang')+b('data-pose','lung2','4 Gập tay sau')+b('data-pose','xosau','5 Xòe xô sau')+b('data-pose','taysau','6 Tay sau')+b('data-pose','bung','7 Bụng và đùi'))
       +row('Thân hình', b('data-dang','candoi','Cân đối',True)+b('data-dang','chanque','Bỏ quên chân',cls='hot')+b('data-dang','bungto','Bụng phình',cls='hot'))
       +row('Chấm điểm', b('data-diem','walker','▶ Olympia 2026',cls='hot')+b('data-diem','doiluat','▶ Đổi luật')+b('data-diem','bophieu','Bỏ phiếu lệch')+b('data-diem','thienvi','Một người thiên vị')),
  noscript='Thể hình chấm bằng thứ hạng: mỗi giám khảo xếp từ 1 trở đi, cộng lại, ai ít điểm nhất thắng. Nam thi bảy thế bắt buộc; giám khảo nhìn khối lượng cơ, cân đối và độ nét. Bật JavaScript để xem minh họa.',
  src='Nguồn: <a href="https://fitnessvolt.com/2026-mr-olympia-scorecard-explained/" rel="noopener">Fitness Volt: bảng điểm Mr. Olympia 2026</a> · <a href="https://ifbb.com/wp-content/uploads/2025/07/Mens-Bodybuilding-Rules-2026-1.pdf" rel="noopener">IFBB: luật thể hình nam 2026</a> · <a href="https://barbend.com/news/first-bodybuilding-show-eugen-sandow/" rel="noopener">BarBend: cuộc thi của Sandow, 1901</a> · <a href="https://en.wikipedia.org/wiki/Mr._Olympia" rel="noopener">Wikipedia: Mr. Olympia</a> · <a href="https://doi.org/10.2478/hukin-2021-0082" rel="noopener">Chappell và cộng sự, 2021</a> (PubMed) · <a href="https://vnexpress.net/pham-van-mach-vo-dich-the-gioi-o-tuoi-50-5152972.html" rel="noopener">VnExpress</a> và <a href="https://vtv.vn/the-thao/o-tuoi-50-pham-van-mach-co-lan-thu-8-vo-dich-the-gioi-100261207150019361.htm" rel="noopener">VTV: Phạm Văn Mách, 6/12/2026</a> · <a href="https://baodongnai.com.vn/the-thao/202411/viet-nam-lan-dau-tien-nhat-toan-doan-giai-vo-dich-the-hinh-va-fitness-the-gioi-c086dde/" rel="noopener">Báo Đồng Nai: nhất toàn đoàn 2024</a> · <a href="https://fitnessvolt.com/2027-mr-olympia-announces-official-date-and-location/" rel="noopener">Mr. Olympia 2027</a> · <a href="https://arnoldsports.com/" rel="noopener">Arnold Sports Festival 2027</a> · <a href="https://thethao.sggp.org.vn/viet-nam-dang-cai-giai-the-hinh-chau-a-2027-post878231.html" rel="noopener">SGGP: giải châu Á 2027</a> · <a href="https://www.bbs.bt/244416/" rel="noopener">BBS: giải thế giới 2027 ở Bhutan</a>. Lịch giải xem lại trước ngày thi đấu.',
  more=doc_tiep_gym('the-hinh-cho-nguoi-moi')),
 dict(slug='tap-ta-cho-nguoi-moi', date='22/12/2026', data='tap-ta', stage='stage-tap-ta.js', pre='stage-chung.js', three=False, back='#phong-tap', backtxt='← Phòng tập',
  title='Tập tạ cho người mới: năm động tác, tám tuần | HLV Sức Khỏe',
  desc='Tập tạ cho người mới vào phòng gym: squat, deadlift, đẩy ngực, chèo tạ, đẩy vai. Xem cánh tay đòn tới hông và gối, ba lỗi hay gặp, lịch tập tám tuần, khi nào tăng tạ, tập nặng có nguy hiểm không.',
  ogt='Tập tạ: năm động tác, tám tuần', ogd='Xem người nâng tạ nhìn ngang, đổi mức tạ, để tạ trôi ra trước mười xăng-ti-mét và xem lưng trả giá.',
  kicker='Thể hình · Tập luyện · Cho người mới', h1='Tập tạ: <em>năm động tác</em>, tám tuần',
  dek='Phòng tập có cả trăm máy, người mới chỉ cần năm động tác. Bài này cho bạn nhìn chúng như một kỹ sư: thanh tạ đi đường nào, cách khớp bao xa, và vì sao mười xăng-ti-mét có thể bằng hai mươi tư ký.',
  read='Đọc và thử 6–12 phút', stitle='Người nâng tạ, nhìn ngang', ssub='Vạch đỏ: khoảng cách tới hông hoặc vai · vạch xanh: tới gối · số do tạ tạo ra',
  tools=row('Động tác', b('data-bai','squat','▶ Squat',True)+b('data-bai','dead','▶ Deadlift')+b('data-bai','bench','▶ Đẩy ngực')+b('data-bai','row','▶ Chèo tạ')+b('data-bai','ohp','▶ Đẩy vai'))
       +row('Kỹ thuật', b('data-loi','dung','Đúng',True)+b('data-loi','lech','Tạ trôi ra trước',cls='hot')+b('data-loi','cong','Lưng cong',cls='hot'))
       +row('Mức tạ', b('data-ta','ta20','20 kg')+b('data-ta','ta60','60 kg',True)+b('data-ta','ta100','100 kg'))
       +row('Lịch tập', b('data-act','tamtuan','▶ Tám tuần đầu')),
  noscript='Năm động tác gốc: squat, deadlift, đẩy ngực, chèo tạ, đẩy vai. Ba buổi một tuần, 3 hiệp 8 – 10 lần, giữ tạ trên giữa bàn chân, thêm 2,5 kg khi còn chừa được hai, ba cái. Bật JavaScript để xem minh họa.',
  src='Nguồn: <a href="https://vnexpress.net/pham-van-mach-vo-dich-the-gioi-o-tuoi-50-5152972.html" rel="noopener">VnExpress</a> và <a href="https://vtv.vn/the-thao/o-tuoi-50-pham-van-mach-co-lan-thu-8-vo-dich-the-gioi-100261207150019361.htm" rel="noopener">VTV: Phạm Văn Mách, 6/12/2026</a> · Nghiên cứu tra qua PubMed: <a href="https://doi.org/10.1007/s40279-016-0575-0" rel="noopener">Keogh và Winwood, 2017: chấn thương</a> · <a href="https://doi.org/10.1136/bjsports-2021-105061" rel="noopener">Momma và cộng sự, 2022: tập sức mạnh và tử vong</a> · <a href="https://doi.org/10.1080/02640414.2018.1555906" rel="noopener">Schoenfeld và cộng sự, 2019: số buổi mỗi tuần</a> · <a href="https://fitnessvolt.com/2027-mr-olympia-announces-official-date-and-location/" rel="noopener">Mr. Olympia 2027</a> · <a href="https://arnoldsports.com/" rel="noopener">Arnold Sports Festival 2027</a> · <a href="https://thethao.sggp.org.vn/viet-nam-dang-cai-giai-the-hinh-chau-a-2027-post878231.html" rel="noopener">SGGP: giải châu Á 2027</a>. Lịch tám tuần là gợi ý của người viết theo nguyên tắc tăng dần, không phải giáo án của một nghiên cứu. Lịch giải xem lại trước ngày thi đấu.',
  more=doc_tiep_gym('tap-ta-cho-nguoi-moi')),
 dict(slug='co-lon-len-the-nao', date='22/12/2026', data='co-lon-len', stage='stage-co-lon-len.js', pre='stage-chung.js', three=False, back='#phong-tap', backtxt='← Phòng tập',
  title='Cơ lớn lên thế nào: mấy cái cuối cùng | HLV Sức Khỏe',
  desc='Cơ bắp lớn lên thế nào: tập nặng hay nhẹ, dừng trước kiệt sức mấy cái, bao nhiêu hiệp mỗi tuần, nghỉ bao lâu. Từ công thức 3 × 10 của bác sĩ DeLorme tới tổng hợp 67 nghiên cứu, giải thích dễ hiểu có minh họa.',
  ogt='Cơ lớn lên thế nào: mấy cái cuối cùng', ogd='Đổi mức tạ, dừng sớm hay tới kiệt sức, xem sợi cơ nào thức dậy, rồi kéo số hiệp mỗi tuần.',
  kicker='Thể hình · Khoa học tập luyện', h1='Cơ lớn lên thế nào: <em>mấy cái cuối cùng</em>',
  dek='Công thức “3 hiệp 10 lần” ra đời trong bệnh viện quân y, không phải trong phòng tập. Tám mươi năm sau, khoa học giữ lại điều gì của nó? Bài này cho bạn chạy thử một hiệp, dừng sớm, dừng muộn, và xem sợi cơ nào chịu thức dậy.',
  read='Đọc và thử 6–12 phút', stitle='Một hiệp tập, từng lần một', ssub='Trên: tốc độ thanh tạ · Dưới: sợi cơ được gọi · mô hình đơn giản, không phải số đo',
  tools=row('Mức tạ', b('data-ta','t30','Nhẹ 30%')+b('data-ta','t60','Vừa 60%')+b('data-ta','t80','Nặng 80%',True))
       +row('Dừng khi', b('data-dung','d0','Kiệt sức',cls='hot')+b('data-dung','d2','Chừa 2 cái',True)+b('data-dung','d6','Chừa 6 cái',cls='hot'))
       +row('Hiệp mỗi tuần', b('data-set','s4','4 hiệp')+b('data-set','s10','10 hiệp')+b('data-set','s20','20 hiệp'))
       +row('Lịch sử', b('data-act','delorme','▶ 3 × 10 của DeLorme')),
  noscript='Cơ lớn lên khi các sợi cơ bị kéo căng gần hết sức, lặp lại nhiều tuần, kèm ăn đủ và ngủ đủ. Tạ nặng hay nhẹ đều được nếu tập gần kiệt sức; nhắm khoảng 10 hiệp mỗi nhóm cơ mỗi tuần, chừa một, hai cái. Bật JavaScript để xem minh họa.',
  src='Nguồn (tra qua PubMed): <a href="https://doi.org/10.1519/JSC.0b013e31825adcb4" rel="noopener">Todd và cộng sự, 2012: DeLorme</a> · <a href="https://doi.org/10.1519/JSC.0000000000002200" rel="noopener">Schoenfeld và cộng sự, 2017: tạ nặng, tạ nhẹ</a> · <a href="https://doi.org/10.1080/02640414.2016.1210197" rel="noopener">Schoenfeld và cộng sự, 2017: số hiệp</a> · <a href="https://doi.org/10.1007/s40279-025-02344-w" rel="noopener">Pelland và cộng sự, 2025: 67 nghiên cứu</a> · <a href="https://doi.org/10.1007/s40279-022-01784-y" rel="noopener">Refalo và cộng sự, 2023</a> · <a href="https://doi.org/10.1007/s40279-024-02069-2" rel="noopener">Robinson và cộng sự, 2024</a> · <a href="https://doi.org/10.3389/fspor.2024.1429789" rel="noopener">Singer và cộng sự, 2024: nghỉ giữa hiệp</a> · <a href="https://doi.org/10.1080/07420528.2019.1567524" rel="noopener">Grgic và cộng sự, 2019: giờ tập</a> · <a href="https://npcnewsonline.com/2027-npc-world-natural-championships/1071396/" rel="noopener">NPC World Natural 2027</a> · <a href="https://arnoldsports.com/" rel="noopener">Arnold Sports Festival 2027</a> · <a href="https://thethao.sggp.org.vn/viet-nam-dang-cai-giai-the-hinh-chau-a-2027-post878231.html" rel="noopener">SGGP: giải châu Á 2027</a>. Số lần, phần trăm sợi cơ và đường cong trong minh họa là mô hình của người viết. Lịch giải xem lại trước ngày thi đấu.',
  more=doc_tiep_gym('co-lon-len-the-nao')),
 dict(slug='an-de-len-co', date='22/12/2026', data='an-len-co', stage='stage-an-len-co.js', pre='stage-chung.js', three=False, back='#phong-tap', backtxt='← Phòng tập',
  title='Ăn để lên cơ: chậm mà được nhiều hơn | HLV Sức Khỏe',
  desc='Ăn gì để tăng cơ, giảm mỡ: bao nhiêu gam đạm mỗi ngày, ăn dư bao nhiêu khi xây cơ, giảm cân nhanh hay chậm để giữ cơ, thực đơn món Việt đủ đạm, thực phẩm bổ sung nào đáng tiền. Có tính theo cân nặng.',
  ogt='Ăn để lên cơ: chậm mà được nhiều hơn', ogd='Chọn cân nặng, chọn mùa xây hay mùa gọt, xem 12 tuần cơ và mỡ thay đổi, và dựng một ngày ăn món Việt đủ đạm.',
  kicker='Thể hình · Dinh dưỡng', h1='Ăn để lên cơ: <em>chậm</em> mà được nhiều hơn',
  dek='Hai nhóm vận động viên cùng giảm bằng ấy cân. Một nhóm đi chậm, và lên thêm cơ. Bài này cho bạn chọn cân nặng của mình, thử đi nhanh, đi chậm, rồi dựng một ngày ăn đủ đạm bằng món trong bếp nhà.',
  read='Đọc và thử 6–12 phút', stitle='Mười hai tuần và một mâm cơm', ssub='Xanh: khối nạc · vàng: mỡ · ước lượng cho người mới tập, khỏe mạnh',
  tools=row('Cân nặng', b('data-can','c50','50 kg')+b('data-can','c60','60 kg',True)+b('data-can','c70','70 kg')+b('data-can','c80','80 kg'))
       +row('Mục tiêu', b('data-muc','tang','▶ Xây cơ',True)+b('data-muc','giu','▶ Giữ cân')+b('data-muc','giam','▶ Giảm mỡ'))
       +row('Tốc độ', b('data-nhip','cham','Chậm',True)+b('data-nhip','nhanh','Nhanh',cls='hot'))
       +row('Xem thêm', b('data-act','com','Một ngày ăn món Việt')+b('data-act','nauy','▶ Thí nghiệm Oslo',cls='hot')),
  noscript='Đạm khoảng 1,6 g cho mỗi kg cân nặng mỗi ngày. Xây cơ: ăn dư 5 – 10%. Giảm mỡ: khoảng 0,5 – 0,7% cân nặng mỗi tuần, vẫn tập tạ. Bật JavaScript để tính theo cân nặng.',
  src='Nguồn (tra qua PubMed): <a href="https://doi.org/10.1123/ijsnem.21.2.97" rel="noopener">Garthe và cộng sự, 2011: giảm nhanh, giảm chậm</a> · <a href="https://doi.org/10.1136/bjsports-2017-097608" rel="noopener">Morton và cộng sự, 2018: đạm</a> · <a href="https://doi.org/10.1186/s40798-023-00651-y" rel="noopener">Helms và cộng sự, 2023: ăn dư</a> · <a href="https://doi.org/10.1186/1550-2783-11-20" rel="noopener">Helms và cộng sự, 2014: chuẩn bị thi đấu tự nhiên</a> · <a href="https://doi.org/10.1097/MD.0000000000008251" rel="noopener">Lee và cộng sự, 2017: ca bệnh sau ngày thi</a> · <a href="https://thethao.sggp.org.vn/viet-nam-dang-cai-giai-the-hinh-chau-a-2027-post878231.html" rel="noopener">SGGP: giải châu Á 2027</a> · <a href="https://www.bbs.bt/244416/" rel="noopener">BBS: giải thế giới 2027 ở Bhutan</a> · <a href="https://fitnessvolt.com/2027-mr-olympia-announces-official-date-and-location/" rel="noopener">Mr. Olympia 2027</a>. Lượng đạm trong món ăn là số làm tròn; đường 12 tuần là ước lượng của người viết. Lịch giải xem lại trước ngày thi đấu.',
  more=doc_tiep_gym('an-de-len-co')),
 dict(slug='the-hinh-sach-va-duong-tat', date='22/12/2026', data='duong-tat', stage='stage-duong-tat.js', pre='stage-chung.js', three=False, back='#phong-tap', backtxt='← Phòng tập',
  title='Thể hình sạch và cái giá của đường tắt | HLV Sức Khỏe',
  desc='Steroid tăng cơ có tác dụng thật không, và cái giá là gì: tim, khả năng làm bố, nguy cơ đột tử. Siết nước trước giờ thi nguy hiểm thế nào. Số liệu từ NEJM, JAMA, Circulation, kể dễ hiểu cho người trẻ và cha mẹ.',
  ogt='Thể hình sạch và cái giá của đường tắt', ogd='Xem năm nghiên cứu bằng hình: cơ đùi sau 10 tuần, trái tim sau nhiều năm, và mỗi chấm là một người.',
  kicker='Thể hình · An toàn', h1='Thể hình sạch và <em>cái giá</em> của đường tắt',
  dek='Nói “thuốc tăng cơ vô ích” là nói dối, và người trẻ biết ngay. Bài này nói thật cả hai phần: thuốc cho được gì trong mười tuần, và lấy đi gì trong mười năm. Không dọa, không dạy cách dùng, chỉ có số liệu và người thật đằng sau số liệu.',
  read='Đọc và xem 6–12 phút', stitle='Năm nghiên cứu, vẽ lại thành hình', ssub='Số liệu đã công bố, ghi nguồn trên từng hình · riêng siết nước là mô hình',
  tools=row('Phần được', b('data-nc','nejm','▶ Cơ sau 10 tuần',True))
       +row('Phần mất', b('data-nc','tim','▶ Trái tim',cls='hot')+b('data-nc','tinh','▶ Tinh trùng',cls='hot')+b('data-nc','thapnien','1.000 người Đan Mạch',cls='hot')+b('data-nc','chuyen','Chuyên nghiệp, nghiệp dư'))
       +row('Tuần thi', b('data-nc','nuoc','Siết nước (bấm nhiều lần)',cls='hot')),
  noscript='Steroid đồng hóa làm cơ to lên thật, nhưng dùng lâu gắn với tim bơm yếu, mảng vữa mạch vành, giảm tinh trùng và tỉ lệ tử vong cao gần gấp ba. Siết nước và thuốc lợi tiểu trước giờ thi có thể gây chết người. Bật JavaScript để xem hình.',
  src='Nguồn (tra qua PubMed): <a href="https://doi.org/10.1056/NEJM199607043350101" rel="noopener">Bhasin và cộng sự, NEJM 1996</a> · <a href="https://doi.org/10.1161/CIRCULATIONAHA.116.026945" rel="noopener">Baggish và cộng sự, Circulation 2017</a> · <a href="https://doi.org/10.1093/humrep/deaa366" rel="noopener">Smit và cộng sự, Human Reproduction 2021</a> · <a href="https://doi.org/10.1001/jama.2024.3180" rel="noopener">Windfeld-Mathiasen và cộng sự, JAMA 2024</a> · <a href="https://doi.org/10.1093/eurheartj/ehaf285" rel="noopener">Vecchiato và cộng sự, European Heart Journal 2025</a> · <a href="https://doi.org/10.1186/1550-2783-11-20" rel="noopener">Helms và cộng sự, 2014: siết nước</a> · <a href="https://npcnewsonline.com/2027-npc-world-natural-championships/1071396/" rel="noopener">NPC World Natural 2027</a> · <a href="https://www.naturalbodybuilding.com/events-schedule/" rel="noopener">INBA/PNBA</a> · <a href="https://worldnaturalbb.com/international-events/" rel="noopener">WNBF</a>. Bài không thay lời khuyên của bác sĩ.',
  more=doc_tiep_gym('the-hinh-sach-va-duong-tat')),
 dict(slug='bong-nem-cho-nguoi-moi', date='22/12/2026', data='bong-nem', stage='stage-bong-nem.js', pre='stage-chung.js', three=False, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Bóng ném cho người mới: bay qua vạch 6 mét | HLV Sức Khỏe',
  desc='Bóng ném cho người chưa biết gì: vòng 6 m, ba bước ba giây, ném 7 m, phạt 2 phút, chơi tiêu cực, phòng ngự 6–0 và 5–1. Xem lại sáu giây cuối trận Đức – Pháp ở Olympic Paris. Bóng ném ở Việt Nam và giải nào để xem.',
  ogt='Bóng ném: bay qua vạch 6 mét', ogd='Tự xem nhảy ném hợp lệ, giẫm vòng, bốn bước, phạm luật chơi tiêu cực, và sáu giây cuối trận Đức – Pháp trên sân minh họa.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Bóng ném: bay qua <em>vạch 6 mét</em>',
  dek='Mặt sàn trong vòng 6 mét là chỗ cấm, nhưng khoảng không phía trên thì không. Cả môn bóng ném nằm trong kẽ hở ấy. Bài này cho bạn xem từng pha: bay thế nào là hợp lệ, vì sao bước thứ tư là mất bóng, và sáu giây cuối của một trận tứ kết Olympic.',
  read='Đọc và thử 6–12 phút', stitle='Nửa sân bóng ném · 20 × 20 m', ssub='Nhìn từ trên xuống, sân đúng tỉ lệ · người và bóng phóng to · xanh tấn công, cam phòng ngự',
  tools=row('Tấn công', b('data-scen','nhay','▶ Nhảy ném',True)+b('data-scen','canh','▶ Ném từ cánh')+b('data-scen','phan','▶ Phản công nhanh')+b('data-scen','bay7','▶ Ném 7 mét'))
       +row('Lỗi', b('data-scen','dam','▶ Giẫm vòng 6 m',cls='hot')+b('data-scen','buoc','▶ Bốn bước',cls='hot')+b('data-scen','bi','▶ Chơi tiêu cực',cls='hot'))
       +row('Phòng ngự', b('data-def','d60','6–0',True)+b('data-def','d51','5–1'))
       +row('Paris 2024', b('data-scen','sau','▶ Sáu giây cuối Đức – Pháp',cls='hot'))
       +row('Xem', b('data-act','play','▶ Xem lại',cls='hot')+b('data-layer','do','⏱ Thời gian bóng bay')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bóng ném: mỗi đội 7 người, sân 40 × 20 m, hai hiệp 30 phút. Chỉ thủ môn được chạm sàn trong vòng 6 m; người tấn công được nhảy qua và ném khi còn trên không. Cầm bóng tối đa ba bước, ba giây. Bật JavaScript để xem minh họa.',
  src='Nguồn: <a href="https://www.ihf.info/media-center/news/new-rules-be-enforced-handball-1-july-2022" rel="noopener">IHF: luật mới từ 1/7/2022</a> (chơi tiêu cực còn 4 đường chuyền, vòng giao bóng, ném trúng đầu thủ môn) · <a href="https://www.ihf.info/competitions/men/308/the-olympic-games-paris-2024/159985/news/185975" rel="noopener">IHF: tứ kết Đức – Pháp 35–34, Paris 2024</a> · <a href="https://baovanhoa.vn/bong-nem-viet-nam-lap-ky-tich-voi-4-hcv-tai-giai-dong-nam-a-2026.html" rel="noopener">Báo Văn Hóa: giải Đông Nam Á 2026</a> · Lịch 2027 theo IHF, xem lại trước ngày thi đấu. Vị trí cầu thủ trong minh họa là dựng lại.',
  more=doc_tiep('bong-nem-cho-nguoi-moi')),
 dict(slug='bong-bau-duc-my-cho-nguoi-moi', date='22/12/2026', data='bong-bau-duc-my', stage='stage-bong-bau-duc.js', pre='stage-chung.js', three=False, back='#san-bong', backtxt='← Sân bóng',
  title='Football kiểu Mỹ cho người mới: bốn lượt, mười yard | HLV Sức Khỏe',
  desc='Football kiểu Mỹ (bóng bầu dục Mỹ) cho người chưa biết gì: bốn lượt đi mười yard, touchdown 6 điểm, đá cột 3 điểm, punt, interception. Tự gọi chiến thuật trên sân minh họa. Super Bowl LI từ 3–28 thành 34–28. Flag football không va chạm và chuyện chấn động não.',
  ogt='Football kiểu Mỹ: bốn lượt, mười yard', ogd='Bạn là người gọi bài: chạy, chuyền ngắn, chuyền dài, đá cột hay trả bóng. Xem lại Super Bowl 3–28 thành 34–28.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Football kiểu Mỹ: <em>bốn lượt</em>, mười yard',
  dek='Trông thì như hai đám người lao vào nhau. Nhìn kỹ thì giống cờ: mỗi lượt dừng lại, hai bên cùng xếp quân, rồi cùng lật bài. Bài này cho bạn ngồi ghế người gọi chiến thuật, từng lượt một.',
  read='Đọc và thử 6–12 phút', stitle='Sân football · 100 yard và hai vùng cuối', ssub='Nhìn từ trên xuống, sân đúng tỉ lệ · 1 yard = 0,91 m · kết quả từng lượt là ngẫu nhiên có chọn lọc',
  tools=row('Gọi bài', b('data-play','chay','▶ Chạy',cls='hot')+b('data-play','ngan','▶ Chuyền ngắn',cls='hot')+b('data-play','dai','▶ Chuyền dài',cls='hot'))
       +row('Lượt 4', b('data-play','cot','▶ Đá cột (3 điểm)')+b('data-play','punt','▶ Đá trả bóng (punt)'))
       +row('Tình huống', b('data-set','moi','Đợt mới')+b('data-set','bon','Lượt 4, còn 2 yard')+b('data-set','gan','Sáu yard cuối')+b('data-set','cuop','▶ Bị cướp bóng',cls='hot'))
       +row('Super Bowl LI', b('data-set','sb','▶ Từ 3–28 thành 34–28',cls='hot')),
  noscript='Football kiểu Mỹ: 11 người mỗi đội, bốn lượt để tiến 10 yard. Touchdown 6 điểm, thử thêm 1 hoặc 2 điểm, đá qua cột 3 điểm, safety 2 điểm. Bật JavaScript để tự gọi chiến thuật.',
  src='Nguồn: <a href="https://en.wikipedia.org/wiki/Super_Bowl_LI" rel="noopener">Super Bowl LI (Wikipedia)</a>: diễn biến điểm, số liệu Brady, White · Flag football ở Los Angeles 2028: olympics.com · Mez và cộng sự, JAMA 2017 (mẫu não hiến tặng, không đại diện cho mọi người chơi) · Luật rút gọn theo NFL. Số yard mỗi lượt trong minh họa bốc từ danh sách rút gọn.',
  more=doc_tiep('bong-bau-duc-my-cho-nguoi-moi')),
 dict(slug='khuc-con-cau-cho-nguoi-moi', date='22/12/2026', data='khuc-con-cau', stage='stage-khuc-con-cau.js', pre='stage-chung.js', three=False, back='#san-bong', backtxt='← Sân bóng',
  title='Khúc côn cầu cho người mới: trên băng và trên cỏ | HLV Sức Khỏe',
  desc='Khúc côn cầu trên băng và trên cỏ cho người chưa biết gì: việt vị vạch xanh, icing, chơi hơn người, thay ca 45 giây; vòng sút, phạt góc ngắn, bóng chạm chân. Bàn thắng vàng Mỹ – Canada ở Olympic 2026. Môn này ở Việt Nam và giải nào để xem.',
  ogt='Khúc côn cầu: một cây gậy, hai mặt sân', ogd='Bấm từng tình huống trên sân băng và sân cỏ: việt vị, icing, power play, phạt góc, và bàn thắng vàng Olympic 2026.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Khúc côn cầu: một cây gậy, <em>hai mặt sân</em>',
  dek='Một bên là đĩa cao su trên băng, sáu người, thay ca sau 45 giây. Một bên là quả bóng cứng trên cỏ, mười một người, cấm dùng chân. Hai môn chung một cái tên tiếng Việt, và bài này giúp bạn xem được cả hai.',
  read='Đọc và thử 6–12 phút', stitle='Sân băng 60 × 26 m · sân cỏ 91,4 × 55 m', ssub='Nhìn từ trên xuống · mỗi sân đúng tỉ lệ riêng · xanh tấn công, cam phòng ngự',
  tools=row('Sân', b('data-san','bang','Trên băng')+b('data-san','co','Trên cỏ'))
       +row('Trên băng', b('data-scen','vietvi','▶ Việt vị',True,'hot')+b('data-scen','icing','▶ Icing',cls='hot')+b('data-scen','phat','▶ Chơi hơn người')+b('data-scen','doi','▶ Thay ca'))
       +row('Trên cỏ', b('data-scen','vong','▶ Sút trong vòng')+b('data-scen','ngoai','▶ Sút ngoài vòng',cls='hot')+b('data-scen','goc','▶ Phạt góc ngắn')+b('data-scen','chan','▶ Bóng chạm chân',cls='hot'))
       +row('Olympic 2026', b('data-scen','ot','▶ Bàn thắng vàng Mỹ – Canada',cls='hot'))
       +row('Xem', b('data-act','play','▶ Xem lại',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Khúc côn cầu trên băng: 6 người mỗi đội kể cả thủ môn, ba hiệp 20 phút, phạt lỗi nhỏ 2 phút. Trên cỏ: 11 người, bốn hiệp 15 phút, chỉ tính bàn sút trong vòng 14,63 m. Bật JavaScript để xem từng tình huống.',
  src='Nguồn: luật rút gọn theo IIHF và FIH · Chung kết nam Milano Cortina 22/2/2026: nhl.com · World Cup trên cỏ 8/2026: FIH · Khúc côn cầu ở Việt Nam: VOV World và Liên đoàn Hockey TP.HCM · Lịch 2027 theo IIHF, EuroHockey, xem lại trước ngày thi đấu. Vị trí cầu thủ trong minh họa là dựng lại.',
  more=doc_tiep('khuc-con-cau-cho-nguoi-moi')),
 dict(slug='bi-sat-cho-nguoi-moi', date='22/12/2026', data='bi-sat', stage='stage-bi-sat.js', pre='stage-chung.js', three=False, back='#san-co', backtxt='← Bãi cỏ',
  title='Bi sắt cho người mới: ai gần hơn bi gỗ | HLV Sức Khỏe',
  desc='Bi sắt (pétanque) cho người chưa biết gì: đứng trong vòng, ai xa hơn thì ném tiếp, đếm điểm, tới 13. Lăn, nửa bổng, bổng, bắn và carreau. Đấu thử một đợt với máy. Bi sắt nữ Việt Nam vô địch thế giới và giải nào để xem.',
  ogt='Bi sắt: gần hơn một gang tay', ogd='Đấu thử một đợt ba bi với máy: lăn, nửa bổng, bổng hay bắn. Tập đếm điểm và xem cú carreau.',
  kicker='Thể thao · Chính xác · Cho người mới', h1='Bi sắt: <em>gần hơn</em> một gang tay',
  dek='Không cần chạy, không cần trẻ, không cần sân đẹp. Chỉ cần đứng yên trong một vòng tròn và ném viên bi của mình gần bi gỗ hơn người kia. Bài này cho bạn đấu thử một đợt với máy, rồi học cách đếm điểm mà không cãi nhau.',
  read='Đọc và thử 5–10 phút', stitle='Sân bi sắt · bi gỗ cách 6–10 m', ssub='Trên: nhìn ngang, thấy đường bay · Dưới: nhìn từ trên, thấy chỗ bi dừng · độ lệch tay là ngẫu nhiên',
  tools=row('Ném', b('data-nem','lan','▶ Lăn')+b('data-nem','nua','▶ Nửa bổng')+b('data-nem','bong','▶ Bổng')+b('data-nem','ban','▶ Bắn',cls='hot'))
       +row('Mặt sân', b('data-mat','cung','Đất nện',True)+b('data-mat','soi','Sỏi'))
       +row('Xem mẫu', b('data-mau','carreau','▶ Carreau',cls='hot')+b('data-mau','truot','▶ Bắn trượt',cls='hot')+b('data-mau','dem','Cách đếm điểm'))
       +row('Trận', b('data-mau','moi','Đợt mới')+b('data-layer','vong','◎ Vòng tính điểm')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Bi sắt: đứng trong vòng tròn, ném bi sắt gần bi gỗ cách 6–10 m. Đội đang xa hơn ném tiếp. Hết bi, đội gần nhất được một điểm cho mỗi bi gần hơn bi tốt nhất của đối phương. Tới 13 điểm là thắng. Bật JavaScript để chơi thử.',
  src='Nguồn: luật rút gọn theo FIPJP (bi 70,5–80 mm, 650–800 g; bi gỗ 30 mm; 6–10 m; 13 điểm) · Lịch sử La Ciotat: <a href="https://en.wikipedia.org/wiki/P%C3%A9tanque" rel="noopener">Pétanque (Wikipedia)</a> · Giải vô địch thế giới nữ 2025: Báo Lào Cai, VietnamPlus · Lịch 2027 theo FIPJP, xem lại trước ngày thi đấu. Độ lệch của các kiểu ném trong minh họa là giá trị giả định.',
  more=doc_tiep('bi-sat-cho-nguoi-moi')),
 dict(slug='ban-cung-cho-nguoi-moi', date='22/12/2026', data='ban-cung', stage='stage-ban-cung.js', pre='stage-chung.js', three=False, back='#san-co', backtxt='← Bãi cỏ',
  title='Bắn cung cho người mới: 4,9 milimét ở 70 mét | HLV Sức Khỏe',
  desc='Bắn cung cho người chưa biết gì: cung một dây và cung ba dây, bia 122 cm ở 70 m, buông dây, ngắm bù gió, đấu theo hiệp và mũi tên quyết định. Xem lại Kim Woo-jin – Brady Ellison ở Paris 2024: 55,8 và 60,7 mm. An toàn trường bắn, giải nào để xem.',
  ogt='Bắn cung: 4,9 milimét ở 70 mét', ogd='Tự bắn, thử giật dây, thử gió ngang và ngắm bù, rồi xem hai mũi tên quyết định huy chương vàng Paris.',
  kicker='Thể thao · Chính xác · Cho người mới', h1='Bắn cung: <em>4,9 milimét</em> ở 70 mét',
  dek='Sau năm hiệp hòa, mỗi người còn đúng một mũi tên. Cả hai cùng trúng điểm 10. Huy chương vàng Olympic được quyết định bằng một cây thước. Bài này cho bạn tự bắn, tự làm hỏng cú buông dây, và tự ngắm lệch để thắng gió.',
  read='Đọc và thử 6–12 phút', stitle='Trường bắn · 70 m và 50 m', ssub='Trên: đường bay nhìn ngang · Dưới: mặt bia đúng tỉ lệ · độ tản của tay và gió là mô hình đơn giản',
  tools=row('Bắn', b('data-ban','1','▶ Một mũi',cls='hot')+b('data-ban','sau','▶ Sáu mũi',cls='hot')+b('data-act','xoa','Bia mới'))
       +row('Buông dây', b('data-tay','deu','Buông đều',True)+b('data-tay','giat','▶ Giật dây',cls='hot')+b('data-tay','xep','▶ Xẹp người',cls='hot'))
       +row('Gió', b('data-gio','gio0','Lặng',True)+b('data-gio','gio3','3 m/s')+b('data-gio','gio6','6 m/s')+b('data-bu','bu','Ngắm bù'))
       +row('Cung', b('data-cung','day1','Một dây, 70 m',True)+b('data-cung','day3','Ba dây, 50 m'))
       +row('Paris 2024', b('data-act','sf','▶ Mũi tên quyết định',cls='hot')),
  noscript='Bắn cung Olympic: cung một dây, 70 m, bia 122 cm, vòng 10 rộng 12,2 cm. Mỗi hiệp ba mũi, thắng hiệp 2 điểm, hòa 1 điểm, tới 6 điểm trước là thắng; hòa 5–5 thì mỗi người bắn một mũi, ai gần tâm hơn thắng. Bật JavaScript để bắn thử.',
  src='Nguồn: luật rút gọn theo World Archery · Chung kết nam Paris 4/8/2024: The Korea Times (55,8 mm và 60,7 mm) · Lịch 2027: World Archery, xem lại trước ngày thi đấu · Bắn cung Việt Nam ở ASIAD 2026: báo trong nước 27/9/2026. Đường bay, gió và độ tản trong minh họa là mô hình đơn giản; hướng lệch của hai mũi quyết định là minh họa.',
  more=doc_tiep('ban-cung-cho-nguoi-moi')),
 dict(slug='cuoi-ngua-cho-nguoi-moi', date='22/12/2026', data='cuoi-ngua', stage='stage-cuoi-ngua.js', pre='stage-chung.js', three=False, back='#san-co', backtxt='← Bãi cỏ',
  title='Cưỡi ngựa cho người mới: hai vận động viên, sáu chân | HLV Sức Khỏe',
  desc='Cưỡi ngựa cho người chưa biết gì: bốn dáng đi và nhịp vó, vì sao nhảy đúng chỗ giậm, cách tính lỗi nhảy rào, biểu diễn và phối hợp ba nội dung. Nick Skelton vô địch Olympic ở tuổi 58. An toàn quanh ngựa, đua ngựa Bắc Hà, giải nào để xem.',
  ogt='Cưỡi ngựa: hai vận động viên, sáu chân', ogd='Xem bốn dáng đi theo từng móng chạm đất, cho ngựa giậm nhảy đúng chỗ, quá gần, quá xa, và cộng điểm phạt.',
  kicker='Thể thao · Cùng con vật · Cho người mới', h1='Cưỡi ngựa: <em>hai vận động viên</em>, sáu chân',
  dek='Ông từng gãy cổ, đã giải nghệ, và 58 tuổi khi bước lên bục cao nhất Olympic. Con ngựa của ông 13 tuổi. Bài này giúp bạn nghe được bốn dáng đi, thấy vì sao một bước giậm nhảy sai là rơi thanh, và biết đứng chỗ nào quanh ngựa cho an toàn.',
  read='Đọc và thử 6–12 phút', stitle='Bãi tập ngựa · bốn dáng đi và rào nhảy', ssub='Nhìn ngang · rào và khoảng cách đúng tỉ lệ · ngựa vẽ đơn giản hóa',
  tools=row('Dáng đi', b('data-dang','buoc','Đi bước')+b('data-dang','kieu','Nước kiệu',True)+b('data-dang','phi3','Phi nước ngắn')+b('data-dang','phi4','Phi nước đại'))
       +row('Giậm nhảy', b('data-nhay','dung','▶ Đúng chỗ',cls='hot')+b('data-nhay','gan','▶ Quá gần',cls='hot')+b('data-nhay','xa','▶ Quá xa',cls='hot'))
       +row('Rào', b('data-rao','doc','Rào đứng')+b('data-rao','doi','Rào đôi')+b('data-rao','nuoc','Hào nước'))
       +row('Cộng lỗi', b('data-loi','roi','+ Rơi rào')+b('data-loi','tu','+ Từ chối')+b('data-loi','giay','+ Quá 1 giây')+b('data-loi','xoa','Bài thi mới'))
       +row('Rio 2016', b('data-act','rio','▶ Sáu người nhảy lại',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.3','Chậm')),
  noscript='Ngựa có bốn dáng đi: bước (4 nhịp), kiệu (2 nhịp), phi nước ngắn (3 nhịp), phi nước đại (4 nhịp). Nhảy rào: rơi thanh 4 điểm phạt, từ chối lần đầu 4 điểm, lần hai bị loại, quá giờ mỗi giây 1 điểm. Bật JavaScript để xem minh họa.',
  src='Nguồn: FEI Jumping Rules 2026 (bảng lỗi) · <a href="https://en.wikipedia.org/wiki/Nick_Skelton" rel="noopener">Nick Skelton</a> và <a href="https://en.wikipedia.org/wiki/Equestrian_at_the_2016_Summer_Olympics_%E2%80%93_Individual_jumping" rel="noopener">nhảy rào cá nhân Rio 2016 (Wikipedia)</a> · Giải cưỡi ngựa băng đồng Madagui 8/2025: báo trong nước · Lịch 2027: FEI, xem lại trước ngày thi đấu.',
  more=doc_tiep('cuoi-ngua-cho-nguoi-moi')),
 dict(slug='truot-tuyet-cho-nguoi-moi', date='22/12/2026', data='truot-tuyet', stage='stage-truot-tuyet.js', pre='stage-chung.js', three=False, back='#nui-bien', backtxt='← Núi và biển',
  title='Trượt tuyết cho người mới: một phần trăm giây | HLV Sức Khỏe',
  desc='Trượt tuyết cho người Việt chưa từng thấy tuyết: hai ván hay một ván, cua gọn và rê đuôi, bốn nội dung slalom, giant, super-G, đổ đèo. Ester Ledecká thắng 0,01 giây. Mũ, bó gối, cách ngã, đi trượt tuyết lần đầu cần gì, giải nào để xem.',
  ogt='Trượt tuyết: một phần trăm giây', ogd='Chọn nội dung, chọn cách vào cua, xem người trượt nghiêng bao nhiêu độ, và đứng ở vạch đích xem 0,01 giây dài bao nhiêu.',
  kicker='Thể thao · Mùa đông · Cho người mới', h1='Trượt tuyết: <em>một phần trăm</em> giây',
  dek='Cô nhìn bảng điểm, thấy tên mình đứng đầu, và nghĩ là đồng hồ hỏng. Bài này dành cho người Việt có thể chưa từng chạm vào tuyết: hiểu bốn nội dung đua, thấy vì sao cua gọn thì nhanh, và biết chuyến đi trượt đầu tiên cần chuẩn bị gì.',
  read='Đọc và thử 6–12 phút', stitle='Dốc tuyết · bốn nội dung xuống dốc', ssub='Nhìn từ trên xuống, cổng cách nhau đúng tỉ lệ từng nội dung · tốc độ điển hình, tua theo thời gian thật',
  tools=row('Nội dung', b('data-nd','sl','▶ Slalom')+b('data-nd','gs','▶ Slalom dài',True)+b('data-nd','sg','▶ Super-G')+b('data-nd','dh','▶ Đổ đèo'))
       +row('Vào cua', b('data-kieu','gon','▶ Cua gọn',True,'hot')+b('data-kieu','truot','▶ Rê đuôi ván',cls='hot')+b('data-kieu','hut','▶ Hụt cổng',cls='hot'))
       +row('Ván', b('data-van','ski','Hai ván',True)+b('data-van','board','Một ván'))
       +row('2018', b('data-act','led','▶ Ledecká và 0,01 giây',cls='hot'))
       +row('Xem', b('data-act','play','▶ Trượt lại',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Trượt tuyết đổ dốc có bốn nội dung: slalom, slalom dài, super-G và đổ đèo, cổng thưa dần và tốc độ tăng dần. Ai qua đủ cổng với thời gian ngắn nhất thì thắng. Bật JavaScript để xem minh họa.',
  src='Nguồn: super-G nữ 17/2/2018: <a href="https://en.wikipedia.org/wiki/Alpine_skiing_at_the_2018_Winter_Olympics_%E2%80%93_Women%27s_super-G" rel="noopener">Wikipedia</a>, thescore.com · Mũ bảo hiểm và chấn thương đầu: Russell và cộng sự, CMAJ 2010 (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2831705/" rel="noopener">PMC2831705</a>) · Lịch 2027: FIS, xem lại trước ngày thi đấu. Khoảng cách cổng và tốc độ là giá trị điển hình.',
  more=doc_tiep('truot-tuyet-cho-nguoi-moi')),
 dict(slug='chay-cac-cu-ly-cho-nguoi-moi', date='22/12/2026', data='chay-cac-cu-ly', stage='stage-chay-cac-cu-ly.js', pre='stage-chung.js', three=False, back='#duong-chay', backtxt='← Đường chạy',
  title='Chạy các cự ly 100 m đến 10.000 m: năm phần nghìn giây | HLV Sức Khỏe',
  desc='Từ 100 m đến 10.000 m: mỗi cự ly chạy mấy vòng, xuất phát ở đâu, vì sao lệch vạch, đồ thị tốc độ, kỷ lục thế giới và Việt Nam. Xuất phát sớm 0,1 giây, tiếp sức, Lyles thắng 0,005 giây. Kế hoạch tám tuần cho người bắt đầu chạy.',
  ogt='Chạy các cự ly: từ 100 m đến 10.000 m', ogd='Chọn cự ly, xem vạch xuất phát, chạy theo nhịp kỷ lục thế giới bên cạnh một người chạy phong trào.',
  kicker='Thể thao · Điền kinh · Cho người mới', h1='Chạy các cự ly: <em>năm phần nghìn</em> giây',
  dek='Cùng một đường chạy, cùng một đôi chân, mà 100 mét và 10.000 mét là hai môn khác hẳn. Bài này cho bạn chọn từng cự ly, xem người giữ kỷ lục chạy ra sao, đặt một người chạy phong trào bên cạnh, rồi tự lên kế hoạch cho đôi giày của mình.',
  read='Đọc và thử 7–14 phút', stitle='Sân điền kinh · vòng 400 m, tám làn', ssub='Nhìn từ trên xuống, sân đúng tỉ lệ · chạy theo nhịp kỷ lục thế giới nam · cự ly dài được tua nhanh',
  tools=row('Nước rút', b('data-cu','100','▶ 100 m',True)+b('data-cu','200','▶ 200 m')+b('data-cu','400','▶ 400 m'))
       +row('Trung bình, dài', b('data-cu','800','▶ 800 m')+b('data-cu','1500','▶ 1.500 m')+b('data-cu','5000','▶ 5.000 m')+b('data-cu','10000','▶ 10.000 m'))
       +row('Luật', b('data-canh','lech','▶ Đứng thẳng hàng thì sao?',cls='hot')+b('data-canh','phamquy','▶ Xuất phát sớm',cls='hot')+b('data-canh','tiepsuc','▶ Tiếp sức'))
       +row('Paris 2024', b('data-canh','lyles','▶ Lyles hơn 0,005 giây',cls='hot'))
       +row('Xem', b('data-layer','nguoi','🏃 Thêm người chạy phong trào')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Sân điền kinh một vòng 400 m. 100, 200, 400 m là nước rút, chạy trong làn; 800 và 1.500 m là trung bình; 5.000 và 10.000 m là dài. Xuất phát trước 0,1 giây sau tiếng súng là bị loại. Bật JavaScript để xem minh họa.',
  src='Nguồn: chung kết 100 m nam Paris 2024 và danh sách kỷ lục: World Athletics, <a href="https://en.wikipedia.org/wiki/List_of_world_records_in_athletics" rel="noopener">Wikipedia</a> (xem 12/2026) · Tỉ lệ năng lượng có ô-xy: Spencer và Gastin 2001; Duffield và cộng sự 2004–2005 (làm tròn) · Chấn thương ở người mới chạy: Videbæk và cộng sự 2015 (<a href="https://pubmed.ncbi.nlm.nih.gov/25951917/" rel="noopener">PubMed 25951917</a>) · Tốc độ từng 10 m của Bolt, Berlin 2009: báo cáo phân tích của IAAF. Đồ thị tốc độ các cự ly khác là dạng điển hình.',
  more=doc_tiep('chay-cac-cu-ly-cho-nguoi-moi')),
 dict(slug='marathon-cac-cu-ly-cho-nguoi-moi', date='22/12/2026', data='marathon-cac-cu-ly', stage='stage-marathon-cac-cu-ly.js', pre='stage-chung.js', three=False, back='#duong-chay', backtxt='← Đường chạy',
  title='Marathon các cự ly 5 km đến 100 km: bức tường ở km 30 | HLV Sức Khỏe',
  desc='5 km, 10 km, bán marathon 21,1 km, marathon 42,195 km và siêu marathon 100 km: nhịp chạy, phân sức, “đụng tường”, ăn uống trên đường. Sabastian Sawe chạy 1:59:30 ở London 2026. Kế hoạch tập, dấu hiệu phải dừng, giải chạy ở Việt Nam.',
  ogt='Marathon các cự ly: bức tường ở km 30', ogd='Chọn cự ly, chọn cách phân sức, xem kho đường cạn dần và xem mình có đụng tường không.',
  kicker='Thể thao · Đường dài · Cho người mới', h1='Marathon các cự ly: <em>bức tường</em> ở km 30',
  dek='Tháng 4/2026, lần đầu tiên một người chạy marathon trong một cuộc đua chính thức dưới hai giờ, và nửa sau anh chạy nhanh hơn nửa đầu. Bài này cho bạn thử điều ngược lại: hăng lúc đầu, rồi xem chuyện gì xảy ra quanh km 30.',
  read='Đọc và thử 7–14 phút', stitle='Đường chạy · từ 5 km đến 100 km', ssub='Mô hình cho người 65 kg chạy phong trào · thời gian tua nhanh · con số chỉ để minh họa',
  tools=row('Cự ly', b('data-cu','k5','5 km')+b('data-cu','k10','10 km')+b('data-cu','k21','21,1 km')+b('data-cu','k42','42,2 km',True)+b('data-cu','k100','100 km'))
       +row('Phân sức', b('data-cach','deu','▶ Chạy đều',True)+b('data-cach','nhanh','▶ Hăng lúc đầu',cls='hot')+b('data-cach','cham','▶ Chậm trước, nhanh sau'))
       +row('Ăn uống', b('data-gel','gel','Ăn gel mỗi 7 km'))
       +row('London 2026', b('data-act','sawe','▶ Sawe, 1:59:30',cls='hot'))
       +row('Xem', b('data-act','play','▶ Chạy lại',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','2.5','Nhanh')),
  noscript='Các cự ly đường dài: 5 km, 10 km, bán marathon 21,0975 km, marathon 42,195 km, siêu marathon trên 42,195 km. Chạy quá nhanh lúc đầu làm cạn đường dự trữ, thường quanh km 30. Bật JavaScript để thử phân sức.',
  src='Nguồn: London Marathon 26/4/2026 và kỷ lục đường trường: World Athletics, <a href="https://en.wikipedia.org/wiki/Marathon_world_record_progression" rel="noopener">Wikipedia</a> · Ngừng tim khi chạy đường dài: Kim và cộng sự, NEJM 2012 · Hạ natri máu ở Boston 2002: Almond và cộng sự, NEJM 2005 · Lịch 2027: ban tổ chức các giải, xem lại trước khi đăng ký. Kho đường, nhịp chạy trong minh họa là mô hình đơn giản cho người 65 kg.',
  more=doc_tiep('marathon-cac-cu-ly-cho-nguoi-moi')),
 dict(slug='dua-mo-to-cho-nguoi-moi', date='22/12/2026', data='dua-mo-to', stage='stage-dua-mo-to.js', pre='stage-chung.js', three=False, back='#truong-dua', backtxt='← Trường đua',
  title='Đua mô tô cho người mới: nghiêng để khỏi ngã | HLV Sức Khỏe',
  desc='Đua mô tô cho người chưa biết gì: vì sao xe phải nghiêng, giới hạn bám đường khô và ướt, lowside và highside, đường đua ngoài – trong – ngoài. Trận Estoril 2006 cách nhau 0,002 giây. MotoGP 2027 đổi gì. Bài học cho người đi xe máy ngoài phố.',
  ogt='Đua mô tô: nghiêng để khỏi ngã', ogd='Chọn tốc độ, loại xe, đường khô hay ướt, xem xe phải nghiêng bao nhiêu độ và lúc nào thì ngã.',
  kicker='Thể thao · Tốc độ · Cho người mới', h1='Đua mô tô: <em>nghiêng</em> để khỏi ngã',
  dek='Sau 28 vòng đua, hai chiếc xe qua vạch cách nhau chừng một gang tay, và khoảng cách ấy làm mất một chức vô địch thế giới. Bài này giúp bạn hiểu góc nghiêng, thấy lốp chịu tới đâu thì buông, và mang vài điều về áp dụng cho chiếc xe máy của mình.',
  read='Đọc và thử 6–12 phút', stitle='Khúc cua bán kính 50 m', ssub='Trái: nhìn từ trên, đúng tỉ lệ · Phải: nhìn từ phía sau · góc nghiêng tính theo tốc độ và bán kính',
  tools=row('Tốc độ', b('data-v','v40','40 km/h')+b('data-v','v60','60 km/h',True)+b('data-v','v80','80 km/h')+b('data-v','v100','100 km/h'))
       +row('Xe', b('data-xe','pho','Xe phố',True)+b('data-xe','dua','Xe đua')+b('data-mat','kho','Đường khô',True)+b('data-mat','uot','Đường ướt'))
       +row('Ngã', b('data-nga','lowside','▶ Lowside',cls='hot')+b('data-nga','highside','▶ Highside',cls='hot'))
       +row('Đường đua', b('data-line','rong','▶ Ngoài – trong – ngoài')+b('data-line','trong','▶ Ôm mép trong'))
       +row('Estoril 2006', b('data-act','estoril','▶ 0,002 giây',cls='hot'))
       +row('Xem', b('data-act','play','▶ Vào cua lại',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Xe hai bánh phải nghiêng để qua cua. Góc nghiêng tính theo tan θ = v² / (g × r). Vượt quá sức bám của lốp thì xe trượt. Đường ướt bám kém hơn nhiều. Bật JavaScript để thử.',
  src='Nguồn: motogp.com và crash.net (Estoril 2006, mùa giải 2006, kỷ lục tốc độ Mugello 2026, đổi luật 2027) · Lịch 2027: MotoGP, Isle of Man TT, xem lại trước ngày thi đấu · Giải mô tô Cần Thơ 2/2026: báo trong nước. Hệ số bám trong minh họa là giá trị điển hình, đường thật còn cát, dầu, vạch sơn.',
  more=doc_tiep('dua-mo-to-cho-nguoi-moi')),
 dict(slug='dua-o-to-cho-nguoi-moi', date='22/12/2026', data='dua-o-to', stage='stage-dua-o-to.js', pre='stage-chung.js', three=False, back='#truong-dua', backtxt='← Trường đua',
  title='Đua ô tô cho người mới: đường ngắn nhất không nhanh nhất | HLV Sức Khỏe',
  desc='Đua ô tô cho người chưa biết gì: đường vào cua, nấp gió, lực nén, chọn lốp và số lần vào pit. Monza 1971 năm xe về đích trong 0,61 giây. Luật Công thức 1 năm 2026, các loại giải đua, đua xe địa hình ở Việt Nam và lịch xem 2027.',
  ogt='Đua ô tô: đường ngắn nhất không nhanh nhất', ogd='Thử bốn đường vào cua, nấp gió, xem không khí ép xe xuống đường, và tính xem vào pit một hay hai lần.',
  kicker='Thể thao · Tốc độ · Cho người mới', h1='Đua ô tô: đường ngắn nhất <em>không nhanh nhất</em>',
  dek='Năm 1971 ở Monza, năm chiếc xe về đích trong vòng sáu phần mười giây, và người thắng chưa từng thắng bao giờ. Bài này cho bạn thử bốn cách vào cùng một khúc cua, nấp gió sau xe trước, và làm kỹ sư chọn lốp.',
  read='Đọc và thử 6–12 phút', stitle='Khúc cua 90° · mặt đường rộng 13 m', ssub='Nhìn từ trên xuống, đường đúng tỉ lệ · xe phóng to · tốc độ tính từ độ cong của đường chạy',
  tools=row('Vào cua', b('data-line','dung','▶ Ngoài – trong – ngoài',True)+b('data-line','som','▶ Bẻ lái sớm',cls='hot')+b('data-line','muon','▶ Bẻ lái muộn')+b('data-line','trong','▶ Ôm mép trong'))
       +row('Không khí', b('data-canh','nap','▶ Nấp gió')+b('data-nen','n-100','Ép xuống ở 100 km/h')+b('data-nen','n-200','200')+b('data-nen','n-300','300'))
       +row('Lốp và pit', b('data-canh','lop','▶ Trời mát')+b('data-canh','nong','▶ Trời nóng',cls='hot'))
       +row('Monza 1971', b('data-canh','monza','▶ Năm xe trong 0,61 giây',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Đường vào cua nhanh nhất là ngoài – trong – ngoài, vì bán kính cong lớn nhất. Đi sát sau xe trước thì ít sức cản không khí. Lốp mềm nhanh nhưng mau mòn. Bật JavaScript để xem minh họa.',
  src='Nguồn: <a href="https://en.wikipedia.org/wiki/1971_Italian_Grand_Prix" rel="noopener">Italian Grand Prix 1971 (Wikipedia)</a> · Luật 2026 và lịch 2027: formula1.com, FIA, xem lại trước ngày thi đấu · Giải địa hình PVOIL VOC 2026: báo trong nước. Hệ số bám, độ mòn lốp, lực nén trong minh họa là giá trị giả định cùng cỡ với xe Công thức 1.',
  more=doc_tiep('dua-o-to-cho-nguoi-moi')),
 dict(slug='dua-thuyen-buom-cho-nguoi-moi', date='22/12/2026', data='dua-thuyen-buom', stage='stage-dua-thuyen-buom.js', pre='stage-chung.js', three=False, back='#ben-thuyen', backtxt='← Bến thuyền',
  title='Đua thuyền buồm cho người mới: đi ngược gió | HLV Sức Khỏe',
  desc='Đua thuyền buồm cho người chưa biết gì: vì sao đi được ngược gió, chạy chữ chi, đổi mạn, ai nhường ai, cánh ngầm. Tự lái lên phao đua với máy. America’s Cup 2013 từ 1–8 thành 9–8. An toàn trên nước, giải ở Việt Nam và lịch 2027.',
  ogt='Đua thuyền buồm: đi ngược gió', ogd='Tự bấm đổi mạn để lên phao ngược gió, xem hướng nào nhanh nhất, và cuộc lội ngược dòng 1–8 thành 9–8.',
  kicker='Thể thao · Gió và nước · Cho người mới', h1='Đua thuyền buồm: <em>đi ngược</em> gió',
  dek='Không động cơ, không mái chèo, và cái đích nằm đúng phía gió đang thổi tới. Bài này cho bạn cầm lái: chạy chữ chi lên phao, đua với một thuyền máy, học luật nhường đường, rồi xem cuộc lội ngược dòng nổi tiếng nhất của môn này.',
  read='Đọc và thử 6–12 phút', stitle='Mặt nước · gió thổi từ trên xuống', ssub='Nhìn từ trên xuống · tốc độ theo hướng gió của thuyền nhỏ điển hình · thuyền phóng to',
  tools=row('Hướng đi', b('data-huong','g0','Đâm vào gió',cls='hot')+b('data-huong','g45','Chéo 45°',True)+b('data-huong','g90','Ngang gió')+b('data-huong','g120','Chếch xuôi')+b('data-huong','g180','Xuôi thẳng'))
       +row('Tự lái', b('data-dua','choi','▶ Đua lên phao',cls='hot')+b('data-dua','tack','⇄ Đổi mạn',cls='hot'))
       +row('Nhường đường', b('data-canh','man','▶ Khác mạn')+b('data-canh','tren','▶ Cùng mạn'))
       +row('Cánh ngầm', b('data-canh','foil','▶ Thuyền bay'))
       +row('2013', b('data-canh','ac','▶ Từ 1–8 thành 9–8',cls='hot')+b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Thuyền buồm không đi thẳng vào gió được, chỉ đi chéo khoảng 45 độ rồi đổi mạn, thành đường chữ chi. Thuyền đón gió mạn trái nhường thuyền đón gió mạn phải; cùng mạn thì thuyền trên gió nhường thuyền dưới gió. Bật JavaScript để tự lái.',
  src='Nguồn: <a href="https://en.wikipedia.org/wiki/2013_America%27s_Cup" rel="noopener">America’s Cup 2013 (Wikipedia)</a> · Luật nhường đường: The Racing Rules of Sailing (World Sailing), điều 10 và 11 · Lịch 2027: World Sailing, America’s Cup, SailGP, xem lại trước ngày thi đấu · Lễ hội thuyền buồm Hạ Long 12/2026: báo trong nước. Tốc độ theo hướng gió là bảng điển hình của thuyền nhỏ.',
  more=doc_tiep('dua-thuyen-buom-cho-nguoi-moi')),
 dict(slug='dua-thuyen-cho-nguoi-moi', date='22/12/2026', data='dua-thuyen', stage='stage-dua-thuyen.js', pre='stage-chung.js', three=False, back='#ben-thuyen', backtxt='← Bến thuyền',
  title='Đua thuyền cho người mới: từ ghe ngo đến Olympic | HLV Sức Khỏe',
  desc='Đua thuyền cho người chưa biết gì: rowing, canoe, kayak, thuyền rồng và ghe ngo khác nhau thế nào; một nhịp chèo, vì sao phải đều. Steve Redgrave và huy chương vàng thứ năm, cách 0,38 giây. Ghe ngo Sóc Trăng, thuyền Việt Nam ở ASIAD 2026, giải nào để xem.',
  ogt='Đua thuyền: từ ghe ngo đến Olympic', ogd='Xem một nhịp chèo từng pha, thử chèo lệch nhịp, so sáu loại thuyền, và 60 mét cuối ở Sydney 2000.',
  kicker='Thể thao · Sông nước · Cho người mới', h1='Đua thuyền: <em>cùng một nhịp</em>',
  dek='Năm mươi người trên một chiếc ghe ngo ở Sóc Trăng và bốn người trên một chiếc thuyền mỏng ở Sydney thắng bằng cùng một thứ: vào nước cùng lúc, ra nước cùng lúc. Bài này tách từng nhịp chèo cho bạn xem, rồi cho bạn làm hỏng nó.',
  read='Đọc và thử 6–12 phút', stitle='Nhịp chèo và sáu loại thuyền', ssub='Nhìn ngang và nhìn từ trên · chiều dài thuyền đúng tỉ lệ · tốc độ điển hình',
  tools=row('Nhịp chèo', b('data-nhip','deu','▶ Đều nhịp',True)+b('data-nhip','lech','▶ Lệch nhịp',cls='hot'))
       +row('Nhịp/phút', b('data-rate','r20','20')+b('data-rate','r30','30',True)+b('data-rate','r40','40'))
       +row('Thuyền', b('data-canh','loai','▶ So sáu loại thuyền'))
       +row('Sydney 2000', b('data-canh','sydney','▶ 60 mét cuối',cls='hot'))
       +row('Xem', b('data-spd','1','1×',True)+b('data-spd','0.4','Chậm')),
  noscript='Rowing: ngồi quay lưng, mái chèo gắn vào thuyền. Canoe, kayak, thuyền rồng, ghe ngo: nhìn về phía trước, mái chèo cầm rời. Một nhịp có bốn pha: vào nước, kéo, ra nước, trả tay. Bật JavaScript để xem minh họa.',
  src='Nguồn: <a href="https://www.olympedia.org/" rel="noopener">Olympedia</a> (bốn mái chèo không lái, Sydney 23/9/2000) · Ghe ngo và giải 11/2026: Báo Đại biểu Nhân dân · Đua thuyền Việt Nam ở ASIAD 2026: báo trong nước · Lịch 2027: World Rowing, ICF, xem lại trước ngày thi đấu. Đường tốc độ trong một nhịp và tốc độ các loại thuyền là giá trị điển hình.',
  more=doc_tiep('dua-thuyen-cho-nguoi-moi')),
 dict(slug='tennis-cho-nguoi-moi', date='22/12/2026', data='tennis', stage='stage-tennis.js', pre='stage-chung.js', three=False, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Tennis cho người mới: trận đấu không có đồng hồ | HLV Sức Khỏe',
  desc='Tennis cho người chưa biết gì: 15 – 30 – 40, đều và lợi thế, tie-break; sân đơn và sân đôi; giao bóng hai cơ hội; xoáy lên, cắt, lob; cỏ, sân cứng, đất nện; phòng khuỷu tay quần vợt. Tự đánh điểm 70 – 68 của Isner và Mahut. Tennis phổ biến ở đâu, giải nào để xem.',
  ogt='Tennis: trận đấu không có đồng hồ', ogd='Tự giao bóng, tập đọc điểm 15 – 30 – 40, so bóng xoáy với bóng phẳng và ba mặt sân trên sân minh họa.',
  kicker='Thể thao · Vợt · Cho người mới', h1='Tennis: trận đấu <em>không có đồng hồ</em>',
  dek='Năm 2010, một trận vòng một Wimbledon kéo dài ba ngày và làm chết cả bảng điểm. Bài này cho bạn tự giao bóng, tự bấm điểm 15 – 30 – 40, xem vì sao bóng xoáy lại rơi vào trong sân, và vì sao cùng một cú đánh mà trên cỏ khác trên đất nện.',
  read='Đọc và thử 6–12 phút', stitle='Sân tennis · 23,77 × 8,23 m (đơn)', ssub='Nhìn từ trên cao và nhìn ngang · người và bóng phóng to · đường bay tính theo lực cản và lực xoáy (minh họa)',
  tools=row('Giao bóng', b('data-scen','giao','▶ Giao một',True,'hot')+b('data-scen','xoay','▶ Giao hai, xoáy')+b('data-scen','let','▶ Quệt lưới (let)',cls='hot')+b('data-scen','chan','▶ Lỗi chân',cls='hot')+b('data-scen','kep','▶ Giao hỏng',cls='hot'))
       +row('Cú đánh', b('data-scen','top','▶ Xoáy lên')+b('data-scen','phang','▶ Bỏ xoáy',cls='hot')+b('data-scen','cat','▶ Cắt')+b('data-scen','lob','▶ Lob'))
       +row('Trong – ngoài', b('data-scen','vach','▶ Bóng chạm vạch',cls='hot')+b('data-scen','hanh','▶ Rơi vào hành lang',cls='hot')+b('data-mode','don','Đánh đơn',True)+b('data-mode','doi','Đánh đôi'))
       +row('Mặt sân', b('data-surf','co','Cỏ')+b('data-surf','cung','Sân cứng',True)+b('data-surf','dat','Đất nện'))
       +row('Đọc điểm', '<button type="button" data-pt="0">Bên A (bạn) thắng điểm</button><button type="button" data-pt="1">Bên B thắng điểm</button><button type="button" data-pt="g0">A thắng cả game</button><button type="button" data-pt="g1">B thắng cả game</button><button type="button" data-pt="new">Trận mới</button>')
       +row('Set cuối', '<button type="button" data-pt="66">Vào set cuối 6 – 6</button><button type="button" class="hot" data-pt="im">Isner – Mahut 69 – 68</button>'+b('data-rule','nay','Luật từ 2022',True)+b('data-rule','cu','Luật Wimbledon 2010'))
       +row('Lớp đo', '<button type="button" data-layer="do" aria-pressed="false">📏 Độ cao và tốc độ</button><button type="button" data-layer="ten" aria-pressed="false">Tên các vạch</button>')
       +row('Xem', b('data-act','play','▶ Chạy lại',False,'hot')+b('data-spd','1','1×',True)+b('data-spd','0.25','¼×')),
  noscript='Tennis: sân 23,77 m dài, rộng 8,23 m (đơn) hoặc 10,97 m (đôi); lưới 0,914 m ở giữa. Điểm 15 – 30 – 40, đều thì phải hơn hai điểm; 6 game hơn 2 là một set, 6 – 6 thì đánh tie-break 7 điểm. Giao chéo sân, có hai quả. Bóng chạm vạch là trong. Bật JavaScript để dùng sân minh họa.',
  src='Nguồn: <a href="https://world.tennis/media/7221/2026-rules-of-tennis-english.pdf" rel="noopener">ITF Rules of Tennis 2026</a> (sân, lưới, bóng, giao bóng, tie-break, thời gian nghỉ) · <a href="https://en.wikipedia.org/wiki/Isner%E2%80%93Mahut_match_at_the_2010_Wimbledon_Championships" rel="noopener">Trận Isner – Mahut 2010 (Wikipedia)</a> · ITF Global Tennis Report 2024 (106 triệu người chơi) · Chấn thương: Pluim và cộng sự, British Journal of Sports Medicine 2006 (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2577485/" rel="noopener">PMC2577485</a>) · Sống lâu: Schnohr và cộng sự, Copenhagen City Heart Study, Mayo Clinic Proceedings 2018 (nghiên cứu quan sát) · Giải ở Phan Thiết 2026: Tuổi Trẻ · Lịch 2027 theo các ban tổ chức, xem lại trước ngày thi đấu. Đường bay, hệ số nảy và lực xoáy trong sân minh họa là mô hình đơn giản hóa.',
  more=SPORT_MORE),
 dict(slug='khieu-vu-the-thao-cho-nguoi-moi', date='22/12/2026', data='khieu-vu', stage='stage-khieu-vu.js', pre='stage-chung.js', three=False, back='#san-khau', backtxt='← Sân khấu múa',
  title='Khiêu vũ thể thao cho người mới: mười điệu, một nhịp thở | HLV Sức Khỏe',
  desc='Khiêu vũ thể thao cho người chưa biết gì: năm điệu Standard, năm điệu Latin; nghe nhịp và đếm chậm – nhanh; bước hộp waltz; giám khảo xếp hạng theo đa số; nhịp tim khi thi đấu. Tự nghe tiếng trống và xem hai bàn chân trên sàn minh họa. Phổ biến ở đâu, giải nào để xem.',
  ogt='Khiêu vũ thể thao: mười điệu, một nhịp thở', ogd='Nghe nhịp mười điệu, xem bàn chân đặt vào phách nào, thử bước trễ nửa phách và tự đổi phiếu của giám khảo.',
  kicker='Thể thao · Khiêu vũ · Cho người mới', h1='Khiêu vũ thể thao: mười điệu, <em>một nhịp thở</em>',
  dek='Năm 1816, tờ The Times gọi waltz là điệu nhảy khiếm nhã. Hai thế kỷ sau, cái ôm ấy được giám khảo chấm hạng và tim người nhảy đập 170 lần một phút. Bài này cho bạn nghe nhịp mười điệu, xem bàn chân rơi vào phách nào, và tự làm giám khảo.',
  read='Nghe và thử 6–12 phút', stitle='Sàn nhảy · bàn chân và phách nhạc', ssub='Bước cơ bản rút gọn, nhìn từ trên xuống · tiếng trống do trình duyệt tự tạo, không dùng bản nhạc nào',
  tools=row('Standard', b('data-d','waltz','Waltz',True)+b('data-d','tango','Tango')+b('data-d','vien','Waltz Vienna')+b('data-d','fox','Slow foxtrot')+b('data-d','quick','Quickstep'))
       +row('Latin', b('data-d','samba','Samba')+b('data-d','cha','Cha-cha-cha')+b('data-d','rumba','Rumba')+b('data-d','paso','Paso doble')+b('data-d','jive','Jive'))
       +row('Nhịp', b('data-act','play','▶ Nhảy',False,'hot')+b('data-late','0','Đúng nhịp',True)+b('data-late','1','Bước trễ nửa phách',cls='hot')+'<button type="button" data-snd="1" aria-pressed="true">🔊 Tiếng trống</button>'+b('data-spd','1','1×',True)+b('data-spd','0.5','½×'))
       +row('Chấm', b('data-how','da','Theo đa số',True)+b('data-how','tb','Cộng tổng hạng')+'<button type="button" class="hot" data-flip="1" aria-pressed="false">Giám khảo d đổi phiếu</button>'),
  noscript='Khiêu vũ thể thao có mười điệu: Standard gồm waltz, tango, waltz Vienna, slow foxtrot, quickstep; Latin gồm samba, cha-cha-cha, rumba, paso doble, jive. Chung kết xếp hạng theo đa số giám khảo. Bật JavaScript để nghe nhịp và xem bước chân.',
  src='Nguồn: WDSF Competition Rules (nhịp độ mười điệu, thời lượng bài, hệ chấm AJS 4 thành phần, Skating System) · The Times 1816 về waltz: <a href="https://www.merriam-webster.com/wordplay/your-grandparents-dirty-dancing-banned-dances-from-history" rel="noopener">Merriam-Webster</a> dẫn lại · Thể lực: Beck, Redding, Wyon, Frontiers in Psychology 2015 (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4422004/" rel="noopener">PMC4422004</a>) · Lịch sử và lịch Blackpool Dance Festival (ban tổ chức) · SEA Games 31, giải vô địch châu Á 7/2026 tại Long Hải (Báo Văn Hóa) · Lịch 2027 theo WDSF, xem lại trước ngày thi đấu. Bước chân trong minh họa là bản rút gọn để nghe nhịp, không thay cho thầy dạy.',
  more=ART_MORE[3:5]+SPORT_MORE[:5]),
 dict(slug='nhay-cau-cho-nguoi-moi', date='22/12/2026', data='nhay-cau', stage='stage-nhay-cau.js', pre='stage-chung.js', three=False, back='#be-boi', backtxt='← Bể bơi',
  title='Nhảy cầu cho người mới: một giây rưỡi trên không | HLV Sức Khỏe',
  desc='Nhảy cầu cho người chưa biết gì: cầu cứng 10 m, cầu mềm 3 m; đọc mã 407C; vì sao co người thì quay nhanh; bảy giám khảo bỏ bốn phiếu, nhân độ khó; vào nước không bắn. Xem năm lượt 466,20 điểm của Quan Hongchan. An toàn: vì sao không lao đầu xuống nước lạ.',
  ogt='Nhảy cầu: một giây rưỡi trên không', ogd='Chọn động tác, mở người sớm hay muộn, xem nước bắn và bảy phiếu điểm đổi theo.',
  kicker='Thể thao · Dưới nước · Cho người mới', h1='Nhảy cầu: <em>một giây rưỡi</em> trên không',
  dek='Năm 2021, một cô bé 14 tuổi nhảy từ độ cao ba tầng nhà, và mặt nước gần như không gợn. Bài này cho bạn chọn động tác, tự quyết lúc mở người, xem nước bắn cao bao nhiêu và bảy giám khảo chấm ra sao.',
  read='Đọc và thử 6–12 phút', stitle='Hố nhảy · cầu 10 m và 3 m', ssub='Nhìn ngang, chiều cao đúng tỉ lệ · người phóng to 1,5 lần · điểm mô phỏng, riêng năm lượt của Quan là điểm thật',
  tools=row('Cầu mềm 3 m', b('data-dive','103B','103B lao trước',True)+b('data-dive','205B','205B lộn sau')+b('data-dive','301B','301B lao ngược'))
       +row('Cầu cứng 10 m', b('data-dive','107B','107B lao trước')+b('data-dive','207C','207C lộn sau')+b('data-dive','407C','407C lao trong')+b('data-dive','5253B','5253B có xoắn')+b('data-dive','6243D','6243D trồng chuối'))
       +row('Mở người', b('data-open','som','▶ Quá sớm',cls='hot')+b('data-open','dung','▶ Đúng lúc',True,'hot')+b('data-open','muon','▶ Quá muộn',cls='hot'))
       +row('Tokyo 2020', '<button type="button" class="hot" data-act="quan">▶ Năm lượt của Quan Hongchan</button>')
       +row('Lớp đo', '<button type="button" data-layer="do" aria-pressed="false">📏 Thời gian và tốc độ</button>')
       +row('Xem', b('data-act','play','▶ Nhảy lại',False,'hot')+b('data-spd','1','1×',True)+b('data-spd','0.25','¼×')),
  noscript='Nhảy cầu: cầu cứng 10 m và cầu mềm 3 m. Bảy giám khảo cho 0–10, bỏ hai điểm cao nhất và hai điểm thấp nhất, cộng ba điểm còn lại rồi nhân độ khó. Co người thì quay nhanh, duỗi ra thì quay chậm. Không lao đầu xuống chỗ nước không biết độ sâu. Bật JavaScript để dùng minh họa.',
  src='Nguồn: World Aquatics Diving Rules (nhóm động tác, công thức độ khó, chấm điểm; bản đăng ở Swiss Aquatics) · Chung kết cầu 10 m nữ Tokyo 5/8/2021: kết quả chính thức và <a href="https://en.wikipedia.org/wiki/Quan_Hongchan" rel="noopener">Quan Hongchan (Wikipedia)</a> · Độ khó ở cầu 3 m: <a href="https://www.omegatiming.com/File/0001190101020701FFFFFFFFFFFFFF01.pdf" rel="noopener">bảng kết quả Omega Timing 2019</a> · Lực va chạm khi vào nước: nghiên cứu 2022 (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9328685/" rel="noopener">PMC9328685</a>) · Lịch 2027: World Aquatics, xem lại trước ngày thi đấu. Hoạt hình là hình tự dựng, chỉ minh họa động tác.',
  more=SPORT_MORE),
 dict(slug='du-luon-cho-nguoi-moi', date='22/12/2026', data='du-luon', stage='stage-du-luon.js', pre='stage-chung.js', three=False, back='#nui-bien', backtxt='← Núi và biển',
  title='Dù lượn cho người mới: bay mà không có động cơ | HLV Sức Khỏe',
  desc='Dù lượn cho người chưa biết gì: dù bay bằng gì, cột khí nóng và sườn đón gió, tay phanh, gió 5,5 m/s, cụp cánh và dù phụ, quy định bay ở Việt Nam, câu cần hỏi trước khi bay đôi ở Khau Phạ. Tự lái một chuyến bay minh họa. Phổ biến ở đâu, giải nào để xem.',
  ogt='Dù lượn: bay mà không có động cơ', ogd='Đổi gió, đổi tay phanh, vào cột khí nóng, xem cụp cánh khi cao và khi sát đất trên mặt cắt sườn núi.',
  kicker='Thể thao · Trên không · Cho người mới', h1='Dù lượn: bay mà <em>không có động cơ</em>',
  dek='Năm 2007, một phi công bị mây dông hút lên cao hơn đỉnh Everest và sống sót. Bài này cho bạn cất cánh từ sườn núi, tự đổi gió và tay phanh, tìm cột khí nóng, và thấy vì sao với dù lượn, cao lại là an toàn.',
  read='Đọc và thử 6–12 phút', stitle='Sườn núi nhìn ngang · bãi cất cánh và bãi đáp', ssub='Địa hình tự dựng · dù phóng to · thời gian chạy nhanh khoảng 20 lần · con số là của một cánh phổ thông giả định',
  tools=row('Chuyến bay', b('data-scen','thang','▶ Bay về bãi',True,'hot')+b('data-scen','nhiet','▶ Cột khí nóng')+b('data-scen','suon','▶ Sườn đón gió'))
       +row('Được – mất', b('data-scen','cup1','▶ Cụp cánh khi cao',cls='hot')+b('data-scen','cup2','▶ Cụp cánh sát đất',cls='hot')+b('data-scen','dong','▶ Vào mây dông 2007',cls='hot'))
       +row('Gió ngược', b('data-wind','0','Lặng gió',True)+b('data-wind','3','3 m/s')+b('data-wind','5.5','5,5 m/s')+b('data-wind','11','11 m/s',cls='hot'))
       +row('Tay điều khiển', b('data-ctl','tha','Thả tay',True)+b('data-ctl','vua','Phanh nhẹ')+b('data-ctl','sau','Phanh sâu')+b('data-ctl','ga','Đạp tăng tốc')+b('data-ctl','qua','Kéo quá tay',cls='hot'))
       +row('Xem', b('data-act','play','▶ Bay lại',False,'hot')),
  noscript='Dù lượn là cánh vải không động cơ: luôn rơi khoảng 1 m/s so với không khí, đi được khoảng 9 m cho mỗi mét rơi. Lên cao nhờ cột khí nóng và gió hất sườn núi. Ở Việt Nam, dù EN A, B chỉ cất cánh khi gió 0–5,5 m/s và phải có dù phụ. Bật JavaScript để bay thử.',
  src='Nguồn: Thông tư 06/2018/TT-BVHTTDL (điều kiện điểm bay, trang thiết bị, giới hạn gió) – Thư Viện Pháp Luật · Chuyện Ewa Wiśnierska 2007: <a href="https://en.wikipedia.org/wiki/Ewa_Wi%C5%9Bnierska" rel="noopener">Wikipedia</a> (các nguồn ghi 9.946 đến khoảng 10.050 m) · Chấn thương: 283 ca ở Đức (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1478830/" rel="noopener">PMC1478830</a>) · Kỷ lục 609,9 km: Guinness World Records · Hạng EN: Flybubble · Festival Bay trên mùa vàng 2026: Báo Văn Hóa · Lịch 2027: FAI, Red Bull X-Alps, xem lại trước ngày thi đấu. Quy định có thể thay đổi; bài này không thay cho khóa học có huấn luyện viên.',
  more=SPORT_MORE),
 dict(slug='luot-song-cho-nguoi-moi', date='22/12/2026', data='luot-song', stage='stage-luot-song.js', pre='stage-chung.js', three=False, back='#nui-bien', backtxt='← Núi và biển',
  title='Lướt sóng cho người mới: chờ, chèo, đứng dậy | HLV Sức Khỏe',
  desc='Lướt sóng cho người chưa biết gì: vì sao sóng vỡ, sóng bọt trắng cho buổi đầu, lúc nào đứng dậy, ván nào cho người mới, luật một sóng một người, cách chấm hai sóng tốt nhất, và cách thoát dòng chảy xa bờ. Mùa sóng Việt Nam, giải nào để xem.',
  ogt='Lướt sóng: chờ, chèo, đứng dậy', ogd='Đổi đáy biển để xem sóng vỡ khác đi, đứng dậy sớm hay muộn, và tập thoát dòng chảy xa bờ.',
  kicker='Thể thao · Biển · Cho người mới', h1='Lướt sóng: chờ, chèo, <em>đứng dậy</em>',
  dek='Tấm ảnh Gabriel Medina đứng trên không ở Tahiti năm 2024 đẹp tới mức khó tin. Bài này nói về mấy giây trước đó: sóng vỡ vì đâu, đứng dậy lúc nào, ai được quyền đi, và làm gì khi dòng nước kéo bạn ra xa.',
  read='Đọc và thử 6–12 phút', stitle='Bãi biển · nhìn ngang và nhìn từ trên', ssub='Mặt cắt phóng đại chiều cao · sóng vỡ theo quy tắc độ sâu ≈ 1,3 × chiều cao · điểm là ví dụ',
  tools=row('Bắt sóng', b('data-scen','dung','▶ Đứng dậy đúng lúc',True,'hot')+b('data-scen','xa','▶ Ở quá xa',cls='hot')+b('data-scen','muon','▶ Đứng dậy muộn',cls='hot')+b('data-scen','bot','▶ Sóng bọt trắng'))
       +row('Đáy biển', b('data-bot','thoai','Cát thoải',True)+b('data-bot','ran','Rạn đá')+b('data-bot','doc','Bờ dốc',cls='hot'))
       +row('Sóng cao', b('data-h','0.6','0,6 m')+b('data-h','1.2','1,2 m',True)+b('data-h','1.8','1,8 m'))
       +row('Nhìn từ trên', b('data-top','uutien','Ai được đi?',True)+b('data-top','chen','▶ Chen sóng',cls='hot')+b('data-top','nguoc','▶ Bơi ngược dòng',cls='hot')+b('data-top','ngang','▶ Bơi song song bờ')+b('data-top','noi','▶ Nổi và gọi'))
       +row('Chấm điểm', '<button type="button" data-pt="add">Bắt thêm sóng</button><button type="button" class="hot" data-pt="pen">Phạt chen sóng</button><button type="button" data-pt="new">Lượt mới</button>'),
  noscript='Lướt sóng: sóng vỡ khi độ sâu còn khoảng 1,3 lần chiều cao sóng. Người mới tập với sóng bọt trắng ở chỗ nước ngang bụng, ván dài mềm, có dây chân. Người gần đỉnh sóng nhất được đi. Gặp dòng chảy xa bờ: đừng bơi ngược, bơi song song với bờ hoặc nổi và gọi. Bật JavaScript để dùng minh họa.',
  src='Nguồn: Con sóng 9,90 và ảnh của Jérôme Brouillet: NPR, Olympics.com · Cách chấm và phạt cản trở: Olympics.com, ISA, Surfertoday · Dòng chảy xa bờ: <a href="https://www.weather.gov/safety/ripcurrent" rel="noopener">US National Weather Service / NOAA</a> · Sóng vỡ: Roger Williams University Pressbooks (Introduction to Oceanography), Marinespecies.org · Chấn thương: Nathanson và cộng sự 2002 · Mùa sóng Việt Nam: vietnamtourism.com, Nhân Dân · Lịch 2027: WSL (theo Carve Magazine), ISA, xem lại trước ngày thi đấu. Hình sóng và điểm số trong minh họa tự dựng.',
  more=SPORT_MORE),
 dict(slug='pickleball-cho-nguoi-moi', date='10/12/2026', data='pickleball', stage='stage-pickleball.js', three=False, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Pickleball cho người mới: trò chơi của sự kiên nhẫn | HLV Sức Khỏe',
  desc='Pickleball cho người chưa biết gì: sân, vợt, bóng; giao bóng và cách đọc điểm “0 – 0 – 2”; luật hai lần nảy và vùng bếp tự thử trên sân minh họa; bỏ nhỏ, đánh mạnh, cú thả thứ ba; chơi lâu dài không chấn thương. Năm góc nhìn, ba tầng nội dung.',
  ogt='Pickleball: trò chơi của sự kiên nhẫn', ogd='Tự thử luật hai lần nảy và vùng bếp, tập đọc điểm “0 – 0 – 2”, xem vì sao người chơi giỏi lại đánh nhẹ.',
  kicker='Thể thao · Đánh đôi · Cho người mới', h1='Pickleball: trò chơi của sự <em>kiên nhẫn</em>',
  dek='Năm 1965, ba ông bố hạ một cái lưới cầu lông xuống 0,91 mét – và vô tình tạo ra môn thể thao đang làm cả Việt Nam mê mẩn. Bài này cho bạn tự giao bóng, tự phạm lỗi bếp, tự đọc điểm trên một sân minh họa, rồi hiểu vì sao người chơi giỏi lại đánh nhẹ.',
  read='Đọc và thử 6–12 phút', stitle='Sân đánh đôi · 13,41 × 6,10 m', ssub='Nhìn từ trên cao và mặt cắt ngang · người và bóng phóng to cho dễ nhìn · đường bay là minh họa',
  tools=row('Được – mất', b('data-scen','hainay','▶ Hai lần nảy đúng',True,'hot')+b('data-scen','volesom','▶ Vô lê quá sớm',cls='hot')+b('data-scen','volebep','▶ Chạm vạch bếp',cls='hot')+b('data-scen','da','▶ Bị đà kéo vào bếp',cls='hot')+b('data-scen','giaobep','▶ Giao vào bếp',cls='hot'))
       +row('Lối chơi', b('data-scen','dink','Bỏ nhỏ')+b('data-scen','drive','Đánh mạnh')+b('data-scen','tha','Thả bóng thứ ba'))
       +row('Đọc điểm', '<button type="button" data-pt="srv">Bên giao thắng pha</button><button type="button" data-pt="rcv">Bên đỡ thắng pha</button><button type="button" data-pt="new">Ván mới</button>'+b('data-mode','trad','Cách truyền thống',True)+b('data-mode','rally','Pha nào cũng có điểm'))
       +row('Lớp đo', '<button type="button" data-layer="clr" aria-pressed="false">📏 Độ cao qua lưới</button><button type="button" data-layer="zone" aria-pressed="false">Vùng bếp, ô giao</button>')
       +row('Góc máy', b('data-cam','top','Từ trên cao',True)+b('data-cam','side','Ngang lưới')+b('data-cam','ref','Mắt trọng tài vạch bếp'))
       +row('Xem', b('data-act','play','▶ Chạy lại',False,'hot')+b('data-spd','1','1×',True)+b('data-spd','0.5','½×')),
  noscript='Pickleball: sân 13,41 × 6,10 m, lưới 0,91 m (giữa 0,86 m), vùng bếp 2,13 m mỗi bên. Giao từ dưới lên, chéo sân, qua khỏi bếp. Hai lần nảy: quả giao và quả trả giao phải nảy. Không vô lê khi đứng trong bếp (vạch bếp tính là bếp). Cách đếm truyền thống: chỉ bên giao ghi điểm, ván 11 hơn 2. Bật JavaScript để dùng sân minh họa.',
  src='Nguồn: Luật chính thức USA Pickleball 2026 (sân, lưới, vùng cấm vô lê, giao bóng, hai lần nảy, cách đếm điểm; mục tính mọi pha – Selkirk tóm tắt thay đổi luật 2026) · Lịch sử: USA Pickleball “History of the Game” (Bainbridge 1965, lưới 60 → 36 inch, sân cố định 1967, công ty 1972, luật in 3/1984, giai thoại tên gọi, số người chơi SFIA) · Pickleball ở Việt Nam: Tuổi Trẻ 25/11/2025 “Vì sao chỉ mình Việt Nam phát cuồng với pickleball ở châu Á?” (khảo sát PPA Tour Asia) · Gãy xương do pickleball ở Mỹ 2002–2022 – Ghattas và cộng sự, Orthop J Sports Med 2024 (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11179465/" rel="noopener">PMC11179465</a>). Đường bay, thời gian, hệ số cản trong minh họa và phép tính là ví dụ giả định.',
  more=SPORT_MORE),
 dict(slug='bong-chuyen-cho-nguoi-moi', date='10/12/2026', data='bong-chuyen', stage='stage-bong-chuyen.js', three=False, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Bóng chuyền cho người mới: ba chạm và một vòng xoay | HLV Sức Khỏe',
  desc='Bóng chuyền cho người chưa biết gì: sân 18 × 9 m, lưới nam 2,43 m, nữ 2,24 m; ba chạm đỡ – chuyền – đập; vòng xoay và luật vị trí mới 2025; tính điểm mọi pha; libero. Tự thử lỗi bốn chạm, chạm lưới, đứng sai vị trí trên sân minh họa. Năm góc nhìn, ba tầng nội dung.',
  ogt='Bóng chuyền: ba chạm và một vòng xoay', ogd='Từ set thắng lịch sử của tuyển nữ Việt Nam trước Ba Lan: tự thử ba chạm, vòng xoay, luật vị trí 2025 và cách tính điểm.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Bóng chuyền: ba chạm và một <em>vòng xoay</em>',
  dek='Ngày 23/8/2025, trong trận đầu tiên ở giải vô địch thế giới, tuyển nữ Việt Nam thắng đội hạng ba thế giới một set 25 – 23. Bài này cho bạn tự đỡ – chuyền – đập, tự xoay vòng, tự đứng sai vị trí trên một sân minh họa để hiểu vì sao điều đó có thể xảy ra.',
  read='Đọc và thử 6–12 phút', stitle='Sân bóng chuyền · 18 × 9 m', ssub='Nhìn từ trên cao và mặt cắt ngang · người và bóng phóng to cho dễ nhìn · pha bóng là hình vẽ minh họa',
  tools=row('Được – mất', b('data-scen','bacham','▶ Ba chạm ghi điểm',True,'hot')+b('data-scen','cham4','▶ Chạm lần thứ tư',cls='hot')+b('data-scen','luoi','▶ Chạm lưới',cls='hot')+b('data-scen','hangsau','▶ Đập sai từ hàng sau',cls='hot'))
       +row('Vị trí', b('data-scen','saivitri','▶ Đứng sai khi đỡ giao',cls='hot')+b('data-scen','tudo','▶ Bên giao đứng tự do (2025)',cls='hot')+'<button type="button" data-rot="1">↻ Xoay một lượt</button><button type="button" data-lib="1" aria-pressed="false">Libero vào sân</button>')
       +row('Tính điểm', '<button type="button" data-pt="h">Đội bạn thắng pha</button><button type="button" data-pt="o">Đối thủ thắng pha</button><button type="button" data-pt="new">Set mới</button>')
       +row('Lớp đo', '<button type="button" data-layer="layer3" aria-pressed="false">📏 Vùng tấn công 3 m</button><button type="button" data-layer="layerO" aria-pressed="false">Các cặp phải giữ thứ tự</button><button type="button" data-layer="layerT" aria-pressed="false">⏱ Thời gian bóng bay</button>')
       +row('Góc máy', b('data-cam','top','Từ trên cao',True)+b('data-cam','side','Ngang lưới')+b('data-cam','ref','Mắt trọng tài thứ hai')+b('data-net','nu','Lưới nữ 2,24 m',True)+b('data-net','nam','Lưới nam 2,43 m'))
       +row('Xem', b('data-act','play','▶ Chạy lại',False,'hot')+b('data-spd','1','1×',True)+b('data-spd','0.5','½×')),
  noscript='Bóng chuyền: sân 18 × 9 m, lưới nam 2,43 m, nữ 2,24 m, vạch tấn công cách lưới 3 m. Mỗi đội 6 người, tối đa 3 chạm (chắn không tính), không ai chạm hai lần liền. Pha nào cũng có điểm, set đến 25 (set 5 đến 15), hơn 2 điểm. Giành lại quyền giao thì xoay một bước theo chiều kim đồng hồ. Từ 2025 chỉ bên đỡ giao phải đứng đúng thứ tự. Bật JavaScript để dùng sân minh họa.',
  src='Nguồn: Luật bóng chuyền chính thức FIVB 2025–2028 và bản tóm tắt các thay đổi (luật 7.4 vị trí khi giao bóng, 10.1.2, 11.1.2, 19.4.2 libero) · Trận Việt Nam – Ba Lan 23/8/2025 ở Phuket: Volleyball World “Stysiak scores 29 as Poland overcome valiant Vietnam”, Báo Lao Động “Set thắng lịch sử của bóng chuyền nữ Việt Nam trước đội hạng 3 thế giới”, VOV, Báo Lào Cai (lần đầu dự giải), Báo Văn Hóa (thua cả ba trận vòng bảng) · Lịch sử: FIVB “History of volleyball” (Morgan 1895, Halstead 1896, 6 người 1918, 3 chạm 1922); Olympics.com (FIVB thành lập 4/1947 ở Paris, Olympic Tokyo 1964) · Chấn thương: Bahr R, Bahr IA, Scand J Med Sci Sports 1997; Verhagen E và cộng sự, Am J Sports Med 2004. Đường bay, thời gian, tốc độ cú đập và xác suất trong phép tính là ví dụ giả định.',
  more=SPORT_MORE),
 dict(slug='cau-long-cho-nguoi-moi', date='9/12/2026', data='cau-long', stage='stage-cau-long.js', three=False, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Cầu lông cho người mới: quả cầu biết phanh | HLV Sức Khỏe',
  desc='Cầu lông cho người chưa biết gì: sân 13,40 m, biên đơn và biên đôi, lưới 1,55 m; giao cầu thấp hơn 1,15 m; ván 21 điểm và ô giao theo điểm chẵn – lẻ; phông, đập, bỏ nhỏ; đánh đơn và đánh đôi; phòng đứt gân gót. Đường cầu bay tính theo lực cản không khí trên sân minh họa. Cầu lông phổ biến ở đâu, giải nào để xem.',
  ogt='Cầu lông: quả cầu biết phanh', ogd='Cú đập 300 km/h chạm sàn chỉ còn một phần tư tốc độ. Tự giao cầu, đọc điểm, so phông cầu với bỏ nhỏ trên sân minh họa.',
  kicker='Thể thao · Vợt · Cho người mới', h1='Cầu lông: quả cầu <em>biết phanh</em>',
  dek='Quả cầu nặng chưa tới 6 gam có thể rời vợt nhanh hơn xe đua, rồi chậm hẳn lại chỉ sau một tích tắc. Bài này cho bạn tự giao cầu, tự đọc điểm, so cú phông, cú đập và cú bỏ nhỏ trên một sân minh họa có đường cầu bay tính theo lực cản không khí.',
  read='Đọc và thử 6–12 phút', stitle='Sân cầu lông · 13,40 × 6,10 m', ssub='Nhìn từ trên cao và mặt cắt ngang · người và cầu phóng to · đường bay theo mô hình lực cản (minh họa)',
  tools=row('Cú đánh', b('data-scen','giao','▶ Giao cầu đúng',True,'hot')+b('data-scen','giaoloi','▶ Giao quá 1,15 m',cls='hot')+b('data-scen','phong','▶ Phông cầu')+b('data-scen','dap','▶ Đập cầu')+b('data-scen','bonho','▶ Bỏ nhỏ'))
       +row('Trong – ngoài', b('data-scen','vach','▶ Cầu chạm vạch',cls='hot')+b('data-scen','bien','▶ Rơi giữa hai biên',cls='hot')+b('data-mode','don','Đánh đơn',True)+b('data-mode','doi','Đánh đôi'))
       +row('Đọc điểm', '<button type="button" data-pt="A">Bên bạn thắng pha</button><button type="button" data-pt="B">Đối thủ thắng pha</button><button type="button" data-pt="new">Ván mới</button>')
       +row('Lớp đo', '<button type="button" data-layer="h" aria-pressed="false">📏 Độ cao và tốc độ cầu</button><button type="button" data-layer="z" aria-pressed="false">Tên các vạch</button>')
       +row('Xem', b('data-act','play','▶ Chạy lại',False,'hot')+b('data-spd','1','1×',True)+b('data-spd','0.25','¼×')),
  noscript='Cầu lông: sân 13,40 m dài, rộng 6,10 m (đôi) hoặc 5,18 m (đơn); lưới 1,55 m ở cột, 1,524 m ở giữa. Giao cầu từ dưới lên, chéo sân, cả quả cầu thấp hơn 1,15 m lúc chạm vợt. Ván 21 điểm, hơn 2, chạm 30; điểm bên giao chẵn giao ô phải, lẻ giao ô trái. Cầu chạm vạch là cầu trong. Bật JavaScript để dùng sân minh họa.',
  src='Nguồn: Luật Cầu lông BWF (Laws of Badminton: sân, lưới, quả cầu, giao cầu, tính điểm 21 điểm) và quy định giao cầu độ cao cố định 1,15 m (BWF, áp dụng từ 2018) · Kỷ lục cú đập 565 km/h của Satwiksairaj Rankireddy (Guinness World Records, 2023) · Lịch sử: BWF, Badminton England (Badminton House, 1873; All England 1899; Olympic 1992) · Giải vô địch thế giới 2026 New Delhi 17–23/8/2026 và Thomas & Uber Cup 2026 Horsens – BWF (<a href="https://corporate.bwfbadminton.com/news-single/2024/05/01/denmark-and-india-awarded-hosting-rights-to-bwf-major-championships-2025-2026" rel="noopener">bwfbadminton.com</a>) · Mô hình lực cản và tốc độ rơi giới hạn của quả cầu: Darbois Texier, Cohen, Quéré, Clanet, “The physics of badminton”, New J Phys 2015 (tóm tắt: <a href="https://phys.org/news/2015-06-physics-badminton.amp" rel="noopener">phys.org</a>) và “Shuttlecock dynamics” (<a href="https://hal-polytechnique.archives-ouvertes.fr/hal-01025971v1" rel="noopener">HAL</a>). Đường bay, tốc độ trong minh họa là mô hình để thấy xu hướng.',
  more=SPORT_MORE),
 dict(slug='bong-chay-cho-nguoi-moi', date='9/12/2026', data='bong-chay', stage='stage-bong-chay.js', three=False, back='#san-bong', backtxt='← Sân vận động',
  title='Bóng chày cho người mới: thất bại bảy lần trong mười | HLV Sức Khỏe',
  desc='Bóng chày cho người chưa biết gì: sân kim cương 27,43 m, gò ném 18,44 m; bóng – strike – out và vùng strike; chạy gôn, home run, grand slam; chín hiệp, chín vị trí; đồng hồ ném MLB. Mở đầu từ chung kết World Baseball Classic 2026. Bóng chày phổ biến ở đâu, giải nào để xem.',
  ogt='Bóng chày: thất bại bảy lần trong mười', ogd='Tự ném vào vùng strike, đếm bóng – strike – out, xem cuộc đua ở gôn 1 và một cú grand slam trên sân minh họa đúng tỉ lệ.',
  kicker='Thể thao · Đồng đội · Cho người mới', h1='Bóng chày: thất bại bảy lần <em>trong mười</em>',
  dek='Đêm 17/3/2026 ở Miami, Venezuela thắng Mỹ 3 – 2 ở chung kết World Baseball Classic nhờ một cú đánh ở hiệp 9. Bài này cho bạn tự ném vào vùng strike, tự đếm bóng – strike – out và xem chuyện gì xảy ra khi quả bóng được đánh trúng, trên một sân minh họa đúng tỉ lệ.',
  read='Đọc và thử 6–12 phút', stitle='Sân bóng chày · gôn cách nhau 27,43 m', ssub='Nhìn từ trên cao (đúng tỉ lệ) và vùng strike nhìn từ sau người bắt bóng · người và bóng phóng to',
  tools=row('Ném', b('data-pitch','giua','Giữa vùng strike')+b('data-pitch','goc','Sượt góc')+b('data-pitch','cao','Quá cao')+b('data-pitch','ngoai','Lệch ngoài')+b('data-pitch','vung','Vung hụt')+b('data-pitch','foul','Đánh foul'))
       +row('Đánh trúng', b('data-hit','dat','▶ Bóng lăn đất',cls='hot')+b('data-hit','bay','▶ Bóng bổng',cls='hot')+b('data-hit','an','▶ Trúng an toàn',cls='hot')+b('data-hit','hr','▶ Home run',cls='hot'))
       +row('Trên gôn', b('data-bases','trong','Gôn trống',True)+b('data-bases','g1','Người ở gôn 1')+b('data-bases','g3','Người ở gôn 3')+b('data-bases','day','Đầy gôn'))
       +row('Lớp đo', '<button type="button" data-layer="kc" aria-pressed="false">📏 Khoảng cách</button><button type="button" data-layer="vung" aria-pressed="false">Ô vùng strike</button>')
       +row('Xem', b('data-act','new','⟲ Trận mới',False,'hot')),
  noscript='Bóng chày: bốn gôn cách nhau 27,43 m, gò ném cách nhà 18,44 m. Ba strike là out, bốn bóng được đi bộ lên gôn 1, ba out thì đổi lượt; trận 9 hiệp. Chạy qua đủ bốn gôn về nhà được 1 điểm; home run là bóng bay qua rào trong vùng fair. Bật JavaScript để dùng sân minh họa.',
  src='Nguồn: Official Baseball Rules (MLB) – kích thước sân, vùng strike, bóng – strike, foul, force out, tag up · Luật mới MLB 2023–2024 (đồng hồ ném, gôn lớn hơn, cấm dồn người phòng thủ) – MLB.com · Chung kết World Baseball Classic 17/3/2026: Venezuela 3 – 2 Mỹ – <a href="https://www.cbssports.com/mlb/news/world-baseball-classic-champions" rel="noopener">CBS Sports</a>, <a href="https://www.mlb.com/world-baseball-classic/history/2026" rel="noopener">MLB.com</a> · Bóng chày Việt Nam tại SEA Games – <a href="https://tuoitre.vn/tuyen-bong-chay-viet-nam-quyet-tam-gianh-vang-tai-sea-game-33-20251126182655683.htm" rel="noopener">Tuổi Trẻ</a> · Giới hạn số quả ném cho trẻ em – MLB và USA Baseball “Pitch Smart”. Thời gian chạy, ném trong minh họa là số trung bình để thấy xu hướng.',
  more=SPORT_MORE),
 dict(slug='pickleball-lao-cuu-bong-hay-buong-bong', date='10/12/2026', data='pickleball-nga', stage='stage-pickleball-nga.js', three=False, back='#nha-thi-dau', backtxt='← Nhà thi đấu',
  title='Pickleball: lao cứu bóng hay buông bóng? Bài học từ một cú ngã gãy xương đùi | HLV Sức Khỏe',
  desc='Sau cú ngã gãy xương đùi trên sân pickleball ở Hải Phòng (9/12/2026): luật hai lần nảy và vùng bếp tạo ra quả bóng ngắn thế nào, nửa giây lao cứu bóng dồn lực vào xương đùi ra sao, vai trò của loãng xương, cách đứng, cách dừng, cách buông bóng và sơ cứu khi nghi gãy xương.',
  ogt='Pickleball: lao cứu bóng hay buông bóng?', ogd='Gãy xương đùi khi lao cứu bóng: do động tác, do xương yếu hay cả hai? Thử ba cách đỡ một quả bóng ngắn trên sân minh họa.',
  kicker='Thể thao · An toàn · Chuyện đang nóng', h1='Pickleball: lao cứu bóng hay <em>buông</em> bóng?',
  dek='Chiều 9/12/2026, một pha lao người cứu bóng ngắn trên sân pickleball ở Hải Phòng kết thúc bằng một cái chân gãy. Bài này dùng một sân minh họa để thấy luật chơi tạo ra quả bóng ngắn thế nào, cú lao dồn lực vào xương đùi ra sao, và vì sao câu trả lời thường là: động tác và xương yếu cộng lại.',
  read='Đọc và thử 6–10 phút', stitle='Một quả bóng ngắn, ba cách đỡ', ssub='Hình vẽ minh họa tự dựng, không phải người trong sự việc · cán cân Lực – Sức chịu là thang điểm định tính',
  tools=row('Cách đỡ', b('data-move','lao','🏃 Lao một bước dài',True)+b('data-move','buoc','👟 Dừng bằng bước nhỏ')+b('data-move','buong','✋ Buông bóng'))
       +row('Chỗ đứng', b('data-pos','cuoi','Cuối sân',True)+b('data-pos','giua','Giữa sân')+b('data-pos','bep','Sát vạch bếp'))
       +row('Xương', b('data-bone','khoe','Khỏe',True)+b('data-bone','thieu','Thiếu xương')+b('data-bone','loang','Loãng xương')+b('data-bone','ton','Có tổn thương sẵn'))
       +row('Lớp đo', b('data-layer','luc','➜ Các lực',True)+b('data-layer','goc','⊙ Trọng tâm, chân đế, góc gối'))
       +row('Xem', b('data-act','play','▶ Chạy lại pha bóng',False,'hot')+b('data-spd','1','1×')+b('data-spd','0.5','½×',True)+b('data-spd','0.25','¼×')),
  noscript='Gãy xương đùi khi lao cứu bóng thường do hai thứ cộng lại: lực lớn từ cú lao (phanh bằng một bước, chân trụ kẹt, thân xoay, đổ người lên đùi đang gập) và sức chịu của xương (loãng xương, tổn thương sẵn). Người chơi: tiến lên gần vạch bếp, dừng bằng bước nhỏ, buông quả bóng ngoài tầm, khởi động kỹ; phụ nữ từ 45 tuổi hỏi bác sĩ về đo mật độ xương. Nghi gãy xương đùi: không kéo, không nắn, chèn giữ, gọi 115.',
  src='Nguồn: sự việc ngày 9/12/2026 – <a href="https://znews.vn/nguoi-phu-nu-nga-bien-dang-chan-khi-choi-pickleball-post1702333.html" rel="noopener">Znews</a>, <a href="https://kenh14.vn/tay-vot-nu-gap-chan-thuong-nghiem-trong-sau-pha-cuu-bong-tren-san-pickleball-21526120920015639.chn" rel="noopener">Kenh14</a>, <a href="https://kenh14.vn/video-nguoi-phu-nu-hai-phong-gay-gap-dui-khi-choi-pickleball-khien-nguoi-xem-am-anh-bac-si-chi-ro-viec-can-lam-tranh-chan-thuong-the-thao-215261210003451529.chn" rel="noopener">Kenh14 (nhận định của bác sĩ)</a> · ca người mẫu gãy xương đùi năm 2025 – <a href="https://tuoitre.vn/tu-viec-mot-nguoi-mau-bi-gay-xuong-dui-khi-choi-pickleball-benh-vien-khuyen-cao-gi-20250405110651308.htm" rel="noopener">Tuổi Trẻ</a>, <a href="https://znews.vn/pickleball-nhe-nhang-vi-sao-ky-han-bi-gay-xuong-dui-post1543500.html" rel="noopener">Znews</a> · Gãy xương do pickleball ở Mỹ 2002–2022 – Ghattas và cộng sự, Orthop J Sports Med 2024 (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11179465/" rel="noopener">PMC11179465</a>) · Mật độ xương phụ nữ Việt quanh mãn kinh – Ho-Pham và cộng sự, Osteoporos Int 2023 (<a href="https://doi.org/10.1007/s00198-023-06757-z" rel="noopener">doi</a>) · Vỏ thân xương đùi và gãy do chấn thương nhẹ – Napoli và cộng sự, J Clin Endocrinol Metab 2012 (<a href="https://doi.org/10.1210/jc.2011-3256" rel="noopener">doi</a>) · Gãy xương đùi không điển hình khi dùng bisphosphonat lâu – Çakmak và cộng sự, Acta Orthop Traumatol Turc 2013 (<a href="https://doi.org/10.3944/aott.2013.2934" rel="noopener">doi</a>) · Ngã đập hông ở người cao tuổi – Hayes và cộng sự, Calcif Tissue Int 1993 (<a href="https://doi.org/10.1007/BF00298717" rel="noopener">doi</a>) · Đặc điểm gãy xương đùi theo tuổi – Yuan và cộng sự (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9483057" rel="noopener">PMC9483057</a>) · Cơ tính của xương – Morgan và cộng sự, Annu Rev Biomed Eng 2018 (<a href="https://doi.org/10.1146/annurev-bioeng-062117-121139" rel="noopener">doi</a>) · Dinh dưỡng cho người tập luyện – Thomas và cộng sự, Med Sci Sports Exerc 2016 (<a href="https://doi.org/10.1249/MSS.0000000000000852" rel="noopener">doi</a>) · Canxi – <a href="https://ods.od.nih.gov/factsheets/Calcium-Consumer/" rel="noopener">NIH ODS</a> · Kích thước sân, luật bếp và hai lần nảy – luật chính thức USA Pickleball. Sân, người và các con số trong minh họa là mô hình định tính để thấy xu hướng.',
  more=SPORT_MORE),
 dict(slug='fsd-v15-xe-tu-lai-co-giam-sat', date='25/11/2026', data='fsd-v15', stage='stage-fsd-v15.js', three=False, back='#goc-cong-nghe', backtxt='← Góc công nghệ',
  title='FSD v15: khi chiếc xe cho bạn xem nó đang nghĩ gì – tự lái có giám sát | HLV Sức Khỏe',
  desc='Tesla FSD (Supervised) v15 có gì mới, con số “an toàn hơn 25 lần” nên hiểu thế nào, và vì sao người ngồi ghế giám sát vẫn phải tỉnh táo. Tự thử trên con đường mô phỏng: màn hình kiểu cũ và Reality View, quãng đường dừng xe, đo phản xạ của bạn.',
  ogt='FSD v15: khi chiếc xe cho bạn xem nó đang nghĩ gì', ogd='So màn hình cũ với Reality View, liếc điện thoại 3 giây trên con đường mô phỏng, và tự đo phản xạ của người giám sát.',
  kicker='Công nghệ · Lái xe an toàn · Mới', h1='FSD v15: khi chiếc xe cho bạn xem <em>nó đang nghĩ gì</em>',
  dek='Ngày 21/11/2026, Tesla bắt đầu phát hành bản 15 của phần mềm “tự lái có giám sát”, kèm một màn hình mới đẹp như phim và lời hứa xử lý tình huống nguy hiểm tốt hơn 25 lần. Bài này cho bạn ngồi thử ghế giám sát trên một con đường mô phỏng – và tự thấy vì sao đôi mắt người lái vẫn chưa thể nghỉ.',
  read='Đọc và thử 7–12 phút', stitle='Con đường mô phỏng · nhìn từ trên cao', ssub='Xe và vật cản phóng to 1,8 lần cho dễ nhìn · cách máy phát hiện vật cản là ví dụ giả định, không phải dữ liệu của Tesla',
  tools=row('Xem', b('data-view','world','Thực tế',True)+b('data-view','old','Màn hình kiểu cũ')+b('data-view','rv','Kiểu Reality View')+b('data-view','split','Chia đôi'))
       +row('Được – mất', b('data-scen','auto','▶ Máy thấy kịp',cls='hot')+b('data-scen','watch','▶ Ca hiếm · bạn nhìn đường',cls='hot')+b('data-scen','phone','▶ Ca hiếm · liếc điện thoại 3 s',cls='hot')+b('data-scen','trust','▶ Ca hiếm · tin máy hoàn toàn',cls='hot'))
       +row('Thử sức', b('data-scen','test','▶ Thử làm người giám sát',cls='hot')+'<button type="button" data-act="reset">Đặt lại</button>')
       +row('Tình huống', b('data-haz','box','📦 Thùng hàng rơi',True)+b('data-haz','dog','🐕 Chó chạy ra')+b('data-haz','moto','🛵 Xe máy tạt đầu')+b('data-speed','40','40 km/h')+b('data-speed','60','60 km/h',True)+b('data-speed','90','90 km/h')+b('data-road','dry','Đường khô',True)+b('data-road','wet','Đường ướt'))
       +row('Lớp đo', '<button type="button" data-layer="stop" aria-pressed="false">📏 Quãng dừng xe</button><button type="button" data-layer="cams" aria-pressed="false">🎥 Vùng nhìn 8 camera</button>'),
  noscript='FSD (Supervised) v15 bắt đầu phát hành ngày 21/11/2026. Đây vẫn là hệ thống hỗ trợ lái cấp 2: người lái chịu trách nhiệm và phải nhìn đường liên tục. Ở 60 km/h, mỗi giây xe đi gần 17 m; liếc điện thoại 3 giây là 50 m đi mù. Bật JavaScript để dùng con đường mô phỏng.',
  src='Nguồn (đúng tới 25/11/2026): Not a Tesla App – ghi chú phát hành 2026.38.6.11 (FSD 15) và bài “FSD v15 rolls out” · Electrek, 21/11/2026 “Tesla launches FSD v15…” · Forbes (Brad Templeton), 22/11/2026 “Tesla FSD V15 offers stunning visualizations that distract from 25x” · Digital Trends; Teslarati (ghi chú phát hành đầy đủ); Tesla Oracle (phát hành rộng tháng 12); Basenor (theo dõi đợt phát hành) · RDW cấp phép tại Hà Lan 4/2026 (Electrek, The Next Web, electrive) · EU hoãn bỏ phiếu tới tháng 12 (Electrek 25/9/2026; Reuters) · Đổi tên Tesla Assisted Driving (electrive 12/10/2026) · Giới hạn vượt tốc độ 10% (Electrek 3/11/2026) · Các nước có FSD và gói 99 USD/tháng (The Next Web) · Tesla Motors Việt Nam (Drive Tesla Canada 14/9/2026) · v14 Lite cho HW3, mục tiêu không giám sát quý II/2027 (DigitalToday) · WHO, Global status report on road safety 2023 (1,19 triệu người tử vong mỗi năm) · NTSB, báo cáo vụ Tempe 2018 (HAR-19/03) · L. Bainbridge (1983), “Ironies of automation”, Automatica · A. Eriksson &amp; N. Stanton (2017), “Takeover time in highly automated vehicles”, Human Factors · AASHTO (thời gian phản ứng 2,5 s cho tầm nhìn dừng xe). Vùng nhìn camera theo thông số Tesla công bố cho hệ camera đời trước (250 / 150 / 60 / 80 / 100 / 50 m), hệ AI4 có thể khác. Hệ số bám đường, khoảng cách máy phát hiện vật cản và mọi số trong mô phỏng là ví dụ giả định.',
  more=DRIVE_MORE),
 dict(slug='bong-da-cho-nguoi-moi', data='bong-da', stage='stage-bong-da.js', three=True, back='#goc-the-thao', backtxt='← Góc thể thao',
  title='Bóng đá cho người mới: nhìn ra khoảng trống | HLV Sức Khỏe',
  desc='Bóng đá cho người chưa biết gì: luật việt vị tự thử trên sân 3D đúng tỉ lệ, sơ đồ 4-4-2, 4-3-3, 3-5-2, cách xem trận như huấn luyện viên. Năm góc nhìn, ba tầng nội dung.',
  ogt='Bóng đá: môn thể thao của khoảng trống', ogd='Tự thử luật việt vị trên sân 3D, đổi sơ đồ đội hình, học cách xem trận.',
  kicker='Thể thao · Đồng đội', h1='Bóng đá: môn thể thao của <em>khoảng trống</em>',
  dek='Vì sao một bàn thắng đẹp bị từ chối? Vì sao đội nào cũng “4-3-3”? Bài này cho bạn tự xếp đội hình và tự “phạm” luật việt vị trên một sân bóng 3D đúng tỉ lệ, rồi đọc theo góc nhìn của sử gia, huấn luyện viên, trọng tài biên, cầu thủ hay khán giả.',
  read='Đọc 6–12 phút tùy tầng', stitle='Sân bóng 3D · 105 × 68 m', ssub='Kéo để xoay · cuộn để phóng to · cầu thủ phóng to 1,6 lần cho dễ nhìn',
  tools=row('Sơ đồ', b('data-form','442','4-4-2',True)+b('data-form','433','4-3-3')+b('data-form','352','3-5-2')+b('data-runs','1','➜ Dòng chạy')+b('data-gaps','1','📏 Khoảng cách tuyến'))
       +row('Được – mất', b('data-scen','ontime','▶ Chạy đúng lúc',cls='hot')+b('data-scen','early','▶ Chạy sớm',cls='hot')+b('data-scen','trap','▶ Bẫy việt vị',cls='hot'))
       +row('Góc máy', b('data-cam','all','Toàn sân',True)+b('data-cam','ar','Trọng tài biên')+b('data-cam','goal','Sau khung thành')+b('data-cam','top','Từ trên cao')),
  noscript='Bóng đá: hai đội 11 người, hai hiệp 45 phút. Việt vị: lúc đồng đội chuyền, bạn không được gần khung thành đối phương hơn cả bóng lẫn hậu vệ áp chót. Bật JavaScript để dùng sân 3D và đọc đủ năm góc nhìn.',
  src='Nguồn: Luật Bóng đá IFAB (Điều 1 Sân thi đấu, Điều 11 Việt vị; bản 2026/27 do FA đăng) · Lịch sử luật trên trang lịch sử của IFAB (việt vị 1866–1925) · Bundesliga: các lần đổi luật việt vị 1925, 1990, 2005 · Tổng quan FIFA 11+ (Sadigursky và cộng sự, 2017). Luật 2 (bóng: chu vi 68–70 cm, nặng 410–450 g). Các mốc lịch sử khác (luật Cambridge 1848, FA 1863, RFU 1871, FIFA 1904, World Cup 1930, sơ đồ WM của Herbert Chapman sau 1925) là sự kiện được ghi nhận rộng rãi. Chỉ số xG, PPDA: định nghĩa phổ biến trong phân tích bóng đá, mỗi nhà cung cấp dữ liệu tính hơi khác nhau.',
  more=SPORT_MORE),
 dict(slug='golf-cho-nguoi-moi', data='golf', stage='stage-golf.js', three=True, back='#goc-the-thao', backtxt='← Góc thể thao',
  title='Golf cho người mới: trò chơi của sự trung thực | HLV Sức Khỏe',
  desc='Golf cho người chưa biết gì: đánh thử từng loại gậy, chọn đánh an toàn hay cắt qua hồ trên một hố par 4 dựng 3D, tự trải nghiệm gậy phạt và luật tự ghi điểm. Năm góc nhìn, ba tầng nội dung.',
  ogt='Golf: trò chơi của sự trung thực', ogd='Đánh an toàn hay cắt qua hồ? Tự chơi một hố par 4 3D và hiểu vì sao người chơi golf tự phạt mình.',
  kicker='Thể thao · Cá nhân', h1='Golf: trò chơi của sự <em>trung thực</em>',
  dek='Không hậu vệ, không trọng tài đứng cạnh – chỉ có bạn, mười bốn cây gậy và một hồ nước chắn đường. Bài này cho bạn tự chơi một hố par 4 trên sân 3D: chọn gậy, chọn đường, và tự quyết có cộng gậy phạt hay không.',
  read='Đọc 6–12 phút tùy tầng', stitle='Hố golf 3D · par 4, khoảng 340 m', ssub='Kéo để xoay · cuộn để phóng to · bóng và cờ được phóng to cho dễ nhìn',
  tools=row('Gậy', b('data-club','driver','Driver')+b('data-club','wood3','Gỗ 3')+b('data-club','iron7','Sắt 7')+b('data-club','wedge','Wedge')+b('data-club','putter','Putter')+'<button type="button" data-clear="1">Xoá dấu</button>')
       +row('Được – mất', b('data-plan','safe','▶ Đánh an toàn',cls='hot')+b('data-plan','risk','▶ Cắt qua hồ',cls='hot')+b('data-pen','1','⚠ Vùng phạt'))
       +row('Góc máy', b('data-cam','tee','Từ bệ phát bóng',True)+b('data-cam','top','Từ trên cao')+b('data-cam','green','Quanh green')),
  noscript='Golf: đưa bóng vào lỗ với ít gậy nhất; mỗi hố có par (số gậy chuẩn). Bóng vào hồ bị cộng 1 gậy phạt; người chơi tự ghi điểm và tự báo phạt. Bật JavaScript để chơi thử hố par 4.',
  src='Nguồn: Luật Golf của The R&A và USGA (bản hiệu lực từ 1/2023; Luật 3.3b về thẻ điểm, Luật 17 về khu vực phạt, Luật 18 về bóng ngoài biên); The R&A: giới thiệu bản luật 2023; giới hạn 14 gậy từ 1938; Hệ thống Handicap Thế giới (WHS, từ 2020); đạo luật Scotland năm 1457 cấm golf và bóng đá; Hội golf St Andrews thành lập 1754 (Royal & Ancient từ 1834); thông báo của R&A/USGA tháng 12/2023 về giới hạn độ xa của bóng; strokes gained theo Mark Broadie. Các con số trong phần tính kỳ vọng gậy là ví dụ giả định để minh họa cách tính. Khoảng cách gậy trong mô phỏng là ước lượng minh họa cho người chơi phong trào, không phải số đo.',
  more=SPORT_MORE),
 dict(slug='boi-loi-cho-nguoi-moi', data='boi-loi', stage='stage-boi-loi.js', three=True, back='#goc-the-thao', backtxt='← Góc thể thao',
  title='Bơi lội cho người mới: làm bạn với nước | HLV Sức Khỏe',
  desc='Bơi lội cho người chưa biết gì: bốn kiểu bơi trên bể Olympic 3D, thử đua hai tư thế để thấy lực cản, luật lặn 15 m, an toàn dưới nước. Năm góc nhìn, ba tầng nội dung.',
  ogt='Bơi lội: làm bạn với nước', ogd='Bốn kiểu bơi trên bể 3D, thử đua hai tư thế để thấy lực cản, luật 15 m và an toàn dưới nước.',
  kicker='Thể thao · Cá nhân', h1='Bơi lội: làm bạn với <em>nước</em>',
  dek='Vì sao người bơi giỏi trông như chẳng vội mà vẫn nhanh? Bài này cho bạn xem bốn kiểu bơi trên một bể Olympic 3D, cho hai người bơi cùng sức nhưng khác tư thế đua với nhau, và thử “phạm” luật lặn 15 m.',
  read='Đọc 6–12 phút tùy tầng', stitle='Bể bơi 3D · 50 × 25 m, 10 làn', ssub='Kéo để xoay · cuộn để phóng to · người bơi phóng to 1,5 lần',
  tools=row('Kiểu bơi', b('data-stroke','free','Tự do',True)+b('data-stroke','back','Ngửa')+b('data-stroke','breast','Ếch')+b('data-stroke','fly','Bướm')+b('data-fx','1','➜ Lực đẩy / lực cản'))
       +row('Được – mất', b('data-act','race','▶ Đua: thẳng người vs hông chìm',cls='hot')+b('data-act','dive12','▶ Lặn 12 m',cls='hot')+b('data-act','dive18','▶ Lặn 18 m',cls='hot'))
       +row('Góc máy', b('data-cam','deck','Trên bờ',True)+b('data-cam','under','Dưới nước')+b('data-cam','top','Từ trên cao')),
  noscript='Bơi lội: bốn kiểu bơi thi đấu là tự do, ngửa, ếch, bướm. Thân thẳng để bớt cản, thở ra dưới nước. Tự do, ngửa, bướm phải trồi lên trước mốc 15 m. Bật JavaScript để xem bể bơi 3D.',
  src='Nguồn: Luật bơi của World Aquatics (thẻ tham khảo luật 2023, 2026; thứ tự hỗn hợp, luật 15 m, chạm thành) · Lịch sử: FINA 1908, đổi tên World Aquatics 12/2022; bơi bướm tách khỏi bơi ếch năm 1952, vào Olympic 1956 · USA Swimming: lịch sử luật bơi · Olympic Munich 1972 (400 m hỗn hợp, cách biệt 0,002 giây) và quy định đo đến phần trăm giây · Lệnh cấm đồ bơi polyurethane từ 1/2010. Tốc độ, hệ số cản, diện tích trong mô phỏng và phần tính toán là số minh họa.',
  more=SPORT_MORE),
 dict(slug='nhac-co-dien-cho-nguoi-moi', data='nhac-co-dien', stage='stage-nhac.js', three=False, back='#goc-nghe-thuat', backtxt='← Góc hội họa',
  title='Nhạc cổ điển cho người mới: nghệ thuật của thời gian | HLV Sức Khỏe',
  desc='Nhạc cổ điển cho người chưa biết gì: nghe bốn nốt mở đầu Giao hưởng số 5, nghe Khúc hoan ca của Beethoven theo kiểu cổ điển, jazz, ngũ cung và điện tử, tự cảm nhận độ căng của hợp âm át và chọn cách giải tỏa. Âm thanh tổng hợp ngay trong trình duyệt.',
  ogt='Nhạc cổ điển: nghệ thuật của thời gian', ogd='Nghe cùng một giai điệu theo bốn thể loại, tự cảm nhận căng – giải tỏa của hợp âm, hiểu dàn nhạc giao hưởng.',
  kicker='Nghệ thuật · Âm nhạc', h1='Nhạc cổ điển: nghệ thuật của <em>thời gian</em>',
  dek='Vì sao bốn nốt nhạc viết năm 1808 vẫn làm người ta rùng mình? Bài này cho bạn nghe ngay trong trình duyệt: một giai điệu của Beethoven theo bốn cách, và một hợp âm “căng” mà bạn tự quyết cách giải tỏa.',
  read='Đọc và nghe 6–12 phút', stitle='Dàn nhạc trong trình duyệt', ssub='Bật loa · âm thanh tổng hợp bằng máy, không phải bản thu',
  tools=row('Nghe', b('data-play','motif','▶ Bốn nốt mở đầu')+b('data-play','ode','▶ Khúc hoan ca')+b('data-play','stop','■ Dừng')+'<button type="button" data-minor="1" aria-pressed="false">Giọng: trưởng (sáng)</button>')
       +row('Thời kỳ', b('data-era','baroque','Baroque')+b('data-era','classical','Cổ điển',True)+b('data-era','romantic','Lãng mạn')+b('data-era','modern','Thế kỷ 20'))
       +row('Thể loại', b('data-genre','classic','Cổ điển',True)+b('data-genre','jazz','Jazz')+b('data-genre','folk','Màu ngũ cung')+b('data-genre','edm','Điện tử'))
       +row('Căng – giải tỏa', b('data-play','tense','▶ Tạo độ căng rồi tự chọn cách kết',cls='hot')),
  noscript='Nhạc cổ điển: bốn nốt mở đầu Giao hưởng số 5 của Beethoven (ra mắt 22/12/1808, Vienna). Âm nhạc là nghệ thuật của thời gian: căng rồi giải tỏa. Bật JavaScript để nghe các ví dụ.',
  src='Nguồn: buổi hòa nhạc 22/12/1808 tại Theater an der Wien (Britannica; Carnegie Hall; Boston Symphony Orchestra) · Beethoven (1770–1827), Giao hưởng số 9 ra mắt 1824 · Khúc hoan ca: bài ca của Hội đồng châu Âu (1972), Liên minh châu Âu (1985) · Ký hiệu nhịp độ Beethoven công bố năm 1817 · Chuẩn cao độ La = 440 Hz (ISO 16) · Giao hưởng số 8 của Mahler ra mắt 1910 với hơn một nghìn người biểu diễn · Câu “số phận gõ cửa” đến từ hồi ký của Anton Schindler, người bị giới nghiên cứu nghi ngờ độ tin cậy. Giai điệu dùng trong bài đã thuộc phạm vi công cộng; phần hòa âm, phối khí và âm thanh do HLV Sức Khỏe tự tạo bằng máy.',
  more=ART_MORE+SPORT_MORE[:1]),
 dict(slug='hoi-hoa-cho-nguoi-moi', data='hoi-hoa', stage='stage-hoi-hoa.js', three=False, back='#goc-nghe-thuat', backtxt='← Góc hội họa',
  title='Hội họa cho người mới: học cách nhìn ánh sáng | HLV Sức Khỏe',
  desc='Hội họa cho người chưa biết gì: cùng một cảnh bến sông vẽ theo Phục Hưng, Ấn tượng, Lập thể, Siêu thực; kính lúp soi nét cọ, tách lớp màu, đổi bố cục 1/3, tắt sáng–tối và nóng–lạnh để thấy tranh “đổ”.',
  ogt='Hội họa: học cách nhìn ánh sáng', ogd='Một cảnh vẽ theo bốn trường phái, kính lúp soi nét cọ, tắt tương phản để thấy tranh “đổ”.',
  kicker='Nghệ thuật · Hội họa', h1='Hội họa: học cách nhìn <em>ánh sáng</em>',
  dek='Năm 1874, người Paris chê một bức tranh là “chưa vẽ xong”. Hôm nay nó là khởi đầu của hội họa hiện đại. Bài này cho bạn tự soi nét cọ, tách lớp màu, xếp lại bố cục và tắt ánh sáng của một bức tranh để hiểu vì sao.',
  read='Đọc và ngắm 6–12 phút', stitle='Bến sông buổi sớm · tranh do máy tự vẽ', ssub='Bấm vào tranh để soi bằng kính lúp',
  tools=row('Trường phái', b('data-style','ren','Phục Hưng')+b('data-style','impr','Ấn tượng',True)+b('data-style','fau','Dã thú')+b('data-style','cub','Lập thể')+b('data-style','sur','Siêu thực'))
       +row('Căng – giải tỏa', '<button type="button" data-t="contrast" aria-pressed="false" class="hot">Tắt sáng–tối</button><button type="button" data-t="temp" aria-pressed="false" class="hot">Tắt nóng–lạnh</button>')
       +row('Bố cục', b('data-comp','mid','Chân trời ở giữa')+b('data-comp','third','Theo quy tắc 1/3',True)+'<button type="button" data-t="grid" aria-pressed="false">Lưới</button>')
       +row('Lớp màu', ''.join(b('data-layer',k,t,True) for k,t in [('sky','Trời'),('far','Núi xa'),('water','Mặt nước'),('mid','Bờ tre'),('fore','Thuyền & lau'),('light','Nắng')])),
  noscript='Hội họa: ngày 15/4/1874 nhóm họa sĩ Ấn tượng mở triển lãm đầu tiên ở Paris; bức "Ấn tượng, mặt trời mọc" của Monet (1872) cho cả trào lưu một cái tên. Bật JavaScript để xem tranh minh họa và các công cụ.',
  src='Nguồn: Bộ Văn hóa Pháp – triển lãm thứ nhất 15/4–15/5/1874, 35 đại lộ Capucines · National Gallery of Art (Washington): 1874, khoảng 3.500 khách so với nửa triệu khách của Salon; Louis Leroy và chữ “ấn tượng” · Britannica: tám cuộc triển lãm Ấn tượng 1874–1886 · Salon Mùa Thu 1905 và chữ “fauves” của Louis Vauxcelles · Chevreul, định luật tương phản đồng thời (1839) · Alberti, <i>De pictura</i> (1435) · Ống màu thiếc (John Goffe Rand, 1841), xanh coban (1802), ultramarine tổng hợp (1828) · Chính sách ảnh mở của Met, Rijksmuseum, National Gallery of Art. Tranh minh họa do HLV Sức Khỏe tự vẽ bằng mã, không sao chép tác phẩm nào.',
  more=ART_MORE+SPORT_MORE[:1]),
dict(slug='sang-tac-bai-hat-cho-nguoi-moi', data='sang-tac', stage='stage-sang-tac.js', three=False, back='#goc-nghe-thuat', backtxt='← Góc nghệ thuật',
  title='Sáng tác bài hát cho người mới: tám chữ đầu tiên | HLV Sức Khỏe',
  desc='Tự viết một câu hát tám chữ ngay trong trình duyệt: chọn vòng hợp âm I–V–vi–IV, chấm nốt cho từng chữ, soát “lệch dấu” để chữ không bị nghe nhầm, thử kết lửng và kết trọn. Năm góc nhìn, ba tầng nội dung.',
  ogt='Sáng tác bài hát: tám chữ đầu tiên', ogd='Tự chấm nốt cho một câu hát, nghe máy hát lại, và xem vì sao “gió” bị hát thành “giò”.',
  kicker='Nghệ thuật · Âm nhạc', h1='Sáng tác bài hát: <em>tám chữ</em> đầu tiên',
  dek='Tiếng Việt có sáu thanh, nên giai điệu đi sai một nốt là chữ đổi nghĩa. Bài này cho bạn tự viết một câu hát tám chữ trên vòng hợp âm có sẵn, nghe máy hát lại, và tự “gây lỗi” lệch dấu để hiểu quy tắc đầu tiên của người viết ca khúc Việt.',
  read='Đọc và thử 6–12 phút', stitle='Bàn viết bài hát · thang năm âm, giọng Đô trưởng', ssub='Bật loa · bấm vào lưới để đổi nốt · giọng hát và đàn tổng hợp bằng máy',
  tools=row('Vòng hợp âm', b('data-prog','pop','I–V–vi–IV',True)+b('data-prog','50s','I–vi–IV–V')+b('data-prog','sad','vi–IV–I–V')+b('data-prog','jazz','ii–V–I'))
       +row('Nghe', b('data-play','line','▶ Hát câu này')+b('data-play','stop','■ Dừng')+'<button type="button" data-check="1" aria-pressed="true">Soát dấu</button>'+b('data-clear','1','Xóa giai điệu'))
       +row('Được – mất', b('data-preset','bad','▶ Câu lệch dấu',cls='hot')+b('data-preset','good','▶ Câu khớp dấu',cls='hot'))
       +row('Kết câu', b('data-end','open','Kết lửng (V)',cls='hot')+b('data-end','home','Kết trọn (I)',True,cls='hot'))
       +row('Hình thức', b('data-form','vc','Đoạn – Điệp khúc',True)+b('data-form','aaba','AABA')),
  noscript='Sáng tác bài hát: tân nhạc Việt Nam thường được tính từ buổi biểu diễn của Nguyễn Văn Tuyên ở Hà Nội ngày 9/6/1938. Quy tắc đầu tiên của ca khúc tiếng Việt: giai điệu đi theo dấu thanh để chữ không bị nghe nhầm. Bật JavaScript để tự viết thử một câu hát.',
  src='Nguồn: mốc 9/6/1938 và buổi diễn của Nguyễn Văn Tuyên ở Hà Nội (Jason Gibbs, “Nhạc tiền chiến: the origins of Vietnamese popular song”; RFA; Việt Nam News – triển lãm lịch sử tân nhạc ở Hà Nội); lời kể của Nguyễn Văn Tuyên về việc “bám sát tiếng nói giàu âm điệu” (phỏng vấn đăng trên Doanh Nhân Plus); bài hát kiểu phương Tây năm 1911 của Đoàn Quang Đạt (bài nghiên cứu “Tân nhạc: notes toward a social history of Vietnamese music in the twentieth century”) · Vụ “Blurred Lines” (2015, phúc thẩm 2018) và vụ “Thinking Out Loud” (5/2023): WIPO Magazine (9/2023), Rolling Stone, Al Jazeera · Luật Sở hữu trí tuệ Việt Nam (Điều 6, Điều 27: thời hạn bảo hộ suốt đời tác giả và 50 năm sau khi mất). Mô hình mức cao độ của sáu thanh trong phần soát dấu là đơn giản hóa để minh họa.',
  more=ART_MORE+SPORT_MORE[:1]),
 dict(slug='ba-le-cho-nguoi-moi', data='ba-le', stage='stage-ba-le.js', three=False, back='#goc-nghe-thuat', backtxt='← Góc nghệ thuật',
  title='Ba lê cho người mới: đối thoại với trọng lực | HLV Sức Khỏe',
  desc='Ba lê cho người chưa biết gì: năm tư thế chân và tay, xoay mở đúng và ép sai, thử kiễng chân giữ thăng bằng, xoay vòng có và không giữ điểm nhìn, so sánh với múa đương đại, múa dân gian Việt và hip-hop.',
  ogt='Ba lê: đối thoại với trọng lực', ogd='Năm tư thế, xoay mở đúng và sai, thử giữ thăng bằng trên nửa mũi chân và xoay vòng không chóng mặt.',
  kicker='Nghệ thuật · Múa', h1='Ba lê: đối thoại với <em>trọng lực</em>',
  dek='Vì sao vũ công xoay mười vòng mà không chóng mặt? Vì sao chỉ ngả một chút là ngã? Bài này cho bạn điều khiển một vũ công: đổi năm tư thế, ép chân quá sức để thấy đầu gối bị xoắn, kiễng lên để thấy trọng tâm, và xoay vòng có hoặc không giữ điểm nhìn.',
  read='Đọc và thử 6–12 phút', stitle='Phòng tập · vũ công do máy tự vẽ', ssub='Chấm vàng là trọng tâm · vạch dưới chân là chân đế · bên phải là bàn chân nhìn từ trên xuống',
  tools=row('Tư thế', ''.join(b('data-pos',str(i),'Thứ '+n,i==1) for i,n in [(1,'nhất'),(2,'hai'),(3,'ba'),(4,'tư'),(5,'năm')]))
       +row('Xoay mở', b('data-turn','ok','Vừa sức hông',True)+b('data-turn','force','Ép quá sức',cls='hot'))
       +row('Được – mất', b('data-act','bal-ok','▶ Kiễng chân thẳng người',cls='hot')+b('data-act','bal-fall','▶ Kiễng chân ngả người',cls='hot')+b('data-act','spot','▶ Xoay có điểm nhìn',cls='hot')+b('data-act','nospot','▶ Xoay không điểm nhìn',cls='hot')+b('data-act','pointe','Mũi giày'))
       +row('Thể loại', b('data-genre','ballet','Ba lê cổ điển',True)+b('data-genre','contemp','Đương đại')+b('data-genre','viet','Dân gian Việt')+b('data-genre','hiphop','Hip-hop')),
  noscript='Ba lê: Viện Hàn lâm Múa Hoàng gia được vua Louis XIV lập tháng 3/1661; năm tư thế chân do Pierre Beauchamp hệ thống hóa. Mũi chân xoay mở từ khớp hông, đầu gối luôn theo hướng mũi chân. Bật JavaScript để điều khiển vũ công minh họa.',
  src='Nguồn: Académie Royale de Danse thành lập tháng 3/1661 (Britannica – Paris Opéra Ballet; Wikipedia – Académie Royale de Danse, có tranh luận về vai trò của Beauchamp); Britannica – Pierre Beauchamp và năm tư thế; Britannica – Western dance (Feuillet, Chorégraphie, 1700; Louis XIV thôi múa năm 1669); Les Grands Ballets Canadiens – tư thế tay bổ sung thế kỷ 19, pointe khoảng 1820; La Sylphide (1832); Hồ thiên nga: ra mắt Bolshoi 4/3/1877, bản Petipa–Ivanov tại Mariinsky 27/1/1895 (Petipa Society; V&A) · Hướng dẫn mũi giày: Weiss và cộng sự, J Dance Med Sci 2009;13(3):90-2; AAP HealthyChildren – Ballet and Dance; Journal of Dance Medicine & Science 2025 (khảo sát giáo viên). Các số đo chân đế, trọng tâm, góc xoay trong mô phỏng là ví dụ ước lượng để minh họa.',
  more=ART_MORE+SPORT_MORE[:1]),
 dict(slug='mua-dan-gian-viet-nam', date='25/11/2026', data='mua-dan-gian', stage='stage-mua-dan-gian.js', three=False, back='#goc-nghe-thuat', backtxt='← Góc nghệ thuật',
  title='Múa dân gian Việt: tay, nón, quạt và vòng xòe | HLV Sức Khỏe',
  desc='Múa dân gian Việt cho người mới: múa nón, múa quạt, xòe khăn, múa xoang; hoa tay và cái nhún; so với ba lê; tự bước vào vòng xòe và thấy vòng đứt khi lệch nhịp. Xòe Thái được UNESCO ghi danh năm 2021.',
  ogt='Múa dân gian Việt: tay, nón và vòng xòe', ogd='Vào vòng xòe, bước lệch nhịp để thấy vòng đứt, xem hoa tay, so dáng múa dân gian với ba lê.',
  kicker='Nghệ thuật · Múa', h1='Múa dân gian Việt: <em>vòng xòe</em> luôn mở',
  dek='Mềm mà không yếu, thấp mà không nặng. Bài này cho bạn xem một người múa đổi nón, quạt, khăn, dáng xoang; phóng to cổ tay để thấy “hoa tay”; và bước vào một vòng xòe – nơi luật duy nhất là đi cùng nhịp với người bên cạnh.',
  read='Đọc và thử 6–12 phút', stitle='Sân múa · người múa và vòng xòe do máy tự vẽ', ssub='Bật loa · tiếng trống, chiêng tổng hợp bằng máy · chấm cam là bạn trong vòng xòe',
  tools=row('Điệu múa', b('data-style','non','Múa nón',True)+b('data-style','quat','Múa quạt')+b('data-style','thai','Xòe khăn')+b('data-style','xoang','Múa xoang')+b('data-style','ballet','So với ba lê'))
       +row('Vòng xòe', b('data-ring','ok','▶ Bước đúng nhịp',cls='hot')+b('data-ring','off','▶ Bước lệch nhịp',cls='hot')+b('data-ring','join','+ Mời thêm người')+b('data-stop','1','■ Dừng'))
       +row('Chi tiết', '<button type="button" data-wrist="1" aria-pressed="false">🔍 Hoa tay</button>'),
  noscript='Múa dân gian Việt: Nghệ thuật Xòe Thái được UNESCO ghi danh ngày 15/12/2021, gồm xòe nghi lễ, xòe vòng và xòe biểu diễn. Đặc trưng: gối nhún, cổ tay mềm, mắt theo tay. Bật JavaScript để xem minh họa và vào vòng xòe.',
  src='Nguồn: UNESCO ghi danh Nghệ thuật Xòe Thái ngày 15/12/2021 tại kỳ họp thứ 16 (13–18/12/2021) – Báo Nhân Dân (chuyên trang Nghệ thuật Xòe Thái), Báo Văn Hóa, Báo Chính phủ, DTiNews (di sản thứ 14 của Việt Nam), công nhận di sản quốc gia năm 2013; ba loại xòe và tên gọi theo đạo cụ (Báo Văn Hóa) · Trống đồng Ngọc Lũ phát hiện năm 1893 (Bảo tàng Lịch sử Quốc gia) · Trường Múa Việt Nam thành lập 25/10/1959, nâng cấp thành Học viện Múa Việt Nam năm 2019 (Báo Văn Hóa, Đại Đoàn Kết) · Không gian văn hóa Cồng chiêng Tây Nguyên được UNESCO công nhận năm 2005. Các số đo bước chân, sải tay trong phần tính là ví dụ ước lượng.',
  more=ART_MORE+SPORT_MORE[:1]),
 dict(slug='dem-guitar-bon-hop-am', date='25/11/2026', data='guitar', stage='stage-guitar.js', three=False, back='#am-nhac', backtxt='← Góc âm nhạc',
  title='Đệm guitar bốn hợp âm cho người mới | HLV Sức Khỏe',
  desc='Đệm guitar cho người mới: bốn hợp âm G–D–Em–C (vòng I–V–vi–IV), capo, ba điệu quạt chả, rải dây, valse; nghe tiếng rè khi bấm xa phím và nhịp hụt khi đổi hợp âm trễ. Tiếng đàn tổng hợp ngay trong trình duyệt.',
  ogt='Đệm guitar bốn hợp âm', ogd='G–D–Em–C, capo, ba điệu đàn – và vì sao đổi hợp âm trễ nửa phách là cả nhóm hát chựng lại.',
  kicker='Nghệ thuật · Âm nhạc', h1='Đệm guitar: <em>bốn hợp âm</em>, một buổi tối',
  dek='Không cần biết đọc nhạc. Bài này cho bạn bốn dáng tay trên một cần đàn vẽ đúng tỉ lệ, kẹp capo cho hợp giọng, đổi điệu quạt chả – rồi tự “gây lỗi” đổi hợp âm trễ và bấm xa phím để nghe vì sao người đệm giỏi không bao giờ dừng tay phải.',
  read='Đọc và nghe 6–12 phút', stitle='Cần đàn guitar · khoảng cách phím tính đúng tỉ lệ', ssub='Bật loa · số trong chấm là ngón tay · tiếng dây đàn tổng hợp bằng máy',
  tools=row('Hợp âm', b('data-ch','G','G',True)+b('data-ch','D','D')+b('data-ch','Em','Em')+b('data-ch','C','C'))
       +row('Nghe', b('data-mode','ontime','▶ Đệm cả vòng')+b('data-mode','stop','■ Dừng'))
       +row('Được – mất', b('data-mode','late','▶ Đổi hợp âm trễ',cls='hot')+'<button type="button" data-buzz="1" aria-pressed="false" class="hot">Bấm xa phím (rè)</button>')
       +row('Điệu đàn', b('data-pat','pop','Quạt chả 4/4',True)+b('data-pat','arp','Rải dây')+b('data-pat','waltz','Valse 3/4'))
       +row('Capo', b('data-capo','0','Không',True)+b('data-capo','2','Ngăn 2')+b('data-capo','3','Ngăn 3')),
  noscript='Đệm guitar: bốn hợp âm G (320003), D (xx0232), Em (022000), C (x32010) là vòng I–V–vi–IV ở giọng Sol trưởng. Kẹp capo để đổi giọng, giữ tay phải đều nhịp. Bật JavaScript để nghe và xem cần đàn.',
  src='Nguồn: Wikipedia – Guitar phím lõm (lục huyền cầm; guitar được người Việt đưa vào âm nhạc từ thế kỷ 19); Việt Nam News – “Sunken fret guitar still sings a different tune” (Nguyễn Vĩnh Bảo, Văn Vĩ, Út Bạch Lan); RFA – đàn kìm và đàn phím lõm trong giàn nhạc cải lương · Antonio de Torres Jurado (1817–1892), cây guitar cổ điển hiện đại, dây khoảng 650 mm (Wikipedia; bài viết của Siccas Guitars). Công thức vị trí phím theo bình quân 12 nửa cung. Tiếng đàn trong bài tổng hợp bằng thuật toán Karplus–Strong, không phải bản thu.',
  more=ART_MORE+SPORT_MORE[:1]),
 dict(slug='vong-xoan-ulam-so-nguyen-to', date='25/11/2026', data='vong-xoan-ulam', stage='stage-vong-xoan-ulam.js', three=True, back='#goc-toan-hoc', backtxt='← Góc toán học',
  title='Vòng xoắn Ulam: khi con mắt gặp số nguyên tố | HLV Sức Khỏe',
  desc='Vòng xoắn Ulam cho người mới: tự xếp số thành xoắn ốc trên lưới 3D, thấy số nguyên tố dồn thành đường chéo, thử đối chứng ngẫu nhiên, tô số chẵn, cược vào công thức Euler, xếp hạng đường chéo, bảng tam giác Klauber, xoắn ốc Sacks và “tiếng nhạc” Riemann – kèm tin mới về giả thuyết Riemann tháng 11/2026.',
  ogt='Vòng xoắn Ulam: khi con mắt gặp số nguyên tố', ogd='Tự dựng vòng xoắn 3D, thử đối chứng, cược vào công thức Euler – và tin mới về giả thuyết Riemann.',
  kicker='Khoa học · Toán học', h1='Vòng xoắn Ulam: khi con mắt gặp <em>số nguyên tố</em>',
  dek='Một nhà toán học chán buổi họp, viết các số thành hình xoắn ốc rồi khoanh số nguyên tố – và thấy chúng xếp thành đường chéo. Bài này cho bạn tự dựng vòng xoắn trên lưới 3D, tự kiểm tra xem mắt mình có bị lừa không, rồi nghe “tiếng nhạc” mà Riemann tìm ra trong các số nguyên tố.',
  read='Đọc và thử 8–15 phút', stitle='Lưới số 3D · cột cao là số nguyên tố', ssub='Kéo để xoay · cuộn để phóng to · mọi con số do máy tính ngay trong trình duyệt của bạn',
  tools=row('Cách xếp', b('data-mode','ulam','Xoắn Ulam',True)+b('data-mode','bowl','Cái bát 3D')+b('data-mode','klauber','Tam giác Klauber')+b('data-mode','sacks','Xoắn Sacks')+b('data-mode','riemann','🎵 Tiếng nhạc Riemann'))
       +row('Lưới', b('data-size','11','11 × 11')+b('data-size','41','41 × 41')+b('data-size','81','81 × 81')+b('data-size','101','101 × 101',True)+b('data-size','151','151 × 151')+' '+b('data-center','1','Tâm = 1',True)+b('data-center','41','Tâm = 41'))
       +row('Tô màu', b('data-even','1','Số chẵn')+b('data-poly','none','Không đa thức',True)+b('data-poly','euler','n² + n + 41')+b('data-poly','n2','n² + 1')+b('data-rank','1','📏 Xếp hạng đường chéo'))
       +row('Được – mất', b('data-act','build','▶ Xếp từng số',cls='hot')+b('data-act','euler','▶ Cược: công thức Euler đúng mãi',cls='hot')+b('data-act','rand','▶ Tin vào mắt? Đối chứng',cls='hot'))
       +row('Sóng', '<label style="display:flex;align-items:center;gap:10px;flex:1;min-width:220px;font-size:.9rem">Số sóng (không điểm zeta) <input type="range" id="zk" min="0" max="20" value="6" style="flex:1;accent-color:#ff5c9a"> <output id="zkOut">6</output></label>')
       +row('Góc máy', b('data-cam','tilt','Nhìn nghiêng',True)+b('data-cam','top','Từ trên xuống')+b('data-cam','ant','Mắt con kiến dọc đường chéo')+b('data-spin','1','⟳ Tự xoay')),
  noscript='Vòng xoắn Ulam: viết 1 ở giữa, 2 bên phải, 3 phía trên, rồi xoay ngược chiều kim đồng hồ; khoanh số nguyên tố sẽ thấy đường chéo. Một nửa là do số chẵn – lẻ, nửa còn lại (vì sao có đường đặc hơn) vẫn là giả thuyết Hardy–Littlewood chưa chứng minh. Bật JavaScript để dùng lưới 3D.',
  src='Nguồn: Wikipedia – Ulam spiral (Ulam 1963, Stein và Wells trên MANIAC II khoảng 100.000 điểm, Gardner tháng 3/1964, Klauber 1932, Sacks 1994, giả thuyết F của Hardy–Littlewood 1923, Bateman–Horn, bài toán Landau) · Stein, Ulam, Wells, “A Visual Display of Some Properties of the Distribution of Primes”, Amer. Math. Monthly 71 (1964) 516–520 · MacTutor (St Andrews): Ulam’s spiral · MathWorld: Prime Spiral (Clarke, The City and the Stars, 1956) · Science News: thư của Arthur C. Clarke · Tin giả thuyết Riemann: Lean community blog “Lean verification of the Riemann Hypothesis” (21/11/2026); Scientific American (11/2026) về việc các nhà toán học độc lập biên dịch lại; Wikipedia – Alpöge’s proof of the Riemann hypothesis; Anthropic, “Learning more about Claude’s mathematical capabilities” (10/8/2026, tỉ lệ không điểm 41,6% → 67,2%); Quanta Magazine về chứng minh quasi-Riemann của OpenAI (10/2026). Giá trị 20 không điểm đầu của hàm zeta: Odlyzko. Mọi số đếm trong bài (40 số Euler, 1.199/2.398, 5 số của 4x² + 10x + 5, mật độ lưới) do máy tính kiểm tra khi viết bài.',
  more=SCI_MORE+[('nguoi-gieo-vien-thuoc-hieu-biet','Người gieo “viên thuốc hiểu biết”','Chân dung · cảm hứng'),('tho-4-7-8-truoc-khi-ngu','Thở 4–7–8 trước khi ngủ','Tập thở · giấc ngủ')]+ART_MORE[:1]+SPORT_MORE[:1]),
 dict(slug='ham-so-hay-quan-so', date='25/11/2026', data='thuat-ngu-han', stage='stage-thuat-ngu-han.js', three=False, back='#goc-toan-hoc', backtxt='← Góc toán học',
  title='Hàm số hay Quan số? Người Việt và người Nhật dịch toán học bằng chữ Hán | HLV Sức Khỏe',
  desc='Vì sao tiếng Việt nói “hàm số” mà tiếng Nhật viết 関数 (quan số)? Đặt thuật ngữ toán học Việt – Nhật – Trung cạnh nhau, đọc nghĩa từng chữ, xem năm 1946 chữ 函 bị thay, thử dịch “rational” và đoán xem tiếng Việt học của ai.',
  ogt='Hàm số hay Quan số?', ogd='Cùng chữ Hán, ba cách dịch toán học: Việt, Nhật, Trung. Xem chữ 函 bị thay năm 1946, và vì sao “số hữu tỉ” dịch đúng hơn 有理数.',
  kicker='Khoa học · Toán học & chữ nghĩa', h1='Hàm số hay <em>Quan số</em>? Dịch toán học bằng chữ Hán',
  dek='Người Việt, người Nhật và người Trung đều dùng chữ Hán để gọi tên toán học phương Tây – nhưng mỗi bên chọn chữ theo một cách hiểu riêng. Bài này đặt các tên gọi cạnh nhau, cho bạn đọc từng chữ, xem một bảng chữ năm 1946 biến “hàm số” thành “quan số”, và tự đoán xem tiếng Việt đã học của ai.',
  read='Đọc và thử 8–12 phút', stitle='Ba cách viết một khái niệm', ssub='Trái: tiếng Nhật · giữa: tiếng Việt · phải: tiếng Trung · mũi tên chỉ tiếng Việt trùng với bên nào · bấm vào chữ để nghe (giọng đọc có sẵn của máy)',
  tools=row('Khái niệm', ''.join(b('data-term',k,t,k=='function') for k,t in [('function','Hàm số'),('probability','Xác suất'),('reciprocal','Nghịch đảo'),('matrix','Ma trận'),('rational','Số hữu tỉ'),('field','Trường'),('equation','Phương trình'),('mapping','Ánh xạ'),('oxygen','Ôxy'),('math','Toán học')]))
       +row('Xem', b('data-mode','concept','Ba cách viết',True)+b('data-mode','timeline','🕰 Dòng thời gian')+b('data-mode','count','📏 Đếm nguồn gốc'))
       +row('Được – mất', b('data-act','ban','▶ Năm 1946: chữ 函 bị loại',cls='hot')+b('data-act','rat-bad','▶ Dịch “rational” theo “reason”',cls='hot')+b('data-act','rat-good','▶ Dịch theo “ratio”',cls='hot'))
       +row('Đố vui', b('data-act','quiz','▶ Câu đố mới',cls='hot')+b('data-guess','trung','Theo Trung')+b('data-guess','nhat','Theo Nhật')+b('data-guess','ghep','Ghép cả hai')+b('data-guess','tu','Tự đặt')+b('data-guess','phien','Phiên âm')+b('data-act','next','Câu tiếp →'))
       +row('Nghe', b('data-say','all','🔊 Cả ba lần lượt',cls='hot')+b('data-say','vi','🔊 Việt')+b('data-say','ja','🔊 Nhật')+b('data-say','zh','🔊 Trung'))
       +row('Đọc bằng mắt', b('data-eye','all','Cả ba',True)+b('data-eye','vi','Người Việt')+b('data-eye','ja','Người Nhật')+b('data-eye','zh','Người Trung')),
  noscript='Từ 函數 (hàm số) do Lý Thiện Lan đặt năm 1859. Tiếng Việt và tiếng Trung giữ nguyên; tiếng Nhật đổi thành 関数 (quan số) sau năm 1946 vì chữ 函 bị loại khỏi bảng chữ Hán thường dùng. Khác biệt thật nằm ở những từ như số hữu tỉ (Nhật, Trung: 有理数 – “số có lý”), ma trận (行列, 矩阵), xác suất (Nhật 確率, Trung 概率). Bật JavaScript để dùng minh họa.',
  src='Nguồn: <a href="https://zh.wikisource.org/wiki/%E4%BB%A3%E5%BE%AE%E7%A9%8D%E6%8B%BE%E7%B4%9A">Đại vi tích thập cấp (Wikisource)</a> – Lý Thiện Lan, Wylie dịch Loomis, 1859, đặt 函數, 微分, 積分 · <a href="https://www.zdic.net/hant/%E5%87%BD%E6%95%B0">Zdic: 函數</a> · <a href="https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1787-23.pdf">Kôkyûroku RIMS 1787 (ĐH Kyoto)</a>: định nghĩa của Lý, âm <i>han</i> · <a href="https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/232882/1/B50-13.pdf">Kota Osamu: khái niệm hàm số ở Nhật cận đại</a> · <a href="https://ja.wikid.org/%E9%96%A2%E6%95%B0_(%E6%95%B0%E5%AD%A6)">関数 (数学) – Wikipedia tiếng Nhật</a>: 当用漢字, 干数, 1958/1960/1985 · <a href="https://kotobank.jp/jazhword/%E6%95%B0%E5%AD%A6">Kotobank: thuật ngữ toán khác nhau Nhật – Trung</a> · <a href="https://www.math.kyoto-u.ac.jp/alumni/bulletin3/kono.pdf">Lịch sử từ 確率 (ĐH Kyoto)</a> · <a href="https://www.diendan.org/phe-binh-nghien-cuu/tap-chi-khoa-hoc-va-nha-khoa-hoc-nguyen-cong-tieu/HXH_Danhtu%20Khoahoc_Loi%20dan.pdf">Hoàng Xuân Hãn, Lời dẫn “Danh từ khoa học” (1942)</a> · <a href="https://www.vms.org.vn/storage/attachments/T16S3.pdf">Hội Toán học Việt Nam: về GS Hoàng Xuân Hãn</a> · <a href="https://vjol.info.vn/tudienhoc/article/download/139764/114267/">Tạp chí Từ điển học & Bách khoa thư</a>: từ điển thuật ngữ đầu tiên · <a href="https://hackmd.io/@TaigiSTEM/math_forum">TaigiSTEM: tranh luận về 有理數, 有比數</a> · <a href="https://kaweah.freedombox.rocks/kiwix/wiktionary_en_all_maxi_2023-04/ma_tr%E1%BA%ADn">Wiktionary: ma trận</a> · <a href="https://languagelog.ldc.upenn.edu/nll/?p=70137">Language Log: Nishi Amane, 哲学</a> · <a href="https://www.akita-u.ac.jp/eduhuman/graduate/abstract_pdf/08-015.pdf">ĐH Akita: từ Hán do Nhật chế đi ngược về Trung Quốc</a> · <a href="https://kumanichi.com/articles/2007764">Kumamoto Nichinichi (29/6/2026): bàn đổi tên 算数 thành 数学</a>. Tên nguyên tố cũ (dưỡng khí, khinh khí) theo kiến thức chung, chưa đối chiếu nguồn in. Cột “tiếng Việt theo ai” là suy luận từ việc so chữ Hán.',
  more=SCI_MORE+[('sang-tac-bai-hat-cho-nguoi-moi', 'Sáng tác bài hát: tám chữ đầu tiên', 'Nghệ thuật · tiếng Việt sáu thanh')]),
 dict(slug='ngoi-nha-mo-uoc', date='25/11/2026', data='nha-mo-uoc', stage='stage-nha-mo-uoc.js', pre='nha-engine.js', three=True, back='#bai-viet', backtxt='← Bài viết',
  title='Ngôi nhà mơ ước: phong cách, lối sống và những lựa chọn | HLV Sức Khỏe',
  desc='Tự phác thảo ngôi nhà mơ ước: nhập kích thước đất, chọn phong cách (hiện đại, Nhật, tân cổ điển, Đông Dương, nhiệt đới) và lối sống, máy tự xếp phòng, vẽ mặt bằng và dựng nhà 3D. Thử nắng chiều hướng Tây, bỏ giếng trời, xếp ông bà lên tầng trên – và xem cái giá của từng lựa chọn.',
  ogt='Ngôi nhà mơ ước: tự phác thảo và xem 3D', ogd='Chọn mảnh đất, phong cách, lối sống – máy tự xếp phòng, vẽ mặt bằng và dựng ngôi nhà 3D cho bạn ngắm.',
  kicker='Nhà ở · Mới · 3D', h1='Ngôi nhà <em>mơ ước</em>: phong cách, lối sống và những lựa chọn',
  dek='Mặt tiền hẹp hay sân vườn rộng, ở ba thế hệ hay một mình, thích tối giản Nhật hay mái ngói Đông Dương? Bài này cho bạn tự nhập mảnh đất và nếp sống của gia đình: máy xếp phòng, vẽ mặt bằng có kích thước và dựng ngôi nhà 3D – rồi cho bạn thử những lựa chọn được và mất.',
  read='Đọc và thử 8–15 phút', stitle='Ngôi nhà 3D', ssub='Kéo để xoay · cuộn để phóng to · đúng tỉ lệ, đơn vị mét · phác thảo tự động, không phải bản vẽ thiết kế',
  tools=row('Mảnh đất', '<label class="nm">Rộng <input id="nW" type="number" min="3" max="40" step="0.1" value="5"> m</label><label class="nm">Dài <input id="nL" type="number" min="8" max="60" step="0.1" value="20"> m</label><label class="nm">Mặt tiền nhìn về <select id="nDir" aria-label="Hướng mặt tiền"><option value="N">Bắc</option><option value="NE">Đông Bắc</option><option value="E">Đông</option><option value="SE">Đông Nam</option><option value="S" selected>Nam</option><option value="SW">Tây Nam</option><option value="W">Tây</option><option value="NW">Tây Bắc</option></select></label>')
       +row('Mẫu nhanh', b('data-pre','pho','Nhà phố 5×20',True)+b('data-pre','ong','Nhà ống 4×16')+b('data-pre','cap4','Cấp 4 8×20')+b('data-pre','villa','Nhà vườn 15×25')+b('data-pre','mama','Nhà ống có giếng trời'))
       +row('Phong cách', b('data-sty','hd','Hiện đại',True)+b('data-sty','tg','Tối giản Nhật')+b('data-sty','tcd','Tân cổ điển')+b('data-sty','dd','Đông Dương')+b('data-sty','nd','Nhiệt đới'))
       +row('Lối sống', b('data-life','bathe','👵 Ba thế hệ')+b('data-life','tre','👶 Vợ chồng trẻ, con nhỏ',True)+b('data-life','wfh','💻 Làm việc tại nhà')+b('data-life','mot','🙋 Sống một mình'))
       +row('Tùy chỉnh', '<span class="stp">Người lớn <button type="button" data-st="adults:-1" aria-label="Bớt người lớn">−</button><b id="v-adults">0</b><button type="button" data-st="adults:1" aria-label="Thêm người lớn">+</button></span><span class="stp">Trẻ em <button type="button" data-st="kids:-1" aria-label="Bớt trẻ em">−</button><b id="v-kids">0</b><button type="button" data-st="kids:1" aria-label="Thêm trẻ em">+</button></span><span class="stp">Người cao tuổi <button type="button" data-st="elders:-1" aria-label="Bớt người cao tuổi">−</button><b id="v-elders">0</b><button type="button" data-st="elders:1" aria-label="Thêm người cao tuổi">+</button></span><span class="stp">Ô tô <button type="button" data-st="cars:-1" aria-label="Bớt ô tô">−</button><b id="v-cars">0</b><button type="button" data-st="cars:1" aria-label="Thêm ô tô">+</button></span><span class="stp">Xe máy <button type="button" data-st="bikes:-1" aria-label="Bớt xe máy">−</button><b id="v-bikes">0</b><button type="button" data-st="bikes:1" aria-label="Thêm xe máy">+</button></span><select id="nBeds" aria-label="Số phòng ngủ"><option value="auto">Phòng ngủ: tự động</option><option value="1">1 phòng ngủ</option><option value="2">2 phòng ngủ</option><option value="3">3 phòng ngủ</option><option value="4">4 phòng ngủ</option><option value="5">5 phòng ngủ</option><option value="6">6 phòng ngủ</option><option value="7">7 phòng ngủ</option><option value="8">8 phòng ngủ</option></select><select id="nFl" aria-label="Số tầng"><option value="auto">Số tầng: tự động</option><option value="1">1 tầng</option><option value="2">2 tầng</option><option value="3">3 tầng</option><option value="4">4 tầng</option><option value="5">5 tầng</option><option value="6">6 tầng</option></select>'+b('data-tg','tho','Phòng thờ',True)+b('data-tg','work','Phòng làm việc')+b('data-tg','gt','Giếng trời',True)+b('data-tg','laundry','Giặt phơi',True))
       +row('Được – mất', b('data-scen','sun-bad','▶ Kính lớn hướng Tây',cls='hot')+b('data-scen','sun-good','▶ Lam đứng + ban công',cls='hot')+b('data-scen','gt-off','▶ Bỏ giếng trời',cls='hot')+b('data-scen','gt-on','▶ Giữ giếng trời',cls='hot')+b('data-scen','ongba-up','▶ Ông bà ở tầng trên',cls='hot')+b('data-scen','ongba-down','▶ Ông bà ở tầng 1',cls='hot'))
       +row('Lớp đo', b('data-layer','sun','☀ Đường nắng')+b('data-layer','wind','🌬 Gió')+b('data-layer','area','📏 Diện tích')+'<label class="nm">Giờ <input id="nT" type="range" min="6" max="18" step="0.25" value="16" aria-label="Giờ trong ngày"><output id="nTo">16:00</output></label>'+b('data-season','he','Ngày 21/6',True)+b('data-season','dong','Ngày 21/12'))
       +row('Xem', b('data-mode','3d','Nhà 3D',True)+b('data-mode','2d','Mặt bằng 2D')+'<span id="flBtns" style="display:contents"></span>'+'<button type="button" data-mirror="1" aria-pressed="false">⇋ Lật trái phải</button>')
       +row('Góc máy', b('data-cam','all','Toàn cảnh',True)+b('data-cam','street','Từ vỉa hè')+b('data-cam','back','Phía sau')+b('data-cam','top','Từ trên cao')),
  noscript='Bài viết về phong cách nhà ở và lối sống: nhà ống hẹp mặt tiền cần giếng trời và cầu thang giữa nhà; mặt tiền hướng Tây cần lam đứng; phòng ông bà nên ở tầng 1; lô đất ≤ 90 m² được xây tối đa 100%, 100 m² là 90%, 200 m² là 70% (QCVN 01:2021/BXD). Bật JavaScript để tự phác thảo và xem ngôi nhà 3D.',
  src='Nguồn: nhà cổ 87 Mã Mây – Hanoi Times (trùng tu 1998–1999 trong hợp tác Hà Nội – Toulouse; 5 hộ gia đình ở từ 1954 đến 1999), trang giới thiệu điểm đến của Ryo (nhà ở đô thị cuối thế kỷ 19, mở cửa 1999, di tích quốc gia 2004) · Nhà ống: Wikipedia “Tube house”; bề rộng 3–4 m, sâu 10–40 m – Local Vietnam; nhận định của giảng viên Trần Quốc Bảo (ĐH Xây dựng) về đất chật – Deccan Herald/AFP; giai thoại thuế theo mặt tiền – SEAsia, VnReview dẫn Business Insider (chưa thấy văn bản gốc) · Le Corbusier: “ngôi nhà là cỗ máy để ở”, Vers une architecture (1923); Villa Savoye 1928–1931; điều chỉnh quan điểm khoảng 1935 – EBSCO Research Starters, Wikipedia “Five Points of a New Architecture” · Phong cách Đông Dương, Ernest Hébrard (1875–1933): tòa nhà chính Đại học Đông Dương 1923–1925, thiết kế ban đầu theo tân cổ điển – Ashui, Bản tin ĐHQG Hà Nội số 302 (2016), Tạp chí Khoa học Công nghệ ĐH Đà Nẵng; Bảo tàng Louis Finot 1925/26–1932 – Tạp chí Kiến trúc số 236 (2021), Wikipedia · House for Trees (Võ Trọng Nghĩa Architects, Tân Bình, 2014, khoảng 155.000 USD) – Domus; giải nhất AR House Awards 2014 – DTiNews/VNS, Tuổi Trẻ News; WAF 2014 hạng mục Nhà ở – DTiNews · Quy mô hộ 3,5 người (thành thị 3,3) – Tổng cục Thống kê, Tổng điều tra dân số và nhà ở 1/4/2019; tỉ lệ hộ một người 10,4% (2020), 11,3% (2021) – Thông tin Khoa học và Công nghệ (VISTA) · Mật độ xây dựng thuần tối đa, hệ số sử dụng đất ≤ 7 lần – QCVN 01:2021/BXD, Bảng 2.8, ban hành kèm Thông tư 01/2021/TT-BXD ngày 19/5/2021 (qua LuatVietnam, Luật Minh Khuê, Cổng TTĐT tỉnh Lai Châu) · Sweet Home 3D ra bản đầu ngày 16/11/2006, tác giả Emmanuel Puybaret – Wikipedia, sweethome3d.com. Vị trí mặt trời tính bằng công thức thiên văn gần đúng cho vĩ độ 21,03° Bắc; quy tắc 2 lần chiều cao bậc + rộng bậc (Blondel) và quy tắc ánh sáng vào sâu 2–2,5 lần chiều cao cửa là quy tắc kinh nghiệm phổ biến. Lưu lượng gió giếng trời, % nắng, tỉ lệ che của lam, số bậc mỗi ngày là ví dụ giả định để minh họa.',
  more=[('no-khi-gas-va-no-binh-gas', 'Nổ khí gas hay nổ bình gas?', 'An toàn trong nhà · 3D'), ('tho-4-7-8-truoc-khi-ngu', 'Thở 4–7–8 trước khi ngủ', 'Tập thở · giấc ngủ'), ('hoi-hoa-cho-nguoi-moi', 'Hội họa: học cách nhìn ánh sáng', 'Nghệ thuật · hội họa')]),
 dict(slug='no-khi-gas-va-no-binh-gas', date='25/11/2026', data='khi-gas', stage='stage-khi-gas.js', three=True, back='#goc-an-toan', backtxt='← Góc an toàn',
  title='Nổ khí gas hay nổ bình gas? Hiểu đúng để giữ an toàn căn bếp | HLV Sức Khỏe',
  desc='Từ vụ nổ ở phố Nguyễn Văn Tuyết (Hà Nội, 24/11/2026): phân biệt nổ khí gas và nổ bình gas, vì sao gas đọng sát sàn, tia lửa nào đủ gây nổ, đặt đầu báo ở đâu, làm gì khi ngửi thấy mùi gas. Căn bếp 3D đúng tỉ lệ để tự thử.',
  ogt='Nổ khí gas hay nổ bình gas?', ogd='Căn bếp 3D: xem gas rò chìm xuống sàn, thử bật công tắc, đặt đầu báo, và xem vì sao không được kéo bình đang cháy ra đường.',
  kicker='An toàn trong nhà · Mới · 3D', h1='Nổ khí gas hay nổ <em>bình gas</em>?',
  dek='Phần lớn vụ nổ trong nhà không phải chiếc bình vỡ tung, mà là một đám mây khí vô hình lặng lẽ lấp đầy căn phòng. Bài này cho bạn tự để dây dẫn rò trong một căn bếp 3D đúng tỉ lệ, đo gas theo từng độ cao, thử bật công tắc – rồi xem một bình gas bị lửa nung chịu được bao lâu.',
  read='Đọc và thử 6–12 phút', stitle='Căn bếp 3D · 4 × 3 m, trần 2,8 m', ssub='Kéo để xoay · cuộn để phóng to · mỗi ô màu là 20 cm khối không khí · số liệu mô phỏng là ví dụ giả định',
  tools=row('Rò rỉ', b('data-act','leak','▶ Cho dây dẫn rò',cls='hot')+'<button type="button" data-act="valve">Khóa van</button><button type="button" data-open="door" aria-pressed="false">🚪 Cửa ra vào</button><button type="button" data-open="win" aria-pressed="false">🪟 Cửa sổ</button><button type="button" data-act="reset">Đặt lại</button>')
       +row('Được – mất', b('data-act','switch','▶ Bật công tắc đèn',cls='hot')+b('data-act','plug','▶ Rút phích ổ cắm thấp',cls='hot')+b('data-act','safe','▶ Khóa van – mở cửa – ra ngoài',cls='hot'))
       +row('Bình gas', b('data-act','bleve','▶ Bình nằm, lửa phụt xuống nền',cls='hot')+b('data-act','bleve-safe','▶ Bình đứng, trùm khăn ướt, khóa van',cls='hot'))
       +row('Lớp đo', '<button type="button" data-layers="1" aria-pressed="false">📏 Nồng độ theo độ cao</button>'+b('data-det','low','Đầu báo đặt thấp')+b('data-det','high','Đầu báo đặt cao'))
       +row('Góc máy', b('data-cam','all','Toàn cảnh',True)+b('data-cam','side','Mặt cắt')+b('data-cam','top','Từ trên cao')+b('data-cam','door','Mắt người ở cửa')),
  noscript='Có hai kiểu nổ: nổ khí gas (gas rò trộn với không khí ở khoảng 2–9,5% rồi gặp tia lửa) và nổ bình gas (vỏ bình bị lửa nung tới vỡ). Gas bình nặng hơn không khí nên đọng sát sàn. Ngửi thấy mùi gas: không bật tắt điện, khóa van nếu an toàn, mở cửa, ra ngoài rồi gọi 114. Bật JavaScript để xem căn bếp 3D.',
  src='Nguồn: vụ nổ phố Nguyễn Văn Tuyết 24/11/2026 – Công an TP Hà Nội qua Nhân Dân, Tuổi Trẻ, Soha, Tiền Phong (thông tin lúc 10h30: 2 người tử vong, 11 người bị thương); báo cáo nhanh của Sở Y tế Hà Nội lúc 13–14 giờ qua VietNamNet, VOH, CAND (6 người tử vong, 10 người đang điều trị); nguyên nhân sơ bộ “cháy, nổ hỗn hợp khí gas và ô xi”, nhà đang cải tạo làm quán ăn – Báo Tin tức (TTXVN) · Vụ nổ cửa hàng gas đường Bùi Văn Ba, TP.HCM, 13/11/2026 – VnExpress, VOV · Giới hạn nổ, tỉ trọng hơi của LPG – NIOSH Pocket Guide và OSHA Chemical Data (LPG); bảng giới hạn cháy của Engineering ToolBox; năng lượng đánh lửa tối thiểu của propan – bảng của Dow · Quy định tạo mùi 1/5 LEL – OSHA 29 CFR 1910.110, NFPA 58 · BLEVE, áp suất propan ở 20 °C – Transport Canada “BLEVE – Response and Prevention” · Thí nghiệm 15 bình propan 11 kg – Krentel và cộng sự (BAM), IChemE Hazards 27, 2017 · Tỉ lệ nở lỏng – hơi khoảng 270 lần – Welding & Gases Today · Bộ dây, van nên thay sau 3–5 năm; van, dây kém chất lượng và bình giả là nguyên nhân chính – VnExpress dẫn Hiệp hội doanh nghiệp kinh doanh gas · Hướng dẫn xử lý rò gas, quạt ngang, gas nặng hơn không khí – Cảnh sát PCCC qua VOH; khăn ướt trùm cổ bình rồi khóa van – Công an quận Cầu Giấy qua An ninh Thủ đô; đầu báo rò gas, không dán số gọi gas lên bình – Công an tỉnh Bắc Giang, Cảnh sát PCCC TP.HCM qua SGGP; chống chuột cắn ống dẫn – tài liệu tuyên truyền PCCC của Hà Nội · Vụ nổ khí gas tại Shin Kong Mitsukoshi, Đài Trung, 13/2/2025 – Tuổi Trẻ, Wikipedia. · Độ lớn vụ nổ: nhiệt trị LPG 46,1 MJ/kg (Wikipedia “LP gas”), 1 kg TNT = 4,184 MJ (quy ước), khoảng cháy 2,1–9,5% (OSHA Chemical Data), khối lượng riêng hơi propan (Air Liquide, Elgas, Wikipedia); bảng tác hại quá áp – IChemE Symposium Series 124, NOAA/ALOHA (theo Lees 1980); mô hình xác suất vỡ kính 0% ở 1,34 kPa, 10% ở 2,49 kPa – Purdue P2SAC; ngưỡng vỡ kính 0,7 kPa (Clancey 1972), 1–1,5 kPa (Kinney &amp; Graham 1985), 3,5–7 kPa (Glasstone &amp; Dolan 1977) theo tổng quan của Silber và cộng sự (arXiv 1802.07299). Ví dụ 300 g gas trong phòng 32,4 m³ theo góp ý của anh Nguyễn Đức Dũng, đã kiểm lại. Mô hình lan gas, lưu lượng rò, thời gian vỡ bình trong minh họa là ví dụ giả định; nguyên nhân chính thức của các vụ việc do cơ quan điều tra kết luận.',
  more=SAFE_MORE),
 dict(slug='binh-chua-chay-trong-nha', date='25/11/2026', data='binh-chua-chay', stage='stage-binh-chua-chay.js', three=False, back='#goc-an-toan', backtxt='← Góc an toàn',
  title='Bình chữa cháy trong nhà: chọn đúng, dùng đúng, biết lúc nào phải chạy | HLV Sức Khỏe',
  desc='Bình bột, CO₂, nước hay chăn chữa cháy? Rút – Hướng – Bóp – Quét, đứng cách bao xa, vì sao không đổ nước vào chảo dầu, vì sao chậm 45 giây lửa to gấp 16 lần. Tự thử dập lửa trong minh họa tương tác.',
  ogt='Bình chữa cháy trong nhà: 15 giây đầu tiên', ogd='Chọn bình, chọn cách phun, chọn thời điểm – xem lửa thắng hay bình thắng. Và biết lúc nào phải đặt bình xuống để chạy.',
  kicker='An toàn trong nhà · Mới', h1='Bình chữa cháy trong nhà: <em>mười lăm giây</em> đầu tiên',
  dek='Một căn phòng có thể không còn sống nổi sau khoảng ba phút cháy; một bình bột 4 kg chỉ phun được chừng mười lăm giây. Bài này cho bạn tự chọn bình, cách phun và thời điểm – để thấy vì sao đúng loại, đúng gốc lửa và đúng lúc quan trọng như nhau.',
  read='Đọc và thử 6–10 phút', stitle='Dập thử một đám cháy', ssub='Lửa lớn theo đường cong t², chiều cao ngọn lửa theo công thức Heskestad · hệ số dập lửa là giả định',
  tools=row('Đám cháy', b('data-fire','giay','🗑 Thùng giấy',True)+b('data-fire','chao','🍳 Chảo dầu')+b('data-fire','dien','🔌 Ổ điện')+b('data-fire','xang','⛽ Xăng tràn')+b('data-fire','pin','🛵 Xe điện'))
       +row('Dùng gì', b('data-ag','bot1','Bột 1 kg')+b('data-ag','bot4','Bột 4 kg',True)+b('data-ag','co2','CO₂ 3 kg')+b('data-ag','nuoc','Nước 6 lít')+b('data-ag','chan','Chăn chữa cháy'))
       +row('Cách phun', b('data-aim','goc','Nhằm gốc lửa',True)+b('data-aim','ngon','Nhằm ngọn lửa')+b('data-dist','1','Đứng 1 m')+b('data-dist','2','Đứng 2 m',True)+b('data-dist','5','Đứng 5 m'))
       +row('Lấy bình mất', b('data-delay','15','15 giây',True)+b('data-delay','30','30 giây')+b('data-delay','60','60 giây'))
       +row('Được – mất', b('data-act','go','▶ Dập lửa',cls='hot')+b('data-act','run','▶ Thoát ra, đóng cửa, gọi 114',cls='hot')+'<button type="button" data-act="reset">Đặt lại</button>'),
  noscript='Bình bột ABC dùng cho hầu hết đám cháy trong nhà; chăn chữa cháy cho chảo dầu; không dùng nước cho chảo dầu, xăng, điện. Rút chốt – hướng vòi vào gốc lửa – bóp cò – quét, đứng cách 1,5–2 m. Lửa lan, khói dày, bình hết: thoát ra, đóng cửa, gọi 114.',
  src='Nguồn: thời gian thoát khỏi đám cháy nhà ở khoảng 3 phút, phòng đóng cửa và mở cửa – UL Fire Safety Research Institute (2020; chương trình Close Before You Doze) · Các bước PASS, đứng cách 1,5–2 m – Kidde, Sở Cứu hỏa NSW, Sở Cứu hỏa Queensland, Phòng vệ dân sự Sharjah · Thời gian và tầm phun bình bột – bảng thông số bình đạt chuẩn EN 3 (Kidde PD2G, Safelincs, Firex) và Sở Cứu hỏa Queensland · Đường cong t² và công thức chiều cao ngọn lửa Heskestad – tài liệu kỹ thuật an toàn cháy (NFPA, SFPE Handbook) · Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ số 55/2024/QH15 (hiệu lực 01/7/2025), Nghị định 105/2025/NĐ-CP, QCVN 10:2025/BCA qua Báo Hà Tĩnh, Hệ thống pháp luật · Phân loại đám cháy ISO 3941 / TCVN 4878. Hệ số dập lửa trong minh họa là giả định.',
  more=SAFE_MORE),
 dict(slug='thoat-nan-chay-chung-cu', date='25/11/2026', data='thoat-nan', stage='stage-thoat-nan.js', three=False, back='#goc-an-toan', backtxt='← Góc an toàn',
  title='Thoát nạn khi cháy chung cư: khói đi đường nào và bạn nên đi đường nào | HLV Sức Khỏe',
  desc='Từ vụ cháy chung cư mini Khương Hạ (12/9/2023, 56 người tử vong, 54 người do ngạt khói): vì sao khói giết người trước lửa, khi nào đi xuống, khi nào ở lại sau cánh cửa đóng, lối thoát thứ hai. Mô phỏng tòa nhà một cầu thang.',
  ogt='Thoát nạn khi cháy chung cư', ogd='Khói đi lên theo cầu thang và giết người trước lửa. Thử chọn đường thoát trong một tòa nhà một cầu thang – và xem một cánh cửa đóng thay đổi điều gì.',
  kicker='An toàn trong nhà · Mới', h1='Thoát nạn khi cháy chung cư: <em>khói</em> đi đường nào',
  dek='Trong vụ cháy chung cư mini Khương Hạ, 54 trong 56 nạn nhân tử vong vì ngạt khói. Bài này cho bạn xem khói lan trong một tòa nhà một cầu thang, rồi tự chọn: chạy xuống, chạy lên, ở lại sau cánh cửa đóng, hay đi lối thoát thứ hai.',
  read='Đọc và thử 6–10 phút', stitle='Tòa nhà 9 tầng, một cầu thang', ssub='Mặt cắt minh họa, không phải tòa nhà nào có thật · mô hình khói định tính, thời gian giả định',
  tools=row('Bạn ở', b('data-floor','3','Tầng 3')+b('data-floor','6','Tầng 6',True)+b('data-floor','9','Tầng 9'))
       +row('Tòa nhà', '<button type="button" data-alarm="1" aria-pressed="false">🔔 Đầu báo khói</button><button type="button" data-fdoor="1" aria-pressed="false">🚪 Cửa ngăn cháy cầu thang</button><button type="button" data-roof="1" aria-pressed="false">🔓 Cửa mái mở</button><button type="button" data-second="1" aria-pressed="false">🪜 Lối thoát thứ hai</button>')
       +row('Được – mất', b('data-act','down','▶ Chạy xuống',cls='hot')+b('data-act','up','▶ Chạy lên mái',cls='hot')+b('data-act','stay','▶ Ở lại, đóng cửa, ra hiệu',cls='hot')+b('data-act','peek','▶ Mở cửa xem thử',cls='hot')+b('data-act','lift','▶ Đi thang máy',cls='hot')+b('data-act','second','▶ Lối thoát thứ hai',cls='hot'))
       +row('Xem', b('data-act','fire','▶ Xem khói lan')+'<button type="button" data-act="reset">Đặt lại</button>'),
  noscript='Khói giết người trước lửa. Đi xuống bằng cầu thang bộ, cúi thấp, đóng cửa sau lưng; không dùng thang máy. Bị kẹt: ở lại phòng có cửa sổ, đóng cửa, chèn khăn ướt, ra hiệu, gọi 114. Không nhảy từ trên cao.',
  src='Nguồn: vụ cháy chung cư mini số 37 ngõ 29/70 Khương Hạ, đêm 12/9/2023 – 56 người tử vong, 37 người bị thương (VnExpress, Tuổi Trẻ, VOV, Vneconomy); 54/56 nạn nhân tử vong do ngạt khói (Báo Nhân Dân); nguyên nhân chập mạch điện khu vực ắc quy xe máy theo kết luận giám định (Công an Hà Nội qua Tuổi Trẻ, VOV, VTC News); một cầu thang bộ, khói nóng bốc lên khiến nhiều nạn nhân tử vong trên đường lên tầng cao (VnExpress); khoảng 150 cư dân (VnExpress) · Phòng đóng cửa ≈ 100 °F, 100 ppm CO so với &gt; 1.000 °F, 10.000 ppm CO; 3 phút để thoát; phương án A, B, C; khảo sát kế hoạch thoát nạn – UL Fire Safety Research Institute (Close Before You Doze, 2016–2020) · Hà Nội vận động mở lối thoát thứ hai – Lao Động · Lộ trình thiết bị truyền tin báo cháy – Nghị định 105/2025/NĐ-CP qua LuatVietnam. Mô phỏng là mô hình định tính với số liệu giả định.',
  more=SAFE_MORE),
 dict(slug='so-cuu-bong-dung-cach', date='25/11/2026', data='so-cuu-bong', stage='stage-so-cuu-bong.js', three=False, back='#goc-an-toan', backtxt='← Góc an toàn',
  title='Sơ cứu bỏng đúng cách: 20 phút nước mát và những thứ không được bôi | HLV Sức Khỏe',
  desc='Nước mát đang chảy 20 phút, cởi quần áo thấm nước nóng, không đá, không kem đánh răng, nước mắm, mỡ trăn. Khi nào đi viện, quy tắc lòng bàn tay 1%. Mặt cắt da với mô hình truyền nhiệt để thấy vết bỏng sâu tới đâu.',
  ogt='Sơ cứu bỏng đúng cách', ogd='Vòi nước là tủ thuốc tốt nhất. Xem vết bỏng sâu tới đâu khi áo thấm nước sôi, và vì sao không được chườm đá, bôi kem đánh răng.',
  kicker='An toàn trong nhà · Sức khỏe · Mới', h1='Sơ cứu bỏng đúng cách: <em>20 phút</em> nước mát',
  dek='Khoảng hai phần ba người nhập viện vì bỏng là trẻ em. Bài này giải thích bằng một mặt cắt da và mô hình truyền nhiệt: vì sao vài giây đầu quyết định độ sâu, vì sao phải cởi ngay áo thấm nước nóng, và vì sao 20 phút nước mát vẫn đáng làm.',
  read='Đọc và thử 6–10 phút', stitle='Mặt cắt da và nhiệt độ theo độ sâu', ssub='Mô hình Pennes + Henriques – Moritz, thông số mô tham khảo · nguồn nóng và thời gian là giả định',
  tools=row('Nguồn nóng', b('data-src','soi','☕ Nước sôi',True)+b('data-src','canh','🍲 Canh, cháo nóng')+b('data-src','dau','🍳 Dầu ăn'))
       +row('Quần áo', b('data-cloth','tran','Da trần',True)+b('data-cloth','coi5','Áo thấm – cởi ngay')+b('data-cloth','coi60','Áo thấm – để 1 phút')+b('data-cloth','xoi','Áo thấm – xối nước lên áo'))
       +row('Sơ cứu', b('data-aid','water20','💧 Nước mát 20 phút',True)+b('data-aid','water5','Nước mát 5 phút')+b('data-aid','ice','🧊 Chườm đá')+b('data-aid','paste','🪥 Kem đánh răng')+b('data-aid','none','Không làm gì'))
       +row('Bắt đầu sau', b('data-delay','s10','10 giây',True)+b('data-delay','m10','10 phút')+b('data-delay','m60','1 giờ'))
       +row('Diện tích', b('data-palms','0.5','Nhỏ hơn lòng bàn tay')+b('data-palms','1','1 lòng bàn tay',True)+b('data-palms','3','3')+b('data-palms','6','6')+b('data-palms','12','12')+'<button type="button" data-child="1" aria-pressed="false">👶 Trẻ em</button><button type="button" data-special="1" aria-pressed="false">Mặt, tay, chân, khớp</button>'),
  noscript='Tách khỏi nguồn nóng, cởi quần áo và trang sức ở vùng bỏng (trừ chỗ dính da), xối nước mát đang chảy 20 phút, che bằng màng bọc thực phẩm. Không đá, không kem đánh răng, nước mắm, mỡ trăn. Đi khám với trẻ em, bỏng mặt, tay, chân, sinh dục, khớp, bỏng điện, hóa chất; gọi 115 khi bỏng rộng hoặc khó thở.',
  src='Nguồn: sơ cứu bằng nước mát đang chảy 20 phút, trong vòng 3 giờ, không dùng đá – NHS (Anh), Hội Chữ thập đỏ Anh, Mỹ, Úc, Bệnh viện Nhi Hoàng gia Melbourne, Bộ Y tế Tây Úc; tránh làm mát quá 40 phút – hướng dẫn Hội Chữ thập đỏ Mỹ · Nghiên cứu 20 phút nước chảy ở trẻ em – Griffin và cộng sự, Annals of Emergency Medicine 2020 (qua Medical Xpress, QUT) · 180.000 ca tử vong mỗi năm do bỏng – WHO · Viện Bỏng Quốc gia: hai phần ba người nhập viện vì bỏng là trẻ em (Đại Đoàn Kết), nước sạch 10–20 °C trong 15–20 phút (Tuổi Trẻ), tác hại của kem đánh răng, nước mắm, mỡ trăn, nghệ (VOV, VietNamNet, VnExpress) · Tiêu chí chuyển viện &gt; 10% người lớn, &gt; 5% trẻ em, lòng bàn tay ≈ 1% – ANZBA, Bộ Y tế Tasmania, NSW ACI, Counties Manukau Health · Không đặt bình nóng lạnh quá 50 °C – UNICEF · Mô hình tổn thương Henriques – Moritz (1947), phương trình Pennes. Kết quả mô phỏng chỉ để thấy xu hướng.',
  more=SAFE_MORE),
]

# Loạt bài các môn Olympic (từ 22/12/2026) để ở tệp riêng cho gọn
from bai_olympic import TRANG as TRANG_OLYMPIC
PAGES += TRANG_OLYMPIC
# Loạt tập thể hình: bảy nhóm cơ, ba bài kế hoạch 12 tuần
from bai_the_hinh import GYM
PAGES += GYM

def page(p):
    from ba_nha import html as ba_nha_html
    more = ''.join(f'<a href="{s}.html"><b>{t}</b><span>{d}</span></a>' for s, t, d in p['more'] if s != p['slug'])
    stage_js = (IMPORTMAP + f'\n<script type="module" src="../js/guides/{p["stage"]}"></script>') if p['three'] else f'<script src="../js/guides/{p["stage"]}" defer></script>'
    if p.get('pre'): stage_js = ''.join(f'<script src="../js/guides/{x}"></script>\n' for x in (p['pre'].split() if isinstance(p['pre'], str) else p['pre'])) + stage_js  # nhiều tệp: danh sách, hoặc chuỗi cách nhau bằng dấu cách
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<!-- HLV – bài tương tác ({DATE}). Trang này được sinh bởi tools/make_guides.py: sửa ở đó hoặc ở js/guides/{p['data']}.js -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{p['title'].replace('| HLV Sức Khỏe', '| HLV · Hiểu Luật, Vào Sân')}</title>
<meta name="description" content="{p['desc']}">
<meta name="theme-color" content="#1D4E9E">
<meta property="og:type" content="article">
<meta property="og:title" content="{p['ogt']}">
<meta property="og:description" content="{p['ogd']}">
<meta property="og:url" content="https://hlvsuckhoe.com/bai-viet/{p['slug']}.html">
<meta property="og:image" content="https://hlvsuckhoe.com/img/og/{p['slug']}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{p['ogt']}">
<meta property="og:site_name" content="HLV · Hiểu Luật, Vào Sân">
<meta property="og:locale" content="vi_VN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://hlvsuckhoe.com/img/og/{p['slug']}.jpg">
<link rel="canonical" href="https://hlvsuckhoe.com/bai-viet/{p['slug']}.html">
<link rel="icon" href="../img/logo-hlv.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Literata:ital,opsz,wght@0,7..72,500;0,7..72,700;1,7..72,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/bai-viet.css">
<link rel="stylesheet" href="../css/guide.css">
<link rel="stylesheet" href="../css/hlv-3.css">
<link rel="stylesheet" href="../nha-chung/nha-chung.css">
<script>window.NHA_CONFIG={{site:"home",mienTru:"HLV là trang cá nhân của Nguyễn Đức Dũng. Nội dung thể thao, tập luyện và chỉ số đồng hồ chỉ để tham khảo, không thay thế huấn luyện viên hay lời khuyên y tế; luật tóm tắt có thể thay đổi theo mùa giải – xem nguồn chính thức của liên đoàn. Trang không liên quan cá cược. Trò chơi chỉ để giải trí, giáo dục, không phải hướng dẫn thực hành.",counterUrl:"https://hlv-dem.nddzungx.workers.dev"}};</script>
<script src="../nha-chung/nha-chung.js" defer></script>
</head>
<body>
<div class="progress" id="progress" aria-hidden="true"></div>
<header class="top">
  <div class="wrap nav">
    <a class="brand" href="../"><img src="../img/logo-hlv.svg" alt="">HLV</a>
    <a class="back" href="../{p['back']}">{p['backtxt']}</a>
  </div>
</header>
<div class="wrap chuoi-bai"><nav data-nha="chuoi"></nav><p data-nha="mien-tru"></p></div>

<main class="wrap">
  <div class="hero">
    <span class="kicker">{p['kicker']}</span>
    <h1>{p['h1']}</h1>
    <p class="dek">{p['dek']}</p>
    <div class="meta"><span>Nguyễn Đức Dũng</span><span>{p.get('date', DATE)}</span><span>{p['read']}</span></div>
    <div class="post-actions" data-slug="{p['slug']}"></div>
  </div>

  <div class="lensbar" id="lensBar" aria-label="Góc nhìn và tầng nội dung"></div>

  <section class="stage" id="stage" aria-labelledby="stageH">
    <div class="stage-head"><h2 id="stageH">{p['stitle']}</h2><p>{p['ssub']}</p></div>
    <div class="view" id="view"></div>
    <div class="tools" id="tools">
      {p['tools']}
      <div class="readout" id="readout" aria-live="polite"></div>
    </div>
  </section>

  <article class="guide">
    <noscript><p>{p['noscript']}</p></noscript>
    <div id="guide"></div>
    <p class="ask">Bài viết có ích? Bấm <b>Thích</b> và <b>Chia sẻ</b> cho người bạn cùng sở thích.</p>
    <div class="post-actions" data-slug="{p['slug']}"></div>
    {ba_nha_html(p['slug'])}<h3 style="margin-top:2em">Đọc tiếp</h3>
    <div class="more">{more}</div>
    <div class="src">
      <p>{p['src']}</p>
      <p>Minh họa trong bài do HLV tự dựng bằng mã (không dùng ảnh, logo, tranh hay bản ghi có bản quyền). Bài viết mang tính giới thiệu, không thay thế huấn luyện viên hay lời khuyên y tế. HLV là trang cá nhân độc lập của Nguyễn Đức Dũng.</p>
    </div>
  </article>
</main>

<footer>
  <div class="wrap"><a href="../">← Về tổ hợp HLV</a> · <a href="mailto:lienhe@hlvsuckhoe.com">lienhe@hlvsuckhoe.com</a></div>
</footer>

<script>
(function(){{var bar=document.getElementById('progress');function upd(){{var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max*100):0)+'%';}}window.addEventListener('scroll',upd,{{passive:true}});upd();}})();
</script>
<script src="../js/guides/{p['data']}.js"></script>
<script src="../js/guide.js"></script>
{stage_js}
<script src="../js/config.js"></script>
<script src="../js/post-actions.js" defer></script>
<!-- Cloudflare Web Analytics (thống kê lượt xem, không cookie, không lưu IP) --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{{"token": "1dd877b5432a4181b42a4b65990cb60c"}}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
'''

if __name__ == '__main__':
    import sys
    chon = sys.argv[1:]  # python3 tools/make_guides.py <slug> … → chỉ ghi các bài này (nhiều trang cũ đã sửa tay hoặc đã chuyển nhà)
    for p in PAGES:
        if chon and p['slug'] not in chon: continue
        open(os.path.join(ROOT, 'bai-viet', p['slug'] + '.html'), 'w', encoding='utf-8').write(page(p))
        print('ghi', p['slug'])
