/* ================= 분수와 소수 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],jj=(n,a,b)=>jo(n,a,b).slice(String(n).length);
const TYP=['똑같이 나누기','분수','단위분수','분수의 크기 비교','소수','소수의 크기 비교'];
const fr=(a,b,c='')=>`<span class="fr5 ${c}"><i>${a}</i><i>${b}</i></span>`,dc=n=>(n/10).toFixed(1).replace('.0','')||'0',d1=n=>(n/10).toFixed(1);
const o3s=(A,L)=>{const s=[A];L.forEach(x=>{if(s.length<3&&!s.includes(x))s.push(x);});return shufA(s);};
const mkO=(type,text,A,L,hint,why,keep)=>{const o=keep||o3s(A,shufA(L));return {type,text,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const wn=w=>`<span class="wq">${w}</span>`,big=w=>`<span class="bigx">${w}</span>`;
/* 동그란 달을 나눈 그림: c 는 자른 각(0~1) 목록, on 은 색칠한 조각 수 */
const pieS=(n,on=0,o={})=>Pic.pie(n,on,o);
/* 띠 그림: 전체 1을 n 칸으로 */
const barS=(n,on,o={})=>Pic.bar(n,on,o);
/* 수직선: 0 부터 mx 까지, 0.1 눈금. p 는 표시할 곳(0.1 단위) */
const numS=(mx,p,o={})=>{const W=300,x0=22,u=(W-44)/(mx*10),s=[`<path d="M12 62H${W-12}" stroke="#1b1d40" stroke-width="4" stroke-linecap="round"/>`];for(let i=0;i<=mx*10;i++){const x=x0+i*u,h=i%10===0?15:i%5===0?11:7;s.push(`<path d="M${x} ${62-h}V${62+h}" stroke="#1b1d40" stroke-width="${i%10===0?4:2}"/>`);if(i%10===0)s.push(`<text x="${x}" y="98" text-anchor="middle" font-family="Jua" font-size="20" fill="#1b1d40">${i/10}</text>`);}if(p!=null){const x=x0+p*u;s.push(`<path d="M${x0} 62H${x}" stroke="#ff9a3a" stroke-width="11" stroke-linecap="round" opacity=".9"/><path d="M${x} 53C${x-3} 44 ${x-13} 40 ${x-13} 28A13 13 0 1 1 ${x+13} 28C${x+13} 40 ${x+3} 44 ${x} 53Z" fill="${Pic.f('#ee3f5c')}" stroke="${Pic.K}" stroke-width="2.200"/><circle cx="${x}" cy="28" r="5" fill="#fff"/>`);}return `<svg class="gs3" viewBox="0 0 ${W} 110" ${o.x||''}>${Pic.paper(W,110)}${s.join('')}</svg>`;};
const UNEQ={2:[[0,.32],[0,.66]],3:[[0,.2,.5],[0,.5,.75],[0,.45,.8]],4:[[0,.14,.5,.68],[0,.34,.5,.82]],5:[[0,.12,.4,.5,.8]],6:[[0,.1,.33,.42,.66,.88]]};
const frs=(n,d)=>fr(n,d);
const QG={
  eq(D){const n=ri(2,D?6:4),ok=ri(0,2),bn=()=>({cuts:pkN(UNEQ[n])}),mk=ri(0,1),L=[0,1,2].map(i=>i===ok?(mk&&D?barS(n,0,{h:60}):pieS(n)):(i===(ok+1)%3?pieS(n,0,bn()):D?pieS(n===2?3:n-1):barS(n,0,{h:60,cuts:pkN(UNEQ[n])})));const nm=['가','나','다'];return mkO(TYP[0],wn(`똑같이 <b>${n}조각</b>으로 나눈 것은?`)+`<div class="tri3">${L.map((s,i)=>`<div>${s}<b>${nm[i]}</b></div>`).join('')}</div>`,nm[ok],[],'조각을 겹쳤을 때 꼭 맞아야 해요.',`<b>${nm[ok]}</b>는 ${n}조각의 모양과 크기가 모두 같아요.`,nm);},
  f1(D){const d=ri(3,D?9:6),n=ri(1,d-1),bar=ri(0,1);return mkO(TYP[1],(bar?barS(d,n,{h:56}):pieS(d,n))+wn('색칠한 부분은 전체의 얼마일까요?'),fr(n,d),[fr(d,n),fr(n,d-n===d||d-n===n?d+1:d-n),fr(d-n===n?n+1:d-n,d),fr(n,d+1)],'전체를 몇으로 나눴는지부터 세요.',`똑같이 ${d}${jj(d,'으로','로')} 나눈 것 중의 ${n}! ${fr(n,d)}`);},
  f2(D){const d=ri(3,D?10:7),n=ri(2,d-1);return mkO(TYP[1],wn(`전체를 똑같이 <b>${d}</b>${jj(d,'으로','로')} 나눈 것 중의 <b>${n}</b>`),fr(n,d),[fr(d,n),fr(1,d),fr(n,d+n)],'나눈 수는 아래, 고른 수는 위에 써요.',`나눈 수 ${d}${jj(d,'은','는')} 분모, 고른 수 ${n}${jj(n,'은','는')} 분자! ${fr(n,d)}`);},
  u1(D){const d=ri(4,D?12:8),n=ri(2,d-1),q=ri(0,1);return q?mkO(TYP[2],big(`${fr(n,d)}`)+wn(`${fr(1,d)}이 몇 개일까요?`),n+'개',[d+'개',n+1+'개',(d-n===n?n+2:d-n)+'개'],'분자를 봐요.',`${fr(1,d)}이 <b>${n}개</b>면 ${fr(n,d)}`):mkO(TYP[2],wn(`${fr(1,d)}이 <b>${n}개</b>면 얼마일까요?`),fr(n,d),[fr(1,n),fr(d,n),fr(n,d+n)],'같은 조각이 모인 수가 분자예요.',`${fr(1,d)}이 ${n}개 모이면 ${fr(n,d)}`);},
  u2(D){const L=shufA([2,3,4,5,6,7,8,9,10]).slice(0,3),mx=ri(0,1),A=mx?Math.min(...L):Math.max(...L);return mkO(TYP[3],wn(`가장 <b>${mx?'큰':'작은'}</b> 분수는?`)+(D?'':`<div class="tri3">${L.map(d=>`<div>${pieS(d,1)}</div>`).join('')}</div>`),fr(1,A),[],'많이 나눌수록 한 조각은 작아져요.',`분자가 1이면 분모가 <b>${mx?'작을수록 커요':'클수록 작아요'}</b>. ${fr(1,A)}`,L.map(d=>fr(1,d)));},
  c1(D){const d=ri(5,D?12:8);let a=ri(1,d-1),b;do b=ri(1,d-1);while(b===a);const A=a>b?'>':'<';return mkO(TYP[3],big(`${fr(a,d)} ○ ${fr(b,d)}`),A,[],'분모가 같으면 분자를 비교해요.',`${fr(1,d)}이 ${a}개와 ${b}개! ${fr(a,d)} ${A} ${fr(b,d)}`,['>','=','<']);},
  d1(D){const k=D===0?ri(0,1):ri(0,3);if(k===0){const n=ri(1,9);return mkO(TYP[4],big(`${fr(n,10)} = □`),d1(n),[n+'.0',`0.0${n}`,`1.${n}`],`${fr(1,10)} = 0.1이에요.`,`0.1이 ${n}개! ${fr(n,10)} = <b>${d1(n)}</b>`);}if(k===1){const n=ri(2,D?69:9);if(n%10===0)return QG.d1(D);return mkO(TYP[4],wn(`0.1이 <b>${n}개</b>면 얼마일까요?`),d1(n),[n+'.0',d1(n+10),n>10?`${n%10}.${Math.floor(n/10)}`:`${n}.1`],'0.1이 10개면 1이에요.',n>10?`0.1이 ${n-n%10}개면 ${Math.floor(n/10)}! 남은 ${n%10}개까지 <b>${d1(n)}</b>`:`0.1이 ${n}개면 <b>${d1(n)}</b>`);}const c=ri(1,9),m=ri(1,9),n=c*10+m;return mkO(TYP[4],big(`${c} cm ${m} mm = □ cm`),d1(n)+' cm',[c===m?d1(n+10)+' cm':`${m}.${c} cm`,n+' cm',d1(n+1>99?n-1:n+1)+' cm'],'1 mm = 0.1 cm예요.',`${m} mm는 ${d1(m)} cm! 모두 <b>${d1(n)} cm</b>`);},
  d2(D){const mx=D?2:1,p=ri(1,mx*10-1);if(p%10===0)return QG.d2(D);return mkO(TYP[4],numS(mx,p)+wn('빨간 화살표가 가리키는 소수는?'),d1(p),[d1(p+1),d1(Math.max(1,p-1)===p?p+2:Math.max(1,p-1)),d1(p+10)],'작은 눈금 한 칸이 0.1이에요.',`0에서 0.1씩 <b>${p}칸</b>! ${d1(p)}`);},
  cd(D){const a=D?ri(11,59):ri(1,9);let b;do b=D===2?Math.floor(a/10)*10+ri(1,9):D?ri(11,59):ri(1,9);while(b===a||b%10===0);if(a%10===0)return QG.cd(D);const A=a>b?'>':'<';return mkO(TYP[5],big(`${d1(a)} ○ ${d1(b)}`),A,[],'왼쪽 수부터 비교하고, 같으면 다음 수를 봐요.',`0.1이 ${a}개와 ${b}개! <b>${d1(a)} ${A} ${d1(b)}</b>`,['>','=','<']);}};
const QALL=['eq','f1','f2','u1','u2','c1','d1','d2','cd'];
const DIFF=[{n:'쉬움',d:'조각이 큰 분수와 1보다 작은 소수'},{n:'보통',d:'조각이 많은 분수, 1보다 큰 소수'},{n:'어려움',d:'크기 비교까지 한 번에'}];
const SCN5={eq:'보름달을 똑같이 네 조각으로 나누는 장면',un:'이분의 일, 삼분의 일, 사분의 일 달 조각의 크기를 견주는 장면',tn:'긴 떡을 열 조각으로 나누어 영점일을 알아보는 장면'};
