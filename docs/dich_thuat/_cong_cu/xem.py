import json,sys,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Dùng: python3 xem.py 3_mo_ta_dai mt_01 [từ] [đến]
d=json.load(open(f'{D}/{sys.argv[1]}/{sys.argv[2]}.json'))
a=int(sys.argv[3]) if len(sys.argv)>3 else 0; b=int(sys.argv[4]) if len(sys.argv)>4 else 10**9
for m in d['muc'][a:b]:
    s=m['k']+'\t'+m['vi'].replace('\n','\\n')
    if 'bien' in m and m['bien']: s+='\t«'+', '.join(f'{k}={v[:40]}' for k,v in m['bien'].items())+'»'
    print(s)
