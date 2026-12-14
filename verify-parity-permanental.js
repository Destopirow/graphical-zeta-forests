"use strict";
const assert=require("node:assert/strict");
// Independent exact regression on literal disconnector primes and residue equations.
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
function run(){
 const W=(t,d)=>{const E=[];for(let i=0;i<t;i++)E.push([0,2*i+1],[0,2*i+2],[2*i+1,2*i+2]);for(let j=0;j<d;j++)E.push([0,2*t+1+j]);return E;};
 const tri=[[0,1],[1,2],[0,2]], N=[
 ["triangle-tail",5,tri.concat([[0,3],[3,4]]),false],
 ["diamond-leaf",5,tri.concat([[0,3],[1,3],[3,4]]),false],
 ["K4-leaf",5,tri.concat([[0,3],[1,3],[2,3],[3,4]]),false],
 ["K222",6,Array.from({length:6},(_,i)=>Array.from({length:i},(_,j)=>[i,j])).flat().filter(([i,j])=>(i>>1)!==(j>>1)),true],
 ["K123",6,Array.from({length:6},(_,i)=>Array.from({length:i},(_,j)=>[i,j])).flat().filter(([i,j])=>[0,1,1,2,2,2][i]!==[0,1,1,2,2,2][j]),true],
 ];
 for(const [t,d] of [[0,3],[1,0],[1,1],[1,3],[2,0],[2,1],[3,0]])N.push(["windmill-"+t+"-"+d,2*t+d+1,W(t,d),t<=1||t===2&&d===0]);
 const out=[];
 for(const [k,n,E,want] of N)for(const p of (n<=5?[3,5]:[3])){
  const r=judge(n,E,p);if(r.pure!==want)throw Error(JSON.stringify({k,n,p,r,want}));out.push({k,p,...r});
 }
 return out;
}
const out=run();
assert.deepEqual(out,[{"k":"triangle-tail","p":3,"pure":false,"rows":65,"primes":9,"variables":381},{"k":"triangle-tail","p":5,"pure":false,"rows":265,"primes":9,"variables":3951},{"k":"diamond-leaf","p":3,"pure":false,"rows":85,"primes":10,"variables":381},{"k":"diamond-leaf","p":5,"pure":false,"rows":337,"primes":10,"variables":3951},{"k":"K4-leaf","p":3,"pure":false,"rows":57,"primes":10,"variables":381},{"k":"K4-leaf","p":5,"pure":false,"rows":201,"primes":10,"variables":3951},{"k":"K222","p":3,"pure":true,"rows":79,"primes":8,"variables":1751},{"k":"K123","p":3,"pure":true,"rows":115,"primes":7,"variables":1751},{"k":"windmill-0-3","p":3,"pure":true,"rows":27,"primes":2,"variables":85},{"k":"windmill-0-3","p":5,"pure":true,"rows":125,"primes":2,"variables":489},{"k":"windmill-1-0","p":3,"pure":true,"rows":7,"primes":5,"variables":19},{"k":"windmill-1-0","p":5,"pure":true,"rows":13,"primes":5,"variables":61},{"k":"windmill-1-1","p":3,"pure":true,"rows":27,"primes":5,"variables":85},{"k":"windmill-1-1","p":5,"pure":true,"rows":85,"primes":5,"variables":489},{"k":"windmill-1-3","p":3,"pure":true,"rows":383,"primes":5,"variables":1751},{"k":"windmill-2-0","p":3,"pure":true,"rows":83,"primes":7,"variables":381},{"k":"windmill-2-0","p":5,"pure":true,"rows":373,"primes":7,"variables":3951},{"k":"windmill-2-1","p":3,"pure":false,"rows":278,"primes":7,"variables":1751},{"k":"windmill-3-0","p":3,"pure":false,"rows":880,"primes":11,"variables":8135}]);
for(const entry of out)console.log(entry);
