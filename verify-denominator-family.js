'use strict';
// Integer replay for denominator-k planar bipartite subcubic graphs.
function check(k,M,bridge){
 const vertices=[],E=[],dual=[],forest=Array.from({length:k},()=>[]);
 let b1=[];
 function addV(name,a,cut=false){let v=vertices.length;vertices.push({name,a});b1.push(cut?0:1);return v;}
 function e(a,b,w,pair,when){
   const j=E.length;E.push({a,b,w,pair});forest.forEach((f,i)=>{if(when(i))f.push(j)});
 }
 const forever=()=>true;
 for(let h=0;h<M;h++){
   let A=[],B=[],C=[],D=[],U=[];
   for(let i=0;i<k;i++){
      A.push(addV(h+"A"+i,i)); B.push(addV(h+"B"+i,k-1-i,i<k-1));
      C.push(addV(h+"C"+i,0)); D.push(addV(h+"D"+i,0));
   }
   U.push(...A,...B,...C,...D);dual.push(new Set(U));let cyc=new Set(U);
   for(let i=0;i<k;i++){
     e(A[i],B[i],k-1,0,j=>j!==i);
     e(B[i],C[i],k,i,forever);
     e(C[i],D[i],k,k-1,forever);
     const j=(i+1)%k;
     e(D[i],A[j],k,k-1-j,forever);
   }
   for(let i=0;i<k-1;i++){
     let P=addV(h+"P"+i,i+1),Q=addV(h+"Q"+i,k-i-1,true),
       X=addV(h+"X"+i,0),Y=addV(h+"Y"+i,0);
     e(B[i],P,1,0,j=>j===0);
     e(P,Q,k-1,0,j=>j!==0);
     e(Q,A[i+1],1,0,j=>j===0);
     e(P,X,k,k-i-1,forever);e(Q,Y,k,i+1,forever);
   }
 }
 if(bridge){
   let V=[];for(let v=0;v<=2*M;v++)V.push(addV("H"+v,(v%2)*k,!!(v%2)));
   for(let v=0;v<2*M;v++)e(V[v],V[v+1],k,0,forever);
   for(let i=0;i<M;i++)e(V[2*i+1],vertices.findIndex(v=>v.name===i+"C0"),0,0,()=>false);
 }
 const n=vertices.length,m=E.length,dg=Array(n).fill(0),ed=Array(n).fill(0),pairs=new Set();
 for(let j=0;j<m;j++){
   let {a,b,w,pair}=E[j];
   if(a===b)throw Error("loop");
   let ky=String(Math.min(a,b))+":"+String(Math.max(a,b));if(pairs.has(ky))throw Error("multiple");
   pairs.add(ky); dg[a]+=w;dg[b]+=w;ed[a]++;ed[b]++;
   let cover=vertices[a].a+vertices[b].a+pair+dual.filter(S=>S.has(a)&&S.has(b)).length;
   if(w<0||w>k||pair<0||cover<k)throw Error("primal or dual edge");
   if(forest.filter(f=>f.includes(j)).length!==w)throw Error("forest average");
 }
 if(dg.some(d=>d>2*k)||ed.some(d=>d>3))throw Error("degree");
 const ds=()=>{let P=Array.from({length:n+1},(_,i)=>i);let r=a=>P[a]===a?a:P[a]=r(P[a]);
  return (a,b)=>{a=r(a);b=r(b);if(a===b)return false;P[a]=b;return true;};};
 for(let F of forest){const join=ds();for(let j of F)if(!join(E[j].a,E[j].b))throw Error("cycle in forest");}
 let adj=Array.from({length:n},()=>[]);for(let {a,b}of E){adj[a].push(b);adj[b].push(a)}
 let bip=Array(n).fill(-1);bip[0]=0;let Q=[0];
 for(let i=0;i<Q.length;i++)for(let a of adj[Q[i]]){
   if(bip[a]<0){bip[a]=1-bip[Q[i]];Q.push(a);}
   if(bip[a]===bip[Q[i]])throw Error("not bipartite");
 }
 if(Q.length!==n)throw Error("not connected");
 const sum=x=>x.reduce((a,b)=>a+b,0);
 const p=sum(E.map(e=>e.w)),d=2*sum(vertices.map(v=>v.a))+
   sum(E.map(e=>e.pair))+sum(dual.map(U=>U.size-1));
 const D=M*(k*(k-1)+1)+(bridge?k:0);
 if(p!==d||p!==n*k-D)throw Error("LP mismatch");
 function defect(b){
  const A=[...E.map(e=>[e.a,e.b,b[e.a]+b[e.b]]),...b.map((w,v)=>[v,n,w])].sort((e,f)=>f[2]-e[2]);
  const join=ds();let w=0;for(const [x,y,z] of A)if(join(x,y))w+=z;
  return 2*sum(b)-w;
 }
 let cut=defect(b1),first=M*(k-1)+(bridge?1:0),atK=defect(vertices.map(v=>k-v.a));
 if(cut!==first||atK!==D)throw Error("weighted tree/defect mismatch");
 return {k,M,bridge,n,m,primal:p+"/"+k,d1:cut,dk:atK,local:(m*k+D)+"/"+k,
         ...(bridge?{global:(k*(m+first)+Math.max(k,M+1))+"/"+k}:{})};
}
console.log(JSON.stringify([
 check(2,1,false),check(3,1,false),
 check(2,2,true),check(3,3,true),check(3,4,true),
 check(7,1,false),check(7,7,true)
]));
