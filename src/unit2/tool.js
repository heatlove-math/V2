/* ================= 개념 도구함: 각도기 · 도형 ================= */
const Tool=(()=>{let S={mode:'prot',a:0,b:60,pr:true,n:3,p3:[[55,215],[285,215],[150,60]],p4:[[55,215],[280,215],[250,70],[90,60]]},drag=null;
  /*CELEBRATE*/
  const knob=(x,y,id,c)=>`<g data-tk="${id}" style="cursor:grab"><circle cx="${f1(x)}" cy="${f1(y)}" r="28" fill="#fff0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="13" fill="${c}" stroke="#1b1d40" stroke-width="4"/></g>`;
  function svg(){if(S.mode==='prot'){const cx=170,cy=210,d=S.b,A=PT(cx,cy,158,d);return `${S.pr?protG(cx,cy,132):''}${angG(cx,cy,d,{l1:160,l2:152,r:36,c:'#ff7a9a',noSq:false})}${knob(A[0],A[1],'b','#ffd23f')}`;}
    const p=S.n===3?S.p3:S.p4;return polyG(p,{r:30,lr:52,fs:22})+p.map((q,k)=>knob(q[0],q[1],'v'+k,ACOL[k])).join('');}
  function info(){if(S.mode==='prot')return `<div class="tbig2">${S.b}°</div><div class="tkind k${['예각','직각','둔각'].indexOf(kindOf(S.b))}">${kindOf(S.b)}</div><p>노란 점을 끌어 각을 벌려요. 직각은 <b>90°</b>, 직각보다 작으면 <b>예각</b>, 크면 <b>둔각</b>이에요.</p><div class="ctl"><button id="tPr">${S.pr?'각도기 숨기기':'각도기 보이기'}</button>${[30,45,60,90,120,150].map(d=>`<button data-sd="${d}">${d}°</button>`).join('')}</div>`;
    const a=polyAng(S.n===3?S.p3:S.p4);return `<div class="tsum">${a.map(x=>x+'°').join(' + ')}</div><div class="tbig2">= ${(S.n-2)*180}°</div><p>꼭짓점을 끌어 모양을 바꿔도 ${S.n===3?'삼각형의 세':'사각형의 네'} 각의 합은 언제나 <b>${(S.n-2)*180}°</b>예요.</p>`;}
  function draw(){$('tSvg').innerHTML=svg();$('tInfo').innerHTML=info();document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===(S.mode==='prot'?'prot':'p'+S.n)));}
  const pos=e=>{const s=$('tSvg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse());},el=$('tool');
  el.addEventListener('pointerdown',e=>{const k=e.target.closest('[data-tk]');if(!k)return;e.preventDefault();drag=k.dataset.tk;try{el.setPointerCapture(e.pointerId);}catch(_){}});
  el.addEventListener('pointermove',e=>{if(!drag)return;const p=pos(e);if(drag==='b'){let d=Math.round(Math.atan2(210-p.y,p.x-170)/RAD);if(d<-90)d=179;S.b=Math.max(1,Math.min(179,d));}else{const L=S.n===3?S.p3:S.p4,k=+drag[1],o=L[k];L[k]=[Math.max(20,Math.min(320,p.x)),Math.max(20,Math.min(235,p.y))];const n=L.length;let s=0,bad=polyAng(L).some(x=>x<15||x>165);for(let q=0;q<n&&!bad;q++){const a=L[q],b=L[(q+1)%n],c=L[(q+2)%n],z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(z)<600||(s&&Math.sign(z)!==s))bad=true;s=s||Math.sign(z);}if(bad)L[k]=o;}draw();});
  const up=()=>{drag=null;};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('click',e=>{const m=e.target.closest('[data-m]');if(m){const v=m.dataset.m;S.mode=v==='prot'?'prot':'poly';if(v!=='prot')S.n=+v[1];draw();return;}const d=e.target.closest('[data-sd]');if(d){S.b=+d.dataset.sd;draw();return;}if(e.target.closest('#tPr')){S.pr=!S.pr;draw();}});
  $('toolBack').onclick=()=>location.hash='lobby';
  return {open(){draw();},draw,celebrate,skip(){},snapshot:()=>S,restore(s){if(s&&s.mode)S=Object.assign(S,s);}};})();
