#!/usr/bin/env python3
"""Kiểm tra bản dịch GPT/Gemini trả về, rồi gộp lại.
Đặt file trả về vào tra_ve/ với tên <lô>.<ngôn ngữ>.json, ví dụ tra_ve/ui_01.en.json, tra_ve/nd_02.zh.json.
Chạy:  python3 kiem_tra_ban_dich.py            (trong thư mục goi_dich)
Kết quả: bao_cao_kiem_tra.md + ket_qua/ban_dich_en.json, ket_qua/ban_dich_zh.json (chỉ gồm mục đạt).
LỖI = phải sửa (thiếu khóa, sai {biến}, sai thẻ, JSON hỏng). CẢNH BÁO = nên xem (còn chữ Việt, lệch thuật ngữ...)."""
import os,re,sys,json,glob,collections
D=os.path.dirname(os.path.abspath(__file__))
LANGS=('en','zh')
VI=re.compile(r"[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]",re.I)
CJK=re.compile(r'[一-鿿]')
PH=re.compile(r'\{(\w+)\}'); TAG=re.compile(r'</?[A-Za-z][^>]*>')
def load_ret(p):
    s=open(p,encoding='utf-8-sig').read().strip()
    s=re.sub(r'^```(?:json)?\s*|\s*```$','',s)
    a,b=s.find('{'),s.rfind('}')
    obj=json.loads(s[a:b+1])
    if isinstance(obj,dict) and 'muc' in obj and isinstance(obj['muc'],list): obj={m['k']:m.get('dich') or m.get('en') or m.get('zh') for m in obj['muc']}
    return obj
lots={}
for f in sorted(glob.glob(D+'/[1-4]_*/*.json')): lots[os.path.basename(f)[:-5]]=json.load(open(f,encoding='utf-8'))
CHOT=json.load(open(D+'/thuat_ngu_chot.json',encoding='utf-8'))
out={l:{} for l in LANGS}; rep=[]; tong=collections.Counter()
for name,lot in lots.items():
    for lang in LANGS:
        p=f'{D}/tra_ve/{name}.{lang}.json'
        if not os.path.exists(p): tong['thieu_file_'+lang]+=1; continue
        loi=[];canh=[]
        try: r=load_ret(p)
        except Exception as e: rep.append(f'### {name}.{lang}\n- LỖI: JSON hỏng ({e})\n'); tong['loi']+=1; continue
        keys={m['k'] for m in lot['muc']}
        for k in sorted(keys-set(r)): loi.append(f'{k}: thiếu')
        for k in sorted(set(r)-keys): canh.append(f'{k}: khóa thừa (bỏ qua)')
        for m in lot['muc']:
            k=m['k'];t=r.get(k);v=m['vi']
            if t is None: continue
            if not isinstance(t,str) or not t.strip(): loi.append(f'{k}: rỗng'); continue
            e=[]
            if collections.Counter(PH.findall(v))!=collections.Counter(PH.findall(t)): e.append(f'sai biến {sorted(PH.findall(v))} → {sorted(PH.findall(t))}')
            if collections.Counter(x.lower().replace(' ','') for x in TAG.findall(v))!=collections.Counter(x.lower().replace(' ','') for x in TAG.findall(t)): e.append('sai thẻ HTML')
            if v.count('\n')!=t.count('\n'): e.append(f'số xuống dòng {v.count(chr(10))}→{t.count(chr(10))}')
            if e: loi.append(f'{k}: '+'; '.join(e)+f' | vi="{v[:60]}" | dịch="{t[:60]}"'); continue
            w=[]
            if VI.search(t): w.append('còn chữ Việt')
            if lang=='zh' and not CJK.search(t) and VI.search(v) and len(v)>3: w.append('không có chữ Hán')
            if lang=='en' and ((v[:1].isspace())!=(t[:1].isspace()) or (v[-1:].isspace())!=(t[-1:].isspace())): w.append('lệch khoảng trắng đầu/cuối')  # zh không cần khoảng trắng đầu/cuối
            for g in CHOT:
                if not re.search(r'(?<!\w)'+re.escape(g['vi'].lower())+r'(?!\w)',v.lower()): continue
                ok=[x.lower() for x in (g['en_ok'] if lang=='en' else g['zh_ok'])] or [g[lang].lower()]
                if not any(x in t.lower() for x in ok): w.append(f'thuật ngữ "{g["vi"]}" nên là "{g[lang]}"')
            if w: canh.append(f'{k}: '+'; '.join(w[:3])+f' | "{t[:70]}"')
            out[lang][k]=t
        tong['dat_'+lang]+=sum(1 for m in lot['muc'] if m['k'] in out[lang]); tong['loi']+=len(loi); tong['canh_bao']+=len(canh)
        if loi or canh: rep.append(f'### {name}.{lang}\n'+''.join(f'- LỖI {x}\n' for x in loi)+''.join(f'- cảnh báo {x}\n' for x in canh[:40])+(f'- … và {len(canh)-40} cảnh báo khác\n' if len(canh)>40 else ''))
co=json.load(open(D+'/co_san/ban_dich_chinh_thuc_cua_game.json',encoding='utf-8'))
os.makedirs(D+'/ket_qua',exist_ok=True)
tongmuc=sum(len(l['muc']) for l in lots.values())
for lang in LANGS:
    merged={**co[lang],**out[lang]}
    json.dump(merged,open(f'{D}/ket_qua/ban_dich_{lang}.json','w',encoding='utf-8'),ensure_ascii=False,indent=0,sort_keys=True)
head=[f'# Báo cáo kiểm tra bản dịch\n',f'- Tổng mục cần dịch: {tongmuc} (+{len(co["en"])} mục đã có bản chính thức của game)']
for lang in LANGS: head.append(f'- {lang}: đạt {tong["dat_"+lang]}/{tongmuc}; thiếu file {tong["thieu_file_"+lang]}/{len(lots)} lô')
head.append(f'- LỖI phải sửa: {tong["loi"]} · cảnh báo nên xem: {tong["canh_bao"]}\n')
open(D+'/bao_cao_kiem_tra.md','w',encoding='utf-8').write('\n'.join(head)+'\n'+'\n'.join(rep))
print('\n'.join(head))
sys.exit(1 if tong['loi'] else 0)
