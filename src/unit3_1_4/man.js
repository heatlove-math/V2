/* ================= 개념 익히기 (3학년 1학기 4단원 2~6차시) ================= */
const Man=(()=>{const pad=()=>`<div class="kp3">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>`;
  const KD={
   /* 둘로 나누어 곱하기: 빈칸 세 개를 차례로 채운다 */
   spl:{init(S,m){S.k=0;S.v='';S.r=[];},html:(m,S,U)=>{const t=m.a-m.a%10,o=m.a%10,b=m.b,cell=(i,v)=>S.k>i?`<b class="ok">${v}</b>`:S.k===i?`<b class="nw">${S.v||'?'}</b>`:'<b>□</b>';return U.card(`<div class="qtl">${m.a} × ${b}</div>${areaS(m.a,b,{r:[S.k>0,S.k>1],f:S.k===0?1:S.k===1?0:undefined})}<div class="sp3"><span>${t} × ${b} = ${cell(0,t*b)}</span><span>${o} × ${b} = ${cell(1,o*b)}</span><span>모두 더하면 ${cell(2,m.a*b)}</span></div>`)+pad();},
     click(e,m,S,A){const g=e.target.closest('[data-n]');if(!g)return;const t=m.a-m.a%10,o=m.a%10,w=String([t*m.b,o*m.b,m.a*m.b][S.k]);S.v+=g.dataset.n;if(!w.startsWith(S.v)){S.v='';A.redraw();A.miss(['몇 × 몇을 구하고 <b>0</b>을 붙여요.',`<b>${o} × ${m.b}</b>! 파란 동그라미를 세어 봐요.`,`${t*m.b} + ${o*m.b}${jj(o*m.b,'을','를')} 구해요.`][S.k]);return;}beep(500+S.v.length*90,.07,'triangle',.07);if(S.v===w){S.k++;S.v='';A.redraw();if(S.k>2)A.pass();else{chord([659,880],.09,'triangle',.06,50);A.fb('맞아요! 다음 칸도 채워요.');}}else A.redraw();}},
   /* 세로셈 */
   col:{init(S,m){S.k=0;S.r=[];S.c={};},html:(m,S,U)=>{const {a,b}=m,o=a%10*b,c=Math.floor(o/10),t=dg(a,1),x=t*b;const q=S.k===0?`일의 자리: <b>${a%10} × ${b}</b>${o>9?'의 끝자리는?':'은?'.replace('은',jj(b,'은','는'))}`:S.k===1?`십의 자리: ${t} × ${b}${c?` + <b>${c}</b>`:''}${x+c>9?'의 끝자리는?':'은?'.replace('은',c?jj(c,'은','는'):jj(b,'은','는'))}`:'백의 자리로 올린 수를 써요.';return U.card(colM(a,b,S.r,S.c,S.k))+`<div class="qbig" style="font-size:20px">${q}</div>${pad()}`;},
     click(e,m,S,A){const g=e.target.closest('[data-n]');if(!g)return;const n=+g.dataset.n,{a,b}=m,o=a%10*b,c=Math.floor(o/10),s=dg(a,1)*b+c,w=[o%10,s%10,Math.floor(s/10)][S.k];if(n!==w){A.miss(S.k===0?`${a%10} × ${b} = ${o}! ${o>9?'<b>끝자리</b>만 쓰고 나머지는 올려요.':''}`:S.k===1?(c?`${dg(a,1)} × ${b} = ${s-c}, 올린 <b>${c}</b>도 더해요!`:`${dg(a,1)} × ${b} = ${s}`):'올린 수를 그대로 써요.');return;}S.r[S.k]=n;beep(520+S.k*120,.08,'triangle',.07);if(S.k===0&&c)S.c[1]=c;if(S.k===1&&s>9)S.c[2]=Math.floor(s/10);S.k++;const N=a*b>99?3:2;A.redraw();if(S.k>=N)A.pass();else A.fb(S.k===1&&c?`<b>${c}</b>${jj(c,'은','는')} 십의 자리로 뚝딱 올려요!`:'좋아요! 다음 자리로!');}}};
  const LES={
   man:{title:'2차시 · 몇십 곱하기 몇',ms:[
    {k:'steps',g:'rabbit',txt:'쇠못 30개 묶음이 2개 있어요. 모두 몇 개일까요?',st:()=>[{ask:'30은 10개 묶음이 몇 개?',ans:'3개',opts:['3개','30개','2개'],hint:'묶음을 세어 봐요.'},{ask:'10개 묶음이 3 × 2 = 6개! 모두 몇 개?',ans:'60개',opts:['60개','6개','32개'],hint:'10개 묶음이 6개면?'}],bd:n=>scH('tens',n),note:'3 × 2 = 6이니 30 × 2 = <b>60</b>. 0을 하나 붙여요!'},
    {k:'steps',g:'rat',txt:'같은 방법으로 40 × 3을 구해요.',st:()=>[{ask:'먼저 4 × 3은?',ans:'12',opts:['12','7','43'],hint:'사 삼?'},{ask:'10개 묶음이 12개! 40 × 3은?',ans:'120',opts:['120','12','1200'],hint:'0을 <b>하나</b> 붙여요.'}],bd:n=>areaS(40,3,{r:[n>1]}),note:'<b>4 × 3 = 12</b>, <b>40 × 3 = 120</b>! 곱해지는 수가 10배면 곱도 10배예요.'},
    {k:'q',g:'bot',gen:'m0',D:0,txt:'직접 곱해 봐요.'},{k:'q',g:'rabbit',gen:'m0',D:1,txt:'마지막! 0을 잊지 마요.'}]},
   man2:{title:'3~6차시 · 올림 곱셈',ms:[
    {k:'steps',g:'rat',txt:'도깨비가 12명씩 3줄로 섰어요.',st:()=>[{ask:'12는 10과 2! 먼저 10 × 3은?',ans:'30',opts:['30','13','3'],hint:'주황 도깨비를 봐요.'},{ask:'이번에는 2 × 3은?',ans:'6',opts:['6','5','23'],hint:'파란 도깨비를 봐요.'},{ask:'모두 더하면?',ans:'36',opts:['36','306','63'],hint:'30 + 6!'}],bd:n=>scH('rows',n),note:'<b>10 × 3 = 30, 2 × 3 = 6</b>. 더하면 12 × 3 = 36!'},
    {k:'spl',g:'rabbit',a:24,b:3,txt:'십의 자리와 일의 자리를 나누어 곱해요.',note:'20 × 3 = 60, 4 × 3 = 12. 더하면 <b>72</b>!'},
    {k:'col',g:'bot',a:52,b:3,txt:'세로셈으로! 십의 자리 곱이 10을 넘어요.',note:'5 × 3 = 15. <b>1은 백의 자리로</b>! 52 × 3 = 156'},
    {k:'col',g:'rat',a:27,b:3,txt:'이번에는 일의 자리에서 올림이 있어요.',note:'7 × 3 = 21. <b>2를 십의 자리로</b> 올려 6 + 2 = 8. 27 × 3 = 81'},
    {k:'col',g:'rabbit',a:58,b:4,txt:'올림이 두 번이에요. 올린 수를 잊지 마요!',note:'8 × 4 = 32, 5 × 4 = 20에 <b>3을 더해</b> 23. 58 × 4 = 232'},
    {k:'q',g:'bot',gen:'m3',D:1,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'st',D:1,txt:'마지막! 이야기 문제예요.'}]}};
  return makeMan(LES,KD);})();
