# Khối "Ba nhà gợi ý": liên kết sang Gieo Mầm Sức Khỏe (Hiểu) và Bếp Cô Kỹ (Làm), đặt ngay trước "Đọc tiếp".
# make_guides.py gọi html(slug); bài sửa tay (cờ tướng, cờ vua) đã chèn sẵn trong HTML.
BOX='<div class="banha" style="margin:1.6em 0;padding:14px 16px;border-radius:14px;background:rgba(15,138,95,.07);border:1px solid rgba(15,138,95,.25)"><b>Ba nhà gợi ý</b><p class="s" style="margin:.4em 0 0">{x}</p></div>\n    '
G='https://gieomamsuckhoe.com/'; BK='https://bepcoky.com/kien-thuc/'
VD='Tập đều thì có cần uống thêm vi chất không? Đọc <a href="'+G+'bai-viet/van-dong-nhieu-co-can-them-vi-chat.html" rel="noopener">Tập luyện nhiều có cần bổ sung vi chất nhiều hơn?</a> ở Gieo Mầm Sức Khỏe.'
TRUNG=' Bữa sau buổi tập cần đạm dễ nấu: <a href="'+BK+'chon-va-nau-trung.html" rel="noopener">Bếp Cô Kỹ chỉ cách chọn và luộc trứng</a>.'
THAN=' Chuyện xương, khớp, tim mạch khi vận động: góc <a href="'+G+'#than" rel="noopener">Thân ở Gieo Mầm</a>.'
TAM='Nghệ thuật là một cách chăm sóc tâm trí – góc <a href="'+G+'#tam" rel="noopener">Tâm ở Gieo Mầm Sức Khỏe</a> có thêm bài về căng thẳng, giấc ngủ, hơi thở. Trước giờ diễn hay trước khi ngủ, thử <a href="'+G+'bai-viet/tho-4-7-8-truoc-khi-ngu.html" rel="noopener">thở 4-7-8</a>.'
M={
 'bong-da-cho-nguoi-moi':VD+TRUNG,'golf-cho-nguoi-moi':VD+THAN,'boi-loi-cho-nguoi-moi':VD+TRUNG,
 'pickleball-lao-cuu-bong-hay-buong-bong':'Xương chắc từ bữa ăn và giấc ngủ: góc <a href="'+G+'#than" rel="noopener">Thân ở Gieo Mầm Sức Khỏe</a> và bài <a href="'+G+'bai-viet/van-dong-nhieu-co-can-them-vi-chat.html" rel="noopener">tập nhiều có cần thêm vi chất?</a>'+TRUNG,
 'pickleball-cho-nguoi-moi':VD+TRUNG,'bong-chuyen-cho-nguoi-moi':VD+TRUNG,
 'khoi-dong-va-gian-co-dung-cach':VD+THAN,
 'nhac-co-dien-cho-nguoi-moi':TAM,'sang-tac-bai-hat-cho-nguoi-moi':TAM,'dem-guitar-bon-hop-am':TAM,'ba-le-cho-nguoi-moi':TAM,'mua-dan-gian-viet-nam':TAM,'hoi-hoa-cho-nguoi-moi':TAM,
 'fsd-v15-xe-tu-lai-co-giam-sat':'Lái xe đường dài, kể cả khi xe tự lái, vẫn cần người tỉnh táo: góc <a href="'+G+'#an-toan" rel="noopener">An toàn ở Gieo Mầm Sức Khỏe</a>, và <a href="'+G+'bai-viet/tho-4-7-8-truoc-khi-ngu.html" rel="noopener">thở 4-7-8</a> để ngủ đủ trước chuyến đi.',
}

M['cau-long-cho-nguoi-moi'] = VD + ' Đánh cầu nhiều tuổi trung niên, gân và xương cần được chăm: góc <a href="'+G+'#than" rel="noopener">Thân ở Gieo Mầm</a>.'
M['bong-chay-cho-nguoi-moi'] = VD + TRUNG
M['tennis-cho-nguoi-moi'] = VD + THAN
M['khieu-vu-the-thao-cho-nguoi-moi'] = VD + THAN
M['nhay-cau-cho-nguoi-moi'] = VD + TRUNG
M['du-luon-cho-nguoi-moi'] = 'Trước giờ bay mà tim đập nhanh thì tập thở: <a href="'+G+'bai-viet/tho-4-7-8-truoc-khi-ngu.html" rel="noopener">thở 4-7-8</a> ở Gieo Mầm Sức Khỏe.' + THAN
M['luot-song-cho-nguoi-moi'] = VD + TRUNG
# 13 bài bản 3.4.0
for _s, _x in [('bong-nem', TRUNG), ('bong-bau-duc-my', TRUNG), ('khuc-con-cau', THAN), ('bi-sat', THAN), ('ban-cung', THAN), ('cuoi-ngua', THAN), ('truot-tuyet', THAN), ('chay-cac-cu-ly', TRUNG), ('marathon-cac-cu-ly', TRUNG), ('dua-mo-to', THAN), ('dua-o-to', THAN), ('dua-thuyen-buom', TRUNG), ('dua-thuyen', TRUNG)]:
    M[_s + '-cho-nguoi-moi'] = VD + _x
# loạt điền kinh bản 3.6.0
for _s, _x in [('day-ta', THAN), ('nem-dia', TRUNG), ('nem-lao', THAN), ('nem-ta-xich', TRUNG), ('nhay-sao', THAN), ('nhay-cao', TRUNG), ('nhay-xa', TRUNG), ('nhay-ba-buoc', TRUNG)]:
    M[_s + '-cho-nguoi-moi'] = VD + _x
# loạt thể hình bản 3.5.0
M['the-hinh-cho-nguoi-moi'] = VD + THAN
M['tap-ta-cho-nguoi-moi'] = VD + THAN
M['co-lon-len-the-nao'] = VD + TRUNG
M['an-de-len-co'] = VD + TRUNG
M['the-hinh-sach-va-duong-tat'] = 'Chuyện tim mạch, nội tiết và tập an toàn: góc <a href="'+G+'#than" rel="noopener">Thân ở Gieo Mầm Sức Khỏe</a>. Lo âu, mất ngủ, luôn thấy mình chưa đủ: góc <a href="'+G+'#tam" rel="noopener">Tâm</a>.'
# loạt bài các môn Olympic (tools/bai_olympic.py)
for _s, _x in [('bong-ro', TRUNG), ('bong-ban', THAN), ('quyen-anh', TRUNG), ('taekwondo', THAN), ('judo', TRUNG),
               ('vat', THAN), ('dau-kiem', TRUNG), ('cu-ta', THAN), ('ban-sung', TRUNG), ('the-duc-dung-cu', THAN),
               ('leo-nui', THAN), ('truot-van', TRUNG), ('xe-dap-duong-truong', THAN), ('xe-dap-long-chao', TRUNG), ('bong-nuoc', THAN),
               ('truot-bang-nghe-thuat', TRUNG), ('truot-bang-toc-do', THAN), ('truot-bang-cu-ly-ngan', TRUNG), ('curling', TRUNG), ('biathlon', THAN),
               ('truot-tuyet-bang-dong', THAN), ('nhay-tuyet', TRUNG), ('xe-truot-long-mang', TRUNG), ('luge-va-skeleton', TRUNG),
               ('truot-tuyet-tu-do', TRUNG), ('van-truot-tuyet', TRUNG), ('leo-nui-truot-tuyet', THAN),
               ('the-duc-nhip-dieu', THAN), ('trampoline', THAN), ('boi-nghe-thuat', TRUNG), ('boi-duong-dai', TRUNG), ('canoe-vuot-thac', THAN),
               ('bong-chuyen-bai-bien', THAN), ('rugby-7', THAN), ('squash', THAN), ('xe-dap-dia-hinh', TRUNG), ('bmx', THAN),
               ('bong-mem', THAN), ('cricket', THAN), ('lacrosse', THAN), ('flag-football', THAN),
               ('ba-mon', THAN), ('nam-mon', THAN), ('vuot-rao', THAN), ('di-bo', THAN), ('muoi-mon', THAN),
               ('co-vay', TRUNG), ('rubik', TRUNG), ('yoyo', TRUNG), ('nhay-du', THAN), ('nhay-day', THAN), ('phi-tieu', TRUNG), ('cheo-kayak-va-sup', THAN),
               ('di-bo-hang-ngay', THAN), ('da-cau', TRUNG), ('bida', THAN), ('yoga', THAN), ('cau-may', TRUNG), ('futsal', TRUNG),
               ('karate', THAN), ('vovinam', TRUNG), ('muay-thai', THAN), ('jiu-jitsu', THAN), ('wushu', TRUNG), ('pencak-silat', TRUNG),
               ('padel', TRUNG), ('bowling', TRUNG), ('breaking', THAN), ('parkour', THAN), ('patin', THAN), ('chay-dia-hinh', THAN), ('lan', TRUNG),
               ('keo-co', TRUNG), ('day-gay', THAN), ('ban-no', THAN), ('dua-thuyen-rong', TRUNG),
               ('sumo', TRUNG), ('kendo', TRUNG), ('aikido', THAN), ('kabaddi', TRUNG),
               ('teqball', TRUNG), ('netball', TRUNG), ('floorball', TRUNG), ('ultimate', TRUNG),
               ('chay-dinh-huong', THAN), ('vat-tay', THAN), ('polo', TRUNG),
               ('mma', TRUNG), ('kickboxing', THAN), ('vo-co-truyen', TRUNG), ('vat-dan-toc', TRUNG), ('thai-cuc-quyen', THAN),
               ('bong-cua', TRUNG), ('soft-tennis', THAN), ('bong-da-bai-bien', THAN), ('rugby-15', TRUNG),
               ('pilates', THAN), ('aerobic', THAN), ('hyrox', THAN), ('calisthenics', THAN),
               ('lan-su-rong', TRUNG), ('ca-kheo', TRUNG), ('danh-quay', TRUNG), ('tha-dieu', TRUNG),
               ('van-dieu-van-buom', TRUNG), ('luot-van-keo', TRUNG), ('cau-ca', TRUNG),
               ('co-caro', TRUNG), ('the-thao-dien-tu', TRUNG), ('boccia-goalball', TRUNG), ('disc-golf', TRUNG),
               ('bong-chuyen-hoi', TRUNG), ('korfball', TRUNG), ('mo-to-nuoc', TRUNG), ('co-vu', TRUNG),
               ('powerlifting', TRUNG), ('bong-go', TRUNG), ('di-bo-duong-rung', TRUNG), ('sambo-kurash', TRUNG),
               ('o-an-quan', TRUNG), ('bong-da-uc', TRUNG), ('bong-ne', TRUNG), ('roundnet', TRUNG),
               ('nem-con', TRUNG), ('bridge', TRUNG), ('vuot-chuong-ngai', TRUNG), ('arnis', TRUNG),
               ('bi-lac', TRUNG), ('capoeira', TRUNG), ('slackline', TRUNG), ('ban-sung-son', TRUNG),
               ('pump-foil', TRUNG), ('tuong-leo', TRUNG), ('mau-leo', TRUNG), ('boulder', TRUNG)]:
    M[_s + '-cho-nguoi-moi'] = VD + _x
M['co-tuong-cho-nguoi-moi'] = M['co-vua-cho-nguoi-moi'] = None  # đã có trong HTML
# loạt tập thể hình: nhóm cơ và kế hoạch 12 tuần (tools/bai_the_hinh.py)
for _s, _x in [('tap-nguc', TRUNG), ('tap-lung', THAN), ('tap-vai', THAN), ('tap-tay', TRUNG), ('tap-dui', THAN), ('tap-mong', TRUNG), ('tap-bung', THAN), ('lich-12-tuan', THAN), ('an-12-tuan', TRUNG)]:
    M[_s + '-cho-nguoi-moi'] = VD + _x
M['nghi-12-tuan-cho-nguoi-moi'] = 'Khó ngủ sau ngày dài? Thử <a href="'+G+'bai-viet/tho-4-7-8-truoc-khi-ngu.html" rel="noopener">thở 4-7-8 trước khi ngủ</a> ở Gieo Mầm Sức Khỏe.' + THAN

def html(slug):
    x = M.get(slug)
    return BOX.format(x=x) if x else ''
