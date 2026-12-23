"""3단원(곱셈과 나눗셈): 2단원까지 고쳐진 화면·틀을 물려받아 단원 내용만 갈아 끼운다."""
import re,os
import u2 as base
H=os.path.dirname(os.path.abspath(__file__))+'/';rd=lambda f:open(H+f,encoding='utf-8').read()
S=dict(base.S)
def R(f,a,b,n=1):
    c=S[f].count(a);assert c==n or(n==0 and c>0),(f,a[:110],c);S[f]=S[f].replace(a,b)
def cut(f,a,b,new,inc=False):
    s=S[f];i=s.index(a);j=s.index(b,i)+(len(b) if inc else 0);S[f]=s[:i]+new+s[j:]
# ---- 머리말·화면 ----
R('a_head.html','십이지 탐험대 · 각도</title>','십이지 탐험대 · 곱셈과 나눗셈</title>')
S['a_head.html']=re.sub(r'<meta name="claude:search" content="[^"]*"','<meta name="claude:search" content="초등 4학년 1학기 3단원 곱셈과 나눗셈 수학 게임 앱입니다. 세 자리 수와 두 자리 수의 곱셈, 몇십과 몇십몇으로 나누기, 몫과 나머지, 어림하기를 개념 탐구와 3D 게임으로 배워요."',S['a_head.html'])
R('b_screens.html','<small>4학년 1학기 · 2단원</small><h1>각도 왕국</h1>','<small>4학년 1학기 · 3단원</small><h1>열 배 항구</h1>')
R('b_screens.html','2단원 각도 왕국<small','3단원 열 배 항구<small')
R('b_screens.html','<small>2단원</small><h1>각도</h1>','<small>3단원</small><h1>곱셈과 나눗셈</h1>')
R('b_screens.html','<button data-m="prot" aria-pressed="true">각도기</button><button data-m="p3" aria-pressed="false">삼각형</button><button data-m="p4" aria-pressed="false">사각형</button>','<button data-m="ten" aria-pressed="true">열 배 자리표</button><button data-m="mul" aria-pressed="false">나누어 곱하기</button><button data-m="div" aria-pressed="false">나눗셈</button>')
R('b_screens.html','<svg id="tSvg" class="msv" viewBox="0 0 340 245"></svg>','')
R('b_screens.html','#adv{background:#f0c4e0}','#adv{background:#c4eefa}')
R('b_screens.html','.asv{display:block;',rd('style.css')+'.asv{display:block;')
R('j_man.html','1차시 · 각의 크기 비교</h2>','1차시 · 몇십 곱하기</h2>')
# ---- 문제·하늘 ----
R('d_core.js',base.rd(base.U+'ang.js'),rd('qs.js'))
R('d_core.js',"const UNIT_KEY='4-1-2'","const UNIT_KEY='4-1-3'")
R('d_core.js',"v==='clock'?'tower':","v==='crane'?'tower':")
g=S['d5_gfx.js']
g=re.sub(r"    lobby:\{.*?\n","    lobby:{top:0x2f8ff0,mid:0xd2f4ff,bot:0x49c4dc,disc:0xfff6cc,discD:[.5,.2,-1],stars:0,cloud:.8,hemi:[0xffffff,0x6fc0d8,.84],sunC:0xfff4dc,sunI:.62,sun:[-4,9,6],fog:[0xc4eefa,22,64]},\n",g,1)
g=re.sub(r"    map:\{.*?\n","    map:{top:0x2f8ff0,mid:0xd2f4ff,bot:0x49c4dc,disc:0xfff6cc,discD:[-.6,.3,-1],stars:0,cloud:.8,hemi:[0xffffff,0x6fc0d8,.84],sunC:0xfff4dc,sunI:.6,sun:[-6,12,5],fog:[0xc4eefa,24,60],reach:20},\n",g,1)
S['d5_gfx.js']=g
R('d6_spirit.js',"const GK={rat:'ari',rabbit:'sora',monkey:'semo',bandi:'ari',mong:'sora',dol:'semo'};","const GK={rat:'popo',rabbit:'mari',monkey:'deung',bandi:'popo',mong:'mari',dol:'deung'};")
# 로비·지도: 하늘섬 대신 바다와 야자섬
R('e_app.js',"v.env(scene,'lobby');const P=v.props;","v.env(scene,'lobby');Kit.sea({T,v,scene},-1.1,{c1:0x23a4cc,c2:0x74e4da});const P=v.props;")
i=S['e_app.js'].index("const fl=[P.isle(");j=S['e_app.js'].index("];",i)+2
S['e_app.js']=S['e_app.js'][:i]+"const KX={T,v,scene},fl=[Kit.isle(KX,scene,-6.4,-1.1,-10,1.1),Kit.isle(KX,scene,7.4,-1.1,-14,1.5,0x6fcf8a),P.cloud(scene,-7,6.4,-20,1.5),P.cloud(scene,6,8,-22,1.7),P.cloud(scene,.5,9.5,-24,1.4)];Bake.stat(T,Kit.light(KX,scene,4.2,-1.2,-12,.8));"+S['e_app.js'][j:]
R('e_app.js',"g.position.y=y+Math.sin(s*.6+i)*.18;","g.position.y=y+Math.sin(s*.6+i)*(y>0?.18:.05);")
R('e_app.js',"v.env(scene,'map');fx=v.fxSystem(scene);{","v.env(scene,'map');Kit.sea({T,v,scene},-1.7,{c1:0x23a4cc,c2:0x74e4da});fx=v.fxSystem(scene);{const KX={T,v,scene};")
R('e_app.js',"for(let i=0;i<34;i++){const s=i%2?1:-1;P.cloud(cg,s*(3+Math.random()*9),-7-Math.random()*4,6-i/34*(Ln+22),1.3+Math.random()*1.5,[0xffffff,0xf2f6ff,0xffeef8][i%3]);}","for(let i=0;i<9;i++)P.cloud(cg,(i%2?1:-1)*(15+i%3*3),4+i%3*2,2-i/9*(Ln+22),1.6);")
R('e_app.js',"const g=P.isle(scene,s*(7.5+Math.random()*3),-2.5-Math.random()*2,-i/14*(Ln+6),.7+Math.random()*.6,[0x8fdc7c,0xffc6e0,0xffd98a,0x9fd8ff][i%4]);","const g=i%5===4?Kit.light(KX,scene,s*8.6,-1.8,-i/14*(Ln+6),.75):Kit.isle(KX,scene,s*(8+Math.random()*3),-1.75,-i/14*(Ln+6),.8+Math.random()*.6,[0x7fd67a,0x6fcf8a,0x9fdc7c][i%3]);")
R('e_app.js',"g.position.y=y+Math.sin(t*.7+i)*.2;","g.position.y=y+Math.sin(t*.7+i)*.02;")
R('e_app.js',"[P.tree,P.pine,P.tree][i%3](dg,q*1.75,-.75,.5+(i%2)*.12,[0x4fc46a,0x2fa58a,0xff9fc8][i%3],-.16);","Kit.palm({T,v,scene},dg,q*1.75,-.75,.52+(i%2)*.12,-.16,i*2);")
R('e_app.js',"toon(on?0xb08058:0x8f97b5)","toon(on?0xe0b878:0x9aa3bd)");R('e_app.js',"toon(on?0x7ad46c:0xa9b3cc)","toon(on?0xffe2a8:0xb9c2d6)")
# ---- 앱 ----
R('e_app.js',"UINFO={n:2,tag:'4학년 1학기 · 2단원',name:'각도 왕국',sub:'벌어진 만큼 커지는 각도의 세계로!'}","UINFO={n:3,tag:'4학년 1학기 · 3단원',name:'열 배 항구',sub:'열 배로 늘리고, 똑같이 나누는 바다로!'}")
for f in ['e_app.js','n_title.js','m_admin.js']:S[f]=S[f].replace('DB.mapAt2','DB.mapAt3')
cut('e_app.js','const LINES=[','const ICON=',r'''const LINES=[
 {w:'bandi',t:'어서 와! 나는 물결 요정 <b>포포</b>야. 여기는 온 세상 짐이 모이는 <b>열 배 항구</b>! 내 지팡이로 톡 치면 뭐든 <b>열 배</b>가 돼.'},
 {w:'bandi',t:'이번 탐험지는 <b>4학년 1학기 3단원, 곱셈과 나눗셈</b>이야. 큰 수를 곱하고, 똑같이 나누는 법을 배울 거야.'},
 {w:'bandi',t:'먼저 나랑 <b>곱셈</b>을 배우자.<span class="road"><i>1차시</i><b>몇십 곱하기</b><i>2차시</i><b>두 자리 수 곱하기</b></span>'},
 {w:'mong',t:'나는 조개 정령 <b>마리</b>! 진주를 똑같이 나누는 걸 좋아해.<span class="road"><i>3차시</i><b>몇십으로 나누기</b><i>4차시</i><b>몇십몇으로 나누기</b><i>5차시</i><b>몫이 두 자리 수</b></span>'},
 {w:'dol',t:'나는 등대 정령 <b>등이</b>. 멀리서도 얼마쯤인지 척 보고 알지! <span class="road"><i>6차시</i><b>어림과 생활 속 문제</b></span> 그런데 큰일이야. <b>뒤죽 선장</b>이 항구의 짐을 전부 뒤죽박죽으로 만들고 있어!'},
 {w:'mong',t:'비밀 하나! 나눗셈이 맞았는지는 <b>곱셈</b>으로 알 수 있어.<span class="eg">나누는 수 × 몫 + 나머지 = 나누어지는 수</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고 <b>게임</b>으로 겨뤄. <b>크레인</b>, <b>조선소</b>, <b>잠수함</b>이 기다리고 있어. 자, 출항!'}];
''')
cut('e_app.js','const STAGES=[','const SERIES=',r'''const STAGES=[
 {id:'story',type:'story',t:'탐험대 이야기',d:'열 배 항구 입구',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'몇십 곱하기',d:'1차시 · 개념 탐구',c:'#3fc46a',icon:'mul',ch:'1차시',msg:'상자를 열 배로 늘리며 0이 붙는 까닭을 찾아요. 미션 5개!'},
 {id:'crane',type:'game',t:'크레인 쌓기',d:'1차시 · 1~4인 게임',c:'#ff7a3a',icon:'crane',ch:'1차시',gm:'곱이 맞는 컨테이너를 골라 크레인으로 높이높이 쌓아요! 한가운데 놓으면 점수가 커져요.'},
 {id:'man2',type:'man',t:'두 자리 수 곱하기',d:'2차시 · 개념 탐구',c:'#2fb2ee',icon:'mul',ch:'2차시',msg:'나누어 곱하고 더하는 방법을 세로셈으로 써 봐요. 미션 5개!'},
 {id:'yard',type:'game',t:'뚝딱 조선소',d:'2차시 · 1~4인 게임',c:'#f0a800',icon:'ship',ch:'2차시',gm:'지나가는 상자에서 세로셈 빈칸에 맞는 수를 집어 배를 만들어요!'},
 {id:'man3',type:'man',t:'몇십으로 나누기',d:'3차시 · 개념 탐구',c:'#ff7fa8',icon:'div',ch:'3차시',msg:'진주를 똑같이 담으며 몫과 나머지를 알아봐요. 미션 5개!'},
 {id:'pearl',type:'game',t:'진주 상자 배달',d:'3차시 · 1~4인 게임',c:'#2fae78',icon:'pearl',ch:'3차시',gm:'진주를 똑같은 개수씩 담아 거북 배에 실어요. 더 못 담으면 출발!'},
 {id:'man4',type:'man',t:'몇십몇으로 나누기',d:'4차시 · 개념 탐구',c:'#7a52f0',icon:'div',ch:'4차시',msg:'몫을 어림하고 1 크게, 1 작게 고쳐 봐요. 미션 5개!'},
 {id:'sub',type:'game',mode:'one',t:'심해 잠수함',d:'4차시 · 1~4인 게임',c:'#1f8fd0',icon:'sub',ch:'4차시',gm:'몫만큼 잠수해 보물 바로 위에 서요. 부딪히면 몫을 작게, 남으면 크게!'},
 {id:'man5',type:'man',t:'몫이 두 자리 수',d:'5차시 · 개념 탐구',c:'#ff5fa8',icon:'div',ch:'5차시',msg:'십의 자리부터 차례로 나누는 세로셈을 해 봐요. 미션 5개!'},
 {id:'sub2',view:'sub',mode:'two',type:'game',t:'해저 동굴 탐사',d:'5차시 · 1~4인 게임',c:'#3a4fc0',icon:'sub',ch:'5차시',gm:'10번씩 크게, 1번씩 작게! 두 자리 몫으로 깊은 바다 보물을 건져요.'},
 {id:'man6',type:'man',t:'어림과 생활 속 문제',d:'6차시 · 개념 탐구',c:'#00b3c7',icon:'mul',ch:'6차시',msg:'얼마쯤인지 어림하고, 남은 것을 어떻게 할지 생각해요. 미션 5개!'},
 {id:'boss',type:'boss',t:'뒤죽 선장',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
''')
R('e_app.js','나는 ${n}! 각도 왕국으로 가 보자!','나는 ${n}! 열 배 항구로 가 보자!');R('e_app.js',"'직각은 90°, 직선은 180°!','변이 길다고 큰 각이 아니야!'","'×30은 ×3 하고 열 배!','나머지는 나누는 수보다 작아!'")
S['e_app.js']=S['e_app.js'].replace('삐딱이 대장','뒤죽 선장').replace('각도 박사','곱셈 박사')
cut('e_app.js',"  const TIP=new Proxy(",'\n',"  const TIP=new Proxy({},{get:(o,k)=>({'몇십 곱하기':'한 자리 수를 곱하고 <b>열 배</b>!','두 자리 수 곱하기':'십의 자리를 곱할 때는 <b>열 배</b>!','몇십으로 나누기':'10을 <b>한 묶음</b>으로 보면 쉬워!','몇십몇으로 나누기':'어림한 몫을 <b>1씩</b> 고쳐 봐!','몫이 두 자리 수':'<b>십의 자리</b>부터 나눠!','몫의 자릿수':'앞의 두 자리와 <b>나누는 수</b>를 견줘 봐!','어림하기':'<b>몇백, 몇십</b>으로 바꿔 생각해!','생활 속 문제':'<b>남은 것</b>을 어떻게 할지 생각해!'}[k]||'천천히 다시 읽어 봐!')});",)
a=S['e_app.js'];i=a.index(" ['concept',");j=a.index(" ['boss',",i)
S['e_app.js']=a[:i]+''' ['concept','곱셈 나눗셈 탐구왕','개념 탐구 6곳을 모두 마쳤어요','×÷','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5','man6'].every(k=>r[k]>0)],
 ['craneB','크레인 기사','크레인 쌓기에서 별 3개를 받았어요','10','#ff9a5a',(p,r)=>r.crane>=3],
 ['stackB','하늘 높이','무한 쌓기에서 10층을 넘었어요','층','#8fe3ff',(p,r,s)=>(s.stackBest||0)>=10],
 ['perfect','칼 같은 솜씨','한 게임에서 한가운데 3번 놓았어요','◎','#ffd166',(p,r,s)=>s.perfect],
 ['yardB','배 목수','뚝딱 조선소를 깼어요','배','#ffc23a',(p,r)=>r.yard>0],
 ['pearlB','진주 배달왕','진주 배달에서 별 3개를 받았어요','○','#ffb3cc',(p,r)=>r.pearl>=3],
 ['subB','심해 탐험가','심해 잠수함을 깼어요','÷','#5ab8ff',(p,r)=>r.sub>0],
 ['sub2B','동굴의 주인','해저 동굴 탐사를 깼어요','몫','#b79bff',(p,r)=>r.sub2>0],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
'''+a[j:]
S['e_app.js']=S['e_app.js'].replace('대장 격파','선장 격파')
# 도구함
a=S['e_app.js'];i=a.index('  function celebrate(');cel=a[i:a.index('  const knob=',i)]
i=a.index('/* ================= 개념 도구함: 각도기');S['e_app.js']=a[:i]+rd('tool.js').replace('  /*CELEBRATE*/\n',cel)
# 지도 아이콘
R('e_app.js',"    else if(type==='ang'||","""    else if(type==='mul'){[.785,-.785].forEach(a=>{const b=rb(1.25,.3,.26,.1,toon(0xffffff),0,0,0,g);b.rotation.z=a;});}
    else if(type==='div'){rb(1.2,.28,.26,.1,toon(0xffffff),0,0,0,g);[.42,-.42].forEach(y=>v.se(.34,.34,.32,toon(0xffd23f),0,y,0,g,true,2));}
    else if(type==='crane'){rb(.18,1.3,.18,.05,toon(0xff7a3a),-.45,0,0,g);rb(1.2,.18,.18,.05,toon(0xff7a3a),0,.6,0,g);rb(.05,.4,.05,.01,toon(0x3a3f78),.4,.32,0,g,false);rb(.62,.36,.36,.05,toon(0x3fa8ff),.4,-.05,0,g);}
    else if(type==='ship'){const h=Kit.hull({T,v},1.5,.5,.6,0xe0914a,0xffffff);h.position.y=-.25;g.add(h);rb(.07,.9,.07,.02,toon(0x8a5a30),0,.45,0,g,false);const s=new T.Shape();s.moveTo(.06,.1);s.lineTo(.62,.16);s.lineTo(.06,.9);s.closePath();g.add(new T.Mesh(new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),toon(0xffffff)));}
    else if(type==='pearl'){v.se(1.2,.34,.9,toon(0xff8fae),0,-.25,0,g,true,2.3);const l=v.se(1.2,.34,.9,toon(0xffa8c0),0,.28,-.24,g,true,2.3);l.rotation.x=-.9;v.se(.5,.5,.5,toon(0xffffff),0,.05,.12,g,true,2);}
    else if(type==='sub'){v.se(1.4,.74,.7,toon(0xffc02e),0,-.05,0,g,true,2.3);rb(.4,.3,.36,.08,toon(0xff6a4d),0,.42,0,g);[-.3,.15].forEach(x=>v.se(.24,.24,.1,toon(0xaef0ff),x,0,.35,g,true,2));rb(.12,.6,.12,.04,toon(0xff6a4d),-.76,0,0,g);}
    else if(type==='ang'||""")
R('e_app.js',"v.villain('bbidak');s.scale","v.villain('dwijuk');s.scale")
# ---- 경로 ----
R('i_route.js',"'glide','rail','clock','cannon','magic','boss','endless'],GAMES={glide:Glide,rail:Rail,clock:Clock,cannon:Cannon,magic:Magic,boss:Boss}","'crane','yard','pearl','sub','boss','endless'],GAMES={crane:Crane,yard:Yard,pearl:Pearl,sub:Sub,boss:Boss}")
S['i_route.js']=re.sub(r"function boot\(d\)\{Object\.values\(PR\).*?\}\)\);","function boot(d){",S['i_route.js'],1)
R('m_admin.js',"'glide','rail','clock','cannon','magic','boss','intro'","'crane','yard','pearl','sub','boss','intro'")
R('e_app.js',"location.hash='clock';}","location.hash='crane';}")
R('e_app.js',"t:'무한 시계탑',d:'보너스 · 끝없이 오르기'","t:'무한 쌓기',d:'보너스 · 끝없이 쌓기'")
S['e_app.js']=re.sub(r"endless:`무한 시계탑![^`]*`","endless:`무한 쌓기! 컨테이너를 끝없이 쌓아요. 높아질수록 빨라지고 하트는 3개예요. 최고 ${(p.stats&&p.stats.stackBest)||0}층`",S['e_app.js'])
S['e_app.js']=S['e_app.js'].replace("힘을 모아 줄을 당겨요! 뒤죽 선장이 기울인 탑 3개를 90°로 세우면 이겨요.","힘을 모아 뒤죽 선장과 해전! 문제를 풀면 대포를 쏘고, 날아오는 포탄은 방패로 막아요.")
for f in ['e_app.js','n_title.js']:S[f]=S[f].replace('무한 시계탑','무한 쌓기').replace('towerBest','stackBest')
S['n_title.js']=S['n_title.js'].replace('구름 활공, 각 열차','크레인 쌓기, 진주 배달')
# 오프닝 무대: 풀밭 섬 대신 모래톱과 바다
R('n_title.js',"rk.position.y=-6.2;sc.add(rk);","rk.position.y=-6.2;gr.scale.z=.56;gr.position.z=3.2;")
R('n_title.js',"road.position.y=.0;sc.add(road);","")
i=S['n_title.js'].index("    const wild=!INTRO.cave;");j=S['n_title.js'].index("    ready=true;resize();return true;}",i)
S['n_title.js']=S['n_title.js'][:i]+"    Bake.stat(T,st);\n"+S['n_title.js'][j:]
for f,ws in [('e_app.js',['각도','삐딱','시계탑']),('n_title.js',['각도','삐딱','시계탑']),('b_screens.html',['각도 왕국'])]:
    for w in ws:
        for m in re.finditer(w,S[f]):print('  남은 2단원 말:',f,S[f][max(0,m.start()-40):m.start()+40].replace('\n',' '))
tg=base.tg;TG=tg('crane','크레인 쌓기')+tg('yard','뚝딱 조선소','top yt')+tg('pearl','진주 상자 배달')+tg('sub','심해 잠수함')+tg('boss','뒤죽 선장 해전')
def build():
    return ''.join(S[f] for f in 'a_head.html b_screens.html c_games.html j_man.html k_fish.html k_bell.html n_title.html'.split())+TG+S['d_core.js']+S['d5_gfx.js']+rd('kit.js')+S['d7_orbit.js']+S['d6_spirit.js']+S['d8_icons.js']+S['l_guide.js']+S['l2_hero.js']+S['e_app.js']+rd('man.js')+S['m_admin.js']+base.rd(base.U+'turn.js')+''.join(rd(f) for f in ['crane.js','yard.js','pearl.js','sub.js','battle.js','intro.js'])+S['n_title.js']+S['i_route.js']
