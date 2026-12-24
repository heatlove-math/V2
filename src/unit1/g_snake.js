/* ================= 숫자 뱀 (1~4인) ================= */
const Snake=(()=>{
  const cv=$('sc'),scr=$('snake'),mm=$('mm'),mx=mm.getContext('2d');
  const W=64,SP=.9,HIT=.82,UNITS3=['','만','억','조'],BODY3=['#62d44e','#2fb2ee','#ff5fa8','#ffbf1a'];
  let v,T,ready=false,renderer,scene,cam,pl,fx,unitMats={},PL=[],bots=[],orbs=[],goal=9,maxLen=16,target=100,D=1,running=false,paused=false,raf=0,last=0,t=0,boostT=0,boostCd=0,shake=0,baseFov=50,ctl=null,stage=null,timeLeft=0;
  const NAMES=['삐딱이','뒤죽이','반쪽이','시간도둑','다크몽','삐딱이 2','뒤죽이 2'],VK=['bbidak','dwijuk','half','thief','dark','bbidak','dwijuk'],BOTC=[0x8a5cff,0x2fbf9f,0xff7a59,0x3a8dff,0xe05cc0,0x00b3c7,0x9aa3e6];
  const solo=()=>PL.length===1;
  let floor=null;
  function build(){v=getV();if(!v){$('sload').textContent='3D 그래픽을 불러오지 못했어요.';return false;}T=v.T;const {box,lam}=v;renderer=v.renderer(cv);scene=new T.Scene();scene.background=new T.Color(0x0b0f30);scene.fog=new T.Fog(0x0b0f30,22,50);
    cam=new T.PerspectiveCamera(50,1,.3,200);pl=v.lights(scene);v.env(scene,'snake');fx=v.fxSystem(scene);const P=v.props;
    const n=W*W,fl=new T.InstancedMesh(new T.BoxGeometry(1,.3,1),new T.MeshLambertMaterial({map:v.tex('grass')}),n),m4=new T.Matrix4(),c=new T.Color();let k=0;
    for(let x=0;x<W;x++)for(let z=0;z<W;z++){m4.setPosition(x+.5,-.15,z+.5);fl.setMatrixAt(k,m4);c.set((x+z)%2?0x8ad873:0x7bcb68);fl.setColorAt(k++,c);}fl.userData.noCast=1;scene.add(fl);floor=fl;
    const wm=lam(0x3fa35a),wt=lam(0x62c874);[[W/2,-.5,W+2,1],[W/2,W+.5,W+2,1],[-.5,W/2,1,W],[W+.5,W/2,1,W]].forEach(([x,z,w,d])=>{box(w,1.2,d,wm,x,.6,z,scene);box(w+.06,.2,d+.06,wt,x,1.25,z,scene);});
    for(let i=0;i<14;i++)v.crystal(scene,ri(2,W-2)+Math.random(),ri(2,W-2)+Math.random(),.5+Math.random()*.6,i%4);for(let i=0;i<14;i++)P.mush(scene,ri(2,W-2)+Math.random(),ri(2,W-2)+Math.random(),.6+Math.random()*.5,[0xff5f7a,0xffa040,0x9a7bff][i%3]);{const st=[],mk=(ge,m,n2)=>{const q=new T.InstancedMesh(ge,m,n2);q.userData.shd=1;scene.add(q);return q;},fn=260,fq=mk(new T.SphereGeometry(.12,8,6),lam(0xffffff),fn);for(let i=0;i<fn;i++){m4.makeScale(1,.6,1);m4.setPosition(1+Math.random()*(W-2),.07,1+Math.random()*(W-2));fq.setMatrixAt(i,m4);c.set([0xffffff,0xffb3dc,0xffe27a,0xc9baff][i%4]);fq.setColorAt(i,c);}}for(let i=0;i<W;i+=3)[[i,-1.9],[i,W+1.9],[-1.9,i],[W+1.9,i]].forEach(([a,b])=>(Math.random()<.5?P.tree:P.pine)(scene,a+Math.random(),b,1+Math.random()*.8,[0x4fc46a,0x3fb48a,0xff9fc8,0x62c874][ri(0,3)]));for(let i=0;i<18;i++)v.books(scene,ri(3,W-3),ri(3,W-3));
    ['만','억','조'].forEach((u,i)=>{unitMats[u]=v.label(u,['#8fe3ff','#ff9fcf','#ffd166'][i],'#1b1d40',.9).material;});
    {const sg=new T.Group();scene.children.slice().forEach(c=>{if(c.isGroup)sg.add(c);});scene.add(sg);Bake.stat(T,sg,12);}
    for(let i=0;i<80;i++)orbs.push(rndOrb());ready=true;$('sload').hidden=true;resize();return true;}
  function mkSegMesh(){const g=new T.Group();g.userData.body=v.box(.82,.6,.82,v.lam(0xffffff),0,.32,0,g);g.userData.cap=v.box(.86,.08,.86,v.lam(0xffffff),0,.64,0,g);
    const top=new T.Mesh(new T.PlaneGeometry(.58,.58),v.digitMat(0));top.rotation.x=-Math.PI/2;top.position.y=.69;g.add(top);g.userData.top=top;scene.add(g);return g;}
  function mkSnake(x,z,digits,player,col,vk){const s={x,z,a:0,digits,segs:[],player,col,meshes:[],inv:0,wan:Math.random()*6,vk,name:NAMES[Math.max(0,VK.indexOf(vk))%NAMES.length]};for(let i=0;i<=digits.length;i++)s.segs.push({x:x-i*SP,z});
    s.head=player?v.character(player.p.look):v.villain(s.vk||'bbidak');s.head.scale.setScalar(player?(solo()?.9:.82):.62);scene.add(s.head);
    if(player&&!solo()){s.ring=new T.Mesh(new T.RingGeometry(.55,.75,24),new T.MeshBasicMaterial({color:new T.Color(PCOL[player.idx]),transparent:true,opacity:.85}));s.ring.rotation.x=-Math.PI/2;scene.add(s.ring);s.ptag=v.label(`${player.idx+1}P`,PCOL[player.idx],'#1b1d40',1);scene.add(s.ptag);}
    for(let i=0;i<digits.length;i++)s.meshes.push(mkSegMesh());refresh(s);return s;}
  function refresh(s){const n=s.digits.length;s.meshes.forEach((g,k)=>{const pow=n-1-k,col=BODY3[Math.floor(pow/4)],u=g.userData;u.body.material=v.lam(col);u.cap.material=v.lam(new T.Color(col).lerp(new T.Color(0xffffff),.25).getHex());u.top.material=v.digitMat(s.digits[k]);
      const need=pow%4===0&&pow>0?UNITS3[pow/4]:'';if(u.unit!==need){if(u.flag){g.remove(u.flag);u.flag=null;}if(need){u.flag=new T.Sprite(unitMats[need]);u.flag.scale.set(.9,.2,1);u.flag.position.y=1.25;u.flag.renderOrder=6;g.add(u.flag);}u.unit=need;}});
    if(!s.player)retag(s);}
  function retag(s){const n=s.digits.length,ref=solo()?PL[0].s.digits.length:0,key=n+'/'+ref;if(s.tagKey===key)return;s.tagKey=key;if(s.tag){scene.remove(s.tag);s.tag.material.map.dispose();}
    s.tag=v.label(`${s.name} · ${n}자리`,!solo()?'#ffffff':n<ref?'#b9f28c':n>ref?'#ffb3a0':'#ffffff','#1b1d40',2.4);scene.add(s.tag);}
  function killSnake(s){scene.remove(s.head);s.meshes.forEach(m=>scene.remove(m));[s.tag,s.ptag].forEach(x=>{if(x){scene.remove(x);x.material.map.dispose();}});if(s.ring)scene.remove(s.ring);}
  function rndOrb(o){o=o||{};o.x=ri(3,W-3)+Math.random();o.z=ri(3,W-3)+Math.random();o.d=ri(0,9);o.gold=Math.random()<.06;o.ph=Math.random()*6;
    if(!o.spr){o.spr=new T.Sprite(v.orbMat(0));o.spr.scale.set(1.05,1.05,1);scene.add(o.spr);o.ring=new T.Mesh(new T.RingGeometry(.3,.46,20),new T.MeshBasicMaterial({color:0x55dcff,transparent:true,opacity:.5}));o.ring.rotation.x=-Math.PI/2;scene.add(o.ring);}
    o.spr.material=v.orbMat(o.d,o.gold);o.ring.material.color.setHex(o.gold?0xffd23f:0x55dcff);o.ring.position.set(o.x,.03,o.z);return o;}
  function spawnBot(i){if(bots[i])killSnake(bots[i]);let x,z;do{x=ri(6,W-6);z=ri(6,W-6)}while(PL.some(P=>Math.hypot(x-P.s.x,z-P.s.z)<14));
    const n=ri(2,Math.min(maxLen-1,Math.max(4,goal+ri(-3,1))));const b=mkSnake(x,z,randNum(n).split('').map(Number),null,BOTC[i%BOTC.length],VK[i%VK.length]);b.name=NAMES[i%NAMES.length];b.a=Math.random()*6.28;retag(b);bots[i]=b;}
  function begin(players,d,st){if(!ready&&!build())return;stage=st;D=d;{const two=!!(st&&st.id==='snake2');v.env(scene,two?'snake2':'snake');{const c=new T.Color();let k=0;for(let x=0;x<W;x++)for(let z=0;z<W;z++)floor.setColorAt(k++,c.setHex(two?((x+z)%2?0xf7b6dc:0xd9a8f0):((x+z)%2?0x8ad873:0x7bcb68)));floor.instanceColor.needsUpdate=true;}floor.material.map=v.tex(two?'stone':'grass');}maxLen=(st&&st.maxLen&&st.maxLen[D])||[8,12,16][D];goal=Math.min([5,9,13][D],maxLen-2);target=/[?&]t=2/.test(location.search)?8:[60,100,150][D];PL.forEach(P=>killSnake(P.s));bots.forEach(killSnake);bots=[];
    PL=players.map(pp=>Object.assign(pp,{score:0,wins:0}));PL.forEach((P,i)=>{const a=i/PL.length*6.28;P.s=mkSnake(W/2+(i-(PL.length-1)/2)*2.4,W/2,[ri(1,9)],P);P.s.a=-Math.PI/2;P.s.inv=1.5;});
    for(let i=0;i<(solo()?[5,6,7][D]:3);i++)spawnBot(i);orbs.forEach(o=>rndOrb(o));t=0;boostT=boostCd=0;timeLeft=solo()?0:180;
    if(ctl)ctl.destroy();ctl=makeControls(scr,PL.length,true);$('sActs').hidden=!solo();$('snum').hidden=!solo();$('sTime').hidden=solo();$('slen').hidden=!solo();
    $('sov').hidden=true;$('sq').hidden=true;running=true;paused=false;hud();cheer(`숫자를 먹어 <b>더 큰 수</b>가 되고, 나보다 <b>작은 수</b>(초록 이름표) 악당 뱀에 부딪혀 문제를 맞히면 <b>큰 점수</b>! 목표 <b>${target}점</b>`);
    camSnap();last=performance.now();cancelAnimationFrame(raf);loop();chord([523,659,784]);Music.play();}
  const numOf=s=>s.digits.join('');
  function hud(){if(solo()){const s=PL[0].s,str=numOf(s),n=s.digits.length;
      $('snumN').innerHTML=str.split('').map((d,k)=>{const pow=n-1-k;return `<span style="color:${GCOL[Math.floor(pow/4)]}">${d}</span>${pow>0&&pow%3===0?',':''}`;}).join('');
      $('snumR').textContent=readKo(str);$('slen').innerHTML=`<b style="color:#ffd23f">${PL[0].score}</b>/${target}점 · ${n}자리`;$('sprog').style.width=Math.min(100,PL[0].score/target*100)+'%';$('sChips').innerHTML='';bots.forEach(retag);}
    else $('sChips').innerHTML=PL.map(P=>chipHTML(P,`${P.score}/${target}점`)).join('');}
  function addScore(P,n,x,z,txt){if(!running)return;P.score=Math.max(0,P.score+n);fx.text(txt||((n>0?'+':'')+n+'점'),x,2,z,n>0?(solo()?'#ffe27a':PCOL[P.idx]):'#ffc4e1',n>=10?2.2:1.4);hud();if(P.score>=target){running=false;setTimeout(()=>{running=true;end(P);},600);}}
  function cheer(html){const c=$('cheer');$('cheerT').innerHTML=html;c.classList.add('on');clearTimeout(c._t);c._t=setTimeout(()=>c.classList.remove('on'),2600);}
  function grow(P,d){const s=P.s;if(s.digits.length>=maxLen){addScore(P,1,s.x,s.z,`최대 ${maxLen}자리! +1점`);return;}const before=s.digits.length;s.digits.push(d);const tl=s.segs[s.segs.length-1];s.segs.push({x:tl.x,z:tl.z});
    const g=mkSegMesh();g.scale.setScalar(.01);g.userData.pop=0;s.meshes.push(g);refresh(s);const n=s.digits.length;hud();addScore(P,1,tl.x,tl.z,`+${d} · +1점`);
    if(solo()){if(n===5){cheer('와! <b>다섯 자리 수</b>야. 이제 <b>만의 자리</b>가 생겼어!');toastIn($('stoast'),'만의 자리!','#8fe3ff');chord([784,988,1175]);}
      else if(n===9){cheer('<b>아홉 자리 수</b>! <b>억의 자리</b>까지 왔어. 4자리씩 끊어 읽어 봐!');toastIn($('stoast'),'억의 자리!','#ff9fcf');chord([784,988,1175,1568]);}
      else if(n===13){cheer('<b>열세 자리 수</b>! 드디어 <b>조의 자리</b>야!');toastIn($('stoast'),'조의 자리!','#ffd166');chord([784,988,1175,1568,1976]);}
      else if(n>before&&Math.random()<.3)cheer(`숫자 ${d}${josa_(d,'이','가')} <b>일의 자리</b>로 들어오고, 원래 숫자들은 한 자리씩 올라갔어.`);}
    else if(n===5||n===9||n===13)toastIn($('stoast'),`${P.idx+1}P ${n===5?'만':n===9?'억':'조'}의 자리!`,PCOL[P.idx]);
    }
  function cut(P,k){const s=P.s;for(let i=0;i<k&&s.digits.length>1;i++){s.digits.pop();s.segs.pop();const g=s.meshes.pop();fx.burst(g.position.x,.5,g.position.z,[0xffffff,0x8fa8ff],10,5);scene.remove(g);}refresh(s);hud();}
  function steer(s,target,rate,dt){let d=target-s.a;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;s.a+=Math.max(-rate*dt,Math.min(rate*dt,d));}
  function moveSnake(s,sp,dt){s.x+=Math.cos(s.a)*sp*dt;s.z+=Math.sin(s.a)*sp*dt;
    if(s.x<1.2||s.x>W-1.2||s.z<1.2||s.z>W-1.2){s.x=Math.max(1.2,Math.min(W-1.2,s.x));s.z=Math.max(1.2,Math.min(W-1.2,s.z));steer(s,Math.atan2(W/2-s.z,W/2-s.x),9,dt);}
    s.segs[0].x=s.x;s.segs[0].z=s.z;for(let i=1;i<s.segs.length;i++){const p=s.segs[i-1],q=s.segs[i],dx=q.x-p.x,dz=q.z-p.z,m=Math.hypot(dx,dz)||1,Lk=i===1?SP*1.35:SP;q.x=p.x+dx/m*Lk;q.z=p.z+dz/m*Lk;}}
  function place(s,dt,speed){const h=s.head,a=s.a;h.position.set(s.x,0,s.z);let d=Math.atan2(Math.cos(a),Math.sin(a))-h.rotation.y;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;h.rotation.y+=d*Math.min(1,dt*16);
    if(s.player)walkAnim(h,speed>0,t*speed/5);else walkAnim(h,true,t*.8+s.wan);
    s.meshes.forEach((g,k)=>{const p=s.segs[k+1];g.position.set(p.x,Math.abs(Math.sin(t*7-k*.6))*.12,p.z);
      if(g.userData.pop!==undefined){g.userData.pop+=dt*4;const e=Math.min(1,g.userData.pop),sc=e<1?e*(1+Math.sin(e*Math.PI)*.5):1;g.scale.setScalar(Math.max(.01,sc));if(e>=1)delete g.userData.pop;}});
    if(s.tag)s.tag.position.set(s.x,2.25,s.z);if(s.ring)s.ring.position.set(s.x,.04,s.z);if(s.ptag)s.ptag.position.set(s.x,2.7,s.z);h.visible=!(s.inv>0&&Math.floor(s.inv*10)%2);}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(running&&!paused)update(dt);else fx&&fx.update(dt);if(ready&&PL.length)renderer.render(scene,cam);}
  function hitBody(a,b,skip){for(let k=skip;k<b.segs.length;k++)if(Math.hypot(b.segs[k].x-a.x,b.segs[k].z-a.z)<HIT)return true;return false;}
  function update(dt){t+=dt;boostT-=dt;boostCd-=dt;if(solo())document.querySelector('#boostBtn .cd').style.setProperty('--p',Math.max(0,boostCd/1.6*100)+'%');
    if(timeLeft>0){timeLeft-=dt;$('sTime').textContent=`${Math.floor(timeLeft/60)}:${String(Math.floor(timeLeft%60)).padStart(2,'0')}`;if(timeLeft<=0){end(null);return;}}
    const psp=[5,5.4,6][D];
    PL.forEach((P,i)=>{const s=P.s;s.inv-=dt;const [x,z]=ctl.get(i);if(Math.hypot(x,z)>.25)steer(s,Math.atan2(z,x),6,dt);const sp=solo()&&boostT>0?10:psp;moveSnake(s,sp,dt);place(s,dt,sp);
      if(solo()&&boostT>0&&Math.random()<.7)fx.burst(s.x-Math.cos(s.a)*.6,.3,s.z-Math.sin(s.a)*.6,[0xffffff,0x9ee9ff,0xffd23f],1,1.5);});
    const bsp=[3.2,3.8,4.6][D];bots.forEach(b=>{let tgt=null,bd=12;for(const o of orbs){const d=Math.hypot(o.x-b.x,o.z-b.z);if(d<bd){bd=d;tgt=o;}}b.wan+=dt;const ta=tgt?Math.atan2(tgt.z-b.z,tgt.x-b.x):b.a+Math.sin(b.wan)*.8;steer(b,ta,2.6,dt);moveSnake(b,bsp,dt);place(b,dt,bsp);});
    for(const o of orbs){o.ph+=dt;o.spr.position.set(o.x,.75+Math.sin(o.ph*3)*.15,o.z);o.ring.scale.setScalar(1+Math.sin(o.ph*4)*.12);let eaten=false;
      for(const P of PL){const s=P.s;if(Math.hypot(o.x-s.x,o.z-s.z)<.95){P.combo=(P.comboT>0?P.combo:0)+1;P.comboT=1.3;fx.burst(o.x,.7,o.z,o.gold?[0xffd23f,0xfff6c0]:[0x9ee9ff,0xffffff,0x55dcff],14,5);beep(620+Math.min(P.combo,10)*70,.08,'triangle',.06);
          if(o.gold)addScore(P,5,o.x,o.z,'금구슬 +5점');else grow(P,o.d);rndOrb(o);eaten=true;break;}}
      if(eaten)continue;for(const b of bots)if(Math.hypot(o.x-b.x,o.z-b.z)<.9){if(b.digits.length<maxLen-1&&Math.random()<.4){b.digits.push(o.d);const tl=b.segs[b.segs.length-1];b.segs.push({x:tl.x,z:tl.z});b.meshes.push(mkSegMesh());refresh(b);}rndOrb(o);break;}}
    PL.forEach(P=>P.comboT=(P.comboT||0)-dt);
    for(const P of PL){const s=P.s;if(s.inv>0)continue;
      for(const b of bots){if(hitBody(s,b,0)||hitBody(b,s,3)){quiz(P,b);return;}}
      for(const Q of PL)if(Q!==P&&Q.s.inv<=0&&(hitBody(s,Q.s,0))){duel(P,Q);break;}}
    fx.update(dt);camFollow(dt);}
  function duel(P,Q){const a=numOf(P.s),b=numOf(Q.s),pw=BigInt(a)>=BigInt(b),W_=pw?P:Q,L_=pw?Q:P;shake=.35;flashIn($('sflash'),'#ffffff');fx.burst((P.s.x+Q.s.x)/2,1,(P.s.z+Q.s.z)/2,[0xffffff,0xffd23f],20,7);chord([300,440,660],.12,'square',.05,70);
    const why=a.length!==b.length?`${Math.max(a.length,b.length)}자리 > ${Math.min(a.length,b.length)}자리`:'높은 자리부터 비교';W_.wins++;stat(W_.p,'duelWins');const lost=Math.min(5,L_.score);addScore(L_,-lost,L_.s.x,L_.s.z);cut(L_,1);addScore(W_,10+L_.s.digits.length,W_.s.x,W_.s.z);P.s.inv=Q.s.inv=1.6;
    const k=Math.atan2(L_.s.z-W_.s.z,L_.s.x-W_.s.x);L_.s.a=k;L_.s.x+=Math.cos(k)*1.5;L_.s.z+=Math.sin(k)*1.5;
    cheer(`<b style="color:${PCOL[W_.idx]};-webkit-text-stroke:.5px #1b1d40">${W_.idx+1}P 승!</b> ${esc(fmt(numOf(W_.s)))} &gt; ${esc(fmt(numOf(L_.s)))} · ${why}`);toastIn($('stoast'),`${W_.idx+1}P 승!`,PCOL[W_.idx]);hud();}
  function camSnap(){const c=camTarget();cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],0,c[4]);}
  function camTarget(){const portrait=cv.clientHeight>cv.clientWidth;let cx=0,cz=0;PL.forEach(P=>{cx+=P.s.x/PL.length;cz+=P.s.z/PL.length;});let spread=0;PL.forEach(P=>spread=Math.max(spread,Math.hypot(P.s.x-cx,P.s.z-cz)));
    const n=Math.max(...PL.map(P=>P.s.digits.length)),sp2=Math.min(spread,12),h=(portrait?9.5:7.5)+n*.24+sp2*(portrait?2.3:1.1),z=(portrait?8:7.5)+n*.16+sp2*(portrait?1.3:.7);return [cx,h,cz+z,cx,cz-1];}
  function camFollow(dt){const c=camTarget();shake=Math.max(0,shake-dt);const k=Math.min(1,dt*5);cam.position.x+=(c[0]-cam.position.x)*k+(Math.random()-.5)*shake;cam.position.y+=(c[1]-cam.position.y)*k;cam.position.z+=(c[2]-cam.position.z)*k+(Math.random()-.5)*shake;
    cam.lookAt(cam.position.x,0,cam.position.z-(c[2]-c[4]));pl.position.set(c[3],3,c[4]+2);const fv=baseFov+(solo()&&boostT>0?7:0);cam.fov+=(fv-cam.fov)*.12;cam.updateProjectionMatrix();}
  /* --- 부딪힘 대결 --- */
  function quiz(P,b){paused=true;shake=.4;flashIn($('sflash'),'#ffffff');const s=P.s;fx.burst((s.x+b.x)/2,1,(s.z+b.z)/2,[0xffffff,0xffd23f,0xff9fcf],24,7);chord([300,220],.15,'square',.06,90);
    const mine=numOf(s),theirs=numOf(b),bigger=BigInt(mine)>BigInt(theirs)?'me':'them',readType=bigger==='me'&&theirs.length>=4&&Math.random()<.6;let q;
    if(readType){const o=pick3(theirs,[()=>moveZero(theirs),()=>changeDigit(theirs)]);q={title:`사냥 찬스! ${b.name} 뱀의 수를 바르게 읽으면 잡을 수 있어요.`,choices:o.map(readKo),ans:o.indexOf(theirs)};}
    else q={title:bigger==='me'?`사냥 찬스! 누구의 수가 더 큰지 맞히면 ${b.name} 뱀을 잡아요.`:`위험! 더 큰 뱀이에요. 누구의 수가 더 큰지 맞혀야 피할 수 있어요.`,choices:[`${solo()?'내':(P.idx+1)+'P'} 뱀의 수가 더 커요`,`${b.name} 뱀의 수가 더 커요`],ans:bigger==='me'?0:1};
    const box=$('sq');box.hidden=false;delete box.dataset.done;
    box.innerHTML=`<div class="card">${solo()?'':`<div class="who" style="background:${PCOL[P.idx]}"><img src="${thumbOf(P.p)}" alt="">${P.idx+1}P ${esc(P.p.name)} 차례</div>`}<h3>${bigger==='me'?'사냥 찬스!':'위험! 큰 뱀'}</h3><p style="margin:2px 0 0;font-weight:800">${esc(q.title)}</p>
      <div class="vs"><div style="background:#d9f7ff">${solo()?'내':(P.idx+1)+'P'} 뱀 · ${mine.length}자리<b>${fmt(mine)}</b></div><div style="background:#f0e6ff">${esc(b.name)} 뱀 · ${theirs.length}자리<b>${fmt(theirs)}</b></div></div>
      <div class="ch">${q.choices.map((c,i)=>`<button data-c="${i}" style="background:${['#9ee9ff','#ffc4e1','#ffe27a'][i]}">${esc(c)}</button>`).join('')}</div><div id="sexp"></div></div>`;
    box.querySelectorAll('[data-c]').forEach(btn=>btn.onclick=()=>{if(box.dataset.done)return;box.dataset.done=1;const ok=+btn.dataset.c===q.ans;
      box.querySelectorAll('[data-c]').forEach((x,i)=>{x.disabled=true;if(i===q.ans)x.style.outline='4px solid #2fbf6f';else if(x===btn)x.style.opacity=.45;});
      let why;if(mine.length!==theirs.length)why=`자릿수가 ${mine.length>theirs.length?'내 뱀':'상대 뱀'} 쪽이 더 많으니 <b>${bigger==='me'?'내 뱀':'상대 뱀'}</b>의 수가 더 커요.`;
      else{let j=0;while(j<mine.length-1&&mine[j]===theirs[j])j++;why=`자릿수가 같아서 높은 자리부터 비교하면 <b>${placeName(mine.length-1-j)}의 자리</b>에서 ${mine[j]}와 ${theirs[j]}가 달라요.`;}
      let res,act;
      if(ok&&bigger==='me'){const pts=10+theirs.length*2;res=`정답! 내 수가 더 커서 이겼어요. <span style="color:#e0569b">+${pts}점</span>, 상대 뱀의 맨 앞 숫자도 얻어요.`;act=()=>{P.wins++;stat(P.p,'duelWins');addScore(P,pts,s.x,s.z,`승리 +${pts}점`);fx.burst(b.x,1,b.z,[0xffd23f,0xff9fcf,0x8fe3ff,0xb9f28c],50,9);toastIn($('stoast'),'승리!','#ffe27a');const d=b.digits[0];spawnBot(bots.indexOf(b));grow(P,d);};}
      else if(ok){res='정답! 상대가 더 커서 잡을 순 없지만 무사히 피했어요. 나보다 <b>작은 수</b>의 뱀을 노려 봐요!';act=()=>{toastIn($('stoast'),'휴, 피했다!','#9ee9ff');};}
      else if(bigger==='me'){res='아쉬워요! 문제를 틀려서 놓쳤어요. 점수는 그대로예요.';act=()=>{toastIn($('stoast'),'놓쳤다!','#ffc4e1');};}
      else{res='아쉬워요! 큰 뱀에게 <span style="color:#e0569b">5점</span>을 빼앗기고 수도 <b>한 자리</b> 잃었어요.';act=()=>{cut(P,1);addScore(P,-5,s.x,s.z);toastIn($('stoast'),'-5점 · 한 자리 잃음','#ffc4e1');};}
      ok?chord([659,784,1047],.14,'triangle',.08,70):beep(180,.25,'sawtooth',.07);
      $('sexp').innerHTML=`<div class="exp"><b>${res}</b><br><b>${esc(b.name)} 뱀</b>: ${esc(readKo(theirs))}<br>${why}</div><button class="gbtn go" id="sgo">계속하기</button>`;
      $('sgo').onclick=()=>{box.hidden=true;act();const k=Math.atan2(s.z-b.z,s.x-b.x);s.a=k;s.x+=Math.cos(k)*1.4;s.z+=Math.sin(k)*1.4;s.inv=2;paused=false;last=performance.now();hud();};});}
  function end(winner){if(!running)return;running=false;Music.stop();const ov=$('sov');ov.hidden=false;const ids=PL.map(P=>P.p.id),sb={},gb={};let body,clr=ids;
    if(solo()){const P=PL[0],s=numOf(P.s),st=[1,2,3][D];sb[ids[0]]=st;gb[ids[0]]=P.wins+1;fx.burst(P.s.x,1.5,P.s.z,[0xffd23f,0xff9fcf,0x8fe3ff,0xb9f28c],80,10);
      body=`<h2>목표 달성!</h2><p style="font-family:Jua;font-size:40px;color:#fff;margin:2px 0">${P.score}점</p><p>큰 수 대결 승리 <b style="color:#b9f28c">${P.wins}번</b> · 내 뱀은 <b>${P.s.digits.length}자리 수</b></p><p style="font-family:Jua;font-size:22px;color:#fff;word-break:break-all;margin:6px 0">${fmt(s)}</p><p style="color:var(--gold);font-weight:800">${esc(readKo(s))}</p>
        <div class="reward"><span>${[0,1,2].map(k=>k<st?STAR(26):STAR0(26)).join('')}</span><span>${GEM(22)}+${P.wins+1}</span></div><p style="font-size:13px">난이도가 높을수록 별을 더 받아요</p>`;}
    else{const sorted=[...PL].sort((a,b)=>b.score-a.score),win=winner||sorted[0];PL.forEach(P=>{sb[P.p.id]=P===win?3:2;gb[P.p.id]=P.wins;});
      body=`<h2>${win.idx+1}P 승리!</h2><p>${winner?`가장 먼저 ${target}점에 도착했어요!`:'시간 끝! 점수가 가장 높은 사람이 이겨요.'}</p>${rankHTML(PL,P=>`${P.score}점 · ${STAR(18)}+%G:${P.p.id}%`)}`;clr=winner?[winner.p.id]:[];}
    const gains=award(ids,stage&&stage.id,sb,gb,{D,clear:clr});body=fillGains(body,gains)+(solo()?gainTxt(gains[ids[0]],sb[ids[0]]+D):'');ov.innerHTML=`<div class="box">${body}<div class="row"><button class="gbtn" id="sAgain">다시 하기</button><button class="gbtn b" data-go="adv">지도로</button></div></div>`;
    $('sAgain').onclick=()=>begin(PL.map(P=>({p:P.p,idx:P.idx})),D,stage);chord([523,659,784,1047,1319],.22,'triangle',.08,120);}
  function drawMap(){mx.clearRect(0,0,172,172);const k=172/W;mx.fillStyle='#55dcff55';orbs.forEach(o=>mx.fillRect(o.x*k-1,o.z*k-1,3,3));
    bots.forEach(b=>{mx.fillStyle='#'+new T.Color(b.col).getHexString();mx.beginPath();mx.arc(b.x*k,b.z*k,6,0,6.3);mx.fill();});PL.forEach(P=>{mx.fillStyle=solo()?'#ffd23f':PCOL[P.idx];mx.strokeStyle='#fff';mx.lineWidth=2;mx.beginPath();mx.arc(P.s.x*k,P.s.z*k,8,0,6.3);mx.fill();mx.stroke();});}
  setInterval(()=>{if(running&&!paused&&VIEW==='snake')drawMap();},250);
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;baseFov=h>w?Math.min(72,48+(h/w-1)*26):48;cam.fov=baseFov;cam.updateProjectionMatrix();}
  new ResizeObserver(resize).observe(scr);
  function boost(){if(!running||paused||!solo()||boostCd>0)return;boostT=.6;boostCd=1.6;beep(880,.08,'triangle',.05);}
  $('boostBtn').addEventListener('click',boost);
  if(/[?&]t=/.test(location.search))window.__snake=big=>{const n=PL[0].s.digits.length,b=bots.slice().sort((x,y)=>(big?y.digits.length-x.digits.length:x.digits.length-y.digits.length))[0];quiz(PL[0],b);return [n,b.digits.length];};
  return {boost,show(p){if(!ready&&!build())return;resize();if(p)begin(p.players,p.D,p.stage);else{last=performance.now();cancelAnimationFrame(raf);loop();}},hide(){cancelAnimationFrame(raf);Music.stop();running=false;}};
})();
