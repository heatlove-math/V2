/* ================= 평면도형 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)];
/* 모눈 위 도형 셈 */
const Geo={
  kn:{rt:'직각삼각형',rect:'직사각형',sq:'정사각형',tri:'삼각형',quad:'사각형',poly:'다각형'},
  clean(p){let q=p.filter((a,i)=>{const b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>1e-6;});return q.filter((b,i)=>{const a=q[(i+q.length-1)%q.length],c=q[(i+1)%q.length];return Math.abs((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))>1e-6;});},
  cos(p,i){const n=p.length,b=p[i],a=p[(i+n-1)%n],c=p[(i+1)%n],x=[a[0]-b[0],a[1]-b[1]],y=[c[0]-b[0],c[1]-b[1]];return (x[0]*y[0]+x[1]*y[1])/(Math.hypot(...x)*Math.hypot(...y));},
  right(p){return p.map((_,i)=>i).filter(i=>Math.abs(Geo.cos(p,i))<1e-6);},
  len(p,i){const a=p[i],b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1]);},
  area(p){let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1];});return s/2;},
  kind(p){p=Geo.clean(p);const r=Geo.right(p).length;if(p.length===3)return r?'rt':'tri';if(p.length===4){if(r===4)return Math.abs(Geo.len(p,0)-Geo.len(p,1))<1e-6?'sq':'rect';return 'quad';}return 'poly';},
  /* k 라고 불러도 되는가: 정사각형은 직사각형이기도 하다 */
  is(p,k){const q=Geo.kind(p);return k==='ra'?Geo.right(p).length>0:q===k||(k==='rect'&&q==='sq');},
  /* 눈으로 헷갈리지 않을 만큼 뚜렷한가 */
  clear(p){return p.every((_,i)=>{const c=Math.abs(Geo.cos(p,i));return c<1e-6||(c>.24&&c<.95);});},
  /* 모양 하나: 기울어진 것도 모눈 위에 정확히 */
  shp(k,D=1){for(let g=0;g<900;g++){const [a,b]=D?pkN([[1,0],[2,1],[1,2],[3,1],[1,0],[1,3]]):[1,0],m=ri(1,4),n=ri(1,4),s=Math.hypot(a,b),U=[a*m,b*m],V=[-b*n,a*n];let p;
      if(k==='rt'){if(m===n&&!D)continue;p=[[0,0],U,V];}else if(k==='sq'){if(m<2)continue;p=[[0,0],U,[U[0]-b*m,U[1]+a*m],[-b*m,a*m]];}else if(k==='rect'){if(m===n||m*s<1.4||n*s<1.4||Math.max(m,n)>3*Math.min(m,n))continue;p=[[0,0],U,[U[0]+V[0],U[1]+V[1]],V];}
      else if(k==='tri'){p=[[0,0],[ri(2,6),ri(-1,2)],[ri(-1,5),ri(2,6)]];if(Geo.right(p).length)continue;}
      else if(k==='para'){const w=ri(2,4),x=pkN([-2,-1,1,2]),h=ri(2,4);p=[[0,0],[w,0],[w+x,h],[x,h]];}
      else if(k==='trap'){const w=ri(3,5),h=ri(2,4),t=ri(1,w-1);p=[[0,0],[w,0],[t,h],[0,h]];}
      else if(k==='quad'){p=[[0,0],[ri(3,5),ri(-1,1)],[ri(3,5),ri(3,5)],[ri(-1,1),ri(2,4)]];if(Geo.right(p).length)continue;}
      if(p.length!==(k==='rt'||k==='tri'?3:4)||Geo.clean(p).length!==p.length||!Geo.clear(p)||Math.abs(Geo.area(p))<1.9)continue;const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);if(Math.max(...xs)-Math.min(...xs)>9||Math.max(...ys)-Math.min(...ys)>9)continue;if(Geo.area(p)<0)p.reverse();
      /* 돌려 놓기 */const r=ri(0,3);return p.map(([x,y])=>r===0?[x,y]:r===1?[-y,x]:r===2?[-x,-y]:[y,-x]);}return [[0,0],[3,0],[0,2]];},
  /* 가로 w 세로 h 상자에 맞춤 */
  fit(p,cx,cy,w,h){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.min(w/(x1-x0),h/(y1-y0));return p.map(([x,y])=>[cx+(x-(x0+x1)/2)*s,cy-(y-(y0+y1)/2)*s]);}};
const PC=['#ff9ab8','#8fd4ff','#ffd66a','#9fe6b0','#c8b0ff','#ffb888'];
const pS=p=>p.map(q=>q.map(z=>z.toFixed(1)).join(',')).join(' ');
/* 직각 표시 */
const raS=(p,i,s=13,c='#e0304a')=>{const n=p.length,b=p[i],u=q=>{const x=q[0]-b[0],y=q[1]-b[1],l=Math.hypot(x,y);return [x/l*s,y/l*s];},a=u(p[(i+n-1)%n]),d=u(p[(i+1)%n]);return `<path d="M${b[0]+a[0]} ${b[1]+a[1]}L${b[0]+a[0]+d[0]} ${b[1]+a[1]+d[1]}L${b[0]+d[0]} ${b[1]+d[1]}" fill="none" stroke="${c}" stroke-width="3.500" stroke-linejoin="round"/>`;};
const polyS=(p,c,o={})=>`<g><polygon points="${pS(p.map(([x,y])=>[x+2.5,y+4]))}" fill="#1b1d40" opacity=".18" stroke="#1b1d40" stroke-width="3" stroke-linejoin="round"/><polygon points="${pS(p)}" fill="${Pic.f(c,.55)}" stroke="${Pic.K}" stroke-width="3.400" stroke-linejoin="round" ${o.a||''}/>${o.ra?Geo.right(p.map(([x,y])=>[x,-y])).map(i=>raS(p,i)).join(''):''}</g>`;
const tx=(t,x,y,f=20,c='#1b1d40',st=1)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Jua" font-size="${f}" fill="${c}" ${st?'stroke="#fffdf6" stroke-width="5" paint-order="stroke" stroke-linejoin="round"':''}>${t}</text>`;
const svgB=(w,h,s,x='')=>`<svg class="gs3" viewBox="0 0 ${w} ${h}" ${x}>${Pic.paper(w,h)}${s}</svg>`;
/* 도형 여러 개를 가 나 다 이름표와 함께 */
const NM3=['가','나','다','라','마','바'],HG=['ㄱ','ㄴ','ㄷ','ㄹ','ㅁ','ㅂ','ㅅ','ㅇ','ㅈ','ㅊ'];
const rowS=(L,o={})=>{const n=L.length,w=n>4?3:n,cw=300/w,R=Math.ceil(n/w),ch=o.ch||104;return svgB(300,R*ch+10,L.map((p,i)=>{const cx=cw*(i%w+.5),cy=ch*(Math.floor(i/w))+ch/2-4;return polyS(Geo.fit(p,cx,cy,cw-34,ch-42),PC[i%6],o.ra?{ra:1}:{})+tx(NM3[i],cx,cy+ch/2-5,18);}).join(''));};
/* 선 그림. e: [ㄱ 쪽으로 늘임, ㄴ 쪽으로 늘임] */
const lnS=(a,b,e,n=['ㄱ','ㄴ'],o={})=>{const W=300,H=o.h||110,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),far=(p,s)=>{let k=0;for(;;){const x=p[0]+s*dx/l*k,y=p[1]+s*dy/l*k;if(x<10||x>W-10||y<10||y>H-10)return [x,y];k+=1;}},A=e[0]?far(a,-1):a,B=e[1]?far(b,1):b,nx=-dy/l*20,ny=dx/l*20,q=ny<0?-1:1;return svgB(W,H,`<path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}" stroke="#a8244e" stroke-width="8" stroke-linecap="round"/><path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}" stroke="#ff6f9a" stroke-width="4" stroke-linecap="round"/>`+[a,b].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${Pic.b('#5a48c0')}" stroke="${Pic.K}" stroke-width="2.200"/>`+tx(n[i],p[0]+nx*q,p[1]+ny*q,22)).join(''),o.x||'');};
/* 각 그림: p[1] 이 꼭짓점 */
const anS=(p,n,o={})=>{const b=p[1],L=[p[0],p[2]].map(q=>{const x=q[0]-b[0],y=q[1]-b[1],l=Math.hypot(x,y);return [b[0]+x/l*(l+26),b[1]+y/l*(l+26),x/l,y/l];});const lab=(q,t,s)=>{const i=q===p[0]?0:1,v=L[i],w=L[1-i],nx=-v[3],ny=v[2],k=(nx*w[2]+ny*w[3])>0?-1:1;return tx(t,q[0]+nx*20*k,q[1]+ny*20*k,22);},m=[L[0][2]+L[1][2],L[0][3]+L[1][3]],ml=Math.hypot(...m)||1;return svgB(300,o.h||130,`<path d="M${L[0][0]} ${L[0][1]}L${b[0]} ${b[1]}L${L[1][0]} ${L[1][1]}" fill="none" stroke="#3a7ae0" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`+(o.ra?raS([p[0],b,p[2]],1,16):`<path d="M${b[0]+L[0][2]*24} ${b[1]+L[0][3]*24}A24 24 0 0 ${L[0][2]*L[1][3]-L[0][3]*L[1][2]>0?1:0} ${b[0]+L[1][2]*24} ${b[1]+L[1][3]*24}" fill="none" stroke="#e0457a" stroke-width="4"/>`)+p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="8.500" fill="${Pic.b('#5a48c0')}" stroke="${Pic.K}" stroke-width="2.200"/>`).join('')+lab(p[0],n[0])+lab(p[2],n[2])+tx(n[1],b[0]-m[0]/ml*22,b[1]-m[1]/ml*22,22));};
const TYP=['선분, 반직선, 직선','각','직각','직각삼각형','직사각형','정사각형'];
const mkO=(type,text,A,L,hint,why)=>{const o=shufA([A,...L]);return {type,text,opts:o,ans:o.indexOf(A),hint,why:()=>why};};
const wn=w=>`<span class="wq">${w}</span>`;
const cntO=(n,u,m=6)=>{const s=[n];shufA([n-1,n+1,n+2,n-2]).forEach(x=>{if(s.length<3&&x>=0&&x<=m&&!s.includes(x))s.push(x);});return s.slice(1).map(x=>x+u);};
const QG={
  ln1(){const [x,y]=pkN([['ㄱ','ㄴ'],['ㄷ','ㄹ'],['ㅁ','ㅂ']]),k=ri(0,3),e=[[0,0],[0,1],[1,0],[1,1]][k],N=[`선분 ${x}${y}`,`반직선 ${x}${y}`,`반직선 ${y}${x}`,`직선 ${x}${y}`],a=[ri(70,105),ri(40,72)],b=[ri(195,230),ri(40,72)];return mkO(TYP[0],lnS(a,b,e,[x,y])+wn('이 선의 이름은 무엇일까요?'),N[k],k===1||k===2?[N[3-k],pkN([N[0],N[3]])]:shufA(N.filter((_,i)=>i!==k)).slice(0,2),'점에서 멈추면 끝, 점을 지나 뻗으면 끝없이 이어져요.',['두 점에서 딱 멈췄으니 <b>선분</b>','','','양쪽으로 끝없이 뻗었으니 <b>직선</b>'][k]||`점 ${k===1?x:y}에서 시작해 점 ${k===1?y:x} 쪽으로 뻗었으니 <b>${N[k]}</b>`);},
  ln2(){const k=ri(0,2),N=['선분','반직선','직선'];return mkO(TYP[0],wn(['두 점을 <b>곧게 이은</b> 선은?','한 점에서 시작해 <b>한쪽으로 끝없이</b> 늘인 곧은 선은?','선분을 <b>양쪽으로 끝없이</b> 늘인 곧은 선은?'][k]),N[k],N.filter((_,i)=>i!==k),'끝이 몇 군데 있는지 생각해요.',['끝이 두 군데 있는 곧은 선은 <b>선분</b>','시작하는 점이 하나인 곧은 선은 <b>반직선</b>','시작도 끝도 없는 곧은 선은 <b>직선</b>'][k]);},
  ln3(){const [x,y]=pkN([['ㄱ','ㄴ'],['ㄷ','ㄹ']]),k=ri(0,1);return mkO(TYP[0],lnS([80,60],[215,46],k?[1,0]:[0,1],[x,y])+wn('이 반직선이 <b>시작하는 점</b>은?'),`점 ${k?y:x}`,[`점 ${k?x:y}`,'시작하는 점이 없어요'],'선이 멈춘 쪽이 시작하는 점이에요.',`점 ${k?y:x}에서 시작해 한쪽으로만 뻗었어요. 그래서 <b>반직선 ${k?y+x:x+y}</b>`);},
  an1(){const n=pkN([['ㄱ','ㄴ','ㄷ'],['ㄹ','ㅁ','ㅂ'],['ㄷ','ㄴ','ㄱ']]),p=pkN([[[70,36],[120,104],[225,96]],[[90,30],[90,100],[215,92]],[[215,34],[95,96],[230,102]],[[60,60],[165,104],[238,48]]]);const f=ri(0,1)?1:0;if(f)return mkO(TYP[1],anS(p,n)+wn('이 각의 <b>꼭짓점</b>은?'),`점 ${n[1]}`,[`점 ${n[0]}`,`점 ${n[2]}`],'두 변이 만나는 점을 찾아요.',`두 반직선이 만나는 점이 꼭짓점! <b>점 ${n[1]}</b>`);return mkO(TYP[1],anS(p,n)+wn('이 각을 바르게 읽은 것은?'),`각 ${n.join('')}`,[`각 ${n[1]}${n[0]}${n[2]}`,`각 ${n[0]}${n[2]}${n[1]}`],'<b>꼭짓점</b>이 가운데에 오도록 읽어요.',`꼭짓점 ${n[1]}이 가운데! <b>각 ${n.join('')}</b>`.replace(/(꼭짓점 [ㄱ-ㅎ])이/,'$1 자리가'));},
  an2(D){const k=ri(0,2),N=[3,4,5+(D>1?ri(0,1):0)][k],p=N===3?Geo.shp('tri'):N===4?Geo.shp(pkN(['para','quad','trap'])):[...Array(N)].map((_,i)=>[Math.cos(i/N*6.283+1.57)*3,Math.sin(i/N*6.283+1.57)*3]);return mkO(TYP[1],svgB(300,130,polyS(Geo.fit(p,150,65,170,96),PC[ri(0,5)]))+wn('이 도형 안에는 각이 모두 몇 개 있을까요?'),N+'개',cntO(N,'개',9),'모퉁이를 하나씩 짚어 세어요.',`모퉁이가 ${N}군데이니 각도 <b>${N}개</b>`);},
  ra(D){let p;for(;;){const k=pkN(['rt','trap','rect','sq','quad','para','tri',...(D?['pent','pent','L']:[])]);p=k==='pent'?[[0,0],[4,0],[4,3],[2,5],[0,3]]:k==='L'?[[0,0],[5,0],[5,2],[2,2],[2,5],[0,5]]:Geo.shp(k,D);if(k!=='L')break;break;}const L=p.length===6,n=L?5:Geo.right(p).length;const f=Geo.fit(p,150,68,190,100);return mkO(TYP[2],svgB(300,136,polyS(f,PC[ri(0,5)]))+wn(`이 도형에서 직각은 모두 몇 개일까요?${L?' (안쪽 각만 세어요)':''}`),n+'개',cntO(n,'개'),'삼각자의 직각 부분을 모퉁이마다 대어 봐요.',n?`삼각자에 꼭 맞는 모퉁이가 <b>${n}개</b>`:'삼각자에 꼭 맞는 모퉁이가 없어요. <b>0개</b>');},
  one(k,D,t,w){const dc=k==='rt'?['tri','tri','tri']:k==='rect'?['para','trap','quad']:['rect','para','rect'],L=[Geo.shp(k,D),...dc.map(q=>Geo.shp(q,D))].slice(0,3),o=shufA([0,1,2]),A=o.indexOf(0);return {type:t,text:rowS(o.map(i=>L[i]),{ch:112})+wn(`<b>${Geo.kn[k]}</b>은 어느 것일까요?`),opts:['가','나','다'],ans:A,hint:w,why:()=>`${w} 그래서 <b>${NM3[A]}</b>`};},
  rt(D){return this.one('rt',D,TYP[3],'한 각이 <b>직각</b>인 삼각형이에요.');},
  rc(D){return this.one('rect',D,TYP[4],'<b>네 각이 모두 직각</b>인 사각형이에요.');},
  sq(D){return this.one('sq',D,TYP[5],'네 각이 모두 직각이고 <b>네 변의 길이가 모두 같아요.</b>');},
  sd(D){const f=ri(0,1),a=ri(4,9+D*3),b=ri(2,a-1);if(f){const A=a*4;return mkO(TYP[5],svgB(300,150,polyS([[95,20],[205,20],[205,130],[95,130]],PC[1],{ra:1})+tx(a+' cm',150,14+4,18)+'')+wn('정사각형의 네 변의 길이를 모두 더하면 몇 cm일까요?'),A+' cm',[a*2+' cm',a*4+a+' cm'],'네 변의 길이가 모두 같아요.',`${a}+${a}+${a}+${a} = <b>${A} cm</b>`);}
    return mkO(TYP[4],svgB(300,140,polyS([[70,28],[230,28],[230,112],[70,112]],PC[3],{ra:1})+tx(a+' cm',150,18,18)+tx(b+' cm',40,70,18)+tx('□ cm',258,70,18,'#e0304a')+tx('',150,126,18))+wn('직사각형이에요. □에 알맞은 수는?'),String(b),[String(a),String(a+b)],'<b>마주 보는</b> 두 변의 길이가 같아요.',`마주 보는 변의 길이가 같으니 <b>${b}</b>`);},
  tf(D){const L=[['정사각형은 네 변의 길이가 모두 같아요.',1,5],['직각삼각형에는 직각이 3개 있어요.',0,3],['직사각형은 네 각이 모두 직각이에요.',1,4],['직선에는 끝이 두 군데 있어요.',0,0],['반직선 ㄱㄴ과 반직선 ㄴㄱ은 같은 반직선이에요.',0,0],['선분은 두 점을 곧게 이은 선이에요.',1,0],['각은 꼭짓점이 2개예요.',0,1],['정사각형은 네 각이 모두 직각이에요.',1,5],['직각삼각형은 한 각이 직각인 삼각형이에요.',1,3],['네 변의 길이가 같으면 언제나 정사각형이에요.',0,5]].slice(0,D?10:8),[t,a,k]=pkN(L),w={'직각삼각형에는 직각이 3개 있어요.':'직각은 <b>1개</b>뿐이에요.','직선에는 끝이 두 군데 있어요.':'직선은 양쪽으로 <b>끝없이</b> 이어져요.','반직선 ㄱㄴ과 반직선 ㄴㄱ은 같은 반직선이에요.':'<b>시작하는 점</b>이 달라요.','각은 꼭짓점이 2개예요.':'각의 꼭짓점은 <b>1개</b>예요.','네 변의 길이가 같으면 언제나 정사각형이에요.':'<b>네 각이 모두 직각</b>이어야 정사각형이에요.'};return {type:TYP[k],text:wn(t),opts:['맞아요','아니에요'],ans:a?0:1,hint:'뜻을 떠올려 봐요.',why:()=>w[t]||'맞는 말이에요! '+t};}};
const QALL=['ln1','ln2','ln3','an1','an2','ra','rt','rc','sq','sd','tf'];
for(const k of ['rt','rc','sq'])QG[k]=QG[k].bind(QG);
const DIFF=[{n:'쉬움',d:'반듯하게 놓인 도형'},{n:'보통',d:'기울어진 도형도 나와요'},{n:'어려움',d:'두 번 자르기, 헷갈리는 도형'}];
const SCN5={string:'두 도깨비가 끈을 팽팽하게 당겨 곧은 선을 만드는 장면',fold:'도깨비가 종이를 접어 직각을 만드는 장면'};
