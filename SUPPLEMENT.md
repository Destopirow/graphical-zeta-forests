# Supplements: local 55/3, W-plus, and exact spectral bounds

## 4. A local pole not a half-integer

Use the 11-vertex graph L on 0,...,10 with edge set
\[
 \{01,23,35,45,16,36,56,27,37,18,58,29,39,59,89,
 3\!-\!10,8\!-\!10\}.
\]
It is connected and has \(m=17\). For \(c=(3,1,3,1,3,1,2,3,2,2,3)\)
the augmented graph's threshold ranks (one for each integer
weight threshold 1 through 6) are
\[
 11,\ 11,\ 11,\ 7,\ 3,\ 1.
\]
For thresholds 1, 2, 3 it is connected. At 4 the components
are \(\{0,1\},\{4,5\},\{6\},\{2,3,7,8,9,10\},\{*\}\).
At 5 the only nonsingleton components are \(\{2,7,9\},\{8,10\}\);
at 6 the only surviving edge is 27. By threshold integration, or
Kruskal summation, \(M(c)=11+11+11+7+3+1=44\). Since \(\sum c=24\),
we have \(\delta(c/3)=4/3\).

A certificate of the matching upper bound uses the following rooted
forests, each row giving the 11 parents, and - denotes a root:
\[
\begin{array}{rrrrrrrrrrr}
- &0&9&7&-&4&1&2&10&5&3\\
- &0&9&6&5&6&1&2&10&8&3\\
- &0&9&6&5&8&1&2&10&8&3.
\end{array}
\]
One can check each non-root parent edge is present in L and no parent
loop exposes a directed cycle. Their outdegree vectors sum to
\((3,3,3,3,1,3,3,1,3,3,3)\). Thus for every \(b\in[0,1]^{11}\),
\(\delta(b)\le 2(b_4+b_7)/3\le4/3\).
Therefore \(D=4/3\), so the rightmost positive real local pole
for each fixed residue cardinality is at \(17+D=55/3\).
The argument is identical to Section 3 of PROOF.md, using a lower
geometric series supported on levels divisible by 3.
This is a negative answer to Rossmann–Voll Question 1.8(ii).
There is no dependence on numerical optimization for this assertion.
Since \(\delta\) is concave and positively homogeneous it is
superadditive. At level one the all-ones vector gives defect 1
in a connected graph; combining copies of \(c\) with one or two
copies of the all-ones vector and applying the bound proves
\(d_k(L)=\lfloor4k/3\rfloor\) for all \(k\). The same reasoning gives
\(d_k(J)=\lfloor3k/2\rfloor\) with J from PROOF.md.

Three disjoint copies of L have global abscissa \(166/3\).
Here \(m=51,D=4,d_1=3,d_2=6,d_3=12\), so the controlling global
ratio is \(51+(12+1)/3=166/3\); the ratios for levels 1 and 2
are \(55\) and \(54.5\), and at levels \(\ge4\) they are at most
\(55.25\).

If a connected fractional global example is desired, take the two vertex-
disjoint copies of J from PROOF.md and add an edge joining their vertices
labeled 0 in the respective copies. At level two, in each copy's
augmented graph at its witness \((1,1,1,2,1,2,2)\), the subgraph of
edges of weight at least 2 is connected: all original graph edges
have weight at least 2, and the star edges to vertices 3,5,6 have
weight 2. With the common star, therefore the added real graph edge
of weight 2 does not increase the maximum tree weight. Hence \(d_2=6\)
also in the connected graph and other \(d_k\)'s can only be smaller
than for the disjoint union. Counting the extra graph edge (\(m=17\))
gives global abscissa \(41/2\).

## 5. The positive adjacency series

As in the alternating case, the nonzero-minor description (including the powers of 2) is already in [Rossmann–Voll, Theorem 6.1(ii)](https://arxiv.org/html/2505.10263v1#S6). The short incidence proof is provided for completeness. Here we use it to obtain the explicit fixed-level formula, weight-comparison fan, and valuation penalties.

Rossmann–Voll define the positive adjacency representation in §1.4
by the matrix entry \(y_{uv}\) counted symmetrically for a nonloop edge;
a loop provides a single diagonal variable \(y_{vv}\) (not \(2y_{vv}\)).
Theorem A(iii) defines the uniform \(W^+_G\) for odd residue
characteristic only. Question 1.8(iii) uses both superscript signs.
A simple graph suffices for the stated question, but the construction
below allows loops. Repeated parallel adjacency generators, if the
graph presentation includes them, are only one coordinate for each
matrix support position.

For a fixed vertex vector \(x\), use double counting exactly as for
the minus case, replacing signed incidence by signless incidence.
A nonloop row has two 1's; a loop row is a single unit. The
row factor for a loop at \(v\) is \(x_v^2\), giving the correct
entry \(x_v\) after column scaling. Let \(K\) be the fraction
field of the discrete valuation ring. A square submatrix of the
(unweighted) signless incidence matrix has nonzero determinant over
\(K\) precisely when each nontrivial row component is of one of
these forms:

1. a tree, with all but one column (its root) present;
2. a full-column unicyclic component whose unique cycle is a loop;
3. **if \(\operatorname{char}K\ne2\)**, a full-column unicyclic
   component whose unique cycle is an ordinary odd cycle of length
   at least three.

Here a loop is the single diagonal generator and is not a doubled
ordinary cycle. The criterion concerns the signless incidence factor;
variable-weighted minors can additionally vanish under specialization.

Indeed a connected component on \(h\) vertices has at least \(h-1\)
rows. For a nonzero square minor each component must have as many
selected rows as columns, with at most \(h\) columns; hence it is a
tree or unicycle. Trees give determinant \(\pm1\) by leaf expansion
towards the omitted column. A unicycle strips off its leaves by unit
pivots and its remaining ordinary cycle determinant is
\(\pm(1-(-1)^\ell)\) for cycle length \(\ell\); a loop has determinant
\(\pm1\) by the actual diagonal generator. Thus ordinary even cycles vanish
in every characteristic and ordinary odd cycles contribute
\(\pm2\), which vanishes exactly when \(K\) has characteristic 2.
In mixed characteristic \((0,2)\) the ordinary odd-cycle determinant
does not vanish over \(K\): it has positive valuation \(v_\pi(2)\).
Tree and loop determinants are units in all characteristics. Over
the integers the determinant of a structurally admissible block
minor is thus \(\pm2^{o(P)}\); over \(K\) it additionally vanishes
if \(\operatorname{char}K=2\) and \(o(P)>0\).

Orient each tree away from its omitted root and each odd unicycle
cyclically with the remaining edges directed away from that cycle.
Use \(\mathcal P_+\) for the combinatorial family that includes trees,
loops, and ordinary odd cycles, with isolated root vertices allowed;
the valuation convention below restricts it in fraction characteristic 2. Let \(o(P)\) count odd cycles of length at
least three (loops do not count). The same Smith-minor calculation gives
\[
 r_+(b;e)=\max_{P\in\mathcal P_+}
   \left(\sum_{u\to v\in P} b_u-e\,o(P)\right),\qquad e=v_\pi(2).
\]
This defines \(r_+(b;\infty)\) by omitting positive-\(o(P)\) terms
when \(\operatorname{char}K=2\). In odd residue characteristic \(e=0\).
The exact positive-ask level coefficient, from summing over \(x\) and
dividing by the cardinality of the coefficient-matrix space, is
\[
 \sum_{b\in\{0,\ldots,k\}^V}
 (1-X^{-1})^{|\operatorname{supp}b|}
 X^{\,\sum b_v-r_+(b;0)} .
\]
For fixed mixed residue characteristic 2 one can replace 0 by \(e\)
in this expression. Across all DVRs with residue characteristic 2,
\(q\) alone is insufficient: mixed-characteristic rings can have
different finite \(e\), while equal characteristic 2 gives \(e=\infty\)
(the authors’ original Remark 6.18 exhibits failure of uniformity
already for a triangle).

At \(e=0\) this maximum has a greedy weighted-basis realization.
Use the real-edge signless incidence rows, augmented by the \(n\)
unit rows \(e_v\) serving as root markers. Give real edge \(uv\)
weight \(b_u+b_v\) (loop \(2b_v\)) and marker \(e_v\) weight \(b_v\).
A basis of this fixed linear matroid corresponds exactly to the
above components, each rooted tree supported by its one appropriate
marker. Its total weight is \(\sum b_v\) plus the pseudoforest
tail-weight. Greedy maximum-weight matroid basis and the same
weight-comparison fan therefore yield a finite rational combinatorial
formula for \(W^+_G(X,T)\) as well as for \(W^-_G(X,T)\).
In the loopless equicharacteristic-2 case the plus and minus matrices
coincide exactly. This calculation is about the authors' \(W^\pm\),
not the reflexive-support unconstrained \(W^\sharp\) of Rossmann–Voll,
arXiv:2505.10263v1, §12. In that paper Remark 12.2 explicitly says
that an analogous combinatorial formula for \(W^-\) was unprovided.

## 6. General global formula and rightmost local pole order

For a finite simple graph in the alternating graphical-group setting
of [the main proof](PROOF.md), the global (over Z) abscissa is
\[
  \alpha(G)=m+\max_{k\ge1}\frac{d_k(G)+1}{k}.
\]
For every k, a maximizing vector gives a term at least
\((1-q^{-1})^n q^{mk+d_k}\) for any residue \(q\), which gives
the lower bound by the prime sum (for that fixed k). If \(s\) exceeds
the indicated supremum by \(\epsilon>0\), then an upper bound
for the k-th contribution is \((k+1)^n q^{-1-\epsilon k}\);
summing over levels and primes proves convergence. The maximum is
attained: the rational polyhedral maximizer of \(\delta\) supplies a
some-level ratio exceeding \(D\), while \(D+1/k\to D\) bounds
the large-level ratios. More constructively, form the finite rational
cones from Section 2 of PROOF.md and take the union of any finite
integer Hilbert generating sets of their closed lattice semigroups.
The maximum is over \((b,k)\) in that finite union, since within
one cone \(\delta\) is linear and
\((\sum\delta(b_i)+1)/\sum k_i\le\max_i(\delta(b_i)+1)/k_i\).

Let \(P=\{b\in[0,1]^V:\delta(b)=D\}\), the rational max-defect
polytope, with affine dimension \(p\). The positive real rightmost
local pole at \(s=m+D\) has order exactly \(p+1\) for every fixed q.
For completeness, on the cube a finite triangulation making
\(\delta\) linear on each simplex proves
\(D-\delta(x)\ge c\,\operatorname{dist}(x,P)\) for some \(c>0\):
the linear gap is at least the smallest positive vertex gap times
the total barycentric weight of non-optimal vertices, and the distance
is at most the cube diameter times that weight when a simplex has
optimal vertices. If a simplex has none, the minimum gap is already
positive. If the gap is identically zero, take \(P=[0,1]^V\) and
the claimed inequality is trivial.
For integer b in the level-k cube multiply this bound by k.
The number of lattice points within distance t of \(kP\) is
\(O((k+1)^p(t+1)^n)\) by covering \(kP\) in its p-affine plane
by unit boxes. Summing the geometrically discounted layers hence
bounds the normalized coefficient \(q^{-(m+D)k}C_{G,k}(q,1)\)
above by \(O((k+1)^p)\).
On all levels divisible by a common denominator of \(P\), Ehrhart
counting of \(kP\) is \(\Omega((k+1)^p)\), and their weights are
at least \((1-q^{-1})^n\), giving the matching lower bound on this
subsequence. As \(T\) approaches \(q^{-(m+D)}\) from below, the
two polynomial-geometric sum bounds give growth of exact order
\((1-q^{m+D}T)^{-p-1}\). Since the series is rational, the claimed
pole order follows. This is not an assertion that every possible
nonleading pole occurs or that denominators outside the examples
have all been classified.
