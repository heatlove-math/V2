/* ================= 곱셈 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],jj=(n,a,b)=>jo(n,a,b).slice(String(n).length);
const TYP=['세 자리 수 곱하기','몇십 곱하기','한 자리 × 두 자리','두 자리 × 두 자리','곱셈 어림하기','이야기 문제'];
const o3s=(A,L)=>{const s=[A];L.forEach(x=>{if(s.length<3&&!s.includes(x))s.push(x);});return shufA(s);};
const mkO=(type,text,A,L,hint,why,keep)=>{const o=keep||o3s(A,shufA(L));return {type,text,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const wn=w=>`<span class="wq">${w}</span>`,big=w=>`<span class="bigx">${w}</span>`;
/* 올림을 빠뜨린 곱 */
const noC=(a,m)=>{let r=0,k=1;while(a){r+=(a%10*m%10)*k;a=Math.floor(a/10);k*=10;}return r;};
const mk3=D=>{let a,m,g=0;for(;g++<900;){a=ri(112,D===0?333:D===1?499:899);m=ri(2,D===0?3:D===1?5:9);const d=[a%10,Math.floor(a/10)%10,Math.floor(a/100)],c=d.map(x=>x*m>9?1:0),n=c[0]+c[1]+c[2];if(!d[0]||a*m>(D===2?6000:1800))continue;if(D===0?n===0:D===1?n===1&&!c[2]:n>=2)break;}return [a,m];};
const mk2=D=>{let a,b,g=0;do{a=ri(12,D===0?24:D===1?39:68);b=ri(12,D===0?19:D===1?29:46);}while((a%10===0||b%10===0||a===b||D===0&&(a%10)*(b%10)>30)&&g++<99);return [a,b];};
const spl=(a,m)=>[Math.floor(a/100)*100,Math.floor(a%100/10)*10,a%10].filter(x=>x).map(x=>[x,m,x*m]);
const near=(a,u)=>Math.round(a/u)*u;
/* 세로셈 그림: rows 는 [글, 색?] */
const colS=(a,m,r='□')=>`<div class="vc3"><div>${a}</div><div><em>×</em>${m}</div><hr><div class="rs">${r}</div></div>`;
/* 넓이 그림: a×b 를 십과 일로 나눈 네모 */
const areaS=(a,b,o={})=>{const W=286,H=o.h||150,ta=Math.floor(a/10)*10,oa=a%10,tb=Math.floor(b/10)*10,ob=b%10,wx=oa&&ta?Math.max(.24,oa/a):0,hy=ob&&tb?Math.max(.27,ob/b):0,x1=30+(W-40)*(ta?1-wx:0),y1=24+(H-34)*(tb?1-hy:0),C=['#ffd86a','#ffb0c8','#8fdcf4','#b9f0a0'],R=[];[[tb,24,y1],[ob,y1,H-10]].forEach(([q,y,y2],j)=>{if(!q)return;[[ta,30,x1],[oa,x1,W-10]].forEach(([p,x,x2],i)=>{if(!p)return;const k=j*2+i,op=o.on?o.on.includes(k):true,w=x2-x,h=y2-y;R.push(`<rect data-i="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${Pic.f(op?C[k]:'#fff6e8',.5)}" stroke="${Pic.K}" stroke-width="2.600" style="cursor:pointer"/><text x="${x+w/2}" y="${y+h/2+1}" text-anchor="middle" dominant-baseline="central" font-family="Jua" font-size="${w<64?16:20}" fill="#1b1d40" pointer-events="none">${op&&!o.q?p*q:p+'×'+q}</text>`);});});const lb=(t,x,y)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Jua" font-size="17" fill="#d9264a">${t}</text>`;return `<svg class="ar3s" viewBox="0 0 ${W} ${H}" ${o.x||''}>${ta?lb(ta,(30+x1)/2,12):''}${oa?lb(oa,(x1+W-10)/2,12):''}${tb?lb(tb,15,(24+y1)/2):''}${ob?lb(ob,15,(y1+H-10)/2):''}${R.join('')}</svg>`;};
const ST=[['고래 한 마리가 상자를 {a}개씩 날라요. {b}마리는 모두 몇 개를 나를까요?'],['진주 목걸이 하나에 진주가 {a}개예요. 목걸이 {b}개에는 진주가 몇 개일까요?'],['물고기가 {a}마리씩 {b}줄로 헤엄쳐요. 모두 몇 마리일까요?'],['조개를 하루에 {a}개씩 {b}일 동안 주웠어요. 모두 몇 개일까요?']];
const QG={
  t1(D){const [a,m]=mk3(D),A=a*m;return mkO(TYP[0],colS(a,m),A,[noC(a,m)===A?A+100:noC(a,m),A+m*10>A?A+10*m:A+10,A-100>0?A-100:A+20],'일의 자리부터 곱해요.',`${spl(a,m).map(x=>`${x[0]}×${m}=${x[2]}`).join(', ')} 모두 더하면 <b>${A}</b>`);},
  t2(D){const q=D===0?ri(0,1):ri(0,2);let a,b;if(q===0){a=ri(2,9);b=ri(2,9)*10;}else if(q===1){a=ri(2,9)*10;b=ri(2,9)*10;}else{do a=ri(12,D===1?34:68);while(a%10===0);b=ri(2,9)*10;}const A=a*b,c=q===1?a/10*b/10:a*b/10;return mkO(TYP[1],big(`${a} × ${b}`),A,[A*10,A/10,A+b],'0을 빼고 먼저 곱해요.',`${q===1?a/10:a}×${b/10}=${c}에 0을 ${q===1?'두 개':'한 개'} 붙여 <b>${A}</b>`);},
  t3(D){const a=ri(D?4:2,D===2?9:7);let b;do b=ri(12,D===0?34:D===1?58:89);while(b%10===0);const A=a*b,t=Math.floor(b/10)*10,o=b%10;return mkO(TYP[2],big(`${a} × ${b}`),A,[a*t/10+a*o,a*t+o,A+a*(o>5?-1:1),A+10],`${b}${jj(b,'을','를')} ${t}${jj(t,'과','와')} ${o}${jj(o,'으로','로')} 나눠요.`,`${a}×${t}=${a*t}, ${a}×${o}=${a*o} 더하면 <b>${A}</b>`);},
  t4(D){const [a,b]=mk2(D),A=a*b,t=Math.floor(b/10)*10,o=b%10;return mkO(TYP[3],ri(0,1)?areaS(a,b,{q:1,h:140})+wn(`${a} × ${b}${jj(b,'은','는')} 얼마일까요?`):colS(a,b),A,[a*o+a*t/10,Math.floor(a/10)*10*t+(a%10)*o,A+a,A-10],`${a}×${o}${jj(o,'과','와')} ${a}×${t}${jj(t,'으로','로')} 나눠요.`,`${a}×${o}=${a*o}, ${a}×${t}=${a*t} 더하면 <b>${A}</b>`);},
  es(D){if(ri(0,1)||D===0){const h=ri(2,D?8:4)*100,a=h+pkN([-3,-2,-1,1,2,3]),m=ri(2,D?6:4),A=h*m;return mkO(TYP[4],wn(`<b>${a} × ${m}</b>${jj(m,'은','는')} 약 얼마일까요?`),A,[A+h,A-h>0?A-h:A+2*h,A*10],`${a}${jj(a,'과','와')} 가까운 몇백을 찾아요.`,`${a}${jj(a,'은','는')} 약 ${h}! ${h}×${m}=<b>${A}</b>`);}const p=ri(2,6)*10,q=ri(2,5)*10,a=p+pkN([-2,-1,1,2]),b=q+pkN([-1,1]),A=p*q;return mkO(TYP[4],wn(`<b>${a} × ${b}</b>${jj(b,'은','는')} 약 얼마일까요?`),A,[A+p*10,A-q*5>0?A-q*10>0?A-q*10:A+q*20:A+q*10,A/10],'가까운 몇십으로 바꿔요.',`약 ${p}×${q}=<b>${A}</b>`);},
  st(D){const [a,b]=D===0?mk3(0):ri(0,1)?mk3(1):mk2(1),A=a*b;return mkO(TYP[5],wn(pkN(ST)[0].replace('{a}',`<b>${a}</b>`).replace('{b}',`<b>${b}</b>`)),A+'',[a+b+'',A+(b>9?a:100)+'',A-10+''],'몇씩 몇 묶음인지 찾아요.',`${a} × ${b} = <b>${A}</b>`);}};
const QALL=['t1','t1','t2','t3','t4','es','st'];
const DIFF=[{n:'쉬움',d:'올림이 없는 곱셈'},{n:'보통',d:'올림이 한 번 있는 곱셈'},{n:'어려움',d:'올림이 여러 번 있는 곱셈'}];
const SCN5={tri:'이백삼십사개씩 세 줄을 백, 십, 일끼리 모으는 장면',ten:'네 줄에 십씩 세 묶음이 놓인 장면',are:'가로 십삼, 세로 십이로 늘어놓은 진주를 네 부분으로 나누는 장면'};
