/* ================= 나눗셈 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)];
const TYP=['똑같이 나누기','몇 개씩 묶기','곱셈과 나눗셈의 관계','곱셈식으로 몫 구하기','곱셈구구로 몫 구하기','이야기 문제'];
/* [나누어지는 수, 나누는 수, 몫] */
const dvQ=D=>{const b=D===0?ri(2,5):D===1?ri(2,9):ri(6,9),q=D===0?ri(2,6):D===1?ri(2,9):ri(4,9);return [b*q,b,q];};
const o3n=(A,L=[])=>{const s=[A];L.concat(shufA([A+1,A-1,A+2,A-2])).forEach(x=>{if(s.length<3&&x>0&&!s.includes(x))s.push(x);});return shufA(s);};
const mkN=(type,text,A,L,hint,why,u='')=>{const o=o3n(A,L);return {type,text,opts:o.map(x=>x+u),ans:o.indexOf(A),hint,why:()=>why};};
const mkO=(type,text,A,L,hint,why)=>{const o=shufA([A,...L]);return {type,text,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const jj=(n,a,b)=>jo(n,a,b).slice(String(n).length);
const wn=w=>`<span class="wq">${w}</span>`;
/* 떡 그림 */
const CKS=['#ffa6c4','#fff6e4','#a8e08a','#ffd76a','#c8a8f0'],ckS=(x,y,c,r=11)=>`<g><ellipse cx="${x+1.5}" cy="${y+3}" rx="${r}" ry="${r*.82}" fill="#1b1d40" opacity=".18"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.82}" fill="${CKS[c%5]}" stroke="#1b1d40" stroke-width="2.600"/><ellipse cx="${x-r*.3}" cy="${y-r*.3}" rx="${r*.26}" ry="${r*.18}" fill="#fff"/></g>`;
const svgT=(w,h,s,x='')=>`<svg class="gs3" viewBox="0 0 ${w} ${h}" ${x}><rect x="2" y="2" width="${w-4}" height="${h-4}" rx="16" fill="#fffaf0" stroke="#ecdcb8" stroke-width="3"/>${s}</svg>`;
/* 낱개로 늘어놓기 */
const rowT=(n,o={})=>{const w=Math.min(o.w||9,n),R=Math.ceil(n/w),s='';let r='';for(let i=0;i<n;i++){const y=Math.floor(i/w),m=Math.min(w,n-y*w);r+=ckS(150+(i%w-(m-1)/2)*29,(o.y||22)+y*27,o.c??0);}return [r,R*27+(o.y||22)-4];};
/* 접시 k개에 담긴 떡 L[i]개 */
const dishS=(L,o={})=>{const k=L.length,w=k>6?5:k>3?Math.ceil(k/2):k,cw=296/w,R=Math.ceil(k/w),y0=o.y||0,rh=o.rh||74;let s='';L.forEach((n,i)=>{const row=Math.floor(i/w),m=Math.min(w,k-row*w),cx=150+(i%w-(m-1)/2)*cw,cy=y0+row*rh+54,rr=Math.min(cw*.46,46);s+=`<g data-v="${i}" style="cursor:pointer"><rect x="${cx-cw/2+2}" y="${cy-46}" width="${cw-4}" height="${rh-4}" fill="transparent"/><ellipse cx="${cx+2}" cy="${cy+4}" rx="${rr}" ry="${rr*.36}" fill="#1b1d40" opacity=".16"/><ellipse cx="${cx}" cy="${cy}" rx="${rr}" ry="${rr*.36}" fill="#fff" stroke="#1b1d40" stroke-width="3"/><ellipse cx="${cx}" cy="${cy-1}" rx="${rr*.72}" ry="${rr*.23}" fill="#d8ecff"/>`;const c=Math.min(3,Math.floor(rr*2/21));for(let j=0;j<n;j++){const q=Math.floor(j/c),mm=Math.min(c,n-q*c);s+=ckS(cx+(j%c-(mm-1)/2)*20,cy-5-q*13,i,9.5);}s+='</g>';});return [s,y0+R*rh+2];};
const picD=(n,k)=>{const [a,h]=rowT(n),[b,H]=dishS(Array(k).fill(0),{y:h-14,rh:62});return svgT(300,H+18,a+b);},picG=(n)=>{const [a,h]=rowT(n);return svgT(300,h+8,a);};
const pro=(a,b)=>`${a} × ${b} = ${a*b}`,dv=(n,b,q)=>`${n} ÷ ${b} = ${q}`;
const QG={
  ds(D){const b=ri(2,D?6:4),q=ri(2,D?6:5),n=b*q;if(n>27)return QG.ds(D);return mkN(TYP[0],picD(n,b)+wn(`떡 <b>${n}개</b>를 접시 <b>${b}개</b>에 똑같이 나누면 한 접시에 몇 개일까요?`),q,[b,n-b],'한 접시에 하나씩 돌아가며 담아 봐요.',`${dv(n,b,'<b>'+q+'</b>')}. 한 접시에 <b>${q}개</b>씩!`,'개');},
  dg(D){const b=ri(2,D?6:4),q=ri(2,D?6:5),n=b*q;if(n>27)return QG.dg(D);return mkN(TYP[1],picG(n)+wn(`떡 <b>${n}개</b>를 <b>${b}개씩</b> 묶으면 몇 묶음일까요?`),q,[b,n-b],`${b}개씩 덜어 내며 세어 봐요.`,`${n}에서 ${b}씩 <b>${q}번</b> 빼면 0! ${dv(n,b,q)}`,'묶음');},
  nm(D){const [n,b,q]=dvQ(Math.min(1,D)),k=ri(0,2);return k===2?mkO(TYP[0],wn(`떡 ${n}개를 ${b}명이 똑같이 나누면 한 명이 ${q}개예요. 알맞은 식은?`),dv(n,b,q),[`${n} − ${b} = ${n-b}`,pro(n,b)],'똑같이 나눌 때 쓰는 기호는 <b>÷</b>!',`${n} 나누기 ${b}는 ${q}. <b>${dv(n,b,q)}</b>`):mkN(TYP[0],`<span class="bigx">${dv(n,b,q)}</span>`+wn(k?'이 식에서 <b>몫</b>은 어느 수일까요?':'이 식에서 <b>나누는 수</b>는 어느 수일까요?'),k?q:b,b===q?[n]:[n,k?b:q],'÷ 뒤의 수가 나누는 수, = 뒤의 수가 몫이에요.',k?`= 뒤의 수 <b>${q}</b>${jj(q,'이','가')} 몫이에요.`:`÷ 뒤의 수 <b>${b}</b>${jj(b,'이','가')} 나누는 수예요.`);},
  rl(D){let [n,b,q]=dvQ(D);if(b===q)q=q>2?q-1:q+1,n=b*q;const k=ri(0,1);return k?mkO(TYP[2],`<span class="bigx">${pro(b,q)}</span>`+wn('나눗셈식으로 바르게 바꾼 것은?'),pkN([dv(n,b,q),dv(n,q,b)]),[`${b} ÷ ${n} = ${q}`,`${n} − ${b} = ${n-b}`],'곱한 값을 나누면 다른 한 수가 나와요.',`곱셈식 ${pro(b,q)}에서 나눗셈식 <b>${dv(n,b,q)}</b>, <b>${dv(n,q,b)}</b>${jj(b,'을','를')} 만들 수 있어요.`):mkO(TYP[2],`<span class="bigx">${dv(n,b,q)}</span>`+wn('곱셈식으로 바르게 바꾼 것은?'),pro(b,q),[pro(n,b),`${b} + ${q} = ${b+q}`],'나누는 수와 몫을 곱하면?',`나누는 수와 몫을 곱하면 처음 수! <b>${pro(b,q)}</b>`);},
  ml(D){const [n,b,q]=dvQ(D);return mkO(TYP[3],`<span class="bigx">${n} ÷ ${b} = □</span>`+wn('몫을 구할 때 필요한 곱셈식은?'),pro(b,q),[pro(b,q>2?q-1:q+1),pro(b,q+2)],`${b} 곱하기 몇이 ${n}일까요?`,`${b} × <b>${q}</b> = ${n}이니 몫은 <b>${q}</b>`);},
  qt(D){const [n,b,q]=dvQ(D);return mkN(TYP[4],`<span class="bigx">${n} ÷ ${b}</span>`,q,[n%10===b?q+2:b===q?q+1:b],`<b>${b}단 곱셈구구</b>에서 ${n}${jj(n,'을','를')} 찾아요.`,`${b} × ${q} = ${n}. 몫은 <b>${q}</b>`);},
  bl(D){const [n,b,q]=dvQ(D);return mkN(TYP[3],`<span class="bigx">${n} ÷ □ = ${q}</span>`+wn('□에 알맞은 수는?'),b,[q===b?b+2:q],`□ × ${q} = ${n}`,`${b} × ${q} = ${n}이니 □는 <b>${b}</b>`);},
  st(D){const [n,b,q]=dvQ(D),T=[[`떡 <b>${n}개</b>를 도깨비 <b>${b}명</b>이 똑같이 나누어 먹으면 한 명이 몇 개씩 먹을까요?`,'개'],[`송편 <b>${n}개</b>를 한 봉지에 <b>${b}개씩</b> 담으면 몇 봉지가 될까요?`,'봉지'],[`쌀자루 <b>${n}개</b>를 수레 <b>${b}대</b>에 똑같이 실으면 한 대에 몇 개일까요?`,'개'],[`도깨비 <b>${n}명</b>이 <b>${b}명씩</b> 줄을 서면 몇 줄이 될까요?`,'줄']],[t,u]=pkN(T);return mkN(TYP[5],wn(t),q,[b===q?q+2:b,n-b],'똑같이 나누면 <b>나눗셈</b>! 곱셈구구를 떠올려요.',`${dv(n,b,'<b>'+q+'</b>')}`,u);}};
const QALL=['ds','dg','nm','rl','ml','qt','bl','st','qt'];
const DIFF=[{n:'쉬움',d:'2단부터 5단까지'},{n:'보통',d:'2단부터 9단까지'},{n:'어려움',d:'6단부터 9단까지'}];
const SCN5={share:'떡을 접시에 하나씩 돌아가며 똑같이 담는 장면'};
