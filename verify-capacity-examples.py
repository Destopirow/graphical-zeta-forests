"""Optional finite smoke test. Requires NumPy and SciPy; not used by the proof."""
from itertools import combinations
from random import Random
import numpy as np
from scipy.optimize import linprog
rng=Random(6312)
checked=0; fractional=0
for r in (3,4,7):
    for n in range(3,13):
        for _ in range(36):
            E=[(a,b) for a,b in combinations(range(n),2) if rng.randrange(10)<rng.choice((2,5,8))]
            if not E:continue
            # Build every subset load (not the triangle reduction).
            Us=range(1,1<<n)
            U=[s for s in Us if s.bit_count()>=2]
            m=len(E)
            A=np.array([[int(i in e) for e in E] for i in range(n)]+[[int((s>>i)&(s>>j)&1) for i,j in E] for s in U],dtype=np.int64)
            b=np.array([r]*n+[(r-1)*(s.bit_count()-1) for s in U],dtype=np.int64)
            weights=np.array([rng.randint(-9,16) for e in E],dtype=np.int64)
            s=linprog(-weights,A_ub=A,b_ub=b,method='highs-ds')
            assert s.success
            tw=np.rint(2*s.x).astype(np.int64)
            assert np.max(abs(tw-2*s.x))<1e-7 and (A@tw<=2*b).all()
            assert abs(weights@tw+2*s.fun)<1e-7
            fractional+=any(x%2 for x in tw)
            checked+=1
print(checked,fractional)
