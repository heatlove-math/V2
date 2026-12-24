/* ================= 문제 공용 도우미 ================= */
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),$=i=>document.getElementById(i),fmt=s=>String(s),RAD=Math.PI/180;
const shufA=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=ri(0,k);[a[k],a[j]]=[a[j],a[k]];}return a;};
const GCOL=['#b9f28c','#8fe3ff','#ff9fcf','#ffd166'],ACOL=['#ff7a9a','#3fa8ff','#ffb52e','#5cc850','#a77bff'];
/* 받침에 맞는 조사: jo(24,'을','를') */
const jo=(w,a,b)=>{const s=String(w).replace(/<[^>]*>/g,''),c=s.charCodeAt(s.length-1);let t;if(c>=48&&c<=57)t='013678'.includes(s[s.length-1]);else if(c>=0xAC00&&c<=0xD7A3)t=(c-0xAC00)%28>0;else t=false;return w+(t?a:b);},ye=w=>jo(w,'이에요','예요');
const pick3=(a,L,n=3)=>{const s=[a];for(const w of L)if(s.length<n&&w!=null&&(typeof w!=='number'||w>=0&&Number.isInteger(w))&&!s.includes(w))s.push(w);let g=1;while(s.length<n&&typeof a==='number'){if(!s.includes(a+g))s.push(a+g);g++;}return shufA(s);};
let QSET=null,qLast='';
function randQ(D){const L=QSET||QALL;let k,g=0;do{k=L[ri(0,L.length-1)];}while(k===qLast&&L.length>1&&g++<5);qLast=k;return QG[k](D);}
function wrongWhy(q,j,reveal){if(!q)return '';const w=j!=null&&j>=0&&j!==q.ans&&q.why?q.why(j):'',a=String(q.opts[q.ans]),p=/<svg/.test(a);return w+(reveal?(p?` 정답은 <b>${'①②③④'[q.ans]}</b>이에요.`:` 정답은 <b>${a}</b>${ye(a).slice(a.length)}.`):'');}
const optTxt=(q,k)=>k==null||k<0?'시간 초과':/<svg/.test(q.opts[k])?'①②③④'[k]+' 그림':q.opts[k];
function reviewHTML(list){if(!list||!list.length)return '<p class="revok">틀린 문제는 없었어요!</p>';return `<details class="rev"><summary>틀린 문제 다시 보기 (${list.length})</summary>${list.slice(-8).map(r=>`<div class="ri"><div class="rq">${r.q}</div><div class="ra">내 답 <s>${esc(r.mine)}</s> → 정답 <b>${esc(r.right)}</b></div>${r.why?`<div class="rw">${r.why}</div>`:''}</div>`).join('')}</details>`;}
function hintHTML(q){return `<h3>힌트</h3><p>${q.hint}</p><div style="text-align:right"><button class="btn p" id="hclose">닫기</button></div>`;}
if(/[?&]t=/.test(location.search))window.__qg=(k,D)=>QG[k](D);
