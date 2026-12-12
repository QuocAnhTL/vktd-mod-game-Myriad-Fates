#!/usr/bin/env python3
"""Kiểm tĩnh content/**.yaml của mod TRƯỚC khi đóng gói (không thay được validator thật của game).

Dùng:  python integration/kiem_tinh_noi_dung.py <thư mục gói bảng game, giải nén tu-tien-bang-*.zip>

Kiểm:
  1. YAML đọc được.
  2. Id mới đúng dạng <tiền tố>.<mod_id>_<tên>  (sai là game bỏ CẢ phần nội dung của mod).
  3. Không trùng id gốc / trùng nhau.
  4. Mọi id được tham chiếu (item./dp./npc./...) tồn tại (gốc hoặc của mod).
  5. Khóa / giá trị enum (loai, he, nguon, hoa, khóa bi_dong, chi_so, chieu, dung) có trong dữ liệu gốc.
  6. Tên hiệu ứng trong `dung` mà bảng gốc không có phải bắt đầu bằng <mod_id>_ (do mod addEffect ở boot).
"""
import collections, csv, glob, json, re, sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
MOD_ID = re.search(r'^id:\s*(\S+)', (ROOT / 'mod.yaml').read_text(encoding='utf-8'), re.M).group(1)
BANG = Path(sys.argv[1]) if len(sys.argv) > 1 else None
errors, warns = [], []


def js(v):
    try:
        return json.loads(v)
    except Exception:
        return None


docs, own = {}, []
for f in sorted(ROOT.glob('content/**/*.yaml')):
    try:
        d = yaml.safe_load(f.read_text(encoding='utf-8'))
    except Exception as e:
        errors.append(f'YAML hỏng {f.name}: {e}')
        continue
    docs[f] = d if isinstance(d, list) else [d]
    for e in docs[f]:
        if isinstance(e, dict) and 'id' in e:
            own.append((f.name, e['id']))

ids = [i for _, i in own]
for dup in {i for i in ids if ids.count(i) > 1}:
    errors.append(f'Trùng id trong mod: {dup}')
for fn, i in own:
    if not re.fullmatch(r'[a-z_]+\.' + re.escape(MOD_ID) + r'_[a-z0-9_]+', i):
        errors.append(f'{fn}: id sai namespace -> {i} (phải là <tiền tố>.{MOD_ID}_<tên>)')

base, bi, cs, kinds, dung, loai, he, nguon, hoa = (set() for _ in range(9))
if BANG and BANG.exists():
    for f in BANG.glob('*.csv'):
        for r in csv.reader(open(f, encoding='utf-8-sig')):
            if r and '.' in r[0]:
                base.add(r[0])
    for f in BANG.glob('item_*.csv'):
        for r in csv.DictReader(open(f, encoding='utf-8-sig')):
            loai.add(r['loai'])
            he.update(x for x in (r.get('he') or '').split('|') if x)
            b = js(r.get('bi_dong') or '{}') or {}
            bi.update(b)
            cs.update((b.get('chi_so') or {}) if isinstance(b.get('chi_so'), dict) else [])
            c = js(r.get('chieu') or '{}') or {}
            kinds.update(e.get('kind') for e in c.get('effects', []) or [])
            for e in js(r.get('dung') or '[]') or []:
                if isinstance(e, dict):
                    dung.update(e)
    for r in csv.DictReader(open(BANG / 'dp.csv', encoding='utf-8-sig')):
        nguon.add(r['nguon']); hoa.add(r['hoa'])
    for i in ids:
        if i in base:
            errors.append(f'Trùng id gốc (cần overrides): {i}')
    refs = set()
    for d in docs.values():
        refs.update(re.findall(r'"((?:item|dp|npc|enemy|ev|chieu|mo_khoa)\.[a-z0-9_.]+)"', json.dumps(d, ensure_ascii=False)))
    for m in sorted(refs):
        if m not in base and m not in ids:
            errors.append(f'Tham chiếu id không tồn tại: {m}')
    for f, d in docs.items():
        for e in d:
            if not isinstance(e, dict):
                continue
            if e.get('id', '').startswith('item.'):
                if e.get('loai') not in loai: errors.append(f"{e['id']}: loai lạ {e.get('loai')}")
                for h in e.get('he', []) or []:
                    if h not in he: errors.append(f"{e['id']}: hệ lạ {h}")
                for k in (e.get('bi_dong') or {}):
                    if k not in bi: errors.append(f"{e['id']}: bi_dong.{k} không có trong dữ liệu gốc")
                for k in ((e.get('bi_dong') or {}).get('chi_so') or {}):
                    if k not in cs: errors.append(f"{e['id']}: chi_so.{k} lạ")
                for x in ((e.get('chieu') or {}).get('effects') or []):
                    if x.get('kind') not in kinds: errors.append(f"{e['id']}: chiêu kind lạ {x.get('kind')}")
                for x in e.get('dung', []) or []:
                    for k in x:
                        if k not in dung and not k.startswith(MOD_ID + '_'):
                            errors.append(f'{e["id"]}: hiệu ứng {k} không có sẵn và không thuộc {MOD_ID}_')
                # an_tuc là số cộng thẳng (gốc 10..45), khác các khóa phân số.
                a = (e.get('bi_dong') or {}).get('an_tuc')
                if isinstance(a, (int, float)) and a < 1:
                    warns.append(f'{e["id"]}: bi_dong.an_tuc={a} — bản gốc dùng số cộng thẳng 10–45; 0.04 gần như vô tác dụng')
            if e.get('id', '').startswith('dp.'):
                if e.get('nguon') not in nguon: errors.append(f"{e['id']}: nguon lạ {e.get('nguon')}")
                if e.get('hoa') not in hoa: errors.append(f"{e['id']}: hoa lạ {e.get('hoa')}")
else:
    warns.append('Không có thư mục bảng gốc: bỏ qua bước 4–6 (chỉ kiểm YAML và namespace).')

for w in warns: print('CẢNH BÁO:', w)
for e in errors: print('LỖI:', e)
print(f'\n{len(ids)} mục của mod `{MOD_ID}`; {len(errors)} lỗi, {len(warns)} cảnh báo.')
sys.exit(1 if errors else 0)
