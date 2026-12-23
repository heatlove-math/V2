/* ================= 5학년 공용: 식의 칸 구분 ================= */
const isN=x=>typeof x==='number',isO=x=>x==='+'||x==='−'||x==='×'||x==='÷';
/* 한 줄에 들어가는 글자 크기 */
const fitX=(t,ow,mx)=>Math.min(mx,Math.min(innerWidth*.85,420)/t.reduce((a,x)=>a+(isN(x)?String(x).length*.64:isO(x)?ow:.42),0)).toFixed(1);
