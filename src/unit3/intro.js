/* ================= 3단원 오프닝: 상자 하나 → 포포의 열 배 → 뒤죽 선장이 엎어 버림 → 마리가 나누어 배에 싣고 출항 ================= */
const INTRO=(()=>{let ship,cr=[],vil,CA={},E={},hero;const cl=x=>Math.max(0,Math.min(1,x)),es=k=>k*k*(3-2*k),T10=2.75,TV=4.35,TM=5.55,TW=6.9;
  const pile=i=>i<4?[-2.1+i*1.4,.62,.2]:i<7?[-1.4+(i-4)*1.4,1.86,.1]:i<9?[-.7+(i-7)*1.4,3.1,0]:[0,4.34,0],deck=i=>[-2.9+(i%5)*1.32,2.05+Math.floor(i/5)*1.22,-6.1],scat=i=>[Math.cos(i*2.4)*(2.4+i*.42),.62,1.2+Math.sin(i*2.4)*1.9];
  return {LG:7.9,env:'title',sea:1,ground:[0xffe0a4,0,0],cap:[[.3,2.0,'바쁜 열 배 항구의 아침!'],[2.2,4.1,'포포의 마법! 한 번에 열 배!'],[4.3,5.4,'쿵! 뒤죽 선장이 다 엎었다!'],[5.6,6.8,'마리가 똑같이 나누어 척척!'],[6.9,7.8,'짐을 가득 싣고, 출항!']],
    cam:(d,pt)=>[[0,[-4.4,2,pt?15:8.6],[-2.2,1.4,0]],[2.1,[-1.6,2.6,pt?17:10],[-.6,1.8,0]],[3.3,[.4,3.2,pt?20:12],[0,2.4,-.6]],[4.7,[1.2,2.6,pt?20:11.4],[.5,1.8,0]],[6.6,[-.6,3.8,pt?d*.9:13],[0,3,-3]]],
    shake:t=>t>TV+.12&&t<TV+.7?.2*(TV+.7-t):0,
    build(X){const {T,v,sc,st,P,toon,rb,H}=X,K={T,v,scene:sc};Kit.sea(K,-.75,{c1:0x23a4cc,c2:0x74e4da,z:-60});
      Kit.pier(K,st,0,-.05,-3.4,17,2.2);Kit.palm(K,st,-8.4,-.6,2,-.1,.5);Kit.palm(K,st,8.7,-.9,1.8,-.1,2.6);Kit.palm(K,st,9.6,2.4,1.4,-.1,1.4);Kit.palm(K,st,-9.6,2.6,1.5,-.1,3.4);for(let i=0;i<5;i++)Kit.crate(K,st,7+(i%3)*1.15,.6+Math.floor(i/3)*1.17,-2.2,1.15,[0xd99a56,0xc98a4a][i%2]);[[-6.2,4.6,0xff8fb0],[5.8,5.2,0x8fd0ff],[-3.4,6.2,0xffd27a],[7.8,4.2,0xff9a4a]].forEach(([x,z,c],i)=>{const q=new T.Mesh(new T.ConeGeometry(.24,.5,9),toon(c));q.position.set(x,.12,z);q.rotation.set(.8,i,.4);st.add(q);});
      Kit.isle(K,sc,-19,-.8,-30,2.8);Kit.isle(K,sc,20,-.8,-34,3.2,0x6fcf8a);Kit.light(K,sc,11.5,-.6,-13,1.35);for(let i=0;i<8;i++)Bake.stat(T,P.cloud(sc,(i-3.5)*10,10+(i%3)*4,-38,2.6+(i%3)*.6));
      ship=new T.Group();sc.add(ship);const a=new T.Group();ship.add(a);const h=Kit.hull(K,12.5,2.6,4.4,0x2f7fe0,0xffffff);h.position.set(.4,.3,-6.4);a.add(h);rb(2,2,2.6,.18,toon(0xffffff),-4.4,2.7,-6.4,a);rb(2.3,.3,2.9,.12,toon(0xff6a4d),-4.4,3.85,-6.4,a);const c=new T.Mesh(new T.CylinderGeometry(.34,.4,1.3,16),toon(0xffcf3a));c.position.set(-4.7,4.6,-6.4);a.add(c);[-5,-3.9].forEach(x=>{const f=new T.Mesh(new T.CircleGeometry(.3,20),toon(0x8fe3ff));f.position.set(x,2.9,-5.08);a.add(f);});Bake.stat(T,a);
      cr=Array.from({length:10},(_,i)=>Kit.crate(K,sc,0,-9,0,1.2,[0xe0a05a,0xd08a4a,0xecb878][i%3],24));
      vil=v.villain('dwijuk');vil.scale.setScalar(1.35);sc.add(vil);
      CA={pig:H.who('pig',{zoutfit:'sport',zcol:'red'},1.35),mk:H.who('monkey',{zoutfit:'rain',zcol:'yellow'},1.25),ra:H.who('rabbit',{zoutfit:'basic',zcol:'pink'},1.25),ti:H.who('tiger',{zoutfit:'knight'},1.35),po:H.spirit('popo',1.15),ma:H.spirit('mari',1.1),de:H.spirit('deung',.95)};},
    reset(){E={};},
    count:t=>t<.5?'':t<T10?'24':t<T10+.75?'24 <small>× 10</small>':t<TV+.1?'240<small>열 배!</small>':t<TM?'':t<TW+.7?'240 ÷ 24 = 10<small>열 상자!</small>':'',
    update(X,t0,dt,t){const {H,fx}=X,{pig,mk,ra,ti,po,ma,de}=CA,D=t0>9.4;const px=-6.6+Math.min(1,t0/2)*5.1;
      ship.position.y=Math.sin(t*1.2)*.08-(t0>TM?.1:0);const go=Math.max(0,t0-TW-.5);ship.position.x=es(cl(go/3.2))*1.5;ship.rotation.z=Math.sin(t*1)*.01;
      // 상자들
      cr.forEach((g,i)=>{let p,r=0;const s0=[-1.2,.62,.8];if(t0<T10){g.visible=i===0;p=i?s0:[px+1.25,.62,.9];}
        else if(t0<TV+.15){g.visible=true;const k=es(cl((t0-T10-i*.035)/.42)),a=pile(i);p=[s0[0]+(a[0]-s0[0])*k,s0[1]+(a[1]-s0[1])*k+Math.sin(k*Math.PI)*1.6,s0[2]+(a[2]-s0[2])*k];r=(1-k)*4;}
        else if(t0<TM+i*.075){const k=cl((t0-TV-.15)/.6),a=pile(i),b=scat(i),e=1-Math.pow(1-k,2);p=[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*k*k+Math.sin(k*Math.PI)*2.2,a[2]+(b[2]-a[2])*e];r=e*(3+i)*.9;}
        else{const k=es(cl((t0-TM-i*.075)/.6)),a=scat(i),b=deck(i);p=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+Math.sin(k*Math.PI)*3,a[2]+(b[2]-a[2])*k];r=(1-k)*(3+i)*.9;if(k>=1){p[1]+=ship.position.y;p[0]+=ship.position.x;if(!E['c'+i]){E['c'+i]=1;if(t0<8)beep(330+i*45,.08,'triangle',.07);}}}
        g.position.set(...p);g.rotation.set(t0>TV&&t0<TM+.8?r*.7:0,t0<TV?r:0,t0>TV?r*.5:0);if(t0>TV+.15&&t0<TM)g.rotation.set(0,i*1.3*cl((t0-TV-.15)/.6),Math.sin(cl((t0-TV-.15)/.6)*3.14)*2);});
      if(t0>T10&&!E.t){E.t=1;if(t0<5){fx.burst(-1.2,1.4,1,[0x8ff0ff,0xffd23f,0xffffff],60,9);chord([523,784,1047,1568],.16,'triangle',.09,60);}}
      if(t0>TV+.12&&!E.v){E.v=1;if(t0<6){fx.burst(.5,.4,.6,[0xf0d8a0,0xffffff,0xb48cff],60,9);beep(65,.5,'sawtooth',.12);beep(120,.3,'square',.06);}}
      if(t0>TW&&!E.w){E.w=1;if(t0<8.2){beep(196,.8,'sawtooth',.05);beep(247,.8,'triangle',.08);fx.burst(0,5,-5,[0xffd23f,0xffffff,0x8fe3ff,0xff8fc7],60,9);}}
      // 돼지: 상자 밀기 → 깜짝 → 넘어짐 → 만세
      const ph=t0<T10-.3?0:t0<TV+.1?1:t0<TM+.2?2:3,k3=es(cl((t0-TM-.2)/.8));
      if(!ph){H.walk(pig,px,.9,1.35,t,1.3,.08);const u=pig.userData;pig.rotation.x=.22;u.al.rotation.set(-1.45,0,.1);u.ar.rotation.set(-1.45,0,-.1);H.ex(pig,'brave','grin');}
      else{H.stand(pig,-3.9-.4*k3,1.5+.6*k3,ph===3?.2:.7,t);const u=pig.userData;if(ph===1){u.al.rotation.z=-2.4;u.ar.rotation.z=2.4;pig.position.y=Math.abs(Math.sin(t*7))*.35;H.ex(pig,'sparkle','grin');}else if(ph===2){pig.position.y=-.45;pig.rotation.x=-.25;u.ll.rotation.x=u.lr.rotation.x=-1.4;u.al.rotation.set(-1.8,0,.4);u.ar.rotation.set(-1.8,0,-.4);H.ex(pig,'wow','o');}else{const w=Math.sin(t*9)*.2;u.al.rotation.z=-2.4+w;u.ar.rotation.z=2.4-w;H.ex(pig,'happy','grin');}}
      // 원숭이: 배에서 깃발 신호, 토끼: 걱정 → 박수, 호랑이 기사: 선장에게 맞섬
      H.stand(mk,2.6,-3.2,-.1,t);{const u=mk.userData;mk.position.y=.12;const w=Math.sin(t*(ph===3?8:3.4));u.al.rotation.set(0,0,-1.6-w*.6);u.ar.rotation.set(0,0,1.6-w*.6);H.ex(mk,ph===2?'wow':'sparkle',ph===2?'o':'grin');}
      if(t0<1.9){H.walk(ra,6.4-t0*1.3,2.6,-1.2,t+.6,1,.14);H.ex(ra,'happy','smile');}else{H.stand(ra,3.95,2.6,ph===3?-.25:-.7,t);const u=ra.userData;if(ph===2){u.al.rotation.set(-1.8,0,.4);u.ar.rotation.set(-1.8,0,-.4);H.ex(ra,'sad','frown');}else{const c=Math.sin(t*(ph===3?11:5))*.22;u.al.rotation.set(-1.35,0,.25+c);u.ar.rotation.set(-1.35,0,-.25-c);H.ex(ra,'sparkle','smile');}}
      ti.visible=t0>TV+.3;if(ti.visible){const k=es(cl((t0-TV-.3)/.7));if(k<1)H.walk(ti,-9+k*3.4,2.9,1.2,t,1.8,.2);else{H.stand(ti,-5.6,2.9,ph===3?.25:1,t);const u=ti.userData;if(ph===3){u.ar.rotation.set(-2.2,0,-.75);H.ex(ti,'brave','smile');}else{u.ar.rotation.set(-1.6,0,0);H.ex(ti,'brave','frown');}}}
      // 뒤죽 선장: 하늘에서 쿵 → 으스대기 → 뱃고동에 놀라 날아감
      walkAnim(vil,false,t);const vu=vil.userData;vil.visible=t0>TV-.35&&t0<TW+1.9;if(t0<TW){const f=cl((t0-TV+.35)/.47);vil.position.set(.5,(1-f*f)*11+(f>=1?Math.abs(Math.sin(t*6))*.25:0),.9);vil.rotation.set(0,Math.sin(t*2)*.25,0);vu.al.rotation.z=-2.2+Math.sin(t*9)*.2;vu.ar.rotation.z=2.2-Math.sin(t*9)*.2;}else{const q=t0-TW;vil.position.set(.5+q*7,q*12-q*q*7,.9-q*3);vil.rotation.z-=dt*9;}
      // 요정들
      po.visible=t0>1.9;if(po.visible){const k=es(cl((t0-1.9)/.6)),q=es(cl((t0-7)/.8));H.fly(po,-1.4+(1-k)*-6-q*1.2,3.9+(1-k)*3+q*.5,1.4-q*.4,.15,t);const u=po.userData,w=cl((t0-T10+.35)/.3)-cl((t0-T10-.5)/.4);u.ar.rotation.set(-1.4*w,0,.4+1.8*(1-w)*q);H.ex(po,t0>TV&&t0<TM?'wow':'sparkle',t0>TV&&t0<TM?'o':'grin');}
      ma.visible=t0>TM-.5;if(ma.visible){const k=es(cl((t0-TM+.5)/.55)),q=es(cl((t0-7)/.8));H.fly(ma,2.6+(1-k)*7-q*.1,4+(1-k)*3+q*.35,1-q*.2,-.25,t+1);const u=ma.userData,c=Math.sin(t*9)*.25;if(t0<TW){u.al.rotation.z=-1.9-c;u.ar.rotation.z=1.9+c;}H.ex(ma,'happy','smile');}
      de.visible=t0>7.1;if(de.visible){const k=es(cl((t0-7.1)/.8));H.fly(de,5.6+(1-k)*6,3.4,-.6,-.35,t+2);H.ex(de,'sparkle','grin');}}};})();
