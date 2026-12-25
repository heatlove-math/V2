"""4학년 모험 게임 끼우기: 완성된 단원 화면(h)에 모험 게임 하나를 더한다. 지도에서는 마지막 대장 바로 앞에 놓인다."""
import re,os
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(S+'/'+p,encoding='utf-8').read()
CARDS="q=>{q.lineWidth=6;q.strokeStyle='#1b1d40';q.textAlign='center';q.textBaseline='middle';%s.forEach(([t,c,f],i)=>{const x=(i-1)*58,y=i===1?-14:12;q.save();q.translate(x,y);q.rotate((i-1)*.16);q.fillStyle=c;q.beginPath();q.rect(-27,-36,54,72);q.fill();q.stroke();q.fillStyle=f;q.font=(t.length>2?27:40)+'px Jua';q.fillText(t,0,3);q.restore();});}"
U={1:dict(id='toll',t='용의 문',d='모험 · 1~4인 게임',c='#ff7a3d',gm='동굴에 흩어진 보석 자루를 골라 담아 통행료를 정확히 모아요. 불덩이와 바위는 점프로 피해요!',
     icon="{v.se(1.1,.95,.8,toon(0xffffff),0,-.15,0,g,true,2.4);rb(.5,.2,.4,.06,toon(0xffd23f),0,.38,0,g);[[-.2,.6,0x5fe8ff],[.2,.62,0xff8fc0]].forEach(([x,y,c])=>{const m=new T.Mesh(new T.OctahedronGeometry(.2,0),toon(c));m.position.set(x,y,0);g.add(m);});}"),
 2:dict(id='swing',t='회전 다리',d='모험 · 1~4인 게임',c='#2f9ae0',gm='도형 속 모르는 각을 구해 그만큼 다리를 돌려요. 하늘섬을 건너 성문까지 가요!',
     icon="{for(let i=0;i<4;i++)rb(.26,.34,.2,.05,toon(i%2?0xffd23f:0xffffff),-.5+i*.3,-.2+i*.2,0,g).rotation.z=.58;const q=new T.Mesh(new T.TorusGeometry(.62,.07,8,20,1.2),toon(0xff5f8a));q.position.set(-.5,-.45,.1);g.add(q);}"),
 3:dict(id='fleet',t='꼬리 배',d='모험 · 1~4인 게임',c='#1b9ab0',gm='손님이 모두 타려면 배가 몇 척 필요할까요? 빈 배를 꼬리처럼 달고 부두로 가요!',
     icon="{[[-.45,-.1,.5,0xffd23f],[.12,-.1,.36,0xffffff],[.55,-.1,.36,0xffffff]].forEach(([x,y,s,c])=>{v.se(s*1.25,s*.8,s,toon(c),x,y,0,g,true,2.4);});v.se(.3,.3,.3,toon(0xffd23f),-.62,.3,0,g,true,2);}"),
 4:dict(id='mirror',t='거울 신전',d='모험 · 1~4인 게임',c='#d8488f',gm='연잎을 건너 뒤집기와 돌리기 발판을 밟아요. 열쇠 모양이 자물쇠와 같아지면 문이 열려요!',
     icon="{[[-.5,.3],[-.1,.3],[.3,.3],[.3,-.1]].forEach(([x,y])=>rb(.38,.38,.3,.06,toon(0xffffff),x+.1,y-.1,0,g));const r=new T.Mesh(new T.TorusGeometry(.7,.06,8,24,4),toon(0xffd23f));g.add(r);}"),
 5:dict(id='survey',t='동물 조사단',d='모험 · 1~4인 게임',c='#2fa85a',gm='숲을 돌며 숨은 동물을 모두 세고, 광장에 커다란 막대그래프를 직접 세워요!',
     icon="{[[-.45,.5,0xffffff],[0,1,0xffd23f],[.45,.72,0xffffff]].forEach(([x,h,c])=>rb(.34,h,.3,.06,toon(c),x,-.5+h/2,0,g));rb(1.4,.1,.36,.04,toon(0x3a3f78),0,-.55,0,g,false);}"),
 6:dict(id='escape',t='덩굴 탈출',d='모험 · 1~4인 게임',c='#2f8a4a',gm='뒤에서 덩굴이 쫓아와요! 규칙에 맞는 수만 밟아 무너지는 돌판 길을 건너요!',
     icon="{[[-.4,-.4],[0,0],[.4,.4],[.4,-.4],[-.4,.4]].forEach(([x,y],i)=>rb(.42,.42,.24,.07,toon(i<3?0xffd23f:0xffffff),x,y,0,g));}"),
 '3-1-1':dict(id='jang',t='장승 고개',d='모험 · 1~4인 게임',c='#4a8a5a',gm='장승이 말한 수가 되도록 수 돌 두 개를 골라 제단에 올려요. 굴러오는 호박과 도깨비불은 점프!',
     icon=CARDS%"[['245','#fffdf2','#1b1d40'],['+','#ffd23f','#1b1d40'],['138','#8fe0b0','#1b1d40']]"),
 '3-1-2':dict(id='moon',t='달빛 거울 연못',d='모험 · 1~4인 게임',c='#2f6ac0',gm='거울탑을 돌려 달빛을 이어요! 달빛이 말한 도형을 그리며 달샘으로 돌아오면 문이 열려요. 개구리는 점프!',
     icon="q=>{q.fillStyle='#fff2b8';q.strokeStyle='#1b1d40';q.lineWidth=6;q.beginPath();q.arc(48,-34,26,0,7);q.fill();q.stroke();q.lineJoin='round';q.strokeStyle='#1b1d40';q.lineWidth=17;q.beginPath();q.moveTo(-60,40);q.lineTo(50,40);q.lineTo(-60,-36);q.closePath();q.stroke();q.strokeStyle='#ffd23f';q.lineWidth=8;q.stroke();[[-60,40],[50,40],[-60,-36]].forEach(([x,y])=>{q.fillStyle='#fff';q.strokeStyle='#1b1d40';q.lineWidth=5;q.beginPath();q.arc(x,y,13,0,7);q.fill();q.stroke();});}"),
 '3-1-3':dict(id='tiger',t='호랑이 고개',d='모험 · 1~4인 게임',c='#e08a2a',gm='떡 하나 주면 안 잡아먹지! 떡 수가 똑같은 꼬치를 알맞게 모아 호랑이에게 줘요. 밤송이는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.fillStyle='#ffb040';[-38,38].forEach(x=>{q.beginPath();q.arc(x,-34,17,0,7);q.fill();q.stroke();});q.beginPath();q.ellipse(0,4,56,48,0,0,7);q.fill();q.stroke();q.fillStyle='#1b1d40';[-20,20].forEach(x=>{q.beginPath();q.ellipse(x,-4,7,9,0,0,7);q.fill();});q.lineWidth=7;q.lineCap='round';[[0,-42,0,-24],[-15,-38,-12,-25],[15,-38,12,-25]].forEach(([a,b,c,d])=>{q.beginPath();q.moveTo(a,b);q.lineTo(c,d);q.stroke();});q.fillStyle='#fff4e0';[-13,13].forEach(x=>{q.beginPath();q.ellipse(x,22,17,13,0,0,7);q.fill();});q.fillStyle='#e0607a';q.beginPath();q.ellipse(0,13,8,6,0,0,7);q.fill();}"),
 '3-1-4':dict(id='rail',t='광차 길 잇기',d='모험 · 1~4인 게임',c='#c8502a',gm='갈림길을 바꿔 곱셈 문을 골라요! 광차의 수정이 딱 맞게 불어나면 용광로가 활활. 쇳물은 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#6a7098';q.beginPath();q.moveTo(-56,-4);q.lineTo(56,-4);q.lineTo(42,34);q.lineTo(-42,34);q.closePath();q.fill();q.stroke();[['#7fe0ff',-28,-14],['#ffb0d8',0,-22],['#ffe07a',28,-14]].forEach(([c,x,y])=>{q.fillStyle=c;q.beginPath();q.moveTo(x-14,y+10);q.lineTo(x,y-22);q.lineTo(x+14,y+10);q.closePath();q.fill();q.stroke();});q.fillStyle='#ffd23f';[-24,24].forEach(x=>{q.beginPath();q.arc(x,40,13,0,7);q.fill();q.stroke();});}"),
 '3-1-5':dict(id='ferry',t='구름다리 길 찾기',d='모험 · 1~4인 게임',c='#3a8ae0',gm='구름다리에 적힌 길이와 시간을 더해 봐요! 딱 맞는 길로 가야 구름배를 탈 수 있어요. 갈매기는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#fff6e4';q.beginPath();q.moveTo(-4,-58);q.quadraticCurveTo(44,-34,38,14);q.lineTo(-4,14);q.closePath();q.fill();q.stroke();q.fillStyle='#e0605a';q.beginPath();q.moveTo(-10,-48);q.quadraticCurveTo(-46,-24,-40,14);q.lineTo(-10,14);q.closePath();q.fill();q.stroke();q.fillStyle='#b0744a';q.beginPath();q.moveTo(-58,20);q.lineTo(58,20);q.quadraticCurveTo(48,50,26,50);q.lineTo(-26,50);q.quadraticCurveTo(-48,50,-58,20);q.fill();q.stroke();}"),
 '3-1-6':dict(id='hill',t='달맞이 언덕',d='모험 · 1~4인 게임',c='#5a5ac8',gm='언덕마다 다른 방법으로 달빛을 되찾아요! 똑같이 나눈 달을 찾고, 빈 곳에 맞는 조각을 나르고, 작은 수부터 북을 쳐요.',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#ffe27a';q.beginPath();q.arc(0,-18,38,0,7);q.fill();q.stroke();q.fillStyle='#7a78c8';q.beginPath();q.moveTo(0,-18);q.arc(0,-18,38,-1.571,0);q.closePath();q.fill();q.stroke();q.beginPath();q.moveTo(0,-56);q.lineTo(0,20);q.moveTo(-38,-18);q.lineTo(38,-18);q.stroke();q.fillStyle='#5fc08a';q.beginPath();q.moveTo(-66,52);q.quadraticCurveTo(0,4,66,52);q.closePath();q.fill();q.stroke();}"),
 '3-2-1':dict(id='digit',t='숫자 조개 찾기',d='모험 · 1~4인 게임',c='#d8609a',gm='세로셈의 빈칸에 들어갈 숫자 조개를 찾아요! 높은 바위는 해파리를 밟고 폴짝. 꽃게는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#ffa8c8';for(let i=0;i<5;i++){q.save();q.translate(0,34);q.rotate((i-2)*.42);q.fillStyle=i%2?'#ffd8e6':'#ff9ac0';q.beginPath();q.ellipse(0,-42,17,42,0,0,7);q.fill();q.stroke();q.restore();}q.fillStyle='#fffdf2';q.beginPath();q.arc(0,6,24,0,7);q.fill();q.stroke();q.fillStyle='#d9264a';q.font='36px Jua';q.textAlign='center';q.fillText('7',0,19);}"),
 '3-2-2':dict(id='mail',t='조개 우체부',d='모험 · 1~4인 게임',c='#3a9ad0',gm='편지에 적힌 몫과 나머지를 보고 알맞은 나눗셈 집을 찾아가요! 밀물이 들면 높은 곳으로 피해요.',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#fffdf2';q.beginPath();q.roundRect(-52,-26,104,66,10);q.fill();q.stroke();q.beginPath();q.moveTo(-50,-22);q.lineTo(0,16);q.lineTo(50,-22);q.stroke();q.fillStyle='#ff8fa8';q.beginPath();q.arc(0,14,13,0,7);q.fill();q.stroke();q.strokeStyle='#4ac0e8';q.lineWidth=9;q.beginPath();q.moveTo(-64,54);for(let i=0;i<4;i++)q.quadraticCurveTo(-48+i*32,38,-32+i*32,54);q.stroke();}"),
 '3-2-3':dict(id='wheel',t='빙글빙글 원판 섬',d='모험 · 1~4인 게임',c='#8a5ad0',gm='빙글빙글 도는 원판을 타고 건너요! 원의 중심, 지름, 알맞은 길이를 찾아 뚝딱 두드려요. 사이는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;[['#ffc0dc',-26,24,34],['#b8dcff',28,-20,34]].forEach(([c,x,y,r])=>{q.fillStyle=c;q.beginPath();q.ellipse(x,y,r,r*.72,0,0,7);q.fill();q.stroke();q.fillStyle='#e0304a';q.beginPath();q.arc(x,y,6,0,7);q.fill();q.beginPath();q.moveTo(x-r,y);q.lineTo(x+r,y);q.stroke();});}"),
 '3-2-4':dict(id='reef',t='산호 미로 세 갈래 문',d='모험 · 1~4인 게임',c='#e0705a',gm='갈림길마다 문이 셋! 진분수, 가분수, 더 큰 분수, 규칙에 맞는 문만 두드려 열어요. 물길과 성게는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#ff8a6a';q.beginPath();q.rect(-60,2,120,48);q.fill();q.stroke();[['#ffd23f',-38],['#5ac8e8',0],['#f070a8',38]].forEach(([c,x])=>{q.fillStyle=c;q.beginPath();q.rect(x-14,-8,28,58);q.fill();q.stroke();});q.fillStyle='#fffdf2';q.beginPath();q.arc(0,-34,22,0,7);q.fill();q.stroke();q.fillStyle='#d9264a';q.font='30px Jua';q.textAlign='center';q.fillText('?',0,-24);}"),
 '3-2-5':dict(id='valve',t='출렁출렁 물길 다리',d='모험 · 1~4인 게임',c='#2f8ac8',gm='밸브를 두드려 물을 더하고 덜어요! 목표만큼 딱 맞으면 뜬 다리가 이어져요. 다리 틈과 꽃게는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.lineJoin='round';q.fillStyle='#5ac8f0';q.beginPath();q.rect(-62,22,124,34);q.fill();q.stroke();q.fillStyle='#e0b070';[-56,-17,22].forEach(x=>{q.beginPath();q.rect(x,2,34,20);q.fill();q.stroke();});q.strokeStyle='#ff7a5a';q.lineWidth=11;q.beginPath();q.arc(0,-34,20,0,7);q.moveTo(-20,-34);q.lineTo(20,-34);q.moveTo(0,-54);q.lineTo(0,-14);q.stroke();}"),
 '3-2-6':dict(id='lay',t='그림 징검다리 놓기',d='모험 · 1~4인 게임',c='#c0508a',gm='표를 보고 큰 그림과 작은 그림을 들어다 모자란 줄에 놓아요! 물길과 꽃게는 점프!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;[[-36,-10,25],[14,-10,25],[52,2,13]].forEach(([x,y,r],i)=>{q.fillStyle=['#ff8a6a','#ff8a6a','#ffc04a'][i];q.beginPath();q.arc(x,y,r,0,7);q.fill();q.stroke();q.fillStyle='#1b1d40';q.beginPath();q.arc(x-r*.35,y,r*.13,0,7);q.arc(x+r*.35,y,r*.13,0,7);q.fill();});q.fillStyle='#fff4dc';q.beginPath();q.rect(-66,28,132,18);q.fill();q.stroke();}"),
 '5-1-1':dict(id='library',t='비밀 서재',d='모험 · 1~4인 게임',c='#7a4ad8',gm='순찰 로봇의 불빛을 피해 수와 기호 카드를 모아요. 식을 만들어 목표 수가 나오면 비밀 문이 열려요!',
     icon=CARDS%"[['7','#fffdf2','#1b1d40'],['×','#ffd23f','#1b1d40'],['4','#fffdf2','#1b1d40']]"),
 '5-1-2':dict(id='beat',t='깡충 로봇 광장',d='모험 · 1~4인 게임',c='#2f8ad8',gm='두 로봇이 처음으로 같은 칸에 함께 앉는 곳에 열쇠가 떨어져요. 미리 그 칸에 가서 받아요!',
     icon=CARDS%"[['4','#ff8a5a','#fff'],['12','#ffd23f','#1b1d40'],['6','#4fb8ff','#fff']]"),
 '5-1-3':dict(id='shadow',t='그림자 크레인',d='모험 · 1~4인 게임',c='#5a4ad0',gm='내가 선 칸에 따라 크레인이 움직여요! 숨은 규칙을 알아내 상자를 모두 들어 올려요.',
     icon=CARDS%"[['□','#fffdf2','#1b1d40'],['×3','#ffd23f','#1b1d40'],['△','#5ac8ff','#1b1d40']]"),
 '5-1-4':dict(id='portal',t='분수 포털 섬',d='모험 · 1~4인 게임',c='#1f8aa8',gm='크기가 같은 분수끼리 이어진 포털! 어디로 이어질지 내다보며 열쇠를 모아 탈출해요.',
     icon=CARDS%"[['2⁄3','#8f7aff','#fff'],['=','#ffd23f','#1b1d40'],['4⁄6','#4fb8ff','#fff']]"),
 '5-1-5':dict(id='lamp',t='어둠 속 등불',d='모험 · 1~4인 게임',c='#e08a2a',gm='샘물을 붓고 덜어 분수를 더하고 빼요. 등불이 바라는 만큼 딱 맞추면 어두운 정원이 환해져요!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=7;q.fillStyle='#ffe27a';q.beginPath();q.arc(0,-10,40,0,7);q.fill();q.stroke();q.fillStyle='#fffdf2';q.beginPath();q.rect(-24,28,48,26);q.fill();q.stroke();q.fillStyle='#ff8a3d';q.beginPath();q.moveTo(0,-36);q.quadraticCurveTo(26,-4,0,14);q.quadraticCurveTo(-26,-4,0,-36);q.fill();q.stroke();}"),
 '5-1-6':dict(id='ranch',t='양 떼 목장',d='모험 · 1~4인 게임',c='#3fa85a',gm='말뚝을 박고 걸어가 울타리를 쳐요. 둘레와 넓이를 딱 맞추고 양도 가둬야 해요. 늑대는 조심!',
     icon="q=>{q.strokeStyle='#1b1d40';q.lineWidth=6;q.fillStyle='#fffdf2';[[-26,0,24],[0,-16,28],[26,0,24],[0,10,28]].forEach(([x,y,r])=>{q.beginPath();q.arc(x,y,r,0,7);q.stroke();});[[-26,0,24],[0,-16,28],[26,0,24],[0,10,28]].forEach(([x,y,r])=>{q.beginPath();q.arc(x,y,r,0,7);q.fill();});q.fillStyle='#3a3f5a';q.beginPath();q.ellipse(0,4,18,22,0,0,7);q.fill();q.fillStyle='#fff';[-7,7].forEach(x=>{q.beginPath();q.arc(x,0,4,0,7);q.fill();});}"),
 '5-2-1':dict(id='parcel',t='놀이공원 택배',d='모험 · 1~4인 게임',c='#e0609a',gm='상자의 무게와 길이를 보고 알맞은 범위의 칸에 넣어요. 경계의 수를 조심! 물길과 회전 컵은 점프!',
     icon=CARDS%"[['이상','#ff8fb8','#1b1d40'],['●','#fffdf2','#e0356a'],['미만','#8fd0ff','#1b1d40']]"),
 '5-2-2':dict(id='caravan',t='낙타 대상단',d='모험 · 1~4인 게임',c='#c8743a',gm='낙타마다 바라는 당근과 물이 달라요. 분수의 곱셈으로 양을 구해 딱 맞게 날라요!',
     icon=CARDS%"[['12','#fffdf2','#1b1d40'],['×','#ffd23f','#1b1d40'],['3⁄4','#ff9a4a','#1b1d40']]"),
 '5-2-3':dict(id='garden',t='거울 정원',d='모험 · 1~4인 게임',c='#3fa85a',gm='반쪽만 남은 울타리의 대응점을 찾아 꽃기둥을 심어요. 선대칭 정원과 점대칭 정원을 완성해요!',
     icon=CARDS%"[['선','#ff8fb8','#1b1d40'],['대칭','#fffdf2','#1b1d40'],['점','#8fd0ff','#1b1d40']]"),
 '5-2-4':dict(id='snowball',t='눈덩이 굴리기',d='모험 · 1~4인 게임',c='#3a8df0',gm='발판을 밟을 때마다 눈덩이가 0.5배, 1.5배로 변해요. 알맞은 순서로 밟아 문에 꼭 맞는 크기로 만들어요!',
     icon=CARDS%"[['×0.5','#8fd0ff','#1b1d40'],['●','#ffffff','#9ac4f8'],['×1.5','#ff9a8a','#1b1d40']]"),
 '5-2-5':dict(id='blueprint',t='겨냥도 공사장',d='모험 · 1~4인 게임',c='#3a7ac8',gm='바닥의 커다란 겨냥도에서 지워진 모서리를 찾아요. 실선일까 점선일까? 길이도 맞는 막대를 들고 가 이어요!',
     icon=CARDS%"[['실선','#ffffff','#1b1d40'],['5','#ffc93a','#1b1d40'],['점선','#ff8fb0','#1b1d40']]"),
 '5-2-6':dict(id='express',t='기우뚱 특급 열차',d='모험 · 1~4인 게임',c='#3a6ad0',gm='달리는 열차의 짐칸을 뛰어 건너요! 상자를 옮겨 모든 칸을 고르게 만들고, 평균으로 빈칸의 수도 알아내요.',
     icon=CARDS%"[['5','#ff8fa8','#1b1d40'],['2','#6fb8ff','#1b1d40'],['5','#7fd89a','#1b1d40']]"),
 '6-1-1':dict(id='farm',t='별빛 농장',d='모험 · 1~4인 게임',c='#3a8ae0',gm='에너지 밭을 알맞게 잘라요. 로봇 한 대 몫만 밟아 모으고, 그 몫을 분수로 말하면 별이 빛나요!',
     icon="(K,g)=>{const r=1.45;K.ball(r,'farm',q=>{q.fillStyle='#5a7ae0';q.fillRect(0,0,512,256);for(let y=0;y<4;y++)for(let x=0;x<10;x++){q.fillStyle=(x%5)<3?'#ffd23f':'#7f94f0';q.fillRect(x*51+5,y*50+30,42,40);}});K.air(r*1.12,0xffe27a);[[.4,.5],[1.8,.1],[-1.2,.4]].forEach(([a,b])=>K.on3(a,b,r-.05,q=>{const c=new K.T.Mesh(new K.T.OctahedronGeometry(.2,0),K.em(0xfff2a0,.6));c.position.y=.3;q.add(c);}));return r;}"),
 '6-2-1':dict(id='bazaar',t='별별 시장 장보기',d='모험 · 1~4인 게임',c='#c86a9a',gm='가게마다 양과 값이 달라요! 시장을 돌며 값을 살펴보고, 1 kg에 가장 싼 가게를 찾아 사요.',
     icon="(K,g)=>{const {T,v,rb,toon,ball,dy}=K,r=1.35;ball(r,'bzr',q=>{q.fillStyle='#c86a9a';q.fillRect(0,0,512,256);for(let i=0;i<8;i++){q.fillStyle=i%2?'#fff4e0':'#ff9fb8';q.fillRect(i*64,0,64,256);}});const L=[0,1,2].map(i=>{const h=new T.Group();rb(.7,.34,.4,.05,toon(0xf4ead8),0,0,0,h);for(let k=0;k<4;k++)rb(.18,.06,.5,.02,toon(k%2?0xffffff:[0xff7a8a,0x4fa8ff,0x5fc88a][i]),-.27+k*.18,.55,0,h);[-.3,.3].forEach(x=>rb(.05,.55,.05,.01,toon(0xffffff),x,.28,0,h));g.add(h);return h;});dy.push(t=>L.forEach((h,i)=>{const a=i*2.09+t*.4;h.position.set(Math.sin(a)*(r+.25),.35,Math.cos(a)*(r+.25));h.rotation.y=a;}));return r;}"),
 '6-2-2':dict(id='isles',t='섬나라 여행',d='모험 · 1~4인 게임',c='#2f9ac0',gm='승선표를 찾아 징검돌을 건너 나루터로! 거리와 시간을 보고 딱 맞게 도착하는 배를 골라 타요.',
     icon="(K,g)=>{const {T,v,ball,air,dy}=K,r=1.35;ball(r,'isl',q=>{q.fillStyle='#4ac0e0';q.fillRect(0,0,512,256);for(let i=0;i<9;i++){q.fillStyle='#ffe2a0';q.beginPath();q.ellipse(40+i*58,60+(i*71)%150,30,20,0,0,7);q.fill();q.fillStyle='#7fd86a';q.beginPath();q.ellipse(40+i*58,56+(i*71)%150,20,12,0,0,7);q.fill();}});air(r*1.12,0xa0f0ff);const b=Sea.boat({T,v});b.scale.setScalar(.3);g.add(b);Sea.palm({T,v},g,0,0,.3,r-.05);dy.push(t=>{const a=t*.7;b.position.set(Math.sin(a)*(r+.2),.25+Math.sin(t*2)*.05,Math.cos(a)*(r+.2));b.rotation.y=a+Math.PI/2;});return r;}"),
 '6-2-3':dict(id='climbs',t='조각섬 탐험',d='모험 · 1~4인 게임',c='#5a5ad0',gm='쌓기나무로 된 섬을 뛰어 올라 뒤쪽까지 살펴봐요! 개수와 본 모양이 맞는 문을 찾아 들어가요.',
  icon="(K,g)=>{const {T,v,dy}=K;K.still=1;const X={T,v},s=Muso.stack(X,[[3,2,1],[2,1,1],[1,1,0]],.6,{lv:1});s.position.y=-.8;g.add(s);const f=v.rb(.7,.4,.06,.02,v.emi(0xff5a7a,0xff3a5a,.3),-.25,1.6,-.6,g,false);v.rb(.05,.9,.05,.01,v.toon(0xffffff),-.6,1.35,-.6,g,false);dy.push(t=>{g.rotation.y=t*.4;});return 1.4;}"),
 '6-2-4':dict(id='fossil',t='화석 지도 탐험',d='모험 · 1~4인 게임',c='#b07a3a',gm='보물 지도의 길이로 실제 거리를 구해요! 깃발에서 딱 그만큼 걸어가 공룡 화석을 파내요.',
  icon="(K,g)=>{const {T,v,ball,dy}=K,X={T,v},r=1.2;ball(r,'fs',q=>{q.fillStyle='#d8b070';q.fillRect(0,0,512,256);q.fillStyle='#c89a5a';for(let i=0;i<14;i++){q.beginPath();q.ellipse((i*83)%512,(i*47)%256,30,11,i,0,7);q.fill();}});const s=Dino.skull(X,.55);s.position.y=r-.18;g.add(s);const p=Dino.palm(X,new T.Group(),0,0,.32,r-.1),h=new T.Group();h.add(p);h.rotation.z=-1;g.add(h);dy.push(t=>{s.rotation.y=Math.sin(t)*.5;});return r;}"),
 '6-2-5':dict(id='crop',t='미스터리 서클 조사',d='모험 · 1~4인 게임',c='#c8509a',gm='밭에 나타난 거대한 원을 가로질러 지름을 재요! 원주와 넓이를 구해 알맞은 도넛 접시를 타고 날아가요.',
  icon="(K,g)=>{const {T,v,ball,dy}=K,X={T,v},r=1.15;ball(r,'cr',q=>{q.fillStyle='#ffd98a';q.fillRect(0,0,512,256);q.strokeStyle='#ff8fc0';q.lineWidth=9;for(let i=0;i<6;i++)[16,30].forEach(a=>{q.beginPath();q.arc(50+i*84,70+(i*67)%120,a,0,7);q.stroke();});});const d=Swt.donut(X,.5,0x9a5ae8,{n:12});g.add(d);dy.push(t=>{d.position.set(Math.sin(t)*.5,r+.55+Math.sin(t*2)*.08,.3);d.rotation.y=t;});return r;}"),
 '6-2-6':dict(id='shade',t='그림자 신전',d='모험 · 1~4인 게임',c='#5a5ac8',gm='신전에 흩어진 도형을 살펴봐요! 단서에 맞는 도형을 빛의 제단에 올리면 앞과 위의 그림자가 나타나요.',
  icon="(K,g)=>{const {T,v,ball,dy}=K,X={T,v},r=1.1;ball(r,'sh',q=>{q.fillStyle='#5a5ca0';q.fillRect(0,0,512,256);q.fillStyle='#4a4c8c';for(let i=0;i<16;i++){q.beginPath();q.arc((i*83)%512,(i*47)%256,10+i%4*6,0,7);q.fill();}});const L=[0,1,2].map(k=>{const p=Rok.part(X,k,.42);g.add(p);return p;});dy.push(t=>L.forEach((p,i)=>{const a=t*.7+i*2.09;p.position.set(Math.sin(a)*(r+.4),.2+Math.sin(t*2+i)*.15,Math.cos(a)*(r+.4));p.rotation.y=t;}));return r;}"),
 '6-1-3':dict(id='beacon',t='별길 등대',d='모험 · 1~4인 게임',c='#7a4ad8',gm='소수 길이의 별길을 똑같이 나누는 곳마다 등대를 세워요. 나눗셈이 맞으면 모든 등대에 불이 켜져요!',
     icon="(K,g)=>{const r=1.45;K.ball(r,'beacon',q=>{q.fillStyle='#6a4ac8';q.fillRect(0,0,512,256);q.strokeStyle='#f4f0ff';q.lineWidth=16;q.beginPath();for(let x=0;x<=512;x+=8)q.lineTo(x,128+Math.sin(x*.0245)*44);q.stroke();});K.air(r*1.12,0xb48cff);[[.2,.3],[1.5,.2],[2.8,-.2],[-1.2,-.1]].forEach(([a,b])=>K.on3(a,b,r-.05,q=>{K.rb(.13,.5,.13,.03,K.toon(0xffffff),0,.25,0,q);K.se(.26,.26,.26,K.em(0xffe27a),0,.58,0,q,true,2);}));return r;}"),
 '4-2-1':dict(id='bridge',t='무지개 다리',d='모험 · 1~4인 게임',c='#7a7af0',gm='길이가 분수인 널빤지를 날라 끊어진 다리를 딱 맞게 이어요. 너무 길면 튕겨 나와요!',
     icon="{[0xff7a8a,0xffd23f,0x7fe08a,0x5ac0ff].forEach((c,i)=>{const m=new T.Mesh(new T.TorusGeometry(.75-i*.13,.065,8,26,Math.PI),toon(c));m.position.y=-.3;g.add(m);});}"),
 '4-2-2':dict(id='hopper',t='트램펄린 배달',d='모험 · 1~4인 게임',c='#e8455f',gm='높은 북 위의 삼각 깃발을 트램펄린으로 가져와요. 각과 변을 살펴 알맞은 받침대에 나눠 꽂아요!',
     icon="{const g2=Show.tramp({T,v},g,0,0,.8,-.25);g2.rotation.x=.25;const m=new T.Mesh(Show.triG(T,[[-.4,-.3],[.4,-.3],[0,.42]],.14),toon(0xff5f7a));m.position.set(0,.55,.1);g.add(m);}"),
 '4-2-3':dict(id='scaler',t='커졌다 작아졌다',d='모험 · 1~4인 게임',c='#3f9ae8',gm='10배 샘과 1⁄10 샘을 밟아 내 수를 바꿔요. 문이 원하는 소수가 되면 지나갈 수 있어요!',
     icon="{const b=Fest.ball({T,v},.55);b.position.set(-.3,-.05,0);b.rotation.z=.5;g.add(b);const q=Fest.ball({T,v},.22,[0x4f8ae8,0xffffff,0xffd23f,0xffffff]);q.position.set(.6,-.4,.2);g.add(q);}"),
 '4-2-4':dict(id='roofs',t='옥상 사다리 대작전',d='모험 · 1~4인 게임',c='#2f8a9a',gm='평행한 두 옥상 사이의 거리를 알아내 딱 맞는 사다리를 날라요. 수직으로 놓고 건너가 친구를 구해요!',
     icon="{const l=new T.Group();[-1,1].forEach(s=>rb(.11,1.5,.11,.03,toon(0xffffff),s*.27,0,0,l));for(let i=0;i<5;i++)rb(.54,.1,.12,.03,toon(0xe8443a),0,-.56+i*.28,0,l);l.rotation.z=-.3;g.add(l);}"),
 '4-2-5':dict(id='market',t='오르락내리락 시장',d='모험 · 1~4인 게임',c='#e0609a',gm='과일 값 꺾은선그래프를 읽어요. 쌀 때 사서 비쌀 때 팔아 한 주 동안 목표만큼 벌어요!',
     icon="{rb(1.3,.5,.7,.08,toon(0xc88a54),0,-.4,0,g);for(let i=0;i<5;i++)rb(.27,.1,.9,.03,toon(i%2?0xffffff:0xff5a7a),-.54+i*.27,.6,0,g).rotation.x=.2;[-.55,.55].forEach(x=>rb(.08,1,.08,.02,toon(0xffffff),x,.15,-.2,g));[-.36,0,.36].forEach(x=>v.props.ball(.17,toon(0xff4a64),x,-.04,.1,g));}"),
 '4-2-6':dict(id='frames',t='막대 원정대',d='모험 · 1~4인 게임',c='#3fa86a',gm='벌꿀 숲에서 길이가 같은 막대를 알맞은 수만큼 모아요. 정다각형 문을 세우고 뛰어들어요!',
     icon="{const P=Hny.ngon(6,.8);P.forEach((p,i)=>{const q=P[(i+1)%6];Hny.bar({T,v},.1,[0xff6a8a,0xffb52e,0x5fc87a,0x4fa8ff,0x9a7af0,0xff8a4a][i],g).userData.to([p[0],-p[1],0],[q[0],-q[1],0]);v.props.ball(.16,toon(0xfff0c8),p[0],-p[1],0,g);});}"),
}
def tgcss():
    L=rd('unit2/assemble.py').split('\n');return '\n'.join(l for l in L if re.match(r'\.(tgask|tqt|tgtime|tgtoast|tgwho|tgq)\b',l) or l.startswith('#boss .tgtime') )
def add(k,h):
    k=int(k[4:]) if k[:4]=='4-1-' else k
    if k not in U:return h
    u=U[k];g4=type(k) is int or k[:2]=='4-';i=u['id'];I=i.capitalize()
    def R(a,b,n=1):
        nonlocal h
        c=h.count(a);assert c==n,('모험',k,a[:80],c);h=h.replace(a,b)
    import u2
    css=re.sub(r'#[a-z]+ ?\.[^{}]*\{[^{}]*\}','',tgcss()) if k==1 else ''
    css+=''.join(l+'\n' for l in rd('g5/game5.css').split('\n') if g4 and re.match(r'\.(lstick|jbtn|zban|tgtoast)|@media\(max-width:560px\)',l))+rd('common/adv.css')+(rd('common/style.css') if type(k) is int and k<4 and '.lfh{' not in h else '')
    css+='#%s .tgtoast{top:44%%}@media(orientation:portrait) and (max-height:700px){#%s .tgtoast{top:auto;bottom:calc(var(--sab) + 126px);transform:translate(-50%%,0) scale(.9);font-size:17px;padding:8px 12px}#%s .tgtoast.on{transform:translate(-50%%,0)}}'%(i,i,i)
    if i=='swing':css+='@media(orientation:portrait) and (max-height:700px){#swing .tgtoast{left:12px;right:124px;width:auto;bottom:calc(var(--sab) + 16px);transform:scale(.9)}#swing .tgtoast.on{transform:none}}'
    sec='<style>'+css+'</style>'+u2.tg(i,u['t'],'top')
    j=h.index('<section id="',h.index('id="%s"'%('boss'))-9);h=h[:j]+sec+h[j:]
    m=re.search(r"\n ?\{id:'boss',type:'boss'",h);h=h[:m.start()]+"\n {id:'%s',type:'game',t:'%s',d:'%s',c:'%s',icon:'%s',ch:'%s',adv:1,gm:'%s'},"%(i,u['t'],u['d'],u['c'],i,'단원 마무리' if g4 else '모험',u['gm'])+h[m.start():]
    if g4:R("const unlocked=i=>DB.teacher||i===0||","const unlocked=i=>DB.teacher||i===0||stageStars(me().id,STAGES[i].id)>0||")
    h=re.sub(r"(    (?:else )?if\(type===')","    if(type==='%s')%s\n    else if(type==='"%(i,u['icon']),h,1) if False else h
    m=re.search(r"\n    else if\(type==='",h) if g4 else None
    if m:h=h[:m.start()]+"\n    else if(type==='%s')%s"%(i,u['icon'])+h[m.start():]
    pad='function padCtl'+rd('g5/kit5.js').split('function padCtl')[1].split('/* 세로 화면: 위쪽')[0]
    js=('' if 'function makeTurn' in h else rd('unit2/turn.js')+'\n')+(pad if g4 else '')+('' if g4 else '(window.%s=window.%s||{}).%s=%s;'%(*(('STAR6','STAR6') if k[0]=='6' else ('ICON5','ICON5')),i,u['icon']))+'\n'+rd('common/adv.js')+rd('adv4/u%s.js'%str(k).replace('-','_') if g4 else 'adv5/u%s.js'%k.replace('-','_'))
    R('/* ================= 화면 전환 ================= */',js+'/* ================= 화면 전환 ================= */')
    R("GAMES={","GAMES={%s:%s,"%(i,I));R("'endless'],GAMES","'%s','endless'],GAMES"%i)
    m=re.search(r"includes\(v\)\)\{bar\.hidden=true",h);a=h.rindex("['",0,m.start());h=h[:a]+"['%s',"%i+h[a+1:]
    if k==1:R("game:'혼자 또는 친구와 1~4인으로 대결해요. 난이도를 골라요.'","game:s.gm||'혼자 또는 친구와 1~4인으로 대결해요. 난이도를 골라요.'")
    return h
