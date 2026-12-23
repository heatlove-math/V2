/* ================= 안내자: 화면 속에서 말하고 반응하는 탐정단 ================= */
const Guide=(()=>{let v,T,r,sc,cam,cv,cur=null,kind='',mood='idle',mt=0,raf=0,t=0,last=0,host=null,frame='bust',talkT=0,flap=0,open=false,gest='',gt=0,rm=0;const chars={};
  const LINES={happy:['좋았어!','정답이야!','바로 그거야!','날카로운 추리야!','최고야!'],sad:['앗, 아까워!','단서를 다시 보자!','괜찮아, 한 번 더!','음… 어디서 틀렸을까?'],wow:['자, 이번 단서!','잘 살펴봐!','같이 추리해 보자!'],cheer:['사건 해결!','대단해!']};
  const DUR={happy:1.6,sad:1.8,wow:1.3,cheer:2.6},ACT={happy:['jump','clap','fist'],sad:['slump','ponder'],wow:['point','open'],cheer:['dance']},GP={wave:'wave',point:'point',open:'open',think:'ponder',nod:'idle'};let act='idle';
  function init(){if(r)return true;v=getV();if(!v)return false;T=v.T;cv=document.createElement('canvas');cv.className='gcv';
    try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){return false;}r.setPixelRatio(Math.min(devicePixelRatio||1,2));
    sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x7a78c8,.68));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(1.5,4,5);sc.add(d);cam=new T.PerspectiveCamera(30,1,.1,30);return true;}
  function frameCam(){const w=cv.clientWidth||96,h=cv.clientHeight||96;r.setSize(w,h,false);cam.aspect=w/h;const b=kind==='bot'||GK[kind]==='bot';if(frame==='full'){cam.position.set(0,b?2.5:2.2,b?5.2:6.6);cam.lookAt(0,b?2.4:2.28,0);}else{cam.position.set(0,b?2.5:3.1,b?4.0:4.7);cam.lookAt(0,b?2.4:2.86,0);}cam.updateProjectionMatrix();}
  function mount(el,k,o={}){if(!el||!init())return false;host=el.closest('.mission')||el;frame=o.frame||'bust';const g=GK[k]||GK.bandi;
    if(kind!==g){if(cur)sc.remove(cur);cur=chars[g]||(chars[g]=v.guide(g));sc.add(cur);kind=g;v.setMood(cur,'idle');mood='idle';act='idle';}
    if(cv.parentNode!==el){el.innerHTML='';el.appendChild(cv);}requestAnimationFrame(()=>{if(cv.isConnected)frameCam();});frameCam();if(!raf){last=performance.now();loop();}return true;}
  function say(txt){if(!host||!txt||host.id==='introGuide')return;let b=host.querySelector('.gsay');if(!b){b=document.createElement('div');b.className='gsay';host.appendChild(b);}b.textContent=txt;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');}
  function react(m,txt){mood=m;mt=0;talkT=0;const A=ACT[m];act=A?A[ri(0,A.length-1)]:'idle';const L=LINES[m];say(txt||(L&&L[ri(0,L.length-1)]));}
  function talk(s){talkT=s;flap=0;}
  function gesture(g){gest=g;gt=0;}
  function loop(){if(!cv||!cv.isConnected||!cur){raf=0;return;}raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;mt+=dt;if(mood!=='idle'&&mt>DUR[mood]){mood='idle';act='idle';v.setMood(cur,'idle');}
    let y=0,ry=0;if(mood!=='idle')[y,ry]=Act5.play(cur,act,dt,t);
    else{let n='idle';if(gest){gt+=dt;if(gt>2.1)gest='';else n=GP[gest]||'idle';}[y,ry]=Act5.play(cur,n,dt,t,true);
      if(talkT>0){talkT-=dt;flap-=dt;if(cur.userData.h5)cur.userData.J.head.rotation.x+=Math.sin(t*7)*.04;if(flap<=0){open=!open;flap=open?.1+Math.random()*.07:.08+Math.random()*.1;v.setMood(cur,open?'talk':'idle');}if(talkT<=0)v.setMood(cur,'idle');}}
    if(frame!=='full')y*=.45;rm+=((gest==='wave'?-.12:.0)-rm)*.1;cur.position.set(0,y,0);cur.rotation.set(0,ry+rm+Math.sin(t*.7)*.06,0);r.render(sc,cam);}
  return {mount,react,say,talk,gesture,face(m){if(cur)v.setMood(cur,m);},cur:()=>kind||'tori'};})();
/* ================= 내 캐릭터 연기: 성공·결과 화면 ================= */
const Hero=(()=>{let v,T,r,sc,cam,cv,ch=null,key='',look=null,plan=[],pi=0,pt=0,raf=0,last=0,t=0,fxs=[],sh;
  const WIN3=['jump','cheer','dance','fist','wave'],WIN=['jump','clap','wave','fist'],LOSE=['slump','ponder','fist'],HELLO=['wave','hips','clap','fist','jump'],D={jump:1.7,cheer:1.7,dance:2.5,fist:1.5,wave:1.8,clap:1.6,slump:2.2,ponder:1.8,hips:1.8};
  function init(){if(r)return true;v=getV();if(!v)return false;T=v.T;cv=document.createElement('canvas');cv.className='hcv';cv.setAttribute('role','img');
    try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){return false;}r.setPixelRatio(Math.min(devicePixelRatio||1,2));sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x7a78c8,.7));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(1.5,4,5);sc.add(d);
    cam=new T.PerspectiveCamera(30,1,.1,40);sh=new T.Mesh(new T.CircleGeometry(.85,28),new T.MeshBasicMaterial({color:0x1a1440,transparent:true,opacity:.28,depthWrite:false}));sh.rotation.x=-Math.PI/2;sc.add(sh);
    const st=new T.Shape();for(let i=0;i<10;i++){const q=i%2?.09:.22,a=Math.PI/2+i*Math.PI/5;st[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}const g=new T.ShapeGeometry(st);for(let i=0;i<9;i++){const m=new T.Mesh(g,new T.MeshBasicMaterial({color:[0xffb400,0xff5fa8,0x2fb2ee][i%3],side:T.DoubleSide,transparent:true}));sc.add(m);fxs.push(m);}return true;}
  function size(){const w=cv.clientWidth||200,h=cv.clientHeight||190;r.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,2.6,10.8);cam.lookAt(0,2.42,0);cam.updateProjectionMatrix();}
  function mount(el,lk,kind){if(!el||!init())return false;look=norm5(lk);const k=key5(look);if(k!==key){if(ch){sc.remove(ch);Bake.free(ch);}ch=v.character(look);sc.add(ch);key=k;}
    el.innerHTML='';el.appendChild(cv);cv.setAttribute('aria-label','내 캐릭터');plan=kind==='hello'?HELLO:kind==='lose'?LOSE:kind==='win3'?WIN3:WIN;pi=0;pt=0;ch.userData.an='';fxs.forEach(m=>m.visible=kind!=='lose'&&kind!=='hello');size();requestAnimationFrame(()=>cv.isConnected&&size());if(!raf){last=performance.now();loop();}return true;}
  function loop(){if(!cv.isConnected||!cv.offsetParent&&!cv.closest('.mpop')){raf=0;return;}raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;pt+=dt;if(pt>D[plan[pi]]){pt=0;pi=pi+1>=plan.length?(plan===LOSE?1:0):pi+1;}
    const [y,ry]=Act5.play(ch,plan[pi],dt,t);ch.position.y=y;ch.rotation.y=ry+Math.sin(t*.8)*.12;sh.scale.setScalar(1-Math.min(.5,y*.3));sh.position.y=.01;
    fxs.forEach((m,i)=>{const q=(t*.55+i/9)%1,a=i*2.4;m.position.set(Math.cos(a)*(1.2+q*.7),1+q*3.2+Math.sin(a)*.3,-.8);m.rotation.set(0,Math.sin(t*3+i)*.9,t*2+i);m.scale.setScalar(Math.sin(q*Math.PI)*(plan===WIN3?1.25:.9)+.001);});r.render(sc,cam);}
  function onOv(ov){if(ov.hidden){return;}const box=ov.querySelector('.box'),h=box&&box.querySelector('h2');if(!h||box.querySelector('.hero'))return;const tx=h.textContent,pls=LASTP,m=/(\d)P/.exec(tx);let who=m&&pls[+m[1]-1]?pls[+m[1]-1].p:pls[0]&&pls.length===1?pls[0].p:null;if(!who&&pls.length)who=(pls.find(x=>tx.includes(x.p.name))||pls[0]).p;who=who||me();
    const lose=/다시|아쉬|놓/.test(tx.trim()),el=document.createElement('div');el.className='hero';box.insertBefore(el,box.firstChild);if(!mount(el,who.look5,lose?'lose':'win3'))el.remove();}
  document.querySelectorAll('.ov').forEach(ov=>new MutationObserver(()=>onOv(ov)).observe(ov,{attributes:true,attributeFilter:['hidden'],childList:true}));
  return {mount,get pose(){return plan[pi];}};})();
