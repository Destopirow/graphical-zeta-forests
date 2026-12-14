// node verify_graphical_zeta.js, no dependencies.
// Literal finite commutator images versus rooted-(pseudo)forest predictions.
function eq(a,b){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));}
function vectors(n,k,cb){
 const a=Array(n).fill(0);
 for(;;){
  cb(a);
  let i=0;
  while(i<n&&a[i]+1==k)a[i++]=0;
  if(i==n)return; a[i]++;
 }
}
function Rmod(p,k){
 let N=p**k;
 return {q:p,N,k,e:p==2?1:0,add:(a,b)=>(a+b)%N,sub:(a,b)=>(a-b+N)%N,mul:(a,b)=>(a*b)%N};
}
function Rbinary(k){
 let N=1<<k;
 return {q:2,N,k,e:Infinity,add:(a,b)=>a^b,sub:(a,b)=>a^b,mul(a,b){
  let c=0;for(;b;b>>=1,a<<=1)if(b&1)c^=a;return c&(N-1);
 }};
}
// Z_2[pi]/(pi^3), pi^2=2: coordinates a+b*pi encode as a+4*b.
function Rramified3(){
 function op(x,y,m){
  let a=x&3,b=x>>2,c=y&3,d=y>>2;
  if(m==1)return ((a+c)&3)+4*((b+d)&1);
  if(m==-1)return ((a-c)&3)+4*((b-d)&1);
  return ((a*c+2*b*d)&3)+4*((a*d+b*c)&1);
 }
 return {q:2,N:8,k:3,e:2,add:(a,b)=>op(a,b,1),sub:(a,b)=>op(a,b,-1),mul:(a,b)=>op(a,b,0)};
}
// Check the actual unweighted cycle minors before reducing them modulo 2.
function det(A){
 if(!A.length)return 1n;
 return A[0].reduce((z,a,j)=>!a?z:z+(j%2?-a:a)*
   det(A.slice(1).map(row=>row.filter((_,i)=>i!==j))),0n);
}
for(let l=3;l<=9;l++){
 const A=Array.from({length:l},(_,i)=>Array.from({length:l},(_,j)=>i===j||(i+1)%l===j?1n:0n));
 const d=det(A);
 eq(Number(d),l%2?2:0);
 eq(Number(d%2n),0);
}
eq(Number(det([[1n]])%2n),1);
function pseudoprofiles(n,E,plus,e){
 const adj=Array.from({length:n},()=>[-1]);
 for(let [u,v] of E){adj[u].push(v);if(u!=v)adj[v].push(u);}
 const P=Array(n).fill(-1),profiles=new Map();
 function rec(i){
  if(i<n){for(let v of adj[i]){P[i]=v;rec(i+1);}return;}
  let c=0;
  for(let j=0;j<n;j++){
   let u=P[j],l=1;
   while(u>=0&&u!=j&&u>j&&l<=n){u=P[u];++l;}
   if(u==j){if(!plus||l%2==0)return;if(l>1)c++;}
  }
  if(c&&e==Infinity)return;
  let p=Array(n).fill(0);
  for(let a of P)if(a>=0)++p[a];
  let k=[...p,c].join(",");
  if(!profiles.has(k))profiles.set(k,{p,c});
 }
 rec(0);
 return [...profiles.values()];
}
function predicted(n,E,R,plus){
 const P=pseudoprofiles(n,E,plus,R.e),ans={};
 vectors(n,R.k+1,b=>{
  let r=0;
  for(let F of P)r=Math.max(r,b.reduce((s,v,i)=>s+v*F.p[i],0)-(F.c?R.e*F.c:0));
  let w=b.reduce((s,v)=>s*(v?(R.q-1)*R.q**(v-1):1),1);
  ans[r]=(ans[r]??0)+w;
 });
 return ans;
}
function brute(n,E,R,plus){
 const ans={};let pairs=0;
 vectors(n,R.N,x=>{
  const seen=new Set;
  vectors(n,R.N,y=>{
   let key=0, base=1;
   for(let[u,v] of E){
    let z=(u==v)?R.mul(x[u],y[u]):(plus?R.add:R.sub)(R.mul(x[u],y[v]),R.mul(x[v],y[u]));
    key+=base*z;base*=R.N;
   }
   seen.add(key);++pairs;
  });
  let r=0,c=seen.size;while(c>1&&c%R.q==0){c/=R.q;++r;}if(c!=1)throw Error("image cardinality");
  ans[r]=(ans[r]??0)+1;
 });
 return {ans,pairs};
}
const cases=[
 [1,[],Rmod(2,1),false], [1,[[0,0]],Rmod(3,2),true], [1,[[0,0]],Rbinary(3),true],
 [3,[[0,1],[1,2],[2,0]],Rmod(3,2),true],
 [3,[[0,1],[1,2],[2,0]],Rmod(2,3),true],
 [3,[[0,1],[1,2],[2,0]],Rbinary(3),true],
 [3,[[0,1],[1,2],[2,0]],Rramified3(),true],
 [3,[[0,1],[1,2],[2,0]],Rmod(2,3),false],
 [3,[[0,1],[1,2],[2,0]],Rmod(3,2),false],
 [3,[[0,0],[0,1],[1,2],[2,0]],Rmod(2,3),true],
 [4,[[0,1],[1,2],[2,3],[3,0]],Rmod(2,2),true],
 [4,[[0,1],[1,2],[2,3],[3,0],[0,2]],Rmod(2,2),true],
 [4,[[0,1],[1,2],[2,3],[3,0],[0,2]],Rbinary(2),false],
 [4,[[0,1],[0,2],[1,2],[1,3],[2,3]],Rmod(3,1),true],
 [5,[[0,1],[0,2],[0,3],[3,4]],Rmod(2,2),false]
];
let pairs=0;
for(let [n,E,R,plus] of cases){
 const p=predicted(n,E,R,plus),b=brute(n,E,R,plus);
 eq(p,b.ans);pairs+=b.pairs;
}
function hand(n,E,B,F,ranks,target){
 let A=E.map(([u,v])=>[u,v,B[u]+B[v]]);
 for(let u=0;u<n;++u)A.push([u,n,B[u]]);
 let rr=[];
 for(let t=1;t<=Math.max(...A.map(e=>e[2]));++t){
  let P=Array.from({length:n+1},(_,i)=>i);
  function r(i){while(P[i]!=i)i=P[i];return i;}
  let k=0;
  for(let[u,v,w]of A)if(w>=t&&r(u)!=r(v)){P[r(u)]=r(v);k++;}
  rr.push(k);
 }
 eq(rr,ranks);
 eq(2*B.reduce((a,b)=>a+b,0)-rr.reduce((a,b)=>a+b,0),target);
 let p=Array(n).fill(0);
 for(let f of F){
  if(f.length!=n)throw Error("wrong forest length");
  for(let v=0;v<n;++v){
   let u=f[v];if(u==-1)continue;
   if(!E.some(([a,b])=>a==u&&b==v||a==v&&b==u))throw Error("parent nonedge");
   p[u]++;
   let t=u,h=0;while(t!=-1&&h<=n){t=f[t];h++;}if(h>n)throw Error("directed cycle");
  }
 }
 eq(p.reduce((a,v)=>a+Math.max(F.length-v,0),0),target);
 return {dNumerator:target,dDenominator:F.length};
}
const E=[[0,1],[1,2],[1,3],[0,4],[1,4],[2,4],[2,5],[0,6]];
const seven=hand(7,E,[1,1,1,2,1,2,2],
 [[1,3,4,-1,0,2,0],[6,3,4,-1,1,2,-1]], [7,7,3],3);
const eleven=hand(11,[[0,1],[2,3],[3,5],[4,5],[1,6],[3,6],[5,6],[2,7],[3,7],[1,8],[5,8],[2,9],[3,9],[5,9],[8,9],[3,10],[8,10]],
 [3,1,3,1,3,1,2,3,2,2,3],
 [[-1,0,9,7,-1,4,1,2,10,5,3],[-1,0,9,6,5,6,1,2,10,8,3],[-1,0,9,6,5,8,1,2,10,8,3]],
 [11,11,11,7,3,1],4);
console.log(JSON.stringify({symmetricAndAlternatingCases:cases.length,pairs,seven,eleven}));
