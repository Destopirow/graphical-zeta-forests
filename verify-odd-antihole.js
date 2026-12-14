"use strict";
const assert=require("node:assert/strict");
function topological(sign){
 const n=sign.length,adj=Array.from({length:n},()=>[]),inD=Array(n).fill(0);
 for(let i=0;i<n;i++){
  const j=(i+1)%n,[u,v]=sign[i]>0?[i,j]:[j,i];
  adj[u].push(v);inD[v]++;
 }
 const Q=Array.from({length:n},(_,i)=>i).filter(i=>!inD[i]);
 for(let j=0;j<Q.length;j++)for(const v of adj[Q[j]])if(--inD[v]===0)Q.push(v);
 assert.equal(Q.length,n);return Q;
}
function signs(n,start,b){
 const w=Array(n).fill(0);
 for(let i=0;i<n;i++)w[(start+i)%n]=i<b?1:(i-b)%2?1:-1;
 return w;
}
function local(P,i){
 const n=P.length,T=[(i+n-1)%n,i,(i+1)%n];
 return T.sort((a,b)=>P.indexOf(a)-P.indexOf(b));
}
function bad(P){
 const T=[];for(let j=0;j<P.length;j++)if(local(P,j)[1]===j)T.push(j);return T;
}
function cancellation(n){
 const P=topological(signs(n,0,4)), B=bad(P);assert.equal(B.length,3);
 const others=B.map(i=>{const Q=topological(signs(n,(i+n-1)%n,2));assert.equal(bad(Q).join(","),String(i));return Q;});
 let sum=0;
 for(let i=0;i<n;i++){
  const count=new Map();
  for(let j=0;j<4;j++){
   const v=local(j?others[j-1]:P,i),a=j?-1:1;
   for(const seq of [v,[...v].reverse()])if(seq[1]===i){
    const key=seq.join(",");count.set(key,(count.get(key)||0)+a);
   }
  }
  assert([...count.values()].every(c=>c===0));
  sum+=count.size;
 }
 return {n,badCenters:B,doubledTopCoefficient:2*(1-others.length),cancelledLocalOrders:sum};
}
function cuts(n){
 const all=(1<<n)-1,adj=Array(n).fill(0),c=new Int8Array(all+1);
 for(let i=0;i<n;i++)adj[i]=all^((1<<i)|(1<<((i+1)%n))|(1<<((i+n-1)%n)));
 function comp(s){
  let k=0;
  while(s){
   let T=s&-s;s^=T;k++;
   while(T){const u=T&-T;T^=u;const j=31-Math.clz32(u),z=s&adj[j];T|=z;s^=z;}
  }
  return k;
 }
 for(let s=0;s<=all;s++)c[s]=comp(s);
 assert.equal(c[all],1);
 const known=new Set(Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n))|(1<<((i+n-1)%n))));
 let count=0;
 for(let s=1;s<all;s++){
  let ok=c[s]>=2,deletes=all^s;
  while(ok&&deletes){let u=deletes&-deletes;deletes^=u;if(c[s|u]>=c[s])ok=false;}
  assert.equal(ok,known.has(s));if(ok)count++;
 }
 return {n,checked:all-1,nonempty:count};
}
const planes=[];
for(let n=5;n<=127;n+=2){planes.push(cancellation(n));if(n<=15)cuts(n);}
console.log(JSON.stringify({orders:planes.length,purityWitnessAtEveryOddPrime:true,cuts:cuts(15),example:planes.at(0)},null,2));
