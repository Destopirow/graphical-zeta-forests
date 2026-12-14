"use strict";
// Run with node verify-diagonal-five-rows.js; no dependencies.

function combos(m,r){const out=[];function go(i,A){if(A.length===r){out.push(A);return;}for(let j=i;j<=m-(r-A.length);j++)go(j+1,[...A,j]);}go(0,[]);return out;}
function *perms(r){const a=Array.from({length:r},(_,i)=>i);function *go(i){if(i===r){let sign=1;for(let j=0;j<r;j++)for(let k=j+1;k<r;k++)if(a[j]>a[k])sign=-sign;yield[a.slice(),sign];return;}for(let j=i;j<r;j++){[a[i],a[j]]=[a[j],a[i]];yield* go(i+1);[a[i],a[j]]=[a[j],a[i]];}}yield* go(0);}
function setup(r,m){
 const Fac=combos(m,r),index=new Map(Fac.map((a,i)=>[a.join(),i]));
 function idx(i,j){return BigInt(2*(r*m-1-(i*m+j)));}
 function v(i,j){return 1n<<idx(i,j);}
 const D=Fac.map(F=>[...perms(r)].map(([q,s])=>[q.reduce((u,j,i)=>u+v(i,F[j]),0n),s]));
 const LM=D.map(a=>a[0][0]), Vars=Fac.map(F=>F.reduce((s,i)=>s|(1<<i),0));
 function liftable(lead,mon){return (lead&(mon|(mon>>1n)))===lead;}
 function inc(A,k,v){let q=(A.get(k)||0)+v;if(q)A.set(k,q);else A.delete(k);}
 function S(i,j){
  const w=LM[i]|LM[j],M=new Map();
  for(const [x,c] of D[i])inc(M,x+w-LM[i],c);
  for(const [x,c] of D[j])inc(M,x+w-LM[j],-c);
  return M;
 }
 const pairs=[],ALL=(1<<m)-1;
 for(let i=0;i<Fac.length;i++)for(let j=i+1;j<Fac.length;j++)if(LM[i]&LM[j]){
  const union=Vars[i]|Vars[j];
  pairs.push({i,j,union,s:null});
 }
 return {Fac,Vars,LM,D,pairs,S};
}
function tryRank(r,m,budget){
 const L=setup(r,m),N=L.Fac.length,ALL=(1<<m)-1,W=Array.from({length:N},(_,i)=>1n<<BigInt(i)),F=L.Fac,V=L.Vars,diag=L.LM,D=L.D;
 function interval(P){const x=F[P.i],y=F[P.j];return W.reduce((s,b,j)=>s|((V[j]&P.union)===V[j]&&((F[j][0]>=x[0]&&F[j].at(-1)<=x.at(-1))||(F[j][0]>=y[0]&&F[j].at(-1)<=y.at(-1)))?b:0n),0n);}
 const local=L.pairs.filter(x=>x.union!==ALL).map(P=>[W[P.i]|W[P.j],interval(P)]),
  cases=L.pairs.filter(x=>x.union===ALL).map(P=>({...P,need:W[P.i]|W[P.j],target:interval(P),cache:new Map()}));
 let ops=0,states=0,nonunit=0,cacheCount=0;
 const DVs=new Map();
 function leadDivisors(x){
  if(DVs.has(x))return DVs.get(x);
  let arr=[],mask=0n;const test=x|(x>>1n);
  for(let i=0;i<N;i++)if((test&diag[i])===diag[i]){arr.push(i);mask|=W[i];}
  const ans=[arr,mask];DVs.set(x,ans);return ans;
 }
 function reduce(P,M){
  if(P.cache.has(M))return P.cache.get(M);
  const a=new Map(P.s||(P.s=L.S(P.i,P.j)));let answer=null;
  while(a.size){
   let z=-1n,c=0;
   if((ops+=a.size)>budget)throw Error("budget: "+JSON.stringify({ops,states,cacheCount,nonunit}));
   for(const [x,w] of a)if(x>z){z=x;c=w;}
   const [J,B]=leadDivisors(z);
   if(!(B&M)){answer=[J,B,c];break;}
   const j=J.find(i=>W[i]&M),q=z-diag[j];
   for(const [x,w] of D[j]){
    const v=x+q,t=(a.get(v)||0)-c*w;
    if(!Number.isSafeInteger(t))throw Error("integer overflow");
    if(t)a.set(v,t);else a.delete(v);
   }
  }
  cacheCount++;P.cache.set(M,answer);return answer;
 }
 function close(M){
  let pre=0n;
  while(pre!==M){pre=M;for(const [p,q] of local)if((M&p)===p)M|=q;}
  return M;
 }
 let proved=0,nonfull=0,maxbranch=0;
 const allGoals=new Map();
 for(const P of cases){let T=P.target;if(!allGoals.has(T))allGoals.set(T,[]);allGoals.get(T).push(P);}
 for(const [T,pr] of allGoals){
  const seen=new Set();
  function force(M){
   M=close(M);
   if((M&T)===T||seen.has(M))return;
   seen.add(M);states++;
   let options=null,coef=0,t=Infinity;
   for(const p of cases)if((M&p.need)===p.need){
    const out=reduce(p,M);if(!out)continue;
    const [J,mask,c]=out,branch=J.map(i=>W[i]);
    // Prefer a unit coefficient and a shorter list of required alternatives.
    const cost=branch.length + (Math.abs(c)===1?0:10000);
    if(cost<t){t=cost;options=branch;coef=c;}
    if(t===1)break;
   }
   if(!options)throw Error("candidate lacks interval closure "+JSON.stringify({r,m,facets:F.filter((_,i)=>M&W[i]),target:F.filter((_,i)=>T&W[i])}));
   if(Math.abs(coef)!==1){nonunit++;throw Error("new exceptional characteristic "+coef);}
   maxbranch=Math.max(maxbranch,options.length);
   for(const x of options)force(M|x);
  }
  for(const P of pr){force(P.need);proved++;if(T!==(1n<<BigInt(N))-1n)nonfull++;}
 }
 return {r,m,proved,nonfull,ops,states,cacheCount,nonunit,maxbranch};
}
for(let m=6;m<=9;m++)console.log(JSON.stringify(tryRank(5,m,10_000_000)));
