/* ================= 개념 탐구 (각도 1~6차시) ================= */
const Man=(()=>{
  const LES={
   man:{title:'1차시 · 각의 크기 비교',ms:[
    {k:'turn',g:'rat',goal:'big',ref:65,start:25,txt:'노란 점을 끌어 부채를 벌려요. <b>빨간 각보다 더 크게</b> 만들어 봐요!',note:'두 변이 <b>많이 벌어질수록</b> 큰 각이에요.'},
    {k:'q',g:'rat',txt:'변의 길이에 속지 마세요!',q:()=>cmpRow([{d:35,rot:10,l1:105,l2:105},{d:70,rot:10,l1:48,l2:48}])+'<div>더 큰 각은 어느 것일까요?</div>',opts:['가','나','똑같다'],ans:'나',hint:'가는 변이 길 뿐이에요. <b>벌어진 정도</b>를 봐요.',note:'각의 크기는 <b>변의 길이와 상관없어요</b>. 벌어진 정도로 정해져요.'},
    {k:'over',g:'rabbit',a:52,b:68,txt:'비슷해 보이는 두 각! <b>겹쳐 보기</b>를 눌러 비교해요.',q:'더 큰 각은?',opts:['빨간 각','파란 각'],ans:'파란 각',hint:'꼭짓점과 한 변을 맞추면 남는 쪽이 보여요.',note:'<b>꼭짓점과 한 변</b>을 맞추어 겹치면 크기를 비교할 수 있어요.'},
    {k:'q',g:'monkey',txt:'같은 작은 각으로 재어 봐요.',q:()=>{const fan=(n,c)=>`<svg class="asv" viewBox="0 0 140 120">${Array.from({length:n},(_,k)=>`<path d="${secPath(30,104,84,k*18,k*18+18)}" fill="${c}${k%2?'88':'cc'}" stroke="#fff" stroke-width="2"/>`).join('')}</svg>`;return `<div class="acmp two"><span><b>가</b>${fan(3,ACOL[0])}</span><span><b>나</b>${fan(5,ACOL[1])}</span></div><div>나는 가보다 작은 각 <b>몇 개</b>만큼 더 클까요?</div>`;},opts:['1개','2개','3개'],ans:'2개',hint:'가는 3칸, 나는 5칸이에요.',note:'똑같은 작은 각이 몇 개인지 세면 <b>얼마나 더 큰지</b> 말할 수 있어요.'},
    {k:'q',g:'monkey',gen:'size',txt:'마지막! 세 각 가운데 가장 큰 각을 찾아요.'}]},
   man2:{title:'2차시 · 각의 크기 재기',ms:[
    {k:'turn',g:'rat',goal:'deg',target:90,tol:2,start:20,num:true,txt:'노란 점을 끌어 <b>직각(90°)</b>을 만들어요.',note:'직각을 똑같이 <b>90</b>으로 나눈 것 중 하나가 <b>1도(1°)</b>예요. 직각은 90°!'},
    {k:'prot',g:'rat',d:50,left:false,txt:'각도기를 끌어 <b>빨간 중심</b>을 각의 <b>꼭짓점</b>에 맞춰요.',note:'① 중심을 꼭짓점에 ② 밑금을 한 변에 ③ <b>0에서 시작하는 눈금</b>을 읽어요.'},
    {k:'prot',g:'rabbit',d:120,left:true,txt:'이번엔 밑금에 맞는 변이 <b>왼쪽</b>이에요. 어느 눈금을 읽을까요?',note:'왼쪽 변에서 시작하면 <b>왼쪽 0</b>에서 시작하는 눈금을 읽어요.'},
    {k:'q',g:'rabbit',gen:'read',txt:'각도기를 보고 각도를 읽어요.'},
    {k:'est',g:'monkey',target:60,start:120,txt:'눈대중으로! 각도기 없이 <b>60°쯤</b> 되게 벌리고 확인을 눌러요.',note:'직각(90°)의 반은 45°, 거기서 조금 더 벌리면 60°쯤이에요. 어림은 <b>아는 각과 견주면</b> 쉬워요.'}]},
   man3:{title:'3차시 · 예각과 둔각',ms:[
    {k:'turn',g:'rabbit',goal:'acute',start:125,num:true,zone:true,txt:'직각보다 <b>작은 각</b>을 만들어요. 이런 각을 <b>예각</b>이라고 해요.',note:'0°보다 크고 <b>직각보다 작은</b> 각 → <b>예각</b>'},
    {k:'turn',g:'rabbit',goal:'obtuse',start:55,num:true,zone:true,txt:'이번엔 직각보다 크고 180°보다 <b>작은 각</b>! <b>둔각</b>이에요.',note:'<b>직각보다 크고 180°보다 작은</b> 각 → <b>둔각</b>'},
    {k:'sort',g:'monkey',ds:()=>shufA([ri(20,50),ri(55,78),90,ri(102,130),ri(135,165)]),txt:'나오는 각을 보고 알맞은 바구니에 넣어요. 모두 <b>5개</b>!',note:'직각보다 작으면 예각, 크면 둔각. <b>직각은 예각도 둔각도 아니에요!</b>'},
    {k:'q',g:'monkey',txt:'시계 속에도 각이 숨어 있어요.',q:()=>clockSVG(5,150)+'<div>5시, 두 바늘이 이루는 작은 쪽 각은?</div>',opts:['예각','직각','둔각'],ans:'둔각',hint:'3시일 때 두 바늘은 직각이에요. 5시는 그보다 더 벌어졌나요?',note:'5시에는 150°! 3시(직각)보다 더 벌어졌으니 <b>둔각</b>이에요.'},
    {k:'q',g:'rat',txt:'마지막! 각도만 보고 찾아봐요.',q:'다음 중 <b>둔각</b>은?',opts:['89°','90°','91°'],ans:'91°',hint:'90°보다 조금이라도 크면?',note:'89°는 예각, 90°는 직각, <b>91°는 둔각</b>. 90°가 기준이에요!'}]},
   man4:{title:'4차시 · 각도의 합과 차',ms:[
    {k:'join',g:'rat',op:'+',a:40,b:70,txt:'두 부채를 <b>이어 붙이면</b> 몇 도가 될까요?',q:'40° + 70° = ?',opts:['100°','110°','30°'],ans:'110°',hint:'40 + 70을 계산하고 °를 붙여요.',note:'각도의 합은 <b>자연수의 덧셈</b>처럼! 40° + 70° = <b>110°</b>'},
    {k:'join',g:'rabbit',op:'-',a:120,b:50,txt:'큰 부채 위에 작은 부채를 <b>겹치면</b> 얼마나 남을까요?',q:'120° − 50° = ?',opts:['60°','70°','170°'],ans:'70°',hint:'120에서 50을 빼요.',note:'각도의 차는 <b>자연수의 뺄셈</b>처럼! 120° − 50° = <b>70°</b>'},
    {k:'q',g:'rabbit',gen:'sum',D:1,txt:'각도의 합을 구해요.'},
    {k:'q',g:'monkey',gen:'diff',D:1,txt:'각도의 차를 구해요.'},
    {k:'q',g:'monkey',gen:'line',D:0,txt:'마지막! 직선은 <b>180°</b>인 걸 이용해요.'}]},
   man5:{title:'5차시 · 삼각형의 세 각',ms:[
    {k:'dragv',g:'rat',n:3,txt:'꼭짓점을 끌어 <b>모양이 다른 삼각형 3개</b>를 만들어요. 세 각의 합을 잘 봐요!',note:'모양이 달라도 세 각의 합은 언제나 <b>180°</b>!'},
    {k:'tear',g:'rabbit',n:3,txt:'세 귀퉁이를 눌러 <b>한 점에 모아</b> 봐요. 어떤 모양이 될까요?',q:'세 각을 모으니 직선이 됐어요. 세 각의 합은?',opts:['90°','180°','360°'],ans:'180°',hint:'직각이 2개 모이면 직선이에요. 90° + 90°는?',note:'세 각을 모으면 <b>직선</b>! 삼각형의 세 각의 크기의 합은 <b>180°</b>예요.'},
    {k:'q',g:'rabbit',gen:'tri',D:0,txt:'모르는 한 각을 구해요. 180°에서 두 각을 빼면?'},
    {k:'q',g:'monkey',txt:'직각삼각형이에요. 직각 표시를 잘 봐요.',q:()=>{const p=triPts(90,35);return `<svg class="asv wide" viewBox="0 0 230 150">${polyG(p,{lab:['90°','35°','?'],r:20,lr:40,fs:18})}</svg><div>?의 각도는?</div>`;},opts:['45°','55°','65°'],ans:'55°',hint:'180° − 90° − 35°를 계산해요.',note:'180° − 90° − 35° = <b>55°</b>. 직각삼각형은 나머지 두 각의 합이 90°예요.'},
    {k:'q',g:'monkey',txt:'마지막! 삼각형을 만들 수 있는 세 각은?',q:'삼각형의 <b>세 각</b>이 될 수 있는 것은?',opts:['50°, 60°, 70°','60°, 60°, 70°','40°, 50°, 80°'],ans:'50°, 60°, 70°',hint:'세 각을 더해서 180°가 되는지 확인해요.',note:'50 + 60 + 70 = <b>180</b>! 나머지는 190°, 170°라서 안 돼요.'}]},
   man6:{title:'6차시 · 사각형의 네 각',ms:[
    {k:'split',g:'rat',txt:'<b>마주 보는 두 꼭짓점</b>을 눌러 사각형을 둘로 나눠 봐요.',q:'삼각형이 2개! 사각형의 네 각의 합은?',opts:['180°','270°','360°'],ans:'360°',hint:'삼각형 하나가 180°예요. 두 개면?',note:'180° × 2 = <b>360°</b>. 사각형은 삼각형 2개로 나눌 수 있어요.'},
    {k:'tear',g:'rabbit',n:4,txt:'네 귀퉁이를 눌러 <b>한 점에 모아</b> 봐요.',q:'빈틈없이 한 바퀴! 네 각의 합은?',opts:['180°','270°','360°'],ans:'360°',hint:'직각 4개가 모이면 한 바퀴예요. 90° × 4는?',note:'네 각을 모으면 <b>한 바퀴</b>! 사각형의 네 각의 크기의 합은 <b>360°</b>예요.'},
    {k:'dragv',g:'rabbit',n:4,txt:'꼭짓점을 끌어 <b>모양이 다른 사각형 3개</b>를 만들어요.',note:'어떤 사각형이든 네 각의 합은 <b>360°</b>!'},
    {k:'q',g:'monkey',gen:'quad',D:0,txt:'모르는 한 각을 구해요. 360°에서 세 각을 빼요.'},
    {k:'q',g:'monkey',txt:'마지막! 세 각의 합을 먼저 구하면 쉬워요.',q:'사각형의 세 각이 <b>90°, 90°, 110°</b>예요. 나머지 한 각은?',opts:['60°','70°','80°'],ans:'70°',hint:'90 + 90 + 110 = 290. 360에서 290을 빼면?',note:'360° − 290° = <b>70°</b>'}]}};
  let MS=LES.man.ms,i=0,wrong=0,S={},busy=false,stage=null,drag=null;
  function open(s){stage=s||STAGES.find(x=>x.id==='man');const L=LES[stage.id]||LES.man;MS=L.ms;$('manTitle').textContent=L.title;i=0;wrong=0;start();}
  function start(){let m=MS[i];busy=false;S={};
    if(m.gen){const q=QG[m.gen](m.D||0);MS[i]=m=Object.assign({},m,{q:q.text,opts:q.opts,ans:q.opts[q.ans],hint:q.hint,src:q,note:`정답은 <b>${esc(q.opts[q.ans])}</b>! ${q.why?q.why((q.ans+1)%3).replace(/^'.'보다 /,''):''}`});if(m.gen==='size')m.note='벌어진 정도가 가장 큰 각을 잘 찾았어요!';if(m.gen==='read')m.note=`0에서 시작하는 눈금을 따라 읽으면 <b>${m.ans}</b>!`;if(m.gen==='sum'||m.gen==='diff')m.q=`<span class="bigx">${q.text} = ?</span>`;if(m.gen==='sum'||m.gen==='diff')m.note=`${q.text} = <b>${m.ans}</b>`;}
    if(m.k==='turn'||m.k==='est')S.d=m.start;if(m.k==='prot'){S.x=95;S.y=78;S.ph='put';}if(m.k==='sort'){S.ds=m.ds();S.n=0;}if(m.k==='over'||m.k==='join')S.p=0;
    if(m.k==='tear'){S.on=[];S.pts=m.n===3?[[60,150],[270,150],[150,30]]:[[52,152],[262,138],[236,36],[96,28]];}if(m.k==='dragv'){S.pts=m.n===3?[[55,205],[285,205],[150,60]]:[[55,205],[280,205],[250,70],[90,60]];S.seen=[];}
    if(m.k==='split'){S.pts=[[50,170],[285,150],[240,40],[90,30]];S.sel=null;S.cut=null;}draw();setTimeout(()=>Guide.react('wow'),250);}
  function mis(){const m=MS[i],box=$('manMis'),nm=GNAME[GK[m.g]||GK.bandi];
    box.innerHTML=`<div class="av" id="manAv"><img src="${Thumb.guide(m.g)}" alt="${nm}"></div><div style="flex:1"><h3>${nm} · 미션 ${i+1}/${MS.length}</h3><p>${m.txt}</p><div class="mdots">${MS.map((_,k)=>`<i class="${k<i?'on':k===i?'now':''}" ${DB.teacher?`data-j="${k}"`:''}>${k<i?'✓':k+1}</i>`).join('')}</div></div>`;Guide.mount($('manAv'),m.g);}
  const optH=m=>`<div class="mopts">${m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`,FB='<div class="mfb" id="mfb"></div>',SV=(h,vb='0 0 340 240')=>`<svg id="mSvg" class="msv" viewBox="${vb}">${h}</svg>`;
  const knob=(x,y,id,c='#ffd23f')=>`<g data-kn="${id}" style="cursor:grab"><circle cx="${f1(x)}" cy="${f1(y)}" r="26" fill="#fff0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="13" fill="${c}" stroke="#1b1d40" stroke-width="4"/></g>`;
  function turnSVG(m){const cx=150,cy=205,d=S.d,[kx,ky]=PT(cx,cy,132,d);let h='';
    if(m.zone)h+=`<path d="${secPath(cx,cy,150,0,90)}" fill="#7be0a033"/><path d="${secPath(cx,cy,150,90,180)}" fill="#ffb07a33"/><text x="${cx+88}" y="70" font-family="Jua" font-size="20" fill="#2f9a5e" text-anchor="middle">예각</text><text x="${cx-88}" y="70" font-family="Jua" font-size="20" fill="#d9682a" text-anchor="middle">둔각</text><path d="M${cx} ${cy}V${cy-150}" stroke="#1b1d4066" stroke-width="3" stroke-dasharray="7 7"/>`;
    if(m.goal==='big')h+=`<g transform="translate(240 -36) scale(.5)">${angG(40,205,m.ref,{l1:100,l2:100,r:44,c:'#ff4d6d'})}</g><text x="286" y="88" text-anchor="middle" font-family="Jua" font-size="16" fill="#e0304f">빨간 각</text>`;
    h+=`<path d="${secPath(cx,cy,118,0,d)}" fill="#ffd23f66"/>`;for(let k=1;k<6;k++){const[x,y]=PT(cx,cy,118,d*k/6);h+=`<path d="M${cx} ${cy}L${f1(x)} ${f1(y)}" stroke="#f5a80088" stroke-width="2"/>`;}
    h+=angG(cx,cy,d,{l1:140,l2:132,r:34,c:'#ffb52e',w:6});if(m.num)h+=lbl(cx,cy,68,Math.max(18,d/2),d+'°');return h+knob(kx,ky,'t');}
  function draw(){mis();const m=MS[i],w=$('manWork');let h='';const Q=typeof m.q==='function'?(S.q||(S.q=m.q())):m.q;
    if(m.k==='q')h=`<div class="qbig acard">${Q}</div>${optH(m)}${FB}`;
    else if(m.k==='turn')h=SV(turnSVG(m))+FB;
    else if(m.k==='est')h=SV(turnSVG(m))+`<div class="hopbtn"><button class="gbtn g" id="estOk">확인</button></div>${FB}`;
    else if(m.k==='over'){const p=S.p,cx=70,cy=190,bx=205-135*p;h=SV(angG(cx,cy,m.a,{l1:125,l2:125,r:40,c:'#ff4d6d',ink:'#a8203f'})+`<g opacity="${1-.25*p}">${angG(bx,cy,m.b,{l1:125,l2:125,r:56,c:'#3fa8ff',ink:'#1f5fb0'})}</g>`,'0 0 340 215')+(p>=1?`<div class="qbig">${m.q}</div>${optH(m)}`:`<div class="hopbtn"><button class="gbtn g" id="overBtn" ${p>0?'disabled':''}>겹쳐 보기</button></div>`)+FB;}
    else if(m.k==='prot'){const cx=170,cy=196;h=SV(angG(cx,cy,m.d,{rot:m.left?180-m.d:0,l1:150,l2:150,r:30,noSq:true,w:5})+`<g id="prot" data-kn="p" style="cursor:grab" transform="translate(${S.x} ${S.y})">${protG(0,0,132)}</g>`+(S.ph==='put'?`<circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="#e8434f" stroke-width="3"><animate attributeName="r" values="10;20;10" dur="1.4s" repeatCount="indefinite"/></circle>`:''),'0 0 340 222')+(S.ph==='ask'?`<div class="qbig">이 각은 몇 도일까요?</div>${optH({opts:S.o})}`:'')+FB;}
    else if(m.k==='sort'){h=`<div class="qbig acard">${S.n<S.ds.length?angSVG(S.ds[S.n],{rot:S.r??(S.r=ri(0,50)),l1:80,l2:80,W:240,H:150}):''}<div>${Math.min(S.n+1,5)} / 5</div></div><div class="baskets">${['예각','직각','둔각'].map((b,k)=>`<button data-bk="${b}"><b>${b}</b><small>${['90°보다 작다','딱 90°','90°보다 크다'][k]}</small><i>${S.ds.slice(0,S.n).filter(d=>kindOf(d)===b).length}</i></button>`).join('')}</div>${FB}`;}
    else if(m.k==='join'){const p=S.p,cx=170,cy=200,A=m.a,B=m.b,plus=m.op==='+';const fan=(x,y,r0,d,R,c,ink)=>`<path d="${secPath(x,y,R,r0,r0+d)}" fill="${c}aa" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`;
      if(plus){const bx=226-(226-cx)*p,by=105+(cy-105)*p,rot=A*p;h=SV(fan(cx-70+70*p,cy,0,A,125,ACOL[1],'#1f5fb0')+lbl(cx-70+70*p,cy,80,A/2,A+'°')+fan(bx,by,rot,B,p<1?88+37*p:125,ACOL[0],'#a8203f')+lbl(bx,by,70,rot+B/2,B+'°'),'0 0 340 215');}
      else{const bx=278-(278-cx)*p,by=200;h=SV(fan(cx-40+40*p,cy,0,A,130,ACOL[1],'#1f5fb0')+lbl(cx-40+40*p,cy,98,p>=1?B+(A-B)/2:A/2,p>=1?'?':A+'°')+fan(bx,by,p<1?0:0,B,p<1?70+60*p:130,ACOL[0],'#a8203f')+lbl(bx,by,p<1?44:78,B/2,B+'°'),'-20 0 380 215');}
      h+=(p>=1?`<div class="qbig">${m.q}</div>${optH(m)}`:`<div class="hopbtn"><button class="gbtn g" id="joinBtn" ${p>0?'disabled':''}>${plus?'이어 붙이기':'겹쳐 보기'}</button></div>`)+FB;}
    else if(m.k==='dragv'){const a=polyAng(S.pts),sum=(m.n-2)*180;h=SV(polyG(S.pts,{r:30,lr:52,fs:22})+S.pts.map((p,k)=>knob(p[0],p[1],'v'+k,ACOL[k])).join(''))+`<div class="sumline">${a.map((x,k)=>`<b style="color:${['#ff9fb4','#8fd0ff','#ffd27a','#a8ee9c'][k]}">${x}°</b>`).join(' + ')} = <b class="tot">${sum}°</b></div><div class="jcount">다른 모양 ${Math.min(3,S.seen.length)} / 3</div>${FB}`;}
    else if(m.k==='tear')h=tearH(m)+FB;
    else if(m.k==='split'){const P=S.pts;h=SV((S.cut?`<polygon points="${[P[S.cut[0]],P[(S.cut[0]+1)%4],P[S.cut[1]]].map(q=>q.join(',')).join(' ')}" fill="#ffc6d4" stroke="#1b1d40" stroke-width="4" stroke-linejoin="round"/><polygon points="${[P[S.cut[1]],P[(S.cut[1]+1)%4],P[S.cut[0]]].map(q=>q.join(',')).join(' ')}" fill="#bfe2ff" stroke="#1b1d40" stroke-width="4" stroke-linejoin="round"/>${[[S.cut[0],(S.cut[0]+1)%4,S.cut[1]],[S.cut[1],(S.cut[1]+1)%4,S.cut[0]]].map(t=>`<text x="${f1(t.reduce((s,k)=>s+P[k][0],0)/3)}" y="${f1(t.reduce((s,k)=>s+P[k][1],0)/3)}" text-anchor="middle" dominant-baseline="middle" font-family="Jua" font-size="26" fill="#1b1d40">180°</text>`).join('')}`:polyG(P,{r:26,lab:['','','',''],fill:'#fff6d8'}))+(S.cut?'':P.map((q,k)=>`<g data-sp="${k}" style="cursor:pointer"><circle cx="${q[0]}" cy="${q[1]}" r="28" fill="#fff0"/><circle cx="${q[0]}" cy="${q[1]}" r="14" fill="${S.sel===k?'#ff4d6d':'#ffd23f'}" stroke="#1b1d40" stroke-width="4"/></g>`).join('')),'0 0 340 205')+(S.cut?`<div class="qbig">${m.q}</div>${optH(m)}`:'')+FB;}
    w.innerHTML=h;}
  function tearH(m){const P=S.pts,A=polyAng(P),cx=170,cy=m.n===3?262:268,R=m.n===3?62:56;let h=polyG(P,{r:30,lr:50,fs:19,hide:S.on,tap:true,lab:A.map((x,k)=>S.on.includes(k)?'':x+'°')});
    h+=m.n===3?`<path d="M80 ${cy}H260" stroke="#3b41b8aa" stroke-width="4" stroke-dasharray="8 7"/>`:`<circle cx="${cx}" cy="${cy}" r="${R+5}" fill="none" stroke="#3b41b888" stroke-width="3" stroke-dasharray="8 7"/>`;h+=`<circle cx="${cx}" cy="${cy}" r="5" fill="#e8434f"/>`;
    let s=0;S.on.forEach((k,q)=>{h+=`<g class="${q===S.on.length-1&&!S.shown?'wedge':''}"><path d="${secPath(cx,cy,R,s,s+A[k])}" fill="${ACOL[k]}" stroke="#1b1d40" stroke-width="3" stroke-linejoin="round"/>${lbl(cx,cy,R*.66,s+A[k]/2,A[k]+'°')}</g>`;s+=A[k];});
    return SV(h,m.n===3?'0 0 340 285':'0 0 340 335')+(S.on.length===m.n?`<div class="qbig">${m.q}</div>${optH(m)}`:'');}
  function fb(t,bad){const e=$('mfb');if(!e)return;e.innerHTML=t;e.className='mfb'+(bad?' no':'');}
  function miss(t){wrong++;Guide.react('sad');beep(200,.14,'sawtooth',.05);fb(t,true);}
  function note(t){const w=$('manWork'),d=document.createElement('div');d.className='mnote';d.innerHTML=`<img src="${Thumb.guide(MS[i].g)}" alt=""><span>${t}</span>`;w.appendChild(d);if(w.scrollIntoView)d.scrollIntoView({block:'nearest',behavior:'smooth'});}
  function pass(){busy=true;const m=MS[i];Guide.react(i+1>=MS.length?'cheer':'happy');if(m.note)note(m.note);i++;const done=i>=MS.length;
    setTimeout(()=>{if(done){const st=wrong<=1?3:wrong<=3?2:1,pid=me().id;award([pid],stage.id,{[pid]:st});Tool.celebrate(MS.length,MS.length,true,st);i=MS.length-1;mis();$('manMis').querySelectorAll('.mdots i').forEach(x=>{x.className='on';x.textContent='✓';});}
      else{Tool.celebrate(i,MS.length,false,0);start();}},2300);}
  const win=()=>chord([523,659,784,1047,1319],.15,'triangle',.08,80);
  function answer(b){const m=MS[i],o=b.dataset.o;if(busy)return;const ans=m.k==='prot'?m.d+'°':m.ans;
    if(o!==ans){b.classList.add('no');let t=m.hint;if(m.src){const k=m.opts.indexOf(o);t=(m.src.why(k)||'')+' '+m.hint;if(['sum','diff','tri','quad','line','kind'].includes(m.gen))t=m.hint;}if(m.k==='prot')t=o===180-m.d+'°'?`${o}는 반대쪽 눈금이에요. <b>${m.left?'왼쪽':'오른쪽'} 0</b>에서 시작하는 눈금을 따라가요.`:'눈금을 다시 한번 따라가 봐요.';miss(t);return;}
    b.classList.add('ok');win();fb('정답!');pass();}
  function tween(ms,f,end){const t0=performance.now();busy=true;const st=()=>{const k=Math.min(1,(performance.now()-t0)/ms);f(k*k*(3-2*k));if(k<1)requestAnimationFrame(st);else{busy=false;end&&end();}};st();}
  function turnDone(){const m=MS[i],d=S.d;if(m.goal==='big'){if(d>m.ref+4){win();pass();}else if(Math.abs(d-m.ref)<=4)fb('거의 같아요! 조금만 더 벌려 봐요.');else fb('아직 빨간 각보다 작아요. 더 벌려요!');}
    else if(m.goal==='deg'){if(Math.abs(d-m.target)<=m.tol){S.d=m.target;draw();win();pass();}else fb(d<m.target?`지금 ${d}°! 조금 더 벌려요.`:`지금 ${d}°! 조금 오므려요.`);}
    else if(m.goal==='acute'){if(d>=10&&d<90){win();pass();}else fb(d===90?'딱 직각이에요! 직각은 예각이 아니에요.':d<10?'너무 좁아요. 조금만 벌려요.':'아직 직각보다 커요.');}
    else if(m.goal==='obtuse'){if(d>90&&d<=175){win();pass();}else fb(d===90?'딱 직각이에요! 직각은 둔각이 아니에요.':'직각보다 더 크게 벌려요.');}}
  const pos=e=>{const s=$('mSvg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse());};
  const H=$('man');
  H.addEventListener('pointerdown',e=>{const k=e.target.closest('[data-kn]');if(!k||busy)return;e.preventDefault();const p=pos(e);drag={id:k.dataset.kn,dx:S.x-p.x,dy:S.y-p.y,pid:e.pointerId};try{H.setPointerCapture(e.pointerId);}catch(_){}});
  H.addEventListener('pointermove',e=>{if(!drag||!$('mSvg'))return;const m=MS[i],p=pos(e);
    if(drag.id==='t'){let d=Math.round(Math.atan2(205-p.y,p.x-150)/RAD);if(d<-90)d=180;d=Math.max(2,Math.min(178,d));if(Math.abs(d-90)<=1&&m.num)d=90;if(d!==S.d){if((d/10|0)!==(S.d/10|0))beep(300+d*3,.03,'triangle',.025);S.d=d;$('mSvg').innerHTML=turnSVG(m);}}
    else if(drag.id==='p'&&S.ph==='put'){S.x=Math.max(40,Math.min(300,p.x+drag.dx));S.y=Math.max(40,Math.min(215,p.y+drag.dy));$('prot').setAttribute('transform',`translate(${f1(S.x)} ${f1(S.y)})`);}
    else if(drag.id[0]==='v'){const k=+drag.id[1],o=S.pts[k];S.pts[k]=[Math.max(20,Math.min(320,p.x)),Math.max(20,Math.min(222,p.y))];const a=polyAng(S.pts);if(!valid(S.pts)||a.some(x=>x<15||x>165))S.pts[k]=o;const ln=H.querySelector('.sumline');$('mSvg').innerHTML=polyG(S.pts,{r:30,lr:52,fs:22})+S.pts.map((q,j)=>knob(q[0],q[1],'v'+j,ACOL[j])).join('');if(ln)ln.querySelectorAll('b:not(.tot)').forEach((b,j)=>b.textContent=polyAng(S.pts)[j]+'°');}});
  function valid(p){const n=p.length;let s=0;for(let k=0;k<n;k++){const a=p[k],b=p[(k+1)%n],c=p[(k+2)%n],z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(z)<600)return false;if(!s)s=Math.sign(z);else if(Math.sign(z)!==s)return false;}return true;}
  const up=()=>{if(!drag)return;const id=drag.id;drag=null;if(busy)return;const m=MS[i];
    if(id==='t'&&m.k==='turn')turnDone();
    if(id==='p'&&S.ph==='put'){if(Math.hypot(S.x-170,S.y-196)<22){const x0=S.x,y0=S.y;beep(880,.1,'triangle',.06);tween(180,k=>{S.x=x0+(170-x0)*k;S.y=y0+(196-y0)*k;$('prot').setAttribute('transform',`translate(${S.x} ${S.y})`);},()=>{S.ph='ask';S.o=shufA([m.d,180-m.d,m.d+10]).map(x=>x+'°');draw();Guide.react('happy','딱 맞았어!');fb('중심과 밑금이 딱 맞았어요. 이제 눈금을 읽어요!');});}else fb('각도기의 <b>빨간 중심</b>을 깜빡이는 동그라미에 맞춰요.');}
    if(id[0]==='v'){const a=polyAng(S.pts),key=a.slice();if(!S.seen.length||S.seen.every(o=>o.some((x,k)=>Math.abs(x-key[k])>=12))){S.seen.push(key);beep(600+S.seen.length*120,.1,'triangle',.06);if(S.seen.length>=3){draw();win();pass();return;}draw();fb(`${a.join(' + ')} = <b>${(m.n-2)*180}</b>! 또 다른 모양도 만들어 봐요.`);Guide.react('wow','또 '+(m.n-2)*180+'도!');}else fb('조금 더 다르게 바꿔 봐요!');}};
  H.addEventListener('pointerup',up);H.addEventListener('pointercancel',up);
  H.addEventListener('click',e=>{const t=e.target,m=MS[i];const j=t.closest('[data-j]');if(j){i=+j.dataset.j;start();return;}
    const o=t.closest('[data-o]');if(o){answer(o);return;}if(busy)return;
    if(t.closest('#overBtn')||t.closest('#joinBtn')){beep(520,.12,'triangle',.06);tween(900,k=>{S.p=Math.min(.999,k);draw();busy=true;},()=>{S.p=1;draw();chord([659,784],.1,'triangle',.06,60);});return;}
    if(t.closest('#estOk')){const er=Math.abs(S.d-m.target);if(er<=10){m.num=true;$('mSvg').innerHTML=turnSVG(m);m.num=false;win();fb(er===0?'와, 정확히 60°!':`재어 보니 ${S.d}°! ${er}° 차이로 아주 가까워요.`);pass();}else{miss(`재어 보니 <b>${S.d}°</b>예요. 60°보다 ${S.d>60?'커요. 조금 오므려요.':'작아요. 조금 벌려요.'}`);}return;}
    const bk=t.closest('[data-bk]');if(bk&&S.n<S.ds.length){const d=S.ds[S.n],k=kindOf(d);if(bk.dataset.bk===k){S.n++;S.r=null;S.r=ri(0,50);beep(600+S.n*90,.1,'triangle',.06);Guide.react('happy');if(S.n>=S.ds.length){draw();win();pass();}else{draw();fb(`맞아요! ${d}°는 <b>${k}</b>`);}}else miss(`이 각은 ${d}°예요. 직각(90°)과 견주어 봐요.`);return;}
    const cn=t.closest('[data-cn]');if(cn&&m.k==='tear'){const k=+cn.dataset.cn;if(!S.on.includes(k)){S.on.push(k);beep(500+S.on.length*130,.12,'triangle',.06);draw();if(S.on.length===m.n){S.shown=1;chord([659,784,1047],.12,'triangle',.07,70);Guide.react('wow',m.n===3?'직선이 됐어!':'한 바퀴야!');}}return;}
    const sp=t.closest('[data-sp]');if(sp&&m.k==='split'){const k=+sp.dataset.sp;if(S.sel==null){S.sel=k;beep(520,.06,'triangle',.05);draw();fb('마주 보는 꼭짓점을 하나 더 눌러요.');}else if(S.sel===k){S.sel=null;draw();}else if((S.sel+2)%4===k){S.cut=[S.sel,k];chord([659,988],.12,'triangle',.07,60);draw();Guide.react('wow','삼각형이 두 개!');}else{miss('이웃한 꼭짓점이에요. <b>마주 보는</b> 꼭짓점을 골라요.');}}});
  if(/[?&]t=/.test(location.search))window.__man=()=>({m:MS[i],S});
  return {open,skip(){if(!busy&&i<MS.length)pass();},draw(){if(!stage)open();else draw();}};})();
