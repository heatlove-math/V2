"""3학년 틀: 5학년 조립(g5.make) 결과에 도깨비 마을 · 도깨비 옷장 · 말투를 갈아 끼운다"""
import os,re,g5
D=os.path.dirname(os.path.abspath(__file__))+'/';_rd=g5.rd
raw=lambda p:open(p,encoding='utf-8').read()
G=D+'../grade3/'
KEY='3-1-1'
def rd(p):
    if p.endswith('grade56/hero5.js'):return '\n'.join('\n'.join(l for l in raw(G+f+'.js').split('\n') if not l.startswith('Gfx.ENV.dok')) for f in ('dokitem','dokitem2','dokact','dok','dokset'))+'\n'
    if p.endswith('g5/adapt.js'):return raw(D+'adapt3.js')
    s=_rd(p)
    def X(L):
        nonlocal s
        for a,b in L:
            assert a in s,a[:90];s=s.replace(a,b)
    if p.endswith('g5/hq.js'):
        room,wall,roof=raw(D+'yard.js').split('/*@CUT*/\n')
        def cut(a,b,new):
            nonlocal s
            assert s.count(a)==1,(a,s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
        cut('  function shelf(','  const HQ_CL=[];',room);cut('  function wall(LL){','  function board(pt){',wall+roof)
        s=s[:s.index('/* ================= 꾸미기 =')]+raw(D+'maker3.js')
        X([("rb(L.w+.7,L.h+.7,.26,.1,toon(0x7a4a2c),0,L.y,BZ-.05,st);","rb(L.w+.7,L.h+.7,.26,.1,toon(0x8a3a30),0,L.y,BZ-.05,st);roof3(st);"),
           ("q.fillStyle='#d9a872';q.fillRect(0,0,512,512);for(let i=0;i<2600;i++){q.fillStyle=['#c8935a','#e8bd8a','#b98450','#dfb07c'][i%4];q.fillRect((i*137.5)%512,(i*i*7.3)%512,3+i%3,2+i%2);}","q.fillStyle='#f4e6c8';q.fillRect(0,0,512,512);for(let i=0;i<420;i++){q.strokeStyle=['#e0cda4','#fff6e0','#d8c090'][i%3];q.lineWidth=1.5;const x=(i*137.5)%512,y=(i*i*7.3)%512;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+9,y+((i%5)-2)*4,x+22,y+((i%7)-3)*2);q.stroke();}"),
           ("sg.position.set(0,L.y+L.h/2+.62,BZ+.2)","sg.position.set(0,L.y+L.h/2+.66,BZ+.5)"),
           ("sc.background=new T.Color(0x14123a);sc.fog=new T.Fog(0x2a2050,30,90);","sc.background=new T.Color(TERM2?0x1a78b0:0x16103e);sc.fog=new T.Fog(TERM2?0x2f9ac8:0x4a3590,TERM2?28:34,TERM2?86:100);"),
           ("bot=v.guide('bot');bot.scale.setScalar(.62);","bot=v.guide('bot');bot.scale.setScalar(.62);"),
           ("ch=v.character(me().look5);chKey=k;ch.userData.idle='stand';","ch=batFx(fx,v.character(me().look5));chKey=k;"),
           ("const FR={full:[1.95,2.35],body:[1.95,2.35],face:[3.02,.95],hair:[3.12,1.3],hat:[3.2,1.35],glass:[3.02,.95],acc:[2.3,1.7],mask:[3.02,.95],pet:[2.5,1.9],cloth:[1.8,2.2]};","const FR={full:[2.1,2.45],k:[2.2,2.5],horn:[3.3,1.6],hat:[3.3,1.75],mask:[2.85,1.5],cloth:[1.55,1.7],pk:[1.05,1.5],shoes:[.7,1.25],back:[2.2,2.5],bat:[2.2,2.5],col:[2.0,2.3]};"),
           ("const g=focus==='acc'?.5:-.18;","const g=focus==='back'?2.5:-.1;"),
           ("const A=['wave','jump','fist','clap','dance','ponder'];act=A[ri(0,A.length-1)];actT=act==='jump'?1.6:2.1;HQ.ch.userData.an='';","const A=['slam','drum','spin','leap','mega','twirl','toss','wave','dance'];act=A[ri(0,A.length-1)];actT=DokAct.KF[act]?DokAct.KF[act].t+.4:2.1;HQ.ch.userData.an='';if(DokAct.KF[act])Bat3.go(HQ.ch,act);"),
           ("jump(n='fist'){act=n;actT=1.3;if(HQ.ch){","jump(n='jump'){act=n;actT=1.3;if(HQ.ch&&DokAct.KF[n]){Bat3.go(HQ.ch,n);actT=1.7;}if(HQ.ch){"),
           ("focus==='cloth'||focus==='acc'?2:3.2","focus==='cloth'||focus==='pk'?2:3.2"),
           ("HQ.fx.update(dt);const g=goal();","HQ.fx.update(dt);const g=goal();"),
           ("0x3a2540","0x5a2a28"),("m.y-=.04+d*.035;","m.y-=.08+d*.05;"),
           ("q.fillText('해결',0,4)","q.fillText('뚝딱',0,4)")])
        s=s.replace("r.render(HQ.sc,cam);}\n  const SAYS","HQ.fx.dok&&HQ.fx.dok.shake(cam);r.render(HQ.sc,cam);}\n  const SAYS")
    if p.endswith('g5/guide.js'):
        X([("if(frame==='full'){cam.position.set(0,b?2.5:2.2,b?5.2:6.6);cam.lookAt(0,b?2.4:2.28,0);}else{cam.position.set(0,b?2.5:3.1,b?4.0:4.7);cam.lookAt(0,b?2.4:2.86,0);}","if(frame==='full'){cam.position.set(0,b?2.5:2.5,b?5.4:9.4);cam.lookAt(0,b?2.35:2.25,0);}else{cam.position.set(0,b?2.5:3.0,b?4.6:6.6);cam.lookAt(0,b?2.35:2.85,0);}"),
           ("if(cur.userData.h5)cur.userData.J.head.rotation.x+=","if(cur.userData.h5)cur.userData.head.rotation.x+="),
           ("cam.position.set(0,2.6,10.8);cam.lookAt(0,2.42,0);","cam.position.set(0,2.7,11.6);cam.lookAt(0,2.3,0);"),
           ("const WIN3=['jump','cheer','dance','fist','wave'],WIN=['jump','clap','wave','fist']","const WIN3=['fist','jump','dance','cheer','wave'],WIN=['fist','jump','wave','clap']")])
    if p.endswith('g5/style.css'):s+=raw(D+'style.css')
    if p.endswith('g5/kit5.js'):s+='\n'+raw(D+'kit3.js')+('\n'+raw(D+'kit32.js') if KEY[2]=='2' else '')
    return s
WORD=[('괴도가 남긴 사건! 무슨 일이 생겼는지 들어 봐요.','마을에 큰일이 났어요! 무슨 일인지 들어 봐요.'),('증거를 모으면 사건이 풀려!','구슬을 모으면 길이 열려!'),('증거가 더 필요해요! 게임','도깨비 구슬이 더 필요해요! 게임'),('개에서 증거를 모두 모으면 출동해요','개에서 구슬을 모두 모으면 갈 수 있어요'),('증거 획득!','도깨비 구슬!'),('괴도를 잡으면 열려요','어둑시니를 이기면 열려요'),
 ('날카로운 추리야!','도깨비도 놀라겠어!'),('단서를 다시 보자!','천천히 다시 보자!'),('자, 이번 단서!','자, 다음 문제!'),('같이 추리해 보자!','같이 풀어 보자!'),('사건 해결!','뚝딱 해결!'),('괴도 체포!','어둑시니 격파!'),('모든 사건을 해결했어요!','마을 일을 모두 해냈어요!'),('사건을 접수했어요','이야기를 들었어요'),('사건 접수부터 해요','마을 이야기부터 들어요'),
 ('사건 접수','마을 이야기'),('수사 계속','이어서 하기'),('사건판으로','마을 지도로'),('사건판이','마을 지도가'),('사건판','마을 지도'),('탐정 본부','마을 마당'),('본부로','마당으로'),('본부','마당'),('이어서 시작','이어서 출발'),('수사 시작','출발'),('함께하는 수사','함께 놀기'),('누가 수사할까요','누가 할까요'),('단원 수사','단원 놀이'),('개념 파일','개념 익히기'),('사건 카드','마을 카드'),('나는 탐정 ','나는 '),('새 탐정','새 도깨비'),('탐정이 한 명은','도깨비가 한 명은'),('탐정단 단장','뚝딱 반장'),('탐정단','도깨비'),('탐정','도깨비'),('사건','마을 일'),('증거','구슬'),('수사','놀이'),('출동!','가자!')]
def make(H,c):
    global KEY
    KEY=key=c['key'];g5.rd=rd
    try:h=g5.make(H,c)
    finally:g5.rd=_rd
    def R(a,b,k=1):
        nonlocal h
        q=h.count(a);assert q==k or(k==0 and q>0),(a[:100],q);h=h.replace(a,b)
    h=h.replace('look52','look32').replace('look5','look3')
    h=h.replace("x.fillText('5',128,144)","x.fillText('3',128,144)")
    R('<span style="--i:3">탐</span><span style="--i:4">정</span><span style="--i:5">단</span>','<span style="--i:3">도</span><span style="--i:4">깨</span><span style="--i:5">비</span>')
    h=re.sub(r"const GNAME=\{[^\n]*\n","const GNAME={tori:'토리',mau:'마우',hoya:'호야',bot:'초롱이',grim:'어둑시니'};\n",h,1);h=re.sub(r"const GTAG=\{[^\n]*\n","const GTAG={tori:'뚝딱 반장',mau:'엽전 계산꾼',hoya:'씨름 장사',bot:'청사초롱 정령',grim:'어둠 도깨비'};\n",h,1)
    h=re.sub(r"const RANK=\[\[0,.*?\]\];","const RANK=[[0,'꼬마 견습생'],[10,'새싹 도깨비'],[25,'뚝딱 도깨비'],[45,'재주꾼 도깨비'],[70,'방망이 달인'],[100,'전설의 도깨비']];",h,1)
    for a,b in WORD:h=h.replace(a,b)
    if key[2]=='2':
        for a,b in (('마을 지도','용궁 지도'),('마을 마당','용궁 마당'),('마을 이야기','용궁 이야기'),('마을에 큰일','용궁에 큰일'),('마을 일을','용궁 일을')):h=h.replace(a,b)
    h=re.sub(r"Gfx\.ENV\.hq=\{[^\n]*?reach:15\};","Gfx.ENV.hq={top:0x16103e,mid:0x4a3590,bot:0xd8688a,disc:0xfff0c0,discD:[-.36,.42,-1],stars:1.3,cloud:.35,hemi:[0xf4ecff,0x6a4a90,.88],sunC:0xfff0d8,sunI:.62,sun:[-5,12,9],fog:[0x4a3590,34,100],reach:15};",h,1)
    if key[2]=='2':h=re.sub(r"Gfx\.ENV\.hq=\{[^\n]*?reach:15\};","Gfx.ENV.hq={top:0x0a3f8a,mid:0x2a9ac8,bot:0xa8f0dc,disc:0,stars:0,cloud:0,hemi:[0xf4ffff,0x4a90b0,.94],sunC:0xfff8e0,sunI:.6,sun:[-5,12,9],fog:[0x2f9ac8,28,86],reach:15};",h,1)
    # 음악: 자진모리장단에 다섯 음 가락
    h=re.sub(r"    lobby:\{bpm:112[^\n]*\n","    lobby:{bpm:104,ch:[[57,62,64],[55,60,62],[57,62,64],[52,57,60]],drum:{k:[0,6,8,14],s:[4,12],h:[2,6,10,12,14]},bass:[0,6,8,14],arp:[0,3,4,6,8,11,12,14],arpW:'triangle',arpO:12},\n",h,1)
    h=re.sub(r"    game:\{bpm:126[^\n]*\n","    game:{bpm:132,ch:[[57,62,64],[60,64,67],[55,60,62],[57,60,64]],drum:{k:[0,3,8,11],s:[4,12],h:[0,2,6,8,10,14]},bass:[0,3,6,8,11,14],arp:[0,2,3,6,8,10,11,14],arpW:'square',arpO:12,lead:1},\n",h,1)
    left=sorted(set(re.findall(r'[^\'"`<>{}\n]{0,14}(?:탐정|괴도|탐험대|체포|추리)[^\'"`<>{}\n]{0,14}',re.sub(r'/\*.*?\*/','',h,flags=re.S))))
    if left:print('남은 말:',left[:40])
    return h
