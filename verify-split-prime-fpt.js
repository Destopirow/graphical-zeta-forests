'use strict';
const assert=require("node:assert/strict");
function certificate(k,p,M=0,e=1) {
  const N=p**e-1,h=N/k; assert(Number.isInteger(h));
  let n=0,arcs=[],ports=[];
  const add=()=>n++,arc=(u,v,m)=>arcs.push([u,v,m]);
  for(let j=0;j<(M||1);j++){
    const core=Array.from({length:k},()=>Array.from({length:4},add));
    ports.push(core[0][2]);
    for(let i=0;i<k;i++){
      const [a,b,c,d]=core[i],next=core[(i+1)%k][0];
      arc(a,b,N-h);arc(b,c,N);arc(c,d,N);arc(d,next,N);
      if(i<k-1){
        const s=add(),t=add(),sLeaf=add(),tLeaf=add();
        arc(s,b,h);arc(s,t,N-h);arc(next,t,h);arc(sLeaf,s,N);arc(t,tLeaf,N);
      }
    }
  }
  if(M){
    const path=Array.from({length:2*M+1},add);
    for(let i=0;i<2*M;i++)arc(path[i],path[i+1],N);
    for(let i=0;i<M;i++)arc(ports[i],path[2*i+1],0); // bridge powers
  }
  const x=Array(n).fill(0),y=Array(n).fill(0);
  for(const [u,v,w] of arcs){x[u]+=w;y[v]+=w;}
  assert(x.every(v=>v<=N)&&y.every(v=>v<=N));
  const R=arcs.reduce((s,z)=>s+z[2],0);
  assert.equal(R,(M||1)*(N*(7*k-3)-h)+2*M*N);
  const mod=z=>((z%p)+p)%p;
  // Expand each binomial via Pascal recurrence, not the closed cycle sum.
  const rows=new Map();
  for(const [u,v,w] of arcs)if(!rows.has(w)){
    let a=[1];
    for(let i=1;i<=w;i++){
      const b=Array(i+1).fill(0);
      for(let j=0;j<a.length;j++){b[j]=mod(b[j]+a[j]);b[j+1]=mod(b[j+1]-a[j]);}
      a=b;
    }
    rows.set(w,a.flatMap((z,i)=>z?[[i,z]]:[]));
  }
  // Literal expansion. A vertex can make up no more balance than
  // its unused incoming/outgoing weight. The prune uses only this bound.
  const b=Array(n).fill(0),uMax=x.slice(),vMax=y.slice();let nodes=0,coeff=0;
  function go(i,z){
    nodes++;
    if(i===arcs.length){assert(b.every(x=>x===0));coeff=mod(coeff+z);return;}
    const [u,v,w]=arcs[i];
    uMax[u]-=w;vMax[v]-=w;
    const feasible=(i)=>b[i]+vMax[i]>=0&&b[i]-uMax[i]<=0;
    for(const [s,a] of rows.get(w)){
      b[u]-=s;b[v]+=s;
      if(feasible(u)&&feasible(v))go(i+1,mod(z*a));
      b[u]+=s;b[v]-=s;
    }
    uMax[u]+=w;vMax[v]+=w;
  }
  go(0,1);
  assert.notEqual(coeff,0);
  let fact=1;for(let i=1;i<=(p-1)/k;i++)fact=mod(fact*i);
  let fk=1;for(let i=0;i<k;i++)fk=mod(fk*fact);
  const cq=Array.from({length:p},(_,j)=>j).find(j=>mod(fk*j)===p-1);
  let expected=1;for(let i=0;i<e*(M||1);i++)expected=mod(expected*cq);
  assert.equal(coeff,expected);
  return {k,p,M,e,n,R,coefficient_mod_p:coeff,nodes};
}
const reports=[[2,3,0,1],[2,5,0,1],[3,7,0,1],[4,5,0,1],[2,3,0,2],[2,5,0,2],[3,7,0,2],[2,3,2,1],[3,7,2,1]].map(x=>certificate(...x));
console.log(JSON.stringify(reports,null,2));
