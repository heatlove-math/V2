/* ================= 개념 익히기 (3학년 2학기 1단원 2~9차시) ================= */
const Man=(()=>{
  const KD={
   /* 세로셈: 일의 자리부터 숫자를 눌러 넣는다 */
   col:{init(S,m){S.i=0;S.r=[];S.c=0;},html(m,S,U){const D=String(m.a).split('').map(Number),n=D.length,p=n-1-S.r.length,A=String(m.a*m.b),done=S.r.length>=A.length,cur=p>=0?D[p]:0;return U.card(`<div class="vk3"><div class="cy">${D.map((_,i)=>`<i>${S.c&&i===p?S.c:''}</i>`).join('')}</div><div class="ro">${D.map((d,i)=>`<b class="${i===p?'on':''}">${d}</b>`).join('')}</div><div class="ro"><em>×</em>${D.map((_,i)=>`<b>${i===n-1?m.b:''}</b>`).join('')}</div><hr><div class="ro rs">${Array(Math.max(0,A.length-S.r.length)).fill(0).map((_,i,L)=>`<b class="${i===L.length-1?'bx':''}">${i===L.length-1?'?':''}</b>`).join('')}${[...S.r].reverse().map(d=>`<b>${d}</b>`).join('')}</div></div><p class="ctx">${done?'다 풀었어요!':p>=0?`${cur} × ${m.b}${S.c?` + ${S.c}`:''} 의 <b>일의 자리 숫자</b>는?`:`마지막으로 올림한 <b>${S.c}</b>${jj(S.c,'을','를')} 써요`}</p>`)+`<div class="kp3">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button data-n="${k}">${k}</button>`).join('')}</div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-n]');if(!b)return;const D=String(m.a).split('').map(Number),p=D.length-1-S.r.length,v=(p>=0?D[p]*m.b:0)+S.c,k=+b.dataset.n;if(k!==v%10){A.miss(p>=0?`${D[p]} × ${m.b} = ${D[p]*m.b}${S.c?`, 올림 ${S.c}${jj(S.c,'을','를')} 더하면 ${v}`:''}! 일의 자리 숫자만 써요.`:`올림한 수 ${S.c}${jj(S.c,'을','를')} 그대로 써요.`);return;}S.r.push(k);S.c=Math.floor(v/10);beep(560+S.r.length*90,.09,'triangle',.07);if(S.r.length===String(m.a*m.b).length)A.pass();else{A.redraw();if(S.c)A.fb(`${v}${jj(v,'이니까','니까')} ${k}${jj(k,'을','를')} 쓰고 <b>${S.c}</b>${jj(S.c,'을','를')} 올려요!`);}}},
   /* 넓이로 나누어 곱하기 */
   are:{init(S,m){S.on=[];},html(m,S,U){const N=(m.a>9?2:1)*(m.b>9?2:1),all=S.on.length>=N;return U.card(`<div class="qtl">${m.a} × ${m.b}</div>${areaS(m.a,m.b,{on:S.on,h:170,x:'id="mSvg"'})}<p class="ctx">${all?'네모의 수를 모두 더하면?':'네모를 하나씩 눌러 곱해 봐요'}</p>`)+(all?`<div class="hopbtn">${m.o.map(x=>`<button class="gbtn b" data-v="${x}">${x}</button>`).join('')}</div>`:'');},
     click(e,m,S,A){const v=e.target.closest('[data-v]');if(v){if(+v.dataset.v===m.a*m.b)A.pass();else A.miss('네모 안의 수를 큰 수부터 차례로 더해 봐요.');return;}const q=e.target.closest('[data-i]');if(!q)return;const i=+q.dataset.i;if(S.on.includes(i))return;S.on.push(i);Fx('swish',.4);beep(480+S.on.length*110,.1,'triangle',.07);A.redraw();}}};
  const LES={
   man:{title:'2~5차시 · 큰 수 곱하기',ms:[
    {k:'steps',g:'rabbit',txt:'고래 3마리가 엽전을 234개씩 날라요.',st:()=>[{ask:'모두 몇 개인지 구하는 식은?',ans:'234 × 3',opts:['234 × 3','234 + 3','234 − 3'],hint:'234개씩 3묶음!'},{ask:'100개 상자는 모두 몇 개?',ans:'6개',opts:['6개','2개','9개'],hint:'2상자씩 3줄이에요.'},{ask:'600 + 90 + 12는?',ans:'702',opts:['702','692','6912'],hint:'600 + 90 = 690, 12를 더해요.'}],bd:n=>scH('tri',n),note:'백, 십, 일로 <b>나누어 곱하고</b> 더하면 234 × 3 = <b>702</b>!'},
    {k:'col',g:'rat',a:213,b:3,txt:'세로로 써서 일의 자리부터 곱해요.',note:'3×3=9, 1×3=3, 2×3=6이니까 <b>639</b>!'},
    {k:'col',g:'bot',a:247,b:3,txt:'10이 넘으면 윗자리로 올려요.',note:'7×3=21! <b>1을 쓰고 2를 올려요</b>. 답은 <b>741</b>'},
    {k:'q',g:'rabbit',gen:'t1',D:0,txt:'세 자리 수를 곱해 봐요.'},
    {k:'steps',g:'rat',txt:'조개가 30개씩 4줄 있어요.',st:()=>[{ask:'10개 묶음은 모두 몇 개?',ans:'12개',opts:['12개','7개','40개'],hint:'3묶음씩 4줄이에요.'},{ask:'30 × 4는 얼마일까요?',ans:'120',opts:['120','12','1200'],hint:'10이 12개면?'}],bd:n=>scH('ten',n),note:'<b>3 × 4 = 12</b>를 구하고 0을 붙여요. 20 × 30은 0을 <b>두 개</b>!'},
    {k:'q',g:'bot',gen:'t2',D:1,txt:'마지막! 몇십을 곱해 봐요.'}]},
   man2:{title:'6~9차시 · 두 자리 곱하기',ms:[
    {k:'steps',g:'rat',txt:'진주를 13개씩 12줄로 놓았어요.',st:()=>[{ask:'큰 네모에는 진주가 몇 개?',ans:'100개',opts:['100개','20개','10개'],hint:'10개씩 10줄!'},{ask:'100 + 30 + 20 + 6은?',ans:'156',opts:['156','106','1326'],hint:'큰 수부터 더해요.'}],bd:n=>scH('are',n),note:'가로와 세로를 <b>십과 일로 나누면</b> 쉬워요. 13 × 12 = <b>156</b>'},
    {k:'are',g:'rabbit',a:24,b:7,o:[168,148,1428],txt:'24를 20과 4로 나누어 곱해요.',note:'20×7=140, 4×7=28! 더하면 <b>168</b>'},
    {k:'are',g:'bot',a:23,b:14,o:[322,212,230],txt:'이번에는 네 부분으로 나눠요.',note:'200 + 30 + 80 + 12 = <b>322</b>!'},
    {k:'q',g:'rat',gen:'t4',D:0,txt:'두 자리 수끼리 곱해 봐요.'},
    {k:'q',g:'rabbit',gen:'es',D:0,txt:'정확히 구하지 않고 어림해 봐요.'},{k:'q',g:'bot',gen:'st',D:0,txt:'마지막! 이야기를 식으로 바꿔요.'}]}};
  return makeMan(LES,KD);})();
