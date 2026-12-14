"use strict";
const assert=require("node:assert/strict");
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function complement(n,E){
 const pairs=new Set(E.map(([u,v])=>[u,v].sort((a,b)=>a-b).join(","))),A=Array.from({length:n+1},()=>new Set());
 for(let u=1;u<=n;u++)for(let v=u+1;v<=n;v++)if(!pairs.has(u+","+v)){A[u].add(v);A[v].add(u);}
 return A;
}
function xf1(k){
 const L=2*k+5,E=[];
 for(let i=2;i<=L;i++)E.push([1,i]);
 for(let i=2;i<L;i++)E.push([i,i+1]);
 E.push([L,L+1],[2,L+2]);
 return complement(L+2,E);
}
function xf5(k){
 const L=2*k+6,E=[];
 for(let i=3;i<=L;i++)E.push([1,i],[2,i]);
 for(let i=3;i<L;i++)E.push([i,i+1]); // edge 2--3 is already present
 E.push([2,L+1],[L,L+1],[1,L+2],[3,L+2]);
 return complement(L+2,E);
}
function parts(A,remain){
 const U=new Set(remain),p=[];
 while(U.size){
  const v=U.values().next().value;U.delete(v);
  const C=[v];
  for(let j=0;j<C.length;j++)for(const w of A[C[j]])if(U.delete(w))C.push(w);
  p.push(C.sort((a,b)=>a-b).join(","));
 }
 return p.sort();
}
function check(A,parts0){
 const S=parts0.flat(),n=A.length-1,result=parts(A,S),expected=parts0.map(r=>r.slice().sort((a,b)=>a-b).join(",")).sort();
 assert.equal(result.join(";"),expected.join(";"));
 for(let x=1;x<=n;x++)if(!S.includes(x))assert(parts(A,[...S,x]).length<result.length);
}
let primes=0,reductions=0;
for(let k=0;k<=9;k++){
 const A=xf1(k),L=2*k+5;
 assert.equal(parts(A,range(1,L+2)).length,1);
 for(let j=2;j<=L-2;j++){check(A,[[1],[j+1],[j,j+2]]);primes++;}
 check(A,[[2],[1,3,L+2]]);check(A,[[L],[1,L-1,L+1]]);check(A,[[1],range(2,L)]);primes+=3;
 const B=xf5(k),N=[...B[1]];
 for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){B[N[i]].add(N[j]);B[N[j]].add(N[i]);}
 for(let i=1;i<A.length;i++)for(let j=i+1;j<A.length;j++)assert.equal(A[i].has(j),B[i+1].has(j+1));
 reductions++;
}
console.log(JSON.stringify({primes,completionThenDeletion:reductions,includesN0:true}));

function xf6(n){
 const L=2*n+5,E=[];
 for(let j=2;j<=L;j++)E.push([1,j]);
 for(let j=3;j<=L;j++)E.push([2,j]);
 for(let j=3;j<L;j++)E.push([j,j+1]);
 E.push([2,L+1],[L,L+1],[1,L+2],[3,L+2]);
 return complement(L+2,E);
}
let c6count=0;
for(let n=0;n<=9;n++){
 const A=xf6(n),L=2*n+5,all=range(1,L+2);
 assert.equal(parts(A,all).length,1);
 for(let i=3;i<=L-2;i++){check(A,[[1],[2],[i+1],[i,i+2]]);c6count++;}
 check(A,[[1],[3],[2,4,L+2]]);check(A,[[2],[L],[1,L-1,L+1]]);
 check(A,[[1],all.filter(x=>x!==1&&x!==L+1)]);
 check(A,[[2],all.filter(x=>x!==2&&x!==L+2)]);
 c6count+=4;
}
console.log(JSON.stringify({coXF6PrimeChecks:c6count,orders:[7,25]}));

function lifts(p,res,total){
 const A=p-1,ret=[];
 function dfs(i,v,sum){
  if(i===res.length){if(sum===total)ret.push(v);return;}
  for(let z=-A;z<=A;z++)if(((z-res[i])%p+p)%p===0)dfs(i+1,[...v,z],sum+z);
 }dfs(0,[],0);return ret;
}
function equalVectors(x,y){
 assert.equal(x.map(v=>v.join(",")).sort().join(";"),y.map(v=>v.join(",")).sort().join(";"));
}
let test=0;
for(const p of [2,3,5,7,11,13,17,19,23,29,31]){
 for(let s=1;s<p;s++){
  equalVectors(lifts(p,[s,-s],0),[[s,-s],[s-p,p-s]]);
  for(let t=1;s+t<p;t++){
   const R=s+t;
   equalVectors(lifts(p,[s,t,0],R),[[s,t,0]]);
   equalVectors(lifts(p,[-R,t],-s),[[-R,t],[p-R,t-p]]);
   equalVectors(lifts(p,[s,t,-R],0),[[s,t,-R],[s-p,t,p-R],[s,t-p,p-R]]);
   test+=3;
  }
  test++;
 }
}
console.log(JSON.stringify({exactLiftLists:test}));
