/* ================= 5학년 틀: 4등신 캐릭터를 화면 전체에 끼운다 ================= */
const KIND5=[['rat','쥐'],['ox','소'],['tiger','호랑이'],['rabbit','토끼'],['dragon','용'],['snake','뱀'],['horse','말'],['sheep','양'],['monkey','원숭이'],['rooster','닭'],['dog','개'],['pig','돼지']];
const OUT5=[{id:'trench',n:'탐정 코트',p:0},{id:'jacket',n:'출동 점퍼',p:0},{id:'hoodie',n:'해커 후드티',p:0},{id:'engineer',n:'발명가 작업복',p:25},{id:'pilot',n:'비행복',p:35},{id:'phantom',n:'괴도 연미복',p:50}];
const HAT5=[{id:'none',n:'없음',p:0},{id:'fedora',n:'탐정 모자',p:0},{id:'goggles',n:'고글',p:0},{id:'phones',n:'헤드폰',p:0},{id:'cap',n:'야구 모자',p:0},{id:'beanie',n:'털모자',p:8},{id:'ribbon',n:'리본',p:10},{id:'headset',n:'통신기',p:15},{id:'tophat',n:'실크해트',p:20},{id:'crown',n:'왕관',p:40}];
const GLS5=[{id:'none',n:'없음',p:0},{id:'round',n:'동그란 안경',p:0},{id:'square',n:'뿔테 안경',p:8},{id:'sun',n:'선글라스',p:12},{id:'mono',n:'외알 안경',p:15},{id:'mask',n:'괴도 가면',p:25}];
const ACC5=[{id:'none',n:'없음',p:0},{id:'badge',n:'별 배지',p:0},{id:'scarf',n:'목도리',p:8},{id:'bag',n:'어깨 가방',p:10},{id:'pack',n:'배낭',p:14},{id:'wings',n:'날개',p:40}];
/* 5·6학년이 함께 쓰는 새 물건들 */
const HATX=[['party','고깔 모자',6],['flower','꽃 화관',8],['catear','고양이 귀 머리띠',8],['straw','밀짚모자',8],['beret','베레모',8],['hard','안전모',8],['chef','요리사 모자',10],['prop','프로펠러 모자',12],['santa','산타 모자',12],['pirate','해적 모자',14],['witch','마법사 모자',16],['halo','천사 고리',20]].map(([id,n,p])=>({id,n,p})),
 GLSX=[['heart','하트 안경',8],['star','별 안경',8],['tri3d','3D 안경',8],['patch','별 안대',10],['swirl','뱅글뱅글 안경',10],['pixel','네모네모 선글라스',12]].map(([id,n,p])=>({id,n,p})),
 ACCX=[['bow','나비넥타이',0],['tie','넥타이',6],['medal','금메달',8],['jewel','보석 목걸이',10],['lei','꽃 목걸이',8],['camera','사진기',10],['balloon','풍선 다발',12],['cape','빨간 망토',14],['guitar','기타',16],['butterfly','나비 날개',22]].map(([id,n,p])=>({id,n,p}));
HAT5.push(...HATX);GLS5.push(...GLSX);ACC5.push(...ACCX);
/* 2학기 옷장: 캐릭터는 그대로, 고르는 물건은 새것으로 */
const N5=L=>L.map(([id,n,p])=>({id,n,p})),W2H=N5([['bucket','버킷햇',0],['starpin','별 머리핀',0],['muffs','귀마개',8],['rainhood','개구리 우비 모자',10],['lampcap','탐험 헤드램프',10],['bear','곰돌이 모자',14],['minicrown','꼬마 왕관',14],['laurel','월계관',18],['jester','광대 모자',20]]),W2G=N5([['cateye','고양이눈 안경',0],['daisy','데이지 안경',8],['wing','나비 안경',10],['ski','스키 고글',14]]),W2A=N5([['stripe','줄무늬 목도리',0],['sash','별 어깨띠',8],['lantern','허리 등불',10],['umbrella','우산',12],['kite','가오리연',14],['fox','여우 꼬리',16],['comet','별똥별',22]]);
if(TERM2){OUT5.splice(1,OUT5.length,...N5([['rain','노란 우비',0],['varsity','학교 점퍼',0],['puffer','푹신 패딩',20],['explorer','탐험가 조끼',30],['magic','마법사 망토',45],['royal','왕실 제복',60]]));HAT5.splice(2,HAT5.length,...W2H);GLS5.splice(1,GLS5.length,...W2G);ACC5.splice(1,ACC5.length,...W2A);}
const addHero5=()=>{OUT5.push(...N5(heroL('영웅 옷')));GLS5.push(...N5(heroL('눈가리개',[0,6,6,8])));ACC5.push(...N5(heroL('영웅 망토',[0,10,10,12])));};addHero5();
const lst5=(L,P)=>L.map(([id,n],i)=>({id,n,p:P[i]??10})),STK5=lst5(Hero5.STK5,[0,0,0,0,5,5,5,8,5,8]),ARM5=lst5(Hero5.ARM5,[0,0,5,5,8,10,5,12]),PET5=lst5(Hero5.PET5,[0,10,10,12,14,14,16,20,14,12,14,18]);
const MK5=Hero5.MASK5.map(([id,n],i)=>({id,n,p:i<4||id==='pink'?0:i<8?8:10}));
const OC5=[null,0xe5433f,0xff8a2e,0xffc93a,0x3fbf6a,0x18b3b0,0x3a7bf0,0x7a5ae0,0xf0609c,0x3a3f58,0xe8ebf6],EC5=['violet','blue','green','gold','brown','pink'],SK5=['s1','s2','s3','s4','s5'],EY5=[['clear','또렷'],['round','동글'],['chic','시크']],JW5=[['sharp','날렵'],['soft','부드러움'],['round','동글']],FC5=[['calm','차분'],['smile','웃음'],['cool','자신만만'],['fierce','집중']];
function norm5(l,old){l=l||{};if(!l.k&&old){const z=old.zodiac&&old.zodiac!=='none'?old.zodiac:null;l=z?{hu:0,k:z,hair:'own'}:{hu:1,skin:old.skin};}
  const pk=(L,x,d)=>L.some(q=>(q.id||q[0]||q)===x)?x:d,hu=l.hu==null?ri(0,1):+!!l.hu,k=pk(KIND5,l.k,KIND5[ri(0,11)][0]),H=Hero5.HAIR5,o=pk(OUT5,l.o,'trench');
  return {hu,k,o,color:OC5.includes(l.color)?l.color:null,hair:l.hair==='own'&&!hu?'own':pk(H,l.hair,hu?H[ri(0,9)][0]:'own'),hairc:Hero5.HC[l.hairc]?l.hairc:['choco','black','brown','blond'][ri(0,3)],jaw:pk(JW5,l.jaw,'sharp'),eye:pk(EY5,l.eye,(!hu&&Hero5.AN[k].es)||'clear'),eyec:EC5.includes(l.eyec)?l.eyec:EC5[ri(0,4)],skin:SK5.includes(l.skin)?l.skin:'s1',hat:pk(HAT5,l.hat,o==='trench'?'fedora':'none'),glass:pk(GLS5,l.glass,'none'),acc:pk(ACC5,l.acc,'none'),mask:pk(MK5,l.mask,'none'),stk:pk(STK5,l.stk,'none'),arm:pk(ARM5,l.arm,'none'),pet:pk(PET5,l.pet,'none'),f:pk(FC5,l.f,'calm')};}
const key5=l=>['hu','k','o','color','hair','hairc','jaw','eye','eyec','skin','hat','glass','acc','stk','arm','pet','mask','f'].map(q=>l[q]).join('-');
/* 등장인물: 안내자와 맞수 */
const CAST5={tori:{k:'rabbit',o:'trench',f:'calm',idle:'hips',hands:['fist','rest']},mau:{k:'rat',o:'hoodie',f:'calm',idle:'stand'},hoya:{k:'tiger',o:'jacket',f:'cool',idle:'hips',hands:['fist','fist']},grim:{k:'cat',o:'phantom',f:'cool',idle:'trick',hands:['open','rest']}};
function G5(V,T){Hero5.init();Hero5.quality(.72);
  const fit=(g,c)=>{const u=g.userData,J=u.J;u.jt=Object.values(J).flat().filter(o=>o&&o.isObject3D);Object.assign(u,{h5:1,al:J.aL,ar:J.aR,ll:J.lL,lr:J.lR,head:J.head,body:J.sp,base:c.f||'calm',idle:c.idle||'stand',ph:Math.random()*6});for(let i=0;i<3;i++)Hero5.anim(g,u.idle,4,1);V.fig(g,Object.values(Hero5.AN).map(a=>a.fur));Bake.joints(T,g);Hero5.litHead(g);return g;};
  const mk=(c,look)=>fit(Hero5.build(c.k,c.o,{human:!!c.hu,face:c.f||'calm',hands:c.hands||['rest','rest'],look:look||{}}),c);
  V.character=l=>{if(l&&CAST5[l.zodiac])return mk(CAST5[l.zodiac]);if(l&&l.zodiac&&!l.k&&l.zodiac!=='none')return mk({k:l.zodiac,o:l.o||'trench',f:l.f},l.look5||{});const L=norm5(l);return mk(L,{hair:L.hair==='own'&&L.hu?'comma':L.hair,hairc:L.hairc,jaw:L.jaw,eye:L.eye,eyec:L.eyec,skin:L.skin,hat:L.hat,glass:L.glass,acc:L.acc,stk:L.stk,arm:L.arm,pet:L.pet,mask:L.mask,color:L.color});};
  V.zodiac=(k,l)=>V.character({zodiac:k,...l});
  V.bot=(k='det')=>{const g=new T.Group(),r=Hero5.robot(k),d=()=>new T.Group();r.position.y=2.35;g.add(r);const u=r.userData;g.userData={bot:1,r,b:u.b,arms:u.arms,jet:u.jet,ring:u.ring,al:d(),ar:d(),ll:d(),lr:d(),head:d(),body:d(),ph:Math.random()*6};g.userData.jt=[r,u.b,u.jet,...u.arms];return Bake.joints(T,g);};
  V.guide=k=>k==='bot'?V.bot():mk(CAST5[k]||CAST5.tori);V.villain=()=>mk(CAST5.grim);
}
function mood5(ch,m){const u=ch.userData;if(u.bot)return;const f={idle:u.base,happy:'joy',sad:'sad',wow:'wow',talk:'talk',blink:'blink'}[m]||m;if(u.face!==f){u.sh=false;u.setFace(f);}}
function bot5(g,dt,t,o={}){const u=g.userData,p=u.ph;u.b.position.y=Math.sin(t*2+p)*.1+(o.y||0);u.b.rotation.z=Math.sin(t*1.3+p)*.06+(o.rz||0);u.b.rotation.x=o.rx||0;u.jet.scale.y=1+Math.sin(t*22)*.18;u.arms[0].rotation.z=o.up?-2.3+Math.sin(t*14)*.3:-.7-Math.max(0,Math.sin(t*1.1+p))*.9;u.arms[1].rotation.z=o.up?2.3-Math.sin(t*14)*.3:.7+Math.sin(t*1.7+p)*.12;}
function walk5(p,moving,t){const u=p.userData,dt=Math.max(.001,Math.min(.05,t-(u.wt||0)));u.wt=t;if(u.bot){bot5(p,dt,t);return;}Hero5.anim(p,moving?(u.mv||'run'):u.idle,dt,t,moving?0:u.ph);}
/* 이름으로 부르는 연기. 돌려주는 값: [뛰는 높이, 돌기] */
const Act5=(()=>{const F={hello:'smile',wave:'smile',cheer:'joy',jump:'joy',dance:'joy',clap:'smile',fist:'cool',slump:'sad',shock:'wow',ponder:'think',point:'smile',open:'smile',run:'fierce',sneak:'fierce',leap:'joy',crouch:'fierce',reach:'fierce',punch:'fierce'};
  return {face(m,n){const u=m.userData;if(!u.h5)return;const f=F[n]||u.base;if(u.face!==f){u.sh=false;u.setFace(f);}},
    play(m,n,dt,t,keep){const u=m.userData;if(u.an!==n){u.an=n;u.a0=t;if(!keep)this.face(m,n);}const q=t-u.a0;let y=0,ry=0,p=n;
      if(u.bot){const j=['cheer','jump','dance','clap'].includes(n);bot5(m,dt,t,{y:j?Math.abs(Math.sin(q*7))*.4:0,up:j||n==='hello'||n==='wave',rz:n==='slump'?.25:n==='ponder'?.2:0,rx:n==='slump'?.3:0});return [0,n==='jump'&&q<.8?q/.8*6.283:0];}
      if(n==='hello')p='wave';else if(n==='idle')p=u.idle;
      else if(n==='cheer')y=Math.abs(Math.sin(q*8))*.42;
      else if(n==='dance'){p=Math.floor(q/.42)%2?'danceR':'danceL';y=Math.abs(Math.sin(q*7.48))*.16;}
      else if(n==='jump'){const c=q%1.7;p=c<.2?'crouch':c<.82?'cheer':c<.98?'crouch':'fist';if(c>=.2&&c<.82){const k=(c-.2)/.62;y=4*k*(1-k)*1.25;ry=k*6.283;}}
      else if(n==='clap')y=Math.abs(Math.sin(q*7.5))*.05;
      Hero5.anim(m,Hero5.POSE[p]?p:'stand',dt,t,n==='run'||n==='sneak'||n==='walk'?0:u.ph);return [y,ry];}};})();
/* 얼굴 사진 */
const Thumb=(()=>{let r,sc,cam,cache={};
  /* 꾸미기 조각 그림: head 얼굴 가까이 · body 온몸 · top 윗몸 */
  const FR={near:[.22,3.0,2.75,2.97],head:[.34,3.12,3.55,2.98],body:[.6,2.35,7.3,1.86],top:[.5,2.4,5.0,2.12],mid:[.5,2.1,4.7,1.8],low:[.35,1.75,3.5,1.55],pet:[1.0,2.85,3.5,2.72,.8],rear:[0,2.5,6.0,2.05,0,2.75]};
  function get(look,frame){const gd=look&&look.guide;if(!gd)look=norm5(look);const k=gd?'G'+gd:key5(look)+(frame||'');if(cache[k])return cache[k];const v=getV();if(!v)return PENG_URI;const T=v.T;
    try{if(!r){const c=document.createElement('canvas');c.width=c.height=192;r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(192,192,false);sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x7a78c8,.72));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,4,5);sc.add(d);cam=new T.PerspectiveCamera(30,1,.1,30);}
      const h=gd==='bot'?2.45:3.0;cam.position.set(.4,h+.05,gd==='bot'?3.7:3.75);cam.lookAt(0,h-(gd==='bot'?0:.02),0);
      if(FR[frame]){const f=FR[frame];cam.position.set(f[0],f[1],f[2]);cam.lookAt(f[4]||0,f[3],0);}const ch=gd?v.guide(gd):v.character(look);ch.rotation.y=gd?-.12:(FR[frame]&&FR[frame][5])||-.25;sc.add(ch);r.render(sc,cam);cache[k]=r.domElement.toDataURL('image/png');sc.remove(ch);Bake.free(ch);}catch(e){console.error(e);cache[k]=PENG_URI;}return cache[k];}
  const has=(l,f)=>cache[key5(norm5(l))+(f||'')];
  return {get,has,peng:()=>get({guide:'bot'}),guide:kind=>get({guide:GK[kind]||GK.bandi})};})();
