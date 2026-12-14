"use strict";
const assert = require("node:assert/strict");
function run(){
 let seed=20261214;const rand=n=>{seed=Math.imul(1664525,seed)+1013904223>>>0;return (seed>>>10)%n;};
 const inds=n=>Array.from({length:n},(_,i)=>i);
 function d(X){
  X=X.map(a=>a.slice());const n=X.length;if(!n)return 1n;
  let prev=1n,sign=1n;
  for(let i=0;i<n-1;i++){
   let j=i;while(j<n&&X[j][i]===0n)j++;if(j===n)return 0n;
   if(j!==i){[X[i],X[j]]=[X[j],X[i]];sign=-sign;}
   const p=X[i][i];for(let a=i+1;a<n;a++)for(let b=i+1;b<n;b++)X[a][b]=(X[a][b]*p-X[a][i]*X[i][b])/prev;
   for(let a=i+1;a<n;a++)X[a][i]=0n;prev=p;
  }
  return sign*X[n-1][n-1];
 }
 function minors(r,C){
   const grouped=new Map();
   for(const a of inds(r))for(const [i,c]of C.entries()){const q=i-a,L=grouped.get(q)??[[],[]];L[0].push(a);L[1].push(c);grouped.set(q,L);}
   return [...grouped.values()];
 }
 let checks=0,zero=0,edge=0,thin=0;
 for(let r=2;r<=9;r++)for(let n=1;n<=11;n++)for(let t=0;t<12;t++){
   const cols=inds(n),X=inds(r).map(()=>cols.map(()=>BigInt(rand(31)-15)));
   if(t===0&&n>1)for(let a=0;a<r;a++)X[a][0]=t%2===0?0n:X[a][1];
   const orig=minors(r,cols);
   for(const c of cols){
    const big=orig.filter(x=>x[1].includes(c)).sort((u,v)=>u[0][u[1].indexOf(c)]-v[0][v[1].indexOf(c)]);
    if(big.length!==r)throw Error("number affected");
    const old=new Set(orig.filter(x=>!x[1].includes(c)).map(z=>JSON.stringify(z)));
    const freshly=minors(r,cols.filter(j=>j!==c)).filter(z=>!old.has(JSON.stringify(z)));
    const E=big.map(([R,C])=>inds(r).map(a=>d(R.map(u=>C.map(v=>v===c?BigInt(u===a):X[u][v])))));
    const lhs=d(E),rhs=freshly.reduce((z,[R,C])=>z*d(R.map(u=>C.map(v=>X[u][v]))),1n);
    if(lhs!==rhs)throw Error("cofactor "+[r,n,t,c,lhs,rhs]);
    checks++;if(lhs===0n)zero++;if(c===0||c===n-1)edge++;if(n<r)thin++;
   }
 }
 return {checks,zero,edge,thin};
}
const stats=run();
assert.deepEqual(stats,{"checks":6336,"zero":402,"edge":2016,"thin":1440});
console.log(stats);

function modSplittingTest(){
 let seed=1729851;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%n;};
 const ix=n=>Array.from({length:n},(_,i)=>i);
 const perms=n=>{const out=[];function go(P,l){if(!l.length){out.push(P);return;}for(const i of l)go(P.concat(i),l.filter(x=>x!==i));}go([],ix(n));return out;};
 let cases=0,zero=0,live=0;
 for(const r of [2,3,4,5])for(const p of [2,3,5,7]){
  const ps=perms(r), powers=ix(r).map(j=>p**j),len=p**r;
  for(let t=0;t<32;t++){
   const E=ix(r).map(()=>ix(r).map(()=>rand(p)));if(t===0)E[0]=E[1].slice();
   let det=0;for(const P of ps){let q=1,count=0;for(let j=0;j<r;j++){q=q*E[j][P[j]]%p;for(let k=0;k<j;k++)if(P[k]>P[j])count++;}det+=(count&1)?-q:q;}
   det=(det%p+p)%p;let D=1;for(let q=1;q<p;q++)D=D*det%p;
   let state=new Int16Array(len);state[0]=1;
   for(const row of E)for(let q=1;q<p;q++){
    const N=new Int16Array(len);
    for(let s=0;s<len;s++)if(state[s])for(let j=0;j<r;j++)if(Math.floor(s/powers[j])%p<p-1)N[s+powers[j]]=(N[s+powers[j]]+state[s]*row[j])%p;
    state=N;
   }
   if(state[len-1]!==D)throw Error("top coefficient");
   cases++;if(D)live++;else zero++;
  }
 }
 return {cases,zero,live};
}
const modular=modSplittingTest();
assert.deepEqual(modular,{"cases":512,"zero":207,"live":305});
console.log(modular);
