/* ================= 개념 훈련 (직육면체의 부피와 겉넓이 1~4차시) ================= */
const Man=(()=>{
  const KD={
   /* 상자를 직접 만들기: 조건에 맞으면 어떤 모양이든 정답 */
   bl:{init(S,m){[S.a,S.b,S.c]=m.s||[1,1,1];},html:(m,S,U)=>{const V=S.a*S.b*S.c,st=(k,n)=>`<div class="sb6"><small>${n}</small><button data-k="${k}" data-d="-1" aria-label="${n} 줄이기">−</button><b>${S[k]}</b><button data-k="${k}" data-d="1" aria-label="${n} 늘리기">＋</button></div>`;return U.card(`<div class="qtl">${m.q}</div><div class="bw6">${boxV(S.a,S.b,S.c,{grid:1,w:240,h:170})}</div>`)+st('a','가로')+st('b','세로')+st('c','높이')+`<div class="hopbtn"><button class="gbtn g" data-ok>완성!</button></div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-k]');if(b){const k=b.dataset.k;S[k]=Math.max(1,Math.min(8,S[k]+ +b.dataset.d));beep(420+S[k]*40,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const {a,b:q,c}=S,V=a*q*c,F=(a*q+q*c+a*c)*2;if(m.v){if(V===m.v)A.pass();else A.miss(`${a} × ${q} × ${c} = <b>${V}</b>! ${V<m.v?'더 크게':'더 작게'} 만들어요.`);}else if(F===m.f)A.pass();else A.miss(`(${a*q} + ${q*c} + ${a*c}) × 2 = <b>${F}</b>! ${F<m.f?'더 넓게':'더 좁게'} 만들어요.`);}}};
  const LES={
   man:{title:'1차시 · 부피 견주기와 1 cm³',ms:[
    {k:'steps',g:'rabbit',txt:'어느 상자가 공간을 더 많이 차지할까요? 똑같은 블록을 채워 봐요!',st:()=>[{ask:'가 상자: 한 층에 6개씩 2층. 블록은 모두 몇 개?',ans:'12개',opts:['12개','8개','6개'],hint:'6 × 2!'},{ask:'나 상자: 한 층에 4개씩 4층. 모두 몇 개?',ans:'16개',opts:['16개','8개','12개'],hint:'4 × 4!'},{ask:'부피가 더 큰 상자는?',ans:'나 상자',opts:['가 상자','나 상자'],hint:'블록이 더 많이 들어가는 쪽!'}],bd:n=>scH('cmp',n),note:'어떤 물건이 공간에서 차지하는 크기를 <b>부피</b>라고 해요.'},
    {k:'steps',g:'rat',txt:'한 모서리가 <b>1 cm</b>인 정육면체를 단위로 써요.',st:()=>[{ask:'한 모서리가 1 cm인 정육면체의 부피는?',ans:'1 cm³',opts:['1 cm³','1 cm','1 cm²'],hint:'「1 세제곱센티미터」라고 읽어요.'},{ask:'이 블록 12개로 만든 상자의 부피는?',ans:'12 cm³',opts:['12 cm³','12 cm²','1 cm³'],hint:'1 cm³가 12개!'}],bd:n=>`<div class="bw6">${n?boxV(3,2,2,{grid:1}):boxV(1,1,1,{lb:[1,1,1]})}</div>`,note:'길이는 cm, 넓이는 cm², <b>부피는 cm³</b>! 그림을 끌어서 돌려 봐요.'},
    {k:'bl',g:'bot',q:'부피가 <b>24 cm³</b>인 상자를 만들어요',v:24,txt:'정답은 여러 가지! 원하는 모양으로 만들어요.',note:'모양이 달라도 블록 수가 같으면 <b>부피가 같아요</b>.'},
    {k:'q',g:'rat',gen:'cub',D:0,txt:'마지막! 보이지 않는 블록도 세요.'}]},
   man2:{title:'2차시 · 직육면체의 부피',ms:[
    {k:'steps',g:'rat',txt:'블록을 하나씩 세지 않는 방법이 있을까요?',st:()=>[{ask:'한 층에 가로 5개, 세로 3개. 한 층은 몇 개?',ans:'15개',opts:['15개','8개','53개'],hint:'5 × 3!'},{ask:'이렇게 4층이면 모두 몇 개?',ans:'60개',opts:['60개','19개','45개'],hint:'15 × 4!'},{ask:'그럼 부피를 구하는 식은?',ans:'가로 × 세로 × 높이',opts:['가로 × 세로 × 높이','가로 + 세로 + 높이'],hint:'5 × 3 × 4!'}],bd:n=>scH('lay',n),note:'직육면체의 부피 = <b>가로 × 세로 × 높이</b> = 밑면의 넓이 × 높이'},
    {k:'steps',g:'rabbit',txt:'정육면체는 모든 모서리가 같아요.',st:()=>[{ask:'한 모서리가 3 cm인 정육면체의 부피는?',ans:'27 cm³',opts:['27 cm³','9 cm³','54 cm³'],hint:'3 × 3 × 3!'},{ask:'한 모서리가 2배가 되면 부피는 몇 배?',ans:'8배',opts:['8배','2배','4배'],hint:'2 × 2 × 2!'}],bd:n=>`<div class="bw6">${n?boxV(6,6,6,{grid:1}):boxV(3,3,3,{grid:1})}</div>`,note:'정육면체의 부피 = <b>한 모서리 × 한 모서리 × 한 모서리</b>'},
    {k:'bl',g:'bot',q:'부피가 <b>30 cm³</b>, 어떤 모양이 될까요?',v:30,s:[2,2,2],txt:'세 수를 곱해 30이 되게!',note:'5 × 3 × 2, 6 × 5 × 1처럼 <b>여러 모양</b>이 나와요.'},
    {k:'q',g:'rat',gen:'vol',D:1,txt:'마지막! 세 길이를 곱해요.'}]},
   man3:{title:'3차시 · 1 m³',ms:[
    {k:'steps',g:'rabbit',txt:'우주 창고처럼 큰 것은 <b>m³</b>로 나타내요.',st:()=>[{ask:'한 모서리가 1 m인 정육면체의 부피는?',ans:'1 m³',opts:['1 m³','1 cm³','100 m³'],hint:'「1 세제곱미터」라고 읽어요.'},{ask:'1 m는 몇 cm?',ans:'100 cm',opts:['100 cm','10 cm','1000 cm'],hint:'자를 떠올려요!'},{ask:'그럼 1 m³는 몇 cm³?',ans:'1,000,000 cm³',opts:['1,000,000 cm³','10,000 cm³','100 cm³'],hint:'100 × 100 × 100!'}],bd:n=>scH('big',n),note:'1 m³ = 100 × 100 × 100 = <b>1,000,000 cm³</b>'},
    {k:'steps',g:'rat',txt:'알맞은 단위를 골라요.',st:()=>[{ask:'필통의 부피는 약 300 □',ans:'cm³',opts:['cm³','m³'],hint:'손에 들 수 있는 크기!'},{ask:'교실의 부피는 약 180 □',ans:'m³',opts:['cm³','m³'],hint:'사람이 여러 명 들어가요.'},{ask:'냉장고의 부피는 약 1 □',ans:'m³',opts:['cm³','m³'],hint:'1 cm³는 주사위만 해요.'}],bd:()=>`<div class="bigx">cm³ ? m³</div>`,note:'1 cm³는 <b>작은 주사위</b>, 1 m³는 <b>세탁기</b>보다 조금 큰 크기예요.'},
    {k:'steps',g:'bot',txt:'단위가 섞여 있으면 먼저 <b>맞춰요</b>!',st:()=>[{ask:'가로 200 cm는 몇 m?',ans:'2 m',opts:['2 m','20 m','0.2 m'],hint:'100 cm = 1 m!'},{ask:'가로 200 cm, 세로 3 m, 높이 2 m인 창고의 부피는?',ans:'12 m³',opts:['12 m³','1200 m³','7 m³'],hint:'2 × 3 × 2!'}],bd:()=>`<div class="bw6">${boxV(2,3,2,{grid:1})}</div>`,note:'<b>같은 단위</b>로 바꾼 다음에 곱해야 해요.'},
    {k:'q',g:'rabbit',gen:'m3',D:1,txt:'마지막! 0의 수를 조심해요.'}]},
   man4:{title:'4차시 · 겉넓이',ms:[
    {k:'steps',g:'rat',txt:'상자를 포장하려면 종이가 얼마나 필요할까요?',st:()=>[{ask:'직육면체의 면은 모두 몇 개?',ans:'6개',opts:['6개','4개','8개'],hint:'위, 아래, 앞, 뒤, 왼쪽, 오른쪽!'},{ask:'합동인 면은 몇 쌍일까요?',ans:'3쌍',opts:['3쌍','6쌍','2쌍'],hint:'마주 보는 면끼리!'},{ask:'여섯 면의 넓이의 합을 무엇이라고 할까요?',ans:'겉넓이',opts:['겉넓이','부피','둘레'],hint:'겉을 덮는 넓이!'}],bd:n=>scH('net',n),note:'직육면체의 <b>여섯 면의 넓이를 모두 더한 것</b>이 겉넓이예요.'},
    {k:'steps',g:'rabbit',txt:'가로 4 cm, 세로 3 cm, 높이 2 cm인 상자예요.',st:()=>[{ask:'위의 면의 넓이는?',ans:'12 cm²',opts:['12 cm²','8 cm²','6 cm²'],hint:'4 × 3!'},{ask:'서로 다른 세 면의 넓이는 12, 8, 6. 더하면?',ans:'26 cm²',opts:['26 cm²','24 cm²','52 cm²'],hint:'12 + 8 + 6!'},{ask:'겉넓이는?',ans:'52 cm²',opts:['52 cm²','26 cm²','24 cm²'],hint:'마주 보는 면이 하나씩 더! 26 × 2'}],bd:n=>`<div class="bw6">${boxV(4,3,2,{lb:[4,3,2],w:230,h:170,hl:n?undefined:0})}</div>`,note:'겉넓이 = <b>(서로 다른 세 면의 넓이의 합) × 2</b>'},
    {k:'bl',g:'bot',q:'겉넓이가 <b>40 cm²</b>인 상자를 만들어요',f:40,s:[3,2,1],txt:'돌려 보며 여섯 면을 모두 생각해요.',note:'부피가 같아도 <b>겉넓이는 다를 수</b> 있어요.'},
    {k:'q',g:'rat',gen:'sur',D:1,txt:'마지막! 여섯 면을 빠뜨리지 마요.'}]}};
  return makeMan(LES,KD);})();
