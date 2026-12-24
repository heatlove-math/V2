<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
{
/* ================= 큰 수 공용 ================= */
const DG=['','일','이','삼','사','오','육','칠','팔','구'],UNIT=['','만','억','조'];
const strip=s=>(String(s).replace(/^0+/,'')||'0');
const fmt=s=>strip(s).replace(/\B(?=(\d{3})+(?!\d))/g,',');
function groups(s){s=strip(s);const p=(4-s.length%4)%4;s='0'.repeat(p)+s;const g=[];for(let i=0;i<s.length;i+=4)g.push(s.slice(i,i+4));return g;}
function grpRead(g){const P=['천','백','십',''];let r='';for(let i=0;i<4;i++){const d=+g[i];if(!d)continue;r+=(d===1&&i<3)?P[i]:DG[d]+P[i];}return r;}
function readKo(s){s=strip(s);if(s==='0')return '영';const g=groups(s),n=g.length,out=[];g.forEach((x,i)=>{let r=grpRead(x);if(!r)return;const u=UNIT[n-1-i];if(u==='만'&&r==='일')r='';out.push(r+u);});return out.join(' ');}
function mixKo(s){s=strip(s);if(s==='0')return '0';const g=groups(s),n=g.length,out=[];g.forEach((x,i)=>{const v=parseInt(x,10);if(v)out.push(v+UNIT[n-1-i]);});return out.join(' ');}
function placeName(pow){const w=['','십','백','천'][pow%4],u=UNIT[Math.floor(pow/4)];return (w+u)||'일';}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const GCOL=['#b9f28c','#8fe3ff','#ff9fcf','#ffd166'];
const $=i=>document.getElementById(i);
function randNum(n){let s=String(ri(1,9));for(let k=1;k<n;k++)s+=Math.random()<.35?'0':ri(0,9);return s;}
function moveZero(s){const z=[];for(let k=1;k<s.length;k++)if(s[k]==='0')z.push(k);if(!z.length)return changeDigit(s);const a=s.split('');const i=z[ri(0,z.length-1)];a.splice(i,1);let j;do{j=ri(1,a.length)}while(j===i);a.splice(j,0,'0');return a.join('');}
function changeDigit(s){const a=s.split('');const i=ri(Math.min(1,a.length-1),a.length-1);let d;do{d=ri(i?0:1,9)}while(String(d)===a[i]);a[i]=String(d);return a.join('');}
function addZero(s){const a=s.split('');a.splice(ri(1,a.length),0,'0');return a.join('');}
function pick3(ans,gens){const set=new Set([ans]);let g=0;while(set.size<3&&g<80){const c=gens[g%gens.length]();if(c&&strip(c)!==strip(ans)&&c[0]!=='0')set.add(c);g++;}return [...set].sort(()=>Math.random()-.5);}
function rowDigits(s,j){s=strip(s);const n=s.length;let h='<div class="crow">';for(let k=0;k<n;k++){const pow=n-1-k,c=j<0?'':(k<j?'same':k===j?'diff':'');h+=`<span class="cd ${c}">${s[k]}</span>`;if(pow%4===0&&pow>0)h+=`<span class="cd sep">${UNIT[pow/4]}</span>`;}return h+'</div>';}
function markNum(s,idx){let h='';const n=s.length;for(let k=0;k<n;k++){h+=k===idx?`<mark>${s[k]}</mark>`:s[k];const r=n-1-k;if(r>0&&r%3===0)h+=',';}return h;}
function makeQ(type,n){const s=randNum(n);
  if(type==='A'){const o=pick3(s,[()=>moveZero(s),()=>addZero(s),()=>changeDigit(s)]);return {type:'수로 쓰기',text:esc(readKo(s))+'<small>을(를) 수로 쓰면?</small>',opts:o.map(fmt),ans:o.indexOf(s),num:s,raw:o};}
  if(type==='B'){const o=pick3(s,[()=>moveZero(s),()=>changeDigit(s)]);return {type:'읽기',text:esc(fmt(s))+'<small>을(를) 바르게 읽은 것은?</small>',opts:o.map(readKo),ans:o.indexOf(s),num:s,raw:o};}
  if(type==='C'){let i;do{i=ri(0,n-2)}while(s[i]==='0');const p=n-1-i,ans=s[i]+'0'.repeat(p);const o=pick3(ans,[()=>s[i]+'0'.repeat(p+1),()=>s[i]+'0'.repeat(Math.max(0,p-1)),()=>s[i]+'0'.repeat(p+2)]);
    return {type:'자릿값',text:markNum(s,i)+'<small>에서 밑줄 친 숫자가 나타내는 값은?</small>',opts:o.map(fmt),ans:o.indexOf(ans),num:s,raw:o,pos:i};}
  if(type==='D'){n=Math.max(n,7);const s2=randNum(n),p=ri(4,n-3),st=10n**BigInt(p),a=BigInt(s2),seq=[a,a+st,a+2n*st],ans=(a+3n*st).toString();const o=pick3(ans,[()=>(a+2n*st+st*10n).toString(),()=>(a+2n*st+st/10n).toString(),()=>(a+4n*st).toString()]);
    return {type:'뛰어 세기',text:`${readKo('1'+'0'.repeat(p))}씩 뛰어 세기<small>${seq.map(x=>fmt(x.toString())).join(' → ')} → ?</small>`,opts:o.map(fmt),ans:o.indexOf(ans),num:s2,step:p,raw:o,lastv:(a+2n*st).toString()};}
  n=Math.max(n,4);const base=randNum(n),j=ri(1,Math.min(4,n-2)),ds=[0,1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5).slice(0,3);
  const arr=ds.map(d=>{const a=base.split('');a[j]=String(d);for(let k=j+1;k<n;k++)a[k]=String(ri(0,9));return a.join('');});
  const mx=arr.reduce((m,x)=>BigInt(x)>BigInt(m)?x:m);return {type:'크기 비교',text:'가장 큰 수는?',opts:arr.map(fmt),ans:arr.indexOf(mx),num:arr[0],cmp:arr,raw:arr};}
function wrongWhy(q,j,reveal){if(!q||!q.raw||j<0||j==null)return reveal?`정답은 <b>${esc(q.opts[q.ans])}</b>이에요.`:'';const x=q.raw[j],R=q.raw[q.ans];let w='';
  if(q.type==='수로 쓰기')w=`고른 <b>${fmt(x)}</b>는 '<b>${readKo(x)}</b>'라고 읽어요. 문제와 비교해 보면 다른 곳이 있어요.`;
  else if(q.type==='읽기')w=`고른 '<b>${esc(readKo(x))}</b>'는 <b>${fmt(x)}</b>를 읽은 거예요. 문제의 수 ${fmt(q.num)}과 자리마다 비교해 봐요.`;
  else if(q.type==='자릿값')w=`고른 <b>${fmt(x)}</b>는 숫자가 <b>${placeName(x.length-1)}의 자리</b>에 있을 때의 값이에요. 밑줄 친 숫자가 몇째 자리인지 오른쪽부터 세어 봐요.`;
  else if(q.type==='뛰어 세기'){const d=BigInt(x)-BigInt(q.lastv);w=`고른 수는 앞 수보다 <b>${fmt((d<0n?-d:d).toString())}</b>만큼 ${d<0n?'작아요':'커요'}. 규칙은 <b>${readKo('1'+'0'.repeat(q.step))}씩</b> 커지는 거예요.`;}
  else if(q.type==='크기 비교'){let k=0;const bg=q.raw.find(y=>BigInt(y)>BigInt(x));if(bg){while(k<x.length&&x[k]===bg[k])k++;}w=bg?`고른 <b>${fmt(x)}</b>보다 <b>${fmt(bg)}</b>가 더 커요. <b>${placeName(x.length-1-k)}의 자리</b>에서 ${x[k]} < ${bg[k]}이에요.`:'';}
  return w+(reveal?` 정답은 <b>${esc(q.opts[q.ans])}</b>이에요.`:'');}
function reviewHTML(list){if(!list||!list.length)return '<p class="revok">틀린 문제는 없었어요!</p>';return `<details class="rev"><summary>틀린 문제 다시 보기 (${list.length})</summary>${list.slice(-8).map(r=>`<div class="ri"><div class="rq">${r.q}</div><div class="ra">내 답 <s>${esc(r.mine)}</s> → 정답 <b>${esc(r.right)}</b></div>${r.why?`<div class="rw">${r.why}</div>`:''}</div>`).join('')}</details>`;}
function hintHTML(q){let h='<h3>힌트</h3>';
  if(q.type==='수로 쓰기')h+='<p>억, 만 앞에 있는 수를 4자리 칸에 하나씩 채워 보세요. 빈 자리는 <b>0</b>이에요.</p>';
  else if(q.type==='뛰어 세기')h+=`<p>${readKo('1'+'0'.repeat(q.step))}씩 뛰면 <b>${placeName(q.step)}의 자리</b> 숫자만 1씩 커져요.</p>`;
  else if(q.type==='크기 비교')h+=`<p>자릿수가 같으면 <b>가장 높은 자리부터</b> 차례로 비교해요.</p>${q.cmp.map(x=>rowDigits(x,-1)).join('')}`;
  else h+=`<p>오른쪽부터 4자리씩 끊으면 단위가 보여요.</p>${rowDigits(q.num,-1)}`;
  return h+'<div style="text-align:right"><button class="btn p" id="hclose">닫기</button></div>';}
const DIFF=[{n:'쉬움',d:'다섯~여덟 자리'},{n:'보통',d:'억까지'},{n:'어려움',d:'조까지 · 빠르게'}];
const QTYPES='ABCDE';function randQ(D){const r=[[5,8],[7,11],[10,15]][D];const t=QTYPES[ri(0,4)];return makeQ(t,ri(r[0],r[1]));}

/* ================= 아이콘·안내자 그림 ================= */
const STAR=(s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 30 30"><path d="M15 3l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3L15 21.6 7.6 25.7l1.6-8.3L3 11.6l8.4-1z" fill="#ffd23f" stroke="#9c7300" stroke-width="1.5"/></svg>`;
const STAR0=(s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 30 30"><path d="M15 3l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3L15 21.6 7.6 25.7l1.6-8.3L3 11.6l8.4-1z" fill="#ffffff22" stroke="#ffffff55" stroke-width="1.5"/></svg>`;
const GEM=(s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 30 30"><path d="M15 2 26 11 15 28 4 11Z" fill="#55dcff"/><path d="M15 2 20 11 15 28 10 11Z" fill="#b8f3ff"/></svg>`;
const HEART=(f)=>`<svg viewBox="0 0 24 24"><path d="M12 21 3.5 12.6A5 5 0 0 1 12 6a5 5 0 0 1 8.5 6.6Z" fill="${f?'#ff6b9a':'#ffffff30'}" stroke="${f?'#fff':'#ffffff50'}" stroke-width="1.6"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',e.dataset.icon==='star'?STAR():GEM()));
const PENG=`<g shape-rendering="crispEdges"><rect x="20" y="118" width="80" height="8" rx="4" fill="#0003"/><rect x="30" y="58" width="60" height="56" fill="#24306e"/><rect x="42" y="66" width="36" height="44" fill="#fff"/>
<rect x="18" y="66" width="12" height="30" fill="#1c2658"/><rect x="90" y="66" width="12" height="30" fill="#1c2658"/><rect x="36" y="112" width="18" height="8" fill="#ffa23a"/><rect x="66" y="112" width="18" height="8" fill="#ffa23a"/>
<rect x="26" y="20" width="68" height="44" fill="#24306e"/><rect x="36" y="32" width="48" height="30" fill="#fff"/><rect x="44" y="38" width="8" height="10" fill="#111"/><rect x="68" y="38" width="8" height="10" fill="#111"/><rect x="46" y="39" width="3" height="3" fill="#fff"/><rect x="70" y="39" width="3" height="3" fill="#fff"/>
<rect x="53" y="48" width="14" height="8" fill="#ffa23a"/><rect x="38" y="50" width="8" height="5" fill="#ff9fcf"/><rect x="74" y="50" width="8" height="5" fill="#ff9fcf"/>
<rect x="22" y="14" width="76" height="10" fill="#ffd23f"/><rect x="38" y="4" width="44" height="12" fill="#ffd23f"/><rect x="38" y="12" width="44" height="4" fill="#ff8a3d"/><path d="M60 6 64 10 60 14 56 10Z" fill="#55dcff"/></g>`;
document.querySelectorAll('svg[data-peng]').forEach(s=>s.innerHTML=PENG);
const PENG_URI='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130">${PENG}</svg>`);

/* ================= 저장 (캐릭터·기록) ================= */
const SKINS=[{id:'s1',n:'밝은',h:'#ffd6b6'},{id:'s2',n:'복숭아',h:'#f9cba6'},{id:'s3',n:'살구',h:'#e8ad80'},{id:'s4',n:'갈색',h:'#c08458'},{id:'s5',n:'진갈색',h:'#8e5a36'},{id:'s6',n:'블록 노랑',h:'#ffd75e'}];
const HAIRS=[{id:'short',n:'짧은 머리'},{id:'side',n:'옆으로 넘김'},{id:'spiky',n:'삐죽 머리'},{id:'mohawk',n:'모히칸'},{id:'bob',n:'단발'},{id:'long',n:'긴 머리'},{id:'twin',n:'양갈래'},{id:'pony',n:'포니테일'},{id:'bun',n:'똥머리'},{id:'curly',n:'곱슬'},{id:'wolf',n:'울프컷'},{id:'part',n:'가르마 펌'},{id:'flow',n:'올림 머리'},{id:'bowl',n:'바가지'},{id:'wave',n:'긴 웨이브'},{id:'braid',n:'땋은 머리'},{id:'space',n:'양만두'},{id:'sidepony',n:'옆 묶음'},{id:'none',n:'민머리'}];
const HAIRC=[{id:'black',n:'검정',h:'#2c2433'},{id:'brown',n:'갈색',h:'#7a4a2e'},{id:'blond',n:'금발',h:'#f5c85a'},{id:'pink',n:'분홍',h:'#ff9ccc'},{id:'blue',n:'파랑',h:'#5aaeff'},{id:'mint',n:'민트',h:'#5fdcbc'},{id:'purple',n:'보라',h:'#a77bff'},{id:'white',n:'은색',h:'#e9ecf7'}];
const CLOTH=[{id:'navy',n:'남색',h:'#3445b8'},{id:'sky',n:'하늘',h:'#4aa8ff'},{id:'mint',n:'민트',h:'#36c9a6'},{id:'lime',n:'연두',h:'#7bd64a'},{id:'yellow',n:'노랑',h:'#ffc928'},{id:'orange',n:'주황',h:'#ff9547'},{id:'pink',n:'분홍',h:'#ff78b6'},{id:'purple',n:'보라',h:'#9466ff'},{id:'white',n:'흰색',h:'#f3f5ff'},{id:'gray',n:'회색',h:'#727797'},{id:'black',n:'검정',h:'#2d3048'},{id:'denim',n:'청바지',h:'#4462a3'}];
const EYES=[{id:'dot',n:'동글'},{id:'sparkle',n:'반짝'},{id:'happy',n:'웃는 눈'},{id:'wink',n:'윙크'},{id:'sleepy',n:'나른'},{id:'brave',n:'씩씩'},{id:'heart',n:'하트 눈'},{id:'star',n:'별 눈'}];
const MOUTHS=[{id:'smile',n:'미소'},{id:'grin',n:'활짝'},{id:'cat',n:'고양이'},{id:'tongue',n:'메롱'},{id:'o',n:'놀람'},{id:'teeth',n:'이빨 웃음'}];
const ECOL=[{id:'brown',n:'갈색',h:'#8a5a3c'},{id:'black',n:'검정',h:'#4a3a5a'},{id:'blue',n:'파랑',h:'#3a7bd5'},{id:'green',n:'초록',h:'#36a86b'},{id:'purple',n:'보라',h:'#8a5ad8'}];
const FACEMAP={smile:['dot','smile'],grin:['happy','grin'],wink:['wink','smile'],cute:['sparkle','cat'],brave:['brave','smile'],sly:['sleepy','cat'],cool:['dot','smile']};
const OUTFITS=[{id:'basic',n:'기본 옷',p:0},{id:'sport',n:'축구 유니폼',p:0},{id:'hanbok',n:'한복(바지)',p:0},{id:'chima',n:'한복(치마)',p:0},{id:'rain',n:'비옷',p:15},{id:'chef',n:'요리사',p:20},{id:'hero',n:'히어로',p:30},{id:'cat',n:'고양이 옷',p:25},{id:'bear',n:'곰 옷',p:25},{id:'dino',n:'공룡 옷',p:35},{id:'wizard',n:'마법사 로브',p:30},{id:'astro',n:'우주복',p:40},{id:'knight',n:'기사 갑옷',p:40},{id:'golden',n:'황금 탐험가',p:0,secret:'all_stars'}];
const HATS=[{id:'none',n:'없음',p:0},{id:'explorer',n:'탐험모',p:0},{id:'cap',n:'야구모자',p:0},{id:'beanie',n:'털모자',p:0},{id:'ribbon',n:'리본',p:10},{id:'flower',n:'꽃 머리띠',p:15},{id:'catear',n:'고양이 귀',p:15},{id:'bunnyear',n:'토끼 귀',p:15},{id:'crown',n:'왕관',p:20},{id:'santa',n:'산타 모자',p:20},{id:'headphone',n:'헤드폰',p:25},{id:'wizard',n:'마법사 모자',p:30},{id:'pirate',n:'해적 모자',p:30},{id:'unicorn',n:'유니콘 뿔',p:35}];
const GLASSES=[{id:'none',n:'없음',p:0},{id:'round',n:'동그란 안경',p:10},{id:'sunglass',n:'선글라스',p:15},{id:'heart',n:'하트 안경',p:20},{id:'star',n:'별 안경',p:20}];
const ACCS=[{id:'none',n:'없음',p:0},{id:'bag',n:'탐험 가방',p:0},{id:'bowtie',n:'나비넥타이',p:10},{id:'scarf',n:'목도리',p:15},{id:'wings',n:'천사 날개',p:35}];
const ZHAIR=[{id:'none',n:'기본'},...HAIRS.filter(h=>h.id!=='none')];
const ZLIST=[{id:'none',n:'사람'},{id:'rat',n:'쥐'},{id:'ox',n:'소'},{id:'tiger',n:'호랑이'},{id:'rabbit',n:'토끼'},{id:'dragon',n:'용'},{id:'snake',n:'뱀'},{id:'horse',n:'말'},{id:'sheep',n:'양'},{id:'monkey',n:'원숭이'},{id:'rooster',n:'닭'},{id:'dog',n:'개'},{id:'pig',n:'돼지'}];
const SHOP={hat:HATS,outfit:OUTFITS,glasses:GLASSES,acc:ACCS};
const FREEHATS=['none','explorer','cap','beanie','basic','bag','sport','hanbok','chima'];
const byId=(arr,id)=>arr.find(x=>x.id===id)||arr[0];
function normLook(l){l=l||{};const old=l.color&&!l.shirt,has=(a,v)=>a.some(x=>x.id===v),fm=FACEMAP[l.face]||['dot','smile'];return {skin:has(SKINS,l.skin)?l.skin:'s'+ri(1,3),hair:has(HAIRS,l.hair)?l.hair:HAIRS[ri(0,9)].id,hairc:has(HAIRC,l.hairc)?l.hairc:HAIRC[ri(0,2)].id,
  eyes:has(EYES,l.eyes)?l.eyes:fm[0],mouth:has(MOUTHS,l.mouth)?l.mouth:fm[1],ec:has(ECOL,l.ec)?l.ec:'brown',
  shirt:has(CLOTH,l.shirt)?l.shirt:(old&&has(CLOTH,l.color)?l.color:CLOTH[ri(0,7)].id),pants:has(CLOTH,l.pants)?l.pants:['denim','black','gray','navy'][ri(0,3)],hat:has(HATS,l.hat)?l.hat:'none',
  zodiac:has(ZLIST,l.zodiac)?l.zodiac:'none',lastZ:has(ZLIST,l.lastZ)&&l.lastZ!=='none'?l.lastZ:'',outfit:has(OUTFITS,l.outfit)?l.outfit:'basic',glasses:has(GLASSES,l.glasses)?l.glasses:'none',acc:has(ACCS,l.acc)?l.acc:'none',zhair:l.zhair||'none',zhairc:l.zhairc||'brown',zeyes:has(EYES,l.zeyes)?l.zeyes:'sparkle',zcol:has(CLOTH,l.zcol)?l.zcol:'',zoutfit:has(OUTFITS,l.zoutfit)?l.zoutfit:'basic',zhat:has(HATS,l.zhat)?l.zhat:'',zglasses:has(GLASSES,l.zglasses)?l.zglasses:'none',zacc:has(ACCS,l.zacc)?l.zacc:'none'};}
const lookKey=l=>[l.zoutfit,l.zhair,l.zhairc,l.zeyes,l.zcol,l.zhat,l.zglasses,l.zacc,l.zodiac,l.skin,l.hair,l.hairc,l.eyes,l.mouth,l.ec,l.shirt,l.pants,l.hat,l.outfit,l.glasses,l.acc].join('-');

const PCOL=['#ffd23f','#55dcff','#ff8fc7','#9ef07f'];
const UNIT_KEY='4-1-1';
function track(ty,ok,pl){const p=pl||me();if(!p||!ty)return;p.sk=p.sk||{};const k=UNIT_KEY+'|'+ty,a=p.sk[k]||(p.sk[k]=[0,0]);a[1]++;if(ok)a[0]++;save();}
let DB={list:[],active:null,teacher:false,music:true,sfx:true},PR={};
try{const a=JSON.parse(localStorage.getItem('supeng-profiles-v1')||'null');if(a&&a.list)DB=Object.assign(DB,a);if(!DB.mus2){DB.mus2=1;DB.music=true;}PR=JSON.parse(localStorage.getItem('supeng-prog-'+UNIT_KEY)||'{}')||{};}catch(e){}
function save(){try{localStorage.setItem('supeng-profiles-v1',JSON.stringify(DB));localStorage.setItem('supeng-prog-'+UNIT_KEY,JSON.stringify(PR));}catch(e){}}
function newProfile(){const n=DB.list.length;const p={id:'p'+Date.now().toString(36)+ri(10,99),name:'탐험가'+(n+1),look:normLook({}),stars:0,gems:0,owned:FREEHATS.slice(),daily:''};DB.list.push(p);return p;}
DB.list.forEach(p=>{p.look=normLook(p.look);FREEHATS.forEach(h=>{if(!p.owned.includes(h))p.owned.push(h);});if(p.look&&0){}});
if(!DB.list.length){const p=newProfile();DB.active=p.id;save();}
const prof=id=>DB.list.find(p=>p.id===id);
const me=()=>prof(DB.active)||DB.list[0];
const stageStars=(pid,sid)=>(PR[pid]&&PR[pid][sid])||0;
let CLEARED=null;/* 방금 통과한 단계: 지도에서 다음 칸으로 걸어가는 장면에 쓴다 */
function award(pids,sid,starsBy,gemsBy,opt={}){const gains={};if(sid&&pids.some(x=>(starsBy[x]||0)>0))CLEARED=sid;pids.forEach(pid=>{const p=prof(pid);if(!p)return;p.stats=p.stats||{};const s=starsBy[pid]||0,g=(gemsBy&&gemsBy[pid])||0;PR[pid]=PR[pid]||{};let gain=s;
  if(sid){const prev=PR[pid][sid]||0;gain=s>prev?s:(s>0?1:0);if(s>prev)PR[pid][sid]=s;if(opt.D!=null&&s>0&&(!opt.clear||opt.clear.includes(pid))){const k=sid+'@'+opt.D;if(!PR[pid][k]){PR[pid][k]=1;gain+=opt.D;}}}
  p.stars+=gain;p.gems+=g;gains[pid]=gain;});save();wallet();setTimeout(()=>Ach.check(pids),900);return gains;}
const gainTxt=(g,max)=>`<p class="gainl">${STAR(20)} 별 +${g} 받았어요${g<max?'<small>이미 깬 단계는 별 1개 · 더 높은 난이도를 처음 깨면 보너스!</small>':''}</p>`;
const fillGains=(html,gains)=>html.replace(/%G:([^%]+)%/g,(m,id)=>gains[id]||0);
const stat=(p,k,v)=>{p.stats=p.stats||{};p.stats[k]=v===undefined?(p.stats[k]||0)+1:v;save();};
function wallet(){const p=me();document.querySelectorAll('.wStars').forEach(e=>e.textContent=p.stars);document.querySelectorAll('.wGems').forEach(e=>e.textContent=p.gems);}

/* ================= 소리 엔진: 악기 음색을 직접 구워서(버퍼) 쓴다. 효과음은 beep/chord 부름을 뜻에 맞는 소리로 바꿔 낸다 ================= */
let AC,BUS=null;
const Smp=(()=>{const P=Math.PI*2,C={};let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/1073741823.5-1;};
  const ex=(t,d)=>Math.exp(-t/d),at=(t,a)=>t<a?t/a:1,S=(f,t)=>Math.sin(P*f*t);
  /* 이름: [길이(초), 기준 높이(Hz, 0이면 높이 없음), 모양] */
  const D={
   mar:[.9,523.25,(t,f)=>at(t,.002)*(S(f,t)*ex(t,.2)+.32*S(f*3.93,t)*ex(t,.045)+.1*S(f*9.2,t)*ex(t,.014))+rn()*.12*ex(t,.004)],
   bell:[2.2,1046.5,(t,f)=>at(t,.002)*(.62*S(f,t)*ex(t,.62)+.34*S(f*2.002,t)*ex(t,.42)+.2*S(f*3.01,t)*ex(t,.2)+.13*S(f*4.17,t)*ex(t,.12)+.07*S(f*5.43,t)*ex(t,.07))],
   vib:[1.7,523.25,(t,f)=>at(t,.003)*(1+.22*S(5.4,t))*(.8*S(f,t)*ex(t,.6)+.2*S(f*4,t)*ex(t,.16)+.06*S(f*10,t)*ex(t,.03))],
   ep:[1.6,261.63,(t,f)=>at(t,.003)*Math.sin(P*f*t+1.5*ex(t,.35)*S(f,t)+.5*ex(t,.05)*S(f*14,t))*ex(t,.55)],
   flu:[1.9,523.25,(t,f)=>{const v=.0042*Math.min(1,t*3)*Math.sin(P*5.2*t)/5.2,p=t+v;return at(t,.045)*(.78*S(f,p)+.24*S(f*2,p)+.09*S(f*3,p)+.03*S(f*4,p)+rn()*.035)*(t>1.5?Math.max(0,1-(t-1.5)/.4):1);}],
   lead:[1.7,523.25,(t,f)=>{const v=.003*Math.min(1,t*2.5)*Math.sin(P*5.4*t)/5.4;let s=0;for(let k=1;k<9;k++)s+=(S(f*k*1.003,t+v)+S(f*k*.997,t+v))/k/(1+k*.32);return at(t,.012)*s*.36*(t>1.3?Math.max(0,1-(t-1.3)/.4):1);}],
   plk:[.6,523.25,(t,f)=>{let s=0;for(let k=1;k<11;k++)s+=S(f*k,t)/k*ex(t,.26/k);return at(t,.002)*s*.6;}],
   str:[4.2,261.63,(t,f)=>{let s=0;[.9955,1,1.0048].forEach((q,i)=>{for(let k=1;k<7;k++)s+=S(f*q*k,t+i*.31)/k/(1+k*.5);});return s*.3*(1+.06*S(.6,t));},16000],
   bra:[1.1,523.25,(t,f)=>{let s=0;const o=Math.min(1,t*16)*(.35+.65*ex(Math.max(0,t-.06),.5));for(let k=1;k<10;k++)s+=(S(f*k*1.002,t)+S(f*k*.998,t))/k*Math.pow(o,k*.32);return at(t,.014)*s*.34*ex(Math.max(0,t-.3),.24);}],
   bas:[1.1,65.41,(t,f)=>at(t,.004)*(.62*S(f,t)*ex(t,.45)+.62*S(f*2,t)*ex(t,.3)+.36*S(f*3,t)*ex(t,.17)+.2*S(f*4,t)*ex(t,.1)+.12*S(f*6,t)*ex(t,.05))+rn()*.06*ex(t,.005),16000],
   sba:[.7,65.41,(t,f)=>{let s=0;for(let k=1;k<14;k++)s+=S(f*k,t)/k*ex(t,.42/(1+k*.35));return at(t,.003)*s*.62;}],
   kik:[.4,0,t=>S(1,46*t+3.4*(1-ex(t,.021)))*ex(t,.13)*at(t,.001)+rn()*.18*ex(t,.004)],
   snr:[.32,0,t=>rn()*.62*(ex(t,.055)+.25*ex(t,.13))+.42*S(188,t)*ex(t,.05)],
   clp:[.34,0,t=>{let e=0;[0,.011,.023].forEach(a=>{if(t>=a)e+=ex(t-a,.008);});return rn()*(e*.5+(t>.026?ex(t-.026,.075)*.6:0));}],
   wod:[.14,0,t=>(S(1180,t)*ex(t,.02)+.5*S(2240,t)*ex(t,.011))*at(t,.001)],
   tom:[.5,130,(t,f)=>S(1,f*t+f*.02*(1-ex(t,.05)))*ex(t,.14)+rn()*.1*ex(t,.012)],
   pop:[.16,0,t=>S(1,520*t-4*(1-ex(t,.02))+2400*t*t)*ex(t,.032)*at(t,.001)],
   boom:[1.5,0,t=>.9*S(1,34*t+7*(1-ex(t,.07)))*ex(t,.36)+this_n(t),16000],
  };
  /* 부드러운 잡음(저음 통과)은 상태가 필요해서 따로 굽는다 */
  const N={hat:[.07,.82,t=>ex(t,.014),1],ohh:[.32,.8,t=>ex(t,.09),1],shk:[.1,.62,t=>at(t,.018)*ex(Math.max(0,t-.018),.022),1],crs:[1.9,.7,t=>ex(t,.5),1],brs:[.24,.5,t=>at(t,.02)*ex(t,.075),1],whs:[.42,.3,t=>Math.sin(Math.PI*Math.min(1,t/.42))**2,0],stp:[.09,.16,t=>at(t,.004)*ex(t,.018),0],lnd:[.2,.09,t=>at(t,.003)*ex(t,.045),0]};
  let ln=0;function this_n(t){ln+=(rn()-ln)*(.05+.32*ex(t,.09));return ln*1.9*ex(t,.28)*at(t,.002);}
  const W={};function wave(k){if(W[k])return W[k];const g=D[k],q=N[k],SR=g&&g[3]||32000,n=Math.round((g||q)[0]*SR),o=new Float32Array(n);let base=0,mx=1e-6;if(g){base=g[1];ln=0;for(let i=0;i<n;i++)o[i]=g[2](i/SR,base);}else{let l=0;for(let i=0;i<n;i++){const w=rn();l+=(w-l)*q[1];o[i]=(q[3]?w-l:l)*q[2](i/SR);}}
    const f=Math.min(n,Math.round(SR*.012));for(let i=0;i<f;i++)o[n-1-i]*=i/f;for(let i=0;i<n;i++)mx=Math.max(mx,Math.abs(o[i]));for(let i=0;i<n;i++)o[i]/=mx;return W[k]={o,base,SR,len:(g||q)[0]};}
  const bake=k=>{const w=wave(k),b=AC.createBuffer(1,w.o.length,w.SR);b.getChannelData(0).set(w.o);return C[k]={b,base:w.base,len:w.len};};
  /* 화면이 뜬 뒤 쉬는 틈에 하나씩 미리 구워 둔다 */
  const all=[...Object.keys(D),...Object.keys(N)];let wi=0;(function warm(){if(wi>=all.length)return;setTimeout(()=>{try{wave(all[wi++]);}catch(e){}warm();},wi?70:900);})();
  return {get:k=>C[k]||bake(k),all,wave,clear(){for(const k in C)delete C[k];}};})();
function ac(){if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();busInit(AC);}if(AC.state==='suspended')AC.resume();return AC;}
/* 소리 길: 효과음·배경 음악 → 압축기, 울림(리버브)과 메아리는 곁길 */
function busInit(A){const G=v=>{const g=A.createGain();g.gain.value=v;return g;},cp=A.createDynamicsCompressor();cp.threshold.value=-13;cp.ratio.value=5;cp.knee.value=12;cp.attack.value=.004;cp.release.value=.16;const out=G(.95),hp=A.createBiquadFilter();hp.type='highpass';hp.frequency.value=48;cp.connect(hp);hp.connect(out);out.connect(A.destination);
  const sfx=G(1),mus=G(.4),duck=G(1);sfx.connect(cp);mus.connect(duck);duck.connect(cp);const n=Math.round(A.sampleRate*1.7),ir=A.createBuffer(2,n,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){const t=i/A.sampleRate;l+=((Math.random()*2-1)-l)*(.75*Math.exp(-t*2.2)+.1);d[i]=t<.012?0:l*Math.exp(-t*3.6);}}
  const rv=A.createConvolver();rv.buffer=ir;const rs=G(1),rm=G(1);rs.connect(rv);rm.connect(rv);const rg=G(.55);rv.connect(rg);rg.connect(cp);
  const dl=A.createDelay(1),fb=G(.3),dg=G(.3);dl.delayTime.value=.27;dl.connect(fb);fb.connect(dl);dl.connect(dg);dg.connect(duck);
  const nb=A.createBuffer(1,A.sampleRate,A.sampleRate),d=nb.getChannelData(0);for(let k=0;k<d.length;k++)d[k]=Math.random()*2-1;BUS={sfx,mus,duck,rs,rm,dl,nb,out};}
addEventListener('pointerdown',()=>{try{ac();}catch(e){}},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;try{document.hidden?AC.suspend():AC.resume();}catch(e){}});
/* 음색 하나 울리기. o: f 높이, v 크기, d 길이(잘라 낼 때), p 좌우, r 울림, e 메아리, to 끝 높이, m 음악 쪽, lp 부드럽게 */
let vc=0;function play1(k,t,o={}){if(vc>44&&!o.m)return;const s=Smp.get(k),A=AC,n=A.createBufferSource(),g=A.createGain(),v=o.v==null?.5:o.v,rt=s.base&&o.f?o.f/s.base:o.rt||1;n.buffer=s.b;n.playbackRate.setValueAtTime(rt,t);if(o.to)n.playbackRate.exponentialRampToValueAtTime(o.to/(s.base||1),t+(o.td||.12));const L=s.len/rt;let e=L;g.gain.setValueAtTime(v,t);if(o.d&&o.d<L){e=o.d+.09;g.gain.setValueAtTime(v,t+o.d*.8);g.gain.exponentialRampToValueAtTime(.0008,t+e);}if(o.at){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0008,t);g.gain.linearRampToValueAtTime(v,t+o.at);g.gain.setValueAtTime(v,t+Math.max(o.at,(o.d||e)*.75));g.gain.linearRampToValueAtTime(.0008,t+(o.d||e)+.25);e=(o.d||e)+.27;}
  let x=n;if(o.lp){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;x.connect(f);x=f;}x.connect(g);let y=g;if(o.p&&A.createStereoPanner){const q=A.createStereoPanner();q.pan.value=o.p;g.connect(q);y=q;}y.connect(o.m?BUS.mus:BUS.sfx);if(o.r){const q=A.createGain();q.gain.value=o.r;y.connect(q);q.connect(o.m?BUS.rm:BUS.rs);}if(o.e){const q=A.createGain();q.gain.value=o.e;y.connect(q);q.connect(BUS.dl);}
  vc++;n.onended=()=>{vc--;};n.start(t);n.stop(t+Math.min(L,e)+.02);}
/* 가까운 다장조 5음(도레미솔라)으로 맞춰, 어떤 높이로 불러도 음악과 어울리게 */
const nearN=f=>{const m=69+12*Math.log2(f/440),S=[0,2,4,7,9];let b=0,d=99;for(let o=2;o<10;o++)for(const s of S){const q=o*12+s,e=Math.abs(q-m);if(e<d){d=e;b=q;}}return 440*Math.pow(2,(b-69)/12);};
const duckM=(d=1.2,to=.35)=>{if(!BUS)return;const g=BUS.duck.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(to,t+.05);g.setValueAtTime(to,t+d);g.linearRampToValueAtTime(1,t+d+.6);};
let sL={};const gate=(k,ms)=>{const n=performance.now();if(sL[k]&&n-sL[k]<ms)return false;sL[k]=n;return true;};
/* 뜻이 있는 효과음 모음 */
const Snd={
  jump(t){play1('whs',t,{v:.13,rt:1.7});play1('mar',t,{f:392,to:784,td:.13,v:.26,d:.16});},
  land(t){play1('lnd',t,{v:.4});},step(t){play1('stp',t,{v:.13+Math.random()*.05,rt:.85+Math.random()*.4});},
  coin(t,f){const n=nearN(Math.min(1700,Math.max(880,f)));play1('bell',t,{f:n,v:.2,d:.12,r:.2});play1('bell',t+.07,{f:n*1.4983,v:.24,r:.35,d:.5});},
  wrong(t){play1('ep',t,{f:233,v:.34,d:.16,r:.15});play1('ep',t+.13,{f:174.6,v:.4,d:.34,r:.2});play1('tom',t,{f:105,v:.26});},
  boom(t,v,f){play1('boom',t,{v:Math.min(.95,.45+v*4),rt:.8+Math.min(.5,f/220),r:.4});play1('crs',t,{v:.07,rt:.55,d:.5});},
  thud(t,f,v){play1('tom',t,{f:Math.max(75,f*.75),v:.28+v*2.4,r:.1});play1('lnd',t,{v:.3});},
  pop(t,f){play1('pop',t,{v:.32,rt:Math.max(.7,Math.min(2,f/480)),r:.08});},
  tick(t){play1('wod',t,{v:.3,r:.15});},go(t){[523.25,659.25,783.99].forEach(f=>play1('bra',t,{f,v:.15,r:.3}));play1('crs',t,{v:.12,r:.2});},
  tap(t){play1('pop',t,{v:.2,rt:1.35});play1('mar',t,{f:1046.5,v:.07,d:.09});},big(t){play1('pop',t,{v:.24});play1('mar',t+.02,{f:659.25,v:.2});play1('mar',t+.085,{f:987.77,v:.2,r:.25});},back(t){play1('pop',t,{v:.2,rt:.95});play1('mar',t,{f:523.25,v:.12,d:.12});},
  /* 이겼을 때: 금관 + 종 + 심벌 */
  fan(t,L,g){L.forEach((f,i)=>{const u=t+i*g,z=i===L.length-1;play1('bra',u,{f:f>900?f/2:f,v:z?.24:.17,r:.3});play1('bell',u,{f:Math.min(2100,f),v:z?.26:.15,r:.45});});const u=t+(L.length-1)*g;[392,523.25,659.25,783.99].forEach(f=>play1('bra',u+.02,{f,v:.13,r:.35}));play1('kik',u,{v:.5});play1('crs',u,{v:.2,r:.3});[0,1,2,3,4,5].forEach(i=>play1('bell',u+.2+i*.065,{f:[1046.5,1318.5,1568,1760,2093,2637][i],v:.075,r:.5,p:(i%2?1:-1)*.5}));duckM(1.6);},
  lose(t,L){[392,370,349.2,293.7].forEach((f,i)=>play1('ep',t+i*.2,{f:f*.75,v:.32,d:i===3?.9:.2,r:.3}));play1('tom',t+.6,{f:80,v:.4,r:.3});duckM(1.5,.25);}};
function beepAt(t,f,d,type,v){const q=Math.min(1.6,v/.06);
  if(type==='triangle'&&f===430&&d<=.12)return Snd.jump(t);
  if(type==='triangle'){if(f>=880&&d<=.11)return gate('coin',35)&&Snd.coin(t,f);if(f<210)return Snd.thud(t,f,v*.6);const n=nearN(f);play1('mar',t,{f:n,v:.4*q,r:.16});if(d>=.14||f>=740)play1('bell',t,{f:n<700?n*2:n,v:.09*q,r:.35});return;}
  if(type==='sine'){if(f<260)return Snd.land(t);play1('vib',t,{f:nearN(f),v:.34*q,r:.35});return;}
  if(type==='sawtooth'){if(f<125)return Snd.boom(t,v,f);if(f<=300)return gate('wr',160)&&Snd.wrong(t);play1('lead',t,{f:nearN(f),v:.2*q,d:Math.min(.4,d),r:.25,lp:3200});return;}
  if(f===880&&d>=.1)return Snd.go(t);if(f===440&&d>=.1||d<=.045)return Snd.tick(t);if(f<300)return Snd.thud(t,f,v);Snd.pop(t,f);play1('plk',t,{f:nearN(f),v:.16*q,d:Math.max(.08,d),r:.12,lp:3600});}
function beep(f,d=.12,type='square',v=.06){if(!DB.sfx||!(f>0))return;try{ac();beepAt(AC.currentTime,f,d,type,v);}catch(e){}}
function chord(fs,d=.14,type='triangle',v=.07,gap=80){if(!DB.sfx||!fs.length)return;try{ac();const t=AC.currentTime,g=gap/1000,n=fs.length,up=fs.every((f,i)=>!i||f>fs[i-1]),dn=n>2&&fs.every((f,i)=>!i||f<fs[i-1]);
    if(up&&n>=4&&fs[n-1]>=780)return gate('fan',500)&&Snd.fan(t,fs,Math.min(.11,Math.max(.06,g)));if(dn&&d>=.18)return Snd.lose(t,fs);
    if(type==='square'||type==='sawtooth')return fs.forEach((f,i)=>beepAt(t+i*g,f,d,type,v));
    /* 맞혔을 때: 마림바 화음에 종소리 */
    fs.forEach((f,i)=>{const u=t+i*g,z=i===n-1,q=nearN(f);play1('mar',u,{f:q,v:.42,r:.2});play1('bell',u,{f:q<800?q*2:q,v:z?.2:.1,r:.4});});if(up&&n>=3)play1('bell',t+(n-1)*g+.08,{f:nearN(fs[n-1])*1.5,v:.09,r:.5});}catch(e){}}
document.addEventListener('pointerdown',e=>{if(!DB.sfx)return;const b=e.target.closest&&e.target.closest('button,a.pill');if(!b||b.disabled||b.classList.contains('jbtn'))return;try{ac();const t=AC.currentTime,k=(b.className||'')+' '+(b.id||'');/back|Back|close|tskip/.test(k)||b.textContent.trim()==='←'?Snd.back(t):/gbtn|tgo|tGo|start/.test(k)?Snd.big(t):Snd.tap(t);}catch(_){}},true);
/* ================= 배경 음악: 여덟 마디 가락 · 화음 · 편곡. 단원과 게임마다 다른 곡, 갈수록 악기가 늘어난다 ================= */
const Music=(()=>{const mf=m=>440*Math.pow(2,(m-69)/12),NN={c:0,d:2,e:4,f:5,g:7,a:9,b:11},M=s=>{const a=/^([a-g])(#?)(\d)$/.exec(s);return NN[a[1]]+(a[2]?1:0)+(+a[3]+1)*12;};
  /* 가락: 한 마디 8칸(8분음표), - 는 이어서, . 는 쉼 */
  const mel=s=>s.trim().split('|').map(b=>{const k=b.trim().split(/\s+/),o=[];k.forEach((x,i)=>{if(x==='.'||x==='-')return;let l=1;while(k[i+l]==='-')l++;o.push([i,l,M(x)]);});return o;});
  const CH={C:[48,52,55],Dm:[50,53,57],Em:[52,55,59],F:[53,57,60],G:[55,59,62],Am:[57,60,64],E:[52,56,59],G7:[55,59,65],Fm:[53,56,60]},cs=s=>s.split(' ').map(k=>CH[k]);
  const TR={
    lobby:{bpm:104,ch:cs('C Em F G C Am Dm G'),a:mel('g5 - e5 g5 - a5 g5 - | e5 - g5 - b5 - g5 - | a5 - g5 a5 - c6 a5 - | g5 - - - d5 - e5 - | g5 - e5 g5 - a5 g5 - | c6 - b5 - a5 - e5 - | f5 - a5 g5 - f5 e5 - | d5 - - - g5 - - -'),ch2:cs('F G Em Am F G C C'),b:mel('a5 a5 - c6 - a5 - - | b5 b5 - d6 - b5 - - | g5 - b5 - e6 - d6 - | c6 - - - a5 - - - | a5 - c6 - d6 c6 a5 - | b5 - d6 - b5 - g5 - | c6 - g5 - e5 - g5 - | c6 - - - . . . .'),st:'pop',sw:.1},
    calm:{bpm:80,ch:cs('C F C G C Am F G'),a:mel('e5 - - - g5 - - - | a5 - - g5 - - e5 - | g5 - - - c6 - - - | b5 - - - - - . . | e5 - - - c6 - - - | b5 - - a5 - - e5 - | f5 - a5 - g5 - d5 - | e5 - - - d5 - - -'),st:'calm',sw:.14},
    g0:{bpm:128,ch:cs('C F Am G C F G C'),a:mel('e5 e5 . e5 - g5 - . | f5 f5 . f5 - a5 - . | e5 - c5 e5 - a5 - . | d5 - g5 - - - . . | e5 e5 . g5 - c6 - . | a5 - . a5 - f5 - . | d5 - b4 d5 - g5 f5 - | e5 - c5 - . . g5 -'),st:'pop'},
    g1:{bpm:122,ch:cs('Dm G C Am F G Am Am'),a:mel('a5 - f5 - - a5 g5 - | g5 - - b5 - - . . | g5 - e5 - - g5 e5 - | e5 - - - - - . . | f5 - a5 - - c6 a5 - | b5 - - a5 - g5 - . | e5 - g5 - - c6 - - | a5 - - - . . . .'),st:'lat'},
    g2:{bpm:132,ch:cs('C C G7 G7 G G7 C C'),a:mel('g5 f#5 g5 g#5 a5 - g5 - | e5 - c5 - e5 - . . | f5 e5 f5 f#5 g5 - f5 - | d5 - b4 - d5 - . . | b5 a#5 b5 c6 d6 - b5 - | g5 - f5 - d5 - b4 - | c5 - e5 - g5 - e5 - | c5 - - - . . . .'),st:'circ'},
    g3:{bpm:118,ch:cs('Am F C G Am F G Am'),a:mel('a5 - e5 - g5 - e5 - | c6 - a5 - f5 - - - | g5 - e5 - c5 - e5 - | d5 - - - b4 - d5 - | a5 - c6 - e6 - c6 - | a5 - f5 - a5 - - - | g5 - b5 - d6 - b5 - | a5 - - - . . . .'),st:'pop'},
    det:{bpm:112,ch:cs('Am Am Dm E Am F E Am'),a:mel('e5 . a5 - . g#5 a5 . | c6 - b5 a5 - e5 - . | f5 . a5 - . d6 c6 . | b5 - g#5 - e5 - . . | e5 . a5 - . b5 c6 . | e6 - d6 c6 - a5 - . | f5 - a5 - g#5 - b5 - | a5 - - - . . . .'),st:'jazz',sw:.3},
    dt2:{bpm:126,ch:cs('Dm Dm Am Am F G E E'),a:mel('d5 - f5 a5 - . a5 - | g5 - f5 - d5 - . . | c5 - e5 a5 - . a5 - | b5 - a5 - e5 - . . | f5 - a5 c6 - . a5 - | b5 - g5 - d5 - g5 - | e5 - g#5 b5 - . d6 - | b5 - g#5 - e5 - . .'),st:'jazz',sw:.24},
    spc:{bpm:120,ch:cs('Am F C G Am F G Am'),a:mel('e5 - - - a5 - - - | c6 - - b5 a5 - - - | g5 - - - e5 - g5 - | d5 - - - - - . . | e5 - - a5 - - c6 - | f6 - - e6 c6 - - - | d6 - - b5 g5 - b5 - | a5 - - - . . . .'),st:'syn'},
    sp2:{bpm:130,ch:cs('F G Em Am F G C C'),a:mel('a5 - c6 - - a5 - . | b5 - d6 - - b5 - . | g5 - b5 - e6 - d6 - | c6 - - - a5 - - - | a5 - c6 - f6 - e6 - | d6 - - b5 - - g5 - | e5 - g5 - c6 - e6 - | c6 - - - . . . .'),st:'syn'},
    adv:{bpm:116,ch:cs('C G Am F C G F G'),a:mel('c5 - g5 - - f5 e5 - | d5 - g5 - - - . . | c5 - a5 - - g5 e5 - | f5 - - - a5 - c6 - | g5 - c6 - - b5 g5 - | b5 - d6 - - - . . | a5 - c6 - f6 - e6 - | d6 - - - g5 - - -'),st:'hero'},
    tower:{bpm:122,ch:cs('Dm C F G Dm C G Am'),a:mel('d5 - a5 - f5 - a5 - | g5 - e5 - c5 - e5 - | f5 - a5 - c6 - a5 - | g5 - - - b5 - d6 - | d6 - a5 - f5 - a5 - | e6 - c6 - g5 - c6 - | b5 - d6 - g5 - b5 - | a5 - - - . . . .'),st:'pop'},
    boss:{bpm:146,ch:cs('Am Am F E Am G F E'),a:mel('a5 . a5 g#5 a5 - e5 . | c6 - b5 - a5 - e5 - | f5 . f5 e5 f5 - a5 . | g#5 - b5 - e6 - - . | e6 - c6 - a5 - c6 - | d6 - b5 - g5 - b5 - | c6 - a5 - f5 - a5 - | b5 - g#5 - e5 - - -'),st:'boss'}};
  /* 편곡: k 큰북 s 작은북 h 심벌(16칸), bs 베이스, cp 반주, ld 가락 악기 */
  const ST={
    pop:{k:'x.....x.x.......',s:'....c.......c...',h:'h.s.h.s.h.s.h.so',bs:'x..x..x.x..x..x.',bi:'bas',cp:'..x...x...x...xx',ci:'plk',ld:'flu',l2:'mar',cv:.11},
    calm:{k:'x.......x.......',s:'........w.......',h:'..s...s...s...s.',bs:'x.......x.......',bi:'bas',cp:'x.x.x.x.x.x.x.x.',ci:'ep',ld:'vib',l2:'flu',cv:.085,arp:1},
    lat:{k:'x..x....x..x....',s:'w..w..w...w.w...',h:'s.s.s.s.s.s.s.s.',bs:'x..x..x...x.x...',bi:'bas',cp:'x..x..x...x.x...',ci:'plk',ld:'mar',l2:'flu',cv:.1},
    circ:{k:'x.......x.......',s:'....c.......c.c.',h:'..h...h...h...h.',bs:'x.......y.......',bi:'bas',cp:'....x.......x...',ci:'bra',ld:'flu',l2:'bell',cv:.1},
    jazz:{k:'x.........x.....',s:'....b.......b...',h:'h...h.h.h...h.h.',bs:'walk',bi:'bas',cp:'..x......x......',ci:'ep',ld:'vib',l2:'bra',cv:.17},
    syn:{k:'x...x...x...x...',s:'....c.......c...',h:'..o...o...o...o.',bs:'x.xxx.xxx.xxx.xx',bi:'sba',cp:'x.x.x.x.x.x.x.x.',ci:'plk',ld:'lead',l2:'bell',cv:.075,arp:1},
    hero:{k:'x..x....x..x..x.',s:'....r.......r.rr',h:'h...h...h...h...',bs:'x..x..x.x..x..x.',bi:'bas',cp:'x..x..x.x..x..x.',ci:'plk',ld:'bra',l2:'flu',cv:.1},
    boss:{k:'x..x..x.x..x..x.',s:'....r.......r..r',h:'h.h.h.h.h.h.h.ho',bs:'xxxxxxxxxxxxxxxx',bi:'sba',cp:'x.....x.....x...',ci:'bra',ld:'lead',l2:'bra',cv:.13}};
  let cur=null,iv=null,next=0,step=0,T=null;
  const gk=()=>typeof UNIT_KEY==='string'?UNIT_KEY:'4-1-1';
  function pick(){const v=typeof VIEW==='string'?VIEW:'';return v==='boss'?'boss':v==='tower'?'tower':['title','dash','lobby','adv','intro','man','tool','daily',''].includes(v)?'lobby':'game';}
  function song(kind){const v=typeof VIEW==='string'?VIEW:'',g=gk()[0],u=+gk().slice(-1)||1;if(kind==='lobby')return v==='man'||v==='tool'?'calm':'lobby';if(kind!=='game')return kind;let ad=false;try{ad=STAGES.some(s=>s.id===v&&s.adv);}catch(e){}if(ad)return 'adv';let h=0;for(const c of v)h+=c.charCodeAt(0);if(gk()==='4-2-2')return 'g2';return g==='5'?['det','dt2'][(h+u)%2]:g==='6'?['spc','sp2'][(h+u)%2]:['g0','g1','g3'][(h+u)%3];}
  const pl=(k,t,o)=>play1(k,t,Object.assign({m:1},o)),CG=1.45;
  function sched(lim){const S=ST[T.st],sp=60/(T.bpm*(window.MUSR||1))/4;while(next<(lim||AC.currentTime+.16)){const n8=step%2,sw=T.sw&&step%4===2?sp*T.sw*2:0,t=next+sw,bar=Math.floor(step/16),s=step%16,sec=Math.floor(bar/8)%4,b=bar%8,B=T.b&&sec%2===1,C=B?T.ch2:T.ch,c=C[b],full=bar>=4,up=sec>=2;
      const dr=(k,o)=>pl(k,t,o);
      if(bar%8===0&&s===0&&bar)dr('crs',{v:.16,r:.3});
      if(b===7&&s>=12&&full){dr('tom',{f:[190,160,130,105][s-12],v:.3,p:(s-13.5)*.25});}
      else{if(S.k[s]==='x')dr('kik',{v:T.st==='calm'?.14:.34});const q=S.s[s];if(full&&q!=='.')dr({c:'clp',r:'snr',w:'wod',b:'brs'}[q],{v:{c:.3,r:.3,w:.1,b:.22}[q],r:q==='w'?.1:.14});}
      const h=S.h[s];if(h!=='.'&&(full||s%4===0))dr({h:'hat',s:'shk',o:'ohh'}[h],{v:(h==='o'?.1:.13)*(.8+Math.random()*.4),p:.25});
      const rt=c[0]>54?c[0]-24:c[0]-12;if(S.bs==='walk'){if(s%4===0){const w=[rt,rt+c[1]-c[0],rt+c[2]-c[0],(()=>{const nx=C[(b+1)%8][0],r2=nx>54?nx-24:nx-12;return r2+(r2>rt?-1:1);})()][s/4];pl('bas',t,{f:mf(w),v:.27,d:sp*3.6});}}
      else{const q=S.bs[s];if(q!=='.')pl(S.bi,t,{f:mf(rt+(q==='y'?c[2]-c[0]-12+(c[2]-c[0]-12+rt<34?12:0):S.bi==='sba'&&s%4===2?12:0)),v:S.bi==='sba'?.115:T.st==='lat'||T.st==='hero'?.18:.25,d:sp*(S.bi==='sba'?.9:2.4),lp:S.bi==='sba'?900:0});}
      if(S.cp[s]==='x'){if(S.arp){const o=[0,1,2,1][(s/2)%4],oc=T.st==='syn'?12:12;pl(S.ci,t,{f:mf(c[o]+oc),v:S.cv*1.35*CG,d:sp*2.2,p:s%4?.35:-.35,e:T.st==='syn'?.35:.2,lp:T.st==='syn'?2600:0});}else c.forEach((m,i)=>pl(S.ci,t+i*.008,{f:mf(m+(S.ci==='bra'||S.ci==='ep'?0:12)),v:S.cv*CG,d:sp*1.8,p:(i-1)*.35,lp:S.ci==='bra'?1900:0,r:.1}));}
      if(s===0&&(full||T.st==='calm'||T.st==='hero'))c.forEach((m,i)=>pl('str',t,{f:mf(m),v:T.st==='calm'?.075:.055,at:.25,d:sp*15,p:(i-1)*.5,lp:1500,r:.3}));
      if(s%2===0&&(bar>=2||T.st==='calm'||kd!=='game')){const L=(B?T.b:T.a)[b].find(q=>q[0]===s/2);if(L){const nm=up?S.l2:S.ld,dn=(nm==='bra'?12:0);pl(nm,t,{f:mf(L[2]-dn),v:{flu:.3,vib:.38,mar:.5,bell:.24,lead:.27,bra:.4}[nm],d:Math.max(.12,L[1]*sp*2*.92),r:.24,e:.18,lp:nm==='lead'?3000:nm==='bra'?2600:0});if(up&&T.st!=='calm'&&L[1]>1)pl('bell',t,{f:mf(L[2]+(L[2]<84?12:0)),v:.04,r:.4,p:-.4});}}
      next+=sp;step++;}}
  let kd='';
  function play(kind){if(!DB.music)return;try{ac();}catch(e){return;}kind=kind||pick();const k=song(kind);if(cur===k&&iv)return;stop();cur=k;kd=kind;T=TR[k];next=AC.currentTime+.1;step=0;{const g=BUS.mus.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(.0001,t);g.linearRampToValueAtTime(k==='calm'?.42:.4,t+.35);}iv=setInterval(()=>{if(AC.state!=='running'){next=Math.max(next,AC.currentTime+.05);}if(next<AC.currentTime-.5)next=AC.currentTime+.05;try{sched();}catch(e){}},30);}
  function stop(){clearInterval(iv);iv=null;if(AC&&BUS){const g=BUS.mus.gain,t=AC.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(Math.max(.0001,g.value),t);g.linearRampToValueAtTime(.0001,t+.12);}}
  function sync(){document.querySelectorAll('.music').forEach(b=>{b.classList.toggle('moff',!DB.music);b.setAttribute('aria-pressed',!!DB.music);});}
  document.querySelectorAll('.music').forEach(b=>b.addEventListener('click',()=>{DB.music=!DB.music;save();sync();DB.music?play():stop();}));sync();
  return {play,stop,sync,TR,get cur(){return cur;},_song:song,_r(k,sec){cur=k;kd='game';T=TR[k];step=0;next=.05;sched(sec);}};})();

/* ================= 3D 공용 ================= */
let V=null;
function getV(){if(V)return V;const T=window.THREE;if(!T)return null;const mc={};
  const lam=c=>mc['l'+c]||(mc['l'+c]=new T.MeshLambertMaterial({color:c}));
  const emi=(c,e,i=.6)=>mc['e'+c+e+i]||(mc['e'+c+e+i]=new T.MeshLambertMaterial({color:c,emissive:e,emissiveIntensity:i}));
  const bas=c=>mc['b'+c]||(mc['b'+c]=new T.MeshBasicMaterial({color:c}));
  const BG=new T.BoxGeometry(1,1,1);
  function box(w,h,d,m,x,y,z,par){const b=new T.Mesh(BG,m);b.scale.set(w,h,d);b.position.set(x,y,z);par.add(b);return b;}
  const tint=(h,c,a)=>new T.Color(h).lerp(new T.Color(c),a).getHex();
  function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=4;return t;}
  function rrect(x,X,Y,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h);}
  function label(txt,bg,fg='#1b1d40',maxW=3.5){const t=canvasTex(1024,220,(x)=>{let fs=112;const F=()=>x.font=`${fs}px Jua, "Noto Sans KR", sans-serif`;F();while(x.measureText(txt).width>930&&fs>36){fs-=4;F();}
      const w=Math.min(1010,x.measureText(txt).width+80);x.fillStyle='#0004';rrect(x,(1024-w)/2,24,w,186,48);x.fill();x.fillStyle=bg;rrect(x,(1024-w)/2,12,w,186,48);x.fill();x.lineWidth=10;x.strokeStyle='#1b1d40';x.stroke();
      x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,512,110);});
    const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true,fog:false}));s.scale.set(maxW,maxW*.215,1);s.renderOrder=6;return s;}
  const dcache={};function digitMat(d){if(dcache[d])return dcache[d];const t=canvasTex(128,128,(x)=>{x.fillStyle='#ffffffd8';rrect(x,10,10,108,108,26);x.fill();x.font='96px Jua, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='#fff';x.strokeText(d,64,70);x.fillStyle='#1b1d40';x.fillText(d,64,70);});return dcache[d]=new T.MeshBasicMaterial({map:t,transparent:true});}
  const ocache={};function orbMat(d,gold){const k=gold?'g':d;if(ocache[k])return ocache[k];const t=canvasTex(128,128,(x)=>{const g=x.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,gold?'#fff6c0':'#ffffff');g.addColorStop(.62,gold?'#ffd23f':'#bff2ff');g.addColorStop(.8,gold?'#ffd23f88':'#55dcff88');g.addColorStop(1,'#55dcff00');
      x.fillStyle=g;x.beginPath();x.arc(64,64,64,0,6.3);x.fill();x.font='70px Jua, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1b1d40';x.fillText(gold?'★':d,64,68);});return ocache[k]=new T.SpriteMaterial({map:t,transparent:true,depthWrite:false});}
  /* --- 캐릭터 만들기 (블록 인형형, 툰 셰이딩) --- */
  const gcache={};
  function smoothN(g){const p=g.attributes.position,n=g.attributes.normal,M=new Map(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),K=i=>Math.round(p.getX(i)*500)+','+Math.round(p.getY(i)*500)+','+Math.round(p.getZ(i)*500);
    for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);b.sub(a);c.sub(a);b.cross(c);for(let j=0;j<3;j++){const k=K(i+j),v=M.get(k);if(v)v.add(b);else M.set(k,b.clone());}}
    for(let i=0;i<p.count;i++){const v=M.get(K(i));if(v.lengthSq()>0){a.copy(v).normalize();n.setXYZ(i,a.x,a.y,a.z);}}}
  function rgeo(w,h,d,r){const k=[w,h,d,r].join('/');if(gcache[k])return gcache[k];const b=Math.min(r,w/2-.01,h/2-.01,d/2-.01),W=w-2*b,H=h-2*b,cr=Math.min(b,W/2,H/2)*.9;const s=new T.Shape();
    s.moveTo(-W/2+cr,-H/2);s.lineTo(W/2-cr,-H/2);s.quadraticCurveTo(W/2,-H/2,W/2,-H/2+cr);s.lineTo(W/2,H/2-cr);s.quadraticCurveTo(W/2,H/2,W/2-cr,H/2);s.lineTo(-W/2+cr,H/2);s.quadraticCurveTo(-W/2,H/2,-W/2,H/2-cr);s.lineTo(-W/2,-H/2+cr);s.quadraticCurveTo(-W/2,-H/2,-W/2+cr,-H/2);
    const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:5});g.center();g.computeVertexNormals();smoothN(g);return gcache[k]=g;}
  const grad=new T.DataTexture(new Uint8Array([128,176,226,255]),4,1,T.LuminanceFormat);grad.minFilter=grad.magFilter=T.NearestFilter;grad.needsUpdate=true;
  const toon=c=>{const k='t'+(typeof c==='number'?c:new T.Color(c).getHex());return mc[k]||(mc[k]=Gfx.rim(new T.MeshToonMaterial({color:c,gradientMap:grad})));};
  const OL=new T.MeshBasicMaterial({color:0x1b1d40,side:T.BackSide});
  function rb(w,h,d,r,m,x,y,z,par,ol=true){const o=new T.Mesh(rgeo(w,h,d,r),m);o.position.set(x,y,z);par.add(o);if(ol){const e=new T.Mesh(o.geometry,OL);const k=.045;e.scale.set((w+k)/w,(h+k)/h,(d+k)/d);o.add(e);}return o;}
  /* 둥근 조형: se=말랑한 덩어리, shell=머리카락·후드 껍질, tuft=휘어진 머리 뭉치 */
  const seC={};const spw=(x,n)=>Math.sign(x)*Math.pow(Math.abs(x),n);
  function seG(w,h,d,n=2.7,tp=0){const k='se'+[w,h,d,n,tp].join('/');if(seC[k])return seC[k];const mx=Math.max(w,h,d),g=new T.SphereGeometry(1,...(mx<.13?[10,8]:mx<.32?[16,11]:mx<.6?[22,15]:[28,20])),P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3();
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const r=Math.pow(Math.abs(v.x)**n+Math.abs(v.y)**n+Math.abs(v.z)**n,-1/n);v.multiplyScalar(r);const t=1+tp*-v.y;P.setXYZ(i,v.x*w/2*t,v.y*h/2,v.z*d/2*t);v.set(spw(v.x,n-1)/w,spw(v.y,n-1)/h+tp*.35/h,spw(v.z,n-1)/d).normalize();N.setXYZ(i,v.x,v.y,v.z);}return seC[k]=g;}
  function se(w,h,d,m,x,y,z,par,ol=true,n=2.7,tp=0){const o=new T.Mesh(seG(w,h,d,n,tp),m);o.position.set(x,y,z);par.add(o);if(ol){const e=new T.Mesh(o.geometry,OL),k=.045;e.scale.set((w+k)/w,(h+k)/h,(d+k)/d);o.add(e);}return o;}
  const HN=2.35,surfZ=(x,y,W,H,D)=>D/2*Math.pow(Math.max(0,1-Math.abs(2*x/W)**HN-Math.abs(2*y/H)**HN),1/HN);
  function facePatch(w,h,mat,y0,W,H,D,par){const k='fp'+[w,h,y0,W,H,D].join('/');let g=seC[k];if(!g){g=seC[k]=new T.PlaneGeometry(w,h,18,16);const P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,surfZ(P.getX(i),P.getY(i)+y0,W,H,D)+.014);}const o=new T.Mesh(g,mat);o.position.y=y0;o.renderOrder=1;par.add(o);return o;}
  const sst=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);};
  function shell(key,W,H,D,cover,vol,m,par,ripple=.012){const k='sh'+[key,W,H,D,vol].join('/');let g=seC[k];if(!g){const q=new T.SphereGeometry(1,72,44),P=q.attributes.position,v=new T.Vector3();const cv0=[];for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const r=Math.pow(Math.abs(v.x)**HN+Math.abs(v.y)**HN+Math.abs(v.z)**HN,-1/HN);v.multiplyScalar(r);const az=Math.atan2(v.x,v.z),c=cover(v.x,v.y,v.z,az),_=cv0.push(c),u=sst(0,.16,c);const sc=c<=0?.95:.985+(vol+.045)*u+ripple*Math.sin(az*15)*u*(1-Math.abs(v.y)**6)+vol*.35*sst(.1,1,v.y);P.setXYZ(i,v.x*W/2*sc,v.y*H/2*sc,v.z*D/2*sc);}
      {const I=q.index.array,K=[];for(let i=0;i<I.length;i+=3)if(cv0[I[i]]>0||cv0[I[i+1]]>0||cv0[I[i+2]]>0)K.push(I[i],I[i+1],I[i+2]);q.setIndex(K);}g=q.toNonIndexed();g.computeVertexNormals();smoothN(g);seC[k]=g;}const o=new T.Mesh(g,m);par.add(o);const e=new T.Mesh(g,OL);e.scale.setScalar(1.028);o.add(e);return o;}
  function tuftG(b){const k='tf'+b;if(seC[k])return seC[k];const g=new T.ConeGeometry(1,1,12,8),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i)+.5,f=Math.pow(Math.max(0,1-y),.62)/Math.max(.001,1-y);P.setX(i,P.getX(i)*(y<1?f:1)+b*y*y);P.setZ(i,P.getZ(i)*(y<1?f:1));P.setY(i,y);}g.computeVertexNormals();return seC[k]=g;}
  function tuft(r,len,m,x,y,z,rx,rz,par,b=.5){const o=new T.Mesh(tuftG(b),m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.scale.set(r,len,r);par.add(o);const e=new T.Mesh(o.geometry,OL);e.scale.set(1+.024/r,1+.03/len,1+.024/r);o.add(e);return o;}
  /* 머리카락 한 가닥: 뿌리는 둥글고 끝은 뾰족한 물방울 */
  function lockG(b){const k='lk'+b;if(seC[k])return seC[k];const pt=[];for(let i=0;i<=11;i++){const y=i/11,r=y<.34?Math.sqrt(Math.max(0,1-(1-y/.34)**2)):Math.pow((1-y)/.66,.8);pt.push(new T.Vector2(Math.max(.0001,r),y));}const g=new T.LatheGeometry(pt,10),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i);P.setX(i,P.getX(i)+b*y*y);}g.computeVertexNormals();return seC[k]=g;}
  function lock(r,len,m,x,y,z,rx,rz,par,b=.4,fl=.6){const o=new T.Mesh(lockG(b),m);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.scale.set(r,len,r*fl);par.add(o);const e=new T.Mesh(o.geometry,OL);e.scale.set(1+.022/r,1+.04/len,1+.022/(r*fl));e.position.y=-.02/len;o.add(e);return o;}
  /* 팔·다리·신발 공통 */
  function shoe3(p,m,sole,z=.07){se(.4,.26,.52,m,0,-.47,z,p,true,2.4);se(.43,.1,.56,sole,0,-.565,z,p,true,3.4);}
  function hand3(p,m,y=-.4,s=1){se(.27*s,.27*s,.27*s,m,0,y,0,p,true,2.2);const q=p.position.x<0?1:-1;se(.11*s,.15*s,.12*s,m,q*.1*s,y+.03,.09*s,p,true,2);}
  const faceCache={};
  function faceMat(E,Mo,ec){const key=E+Mo+ec;if(faceCache[key])return faceCache[key];const iris=byId(ECOL,ec).h;const t=canvasTex(512,512,(x)=>{x.scale(2,2);const ink='#33253d',L=[66,140],R=[190,140];x.lineCap='round';x.lineJoin='round';
      const el=(a,b,rx,ry,c,rot=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(a,b,rx,ry,rot,0,6.3);x.fill();};
      // 크고 동그란 눈: 진한 눈동자 + 아래쪽 색 비침 + 큰 하이라이트
      const eye=(cx,cy,rx=26,ry=40)=>{const o=cx<128?-1:1;el(cx,cy,rx,ry,ink);x.save();x.beginPath();x.ellipse(cx,cy,rx-3,ry-3,0,0,6.3);x.clip();const g=x.createLinearGradient(0,cy-ry*.1,0,cy+ry);g.addColorStop(0,iris+'22');g.addColorStop(.35,iris);g.addColorStop(1,iris);x.fillStyle=g;x.fillRect(cx-rx,cy-ry,rx*2,ry*2);el(cx,cy+ry*.86,rx*.74,ry*.36,'#ffffff80');el(cx,cy-ry*.02,rx*.4,ry*.4,ink);x.restore();x.strokeStyle=ink;x.lineWidth=7;x.beginPath();x.ellipse(cx,cy,rx+.5,ry+.5,0,Math.PI*1.13,Math.PI*1.87);x.stroke();
        el(cx-rx*.26,cy-ry*.4,rx*.46,ry*.34,'#fff');el(cx+rx*.4,cy+ry*.28,rx*.24,ry*.18,'#fff');el(cx-rx*.42,cy+ry*.42,rx*.11,ry*.085,'#ffffffdd');};
      const arc=(cx,cy,up=true,w=21)=>{x.strokeStyle=ink;x.lineWidth=9;x.beginPath();if(up){x.moveTo(cx-w,cy+8);x.quadraticCurveTo(cx,cy-22,cx+w,cy+8);}else{x.moveTo(cx-w,cy-2);x.quadraticCurveTo(cx,cy+18,cx+w,cy-2);}x.stroke();};
      const brow=(cx,cy,a=0,b=6)=>{x.strokeStyle='#6b4a3acc';x.lineWidth=6;x.beginPath();x.moveTo(cx-13,cy+a);x.quadraticCurveTo(cx,cy-b,cx+13,cy-a);x.stroke();};
      const brows=(y=79,a=0,b=6)=>{brow(L[0]+3,y,a,b);brow(R[0]-3,y,-a,b);};
      const heart=(cx,cy,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(cx,cy+s*.9);x.bezierCurveTo(cx-s*1.6,cy-s*.1,cx-s*.8,cy-s*1.3,cx,cy-s*.45);x.bezierCurveTo(cx+s*.8,cy-s*1.3,cx+s*1.6,cy-s*.1,cx,cy+s*.9);x.fill();};
      const star=(cx,cy,r0,c)=>{x.fillStyle=c;x.strokeStyle=ink;x.lineWidth=5;x.beginPath();for(let i=0;i<10;i++){const r=i%2?r0*.52:r0,a=-Math.PI/2+i*Math.PI/5;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}x.closePath();x.stroke();x.fill();};
      [36,220].forEach(a=>{const g=x.createRadialGradient(a,177,2,a,177,25);g.addColorStop(0,'#ff7f9ccc');g.addColorStop(.6,'#ff8fa877');g.addColorStop(1,'#ff8fa800');x.fillStyle=g;x.beginPath();x.ellipse(a,177,25,16,0,0,6.3);x.fill();});
      if(E==='sad'){eye(...L,24,31);eye(...R,24,31);brows(86,8,2);[L,R].forEach(([a,b])=>el(a,b+24,10,5,'#bfe8ff'));}
      else if(E==='blink'){arc(L[0],L[1]+4,false,19);arc(R[0],R[1]+4,false,19);brows();}
      else if(E==='wow'){eye(...L,28,39);eye(...R,28,39);brows(72,0,9);}
      else if(E==='dot'){eye(...L,23,31);eye(...R,23,31);brows(84);}
      else if(E==='sparkle'){eye(...L);eye(...R);x.fillStyle='#fff';[L,R].forEach(([a,b])=>{x.beginPath();for(let i=0;i<8;i++){const r=i%2?2.2:7,q=i*Math.PI/4;x.lineTo(a+9+Math.cos(q)*r,b+12+Math.sin(q)*r);}x.fill();});brows();}
      else if(E==='happy'){arc(...L);arc(...R);brows(86,0,8);}
      else if(E==='wink'){eye(...L);arc(...R);brows();}
      else if(E==='sleepy'){arc(L[0],L[1]+4,false);arc(R[0],R[1]+4,false);brows(92,2,3);}
      else if(E==='brave'){eye(...L,25,32);eye(...R,25,32);x.strokeStyle='#5a3d30';x.lineWidth=9;x.beginPath();x.moveTo(L[0]-16,80);x.lineTo(L[0]+16,88);x.moveTo(R[0]+16,80);x.lineTo(R[0]-16,88);x.stroke();}
      else if(E==='heart'){heart(...L,25,'#ff4d7d');heart(...R,25,'#ff4d7d');[L,R].forEach(([a,b])=>el(a-10,b-11,6,5,'#fff'));}
      else{star(...L,29,'#ffc928');star(...R,29,'#ffc928');[L,R].forEach(([a,b])=>el(a-6,b-7,5,4,'#fff'));}
      // 작고 귀여운 입
      const my=177;x.strokeStyle=ink;x.lineWidth=6;const smile=(w=11,d=9)=>{x.beginPath();x.moveTo(128-w,my-2);x.quadraticCurveTo(128,my+d,128+w,my-2);x.stroke();};
      const open=(w,h,tongue=true)=>{const pt=()=>{x.beginPath();x.moveTo(128-w,my-5);x.quadraticCurveTo(128,my-1,128+w,my-5);x.bezierCurveTo(128+w,my+h,128-w,my+h,128-w,my-5);x.closePath();};x.save();pt();x.fillStyle='#8a2f45';x.fill();x.clip();if(tongue)el(128,my+h*.72,w*.75,h*.36,'#ff8a9c');x.restore();pt();x.strokeStyle=ink;x.lineWidth=4.5;x.stroke();};
      if(Mo==='none'){}else if(Mo==='smile')smile();else if(Mo==='grin')open(15,24);
      else if(Mo==='cat'){x.lineWidth=5.5;x.beginPath();x.moveTo(113,my-3);x.quadraticCurveTo(120,my+9,128,my-2);x.quadraticCurveTo(136,my+9,143,my-3);x.stroke();}
      else if(Mo==='tongue'){el(133,my+8,7,9,'#ff8a9c');smile(12,9);}
      else if(Mo==='frown'){x.beginPath();x.moveTo(118,my+6);x.quadraticCurveTo(128,my-7,138,my+6);x.stroke();}
      else if(Mo==='o'){el(128,my+3,8,10,ink);el(128,my+7,4.5,4,'#ff8a9c');}
      else{open(18,26);x.fillStyle='#fff';x.beginPath();x.moveTo(114,my-2);x.quadraticCurveTo(128,my+2,142,my-2);x.lineTo(140,my+4);x.quadraticCurveTo(128,my+8,116,my+4);x.closePath();x.fill();}});
    return faceCache[key]=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});}
  const decal={};function decalMat(kind){if(decal[kind])return decal[kind];const t=canvasTex(128,128,(x)=>{
      if(kind==='star'||kind==='hero'){x.fillStyle=kind==='hero'?'#ffd23f':'#fff3b0';x.strokeStyle='#1b1d40';x.lineWidth=6;x.beginPath();if(kind==='hero'){x.moveTo(74,10);x.lineTo(34,70);x.lineTo(62,70);x.lineTo(50,118);x.lineTo(96,52);x.lineTo(66,52);x.closePath();}else for(let i=0;i<10;i++){const r=i%2?24:52,a=-Math.PI/2+i*Math.PI/5;x.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r);}x.closePath();x.fill();x.stroke();}
      else if(kind==='astro'){x.fillStyle='#3a7bff';x.beginPath();x.arc(64,64,52,0,6.3);x.fill();x.fillStyle='#fff';x.font='bold 46px sans-serif';x.textAlign='center';x.fillText('4',64,80);}
      else if(kind==='knight'){x.fillStyle='#ffd23f';x.strokeStyle='#1b1d40';x.lineWidth=6;x.beginPath();x.moveTo(20,14);x.lineTo(108,14);x.lineTo(108,60);x.quadraticCurveTo(108,104,64,120);x.quadraticCurveTo(20,104,20,60);x.closePath();x.fill();x.stroke();x.fillStyle='#ff5f8a';x.fillRect(56,26,16,78);x.fillRect(34,50,60,16);}});
    return decal[kind]=new T.MeshBasicMaterial({map:t,transparent:true});}
  function plane(w,h,m,x,y,z,par){const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);par.add(p);return p;}
  function chibi(u){[u.ll,u.lr].forEach((p,i)=>{p.scale.set(.74,.66,.82);p.position.y=.41;p.position.x=(i?1:-1)*.15;});u.body.scale.set(.66,.7,.72);u.body.position.y=-.09;[u.al,u.ar].forEach((p,i)=>{p.scale.set(.66,.68,.66);p.position.y=.745;p.position.x=(i?1:-1)*.335;});u.head.scale.set(1.36,1.27,1.3);u.head.position.y=1.36;}
  function character(look){if(look&&look.zodiac&&ZOO[look.zodiac])return zodiac(look.zodiac,look);const L=normLook(look),O=L.outfit,skinH=byId(SKINS,L.skin).h,shH=byId(CLOTH,L.shirt).h,hairH=byId(HAIRC,L.hairc).h;
    const skin=(()=>{const k='sk'+skinH;if(!mc[k]){const m=toon(skinH).clone();m.emissive=new T.Color(tint(skinH,0xff9a8a,.35));m.emissiveIntensity=.07;Gfx.rim(m);mc[k]=m;}return mc[k];})(),white=toon(0xffffff),yel=toon(0xffd23f),org=toon(0xff8a3d),dark=toon(0x2d3048);
    let topH=shH,botH=byId(CLOTH,L.pants).h,handM=skin,shoeH=0x3a3d5c;
    if(O==='hero'){botH=tint(shH,0x000000,.28);shoeH=tint(shH,0x000000,.45);}
    if(O==='cat'||O==='bear'||O==='dino'){botH=shH;shoeH=tint(shH,0x000000,.3);}
    if(O==='wizard'){botH=tint(shH,0x000000,.3);}
    if(O==='astro'){topH=0xf4f6ff;botH=0xf4f6ff;shoeH=0x9aa3c6;handM=white;}
    if(O==='knight'){topH=0xc9d1e6;botH=0xaab3cc;shoeH=0x6b7290;handM=toon(0xaab3cc);}
    const HB=O==='hanbok'||O==='chima',SK=O==='sport';if(HB){botH=O==='hanbok'?0xf4ecff:shH;shoeH=0xfff3f0;}if(SK){botH=skinH;shoeH=0xf4f6ff;}if(O==='rain'){botH=byId(CLOTH,L.pants).h;shoeH=0xff5f6d;}if(O==='chef'){topH=0xffffff;botH=0x3a3f5c;shoeH=0x22263f;}
    if(O==='golden'){topH=0xffcf3a;botH=0xe0a400;shoeH=0x8a5a00;handM=white;}
    const top=toon(topH),bot=toon(botH),shoe=toon(shoeH),belly=toon(tint(topH,0xffffff,.55)),hairM=toon(hairH);
    const g=new T.Group(),U={},mk=(y,x=0,par=g)=>{const p=new T.Group();p.position.set(x,y,0);par.add(p);return p;};
    // 다리
    const ll=mk(.62,-.19),lr=mk(.62,.19);[ll,lr].forEach(p=>{se(.36,.5,.38,bot,0,-.2,0,p,true,3);if(O==='basic')se(.34,.09,.36,toon(0xffffff),0,-.37,.0,p,false,3);shoe3(p,shoe,O==='basic'?toon(0xffffff):toon(tint(shoeH,0x000000,.35)));});
    // 몸통
    const body=mk(0);se(.78,.7,.56,top,0,.95,0,body,true,2.8,.1);
    if(O==='basic'){se(.81,.13,.6,toon(tint(topH,0x000000,.2)),0,.68,0,body,true,3);const co=new T.Mesh(new T.TorusGeometry(.25,.06,8,22),toon(tint(topH,0xffffff,.5)));co.rotation.x=Math.PI/2-.12;co.position.set(0,1.26,.02);body.add(co);se(.3,.6,.1,L.shirt==='white'?toon(0x9fd0ff):white,0,.96,.262,body,false,3.4);[-1,1].forEach(q=>{const lp=se(.1,.62,.09,toon(tint(topH,0xffffff,.28)),q*.18,.96,.272,body,false,3);lp.rotation.z=q*.04;});}
    if(O==='cat'||O==='bear'||O==='dino')se(.5,.48,.16,belly,0,.93,.24,body,false);
    if(O==='basic')plane(.2,.2,decalMat('star'),0,1.02,.318,body);
    if(HB){const w2=toon(0xffffff),rb2=toon(O==='chima'?0xe8434f:0x3a4fb8),cu=toon(0xffd23f);[-1,1].forEach(q=>{const c=se(.1,.44,.1,w2,q*.09,1.1,.27,body,true,3);c.rotation.z=q*-.38;});se(.12,.1,.08,rb2,.07,.93,.32,body,true,2);const r1=se(.09,.42,.05,rb2,.14,.74,.35,body,true,3);r1.rotation.z=.12;const r2=se(.09,.32,.05,rb2,.01,.77,.36,body,true,3);r2.rotation.z=-.16;
      if(O==='chima'){const pts=[[.38,.74],[.5,.55],[.66,.3],[.74,.05]].map(([r,y])=>new T.Vector2(r,y)),g2=new T.LatheGeometry(pts.reverse(),28),cm=toon(tint(shH,0xff4d8d,.55));const sk=new T.Mesh(g2,cm);cm.side=T.DoubleSide;body.add(sk);const hem=new T.Mesh(new T.TorusGeometry(.735,.035,8,32),cu);hem.rotation.x=Math.PI/2;hem.position.y=.07;body.add(hem);for(let k=0;k<7;k++){const a=k/7*6.283;se(.09,.09,.05,cu,Math.sin(a)*.71,.2,Math.cos(a)*.71,body,false,2);}}
      else{const vs=se(.8,.36,.58,toon(tint(shH,0x20285a,.55)),0,.8,-.005,body,true,3);vs.scale.z=.99;}}
    if(SK){se(.8,.28,.6,toon(tint(shH,0x000000,.35)),0,.6,0,body,true,3);[-.24,.24].forEach(x=>se(.09,.62,.08,white,x,.98,.255,body,false,3));const nt=canvasTex(128,128,x=>{x.font='104px Jua, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=14;x.strokeStyle='#1b1d40';x.strokeText('7',64,70);x.fillStyle='#fff';x.fillText('7',64,70);});const nm=decal.n7||(decal.n7=new T.MeshBasicMaterial({map:nt,transparent:true}));plane(.32,.32,nm,0,1.0,.292,body);const nb=plane(.4,.4,nm,0,1.0,-.292,body);nb.rotation.y=Math.PI;[ll,lr].forEach(p=>se(.39,.2,.41,white,0,-.32,0,p,true,3));}
    if(O==='rain'){se(.96,.44,.78,top,0,.62,0,body,true,2.6,.2);se(.05,.72,.05,white,0,.86,.31,body,false,3);[1.06,.86,.66].forEach(y=>se(.09,.09,.06,toon(0xffd23f),.09,y,.33,body,true,2));const hd=se(.84,.34,.4,top,0,1.2,-.26,body,true,2.4);hd.rotation.x=.3;}
    if(O==='chef'){const rd=toon(0xff5f5f);se(.7,.66,.5,toon(tint(shH,0xffffff,.1)),0,.68,.075,body,true,3);[-1,1].forEach(q=>[1.12,.98].forEach(y=>se(.08,.08,.05,toon(0xffcf3a),q*.12,y,.31,body,true,2)));const co=new T.Mesh(new T.TorusGeometry(.26,.075,8,22),rd);co.rotation.x=Math.PI/2-.12;co.position.set(0,1.27,.02);body.add(co);se(.16,.16,.1,rd,0,1.17,.3,body,true,2);}
    if(O==='hero'){plane(.34,.34,decalMat('hero'),0,1.02,.292,body);se(.84,.11,.62,yel,0,.69,0,body,true,3);}
    if(O==='golden'){plane(.34,.34,decalMat('star'),0,1.02,.292,body);se(.84,.11,.62,toon(0x9466ff),0,.69,0,body,true,3);rb(.86,.12,.52,.05,emi(0xfff3b0,0xffcc00,.5),0,1.24,0,body);}
    if(O==='astro'){plane(.22,.22,decalMat('astro'),-.18,1.08,.292,body);rb(.36,.14,.04,.02,toon(0xff8a3d),.12,.86,.23,body,false);rb(.62,.6,.3,.1,white,0,1,-.36,body);}
    if(O==='knight'){plane(.3,.34,decalMat('knight'),0,1,.292,body);se(.84,.11,.62,toon(0x8a6a3a),0,.7,0,body,true,3);}
    if(O==='wizard'){const robe=toon(shH);rb(.92,.62,.6,.14,robe,0,.38,0,body);rb(.82,.12,.5,.05,yel,0,1.24,0,body);for(let i=0;i<5;i++)rb(.07,.07,.02,.02,emi(0xffe27a,0xffc400,.9),-.3+i*.15,.25+((i*37)%5)*.08,.31,body,false);}
    if(O==='dino'){for(let i=0;i<3;i++){const s=rb(.14,.18,.16,.04,toon(tint(shH,0xffffff,.45)),0,1.18-i*.2,-.27,body);s.rotation.x=.4;}const tl=mk(.62,0,body);tl.position.z=-.22;U.tail=tl;rb(.34,.3,.4,.12,top,0,0,-.2,tl);rb(.24,.22,.34,.1,top,0,-.06,-.5,tl);rb(.14,.14,.26,.06,top,0,-.1,-.74,tl);}
    if(O==='cat'){const tl=mk(.72,0,body);tl.position.z=-.24;U.tail=tl;rb(.12,.12,.36,.05,top,0,0,-.16,tl);const t2=rb(.12,.36,.12,.05,top,0,.18,-.32,tl);t2.rotation.x=-.3;}
    if(O==='bear'){const tl=mk(.74,0,body);tl.position.z=-.26;U.tail=tl;rb(.2,.2,.16,.09,belly,0,0,-.04,tl);}
    // 팔
    const al=mk(1.18,-.52),ar=mk(1.18,.52);[al,ar].forEach(p=>{{const w=O==='wizard'?.38:.3;se(w,.42,w+.02,top,0,-.12,0,p,true,2.5,O==='wizard'?.18:.06);if(O==='basic')se(.31,.09,.32,toon(tint(topH,0xffffff,.5)),0,-.28,0,p,true,3);if(HB)se(.36,.13,.37,toon(O==='chima'?0xffd23f:0xffffff),0,-.27,0,p,true,3);if(SK)se(.31,.08,.33,white,0,-.27,0,p,true,3);hand3(p,handM);}});
    if(O==='knight')[al,ar].forEach(p=>rb(.36,.16,.4,.06,toon(0xe3e8f5),0,.02,0,p));
    if(O==='hero'||O==='golden'){const cp=mk(1.24,0,body);cp.position.z=-.25;U.cape=cp;const cm=toon(O==='golden'?0x9466ff:['pink','orange','yellow'].includes(L.shirt)?0x3a7bff:0xff4d6d);rb(.74,.92,.05,.02,cm,0,-.46,0,cp);cp.rotation.x=.18;}
    // 머리
    const head=mk(1.73);const HW=1.08,HH=.98,HD=.98,TOP=HH/2;se(HW,HH,HD,skin,0,0,0,head,true,HN);
    U.face=facePatch(.94,.84,faceMat(L.eyes,L.mouth,L.ec),-.07,HW,HH,HD,head);U.eyes=L.eyes;U.mouth=L.mouth;U.ec=L.ec;if(!['bob','long','curly','twin','wave','bowl','wolf'].includes(L.hair)&&!['cat','bear','dino'].includes(O))[-1,1].forEach(s=>{se(.16,.24,.18,skin,s*(HW/2+.01),-.1,-.02,head,true,2.2);se(.07,.13,.05,toon(tint(skinH,0xff7a7a,.3)),s*(HW/2+.045),-.1,.06,head,false,2);});
    const hood=(O==='cat'||O==='bear'||O==='dino')?top:null;
    if(hood){shell('hood',HW,HH,HD,(x,y,z)=>z>0?Math.sqrt((x/.84)**2+((y+.12)/.72)**2)-1:1,.1,hood,head,0);
      if(O==='cat')[-1,1].forEach(s=>{const e=rb(.26,.3,.14,.06,hood,s*.32,TOP+.14,-.02,head);e.rotation.z=-s*.35;rb(.12,.16,.04,.02,toon(0xff9fcf),s*.32,TOP+.12,.06,head,false).rotation.z=-s*.35;});
      if(O==='bear')[-1,1].forEach(s=>{rb(.3,.28,.16,.13,hood,s*.38,TOP+.08,-.02,head);rb(.16,.14,.04,.06,belly,s*.38,TOP+.07,.06,head,false);});
      if(O==='dino'){for(let i=0;i<4;i++){const s=rb(.16,.2,.18,.04,toon(tint(shH,0xffffff,.45)),0,TOP+.16-i*.05,.3-i*.26,head);s.rotation.x=.5;}rb(.22,.1,.12,.04,white,-.3,TOP-.22,HD/2+.04,head);rb(.22,.1,.12,.04,white,.3,TOP-.22,HD/2+.04,head);}}
    else if(L.hair!=='none'){const hk0=head.children.length,hm=hairM,FZ=HD/2+.03,capHat=['explorer','cap','beanie','crown','santa','pirate','wizard'].includes(L.hat)&&O!=='astro';
      const V0=capHat?.05:.125,W=HW,H2=HH,zz=(a,n)=>Math.abs(((a*n/Math.PI+100)%1)*2-1),h=L.hair;
      const line={short:a=>.4-.13*zz(a+.25,4.2),side:a=>.44-.3*sst(-.5,.95,a)+.1*zz(a,5),spiky:a=>.44-.24*zz(a+.35,4.5),mohawk:()=>.62,bob:a=>.3-.05*zz(a+.4,7),long:a=>.62-.42*sst(.05,.75,Math.abs(a)),twin:a=>.38-.12*zz(a+.37,3.6),pony:a=>.56-.3*sst(-.65,.75,-a),bun:a=>.6-.3*sst(.1,.8,Math.abs(a)),curly:a=>.4-.1*zz(a,6),wolf:a=>.36-.14*zz(a+.2,4.6),part:a=>.6-.36*sst(.02,.7,Math.abs(a+.12)),flow:a=>.5-.06*zz(a,5),bowl:()=>.2,wave:a=>.6-.4*sst(.05,.8,Math.abs(a+.15)),braid:a=>.58-.32*sst(.05,.8,Math.abs(a)),space:a=>.36-.1*zz(a+.3,4.4),sidepony:a=>.56-.32*sst(-.65,.75,a)}[h]||(()=>.4);
      const sd={short:.12,side:.08,spiky:.12,mohawk:.3,bob:-.86,long:-1.4,twin:.0,pony:-.0,bun:.0,curly:-.35,wolf:-.34,part:.02,flow:.2,bowl:-.16,wave:-1.4,braid:-.05,space:.0,sidepony:.0}[h]??0,bk={bob:-.9,long:-1.4,curly:-.7,mohawk:-.35,wolf:-.95,wave:-1.4,bowl:-.5}[h]??-.62,s0=['bob','long','wave','bowl'].includes(h)?.82:.95;
      shell('h_'+h+(capHat?'c':''),HW,HH,HD,(x,y,z,az)=>{const A=Math.abs(az),fr=line(az),q=sst(s0,s0+.3,A);let yh=fr+(sd-fr)*q;yh+=(bk-yh)*sst(1.6,2.1,A);if(A>1.0&&A<1.35&&['short','side','spiky','pony','bun','part','flow','braid','space','sidepony'].includes(h))yh-=.22;return y-yh;},h==='mohawk'?.0:h==='curly'?.12:V0,h==='mohawk'?toon(tint(hairH,skinH,.35)):hm,head);
      const hl=toon(tint(hairH,0xffffff,.07)),bang=(L)=>L.forEach(([x,y,len,lean,r],q)=>{y-=.03;lock((r||.15)*1.16,len*1.62,q%2?hl:hm,x*1.0,y+.09,surfZ(x,Math.min(.4,y+.05),HW,HH,HD)-.02,Math.PI-.3,lean*.75,head,.3*Math.sign(lean||1));});
      if(h==='short')bang([[-.36,.36,.3,.3],[-.17,.39,.27,.22,.16],[.03,.4,.3,.12,.16],[.22,.38,.24,-.15],[.39,.33,.3,-.32]]);
      if(h==='side')bang([[-.3,.42,.22,-.75,.17],[-.08,.41,.32,-.62,.18],[.15,.38,.36,-.5,.18],[.36,.31,.38,-.32,.16]]);
      if(h==='spiky')bang([[-.37,.36,.34,.45,.14],[-.15,.4,.36,.18,.14],[.08,.4,.32,-.1,.14],[.27,.37,.36,-.3,.14],[.42,.3,.3,-.45,.13]]);
      if(h==='bob')bang([[-.36,.38,.28,.08,.15],[-.18,.4,.28,.05,.15],[0,.41,.27,0,.15],[.18,.4,.28,-.05,.15],[.36,.38,.28,-.08,.15]]);
      if(h==='long')bang([[-.1,.44,.3,.75,.17],[-.29,.37,.34,.5,.16],[.1,.44,.3,-.75,.17],[.29,.37,.34,-.5,.16]]);
      if(h==='twin')bang([[-.33,.38,.3,.32,.15],[-.12,.41,.27,.15,.15],[.09,.41,.29,-.1,.15],[.3,.38,.3,-.3,.15]]);
      if(h==='pony')bang([[.28,.41,.24,.7,.16],[.05,.42,.32,.55,.17],[-.18,.39,.34,.42,.17],[-.37,.32,.36,.25,.15]]);
      if(h==='bun')bang([[-.24,.41,.22,.6,.15],[.24,.41,.22,-.6,.15]]);
      if(h==='wolf'){bang([[-.37,.35,.36,.35],[-.19,.39,.32,.24,.15],[0,.4,.34,-.1,.15],[.2,.38,.3,.2,.15],[.38,.33,.38,-.35]]);[-1,1].forEach(s=>{lock(.2,.62,hm,s*(HW/2-.02),.16,.02,Math.PI,s*.22,head,s*.35,.9);lock(.19,.56,hl,s*(HW/2-.12),-.04,-.24,Math.PI,s*.42,head,s*.5,.9);lock(.2,.5,hm,s*.2,-.2,-HD/2+.02,Math.PI+.3,s*.18,head,s*.3,.9);});if(!capHat){tuft(.14,.3,hm,.08,TOP+.02,0,-.5,-.5,head,.8);tuft(.12,.24,hm,-.12,TOP+.02,-.05,-.6,.5,head,-.8);}}
      if(h==='part'){bang([[-.17,.47,.34,.95,.19],[-.34,.38,.34,.55,.17],[-.03,.47,.38,-.95,.2],[.2,.42,.38,-.7,.19],[.38,.33,.34,-.35,.16]]);if(!capHat)[[-.24,.16],[.02,.2],[.27,.14],[-.1,-.2],[.2,-.22]].forEach(([x,z])=>se(.42,.3,.42,hm,x,TOP-.0-Math.abs(x)*.25,z,head,true,2.2));}
      if(h==='flow'&&!capHat)[[-.36,.26,.36,.55],[-.18,.34,.46,.3],[0,.36,.52,.1],[.18,.34,.48,-.15],[.36,.26,.38,-.45],[-.24,.02,.4,.45],[.02,.06,.46,.05],[.26,.02,.4,-.4]].forEach(([x,z,l,rz],q)=>lock(.2,l*1.15,q%2?hl:hm,x,TOP-.18-Math.abs(x)*.2,z,z>.2?-.12:-.6,rz,head,-x*.6-.15,.9));
      if(h==='bowl')bang([[-.42,.36,.33,.03,.17],[-.25,.4,.33,.02,.17],[-.08,.41,.33,.01,.17],[.09,.41,.33,-.01,.17],[.26,.4,.33,-.02,.17],[.42,.36,.33,-.03,.17]]);
      if(h==='wave'){bang([[-.18,.45,.34,.8,.18],[-.35,.36,.36,.45,.16],[0,.46,.38,-.85,.19],[.24,.41,.38,-.6,.17],[.4,.32,.34,-.3,.15]]);se(1.1,.94,.42,hm,0,-.24,-.32,head,true,2.8);[-1,1].forEach(s=>[[.5,.12,.3],[.57,-.12,.32],[.53,-.35,.31],[.59,-.56,.27],[.5,-.74,.19]].forEach(([x,y,w],q)=>se(w,w*.98,w*1.15,q%2?hl:hm,s*x,y,.02-q*.03,head,true,2.1)));}
      if(h==='braid'){bang([[-.1,.45,.3,.75,.17],[-.29,.38,.32,.5,.16],[.1,.45,.3,-.75,.17],[.29,.38,.32,-.5,.16]]);[-1,1].forEach(s=>{[0,1,2,3].forEach(q=>se(.25-q*.018,.21,.25-q*.018,q%2?hl:hm,s*(HW/2+.02+(q%2?.035:0)),-.2-q*.155,.1,head,true,2.1));se(.15,.09,.15,toon(0xff6fae),s*(HW/2+.03),-.79,.1,head);lock(.1,.24,hm,s*(HW/2+.03),-.78,.1,Math.PI,0,head,0,1);});}
      if(h==='space'){bang([[-.33,.38,.3,.32,.15],[-.12,.41,.29,.15,.15],[.1,.41,.29,-.15,.15],[.32,.38,.3,-.32,.15]]);if(!capHat)[-1,1].forEach(s=>{se(.42,.4,.42,hm,s*.42,TOP+.04,-.06,head,true,2.1);se(.24,.1,.24,toon(0xffd23f),s*.32,TOP-.08,-.03,head).rotation.z=-s*.7;});}
      if(h==='sidepony'){bang([[-.28,.41,.24,-.7,.16],[-.05,.42,.32,-.55,.17],[.18,.39,.34,-.42,.17],[.37,.32,.36,-.25,.15]]);se(.2,.2,.22,toon(0x5ad1ff),HW/2+.04,.2,-.1,head);[[.13,.08,.34],[.2,-.12,.38],[.18,-.34,.34],[.24,-.53,.26]].forEach(([x,y,w],q)=>se(w,w,w,q%2?hl:hm,HW/2+x,y,-.1,head,true,2.1));lock(.12,.3,hm,HW/2+.24,-.55,-.1,Math.PI,-.1,head,.3,1);}
      if(['short','side','spiky','pony','bun','twin','part','braid','space','sidepony'].includes(h))[-1,1].forEach(s=>{lock(.13,h==='twin'||h==='bun'||h==='pony'?.66:.46,hm,s*(HW/2-.03),.2,.2,Math.PI-.05,s*.02,head,-s*.2,.9);});
      if(h==='mohawk'&&!capHat)for(let k=0;k<6;k++){const a=.75-k*.42;tuft(.17,.46-Math.abs(k-1.6)*.05,hm,0,Math.cos(a)*(TOP-.06),Math.sin(a)*(HD/2-.05),a*1.0-.25,0,head,0);}
      if(h==='short'&&!capHat){tuft(.13,.26,hm,.06,TOP+.02,.02,-.5,-.35,head,.8);tuft(.1,.2,hm,-.1,TOP+.02,-.06,-.6,.35,head,-.8);}
      if(h==='side'){if(!capHat){tuft(.15,.34,hm,-.06,TOP+.0,.12,-.1,-.7,head,.3);tuft(.13,.3,hm,.1,TOP-.02,-.02,-.3,-.85,head,.3);tuft(.1,.2,hm,-.2,TOP,.0,-.3,.25,head,-.3);}}
      if(h==='spiky'&&!capHat)[[-.4,.12,.36,1.0],[-.2,.2,.46,.5],[.02,.24,.52,.02],[.24,.2,.46,-.5],[.42,.1,.36,-1.0],[-.24,-.22,.42,.55],[.22,-.24,.42,-.5],[0,-.36,.4,0]].forEach(([x,z,l,rz])=>tuft(.17,l,hm,x,TOP-.12-Math.abs(x)*.25,z,z>0?.15:-.75,rz,head,-x*.5));
      if(h==='long'){se(1.08,.98,.42,hm,0,-.26,-.32,head,true,2.8);[-1,1].forEach(s=>{const k=se(.22,.8,.34,hm,s*.53,-.22,.06,head,true,2.4);k.rotation.z=s*.06;});if(!capHat)tuft(.07,.26,hm,0,TOP+.04,.05,-.3,.3,head,-1);}
      if(h==='bob'){[-1,1].forEach(s=>{const k=se(.24,.62,.6,hm,s*.53,-.16,-.02,head,true,2.6);k.rotation.z=-s*.08;});se(1.08,.62,.36,hm,0,-.2,-.34,head,true,3);}
      if(h==='pony'){se(.24,.24,.2,toon(0xff6fae),0,.24,-HD/2-.06,head);[[.17,-.2,.36],[-.0,-.3,.4],[-.18,-.3,.36],[-.35,-.25,.28],[-.48,-.17,.18]].forEach(([y,z,w])=>se(w,.32,w*.9,hm,0,y,-HD/2+z+.04,head,true,2.1));}
      if(h==='twin')[-1,1].forEach(s=>{se(.18,.18,.2,toon(0xff6fae),s*(HW/2+.06),.22,-.12,head);se(.38,.44,.36,hm,s*(HW/2+.24),.1,-.14,head,true,2.2);tuft(.18,.62,hm,s*(HW/2+.27),.02,-.14,Math.PI,-s*.12,head,s*.6);});
      if(h==='bun'&&!capHat){se(.44,.4,.44,hm,0,TOP+.24,-.1,head,true,2.1);const k=new T.Mesh(new T.TorusGeometry(.19,.05,8,20),toon(0xff6fae));k.rotation.x=Math.PI/2;k.position.set(0,TOP+.09,-.1);head.add(k);}
      if(h==='curly')for(let r=0;r<3;r++)for(let k=0;k<[5,9,10][r];k++){const n=[5,9,10][r],a=k/n*6.283+r*.4,el=[1.15,.68,.18][r],x=Math.sin(a)*Math.cos(el)*.52,z=Math.cos(a)*Math.cos(el)*.46,y=Math.sin(el)*.5;if(capHat&&r===0)continue;if(r===2&&z>.12)continue;se(.33,.31,.33,hm,x*1.02,y+.03,z,head,true,2.1);}
      U.hairKids=head.children.slice(hk0);}
    // 안경
    const G=L.glasses,gy=-.04,gz=HD/2+.05;
    if(G==='round'||G==='star'||G==='heart'||G==='sunglass'){const fm=toon(G==='heart'?0xff4d8d:G==='star'?0xffc400:0x2a2d44);
      [-1,1].forEach(s=>{const cx=s*.165;if(G==='round'){const r=new T.Mesh(new T.TorusGeometry(.12,.024,8,24),fm);r.position.set(cx,gy,gz);head.add(r);}
        else if(G==='sunglass'){rb(.28,.2,.05,.06,toon(0x1b1d40),cx,gy,gz,head,false);rb(.1,.04,.01,.01,toon(0x8090c0),cx-.05,gy+.05,gz+.03,head,false);}
        else{const sh=new T.Shape();if(G==='heart'){sh.moveTo(0,-.12);sh.bezierCurveTo(-.2,0,-.12,.14,0,.06);sh.bezierCurveTo(.12,.14,.2,0,0,-.12);}else{for(let i=0;i<10;i++){const r=i%2?.07:.16,a=Math.PI/2+i*Math.PI/5;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r);}}
          const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:false}),fm);m.position.set(cx,gy,gz-.01);head.add(m);const ln=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:G==='heart'?0xffc4dc:0xfff2a0,transparent:true,opacity:.55}));ln.scale.setScalar(.75);ln.position.set(cx,gy,gz+.025);head.add(ln);}});
      rb(.1,.035,.03,.01,fm,0,gy+.03,gz,head,false);[-1,1].forEach(s=>rb(.03,.035,.4,.01,fm,s*(HW/2+.01),gy+.03,gz-.22,head,false));}
    // 모자
    const H=mk(-.05,0,head),ht=TOP+.04;if(['explorer','cap','beanie','santa'].includes(L.hat))H.scale.set(1.06,1,1.06);if(!hood&&O!=='astro'){
    if(L.hat==='explorer'){se(1.42,.1,1.32,yel,0,ht-.06,0,H,true,2.3);se(.92,.56,.88,yel,0,ht+.08,0,H,true,2.5);se(.96,.11,.92,org,0,ht+.03,0,H,false,2.6);se(.15,.15,.08,emi(0x55dcff,0x2299ff,.8),0,ht+.09,.47,H,true,2);}
    else if(L.hat==='cap'){const cm=toon(tint(shH,0xffffff,.1));se(1.14,.66,1.06,cm,0,ht-.1,-.01,H,true,2.5);const bl=se(.82,.08,.62,white,0,ht-.18,.6,H,true,2.4);bl.rotation.x=.12;se(.14,.08,.14,white,0,ht+.23,0,H);se(.3,.24,.06,white,0,ht+.0,.5,H,false,2.3);}
    else if(L.hat==='beanie'){se(1.08,.76,1.02,org,0,ht-.02,0,H,true,2.4);se(1.16,.22,1.08,toon(0xfff0d6),0,ht-.14,0,H,true,3);se(.3,.3,.3,white,0,ht+.42,0,H,true,2);}
    else if(L.hat==='catear'||L.hat==='bunnyear'){const bun=L.hat==='bunnyear',em2=bun?white:hairM,pk=toon(0xff9fcf);[-1,1].forEach(s=>{const e=rb(bun?.18:.26,bun?.62:.3,.12,.05,em2,s*(bun?.22:.32),ht+(bun?.32:.1),0,H);e.rotation.z=-s*(bun?.12:.32);const i=rb(bun?.09:.12,bun?.42:.16,.04,.02,pk,s*(bun?.22:.32),ht+(bun?.32:.09),.07,H,false);i.rotation.z=e.rotation.z;});}
    else if(L.hat==='crown'){const gold=toon(0xffd23f);rb(.84,.2,.76,.05,gold,0,ht+.06,0,H);[[-.3,-.27],[.3,-.27],[-.3,.27],[.3,.27],[0,.3]].forEach(([x,z])=>rb(.14,.24,.14,.04,gold,x,ht+.26,z,H));rb(.14,.14,.05,.03,emi(0xff6fae,0xff3d8a,.7),0,ht+.06,.4,H,false);}
    else if(L.hat==='headphone'){const hb=toon(0x2a2f58);const bd=new T.Mesh(new T.TorusGeometry(.66,.06,8,28,Math.PI),hb);bd.position.y=.0;H.add(bd);[-1,1].forEach(s=>{se(.24,.42,.42,toon(0x55dcff),s*.65,-.04,0,H,true,2.3);se(.1,.26,.26,white,s*.77,-.04,0,H,false,2.1);});}
    else if(L.hat==='ribbon'){const rm=toon(0xff5fa8);[-1,1].forEach(s=>{const w=rb(.3,.26,.12,.1,rm,-.26+s*.17,ht+.06,.1,H);w.rotation.z=s*.45;});rb(.12,.12,.14,.05,toon(0xff9fcf),-.26,ht+.06,.12,H);}
    else if(L.hat==='flower'){rb(HW+.14,.08,.16,.04,toon(0x6ccf3a),0,ht-.02,.06,H);[[-.36,0xff9fcf],[0,0xffd23f],[.36,0x8fd4ff]].forEach(([x,c])=>{for(let k=0;k<5;k++){const a=k/5*6.28;rb(.11,.11,.06,.05,toon(c),x+Math.cos(a)*.09,ht+.08+Math.sin(a)*.09,.14,H,false);}rb(.08,.08,.07,.04,toon(0xffe27a),x,ht+.08,.16,H,false);});}
    else if(L.hat==='santa'){const sr=toon(0xe8434f),sw=toon(0xffffff);tuft(.47,.86,sr,0,ht-.12,-.02,-.12,0,H,.95);se(1.08,.24,1.02,sw,0,ht-.12,0,H,true,2.8);se(.25,.25,.25,sw,.45,ht+.72,-.12,H,true,2);}
    else if(L.hat==='pirate'){const pm2=toon(0x2d3048);rb(1.36,.1,.8,.05,pm2,0,ht+.02,0,H);rb(.92,.34,.62,.1,pm2,0,ht+.2,0,H);[-1,1].forEach(s=>{const f=rb(.4,.24,.62,.08,pm2,s*.56,ht+.12,0,H);f.rotation.z=-s*.5;});rb(.16,.14,.04,.04,toon(0xffffff),0,ht+.22,.32,H,false);rb(.94,.06,.64,.02,toon(0xffd23f),0,ht+.06,0,H,false);}
    else if(L.hat==='unicorn'){const hm2=toon(0xffe27a);[[.2,.22,0],[.16,.2,.17],[.12,.18,.32],[.08,.14,.45]].forEach(([w,h,y],k)=>{const p=rb(w,h,w,w*.4,hm2,0,ht+.08+y,.18,H);p.rotation.y=k*.6;});[-1,1].forEach(s=>rb(.16,.22,.1,.05,toon(0xff9fcf),s*.36,ht+.06,0,H));}
    else if(L.hat==='wizard'){const pm=toon(0x6a3fd8);rb(1.3,.09,1.18,.04,pm,0,ht,0,H);rb(.78,.3,.7,.08,pm,0,ht+.18,-.02,H);rb(.52,.3,.46,.06,pm,0,ht+.44,-.08,H);const tip=rb(.28,.3,.26,.05,pm,0,ht+.7,-.16,H);tip.rotation.x=-.4;rb(.14,.14,.05,.03,emi(0xffd23f,0xffaa00,.8),0,ht+.18,.37,H,false);}}
    if(O==='astro'){const hel=new T.Mesh(new T.SphereGeometry(.82,24,18),new T.MeshPhongMaterial({color:0xcfefff,transparent:true,opacity:.22,shininess:90,depthWrite:false}));head.add(hel);rb(1,.14,.92,.06,white,0,-.52,0,head);}
    // 장식
    if(L.acc==='bag'&&O!=='astro'){rb(.56,.56,.26,.1,yel,0,1,-.34,body);rb(.46,.14,.28,.05,org,0,1.12,-.36,body);}
    if(L.acc==='bowtie'){const bm=toon(0xff4d8d);rb(.16,.14,.06,.04,bm,-.09,1.2,.25,body);rb(.16,.14,.06,.04,bm,.09,1.2,.25,body);rb(.07,.08,.07,.02,bm,0,1.2,.27,body);}
    if(L.acc==='scarf'){const sm=toon(0xff6b6b);rb(.86,.16,.52,.07,sm,0,1.24,0,body);rb(.16,.36,.06,.04,sm,.2,1.04,.25,body);}
    if(L.acc==='wings'){const wm=toon(0xffffff);[-1,1].forEach(s=>{const wp=mk(1.08,s*.18,body);wp.position.z=-.3;const w1=rb(.5,.34,.06,.12,wm,s*.24,.06,0,wp);const w2=rb(.36,.24,.06,.1,wm,s*.3,-.18,0,wp);wp.rotation.y=-s*.5;(U.wings=U.wings||[]).push(wp);});}
    chibi({head,al,ar,ll,lr,body});g.userData=Object.assign({head,al,ar,ll,lr,body},U);return g;}
  function penguin3D(){const g=new T.Group(),navy=toon(0x26337a),white=toon(0xffffff),org=toon(0xff9a3c),yel=toon(0xffd23f),pink=toon(0xff6fae);const mk=(y,x=0)=>{const p=new T.Group();p.position.set(x,y,0);g.add(p);return p;};
    const ll=mk(.16,-.2),lr=mk(.16,.2);[ll,lr].forEach(p=>rb(.32,.12,.42,.05,org,0,-.1,.08,p));
    rb(.92,.8,.74,.22,navy,0,.58,0,g);rb(.62,.62,.08,.06,white,0,.56,.35,g);
    const al=mk(1,-.5),ar=mk(1,.5);[[al,1],[ar,-1]].forEach(([p,s])=>{const f=rb(.16,.52,.36,.07,navy,0,-.24,0,p);f.rotation.z=s*.25;});
    const head=mk(1.42);rb(1.12,.96,.94,.32,navy,0,0,0,head);rb(.88,.62,.08,.2,white,0,-.08,.45,head);
    const fp=new T.Mesh(new T.PlaneGeometry(.86,.75),faceMat('sparkle','none','black'));fp.position.set(0,-.02,.5);head.add(fp);rb(.3,.15,.24,.06,org,0,-.18,.55,head);
    rb(.98,.13,.76,.05,pink,0,-.5,0,head);rb(.18,.34,.08,.04,pink,.26,-.66,.36,head);
    const ht=.5;rb(1.3,.1,1.18,.04,yel,0,ht,0,head);rb(.78,.34,.74,.1,yel,0,ht+.2,0,head);rb(.8,.09,.76,.03,org,0,ht+.09,0,head,false);rb(.14,.14,.06,.03,emi(0x55dcff,0x2299ff,.8),0,ht+.2,.39,head,false);
    g.userData={head,al,ar,ll,lr};return g;}
  /* --- 십이지 탐험대 3D --- */
  function zemb(){if(decal.zemb)return decal.zemb;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#ffcf3a';x.beginPath();x.arc(64,64,56,0,6.3);x.fill();x.fillStyle='#2f4fb8';x.beginPath();x.arc(64,64,40,0,6.3);x.fill();
    const g=x.createRadialGradient(56,54,4,64,64,30);g.addColorStop(0,'#f3d6ff');g.addColorStop(1,'#8a4fe0');x.fillStyle=g;x.beginPath();x.arc(64,64,28,0,6.3);x.fill();const t=new T.CanvasTexture(c);return decal.zemb=new T.MeshBasicMaterial({map:t,transparent:true});}
  const ZOO={rat:{n:'쥐',fur:0xaab6d4,cape:0x7a4fd8},ox:{n:'소',fur:0xc98a55,cape:0x7a4fd8},tiger:{n:'호랑이',fur:0xf5a33a,cape:0x3fae5a},rabbit:{n:'토끼',fur:0xf8f4f6,cape:0x7a4fd8},dragon:{n:'용',fur:0x45c07f,cape:0x7a4fd8},snake:{n:'뱀',fur:0xa47ce6,cape:0x7a4fd8},
    horse:{n:'말',fur:0xb97a4a,cape:0x3a6fe0},sheep:{n:'양',fur:0xfff1dc,cape:0x3a6fe0},monkey:{n:'원숭이',fur:0x9a5a35,cape:0x7a4fd8},rooster:{n:'닭',fur:0xfaf6ef,cape:0xe8434f},dog:{n:'개',fur:0xb9794a,cape:0x7a4fd8},pig:{n:'돼지',fur:0xffb9c9,cape:0x7a4fd8}};
  function goggles(head0,TOP,HW,HD,y=TOP-.12){const head=new T.Group();head.userData.zcap=1;head0.add(head);const band=toon(0x283a8a),lens=new T.MeshPhongMaterial({color:0x3fa0ff,emissive:0x1a5fd0,emissiveIntensity:.35,shininess:90}),rim=toon(0xffcf3a);
    y=Math.min(y,TOP-.14);const bw=2*(HW/2)*Math.pow(1-Math.pow(Math.min(.98,2*y/(2*TOP)),HN),1/HN);se(bw+.1,.13,bw*HD/HW+.1,band,0,y,0,head,true,2.6);const fz=bw*HD/HW/2;[-1,1].forEach(s=>{const g=new T.Group();g.position.set(s*.2,y+.06,fz-.0);g.rotation.x=-.5;head.add(g);se(.36,.3,.2,rim,0,0,0,g,true,2.4);se(.27,.21,.12,lens,0,0,.07,g,false,2.3);});}
  function zDress(LK,head,body,TOP,HW,HD,FZ){
    if(LK.zhat&&LK.zhat!=='explorer'){head.children.filter(c=>c.userData.zcap).forEach(c=>head.remove(c));}
    if(LK.zhat==='explorer'&&!head.children.some(c=>c.userData.zcap))goggles(head,TOP,HW,HD,TOP+.04);
    const Y=TOP,H={tuft:'short',bang:'bowl'}[LK.zhair]||LK.zhair;
    if(H&&H!=='none'&&HAIRS.some(q=>q.id===H)){head.children.filter(c=>c.userData.zh).forEach(c=>head.remove(c));const c=character({skin:'s2',eyes:'dot',mouth:'grin',ec:'brown',shirt:'sky',pants:'denim',outfit:'basic',glasses:'none',acc:'none',zodiac:'none',hat:['cap','beanie','crown','santa','pirate','wizard'].includes(LK.zhat)?LK.zhat:'none',hair:H,hairc:LK.zhairc||'brown'});(c.userData.hairKids||[]).forEach(m=>head.add(m));head.children.forEach(m=>{if(m.userData.zcap&&m.isGroup)m.scale.set(1.12,1.05,1.16);});}
    const ht=LK.zhat;const hat=(c)=>toon(c);
    if(ht==='cap'){se(1.1,.62,1.02,hat(0xe8434f),0,Y-.1,-.03,head,true,2.4);se(.74,.07,.54,hat(0xffffff),0,Y-.17,.54,head,true,2.4);se(.13,.07,.13,hat(0xffffff),0,Y+.21,-.03,head);}
    else if(ht==='beanie'){se(1.08,.7,1.0,hat(0x7a52f0),0,Y-.06,-.02,head,true,2.4);se(1.14,.18,1.06,hat(0xffd23f),0,Y-.14,-.02,head,true,3);const pm=new T.Mesh(new T.SphereGeometry(.12,10,8),hat(0xffffff));pm.position.set(0,Y+.28,0);head.add(pm);}
    else if(ht==='ribbon'){[-1,1].forEach(s=>{const b=rb(.22,.18,.08,.06,hat(0xff5fa8),.28+s*.14,Y+.08,.1,head);b.rotation.z=s*.4;});rb(.1,.1,.1,.04,hat(0xffd23f),.28,Y+.08,.12,head);}
    else if(ht==='flower'){for(let k=0;k<7;k++){const a=k/6*Math.PI-Math.PI;const f=new T.Mesh(new T.SphereGeometry(.08,8,6),hat([0xff5fa8,0xffd23f,0x7fd6ff,0xb9f28c][k%4]));f.position.set(Math.cos(a)*(HW/2),Y+.02+Math.sin(-a)*.06,Math.sin(a)*.12+.05);head.add(f);}}
    else if(ht==='catear'||ht==='bunnyear'){[-1,1].forEach(s=>{const e=rb(ht==='catear'?.24:.16,ht==='catear'?.26:.56,.1,.05,hat(ht==='catear'?0x2a2236:0xffffff),s*.3,Y+(ht==='catear'?.14:.3),0,head);e.rotation.z=-s*.2;});}
    else if(ht==='crown'){rb(.7,.16,.6,.04,hat(0xffd23f),0,Y+.06,0,head);[-.24,0,.24].forEach(x=>{const sp=rb(.12,.18,.12,.03,hat(0xffd23f),x,Y+.22,.2,head);sp.rotation.z=.78;});const gm=new T.Mesh(new T.OctahedronGeometry(.07),hat(0xff4d6d));gm.position.set(0,Y+.08,.32);head.add(gm);}
    else if(ht==='santa'||ht==='wizard'){const c=new T.Mesh(new T.ConeGeometry(.42,ht==='wizard'?.9:.6,14),hat(ht==='wizard'?0x5a3ad8:0xe8434f));c.position.set(0,Y+(ht==='wizard'?.48:.34),-.02);c.rotation.z=ht==='santa'?-.25:.08;head.add(c);
      if(ht==='santa'){rb(HW+.06,.14,HD+.06,.07,hat(0xffffff),0,Y+.02,-.02,head);const pm=new T.Mesh(new T.SphereGeometry(.1,10,8),hat(0xffffff));pm.position.set(.2,Y+.6,-.02);head.add(pm);}else{const br=new T.Mesh(new T.CylinderGeometry(.68,.68,.05,20),hat(0x5a3ad8));br.position.set(0,Y+.04,-.02);head.add(br);const st=new T.Mesh(new T.OctahedronGeometry(.08),hat(0xffd23f));st.position.set(.12,Y+.5,.26);head.add(st);}}
    else if(ht==='headphone'){const band=new T.Mesh(new T.TorusGeometry(HW/2+.06,.05,6,20,Math.PI),hat(0x2a2236));band.position.set(0,0,0);head.add(band);[-1,1].forEach(s=>rb(.14,.3,.3,.06,hat(0xff5fa8),s*(HW/2+.06),-.02,0,head));}
    else if(ht==='pirate'){rb(HW+.3,.14,HD*.8,.06,hat(0x1b1d40),0,Y+.06,0,head);rb(.7,.24,.5,.08,hat(0x1b1d40),0,Y+.2,0,head);rb(.14,.12,.04,.03,hat(0xffffff),0,Y+.2,.26,head,false);}
    else if(ht==='unicorn'){const c=new T.Mesh(new T.ConeGeometry(.1,.5,10),hat(0xffd23f));c.position.set(0,Y+.2,.28);c.rotation.x=.3;head.add(c);}
    const gl=LK.zglasses;if(gl&&gl!=='none'){const gy=-.04,gz=FZ+.05;const col={round:0x1b1d40,sunglass:0x111111,heart:0xff4d8d,star:0xffd23f}[gl]||0x1b1d40;
      [-1,1].forEach(s=>{if(gl==='round'){const r=new T.Mesh(new T.TorusGeometry(.12,.025,6,18),toon(col));r.position.set(s*.16,gy,gz);head.add(r);}else{const l=rb(gl==='sunglass'?.26:.22,gl==='sunglass'?.16:.2,.04,.06,toon(col),s*.16,gy,gz,head,false);if(gl==='heart'||gl==='star')l.rotation.z=.78;}});rb(.1,.03,.03,.01,toon(col),0,gy+.02,gz,head,false);}
    const ac=LK.zacc;if(ac==='bag'){rb(.5,.5,.24,.08,toon(0xb8742a),0,.95,-.36,body);rb(.4,.16,.06,.04,toon(0x8a521a),0,1.02,-.49,body,false);}
    else if(ac==='bowtie'){[-1,1].forEach(s=>{const b=rb(.16,.14,.06,.05,toon(0xe8434f),s*.1,1.28,.28,body);b.rotation.z=s*.3;});rb(.07,.07,.07,.03,toon(0xffd23f),0,1.28,.3,body);}
    else if(ac==='scarf'){const sc=new T.Mesh(new T.TorusGeometry(.36,.09,8,20),toon(0xe8434f));sc.rotation.x=Math.PI/2;sc.position.set(0,1.28,0);body.add(sc);rb(.16,.34,.08,.05,toon(0xe8434f),.18,1.08,.28,body);}
    else if(ac==='wings'){[-1,1].forEach(s=>{const w=rb(.5,.7,.06,.2,toon(0xffffff),s*.34,1.1,-.34,body);w.rotation.z=s*.5;w.rotation.y=s*.4;});}}
  function zodiac(kind,LK){LK=LK||{};const Z=ZOO[kind]||ZOO.rabbit,fur=toon(Z.fur),furD=toon(tint(Z.fur,0x000000,.28)),furL=toon(tint(Z.fur,0xffffff,.55)),blue=toon(LK.zcol?new T.Color(byId(CLOTH,LK.zcol).h).getHex():0x3256c8),navy=toon(0x263a8f),gold=toon(0xffcf3a),pink=toon(0xff9fb8),boot=toon(0x22285a),white=toon(0xffffff);
    const g=new T.Group(),U={},mk=(y,x=0,par=g)=>{const p=new T.Group();p.position.set(x,y,0);par.add(p);return p;};
    const ll=mk(.62,-.19),lr=mk(.62,.19);[ll,lr].forEach(p=>{se(.36,.5,.38,navy,0,-.2,0,p,true,3);shoe3(p,boot,gold);se(.38,.09,.4,gold,0,-.35,.0,p,true,3);});
    const body=mk(0);se(.8,.72,.58,blue,0,.95,0,body,true,2.8,.1);se(.85,.12,.63,gold,0,.69,0,body,true,3);se(.62,.15,.5,gold,0,1.24,0,body,true,2.8);rb(.06,.5,.04,.02,gold,-.2,.96,.268,body,false);rb(.06,.5,.04,.02,gold,.2,.96,.268,body,false);plane(.28,.28,zemb(),0,1.0,.302,body);
    const cp=mk(1.24,0,body);cp.position.z=-.26;U.cape=cp;rb(.7,.72,.05,.02,toon(0x2a3a9a),0,-.36,0,cp);rb(.7,.07,.06,.02,toon(0xffd23f),0,-.7,0,cp);cp.rotation.x=.16;
    const al=mk(1.18,-.53),ar=mk(1.18,.53);[al,ar].forEach(p=>{se(.31,.42,.33,blue,0,-.12,0,p,true,2.5,.06);se(.33,.1,.35,gold,0,-.27,0,p,true,3);hand3(p,kind==='rooster'?toon(0xffc928):fur);});
    const head=mk(1.73);const HW=1.08,HH=.98,HD=.98,TOP=HH/2,FZ=HD/2;se(HW,HH,HD,fur,0,0,0,head,true,HN);
    const mouth={rooster:'none',pig:'none'}[kind]||(kind==='rat'||kind==='rabbit'?'cat':'grin');
    const zE=LK.zeyes&&LK.zeyes!=='sparkle'?LK.zeyes:'sparkle';const fp=facePatch(.94,.84,faceMat(zE,mouth,'purple'),-.08,HW,HH,HD,head);U.face=fp;U.mouth=mouth;U.eyes=zE;
    const patch=()=>{};
    const ear=(w,h,x,y,rz,m=fur,inner=pink,z=0)=>{const e=se(w*1.08,h*1.08,.2,m,x,y,z,head,true,2.2);e.rotation.z=rz;if(inner){const i=se(w*.62,h*.66,.08,inner,x,y,z+.09,head,false,2.1);i.rotation.z=rz;}return e;};
    const zh=fn=>{const n=head.children.length;fn();head.children.slice(n).forEach(c=>c.userData.zh=1);};
    if(kind==='rat'){[-1,1].forEach(s=>ear(.5,.5,s*.56,.42,0));zh(()=>{rb(.16,.22,.16,.06,toon(0x3fa0ff),0,TOP+.1,.1,head);const t2=rb(.14,.18,.14,.05,toon(0x3fa0ff),.12,TOP+.06,.16,head);t2.rotation.z=-.5;});rb(.12,.09,.06,.04,pink,0,-.14,FZ+.03,head,false);}
    if(kind==='ox'){patch(.5,.2,-.28);[-1,1].forEach(s=>{ear(.28,.16,s*.62,.12,-s*.2,fur,pink);const h1=rb(.14,.3,.14,.06,gold,s*.36,TOP+.1,0,head);h1.rotation.z=-s*.5;const h2=rb(.12,.2,.12,.05,gold,s*.5,TOP+.3,0,head);h2.rotation.z=s*.2;});zh(()=>rb(.34,.16,.3,.08,furD,0,TOP+.02,.18,head));}
    if(kind==='tiger'){patch(.54,.2,-.28,white);[-1,1].forEach(s=>ear(.26,.24,s*.36,.5,0,fur,toon(0x2a2030)));[[-.24,.3],[0,.34],[.24,.3]].forEach(([x,y])=>{const q=se(.09,.2,.07,toon(0x2a2030),x,y,surfZ(x,y,HW,HH,HD)-.0,head,false,2.2);q.rotation.x=-.45;});[-1,1].forEach(s=>{for(let k=0;k<2;k++)rb(.04,.08,.24,.02,toon(0x2a2030),s*(HW/2+.01),.06-k*.16,0,head,false);});goggles(head,TOP,HW,HD,TOP-.02);}
    if(kind==='rabbit'){[-1,1].forEach(s=>ear(.2,.7,s*.22,TOP+.3,-s*.1,fur,pink));}
    if(kind==='dragon'){[-1,1].forEach(s=>{const h1=rb(.12,.34,.12,.05,gold,s*.3,TOP+.12,0,head);h1.rotation.z=-s*.25;const h2=rb(.1,.18,.1,.04,gold,s*.44,TOP+.24,0,head);h2.rotation.z=-s*.9;const fin=rb(.3,.22,.1,.06,toon(0x9be05a),s*.58,.08,-.05,head);fin.rotation.z=-s*.5;const f2=rb(.24,.18,.1,.06,toon(0x9be05a),s*.56,-.16,-.05,head);f2.rotation.z=-s*.2;});
      for(let k=0;k<3;k++){const sp=rb(.16,.2,.16,.04,toon(0x2fa864),0,TOP+.06-k*.04,.2-k*.28,head);sp.rotation.x=.5;}patch(.44,.18,-.29);}
    if(kind==='snake'){goggles(head,TOP,HW,HD,TOP+.02);patch(.44,.18,-.29);}
    if(kind==='horse'){patch(.5,.2,-.28);[-1,1].forEach(s=>ear(.18,.3,s*.34,TOP+.1,-s*.15));const mane=toon(0x6b3a1e);zh(()=>shell('mane',HW,HH,HD,(x,y,z,az)=>{const A=Math.abs(az);return y-(A<1?.42-.2*Math.abs(Math.sin(az*4)):.42-1.2*sst(1.4,2,A));},.08,mane,head));goggles(head,TOP,HW,HD,TOP+.02);}
    if(kind==='sheep'){zh(()=>[[-.32,.1],[0,.18],[.32,.1],[-.2,-.2],[.2,-.2],[0,-.34],[-.46,-.12],[.46,-.12]].forEach(([x,z])=>se(.4,.36,.4,white,x*1.05,TOP-.02-Math.abs(x)*.25,z,head,true,2.1)));[-1,1].forEach(s=>{const hr=new T.Mesh(new T.TorusGeometry(.14,.06,8,16),toon(0xd9a35a));hr.position.set(s*.56,.06,.02);hr.rotation.y=Math.PI/2;head.add(hr);});goggles(head,TOP,HW,HD,TOP+.06);}
    if(kind==='monkey'){patch(.74,.6,-.1,toon(0xf6d7b8));[-1,1].forEach(s=>ear(.32,.32,s*.6,.04,0,fur,toon(0xf6d7b8)));zh(()=>rb(.4,.14,.3,.07,furD,0,TOP+.04,.2,head));}
    if(kind==='rooster'){const red=toon(0xe8434f);[[-.12,.14,.22],[.04,.22,.28],[.18,.14,.22]].forEach(([z,h,w],k)=>rb(.12,h+.08,w,.05,red,0,TOP+.1+h/2*.4,z,head));rb(.24,.14,.22,.06,toon(0xffb020),0,-.14,FZ+.08,head);rb(.1,.16,.06,.04,red,0,-.3,FZ+.06,head);[-1,1].forEach(s=>{const w=rb(.12,.34,.3,.08,red,s*.56,-.05,0,head);w.rotation.z=-s*.2;});}
    if(kind==='dog'){patch(.5,.2,-.28);[-1,1].forEach(s=>{const e=se(.28,.66,.24,furD,s*.6,-.02,-.02,head,true,2.2);e.rotation.z=s*.15;});goggles(head,TOP,HW,HD,TOP-.02);}
    if(kind==='pig'){[-1,1].forEach(s=>ear(.26,.24,s*.36,.5,-s*.4));const sn=se(.36,.25,.2,toon(0xff9fb6),0,-.16,FZ+.03,head,true,2.4);[-1,1].forEach(s=>rb(.06,.08,.03,.02,toon(0xb0506a),s*.07,-.16,FZ+.11,head,false));const cap=toon(0x3a6fe0);se(1.06,.6,.98,cap,0,TOP-.12,-.03,head,true,2.4).userData.zcap=1;se(.7,.07,.5,cap,0,TOP-.18,.52,head,true,2.4).userData.zcap=1;goggles(head,TOP,HW,HD,TOP-.0);}
    const ZO=LK.zoutfit&&LK.zoutfit!=='basic'&&!['cat','bear','dino'].includes(LK.zoutfit)?LK.zoutfit:'';
    if(ZO){const h=character({...LK,zodiac:'none',hat:'none',hair:'none',glasses:'none',acc:'none',outfit:ZO,shirt:LK.zcol||{hanbok:'mint',chima:'yellow',sport:'orange',rain:'yellow',chef:'orange',hero:'navy',wizard:'purple'}[ZO]||'sky',skin:'s1'}),u=h.userData,sk=[];u.head.traverse(m=>{if(m.isMesh&&m.material.color&&!m.material.map)sk.push(m.material);});const sm=sk[0];[u.al,u.ar,u.ll,u.lr].forEach(p=>p.traverse(m=>{if(m.isMesh&&(m.material===sm||m.material===toon(byId(SKINS,'s1').h)))m.material=fur;}));
      zDress(LK,head,u.body,TOP,HW,HD,FZ);u.head.children.slice().forEach(c=>u.head.remove(c));head.children.slice().forEach(c=>u.head.add(c));h.userData=Object.assign({},u,U,{head:u.head,cape:u.cape,body:u.body,ec:undefined});return h;}
    zDress(LK,head,body,TOP,HW,HD,FZ);
    chibi({head,al,ar,ll,lr,body});g.userData=Object.assign({head,al,ar,ll,lr,body},U);return g;}
  /* --- 악당 3D --- */
  const VILL={bbidak:{n:'삐딱이',skin:0x9a6fe0,robe:0x3a2a6a,cape:0x221a44,eye:'purple'},dark:{n:'다크몽',skin:0x5a4590,robe:0x3a2160,cape:0x1a1230,eye:'purple'},dwijuk:{n:'뒤죽이',skin:0x6fd6ff,robe:0x2a3e7a,cape:0x16204a,eye:'brown'},half:{n:'반쪽이',skin:0xf3f3f6,robe:0x2a2236,cape:0xb02a3a,eye:'brown'},thief:{n:'시간도둑',skin:0xffe2c4,robe:0x1f3f8f,cape:0x14285c,eye:'blue'},vine:{n:'엉클이',skin:0xc8e86a,robe:0x4a3a78,cape:0x2f6a3a,eye:'purple'},gulp:{n:'꿀꺽이',skin:0xffc4dc,robe:0x8a4a2a,cape:0xff7a9a,eye:'brown'},crum:{n:'찌글이',skin:0xa8e0c8,robe:0x7a1f3f,cape:0x2a1a4a,eye:'purple'},refe:{n:'삑삑이',skin:0xffd0a8,robe:0x22222e,cape:0xffffff,eye:'brown'},blaze:{n:'활활이',skin:0xffa648,robe:0xb8301f,cape:0xff7a1f,eye:'brown'},whim:{n:'변덕이',skin:0xd4e0ff,robe:0x4a4aa8,cape:0xffc23a,eye:'blue'},gom:{n:'쿵쾅이',skin:0xb87a48,robe:0x8a5230,cape:0xffb52e,eye:'brown'}};
  function villain(kind){const Vd=VILL[kind]||VILL.bbidak,g=new T.Group(),b=new T.Group();g.add(b);const skin=toon(Vd.skin),robe=toon(Vd.robe),gold=toon(0xffcf3a),dark=toon(0x15121f),U={b};const mk=(y,x=0,par=b)=>{const p=new T.Group();p.position.set(x,y,0);par.add(p);return p;};
    const ll=mk(.5,-.17),lr=mk(.5,.17);[ll,lr].forEach(p=>{se(.34,.44,.36,dark,0,-.18,0,p,true,3);se(.38,.2,.5,dark,0,-.38,.06,p,true,2.6);});
    se(.86,.78,.62,robe,0,.86,0,b,true,2.7,.12);se(.66,.15,.54,gold,0,1.18,0,b,true,2.8);rb(.2,.2,.06,.05,toon(0xb84fff),0,.92,.31,b,false);
    const cp=mk(1.16);cp.position.z=-.28;U.cape=cp;rb(.96,.94,.05,.02,toon(Vd.cape),0,-.44,0,cp);cp.rotation.x=.22;
    const al=mk(1.08,-.54),ar=mk(1.08,.54);[al,ar].forEach(p=>{se(.32,.42,.34,robe,0,-.12,0,p,true,2.5,.1);hand3(p,skin,-.38);});
    if(kind==='bbidak'){const w=rb(.06,.7,.06,.02,toon(0x6a4a2a),0,-.5,.14,ar);w.rotation.x=.3;rb(.18,.18,.18,.09,new T.MeshPhongMaterial({color:0xffb0ff,emissive:0xd040ff,emissiveIntensity:.7}),0,-.86,.25,ar,false);}
    const head=mk(1.66);U.head=head;const HW=1.02,HD=.88,TOP=.44,FZ=HD/2;
    if(kind==='half'){se(1.1,.96,.96,skin,0,0,0,head,true,HN);shell('half',1.1,.96,.96,(x,y,z)=>-x,.0,toon(0x3a3a4e),head,0);}else se(1.1,.96,.96,skin,0,0,0,head,true,HN);
    const E={bbidak:'brave',dark:'brave',dwijuk:'brave',half:'brave',thief:'brave',vine:'brave',gulp:'brave',crum:'brave',refe:'brave',blaze:'brave',whim:'brave',gom:'brave'}[kind],Mo={bbidak:'cat',dark:'smile',dwijuk:'teeth',half:'tongue',thief:'smile',vine:'teeth',gulp:'tongue',crum:'teeth',refe:'o',blaze:'teeth',whim:'tongue',gom:'teeth'}[kind];U.face=facePatch(.94,.84,faceMat(E,Mo,Vd.eye),-.07,1.1,.96,.96,head);U.eyes=E;U.mouth=Mo;U.ec=Vd.eye;
    if(kind==='bbidak'){[-1,1].forEach(s=>{const h1=rb(.14,.34,.14,.05,toon(0xff9a3c),s*.34,TOP+.12,0,head);h1.rotation.z=-s*.5;const h2=rb(.1,.2,.1,.04,toon(0x2a1a3a),s*.52,TOP+.3,0,head);h2.rotation.z=s*.3;const ew=rb(.34,.24,.08,.04,toon(0x6a3fb8),s*.62,.1,0,head);ew.rotation.z=-s*.6;});
      const x1=rb(.16,.04,.03,.01,toon(0x5a2a8a),-.22,.3,FZ+.02,head,false);x1.rotation.z=.7;const x2=rb(.16,.04,.03,.01,toon(0x5a2a8a),-.22,.3,FZ+.02,head,false);x2.rotation.z=-.7;}
    if(kind==='dark'){for(let k=0;k<13;k++){const a=k/13*Math.PI*2,x=Math.cos(a),z=Math.sin(a);if(z>.55)continue;tuft(.2,.5,toon(0x3a2a56),x*.4,.2-Math.max(0,-z)*.12,z*.34-.08,z*1.0,-x*1.05,head,-x*.35);}[-.3,-.1,.1,.3].forEach(x=>tuft(.13,.26,toon(0x3a2a56),x,.42,.34,2.5,-x*.6,head,0));
      rb(.6,.16,.5,.04,gold,0,TOP+.12,0,head);[-.22,0,.22].forEach((x,i)=>rb(.12,i===1?.3:.2,.12,.03,gold,x,TOP+.28+(i===1?.05:0),.1,head));rb(.14,.14,.06,.04,new T.MeshPhongMaterial({color:0xc070ff,emissive:0x9030e0,emissiveIntensity:.8}),0,TOP+.18,.26,head,false);}
    if(kind==='dwijuk'){const cols=[0x6fd6ff,0x3a6fe0,0xffd23f,0xff8a3d,0x9466ff,0x36c9a6];for(let k=0;k<9;k++){const o=new T.Mesh(new T.OctahedronGeometry(.18+Math.random()*.1),new T.MeshLambertMaterial({color:cols[k%6],emissive:cols[k%6],emissiveIntensity:.25}));const a=k/9*Math.PI*2;o.position.set(Math.cos(a)*.5,.25+Math.random()*.25,Math.sin(a)*.4-.05);o.rotation.set(Math.random(),Math.random(),0);head.add(o);}}
    if(kind==='half'){rb(.36,.12,.32,.04,toon(0xffffff),.2,TOP+.06,0,head);[[.08,.14],[.2,.2],[.32,.14]].forEach(([x,h])=>rb(.08,h,.08,.02,toon(0xffffff),x,TOP+.16,0,head));const h1=rb(.12,.3,.12,.05,toon(0x1b1b24),-.36,TOP+.1,0,head);h1.rotation.z=.4;}
    if(kind==='vine'){const G=[0x2f9a4a,0x58c04a,0x1f7a44];for(let k=0;k<15;k++){const a=k/15*Math.PI*2,x=Math.cos(a),z=Math.sin(a);if(z>.6)continue;tuft(.17,.62+(k%3)*.16,toon(G[k%3]),x*.42,.24-Math.max(0,-z)*.1,z*.34-.06,z*1.15,-x*1.25,head,-x*.6);}[-.32,-.1,.14,.34].forEach((x,i)=>tuft(.13,.34,toon(G[i%3]),x,.43,.32,2.35,-x*.9,head,0));[[-.5,.42,.1,0xff7ac0],[.46,.5,.02,0xffd23f],[.02,.62,.1,0xff7ac0]].forEach(([x,y,z,c])=>{for(let i=0;i<5;i++){const a=i*1.257;se(.15,.15,.1,toon(c),x+Math.cos(a)*.1,y+Math.sin(a)*.1,z+.1,head,false,2);}se(.13,.13,.13,toon(0xfff6c0),x,y,z+.16,head,false,2);});}
    if(kind==='gulp'){const ch=toon(0x6a3a22),wh=toon(0xffffff);se(1.16,.5,1.02,ch,0,.36,-.02,head,true,2.6);[[-.42,.12,.36,.3],[-.14,.02,.44,.36],[.16,.1,.42,.28],[.42,.0,.34,.38]].forEach(([x,y,z,h])=>se(.22,h+.1,.2,ch,x,y+.14,z,head,false,2.2));[[0,.66,.34],[-.2,.62,.24],[.2,.62,.24]].forEach(([x,y,r])=>se(r*1.6,r*1.1,r*1.5,wh,x,y,0,head,true,2.2));se(.26,.26,.26,emi(0xff4a5f,0xff2040,.25),0,.92,0,head,true,2);[[-.3,.5,.36,0x7ad0ff],[.1,.54,.42,0xffe27a],[.36,.48,.26,0x9ae87a],[-.06,.44,.5,0xff9ad0]].forEach(([x,y,z,c],i)=>{const q=rb(.06,.18,.06,.03,toon(c),x,y,z,head,false);q.rotation.set(.8,0,i);});se(.98,.8,.3,wh,0,.84,.2,b,false,2.6);const sp=rb(.09,.9,.07,.03,toon(0xe8eef8),0,-.5,.16,ar);sp.rotation.x=.4;se(.34,.42,.12,toon(0xe8eef8),0,-.96,.36,ar,true,2);}
    if(kind==='gom'){const br=toon(0x9a6236),lt=toon(0xf0c890);se(1.24,1,1.1,br,0,.34,-.06,head,true,2.4);[-1,1].forEach(q=>{se(.42,.42,.26,br,q*.52,.8,-.02,head,true,2);se(.24,.24,.1,lt,q*.52,.8,.12,head,false,2);const m=rb(.34,.09,.08,.03,toon(0x5a3018),q*.24,.2,.5,head);m.rotation.z=-q*.35;});se(.46,.32,.2,lt,0,-.2,.46,head,false,2);se(.18,.13,.1,toon(0x3a2010),0,-.1,.58,head,false,2);se(.62,.7,.16,lt,0,.72,.28,b,false,2.2);const hp=new T.Group();hp.position.set(0,-.44,.16);ar.add(hp);se(.44,.46,.44,toon(0xffb02a),0,-.12,0,hp,true,2.3);rb(.5,.12,.5,.05,toon(0xfff0c8),0,.14,0,hp);se(.18,.26,.1,toon(0xffe07a),.12,.04,.2,hp,false,2);}
    if(kind==='whim'){const wc=toon(0xffffff),gc=toon(0x7a86b8),yl=emi(0xffd23f,0xffa000,.4);[[-.42,.42,.52,wc],[0,.56,.66,wc],[.42,.44,.54,gc],[-.16,.34,.5,wc],[.2,.34,.52,gc]].forEach(([x,y,r,m])=>se(r,r*.86,r,m,x,y,-.02,head,true,2.1));const su=new T.Group();su.position.set(-.5,.82,.06);head.add(su);se(.36,.36,.3,yl,0,0,0,su,true,2);for(let i=0;i<8;i++){const a=i*.785,m=rb(.07,.18,.07,.02,yl,Math.cos(a)*.28,Math.sin(a)*.28,0,su,false);m.rotation.z=a-1.57;}U.sun=su;const bo=new T.Group();bo.position.set(.5,.12,.4);head.add(bo);[[0,.0,.5],[.07,-.17,-.5],[0,-.32,.5]].forEach(([x,y,r])=>{const m=rb(.08,.24,.07,.02,yl,x,y,0,bo,false);m.rotation.z=r;});[-1,1].forEach(q=>{const m=rb(.32,.08,.08,.03,toon(0x3a3a7a),q*.23,.18,.48,head);m.rotation.z=-q*.35;});[-.24,0,.24].forEach((x,i)=>{const m=se(.12,.18,.06,toon(0x8fd0ff),x,.84+(i%2)*.08,.33,b,false,1.8);});const w=new T.Group();w.position.set(0,-.46,.12);w.rotation.x=.5;ar.add(w);rb(.07,.8,.07,.02,toon(0xffffff),0,-.24,0,w);const um=new T.Mesh(new T.ConeGeometry(.34,.34,8),toon(0xff6a9a));um.position.y=-.66;um.rotation.x=Math.PI;w.add(um);}
    if(kind==='blaze'){const f1=emi(0xff5a1f,0xff3a00,.35),f2=emi(0xffb02a,0xff8a00,.45),f3=emi(0xffee7a,0xffd040,.5),fl=[];[[0,.86,.62,.9,-.02],[-.36,.62,.46,.66,.32],[.36,.62,.46,.66,-.32],[-.6,.3,.34,.46,.62],[.6,.3,.34,.46,-.62]].forEach(([x,y,w,h,r],i)=>{const q=new T.Group();q.position.set(x,y-h*.4,-.06);q.rotation.z=r;head.add(q);se(w,h,w*.8,f1,0,h*.4,0,q,true,1.7);se(w*.62,h*.72,w*.7,f2,0,h*.34,.09,q,false,1.7);if(i<3)se(w*.34,h*.42,w*.6,f3,0,h*.26,.15,q,false,1.7);fl.push(q);});U.flames=fl;[-1,1].forEach(q=>{const m=rb(.36,.1,.08,.03,toon(0x7a1a10),q*.24,.2,.49,head);m.rotation.z=-q*.35;se(.2,.13,.06,f1,q*.36,-.16,.46,head,false);});se(.3,.4,.1,f2,0,.84,.32,b,true,1.8);se(.16,.22,.08,f3,0,.8,.37,b,false,1.8);const w=new T.Group();w.position.set(0,-.46,.12);w.rotation.x=.5;ar.add(w);rb(.09,.7,.09,.03,toon(0x5a3420),0,-.2,0,w);se(.34,.46,.34,f1,0,-.72,0,w,true,1.8);se(.2,.3,.36,f2,0,-.7,.04,w,false,1.8);}
    if(kind==='refe'){const bk=toon(0x22222e),wh=toon(0xffffff),yl=toon(0xffc42e);[-.3,-.1,.1,.3].forEach(x=>rb(.1,.62,.06,.02,wh,x,.86,.29,b,false));se(1.16,.46,1.02,bk,0,.3,-.03,head,true,2.6);const vs=rb(.86,.07,.5,.03,bk,0,.2,.56,head);vs.rotation.x=.12;rb(.3,.2,.05,.03,yl,0,.36,.5,head,false);[-1,1].forEach(q=>{const c=new T.Mesh(new T.TorusGeometry(.19,.045,8,24),yl);c.position.set(q*.23,-.02,.5);head.add(c);const m=rb(.34,.09,.08,.03,toon(0x5a3a2a),q*.17,-.24,.48,head);m.rotation.z=-q*.35;});const w=new T.Group();w.position.set(0,1.0,.42);b.add(w);const cy=new T.Mesh(new T.CylinderGeometry(.18,.18,.2,20),yl);cy.rotation.x=Math.PI/2;w.add(cy);const e=new T.Mesh(cy.geometry,OL);e.scale.set(1.12,1.1,1.12);cy.add(e);rb(.2,.1,.16,.02,yl,.2,.06,0,w);const f=rb(.05,.7,.05,.02,wh,0,-.6,.18,al,false);f.rotation.x=.4;rb(.5,.36,.04,.02,toon(0xff4a5a),.26,-.86,.36,al);}
    if(kind==='crum'){const hc=toon(0x3a1f5a),rd=toon(0xff4a6a);se(1.1,.1,.96,hc,0,.42,0,head,true,2.6);let px=0;[[.66,.24,.52],[.6,.24,.74],[.66,.24,.96]].forEach(([w,h,y],i)=>{const q=rb(w,h,w*.9,.05,i===0?rd:hc,px,y,0,head);q.rotation.z=[.0,.2,-.18][i];px+=[.05,-.1,0][i];});for(let i=0;i<7;i++){const a=i/7*6.283,q=new T.Mesh(new T.TetrahedronGeometry(.2,0),toon(i%2?0x8accb0:0xc4f0dc));q.position.set(Math.cos(a)*.5,-.18+(i%3)*.12,Math.sin(a)*.4-.12);q.rotation.set(i,i*2,0);if(Math.sin(a)<.6)head.add(q);}[-1,1].forEach(q=>{const m=rb(.3,.06,.06,.02,toon(0x2a1a3a),q*.15,-.26,.47,head,false);m.rotation.z=q*.5;});[[-.26,1.06],[0,1.02],[.26,1.06]].forEach(([x,y],i)=>{const q=new T.Mesh(new T.ConeGeometry(.16,.3,4),toon(i%2?0xffffff:0xffd23f));q.position.set(x,y-.02,.24);q.rotation.set(2.6,0,0);b.add(q);});}
    if(kind==='thief'){const hd=toon(0x1f3f8f);shell('hood',1.1,.96,.96,(x,y,z)=>z>0?Math.sqrt((x/.84)**2+((y+.12)/.72)**2)-1:1,.1,hd,head,0);const gear=new T.Mesh(new T.TorusGeometry(.12,.05,6,10),gold);gear.position.set(.3,TOP+.08,.36);head.add(gear);}
    g.userData=Object.assign({al,ar,ll,lr},U);return g;}
  function slime(col){const g=new T.Group(),m=emi(col,col,.18),blk=lam(0x1b1033),wh=lam(0xffffff);const b=new T.Group();g.add(b);
    box(1.2,.8,1.1,m,0,.4,0,b);box(.9,.3,.8,m,0,.95,0,b);box(.2,.24,.05,wh,-.22,.56,.56,b);box(.2,.24,.05,wh,.22,.56,.56,b);box(.1,.14,.03,blk,-.2,.54,.59,b);box(.1,.14,.03,blk,.24,.54,.59,b);box(.3,.08,.05,blk,0,.3,.56,b);box(.14,.06,.04,lam(0xff9fcf),-.42,.38,.56,b);box(.14,.06,.04,lam(0xff9fcf),.42,.38,.56,b);g.userData.b=b;return g;}
  let _sg=null;function shardGeo(){if(_sg)return _sg;const a=new T.LatheGeometry([new T.Vector2(.72,0),new T.Vector2(1,.55),new T.Vector2(0,1)],6).toNonIndexed();a.computeVertexNormals();return _sg=a;}
  const CRC=[[0x6fe6ff,0x1590ff],[0xb79bff,0x6a30ff],[0xff9fdc,0xe0309a],[0x7dffd0,0x10b080]];
  function crystal(par,x,z,s=1,ci=0){const g=new T.Group(),m=emi(CRC[ci][0],CRC[ci][1],.55);[[0,1.35,0,.27],[.36,.85,.1,.19],[-.32,.7,-.1,.17],[.1,.5,.32,.13]].forEach(([a,h,b,w])=>{const c=new T.Mesh(shardGeo(),m);c.scale.set(w,h,w);c.position.set(a,0,b);g.add(c);c.rotation.z=a*.6;c.rotation.y=.7;});g.position.set(x,0,z);g.scale.setScalar(s);par.add(g);return g;}
  function books(par,x,z){const bc=[0xff8fc7,0xffd23f,0x6fd3bd,0x8fa8ff];for(let h=0;h<ri(2,4);h++){const bk=box(.8,.16,.6,lam(bc[ri(0,3)]),x,.08+h*.17,z,par);bk.rotation.y=Math.random()*.6;}}
  let _rg=null;const ringG=()=>_rg||(_rg=new T.RingGeometry(.78,1,40));let _gt=null,_st=null;const gm={};
  function glowTex(){return _gt||(_gt=canvasTex(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffcc');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.fillRect(0,0,64,64);}));}
  function starTex(){return _st||(_st=canvasTex(64,64,x=>{x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const r=i%2?12:28,q=-Math.PI/2+i*Math.PI/5;x.lineTo(32+Math.cos(q)*r,32+Math.sin(q)*r);}x.fill();}));}
  const gmat=(c,st)=>gm[c+'_'+st]||(gm[c+'_'+st]=new T.SpriteMaterial({map:st?starTex():glowTex(),color:c,transparent:true,depthWrite:false,blending:st?T.NormalBlending:T.AdditiveBlending}));
  function fxSystem(scene){const list=[];
    const spark=(x,y,z,cols,n,sp)=>{for(let i=0;i<n;i++){const st=i%2,m=new T.Sprite(gmat(cols[i%cols.length],st));const s=(st?.3:.42)*(.7+Math.random()*.7);m.scale.set(s,s,1);m.position.set(x,y,z);scene.add(m);const a=Math.random()*6.28,u=Math.random()*1.4-.3;list.push({m,sp:1,s,v:new T.Vector3(Math.cos(a)*sp*.55,(.4+u)*sp*.55,Math.sin(a)*sp*.55),t:.55+Math.random()*.4,T:.95});}};
    const wave=(x,y,z,c,R=2.4)=>{const m=new T.Mesh(ringG(),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);scene.add(m);list.push({m,ring:R,t:.45});};
    return {spark,wave,burst(x,y,z,cols,n=22,sp=6){spark(x,y,z,cols,Math.ceil(n*.7),sp);if(n>=18)wave(x,Math.max(.08,y-.9),z,cols[0],Math.min(4,1+n*.05));n=Math.ceil(n*.5);for(let i=0;i<n;i++){const m=new T.Mesh(BG,bas(cols[i%cols.length]));const s=.1+Math.random()*.12;m.scale.set(s,s,s);m.position.set(x,y,z);scene.add(m);list.push({m,v:new T.Vector3((Math.random()-.5)*sp,Math.random()*sp*.9+2,(Math.random()-.5)*sp),t:.8+Math.random()*.4,spin:Math.random()*10});}},
      text(txt,x,y,z,bg,w=2.2){const s=label(txt,bg,'#1b1d40',w);s.position.set(x,y,z);scene.add(s);list.push({m:s,txt:1,t:1.1,v:new T.Vector3(0,1.6,0)});},
      update(dt){for(let i=list.length-1;i>=0;i--){const p=list[i];p.t-=dt;if(p.ring){const k=1-p.t/.45;p.m.scale.setScalar(.3+p.ring*(1-(1-k)*(1-k)));p.m.material.opacity=.85*(1-k);}else if(p.sp){p.v.multiplyScalar(1-dt*2.6);p.v.y-=3*dt;p.m.position.addScaledVector(p.v,dt);const q=p.s*Math.min(1,p.t*3);p.m.scale.set(q,q,1);}else if(p.txt){p.m.position.addScaledVector(p.v,dt);p.m.material.opacity=Math.min(1,p.t*2);}
          else{p.v.y-=16*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=p.spin*dt;p.m.rotation.y+=p.spin*dt;if(p.m.position.y<.05){p.m.position.y=.05;p.v.y*=-.35;p.v.x*=.7;p.v.z*=.7;}if(p.t<.3)p.m.scale.multiplyScalar(.9);}
          if(p.t<=0){scene.remove(p.m);if(p.txt)p.m.material.map.dispose();if(p.ring)p.m.material.dispose();list.splice(i,1);}}}};}
  function renderer(cv){return Gfx.view(T,cv);}
  function lights(scene){const hm=new T.HemisphereLight(0xc6d4ff,0x2a2060,.72);scene.add(hm);scene.userData.hemi=hm;const d=new T.DirectionalLight(0xffffff,.55);d.position.set(4,10,6);scene.add(d);scene.add(d.target);scene.userData.sun=d;d.castShadow=true;d.shadow.mapSize.set(1024,1024);const sc=d.shadow.camera;sc.left=sc.bottom=-13;sc.right=sc.top=13;sc.near=.5;sc.far=40;d.shadow.normalBias=.05;d.shadow.bias=-.0006;d.shadow.radius=3;const f=new T.DirectionalLight(0xfff4e8,.12);f.position.set(-2,3,10);scene.add(f);const p=new T.PointLight(0x7fe0ff,.45,10);scene.add(p);return p;}
  function setMood(ch,m){const u=ch.userData;if(!u.face)return;u.bl=null;const n=u.mouth==='none',map={idle:[u.eyes||'sparkle',u.mouth],happy:['happy',n?'none':'grin'],sad:['sad',n?'none':'frown'],wow:['wow',n?'none':'o'],blink:['blink',u.mouth],talk:[u.eyes||'sparkle',n?'none':'grin']};const a=map[m]||map.idle;u.face.material=faceMat(a[0],a[1],u.ec||'purple');}
  V={setMood,se,canvasTex,lock,tuft,facePatch,surfZ,OL,HN,faceMat,T,lam,emi,bas,box,tint,label,digitMat,orbMat,character,penguin3D,zodiac,villain,rb,toon,slime,crystal,books,fxSystem,renderer,lights};V.props=props(V);V.guide=k=>Bake.joints(T,guideMesh(V,k));{const c0=V.character,z0=V.zodiac,v0=V.villain;V.character=l=>Bake.joints(T,c0(l));V.zodiac=(k,l)=>Bake.joints(T,z0(k,l));V.villain=k=>Bake.joints(T,v0(k));}V.env=(sc,n)=>Gfx.env(T,sc,n);V.tex=k=>Gfx.tex(T,k);return V;}
function walkAnim(p,moving,t){const u=p.userData,tt=t*12;if(u.face&&!u.noBlink){const k=(t+(u.bk||(u.bk=Math.random()*3+.1)))%3.4,on=k<.13;if(on&&!u.bl){u.bl=u.face.material;u.face.material=V.faceMat('blink',u.mouth||'smile',u.ec||'purple');}else if(!on&&u.bl){u.face.material=u.bl;u.bl=null;}}if(moving){const s=Math.sin(tt);u.ll.rotation.x=s*.7;u.lr.rotation.x=-s*.7;u.al.rotation.x=-s*.7;u.ar.rotation.x=s*.7;u.al.rotation.z=u.ar.rotation.z=0;u.head.rotation.z=Math.sin(tt*.5)*.04;}
  else{['ll','lr','al','ar'].forEach(k=>u[k].rotation.x*=.85);u.al.rotation.z=-.06-Math.sin(t*2)*.04;u.ar.rotation.z=.06+Math.sin(t*2)*.04;u.head.rotation.z=Math.sin(t*2)*.04;}
  if(u.cape)u.cape.rotation.x=.18+(moving?.45+Math.sin(tt*.8)*.12:Math.sin(t*1.5)*.05);if(u.tail)u.tail.rotation.y=Math.sin(t*(moving?9:3))*.35;if(u.wings)u.wings.forEach((w,i)=>w.rotation.y=(i?.5:-.5)+(i?1:-1)*Math.sin(t*(moving?14:4))*.25);}
/* 캐릭터 얼굴 사진 */
const Thumb=(()=>{let r,sc,cam,cache={};
  function get(look,frame){const gd=look&&look.guide;if(!gd)look=normLook(look);const k=gd?'G'+gd:lookKey(look)+(frame||'');if(cache[k])return cache[k];const v=getV();if(!v)return PENG_URI;const T=v.T;
    try{if(!r){const c=document.createElement('canvas');c.width=c.height=192;r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(192,192,false);sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0x7a78c8,.72));const d=new T.DirectionalLight(0xffffff,.55);d.position.set(2,4,5);sc.add(d);cam=new T.PerspectiveCamera(30,1,.1,20);}
      if(frame==='head'){cam.position.set(.5,1.7,3.6);cam.lookAt(0,1.47,0);}else if(frame==='hat'){cam.position.set(.6,2.1,3.9);cam.lookAt(0,1.75,0);}else{cam.position.set(.9,1.55,4.6);cam.lookAt(0,1.18,0);}
      if(gd){cam.position.set(.5,1.8,4.1);cam.lookAt(0,1.5,0);}const ch=gd?v.guide(gd):v.character(look);ch.rotation.y=gd?.1:-.3;sc.add(ch);r.render(sc,cam);cache[k]=r.domElement.toDataURL('image/png');sc.remove(ch);Bake.free(ch);}catch(e){cache[k]=PENG_URI;}return cache[k];}
  function guide(kind){return get({guide:GK[kind]||GK.bandi});}
  function peng(){return guide('rat');}
  function oldPeng(){if(cache.peng)return cache.peng;const v=getV();if(!v)return PENG_URI;get({});try{cam.position.set(.9,1.5,4.4);cam.lookAt(0,1.1,0);const ch=v.penguin3D();ch.rotation.y=-.3;sc.add(ch);r.render(sc,cam);cache.peng=r.domElement.toDataURL('image/png');sc.remove(ch);}catch(e){cache.peng=PENG_URI;}return cache.peng;}
  return {get,peng,guide};})();
const PIMG=()=>Thumb.peng();
document.querySelectorAll('svg[data-peng]').forEach(sv=>{const im=document.createElement('img');im.alt=sv.getAttribute('aria-label')||'';im.className=(sv.getAttribute('class')||'')+' pimg';sv.replaceWith(im);});
function pengSync(){const u=PIMG();document.querySelectorAll('img.pimg').forEach(i=>{if(i.src!==u)i.src=u;});}
const thumbOf=p=>Thumb.get(p.look);

/* ================= 조작 (1~4인 화면 나누기) ================= */
const KEYSETS=[['KeyW','KeyA','KeyS','KeyD'],['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'],['KeyI','KeyJ','KeyK','KeyL'],['KeyT','KeyF','KeyG','KeyH']];
const keys={};addEventListener('keydown',e=>{if(!['dungeon','snake','boss'].includes(VIEW))return;keys[e.code]=true;if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault();if(!e.repeat&&VIEW==='dungeon'){const J={Space:0,Enter:1,KeyU:2,KeyY:3}[e.code],Rn={ShiftLeft:0,ShiftRight:1,KeyO:2,KeyR:3}[e.code];if(J!=null)Dungeon.jump(J);if(Rn!=null)Dungeon.dash(Rn);}if(e.code==='Space'&&!e.repeat&&VIEW==='snake')Snake.boost();});
addEventListener('keyup',e=>{keys[e.code]=false;});
function keyVec(i,n){const sets=n===1?[KEYSETS[0],KEYSETS[1]]:[KEYSETS[i]];let x=0,y=0;sets.forEach(k=>{if(keys[k[0]])y--;if(keys[k[2]])y++;if(keys[k[1]])x--;if(keys[k[3]])x++;});return [x,y];}
function makeControls(scr,n,full){const inputs=Array.from({length:n},()=>({x:0,y:0})),joys=[],lines=[],ptr={},R=44;
  const zoneOf=(px,py,w,h)=>{if(n===1)return (full||px<w*.62)?0:-1;if(n===2)return px<w/2?0:1;const bottom=py>h/2;if(n===3)return bottom?(px<w/2?0:1):2;return bottom?(px<w/2?0:1):(px<w/2?2:3);};
  function home(i){const w=scr.clientWidth,h=scr.clientHeight;let x,y;if(n===1){x=full?w/2:84;y=h-100;}else if(n===2){x=i?w*.75:w*.25;y=h-100;}else{const top=(n===3&&i===2)||i>=2;x=(n===3&&i===2)?w/2:(i%2?w*.75:w*.25);y=top?h*.5-70:h-100;}return [x,y];}
  for(let i=0;i<n;i++){const j=document.createElement('div');j.className='joy';j.style.setProperty('--jc',n>1?PCOL[i]:'#ffffff');j.innerHTML=`<div class="knob">${n>1?(i+1)+'P':''}</div>`;scr.appendChild(j);joys.push(j);}
  if(n>=2){const a=document.createElement('div');a.className='zline';a.style.cssText='left:50%;width:2px;bottom:0;top:'+(n===2?'0':'50%');scr.appendChild(a);lines.push(a);if(n>=3){const b=document.createElement('div');b.className='zline';b.style.cssText='top:50%;height:2px;left:0;right:0';scr.appendChild(b);lines.push(b);if(n===3){const c=document.createElement('div');}}}
  const place=()=>joys.forEach((j,i)=>{if(j.classList.contains('on'))return;const [x,y]=home(i);j.style.left=x+'px';j.style.top=y+'px';});place();
  const ro=new ResizeObserver(place);ro.observe(scr);
  const down=e=>{if(e.target.closest('button,.qcard,.hint,.ov,.sq,.bq,.snum,.modal,.campanel'))return;const r=scr.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,z=zoneOf(px,py,r.width,r.height);if(z<0||z>=n)return;
    if(Object.values(ptr).some(p=>p.i===z))return;ptr[e.pointerId]={i:z,ox:e.clientX,oy:e.clientY};const j=joys[z];j.style.left=px+'px';j.style.top=py+'px';j.classList.add('on');try{scr.setPointerCapture(e.pointerId)}catch(_){}};
  const move=e=>{const p=ptr[e.pointerId];if(!p)return;let dx=e.clientX-p.ox,dy=e.clientY-p.oy;const m=Math.hypot(dx,dy);if(m>R){dx*=R/m;dy*=R/m;}joys[p.i].firstChild.style.transform=`translate(${dx}px,${dy}px)`;inputs[p.i].x=dx/R;inputs[p.i].y=dy/R;};
  const up=e=>{const p=ptr[e.pointerId];if(!p)return;delete ptr[e.pointerId];const j=joys[p.i];j.classList.remove('on');j.firstChild.style.transform='';inputs[p.i].x=inputs[p.i].y=0;place();};
  scr.addEventListener('pointerdown',down);scr.addEventListener('pointermove',move);scr.addEventListener('pointerup',up);scr.addEventListener('pointercancel',up);
  return {inputs,get(i){const k=keyVec(i,n);let x=inputs[i].x+k[0],y=inputs[i].y+k[1];const m=Math.hypot(x,y);if(m>1){x/=m;y/=m;}return [x,y];},
    destroy(){ro.disconnect();scr.removeEventListener('pointerdown',down);scr.removeEventListener('pointermove',move);scr.removeEventListener('pointerup',up);scr.removeEventListener('pointercancel',up);joys.forEach(j=>j.remove());lines.forEach(l=>l.remove());}};}
function toastIn(el,t,c='#fff'){el.textContent=t;el.style.color=c;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),900);}
function flashIn(el,c){el.style.transition='none';el.style.background=c;el.style.opacity=.55;void el.offsetWidth;el.style.transition='opacity .4s';el.style.opacity=0;}
function chipHTML(pl,val){return `<div class="chip" style="background:${PCOL[pl.idx]}"><img src="${thumbOf(pl.p)}" alt="">${pl.cpu?'봇':(pl.idx+1)+'P'} ${val}</div>`;}
function rankHTML(list,valFn){const s=[...list].sort((a,b)=>b.score-a.score);return `<div class="rank">${s.map((pl,k)=>`<div class="${k===0?'first':''}"><span class="no">${k+1}</span><img src="${thumbOf(pl.p)}" alt=""><span>${list.length>1?(pl.idx+1)+'P ':''}${esc(pl.p.name)}</span><span class="sc">${valFn(pl)}</span></div>`).join('')}</div>`;}
