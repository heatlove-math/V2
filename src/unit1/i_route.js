/* ================= 개념 탐구 무대: 뒤에 이 단원의 풍경이 살아 있고, 남는 자리에서 내 캐릭터가 함께 생각하고 기뻐한다 ================= */
const ManFx=(()=>{let S=null,raf=0,last=0,t=0,act='idle',at=0,gi=0,cx=null,home=null,acc=0;const G=$('man'),W=$('manWork'),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="clay" x="-12%" y="-12%" width="124%" height="132%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dy="-4" result="u"/><feGaussianBlur in="u" stdDeviation="1.600" result="ub"/><feComposite in="SourceAlpha" in2="ub" operator="out" result="lo"/><feFlood flood-color="#2a1050" flood-opacity=".3"/><feComposite in2="lo" operator="in" result="sh"/><feOffset in="SourceAlpha" dy="5" result="d"/><feGaussianBlur in="d" stdDeviation="1.600" result="db"/><feComposite in="SourceAlpha" in2="db" operator="out" result="hi"/><feFlood flood-color="#fff" flood-opacity=".5"/><feComposite in2="hi" operator="in" result="gl"/><feOffset in="SourceAlpha" dy="3" result="s0"/><feGaussianBlur in="s0" stdDeviation="1.400" result="s1"/><feFlood flood-color="#3a2a60" flood-opacity=".32"/><feComposite in2="s1" operator="in" result="ds"/><feMerge><feMergeNode in="ds"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="gl"/></feMerge></filter></defs></svg>');
  /* 색이 칠해진 도형에는 두께와 빛을 준다 */
  function clay(){W.querySelectorAll('svg:not(.gcv)').forEach(s=>{if(s._cl)return;s._cl=1;if(s.classList.contains('nocl'))return;s.querySelectorAll('path,rect,circle,polygon,ellipse').forEach(e=>{const f=(e.getAttribute('fill')||'').trim(),m=/^#([0-9a-f]{6})$/i.exec(f)||/^#([0-9a-f]{3})$/i.exec(f);if(!m||e.closest('defs,clipPath,mask'))return;const h=m[1].length===3?m[1].replace(/./g,'$&$&'):m[1],c=[0,2,4].map(i=>parseInt(h.substr(i,2),16)),mx=Math.max(...c),mn=Math.min(...c);if(mx-mn<34||+(e.getAttribute('fill-opacity')||e.getAttribute('opacity')||1)<.6)return;let b;try{b=e.getBBox();}catch(_){return;}if(Math.min(b.width,b.height)<13||b.width*b.height<330)return;e.setAttribute('filter','url(#clay)');});});}
  new MutationObserver(clay).observe(W,{childList:true,subtree:true});
  function size(){const w=S.cv.clientWidth,h=S.cv.clientHeight;if(!w)return;S.r.setSize(w,h,false);S.cam.aspect=w/h;S.cam.fov=30;S.cam.updateProjectionMatrix();}
  function cam(k){const w=S.cv.clientWidth,h=S.cv.clientHeight,b=W.getBoundingClientRect(),wide=b.left>190,av=wide?Math.min(h*.5,340):h-b.bottom-8,see=wide||av>104,px=cl(av,120,wide?340:270),y=h-10-px/2,x=wide?b.left/2:w/2,tan=Math.tan(15*Math.PI/180),g={d:h*S.h/(px*2*tan),ox:w/2-x,oy:h/2-y};if(!cx)cx=g;for(const q in g)cx[q]+=(g[q]-cx[q])*k;S.ch.visible=see;const c=S.cam,ly=S.h*.47;c.clearViewOffset();c.position.set(0,ly+cx.d*.11,S.z+cx.d);c.lookAt(0,ly,S.z);c.setViewOffset(w,h,cx.ox,cx.oy,w,h);}
  function pose(dt){const ch=S.ch,u=ch.userData,h5=u.h5||u.bot;at-=dt;if(at<=0&&act!=='idle'&&act!=='gap'){act='gap';at=2.4+Math.random()*2;if(!h5)S.v.setMood(ch,'idle');}else if(at<=0){act=['think','wave','look','nod'][gi++%4];at=act==='think'?2.6:1.9;}
    if(h5){const m={happy:'jump',cheer:'dance',sad:'slump',wow:'fist',think:'ponder',wave:'wave',look:'point',nod:'clap'}[act]||'stand',[y,ry]=Act5.play(ch,m,dt,t);ch.position.set(0,y,S.z);ch.rotation.y=ry-.1;return;}
    walkAnim(ch,false,t);let y=Math.abs(Math.sin(t*2.6))*.05,ry=-.12;const s=Math.sin;u.head.rotation.x=0;u.head.rotation.y=0;
    if(act==='happy'||act==='cheer'){y=Math.abs(s(t*8))*.55;u.al.rotation.set(0,0,-2.5+s(t*16)*.3);u.ar.rotation.set(0,0,2.5-s(t*16)*.3);u.ll.rotation.x=s(t*8)*.4;u.lr.rotation.x=-s(t*8)*.4;ry=act==='cheer'?s(t*4)*.6:0;}
    else if(act==='sad'){u.head.rotation.x=.25;u.head.rotation.y=s(t*9)*.3;u.al.rotation.set(-.3,0,.15);u.ar.rotation.set(-.3,0,-.15);}
    else if(act==='wow'){y=Math.abs(s(t*6))*.15;u.ar.rotation.set(0,0,2.4+s(t*10)*.2);u.head.rotation.z=.12;}
    else if(act==='think'){u.ar.rotation.set(-2.2,0,-.35);u.head.rotation.z=.16;u.head.rotation.y=s(t*1.6)*.2;}
    else if(act==='wave'){u.ar.rotation.set(0,0,2.4+s(t*12)*.35);u.head.rotation.z=-.1;}
    else if(act==='look'){u.head.rotation.y=s(t*2.4)*.45;u.head.rotation.x=-.12;}
    else if(act==='nod')u.head.rotation.x=s(t*8)*.16;
    ch.position.set(0,y,0);ch.rotation.y=ry;}
  function loop(){raf=requestAnimationFrame(loop);const n=performance.now();if(n-last<30)return;const dt=Math.min(.06,(n-last)/1000);last=n;t+=dt;if(!S)return;pose(dt);(S.scene.userData.tick||[]).length;S.fx.update(dt);cam(Math.min(1,dt*7));S.r.render(S.scene,S.cam);}
  const gr=Guide.react;Guide.react=(m,x)=>{gr(m,x);if(!S)return;act=m;at={happy:1.7,cheer:2.6,sad:1.7,wow:1.3}[m]||1.4;if(!(S.ch.userData.h5||S.ch.userData.bot))S.v.setMood(S.ch,m==='cheer'?'happy':m);if(m==='happy'||m==='cheer')S.fx.burst(0,S.h*.75,S.z+.3,[0xffd23f,0x55dcff,0xff9fcf,0xffffff],m==='cheer'?40:20,5);};
  addEventListener('resize',()=>{if(S)setTimeout(()=>S&&size(),60);});
  return {on(){if(S)return;try{S=Lobby.stage();}catch(e){console.error(e);S=null;}if(!S)return;home=home||S.cv.parentNode;G.insertBefore(S.cv,G.firstChild);S.cv.classList.add('mbg');G.classList.add('live');cx=null;act='wave';at=1.6;size();last=0;cancelAnimationFrame(raf);loop();},
    off(){if(!S)return;cancelAnimationFrame(raf);S.ch.visible=true;S.cam.clearViewOffset();S.cv.classList.remove('mbg');home.insertBefore(S.cv,home.firstChild);S=null;}};})();
/* ================= 화면 전환 ================= */
let VIEW='';
const VIEWS=['title','dash','lobby','adv','intro','man','tool','daily','tower','fish','bell','dungeon','snake','boss','endless'],GAMES={fish:Fish,bell:Bell,dungeon:Dungeon,snake:Snake,boss:Boss};
function route(){let v=location.hash.slice(1);if(!v&&!VIEW)v='title';if(!VIEWS.includes(v))v='lobby';
  if(GAMES[v]&&!PENDING){const st=STAGES.find(s=>s.id===v);location.hash='adv';Setup.open(st);return;}
  const prev=VIEW;VIEW=v;if(prev&&prev!==v){document.querySelectorAll('.vwipe').forEach(x=>x.remove());const w=document.createElement('div');w.className='vwipe';document.body.appendChild(w);setTimeout(()=>w.remove(),560);}if(prev==='lobby'&&v!=='lobby')Lobby.hide();if(prev==='man'&&v!=='man')ManFx.off();if(prev==='adv'&&v!=='adv')MapV.hide();pengSync();if(GAMES[prev]&&prev!==v)GAMES[prev].hide();if(prev==='tower'&&v!=='tower')Tower.hide();
  VIEWS.forEach(x=>{if(x!=='endless')$(x).hidden=x!==(v==='endless'?'daily':v);});if(GAMES[v])$('setup').hidden=true;wallet();
  if(prev==='title'&&v!=='title')Title.hide();
  if(v==='title')Title.show();else if(v==='dash')Dash.show();else if(v==='lobby')Lobby.show();else if(v==='adv')drawAdv();else if(v==='intro'){li=0;drawLine();}else if(v==='tool')Tool.draw();else if(v==='tower')Tower.show();else if(v==='man'){Man.draw();ManFx.on();}else if(v==='daily'){$('dTitle').textContent='오늘의 도전';Daily.start();}else if(v==='endless'){$('dTitle').textContent='무한 도전';Daily.endless();}
  else{const p=PENDING;PENDING=null;GAMES[v].show(p);}
  const sv=$(v==='endless'?'daily':v);if(sv.scrollTop)sv.scrollTop=0;Admin.sync();if(['title','dash','lobby','adv','intro','man','tool','daily'].includes(v))Music.play('lobby');}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&g.dataset.go){location.hash=g.dataset.go;return;}const x=e.target.closest('[data-exit]');if(x)location.hash='adv';});
function boot(d){if(d&&d.tool)Tool.restore(d.tool);route();}
window.claude?.hot?.snapshot?.(()=>({tool:Tool.snapshot()}));
/* 글꼴이 준비된 뒤에 시작: 3D 이름표와 숫자가 처음부터 바른 글꼴로 그려진다 */
const fontsOK=document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('40px Jua','1'),document.fonts.load('40px Jua','가')]),new Promise(r=>setTimeout(r,1800))]).catch(()=>{}):Promise.resolve();
fontsOK.then(()=>window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{}));
}
</script>
</body>
</html>
