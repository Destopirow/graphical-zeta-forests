'use strict';
const assert=require("node:assert/strict");
function coefficient(n,arcs,p,q){
 const mod=x=>((x%p)+p)%p;
 const x=Array(n).fill(0),y=Array(n).fill(0);
 for(const [u,v,w] of arcs){x[u]+=w;y[v]+=w;}
 assert(Math.max(...x,...y)<q);
 const bins=new Map();
 for(const [,,w] of arcs)if(!bins.has(w)){
  let a=[1];
  for(let i=1;i<=w;i++){
   const b=Array(i+1).fill(0);
   for(let j=0;j<a.length;j++) {b[j]=mod(b[j]+a[j]);b[j+1]=mod(b[j+1]-a[j]);}
   a=b;
  }
  bins.set(w,a.flatMap((z,s)=>z?[[s,z]]:[]));
 }
 const bal=Array(n).fill(0);
 let coefficient=0,nodes=0;
 function visit(i,prod){
  nodes++;
  if(i===arcs.length){assert(bal.every(u=>u===0));coefficient=mod(coefficient+prod);return;}
  const [u,v,w]=arcs[i];x[u]-=w;y[v]-=w;
  const ok=(s)=>bal[s]+y[s]>=0&&bal[s]-x[s]<=0;
  for(const [s,z] of bins.get(w)){
   bal[u]-=s;bal[v]+=s;
   if(ok(u)&&ok(v))visit(i+1,mod(prod*z));
   bal[u]+=s;bal[v]-=s;
  }
  x[u]+=w;y[v]+=w;
 }
 visit(0,1);
 return {coefficient,nodes,R:arcs.reduce((s,e)=>s+e[2],0)};
}

function audit(k,p,e){
 const q=p**e,r=q/p,A=q-1, d=[];
 const split=p%k===1;
 let h;
 if(split){h=(p-1)/k;for(let i=0;i<k;i++)d.push(h);}
 else{h=Math.ceil(p/k);for(let i=0,s=p;i<k;i++){d.push(Math.min(s,h));s-=d[i];}assert.equal(d.reduce((a,b)=>a+b,0),p);assert.equal(d[0],h);assert.equal(d[1],h);}
 const E=[], U=[], ports=[];let n=4*k;
 for(let i=0;i<k;i++){
  const a=4*i,b=a+1,c=a+2,z=a+3,next=(a+4)%(4*k);
  const left=split?A/k:d[i]*r, right=split?A/k:(d[i+1]||0)*r;
  const special=(!split&&i===0)?1:0;
  U.push(E.length,E.length+1,E.length+2,E.length+3);
  E.push([a,b,A-left+special],[b,c,A],[c,z,A],[z,next,A]);
  if(i<k-1){
    const P=n++,Q=n++,X=n++,Y=n++;
    ports.push([[b,Q],[P,next]]);
    E.push([P,b,left-special],[P,Q,A-left],[next,Q,right],[X,P,A],[Q,Y,A]);
  }
 }
 const uncovers=new Set();
 for(let c=0;c<k;c++){
  const T=new Set(ports.flatMap(([B,A],i)=>i<c?B:A));
  const I=E.map(([u,v],i)=>T.has(u)||T.has(v)?i:-1).filter(i=>i>=0);
  assert.equal(T.size,2*(k-1));assert.equal(I.length,6*(k-1));assert(E.every(([u,v])=>!T.has(u)||!T.has(v)));
  U.forEach(i=>{if(!I.includes(i))uncovers.add(i);});
 }
 assert.equal(uncovers.size,4*k);
 const out=coefficient(n,E,p,q);
 assert.equal(out.R,(7*k-3)*A-(split?A/k:h*r));
 let fact=1;
 const hs=split?Array(k).fill(h):d.map((x,i)=>x- +(i===0));
 for(const j of hs)for(let s=1;s<=j;s++)fact=fact*s%p;
 let lhs=out.coefficient;
 for(let i=0;i<(split?e:1);i++)lhs=lhs*fact%p;
 assert.equal(lhs,split&&e%2===0?1:p-1);
 return {k,p,e,split,R:out.R,coefficient:out.coefficient,nodes:out.nodes};
}
const rows=[];
for(const p of [2,3,5,7,11])for(let k=2;k<=8;k++)rows.push(audit(k,p,1));
for(const [k,p] of [[2,2],[3,2],[5,2],[3,3],[4,3],[3,5],[4,5],[4,7],[7,7],[8,7],[9,11]])rows.push(audit(k,p,2));
console.log(JSON.stringify({count:rows.length,trials:rows},null,2));
