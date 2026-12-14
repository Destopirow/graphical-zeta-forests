// Node 18+: node verify-diagonal-interval-completions.js
// Every first irreducible remainder term used for branching has unit coefficient
// over Z. Subtracting monic determinant multiples thus certifies the necessary
// branch for all fields, not just over the rationals.
// BigInt encodes monomials with two bits per exponent; column multidegrees in
// S-polynomial divisions are at most 2. Coefficients check exact safe integers.

function combos(m,r){const out=[];function go(i,A){if(A.length===r){out.push(A);return;}for(let j=i;j<=m-(r-A.length);j++)go(j+1,[...A,j]);}go(0,[]);return out;}
function *perms(r){const a=Array.from({length:r},(_,i)=>i);function *go(i){if(i===r){let sign=1;for(let j=0;j<r;j++)for(let k=j+1;k<r;k++)if(a[j]>a[k])sign=-sign;yield[a.slice(),sign];return;}for(let j=i;j<r;j++){[a[i],a[j]]=[a[j],a[i]];yield* go(i+1);[a[i],a[j]]=[a[j],a[i]];}}yield* go(0);}
function setup(r,m){
 const Fac=combos(m,r),index=new Map(Fac.map((a,i)=>[a.join(),i]));
 function idx(i,j){return BigInt(2*(r*m-1-(i*m+j)));}
 function v(i,j){return 1n<<idx(i,j);}
 const D=Fac.map(F=>[...perms(r)].map(([q,s])=>[q.reduce((u,j,i)=>u+v(i,F[j]),0n),s]));
 const LM=D.map(a=>a[0][0]), Vars=Fac.map(F=>F.reduce((s,i)=>s|(1<<i),0));
 function inc(A,k,v){const q=(A.get(k)||0)+v;if(q)A.set(k,q);else A.delete(k);}
 function S(i,j){
   const w=LM[i]|LM[j],R=new Map();
   for(const [x,c] of D[i])inc(R,x+w-LM[i],c);
   for(const [x,c] of D[j])inc(R,x+w-LM[j],-c);
   return R;
 }
 const pairs=[];
 for(let i=0;i<Fac.length;i++)for(let j=i+1;j<Fac.length;j++)
   if(LM[i]&LM[j])pairs.push({i,j,s:S(i,j),union:Vars[i]|Vars[j]});
 return {Fac,LM,D,pairs};
}

function certify(r,m,p=0){
 const L=setup(r,m),N=L.Fac.length,goal=(1<<m)-1,vars=L.LM.map((_,i)=>1n<<BigInt(i)),memo=new Map(),exc=new Set();
 function norm(c){return p?((c%p)+p)%p:c;}
 function leadRemainder(S,M){
  const a=new Map();for(const [z,c] of S){const t=norm(c);if(t)a.set(z,t);}
  while(a.size){let x=-1n,v=0;for(const [z,c] of a)if(z>x){x=z;v=c;}
   let i=-1;
   for(let j=0;j<N;j++)if((M&vars[j])&&(L.LM[j]&(x|(x>>1n)))===L.LM[j]){i=j;break;}
   if(i<0)return [x,v];
   const u=x-L.LM[i];
   for(const [z,t] of L.D[i]){
    const v2=norm((a.get(z+u)||0)-v*t);
    if(!Number.isSafeInteger(v2))throw Error("integer overflow");
    if(v2)a.set(z+u,v2);else a.delete(z+u);
   }
  }
  return [0n,0];
 }
 const pairs=L.pairs.map(o=>({...o,bits:vars[o.i]|vars[o.j]}));
 const stats={r,m,p,patterns:0,nonfull:0,maxBranch:0,states:0,nonunit:0};
 function go(M){
  if(memo.has(M))return memo.get(M);
  stats.states++;let branch=null,coef=0;
  for(const P of pairs)if((M&P.bits)===P.bits){
   const [x,c]=leadRemainder(P.s,M);if(!x)continue;
   const B=vars.filter((v,j)=>!(M&v)&&(L.LM[j]&(x|(x>>1n)))===L.LM[j]);
   if(!B.length)throw Error("full determinantal set should work");
   const cost=B.length+(Math.abs(c)===1?0:10000);
   if(!branch||cost<branch.cost){branch={cost,B};coef=c;}
   if(cost===1)break;
  }
  if(!branch){memo.set(M,[M]);return [M];}
  if(Math.abs(coef)!==1&&!p){
   stats.nonunit++;let a=Math.abs(coef);
   for(let q=2;q<=a;q++)if(a%q===0){exc.add(q);while(a%q===0)a/=q;}
  }
  stats.maxBranch=Math.max(stats.maxBranch,branch.B.length);
  let sol=[...new Set(branch.B.flatMap(v=>go(M|v)))];
  sol=sol.filter(x=>!sol.some(y=>x!==y&&(x&y)===y));memo.set(M,sol);return sol;
 }
 for(const P of pairs)if(P.union===goal){
  const ans=go(P.bits),F=L.Fac[P.i],G=L.Fac[P.j];
  const interval=L.Fac.reduce((s,a,i)=>s|((a[0]>=F[0]&&a.at(-1)<=F.at(-1))||(a[0]>=G[0]&&a.at(-1)<=G.at(-1))?vars[i]:0n),0n);
  if(ans.length!==1||ans[0]!==interval)throw Error("non-interval pair: "+JSON.stringify({F,G,got:ans.map(M=>L.Fac.filter((_,i)=>M&vars[i]))}));
  stats.patterns++;if(interval!==(1n<<BigInt(N))-1n)stats.nonfull++;
 }
 return {stats,exceptionPrimes:[...exc]};
}
const report=[];
for(const r of [3,4])for(let m=r+1;m<=2*r-1;m++){
 const D=certify(r,m);if(D.stats.nonunit!==0)throw Error('expected all branch coefficients to be units');report.push(D.stats);
}
console.log(JSON.stringify(report,null,2));
