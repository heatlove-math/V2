/* ================= 개념 도구함: 도형 살펴보기 · 전개도 ================= */
const Tool=(()=>{let S={mode:'so',k:'p',n:5,w:'꼭짓점'};
  /*CELEBRATE*/
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const {k,n,w}=S,so=S.mode==='so';
    $('tInfo').innerHTML=`<div class="tcard"><div class="qtl">${nm(k,n)}</div><div class="bx6">${so?solV(k,n,{w:220,h:210,mark:w==='꼭짓점'?'v':''}):netV(k,n)}</div></div><div class="ctl stps"><div class="kd6"><small>종류</small><button data-t="p" aria-pressed="${k==='p'}">각기둥</button><button data-t="y" aria-pressed="${k==='y'}">각뿔</button></div><div class="stp"><small>밑면의 변</small><div><span><button data-n="1" aria-label="키우기">▲</button><b>${n}</b><button data-n="-1" aria-label="줄이기">▼</button></span></div></div></div>${so?`<p>꼭짓점 ${rl('꼭짓점',k,n)}</p><p>모서리 ${rl('모서리',k,n)}</p><p>면 ${rl('면',k,n)}</p>`:`<p>밑면 <b>${k==='p'?2:1}개</b>, 옆면 ${k==='p'?'직사각형':'삼각형'} <b>${n}개</b></p>`}`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-t]'))S.k=b.dataset.t;else if(b=g('[data-n]'))S.n=Math.max(3,Math.min(8,S.n+ +b.dataset.n));else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
