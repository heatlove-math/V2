/* ================= 개념 탐구 (평면도형의 이동 1~5차시) ================= */
const Man=(()=>{const W=8,H=6,Z=40,CC='#3fa8ff';
  const BT={u:['↑',''],d:['↓',''],l:['←',''],r:['→',''],lr:['좌우로<br>뒤집기','r'],ud:['상하로<br>뒤집기','r'],r90:['시계<br>90°','v'],r270:['반시계<br>90°','v'],r180:['180°','v']},DV={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
  const cellsAt=(c,p)=>c.map(q=>[q[0]+p[0],q[1]+p[1]]),same=(a,b)=>a.length===b.length&&a.every(q=>b.some(z=>z[0]===q[0]&&z[1]===q[1]));
  function board(m,S){let h='';for(let x=0;x<=W;x++)h+=`<path d="M${x*Z} 0V${H*Z}" stroke="#d8dcf6" stroke-width="1.6"/>`;for(let y=0;y<=H;y++)h+=`<path d="M0 ${y*Z}H${W*Z}" stroke="#d8dcf6" stroke-width="1.6"/>`;
    if(m.dot){const G=m.to;h+=`<circle cx="${G[0]*Z}" cy="${G[1]*Z}" r="15" fill="#ffd23f66" stroke="#f0a000" stroke-width="3" stroke-dasharray="5 4"/>`;(m.gem||[]).forEach(g=>{h+=`<circle cx="${g[0]*Z}" cy="${g[1]*Z}" r="${S.got&&S.got[g]?0:8}" fill="#7be0a0" stroke="#1b1d40" stroke-width="2"/>`;});if(S.tr)h+=`<path d="M${S.tr.map(p=>p[0]*Z+' '+p[1]*Z).join('L')}" fill="none" stroke="#ff5f7a88" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;return h+`<circle cx="${S.p[0]*Z}" cy="${S.p[1]*Z}" r="13" fill="#ff5f7a" stroke="#1b1d40" stroke-width="4"/>`;}
    (m.goal||[]).forEach(([x,y])=>h+=`<rect x="${x*Z+3}" y="${y*Z+3}" width="${Z-6}" height="${Z-6}" rx="5" fill="#ffd23f55" stroke="#f0a000" stroke-width="3" stroke-dasharray="6 4"/>`);
    if(m.ax)h+=m.ax[0]==='x'?`<path d="M${m.ax[1]*Z} -6V${H*Z+6}" stroke="#8f78e8" stroke-width="4" stroke-dasharray="10 7"/>`:`<path d="M-6 ${m.ax[1]*Z}H${W*Z+6}" stroke="#8f78e8" stroke-width="4" stroke-dasharray="10 7"/>`;
    const B=c=>c.map(([x,y])=>`<rect x="${x*Z}" y="${y*Z}" width="${Z}" height="${Z}" rx="5" fill="${CC}" stroke="#1b1d40" stroke-width="3.5"/>`).join(''),cs=cellsAt(S.c,S.p);if(m.ghost)h+=`<g opacity=".28">${B(cellsAt(m.c,m.at))}</g>`;return h+`<g id="pc" ${S.tf?`transform="${S.tf}"`:''}>${B(cs)}</g>`;}
  const KD={grid:{init(S,m){S.p=m.at.slice();S.c=m.c&&norm(m.c);if(S.c)S.ctr=[S.p[0]+(Math.max(...S.c.map(q=>q[0]))+1)/2,S.p[1]+(Math.max(...S.c.map(q=>q[1]))+1)/2];S.tr=[S.p.slice()];S.got={};},html:(m,S)=>`<svg id="mSvg" class="gsv" viewBox="-10 -10 ${W*Z+20} ${H*Z+20}">${board(m,S)}</svg><div class="gbt">${m.bt.map(b=>`<button class="${BT[b][1]}" data-b="${b}">${BT[b][0]}</button>`).join('')}</div>`,
    click(e,m,S,A){const b=e.target.closest('[data-b]');if(!b||S.ask)return;const k=b.dataset.b,up=()=>{const s=$('mSvg');if(s)s.innerHTML=board(m,S);};
      if(DV[k]){const [dx,dy]=DV[k],n=[S.p[0]+dx,S.p[1]+dy];if(m.dot?(n[0]<0||n[1]<0||n[0]>W||n[1]>H):cellsAt(S.c,n).some(q=>q[0]<0||q[1]<0||q[0]>=W||q[1]>=H)){beep(180,.08,'sawtooth',.04);return;}beep(420+dx*60-dy*60,.06,'triangle',.05);const o=S.p;A.tween(130,t=>{S.p=[o[0]+dx*t,o[1]+dy*t];up();},()=>{S.p=n;if(m.dot)S.tr.push(n.slice());(m.gem||[]).forEach(g=>{if(g[0]===n[0]&&g[1]===n[1])S.got[g]=1;});up();chk();});return;}
      const o=S.c,n=TF(o,k),w=Math.max(...o.map(q=>q[0]))+1,h=Math.max(...o.map(q=>q[1]))+1,w2=Math.max(...n.map(q=>q[0]))+1,h2=Math.max(...n.map(q=>q[1]))+1;let np=S.p.slice();const ax=m.ax&&(k==='lr'&&m.ax[0]==='x'?m.ax[1]:k==='ud'&&m.ax[0]==='y'?m.ax[1]:null);if(ax!=null){if(k==='lr')np=[2*ax-S.p[0]-w,S.p[1]];else np=[S.p[0],2*ax-S.p[1]-h];}else np=[Math.max(0,Math.min(W-w2,Math.round(S.ctr[0]-w2/2))),Math.max(0,Math.min(H-h2,Math.round(S.ctr[1]-h2/2)))];
      const cx=(ax!=null&&k==='lr'?ax:S.p[0]+w/2)*Z,cy=(ax!=null&&k==='ud'?ax:S.p[1]+h/2)*Z;beep(560,.1,'triangle',.06);A.tween(560,t=>{S.tf=k==='lr'?`translate(${cx} 0) scale(${1-2*t} 1) translate(${-cx} 0)`:k==='ud'?`translate(0 ${cy}) scale(1 ${1-2*t}) translate(0 ${-cy})`:`rotate(${({r90:90,r270:-90,r180:180})[k]*t} ${cx} ${cy})`;up();},()=>{S.tf='';S.c=n;S.p=np;up();chk();});
      function chk(){S.mv=(S.mv||0)+1;const ok=m.dot?S.p[0]===m.to[0]&&S.p[1]===m.to[1]&&(m.gem||[]).every(g=>S.got[g]):same(cellsAt(S.c,S.p),m.goal);if(!ok){if(m.dot&&S.p[0]===m.to[0]&&S.p[1]===m.to[1])A.fb('초록 점을 <b>모두</b> 지나서 와야 해요!');return;}if(m.q){chord([659,784],.1,'triangle',.06,60);A.ask();A.fb('딱 맞았어요!');A.react('happy');}else{A.fb('딱 맞았어요!');A.pass();}}}},
   word:{html:(m,S,U)=>U.card(`<span class="big180" id="wd" style="transform:rotate(${S.r?180:0}deg)">${m.w}</span>`)+(S.ask?'':`<div class="hopbtn"><button class="gbtn v" data-tw>180° 돌리기</button></div>`),click(e,m,S,A){if(e.target.closest('[data-tw]')&&!S.r){S.r=1;$('wd').style.transform='rotate(180deg)';beep(500,.3,'triangle',.06);setTimeout(()=>A.ask(),950);}}},
   pat:{init(S,m){S.L=[norm(m.c)];S.n=1;},html:(m,S,U)=>U.card(`<span class="strip">${Array.from({length:4},(_,i)=>S.L[i]?shapeSVG(S.L[i],'#ff7a9a'):`<b>${i===S.L.length?'?':''}</b>`).join('')}</span>`)+`<div class="gbt">${m.bt.map(b=>`<button class="${BT[b][1]}" data-b="${b}">${BT[b][0]}</button>`).join('')}</div>`,click(e,m,S,A){const b=e.target.closest('[data-b]');if(!b||S.L.length>3)return;if(b.dataset.b!==m.op){A.miss(m.hint);return;}S.L.push(TF(S.L[S.L.length-1],m.op));beep(500+S.L.length*90,.1,'triangle',.06);A.redraw();if(S.L.length>3)A.pass();}}};
  const F=SH.F,L=SH.L,P=SH.P,at=(c,p)=>norm(c).map(q=>[q[0]+p[0],q[1]+p[1]]);
  const LES={
   man:{title:'1차시 · 점의 이동',ms:[
    {k:'grid',g:'rat',dot:1,at:[1,4],to:[5,4],bt:['l','r'],txt:'빨간 점을 노란 동그라미로 옮겨요. <b>몇 칸</b>인지 세면서 눌러 봐요!',q:'점은 어떻게 움직였나요?',opts:['오른쪽으로 4칸','왼쪽으로 4칸','오른쪽으로 5칸'],ans:'오른쪽으로 4칸',hint:'처음 점에서 오른쪽으로 하나, 둘… 세어 봐요.',note:'점의 이동은 <b>방향</b>과 <b>몇 칸</b>으로 말해요.'},
    {k:'grid',g:'rat',dot:1,at:[6,5],to:[2,2],bt:['u','d','l','r'],txt:'이번엔 <b>왼쪽으로 4칸, 위쪽으로 3칸</b>! 그대로 움직여 봐요.',note:'왼쪽 먼저 가도, 위쪽 먼저 가도 <b>같은 곳</b>에 도착해요.'},
    {k:'grid',g:'rabbit',dot:1,at:[1,1],to:[6,4],gem:[[4,1],[4,4]],bt:['u','d','l','r'],txt:'초록 점을 <b>모두 지나서</b> 노란 동그라미로 가요.',note:'길이 달라도 도착한 곳은 처음에서 <b>오른쪽 5칸, 아래쪽 3칸</b>이에요.'},
    {k:'q',g:'monkey',gen:'dot',D:0,txt:'그림을 보고 답해요.'},
    {k:'q',g:'monkey',gen:'dot',D:1,txt:'마지막! 방향과 칸 수를 잘 봐요.'}]},
   man2:{title:'2차시 · 평면도형 밀기',ms:[
    {k:'grid',g:'rat',c:L,at:[1,1],goal:at(L,[5,1]),ghost:1,bt:['u','d','l','r'],txt:'도형을 밀어 노란 자리에 맞춰요.',q:'밀었더니 도형의 모양은?',opts:['그대로예요','뒤집혔어요','커졌어요'],ans:'그대로예요',hint:'처음 자리의 흐린 도형과 견주어 봐요.',note:'밀면 <b>위치만</b> 바뀌고, 모양과 크기는 <b>그대로</b>예요.'},
    {k:'grid',g:'rabbit',c:F,at:[4,3],goal:at(F,[1,0]),ghost:1,bt:['u','d','l','r'],txt:'왼쪽으로도, 위쪽으로도 밀어요.',note:'<b>왼쪽으로 3칸, 위쪽으로 3칸</b> 밀었어요!'},
    {k:'q',g:'rabbit',txt:'도형의 한 꼭짓점을 따라가 보면 쉬워요.',q:'도형을 <b>오른쪽으로 5칸</b> 밀었어요. 도형 안의 점은 몇 칸 움직였을까요?',opts:['3칸','5칸','움직이지 않아요'],ans:'5칸',hint:'도형이 통째로 움직이면 도형 위의 점도 같이 가요.',note:'도형의 <b>모든 점</b>이 똑같이 5칸 움직여요.'},
    {k:'q',g:'monkey',gen:'slide',D:0,txt:'밀었을 때의 모양을 찾아요.'},
    {k:'q',g:'monkey',gen:'slide',D:1,txt:'마지막! 속지 마세요.'}]},
   man3:{title:'3차시 · 평면도형 뒤집기',ms:[
    {k:'grid',g:'rat',c:L,at:[2,1],goal:at(TF(L,'lr'),[4,1]),ghost:1,ax:['x',4],bt:['lr'],txt:'보라색 선이 거울이에요. <b>오른쪽으로 뒤집어</b> 봐요!',q:'무엇이 바뀌었나요?',opts:['왼쪽과 오른쪽','위쪽과 아래쪽','아무것도 안 바뀜'],ans:'왼쪽과 오른쪽',hint:'도형의 발끝이 어느 쪽을 보고 있나요?',note:'오른쪽(왼쪽)으로 뒤집으면 <b>왼쪽과 오른쪽</b>이 서로 바뀌어요.'},
    {k:'grid',g:'rat',c:F,at:[2,0],goal:at(TF(F,'ud'),[2,3]),ghost:1,ax:['y',3],bt:['ud'],txt:'이번엔 <b>아래쪽으로 뒤집어</b> 봐요.',q:'무엇이 바뀌었나요?',opts:['왼쪽과 오른쪽','위쪽과 아래쪽','크기'],ans:'위쪽과 아래쪽',hint:'위에 있던 부분이 어디로 갔나요?',note:'위쪽(아래쪽)으로 뒤집으면 <b>위쪽과 아래쪽</b>이 서로 바뀌어요.'},
    {k:'grid',g:'rabbit',c:P,at:[3,1],goal:at(TF(P,'lr','ud'),[3,1]),ghost:1,bt:['lr','ud'],txt:'노란 자리에 맞으려면 <b>몇 번</b> 뒤집어야 할까요?',note:'좌우로 한 번, 상하로 한 번! 순서를 바꿔도 결과는 같아요.'},
    {k:'q',g:'monkey',txt:'같은 쪽으로 두 번 뒤집으면?',q:'도형을 <b>오른쪽으로 2번</b> 뒤집으면 어떻게 될까요?',opts:['처음과 같아요','왼쪽과 오른쪽이 바뀌어요','위아래가 바뀌어요'],ans:'처음과 같아요',hint:'한 번 뒤집은 것을 다시 뒤집으면?',note:'같은 쪽으로 <b>2번</b> 뒤집으면 <b>처음 모양</b>으로 돌아와요.'},
    {k:'q',g:'monkey',gen:'flip',D:1,txt:'마지막! 뒤집은 모양을 찾아요.'}]},
   man4:{title:'4차시 · 평면도형 돌리기',ms:[
    {k:'grid',g:'monkey',c:L,at:[3,1],goal:at(TF(L,'r90'),[3,2]),ghost:1,bt:['r90','r270'],txt:'<b>시계 방향으로 90°</b> 돌려 노란 자리에 맞춰요.',q:'위쪽에 있던 부분은 어디로 갔나요?',opts:['오른쪽','왼쪽','아래쪽'],ans:'오른쪽',hint:'시계 바늘은 12시 다음에 3시로 가요.',note:'시계 방향으로 90° 돌리면 <b>위쪽 → 오른쪽</b>, 오른쪽 → 아래쪽으로 가요.'},
    {k:'grid',g:'monkey',c:F,at:[3,1],goal:at(TF(F,'r180'),[3,1]),ghost:1,bt:['r90','r270','r180'],txt:'위아래가 거꾸로! 몇 도 돌려야 할까요?',note:'<b>180°</b>는 90°를 두 번 돌린 것과 같아요. 어느 방향으로 돌려도 같답니다.'},
    {k:'word',g:'rabbit',w:'곰',txt:'글자를 <b>180°</b> 돌리면 무슨 글자가 될까요? 눌러서 확인해요!',q:'어떤 글자가 되었나요?',opts:['문','몸','굼'],ans:'문',hint:'돌아간 글자를 천천히 읽어 봐요.',note:'<b>곰</b>을 180° 돌리면 <b>문</b>! 돌리기는 재미있는 글자 놀이도 돼요.'},
    {k:'q',g:'rat',txt:'같은 결과를 찾아봐요.',q:'<b>시계 방향으로 270°</b> 돌린 것과 같은 것은?',opts:['시계 반대 방향으로 90°','시계 방향으로 90°','시계 반대 방향으로 180°'],ans:'시계 반대 방향으로 90°',hint:'한 바퀴는 360°예요. 270°를 가고 남은 건?',note:'270° + 90° = 360°! 그래서 <b>반대 방향으로 90°</b>와 같아요.'},
    {k:'q',g:'rat',gen:'rot',D:1,txt:'마지막! 돌린 모양을 찾아요.'}]},
   man5:{title:'5차시 · 무늬 꾸미기',ms:[
    {k:'pat',g:'rabbit',c:L,op:'r90',bt:['r90','lr','r270'],hint:'위쪽이 오른쪽으로 가는 방향이에요. <b>시계 방향</b>!',txt:'모양을 <b>시계 방향으로 90°씩</b> 돌려 가며 무늬를 만들어요.',note:'같은 움직임을 <b>되풀이</b>하면 규칙적인 무늬가 돼요.'},
    {k:'pat',g:'rabbit',c:P,op:'lr',bt:['r90','lr','ud'],hint:'왼쪽과 오른쪽이 서로 바뀌게 해야 해요.',txt:'이번엔 <b>오른쪽으로 뒤집기</b>를 되풀이해요.',note:'뒤집기를 되풀이하면 <b>두 모양이 번갈아</b> 나와요.'},
    {k:'q',g:'monkey',gen:'pat',D:0,txt:'규칙을 찾아 다음 모양을 골라요.'},
    {k:'q',g:'monkey',gen:'how',D:1,txt:'어떻게 움직였는지 찾아요.'},
    {k:'q',g:'rat',gen:'pat',D:1,txt:'마지막! 무늬의 규칙을 찾아요.'}]}};
  return makeMan(LES,KD);})();
