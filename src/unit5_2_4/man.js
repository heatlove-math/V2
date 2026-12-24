/* ================= 개념 파일 (소수의 곱셈 2~8차시) ================= */
const Man=(()=>{
  const KD={
   /* 얼음판에서 겹치는 칸만큼 가로·세로를 맞춘다 */
   cut:{init(S){S.a=1;S.b=1;},html:(m,S,U)=>U.card(`<div class="qtl">${fx(m.a,1)} × ${fx(m.b,1)}</div>${gr10(S.a,S.b)}`)+`<div class="ctw"><div><small>가로</small><button data-s="a" data-d="-1">−</button><b>${fx(S.a,1)}</b><button data-s="a" data-d="1">+</button></div><div><small>세로</small><button data-s="b" data-d="-1">−</button><b>${fx(S.b,1)}</b><button data-s="b" data-d="1">+</button></div></div><div class="hopbtn"><button class="gbtn g" data-ok>이만큼 잘라요</button></div>`,
     click(e,m,S,A){const b=e.target.closest('[data-s]');if(b){S[b.dataset.s]=Math.max(1,Math.min(10,S[b.dataset.s]+ +b.dataset.d));beep(500,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;if(S.a===m.a&&S.b===m.b){A.fb(`${m.a} × ${m.b} = <b>${m.a*m.b}칸</b>! 한 칸은 0.01`);setTimeout(()=>A.pass(),900);}else A.miss(`가로 ${fx(m.a,1)}, 세로 ${fx(m.b,1)}에 맞춰요.`);}},
   /* 소수점을 알맞은 자리에 톡 */
   dotp:{init(S){S.k=0;},html:(m,S,U)=>U.card(`<div class="ptr">${m.L} = ?</div><div class="dgt">${[...m.N].map((c,i)=>`<i>${c}</i>${`<button data-p="${m.N.length-1-i}" class="${S.k===m.N.length-1-i&&S.t?'on':''}" aria-label="소수점 자리"></button>`}`).join('')}</div>`)+`<p class="mtip">숫자 사이 동그라미를 눌러 <b>소수점</b>을 찍어요!</p>`,
     click(e,m,S,A){const b=e.target.closest('[data-p]');if(!b)return;const k=+b.dataset.p;if(k!==m.k2){A.miss(`두 수의 소수점 아래 자리 수를 더하면 <b>${m.k2}자리</b>예요. 뒤에서부터 세어요!`);return;}S.k=k;S.t=1;chord([660,880],.1,'triangle',.06,50);A.redraw();A.pass();}},
   pick:{init(S){S.on=[];},html:(m,S,U)=>U.card(`<div class="qtl">${m.q}</div>`)+`<div class="nbt fq6">${m.L.map((a,i)=>`<button data-v="${i}" class="${S.on.includes(i)?'ok':''}">${m.t(a)}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn g" data-ok ${S.on.length?'':'disabled'}>다 골랐어요 (${S.on.length}개)</button></div>`,
     click(e,m,S,A){const b=e.target.closest('.nbt [data-v]');if(b){const x=+b.dataset.v;S.on.includes(x)?S.on=S.on.filter(q=>q!==x):S.on.push(x);beep(500,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const bad=S.on.find(i=>!m.ok(m.L[i])),miss=m.L.filter((x,i)=>m.ok(x)&&!S.on.includes(i));if(bad!=null)A.miss(m.why(m.L[bad]));else if(miss.length)A.miss(`맞게 골랐어요. 그런데 <b>${miss.length}개</b> 더 있어요!`);else A.pass();}}};
  const LES={
   man:{title:'2~3차시 · (소수)×(자연수)',ms:[
    {k:'steps',g:'rabbit',txt:'코코아 한 잔에 <b>0.4 L</b>! 세 잔이면 얼마일까요?',st:()=>[{ask:'0.4는 0.1이 몇 개인가요?',ans:'4개',opts:['4개','40개'],hint:'0.1, 0.2, 0.3, 0.4!'},{ask:'세 잔이면 0.1이 모두 몇 개?',ans:'12개',opts:['7개','12개'],hint:'4 × 3이에요.'},{ask:'그래서 0.4 × 3은?',ans:'1.2',opts:['0.12','1.2','12'],hint:'0.1이 12개면 1.2!'}],bd:n=>scH('cups',n),note:'0.1이 <b>몇 개</b>인지 생각하면 자연수의 곱셈처럼 계산할 수 있어요.'},
    {k:'steps',g:'rat',txt:'분수로 바꾸어도 돼요. <b>1.27 × 3</b>을 풀어 봐요.',st:()=>[{ask:'자연수로 127 × 3은?',ans:'381',opts:['371','381','411'],hint:'100 × 3, 20 × 3, 7 × 3!'},{ask:'1.27은 소수 몇 자리 수?',ans:'두 자리',opts:['한 자리','두 자리'],hint:'소수점 뒤에 숫자가 2개!'},{ask:'그래서 1.27 × 3은?',ans:'3.81',opts:['0.381','3.81','38.1'],hint:'소수 두 자리로 찍어요.'}],bd:n=>`<div class="bigx">1.27 × 3</div>`,note:'자연수처럼 곱하고, 곱해지는 소수의 <b>소수점 자리에 맞추어</b> 찍어요.'},
    {k:'q',g:'bot',gen:'dn',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rabbit',gen:'dn',D:1,txt:'마지막! 소수 두 자리 수도 도전!'}]},
   man2:{title:'4~5차시 · (자연수)×(소수)',ms:[
    {k:'steps',g:'rat',txt:'누리는 <b>40 kg</b>, 눈사람은 누리의 <b>0.7배</b>예요.',st:()=>[{ask:'눈사람은 40 kg보다?',ans:'가벼워요',opts:['가벼워요','무거워요'],hint:'0.7배는 1배보다 작아요.'},{ask:'40 × 7 = 280. 그럼 40 × 0.7은?',ans:'28',opts:['2.8','28','280'],hint:'7의 0.1배이니 곱도 0.1배!'}],bd:n=>`<div class="bigx">40 × 0.7</div>`,note:'곱하는 수가 <b>0.1배</b>가 되면 곱도 <b>0.1배</b>가 돼요.'},
    {k:'pick',g:'bot',q:'곱이 <b>20보다 큰</b> 식을 모두 골라요',L:[1.3,.9,2.1,.5,1.05,.99],t:a=>`20 × ${a}`,ok:a=>a>1,why:a=>`${a}는 1보다 작으니 곱이 20보다 작아져요!`.replace(/^([\d.]+)는/,(m,x)=>jo(x,'은','는')),txt:'계산하지 않고 어림해요!',note:'<b>1보다 큰 소수</b>를 곱하면 커지고, <b>1보다 작은 소수</b>를 곱하면 작아져요.'},
    {k:'q',g:'rabbit',gen:'nd',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'nd',D:1,txt:'마지막! 한 번 더!'}]},
   man3:{title:'6~7차시 · (소수)×(소수)',ms:[
    {k:'cut',g:'rabbit',a:6,b:4,txt:'가로세로 1 m인 얼음판에서 <b>0.6 × 0.4</b>만큼 잘라요.',note:'100칸 가운데 24칸! 한 칸은 0.01이니까 <b>0.6 × 0.4 = 0.24</b>'},
    {k:'steps',g:'rat',txt:'1.5 × 1.3을 두 가지로 풀어요.',st:()=>[{ask:`분수로 바꾸면 ${frx(15,10)} × ${frx(13,10)}. 분모의 곱은?`,ans:'100',opts:['10','20','100'],hint:'10 × 10!'},{ask:'15 × 13 = 195. 그래서 답은?',ans:'1.95',opts:['19.5','1.95','0.195'],hint:'195를 100으로 나눠요.'}],bd:n=>`<div class="bigx">1.5 × 1.3</div>`,note:'(소수 한 자리) × (소수 한 자리) = <b>소수 두 자리</b>!'},
    {k:'cut',g:'bot',a:3,b:3,txt:'이번엔 <b>0.3 × 0.3</b>! 속기 쉬워요.',note:'0.3 × 0.3은 0.9가 아니라 <b>0.09</b>! 9칸뿐이에요.'},
    {k:'q',g:'rabbit',gen:'dd',D:0,txt:'직접 계산해 봐요.'},{k:'q',g:'rat',gen:'dd',D:1,txt:'마지막! 1보다 큰 소수도 도전!'}]},
   man4:{title:'8차시 · 곱의 소수점 위치',ms:[
    {k:'steps',g:'bot',txt:'<b>2.37</b>에 10, 100, 1000을 곱해요.',st:()=>[{ask:'2.37 × 10은?',ans:'23.7',opts:['2.370','23.7','237'],hint:'소수점이 오른쪽으로 한 칸!'},{ask:'2.37 × 100은?',ans:'237',opts:['23.7','237','2370'],hint:'오른쪽으로 두 칸!'},{ask:'237 × 0.01은?',ans:'2.37',opts:['23.7','2.37','0.237'],hint:'왼쪽으로 두 칸!'}],bd:n=>scH('slide',n),note:'10, 100, 1000을 곱하면 <b>오른쪽</b>으로, 0.1, 0.01, 0.001을 곱하면 <b>왼쪽</b>으로 옮겨요.'},
    {k:'dotp',g:'rabbit',L:'2.4 × 1.3',N:'312',k2:2,txt:'24 × 13 = 312예요. 소수점은 어디에?',note:'한 자리 + 한 자리 = 두 자리! <b>3.12</b>'},
    {k:'dotp',g:'rat',L:'0.24 × 1.3',N:'0312',k2:3,txt:'앞에 0도 필요해요. 소수점은 어디에?',note:'두 자리 + 한 자리 = 세 자리! <b>0.312</b>'},
    {k:'q',g:'bot',gen:'pt',D:1,txt:'소수점의 자리만 정해요.'},{k:'q',g:'rabbit',gen:'ten',D:1,txt:'마지막! 소수점이 미끄러져요.'}]}};
  return makeMan(LES,KD);})();
