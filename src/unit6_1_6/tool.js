/* ================= 개념 도구함: 부피 · 겉넓이 (끌어서 돌려 보기) ================= */
const Tool=(()=>{let S={mode:'vo',a:4,b:3,c:2};
  /*CELEBRATE*/
  const st=(k,v,t)=>`<div class="stp"><small>${t}</small><div><span><button data-k="${k}" data-d="1" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="-1" aria-label="줄이기">▼</button></span></div></div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const {a,b,c}=S,vo=S.mode==='vo';$('tInfo').innerHTML=`<div class="tcard"><div class="bw6">${boxV(a,b,c,{grid:vo,lb:vo?0:[a,b,c],w:270,h:210})}</div></div><div class="ctl stps">${st('a',a,'가로')}${st('b',b,'세로')}${st('c',c,'높이')}</div>${vo?`<p>${a} × ${b} × ${c} = <b>${a*b*c} cm³</b></p>`:`<p>(${a*b} + ${b*c} + ${a*c}) × 2 = <b>${(a*b+b*c+a*c)*2} cm²</b></p>`}`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]'))S[b.dataset.k]=Math.max(1,Math.min(9,S[b.dataset.k]+ +b.dataset.d));else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
