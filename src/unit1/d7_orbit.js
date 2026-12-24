/* ================= 시점 조절: 손가락(두 손가락 끌기·벌리기)·마우스(오른쪽 끌기·휠)로 돌리고 기울이고 확대 =================
   one:'orbit' 은 한 손가락/왼쪽 끌기로도 돌리기(옆)·기울이기(위아래), 없으면 두 손가락·오른쪽 버튼만. pan 이면 두 손가락·오른쪽 끌기는 화면 옮기기 */
const Orbit=(()=>{const CF={mcv:{one:'orbit',pan:1,yaw:9,zoom:[.5,1.8],el:[7,84]},lc:{one:'tilt',yaw:0,zoom:[.6,1.5],el:[4,62]},bcv:{one:'orbit',yaw:1.1,zoom:[.6,1.5],el:[8,70]},tcv:{one:'orbit',yaw:1.2,zoom:[.6,1.6],el:[-8,70]},bossCv:{one:'orbit',yaw:.75,zoom:[.6,1.5],el:[4,55]},clockCv:{one:'orbit',yaw:1.5,zoom:[.55,1.7],el:[2,82]},cannonCv:{yaw:.5,zoom:[.65,1.4],el:[2,45]},magicCv:{yaw:.7,zoom:[.6,1.4],el:[25,88]},railCv:{yaw:.7,zoom:[.6,1.5],el:[14,80]},glideCv:{yaw:.35,zoom:[.7,1.5],el:[2,50],pz:0},fcv:{yaw:.45,zoom:[.65,1.4],el:[12,75]},bellcv:{yaw:.7,zoom:[.6,1.4],el:[12,75]}};
  const S={},pts=new Map();let act=null,btn,sv=[],tmp;
  const get=id=>S[id]||(S[id]={id,c:CF[id],yaw:0,pit:0,zoom:1,ty:0,tp:0,tz:1});
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function lim(o){o.ty=o.c.yaw>8?o.ty:clamp(o.ty,-o.c.yaw,o.c.yaw);o.tz=clamp(o.tz,...o.c.zoom);if(o.el0!=null){const a=o.c.el[0]*Math.PI/180,b=o.c.el[1]*Math.PI/180;o.tp=clamp(o.tp,Math.min(0,a-o.el0),Math.max(0,b-o.el0));}ui();}
  const cur=()=>{const c=[...document.querySelectorAll('canvas')].find(c=>CF[c.id]&&c.offsetParent!==null&&c.clientWidth);return c&&S[c.id];};
  function ui(){if(!btn){btn=document.createElement('button');btn.id='orbReset';btn.type='button';btn.innerHTML='↺ 시점 처음대로';btn.onclick=()=>{const o=cur();if(o){o.ty=o.yaw=Math.atan2(Math.sin(o.yaw),Math.cos(o.yaw));o.ty=o.tp=0;o.tz=1;ui();}};document.body.appendChild(btn);}
    const o=cur();btn.hidden=!o||Math.abs(o.ty)+Math.abs(o.tp)+Math.abs(o.tz-1)<.02;}
  /* 그리기 직전: 게임이 정한 카메라를 중심점 둘레로 옮긴다. 다시 되돌려 놓으므로 게임 계산에는 영향이 없다 */
  function begin(T,cv,sc,cam){const c=CF[cv.id];if(!c)return null;const o=get(cv.id),now=performance.now(),k=1-Math.exp(-Math.min(.1,(now-(o.t||now))/1000)*14);o.t=now;o.yaw+=(o.ty-o.yaw)*k;o.pit+=(o.tp-o.pit)*k;o.zoom+=(o.tz-o.zoom)*k;
    tmp=tmp||{d:new T.Vector3(),p:new T.Vector3(),v:new T.Vector3(),q:new T.Quaternion(),R:new T.Vector3(),U:new T.Vector3(0,1,0),P:new T.Vector3(),Q:new T.Quaternion()};const {d,p,v}=tmp;cam.getWorldDirection(d);const P=cam.position;let L;
    if(sc.userData.followY)L=Math.hypot(P.x,P.z)/Math.max(.2,Math.hypot(d.x,d.z));else if(c.pz!=null)L=(P.z-c.pz)/Math.max(.1,-d.z);else{L=d.y<-.02?(P.y-.8)/-d.y:99;L=Math.min(L,Math.max(5,Math.abs(P.z)*1.15+2));}p.copy(P).addScaledVector(d,L);if(sc.userData.pivot)p.copy(sc.userData.pivot);v.copy(P).sub(p);o.el0=Math.asin(clamp(-d.y,-1,1));
    if(Math.abs(o.yaw)+Math.abs(o.pit)+Math.abs(o.zoom-1)<.001)return null;tmp.P.copy(P);tmp.Q.copy(cam.quaternion);/* 중심점을 화면의 제자리에 둔 채 통째로 돌린다 */
    tmp.R.set(1,0,0).applyQuaternion(cam.quaternion);tmp.q.setFromAxisAngle(tmp.R,-o.pit);v.applyQuaternion(tmp.q);cam.quaternion.premultiply(tmp.q);tmp.q.setFromAxisAngle(tmp.U,o.yaw);v.applyQuaternion(tmp.q);cam.quaternion.premultiply(tmp.q);cam.position.copy(p).addScaledVector(v,1/o.zoom);cam.updateMatrixWorld(true);
    return ()=>{cam.position.copy(tmp.P);cam.quaternion.copy(tmp.Q);/* matrixWorld 는 그대로 두어 누르기 판정이 보이는 화면과 맞는다 */};}
  const cvOf=e=>e.target&&e.target.tagName==='CANVAS'&&CF[e.target.id]?e.target:null;
  const mid=()=>{const a=[...pts.values()];return {x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),a:Math.atan2(a[0].y-a[1].y,a[0].x-a[1].x)};};
  addEventListener('pointerdown',e=>{const cv=cvOf(e);if(!cv)return;const o=get(cv.id);if(e.pointerType==='mouse'){if(e.button===2||e.button===1||(e.button===0&&e.shiftKey)){e.stopPropagation();e.preventDefault();act={o,m:1,x:e.clientX,y:e.clientY,id:e.pointerId};try{cv.setPointerCapture(e.pointerId);}catch(_){}}else if(o.c.one)act={o,one:1,x:e.clientX,y:e.clientY,id:e.pointerId,ax:0};return;}
    if(pts.size&&pts.cv!==cv)pts.clear();pts.cv=cv;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){e.stopPropagation();/* 첫 손가락이 하던 게임 조작은 취소 */const first=[...pts.keys()][0];cv.dispatchEvent(new PointerEvent('pointercancel',{pointerId:first,bubbles:false}));act={o,two:1,...mid()};}else if(pts.size===1&&o.c.one)act={o,one:1,x:e.clientX,y:e.clientY,id:e.pointerId,ax:0};else if(pts.size>2)e.stopPropagation();},true);
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!act)return;const o=act.o;
    if(act.two){if(pts.size<2)return;e.stopPropagation();const m=mid();let da=m.a-act.a;da=Math.atan2(Math.sin(da),Math.cos(da));if(o.c.pan&&o.pan){o.pan(m.x-act.x,m.y-act.y);o.ty+=da;}else{o.ty+=-(m.x-act.x)*.007+da;o.tp+=(m.y-act.y)*.006;}if(act.d>20)o.tz*=m.d/act.d;Object.assign(act,m);lim(o);return;}
    if(act.id!==e.pointerId)return;const dx=e.clientX-act.x,dy=e.clientY-act.y;if(act.m){e.stopPropagation();if(o.c.pan&&o.pan&&!e.shiftKey)o.pan(dx,dy);else{o.ty-=dx*.007;o.tp+=dy*.006;}act.x=e.clientX;act.y=e.clientY;lim(o);return;}
    if(!act.ax){if(Math.hypot(dx,dy)<9)return;act.ax=Math.abs(dx)>Math.abs(dy)?1:2;act.x=e.clientX;act.y=e.clientY;return;}
    if(o.c.one==='orbit'||(o.c.one==='map'&&act.ax===1))o.ty-=dx*.007;if(o.c.one==='orbit'||(o.c.one==='tilt'&&act.ax===2))o.tp+=dy*.006;act.x=e.clientX;act.y=e.clientY;lim(o);},true);
  const up=e=>{const two=act&&act.two;pts.delete(e.pointerId);if(two){e.stopPropagation();if(!pts.size)act=null;}else if(act&&act.id===e.pointerId){if(act.m)e.stopPropagation();act=null;}};
  addEventListener('pointerup',up,true);addEventListener('pointercancel',e=>{if(e.isTrusted)up(e);},true);
  addEventListener('contextmenu',e=>{if(cvOf(e))e.preventDefault();},true);
  addEventListener('wheel',e=>{const cv=cvOf(e);if(!cv)return;e.preventDefault();const o=get(cv.id);if(e.shiftKey)o.ty+=(e.deltaY||e.deltaX)*.002;else o.tz*=Math.exp(-clamp(e.deltaY,-120,120)*.0012);lim(o);},{capture:true,passive:false});
  addEventListener('hashchange',()=>{act=null;pts.clear();Object.values(S).forEach(o=>{if(o.id!=='mcv'){o.ty=o.yaw=o.tp=o.pit=0;o.tz=o.zoom=1;}});setTimeout(ui,120);});
  const side=()=>act&&act.one&&act.ax===1&&act.o.c.one==='map';
  /* 끌어서 달리는 게임은 시점을 고정한다 (이동과 시점 돌리기가 겹치지 않게) */
  const fix=id=>{delete CF[id];delete S[id];};
  return {begin,side,fix,add:(id,c)=>{CF[id]=c;delete S[id];},state:get,yaw:id=>S[id]?S[id].yaw:0};})();
