# 공개용(12ji) 만들기: 작업용(V2)에서 open.json 에 적힌 단원만 골라 옮긴다
#   python3 src/pub.py /home/claude/12ji
import json,os,re,shutil,sys
S=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(S);O=sys.argv[1];OP=json.load(open(S+'/open.json'))
rd=lambda p:open(p,encoding='utf-8').read()
def wr(p,t):os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf-8').write(t)
def rep(t,a,b,n=1):
    assert t.count(a)==n,(a[:60],t.count(a));return t.replace(a,b)
fix=lambda t:t.replace('heatlove-math.github.io/V2/','heatlove-math.github.io/12ji/')
for f in os.listdir(O):
    if f!='.git':
        p=O+'/'+f;shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
for d in ('lib','audio','assets')+tuple(OP):
    assert os.path.isdir(R+'/'+d),d;shutil.copytree(R+'/'+d,O+'/'+d)
for d in OP:wr(O+f'/{d}/index.html',fix(rd(R+f'/{d}/index.html')))
for g in [y+q for y in '3456' for q in ('','-1','-2')]:
    shutil.copytree(R+'/'+g,O+'/'+g);wr(O+f'/{g}/index.html',fix(rd(R+f'/{g}/index.html')))
for f in os.listdir(R):
    if re.search(r'\.(jpg|png|ico|svg|webmanifest)$',f):shutil.copy(R+'/'+f,O)
# 첫 화면: 안 연 단원은 '곧 열려요'
h=fix(rd(R+'/index.html'));k=re.findall(r"url:'(\d-\d-\d)/'",h);assert len(k)==48 and set(OP)<=set(k),len(k)
h=re.sub(r"url:'(\d-\d-\d)/'",lambda m:m[0] if m[1] in OP else "url:''",h)
h=rep(h,"g.textContent='만드는 중이에요'","g.textContent='곧 열려요'");h=rep(h,"' (만드는 중)'","' (곧 열려요)'");h=h.replace("'는 만드는 중이에요. 조금만 기다려 주세요!'","'는 곧 열려요. 조금만 기다려 주세요!'")
h=rep(h,"pick(UNITS.findIndex(u=>u.g===b.dataset.g))","pick(OPN(b.dataset.g))")
h=rep(h,"cur=Math.max(LO,Math.min(HI,s));pick(cur);","if(!UNITS[s].url)s=OPN(UNITS[s].g);if(!UNITS[s].url){const o=UNITS.findIndex((u,i)=>u.url&&i>=LO&&i<=HI);if(o>=0)s=o;}cur=Math.max(LO,Math.min(HI,s));pick(cur);")
a="  function pick(i,quiet){";h=rep(h,a,"  const OPN=g=>{const o=UNITS.findIndex(u=>u.g===g&&u.url);return o>=0?o:UNITS.findIndex(u=>u.g===g);};\n"+a)
wr(O+'/index.html',h)
# 전자칠판: 연 단원만
b=rd(R+'/board/index.html');m=re.search(r'LIST=(\[.*?\]),COL',b);L=[x for x in json.loads(m[1]) if x[0] in OP];b=b[:m.start(1)]+json.dumps(L,ensure_ascii=False)+b[m.end(1):]
b=rep(b,"['3-1','3-2','4-1','4-2','5-1','5-2','6-1','6-2'].map(","[...new Set(LIST.map(x=>x[0].slice(0,3)))].sort().map(")
b=rep(b,"function draw(){const us=","function draw(){if(!LIST.some(x=>x[0].startsWith(g+'-')))g=(LIST.find(x=>x[0][0]===g[0])||LIST[0])[0].slice(0,3);const us=")
wr(O+'/board/index.html',b)
wr(O+'/404.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>십이지 탐험대</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#17164a;color:#fff;font:24px sans-serif;text-align:center;padding:20px;box-sizing:border-box;word-break:keep-all}a{background:#ffd23f;color:#1b1850;border-radius:18px;padding:14px 28px;text-decoration:none}</style><p>이 단원은 아직 열리지 않았어요. 곧 만나요!</p><a href="/12ji/">단원 고르기</a></html>')
wr(O+'/.nojekyll','');wr(O+'/README.md','# 십이지 탐험대\n\n초등 3~6학년 수학 개념 탐구와 게임 · 만든 이 **SmartVibe**\n\nhttps://heatlove-math.github.io/12ji/\n')
print('연 단원',len(OP),OP,'| V2 남은 곳',sum('github.io/V2' in rd(os.path.join(d,f)) for d,_,fs in os.walk(O) if '.git' not in d for f in fs if f.endswith('.html')))
