/* ================= 개념 익히기 (3학년 1학기 6단원 2~10차시) ================= */
const Man=(()=>{
  const X0=20,W0=280;
  const KD={
   /* 자를 곳을 끌어서 똑같이 나누기 (띠는 12칸) */
   cut:{init(S,m){S.i=0;S.g=-1;this.st(S,m);},st(S,m){const n=m.T[S.i];S.c=[...Array(n-1)].map((_,i)=>i+1);},
     html(m,S,U){const n=m.T[S.i],u=W0/12,e=[0,...S.c,12],K=['#ffd23f','#ffb0c8','#8fe0ff','#b9f28c','#d0b8ff','#ffc890'];return U.card(`<div class="qtl">똑같이 ${n}조각으로!</div><svg id="mSvg" class="gs3" style="touch-action:none" viewBox="0 0 320 150">${e.slice(1).map((b,i)=>`<rect x="${X0+e[i]*u}" y="36" width="${(b-e[i])*u}" height="66" rx="4" fill="${Pic.f(K[i])}" stroke="${Pic.K}" stroke-width="3"/>`).join('')}${[...Array(13)].map((_,i)=>`<path d="M${X0+i*u} 104V112" stroke="#8a7ab8" stroke-width="2"/>`).join('')}${S.c.map((c,i)=>`<path d="M${X0+c*u} 22V120" stroke="#e0304a" stroke-width="5"/><circle cx="${X0+c*u}" cy="128" r="16" fill="#e0304a" stroke="#fff" stroke-width="4"/>`).join('')}</svg><p class="ctx">빨간 칼을 끌어서 모두 <b>같은 크기</b>로 나눠요</p>`)+'<div class="hopbtn"><button class="gbtn g" data-ok>다 나눴어요!</button></div>';},
     down(e,m,S,A){const p=A.pos(e),x=(p.x-X0)/W0*12;let b=-1,d=2.2;S.c.forEach((c,i)=>{const q=Math.abs(c-x);if(q<d){d=q;b=i;}});S.g=b;return b>=0;},
     move(e,m,S,A){if(S.g<0)return;const p=A.pos(e),i=S.g,lo=(S.c[i-1]??0)+1,hi=(S.c[i+1]??12)-1,n=Math.max(lo,Math.min(hi,Math.round((p.x-X0)/W0*12)));if(n!==S.c[i]){S.c[i]=n;beep(400+n*40,.03,'triangle',.04);A.redraw();}},up(e,m,S){S.g=-1;},
     click(e,m,S,A){if(!e.target.closest('[data-ok]'))return;const n=m.T[S.i];if(S.c.some((c,i)=>c!==(i+1)*12/n)){A.miss('조각의 크기가 서로 달라요! 아래 눈금을 세어 봐요.');return;}Fx('boom',.6);if(S.i+1<m.T.length){S.i++;this.st(S,m);chord([659,880],.09,'triangle',.06,60);A.redraw();A.fb('똑같이 나눴어요! 하나 더 해 봐요.');}else A.pass();}},
   /* 눌러서 분수만큼 색칠하기 */
   shd:{init(S,m){S.i=0;S.on=[];},html(m,S,U){const [n,d]=m.T[S.i];return U.card(`<div class="qtl">${fr(n,d)}만큼 색칠해요</div>${pieS(d,S.on,{cl:'pi3 bg3',x:'id="mSvg"'})}<p class="ctx">조각을 눌러요 · 지금 <b>${S.on.length}조각</b></p>`)+'<div class="hopbtn"><button class="gbtn g" data-ok>다 칠했어요!</button></div>';},
     click(e,m,S,A){const q=e.target.closest('[data-i]'),[n,d]=m.T[S.i];if(q){const i=+q.dataset.i,k=S.on.indexOf(i);k<0?S.on.push(i):S.on.splice(k,1);beep(500+S.on.length*60,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.on.length!==n){A.miss(`지금은 ${fr(S.on.length,d)}! ${d}조각 중에서 <b>${n}조각</b>을 칠해요.`);return;}if(S.i+1<m.T.length){S.i++;S.on=[];chord([659,880],.09,'triangle',.06,60);A.redraw();A.fb('좋아요! 하나 더 해 봐요.');}else A.pass();}},
   /* 수직선에서 소수 찾기 */
   num:{init(S,m){S.p=0;S.i=0;},html:(m,S,U)=>U.card(`<div class="qtl">${d1(m.T[S.i])}</div>${numS(m.mx,S.p,{x:'id="mSvg" style="touch-action:none"'})}<p class="ctx">화살표를 끌어 <b>${d1(m.T[S.i])}</b>에 놓아요</p>`)+'<div class="hopbtn"><button class="gbtn b" data-t="-1">−0.1</button><button class="gbtn b" data-t="1">+0.1</button><button class="gbtn g" data-ok>맞췄어요!</button></div>',
     set(e,m,S,A){const p=A.pos(e),n=Math.max(0,Math.min(m.mx*10,Math.round((p.x-22)/256*m.mx*10)));if(n!==S.p){S.p=n;beep(400+n*25,.02,'triangle',.03);A.redraw();}},down(e,m,S,A){this.set(e,m,S,A);return true;},move(e,m,S,A){this.set(e,m,S,A);},up(){},
     click(e,m,S,A){const t=e.target.closest('[data-t]');if(t){S.p=Math.max(0,Math.min(m.mx*10,S.p+ +t.dataset.t));beep(520,.04,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const w=m.T[S.i];if(S.p!==w){A.miss(`지금은 0.1이 <b>${S.p}개</b>인 곳! ${d1(w)}${jj(w%10,'은','는')} 0.1이 ${w}개예요.`);return;}if(S.i+1<m.T.length){S.i++;chord([659,880],.09,'triangle',.06,60);A.redraw();A.fb('딱 맞아요! 하나 더 해 봐요.');}else A.pass();}}};
  const LES={
   man:{title:'2~7차시 · 분수',ms:[
    {k:'steps',g:'rabbit',txt:'달을 넷이서 똑같이 나누려고 해요.',st:()=>[{ask:'이렇게 나누면 똑같을까요?',ans:'달라요',opts:['똑같아요','달라요'],hint:'조각의 크기를 견주어 봐요.'},{ask:'이제 똑같이 몇 조각이 되었나요?',ans:'4조각',opts:['4조각','2조각','8조각'],hint:'하나씩 세어 봐요.'},{ask:'한 조각은 전체의 얼마일까요?',ans:fr(1,4),opts:[fr(1,4),fr(4,1),fr(1,3)],hint:'4로 나눈 것 중의 1!'}],bd:n=>scH('eq',n),note:'똑같이 4로 나눈 것 중의 1은 '+fr(1,4)+', <b>4분의 1</b>이라고 읽어요.'},
    {k:'cut',g:'rat',T:[2,3,4],txt:'직접 똑같이 나눠 볼까요?',note:'모양과 크기가 모두 같아야 <b>똑같이</b> 나눈 거예요.'},
    {k:'shd',g:'bot',T:[[3,4],[2,6]],txt:'분수만큼 달을 밝혀 봐요.',note:'아래 수는 <b>분모</b>(나눈 수), 위 수는 <b>분자</b>(고른 수)예요.'},
    {k:'q',g:'rabbit',gen:'f1',D:0,txt:'그림을 분수로 나타내요.'},
    {k:'steps',g:'rat',txt:'분자가 1인 분수를 단위분수라고 해요.',st:()=>[{ask:'어느 조각이 가장 클까요?',ans:fr(1,2),opts:[fr(1,2),fr(1,3),fr(1,4)],hint:'달 조각을 눈으로 견주어 봐요.'},{ask:'많이 나눌수록 한 조각은?',ans:'작아져요',opts:['커져요','작아져요','똑같아요'],hint:'여럿이 나누면 내 몫은?'}],bd:n=>scH('un',n),note:'단위분수는 분모가 <b>작을수록 커요</b>!'},
    {k:'q',g:'bot',gen:'c1',D:0,txt:'분모가 같을 때는 어느 쪽이 클까요?'},{k:'q',g:'rabbit',gen:'u2',D:0,txt:'마지막! 단위분수를 견주어 봐요.'}]},
   man2:{title:'8~10차시 · 소수',ms:[
    {k:'steps',g:'rat',txt:'긴 떡을 똑같이 10조각으로 잘랐어요.',st:()=>[{ask:'한 조각은 전체의 얼마일까요?',ans:fr(1,10),opts:[fr(1,10),fr(10,1),fr(1,2)],hint:'10으로 나눈 것 중의 1!'},{ask:fr(1,10)+'을 소수로 쓰면?',ans:'0.1',opts:['0.1','1.0','10.1'],hint:'영 점 일이라고 읽어요.'},{ask:'0.1이 3개면?',ans:'0.3',opts:['0.3','3.1','3.0'],hint:'세 조각을 봐요.'}],bd:n=>scH('tn',n),note:fr(1,10)+' = <b>0.1</b>, 영 점 일이라고 읽어요.'},
    {k:'num',g:'rabbit',mx:1,T:[4,7],txt:'수직선에서 소수를 찾아요.',note:'0과 1 사이를 10칸으로! 한 칸이 <b>0.1</b>이에요.'},
    {k:'q',g:'bot',gen:'d1',D:0,txt:'분수와 소수를 바꿔 봐요.'},
    {k:'num',g:'rat',mx:2,T:[13,18],txt:'1보다 큰 소수도 찾아볼까요?',note:'1과 0.3만큼은 <b>1.3</b>, 일 점 삼이라고 읽어요.'},
    {k:'q',g:'rabbit',gen:'d2',D:1,txt:'화살표가 가리키는 소수를 읽어요.'},{k:'q',g:'bot',gen:'cd',D:1,txt:'마지막! 더 큰 소수는 어느 쪽일까요?'}]}};
  return makeMan(LES,KD);})();
