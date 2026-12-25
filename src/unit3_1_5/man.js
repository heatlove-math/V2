/* ================= 개념 익히기 (3학년 1학기 5단원 2~7차시) ================= */
const Man=(()=>{
  const KD={
   /* 자에서 눈금 맞추기 */
   rul:{init(S,m){S.p=20;S.i=0;},html:(m,S,U)=>U.card(`<div class="qtl">${LC(m.T[S.i])}</div>${rulS(S.p,{p:S.p,c:'#8fd4ff',x:'id="mSvg" style="touch-action:none"'})}<p class="ctx">빨간 표시를 끌어 길이를 맞춰요</p>`)+'<div class="hopbtn"><button class="gbtn b" data-t="-1">−1 mm</button><button class="gbtn b" data-t="1">+1 mm</button><button class="gbtn g" data-ok>맞췄어요!</button></div>',
     set(e,S,A){const p=A.pos(e),n=Math.max(0,Math.min(80,Math.round((p.x-18)/264*80)));if(n!==S.p){S.p=n;beep(400+n*5,.02,'triangle',.03);A.redraw();}},down(e,m,S,A){this.set(e,S,A);return true;},move(e,m,S,A){this.set(e,S,A);},up(){},
     click(e,m,S,A){const t=e.target.closest('[data-t]');if(t){S.p=Math.max(0,Math.min(80,S.p+ +t.dataset.t));beep(520,.04,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const w=m.T[S.i];if(S.p!==w){A.miss(`지금은 <b>${LC(S.p)||'0'}</b>! ${S.p<w?'조금 더 길게':'조금 더 짧게'} 해 봐요.`);return;}if(S.i+1<m.T.length){S.i++;chord([659,880],.09,'triangle',.06,60);A.redraw();A.fb('딱 맞아요! 하나 더 해 봐요.');}else A.pass();}},
   /* 초침 맞추기 */
   sec:{init(S,m){S.p=0;S.i=0;},html:(m,S,U)=>U.card(`<div class="qtl">${m.T[S.i]}초</div>${clkS(null,null,S.p,{x:'id="mSvg" style="touch-action:none"'})}<p class="ctx">초침을 돌려 <b>${m.T[S.i]}초</b>에 맞춰요</p>`)+'<div class="hopbtn"><button class="gbtn b" data-t="-1">− 1초</button><button class="gbtn b" data-t="1">+ 1초</button><button class="gbtn g" data-ok>맞췄어요!</button></div>',
     set(e,S,A){const p=A.pos(e),n=(Math.round(Math.atan2(p.x-90,90-p.y)/6.2832*60)+60)%60;if(n!==S.p){S.p=n;beep(700,.02,'triangle',.03);A.redraw();}},down(e,m,S,A){this.set(e,S,A);return true;},move(e,m,S,A){this.set(e,S,A);},up(){},
     click(e,m,S,A){const t=e.target.closest('[data-t]');if(t){S.p=(S.p+ +t.dataset.t+60)%60;beep(700,.04,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const w=m.T[S.i];if(S.p!==w){A.miss(`지금은 <b>${S.p}초</b>! 숫자 1은 5초, 2는 10초예요.`);return;}if(S.i+1<m.T.length){S.i++;chord([659,880],.09,'triangle',.06,60);A.redraw();A.fb('딱 맞아요! 하나 더 해 봐요.');}else A.pass();}},
   /* 시간 더하고 빼기: 60 묶기와 풀기 */
   tim:{init(S,m){S.r=m.op==='+'?m.a.map((x,i)=>x+m.b[i]):[...m.a];S.d=0;},html:(m,S,U)=>{const U_=m.u,row=(L,c='',p='')=>`<div class="tr3 ${c}"><em>${p}</em>${L.map((x,i)=>`<span class="${x>59&&i?'hot':''}">${x}<small>${U_[i]}</small></span>`).join('')}</div>`;return U.card(`<div class="tb3">${row(m.a)}${row(m.b,'',m.op)}<hr>${m.op==='+'?row(S.r,'rs'):`<p class="ctx">지금 가진 시간</p>${row(S.r,'rs')}`}</div>`)+`<div class="hopbtn"><button class="gbtn b" data-t>${m.op==='+'?(U_[1]==='초'?'60초를 1분으로':'60분을 1시간으로'):(U_[1]==='초'?'1분을 60초로':'1시간을 60분으로')}</button><button class="gbtn g" data-ok>${m.op==='+'?'다 묶었어요!':'이제 뺄 수 있어요!'}</button></div>`;},
     click(e,m,S,A){const U_=m.u;if(e.target.closest('[data-t]')){if(m.op==='+'){if(S.r[1]<60){A.miss(`${S.r[1]}${U_[1]}는 60보다 작아서 묶을 수 없어요!`);return;}S.r[1]-=60;S.r[0]++;}else{if(S.r[1]>=m.b[1]){A.miss('벌써 뺄 수 있어요!');return;}S.r[0]--;S.r[1]+=60;}Fx('boom',.6);chord([523,784,1047],.1,'triangle',.07,60);A.redraw();A.fb(m.op==='+'?`뚝딱! 60${U_[1]}가 <b>1${U_[0]}</b>로!`:`뚝딱! 1${U_[0]}${U_[0]==='시'?'간':''}이 <b>60${U_[1]}</b>로!`);return;}if(!e.target.closest('[data-ok]'))return;if(m.op==='+'?S.r[1]>59:S.r[1]<m.b[1])A.miss(m.op==='+'?`아직 60${U_[1]}가 넘어요!`:`${S.r[1]}에서 ${m.b[1]}${jj(m.b[1],'을','를')} 뺄 수 없어요!`);else A.pass();}}};
  const LES={
   man:{title:'2~4차시 · mm와 km',ms:[
    {k:'steps',g:'rabbit',txt:'커다란 자를 자세히 들여다봐요.',st:()=>[{ask:'1 cm가 작은 눈금 몇 칸으로 나뉘었나요?',ans:'10칸',opts:['10칸','5칸','100칸'],hint:'한 칸씩 세어 봐요.'},{ask:'작은 눈금 한 칸의 길이는?',ans:'1 mm',opts:['1 mm','1 cm','1 m'],hint:'1 cm보다 훨씬 작아요!'}],bd:n=>scH('mm',n),note:'<b>1 cm = 10 mm</b>! 1 mm는 <b>1 밀리미터</b>라고 읽어요.'},
    {k:'rul',g:'rat',T:[37,64],txt:'자에서 길이를 맞춰 봐요. 큰 눈금부터!',note:'64 mm는 <b>6 cm 4 mm</b>와 같아요.'},
    {k:'q',g:'bot',gen:'m1',D:0,txt:'cm와 mm를 바꿔 봐요.'},
    {k:'steps',g:'rabbit',txt:'구름배가 100 m씩 10번 날아가요.',st:()=>[{ask:'100 m를 10번 가면 모두 몇 m?',ans:'1000 m',opts:['1000 m','100 m','10 m'],hint:'100이 10개면?'},{ask:'1000 m를 다르게 부르면?',ans:'1 km',opts:['1 km','1 cm','10 km'],hint:'킬로미터라고 읽어요.'}],bd:n=>scH('km',n),note:'<b>1000 m = 1 km</b>! 1 km는 <b>1 킬로미터</b>라고 읽어요.'},
    {k:'q',g:'rat',gen:'k1',D:0,txt:'km와 m를 바꿔 봐요.'},{k:'q',g:'bot',gen:'un',D:0,txt:'어떤 단위가 어울릴까요?'},{k:'q',g:'rabbit',gen:'m2',D:0,txt:'마지막! 연필의 길이를 재 봐요.'}]},
   man2:{title:'5~7차시 · 초와 시간',ms:[
    {k:'steps',g:'rat',txt:'시계의 빨간 바늘은 초침이에요.',st:()=>[{ask:'초침이 작은 눈금 한 칸을 가는 시간은?',ans:'1초',opts:['1초','1분','5초'],hint:'똑딱! 아주 짧아요.'},{ask:'초침이 한 바퀴 도는 데 걸리는 시간은?',ans:'60초',opts:['60초','12초','100초'],hint:'작은 눈금이 모두 60칸!'},{ask:'60초는 몇 분일까요?',ans:'1분',opts:['1분','6분','60분'],hint:'그동안 분침은 한 칸 갔어요.'}],bd:n=>scH('sec',n),note:'초침이 한 바퀴 돌면 <b>60초 = 1분</b>! 분침이 한 칸 움직여요.'},
    {k:'sec',g:'rabbit',T:[25,42],txt:'초침을 직접 돌려 봐요.',note:'숫자 5는 <b>25초</b>, 숫자 8에서 두 칸 더 가면 <b>42초</b>!'},
    {k:'tim',g:'bot',op:'+',u:['분','초'],a:[3,45],b:[2,30],txt:'분은 분끼리, 초는 초끼리 더했어요. 60초가 넘으면?',note:'75초에서 60초를 1분으로! 3분 45초 + 2분 30초 = <b>6분 15초</b>'},
    {k:'tim',g:'rat',op:'−',u:['시','분'],a:[5,20],b:[2,40],txt:'20분에서 40분을 뺄 수 없어요. 어떻게 할까요?',note:'1시간을 60분으로 바꾸면 80분! 5시 20분 − 2시 40분 = <b>2시간 40분</b>'},
    {k:'q',g:'rabbit',gen:'s1',D:0,txt:'분과 초를 바꿔 봐요.'},{k:'q',g:'bot',gen:'ta',D:0,txt:'시간을 더해 봐요.'},{k:'q',g:'rat',gen:'ts',D:0,txt:'마지막! 걸린 시간을 구해요.'}]}};
  return makeMan(LES,KD);})();
