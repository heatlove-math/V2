/* ================= 개념 도구함: 그림그래프 만들기 ================= */
const Tool=(()=>{let S={mode:'t',a:23,b:31,c:14};
  /*CELEBRATE*/
  const st=(k,d,t)=>`<button data-k="${k}" data-d="${d}" aria-label="${t}">${t}</button>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const m=S.mode==='h'?10:1,th=THM[S.mode==='h'?1:0],u=[10*m,m],K=['a','b','c'],R=K.map((k,i)=>[th.n[i],S[k]*m]),mx=R.slice().sort((x,y)=>y[1]-x[1]);$('tInfo').innerHTML=`<div class="tcard" style="text-align:center"><div class="qtl">${th.t}</div>${pgS(R,th,u,{rh:40})}${tbS(R,th,R.reduce((s,r)=>s+r[1],0))}<p class="ctx">가장 많은 것은 <b>${mx[0][1]===mx[1][1]?'둘이 같아요':mx[0][0]}</b></p></div><div class="ctl gm3">${K.map((k,i)=>`<div class="gmr"><b>${th.n[i]}</b>${st(k,-10,'−'+u[0])}${st(k,-1,'−'+u[1])}${st(k,1,'+'+u[1])}${st(k,10,'+'+u[0])}</div>`).join('')}</div>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]')){const k=b.dataset.k;S[k]=Math.max(0,Math.min(49,S[k]+ +b.dataset.d));}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.a!=null&&s.c!=null)S=Object.assign(S,s);}};})();
