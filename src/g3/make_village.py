s=open('g6/starmap.js',encoding='utf-8').read()
S2=chr(10)
i=s.index("const MapV=(()=>{");M=s[i:]
def X(a,b,k=1):
    global M
    assert M.count(a)==k,(M.count(a),a[:90]);M=M.replace(a,b)
def cut(a,b,new):
    global M
    assert M.count(a)==1,(M.count(a),a);i=M.index(a);j=M.index(b,i);M=M[:i]+new+M[j:]
cut("ship,hero=null","hk=''","ship={g:null},hero=null,buddy=null,lampG=null,parts=null,fol=[],")
cut("warp=[],","vX","")
X(",shoot=null;",";")
X("at=f=>curve.getPoint(Math.max(0,Math.min(1,u(f))))","at=f=>{const p=curve.getPoint(Math.max(0,Math.min(1,u(f))));p.y=0;return p;}")
cut("dock=i=>{",";\n","dock=i=>{const n=L[Math.max(0,Math.min(L.length-1,i))];return n.q.clone();}")
cut("  function build(){","  /* 행성 자리","""  function build(){v=getV();if(!v)return false;T=v.T;sc=new T.Scene();sc.background=new T.Color(TERM2?0x1a78b0:0x16103e);sc.fog=new T.Fog(TERM2?0x3aa8cc:0x4a3590,TERM2?30:34,TERM2?84:92);v.lights(sc).intensity=0;v.env(sc,'smap');fx=v.fxSystem(sc);vX={T,v,scene:sc};
    ship.g=new T.Group();sc.add(ship.g);buddy=v.guide('bot');buddy.scale.setScalar(.42);sc.add(buddy);
    parts=[...Array(26)].map((_,i)=>{const m=new T.Mesh(vX._pg||(vX._pg=new T.SphereGeometry(1,10,8)),new T.MeshBasicMaterial({color:TERM2?0xe0fbff:[0xfff2a0,0xffd06a,0xc8ffb0][i%3],transparent:true,opacity:TERM2?.45:.9,depthWrite:false}));m.scale.setScalar(TERM2?.07+(i%4)*.045:.05+(i%3)*.02);sc.add(m);return m;});return true;}
""")
cut("  /* 행성 자리","  function sign(","""  /* 마을 자리: 집들이 구불구불한 길가에 선다. 길은 집 앞을 지나 옆으로 돌아 다음 집으로 간다 */
  const R=k=>{const q=Math.sin(k*127.1+3)*43758.5;return q-Math.floor(q);};
  function lay(){if(road){sc.remove(road);road.traverse(o=>{o.geometry&&o.geometry.dispose();});}road=new T.Group();sc.add(road);const DZ=pt?10.4:11,W=pt?1:1.75;L=NODES.map((s,i)=>{const k=i%2?1:-1,z=-i*DZ;return {s,i,k,q:V3(-k*.75*W,0,z),p:V3(k*1.0*W,0,z-3.5),r:1.7};});const P=[];L.forEach((n,i)=>{P.push(n.q.clone());if(i<L.length-1)P.push(V3(-n.k*3.7*W,0,n.p.z-1.2));});curve=new T.CatmullRomCurve3(P,false,'centripetal');
    const z1=L[L.length-1].p.z,st=new T.Group();road.add(st);const G0=TERM2?[0xf0dcae,0x6ac0c8]:[0x5c7a78,0x46608a],pl=(w,h,c,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),v.toon(c));m.rotation.x=-Math.PI/2;m.position.set(0,y,z);m.receiveShadow=true;road.add(m);};pl(170,z1*-1+140,G0[1],-.06,z1/2);
    /* 넓은 마을 터 */L.forEach(n=>{const m=new T.Mesh(new T.CircleGeometry(7.4*(pt?1:1.35),44),v.toon(G0[0]));m.rotation.x=-Math.PI/2;m.position.set(n.p.x*.5,-.05+n.i*.0012,n.p.z+1.4);m.receiveShadow=true;road.add(m);});
    /* 길 띠 */const rib=(w,c,y)=>{const N=L.length*26,p=[],ix=[],a=V3(),b=V3();for(let i=0;i<=N;i++){const t=i/N;curve.getPoint(t,a);curve.getTangent(t,b);const nx=b.z,nz=-b.x,l=Math.hypot(nx,nz)||1,ww=w*(1+Math.sin(i*1.7)*.04);p.push(a.x+nx/l*ww,y,a.z+nz/l*ww,a.x-nx/l*ww,y,a.z-nz/l*ww);if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshToonMaterial({color:c,side:T.DoubleSide,gradientMap:v.toon(c).gradientMap||null}));m.receiveShadow=true;m.frustumCulled=false;road.add(m);};rib(1.12,TERM2?0xfff6dc:0x8a6a78,.012);rib(.9,TERM2?0xe8c890:0xd0a890,.024);
    /* 길가 풍경 */const K=DokSet(v,T),far=pt?6.6:10.5;for(let i=0;i<L.length*4;i++){const s=i%2?1:-1,z=5-i*DZ/4,x=s*(far+R(i)*5),q=i%8;if(TERM2){if(q<3)Sea.coral(vX,st,x,z,1.3+R(i+2)*.8,[0xff7a8a,0xffa06a,0xc78af0,0xff8fb8,0xffd06a][i%5]);else if(q<6)Sea.rock(vX,st,x,z,1.2+R(i+4)*.8);else K.house(st,x+s*5,z-2,1.5,[0x2a8a9a,0xd85a7a,0x3a6ac0][i%3],-s*.5);}else{if(q<4)K.pine(st,x,z,1.1+R(i+2)*.7);else if(q<6)K.house(st,x+s*4,z-2,1.35,[0x3a4a8e,0x7a3a6a,0x2f6a7a,0x5a3a7a][i%4],-s*.5);else v.se(1.8+R(i),1.1,1.5,v.toon(0x7a86b0),x,.3,z,st,true,2.2);}}
    if(TERM2){fol=[];for(let i=0;i<L.length*2;i++){const s=i%2?1:-1;fol.push(Sea.kelp(vX,road,s*(pt?4.7+R(i)*.8:7.6+R(i)*2),-i*DZ/2-1.5,3+i%2,.95));}}else for(let i=0;i<L.length*2;i++){const s=i%2?1:-1,x=s*(pt?4.5+R(i)*.6:7.2+R(i)*2),z=-i*DZ/2+1.5;/* 풀과 들꽃 */for(let j=0;j<4;j++)v.se(.34,.2+R(i+j)*.16,.34,v.toon([0x7ac08a,0xffb0c8,0xffe07a,0x8fd0ff][(i+j)%4]),x+(R(i*3+j)-.5)*1.6,.12,z+(R(i*5+j)-.5)*1.4,st,false,2);}
    /* 먼 산 */for(let i=0;i<9;i++){const s=i%2?1:-1;v.se(26+R(i)*12,11+R(i+3)*7,14,v.toon(TERM2?[0x3a90b8,0x2f7fa8][i%2]:[0x4a4a90,0x3f3f80][i%2]),s*(30+R(i+5)*9),-1.5,6-i*L.length*1.35,st,false,2.1);}[-1,0,1].forEach(k=>v.se(34,16,12,v.toon(TERM2?0x2f86b0:0x5a4a9a),k*20,-2,z1-34,st,false,2.1));Bake.stat(T,st);
    /* 길가 등불: 다녀온 길은 환하게 */rd=[];for(let i=0;i<L.length-1;i++){const ds=[],a=V3(),b=V3();for(const k of [.22,.44,.66,.86]){const t=(i+k)/(L.length-1);curve.getPoint(t,a);curve.getTangent(t,b);const l=Math.hypot(b.x,b.z)||1,s=k===.44||k===.86?1:-1,g=new T.Group();g.position.set(a.x+b.z/l*1.25*s,0,a.z-b.x/l*1.25*s);const post=v.rb(.1,.62,.1,.03,v.toon(TERM2?0x2f8a9a:0x8a4a3a),0,.31,0,g,false),m=new T.Mesh(vX._lg||(vX._lg=new T.SphereGeometry(.24,16,12)),new T.MeshBasicMaterial({color:0x6a6a98}));m.scale.y=1.15;m.position.y=.84;g.add(m);const o=new T.Mesh(m.geometry,v.OL);o.scale.setScalar(1.14);m.add(o);road.add(g);ds.push(m);}rd.push(ds);}nk='';}
""")
# 표지판
X("q.fillStyle=on?'#0c1c58ea':'#1a2148e0'","q.fillStyle=on?'#fffaf0':'#b8b8d0'");X("q.strokeStyle=on?'#7ff4ff':'#5a68a8'","q.strokeStyle=on?s.c:'#6a6a90'");X("on?'#ffd95a':'#a8b2dc',s.ch","on?s.c:'#5a5a80',s.ch");X("102,60,'#ffffff',s.t","102,60,'#1b1d40',s.t")
X("k<st?'#ffd23f':'#ffffff24'","k<st?'#ffd23f':'#1b1d4014'");X("k<st?'#fff3b8':'#ffffff70'","k<st?'#9c6a00':'#1b1d4050'")
X("const q=Star6(vX,s,i,on);","const q=Place3(vX,s,i,on);")
cut("n.g.position.copy(n.p);","const sg=","n.g.position.copy(n.p);sc.add(n.g);const h=new T.Mesh(new T.BoxGeometry(4,5,3),new T.MeshBasicMaterial({visible:false}));h.position.y=2.4;h.userData.idx=i;n.g.add(h);n.h=h;n.who=q.who;")
X("sg.position.set(0,-q.r-.75,.6)","sg.position.set(0,q.h+.75,.4)")
cut("      /* 딴 별만큼","    rd.forEach((ds,i)=>{const done","});\n")
X("m.material.color.set(done?0xffd95a:0x5a68b8)","m.material.color.set(done?(TERM2?0xffe27a:[0xff6a6a,0xffc040,0x6aa8ff,0x6fe09a][i%4]):0x6a6a98)")
X("else if(n.g)n.g.visible=false;","else if(n.g)n.g.visible=false;/* 지나온 집은 앞을 가리지 않게 쏙 들어간다 */if(n.g){if(n.sg)n.sg.visible=n.p.z-P.z>-19;const h=lc&&(fly||go?n.p.z>P.z+.6:n.p.z>lc.lz+1.4&&i!==sel);n.sk=(n.sk??(h?0:1))+((h?0:1)-(n.sk??1))*Math.min(1,dt*9);if(!pops.some(f=>f.g===n.g))n.g.scale.setScalar(Math.max(.001,n.sk));if(n.sk<.03)n.g.visible=false;}")
# 주인공
cut("  function crew(){","  function size(){","""  function crew(){const lk=me().look5,k=JSON.stringify(lk);if(k===hk)return;hk=k;if(hero){ship.g.remove(hero);Bake.free&&Bake.free(hero);}hero=batFx(fx,v.character(lk));hero.scale.setScalar(.54);ship.g.add(hero);}
""")
cut("  function goal(){","  function card(i){","""  function goal(){const w=cv.clientWidth,h=cv.clientHeight,tan=Math.tan(cam.fov*Math.PI/360),asp=w/h,cd=!$('stcard').hidden,ox=pt||!cd?0:$('stcard').offsetWidth/2,bot=!pt?56:cd?$('stcard').offsetHeight+22:go?10:20,W=pt?1:1.75;let c,d,el=pt?.34:.3,x=0;if(go&&go.cam==='near'){c=pos(go.from).clone().lerp(dock(go.from),.6);d=pt?Math.max(10,2.9/(tan*asp)):10.5;c.y=1.9;}else if(fly){c=ship.g.position.clone();c.x*=.6;c.z-=1.6;c.y=1.9;d=pt?14.5:14;el=pt?.44:.36;}else{const f=Math.max(0,Math.min(L.length-1,sel+off)),a=Math.floor(f),b=Math.min(L.length-1,a+1),k=f-a;c=V3(0,2.55,L[a].q.z+(L[b].q.z-L[a].q.z)*k-1.4);c.x=(L[a].p.x+(L[b].p.x-L[a].p.x)*k)*.35;d=Math.max(pt?3.75/(tan*asp):0,(pt?3.7:3.5)/(tan*(h-60-(pt?bot:4))/h));}
    return {x:c.x+sx,y:c.y+Math.sin(el)*d+sy,z:c.z+Math.cos(el)*d,lx:c.x*.96+sx,ly:c.y+sy,lz:c.z,ox,oy:(bot-60)/2};}
""")
X('if(Math.abs(lc.oy)>1)cam.setViewOffset(w,h,0,lc.oy,w,h)','if(Math.abs(lc.oy)+Math.abs(lc.ox)>1)cam.setViewOffset(w,h,lc.ox,lc.oy,w,h)')
X("'비상 신호가 왔어요! 무슨 일이 생겼는지 들어 봐요.'","'괴도가 남긴 사건! 무슨 일이 생겼는지 들어 봐요.'")
X("'출격!':'착륙!'","'가자!':'들어가기!'")
cut("  function trip(","  function pick(","""  function trip(a,b,T_){const n=Math.abs(b-a);fly={a,b,f:a,k:0,T:T_||Math.min(4.2,.9+n*.95),p0:ship.g.position.clone()};}
""")
# 마치고 돌아온 장면
X("fx.burst(P.x,P.y+1.5,P.z+1.6,","if(hero){Bat3.go(hero,'mega');}fx.burst(P.x,P.y+2.5,P.z+2.2,");X("'출항!':S.type==='boss'?'해적왕 격파!':'임무 성공!',P.x,P.y+n.r+1.5,P.z+1","'출발!':S.type==='boss'?'괴도 체포!':'사건 해결!',P.x,5.6,P.z+2")
X("fx.burst(P.x,P.y+n.r,P.z+1,[0xffd23f,0xfff2b0],40,6)","fx.burst(P.x,3.6,P.z+2,[0xffd23f,0xfff2b0,0xff8fb8],50,7)")
cut("const m=g.m=new T.Group(),cc=","m.scale.setScalar(.01);sc.add(m);","const m=g.m=HQ.clue(g.clue-1);")
X("`별 조각 획득! ${HQ.CLN[g.clue-1]}`,P.x,P.y-n.r*.3,P.z+n.r+1.6","'증거 획득!',P.x,1.2,P.z+3")
X("add(V3(0,n.r*.9+.2,n.r+.8)).lerp(ship.g.position,e*e)","add(V3(0,3.2,2.6)).lerp(ship.g.position.clone().setY(1.4),e*e)")
X("fx.spark(ship.g.position.x,ship.g.position.y+.6,","fx.spark(ship.g.position.x,1.6,")
X("trip(g.from,g.to,Math.min(3,1.7+Math.abs(g.to-g.from)*.3));shake=.2;beep(120,.8,'sawtooth',.06);","trip(g.from,g.to,Math.min(4,1.3+Math.abs(g.to-g.from)*.9));")
X("fx.burst(q.x,q.y,q.z+1.5,","fx.burst(q.x,3,q.z+2,")
cut("    const P=ship.g.position,p0=","    L.forEach((n,i)=>{if(n.sg)","""    const P=ship.g.position;let run=false,ry=0;if(fly){const F=fly;F.k=Math.min(1,F.k+dt*(go?fast:1)/F.T);const k=F.k,e=k<.12?k*k/.24:k>.88?1-(1-k)*(1-k)/.24:(k-.06)/.88;F.f=F.a+(F.b-F.a)*e;const c=at(F.f),a=Math.min(1,k*5);c.lerpVectors(F.p0,c.clone(),a);ry=Math.atan2(c.x-P.x,c.z-P.z);run=true;P.copy(c);if(k>=1)fly=null;F.s=(F.s||0)-dt;if(F.s<=0){F.s=.2;fx.spark(P.x,.15,P.z,TERM2?[0xe0fbff,0xffffff]:[0xf0d8c0,0xffffff],2,1.4);if(DB.sfx&&AC)try{Snd.step(AC.currentTime);}catch(e){}}}
    else{const d=dock(Math.round(Math.max(0,Math.min(L.length-1,sel))));P.lerp(d,1-Math.exp(-dt*6));ry=pos(sel).x>0?.35:-.35;}
    let q=ry-ship.g.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));ship.g.rotation.y+=q*(1-Math.exp(-dt*(run?11:5)));
    if(hero){const bz=Bat3.on(hero),[y,r_]=Act5.play(hero,run?'run':go&&go.t<Y0?'cheer':'idle',dt,t);hero.position.y=y;hero.rotation.y=bz?0:r_;}
    {const s=pos(sel).x>0?-1:1;const bx=P.x+(run?Math.cos(ship.g.rotation.y)*.95:s*-1.25),bz=P.z+(run?-Math.sin(ship.g.rotation.y)*.95:.3);buddy.position.x+=(bx-buddy.position.x)*Math.min(1,dt*6);buddy.position.z+=(bz-buddy.position.z)*Math.min(1,dt*6);buddy.position.y=.75;buddy.rotation.y=run?ship.g.rotation.y:Math.sin(t*.8)*.2;bot5(buddy,dt,t,{y:0});}
    parts.forEach((m,i)=>{const a=i*2.4,cz=lc?lc.lz:0;if(TERM2){const y=(t*(.5+(i%5)*.12)+i*1.7)%9;m.position.set(Math.cos(a)*(2+(i%7)),y,cz-6+Math.sin(a)*9);}else{m.position.set(Math.cos(a+t*.12)*(2+(i%7)*.9)+Math.sin(t+i)*.3,1+(i%6)*.7+Math.sin(t*1.3+i*2)*.4,cz-4+Math.sin(a+t*.1)*9);m.material.opacity=.35+.6*Math.abs(Math.sin(t*1.6+i));}});if(TERM2)Sea.sway(fol.filter(f=>Math.abs(f.position.z-P.z)<24),t);
""")
X("Math.abs(n.p.z-P.z)<44","n.p.z-P.z<14&&n.p.z-P.z>-52")
X("n.dy.forEach(f=>f(t));}","if(n.who)n.who.forEach((m,j)=>{const nr=Math.abs(n.p.z-P.z)<19;m.visible=nr;if(nr){const [y]=Act5.play(m,i===sel&&!fly?(m.userData.nm||'wave'):'idle',dt,t+j);m.position.y=y;}});n.dy.forEach(f=>f(t));}")
cut("m.rotation.y=t*2;const w=","}));\n","const w=m.userData.d?.5+.5*Math.sin(t*4-k*.8-i*2):0;m.scale.set(1+w*.12,1.15+w*.12,1+w*.12);")
cut("    {const k=(t*.16)%1;","    fx.update(dt);","")
X("sc.userData.sky6.position.set(lc.x,lc.y,lc.z);","{const S=sc.userData;if(S.sky)S.sky.position.set(lc.x,0,lc.z);const U=S.sun;if(U){const E=Gfx.ENV.smap.sun;U.position.set(lc.lx+E[0],E[1],lc.lz-1+E[2]);U.target.position.set(lc.lx,0,lc.lz-1);U.target.updateMatrixWorld();}}")
X("cam.fov=q?42:36","cam.fov=q?42:36")
X("sx=Math.max(-5,Math.min(5,sx-dx*.02));sy=Math.max(-5,Math.min(5,sy+dy*.02));","sx=Math.max(-3,Math.min(3,sx-dx*.02));sy=Math.max(-1.2,Math.min(4,sy+dy*.02));")
X("lc=null;ship.g.position.copy(dock(sel));ship.g.rotation.y=0;","lc=null;ship.g.position.copy(dock(sel));buddy.position.copy(ship.g.position);ship.g.rotation.y=0;if(hero)Bat3.stop(hero);")
M=M.replace("const MapV=(()=>{","const MapV=(()=>{const Y0=1.9;",1).replace("cam=new T.PerspectiveCamera(36,1,.1,240)","cam=new T.PerspectiveCamera(36,1,.1,200)")
import re
left=[w for w in ('ship.b','ship.fl','warp','shoot','sky6','look6','Star6') if w in M]
print('left',left)
head=open('g3/place3.js',encoding='utf-8').read()
open('g3/village.js','w',encoding='utf-8').write(head+M)
