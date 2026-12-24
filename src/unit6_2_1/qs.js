/* ================= 분수의 나눗셈: 분수 도구와 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const fr=(a,b,c='')=>`<span class="fr5 ${c}"><i>${a}</i><i>${b}</i></span>`,mxr=(w,a,b)=>w?`<span class="mx5"><b>${w}</b>${a?fr(a,b):''}</span>`:fr(a,b);
const nz=([n,d])=>{const g=gcd(Math.abs(n),d)||1;return [n/g,d/g];},eqF=(p,q)=>p[0]*q[1]===q[0]*p[1],val=p=>p[0]/p[1],dvF=(p,q)=>nz([p[0]*q[1],p[1]*q[0]]);
const mx=p=>{const [n,d]=nz(p),w=Math.floor(n/d),r=n%d;return r?mxr(w,r,d):`<span class="mx5"><b>${w}</b></span>`;},raw=([n,d])=>d===1?String(n):fr(n,d);
const irr=(lo,hi)=>{for(;;){const b=ri(lo,hi),a=ri(1,b-1);if(gcd(a,b)===1)return [a,b];}};
const O3=(A,L)=>{const s=[A];shufA(L).concat([[A[0]+A[1],A[1]],[A[0]+1,A[1]],[A[0],A[1]+1],[A[0]+2,A[1]]]).forEach(x=>{if(s.length<3&&x[0]>0&&x[1]>0&&Number.isInteger(x[0])&&Number.isInteger(x[1])&&val(x)<60&&!s.some(y=>eqF(x,y)))s.push(nz(x));});return shufA(s);};
const wn=w=>`<span class="wq">${w}</span>`;
/* p ÷ q 문제. sh 는 앞 수를 보이는 모양 */
const dq=(ty,p,q,sh,hint,why)=>{const A=dvF(p,q),o=O3(A,[[p[0]*q[0],p[1]*q[1]],[p[1]*q[0],p[0]*q[1]],[A[0]+1,A[1]]]);return {type:ty,p,q,A,text:`<span class="bigx">${sh||raw(p)} ÷ ${raw(q)}</span>`,opts:o.map(mx),ans:o.indexOf(A),hint,why:()=>why};};
const two=(p,q)=>{const m=lcm(p[1],q[1]);return [p[0]*m/p[1],q[0]*m/q[1],m];};
const QG={
  sm(D){for(;;){const d=ri(5,[9,13,19][D]),b=ri(1,D?Math.min(7,d-1):3),a=D&&ri(0,1)?ri(b+1,d-1):b*ri(2,4);if(a>=d||a===b||gcd(a,d)>1||gcd(b,d)>1)continue;const A=nz([a,b]);return dq('분모가 같은 나눗셈',[a,d],[b,d],null,'분모가 같으면 <b>분자끼리</b> 나누어요!',`${fr(a,d)} ÷ ${fr(b,d)} = ${a} ÷ ${b} = <b>${mx(A)}</b>`);}},
  df(D){for(;;){const p=irr(2,[8,9,12][D]),q=irr(2,[8,9,12][D]);if(p[1]===q[1]||val(p)===val(q))continue;const A=dvF(p,q),[a,b,m]=two(p,q);if(m>[24,36,72][D]||!D&&(A[1]!==1||A[0]>9)||val(A)>12)continue;return dq('분모가 다른 나눗셈',p,q,null,'<b>통분</b>한 다음 분자끼리 나누어요.',`${fr(...p)} ÷ ${fr(...q)} = ${fr(a,m)} ÷ ${fr(b,m)} = ${a} ÷ ${b} = <b>${mx(A)}</b>`);}},
  nf(D){for(;;){const q=irr(2,[6,8,11][D]),n=D?ri(2,D>1?18:12):q[0]*ri(1,4);if(!D&&q[0]===1&&n>6)continue;const A=dvF([n,1],q);if(val(A)>40)continue;return dq('(자연수)÷(분수)',[n,1],q,String(n),`${n%q[0]?'곱셈으로 바꾸어요: ':''}${n} ÷ ${fr(...q)} = ${n%q[0]?`${n} × ${fr(q[1],q[0])}`:`(${n} ÷ ${q[0]}) × ${q[1]}`}`,`${n} × ${fr(q[1],q[0])} = <b>${mx(A)}</b>`);}},
  fl(D){const p=irr(3,[7,9,12][D]);let q;do q=irr(2,[7,9,12][D]);while(q[0]===1&&D||eqF(p,q));const o=shufA([[`${fr(...p)} × ${fr(q[1],q[0])}`,1],[`${fr(p[1],p[0])} × ${fr(...q)}`,0],[`${fr(...p)} × ${fr(...q)}`,0]]);return {type:'곱셈으로 나타내기',text:`<span class="bigx">${fr(...p)} ÷ ${fr(...q)}</span>${wn('곱셈으로 바르게 나타낸 것은?')}`,opts:o.map(x=>x[0]),ans:o.findIndex(x=>x[1]),hint:'÷는 ×로, <b>뒤의 분수</b>만 분모와 분자를 바꾸어요.',why:()=>`÷ ${fr(...q)}는 <b>× ${fr(q[1],q[0])}</b>과 같아요. 앞의 분수는 그대로!`};},
  mf(D){for(;;){const w=ri(1,[2,3,5][D]),f=irr(2,[5,7,9][D]),p=[w*f[1]+f[0],f[1]],q=irr(2,[6,8,9][D]),A=dvF(p,q);if(val(A)>14||!D&&A[1]>6)continue;return dq('(대분수)÷(분수)',p,q,mxr(w,...f),`먼저 <b>가분수</b>로! ${mxr(w,...f)} = ${fr(...p)}`,`${fr(...p)} ÷ ${fr(...q)} = ${fr(...p)} × ${fr(q[1],q[0])} = <b>${mx(A)}</b>`);}},
  st(D){const T=ri(0,2);if(T===0){for(;;){const q=irr(2,[4,5,8][D]),n=ri(2,D>1?12:8),g=ri(2,6);const A=[q[1]*g,1],c=q[0]*g;return {type:'생활 속 문제',text:wn(`별 사탕 <b>${fr(...q)} kg</b>이 ${c}코인이에요. <b>1 kg</b>은 몇 코인일까요?`),...(()=>{const o=pick3(A[0],shufA([A[0]+g,c+q[1],c*q[1],A[0]-1]));return {opts:o.map(x=>x+'코인'),ans:o.indexOf(A[0])};})(),hint:'1 kg의 값은 <b>값 ÷ 무게</b>로 구해요.',why:()=>`${c} ÷ ${fr(...q)} = ${c} × ${fr(q[1],q[0])} = <b>${A[0]}코인</b>`};}}
    const k=T===1?pkN(['sm','df']):pkN(['nf','mf']),q=QG[k](D),P=[`연료 ${raw(q.p)} L를 한 번에 ${raw(q.q)} L씩 쓰면 몇 번 쓸 수 있을까요?`,`길이가 ${k==='mf'?mx(q.p):raw(q.p)} m인 빛 케이블을 ${raw(q.q)} m씩 자르면 몇 도막일까요?`][T-1];return {type:'생활 속 문제',text:wn(P+(q.A[1]>1?' (몫을 분수로 답해요)':'')),opts:q.opts.map(x=>x+(T===1?'번':'도막')),ans:q.ans,hint:'몇 번 들어가는지 묻고 있으니 <b>나눗셈</b>!',why:q.why};}};
const QALL=['sm','df','nf','fl','mf','st'];
const DIFF=[{n:'쉬움',d:'몫이 자연수'},{n:'보통',d:'몫이 분수도'},{n:'어려움',d:'대분수와 큰 수'}];
const SCN5={meas:'에너지 막대를 두 칸짜리 통으로 덜어 내는 장면',whole:'자연수 길이의 막대를 분수 조각으로 자르는 장면'};
/* 막대 그림: 1 을 d 칸으로, a 칸이 차 있고 s 칸씩 k 번 덜어 냄 */
const SHC=['#ff8a4a','#4fa8ff','#5fd08a','#ffd23f','#c98aff','#ff7ab0','#5fe0e0','#b0c04a'];
const barD=(a,d,s,k=0,W=290)=>{const B=Math.ceil(a/d),w=(W-6)/d,h=B>2?24:34,g=7,H=B*(h+g)-g+6;let r='';for(let b=0;b<B;b++){const y=3+b*(h+g);for(let i=0;i<d;i++){const q=b*d+i,on=q<a,t=q<s*k;r+=`<rect x="${(3+i*w).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" fill="${t?SHC[Math.floor(q/s)%8]:on?'#bfeeff':'#eef0fa'}" stroke="#1b1d40" stroke-width="1.6"/>`;}r+=`<rect x="3" y="${y}" width="${W-6}" height="${h}" fill="none" stroke="#1b1d40" stroke-width="4"/>`;}return `<svg class="brv" viewBox="0 0 ${W} ${H}">${r}</svg>`;};
