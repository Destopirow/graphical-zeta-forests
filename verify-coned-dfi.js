"use strict";
const assert=require("node:assert/strict");
function run(){
 const z=[0,0,0,0],one=[1,0,0,0],e=[0,1,0,0],h=[0,0,1,0],c=[0,0,0,1];
 const eq=(a,b)=>a.every((x,i)=>x===b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[0]*b[2]+a[2]*b[0],a[0]*b[3]+a[3]*b[0]+a[1]*b[1]+a[2]*b[2]];
 const indices=n=>Array.from({length:n},(_,i)=>i);
 function det(C){
  function rec(k,L){
   if(k===C.length)return one;
   let s=z;
   for(const [j,u]of L.entries())if(!eq(C[k][u],z)){let q=mul(C[k][u],rec(k+1,L.filter(v=>v!==u)));
    if(j%2)q=q.map(x=>-x);
    s=add(s,q);
   }
   return s;
  }return rec(0,indices(C.length));
 }
 let instances=0,generated=0,products=0;
 for(let r=3;r<=9;r++)for(let n=4;n<=12;n++)for(let j=2;j<n-1;j++){
  instances++;
  const pad=T=>T.concat(Array(r-3).fill(z));
  const Z=[pad([e,h,c]),...indices(r-3).map(a=>indices(r).map(k=>k===a+3?one:z))];
  const V=indices(n).map(k=>pad(k===0?[one,z,e]:k===j?[z,one,h]:k<j?[one,z,z]:[z,one,z]));
  for(let i=0;i<n;i++){generated++;if(!eq(det([...Z,V[i],V[(i+1)%n]]),z))throw Error("edge determinant");}
  const D=det([...Z,V[0],V[j]]);if(!eq(D,[0,0,0,-1])&&!eq(D,c))throw Error("test d");
  let product=D;
  const keep=[0,1,...indices(r).slice(3)];
  for(let a=1;a<j;a++)for(let b=j+1;b<n;b++){const M=det([...Z.slice(1),V[a],V[b]].map(x=>keep.map(u=>x[u])));product=mul(product,M);products++;}
  if(!eq(product,c)&&!eq(product,[0,0,0,-1]))throw Error("witness");
 }
 function coeff(R,g,extra){
  const triple=[0,...g],k=triple.map(a=>R[a]),S=new Set(k);
  if(S.size!==3||[...extra].some(([v,row])=>R[v]!==row))return 0;
  let inversions=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(k[i]>k[j])inversions++;
  return inversions%2?-1:1;
 }
 const a=[2,3,1,1,2],b=[1,2,3,1,2],test=[];
 for(const g of [[1,2],[2,3],[3,4],[1,4]]){
  const [x,y]=[1,2,3,4].filter(z=>!g.includes(z));
  for(const sg of [[1,2],[2,1]]){const E=[[x,sg[0]],[y,sg[1]]];test.push([g,E,coeff(a,g,E),coeff(b,g,E)]);}
 }
 if(test.filter(t=>t[2]===1&&t[3]===1).length!==1||test.some(t=>t[2]!==t[3]))throw Error("coefficients");
 const vA=coeff(a,[1,3],[[2,1],[4,2]])-coeff(a,[1,3],[[2,2],[4,1]]),vB=coeff(b,[1,3],[[2,1],[4,2]])-coeff(b,[1,3],[[2,2],[4,1]]);
 if(vA!==1||vB!==0)throw Error("test coefficient");return {instances,generated,products,testRows:test.length};
}
const stats=run();
assert.deepEqual(stats,{"instances":315,"generated":2940,"products":3465,"testRows":8});
console.log(stats);
