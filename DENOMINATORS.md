# All denominators for path packing, binomial thresholds, and graphical poles

For every integer \(k\ge2\) there is a connected, planar, bipartite
simple graph \(G_k\) of maximum degree three with
\[
 |V(G_k)|=8k-4,\quad |E(G_k)|=9k-5,\quad
 \mathrm{PP}_{G_k,\mathbb Q}=7k-3-\frac1k.
\]
Thus the path-packing optimum, equivalently the log canonical
threshold of the two-row binomial edge ideal, can have any
prescribed denominator. The same is true for the leading rightmost local pole and the global convergence abscissa of the
graphical conjugacy-class zeta function, under the same graph restrictions. In fact every
rational fractional part is attained in each of these three
settings. All formulas below use exactly the LP of Eq. (4)
of [LaClair 2025](https://doi.org/10.1007/s10801-025-01439-x),
not the degree-two polytope without forest constraints or the
standard TSP subtour polytope.

This uses two separately verified results from the
[graphical-zeta forest study](https://github.com/Destopirow/graphical-zeta-forests):
the rooted-forest coefficient and path-packing identities, and
the log canonical threshold equality. We restate the consequences
actually used in Section 3. LaClair Conjecture 1.3(2) had already
been disproved by the independently certified isolated value
\(29/3\) (that graph is smaller at \(k=3\), but is not this family).
The new assertion here is unrestricted denominators, even
under the stated restrictions on one connected graph.

## 1. Construction

Take the \(4k\)-cycle consisting in order of paths
\(A_i-B_i-C_i-D_i-A_{i+1}\), \(0\le i<k\), with indices modulo k.
Call its vertex set U. For every \(0\le i<k-1\), add the
length-three ear \(B_i-P_i-Q_i-A_{i+1}\), and attach one
private leaf to \(P_i\) and another to \(Q_i\).
This adds \(4(k-1)\) vertices and \(5(k-1)\) edges.
Each ear can be drawn outside its own segment of the cycle
without crossings, the leaves are harmless, and all degrees
are at most three. The two routes from \(B_i\) to \(A_{i+1}\)
have length three, so bipartiteness follows from that of the
base \(4k\)-cycle. All vertices are connected.

## 2. Matching primal and dual certificates

Put \(\epsilon=1/k\). In the fractional primal, give all
edges \(A_iB_i\) weight \(1-\epsilon\), and the remaining
cycle edges weight 1. Give the ear edges in order weights
\(\epsilon,1-\epsilon,\epsilon\), and its two leaf edges
weight 1. No degree exceeds two: a cycle port with an ear
has degree weight two, a port without one has degree
\(2-\epsilon\); \(C_i,D_i\) and \(P_i,Q_i\) have degree
weight two, and leaves have degree weight one.

All forest constraints hold because the vector is an average
of k forests. For case \(j\in\{0,\ldots,k-1\}\), keep the
cycle except \(A_jB_j\), and keep all leaf edges. In case
\(j=0\) use both attachment (end) edges of every ear,
and otherwise use only its middle edge. In every case
U is a tree; after contracting it the used edges of each
ear form a forest and are disjoint from the other ears
except at the contracted vertex. Hence these are ordinary
forests (case 0 is a spanning tree). Their average has
the stated weights and primal objective
\[
 (4k-1)+(k-1)(3+1/k)=7k-3-\frac1k.
\]

For the dual, let \(a_v\) be the degree multiplier, and
place subset multiplier \(\epsilon\) on U. Set
\[
 a_{A_i}=i/k,\quad a_{B_i}=(k-1-i)/k,\quad
 a_{C_i}=a_{D_i}=0,\qquad
 a_{P_i}=(i+1)/k,\quad a_{Q_i}=(k-1-i)/k,
\]
and use zero on all leaves. Each \(A_iB_i\) has cover
one exactly from its two degree multipliers and U.
Each of the three ear edges already has degree-multiplier
sum one. On a fixed cycle edge \(vw\), put the additional
size-two subset multiplier \(1-\epsilon-a_v-a_w\), which
is nonnegative. On a private leaf edge with non-leaf endpoint
v put additional multiplier \(1-a_v\). No other multipliers
are needed, and now every edge constraint is met with
equality. The degree multipliers sum to \(2(k-1)\).
The fixed cycle pair multipliers have total \(2(k-1)\):
those at \(B_iC_i\) total \((k-1)/2\), those at
\(D_iA_{i+1}\) also \((k-1)/2\), and those at \(C_iD_i\)
total \(k-1\). The leaf pair multipliers sum to \(k-1\).
Thus the dual value is
\[
 4(k-1)+(4k-1)/k+3(k-1)=7k-3-\frac1k,
\]
proving the first claim by weak duality.

## 3. From this certificate to the complete defect profile

Write \(r_G(b)\) for the maximum sum of parent-end weights
among rooted oriented forests, and
\[
 \delta_G(b)=\sum_v b_v-r_G(b),\qquad
 d_t(G)=\max_{b\in\{0,\ldots,t\}^{V}}\delta_G(b),\qquad
 D(G)=\max_{b\in[0,1]^V}\delta_G(b).
\]
The verified forest result is \(D(G)=|V|-\mathrm{PP}_{G,\mathbb Q}\).
The max of finitely many linear forest weights \(r_G\) is
positively homogeneous and subadditive, so \(\delta_G\)
is positively homogeneous and superadditive. In particular
\(d_{t+u}\ge d_t+d_u\) and \(d_t\le\lfloor tD\rfloor\).
All graphs here are finite, simple, and the forest result
applies in every residue characteristic.

The degree portion a of the optimal dual gives an explicit
weight \(b=1-a\) attaining D. Indeed for any rooted forest
and selected arc \(v\to w\), the dual edge inequality gives
\(1-a_v\le a_w+\sum_{S\supseteq\{v,w\}} y_S\). Sum over the
arcs, using indegree at most one and at most \(|S|-1\) forest
edges inside S, to obtain
\(r_G(1-a)\le \sum_v a_v+\sum_S(|S|-1)y_S
=\mathrm{PP}-\sum_v a_v\).
Then \(\delta_G(1-a)\ge |V|-\mathrm{PP}=D\), which must be
equality because all these a lie in \([0,1]\). Here their
denominators divide k, so \(d_k=kD\).

For \(G_k\), \(D=k-1+1/k\). To achieve \(d_1=k-1\), let S
be the set of vertices \(B_i,Q_i\) for \(0\le i<k-1\).
The remaining graph has \(k-1\) cycle segments, \(k-1\)
detached \(P_i\)-with-leaf components, and \(k-1\) isolated
\(Q_i\)-leaves. If \(b=1_{V\setminus S}\), parent arcs with
both endpoints outside S contribute at most
\(|V\setminus S|-c(G-S)\), while those pointing to S contribute
at most \(|S|\). Therefore
\(\delta_G(b)\ge c(G-S)-|S|=k-1\). The upper
\(\lfloor D\rfloor=k-1\) matches. Combining copies of the
integer vectors at levels 1 and k by superadditivity yields
\[
                d_t(G_k)=(k-1)t+\lfloor t/k\rfloor
                \qquad(t\ge0).
\]
The upper bound is exactly \(\lfloor tD\rfloor\).

The local class-counting factor at residue size q has its
coefficient at congruence level t between constant multiples
of \(q^{m t+d_t}\), up to the factor \((t+1)^n\) in the upper
bound, where \(m=|E|\), \(n=|V|\). More precisely, the
verified forest formula expresses the coefficient as a sum
over b of terms
\((q-1)^{|\mathrm{supp}\,b|}q^{mt+\delta_G(b)-|\mathrm{supp}\,b|}\);
a maximizing b supplies at least \(2^{-n}q^{mt+d_t}\).
Thus its radius corresponds to \(m+D\); rationality and
nonnegative coefficients give an actual positive-real pole
there. In particular \(G_k\) has leading local exponent
\(10k-6+1/k\).

## 4. Connected global examples and all fractional parts

For \(M\ge1\), take M disjoint copies of \(G_k\) and a path
on vertices numbered \(0,1,\ldots,2M\). Add one bridge from
each odd path vertex to the corresponding copy, choosing
\(C_0\) as the endpoint in that copy. Write \(H_{k,M}\) for
this graph. It is connected, planar and subcubic; bipartiteness
is maintained by choosing the coloring of each attached copy
appropriately. Its size is
\[
 n_H=M(8k-4)+2M+1,\qquad m_H=M(9k-5)+3M.
\]
Use all path edges with primal weight 1, all bridges with
weight 0, and the respective copy solutions from Section 2.
Extend the dual with \(a_{2i+1}=1\) on odd path vertices
and zero on even ones. These cover every path and bridge
edge and contribute dual cost \(2M\), equal to the new
primal contribution. We get
\[
     D_H=M(k-1+1/k)+1,\qquad d_k(H)=kD_H
\]
by the same dual forest certificate. For level 1, remove
all odd path vertices and the cut S of each copy. This cuts
each bridge and leaves \(M+1\) even path vertices as components,
so the cut proof gives \(d_1(H)\ge M(k-1)+1\).
Adding graph edges cannot decrease \(r_G(b)\) or increase
\(\delta_G(b)\); hence all deficits are bounded above by the
corresponding sums in the disconnected union. Defects are
additive on disjoint unions, and the path alone has
\(d_t=t\) (the spanning path has all-one defect 1 and
\(D=1\)). With superadditivity this proves
\[
 d_t(H_{k,M})=(M(k-1)+1)t+M\lfloor t/k\rfloor .
\]

The Euler-product abscissa of the graphical zeta over a
number field is
\[
 \alpha_{\rm glob}=m_H+\sup_{t\ge1}(d_t(H_{k,M})+1)/t.
\]
This is the established graphical coefficient criterion: for
an exponent strictly above the displayed bound, the nontrivial
local tails are summably bounded by
\(\sum_{t\ge1}(t+1)^n q^{-1-\eta t}\) for some \(\eta>0\).
For one strictly below it, a **fixed** t witnessing the
inequality has an unsummable lower bound proportional to
\(q^{-1+\eta'}\) in the Euler product. These are the usual
prime-ideal reciprocal-series tests (the Euler product is over nonzero prime ideals of the ring of integers). No finite computation is
involved in the abscissa.

For \(1\le t<k\), the residual quotient \(1/t\) is maximized at
\(t=1\). If \(t=ks+u\), \(s\ge1\), \(0\le u<k\), its
residual quotient is \((Ms+1)/(ks+u)\), maximized first at
\(u=0\), then \(s=1\). Thus
\[
 \alpha_{\rm glob}(H_{k,M})
    =m_H+M(k-1)+1+\max\{1,(M+1)/k\}.
\]
For \(M=k\) the unique maximizing level is \(k\), and
\(\alpha_{\rm glob}=10k^2-3k+2+1/k\).
The local exponent of \(H_{k,M}\) has fractional part
\(M/k\bmod1\), its two-row lct has fractional part
\(-M/k\bmod1\), and the global exponent has fractional part
\((M+1)/k\bmod1\) for \(M\ge k\).
Choosing M appropriately realizes **every rational fractional
part** in each spectrum, including arbitrary denominators.
Integer parts of the resulting values are not being classified.

## Reproduction and prior scope

Run `node verify-denominator-family.js`. The exact integer
script checks \(k=2,3,7\) instances including bridge networks,
each forest in the primal average, optimal primal/dual totals
and coverage, degree and bipartition, and the level-one and
level-k witnesses via an independent maximum-tree computation
on the graph with an auxiliary root. An [independent rank-threshold replay](verify-denominator-family-independent.js)
checks 17 single-graph parameters, 136 bridge examples, and all integer
weight vectors for the first two levels of the 12-vertex graph at k=2. In particular for the single graph
\(k=2\) it gives PP \(21/2\), local \(29/2\); for \(k=3\)
it gives PP \(53/3\), local \(73/3\). With \(M=k\), the
global results are \(73/2\) and \(250/3\), respectively.

The targeted prior search concerns the optimum for this
unweighted degree-constrained forest objective, or its
binomial-ideal/graphical-zeta interpretations. Non-half-integral
vertices of related TSP polytopes are not being claimed as new.
The construction addresses a different optimum and remains
valid under planarity, bipartiteness, and subcubic connectedness.
Its point of departure is [Rossmann–Voll, Question 1.8](https://torossmann.github.io/files/cico.pdf#page=18).
It is a result about **conjugacy-class-counting** zeta functions, not
about representation zeta functions or the unshifted adjacency ask series.
