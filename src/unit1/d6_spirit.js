/* ================= 안내 요정·정령: 단원마다 다른 친구들 ================= */
const GK={rat:'rumi',rabbit:'moa',monkey:'kri',bandi:'rumi',mong:'moa',dol:'kri'};
const GNAME={rumi:'루미',moa:'모아',kri:'크리',ari:'아리',sora:'소라',semo:'세모'};
const GTAG={rumi:'보석 요정',moa:'금화 정령',kri:'수정 정령',ari:'각도기 요정',sora:'구름 정령',semo:'삼각 정령'};
function guideMesh(V,kind){kind=GK[kind]||(GNAME[kind]?kind:GK.bandi);const {T,toon,emi,rb,se,lock,canvasTex,tint}=V,P=V.props;
  const wingTex=draw=>new T.MeshBasicMaterial({map:canvasTex(256,256,draw),transparent:true,side:T.DoubleSide,depthWrite:false});
  /* 사람 모습 요정: 얼굴·머리카락은 캐릭터 제작기를 쓰고 몸은 새로 짓는다 */
  function fairy(look,o){const g=V.character({skin:'s2',eyes:'sparkle',mouth:'smile',shirt:'sky',pants:'denim',hat:'none',outfit:'basic',glasses:'none',acc:'none',zodiac:'none',...look}),u=g.userData,J=[u.ll,u.lr,u.al,u.ar,u.head,u.body];g.children.slice().forEach(c=>{if(!J.includes(c))g.remove(c);});
    const skin=toon(0xf9cba6),A=toon(o.a),B=toon(o.b),C=toon(o.c),gold=toon(0xffcf3a);['ll','lr','al','ar','body'].forEach(k=>u[k].children.slice().forEach(c=>u[k].remove(c)));
    const b=u.body;b.position.y+=.12;[u.al,u.ar].forEach(p=>p.position.y+=.12);[u.ll,u.lr].forEach(p=>p.position.y+=.14);u.head.position.y+=.12;
    se(.62,.56,.48,A,0,1.0,0,b,true,2.5);se(.66,.12,.54,gold,0,.8,0,b,true,3);
    // 꽃잎·조각 옷깃과 치마
    const ring=(n,y,r,len,tilt,z,ms,w=1)=>{for(let i=0;i<n;i++){const q=new T.Group();q.rotation.y=i/n*6.283;b.add(q);lock(r,len,ms[i%ms.length],0,y,z,Math.PI-tilt,0,q,0,.5*w);}};
    if(o.tail){se(.74,.5,.62,B,0,.62,0,b,true,2.2);const tl=new T.Group();tl.position.set(0,.5,0);b.add(tl);u.tail=tl;if(o.puff)[[0,-.02,.1,.4],[-.3,.06,0,.3],[.3,.06,0,.3],[.1,-.28,-.06,.29],[.26,-.48,-.1,.2],[.42,-.58,-.1,.12]].forEach(([x,y,z,r],i)=>P.ball(r,i<3?C:B,x,y,z,tl));else lock(.36,1.05,B,0,.1,0,Math.PI,0,tl,-.5,.85);ring(7,1.2,.17,.34,.95,.1,[C,A],1.2);}
    else{ring(9,.9,.24,.78,.62,.1,[B,B],1.1);ring(9,.92,.2,.52,.78,.12,[C,A],1.1);ring(7,1.24,.16,.32,1.05,.12,[C],1.2);
      [u.ll,u.lr].forEach(p=>{se(.24,.42,.26,skin,0,-.1,0,p,true,2.6);se(.34,.24,.42,A,0,-.36,.05,p,true,2.3);lock(.14,.24,A,0,-.36,.2,1.25,0,p,.25,.9);se(.36,.08,.36,gold,0,-.25,0,p,true,3);});}
    [u.al,u.ar].forEach(p=>{se(.4,.34,.42,C,0,-.04,0,p,true,2.2);se(.2,.4,.2,skin,0,-.24,0,p,true,2.6);se(.26,.09,.26,gold,0,-.37,0,p,true,3);se(.27,.27,.27,skin,0,-.5,0,p,true,2.2);});
    P.ball(.12,emi(o.gem[0],o.gem[1],.7),0,1.12,.28,b,true,1,1.15,.6);
    // 뾰족 귀
    [-1,1].forEach(s=>lock(.15,.42,skin,s*.46,-.1,-.02,0,-s*1.2,u.head,0,.55));
    return {g,u,b,gold,skin};}
  const wings=(u,mat,L,y=1.24)=>{u.wings=[-1,1].map(s=>{const w=new T.Group();w.position.set(s*.05,y,-.3);u.wg.add(w);L.forEach(([ww,h,x,yy,rz])=>{const m=new T.Mesh(new T.PlaneGeometry(ww,h),mat);m.position.set(s*x,yy,0);m.rotation.z=s*rz;if(s<0)m.scale.x=-1;w.add(m);});return w;});};
  const orbit=(g,u,y,fn,n=3,r=.86)=>{const o=new T.Group();o.position.y=y;g.add(o);u.orb=o;for(let i=0;i<n;i++){const q=new T.Group(),a=i/n*6.283;q.position.set(Math.cos(a)*r,Math.sin(i*2.1)*.14,Math.sin(a)*r);q.rotation.y=-a;fn(q,i);o.add(q);}};
  const coinM=()=>new T.MeshBasicMaterial({map:canvasTex(256,256,x=>{const g=x.createRadialGradient(100,90,10,128,128,128);g.addColorStop(0,'#fff3a8');g.addColorStop(1,'#ffbe2e');x.fillStyle=g;x.beginPath();x.arc(128,128,126,0,7);x.fill();x.strokeStyle='#d98c00';x.lineWidth=12;x.beginPath();x.arc(128,128,102,0,7);x.stroke();x.font='130px Jua, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#b06a00';x.fillText('만',128,138);}),transparent:true});
  if(kind==='rumi'){ // 보석 요정
    const {g,u,b}=fairy({hair:'wave',hairc:'mint',ec:'purple'},{a:0x8a5cf0,b:0xb58cff,c:0xff9fdc,gem:[0x8ff4ff,0x20b8ff]});u.wg=g;
    wings(u,wingTex(x=>{const p=new Path2D('M10 214 L58 60 L128 8 L236 40 L250 120 L190 190 L96 236 Z');const gr=x.createLinearGradient(0,240,250,0);gr.addColorStop(0,'#ff9fe8d0');gr.addColorStop(.5,'#a98bffc8');gr.addColorStop(1,'#7df3ffe0');x.fillStyle=gr;x.fill(p);x.strokeStyle='#ffffffee';x.lineWidth=5;x.lineJoin='round';x.stroke(p);x.lineWidth=3;x.strokeStyle='#ffffffa0';x.beginPath();[[58,60],[128,8],[236,40],[250,120],[190,190],[96,236]].forEach(([a,c])=>{x.moveTo(10,214);x.lineTo(a,c);});x.moveTo(128,8);x.lineTo(150,120);x.lineTo(250,120);x.moveTo(150,120);x.lineTo(190,190);x.stroke();}),[[1.25,1.25,.66,.34,.1],[.78,.78,.46,-.36,-.85]]);
    const cr=[emi(0x8ff4ff,0x20b8ff,.7),emi(0xff9fdc,0xf040a8,.55),emi(0xffe27a,0xffb000,.55)],tg=new T.OctahedronGeometry(1);[[0,.62,.17,.4,0,0],[-.2,.57,.12,.28,.3,1],[.2,.57,.12,.28,-.3,1],[-.37,.48,.09,.2,.55,2],[.37,.48,.09,.2,-.55,2]].forEach(([x,y,w,h,r,c])=>{const m=new T.Mesh(tg,cr[c]);m.position.set(x,y+.05,.2);m.scale.set(w*.72,h*.72,w*.6);m.rotation.z=r;u.head.add(m);const e=new T.Mesh(tg,V.OL);e.scale.set(1.2,1.1,1.25);m.add(e);});
    // 별 지팡이
    const wd=new T.Group();wd.position.set(.06,-.5,.2);wd.rotation.set(.5,0,-1);u.ar.add(wd);se(.08,1.1,.08,toon(0xffffff),0,.2,0,wd,true,3);const jm=new T.Mesh(tg,cr[0]);jm.scale.set(.2,.3,.2);jm.position.y=.95;wd.add(jm);const e=new T.Mesh(tg,V.OL);e.scale.setScalar(1.15);jm.add(e);const rg=new T.Mesh(new T.TorusGeometry(.27,.045,8,24),toon(0xffcf3a));rg.position.y=.95;wd.add(rg);
    orbit(g,u,1.0,(q,i)=>{const m=new T.Mesh(tg,cr[i]);m.scale.set(.07,.11,.07);q.add(m);},3,.95);return g;}
  if(kind==='moa'){ // 금화 정령
    const {g,u,b,gold}=fairy({hair:'flow',hairc:'blond',eyes:'sparkle',mouth:'grin',ec:'brown'},{tail:1,a:0xff8a3d,b:0xffc23a,c:0xffe58a,gem:[0xff8f8f,0xff3050]});u.wg=g;const cm=coinM();
    const bk=new T.Group();bk.position.set(0,1.72,-.62);g.add(bk);u.halo=bk;const rim=new T.Mesh(new T.CylinderGeometry(.98,.98,.1,40),toon(0xf0a81a));rim.rotation.x=Math.PI/2;bk.add(rim);for(let i=0;i<16;i++){const a=i/16*6.283;P.ball(.08,toon(0xfff0a0),Math.cos(a)*.88,Math.sin(a)*.88,.06,bk,false);}const inn=new T.Mesh(new T.CircleGeometry(.76,36),toon(0xffd95a));inn.position.z=.056;bk.add(inn);
    wings(u,wingTex(x=>{x.fillStyle='#fff0a8e8';x.strokeStyle='#ffb52e';x.lineWidth=7;for(let i=0;i<4;i++){x.beginPath();x.ellipse(120+i*6,60+i*44,118-i*20,30,-.28+i*.12,0,7);x.fill();x.stroke();}}),[[.8,.8,.72,-.12,.1]],1.1);
    const cd=new T.Mesh(new T.CircleGeometry(.25,28),cm);cd.position.set(0,.98,.27);b.add(cd);
    orbit(g,u,.55,(q)=>{const c=new T.Mesh(new T.CylinderGeometry(.17,.17,.05,20),gold);c.rotation.z=Math.PI/2;q.add(c);const f=new T.Mesh(new T.CircleGeometry(.15,20),cm);f.position.x=.03;f.rotation.y=Math.PI/2;q.add(f);},4,.98);return g;}
  if(kind==='ari'){ // 각도기 요정
    const {g,u,b}=fairy({hair:'space',hairc:'pink',ec:'blue'},{a:0x4f7bff,b:0x8fc4ff,c:0xfff0a8,gem:[0xffe27a,0xffa800]});u.wg=g;
    wings(u,wingTex(x=>{const cx=14,cy=244,R=226;const gr=x.createRadialGradient(cx,cy,30,cx,cy,R);gr.addColorStop(0,'#ffffffb0');gr.addColorStop(.55,'#8fd8ffc0');gr.addColorStop(.8,'#c8a8ffd0');gr.addColorStop(1,'#ff9fdce0');x.fillStyle=gr;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,-Math.PI/2,0);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.lineJoin='round';x.stroke();x.lineWidth=4;x.beginPath();x.arc(cx,cy,R*.6,-Math.PI/2,0);x.stroke();for(let d=0;d<=90;d+=5){const a=-d*Math.PI/180,l=d%30===0?40:d%10?14:24;x.lineWidth=d%30?4:7;x.strokeStyle='#4a5fd0';x.beginPath();x.moveTo(cx+Math.cos(a)*(R-5),cy+Math.sin(a)*(R-5));x.lineTo(cx+Math.cos(a)*(R-l),cy+Math.sin(a)*(R-l));x.stroke();}x.strokeStyle='#ff6f9c';x.lineWidth=7;x.beginPath();x.arc(cx,cy,62,-Math.PI/4,0);x.stroke();}),[[1.35,1.35,.7,.4,.05],[.8,.8,.44,-.36,-1.0]]);
    const gd=toon(0xffcf3a),tr=new T.Mesh(new T.TorusGeometry(.3,.05,8,28,Math.PI),gd);tr.position.set(0,.5,.3);tr.rotation.x=-.2;u.head.add(tr);rb(.66,.08,.1,.03,gd,0,.49,.33,u.head);P.ball(.09,emi(0xff8fb0,0xff3070,.6),0,.62,.36,u.head);[-1,1].forEach(s=>P.ball(.055,emi(0x8fe3ff,0x20a0ff,.6),s*.3,.62,.31,u.head));
    // 컴퍼스 지팡이
    const wd=new T.Group();wd.position.set(.06,-.5,.2);wd.rotation.set(.5,0,-1);u.ar.add(wd);se(.08,1.0,.08,toon(0xffffff),0,.15,0,wd,true,3);P.ball(.12,gd,0,.7,0,wd);[-1,1].forEach(s=>{const q=new T.Group();q.position.y=.7;q.rotation.z=-s*.5;wd.add(q);se(.09,.52,.09,s>0?toon(0xff6f9c):gd,0,.3,0,q,true,3);P.ball(.07,toon(0xffffff),0,.6,0,q);});
    orbit(g,u,1.0,(q,i)=>P.ball(.06,emi([0xff9fdc,0xffe27a,0x8fe3ff][i],[0xf040a0,0xffb000,0x20a0ff][i],.6),0,0,0,q,false),3,.95);return g;}
  if(kind==='sora'){ // 구름 정령
    const {g,u,b}=fairy({hair:'part',hairc:'blue',eyes:'sparkle',mouth:'grin',ec:'blue'},{tail:1,puff:1,a:0x7fd0ff,b:0xdff2ff,c:0xffffff,gem:[0xffe27a,0xffb000]});u.wg=g;
    const hl=new T.Group();hl.position.set(0,1.5,-.55);g.add(hl);u.halo=hl;[0xff7a9a,0xffb84a,0xffe45a,0x7fe08a,0x5ab8ff,0xa07bff].forEach((c,i)=>{const t=new T.Mesh(new T.TorusGeometry(1.12-i*.075,.042,8,40,Math.PI),toon(c));hl.add(t);});const w=toon(0xffffff);[-1,1].forEach(s=>{P.ball(.24,w,s*.98,-.03,.06,hl);P.ball(.17,w,s*1.2,-.08,.04,hl);P.ball(.17,w,s*.76,-.1,.08,hl);});
    [[-.2,.55,.2],[.06,.62,.24],[.3,.53,.18]].forEach(([x,y,r])=>P.ball(r,w,x,y,-.02,u.head));se(.86,.17,.72,toon(0xff8fc0),0,1.26,0,b,true,2.6);u.cape=undefined;lock(.15,.6,toon(0xff8fc0),.26,1.24,.3,Math.PI-.3,.25,b,.3,.5);
    wings(u,wingTex(x=>{x.fillStyle='#fffffff0';x.strokeStyle='#9fd4ff';x.lineWidth=7;[[70,150,60],[130,100,62],[186,120,50],[140,170,54]].forEach(([a,c,r])=>{x.beginPath();x.arc(a,c,r,0,7);x.stroke();});[[70,150,60],[130,100,62],[186,120,50],[140,170,54]].forEach(([a,c,r])=>{x.beginPath();x.arc(a,c,r-3,0,7);x.fill();});}),[[.62,.62,.58,-.1,.1]],1.05);return g;}
  /* 보석·도형 몸을 가진 정령 */
  const g=new T.Group(),b=new T.Group();g.add(b);const mk=(y,x=0,z=0,par=b)=>{const p=new T.Group();p.position.set(x,y,z);par.add(p);return p;};
  const ll=mk(.4,-.18),lr=mk(.4,.18),al=mk(.94,-.5),ar=mk(.94,.5),head=mk(1.62),U={ll,lr,al,ar,head,body:b,b,ec:'purple',eyes:'sparkle',mouth:'cat'};g.userData=U;
  if(kind==='kri'){ // 수정 정령
    const li=toon(0xc9b0ff),mi=toon(0x9a78f0),wh=toon(0xf4ecff),cr=[emi(0x8ff4ff,0x20a8ff,.65),emi(0xffa8e4,0xf050b8,.5),emi(0xb8a0ff,0x7040ff,.55)],shard=(x,y,z,w,h,rx,rz,c,par)=>{const G=new T.ConeGeometry(1,1,6);G.translate(0,.5,0);const H=new T.CylinderGeometry(1,.8,1,6);const q=new T.Group();q.position.set(x,y,z);q.rotation.set(rx,0,rz);par.add(q);[[H,h*.62,h*.31],[G,h*.38,h*.62]].forEach(([geo,hh,yy])=>{const m=new T.Mesh(geo,cr[c]);m.scale.set(w,hh,w);m.position.y=yy;q.add(m);const e=new T.Mesh(geo,V.OL);e.scale.set(1+.03/w,1+.03/hh,1+.03/w);m.add(e);});};
    se(1.22,1.02,1.04,li,0,0,0,head,true,2.5);[[0,.36,.1,.2,.62,.1,0,0],[-.26,.32,.12,.16,.48,.1,.42,1],[.26,.32,.12,.16,.48,.1,-.42,1],[-.46,.2,.02,.12,.36,0,.85,2],[.46,.2,.02,.12,.36,0,-.85,2],[0,.3,-.2,.17,.5,-.5,0,2]].forEach(a=>shard(...a,head));
    U.face=V.facePatch(.96,.86,V.faceMat('sparkle','cat','purple'),-.07,1.22,1.02,1.04,head);
    se(.72,.6,.6,mi,0,.78,0,b,true,2.3);se(.44,.36,.16,wh,0,.76,.25,b,false,2.2);const gm=new T.Mesh(new T.OctahedronGeometry(1),cr[0]);gm.scale.set(.13,.17,.09);gm.position.set(0,.8,.35);b.add(gm);
    const tl=mk(.62);U.tail=tl;lock(.32,.8,mi,0,.08,0,Math.PI,0,tl,-.6,.85);[al,ar].forEach((p,i)=>{se(.34,.34,.34,li,0,-.24,0,p,true,2.2);const s=i?1:-1;se(.13,.18,.15,li,-s*.14,-.16,.1,p,true,2);shard(s*.1,-.12,0,.07,.2,0,-s*.7,0,p);});
    U.wg=g;wings(U,wingTex(x=>{const p=new Path2D('M8 200 L90 40 L170 90 L250 30 L220 150 L120 226 Z');const q=x.createLinearGradient(0,200,250,30);q.addColorStop(0,'#c9a8ffd8');q.addColorStop(1,'#8ff0ffe0');x.fillStyle=q;x.fill(p);x.strokeStyle='#fff';x.lineWidth=6;x.lineJoin='round';x.stroke(p);x.lineWidth=3;x.beginPath();[[90,40],[170,90],[250,30],[220,150]].forEach(([a,c])=>{x.moveTo(8,200);x.lineTo(a,c);});x.stroke();}),[[.9,.9,.68,.16,.1]],1.0);
    orbit(g,U,.6,(q,i)=>{const m=new T.Mesh(new T.OctahedronGeometry(1),cr[i%3]);m.scale.set(.06,.1,.06);q.add(m);},4,.9);return g;}
  // 세모: 세 각의 색이 다른 삼각 정령
  const S=new T.Shape(),V3=[[0,.86],[-.92,-.6],[.92,-.6]],R=.34;V3.forEach((p,i)=>{const a=V3[(i+2)%3],c=V3[(i+1)%3],n=(q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [p[0]+dx/l*R,p[1]+dy/l*R];};const s=n(a),e=n(c);i?S.lineTo(...s):S.moveTo(...s);S.quadraticCurveTo(p[0],p[1],...e);});S.closePath();
  const G=new T.ExtrudeGeometry(S,{depth:.42,bevelEnabled:true,bevelThickness:.16,bevelSize:.14,bevelSegments:5,curveSegments:10});G.translate(0,0,-.21);const hm=new T.Mesh(G,toon(0xffd94a));head.add(hm);const oe=new T.Mesh(G,V.OL);oe.scale.set(1.045,1.05,1.1);hm.add(oe);
  const cc=[toon(0xff7a9a),toon(0x5ab8ff),toon(0x6fdc8a)];V3.forEach((p,i)=>{const a=Math.atan2(V3[(i+1)%3][1]-p[1],V3[(i+1)%3][0]-p[0]),c=Math.atan2(V3[(i+2)%3][1]-p[1],V3[(i+2)%3][0]-p[0]);let th=c-a;while(th<0)th+=6.283;const m=new T.Mesh(new T.CircleGeometry(.4,20,a,th),cc[i]);m.position.set(p[0]*.86,p[1]*.86,.385);head.add(m);});
  const f=new T.Mesh(new T.PlaneGeometry(1.0,.9),V.faceMat('sparkle','cat','purple'));f.position.set(0,-.13,.385);f.renderOrder=2;head.add(f);U.face=f;
  se(.62,.56,.5,toon(0xff9f43),0,.72,0,b,true,2.4);se(.68,.12,.56,toon(0xffffff),0,.94,0,b,true,3);[ll,lr].forEach(p=>{se(.22,.3,.24,toon(0xff9f43),0,-.06,0,p,true,2.6);se(.32,.24,.4,toon(0x5a63e8),0,-.26,.05,p,true,2.4);});[al,ar].forEach((p,i)=>{se(.2,.34,.2,toon(0xffd94a),0,-.12,0,p,true,2.6);se(.3,.3,.3,toon(0xffffff),0,-.36,0,p,true,2.2);});
  // 다른 두 조각이 주위를 돈다
  orbit(g,U,.95,(q,i)=>{const t=new T.Shape();t.moveTo(0,.17);t.lineTo(-.16,-.11);t.lineTo(.16,-.11);t.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(t,{depth:.06,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),cc[i]);m.rotation.y=Math.PI/2;q.add(m);},3,1.1);
  U.wg=g;wings(U,wingTex(x=>{const q=x.createLinearGradient(0,0,256,0);q.addColorStop(0,'#ffffffd8');q.addColorStop(1,'#ffc8f0e0');x.fillStyle=q;x.strokeStyle='#fff';x.lineWidth=8;x.lineJoin='round';x.beginPath();x.moveTo(12,190);x.lineTo(240,30);x.lineTo(210,214);x.closePath();x.fill();x.stroke();}),[[.72,.72,.62,.0,.05]],.95);
  return g;}
