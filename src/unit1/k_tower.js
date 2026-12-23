
/* ================= 무한의 탑 (무한 도전) ================= */
const Tower=(()=>{
  const cv=$('tcv'),scr=$('tower');let v,T,ready=false,renderer,scene,cam,fx,raf=0,last=0,t=0,ch=null,plats=[],G={},anims=[],camY=2,shake=0;
  const STEP=2.2,ANG=.75,RAD=3.9;
  const fpos=n=>{const a=n*ANG;return new T.Vector3(Math.sin(a)*RAD,n*STEP,Math.cos(a)*RAD);};
  function build(){v=getV();if(!v){$('tload').textContent='3D 그래픽을 불러오지 못했어요.';return false;}T=v.T;const {toon,emi}=v;renderer=v.renderer(cv);scene=new T.Scene();scene.background=new T.Color(0x0e1440);scene.fog=new T.Fog(0x0e1440,16,44);
    cam=new T.PerspectiveCamera(55,1,.3,200);v.lights(scene).position.set(0,6,6);v.env(scene,'tower');scene.userData.followY=1;fx=v.fxSystem(scene);const P=v.props;
    const core=new T.Mesh(new T.CylinderGeometry(2,2.2,591,20,1,true),new T.MeshToonMaterial({color:0xf0dcc0,map:(()=>{const x=v.tex('brick').clone();x.needsUpdate=true;x.repeat.set(5,240);return x;})()}));core.position.y=294.5;scene.add(core);
    for(let y=0;y<600;y+=4.6){const r=new T.Mesh(new T.TorusGeometry(2.12,.16,8,28),toon(0xe0785a));r.rotation.x=Math.PI/2;r.position.y=y;scene.add(r);}
    {const wg=new T.PlaneGeometry(.55,.95),n=520,wq=new T.InstancedMesh(wg,new T.MeshBasicMaterial({color:0xffd766}),n),fr=new T.InstancedMesh(new T.PlaneGeometry(.75,1.15),new T.MeshBasicMaterial({color:0x7a4a3a}),n),o=new T.Object3D();for(let i=0;i<n;i++){const a=(i%4)/4*6.28+Math.floor(i/4)*.8,y=2.3+Math.floor(i/4)*4.6;[[wq,2.29],[fr,2.245]].forEach(([q,r])=>{o.position.set(Math.sin(a)*r,y,Math.cos(a)*r);o.rotation.y=a;o.updateMatrix();q.setMatrixAt(i,o.matrix);});}wq.frustumCulled=fr.frustumCulled=false;scene.add(fr,wq);}
    const pg=new T.BufferGeometry(),pa=new Float32Array(1500*3);for(let i=0;i<1500;i++){const a=Math.random()*6.28,r=14+Math.random()*30;pa[i*3]=Math.cos(a)*r;pa[i*3+1]=Math.random()*600-10;pa[i*3+2]=Math.sin(a)*r;}pg.setAttribute('position',new T.BufferAttribute(pa,3));scene.add(new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.12,transparent:true,opacity:.8})));
    for(let i=0;i<60;i++){const a=Math.random()*6.28,r=11+Math.random()*11;P.cloud(scene,Math.cos(a)*r,-1+i*1.15+Math.random()*2,Math.sin(a)*r,.7+Math.random()*1,[0xffffff,0xf4f6ff,0xffeef6][i%3]);}for(let i=0;i<9;i++){const a=i*2.4;P.isle(scene,Math.cos(a)*13,2+i*7,Math.sin(a)*13,1);}
    const base=new T.Mesh(new T.CylinderGeometry(7,5,1.2,24),toon(0x7ad46c));base.position.y=-.9;scene.add(base);const bs2=new T.Mesh(new T.ConeGeometry(5.6,6,12),toon(0xa87a58));bs2.rotation.x=Math.PI;bs2.position.y=-4.4;scene.add(bs2);for(let i=0;i<12;i++){const a=i/12*6.28;(i%2?P.tree:P.pine)(scene,Math.cos(a)*5.9,Math.sin(a)*5.9,.8,[0x4fc46a,0x2fa58a,0xff9fc8][i%3],-.3);}
    {const sg=new T.Group();scene.children.slice().forEach(c=>{if(c.isGroup)sg.add(c);});scene.add(sg);Bake.stat(T,sg);}
    ready=true;$('tload').hidden=true;resize();return true;}
  /* 올라갈수록 낮 → 노을 → 밤 → 우주 */
  const HS=[[1,Gfx.ENV.tower,0xb0def5],[6,{top:0x4a4bb8,mid:0xffb08a,bot:0xe87ba0,disc:0xffe39a,stars:.3,cloud:.9},0xf5a890],[12,{top:0x0c1240,mid:0x4a3f9e,bot:0x2a2470,disc:0xfff2c8,stars:1,cloud:.5},0x3a3488],[20,{top:0x05030f,mid:0x3a1460,bot:0x0a0f3a,disc:0xa0e8ff,stars:1.4,cloud:.25},0x1c1040]];let sk=1,fa,fb;
  function skyAt(n){sk+=(n-sk)*.02;let i=0;while(i<HS.length-2&&sk>HS[i+1][0])i++;const a=HS[i],b=HS[i+1],k=Math.max(0,Math.min(1,(sk-a[0])/(b[0]-a[0])));Gfx.setSky(scene.userData.sky,a[1],b[1],k);fa=fa||new T.Color();fb=fb||new T.Color();scene.fog.color.copy(fa.setHex(a[2])).lerp(fb.setHex(b[2]),k);}
  function makePlat(n){const {toon,emi,label}=v,g=new T.Group(),p=fpos(n),boss=n%5===0&&n>0,col=boss?0xff5f6d:[0x55c8ff,0x7bd64a,0xffd23f,0xff8fc7,0xb48cff][n%5];g.position.copy(p);
    const top=new T.Mesh(new T.CylinderGeometry(1.25,1.25,.3,6),toon(col));g.add(top);const rim=new T.Mesh(new T.CylinderGeometry(1.32,1.1,.5,6),toon(0xa87a58));rim.position.y=-.32;g.add(rim);
    const lb=label(`${n}층${boss?' · 보스':''}`,boss?'#ff8fa0':'#fffbe9','#1b1d40',boss?2.8:2);lb.position.set(0,-1.1,0);g.add(lb);
    if(boss){const k=['bbidak','dwijuk','half','thief'][(n/5-1)%4];const vl=v.villain(k);vl.scale.setScalar(.75);vl.position.y=.15;vl.rotation.y=Math.atan2(-p.x,-p.z)+Math.PI;g.add(vl);g.userData.vl=vl;}
    scene.add(g);plats[n]=g;}
  function ensure(n){for(let k=Math.max(0,n-3);k<=n+6;k++)if(!plats[k])makePlat(k);}
  function begin(){if(!ready&&!build())return;plats.forEach(p=>p&&scene.remove(p));plats=[];if(ch)scene.remove(ch);ch=v.character(me().look);ch.scale.setScalar(.8);scene.add(ch);
    G={ca:null,floor:1,hp:3,over:false,miss:[],solved:0,need:3,time:0,tmax:0,q:null,lock:false,jump:null,bestOld:(me().stats&&me().stats.towerBest)||0,total:0};ensure(1);placeCh(0);camY=fpos(1).y+2;
    $('tov').hidden=true;startFloor(true);last=performance.now();cancelAnimationFrame(raf);loop();Music.play();}
  function placeCh(n){const p=fpos(n);ch.position.set(p.x,p.y+.15,p.z);ch.rotation.y=Math.atan2(p.x,p.z);}
  function diff(){return G.floor<4?0:G.floor<10?1:2;}
  function startFloor(first){const n=G.floor,boss=n%5===0;G.need=boss?5:3;G.solved=0;G.tmax=Math.max(14,(boss?44:32)-n*0.8);G.time=G.tmax;ensure(n);
    if(first){placeCh(n-1);jumpTo(n,()=>{big(`${n}층`,boss?'보스 층! 5문제':'3문제를 풀어요');nextQ();});}else nextQ();hud();}
  function hud(){$('tFloor').textContent=`${G.floor}층`;$('tDots').innerHTML=Array.from({length:G.need},(_,k)=>`<i class="${k<G.solved?'on':''}"></i>`).join('');$('tHearts').innerHTML=[0,1,2].map(k=>HEART(k<G.hp)).join('');
    $('tBest').textContent=`최고 ${Math.max(G.bestOld,G.floor-1)}층`;}
  function big(a,b){const e=$('tBig');e.innerHTML=`${a}<small>${b||''}</small>`;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');}
  function nextQ(){if(G.over)return;const q=randQ(diff());G.q=q;G.lock=false;const b=$('tq');b.hidden=false;
    b.innerHTML=`<div class="tt">${G.floor}층 · ${G.solved+1}/${G.need} · ${q.type}</div><div class="qx">${q.text}</div><div class="ch">${q.opts.map((o,i)=>`<button data-c="${i}" class="o${i}">${esc(o)}</button>`).join('')}</div><div class="tfb" id="tfb"></div>`;}
  $('tq').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b||G.lock||G.over||G.jump)return;const c=+b.dataset.c,q=G.q;
    if(!q.tr){q.tr=1;track(q.type,c===q.ans);}if(c===q.ans){G.lock=true;b.classList.add('ok');G.solved++;G.total++;chord([659,784,1047],.1,'triangle',.07,50);fx.burst(ch.position.x,ch.position.y+1.6,ch.position.z,[0xffd23f,0xb9f28c,0xffffff],14,4);hud();
      if(G.solved>=G.need){const bonus=Math.ceil(G.time);setTimeout(()=>clearFloor(bonus),350);}else setTimeout(nextQ,350);}
    else{b.classList.add('no');b.disabled=true;G.time=Math.max(0,G.time-4);beep(180,.2,'sawtooth',.06);flashIn($('tflash'),'#ff6b8a');shake=.3;G.miss.push({q:q.text,mine:q.opts[c],right:q.opts[q.ans],why:wrongWhy(q,c,true)});
      $('tfb').innerHTML=`−4초! ${wrongWhy(q,c,false)||'다시 골라 봐요.'}`;}});
  function clearFloor(bonus){if(G.over)return;$('tq').hidden=true;const n=G.floor,boss=n%5===0,pl=plats[n];chord([523,659,784,1047],.14,'triangle',.08,80);
    if(boss&&pl&&pl.userData.vl){const vl=pl.userData.vl;anim(tt=>{vl.position.y=.15+tt*3-tt*tt*9;vl.rotation.z+=.2;vl.position.x+=.05;if(tt>1.2){pl.remove(vl);return false;}});fx.burst(pl.position.x,pl.position.y+1.5,pl.position.z,[0xff8fa0,0xffd23f,0xffffff],50,8);big('보스 격파!',`남은 시간 보너스 ${bonus}`);}
    else big(`${n}층 통과!`,`남은 시간 ${bonus}초`);
    G.floor++;ensure(G.floor);setTimeout(()=>jumpTo(G.floor,()=>startFloor(false)),900);}
  function jumpTo(n,cb){const a=ch.position.clone(),b=fpos(n).add(new T.Vector3(0,.15,0));G.jump={t:0,a,b,cb};beep(520,.12,'triangle',.05);}
  function timeUp(){G.hp--;hud();shake=.6;flashIn($('tflash'),'#ff4d6d');beep(140,.4,'sawtooth',.07);$('tq').hidden=true;
    if(G.hp<=0){end();return;}big('시간 초과!','하트 -1 · 이 층을 다시 도전');G.lock=true;setTimeout(()=>{if(!G.over)startFloor(false);},1500);}
  function end(){if(G.over)return;G.over=true;Music.stop();const p=me(),fl=G.floor-1,best=Math.max(G.bestOld,fl),nb=fl>G.bestOld;if(nb)stat(p,'towerBest',fl);if(G.total>((p.stats&&p.stats.endBest)||0))stat(p,'endBest',G.total);
    const r=Math.min(10,Math.floor(fl/2)),g=award([p.id],null,{[p.id]:r});
    $('tov').innerHTML=`<div class="box"><h2>${fl}층까지 올랐어요!</h2><p>${nb?'<b style="color:#ffd23f">새 최고 기록!</b>':`최고 기록 ${best}층`} · 푼 문제 ${G.total}개</p><div class="reward"><span>${STAR(26)}+${g[p.id]||0}</span></div><p style="font-size:13px">2층마다 별 1개 (최대 10개)</p>${G.miss.length?reviewHTML(G.miss):'<p style="font-size:14px;color:#ffe27a">틀린 문제는 없었어요. 시간이 모자랐네요! 조금만 더 빨리 풀어 봐요.</p>'}<div class="row"><button class="gbtn" id="tAgain">다시 도전</button><button class="gbtn b" data-go="adv">지도로</button></div></div>`;
    $('tov').hidden=false;$('tAgain').onclick=begin;chord(nb?[659,784,1047,1319]:[523,659]);}
  function anim(fn){anims.push({fn,t:0});}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    if(!G.over&&!G.lock&&!G.jump&&G.q&&!$('tq').hidden){G.time-=dt;if(G.time<=0){G.time=0;timeUp();}}
    const te=$('tTime');if(te&&G.tmax){te.style.width=Math.max(0,G.time/G.tmax*100)+'%';te.classList.toggle('low',G.time<6);$('tTimeN').textContent=Math.ceil(G.time)+'초';}
    if(G.jump){const J=G.jump;J.t+=dt;const k=Math.min(1,J.t/.7);ch.position.lerpVectors(J.a,J.b,k);ch.position.y+=Math.sin(k*Math.PI)*2;ch.rotation.y=Math.atan2(ch.position.x,ch.position.z)+k*6.28;walkAnim(ch,true,t*2);
      if(k>=1){G.jump=null;fx.burst(ch.position.x,ch.position.y,ch.position.z,[0xffffff,0x8fe3ff],12,3);ch.rotation.y=Math.atan2(ch.position.x,ch.position.z);J.cb&&J.cb();}}
    else if(ch){walkAnim(ch,false,t);ch.position.y=fpos(G.floor-(G.jump?1:0)).y+.15+Math.abs(Math.sin(t*3))*.05;}
    for(let k=anims.length-1;k>=0;k--){const a=anims[k];a.t+=dt;if(a.fn(a.t,dt)===false)anims.splice(k,1);}
    plats.forEach((p,n)=>{if(p&&p.userData.vl){const u=p.userData.vl.userData;if(u.b)u.b.position.y=Math.abs(Math.sin(t*3+n))*.2;}});
    fx.update(dt);shake=Math.max(0,shake-dt);
    if(ch){camY+=((ch.position.y+2.4)-camY)*Math.min(1,dt*3);const a=Math.atan2(ch.position.x,ch.position.z),portrait=cv.clientHeight>cv.clientWidth,d=portrait?17:13;G.ca=(G.ca??a)+(((a+.5)-(G.ca??a)+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,dt*2);
      cam.position.set(Math.sin(G.ca)*d+(Math.random()-.5)*shake,camY+4.5,Math.cos(G.ca)*d);cam.lookAt(Math.sin(a)*RAD*.4,camY+(portrait?-1.2:0),Math.cos(a)*RAD*.4);}
    skyAt(G.floor);renderer.render(scene,cam);}
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=h>w?60:46;cam.updateProjectionMatrix();}
  new ResizeObserver(resize).observe(scr);
  if(/[?&]t=1/.test(location.search)){window.__tower=()=>G.q&&G.q.ans;window.__towerT=(x,f)=>{if(f)G.floor=f;G.time=x;};}
  return {show(){if(!ready&&!build())return;resize();begin();},hide(){cancelAnimationFrame(raf);Music.stop();G.over=true;}};})();
