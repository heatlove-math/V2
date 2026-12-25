/* ================= 개념 훈련 (비례식과 비례배분 2~7차시) ================= */
const Man=(()=>{
  const bars=(a,b)=>{const g=gcd_(a,b),x=a/g,y=b/g,R=(n,c)=>Array.from({length:n},(_,i)=>`<i style="background:${c};flex:${1}">${g}</i>`).join('');return `<div class="rbar"><div style="width:${100*x/Math.max(x,y)}%">${R(x,'#ff9a6a')}</div><div style="width:${100*y/Math.max(x,y)}%">${R(y,'#6fc8ff')}</div></div>`;};
  const KD={
   /* 두 수에 똑같이 곱하고 나누기 */
   mul:{init(S,m){S.a=m.a;S.b=m.b;},html:(m,S,U)=>U.card(`<div class="tnx"><b>${nf(S.a)}</b><i>:</i><b>${nf(S.b)}</b></div>${Number.isInteger(S.a)&&Number.isInteger(S.b)&&S.a/gcd_(S.a,S.b)<13&&S.b/gcd_(S.a,S.b)<13?bars(S.a,S.b):''}<p class="ctx">목표: <b>${m.goal}</b></p>`)+`<div class="nbt n3">${m.ops.map(o=>`<button data-op="${o}">${o[0]==='*'?'× ':'÷ '}${o.slice(1)}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn g" data-ok>완성!</button><button class="gbtn" data-z>처음부터</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-op]');if(b){const o=b.dataset.op,k=+o.slice(1),x=o[0]==='*'?S.a*k:S.a/k,y=o[0]==='*'?S.b*k:S.b/k;if(x>999||y>999)return;if(Math.abs(x*100-Math.round(x*100))>1e-6||Math.abs(y*100-Math.round(y*100))>1e-6){A.miss('두 수가 <b>모두 나누어떨어지는 수</b>를 골라요!');return;}S.a=+x.toFixed(2);S.b=+y.toFixed(2);chord([520,700],.08,'triangle',.06,50);A.redraw();return;}if(e.target.closest('[data-z]')){S.a=m.a;S.b=m.b;A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.a===m.x&&S.b===m.y)A.pass();else A.miss(m.no);}},
   /* 외항과 내항 찾기 */
   cross:{init(S){S.on=[];S.st=0;},html:(m,S,U)=>{const T=m.t,W=S.st?[1,2]:[0,3];return U.card(`<div class="crs">${T.map((x,i)=>`<button data-i="${i}" class="${S.on.includes(i)?(i===0||i===3?'o':'n'):''}">${x}</button>${['<i>:</i>','<i>=</i>','<i>:</i>',''][i]}`).join('')}</div><p class="ctx">외항의 곱 <b>${S.on.includes(0)&&S.on.includes(3)?T[0]*T[3]:'?'}</b> · 내항의 곱 <b>${S.on.includes(1)&&S.on.includes(2)?T[1]*T[2]:'?'}</b></p>`)+(S.st<2?`<div class="qbig">${S.st?'안쪽에 있는 <b>내항</b> 두 개를 눌러요':'바깥쪽에 있는 <b>외항</b> 두 개를 눌러요'}</div>`:`<div class="hopbtn"><button class="gbtn g" data-ok>두 곱이 같아요!</button></div>`);},
     click(e,m,S,A){if(e.target.closest('[data-ok]')){A.pass();return;}const b=e.target.closest('[data-i]');if(!b||S.st>1)return;const i=+b.dataset.i,W=S.st?[1,2]:[0,3];if(S.on.includes(i))return;if(!W.includes(i)){A.miss(S.st?'내항은 <b>등호와 가까운 안쪽</b> 두 수예요!':'외항은 <b>양 끝</b>에 있는 두 수예요!');return;}S.on.push(i);beep(560+S.on.length*70,.08,'triangle',.06);if(S.on.length===2)S.st=1;if(S.on.length===4)S.st=2;A.redraw();}},
   /* 묶음으로 나누어 주기 */
   deal:{init(S){S.k=0;},html:(m,S,U)=>{const n=m.a+m.b,f=m.t/n,L=m.t-S.k*n,dots=(q,c)=>Array.from({length:q},()=>`<i style="background:${c}"></i>`).join('');return U.card(`<div class="qtl">열매 ${m.t}개를 <b>${m.a} : ${m.b}</b></div><div class="dl"><div><b>브라키오 ${S.k*m.a}</b><p>${dots(S.k*m.a,'#ff9a6a')}</p></div><div><b>트리케라 ${S.k*m.b}</b><p>${dots(S.k*m.b,'#6fc8ff')}</p></div></div><p class="ctx">남은 열매 <b>${L}개</b></p>`)+(S.k<f?`<div class="hopbtn"><button class="gbtn g" data-t>${m.a}개, ${m.b}개씩 주기</button></div>`:`<div class="qbig">브라키오의 몫은 전체의 얼마일까요?</div><div class="mopts">${m.o.map(x=>`<button data-x="${x[1]?1:0}">${FR5(...x[0])}</button>`).join('')}</div>`);},
     click(e,m,S,A){if(e.target.closest('[data-t]')){S.k++;chord([480+S.k*60,640+S.k*60],.08,'triangle',.06,50);A.redraw();return;}const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='1')A.pass();else A.miss(m.no);}}};
  const LES={
   man:{title:'2차시 · 비의 성질',ms:[
    {k:'steps',g:'rabbit',txt:'아기 공룡의 키와 몸길이는 <b>2 : 3</b>이에요.',st:()=>[{ask:'모양이 그대로 커지려면?',ans:'둘 다 똑같이 곱해요',opts:['둘 다 똑같이 곱해요','키만 곱해요'],hint:'키만 커지면 모양이 이상해져요!'},{ask:'둘 다 2배 하면 키와 몸길이의 비는?',ans:'4 : 6',opts:['4 : 3','4 : 6','2 : 6'],hint:'2 × 2, 3 × 2'}],bd:n=>scH('grow',n),note:'비의 두 수에 <b>0이 아닌 같은 수</b>를 곱하거나 나누어도 비율은 같아요.'},
    {k:'mul',g:'rat',a:2,b:3,x:12,y:18,goal:'12 : 18',ops:['*2','*3','*5'],no:'아직 12 : 18이 아니에요. 2에 얼마를 곱하면 12일까요?',txt:'<b>2 : 3</b>을 <b>12 : 18</b>로 키워요.',note:'2 : 3 = 12 : 18. 두 수에 똑같이 <b>6</b>을 곱했어요.'},
    {k:'q',g:'bot',gen:'pr',D:0,txt:'비율이 같은 비를 골라요.'},{k:'q',g:'rabbit',gen:'pr',D:1,txt:'마지막! 한 번 더!'}]},
   man2:{title:'3차시 · 간단한 자연수의 비',ms:[
    {k:'mul',g:'bot',a:24,b:36,x:2,y:3,goal:'가장 간단한 비',ops:['/2','/3','/5'],no:'아직 더 나눌 수 있어요!',txt:'<b>24 : 36</b>을 가장 간단하게 줄여요.',note:'24와 36의 최대공약수 <b>12</b>로 나누면 한 번에 2 : 3!'},
    {k:'mul',g:'rat',a:.6,b:1.5,x:2,y:5,goal:'가장 간단한 자연수의 비',ops:['*10','/3','/2'],no:'먼저 10을 곱해 <b>자연수</b>로, 그다음 더 나누어 봐요!',txt:'<b>0.6 : 1.5</b>는 먼저 자연수로 바꿔요.',note:'10을 곱하면 6 : 15, 3으로 나누면 <b>2 : 5</b>'},
    {k:'steps',g:'rabbit',txt:`${FR5(1,2)} : ${FR5(2,3)}는 어떻게 할까요?`,st:()=>[{ask:'두 분수에 똑같이 곱하면 좋은 수는?',ans:'6',opts:['5','6','1'],hint:'분모 2와 3의 공배수!'},{ask:'6을 곱하면?',ans:'3 : 4',opts:['3 : 4','4 : 3','1 : 2'],hint:'1⁄2의 6배는 3, 2⁄3의 6배는 4'}],bd:()=>`<div class="bigx">${FR5(1,2)} : ${FR5(2,3)}</div>`,note:'분수의 비는 <b>분모의 공배수</b>를 곱해요.'},
    {k:'q',g:'bot',gen:'si',D:1,txt:'직접 풀어 봐요.'},{k:'q',g:'rat',gen:'si',D:1,txt:'마지막! 한 번 더!'}]},
   man3:{title:'4~5차시 · 비례식과 비례식의 성질',ms:[
    {k:'cross',g:'rabbit',t:[3,4,6,8],txt:'비율이 같은 두 비를 등호로 이으면 <b>비례식</b>!',note:'3 × 8 = 24, 4 × 6 = 24. <b>외항의 곱과 내항의 곱은 같아요.</b>'},
    {k:'q',g:'rat',gen:'eq',D:0,txt:'두 곱이 같은 식을 찾아요.'},
    {k:'steps',g:'bot',txt:'<b>5 : 2 = 15 : □</b>에서 □를 구해요.',st:()=>[{ask:'내항의 곱은?',ans:'30',opts:['10','30','75'],hint:'2 × 15'},{ask:'5 × □ = 30, □는?',ans:'6',opts:['5','6','12'],hint:'30 ÷ 5'}],bd:()=>`<div class="bigx">5 : 2 = 15 : ${sq()}</div>`,note:'외항의 곱 = 내항의 곱. 이것만 알면 <b>□</b>를 구할 수 있어요.'},
    {k:'q',g:'rabbit',gen:'un',D:0,txt:'직접 구해 봐요.'},{k:'q',g:'rat',gen:'un',D:1,txt:'마지막! □가 앞에 있을 수도 있어요.'}]},
   man4:{title:'6차시 · 비례식의 활용',ms:[
    {k:'steps',g:'bot',txt:'공룡 열차가 <b>3분</b>에 <b>5 km</b>를 달려요. <b>12분</b>에는?',st:()=>[{ask:'알맞은 비례식은?',ans:'3 : 5 = 12 : □',opts:['3 : 5 = 12 : □','3 : 5 = □ : 12'],hint:'(시간) : (거리) 순서를 똑같이!'},{ask:'□는?',ans:'20',opts:['14','20','60'],hint:'5 × 12 = 60, 60 ÷ 3'}],bd:()=>'<div class="qtl">3분 → 5 km<br>12분 → <b>?</b> km</div>',note:'구하는 것을 □로 놓고, <b>같은 순서</b>로 비례식을 세워요.'},
    {k:'q',g:'rat',gen:'us',D:0,txt:'식을 세워 풀어 봐요.'},{k:'q',g:'rabbit',gen:'us',D:1,txt:'순서를 잘 지켜요!'},{k:'q',g:'bot',gen:'us',D:1,txt:'마지막! 한 번 더!'}]},
   man5:{title:'7차시 · 비례배분',ms:[
    {k:'deal',g:'rabbit',a:3,b:2,t:15,txt:'열매 <b>15개</b>를 <b>3 : 2</b>로 나누어 줘요.',o:[[[3,5],1],[[3,2],0],[[2,5],0]],no:'한 묶음은 3 + 2 = 5개예요. 그중 3개!',note:`15 × ${FR5(3,5)} = <b>9개</b>. 전체를 주어진 비로 나누는 것이 <b>비례배분</b>이에요.`},
    {k:'steps',g:'rat',txt:'꿀 <b>200 g</b>을 <b>1 : 3</b>으로 나누어요.',st:()=>[{ask:'전체를 몇으로 나눈 것과 같을까요?',ans:'4',opts:['3','4','200'],hint:'1 + 3'},{ask:'큰 쪽은 몇 g?',ans:'150 g',opts:['50 g','100 g','150 g'],hint:'200의 3⁄4'}],bd:n=>scH('share',n),note:'두 몫을 더하면 <b>처음 전체</b>! 50 + 150 = 200으로 확인해요.'},
    {k:'q',g:'bot',gen:'dv',D:0,txt:'직접 나누어 봐요.'},{k:'q',g:'rabbit',gen:'dv',D:1,txt:'마지막! 한 번 더!'}]}};
  return makeMan(LES,KD);})();
