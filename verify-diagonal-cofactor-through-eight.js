"use strict";
// Node 18+; no dependencies. Pair enumeration is finite for 3 <= r <= 8.
function combos(n,r){
 const out=[];function go(i,a){if(a.length===r){out.push(a);return;}for(let j=i;j<=n-(r-a.length);j++)go(j+1,[...a,j]);}go(0,[]);return out;
}
function verify(r,m,budget=20_000_000){
 if(m>=31)throw Error("column masks require m<31");
 const F=combos(m,r),N=F.length,ALL=(1<<m)-1,V=F.map(f=>f.reduce((s,c)=>s|(1<<c),0)),
  L=F.map(f=>f.reduce((s,c,i)=>s|(1n<<BigInt(m*i+c)),0n)),W=F.map((_,i)=>1n<<BigInt(i)),index=new Map(W.map((w,i)=>[w,i]));
 const S=Array(1<<m);
 for(let i=0;i<N;i++)S[V[i]]=W[i];
 function skeleton(U){
  if(S[U]!==undefined)return S[U];
  let d=0;for(let w=U;w;w&=w-1)d++;
  let v=0n;if(d>r)for(let w=U;w;w&=w-1)v|=skeleton(U^(w&-w));
  return S[U]=v;
 }
 function cl(i,j,U){
  const A=F[i],B=F[j];
  function a(H){return U&((1<<(H.at(-1)+1))-(1<<H[0]));}
  return skeleton(a(A))|skeleton(a(B));
 }
 function divisors(i,j,p,d){
  const A=F[i],B=F[j],a=A[p+d],b=B[p+d],y=d>0?Math.min(a,b):Math.max(a,b),z=a+b-y;
  const cont=[];
  function go(k,last,v){
   if(k===r){cont.push(S[v]);return;}
   if(k===p){if(y>last)go(k+1,y,v|1<<y);return;}
   if(k===p+d){if(z>last)go(k+1,z,v|1<<z);return;}
   const a=A[k],b=B[k];if(a>last)go(k+1,a,v|1<<a);if(b!==a&&b>last)go(k+1,b,v|1<<b);
  }
  go(0,-1,0);if(!cont.length)throw Error("expected one candidate");return cont;
 }
 let closeOps=0,states=0,branches=0,pairs=0,nonfull=0,maxbranch=0;
 function eachBit(M,f){for(let b=M;b;b&=b-1n)f(b&-b);}
 function close(M,T,i0,j0){
  function grows(j){for(const i of [i0,j0]){const U=V[i]|V[j];
   if(U!==ALL&&(L[i]&L[j])&&(U&~V[i]&((1<<(F[i].at(-1)+1))-(1<<F[i][0]))))return true;}return false;}
  if((M&T)===T)return M;
  let arr=[];eachBit(M,b=>arr.push(index.get(b)));
  if(arr.some(grows))return M|T;
  for(let a=0;a<arr.length;a++)for(let b=0;b<a;b++){
   if(++closeOps>budget)throw Error(JSON.stringify({r,m,pairs,closeOps,states,branches}));
   const i=arr[a],j=arr[b],U=V[i]|V[j];
   if(U===ALL||!(L[i]&L[j]))continue;
   const Q=cl(i,j,U)&~M;
   if(Q){M|=Q;if((M&T)===T)return M;eachBit(Q,w=>arr.push(index.get(w)));if(arr.some(grows))return M|T;}
  }
  return M;
 }
 function best(i,j,M,B){
  const A=F[i],C=F[j];
  for(let p=0;p<r;p++)if(A[p]===C[p])for(const d of [-1,1])if(p+d>=0&&p+d<r&&A[p+d]!==C[p+d]){
   const q=divisors(i,j,p,d);
   if((!B||q.length<B.length)&&q.every(w=>!(M&w)))B=q;
  }
  return B;
 }
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if((V[i]|V[j])===ALL&&(L[i]&L[j])){
  pairs++;const T=cl(i,j,ALL);if(T!==skeleton(ALL))nonfull++;
  const seen=new Set();
  function force(M){
   M=close(M,T,i,j);if((M&T)===T||seen.has(M))return;
   states++;seen.add(M);
   let B=best(i,j,M,null);
   if(!B){
    let a=[];eachBit(M,w=>a.push(index.get(w)));
    for(let k=0;k<a.length;k++)for(let l=0;l<k;l++)if((V[a[k]]|V[a[l]])===ALL&&(L[a[k]]&L[a[l]]))B=best(a[k],a[l],M,B);
   }
   if(!B)throw Error("unresolved "+JSON.stringify({r,m,F:F[i],G:F[j],M:F.filter((_,k)=>M&W[k])}));
   maxbranch=Math.max(maxbranch,B.length);branches+=B.length;
   for(const w of B)force(M|w);
  }
  force(W[i]|W[j]);
 }
 return {r,m,pairs,nonfull,states,branches,maxbranch,closeOps};
}
for(let r=3;r<=8;r++)for(let m=r+1;m<=2*r-1;m++)console.log(JSON.stringify(verify(r,m)));
