
/* ================= 살아 움직이는 안내자 (나를 보며 말하기·표정·몸짓) ================= */
const Guide=(()=>{let v,T,r,sc,cam,cv,cur=null,kind='',mood='idle',mt=0,raf=0,t=0,last=0,blinkT=2.5,blinking=0,host=null,frame='bust',talkT=0,flap=0,mouthOpen=false,gest='',gt=0;const chars={};
  const LINES={happy:['좋았어!','정답이야!','바로 그거야!','멋져!','최고야!'],sad:['앗, 아까워!','다시 생각해 보자!','괜찮아, 한 번 더!','음… 다시 볼까?'],wow:['자, 이번 미션!','할 수 있어!','같이 해 보자!'],cheer:['해냈다!','대단해!']};
  const DUR={happy:1.5,sad:1.6,wow:1.1,cheer:2.4},GDUR={wave:2,point:1.8,open:1.8,think:2,nod:1.2};
  function init(){if(r)return true;v=getV();if(!v)return false;T=v.T;cv=document.createElement('canvas');cv.className='gcv';
    try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){return false;}r.setPixelRatio(Math.min(devicePixelRatio||1,2));
    sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x7a78c8,.68));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(1.5,4,5);sc.add(d);cam=new T.PerspectiveCamera(30,1,.1,20);return true;}
  function frameCam(){const w=cv.clientWidth||96,h=cv.clientHeight||96;r.setSize(w,h,false);cam.aspect=w/h;if(frame==='full'){cam.position.set(0,1.45,6.2);cam.lookAt(0,1.2,0);}else{cam.position.set(0,1.66,3.9);cam.lookAt(0,1.52,0);}cam.updateProjectionMatrix();}
  function mount(el,k,o={}){if(!el||!init())return false;host=el.closest('.mission')||el;frame=o.frame||'bust';
    if(kind!==k){if(cur)sc.remove(cur);cur=chars[k]||(chars[k]=v.guide(k));sc.add(cur);kind=k;v.setMood(cur,'idle');}
    if(cv.parentNode!==el){el.innerHTML='';el.appendChild(cv);}requestAnimationFrame(()=>{if(cv.isConnected)frameCam();});frameCam();if(!raf){last=performance.now();loop();}return true;}
  function say(txt){if(!host||!txt||host.id==='introGuide')return;let b=host.querySelector('.gsay');if(!b){b=document.createElement('div');b.className='gsay';host.appendChild(b);}b.textContent=txt;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');}
  function react(m,txt){mood=m;mt=0;talkT=0;if(cur)v.setMood(cur,m==='cheer'?'happy':m);const L=LINES[m];say(txt||(L&&L[ri(0,L.length-1)]));}
  function talk(sec){talkT=sec;flap=0;}
  function gesture(g){gest=g;gt=0;}
  function face(m){if(cur)v.setMood(cur,m);}
  function loop(){if(!cv||!cv.isConnected||!cur){raf=0;return;}raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;mt+=dt;
    const u=cur.userData,g=cur;g.position.set(0,0,0);g.rotation.set(0,0,0);u.head.rotation.set(0,0,0);u.al.rotation.set(0,0,-.08);u.ar.rotation.set(0,0,.08);u.body.rotation.set(0,0,0);if(u.wings)u.wings.forEach((w,i)=>w.rotation.y=(i?-1:1)*(.25+Math.sin(t*22)*.3));if(u.cape)u.cape.rotation.x=.16;if(u.orb)u.orb.rotation.y=t*.9;if(u.tail)u.tail.rotation.z=Math.sin(t*2.2)*.14;if(u.halo)u.halo.rotation.z=Math.sin(t*.9)*.06;
    if(mood!=='idle'&&mt>DUR[mood]){mood='idle';v.setMood(cur,'idle');}
    if(mood==='idle'){g.position.y=.03+Math.sin(t*2.2)*.06;u.head.rotation.z=Math.sin(t*1.1)*.05;u.head.rotation.y=Math.sin(t*.6)*.06;u.al.rotation.z=-.1-Math.sin(t*2.2)*.05;u.ar.rotation.z=.1+Math.sin(t*2.2)*.05;
      if(talkT>0){talkT-=dt;flap-=dt;u.head.rotation.x=Math.sin(t*7)*.05;u.head.rotation.z+=Math.sin(t*3.3)*.04;if(flap<=0){mouthOpen=!mouthOpen;flap=mouthOpen?.09+Math.random()*.06:.07+Math.random()*.1;v.setMood(cur,mouthOpen?'talk':'idle');}if(talkT<=0)v.setMood(cur,'idle');}
      else{blinkT-=dt;if(blinking>0){blinking-=dt;if(blinking<=0)v.setMood(cur,'idle');}else if(blinkT<=0){v.setMood(cur,'blink');blinking=.13;blinkT=2+Math.random()*2.5;}}
      if(gest){gt+=dt;const k=Math.min(1,gt*4)*Math.min(1,Math.max(0,(GDUR[gest]-gt)*3));
        if(gest==='wave'){u.ar.rotation.z=.08+2.6*k;u.ar.rotation.x=0;u.ar.rotation.y=Math.sin(gt*12)*.5*k;u.head.rotation.z+=-.12*k;g.rotation.y=-.12*k;}
        else if(gest==='point'){u.ar.rotation.x=-1.4*k;u.ar.rotation.z=.08+.5*k;u.head.rotation.y+=-.18*k;g.rotation.y=.18*k;}
        else if(gest==='open'){u.al.rotation.z=-.08-1.1*k;u.ar.rotation.z=.08+1.1*k;u.al.rotation.x=u.ar.rotation.x=-.4*k;g.position.y+=Math.abs(Math.sin(gt*5))*.06*k;}
        else if(gest==='think'){u.ar.rotation.x=-2.3*k;u.ar.rotation.z=.4*k;u.head.rotation.z+=.2*k;u.head.rotation.x=-.08*k;}
        else if(gest==='nod'){u.head.rotation.x=Math.sin(gt*10)*.18*k;}
        if(gt>GDUR[gest])gest='';}}
    else if(mood==='happy'||mood==='cheer'){const d=DUR[mood],k=1-mt/d;g.position.y=Math.abs(Math.sin(mt*(mood==='cheer'?8:7)))*.38*k;u.al.rotation.z=-2.7+Math.sin(mt*16)*.3;u.ar.rotation.z=2.7-Math.sin(mt*16)*.3;
      const spin=mood==='cheer'?1.2:.55;if(mt<spin)g.rotation.y=mt/spin*Math.PI*2;u.head.rotation.z=Math.sin(mt*10)*.12;if(u.cape)u.cape.rotation.x=.16+Math.abs(Math.sin(mt*7))*.5;}
    else if(mood==='sad'){const k=Math.max(0,1-mt/DUR.sad);u.head.rotation.y=Math.sin(mt*15)*.38*k;u.head.rotation.x=.22;g.position.y=-.04;u.body.rotation.x=.08;u.al.rotation.set(-.35,0,.22);u.ar.rotation.set(-.35,0,-.22);g.rotation.z=Math.sin(mt*15)*.03*k;}
    else if(mood==='wow'){const k=Math.min(1,mt*5);g.position.y=Math.abs(Math.sin(mt*6))*.12*(1-mt/DUR.wow);u.head.rotation.z=.25*k;u.ar.rotation.set(-2.3*k,0,.25);u.al.rotation.z=-.5*k;}
    r.render(sc,cam);}
  return {mount,react,say,talk,gesture,face,cur:()=>kind||'rat'};})();
