/* ================= 개념 도구함: 삼각형 만들기 · 이등변 접시 · 분류 표 ================= */
const Tool=(()=>{let S={mode:'mk',a:60,b:60,t:50,k:0};
  /*CELEBRATE*/
  const st=(k,n,t)=>`<div class="stp"><small>${t}</small><div><span><button data-k="${k}" data-v="5">▲</button><b>${n}</b><button data-k="${k}" data-v="-5">▼</button></span></div></div>`;
  const TB=[['세 변이 모두 같아요','정삼각형 (이등변삼각형이기도 해요)',()=>TL(1,1,1)],['두 변이 같고 둔각이 있어요','이등변삼각형 · 둔각삼각형',()=>TA(30,30)],['두 변이 같고 직각이 있어요','이등변삼각형 · 직각삼각형',()=>TA(45,45)],['세 변이 다르고 둔각이 있어요','둔각삼각형',()=>TA(25,40)],['세 변이 다르고 모두 예각이에요','예각삼각형',()=>TA(50,75)]];
  function draw(){document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));const el=$('tInfo');
    if(S.mode==='mk'){const P=TA(S.a,S.b),c=180-S.a-S.b,e=tEq(P);el.innerHTML=`<div class="tcard">${triS(P,{w:270,h:180,tick:1,ang:[S.a+'°',S.b+'°',c+'°'],fs:18,c:TCOL[e===3?1:e?2:4]})}<div class="kn42" style="font-size:22px"><b>${e===3?'정삼각형':e?'이등변삼각형':'세 변이 모두 달라요'}</b> · <b>${KN[tKind(P)]}</b></div><div class="stps">${st('a',S.a+'°','왼쪽 각')}${st('b',S.b+'°','오른쪽 각')}</div></div><p>세 각의 합은 언제나 ${S.a} + ${S.b} + ${c} = 180°예요.</p>`;}
    else if(S.mode==='is'){const b=(180-S.t)/2;el.innerHTML=`<div class="tcard">${triS(TA(b,b),{w:270,h:180,tick:1,ang:[b+'°',b+'°',S.t+'°'],fs:18,c:TCOL[2]})}<div class="stps">${st('t',S.t+'°','꼭대기 각')}</div></div><p>180 − ${S.t} = ${180-S.t}, 똑같이 둘로 나누면 <b>${b}°</b>! 이등변삼각형은 두 각의 크기가 같아요.</p>`;}
    else{const q=TB[S.k];el.innerHTML=`<div class="tcard">${triS(q[2](),{w:250,h:170,tick:1,arcs:1,sq:1,c:TCOL[S.k]})}<div class="kn42" style="font-size:22px"><b>${q[1]}</b></div><div class="hopbtn"><button class="gbtn b" data-nx>다음 삼각형</button></div></div><p>${q[0]}.</p>`;}}
  $('tool').addEventListener('click',e=>{const g=q=>e.target.closest(q);let b;if(b=g('[data-m]'))S.mode=b.dataset.m;else if(g('[data-nx]'))S.k=(S.k+1)%TB.length;else if(b=g('[data-k]')){const k=b.dataset.k,v=+b.dataset.v;if(k==='t')S.t=Math.max(20,Math.min(140,S.t+v*2));else{S[k]=Math.max(15,Math.min(140,S[k]+v));if(S.a+S.b>165)S[k]-=v;}}else return;beep(520,.05,'triangle',.05);draw();});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
