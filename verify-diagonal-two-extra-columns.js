"use strict";
const assert=require("node:assert/strict");
function check(r,n){
 const F=[],P=[];
 function comb(i,C){if(C.length===r){F.push(C);return;}for(let j=i;j<n;j++)comb(j+1,C.concat(j));}
 function perm(C,U){if(!U.length){let s=1;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(C[i]>C[j])s=-s;P.push([C,s]);return;}for(const u of U)perm(C.concat(u),U.filter(v=>v!==u));}
 const V=Array.from({length:n},(_,i)=>i);comb(0,[]);perm([],Array.from({length:r},(_,i)=>i));
 const D=F.map(C=>P.map(([P,s])=>[P.map((j,i)=>(n*i+C[j]).toString(36)).join(""),s]));
 const L=D.map(g=>g[0][0]),O=F.map(C=>V.filter(i=>!C.includes(i)));
 function q(x,y){const t=[...x];for(const v of y){const i=t.indexOf(v);if(i<0)return;t.splice(i,1);}return t.join("");}
 function lcm(x,y){const t=[...x],z=t.slice();for(const v of y){const i=t.indexOf(v);if(i<0)z.push(v);else t.splice(i,1);}return z.sort().join("");}
 function plus(R,g,f,c){for(const [u,v]of D[g]){const z=[...f,...u].sort().join(""),a=(R.get(z)??0)+c*v;if(a)R.set(z,a);else R.delete(z);}}
 const S=[];
 for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){
  const m=lcm(L[i],L[j]);if(m.length===2*r)continue;const s=new Map;plus(s,i,q(m,L[i]),1);plus(s,j,q(m,L[j]),-1);S.push([(1<<i)|(1<<j),s]);
 }
 function reduce(A,M){
  const R=new Map(A);
  while(R.size){let z="~";for(const i of R.keys())if(i<z)z=i;
   let sel=-1,t;
   for(let i=0;i<F.length;i++)if((M>>i&1)&&(t=q(z,L[i]))!==undefined){sel=i;break;}
   if(sel<0)return false;
   plus(R,sel,t,-R.get(z));
  }
  return true;
 }
 const all=(1<<F.length)-1, star=v=>O.reduce((a,p,i)=>a|(p.includes(v)?1<<i:0),0);
 const special=(v,j)=>1<<O.findIndex(p=>p.includes(v)&&p.includes(j));
 const named=new Set([...V.map(star),star(0)|special(n-2,n-1),star(n-1)|special(0,1),star(0)|star(n-1),all]);
 let tests=0,gb=0,coprime=0,hasOther=0;
 for(let M=0;M<=all;M++){
  const sj=S.filter(([x])=>(x&M)===x);
  if(!sj.length)coprime++;
  const want=named.has(M)||!sj.length;
  let got=true;
  for(const [,s]of sj){tests++;if(!reduce(s,M)){got=false;break;}}
  if(want!==got)throw Error(JSON.stringify({r,n,M,want,got}));
  if(got){gb++;if(sj.length)hasOther++;}
 }
 return {r,n,subsets:all+1,gb,coprime,hasOther,tests};
}
function run(){return [check(3,5),check(4,6)];}
const result=run();
assert.deepEqual(result,[{"r":3,"n":5,"subsets":1024,"gb":33,"coprime":24,"hasOther":9,"tests":1525},{"r":4,"n":6,"subsets":32768,"gb":45,"coprime":35,"hasOther":10,"tests":40603}]);
console.log(result);
