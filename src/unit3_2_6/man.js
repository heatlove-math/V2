/* ================= 개념 익히기 (3학년 2학기 6단원 2~5차시) ================= */
const Man=(()=>{
  /* 표를 보고 그림을 놓아 그림그래프 한 줄 만들기. T: [이름, 수, 큰 그림 값] */
  const KD={put:{init(S,m){S.i=0;S.a=0;S.b=0;},html(m,S,U){const [n,q,u]=m.T[S.i],th=THM[m.th||0],w=[u,u/10],now=S.a*w[0]+S.b*w[1];return U.card(`<div class="qtl">${n}, ${q}${th.u}!</div>${pgS([[n,now]],th,w)}<p class="ctx">큰 그림 <b>${S.a}개</b> · 작은 그림 <b>${S.b}개</b></p>`)+`<div class="hopbtn kd3"><button class="gbtn b" data-a="1">큰 그림</button><button class="gbtn b" data-b="1">작은 그림</button><button class="gbtn" data-c>지우기</button><button class="gbtn g" data-ok>다 됐어요!</button></div>`;},
     click(e,m,S,A){const c=q=>e.target.closest(q),[n,q,u]=m.T[S.i];if(c('[data-a]')){S.a=Math.min(5,S.a+1);beep(420+S.a*50,.08,'triangle',.06);A.redraw();return;}if(c('[data-b]')){S.b=Math.min(9,S.b+1);beep(620+S.b*40,.06,'triangle',.05);A.redraw();return;}if(c('[data-c]')){S.a=S.b=0;A.redraw();return;}if(!c('[data-ok]'))return;const v=S.a*u+S.b*u/10;if(v!==q){A.miss(`지금은 <b>${v}</b>! ${Math.floor(q/u)!==S.a?`${u}${jj(u,'이','가')} 몇 개인지 봐요.`:'작은 그림을 다시 세어 봐요.'}`);return;}Fx('boom',.5);if(S.i+1<m.T.length){S.i++;S.a=S.b=0;A.redraw();A.fb('딱 맞아요! 한 줄 더!');}else A.pass();}}};
  const LES={
   man:{title:'2~3차시 · 읽기',ms:[
    {k:'steps',g:'rabbit',txt:'떡을 고른 손님을 그림으로 나타냈어요.',st:()=>[{ask:'큰 그림 3개는 몇 명일까요?',ans:'30명',opts:['30명','3명','13명'],hint:'큰 그림 하나가 10명!'},{ask:'작은 그림 4개는?',ans:'4명',opts:['4명','40명','14명'],hint:'작은 그림 하나가 1명!'},{ask:'모두 몇 명일까요?',ans:'34명',opts:['34명','7명','43명'],hint:'30과 4를 더해요.'}],bd:n=>scH('row',n),note:'알려고 하는 수를 그림으로 나타낸 그래프가 <b>그림그래프</b>!'},
    {k:'q',g:'rat',gen:'g1',D:0,txt:'그림을 보고 수를 읽어요.'},
    {k:'steps',g:'bot',txt:'어느 음식이 인기가 많을까요?',st:()=>[{ask:'가장 많은 것은?',ans:'전',opts:['전','떡','과일'],hint:'큰 그림이 가장 많은 줄!'},{ask:'가장 적은 것은?',ans:'과일',opts:['과일','떡','전'],hint:'큰 그림이 가장 적은 줄!'}],bd:n=>scH('cmp',n),note:'먼저 <b>큰 그림</b>을 견주고, 같으면 작은 그림을 견줘요.'},
    {k:'q',g:'rabbit',gen:'r1',D:1,txt:'그림이 많다고 수가 큰 건 아니에요!'},{k:'q',g:'rat',gen:'r2',D:0,txt:'얼마나 더 많은지 구해요.'},{k:'q',g:'bot',gen:'g2',D:1,txt:'마지막! 그림그래프 정리예요.'}]},
   man2:{title:'4~5차시 · 만들기',ms:[
    {k:'put',g:'rat',T:[['떡',23,10],['전',31,10]],txt:'그림을 놓아 그림그래프를 만들어요.',note:'<b>10씩</b> 묶어 큰 그림, 나머지는 작은 그림!'},
    {k:'q',g:'rabbit',gen:'m3',D:0,txt:'표를 보고 빈 줄을 채워요.'},
    {k:'put',g:'bot',th:1,T:[['해 마을',240,100],['달 마을',130,100]],txt:'수가 커지면 100과 10으로 나타내요.',note:'큰 그림은 <b>100마리</b>, 작은 그림은 <b>10마리</b>!'},
    {k:'steps',g:'rat',txt:'손님에게 직접 물어 조사해요!',st:()=>[{ask:'떡을 고른 손님은?',ans:'3명',opts:['3명','1명','2명'],hint:'떡 앞에 선 손님을 세어요.'},{ask:'조사한 손님은 모두?',ans:'6명',opts:['6명','5명','3명'],hint:'3, 1, 2를 더해요.'}],bd:n=>scH('srv',n),note:'<b>정하기 → 조사하기 → 표 → 그림그래프</b> 차례로 해요!'},
    {k:'q',g:'rabbit',gen:'s1',D:0,txt:'표를 완성해요.'},{k:'q',g:'bot',gen:'s2',D:0,txt:'마지막! 조사한 자료를 살펴요.'}]}};
  return makeMan(LES,KD);})();
