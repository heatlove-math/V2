/* ================= 개념 파일 (합동과 대칭 2~9차시) ================= */
const Man=(()=>{
  /* 모눈 위 점: 5x5, 가운데가 축/중심 */
  const G=7,W=252,c=W/G,px=i=>c*(i+.5),grid=(m,S)=>{const L=[];for(let j=0;j<G;j++)for(let i=0;i<G;i++)L.push(`<circle cx="${px(i)}" cy="${px(j)}" r="3" fill="#b8b2e0"/>`);const A=m.P,poly=(P,cl,f)=>`<polyline points="${P.map(([i,j])=>px(i)+','+px(j)).join(' ')}" fill="${f||'none'}" fill-opacity=".5" stroke="${cl}" stroke-width="4" stroke-linejoin="round"/>`;const M=m.P.map(p=>m.pt?[6-p[0],6-p[1]]:m.h?[p[0],6-p[1]]:[6-p[0],p[1]]);return `<svg class="tsv gsv" viewBox="0 0 ${W} ${W}">${L.join('')}${m.pt?`<circle cx="${px(3)}" cy="${px(3)}" r="7" fill="#e0356a"/>`:m.h?`<path d="M0 ${px(3)}H${W}" stroke="#e0356a" stroke-width="4" stroke-dasharray="9 6"/>`:`<path d="M${px(3)} 0V${W}" stroke="#e0356a" stroke-width="4" stroke-dasharray="9 6"/>`}${poly(A,'#1b1d40','#ffb35a')}${S.on.length===M.length?poly(M,'#1b1d40','#7fc4ff'):S.on.map(i=>`<circle cx="${px(M[i][0])}" cy="${px(M[i][1])}" r="9" fill="#2fae6a" stroke="#fff" stroke-width="3"/>`).join('')}${m.P.map(([i,j])=>`<circle cx="${px(i)}" cy="${px(j)}" r="7" fill="#1b1d40"/>`).join('')}${Array.from({length:G*G},(_,k)=>`<rect data-g="${k}" x="${c*(k%G)}" y="${c*Math.floor(k/G)}" width="${c}" height="${c}" fill="transparent"/>`).join('')}</svg>`;};
  const KD={
   pick:{init(S){S.on=[];},html:(m,S,U)=>U.card(`<div class="qtl">${m.q}</div>${m.top||''}`)+`<div class="nbt fq6 shb">${m.L.map((k,i)=>`<button data-v="${i}" class="${S.on.includes(i)?'ok':''}">${m.t(k)}</button>`).join('')}</div><div class="hopbtn"><button class="gbtn g" data-ok ${S.on.length?'':'disabled'}>다 골랐어요 (${S.on.length}개)</button></div>`,
     click(e,m,S,A){const b=e.target.closest('.nbt [data-v]');if(b){const x=+b.dataset.v;S.on.includes(x)?S.on=S.on.filter(q=>q!==x):S.on.push(x);beep(500,.05,'triangle',.05);A.redraw();return;}if(!e.target.closest('[data-ok]'))return;const bad=S.on.find(i=>!m.ok(m.L[i])),miss=m.L.filter((x,i)=>m.ok(x)&&!S.on.includes(i));if(bad!=null)A.miss(m.why(m.L[bad]));else if(miss.length)A.miss(`맞게 골랐어요. 그런데 <b>${miss.length}개</b> 더 있어요!`);else A.pass();}},
   /* 대응점 찍기 */
   dot:{init(S){S.on=[];},html:(m,S,U)=>U.card(grid(m,S))+`<p class="mtip">${m.pt?'점을 <b>중심의 반대쪽</b> 같은 거리로 옮겨요':'점을 <b>대칭축 건너편</b> 같은 거리로 옮겨요'} · ${S.on.length}/${m.P.length}</p>`,
     click(e,m,S,A){const g=e.target.closest('[data-g]');if(!g||S.on.length===m.P.length)return;const k=+g.dataset.g,i=k%G,j=Math.floor(k/G),t=m.P.findIndex((p,n)=>{const q=m.pt?[6-p[0],6-p[1]]:m.h?[p[0],6-p[1]]:[6-p[0],p[1]];return q[0]===i&&q[1]===j&&!S.on.includes(n);});if(t<0){A.miss(m.pt?'중심을 지나 <b>같은 거리</b>만큼 더 가요. 칸을 세어 봐요!':'대칭축에서 <b>같은 칸 수</b>만큼 떨어진 곳이에요.');return;}S.on.push(t);beep(480+S.on.length*80,.08,'triangle',.06);A.redraw();if(S.on.length===m.P.length){A.fb('도형이 완성됐어요!');setTimeout(()=>A.pass(),900);}}}};
  const sh=k=>svg(SH[k].P,{px:62});
  const LES={
   man:{title:'2차시 · 도형의 합동',ms:[
    {k:'steps',g:'rabbit',txt:'괴도가 남긴 가면과 우리 가면을 <b>포개</b> 봐요.',st:()=>[{ask:'두 가면을 포개면?',ans:'완전히 겹쳐요',opts:['완전히 겹쳐요','조금 남아요'],hint:'그림을 잘 봐요!'},{ask:'이런 두 도형을 서로 뭐라고 할까요?',ans:'합동',opts:['합동','대칭','평행'],hint:'모양과 크기가 같은 두 도형!'}],bd:n=>scH('match',n),note:'모양과 크기가 같아 포개었을 때 완전히 겹치는 두 도형을 서로 <b>합동</b>이라고 해요.'},
    {k:'pick',g:'rat',q:'합동인 도형을 <b>모두</b> 골라요',top:svg(SH.flag.P,{px:74,c:'#ffb35a'}),L:[[0,0,1],[90,0,1],[0,0,.68],[0,1,1],[180,0,1],[90,1,.7]],t:([r,f,s])=>svg(rotP(sclP(f?flipP(SH.flag.P):SH.flag.P,s),r),{px:58,c:'#7fc4ff'}),ok:([r,f,s])=>s===1,why:()=>'크기가 달라 겹치지 않아요!',txt:'돌리거나 뒤집어도 돼요!',note:'<b>돌리거나 뒤집어서</b> 완전히 겹쳐도 합동이에요.'},
    {k:'q',g:'bot',gen:'cong',D:0,txt:'한 번 더 찾아봐요.'},{k:'q',g:'rabbit',gen:'cong',D:1,txt:'마지막! 비스듬히 놓여 있어요.'}]},
   man2:{title:'3차시 · 합동인 도형의 성질',ms:[
    {k:'steps',g:'rat',txt:'합동인 두 도형을 포개면 겹치는 것들이 있어요.',st:()=>[{ask:'겹치는 점은?',ans:'대응점',opts:['대응점','대응변','대응각'],hint:'점끼리 겹쳐요.'},{ask:'겹치는 변은?',ans:'대응변',opts:['대응점','대응변','대응각'],hint:'변끼리 겹쳐요.'},{ask:'대응변의 길이는 서로?',ans:'같아요',opts:['같아요','달라요'],hint:'완전히 겹치니까!'}],bd:n=>scH('match',2),note:'합동인 두 도형에서 <b>대응변의 길이</b>와 <b>대응각의 크기</b>는 각각 같아요.'},
    {k:'q',g:'rabbit',gen:'corr',D:0,txt:'대응변이나 대응각을 찾아요.'},{k:'q',g:'bot',gen:'corr',D:1,txt:'뒤집힌 도형도 도전!'},{k:'q',g:'rat',gen:'corr',D:1,txt:'마지막 한 문제!'}]},
   man3:{title:'4~6차시 · 선대칭도형',ms:[
    {k:'steps',g:'rabbit',txt:'나비 가면을 <b>반으로 접어</b> 봐요.',st:()=>[{ask:'접었을 때 양쪽은?',ans:'완전히 겹쳐요',opts:['완전히 겹쳐요','겹치지 않아요'],hint:'날개가 포개지는 걸 봐요.'},{ask:'접은 직선의 이름은?',ans:'대칭축',opts:['대칭축','대칭의 중심'],hint:'축을 따라 접었지요?'}],bd:n=>scH('fold',n),note:'한 직선을 따라 접어서 완전히 겹치는 도형이 <b>선대칭도형</b>, 그 직선이 <b>대칭축</b>이에요.'},
    {k:'pick',g:'rat',q:'<b>선대칭도형</b>을 모두 골라요',L:['arr','par','hex','sca','iso','zz'],t:sh,ok:k=>SH[k].l>0,why:k=>`${jo(SH[k].n,'은','는')} 접어서 겹치는 직선이 없어요.`,txt:'머릿속으로 접어 봐요!',note:'평행사변형은 <b>반으로 접어도 겹치지 않아요</b>. 속기 쉬우니 조심!'},
    {k:'q',g:'bot',gen:'axes',D:0,txt:'대칭축은 여러 개일 수도 있어요.'},
    {k:'dot',g:'rabbit',P:[[3,0],[1,1],[0,4],[2,5],[3,6]].slice(1,4),txt:'선대칭도형을 완성해요. 대응점을 찍어요!',note:'대응점끼리 이은 선분은 대칭축과 <b>수직</b>으로 만나고, 대칭축까지의 <b>거리가 같아요</b>.'},
    {k:'q',g:'rat',gen:'lprop',D:0,txt:'마지막! 성질을 이용해요.'}]},
   man4:{title:'7~9차시 · 점대칭도형',ms:[
    {k:'steps',g:'bot',txt:'바람개비를 <b>180°</b> 돌려 봐요.',st:()=>[{ask:'반 바퀴 돌린 뒤의 모양은?',ans:'처음과 완전히 겹쳐요',opts:['처음과 완전히 겹쳐요','거꾸로 돼요'],hint:'날개 자리를 봐요.'},{ask:'돌릴 때 가운데 점의 이름은?',ans:'대칭의 중심',opts:['대칭축','대칭의 중심'],hint:'중심을 잡고 돌렸지요?'}],bd:n=>scH('spin',n),note:'어떤 점을 중심으로 <b>180° 돌려</b> 완전히 겹치는 도형이 <b>점대칭도형</b>이에요.'},
    {k:'pick',g:'rabbit',q:'<b>점대칭도형</b>을 모두 골라요',L:['zz','tri','par','pen','rec','arr'],t:sh,ok:k=>!!SH[k].p,why:k=>`${jo(SH[k].n,'은','는')} 180° 돌리면 거꾸로 돼요.`,txt:'책을 거꾸로 들고 봐도 같은 모양!',note:'정삼각형과 정오각형은 선대칭이지만 <b>점대칭은 아니에요</b>.'},
    {k:'dot',g:'rat',pt:1,P:[[1,1],[4,0],[5,2]],txt:'점대칭이 되도록 대응점을 찍어요!',note:'대칭의 중심은 대응점끼리 이은 선분을 <b>똑같이 둘로</b> 나누어요.'},
    {k:'q',g:'bot',gen:'pprop',D:0,txt:'점대칭도형의 성질을 이용해요.'},{k:'q',g:'rabbit',gen:'both',D:1,txt:'마지막! 선대칭과 점대칭을 구별해요.'}]}};
  return makeMan(LES,KD);})();
