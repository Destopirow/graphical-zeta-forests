'use strict';
// Exact threshold-rank replay, with literal exhaustive weights for k=2.
function audit(){

function ck(a,msg){if(!a)throw Error(msg)}
function graph(k,m=0){
 let n=0,e=[],a=[],s=new Set(),blocks=[];
 const newV=x=>{a[n]=x;return n++};
 const edge=(u,v,x=null,z="")=>e.push({u,v,x,z});
 for(let h=0;h<(m||1);h++){
  const C=Array.from({length:k},(_,i)=>[newV(i),newV(k-i-1),newV(0),newV(0)]);
  for(let i=0;i<k;i++){
   const [A,B,F,D]=C[i], An=C[(i+1)%k][0];
   edge(A,B,k-1,"ring");edge(B,F,k,"ring");edge(F,D,k,"ring");edge(D,An,k,"ring");
   if(i<k-1){
    const p=newV(i+1),q=newV(k-i-1),l=newV(0),r=newV(0);
    edge(B,p,1);edge(p,q,k-1);edge(q,An,1);
    edge(p,l,k);edge(q,r,k);s.add(B);s.add(q);
   }
  }
  blocks.push(C[0][0]);
 }
 if(m){
  const path=Array.from({length:2*m+1},(_,i)=>newV(i%2?k:0));
  for(let i=0;i+1<path.length;i++)edge(path[i],path[i+1]);
  for(let j=0;j<m;j++){const p=path[2*j+1];edge(blocks[j],p);s.add(p);}
 }
 return {n,e,a,s};
}
function rank(n,el){const p=Array.from({length:n},(_,i)=>i),f=x=>{while(x!==p[x])x=p[x];return x};let r=0;for(const [u,v] of el){let a=f(u),b=f(v);if(a!==b){p[b]=a;r++;}}return r}
function defect(g,b){
 const w=g.e.map(({u,v})=>[u,v,b[u]+b[v]]);for(let u=0;u<g.n;u++)w.push([u,g.n,b[u]]);
 const max=Math.max(...b);let mw=0;
 for(let t=1;t<=2*max;t++)mw+=rank(g.n+1,w.filter(z=>z[2]>=t));
 return 2*b.reduce((x,y)=>x+y,0)-mw;
}
function connectedBipartite(g){
 let adj=Array.from({length:g.n},()=>[]);for(const {u,v} of g.e){adj[u].push(v);adj[v].push(u)}
 const c=Array(g.n).fill(null),l=[0];c[0]=0;
 for(let i=0;i<l.length;i++)for(const v of adj[l[i]]){if(c[v]===null){c[v]=1-c[l[i]];l.push(v)}else ck(c[v]!==c[l[i]],"not bipartite")}
 ck(l.length===g.n && adj.every(row=>row.length<=3),"graph properties");
}
let checked=0, rows=[];
for(let k=2;k<=18;k++){
 const g=graph(k);connectedBipartite(g);
 ck(g.n===8*k-4 && g.e.length===9*k-5,"base size");
 const deg=Array(g.n).fill(0);let p=0,dual=k*4-1+2*g.a.reduce((x,y)=>x+y,0);
 for(const {u,v,x,z} of g.e){deg[u]+=x;deg[v]+=x;p+=x;let zleft=k-g.a[u]-g.a[v]-(z==="ring"?1:0); ck(zleft>=0 && (x===k||zleft===0),"pair certificate");dual+=zleft;}
 ck(p===k*(7*k-3)-1 && p===dual && deg.every((v,i)=>v<=2*k&&(g.a[i]===0||v===2*k)),"PP");
 ck(defect(g,g.a.map(a=>k-a))===k*(k-1)+1,"base at k");ck(defect(g,g.a.map((a,i)=>+!g.s.has(i)))===k-1,"base at 1");
 for(let M=1;M<=8;M++){
  const h=graph(k,M);connectedBipartite(h);
  ck(h.n===M*g.n+2*M+1 && h.e.length===M*g.e.length+3*M,"joined size");
  ck(defect(h,h.a.map(a=>k-a))===M*(k*(k-1)+1)+k,"joined at k");
  ck(defect(h,h.a.map((a,i)=>+!h.s.has(i)))===M*(k-1)+1,"joined at 1");
  if(k<=4&&M===k) rows.push({k,n:h.n,m:h.e.length,d1:M*(k-1)+1,dk:M*(k*(k-1)+1)+k,alpha:(10*k*k-3*k+2)+"+1/"+k});
  checked++;
 }
}
for(let t=1;t<=2;t++){
 const g=graph(2),b=Array(g.n).fill(0);let d=0,count=0;
 function dfs(i){if(i===b.length){d=Math.max(d,defect(g,b));count++;return;}for(let j=0;j<=t;j++){b[i]=j;dfs(i+1);}}dfs(0);
 ck(d===t+Math.floor(t/2),"exhaustive k=2");rows.push({k:2,t,exhaustive:count,d});
}
return {checked,rows};
}
console.log(JSON.stringify(audit(),null,2));
