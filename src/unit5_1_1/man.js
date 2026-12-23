/* ================= 개념 파일 (혼합 계산 1~5차시) ================= */
const Man=(()=>{
  const chipH=(t,S)=>t.map((x,i)=>isN(x)?`<b>${x}</b>`:x==='('||x===')'?`<u>${x}</u>`:`<button data-i="${i}" class="p${'+−×÷'.indexOf(x)}${S.bad===i?' bad':''}" aria-label="${x} 계산하기">${x}</button>`).join('');
  const KD={
   /* 순서대로 기호를 눌러 식 줄이기 */
   order:{init(S,m){S.t=tok(m.e);S.L=[];S.bad=-1;},html:(m,S,U)=>U.card(`<div class="wk big">${S.L.map((q,k)=>`<span>${k?'= ':''}${exH(q.t,q.i,'s')}<em>${'①②③④⑤'[k]}</em></span>`).join('')}<span class="live">${S.L.length?'= ':''}<span class="xp tapx">${chipH(S.t,S)}</span></span></div>`)+(S.t.length>1?`<p class="mtip">지금 계산할 <b>기호</b>를 눌러요!</p>`:''),
     click(e,m,S,A){const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i,t=S.t;if(!ready(t).includes(i)){S.bad=i;A.redraw();A.miss(whyNot(t,i));setTimeout(()=>{S.bad=-1;},500);return;}S.bad=-1;S.L.push({t,i});S.t=redu(t,i);chord([520+S.L.length*90,700+S.L.length*90],.09,'triangle',.06,60);A.redraw();A.fb(`${t[i-1]} ${t[i]} ${t[i+1]} = <b>${S.t.length>1?ap(t[i-1],t[i],t[i+1]):S.t[0]}</b>`);if(S.t.length===1){A.redraw();A.pass();}}},
   /* 이야기를 읽고 카드로 식 만들기 */
   make:{init(S,m){S.p=[];},html:(m,S,U)=>U.card(`${m.sc?scH(m.sc):''}<span class="wq">${m.s}</span><div class="mk5">${S.p.length?S.p.map(k=>`<b class="${/\d/.test(m.c[k])?'':'op'}">${m.c[k].replace('-','−')}</b>`).join(''):'<small>카드를 차례로 눌러 식을 만들어요</small>'}</div>`)+`<div class="mkc">${m.c.map((x,k)=>`<button data-k="${k}" ${S.p.includes(k)?'disabled':''} class="${/\d/.test(x)?'':'op'}">${x.replace('-','−')}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn ghost" data-bk ${S.p.length?'':'disabled'}>하나 지우기</button><button class="gbtn g" data-ok ${S.p.length>2?'':'disabled'}>이 식이에요!</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-k]');if(b){S.p.push(+b.dataset.k);beep(480+S.p.length*40,.06,'triangle',.05);A.redraw();return;}if(e.target.closest('[data-bk]')){S.p.pop();beep(300,.06,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const s=S.p.map(k=>m.c[k]).join('');if(m.a.includes(s)){A.fb(`<b>${str(tok(s))} = ${evalT(tok(s))}</b>`);A.pass();return;}const no=(m.no||{})[s];A.miss(no||m.hint);}},
   /* 괄호를 옮겨 목표 값 만들기 */
   par:{init(S,m){S.k=0;},html:(m,S,U)=>{const t=tok(m.f[S.k]);return U.card(`${exH(t)}<div class="parv"><span>지금 값 <b>${evalT(t)}</b></span><span class="tg">목표 <b>${m.v}</b></span></div>`)+`<div class="mopts col">${m.f.map((f,k)=>`<button data-p="${k}" class="${k===S.k?'sel':''}">${str(tok(f))}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn g" data-ok>목표와 같아요!</button></div>`;},
     click(e,m,S,A){const p=e.target.closest('[data-p]');if(p){S.k=+p.dataset.p;beep(520+S.k*80,.07,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const v=evalT(tok(m.f[S.k]));if(v===m.v)A.pass();else A.miss(`지금은 ${ye(v)}. ( )를 다른 곳에 넣어 봐요.`);}}};
  const ST=(e,n)=>{const S=stepsOf(tok(e));return `<div class="wk big">${S.slice(0,n+1).map((q,k)=>`<span>${k?'= ':''}${exH(q.t,k<n?q.i:-9,'s')}</span>`).join('')}${n>=S.length?`<span>= <b class="fin">${evalT(tok(e))}</b></span>`:''}</div>`;};
  const LES={
   man:{title:'1차시 · 덧셈과 뺄셈',ms:[
    {k:'steps',g:'rabbit',txt:'첫 단서! 괴도가 탄 버스예요. 몇 명이 타고 있는지 하나의 식으로 나타내요.',st:()=>[{ask:'28명에서 9명이 내리고 5명이 탔어요. 하나의 식은?',ans:'28 − 9 + 5',opts:['28 − 9 + 5','28 + 9 − 5','28 − (9 + 5)'],hint:'내린 사람은 빼고, 탄 사람은 더해요.'},{ask:'무엇을 먼저 계산할까요?',ans:'28 − 9',opts:['28 − 9','9 + 5'],hint:'일이 일어난 차례대로, 앞에서부터 해요.'},{ask:'지금 버스에 탄 사람은?',ans:'24명',opts:['14명','24명','32명'],hint:'19 + 5를 계산해요.'}],bd:n=>scH('bus',n)+(n?ST('28-9+5',n-1):''),note:'덧셈과 뺄셈이 섞이면 <b>앞에서부터 차례로</b>! 28 − 9 + 5 = 19 + 5 = <b>24</b>'},
    {k:'order',g:'bot',e:'35-17+8',txt:'직접 해 봐요. 먼저 계산할 <b>기호</b>부터 눌러요!',note:'뒤의 17 + 8을 먼저 하면 10이 되어 버려요. <b>앞에서부터</b> 해야 26!'},
    {k:'make',sc:'choco',g:'rat',s:'초콜릿이 <b>20개</b> 있었어요. 동생에게 <b>6개</b>, 친구에게 <b>5개</b>를 주었어요. ( )를 써서 하나의 식으로 나타내요.',c:['20','-','(','6','+','5',')'],a:['20-(6+5)','20-(5+6)'],hint:'준 초콜릿 6 + 5를 <b>( )로 묶어</b> 한꺼번에 빼요.',no:{'20-6+5':'그러면 5개를 도로 받은 게 돼요. 준 것을 ( )로 묶어요!'},txt:'이번엔 <b>한꺼번에</b> 빼는 식이에요.',note:'( )가 있으면 <b>( ) 안을 먼저</b>! 20 − (6 + 5) = 20 − 11 = <b>9</b>'},
    {k:'order',g:'rabbit',e:'40-(12+9)+6',txt:'괄호가 있는 식의 순서를 찾아요.',note:'( ) 안 → 그다음은 앞에서부터! 40 − 21 + 6 = <b>25</b>'},
    {k:'par',g:'rat',f:['15-7+3','(15-7)+3','15-(7+3)'],v:5,txt:'마지막! ( )를 어디에 넣어야 <b>5</b>가 될까요?',note:'같은 수, 같은 기호라도 ( )가 <b>어디 있느냐</b>에 따라 값이 달라져요!'}]},
   man2:{title:'2차시 · 곱셈과 나눗셈',ms:[
    {k:'steps',g:'rat',txt:'괴도가 과자 상자를 두고 갔어요!',st:()=>[{ask:'한 상자에 6개씩 4상자를 3명이 똑같이 나누면?',ans:'6 × 4 ÷ 3',opts:['6 × 4 ÷ 3','6 ÷ 3 + 4','6 × (4 + 3)'],hint:'모두 몇 개인지 곱하고, 3명으로 나누어요.'},{ask:'먼저 계산할 곳은?',ans:'6 × 4',opts:['6 × 4','4 ÷ 3'],hint:'곱셈과 나눗셈도 앞에서부터!'},{ask:'한 명이 몇 개씩?',ans:'8개',opts:['6개','8개','12개'],hint:'24 ÷ 3을 계산해요.'}],bd:n=>scH('snack',n)+(n?ST('6×4÷3',n-1):''),note:'곱셈과 나눗셈이 섞이면 <b>앞에서부터 차례로</b> 계산해요. 24 ÷ 3 = <b>8</b>'},
    {k:'order',g:'bot',e:'48÷6×2',txt:'먼저 계산할 기호부터 눌러요.',note:'48 ÷ 6 = 8, 8 × 2 = <b>16</b>. 곱셈이 먼저가 아니라 <b>앞에 있는 것</b>이 먼저!'},
    {k:'make',sc:'note',g:'rabbit',s:'공책 <b>48권</b>을 한 모둠에 <b>6명씩 2모둠</b>에 똑같이 나누어 주려고 해요. 한 명이 몇 권인지 하나의 식으로 나타내요.',c:['48','÷','(','6','×','2',')'],a:['48÷(6×2)','48÷(2×6)'],hint:'모두 몇 명인지 <b>6 × 2</b>를 ( )로 묶어요.',no:{'48÷6×2':'앞에서부터 하면 16권! 12명에게 16권씩은 줄 수 없어요. ( )가 필요해요.'},txt:'수는 같은데 이야기가 달라요.',note:'48 ÷ (6 × 2) = 48 ÷ 12 = <b>4</b>. 괄호가 없을 때(16)와 달라요!'},
    {k:'par',g:'rat',f:['24÷4×2','(24÷4)×2','24÷(4×2)'],v:3,txt:'( )를 어디에 넣어야 <b>3</b>이 될까요?',note:'24 ÷ (4 × 2) = 24 ÷ 8 = <b>3</b>'},
    {k:'q',g:'rabbit',gen:'md',D:1,txt:'마지막! 순서를 지켜 계산해요.'}]},
   man3:{title:'3차시 · 덧·뺄·곱셈',ms:[
    {k:'steps',g:'rabbit',txt:'사탕 봉지에 단서가 있어요.',st:()=>[{ask:'낱개 5개와 4개씩 든 봉지 3개. 하나의 식은?',ans:'5 + 4 × 3',opts:['5 + 4 × 3','(5 + 4) × 3','5 × 4 + 3'],hint:'봉지 속 사탕은 4 × 3으로 구해요.'},{ask:'무엇을 먼저 계산할까요?',ans:'4 × 3',opts:['5 + 4','4 × 3'],hint:'봉지 속 사탕이 몇 개인지부터 알아야 해요!'},{ask:'사탕은 모두 몇 개?',ans:'17개',opts:['27개','17개','12개'],hint:'5 + 12를 계산해요.'}],bd:n=>scH('candy',n)+(n?ST('5+4×3',n-1):''),note:'덧셈·뺄셈과 곱셈이 섞이면 <b>곱셈을 먼저</b>! 앞에 있어도 덧셈은 나중이에요.'},
    {k:'order',g:'bot',e:'30-4×6+9',txt:'먼저 계산할 기호를 찾아요. 조심!',note:'곱셈 → 앞에서부터 차례로. 30 − 24 + 9 = <b>15</b>'},
    {k:'q',g:'rat',txt:'괄호가 생기면 그림이 이렇게 바뀌어요.',q:()=>scH('candy2')+'<div>(5 + 4) × 3 은 얼마일까요?</div>',opts:['17','27','60'],ans:'27',hint:'9개짜리 줄이 3줄이에요.',note:'5 + 4 × 3 = 17, <b>(5 + 4) × 3 = 27</b>. 괄호가 있으면 덧셈이 먼저예요!'},
    {k:'order',g:'rabbit',e:'50-(3+5)×4',txt:'괄호, 곱셈, 뺄셈이 다 있어요!',note:'( ) → × → −. 50 − 8 × 4 = 50 − 32 = <b>18</b>'},
    {k:'q',g:'rat',gen:'asm',D:1,txt:'마지막! 순서를 지켜 계산해요.'}]},
   man4:{title:'4차시 · 덧·뺄·나눗셈',ms:[
    {k:'make',sc:'marble',g:'rat',s:'구슬이 <b>20개</b> 있어요. 구슬 <b>12개를 4명이 똑같이 나눈 것</b> 중 한 명의 몫을 더 받았어요. 모두 몇 개인지 하나의 식으로 나타내요.',c:['20','+','12','÷','4'],a:['20+12÷4'],hint:'한 명의 몫은 <b>12 ÷ 4</b>예요. 원래 있던 20에 더해요.',txt:'이야기를 하나의 식으로!',note:'나눗셈 먼저! 20 + 12 ÷ 4 = 20 + 3 = <b>23</b>'},
    {k:'order',g:'bot',e:'27-18÷3+4',txt:'어떤 기호가 가장 먼저일까요?',note:'나눗셈 → 앞에서부터 차례로. 27 − 6 + 4 = <b>25</b>'},
    {k:'par',g:'rabbit',f:['24+12÷6','(24+12)÷6','24+(12÷6)'],v:6,txt:'( )를 어디에 넣어야 <b>6</b>이 될까요?',note:'12 ÷ 6을 묶은 괄호는 있으나 없으나 같아요. (24 + 12)를 묶어야 <b>6</b>!'},
    {k:'order',g:'rat',e:'60÷(4+8)-2',txt:'괄호를 놓치지 마요!',note:'( ) → ÷ → −. 60 ÷ 12 − 2 = 5 − 2 = <b>3</b>'},
    {k:'q',g:'rabbit',gen:'asd',D:1,txt:'마지막! 순서를 지켜 계산해요.'}]},
   man5:{title:'5차시 · 네 가지가 섞인 식',ms:[
    {k:'steps',g:'rabbit',txt:'네 가지가 다 모였어요. 배운 규칙을 정리해요!',st:()=>[{ask:'<b>1등</b>으로 계산하는 것은?',ans:'( ) 안',opts:['( ) 안','× 와 ÷','+ 와 −'],hint:'괄호는 언제나 가장 먼저!'},{ask:'그다음 <b>2등</b>은?',ans:'× 와 ÷',opts:['+ 와 −','× 와 ÷'],hint:'봉지 속 사탕부터 셌지요?'},{ask:'× 와 ÷ 가 나란히 있으면?',ans:'앞에서부터',opts:['× 먼저','÷ 먼저','앞에서부터'],hint:'48 ÷ 6 × 2를 떠올려요.'}],bd:n=>scH('podium',n),note:'<b>( ) → ×, ÷ → +, −</b>. 같은 등수끼리는 앞에서부터!'},
    {k:'order',g:'bot',e:'8+6×4÷3-5',txt:'긴 식도 차근차근! 기호를 차례로 눌러요.',note:'6 × 4 = 24, 24 ÷ 3 = 8, 8 + 8 − 5 = <b>11</b>'},
    {k:'order',g:'rat',e:'45-(4+5)×6÷2',txt:'이번엔 괄호까지 있어요.',note:'9 × 6 ÷ 2 = 27, 45 − 27 = <b>18</b>'},
    {k:'q',g:'rabbit',txt:'괴도의 계산서예요. 어디서 틀렸을까요?',q:()=>fixH({t:tok('36-12÷4+2'),L:[tok('24÷4+2'),tok('6+2'),tok('8')]})+'<div>처음으로 틀린 줄은?</div>',opts:['①번 줄','②번 줄','③번 줄','모두 맞아요'],ans:'①번 줄',hint:'첫 줄에서 무엇을 먼저 계산했나요?',note:'36 − 12를 먼저 했어요! <b>12 ÷ 4</b>가 먼저니까 36 − 3 + 2 = <b>35</b>예요.'},
    {k:'q',g:'rat',gen:'all',D:1,txt:'마지막! 이제 금고를 열 준비가 됐나요?'}]}};
  return makeMan(LES,KD);})();
