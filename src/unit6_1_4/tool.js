/* ================= 개념 도구함: 비와 비율 · 백분율 벽 ================= */
const Tool=(()=>{let S={mode:'ra',a:3,b:5,n:35};
  /*CELEBRATE*/
  const st=(k,v,t)=>`<div class="stp"><small>${t}</small><div><span><button data-k="${k}" data-d="1" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="-1" aria-label="줄이기">▼</button></span></div></div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const el=$('tInfo');
    if(S.mode==='ra'){const r=S.a/S.b,R=(x,c)=>`<span class="dts6">${[...Array(x)].map(()=>`<i style="background:${c}"></i>`).join('')}</span>`;el.innerHTML=`<div class="tcard"><div class="bigx">${S.a} : ${S.b}</div>${R(S.a,'#ff4a62')}${R(S.b,'#ffa02e')}<p class="ctx">${S.b}에 대한 ${S.a}의 비</p></div><div class="ctl stps">${st('a',S.a,'비교하는 양')}${st('b',S.b,'기준량')}</div><p>비율 ${fr(S.a,S.b)} ${Number.isInteger(r*1000)?'=':'≈'} <b>${+r.toFixed(3)}</b> ${Number.isInteger(r*1000)?'=':'≈'} <b>${+(r*100).toFixed(1)}%</b></p>`;}
    else el.innerHTML=`<div class="tcard"><div class="pg6">${[...Array(100)].map((_,i)=>`<i class="${i<S.n?'on':''}"></i>`).join('')}</div></div><div class="ctl stps">${st('t',Math.floor(S.n/10)*10,'열 칸씩')}${st('n',S.n,'한 칸씩')}</div><p>${fr(S.n,100)} = <b>${+(S.n/100).toFixed(2)}</b> = <b>${S.n}%</b></p>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]')){const k=b.dataset.k,d=+b.dataset.d;if(k==='t')S.n=Math.max(0,Math.min(100,S.n+d*10));else{const R={a:[1,20],b:[1,20],n:[0,100]}[k];S[k]=Math.max(R[0],Math.min(R[1],S[k]+d));}}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
