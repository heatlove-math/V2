/* ================= 개념 탐구 틀: 차시 목록(LES)과 활동 종류(KD)만 주면 미션을 이끈다 =================
   활동 종류: { init(S,m), html(m,S), click(e,m,S,A), down/move/up(e,m,S,A) }  A: win·miss·fb·pass·draw·tween·react·pos */
function makeMan(LES,KD){let MS=LES.man.ms,i=0,wrong=0,S={},busy=false,stage=null,ptr=false;const H=$('man');
  const FB='<div class="mfb" id="mfb"></div>',card=h=>`<div class="qbig acard">${h}</div>`,optH=m=>`<div class="mopts">${m.opts.map(o=>`<button data-o="${esc(o)}">${o}</button>`).join('')}</div>`;
  function open(s){stage=s||STAGES.find(x=>x.id==='man');const L=LES[stage.id]||LES.man;MS=L.ms.slice();$('manTitle').textContent=L.title;i=0;wrong=0;start();}
  function start(){let m=MS[i];busy=false;ptr=false;S={n:0};if(m.gen){const q=QG[m.gen](m.D||0);MS[i]=m=Object.assign({},m,{k:'q',q:q.big?`<span class="bigx">${q.text}</span>`:q.text,opts:q.opts,ans:q.opts[q.ans],hint:q.hint,src:q,note:q.why(-1)});}
    if(m.k==='steps')S.L=typeof m.st==='function'?m.st():m.st;const K=KD[m.k];K&&K.init&&K.init(S,m);draw();setTimeout(()=>Guide.react('wow'),250);}
  function mis(){const m=MS[i],nm=GNAME[GK[m.g]||GK.bandi];$('manMis').innerHTML=`<div class="av" id="manAv"><img src="${Thumb.guide(m.g)}" alt="${nm}"></div><div style="flex:1"><h3>${nm} · 미션 ${i+1}/${MS.length}</h3><p>${m.txt}</p><div class="mdots">${MS.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}" ${DB.teacher?`data-j="${k}"`:''}>${k<i?'✓':k+1}</i>`).join('')}</div></div>`;Guide.mount($('manAv'),m.g);}
  function body(){const m=MS[i],K=KD[m.k],Q=typeof m.q==='function'?(S.qh||(S.qh=m.q())):m.q;if(m.k==='q')return card(Q)+optH(m);if(m.k==='steps'){const s=S.L[S.n];return card(m.bd(S.n))+(s?`<div class="qbig">${s.ask}</div>${optH(s)}`:'');}const h=K.html(m,S,{card,optH});return h+(S.ask?`<div class="qbig">${Q}</div>${optH(m)}`:'');}
  function draw(){mis();$('manWork').innerHTML=body()+FB;}
  const redraw=()=>{const t=$('mfb')?$('mfb').innerHTML:'';$('manWork').innerHTML=body()+FB;$('mfb').innerHTML=t;};
  function fb(t,bad){const e=$('mfb');if(!e)return;e.innerHTML=t;e.className='mfb'+(bad?' no':'');}
  function miss(t){wrong++;Guide.react('sad');beep(200,.14,'sawtooth',.05);fb(t,true);}
  function note(t){const w=$('manWork'),d=document.createElement('div');d.className='mnote';d.innerHTML=`<img src="${Thumb.guide(MS[i].g)}" alt=""><span>${t}</span>`;w.appendChild(d);if(w.scrollIntoView)d.scrollIntoView({block:'nearest',behavior:'smooth'});}
  function pass(){busy=true;const m=MS[i];Guide.react(i+1>=MS.length?'cheer':'happy');if(m.note)note(m.note);i++;const done=i>=MS.length;
    setTimeout(()=>{if(done){const st=wrong<=1?3:wrong<=3?2:1,pid=me().id;award([pid],stage.id,{[pid]:st});Tool.celebrate(MS.length,MS.length,true,st);i=MS.length-1;mis();$('manMis').querySelectorAll('.mdots i').forEach(x=>{x.className='on';x.textContent='✓';});}
      else{Tool.celebrate(i,MS.length,false,0);start();}},2500);}
  const win=()=>chord([523,659,784,1047,1319],.15,'triangle',.08,80);
  function tween(ms,f,end){const t0=performance.now(),b0=busy;busy=true;const st=()=>{const k=Math.min(1,(performance.now()-t0)/ms);f(k*k*(3-2*k));if(k<1)requestAnimationFrame(st);else{busy=b0;end&&end();}};st();}
  const pos=e=>{const s=$('mSvg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse());};
  const A={win,miss,fb,draw,redraw,tween,pos,pass(){win();pass();},react:(a,b)=>Guide.react(a,b),ask(){S.ask=1;draw();}};
  function answer(b){const m=MS[i],o=b.dataset.o;if(busy)return;
    if(m.k==='steps'){const s=S.L[S.n];if(o!==String(s.ans)){b.classList.add('no');miss(s.hint);return;}b.classList.add('ok');S.n++;chord([659,880],.09,'triangle',.06,60);if(S.n>=S.L.length){draw();win();pass();}else{busy=true;setTimeout(()=>{busy=false;draw();fb('맞아요! 다음도 해 봐요.');},420);}return;}
    if(o!==String(m.ans)){b.classList.add('no');miss(m.src?(m.src.why(m.opts.indexOf(o))||m.hint):m.hint);return;}b.classList.add('ok');win();fb('정답!');pass();}
  H.addEventListener('click',e=>{const j=e.target.closest('[data-j]');if(j){i=+j.dataset.j;start();return;}const o=e.target.closest('[data-o]');if(o){answer(o);return;}if(busy)return;const K=KD[MS[i].k];K&&K.click&&K.click(e,MS[i],S,A);});
  const pt=(n,f)=>H.addEventListener(n,e=>{if(busy&&n==='pointerdown')return;const K=KD[MS[i]&&MS[i].k];if(!K||!K[f]||!$('mSvg'))return;if(n==='pointerdown'){if(!e.target.closest('#mSvg'))return;if(K.down(e,MS[i],S,A)){ptr=true;e.preventDefault();try{H.setPointerCapture(e.pointerId);}catch(_){}}}else if(ptr){K[f](e,MS[i],S,A);if(n!=='pointermove')ptr=false;}});
  pt('pointerdown','down');pt('pointermove','move');pt('pointerup','up');pt('pointercancel','up');
  if(/[?&]t=/.test(location.search))window.__man=()=>({m:MS[i],S,A});
  return {open,skip(){if(!busy&&i<MS.length)pass();},draw(){if(!stage)open();else draw();}};}
