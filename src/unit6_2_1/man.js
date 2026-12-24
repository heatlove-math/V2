/* ================= 개념 훈련 (분수의 나눗셈 2~7차시) ================= */
const Man=(()=>{
  const KD={
   /* s 칸씩 덜어 내며 세기 */
   lay:{init(S){S.k=0;},html:(m,S,U)=>{const f=Math.floor(m.a/m.s),r=m.a-m.s*S.k;return U.card(`<div class="qtl">${m.q}</div>${barD(m.a,m.d,m.s,S.k)}<p class="ctx">${S.k?`<b>${S.k}번</b> 덜어 냈어요. ${r?`${r}칸 남음`:'다 덜었어요!'}`:`한 번에 <b>${m.s}칸</b>씩!`}</p>`)+(S.k<f?`<div class="hopbtn"><button class="gbtn g" data-t>${m.s}칸 덜어 내기</button></div>`:`<div class="qbig">${r?`남은 ${r}칸은 한 번(${m.s}칸)의 얼마?`:'몇 번 덜어 냈나요?'}</div><div class="mopts">${m.o.map(x=>`<button data-x="${x[1]?1:0}">${x[0]}</button>`).join('')}</div>`);},
     click(e,m,S,A){if(e.target.closest('[data-t]')){S.k++;chord([480+S.k*50,640+S.k*50],.08,'triangle',.06,50);A.redraw();return;}const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='1')A.pass();else A.miss(m.no);}},
   /* 두 분수를 통분: 분모 배수 고르기 */
   com:{init(S,m){S.x=1;S.y=1;},html:(m,S,U)=>{const [a,b]=m.p,[c,d]=m.r;return U.card(`<div class="qtl">${m.q}</div><div class="cmr"><span>${fr(a*S.x,b*S.x)}</span>${barD(a*S.x,b*S.x,1,0,200)}</div><div class="cmr"><span>${fr(c*S.y,d*S.y)}</span>${barD(c*S.y,d*S.y,1,0,200)}</div>`)+`<div class="cutb"><button data-s="x" data-d="-1">−</button><span>${fr(a,b)} × <b>${S.x}배</b></span><button data-s="x" data-d="1">＋</button></div><div class="cutb"><button data-s="y" data-d="-1">−</button><span>${fr(c,d)} × <b>${S.y}배</b></span><button data-s="y" data-d="1">＋</button></div><div class="hopbtn"><button class="gbtn g" data-ok>칸의 크기가 같아요!</button></div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-s]');if(b){const k=b.dataset.s;S[k]=Math.max(1,Math.min(6,S[k]+ +b.dataset.d));beep(440+S[k]*60,.06,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const u=m.p[1]*S.x,w=m.r[1]*S.y;if(u!==w)A.miss(`분모가 ${u}와 ${w}! <b>같아지게</b> 맞춰요.`.replace(/(\d+)와/,(z,n)=>jo(n,'과','와')));else A.pass();}},
   /* 눌러서 뒤집기 */
   flip:{init(S){S.o=0;S.a=0;S.b=0;},html:(m,S,U)=>U.card(`<div class="flx"><button data-f="a">${raw(S.a?[m.p[1],m.p[0]]:m.p)}</button><button data-f="o" class="op">${S.o?'×':'÷'}</button><button data-f="b">${raw(S.b?[m.r[1],m.r[0]]:m.r)}</button></div>`)+`<p class="mtip">누르면 바뀌어요. <b>${raw(m.p)} ÷ ${raw(m.r)}</b>과 같은 곱셈식으로!</p><div class="hopbtn"><button class="gbtn g" data-ok>완성!</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-f]');if(b){const k=b.dataset.f;S[k]=1-S[k];beep(500,.06,'triangle',.06);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(!S.o)A.miss('먼저 <b>÷를 ×로</b> 바꾸어요.');else if(S.a)A.miss('<b>앞의 수</b>는 그대로 두어요!');else if(!S.b)A.miss('나누는 분수의 <b>분모와 분자</b>를 바꾸어요.');else A.pass();}}};
  const LES={
   man:{title:'2~3차시 · 분모가 같은 (분수)÷(분수)',ms:[
    {k:'steps',g:'rabbit',txt:`별 연료 ${fr(6,7)} L를 한 번에 ${fr(2,7)} L씩 써요.`,st:()=>[{ask:`${fr(6,7)}은 ${fr(1,7)}이 몇 개?`,ans:'6개',opts:['2개','6개','7개'],hint:'분자를 봐요!'},{ask:'2개씩 덜어 내면 몇 번?',ans:'3번',opts:['3번','4번','12번'],hint:'6 ÷ 2!'}],bd:n=>scH('meas',n),note:`${fr(6,7)} ÷ ${fr(2,7)} = 6 ÷ 2 = 3. 분모가 같으면 <b>분자끼리</b> 나누어요.`},
    {k:'lay',g:'rat',a:8,d:9,s:2,q:`${fr(8,9)} ÷ ${fr(2,9)}`,txt:'직접 덜어 내며 세어 봐요.',o:[['4번',1],['6번',0],['16번',0]],no:'덜어 낸 횟수를 다시 세어 봐요!',note:`8 ÷ 2 = 4, 그래서 ${fr(8,9)} ÷ ${fr(2,9)} = <b>4</b>`},
    {k:'lay',g:'bot',a:7,d:8,s:3,q:`${fr(7,8)} ÷ ${fr(3,8)}`,txt:'딱 나누어떨어지지 않으면?',o:[[fr(1,3),1],[fr(1,8),0],[fr(3,1),0]],no:'한 번에 3칸! 남은 1칸은 3칸 중 1칸이에요.',note:`2번과 ${fr(1,3)}번! 7 ÷ 3 = ${fr(7,3)} = <b>${mxr(2,1,3)}</b>`},
    {k:'q',g:'rabbit',gen:'sm',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'sm',D:1,txt:'마지막! 몫이 분수가 될 수도 있어요.'}]},
   man2:{title:'4차시 · 분모가 다른 (분수)÷(분수)',ms:[
    {k:'com',g:'rat',p:[3,4],r:[1,8],q:'칸의 크기를 <b>같게</b> 맞춰요',txt:'분모가 다르면 칸의 크기가 달라 셀 수 없어요!',note:`${fr(3,4)} = ${fr(6,8)}. 이제 ${fr(6,8)} ÷ ${fr(1,8)} = 6 ÷ 1 = <b>6</b>`},
    {k:'steps',g:'bot',txt:`이번에는 ${fr(2,3)} ÷ ${fr(3,5)}!`,st:()=>[{ask:'통분하면?',ans:`${fr(10,15)} ÷ ${fr(9,15)}`,opts:[`${fr(10,15)} ÷ ${fr(9,15)}`,`${fr(2,15)} ÷ ${fr(3,15)}`],hint:'3과 5의 최소공배수는 15!'},{ask:'분자끼리 나누면?',ans:mxr(1,1,9),opts:[mxr(1,1,9),fr(9,10),mxr(1,1,15)],hint:'10 ÷ 9'}],bd:()=>`<div class="bigx">${fr(2,3)} ÷ ${fr(3,5)}</div>`,note:'분모가 다르면 <b>통분한 다음 분자끼리</b> 나누어요.'},
    {k:'q',g:'rabbit',gen:'df',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'df',D:1,txt:'마지막! 한 번 더!'}]},
   man3:{title:'5~6차시 · 곱셈으로 바꾸기',ms:[
    {k:'steps',g:'rabbit',txt:`광석 6 kg을 캐는 데 ${fr(3,4)}시간이 걸려요. 1시간에는?`,st:()=>[{ask:`${fr(1,4)}시간에 캐는 양은?`,ans:'2 kg',opts:['2 kg','3 kg','18 kg'],hint:'6을 3으로 나누어요.'},{ask:'1시간에 캐는 양은?',ans:'8 kg',opts:['4 kg','6 kg','8 kg'],hint:`${fr(1,4)}시간이 4번이니까 2 × 4!`}],bd:n=>scH('whole',n),note:`6 ÷ ${fr(3,4)} = (6 ÷ 3) × 4 = 8. <b>분자로 나누고 분모를 곱해요</b>.`},
    {k:'flip',g:'rat',p:[2,5],r:[3,4],txt:'÷ 3 × 4는 한 번에 <b>× 4/3</b>과 같아요!'.replace('4/3',fr(4,3)),note:`${fr(2,5)} ÷ ${fr(3,4)} = ${fr(2,5)} × ${fr(4,3)}. <b>÷를 ×로, 나누는 분수의 분모와 분자를 바꾸어요</b>.`},
    {k:'flip',g:'bot',p:[5,1],r:[2,3],txt:'자연수도 똑같아요. 한 번 더!',note:`5 ÷ ${fr(2,3)} = 5 × ${fr(3,2)} = ${fr(15,2)} = ${mxr(7,1,2)}`},
    {k:'q',g:'rabbit',gen:'nf',D:1,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'fl',D:1,txt:'마지막! 바른 곱셈식을 골라요.'}]},
   man4:{title:'7차시 · (대분수)÷(분수)',ms:[
    {k:'steps',g:'bot',txt:`${mxr(1,3,4)} ÷ ${fr(2,3)}를 구해요.`,st:()=>[{ask:'가장 먼저 할 일은?',ans:'가분수로 바꾸기',opts:['가분수로 바꾸기','자연수끼리 나누기'],hint:'대분수 그대로는 곱하기 어려워요.'},{ask:`${mxr(1,3,4)}을 가분수로?`,ans:fr(7,4),opts:[fr(7,4),fr(13,4),fr(4,7)],hint:'1 × 4 + 3!'},{ask:`${fr(7,4)} ÷ ${fr(2,3)}은?`,ans:fr(21,8),opts:[fr(21,8),fr(14,12),fr(8,21)],hint:`${fr(7,4)} × ${fr(3,2)}`},{ask:'대분수로 나타내면?',ans:mxr(2,5,8),opts:[mxr(2,5,8),mxr(2,1,8),mxr(3,5,8)],hint:'21 ÷ 8 = 2 … 5'}],bd:()=>`<div class="bigx">${mxr(1,3,4)} ÷ ${fr(2,3)}</div>`,note:'대분수는 <b>가분수로</b> 바꾼 다음 곱셈으로 계산해요.'},
    {k:'q',g:'rabbit',gen:'mf',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'mf',D:1,txt:'조금 더 어려운 수로!'},{k:'q',g:'bot',gen:'st',D:1,txt:'마지막! 광산 이야기를 식으로 바꿔요.'}]}};
  return makeMan(LES,KD);})();
