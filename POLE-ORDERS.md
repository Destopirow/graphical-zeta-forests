# Maximizing faces and leading local pole orders of the denominator family

This extends the [explicit denominator family](DENOMINATORS.md).
For its graph \(G_k\), the leading local pole of the graphical
conjugacy-class zeta function has order \(2k-1\).
For the connected \(M\)-copy graph \(H_{k,M}\), the corresponding
order is \(M(2k-2)+1\).
Both constructions in fact have treewidth exactly two: start
with the cycle on ports \(A_i,B_i\), including a temporary edge
from \(B_i\) to \(A_{i+1}\). Take a width-two cycle decomposition.
For each actual length-three path \(B-u-v-A\) replacing such an
edge, attach a bag \(\{B,A,u\}\) to a base bag containing \(B,A\),
then \(\{A,u,v\}\) to that one. Attach each leaf in an edge bag.
Drop the temporary edges. The hub path and the bridge bags
preserve this width. The graphs contain cycles, so width one
is impossible. For comparison, on a forest the path-packing LP
is simply the integral capacitated matching polytope of a
bipartite graph: its forest constraints are automatic under
the edge box bounds. Thus treewidth two is sharp for nonintegral
path-packing values.

## 1. Exact correspondence of maximizing defect weights with degree prices

Use the known rooted-forest formula and the primal x from the
[denominator-family note](DENOMINATORS.md). It is important here that all nonbridge
edges have strictly positive x, and each component of its
positive support has some degree strictly less than two.
On every arc of an edge e give the mass \(x_e/2\). The
resulting vector y satisfies the bidirected graphic matroid
forest inequalities and the indegree constraints of one per
vertex, as well as the corresponding outdegree constraints.
By the integral graphic/indegree matroid-intersection polytope,
this is feasible for optimization over rooted oriented forests.
Equivalently its constraints are nonnegativity, undirected
forest subset inequalities on both arcs, and indegree at most
one. Its mass is \(\mathrm{PP}\), with incoming and outgoing
mass each half the undirected degree at every vertex.

Suppose \(b\in[0,1]^V\) maximizes defect D. Put \(a=1-b\).
Then \(r(b)=\mathrm{PP}-\sum_v a_v\) by \(D=n-\mathrm{PP}\).
The y above, with arc objective \(1-a_{\rm tail}\), is optimal:
its value is at least \(\mathrm{PP}-\sum_v a_v\) because its
outdegree is at most one, and that lower bound is \(r(b)\).
Equality also forces \(a_v=0\) wherever y has slack outdegree.
Take an optimal dual for this rooted-forest maximization,
with indegree prices \(u_v\) and undirected subset prices
\(z_W\). It has value \(\sum_v u_v+\sum_W(|W|-1)z_W=r(b)\).
If \(x_{ij}>0\), both directed variables have positive y,
hence their two dual constraints are tight:
\[
  1-a_i=u_j+\sum_{W\supseteq\{i,j\}}z_W,\qquad
  1-a_j=u_i+\sum_{W\supseteq\{i,j\}}z_W .
\]
It follows that \(a_v-u_v\) is constant on each connected
positive-support component. Every such component in these
graphs has a vertex with slack in both degree directions,
where both prices vanish. Thus \(a=u\). Consequently
\((a,z)\) is an optimal **undirected** path-packing dual,
and \(a\) is its degree portion. An optimal degree price cannot exceed one: clipping
it to one would preserve every incident edge cover and strictly reduce
the dual cost. Conversely any optimal
undirected dual yields an optimal
\(b=1-a\), by the edge-summing argument in the denominator-family
proof. These conclusions identify the entire maximizing set, not just its
exhibited point. We call it the maximizing face: precisely, it is the
projection to b of the top face of the linear-program hypograph,
not necessarily a face of the cube itself.

## 2. Tight subsets, and the free degree prices

Recall x is the average of the k explicit primal forests:
each case omits one variable cycle edge; case 0 includes
the two ends of every ear but not its middle edge, and the
remaining cases include the middle but no ends.
An induced subset of size at least two is tight for x exactly
when its induced part in every one of these k forests is
connected. This gives the complete list for \(G_k\):

- inside U, the full cycle vertex set U, and proper subsets of U which are consecutive subintervals of a fixed
  four-vertex path (including the entire four-vertex path)
  \(B_i-C_i-D_i-A_{i+1}\);
- in the ears, just the individual pendant edge pairs.

Indeed a proper connected subset of the cycle is a path.
It cannot contain a variable edge since one of the k cases
omits it. In a nonzero case, each entire ear is separate
from U and the other ears. In case 0 an ear restricted to
its own vertices splits into its two pendant pairs, proving
the second assertion and ruling out all mixed subsets. For
the bridge graph \(H_{k,M}\), tight subsets cannot cross
different copies or between a copy and the hub path: the
new bridge has x-weight zero and occurs in no primal forest.
The only new tight subsets are consecutive intervals of the
hub path.

For \(G_k\), let \(z\) be the dual price of U.
Every variable edge is tight and lies in no other tight
subset, so \(a_{A_i}+a_{B_i}+z=1\).
The three positive ear edges belong to no tight subsets,
hence their endpoints have degree prices adding to one.
In particular \(a_{A_{i+1}}=1-a_{B_i}=a_{A_i}+z\)
for \(0\le i<k-1\). The two exceptional ends \(A_0,B_{k-1}\)
have slack degree; both have price zero. It follows that
\(z=1/k\) and that the \(A,B,P,Q\) prices are the ones
already displayed in the certificate. Leaf prices are zero.

The only freedom is \(c_i=a_{C_i}\) and \(d_i=a_{D_i}\).
The fixed cycle edges must have nonnegative residual after
the U-price and their endpoint prices, namely
\[
 0\le c_i\le i/k,\qquad
 0\le d_i\le (k-1-(i+1\bmod k))/k,\qquad
 c_i+d_i\le (k-1)/k.
\]
These are also sufficient: for each fixed cycle edge and
each pendant edge pay its residual using its own pair
subset price. The resulting feasible dual is optimal by
complementarity with x: every positive edge constraint is
tight and every positive dual row is tight for x. The box
\(0\le a\le1\) holds automatically.

For \(i\le k-2\), the sum inequality is redundant because
the upper bounds add to \((k-2)/k\). For \(i=k-1\) it gives a
genuine two-dimensional simplex. Thus the face, after the
affine change \(b=1-a\), is a product of intervals and a
triangle of dimension \(2k-2\). Only \(c_0\) and \(d_{k-2}\)
are pinned to zero among its \(2k\) displayed coordinates.
For a level \(t\) divisible by \(k\), put \(h=t/k\).
The number of integer b in the level-t cube whose defect
equals \(tD\) is consequently
\[
  \binom{(k-1)h+2}{2}
           \left(\prod_{j=0}^{k-2}(1+jh)\right)^2.
\]
This counts maximizers of the continuous optimum at that
scale; we make no exact multiplicity claim for the integer
optimum at nonmultiples of k.

## 3. Bridges and pole order

In \(H_{k,M}\) the preceding argument applies separately
within the copies. A zero-weight bridge nevertheless has
a dual coverage requirement, and no tight subset crosses it.
It meets \(C_0\), whose degree price is zero, so its odd hub
endpoint must have price one. Each such odd vertex is
incident to positive path edges, so its even neighbors'
prices must be zero. These prices are feasible by the
earlier certificate. Therefore no hub freedom is added and
the maximizing defect face is exactly the product of the
M copies of the face above, of dimension \(M(2k-2)\).

For completeness we derive the actual pole order directly, with both
estimates. Fix the residue cardinality q>1, let d be the dimension
of the maximizing face F for the relevant graph, and put
\(z=q^{m+D-s}\). By the verified positive forest coefficient formula
from [the denominator-family note](DENOMINATORS.md), the local series for real s>m+D is
\(1+\sum_{t\ge1} A_t z^t\), where
\[
 A_t=\sum_{b\in\{0,\ldots,t\}^V}
       (1-q^{-1})^{|\operatorname{supp}b|}
       q^{\,\delta(b)-tD}.
\]
In particular all terms are positive, with prefactor between
\((1-q^{-1})^n\) and 1.

The deficit \(g=D-\delta\) is nonnegative and continuous
piecewise affine on the fixed unit cube. Triangulate this cube
so that g is affine on every simplex (use the finite arrangement
of the forest linear forms and subdivide). Let \(\eta>0\) be
the minimum among all positive g-values at triangulation vertices,
if any. If a simplex has a zero-valued vertex, the sum \(w\) of
barycentric coefficients of its positive-valued vertices
satisfies \(g\ge \eta w\), and moving the mass w to a zero-valued
vertex constructs an element of F at distance at most
\(w\,\operatorname{diam}([0,1]^n)\). In a simplex with no zero-valued
vertex, \(g\ge\eta\) and the diameter of the entire cube bounds
distance to the nonempty F. If no positive vertex occurs, then
F is the full cube and the desired bound is vacuous. This proves
\(g(x)\ge c\,\operatorname{dist}(x,F)\) globally for some c>0.

By homogeneity, the normalized term at b is bounded above by
\(q^{-c\,\operatorname{dist}(b,tF)}\). Inside its d-dimensional affine
span, cover tF by \(O((t+1)^d)\) balls of radius one, for example by
unit cubes in orthonormal coordinates. Its Euclidean u-neighborhood
therefore contains \(O((t+1)^d(1+u)^n)\) lattice points in ambient
dimension n (uniform in translated ball centers). Summing over
integer distance shells with geometric penalty gives
\(A_t=O((t+1)^d)\). On the other hand, choose a rational
d-simplex inside F, with vertices whose common denominator is L.
For \(L\mid t\), all integer combinations of the scaled vertex
vectors indexed by nonnegative barycentric numerators of sum t/L
are distinct lattice points of tF. Their count is
\(\binom{t/L+d}{d}\), with defect exactly tD. Hence
\(A_t\gg(t+1)^d\) along the multiples of L.
The two nonnegative power-series bounds imply that the normalized
local function, as \(z\uparrow1\), is bounded above and below by
positive constants times \((1-z)^{-d-1}\); for the lower bound
use \(1-z^L\asymp1-z\). The verified rationality of the local
factor at fixed q now makes this a genuine pole of order d+1
with no cancellation. As \(z=q^{m+D-s}\) has nonzero derivative
at s=m+D, the order in s is the same. This gives the claimed
orders \(2k-1\) and \(M(2k-2)+1\).

## Scope and reproduction

The order here is that of the **local conjugacy-class zeta factor**,
not of a pole of the global Euler product. A rationality input for
local graphical factors appears in [Rossmann's graphical-group work](https://doi.org/10.1112/blms.12665);
the proof here uses the independently verified all-level forest formula.
Run `node verify-pole-order.js` to check the exhibited maximizing
vectors by an independent level-rank computation, and to enumerate all
531,441 weights for \(G_2\) at level 2. Exactly three attain its normalized
optimum. The general face and analytic pole-order claims are proved
above, not inferred from these finite tests.
