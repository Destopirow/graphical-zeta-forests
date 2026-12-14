'use strict';
const assert=require('node:assert/strict');

function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return (((x+(x>>>4))&0xf0f0f0f)*0x1010101)>>>24;}
function canonical(a){
 const n=a.length,groups=[];
 for(let i=0;i<n;i++){let d=pop(a[i]);if(!groups[d])groups[d]=[];groups[d].push(i);}
 let cells=groups.filter(Boolean);
 for(;;){
  const masks=cells.map(tt=>tt.reduce((z,x)=>z|(1<<x),0));let next=[];
  for(const tt of cells){
   const sub=new Map();
   for(const i of tt){const s=masks.map(m=>pop(m&a[i])).join('');if(!sub.has(s))sub.set(s,[]);sub.get(s).push(i);}
   for(const s of [...sub.keys()].sort())next.push(sub.get(s));
  }
  if(next.length===cells.length)break;
  cells=next;
 }
 let best=2**(n*(n-1)/2), order=[], starts=[0];
 for(const g of cells)starts.push(starts.at(-1)+g.length);
 function perm(c, mask, g){
  if(g>=best)return;
  if(c===cells.length){best=g;return;}
  if(!mask){perm(c+1,c+1===cells.length?0:(1<<cells[c+1].length)-1,g);return;}
  let vs=[];
  for(let mm=mask;mm;){const z=mm&-mm;mm^=z;const v=cells[c][31-Math.clz32(z)];
   if(vs.some(w=>!((a[w]^a[v])&~((1<<w)|(1<<v)))))continue;
   vs.push(v);let x=g;
   for(const w of order)x=x*2+((a[v]>>w)&1);
   if(x*(2**(n*(n-1)/2-order.length*(order.length+1)/2))>=best)continue;
   order.push(v);perm(c,mask^z,x);order.pop();
  }
 }
 perm(0,(1<<cells[0].length)-1,0);
 return best;
}
function connectedGraphs(N,notify=false){
 let ans=[[0]];
 for(let n=2;n<=N;n++){
  const memo=new Map();
  for(const a of ans) for(let s=1;s<(1<<(n-1));s++){
   const b=a.map((x,i)=>x|(((s>>i)&1)<<(n-1)));b.push(s);
   const c=canonical(b);if(!memo.has(c))memo.set(c,b);
  }
  ans=[...memo.values()];
  if(notify)text({n,connected:ans.length});
 }
 return ans;
}
function cuts(n,E) {
 const mask=(1<<n)-1, adj=Array(n).fill(0);
 for(const [a,b] of E){adj[a]|=1<<b;adj[b]|=1<<a;}
 const cp=new Uint8Array(1<<n);
 for(let s=0;s<=mask;s++){
  let left=mask^s,c=0;
  while(left){c++;let f=left&-left;left^=f;
   while(f){let b=f&-f;f^=b;let u=31-Math.clz32(b), t=left&adj[u];f|=t;left^=t;}
  }
  cp[s]=c;
 }
 const S=[];
 for(let s=0;s<=mask;s++){
  let m=s,k=0,valid=true;
  while(m){let b=m&-m;m^=b;k++;if(cp[s^b]>=cp[s]){valid=false;break;}}
  if(valid)S.push([[...adj.keys()].filter(i=>s>>i&1),cp[s],k+1]);
 }
 return S;
}
function traced(n,E){
 let dp=new Uint32Array(1<<n),adj=Array(n).fill(0), W=(1<<n)-1;
 for(const [u,v] of E){adj[u]|=1<<v;adj[v]|=1<<u;}
 for(let i=0;i<n;i++)dp[1<<i]=1<<i;
 for(let u=1;u<W;u++){let ms=dp[u];while(ms){let v=ms&-ms;ms^=v;let m=adj[31-Math.clz32(v)]&~u;while(m){let b=m&-m;m^=b;dp[u|b]|=b;}}}
 return dp[W]!==0;
}

function getE(a){const E=[];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>>j&1)E.push([i,j]);return E;}
function mkAdj(n,E){const a=Array(n).fill(0);for(const [i,j] of E){a[i]|=1<<j;a[j]|=1<<i;}return a;}
function extend(ans){
 const n=ans[0].length+1, memo=new Map();
 for(const a of ans)for(let s=1;s<(1<<(n-1));s++){
   const b=a.map((x,i)=>x|(((s>>i)&1)<<(n-1)));b.push(s);
   const c=canonical(b);if(!memo.has(c))memo.set(c,b);
 }
 return [...memo.values()];
}
function certn(E){return Math.max(...E.flat())+1;}
function verifyCert(packet){
 const [E,de,se,ee,x]=packet,n=certn(E),A=2;
 assert.equal(x.length,E.length);assert(x.every(y=>[0,1,2].includes(y)));
 for(let v=0;v<n;v++)assert(E.reduce((s,e,i)=>s+(e.includes(v)?x[i]:0),0)<=2*A);
 for(let s=1;s<(1<<n);s++)assert(E.reduce((t,[i,j],e)=>t+((s>>i&1)&&(s>>j&1)?x[e]:0),0)<=(pop(s)-1)*A);
 assert.equal(x.reduce((x,y)=>x+y,0),2*n-3);
 const ck=de.reduce((t,[i,w])=>t+2*w,0)+se.reduce((t,[s,w])=>t+(pop(s)-1)*w,0)+ee.reduce((t,[j,w])=>t+w,0);
 assert.equal(ck,2*n-3);
 for(let e=0;e<E.length;e++){
  const [i,j]=E[e],d=de.reduce((t,[v,w])=>t+((v===i||v===j)?w:0),0),
   s=se.reduce((t,[b,w])=>t+((b>>i&1)&&(b>>j&1)?w:0),0),
   f=ee.reduce((t,[z,w])=>t+(z===e?w:0),0);
  assert(d+s+f>=A);
 }
}
const CERT=[[[[0,1],[0,2],[0,4],[0,5],[1,3],[1,4],[2,5],[4,6]],[[0,1],[1,1],[4,1]],[[37,1]],[[4,1],[6,1],[7,1]],[1,0,1,2,2,1,2,2]],[[[0,1],[0,2],[0,3],[0,4],[0,6],[0,7],[1,5],[1,6],[1,7],[2,6],[3,7],[6,7]],[[0,2],[1,1],[6,1],[7,1]],[],[[6,1],[9,1],[10,1]],[0,0,2,2,0,0,2,1,1,2,2,1]],[[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[1,5],[1,6],[1,7],[2,6],[3,7],[6,7]],[[0,2],[1,1],[6,1],[7,1]],[],[[7,1],[10,1],[11,1]],[0,0,0,2,2,0,0,2,1,1,2,2,1]],[[[0,1],[0,2],[0,3],[1,4],[1,5],[1,7],[2,6],[2,7],[4,7],[5,7]],[[0,1],[1,1],[2,1],[7,1]],[[178,1]],[[2,1],[6,1]],[1,1,2,2,1,0,2,1,1,2]],[[[0,1],[0,2],[0,3],[0,7],[1,4],[1,5],[1,7],[2,6],[2,7],[4,7],[5,7]],[[0,1],[1,1],[2,1],[7,1]],[[178,1]],[[2,1],[7,1]],[1,1,2,0,1,2,0,2,1,2,1]],[[[0,1],[0,2],[0,3],[0,5],[0,6],[1,4],[1,5],[2,6],[3,6],[5,7]],[[0,1],[1,1],[5,1]],[[77,1]],[[5,1],[7,1],[8,1],[9,1]],[1,0,2,1,0,2,1,2,2,2]],[[[0,1],[0,2],[0,3],[0,5],[0,7],[1,4],[1,5],[1,7],[2,7],[3,7],[5,6],[5,7]],[[0,1],[1,1],[5,1],[7,1]],[[141,1]],[[5,1],[10,1]],[1,0,2,1,0,2,1,0,2,2,2,0]],[[[0,1],[0,2],[0,3],[0,6],[0,7],[1,4],[1,6],[2,5],[2,6],[3,7]],[[0,1],[1,1],[2,1],[6,1]],[[137,1]],[[5,1],[7,1],[9,1]],[0,1,0,1,2,2,2,2,1,2]],[[[0,1],[0,2],[0,3],[0,6],[1,4],[1,6],[1,7],[2,5],[2,6],[4,7]],[[0,1],[1,1],[2,1],[6,1]],[[146,1]],[[2,1],[7,1],[9,1]],[1,0,2,1,0,1,2,2,2,2]],[[[0,1],[0,2],[0,4],[1,3],[1,4],[1,6],[2,5],[3,6],[4,7]],[[0,1],[1,1],[4,1]],[[74,1]],[[1,1],[6,2],[7,1],[8,1]],[1,2,1,0,1,2,2,2,2]],[[[0,1],[0,2],[0,4],[1,3],[1,4],[2,5],[2,7],[4,6],[5,7]],[[0,1],[1,1],[2,1],[4,1]],[[164,1]],[[3,1],[7,1],[8,1]],[1,2,1,2,1,2,0,2,2]],[[[0,1],[0,2],[0,4],[0,5],[1,3],[1,4],[1,6],[2,5],[3,6],[4,7]],[[0,1],[1,1],[4,1]],[[37,1],[74,1]],[[7,1],[8,1],[9,1]],[1,0,1,2,0,1,2,2,2,2]],[[[0,1],[0,2],[0,4],[0,5],[0,7],[1,3],[1,4],[1,7],[2,5],[4,6],[4,7]],[[0,1],[1,1],[4,1],[7,1]],[[37,1]],[[5,1],[8,1],[9,1]],[1,0,0,2,1,2,0,1,2,2,2]],[[[0,1],[0,2],[0,4],[0,5],[0,7],[1,3],[1,4],[2,5],[2,7],[4,6],[5,7]],[[0,1],[1,1],[4,1]],[[164,1],[165,1]],[[5,1],[9,1]],[1,0,1,2,0,2,1,2,2,2,0]]];

const ref=new Set();
for(const c of CERT){verifyCert(c);const n=certn(c[0]);ref.add(n+':'+canonical(mkAdj(n,c[0])));}
assert.equal(ref.size,CERT.length);
let ans=[[0]],count=[1,1,2,6,21,112,853,11117],seen=new Set();
for(let n=1;n<=8;n++){
 if(n>1)ans=extend(ans);
 assert.equal(ans.length,count[n-1]);
 const hist=[0,0,0,0];
 for(const a of ans){
  const E=getE(a), cs=cuts(n,E);
  if(cs.some(([s,c,w])=>c!==w))continue;hist[0]++;
  if(traced(n,E)){hist[1]++;continue;}
  if(a.filter(x=>pop(x)===1).length>2){hist[2]++;continue;}
  const id=n+':'+canonical(a);assert(ref.has(id));seen.add(id);hist[3]++;
 }
 console.log(n,ans.length,hist.join(','));
}
assert.equal(seen.size,CERT.length);
