/*@LINES*/
const LINES=[
 {w:'bandi',t:'앵앵! 나는 사이렌 요정 <b>앵앵이</b>야. 하늘섬 원정의 네 번째 섬, <b>구름 소방서 섬</b>에 온 걸 환영해!'},
 {w:'bandi',t:'소방대원은 사다리를 놓고, 길을 찾고, 창문을 열어. 그때마다 꼭 필요한 게 바로 <b>4학년 2학기 4단원, 사각형</b>이야!'},
 {w:'dol',t:'나는 소화기 정령 <b>치익이</b>. 먼저 직선부터 살펴보자.<span class="road"><i>2차시</i><b>수직과 수선</b><i>3차시</i><b>평행과 평행선</b><i>4차시</i><b>평행선 사이의 거리</b></span>'},
 {w:'mong',t:'나는 물호스 정령 <b>쭈르</b>! 그다음은 이름 부자 사각형들이야.<span class="road"><i>5차시</i><b>사다리꼴</b><i>6차시</i><b>평행사변형</b><i>7차시</i><b>마름모</b><i>8차시</i><b>여러 가지 사각형</b></span>'},
 {w:'mong',t:'그런데 불꽃 장난꾸러기 <b>활활이</b>가 나타났어! 사다리는 비스듬히, 창틀은 삐뚤빼뚤 휘어 버렸지.'},
 {w:'dol',t:'비밀 하나! 두 벽이 평행할 때 <b>수직</b>으로 놓은 사다리가 가장 짧아.<span class="eg">이 길이가 바로 평행선 사이의 거리!</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고, <b>출동! 소방차</b>와 <b>변신 창문 구조대</b>, <b>옥상 사다리 대작전</b> 모험을 해 봐. 출동!'}];
/*@STAGES*/
const STAGES=[
 {id:'story',type:'story',t:'소방서 섬 이야기',d:'구름 소방서 섬',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'수직과 수선',d:'2차시 · 개념 탐구',c:'#e8563a',icon:'perp',ch:'2차시',msg:'직선을 돌려 딱 직각으로 만나게 해 봐요. 미션 5개!'},
 {id:'man2',type:'man',t:'평행과 평행선',d:'3차시 · 개념 탐구',c:'#2f9ae0',icon:'para',ch:'3차시',msg:'아무리 늘여도 만나지 않는 두 직선을 만들어요. 미션 5개!'},
 {id:'truck',type:'game',t:'출동! 소방차',d:'3차시 · 1~4인 게임',c:'#d8382e',icon:'trk',ch:'3차시',gm:'소방차를 직접 운전해요. 지도를 보고 노란 기찻길과 수직이거나 평행한 길로 꺾고, 물대포로 불을 꺼요!'},
 {id:'man3',type:'man',t:'평행선 사이의 거리',d:'4차시 · 개념 탐구',c:'#f0a800',icon:'para',ch:'4차시',msg:'두 건물 사이, 가장 짧은 사다리는 어디일까요? 미션 5개!'},
 {id:'man4',type:'man',t:'사다리꼴',d:'5차시 · 개념 탐구',c:'#3fae6a',icon:'quad',ch:'5차시',msg:'꼭짓점을 옮겨 평행한 변을 만들어요. 미션 5개!'},
 {id:'man5',type:'man',t:'평행사변형',d:'6차시 · 개념 탐구',c:'#00a0b8',icon:'quad',ch:'6차시',msg:'반 바퀴 돌리면 비밀이 보여요. 미션 5개!'},
 {id:'man6',type:'man',t:'마름모',d:'7차시 · 개념 탐구',c:'#7a52f0',icon:'dia',ch:'7차시',msg:'네 변의 길이가 모두 같은 사각형을 만들어요. 미션 5개!'},
 {id:'man7',type:'man',t:'여러 가지 사각형',d:'8차시 · 개념 탐구',c:'#e0457a',icon:'dia',ch:'8차시',msg:'이름이 다섯 개인 사각형도 있어요! 미션 5개!'},
 {id:'sash',type:'game',t:'변신 창문 구조대',d:'8차시 · 1~4인 게임',c:'#2f78c8',icon:'win4',ch:'8차시',gm:'창틀의 볼트를 끌어 주문한 사각형으로 바꿔요. 딱 맞으면 창문이 열리고 친구가 미끄럼틀로 탈출해요!'},
 {id:'boss',type:'boss',t:'활활이 물대포 대결',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
/*@ACH*/
 ['concept','사각형 탐구왕','개념 탐구 7곳을 모두 마쳤어요','□','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5','man6','man7'].every(k=>r[k]>0)],
 ['truckB','번개 소방대','출동! 소방차에서 별 3개를 받았어요','출','#ff9a5a',(p,r)=>r.truck>=3],
 ['sashE','초고층 구조대','무한 창문에서 25층까지 올라갔어요','25','#ffd166',(p,r,s)=>(s.sashBest||0)>=25],
 ['sashB','창문 장인','변신 창문 구조대에서 별 3개를 받았어요','창','#8fb4ff',(p,r)=>r.sash>=3],
 ['roofB','사다리 대장','옥상 사다리 대작전을 마쳤어요','H','#b9f28c',(p,r)=>r.roofs>0],
 ['perfect','칼 같은 솜씨','한 게임에서 한 번에 딱 맞게 3번','◎','#ffd166',(p,r,s)=>s.perfect],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
/*@ICONS*/
    else if(type==='perp'||type==='para'){if(type==='perp'){rb(1.5,.2,.3,.06,toon(0x3a4a9a),0,-.35,0,g);rb(.2,1.2,.3,.06,toon(0xe8563a),0,.2,.02,g);rb(.34,.07,.34,.02,toon(0xffd23f),.24,.06,.06,g,false);rb(.07,.36,.34,.02,toon(0xffd23f),.4,-.1,.06,g,false);}else [-.3,.3].forEach((y,i)=>{const m=rb(1.5,.2,.3,.06,toon(i?0xe8563a:0x3a4a9a),0,y,0,g);m.rotation.z=.25;});}
    else if(type==='trk'){const t=Stn.truck({T,v});t.scale.setScalar(.46);t.rotation.y=1.1;t.position.y=-.5;g.add(t);}
    else if(type==='quad'||type==='dia'||type==='win4'){const P=type==='quad'?[[-.75,-.45],[.45,-.45],[.75,.45],[-.45,.45]]:type==='dia'?[[0,-.72],[.8,0],[0,.72],[-.8,0]]:[[-.6,-.55],[.6,-.55],[.6,.55],[-.6,.55]],X={T,v};P.forEach((p,i)=>{const q=P[(i+1)%4],b=Stn.bar(X,.09,type==='win4'?0xffffff:[0xe8563a,0x3a8ae0][i%2],g);b.userData.to([p[0],p[1],0],[q[0],q[1],0]);v.props.ball(.17,toon(0xffd23f),p[0],p[1],.05,g);});if(type==='win4')rb(1.1,1,.08,.04,toon(0x9adcff),0,0,-.08,g,false);}
