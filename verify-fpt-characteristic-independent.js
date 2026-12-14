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
function critical(p,e){
 const k=p,q=p**e,r=q/p,A=q-1,B=A-r;
 let n=4*k,arcs=[];
 for(let i=0;i<k;i++){
  const a=4*i,b=a+1,c=a+2,d=a+3,next=(a+4)%(4*k);
  arcs.push([a,b,B+ +(i===0)],[b,c,A],[c,d,A],[d,next,A]);
  if(i<k-1){
   const P=n++,Q=n++,L=n++,M=n++;
   arcs.push([P,b,r- +(i===0)],[P,Q,B],[next,Q,r],[L,P,A],[Q,M,A]);
  }
 }
 const out=coefficient(n,arcs,p,q);
 assert.equal(out.coefficient,p-1);assert.equal(out.R,(7*k-3)*A-r);
 return {p,e,...out};
}
function charTwo(e){
 const q=2**e,A=q-1,h=q/2-1;
 const E=[];
 for(let i=0;i<3;i++){
  const a=4*i,b=a+1,c=a+2,d=a+3;
  E.push([a,b,i===0?h+1:i===1?h:A],[b,c,A],[c,d,A],[d,(a+4)%12,A]);
 }
 E.push([12,1,h],[12,13,h],[4,13,h],[14,12,A],[13,15,A]);
 E.push([17,16,A],[16,5,h],[8,17,0],[19,17,A],[16,18,h]);
 const out=coefficient(20,E,2,q);
 assert.equal(out.coefficient,1);assert.equal(out.R,35*q/2-20);
 return {p:2,k:3,e,...out};
}
const rows=[[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[5,1],[5,2],[7,1]].map(x=>critical(...x));for(let e=1;e<=6;e++)rows.push(charTwo(e));
console.log(JSON.stringify(rows,null,2));


function checkCapCuts(){
 // Work in twice the x units: degree bound 4, edge bound 2, cap 1.
 const E=[[0,1],[1,2],[2,3],[3,4],[1,12],[12,13],[13,4],[12,14],[13,15],[4,5],[5,6],[6,7],[7,8],[5,16],[16,17],[17,8],[16,18],[17,19],[8,9],[9,10],[10,11],[11,0]];
 const cuts=[[0,[0,15,19],[]],[1,[2,15,19],[]],[2,[2,15,19],[]],[3,[0,2,4,12,15,19],[1,13]],[9,[0,2,4,12,15,19],[1,13]],[10,[6,15,19],[]],[11,[6,15,19],[]],[12,[0,2,4,6,8,12,15,16,19],[1,5,13,17]],[18,[0,2,4,6,8,12,15,16,19],[1,5,13,17]],[19,[10,15,19],[]],[20,[10,15,19],[]],[21,[0,15,19],[]]];
 const n=20,L=new Set([0,2,4,6,8,10,12,15,16,19]),R=new Set(Array.from({length:n},(_,i)=>i).filter(i=>!L.has(i)));
 assert(E.every(([v,w])=>L.has(v)!==L.has(w)));
 assert.equal(cuts.length,12);
 for(let j=0;j<cuts.length;j++){
  const [i,left,right]=cuts[j],I=new Set(left),J=new Set(right);
  assert(left.every(v=>L.has(v))&&right.every(v=>R.has(v)));
  const v=j,w=(j+1)%12;
  assert(E[i].includes(v)&&E[i].includes(w));
  let cap=4*(L.size-I.size+J.size);
  for(let h=0;h<E.length;h++){let [v,w]=E[h];if(!L.has(v))[v,w]=[w,v];if(I.has(v)&&!J.has(w))cap+=(h===i?1:2);}
  assert.equal(cap,35);
 }
 return cuts.length;
}
console.log("Verified 35-unit cuts:",checkCapCuts());
