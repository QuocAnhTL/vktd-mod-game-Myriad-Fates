"""Tạo integration/i18n_data.json từ bộ dịch (docs/dich_thuat). Chạy lại sau khi sửa bản dịch, rồi chạy build.py."""
import json
from pathlib import Path
root = Path(__file__).resolve().parent
kit = root.parent / 'docs' / 'dich_thuat'
cat = json.loads((kit / '_catalog.json').read_text(encoding='utf-8'))
en = json.loads((kit / 'ket_qua' / 'ban_dich_en.json').read_text(encoding='utf-8'))
zh = json.loads((kit / 'ket_qua' / 'ban_dich_zh.json').read_text(encoding='utf-8'))
T = {'chuoi': 0, 'mau_co_bien': 1, 'doan_trong_html': 2}
u = []
for e in sorted(cat['ui'], key=lambda e: (e['uu_tien'], e['k'])):
    k = e['k']
    if k not in en or k not in zh: continue
    u.append([e['vi'], en[k], zh[k], 1 if e['loai'] == 'mau_co_bien' else 0])
for extra in sorted(kit.glob('bo_sung_rc*.json')):  # câu mới thêm sau khi bộ dịch chốt (RC49+)
    have = {r[0].strip() for r in u}
    for row in json.loads(extra.read_text(encoding='utf-8')):
        if row[0].strip() not in have: u.append(row)
# RC66: bản SỬA (ghi đè) câu đã có — sua_rc*.json [vi, en, zh, loai]. Áp sau cùng, theo thứ tự tên file.
for fix in sorted(kit.glob('sua_rc*.json')):
    idx = {r[0].strip(): i for i, r in enumerate(u)}
    for row in json.loads(fix.read_text(encoding='utf-8')):
        i = idx.get(row[0].strip())
        if i is None: u.append(row)
        else: u[i] = row
# RC102: câu của tính năng đã xóa — bo_rc*.json [vi]
drop = {x.strip() for f in kit.glob('bo_rc*.json') for x in json.loads(f.read_text(encoding='utf-8'))}
u = [r for r in u if r[0].strip() not in drop]
c = []
for e in cat['content']:
    k = e['k']
    if k not in en or k not in zh: continue
    c.append([e['tep'], e['id'], e['truong'], e['vi'], en[k], zh[k]])
for fix in sorted(kit.glob('sua_noi_dung_rc*.json')):  # [tep, id, truong, vi, en, zh]
    idx = {(r[1], r[2]): i for i, r in enumerate(c)}
    for row in json.loads(fix.read_text(encoding='utf-8')):
        i = idx.get((row[1], row[2]))
        if i is None: c.append(row)  # nội dung mới thêm sau khi bộ dịch chốt (RC84: thể chất hậu duệ)
        else: c[i] = row
# RC104: gọi loài bằng đúng tên chính thức của bản game tiếng Anh (Ly Long → Chi Dragon), kể cả khi tên nằm giữa câu.
for old, new in json.loads((kit / 'ten_chinh_thuc.json').read_text(encoding='utf-8'))['en']:
    for r in u: r[1] = r[1].replace(old, new)
    for r in c: r[4] = r[4].replace(old, new)
(root / 'i18n_data.json').write_text(json.dumps({'u': u, 'c': c}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('ui', len(u), 'content', len(c))
