/* ================= 개념 도구함: 똑같이 나누기 · 몇 개씩 묶기 ================= */
const Tool=(()=>{let S={mode:'sh',b:4,q:3};
  /*CELEBRATE*/
  const st=(k,n,v)=>`<div class="stp"><small>${n}</small><div><span><button data-k="${k}" data-d="1" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="-1" aria-label="줄이기">▼</button></span></div></div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const {b,q}=S,n=b*q,sh=S.mode==='sh',k=sh?b:q,e=sh?q:b,[a,H]=dishS(Array(k).fill(e),{rh:e>6?88:74});$('tInfo').innerHTML=`<div class="tcard" style="text-align:center"><div class="qtl">${n} ÷ ${b} = <b style="color:#d9264a">${q}</b></div>${svgT(300,H+6,a)}<p class="ctx">${sh?`${n}개를 접시 ${b}개에 똑같이 나누면 한 접시에 <b>${q}개</b>`:`${n}개를 ${b}개씩 묶으면 <b>${q}묶음</b>`}</p><p class="ctx">${b} × ${q} = ${n}</p></div><div class="ctl stps">${st('b',sh?'접시 수':'한 묶음',b)}${st('q',sh?'한 접시':'묶음 수',q)}</div>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]'))S[b.dataset.k]=Math.max(1,Math.min(9,S[b.dataset.k]+ +b.dataset.d));else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.b&&s.q)S=Object.assign(S,s);}};})();
