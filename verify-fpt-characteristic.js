'use strict';
const assert = require('node:assert/strict');
const key = (u,v) => [u,v].sort().join('/');
function graph(k) {
  const E=[];
  function put(u,v,kind,i) { E.push({u,v,kind,i,z:key(u,v)}); }
  for (let i=0;i<k;i++) {
    const j=(i+1)%k;
    put('A'+i,'B'+i,'small',i);
    put('B'+i,'C'+i,'fixed',i);
    put('C'+i,'D'+i,'fixed',i);
    put('D'+i,'A'+j,'fixed',i);
    if (i<k-1) {
      put('P'+i,'B'+i,'left',i);
      put('P'+i,'Q'+i,'middle',i);
      put('A'+j,'Q'+i,'right',i);
      put('L'+i,'P'+i,'leaf',i);
      put('Q'+i,'R'+i,'leaf',i);
    }
  }
  return E;
}
const isCore=e=>e.kind==='small'||e.kind==='fixed';
function chooseMod(n, r, p) {
  if(r<0||r>n) return 0;
  let b=1n;
  r=Math.min(r,n-r);
  for(let i=1;i<=r;i++) b=b*BigInt(n-i+1)/BigInt(i);
  return Number(b%BigInt(p));
}
function certificate(E, q, p) {
  const A=q-1,V=[...new Set(E.flatMap(e=>[e.u,e.v]))],inc=new Map(),out=new Map();
  for(const {u,v,pow} of E) {
    assert(pow>=0&&Number.isInteger(pow)&&pow<=A);
    inc.set(v,(inc.get(v)||0)+pow);
    out.set(u,(out.get(u)||0)+pow);
  }
  for(const v of V) {
    assert((inc.get(v)||0)<=A);
    assert((out.get(v)||0)<=A);
  }
  // Remove every source or sink. The remaining arcs must be exactly the coherent core cycle.
  const alive=new Set(V);
  for(;;) {
    const next=new Set([...alive].filter(v=>E.some(e=>e.pow&&e.v===v&&alive.has(e.u))&&E.some(e=>e.pow&&e.u===v&&alive.has(e.v))));
    if(next.size===alive.size) break;
    alive.clear(); for(const v of next) alive.add(v);
  }
  const core=E.filter(isCore);
  const remain=E.filter(e=>e.pow&&alive.has(e.u)&&alive.has(e.v));
  if(core.every(e=>e.pow)) {
    assert.deepEqual(remain.map(e=>e.z).sort(),core.map(e=>e.z).sort());
  } else assert.equal(remain.length,0);
  let coefficient=0, min=Math.min(...core.map(e=>e.pow));
  for(let s=0;s<=min;s++) {
    let w=1;
    for(const e of core) w=w*chooseMod(e.pow,s,p)%p;
    coefficient=(coefficient+w)%p;
  }
  return {coefficient,sum:E.reduce((s,e)=>s+e.pow,0)};
}
function equality(k,p,e,split) {
  const q=p**e,A=q-1;
  const h=split?A/k:q/p; assert.equal(h%1,0);
  const B=A-h;
  const E=graph(k).map(z=>({...z,pow:
    z.kind==='fixed'||z.kind==='leaf'?A:
    z.kind==='small'?B+(!split&&z.i===0?1:0):
    z.kind==='middle'?B:h-(!split&&z.kind==='left'&&z.i===0?1:0)
  }));
  const r=certificate(E,q,p);
  assert(r.coefficient);
  assert.equal(r.sum,Math.floor(A*((7*k-3)*k-1)/k));
}
for(const [k,p,maxE] of [[2,3,3],[3,7,2],[4,5,2],[5,11,1],[7,29,1]]) {
  for(let e=1;e<=maxE;e++) equality(k,p,e,true);
}
for(const [p,maxE] of [[2,8],[3,4],[5,3],[7,2]]) {
  for(let e=1;e<=maxE;e++) equality(p,p,e,false);
}
for(let e=1;e<=9;e++) {
  const q=2**e,A=q-1,h=q/2-1;
  let E=graph(3).map(z=>({...z,pow:A}));
  const small=new Set(['A1/B1','B0/P0','P0/Q0','A1/Q0','B1/P1','L1/P1']);
  for(const z of E) {
    if(z.z==='A0/B0')z.pow=h+1;
    else if(small.has(z.z))z.pow=h;
    else if(z.z==='A2/Q1')z.pow=0;
    if(['P1/Q1','L1/P1','Q1/R1'].includes(z.z)) [z.u,z.v]=[z.v,z.u];
  }
  const r=certificate(E,q,2);
  assert.equal(r.coefficient,1);
  assert.equal(r.sum,14*A+7*h+1);
}
// Verify the quantitative upper certificates in characteristic two.
{
  const E=graph(3), V=[...new Set(E.flatMap(e=>[e.u,e.v]))];
  const refl={};
  for(let i=0;i<3;i++) {
    refl['A'+i]='B'+(2-i);refl['B'+i]='A'+(2-i);
    refl['C'+i]='D'+((4-i)%3);refl['D'+i]='C'+((4-i)%3);
  }
  for(let i=0;i<2;i++) {
    refl['P'+i]='Q'+(1-i);refl['Q'+i]='P'+(1-i);
    refl['L'+i]='R'+(1-i);refl['R'+i]='L'+(1-i);
  }
  for(const e of E) assert(E.some(f=>f.z===key(refl[e.u],refl[e.v])));
  const T1=['A1','A2','P0','P1'],T2=['A2','B0','P1','Q0'];
  const Ts=[T1,T2,T1.map(v=>refl[v]),T2.map(v=>refl[v])];
  for(const T of Ts) {
    for(const v of T) assert.equal(E.filter(e=>e.u===v||e.v===v).length,3);
    assert.equal(E.filter(e=>T.includes(e.u)||T.includes(e.v)).length,12);
  }
  const a=Object.fromEntries(V.map(v=>[v,0]));
  Object.assign(a,{A1:1,A2:2,B0:2,B1:1,P0:1,P1:2,Q0:2,Q1:1});
  const pair={};
  let cost=11+2*Object.values(a).reduce((x,y)=>x+y,0);
  for(const e of E) {
    const d=a[e.u]+a[e.v]+Number(isCore(e));
    assert(d<=3);
    pair[e.z]=3-d;
    cost+=pair[e.z];
  }
  assert.equal(cost,53);
  for(const e of E.filter(isCore)) {
    if(pair[e.z]>=1) assert(2*cost-pair[e.z]<=105); // multiply the 35/2 bound by six
    else assert(Ts.some(T=>!T.includes(e.u)&&!T.includes(e.v)));
  }
}
// Independently multiply the four putative optimal q=4 polynomials mod (X_v^4,Y_v^4).
{
  function survive(E,A,p) {
    const ix=[...new Set(E.flatMap(e=>[e.u,e.v]))], D=ix.map(()=>0),last=ix.map(()=>-1);
    const O=E.map((e,j)=>{
      const a=ix.indexOf(e.u),b=ix.indexOf(e.v);
      D[a]+=e.pow;D[b]+=e.pow;last[a]=last[b]=j;
      return [a,b,e.pow];
    });
    let R=new Map([['0'.repeat(ix.length),1]]),peak=1;
    for(let j=0;j<O.length;j++){
      const [u,v,k]=O[j],N=new Map(), L=[];
      for(let r=0;r<=k;r++){
        let c=chooseMod(k,r,p);if(c)L.push([r,(r%2)?p-c:c]);
      }
      for(const [z,w] of R) for(const [r,c] of L) {
        let a=z.charCodeAt(u)-48+r,b=z.charCodeAt(v)-48+k-r;
        if(a>A||b>A||last[u]===j&&a<D[u]-A||last[v]===j&&b<D[v]-A)continue;
        if(last[u]===j&&D[u]===2*A)a=0;
        if(last[v]===j&&D[v]===2*A)b=0;
        const w2=z.split('');w2[u]=String.fromCharCode(48+a);w2[v]=String.fromCharCode(48+b);
        const s=w2.join(''),m=((N.get(s)||0)+w*c)%p;
        if(m)N.set(s,m);else N.delete(s);
      }
      R=N; peak=Math.max(peak,R.size);if(!R.size)break;
    }
    return [R.size,peak];
  }
  const peaks=[];
  for(let b=0;b<=1;b++)for(let d=0;d<=1;d++){
    const E=graph(3).map(z=>({...z,pow:
      z.kind==='small'?2+(z.i===0?b:0)+(z.i===2?d:0):
      z.kind==='fixed'?3-(z.z==='B0/C0'?b:0)-(z.z==='A2/D1'?d:0):
      z.kind==='middle'?2:z.kind==='leaf'?3:1
    }));
    const [n,peak]=survive(E,3,2); assert.equal(n,0);peaks.push(peak);
  }
  console.log('F-pure witness and upper-certificate checks passed; alternate q=4 DP peaks:',peaks.join(','));
}
