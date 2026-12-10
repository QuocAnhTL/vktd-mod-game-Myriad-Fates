# Chạy từ bất kỳ đâu: python3 docs/dich_thuat/_cong_cu/nap3.py <lô> < tsv : mỗi dòng "k<TAB>en<TAB>zh". Tự khôi phục khoảng trắng đầu/cuối theo câu gốc; "\n" -> xuống dòng.
import sys,json,os,glob
import os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
vi={}
for f in glob.glob(D+'[1-4]_*/*.json'):
    for m in json.load(open(f,encoding='utf-8'))['muc']: vi[m['k']]=m['vi']
def edge(src,t):
    t=t.strip(' ')
    a=len(src)-len(src.lstrip(' ')); b=len(src)-len(src.rstrip(' '))
    return ' '*a+t+' '*b
lot=sys.argv[1]; res={'en':{},'zh':{}}; bad=0
for line in sys.stdin.read().split('\n'):
    if not line.strip(): continue
    p=line.replace('¦','\t').split('\t')
    if len(p)!=3 or p[0] not in vi: print('DÒNG HỎNG:',line[:70]); bad+=1; continue
    k=p[0]
    for lang,t in (('en',p[1]),('zh',p[2])):
        t=t.replace('\\n','\n').replace('⎵',' ')
        res[lang][k]=edge(vi[k],t) if lang=='en' else t.strip(' ')
for lang in res:
    p=D+f'tra_ve/{lot}.{lang}.json'
    cur=json.load(open(p,encoding='utf-8')) if os.path.exists(p) else {}
    cur.update(res[lang]); json.dump(cur,open(p,'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    print(lot,lang,'+',len(res[lang]),'tổng',len(cur))
if bad: print('SỐ DÒNG HỎNG',bad)
