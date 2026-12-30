import json
"""십이지 탐험대 빌드: python3 src/build.py
src/ 의 조각을 합쳐 4-1-1/index.html, 4-1-2/index.html 을 만든다."""
import os,re,subprocess,sys,tempfile
S=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(S);sys.path.insert(0,S+'/unit2');sys.dont_write_bytecode=True
U1='a_head.html b_screens.html c_games.html j_man.html k_fish.html k_bell.html k_tower.html n_title.html d_core.js d5_gfx.js d7_orbit.js d6_spirit.js d8_icons.js l_guide.js l2_hero.js e_app.js j_man.js k_fish.js k_bell.js k_tower.js m_admin.js f_dungeon.js g_snake.js h_boss.js n_intro.js n_title.js i_route.js'.split()
CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
OUT=os.environ.get('CLAUDE_OUT')
def claude(name,h):
    # 클로드 안에서 여는 판: 파일 하나에 글꼴까지 담는다 (CLAUDE_OUT=폴더 를 주면 만든다)
    if not OUT:return
    import base64
    h=re.sub(r'url\(@LIB@(fonts/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(open(ROOT+'/lib/'+m[1],'rb').read()).decode()+')',h);os.makedirs(OUT,exist_ok=True);open(OUT+'/'+name+'.html','w',encoding='utf-8').write(h)
def save(name,h):
    import adv4;h=adv4.add(name,h)
    import logo;h=logo.unit(name,h)
    h=re.sub(r'''font-family:(["'])Noto Sans KR\1(?=[;}"])''',lambda m:'font-family:'+m[1]+'Noto Sans KR'+m[1]+(',sans-serif' if True else ''),h)
    assert h.count(CDN)==1;claude(name,h);h=h.replace(CDN,'../lib/three.min.js').replace('@LIB@','../lib/')
    # 분수는 언제나 위아래로 쌓아서 보여 준다
    k=h.index('<script');h=h[:k]+'<script>'+open(S+'/common/frac.js',encoding='utf-8').read()+'</script>\n<script>'+open(S+'/common/board.js',encoding='utf-8').read()+'</script>\n<script>'+open(S+'/common/rush.js',encoding='utf-8').read()+'</script>\n<script>'+open(S+'/common/herokit.js',encoding='utf-8').read()+('</script>\n<script>'+open(S+'/common/pic3.js',encoding='utf-8').read() if name[0]=='3' else '')+'</script>\n'+h[k:]
    a='/* 글꼴이 준비된 뒤에 시작';assert h.count(a)==1,name;h=h.replace(a,open(S+'/common/board2.js',encoding='utf-8').read()+a)
    # 다른 단원으로 가는 길
    q='<button class="pill ib" id="setBtn"';assert h.count(q)==1;h=h.replace(q,'<a class="pill tohub" href="../" aria-label="단원 고르기" style="text-decoration:none"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M12 3 2.5 11.2h2.7V20a1 1 0 0 0 1 1h3.9v-5.6h3.8V21h3.9a1 1 0 0 0 1-1v-8.8h2.7z"/></svg><span>단원 고르기</span></a>'+q)
    a='<button class="tskip" id="tSkip">';assert h.count(a)==1;h=h.replace(a,'<a class="thome" href="../">단원 고르기</a>'+a)
    a='</head>' if '</head>' in h else '<body>';h=h.replace(a,'<style>/* 이야기 화면: 안내자 그림이 남는 자리에 맞춰 줄어들고, 다음 단추는 언제나 화면 안에 */#intro{overflow-y:auto;overflow-x:hidden}#intro .stage{min-height:0}#intro .stage>*{flex:none}#intro #introGuide{flex:0 1 min(48vh,400px)!important;height:auto!important;min-height:110px;position:relative}#intro #introGuide .gcv{position:absolute;inset:0}#intro #introGuide{width:min(94vw,420px)!important}@media(max-height:480px){#intro .utitle{display:none}#intro .stage{justify-content:center}#intro .bubble{min-height:0;padding:9px 16px}#intro #introGuide{min-height:80px}}.thome{position:absolute;left:14px;top:calc(var(--sat,0px) + 12px);z-index:6;font-family:Jua;font-size:17px;color:#fff;background:#0006;border:2px solid #fff6;border-radius:999px;padding:6px 16px;text-decoration:none}</style>'+a,1)
    os.makedirs(ROOT+'/'+name,exist_ok=True);open(ROOT+'/'+name+'/index.html','w',encoding='utf-8').write(h)
    js='\n'.join(re.findall(r'<script>([\s\S]*?)</script>',h));p=os.path.join(tempfile.gettempdir(),'chk_'+name+'.js');open(p,'w',encoding='utf-8').write(js)
    try:e=subprocess.run(['node','--check',p],capture_output=True,text=True).stderr
    except FileNotFoundError:e='(node 없음: 문법 검사 건너뜀)'
    print(name,e[:900] or 'OK',len(h))
import importlib.util
def load(n,p):
    q=importlib.util.spec_from_file_location(n,p);m=importlib.util.module_from_spec(q);sys.modules[n]=m;q.loader.exec_module(m);return m
sys.path.insert(0,S+'/common');load('u2',S+'/unit2/assemble.py')
save('4-1-1',''.join(open(S+'/unit1/'+f,encoding='utf-8').read() for f in U1))
save('4-1-2',sys.modules['u2'].build())
save('4-1-3',load('u3',S+'/unit3/assemble.py').build())
sys.path.insert(0,S+'/common')
for k in (4,5,6):
    p=S+'/unit%d/assemble.py'%k
    if os.path.exists(p):save('4-1-%d'%k,load('u%d'%k,p).build())

for k in ('4-2-1','4-2-2','4-2-3','4-2-4','4-2-5','4-2-6'):
    p=S+'/unit%s/assemble.py'%k.replace('-','_')
    if os.path.exists(p):save(k,load('u'+k.replace('-','_'),p).build())

sys.path.insert(0,S+'/g5')
sys.path.insert(0,S+'/g3')
for k in ('3-1-1','3-1-2','3-1-3','3-1-4','3-1-5','3-1-6','3-2-1','3-2-2','3-2-3','3-2-4','3-2-5','3-2-6'):
    p=S+'/unit%s/assemble.py'%k.replace('-','_')
    if os.path.exists(p):save(k,load('u'+k.replace('-','_'),p).build())

for k in ('5-1-1','5-1-2','5-1-3','5-1-4','5-1-5','5-1-6','5-2-1','5-2-2','5-2-3','5-2-4','5-2-5','5-2-6'):
    p=S+'/unit%s/assemble.py'%k.replace('-','_')
    if os.path.exists(p):save(k,load('u'+k.replace('-','_'),p).build())

sys.path.insert(0,S+'/g6')
for k in ('6-1-1','6-1-2','6-1-3','6-1-4','6-1-5','6-1-6','6-2-1','6-2-2','6-2-3','6-2-4','6-2-5','6-2-6'):
    p=S+'/unit%s/assemble.py'%k.replace('-','_')
    if os.path.exists(p):save(k,load('u'+k.replace('-','_'),p).build())

# 첫 화면(단원 하늘섬): 그림 엔진만 가져와 만든다
def kits3(rd):
    # 3학년 각 단원 kit.js 에서 소품 묶음만 꺼내 첫 화면 섬에 쓴다
    N=['Drum','Ppr','Tok','Smy','Nar','Moo','Dock','Div','Prl','Cor','Kt','Fst'];U=['1_1','1_2','1_3','1_4','1_5','1_6','2_1','2_2','2_3','2_4','2_5','2_6'];o=[]
    for n,u in zip(N,U):
        t=rd('unit3_%s/kit.js'%u);i=t.index('const %s={'%n);o.append(t[i:i+re.search(r'\n(?=/\*|const |window\.|\{|function )',t[i:]).start()])
    return 'const K3=(()=>{const Sea=Sea3;'+'\n'.join(o)+'\nreturn {'+','.join(N)+'};})();\n'
def hub():
    rd=lambda p:open(S+'/'+p,encoding='utf-8').read()
    h=rd('hub/hub.html')+''.join(rd('unit1/'+f) for f in ['d_core.js','d5_gfx.js','d7_orbit.js','d6_spirit.js']).replace('V={setMood,se,','V={setMood,shell,bas,se,')+rd('unit4_2_1/kit.js').split('const SWEET=')[0]+rd('unit4_2_2/kit.js').split('const CIRC=')[0]+rd('unit4_2_3/kit.js').split('const FIELD=')[0]+rd('unit4_2_4/kit.js').split('const CLDC=')[0]+rd('unit4_2_5/kit.js').split('const AIRY=')[0]+rd('unit4_2_6/kit.js').split('const World=')[0]+rd('unit5_2_1/kit.js').split('const PARK=')[0]+rd('unit5_2_2/kit.js').split('const SAND=')[0]+rd('unit5_2_3/kit.js').split('const PALACE=')[0]+rd('unit5_2_4/kit.js').split('const ICY=')[0]+rd('unit5_2_5/kit.js').split('const TOYS=')[0]+rd('unit5_2_6/kit.js').split('const NITE=')[0]+rd('unit6_2_1/kit.js').split('const COMET=')[0]+rd('unit6_2_2/kit.js').split('const AQUA=')[0]+rd('unit6_2_3/kit.js').split('const MUSE=')[0]+rd('unit6_2_4/kit.js').split('const JURA=')[0]+rd('unit6_2_5/kit.js').split('const SWEET=')[0]+rd('unit6_2_6/kit.js').split('const LUNA=')[0]+rd('grade56/hero5.js')+'const BAR6='+rd('g6/kit6.js').split('const BAR6=')[1]+''.join(rd('grade3/'+f+'.js') for f in ('dokitem','dokitem2','dokact','dok','dokset')).replace('if(TERM2)(()=>{','(()=>{')+rd('g3/kit3.js').split('/* 위·앞·옆에서')[0]+re.sub(r'\bSea\b','Sea3',rd('g3/kit32.js'))+kits3(rd)+rd('hub/isl3.js')+rd('hub/hub.js')+'document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load("40px Jua","가1"),document.fonts.load("40px Jua","억")]),new Promise(r=>setTimeout(r,1500))]).then(Hub.start,Hub.start):Hub.start();\n}\n</script>\n</body>\n</html>\n'
    k=h.index('<script>')+8;h=h[:k]+'\n'+rd('common/herokit.js')+h[k:]
    sys.path.insert(0,S+'/common');import logo
    for m in re.findall(r"t:'([^']+)',w:'([^']+)'",rd('hub/hub.js')):logo.CH.update(m[0]+m[1])
    logo.fonts(ROOT);assert h.count('/*TITLECSS*/')==1 and h.count('<!--LOGO-->')==1;h=h.replace('/*TITLECSS*/',logo.css()).replace('<!--LOGO-->',logo.svg('4',True,False,'hd'))
    assert h.count(CDN)==1;h=h.replace(CDN,'lib/three.min.js').replace('@LIB@','lib/');open(ROOT+'/index.html','w',encoding='utf-8').write(h)
    p=os.path.join(tempfile.gettempdir(),'chk_hub.js');open(p,'w',encoding='utf-8').write('\n'.join(re.findall(r'<script>([\s\S]*?)</script>',h)))
    try:e=subprocess.run(['node','--check',p],capture_output=True,text=True).stderr
    except FileNotFoundError:e=''
    print('첫 화면',e[:900] or 'OK',len(h))
    # 학년별(/3/)·학기별(/3-1/) 들어가는 주소
    NM={'3':'십이지 도깨비','4':'십이지 탐험대','5':'십이지 탐정단','6':'십이지 우주 함대'}
    for g in [y+q for y in '3456' for q in ('','-1','-2')]:
        w=g[0]+'학년'+(' '+g[2]+'학기' if len(g)>1 else '');U='https://heatlove-math.github.io/V2/'+g+'/'
        os.makedirs(ROOT+'/'+g,exist_ok=True);open(ROOT+'/%s/index.html'%g,'w',encoding='utf-8').write(f'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{NM[g[0]]} · {w}</title><meta property="og:title" content="{NM[g[0]]} · {w} 수학"><meta property="og:description" content="{w} 단원을 게임으로 배우는 수학 모험"><meta property="og:image" content="{U}og.jpg"><meta property="og:type" content="website"><meta http-equiv="refresh" content="0;url=../?g={g}"><script>location.replace("../?g={g}")</script></head><body><a href="../?g={g}">{w} 들어가기</a></body></html>')
hub()
def board():
    # 전자칠판 함께하기: 차례 게임 틀을 쓰는 게임을 모아 목록으로 넣는다
    import glob
    u=[(m[0],m[1]) for m in re.findall(r"t:'([^']+)',w:'[^']+',d:'[^']*',url:'([^']+)/'",open(S+'/hub/hub.js',encoding='utf-8').read())];o=[]
    for t,k in u:
        d=S+'/unit'+k.replace('-','_') if os.path.isdir(S+'/unit'+k.replace('-','_')) else S+'/unit'+k[-1];g=[]
        if k!='4-1-1':
            for f in sorted(glob.glob(d+'/*.js')):
                for m in re.finditer(r"\{id:'([a-z0-9]+)',type:'game',t:'([^']+)',d:'([^']*)'",open(f,encoding='utf-8').read()):
                    if [m[1],m[2],m[3].split(' · ')[0]] not in g:g.append([m[1],m[2],m[3].split(' · ')[0]])
        o.append([k,t,g])
    h=open(S+'/board/board.html',encoding='utf-8').read().replace('@LIST@',json.dumps(o,ensure_ascii=False));os.makedirs(ROOT+'/board',exist_ok=True);open(ROOT+'/board/index.html','w',encoding='utf-8').write(h);print('전자칠판 OK',len(o),sum(len(x[2]) for x in o))
board()
