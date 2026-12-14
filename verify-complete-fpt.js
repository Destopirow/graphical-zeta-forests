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
function coreCover(k) {
  const E=graph(k), sets=[], degree=new Map();
  for(const {u,v} of E){degree.set(u,(degree.get(u)||0)+1);degree.set(v,(degree.get(v)||0)+1);}
  for(let i=0;i<k;i++) {
    const T=new Set();
    for(let j=0;j<k-1;j++) {
      if(j<i){T.add('B'+j);T.add('Q'+j);}
      else {T.add('P'+j);T.add('A'+(j+1));}
    }
    for(const v of T)assert.equal(degree.get(v),3);
    assert(!E.some(e=>T.has(e.u)&&T.has(e.v)));
    const N=E.filter(e=>!T.has(e.u)&&!T.has(e.v));
    assert.equal(N.length,E.length-6*(k-1));
    sets.push(new Set(N.map(e=>e.z)));
  }
  for(const e of E.filter(isCore)) assert(sets.some(N=>N.has(e.z)));
}

function finiteTest(k,p,e) {
  const q=p**e, A=q-1, r=q/p, split=p%k===1, E=graph(k);
  let expected, coeffRef;
  if(split) {
    const t=A/k; assert.equal(t%1,0);
    // A stronger computational check than replication: the same scaled witness is nonzero directly.
    for(const z of E) z.pow=(z.kind==='small'||z.kind==='middle')?A-t:
      (z.kind==='left'||z.kind==='right')?t:A;
    expected=(7*k-3)*A-A/k;
    // Direct higher digit sum, computed via the prime witness and its independent Frobenius digits.
    let h=(p-1)/k,f=1;for(let j=1;j<=h;j++)f=f*j%p;
    coeffRef=1;
    const fpow=(a,n)=>{let b=1;for(let i=0;i<n;i++)b=b*a%p;return b;};
    // Fermat inverse in a form that handles a factor equal to one.
    const ff=fpow(f,k);
    const lc=(p-fpow(ff,p-2))%p;
    assert(lc!==0);
    coeffRef=fpow(lc,e); // e is the number of identical base-p digit choices.
  } else {
    const h=Math.ceil(p/k),d=Array(k).fill(0);
    assert.equal(h,Math.ceil((p-1)/k));
    let rem=p;
    for(let i=0;i<k;i++) {d[i]=Math.min(h,rem);rem-=d[i];}
    assert.equal(rem,0);assert.equal(d[0],h);assert.equal(d[1],h);
    let f=1;
    for(let i=0;i<k;i++) for(let j=1;j<=d[i]-(i===0?1:0);j++) f=f*j%p;
    let inv=1;for(let i=0;i<p-2;i++)inv=inv*f%p;
    coeffRef=(p-inv)%p;
    for(const z of E) {
      const left=d[z.i]*r-Number(z.i===0),right=d[z.i+1]*r;
      z.pow=z.kind==='small'?A-d[z.i]*r+Number(z.i===0):
        z.kind==='left'?left:z.kind==='right'?right:z.kind==='middle'?A-Math.max(left,right):A;
    }
    expected=(7*k-3)*A-h*r;
  }
  const res=certificate(E,q,p);
  assert(res.coefficient!==0);
  assert.equal(res.coefficient,coeffRef);
  assert.equal(res.sum,expected);
  assert.equal(expected,(7*k-3)*A-Math.max(Math.ceil(A/k),r*Math.ceil((p-1)/k)));
  return split?0:1;
}

let count=0,nonsplit=0;
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47];
for(let k=2;k<=14;k++) {
  coreCover(k);
  for(const p of primes) {
    const maxE=p<=3?4:p<=13?2:1;
    for(let e=1;e<=maxE;e++){
      nonsplit+=finiteTest(k,p,e);count++;
    }
  }
}
for(let k=15;k<=120;k++)coreCover(k);
console.log('Complete finite F-pure formula:',count,'witnesses, including',nonsplit,'nonsplit; all cubic covers for 2<=k<=120.');
