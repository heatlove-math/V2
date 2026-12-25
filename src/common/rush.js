/* 답을 먼저 찾은 아이를 위한 「빨리!」 단추. 문제 앞에서 느려질 때만 나온다.
   한 번 누르면 그 문제를 지날 때까지 빨라지고, 다시 누르면 천천히 돌아간다. (글쇠: F, Shift)
   쓰는 법: const rs=Rush('게임 id'[, 글자]); 매 프레임 if(rs.show(느린 구간인가)) 빠르게 */
window.Rush=function(id,label){
  const b=document.createElement('button');b.type='button';b.className='rushb';b.hidden=true;b.setAttribute('aria-pressed','false');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 5.200v13.600L12 12zM12 5.200v13.600L20.500 12z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><span>'+(label||'빨리!')+'</span>';
  let on=false,vis=false;const set=v=>{if(on===v)return;on=v;b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);};
  const tap=()=>{if(!vis)return;set(!on);try{if(on){beep(520,.07,'triangle',.06);setTimeout(()=>beep(780,.09,'triangle',.06),70);}else beep(360,.06,'triangle',.05);}catch(e){}};
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();tap();});
  addEventListener('keydown',e=>{if(vis&&!e.repeat&&(e.code==='KeyF'||e.key==='Shift')){try{if(VIEW!==id)return;}catch(q){}tap();}});
  document.getElementById(id).appendChild(b);
  return {el:b,tap,get on(){return on;},show(v){v=!!v;if(v!==vis){vis=v;b.hidden=!v;if(!v)set(false);}return on;}};
};
document.head.insertAdjacentHTML('beforeend','<style>.rushb{position:absolute;right:calc(var(--sar,0px) + 14px);bottom:calc(var(--sab,0px) + 128px);z-index:6;min-width:92px;height:60px;padding:0 14px;border:0;border-radius:30px;display:flex;align-items:center;justify-content:center;gap:5px;font:400 21px/1 Jua,sans-serif;color:#fff;background:linear-gradient(#6fd0ff,#2f7fe8);box-shadow:inset 0 2px 0 #d0f0ff,0 5px 0 #1a4fa8,0 10px 20px #0b0f3355;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;animation:rushin .22s ease-out}.rushb[hidden]{display:none}#kite .rushb{bottom:calc(var(--sab,0px) + 18px)}#kite .tgtoast,#kite .tgtoast.on{bottom:calc(var(--sab,0px) + 92px)!important}@media(orientation:landscape){#runner .tgask{left:auto!important;right:calc(var(--sar,0px) + 14px)!important;transform:scale(.8)!important;transform-origin:100% 0}}#fall .rushb{right:auto;left:calc(var(--sal,0px) + 14px);bottom:calc(var(--sab,0px) + 26px)}.rushb svg{width:25px;height:25px}.rushb.on{background:linear-gradient(#ffb04a,#f0601f);box-shadow:inset 0 2px 0 #ffe6b8,0 2px 0 #a83a0c,0 6px 14px #0b0f3355;transform:translateY(3px)}.rushb:focus-visible{outline:3px solid #fff}@keyframes rushin{from{transform:scale(.6);opacity:0}}@media(prefers-reduced-motion:reduce){.rushb{animation:none}}</style>');
