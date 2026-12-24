/* ================= 개념 탐구 (분수의 덧셈과 뺄셈 2~7차시) ================= */
const Man=(()=>{
  const two=(a,b,d,o='+')=>`<div class="pex"><span>${pies(a,d,{c:PC[0],s:a>d||b>d?56:84})}<em>${mx(a,d)}</em></span>${o}<span>${pies(b,d,{c:PC[2],s:a>d||b>d?56:84})}<em>${mx(b,d)}</em></span></div>`;
  const eqs=(L,n)=>`<div class="eqs">${L.slice(0,n+1).map((h,i)=>`<span class="${i===n?'now':''}">${h}</span>`).join('')}</div>`;
  const KD={
   /* 오른쪽 조각을 눌러 왼쪽 접시로 옮기기 */
   move:{init(S,m){S.k=0;},html:(m,S,U)=>U.card(`<div class="pex"><span>${(()=>{const n=m.a+S.k,w=Math.floor(n/m.d),r=n-w*m.d;return `<span class="pies">${w?pieS(m.d,m.d,{s:84,two:m.a}):''}${r||!w?pieS(r,m.d,{s:84,two:w?0:m.a}):''}</span>`;})()}<em>${fr(m.a+S.k,m.d)}${S.k===m.b&&m.a+m.b>=m.d?` = ${mx(m.a+m.b,m.d)}`:''}</em></span>${S.k<m.b?`＋<span>${pieS(m.b-S.k,m.d,{s:84,c:PC[2],tap:1})}<em>${fr(m.b-S.k,m.d)}</em></span>`:''}</div>`),click(e,m,S,A){if(S.ask||!e.target.closest('[data-pc]'))return;S.k++;beep(440+S.k*70,.09,'triangle',.06);if(S.k>=m.b){A.redraw();setTimeout(()=>A.ask(),700);}else{A.redraw();A.fb(`${S.k}조각 옮겼어요. ${m.b-S.k}조각 남았어요!`);}}},
   /* n/d 에서 b/d 를 덜어 내기. 온전한 케이크는 눌러서 d 조각으로 자른다 */
   take:{init(S,m){S.w=Math.floor(m.n/m.d);S.r=m.n%m.d;S.tw=0;S.tr=0;},html:(m,S,U)=>U.card(`<div class="tk4"><div class="sh">${Array.from({length:S.w},()=>whole({a:'data-w="1"',s:86})).join('')}${S.r>m.d?pieS(m.d,m.d,{s:86,tap:1,gap:.07}):''}${S.r?pieS(S.r>m.d?S.r-m.d:S.r,m.d,{s:86,tap:1,gap:S.ex?.07:0}):''}${!S.w&&!S.r?'<span class="ct">빈 접시</span>':''}</div><div class="ct">덜어 낼 양 ${mx(m.b,m.d)} · 덜어 낸 양 <b>${S.tw||S.tr?mr(S.tw,S.tr,m.d).replace(fr(0,m.d),''):'0'}</b></div></div>`)+`<div class="hopbtn">${Math.floor(m.b/m.d)>S.tw&&S.w?'<button class="gbtn" data-wh>통째로 덜기</button> ':''}${S.w&&S.r<(m.b%m.d)-S.tr?'<button class="gbtn b" data-cut>자르기</button>':''}</div>`,
     click(e,m,S,A){if(S.ask)return;const g=q=>e.target.closest(q),need=m.b%m.d-S.tr;if(g('[data-wh]')){S.w--;S.tw++;beep(360,.12,'square',.05);}else if(g('[data-cut]')||g('[data-w]')){if(need<=S.r){A.miss('자르지 않아도 뺄 수 있어요. <b>조각</b>을 눌러 덜어 내요.');return;}if(S.w<=Math.floor(m.b/m.d)-S.tw){A.miss('통째로 덜어 낼 케이크는 남겨 두어요.');return;}S.w--;S.r+=m.d;S.ex=1;chord([330,440,550],.07,'square',.05,50);A.redraw();A.fb(`1을 <b>${m.d}조각</b>으로 잘랐어요! 1 = ${fr(m.d,m.d)}`);return;}else if(g('[data-pc]')){if(need<=0){A.miss('조각은 다 덜어 냈어요. <b>통째로</b> 덜 것이 남았나요?');return;}S.r--;S.tr++;beep(500-S.tr*30,.09,'triangle',.06);}else return;
       if(S.tw*m.d+S.tr===m.b){A.redraw();setTimeout(()=>A.ask(),700);}else{A.redraw();const n2=m.b%m.d-S.tr;A.fb(n2>S.r?'조각이 모자라요! <b>온전한 케이크를 눌러</b> 잘라 봐요.':'좋아요, 계속 덜어 내요!');}}}};
  const LES={
   man:{title:'2차시 · 진분수의 덧셈',ms:[
    {k:'move',g:'rat',a:2,b:3,d:7,txt:'파란 조각을 <b>하나씩 눌러</b> 접시에 모아 봐요!',q:()=>`<b>${fr(2,7)} + ${fr(3,7)}</b> 은?`,opts:[fr(5,14),fr(5,7),fr(6,7)],ans:fr(5,7),hint:'한 조각의 크기는 그대로 <b>7조각 중 하나</b>예요.',note:`${fr(1,7)}이 2개, 3개! 모두 5개라서 ${fr(5,7)}. <b>분모는 그대로</b>예요.`},
    {k:'steps',g:'rat',txt:'왜 분모는 더하지 않을까요?',st:()=>[{ask:`${fr(2,7)}는 ${fr(1,7)}이 몇 개?`,ans:'2개',opts:['2개','7개','5개'],hint:'분자가 개수를 알려 줘요.'},{ask:'모두 더하면 1/7이 몇 개?',ans:'5개',opts:['5개','6개','14개'],hint:'2개와 3개!'},{ask:'조각의 크기는 바뀌었나요?',ans:'그대로예요',opts:['커졌어요','작아졌어요','그대로예요'],hint:'조각을 모으기만 했어요.'}],bd:()=>two(2,3,7),note:'조각의 <b>크기(분모)</b>는 그대로, <b>개수(분자)</b>만 더해요!'},
    {k:'move',g:'rabbit',a:4,b:5,d:6,txt:'이번에는 접시가 <b>가득 차요</b>! 계속 옮겨 봐요.',q:()=>`<b>${fr(4,6)} + ${fr(5,6)}</b> 를 대분수로 쓰면?`,opts:[mx(9,6),mx(10,6),fr(9,12)],ans:mx(9,6),hint:'한 접시가 차고 3조각이 남았어요.',note:`${fr(9,6)} = ${mx(9,6)}. 분자가 분모보다 커지면 <b>대분수로</b> 바꿔요!`},
    {k:'q',g:'monkey',gen:'add1',D:0,txt:'이제 그림 없이 더해 봐요.'},
    {k:'q',g:'monkey',gen:'add1',D:1,txt:'마지막! 1보다 커지는 덧셈이에요.'}]},
   man2:{title:'3차시 · 대분수의 덧셈',ms:[
    {k:'steps',g:'rabbit',txt:'케이크를 모아요. <b>통째끼리, 조각끼리</b>!',st:()=>[{ask:'온전한 케이크는 모두 몇 개?',ans:'3개',opts:['2개','3개','4개'],hint:'1개와 2개를 더해요.'},{ask:'조각은 모두 얼마?',ans:fr(3,5),opts:[fr(3,5),fr(3,10),fr(2,5)],hint:'2조각과 1조각!'},{ask:'모두 더하면?',ans:mx(18,5),opts:[mx(18,5),mx(13,5),mx(19,5)],hint:'3개와 3조각을 함께 써요.'}],bd:()=>two(7,11,5),note:'<b>자연수는 자연수끼리, 분수는 분수끼리</b> 더해요.'},
    {k:'steps',g:'rabbit',txt:'조각이 많아서 1을 넘으면 어떻게 할까요?',st:()=>[{ask:'자연수끼리 더하면?',ans:'3',opts:['3','4','5'],hint:'1 + 2'},{ask:'분수끼리 더하면?',ans:fr(5,4),opts:[fr(5,4),fr(5,8),fr(4,4)],hint:'3조각과 2조각!'},{ask:`${fr(5,4)}를 대분수로?`,ans:mx(5,4),opts:[mx(5,4),mx(6,4),mx(9,4)],hint:'4조각이면 온전한 케이크 1개!'},{ask:`3과 ${mx(5,4)}를 더하면?`,ans:mx(17,4),opts:[mx(13,4),mx(17,4),mx(18,4)],hint:'3 + 1 = 4, 조각은 하나.'}],bd:n=>two(7,10,4)+(n?eqs([`1 + 2 = 3`,`${fr(3,4)} + ${fr(2,4)} = ${fr(5,4)}`,`${fr(5,4)} = ${mx(5,4)}`,`3 + ${mx(5,4)} = ${mx(17,4)}`],n-1):''),note:'분수끼리의 합이 1을 넘으면 <b>자연수에 1을 올려요</b>!'},
    {k:'q',g:'monkey',txt:'가분수로 바꾸어 더할 수도 있어요.',q:()=>`<b>${mr(1,3,4)} + ${mr(2,2,4)}</b><div class="pex" style="font-size:24px">${fr(7,4)} + ${fr(10,4)} = ?</div>`,opts:[fr(17,4),fr(17,8),fr(16,4)],ans:fr(17,4),hint:'분자끼리 7 + 10!',note:`${fr(17,4)} = ${mx(17,4)}. 두 방법의 답이 <b>똑같아요</b>!`},
    {k:'q',g:'rat',gen:'addm',D:0,txt:'직접 더해 봐요.'},
    {k:'q',g:'rat',gen:'addm',D:1,txt:'마지막! 1을 올리는 덧셈이에요.'}]},
   man3:{title:'4차시 · 진분수의 뺄셈',ms:[
    {k:'take',g:'monkey',n:5,b:2,d:6,txt:'꿀꺽이가 2조각을 가져가요. <b>조각을 눌러</b> 덜어 내요.',q:()=>`<b>${fr(5,6)} − ${fr(2,6)}</b> 는?`,opts:[fr(3,6),fr(3,12),fr(7,6)],ans:fr(3,6),hint:'남은 조각을 세어 봐요. 조각의 크기는 그대로!',note:`5조각에서 2조각을 빼면 3조각! 그래서 ${fr(3,6)}이에요.`},
    {k:'steps',g:'monkey',txt:'뺄셈도 <b>개수</b>로 생각해요.',st:()=>[{ask:`${fr(7,8)}은 ${fr(1,8)}이 몇 개?`,ans:'7개',opts:['7개','8개','1개'],hint:'분자를 봐요.'},{ask:'4개를 빼면 몇 개?',ans:'3개',opts:['3개','4개','11개'],hint:'7 − 4'},{ask:`${fr(7,8)} − ${fr(4,8)} 는?`,ans:fr(3,8),opts:[fr(3,8),'3',fr(11,8)],hint:'1/8이 3개!'}],bd:()=>`<div class="pex">${pieS(7,8,{s:130,off:4})}</div>`,note:'분모는 그대로 두고 <b>분자끼리</b> 빼요.'},
    {k:'q',g:'rat',txt:'친구가 이렇게 계산했어요. 어디가 틀렸을까요?',q:()=>`<b>${fr(6,9)} − ${fr(2,9)} = ${fr(4,0)}</b>`,opts:['분모까지 뺐어요','분자를 더했어요','맞게 계산했어요'],ans:'분모까지 뺐어요',hint:'9 − 9 = 0… 조각의 크기가 사라졌어요!',note:`분모는 조각의 크기라서 빼지 않아요. 바른 답은 ${fr(4,9)}!`},
    {k:'q',g:'rabbit',gen:'sub1',D:0,txt:'직접 빼 봐요.'},
    {k:'q',g:'rabbit',gen:'sub1',D:2,txt:'마지막! 분모가 커도 방법은 같아요.'}]},
   man4:{title:'5차시 · 대분수의 뺄셈 (1)',ms:[
    {k:'take',g:'rat',n:14,b:6,d:5,txt:`${mx(14,5)}에서 ${mx(6,5)}을 덜어 내요. <b>통째로 1개, 조각 1개</b>!`,q:()=>`<b>${mx(14,5)} − ${mx(6,5)}</b> 은?`,opts:[mx(8,5),mx(13,5),mx(9,5)],ans:mx(8,5),hint:'온전한 것 1개와 3조각이 남았어요.',note:'<b>자연수끼리</b> 2 − 1 = 1, <b>분수끼리</b> 4 − 1 = 3조각!'},
    {k:'steps',g:'rat',txt:'식으로도 해 봐요.',st:()=>[{ask:'자연수끼리 빼면?',ans:'2',opts:['1','2','4'],hint:'3 − 1'},{ask:'분수끼리 빼면?',ans:fr(3,7),opts:[fr(3,7),fr(7,7),fr(3,14)],hint:'5 − 2'},{ask:'답은?',ans:mx(17,7),opts:[mx(17,7),mx(10,7),mx(24,7)],hint:'2와 3/7을 함께 써요.'}],bd:n=>`<b>${mr(3,5,7)} − ${mr(1,2,7)}</b>`+(n?'<div></div>'+eqs(['3 − 1 = 2',`${fr(5,7)} − ${fr(2,7)} = ${fr(3,7)}`],n-1):''),note:'덧셈처럼 <b>끼리끼리</b> 빼면 돼요!'},
    {k:'q',g:'monkey',txt:'자연수가 같으면 어떻게 될까요?',q:()=>`<b>${mr(2,4,6)} − ${mr(2,1,6)}</b>`,opts:[fr(3,6),mx(15,6),mx(27,6)],ans:fr(3,6),hint:'2 − 2 = 0! 자연수가 사라져요.',note:'자연수의 차가 0이면 <b>분수만</b> 써요.'},
    {k:'q',g:'rabbit',gen:'subm',D:0,txt:'직접 빼 봐요.'},
    {k:'q',g:'rabbit',gen:'subm',D:1,txt:'마지막! 자연수와 분수를 따로 살펴봐요.'}]},
   man5:{title:'6차시 · 자연수와 분수의 뺄셈',ms:[
    {k:'take',g:'rabbit',n:4,b:1,d:4,txt:`온전한 케이크 1개에서 ${fr(1,4)}만 덜고 싶어요. 먼저 <b>잘라야</b> 해요!`,q:()=>`<b>1 − ${fr(1,4)}</b> 은?`,opts:[fr(3,4),fr(1,4),fr(0,4)],ans:fr(3,4),hint:'1은 4조각, 한 조각을 덜었어요.',note:`<b>1 = ${fr(4,4)}</b>! ${fr(4,4)} − ${fr(1,4)} = ${fr(3,4)}`},
    {k:'take',g:'rabbit',n:15,b:2,d:5,txt:`이번에는 3개에서 ${fr(2,5)}를 덜어요. 몇 개를 잘라야 할까요?`,q:()=>`<b>3 − ${fr(2,5)}</b> 는?`,opts:[mx(13,5),mx(18,5),mx(12,5)],ans:mx(13,5),hint:'2개는 그대로, 1개만 잘랐어요.',note:`3 = ${mr(2,5,5)}로 바꾸면 <b>1개만 잘라도</b> 뺄 수 있어요!`},
    {k:'steps',g:'monkey',txt:'자연수에서 대분수를 빼요.',st:()=>[{ask:'4를 어떻게 바꿀까요?',ans:mr(3,6,6),opts:[mr(3,6,6),mr(4,6,6),mr(3,1,6)],hint:'1만 6조각으로 잘라요.'},{ask:'자연수끼리, 분수끼리 빼면?',ans:mx(13,6),opts:[mx(13,6),mx(19,6),mx(17,6)],hint:'3 − 1 = 2, 6 − 5 = 1'}],bd:n=>`<b>4 − ${mr(1,5,6)}</b>`+(n?'<div></div>'+eqs([`4 = ${mr(3,6,6)}`,`${mr(3,6,6)} − ${mr(1,5,6)} = ${mx(13,6)}`],n-1):''),note:'자연수에서 <b>1만큼</b>을 분모와 같은 조각으로!'},
    {k:'q',g:'rat',gen:'one',D:0,txt:'직접 빼 봐요.'},
    {k:'q',g:'rat',gen:'one',D:1,txt:'마지막! 1을 잘라 생각해요.'}]},
   man6:{title:'7차시 · 대분수의 뺄셈 (2)',ms:[
    {k:'take',g:'rat',n:13,b:7,d:4,txt:`${mx(13,4)}에서 ${mx(7,4)}을 덜어요. 조각이 <b>모자라면</b> 케이크를 잘라요!`,q:()=>`<b>${mx(13,4)} − ${mx(7,4)}</b> 은?`,opts:[mx(6,4),mx(10,4),mx(14,4)],ans:mx(6,4),hint:'남은 것은 온전한 것 1개와 2조각!',note:`${mx(13,4)} = ${mr(2,5,4)}로 바꾸어 뺐어요. 이것이 <b>받아내림</b>이에요!`},
    {k:'steps',g:'rat',txt:'식으로 차근차근 해 봐요.',st:()=>[{ask:`${fr(2,5)}에서 ${fr(4,5)}를 뺄 수 있나요?`,ans:'뺄 수 없어요',opts:['뺄 수 있어요','뺄 수 없어요'],hint:'2조각에서 4조각을?'},{ask:`${mr(4,2,5)}를 바꾸면?`,ans:mr(3,7,5),opts:[mr(3,7,5),mr(4,7,5),mr(3,3,5)],hint:'1을 5조각으로 잘라 2조각과 합쳐요.'},{ask:'이제 빼면?',ans:mx(13,5),opts:[mx(13,5),mx(18,5),mx(12,5)],hint:'3 − 1 = 2, 7 − 4 = 3'}],bd:n=>`<b>${mr(4,2,5)} − ${mr(1,4,5)}</b>`+(n>1?'<div></div>'+eqs([`${mr(4,2,5)} = ${mr(3,7,5)}`,`${mr(3,7,5)} − ${mr(1,4,5)} = ${mx(13,5)}`],n-2):''),note:'분수끼리 뺄 수 없으면 <b>자연수에서 1을 가져와요</b>!'},
    {k:'q',g:'monkey',txt:'가분수로 바꾸는 방법도 있어요.',q:()=>`<b>${mr(3,1,6)} − ${mr(1,5,6)}</b><div class="pex" style="font-size:24px">${fr(19,6)} − ${fr(11,6)} = ?</div>`,opts:[fr(8,6),fr(30,6),fr(9,6)],ans:fr(8,6),hint:'분자끼리 19 − 11!',note:`${fr(8,6)} = ${mx(8,6)}. 편한 방법을 골라 쓰면 돼요.`},
    {k:'q',g:'rabbit',gen:'bor',D:0,txt:'직접 빼 봐요.'},
    {k:'q',g:'rabbit',gen:'bor',D:1,txt:'마지막! 뺄 수 있는지 먼저 살펴봐요.'}]}};
  return makeMan(LES,KD);})();
