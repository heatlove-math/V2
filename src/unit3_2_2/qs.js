/* ================= 나눗셈 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],jj=(n,a,b)=>jo(n,a,b).slice(String(n).length);
const TYP=['몇십 나누기','두 자리 나누기','나머지가 있는 나눗셈','계산 확인하기','세 자리 나누기','이야기 문제'];
const o3s=(A,L)=>{const s=[A];L.forEach(x=>{if(s.length<3&&!s.includes(x))s.push(x);});return shufA(s);};
const mkO=(type,text,A,L,hint,why,keep)=>{const o=keep||o3s(A,shufA(L));return {type,text,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const wn=w=>`<span class="wq">${w}</span>`,big=w=>`<span class="bigx">${w}</span>`;
const QR=(q,r)=>r?`몫 ${q}, 나머지 ${r}`:`몫 ${q}`,qr2=(q,r)=>`${q}…${r}`;
/* kd: 0 몇십÷몇(내림 없음) 1 몇십몇÷몇(내림 없음) 2 몇십÷몇(내림 있음) 3 몇십몇÷몇(내림 있음) → [나누어지는 수, 나누는 수, 몫] */
const mkD=kd=>{for(let g=0;g<4000;g++){const b=ri(2,kd<2?4:7),q=ri(10,kd<2?44:38),a=b*q;if(a>99)continue;const t=Math.floor(a/10),o=a%10;if(kd===0&&o===0&&t%b===0)return [a,b,q];if(kd===1&&o&&t%b===0&&o%b===0)return [a,b,q];if(kd===2&&o===0&&t%b)return [a,b,q];if(kd===3&&o&&t%b)return [a,b,q];}return [52,4,13];};
/* 나머지가 있는 것: D0 은 구구단, 그 위는 두 자리 몫 */
const mkR=D=>{for(let g=0;g<4000;g++){const b=ri(3,D===0?6:8),q=D===0?ri(3,9):ri(11,D===1?24:32),r=ri(1,b-1),a=b*q+r;if(a<100&&a>9)return [a,b,q,r];}return [19,5,3,4];};
const mk3d=(D,rm)=>{for(let g=0;g<4000;g++){const b=ri(2,D===0?4:D===1?6:9),q=D===0?ri(100,333):ri(24,D===1?160:320),r=rm?ri(1,b-1):0,a=b*q+r;if(a<100||a>(D===0?899:999))continue;if(D===0&&!rm&&![...String(a)].every(c=>+c%b===0))continue;return [a,b,q,r];}return [482,2,241,0];};
/* 세로 나눗셈 그림 */
const divS=(a,b,q='□')=>`<div class="dv3"><span class="q">${q}</span><span class="l">${b}</span><span class="r">${a}</span></div>`;
const ST=[['조개 {a}개를 바구니 {b}개에 똑같이 나눠 담으면 한 바구니에 몇 개씩일까요?','개'],['해녀 {b}명이 전복 {a}개를 똑같이 나눠 가지면 한 명이 몇 개씩일까요?','개'],['물고기 {a}마리를 어항 {b}개에 똑같이 나눠 넣으면 한 어항에 몇 마리일까요?','마리']];
const SR=[['조개 {a}개를 한 봉지에 {b}개씩 담으면 몇 봉지가 되고 몇 개가 남을까요?','봉지'],['미역 {a}장을 한 묶음에 {b}장씩 묶으면 몇 묶음이 되고 몇 장이 남을까요?','묶음']];
const QG={
  t1(D){const [a,b,q]=mkD(D===0?0:pkN([0,2])),bad=[q+10,q-5>0?q-5:q+5,q/10%1?q+1:q/10];return mkO(TYP[0],big(`${a} ÷ ${b}`),q,bad,'10개 묶음으로 생각해요.',`${b} × ${q} = ${a}이니까 <b>${q}</b>`);},
  t2(D){const [a,b,q]=mkD(D===0?1:3);return mkO(TYP[1],divS(a,b),q,[q+10,q-10>0?q-10:q+2,q+1,q-1],'십의 자리부터 나눠요.',`${Math.floor(a/10)*10}${jj(Math.floor(a/10)*10,'을','를')} 먼저 나누고 나머지를 나눠요. ${b} × ${q} = ${a}, 답은 <b>${q}</b>`);},
  t3(D){const [a,b,q,r]=mkR(D),A=QR(q,r);return mkO(TYP[2],big(`${a} ÷ ${b}`),A,[QR(q-1,r+b),QR(q,r===1?b>2?2:0:r-1),QR(q+1,r),QR(q,b)],`나머지는 ${b}보다 작아야 해요.`,`${b} × ${q} = ${b*q}, ${a} − ${b*q} = ${r}! <b>${A}</b>`);},
  t4(D){const [a,b,q,r]=mkR(D),A=`${b} × ${q} + ${r}`;if(ri(0,1))return mkO(TYP[3],wn(`<b>${a} ÷ ${b} = ${q}…${r}</b><br>맞는지 확인하는 식은?`),A,[`${b} × ${r} + ${q}`,`${q} × ${r} + ${b}`,`${b} + ${q} + ${r}`],'나누는 수와 몫을 곱해요.',`${b} × ${q} = ${b*q}, ${b*q} + ${r} = <b>${a}</b>`);return mkO(TYP[3],wn(`어떤 수를 ${b}${jj(b,'으로','로')} 나누었더니 <b>${QR(q,r)}</b>! 어떤 수는?`),a,[a-r,a+r,a+b,a-1].filter(z=>z!==a),'나누는 수 × 몫 + 나머지!',`${b} × ${q} + ${r} = <b>${a}</b>`);},
  t5(D){const rm=D>0&&ri(0,1),[a,b,q,r]=mk3d(D,rm),A=rm?QR(q,r):q;return mkO(TYP[4],divS(a,b),A,rm?[QR(q+1,r),QR(q-10,r),QR(q,r>1?r-1:r+1)]:[q+10,q-10,q+1,q+100],'백의 자리부터 차례로 나눠요.',`${b} × ${q}${r?` + ${r}`:''} = ${a}! <b>${A}</b>`);},
  st(D){if(ri(0,1)){const [a,b,q]=mkD(D===0?1:3),[t,u]=pkN(ST);return mkO(TYP[5],wn(t.replace('{a}',`<b>${a}</b>`).replace('{b}',`<b>${b}</b>`)),q+u,[q+10+u,q+1+u,(q>12?q-2:q+3)+u],'똑같이 나누면 나눗셈!',`${a} ÷ ${b} = <b>${q}</b>`);}const [a,b,q,r]=mkR(D),[t,u]=pkN(SR),f=(x,y)=>`${x}${u}, ${y}남음`;const A=`${q}${u}, ${r}개 남음`.replace('개 남음',t.includes('장이')?'장 남음':'개 남음'),g=(x,y)=>`${x}${u}, ${y}${t.includes('장이')?'장':'개'} 남음`;return mkO(TYP[5],wn(t.replace('{a}',`<b>${a}</b>`).replace('{b}',`<b>${b}</b>`)),A,[g(q-1,r+b),g(q+1,r),g(r,q)],'나누는 수보다 적게 남아야 해요.',`${a} ÷ ${b} = ${q}…${r}`);}};
const QALL=['t1','t2','t3','t3','t4','t5','st'];
const DIFF=[{n:'쉬움',d:'내림이 없는 나눗셈, 구구단 나머지'},{n:'보통',d:'내림이 있는 나눗셈'},{n:'어려움',d:'큰 수와 나머지까지'}];
const SCN5={dis:'조개 묶음 다섯 개와 낱개 두 개를 바구니 네 개에 나누는 장면',rem:'조개 열네 개를 네 개씩 묶고 두 개가 남는 장면',chk:'네 개씩 세 묶음과 두 개를 더해 열네 개를 확인하는 장면'};
