/* ================= 개념 익히기 (3학년 2학기 4단원 2~7차시) ================= */
const Man=(()=>{
  const KD={
   /* 묶음을 눌러 분수만큼 고르기 */
   grp:{init(S,m){S.i=0;S.on=[];},html(m,S,U){const [N,n,d]=m.T[S.i],k=N/d;return U.card(`<div class="qtl">${N}개의 ${fr(n,d)}만큼!</div>${dotS(d,k,S.on,{cl:'dt3 tap3',x:'id="mSvg"',z:1.2})}<p class="ctx">묶음을 눌러요 · 지금 <b>${S.on.length}묶음, ${S.on.length*k}개</b></p>`)+'<div class="hopbtn"><button class="gbtn g" data-ok>다 골랐어요!</button></div>';},
     click(e,m,S,A){const q=e.target.closest('[data-i]'),[N,n,d]=m.T[S.i],k=N/d;if(q){const i=+q.dataset.i,j=S.on.indexOf(i);j<0?S.on.push(i):S.on.splice(j,1);beep(500+S.on.length*60,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.on.length!==n){A.miss(`지금은 ${d}묶음 중의 ${S.on.length}묶음! <b>${n}묶음</b>을 골라요.`);return;}Fx('boom',.5);if(S.i+1<m.T.length){S.i++;S.on=[];chord([659,880],.09,'triangle',.06,60);A.redraw();A.fb(`맞아요! ${N}개의 ${fr(n,d)}${jj(n,'은','는')} ${k*n}개. 하나 더!`);}else A.pass();}},
   /* 조각을 모아 대분수 만들기 */
   stk:{init(S,m){S.i=0;S.n=0;},html(m,S,U){const [w,a,d]=m.T[S.i],q=Math.floor(S.n/d);return U.card(`<div class="qtl">${mxf(w,a,d)}만큼 만들어요</div>${pieS(S.n,d,{N:3})}<p class="ctx">${fr(1,d)}이 <b>${S.n}개</b>${q?` · 1이 <b>${q}개</b> 꽉 찼어요!`:''}</p>`)+`<div class="hopbtn"><button class="gbtn b" data-t="-1">빼기</button><button class="gbtn b" data-t="1">조각 더하기</button><button class="gbtn g" data-ok>완성!</button></div>`;},
     click(e,m,S,A){const t=e.target.closest('[data-t]'),[w,a,d]=m.T[S.i],n=w*d+a;if(t){const p=Math.floor(S.n/d);S.n=Math.max(0,Math.min(d*3,S.n+ +t.dataset.t));if(Math.floor(S.n/d)>p)chord([659,880],.09,'triangle',.06,60);else beep(440+S.n*40,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.n!==n){A.miss(S.n<n?'조각이 모자라요! 꽉 찬 원이 몇 개 필요할까요?':'조각이 너무 많아요! 꽉 찬 원을 세어 봐요.');return;}Fx('boom',.5);if(S.i+1<m.T.length){S.i++;S.n=0;A.redraw();A.fb(`${fr(1,d)}이 ${n}개! ${mxf(w,a,d)} = ${fr(n,d)}`);}else A.pass();}}};
  const LES={
   man:{title:'2~4차시 · 분수만큼',ms:[
    {k:'steps',g:'rabbit',txt:'아기 물고기 12마리가 모였어요.',st:()=>[{ask:'몇 묶음으로 똑같이 나눴나요?',ans:'3묶음',opts:['3묶음','4묶음','12묶음'],hint:'동그란 둥지를 세어 봐요.'},{ask:'한 묶음은 12의 얼마일까요?',ans:fr(1,3),opts:[fr(1,3),fr(1,4),fr(3,1)],hint:'3묶음 중의 1묶음!'},{ask:`12의 ${fr(2,3)}는 몇 마리?`,ans:'8마리',opts:['8마리','4마리','2마리'],hint:'4마리씩 두 묶음!'}],bd:n=>scH('gr',n),note:`12의 ${fr(1,3)}은 4, 12의 ${fr(2,3)}는 <b>8</b>이에요.`},
    {k:'grp',g:'rat',T:[[12,3,4],[15,2,5]],txt:'분수만큼 직접 골라 봐요.',note:'<b>분모</b>만큼 묶음으로 나누고, <b>분자</b>만큼 골라요!'},
    {k:'q',g:'bot',gen:'a2',D:0,txt:'이번에는 거꾸로! 분수로 나타내요.'},
    {k:'q',g:'rabbit',gen:'b2',D:0,txt:'길이의 분수만큼도 구할 수 있어요.'},{k:'q',g:'rat',gen:'b3',D:0,txt:'시간의 분수만큼은 얼마일까요?'},{k:'q',g:'bot',gen:'b1',D:1,txt:'마지막! 그림 없이 구해 봐요.'}]},
   man2:{title:'5~7차시 · 1보다 큰 분수',ms:[
    {k:'steps',g:'rat',txt:`${fr(1,4)} 산호 벽돌을 차곡차곡 쌓아요.`,st:()=>[{ask:`${fr(1,4)}이 4개 모이면?`,ans:'1',opts:['1','4',fr(1,16)],hint:'한 층이 꽉 찼어요!'},{ask:`${fr(1,4)}이 5개면?`,ans:fr(5,4),opts:[fr(5,4),fr(4,5),fr(1,5)],hint:'5개를 분자에!'},{ask:`1과 ${fr(1,4)}만큼을 쓰면?`,ans:mxf(1,1,4),opts:[mxf(1,1,4),fr(1,4),mxf(4,1,4)],hint:'자연수 옆에 분수를!'}],bd:n=>scH('im',n),note:`${fr(3,4)}은 <b>진분수</b>, ${fr(5,4)}는 <b>가분수</b>, ${mxf(1,1,4)}은 <b>대분수</b>!`},
    {k:'q',g:'rabbit',gen:'c1',D:0,txt:'진분수와 가분수를 찾아봐요.'},
    {k:'stk',g:'bot',T:[[1,3,4],[2,1,3]],txt:'조각을 모아 대분수를 만들어요.',note:'분모만큼 모일 때마다 <b>1</b>이 하나씩!'},
    {k:'q',g:'rat',gen:'d2',D:0,txt:'가분수를 대분수로 바꿔요.'},
    {k:'steps',g:'rabbit',txt:'두 산호 띠, 어느 쪽이 길까요?',st:()=>[{ask:`${mxf(1,4,5)}를 가분수로 바꾸면?`,ans:fr(9,5),opts:[fr(9,5),fr(5,5),fr(14,5)],hint:`1은 ${fr(5,5)}!`},{ask:'더 큰 분수는?',ans:mxf(1,4,5),opts:[fr(7,5),mxf(1,4,5)],hint:'분자 7과 9를 비교해요.'}],bd:n=>scH('cp',n),note:'분모가 같으면 <b>같은 모양으로 바꾸어</b> 분자를 비교해요!'},
    {k:'q',g:'bot',gen:'e1',D:0,txt:'마지막! 크기를 비교해 봐요.'}]}};
  return makeMan(LES,KD);})();
