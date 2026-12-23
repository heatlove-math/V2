/* ================= 자연수의 혼합 계산: 식을 다루는 엔진과 문제 ================= */
const ap=(a,o,b)=>o==='+'?a+b:o==='−'?a-b:o==='×'?a*b:a/b,pr=o=>o==='×'||o==='÷'?2:1;
const tok=s=>s.replace(/-/g,'−').match(/\d+|[()+−×÷]/g).map(x=>/\d/.test(x)?+x:x),str=t=>t.map((x,i)=>isO(x)?` ${x} `:x).join('');
/* 지금 계산해도 되는 기호의 자리 */
function ready(t){const R=[];for(let i=1;i<t.length-1;i++)if(isO(t[i])&&isN(t[i-1])&&isN(t[i+1])){const l=t[i-2],r=t[i+2];if((isO(l)?pr(l):0)>=pr(t[i])||(isO(r)?pr(r):0)>pr(t[i]))continue;R.push(i);}return R;}
/* i 자리의 기호를 계산해 줄인 식. 괄호 안에 수 하나만 남으면 괄호를 벗긴다 */
function redu(t,i,v){const n=[...t.slice(0,i-1),v??ap(t[i-1],t[i],t[i+1]),...t.slice(i+2)];if(n[i-2]==='('&&n[i]===')')n.splice(i-2,3,n[i-1]);return n;}
function stepsOf(t){const L=[];while(t.length>1){const i=ready(t)[0],a=t[i-1],o=t[i],b=t[i+1],v=ap(a,o,b),n=redu(t,i);L.push({t,i,a,o,b,v,n});t=n;}return L;}
const evalT=t=>{let g=0;while(t.length>1&&g++<20)t=redu(t,ready(t)[0]);return t[0];};
/* 흔한 실수 세 가지: 무조건 앞에서부터 / 괄호를 못 봄 / 뒤에서부터 */
const ltr=t=>{const n=t.filter(x=>x!=='('&&x!==')');let a=n[0];for(let i=1;i<n.length;i+=2)a=ap(a,n[i],n[i+1]);return a;},nop=t=>evalT(t.filter(x=>x!=='('&&x!==')'));
const rtl=t=>{t=t.slice();while(t.length>1){const P=t.includes('('),C=[];for(let i=1;i<t.length-1;i++)if(isO(t[i])&&isN(t[i-1])&&isN(t[i+1])&&(!P||t.slice(0,i).filter(x=>x==='(').length>t.slice(0,i).filter(x=>x===')').length))C.push(i);const m=Math.max(...C.map(i=>pr(t[i]))),i=C.filter(i=>pr(t[i])===m).pop();t=redu(t,i);}return t[0];};
const RULE5=t=>t.includes('(')?'<b>( ) 안</b>을 가장 먼저 계산해요':t.some(x=>x==='×'||x==='÷')&&t.some(x=>x==='+'||x==='−')?'<b>×, ÷</b>를 <b>+, −</b>보다 먼저 계산해요':'<b>앞에서부터 차례로</b> 계산해요';
const whyNot=(t,i)=>{const d=t.slice(0,i).filter(x=>x==='(').length-t.slice(0,i).filter(x=>x===')').length;if(t.includes('(')&&!d)return '아직이에요. <b>( ) 안</b>이 먼저예요!';if(pr(t[i])===1&&t.some(x=>x==='×'||x==='÷'))return '아직이에요. <b>곱셈·나눗셈</b>이 먼저예요!';return '아직이에요. <b>앞에서부터 차례로</b> 해야 해요!';};
/* 순서가 하나로 정해지는 식인가 (곱셈·나눗셈끼리는 어느 쪽이 먼저여도 된다) */
const clean=t=>{let g=0;while(t.length>1&&g++<9){const R=ready(t);if(!R.length)return false;if(R.length>1&&(t.includes('(')||R.some(i=>pr(t[i])===1)))return false;t=redu(t,R[0]);}return true;};
const PAT={as:['a+b−c','a−b+c','a−b+c'],as2:['a−b+c−d','a+b−c+d'],asp:['a−(b+c)','a−(b−c)','a−(b+c)+d','a−(b−c)+d'],md:['a×b÷c','a÷b×c','a÷b×c'],mdp:['a÷(b×c)','a÷(b÷c)','a×(b÷c)'],asm:['a+b×c','a−b×c','a+b×c−d','a×b−c×d','a−b×c+d'],asmp:['(a+b)×c','a×(b−c)','a−(b+c)×d','(a−b)×c+d','a+b×(c−d)'],asd:['a+b÷c','a−b÷c','a+b÷c−d','a−b÷c+d','a÷b+c÷d'],asdp:['(a+b)÷c','a÷(b+c)','a−(b+c)÷d','(a−b)÷c+d','a÷(b−c)+d'],all:['a+b×c÷d','a×b−c÷d','a÷b+c×d','a−b×c+d÷e','a+b÷c×d−e'],allp:['(a+b)×c÷d','a−(b+c)×d÷e','a÷(b−c)×d+e','a+b×(c−d)÷e','(a−b)÷c×d+e']};
function mkEx(k,D=1){const L=Array.isArray(k)?k:[k];for(let g=0;g<60000;g++){const p=PAT[L[ri(0,L.length-1)]],s=p[ri(0,p.length-1)],t=[...s].map(x=>/[a-e]/.test(x)?0:x);
    for(let i=0;i<t.length;i++)if(t[i]===0){const l=t[i-1],r=t[i+1];t[i]=l==='×'||l==='÷'||(r==='×'&&l!=='(')?ri(2,D>1?12:9):r==='÷'?ri(8,D>1?96:60):l==='('||r===')'?ri(2,D>1?30:18):ri(D?8:12,D>1?90:55);}
    if(!clean(t))continue;const S=stepsOf(t);if(S.some(q=>!Number.isInteger(q.v)||q.v<1||q.v>(D>1?400:200))||S[S.length-1].v>150)continue;const v=S[S.length-1].v,w=[ltr(t),rtl(t),t.includes('(')?nop(t):null].filter(x=>x!=null);if(S.length>1&&w.every(x=>x===v))continue;if(new Set(t.filter(isN)).size<2)continue;return {t,v,S};}
  const t=tok('24-(7+5)');return {t,v:12,S:stepsOf(t)};}
const exH=(t,hl=-9,c='')=>`<span class="xp ${c}">${t.map((x,i)=>isN(x)?`<b class="${i===hl-1||i===hl+1?'on':''}">${x}</b>`:x==='('||x===')'?`<u>${x}</u>`:`<i class="p${'+−×÷'.indexOf(x)}${i===hl?' on':''}">${x}</i>`).join('')}</span>`;
/* 풀이 줄: 계산한 자리에 밑줄 */
const wkH=(t)=>`<span class="wk">${stepsOf(t).map((s,k)=>`<span>${k?'= ':''}${exH(s.t,s.i,'s')}</span>`).join('')}<span>= <b class="fin">${evalT(t)}</b></span></span>`;
const ordH=t=>stepsOf(t).map((s,k)=>`${'①②③④⑤'[k]} ${s.a} ${s.o} ${s.b} = <b>${s.v}</b>`).join(' → ');
/* 왜 그 값이 나왔을까 */
const misWhy=(t,x)=>x===ltr(t)?(t.includes('(')?'괄호를 보지 않고 앞에서부터 계산한 값이에요.':'×, ÷ 먼저를 잊고 앞에서부터 계산한 값이에요.'):t.includes('(')&&x===nop(t)?'괄호가 없다고 생각하고 계산한 값이에요.':x===rtl(t)?'뒤에서부터 계산한 값이에요. 같은 등급은 앞에서부터!':'순서대로 다시 계산해 봐요.';
function optsOf(t,v,n=3){const w=shufA([ltr(t),rtl(t),t.includes('(')?nop(t):null].filter(x=>x!=null&&Number.isInteger(x)&&x>0&&x!==v&&x<999)),r=shufA([v+ri(1,3),Math.abs(v-ri(1,4))||v+5,v+10]);return pick3(v,[...new Set([...w,...r])],n);}
/* 틀린 풀이 만들기: bad 번째 줄에서 처음으로 틀린다 (0 이면 모두 맞음) */
function mkFix(k,D){for(let g=0;g<4000;g++){const E=mkEx(k,D),n=E.S.length;if(n<2)continue;const okAll=ri(0,5)===0,b=okAll?0:ri(1,Math.min(n,2));let t=E.t,L=[],why='';for(let s=1;t.length>1&&s<9;s++){const R=ready(t);if(s===b){const W=[];for(let i=1;i<t.length-1;i++)if(isO(t[i])&&isN(t[i-1])&&isN(t[i+1])&&!R.includes(i)){const q=ap(t[i-1],t[i],t[i+1]);if(Number.isInteger(q)&&q>0)W.push(i);}
        if(W.length){const i=W[ri(0,W.length-1)];why=whyNot(t,i).replace('아직이에요. ','')+` ${t[R[0]-1]} ${t[R[0]]} ${t[R[0]+1]}부터 했어야 해요.`;t=redu(t,i);}else{const i=R[0],v=ap(t[i-1],t[i],t[i+1]),w=v+[1,-1,10,2][ri(0,3)];if(w<1){t=null;break;}why=`순서는 맞지만 ${t[i-1]} ${t[i]} ${t[i+1]}의 값은 <b>${v}</b>예요.`.replace(/(\d+)<\/b>예요/,(m,a)=>ye(a).replace(a,a+'</b>'));t=redu(t,i,w);}}
      else{const i=R[0],q=ap(t[i-1],t[i],t[i+1]);if(!Number.isInteger(q)||q<0){t=null;break;}t=redu(t,i);}L.push(t);}
    if(!t||L.length<2||L.length>4)continue;if(b&&L[L.length-1][0]===E.v)continue;return {t:E.t,L,b,why:b?why:'처음부터 끝까지 순서와 계산이 모두 맞아요!',v:E.v};}return null;}
const fixH=F=>`<span class="fx"><span><em></em>${exH(F.t,-9,'s')}</span>${F.L.map((t,i)=>`<span><em>${'①②③④'[i]}</em>=&nbsp;${exH(t,-9,'s')}</span>`).join('')}</span>`;
/* 이야기 → 하나의 식 */
const WP=[
 (g)=>{const a=ri(21,38),b=ri(5,12),c=ri(3,14);return [`버스에 <b>${a}명</b>이 타고 있었어요. 이번 정류장에서 <b>${b}명이 내리고 ${c}명이 탔어요.</b> 지금 몇 명일까요?`,`${a}-${b}+${c}`,[`${a}-(${b}+${c})`,`${a}+${b}-${c}`],'내린 사람은 빼고, 탄 사람은 더해요.'];},
 (g)=>{const a=ri(24,45),b=ri(4,11),c=ri(3,9);return [`색종이 <b>${a}장</b>에서 동생에게 <b>${b}장</b>, 친구에게 <b>${c}장</b>을 주었어요. 남은 색종이는?`,`${a}-(${b}+${c})`,[`${a}-${b}+${c}`,`${a}+${b}-${c}`],'준 것을 ( )로 묶어 한꺼번에 빼요.'];},
 (g)=>{const c=ri(2,5),b=c*ri(2,4),a=ri(3,6);return [`과자가 한 상자에 <b>${b}개씩 ${a}상자</b> 있어요. <b>${c}명이 똑같이</b> 나누면 한 명이 몇 개?`,`${b}×${a}÷${c}`,[`${b}÷(${a}×${c})`,`${b}+${a}÷${c}`],'모두 몇 개인지 곱한 다음 나누어요.'];},
 (g)=>{const b=ri(2,5),c=ri(2,4),a=b*c*ri(2,5);return [`공책 <b>${a}권</b>을 <b>${b}명씩 ${c}모둠</b>에 똑같이 나누어 주려고 해요. 한 명이 몇 권?`,`${a}÷(${b}×${c})`,[`${a}÷${b}×${c}`,`${a}-${b}×${c}`],'모두 몇 명인지 ( )로 묶어 먼저 구해요.'];},
 (g)=>{const a=ri(5,18),b=ri(3,8),c=ri(3,6);return [`사탕이 <b>${a}개</b> 있어요. <b>${b}개씩 든 봉지를 ${c}봉지</b> 더 샀어요. 사탕은 모두 몇 개?`,`${a}+${b}×${c}`,[`(${a}+${b})×${c}`,`${a}×${b}+${c}`],'새로 산 사탕은 곱셈으로 구해요.'];},
 (g)=>{const b=ri(2,4),a=b+ri(6,10),c=ri(3,6);return [`귤이 <b>${a}개씩</b> 든 상자에서 상한 귤을 <b>${b}개씩 빼고</b> 담았어요. <b>${c}상자</b>에 든 귤은 모두 몇 개?`,`(${a}-${b})×${c}`,[`${a}-${b}×${c}`,`${a}×${c}-${b}`],'한 상자에 남은 귤을 ( )로 묶어 먼저 구해요.'];},
 (g)=>{const c=ri(3,6),b=c*ri(4,9),a=ri(20,40);return [`빨간 리본은 <b>${a}cm</b>예요. 파란 리본은 <b>${b}cm를 똑같이 ${c}도막</b>으로 자른 한 도막이에요. 빨간 리본은 몇 cm 더 길까요?`,`${a}-${b}÷${c}`,[`(${a}-${b})÷${c}`,`${a}÷${c}-${b}`].filter((x,i)=>i||a>b),'한 도막의 길이는 나눗셈으로 구해요.'];},
 (g)=>{const c=ri(3,6),m=ri(4,8),a=ri(8,c*m-6),b=c*m-a;return [`남학생 <b>${a}명</b>과 여학생 <b>${b}명</b>이 <b>${c}모둠</b>으로 똑같이 나누어 섰어요. 한 모둠은 몇 명?`,`(${a}+${b})÷${c}`,[`${a}+${b}÷${c}`,`${a}×${b}÷${c}`],'모두 몇 명인지 ( )로 묶어 먼저 구해요.'];}];
const calcQ=(name,K,hint)=>D=>{const E=mkEx(typeof K==='function'?K(D):K,D),o=optsOf(E.t,E.v);return {type:name,text:`${exH(E.t)}<small>순서에 맞게 계산하면?</small>`,opts:o.map(String),ans:o.indexOf(E.v),hint:hint||RULE5(E.t)+'.',why:j=>(j>=0?misWhy(E.t,o[j])+' ':'')+(j<0?ordH(E.t):`${RULE5(E.t)}.`)};};
const QG={
  as:calcQ('덧셈과 뺄셈',D=>D>1?['as2','asp']:['as','asp']),md:calcQ('곱셈과 나눗셈',['md','mdp']),asm:calcQ('덧셈·뺄셈·곱셈',D=>D?['asm','asmp']:['asm']),asd:calcQ('덧셈·뺄셈·나눗셈',D=>D?['asd','asdp']:['asd']),all:calcQ('네 가지가 섞인 식',D=>D?['all','allp']:['all']),
  first(D){for(let g=0;g<500;g++){const E=mkEx(D>1?['all','allp']:D?['asm','asmp','asd','asdp']:['asp','asm'],D),t=E.t,C=[];for(let i=1;i<t.length-1;i++)if(isO(t[i])&&isN(t[i-1])&&isN(t[i+1]))C.push(i);if(C.length<2)continue;const R=ready(t);if(R.length>1)continue;const f=i=>`${t[i-1]} ${t[i]} ${t[i+1]}`,o=shufA(C).slice(0,3);if(!o.includes(R[0]))o[0]=R[0];const O=o.map(f);if(O.length<3)O.push('어디든 괜찮아요');return {type:'계산 순서',text:exH(t)+'<small>가장 먼저 계산할 곳은?</small>',opts:O,ans:o.indexOf(R[0]),hint:'( ) → ×, ÷ → +, − 순서를 떠올려요.',why:j=>j>=0&&o[j]!=null?whyNot(t,o[j]).replace('아직이에요. ',''):j>=0?'순서가 바뀌면 값이 달라져요!':RULE5(t)+'!'};}return QG.as(D);},
  word(D){let r,g=0;do{r=WP[D===0?ri(0,3):ri(0,7)]();}while((r[2].length<2||r[2].some(x=>evalT(tok(x))===evalT(tok(r[1]))))&&g++<40);const [s,a,w,h]=r,o=shufA([a,...w]);return {type:'식 세우기',text:`<span class="wq">${s}</span><small>하나의 식으로 나타내면?</small>`,opts:o.map(x=>str(tok(x))),ans:o.indexOf(a),hint:h,why:j=>h+(j<0?` ${str(tok(a))} = <b>${evalT(tok(a))}</b>`:'')};},
  fix(D){const F=mkFix(D>1?['all','allp','as2']:D?['asm','asmp','asdp']:['as','asp','asm'],D);if(!F)return QG.first(D);const o=[...F.L.map((_,i)=>'①②③④'[i]+'번 줄'),'모두 맞아요'];return {type:'틀린 곳 찾기',text:fixH(F)+'<small>처음으로 틀린 줄은?</small>',opts:o,ans:F.b?F.b-1:o.length-1,hint:'한 줄씩, <b>먼저 계산할 곳</b>이 맞는지 살펴봐요.',why:()=>F.why,F};}};
const QALL=['as','md','asm','asd','all','first','word','fix'];
const DIFF=[{n:'쉬움',d:'짧은 식'},{n:'보통',d:'×, ÷와 괄호'},{n:'어려움',d:'네 가지가 섞인 긴 식'}];
const SCN5={bus:'정류장에 선 버스에서 사람들이 내리고 타는 장면',choco:'초콜릿 20개를 동생과 친구에게 나누어 주는 장면',snack:'과자 상자 네 개와 친구 세 명',note:'공책 48권과 여섯 명씩 두 모둠',candy:'낱개 사탕 5개와 네 개씩 든 사탕 봉지 3개',candy2:'빨간 사탕 5개와 파란 사탕 4개가 든 상자 3개',marble:'구슬 20개와 네 명이 나눈 구슬 12개',podium:'계산 순서 시상대'};
