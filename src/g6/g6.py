"""6학년 틀: 5학년 조립(g5.make) 결과에 우주 함대 격납고 · 메카 옷장 · 말투를 갈아 끼운다"""
import os,re,g5
D=os.path.dirname(os.path.abspath(__file__))+'/';_rd=g5.rd
raw=lambda p:open(p,encoding='utf-8').read()
def rd(p):
    s=_rd(p)
    if p.endswith('g5/hq.js'):
        room,wall,card,win=raw(D+'hangar.js').split('/*@CUT*/\n')
        def cut(a,b,new):
            nonlocal s
            assert s.count(a)==1,(a,s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
        cut('  function shelf(','  const HQ_CL=[];',room);cut('  function wall(LL){','  function board(pt){',wall);cut('  function cardTex(','  function layout(pt){',card)
        for a,b in [("rb(L.w+.7,L.h+.7,.26,.1,toon(0x7a4a2c),0,L.y,BZ-.05,st);","rb(L.w+.7,L.h+.7,.26,.1,toon(0xf0f4ff),0,L.y,BZ-.05,st);rb(L.w+.3,L.h+.3,.3,.06,v.emi(0x5fe8ff,0x5fe8ff,.7),0,L.y,BZ-.04,st,false);"),
            ("q.fillStyle='#d9a872';q.fillRect(0,0,512,512);for(let i=0;i<2600;i++){q.fillStyle=['#c8935a','#e8bd8a','#b98450','#dfb07c'][i%4];q.fillRect((i*137.5)%512,(i*i*7.3)%512,3+i%3,2+i%2);}","q.fillStyle='#0c1a4c';q.fillRect(0,0,512,512);q.strokeStyle='#3f7ae066';q.lineWidth=2;for(let i=0;i<8;i++){q.beginPath();q.moveTo(i*64,0);q.lineTo(i*64,512);q.moveTo(0,i*64);q.lineTo(512,i*64);q.stroke();}q.strokeStyle='#5fe8ff55';q.lineWidth=3;[90,170,240].forEach(r=>{q.beginPath();q.arc(256,256,r,0,6.3);q.stroke();});for(let i=0;i<90;i++){q.fillStyle=['#fff','#8ff0ff','#ffe9b8'][i%3];q.beginPath();q.arc((i*137.5)%512,(i*i*7.3)%512,1+i%3*.7,0,6.3);q.fill();}"),
            ("se(.3,.3,.3,toon(0xffc93a),a*(L.w/2+.17)","se(.3,.3,.3,v.emi(0xffc93a,0xffb020,.5),a*(L.w/2+.17)"),
            ("v.label('사건판','#2b2a63','#ffd23f',2.4)","v.label('항로 지도','#10235e','#8ff0ff',2.8)"),
            ("m.y-=.04+d*.035;","m.z+=.05;"),("v.toon(on?0xe8323f:0x8a5a3a)","on?v.emi(0x5fe8ff,0x5fe8ff,.9):v.toon(0x4a62b0)"),
            ("0x3a2540})","0x0a1236})"),("v.bas(0x3a2540)","v.bas(0x0a1236)"),("g.rotation.z=((i*37)%7-3)*.012;",""),("v.toon(on?0xe8323f:0x8a90ac)","on?v.emi(0xffc93a,0xffb020,.6):v.toon(0x6a78a8)"),
            ("q.strokeStyle='#e0243f';","q.strokeStyle='#ffd23f';"),("q.fillStyle='#e0243f';q.font='68px Jua'","q.fillStyle='#ffd23f';q.font='68px Jua'"),("q.fillText('해결',0,4)","q.fillText('성공',0,4)"),
            ("sc.background=new T.Color(0x14123a);sc.fog=new T.Fog(0x2a2050,30,90);","sc.background=new T.Color(0x070d2c);sc.fog=new T.Fog(0x142458,30,90);"),("lp.color.set(0xffc880)","lp.color.set(0x9fdcff)"),
            ("['cloth','옷'],","['gear','장비'],['cloth','옷'],"),("SH={o:OUT5,","SH={...Object.fromEntries(GR6.map(s=>[s.q,s.o])),o:OUT5,"),("const FRM={","const FRM={he:'head',ar:'body',lg:'body',sh:'mid',wp:'mid',bk:'rear',"),("else l[q]=x;if(q==='k')","else wear6(l,q,x);if(q==='k')"),("    l[q]=x;if(q==='hu')","    wear6(l,q,x);if(q==='hu')"),
            ("cloth:()=>`","gear:gearHTML,cloth:()=>`"),("  const applied=()=>",'''  let gs='he';const gearHTML=()=>{const L=me().look5,s=GR6.find(o=>o.q===gs),n=GR6.filter(o=>L[o.q]!=='none').length;return `<div class="gs6">${GR6.map(o=>`<button data-gs="${o.q}" class="${L[o.q]!=='none'?'on':''}" aria-pressed="${o.q===gs}">${GI6[o.q]}<b>${o.n}</b></button>`).join('')}</div><p class="gn6">장착한 장비 <b>${n}/6</b> <span>임무를 하나씩 마치면 새 장비를 받아요!</span></p>${chip(gs,s.o,L[gs])}`;};\n  const applied=()=>'''),
            ("`<span class=\"pr\">${STAR(14)}${o.p}</span>`","(Gear6.from(q,id)?`<span class=\"pr gt\">「${Gear6.from(q,id).t}」 완료</span>`:`<span class=\"pr\">${STAR(14)}${o.p}</span>`)"),
            ("{const b=e.target.closest('[data-q]');if(!b)return;const p=me(),q=b.dataset.q,l=p.look5;","{const z=e.target.closest('[data-gs]');if(z){gs=z.dataset.gs;Lobby.focus(gs==='he'?'hat':gs==='bk'?'acc':'gear');draw();return;}const b=e.target.closest('[data-q]');if(!b)return;const p=me(),q=b.dataset.q,l=p.look5;"),
            ("if(!own(q,it)){if(p.stars<it.p)","if(!own(q,it)){const fr=Gear6.from(q,x);if(fr){toastAll(`「${fr.t}」를 마치면 받아요!`);beep(200,.15,'sawtooth',.05);return;}if(p.stars<it.p)"),
            ("L.mask=ri(0,3)?'none':ow('mask',MK5);","L.mask=ri(0,3)?'none':ow('mask',MK5);GR6.forEach(s=>wear6(L,s.q,ow(s.q,s.o)));"),
            ("acc:[2.3,1.7],","acc:[2.3,1.7],gear:[1.95,2.5],"),
            ("q.fillStyle=on?'#ffc21a':'#1b1d4018';q.fill();q.lineWidth=2.5;q.strokeStyle=on?'#9c6a00':'#1b1d4044'","q.fillStyle=on?'#ffd23f':'#ffffff1c';q.fill();q.lineWidth=2.5;q.strokeStyle=on?'#fff3b8':'#ffffff66'")]:
            assert a in s,a;s=s.replace(a,b)
        # 5학년의 사건판 대신 우주가 보이는 큰 창
        cut('  function board(pt){','  let stT=null;',win)
    if p.endswith('g5/board.js'):s=raw(D+'starmap.js')
    if p.endswith('g5/style.css'):s+=raw(D+'style.css')
    if p.endswith('g5/adapt.js'):
        # 옷장과 등장인물은 norm5 보다 먼저 바뀌어 있어야 한다
        a='function G5(V,T){';assert s.count(a)==1;s=s.replace(a,raw(D+'cast.js')+a);s=s.replace('function norm5(','/*N6*/function norm5(')
        for a,b in [("pk(OUT5,l.o,'trench')","pk(OUT5,l.o,'suit')"),("o==='trench'?'fedora':'none'","'none'"),("o:l.o||'trench'","o:l.o||'suit'"),("look:look||{}}),c)","look:look||c.look||{}}),c)"),("V.bot=(k='det')","V.bot=(k='nav')"),
            ("f:pk(FC5,l.f,'calm')};}","f:pk(FC5,l.f,'calm'),...Object.fromEntries(GR6.map(s=>[s.q,pk(s.o,l[s.q],'none')]))};}"),("'mask','f'].map(q=>l[q])","'mask','f','he','ar','lg','sh','wp','bk'].map(q=>l[q])"),("mask:L.mask,color:L.color}","mask:L.mask,color:L.color,gear:gear6(L)}"),("return mk(L,{hair","return mk({...L,hands:[L.sh!=='none'?'fist':'rest',L.wp!=='none'?'grip':'rest']},{hair")]:
            assert s.count(a)==1,a;s=s.replace(a,b)
    if p.endswith('g5/story_a.js') and CUR['key']!='6-1-1':s+=raw(D+'scene6.js')
    if p.endswith('g5/game5.css') and CUR['key']!='6-1-1':
        G=[g[0] for g in CUR['games'] if g[0]!='boss' and g[0] not in CUR.get('low',())];j=lambda q:','.join('#'+g+' '+q for g in G)
        s+=raw(D+'game6.css').replace('@ASKN@',j('.tgask:not([hidden])')).replace('@ASK@',j('.tgask')).replace('@TST@',j('.tgtoast'))
    if p.endswith('g5/kit5.js'):s+='\n'+raw(D+'kit6.js')
    return s
CUR={}
WORD=[('괴도가 남긴 사건! 무슨 일이 생겼는지 들어 봐요.','비상 신호가 왔어요! 무슨 일이 생겼는지 들어 봐요.'),('증거를 모으면 사건이 풀려!','별 조각을 모으면 길이 열려!'),('증거가 더 필요해요! 게임','별 조각이 더 필요해요! 게임'),('개에서 증거를 모두 모으면 출동해요','개에서 별 조각을 모두 모으면 출격해요'),('증거 획득!','별 조각 획득!'),('괴도를 잡으면 열려요','해적왕을 이기면 열려요'),
 ('날카로운 추리야!','완벽한 조종이야!'),('단서를 다시 보자!','계기판을 다시 보자!'),('자, 이번 단서!','자, 다음 신호!'),('같이 추리해 보자!','같이 계산해 보자!'),('사건 해결!','임무 성공!'),('괴도 체포!','해적왕 격파!'),('모든 사건을 해결했어요!','모든 임무를 마쳤어요!'),('사건을 접수했어요','출동 명령을 받았어요'),('사건 접수부터 해요','출동 명령부터 들어요'),
 ('사건 접수','출동 명령'),('수사 계속','항해 계속'),('사건판으로','항로 지도로'),('사건판이','항로 지도가'),('사건판','항로 지도'),('탐정 본부','격납고'),('본부','격납고'),('이어서 시작','이어서 출항'),('수사 시작','출항'),('함께하는 수사','함께하는 항해'),('누가 수사할까요','누가 출격할까요'),('단원 수사','단원 항해'),('개념 파일','개념 훈련'),('사건 카드','임무 카드'),('나는 탐정 ','나는 '),('새 탐정','새 대원'),('탐정이 한 명은','대원이 한 명은'),('탐정단 단장','함대 함장'),('탐정','대원'),('사건','임무'),('증거','별 조각'),('수사','항해')]
def make(H,c):
    key=c['key'];g5.rd=rd;CUR.clear();CUR.update(c)
    try:h=g5.make(H,c)
    finally:g5.rd=_rd
    def R(a,b,k=1):
        nonlocal h
        q=h.count(a);assert q==k or(k==0 and q>0),(a[:100],q);h=h.replace(a,b)
    # 6학년 캐릭터는 따로 저장한다
    h=h.replace('look5','look6');R("'5'+q+x","'6'+q+x",0)
    # 임무를 마치면 장비를 받아 바로 장착한다
    R("p.ach=p.ach||{};const r=PR[pid]||{},s=p.stats||{};A.forEach","p.ach=p.ach||{};const r=PR[pid]||{},s=p.stats||{};{const n=Gear6.grant(p,r);n.forEach(([g,t])=>q.push([['gear',t,'','','',0,g.q],p,pids.length>1]));if(n.length)Lobby.rebuild();}A.forEach")
    R("d.innerHTML=`${medal(a,true,54)}<div>","d.innerHTML=a[0]==='gear'?`<i class=\"gi6\">${GI6[a[6]]}</i><div><small>새 장비 획득!${multi?' · '+esc(p.name):''}</small><b>${a[1]}</b><span>장착 완료! 꾸미기에서 바꿔요</span></div>`:`${medal(a,true,54)}<div>")
    R("p.owned=['none','explorer','beanie'];","p.owned=['none','explorer','beanie'];GR6.forEach(s=>p.look6[s.q]='none');")
    R("$('goAch').onclick=","DB.list.forEach(p=>Gear6.grant(p,PR[p.id]));save();\n$('goAch').onclick=")
    R("x.fillText('5',128,144)","x.fillText('6',128,144)")
    R('<span style="--i:3">탐</span><span style="--i:4">정</span><span style="--i:5">단</span>','<span style="--i:3">우</span><span style="--i:4">주</span><span style="--i:5">함</span><span style="--i:6">대</span>')
    h=re.sub(r"const GNAME=\{[^\n]*\n","const GNAME={tori:'미르',mau:'마우',hoya:'마루',bot:'오비',grim:'해적왕 네로'};\n",h,1);h=re.sub(r"const GTAG=\{[^\n]*\n","const GTAG={tori:'함장',mau:'해커',hoya:'조종사',bot:'항해 로봇',grim:'우주 해적'};\n",h,1)
    h=re.sub(r"const RANK=\[\[0,.*?\]\];","const RANK=[[0,'훈련생'],[10,'새내기 조종사'],[25,'정식 조종사'],[45,'에이스 조종사'],[70,'함장'],[100,'전설의 함장']];",h,1)
    h=h.replace('십이지 탐정단','십이지 우주 함대')
    for a,b in WORD:h=h.replace(a,b)
    h=re.sub(r"Gfx\.ENV\.hq=\{[^\n]*?reach:15\};","Gfx.ENV.hq={top:0x050a2a,mid:0x24469a,bot:0x0a1440,disc:0,discD:[.42,.34,-1],stars:1.3,cloud:0,hemi:[0xf0f8ff,0x4a5c98,.8],sunC:0xf4f0ff,sunI:.62,sun:[-5,12,9],fog:[0x142458,30,96],reach:15};",h,1)
    h=re.sub(r"    lobby:\{bpm:112[^\n]*\n","    lobby:{bpm:104,ch:[[50,57,62],[46,53,58],[53,60,65],[48,55,60]],drum:{k:[0,8],s:[4,12],h:[2,6,10,14]},bass:[0,4,6,8,12,14],arp:[0,2,4,6,8,10,12,14],arpW:'triangle',arpO:12},\n",h,1)
    h=re.sub(r"    game:\{bpm:126[^\n]*\n","    game:{bpm:138,ch:[[50,57,62],[53,60,65],[48,55,60],[55,59,62]],drum:{k:[0,4,8,12],s:[4,12],h:[2,6,10,14]},bass:[0,2,4,6,8,10,12,14],arp:[0,3,6,8,11,14],arpW:'square',arpO:12,lead:1},\n",h,1)
    if key[2]=='2':h=re.sub(r'\blook6\b','look62',h)
    left=sorted(set(re.findall(r'[^\'"`<>{}\n]{0,14}(?:탐정|괴도|탐험대|체포|추리)[^\'"`<>{}\n]{0,14}',re.sub(r'/\*.*?\*/','',h,flags=re.S))))
    if left:print('남은 말:',left[:40])
    return h
