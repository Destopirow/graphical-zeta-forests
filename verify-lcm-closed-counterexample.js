"use strict";
function run(){
const I=(r,c)=>4*(r-1)+c-1;
const m=(...v)=>v.sort((a,b)=>a-b).join(","),X=(r,c)=>new Map([[m(I(r,c)),1]]);
const one=new Map([["",1]]);
function ar(k){return k===""?[]:k.split(",").map(Number);}
function add(...xs){const r=new Map;for(const A of xs)for(const [k,v]of A){const q=(r.get(k)??0)+v;if(q)r.set(k,q);else r.delete(k);}return r;}
function mul(A,B){let R=new Map;for(const [i,x]of A)for(const [j,y]of B)R=add(R,new Map([[m(...ar(i),...ar(j)),x*y]]));return R;}
const neg=A=>new Map([...A].map(([k,y])=>[k,-y])),M=(...xs)=>xs.reduce(mul,one),sub=(a,b)=>add(a,neg(b));
function det(cs){
 let R=new Map;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(j!==i){const k=3-i-j, rev=(i>j)+(i>k)+(j>k);
 const term=M(X(1,cs[i]),X(2,cs[j]),X(3,cs[k]));R=add(R,rev%2?neg(term):term);}
 return R;
}
const A=det([1,2,3]),B=det([1,3,4]),C=neg(det([2,3,4]));
const [a,b,c,d,e,f]=[X(1,2),X(1,3),X(2,3),X(2,4),X(3,1),X(3,3)];
const pairs=[
 [sub(M(b,d,A),M(a,c,B)),[M(c,X(1,4),A),neg(M(b,X(2,2),B)),M(sub(M(c,X(1,1)),M(b,X(2,1))),C)],34],
 [sub(M(d,f,A),M(c,e,C)),[M(c,X(3,4),A),M(sub(M(c,X(3,2)),M(f,X(2,2))),B),neg(M(f,X(2,1),C))],31],
 [sub(M(a,f,B),M(b,e,C)),[M(sub(M(b,X(3,4)),M(f,X(1,4))),A),M(b,X(3,2),B),neg(M(f,X(1,1),C))],30]
];
const w=[0,9,8,1,1,5,9,8,0,4,5,1],weight=k=>ar(k).reduce((n,j)=>n+w[j],0);
function cmp(x,y,byW){
 if(byW&&weight(x)!==weight(y))return weight(x)-weight(y);
 const E=new Int16Array(12);for(const i of ar(x))E[i]++;for(const j of ar(y))E[j]--;
 return E.find(d=>d!==0)??0;
}
const lead=(A,byW)=>[...A].sort(([x],[y])=>cmp(y,x,byW))[0];
const lms=[A,B,C].map(P=>lead(P,true));if(lms.map(([k])=>k).join("|")!==[m(I(1,2),I(2,3),I(3,1)),m(I(1,3),I(2,4),I(3,1)),m(I(1,2),I(2,4),I(3,3))].join("|")||lms.some(([k,s])=>s!==1))throw Error("wrong LM");
for(const [S,r,L] of pairs){
 if(sub(S,add(...r)).size>0||r.some(Q=>[...Q].some(([k])=>weight(k)>=L)))throw Error("pair");
}
function quotient(u,v){
 const t=ar(u);for(const x of ar(v)){const i=t.indexOf(x);if(i<0)return undefined;t.splice(i,1);}
 return m(...t);
}
function lcm(u,v){const t=ar(u),s=ar(v),out=t.slice();for(const x of s){const i=t.indexOf(x);if(i<0)out.push(x);else t.splice(i,1);}return m(...out);}
function reduce(P,gens){
 let R=new Map;
 while(P.size){
  const [u,z]=lead(P,false),red=gens.find(G=>quotient(u,lead(G,false)[0])!==undefined);
  if(red){const [r,s]=lead(red,false);P=sub(P,mul(new Map([[quotient(u,r),z/s]]),red));}
  else{R.set(u,z);P.delete(u);}
 }
 return R;
}
const gens=[A,B,C],diag=[];
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const [u,s]=lead(gens[i],false),[v,t]=lead(gens[j],false),l=lcm(u,v);
 const S=sub(mul(new Map([[quotient(l,u),1/s]]),gens[i]),mul(new Map([[quotient(l,v),1/t]]),gens[j]));
 diag.push([...reduce(S,gens)]);
}
const target=[...mul(X(1,3),det([1,2,4]))].sort();if(JSON.stringify(diag[2].slice().sort())!==JSON.stringify(target))throw Error('diagonal remainder was not x13 times [124]');
return {weightedLeading:lms,weightedPairIdentities:pairs.length,diagonalRemainderSizes:diag.map(x=>x.length),diagonalRemainders:diag};
}
console.log(JSON.stringify(run(),null,2));
