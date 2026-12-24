/* ================= 개념 훈련 (소수의 나눗셈 2~7차시) ================= */
const Man=(()=>{
  const KD={
   /* 두 수를 똑같이 10배씩 */
   ten:{init(S){S.x=0;S.y=0;},html:(m,S,U)=>U.card(`<div class="tnx"><b>${fm(m.a*10**Math.max(0,S.x-m.i),Math.max(0,m.i-S.x))}</b><i>÷</i><b>${fm(m.b*10**Math.max(0,S.y-m.j),Math.max(0,m.j-S.y))}</b></div><p class="ctx">처음 식: ${fx(m.a,m.i)} ÷ ${fx(m.b,m.j)}</p>`)+`<div class="nbt n2"><button data-s="x">왼쪽 10배<br><small>${S.x}번</small></button><button data-s="y">오른쪽 10배<br><small>${S.y}번</small></button></div><div class="hopbtn"><button class="gbtn g" data-ok>몫이 같은 식!</button><button class="gbtn" data-z>처음부터</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-s]');if(b){const k=b.dataset.s;if(S[k]>3)return;S[k]++;beep(500+S[k]*80,.07,'triangle',.06);A.redraw();return;}if(e.target.closest('[data-z]')){S.x=S.y=0;A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.x!==S.y)A.miss('두 수를 <b>똑같이</b> 옮겨야 몫이 그대로예요!');else if(S.y<m.j)A.miss('나누는 수가 아직 <b>자연수가 아니에요</b>. 한 번 더!');else A.pass();}},
   /* 하나씩 나누어 주기 */
   give:{init(S){S.k=0;},html:(m,S,U)=>{const f=Math.floor(m.a/(m.n*10)),r=m.a-m.n*10*S.k;return U.card(`<div class="qtl">${fx(m.a,1)} ${m.u}를 ${m.n} ${m.u}씩</div><div class="gvw"><div class="tk"><i style="height:${r/m.a*100}%"></i><b>${fm(r,1)}</b></div><div class="cps">${Array.from({length:S.k},()=>`<span>${m.n}</span>`).join('')}</div></div>`)+(S.k<f?`<div class="hopbtn"><button class="gbtn g" data-t>${m.n} ${m.u} 담기</button></div>`:`<div class="qbig">${f}병을 채우고 남은 양은?</div><div class="mopts">${m.o.map(x=>`<button data-x="${x[1]?1:0}">${x[0]}</button>`).join('')}</div>`);},
     click(e,m,S,A){if(e.target.closest('[data-t]')){S.k++;chord([480+S.k*50,640+S.k*50],.08,'triangle',.06,50);A.redraw();return;}const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='1')A.pass();else A.miss(m.no);}}};
  const LES={
   man:{title:'2~3차시 · 자릿수가 같은 소수의 나눗셈',ms:[
    {k:'steps',g:'rabbit',txt:'밧줄 <b>2.4 m</b>를 <b>0.6 m</b>씩 잘라 섬을 묶어요.',st:()=>[{ask:'2.4 m는 0.1 m가 몇 개?',ans:'24개',opts:['4개','24개','240개'],hint:'1 m에는 0.1 m가 10개!'},{ask:'0.6 m는 0.1 m가 6개. 몇 도막일까요?',ans:'4도막',opts:['4도막','6도막','18도막'],hint:'24 ÷ 6!'}],bd:n=>scH('rope',n),note:'2.4 ÷ 0.6 = 24 ÷ 6 = 4. <b>두 수를 똑같이 10배</b> 하면 자연수의 나눗셈이 돼요.'},
    {k:'ten',g:'rat',a:36,i:1,b:4,j:1,txt:'<b>3.6 ÷ 0.4</b>를 자연수의 나눗셈으로 바꿔요.',note:'36 ÷ 4 = <b>9</b>. 10배 해도 몫은 그대로!'},
    {k:'ten',g:'bot',a:135,i:2,b:27,j:2,txt:'소수 두 자리 수는 몇 번 옮길까요?',note:'두 수를 <b>100배</b>! 135 ÷ 27 = 5'},
    {k:'q',g:'rabbit',gen:'sm',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'sm',D:1,txt:'마지막! 두 자리 소수도 도전!'}]},
   man2:{title:'4~5차시 · 자릿수가 다른 나눗셈, (자연수)÷(소수)',ms:[
    {k:'ten',g:'bot',a:338,i:2,b:13,j:1,txt:'<b>3.38 ÷ 1.3</b>, 자릿수가 달라요!',note:'나누는 수를 자연수로 만들면 돼요. 33.8 ÷ 13 = <b>2.6</b>'},
    {k:'steps',g:'rabbit',txt:'<b>6 ÷ 1.5</b>를 계산해요.',st:()=>[{ask:'두 수를 10배 하면?',ans:'60 ÷ 15',opts:['6 ÷ 15','60 ÷ 15','60 ÷ 1.5'],hint:'6도 10배 해야 해요!'},{ask:'몫은?',ans:'4',opts:['0.4','4','40'],hint:'15 × 4 = 60'}],bd:()=>'<div class="bigx">6 ÷ 1.5</div>',note:'자연수도 똑같이 10배! <b>6 → 60</b>처럼 0을 붙여요.'},
    {k:'q',g:'rat',gen:'df',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'bot',gen:'nd',D:1,txt:'자연수를 소수로 나누어요.'},{k:'q',g:'rabbit',gen:'df',D:1,txt:'마지막! 한 번 더!'}]},
   man3:{title:'6차시 · 몫을 반올림하기',ms:[
    {k:'steps',g:'rat',txt:'물 <b>5 L</b>를 <b>3명</b>이 똑같이 나누면?',st:()=>[{ask:'5 ÷ 3 = 1.666…은 끝이 날까요?',ans:'끝없이 계속돼요',opts:['끝없이 계속돼요','곧 끝나요'],hint:'6이 계속 나와요.'},{ask:'소수 첫째 자리까지 나타내려면 어느 자리를 볼까요?',ans:'소수 둘째 자리',opts:['소수 첫째 자리','소수 둘째 자리'],hint:'바로 아래 자리에서 반올림!'},{ask:'반올림하면?',ans:'1.7',opts:['1.6','1.7','2'],hint:'6은 5보다 크니까 올려요.'}],bd:()=>'<div class="bigx">5 ÷ 3 = 1.666…</div>',note:'몫이 간단히 떨어지지 않으면 <b>반올림</b>하여 나타내요. 구하려는 자리의 <b>바로 아래</b>를 봐요.'},
    {k:'q',g:'bot',gen:'rd',D:0,txt:'직접 반올림해 봐요.'},{k:'q',g:'rabbit',gen:'rd',D:1,txt:'어느 자리까지인지 잘 봐요!'},{k:'q',g:'rat',gen:'rd',D:1,txt:'마지막! 한 번 더!'}]},
   man4:{title:'7차시 · 나누어 주고 남는 양',ms:[
    {k:'steps',g:'rabbit',txt:'주스 <b>7.4 L</b>를 한 병에 <b>2 L</b>씩 담아요.',st:()=>[{ask:'가득 채운 병은 몇 병?',ans:'3병',opts:['3병','3.7병','4병'],hint:'병의 수는 자연수!'},{ask:'남는 주스는?',ans:'1.4 L',opts:['0.14 L','1.4 L','14 L'],hint:'7.4 − 6'}],bd:n=>scH('jug',n),note:'사람 수나 병의 수는 <b>자연수</b>까지만 구하고, 남는 양의 소수점은 <b>처음 수의 소수점</b>에 맞춰요.'},
    {k:'give',g:'rat',a:163,n:3,u:'L',txt:'직접 병에 담아 봐요.',o:[['1.3 L',1],['0.13 L',0],['13 L',0]],no:'16.3에서 3 × 5 = 15를 빼면?',note:'16.3 − 15 = <b>1.3 L</b>. 5병을 채우고 1.3 L가 남아요.'},
    {k:'q',g:'bot',gen:'rm',D:0,txt:'직접 구해 봐요.'},{k:'q',g:'rabbit',gen:'rm',D:1,txt:'조금 더 큰 수로!'},{k:'q',g:'rat',gen:'st',D:1,txt:'마지막! 바다 행성 이야기를 식으로!'}]}};
  return makeMan(LES,KD);})();
