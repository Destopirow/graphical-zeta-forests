'use strict';
// Eq. (4) of LaClair 2025, exact certificate. All weights multiplied by 3.
const E=[[0,1],[2,3],[3,5],[4,5],[1,6],[3,6],[5,6],[2,7],[3,7],[1,8],[5,8],[2,9],[3,9],[5,9],[8,9],[3,10],[8,10]];
const x=[3,0,0,3,2,2,2,3,1,1,0,3,0,1,2,3,3];
const y=[[1,2],[2,1],[3,2],[5,2],[6,1],[8,1],[9,1]];
const z=[[[0,1],1],[[4,5],1],[[2,7],1],[[8,10],1],[[2,3,7,8,9,10],1]];
const sum=a=>a.reduce((u,v)=>u+v,0);
const deg=Array.from({length:11},(_,v)=>sum(E.map((e,i)=>e.includes(v)?x[i]:0)));
if(deg.some(d=>d>6)||x.some(t=>t<0))throw Error("primal degree or sign");
let count=0;
for(let S=0;S<1<<11;S++){
 const U=Array.from({length:11},(_,v)=>v).filter(v=>S>>v&1);
 if(U.length<2)continue;
 count++;
 if(sum(E.map((e,i)=>e.every(v=>U.includes(v))?x[i]:0))>3*(U.length-1))
    throw Error("primal subset "+U);
}
const cov=E.map(e=>sum(y.map(([v,w])=>e.includes(v)?w:0))+
    sum(z.map(([U,w])=>e.every(v=>U.includes(v))?w:0)));
if(cov.some(t=>t<3)||y.concat(z).some(q=>q[1]<0))throw Error("dual coverage or sign");
const lower=sum(x),upper=2*sum(y.map(([v,w])=>w))+
  sum(z.map(([U,w])=>(U.length-1)*w));
if(lower!==29||upper!==29)throw Error("wrong optimum");
console.log(JSON.stringify({primal:"29/3",dual:"29/3",degrees:deg,coverage:cov,subsets:count}));
