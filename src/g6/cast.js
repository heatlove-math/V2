/* ================= 6학년: 메카 함대 옷장과 등장인물 (5학년 틀 위에 갈아 끼운다) ================= */
OUT5.splice(0,OUT5.length,{id:'suit',n:'기본 슈트',p:0},{id:'pilot',n:'조종사복',p:0},{id:'engineer',n:'정비복',p:10},{id:'captain',n:'함장 제복',p:15});
HAT5.splice(0,HAT5.length,{id:'none',n:'없음',p:0},{id:'headset',n:'통신기',p:0},{id:'goggles',n:'고글',p:0},{id:'phones',n:'헤드폰',p:0},{id:'cap',n:'야구 모자',p:0},{id:'ribbon',n:'리본',p:8},{id:'beanie',n:'털모자',p:8},{id:'crown',n:'왕관',p:40},...HATX);
GLS5.splice(0,GLS5.length,{id:'none',n:'없음',p:0},{id:'visor',n:'빛 바이저',p:0},{id:'round',n:'동그란 안경',p:0},{id:'square',n:'뿔테 안경',p:8},{id:'sun',n:'선글라스',p:12},{id:'mono',n:'외알 안경',p:15},...GLSX);
ACC5.splice(0,ACC5.length,{id:'none',n:'없음',p:0},{id:'badge',n:'별 배지',p:0},{id:'scarf',n:'목도리',p:8},{id:'bag',n:'어깨 가방',p:10},{id:'pack',n:'배낭',p:14},{id:'wings',n:'날개',p:40},...ACCX);
/* 메카 장비: 기본 슈트 위에 하나씩 장착한다. 단원의 임무를 마치면 그 단원 장비를 한 개씩 받고, 다른 장비는 별로 살 수 있다 */
const GSET6=[['mechC',0],['mechP',10],['mechR',12],['mechE',16],['mechN',20],['mechB',14],['mechI',18],['mechO',14],['mechS',24]],GR6=[
  {q:'he',n:'투구',i:0,L:['기사 투구','고속 투구','꽃잎 투구','중장갑 투구','잠입 투구','맹수 투구','수정 투구','바다 투구','태양 투구'],X:[['anten','외계 더듬이',6],['uni','유니콘 뿔',10],['mage','별 마법 관',12],['dome','우주 유리 헬멧',14]]},{q:'ar',n:'갑옷',i:2,L:['기사 갑옷','고속 갑옷','수호 갑옷','드럼통 갑옷','잠입 갑옷','맹수 갑옷','수정 갑옷','조개 갑옷','태양 갑옷']},{q:'lg',n:'팔다리',i:1,L:['기사 팔다리','고속 팔다리','수호 팔다리','거인 팔다리','잠입 팔다리','맹수 발톱','수정 팔다리','지느러미 팔다리','태양 팔다리']},
  {q:'sh',n:'방패',i:3,L:['기사 방패','날쌘 방패','하트 방패','철벽 방패','육각 방패','맹수 방패','눈꽃 방패','조개 방패','태양 방패'],X:[['lid','냄비 뚜껑',5],['cookie','쿠키 방패',8],['pizza','피자 방패',10],['clock','시계 방패',10],['turtle','거북 등딱지',12]]},
  {q:'wp',n:'무기',i:4,L:['빛 검','번개 창','별빛 봉','로켓 망치','초승달 검','맹수 도끼','얼음 활','삼지창','태양 대검'],X:[['pencil','거대 연필',6],['net','잠자리채',6],['ruler','눈금 자 검',8],['brush','마법 붓',8],['lolli','사탕 봉',10],['glove','거대 주먹',14]]},
  {q:'bk',n:'등 장비',i:5,L:['빛 날개','제트 날개','꽃잎 날개','기계 팔','쌍칼과 드론','맹수 갈기','수정 날개','공기통과 지느러미','태양 고리'],X:[['hero','영웅 망토',8],['plane','비행기 날개',10],['rocket','로켓 배낭',12],['bee','벌 날개',12],['saturn','행성 고리',16]]}];
/* 2학기: 새 기본 옷과 새 메카 아홉 벌 */
if(TERM2){OUT5.splice(1,OUT5.length,{id:'explorer',n:'행성 탐사복',p:0},{id:'varsity',n:'함대 점퍼',p:0},{id:'royal',n:'사령관 제복',p:15});HAT5.splice(2,HAT5.length,...W2H);GLS5.splice(1,GLS5.length,...W2G);ACC5.splice(1,ACC5.length,...W2A);
  const M2=[['mechG',0,'은하'],['mechJ',10,'정글'],['mechK',12,'소방'],['mechM',16,'솜사탕'],['mechT',20,'번개'],['mechV',14,'불사조'],['mechW',18,'바람'],['mechX',14,'흑기사'],['mechZ',24,'오로라']],W=['대검','도끼','망치','활','창','검','초승달 검','검','삼지창'],B=['고리','갈기','기계 팔','수정 날개','제트 날개','날개','쌍칼과 드론','날개','공기통'];
  GSET6.splice(0,GSET6.length,...M2.map(([i,p])=>[i,p]));GR6.forEach(s=>{s.L=M2.map(([,,n],k)=>n+' '+(s.q==='wp'?W[k]:s.q==='bk'?B[k]:s.n));});}
GR6.forEach(s=>{s.o=[{id:'none',n:'없음',p:0},...GSET6.map(([id,p],k)=>({id,n:s.L[k],p:p||8})),...(s.X||[]).map(([id,n,p])=>({id,n,p}))];});
/* 받는 차례: 첫 개념, 첫 게임, 둘째 게임, 셋째 개념, 셋째 게임, 마지막 대결 */
const Gear6={get un(){return +UNIT_KEY.split('-')[2];},set(){return GSET6[(this.un-1)%GSET6.length][0];},
  at(){const m=STAGES.filter(s=>s.type==='man'),g=STAGES.filter(s=>s.type==='game');return [m[0],g[0],g[1],m[2]||m[1],g[2],STAGES.find(s=>s.type==='boss')];},
  from(q,id){if(id!==this.set())return null;const s=GR6.find(o=>o.q===q);return this.at()[s.i]||null;},
  own(p,q,id){return id==='none'||p.owned.includes('6'+q+id);},
  grant(p,r){const id=this.set(),A=this.at(),out=[];GR6.slice().sort((a,b)=>a.i-b.i).forEach(s=>{const st=A[s.i];if(!st||!((r||{})[st.id]>0)||this.own(p,s.q,id))return;p.owned.push('6'+s.q+id);const n=s.o.find(o=>o.id===id).n,l=p.look6;if(l&&(l[s.q]||'none')==='none')wear6(l,s.q,id);out.push([s,n]);});return out;}};
/* 갑옷과 팔다리는 기본 슈트 위에, 투구는 모자 대신, 등 장비는 배낭·날개 대신 */
addHero5();const BACK6=['pack','wings','cape','guitar','butterfly',...HEROK.map(k=>'hz'+k)];
function wear6(l,q,x){l[q]=x;if(x!=='none'){if(q==='ar'||q==='lg')l.o='suit';if(q==='he')l.hat='none';if(q==='bk'&&BACK6.includes(l.acc))l.acc='none';}
  if(q==='o'&&x!=='suit')l.ar=l.lg='none';if(q==='hat'&&x!=='none')l.he='none';if(q==='acc'&&BACK6.includes(x))l.bk='none';return l;}
const gear6=l=>{const o={};GR6.forEach(s=>o[s.q]=l[s.q]||'none');return o;};
Object.assign(CAST5,{tori:{k:'dragon',o:'suit',f:'calm',idle:'hips',hands:['fist','grip'],look:{gear:{ar:'mechC',lg:'mechC',he:'mechC',bk:'mechC'}}},mau:{k:'rat',o:'suit',f:'calm',idle:'stand',look:{color:0x7a5ae0,gear:{lg:'mechN',bk:'mechN'}}},hoya:{k:'horse',o:'suit',f:'smile',idle:'hips',hands:['fist','fist'],look:{color:0x18b3b0,gear:{ar:'mechP',lg:'mechP'}}},grim:{k:'cat',o:'mechN',f:'cool',idle:'trick',hands:['open','rest'],look:{color:0xc01f45,hat:'crown'}}});
const GI6={"he": "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M16 3C8 3 5 9 5 16v7l6 5v-9l-3-3h16l-3 3v9l6-5v-7C27 9 24 3 16 3zM14 19h4v8h-4z\"/></svg>", "ar": "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M4 7l7-3c1 3 9 3 10 0l7 3-2 8-4-1v12l-6 3-6-3V14l-4 1z\"/></svg>", "lg": "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M11 3h9l-1 14 7 5c2 2 2 6 1 6H10z\"/></svg>", "sh": "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M16 2l11 4v9c0 8-6 12-11 15C11 27 5 23 5 15V6z\"/></svg>", "wp": "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M28 3l-2 7L13 22l3 3-2 2-4-3-5 5-2-2 5-5-3-4 2-2 3 3L22 6z\"/></svg>", "bk": "<svg viewBox=\"0 0 32 32\" fill=\"currentColor\"><path d=\"M15 26c-1-8-5-13-13-19 1 4 1 6 3 8-1 0-2 0-2-1 1 4 3 6 5 7l-2 0c2 3 5 4 9 5zm2 0c1-8 5-13 13-19-1 4-1 6-3 8 1 0 2 0 2-1-1 4-3 6-5 7l2 0c-2 3-5 4-9 5z\"/></svg>"};
