/* ================= 소수의 곱셈: 도구와 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)];
/* 소수는 (정수, 소수 자릿수)로 다루어 계산 오차가 없다 */
const fm=(n,k)=>{if(!k)return String(n);const s=String(Math.abs(n)).padStart(k+1,'0'),a=s.slice(0,-k),b=s.slice(-k).replace(/0+$/,'');return (n<0?'-':'')+a+(b?'.'+b:'');},fx=(n,k)=>{if(!k)return String(n);const s=String(n).padStart(k+1,'0');return s.slice(0,-k)+'.'+s.slice(-k);};
const o3=(a,L)=>{const s=[a];shufA(L).forEach(x=>{if(s.length<3&&!s.includes(x))s.push(x);});return shufA(s);};
const n0=(a,b)=>{let x;do x=ri(a,b);while(x%10===0);return x;};
/* 소수 하나: k 자리 */
const dc=(D,k,lt1)=>k===1?[lt1?ri(2,9):n0(D>1?12:11,D>1?98:49),1]:[lt1?n0(11,98):n0(101,D>1?498:298),2];
const cen=(a,b,ka,kb)=>{const k=ka+kb,N=a*b;return `${a} × ${b} = ${N}, 소수점을 왼쪽으로 <b>${k}칸</b> 옮겨 <b>${fm(N,k)}</b>`;};
const mk=(ty,a,ka,b,kb,why)=>{const N=a*b,k=ka+kb,A=fm(N,k),bad=[N+10,N-10,N+100].filter(x=>x>0),s1=pkN([fm(N,Math.max(0,k-1)),fm(N,k+1)]),s2=fm(pkN(bad),k),o=o3(A,[s1,s2].filter(x=>x!==A&&x!==s1||x===s1));return {type:ty,text:`<span class="bigx">${fx(a,ka)} × ${fx(b,kb)}</span>`,opts:o,ans:o.indexOf(A),hint:'자연수처럼 곱한 다음 <b>소수점 아래 자리 수</b>를 세어요.',why:()=>why||cen(a,b,ka,kb)};};
const QG={
  dn(D){const lt=ri(0,1),[a,k]=dc(D,D?ri(1,2):1,lt),n=ri(2,D>1?12:9);const q=mk('(소수)×(자연수)',a,k,n,0);q.hint=`${fx(a,k)}는 ${k===1?'0.1':'0.01'}이 <b>${a}개</b>예요.`.replace(/^([\d.]+)는/,(m,x)=>jo(x,'은','는'));return q;},
  nd(D){const lt=ri(0,1),[a,k]=dc(D,D?ri(1,2):1,lt),n=ri(D>1?12:2,D>1?45:D?15:9);const q=mk('(자연수)×(소수)',n,0,a,k);q.hint='자연수의 곱셈으로 계산하고 소수점을 찍어요.';return q;},
  dd(D){const [a,ka]=dc(D,1,D?ri(0,1):1),[b,kb]=dc(D,D>1?ri(1,2):1,D?ri(0,1):1);return mk('(소수)×(소수)',a,ka,b,kb);},
  pt(D){const a=n0(12,D>1?98:59),b=n0(11,D>1?79:39),N=a*b,ka=ri(0,2),kb=ri(ka?0:1,2),k=ka+kb,A=fm(N,k),o=o3(A,[0,1,2,3,4].filter(x=>x!==k&&Math.abs(x-k)<3).map(x=>fm(N,x)));return {type:'곱의 소수점 위치',text:`<small>${a} × ${b} = ${N}</small><span class="bigx">${fx(a,ka)} × ${fx(b,kb)}</span>`,opts:o,ans:o.indexOf(A),hint:'두 수의 소수점 아래 자리 수를 <b>더해요</b>.',why:()=>`소수점 아래 자리 수 ${ka} + ${kb} = <b>${k}자리</b> → ${A}`};},
  ten(D){const a=n0(101,D>1?9899:989),k=ri(1,3),up=ri(0,1),e=ri(1,D?3:2);if(up){const m=10**e,A=fm(a*m,k),o=o3(A,[fm(a*m,k+1),fm(a*m*10,k),fm(a,k)]);return {type:'곱의 소수점 위치',text:`<span class="bigx">${fx(a,k)} × ${m}</span>`,opts:o,ans:o.indexOf(A),hint:'곱하는 수의 <b>0의 수</b>만큼 소수점이 오른쪽으로!',why:()=>`0이 ${e}개 → 오른쪽으로 <b>${e}칸</b>: ${A}`};}const n=ri(12,989),A=fm(n,e),o=o3(A,[fm(n,e+1),fm(n*10,e),String(n)]);return {type:'곱의 소수점 위치',text:`<span class="bigx">${n} × ${fm(1,e)}</span>`,opts:o,ans:o.indexOf(A),hint:'곱하는 소수의 <b>소수점 아래 자리 수</b>만큼 왼쪽으로!',why:()=>`소수 ${['','한','두','세'][e]} 자리 수 → 왼쪽으로 <b>${e}칸</b>: ${A}`};},
  est(D){const a=ri(12,95),lt=ri(0,1),b=lt?ri(2,9):n0(11,29),n=a,t=lt?'&lt;':'&gt;',o=['&gt;','=','&lt;'];return {type:'곱의 크기 어림',text:`<span class="bigx">${n} × ${fx(b,1)} ○ ${n}</span><small>계산하지 말고 어림해요</small>`,opts:o,ans:o.indexOf(t),hint:'곱하는 수가 <b>1보다 큰지</b> 봐요.',why:()=>`${jo(fx(b,1),'은','는')} 1보다 ${lt?'작아서 곱은 처음보다 <b>작아요</b>':'커서 곱은 처음보다 <b>커요</b>'}`};},
  st(D){const T=ri(0,2);if(T===0){const a=n0(11,D?48:25),n=ri(3,D>1?12:7),q=mk('생활 속 문제',a,1,n,0);q.text=`<small class="rl">코코아 한 잔에 우유가 ${fx(a,1)}컵 들어가요. ${n}잔을 만들려면 우유는 몇 컵 필요할까요?</small>`;q.opts=q.opts.map(x=>x+'컵');return q;}if(T===1){const w=ri(24,48),b=pkN([2,3,4,6]),q=mk('생활 속 문제',w,0,b,1);q.text=`<small class="rl">누리의 몸무게는 ${w} kg이고, 강아지의 몸무게는 누리의 ${fx(b,1)}배예요. 강아지는 몇 kg일까요?</small>`;q.opts=q.opts.map(x=>x+' kg');return q;}const a=n0(12,D?68:35),b=n0(11,D?48:24),q=mk('생활 속 문제',a,1,b,1);q.text=`<small class="rl">가로 ${fx(a,1)} m, 세로 ${fx(b,1)} m인 직사각형 모양 얼음판의 넓이는 몇 m²일까요?</small>`;q.opts=q.opts.map(x=>x+' m²');return q;}};
const QALL=['dn','nd','dd','pt','ten','est','st'];
const DIFF=[{n:'쉬움',d:'소수 한 자리 수'},{n:'보통',d:'소수 두 자리 수까지'},{n:'어려움',d:'큰 수와 여러 자리'}];
const SCN5={cups:'0.4만큼 담긴 코코아 잔 세 개',ice:'10칸씩 나눈 얼음판',slide:'소수점이 미끄러져 움직이는 숫자들'};
const frx=(a,b)=>`<span class="fr5"><i>${a}</i><i>${b}</i></span>`;
