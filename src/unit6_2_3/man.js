/* ================= 개념 훈련 (공간과 입체 2~6차시) ================= */
const Man=(()=>{
  const tg=(m)=>m.v==='top'?VW.top(m.H):m.v==='front'?elev(VW.front(m.H)):m.v==='side'?elev(VW.side(m.H)):VW.lv(m.H,m.v);
  const KD={
   /* 모눈에 본 모양 칠하기 */
   paint:{init(S,m){S.g=tg(m).map(R=>R.map(()=>0));ANG[m.id]=[.62,.52];},html:(m,S,U)=>U.card(`<div class="qtl">${m.q}</div><div class="pr2">${stk(m.H,m.id,{u:21,lv:m.lv})}${grS(S.g,{u:30,tap:1})}</div>`)+`<p class="mtip">모형을 돌려 보고 오른쪽 칸을 눌러 칠해요</p><div class="hopbtn"><button class="gbtn g" data-ok ${S.g.flat().some(x=>x)?'':'disabled'}>다 칠했어요</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-g]');if(b){const [r,c]=b.dataset.g.split(',').map(Number);S.g[r][c]=1-S.g[r][c];beep(500,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(eq(S.g,tg(m)))A.pass();else A.miss(m.no);}},
   /* 위에서 본 모양에 수 쓰기 */
   nums:{init(S,m){S.g=m.H.map(R=>R.map(h=>h?1:0));ANG[m.id]=[.62,.52];},html:(m,S,U)=>U.card(`<div class="qtl">쌓은 개수를 <b>수</b>로 써요</div><div class="pr2">${stk(m.H,m.id,{u:21})}${grS(S.g,{u:36,tap:1,num:1})}</div>`)+`<p class="mtip">칸을 누르면 1, 2, 3으로 바뀌어요</p><div class="hopbtn"><button class="gbtn g" data-ok>다 썼어요</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-g]');if(b){const [r,c]=b.dataset.g.split(',').map(Number);if(!m.H[r][c])return;S.g[r][c]=S.g[r][c]%3+1;beep(440+S.g[r][c]*80,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(eq(S.g,m.H))A.pass();else{const n=m.H.flat().filter((h,i)=>h!==S.g.flat()[i]).length;A.miss(`<b>${n}곳</b>의 높이가 달라요. 모형을 돌려 뒤쪽도 봐요!`);}}}};
  const LES={
   man:{title:'2차시 · 어느 방향에서 보았을까',ms:[
    {k:'steps',g:'rabbit',txt:'드론이 조각을 빙 돌며 사진을 찍어요.',st:()=>[{ask:'보는 방향이 바뀌면 보이는 모양은?',ans:'달라질 수 있어요',opts:['달라질 수 있어요','언제나 똑같아요'],hint:'앞에서 볼 때와 옆에서 볼 때를 떠올려요.'},{ask:'어느 방향에서 찍었는지 알려면?',ans:'가까이 보이는 것을 살펴요',opts:['가까이 보이는 것을 살펴요','색깔만 봐요'],hint:'앞에 있는 것이 뒤를 가려요.'}],bd:n=>scH('fly',n),note:'본 방향에 따라 <b>보이는 부분과 위치</b>가 달라져요.'},
    {k:'q',g:'rat',gen:'dir',D:0,txt:'모형을 돌려 똑같은 모양을 찾아요.'},{k:'q',g:'bot',gen:'dir',D:0,txt:'한 번 더! 왼쪽과 오른쪽이 헷갈리지 않게!'},{k:'q',g:'rabbit',gen:'dir',D:1,txt:'마지막! 조금 더 큰 조각이에요.'}]},
   man2:{title:'3차시 · 쌓기나무의 개수 (1)',ms:[
    {k:'paint',id:'a1',g:'rat',H:[[1,2,0],[3,1,1],[0,1,0]],v:'top',q:'<b>위</b>에서 본 모양',txt:'위에서 내려다본 모양을 칠해요.',no:'위에서 보면 <b>1층의 모양</b>과 같아요. 모형을 위로 돌려 봐요!',note:'위에서 본 모양을 알면 <b>뒤에 숨은 쌓기나무</b>가 있는지 알 수 있어요.'},
    {k:'q',g:'bot',gen:'ct',D:0,txt:'돌려 보며 모두 세어요.'},{k:'q',g:'rabbit',gen:'tp',D:1,txt:'위에서 본 모양을 골라요.'},{k:'q',g:'rat',gen:'ct',D:1,txt:'마지막! 한 번 더!'}]},
   man3:{title:'4차시 · 쌓기나무의 개수 (2)',ms:[
    {k:'paint',id:'b1',g:'rabbit',H:[[2,1,0],[1,3,1],[1,1,0]],v:'front',q:'<b>앞</b>에서 본 모양',txt:'앞에서 본 모양을 칠해요.',no:'세로줄마다 <b>가장 높은 층</b>까지 보여요!',note:'앞에서 보면 각 줄에서 <b>가장 높은 층만큼</b> 보여요.'},
    {k:'paint',id:'b2',g:'rat',H:[[2,1,0],[1,3,1],[1,1,0]],v:'side',q:'<b>옆(오른쪽)</b>에서 본 모양',txt:'이번에는 오른쪽에서 봐요.',no:'오른쪽으로 돌면 <b>앞줄이 왼쪽</b>에 보여요!',note:'위, 앞, 옆에서 본 모양이 있으면 쌓은 모양을 <b>짐작</b>할 수 있어요.'},
    {k:'q',g:'bot',gen:'fs',D:0,txt:'직접 골라 봐요.'},{k:'q',g:'rabbit',gen:'fs',D:1,txt:'마지막! 한 번 더!'}]},
   man4:{title:'5차시 · 쌓기나무의 개수 (3)',ms:[
    {k:'nums',id:'c1',g:'bot',H:[[1,3,0],[2,1,1],[1,0,0]],txt:'위에서 본 모양에 <b>수를 써서</b> 나타내요.',note:'수를 쓰면 쌓은 모양이 <b>딱 하나</b>로 정해져요. 모두 더하면 개수!'},
    {k:'q',g:'rat',gen:'nm',D:0,txt:'직접 풀어 봐요.'},{k:'q',g:'rabbit',gen:'nm',D:1,txt:'머릿속으로 쌓아 봐요.'},{k:'q',g:'bot',gen:'nm',D:1,txt:'마지막! 한 번 더!'}]},
   man5:{title:'6차시 · 쌓기나무의 개수 (4)',ms:[
    {k:'steps',g:'rabbit',txt:'층마다 나누어 그려도 돼요.',st:()=>[{ask:'1층 모양은 어느 방향에서 본 모양과 같을까요?',ans:'위',opts:['위','앞','옆'],hint:'1층에는 모든 자리에 있어요.'},{ask:'1층 5개, 2층 3개, 3층 1개면 모두?',ans:'9개',opts:['8개','9개','15개'],hint:'5 + 3 + 1'}],bd:n=>scH('lay',n),note:'층별로 나타내면 쌓은 모양을 <b>정확히</b> 알 수 있어요.'},
    {k:'paint',id:'d1',g:'rat',H:[[2,3,0],[1,2,1],[2,0,0]],v:2,lv:1,q:'<b>2층</b>의 모양 (노란 층)',txt:'2층에 있는 쌓기나무만 칠해요.',no:'2층 이상 쌓은 자리만 칠해요. <b>노란색</b>을 찾아요!',note:'2층 모양은 <b>수가 2 이상</b>인 자리예요.'},
    {k:'q',g:'bot',gen:'lv',D:1,txt:'직접 풀어 봐요.'},{k:'q',g:'rabbit',gen:'st',D:1,txt:'마지막! 미술관 이야기예요.'}]}};
  return makeMan(LES,KD);})();
