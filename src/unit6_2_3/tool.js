/* ================= 개념 도구함: 쌓아 보기 · 층별로 보기 ================= */
const Tool=(()=>{let S={mode:'bd',H:[[1,2,0],[3,1,1],[0,1,0]]};
  /*CELEBRATE*/
  const vw=(t,g)=>`<div class="vw1"><b>${t}</b>${grS(g,{u:19})}</div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const el=$('tInfo'),H=S.H,t=VW.tot(H);
    if(S.mode==='bd')el.innerHTML=`<div class="tcard"><div class="pr2">${stk(H,'tl',{u:26})}${grS(H.map(R=>R.map(h=>h||0)),{u:42,tap:1,num:1})}</div></div><div class="vws">${vw('위',VW.top(H))}${vw('앞',elev(VW.front(H)))}${vw('옆',elev(VW.side(H)))}</div><div class="nbt n2"><button data-r>새로 쌓기</button><button data-z>비우기</button></div><p>칸을 누르면 0, 1, 2, 3으로 바뀌어요. 모두 <b>${t}개</b></p>`;
    else el.innerHTML=`<div class="tcard">${stk(H,'tl',{u:28,lv:1})}</div><div class="vws">${[1,2,3].map(k=>`<div class="vw1"><b>${k}층 ${VW.lv(H,k).flat().filter(x=>x).length}개</b>${grS(VW.lv(H,k),{u:19,c:HCOL[k-1]})}</div>`).join('')}</div><div class="nbt n2"><button data-r>새로 쌓기</button><button data-u>위에서 보기</button></div><p>층마다 더하면 모두 <b>${t}개</b>. 끌어서 돌려 봐요!</p>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-g]')){const [r,c]=b.dataset.g.split(',').map(Number);S.H[r][c]=(S.H[r][c]+1)%4;}else if(g('[data-r]'))S.H=mkH(1);else if(g('[data-z]'))S.H=S.H.map(R=>R.map(()=>0));else if(g('[data-u]'))ANG.tl=ANG.tl&&ANG.tl[1]>1.4?[.62,.52]:[0,1.5];else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
