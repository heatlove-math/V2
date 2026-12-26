/* 전자칠판 칸: 게임 안쪽(같은 범위)에서 시작·점수·끝을 바깥에 건넨다 */
(()=>{const m=/[?&]bd=([0-3])/.exec(location.search);if(!m)return;const I=+m[1];
  const go=h=>location.replace(location.pathname+location.search+h);let gid='',me_='';const el=s=>document.getElementById(gid+s);
  window.__bd={
    ready:()=>{try{return document.fonts.status==='loaded'&&!!VIEW&&!!STAGES.length;}catch(e){return false;}},
    start(id,D,music,pid){const s=STAGES.find(x=>x.id===id);gid=s.view||s.id;DB.teacher=true;DB.music=!!music;while(DB.list.length<=I)newProfile();
      const P=pid&&DB.list.find(x=>x.id===pid)||DB.list[I];me_=P.id;PENDING={stage:s,players:[{p:P,idx:I,score:0}],D,cpu:0};if(VIEW===gid){const p=PENDING;PENDING=null;GAMES[gid].show(p);}else go('#'+gid);},
    /* 지금 점수와 끝났는지 */
    state(){const o=el('Ov'),c=el('Chips');return {score:+((/(-?\d+)\s*$/.exec(c?c.textContent.trim():'')||[])[1]||0),done:!!(o&&!o.hidden),ok:VIEW===gid,face:c&&c.querySelector('img')?c.querySelector('img').src:''};},
    /* 이 칸 친구가 받은 별과 기록: 바깥 화면이 한 번에 모아 저장한다 */
    prog(){return {key:'supeng-prog-'+UNIT_KEY,id:me_,p:JSON.parse(JSON.stringify(packDB().list.find(x=>x.id===me_)||null)),r:PR[me_]||null};},
    stop(){go('#dash');}
  };
})();
/* 게임 준비 창: 넓은 화면에서 2명 이상이면 '다 같이 동시에'를 기본으로 (차례 게임만) */
(()=>{if(UNIT_KEY==='4-1-1'||/[?&]bd=/.test(location.search))return;let on=1;const wide=()=>innerWidth>=900&&innerHeight>=480||Math.min(innerWidth,innerHeight)>=600;
  const b=document.createElement('div');b.id='twoBox';b.hidden=true;b.innerHTML='<div class="lbl">어떻게 할까요?</div><div class="seg" id="segT" style="grid-template-columns:repeat(2,minmax(0,1fr))"><button type="button" data-t="1">다 같이 동시에<small>화면을 나눠 저마다 풀어요</small></button><button type="button" data-t="0">번갈아 하기<small>한 명씩 차례대로 해요</small></button></div>';$('slots').after(b);
  const cs=document.createElement('style');cs.textContent='@media(min-width:900px) and (min-height:480px){#setup .mcard{width:min(880px,94vw);max-width:none}#setup .slots{grid-template-columns:repeat(4,minmax(0,1fr))}}';document.head.appendChild(cs);
  const lb=[...document.querySelectorAll('#setup .lbl small')].find(x=>/번갈아/.test(x.textContent));if(lb)lb.textContent='(1~4명)';
  const n=()=>{const x=document.querySelector('#segN [aria-pressed=true]');return x?+x.dataset.n:1;},can=()=>{const s=Setup.stage;return !!s&&s.type==='game'&&n()>1&&wide();};
  function sync(){const c=can();b.hidden=!c;b.querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.t===on)));const p=$('slots').querySelector('p');if(p)p.textContent=c?(on?'모두 한꺼번에 시작해요. 자기 색 칸을 눌러요.':'한 화면에서 번갈아 해요. 자기 차례가 되면 조작해요.'):'번갈아 해요. 전자칠판이나 태블릿처럼 넓은 화면에서는 다 같이 동시에 할 수 있어요.';}
  b.addEventListener('click',e=>{const x=e.target.closest('[data-t]');if(x){on=+x.dataset.t;sync();}});new MutationObserver(sync).observe($('slots'),{childList:true});new MutationObserver(sync).observe($('setup'),{attributes:true,attributeFilter:['hidden']});addEventListener('resize',sync);
  window.__two={go(o){if(!on||!can())return false;Music.stop&&Music.stop();location.href='../board/?u='+UNIT_KEY+'&id='+o.stage.id+'&n='+o.n+'&d='+o.D+'&p='+o.slots.map(encodeURIComponent).join(',')+(/[?&]t=/.test(location.search)?'&t=1':'');return true;}};
})();
