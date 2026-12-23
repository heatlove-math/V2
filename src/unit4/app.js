/*@LINES*/
const LINES=[
 {w:'bandi',t:'반가워! 나는 거울 요정 <b>비추</b>야. 여기는 무엇이든 비치는 <b>거울 연못</b>! 내 거울로 보면 왼쪽과 오른쪽이 <b>쏙 바뀌어</b>.'},
 {w:'bandi',t:'이번 탐험지는 <b>4학년 1학기 4단원, 평면도형의 이동</b>이야. 점과 도형을 요리조리 움직여 볼 거야.'},
 {w:'mong',t:'나는 나비 정령 <b>팔랑</b>! 연꽃 사이를 이리저리 날아다녀.<span class="road"><i>1차시</i><b>점의 이동</b><i>2차시</i><b>밀기</b><i>3차시</i><b>뒤집기</b></span>'},
 {w:'dol',t:'나는 팽이 정령 <b>빙글</b>. 돌리는 건 나한테 맡겨!<span class="road"><i>4차시</i><b>돌리기</b><i>5차시</i><b>무늬 꾸미기</b></span>'},
 {w:'dol',t:'그런데 큰일이야. <b>반쪽 마왕</b>이 연못의 거울을 깨뜨려서 모든 모양이 <b>반쪽</b>이 되어 버렸어! 마지막 <b>단원 마무리</b>에서 되찾자.'},
 {w:'mong',t:'비밀 하나! 밀고, 뒤집고, 돌려도 도형의 <b>크기와 모양</b>은 변하지 않아.<span class="eg">바뀌는 건 위치와 방향뿐!</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고 <b>게임</b>으로 겨뤄. <b>연잎 점프</b>, <b>모양 벽</b>, <b>물길 돌리기</b>가 기다려. 자, 출발!'}];
/*@STAGES*/
const STAGES=[
 {id:'story',type:'story',t:'탐험대 이야기',d:'거울 연못 입구',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'점의 이동',d:'1차시 · 개념 탐구',c:'#3fc46a',icon:'dot',ch:'1차시',msg:'점이 어느 쪽으로 몇 칸 움직였는지 말해 봐요. 미션 5개!'},
 {id:'frog',type:'game',t:'연잎 점프',d:'1차시 · 1~4인 게임',c:'#2fae78',icon:'pad',ch:'1차시',gm:'방향과 칸 수로 명령을 내려 연꽃까지 폴짝폴짝! 물에 빠지지 않게 길을 정해요.'},
 {id:'man2',type:'man',t:'밀기',d:'2차시 · 개념 탐구',c:'#2fb2ee',icon:'slide',ch:'2차시',msg:'도형을 밀면 무엇이 바뀌고 무엇이 그대로일까요? 미션 5개!'},
 {id:'man3',type:'man',t:'뒤집기',d:'3차시 · 개념 탐구',c:'#ff7fa8',icon:'flip',ch:'3차시',msg:'거울 선을 따라 뒤집으며 바뀌는 곳을 찾아요. 미션 5개!'},
 {id:'wall',type:'game',mode:'flip',t:'모양 벽 통과',d:'3차시 · 1~4인 게임',c:'#f2628e',icon:'wall',ch:'3차시',gm:'다가오는 벽의 구멍에 맞게 도형을 밀고 뒤집어 쏙 통과해요!'},
 {id:'man4',type:'man',t:'돌리기',d:'4차시 · 개념 탐구',c:'#7a52f0',icon:'rot',ch:'4차시',msg:'90°, 180° 돌리면 위쪽이 어디로 갈까요? 미션 5개!'},
 {id:'pipe',type:'game',t:'물길 돌리기',d:'4차시 · 1~4인 게임',c:'#1f8fd0',icon:'pipe',ch:'4차시',gm:'시계 방향, 반시계 방향으로 돌려 물길을 이어 연꽃을 피워요!'},
 {id:'man5',type:'man',t:'무늬 꾸미기',d:'5차시 · 개념 탐구',c:'#00b3c7',icon:'pat',ch:'5차시',msg:'같은 움직임을 되풀이해 규칙적인 무늬를 만들어요. 미션 5개!'},
 {id:'quilt',type:'game',t:'마법 융단 짜기',d:'5차시 · 1~4인 게임',c:'#c25ad0',icon:'pat',ch:'5차시',gm:'무늬의 규칙을 찾아 빈칸을 채우면 융단이 하늘을 날아요!'},
 {id:'boss',type:'boss',t:'반쪽 마왕',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
/*@ACH*/
 ['concept','도형 탐구왕','개념 탐구 5곳을 모두 마쳤어요','◩','#2fb2ee',(p,r)=>['man','man2','man3','man4','man5'].every(k=>r[k]>0)],
 ['frogB','연잎 박사','연잎 점프에서 별 3개를 받았어요','점','#7fe08a',(p,r)=>r.frog>=3],
 ['wallB','벽 통과 달인','모양 벽 통과를 깼어요','벽','#ff9ab4',(p,r)=>r.wall>0],
 ['wallE','멈추지 않는 벽','무한 벽에서 15번 통과했어요','15','#ffd166',(p,r,s)=>(s.wallBest||0)>=15],
 ['pipeB','물길 기술자','물길 돌리기에서 별 3개를 받았어요','물','#5ab8ff',(p,r)=>r.pipe>=3],
 ['quiltB','융단 장인','마법 융단 짜기를 깼어요','융','#d99bff',(p,r)=>r.quilt>0],
 ['perfect','칼 같은 솜씨','한 게임에서 가장 짧은 명령 3번','◎','#ffd166',(p,r,s)=>s.perfect],
 ['duel','대결 왕','친구와의 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
/*@ICONS*/
    else if(type==='dot'){v.se(.4,.4,.4,toon(0xff5f7a),-.45,-.35,0,g,true,2);v.se(.4,.4,.4,toon(0xffd23f),.45,.4,0,g,true,2);[[-.15,-.35],[.15,-.35],[.45,-.35],[.45,-.02]].forEach(([x,y])=>rb(.16,.16,.16,.05,toon(0xffffff),x,y,0,g));}
    else if(type==='pad'){const q=Pond.pad({T,v},g,0,0,1.1);q.rotation.x=1.1;const l=Pond.lotus({T,v},g,.1,.1,.62,.02);}
    else if(['slide','flip','rot','pat','wall','pipe'].includes(type)){const c=[0xffffff,0xffd23f,0xff8fc7,0x8fd0ff],F=(k,x,y,s,cl)=>{const q=Pond.piece({T,v},k,cl,s);q.position.set(x,y,0);g.add(q);};if(type==='slide'){F(SH.L,-.45,0,.3,c[0]);F(SH.L,.5,0,.3,c[1]);}else if(type==='flip'){F(SH.L,-.42,0,.32,c[0]);F(TF(SH.L,'lr'),.42,0,.32,c[2]);rb(.06,1.3,.06,.02,toon(0x8f78e8),0,0,0,g,false);}else if(type==='rot'){const r=new T.Mesh(new T.TorusGeometry(.55,.1,8,26,4.4),toon(0xffffff));g.add(r);const k=new T.Mesh(new T.ConeGeometry(.24,.4,12),toon(0xffd23f));k.position.set(.55,.0,0);k.rotation.z=0;g.add(k);}else if(type==='pat')[0,1,2,3].forEach(i=>F(TF(SH.J,['id','r90','r180','r270'][i]),(i%2-.5)*.95,(.5-(i>>1))*.95,.26,c[i]));else if(type==='wall'){[[-1,1],[0,1],[1,1],[-1,0],[1,0],[-1,-1],[0,-1],[1,-1]].forEach(([x,y])=>rb(.44,.44,.3,.06,toon(0xffffff),x*.45,y*.45,0,g));rb(.4,.4,.4,.06,toon(0xffd23f),0,0,.4,g);}else{rb(.42,1.1,.3,.1,toon(0xffffff),-.2,.1,0,g);rb(1,.42,.3,.1,toon(0xffffff),.1,-.3,0,g);v.se(.3,.4,.3,toon(0x4fb0ff),.66,-.3,.05,g,true,2);}}
