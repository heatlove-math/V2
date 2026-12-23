/* ================= 개념 탐구 (막대그래프 1~4차시) ================= */
const Man=(()=>{const F=TH[0],SP=TH[1],D1={t:'좋아하는 과일',u:'명',x:'과일',y:'학생 수',c:['사과','바나나','포도','귤'],k:[4,7,2,5],v:[4,7,2,5],st:1,mx:10},D2={t:'좋아하는 운동',u:'명',x:'운동',y:'학생 수',c:['축구','야구','농구','수영'],k:[8,3,6,5],v:[16,6,12,10],st:2,mx:10},D3={t:'종류별 책 수',u:'권',x:'종류',y:'책 수',c:['동화','과학','역사','만화'],k:[6,4,3,7],v:[30,20,15,35],st:5,mx:10},D4={t:'마을별 나무 수',u:'그루',x:'마을',y:'나무 수',c:['햇살','달빛','별빛','구름'],k:[5,8,3,6],v:[50,80,30,60],st:10,mx:10};
  const KD={
   /* 카드를 눌러 칸을 쌓기 */
   pile:{init(S,m){S.L=m.items.slice();S.v=m.d.c.map(()=>0);},html:(m,S,U)=>U.card(`<div class="tcat"><span class="on">이번 카드: <b>${S.L[0]||'끝!'}</b></span><span><small>남은 카드 ${S.L.length}장</small></span></div>${barSVG(m.d,{vals:S.v})}`)+(S.L.length?`<div class="mopts">${m.d.c.map((c,i)=>`<button data-c="${i}" style="background:${BC[i]}">${c}</button>`).join('')}</div>`:''),click(e,m,S,A){const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;if(m.d.c[i]!==S.L[0]){A.miss(`이번 카드는 <b>${S.L[0]}</b>${ye(S.L[0]).slice(S.L[0].length)}!`);return;}S.L.shift();S.v[i]++;beep(420+S.v[i]*70,.08,'triangle',.06);if(!S.L.length){A.ask();A.react('wow','막대가 됐어!');}else A.redraw();}},
   /* 막대를 끌어 올려 그리기 */
   draw:{init(S,m){S.v=m.d.c.map(()=>0);},html:(m,S,U)=>U.card(`${tblSVG(m.d)}${barSVG(m.d,{vals:S.v,id:'mSvg'})}<small style="font-size:.7em">한 칸은 <b>${m.d.st}${m.d.u}</b></small>`)+`<div class="hopbtn"><button class="gbtn g" data-ok>다 그렸어요</button></div>`,down(e,m,S,A){const p=A.pos(e),n=m.d.c.length,i=Math.floor((p.x-36)/(256/n));if(i<0||i>=n)return false;S.dg=i;this.move(e,m,S,A);return true;},move(e,m,S,A){const p=A.pos(e),k=Math.max(0,Math.min(m.d.mx,Math.round((164-p.y)/(144/m.d.mx))));if(S.v[S.dg]!==k){S.v[S.dg]=k;beep(320+k*50,.04,'triangle',.04);const t=document.createElement('div');t.innerHTML=barSVG(m.d,{vals:S.v,hl:S.dg});$('mSvg').innerHTML=t.firstChild.innerHTML;}},up(){},click(e,m,S,A){if(!e.target.closest('[data-ok]'))return;const j=S.v.findIndex((k,i)=>k!==m.d.k[i]);if(j<0){A.pass();return;}const c=m.d.c[j];A.miss(S.v[j]===0?`<b>${c}</b> 막대를 아직 안 그렸어요. 칸을 눌러 끌어 올려요.`:`<b>${c}</b>${jo(c,'은','는').slice(c.length)} ${m.d.v[j]}${m.d.u}이에요. 한 칸이 ${m.d.st}${m.d.u}이니 <b>몇 칸</b>일까요?`.replace(m.d.u+'이에요',ye(m.d.u)));}}};
  const LES={
   man:{title:'1차시 · 막대그래프 알아보기',ms:[
    {k:'pile',g:'rat',d:D1,items:['사과','바나나','귤','바나나','포도','사과','바나나','귤','바나나','사과','바나나','귤','포도','바나나','귤','사과','바나나','귤'],txt:'친구들이 고른 과일 카드예요. 알맞은 과일을 눌러 <b>한 칸씩</b> 쌓아요!',q:'가장 많은 친구가 좋아하는 과일은?',opts:['사과','바나나','귤'],ans:'바나나',hint:'막대가 가장 <b>긴</b> 과일을 찾아요.',note:'조사한 수를 <b>막대 모양</b>으로 나타낸 그래프를 <b>막대그래프</b>라고 해요.'},
    {k:'q',g:'rat',txt:'그래프의 가로와 세로를 살펴봐요.',q:()=>barSVG(D1)+'<div>이 그래프에서 <b>세로</b>는 무엇을 나타낼까요?</div>',opts:['과일','학생 수','요일'],ans:'학생 수',hint:'세로 눈금 옆에 (명)이라고 쓰여 있어요.',note:'가로는 <b>과일</b>, 세로는 <b>학생 수</b>! 막대의 길이가 학생 수예요.'},
    {k:'steps',g:'rabbit',txt:'눈금 한 칸이 꼭 1은 아니에요!',st:()=>[{ask:'눈금 5칸은 몇 명인가요?',ans:'10명',opts:['5명','10명','20명'],hint:'0에서 다섯 칸 올라간 곳의 수를 읽어요.'},{ask:'그럼 한 칸은 몇 명?',ans:'2명',opts:['1명','2명','10명'],hint:'10명을 5칸으로 나누면?'},{ask:'야구는 3칸! 몇 명일까요?',ans:'6명',opts:['3명','6명','9명'],hint:'한 칸이 2명이니 2 × 3을 해요.'}],bd:()=>`<span class="gti">좋아하는 운동</span>${barSVG(D2,{hl:1})}`,note:'먼저 <b>눈금 한 칸의 크기</b>를 알아내고, 칸 수를 곱해요.'},
    {k:'q',g:'monkey',gen:'step',D:1,txt:'눈금 한 칸의 크기를 구해요.'},
    {k:'q',g:'monkey',gen:'read',D:1,txt:'마지막! 막대가 나타내는 수를 읽어요.'}]},
   man2:{title:'2차시 · 막대그래프의 내용 알기',ms:[
    {k:'q',g:'rabbit',txt:'길이만 봐도 알 수 있어요.',q:()=>barSVG(D3)+'<div><b>둘째로 많은</b> 책은 무엇일까요?</div>',opts:['동화','만화','과학'],ans:'동화',hint:'가장 긴 막대 다음으로 긴 막대를 찾아요.',note:'막대의 <b>길이</b>를 비교하면 많고 적음을 한눈에 알 수 있어요!'},
    {k:'q',g:'rabbit',txt:'표와 그래프, 언제 무엇이 좋을까요?',q:()=>tblSVG(D3)+barSVG(D3,{h:150})+'<div><b>전체 책이 모두 몇 권</b>인지 알기 쉬운 것은?</div>',opts:['표','막대그래프'],ans:'표',hint:'정확한 수를 더해야 할 때 무엇을 볼까요?',note:'정확한 수와 합계는 <b>표</b>, 많고 적음을 한눈에 보려면 <b>막대그래프</b>!'},
    {k:'q',g:'rat',gen:'diff',D:0,txt:'두 막대의 차이를 구해요.'},
    {k:'q',g:'monkey',gen:'cond',D:1,txt:'조건에 맞는 막대를 찾아요.'},
    {k:'q',g:'monkey',gen:'diff',D:1,txt:'마지막! 눈금 한 칸의 크기를 잊지 마세요.'}]},
   man3:{title:'3차시 · 막대그래프로 나타내기',ms:[
    {k:'draw',g:'monkey',d:D1,txt:'표를 보고 막대를 <b>끌어 올려</b> 그려요. 한 칸은 1명!',note:'가로에 <b>과일</b>, 세로에 <b>학생 수</b>를 쓰고 수만큼 막대를 그려요.'},
    {k:'q',g:'monkey',txt:'눈금은 어떻게 정할까요?',q:()=>tblSVG(D4)+'<div>눈금이 10칸뿐이에요. 한 칸을 몇 그루로 하면 좋을까요?</div>',opts:['1그루','10그루','100그루'],ans:'10그루',hint:'가장 많은 80그루가 10칸 안에 들어가야 해요.',note:'<b>가장 큰 수</b>까지 그릴 수 있게 한 칸의 크기를 정해요. 80그루는 8칸!'},
    {k:'draw',g:'rat',d:D4,txt:'한 칸이 <b>10그루</b>인 그래프를 완성해요.',note:'50은 5칸, 80은 8칸! <b>나누어</b> 칸 수를 구했어요.'},
    {k:'q',g:'rabbit',gen:'cells',D:1,txt:'몇 칸을 그려야 할까요?'},
    {k:'draw',g:'rabbit',d:D3,txt:'마지막! 이번엔 한 칸이 <b>5권</b>이에요.',note:'30권은 6칸, 35권은 7칸. 막대그래프 완성!'}]},
   man4:{title:'4차시 · 자료를 조사하고 활용하기',ms:[
    {k:'q',g:'rat',txt:'막대그래프를 만드는 순서예요.',q:'가장 <b>먼저</b> 할 일은?',opts:['무엇을 조사할지 정하기','막대 그리기','제목 쓰기'],ans:'무엇을 조사할지 정하기',hint:'조사할 것을 알아야 자료를 모을 수 있겠죠?',note:'<b>주제 정하기 → 자료 모으기 → 표로 정리하기 → 막대그래프 그리기</b> 순서예요.'},
    {k:'q',g:'rabbit',txt:'그래프를 보고 결정해 봐요.',q:()=>barSVG({...D2,t:''})+'<div>체육 대회에서 <b>한 가지</b>만 한다면 무엇이 좋을까요?</div>',opts:['축구','야구','수영'],ans:'축구',hint:'가장 많은 친구가 좋아하는 운동을 골라요.',note:'가장 많이 좋아하는 <b>축구</b>! 그래프는 <b>결정</b>을 도와줘요.'},
    {k:'q',g:'monkey',txt:'그래프로 알 수 <b>없는</b> 것도 있어요.',q:()=>barSVG(D2)+'<div>이 그래프로 <b>알 수 없는</b> 것은?</div>',opts:['농구를 좋아하는 학생 수','축구를 좋아하는 까닭','가장 적은 운동'],ans:'축구를 좋아하는 까닭',hint:'막대는 무엇을 나타내나요?',note:'막대그래프는 <b>수</b>를 보여 줘요. 까닭은 직접 물어봐야 알 수 있어요!'},
    {k:'q',g:'monkey',gen:'total',D:0,txt:'지워진 막대를 구해요.'},
    {k:'q',g:'rat',gen:'total',D:1,txt:'마지막! 전체에서 나머지를 빼요.'}]}};
  return makeMan(LES,KD);})();
