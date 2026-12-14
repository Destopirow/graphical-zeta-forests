"use strict";
const assert=require("node:assert/strict");
// Direct graph checks. No symbolic algebra or solver is needed.
function run(){
let seq=91382;const next=k=>{seq=(1664525*seq+1013904223)>>>0;return seq%k;};
const stats={cores:0,extensions:0,p2orientation:0,p2ext:0,positives:0,cutOrders:0,overlaps:0,atPaths:0,negativeWithNoAT:0,minimality:0};
const bits=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>(m>>i&1));
function comp(U,adj){const S=new Set(U),out=[];while(S.size){const v=S.values().next().value,Q=[v];S.delete(v);for(let j=0;j<Q.length;j++)for(const w of S)if(adj(Q[j],w)){S.delete(w);Q.push(w);}out.push(Q);}return out;}
function bi(C,K){
 const colors=new Map;
 for(const root of C)if(!colors.has(root)){const queue=[root];colors.set(root,0);
 for(let i=0;i<queue.length;i++)for(const v of C)if(K(queue[i],v)){const z=1-colors.get(queue[i]);if(colors.has(v)){if(colors.get(v)!==z)return null;}else{colors.set(v,z);queue.push(v);}}}
 return colors;
}
function model(V,K,A){
 const D=V.filter(v=>!A.includes(v)),B=A.filter(a=>D.some(d=>K(a,d)));
 const incident=comp(A,K).map(C=>[C,B.filter(x=>C.includes(x))]);
 const QA=incident.every(([C,X])=>!X.length||((c)=>c!==null&&X.every(z=>c.get(z)===c.get(X[0])))(bi(C,K)));
 const hub=A.length>1? A.find(x=>A.every(y=>x===y||K(x,y))&&A.every(y=>y===x||A.filter(z=>K(y,z)).length===1)):undefined;
 return {D,B,incident,QA,hub};
}
function shape(V,K,A){
 const {D,B}=model(V,K,A), n=V.length, deg=v=>V.filter(y=>K(v,y)).length, Adeg=v=>A.filter(y=>K(v,y)).length;
 if(n<5||comp(V,K).length!==1)return false;
 const degs=V.map(deg); 
 if(degs.every(x=>x===2))return D.length===1&&n%2===1||D.length===2&&n%2===0&&K(...D);
 if(D.length===2&&A.length>=4&&A.length%2===0&&degs.filter(z=>z===1).length===2&&degs.every(z=>z===1||z===2)&&D.every(d=>deg(d)===1))return true;
 if(D.length===1&&deg(D[0])===1&&degs.filter(x=>x===1).length===1&&degs.filter(x=>x===3).length===1&&degs.every(z=>z>=1&&z<=3)&&!bi(V,K))return true;
 return false;
}
function core(n,K,isNo4){
 const V=bits((1<<n)-1,n), f=n,all=V.concat(f),coreComps=comp(V,K),color=bi(V,K);
 for(let m=0;m<1<<n;m++){
 const A=bits(m,n), am=new Set(A), {D,B,incident,QA,hub}=model(V,K,A);
 const H=(x,y)=>x===y?false:x===f?am.has(y):y===f?am.has(x):K(x,y), G=(x,y)=>x!==y&&!H(x,y);
 if(n<=5){
  const p2Pred=!!color&&(coreComps.every(C=>{const T=B.filter(a=>C.includes(a));return T.every(a=>color.get(a)===color.get(T[0]));})||
   (new Set(A.map(a=>color.get(a))).size===2&&A.every(a=>A.every(b=>color.get(a)===color.get(b)||K(a,b)))));
  let p2Actual=false;
  if(color) orient: for(let c=0;c<1<<coreComps.length;c++){
    const src=v=>(color.get(v)^((c>>coreComps.findIndex(C=>C.includes(v)))&1))===0;
    for(let b=0;b<1<<A.length;b++){
     const arc=(x,y)=>H(x,y)&&(x===f?!!(b>>A.indexOf(y)&1):y===f?!(b>>A.indexOf(x)&1):src(x));
     let ok=true;test:for(const x of all)for(const y of all)if(arc(x,y))for(const z of all)if(arc(y,z)&&!arc(x,z)){ok=false;break test;}
     if(ok){p2Actual=true;break orient;}
    }
  }
  stats.p2orientation++;if(p2Actual)stats.p2ext++;if(p2Pred!==p2Actual)throw Error("p2 "+JSON.stringify({n,m}));
 }
 if(!isNo4)continue;
 stats.extensions++;const atTrue=B.some(a=>B.some(b=>K(a,b)&&comp(A,G).some(C=>C.includes(a)&&C.includes(b))));
 const reach=(x,y,z)=>comp(all.filter(v=>!G(v,z)),G).some(C=>C.includes(x)&&C.includes(y));
 const atActual=A.some(a=>A.some(b=>a<b&&K(a,b)&&reach(f,a,b)&&reach(f,b,a)&&reach(a,b,f)));
 if(atTrue!==atActual)throw Error("AT");if(atActual)stats.atPaths++;
 const positive=QA||hub!==undefined;
 if(!positive&&!atActual){
   stats.negativeWithNoAT++;let found;
   for(let s=0;s<1<<n;s++){const U=bits(s,n),X=A.filter(x=>s>>x&1);
    if(shape(U,K,X)){found=[U,X];break;}}
   if(!found)throw Error("no pattern "+JSON.stringify({n,A,e:V.map(x=>V.filter(y=>K(x,y)))}));
   for(const v of found[0]){
    const d=model(found[0].filter(x=>x!==v),K,found[1].filter(x=>x!==v));
    if(!d.QA&&d.hub===undefined)throw Error("minimality");stats.minimality++;
   }
 }
 if(!positive)continue;stats.positives++;
 if(comp(all,G).length>1)continue; // discarded by the disconnected-case proof
 if(QA&&incident.some(([C,X])=>X.length===0&&bi(C,K)===null))continue; // boundary-free modules are handled by substitution
 let order;
 if(QA){
  const lo=[],hi=[];
  for(const [C,X] of incident){const co=bi(C,K),k=X.length?co.get(X[0]):1;C.forEach(x=>(co.get(x)===k?hi:lo).push(x));}
  order=[f,...D,...lo,...hi];
 } else order=[hub,f,...D,...A.filter(x=>x!==hub)];
 const cuts=[];
 for(let s=1;s<1<<(n+1);s++){
  const T=bits(s,n+1),C=comp(T,G);if(C.length<2||all.some(x=>!(s>>x&1)&&C.filter(P=>P.some(y=>G(x,y))).length<2))continue;
  let R=order.filter(x=>s>>x&1);
  if(!(s>>f&1)){
   const centers=T.filter(x=>T.every(y=>x===y||K(x,y))),d=centers.find(x=>D.includes(x)&&T.some(y=>y!==x&&D.includes(y)));
   if(d===undefined)throw Error("false closed star");R=[d,...R.filter(x=>x!==d)];
  }
  for(const P of C){const I=P.map(x=>R.indexOf(x));if(Math.max(...I)-Math.min(...I)!==I.length-1)throw Error("bad order "+JSON.stringify({n,m,s,R,P}));}
  for(const Q of cuts){const I=R.filter(x=>Q.includes(x)),J=Q.filter(x=>R.includes(x));if(I.join()!==J.join()&&I.join()!==J.reverse().join())throw Error("overlap");stats.overlaps++;}
  cuts.push(R);stats.cutOrders++;
 }
 }
 stats.cores++;
}
for(let n=2;n<=5;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let m=0;m<1<<E.length;m++){
  const mat=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([i,j],k)=>mat[i][j]=mat[j][i]=m>>k&1);
  const K=(x,y)=>!!mat[x][y];let ok3=true,ok4=true;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let c=0;for(let k=0;k<n;k++)if(K(i,k)&&K(j,k))c++;
   if(K(i,j)&&c)ok3=false;if(c>=2)ok4=false;
  }
  if(ok3)core(n,K,ok4);
 }
}
for(let n=6;n<=9;n++)for(let rep=0;rep<24;rep++){
 const mat=Array.from({length:n},()=>Array(n).fill(0)),K=(x,y)=>!!mat[x][y];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(next(8)<5){
  let bad=false;for(let a=0;a<n;a++)if(K(i,a)){if(K(j,a))bad=true;for(let b=0;b<n;b++)if(K(a,b)&&K(j,b))bad=true;}
  if(!bad)mat[i][j]=mat[j][i]=1;
 }
 core(n,K,true);
}
return stats;
}
const stats=run();
assert.deepEqual(stats,{"cores":534,"extensions":33408,"p2orientation":13136,"p2ext":11780,"positives":23676,"cutOrders":113341,"overlaps":277084,"atPaths":7905,"negativeWithNoAT":1827,"minimality":9597});
console.log(stats);
