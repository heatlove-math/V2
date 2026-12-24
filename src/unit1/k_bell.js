
/* ================= 1차시 게임 · 만 벨 대결 (사람 1~4 + 컴퓨터) ================= */
const Bell=(()=>{
  const cv=$('bellcv'),scr=$('bell');let MODE='ten',v,T,ready=false,renderer,scene,cam,fx,raf=0,last=0,t=0,shake=0,PL=[],D=1,stage=null,G={},card=null,anims=[];
  const SEATS=[{k:'b',a:0},{k:'t',a:Math.PI},{k:'l',a:-(Math.PI-1.05)},{k:'r',a:Math.PI-1.05}];
  const BOTS=[{n:'호랑이 봇',z:'tiger'},{n:'용 봇',z:'dragon'},{n:'토끼 봇',z:'rabbit'}];
  const CARDS=[
    {t:[['10000'],['만'],['1000이 10개'],['천 원 10장'],['9999보다 1 큰 수']],f:[['1000',1000],['9999',9999],['천 원 9장',9000],['100이 10개',1000],['십만',100000],['1000이 9개',9000]]},
    {t:[['1000이 10개'],['9999보다 1 큰 수'],['9990보다 10 큰 수'],['9900보다 100 큰 수'],['오천 원 2장'],['일만'],['천 원 10장']],f:[['1000이 100개',100000],['9999보다 10 큰 수',10009],['9000보다 100 큰 수',9100],['오천 원 3장',15000],['천 원 9장',9000],['9990보다 1 큰 수',9991]]},
    {t:[['100이 100개'],['10이 1000개'],['9000보다 1000 큰 수'],['9990보다 10 큰 수'],['오천 원 2장'],['천 원 8장과 이천 원'],['1이 10000개']],f:[['100이 10개',1000],['10이 100개',1000],['9900보다 10 큰 수',9910],['천 원 8장과 천 원',9000],['오천 원 1장과 천 원 4장',9000],['1000이 11개',11000],['9999보다 10 큰 수',10009]]}];
  const WIN=[5.2,4.8,4.4],CPUT=[[2.8,4.2],[2.3,3.7],[1.9,3.2]],CPUMISS=[.12,.07,.03],GOAL=[5,6,7],MAXC=/[?&]t=2/.test(location.search)?6:26;
  const after=(ms,f)=>setTimeout(()=>{if(!G.over&&VIEW==='bell')f();},ms);
  function anim(fn){anims.push({fn,t:0});}
  function build(){v=getV();if(!v){$('belload').textContent='3D 그래픽을 불러오지 못했어요.';return false;}T=v.T;const {rb,toon,emi}=v;renderer=v.renderer(cv);scene=new T.Scene();scene.background=new T.Color(0x0a0d2c);scene.fog=new T.Fog(0x0a0d2c,16,34);
    cam=new T.PerspectiveCamera(55,1,.3,100);const pl=v.lights(scene);pl.position.set(0,6,2);pl.intensity=.35;v.env(scene,'bell');scene.userData.groundY=-1.3;fx=v.fxSystem(scene);const P=v.props;
    const spot=new T.SpotLight(0xfff0c0,1.1,22,.55,.5);spot.position.set(0,9,1);spot.target.position.set(0,0,0);scene.add(spot);scene.add(spot.target);
    const fl=new T.Mesh(new T.CircleGeometry(16,64),toon(0x5b3a8e));fl.rotation.x=-Math.PI/2;fl.position.y=-1.3;scene.add(fl);
    [[7.5,0x8a55c0],[6.2,0x6d43a6],[5,0x8a55c0]].forEach(([r,c],k)=>{const m=new T.Mesh(new T.RingGeometry(r-.5,r,64),toon(c));m.rotation.x=-Math.PI/2;m.position.y=-1.29+k*.002;scene.add(m);});
    const glowR=new T.Mesh(new T.TorusGeometry(7.6,.08,8,80),emi(0xff9fdc,0xe0309a,.9));glowR.rotation.x=Math.PI/2;glowR.position.y=-1.25;scene.add(glowR);
    const poles=[];for(let i=0;i<6;i++){const a=i/6*6.28+.52,x=Math.sin(a)*8.6,z=Math.cos(a)*8.6;if(z>5)continue;rb(.42,4.6,.42,.1,toon(0xc8443f),x,1,z,scene);rb(1.1,.22,.5,.08,toon(0x8a2f3a),x,3.3,z,scene);const lamp=P.lantern(scene,x,2.5,z,[0xff6a4a,0xffb030][i%2],1.05);lamp.userData.spin=1;poles.push([x,z]);
      }
    for(let r2=0;r2<2;r2++)for(let k=0;k<=12;k++){const q=k/12,x=-9+18*q,y=5.6+r2*1.5-Math.sin(q*Math.PI)*1.3,z=-6.5-r2*2.5;P.lantern(scene,x,y,z,[0xff6a4a,0xffc040,0xff7ac0,0x5ad0ff][(k+r2)%4],.42).userData.sw=k;}
    for(let k=0;k<9;k++){const a=Math.PI+(-1+k/4)*1.25;P.pine(scene,Math.sin(a)*12.5,Math.cos(a)*12.5,1.3+Math.random()*.6,0x4a3a9a,-1.3);}
    for(let i=0;i<10;i++){const a=i/10*6.28;if(Math.cos(a)>.6)continue;v.crystal(scene,Math.sin(a)*(11+Math.random()*3),Math.cos(a)*(11+Math.random()*3),1+Math.random()*1.4,1+i%2).position.y=-1.3;}
    const pg=new T.BufferGeometry(),pa=new Float32Array(260*3);for(let i=0;i<260;i++){pa[i*3]=(Math.random()-.5)*20;pa[i*3+1]=Math.random()*8-1;pa[i*3+2]=(Math.random()-.5)*20;}pg.setAttribute('position',new T.BufferAttribute(pa,3));const dust=new T.Points(pg,new T.PointsMaterial({color:0xfff0b0,size:.06,transparent:true,opacity:.7}));scene.add(dust);G.dust=dust;
    const top=new T.Mesh(new T.CylinderGeometry(3.5,3.3,.5,56),toon(0x8a4e24));top.position.y=-.25;scene.add(top);
    const inlay=new T.Mesh(new T.TorusGeometry(3.2,.06,6,56),emi(0xffd23f,0xb07a00,.5));inlay.rotation.x=Math.PI/2;inlay.position.y=.02;scene.add(inlay);
    const felt=new T.Mesh(new T.CircleGeometry(3,56),toon(0x237a4e));felt.rotation.x=-Math.PI/2;felt.position.y=.012;scene.add(felt);
    const mark=new T.Mesh(new T.RingGeometry(1.05,1.25,40),toon(0x3fa36a));mark.rotation.x=-Math.PI/2;mark.position.y=.02;scene.add(mark);
    const leg=new T.Mesh(new T.CylinderGeometry(.7,1.1,1.1,20),toon(0x5a3015));leg.position.y=-1;scene.add(leg);
    card=new T.Group();scene.add(card);card.userData.face=new T.MeshBasicMaterial({color:0xffffff});const back=new T.MeshBasicMaterial({map:backTex()});
    const cm=new T.Mesh(new T.BoxGeometry(4.3,2.8,.08),[toon(0xffd23f),toon(0xffd23f),toon(0xffd23f),toon(0xffd23f),card.userData.face,back]);card.add(cm);
    const halo=new T.Mesh(new T.RingGeometry(2.4,2.9,48),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.35,side:T.DoubleSide}));halo.position.z=-.2;card.add(halo);card.userData.halo=halo;
    const stand=new T.Mesh(new T.CylinderGeometry(.5,.7,.18,24),emi(0x55dcff,0x2299ff,.8));stand.position.y=.1;scene.add(stand);
    ready=true;$('belload').hidden=true;resize();return true;}
  function backTex(){const c=document.createElement('canvas');c.width=512;c.height=330;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,512,330);g.addColorStop(0,'#3b41b8');g.addColorStop(1,'#7a52f0');x.fillStyle=g;x.fillRect(0,0,512,330);
    x.strokeStyle='#ffd23f';x.lineWidth=14;x.strokeRect(14,14,484,302);x.fillStyle='#ffd23f';x.font='120px Jua, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('만',256,170);return new T.CanvasTexture(c);}
  function cardTex(txt,head='이 카드는 10000일까?'){const c=document.createElement('canvas');c.width=680;c.height=440;const x=c.getContext('2d');x.fillStyle='#fffdf2';x.fillRect(0,0,680,440);x.strokeStyle='#ffd23f';x.lineWidth=22;x.strokeRect(11,11,658,418);
    x.fillStyle='#8a8fc0';x.font='34px "Noto Sans KR", sans-serif';x.textAlign='center';x.textBaseline='middle';{let hf=34;x.font=`${hf}px "Noto Sans KR", sans-serif`;while(x.measureText(head).width>620&&hf>18){hf-=2;x.font=`${hf}px "Noto Sans KR", sans-serif`;}x.fillStyle=MODE==='hop'?'#3b41b8':'#8a8fc0';x.fillText(head,340,66);}
    let lines=[txt];if(txt.length>8){const mid=Math.ceil(txt.length/2);let cut=-1,best=99;for(let q=0;q<txt.length;q++)if(txt[q]===' '&&Math.abs(q-mid)<best){best=Math.abs(q-mid);cut=q;}if(cut>0)lines=[txt.slice(0,cut),txt.slice(cut+1)];}
    x.fillStyle='#1b1d40';let fs=lines.length>1?100:136;const F=()=>x.font=`${fs}px Jua, "Noto Sans KR", sans-serif`;F();while(Math.max(...lines.map(w=>x.measureText(w).width))>610&&fs>40){fs-=4;F();}
    lines.forEach((w,q)=>x.fillText(w,340,250+(q-(lines.length-1)/2)*fs*1.1));const tx=new T.CanvasTexture(c);tx.anisotropy=4;return tx;}
  function seatPos(k,r){const a=SEATS[k].a;return [Math.sin(a)*r,Math.cos(a)*r];}
  function bellMesh(col){const g=new T.Group(),{toon,emi}=v;const base=new T.Mesh(new T.CylinderGeometry(.55,.62,.16,24),toon(0x2a2236));base.position.y=.08;g.add(base);
    const dome=new T.Mesh(new T.SphereGeometry(.5,24,12,0,6.3,0,Math.PI/2),emi(0xffd23f,0xb07a00,.45));dome.position.y=.16;g.add(dome);const btn=new T.Mesh(new T.CylinderGeometry(.1,.12,.16,12),toon(0xffffff));btn.position.y=.7;g.add(btn);
    const ring=new T.Mesh(new T.TorusGeometry(.62,.05,6,28),toon(col));ring.rotation.x=Math.PI/2;ring.position.y=.1;g.add(ring);g.userData.dome=dome;return g;}
  function begin(players,d,st,cpu=1){if(!ready&&!build())return;stage=st;D=d;MODE=(st&&st.mode)||'ten';PL.forEach(P=>{scene.remove(P.mesh);scene.remove(P.bell);scene.remove(P.pile);if(P.mesh.userData.stool)scene.remove(P.mesh.userData.stool);if(P.mesh.userData.dz)scene.remove(P.mesh.userData.dz);if(P.bell.userData.fl)scene.remove(P.bell.userData.fl);});
    cpu=Math.max(0,Math.min(cpu,4-players.length));const all=players.concat(Array.from({length:cpu},(_,k)=>({p:{id:'cpu'+k,name:BOTS[k].n,look:{zodiac:BOTS[k].z}},idx:players.length+k,cpu:true})));
    PL=all.map((pp,i)=>{const [sx,sz]=seatPos(i,4.4),[bx,bz]=seatPos(i,2.45),[px,pz]=seatPos(i,2.1),col=new T.Color(PCOL[i]).getHex();
      const m=v.character(pp.p.look);m.position.set(sx,-.2,sz+(i===0?.6:0));m.rotation.y=SEATS[i].a+Math.PI;m.scale.setScalar(i===0?.82:1.05);scene.add(m);const b=bellMesh(col);b.scale.setScalar(1.45);b.position.set(bx,0,bz);scene.add(b);const fl=new T.PointLight(col,0,5);fl.position.set(bx,1.4,bz);scene.add(fl);b.userData.fl=fl;const pile=new T.Group();const sd=SEATS[i].a+Math.PI/2;pile.position.set(px+Math.sin(sd)*1.5,0,pz+Math.cos(sd)*1.5);scene.add(pile);
      const stool=new T.Mesh(new T.CylinderGeometry(.6,.5,.9,16),v.toon(0x5a3015));stool.position.set(sx,-.75,sz);scene.add(stool);m.userData.stool=stool;
      const dz=new T.Group();for(let q=0;q<3;q++){const st=new T.Mesh(new T.OctahedronGeometry(.13),v.emi(0xffe14d,0xffb000,1.2));st.position.set(Math.cos(q*2.1)*.5,0,Math.sin(q*2.1)*.5);dz.add(st);}dz.visible=false;scene.add(dz);m.userData.dz=dz;
      return Object.assign(pp,{score:0,mesh:m,bell:b,pile,frozen:false,slap:0,react:0,mood:0,ok:0,bad:0});});
    $('bellBtns').innerHTML=PL.filter(P=>!P.cpu).map(P=>`<button class="bellbtn ${SEATS[P.idx].k}" data-b="${P.idx}" style="--pc:${PCOL[P.idx]}">땡!<small>${PL.length>1?(P.idx+1)+'P':esc(P.p.name)}</small></button>`).join('');
    G={dust:G.dust,miss:[],n:0,live:false,over:false,goal:GOAL[D],cur:null,timer:0};card.visible=false;hud();$('bellOv').hidden=true;resize();
    last=performance.now();cancelAnimationFrame(raf);loop();Music.play();intro();}
  function intro(){const el=$('bellStart');toastIn($('bellToast'),MODE==='hop'?'규칙대로 다음에 올 수가 나오면 먼저 종을 쳐요!':'카드가 10000이면 먼저 종을 쳐요!','#fff');$('bellToast')._t&&clearTimeout($('bellToast')._t);$('bellToast')._t=setTimeout(()=>$('bellToast').classList.remove('on'),2200);
    let n=3;const tick=()=>{if(G.over||VIEW!=='bell')return;if(n>0){el.textContent=n;el.className='fstart';void el.offsetWidth;el.className='fstart go';beep(440,.1,'square',.05);n--;setTimeout(tick,700);}else{el.textContent='';next();}};setTimeout(tick,1600);}
  function hud(){$('bellChips').innerHTML=PL.map(P=>chipHTML(P,`${P.score}/${G.goal}`)).join('');$('bellCount').textContent=`${MODE==='hop'?'규칙 벨':'만 벨'} · 카드 ${G.n}/${MAXC} · 먼저 ${G.goal}장`;}
  function pick(){if(MODE==='hop')return hopCard();const P=CARDS[D],want=Math.random()<.42,L=want?P.t:P.f,e=L[ri(0,L.length-1)],val=want?10000:e[1],dig=/^[0-9]+$/.test(e[0]);
    return {txt:e[0],ok:want,val,head:'이 카드는 10000일까?',okMsg:`${e[0]} = 10000`,badMsg:`${e[0]}${dig?'':' = '+fmt(String(val))} · 10000보다 ${val>10000?'커요':'작아요'}`,missMsg:`${e[0]}는 10000이에요`,right:fmt(String(val)),mineBad:'10000이라고 종 침'}}
  function hopCard(){const mk=x=>mixKo(String(x)),p=[[4,6],[5,9],[7,12]][D],e=ri(p[0],p[1]),st=10n**BigInt(e)*BigInt([1,1,2,5][ri(0,3)]),a=BigInt(ri(1,9))*10n**BigInt(e+2)+BigInt(ri(0,9))*st,next=a+3n*st,want=Math.random()<.42;
    const wr=[a+2n*st+st*10n,a+4n*st,a+3n*st+10n**BigInt(e),a+2n*st].filter(x=>x!==next);const cand=want?next:wr[ri(0,wr.length-1)];
    return {txt:mk(cand),ok:want,head:`${mk(a)} → ${mk(a+st)} → ${mk(a+2n*st)} → ?`,okMsg:`${mk(st)}씩 뛰어 세면 ${mk(next)}!`,badMsg:`${mk(cand)}는 아니에요. ${mk(st)}씩 뛰면 ${mk(next)}`,missMsg:`${mk(cand)}가 규칙에 맞는 다음 수였어요`,right:mk(next),mineBad:mk(cand)+'에 종 침'};}
  function next(){if(G.over)return;if(G.n>=MAXC){end();return;}G.n++;const c=pick();G.cur=c;G.live=false;hud();
    card.userData.face.map&&card.userData.face.map.dispose();card.userData.face.map=cardTex(c.txt,c.head);card.userData.face.needsUpdate=true;card.visible=true;card.position.set(0,2.6,0);card.scale.setScalar(1);card.rotation.set(0,Math.PI,0);
    beep(600,.06,'triangle',.04);anim(tt=>{const k=Math.min(1,tt/.45),e=1-Math.pow(1-k,3);card.rotation.y=Math.PI*(1-e);card.position.y=1.4+e*1.2+Math.sin(k*Math.PI)*.6;card.scale.setScalar(.6+e*.4);if(k>=1){card.rotation.y=0;card.position.y=2.6;fx.burst(0,2.6,-.6,[0xffd23f,0xffffff],10,5);G.live=true;G.timer=WIN[D];cpuPlan();return false;}});}
  function cpuPlan(){PL.forEach(P=>{if(!P.cpu||P.frozen)return;const c=G.cur;let ring=c.ok?true:Math.random()<CPUMISS[D];if(c.ok&&Math.random()<[.12,.06,.02][D])ring=false;if(!ring)return;const[a,b]=CPUT[D],dl=(a+Math.random()*(b-a))*1000,n=G.n;after(dl,()=>{if(G.live&&G.n===n)hit(P);});});}
  function hit(P){if(!G.live||P.frozen||G.over)return;P.slap=.35;const btn=document.querySelector(`[data-b="${P.idx}"]`);if(btn){btn.classList.add('hit');setTimeout(()=>btn.classList.remove('hit'),150);}
    const d=P.bell.userData.dome;fx.burst(P.bell.position.x,.9,P.bell.position.z,[0xffd23f,0xffffff],14,4);beep(1568,.18,'sine',.09);setTimeout(()=>beep(2093,.22,'sine',.06),60);P.bell.userData.ring=.4;P.bell.userData.fl.intensity=2.5;for(let q=0;q<2;q++)setTimeout(()=>wave(P.bell.position,PCOL[P.idx]),q*120);
    G.live=false;const c=G.cur,who=PL.length>1?(P.cpu?P.p.name:`${P.idx+1}P`):'';
    if(c.ok){P.score++;P.ok++;P.react=1.2;P.mood='happy';shake=.25;flashIn($('bellFlash'),'#fff6c0');chord([784,988,1319],.12,'triangle',.08,60);$('bellToast').classList.remove('bad');toastIn($('bellToast'),`${who} 땡! 정답 · ${c.okMsg}`.trim(),PCOL[P.idx]);
      const [px]=[0];anim(tt=>{const k=Math.min(1,tt/.5);card.position.lerpVectors(new T.Vector3(0,2.6,0),P.pile.position.clone().setY(.1+P.score*.06),k);card.position.y+=Math.sin(k*Math.PI)*1.2;card.scale.setScalar(1-k*.7);card.rotation.x=-k*Math.PI/2;if(k>=1){addPile(P);card.visible=false;return false;}});
      fx.burst(0,1.2,-1,[0xffd23f,0xff8fc7,0x55dcff,0xb9f28c],40,8);hud();if(P.score>=G.goal){after(900,end);return;}}
    else{P.score=Math.max(0,P.score-1);P.bad++;if(!P.cpu)G.miss.push({q:`카드 '${c.head==='이 카드는 10000일까?'?c.txt:c.head}'`,mine:c.mineBad,right:c.right,why:c.badMsg});P.frozen=true;P.react=1.2;P.mood='sad';shake=.35;flashIn($('bellFlash'),'#ff6b9a');beep(160,.3,'sawtooth',.07);
      $('bellToast').classList.add('bad');toastIn($('bellToast'),`${who} 땡? 아니에요! ${c.badMsg} · 다음 카드 한 번 쉬기`.trim(),'#ffd0d8');popPile(P);hud();if(btn)btn.classList.add('frozen');}
    const ft=$('bellToast');clearTimeout(ft._t);ft._t=setTimeout(()=>ft.classList.remove('on'),2100);
    after(2000,()=>{PL.forEach(Q=>{if(Q!==P&&Q.frozen){Q.frozen=false;const b=document.querySelector(`[data-b="${Q.idx}"]`);if(b)b.classList.remove('frozen');}});if(!c.ok){anim(tt=>{card.position.y=2.3-tt*5;card.rotation.z=tt*4;if(tt>.5){card.visible=false;return false;}});}after(c.ok?0:500,next);});
    if(!c.ok)after(1900,()=>{P.frozen=false;const b=document.querySelector(`[data-b="${P.idx}"]`);if(b)b.classList.remove('frozen');});}
  function miss(){G.live=false;const c=G.cur;if(!c)return;if(c.ok){G.miss.push({q:`카드 '${c.head==='이 카드는 10000일까?'?c.txt:c.head}'`,mine:'종을 안 침',right:c.right,why:c.missMsg});toastIn($('bellToast'),`아무도 안 쳤어요! ${c.missMsg}`,'#ffe27a');const ft=$('bellToast');clearTimeout(ft._t);ft._t=setTimeout(()=>ft.classList.remove('on'),1900);beep(300,.2,'triangle',.05);}
    anim(tt=>{card.rotation.y=tt*14;card.scale.setScalar(Math.max(0,1-tt*2.2));if(tt>.45){card.visible=false;return false;}});after(c.ok?1700:600,next);}
  function wave(pos,col){const m=new T.Mesh(new T.RingGeometry(.7,.85,40),new T.MeshBasicMaterial({color:new T.Color(col),transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(pos.x,.08,pos.z);scene.add(m);anim(tt=>{m.scale.setScalar(1+tt*5);m.material.opacity=.9*(1-tt/.6);if(tt>.6){scene.remove(m);return false;}});}
  function addPile(P){const m=new T.Mesh(new T.BoxGeometry(1.0,.05,.66),v.toon(PCOL[P.idx]?new T.Color(PCOL[P.idx]).getHex():0xffffff));m.position.y=P.pile.children.length*.06;m.rotation.y=(Math.random()-.5)*.3;P.pile.add(m);}
  function popPile(P){const m=P.pile.children[P.pile.children.length-1];if(m)P.pile.remove(m);}
  function end(){if(G.over)return;G.over=true;G.live=false;Music.stop();const hum=PL.filter(P=>!P.cpu),ids=hum.map(P=>P.p.id),sorted=[...PL].sort((a,b)=>b.score-a.score),win=sorted[0],sb={},gb={};
    hum.forEach(P=>{sb[P.p.id]=PL.length===1?(P.score>=G.goal?3:P.score>=G.goal-2?2:P.score>=2?1:0):(P===win?3:P.score>=2?2:1);gb[P.p.id]=P.ok;});
    const clr=hum.filter(P=>sb[P.p.id]>0).map(P=>P.p.id);if(!win.cpu&&PL.length>1)stat(win.p,'duelWins');
    const gains=award(ids,stage&&stage.id,sb,gb,{D,clear:clr});
    const body=PL.length===1?`<h2>${sb[ids[0]]?'잘했어요!':'다시 도전!'}</h2><p style="font-family:Jua;font-size:40px;color:#fff;margin:2px 0">${PL[0].score}장</p><p>정답 종 <b style="color:#b9f28c">${PL[0].ok}번</b> · 실수 ${PL[0].bad}번</p><div class="reward"><span>${[0,1,2].map(k=>k<sb[ids[0]]?STAR(26):STAR0(26)).join('')}</span><span>${GEM(22)}+${PL[0].ok}</span></div>${gainTxt(gains[ids[0]]||0,sb[ids[0]]+D)}`
      :`<h2>${win.cpu?win.p.name:(win.idx+1)+'P'} 승리!</h2><p>${MODE==='hop'?'규칙에 맞는 카드':'10000 카드'}를 가장 많이 모았어요</p>${rankHTML(PL,P=>`${P.score}장${P.cpu?'':` · ${STAR(18)}+${gains[P.p.id]||0}`}`)}`;
    const ov=$('bellOv');ov.innerHTML=`<div class="box">${body}${reviewHTML(G.miss)}<div class="row"><button class="gbtn" id="bellAgain">다시 하기</button><button class="gbtn b" data-go="adv">지도로</button></div></div>`;ov.hidden=false;
    $('bellAgain').onclick=()=>begin(hum.map(P=>({p:P.p,idx:P.idx})),D,stage,PL.length-hum.length);chord([523,659,784,1047,1319],.22,'triangle',.08,120);}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    if(G.live&&!G.over){G.timer-=dt;if(G.timer<=0)miss();}
    for(let k=anims.length-1;k>=0;k--){const a=anims[k];a.t+=dt;if(a.fn(a.t,dt)===false)anims.splice(k,1);}
    PL.forEach((P,i)=>{const u=P.mesh.userData;walkAnim(P.mesh,false,t+i);P.slap=Math.max(0,P.slap-dt);P.react=Math.max(0,P.react-dt);
      if(P.slap>0){const k=P.slap/.35;u.ar.rotation.x=k>.5?-5.6*(1-k):-5.04*k;u.ar.rotation.z=.15;u.body.rotation.x=.25*(1-Math.abs(k-.5)*2);}
      const dz=P.mesh.userData.dz;dz.visible=P.frozen;if(P.frozen){dz.position.set(P.mesh.position.x,P.mesh.position.y+2.6,P.mesh.position.z);dz.rotation.y+=dt*5;}
      const fl=P.bell.userData.fl;fl.intensity=Math.max(0,fl.intensity-dt*6);
      if(P.react>0&&P.slap<=0){if(P.mood==='happy'){P.mesh.position.y=-.2+Math.abs(Math.sin(P.react*9))*.5;u.al.rotation.z=-2.6;u.ar.rotation.z=2.6;}else{u.head.rotation.y=Math.sin(P.react*14)*.4;P.mesh.position.y=-.25;}}else P.mesh.position.y=-.2;
      if(u.face&&v.setMood){const want=P.react>0?P.mood:'idle';if(u.lastMood!==want){v.setMood(P.mesh,want);u.lastMood=want;}}
      const bu=P.bell.userData;if(bu.ring>0){bu.ring-=dt;bu.dome.scale.set(1+bu.ring*.4,1-bu.ring*.6,1+bu.ring*.4);}else bu.dome.scale.set(1,1,1);});
    if(G.live){card.position.y=2.6+Math.sin(t*3)*.06;card.userData.halo.material.opacity=.3+Math.sin(t*6)*.15;card.userData.halo.rotation.z+=dt;}
    scene.children.forEach(o=>{if(o.userData.spin)o.rotation.y+=dt*1.5;});if(G.dust)G.dust.rotation.y+=dt*.02;
    fx.update(dt);shake=Math.max(0,shake-dt);const portrait=cv.clientHeight>cv.clientWidth;cam.position.set((Math.random()-.5)*shake,portrait?8.4:6,portrait?11.2:9);cam.lookAt(0,portrait?1.3:1.2,-.6);renderer.render(scene,cam);}
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=h>w?60:46;cam.updateProjectionMatrix();}
  new ResizeObserver(resize).observe(scr);
  $('bellBtns').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-b]');if(!b)return;e.preventDefault();const P=PL[+b.dataset.b];if(P)hit(P);});
  addEventListener('keydown',e=>{if(VIEW!=='bell'||e.repeat)return;const i={Space:0,Enter:1,KeyU:2,KeyY:3}[e.code];if(i==null)return;e.preventDefault();const P=PL[i];if(P&&!P.cpu)hit(P);});
  return {show(p){if(!ready&&!build())return;resize();if(p)begin(p.players,p.D,p.stage,p.cpu??1);else{last=performance.now();cancelAnimationFrame(raf);loop();}},hide(){cancelAnimationFrame(raf);Music.stop();G.over=true;}};})();
