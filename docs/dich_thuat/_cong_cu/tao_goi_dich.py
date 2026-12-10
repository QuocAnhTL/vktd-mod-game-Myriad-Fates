# Tạo gói nguồn dịch cho GPT/Gemini: nội dung YAML (theo khóa của game) + câu giao diện JS, chia lô, bảng thuật ngữ.
import os,re,sys,json,yaml,collections
KIT, UIRAW, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT,exist_ok=True)
VI=re.compile(r"[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]",re.I)
off=json.load(open('chinh_thuc.json',encoding='utf-8'))
# ---- A. nội dung của mod từ bộ dịch (đường dẫn i18n/<lang>/mods/van_kiep_tien_tai/...) ----
root=KIT+'/en/i18n/en'
content=[]
for dp,_,fs in sorted(os.walk(root+'/mods/van_kiep_tien_tai')):
    for f in sorted(fs):
        p=os.path.join(dp,f); rel=os.path.relpath(p,root)
        cur=None
        for line in open(p,encoding='utf-8'):
            if line.startswith('#') or not line.strip() or line.strip().startswith('#'): continue
            m=re.match(r'^(\S[^:]*):\s*$',line)
            if m: cur=m.group(1); continue
            m=re.match(r'^\s+([\w.]+):\s*(.*)$',line)
            if m and cur:
                v=yaml.safe_load(m.group(2))
                if isinstance(v,str): content.append({'tep':rel,'id':cur,'truong':m.group(1),'vi':v})
for i,c in enumerate(content,1): c['k']=f'c{i:04d}'
# ---- B. giao diện JS ----
raw=json.load(open(UIRAW,encoding='utf-8'))
ui={}
def addui(vi,loai,dong,bien=None):
    vi=vi.strip('\n') if loai!='chuoi' else vi
    if not VI.search(vi): return
    e=ui.get(vi)
    if not e: e=ui[vi]={'vi':vi,'loai':loai,'dong':[],'bien':bien or {}}
    e['dong']=sorted(set(e['dong']+dong))[:4]
TAG=re.compile(r'<[^>]+>')
for x in raw:
    t=x['vi']
    if '<style' in t or (len(t)>300 and TAG.search(t)):
        t2=re.sub(r'<style[\s\S]*?</style>','\n',t)
        for seg in re.split(r'<[^>]+>|\{[\w]+\}|\n',t2):
            seg=seg.strip()
            if VI.search(seg): addui(seg,'doan_trong_html',x['dong'])
        continue
    addui(t,x['loai'],x['dong'],x.get('bien'))
def tier(e):
    v=e['vi']
    if re.search(r'\[VKT|vkt-|RC\d|\bschema\b|\bAPI\b|modData|tuTien\.',v): return 3,'ky_thuat'
    if len(v)>90: return 2,'mo_ta_dai'
    return 1,'giao_dien'
uil=[]
for e in ui.values():
    tr,nhom=tier(e); e['uu_tien']=tr; e['nhom']=nhom
    if e['vi'] in off['ui_en']: e['co_san_en']=off['ui_en'][e['vi']]
    if e['vi'] in off['ui_zh']: e['co_san_zh']=off['ui_zh'][e['vi']]
    if e['vi'] in off['content_en']: e.setdefault('co_san_en',off['content_en'][e['vi']])
    if e['vi'] in off['content_zh']: e.setdefault('co_san_zh',off['content_zh'][e['vi']])
    uil.append(e)
uil.sort(key=lambda e:(e['uu_tien'],min(e['dong']) if e['dong'] else 0))
for i,e in enumerate(uil,1): e['k']=f'u{i:04d}'
# ---- C. bảng thuật ngữ ----
alltext='\n'.join([c['vi'] for c in content]+[e['vi'] for e in uil])
cnt=collections.Counter()
for vi,en in off['content_en'].items():
    if 2<=len(vi)<=40 and vi[0].isupper() and 2<=len(vi.split())<=5 and vi in off['content_zh'] and not re.search(r'[{<.,;:!?]',vi):
        n=len(re.findall(r'(?<!\w)'+re.escape(vi)+r'(?!\w)',alltext))
        if n: cnt[vi]=n
for vi,en in off['ui_en'].items():
    if 2<=len(vi)<=30 and vi[0].isupper() and 2<=len(vi.split())<=4 and vi in off['ui_zh'] and vi not in cnt and not re.search(r'[{<.,;:!?]',vi):
        n=len(re.findall(r'(?<!\w)'+re.escape(vi)+r'(?!\w)',alltext))
        if n>=3: cnt[vi]=n
glo=[]
for vi,n in cnt.most_common():
    en=off['content_en'].get(vi) or off['ui_en'].get(vi); zh=off['content_zh'].get(vi) or off['ui_zh'].get(vi)
    glo.append({'vi':vi,'en':en,'zh':zh,'nguon':'game chính thức','so_lan':n})
json.dump({'content':content,'ui':uil,'glossary_auto':glo},open(OUT+'/_catalog.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('nội dung:',len(content),'trường; ký tự',sum(len(c['vi']) for c in content))
for t in (1,2,3):
    s=[e for e in uil if e['uu_tien']==t]; print(f'giao diện mức {t}:',len(s),'câu; ký tự',sum(len(e['vi']) for e in s),'; đã có bản chính thức en/zh:',sum('co_san_en' in e for e in s),sum('co_san_zh' in e for e in s))
print('thuật ngữ tự động:',len(glo))
