"use strict";
const assert = require("node:assert/strict");
// Direct exact certificate for LaClair's Eq. (4). Entries are numerators with common denominator 3.
const edges=[[0,1],[2,3],[3,5],[4,5],[1,6],[3,6],[5,6],[2,7],[3,7],[1,8],[5,8],[2,9],[3,9],[5,9],[8,9],[3,10],[8,10]];
const primal=[3,0,0,3,3,2,1,3,1,0,1,3,0,1,2,3,3];
const degreeDual=[[1,2],[2,1],[3,2],[5,2],[6,1],[8,1],[9,1]];
const subsetDual=[[[0,1],1],[[4,5],1],[[2,7],1],[[8,10],1],[[2,3,7,8,9,10],1]];
const n=11;
const pc=x=>{let c=0; while(x){x&=x-1;c++;}return c;};
assert(primal.every(x=>Number.isInteger(x)&&x>=0));
assert(primal.reduce((s,x)=>s+x,0)===29);
for(let v=0;v<n;v++)assert(edges.reduce((s,e,i)=>s+(e.includes(v)?primal[i]:0),0)<=6);
let subsets=0;
for(let U=0;U<1<<n;U++){
  if(pc(U)<2)continue;
  const inside=edges.reduce((s,[a,b],i)=>s+(((U>>a)&1)&&((U>>b)&1)?primal[i]:0),0);
  assert(inside<=3*(pc(U)-1));
  subsets++;
}
assert(degreeDual.every(([v,a])=>v>=0&&v<n&&a>=0));
assert(subsetDual.every(([U,a])=>U.length>=2&&a>=0));
for(const [u,v] of edges){
  const d=degreeDual.reduce((s,[w,a])=>s+((w===u||w===v)?a:0),0);
  const c=subsetDual.reduce((s,[U,a])=>s+(U.includes(u)&&U.includes(v)?a:0),0);
  assert(d+c>=3);
}
const cost=degreeDual.reduce((t,[v,a])=>t+2*a,0)+subsetDual.reduce((t,[U,a])=>t+(U.length-1)*a,0);
assert.equal(cost,29);
console.log(JSON.stringify({primal:"29/3",dual:"29/3",degreeConstraints:n,subsetConstraints:subsets,edges:edges.length}));
