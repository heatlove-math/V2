/* ================= 개념 도구함: 띠·원그래프 만들기 · 그림그래프 ================= */
const Tool=(()=>{let S={mode:'gr',ty:'pie',p:[40,30,20,10],a:2,b:3};
  /*CELEBRATE*/
  const st=(k,v,t,c)=>`<div class="stp"><small ${c?`style="color:${c}!important"`:''}>${t}</small><div><span><button data-k="${k}" data-d="1" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="-1" aria-label="줄이기">▼</button></span></div></div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const el=$('tInfo'),N=['떡볶이','과일','빵','기타'];
    if(S.mode==='gr')el.innerHTML=`<div class="tcard">${gIm(S.ty,{t:'좋아하는 간식',L:N.map((n,i)=>[n,S.p[i]]).filter(x=>x[1])})}</div><div class="ty5"><button data-t="pie" aria-pressed="${S.ty==='pie'}">원그래프</button><button data-t="band" aria-pressed="${S.ty==='band'}">띠그래프</button></div><div class="ctl stps">${[0,1,2].map(i=>st('p'+i,S.p[i],N[i],GC[i])).join('')}</div><p>${S.p.join(' + ')} = <b>100%</b></p>`;
    else el.innerHTML=`<div class="tcard"><div class="pk5">${bxS(S.a,S.b,36)}</div></div><div class="ctl stps">${st('a',S.a,'큰 상자 (1000)')}${st('b',S.b,'작은 상자 (100)')}</div><p>${nf(S.a*1000)} + ${nf(S.b*100)} = <b>${nf(S.a*1000+S.b*100)}</b></p>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-t]'))S.ty=b.dataset.t;else if(b=g('[data-k]')){const k=b.dataset.k,d=+b.dataset.d;if(k[0]==='p'){const i=+k[1],v=S.p[i]+d*5,r=S.p[3]-d*5;if(v>=5&&r>=0){S.p[i]=v;S.p[3]=r;}}else S[k]=Math.max(0,Math.min(9,S[k]+d));}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
