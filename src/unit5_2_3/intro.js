/* ================= 5학년 2학기 3단원 오프닝: 가면 무도회 → 괴도가 가면 반쪽을 훔침 → 탐정단 → 대칭축을 따라 반쪽이 되살아남 ================= */
Gfx.ENV.title5=Object.assign({},PALACE,{fog:[0x4a2260,40,110]});
const INTRO=(()=>{let A={},E={},half=[],ln,ch=[],dn=[];const cl=x=>Math.max(0,Math.min(1,x)),es=k=>k*k*(3-2*k),mix=(a,b,k)=>a+(b-a)*k,TC=2.1,TD=3.8,TS=5.2,TO=7;
  const run=(m,x,z,ry,n,dt,t,keep)=>{const [y]=Act5.play(m,n,dt,t,keep);m.position.set(x,y,z);m.rotation.set(0,ry,0);};
  return {LG:8.3,env:'title5',ground:[0x6a3a88,0x3a1a56],cap:[[.3,1.9,'반짝이는 가면 무도회의 밤'],[2.1,3.6,'괴도 그믐이 가면 반쪽을 훔쳤다!'],[3.9,5.1,'출동! 십이지 탐정단!'],[5.2,6.9,'접으면 딱 겹치는 나머지 반쪽은?'],[7,8.2,'가면이 완성됐다!']],
    stage({gr,rk}){gr.visible=rk.visible=false;},
    cam:(d,pt)=>[[0,[-6,3.4,pt?22:13],[0,6,-4]],[1.9,[2,4.6,pt?29:17],[0,5.6,-4]],[3,[0,4.6,pt?28:15.4],[0,4.8,-3]],[4.2,[0,4.9,pt?28:16.4],[0,4.6,-3]],[5.6,[0,4.6,pt?27:15],[0,4.8,-3]],[7.2,[0,5.2,pt?d*1.0:17],[0,5,-3]]],
    shake:t=>t>TC+.2&&t<TC+.8?.12:t>TO&&t<TO+.5?.12:0,
    build(X){const {T,v,sc,st,toon,rb,H}=X,K={T,v,scene:sc};Case.floor(K,70,44,4,'#8a5a9a','#7c4e8e');Ball.hall(K,st,50,16,-8.5);[-12,-7.6,7.6,12].forEach(x=>Ball.pillar(K,st,x,-6,13));Ball.curtain(K,st,-10,-7.4,4,11,0xc23b5a);Ball.curtain(K,st,10,-7.4,4,11,0xc23b5a);ch=[[-5.4,11.5],[5.4,11.5]].map(([x,y])=>Ball.chand(K,sc,x,y,-3,1.1));
      const P=[[0,-1.5],[.8,-1.7],[2.2,-.9],[3.7,.3],[4.3,2.4],[2.6,1.9],[1.2,1.2],[0,1.7]];half=[-1,1].map(s=>{const g=new T.Group(),Q=P.map(([x,y])=>[x*s,y]),m=Ball.plate(K,s>0?Q:Q.slice().reverse(),1,.4,s>0?0xff8fb8:0xffc46a);g.add(m);v.se(1.15,.76,.2,toon(0x1b1430),s*1.8,.2,.32,g,false,2.2).rotation.z=s*.2;v.props.ball(.24,v.emi(0x5fe0ff,0x5fe0ff,.6),s*3.4,1.4,.34,g,false);[0,1,2].forEach(i=>v.props.ball(.12,toon(0xffffff),s*(.7+i*.6),-1.1+i*.22,.3,g,false));g.position.set(0,6.2,-4);sc.add(g);return g;});ln=rb(.12,6.4,.12,.04,new T.MeshBasicMaterial({color:0xff3f7a}),0,6.2,-3.3,sc,false);
      dn=[0,1,2,3,4,5].map(i=>{const d=Ball.dancer(K,i);d.scale.setScalar(1.25);sc.add(d);return d;});
      A={gr:H.who('grim',{},1.1),to:H.who('tori',{},1.12),ho:H.who('hoya',{},1.12),ma:H.who('mau',{},1.12),bo:v.bot()};A.gr.userData.sp5=14;A.bo.scale.setScalar(.95);sc.add(A.bo);const l=Hero5.prop('lens',A.to.userData.J.wR);l.position.set(0,-.08,.1);l.rotation.set(1.2,0,0);},
    reset(){E={};},
    count:t=>t<TC?'무도회의 밤!':t<TD?'반쪽이 사라졌다!':t<TS?'출동!':t<TO?'나머지 반쪽은?':t<TO+1?'완성!':'',
    update(X,t0,dt,t){const {fx}=X;const once=(k,f,lim=9)=>{if(!E[k]){E[k]=1;if(t0<lim)f();}};const w=t0>TO,g=A.gr;ch.forEach((c,i)=>{c.rotation.y=t*.3;c.rotation.z=Math.sin(t+i)*.03;});dn.forEach((d,i)=>{const s=i<3?-1:1,k=i%3,go=es(cl((t0-TC)/.8)),a=t*1.8+k*2.1;d.position.set(s*(4.6+k*1.7+go*9)+Math.cos(a)*.4,Math.abs(Math.sin(a*1.5))*.16,-1.6+k*.9+Math.sin(a)*.4);d.rotation.y=a;d.visible=go<.98;});
      const gone=es(cl((t0-TC-.2)/.5)),bk=w?es(cl((t0-TO)/.7)):0;half[0].position.y=6.2+Math.sin(t*1.5)*.1;half[1].position.set(gone*(1-bk)*12,half[0].position.y+gone*(1-bk)*5,-4);half[1].rotation.set(0,(1-bk)*gone*4+(w?(1-bk)*Math.PI:0),gone*(1-bk)*2);half[1].visible=gone<.98||w;ln.visible=t0>TS&&t0<TO+1.2;ln.scale.y=es(cl((t0-TS)/.5))||.01;
      if(t0>TC+.2)once('s',()=>{beep(300,.6,'sawtooth',.06);fx.burst(2,6.4,-3,[0xffffff,0xd8c8ff,0xff8fb8],50,10);},3.6);if(t0>TS+.1)once('l',()=>chord([523,784],.16,'triangle',.07,60),TO);if(w)once('o',()=>{chord([523,659,784,1047],.2,'triangle',.09,80);fx.burst(0,6.6,-3,[0xffd23f,0xff9fcf,0x8fe3ff,0xb9f28c],90,12);},8.4);
      if(t0<TC-.5){g.visible=t0>1;run(g,0,-4.4,0,'trick',dt,t);g.position.y=17-es(cl((t0-1)/.6))*9;}else if(t0<TD-.3){g.visible=true;const k=es(cl((t0-TC+.5)/.5));run(g,mix(0,2,k),mix(-4.4,-.6,k),0,t0<TC+.3?'leap':'trick',dt,t);g.position.y+=mix(8,0,k*k);}else if(t0<TS+.3){const k=es(cl((t0-TD+.3)/.6));run(g,2+3.8*k,-.6,k<1?1.3:-.5,k<1?'run':'trick',dt,t);}else if(t0<TO+.3)run(g,5.8,-.6,-.5,t0>TS+1.2?'shock':'trick',dt,t);else{const q=cl((t0-TO-.3)/1.5);run(g,5.8+q*10,-.6+q*2,1.35,'run',dt,t);}if(t0>TO+1.9)g.visible=false;
      const e=(s,l=.75)=>es(cl((t0-s)/l)),ww=t0>TO+.1;
      {const k=e(TD);run(A.to,-10+9.8*k,3.4,k<1?1.5:0,k<1?'run':ww?(t0<TO+2?'jump':'lens'):t0<TS?'point':'lens',dt,t);if(!ww&&k>=1&&t0>=TS)A.to.rotation.y=2.6;}
      {const k=e(TD+.3);run(A.ho,11-7.6*k,2.8,k<1?-1.5:ww?-.15:-.5,k<1?'run':ww?'cheer':t0<TS?'guard':'ponder',dt,t);}
      {const k=e(TD+.15,.9);run(A.ma,-12+8.5*k,2.6,k<1?1.5:ww?.15:.5,k<1?'walk':ww?'dance':'hack',dt,t);}
      {const k=e(TD+.5,.8);bot5(A.bo,dt,t,{up:ww,y:ww?Math.abs(Math.sin(t*6))*.3:0});A.bo.position.set(1.95,(1-k)*9-.4,3.8);A.bo.rotation.y=(1-k)*8-.2;A.bo.visible=k>0;}
      if(t0>TD+.1)once('d',()=>chord([392,523,659,784],.12,'square',.05,80),5.2);}};})();
