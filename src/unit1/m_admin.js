
/* ================= 관리자(테스트) 모드 ================= */
const ADMIN_PIN='4111';
const Admin=(()=>{const bar=document.createElement('div');bar.id='adminBar';bar.hidden=true;document.body.appendChild(bar);let mini=true;
  function sync(){const v=typeof VIEW==='string'?VIEW:'';if(!DB.teacher||['fish','bell','dungeon','snake','boss','intro','tower','title','dash'].includes(v)){bar.hidden=true;return;}bar.hidden=false;
    bar.className=(v==='man'||v==='tool')?'low':'high';
    if(v==='man'||v==='tool'){bar.innerHTML=`<span class="tag">관리자</span><button data-ad="${v==='man'?'skip':'tskip'}">미션 통과 ▶</button>`;return;}
    if(mini){bar.innerHTML='<button data-ad="max" class="tag">관리자 ▾</button>';return;}
    let h='<span class="tag">관리자</span>';
    if(v==='adv'||v==='lobby')h+='<button data-ad="stars">모든 단계 별 3개</button><button data-ad="gems">별·보석 +100</button><button data-ad="clear">단계 기록 지우기</button>';
    h+='<button data-ad="min" aria-label="접기">접기 ▴</button>';bar.innerHTML=h;}
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-ad]');if(!b)return;const a=b.dataset.ad,p=me();
    if(a==='min'){mini=true;sync();return;}if(a==='max'){mini=false;sync();return;}
    if(a==='skip')Man.skip();else if(a==='tskip')Tool.skip();
    else if(a==='stars'){PR[p.id]=PR[p.id]||{};STAGES.forEach(s=>PR[p.id][s.id]=3);save();toastAll('모든 단계 별 3개');if(VIEW==='adv')drawAdv();}
    else if(a==='gems'){p.stars+=100;p.gems+=100;save();wallet();toastAll('별·보석 +100');}
    else if(a==='clear'){delete PR[p.id];DB.mapAt=0;save();toastAll('단계 기록을 지웠어요');if(VIEW==='adv')drawAdv();}});
  return {sync};})();

if(/[?&]t=/.test(location.search))window.__rq=D=>typeof randQ==='function'?randQ(D):null;
