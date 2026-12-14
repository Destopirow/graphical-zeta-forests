"use strict";
const assert=require("node:assert/strict");
function check(r,m){
 const V=[],P=[];
 function choose(i,q){if(q.length===r){V.push(q);return;}for(let j=i;j<m;j++)choose(j+1,q.concat(j));}
 function perm(q,t){if(!t.length){let s=1;for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(q[i]>q[j])s=-s;P.push([q,s]);return;}for(const v of t)perm(q.concat(v),t.filter(z=>z!==v));}
 choose(0,[]);perm([],Array.from({length:r},(_,i)=>i));
 const K=q=>q.slice().sort((a,b)=>a-b) .map(i=>i.toString(36).padStart(2,'0')).join("");
 const D=V.map(v=>P.map(([q,s])=>[K(q.map((j,i)=>i*m+v[j])),s]));
 const L=D.map(x=>x[0][0]),B=V.map((v,i)=>1n<<BigInt(i));
 function Q(x,y){const z=x.match(/../g)??[];for(const v of (y.match(/../g)??[])){const i=z.indexOf(v);if(i<0)return;z.splice(i,1);}return z.join("");}
 function union(x,y){const z=x.match(/../g)??[],q=z.slice();for(const v of (y.match(/../g)??[])){const i=q.indexOf(v);if(i<0)z.push(v);else q.splice(i,1);}return z.sort().join("");}
 function add(A,i,s){const v=(A.get(i)??0)+s;if(v)A.set(i,v);else A.delete(i);}
 function plus(A,i,t,s){for(const [q,v]of D[i])add(A,[...(q.match(/../g)??[]),...(t.match(/../g)??[])].sort().join(""),s*v);}
 const pairs=[];
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
  const z=union(L[i],L[j]);if(z.length===4*r)continue;
  const R=new Map;plus(R,i,Q(z,L[i]),1);plus(R,j,Q(z,L[j]),-1);
  pairs.push({i,j,S:R,T:B[i]|B[j],union:new Set(V[i].concat(V[j])).size});
 }
 function first(S,M){
  const T=new Map(S);
  while(T.size){
   let z="~";for(const s of T.keys())if(s<z)z=s;
   let select=-1,t;
   for(let i=V.length-1;i>=0;i--)if((M&B[i])&&(t=Q(z,L[i]))!==undefined){select=i;break;}
   if(select<0)return [z,T.get(z)];
   plus(T,select,t,-T.get(z));
  }
 }
 let nonunit=0,visited=0,branches=0,patterns=0,nonfull=0,maxbranch=0;
 const memo=new Map();
 function go(M){
  if(memo.has(M))return memo.get(M);visited++;
  let opts;
  for(let k=pairs.length-1;k>=0;k--){
   const a=pairs[k];if((M&a.T)!==a.T)continue;
   const bad=first(a.S,M);if(!bad)continue;
   const [z,c]=bad, C=[];
   for(let i=0;i<V.length;i++)if(!(M&B[i])&&Q(z,L[i])!==undefined)C.push(i);
   if(!C.length)throw Error("missing full ideal divisor");
   const score=C.length+(Math.abs(c)===1?0:1000);
   if(!opts||score<opts.score)opts={score,C,c};
   if(score===1)break;
  }
  if(!opts){memo.set(M,[M]);return [M];}
  branches++;maxbranch=Math.max(maxbranch,opts.C.length);
  if(Math.abs(opts.c)!==1)nonunit++;
  const end=[...new Set(opts.C.flatMap(i=>go(M|B[i])))];
  const res=end.filter(x=>!end.some(y=>x!==y&&(x&y)===y));memo.set(M,res);return res;
 }
 for(const a of pairs){
  if(a.union!==m)continue;
  const [F,G]=[V[a.i],V[a.j]],C=V.reduce((s,v,i)=>s|((v[0]>=F[0]&&v.at(-1)<=F.at(-1)||v[0]>=G[0]&&v.at(-1)<=G.at(-1))?B[i]:0n),0n);
  const end=go(a.T);if(end.length!==1||end[0]!==C)throw Error("forced spans violated");
  patterns++;if(C!==(1n<<BigInt(V.length))-1n)nonfull++;
 }
 return {r,m,patterns,nonfull,visited,branches,nonunit,maxbranch};
}
function run(){return [[3,4],[3,5],[4,5],[4,6],[4,7]].map(([r,m])=>check(r,m));}
const result=Array.from({length:5},(_,i)=>check(i+2,i+3));
assert.deepEqual(result,[{"r":2,"m":3,"patterns":2,"nonfull":0,"visited":3,"branches":2,"nonunit":0,"maxbranch":1},{"r":3,"m":4,"patterns":5,"nonfull":0,"visited":10,"branches":9,"nonunit":0,"maxbranch":1},{"r":4,"m":5,"patterns":9,"nonfull":0,"visited":23,"branches":22,"nonunit":0,"maxbranch":1},{"r":5,"m":6,"patterns":14,"nonfull":0,"visited":44,"branches":43,"nonunit":0,"maxbranch":1},{"r":6,"m":7,"patterns":20,"nonfull":0,"visited":75,"branches":74,"nonunit":0,"maxbranch":1}]);
console.log(JSON.stringify(result,null,2));
