"use strict";
const assert=require("node:assert/strict");
const seq=n=>Array.from({length:n},(_,i)=>i);
const byNum=(a,b)=>a-b;
function signedOrders(n,E){
 const V=seq(n),N=V.map(()=>new Set());
 for(const [v,w] of E){assert(v!==w&&!N[v].has(w));N[v].add(w);N[w].add(v);}
 for(let v=0;v<n;v++)for(let w=v+1;w<n;w++){
  const common=[...N[v]].filter(u=>N[w].has(u)).length;
  assert(common<=(N[v].has(w)?0:1),"input H has girth below five");
 }
 const map=new Map();
 function add(P,t){const k=P.join(","),a=(map.get(k)||0)+t;if(a)map.set(k,a);else map.delete(k);}
 add(V,1);add(V.slice().reverse(),1);
 function merge(v,w,A,t){
  assert(!A.includes(v)&&!A.includes(w));
  const R=V.filter(u=>u!==v&&u!==w&&!A.includes(u));
  add([...A,w,v,...R],t);
  add([...A,v,w,...R],-t);
 }
 // Each rectangle changes only the before-leaf subset marginal at its center.
 for(const v of V){
  const A=[...N[v]].filter(y=>y<v).sort(byNum), B=[...N[v]].filter(y=>y>v).sort(byNum);
  let prefix=[];
  for(const w of B){
   merge(v,w,A.concat(prefix),1);
   merge(v,w,prefix,-1);
   prefix=prefix.concat(w);
  }
 }
 function marginal(v){
  const Q=new Map(),C=new Set([v,...N[v]]);
  for(const [s,q] of map){const key=s.split(",").map(Number).filter(x=>C.has(x)).join(","),u=(Q.get(key)||0)+q;if(u)Q.set(key,u);else Q.delete(key);}
  return Q;
 }
 function canonical(v,before,after){
  let L=before.slice().sort(byNum);
  if(after.length===0)L.reverse();
  return L.concat(v,after.slice().sort(byNum));
 }
 // Same-side swaps of two leaves change only the one star's full marginal.
 for(const v of V){
  const Q=marginal(v), C=new Set([v,...N[v]]),tail=V.filter(x=>!C.has(x));
  const subsets=new Map();
  for(const [s,w] of Q){
   const order=s.split(",").map(Number),i=order.indexOf(v),before=order.slice(0,i).sort(byNum),k=before.join(",");
   subsets.set(k,(subsets.get(k)||0)+w);
   const goal=canonical(v,before,order.slice(i+1));
   for(let j=0;j<goal.length;j++){
    let q=order.indexOf(goal[j]);
    while(q>j){
     assert(order[q]!==v&&order[q-1]!==v);
     add(order.concat(tail),-w);
     [order[q],order[q-1]]=[order[q-1],order[q]];
     add(order.concat(tail),w);q--;
    }
   }
  }
  for(const [k,w] of subsets){const length=k===""?0:k.split(",").length;assert.equal(w,N[v].size===0?2:(length===0||length===N[v].size?1:0));}
 }
 for(const v of V){
  const L=[...N[v]].sort(byNum);
  const A=[v,...L].join(","), B=[...L.slice().reverse(),v].join(",");
  const Q=marginal(v);assert.equal(Q.size,L.length?2:1);
  assert.equal(Q.get(A),L.length?1:2);assert.equal(Q.get(B),L.length?1:2);
 }
 assert.equal([...map.values()].reduce((a,b)=>a+b,0),2);
 return {orders:map.size,doubleTopCoefficient:2,checkedStars:n};
}
const cycle=n=>seq(n).map(i=>[i,(i+1)%n]);
const cases=[
 ["point",1,[]],["cycle-5",5,cycle(5)],["cycle-7",7,cycle(7)],["cycle-11",11,cycle(11)],
 ["cycle-with-branch",8,cycle(5).concat([[1,5],[5,6],[5,7]])],
 ["figure-eight",9,cycle(5).concat([[0,5],[5,6],[6,7],[7,8],[8,0]])],
 ["cycle-edge-isolate",8,cycle(5).concat([[5,6]])],
 ["Petersen",10,cycle(5).concat(seq(5).map(i=>[i,i+5]),seq(5).map(i=>[i+5,5+(i+2)%5]))],
 ["star",11,seq(10).map(i=>[0,i+1])],
 ["cycle-51",51,cycle(51)]
];
const reports=cases.map(([name,n,E])=>({name,n,...signedOrders(n,E)}));
console.log(JSON.stringify(reports,null,2));
