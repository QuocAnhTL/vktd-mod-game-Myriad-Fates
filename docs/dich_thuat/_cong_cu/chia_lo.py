# Chia catalog thành các lô tự chứa (kèm thuật ngữ liên quan) để dán/tải lên GPT hoặc Gemini.
import os,re,sys,json,shutil
CAT,OUT=sys.argv[1],sys.argv[2]
d=json.load(open(CAT,encoding='utf-8'))
manual=json.load(open('thuat_ngu_mod.json',encoding='utf-8'))
glo=[{'vi':g['vi'],'en':g['en'],'zh':g['zh']} for g in manual]+[{'vi':g['vi'],'en':g['en'],'zh':g['zh']} for g in d['glossary_auto']]
seen=set();G=[]
for g in glo:
    k=g['vi'].lower()
    if k in seen: continue
    seen.add(k);G.append(g)
def terms_for(texts):
    t='\n'.join(texts).lower();out=[]
    for g in G:
        for v in re.split(r'\s*/\s*',re.sub(r'\s*\(.*?\)','',g['vi'])):
            if v and re.search(r'(?<!\w)'+re.escape(v.lower())+r'(?!\w)',t): out.append(g);break
    return out
PH=re.compile(r'\{(\w+)\}')
def pack(items,prefix,folder,maxc=9000,maxn=250,kind='ui'):
    os.makedirs(os.path.join(OUT,folder),exist_ok=True)
    lots=[];cur=[];c=0
    for e in items:
        if cur and (c+len(e['vi'])>maxc or len(cur)>=maxn): lots.append(cur);cur=[];c=0
        cur.append(e);c+=len(e['vi'])
    if cur: lots.append(cur)
    names=[]
    for i,lot in enumerate(lots,1):
        name=f'{prefix}_{i:02d}';names.append(name)
        muc=[]
        for e in lot:
            m={'k':e['k'],'vi':e['vi']}
            ph=PH.findall(e['vi'])
            if ph: m['bien']={p:(e.get('bien',{}).get(p,'') if kind=='ui' else '') for p in ph}
            if kind=='nd': m['ngu_canh']=f"{e['id']} → {e['truong']}"
            elif e.get('nhom')=='doan_trong_html' or e.get('loai')=='doan_trong_html': m['ngu_canh']='đoạn chữ trong khung HTML'
            muc.append(m)
        obj={'lo':name,'huong_dan':'Dịch từng "vi" sang ngôn ngữ đích. Trả về JSON phẳng {"k": "bản dịch"} đủ mọi k, giữ nguyên {bien}, thẻ <...>, \\n, các ký hiệu như · → ★ và khoảng trắng đầu/cuối. Xem HUONG_DAN_CHO_AI.md.',
             'thuat_ngu':terms_for([e['vi'] for e in lot]),'muc':muc}
        json.dump(obj,open(os.path.join(OUT,folder,name+'.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    return names,lots
nd=d['content']
n1,_=pack(nd,'nd','1_noi_dung',kind='nd')
ui=[e for e in d['ui'] if not ('co_san_en' in e and 'co_san_zh' in e)]
pre=[e for e in d['ui'] if 'co_san_en' in e and 'co_san_zh' in e]
n2,_=pack([e for e in ui if e['uu_tien']==1],'ui','2_giao_dien')
n3,_=pack([e for e in ui if e['uu_tien']==2],'mt','3_mo_ta_dai',maxc=9000)
n4,_=pack([e for e in ui if e['uu_tien']==3],'kt','4_ky_thuat_tuy_chon')
os.makedirs(OUT+'/co_san',exist_ok=True)
json.dump({'en':{e['k']:e['co_san_en'] for e in pre},'zh':{e['k']:e['co_san_zh'] for e in pre},'vi':{e['k']:e['vi'] for e in pre}},open(OUT+'/co_san/ban_dich_chinh_thuc_cua_game.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
json.dump(G,open(OUT+'/thuat_ngu.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
with open(OUT+'/thuat_ngu.md','w',encoding='utf-8') as f:
    f.write('# Bảng thuật ngữ (bắt buộc dùng)\n\nNguồn: 47 thuật ngữ riêng của mod (đề xuất) + tên gọi chính thức trích từ bộ dịch game 0.3.2.\n\n| Tiếng Việt | English | 简体中文 |\n|---|---|---|\n')
    for g in G: f.write(f"| {g['vi']} | {g['en']} | {g['zh']} |\n")
os.makedirs(OUT+'/tra_ve',exist_ok=True)
print('lô nội dung',len(n1),'| giao diện',len(n2),'| mô tả dài',len(n3),'| kỹ thuật',len(n4),'| có sẵn bản chính thức',len(pre),'| thuật ngữ',len(G))
