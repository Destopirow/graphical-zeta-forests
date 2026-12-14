"""Literal Frobenius checks for bipartite-block windmills (standard library only)."""

from itertools import combinations,product
from collections import defaultdict,Counter

def bits(S):
    while S:
        d=S&-S;S^=d;yield d.bit_length()-1

def e(a,b):return min(a,b),max(a,b)
def adj(n,E):
    G=[0]*n
    for a,b in E:G[a]|=1<<b;G[b]|=1<<a
    return G
def comps(h,U):
    ans=[]
    while U:
        z=U&-U;U^=z; q=z
        while q:
            a=q&-q;q^=a;b=h[a.bit_length()-1]&U
            z|=b;q|=b;U^=b
        ans.append(z)
    return ans
def bip(h,T):
    z={next(bits(T)):1};q=list(z)
    while q:
        i=q.pop()
        for j in bits(h[i]&T):
            if j in z:
                if z[j]==z[i]:return None
            else:z[j]=-z[i];q.append(j)
    assert len(z)==T.bit_count()
    return z
def primes(h):
    n=len(h);V=(1<<n)-1
    Udata=[[(C,bip(h,C)) for C in comps(h,U)] for U in range(V+1)]
    score=[sum(1+(b is not None) for C,b in P) for P in Udata]
    out=[]
    for U in range(V+1):
        if any(score[U|1<<s]>=score[U] for s in bits(V^U)):continue
        Q=[(C,b) for C,b in Udata[U] if b is not None]
        N=[C for C,b in Udata[U] if b is None]
        for signs in product(range(2),repeat=len(N)):
            good=True
            for v in bits(V^U):
                if any(h[v]&q for q,b in Q):continue
                if len({s for c,s in zip(N,signs) if h[v]&c})<2:good=False;break
            if good:out.append((tuple(bits(V^U)),Q,list(zip(N,signs))))
    return out,score

def normalized_colon(h,p,f):
    n=len(h);A=p-1
    assert f[(0,)*n]%p==1
    for t,k in f.items():assert len(t)==n and sum(t)==0 and max(map(abs,t),default=0)<=A
    use,score=primes(h);count=0
    for S,Q,N in use:
        perms={}
        cut={(i,j) for i in S for j in (0,1)}
        for C,k in N:cut|={(v,k) for v in bits(C)}
        gen=[[(i,j,1)] for i,j in sorted(cut)]
        for C,b in Q:
            perms.update(b)
            for i,j in combinations(bits(C),2):gen.append([(i,0,1),(j,1,1),(i,1,-1),(j,0,1)])
        poly=[]
        for t,val in f.items():
            x=[A-z for z in t];y=[A+z for z in t]
            val*=(-1)**(sum(t[i] for i,c in perms.items() if c<0)%2)
            if any((x[i] if k==0 else y[i])>=p for i,k in cut):continue
            poly.append((x,y,val))
        for g in gen:
            opts=[(g,1)] if len(g)==1 else [(g[:2],1),(g[2:],-1)]
            pmod=defaultdict(int)
            for x,y,val in poly:
                for z,sg in opts:
                    xx=x.copy();yy=y.copy()
                    for i,k,_ in z:(xx if k==0 else yy)[i]+=1
                    if any((xx[i] if k==0 else yy[i])>=p for i,k in cut):continue
                    rem=tuple((xx[i]%p,yy[i]%p) for i in range(n))
                    col=tuple(sum((xx[i]//p,yy[i]//p)) for C,b in Q for i in bits(C))
                    row=tuple(sum(xx[i]//p for i in bits(C)) for C,b in Q)
                    free=tuple((xx[i]//p,yy[i]//p) for i in range(n) if i not in perms)
                    pmod[rem,col,row,free]+=sg*val
            assert all(z%p==0 for z in pmod.values()),(S,Q,N,g)
            count+=1
    return len(use),count


# Independent specialization: for each global offset residue vector there is
# only one chosen term, either a full-array lift or a lift in each old group.
def choose_lift(p,R,s):
    nonzero=[j for j,z in enumerate(R) if z]
    a=sum(R)-s
    assert a%p==0
    k=a//p
    assert 0<=k<=len(nonzero)
    answer=list(R)
    for j in reversed(nonzero[len(nonzero)-k:]):answer[j]-=p
    assert sum(answer)==s and all(-p<x<p for x in answer)
    return tuple(answer)

def model(p,ns,d,flip=False):
    n=1+sum(a+b for a,b in ns)+d
    i=1; sides=[]
    for a,b in ns:
        sides.append((tuple(range(i,i+a)),tuple(range(i+a,i+a+b))));i+=a+b
    singles=tuple(range(i,n))
    G=adj(n,{(0,j) for j in range(1,n)}|
            {(x,y) for A,B in sides for x in A for y in B})
    def T(R):
        edge_res=R[:len(ns)]
        even=tuple(z if z%2==0 else z-p for z in edge_res)
        t=even+choose_lift(p,R[len(ns):],-sum(even))
        assert sum(t)==0
        return t
    f={}
    for prefix in product(range(p),repeat=n-1):
        R=(*prefix,-sum(prefix)%p)
        if R[0]:
            q=choose_lift(p,R,0)
            z=(-1)**(q[0]%2)
        else:
            aggregate=tuple(sum(R[i] for i in (*A,*B))%p for A,B in sides)+R[n-d:]
            s=T(aggregate)
            q=[0]*n; z=1
            for k,(A,B) in enumerate(sides):
                ix=(*B,*A) if flip else (*A,*B)
                lift=choose_lift(p,[R[i] for i in ix],s[k])
                for i,c in zip(ix,lift):q[i]=c
                z*=(-1)**(sum(q[i] for i in B)%2)
            for i,c in zip(singles,s[len(ns):]):q[i]=c
            q=tuple(q)
        assert q not in f and tuple(x%p for x in q)==R
        f[q]=z
    assert len(f)==p**(n-1)
    return G,f,sides,singles

# Exact graph-restoration characterization including degenerate old cuts.
def cuts_predicted(n,sides,singles):
    V=set(range(n))
    F={frozenset()}
    for ways in product(range(2),repeat=len(sides)):
        survivors={0,*singles}
        for i,z in enumerate(ways):survivors.update(sides[i][z])
        F.add(frozenset(V-survivors))
    for ways in product(range(3),repeat=len(sides)):
        survivors=set(singles)
        full=False
        for i,z in enumerate(ways):
            a,b=sides[i]
            if z==2:
                full=True
                survivors.update(a+b)
                continue
            part=(a,b)[z]
            if len(part)==1:break
            survivors.update(part)
        else:
            if full or len(survivors)>=2:F.add(frozenset(V-survivors))
    return F

tests=[
 ((),0,3),((),1,3),((),3,3),((),3,5),
 (((1,1),),0,3),(((1,2),),1,3),(((1,2),),1,5),
 (((2,2),),0,3),(((2,2),),0,5),(((2,3),),1,3),(((3,1),),2,3),
 (((1,1),(1,2)),0,3),(((1,1),(1,2)),0,5),
 (((2,2),(1,1)),0,3),(((2,2),(1,2)),0,3),(((2,2),(2,2)),0,3),
]
check_count=Counter()
for k,(s,d,p) in enumerate(tests):
    h,f,sides,singles=model(p,s,d,k%2==0)
    cuts=cuts_predicted(len(h),sides,singles)
    KSW,_=primes(h)
    assert cuts=={frozenset(S) for S,Q,N in KSW}
    P,G=normalized_colon(h,p,f)
    check_count['cuts']+=len(cuts)
    check_count['primes']+=P
    check_count['raw generators']+=G
    check_count['terms']+=len(f)
print('odd characteristic graphs',len(tests),dict(check_count))

# Full residue bin feasibility for independently prescribed lifts and sizes
# well beyond the direct polynomial samples, including endpoint pairs.
count=0
rng=__import__('random').Random(7321)
for p in (3,5,7,11,13,17,31):
    for n in (1,2,3,5,20):
        for s in range(1-p,p):
            for z in range(30):
                R=[rng.randrange(p) for _ in range(n-1)]
                R.append((s-sum(R))%p)
                L=choose_lift(p,R,s)
                assert sum(L)==s and tuple(x%p for x in L)==tuple(R)
                assert all(not x for x,r in zip(L,R) if not r)
                count+=1
print('small lift probes',count)

