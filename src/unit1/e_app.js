/* ================= 단원 설정 (다음 단원은 여기만 바꿔요) ================= */
const UINFO={n:1,tag:'4학년 1학기 · 1단원',name:'큰 수 동굴',sub:'10000부터 조까지, 큰 수의 세계로!'};
const LINES=[
 {w:'bandi',t:'안녕! 나는 큰 수 동굴에 사는 보석 요정 <b>루미</b>야. 내 지팡이로 잠든 큰 수를 깨워 줄게. 오늘부터 함께 탐험하자!'},
 {w:'bandi',t:'이번 탐험지는 <b>4학년 1학기 1단원, 큰 수</b> 동굴이야. 9999보다 더 큰, 처음 보는 아주 큰 수들이 살고 있어.'},
 {w:'bandi',t:'동굴은 이렇게 탐험할 거야.<span class="road"><i>1차시</i><b>10000 알아보기</b><i>2차시</i><b>다섯 자리 수 ~ 천만</b><i>3차시</i><b>억과 조</b></span>'},
 {w:'mong',t:'나는 금화 정령 <b>모아</b>! 금화를 10개씩, 100개씩 모으며 규칙을 찾는 걸 좋아해. <span class="road"><i>4차시</i><b>뛰어 세기 · 규칙 찾기</b><i>5차시</i><b>큰 수의 크기 비교</b></span>'},
 {w:'dol',t:'나는 수정 정령 <b>크리</b>. 반짝이는 머리 수정으로 숨은 수를 찾아내지! 마지막 <b>단원 마무리</b>에서는 <b>큰 수 대왕 다크몽</b>과 대결해. 동굴 곳곳엔 <b>삐딱이</b>도 숨어 있으니 조심!'},
 {w:'mong',t:'큰 수를 읽는 비밀 하나! <b>오른쪽부터 4자리씩</b> 끊으면 만·억·조가 보여.<span class="eg">352045100000 → 3520억 4510만</span>'},
 {w:'bandi',t:'차시마다 <b>개념 탐구</b>로 배우고, <b>게임</b>으로 실력을 겨뤄. 친구나 컴퓨터와 함께 해도 좋아. 자, 출발!'}];
const ICON={book:'<path d="M6 8h16v34H6zM26 8h16v34H26z" fill="#fff"/><path d="M10 14h8M10 20h8M30 14h8M30 20h8" stroke="#3b41b8" stroke-width="3"/>',
 grid:'<rect x="6" y="8" width="36" height="32" rx="6" fill="#fff"/><g fill="#3b41b8"><rect x="11" y="13" width="7" height="9" rx="2"/><rect x="21" y="13" width="7" height="9" rx="2"/><rect x="31" y="13" width="7" height="9" rx="2" fill="#f5b400"/><rect x="11" y="26" width="7" height="9" rx="2"/><rect x="21" y="26" width="7" height="9" rx="2"/><rect x="31" y="26" width="7" height="9" rx="2"/></g>',
 hop:'<path d="M6 36q8-18 16 0q8-18 16 0" stroke="#fff" stroke-width="4" fill="none"/><circle cx="6" cy="36" r="4" fill="#fff"/><circle cx="22" cy="36" r="4" fill="#fff"/><circle cx="38" cy="36" r="5" fill="#f5b400"/>',
 cmp:'<path d="M18 12 6 24l12 12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 12l12 12-12 12" stroke="#3b41b8" stroke-width="6" fill="none" stroke-linecap="round"/>',
 gate:'<rect x="6" y="8" width="36" height="6" fill="#fff"/><g fill="#fff"><rect x="10" y="14" width="4" height="28"/><rect x="19" y="14" width="4" height="28"/><rect x="28" y="14" width="4" height="28"/><rect x="37" y="14" width="4" height="28"/></g>',
 snake:'<g font-family="Jua" font-size="11" text-anchor="middle" fill="#1b1d40"><rect x="4" y="28" width="11" height="11" rx="3" fill="#fff"/><rect x="15" y="28" width="11" height="11" rx="3" fill="#fff"/><rect x="26" y="22" width="11" height="11" rx="3" fill="#fff"/><text x="9.5" y="37">3</text><text x="20.5" y="37">5</text><text x="31.5" y="31">7</text></g><rect x="30" y="6" width="14" height="14" rx="4" fill="#1b1d40"/><rect x="33" y="10" width="3" height="4" fill="#fff"/><rect x="39" y="10" width="3" height="4" fill="#fff"/>',
 crown:'<path d="M6 34 10 14l9 10 5-14 5 14 9-10 4 20z" fill="#fff"/><rect x="6" y="34" width="36" height="6" fill="#fff"/><circle cx="24" cy="28" r="3" fill="#ff5fa8"/>'};
const STAGES=[
 {id:'story',type:'story',t:'탐험대 이야기',d:'큰 수 동굴 입구',c:'#f5b400',icon:'book',ch:'출발'},
 {id:'man',type:'man',t:'10000 알아보기',d:'1차시 · 개념 탐구',c:'#3fc46a',icon:'man',ch:'1차시',msg:'천 원 모으기, 수 모형, 수직선, 카드로 10000을 알아봐요. 미션 6개!'},
 {id:'fish',type:'game',t:'10000 낚시터',d:'1차시 · 1~4인 게임',c:'#2f9ae0',icon:'fish',ch:'1차시'},
 {id:'bell',type:'game',t:'만 벨 대결',d:'1차시 · 친구·컴퓨터와 대결',c:'#f0a800',icon:'bell',ch:'1차시'},
 {id:'man2',type:'man',t:'다섯 자리~천만',d:'2차시 · 개념 탐구',c:'#2fb2ee',icon:'grid',ch:'2차시',msg:'만 원 저금통, 수 모형 만들기, ×10 탑으로 다섯 자리 수부터 천만까지! 미션 6개'},
 {id:'snake',type:'game',t:'숫자 뱀',d:'2차시 · 1~4인 게임',c:'#00b3c7',icon:'snake',ch:'2차시',maxLen:[6,8,8]},
 {id:'man3',type:'man',t:'억과 조',d:'3차시 · 개념 탐구',c:'#7a52f0',icon:'grid',ch:'3차시',msg:'×10 탑으로 억·조까지 오르고, 억·조가 있는 수를 읽고 써요. 미션 6개'},
 {id:'snake2',view:'snake',type:'game',t:'숫자 뱀 · 억과 조',d:'3차시 · 1~4인 게임',c:'#00b3c7',icon:'snake',ch:'3차시',maxLen:[10,13,16]},
 {id:'man4',type:'man',t:'뛰어 세기',d:'4차시 · 개념 탐구',c:'#4fc23a',icon:'hop',ch:'4차시',msg:'수직선 뛰기, 거꾸로 뛰어 세기, 수 배열표로 규칙을 찾아요. 미션 6개'},
 {id:'bell2',view:'bell',mode:'hop',type:'game',t:'규칙 벨 대결',d:'4차시 · 친구·컴퓨터와 대결',c:'#f0a800',icon:'bell',ch:'4차시'},
 {id:'man5',type:'man',t:'크기 비교',d:'5차시 · 개념 탐구',c:'#ff5fa8',icon:'cmp',ch:'5차시',msg:'부등호, 수직선, □ 숫자, 수 카드로 큰 수의 크기를 비교해요. 미션 6개'},
 {id:'dungeon',type:'game',t:'던전 탈출',d:'5차시 · 1~4인 게임',c:'#7a52f0',icon:'gate',ch:'5차시'},
 {id:'boss',type:'boss',t:'큰 수 대왕',d:'단원 마무리 · 협동',c:'#ff7a3d',icon:'crown',ch:'단원 마무리'}];
const SERIES=['1 큰 수','2 각도','3 곱셈과 나눗셈','4 평면도형의 이동','5 막대그래프','6 규칙 찾기'];
const unlocked=i=>DB.teacher||i===0||stageStars(me().id,STAGES[i-1].id)>0;

/* ================= 이야기 ================= */
let li=0;
function drawLine(){const L=LINES[li];let gd=$('introGuide');if(!gd){const im=document.querySelector('#intro .peng');gd=document.createElement('div');gd.id='introGuide';gd.setAttribute('role','img');im.replaceWith(gd);gd.innerHTML=`<img src="${Thumb.guide(L.w)}" alt="" style="width:100%">`;}gd.setAttribute('aria-label',GNAME[GK[L.w]||GK.bandi]);
  if(Guide.mount(gd,L.w,{frame:'full'})){const plain=L.t.replace(/<[^>]+>/g,'');Guide.talk(Math.min(4.5,1+plain.length*.055));Guide.gesture(li===0||LINES[li-1].w!==L.w?'wave':['point','open','nod','think'][li%4]);}else{const im=gd.querySelector('img');if(im)im.src=Thumb.guide(L.w);}$('bubble').innerHTML='<span class="who">'+GTAG[GK[L.w]||GK.bandi]+' '+GNAME[GK[L.w]||GK.bandi]+'</span>'+L.t;$('dots').innerHTML=LINES.map((_,k)=>`<i class="${k===li?'on':''}"></i>`).join('');$('nextBtn').textContent=li===LINES.length-1?'탐험 시작!':'다음';}
function nextLine(){beep(660,.06,'triangle',.04);if(li<LINES.length-1){li++;drawLine();}else endStory();}
function endStory(){award([me().id],'story',{[me().id]:3});location.hash='adv';}
$('nextBtn').addEventListener('click',e=>{e.stopPropagation();nextLine();});
$('intro').addEventListener('click',e=>{if(e.target.closest('button'))return;nextLine();});
$('skip').addEventListener('click',endStory);
function toastAll(t){document.querySelectorAll('.tall').forEach(x=>x.remove());const d=document.createElement('div');d.className='tall';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),1700);setTimeout(()=>d.remove(),2000);}

/* ================= 로비 ================= */
const Lobby=(()=>{let guide=null,gw=0,v,T,r,scene,cam,ch,ped,raf=0,last=0,t=0,rotY=-.3,drag=null,jump=0,ready=false,fx;const cv=$('lc');
  function build(){v=getV();if(!v)return false;T=v.T;r=v.renderer(cv);scene=new T.Scene();cam=new T.PerspectiveCamera(36,1,.1,60);const lp=v.lights(scene);lp.position.set(0,3,3);lp.intensity=.2;fx=v.fxSystem(scene);
    v.env(scene,'lobby');const P=v.props;ped=new T.Group();scene.add(ped);
    const st=new T.Group();scene.add(st);const gt=v.tex('grass').clone();gt.needsUpdate=true;gt.repeat.set(5,5);
    const gr=new T.Mesh(new T.CylinderGeometry(3.3,3.1,.5,40),[v.toon(0x4fae62),new T.MeshToonMaterial({color:0x7fdc7c,map:gt}),v.toon(0x4fae62)]);gr.position.y=-.33;st.add(gr);
    const rk=new T.Mesh(new T.ConeGeometry(3,3.4,11),v.toon(0x8a62b8));rk.rotation.x=Math.PI;rk.position.y=-2.25;st.add(rk);const rk2=new T.Mesh(new T.CylinderGeometry(3.12,2.8,.35,22),v.toon(0xa77bd0));rk2.position.y=-.72;st.add(rk2);
    const pl0=new T.Mesh(new T.CylinderGeometry(1.35,1.5,.18,32),v.toon(0xfff3d6));pl0.position.y=-.02;ped.add(pl0);const gl0=new T.Mesh(new T.TorusGeometry(1.38,.05,8,48),v.emi(0xffd23f,0xffa000,.8));gl0.rotation.x=Math.PI/2;gl0.position.y=.08;ped.add(gl0);for(let i=0;i<8;i++){const a=i/8*6.28,k=v.rb(.16,.05,.16,.02,v.emi(0x55dcff,0x2299ff,.7),Math.cos(a)*1.1,.09,Math.sin(a)*1.1,ped,false);k.rotation.y=-a;}
    P.tree(st,-2.3,-1.5,1.05,0xff8fc0,-.1);P.tree(st,2.35,-1.3,.9,0x4fc48a,-.1);P.pine(st,1.4,-2.3,.8,0x3aa890,-.1);P.mush(st,2.3,.7,.8,0xff5f7a,-.08);P.mush(st,2.7,.25,.5,0xffa040,-.08);v.crystal(st,-1.6,-2.2,1,1).position.y=-.1;v.crystal(st,2.0,-2.0,.7,2).position.y=-.1;
    for(let i=0;i<16;i++){const a=Math.random()*6.28,q=1.8+Math.random()*1.2;P.flower(st,Math.cos(a)*q,Math.sin(a)*q,[0xffffff,0xffb3dc,0xffe27a,0xb9a6ff][i%4],-.08,.9);}
    const fl=[P.isle(scene,-5.6,2.6,-10,1),P.isle(scene,5.4,5.2,-13,1.1,0x8fd0ff),P.isle(scene,6.2,-1,-9,.7,0xffc070),P.cloud(scene,-4.5,-2.4,-6,1.1,0xffe0f2),P.cloud(scene,4.4,-3,-4,1.2,0xffd2ec),P.cloud(scene,-3.4,6.4,-12,1,0xffeaf6),P.cloud(scene,.5,-4.4,-3,1.5,0xf6c8f0)];
    Bake.stat(T,st);fl.forEach(g=>Bake.stat(T,g));
    fl.forEach((g,i)=>{const y=g.position.y,x=g.position.x;(scene.userData.tick=scene.userData.tick||[]).push(s=>{g.position.y=y+Math.sin(s*.6+i)*.18;g.position.x=x+Math.sin(s*.15+i*2)*.4;});});
    const pg=new T.BufferGeometry(),pa=new Float32Array(240*3);for(let i=0;i<240;i++){pa[i*3]=(Math.random()-.5)*10;pa[i*3+1]=Math.random()*5;pa[i*3+2]=(Math.random()-.5)*8;}pg.setAttribute('position',new T.BufferAttribute(pa,3));scene.add(new T.Points(pg,new T.PointsMaterial({color:0x9feaff,size:.05,transparent:true,opacity:.8})));
    guide=v.guide('bandi');guide.scale.setScalar(.62);guide.position.set(-1.4,-.06,1);scene.add(guide);ready=true;rebuild();resize();const g=camGoal();Object.assign(CC,g);return true;}
  let tag=null;function retag(){if(!ready)return;if(tag){scene.remove(tag);tag.material.map.dispose();}tag=v.label(me().name,'#fffbe9','#1b1d40',1.9);tag.position.set(0,3.05,0);tag.visible=false;scene.add(tag);}
  function rebuild(){if(!ready)return;if(ch){scene.remove(ch);Bake.free(ch);}ch=v.character(me().look);scene.add(ch);retag();}
  let lifted=false,focus='full',focT=0;const FR={full:[1.15,2.9],face:[1.4,1.55],hair:[1.6,2.3],hat:[1.85,2.5],cloth:[1.05,2.6],acc:[1.2,2.5]},CC={y:1.2,d:12,off:0,ly:1};
  function camGoal(){const w=cv.clientWidth,h=cv.clientHeight,portrait=h>w;if(!lifted)return {y:portrait?3:2.4,d:portrait?11.5:9.5,off:0,ly:portrait?.7:1};
    const sh=$('maker').getBoundingClientRect(),cr=cv.getBoundingClientRect(),avail=Math.max(120,Math.min(h,sh.top-cr.top)-70),[ty,fh]=FR[focus]||FR.full,eff=fh*h/avail,d=(eff/2)/Math.tan(cam.fov*Math.PI/360)+.4;
    return {y:ty+.1,d,off:(h-avail)/2-70,ly:ty};}
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;r.setSize(w,h,false);cam.aspect=w/h;const portrait=h>w;cam.fov=portrait?42:30;cam.updateProjectionMatrix();}
  function camStep(k){const g=camGoal();CC.y+=(g.y-CC.y)*k;CC.d+=(g.d-CC.d)*k;CC.off+=(g.off-CC.off)*k;CC.ly+=(g.ly-CC.ly)*k;const w=cv.clientWidth,h=cv.clientHeight;cam.position.set(0,CC.y,CC.d);cam.lookAt(0,CC.ly,0);if(w&&h)cam.setViewOffset(w,h,0,CC.off,w,h);cam.updateProjectionMatrix();}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;if(!drag){if(focT>0){focT-=dt;const tg=focus==='acc'?-.9:focus==='full'?-.3:-.2;let d=tg-rotY;d=Math.atan2(Math.sin(d),Math.cos(d));rotY+=d*.12;}else rotY+=Math.sin(t*.5)*.002;}ch.rotation.y=rotY;
    jump=Math.max(0,jump-dt);ch.position.y=jump>0?Math.sin((1-jump/.6)*Math.PI)*.8:0;if(guide){guide.visible=!lifted;walkAnim(guide,false,t);guide.rotation.y=.3+Math.sin(t*.8)*.12;guide.position.y=.18+Math.sin(t*2)*.09;gw-=dt;if(gw<=0&&Math.random()<.004)gw=1.6;if(gw>0){guide.userData.ar.rotation.z=2.5+Math.sin(gw*14)*.3;}}if(tag)tag.position.y=3.05+ch.position.y;walkAnim(ch,jump>0,t);ped.rotation.y+=dt*.1;fx.update(dt);camStep(Math.min(1,dt*6));r.render(scene,cam);}
  const SAYS=()=>{const n=me().name;return [`나는 ${n}! 큰 수 동굴로 가 보자!`,'만이 1만 개면 억이야!','오른쪽부터 4자리씩 끊어 읽기!',`별을 모아서 멋진 모자를 사자!`,'친구랑 같이 하면 더 재밌어!'];};
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,r:rotY,moved:false};cv.setPointerCapture(e.pointerId);});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6||Math.abs(e.clientY-drag.y)>8)drag.moved=true;rotY=drag.r+dx*.012;});
  cv.addEventListener('pointercancel',()=>drag=null);cv.addEventListener('pointerup',()=>{if(drag&&!drag.moved){jump=.6;chord([660,880],.1,'triangle',.05,60);fx.burst(0,1.5,0,[0xffd23f,0x55dcff,0xff9fcf],12,4);const s=$('say'),L=SAYS();s.textContent=L[ri(0,L.length-1)];s.classList.add('on');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('on'),2200);}drag=null;});
  new ResizeObserver(resize).observe($('lobby'));
  function head(){const p=me();$('meThumb').src=thumbOf(p);$('meName').textContent=p.name;wallet();
    const tot=STAGES.reduce((a,s)=>a+stageStars(p.id,s.id),0),max=STAGES.length*3,ni=STAGES.findIndex((s,i)=>unlocked(i)&&!stageStars(p.id,s.id));
    $('lprog').innerHTML=`별 ${tot}/${max}<i><u style="width:${tot/max*100}%"></u></i>`;const nx=ni<0?null:STAGES[ni],ck=nx&&/차시/.test(nx.ch)?nx.ch+' ':'';
    $('goAdv').innerHTML=`<span>${tot===0?'모험 시작':ni<0?'모험 지도':'이어서 모험'}<small>${tot===0?'탐험대 이야기부터 들어 봐요':ni<0?'모든 섬을 열었어요!':ck+nx.t}</small></span><em><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"><path d="M7 4.5 18.5 12 7 19.5z"/></svg></em>`;
    {const d=new Date();$('goDaily').classList.toggle('new',me().daily!==d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate());}Icon3D.fill($('lbtm'));}
  return {show(){head();if(!ready&&!build())return;ped.visible=true;rebuild();resize();last=performance.now();cancelAnimationFrame(raf);loop();},hide(){cancelAnimationFrame(raf);},stage(){if(!ready&&!build())return null;rebuild();cancelAnimationFrame(raf);guide.visible=ped.visible=false;return {v,T,r,cam,scene,fx,ch,cv,z:0,h:3.1};},rebuild,head,retag,lift(v){lifted=v;if(!v)focus='full';if(tag)tag.visible=!v;resize();},focus(f){focus=f;focT=1.2;},jump(){jump=.6;}};})();
$('goAdv').onclick=()=>location.hash='adv';$('goTool').onclick=()=>{Tool.open(null);location.hash='tool';};$('goDaily').onclick=()=>location.hash='daily';
$('goMake').onclick=()=>Maker.open();$('meBtn').onclick=()=>location.hash='dash';

/* ================= 캐릭터 만들기 ================= */
const PRE=[['단정한 친구','s1','side','brown','dot','smile','brown','navy','denim','none'],['씩씩한 대장','s2','spiky','black','brave','grin','black','orange','black','explorer'],['발랄한 단짝','s1','twin','pink','sparkle','cat','purple','yellow','denim','none'],['차분한 박사','s3','bob','black','sleepy','smile','brown','mint','gray','none'],['꿈꾸는 화가','s2','long','purple','star','smile','purple','purple','white','none'],['운동 대장','s4','short','black','happy','teeth','brown','lime','navy','cap'],['곱슬 요리사','s5','curly','brown','wink','tongue','brown','white','orange','none'],['달리기 왕','s3','pony','blond','brave','smile','blue','sky','black','none']]
  .map(([n,skin,hair,hairc,eyes,mouth,ec,shirt,pants,hat])=>({n,l:{skin,hair,hairc,eyes,mouth,ec,shirt,pants,hat,outfit:'basic',glasses:'none',acc:'none'}}));
if(T2){const G=['s1','s3','s2','s4','s1','s5','s2','s3'];PRE.splice(0,PRE.length,...[['하늘 조종사','flip','choco','brave','smile','aviator','teal','avcap','goggle','none'],['야구 스타','flame','sunset','happy','teeth','baseball','coral','none','none','medal'],['꼬마 정원사','drill','sakura','sparkle','cat','overall','lilac','straw','none','none'],['구름 우체부','twist','ocean','dot','smile','mail','sky','beret','none','satchel'],['잠꾸러기','fluff','lav','sleepy','smile','pajama','purple','cloudb','none','none'],['서커스 단장','pomp','rose','wink','grin','circus','navy','topper','none','none'],['꿀벌 요정','petal','matcha','star','grin','bee','yellow','antenna','none','beewing'],['겨울 공주','hime','azure','sparkle','smile','snow','mint','earmuff','none','none']].map(([n,hair,hairc,eyes,mouth,outfit,shirt,hat,glasses,acc],i)=>({n,l:{skin:G[i],hair,hairc,eyes,mouth,ec:['brown','black','purple','blue'][i%4],shirt,pants:'denim',hat,outfit,glasses,acc}})));}
const Maker=(()=>{let tab='zodiac',delAsk=false;const FOC={zodiac:'full',face:'face',hair:'hair',cloth:'cloth',hat:'hat',acc:'acc'};const el=$('maker');
  function open(focus){el.hidden=false;$('lbtm').hidden=true;document.querySelector('#lobby .logo').hidden=true;Lobby.lift(true);Lobby.focus(FOC[tab]);draw();if(focus){const n=$('nameIn');n.focus();n.select();}}
  function close(){el.hidden=true;$('lbtm').hidden=false;document.querySelector('#lobby .logo').hidden=false;Lobby.lift(false);save();Lobby.head();Lobby.rebuild();}
  const sw=(k,o,cur)=>`<button class="copt sw2${cur===o.id?' on':''}" data-k="${k}" data-v="${o.id}" aria-label="${o.n}"><span class="sw" style="background:${o.h}"></span>${o.n}</button>`;
  const pic=(k,o,cur,img,extra='')=>`<button class="copt${cur===o.id?' on':''}" data-k="${k}" data-v="${o.id}"><img src="${img}" alt="">${o.n}${extra}</button>`;
  const sec=t=>`<div class="sec">${t}</div>`;
  function draw(){const p=me(),L0=p.look,isZ=L0.zodiac&&L0.zodiac!=='none',L=L0;delAsk=false;$('mkDel').textContent='지우기';wallet();$('nameIn').value=p.name;
    $('profs').innerHTML=DB.list.map(q=>`<button class="prof${q.id===p.id?' on':''}" data-p="${q.id}"><img src="${thumbOf(q)}" alt="">${esc(q.name)}</button>`).join('')+(DB.list.length<8?'<button class="prof add" data-new aria-label="새 캐릭터 만들기">+<small>새 친구</small></button>':'');
    $('ctabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tab));let h='';
    const buy=(k,x)=>DB.teacher||p.owned.includes(x.id)?'':x.secret?'<span class="price">비밀</span>':`<span class="price">${STAR(12)}${x.p}</span>`;
    const nl=normLook({...L0,zodiac:'none'}),lz=isZ?L0.zodiac:(L0.lastZ||'tiger');$('kinds').querySelectorAll('button').forEach(b=>{const m=b.dataset.m==='man';b.setAttribute('aria-pressed',m!==!!isZ);b.querySelector('img').src=Thumb.get(m?nl:{...L0,zodiac:lz},'head');});$('ctabs').querySelector('[data-t=zodiac]').textContent=isZ?'친구':'추천';
    const zNote='';const ZT=(x,f='head')=>Thumb.get({...L0,...x},f);
    if(isZ&&tab!=='zodiac'){const zn=byId(ZLIST,L0.zodiac).n;
      if(tab==='face')h=sec(`${zn}의 눈`)+EYES.map(f=>pic('zeyes',f,L0.zeyes||'sparkle',ZT({zeyes:f.id}))).join('');
      else if(tab==='hair')h=sec(`${zn}의 머리 모양 <small>골라서 바로 바꿔요</small>`)+ZHAIR.filter(o=>!o.old||o.id===L0.zhair).map(o=>pic('zhair',o,L0.zhair||'none',ZT({zhair:o.id,zhat:'none'}))).join('')+sec('머리 색')+HAIRC.filter(o=>!o.old||o.id===L0.zhairc).map(o=>sw('zhairc',o,L0.zhairc||'brown')).join('');
      else if(tab==='cloth')h=sec(T2?'2학기 새 의상 <small>별로 사요</small>':'의상 <small>★는 별로 사요</small>')+OUTFITS.filter(o=>!['cat','bear','dino'].includes(o.id)).map(o=>pic('zoutfit',o.id==='basic'?{...o,n:'탐험대복'}:o,L0.zoutfit||OUTFITS[0].id,Thumb.get({...L0,zoutfit:o.id}),buy('outfit',o))).join('')+sec('옷 색')+CLOTH.filter(o=>!o.old).slice(0,T2?15:11).map(o=>sw('zcol',o,L0.zcol||'')).join('');
      else if(tab==='hat')h=sec(T2?'2학기 새 모자 <small>별로 사요</small>':'모자 <small>별로 사요 · 탐험모가 기본이에요</small>')+HATS.map(x=>pic('zhat',x,L0.zhat||'explorer',ZT({zhat:x.id},'hat'),buy('hat',x))).join('');
      else h=sec('안경 <small>별로 사요</small>')+GLASSES.map(x=>pic('zglasses',x,L0.zglasses||'none',ZT({zglasses:x.id}),buy('glasses',x))).join('')+sec('장식')+ACCS.map(x=>pic('zacc',x,L0.zacc||'none',Thumb.get({...L0,zacc:x.id}),buy('acc',x))).join('');
      $('copts').innerHTML=h;return;}
    if(tab==='zodiac'&&!isZ)h=sec('사람 꾸미기 <small>하나 골라서 얼굴·머리·의상을 바꿔 보세요</small>')+'<button class="copt" data-rnd><span style="width:52px;height:52px;border-radius:10px;background:#ffe98f;display:grid;place-items:center;font-size:28px">🎲</span>아무거나</button>'+PRE.map((q,i)=>`<button class="copt${Object.keys(q.l).every(k=>L0[k]===q.l[k])?' on':''}" data-pre="${i}"><img src="${Thumb.get({...L0,...q.l,zodiac:'none'})}" alt="">${q.n}</button>`).join('');
    else if(tab==='zodiac')h=sec('십이지 친구 <small>골라서 바로 변신!</small>')+ZLIST.filter(z=>z.id!=='none').map(z=>pic('zodiac',z,L0.zodiac||'none',Thumb.get({...L0,zodiac:z.id}))).join('');
    else if(tab==='face')h=zNote+sec('눈')+EYES.map(f=>pic('eyes',f,L.eyes,Thumb.get({...L,eyes:f.id,glasses:'none'},'head'))).join('')+sec('입')+MOUTHS.map(f=>pic('mouth',f,L.mouth,Thumb.get({...L,mouth:f.id,glasses:'none'},'head'))).join('')+sec('눈동자 색')+ECOL.map(o=>sw('ec',o,L.ec)).join('')+sec('피부색')+SKINS.map(o=>sw('skin',o,L.skin)).join('');
    else if(tab==='hair')h=zNote+sec('머리 모양 <small>골라서 바로 바꿔요</small>')+HAIRS.filter(o=>!o.old||o.id===L.hair).map(o=>pic('hair',o,L.hair,Thumb.get({...L,hair:o.id,hat:'none',outfit:L.outfit==='astro'||['cat','bear','dino'].includes(L.outfit)?'basic':L.outfit},'head'))).join('')+sec('머리 색')+HAIRC.filter(o=>!o.old||o.id===L.hairc).map(o=>sw('hairc',o,L.hairc)).join('');
    else if(tab==='cloth')h=zNote+sec(T2?'2학기 새 의상 <small>별로 사요</small>':'의상 <small>별로 사요</small>')+OUTFITS.map(o=>pic('outfit',o,L.outfit,Thumb.get({...L,outfit:o.id}),buy('outfit',o))).join('')+sec('옷 색')+CLOTH.filter(o=>!o.old).slice(0,T2?15:11).map(o=>sw('shirt',o,L.shirt)).join('')+(L.outfit==='basic'?sec('바지 색')+CLOTH.slice(8).concat(CLOTH.slice(0,4)).map(o=>sw('pants',o,L.pants)).join(''):'');
    else if(tab==='hat')h=zNote+sec(T2?'2학기 새 모자 <small>별로 사요</small>':'모자 <small>별로 사요 · 동물 옷·우주복은 모자 대신 후드를 써요</small>')+HATS.map(x=>pic('hat',x,L.hat,Thumb.get({...L,hat:x.id,outfit:OUTFITS[0].id},'hat'),buy('hat',x))).join('');
    else h=zNote+sec('안경 <small>별로 사요</small>')+GLASSES.map(x=>pic('glasses',x,L.glasses,Thumb.get({...L,glasses:x.id},'head'),buy('glasses',x))).join('')+sec('장식')+ACCS.map(x=>pic('acc',x,L.acc,Thumb.get({...L,acc:x.id}),buy('acc',x))).join('');
    $('copts').innerHTML=h;}
  $('nameIn').addEventListener('input',()=>{const p=me(),v=$('nameIn').value.trim().slice(0,8);if(v){p.name=v;save();Lobby.head();Lobby.retag();const b=$('profs').querySelector('.on');if(b)b.lastChild.textContent=v;}});
  $('ctabs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tab=b.dataset.t;Lobby.focus(FOC[tab]);draw();$('copts').scrollTop=0;});
  const applied=()=>{save();Lobby.rebuild();Lobby.jump();beep(700,.06,'triangle',.05);draw();Lobby.head();};
  $('kinds').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const l=me().look,z=l.zodiac&&l.zodiac!=='none',man=b.dataset.m==='man';if(man===!z)return;if(man){l.lastZ=l.zodiac;l.zodiac='none';}else l.zodiac=l.lastZ||'tiger';tab='zodiac';Lobby.focus('full');applied();$('copts').scrollTop=0;});
  $('copts').addEventListener('click',e=>{const q=e.target.closest('[data-pre],[data-rnd]');if(!q)return;const l=me().look,R=a=>a[ri(0,a.length-1)].id;
    Object.assign(l,q.dataset.pre!==undefined?PRE[+q.dataset.pre].l:{skin:R(SKINS),hair:R(HAIRS.filter(h=>h.id!=='none'&&!h.old)),hairc:R(HAIRC.filter(h=>!h.old)),eyes:R(EYES),mouth:R(MOUTHS),ec:R(ECOL),shirt:R(CLOTH.slice(0,11)),pants:R(CLOTH.slice(8)),hat:(T2?['none','none','avcap','straw','beret','none']:['none','none','none','cap','beanie','explorer'])[ri(0,5)],outfit:T2?['aviator','baseball','overall'][ri(0,2)]:'basic'});applied();});
  $('copts').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const p=me(),k=b.dataset.k,val=b.dataset.v;
    const SK2={zoutfit:'outfit',zhat:'hat',zglasses:'glasses',zacc:'acc'}[k]||k;if(SHOP[SK2]&&!DB.teacher&&!p.owned.includes(val)){const it=SHOP[SK2].find(x=>x.id===val);if(it.secret){toastAll('모든 단계 별 3개를 모으면 열려요');beep(200,.15,'sawtooth',.05);return;}if(p.stars<it.p){toastAll(`별이 ${it.p-p.stars}개 더 필요해요`);beep(200,.15,'sawtooth',.05);return;}p.stars-=it.p;p.owned.push(val);stat(p,'buys');chord([784,988,1319]);toastAll(`${it.n} 구입!`);setTimeout(()=>Ach.check([p.id]),600);}
    p.look[k]=val;save();Lobby.rebuild();Lobby.jump();beep(700,.06,'triangle',.05);draw();Lobby.head();});
  $('profs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;let fresh=false;if(b.dataset.new!==undefined){const p=newProfile();DB.active=p.id;tab='zodiac';Lobby.focus('full');fresh=true;}else DB.active=b.dataset.p;save();Lobby.rebuild();Lobby.head();draw();if(fresh){const n=$('nameIn');n.focus();n.select();toastAll('이름을 지어 주세요!');}});
  $('mkDel').onclick=()=>{if(DB.list.length<2){toastAll('캐릭터가 하나는 있어야 해요');return;}if(!delAsk){delAsk=true;$('mkDel').textContent='정말 지울까요?';return;}const id=me().id;DB.list=DB.list.filter(p=>p.id!==id);delete PR[id];DB.active=DB.list[0].id;save();Lobby.rebuild();Lobby.head();draw();};
  $('mkDone').onclick=close;return {open,close};})();

/* ================= 배지 ================= */
const Ach=(()=>{const A=[
 ['first','첫걸음','탐험대 이야기를 들었어요','1','#ffd23f',(p,r,s)=>r.story>0],
 ['concept','개념 탐험가','개념 탐구 3곳 모두 별 3개','개','#2fb2ee',(p,r)=>r.pv>=3&&r.hop>=3&&r.cmp>=3],
 ['dclear','던전 탈출','던전 탈출을 깼어요','문','#7a52f0',(p,r)=>r.dungeon>0],
 ['dperfect','보석 수집가','던전 보석 8개를 모두 모았어요','8','#55dcff',(p,r,s)=>s.dPerfect],
 ['dhard','용감한 탐험가','어려움으로 던전을 깼어요','강','#ff5f8a',(p,r)=>r['dungeon@2']],
 ['sman','만의 자리','숫자 뱀 목표를 이뤘어요','만','#8fe3ff',(p,r)=>r.snake>0],
 ['seok','억의 자리','보통 이상으로 숫자 뱀을 깼어요','억','#ff9fcf',(p,r)=>r['snake@1']||r['snake@2']],
 ['sjo','조 단위 뱀','어려움으로 조 단위 뱀을 만들었어요','조','#ffd166',(p,r)=>r['snake@2']],
 ['duel','대결 왕','큰 수 대결에서 5번 이겼어요','5','#ff8a3d',(p,r,s)=>(s.duelWins||0)>=5],
 ['boss','대왕 격파','큰 수 대왕을 물리쳤어요','왕','#9466ff',(p,r)=>r.boss>0],
 ['nohit','무피해 격파','하트를 잃지 않고 대왕을 물리쳤어요','♥','#ff6b9a',(p,r,s)=>s.bossNoHit],
 ['allstar','별 수집가','모든 단계 별 3개 · 황금 의상이 열려요','★','#f5b400',(p,r)=>STAGES.every(x=>(r[x.id]||0)>=3)],
 ['daily3','꾸준한 탐험가','오늘의 도전 3일 완료','3','#4fc23a',(p,r,s)=>(s.dailyDays||0)>=3],
 ['dailyp','완벽한 하루','오늘의 도전 5문제 모두 정답','5','#36c9a6',(p,r,s)=>s.dailyPerfect],
 ['e10','끝없는 도전','무한 도전 10문제 맞히기','10','#5aaeff',(p,r,s)=>(s.endBest||0)>=10],
 ['e30','도전의 달인','무한 도전 30문제 맞히기','30','#3445b8',(p,r,s)=>(s.endBest||0)>=30],
 ['multi','함께하는 탐험','친구와 함께 게임했어요','2P','#ff78b6',(p,r,s)=>s.multi],
 ['fashion','멋쟁이','상점에서 5번 샀어요','옷','#a77bff',(p,r,s)=>(s.buys||0)>=5]];
  const medal=(a,on,sz=56)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 60 60"><path d="M18 2h10l4 14-9 2zM42 2H32l-4 14 9 2z" fill="${on?'#ff5f8a':'#ffffff22'}"/><circle cx="30" cy="36" r="21" fill="${on?a[4]:'#ffffff18'}" stroke="${on?'#fff':'#ffffff40'}" stroke-width="3"/><circle cx="30" cy="36" r="15" fill="none" stroke="${on?'#ffffff88':'#ffffff22'}" stroke-width="2" stroke-dasharray="3 3"/><text x="30" y="${a[3].length>2?41:43}" text-anchor="middle" font-family="Jua" font-size="${a[3].length>1?14:20}" fill="${on?'#1b1d40':'#ffffff55'}">${on?a[3]:'?'}</text></svg>`;
  let q=[],busy=false;
  function pop(){if(busy||!q.length)return;busy=true;const [a,p,multi]=q.shift();const d=document.createElement('div');d.className='achpop';d.innerHTML=`${medal(a,true,54)}<div><small>배지 획득!${multi?' · '+esc(p.name):''}</small><b>${a[1]}</b><span>${STAR(14)}+5${a[0]==='allstar'?' · 황금 탐험가 의상 열림':''}</span></div>`;document.body.appendChild(d);chord([784,988,1175,1568],.15,'triangle',.07,90);
    setTimeout(()=>d.classList.add('out'),2300);setTimeout(()=>{d.remove();busy=false;pop();},2700);}
  function check(pids){pids.forEach(pid=>{const p=prof(pid);if(!p)return;p.ach=p.ach||{};const r=PR[pid]||{},s=p.stats||{};A.forEach(a=>{if(!p.ach[a[0]]&&a[5](p,r,s)){p.ach[a[0]]=1;p.stars+=5;if(a[0]==='allstar'&&!p.owned.includes('golden'))p.owned.push('golden');q.push([a,p,pids.length>1]);}});});save();wallet();pop();}
  function open(){const p=me();p.ach=p.ach||{};const n=A.filter(a=>p.ach[a[0]]).length;$('achTitle').textContent=`배지 모음 ${n} / ${A.length}`;
    $('achGrid').innerHTML=A.map(a=>{const on=!!p.ach[a[0]];return `<div class="badge${on?' on':''}">${medal(a,on)}<b>${a[1]}</b><small>${a[2]}</small></div>`;}).join('');$('achModal').hidden=false;}
  return {check,open};})();
$('goAch').onclick=()=>Ach.open();$('achClose').onclick=()=>{$('achModal').hidden=true;};

/* ================= 설정 ================= */
function syncToggles(){$('togTeacher').setAttribute('aria-pressed',!!DB.teacher);$('togMusic').setAttribute('aria-pressed',!!DB.music);$('togSfx').setAttribute('aria-pressed',!!DB.sfx);}
$('setBtn').onclick=()=>{syncToggles();$('resetAsk').hidden=true;$('admAsk').hidden=true;$('setModal').hidden=false;};$('setClose').onclick=()=>{$('setModal').hidden=true;};
$('togTeacher').onclick=()=>{if(DB.teacher){DB.teacher=false;save();syncToggles();Admin.sync();toastAll('관리자 모드를 껐어요');return;}$('admAsk').hidden=false;$('admPin').value='';$('admPin').focus();};
$('admOk').onclick=()=>{if($('admPin').value.trim()===ADMIN_PIN){DB.teacher=true;save();syncToggles();$('admAsk').hidden=true;Admin.sync();toastAll('관리자 모드 켜짐 · 모든 단계와 의상이 열렸어요');}else{$('admPin').value='';toastAll('비밀번호가 달라요');}};
$('admPin').addEventListener('keydown',e=>{if(e.key==='Enter')$('admOk').click();});$('togMusic').onclick=()=>{DB.music=!DB.music;save();syncToggles();Music.sync();};$('togSfx').onclick=()=>{DB.sfx=!DB.sfx;save();syncToggles();};
$('resetBtn').onclick=()=>{$('resetAsk').hidden=false;};$('resetYes').onclick=()=>{const p=me();p.stars=0;p.gems=0;p.owned=['none','explorer','beanie'];if(!p.owned.includes(p.look.hat))p.look.hat='explorer';delete PR[p.id];p.daily='';save();wallet();Lobby.rebuild();$('resetAsk').hidden=true;$('setModal').hidden=true;toastAll('기록을 지웠어요');};

/* ================= 모험 지도 (3D) ================= */
const NODES=STAGES.concat([{id:'endless',type:'endless',t:'무한의 탑',d:'보너스 · 끝없이 오르기',c:'#ff5fa8',icon:'inf'}]);
const nodeOpen=i=>i<STAGES.length?unlocked(i):(DB.teacher||stageStars(me().id,'boss')>0);
const MapV=(()=>{const cv=$('mcv');let v,T,r,scene,cam,world,ch,guide,ring,fx,ready=false,raf=0,last=0,t=0,at=0,walk=null,go=null,zz=1,fast=1,fz=0,fx0=0,drag=null,picks=[];
  const POS=NODES.map((_,i)=>i===0?[0,0]:[i%2?-3.3:3.3,-i*5.3]),ZMIN=-(NODES.length-1)*5.3-2;
  const starTex={};function starMat(on){const k=on?1:0;if(starTex[k])return starTex[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle=on?'#ffd23f':'#ffffff30';x.strokeStyle=on?'#9c7300':'#ffffff60';x.lineWidth=4;x.beginPath();for(let i=0;i<10;i++){const rr=i%2?12:28,a=-Math.PI/2+i*Math.PI/5;x.lineTo(32+Math.cos(a)*rr,34+Math.sin(a)*rr);}x.closePath();x.fill();x.stroke();return starTex[k]=new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true});}
  function lockSprite(){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#1b1f52';x.beginPath();x.arc(48,48,44,0,6.3);x.fill();x.strokeStyle='#fff';x.lineWidth=6;x.stroke();x.fillStyle='#fff';x.fillRect(30,46,36,28);x.lineWidth=7;x.beginPath();x.arc(48,46,11,Math.PI,0);x.stroke();const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.scale.set(.9,.9,1);s.renderOrder=7;return s;}
  function icon(type,c){const g=new T.Group(),{rb,toon,emi}=v;
    if(type==='book'){const a=rb(.6,.08,.8,.03,toon(0xffffff),-.31,0,0,g);a.rotation.z=.25;const b=rb(.6,.08,.8,.03,toon(0xffffff),.31,0,0,g);b.rotation.z=-.25;rb(1.3,.06,.86,.02,toon(c),0,-.1,0,g);}
    else if(type==='grid'){for(let i=0;i<3;i++)for(let j=0;j<2;j++)rb(.34,.34,.34,.08,toon(i===2&&j===0?0xffd23f:0xffffff),-.4+i*.4,j*.4,0,g);}
    else if(type==='hop'){[0,1,2].forEach(i=>rb(.32,.32,.32,.08,toon(i===2?0xffd23f:0xffffff),-.6+i*.6,Math.sin(i*1.2)*.3+(i===1?.3:0),0,g));}
    else if(type==='cmp'){[[-1,0xffffff],[1,0xffd23f]].forEach(([s,col])=>{const a=rb(.5,.14,.18,.05,toon(col),s*.3,.14,0,g);a.rotation.z=s*.6;const b=rb(.5,.14,.18,.05,toon(col),s*.3,-.14,0,g);b.rotation.z=-s*.6;});}
    else if(type==='gate'){for(let i=0;i<4;i++)rb(.1,.9,.1,.03,toon(0xffd23f),-.45+i*.3,0,0,g);rb(1.1,.14,.16,.04,toon(0xffd23f),0,.48,0,g);}
    else if(type==='snake'){['#62d44e','#2fb2ee','#ff5fa8'].forEach((col,i)=>rb(.34,.3,.34,.08,toon(col),-.5+i*.38,-.1+i*.08,0,g));const h=v.slime(0x2fbf9f);h.scale.setScalar(.36);h.position.set(.68,.05,0);h.rotation.y=-1.2;g.add(h);}
    else if(type==='man'){const a=rb(1.1,.56,.08,.05,toon(0xc4f5a0),0,.1,0,g);a.rotation.z=.12;rb(.3,.3,.1,.1,toon(0x2f9a4e),.25,.12,.05,g,false);[0,1,2].forEach(k=>{const b=rb(1.1,.56,.06,.05,toon(0xa8dcff),-.06*k,-.42+k*.05,-.08-k*.06,g);b.rotation.z=-.08;});}
    else if(type==='fish'){const b=rb(1,.56,.44,.22,toon(0xffb347),0,0,0,g);const tl=rb(.38,.44,.12,.05,toon(0xff8a1f),-.64,0,0,g);tl.rotation.z=.6;const w=new T.Mesh(new T.SphereGeometry(.09,10,8),toon(0xffffff));w.position.set(.32,.1,.22);g.add(w);const hk=new T.Mesh(new T.TorusGeometry(.16,.04,6,12,4.4),toon(0xdddddd));hk.position.set(.5,.55,0);g.add(hk);}
    else if(type==='bell'){const d=new T.Mesh(new T.SphereGeometry(.5,20,10,0,6.3,0,Math.PI/2),emi(0xffd23f,0xb07a00,.5));d.position.y=-.2;g.add(d);rb(1.2,.14,1.2,.06,toon(0x2a2236),0,-.28,0,g);rb(.16,.2,.16,.05,toon(0xffffff),0,.34,0,g);}
    else if(type==='crown'){const s=v.villain('dark');s.scale.setScalar(.42);s.position.y=-.7;g.add(s);}
    else{const k=new T.Mesh(new T.TorusKnotGeometry(.32,.1,64,8),emi(0xff8fc7,0xff3d8a,.5));g.add(k);}
    return g;}
  function build(){v=getV();if(!v)return false;T=v.T;r=v.renderer(cv);scene=new T.Scene();scene.background=new T.Color(0x0b0f30);scene.fog=new T.Fog(0x0b0f30,16,40);cam=new T.PerspectiveCamera(48,1,.3,120);v.lights(scene).intensity=.1;v.env(scene,'map');fx=v.fxSystem(scene);{const P=v.props,Ln=NODES.length*5.3,cg=new T.Group();scene.add(cg);
      for(let i=0;i<34;i++){const s=i%2?1:-1;P.cloud(cg,s*(3+Math.random()*9),-7-Math.random()*4,6-i/34*(Ln+22),1.3+Math.random()*1.5,[0xffffff,0xf2f6ff,0xffeef8][i%3]);}
      for(let i=0;i<14;i++){const s=i%2?1:-1;const g=P.isle(scene,s*(7.5+Math.random()*3),-2.5-Math.random()*2,-i/14*(Ln+6),.7+Math.random()*.6,[0x8fdc7c,0xffc6e0,0xffd98a,0x9fd8ff][i%4]);Bake.stat(T,g);const y=g.position.y;(scene.userData.tick=scene.userData.tick||[]).push(t=>{g.position.y=y+Math.sin(t*.7+i)*.2;});}Bake.stat(T,cg,18);}
    const pg=new T.BufferGeometry(),pa=new Float32Array(900*3);for(let i=0;i<900;i++){pa[i*3]=(Math.random()-.5)*30;pa[i*3+1]=Math.random()*10-4;pa[i*3+2]=8-Math.random()*(NODES.length*5.3+14);}pg.setAttribute('position',new T.BufferAttribute(pa,3));scene.add(new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.08,transparent:true,opacity:.8})));
    for(let i=0;i<0;i++){const side=i%2?1:-1;v.crystal(scene,side*(7+Math.random()*7),-Math.random()*(NODES.length*5.3+4)+4,.6+Math.random()*1.4).position.y=-2-Math.random()*3;}
    ring=new T.Mesh(new T.RingGeometry(1.75,2.05,6),new T.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.8,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;scene.add(ring);
    guide=v.guide('bandi');guide.scale.setScalar(.8);guide.position.set(-1.9,.25,.6);guide.rotation.y=.6;scene.add(guide);
    ready=true;resize();return true;}
  function rebuild(){if(world){scene.remove(world);Bake.free(world);}world=new T.Group();scene.add(world);picks=[];const p=me(),{rb,toon,emi}=v;
    NODES.forEach((s,i)=>{const [x,z]=POS[i],on=nodeOpen(i),st=i<STAGES.length?stageStars(p.id,s.id):0,col=on?new T.Color(s.c).getHex():0x5a6080;const g=new T.Group();g.position.set(x,0,z);world.add(g);
      const rock=new T.Mesh(new T.CylinderGeometry(1.75,.25,3.4,9),toon(on?0xb08058:0x8f97b5));rock.position.y=-2.3;const dg=new T.Group();g.add(dg);dg.add(rock);const rock2=new T.Mesh(new T.CylinderGeometry(2.15,1.85,.55,18),toon(on?0x7ad46c:0xa9b3cc));rock2.position.y=-.42;dg.add(rock2);
      {const P=v.props,q=x<0?-1:1;if(on){[P.tree,P.pine,P.tree][i%3](dg,q*1.75,-.75,.5+(i%2)*.12,[0x4fc46a,0x2fa58a,0xff9fc8][i%3],-.16);for(let k=0;k<5;k++){const a=k*1.25+i;P.flower(dg,Math.cos(a)*1.86,Math.sin(a)*1.86,[0xffffff,0xffb3dc,0xffe27a][k%3],-.16,.9);}if(i%3===1)P.mush(dg,-q*1.75,.6,.45,0xff5f7a,-.16);}Bake.stat(T,dg);}
      const top=new T.Mesh(new T.CylinderGeometry(1.6,1.6,.36,6),toon(col));top.position.y=-.02;top.userData.idx=i;g.add(top);picks.push(top);
      const rim=new T.Mesh(new T.CylinderGeometry(1.25,1.25,.38,6),toon(v.tint(col,0xffffff,.35)));rim.position.y=0;rim.userData.idx=i;g.add(rim);picks.push(rim);
      const ic=icon(s.icon,col);ic.position.y=1.5;ic.userData.spin=1;g.add(ic);g.userData.icon=ic;if(!on){ic.traverse(m=>{if(m.material&&m.material.color)m.material=toon(0x8088a8);});const lk=lockSprite();lk.position.set(0,1.5,.9);g.add(lk);}
      const lb=v.label(`${i<STAGES.length?(i+1)+'. ':''}${s.t}`,on?'#fffbe9':'#b9bdd8','#1b1d40',2.6);lb.position.y=3.15;g.add(lb);
      if(s.ch&&(i===0||NODES[i-1].ch!==s.ch)){const sx=x<0?-2.9:2.9;const post=new T.Group();post.position.set(x+sx,0,z+1.2);world.add(post);rb(.22,3.4,.22,.06,toon(0x7a4a24),0,.6,0,post);rb(.6,.2,.6,.06,toon(0x5a3015),0,-1.1,0,post);const sg=v.label(s.ch,s.ch==='단원 마무리'?'#ff8a3d':'#ffd23f','#1b1d40',s.ch.length>3?4:3);sg.position.y=2.6;post.add(sg);}
      if(i<STAGES.length)[0,1,2].forEach(k=>{const sp=new T.Sprite(starMat(k<st));sp.scale.set(.42,.42,1);sp.position.set((k-1)*.46,2.6,0);sp.renderOrder=7;g.add(sp);});
      if(i>0){const [px,pz]=POS[i-1],n=6;for(let k=1;k<n;k++){const f=k/n,sx=px+(x-px)*f+Math.sin(f*Math.PI)*(i%2?1:-1)*.8,sz=pz+(z-pz)*f;const stn=rb(.7,.16,.56,.06,on?toon(k%2?0xfff3d6:0xffe0a8):toon(0xb4bcd2),sx,-.08,sz,world,false);stn.rotation.y=Math.random();stn.userData.bob=k*.7;stn.userData.seg=i;stn.userData.k=k;}}});
    if(ch)scene.remove(ch);ch=v.character(p.look);ch.scale.setScalar(.75);scene.add(ch);const pp=POS[at];ch.position.set(pp[0],.18,pp[1]+.3);}
  function curIdx(){const p=me();let c=STAGES.findIndex((s,i)=>unlocked(i)&&!stageStars(p.id,s.id));return c<0?STAGES.length-1:c;}
  function card(i){const s=NODES[i],on=nodeOpen(i),p=me(),st=i<STAGES.length?stageStars(p.id,s.id):0,best=(p.stats&&p.stats.endBest)||0,el=$('stcard');el.hidden=false;
    const msg={man:s.msg||'',story:['rat','rabbit','monkey'].map(k=>GNAME[GK[k]]).join(', ').replace(/(.)$/,(m,c)=>c+((c.charCodeAt(0)-44032)%28?'이 ':'가 '))+UINFO.name.replace(/(.)$/,(m,c)=>c+((c.charCodeAt(0)-44032)%28?'을':'를'))+' 소개해 줘요.',tool:'개념 도구로 미션 3개를 해결해요.',game:'혼자 또는 친구와 1~4인으로 대결해요. 난이도를 골라요.',boss:'친구와 힘을 모아 큰 수 대왕을 물리쳐요!',endless:`무한의 탑! 층마다 제한 시간 안에 3문제(5층마다 보스 5문제)를 풀고 한 층씩 올라가요. 최고 ${(p.stats&&p.stats.towerBest)||0}층`}[s.type];
    el.innerHTML=`<div class="sch"><span class="scn" style="background:${on?s.c:'#8088a8'}">${i<STAGES.length?i+1:'∞'}</span><div><b>${s.t}</b><small>${s.d}</small></div>${i<STAGES.length?`<span class="scs">${[0,1,2].map(k=>k<st?STAR(22):STAR0(22).replace(/#ffffff22/,'#1b1d4020').replace(/#ffffff55/,'#1b1d4055')).join('')}</span>`:''}</div>
      <p>${on?msg:i<STAGES.length?'앞 단계에서 별을 받으면 열려요.':'큰 수 대왕을 물리치면 열려요.'}</p>${on?`<button class="gbtn" id="stGo">${st?'다시 하기':'시작!'}</button>`:''}`;
    const go=$('stGo');if(go)go.onclick=()=>{beep(700,.07,'triangle',.05);if(s.type==='story')location.hash='intro';else if(s.type==='man'){Man.open(s);location.hash='man';}else if(s.type==='tool'){Tool.open(s);location.hash='tool';}else if(s.type==='endless')location.hash='tower';else Setup.open(s);};}
  if(/[?&]t=/.test(location.search))window.__card=i=>card(i<0?NODES.length-1:i);
  function goTo(j){if(walk)return;if(!nodeOpen(j)){toastAll(j<STAGES.length?'앞 단계를 먼저 깨요':'큰 수 대왕을 먼저 물리쳐요');beep(200,.12,'sawtooth',.04);card(j);return;}
    if(j===at){card(j);ch.userData.hop=.5;return;}$('stcard').hidden=true;const seq=[],dir=j>at?1:-1;for(let k=at;k!==j;k+=dir){const [ax,az]=POS[k],[bx,bz]=POS[k+dir],n=6,side=((dir>0?k+1:k)%2?1:-1);for(let m=1;m<=n;m++){const f=m/n,ff=dir>0?f:1-f;seq.push([ax+(bx-ax)*f+Math.sin(ff*Math.PI)*side*.8*(dir>0?1:1),az+(bz-az)*f]);}}
    walk={seq,k:0,from:[ch.position.x,ch.position.z],p:0,to:j};beep(600,.06,'triangle',.04);}
  function loop(){raf=requestAnimationFrame(loop);const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;if(go)advance(dt*fast);
    if(walk){const tgt=walk.seq[walk.k];walk.p+=dt*(go?3.4*fast:4.2);const k=Math.min(1,walk.p),x=walk.from[0]+(tgt[0]-walk.from[0])*k,z=walk.from[1]+(tgt[1]-walk.from[1])*k;ch.position.set(x,.18+Math.sin(k*Math.PI)*.45,z+.3*(walk.k===walk.seq.length-1?k:1));ch.rotation.y=Math.atan2(tgt[0]-walk.from[0],tgt[1]-walk.from[1]);walkAnim(ch,true,t);
      if(k>=1){if(walk.k%6===5)beep(520+walk.k*12,.05,'triangle',.03);walk.from=[tgt[0],tgt[1]];walk.k++;walk.p=0;if(walk.k>=walk.seq.length){at=walk.to;DB.mapAt=at;save();walk=null;fx.burst(POS[at][0],.6,POS[at][1],[0xffd23f,0xffffff,0x8fe3ff],18,5);ch.rotation.y=0;if(go)arrive();else card(at);}}fz=ch.position.z;fx0=ch.position.x;}
    else{walkAnim(ch,false,t);ch.rotation.y*=.9;if(go&&go.joy>0){const u=ch.userData,w=Math.sin(t*11)*.22;go.joy-=dt;u.al.rotation.z=-2.35+w;u.ar.rotation.z=2.35-w;ch.position.y=.18+Math.abs(Math.sin(t*7.5))*.42;}else if(go&&ch.position.y>.18)ch.position.y=.18;if(ch.userData.hop>0){ch.userData.hop-=dt;ch.position.y=.18+Math.sin((1-ch.userData.hop/.5)*Math.PI)*.6;}}
    world.children.forEach(g=>{if(g.userData.icon){const ic=g.userData.icon;ic.rotation.y+=dt*.9;ic.position.y=1.5+Math.sin(t*2+g.position.z)*.12;{/* 캐릭터가 선 칸의 장식은 머리와 겹치지 않게 숨긴다 */const nr=Math.hypot(ch.position.x-g.position.x,ch.position.z-g.position.z)<1.5,u=ic.userData;u.b=u.b||ic.scale.x;u.q=(u.q??(nr?0:1));u.q+=((nr?0:1)-u.q)*Math.min(1,dt*9);ic.visible=u.q>.03;ic.scale.setScalar(u.b*Math.max(.01,u.q));}}if(g.userData.bob!==undefined){g.position.y=-.08+Math.sin(t*2+g.userData.bob)*.04;if(go&&g.userData.seg===go.to){const q=Math.max(0,Math.min(1,(go.t-.95-g.userData.k*.13)/.28));g.scale.setScalar(Math.max(.01,q*(1+Math.sin(q*3.14)*.45)));g.position.y+=(1-q)*(1-q)*1.6;}}});
    {/* 안내자는 내 캐릭터를 따라다닌다 */const s=ch.position.x>1?-1:ch.position.x<-1?1:-1,gx=ch.position.x+s*1.9,gz=ch.position.z+.3+(walk?-.5:0),k=1-Math.exp(-dt*(walk?5:7));guide.position.x+=(gx-guide.position.x)*k;guide.position.z+=(gz-guide.position.z)*k;}
    zz+=((go?.74:1)-zz)*(1-Math.exp(-dt*3.2));const rp=POS[at];ring.position.set(rp[0],.2,rp[1]);ring.scale.setScalar(1+Math.sin(t*4)*.04);ring.material.opacity=.5+Math.sin(t*4)*.3;ring.visible=!walk;
    guide.rotation.y=Math.atan2(cam.matrixWorld.elements[12]-guide.position.x,cam.matrixWorld.elements[14]-guide.position.z)+Math.sin(t*1.2)*.08;walkAnim(guide,false,t);guide.position.y=.4+Math.sin(t*2)*.12;guide.userData.al.rotation.z=-.4-Math.abs(Math.sin(t*3))*.6;
    fx.update(dt);const portrait=cv.clientHeight>cv.clientWidth;const cy=(portrait?13:9)*zz,cz=(portrait?12:9.5)*zz,off=(portrait?2.2:-1.3)+(1-zz)/.26*(portrait?.8:3.6);$('adv').classList.toggle('going',!!go);cam.position.x+=(fx0*.45-cam.position.x)*.08;cam.position.y=cy;cam.position.z+=(fz+cz-cam.position.z)*.08;cam.lookAt(cam.position.x,0,cam.position.z-cz-off);{/* 시점의 중심: 내 캐릭터, 지도를 멀리 옮겼으면 보고 있는 곳 */const pv=scene.userData.pivot||(scene.userData.pivot=new T.Vector3()),k=Math.max(0,Math.min(1,(Math.abs(fz-ch.position.z)-3)/4)),cx=cam.position.x,cc=cam.position.z-cz-off;pv.set(ch.position.x+(cx-ch.position.x)*k,.8,ch.position.z+(cc-ch.position.z)*k);}r.render(scene,cam);}
  /* 통과한 칸에서 기뻐하기 → 징검돌이 하나씩 놓임 → 다음 칸으로 걸어가기 → 도착 */
  function advance(dt){const g=go,o=g.t;g.t+=dt;const hit=x=>o<x&&g.t>=x,[x,z]=POS[g.from];
    if(hit(.15)){V.setMood(ch,'happy');V.setMood(guide,'happy');chord([523,659,784,1047],.13,'triangle',.08,70);fx.burst(x,1.6,z,[0xffd23f,0xff9fcf,0x8fe3ff,0xffffff],46,8);fx.text('통과!',x,3.4,z+.6,'#ffd23f',3.4);}
    for(let k=1;k<6;k++)if(hit(.95+k*.13+.2)){const [ax,az]=POS[g.from],[bx,bz]=POS[g.to],f=k/6;fx.spark(ax+(bx-ax)*f+Math.sin(f*Math.PI)*(g.to%2?1:-1)*.8,.3,az+(bz-az)*f,[0xfff3a0,0xffffff],6,2.5);beep(440+k*70,.07,'triangle',.05);}
    if(!g.w&&g.t>=2.05){g.w=1;g.joy=0;goTo(g.to);if(!walk)go=null;}
    if(g.end!=null&&(g.end-=dt)<=0){go=null;fast=1;V.setMood(ch,'idle');V.setMood(guide,'idle');card(at);}}
  function arrive(){go.end=1;go.joy=1;chord([659,784,1047,1319],.12,'triangle',.08,60);fx.burst(POS[at][0],1.8,POS[at][1],[0xffd23f,0xff9fcf,0x8fe3ff,0xb9f28c],44,8);}
  function resize(){if(!ready)return;const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=h>w?56:44;cam.updateProjectionMatrix();}
  new ResizeObserver(resize).observe($('adv'));
  cv.addEventListener('pointerdown',e=>{drag={y:e.clientY,x:e.clientX,z:fz,fx:fx0,moved:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
  cv.addEventListener('pointermove',e=>{if(!drag||walk)return;const dy=e.clientY-drag.y,dx=e.clientX-drag.x;if(Math.hypot(dx,dy)>8)drag.moved=true;});
  /* 두 손가락·마우스 오른쪽 끌기: 보고 있는 방향 기준으로 지도 옮기기 */
  Orbit.state('mcv').pan=(dx,dy)=>{if(walk)return;const a=Orbit.yaw('mcv'),c=Math.cos(a),s=Math.sin(a),k=.035/Orbit.state('mcv').zoom;fz=Math.max(ZMIN,Math.min(2,fz-(dy*c-dx*s)*k));fx0=Math.max(-14,Math.min(14,fx0-(dx*c+dy*s)*k*2.2));};
  cv.addEventListener('pointercancel',()=>drag=null);
  cv.addEventListener('pointerup',e=>{if(go){fast=3;drag=null;return;}if(drag&&!drag.moved&&ready){const rc=cv.getBoundingClientRect(),m=new T.Vector2((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1),ray=new T.Raycaster();ray.setFromCamera(m,cam);const hit=ray.intersectObjects(picks,false)[0];if(hit)goTo(hit.object.userData.idx);}drag=null;});
  return {show(){if(!ready&&!build())return;at=Math.min(DB.mapAt??curIdx(),NODES.length-1);if(!nodeOpen(at))at=curIdx();const c=curIdx();if(DB.mapAt==null)at=c;walk=null;go=null;fast=1;const cl=CLEARED?STAGES.findIndex(s=>s.id===CLEARED):-1;CLEARED=null;if(cl>=0&&cl+1<NODES.length&&nodeOpen(cl)&&nodeOpen(cl+1)){at=cl;go={from:cl,to:cl+1,t:-.45,joy:2.4};DB.mapAt=cl+1;save();}rebuild();guide.position.x=ch.position.x+(ch.position.x>1?-1.9:ch.position.x<-1?1.9:-1.9);guide.position.z=ch.position.z+.3;fz=POS[at][1];fx0=POS[at][0];resize();last=performance.now();cam.position.x=fx0*.45;cam.position.z=fz+(cv.clientHeight>cv.clientWidth?12:9.5);cancelAnimationFrame(raf);if(go)$('stcard').hidden=true;loop();if(!go)card(at);
      const p=me(),tot=STAGES.reduce((a,s)=>a+stageStars(p.id,s.id),0);$('advSum').textContent=`${p.name} · 별 ${tot}/${STAGES.length*3}${DB.teacher?' · 관리자 모드':''}`;
      if(!go&&c!==at&&nodeOpen(c)&&!walk&&stageStars(p.id,STAGES[Math.max(0,c-1)].id)&&c===at+1)setTimeout(()=>goTo(c),700);},hide(){cancelAnimationFrame(raf);}};})();
function drawAdv(){MapV.show();}

/* ================= 게임 준비 ================= */
const Setup=(()=>{let n=1,D=DB.lastD??1,slots=[],stage=null,C=DB.lastC??0;const CPUOK=['bell'];
  function open(s){stage=s;n=Math.min(n,4);if(!slots.length)slots=[DB.active];fill();$('setupTitle').textContent=s.t+(s.type==='boss'?' · 협동':'');$('setup').hidden=false;draw();}
  function fill(){slots=slots.slice(0,n);while(slots.length<n){const free=DB.list.find(p=>!slots.includes(p.id));slots.push((free||newProfile()).id);}save();}
  function draw(){$('segN').innerHTML=[1,2,3,4].map(k=>`<button data-n="${k}" aria-pressed="${k===n}">${k}명</button>`).join('');
    $('slots').innerHTML=slots.map((id,i)=>{const p=prof(id);return `<div class="slot" style="border-color:${PCOL[i]}"><img src="${thumbOf(p)}" alt=""><div><span class="pt" style="background:${PCOL[i]};color:#1b1d40">${i+1}P</span><b>${esc(p.name)}</b></div><div class="cyc"><button data-cy="${i}" data-d="-1" aria-label="이전 캐릭터">◀</button><button data-cy="${i}" data-d="1" aria-label="다음 캐릭터">▶</button></div></div>`;}).join('')+(n>1?`<p style="grid-column:1/-1;margin:0;font-size:13px;font-weight:600;color:#5a5f8f">화면을 ${n===2?'왼쪽·오른쪽':'네 칸'}으로 나눠 각자 자기 칸을 끌어 조작해요. 키보드: 1P WASD · 2P 방향키${n>2?' · 3P IJKL · 4P TFGH':''}</p>`:'');
    const ok=stage&&CPUOK.includes(stage.view||stage.id);$('cpuBox').hidden=!ok;C=Math.min(C,4-n);if(ok)$('segC').innerHTML=[0,1,2,3].map(k=>`<button data-c="${k}" aria-pressed="${k===C}" ${k>4-n?'disabled':''}>${k?k+'명':'없음'}</button>`).join('');
    $('segD').innerHTML=DIFF.map((d,k)=>`<button data-d="${k}" aria-pressed="${k===D}">${d.n}<small>${d.d}</small></button>`).join('');}
  $('segN').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;n=+b.dataset.n;fill();draw();});
  $('segC').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b||b.disabled)return;C=+b.dataset.c;draw();});
  $('segD').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;D=+b.dataset.d;draw();});
  $('slots').addEventListener('click',e=>{const b=e.target.closest('[data-cy]');if(!b)return;const i=+b.dataset.cy,d=+b.dataset.d,ids=DB.list.map(p=>p.id);let k=ids.indexOf(slots[i]);for(let t=0;t<ids.length;t++){k=(k+d+ids.length)%ids.length;if(!slots.includes(ids[k])||ids[k]===slots[i])break;}if(!slots.includes(ids[k]))slots[i]=ids[k];draw();});
  $('setupX').onclick=()=>{$('setup').hidden=true;};
  $('setupGo').onclick=()=>{$('setup').hidden=true;DB.lastD=D;DB.lastC=C;save();if(window.__two&&__two.go({n,D,slots,stage}))return;const players=slots.map((id,i)=>({p:prof(id),idx:i,score:0}));if(players.length>1)players.forEach(x=>stat(x.p,'multi',true));LASTP=players;PENDING={stage,players,D,cpu:CPUOK.includes(stage.view||stage.id)?C:0};location.hash=stage.view||stage.id;};
  return {open,get stage(){return stage;}};})();
let PENDING=null,LASTP=[];

/* ================= 오늘의 도전 ================= */
const Daily=(()=>{let qs=[],k=0,res=[],reward=false;const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
  function start(){const p=me();reward=p.daily!==today();qs=Array.from({length:5},()=>randQ(1));k=0;res=[];draw();}
  const TIP={'읽기':'오른쪽부터 <b>4자리씩</b> 끊고 만·억·조를 붙여 읽어!','수로 쓰기':'억·만 앞의 수를 <b>4칸씩</b> 채우고, 빈 자리는 <b>0</b>!','자릿값':'밑줄 친 숫자 <b>뒤에 남은 자리 수</b>만큼 0을 붙여 봐!','뛰어 세기':'<b>어느 자리</b>가 1씩 커지는지 살펴봐!','크기 비교':'<b>자릿수</b>부터 보고, 같으면 <b>높은 자리부터</b> 비교!'};
  function side(p,tip){return `<aside class="dside"><img src="${thumbOf(p)}" alt=""><b class="jua">${esc(p.name)}</b><small style="color:#c9cdf6;font-weight:800">하루 한 번 · 별 최대 5개</small><div class="dprog">${qs.map((_,i)=>`<i class="${i<res.length?(res[i]?'ok':'no'):i===k?'now':''}"></i>`).join('')}</div>
    <div class="dtip"><div class="av"><img class="pimg" src="${PIMG()}" alt=""></div><p>${tip}</p></div></aside>`;}
  function draw(){const p=me(),w=$('dwrap');
    if(k>=qs.length){const c=res.filter(Boolean).length,g=c===5?1:0;if(reward){p.daily=today();stat(p,'dailyDays');if(c===5)stat(p,'dailyPerfect',true);award([p.id],null,{[p.id]:c},{[p.id]:g});}
      w.innerHTML=`<div class="dlay">${side(p,c>=4?'대단해! 큰 수 박사가 다 됐는걸?':'틀린 문제는 개념 도구함에서 한 번 더 살펴보자!')}<div class="dq"><h3 style="font-size:clamp(34px,5vw,56px)">${c} / 5 정답!</h3>
      ${reward?`<div class="reward" style="background:#3b41b8;color:#fff"><span>${STAR(26)}+${c}</span>${g?`<span>${GEM(26)}+1</span>`:''}</div>`:'<p style="font-weight:800">오늘 보상은 이미 받았어요. 연습은 얼마든지!</p>'}
      <div class="srow"><button class="gbtn b" id="dAgain">한 번 더</button><button class="gbtn" data-go="lobby">로비로</button></div></div></div>`;$('dAgain').onclick=start;chord(c>=4?[659,784,1047,1319]:[523,659]);return;}
    const q=qs[k];w.innerHTML=`<div class="dlay">${side(p,TIP[q.type])}<div class="dq"><span class="dno">${k+1} / 5 · ${q.type}</span>
      <div class="qtext">${q.text}</div><div class="ch">${q.opts.map((o,i)=>`<button data-c="${i}" class="o${i}"><i>${'가나다'[i]}</i>${esc(o)}</button>`).join('')}</div><div id="dexp"></div>${reward?'':'<p style="font-size:13px;margin:8px 0 0;color:#5a5f8f">오늘 보상은 받았어요 · 연습 중</p>'}</div></div>`;}
  $('dwrap').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b||b.disabled)return;const q=qs[k],ok=+b.dataset.c===q.ans;$('dwrap').querySelectorAll('[data-c]').forEach((x,i)=>{x.disabled=true;if(i===q.ans)x.style.outline='4px solid #2fbf6f';else if(x===b)x.style.opacity=.45;});
    track(q.type,ok);res.push(ok);ok?chord([659,784,1047]):beep(180,.2,'sawtooth',.06);$('dexp').innerHTML=`<div class="exp"><b>${ok?'정답!':'아쉬워요!'}</b> ${q.type==='크기 비교'?'자릿수와 높은 자리부터 비교해요.':`정답: ${esc(q.opts[q.ans])}`}</div><button class="gbtn" id="dNext" style="width:100%;margin-top:10px">${k<4?'다음 문제':'결과 보기'}</button>`;$('dNext').onclick=()=>{k++;draw();};});
  /* 무한 도전 */
  let E=null;
  function endless(){E={hp:3,n:0};k=0;nextE();}
  function nextE(){const p=me(),w=$('dwrap'),best=(p.stats&&p.stats.endBest)||0;
    if(E.hp<=0){const r=Math.min(10,Math.floor(E.n/5)),nb=E.n>best;if(nb)stat(p,'endBest',E.n);const g=award([p.id],null,{[p.id]:r});
      w.innerHTML=`<div class="dlay">${sideE(p,nb?'신기록이야! 대단해!':'틀린 유형은 개념 도구함에서 다시 살펴보자!')}<div class="dq"><h3 style="font-size:clamp(34px,5vw,56px)">${E.n}문제 연속!</h3><p style="font-weight:800">${nb?'새 최고 기록!':`최고 기록 ${best}문제`}</p>
        <div class="reward" style="background:#3b41b8;color:#fff"><span>${STAR(26)}+${g[p.id]}</span></div><p style="font-size:13px;margin:6px 0 0">5문제마다 별 1개 (최대 10개)</p>
        <div class="srow"><button class="gbtn b" id="eAgain">다시 도전</button><button class="gbtn" data-go="adv">지도로</button></div></div></div>`;$('eAgain').onclick=endless;chord(nb?[659,784,1047,1319]:[523,659]);return;}
    const D=E.n<6?0:E.n<14?1:2;E.q=randQ(D);const q=E.q;
    w.innerHTML=`<div class="dlay">${sideE(p,TIP[q.type])}<div class="dq"><span class="dno">${E.n+1}번째 · ${q.type} · ${DIFF[D].n}</span><div class="qtext">${q.text}</div><div style="display:flex;align-items:center;gap:8px"><div class="btimer" style="flex:1;height:10px;margin:0"><i id="etime" style="width:100%"></i></div><b id="etimeN" class="jua" style="min-width:40px;text-align:right"></b></div><div class="ch">${q.opts.map((o,i)=>`<button data-e="${i}" class="o${i}"><i>${'가나다'[i]}</i>${esc(o)}</button>`).join('')}</div><div id="dexp"></div></div></div>`;timerE();}
  function sideE(p,tip){return `<aside class="dside"><img src="${thumbOf(p)}" alt=""><b class="jua">${esc(p.name)}</b><small style="color:#c9cdf6;font-weight:800">맞힌 문제 ${E.n} · 최고 ${(p.stats&&p.stats.endBest)||0}</small><div class="hearts" style="display:flex;gap:4px">${[0,1,2].map(i=>`<span style="width:26px;display:inline-block">${HEART(i<E.hp)}</span>`).join('')}</div>
    <div class="dtip"><div class="av"><img class="pimg" src="${PIMG()}" alt=""></div><p>${tip}</p></div></aside>`;}
  function answerE(c){if(!E||E.done)return;E.done=true;cancelAnimationFrame(E.raf);const q=E.q,ok=c===q.ans;$('dwrap').querySelectorAll('[data-e]').forEach((x,i)=>{x.disabled=true;if(i===q.ans)x.style.outline='4px solid #2fbf6f';else if(i===c)x.style.opacity=.45;});
    if(ok){E.n++;chord([659,784,1047]);}else{E.hp--;beep(180,.2,'sawtooth',.06);}
    $('dexp').innerHTML=`<div class="exp"><b>${ok?'정답!':c<0?'시간이 끝났어요!':'아쉬워요!'}</b> ${ok?'':`정답: <b>${esc(q.opts[q.ans])}</b><br><span style="font-size:14px">${wrongWhy(q,c,false)}</span>`}</div><button class="gbtn" id="eNext" style="width:100%;margin-top:10px">${E.hp>0?'다음 문제':'결과 보기'}</button>`;$('eNext').onclick=nextE;}
  $('dwrap').addEventListener('click',ev=>{const b=ev.target.closest('[data-e]');if(!b||b.disabled||!E)return;answerE(+b.dataset.e);});
  function timerE(){E.done=false;E.tmax=Math.max(24,34-Math.floor(E.n/4));E.left=E.tmax;let lt=performance.now();const tick=now=>{if(VIEW!=='endless'||E.done)return;E.left-=(now-lt)/1000;lt=now;const bar=$('etime'),tx=$('etimeN');if(bar){bar.style.width=Math.max(0,E.left/E.tmax*100)+'%';bar.style.background=E.left<4?'#ff5f6d':'#ff8fc7';}if(tx)tx.textContent=Math.ceil(Math.max(0,E.left))+'초';if(E.left<=0){answerE(-1);return;}E.raf=requestAnimationFrame(tick);};E.raf=requestAnimationFrame(tick);}
  return {start,endless};})();

/* ================= 개념 도구 + 탐구 미션 ================= */
const Tool=(()=>{let S={mode:'pv',digits:Array(16).fill(0),sel:4,step:4,hops:[],a:'352000000',b:'350980000'},stage=null,M=null;
  const numStr=()=>strip(S.digits.join(''));
  function setNum(s){s=strip(String(s).replace(/\D/g,'')).slice(-16);S.digits=('0'.repeat(16-s.length)+s).split('').map(Number);}
  setNum('352045100000');
  function drawShow(){const s=numStr();$('bigNum').textContent=fmt(s);$('readNum').textContent=readKo(s);$('mixNum').textContent='수와 한글로: '+mixKo(s);}
  function drawBoard(flash=[]){const names=['조','억','만','일'],len=numStr().length;let h='<div class="grow head"><span></span><span>천</span><span>백</span><span>십</span><span>일</span><span></span></div>';
    names.forEach((nm,g)=>{const v=parseInt(S.digits.slice(g*4,g*4+4).join(''),10);h+=`<div class="grow"><div class="gname" style="background:${GCOL[3-g]}">${nm}</div>`;
      for(let c=0;c<4;c++){const i=g*4+c,d=S.digits[i];h+=`<button class="cell${i===S.sel?' on':''}${i<16-len?' z':''}${flash.includes(i)?' blink':''}" data-i="${i}" aria-label="${placeName(15-i)}의 자리 ${d}">${d}</button>`;}
      h+=`<div class="gval">${v?`<span style="border-color:${GCOL[3-g]}">${v}${nm==='일'?'':nm}</span>`:''}</div></div>`;});$('board').innerHTML=h;}
  function drawSide(){const el=$('side');
    if(S.mode==='pv'){const i=S.sel,pow=15-i,d=S.digits[i],val=d?String(d)+'0'.repeat(pow):'0';
      el.innerHTML=`<h2>선택한 숫자 알아보기</h2><div class="note">숫자 <b>${d}</b>${josa_(d,'은','는')} <b>${placeName(pow)}의 자리</b> 숫자이고,<br><b>${fmt(val)}</b>${d?` (${readKo(val)})`:''}을(를) 나타내요.</div>
      <p>같은 숫자라도 <b>어느 자리에 있느냐</b>에 따라 값이 달라요. 한 칸 왼쪽으로 가면 10배가 돼요.</p><div class="note">큰 수는 <b>오른쪽부터 4자리씩</b> 끊어서 <b>만, 억, 조</b>를 붙여 읽어요.<br>${esc(fmt(numStr()))} → ${esc(mixKo(numStr()))}</div>
      <div class="ctl"><button id="x10">10배 하기</button><button id="d10">10으로 나누기</button></div>`;}
    else if(S.mode==='hop'){const steps=[4,5,6,7,8,9,10,11,12];
      el.innerHTML=`<h2>뛰어 세기</h2><p style="margin-top:0">얼마씩 뛸지 고르고 뛰어 보세요. <b>바뀌는 자리</b>가 반짝여요.</p><div class="ctl">${steps.map(p=>`<button data-st="${p}" class="${p===S.step?'btn p':''}">${readKo('1'+'0'.repeat(p))}씩</button>`).join('')}</div>
      <div class="ctl"><button class="btn" id="hb">◀ 거꾸로</button><button class="btn p" id="hf">뛰어 세기 ▶</button></div><div class="hops">${S.hops.slice(-5).map((h,k)=>(k?'<span class="arr">→</span>':'')+`<span class="hop">${fmt(h)}</span>`).join('')}</div>
      <div class="note" style="margin-top:10px">${readKo('1'+'0'.repeat(S.step))}씩 뛰어 세면 <b>${placeName(S.step)}의 자리</b> 숫자가 1씩 커져요. 9 다음에는 윗자리로 받아올림돼요.</div>`;}
    else{el.innerHTML=`<h2>두 수의 크기 비교</h2><div class="cmpin2"><div><label class="l" for="ca">첫째 수</label><input id="ca" inputmode="numeric" value="${esc(S.a)}"></div><div class="vsym" id="vsym">?</div><div><label class="l" for="cb">둘째 수</label><input id="cb" inputmode="numeric" value="${esc(S.b)}"></div></div>
      <div class="ctl"><button class="btn p" id="cgo">비교하기</button><button class="btn" id="crnd">다른 문제</button></div><div id="cout"></div>`;compare();}}
  function compare(){const a=strip(S.a.replace(/\D/g,'')).slice(0,16),b=strip(S.b.replace(/\D/g,'')).slice(0,16),o=$('cout');if(!o)return;let msg,j=-1,sym,lenDiff=a.length!==b.length;
    if(lenDiff){sym=a.length>b.length?'>':'<';msg=`자릿수가 달라요. <b>${a.length}자리 수</b>와 <b>${b.length}자리 수</b> → 자릿수가 많은 수가 더 커요.`;}
    else{for(let k=0;k<a.length;k++)if(a[k]!==b[k]){j=k;break;}if(j<0){sym='=';msg='두 수가 같아요.';}else{sym=a[j]>b[j]?'>':'<';msg=`자릿수가 같으니 <b>가장 높은 자리부터</b> 비교해요. <b>${placeName(a.length-1-j)}의 자리</b>에서 ${a[j]}와 ${b[j]}가 달라요.`;}}
    const n=Math.max(a.length,b.length),A=a.padStart(n,' '),B=b.padStart(n,' '),lj=lenDiff?n-Math.min(a.length,b.length)-1:j;
    let h=`<div class="ctab" style="grid-template-columns:58px repeat(${n},minmax(0,1fr))"><span></span>`;
    for(let k=0;k<n;k++){const pow=n-1-k,g=Math.floor(pow/4);h+=`<span class="ch1" style="background:${GCOL[g]}">${['일','십','백','천'][pow%4]}${pow%4===0&&pow>0?`<i>${UNIT[g]}</i>`:''}</span>`;}
    [[A,'첫째'],[B,'둘째']].forEach(([X,lab])=>{h+=`<span class="rl">${lab}</span>`;for(let k=0;k<n;k++){const c=X[k]===' '?'emp':lenDiff?(k<=lj?'diff':''):(j<0?'':k<j?'same':k===j?'diff':'');h+=`<span class="cc ${c}">${X[k]===' '?'':X[k]}</span>`;}});
    h+=`<span></span>`;for(let k=0;k<n;k++)h+=`<span class="mk">${(lenDiff?k===0:k===j)?'▲ 여기서 결정':''}</span>`;h+='</div>';
    o.innerHTML=`${h}<div class="note">${msg}</div><div class="res2"><span>${esc(fmt(a))}</span><b>${sym}</b><span>${esc(fmt(b))}</span></div>`;const v=$('vsym');if(v)v.textContent=sym;}
  function mkCompare(n){const base=randNum(n),j=ri(1,Math.min(4,n-2));const a=base.split(''),b=base.split('');const d1=ri(0,8);a[j]=String(d1);b[j]=String(ri(d1+1,9));for(let k=j+1;k<n;k++){a[k]=String(ri(0,9));b[k]=String(ri(0,9));}return Math.random()<.5?[a.join(''),b.join('')]:[b.join(''),a.join('')];}
  function draw(f){drawShow();drawBoard(f);drawSide();const c=S.mode==='cmp';document.querySelector('#tool .show').hidden=c;$('boardPanel').hidden=c;document.querySelector('#tool .grid2').classList.toggle('one',c);$('keypad').hidden=S.mode!=='pv';$('subTabs').hidden=!!stage;
    document.querySelectorAll('#subTabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));checkM();drawM();}
  /* 미션 */
  function missions(mode){if(mode==='pv'){const t=randNum(8);return [
      {txt:'자릿값 판에 <b>3억 2045만</b>을 만들어 보세요.',ok:()=>numStr()==='320450000'},
      {txt:`<b>${esc(readKo(t))}</b>을(를) 판에 만들어 보세요.`,ok:()=>numStr()===t},
      {txt:'<b>천만의 자리 숫자가 7</b>인 아홉 자리 수를 만들어 보세요.',ok:()=>{const s=numStr();return s.length===9&&s[1]==='7';}}];}
    if(mode==='hop')return [
      {txt:'25,000에서 <b>1만씩</b> 4번 뛰어 세어 보세요.',start:'25000',step:4,ok:()=>numStr()==='65000'},
      {txt:'3억 200만에서 <b>1000만씩</b> 5번 뛰어 세어 보세요.',start:'302000000',step:7,ok:()=>numStr()==='352000000'},
      {txt:'1조 9500억에서 <b>1000억씩</b> 4번 뛰면 몇 조가 될까요? 직접 뛰어 보세요.',start:'1950000000000',step:11,ok:()=>numStr()==='2350000000000'}];
    return [0,1,2].map(i=>{const q=mkCompare(ri(7+i*2,9+i*2));return {cmp:q,txt:`어느 수가 더 클까요? 알맞은 기호를 골라요.`};});}
  function startM(i){const m=M.list[i];if(m.start){setNum(m.start);S.step=m.step;S.hops=[numStr()];}if(m.cmp){S.a=m.cmp[0];S.b=m.cmp[1];}}
  function checkM(){if(!M||M.done)return;const m=M.list[M.i];if(m.ok&&m.ok()){M.ok++;passM();}}
  function celebrate(n,total,done,ok){const old=document.querySelector('.mpop');if(old)old.remove();const d=document.createElement('div');d.className='mpop';
    const conf=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#ffd23f','#ff5fa8','#55dcff','#7bd64a','#9466ff'][i%5]};animation-delay:${(Math.random()*.4).toFixed(2)}s;animation-duration:${(1.2+Math.random()*.8).toFixed(2)}s;transform:rotate(${ri(0,90)}deg)"></i>`).join('');
    d.innerHTML=`<div class="conf">${conf}</div><div class="mbox"><div class="hero"><img class="meimg" src="${thumbOf(me())}" alt="${esc(me().name)}"></div><h3>${done?'탐구 완료!':'미션 성공!'}</h3><div class="mchk${total>6?' many':''}">${Array.from({length:total},(_,k)=>`<span class="${k<n?'ok':''}">${k<n?'✓':k+1}</span>`).join('')}</div>
      <p>${done?`별 ${ok}개를 받았어요!`:`미션 ${n} / ${total} 완료`}</p><button class="gbtn">${done?'지도로 가기':'다음 미션 ▶'}</button></div>`;
    document.body.appendChild(d);Hero.mount(d.querySelector('.hero'),me().look,done?(ok>=2?'win3':'win'):'win');chord(done?[523,659,784,1047,1319]:[659,784,1047,1319],.16,'triangle',.08,80);
    const close=()=>{if(!d.isConnected)return;d.classList.add('out');setTimeout(()=>d.remove(),250);};d.querySelector('button').onclick=e=>{e.stopPropagation();close();if(done)location.hash='adv';};setTimeout(()=>{d.onclick=close;},900);if(!done)setTimeout(close,2800);}
  function passM(){Guide.react(M.i+1>=M.list.length?'cheer':'happy');M.i++;const done=M.i>=M.list.length;celebrate(M.i,M.list.length,done,M.ok);if(done){M.done=true;finishM();}else{startM(M.i);setTimeout(()=>draw(),10);}}
  function drawM(){const box=$('mission');if(!M){box.hidden=true;return;}box.hidden=false;const m=M.list[Math.min(M.i,M.list.length-1)];
    if(M.done){box.innerHTML=`<div class="av"><img class="pimg" src="${PIMG()}" alt=""></div><div style="flex:1"><h3>탐구 완료!</h3><p>별 ${M.ok}개를 받았어요. 지도로 돌아가 다음 단계를 열어요.</p><div class="mdots">${M.list.map((_,k)=>`<i class="on"></i>`).join('')}</div><button class="gbtn" style="margin-top:8px;min-height:46px;font-size:18px" data-go="adv">지도로</button></div>`;return;}
    box.innerHTML=`<div class="av"><img class="pimg" src="${PIMG()}" alt=""></div><div style="flex:1"><h3>탐구 미션 ${M.i+1}/${M.list.length}</h3><p>${m.txt}</p>
      ${m.cmp?`<div class="crow" style="margin-top:6px">${esc(fmt(m.cmp[0]))} <b style="margin:0 6px">?</b> ${esc(fmt(m.cmp[1]))}</div><div class="cmpq"><button data-sym=">">&gt;</button><button data-sym="<">&lt;</button></div>`:''}
      <div class="mdots">${M.list.map((_,k)=>`<i class="${k<M.i?'on':k===M.i?'now':''}">${k<M.i?'✓':k+1}</i>`).join('')}</div></div>`;Guide.mount(box.querySelector('.av'),'rat');}
  function finishM(){const pid=me().id;award([pid],stage.id,{[pid]:Math.max(1,M.ok)});drawM();}
  $('mission').addEventListener('click',e=>{const b=e.target.closest('[data-sym]');if(!b||!M||M.done)return;const m=M.list[M.i],gt=BigInt(m.cmp[0])>BigInt(m.cmp[1]),ok=(b.dataset.sym==='>')===gt;
    S.a=m.cmp[0];S.b=m.cmp[1];drawSide();if(ok){M.ok++;passM();}else{beep(180,.2,'sawtooth',.06);toastAll('아래 설명을 보고 다시!');Guide.react('sad');M.i++;if(M.i>=M.list.length){M.done=true;finishM();}else{startM(M.i);setTimeout(()=>{drawM();},1400);} drawM();}});
  $('tool').addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.closest('#mission'))return;
    if(t.dataset.m){S.mode=t.dataset.m;if(S.mode==='hop')S.hops=[numStr()];draw();return;}
    if(t.dataset.i){S.sel=+t.dataset.i;draw();beep(500,.04,'triangle',.03);return;}
    if(t.dataset.k!==undefined){putDigit(+t.dataset.k);return;}
    if(t.dataset.mv){S.sel=Math.max(0,Math.min(15,S.sel+ +t.dataset.mv));draw();return;}
    if(t.dataset.pre){setNum(t.dataset.pre);S.hops=[numStr()];draw();return;}
    if(t.dataset.st){S.step=+t.dataset.st;S.hops=[numStr()];draw();return;}
    const before=S.digits.slice();
    switch(t.id){case 'up':S.digits[S.sel]=(S.digits[S.sel]+1)%10;break;case 'dn':S.digits[S.sel]=(S.digits[S.sel]+9)%10;break;
      case 'rnd':setNum(randNum(ri(6,12)));S.hops=[numStr()];break;case 'clr':setNum('0');S.hops=['0'];break;
      case 'x10':if(S.digits[0]===0)setNum(numStr()+'0');break;case 'd10':setNum(numStr().slice(0,-1)||'0');break;
      case 'hf':case 'hb':{let v=BigInt(numStr())+(t.id==='hf'?1n:-1n)*(10n**BigInt(S.step));if(v<0n)v=0n;if(v>=10n**16n)return;setNum(v.toString());S.hops.push(numStr());beep(500+S.hops.length*40,.06,'triangle',.04);break;}
      case 'cgo':S.a=$('ca').value;S.b=$('cb').value;compare();return;
      case 'crnd':{const q=mkCompare(ri(7,12));S.a=q[0];S.b=q[1];drawSide();return;}
      default:return;}
    draw(S.digits.map((d,i)=>d!==before[i]?i:-1).filter(i=>i>=0));});
  function putDigit(d){const i=S.sel;S.digits[i]=d;if(S.sel<15)S.sel++;beep(520+d*30,.05,'triangle',.04);draw([i]);}
  addEventListener('keydown',ev=>{if(VIEW!=='tool'||S.mode!=='pv'||ev.target.tagName==='INPUT')return;if(/^[0-9]$/.test(ev.key)){putDigit(+ev.key);ev.preventDefault();}
    else if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){S.sel=Math.max(0,Math.min(15,S.sel+(ev.key==='ArrowLeft'?-1:1)));draw();ev.preventDefault();}
    else if(ev.key==='Backspace'){S.digits[S.sel]=0;if(S.sel>0)S.sel--;draw();ev.preventDefault();}});
  $('toolBack').onclick=()=>{location.hash=stage?'adv':'lobby';};
  return {celebrate,skip(){if(M&&!M.done){M.ok++;passM();}},open(s){stage=s;if(s){S.mode=s.mode;M={list:missions(s.mode),i:0,ok:0,done:false};if(s.mode==='pv'){setNum('0');S.sel=7;}startM(0);$('toolTitle').textContent=s.t;}else{M=null;$('toolTitle').textContent='개념 도구함';}S.hops=[numStr()];},draw,
    snapshot:()=>({mode:S.mode,digits:S.digits,sel:S.sel,step:S.step,a:S.a,b:S.b}),restore(d){if(d&&d.digits)Object.assign(S,d);}};})();
