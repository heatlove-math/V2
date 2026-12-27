/* 받침에 맞는 조사만 돌려준다: josa_(24,'을','를') */
window.josa_=(w,a,b)=>{const s=String(w).replace(/<[^>]*>/g,'').trim(),l=s[s.length-1]||'',c=s.charCodeAt(s.length-1),ro=a==='으로',t=c>=48&&c<=57?(ro?'036':'013678').includes(l):c>=0xAC00&&c<=0xD7A3?((c-0xAC00)%28>0&&!(ro&&(c-0xAC00)%28===8)):false;return t?a:b;};
/* 화면 글의 숫자(분수는 분자) 뒤 조사를 읽는 소리에 맞춘다: 12을 → 12를, 3로 → 3으로 */
(()=>{const P=[['을','를'],['은','는'],['이','가'],['과','와'],['으로','로']],M={};P.forEach(p=>{M[p[0]]=p;M[p[1]]=p;});const J='(으로|로|을|를|은|는|이|가|과|와)(?=[\\s,.!?…]|$)',R=new RegExp('(\\d)'+J,'g'),H=new RegExp('^'+J),fix=(d,j)=>window.josa_(d,...M[j]);
  const num=e=>{while(e){if(e.nodeType===3){const t=e.textContent;if(!t)return null;const m=t.match(/(\d)$/);return m?m[1]:null;}if(e.nodeType!==1||/^(svg|BUTTON|SMALL|BR|DIV|P)$/i.test(e.tagName))return null;const k=String(e.className);if(/^(m?fr|slfr)|frac/.test(k)){const f=e.firstElementChild;const m=f&&f.textContent.trim().match(/(\d)$/);return m&&!f.querySelector('*')?m[1]:null;}e=e.lastChild;}return null;};
  const txt=n=>{let t=n.data;if(!t||t.length>400||!/[을를은는이가과와로]/.test(t))return;const pe=n.parentElement;if(!pe||/^(SCRIPT|STYLE|TEXTAREA)$/.test(pe.tagName)||pe.closest('svg'))return;let u=t.replace(R,(a,d,j,i)=>d+fix(d,j));const h=u.match(H);if(h){let q=n.previousSibling;const d=q&&num(q);if(d)u=fix(d,h[1])+u.slice(h[1].length);}if(u!==t)n.data=u;};
  const go=n=>{if(n.nodeType===3){txt(n);return;}if(n.nodeType!==1||n.tagName==='CANVAS')return;const w=document.createTreeWalker(n,4);let c;while(c=w.nextNode())txt(c);};
  const st=()=>{go(document.body);new MutationObserver(L=>{for(const m of L)m.type==='characterData'?txt(m.target):m.addedNodes.forEach(go);}).observe(document.body,{childList:true,subtree:true,characterData:true});};document.body?st():addEventListener('DOMContentLoaded',st);})();
/* ================= 그래픽 엔진: 빛 번짐 · 그림자 · 하늘 · 배경 소품 ================= */
const Gfx=(()=>{
  const Q=(/[?&]q=(\w+)/.exec(location.search)||[])[1];let level=0,acc=0,cnt=0;const LV=[{dpr:2,post:1,sh:1024},{dpr:1.5,post:1,sh:1024},{dpr:1.4,post:1,sh:512},{dpr:1.25,post:0,sh:0}];
  const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  function wrap(T,r){
    const raw=r.render.bind(r),qs=new T.Scene(),qc=new T.Camera(),mesh=new T.Mesh(new T.PlaneGeometry(2,2));mesh.frustumCulled=false;qs.add(mesh);
    const sm=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 vUv;'+fs,uniforms:u,depthTest:false,depthWrite:false});
    // 하얀 카드·글자는 번지지 않고, 색이 진한 밝은 빛만 번지게
    const mB=sm('uniform sampler2D t;void main(){vec3 c=texture2D(t,vUv).rgb;float M=max(c.r,max(c.g,c.b)),m=min(c.r,min(c.g,c.b));float s=M>0.?(M-m)/M:0.;gl_FragColor=vec4(c*smoothstep(.9,1.,M)*smoothstep(.35,.7,s),1.);}',{t:{value:null}});
    const mG=sm('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
    const mC=sm('uniform sampler2D t,b;uniform float k,vg;void main(){vec3 c=texture2D(t,vUv).rgb;vec3 g=texture2D(b,vUv).rgb*k;c=1.-(1.-c)*(1.-min(g,vec3(1.)));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.2);vec2 q=vUv-.5;c*=1.-dot(q,q)*vg;gl_FragColor=vec4(c,1.);}',{t:{value:null},b:{value:null},k:{value:.62},vg:{value:.32}});
    let A=null,B=[],W=0,H=0,my=-1,last=0;const sz=new T.Vector2();
    const pass=(m,to)=>{mesh.material=m;r.setRenderTarget(to);raw(qs,qc);};
    function alloc(){if(A){A.dispose();B.forEach(x=>x.dispose());}const o={minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat};
      A=r.capabilities.isWebGL2?new T.WebGLMultisampleRenderTarget(W,H,{...o,stencilBuffer:true}):new T.WebGLRenderTarget(W,H,{...o,stencilBuffer:true});if('samples' in A)A.samples=4;
      B=[4,4,10,10].map(d=>new T.WebGLRenderTarget(Math.max(2,W/d|0),Math.max(2,H/d|0),{...o,depthBuffer:false}));}
    function apply(){my=level;const L=LV[level];r.setPixelRatio(Math.min(devicePixelRatio||1,L.dpr));r.shadowMap.enabled=L.sh>0;}
    r.shadowMap.type=T.PCFSoftShadowMap;apply();
    r.render=(sc,cam)=>draw(sc,cam);
    const draw=(sc,cam)=>{
      const now=performance.now(),dt=now-last;last=now;if(!Q&&dt<400){acc+=dt;if(++cnt>=50){const a=acc/cnt;acc=cnt=0;if(a>27&&level<3)level++;}}
      if(my!==level)apply();{/* 화면마다 그림자 설정을 맞춘다 */const on=LV[level].sh>0,u=sc.userData;if(u.shOn!==on){if(u.shOn!==undefined)sc.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true);});u.shOn=on;if(u.sun)u.sun.castShadow=on;}}
      frame(T,sc,cam,now);
      if(!LV[level].post){r.setRenderTarget(null);raw(sc,cam);return;}
      r.getDrawingBufferSize(sz);if(sz.x!==W||sz.y!==H||!A){W=sz.x;H=sz.y;alloc();}
      r.setRenderTarget(A);raw(sc,cam);window.__calls=[r.info.render.calls,r.info.render.triangles];const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
      mB.uniforms.t.value=A.texture;pass(mB,B[0]);
      const blur=(a,b)=>{mG.uniforms.t.value=a.texture;mG.uniforms.d.value.set(1/a.width,0);pass(mG,b);mG.uniforms.t.value=b.texture;mG.uniforms.d.value.set(0,1/a.height);pass(mG,a);};
      blur(B[0],B[1]);mG.uniforms.t.value=B[0].texture;mG.uniforms.d.value.set(0,0);pass(mG,B[2]);blur(B[2],B[3]);blur(B[2],B[3]);
      add.uniforms.a.value=B[0].texture;add.uniforms.b.value=B[2].texture;pass(add,B[1]);
      mC.uniforms.t.value=A.texture;mC.uniforms.b.value=B[1].texture;pass(mC,null);r.shadowMap.autoUpdate=sh;};
    const add=sm('uniform sampler2D a,b;void main(){gl_FragColor=vec4(texture2D(a,vUv).rgb*.55+texture2D(b,vUv).rgb*.9,1.);}',{a:{value:null},b:{value:null}});
    return r;}
  /* 매 프레임: 하늘은 카메라를 따라가고, 해 그림자는 보고 있는 곳을 비춘다 */
  const ndc={};
  function frame(T,sc,cam,now){const u=sc.userData;if(u.sky){u.sky.position.copy(cam.position);u.sky.material.uniforms.t.value=now/1000;}
    (u.tick||[]).forEach(f=>f(now/1000));
    const s=u.sun;if(!s)return;const E=u.envT||{},d=ndc.d||(ndc.d=new T.Vector3());cam.getWorldDirection(d);const gy=u.groundY||0;let k=d.y<-.05?(gy-cam.position.y)/d.y:14;k=Math.min(E.reach||24,Math.max(4,k));
    const x=cam.position.x+d.x*k,y=u.followY?cam.position.y+d.y*k:gy,z=cam.position.z+d.z*k,o=E.sun||[5,11,6];s.target.position.set(x,y,z);s.position.set(x+o[0],y+o[1],z+o[2]);s.target.updateMatrixWorld();
    if((u.shT=(u.shT||0)-1)<=0){u.shT=25;sc.traverse(m=>{if(!m.isMesh||m.userData.shd)return;m.userData.shd=1;const mt=Array.isArray(m.material)?m.material[0]:m.material;if(!mt||mt.isMeshBasicMaterial||mt.isShaderMaterial||mt.transparent)return;m.receiveShadow=true;if(!m.userData.noCast)m.castShadow=true;});}}
  /* --- 하늘 --- */
  const SKY=`uniform vec3 top,mid,bot,sunC;uniform float t,stars,cloud;uniform vec3 sunD;varying vec3 vP;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){vec3 d=normalize(vP);float y=d.y;vec3 c=y>0.?mix(mid,top,pow(smoothstep(0.,.62,y),.8)):mix(mid,bot,smoothstep(0.,.45,-y));
    float s=max(0.,dot(d,normalize(sunD)));c+=sunC*(pow(s,6.)*.28+pow(s,60.)*.35);if(sunC.r>.05)c=mix(c,sunC*1.02,smoothstep(.9915,.993,s));
    vec2 q=vec2(atan(d.x,-d.z)*3.,y*7.);
    if(cloud>0.){float v=n(q*1.2+vec2(t*.02,0.))*.6+n(q*2.7+vec2(t*.035,3.))*.3+n(q*6.)*.1;float k=smoothstep(.52,.6,v)*smoothstep(-.32,.05,y)*(1.-smoothstep(.3,.75,y));c=mix(c,mix(mid,vec3(1.),.55),k*cloud);c=mix(c,vec3(1.)*.5+mid*.5,smoothstep(.62,.66,v)*k*cloud*.5);}
    if(stars>0.){vec2 g=vec2(atan(d.x,-d.z)*26.,y*34.),i=floor(g),f=fract(g)-.5;float r=h(i);float a=step(.86,r)*smoothstep(.16*(r-.8)*5.,0.,length(f+vec2(h(i+7.)-.5,h(i+3.)-.5)*.6));c+=a*stars*(.55+.45*sin(t*2.+r*90.))*smoothstep(-.35,.15,y);}
    gl_FragColor=vec4(c,1.);}`;
  function sky(T,sc,E){const c=x=>new T.Color(x);const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:SKY,
      uniforms:{top:{value:c(E.top)},mid:{value:c(E.mid)},bot:{value:c(E.bot)},sunC:{value:c(E.disc||0)},sunD:{value:new T.Vector3(...(E.discD||[0,.3,-1]))},t:{value:0},stars:{value:E.stars||0},cloud:{value:E.cloud||0}}});
    const s=new T.Mesh(new T.SphereGeometry(40,32,20),m);s.renderOrder=-100;s.frustumCulled=false;sc.add(s);return s;}
  const ENV={
    cave:{top:0x140b46,mid:0x8a4fd0,bot:0x2a1668,disc:0,stars:1.2,cloud:.25,hemi:[0xf4e8ff,0x5a3fb0,.86],sunC:0xffe6c0,sunI:.64,sun:[-5,11,9],fog:[0x4a2f9a,34,80],reach:22},
    title:{top:0x3a8cf0,mid:0xd8f2ff,bot:0x8fc8f5,disc:0xfff6c8,discD:[-.45,.3,-1],stars:0,cloud:.9,hemi:[0xffffff,0x8fb0e0,.84],sunC:0xfff4dc,sunI:.64,sun:[-6,11,9],fog:[0xc8e8ff,40,95],reach:22},
    lobby:{top:0x2b2f8f,mid:0xe87bb0,bot:0x6a4bb8,disc:0xffd08a,discD:[.5,.12,-1],stars:.8,cloud:.75,hemi:[0xffe3f2,0x6a4bb8,.78],sunC:0xfff0d8,sunI:.62,sun:[-4,9,6],fog:[0xc86fb4,20,60]},
    map:{top:0x2f6fd8,mid:0x9fdcf5,bot:0x5f9be8,disc:0xfff0b0,discD:[-.6,.3,-1],stars:0,cloud:.9,hemi:[0xffffff,0x7c9be8,.8],sunC:0xfff4d6,sunI:.6,sun:[-6,12,5],fog:[0x9fd4f2,20,48],reach:20},
    fish:{top:0x3a3f9e,mid:0xffa27a,bot:0x2a6a9a,disc:0xffe39a,discD:[.12,.1,-1],stars:.35,cloud:.7,hemi:[0xfff0e0,0x3f6fb0,.78],sunC:0xffe0b8,sunI:.6,sun:[-4,9,5],fog:[0xf09a80,22,52]},
    bell:{top:0x160f3c,mid:0x7a3a8e,bot:0x24124e,disc:0xffe9b0,discD:[-.35,.42,-1],stars:1,cloud:.35,hemi:[0xffe2f0,0x3a2a7a,.72],sunC:0xffe6c0,sunI:.6,sun:[3,11,5],fog:[0x5a2f7c,20,44]},
    snake:{top:0x3a8fe0,mid:0xbdf0e0,bot:0x7ccf8a,disc:0xfff6c0,discD:[-.5,.3,-1],cloud:.9,hemi:[0xffffff,0x7fbf6a,.78],sunC:0xfff4d0,sunI:.62,sun:[-5,11,4],fog:[0xa8e4cc,22,50]},
    snake2:{top:0x5a4bd0,mid:0xffc0d8,bot:0xd08ad8,disc:0xfff0c0,discD:[.5,.25,-1],stars:.3,cloud:.9,hemi:[0xfff2fa,0xb07ad0,.8],sunC:0xfff0e0,sunI:.6,sun:[5,11,4],fog:[0xf0b0d4,22,50]},
    dungeon:{top:0x120a2c,mid:0x4a2352,bot:0x3a1030,disc:0,stars:.5,cloud:.2,hemi:[0xe6d8ff,0x5a2f50,.72],sunC:0xffdcb0,sunI:.6,sun:[-4,11,5],fog:[0x33183f,17,38]},
    boss:{top:0x0d0a2e,mid:0x5a2a9a,bot:0x1a0c3c,disc:0xc9a6ff,discD:[.35,.4,-1],stars:.8,cloud:.8,hemi:[0xe2d8ff,0x40207a,.74],sunC:0xffe8d0,sunI:.6,sun:[4,12,6],fog:[0x3a1f70,24,50]},
    tower:{top:0x3a8fe8,mid:0xc8ecff,bot:0x8fd0a0,disc:0xfff0b0,discD:[.4,.35,-1],stars:0,cloud:.9,hemi:[0xffffff,0x90b8e0,.8],sunC:0xfff4dc,sunI:.6,sun:[5,10,7],fog:[0xb0def5,20,52]}};
  function env(T,sc,name){const E=ENV[name],u=sc.userData;u.envT=E;if(!u.sky)u.sky=sky(T,sc,E);setSky(u.sky,E,E,0);const S=u.sky.material.uniforms;if(E.discD)S.sunD.value.set(...E.discD);
    if(u.hemi){u.hemi.color.setHex(E.hemi[0]);u.hemi.groundColor.setHex(E.hemi[1]);u.hemi.intensity=E.hemi[2]*.72;}if(u.sun){u.sun.color.setHex(E.sunC);u.sun.intensity=E.sunI*.86;}
    if(sc.fog){sc.fog.color.setHex(E.fog[0]);sc.fog.near=E.fog[1];sc.fog.far=E.fog[2];}if(sc.background&&sc.background.isColor)sc.background.setHex(E.fog[0]);else sc.background=new T.Color(E.fog[0]);}
  let ca,cb;function setSky(s,A,B,k){const S=s.material.uniforms;ca=ca||S.top.value.clone();cb=cb||ca.clone();['top','mid','bot'].forEach(q=>S[q].value.copy(ca.setHex(A[q])).lerp(cb.setHex(B[q]),k));S.sunC.value.copy(ca.setHex(A.disc||0)).lerp(cb.setHex(B.disc||0),k);S.stars.value=(A.stars||0)+((B.stars||0)-(A.stars||0))*k;S.cloud.value=(A.cloud||0)+((B.cloud||0)-(A.cloud||0))*k;}
  /* --- 바닥 무늬 --- */
  const tc={};function tex(T,kind){if(tc[kind])return tc[kind];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
    if(kind==='stone'){x.fillStyle='#f4f4f4';x.fillRect(0,0,128,128);for(let i=0;i<90;i++){x.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${.03+R()*.05})`;x.beginPath();x.arc(R()*128,R()*128,3+R()*14,0,7);x.fill();}
      const g=(a,b,w,h,s)=>{x.fillStyle=s;x.fillRect(a,b,w,h);};g(0,0,128,7,'#ffffffcc');g(0,0,7,128,'#ffffff99');g(0,119,128,9,'#00000038');g(119,0,9,128,'#0000002c');x.strokeStyle='#00000022';x.lineWidth=2;x.beginPath();x.moveTo(30,20);x.lineTo(44,40);x.lineTo(38,56);x.stroke();}
    else if(kind==='grass'){x.fillStyle='#f2f2f2';x.fillRect(0,0,128,128);for(let i=0;i<150;i++){const a=R()*128,b=R()*128;x.strokeStyle=R()<.5?'#00000016':'#ffffff';x.lineWidth=3;x.beginPath();x.moveTo(a,b);x.lineTo(a+(R()-.5)*8,b-7-R()*7);x.stroke();}}
    else if(kind==='brick'){x.fillStyle='#d5d5d5';x.fillRect(0,0,128,128);for(let j=0;j<4;j++)for(let i=-1;i<3;i++){const v=225+R()*30|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(i*64+(j%2)*32+2,j*32+2,60,28);x.fillStyle='#ffffff88';x.fillRect(i*64+(j%2)*32+2,j*32+2,60,4);x.fillStyle='#00000022';x.fillRect(i*64+(j%2)*32+2,j*32+26,60,4);}}
    const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return tc[kind]=t;}
  const RAMP={};
  function rim(m,k=.34){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
     float rm=smoothstep(.55,.95,1.-clamp(dot(normalize(vViewPosition),normal),0.,1.));gl_FragColor.rgb+=(gl_FragColor.rgb*.55+vec3(.16,.18,.24))*rm*.8*${k.toFixed(2)}*clamp(normal.y*.7+.55,0.,1.);`);};return m;}
  /* --- 캐릭터 재질: 만화풍은 그대로, 털·천·가죽·금속마다 빛을 다르게 받는다 ---
     n 반짝임 좁기 · s 반짝임 세기 · d 또렷한 하이라이트 · r 가장자리 빛 · e 하늘 비침 */
  const FT={fur:[9,.13,0,.62,.05],cloth:[13,.07,0,.3,.06],leather:[38,.34,.22,.24,.2],metal:[52,.6,.55,.3,.42],skin:[12,.12,0,.34,.05]},FM={};let FG;
  const METAL=new Set([0xffcf3a,0xffd23f,0xffc93a,0xffcf3f,0xd8a040,0xffcf4a,0xc9d1e6,0xe3e8f5,0xaab3cc,0xc8a040,0xe8b23a,0xffc107]);
  function figMat(T,m0,ty){const k=m0.uuid+ty;if(FM[k])return FM[k];if(!FG){FG=new T.DataTexture(new Uint8Array([138,160,196,230,248,255,255,255]),8,1,T.LuminanceFormat);FG.minFilter=FG.magFilter=T.LinearFilter;FG.needsUpdate=true;}
    const m=m0.clone(),[n,sp,d,r,e]=FT[ty].map(x=>x.toFixed(3));m.gradientMap=FG;m.userData={fig:ty};m.customProgramCacheKey=()=>'fig-'+ty;
    m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
      {vec3 fV=normalize(vViewPosition),fL=normalize(vec3(-.42,.74,.56)),fH=normalize(fL+fV);float fn=clamp(dot(fV,normal),0.,1.),fd=dot(normal,fL),fs=max(dot(normal,fH),0.),lv=clamp(dot(gl_FragColor.rgb,vec3(.4)),0.,1.);
      gl_FragColor.rgb*=mix(vec3(.80,.71,.83),vec3(1.03,1.025,1.02),smoothstep(-.55,.62,fd));float mx=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));if(mx>.9){gl_FragColor.rgb*=.9/mx;gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.),min(.62,(mx-.9)*.75));}
      float up=smoothstep(-.1,.85,reflect(-fV,normal).y);gl_FragColor.rgb+=mix(vec3(1.),gl_FragColor.rgb,.45)*up*(.35+.65*pow(1.-fn,2.))*${e}*lv;
      gl_FragColor.rgb+=(vec3(.55)+gl_FragColor.rgb*.45)*(pow(fs,${n})*${sp}+smoothstep(.955,.985,fs)*${d})*(.25+.75*lv);
      float rm=pow(1.-fn,2.4);gl_FragColor.rgb+=(gl_FragColor.rgb*.7+vec3(.12,.11,.13))*rm*${r}*clamp(normal.y*.6+.62,0.,1.);}`);};
    return FM[k]=m;}
  let FO;function fig(T,root,fur){const F=new Set(fur||[]);if(!FO)FO=new T.MeshBasicMaterial({color:0x3b2140,side:T.BackSide});root.traverse(o=>{const m=o.material;if(!o.isMesh||!m||Array.isArray(m)||m.userData.fig)return;if(m.isMeshBasicMaterial&&m.side===T.BackSide&&m.color.getHex()===0x1b1d40){o.material=FO;return;}if(!m.isMeshToonMaterial||m.transparent&&!m.map)return;
      const h=m.color.getHex(),L=(h>>16&255)*.3+(h>>8&255)*.59+(h&255)*.11;o.material=figMat(T,m,F.has(h)||m.map?'fur':METAL.has(h)?'metal':L<74?'leather':'cloth');});return root;}
  /* 3D 그림판은 앱 전체에 하나만 둔다. 화면마다 따로 만들면 기기의 한도를 넘어 먼저 만든 화면(지도)이 하얗게 지워진다.
     보이는 화면의 canvas 바로 뒤로 그림판을 옮겨 그리고, 원래 canvas 는 투명한 채로 누르기만 받는다 */
  let R0=null,own=null,lostT=0;
  function make(T){const g=document.createElement('canvas');g.className='glboard';g.style.cssText='position:absolute;pointer-events:none;display:block;margin:0;border:0';const r=new T.WebGLRenderer({canvas:g,antialias:true,powerPreference:'high-performance'});
    g.addEventListener('webglcontextlost',()=>{clearTimeout(lostT);lostT=setTimeout(()=>{if(R0&&R0.g===g&&R0.r.getContext().isContextLost()){g.remove();R0=own=null;}},900);});return {g,r:wrap(T,r)};}
  function view(T,cv){if(!R0)R0=make(T);const V={domElement:cv,w:0,h:0,setSize(w,h){V.w=w;V.h=h;if(own===V)place();},
      render(sc,cam){if(!cv.clientWidth)return;if(!R0){try{R0=make(T);}catch(e){return;}}if(own!==V||R0.g.nextSibling!==cv){own=V;place();}const back=Orbit.begin(T,cv,sc,cam);R0.r.render(sc,cam);back&&back();}};
    function place(){const {g,r}=R0,w=V.w||cv.clientWidth,h=V.h||cv.clientHeight;if(g.nextSibling!==cv)cv.parentNode.insertBefore(g,cv);Object.assign(g.style,{left:cv.offsetLeft+'px',top:cv.offsetTop+'px',width:w+'px',height:h+'px',zIndex:getComputedStyle(cv).zIndex});if(r._w!==w||r._h!==h){r._w=w;r._h=h;r.setSize(w,h,false);}}
    return V;}
  return {wrap,view,env,ENV,setSky,tex,rim,fig,get level(){return level;}};})();
/* 배경 소품: 나무·꽃·구름·떠 있는 섬·등불 */
function props(V){const {T,toon,emi,bas,rb}=V,P={};const g0={};const geo=(k,f)=>g0[k]||(g0[k]=f());
  const OLm=new T.MeshBasicMaterial({color:0x1b1d40,side:T.BackSide});
  P.ball=(r,m,x,y,z,par,ol=true,sx=1,sy=1,sz=1)=>{const b=new T.Mesh(geo('s'+r,()=>new T.SphereGeometry(r,24,18)),m);b.position.set(x,y,z);b.scale.set(sx,sy,sz);par.add(b);if(ol){const e=new T.Mesh(b.geometry,OLm);const k=1+.03/r;e.scale.set(k,k,k);b.add(e);}return b;};
  P.tree=(par,x,z,s=1,c=0x4fc46a,y=0)=>{const g=new T.Group();const tr=new T.Mesh(geo('tr',()=>new T.CylinderGeometry(.14,.22,1,8)),toon(0x8a5a34));tr.position.y=.5;g.add(tr);const m=toon(c),m2=toon(V.tint(c,0xffffff,.22));P.ball(.75,m,0,1.45,0,g,false);P.ball(.55,m,.5,1.2,.1,g,false);P.ball(.55,m,-.48,1.25,-.1,g,false);P.ball(.45,m2,.08,1.95,.12,g,false);g.position.set(x,y,z);g.scale.setScalar(s);g.rotation.y=Math.random()*6;par.add(g);return g;};
  P.pine=(par,x,z,s=1,c=0x2f9e78,y=0)=>{const g=new T.Group();const tr=new T.Mesh(geo('tr',()=>new T.CylinderGeometry(.14,.22,1,8)),toon(0x6a4428));tr.position.y=.4;g.add(tr);[[1,1.1,1.15],[.78,1,1.75],[.52,.9,2.35]].forEach(([r,h,y2],i)=>{const k=new T.Mesh(geo('pn'+i,()=>new T.ConeGeometry(r,h,8)),toon(i%2?V.tint(c,0xffffff,.14):c));k.position.y=y2;g.add(k);});g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g;};
  P.flower=(par,x,z,c,y=0,s=1)=>{const g=new T.Group();const st=new T.Mesh(geo('st',()=>new T.CylinderGeometry(.025,.03,.3,5)),toon(0x3fa04f));st.position.y=.15;g.add(st);for(let i=0;i<5;i++){const a=i/5*6.28;const p=new T.Mesh(geo('pt',()=>new T.SphereGeometry(.075,8,6)),toon(c));p.position.set(Math.cos(a)*.1,.32,Math.sin(a)*.1);g.add(p);}const m=new T.Mesh(geo('pt',()=>0),toon(0xffd23f));m.position.y=.35;g.add(m);g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g;};
  P.cloud=(par,x,y,z,s=1,c=0xffffff)=>{const g=new T.Group(),m=toon(c);[[0,0,0,.9],[.9,-.12,.1,.65],[-.95,-.1,0,.7],[.35,.4,-.1,.6],[-.4,.35,.1,.55],[1.5,-.25,0,.4],[-1.55,-.25,0,.42]].forEach(([a,b,d,r])=>{const o=new T.Mesh(geo('cl',()=>new T.SphereGeometry(1,16,12)),m);o.position.set(a,b,d);o.scale.set(r,r*.8,r);o.userData.shd=1;g.add(o);});g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g;};
  P.isle=(par,x,y,z,s=1,c=0x6fd07a)=>{const g=new T.Group();const a=new T.Mesh(geo('ia',()=>new T.CylinderGeometry(1.6,1.35,.45,10)),toon(c));g.add(a);const b=new T.Mesh(geo('ib',()=>new T.ConeGeometry(1.4,2.2,9)),toon(0x9a6fb0));b.rotation.x=Math.PI;b.position.y=-1.3;g.add(b);P.tree(g,.4,-.2,.7,0x4fc48a,.2);P.tree(g,-.7,.2,.45,0xff9fc8,.2);g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g;};
  P.lantern=(par,x,y,z,c=0xff7a4a,s=1)=>{const g=new T.Group();const b=new T.Mesh(geo('ln',()=>new T.SphereGeometry(.42,14,10)),emi(c,c,.75));b.scale.y=1.12;g.add(b);[-.45,.45].forEach(q=>{const k=new T.Mesh(geo('lc',()=>new T.CylinderGeometry(.2,.2,.1,10)),toon(0xffd23f));k.position.y=q;g.add(k);});const tl=new T.Mesh(geo('lt',()=>new T.CylinderGeometry(.03,.06,.4,5)),toon(0xffd23f));tl.position.y=-.7;g.add(tl);g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g;};
  P.mush=(par,x,z,s=1,c=0xff5f7a,y=0)=>{const g=new T.Group();const st=new T.Mesh(geo('ms',()=>new T.CylinderGeometry(.16,.22,.5,10)),toon(0xfff2dc));st.position.y=.25;g.add(st);const cp=new T.Mesh(geo('mc',()=>new T.SphereGeometry(.5,16,8,0,6.3,0,Math.PI/2)),toon(c));cp.position.y=.42;g.add(cp);for(let i=0;i<5;i++){const a=i*1.26,d=new T.Mesh(geo('pt',()=>0),toon(0xffffff));d.position.set(Math.cos(a)*.36,.72,Math.sin(a)*.36);g.add(d);}g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);return g;};
  geo('pt',()=>new T.SphereGeometry(.075,8,6));
  return P;}
/* ================= 무한 시리즈 난이도: 쉬운 문제에서 시작해 조금씩 어려워진다 =================
   Ramp.D(푼 개수, 보통이 되는 때, 어려움이 되는 때) → 0·1·2. 경계에서는 어려운 문제가 섞여 나오는 비율이 차츰 늘어난다 */
const Ramp={f:0,lv:0,el:null,host(h,top){/* 아래쪽에 문제판이 있는 게임은 위쪽에 */this.f=0;this.lv=0;if(this.el)this.el.remove();this.el=null;if(!h)return;const e=this.el=document.createElement('div');e.style.cssText='position:absolute;left:calc(var(--sal,0px) + 10px);bottom:calc(var(--sab,0px) + 10px);z-index:4;pointer-events:none;font-family:Jua,sans-serif;font-size:14px;line-height:1;color:#fff;background:#14174acc;border-radius:999px;padding:7px 12px;white-space:nowrap';if(top){e.style.bottom='auto';e.style.top=`calc(var(--sat,0px) + ${top}px)`;}h.appendChild(e);this.draw();},
  draw(up){const e=this.el;if(!e)return;e.innerHTML=(up?'문제가 어려워져요! ':'난이도 ')+[0,1,2,3,4].map(i=>`<i style="display:inline-block;width:10px;height:10px;border-radius:50%;margin-left:4px;background:${i<=this.lv?['#7be0a0','#b9f28c','#ffd23f','#ff9a4a','#ff5f6d'][this.lv]:'#ffffff38'}"></i>`).join('');if(up){e.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:500});clearTimeout(this.t);this.t=setTimeout(()=>this.draw(),2600);}},
  D(c,a,b){const k=(x,y)=>Math.max(0,Math.min(1,(c-x)/Math.max(.01,y-x))),f=k(a*.5,a*1.4)+k(b*.75,b*1.25),l=Math.round(f*2);this.f=f;if(this.el&&l>this.lv){this.lv=l;this.draw(1);chord([523,659,784],.1,'triangle',.05,60);}const h=Math.sin(c*12.9898+4.1)*43758.5453,q=h-Math.floor(h);return Math.min(2,Math.floor(f)+(q<f%1?1:0));}};
/* ================= 안내 친구들 (12지신이 아닌, 동굴에 사는 새 캐릭터) ================= */
/* ================= 묶어 그리기: 움직이지 않는 조각들을 재질별로 합쳐 태블릿에서도 가볍게 ================= */
const Bake=(()=>{
  function merge(T,list,rootInv){const by=new Map();list.forEach(m=>{const k=m.material.uuid;(by.get(k)||by.set(k,[]).get(k)).push(m);});const out=[],M=new T.Matrix4(),N=new T.Matrix3(),a=new T.Vector3();
    by.forEach(ms=>{let vc=0,ic=0;ms.forEach(m=>{const g=m.geometry;vc+=g.attributes.position.count;ic+=g.index?g.index.count:g.attributes.position.count;});const mat=ms[0].material,p=new Float32Array(vc*3),n=new Float32Array(vc*3),uv=mat.map?new Float32Array(vc*2):null,co=mat.vertexColors?new Float32Array(vc*3).fill(1):null,ix=new Uint32Array(ic);let v=0,i=0;
      ms.forEach(m=>{const g=m.geometry,gp=g.attributes.position,gn=g.attributes.normal,gu=g.attributes.uv,gc=g.attributes.color,c=gp.count;M.multiplyMatrices(rootInv,m.matrixWorld);N.getNormalMatrix(M);const flip=M.determinant()<0;
        for(let k=0;k<c;k++){a.fromBufferAttribute(gp,k).applyMatrix4(M);p[(v+k)*3]=a.x;p[(v+k)*3+1]=a.y;p[(v+k)*3+2]=a.z;a.fromBufferAttribute(gn,k).applyMatrix3(N).normalize();n[(v+k)*3]=a.x;n[(v+k)*3+1]=a.y;n[(v+k)*3+2]=a.z;if(co&&gc){co[(v+k)*3]=gc.getX(k);co[(v+k)*3+1]=gc.getY(k);co[(v+k)*3+2]=gc.getZ(k);}if(uv&&gu){uv[(v+k)*2]=gu.getX(k);uv[(v+k)*2+1]=gu.getY(k);}}
        const q=g.index?g.index.count:c;for(let k=0;k<q;k+=3){const A=g.index?g.index.getX(k):k,B=g.index?g.index.getX(k+1):k+1,C=g.index?g.index.getX(k+2):k+2;ix[i++]=v+A;ix[i++]=v+(flip?C:B);ix[i++]=v+(flip?B:C);}v+=c;});
      const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('normal',new T.BufferAttribute(n,3));if(uv)G.setAttribute('uv',new T.BufferAttribute(uv,2));if(co)G.setAttribute('color',new T.BufferAttribute(co,3));G.setIndex(new T.BufferAttribute(ix,1));const o=new T.Mesh(G,mat);o.userData.baked=1;if(ms[0].userData.shd)o.userData.shd=1;out.push(o);});return out;}
  const ok=m=>m.isMesh&&!m.isInstancedMesh&&m.material&&!Array.isArray(m.material)&&!m.material.transparent&&m.geometry.attributes.normal&&m.visible;
  /* 관절(userData에 적힌 묶음)은 그대로 두고 그 안의 조각만 합친다 */
  function joints(T,root){const keep=new Set([root]),add=x=>{if(x&&x.isObject3D)keep.add(x);else if(Array.isArray(x))x.forEach(add);};Object.values(root.userData).forEach(add);root.updateMatrixWorld(true);const g=new Map();
    (function walk(o,J){for(const c of o.children){const K=keep.has(c);if(!K&&ok(c))(g.get(J)||g.set(J,[]).get(J)).push(c);walk(c,K?c:J);}})(root,root);
    g.forEach((ms,J)=>{const inv=new T.Matrix4().copy(J.matrixWorld).invert(),nw=merge(T,ms,inv),left=[];ms.forEach(m=>{m.children.slice().forEach(c=>{if(!ms.includes(c))left.push([c,m]);});});left.forEach(([c])=>J.attach(c));ms.forEach(m=>m.parent&&m.parent.remove(m));nw.forEach(m=>J.add(m));});return root;}
  /* 배경 묶음: z 방향으로 나누어 합치기 */
  function stat(T,grp,chunk=0){grp.updateMatrixWorld(true);const inv=new T.Matrix4().copy(grp.matrixWorld).invert(),B=new Map(),w=new T.Vector3(),rest=[];grp.traverse(m=>{if(m===grp)return;if(ok(m)){w.setFromMatrixPosition(m.matrixWorld);const k=chunk?Math.floor(w.z/chunk):0;(B.get(k)||B.set(k,[]).get(k)).push(m);}else if(!m.children.length&&!m.isGroup)rest.push(m);});
    const nw=[];B.forEach(ms=>nw.push(...merge(T,ms,inv)));rest.forEach(m=>grp.attach(m));grp.children.slice().forEach(c=>{if(!rest.includes(c))grp.remove(c);});nw.forEach(m=>grp.add(m));return grp;}
  function free(o){o&&o.traverse(m=>{if(m.userData.baked)m.geometry.dispose();});}
  return {joints,stat,free};})();

/* ================= 무한 모드 구역 변화: 하늘·빛·안개·날씨·음악 빠르기가 구역마다 바뀐다 (4학년) ================= */
addEventListener('hashchange',()=>{window.MUSR=1;});
const Zones=(()=>{const L=[null,
  {top:0x5a2f9e,mid:0xff9a5a,bot:0xc04a7a,disc:0xffd070,stars:.2,cloud:.85,hemi:[0xffdcb4,0x9a4a7a],sun:0xffb070,fog:0xf08a6a,w:[0xb8487a,0xffa070],p:[0xffc27a,'fall']},
  {top:0x050a2e,mid:0x2a4a9e,bot:0x0c1844,disc:0xd8e4ff,stars:1.6,cloud:.3,hemi:[0xa8c0ff,0x2a2f80],sun:0xb8ccff,fog:0x223c86,w:[0x152a78,0x4a7ad8],p:[0xfff2a0,'float']},
  {top:0x0a2a4a,mid:0x2fd0a8,bot:0x5a2f9e,disc:0xa8ffe0,stars:1.1,cloud:1,hemi:[0xb0ffe4,0x5a3a9e],sun:0xc0ffe8,fog:0x2f8f94,w:[0x4a2a98,0x3fe0b8],p:[0xff9fe0,'float']},
  {top:0x7fb4ea,mid:0xf2fbff,bot:0xb8d4f4,disc:0xffffff,stars:0,cloud:1,hemi:[0xf4fbff,0x8fb4ea],sun:0xeef6ff,fog:0xd8ecff,w:[0x6aa8dc,0xe8f8ff],p:[0xffffff,'snow']},
  {top:0x2a0a1a,mid:0xe0402a,bot:0x5a1020,disc:0xffa040,stars:.1,cloud:.7,hemi:[0xffc0a0,0x8a1f2a],sun:0xff9a60,fog:0xa02a26,w:[0x9a1f1a,0xffa030],p:[0xffa03a,'rise']},
  {top:0x0a0428,mid:0x7a3aff,bot:0x1a0a5a,disc:0xffe27a,stars:2.2,cloud:.55,hemi:[0xe0c8ff,0x5a2fc0],sun:0xffe4a0,fog:0x3f1f94,w:[0x2a0f7a,0xb060ff],p:[0xffd23f,'float']}];
  let ban=null;const mix=(a,b,k)=>a+(b-a)*k;
  const base=S=>{const E=S.sc.userData.envT;return {top:E.top,mid:E.mid,bot:E.bot,disc:E.disc||0,stars:E.stars||0,cloud:E.cloud||0,hemi:E.hemi,sun:E.sunC,fog:E.fog[0]};};
  function make(T,sc,cam){return {T,sc,cam,i:0,k:1,A:null,B:null,pt:null,v:null};}
  function pts(S,p){const {T}=S;if(!S.pt){const c=document.createElement('canvas');c.width=c.height=32;const q=c.getContext('2d'),g=q.createRadialGradient(16,16,2,16,16,15);g.addColorStop(0,'#fff');g.addColorStop(.55,'#ffffffd0');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,32,32);const n=170,P=new Float32Array(n*3);for(let i=0;i<n*3;i++)P[i]=Math.random();const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));S.u=P;S.pt=new T.Points(b,new T.PointsMaterial({size:.3,map:new T.CanvasTexture(c),transparent:true,depthWrite:false,fog:false}));S.pt.frustumCulled=false;S.sc.add(S.pt);}
    S.pt.visible=!!p;if(p){S.pt.material.color.setHex(p[0]);S.v=p[1];}}
  function to(S,i,names,show,X){const c=()=>new S.T.Color(),cur=S.B||base(S),n=i?(i-1)%6+1:0;S.A=cur;S.B=n?L[n]:base(S);S.i=i;S.k=show?0:.999;S.ca=S.ca||c();S.cb=S.cb||c();pts(S,n?L[n].p:null);window.MUSR=1+Math.min(.3,i*.05);
    if(show){if(!ban){ban=document.createElement('div');ban.style.cssText='position:fixed;left:50%;top:33%;z-index:40;pointer-events:none;font:400 clamp(34px,9vw,62px)/1.1 Jua,sans-serif;color:#fff;text-align:center;white-space:nowrap;-webkit-text-stroke:9px #1b1d40;paint-order:stroke fill;opacity:0;transform:translate(-50%,-50%)';document.body.appendChild(ban);}ban.innerHTML=`<small style="display:block;font-size:.46em;color:#ffd23f">${i+1}구역</small>${names[i%names.length]}`;ban.animate([{opacity:0,transform:'translate(-50%,-50%) scale(1.7)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.14},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.8},{opacity:0,transform:'translate(-50%,-90%) scale(1)'}],{duration:2100,easing:'ease-out'});beep(70,.7,'sawtooth',.09);chord([392,523,659,784,1047],.16,'square',.05,75);if(X){X.shake=.4;X.flash('#'+S.B.mid.toString(16).padStart(6,'0'));}}}
  function tick(S,dt,t){if(!S||!S.B)return;const u=S.sc.userData,{ca,cb,A,B}=S,m=(o,a,b,k)=>o.copy(ca.setHex(a)).lerp(cb.setHex(b),k);if(S.k<1){S.k=Math.min(1,S.k+dt*.8);const k=S.k*S.k*(3-2*S.k);Gfx.setSky(u.sky,A,B,k);if(u.hemi){m(u.hemi.color,A.hemi[0],B.hemi[0],k);m(u.hemi.groundColor,A.hemi[1],B.hemi[1],k);}if(u.sun)m(u.sun.color,A.sun,B.sun,k);(u.seas||[]).forEach(([z,a,b])=>{const p=A.w||[a,b],q=B.w||[a,b];m(z.c1.value,p[0],q[0],k);m(z.c2.value,p[1],q[1],k);});if(S.sc.fog)m(S.sc.fog.color,A.fog,B.fog,k);}
    if(S.pt&&S.pt.visible){const a=S.pt.geometry.attributes.position,P=S.u,d=S.d||(S.d=new S.T.Vector3());S.cam.getWorldDirection(d);const cx=S.cam.position.x+d.x*11,cy=S.cam.position.y+d.y*11,cz=S.cam.position.z+d.z*11,sp={fall:-.07,snow:-.1,rise:.13,float:.012}[S.v],f=x=>x-Math.floor(x);for(let i=0;i<P.length/3;i++){const r=P[i*3]*6.28,X=22,Y=15;a.setXYZ(i,cx+(f(P[i*3]+t*(S.v==='fall'?.02:0)+Math.sin(t*.6+r)*.014-cx/X)-.5)*X,cy+(f(P[i*3+1]+t*sp*(.7+P[i*3+2]*.6)-cy/Y)-.5)*Y,cz+(f(P[i*3+2]-cz/X)-.5)*X);}a.needsUpdate=true;S.pt.material.opacity=S.v==='float'?.55+.4*Math.sin(t*2.4):.92;}}
  function clear(S){if(!S||!S.B)return;S.A=S.B;S.B=base(S);S.k=.999;S.i=0;pts(S,null);window.MUSR=1;tick(S,.1,0);}
  return {make,to,tick,clear};})();
