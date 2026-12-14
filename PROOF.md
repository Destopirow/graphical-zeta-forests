# Arbitrary-graph class counting by rooted forests

Research note, 14 December 2026. These are unconditional results from the stated inputs. The algebraic argument and exact certificates were independently reviewed. Original sources:

- Tobias Rossmann and Christopher Voll, *Groups, graphs, and
  hypergraphs: average sizes of kernels of generic matrices with support
  constraints*, https://torossmann.github.io/files/cico.pdf,
  Theorem E and Question 1.7 (§1.9); Theorem F and Question 1.8(i)–(iii)
  (§1.9). Their Question 1.8(i) asks whether the **global** abscissa
  \(\alpha(\Gamma)\) is always an integer; (ii) asks whether all real
  parts of **local** poles are half-integers, not necessarily integers;
  (iii) asks for a meaningful combinatorial formula for the graphical
  uniform rational functions generalizing their cograph formula.
- Tobias Rossmann, *Enumerating conjugacy classes of graphical groups
  over finite fields*, https://torossmann.github.io/files/csp.pdf,
  Theorem A/Corollary C at level one and explicitly open §8.4 at higher
  congruence levels for arbitrary graphs (in particular level two);
  §§8.1, 8.3 define the ordinary and refined rational functions.
- Lucrezia Prosperi, Oberwolfach Report 38/2025,
  https://ems.press/content/serial-article-files/52251#page=13,
  p. 2077 Questions 1–2, reiterates the minus/alternating case and asks
  about possible fan models beyond cographs. Our fan here is graph-specific,
  not a claim that the particular nested braid fan suffices.
- Carnevale–Prosperi–Rossmann https://arxiv.org/html/2612.16653v1,
  Dec. 10, 2026, solves prior NP-hardness question at level one and
  identifies eta with truncated scattering number. It does not give an
  all-level spanning-tree formula. First searches for a prior rooted-
  forest/maximum-tree solution and for a known nonintegral global
  abscissa did not find one; wording should stay provisional until
  full separate prior-art review.

## 1. Exact formula over any compact DVR

**Prior minor classification.** Rossmann and Voll, [*Ask zeta functions of joins of graphs*, Theorem 6.1 and Corollary 6.3](https://arxiv.org/html/2505.10263v1#S6), already establish the nonzero-minor description via animations, including the symmetric odd-cycle factors. The incidence scaling below is a short alternative derivation, not a priority claim for that classification. The additions are the explicit all-level count, the optimization/fan formulas, the positivity deduction and the certified pole/abscissa results. The same 2025 paper's Remark 12.2 explicitly leaves an analogous combinatorial formula for the alternating series unprovided.

Let \(G=(V,E)\) be a finite simple graph, \(n=|V|, m=|E|\).
For a compact DVR \(O\) with uniformizer \(\pi\) and residue cardinality
\(q\), write \(R=O/\pi^k\). The standard graphical group on \(R^V
\times R^E\) is a central extension with commutator on edge \(uv\)
given by \(x_u y_v-x_v y_u\), up to the harmless choice of signs.
For fixed \(x\), conjugacy classes are exactly cosets in \(R^E\)
of the image of the commutator map \(M_x:R^V\to R^E\).
Thus an image of cardinality \(q^r\) gives \(q^{mk-r}\)
conjugacy classes of size \(q^r\), for this vertex coordinate \(x\).
No use of division by \(2\), so residue characteristic 2 is included.

Set \(a_v=\min(v_\pi(x_v),k)\) and \(b_v=k-a_v\).
Lift \(x_v\) to a nonzero element of \(O\) of valuation \(a_v\);
if \(x_v=0\) in \(R\) take lift \(\pi^k\). This preserves the
commutator matrix modulo \(\pi^k\). Over the fraction field,
\[
 M_x=\operatorname{diag}_{uv\in E}(x_u x_v)\,
       B\,
       \operatorname{diag}_{v\in V}(x_v^{-1}),
\]
with \(B\) the ordinary signed edge-by-vertex incidence matrix.
For \(j\) rows and \(j\) columns, the corresponding minor of \(B\)
is nonzero exactly when the chosen edges are a forest and the chosen
columns are all non-root vertices of that forest, one omitted vertex in
each component. This follows from rank on each component, and from
leaf expansion for trees. Its value is \(+1\) or \(-1\) in that case.

Orient each selected tree away from its omitted root; allow all
unselected vertices as isolated rooted trees. Nonzero minors then
have valuation \(\sum_{u\to v} a_u\). If \(d_j\) is the minimum
valuation of a \(j\)-minor, Smith normal form gives
\(d_j=s_1+\cdots+s_j\) for sorted invariant exponents \(s_i\)
(and ignore larger \(j\) than the fraction-field rank). The image
length over \(R\) is
\[
 r(b)=\sum_i(k-s_i)_+=\max_j(kj-d_j)
     =\max_{F\text{ rooted spanning forest}}\sum_{u\to v\in F} b_u.
\]
This depends only on the valuation vector, even when some
coordinates of \(x\) are zero. Empty forest is permitted.

Indeed compute this maximum using only one ordinary maximum-weight
spanning tree: form the augmented graph \(G^*=G\vee K_1\) with extra
vertex \(*\), weight \(b_u+b_v\) on graph edge \(uv\), weight \(b_v\)
on \(*v\). Any augmented spanning tree gives a rooted spanning forest
after deleting \(*\), with roots its neighbors. In each component its
tree weight (including its root edge) is \(\sum_v b_v+\sum_{u\to v}b_u\)
by orienting away from the root. Hence \(M(b)=r(b)+\sum_v b_v\) for
the maximum augmented spanning tree weight \(M\), found by Kruskal.

Exactly \((q-1)q^{b_v-1}\) coordinate values give \(b_v>0\), and the
zero coordinate is the unique one giving \(b_v=0\). Thus the full
class-size polynomial at level \(k\), marked by the exponent of the
class size, is
\[
 C_{G,k}(q,U) =
 \sum_{b\in\{0,\ldots,k\}^V}
 (q-1)^{|\operatorname{supp} b|}
 q^{\,mk+\sum_v b_v-r(b)-|\operatorname{supp} b|}\,U^{r(b)} .
\]
Both factors preceding \(U\) have nonnegative exponents because
\(r(b)\le mk\) (at most \(|E|\) forest arcs, each of weight at most \(k\))
and \(\sum b_v\ge|\operatorname{supp}b|\). Therefore
\(C_{G,k}(X+1,U)\in\mathbb N[X,U]\) for all graphs, all \(k\).
This answers the class-counting version of Theorem E/Question 1.7;
it is even refined by conjugacy class size. The layer \(k=1\) matches
the published formulas; in particular \(d_1=\eta(G)\) in notation
below. This argument also applies to finite chain rings \(O/\pi^k\)
without any equicharacteristic assumption.

## 2. A finite rational combinatorial formula

Sum \(C_{G,k}(X,U)T^k\) over \(k\ge0\). Start with the pointed rational
cone \(0\le b_v\le k\). Cut it by the hyperplanes comparing the
edge weights \(b_v\) and \(b_u+b_v\) in \(G^*\), and include their
faces (or equivalently refine by the normal fan of the rooted-forest
outdegree polytope and the coordinate faces). On the relative
interior of each cone \(C\) the support of \(b\) is fixed and Kruskal
selects one fixed maximum tree if ties are consistently broken.
Hence \(r\) is a fixed integral linear form on \(C\).
If \(S\) is that support, each lattice point contributes
\((1-X^{-1})^{|S|}X^{mk+\sum b-r(b)}U^{r(b)}T^k\).
Sum over the finitely many relatively open cones. To evaluate any
one, choose a rational simplicial subdivision counted by relatively
open faces, and sum the finite monomials in a half-open fundamental
parallelepiped times the product
\[
 \prod_{\rho=(u_\rho,k_\rho)}
 \left(1-X^{mk_\rho+\sum (u_\rho)_v-r(u_\rho)}
           U^{r(u_\rho)} T^{k_\rho}\right)^{-1}
\]
over primitive rays. All superfluous artificial fan cuts contribute via
their own faces, so the cones' relative interiors do not double count.
This is an explicit finite combinatorial rational formula for the
full class-counting function, not just inferred uniformity.

For the ask-series notation, average \(|\ker A^-_G(y)|\) over all
edge coefficient vectors \(y\in R^E\). For each vertex vector \(x\)
the map \(y\mapsto A^-_G(y)x\) is the transpose of \(M_x\), up to signs.
A matrix and its transpose over \(R\) have the same Smith exponents,
so this inner kernel count is \(q^{mk-r(b)}\). After dividing by
\(q^{mk}\), the ask coefficient is \(q^{-mk}C_{G,k}(q,1)\).
Thus \(W^-_G(X,T)=\sum C_{G,k}(X,1)(X^{-m}T)^k\) in the
alternating-adjacency-matrix convention. This explicitly addresses the
minus function of Question 1.8(iii) and Prosperi's related question.
The plus/symmetric adjacency matrix is a different object, covered separately in [the supplement](SUPPLEMENT.md).

## 3. A seven-vertex certificate and nonintegral global abscissa

Write \(d(b)=\sum_v b_v-r(b)=2\sum_v b_v-M(b)\), and
\(d_k(G)=\max\{d(b): b\in\{0,\ldots,k\}^V\}\). Homogeneity
gives \(d_k\le kD\) for \(D=\max_{[0,1]^V}d\).
The coefficient at level \(k\) has degree exactly \(mk+d_k\)
by the above \(X\)-formula: each term is monic in \(X\) at its own
degree, which rules out cancellation at the leading degree.
In particular terms have positive values for \(q>1\).

The seven-vertex simple connected graph \(J\), with vertices \(0,\dots,6\),
has edge set
\[
\{01,12,13,04,14,24,25,06\}.
\]
At \(b=(1,1,1,2,1,2,2)/2\), the augmented graph has just three
edges of weight \(3/2\), namely 13, 25 and 06, and every other
edge has weight at most 1. Its spanning tree has 7 edges, so
\(M(b)\le 3(3/2)+4=17/2\), giving \(d(b)\ge 10-17/2=3/2\).
For an exact independent upper certificate, two valid rooted forests
have these arrays of parents, where \(-1\) denotes a root:
\[
(1,3,4,-1,0,2,0),\qquad(6,3,4,-1,1,2,-1).
\]
Their outdegree vectors are \((2,1,1,1,1,0,0)\) and
\((0,1,1,1,1,0,1)\). Average them. Since \(r\) is the maximum
forest weight, for all \(b\in[0,1]^7\),
\[
 d(b)\le b_5+b_6/2 \le 3/2.
\]
They give the matching upper bound and certify \(D=3/2\). At \(k=1\),
\(d_1\le\lfloor 3/2\rfloor=1\) integrally, and setting all weights to one
gives \(n-(n-1)=1\), since \(J\) is connected. At \(k=2\), the integer
vector \(2b\) above gives \(d_2=3\) by homogeneity. Do **not** use the
early heuristic "global abscissa \(m+D+1\)": the primitive optimizing
ray is at level \(k\ge2\), so its prime-divergence threshold adds \(1/k\),
not 1. The global threshold must account for low levels separately.

Take \(H=J\sqcup J\). Then \(m=16,n=14,D=3,d_1=2,d_2=6\) because
forests and their objectives split freely by components. Over
\(\mathbb Z\), write its global class-counting zeta as the Euler
product over primes \(p\) with factor
\(1+\sum_{k\ge1} C_{H,k}(p,1)p^{-ks}\). It arises from Chinese
remaindering and multiplicativity of class counts on finite direct
products. For real \(s>39/2\), the \(k=1\) contribution at \(p\)
is at most \(2^{14}p^{18-s}\), and the \(k\ge2\) contribution is at
most \(\sum_{k\ge2}(k+1)^{14}p^{(19-s)k}\).
The latter is at most a constant depending on \(s\) times
\(p^{-2(s-19)}\), uniformly in \(p\ge2\). Both are summable over
primes. This gives absolute convergence (nonnegative coefficients).

At \(s=39/2\), the single \(k=2\) term for the pair of integer vectors
above contributes exactly \((1-p^{-1})^{14}p^{-1}\) to each corresponding
local sum. Multiplicativity and positivity imply divergence already from
the distinct \(p^2\) terms in the global Dirichlet series, by divergence
of the reciprocal primes. Thus
\[
 \alpha(H)=39/2,
\]
a negative answer to the global integrality question 1.8(i).
A single \(J\) has global abscissa 10 (its \(k=1\) contribution already
forces this; the \(k=2\) ray ties it); \(H\)'s \(k=1\) prime
threshold is 19, strictly less than its \(k=2\) threshold \(39/2\).

The rightmost **local** pole for a fixed residue cardinality of \(J\)
has real part \(8+D=19/2\): the series radius in \(T\) is \(q^{-19/2}\)
by the uniform upper bound and the exact scaling witness at every
even \(k\). One may see the positive real pole directly by retaining
those terms, which yield a divergent geometric series as
\(T\uparrow q^{-19/2}\), and using rationality above. This local
value is a half-integer, therefore does **not** settle Question
1.8(ii). The exact non-half-integer example answering Question 1.8(ii) is in [the supplement](SUPPLEMENT.md).
