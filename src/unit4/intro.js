/* ================= 4단원 오프닝: 연못에 비친 친구들 → 반쪽 마왕이 거울을 깨 모두 반쪽 → 비추가 뒤집어 맞춘다 ================= */
const INTRO=(()=>{let mr,vil,CA={},E={},sh=[],refl=[],pads,crackM,moon=[];const cl=x=>Math.max(0,Math.min(1,x)),es=k=>k*k*(3-2*k),TB=2.55,TF1=4.6,TF2=5.35,TF3=6.1,TW=6.9;
  return {LG:7.9,env:'title',ground:[0xffd4ec,0xb07ac8,0],cap:[[.3,2.3,'무엇이든 비치는 거울 연못…'],[2.5,3.9,'쨍그랑! 반쪽 마왕이 거울을 깼다!'],[4,5.3,'비추의 마법, 오른쪽으로 뒤집기!'],[5.35,6.8,'빙글의 마법, 시계 방향으로 돌리기!'],[6.9,7.8,'딱! 모양이 다시 온전해졌어!']],
    stage({gr,rk}){gr.scale.set(1.02,1,.78);gr.position.z=1.6;},
    cam:(d,pt)=>[[0,[-3,2.4,pt?16:9.5],[-.6,2.2,-1]],[2.2,[0,3,pt?18:11],[0,3.2,-3]],[3.2,[.4,3.2,pt?20:12],[0,3.4,-4]],[4.6,[-1,3.4,pt?20:11.6],[0,3.8,-4]],[6.6,[0,3.8,pt?d*.9:12.8],[0,3.8,-3.4]]],
    shake:t=>t>TB&&t<TB+.6?.2*(TB+.6-t):0,
    build(X){const {T,v,sc,st,P,toon,rb,H}=X,K={T,v,scene:sc};Kit.sea(K,-.7,{c1:0xb880e0,c2:0xa0dcf8,z:-60});[[-8.6,-1.5,2.4],[8.8,-1.8,2.6],[-9.4,3.4,1.7],[9.6,3.2,1.6],[-5.6,-6,2.2],[5.8,-6.2,2.3]].forEach(([x,z,s])=>Pond.cherry(K,st,x,z,s,-.2));for(let i=0;i<10;i++){const a=i*2.4;P.flower(st,Math.cos(a)*(6+i%3),1+Math.sin(a)*(4+i%2),[0xffffff,0xffb3dc,0xffe27a][i%3],0,1.4);}
      for(let i=0;i<16;i++){const x=(i-7.5)*2.6,z=-9-(i%4)*2.2;Pond.pad(K,st,x,z,1.5+(i%3)*.4,-.62);if(i%3===0)Pond.lotus(K,st,x,z,1.5,-.55,[0xff9fcf,0xffffff,0xffc87a][i/3%3|0]);}for(let i=0;i<7;i++)Bake.stat(T,P.cloud(sc,(i-3)*11,9+(i%3)*4,-38,2.4,[0xffffff,0xffe8f6][i%2]));
      mr=Pond.mirror(K,sc,0,4.3,-5.6,2.15);crackM=new T.Mesh(new T.PlaneGeometry(6.6,8),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:v.canvasTex(256,256,x=>{x.strokeStyle='#5a3a9a';x.lineWidth=4;for(let k=0;k<11;k++){const a=k/11*6.283;x.beginPath();x.moveTo(128,120);x.lineTo(128+Math.cos(a)*40,120+Math.sin(a)*44);x.lineTo(128+Math.cos(a+.25)*92,120+Math.sin(a+.25)*100);x.stroke();}})}));crackM.position.set(0,4.3,-5.45);sc.add(crackM);
      // 거울 속 커다란 하트 조각: 왼쪽 절반과 오른쪽 절반
      const hf=(s,c)=>{const S=new T.Shape();S.moveTo(0,-1.5);S.bezierCurveTo(-1.9,-.2,-2,1.6,-.95,1.62);S.bezierCurveTo(-.3,1.62,0,1.1,0,.75);S.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(S,{depth:.3,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:3}),toon(c));const e=new T.Mesh(m.geometry,v.OL);e.scale.set(1.05,1.04,1.1);e.position.z=-.02;m.add(e);const g=new T.Group();g.add(m);m.scale.x=s;sc.add(g);return g;};sh=[hf(1,0xff6f9c),hf(-1,0xff9fbe)];
      vil=v.villain('half');vil.scale.setScalar(1.4);sc.add(vil);CA={sh:H.who('sheep',{zoutfit:'hanbok',zcol:'pink'},1.3),dr:H.who('dragon',{zoutfit:'sport',zcol:'mint'},1.35),do:H.who('dog',{zoutfit:'rain',zcol:'sky'},1.2),sn:H.who('snake',{zoutfit:'basic',zcol:'yellow'},1.25),bi:H.spirit('bichu',1.15),pa:H.spirit('pallang',1.05),bg:H.spirit('bingle',1)};},
    reset(){E={};},
    count:t=>t<TB?'':t<TF1?'반쪽!':t<TF2?'↔<small>오른쪽으로 뒤집기</small>':t<TF3+.4?'↻ 90°<small>시계 방향으로 돌리기</small>':t<TW+.7?'완성!':'',
    update(X,t0,dt,t){const {H,fx}=X,{sh:s1,dr,do:dg,sn,bi,pa,bg}=CA,D=t0>9.4;mr.rotation.z=Math.sin(t*.8)*.01;crackM.visible=t0>TB&&t0<TW;
      if(t0>TB&&!E.b){E.b=1;if(t0<4){fx.burst(0,4.3,-5,[0xffffff,0xbfe6ff,0xc8a8ff],110,12);[1800,2300,1500].forEach((f,i)=>setTimeout(()=>beep(f,.2,'triangle',.09),i*60));beep(80,.4,'sawtooth',.1);}}
      if(t0>TF1&&!E.f){E.f=1;if(t0<6)chord([523,784],.14,'triangle',.08,60);}if(t0>TF2&&!E.r){E.r=1;if(t0<7)chord([587,880],.14,'triangle',.08,60);}
      if(t0>TW-.1&&!E.w){E.w=1;if(t0<8.2){chord([523,659,784,1047,1319],.18,'triangle',.09,70);fx.burst(0,4.4,-4.6,[0xff9fcf,0xffd23f,0xffffff,0x8fe3ff],120,12);}}
      // 하트: 온전 → 깨져 흩어짐 → 뒤집고 돌려 제자리
      const br=cl((t0-TB)/.5),fl=es(cl((t0-TF1)/.55)),ro=es(cl((t0-TF2-.1)/.6)),jn=es(cl((t0-TF3)/.6));const [a,b]=sh,pu=1+Math.sin(t*(D?3:2))*.03+(t0>TW?.12:0);a.position.set(-1.7*br*(1-jn),4.2-.3*br*(1-jn)+Math.sin(t*2)*.05,-5+br*1.1);b.position.set(1.9*br*(1-jn),4.2+.5*br*(1-jn)+Math.sin(t*2+1)*.05,-5+br*1.1);a.rotation.z=.35*br*(1-jn);b.rotation.z=(-Math.PI/2)*br*(1-ro);b.scale.set((br>0&&fl<1?-1+2*fl:1)*pu||.01,pu,1);a.scale.setScalar(pu);if(!br)b.scale.set(pu,pu,1);
      const ph=t0<TB?0:t0<TF1-.4?1:t0<TW?2:3,k3=es(cl((t0-TW)/.8));
      // 양: 거울 보며 인사 → 깜짝 → 만세
      const W=(m,i,u=m.userData)=>{const w=Math.sin(t*9+i)*.2;u.al.rotation.z=-2.3+w;u.ar.rotation.z=2.3-w;m.position.y=Math.abs(Math.sin(t*6+i))*.3*(D?.3:1);H.ex(m,'happy','grin');};
      H.stand(s1,-2.3-.5*k3,.4+.9*k3,ph===0?2.7:ph===3?.15:.3,t);if(!ph){s1.userData.ar.rotation.z=2+Math.sin(t*6)*.35;H.ex(s1,'sparkle','smile');}else if(ph===1){s1.userData.al.rotation.set(-2,0,.5);s1.userData.ar.rotation.set(-2,0,-.5);H.ex(s1,'wow','o');}else if(ph===2){s1.rotation.y=2.6;H.ex(s1,'dot','o');}else W(s1,0);
      if(t0<1.8){H.walk(dg,6.6-t0*2,2.2,-1.3,t,1.6,.3);H.ex(dg,'sparkle','tongue');}else{H.stand(dg,3,2.2,ph===3?-.15:ph===2?-2.6:-.6,t);const u=dg.userData;if(ph===1){dg.rotation.z=Math.sin(t*16)*.1;H.ex(dg,'wow','o');}else if(ph===3)W(dg,1);else if(ph===2){u.ll.rotation.x=u.lr.rotation.x=-1.4;dg.position.y=-.42;}}
      H.stand(dr,-4.9,1.4,ph===3?.25:ph?1:.6,t);{const u=dr.userData;if(ph===1||ph===2){u.ar.rotation.set(-1.8,0,.1);H.ex(dr,'brave','frown');}else if(ph===3)W(dr,2);else H.ex(dr,'happy','smile');}
      H.stand(sn,5,.6,ph===3?-.25:-2.5,t);{const u=sn.userData;if(ph===1){u.al.rotation.set(-2,0,.5);u.ar.rotation.set(-2,0,-.5);H.ex(sn,'sad','frown');}else if(ph===3)W(sn,3);else H.ex(sn,'dot','smile');}
      // 반쪽 마왕
      walkAnim(vil,false,t);const vu=vil.userData;vil.visible=t0>TB-.5&&t0<TW+1.8;if(t0<TW){const k=es(cl((t0-TB+.5)/.5));vil.position.set((1-k)*9+.2,5.6+(1-k)*3-1.2*es(cl((t0-3.4)/.5))+Math.sin(t*3)*.12,-3.2);vil.rotation.set(0,Math.sin(t*2)*.2,0);vu.al.rotation.z=-2.1+Math.sin(t*10)*.2;vu.ar.rotation.z=2.1-Math.sin(t*10)*.2;if(t0>TF1)vil.position.x=.2+4.6*es(cl((t0-TF1)/.5));}else{vil.position.x+=dt*9;vil.position.y+=dt*5;vil.rotation.z-=dt*9;}
      // 요정들
      bi.visible=t0>3.7;if(bi.visible){const k=es(cl((t0-3.7)/.6)),q=es(cl((t0-7)/.8));H.fly(bi,-3.1-(1-k)*6+q*.6,4.6+(1-k)*3-q*.2,-2.6,.35,t);const u=bi.userData,w=cl((t0-TF1+.2)/.3)-cl((t0-TF1-.7)/.4);u.ar.rotation.set(-1.4*w,0,.4+1.8*(1-w)*q);H.ex(bi,'sparkle','grin');}
      bg.visible=t0>4.6;if(bg.visible){const k=es(cl((t0-4.6)/.55)),q=es(cl((t0-7)/.8));H.fly(bg,3.2+(1-k)*7-q*.2,4.1+(1-k)*3,-2.4,-.35+(t0>TF2&&t0<TF3?(t0-TF2)*8.4:0),t+1);if(t0<TW)bg.userData.ar.rotation.z=2.2;H.ex(bg,'happy','grin');}
      pa.visible=t0>7;if(pa.visible){const k=es(cl((t0-7)/.8));H.fly(pa,0,7.2+(1-k)*4,-3.4,0,t+2);H.ex(pa,'happy','smile');}}};})();
