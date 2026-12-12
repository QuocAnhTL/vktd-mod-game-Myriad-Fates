#!/usr/bin/env python3
"""Đóng gói ZIP cài đặt (chỉ mod.yaml, main.js, content, img, ui) cho người chơi.
   python integration/cap_nhat/dong_goi_cai_dat.py <thư mục xuất>   -> tien_duyen_<phiên bản>_cai_dat.zip
Chạy build.py trước để main.js mới nhất."""
import re, sys, zipfile
from pathlib import Path
root = Path(__file__).resolve().parents[2]
version = re.search(r'^version:\s*(\S+)', (root / 'mod.yaml').read_text(encoding='utf-8'), re.M).group(1)
out_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent
out = out_dir / f'tien_duyen_{version}_cai_dat.zip'
files = [root / 'mod.yaml', root / 'main.js'] + [p for d in ('content', 'img', 'ui') for p in sorted((root / d).rglob('*')) if p.is_file()]
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in files:
        z.write(p, p.relative_to(root).as_posix())
print(out, len(files), 'tệp')
