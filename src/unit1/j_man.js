
/* ================= 1차시 · 10000 알아보기 ================= */
function billSVG(k,w=150){const c=k===1000?['#a8dcff','#2f7fd0','천 원','1000','천']:['#c4f5a0','#2f9a4e','만 원','10000','만'];
  return `<svg viewBox="0 0 150 76" width="${w}" aria-label="${c[2]}"><rect x="2" y="2" width="146" height="72" rx="9" fill="${c[0]}" stroke="${c[1]}" stroke-width="4"/><rect x="8" y="8" width="134" height="60" rx="6" fill="none" stroke="${c[1]}" stroke-width="1.5" stroke-dasharray="4 3"/><circle cx="112" cy="38" r="21" fill="#ffffff88" stroke="${c[1]}" stroke-width="2"/><text x="112" y="46" text-anchor="middle" font-family="Jua" font-size="24" fill="${c[1]}">${c[4]}</text><text x="16" y="32" font-family="Jua" font-size="${k===1000?24:22}" fill="${c[1]}">${c[3]}</text><text x="16" y="60" font-family="Jua" font-size="19" fill="#1b1d40">${c[2]}</text></svg>`;}
function isoSVG(a,b,c,k,col,lines){const W=(a+b*.5)*k+2,H=(c+b*.5)*k+2,X=(x,y,z)=>(1+x*k+z*.5*k).toFixed(1),Y=(x,y,z)=>(H-1-y*k-z*.5*k).toFixed(1),P=pts=>pts.map(p=>X(...p)+','+Y(...p)).join(' ');
  const tc=lighten(col,.35),sc=lighten(col,-.22);let g='';
  if(lines){for(let i=1;i<a;i++)g+=`<line x1="${X(i,0,0)}" y1="${Y(i,0,0)}" x2="${X(i,c,0)}" y2="${Y(i,c,0)}"/>`;for(let i=1;i<c;i++)g+=`<line x1="${X(0,i,0)}" y1="${Y(0,i,0)}" x2="${X(a,i,0)}" y2="${Y(a,i,0)}"/>`;}
  return `<svg width="${W.toFixed(0)}" height="${H.toFixed(0)}" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}"><g stroke="#1b1d40" stroke-width="1" stroke-linejoin="round"><polygon points="${P([[0,0,0],[a,0,0],[a,c,0],[0,c,0]])}" fill="${col}"/><polygon points="${P([[0,c,0],[a,c,0],[a,c,b],[0,c,b]])}" fill="${tc}"/><polygon points="${P([[a,0,0],[a,0,b],[a,c,b],[a,c,0]])}" fill="${sc}"/></g><g stroke="#1b1d4055" stroke-width=".6">${g}</g></svg>`;}
function lighten(h,f){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const m=f>0?255:0,a=Math.abs(f);r=Math.round(r+(m-r)*a);g=Math.round(g+(m-g)*a);b=Math.round(b+(m-b)*a);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
const BLK=[{n:'만 모형',v:10000,col:'#ffd23f',svg:()=>isoSVG(10,10,10,5.4,'#ffd23f',true)},{n:'천 모형',v:1000,col:'#ff8fc7',svg:()=>isoSVG(10,10,10,2,'#ff8fc7',true)},
  {n:'백 모형',v:100,col:'#55c8ff',svg:()=>isoSVG(10,10,1,2.4,'#55c8ff',true)},{n:'십 모형',v:10,col:'#7bd64a',svg:()=>isoSVG(1,1,10,3.1,'#7bd64a',true)},{n:'일 모형',v:1,col:'#ffb347',svg:()=>isoSVG(1,1,1,9,'#ffb347',false)}];
const Man=(()=>{
  const MS1=[
    {k:'bill',g:'rat',txt:'천 원짜리 더미를 눌러 상자에 넣어요. <b>10장</b>이 모이면 어떻게 될까요?'},
    {k:'blk',g:'rat',start:[0,9,9,9,0],ans:3,txt:'이번엔 <b>9990</b>이에요. 어떤 모형 <b>하나</b>를 더하면 10000이 될까요?',note:'<b>9990보다 10 큰 수</b>는 10000이에요.'},
    {k:'blk',g:'rat',start:[0,9,9,9,9],ans:4,txt:'<b>9999</b>예요! 모형 <b>하나</b>를 더하고 차례로 묶이는 모습을 지켜봐요.',note:'<b>9999보다 1 큰 수</b>는 10000이에요. 10개씩 묶이며 한 자리씩 올라가 처음으로 <b>다섯 자리 수</b>가 됐어요.'},
    {k:'line',g:'rabbit',a:9000,step:100,txt:'수직선에서 9000부터 10000까지 <b>10칸</b>이에요.',q:'눈금 <b>한 칸</b>은 얼마일까요?',opts:['10','100','1000'],hint:'10칸을 모두 가면 1000만큼 커져요. 1000을 10칸으로 나누면?',note:'100씩 10번 뛰면 9000에서 10000이 돼요. <b>9000보다 1000 큰 수</b>도 10000이에요.'},
    {k:'cards',g:'monkey',txt:'<b>10000</b>을 나타내는 카드를 <b>모두</b> 골라 <b>확인</b>을 눌러요.'},
    {k:'q',g:'monkey',txt:'마지막! 10000을 읽어 봐요.',q:'<b>10000</b>을 바르게 읽은 것은?',opts:['천','만','십만'],ans:'만',hint:'1000이 10개이면 새 단위가 생겨요.',note:'10000은 <b>만</b> 또는 <b>일만</b>이라고 읽어요.'}];
  const PL5=['만','천','백','십','일'];
  function placeTable(n){n=String(n);const L=n.length,names=['일','십','백','천','만','십만','백만','천만','억','십억','백억','천억','조'];
    return `<div class="ptab${L>12?' xs':L>8?' sm':''}">${n.split('').map((d,k)=>{const p=L-1-k;return `<div class="pc${(Math.floor(p/4)%2)?' m':''}"><small>${names[p]}</small><b>${d}</b></div>${p%4===0&&p>0?'<i class="pg"></i>':''}`;}).join('')}</div>`;}
  const MS2=[
    {k:'bill',g:'rat',unit:10000,target:3,txt:'만 원짜리를 눌러 저금통에 넣어요. <b>30000원</b>을 만들어 봐요.',done:'10000이 <b>3개</b>이면 <b>30000</b>, <b>삼만</b>이라고 읽어요.'},
    {k:'build',g:'rat',target:'52734',txt:'수 모형으로 <b>52734</b>를 만들어요. 자리마다 <b>＋ −</b>를 눌러 개수를 맞춰요.',note:'52734 = 50000 + 2000 + 700 + 30 + 4. 만의 자리 숫자 5는 <b>50000</b>을 나타내요.'},
    {k:'build',g:'rabbit',target:'40809',txt:'이번엔 <b>40809</b>! 0인 자리는 어떻게 할까요?',note:'0인 자리에는 모형이 없어요. 그래도 수로 쓸 땐 <b>0을 꼭</b> 써요. 40809는 <b>사만 팔백구</b>.'},
    {k:'x10',g:'rabbit',txt:'만에서 시작해요. <b>×10</b>을 눌러 한 층씩 올라가며 큰 수를 만나 봐요.',q:'<b>만</b>이 <b>1000</b>개인 수는?',opts:['백만','천만','억'],ans:'천만',hint:'만 → 10개면 십만 → 10개면 백만 → 10개면 천만. 1000개는 10을 세 번!',note:'만이 10개면 <b>십만</b>, 100개면 <b>백만</b>, 1000개면 <b>천만</b>이에요.'},
    {k:'q',g:'monkey',gen:'read',txt:'큰 수를 읽어 봐요. <b>만</b> 앞의 네 자리를 먼저 읽어요.'},
    {k:'q',g:'monkey',gen:'write',txt:'마지막! 읽은 것을 수로 써 봐요. 빈 자리에는 0!'}];

  const MS3=[
    {k:'x10',g:'rat',floors:[['천만','10,000,000'],['1억','100,000,000'],['10억','1,000,000,000'],['100억','10,000,000,000'],['1000억','100,000,000,000'],['1조','1,000,000,000,000']],txt:'천만에서 시작! <b>×10</b>을 눌러 억과 조까지 올라가 봐요.',q:'<b>1000억</b>이 <b>10</b>개인 수는?',opts:['1억','1조','10조'],ans:'1조',hint:'1000억 → 10개면 다음 층으로 올라가요. 탑 맨 위를 봐요!',note:'천만이 10개면 <b>1억</b>, 1000억이 10개면 <b>1조</b>예요. 억은 0이 8개, 조는 0이 12개!'},
    {k:'q',g:'rat',gen:'read',len:[9,12],txt:'억이 들어간 수를 읽어 봐요. 4자리씩 끊으면 <b>억 · 만</b>이 보여요.'},
    {k:'q',g:'rabbit',gen:'write',len:[9,12],txt:'읽은 것을 수로 써 봐요. 빈 자리는 0!'},
    {k:'q',g:'rabbit',gen:'mq',qt:'C',len:[10,13],txt:'밑줄 친 숫자가 나타내는 값을 찾아요. 어느 자리인지 오른쪽부터 세어 봐요.'},
    {k:'q',g:'monkey',txt:'생활 속 큰 수를 찾아봐요.',q:'지구에서 태양까지 거리는 약 <b>1억 5000만 km</b>예요. 수로 쓰면?',opts:['15,000,000','150,000,000','1,500,000,000'],ans:'150,000,000',hint:'1억은 0이 8개인 아홉 자리 수예요. 1억 5000만은 몇 자리일까요?',note:'1억 5000만 = <b>150,000,000</b>. 아주 먼 거리도 억으로 나타낼 수 있어요.'},
    {k:'q',g:'monkey',gen:'read',len:[13,15],txt:'마지막! <b>조</b>까지 있는 수를 읽어 봐요.'}];
  const MS4=[
    {k:'line',g:'rabbit',a:320000000,step:10000000,opts:['100만','1000만','1억'],ansOpt:'1000만',txt:'수직선에서 3억 2000만부터 4억 2000만까지 <b>10칸</b>이에요.',q:'눈금 <b>한 칸</b>은 얼마일까요?',hint:'10칸을 가면 1억만큼 커져요. 1억을 10으로 나누면?',note:'1000만씩 10번 뛰면 <b>1억</b>만큼 커져요. 3억 2000만 → <b>4억 2000만</b>!'},
    {k:'q',g:'rabbit',gen:'mq',qt:'D',len:[8,11],txt:'뛰어 센 규칙을 찾아 다음 수를 골라요. <b>어느 자리 숫자</b>가 바뀌는지 봐요.'},
    {k:'q',g:'rabbit',gen:'back',txt:'이번엔 <b>거꾸로</b> 뛰어 세기! 작아지는 규칙을 찾아요.'},
    {k:'q',g:'monkey',gen:'grid',txt:'수 배열표예요. <b>→ 방향</b>과 <b>↓ 방향</b>의 규칙을 찾아 ?를 채워요.'},
    {k:'q',g:'monkey',gen:'cross',txt:'단위가 바뀌는 순간! 다음에 올 수를 골라요.'},
    {k:'q',g:'rat',gen:'mq',qt:'D',len:[12,15],txt:'마지막! <b>조</b> 단위 뛰어 세기도 해 봐요.'}];
  const MS5=[
    {k:'q',g:'rat',gen:'cmp2',txt:'두 수의 크기를 비교해요. <b>자릿수</b>부터 봐요.'},
    {k:'q',g:'rat',gen:'mq',qt:'E',len:[8,11],txt:'자릿수가 같으면 <b>높은 자리부터</b> 차례로 비교해요.'},
    {k:'q',g:'rabbit',gen:'nline',txt:'수직선에서는 <b>오른쪽</b>에 있을수록 큰 수예요.'},
    {k:'q',g:'rabbit',gen:'box',txt:'□ 안에 들어갈 수 있는 숫자를 찾아요.'},
    {k:'q',g:'monkey',gen:'cards',txt:'수 카드로 수를 만들어요. 가장 높은 자리에 무엇을 놓을까요?'},
    {k:'q',g:'monkey',gen:'order',txt:'마지막! 세 수를 <b>큰 수부터</b> 늘어놓아요.'}];
  const LES={man:{title:'1차시 · 10000 알아보기',ms:MS1},man2:{title:'2차시 · 다섯 자리~천만',ms:MS2},man3:{title:'3차시 · 억과 조',ms:MS3},man4:{title:'4차시 · 뛰어 세기',ms:MS4},man5:{title:'5차시 · 크기 비교',ms:MS5}};let MS=MS1;
  const mk=s=>mixKo(String(s));
  function strip3(h){return h.replace(/<h3>.*?<\/h3>/,'').replace(/<div style="text-align:right">[\s\S]*$/,'');}
  function genQ(m){const L=m.len||[6,8];
    if(m.gen==='read'||m.gen==='write'){let n;do{n=randNum(ri(L[0],L[1]));}while(!n.includes('0'));const o=pick3(n,[()=>moveZero(n),()=>changeDigit(n),()=>addZero(n).slice(0,n.length)]);
      if(m.gen==='read')return Object.assign({},m,{num:n,q:`${placeTable(n)}<div style="margin-top:8px"><b>${fmt(n)}</b>을 바르게 읽은 것은?</div>`,opts:o.map(readKo),ans:readKo(n),hint:'오른쪽부터 4자리씩 끊고, 묶음마다 <b>조 · 억 · 만</b>을 붙여 읽어요. 0인 자리는 읽지 않아요.',note:`${fmt(n)} = <b>${readKo(n)}</b>`});
      return Object.assign({},m,{num:n,q:`<b>${readKo(n)}</b>을 수로 쓰면?`,opts:o.map(fmt),ans:fmt(n),hint:'조 · 억 · 만 앞의 수를 차례로 쓰고, 각 묶음은 4자리를 채워요. 비는 자리는 0이에요.',note:`${readKo(n)} = <b>${fmt(n)}</b>`});}
    if(m.gen==='mq'){const q=makeQ(m.qt,ri(L[0],L[1]));return Object.assign({},m,{q:`<div class="mqt">${q.text}</div>`,opts:q.opts,ans:q.opts[q.ans],hint:strip3(hintHTML(q)),note:`정답은 <b>${esc(q.opts[q.ans])}</b>`,src:q});}
    if(m.gen==='back'){const p=ri(5,11),st=10n**BigInt(p),a=BigInt(ri(3,9))*10n**BigInt(p+1)+BigInt(ri(4,9))*st,seq=[a,a-st,a-2n*st],ans=a-3n*st,o=[ans,a-2n*st-st*10n,a-4n*st].map(x=>mk(x));
      return Object.assign({},m,{q:`<div class="mqt">${seq.map(mk).join(' → ')} → ?</div>`,opts:shufA(o),ans:mk(ans),hint:`앞 수보다 얼마씩 작아지는지 봐요. 바뀌는 자리는 <b>${placeName(p)}의 자리</b>!`,note:`<b>${mk(st)}</b>씩 거꾸로 뛰어 세면 ${mk(ans)}예요.`});}
    if(m.gen==='grid'){const p=ri(4,8),C=10n**BigInt(p),R=C*10n,a=BigInt(ri(1,9))*10n**BigInt(p+3)+BigInt(ri(1,5))*R;const cell=(i,j)=>a+BigInt(i)*R+BigInt(j)*C,mi=2,mj=ri(1,3),ans=cell(mi,mj);
      const tb=`<table class="ngrid">${[0,1,2].map(i=>`<tr>${[0,1,2,3].map(j=>`<td class="${i===mi&&j===mj?'q':''}">${i===mi&&j===mj?'?':mk(cell(i,j))}</td>`).join('')}</tr>`).join('')}</table>`;
      return Object.assign({},m,{q:tb,opts:shufA([mk(ans),mk(ans+C),mk(ans+R)]),ans:mk(ans),hint:`→ 방향은 <b>${mk(C)}</b>씩, ↓ 방향은 <b>${mk(R)}</b>씩 커져요.`,note:`→ ${mk(C)}씩, ↓ ${mk(R)}씩! ?는 <b>${mk(ans)}</b>`});}
    if(m.gen==='cross'){const p=[7,11][ri(0,1)],U=10n**BigInt(p+1),st=2n*10n**BigInt(p),s0=BigInt(ri(2,8))*U+4n*10n**BigInt(p),seq=[s0,s0+st,s0+2n*st],ans=s0+3n*st;
      return Object.assign({},m,{q:`<div class="mqt">${seq.map(mk).join(' → ')} → ?</div>`,opts:shufA([mk(ans),mk(s0+2n*st+10n**BigInt(p)),mk(ans+U)]),ans:mk(ans),hint:`${mk(st)}씩 커져요. 8에서 2 더 커지면 10! 한 자리 위로 올라가요.`,note:`${mk(s0+2n*st)}보다 ${mk(st)} 큰 수는 <b>${mk(ans)}</b>. 단위가 하나 올라갔어요!`});}
    if(m.gen==='cmp2'){let a=randNum(ri(8,10)),b;if(Math.random()<.5)b=randNum(a.length-1);else{const j=ri(1,3);b=a.slice(0,j)+String((+a[j]+ri(1,8))%10)+a.slice(j+1);if(b===a)b=changeDigit(a);}if(Math.random()<.5)[a,b]=[b,a];
      const A=BigInt(a),B=BigInt(b),ans=A>B?'>':'<';return Object.assign({},m,{q:`<div class="cmpq2"><span>${mk(a)}</span><b>○</b><span>${mk(b)}</span></div><div style="font-size:16px">○ 안에 알맞은 기호는?</div>`,opts:['>','<'],ans,hint:'먼저 <b>자릿수</b>를 비교하고, 같으면 높은 자리부터 비교해요.',note:`${fmt(a)} ${ans} ${fmt(b)}`});}
    if(m.gen==='nline'){const base=BigInt(ri(2,8))*10n**8n,a=base+BigInt(ri(1,9))*10n**7n,b=base-BigInt(ri(1,9))*10n**7n,lo=base-10n**8n,hi=base+10n**8n,pos=x=>Number((x-lo)*1000n/(hi-lo))/10;
      const sv=`<div class="nl5"><div class="bar"></div><i style="left:0%"></i><i style="left:50%"></i><i style="left:100%"></i><em style="left:${pos(a)}%">가</em><em style="left:${pos(b)}%">나</em><small style="left:0%">${mk(lo)}</small><small style="left:50%">${mk(base)}</small><small style="left:100%">${mk(hi)}</small></div>`;
      return Object.assign({},m,{q:`${sv}<div style="margin-top:6px">가 = ${mk(a)}, 나 = ${mk(b)}<br>더 큰 수는?</div>`,opts:['가','나'],ans:'가',hint:'수직선에서 오른쪽에 있는 수가 더 커요.',note:`오른쪽에 있는 <b>가(${mk(a)})</b>가 더 커요.`});}
    if(m.gen==='box'){const n=randNum(7),j=ri(1,4),d=ri(1,6);const t=n.slice(0,j)+d+n.slice(j+1);const boxS=t.slice(0,j)+'□'+t.slice(j+1);
      return Object.assign({},m,{q:`<div class="mqt">${boxS.replace(/\B(?=(\d{3})+(?!\d))/g,'')} &gt; ${fmt(t)}</div><div style="font-size:16px">□ 안에 들어갈 수 있는 숫자 중 <b>가장 작은</b> 수는?</div>`,opts:[String(d),String(d+1),String(d+2)],ans:String(d+1),hint:`□ 앞자리는 같아요. □ 뒤도 같으니 □가 <b>${d}보다 커야</b> 해요.`,note:`□ 자리가 ${d}이면 같은 수가 돼요. 그래서 가장 작은 숫자는 <b>${d+1}</b>!`});}
    if(m.gen==='cards'){const ds=[0,...shufA([1,2,3,4,5,6,7,8,9]).slice(0,4)],big=Math.random()<.5,desc=[...ds].sort((x,y)=>y-x).join(''),asc0=[...ds].sort((x,y)=>x-y),sm=[asc0[1],0,...asc0.slice(2)].join(''),bad=asc0.join('');
      const ans=big?desc:sm,o=big?[desc,desc.slice(0,3)+desc[4]+desc[3],[...desc].reverse().join('')]:[sm,bad,sm.slice(0,3)+sm[4]+sm[3]];
      return Object.assign({},m,{q:`<div class="ncards">${ds.map(x=>`<span>${x}</span>`).join('')}</div><div>카드를 한 번씩 써서 만든 <b>가장 ${big?'큰':'작은'} 다섯 자리 수</b>는?</div>`,opts:shufA(o.map(x=>x[0]==='0'?x:fmt(x))),ans:fmt(ans),hint:big?'가장 높은 자리부터 큰 숫자를 차례로 놓아요.':'가장 높은 자리에는 <b>0이 올 수 없어요</b>. 0 다음으로 작은 숫자를 맨 앞에!',note:`가장 ${big?'큰':'작은'} 수는 <b>${fmt(ans)}</b>`});}
    if(m.gen==='order'){const b0=randNum(9),xs=[b0,changeDigit(b0),randNum(8)].filter((x,k,arr)=>arr.indexOf(x)===k);while(xs.length<3)xs.push(randNum(9));const srt=[...xs].sort((x,y)=>BigInt(y)>BigInt(x)?1:-1),J=a=>a.map(mk).join(' > ');
      const w1=[srt[1],srt[0],srt[2]],w2=[srt[0],srt[2],srt[1]];return Object.assign({},m,{q:`<div class="ncards wide">${shufA(xs).map(x=>`<span>${mk(x)}</span>`).join('')}</div><div>큰 수부터 차례로 늘어놓은 것은?</div>`,opts:shufA([J(srt),J(w1),J(w2)]),ans:J(srt),hint:'자릿수가 적은 수가 가장 작아요. 자릿수가 같으면 높은 자리부터!',note:J(srt)});}
    return m;}
  const shufA=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=ri(0,k);[a[k],a[j]]=[a[j],a[k]];}return a;};
  const TRUE=[['1000이 10개인 수'],['9999보다 1 큰 수'],['9990보다 10 큰 수'],['9900보다 100 큰 수'],['9000보다 1000 큰 수'],['100이 100개인 수'],['만'],['일만']];
  const FALSE=[['100이 10개인 수',1000],['1000이 100개인 수',100000],['9999보다 10 큰 수',10009],['9000보다 100 큰 수',9100],['9990보다 1 큰 수',9991],['십만',100000],['천',1000],['9900보다 10 큰 수',9910]];
  let i=0,wrong=0,S={},busy=false,stage=null;
  const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=ri(0,k);[a[k],a[j]]=[a[j],a[k]];}return a;};
  function open(s){stage=s||STAGES.find(x=>x.id==='man');const L=LES[stage.id]||LES.man;MS=L.ms;$('manTitle').textContent=L.title;i=0;wrong=0;start();}
  function start(){const m=MS[i];busy=false;S={};
    if(m.gen)MS[i]=genQ(m);if(m.k==='bill')S.n=0;if(m.k==='build')S.c=[0,0,0,0,0];if(m.k==='x10'){S.p=0;S.ph='go';}if(m.k==='blk')S.c=m.start.slice();if(m.k==='line'){S.ph='ask';S.pos=0;}
    if(m.k==='cards'){const t=shuf(TRUE).slice(0,4),f=shuf(FALSE).slice(0,5);S.cards=shuf(t.map(x=>({t:x[0],ok:true})).concat(f.map(x=>({t:x[0],ok:false,v:x[1]}))));S.sel=new Set();}
    draw();setTimeout(()=>Guide.react('wow'),250);}
  function mis(){const m=MS[i],box=$('manMis');
    box.innerHTML=`<div class="av" id="manAv"><img src="${Thumb.guide(m.g)}" alt="${GNAME[GK[m.g]||GK.bandi]}"></div><div style="flex:1"><h3>${GNAME[GK[m.g]||GK.bandi]} · 미션 ${i+1}/${MS.length}</h3><p>${m.txt}</p><div class="mdots">${MS.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}" ${DB.teacher?`data-j="${k}"`:''}>${k<i?'✓':k+1}</i>`).join('')}</div></div>`;Guide.mount($('manAv'),m.g);}
  const val=c=>c[0]*10000+c[1]*1000+c[2]*100+c[3]*10+c[4];
  function readHTML(n,r){return `<div class="mread"><div class="n" id="mN">${fmt(String(n))}</div><div class="r" id="mR">${r||''}</div></div>`;}
  function draw(){mis();const m=MS[i],w=$('manWork');let h='';
    if(m.k==='bill'){const U=m.unit||1000,TG=m.target||10;h=readHTML(S.n*U,S.n?`${U}이 ${S.n}개${U>1000&&S.n?' · '+readKo(String(S.n*U)):''}`:'상자가 비어 있어요')+`<div class="billrow"><button class="pile" id="pile" aria-label="지폐 한 장 넣기">${[0,1,2,3].map(k=>`<span style="position:absolute;left:${k*2}px;top:${k*-4+20}px">${billSVG(U)}</span>`).join('')}<span class="tap">눌러서 넣기</span></button>
      <div class="mbox2" id="mbox"><div class="boxlab">${U===1000?'만 원 상자':`저금통 · 목표 ${fmt(String(U*TG))}원`}</div>${Array.from({length:10},(_,k)=>`<div class="slot${k<S.n?' f':''}" data-s="${k}">${k<S.n?billSVG(U,52):k+1}</div>`).join('')}</div></div><div id="bigb"></div>`;}
    else if(m.k==='q'){h=(m.img==='bill'?`<div class="bigbill">${billSVG(10000,200)}</div><p style="text-align:center;font-weight:800;color:#c9ccf5;margin:4px 0">천 원 10장 = 만 원 1장</p>`:'')+`<div class="qbig">${m.q}</div><div class="mopts">${m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div><div class="mfb" id="mfb"></div>`;}
    else if(m.k==='blk'){const v=val(S.c);h=readHTML(v,readKo(String(v)))+`<div class="blkboard">${BLK.map((b,k)=>`<div class="blkcol${k===0?' man'+(S.c[0]?' on':''):''}" id="bc${k}"><div class="lab">${b.n.replace(' 모형','')}<small>${b.v}</small></div><div class="pieces">${Array.from({length:S.c[k]},()=>b.svg()).join('')}</div><div class="cnt">${S.c[k]}개</div></div>`).join('')}</div>
      <div class="addrow">${BLK.slice(1).map((b,k)=>`<button data-a="${k+1}" ${busy?'disabled':''}>${b.svg()}<span>${b.n} +1</span></button>`).join('')}</div><div class="mfb" id="mfb"></div>`;}
    else if(m.k==='line'){const v=m.a+S.pos*m.step;h=readHTML(v,S.ph==='ask'?'':`${mk(m.a)}에서 ${mk(m.step)}씩 ${S.pos}번 · ${mk(v)}`)+`<div class="nlwrap"><div class="hopper" id="hopper" style="left:${(15+S.pos*31)/340*100}%"><img src="${Thumb.guide('rabbit')}" alt="안내 요정"></div>
      <svg class="nl" viewBox="0 0 340 58"><line x1="6" y1="20" x2="334" y2="20" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${Array.from({length:11},(_,k)=>{const x=15+k*31,big=k===0||k===10||k===5;return `<line x1="${x}" y1="${big?8:12}" x2="${x}" y2="${big?32:28}" stroke="${k<=S.pos&&S.ph!=='ask'?'#ffd23f':'#fff'}" stroke-width="${big?4:3}"/>${k<S.pos&&S.ph!=='ask'?`<path d="M${x} 14 Q ${x+15.5} -2 ${x+31} 14" fill="none" stroke="#ff8fc7" stroke-width="2.5"/>`:''}`;}).join('')}
      <text x="15" y="52" text-anchor="middle" font-family="Jua" font-size="14" fill="#fff">${m.a>99999?mk(m.a):m.a}</text><text x="325" y="52" text-anchor="middle" font-family="Jua" font-size="14" fill="#ffd23f">${m.a>99999?mk(m.a+10*m.step):m.a+10*m.step}</text>${S.ph==='ask'?`<text x="170" y="52" text-anchor="middle" font-family="Jua" font-size="15" fill="#c9ccf5">? 한 칸</text>`:''}</svg></div>`+
      (S.ph==='ask'?`<div class="qbig" style="font-size:clamp(22px,6vw,32px)">${m.q}</div><div class="mopts">${m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`:`<div class="hopbtn"><button class="gbtn g" id="hopBtn" ${S.pos>=10?'disabled':''}>한 칸 뛰기 (+${m.step>99999?mk(m.step):m.step})</button></div><div class="jcount">${S.pos} / 10번</div>`)+`<div class="mfb" id="mfb"></div>`;}
    else if(m.k==='build'){const tg=m.target,cur=S.c.map(String).join('').replace(/^0+/,'')||'0',v=S.c.reduce((a,c,k)=>a+c*10**(4-k),0),ex=S.c.map((c,k)=>c?String(c*10**(4-k)):'').filter(Boolean);
      h=`<div class="mread"><div class="r" style="color:#c9ccf5">목표</div><div class="n" style="font-size:clamp(36px,10vw,56px)">${fmt(tg)}</div></div>${placeTable(String(v).padStart(5,'0'))}<div class="exline">${ex.length?ex.join(' + ')+' = <b>'+fmt(String(v))+'</b>':'＋를 눌러 모형을 놓아요'}</div>
      <div class="bgrid">${BLK.slice(0,5).map((b,k)=>`<div class="bcol${S.c[k]===+tg.padStart(5,'0')[k]?' ok':''}"><div class="lab">${PL5[k]}</div><div class="bpcs">${Array.from({length:S.c[k]},()=>k===0?isoSVG(10,10,10,2.1,'#ffd23f',true):b.svg()).join('')}</div><div class="cnt">${S.c[k]}</div><div class="pm"><button data-bm="${k}" aria-label="${PL5[k]} 빼기">−</button><button data-bp="${k}" aria-label="${PL5[k]} 더하기">＋</button></div></div>`).join('')}</div><div class="mfb" id="mfb"></div>`;}
    else if(m.k==='x10'){const F=m.floors||[['만','10,000'],['십만','100,000'],['백만','1,000,000'],['천만','10,000,000']];
      h=`<div class="tower${F.length>4?' tight':''}">${F.map((f,k)=>`<div class="fl${k===S.p?' on':''}${k<S.p?' past':''}"><b>${f[0]}</b><span>${f[1]}</span>${k>0?`<em>${F[k-1][0]}이 10개</em>`:''}</div>`).reverse().join('')}</div>`+
        (S.ph==='go'?`<div class="hopbtn"><button class="gbtn g" id="x10Btn">×10 한 층 올라가기</button></div>`:`<div class="qbig" style="font-size:clamp(24px,6.5vw,34px)">${m.q}</div><div class="mopts">${m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`)+`<div class="mfb" id="mfb"></div>`;}
    else if(m.k==='cards'){h=`<div class="cardgrid">${S.cards.map((c,k)=>`<button data-c="${k}" class="${S.sel.has(k)?'sel':''}">${c.t}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn" id="cardOk">확인</button></div><div class="mfb" id="mfb"></div>`;}
    w.innerHTML=h;}
  function fb(t,bad){const e=$('mfb');if(!e)return;e.innerHTML=t;e.className='mfb'+(bad?' no':'');}
  function miss(t){wrong++;Guide.react('sad');beep(200,.14,'sawtooth',.05);fb(t,true);}
  function note(t,g){const w=$('manWork'),d=document.createElement('div');d.className='mnote';d.innerHTML=`<img src="${Thumb.guide(g||MS[i].g)}" alt=""><span>${t}</span>`;w.appendChild(d);}
  function pass(){busy=true;const m=MS[i];Guide.react(i+1>=MS.length?'cheer':'happy');if(m.note&&!['blk','line','build'].includes(m.k))note(m.note);i++;const done=i>=MS.length;
    setTimeout(()=>{if(done){const st=wrong<=1?3:wrong<=3?2:1,pid=me().id;award([pid],stage.id,{[pid]:st});Tool.celebrate(MS.length,MS.length,true,st);i=MS.length-1;mis();$('manMis').querySelectorAll('.mdots i').forEach(x=>{x.className='on';x.textContent='✓';});}
      else{Tool.celebrate(i,MS.length,false,0);start();}},m.k==='q'?1300:1500);}
  function fly(){const m=MS[i],U=m.unit||1000,TG=m.target||10;if(busy||S.n>=10)return;const from=$('pile').getBoundingClientRect(),slot=$('mbox').querySelector(`[data-s="${S.n}"]`),to=slot.getBoundingClientRect(),d=document.createElement('div');
    d.className='flybill';d.innerHTML=billSVG(U,from.width*.8);d.style.left=from.left+'px';d.style.top=from.top+'px';document.body.appendChild(d);const sc=to.width/(from.width*.8);
    requestAnimationFrame(()=>{d.style.transform=`translate(${to.left-from.left}px,${to.top-from.top}px) scale(${sc})`;d.style.transformOrigin='0 0';});
    const k=S.n;S.n++;beep(500+k*40,.07,'triangle',.05);setTimeout(()=>{d.remove();slot.innerHTML=billSVG(U,52);slot.classList.add('f');$('mN').textContent=fmt(String(S.n*U));$('mN').classList.remove('hit');void $('mN').offsetWidth;$('mN').classList.add('hit');$('mR').textContent=`${U}이 ${S.n}개${U>1000?' · '+readKo(String(S.n*U)):''}`;
      if(U!==1000&&S.n>TG){busy=true;miss(`${fmt(String(S.n*U))}원이 되었어요. 목표는 ${fmt(String(U*TG))}원! 한 장 빼 볼게요.`);setTimeout(()=>{S.n--;busy=false;draw();},1500);return;}
      if(U!==1000&&S.n===TG){busy=true;chord([523,659,784,1047],.14,'triangle',.07,90);note(m.done);pass();return;}
      if(S.n===10){busy=true;$('mbox').classList.add('full');chord([523,659,784,1047],.14,'triangle',.07,90);setTimeout(()=>{$('mbox').innerHTML=`<div class="boxlab">만 원 상자</div><div style="grid-column:1/-1;display:flex;justify-content:center">${billSVG(10000,180)}</div>`;$('mR').innerHTML='1000이 10개 → <b style="color:#7bd64a">만 원 1장!</b>';note('천 원짜리 <b>10장</b>은 만 원짜리 <b>1장</b>과 같아요.');pass();},700);}},430);}
  function addBlk(k){if(busy)return;const m=MS[i];if(k!==m.ans){S.c[k]++;const v=val(S.c);draw();busy=true;$('manWork').querySelectorAll('.addrow button').forEach(b=>b.disabled=true);$(`bc${k}`).classList.add('hot');
      miss(`${fmt(String(v))}이 되었어요. ${v>10000?'10000보다 커요!':'아직 10000이 아니에요.'} 다시 골라 봐요.`);setTimeout(()=>{S.c[k]--;busy=false;draw();},1400);return;}
    S.c[k]++;busy=true;beep(620,.08,'triangle',.05);draw();Guide.react('wow','묶이는 걸 지켜봐!');settle();}
  function settle(){const j=[4,3,2,1].find(k=>S.c[k]>=10);if(j==null){const v=val(S.c);if(v===10000){$('mN').classList.add('hit');chord([523,659,784,1047,1319],.15,'triangle',.08,80);note(MS[i].note);pass();}return;}
    const row=$(`bc${j}`);row.classList.add('hot');$('mfb').innerHTML=`${BLK[j].n.replace(' 모형','')} 모형 <b>10개</b>가 모였어요 → ${BLK[j-1].n} <b>1개</b>로 묶어요!`;
    setTimeout(()=>{row.querySelector('.pieces').classList.add('merge');beep(400+j*80,.1,'square',.04);},350);
    setTimeout(()=>{S.c[j]-=10;S.c[j-1]++;const keep=$('mfb').innerHTML;draw();$('mfb').innerHTML=keep;$(`bc${j-1}`).classList.add('hot');setTimeout(settle,450);},950);}
  function hopOnce(){const m=MS[i];if(busy||S.pos>=10)return;S.pos++;const v=m.a+S.pos*m.step;const hp=$('hopper');
    beep(420+S.pos*45,.08,'triangle',.05);draw();const h2=$('hopper');h2.style.left=((15+(S.pos-1)*31)/340*100)+'%';void h2.offsetWidth;h2.classList.add('jump');h2.style.left=((15+S.pos*31)/340*100)+'%';
    if(S.pos>=10){busy=true;$('mN').classList.add('hit');chord([523,659,784,1047,1319],.15,'triangle',.08,80);note(m.note,'rabbit');pass();}}
  function answer(btn){const m=MS[i],o=btn.dataset.o;if(busy)return;
    if(m.k==='line'){const ok=m.ansOpt?o===m.ansOpt:+o===m.step;if(!ok){btn.classList.add('no');miss(m.hint);return;}btn.classList.add('ok');beep(780,.1,'triangle',.06);busy=true;Guide.react('happy',`맞아! 한 칸은 ${m.ansOpt||m.step}`);setTimeout(()=>{busy=false;S.ph='hop';draw();fb(`맞아요! 한 칸은 <b>${m.ansOpt||m.step}</b>. 이제 끝까지 뛰어 봐요.`);},700);return;}
    if(o!==m.ans){btn.classList.add('no');miss(m.hint);return;}btn.classList.add('ok');chord([659,784,1047],.12,'triangle',.07,70);fb('정답!');pass();}
  function buildAdj(k,d){const m=MS[i];S.c[k]=Math.max(0,Math.min(9,S.c[k]+d));beep(d>0?560+k*40:380,.06,'triangle',.05);draw();const tg=m.target.padStart(5,'0');
    if(S.c.every((c,q)=>c===+tg[q])){busy=true;chord([523,659,784,1047,1319],.15,'triangle',.08,80);note(m.note);pass();}
    else if(S.c[k]>+tg[k]&&d>0){fb(`${PL5[k]}의 자리 숫자는 <b>${tg[k]}</b>예요. 모형이 너무 많아요!`,true);Guide.react('sad','앗, 너무 많아!');}}
  function x10(){if(busy)return;const m=MS[i],F=(m.floors||[['만'],['십만'],['백만'],['천만']]).map(f=>f[0]);S.p++;beep(500+S.p*120,.12,'triangle',.06);draw();fb(`<b>${F[S.p-1]}</b>이 10개면 <b>${F[S.p]}</b>! 0이 하나 더 붙었어요.`);Guide.react('wow',F[S.p]+'!');
    if(S.p>=F.length-1){busy=true;setTimeout(()=>{busy=false;S.ph='ask';draw();},1300);}}
  function checkCards(){if(busy)return;const btns=[...$('manWork').querySelectorAll('[data-c]')];let bad=[],missd=0;
    S.cards.forEach((c,k)=>{const s=S.sel.has(k);if(s&&!c.ok)bad.push(k);if(!s&&c.ok)missd++;});
    if(!bad.length&&!missd){btns.forEach((b,k)=>{if(S.cards[k].ok)b.className='ok';});chord([523,659,784,1047,1319],.15,'triangle',.08,80);note('10000은 여러 가지 방법으로 나타낼 수 있어요. <b>1000이 10개</b>, <b>9999보다 1 큰 수</b>, <b>100이 100개</b> 모두 10000!');pass();return;}
    btns.forEach((b,k)=>{if(bad.includes(k))b.className='no';else if(!S.sel.has(k)&&S.cards[k].ok)b.className='miss';});
    miss((bad.length?bad.map(k=>`${S.cards[k].t}는 <b>${fmt(String(S.cards[k].v))}</b>`).join(', ')+'이에요. ':'')+(missd?`10000인 카드가 ${missd}장 더 있어요.`:''));
    busy=true;setTimeout(()=>{bad.forEach(k=>S.sel.delete(k));busy=false;draw();},2200);}
  $('man').addEventListener('click',e=>{const t=e.target;
    const j=t.closest('[data-j]');if(j){i=+j.dataset.j;start();return;}
    if(t.closest('#pile')){fly();return;}
    const a=t.closest('[data-a]');if(a){addBlk(+a.dataset.a);return;}
    const o=t.closest('[data-o]');if(o){answer(o);return;}
    if(t.closest('#hopBtn')){hopOnce();return;}
    const bp=t.closest('[data-bp]'),bm=t.closest('[data-bm]');if((bp||bm)&&!busy){buildAdj(+(bp||bm).dataset[bp?'bp':'bm'],bp?1:-1);return;}
    if(t.closest('#x10Btn')){x10();return;}
    const c=t.closest('[data-c]');if(c&&!busy){const k=+c.dataset.c;S.sel.has(k)?S.sel.delete(k):S.sel.add(k);c.classList.toggle('sel');beep(520,.05,'triangle',.04);return;}
    if(t.closest('#cardOk')){checkCards();}});
  return {open,skip(){if(!busy&&i<MS.length)pass();},draw(){if(!stage)open();else draw();}};})();
