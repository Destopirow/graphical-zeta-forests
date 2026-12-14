"use strict";
const assert=require("node:assert/strict");
function cycleTest(n){
 const f=n,vertices=Array.from({length:n+1},(_,i)=>i),isCycle=(x,y)=>x<n&&y<n&&((x+1)%n===y||(y+1)%n===x);
 const H=(x,y)=>x!==y&&(x===f?y!==0:y===f?x!==0:isCycle(x,y));
 const G=(x,y)=>x!==y&&!H(x,y);
 function comp(v){
  const R=new Set(v),C=[];
  while(R.size){
   const x=R.values().next().value,Q=[x];R.delete(x);
   for(let i=0;i<Q.length;i++)for(const y of R)if(G(Q[i],y)){Q.push(y);R.delete(y);}
   C.push(Q.sort((a,b)=>a-b).join(","));
  }return C.sort().join(";");
 }
 function prime(components){
  const T=components.flat();
  assert.equal(comp(T),components.map(W=>W.slice().sort((a,b)=>a-b).join(",")).sort().join(";"));
  const k=components.length;
  for(const v of vertices)if(!T.includes(v))assert(comp(T.concat(v)).split(";").length<k);
 }
 for(let j=1;j<n;j++){
  const outer=[j-1,(j+1)%n],expected=outer.includes(0)?[[j],outer.concat(f)]:[[j],[f],outer];
  prime(expected);
 }
 prime([[f],vertices.filter(v=>v!==0&&v!==f)]);
 function transitive(deleted){
  const base=deleted<0?vertices.slice(0,n):Array.from({length:n-1},(_,k)=>(deleted+1+k)%n);
  const i=base.indexOf(0),odd=i<0?0:i%2,src=new Set(base.filter((u,j)=>j%2===odd));
  if(deleted<0)assert.equal(n%2,0);
  const U=base.concat(f),dir=(u,v)=>H(u,v)&&(u===f||(v!==f&&src.has(u)&&!src.has(v)));
  for(const u of U)for(const v of U)if(dir(u,v))for(const w of U)if(dir(v,w))assert(dir(u,w));
 }
 for(let j=0;j<n;j++)transitive(j);
 if(n%2===0)transitive(-1);
 // Check that every independent triple fails the AT test.
 const hasPath=(a,b,v)=>{
  const vis=new Set([a]),Q=[a];
  for(let i=0;i<Q.length;i++)for(const u of vertices)if(!vis.has(u)&&!G(u,v)&&G(Q[i],u)){if(u===b)return true;vis.add(u);Q.push(u);}
  return false;
 };
 let triples=0;
 for(let i=0;i<=n;i++)for(let j=i+1;j<=n;j++)for(let k=j+1;k<=n;k++)
  if(!G(i,j)&&!G(i,k)&&!G(j,k)){triples++;assert(!(hasPath(i,j,k)&&hasPath(i,k,j)&&hasPath(j,k,i)));}
 return {length:n,cutPrimes:n,transitiveDeletions:n,independentTriples:triples};
}
console.log(JSON.stringify(Array.from({length:15},(_,i)=>cycleTest(i+5)),null,2));

