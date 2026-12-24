/*@LINES*/
const LINES=[
 {w:'bandi',t:'어서 와! 나는 고깔 요정 <b>꼬깔</b>이야. 하늘섬 원정의 두 번째 섬은 반짝반짝 <b>하늘 서커스 섬</b>!'},
 {w:'bandi',t:'여기는 천막도, 깃발도, 그물도 모두 세모야. <b>4학년 2학기 2단원, 삼각형</b>을 배우면 서커스 단원이 될 수 있어!'},
 {w:'dol',t:'나는 방울 정령 <b>방울</b>! 먼저 <b>변의 길이</b>로 나눠 볼까?<span class="road"><i>2차시</i><b>이등변삼각형과 정삼각형</b><i>3차시</i><b>이등변삼각형의 성질</b><i>4차시</i><b>정삼각형의 성질</b></span>'},
 {w:'mong',t:'나는 나팔 정령 <b>나팔이</b>! 다음은 <b>각의 크기</b>야. 빰빠밤!<span class="road"><i>5차시</i><b>예각삼각형과 둔각삼각형</b><i>6차시</i><b>두 가지 기준으로 분류하기</b></span>'},
 {w:'mong',t:'그런데 큰일이야! <b>찌글이</b>가 삼각형을 모두 찌그러뜨려서 천막이 와르르 무너졌어. 오늘 밤 공연은 어떡하지?'},
 {w:'dol',t:'비밀 하나! 네모 틀은 밀면 찌그러지지만 <b>세모 틀은 끄떡없어</b>. 그래서 다리도, 철탑도 삼각형으로 만들어.<span class="eg">이등변삼각형은 두 각이 같고, 정삼각형은 모두 60°!</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고, <b>삼각 그물 구조대</b>와 <b>인간 대포 곡예단</b>, <b>불꽃 고리 대행진</b>, <b>트램펄린 배달</b> 모험을 해 봐. 막을 올려라!'}];
/*@STAGES*/
const STAGES=[
 {id:'story',type:'story',t:'서커스 섬 이야기',d:'하늘 서커스 섬',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'이등변삼각형과 정삼각형',d:'2차시 · 개념 탐구',c:'#ff6f8a',icon:'tri',ch:'2차시',msg:'세 변을 재어 봐요. 길이가 같은 변이 있나요? 미션 5개!'},
 {id:'man2',type:'man',t:'이등변삼각형의 성질',d:'3차시 · 개념 탐구',c:'#2fb2ee',icon:'tri',ch:'3차시',msg:'반으로 접으면 비밀이 보여요. 두 각은 어떨까요? 미션 5개!'},
 {id:'man3',type:'man',t:'정삼각형의 성질',d:'4차시 · 개념 탐구',c:'#f0a800',icon:'tri',ch:'4차시',msg:'빙글빙글 돌려도 똑같은 정삼각형! 한 각은 몇 도일까요? 미션 5개!'},
 {id:'tent',type:'game',t:'인간 대포 곡예단',d:'4차시 · 1~4인 게임',c:'#d8437a',icon:'tentt',ch:'4차시',gm:'대포와 착지대의 각을 맞춰 발사! 이등변삼각형 길을 따라 날아 불고리를 통과해요.'},
 {id:'man4',type:'man',t:'예각삼각형과 둔각삼각형',d:'5차시 · 개념 탐구',c:'#3fc46a',icon:'tri',ch:'5차시',msg:'꼭짓점을 끌면 삼각형의 이름이 바뀌어요. 미션 5개!'},
 {id:'man5',type:'man',t:'두 가지 기준으로 분류하기',d:'6차시 · 개념 탐구',c:'#7a52f0',icon:'tri',ch:'6차시',msg:'변으로 한 번, 각으로 한 번! 이름이 두 개인 삼각형. 미션 5개!'},
 {id:'ringer',type:'game',t:'불꽃 고리 대행진',d:'6차시 · 1~4인 게임',c:'#ff7a2a',icon:'ringic',ch:'6차시',gm:'사자, 외발자전거, 큰 공을 타고 달려요! 부른 삼각형 고리만 점프로 통과하고, 나머지는 밑으로 지나가요.'},
 {id:'net',type:'game',t:'삼각 그물 구조대',d:'6차시 · 1~4인 게임',c:'#4f7ae8',icon:'net',ch:'6차시',gm:'떨어지는 친구들을 구해요! 말뚝 세 개를 골라 알맞은 삼각형 그물을 펼쳐요.'},
 {id:'boss',type:'boss',t:'찌글이 대결',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
/*@ACH*/
 ['concept','삼각형 탐구왕','개념 탐구 5곳을 모두 마쳤어요','△','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5'].every(k=>r[k]>0)],
 ['netB','그물 구조대장','삼각 그물 구조대에서 별 3개를 받았어요','망','#8fb4ff',(p,r)=>r.net>=3],
 ['netE','끝없는 구조','무한 그물에서 25번 구했어요','25','#ffd166',(p,r,s)=>(s.netBest||0)>=25],
 ['ringB','불꽃 고리 스타','불꽃 고리 대행진에서 별 3개를 받았어요','불','#ffb35a',(p,r)=>r.ringer>=3],
 ['tentB','인간 대포 스타','인간 대포 곡예단에서 별 3개를 받았어요','막','#ff9ab8',(p,r)=>r.tent>=3],
 ['hopB','배달 곡예사','트램펄린 배달을 마쳤어요','통','#8fe3ff',(p,r)=>r.hopper>0],
 ['perfect','칼 같은 솜씨','한 게임에서 한 번에 딱 맞게 3번','◎','#ffd166',(p,r,s)=>s.perfect],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
/*@ICONS*/
    else if(type==='tri'){[[0xff8fa8,-.32,-.1,0],[0x6fc0ff,.36,-.16,.25]].forEach(([c,x,y,z])=>{const m=new T.Mesh(Show.triG(T,[[-.62,-.5],[.62,-.5],[0,.7]],.2),toon(c));m.position.set(x,y,z);const e=new T.Mesh(m.geometry,v.OL);e.scale.set(1.06,1.06,1.1);m.add(e);g.add(m);});}
    else if(type==='ringic'){const P=[[-.8,-.55],[.8,-.55],[0,.8]];g.add(new T.Mesh(Show.triG(T,P.map(p=>[p[0]*.8,p[1]*.8+.02]),.06),toon(0xfff2d0)));P.forEach((a,i)=>{const b=P[(i+1)%3],m=rb(Math.hypot(b[0]-a[0],b[1]-a[1]),.16,.2,.05,toon(0xff5a7a),(a[0]+b[0])/2,(a[1]+b[1])/2,.05,g);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<3;k++){const e=(k+.5)/3,f=new T.Mesh(new T.ConeGeometry(.13,.4,7),toon(k%2?0xffd23f:0xff7a1a));f.position.set(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e+.2,.16);g.add(f);}});}
    else if(type==='tentt'){Show.tent({T,v},g,0,0,.26,0xe8455f,0xfff0dc,-.72);}
    else if(type==='net'){const m=new T.Mesh(Show.triG(T,[[-.85,-.55],[.85,-.55],[0,.8]],.08),toon(0xffffff));g.add(m);for(let i=1;i<5;i++){rb(1.7-i*.33,.05,.05,.01,toon(0x4f7ae8),0,-.55+i*.24,.14,g,false);}[[-.85,-.55],[.85,-.55],[0,.8]].forEach(([x,y])=>v.props.ball(.17,toon(0xffd23f),x,y,.1,g));}
