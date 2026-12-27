/* ================= 3학년 틀: 꼬마 도깨비를 화면 전체에 끼운다 ================= */
const KIND5=[['rat','쥐'],['ox','소'],['tiger','호랑이'],['rabbit','토끼'],['dragon','용'],['snake','뱀'],['horse','말'],['sheep','양'],['monkey','원숭이'],['rooster','닭'],['dog','개'],['pig','돼지']];
const P3=[0,0,0,5,6,8,8,10,12,14,16],IT3=Object.fromEntries(Object.entries(DokItem.L).map(([k,L])=>[k,L.map(([id,n],i)=>({id:id||'none',n,p:P3[i]??16}))]));
const Q3={horn:'horn',hat:'hat',mask:'mask',cloth:'cloth',pk:'pants',shoes:'shoes',back:'back',bat:'bat'},CO3={top:[0xff7aa8,0xe8505a,0xffa040,0xffd04a,0x4fb87a,0x3aa8b0,0x5a8ae8,0x8a5ae0,0x5a4038,0xf4eefc],cuff:[0x7a4ad0,0xe0405a,0xffc93a,0x3a8a5a,0x3a5ac0,0xffffff],pants:[0x8ad0f0,0xf0e8ff,0xffc6d8,0x9adf9a,0x4a6ad8,0xe8604a,0xffb84a,0x6a5a8a],shoe:[0xe0406a,0x3a5ac0,0x7a3a2a,0x3a9a6a,0xffb52a,0xffffff]},CN3={top:'윗옷 색',cuff:'고름과 소매 끝 색',pants:'바지와 치마 색',shoe:'신발 색'};
function norm5(l,old){l=l||{};const z=!l.k&&old&&old.zodiac&&old.zodiac!=='none'?old.zodiac:null,pk=(L,x,d)=>L.some(q=>(q.id||q[0])===x)?x:d,f=!l.k,o={k:pk(KIND5,l.k||z,KIND5[ri(0,11)][0])};for(const q in Q3)o[q]=pk(IT3[Q3[q]],l[q],f&&q!=='mask'&&q!=='back'&&q!=='hat'?IT3[Q3[q]][ri(0,2)].id:IT3[Q3[q]][0].id);for(const q in CO3)o[q]=CO3[q].includes(l[q])?l[q]:f?CO3[q][ri(0,CO3[q].length-1)]:CO3[q][0];return o;}
const key5=l=>['k',...Object.keys(Q3),...Object.keys(CO3)].map(q=>l[q]).join('-');
const CAST5={tori:{k:'rabbit',cloth:'saekdong',hat:'none',horn:'one',bat:'wood',pk:'baji',shoes:'gomu',top:0xff7aa8,cuff:0x7a4ad0,pants:0x8ad0f0,shoe:0xe0406a,hold:'bat'},mau:{k:'rat',cloth:'durumagi',hat:'gat',mask:'glass',top:0x5a8ae8,cuff:0xffc93a,pants:0xf0e8ff,shoe:0x3a5ac0,hold:'abacus'},hoya:{k:'tiger',cloth:'baeja',horn:'two',pk:'hopi',shoes:'fur',top:0x3fae7a,cuff:0xffe08a,pants:0xffb84a,shoe:0x7a3a2a,bat:'mallet',hold:'bat',e:'brave'}};
if(TERM2){Object.assign(CAST5.tori,{cloth:'wave',hat:'shellh',bat:'shellb',pk:'wavep',shoes:'shells'});Object.assign(CAST5.mau,{cloth:'dragon',mask:'glass'});Object.assign(CAST5.hoya,{cloth:'turtlec',hat:'turtle',pk:'baji',shoes:'turtles',bat:'oar'});}
const SC3=1.24;
function G5(V,T){[Dok,DokItem,DokAct].forEach(q=>q.init(V,T));
  const no=l=>{const o={...l};for(const q of ['hat','mask','back'])if(o[q]==='none')o[q]='';return o;};
  const mk=(L,m)=>{const g=Dok.make({m:'cat',...no(L),hold:L.hold||'bat'}),o=new T.Group(),J=g.userData.J;g.scale.setScalar(SC3);o.add(g);o.userData={h5:1,g3:1,g,al:J.aL,ar:J.aR,ll:J.lL,lr:J.lR,head:J.h,body:J.b,idle:'idle',ph:Math.random()*6,jt:[g,J.root,J.lL,J.lR,J.b,J.aL,J.aR,J.aLh,J.aRh,J.h,J.t,J.bat,J.rib,J.swing,...(J.ears||[]),...(J.wings||[]),...(J.wisp||[])].filter(Boolean)};Dok.anim(g,'idle',4,1);V.fig(o,[...Object.values(Dok.FUR),...Object.values(Dok.HAIR)]);const r=Bake.joints(T,o);r.traverse(x=>{if(x.isMesh&&x.material!==V.OL&&!x.material.transparent)x.castShadow=true;});return r;};
  V.character=l=>mk(l&&CAST5[l.zodiac]?CAST5[l.zodiac]:norm5(l&&l.zodiac&&!l.k?{k:l.zodiac,...l}:l));V.zodiac=(k,l)=>V.character({k,...l});
  V.bot=()=>{const g=new T.Group(),r=Dok.lamp(),d=()=>new T.Group();r.position.y=2.35;r.scale.setScalar(1.15);g.add(r);const u=r.userData;g.userData={bot:1,r,b:u.b,arms:u.w,al:d(),ar:d(),ll:d(),lr:d(),head:d(),body:d(),ph:Math.random()*6,jt:[r,u.b,...u.w]};return Bake.joints(T,g);};
  V.guide=k=>k==='bot'?V.bot():mk(CAST5[k]||CAST5.tori);
  V.villain=()=>{const o=new T.Group(),g=Dok.dark(),d=()=>new T.Group();g.scale.setScalar(1.35);o.add(g);o.userData={dark:1,g,b:g.userData.b,hs:g.userData.h,al:d(),ar:d(),ll:d(),lr:d(),head:d(),body:d(),ph:0,act:'trick',jt:[g,g.userData.b,...g.userData.h]};return Bake.joints(T,o);};
  /* 불꽃 효과에 방망이 효과를 얹는다 */
  const f0=V.fxSystem;let deep=0;V.fxSystem=(sc,o)=>{const b=f0(sc);if(deep)return b;deep=1;const d=DokAct.fxs(sc,o||{});deep=0;return {...b,dok:d,update(dt){b.update(dt);d.update(dt);}};};}
/* 방망이 효과 붙이기: 게임에서 hitFx(X,mesh) 로 한 번 */
const batFx=(fx,m)=>{if(m&&m.userData.g&&fx&&fx.dok)m.userData.g.userData.fx=fx.dok;return m;};
/* 방망이 치기: name 은 slam·drum·spin·leap·mega·toss·twirl·oops, on 은 [시각,종류,세기] 때마다 불린다 */
const Bat3={go(m,n,on,at,sk){const g=m.userData.g;if(!g)return;g.userData.at=at||null;g.userData.on=on;m.userData.act3=n;DokAct.start(g,n);/* sk: 준비 동작을 건너뛰어 닿는 순간을 게임과 맞춘다 */if(sk){const a=g.userData.ac;a.t=sk;a.i=DokAct.KF[n].e.filter(e=>e[0]<=sk).length;}},on:m=>!!(m.userData.act3&&m.userData.g&&DokAct.busy(m.userData.g)),stop(m){m.userData.act3=null;const g=m.userData.g;if(g){g.userData.ac=null;g.userData.J.root.rotation.set(0,0,0);}}};
function mood5(ch,m){const u=ch.userData;if(!u.g3)return;u.g.userData.ov={happy:['happy','open'],sad:['sad','frown'],wow:['wow','o'],talk:['open','open'],blink:['happy','cat']}[m]||null;}
function bot5(g,dt,t,o={}){const u=g.userData,p=u.ph;u.b.position.y=Math.sin(t*2+p)*.1+(o.y||0);u.b.rotation.z=Math.sin(t*1.3+p)*.06+(o.rz||0);u.b.rotation.x=o.rx||0;u.arms.forEach((w,i)=>w.rotation.z=(i?1:-1)*((o.up?.9:.5)+Math.sin(t*(o.up?26:16))*.35));}
function dark5(m,n,dt,t){const u=m.userData,p=n==='slump'||n==='sad',q=n==='shock',w=n==='trick'||n==='idle';u.b.position.y=p?-.1:Math.abs(Math.sin(t*(q?14:1.9)))*(q?.1:.14);u.b.scale.set(1+(p?.12:Math.sin(t*2)*.02),p?.8:1+Math.sin(t*2+1)*.03,1);u.b.rotation.z=q?Math.sin(t*30)*.06:Math.sin(t*1.2)*.05;u.hs.forEach((h,i)=>{const s=i?1:-1;h.rotation.z=s*(p?-.9:q?1.6:n==='cheer'?1.4+Math.sin(t*12)*.4:.3+Math.sin(t*(w?3:5)+i)*.3);h.position.y=1.15+(q||n==='cheer'?.4:0);});return [0,0];}
function walk5(p,moving,t){const u=p.userData,dt=Math.max(.001,Math.min(.05,t-(u.wt||0)));u.wt=t;if(u.bot){bot5(p,dt,t);return;}if(u.dark){dark5(p,'trick',dt,t);return;}if(Bat3.on(p)){Dok.anim(u.g,u.act3,dt,t);return;}Dok.anim(u.g,moving?'run':u.idle,dt,t,moving?0:u.ph);}
const Act5=(()=>{const F={hello:'happy',wave:'happy',cheer:'happy',jump:'happy',dance:'happy',clap:'happy',slump:'sad',shock:'wow',ponder:'think'},ALI={hello:'wave',fly:'leap',command:'point',guard:'hips',hack:'reach',trick:'hips',spy:'ponder',lens:'reach',sneak:'run',danceL:'dance',danceR:'dance'};
  return {face(m,n){const u=m.userData;if(u.g3)mood5(m,F[n]||'idle');},
    play(m,n,dt,t,keep){const u=m.userData;if(u.an!==n){u.an=n;u.a0=t;if(!keep)this.face(m,n);}const q=t-u.a0;
      if(u.bot){const j=['cheer','jump','dance','clap'].includes(n);bot5(m,dt,t,{y:j?Math.abs(Math.sin(q*7))*.4:0,up:j||n==='hello'||n==='wave',rz:n==='slump'?.25:n==='ponder'?.2:0,rx:n==='slump'?.3:0});return [0,n==='jump'&&q<.8?q/.8*6.283:0];}
      if(u.dark)return dark5(m,n,dt,t);
      if(Bat3.on(m)){Dok.anim(u.g,u.act3,dt,t);return [0,0];}
      if(n==='fist'){if(q<dt*1.5||!u.g.userData.ac||u.g.userData.ac.p!=='twirl')DokAct.start(u.g,'twirl');Dok.anim(u.g,DokAct.busy(u.g)?'twirl':'idle',dt,t);return [0,0];}
      Dok.anim(u.g,ALI[n]||n,dt,t,n==='run'||n==='walk'||n==='sneak'?0:u.ph);return [0,0];}};})();
const Hero5={prop(){return new (getV().T.Group)();}};
/* 얼굴 사진 */
const Thumb=(()=>{let r,sc,cam,cache={};
  /* 꾸미기 조각 그림: [x, 카메라 높이, 거리, 보는 높이, 몸 돌리기] */
  const FR={k:[0,3.0,8.4,2.75,0],horn:[0,3.5,6.2,3.4,0],hat:[0,3.5,7.8,3.35,0],mask:[.1,3.0,6.6,2.85,-.25],cloth:[0,1.6,6,1.25,0],pk:[0,1.1,4.9,.75,0],shoes:[0,.8,3.6,.3,.5],back:[0,2.4,10.4,1.95,2.5],side:[0,2.4,10.4,1.95,.2],low:[0,1.4,4.8,.95,.1]};
  const cap=(k,ch,f)=>{cam.position.set(f[0],f[1],f[2]);cam.lookAt(f[0],f[3],0);ch.rotation.y=f[4];sc.add(ch);r.render(sc,cam);cache[k]=r.domElement.toDataURL('image/png');sc.remove(ch);Bake.free(ch);return cache[k];};
  function get(look,frame){const gd=look&&look.guide;if(!gd)look=norm5(look);const bo=frame==='bat',k=gd?'G'+gd:bo?'bat'+look.bat:key5(look)+(frame||'');if(cache[k])return cache[k];const v=getV();if(!v)return PENG_URI;const T=v.T;
    try{if(!r){const c=document.createElement('canvas');c.width=c.height=192;r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(192,192,false);sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x9a90d8,.8));const d=new T.DirectionalLight(0xffffff,.5);d.position.set(2,4,5);sc.add(d);cam=new T.PerspectiveCamera(26,1,.1,40);}
      if(bo){const g=new T.Group(),q=new T.Group(),b=DokItem.bat(look.bat);b.position.y=-.85;q.add(b);q.rotation.z=-.6;g.add(q);return cap(k,g,[0,.3,4.6,0,.3]);}
      const f=gd==='bot'?[0,2.5,4.6,2.35,0]:FR[frame]?(frame==='back'&&['bag','gourd'].includes(look.back)?FR.low:frame==='back'&&['fire','lantern','bubbles','fishl'].includes(look.back)?FR.side:FR[frame]):[0,3.0,6.6,2.9,-.15];return cap(k,gd?v.guide(gd):v.character(look),f);}catch(e){console.error(e);cache[k]=PENG_URI;}return cache[k];}
  const has=(l,f)=>{const n=norm5(l);return cache[f==='bat'?'bat'+n.bat:key5(n)+(f||'')];};
  return {get,has,peng:()=>get({guide:'bot'}),guide:kind=>get({guide:GK[kind]||GK.bandi})};})();
