/* ================= 개념 도구함: 배수 찾기판 · 약수 짝꿍 · 두 수 견주기 ================= */
const Tool=(()=>{let S={mode:'mt',a:4,b:6,n:24,x:24,y:36};
  /*CELEBRATE*/
  const st=(k,v,t)=>`<div class="stp"><small>${t}</small><div><span><button data-k="${k}" data-d="1" aria-label="키우기">▲</button><b>${v}</b><button data-k="${k}" data-d="-1" aria-label="줄이기">▼</button></span></div></div>`;
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const el=$('tInfo');
    if(S.mode==='mt'){const L=lcm(S.a,S.b);el.innerHTML=`<div class="tcard"><div class="mtb">${Array.from({length:60},(_,i)=>{const x=i+1,a=x%S.a===0,b=x%S.b===0;return `<i class="${a&&b?'ab':a?'a':b?'b':''}">${x}</i>`;}).join('')}</div></div><div class="ctl stps">${st('a',S.a,'빨강 배수')}${st('b',S.b,'파랑 배수')}</div><p><em class="kr"></em>${S.a}의 배수 · <em class="kb"></em>${S.b}의 배수 · <em class="kv"></em><b>둘 다!</b> 공배수는 ${mult(L,3).join(', ')}…, 최소공배수는 <b>${L}</b></p>`;}
    else if(S.mode==='dv'){const D=dv(S.n),P=D.filter(x=>x*x<=S.n);el.innerHTML=`<div class="tcard"><div class="bigx">${S.n}</div><div class="prw">${P.map(x=>`<span><b>${x}</b> × <b>${S.n/x}</b></span>`).join('')}</div></div><div class="ctl stps">${st('n',S.n,'수')}</div><p>${S.n}의 약수는 ${D.join(', ')}, 모두 <b>${D.length}개</b>${D.length===2?'! 1과 자기 자신뿐이에요.':'예요.'}</p>`;}
    else{const L=lad(S.x,S.y),g=gcd(S.x,S.y);el.innerHTML=`<div class="tcard">${ladH(L.S,L.a,L.b,{g:1,l:1})}</div><div class="ctl stps">${st('x',S.x,'첫째 수')}${st('y',S.y,'둘째 수')}</div><p>최대공약수 ${L.S.length?L.S.map(r=>r[0]).join(' × ')+(L.S.length>1?` = <b>${g}</b>`:''):'<b>1</b>'} · 최소공배수 ${[...L.S.map(r=>r[0]),L.a,L.b].join(' × ')} = <b>${lcm(S.x,S.y)}</b></p>`;}}
  const R={a:[2,12],b:[2,12],n:[1,60],x:[2,60],y:[2,60]};
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(b=g('[data-k]')){const k=b.dataset.k,s=k==='x'||k==='y'?1:1;S[k]=Math.max(R[k][0],Math.min(R[k][1],S[k]+s*b.dataset.d));}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
