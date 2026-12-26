/* 전자칠판 칸: 게임 안쪽(같은 범위)에서 시작·점수·끝을 바깥에 건넨다 */
(()=>{const m=/[?&]bd=([0-3])/.exec(location.search);if(!m)return;const I=+m[1];
  const go=h=>location.replace(location.pathname+location.search+h);let gid='';const el=s=>document.getElementById(gid+s);
  window.__bd={
    ready:()=>{try{return document.fonts.status==='loaded'&&!!VIEW&&!!STAGES.length;}catch(e){return false;}},
    start(id,D,music){const s=STAGES.find(x=>x.id===id);gid=s.view||s.id;DB.teacher=true;DB.music=!!music;while(DB.list.length<=I)newProfile();
      const P=DB.list[I];PENDING={stage:s,players:[{p:P,idx:I,score:0}],D,cpu:0};if(VIEW===gid){const p=PENDING;PENDING=null;GAMES[gid].show(p);}else go('#'+gid);},
    /* 지금 점수와 끝났는지 */
    state(){const o=el('Ov'),c=el('Chips');return {score:+((/(-?\d+)\s*$/.exec(c?c.textContent.trim():'')||[])[1]||0),done:!!(o&&!o.hidden),ok:VIEW===gid,face:c&&c.querySelector('img')?c.querySelector('img').src:''};},
    stop(){go('#dash');}
  };
})();
