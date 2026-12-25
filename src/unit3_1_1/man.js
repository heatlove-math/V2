/* ================= 개념 익히기 (3학년 1학기 1단원 2~7차시) ================= */
const Man=(()=>{const pad=()=>`<div class="kp3">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>`;
  const KD={
   /* 열 개씩 묶기 */
   tie:{init(S,m){const p=[2,1,0].map(k=>dg(m.a,k)+dg(m.b,k));S.p=p;S.z=0;},html:(m,S,U)=>{const p=S.p;return U.card(`<div class="qtl">${m.a} + ${m.b}</div>${wonS(0,{p,h:118})}<p class="ctx">엽전 <b>${p[2]}개</b>, 꿰미 <b>${p[1]}개</b>, 궤짝 <b>${p[0]}개</b></p>`)+`<div class="hopbtn"><button class="gbtn b" data-t="2">엽전 10개 묶기</button><button class="gbtn b" data-t="1">꿰미 10개 묶기</button></div><div class="hopbtn" style="margin-top:8px"><button class="gbtn g" data-ok>더 묶을 것이 없어요!</button></div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-t]');if(b){const i=+b.dataset.t;if(S.p[i]<10){A.miss(`${i===2?'엽전':'꿰미'}이 ${S.p[i]}개뿐이에요. <b>10개</b>가 모여야 묶어요!`.replace('꿰미이','꿰미가'));return;}S.p[i]-=10;S.p[i-1]++;Fx('boom',.6);chord([523,784,1047],.1,'triangle',.07,60);A.redraw();A.fb(i===2?'뚝딱! 엽전 10개가 <b>꿰미 1개</b>로!':'뚝딱! 꿰미 10개가 <b>궤짝 1개</b>로!');return;}if(!e.target.closest('[data-ok]'))return;if(S.p[2]>9||S.p[1]>9)A.miss('아직 <b>10개</b>가 넘는 자리가 있어요!');else A.pass();}},
   /* 윗자리 깨뜨려 빌리기 */
   brk:{init(S,m){S.p=[2,1,0].map(k=>dg(m.a,k));},html:(m,S,U)=>{const p=S.p;return U.card(`<div class="qtl">${m.a} − ${m.b}</div>${wonS(0,{p,h:118})}<p class="ctx">낼 것: 궤짝 <b>${dg(m.b,2)}</b>, 꿰미 <b>${dg(m.b,1)}</b>, 엽전 <b>${dg(m.b,0)}</b></p>`)+`<div class="hopbtn"><button class="gbtn b" data-t="0">궤짝 깨기</button><button class="gbtn b" data-t="1">꿰미 깨기</button></div><div class="hopbtn" style="margin-top:8px"><button class="gbtn g" data-ok>이제 낼 수 있어요!</button></div>`;},
     click(e,m,S,A){const b=e.target.closest('[data-t]');if(b){const i=+b.dataset.t;if(S.p[i]<1){A.miss('깨뜨릴 것이 없어요! <b>윗자리</b>부터 깨요.');return;}if(S.p[i+1]>=dg(m.b,1-i)&&S.p[i+1]>=10){A.miss('벌써 넉넉해요!');return;}S.p[i]--;S.p[i+1]+=10;Fx('boom',.7);A.redraw();A.fb(i===0?'뚝딱! 궤짝 1개가 <b>꿰미 10개</b>로!':'뚝딱! 꿰미 1개가 <b>엽전 10개</b>로!');return;}if(!e.target.closest('[data-ok]'))return;const bad=[0,1,2].findIndex(i=>S.p[i]<dg(m.b,2-i));if(bad>=0)A.miss(`${['궤짝이','꿰미가','엽전이'][bad]} 모자라요! 윗자리를 깨뜨려요.`);else A.pass();}},
   /* 세로셈 한 자리씩 */
   col:{init(S,m){S.k=0;S.r=[];S.c={};S.w=0;},html:(m,S,U)=>{const op=m.op,k=S.k,c=S.cy||0,x=dg(m.a,k),y=dg(m.b,k),N=op==='+'&&m.a+m.b>999?4:3;let q='';if(k===3)q='백의 자리에서 받아올린 1을 천의 자리에 써요.';else if(op==='+')q=`${plW(k)}의 자리: ${c?'<b>1</b> + ':''}${x} + ${y}. 끝자리는?`;else{const v=x-c;q=v<y?`${plW(k)}의 자리: ${c?`${x}에서 1을 빌려줘 ${v<0?'9':v}, `:''}10을 빌려 <b>${v<0?v+10:v+10}</b> − ${y}는?`:`${plW(k)}의 자리: ${c?`빌려주고 남은 <b>${v}</b>`:x} − ${y}는?`;}return U.card(colH(m.a,m.b,op,S.r,S.c,k))+`<div class="qbig" style="font-size:20px">${q}</div>${pad()}`;},
     click(e,m,S,A){const b=e.target.closest('[data-n]');if(!b)return;const n=+b.dataset.n,k=S.k,c=S.cy||0,x=dg(m.a,k),y=dg(m.b,k);let want,cy=0;if(k===3)want=1;else if(m.op==='+'){const s=x+y+c;want=s%10;cy=s>9?1:0;}else{const v=x-c;want=(v-y+10)%10;cy=v<y?1:0;}if(n!==want){A.miss(m.op==='+'?(k<3&&x+y+c>9?`합이 ${x+y+c}! <b>끝자리</b>만 쓰고 1은 윗자리로 보내요.`:c?'올려 준 <b>1</b>도 함께 더했나요?':'다시 더해 봐요.'):(cy?'윗자리에서 <b>10</b>을 빌려 와서 빼요.':c?'아랫자리에 <b>1</b>을 빌려줬어요!':'다시 빼 봐요.'));return;}S.r[k]=n;S.cy=cy;beep(520+k*120,.08,'triangle',.07);S.k++;
       if(m.op==='+'&&cy)S.c[k+1]='1';if(m.op==='−'&&cy&&k<2){S.c['x'+(k+1)]=1;S.c[k+1]=(dg(m.a,k+1)-1+10)%10;}
       const N=m.op==='+'&&m.a+m.b>999?4:3;if(S.k>=N){A.redraw();A.pass();}else{A.redraw();A.fb(cy?(m.op==='+'?'1은 <b>윗자리로</b> 뚝딱!':'윗자리에서 <b>10</b>을 빌렸어요!'):'좋아요! 다음 자리로!');}}}};
  const LES={
   man:{title:'2~4차시 · 세 자리 수의 덧셈',ms:[
    {k:'steps',g:'rabbit',txt:'장터에 엽전이 모였어요. 모두 몇 개일까요?',st:()=>[{ask:'213 + 142. 먼저 3 + 2는?',ans:'5',opts:['5','6','32'],hint:'엽전끼리 모아요.'},{ask:'십의 자리 1 + 4는? (꿰미끼리)',ans:'5',opts:['3','5','14'],hint:'꿰미 1개와 4개!'},{ask:'백의 자리까지 더하면?',ans:'355',opts:['355','553','345'],hint:'백의 자리 2 + 1 = 3'}],bd:n=>scH('join',n),note:'<b>같은 자리끼리</b> 더해요. 213 + 142 = 355'},
    {k:'tie',g:'rat',a:245,b:138,txt:'열 개가 모이면 방망이로 뚝딱! 하나로 묶어요.',note:'엽전 13개는 <b>꿰미 1개와 엽전 3개</b>. 245 + 138 = 383'},
    {k:'col',g:'bot',op:'+',a:356,b:218,txt:'세로셈으로 해 봐요. 일의 자리부터!',note:'일의 자리 합이 14! 4를 쓰고 <b>1은 십의 자리로</b> 올렸어요. 이것이 <b>받아올림</b>이에요.'},
    {k:'col',g:'rabbit',op:'+',a:587,b:645,txt:'이번에는 받아올림이 여러 번이에요!',note:'받아올림을 할 때마다 올려 준 <b>1을 함께</b> 더해요. 587 + 645 = 1232'},
    {k:'q',g:'rat',gen:'a1',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rabbit',gen:'a2',D:1,txt:'마지막! 받아올림을 조심해요.'}]},
   man2:{title:'5~7차시 · 세 자리 수의 뺄셈',ms:[
    {k:'steps',g:'rat',txt:'엽전 468개로 253개짜리 떡을 사요.',st:()=>[{ask:'일의 자리 8 − 3은?',ans:'5',opts:['5','11','4'],hint:'엽전 8개에서 3개를 내요.'},{ask:'십의 자리 6 − 5는?',ans:'1',opts:['1','2','11'],hint:'꿰미 6개에서 5개!'},{ask:'남은 엽전은 모두?',ans:'215',opts:['215','512','225'],hint:'백의 자리 4 − 2 = 2'}],bd:n=>scH('pay',n),note:'뺄셈도 <b>같은 자리끼리</b>! 468 − 253 = 215'},
    {k:'brk',g:'rabbit',a:352,b:127,txt:'엽전 2개로는 7개를 못 내요! 무엇을 깨뜨릴까요?',note:'꿰미 1개를 깨면 엽전 10개! <b>12 − 7 = 5</b>. 352 − 127 = 225'},
    {k:'col',g:'bot',op:'−',a:574,b:238,txt:'세로셈으로 해 봐요. 모자라면 빌려 와요!',note:'십의 자리에서 10을 빌려 왔어요. 이것이 <b>받아내림</b>! 빌려준 자리는 1 작아져요.'},
    {k:'col',g:'rat',op:'−',a:623,b:257,txt:'이번에는 받아내림이 두 번이에요!',note:'13 − 7 = 6, 11 − 5 = 6, 5 − 2 = 3. 623 − 257 = <b>366</b>'},
    {k:'q',g:'rabbit',gen:'s1',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'s2',D:1,txt:'마지막! 두 번 빌려 와요.'}]}};
  return makeMan(LES,KD);})();
