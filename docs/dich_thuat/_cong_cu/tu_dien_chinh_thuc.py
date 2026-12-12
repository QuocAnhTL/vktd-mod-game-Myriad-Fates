# Lập từ điển chính thức vi -> en / zh từ bộ dịch game (dòng "# vi:" + dòng giá trị), và _ui.yaml.
import os,re,sys,json,yaml
def parse_kit(root):
    m={}
    for dp,_,fs in os.walk(root):
        if '/mods/' in dp+'/': continue
        for f in fs:
            if not f.endswith('.yaml') or f=='_ui.yaml': continue
            vi=None
            for line in open(os.path.join(dp,f),encoding='utf-8'):
                s=line.strip()
                if s.startswith('# vi:'): vi=s[5:].strip(); continue
                if s.startswith('#') or not s: continue
                mm=re.match(r'^\s+([\w.]+):\s*(.*)$',line)
                if mm and vi is not None:
                    try: val=yaml.safe_load(mm.group(2))
                    except Exception: val=None
                    if isinstance(val,str) and val and val!=vi: m.setdefault(vi,(val,mm.group(1)))
                vi=None
    return m
def ui(path):
    d=yaml.safe_load(open(path,encoding='utf-8')) or {}
    return {k:v for k,v in d.items() if isinstance(v,str) and v and v!=k}
K=sys.argv[1]
en=parse_kit(K+'/en/i18n/en'); zh=parse_kit(K+'/cn/i18n/cn')
uen=ui(K+'/en/i18n/en/_ui.yaml'); uzh=ui(K+'/cn/i18n/cn/_ui.yaml')
print('content vi->en',len(en),'vi->zh',len(zh),'ui en',len(uen),'ui zh',len(uzh))
json.dump({'content_en':{k:v[0] for k,v in en.items()},'content_zh':{k:v[0] for k,v in zh.items()},'field':{k:v[1] for k,v in en.items()},'ui_en':uen,'ui_zh':uzh},open('chinh_thuc.json','w',encoding='utf-8'),ensure_ascii=False)
