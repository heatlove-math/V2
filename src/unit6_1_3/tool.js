/* ================= 개념 도구함: 세로셈 · 소수점 옮기기 ================= */
const Tool=(()=>{let S={mode:'vd',a:74,k:1,n:4,s:9,q:132,m:3,p:1};
  /*CELEBRATE*/
  const st=(k,v,t)=>`<div class="stp"><small>${t}</small><div><span><button data-k="${k}" data-d="1" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="-1" aria-label="줄이기">▼</button></span></div></div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const el=$('tInfo');
    if(S.mode==='vd'){const L=steps(S.a,S.k,S.n);S.s=Math.min(S.s,L.length);const fin=S.s>=L.length;el.innerHTML=`<div class="tcard">${vdV(S.a,S.k,S.n,S.s,!fin)}</div><div class="ctl stps">${st('a',dc(S.a,S.k),'나누어지는 수')}${st('n',S.n,'나누는 수')}${st('s',S.s+'/'+L.length,'풀이 단계')}</div><p>${fin?`${dc(S.a,S.k)} ÷ ${S.n} = <b>${+(S.a/Math.pow(10,S.k)/S.n).toFixed(5)}</b>`:`다음은 <b>${L[S.s].x} ÷ ${S.n}</b>`}</p>`;}
    else el.innerHTML=`<div class="tcard"><div class="qtl">${S.q*S.m} ÷ ${S.m} = ${S.q}</div><div class="bigx" style="margin-top:10px">${dn(S.q*S.m,S.p)} ÷ ${S.m} = <b style="color:#d9264a!important">${dn(S.q,S.p)}</b></div></div><div class="ctl stps">${st('q',S.q,'몫')}${st('m',S.m,'나누는 수')}${st('p',S.p,'소수점 옮긴 칸')}</div><p>나누어지는 수와 몫의 소수점이 <b>똑같이</b> 움직여요.</p>`;}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]')){const k=b.dataset.k,R={a:[10,99],n:[2,8],s:[0,9],q:[101,240],m:[2,4],p:[0,2]}[k],o=S[k];S[k]=Math.max(R[0],Math.min(R[1],S[k]+ +b.dataset.d));if(k==='a'||k==='n'){let z=0;while([3,6,7,9].includes(S.n)&&S.a%S.n&&z++<9)S.a+=k==='a'?+b.dataset.d||1:1;S.s=9;}}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
