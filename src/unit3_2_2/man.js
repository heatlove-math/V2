/* ================= 개념 익히기 (3학년 2학기 2단원 2~10차시) ================= */
const Man=(()=>{
  const KD={
   /* 세로 나눗셈: 높은 자리부터 몫을 눌러 넣는다 */
   dvd:{init(S,m){S.i=0;S.q=[];S.r=0;S.L=[];},html(m,S,U){const D=String(m.a).split('').map(Number),n=D.length,cur=S.i<n?S.r*10+D[S.i]:0;return U.card(`<div class="dk3"><div class="q">${D.map((_,i)=>`<b class="${i===S.i?'bx':''}">${i<S.q.length?(S.q[i]===0&&S.q.slice(0,i).every(x=>!x)?'':S.q[i]):i===S.i?'?':''}</b>`).join('')}</div><div class="b"><i>${m.b}</i>${D.map((d,i)=>`<b class="${i===S.i?'on':''}">${S.r&&i===S.i?`<small>${S.r}</small>`:''}${d}</b>`).join('')}</div></div><p class="ctx">${['백','십','일'].slice(3-n)[S.i]?`<b>${cur}</b>에는 ${m.b}${jj(m.b,'이','가')} 몇 번 들어갈까요?`:''}</p>`)+`<div class="kp3">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button data-n="${k}">${k}</button>`).join('')}</div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-n]');if(!b)return;const D=String(m.a).split('').map(Number),v=S.r*10+D[S.i],q=Math.floor(v/m.b),k=+b.dataset.n;if(k!==q){A.miss(k>q?`${m.b} × ${k} = ${m.b*k}, ${v}보다 커요!`:`${m.b} × ${k} = ${m.b*k}! ${m.b}${jj(m.b,'이','가')} 더 들어가요.`);return;}S.q.push(q);S.r=v-q*m.b;S.i++;beep(560+S.i*110,.09,'triangle',.07);if(S.i>=D.length)A.pass();else{A.redraw();A.fb(S.r?`${m.b} × ${q} = ${m.b*q}! 남은 <b>${S.r}</b>${jj(S.r,'을','를')} 다음 자리로 내려요.`:`${m.b} × ${q} = ${m.b*q}, 딱 나눠져요!`);}}},
   /* 묶어서 나머지 찾기: 눌러서 b개씩 묶는다 */
   grp:{init(S,m){S.k=0;},html(m,S,U){const G=['#ff8fb8','#ffd23f','#5ac8f0','#8fe08a','#c79aff','#ffa04a'],on=S.k*m.b,mx=Math.floor(m.a/m.b);return U.card(`<div class="qtl">${m.a} ÷ ${m.b}</div><div class="gp3">${[...Array(m.a)].map((_,i)=>`<i style="background:${i<on?G[Math.floor(i/m.b)%6]:'#fffaf0'}"></i>`).join('')}</div><p class="ctx">${m.b}개씩 <b>${S.k}묶음</b>, 남은 것 <b>${m.a-on}개</b></p>`)+`<div class="hopbtn"><button class="gbtn b" data-t="1">${m.b}개 묶기</button><button class="gbtn b" data-t="-1">풀기</button><button class="gbtn g" data-ok>다 묶었어요!</button></div>`;},
     click(e,m,S,A){const t=e.target.closest('[data-t]'),mx=Math.floor(m.a/m.b);if(t){const n=S.k+ +t.dataset.t;if(n>mx){A.miss(`남은 ${m.a-S.k*m.b}개로는 ${m.b}개를 묶을 수 없어요!`);return;}if(n<0)return;S.k=n;beep(480+n*60,.07,'triangle',.06);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.k<mx)A.miss(`아직 ${m.a-S.k*m.b}개나 남았어요! 더 묶어 봐요.`);else A.pass();}}};
  const LES={
   man:{title:'2~5차시 · 똑같이 나누기',ms:[
    {k:'steps',g:'rabbit',txt:'조개 52개를 바구니 4개에 나눠요.',st:()=>[{ask:'바구니마다 몇 묶음씩?',ans:'1묶음',opts:['1묶음','2묶음','5묶음'],hint:'묶음 5개를 4곳에!'},{ask:'남은 1묶음과 낱개 2개는?',ans:'12개',opts:['12개','3개','102개'],hint:'10개 묶음을 풀어요.'},{ask:'한 바구니에는 모두 몇 개?',ans:'13개',opts:['13개','12개','31개'],hint:'10개와 3개!'}],bd:n=>scH('dis',n),note:'십의 자리부터 나누고, 남으면 <b>낱개로 풀어</b> 나눠요. 52 ÷ 4 = <b>13</b>'},
    {k:'dvd',g:'rat',a:84,b:2,txt:'세로로 써서 십의 자리부터 나눠요.',note:'8÷2=4, 4÷2=2! 답은 <b>42</b>'},
    {k:'dvd',g:'bot',a:72,b:3,txt:'십의 자리에서 남으면 내려요.',note:'7에서 1이 남아 <b>12</b>가 돼요. 12÷3=4! 답은 <b>24</b>'},
    {k:'q',g:'rabbit',gen:'t1',D:1,txt:'몇십을 나눠 봐요.'},{k:'q',g:'rat',gen:'t2',D:0,txt:'두 자리 수를 나눠 봐요.'},{k:'q',g:'bot',gen:'t2',D:1,txt:'마지막! 남으면 내려서 나눠요.'}]},
   man2:{title:'6~10차시 · 나머지',ms:[
    {k:'steps',g:'rat',txt:'조개 14개를 4개씩 담아요.',st:()=>[{ask:'4개씩 몇 봉지가 되나요?',ans:'3봉지',opts:['3봉지','4봉지','2봉지'],hint:'4, 8, 12!'},{ask:'남은 조개는 몇 개?',ans:'2개',opts:['2개','4개','6개'],hint:'14에서 12를 빼요.'}],bd:n=>scH('rem',n),note:'14 ÷ 4 = <b>3…2</b>! 3은 <b>몫</b>, 2는 <b>나머지</b>예요.'},
    {k:'grp',g:'rabbit',a:17,b:5,txt:'5개씩 직접 묶어 봐요.',note:'나머지 2는 <b>나누는 수 5보다 작아요</b>. 더는 묶을 수 없어요!'},
    {k:'q',g:'bot',gen:'t3',D:0,txt:'몫과 나머지를 구해 봐요.'},
    {k:'steps',g:'rat',txt:'맞게 나누었는지 확인하는 방법!',st:()=>[{ask:'4개씩 3봉지는 모두 몇 개?',ans:'12개',opts:['12개','7개','14개'],hint:'4 × 3!'},{ask:'남은 2개를 더하면?',ans:'14개',opts:['14개','10개','24개'],hint:'처음 조개 수가 나와요!'}],bd:n=>scH('chk',n),note:'<b>나누는 수 × 몫 + 나머지</b> = 나누어지는 수!'},
    {k:'dvd',g:'rabbit',a:536,b:4,txt:'세 자리 수도 백의 자리부터!',note:'536 ÷ 4 = <b>134</b>! 백, 십, 일 차례로 나눴어요.'},{k:'q',g:'bot',gen:'t4',D:0,txt:'마지막! 계산을 확인해 봐요.'}]}};
  return makeMan(LES,KD);})();
