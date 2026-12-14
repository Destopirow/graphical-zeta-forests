'use strict';
const assert=require('node:assert/strict');

function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return (((x+(x>>>4))&0xf0f0f0f)*0x1010101)>>>24;}
function test(a,b,nSamples=Infinity){
 const n=a+b,all=(1<<n)-1,even=a===b, v=0,w=even?a:1;
 const fixed=even?[[0,a+1],[1,a]]:[[0,a],[1,a+1]], ED=[];
 for(let i=0;i<a;i++)for(let j=a;j<n;j++)if(i!==v&&i!==w&&j!==v&&j!==w)ED.push([i,j]);
 const adj=Array(n).fill(0), C=new Uint8Array(1<<n),hist=[0,0,0,0,0], start=Date.now(), nb=1<<ED.length, fullCore=all^(1<<v)^(1<<w);
 const pathMemo=new Uint32Array(n*(1<<n)); let stamp=0;
 function comp(mask){
  let c=0;while(mask){let h=mask&-mask;mask^=h;c++;
   while(h){let v=h&-h;h^=v;let j=31-Math.clz32(v), t=adj[j]&mask;h|=t;mask^=t;}
  }return c;
 }
 function trace(term,rem){
  if(!rem)return term===w;
  const k=(term<<n)|rem;if(pathMemo[k]===stamp)return false;
  let move=adj[term]&rem;if(move>>w&1&&rem!==(1<<w))move^=1<<w;
  while(move){let v=move&-move;move^=v;if(trace(31-Math.clz32(v),rem^v))return true;}
  pathMemo[k]=stamp;return false;
 }
 function mixed(){
  C.fill(255); C[0]=1;
  for(let ss=fullCore;ss;ss=(ss-1)&fullCore){
   let c=C[ss];if(c===255)c=C[ss]=comp(all^ss);
   if(c===pop(ss)+1)continue;
   let s=ss,good=true;
   while(s){let w=s&-s;s^=w;let t=ss^w,cn=C[t];if(cn===255)cn=C[t]=comp(all^t);if(cn>=c){good=false;break;}}
   if(good)return true;
  }return false;
 }
 for(let m=0;m<Math.min(nb,nSamples);m++){
  hist[0]++;adj.fill(0);for(const [i,j] of fixed){adj[i]|=1<<j;adj[j]|=1<<i;}
  for(let mm=m;mm;){let u=mm&-mm;mm^=u;const [i,j]=ED[31-Math.clz32(u)];adj[i]|=1<<j;adj[j]|=1<<i;}
  let bad=false;
  for(let i=0;i<n;i++)if(i!==v&&i!==w&&pop(adj[i])<2){bad=true;break;}
  if(bad||comp(all)!==1)continue;hist[1]++;
  stamp++;if(trace(v,all^(1<<v)))continue;hist[2]++;
  if(mixed())continue;hist[3]++;
  const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj[i]>>j&1)E.push([i,j]);
  return {a,b,hist,time:Date.now()-start,E,visited:m+1};
 }
 return {a,b,hist,time:Date.now()-start};
}

// Orders 1, 2, and 3 are immediate, including the ordinary three-vertex path with a shared port.
for(const [a,b] of [[2,2],[3,2],[3,3],[4,3],[4,4],[5,4],[5,5],[6,5]]) {
 const z=test(a,b);assert(!z.E);console.log(a+b,JSON.stringify(z.hist));
}
