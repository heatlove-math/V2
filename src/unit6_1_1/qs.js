/* ================= 분수의 나눗셈: 분수 도구와 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const fr=(a,b,c='')=>`<span class="fr5 ${c}"><i>${a}</i><i>${b}</i></span>`,mxr=(w,a,b)=>w?`<span class="mx5"><b>${w}</b>${a?fr(a,b):''}</span>`:fr(a,b);
const nz=([n,d])=>{const g=gcd(Math.abs(n),d)||1;return [n/g,d/g];},pl=(p,q)=>nz([p[0]*q[1]+q[0]*p[1],p[1]*q[1]]),mi=(p,q)=>nz([p[0]*q[1]-q[0]*p[1],p[1]*q[1]]),eqF=(p,q)=>p[0]*q[1]===q[0]*p[1],val=p=>p[0]/p[1];
/* 기약 대분수(또는 진분수, 자연수)로 쓰기 */
const mx=p=>{const [n,d]=nz(p),w=Math.floor(n/d),r=n%d;return r?mxr(w,r,d):`<span class="mx5"><b>${w}</b></span>`;};
const irr=(lo,hi)=>{for(;;){const b=ri(lo,hi),a=ri(1,b-1);if(gcd(a,b)===1)return [a,b];}};
const O3=(A,L)=>{const s=[A];shufA(L).concat([[A[0]+1,A[1]],[A[0],A[1]+1],[A[0]+2,A[1]]]).forEach(x=>{if(s.length<3&&x[0]>0&&x[1]>0&&Number.isInteger(x[0])&&Number.isInteger(x[1])&&val(x)<30&&!s.some(y=>eqF(x,y)))s.push(nz(x));});return shufA(s);};
/* 계산 문제 하나: {t 유형, h 식, A 답, o 보기, hint, why} */
const mkQ=(k,D)=>{let q;
  if(k==='div'){let a,b;do{b=ri(2,[7,9,12][D]);a=D?ri(1,[9,13,17][D]):ri(1,b-1);}while(a===b||a%b===0);q={t:'자연수 ÷ 자연수',h:`${a} ÷ ${b}`,A:nz([a,b]),L:[[b,a],[1,b],[a,a+b],[a+1,b]],hint:'나누어지는 수가 <b>분자</b>, 나누는 수가 <b>분모</b>!',why:`${a} ÷ ${b} = ${fr(a,b)}${gcd(a,b)>1||a>b?` = <b>${mx([a,b])}</b>`:''}`};}
  else if(k==='dvm'){let n,d,m;do{m=ri(2,[3,4,6][D]);const c=ri(1,[3,4,5][D]);n=m*c;d=ri(n+1,n+[4,6,8][D]);}while(gcd(n,d)>1);q={t:'분수 ÷ 자연수',h:`${fr(n,d)} ÷ ${m}`,A:nz([n/m,d]),L:[[n,d*m*m],[n*m,d],[n,d+m],[n/m,d*m],[n/m+1,d]],hint:`분자 ${jo(n,'이','가')} ${m}의 배수예요. <b>분자를 나누어요</b>!`,why:`${n} ÷ ${m} = ${n/m}, 그래서 <b>${fr(n/m,d)}</b>${gcd(n/m,d)>1?` = ${mx([n/m,d])}`:''}`};}
  else if(k==='dvn'){let p,m;do{p=irr(3,[6,8,10][D]);m=ri(2,[3,5,7][D]);}while(p[0]%m===0||gcd(p[0],m)>1&&!D);const [n,d]=p;q={t:'곱셈으로 바꾸기',h:`${fr(n,d)} ÷ ${m}`,A:nz([n,d*m]),L:[[n*m,d],[n*m,d*m],[n,d+m],[n+1,d*m],[1,d*m]],hint:`÷ ${jo(m,'은','는')} <b>× ${fr(1,m)}</b>과 같아요. 분모에 곱해요!`,why:`${fr(n,d)} × ${fr(1,m)} = ${fr(n,d*m)}${gcd(n,d*m)>1?` = <b>${mx([n,d*m])}</b>`:''}`};}
  else{let w,p,m,n;do{w=ri(1,[2,3,5][D]);p=irr(2,[5,7,9][D]);m=ri(2,[4,5,7][D]);n=w*p[1]+p[0];}while(n%m===0?false:!D&&ri(0,3)>0||n*1===m);const d=p[1];q={t:'대분수 ÷ 자연수',h:`${mxr(w,...p)} ÷ ${m}`,A:nz([n,d*m]),L:[w%m===0?[w/m*d+p[0],d]:[w*d*m+p[0],d*m],[n*m,d],[n+d,d*m],[w*p[0],d*m],[n+1,d*m]],hint:`먼저 <b>가분수</b>로! ${mxr(w,...p)} = ${fr(n,d)}`,why:`${fr(n,d)} ÷ ${m} = ${n%m?`${fr(n,d)} × ${fr(1,m)} = ${fr(n,d*m)}`:fr(n/m,d)}${eqF([n,d*m],nz([n,d*m]))&&(gcd(n,d*m)>1&&n%m||n>d*m)?` = <b>${mx([n,d*m])}</b>`:''}`};}
  q.k=k;q.o=O3(q.A,q.L);return q;};
const cQ=(k,D)=>{const q=mkQ(k,D);return {type:q.t,text:`<span class="bigx">${q.h}</span>`,opts:q.o.map(mx),ans:q.o.indexOf(q.A),hint:q.hint,why:()=>q.why};};
const QG={div:D=>cQ('div',D),dvm:D=>cQ('dvm',D),dvn:D=>cQ('dvn',D),mxd:D=>cQ('mxd',D),
  mul(D){const p=irr(3,[7,9,12][D]);let m;do m=ri(2,9);while(m===p[1]);const o=shufA([[fr(1,m),1],[String(m),0],[fr(1,p[1]),0]]);return {type:'곱셈으로 바꾸기',text:`<span class="bigx">${fr(...p)} ÷ ${m} = ${fr(...p)} × □</span>`,opts:o.map(x=>x[0]),ans:o.findIndex(x=>x[1]),hint:`${jo(m,'으로','로')} 나누는 것은 ${m}등분한 것 중 <b>하나</b>예요.`,why:()=>`÷ ${jo(m,'은','는')} × ${fr(1,m)}과 같아요.`};},
  life(D){const k=pkN(['dvn','mxd','div']),q=mkQ(k,D),[x,m]=q.h.split(' ÷ '),T=[`연료 ${x} L를 우주선 ${m}대에 똑같이 나누어 넣어요. 한 대에 몇 L씩일까요?`,`길이가 ${x} m인 빛 케이블을 ${m}도막으로 똑같이 잘라요. 한 도막은 몇 m일까요?`,`${m}일 동안 물 ${x} L를 똑같이 나누어 마셔요. 하루에 몇 L씩일까요?`],i=ri(0,2),u=[' L',' m',' L'][i];return {type:'생활 속 문제',text:`<span class="wq">${T[i]}</span>`,opts:q.o.map(z=>mx(z)+u),ans:q.o.indexOf(q.A),hint:'똑같이 나누면 <b>나눗셈</b>! '+q.hint,why:()=>q.why};}};
const QALL=['div','dvm','dvn','mul','mxd','life'];
const DIFF=[{n:'쉬움',d:'작은 수'},{n:'보통',d:'1보다 큰 몫도'},{n:'어려움',d:'큰 수와 약분'}];
const SCN5={one:'에너지 막대 하나를 네 대원이 똑같이 나누는 장면',three:'막대 세 개를 네 대원이 똑같이 나누는 장면',num:'일곱 칸 중 여섯 칸을 세 대원이 나누는 장면',area:'오분의 사를 세 줄로 나누는 장면',mixd:'일과 오분의 삼을 네 대원이 나누는 장면'};
/* 에너지 막대 그림: 막대 하나를 d칸, 그중 a칸이 차 있음. 칸마다 k조각으로 자르고 n명에게 색으로 나눈다 */
const SHC=['#ff8a4a','#4fa8ff','#5fd08a','#ffd23f','#c98aff','#ff7ab0','#5fe0e0','#b0c04a','#ff6f6f'];
const barV=(a,d,n,k=1,W=300)=>{const B=Math.ceil(a/d),N=d*k,L=a*k,ok=n&&L%n===0,s=L/n,hh=B>3?26:36,g=8,H=B*(hh+g)-g+6,cw=(W-6)/N;let h='';for(let b=0;b<B;b++){const y=3+b*(hh+g);for(let i=0;i<N;i++){const q=b*N+i,on=q<L;h+=`<rect x="${(3+i*cw).toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${hh}" fill="${on?(ok?SHC[Math.floor(q/s)%9]:'#5fe0ff'):'#e6ecfa'}" stroke="#1b1d40" stroke-width="${i%k?1:2}" ${i%k?'stroke-dasharray="4 3"':''}/>`;}h+=`<rect x="3" y="${y}" width="${W-6}" height="${hh}" fill="none" stroke="#1b1d40" stroke-width="4"/>`;}return `<svg class="brv" viewBox="0 0 ${W} ${H}" role="img" aria-label="에너지 막대">${h}</svg>`;};
