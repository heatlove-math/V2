
/* ================= 1차시 게임 · 10000 낚시터 (1~4인) ================= */
const Fish=(()=>{
  const cv=$('fcv'),scr=$('fish');let fxs=[];let v,T,ready=false,renderer,scene,cam,fx,water,dwi,raf=0,last=0,t=0,PL=[],D=0,stage=null,G={},fishes=[],ripples=[],halfW=5,shake=0;
  const POOL=[
    {t:[['10000'],['만'],['일만'],['1000이 10개'],['9999보다 1 큰 수']],f:[['1000',1000],['100',100],['천',1000],['9999',9999],['100000',100000],['십만',100000]]},
    {t:[['1000이 10개'],['9999보다 1 큰 수'],['9990보다 10 큰 수'],['9900보다 100 큰 수'],['9000보다 1000 큰 수'],['만'],['일만']],f:[['1000이 100개',100000],['9999보다 10 큰 수',10009],['9000보다 100 큰 수',9100],['십만',100000],['100이 10개',1000],['9999',9999]]},
    {t:[['100이 100개'],['10이 1000개'],['9990보다 10 큰 수'],['9900보다 100 큰 수'],['9999보다 1 큰 수'],['1000이 10개'],['일만']],f:[['100이 10개',1000],['10이 100개',1000],['9990보다 1 큰 수',9991],['9900보다 10 큰 수',9910],['9999보다 10 큰 수',10009],['1000이 100개',100000],['9000보다 100 큰 수',9100]]}];
  const FCOL=[0xff8fc7,0xffb347,0x7bd64a,0x55dcff,0xb48cff,0xffd23f];
  const SPAWN=[1.7,1.3,1.0],SPEED=[1.5,2.0,2.7],TIME=/[?&]t=2/.test(location.search)?12:60;
  function build(){v=getV();if(!v){$('fload').textContent='3D 그래픽을 불러오지 못했어요.';return false;}T=v.T;const {rb,toon,emi}=v;renderer=v.renderer(cv);scene=new T.Scene();scene.background=new T.Color(0x0a1238);scene.fog=new T.Fog(0x0a1238,18,40);
    cam=new T.PerspectiveCamera(50,1,.3,100);v.lights(scene).position.set(0,5,0);v.env(scene,'fish');fx=v.fxSystem(scene);const P=v.props;
    const wg=new T.PlaneGeometry(40,26,40,26);water=new T.Mesh(wg,waterMat());water.rotation.x=-Math.PI/2;water.position.set(0,-.05,-6);scene.add(water);water.userData.base=Float32Array.from(wg.attributes.position.array);
    const deep=new T.Mesh(new T.PlaneGeometry(40,26),new T.MeshBasicMaterial({color:0x0d4a78}));deep.rotation.x=-Math.PI/2;deep.position.set(0,-1.2,-6);scene.add(deep);
    for(let i=0;i<26;i++){const sp=new T.Mesh(new T.CircleGeometry(.06+Math.random()*.08,6),new T.MeshBasicMaterial({color:0xbff4ff,transparent:true,opacity:.6}));sp.rotation.x=-Math.PI/2;sp.position.set((Math.random()-.5)*26,0,-Math.random()*16-1);sp.userData.tw=Math.random()*6;scene.add(sp);ripples.push(sp);}
    const shore=new T.Group();scene.add(shore);rb(40,1.2,6,.3,toon(0xf2cf8e),0,-.55,6.2,shore,false);rb(40,.3,1,.12,toon(0xffe2ab),0,.0,3.4,shore,false);
    for(let x=-18;x<=18;x+=1.1){const p=rb(1,.18,2.6,.06,toon(Math.round(x/1.1)%2?0xb9784a:0xa5683c),x,.12,4.6,shore,false);p.rotation.y=(Math.random()-.5)*.04;}
    for(let x=-18;x<=18;x+=4.4)rb(.32,1.2,.32,.08,toon(0x7a4a24),x,-.3,3.4,shore,false);
    const isl=(x,z,s)=>{const g=new T.Group();g.position.set(x,-.15,z);g.scale.setScalar(s);scene.add(g);P.ball(2.4,toon(0xf2cf8e),0,-.1,0,g,false,1,.16,.7);P.ball(1.8,toon(0x6fcf74),0,.12,0,g,false,1,.22,.7);palm(g,.2,0,1);palm(g,-.8,.3,.75);v.crystal(g,1.1,.3,.6,i2++%4).position.y=.2;Bake.stat(T,g);};let i2=0;function palm(par,x,z,s){const g=new T.Group();g.position.set(x,.3,z);g.scale.setScalar(s);par.add(g);for(let k=0;k<5;k++){const c=new T.Mesh(new T.CylinderGeometry(.13-k*.012,.16-k*.012,.5,8),toon(k%2?0x9a6a3e:0xb07c48));c.position.set(k*k*.035,.22+k*.45,0);c.rotation.z=-k*.07;g.add(c);}for(let k=0;k<7;k++){const a=k/7*6.28,l=P.ball(.5,toon(k%2?0x3fbf6a:0x57d47c),.6+Math.cos(a)*.55,2.35,Math.sin(a)*.55,g,false,1.25,.16,.42);l.rotation.y=-a;l.rotation.z=-.35;}P.ball(.13,toon(0x8a5a34),.5,2.2,.15,g,false);}
    isl(-7.6,-11,1.25);isl(7.4,-9,1.05);isl(-4.6,-18,.9);isl(9.5,-17,1.3);[-6,-1.5,5].forEach((x,i)=>Bake.stat(T,P.cloud(scene,x,5.5+i*.9,-24,1.5,0xffd9c8)));
    for(let i=0;i<10;i++){const lp=new T.Mesh(new T.CylinderGeometry(.35+Math.random()*.25,.4,.08,12),toon(0x2f8a4a));lp.position.set((Math.random()<.5?-1:1)*(4+Math.random()*9),0,-4-Math.random()*13);scene.add(lp);}
    
    const rock=rb(2.2,1.2,1.6,.4,toon(0x4a4f8a),0,.2,-14,scene,true);dwi=v.villain('dwijuk');dwi.scale.setScalar(.9);dwi.position.set(0,.8,-14);scene.add(dwi);rock.userData.r=1;
    ready=true;$('fload').hidden=true;resize();return true;}
  function waterMat(){const m=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:`varying vec3 w;uniform float t;vec2 h(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
       float vo(vec2 p){vec2 i=floor(p),f=fract(p);float a=8.,b=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=h(i+g);o=.5+.4*sin(t*.9+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
       void main(){float d=clamp((3.-w.z)/20.,0.,1.);vec3 c=mix(vec3(.12,.72,.78),vec3(.10,.42,.72),smoothstep(0.,.45,d));c=mix(c,vec3(.95,.58,.50),smoothstep(.5,1.,d));
        float v=vo(w.xz*vec2(.75,1.05)+vec2(sin(w.z*.6+t*.5)*.2,0.));c=mix(c,vec3(.75,.98,.98),(1.-smoothstep(.02,.09,v))*.42*(1.-d*.7));c-=.05*(1.-smoothstep(.1,.35,vo(w.xz*vec2(.75,1.05)+vec2(.18,.22)))) ;
        float s=exp(-pow((w.x-(w.z*-.12))/(1.+d*2.2),2.))*smoothstep(.18,.9,d);float g=step(.55,sin(w.z*5.+sin(w.x*3.+t*2.)*1.4+t*1.5));c=mix(c,vec3(1.,.9,.62),s*(.25+.55*g));
        float f=1.-smoothstep(.0,.5,abs(w.z-2.85+sin(w.x*2.+t)*.08));c=mix(c,vec3(.95,1.,1.),f*.7);gl_FragColor=vec4(c,.94);}`,transparent:true});(scene.userData.tick=scene.userData.tick||[]).push(s=>m.uniforms.t.value=s);return m;}
  function rod(){const g=new T.Group(),{toon}=v;const r=new T.Mesh(new T.CylinderGeometry(.035,.07,3,6),toon(0x6b3b1a));r.position.y=1.35;g.add(r);const grip=new T.Mesh(new T.CylinderGeometry(.09,.09,.5,8),toon(0x2a2236));grip.position.y=.05;g.add(grip);
    const reel=new T.Mesh(new T.CylinderGeometry(.16,.16,.12,12),toon(0xdddddd));reel.rotation.z=Math.PI/2;reel.position.set(.14,.35,0);g.add(reel);const tipm=new T.Mesh(new T.SphereGeometry(.06,8,6),toon(0xff4d6d));tipm.position.y=2.85;g.add(tipm);g.userData.tip=new T.Vector3(0,2.85,0);g.position.set(0,-.36,.08);g.rotation.x=1.88;return g;}
  function bobber(){const g=new T.Group(),{toon}=v;const a=new T.Mesh(new T.SphereGeometry(.16,12,8,0,6.3,0,Math.PI/2),toon(0xff4d6d));g.add(a);const b=new T.Mesh(new T.SphereGeometry(.16,12,8,0,6.3,Math.PI/2,Math.PI/2),toon(0xffffff));g.add(b);scene.add(g);return g;}
  function bucket(){const g=new T.Group(),{toon}=v;const b=new T.Mesh(new T.CylinderGeometry(.45,.35,.55,16,1,true),toon(0x8fa0c8));b.material.side=T.DoubleSide;b.position.y=.27;g.add(b);const bot=new T.Mesh(new T.CircleGeometry(.35,16),toon(0x5a6a98));bot.rotation.x=-Math.PI/2;bot.position.y=.02;g.add(bot);
    const rim=new T.Mesh(new T.TorusGeometry(.45,.04,6,20),toon(0xc9d4f0));rim.rotation.x=Math.PI/2;rim.position.y=.55;g.add(rim);const w=new T.Mesh(new T.CircleGeometry(.4,16),new T.MeshBasicMaterial({color:0x3a8ee8}));w.rotation.x=-Math.PI/2;w.position.y=.4;g.add(w);g.userData.n=0;scene.add(g);return g;}
  function splash(x,z,big){const m=new T.Mesh(new T.RingGeometry(.3,.42,28),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.05,z);scene.add(m);fxs.push({m,t:0,d:big?.8:.55,s:big?4:2.6});fx.burst(x,.2,z,[0xffffff,0x9ee9ff,0x55aaff],big?18:10,big?5:3.5);}
  function zoneX(i){const n=PL.length;return n===1?-1.35:-halfW*.8+(i+.5)*(halfW*1.6/n);}
  function begin(players,d,st){if(!ready&&!build())return;stage=st;D=d;PL.forEach(P=>{scene.remove(P.mesh);if(P.line)scene.remove(P.line);if(P.bob)scene.remove(P.bob);if(P.bkt)scene.remove(P.bkt);});fishes.forEach(f=>kill(f));fishes=[];
    resize();PL=players.map((pp,i)=>{const m=v.character(pp.p.look);m.scale.setScalar(.95);m.rotation.y=Math.PI;scene.add(m);const r=rod();m.userData.ar.add(r);const bob=bobber(),bkt=bucket();
      const lg=new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]);const line=new T.Line(lg,new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));scene.add(line);
      return Object.assign(pp,{score:0,combo:0,best:0,ok:0,bad:0,mesh:m,rod:r,line,bob,bkt,cast:null,stumble:0,joy:0});});
    placePlayers();G={miss:[],time:TIME,spawn:.3,over:false,started:false,count:3};drawZones();hud();$('fov').hidden=true;cam.position.set(0,6.4,9.6);
    last=performance.now();cancelAnimationFrame(raf);loop();countdown();}
  function placePlayers(){PL.forEach((P,i)=>{const x=zoneX(i);P.mesh.position.set(x,.22,4.5);P.bkt.position.set(x+1.05,.22,4.7);P.home=new T.Vector3(x+.15,0,1.6);});}
  function countdown(){const el=$('fstart');let n=3;const tick=()=>{if(VIEW!=='fish'||G.over)return;if(n>0){el.textContent=n;el.className='fstart';void el.offsetWidth;el.className='fstart go';beep(440,.1,'square',.05);n--;setTimeout(tick,700);}
      else{el.textContent='시작!';el.className='fstart';void el.offsetWidth;el.className='fstart go';beep(880,.18,'square',.06);G.started=true;Music.play();setTimeout(()=>{el.textContent='';},600);}};tick();}
  function drawZones(){const z=$('fzones');if(PL.length<2){z.innerHTML='';return;}z.innerHTML=PL.map(()=>'<i></i>').join('')+PL.map((P,i)=>`<span style="left:${(i+.5)/PL.length*100}%;background:${PCOL[P.idx]}">${P.idx+1}P</span>`).join('');}
  function hud(){if(PL.length===1){$('fScore').hidden=false;$('fScore').textContent=PL[0].score+'점';$('fChips').innerHTML='';}else{$('fScore').hidden=true;$('fChips').innerHTML=PL.map(P=>chipHTML(P,P.score)).join('');}
    const tm=$('fTime');tm.textContent=Math.ceil(Math.max(0,G.time));tm.classList.toggle('low',G.time<=10&&G.started&&!G.over);}
  function pickExpr(){const P=POOL[D],onT=fishes.filter(f=>f.ok&&!f.caught).length,want=onT===0?true:Math.random()<.45;const L=want?P.t:P.f,e=L[ri(0,L.length-1)];return {txt:e[0],ok:want,val:want?10000:e[1]};}
  function makeFish(){const {rb,toon}=v,e=pickExpr(),g=new T.Group(),col=FCOL[ri(0,FCOL.length-1)],m=toon(col),body=new T.Group();g.add(body);
    rb(1.1,.62,.5,.24,m,0,0,0,body);const tail=rb(.42,.5,.14,.06,toon(v.tint?v.tint(col,0x000000,.2):col),-.7,0,0,body);tail.rotation.z=.6;rb(.32,.22,.1,.05,toon(0xffffff),.06,.36,0,body,false);
    [1,-1].forEach(s=>{const w=new T.Mesh(new T.SphereGeometry(.1,10,8),toon(0xffffff));w.position.set(.36,.1,s*.25);body.add(w);const p=new T.Mesh(new T.SphereGeometry(.055,8,6),new T.MeshBasicMaterial({color:0x1b1d40}));p.position.set(.4,.1,s*.3);body.add(p);});
    body.scale.setScalar(1.35);const lab=v.label(e.txt,'#fffdf2','#1b1d40',4.2);lab.position.y=1.35;g.add(lab);
    const dir=Math.random()<.5?1:-1,lanes=[-.8,-2.2,-3.6,-5,-6.4],z=lanes[ri(0,4)]+Math.random()*.6,edge=halfAt(z)+2;g.position.set(-dir*edge,-.05,z);body.rotation.y=dir>0?0:Math.PI;scene.add(g);
    const f={g,body,lab,dir,z,edge,sp:SPEED[D]*(.8+Math.random()*.45)*(edge/7),ph:Math.random()*6,caught:null,...e};fishes.push(f);return f;}
  function halfAt(z){const dist=Math.hypot(cam.position.z-z,cam.position.y);return Math.tan(cam.fov*Math.PI/360)*dist*cam.aspect;}
  function kill(f){scene.remove(f.g);if(f.lab.material.map)f.lab.material.map.dispose();}
  const scrPos=(o)=>{const p=o.clone().project(cam);return {x:(p.x+1)/2*cv.clientWidth,y:(1-p.y)/2*cv.clientHeight};};
  function onTap(e){if(!G.started||G.over)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=1e9;
    fishes.forEach(f=>{if(f.caught)return;const a=scrPos(f.g.position),b=scrPos(new T.Vector3(f.g.position.x,f.g.position.y+1.35,f.g.position.z));const d=Math.min(Math.hypot(a.x-x,a.y-y),Math.hypot(b.x-x,b.y-y));if(d<bd){bd=d;best=f;}});
    if(!best||bd>Math.max(56,cv.clientWidth*.07))return;const zi=PL.length===1?0:Math.min(PL.length-1,Math.floor(x/r.width*PL.length));if(PL[zi].cast)return;catchFish(best,PL[zi]);}
  function catchFish(f,P){f.caught={P,t:0,from:f.g.position.clone()};P.cast={f,t:0,ok:f.ok,bob0:P.bob.position.clone()};beep(700,.05,'triangle',.04);if(f.ok){P.combo++;P.best=Math.max(P.best,P.combo);P.ok++;const add=10+Math.min(P.combo-1,5)*2;P.score+=add;
      chord([660+P.combo*30,880+P.combo*30],.08,'triangle',.06,50);fx.text('+'+add,f.g.position.x,1.6,f.g.position.z,'#b9f28c',2);if(P.combo>=3){const c=$('fcombo');c.textContent=`${PL.length>1?(P.idx+1)+'P ':''}콤보 ${P.combo}!`;c.classList.remove('on');void c.offsetWidth;c.classList.add('on');}}
    else{P.combo=0;P.bad++;G.miss.push({q:`물고기 '${f.txt}'`,mine:'10000이라고 낚음',right:fmt(String(f.val)),why:`${f.txt}${/^[0-9]+$/.test(f.txt)?'':'는 '+fmt(String(f.val))+'이에요.'} 10000보다 ${f.val>10000?'커요':'작아요'}.`});P.score=Math.max(0,P.score-5);f.caught.bad=true;beep(180,.2,'sawtooth',.06);flashIn($('fflash'),'#ff5f6d');shake=.3;fx.text('-5',f.g.position.x,1.6,f.g.position.z,'#ffc2c2',2);dwi.userData.laugh=1.2;
      toastIn($('ftoast'),`앗! ${f.txt}${/^[0-9]+$/.test(f.txt)?'':' = '+fmt(String(f.val))} · 10000보다 ${f.val>10000?'커요':'작아요'}`,'#ffe0e6');const ft=$('ftoast');clearTimeout(ft._t);ft._t=setTimeout(()=>ft.classList.remove('on'),2300);}
    hud();}
  function update(dt){const pos=water.geometry.attributes.position,b=water.userData.base;for(let k=0;k<pos.count;k++){const x=b[k*3],y=b[k*3+1];pos.array[k*3+2]=Math.sin(x*.6+t*1.6)*.06+Math.cos(y*.7+t*1.3)*.06;}pos.needsUpdate=true;
    ripples.forEach(s=>{s.material.opacity=.25+.35*Math.abs(Math.sin(t*1.5+s.userData.tw));});
    const du=dwi.userData;dwi.rotation.y=Math.sin(t*.8)*.3;if(du.laugh>0){du.laugh-=dt;dwi.position.y=.8+Math.abs(Math.sin(du.laugh*12))*.5;if(du.al)du.al.rotation.z=-1.6;if(du.ar)du.ar.rotation.z=1.6;}else{dwi.position.y=.8;walkAnim(dwi,false,t);}
    for(let k=fxs.length-1;k>=0;k--){const e=fxs[k];e.t+=dt;const q=e.t/e.d;e.m.scale.setScalar(1+q*e.s);e.m.material.opacity=.9*(1-q);if(q>=1){scene.remove(e.m);fxs.splice(k,1);}}
    PL.forEach(P=>{const u=P.mesh.userData;walkAnim(P.mesh,false,t);u.al.rotation.set(-.7,0,-.25);let th=-1.0+Math.sin(t*2+P.idx)*.04;P.mesh.rotation.x=0;
      const C=P.cast;let bobPos=P.home.clone();bobPos.y=Math.sin(t*3+P.idx)*.05;
      if(C){C.t+=dt;const f=C.f,fp=f.g.position;
        if(C.t<.2){th=-1.0-1.7*(C.t/.2);bobPos=null;}
        else if(C.t<.45){const k=(C.t-.2)/.25;th=-2.7+2.3*k;const tip=P.rod.localToWorld(P.rod.userData.tip.clone());bobPos=tip.clone().lerp(fp,k);bobPos.y+=Math.sin(k*Math.PI)*2.2;if(!C.hit&&k>=1){}}
        else{if(!C.hit){C.hit=1;splash(fp.x,fp.z,C.ok);beep(C.ok?520:300,.1,'sine',.06);}
          const k=Math.min(1,(C.t-.45)/(C.ok?.75:.7));
          if(C.ok){th=-0.5-1.8*k;u.al.rotation.set(-1.4*k,0,-.2);P.mesh.rotation.x=-.12*Math.sin(k*Math.PI);bobPos=fp.clone();}
          else{th=-0.6-.4*Math.sin(C.t*30)*(1-k);bobPos=k<.5?fp.clone():null;if(k>=.5&&!C.snap){C.snap=1;P.stumble=.6;beep(900,.06,'square',.04);}}
          if(k>=1){if(C.ok){P.joy=.6;const b=P.bkt;b.userData.n++;const mini=new T.Mesh(new T.BoxGeometry(.3,.14,.14),v.toon(FCOL[b.userData.n%FCOL.length]));mini.position.set((Math.random()-.5)*.3,.42+Math.min(b.userData.n,6)*.03,(Math.random()-.5)*.25);mini.rotation.y=Math.random()*3;b.add(mini);fx.burst(b.position.x,1,b.position.z,[0xffd23f,0xb9f28c,0xffffff],14,4);}
            P.cast=null;}}}
      if(P.stumble>0){P.stumble-=dt;P.mesh.rotation.x=.25*Math.sin(P.stumble/.6*Math.PI);th=-.3;}
      if(P.joy>0){P.joy-=dt;P.mesh.position.y=.22+Math.sin(P.joy/.6*Math.PI)*.35;}else P.mesh.position.y=.22;
      u.ar.rotation.set(th,0,.1);P.mesh.updateMatrixWorld(true);const tip=P.rod.localToWorld(P.rod.userData.tip.clone());
      if(bobPos){P.bob.visible=true;P.bob.position.copy(bobPos);}else{P.bob.visible=true;P.bob.position.copy(tip);}
      const sag=tip.clone().lerp(P.bob.position,.5);sag.y-=C&&C.ok&&C.t>.45?0:.35;P.line.geometry.setFromPoints([tip,sag,P.bob.position.clone()]);});
    if(G.started&&!G.over){G.time-=dt;G.spawn-=dt;if(G.spawn<=0&&fishes.length<(PL.length>2?9:7)){makeFish();G.spawn=SPAWN[D]*(PL.length>2?.75:1)*(.8+Math.random()*.4);}if(G.time<=0){G.time=0;end();}}
    for(let k=fishes.length-1;k>=0;k--){const f=fishes[k];
      if(f.caught){const c=f.caught;c.t+=dt;const P=c.P;f.body.rotation.z=Math.sin(t*30)*.35;
        if(c.t<.45){f.g.position.y=-.05+Math.sin(t*20)*.05;continue;}
        if(!c.bad){const p=Math.min(1,(c.t-.45)/.75),dst=P.bkt.position.clone().setY(.9);f.g.position.lerpVectors(c.from,dst,p);f.g.position.y+=Math.sin(p*Math.PI)*3.2;f.body.rotation.x+=dt*8;f.lab.material.opacity=Math.max(0,1-p*1.6);f.g.scale.setScalar(1-p*.55);
          if(p>=1){kill(f);fishes.splice(k,1);}}
        else{const p=Math.min(1,(c.t-.45)/.9);if(p<.4){f.g.position.y=c.from.y+Math.abs(Math.sin(p*25))*.6;f.body.rotation.y+=dt*10;}else{f.g.position.y=c.from.y-(p-.4)*2.5;f.g.position.x+=f.dir*dt*4;f.lab.material.opacity=Math.max(0,1-(p-.4)*2.2);if(!c.dove){c.dove=1;splash(f.g.position.x,f.g.position.z,false);}}
          if(p>=1){kill(f);fishes.splice(k,1);}}continue;}
      f.g.position.x+=f.dir*f.sp*dt;f.g.position.y=-.05+Math.sin(t*3+f.ph)*.07;f.body.rotation.x=Math.sin(t*6+f.ph)*.12;f.body.children[1].rotation.y=Math.sin(t*14+f.ph)*.5;
      if(Math.abs(f.g.position.x)>f.edge+.5&&Math.sign(f.g.position.x)===f.dir){kill(f);fishes.splice(k,1);}}
    fx.update(dt);}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;update(dt);if(G.started&&!G.over)hud();
    const sx=shake>0?(Math.random()-.5)*shake:0;shake=Math.max(0,shake-dt);cam.position.set(sx,6.4,9.6);cam.lookAt(0,.2,-2.6);renderer.render(scene,cam);}
  function end(){if(G.over)return;G.over=true;Music.stop();$('fTime').classList.remove('low');const ov=$('fov'),ids=PL.map(P=>P.p.id),sb={},gb={};const st=s=>s>=140?3:s>=80?2:s>=30?1:0;let body,clr=[];
    PL.forEach(P=>{gb[P.p.id]=Math.floor(P.ok/3);});
    if(PL.length===1){const P=PL[0],s=st(P.score);sb[P.p.id]=s;if(s)clr=[P.p.id];
      body=`<h2>${s?'낚시 끝!':'아쉬워요!'}</h2><p style="font-family:Jua;font-size:40px;color:#fff;margin:4px 0">${P.score}점</p><p>10000 물고기 <b style="color:#b9f28c">${P.ok}마리</b> · 실수 ${P.bad}번 · 최고 콤보 ${P.best}</p>
        <div class="reward"><span>${[0,1,2].map(k=>k<s?STAR(26):STAR0(26)).join('')}</span><span>${GEM(22)}+${gb[P.p.id]}</span></div><p style="font-size:13px">30점 별 1개 · 80점 별 2개 · 140점 별 3개</p>`;}
    else{const sorted=[...PL].sort((a,b)=>b.score-a.score),win=sorted[0];PL.forEach(P=>{sb[P.p.id]=P===win?3:Math.max(1,st(P.score));});clr=ids;stat(win.p,'duelWins');
      body=`<h2>${win.idx+1}P 승리!</h2><p>10000 물고기를 가장 많이 낚았어요!</p>${rankHTML(PL,P=>`${P.score}점 · ${STAR(18)}+%G:${P.p.id}%`)}`;}
    const gains=award(ids,stage&&stage.id,sb,gb,{D,clear:clr});body=fillGains(body,gains)+(PL.length===1&&sb[ids[0]]?gainTxt(gains[ids[0]],sb[ids[0]]+D):'');
    ov.innerHTML=`<div class="box">${body}${reviewHTML(G.miss)}<div class="row"><button class="gbtn" id="fAgain">다시 하기</button><button class="gbtn b" data-go="adv">지도로</button></div></div>`;ov.hidden=false;
    $('fAgain').onclick=()=>begin(PL.map(P=>({p:P.p,idx:P.idx})),D,stage);chord([523,659,784,1047,1319],.22,'triangle',.08,120);}
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=h>w?64:46;cam.position.set(0,6.4,9.6);cam.updateProjectionMatrix();cam.lookAt(0,.2,-2.6);
    halfW=halfAt(4.3);if(PL.length)placePlayers();fishes.forEach(f=>{f.edge=halfAt(f.z)+2;});}
  addEventListener('resize',()=>{if(VIEW==='fish')resize();});
  cv.addEventListener('pointerdown',onTap);
  if(/[?&]t=1/.test(location.search))window.__fish=()=>fishes.filter(f=>!f.caught).map(f=>{const a=scrPos(f.g.position);return {ok:f.ok,x:a.x,y:a.y};});
  return {show(p){if(!ready&&!build())return;resize();if(p)begin(p.players,p.D,p.stage);else{last=performance.now();cancelAnimationFrame(raf);loop();}},hide(){cancelAnimationFrame(raf);Music.stop();G.over=true;}};})();
