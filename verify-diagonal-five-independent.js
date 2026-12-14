"use strict";
const assert=require("node:assert/strict");
function verify(m){
 const r=5,N=m*r,facets=[],P=[];
 function comb(i,F){if(F.length===r){facets.push(F);return;}for(let j=i;j<m;j++)comb(j+1,F.concat(j));}
 function allPerm(Q,U){if(!U.length){let c=1;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(Q[i]>Q[j])c=-c;P.push({Q,c});return;}
 for(const x of U)allPerm(Q.concat(x),U.filter(y=>x!==y));}
 comb(0,[]);allPerm([],Array.from({length:r},(_,i)=>i));
 const vl=Array.from({length:N},(_,i)=>BigInt(3*(N-1-i))),vv=vl.map(i=>1n<<i);
 const vectors=facets.map(C=>C.map((c,a)=>a*m+c));
 const V=facets.map(C=>C.reduce((s,i)=>s|(1<<i),0));
 const B=facets.map((_,i)=>1n<<BigInt(i));
 const D=facets.map(F=>P.map(({Q,c})=>[Q.reduce((s,i,row)=>s+vv[row*m+F[i]],0n),c]));
 const L=vectors.map(v=>v.reduce((s,d)=>s+vv[d],0n));
 const full=(1<<m)-1, local=[], larger=[];
 function change(R,mon,coef){const z=(R.get(mon)??0)+coef;if(!Number.isSafeInteger(z))throw Error("coefficient");if(z)R.set(mon,z);else R.delete(mon);}
 for(let i=0;i<facets.length;i++)for(let j=i+1;j<facets.length;j++){
  if(!(L[i]&L[j]))continue;
  const u=V[i]|V[j],F=facets[i],G=facets[j],need=B[i]|B[j];
  const goal=facets.reduce((s,A,k)=>s|((V[k]&u)===V[k]&&(A[0]>=F[0]&&A.at(-1)<=F.at(-1)||A[0]>=G[0]&&A.at(-1)<=G.at(-1))?B[k]:0n),0n);
  if(u!==full){local.push({need,goal});continue;}
  const S=new Map(),mon=L[i]|L[j];
  for(const [z,c]of D[i])change(S,z+mon-L[i],c);
  for(const [z,c]of D[j])change(S,z+mon-L[j],-c);
  larger.push({need,goal,S});
 }
 function close(M){
  for(;;){let c=M;for(const {need,goal} of local)if((c&need)===need)c|=goal;if(c===M)return M;M=c;}
 }
 const div=new Map(), rem=new Map();let scans=0,visits=0,branches=0;
 function divisors(z){
  if(div.has(z))return div.get(z);
  const Q=[];
  for(let i=facets.length-1;i>=0;i--)if(vectors[i].every(v=>((z>>vl[v])&7n)!==0n))Q.push(i);
  div.set(z,Q);return Q;
 }
 function irreducible(pair,M){
  if(!rem.has(pair))rem.set(pair,new Map());
  const memo=rem.get(pair);if(memo.has(M))return memo.get(M);
  const R=new Map(pair.S);
  while(R.size){
   scans+=R.size;
   let z=-1n;for(const x of R.keys())if(x>z)z=x;
   const s=R.get(z),opts=divisors(z),g=opts.find(x=>(M&B[x])!==0n);
   if(g===undefined){const out={opts,s};memo.set(M,out);return out;}
   const t=z-L[g];for(const [v,c]of D[g])change(R,t+v,-c*s);
  }
  memo.set(M,null);return null;
 }
 const memo=new Map();
 function force(M,T){
  M=close(M);if((M&T)===T)return;
  if(!memo.has(T))memo.set(T,new Set());const reached=memo.get(T);if(reached.has(M))return;reached.add(M);visits++;
  let witness;
  for(let j=larger.length-1;j>=0;j--){
   const pair=larger[j];if((M&pair.need)!==pair.need)continue;
   const q=irreducible(pair,M);
   if(!q||Math.abs(q.s)!==1)continue;
   if(!witness||q.opts.length<witness.opts.length)witness=q;
   if(q.opts.length===1)break;
  }
  if(!witness||!witness.opts.length)throw Error("no unit certificate for a state "+[m,M,T]);
  branches+=witness.opts.length;
  for(const g of witness.opts)force(M|B[g],T);
 }
 for(const {need,goal} of larger)force(need,goal);
 return {m,pairs:larger.length,nonfull:larger.filter(x=>x.goal!==(1n<<BigInt(B.length))-1n).length,visits,branches,scans};
}
function run(){return [6,7,8,9].map(verify);}
const result=run();
assert.deepEqual(result,[{"m":6,"pairs":14,"nonfull":0,"visits":43,"branches":43,"scans":261684},{"m":7,"pairs":87,"nonfull":6,"visits":113,"branches":219,"scans":1960194},{"m":8,"pairs":186,"nonfull":28,"visits":186,"branches":646,"scans":4810076},{"m":9,"pairs":128,"nonfull":29,"visits":128,"branches":676,"scans":4549568}]);
console.log(result);
