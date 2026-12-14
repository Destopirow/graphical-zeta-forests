'use strict';
console.log(JSON.stringify((function(){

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

function candidates(k,M,t){
 const graphB=graph(k,M);
 ck(t%k===0,"base level");
 // Infer C_i,D_i vertices from their role in the fixed cycle; this is
 // separate from the general graph code and does not impose any constraints
 // on the maximum-tree calculation.
 let j=0, free=[];
 for(let m=0;m<(M||1);m++){
   const baseC=j;
   for(let i=0;i<k;i++){
    free.push([baseC+4*i+2,baseC+4*i+3, i*t/k, (k-1-(i+1)%k)*t/k, (k-1)*t/k]);
   }
   j+=8*k-4;
 }
 const b=graphB.a.map(a=>t-t*a/k);let count=0;
 const expected=t*(M?M*(k-1+1/k)+1:k-1+1/k);
 function go(i){if(i===free.length){ck(defect(graphB,b)===expected,"a claimed optimizer is not optimal");count++;return;}
  const [c,d,uc,ud,u]=free[i];for(let a=0;a<=uc;a++)for(let e=0;e<=ud&&a+e<=u;e++){b[c]=t-a;b[d]=t-e;go(i+1);}
 }go(0);
 const A=(k-1)*t/k, B=Array.from({length:k-1},(_,i)=>1+i*t/k).reduce((x,y)=>x*y,1);
 ck(count===(B*B*((A+1)*(A+2)/2))**(M||1),"count");
 return {k,M,t,count};
}
const rows=[];
for(const x of [[2,0,2],[2,0,4],[3,0,3],[3,0,6],[4,0,4],[4,0,8],[2,2,2],[2,2,4],[3,2,3]])rows.push(candidates(...x));
const g=graph(2),t=2,b=Array(g.n).fill(0);let mx=-Infinity,n=0,count=0;
function enumall(i){
 if(i===g.n){
  const z=defect(g,b);n++;if(z>mx){mx=z;count=0;}if(z===mx)count++;
  return;
 }
 for(let v=0;v<=t;v++){b[i]=v;enumall(i+1);}
}
enumall(0);ck(n===531441&&mx===3&&count===3,"exhaustive equality");
return {rows,exhaustive:{n,degree:mx,count}};

})(),null,2));
