#!/usr/bin/env python3
"""Chép sẵn chữ của bài tương tác vào HTML để Google đọc được (không cần chạy JavaScript).

Bài tương tác lấy chữ từ js/guides/<tên>.js (window.GUIDE) và chỉ hiện khi trình duyệt chạy JS,
nên HTML gốc gần như trống chữ → Google hay xếp "Đã thu thập – chưa lập chỉ mục".
Script này dựng bản chữ tĩnh (Tầng 1, góc nhìn đầu tiên: mở đầu, các mục, lời kết, lưu ý) đặt trong
<div id="guide">. Khi trang chạy, js/guide.js thay nội dung khung này như cũ, người đọc không thấy khác.

Chạy lại sau khi sửa chữ trong js/guides/*.js hoặc sau tools/make_guides.py:
    python3 tools/noi_dung_tinh.py
Cần node (đọc tệp GUIDE). Không đụng các trang "đã chuyển nhà" (không có <div id="guide">).
"""
import json, re, subprocess
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
MO, DONG = '<!-- tinh:bat-dau -->', '<!-- tinh:het -->'
NODE = ('global.window={};require(process.argv[1]);'
        'process.stdout.write(JSON.stringify(window.GUIDE))')


def doc_guide(js):
    out = subprocess.run(['node', '-e', NODE, str(js)], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def sach(h):
    h = re.sub(r'<button\b.*?</button>', '', h, flags=re.S)
    h = re.sub(r'\s(?:data-[\w-]+|class|aria-[\w-]+)="[^"]*"', '', h)
    return h.replace('<p></p>', '')


def t1(o):
    t = (o or {}).get('t') or []
    return sach(t[0]) if t else ''


def dung(G):
    phan = []
    if G.get('open'):
        phan.append(f"<section><h2>{G['open'].get('title', 'Mở đầu')}</h2>{t1(G['open'])}</section>")
    if G.get('beauty'):
        phan.append(f"<section><h2>{G['beauty'].get('title', '')}</h2>{t1(G['beauty'])}</section>")
    thu_tu = (G.get('lenses') or [{}])[0].get('order') or list((G.get('blocks') or {}).keys())
    for k in thu_tu:
        b = (G.get('blocks') or {}).get(k)
        if b:
            phan.append(f"<section><h2>{b.get('title', '')}</h2>{t1(b)}</section>")
    if G.get('where'):
        W = G['where']; bang = ''
        if W.get('events'):
            bang = '<table><tr><th>Giải đấu</th><th>Khi nào</th><th>Ở đâu</th><th>Tìm xem thế nào</th></tr>' + ''.join(
                f'<tr><td>{e[0]}</td><td>{e[1]}</td><td>{e[2]}</td><td>{e[3]}</td></tr>' for e in W['events']) + '</table>'
        phan.append(f"<section><h2>{W.get('title', 'Phổ biến ở đâu – giải nào để xem')}</h2>{t1(W)}{bang}</section>")
    if G.get('close'):
        phan.append(f"<section><h2>{G['close'].get('title', 'Lời kết')}</h2>{t1(G['close'])}</section>")
    if G.get('warn'):
        phan.append(f"<div class=\"warn\">{sach(G['warn'])}</div>")
    return MO + ''.join(phan) + DONG


def main():
    n = 0
    for f in sorted((GOC / 'bai-viet').glob('*.html')):
        s = f.read_text(encoding='utf-8')
        m = re.search(r'<script src="\.\./js/guides/([\w-]+)\.js"></script>', s)
        if '<div id="guide">' not in s or not m:
            continue
        khoi = dung(doc_guide(GOC / 'js' / 'guides' / (m.group(1) + '.js')))
        if MO in s:
            moi = re.sub(re.escape(MO) + '.*?' + re.escape(DONG), lambda _: khoi, s, flags=re.S)
        else:
            moi = s.replace('<div id="guide"></div>', '<div id="guide">' + khoi + '</div>', 1)
        if moi != s:
            f.write_text(moi, encoding='utf-8'); n += 1
            chu = len(re.sub(r'<[^>]+>', ' ', khoi).split())
            print(f'{f.name}: {chu} chữ')
    print('Đã cập nhật', n, 'trang')


if __name__ == '__main__':
    main()
