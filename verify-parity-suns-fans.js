"use strict";
const assert=require("node:assert/strict");
function judge(n,edges,p){
const m=p-1,V=Array.from({length:n},(_,i)=>i),A=V.map(()=>V.map(()=>false));
for(const [i,j] of edges)A[i][j]=A[j][i]=true;
const verts=mask=>V.filter(i=>mask>>i&1);
function comps(U){
 const pool=new Set(U),out=[];
 while(pool.size){
  const root=pool.values().next().value,Q=[root],sign=new Map([[root,1]]);let bip=true;
  pool.delete(root);
  for(let i=0;i<Q.length;i++){const u=Q[i];for(const v of U)if(A[u][v]){
   if(!sign.has(v)){pool.delete(v);Q.push(v);sign.set(v,-sign.get(u));}
   else if(sign.get(v)===sign.get(u))bip=false;
  }}
  out.push({Q,sign,bip});
 }
 return out;
}
const sc=C=>C.reduce((s,c)=>s+(c.bip?2:1),0), OFF=[];
function go(k,a,z){if(k===n){if(!z)OFF.push(a.slice());return;}for(let t=-m;t<=m;t++)if(Math.abs(z+t)<=(n-k-1)*m){a.push(t);go(k+1,a,z+t);a.pop();}}
go(0,[],0);
const zero=OFF.findIndex(T=>T.every(z=>z===0));
const primeData=[];
for(let mask=0;mask<1<<n;mask++){
 const U=verts(mask),deleted=V.filter(x=>!(mask>>x&1)),C=comps(U),score=sc(C);
 if(deleted.some(x=>sc(comps(U.concat(x)))>=score))continue;
 const bip=C.filter(x=>x.bip),odd=C.filter(x=>!x.bip);
 for(let b=0;b<1<<odd.length;b++){
  if(deleted.some(x=>!bip.some(c=>c.Q.some(y=>A[x][y]))&&new Set(odd.flatMap((c,i)=>c.Q.some(y=>A[x][y])?[b>>i&1]:[])).size<2))continue;
  primeData.push([deleted,bip,odd,b]);
 }
}
const piv=new Map();let rows=0,contradiction=false;
function add(a,rhs){
 rows++;
 while(a.size){let j=Infinity;for(const k of a.keys())if(k<j)j=k;const scale=a.get(j);
  if(!piv.has(j)){
   let inv=1;while((inv*scale)%p!==1)inv++;
   for(const [k,c] of a)a.set(k,c*inv%p);
   piv.set(j,[a,rhs*inv%p]);return;
  }
  const [C,b]=piv.get(j);rhs=(rhs-scale*b+p*p)%p;
  for(const [k,c] of C){const z=((a.get(k)??0)-scale*c+p*p)%p;if(z)a.set(k,z);else a.delete(k);}
 }
 if(rhs)contradiction=true;
}
add(new Map([[zero,1]]),1);
for(const [deleted,bip,odd,b] of primeData){
 if(contradiction)break;
 const M=new Map();
 const binsExpected=p**bip.reduce((s,c)=>s+c.Q.length-1,0);
 for(const [i,T] of OFF.entries()){
  if(deleted.some(x=>T[x]!==0))continue;
  if(odd.some((c,j)=>c.Q.some(a=>(b>>j&1)?T[a]>0:T[a]<0)))continue;
  const co=odd.flatMap(c=>c.Q.map(x=>T[x]));
  const tot=bip.map(c=>c.Q.reduce((s,a)=>s+T[a],0)), key=co.join(",")+"|"+tot.join(",");
  if(!M.has(key))M.set(key,{bins:new Map(),forced:co.some(x=>x!==0)||tot.some(x=>x< -m)});
  const B=M.get(key).bins, res=bip.flatMap(c=>c.Q.slice(1).map(a=>(p+T[a])%p)).join(",");
  if(!B.has(res))B.set(res,new Map());
  let twist=1;for(const c of bip)for(const x of c.Q)if(c.sign.get(x)===-1&&T[x]%2)twist=p-twist;
  B.get(res).set(i,twist);
 }
 for(const {bins,forced} of M.values()){
  const cases=[...bins.values()];
  if(forced||cases.length!==binsExpected){for(const q of cases)add(q,0);}
  else{
   const anchor=cases[0];
   for(let i=1;i<cases.length;i++){const q=cases[i];for(const [k,c] of anchor)q.set(k,p-c);add(q,0);}
  }
  if(contradiction)break;
 }
}
return {pure:!contradiction,rows,primes:primeData.length,variables:OFF.length};
}
function runSuns(){
 const all=n=>Array.from({length:n},(_,i)=>i),sun=[[0,1],[0,2],[1,2],[3,1],[3,2],[4,0],[4,2],[5,0],[5,1]],pathSun=sun.filter(e=>e.join("")!=="12");
 const adj=(E,i,j)=>E.some(([a,b])=>a===i&&b===j||a===j&&b===i);
 function odd(U,E){
  const marks={};for(const x of U)if(!(x in marks)){marks[x]=0;const Q=[x];for(let k=0;k<Q.length;k++)for(const v of U)if(adj(E,Q[k],v)){
   if(!(v in marks)){marks[v]=1-marks[Q[k]];Q.push(v);}else if(marks[v]===marks[Q[k]])return true;
  }}return false;
 }
 function inducedWithout(n,E,z){const V=all(n).filter(x=>x!==z);return E.filter(e=>!e.includes(z)).map(e=>e.map(x=>V.indexOf(x)));}
 function isoKey(n,E){function perm(A,P=[]){return A.length?A.flatMap((a,i)=>perm(A.filter((x,j)=>i!==j),P.concat(a))):[P];}
  let best="";for(const P of perm(all(n))) {let s="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s+=adj(E,P[i],P[j])?"1":"0";if(!best||s<best)best=s;}return best;
 }
 const fan=m=>[...all(m).map(j=>[j,m]),...all(m-1).map(j=>[j,j+1])];
 const types=new Map([["fan4",fan(4)],["bull",[[0,1],[1,2],[2,0],[0,3],[1,4]]],["house",[[0,1],[1,2],[2,3],[3,0],[0,4],[1,4]]],["windmill20",[[0,1],[0,2],[1,2],[0,3],[0,4],[3,4]]],["P5",[[0,1],[1,2],[2,3],[3,4]]]].map(([k,E])=>[isoKey(5,E),k]));
 const allResults=[],mins=[];
 for(const [name,E]of [["sun",sun],["path-sun",pathSun]]){
   for(const x of all(6))if(odd(all(6).filter(y=>x!==y&&!adj(E,x,y)),E))throw Error("non-dominating odd cycle "+name);
   for(const p of [3,5]){const r=judge(6,E,p);if(r.pure)throw Error("sun incorrectly pure");allResults.push({name,p,pure:r.pure,primes:r.primes});}
   const typesHere=[];
   for(const z of all(6)){
    const E0=inducedWithout(6,E,z),kind=types.get(isoKey(5,E0));if(!kind)throw Error("unexpected deletion");typesHere.push(kind);
    for(const p of [3,5]){const r=judge(5,E0,p);if(!r.pure)throw Error("deletion not pure");allResults.push({name:name+" minus "+z,p,pure:r.pure,primes:r.primes});}
   }
   mins.push({name,typesHere});
 }
 for(let m=1;m<=7;m++){
  const E=fan(m);
  for(const p of (m<=5?[3,5]:[3])){const r=judge(m+1,E,p);if(r.pure!==(m<=6))throw Error("fan");allResults.push({name:"fan"+m,p,pure:r.pure,primes:r.primes});}
 }
 return {tests:allResults.length,mins,allResults};
}
const result=runSuns();
assert.equal(result.tests,40);
console.log(JSON.stringify(result,null,2));
