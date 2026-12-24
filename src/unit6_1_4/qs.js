/* ================= 비와 비율: 수 도구와 문제 ================= */
const pkN=a=>a[ri(0,a.length-1)],gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(a,b)=>`<span class="fr5"><i>${a}</i><i>${b}</i></span>`,nz=x=>String(+x.toFixed(4));
const O3=(A,L)=>{const s=[A];L.forEach(x=>{if(s.length<3&&x&&!s.includes(x))s.push(x);});return shufA(s);};
/* 비를 읽는 말. a : b 에서 b 가 기준. 돌려주는 말 끝은 '비' */
const RW=(p,q,f)=>f===0?`${jo(p,'과','와')} ${q}의 비`:f===1?`${p}의 ${q}에 대한 비`:`${q}에 대한 ${p}의 비`;
const FR=['딸기','귤','포도','키위'];
const PRS=[['딸기','귤','개'],['포도','키위','개'],['여자','남자','명'],['로봇','비행기','대'],['별','달','개'],['사탕','초콜릿','개']];
const pcs=(a,b)=>a/b*100;
const mkQ=(kd,D)=>{let z;
  if(kd==='ra'){let a,b;do{a=ri(1,[7,9,15][D]);b=ri(2,[7,9,15][D]);}while(a===b||gcd(a,b)>1);const f=D?ri(1,2):ri(0,2);if(ri(0,2)||!D){const [p,q,u]=pkN(PRS);z={h:`<small>${p} ${a}${u}, ${q} ${b}${u}</small>${RW(p,q,f)}`,hint:f?`<b>${q}에 대한</b>이라고 했으니 ${q}가 기준! 기준은 <b>오른쪽</b>에 써요.`.replace(`${q}가`,jo(q,'이','가')):'말한 <b>차례대로</b> 써요. 뒤에 오는 것이 기준!'};}else z={h:f===1?`${a}의 ${b}에 대한 비`:`${b}에 대한 ${a}의 비`,hint:`<b>${b}에 대한</b>이니까 ${jo(b,'이','가')} 기준! 기준은 <b>오른쪽</b>에 써요.`};z.A=`${a} : ${b}`;z.L=shufA([`${b} : ${a}`,ri(0,1)?`${a} : ${a+b}`:`${a+b} : ${b}`]);if(z.L[0]!==`${b} : ${a}`)z.L.reverse();z.why=`기준량 ${jo(b,'을','를')} 오른쪽에 써서 <b>${z.A}</b>`;z.t='비';}
  else if(kd==='rt'){const b=pkN([[2,4,5,10],[4,5,10,20],[8,20,25,50]][D]);let a;do a=ri(1,b-1);while(gcd(a,b)>1);const f=ri(0,2),h=f?`${b}에 대한 ${a}의 비율`:`${a} : ${b}의 비율`;if(D?!ri(0,2):ri(0,1)){z={h:h+'<small>분수로</small>',A:fr(a,b),L:[fr(b,a),fr(a,a+b)],hint:`비율은 <b>비교하는 양 ÷ 기준량</b>. 기준량이 아래로!`,why:`기준량 ${jo(b,'이','가')} 분모, <b>${a} ÷ ${b}</b>`};}else{const A=nz(a/b);z={h:h+'<small>소수로</small>',A,L:shufA([nz(a/b/10),nz(a/b*10),`${a}.${b}`,nz(Math.min(.95,a/b+.1))]).filter(x=>x!==A),hint:`${a} ÷ ${jo(b,'을','를')} 계산해요.`,why:`${a} ÷ ${b} = <b>${A}</b>`};}z.t='비율';}
  else if(kd==='pc'){const f=ri(0,D?3:1);if(f===1){let p;do p=ri(D?1:2,99);while(!D&&p%10||p===100);const A=p+'%',s=nz(p/100);z={h:`비율 ${jo(s,'은','는')} 몇 %?`,A,L:shufA([nz(p/10)+'%',s+'%',p*10+'%']),hint:'비율에 <b>100</b>을 곱하면 백분율!',why:`${s} × 100 = <b>${p}</b>, 그래서 ${p}%`};}
    else if(f===3){let p;do p=ri(3,97);while(p%10===0);z={h:`${jo(p+'%','을','를')} 소수로 나타내면?`.replace('%를','%를').replace('%을','%를'),A:nz(p/100),L:shufA([nz(p/10),nz(p/1000)]),hint:`${p}%는 100칸 중 <b>${p}칸</b>!`,why:`${p} ÷ 100 = <b>${nz(p/100)}</b>`};}
    else{const b=pkN([[2,4,5,10],[4,5,20,25],[8*5,20,25,50]][D]);let a;do a=ri(1,b-1);while(D<2&&gcd(a,b)>1||a*100%b);const p=a*100/b;z={h:f===2?`${b}칸 중 ${a}칸을 칠했어요. 몇 %?`:`${fr(a,b)} 은 몇 %?`,A:p+'%',L:shufA([a+'%',100-p+'%',(a<10&&b<10?a*10+b:a*10)+'%']).filter(x=>x!==p+'%'&&parseFloat(x)<=100),hint:`${b}칸이 <b>100칸</b>이 되려면 ${100/b}배!`.replace(/(\d+\.\d+)배/,'$1배'),why:`${a} ÷ ${b} × 100 = <b>${p}%</b>`};}z.t='백분율';}
  else{const f=pkN(D?[0,1,2,3,4,5]:[1,2,3,4]);
    if(f===0||f===4){const sp=f===4,k=sp?ri(2,5):pkN([2,4,5,8]),q=sp?ri(4,[9,12,19][D])*10:ri(12,[20,40,90][D])*10,a=k*q;z={h:sp?`${a} km를 ${k}시간에 갔어요. 걸린 시간에 대한 간 거리의 비율은?`:`넓이 ${k} km²에 ${a}명이 살아요. 넓이에 대한 인구의 비율은?`,A:String(q),L:shufA([String(q+10),String(q*10),String(a-k)]),hint:sp?'거리 ÷ 시간, <b>1시간</b>에 간 거리!':'인구 ÷ 넓이, <b>1 km²</b>에 사는 사람 수!',why:`${a} ÷ ${k} = <b>${q}</b>`,t:'비율의 활용'};}
    else if(f===1){const P=pkN([5000,8000,10000,20000,D?12000:4000]),p=pkN(D?[10,15,20,25,30,35,40]:[10,20,25,50]),c=P*p/100;z={h:`${P}원짜리 우주 피자를 ${P-c}원에 팔아요. 할인율은?`,A:p+'%',L:[100-p+'%',shufA([p+5+'%',p*2+'%'])[0]],hint:`깎아 준 돈은 ${P-c}원이 아니라 <b>${c}원</b>! ${c} ÷ ${P}`,why:`${c} ÷ ${P} × 100 = <b>${p}%</b>`,t:'백분율의 활용'};if(p===50)z.L=['5%','20%'];}
    else if(f===2){const n=pkN(D?[25,40,50,200]:[10,20,25,50]);let a;do a=ri(2,n-1);while(a*100%n||a*2===n);const p=a*100/n;z={h:ri(0,1)?`${n}명이 투표해 미르가 ${a}표를 얻었어요. 득표율은?`:`슛 ${n}번 중 ${a}번 성공했어요. 성공률은?`,A:p+'%',L:shufA([a+'%',100-p+'%',n-a+'%']).filter(x=>x!==p+'%'),hint:`전체 ${jo(n,'이','가')} 기준! ${a} ÷ ${n} × 100`,why:`${a} ÷ ${n} × 100 = <b>${p}%</b>`,t:'백분율의 활용'};}
    else{const n=pkN([200,400,500,D?250:300]),p=pkN(D?[4,8,12,16,24,30]:[10,20,30,40]),a=n*p/100;z={h:`딸기 원액 ${a} mL로 주스 ${n} mL를 만들었어요. 원액의 비율은 몇 %?`,A:p+'%',L:shufA([a+'%',p*2+'%',100-p+'%',p+5+'%']).filter(x=>x!==p+'%'),hint:`주스 전체 ${n} mL가 기준! ${a} ÷ ${n} × 100`,why:`${a} ÷ ${n} × 100 = <b>${p}%</b>`,t:'백분율의 활용'};}}
  z.kd=kd;z.o=O3(z.A,z.L);return z;};
const cQ=(k,D)=>{let z;do z=mkQ(k,D);while(z.o.length<3);return {type:z.t,text:`<span class="wq rq6">${z.h}</span>`,opts:z.o,ans:z.o.indexOf(z.A),hint:z.hint,why:()=>z.why};};
const QG={ra:D=>cQ('ra',D),rt:D=>cQ('rt',D),pc:D=>cQ('pc',D),life:D=>cQ('life',D)};
const QALL=['ra','rt','pc','life'];
const DIFF=[{n:'쉬움',d:'비와 쉬운 비율'},{n:'보통',d:'에 대한, 백분율'},{n:'어려움',d:'헷갈리는 비율'}];
const SCN5={grp:'모둠이 늘어도 빵이 우주인의 세 배인 장면',bi:'딸기 세 개와 귤 두 개로 비를 쓰는 장면',flag:'크기가 다른 두 깃발의 비율이 같은 장면',hund:'백 칸 벽에 색칠한 칸을 세는 장면',car:'두 우주선이 한 시간에 간 거리를 견주는 장면',mix:'두 주스의 진하기를 견주는 장면'};
/* 과일 모형: 0 딸기 1 귤 2 포도 3 키위 */
const FC=[0xff4a62,0xffa02e,0x9a5cf0,0x7fc84a];
const Fruit6=(X,k)=>{const {T,v}=X,g=new T.Group(),{se,toon}=v;if(k===0){const m=se(.82,.98,.82,toon(FC[0]),0,0,0,g,true,2.1);for(let i=0;i<12;i++){const a=i*2.4,y=-.3+(i%4)*.18,r=.4*Math.sqrt(1-Math.pow(y/.5,2)*.8);se(.06,.09,.04,toon(0xffe27a),Math.cos(a)*r,y,Math.sin(a)*r,g,false,2);}for(let i=0;i<5;i++){const a=i/5*6.283,l=se(.36,.09,.17,toon(0x4fb04a),Math.cos(a)*.2,.46,Math.sin(a)*.2,g,false,2);l.rotation.y=-a;}}
  else if(k===1){se(.94,.86,.94,toon(FC[1]),0,0,0,g,true,2);se(.13,.12,.13,toon(0x4f8a3a),0,.42,0,g,false,2);const l=se(.36,.07,.2,toon(0x5fb84a),.18,.46,0,g,false,2);l.rotation.z=.3;}
  else if(k===2){[[0,-.38,0],[-.2,-.12,.1],[.2,-.12,.1],[0,-.12,-.2],[-.3,.18,.05],[.3,.18,.05],[0,.18,.28],[0,.2,-.26]].forEach(p=>se(.42,.42,.42,toon(FC[2]),...p,g,true,2));v.rb(.08,.3,.08,.02,toon(0x6a4a2a),0,.48,0,g);}
  else{se(1.02,.8,.8,toon(0x8a6a3a),0,0,0,g,true,2.1);const d=(r,c,x)=>{const m=new T.Mesh(new T.CircleGeometry(r,26),toon(c));m.position.set(0,0,x);g.add(m);};d(.37,0x9fe05a,.405);d(.13,0xf4ffd8,.41);for(let i=0;i<9;i++){const a=i/9*6.283;se(.045,.07,.03,toon(0x1b1d20),Math.cos(a)*.21,Math.sin(a)*.21,.41,g,false,2);}}return g;};
