"use strict";
const assert=require("node:assert/strict");
function example(p,e){
 const q=p**e,A=q-1,r=p===2?q/2:0,B=p===2?r-1:A/2;
 const E=[[1,2,A],[2,3,B],[2,4,B],[3,4,p===2?r:B],
          [3,5,A],[5,7,A],[4,6,A],[6,8,A],
          [7,8,B],[7,9,p===2?r:B],[8,9,B],[9,10,A]];
 const target=Array(11).fill(A);target[10]=0;target[2]=2*B;
 const rem=Array(11).fill(0);for(const [u,v,w] of E){rem[u]+=w;rem[v]+=w;}
 assert(target.slice(1).every((x,j)=>x>=0&&x<=A&&rem[j+1]-x>=0&&rem[j+1]-x<=A));
 const mod=x=>((x%p)+p)%p, cache=new Map();
 for(const [,,w] of E)if(!cache.has(w)){
  let P=[1];for(let k=1;k<=w;k++){
   const Q=Array(k+1).fill(0);
   for(let s=0;s<P.length;s++){Q[s]=mod(Q[s]-P[s]);Q[s+1]=mod(Q[s+1]+P[s]);}P=Q;
  }
  cache.set(w,P.map((z,i)=>[i,z]).filter(([,z])=>z!==0));
 }
 let coefficient=0,nodes=0,contributions=0;
 function dfs(i,c){
  nodes++;
  if(i===E.length){assert(target.slice(1).every(x=>x===0));coefficient=mod(coefficient+c);contributions++;return;}
  const [u,v,w]=E[i];rem[u]-=w;rem[v]-=w;
  for(const [s,z] of cache.get(w)){
   target[u]-=s;target[v]-=w-s;
   if(target[u]>=0&&target[u]<=rem[u]&&target[v]>=0&&target[v]<=rem[v])dfs(i+1,mod(c*z));
   target[u]+=s;target[v]+=w-s;
  }
  rem[u]+=w;rem[v]+=w;
 }
 dfs(0,1);
 const R=E.reduce((z,[,,w])=>z+w,0);
 assert.equal(R,9*A- +(p===2));
 assert.notEqual(coefficient,0);if(p===2){assert.equal(coefficient,1);assert.equal(contributions,1);}
 const raw=E.map(([u,v])=>[u,v]),adj=Array.from({length:11},()=>[]);
 for(const [u,v] of raw){adj[u].push(v);adj[v].push(u);}
 function path(n,u,seen){
  if(n===10)return u===10;
  return adj[u].some(w=>!(seen&(1<<w))&&path(n+1,w,seen|(1<<w)));
 }
 assert.equal(path(1,1,1<<1),false);
 function cc(S){
  const un=new Set(Array.from({length:10},(_,i)=>i+1).filter(u=>!S.includes(u)));let n=0;
  while(un.size){const u=un.values().next().value,Q=[u];un.delete(u);n++;
   for(let i=0;i<Q.length;i++)for(const v of adj[Q[i]])if(un.delete(v))Q.push(v);
  }return n;
 }
 assert.equal(cc([3,4]),2);assert.equal(cc([3]),1);assert.equal(cc([4]),1);
 return {p,e,q,R,coefficient,contributions,nodes};
}
const reports=[];
for(const [p,E] of [[2,7],[3,4],[5,3],[7,2],[11,2]])for(let e=1;e<=E;e++)reports.push(example(p,e));
console.log(JSON.stringify(reports,null,2));
