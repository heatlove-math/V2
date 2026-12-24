/* ================= 소수의 나눗셈: 도구와 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],wn=w=>`<span class="wq">${w}</span>`;
/* 정수 n 을 10^k 로 나눈 소수 */
const fm=(n,k)=>{if(!k)return String(n);const s=String(n).padStart(k+1,'0'),b=s.slice(-k).replace(/0+$/,'');return s.slice(0,-k)+(b?'.'+b:'');},fx=(n,k)=>{if(!k)return String(n);const s=String(n).padStart(k+1,'0');return s.slice(0,-k)+'.'+s.slice(-k);};
const o3=(a,L)=>{const s=[a];shufA(L).forEach(x=>{if(s.length<3&&x!=null&&x!==''&&!s.includes(x)&&parseFloat(x)>0)s.push(x);});let i=1;while(s.length<3){const x=fm(Math.round(parseFloat(a)*100)+i*10,2);i++;if(!s.includes(x))s.push(x);}return shufA(s);};
const n0=(a,b)=>{let x;do x=ri(a,b);while(x%10===0);return x;};
/* a/10^i ÷ b/10^j = q/10^m */
const mkD=(ty,a,i,b,j,q,m,hint,why)=>{const A=fm(q,m),o=o3(A,[m?fm(q,m-1):null,fm(q,m+1),fm(q+10**m,m),fm(q*10,m),fm(q+1,m)]);return {type:ty,a,i,b,j,A,v:q/10**m,text:`<span class="bigx">${fx(a,i)} ÷ ${fx(b,j)}</span>`,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const rnd=(v,k)=>{const p=10**k;return (Math.round(v*p+1e-9)/p).toFixed(k);},cut_=(v,k)=>{const p=10**k;return (Math.floor(v*p+1e-9)/p).toFixed(k);};
const PLC=['일의 자리','소수 첫째 자리','소수 둘째 자리'];
const QG={
  sm(D){for(;;){const k=D?ri(1,2):1,b=k===1?ri(2,[9,18,29][D]):n0(12,D>1?96:48),q=ri(2,[9,16,34][D]),a=b*q;if(b%10===0||a<10||a>[99,999,3999][D]||a%10===0)continue;return mkD('자릿수가 같은 나눗셈',a,k,b,k,q,0,`두 수를 똑같이 <b>${10**k}배</b>! ${a} ÷ ${b}`,`${fx(a,k)} ÷ ${fx(b,k)} = ${a} ÷ ${b} = <b>${q}</b>`);}},
  df(D){for(;;){const b=n0(D?12:3,D>1?48:D?29:9),q=n0(12,[49,79,98][D]),a=b*q;if(a%10===0||a<100||a>4999)continue;return mkD('자릿수가 다른 나눗셈',a,2,b,1,q,1,`나누는 수를 자연수로! 두 수를 <b>10배</b> 하면 ${fx(a,1)} ÷ ${b}`,`${fx(a,2)} ÷ ${fx(b,1)} = ${fx(a,1)} ÷ ${b} = <b>${fm(q,1)}</b>`);}},
  nd(D){for(;;){const k=D?ri(1,2):1,b=k===1?n0(2,[18,35,48][D]):n0(12,96),q=ri(2,[30,60,120][D]),a=b*q/10**k;if(!Number.isInteger(a)||a<1||a>[30,60,150][D])continue;return mkD('(자연수)÷(소수)',a,0,b,k,q,0,`두 수를 똑같이 <b>${10**k}배</b>! ${a*10**k} ÷ ${b}`,`${a} ÷ ${fx(b,k)} = ${a*10**k} ÷ ${b} = <b>${q}</b>`);}},
  rd(D){for(;;){const n=pkN([3,6,7,9,11,13]),a=D?ri(11,[0,99,199][D]):ri(4,40),k=D?ri(0,2):ri(0,1),i=D?1:0,v=a/10**i/n;if(v<.6||v>40||Number.isInteger(v*1000))continue;const A=rnd(v,k),o=o3(A,[cut_(v,k)===A?rnd(v+1/10**k,k):cut_(v,k),rnd(v,k+1),rnd(v,Math.max(0,k-1)),rnd(v+2/10**k,k)]);const s=cut_(v,4);return {type:'몫을 반올림하기',v,A,k,n,a,i,text:`<span class="bigx">${fx(a,i)} ÷ ${n} = ${s}…</span>${wn(`몫을 반올림하여 <b>${PLC[k]}</b>까지 나타내면?`)}`,opts:o,ans:o.indexOf(A),hint:`${PLC[k]} <b>바로 아래</b> 숫자가 5보다 크거나 같으면 올려요.`,why:()=>`바로 아래 자리 숫자가 ${s.replace('.','')[s.indexOf('.')+k]}이니까 <b>${A}</b>`};}},
  rm(D){for(;;){const n=ri(2,D>1?9:6),k=ri(3,D?9:6),r=ri(1,n*10-1),a=n*k*10+r;if(r%10===0||a>[299,599,999][D])continue;const A=`${k}명, ${fm(r,1)} kg`,o=shufA([A,...shufA([`${k}명, ${fm(r,2)} kg`,`${k+1}명, ${fm(r,1)} kg`,`${k}명, ${r} kg`]).slice(0,2)]);return {type:'나누어 주고 남는 양',tot:a,n,k:k,r,text:wn(`소금 <b>${fx(a,1)} kg</b>을 한 명에게 <b>${n} kg</b>씩 나누어 주어요. 몇 명에게 주고, 몇 kg이 남을까요?`),opts:o,ans:o.indexOf(A),hint:`몫은 <b>자연수</b>까지만! ${fx(a,1)} − ${n} × ${k}`,why:()=>`${n} × ${k} = ${n*k}, ${fx(a,1)} − ${n*k} = <b>${fm(r,1)}</b>. 남는 양의 소수점은 처음 수에 맞춰요!`};}},
  st(D){const T=ri(0,2);if(T===0){const q=QG.df(D),o=q.opts.map(x=>x+' km');return {type:'생활 속 문제',text:wn(`우주선이 연료 <b>${fx(q.b,1)} L</b>로 <b>${fx(q.a,2)} km</b>를 날아요. 연료 <b>1 L</b>로는 몇 km를 날까요?`),opts:o,ans:q.ans,hint:'(거리) ÷ (연료의 양)이에요.',why:q.why};}
    if(T===1){const q=QG.sm(D);return {type:'생활 속 문제',text:wn(`길이가 <b>${fx(q.a,q.i)} m</b>인 밧줄을 <b>${fx(q.b,q.j)} m</b>씩 자르면 몇 도막이 될까요?`),opts:q.opts.map(x=>x+'도막'),ans:q.ans,hint:'몇 번 들어가는지 묻고 있어요.',why:q.why};}
    const q=QG.nd(D);return {type:'생활 속 문제',text:wn(`한 시간에 <b>${fx(q.b,q.j)} km</b>씩 가는 배로 <b>${q.a} km</b> 떨어진 섬까지 가려면 몇 시간이 걸릴까요?`),opts:q.opts.map(x=>x+'시간'),ans:q.ans,hint:'(거리) ÷ (한 시간에 가는 거리)예요.',why:q.why};}};
const QALL=['sm','df','nd','rd','rm','st'];
const DIFF=[{n:'쉬움',d:'한 자리 소수'},{n:'보통',d:'두 자리 소수와 반올림'},{n:'어려움',d:'큰 수와 여러 단계'}];
const SCN5={rope:'2.4 m 밧줄을 0.6 m씩 자르는 장면',jug:'주스를 병에 나누어 담고 남는 장면'};
