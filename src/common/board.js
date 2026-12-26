/* ================= 전자칠판 함께하기: 칸 하나 (?bd=0~3) =================
   큰 화면을 2~4칸으로 나눠 같은 게임을 저마다 동시에 한다. 바깥 화면(board/)이 window.__bd 로 시작·점수·끝을 다룬다. 기록은 남기지 않는다 */
(()=>{const m=/[?&]bd=([0-3])/.exec(location.search);if(!m)return;const I=+m[1];
  try{Storage.prototype.setItem=function(){};}catch(e){}
  document.documentElement.classList.add('bd');
  const st=document.createElement('style');st.textContent='html.bd,html.bd body{overscroll-behavior:none;touch-action:none;user-select:none;-webkit-user-select:none}html.bd canvas,html.bd button{touch-action:none}html.bd #adminBar,html.bd [data-exit],html.bd .ov .row,html.bd .campanel,html.bd [id$="Mus"],html.bd .tohub{display:none!important}';document.head.appendChild(st);if(/[?&]bn=1/.test(location.search))st.textContent+='html.bd .gainl{display:none!important}';
  /* 여러 명이 함께 누르면 브라우저가 click 을 만들지 않으므로, 손가락마다 직접 click 을 만든다 */
  const F=new Map();let mine=0,last=0;
  addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;F.set(e.pointerId,{t:e.target,x:e.clientX,y:e.clientY});},true);
  addEventListener('pointercancel',e=>F.delete(e.pointerId),true);
  addEventListener('pointerup',e=>{const f=F.get(e.pointerId);if(!f)return;F.delete(e.pointerId);if(Math.hypot(e.clientX-f.x,e.clientY-f.y)>26)return;last=performance.now();setTimeout(()=>{if(!f.t.isConnected)return;mine=1;try{f.t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window,clientX:e.clientX,clientY:e.clientY}));}finally{mine=0;}},0);},true);
  addEventListener('click',e=>{if(!mine&&e.isTrusted&&performance.now()-last<700){e.stopImmediatePropagation();e.preventDefault();}},true);
  addEventListener('contextmenu',e=>e.preventDefault());
})();
