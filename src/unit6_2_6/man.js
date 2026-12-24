/* ================= 개념 훈련 (원기둥, 원뿔, 구 2~6차시) ================= */
const Man=(()=>{
  const wnet=(w,need)=>{const u=126/24,W=w*u,x=75-W/2,r=need/6.2832*u;return `<svg class="cnt" viewBox="0 0 150 150" style="width:230px;max-width:100%"><g stroke="#1b1d40" stroke-width="2.500"><rect x="${x}" y="50" width="${W}" height="48" fill="#bfe4ff"/><circle cx="75" cy="${50-r}" r="${r}" fill="#ffe27a"/><circle cx="75" cy="${98+r}" r="${r}" fill="#ffe27a"/></g><path d="M75 ${50-r}H${75+r}" stroke="#1a8a4a" stroke-width="3"/><text x="75" y="80" text-anchor="middle" font-family="Jua" font-size="17" fill="#d9264a">${w} cm</text><text x="${75+r+18}" y="${54-r}" text-anchor="middle" font-family="Jua" font-size="13" fill="#1a8a4a">3 cm</text></svg>`;};
  const KD={
   /* 돌려서 만들기 */
   rev:{init(S){S.p=-1;S.k=0;},html:(m,S,U)=>U.card(`<div class="qtl"><b>${SNM[m.t]}</b> 만들기</div><div class="rvw">${S.p<0?'<span class="em">?</span>':S.k?sol(S.p,'rv',{z:1.05}):`<div class="spn">${flt(['q','a','h'][S.p],110)}</div>`}</div>`)+`<div class="nbt n3">${[0,1,2].map(i=>`<button data-p="${i}" class="${S.p===i?'ok':''}">${flt(['q','a','h'][i],46)}</button>`).join('')}</div><div class="hopbtn">${S.k?'<button class="gbtn g" data-ok>완성!</button>':`<button class="gbtn g" data-t ${S.p<0?'disabled':''}>빙글 돌리기</button>`}</div>`,
     click(e,m,S,A){const b=e.target.closest('[data-p]');if(b){S.p=+b.dataset.p;S.k=0;beep(500,.06,'triangle',.05);A.redraw();return;}if(e.target.closest('[data-t]')){S.k=1;chord([440,560,700,880],.1,'triangle',.06,60);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.p===m.t)A.pass();else A.miss(`이건 <b>${SNM[S.p]}</b>예요! 다른 모양을 돌려 봐요.`.replace(/(기둥|뿔)<\/b>예요/,'$1</b>이에요'));}},
   /* 전개도의 가로를 원주에 맞추기 */
   nw:{init(S,m){S.w=m.w;},html:(m,S,U)=>U.card(wnet(S.w,18)+'<p class="ctx">원주율 <b>3</b></p>')+`<div class="nbt n2"><button data-d="-1">가로 줄이기</button><button data-d="1" class="ok">가로 늘리기</button></div><div class="hopbtn"><button class="gbtn g" data-ok>접어 보기</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-d]');if(b){S.w=Math.max(8,Math.min(24,S.w+ +b.dataset.d));beep(400+S.w*16,.06,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.w===18)A.pass();else A.miss(S.w<18?'틈이 벌어져요! 가로는 <b>밑면의 둘레</b>와 같아야 해요.':'겹쳐요! 가로는 <b>3 × 2 × 3</b>이에요.');}}};
  const LES={
   man:{title:'2차시 · 원기둥',ms:[
    {k:'steps',g:'rabbit',txt:'로켓의 몸통은 <b>원기둥</b>이에요. 끌어서 돌려 봐요!',st:()=>[{ask:'위와 아래에 있는 면은?',ans:'합동인 원',opts:['합동인 원','크기가 다른 원','사각형'],hint:'돌려서 아래쪽도 봐요.'},{ask:'옆을 둘러싼 면은?',ans:'굽은 면',opts:['굽은 면','평평한 면'],hint:'손으로 쓰다듬는다고 생각해요.'}],bd:()=>sol(0,'l1',{}),note:'서로 평행하고 합동인 두 면이 <b>밑면</b>, 옆을 둘러싼 굽은 면이 <b>옆면</b>이에요.'},
    {k:'rev',g:'rat',t:0,txt:'어떤 모양을 돌리면 <b>원기둥</b>이 될까요?',note:'<b>직사각형</b>의 한 변을 축으로 한 바퀴 돌리면 원기둥!'},
    {k:'q',g:'bot',gen:'cy',D:0,txt:'원기둥을 살펴봐요.'},{k:'q',g:'rabbit',gen:'cy',D:1,txt:'마지막! 한 번 더!'}]},
   man2:{title:'3~4차시 · 원기둥의 전개도',ms:[
    {k:'steps',g:'bot',txt:'원기둥을 잘라 <b>펼치면</b>?',st:()=>[{ask:'옆면은 어떤 모양이 될까요?',ans:'직사각형',opts:['직사각형','원','삼각형'],hint:'통조림 종이를 벗겨 봐요.'},{ask:'옆면의 가로는 어디의 길이와 같을까요?',ans:'밑면의 둘레',opts:['밑면의 둘레','밑면의 지름','원기둥의 높이'],hint:'원을 빙 둘러싸고 있었어요.'}],bd:n=>scH('roll',n),note:'옆면의 가로 = <b>밑면의 둘레</b>, 세로 = <b>원기둥의 높이</b>'},
    {k:'nw',g:'rat',w:12,txt:'반지름 <b>3 cm</b>에 맞게 옆면의 가로를 늘려요.',note:'3 × 2 × 3 = <b>18 cm</b>. 딱 맞게 감싸요!'},
    {k:'q',g:'rabbit',gen:'nt',D:0,txt:'전개도를 살펴봐요.'},{k:'q',g:'bot',gen:'nt',D:1,txt:'원주율이 달라졌어요.'},{k:'q',g:'rat',gen:'nt',D:1,txt:'마지막! 한 번 더!'}]},
   man3:{title:'5차시 · 원뿔',ms:[
    {k:'steps',g:'rabbit',txt:'로켓의 머리는 <b>원뿔</b>이에요.',st:()=>[{ask:'초록색 선분의 이름은?',ans:'모선',opts:['높이','모선','지름'],hint:'꼭짓점과 밑면의 둘레를 이어요.'},{ask:'빨간 선분의 이름은?',ans:'높이',opts:['높이','모선','반지름'],hint:'밑면에 수직이에요.'}],bd:()=>sol(1,'l3',{hl:'4 cm',ml:'5 cm',rl:'3 cm'}),note:'평평한 면이 <b>밑면</b>, 뾰족한 점이 <b>꼭짓점</b>. 모선은 셀 수 없이 많아요.'},
    {k:'rev',g:'bot',t:1,txt:'어떤 모양을 돌리면 <b>원뿔</b>이 될까요?',note:'<b>직각삼각형</b>을 돌리면 원뿔! 빗변이 모선이 돼요.'},
    {k:'q',g:'rat',gen:'cn',D:0,txt:'원뿔을 살펴봐요.'},{k:'q',g:'rabbit',gen:'cn',D:1,txt:'마지막! 한 번 더!'}]},
   man4:{title:'6차시 · 구',ms:[
    {k:'steps',g:'rat',txt:'별처럼 동그란 <b>구</b>예요.',st:()=>[{ask:'위에서 보면 어떤 모양?',ans:'원',opts:['원','타원','사각형'],hint:'어떻게 돌려도 똑같아요!'},{ask:'중심에서 겉면까지의 선분은?',ans:'구의 반지름',opts:['구의 반지름','구의 높이','모선'],hint:'원과 똑같아요.'}],bd:()=>sol(2,'l4',{rl:'5 cm'}),note:'구는 <b>어느 방향에서 보아도 원</b>! 가장 안쪽 점이 구의 중심이에요.'},
    {k:'rev',g:'rabbit',t:2,txt:'어떤 모양을 돌리면 <b>구</b>가 될까요?',note:'<b>반원</b>을 지름을 축으로 돌리면 구!'},
    {k:'q',g:'bot',gen:'sp',D:0,txt:'구를 살펴봐요.'},{k:'q',g:'rat',gen:'vw',D:0,txt:'세 도형을 견주어 봐요.'},{k:'q',g:'rabbit',gen:'rv',D:1,txt:'마지막! 돌려 만든 도형이에요.'}]}};
  return makeMan(LES,KD);})();
