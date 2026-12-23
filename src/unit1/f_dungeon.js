/* ================= 던전 탈출 (1~4인) ================= */
const Dungeon=(()=>{
  let v,T,ready=false,running=false,raf=0,renderer,scene,cam,pl,gl,dust,chest,lid,fx,rooms=[],torches=[],ctl=null,PL=[],D=1,N=8,stage=null;
  const L=12,cv=$('dcv'),scr=$('dungeon');let G={},shake=0,last=0,baseFov=55;
  const ROOMSETS=[[['B',5],['A',5],['C',6],['B',6],['E',6],['D',7],['A',7],['E',8]],[['B',7],['A',8],['C',8],['D',9],['E',9],['B',10],['A',11],['E',12]],[['B',10],['A',11],['C',12],['D',12],['E',13],['B',13],['A',14],['E',15]]];
  const own=(c,e,i)=>new T.MeshLambertMaterial({color:c,emissive:e,emissiveIntensity:i});
  let stat=null;
  function build(){v=getV();if(!v){$('dload').textContent='3D 그래픽을 불러오지 못했어요. 새로고침해 주세요.';return false;}T=v.T;const {box,lam,emi}=v;
    renderer=v.renderer(cv);scene=new T.Scene();scene.background=new T.Color(0x0b0f30);scene.fog=new T.Fog(0x0b0f30,15,34);cam=new T.PerspectiveCamera(55,1,.3,120);
    pl=v.lights(scene);v.env(scene,'dungeon');gl=new T.PointLight(0xffc860,1.2,9);scene.add(gl);fx=v.fxSystem(scene);stat=new T.Group();scene.add(stat);
    const tiles=(N+1)*L*11+300,fl=new T.InstancedMesh(new T.BoxGeometry(.98,.3,.98),new T.MeshLambertMaterial({map:v.tex('stone')}),tiles),mt=new T.Matrix4(),col=new T.Color();let k=0;
    for(let z=2;z>-(N*L+8);z--)for(let x=-5;x<=5;x++){if(k>=tiles)break;mt.setPosition(x,-.15-(Math.random()<.08?.04:0),z-.5);fl.setMatrixAt(k,mt);{const rm=Math.max(0,Math.min(N-1,Math.floor(-z/L))),hu=[.68,.76,.86,.95,.06,.13,.4,.52][rm%8];col.setHSL(hu,.34,((x+z)%2?.5:.46)+(Math.random()<.1?.07:0));}fl.setColorAt(k,col);k++;}
    fl.count=k;fl.userData.noCast=1;scene.add(fl);{const lv=new T.Mesh(new T.PlaneGeometry(60,N*L+60),lavaMat());lv.rotation.x=-Math.PI/2;lv.position.set(0,-1.6,-(N*L)/2);scene.add(lv);for(let i=0;i<26;i++){const s=i%2?1:-1;v.crystal(stat,s*(8+Math.random()*4),-i/26*(N*L+6),1.4+Math.random()*1.8,i%3).position.y=-1.6;}}const wlen=N*L+12,wm=lam(0x7a5fa8),wt=lam(0xb698e0),wd=lam(0x604890);
    [-6,6].forEach(x=>{box(1,1.6,wlen,wm,x,.8,-(wlen/2)+2.5,stat);box(1.08,.25,wlen,wt,x,1.72,-(wlen/2)+2.5,stat);for(let z=1;z>-wlen+3;z-=2)box(1.02,.08,.08,wd,x,.6+((z/2)%2?.5:0),z,stat);});
    box(13,1.6,1,wm,0,.8,3,stat);box(13,.25,1.08,wt,0,1.72,3,stat);
    for(let i=0;i<N;i++)buildRoom(i);
    const cz=-(N*L)-4;chest=new T.Group();box(1.6,.9,1.1,lam(0xb8742a),0,.45,0,chest);lid=new T.Group();lid.position.set(0,.9,-.55);chest.add(lid);box(1.7,.45,1.2,lam(0xd08a35),0,.22,.55,lid);box(1.72,.1,1.22,emi(0xffd23f,0xaa7700,.4),0,.02,.55,lid);
    box(.3,.3,.1,emi(0xffd23f,0xffb000,.6),0,.8,.6,chest);chest.position.set(0,0,cz);scene.add(chest);
    for(let i=0;i<7;i++)v.crystal(stat,ri(-4,4),cz-ri(2,4),.6+Math.random()*.7);box(13,1.6,1,wm,0,.8,-(N*L)-9,stat);
    const pg=new T.BufferGeometry(),pa=new Float32Array(700*3);for(let i=0;i<700;i++){pa[i*3]=(Math.random()-.5)*11;pa[i*3+1]=Math.random()*4;pa[i*3+2]=2-Math.random()*(N*L+10);}
    pg.setAttribute('position',new T.BufferAttribute(pa,3));dust=new T.Points(pg,new T.PointsMaterial({color:0x9feaff,size:.07,transparent:true,opacity:.75}));scene.add(dust);
    Bake.stat(T,stat,16);rooms.forEach(R=>Bake.stat(T,R.gate));scene.userData.tick.push(()=>rooms.forEach(R=>{const d=cam.position.z-R.gz;const s=R.slime;if(s){const far=d>34||d<-4;s.children.forEach(c=>c.visible=!far);}}));
    ready=true;$('dload').hidden=true;resize();return true;}
  function lavaMat(){const m=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`varying vec3 w;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
     void main(){vec2 p=w.xz*.5;float v=n(p+vec2(t*.15,t*.1))*.6+n(p*2.3-vec2(t*.2,0.))*.4;vec3 c=mix(vec3(.32,.06,.12),vec3(1.,.36,.08),smoothstep(.38,.56,v));c=mix(c,vec3(1.,.8,.25),smoothstep(.6,.72,v));float d=distance(w,cameraPosition);c=mix(c,vec3(.2,.09,.25),smoothstep(14.,40.,d));gl_FragColor=vec4(c,1.);}`});(scene.userData.tick=scene.userData.tick||[]).push(s=>m.uniforms.t.value=s);return m;}
  function buildRoom(i){const {box,lam,emi}=v,z0=-i*L,gz=z0-L,R={gz,pads:[],gate:new T.Group(),open:false,slime:null};
    for(let k=0;k<3;k++){v.crystal(stat,-5.3,z0-ri(1,11),.5+Math.random()*.5);v.crystal(stat,5.3,z0-ri(1,11),.5+Math.random()*.5);}
    [-1,1].forEach(s=>{box(.24,.4,.24,lam(0x5b4a3a),s*5.45,2.05,z0-6,stat);torches.push(box(.2,.3,.2,emi(0xffb347,0xff7a00,1),s*5.45,2.4,z0-6,scene));});
    v.books(stat,-4.4,z0-ri(2,10));v.books(stat,4.4,z0-ri(2,10));
    const gm=emi(0xffd23f,0xb07a00,.35);for(let x=-5;x<=5;x+=.83)box(.16,2.2,.16,gm,x,1.1,0,R.gate);box(11,.25,.3,gm,0,2.1,0,R.gate);box(11,.25,.3,gm,0,.6,0,R.gate);R.gate.position.z=gz;scene.add(R.gate);
    box(.9,2.8,.9,lam(0x8f6fc4),-5.6,1.4,gz,stat);box(.9,2.8,.9,lam(0x8f6fc4),5.6,1.4,gz,stat);box(1,.3,1,lam(0xd0b4f2),-5.6,2.9,gz,stat);box(1,.3,1,lam(0xd0b4f2),5.6,2.9,gz,stat);
    const sign=v.label(`관문 ${i+1}`,'#ffd23f','#1b1d40',2.2);sign.position.set(0,3.1,gz);scene.add(sign);
    const pc=[0x9ee9ff,0xffc4e1,0xffe27a];[-3.7,0,3.7].forEach((x,j)=>{const p=box(2.8,.22,2.4,own(pc[j],pc[j],.25),x,.11,z0-7.2,scene),ring=box(3,.08,2.6,own(0xffffff,0xffffff,.3),x,.03,z0-7.2,scene);R.pads.push({mesh:p,ring,x,z:z0-7.2,dead:false,sprite:null,base:pc[j]});});
    R.slime=v.villain('bbidak');R.slime.scale.setScalar(.72);R.slime.position.set(0,0,z0-3.8);R.slime.userData.ph=Math.random()*6;scene.add(R.slime);rooms.push(R);}
  function setQ(i){const R=rooms[i],q=makeQ(...ROOMSETS[D][i]);R.q=q;R.pads.forEach((p,j)=>{if(p.sprite){scene.remove(p.sprite);p.sprite.material.map.dispose();}p.dead=false;p.mesh.material.color.setHex(p.base);p.mesh.material.emissive.setHex(p.base);p.mesh.position.y=.11;
    p.sprite=v.label(q.opts[j],['#9ee9ff','#ffc4e1','#ffe27a'][j]);p.sprite.position.set(p.x,1.5,p.z);scene.add(p.sprite);});}
  function showQ(i){const q=rooms[i].q;$('qcard').hidden=false;$('qtype').textContent=`관문 ${i+1} · ${q.type}`;$('qtext').innerHTML=q.text;
    $('opts').innerHTML=q.opts.map((o,j)=>`<div class="opt o${j}${rooms[i].pads[j].dead?' x':''}"><b>${'가나다'[j]}</b>${esc(o)}</div>`).join('');$('gate').textContent=`${i+1}/${N}`;}
  const toast=(t,c)=>toastIn($('toast'),t,c);const solo=()=>PL.length===1;let HUM=1,CPU=0;const nm=P=>P.cpu?P.p.name:`${P.idx+1}P`;
  const RUN=1.6,RUNCD=3.5;
  function pads(){const box=$('dPads');box.innerHTML='';if(HUM<2)return;const w=scr.clientWidth,h=scr.clientHeight;
    for(let i=0;i<HUM;i++){let x,y;const right=HUM===2?(i?w:w/2):(HUM===3&&i===2?w:(i%2?w:w/2)),top=HUM>2&&(i>=2);x=right-136;y=top?h/2-200:h-215;
      const d=document.createElement('div');d.className='ppad';d.style.left=x+'px';d.style.top=y+'px';d.innerHTML=`<button data-pj="${i}" style="background:${PCOL[i]}">점프</button><button data-pr="${i}" style="background:#fff">달리기<i class="cd" id="pcd${i}"></i></button>`;box.appendChild(d);}}
  $('dPads').addEventListener('pointerdown',e=>{const j=e.target.closest('[data-pj]'),r=e.target.closest('[data-pr]');if(j){e.stopPropagation();jump(+j.dataset.pj);}if(r){e.stopPropagation();dash(+r.dataset.pr);}});
  function jump(i=0){if(!running)return;const P=PL[i];if(!P||P.cpu&&i<HUM)return;if(P.hop>0||P.hopCd>0)return;P.hop=.62;P.hopCd=.15;beep(520,.08,'triangle',.05);fx.burst(P.mesh.position.x,.1,P.mesh.position.z,[0xffffff,0xc9ccf5],8,2.5);}
  function hud(){if(solo()){$('dHearts').hidden=false;$('hearts').innerHTML=[0,1,2].map(k=>HEART(k<G.hp)).join('');$('dChips').innerHTML='';}else{$('dHearts').hidden=true;$('dChips').innerHTML=PL.map(pl=>chipHTML(pl,pl.score)).join('');}}
  const BOTS=[{n:'호랑이 봇',z:'tiger'},{n:'용 봇',z:'dragon'},{n:'토끼 봇',z:'rabbit'}];
  function begin(players,d,st,cpu=0){if(!ready&&!build())return;cpu=Math.max(0,Math.min(cpu,4-players.length));players=players.concat(Array.from({length:cpu},(_,k)=>({p:{id:'cpu'+k,name:BOTS[k].n,look:{zodiac:BOTS[k].z}},idx:players.length+k,cpu:true})));stage=st;D=d;PL.forEach(pl=>{scene.remove(pl.mesh);scene.remove(pl.blob);if(pl.tag)scene.remove(pl.tag);});
    PL=players.map((pp,i)=>{const mesh=v.character(pp.p.look);const s=players.length>1?.82:1;mesh.scale.setScalar(s);scene.add(mesh);const blob=new T.Mesh(new T.CircleGeometry(.6*s,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.35}));blob.rotation.x=-Math.PI/2;scene.add(blob);
      let tag=null;if(players.length>1){tag=v.label(pp.cpu?'컴퓨터':`${i+1}P`,PCOL[i],'#1b1d40',pp.cpu?1.6:1);scene.add(tag);}const x=players.length===1?0:-3+i*(6/(players.length-1));mesh.position.set(x,0,0);
      return Object.assign(pp,{score:0,mesh,blob,tag,vx:0,vz:0,stun:0,inv:0,jump:0,dash:0,dashCd:0,idle:0,hop:0,hopCd:0,ai:{think:1.5+Math.random(),tgt:null}});});
    HUM=PL.filter(P=>!P.cpu).length;CPU=PL.length-HUM;
    if(ctl)ctl.destroy();ctl=makeControls(scr,HUM,false);$('dActs').hidden=HUM>1;$('dashBtn').hidden=false;pads();$('hintBtn').hidden=false;
    rooms.forEach((R,i)=>{R.open=false;R.gate.position.y=0;R.firstTry=true;R.slime.visible=D===2?true:D===1?i>=2:false;});lid.rotation.x=0;
    G={miss:[],cur:0,hp:3,gems:0,hints:0,t:0,over:false,ending:0,slimeSp:[.7,.9,1.25][D]};$('hint').hidden=true;
    for(let i=0;i<N;i++)setQ(i);showQ(0);hud();$('dov').hidden=true;running=true;last=performance.now();cancelAnimationFrame(raf);loop();chord([523,659,784]);Music.play();}
  function answer(R,p,j,P){if(!P.cpu&&!R.tr){R.tr=1;track(R.q.type,j===R.q.ans,P.p);}if(j===R.q.ans){R.open=true;p.mesh.material.color.setHex(0x7dffa8);p.mesh.material.emissive.setHex(0x22aa55);P.jump=.7;P.score++;
      if(solo()&&R.firstTry){G.gems++;fx.text('보석 +1',p.x,2.6,p.z,'#9ee9ff');}if(!solo())fx.text(`${nm(P)} +1`,p.x,2.6,p.z,PCOL[P.idx]);
      fx.burst(p.x,1,p.z,[0xffd23f,0xff8fc7,0x55dcff,0xb9f28c],40,8);for(let x=-4;x<=4;x+=2)fx.burst(x,.4,R.gz,[0xffd23f,0x8796ec],6,4);shake=.25;flashIn($('dflash'),'#fff6c0');
      toast(solo()?'정답!':`${nm(P)} 정답!`,solo()?'#ffe27a':PCOL[P.idx]);chord([659,784,1047,1319],.16,'triangle',.08,70);hud();}
    else{p.dead=true;R.firstTry=false;p.mesh.material.color.setHex(0x4a4f78);p.mesh.material.emissive.setHex(0);p.mesh.position.y=-.06;p.sprite.material.opacity=.35;P.stun=1.2;
      fx.burst(p.x,.4,p.z,[0x4a4f78,0x2a2f58],18,5);if(!P.cpu){G.miss.push({q:`관문 ${G.cur+1} · ${R.q.text}`,mine:R.q.opts[j],right:R.q.opts[R.q.ans],why:wrongWhy(R.q,j,true)});const h=$('hint');h.innerHTML=`<h3 style="color:#e0569b">앗! '${'가나다'[j]}'는 답이 아니에요</h3><p>${wrongWhy(R.q,j)}</p>`+hintHTML(R.q).replace('<h3>힌트</h3>','');h.hidden=false;$('hclose').onclick=()=>{h.hidden=true;};}if(solo())hurt('다시 생각해 봐요');else{P.vz=8;toast(`${nm(P)} 어지러워!`,'#ffc4e1');beep(160,.25,'sawtooth',.07);}showQ(G.cur);}}
  function brain(P,R,dt){const A=P.ai,M=P.mesh.position;if(G.cur>=N){return norm(chest.position.x-M.x,chest.position.z-M.z);}
    if(!R)return [0,0];
    if(R.open){A.tgt=null;A.think=[2.2,1.6,1.1][D]*(.7+Math.random()*.6);return norm(-M.x*.3,-3);}
    if(R.slime.visible){const sl=R.slime.position;if(Math.abs(sl.z-M.z)<1.8&&Math.abs(sl.x-M.x)<1.6&&P.hop<=0&&Math.random()<[.02,.05,.1][D])jump(P.idx);}
    if(P.stun>0){A.tgt=null;A.think=Math.max(A.think,[1.4,1,.7][D]);return [0,0];}
    if(!A.tgt){A.think-=dt;if(A.think>0)return norm(Math.sin(G.t+P.idx)*.25,-.25);const alive=R.pads.map((p,j)=>j).filter(j=>!R.pads[j].dead),right=Math.random()<[.55,.7,.85][D];
      A.tgt=right?R.q.ans:(alive.filter(j=>j!==R.q.ans)[ri(0,Math.max(0,alive.length-2))]??R.q.ans);if(Math.random()<[.15,.3,.5][D])dash(P.idx);}
    const p=R.pads[A.tgt];if(p.dead){A.tgt=null;return [0,0];}return norm(p.x-M.x,p.z-M.z);}
  const norm=(x,z)=>{const l=Math.hypot(x,z);return l<.15?[0,0]:[x/l,z/l];};
  function hurt(msg){if(PL[0].inv>0)return;G.hp--;hud();PL[0].inv=1.4;shake=.45;beep(160,.25,'sawtooth',.07);flashIn($('dflash'),'#ff6b9a');toast(msg,'#ffc4e1');if(G.hp<=0)setTimeout(()=>end(false),500);}
  function end(win){if(G.over)return;running=false;G.over=true;Music.stop();$('qcard').hidden=true;$('hint').hidden=true;const ov=$('dov');ov.hidden=false;const mm=String(Math.floor(G.t/60)).padStart(2,'0'),ss=String(Math.floor(G.t%60)).padStart(2,'0');
    const ids=PL.filter(x=>!x.cpu).map(x=>x.p.id),sb={},gb={};let body;
    if(solo()){const s=win?1+(G.gems>=5?1:0)+(G.gems>=7?1:0):0;sb[ids[0]]=s;gb[ids[0]]=G.gems;
      body=`<h2>${win?'탐험 성공!':'다시 도전!'}</h2><p>${win?`관문 ${N}개 통과! 걸린 시간 ${mm}:${ss}`:'하트를 모두 잃었어요. 힌트를 써 가며 다시 해 봐요.'}</p>${win?`<div class="reward"><span>${[0,1,2].map(k=>k<s?STAR(26):STAR0(26)).join('')}</span><span>${GEM(22)}+${G.gems}</span></div>`:''}`;}
    else{const sorted=[...PL].sort((a,b)=>b.score-a.score);PL.forEach(x=>{sb[x.p.id]=x===sorted[0]?3:x.score>0?2:1;gb[x.p.id]=x.score;});
      body=`<h2>${nm(sorted[0])} 승리!</h2><p>정답 발판을 가장 많이 밟은 탐험가가 이겨요 · ${mm}:${ss}</p>${rankHTML(PL,x=>`${GEM(20)}${x.score} · ${STAR(18)}+%G:${x.p.id}%`)}`;}
    if(solo()&&win&&G.gems>=8)stat(PL[0].p,'dPerfect',true);const gains=award(ids,stage&&stage.id,sb,gb,{D,clear:win?(solo()?ids:CPU?PL.filter(x=>!x.cpu&&x.score>0).map(x=>x.p.id):[[...PL].sort((a,b)=>b.score-a.score)[0].p.id]):[]});body=fillGains(body,gains)+(solo()&&win?gainTxt(gains[ids[0]],sb[ids[0]]+D):'');
    ov.innerHTML=`<div class="box">${body}${reviewHTML(G.miss)}<div class="row"><button class="gbtn" id="dAgain">다시 하기</button><button class="gbtn b" data-go="adv">지도로</button></div></div>`;
    $('dAgain').onclick=()=>begin(PL.filter(x=>!x.cpu).map(x=>({p:x.p,idx:x.idx})),D,stage,CPU);if(win)chord([523,659,784,1047,1319],.22,'triangle',.08,120);}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;if(running)update(dt);else fx&&fx.update(dt);if(ready)renderer.render(scene,cam);}
  function update(dt){G.t+=dt;const s=Math.floor(G.t);$('clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
    if(G.cur!==G.hintFor){G.hintFor=G.cur;$('hint').hidden=true;}
    const R=rooms[G.cur];let lead=99;PL.forEach(P=>lead=Math.min(lead,P.mesh.position.z));
    PL.forEach((P,i)=>{let [mx,mz]=P.cpu?brain(P,R,dt):ctl.get(i);P.hopCd-=dt;const len=Math.hypot(mx,mz);if(P.stun>0){P.stun-=dt;mx*=.25;mz*=.25;}P.dash-=dt;P.dashCd-=dt;P.inv-=dt;
      const sp=(P.dash>0?9:5)*(P.cpu?[.78,.86,.95][D]:1),k=Math.min(1,dt*(len>.05?10:14));P.vx+=(mx*sp-P.vx)*k;P.vz+=(mz*sp-P.vz)*k;const M=P.mesh.position;
      M.x=Math.max(-5.1,Math.min(5.1,M.x+P.vx*dt));M.z=Math.min(2,M.z+P.vz*dt,lead+9);if(R&&!R.open)M.z=Math.max(R.gz+.8,M.z);
      for(const Q of PL)if(Q!==P){const dx=M.x-Q.mesh.position.x,dz=M.z-Q.mesh.position.z,d=Math.hypot(dx,dz);if(d<.8&&d>0){M.x+=dx/d*(.8-d)*.5;M.z+=dz/d*(.8-d)*.5;}}
      const moving=Math.hypot(P.vx,P.vz)>.4;walkAnim(P.mesh,moving,G.t+i);
      if(moving){P.idle=0;const ta=Math.atan2(P.vx,P.vz);let d=ta-P.mesh.rotation.y;while(d>Math.PI)d-=6.283;while(d<-Math.PI)d+=6.283;P.mesh.rotation.y+=d*Math.min(1,dt*14);}else{P.idle+=dt;if(P.idle>1.2)P.mesh.rotation.y+=(0-P.mesh.rotation.y)*.06;}
      P.jump=Math.max(0,P.jump-dt);P.hop=Math.max(0,P.hop-dt);M.y=P.jump>0?Math.sin((1-P.jump/.7)*Math.PI)*1.3:P.hop>0?Math.sin((1-P.hop/.62)*Math.PI)*1.7:(moving?Math.abs(Math.sin(G.t*12+i))*.1:0);if(P.hop>0){const pu=P.mesh.userData;pu.al.rotation.z=-2.4;pu.ar.rotation.z=2.4;pu.ll.rotation.x=.6;pu.lr.rotation.x=-.4;if(P.hop<.05)fx.burst(M.x,.1,M.z,[0xffffff,0xc9ccf5],6,2);}if(P.jump>0)P.mesh.rotation.y+=dt*14;
      P.mesh.rotation.z=P.stun>0?Math.sin(G.t*30)*.15:0;if(P.dash>0&&Math.random()<.6)fx.burst(M.x,.2,M.z+.3,[0xffffff,0x9ee9ff],1,1.5);
      P.mesh.visible=!(P.inv>0&&Math.floor(P.inv*12)%2);P.blob.position.set(M.x,.02,M.z);P.blob.scale.setScalar(1-M.y*.25);if(P.tag)P.tag.position.set(M.x,2.75*P.mesh.scale.x+M.y,M.z);
      if(R&&!R.open&&R.q)R.pads.forEach((p,j)=>{if(p.dead||R.open)return;if(Math.abs(M.x-p.x)<1.3&&Math.abs(M.z-p.z)<1.1&&P.stun<=0&&P.hop<=0)answer(R,p,j,P);});
      if(R&&R.slime.visible){const sl=R.slime;if(Math.abs(sl.position.x-M.x)<1.1&&Math.abs(sl.position.z-M.z)<1&&P.inv<=0&&P.stun<=0&&M.y<.7){P.vz=12;P.stun=.6;fx.burst(M.x,1,M.z,[0x8a5cff,0xffffff],14,5);if(solo())hurt('삐딱이 조심!');else{P.inv=1.2;toast(`${nm(P)} 삐딱이에게 쿵!`,'#c3a8ff');beep(160,.2,'sawtooth',.06);}}}});
    if(R&&R.open&&PL.some(P=>P.mesh.position.z<R.gz-.6)){PL.forEach(P=>{if(P.mesh.position.z>R.gz+.5){P.mesh.position.z=R.gz-.8;fx.burst(P.mesh.position.x,.5,P.mesh.position.z,[0xffffff],8,3);}});G.cur++;
      if(G.cur<N){showQ(G.cur);toast(`관문 ${G.cur+1}`);beep(880,.1,'triangle',.05);}else{$('qcard').hidden=true;$('gate').textContent='보물';toast('보물 방!','#ffe27a');}}
    const C=PL.reduce((a,P)=>[a[0]+P.mesh.position.x/PL.length,a[1]+P.mesh.position.z/PL.length],[0,0]);pl.position.set(C[0],2.4,C[1]+.6);
    if(R){gl.position.set(0,2.5,R.gz+1);gl.intensity=R.open?.4:1+Math.sin(G.t*3)*.2;}
    if(R&&!R.open)R.pads.forEach((p,j)=>{if(p.dead)return;const near=PL.some(P=>Math.hypot(P.mesh.position.x-p.x,P.mesh.position.z-p.z)<2.4);p.ring.material.emissiveIntensity=(near?.7:.3)+Math.sin(G.t*6+j)*.25;
      p.mesh.position.y+=((near?.2:.11)-p.mesh.position.y)*.2;const sc=near?1.18:1;p.sprite.scale.x+=(3.5*sc-p.sprite.scale.x)*.2;p.sprite.scale.y=p.sprite.scale.x*.215;});
    rooms.forEach(r=>{if(r.open&&r.gate.position.y<3.4){r.gate.position.y+=dt*3.2;if(Math.random()<.3)fx.burst(ri(-5,5),.2,r.gz,[0x8796ec],1,2);}
      if(r.slime.visible){const sl=r.slime,u=sl.userData;u.ph+=dt*G.slimeSp;sl.position.x=Math.sin(u.ph*.9)*4.2;const hop=Math.abs(Math.sin(u.ph*4));u.b.position.y=hop*.55;u.b.scale.set(1+(1-hop)*.15,1-(1-hop)*.15+hop*.1,1);sl.rotation.y=Math.cos(u.ph*.9)>0?Math.PI/2:-Math.PI/2;}
      r.pads.forEach(p=>{if(p.sprite)p.sprite.position.y=1.55+Math.sin(G.t*2+p.x)*.08;});});
    torches.forEach((f,i)=>{const s=.85+Math.sin(G.t*18+i*2.3)*.15+Math.random()*.08;f.scale.set(.2*s,.32*s,.2*s);if(Math.random()<.02)fx.burst(f.position.x,f.position.y+.2,f.position.z,[0xffb347,0xff7a00],1,1);});
    if(G.cur>=N&&!G.ending&&PL.some(P=>Math.hypot(P.mesh.position.x-chest.position.x,P.mesh.position.z-chest.position.z)<1.7))G.ending=1;
    if(G.ending===1){lid.rotation.x=Math.max(-1.6,lid.rotation.x-dt*3);if(Math.random()<.8)fx.burst(chest.position.x,1.2,chest.position.z,[0xffd23f,0xfff6c0,0x55dcff],3,5);if(lid.rotation.x<=-1.6){G.ending=2;chord([523,659,784,1047]);setTimeout(()=>end(true),700);}}
    else chest.rotation.y=Math.sin(G.t)*.08;
    if(HUM===1)document.querySelector('#dashBtn .cd').style.setProperty('--p',Math.max(0,PL[0].dashCd/RUNCD*100)+'%');else for(let i=0;i<HUM;i++){const c=$('pcd'+i);if(c)c.style.setProperty('--p',Math.max(0,PL[i].dashCd/RUNCD*100)+'%');}
    fx.update(dt);dust.rotation.y=Math.sin(G.t*.1)*.02;
    shake=Math.max(0,shake-dt);const portrait=cv.clientHeight>cv.clientWidth,spread=PL.length>1?Math.max(...PL.map(P=>Math.abs(P.mesh.position.z-C[1])))*.6:0,D0=Math.hypot(portrait?9.4:7.8,portrait?9.6:8.8)*CAM.z+spread*1.4,ang=(22+CAM.t*62)*Math.PI/180,cy=D0*Math.sin(ang),cz=D0*Math.cos(ang),look=(portrait?6.2:5.2)*(1-CAM.t*.55);
    const P0=PL[0],tx=C[0]*.4+(solo()?P0.vx*.08:0),tz=C[1]+cz+(solo()?P0.vz*.05:0);cam.position.x+=(tx-cam.position.x)*.1+(Math.random()-.5)*shake;cam.position.y+=(cy-cam.position.y)*.1+(Math.random()-.5)*shake;cam.position.z+=(tz-cam.position.z)*.1;cam.lookAt(C[0]*.4,0,C[1]-look);
    const fv=(solo()&&P0.dash>0?6:0)+baseFov;cam.fov+=(fv-cam.fov)*.15;
    const w=cv.clientWidth,h=cv.clientHeight,qc=$('qcard'),cr=cv.getBoundingClientRect(),top=(qc&&!qc.hidden)?qc.getBoundingClientRect().bottom-cr.top:64,tOff=Math.max(0,Math.min(h*.3,top*.5));vOff+=(tOff-vOff)*.12;if(w&&h)cam.setViewOffset(w,h,0,-vOff,w,h);cam.updateProjectionMatrix();}
  let vOff=0;const CAM0={t:.38,z:.95},CAM=Object.assign({},CAM0,DB.dcam||{});
  function camSet(a){if(a==='up')CAM.t=Math.min(1,CAM.t+.15);else if(a==='down')CAM.t=Math.max(0,CAM.t-.15);else if(a==='in')CAM.z=Math.max(.6,CAM.z-.12);else if(a==='out')CAM.z=Math.min(1.6,CAM.z+.12);else if(a==='top'){CAM.t=.9;CAM.z=1.25;}else if(a==='reset')Object.assign(CAM,CAM0);
    DB.dcam={t:CAM.t,z:CAM.z};save();beep(600+CAM.t*300,.05,'triangle',.04);}
  $('camBtn').addEventListener('click',e=>{e.stopPropagation();const p=$('camPanel'),o=p.hidden;p.hidden=!o;$('camBtn').setAttribute('aria-expanded',o);});
  $('camPanel').addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-cam]');if(b)camSet(b.dataset.cam);});
  scr.addEventListener('pointerdown',e=>{if(!e.target.closest('#camPanel,#camBtn'))$('camPanel').hidden=true;});
  addEventListener('keydown',e=>{if(VIEW!=='dungeon')return;const m={KeyQ:'up',KeyE:'down',KeyZ:'in',KeyX:'out'}[e.code];if(m)camSet(m);});
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;baseFov=h>w?Math.min(78,52+(h/w-1)*30):52;cam.fov=baseFov;cam.updateProjectionMatrix();renderer.render(scene,cam);}
  new ResizeObserver(resize).observe(scr);
  function dash(i=0){if(!running)return;const P=PL[i];if(!P||P.dashCd>0)return;P.dash=RUN;P.dashCd=RUNCD;if(!P.cpu)beep(880,.08,'triangle',.05);}
  $('dashBtn').addEventListener('click',()=>dash(0));$('jumpBtn').addEventListener('click',()=>jump(0));
  $('hintBtn').addEventListener('click',()=>{if(!running||G.cur>=N)return;const h=$('hint');if(!h.hidden){h.hidden=true;return;}G.hints++;h.innerHTML=hintHTML(rooms[G.cur].q);h.hidden=false;$('hclose').onclick=()=>{h.hidden=true;};});
  return {dash,jump,show(p){if(!ready&&!build())return;resize();if(p)begin(p.players,p.D,p.stage,p.cpu||0);else{last=performance.now();cancelAnimationFrame(raf);loop();}},
    hide(){cancelAnimationFrame(raf);Music.stop();running=false;}};
})();
