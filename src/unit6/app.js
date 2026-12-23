/*@LINES*/
const LINES=[
 {w:'bandi',t:'어서 와! 나는 나뭇잎 요정 <b>잎새</b>야. 여기는 모든 것에 질서가 있는 <b>규칙 숲</b>! 꽃도, 돌도, 버섯도 규칙대로 자라.'},
 {w:'bandi',t:'이번 탐험지는 <b>4학년 1학기 6단원, 규칙 찾기</b>야. 4학년 1학기의 <b>마지막 단원</b>이지!'},
 {w:'dol',t:'나는 버섯 정령 <b>버미</b>. 규칙을 알면 다음에 올 것도 알 수 있어.<span class="road"><i>1차시</i><b>수의 배열</b><i>2차시</i><b>모양의 배열</b></span>'},
 {w:'mong',t:'나는 도토리 정령 <b>도토</b>! 도토리를 규칙대로 모아.<span class="road"><i>3차시</i><b>덧셈식과 뺄셈식</b><i>4차시</i><b>곱셈식과 나눗셈식</b><i>5차시</i><b>등호가 있는 식</b></span>'},
 {w:'mong',t:'그런데 큰일이야! <b>엉클이</b>가 덩굴로 숲의 규칙을 몽땅 엉클어 놓았어. 마지막 <b>단원 마무리</b>에서 어머니 나무를 지키자!'},
 {w:'dol',t:'비밀 하나! 규칙은 <b>모든 곳에서 똑같이</b> 맞아야 진짜 규칙이야.<span class="eg">3 → 8 → 13 → 18, 언제나 5씩!</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고 <b>게임</b>으로 겨뤄. <b>숫자 징검다리</b>, <b>도토리 쌓기</b>, <b>등호 시소</b>가 기다려. 자, 출발!'}];
/*@STAGES*/
const STAGES=[
 {id:'story',type:'story',t:'탐험대 이야기',d:'규칙 숲 입구',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'수의 배열',d:'1차시 · 개념 탐구',c:'#3fc46a',icon:'nums',ch:'1차시',msg:'수가 얼마씩, 몇 배씩 바뀌는지 찾아요. 미션 5개!'},
 {id:'stone',type:'game',t:'숫자 징검다리',d:'1차시 · 1~4인 게임',c:'#1f9ad0',icon:'stone',ch:'1차시',gm:'규칙에 맞는 다음 수의 돌로 폴짝! 틀린 돌은 물속으로 가라앉아요.'},
 {id:'man2',type:'man',t:'모양의 배열',d:'2차시 · 개념 탐구',c:'#f0a800',icon:'cubes',ch:'2차시',msg:'모양이 몇 개씩 늘어나는지 보고 다음 모양을 만들어요. 미션 5개!'},
 {id:'acorn',type:'game',t:'도토리 상자 쌓기',d:'2차시 · 1~4인 게임',c:'#c87a3a',icon:'cubes',ch:'2차시',gm:'앞의 세 모양을 보고 다음 모양을 직접 쌓아요!'},
 {id:'man3',type:'man',t:'덧셈식과 뺄셈식',d:'3차시 · 개념 탐구',c:'#ff7fa8',icon:'calc',ch:'3차시',msg:'수가 바뀔 때 합과 차가 어떻게 되는지 봐요. 미션 5개!'},
 {id:'man4',type:'man',t:'곱셈식과 나눗셈식',d:'4차시 · 개념 탐구',c:'#7a52f0',icon:'calc',ch:'4차시',msg:'신기한 계산식의 규칙을 찾아요. 미션 5개!'},
 {id:'lock',type:'game',t:'규칙 자물쇠',d:'4차시 · 1~4인 게임',c:'#2f9a5e',icon:'lock',ch:'4차시',gm:'계산식의 규칙을 찾아 숫자를 맞추면 나무 문이 열려요!'},
 {id:'man5',type:'man',t:'등호가 있는 식',d:'5차시 · 개념 탐구',c:'#00b3c7',icon:'eq',ch:'5차시',msg:'저울의 양쪽을 같게 만들며 등호의 뜻을 알아봐요. 미션 5개!'},
 {id:'seesaw',type:'game',t:'등호 시소',d:'5차시 · 1~4인 게임',c:'#ff7a5a',icon:'eq',ch:'5차시',gm:'양쪽이 똑같아지는 자루를 골라 시소를 딱 맞춰요!'},
 {id:'boss',type:'boss',t:'엉클이',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
/*@ACH*/
 ['concept','규칙 탐구왕','개념 탐구 5곳을 모두 마쳤어요','∞','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5'].every(k=>r[k]>0)],
 ['stoneB','징검다리 달인','숫자 징검다리에서 별 3개를 받았어요','돌','#8fe3ff',(p,r)=>r.stone>=3],
 ['stoneE','끝없는 숲길','무한 징검다리에서 30번 건넜어요','30','#ffd166',(p,r,s)=>(s.stoneBest||0)>=30],
 ['acornB','도토리 건축가','도토리 상자 쌓기를 깼어요','도','#ffb35a',(p,r)=>r.acorn>0],
 ['lockB','열쇠 수리공','규칙 자물쇠에서 별 3개를 받았어요','열','#7fe08a',(p,r)=>r.lock>=3],
 ['seeB','균형의 달인','등호 시소를 깼어요','=','#ff9ab4',(p,r)=>r.seesaw>0],
 ['perfect','칼 같은 솜씨','한 게임에서 한 번에 딱 맞게 3번','◎','#ffd166',(p,r,s)=>s.perfect],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
/*@ICONS*/
    else if(type==='nums'||type==='stone'){[[-.45,-.35,'2'],[0,0,'4'],[.45,.35,'6']].forEach(([x,y,n],i)=>{const q=Wood.stone({T,v},n,[0xffffff,0xffe9a0,0xffd23f][i],.62);q.position.set(x,y,0);q.rotation.x=1.05;g.add(q);});}
    else if(type==='cubes'){[[-.5,-.4],[-.05,-.4],[.4,-.4],[-.5,.05],[-.05,.05],[-.5,.5]].forEach(([x,y],i)=>rb(.42,.42,.42,.06,toon(i===5?0xffd23f:0xffffff),x,y,0,g));}
    else if(type==='calc'){[.42,0,-.42].forEach((y,i)=>{rb(1.3,.32,.24,.08,toon([0xffffff,0xffffff,0xffd23f][i]),0,y,0,g);rb(.5-i*.08,.08,.06,.02,toon(0x3a3f78),-.2,y,.14,g,false);});}
    else if(type==='lock'){rb(1,.8,.44,.14,toon(0xffd23f),0,-.2,0,g);const s=new T.Mesh(new T.TorusGeometry(.32,.09,8,20,Math.PI),toon(0xffffff));s.position.y=.2;g.add(s);rb(.14,.3,.08,.03,toon(0x3a3f78),0,-.2,.24,g,false);}
    else if(type==='eq'){const b=rb(1.4,.12,.22,.05,toon(0xffffff),0,.1,0,g);rb(.16,.6,.2,.05,toon(0xffd23f),0,-.2,0,g);[-.55,.55].forEach(x=>rb(.36,.34,.34,.08,toon(x<0?0xff8fb0:0x8fd0ff),x,.34,0,g));}
