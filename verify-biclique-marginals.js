"use strict";
const assert=require("node:assert/strict");
const V=n=>Array.from({length:n},(_,i)=>i);
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
function solve(n,E,keep=false){
 const N=V(n).map(()=>0),all=(1<<n)-1;
 for(const [x,y] of E){assert(x!==y&&!(N[x]&(1<<y)));N[x]|=1<<y;N[y]|=1<<x;}
 for(const [x,y] of E)assert(!(N[x]&N[y]),"input H must be triangle-free");
 const G=N.map((z,i)=>all&~(z|(1<<i)));
 function components(mask,A){
  const Cs=[];
  while(mask){
   let Q=mask&-mask,C=Q;mask^=Q;
   while(Q){const u=Q&-Q;Q^=u;const x=A[31-Math.clz32(u)]&mask;mask^=x;Q|=x;C|=x;}
   Cs.push(C);
  }
  return Cs;
 }
 const choices=[];
 for(let M=1;M<=all;M++){
  const CS=components(M,G);
  if(CS.length<2)continue;
  assert.equal(CS.length,2);
  let special=true,L=all^M;
  for(;L;L&=L-1){const x=G[31-Math.clz32(L&-L)];if(CS.some(C=>!(C&x)))special=false;}
  if(!special)continue;
  const A=V(n).filter(v=>CS[0]&(1<<v)),B=V(n).filter(v=>CS[1]&(1<<v));
  assert(A.every(x=>B.every(y=>N[x]&(1<<y))));
  choices.push({M,P:[A.concat(B),B.concat(A)]});
 }
 // Work with weights multiplied by two. The unused case has one order.
 if(!choices.length)return {n,contexts:0,globalOrders:1,doubledTotal:2,...(keep?{weights:[[K(V(n)),2]]}:{})};
 const K=s=>s.join(",");
 function add(M,k,u){const a=(M.get(k)||0)+u;if(a)M.set(k,a);else M.delete(k);}
 const same=(A,B)=>A.size===B.size&&[...A].every(([k,x])=>B.get(k)===x);
 function list(s){return s===""?[]:s.split(",").map(Number);}
 function restrict(M,T){
  const ans=new Map();
  for(const [k,c] of M)add(ans,K(list(k).filter(i=>T&(1<<i))),c);
  return ans;
 }
 function extend(M,S,T){
  const out=new Map(),tail=V(n).filter(i=>((T&~S)&(1<<i)));
  for(const [k,v] of M)add(out,K(list(k).concat(tail)),v);
  return out;
 }
 const marg=new Map();
 for(const {M,P} of choices){
  const mu=new Map();for(const p of P)add(mu,K(p),1);
  for(let T=M;;T=(T-1)&M){
   const got=restrict(mu,T);
   if(marg.has(T))assert(same(got,marg.get(T)),"marginal incompatibility");
   else marg.set(T,got);
   if(!T)break;
  }
 }
 const H=new Map();
 const order=[...marg.keys()].sort((a,b)=>pop(a)-pop(b)||a-b);
 for(const T of order){
  const h=new Map(marg.get(T));
  for(const [S,g] of H)if((S&T)===S)for(const [s,w] of extend(g,S,T))add(h,s,-w);
  H.set(T,h);
  for(let M=T;M;M&=M-1)assert.equal(restrict(h,T^(M&-M)).size,0);
 }
 const W=new Map();
 for(const [S,h] of H)for(const [s,w] of extend(h,S,all))add(W,s,w);
 for(const {M} of choices)assert(same(restrict(W,M),marg.get(M)),"extension failed");
 const total=[...W.values()].reduce((a,b)=>a+b,0);assert.equal(total,2);
 return {n,contexts:choices.length,subsets:H.size,globalOrders:W.size,doubledTotal:total,...(keep?{weights:[...W]}:{})};
}
const cyc=n=>V(n).map(i=>[i,(i+1)%n]);
const product=(a,b)=>a.flatMap(i=>b.map(j=>[i,j]));
const blow=cyc(5).flatMap(([i,j])=>product([2*i,2*i+1],[2*j,2*j+1]));
const grid=[];
for(let x=0;x<3;x++)for(let y=0;y<3;y++){const i=3*x+y;if(x<2)grid.push([i,i+3]);if(y<2)grid.push([i,i+1]);}
const cases=[
 ["triangle-free-no-edge",4,[]], ["C5",5,cyc(5)],["C4",4,cyc(4)],
 ["C4 with a pendant",5,cyc(4).concat([[1,4]])],
 ["C5 with a four-hole sharing an edge",7,cyc(5).concat([[1,5],[5,6],[6,2]])],
 ["C5 with duplicate vertices",10,blow], ["3 by 3 grid",9,grid],
 ["K3,4",7,product([0,1,2],[3,4,5,6])],
 ["C4 plus a disjoint edge",6,cyc(4).concat([[4,5]])],
];
console.log(JSON.stringify(cases.map(([name,n,E])=>({name,...solve(n,E)})),null,2));


function checkSubstitution(){
 const base=solve(5,cyc(5),true).weights;
 const A=solve(4,cyc(4),true).weights;
 const modules=[{n:3,H:[[0,1],[0,2],[1,2]],weights:[["0,1,2",2]]},
                {n:4,H:cyc(4),weights:A},
                ...Array.from({length:3},()=>({n:1,H:[],weights:[["0",2]]}))];
 let n=0;for(const m of modules){m.offset=n;n+=m.n;}
 const G=Array(n).fill(0);
 const add=(u,v)=>{G[u]|=1<<v;G[v]|=1<<u;};
 const compEdge=(list,u,v)=>!list.some(([x,y])=>(x===u&&y===v)||(y===u&&x===v));
 for(const m of modules)for(let u=0;u<m.n;u++)for(let v=u+1;v<m.n;v++)if(compEdge(m.H,u,v))add(m.offset+u,m.offset+v);
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(compEdge(cyc(5),i,j))
  for(let u=0;u<modules[i].n;u++)for(let v=0;v<modules[j].n;v++)add(modules[i].offset+u,modules[j].offset+v);
 const orders=[];
 function seqAt(B,j,P,w){
  if(j===B.length){orders.push([P,w]);return;}
  const m=modules[B[j]];
  for(const [k,t] of m.weights)seqAt(B,j+1,P.concat(k.split(",").map(x=>m.offset+ +x)),w*t);
 }
 for(const [k,w] of base)seqAt(k.split(",").map(Number),0,[],w);
 const all=(1<<n)-1;let properPartial=0;
 for(let T=0;T<=all;T++){
  const block=Array(n).fill(-1);let Q=T,nb=0;
  while(Q){let seed=Q&-Q;Q^=seed;let F=seed;
   while(F){const u=F&-F,i=31-Math.clz32(u);F^=u;block[i]=nb;const W=G[i]&Q;Q^=W;F|=W;}
   nb++;
  }
  if(modules.some(m=>{let x=pop(T&(((1<<m.n)-1)<<m.offset));return x>0&&x<m.n;}))properPartial++;
  const sums=new Map();
  for(const [P,w] of orders){const s=P.filter(x=>T&(1<<x)).join(",");sums.set(s,(sums.get(s)||0)+w);}
  let mass=0;
  for(const [s,w] of sums){
   if(!w)continue;mass+=w;
   let last=-1;const seen=new Set();
   for(const x of (s===""?[]:s.split(",").map(Number))){
    if(block[x]===last)continue;
    assert(!seen.has(block[x]),"non-contiguous component");
    last=block[x];seen.add(last);
   }
  }
  assert.equal(mass,2**(modules.length+1));
 }
 return {n,orders:orders.length,allSubsets:all+1,partialModules:properPartial};
}
console.log(JSON.stringify({substitution:checkSubstitution()},null,2));
