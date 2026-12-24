/* ================= 개념 파일 (수의 범위와 어림하기 2~8차시) ================= */
const Man=(()=>{
  const KD={
   pick:{init(S){S.on=[];},html:(m,S,U)=>U.card((m.top||'')+`<div class="qtl">${m.q}</div>`)+`<div class="nbt fq6">${m.L.map((a,i)=>`<button data-v="${i}" class="${S.on.includes(i)?'ok':''}">${m.f?m.f(a):cm_(a)}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn g" data-ok ${S.on.length?'':'disabled'}>다 골랐어요 (${S.on.length}개)</button></div>`,
     click(e,m,S,A){const b=e.target.closest('.nbt [data-v]');if(b){const x=+b.dataset.v;S.on.includes(x)?S.on=S.on.filter(q=>q!==x):S.on.push(x);beep(500,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const bad=S.on.find(i=>!m.ok(m.L[i])),miss=m.L.filter((x,i)=>m.ok(x)&&!S.on.includes(i));if(bad!=null)A.miss(m.why(m.L[bad]));else if(miss.length)A.miss(`맞게 골랐어요. 그런데 <b>${miss.length}개</b> 더 있어요!`);else A.pass();}},
   /* 수직선의 두 끝을 눌러 ● ○ 를 정한다 */
   dots:{init(S,m){S.a=null;S.b=null;},html:(m,S,U)=>{const R={};if(m.R.a!=null)Object.assign(R,{a:m.R.a,ai:S.a});if(m.R.b!=null)Object.assign(R,{b:m.R.b,bi:S.b});const bt=(k,v)=>`<div class="dt2"><small>${cm_(v)}</small>${[1,0].map(q=>`<button data-e="${k}" data-q="${q}" class="${S[k]===q?'ok':''}">${q?'●':'○'}</button>`).join('')}</div>`;return U.card(`<div class="qtl">${rT(m.R)}</div>${nl(m.lo,m.hi,m.st||1,R)}`)+`<div class="dt">${m.R.a!=null?bt('a',m.R.a):''}${m.R.b!=null?bt('b',m.R.b):''}</div><div class="hopbtn"><button class="gbtn g" data-ok ${(m.R.a==null||S.a!=null)&&(m.R.b==null||S.b!=null)?'':'disabled'}>이렇게 나타내요</button></div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-e]');if(b){S[b.dataset.e]=+b.dataset.q;beep(500,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const w=m.R.a!=null&&S.a!==(m.R.ai?1:0)?['a',m.R.ai,m.R.a,'이상','초과']:m.R.b!=null&&S.b!==(m.R.bi?1:0)?['b',m.R.bi,m.R.b,'이하','미만']:null;if(w)A.miss(`<b>${w[1]?w[3]:w[4]}</b>${w[1]?'은':'는'} ${jo(cm_(w[2]),'을','를')} ${w[1]?'넣어요. 채운 점 ●!':'빼요. 빈 점 ○!'}`.replace('이하은','이하는').replace('이하</b>은','이하</b>는').replace('미만</b>는','미만</b>은'));else A.pass();}},
   /* 0~9 숫자 카드를 모두 눌러 올라가는지 내려가는지 본다 */
   flip:{init(S){S.v=null;S.f=[];},html:(m,S,U)=>U.card(`<div class="qtl">34${S.v==null?'□':`<b class="hl">${S.v}</b>`}</div>${nl(340,350,1,null,{few:[340,345,350],pin:S.v==null?[]:[340+S.v]})}<div class="qtl">${S.v==null?'숫자를 눌러 봐요':`→ <b class="hl">${S.v>4?350:340}</b>`}</div>`)+`<div class="nbt n5">${[0,1,2,3,4,5,6,7,8,9].map(k=>`<button data-v="${k}" class="${S.f.includes(k)?(k>4?'ok':'lo'):''}">${k}</button>`).join('')}</div>`,
     click(e,m,S,A){const b=e.target.closest('.nbt [data-v]');if(!b)return;const k=+b.dataset.v;S.v=k;if(!S.f.includes(k))S.f.push(k);beep(k>4?780:420,.08,'triangle',.06);A.redraw();const u=S.f.some(x=>x>4),d=S.f.some(x=>x<5);if(S.f.length>=6&&u&&d&&S.f.includes(4)&&S.f.includes(5))setTimeout(()=>A.pass(),700);else A.fb(k>4?`${k}: <b>올려서</b> 350`:`${k}: <b>버려서</b> 340`+(S.f.includes(4)&&S.f.includes(5)?'':' · 4와 5도 눌러 봐요!'));}}};
  const LES={
   man:{title:'2차시 · 이상과 이하',ms:[
    {k:'steps',g:'rabbit',txt:'롤러코스터 앞의 <b>키 재기 문</b>! 키가 <b>140 cm 이상</b>이어야 탈 수 있어요.',st:()=>[{ask:'키가 딱 140 cm인 친구는?',ans:'탈 수 있어요',opts:['탈 수 있어요','탈 수 없어요'],hint:'이상은 <b>같거나 큰</b> 수예요.'},{ask:'139 cm인 친구는?',ans:'탈 수 없어요',opts:['탈 수 있어요','탈 수 없어요'],hint:'140보다 작아요.'}],bd:n=>scH('gate',0),note:'<b>140 이상인 수</b>는 140과 같거나 큰 수예요. 140도 들어가요!'},
    {k:'pick',g:'rat',q:'<b>25 이하</b>인 수를 모두 골라요',L:[19,25,26,24,31,25.5],ok:a=>a<=25,why:a=>whyR(a,{b:25,bi:1}),txt:'이하는 <b>같거나 작은</b> 수!',note:'19, 24, 25! <b>이하</b>는 그 수와 같거나 작은 수예요. 25.5는 25보다 크지요.'},
    {k:'dots',g:'bot',R:{a:17,ai:1},lo:14,hi:21,txt:'수직선에 나타내요. 17이 들어가면 ●, 빠지면 ○!',note:'<b>이상과 이하</b>는 채운 점 <b>●</b>으로 나타내요.'},
    {k:'q',g:'rabbit',gen:'inc',D:0,txt:'마지막! 알맞은 수를 찾아요.'}]},
   man2:{title:'3차시 · 초과와 미만',ms:[
    {k:'steps',g:'rat',txt:'괴도가 표지판을 바꿨어요! 이번에는 <b>140 cm 초과</b>라고 적혀 있어요.',st:()=>[{ask:'키가 딱 140 cm인 친구는?',ans:'탈 수 없어요',opts:['탈 수 있어요','탈 수 없어요'],hint:'초과는 그 수보다 <b>큰</b> 수만!'},{ask:'140.1 cm인 친구는?',ans:'탈 수 있어요',opts:['탈 수 있어요','탈 수 없어요'],hint:'아주 조금이라도 크면 초과예요.'}],bd:n=>scH('gate',1),note:'<b>140 초과인 수</b>는 140보다 큰 수예요. 140은 <b>빠져요</b>!'},
    {k:'pick',g:'rabbit',q:'<b>30 미만</b>인 수를 모두 골라요',L:[30,29,31,12,29.9,45],ok:a=>a<30,why:a=>whyR(a,{b:30,bi:0}),txt:'미만은 그 수보다 <b>작은</b> 수!',note:'12, 29, 29.9! 30은 들어가지 않아요.'},
    {k:'dots',g:'bot',R:{b:26,bi:0},lo:21,hi:28,txt:'26 미만을 수직선에 나타내요.',note:'<b>초과와 미만</b>은 빈 점 <b>○</b>으로 나타내요.'},
    {k:'q',g:'rat',gen:'exc',D:0,txt:'마지막! 경계의 수를 조심해요.'}]},
   man3:{title:'4차시 · 수의 범위 활용',ms:[
    {k:'dots',g:'rabbit',R:{a:13,ai:1,b:18,bi:0},lo:11,hi:20,txt:'<b>13 이상 18 미만</b>! 두 끝을 각각 정해요.',note:'13은 들어가고 18은 빠져요. 자연수로는 13, 14, 15, 16, 17!'},
    {k:'pick',g:'rat',q:'<b>45 초과 50 이하</b>인 수를 모두 골라요',L:[45,46,48,50,51,44],ok:a=>a>45&&a<=50,why:a=>whyR(a,{a:45,ai:0,b:50,bi:1}),txt:'앞의 수와 뒤의 수를 하나씩 살펴요.',note:'46, 48, 50! 45는 <b>초과</b>라서 빠지고, 50은 <b>이하</b>라서 들어가요.'},
    {k:'steps',g:'bot',txt:'택배 요금표를 읽어요. 무게에 따라 요금이 달라요.',st:()=>[{ask:'무게가 5 kg인 상자의 요금은?',ans:'5,000원',opts:['4,000원','5,000원','6,000원'],hint:'2 kg 초과 <b>5 kg 이하</b> 칸에 5가 들어가요.'},{ask:'5.1 kg인 상자는?',ans:'6,000원',opts:['5,000원','6,000원'],hint:'5보다 크니 다음 칸이에요.'}],bd:n=>`<table class="fee"><tr><th>무게(kg)</th><th>요금</th></tr><tr><td>2 이하</td><td>4,000원</td></tr><tr class="${n===0?'on':''}"><td>2 초과 5 이하</td><td>5,000원</td></tr><tr class="${n>0?'on':''}"><td>5 초과 10 이하</td><td>6,000원</td></tr></table>`,note:'경계의 수가 <b>어느 칸</b>에 들어가는지 살피는 것이 비법이에요!'},
    {k:'q',g:'rabbit',gen:'line',D:1,txt:'수직선을 보고 범위를 말해요.'},
    {k:'q',g:'rat',gen:'real',D:1,txt:'마지막! 생활 속 범위예요.'}]},
   man4:{title:'5~6차시 · 올림과 버림',ms:[
    {k:'steps',g:'rabbit',txt:'사탕 <b>34개</b>가 필요한데 10개들이 상자로만 팔아요.',st:()=>[{ask:'상자 3개를 사면?',ans:'4개가 모자라요',opts:['딱 맞아요','4개가 모자라요'],hint:'3상자는 30개예요.'},{ask:'그럼 적어도 몇 개를 사야 하나요?',ans:'40개',opts:['30개','34개','40개'],hint:'모자라면 안 되니 한 상자 더!'}],bd:n=>scH('pack',n),note:'구하려는 자리 아래 수를 <b>올려서</b> 나타내는 것이 <b>올림</b>! 34 → 40'},
    {k:'steps',g:'rat',txt:'<b>2,374</b>를 올림해 봐요.',st:()=>[{ask:'십의 자리까지 나타내면?',ans:'2,380',opts:['2,370','2,380','2,400'],hint:'일의 자리 4를 10으로 올려요.'},{ask:'백의 자리까지 나타내면?',ans:'2,400',opts:['2,300','2,380','2,400'],hint:'74를 100으로 올려요.'},{ask:'천의 자리까지 나타내면?',ans:'3,000',opts:['2,000','2,400','3,000'],hint:'374를 1000으로 올려요.'}],bd:n=>`<div class="bigx">2,374</div>${nl(2000,3000,100,null,{few:[2000,2500,3000],pin:[2374]})}`,note:'구하려는 자리 <b>아래</b>에 0이 아닌 수가 있으면 무조건 올려요.'},
    {k:'steps',g:'bot',txt:'이번엔 <b>버림</b>! 동전 3,470원을 1,000원짜리 지폐로 바꿔요.',st:()=>[{ask:'바꿀 수 있는 돈은 많아야?',ans:'3,000원',opts:['3,000원','3,400원','4,000원'],hint:'남은 470원으로는 지폐를 못 받아요.'},{ask:'<b>5.68</b>을 버림하여 소수 첫째 자리까지 나타내면?',ans:'5.6',opts:['5.6','5.7','5'],hint:'소수 둘째 자리의 8을 버려요.'}],bd:n=>scH('ride',n+1),note:'구하려는 자리 아래 수를 <b>버려서</b> 나타내는 것이 <b>버림</b>! 3,470 → 3,000'},
    {k:'q',g:'rabbit',gen:'up',D:1,txt:'올림! 해 봐요.'},
    {k:'q',g:'rat',gen:'down',D:1,txt:'마지막! 이번엔 버림이에요.'}]},
   man5:{title:'7~8차시 · 반올림과 활용',ms:[
    {k:'flip',g:'bot',txt:'34□를 십의 자리까지 <b>반올림</b>해요. 숫자를 바꾸며 규칙을 찾아요!',note:'바로 아래 자리 숫자가 <b>0, 1, 2, 3, 4면 버리고 5, 6, 7, 8, 9면 올려요</b>. 이것이 반올림!'},
    {k:'steps',g:'rabbit',txt:'<b>6,852</b>를 반올림해 봐요.',st:()=>[{ask:'백의 자리까지 나타내려면 어느 자리를 볼까요?',ans:'십의 자리',opts:['일의 자리','십의 자리','백의 자리'],hint:'바로 <b>아래</b> 자리를 봐요.'},{ask:'그래서 나타내면?',ans:'6,900',opts:['6,800','6,850','6,900'],hint:'십의 자리 숫자는 5! 올려요.'},{ask:'천의 자리까지 나타내면?',ans:'7,000',opts:['6,000','6,900','7,000'],hint:'백의 자리 숫자 8을 봐요.'}],bd:n=>`<div class="bigx">6,852</div>`,note:'딱 <b>한 자리 아래</b> 숫자만 보면 돼요!'},
    {k:'steps',g:'rat',txt:'언제 어떤 어림을 쓸까요?',st:()=>[{ask:'<b>127명</b>이 10명씩 타는 열차에 모두 타려면 자리는?',ans:'올림',opts:['올림','버림','반올림'],hint:'한 명도 남으면 안 돼요!'},{ask:'리본 <b>58 cm</b>로 10 cm짜리 고리를 만들면?',ans:'버림',opts:['올림','버림','반올림'],hint:'남은 8 cm로는 고리를 못 만들어요.'},{ask:'오늘 온 손님 <b>4,863명</b>은 약 몇천 명?',ans:'반올림',opts:['올림','버림','반올림'],hint:'가장 가까운 수로 말할 때예요.'}],bd:n=>scH('ride',3),note:'모두 담거나 사야 하면 <b>올림</b>, 남는 것을 빼면 <b>버림</b>, 가까운 수로 말하면 <b>반올림</b>!'},
    {k:'q',g:'bot',gen:'use',D:1,txt:'생활 속 문제를 풀어요.'},
    {k:'q',g:'rabbit',gen:'back',D:0,txt:'마지막! 거꾸로 생각해 봐요.'}]}};
  return makeMan(LES,KD);})();
