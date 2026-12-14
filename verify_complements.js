// node verify_complements.js. Literal F_2 commutator rank at level one.
const empty=n=>({n,e:[]}),cl=n=>({n,e:Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat()});
const dis=(a,b)=>({n:a.n+b.n,e:[...a.e,...b.e.map(([x,y])=>[x+a.n,y+a.n])]});
const join=(a,b)=>{const r=dis(a,b);for(let i=0;i<a.n;i++)for(let j=0;j<b.n;j++)r.e.push([i,a.n+j]);return r;};
const comp=g=>{const e=new Set(g.e.map(x=>x.join()));return {n:g.n,e:cl(g.n).e.filter(x=>!e.has(x.join()))};};
const A=join(empty(3),dis(cl(2),cl(3))),B=join(dis(cl(2),cl(2)),dis(empty(2),cl(2)));
function rank2(rows){
 const basis=[];
 for(let r of rows){for(const b of basis)r=Math.min(r,r^b);if(r){basis.push(r);basis.sort((a,b)=>b-a);}}
 return basis.length;
}
function first(g){
 let S=0;
 for(let x=0;x<1<<g.n;x++){
  const rows=g.e.map(([u,v])=>((x>>u&1)<<v)^((x>>v&1)<<u));
  S+=2**(g.n-rank2(rows));
 }
 return S/4;
}
const a=first(comp(A)),b=first(comp(B));
if(A.e.length!==19||B.e.length!==19||a!==781||b!==754)throw Error('complement check');
console.log(JSON.stringify({vertices:8,edges:19,A_complement_over64:a,B_complement_over64:b}));
