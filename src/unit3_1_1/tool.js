/* ================= 개념 도구함: 엽전 모으기 · 엽전 쓰기 ================= */
const Tool=(()=>{let S={mode:'ad',a:256,b:178};
  /*CELEBRATE*/
  const st=(k,i,v)=>`<span><button data-k="${k}" data-d="${10**i}" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="${-(10**i)}" aria-label="줄이기">▼</button></span>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const ad=S.mode==='ad';if(!ad&&S.a<S.b)[S.a,S.b]=[S.b,S.a];const {a,b}=S,R=ad?a+b:a-b,r=[],c={};let cy=0;for(let k=0;k<3;k++){if(ad){const s=dg(a,k)+dg(b,k)+cy;r[k]=s%10;cy=s>9?1:0;if(cy)c[k+1]='1';}else{const v=dg(a,k)-cy;r[k]=(v-dg(b,k)+10)%10;cy=v<dg(b,k)?1:0;if(cy&&k<2){c['x'+(k+1)]=1;c[k+1]=(dg(a,k+1)-1+10)%10;}}}if(ad&&R>999)r[3]=1;
    $('tInfo').innerHTML=`<div class="tcard two3"><div>${colH(a,b,ad?'+':'−',r,c)}</div><div>${wonS(Math.min(R,999),{h:110})}<p class="ctx">${ad?'모으면':'쓰고 나면'} <b>${R}개</b>${R>999?' (궤짝 10개는 1000!)':''}</p></div></div><div class="ctl stps"><div class="stp"><small>${ad?'첫째 수':'가진 엽전'}</small><div>${[2,1,0].map(i=>st('a',i,dg(a,i))).join('')}</div></div><div class="stp"><small>${ad?'둘째 수':'쓴 엽전'}</small><div>${[2,1,0].map(i=>st('b',i,dg(b,i))).join('')}</div></div></div><p>${ad?`받아올림 <b>${carN(a,b)}번</b>`:`받아내림 <b>${borN(a,b)}번</b>`}</p>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]')){S[b.dataset.k]=Math.max(100,Math.min(999,S[b.dataset.k]+ +b.dataset.d));}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode&&s.a>99)S=Object.assign(S,s);}};})();
