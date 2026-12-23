/* ================= 화면 전환 ================= */
let VIEW='';
const VIEWS=['title','dash','lobby','adv','intro','man','tool','daily','tower','fish','bell','dungeon','snake','boss','endless'],GAMES={fish:Fish,bell:Bell,dungeon:Dungeon,snake:Snake,boss:Boss};
function route(){let v=location.hash.slice(1);if(!v&&!VIEW)v='title';if(!VIEWS.includes(v))v='lobby';
  if(GAMES[v]&&!PENDING){const st=STAGES.find(s=>s.id===v);location.hash='adv';Setup.open(st);return;}
  const prev=VIEW;VIEW=v;if(prev&&prev!==v){document.querySelectorAll('.vwipe').forEach(x=>x.remove());const w=document.createElement('div');w.className='vwipe';document.body.appendChild(w);setTimeout(()=>w.remove(),560);}if(prev==='lobby'&&v!=='lobby')Lobby.hide();if(prev==='adv'&&v!=='adv')MapV.hide();pengSync();if(GAMES[prev]&&prev!==v)GAMES[prev].hide();if(prev==='tower'&&v!=='tower')Tower.hide();
  VIEWS.forEach(x=>{if(x!=='endless')$(x).hidden=x!==(v==='endless'?'daily':v);});if(GAMES[v])$('setup').hidden=true;wallet();
  if(prev==='title'&&v!=='title')Title.hide();
  if(v==='title')Title.show();else if(v==='dash')Dash.show();else if(v==='lobby')Lobby.show();else if(v==='adv')drawAdv();else if(v==='intro'){li=0;drawLine();}else if(v==='tool')Tool.draw();else if(v==='tower')Tower.show();else if(v==='man')Man.draw();else if(v==='daily'){$('dTitle').textContent='오늘의 도전';Daily.start();}else if(v==='endless'){$('dTitle').textContent='무한 도전';Daily.endless();}
  else{const p=PENDING;PENDING=null;GAMES[v].show(p);}
  const sv=$(v==='endless'?'daily':v);if(sv.scrollTop)sv.scrollTop=0;Admin.sync();if(['title','dash','lobby','adv','intro','man','tool','daily'].includes(v))Music.play('lobby');}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){location.hash=g.dataset.go;return;}const x=e.target.closest('[data-exit]');if(x)location.hash='adv';});
function boot(d){if(d&&d.tool)Tool.restore(d.tool);route();}
window.claude?.hot?.snapshot?.(()=>({tool:Tool.snapshot()}));
/* 글꼴이 준비된 뒤에 시작: 3D 이름표와 숫자가 처음부터 바른 글꼴로 그려진다 */
const fontsOK=document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('40px Jua','1'),document.fonts.load('40px Jua','가')]),new Promise(r=>setTimeout(r,1800))]).catch(()=>{}):Promise.resolve();
fontsOK.then(()=>window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{}));
}
</script>
</body>
</html>
