"use strict";
// Independent literal checks accompanying ONE-VERTEX-EXTENSIONS-F-PURITY.md.
const assert = require("node:assert/strict");
function run(){
const info={tested:0,covered:0,cutSurvivors:0,positiveWithF:0,fTrueNoncutSurvivorsl:0,p2Pure:0,atLength2:0,atEvenFamily:0};
for(const cyclic of [false,true]) for(let n=cyclic?5:4;n<=10;n++){
 const f=n,N=n+1,V=Array.from({length:N},(_,i)=>i),bit=a=>1<<a,isBaseEdge=(u,v)=>Math.abs(u-v)===1||(cyclic&&Math.abs(u-v)===n-1);
 const subset=mask=>V.filter(v=>mask&bit(v));
 for(let mask=0;mask<bit(n);mask++){
  info.tested++;
  const A=subset(mask),D=V.filter(x=>x<n&&!(mask&bit(x)));
  const H=(u,v)=>u!==v&&(u===f?!!(mask&bit(v)):v===f?!!(mask&bit(u)):isBaseEdge(u,v));
  const G=(u,v)=>u!==v&&!H(u,v);
  const comp=(S,X)=>{
   const U=new Set(S),parts=[];
   while(U.size){const a=U.values().next().value,Q=[a];U.delete(a);for(let k=0;k<Q.length;k++)for(const x of U)if(X(Q[k],x)){U.delete(x);Q.push(x);}parts.push(Q);}
   return parts;
  };
  const runs=comp(A,isBaseEdge).map(C=>{
   const start=C.find(a=>C.filter(b=>isBaseEdge(a,b)).length<2)??C[0];
   const T=[start],S=new Set(C);S.delete(start);while(S.size){const b=[...S].find(b=>isBaseEdge(T.at(-1),b));if(b===undefined)throw Error("run order");T.push(b);S.delete(b);}
   return {T,bounded:D.length>0&&D.some(x=>isBaseEdge(x,T[0]))&&D.some(x=>isBaseEdge(x,T.at(-1)))&&(T.length>1||D.filter(x=>isBaseEdge(x,T[0])).length===2)};
  });
  const isolated2=A.length===2&&runs.length===1&&runs[0].bounded;
  const good=isolated2||runs.every(({T,bounded})=>!bounded||T.length%2===1);
  const at=()=>{
   const reachable=(a,b,c)=>comp(V.filter(x=>!G(x,c)),G).some(Q=>Q.includes(a)&&Q.includes(b));
   for(const a of A)for(const b of A)if(a<b&&isBaseEdge(a,b)&&reachable(f,a,b)&&reachable(f,b,a)&&reachable(a,b,f))return true;
   return false;
  };
  if(!good&&runs.some(({T,bounded})=>bounded&&T.length===2)&&A.length>2){if(!at())throw Error("no AT "+[cyclic,n,mask]);info.atLength2++;}
  if(cyclic&&n%2===0&&D.length===2&&isBaseEdge(...D)){if(at()||good)throw Error("even family");info.atEvenFamily++;}
  const color=x=>x%2, B=A.filter(x=>D.some(d=>isBaseEdge(x,d)));
  const predictedP2=!(cyclic&&n%2)&&(!B.some(x=>color(x)!==color(B[0]))||(A.length===2&&B.length===2&&isBaseEdge(...B)));
  let actualP2=false;
  if(!(cyclic&&n%2)){
   // The fixed bipartite core orientation loses nothing, since global reversal
   // interchanges the two possible orientations of this connected core.
   const choices=new Array(N).fill(-1);
   for(let m=0;m<1<<A.length;m++){
    A.forEach((a,i)=>choices[a]=(m>>i)&1);
    const dir=(u,v)=>H(u,v)&&(u===f?choices[v]===0:v===f?choices[u]===1:color(u)===0);
    let ok=true;
    test: for(const u of V)for(const v of V)if(dir(u,v))for(const w of V)if(dir(v,w)&&!dir(u,w)){ok=false;break test;}
    if(ok){actualP2=true;break;}
   }
  }
  if(actualP2!==predictedP2)throw Error("p2 "+JSON.stringify({cyclic,n,A}));
  if(actualP2)info.p2Pure++;
  // The all-A graph is handled by the triangle-free-complement theorem;
  // this verifier is for the cut witnesses when G is connected.
  if(!good||D.length===0)continue;
  info.covered++;
  const lows=[],highs=[];
  for(const {T} of runs){let phase=1; if(T.length%2===0&&!D.some(x=>isBaseEdge(x,T[0]))&&D.some(x=>isBaseEdge(x,T.at(-1))))phase=0;T.forEach((a,i)=>(i%2!==phase?highs:lows).push(a));}
  const order=isolated2?[A[0],f,...D,A[1]]:[f,...D,...lows,...highs];
  const disconnected=new Set(), parts=new Map();
  for(let s=1;s<bit(N);s++){const C=comp(subset(s),G);if(C.length>1){disconnected.add(s);parts.set(s,C);}}
  const cuts=[...disconnected].filter(s=>V.every(x=>(s&bit(x))!==0||parts.get(s).filter(C=>C.some(v=>G(x,v))).length>=2));
  const discArray=[...disconnected];
  info.cutSurvivors+=cuts.length;
  for(const s of cuts){
   const R=order.filter(x=>s&bit(x)), C=parts.get(s);
   if(s&bit(f)){
    info.positiveWithF++;
    if(discArray.some(t=>s!==t&&(t&s)===s))info.fTrueNoncutSurvivorsl++;
    for(const X of C){const I=X.map(x=>R.indexOf(x));if(Math.max(...I)-Math.min(...I)!==I.length-1)throw Error("split "+JSON.stringify({cyclic,n,A,R,C}));}
   }else{
    if(R.length>3)throw Error("large base survivor");
    for(const t of cuts)if(t!==s&&subset(t&s).length>2)throw Error("large intersection");
   }
  }
 }
}
return info;
}
const result=run();
assert.deepEqual(result,{tested:4048,covered:2058,cutSurvivors:18264,positiveWithF:11362,fTrueNonmaximal:2509,p2Pure:1136,atLength2:1552,atEvenFamily:24});
console.log(JSON.stringify(result,null,2));
