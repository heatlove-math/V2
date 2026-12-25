/* ================= 개념 도구함: 나누어 곱하기 · 세로셈 ================= */
const Tool=(()=>{let S={mode:'ar',a:24,b:3};
  /*CELEBRATE*/
  const st=(k,d,v)=>`<span><button data-k="${k}" data-d="${d}" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="${-d}" aria-label="줄이기">▼</button></span>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const {a,b}=S,o=a%10*b,c=Math.floor(o/10),s=dg(a,1)*b+c;$('tInfo').innerHTML=`<div class="tcard" style="text-align:center">${S.mode==='ar'?`<div class="qtl">${a} × ${b} = <b style="color:#d9264a">${a*b}</b></div>${areaS(a,b,{r:[1,1]})}<p class="ctx">${whyM(a,b)}</p>`:`${colM(a,b,[o%10,s%10,Math.floor(s/10)],{1:c||'',2:s>9?Math.floor(s/10):''})}<p class="ctx">${TYP[kdM(a,b)]}</p>`}</div><div class="ctl stps"><div class="stp"><small>곱해지는 수</small><div>${st('a',10,dg(a,1))}${st('a',1,dg(a,0))}</div></div><div class="stp"><small>곱하는 수</small><div>${st('b',1,b)}</div></div></div>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]')){const k=b.dataset.k;S[k]=Math.max(k==='a'?10:1,Math.min(k==='a'?99:9,S[k]+ +b.dataset.d));}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.a>9&&s.b)S=Object.assign(S,s);}};})();
