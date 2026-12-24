/*@LINES*/
const LINES=[
 {w:'bandi',t:'붕붕! 나는 꿀벌 요정 <b>붕붕이</b>야. 하늘섬 원정의 마지막 섬, <b>구름 벌꿀 섬</b>에 잘 왔어!'},
 {w:'bandi',t:'우리 벌집이 왜 튼튼한지 아니? 똑같은 육각형이 빈틈없이 붙어 있어서야. 그 비밀이 바로 <b>4학년 2학기 6단원, 다각형</b>이야!'},
 {w:'dol',t:'나는 꽃 정령 <b>방글이</b>. 이런 차례로 배울 거야.<span class="road"><i>2~3차시</i><b>다각형</b><i>4차시</i><b>정다각형</b><i>5차시</i><b>대각선</b><i>6~7차시</i><b>모양 만들기와 채우기</b></span>'},
 {w:'mong',t:'나는 꿀단지 정령 <b>꿀찌</b>! 큰일이야. 심술쟁이 곰 <b>쿵쾅이</b>가 꿀을 찾는다며 벌집을 몽땅 부숴 버렸어.'},
 {w:'dol',t:'비밀 하나! 이웃하지 않은 두 꼭짓점을 이으면 <b>대각선</b>이야.<span class="eg">삼각형에는 대각선이 없어!</span>'},
 {w:'mong',t:'차시마다 <b>개념 탐구</b>로 배우고, <b>막대 원정대</b> 모험과 <b>대각선 비행</b>, <b>벌집 채우기</b>에 도전해 봐. 벌집을 다시 짓자!'}];
/*@STAGES*/
const STAGES=[
 {id:'story',type:'story',t:'벌꿀 섬 이야기',d:'구름 벌꿀 섬',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'다각형 알아보기',d:'2~3차시 · 개념 탐구',c:'#e0457a',icon:'hexa',ch:'2~3차시',msg:'선분으로만 둘러싸인 도형을 찾고, 변의 수로 이름을 지어요. 미션 5개!'},
 {id:'man2',type:'man',t:'정다각형 알아보기',d:'4차시 · 개념 탐구',c:'#2fa88a',icon:'hexa',ch:'4차시',msg:'변의 길이도, 각의 크기도 모두 같은 다각형을 찾아요. 미션 5개!'},
 {id:'man3',type:'man',t:'대각선 알아보기',d:'5차시 · 개념 탐구',c:'#7a52f0',icon:'diag',ch:'5차시',msg:'이웃하지 않은 꼭짓점을 이어요. 모두 몇 개일까요? 미션 5개!'},
 {id:'webber',type:'game',t:'대각선 비행',d:'5차시 · 1~4인 게임',c:'#4f8ae8',icon:'beeic',ch:'5차시',gm:'꿀벌을 타고 꽃탑 사이를 날아요. 거미를 피해 대각선을 하나도 빠짐없이 이어요!'},
 {id:'man4',type:'man',t:'모양 만들기',d:'6차시 · 개념 탐구',c:'#e8603a',icon:'tileic',ch:'6차시',msg:'모양 조각을 돌리고 옮겨 여러 가지 모양을 만들어요. 미션 5개!'},
 {id:'man5',type:'man',t:'모양 채우기',d:'7차시 · 개념 탐구',c:'#d8589f',icon:'tileic',ch:'7차시',msg:'겹치지 않게, 빈틈없이! 여러 가지 방법으로 채워요. 미션 5개!'},
 {id:'tiler',type:'game',t:'벌집 채우기',d:'7차시 · 1~4인 게임',c:'#e89a1a',icon:'tileic',ch:'7차시',gm:'모양 조각을 돌리고 끌어 부서진 벌집을 빈틈없이 채워요. 큰 조각부터 놓으면 쉬워요!'},
 {id:'boss',type:'boss',t:'쿵쾅이 쿠키 대결',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
/*@ACH*/
 ['concept','다각형 탐구왕','개념 탐구 5곳을 모두 마쳤어요','✎','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5'].every(k=>r[k]>0)],
 ['webB','꿀실 비행사','대각선 비행에서 별 3개를 받았어요','대','#8fb4ff',(p,r)=>r.webber>=3],
 ['tileE','끝없는 벌집','무한 벌집에서 14칸을 채웠어요','14','#ffd166',(p,r,s)=>(s.tileBest||0)>=14],
 ['tileB','벌집 건축가','벌집 채우기에서 별 3개를 받았어요','벌','#ff9a5a',(p,r)=>r.tiler>=3],
 ['frameB','막대 원정대장','막대 원정대를 마쳤어요','막','#b9f28c',(p,r)=>r.frames>0],
 ['perfect','칼 같은 솜씨','한 게임에서 한 번에 딱 맞게 3번','◎','#ffd166',(p,r,s)=>s.perfect],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
/*@ICONS*/
    else if(type==='hexa'){const X={T,v};[[6,.62,0,.28,0xffc42e],[5,.44,-.56,-.42,0xff7a9a],[4,.42,.56,-.44,0x5ab0ff]].forEach(([n,r,x,y,c])=>{const q=new T.Group();Hny.slab(X,Hny.ngon(n,r,n===4?.785:0),.2,c,q,true,.05);q.rotation.x=Math.PI/2;q.position.set(x,y,0);g.add(q);});}
    else if(type==='diag'){const X={T,v},q=new T.Group(),P=Hny.ngon(5,.82);Hny.slab(X,P,.16,0xffd23f,q,true,.05);q.rotation.x=Math.PI/2;g.add(q);for(let i=0;i<5;i++)for(let j=i+2;j<5;j++)if(j-i<4)Hny.bar(X,.045,0xe0365a,g).userData.to([P[i][0],-P[i][1],.28],[P[j][0],-P[j][1],.28]);}
    else if(type==='beeic'){const b=Hny.bee({T,v});b.rotation.set(.2,-.6,0);b.scale.setScalar(1);g.add(b);}
    else if(type==='tileic'){const X={T,v};[[0,0,0xffc42e],[1,0,0xff8a4a],[.5,1,0x5fc87a],[.5,-1,0x5ab0ff]].forEach(([a,b,c])=>{const q=new T.Group();Hny.slab(X,Hny.ngon(6,.44),.2,c,q,true,.04);q.rotation.x=Math.PI/2;q.position.set((a-.5)*.84,b*.73,0);g.add(q);});}
