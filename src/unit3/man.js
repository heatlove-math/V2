/* ================= 개념 탐구 (곱셈과 나눗셈 1~6차시) ================= */
const Man=(()=>{
  const step=(ask,ans,W,hint)=>({ask,ans:String(ans),opts:shufA([ans,...W]).map(String),hint});
  const near=x=>[x+10,x-10],mulSteps=(a,b)=>{const u=b%10,t=b-u;return [step(`먼저 ${a} × ${u} = ?`,a*u,[a*u+10,a*u-20],`${a}의 일, 십, 백의 자리에 차례로 ${jo(u,'을','를')} 곱해요.`),step(`다음은 ${a} × <b>${t}</b> = ?`,a*t,[a*t/10,a*t+100],`${a} × ${t/10} = ${a*t/10}, 그 <b>열 배</b>예요. 십의 자리를 곱하니까요!`),step('두 수를 더하면?',a*b,[a*b+100,a*u+a*t/10],`자리를 맞추어 ${jo(a*u,'과','와')} ${a*t}의 합을 구해요.`)];};
  const LES={
   man:{title:'1차시 · 몇십 곱하기',ms:[
    {k:'ten',g:'rat',a:132,m:3,txt:'한 상자에 구슬이 <b>132개</b>! 상자 30개면 몇 개일까요? 버튼을 차례로 눌러 봐요.',q:'132 × 30 = ?',opts:['396','3960','39600'],ans:'3960',hint:'132 × 3 = 396이고, ×30은 그 <b>열 배</b>예요.',note:'×30은 <b>×3 하고 ×10</b>! 열 배를 하면 숫자가 왼쪽으로 <b>한 자리씩</b> 옮겨 가요.'},
    {k:'q',g:'rat',txt:'먼저 해도, 나중에 해도?',q:'214 × 20을 <b>214 × 10 × 2</b>로 계산해도 될까요?',opts:['네, 답이 같아요','아니요, 달라져요'],ans:'네, 답이 같아요',hint:'2140 × 2와 428 × 10을 각각 계산해 봐요.',note:'2140 × 2 = 4280, 428 × 10 = <b>4280</b>. 20은 2와 10의 곱이라 순서를 바꿔도 같아요.'},
    {k:'q',g:'rabbit',txt:'0이 여러 개일 땐 0의 개수를 세요.',q:'<b>400 × 20 = ?</b>',opts:['800','8000','80000'],ans:'8000',hint:'4 × 2 = 8. 400에는 0이 2개, 20에는 0이 1개!',note:'4 × 2 = 8에 0을 <b>2 + 1 = 3개</b> 붙여 <b>8000</b>!'},
    {k:'q',g:'monkey',gen:'x10',D:0,txt:'이제 직접 구해 봐요.'},
    {k:'q',g:'monkey',gen:'x10',D:1,txt:'마지막! 받아올림에 조심해요.'}]},
   man2:{title:'2차시 · 두 자리 수 곱하기',ms:[
    {k:'area',g:'rat',a:213,b:24,txt:'213개씩 24줄! 한 번에 어려우면 <b>나누어</b> 구해요. 버튼을 눌러 24줄을 나눠 봐요.',q:'213 × 24 = 4260 + 852 = ?',opts:['5112','1278','5012'],ans:'5112',hint:'4260 + 852를 자리를 맞추어 더해요.',note:'24를 <b>20과 4</b>로 나누어 곱하고 더하면 돼요!'},
    {k:'steps',g:'rabbit',txt:'방금 한 것을 <b>세로셈</b>으로 써 봐요. 물음표를 차례로 채워요.',st:()=>mulSteps(142,23),bd:n=>mulSheet(142,23,n,n+1),note:'둘째 줄은 십의 자리를 곱한 값이라 <b>열 배</b>예요. 그래서 끝에 0이 있어요!'},
    {k:'q',g:'rabbit',txt:'앗, 누가 틀리게 계산했어요!',q:()=>sheet(5,[{t:'142'},{t:'× 23'},'-',{t:'426'},{t:'284',c:'bad'},'-',{t:'710',c:'tot'}])+'<div>어디가 잘못됐을까요?</div>',opts:['142×20을 142×2로 썼어요','142×3을 틀렸어요','더하기를 틀렸어요'],ans:'142×20을 142×2로 썼어요',hint:'둘째 줄은 142 × <b>20</b>이어야 해요. 284일까요?',note:'142 × 20 = <b>2840</b>! 426 + 2840 = <b>3266</b>이 맞아요.'},
    {k:'steps',g:'monkey',txt:'받아올림이 있는 곱셈도 똑같아요.',st:()=>mulSteps(256,37),bd:n=>mulSheet(256,37,n,n+1),note:'256 × 7 = 1792, 256 × 30 = 7680, 더하면 <b>9472</b>!'},
    {k:'q',g:'monkey',gen:'x2',D:1,txt:'마지막! 스스로 계산해 봐요.'}]},
   man3:{title:'3차시 · 몇십으로 나누기',ms:[
    {k:'pack',g:'rabbit',a:120,b:30,txt:'진주 <b>120개</b>를 한 상자에 <b>30개씩</b> 담아요. 버튼을 눌러 담아 봐요!',note:'30씩 <b>4번</b> 담으니 딱 떨어져요. 120 ÷ 30 = <b>4</b>'},
    {k:'q',g:'rabbit',txt:'10개씩 묶어서 생각하면 쉬워져요.',q:'120 ÷ 30과 몫이 같은 것은?',opts:['12 ÷ 3','12 ÷ 30','120 ÷ 3'],ans:'12 ÷ 3',hint:'120은 10이 <b>12개</b>, 30은 10이 <b>3개</b>예요.',note:'10을 한 묶음으로 보면 <b>12묶음 ÷ 3묶음</b>! 그래서 몫이 같아요.'},
    {k:'pack',g:'rat',a:170,b:40,txt:'이번엔 <b>170개</b>를 <b>40개씩</b>! 더 담을 수 없으면 <b>다 담았어요</b>를 눌러요.',note:'40씩 4번 담고 10개가 남아요. 170 ÷ 40 = <b>4 … 10</b>'},
    {k:'q',g:'monkey',txt:'나눗셈이 맞았는지 확인해 봐요.',q:'170 ÷ 40 = 4 … 10을 <b>확인하는 식</b>은?',opts:['40 × 4 + 10 = 170','40 × 10 + 4 = 404','40 + 4 + 10 = 54'],ans:'40 × 4 + 10 = 170',hint:'나누는 수와 몫을 곱하고, 나머지를 더해요.',note:'<b>나누는 수 × 몫 + 나머지 = 나누어지는 수</b>가 되면 맞아요!'},
    {k:'q',g:'monkey',gen:'d10',D:1,txt:'마지막! 몫과 나머지를 구해요.'}]},
   man4:{title:'4차시 · 몇십몇으로 나누기',ms:[
    {k:'fix',g:'rat',a:157,b:32,s:5,txt:'157 ÷ 32! 32를 <b>30쯤</b>으로 보면 몫은 5쯤? 맞는지 고쳐 봐요.',note:'32 × 5 = 160은 157보다 커요. 몫을 <b>1 작게</b> 해서 157 ÷ 32 = <b>4 … 29</b>'},
    {k:'fix',g:'rabbit',a:199,b:28,s:6,txt:'199 ÷ 28! 28을 <b>30쯤</b>으로 보니 몫은 6쯤? 남은 수를 잘 봐요.',note:'6번 빼면 31이 남아 28을 <b>한 번 더</b> 뺄 수 있어요. 199 ÷ 28 = <b>7 … 3</b>'},
    {k:'q',g:'rabbit',txt:'나머지에는 규칙이 있어요.',q:'<b>□ ÷ 24</b>의 나머지가 될 수 <b>없는</b> 수는?',opts:['3','23','24'],ans:'24',hint:'24가 남았다면 24로 한 번 더 나눌 수 있겠죠?',note:'나머지는 언제나 <b>나누는 수보다 작아요!</b>'},
    {k:'steps',g:'monkey',txt:'세로셈으로 써 봐요. 물음표를 차례로 채워요.',st:()=>[step('183에 26이 몇 번 들어갈까요?',7,[6,8],'26 × 7 = 182, 26 × 8 = 208!'),step('26 × 7 = ?',182,[172,192],'20 × 7 = 140, 6 × 7 = 42. 더하면?'),step('183 − 182 = ?',1,[11,26],'183에서 182를 빼요.')],bd:n=>divSheet(183,26,n,false),note:'183 ÷ 26 = <b>7 … 1</b>. 확인: 26 × 7 + 1 = 183!'},
    {k:'q',g:'monkey',gen:'d1',D:1,txt:'마지막! 어림하고 고쳐서 구해요.'}]},
   man5:{title:'5차시 · 몫이 두 자리 수',ms:[
    {k:'q',g:'rat',txt:'계산하기 전에 몫의 자리부터!',q:'<b>512 ÷ 32</b>의 몫은 몇 자리 수일까요?',opts:['한 자리 수','두 자리 수'],ans:'두 자리 수',hint:'앞의 두 자리 <b>51</b>에 32가 들어가나요?',note:'51에 32가 들어가요! 그래서 몫은 <b>십의 자리</b>부터 시작해요.'},
    {k:'steps',g:'rat',txt:'<b>십의 자리</b>부터 차례로 나눠요.',st:()=>[step('51에 32가 몇 번 들어갈까요?',1,[2,3],'32 × 1 = 32, 32 × 2 = 64예요.'),step('몫 1은 십의 자리! 32 × <b>10</b> = ?',320,[32,310],'십의 자리 1은 <b>10</b>이에요.'),step('512 − 320 = ?',192,[182,292],'512에서 320을 빼요.'),step('192에 32가 몇 번 들어갈까요?',6,[5,7],'32 × 6 = 192!'),step('32 × 6 = ?',192,[182,202],'30 × 6 = 180, 2 × 6 = 12'),step('192 − 192 = ?',0,[10,32],'같은 수를 빼면?')],bd:n=>divSheet(512,32,n,true),note:'512 ÷ 32 = <b>16</b>! 10번 빼고, 6번 더 뺀 거예요.'},
    {k:'q',g:'rabbit',txt:'이번엔 자리를 잘 봐요.',q:'다음 중 몫이 <b>한 자리 수</b>인 것은?',opts:['450 ÷ 36','315 ÷ 42','624 ÷ 26'],ans:'315 ÷ 42',hint:'앞의 두 자리가 나누는 수보다 <b>작은</b> 것을 찾아요.',note:'31은 42보다 작아요. 그래서 몫은 <b>일의 자리</b>부터! 315 ÷ 42 = 7 … 21'},
    {k:'steps',g:'monkey',txt:'나머지가 있는 나눗셈이에요.',st:()=>[step('67에 24가 몇 번 들어갈까요?',2,[1,3],'24 × 2 = 48, 24 × 3 = 72예요.'),step('24 × <b>20</b> = ?',480,[48,460],'24 × 2의 열 배!'),step('675 − 480 = ?',195,[205,185],'675에서 480을 빼요.'),step('195에 24가 몇 번 들어갈까요?',8,[7,9],'24 × 8 = 192, 24 × 9 = 216'),step('24 × 8 = ?',192,[182,216],'20 × 8 = 160, 4 × 8 = 32'),step('195 − 192 = ?',3,[13,24],'나머지는 24보다 작아야 해요.')],bd:n=>divSheet(675,24,n,true),note:'675 ÷ 24 = <b>28 … 3</b>. 확인: 24 × 28 + 3 = 675!'},
    {k:'q',g:'monkey',gen:'d2',D:1,txt:'마지막! 차근차근 나눠 봐요.'}]},
   man6:{title:'6차시 · 어림과 생활 속 문제',ms:[
    {k:'steps',g:'monkey',txt:'정확하지 않아도 될 땐 <b>어림</b>! 398 × 21은 얼마쯤일까요?',st:()=>[step('398은 약 몇백?',400,[300,390],'398은 400에서 2 모자라요.'),step('21은 약 몇십?',20,[30,10],'21은 20보다 1 커요.'),step('400 × 20 = ?',8000,[800,80000],'4 × 2 = 8에 0이 3개!')],bd:n=>`<div class="est"><b>398</b><i>×</i><b>21</b><em>약 ${n>0?400:'?'}</em><i>×</i><em>약 ${n>1?20:'?'}</em><strong>${n>2?'약 8000':'약 ?'}</strong></div>`,note:'어림하면 <b>약 8000</b>! 실제 값 8358과 비슷하죠? 답이 맞는지 살필 때도 좋아요.'},
    {k:'steps',g:'monkey',txt:'나눗셈도 어림할 수 있어요. 612 ÷ 29는?',st:()=>[step('612는 약 몇백?',600,[700,500],'612는 600과 700 중 어디에 가까울까요?'),step('29는 약 몇십?',30,[20,40],'29는 30에서 1 모자라요.'),step('600 ÷ 30 = ?',20,[2,200],'60 ÷ 3과 같아요.')],bd:n=>`<div class="est"><b>612</b><i>÷</i><b>29</b><em>약 ${n>0?600:'?'}</em><i>÷</i><em>약 ${n>1?30:'?'}</em><strong>${n>2?'약 20':'약 ?'}</strong></div>`,note:'몫은 <b>약 20</b>! 실제로는 21 … 3이에요.'},
    {k:'q',g:'rabbit',txt:'남은 것도 생각해야 해요.',q:'손님 <b>130명</b>이 <b>25명</b>씩 타는 배에 모두 타려면 배는 적어도 몇 척?',opts:['5척','6척','7척'],ans:'6척',hint:'130 ÷ 25 = 5 … 5. 남은 5명은 어떡하죠?',note:'5척에 타고 <b>5명이 남으니</b> 한 척 더! 모두 <b>6척</b>이에요.'},
    {k:'q',g:'rabbit',txt:'이번엔 남은 것을 쓸 수 없어요.',q:'리본 <b>130 cm</b>를 <b>25 cm</b>씩 잘라 꽃을 만들어요. 몇 송이까지?',opts:['5송이','6송이','25송이'],ans:'5송이',hint:'130 ÷ 25 = 5 … 5. 5 cm로 꽃을 만들 수 있나요?',note:'같은 나눗셈인데 답이 달라요! 남은 5 cm로는 못 만드니 <b>5송이</b>.'},
    {k:'q',g:'rat',gen:'word',D:1,txt:'마지막! 무엇을 묻는지 잘 읽어요.'}]}};
  let MS=LES.man.ms,i=0,wrong=0,S={},busy=false,stage=null;
  function open(s){stage=s||STAGES.find(x=>x.id==='man');const L=LES[stage.id]||LES.man;MS=L.ms.slice();$('manTitle').textContent=L.title;i=0;wrong=0;start();}
  function start(){let m=MS[i];busy=false;S={n:0};
    if(m.gen){const q=QG[m.gen](m.D||0);MS[i]=m=Object.assign({},m,{q:q.word?q.text:`<span class="bigx">${q.text}</span>`,opts:q.opts,ans:q.opts[q.ans],hint:q.hint,src:q,note:q.why(-1)});}
    if(m.k==='steps')S.L=m.st();if(m.k==='ten')S.v=m.a;if(m.k==='fix')S.q=m.s;if(m.k==='pack')S.left=m.a;draw();setTimeout(()=>Guide.react('wow'),250);}
  function mis(){const m=MS[i],box=$('manMis'),nm=GNAME[GK[m.g]||GK.bandi];
    box.innerHTML=`<div class="av" id="manAv"><img src="${Thumb.guide(m.g)}" alt="${nm}"></div><div style="flex:1"><h3>${nm} · 미션 ${i+1}/${MS.length}</h3><p>${m.txt}</p><div class="mdots">${MS.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}" ${DB.teacher?`data-j="${k}"`:''}>${k<i?'✓':k+1}</i>`).join('')}</div></div>`;Guide.mount($('manAv'),m.g);}
  const optH=m=>`<div class="mopts">${m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`,FB='<div class="mfb" id="mfb"></div>',card=h=>`<div class="qbig acard">${h}</div>`;
  /* 자리표: 열 배를 하면 숫자가 한 칸씩 왼쪽으로 */
  function chart(v,o={}){const s=String(v),n=5,c=['만','천','백','십','일'];return `<div class="pv">${c.map((q,k)=>{const j=k-(n-s.length),d=j>=0?s[j]:'';return `<div><small>${q}</small><b class="${o.mv?'mv':''}${o.mv&&k===n-1?' new':''}">${d}</b></div>`;}).join('')}</div>`;}
  function dots(n,c,w=10){return `<div class="prl" style="--w:${w}">${Array.from({length:Math.round(n/10)},()=>`<i style="background:${c}">10</i>`).join('')}</div>`;}
  function draw(){mis();const m=MS[i],w=$('manWork');let h='';const Q=typeof m.q==='function'?(S.qh||(S.qh=m.q())):m.q;
    if(m.k==='q')h=card(Q)+optH(m)+FB;
    else if(m.k==='ten'){h=card(`<div class="tenl">132개 상자 <b>${S.n===0?1:S.n===1?m.m:m.m*10}개</b></div>${chart(S.v,{mv:S.n===2})}`)+(S.n<2?`<div class="hopbtn"><button class="gbtn ${S.n?'':'g'}" data-ten="${S.n}">${S.n?'열 배!':'상자 '+m.m+'개로 (×'+m.m+')'}</button></div>`:`<div class="qbig">${Q}</div>${optH(m)}`)+FB;}
    else if(m.k==='area'){const u=m.b%10,t=m.b-u,c=(k,x,y,cl)=>`<button class="ar" data-ar="${k}" style="flex:${x};background:${cl}" ${S.n===0||S['a'+k]?'disabled':''}><small>${m.a} × ${x}</small><b>${S['a'+k]?y:S.n?'?':''}</b></button>`;h=card(`<div class="arl">← ${m.a}개씩 →</div><div class="area ${S.n?'cut':''}">${S.n?c(1,t,m.a*t,'#8fd0ff')+c(2,u,m.a*u,'#ffc98a'):`<button class="ar" disabled style="flex:24;background:#8fd0ff"><small>${m.a} × ${m.b}</small><b>?</b></button>`}</div><div class="arl">${S.n?`${m.b}줄 = <b>${t}줄 + ${u}줄</b>`:m.b+'줄'}</div>`)+(S.n===0?`<div class="hopbtn"><button class="gbtn g" data-cut>24줄을 20줄과 4줄로 나누기</button></div>`:S.a1&&S.a2?`<div class="qbig">${Q}</div>${optH(m)}`:'')+FB;}
    else if(m.k==='steps'){const L=S.L,s=L[S.n];h=card(m.bd(S.n))+(s?`<div class="qbig">${s.ask}</div>${optH(s)}`:'')+FB;}
    else if(m.k==='pack'){const done=S.n,cl=ACOL[1];h=card(`<div class="tenl">남은 진주 <b>${S.left}개</b> · 상자 <b>${done}개</b></div>${dots(S.left,'#fff')}<div class="bxs">${Array.from({length:done},()=>`<span><em>${m.b}</em></span>`).join('')}</div>`)+`<div class="hopbtn"><button class="gbtn b" data-pk>${m.b}개 담기</button><button class="gbtn g" data-dn>다 담았어요</button></div>${FB}`;}
    else if(m.k==='fix'){const p=m.b*S.q,ov=p>m.a,mx=Math.max(m.a,p)*1.05;h=card(`<div class="fixe">${m.a} ÷ ${m.b}</div><div class="fixq"><button data-q="-1" aria-label="1 작게">−</button><span>몫 <b>${S.q}</b></span><button data-q="1" aria-label="1 크게">＋</button></div><div class="bar1"><i style="width:${m.a/mx*100}%">${m.a}</i></div><div class="bar2 ${ov?'ov':''}">${Array.from({length:S.q},()=>`<i style="width:${m.b/mx*100}%">${m.b}</i>`).join('')}</div><div class="fixt">${m.b} × ${S.q} = <b>${p}</b> · ${ov?`<em>${p-m.a}만큼 넘쳐요</em>`:`남은 수 <b>${m.a-p}</b>`}</div>`)+`<div class="hopbtn"><button class="gbtn g" data-ok>이 몫이 맞아요!</button></div>${FB}`;}
    w.innerHTML=h;}
  function fb(t,bad){const e=$('mfb');if(!e)return;e.innerHTML=t;e.className='mfb'+(bad?' no':'');}
  function miss(t){wrong++;Guide.react('sad');beep(200,.14,'sawtooth',.05);fb(t,true);}
  function note(t){const w=$('manWork'),d=document.createElement('div');d.className='mnote';d.innerHTML=`<img src="${Thumb.guide(MS[i].g)}" alt=""><span>${t}</span>`;w.appendChild(d);if(w.scrollIntoView)d.scrollIntoView({block:'nearest',behavior:'smooth'});}
  function pass(){busy=true;const m=MS[i];Guide.react(i+1>=MS.length?'cheer':'happy');if(m.note)note(m.note);i++;const done=i>=MS.length;
    setTimeout(()=>{if(done){const st=wrong<=1?3:wrong<=3?2:1,pid=me().id;award([pid],stage.id,{[pid]:st});Tool.celebrate(MS.length,MS.length,true,st);i=MS.length-1;mis();$('manMis').querySelectorAll('.mdots i').forEach(x=>{x.className='on';x.textContent='✓';});}
      else{Tool.celebrate(i,MS.length,false,0);start();}},2500);}
  const win=()=>chord([523,659,784,1047,1319],.15,'triangle',.08,80);
  function answer(b){const m=MS[i],o=b.dataset.o;if(busy)return;
    if(m.k==='steps'){const s=S.L[S.n];if(o!==s.ans){b.classList.add('no');miss(s.hint);return;}b.classList.add('ok');S.n++;chord([659,880],.09,'triangle',.06,60);if(S.n>=S.L.length){draw();win();pass();}else{busy=true;setTimeout(()=>{busy=false;draw();fb('맞아요! 다음 칸이에요.');},420);}return;}
    if(o!==m.ans){b.classList.add('no');miss(m.src?(m.src.why(m.opts.indexOf(o)).split(/(?<=[.!]) /)[0]||'')+' '+m.hint:m.hint);return;}b.classList.add('ok');win();fb('정답!');pass();}
  const H=$('man');
  H.addEventListener('click',e=>{const t=e.target,m=MS[i];const j=t.closest('[data-j]');if(j){i=+j.dataset.j;start();return;}const o=t.closest('[data-o]');if(o){answer(o);return;}if(busy)return;
    if(t.closest('[data-ten]')){if(S.n===0){S.v=m.a*m.m;S.n=1;chord([523,659],.1,'triangle',.06,60);draw();fb(`${m.a} × ${m.m} = <b>${S.v}</b>`);}else{S.v*=10;S.n=2;chord([523,784,1047],.12,'triangle',.07,60);draw();fb('숫자가 모두 왼쪽으로 <b>한 자리씩</b> 옮겨 갔어요!');Guide.react('wow','열 배!');}return;}
    if(t.closest('[data-cut]')){S.n=1;chord([440,880],.1,'triangle',.07,60);draw();fb('색깔 조각을 하나씩 눌러 곱을 구해요.');return;}
    const ar=t.closest('[data-ar]');if(ar&&!ar.disabled){S['a'+ar.dataset.ar]=1;beep(700,.1,'triangle',.06);draw();if(S.a1&&S.a2)Guide.react('wow','이제 더하면 끝!');return;}
    if(t.closest('[data-pk]')){if(S.left<m.b){miss(`${S.left}개뿐이라 ${m.b}개를 채울 수 없어요. 이게 <b>나머지</b>예요!`);return;}S.left-=m.b;S.n++;beep(480+S.n*70,.1,'triangle',.06);draw();if(S.left===0)fb('딱 떨어졌어요! <b>다 담았어요</b>를 눌러요.');return;}
    if(t.closest('[data-dn]')){if(S.left>=m.b){miss(`아직 ${S.left}개나 남았어요. ${m.b}개를 <b>더 담을 수 있어요</b>!`);return;}win();fb(`${m.a} ÷ ${m.b} = <b>${QR(S.n,S.left)}</b>`);pass();return;}
    const q=t.closest('[data-q]');if(q){S.q=Math.max(1,Math.min(9,S.q+ +q.dataset.q));beep(400+S.q*50,.06,'triangle',.05);draw();return;}
    if(t.closest('[data-ok]')){const r=m.a-m.b*S.q;if(r<0)miss(`${m.b} × ${S.q}는 ${m.a}보다 커요. 몫을 <b>1 작게</b> 해 봐요.`);else if(r>=m.b)miss(`남은 수 ${jo(r,'이','가')} ${m.b}보다 크거나 같아요. 몫을 <b>1 크게</b> 해 봐요.`);else{win();fb(`${m.a} ÷ ${m.b} = <b>${QR(S.q,r)}</b>`);pass();}}});
  if(/[?&]t=/.test(location.search))window.__man=()=>({m:MS[i],S});
  return {open,skip(){if(!busy&&i<MS.length)pass();},draw(){if(!stage)open();else draw();}};})();
