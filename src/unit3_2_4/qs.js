/* ================= 분수 문제 (3학년 2학기) ================= */
const pkN=a=>a[ri(0,a.length-1)],jj=(n,a,b)=>jo(n,a,b).slice(String(n).length);
const TYP=['분수로 나타내기','분수만큼은 얼마','진분수와 가분수','대분수','분수의 크기 비교'];
const fr=(a,b)=>`<span class="fr5"><i>${a}</i><i>${b}</i></span>`,mxf=(w,a,b)=>`<span class="mx5"><em>${w}</em>${fr(a,b)}</span>`;
const o3s=(A,L)=>{const s=[A];L.forEach(x=>{if(s.length<3&&!s.includes(x))s.push(x);});return shufA(s);};
const mkO=(type,text,A,L,hint,why,keep)=>{const o=keep||o3s(A,shufA(L));return {type,text,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const wn=w=>`<span class="wq">${w}</span>`,big=w=>`<span class="bigx">${w}</span>`;
/* 묶음 그림: d 묶음, 한 묶음에 k 개, on 묶음 색칠 */
const dotS=(d,k,on,o={})=>Pic.trays(d,k,on,o);
/* 띠: 전체 L, d 칸, on 칸 색칠 */
const tapS=(L,d,on,u='cm')=>`<svg class="br3" viewBox="0 0 300 84">${Pic.band(10,5,280,34,[...Array(d)].map((_,i)=>i/d),on,'#ff9ab8')}<path d="M10 50V64H290V50" fill="none" stroke="#5a5f8f" stroke-width="2.600" stroke-linejoin="round"/><rect x="110" y="50" width="80" height="28" rx="12" fill="#fffdf2" stroke="#e0bc78" stroke-width="2.400"/><text x="150" y="71" text-anchor="middle" font-family="Jua" font-size="20" fill="#d9264a">${L} ${u}</text></svg>`;
/* 시계: 12칸 가운데 on 칸 색칠, m 이면 분 눈금 */
const clkS=(on,m)=>Pic.clock({w:on,m,hands:[[0,52,6.5,Pic.K],[on/12,46,6.5,'#e0304a']]});
/* 원 조각: n/d 를 원 여러 개로 */
const pieS=(n,d,o={})=>Pic.pies(n,d,o);
const gI=['ㄱ','ㄴ','ㄷ'];
/* 전체 N 의 n/d */
const mkP=D=>{const d=D===0?ri(2,4):D===1?ri(3,5):ri(3,8),k=D===0?ri(2,4):D===1?ri(2,5):ri(2,5),n=D===0&&d===2?1:ri(D?2:1,d-1);return {d,k,n,N:d*k,a:k*n};};
const QG={
  a1(D){const d=ri(3,D?6:5),k=ri(2,D?5:3),n=ri(1,d-1);return mkO(TYP[0],dotS(d,k,n)+wn('색칠한 부분은 전체의 얼마일까요?'),fr(n,d),[d-n===n?fr(n+1,d):fr(d-n,d),fr(d,n),fr(n,d+1)],'묶음의 수를 세어 봐요.',`${d}묶음 중의 ${n}묶음! ${fr(n,d)}`);},
  a2(D){const p=mkP(Math.min(1,D));return mkO(TYP[0],wn(`<b>${p.N}</b>을 <b>${p.k}</b>씩 묶으면 <b>${p.a}</b>은 ${p.N}의 얼마일까요?`).replace(/(\d+)<\/b>을/,(m,x)=>`${x}</b>${jj(x,'을','를')}`).replace(/(\d+)<\/b>은/,(m,x)=>`${x}</b>${jj(x,'은','는')}`),fr(p.n,p.d),[fr(p.d-p.n===p.n?p.n+1:p.d-p.n,p.d),fr(p.n,p.k===p.d?p.d+2:p.k),fr(p.d,p.n)],'모두 몇 묶음인지부터!',`${p.k}씩 묶으면 ${p.d}묶음, ${p.a}${jj(p.a,'은','는')} ${p.n}묶음! ${fr(p.n,p.d)}`);},
  b1(D){const p=mkP(D);return mkO(TYP[1],(D===0?dotS(p.d,p.k,0,{no:1}):'')+wn(`<b>${p.N}개</b>의 ${fr(p.n,p.d)}${jj(p.n,'은','는')} 몇 개일까요?`),p.a+'개',[(p.n===1?p.N-p.k:p.k)+'개',(p.N-p.a===p.a?p.a+p.k:p.N-p.a)+'개',p.a+1+'개',p.a+2+'개'],`${p.d}묶음으로 똑같이 나눠요.`,`${p.N} ÷ ${p.d} = ${p.k}${p.n>1?`, ${p.k} × ${p.n} = <b>${p.a}개</b>`:`, <b>${p.a}개</b>`}`);},
  b2(D){const p=mkP(D),u=pkN(['cm','m']);return mkO(TYP[1],tapS(p.N,p.d,D===0?p.n:0,u)+wn(`<b>${p.N} ${u}</b>의 ${fr(p.n,p.d)}${jj(p.n,'은','는')} 몇 ${u}일까요?`),`${p.a} ${u}`,[`${p.n===1?p.N-p.k:p.k} ${u}`,`${p.a+p.k===p.N?p.a+1:p.a+p.k} ${u}`,`${p.a+2} ${u}`],'한 칸의 길이부터 구해요.',`한 칸은 ${p.N} ÷ ${p.d} = ${p.k} ${u}${p.n>1?`, ${p.n}칸이면 <b>${p.a} ${u}</b>`:'!'}`);},
  b3(D){const m=ri(0,1),d=pkN(D===0?[2,3,4]:[2,3,4,6]),n=D===0||d===2?1:ri(1,d-1),T=m?60:12,a=T/d*n,u=m?'분':'시간';return mkO(TYP[1],clkS(D===0?12/d*n:12/d,m)+wn(`<b>${m?'1시간':'12시간'}</b>의 ${fr(n,d)}${jj(n,'은','는')} 몇 ${u}일까요?`),a+u,[(T/d===a?T-a===a?a+(m?10:1):T-a:T/d)+u,(a+(m?5:1))+u,(m?d*10===a?a+15:d*10:d===a?a+2:d)+u],m?'1시간은 60분이에요.':'시계를 똑같이 나눠요.',`${T} ÷ ${d} = ${T/d}${n>1?`, ${T/d} × ${n} = <b>${a}${u}</b>`:`, <b>${a}${u}</b>`}`);},
  c1(D){const im=ri(0,1),d=ri(3,D?9:6),e=ri(3,D?9:6),P=()=>{const b=ri(3,D?9:6);return fr(ri(1,b-1),b);},I=()=>{const b=ri(3,D?9:6);return fr(D&&ri(0,2)===0?b:b+ri(1,b-1),b);},A=im?I():P(),L=[];let g=0;while(L.length<2&&g++<40){const x=im?P():I();if(!L.includes(x))L.push(x);}return mkO(TYP[2],wn(`<b>${im?'가분수':'진분수'}</b>는 어느 것일까요?`),A,L,im?'분자가 분모와 같거나 더 커요.':'분자가 분모보다 작아요.',`${A}${jj(+A.match(/<i>(\d+)/)[1],'은','는')} 분자가 분모${im?'와 같거나 분모보다 커요':'보다 작아요'}. <b>${im?'가분수':'진분수'}</b>!`.replace('은 분자','의 분자').replace('는 분자','의 분자').replace('의 분자가','에서 분자가'));},
  c2(D){const d=ri(3,D?9:6),k=ri(0,1);if(k){const w=D?ri(1,3):1;return mkO(TYP[2],wn(`자연수 <b>${w}</b>${jj(w,'과','와')} 크기가 같은 분수는?`),fr(d*w,d),[fr(1,d),fr(d*w+1,d),fr(d*w-1,d)],'분모만큼 모이면 1!',`${fr(1,d)}${jj(1,'이','가')} ${d*w}개 모이면 <b>${w}</b>!`);}const n=d+ri(1,d-1);return mkO(TYP[2],pieS(n,d)+wn('색칠한 부분을 가분수로 나타내면?'),fr(n,d),[fr(n,d*2),fr(d,n),fr(n+1,d)],`${fr(1,d)}이 몇 개인지 세요.`,`${fr(1,d)}이 ${n}개! ${fr(n,d)}`);},
  d1(D){const d=ri(2,D===0?5:9),w=ri(1,D===0?2:4),a=ri(1,d-1),n=w*d+a;return mkO(TYP[3],(D===0?pieS(n,d):'')+big(`${mxf(w,a,d)} = □`),fr(n,d),[fr(w+a===n?n+1:w+a,d),fr(n+1,d),fr(w*d,d)],`1은 ${fr(d,d)}이에요.`.replace(/이에요/,jj(d,'이에요','예요')),`${w}${jj(w,'은','는')} ${fr(w*d,d)}! ${a}개를 더해 ${fr(n,d)}`);},
  d2(D){const d=ri(2,D===0?5:9),w=ri(1,D===0?2:4),a=ri(1,d-1),n=w*d+a;return mkO(TYP[3],(D===0?pieS(n,d):'')+big(`${fr(n,d)} = □`),mxf(w,a,d),[mxf(w+1,a,d),a===w?mxf(w,a+1===d?a+2:a+1,d+1):a<9&&w<d?mxf(a,w,d):mxf(w,a,d+1),mxf(w,a===d-1?(a===1?d+1:a-1):a+1,a===d-1&&a===1?d+2:d)],`${d}개씩 모으면 1!`,`${n}에서 ${d}개씩 ${w}번 모으고 ${a}개 남아요! ${mxf(w,a,d)}`);},
  e1(D){const d=ri(3,D?9:6),k=D===0?ri(0,1):ri(0,2),F=(n,m)=>m?mxf(Math.floor(n/d),n%d,d):fr(n,d);let a,b,g=0;do{a=ri(d+1,d*(D?4:3)-1);b=k===2&&ri(0,4)===0?a:a+pkN([-3,-2,-1,1,2,3]);}while(g++<200&&(a%d===0||b%d===0||b<=d||(k!==2&&a===b)));if(a%d===0||b%d===0||b<=d)return QG.e1(D);const S=a>b?'>':a<b?'<':'=';const L=F(a,k===1||k===2),R=F(b,k===1);return mkO(TYP[4],big(`${L} ○ ${R}`),S,[],k===0?'분자를 비교해요.':k===1?'자연수부터 비교해요.':'둘 다 가분수로 바꿔 봐요.',k===2?`${L} = ${fr(a,d)}! ${fr(a,d)} <b>${S}</b> ${fr(b,d)}`:k===0?`분자 ${a}${jj(a,'과','와')} ${b}! <b>${S}</b>`:Math.floor(a/d)===Math.floor(b/d)?`자연수가 같으니 분자를 비교! <b>${S}</b>`:`자연수 ${Math.floor(a/d)}${jj(Math.floor(a/d),'과','와')} ${Math.floor(b/d)}! <b>${S}</b>`,['>','=','<']);}};
const QALL=['a1','a2','b1','b2','b3','c1','c2','d1','d2','e1'];
const DIFF=[{n:'쉬움',d:'작은 수의 분수만큼'},{n:'보통',d:'가분수와 대분수 바꾸기'},{n:'어려움',d:'큰 수와 크기 비교까지'}];
const SCN5={gr:'아기 물고기 열두 마리를 세 묶음으로 나누고 두 묶음에 불이 켜지는 장면',im:'산호 벽돌을 사분의 일씩 쌓아 한 층이 가득 차면 1이 되는 장면',cp:'가분수와 대분수를 산호 띠로 견주는 장면'};
