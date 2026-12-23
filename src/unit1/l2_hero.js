/* ================= 내 캐릭터 연기: 성공·결과 화면에서 살아 움직이기 ================= */
const Hero=(()=>{let v,T,r,sc,cam,cv,ch=null,key='',look=null,plan=[],pi=0,pt=0,raf=0,last=0,t=0,fxs=[],sh;
  const WIN3=['jump','cheer','dance','pump','wave'],WIN=['jump','clap','wave','pump'],LOSE=['slump','pump','nod'],HELLO=['wave','nod','clap','wave','jump'],D={jump:1.5,cheer:1.6,dance:2.2,pump:1.4,wave:1.7,clap:1.5,slump:2,nod:1.3};
  const F={jump:['happy','grin'],cheer:['star','grin'],dance:['happy','grin'],pump:['brave','teeth'],wave:['wink','grin'],clap:['happy','grin'],slump:['sad','frown'],nod:['sparkle','smile']};
  function init(){if(r)return true;v=getV();if(!v)return false;T=v.T;cv=document.createElement('canvas');cv.className='hcv';cv.setAttribute('role','img');
    try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});}catch(e){return false;}r.setPixelRatio(Math.min(devicePixelRatio||1,2));sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x7a78c8,.7));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(1.5,4,5);sc.add(d);
    cam=new T.PerspectiveCamera(30,1,.1,30);sh=new T.Mesh(new T.CircleGeometry(.8,28),new T.MeshBasicMaterial({color:0x5a3c00,transparent:true,opacity:.25,depthWrite:false}));sh.rotation.x=-Math.PI/2;sc.add(sh);
    const st=new T.Shape();for(let i=0;i<10;i++){const q=i%2?.07:.17,a=Math.PI/2+i*Math.PI/5;st[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q);}const g=new T.ShapeGeometry(st);for(let i=0;i<9;i++){const m=new T.Mesh(g,new T.MeshBasicMaterial({color:[0xffb400,0xff5fa8,0x2fb2ee][i%3],side:T.DoubleSide,transparent:true}));sc.add(m);fxs.push(m);}return true;}
  function size(){const w=cv.clientWidth||200,h=cv.clientHeight||190;r.setSize(w,h,false);cam.aspect=w/h;cam.position.set(0,1.75,6.7);cam.lookAt(0,1.52,0);cam.updateProjectionMatrix();}
  function mood(k){const u=ch.userData,f=F[k];if(!u.face)return;const none=u.mouth==='none';u.face.material=v.faceMat(f[0],none?'none':f[1],u.ec||'purple');}
  function mount(el,lk,kind){if(!el||!init())return false;look=normLook(lk);const k=lookKey(look);if(k!==key){if(ch){sc.remove(ch);Bake.free(ch);}ch=v.character(look);sc.add(ch);key=k;}
    el.innerHTML='';el.appendChild(cv);cv.setAttribute('aria-label','내 캐릭터');plan=kind==='hello'?HELLO:kind==='lose'?LOSE:kind==='win3'?WIN3:WIN;pi=0;pt=0;fxs.forEach(m=>m.visible=kind!=='lose'&&kind!=='hello');mood(plan[0]);size();requestAnimationFrame(()=>cv.isConnected&&size());if(!raf){last=performance.now();loop();}return true;}
  const S=x=>Math.sin(x),ab=Math.abs,cl=x=>Math.max(0,Math.min(1,x));
  function loop(){if(!cv.isConnected||!cv.offsetParent&&!cv.closest('.mpop')){raf=0;return;}raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;pt+=dt;
    if(pt>D[plan[pi]]){pt=0;pi=pi+1>=plan.length?(plan===LOSE?1:0):pi+1;mood(plan[pi]);}
    const k=plan[pi],d=D[k],p=pt/d,e=cl(pt*6)*cl((d-pt)*6),u=ch.userData,g=ch,z=(o,x=0,y=0,q=0)=>o&&o.rotation.set(x,y,q);
    let y=0,sq=1+S(t*3)*.012,ry=0,rz=0,al=[0,0,-.1],ar=[0,0,.1],hx=0,hy=0,hz=S(t*1.4)*.04,ll=0,lr=0,bx=0;
    if(k==='jump'){ // 웅크렸다가 → 높이 뛰며 한 바퀴 → 착지 반동
      const a=cl(p/.18),j=cl((p-.18)/.46),l=cl((p-.64)/.36);if(p<.18){sq=1-.2*a;al=[.7*a,0,-.3];ar=[.7*a,0,.3];}
      else if(p<.64){y=4*j*(1-j)*.72;sq=1+.16*(1-j*1.2);ry=j*Math.PI*2;al=[0,0,-2.7+S(t*26)*.15];ar=[0,0,2.7-S(t*26)*.15];ll=-.5*S(j*3.14);lr=.5*S(j*3.14);}
      else{sq=1-.22*Math.exp(-l*7)*Math.cos(l*14);al=[0,0,-2.6+1.2*l];ar=[0,0,2.6-1.2*l];}}
    else if(k==='cheer'){y=ab(S(pt*8))*.28*e;al=[0,0,-.1-2.5*e+S(pt*16)*.25*e];ar=[0,0,.1+2.5*e-S(pt*16)*.25*e];hz=S(pt*8)*.14;hx=-.12*e;sq=1+S(pt*16)*.05*e;}
    else if(k==='dance'){const s=S(pt*7);rz=s*.1*e;ry=s*.35*e;al=[-.5*e,0,-.2-(s>0?1.9:.5)*e];ar=[-.5*e,0,.2+(s<0?1.9:.5)*e];hz=-s*.2*e;y=ab(S(pt*7))*.1*e;ll=s*.4*e;lr=-s*.4*e;}
    else if(k==='pump'){const s=ab(S(pt*6.5));ar=[-.3*e,0,.15+(1.6+s*1.1)*e];al=[-.5*e,0,-.35*e];hx=-.1*s*e;y=s*.12*e;ry=-.25*e;sq=1+(s-.5)*.06*e;}
    else if(k==='wave'){ar=[0,S(pt*12)*.5*e,.1+2.5*e+S(pt*12)*.28*e];al=[0,0,-.1-.6*e];hz=-.16*e;ry=-.15*e;y=ab(S(pt*4))*.05;}
    else if(k==='clap'){const s=S(pt*15);al=[-1.45*e,0,(.12+s*.24)*e];ar=[-1.45*e,0,(-.12-s*.24)*e];hz=S(pt*5)*.1;y=ab(S(pt*7.5))*.09*e;}
    else if(k==='slump'){al=[-.25*e,0,.1*e];ar=[-.25*e,0,-.1*e];hx=.32*e;hy=S(pt*6)*.3*e*cl(2-pt);sq=1-.07*e;y=-.02;}
    else if(k==='nod'){hx=S(pt*10)*.2*e;al=[0,0,-.1];ar=[0,0,.1];}
    g.position.set(0,y,0);g.rotation.set(0,ry,rz);g.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));z(u.al,...al);z(u.ar,...ar);z(u.ll,ll);z(u.lr,lr);z(u.head,hx,hy,hz);if(u.cape)u.cape.rotation.x=.2+y*.7;if(u.tail)u.tail.rotation.y=S(t*9)*.4;if(u.wings)u.wings.forEach((w,i)=>w.rotation.y=(i?.5:-.5)+(i?1:-1)*S(t*14)*.25);
    sh.scale.setScalar(1-Math.min(.5,y*.4));sh.position.y=.01;
    fxs.forEach((m,i)=>{const q=(t*.55+i/9)%1,a=i*2.4;m.position.set(Math.cos(a)*(.85+q*.5),.7+q*2.5+S(a)*.3,-.6);m.rotation.set(0,S(t*3+i)*.9,t*2+i);m.scale.setScalar(S(q*Math.PI)*(plan===WIN3?1.25:.9)+.001);});
    r.render(sc,cam);}
  /* 게임 결과 창이 열리면 맨 위에 캐릭터를 세운다 */
  function onOv(ov){if(ov.hidden){return;}const box=ov.querySelector('.box'),h=box&&box.querySelector('h2');if(!h||box.querySelector('.hero'))return;const tx=h.textContent,pls=ov.id==='tov'?[]:LASTP,m=/(\d)P/.exec(tx);
    const cpuWin=/승리/.test(tx)&&!m&&pls.length===1&&/컴퓨터|봇/.test(tx);let who=m&&pls[+m[1]-1]?pls[+m[1]-1].p:pls[0]&&pls.length===1?pls[0].p:null;if(!who&&pls.length)who=(pls.find(x=>tx.includes(x.p.name))||pls[0]).p;who=who||me();
    const lose=cpuWin||/다시|아쉬|^0층/.test(tx.trim()),el=document.createElement('div');el.className='hero';box.insertBefore(el,box.firstChild);if(!mount(el,who.look,lose?'lose':'win3'))el.remove();}
  document.querySelectorAll('.ov').forEach(ov=>new MutationObserver(()=>onOv(ov)).observe(ov,{attributes:true,attributeFilter:['hidden'],childList:true}));
  return {mount,get pose(){return plan[pi];}};})();
