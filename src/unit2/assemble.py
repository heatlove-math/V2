import re,subprocess
import os
H=os.path.dirname(os.path.abspath(__file__))+'/';V=H+'../unit1/';U=H
rd=lambda p:open(p,encoding='utf-8').read()
S={f:rd(V+f) for f in 'a_head.html b_screens.html c_games.html j_man.html k_fish.html k_bell.html k_tower.html n_title.html d_core.js d5_gfx.js d7_orbit.js d6_spirit.js d8_icons.js l_guide.js l2_hero.js e_app.js k_fish.js k_bell.js k_tower.js m_admin.js f_dungeon.js h_boss.js n_title.js i_route.js'.split()}
def R(f,a,b,n=1):
    c=S[f].count(a); assert c==n or (n==0 and c>0),(f,a[:100],c); S[f]=S[f].replace(a,b)
def cut(f,a,b,new,inc=False):
    s=S[f];i=s.index(a);j=s.index(b,i)+(len(b) if inc else 0);S[f]=s[:i]+new+s[j:]
# ---- 머리말 ----
R('a_head.html','<title>십이지 탐험대 · 큰 수</title>','<title>십이지 탐험대 · 각도</title>')
S['a_head.html']=re.sub(r'<meta name="claude:search" content="[^"]*"','<meta name="claude:search" content="초등 4학년 1학기 2단원 \'각도\' 수학 게임 앱입니다. 각의 크기 비교, 각도기로 재기, 예각과 둔각, 각도의 합과 차, 삼각형 세 각의 합 180도, 사각형 네 각의 합 360도를 개념 탐구와 3D 게임(구름 활공, 각도 대포, 각 열차, 시계탑, 마법진, 줄다리기)으로 배웁니다."',S['a_head.html'])
# ---- 화면 ----
R('b_screens.html','<small>4학년 1학기 · 1단원</small><h1>큰 수 동굴</h1>','<small>4학년 1학기 · 2단원</small><h1>각도 왕국</h1>')
R('b_screens.html','1단원 큰 수 동굴<small','2단원 각도 왕국<small')
R('b_screens.html','<small>1단원</small><h1>큰 수</h1>','<small>2단원</small><h1>각도</h1>')
s=S['b_screens.html'];i=s.index('<section id="tool"');j=s.index('</section>\n\n<!-- ========== 오늘의 도전',i)+len('</section>')
S['b_screens.html']=s[:i]+'''<section id="tool" class="scroll-screen" hidden aria-label="개념 도구">
  <div class="bar"><button class="pill ib" id="toolBack" aria-label="뒤로">←</button><h2 id="toolTitle">개념 도구함</h2><span class="sp"></span><div class="pill" data-icon="star"><span class="wStars">0</span></div></div>
  <div class="wrap" style="max-width:620px;margin:0 auto;padding:0 14px 40px"><div class="sub" role="group" aria-label="도구 고르기" id="subTabs"><button data-m="prot" aria-pressed="true">각도기</button><button data-m="p3" aria-pressed="false">삼각형</button><button data-m="p4" aria-pressed="false">사각형</button></div>
  <svg id="tSvg" class="msv" viewBox="0 0 340 245"></svg><section class="tinfo" id="tInfo" aria-live="polite"></section></div>
</section>'''+s[j:]
S['b_screens.html']=S['b_screens.html'].replace('</style>','''
.asv{display:block;width:100%;max-width:240px;height:auto;margin:0 auto}.asv.wide{max-width:330px}
.acmp{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 auto 6px;max-width:420px}.acmp.two,.acmp:has(>span:nth-child(2):last-child){grid-template-columns:1fr 1fr}.acmp span{position:relative;background:#fffdf2;border:3px solid #ffd96b;border-radius:14px;padding:4px 2px 2px;display:block}.acmp b{position:absolute;left:6px;top:2px;font-family:Jua;font-weight:400;font-size:18px;color:#3b41b8;line-height:1.2}
.msv{display:block;width:100%;max-width:520px;margin:0 auto;background:linear-gradient(#fffdf2,#fff3cf);border:4px solid #ffd96b;border-radius:22px;touch-action:none;box-sizing:border-box}
.qbig.acard{color:#1b1d40;background:linear-gradient(#fffdf2,#fff3cf);border:4px solid #ffd96b;border-radius:22px;padding:14px 12px;font-size:clamp(20px,5.6vw,30px);line-height:1.35;text-shadow:none}.qbig.acard small{display:block;font-size:.8em}.qbig.acard b{color:inherit}
.qtext small,.qx small,#qtext small{display:block}
.qtext .asv.wide,.qx .asv.wide{max-width:290px}.qx .asv{max-width:190px}.qtext .acmp,.qx .acmp{max-width:340px}#qtext .asv{max-width:200px}
.rev .asv,.rev .acmp{max-width:180px}.rev .acmp span{padding:0}
.sumline{font-family:Jua;color:#fff;text-align:center;font-size:clamp(24px,7vw,34px);margin:10px 0 2px}.sumline b{font-weight:400}.sumline .tot{color:#ffd23f}
.baskets{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:520px;margin:12px auto 0}.baskets button{position:relative;min-height:84px;border-radius:18px;border:4px solid #fff;font-family:Jua;color:#1b1d40;background:#b9f28c;box-shadow:0 5px 0 #0005}.baskets button:nth-child(2){background:#ffe27a}.baskets button:nth-child(3){background:#ffb48a}.baskets b{display:block;font-size:24px;font-weight:400}.baskets small{font-family:'Noto Sans KR';font-weight:800;font-size:12px}.baskets i{position:absolute;right:-4px;top:-10px;min-width:28px;height:28px;line-height:28px;border-radius:14px;background:#3b41b8;color:#fff;font-style:normal;font-size:17px}
.bq .ch button,.tq .ch button{font-size:24px!important;font-family:Jua}.bq .qtext .asv.wide,.tq .qx .asv.wide{max-width:215px}.bq .qtext .acmp{max-width:300px}
.bigx{font-family:Jua;font-size:1.6em}.acmp span{padding-top:20px!important}
.wedge{animation:pop .4s}
.tinfo{color:#fff;text-align:center;margin-top:12px}.tinfo p{font-weight:700}.tbig2{font-family:Jua;font-size:58px;color:#ffd23f;line-height:1}.tsum{font-family:Jua;font-size:26px}.tkind{display:inline-block;font-family:Jua;font-size:24px;padding:2px 18px;border-radius:999px;color:#1b1d40;margin-top:6px}.k0{background:#b9f28c}.k1{background:#ffe27a}.k2{background:#ffb48a}.tinfo .ctl{justify-content:center}
.tgask{position:absolute;left:50%;bottom:calc(var(--sab) + 14px);transform:translateX(-50%);z-index:4;width:min(94vw,470px);background:linear-gradient(#fffdf2,#fff3cf);border:4px solid #ffd96b;border-radius:22px;box-shadow:0 6px 0 #b98d12;color:#1b1d40;text-align:center;padding:10px 12px 12px;box-sizing:border-box}.tgask[hidden]{display:none}
.tgask.top{bottom:auto;top:calc(var(--sat) + 74px);padding:6px 12px 8px;display:flex;align-items:center;gap:6px;justify-content:center}.tgask.top[hidden]{display:none}.tgask.top .asv{width:34%;max-width:190px;margin:0}
.tqt b{font-family:Jua;font-weight:400;font-size:46px;color:#3b41b8;margin:0 8px;line-height:1.1}.tqt b.s{display:block;font-size:clamp(16px,4.6vw,26px);margin:2px 0;white-space:nowrap}.tqt small{font-weight:800;font-size:16px}.tgask.top .tqt small{font-size:13px;display:block}.tqt i{font-style:normal;color:#e0304f}.tgask .gbtn{width:100%;margin-top:6px;font-size:24px}
.tgask .ch{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.tgask .ch button{min-height:60px;font-family:Jua;font-size:28px;border-radius:14px;border:3px solid #1b1d4022;background:#9ee9ff;color:#1b1d40}.tgask .ch .o1{background:#ffc4e1}.tgask .ch .o2{background:#ffe27a}.tgask .ch .ok{outline:4px solid #2fbf6f}.tgask .ch .no{opacity:.45}
.tgtime{position:absolute;left:12px;right:12px;top:calc(var(--sat) + 60px);height:9px;border-radius:6px;background:#0b0f3399;z-index:3;overflow:hidden}.tgtime i{display:block;height:100%;width:100%;border-radius:6px;background:#7be0a0}
.tgtoast{position:absolute;left:50%;top:36%;transform:translate(-50%,-50%) scale(.8);z-index:6;width:min(84vw,420px);box-sizing:border-box;background:#fffdf2;color:#1b1d40;border:5px solid #ffd23f;border-radius:20px;padding:10px 14px;text-align:center;font-family:Jua;font-size:clamp(20px,5.6vw,28px);line-height:1.3;opacity:0;pointer-events:none;transition:.2s;box-shadow:0 6px 0 #0004}.tgtoast.on{opacity:1;transform:translate(-50%,-50%) scale(1)}.tgtoast b{font-weight:400;color:#d9264a}
#glide .tgask{background:none;border:0;box-shadow:none;padding:0}.tqt.gl{display:inline-flex;align-items:center;gap:8px;background:#fffdf2;border:4px solid #ffd96b;border-radius:20px;padding:4px 18px;font-family:Jua;font-size:clamp(22px,6.4vw,32px)}.tqt.gl b{font-size:1.05em;margin:0;color:#d9264a}.tqt.gl .asv{width:84px;margin:0}#glide .tgtoast{top:25%}.glhud{position:absolute;left:12px;right:12px;top:calc(var(--sat) + 74px);z-index:3;display:flex;gap:6px;align-items:center;flex-wrap:wrap;pointer-events:none;font-family:Jua}.glhud .gm{position:relative;width:148px;height:28px;border-radius:14px;background:#1b1f52cc;border:2px solid #fff9;overflow:hidden;color:#fff;text-align:center;font-size:16px;line-height:24px}.glhud .gm i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#4fc4ff,#b48cff,#ff6f9c)}.glhud .gm b{position:relative;font-weight:400;text-shadow:0 1px 3px #000a}.glhud em{font-style:normal;background:var(--c);color:#1b1d40;border:2px solid #fff;border-radius:14px;padding:1px 10px;font-size:16px}#glide .tgwho{top:calc(var(--sat) + 108px)}
#rail .tgask{padding:8px}.rsw{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.rsw button{border-radius:16px;border:4px solid #1b1d4033;padding:4px 2px 6px;color:#1b1d40;background:#d8ffc8;transition:transform .1s;touch-action:manipulation}.rsw .k1{background:#fff3b8}.rsw .k2{background:#ffd8bc}.rsw .on{border-color:#1b1d40;transform:translateY(-6px) scale(1.04);box-shadow:0 7px 0 #1b1d4055}.rsw .asv{width:74px}.rsw b{font-family:Jua;font-weight:400;font-size:26px;line-height:1}#rail .tgtime{display:none}#rail .tgtoast,#clock .tgtoast{top:30%}
.tqt.ck{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}.tqt.ck b{margin:0;font-size:40px}.tqt.ck .eq{font-family:Jua;font-size:22px;background:#ecebff;border-radius:12px;padding:2px 12px}.tqt.ck .eq i{color:#e0304f}.ckc{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:7px}.ckc button{min-height:54px;border-radius:14px;border:3px solid #1b1d4022;background:#9ee9ff;font-family:Jua;font-size:25px;color:#1b1d40}.ckc .mn{background:#ffc4d4}.ckc .un{background:#fff;font-size:16px;line-height:1.1;border-style:dashed}.ckc button:disabled{opacity:.35}
#boss .tgtime{height:14px}#boss .tgtoast{top:53%}.pill svg{width:20px!important;height:20px!important;vertical-align:-4px}.tgtoast small{font-family:'Noto Sans KR';font-weight:700;font-size:15px;color:#1b1d40}.tgq{position:relative}.tgq em{font-style:normal;font-family:Jua;border-radius:999px;padding:1px 14px;font-size:17px}.tgq .qx{font-family:Jua;font-size:clamp(24px,7vw,34px);line-height:1.2}.tgq .qx small{font-size:17px}.tgq .qx .asv{max-height:140px}.tgq .qx .acmp{max-width:330px}.tgq.pw b{font-family:Jua;font-weight:400;font-size:34px;color:#e0304f;display:block}.tgq.pw small{font-weight:800}.gbtn.tap{min-height:96px;font-size:38px!important;touch-action:manipulation}.gbtn.tap i{font-style:normal;margin-left:12px;color:#d9264a}#boss .tgwho,#boss .chips{display:none}
@media(orientation:landscape){.tgask{bottom:calc(var(--sab) + 8px)}#clock .ckc{grid-template-columns:repeat(6,1fr)}#clock .tgask{width:min(94vw,760px)}#boss .tgask{width:min(94vw,640px);display:grid;grid-template-columns:1.1fr 1fr;gap:10px;align-items:center}#boss .tgask[hidden]{display:none}#boss .tgask .ch{grid-template-columns:1fr;margin:0}#boss .tgask .ch button{min-height:44px}.tgq .qx .asv{max-height:120px}#glide .tgask{display:flex;gap:12px;align-items:center;justify-content:center;width:auto}#glide .tgask[hidden]{display:none}#glide .tgask{width:max-content}.tqt.gl,#glide .tgask .gbtn{white-space:nowrap}#glide .tgask .gbtn{width:auto;margin:0;padding:0 34px}}
#cannon .tgtoast{top:67%}#magic .tgtoast{top:76%}
.tgwho{position:absolute;left:50%;top:calc(var(--sat) + 74px);transform:translateX(-50%);z-index:3;font-family:Jua;font-size:20px;padding:3px 18px;border-radius:999px;color:#1b1d40;white-space:nowrap}#magic .tgwho{top:auto;bottom:calc(var(--sab) + 12px)}
</style>''',1)
def tg(i,t,top=''):
    return f'''<section id="{i}" class="screen gscreen" hidden aria-label="{t}"><div class="loading" id="{i}Load">불러오는 중…</div><canvas id="{i}Cv" class="view"></canvas>
<div class="hud"><button class="pill ib" data-exit aria-label="그만하기">←</button><div class="chips" id="{i}Chips"></div><div class="sp"></div><div class="pill" id="{i}Rd">1/10</div><button class="pill ib music" aria-label="음악 켜고 끄기">♪</button></div>
<div class="tgtime"><i id="{i}Time"></i></div><div class="tgwho" id="{i}Who" hidden></div><div class="tgask {top}" id="{i}Ask" hidden></div><div class="fcombo" id="{i}Combo"></div><div class="fstart" id="{i}Start"></div><div class="flash" id="{i}Flash"></div><div class="tgtoast" id="{i}Toast" role="status"></div><div class="ov" id="{i}Ov" hidden></div></section>
'''
TG=tg('glide','구름 활공')+tg('rail','각 열차')+tg('clock','빙글빙글 시계탑')+tg('boss','영차 줄다리기')+tg('cannon','각도 대포')+tg('magic','마법진 조각 맞추기','top')
# ---- 다른 게임 문구 ----
for f,ids in [('c_games.html',['dungeon','snake','boss']),('k_fish.html',['fish']),('k_bell.html',['bell'])]:
    for q in ids:
        t=S[f];i=t.index('<section id="%s"'%q);j=t.index('</section>',i)+10;S[f]=t[:i]+t[j:]
R('j_man.html','aria-label="10000 알아보기"','aria-label="개념 탐구"');R('j_man.html','1차시 · 10000 알아보기</h2>','1차시 · 각의 크기 비교</h2>')
# ---- 코어 ----
cut('d_core.js','/* ================= 큰 수 공용','/* ================= 아이콘·안내자 그림',rd(U+'ang.js')+'\n')
R('d_core.js',"const UNIT_KEY='4-1-1'","const UNIT_KEY='4-1-2'")
R('d_core.js',"['dungeon','snake','boss'].includes(VIEW)","['dungeon','boss'].includes(VIEW)")
# 하늘색 새로
g=S['d5_gfx.js']
g=re.sub(r"    lobby:\{.*?\n","    lobby:{top:0x2f7fe0,mid:0xffe2b0,bot:0x7a9be8,disc:0xfff2b8,discD:[.5,.16,-1],stars:0,cloud:.9,hemi:[0xffffff,0x7a9ad0,.8],sunC:0xfff2d8,sunI:.62,sun:[-4,9,6],fog:[0xf2d2b0,20,60]},\n",g,1)
g=re.sub(r"    map:\{.*?\n","    map:{top:0x5a5ad8,mid:0xffcfe0,bot:0xa8a0f0,disc:0xfff0c0,discD:[-.6,.3,-1],stars:.1,cloud:.9,hemi:[0xffffff,0x9a90e0,.8],sunC:0xfff4e0,sunI:.6,sun:[-6,12,5],fog:[0xf0c4e0,20,48],reach:20},\n",g,1)
g=re.sub(r"    fish:\{.*?\n","    fish:{top:0x2f86e0,mid:0xc8f4ff,bot:0x2a7ab0,disc:0xfffbd0,discD:[.12,.22,-1],stars:0,cloud:.9,hemi:[0xffffff,0x4f9ac8,.8],sunC:0xfff6dc,sunI:.62,sun:[-4,9,5],fog:[0xb8e8f4,22,52]},\n",g,1)
S['d5_gfx.js']=g
R('b_screens.html','#adv{background:#9fd4f2}','#adv{background:#f0c4e0}')
# ---- 앱 ----
R('d6_spirit.js',"const GK={rat:'rumi',rabbit:'moa',monkey:'kri',bandi:'rumi',mong:'moa',dol:'kri'};","const GK={rat:'ari',rabbit:'sora',monkey:'semo',bandi:'ari',mong:'sora',dol:'semo'};")
R('e_app.js',"UINFO={n:1,tag:'4학년 1학기 · 1단원',name:'큰 수 동굴',sub:'10000부터 조까지, 큰 수의 세계로!'}","UINFO={n:2,tag:'4학년 1학기 · 2단원',name:'각도 왕국',sub:'벌어진 만큼 커지는 각도의 세계로!'}")
R('n_title.js','DB.mapAt','DB.mapAt2',0)
cut('e_app.js','const LINES=[','const ICON=',r'''const LINES=[
 {w:'bandi',t:'안녕! 나는 각도기 요정 <b>아리</b>야. 내 날개가 각도기처럼 생겼지? 구름 위 <b>각도 왕국</b>에서는 뭐든 <b>각도</b>로 말해!'},
 {w:'bandi',t:'이번 탐험지는 <b>4학년 1학기 2단원, 각도</b>야. 두 변이 얼마나 벌어졌는지를 수로 나타내는 법을 배울 거야.'},
 {w:'bandi',t:'왕국은 이렇게 탐험할 거야.<span class="road"><i>1차시</i><b>각의 크기 비교</b><i>2차시</i><b>각도기로 각도 재기</b><i>3차시</i><b>예각과 둔각</b></span>'},
 {w:'mong',t:'나는 구름 정령 <b>소라</b>! 무지개처럼 각을 이어 붙이는 걸 좋아해. <span class="road"><i>4차시</i><b>각도의 합과 차</b><i>5차시</i><b>삼각형의 세 각의 합</b><i>6차시</i><b>사각형의 네 각의 합</b></span>'},
 {w:'dol',t:'나는 삼각 정령 <b>세모</b>. 내 세 귀퉁이를 모으면 재미있는 일이 생긴다? 그런데 큰일 났어! <b>삐딱이 대장</b>이 왕국의 탑과 다리를 전부 <b>삐딱하게</b> 만들어 버렸어. 마지막 <b>단원 마무리</b>에서 바로잡자!'},
 {w:'mong',t:'비밀 하나! 각의 크기는 <b>변의 길이와 상관없어.</b> 오직 <b>벌어진 정도</b>만 봐야 해.<span class="eg">직각 = 90° · 직선 = 180° · 한 바퀴 = 360°</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고, <b>게임</b>으로 실력을 겨뤄. <b>구름 활공</b>, <b>각 열차</b>, <b>시계탑</b>이 기다리고 있어. 자, 출발!'}];
''')
cut('e_app.js','const STAGES=[','const SERIES=',r'''const STAGES=[
 {id:'story',type:'story',t:'탐험대 이야기',d:'각도 왕국 입구',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'각의 크기 비교',d:'1차시 · 개념 탐구',c:'#3fc46a',icon:'ang',ch:'1차시',msg:'부채를 벌리고, 각을 겹쳐 보며 어느 각이 더 큰지 알아봐요. 미션 5개!'},
 {id:'glide',type:'game',t:'구름 활공',d:'1차시 · 1~4인 게임',c:'#2f9ae0',icon:'glide',ch:'1차시',gm:'보석과 아이템을 먹으며 날아가 알맞은 각 문을 통과해요! 보석을 모으면 보석 타임이 열려요.'},
 {id:'man2',type:'man',t:'각도 재기',d:'2차시 · 개념 탐구',c:'#2fb2ee',icon:'ang',ch:'2차시',msg:'각도기를 직접 끌어 맞추고 눈금을 읽어요. 어림도 해 봐요. 미션 5개!'},
 {id:'cannon',type:'game',t:'각도 대포',d:'2차시 · 1~4인 게임',c:'#ff7a5a',icon:'cannon',ch:'2차시',gm:'말한 각도만큼 대포를 돌려 삐딱이 풍선을 맞혀요! 친구와는 번갈아 쏘아요.'},
 {id:'man3',type:'man',t:'예각과 둔각',d:'3차시 · 개념 탐구',c:'#7a52f0',icon:'ang',ch:'3차시',msg:'직각보다 작은 각, 큰 각을 직접 만들고 바구니에 나눠 담아요. 미션 5개!'},
 {id:'rail',type:'game',t:'각 열차',d:'3차시 · 1~4인 게임',c:'#f0a800',icon:'rail',ch:'3차시',gm:'달려오는 화물의 각을 보고 예각·직각·둔각 터널로 선로를 바꿔요!'},
 {id:'man4',type:'man',t:'각도의 합과 차',d:'4차시 · 개념 탐구',c:'#4fc23a',icon:'ang',ch:'4차시',msg:'부채를 이어 붙이고 겹쳐 보며 각도의 합과 차를 구해요. 미션 5개!'},
 {id:'clock',type:'game',t:'빙글빙글 시계탑',d:'4차시 · 1~4인 게임',c:'#7a52f0',icon:'clock',ch:'4차시',gm:'각도 계단을 이어 붙이거나 되돌려 문까지 딱 맞게 돌아 올라가요!'},
 {id:'man5',type:'man',t:'삼각형의 세 각',d:'5차시 · 개념 탐구',c:'#ff5fa8',icon:'tri',ch:'5차시',msg:'꼭짓점을 끌고 귀퉁이를 모아 세 각의 합을 찾아요. 미션 5개!'},
 {id:'magic',type:'game',mode:'half',t:'마법진 · 세 각',d:'5차시 · 1~4인 게임',c:'#3f8ff0',icon:'magic',ch:'5차시',gm:'세 각을 모아 직선(180°)을 완성할 조각을 골라요! 친구와는 번갈아 해요.'},
 {id:'man6',type:'man',t:'사각형의 네 각',d:'6차시 · 개념 탐구',c:'#00b3c7',icon:'quad',ch:'6차시',msg:'사각형을 나누고 귀퉁이를 모아 네 각의 합을 찾아요. 미션 5개!'},
 {id:'magic2',view:'magic',mode:'full',type:'game',t:'마법진 · 네 각',d:'6차시 · 1~4인 게임',c:'#3f8ff0',icon:'magic',ch:'6차시',gm:'네 각을 모아 한 바퀴(360°)를 완성할 조각을 골라요!'},
 {id:'boss',type:'boss',t:'삐딱이 대장',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
''')
R('e_app.js','나는 ${n}! 큰 수 동굴로 가 보자!','나는 ${n}! 각도 왕국으로 가 보자!');R('e_app.js',"'만이 1만 개면 억이야!','오른쪽부터 4자리씩 끊어 읽기!'","'직각은 90°, 직선은 180°!','변이 길다고 큰 각이 아니야!'")
R('e_app.js','큰 수 대왕을 물리쳐요!','삐딱이 대장을 물리쳐요!')
R('e_app.js','큰 수 대왕을 물리치면 열려요.','삐딱이 대장을 물리치면 열려요.');R('e_app.js','큰 수 대왕을 먼저 물리쳐요','삐딱이 대장을 먼저 물리쳐요')
R('e_app.js',"game:'혼자 또는","game:s.gm||'혼자 또는")
R('e_app.js','DB.mapAt','DB.mapAt2',0);R('m_admin.js','DB.mapAt','DB.mapAt2')
S['e_app.js']=S['e_app.js'].replace("큰 수 박사","각도 박사")
cut('e_app.js',"  const TIP={",'\n',"  const TIP=new Proxy({},{get:(o,k)=>({'각의 크기 비교':'변의 길이 말고 <b>벌어진 정도</b>를 봐!','각도기 읽기':'<b>0에서 시작하는 눈금</b>을 따라 읽어!','예각·둔각':'<b>90°</b>보다 작은지 큰지 봐!','시계의 각':'3시와 9시가 <b>직각</b>이야!','각도의 합':'자연수처럼 더하고 <b>°</b>를 붙여!','각도의 차':'큰 각에서 작은 각을 빼!','직선 위의 각':'직선은 <b>180°</b>!','삼각형의 각':'세 각의 합은 <b>180°</b>!','사각형의 각':'네 각의 합은 <b>360°</b>!'})[k]||''});")
R('e_app.js',"${q.type==='크기 비교'?'자릿수와 높은 자리부터 비교해요.':`정답: ${esc(q.opts[q.ans])}`}","정답: ${esc(q.opts[q.ans])}<br><span style=\"font-size:14px\">${ok?'':wrongWhy(q,+b.dataset.c,false)}</span>")
# 배지
a=S['e_app.js'];i=a.index(" ['concept',");j=a.index(" ['boss',",i)
S['e_app.js']=a[:i]+''' ['concept','각도 탐구왕','개념 탐구 6곳을 모두 마쳤어요','각','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5','man6'].every(k=>r[k]>0)],
 ['fishm','하늘의 비행사','구름 활공을 깼어요','날','#55dcff',(p,r)=>r.glide>0],
 ['railm','명 기관사','각 열차에서 별 3개를 받았어요','역','#ffb35a',(p,r)=>r.rail>=3],
 ['gun','명사수','각도 대포에서 별 3개를 받았어요','포','#ff8a5a',(p,r)=>r.cannon>=3],
 ['perfect','칼 같은 각도','한 게임에서 정확히 맞힌 대포 3번','°','#ffd166',(p,r,s)=>s.perfect],
 ['mag3','직선의 마법사','세 각 마법진을 깼어요','180','#8fe3ff',(p,r)=>r.magic>0],
 ['mag4','한 바퀴 마법사','네 각 마법진을 깼어요','360','#b79bff',(p,r)=>r.magic2>0],
 ['dclear','시계탑 정복','빙글빙글 시계탑을 깼어요','탑','#7a52f0',(p,r)=>r.clock>0],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
'''+a[j:]
S['e_app.js']=S['e_app.js'].replace('대왕 격파','대장 격파')
R('e_app.js','큰 수 대왕을 물리쳤어요','삐딱이 대장을 물리쳤어요')
# 도구함 교체 (축하 창은 그대로 사용)
a=S['e_app.js'];i=a.index('  function celebrate(');j=a.index('  function passM()',i);cel=a[i:j]
i=a.index('/* ================= 개념 도구 + 탐구 미션');S['e_app.js']=a[:i]+rd(U+'tool.js').replace('  /*CELEBRATE*/\n',cel)
# 지도 아이콘
R('e_app.js',"    else if(type==='bell'){","""    else if(type==='ang'||type==='tri'||type==='quad'){const bar=(x,y,l,rz,cl)=>{const b=rb(l,.16,.2,.07,toon(cl),x,y,0,g);b.rotation.z=rz;};if(type==='ang'){bar(0,-.35,1.2,0,0xffffff);bar(-.2,.08,1.15,.95,0xffffff);const w=new T.Mesh(new T.TorusGeometry(.42,.07,8,16,.95),toon(0xffd23f));w.position.set(-.55,-.35,.05);g.add(w);}
      else{const P2=type==='tri'?[[-.6,-.45],[.6,-.45],[.05,.55]]:[[-.55,-.45],[.6,-.45],[.45,.4],[-.35,.5]];P2.forEach((q,k)=>{const n=P2[(k+1)%P2.length];bar((q[0]+n[0])/2,(q[1]+n[1])/2,Math.hypot(n[0]-q[0],n[1]-q[1])+.1,Math.atan2(n[1]-q[1],n[0]-q[0]),0xffffff);v.se(.26,.26,.26,toon([0xff7a9a,0x4fb0ff,0xffc040,0x6fd860][k]),q[0],q[1],.05,g,true,2);});}}
    else if(type==='cannon'){const c=new T.Group();c.rotation.z=-.8;c.position.y=.1;g.add(c);const m=new T.Mesh(new T.CylinderGeometry(.22,.3,1.1,16),toon(0x4a4f8f));m.position.y=.25;c.add(m);const q=new T.Mesh(new T.CylinderGeometry(.27,.27,.14,16),toon(0xffcf3a));q.position.y=.75;c.add(q);[-1,1].forEach(s=>{const w=new T.Mesh(new T.TorusGeometry(.32,.08,8,18),toon(0xb98450));w.position.set(0,-.2,s*.32);g.add(w);});}
    else if(type==='magic'){[[0,1.1,0xff7a9a],[1.1,2.1,0x4fb0ff],[2.1,3.14,0xffc040],[3.3,6.1,0x6fd860]].forEach(([a,b,cl])=>{const s=new T.Shape();s.moveTo(0,0);for(let k=0;k<=10;k++){const q=a+(b-a)*k/10;s.lineTo(Math.cos(q)*.62,Math.sin(q)*.62);}const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false}),toon(cl));g.add(m);});}
    else if(type==='glide'){const w=new T.Shape();w.moveTo(-1,-.1);w.lineTo(0,.55);w.lineTo(1,-.1);w.lineTo(0,.12);w.closePath();g.add(new T.Mesh(new T.ExtrudeGeometry(w,{depth:.14,bevelEnabled:false}),toon(0xff7a9a)));rb(.1,.6,.1,.03,toon(0x7a4a2a),0,-.15,.05,g);v.se(.3,.3,.3,toon(0xffe3cc),0,-.45,.05,g,true,2);}
    else if(type==='rail'){rb(.95,.5,.5,.1,toon(0xe8434f),-.05,0,0,g);rb(.42,.8,.52,.08,toon(0x2a3a8a),.42,.15,0,g);rb(.2,.35,.2,.06,toon(0x2a3a8a),-.38,.4,0,g);[-.35,.05,.42].forEach(x=>{const q=new T.Mesh(new T.CylinderGeometry(.18,.18,.6,14),toon(0xffcf3a));q.rotation.x=Math.PI/2;q.position.set(x,-.34,0);g.add(q);});}
    else if(type==='clock'){const q=new T.Mesh(new T.CylinderGeometry(.62,.62,.2,28),toon(0xffcf3a));q.rotation.x=Math.PI/2;g.add(q);const f=new T.Mesh(new T.CircleGeometry(.5,26),toon(0xffffff));f.position.z=.11;g.add(f);rb(.09,.38,.05,.02,toon(0xe0304f),0,.16,.14,g,false);const h=rb(.09,.3,.05,.02,toon(0x2f4fd0),.13,0,.14,g,false);h.rotation.z=Math.PI/2;}
    else if(type==='bell'){""")
R('e_app.js',"const s=v.villain('dark');s.scale","const s=v.villain('bbidak');s.scale")
R('e_app.js',"LASTP=players;PENDING={stage,","LASTP=players;QSET=stage.q||null;PENDING={stage,")
# ---- 경로·관리자 ----
R('i_route.js',"'tower','fish','bell','dungeon','snake','boss','endless'],GAMES={fish:Fish,bell:Bell,dungeon:Dungeon,snake:Snake,boss:Boss}","'glide','rail','clock','cannon','magic','boss','endless'],GAMES={glide:Glide,rail:Rail,clock:Clock,cannon:Cannon,magic:Magic,boss:Boss}")
R('i_route.js',"if(prev==='tower'&&v!=='tower')Tower.hide();","")
R('i_route.js',"else if(v==='tower')Tower.show();","")
R('i_route.js',"STAGES.find(s=>s.id===v)","STAGES.find(s=>(s.view||s.id)===v)")
R('e_app.js',"else if(s.type==='endless')location.hash='tower';","else if(s.type==='endless'){const pl=[{p:me(),idx:0,score:0}];LASTP=pl;QSET=null;PENDING={stage:s,players:pl,D:0,cpu:0};location.hash='clock';}")
R('e_app.js',"t:'무한의 탑',d:'보너스 · 끝없이 오르기'","t:'무한 시계탑',d:'보너스 · 끝없이 오르기'")
S['e_app.js']=re.sub(r"endless:`무한의 탑![^`]*`","endless:`무한 시계탑! 각도 계단을 이어 붙여 끝없이 올라가요. 오를수록 어려워지고 하트는 3개예요. 최고 ${(p.stats&&p.stats.towerBest)||0}층`",S['e_app.js'])
S['e_app.js']=S['e_app.js'].replace("boss:'친구와 힘을 모아 삐딱이 대장을 물리쳐요!'","boss:'친구와 힘을 모아 줄을 당겨요! 삐딱이 대장이 기울인 탑 3개를 90°로 세우면 이겨요.'").replace('무한의 탑','무한 시계탑')
S['n_title.js']=S['n_title.js'].replace('무한의 탑','무한 시계탑').replace('던전, 보스','구름 활공, 각 열차')
R('d_core.js',"v==='tower'?'tower':","v==='clock'?'tower':")
i=S['e_app.js'].index("화면을 ${n===2?");j=S['e_app.js'].index("</p>",i);S['e_app.js']=S['e_app.js'][:i]+"한 화면에서 번갈아 해요. 자기 차례가 되면 조작해요."+S['e_app.js'][j:]
R('b_screens.html','한 기기에서 화면을 나눠 조작','한 기기에서 번갈아 하기')
# 예전 기록 이어받기
S['i_route.js']=S['i_route.js'].replace("function boot(d){","function boot(d){Object.values(PR).forEach(r=>[['fish','glide'],['bell','rail'],['dungeon','clock']].forEach(([a,b])=>{if(r[a]&&!r[b])r[b]=r[a];}));",1)
R('i_route.js',"const prev=VIEW;VIEW=v;","const prev=VIEW;VIEW=v;if(!GAMES[v])QSET=null;")
R('m_admin.js',"'dungeon','snake','boss','intro'","'glide','rail','clock','cannon','magic','boss','intro'")
R('m_admin.js',"(v==='man'||v==='tool')?'low'","v==='man'?'low'");R('m_admin.js',"if(v==='man'||v==='tool'){bar","if(v==='man'){bar")
out=''.join(S[f] for f in 'a_head.html b_screens.html c_games.html j_man.html k_fish.html k_bell.html n_title.html'.split())+TG+S['d_core.js']+S['d5_gfx.js']+S['d7_orbit.js']+S['d6_spirit.js']+S['d8_icons.js']+S['l_guide.js']+S['l2_hero.js']+S['e_app.js']+rd(U+'man.js')+S['m_admin.js']+rd(U+'turn.js')+rd(U+'glide.js')+rd(U+'rail.js')+rd(U+'clock.js')+rd(U+'tug.js')+rd(U+'cannon.js')+rd(U+'magic.js')+rd(U+'intro.js')+S['n_title.js']+S['i_route.js']
def build():return out
