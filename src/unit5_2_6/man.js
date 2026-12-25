/* ================= 개념 파일 (평균과 가능성 2~7차시) ================= */
const Man=(()=>{
  const KD={
   /* 칸 하나씩 옮겨 고르게 만들기 */
   level:{init(S,m){S.L=[...m.L];S.on=null;S.n=0;},html:(m,S,U)=>U.card(`<div class="qtl">모든 줄을 <b>같은 높이</b>로!</div>${barS(S.L,{on:S.on,max:Math.max(...m.L),w:34,h:14,z:1.15})}`)+`<p class="mtip">${S.on==null?'높은 줄을 눌러 상자 하나를 들어요':'낮은 줄을 눌러 내려놓아요'}</p>`,
     click(e,m,S,A){const b=e.target.closest('[data-b]');if(!b)return;const i=+b.dataset.b;if(S.on==null){if(S.L[i]<1)return;S.on=i;beep(520,.05,'triangle',.05);A.redraw();return;}if(S.on===i){S.on=null;A.redraw();return;}if(S.L[i]>=Math.max(...m.L)){A.miss('그 줄은 이미 높아요. <b>낮은 줄</b>에 놓아요!');S.on=null;A.redraw();return;}S.L[S.on]--;S.L[i]++;S.n++;S.on=null;chord([520,700],.07,'triangle',.05,50);A.redraw();if(new Set(S.L).size===1)A.pass();}},
   /* 돌림판 칠하기 */
   wheel:{init(S,m){S.L=Array(m.n).fill(-1);S.c=0;},html:(m,S,U)=>U.card(`<div class="qtl">${m.q}</div>${whS(S.L,190,1)}`)+`<div class="pal">${m.cs.map(k=>`<button data-c="${k}" class="${S.c===k?'on':''}" style="--c:${Rail.C[k]}">${Rail.N[k]}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn g" data-ok ${S.L.includes(-1)?'disabled':''}>다 칠했어요</button></div>`,
     click(e,m,S,A){let b=e.target.closest('[data-c]');if(b){S.c=+b.dataset.c;beep(500,.05,'triangle',.05);A.redraw();return;}b=e.target.closest('[data-s]');if(b){S.L[+b.dataset.s]=S.c;beep(620,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const c=[0,1,2,3].map(k=>S.L.filter(x=>x===k).length);if(m.ok(c,m.n))A.pass();else A.miss(m.no(c,m.n));}},
   /* 가능성이 낮은 것부터 차례로 */
   order:{init(S,m){S.on=[];S.o=m.sh||[2,0,3,1];},html:(m,S,U)=>U.card(`<div class="qtl">${m.q}</div>`)+`<div class="nbt pic n2">${S.o.map(i=>`<button data-v="${i}" class="${S.on.includes(i)?'ok':''}">${m.t(m.L[i])}${S.on.includes(i)?`<em>${S.on.indexOf(i)+1}</em>`:''}</button>`).join('')}</div>`,
     click(e,m,S,A){const b=e.target.closest('.nbt [data-v]');if(!b)return;const i=+b.dataset.v;if(S.on.includes(i))return;if(i!==S.on.length){A.miss(m.no);return;}S.on.push(i);chord([480+i*90,640+i*90],.08,'triangle',.06,50);A.redraw();if(S.on.length===m.L.length)A.pass();}}};
  const LES={
   man:{title:'2~3차시 · 평균',ms:[
    {k:'steps',g:'rabbit',txt:'칸마다 실은 상자의 수가 달라 열차가 기우뚱해요!',st:()=>[{ask:'어떻게 하면 똑바로 달릴까요?',ans:'고르게 싣기',opts:['한 칸에 몰아 싣기','고르게 싣기'],hint:'무게가 비슷해야 안 기울어요.'},{ask:'5개, 2개, 5개를 고르게 하면 한 칸에?',ans:'4개',opts:['3개','4개','5개'],hint:'5개짜리에서 하나씩 옮겨요.'}],bd:n=>scH('even',n),note:'자료의 값을 <b>고르게</b> 하여 나타낸 값을 <b>평균</b>이라고 해요.'},
    {k:'level',g:'rat',L:[7,3,6,4],txt:'상자를 옮겨 <b>고르게</b> 만들어 봐요.',note:'고르게 했더니 모두 5개! 그래서 평균은 <b>5</b>예요.'},
    {k:'steps',g:'bot',txt:'옮기지 않고 <b>계산</b>으로도 구해요: 8, 6, 4, 10',st:()=>[{ask:'자료의 값을 모두 더하면?',ans:'28',opts:['18','28','38'],hint:'8 + 6 + 4 + 10'},{ask:'자료의 수는?',ans:'4개',opts:['3개','4개','10개'],hint:'수가 몇 개 있나요?'},{ask:'평균은?',ans:'7',opts:['6','7','28'],hint:'28 ÷ 4'}],bd:n=>barS([8,6,4,10],{w:32,h:10}),note:'평균 = <b>자료 값의 합 ÷ 자료의 수</b>'},
    {k:'q',g:'rabbit',gen:'av',D:0,txt:'직접 구해 봐요.'},{k:'q',g:'rat',gen:'av',D:1,txt:'마지막! 한 번 더!'}]},
   man2:{title:'4차시 · 평균을 활용해요',ms:[
    {k:'steps',g:'bot',txt:'네 칸의 평균이 <b>6개</b>래요. 한 칸이 가려졌어요!',st:()=>[{ask:'네 칸에 실은 상자는 모두 몇 개?',ans:'24개',opts:['10개','18개','24개'],hint:'평균 6 × 4칸!'},{ask:'보이는 상자의 합은?',ans:'17개',opts:['17개','19개','21개'],hint:'5 + 8 + 4'},{ask:'가려진 칸의 상자는?',ans:'7개',opts:['6개','7개','8개'],hint:'24 − 17'}],bd:n=>barS([5,8,4,n>2?7:null],{w:32,h:11,max:8}),note:'<b>평균 × 자료의 수 = 자료 값의 합</b>! 거꾸로 이용하면 모르는 값을 찾아요.'},
    {k:'q',g:'rabbit',gen:'us',D:0,txt:'직접 풀어 봐요.'},{k:'q',g:'rat',gen:'us',D:1,txt:'평균을 거꾸로 써 봐요.'},{k:'q',g:'bot',gen:'st',D:0,txt:'마지막! 생활 속에서도 찾아요.'}]},
   man3:{title:'5차시 · 가능성을 말로',ms:[
    {k:'steps',g:'rat',txt:'어떤 일이 일어나길 기대할 수 있는 정도가 <b>가능성</b>이에요.',st:()=>[{ask:'"내일은 해가 동쪽에서 뜰 거예요."',ans:'확실하다',opts:['불가능하다','반반이다','확실하다'],hint:'언제나 그래요!'},{ask:'"주사위 눈의 수가 7이 나올 거예요."',ans:'불가능하다',opts:['불가능하다','반반이다','확실하다'],hint:'주사위에 7이 있나요?'},{ask:'"동전을 던지면 숫자면이 나올 거예요."',ans:'반반이다',opts:['불가능하다','반반이다','확실하다'],hint:'두 면 중 하나!'}],bd:n=>scH('spin',n),note:'가능성은 <b>불가능하다, ~아닐 것 같다, 반반이다, ~일 것 같다, 확실하다</b>로 나타내요.'},
    {k:'steps',g:'rabbit',txt:'확실하지도 불가능하지도 않은 일도 있어요.',st:()=>[{ask:'주사위를 굴리면 6이 나올 거예요.',ans:'아닐 것 같다',opts:['아닐 것 같다','반반이다','그럴 것 같다'],hint:'여섯 면 중 하나뿐!'},{ask:'주사위를 굴리면 2 이상이 나올 거예요.',ans:'그럴 것 같다',opts:['아닐 것 같다','반반이다','그럴 것 같다'],hint:'2, 3, 4, 5, 6… 다섯 면이나 돼요.'}],bd:n=>`<div class="dic">${[1,2,3,4,5,6].map(k=>`<i class="${n>0?(k>1?'y':''):(k===6?'y':'')}">${k}</i>`).join('')}</div>`,note:'전체 중 <b>얼마나 많은 경우</b>에 일어나는지 생각해요.'},
    {k:'q',g:'bot',gen:'sy',D:1,txt:'직접 골라 봐요.'},{k:'q',g:'rat',gen:'sy',D:2,txt:'마지막! 한 번 더!'}]},
   man4:{title:'6~7차시 · 비교하고 수로 나타내기',ms:[
    {k:'order',g:'rabbit',q:'<b>빨강</b>이 나올 가능성이 <b>낮은</b> 것부터 눌러요',txt:'돌림판의 빨간 칸을 비교해요.',L:[[0,8],[2,6],[4,4],[7,1]],t:c=>whS(grp(c),96),no:'더 <b>낮은</b> 것이 있어요. 빨간 칸이 적은 것부터!',note:'그 색이 차지하는 부분이 <b>넓을수록</b> 가능성이 높아요.'},
    {k:'steps',g:'rat',txt:'가능성을 <b>수</b>로 나타내요.',st:()=>[{ask:'불가능한 일의 가능성은?',ans:'0',opts:['0',HF,'1'],hint:'절대 일어나지 않으면 0!'},{ask:'확실한 일의 가능성은?',ans:'1',opts:['0',HF,'1'],hint:'반드시 일어나면 1!'},{ask:'반반인 일의 가능성은?',ans:HF,opts:['0',HF,'1'],hint:'0과 1의 한가운데!'}],bd:n=>`<svg viewBox="0 0 280 74" style="width:min(290px,100%)"><path d="M24 30H256" stroke="#1b1d40" stroke-width="4"/>${[['불가능하다',0,2],['반반이다',1,3],['확실하다',2,3]].map(([t,k],i)=>`<circle cx="${24+k*116}" cy="30" r="${[0,2,1].indexOf(i)<n?10:7}" fill="${[0,2,1].indexOf(i)<n?'#ffc93a':'#fff'}" stroke="#1b1d40" stroke-width="3"/><text x="${24+k*116}" y="62" text-anchor="${['start','middle','end'][k]}" ${k!==1?`dx="${k?22:-22}"`:''} font-family="Jua" font-size="16" fill="#1b1d40">${t}</text>`).join('')}</svg>`,note:'불가능하다 <b>0</b>, 반반이다 <b>1⁄2</b>, 확실하다 <b>1</b>!'},
    {k:'wheel',g:'bot',n:6,cs:[0,1],q:`빨강이 나올 가능성이 <b>${'1⁄2'}</b>이 되게 칠해요`,txt:'색을 고르고 돌림판의 칸을 눌러요.',ok:(c,n)=>c[0]*2===n,no:(c,n)=>`빨강이 ${n}칸 중 ${c[0]}칸이에요. <b>절반</b>이 되게 칠해요!`,note:'6칸 중 <b>3칸</b>이 빨강이면 가능성은 1⁄2이에요.'},
    {k:'wheel',g:'rabbit',n:8,cs:[0,1,2],q:'<b>파랑</b>이 가장 높고, <b>노랑</b>은 0이 되게!',txt:'두 가지 조건을 모두 맞춰요.',ok:(c,n)=>c[2]===0&&c[1]>c[0]&&c[0]>=0,no:c=>c[2]?'노랑은 <b>한 칸도</b> 없어야 가능성이 0이에요.':'파랑 칸이 빨강 칸보다 <b>많아야</b> 해요.',note:'칸을 어떻게 나누는지에 따라 가능성을 <b>만들 수</b> 있어요.'},
    {k:'q',g:'rat',gen:'nu',D:1,txt:'마지막! 수로 나타내요.'}]}};
  return makeMan(LES,KD);})();
