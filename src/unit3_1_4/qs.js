/* ================= (두 자리 수)×(한 자리 수) 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],dg=(n,k)=>Math.floor(n/10**k)%10,jj=(n,a,b)=>jo(n,a,b).slice(String(n).length);
const TYP=['몇십 곱하기 몇','올림이 없는 곱셈','십의 자리에서 올림','일의 자리에서 올림','올림이 두 번','이야기 문제'];
/* 올림 종류: 0 몇십, 1 없음, 2 십의 자리, 3 일의 자리, 4 두 번 */
const kdM=(a,b)=>{if(a%10===0)return 0;const o=a%10*b,c=Math.floor(o/10),t=Math.floor(a/10)*b+c;return o>9?(t>9?4:3):(t>9?2:1);};
const mkM=k=>{for(;;){const a=k===0?ri(1,9)*10:ri(11,98),b=ri(2,9);if((k===0?a%10===0&&(a>10||b>4):kdM(a,b)===k)&&a*b<1000)return [a,b];}};
const badM=(a,b)=>{const o=a%10*b,t=Math.floor(a/10)*b;return [t*10+o%10,o>9?t*100+o:a*b+10,a*b-10,a*b+b,a*b+100].filter(x=>x>0&&x!==a*b);};
const o3=(A,L)=>{const s=[A];L.forEach(x=>{if(s.length<3&&x>0&&x<1500&&!s.includes(x))s.push(x);});return shufA(s);};
const whyM=(a,b)=>{if(a%10===0)return `${a/10} × ${b} = ${a/10*b}, 0을 하나 붙이면 <b>${a*b}</b>`;const t=a-a%10,o=a%10;return `${t} × ${b} = ${t*b}, ${o} × ${b} = ${o*b}. 더하면 <b>${a*b}</b>`;};
const hintM=k=>['몇 × 몇을 구하고 <b>0을 하나</b> 붙여요.','십의 자리와 일의 자리를 <b>따로</b> 곱해요.','십의 자리 곱이 10이 넘으면 <b>백의 자리</b>로!','일의 자리에서 올린 수를 <b>십의 자리에 더해요</b>.','올린 수를 <b>잊지 말고</b> 더해요.'][k];
const qM=k=>{const [a,b]=mkM(k),A=a*b,L=k===0?[a/10*b,A+10,A*10>1500?A-10:A*10]:badM(a,b),o=o3(A,k===0?shufA(L):[L[0],...shufA(L.slice(1))]);return {type:TYP[k],a,b,A,text:`<span class="bigx">${a} × ${b}</span>`,opts:o.map(String),ans:o.indexOf(A),hint:hintM(k),why:()=>whyM(a,b)};};
const wn=w=>`<span class="wq">${w}</span>`;
const QG={m0:()=>qM(0),m1:()=>qM(1),m2:()=>qM(2),m3:()=>qM(3),m4:()=>qM(4),mm:D=>qM(D===0?ri(0,1):D===1?ri(2,3):ri(3,4)),
  pt(D){const [a,b]=mkM(D?ri(2,4):1),t=a-a%10,o=a%10,A=`${t} × ${b}와 ${o} × ${b}`.replace(/(\d+)와/,(z,n)=>jo(n,'과','와')),L=[`${t/10} × ${b}와 ${o} × ${b}`.replace(/(\d+)와/,(z,n)=>jo(n,'과','와')),`${t} × ${b}와 ${o} + ${b}`.replace(/(\d+)와/,(z,n)=>jo(n,'과','와'))],s=shufA([A,...L]);return {type:TYP[D?2:1],text:`<span class="bigx">${a} × ${b}</span>`+wn('둘로 나누어 곱하려면?'),opts:s,ans:s.indexOf(A),hint:`${a}${jj(a,'은','는')} ${t}${jj(t,'과','와')} ${o}!`,why:()=>whyM(a,b)};},
  st(D){const k=D===0?ri(0,1):D===1?ri(2,3):4,q=qM(k),T=[[`못을 한 상자에 <b>${q.a}개</b>씩 담았어요. <b>${q.b}상자</b>에는 모두 몇 개일까요?`,'개'],[`대장간에서 하루에 호미를 <b>${q.a}개</b> 만들어요. <b>${q.b}일</b> 동안 모두 몇 개를 만들까요?`,'개'],[`도깨비가 한 줄에 <b>${q.a}명</b>씩 <b>${q.b}줄</b>로 섰어요. 모두 몇 명일까요?`,'명']],[t,u]=pkN(T);return {...q,type:TYP[5],text:wn(t),opts:q.opts.map(x=>x+u)};}};
const QALL=['m0','m1','m2','m3','m4','mm','pt','st'];
const DIFF=[{n:'쉬움',d:'올림이 없거나 몇십'},{n:'보통',d:'올림이 한 번'},{n:'어려움',d:'올림이 두 번'}];
const SCN5={tens:'쇠막대 열 개 묶음을 두 번 놓아 몇십 곱하기 몇을 보는 장면',rows:'도깨비 분신이 줄을 맞추어 서서 십과 일을 따로 곱하는 장면'};
/* 세로셈 */
const colM=(a,b,r=[],c={},now=-1)=>{const N=a*b>99?3:2,ce=(t,k,x='')=>`<i class="${k===now?'on ':''}${x}">${t}</i>`,R=(f,x='')=>`<div class="cr ${x}">${[...Array(N)].map((_,i)=>f(N-1-i)).join('')}</div>`;return `<div class="colm">${R(k=>`<i>${c[k]??''}</i>`,'cc')}${R(k=>ce(k<2?dg(a,k):'',k))}<div class="cr"><em>×</em>${[...Array(N)].map((_,i)=>ce(N-1-i===0?b:'',N-1-i)).join('')}</div><hr>${R(k=>ce(r[k]??(k===now?'?':''),k,'rs'))}</div>`;};
/* 십 막대와 낱개로 그린 넓이 그림 */
const areaS=(a,b,o={})=>{const t=Math.floor(a/10),u=a%10,W=300,w10=u?Math.min(48,(W-40-u*11)/t):Math.min(54,(W-30)/t),rh=Math.min(26,150/b),H=b*rh+42,x0=(W-(t*w10+(u?14+u*11:0)))/2;let s='';for(let y=0;y<b;y++){for(let x=0;x<t;x++)s+=`<rect x="${x0+x*w10+1.5}" y="${30+y*rh+2}" width="${w10-3}" height="${rh-4}" rx="5" fill="${o.f===0?'#e8e0f4':'#ffb04a'}" stroke="#1b1d40" stroke-width="2.400"/><text x="${x0+x*w10+w10/2}" y="${30+y*rh+rh/2}" text-anchor="middle" dominant-baseline="central" font-family="Jua" font-size="${Math.min(15,rh*.6)}" fill="#1b1d40">10</text>`;for(let x=0;x<u;x++)s+=`<circle cx="${x0+t*w10+14+x*11+5}" cy="${30+y*rh+rh/2}" r="4.800" fill="${o.f===1?'#e8e0f4':'#5ac0ff'}" stroke="#1b1d40" stroke-width="2"/>`;}
  s+=`<text x="${x0+t*w10/2}" y="18" text-anchor="middle" font-family="Jua" font-size="17" fill="#c8602a">${t*10} × ${b}${o.r&&o.r[0]?` = ${t*10*b}`:''}</text>`+(u?`<text x="${Math.min(W-34,x0+t*w10+14+u*5.5)}" y="18" text-anchor="middle" font-family="Jua" font-size="17" fill="#2f7ad0">${u} × ${b}${o.r&&o.r[1]?` = ${u*b}`:''}</text>`:'');return `<svg class="gs3" viewBox="0 0 ${W} ${H}"><rect x="2" y="2" width="${W-4}" height="${H-4}" rx="16" fill="#fffaf0" stroke="#ecdcb8" stroke-width="3"/>${s}</svg>`;};
