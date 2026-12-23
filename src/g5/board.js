/* ================= 사건판: 지도 대신 사건 카드를 골라 출동한다 ================= */
const MapV=(()=>{const cv=$('mcv');let r,cam,raf=0,last=0,t=0,sel=0,go=null,fast=1,drag=null,lc=null,sx=0,sy=0,shake=0,pt=false,flips=[];
  const cardAt=i=>HQ.cards[i],MK=()=>HQ.L;
  function curIdx(){const p=me();let c=STAGES.findIndex((s,i)=>nodeOpen(i)&&!stageStars(p.id,s.id));return c<0?STAGES.length-1:c;}
  function size(){if(!r)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;pt=h>w;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=pt?40:36;cam.updateProjectionMatrix();if(VIEW==='adv'&&(!HQ.L||HQ.L.pt!==pt)){HQ.ensure(pt);HQ.refresh();lc=null;}}
  new ResizeObserver(size).observe($('adv'));
  /* 카메라: 판 전체 · 카드 가까이 · 주인공과 함께 */
  function goal(){const w=cv.clientWidth,h=cv.clientHeight,tan=Math.tan(cam.fov*Math.PI/360),asp=w/h,L=MK(),cp=i=>{const p=L.P[i];return [p[0],L.y+p[1]];};
    if(go){const g=go,z=HQ.BZ;if(g.cam==='wide')return pt?{x:0,y:4.2,ly:3.6,z:z+Math.max(15,3.6/(tan*asp)),lx:0,oy:0}:{x:0,y:3.6,ly:3.6,z:z+15.5,lx:0,oy:0};const [a,b]=cp(g.cam);return {x:a,y:b,lx:a,ly:b,z:z+Math.max((pt?2.3:2.1)/tan,(pt?1.75:1.7)/(tan*asp))+(g.near?0:1.2),oy:0};}
    const [a,b]=cp(sel);if(pt){const d=(L.w/2+.16)/(tan*asp),bot=$('stcard').hidden?20:$('stcard').offsetHeight+22,vis=(h-62-bot)/h*2*tan*d,top=L.y+L.h/2+1,low=L.y-L.h/2-.3,c0=Math.max(low+vis/2,Math.min(top-vis/2,b+sy));return {x:a*.04,y:c0,lx:a*.04,ly:c0,z:HQ.BZ+d,oy:(bot-62)/2};}
    const bot=$('stcard').hidden?30:$('stcard').offsetHeight+26,rh=(h-56-bot)/h,d=Math.max((L.h/2+.5)/(tan*rh),(L.w/2+.5)/(tan*asp));return {x:a*.1+sx,y:L.y+sy,lx:a*.05+sx,ly:L.y+sy,z:HQ.BZ+d,oy:(bot-56)/2};}
  function card(i){sel=i;const s=NODES[i],on=nodeOpen(i),p=me(),st=i<STAGES.length?stageStars(p.id,s.id):0,el=$('stcard');el.hidden=false;const msg={man:s.msg||'',story:'괴도가 남긴 사건! 무슨 일이 생겼는지 들어 봐요.',game:s.gm||'',boss:C5.bossMsg,endless:`${C5.endMsg} 최고 ${(p.stats&&p.stats[C5.endKey])||0}${C5.endUnit}`}[s.type];
    el.innerHTML=`<div class="sch"><span class="scn" style="background:${on?s.c:'#8088a8'}">${i<STAGES.length?i+1:'∞'}</span><div><b>${s.t}</b><small>${s.d}</small></div>${i<STAGES.length?`<span class="scs">${[0,1,2].map(k=>k<st?STAR(22):STAR0(22).replace(/#ffffff22/,'#1b1d4020').replace(/#ffffff55/,'#1b1d4055')).join('')}</span>`:''}</div><p>${on?msg:lockMsg(i)}</p>${on?`<button class="gbtn" id="stGo">${st?'다시 하기':s.type==='boss'?'출동!':'시작!'}</button>`:''}`;
    const b=$('stGo');if(b)b.onclick=()=>{beep(700,.07,'triangle',.05);if(s.type==='story')location.hash='intro';else if(s.type==='man'){Man.open(s);location.hash='man';}else if(s.type==='endless'){const pl=[{p:me(),idx:0,score:0}];LASTP=pl;QSET=null;PENDING={stage:s,players:pl,D:0,cpu:0};location.hash=C5.endless;}else Setup.open(s);};}
  function pick(i){sy=sx=0;if(!nodeOpen(i)){beep(200,.12,'sawtooth',.04);const c=cardAt(i);c&&flips.push({g:c.g,t:0,w:1});}else beep(620+i*20,.06,'triangle',.05);card(i);save();}
  /* 이번에 새로 열린 카드 찾기 */
  function freshOf(sid){const P=PR[me().id],v0=P[sid],a=NODES.map((_,i)=>nodeOpen(i));P[sid]=0;const b=NODES.map((_,i)=>nodeOpen(i));P[sid]=v0;return NODES.map((_,i)=>i).filter(i=>a[i]&&!b[i]);}
  function step(dt){const g=go,o=g.t;g.t+=dt;const hit=x=>o<x&&g.t>=x,c=cardAt(g.from),S=NODES[g.from],Y=g.clue?4.7:3.1,ch=HQ.ch,fx=HQ.fx,pos=i=>{const p=HQ.L.P[i];return [p[0],HQ.L.y+p[1],HQ.BZ+.5];};
    if(hit(.1)){chord([523,659,784,1047],.13,'triangle',.08,70);fx.burst(ch.position.x,3,ch.position.z,[0xffd23f,0xff9fcf,0x8fe3ff,0xffffff],46,8);fx.text(S.type==='story'?'수사 시작!':S.type==='boss'?'괴도 체포!':'사건 해결!',ch.position.x,5.1,ch.position.z+.4,'#ffd23f',4);}
    if(hit(1.7))g.act='run';if(hit(2.05)){g.cam=g.from;g.near=1;}
    if(g.act==='run'){ch.position.x-=dt*11;if(ch.position.x<-14)ch.visible=false;}
    const [x,y,z]=pos(g.from);
    if(hit(2.35)&&c.stamp){c.stamp.visible=true;g.st=0;}
    if(g.st!=null&&g.st<1){g.st=Math.min(1,g.st+dt/.17);const k=4-3*g.st*g.st;c.stamp.scale.setScalar(k*.8);c.stamp.position.z=.06+(1-g.st)*1.6;if(g.st>=1){shake=.25;beep(110,.2,'square',.1);beep(70,.25,'sine',.14);fx.burst(x,y,z,[0xe8323f,0xffd23f,0xffffff],26,5);}}
    if(g.clue){if(hit(2.95)){c.clue.visible=true;g.c0=c.clue.position.clone();chord([784,988,1175,1568],.12,'triangle',.07,70);fx.text(`증거 획득! ${HQ.CLN[g.clue-1]}`,x,y-.5,z+1.6,'#ffffff',2.5);}
      if(g.t>2.95&&g.t<4.65){const a=Math.min(1,(g.t-2.95)/.35),b=Math.max(0,(g.t-4.15)/.5),e=a*(1-b*b*(3-2*b)),q=c.clue;q.position.set(g.c0.x*(1-e),g.c0.y*(1-e),.1+e*1.1);q.scale.setScalar(.42+e*.62);q.rotation.set(0,Math.sin((g.t-2.95)*4)*.5*e,.2*(1-e));}
      else if(g.t>=4.65&&!g.cd){g.cd=1;c.clue.position.copy(g.c0);c.clue.scale.setScalar(.42);c.clue.rotation.set(0,0,.2);}}
    if(hit(Y)&&g.to!==g.from){g.near=0;g.cam=g.to;const a=HQ.pinOf(g.from),b=HQ.pinOf(g.to);g.y=HQ.yarn(a,b,true,.01);HQ.strG.add(g.y);const e=HQ.edges[g.from];if(e&&g.to===g.from+1)e.visible=false;beep(420,.5,'sine',.05);}
    if(g.y&&g.t>Y&&g.t<Y+.8){const k=Math.min(1,(g.t-Y)/.65);g.y.geometry.setDrawRange(0,Math.floor(g.y.userData.n*k)*36);if(Math.random()<.5)fx.spark(HQ.pinOf(g.from).x+(HQ.pinOf(g.to).x-HQ.pinOf(g.from).x)*k,HQ.pinOf(g.from).y+(HQ.pinOf(g.to).y-HQ.pinOf(g.from).y)*k,z,[0xff8a8a,0xffd23f],2,2);}
    if(hit(Y+.75)){const F=HQ.fresh||[];HQ.fresh=null;HQ.refresh();F.forEach((i,k)=>{const q=cardAt(i);q&&flips.push({g:q.g,t:-k*.12,f:1});});if(F.length){chord([659,784,1047,1319],.12,'triangle',.08,60);const [a,b,d]=pos(g.to);fx.burst(a,b,d,[0xffd23f,0xffffff,0x8fe3ff],30,6);}}
    if(hit(Y+1.5)){go=null;ch.visible=false;fast=1;$('adv').classList.remove('going');sel=g.to;card(g.to);}}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;const ch=HQ.ch,bot=HQ.bot;if(go)step(dt*fast);
    if(go&&ch.visible){const [y,ry]=Act5.play(ch,go.act||'jump',dt,t);ch.position.y=y;const w=go.act==='run'?-1.5:0;ch.rotation.y+=((w-ch.rotation.y))*Math.min(1,dt*12);if(ry)ch.rotation.y=ry;}
    flips=flips.filter(f=>{f.t+=dt;const k=Math.max(0,Math.min(1,f.t/.5));if(f.w)f.g.position.x+=Math.sin(f.t*50)*.018*(1-k);else{f.g.rotation.y=(1-k)*(1-k)*3.1;f.g.position.z=HQ.BZ+.2+Math.sin(k*3.14)*.7;}return k<1;});
    const L=HQ.L,p=L.P[go?go.to:sel],gl=HQ.glow;gl.visible=!go&&!flips.length;gl.position.set(p[0],L.y+p[1],HQ.BZ+.165);gl.scale.set((L.cw+.26)*p[2],(L.cd+.26)*p[2],1);gl.rotation.z=cardAt(sel)?cardAt(sel).g.rotation.z:0;gl.material.opacity=.65+Math.sin(t*5)*.3;
    bot.visible=!go||go.cam!=='wide';const bx=p[0]+(pt?L.cw*p[2]*.5*(p[0]>1?-1:1):L.cw*p[2]*.62*(p[0]>4?-1:1)),by=L.y+p[1]-(pt?.95:1.35),bs=pt?.3:.36;bot.scale.setScalar(bs);const k5=1-Math.exp(-dt*5);bot.position.x+=(bx-bot.position.x)*k5;bot.position.y+=(by+.1-bot.position.y)*k5;bot.position.z+=(HQ.BZ+1-bot.position.z)*k5;bot.rotation.y=(p[0]>4&&!pt?.35:-.35)+Math.sin(t)*.1;Act5.play(bot,go&&go.st>=1?'cheer':'idle',dt,t);
    HQ.fx.update(dt);shake=Math.max(0,shake-dt);const g=goal(),k=1-Math.exp(-dt*(go?6:7));if(!lc)lc={...g};for(const q in g)lc[q]+=(g[q]-lc[q])*k;const j=shake*.35;cam.position.set(lc.x+(Math.random()-.5)*j,lc.y+(Math.random()-.5)*j,lc.z);cam.lookAt(lc.lx,lc.ly,HQ.BZ);const w=cv.clientWidth,h=cv.clientHeight;if(Math.abs(lc.oy)>1)cam.setViewOffset(w,h,0,lc.oy,w,h);else cam.clearViewOffset();const pv=HQ.sc.userData.pivot||(HQ.sc.userData.pivot=new HQ.T.Vector3());pv.set(lc.lx,lc.ly,HQ.BZ);r.render(HQ.sc,cam);}
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,sy,moved:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!drag||go)return;const dy=e.clientY-drag.y;if(Math.hypot(dy,e.clientX-drag.x)>8)drag.moved=true;if(drag.moved&&!Orbit.side()){const lim=pt?HQ.L.h/2:2.5;sy=Math.max(-lim,Math.min(lim,drag.sy+dy*.016));}});
  cv.addEventListener('pointercancel',()=>drag=null);
  cv.addEventListener('pointerup',e=>{if(go){fast=3;drag=null;return;}if(drag&&!drag.moved&&r){const rc=cv.getBoundingClientRect(),T=HQ.T,m=new T.Vector2((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1),ray=new T.Raycaster();ray.setFromCamera(m,cam);const hit=ray.intersectObjects(HQ.cards.map(c=>c.m),false)[0];if(hit)pick(hit.object.userData.idx);}drag=null;});
  Orbit.state('mcv').pan=(dx,dy)=>{sx=Math.max(-5,Math.min(5,sx-dx*.02));sy=Math.max(-5,Math.min(5,sy+dy*.02));};
  if(/[?&]t=/.test(location.search))window.__pick=i=>pick(i);
  return {show(){pt=cv.clientHeight>cv.clientWidth;if(!HQ.ensure(pt))return;if(!r){r=HQ.v.renderer(cv);cam=new HQ.T.PerspectiveCamera(36,1,.1,90);}size();const o=Orbit.state('mcv');o.ty=o.yaw=o.tp=o.pit=0;o.tz=o.zoom=1;sx=sy=0;flips=[];go=null;fast=1;const cl=CLEARED?STAGES.findIndex(s=>s.id===CLEARED):-1;CLEARED=null;const c=curIdx();
      if(cl>=0){const F=freshOf(STAGES[cl].id).filter(i=>i!==cl);HQ.fresh=F;HQ.refresh(cl);const nx=F.length?F.find(i=>i<STAGES.length&&!got(STAGES[i].id))??F[0]:nodeOpen(c)&&!got(STAGES[c].id)?c:cl;const gi=GAMES5.indexOf(STAGES[cl]);go={from:cl,to:nx,t:-.35,cam:'wide',act:'jump',clue:gi>=0?gi+1:0};$('stcard').hidden=true;$('adv').classList.add('going');HQ.ch.visible=true;HQ.ch.position.set(0,0,pt?-.6:-1.4);HQ.ch.rotation.y=0;HQ.ch.userData.an='';}
      else{HQ.fresh=null;HQ.refresh();HQ.ch.visible=false;$('adv').classList.remove('going');card(c);}
      lc=null;const p=HQ.L.P[sel];HQ.bot.position.set(p[0],HQ.L.y+p[1]-1,HQ.BZ+1);last=performance.now();cancelAnimationFrame(raf);loop();const q=me(),tot=STAGES.reduce((a,s)=>a+stageStars(q.id,s.id),0);$('advSum').textContent=`${q.name} · 별 ${tot}/${STAGES.length*3}${DB.teacher?' · 관리자 모드':''}`;},
    hide(){cancelAnimationFrame(raf);if(HQ.ch)HQ.ch.visible=true;}};})();
function drawAdv(){MapV.show();}
if(/[?&]t=/.test(location.search))window.__clr=id=>{CLEARED=id;};
