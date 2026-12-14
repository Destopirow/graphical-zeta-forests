# Additional graphical-zeta results: complementary pairs and path polytope

## 7. Negative answer to Rossmann–Voll Question 10.2 (complements)

Rossmann–Voll, *Groups, graphs, and hypergraphs*, §10.1
(https://torossmann.github.io/files/cico.pdf, PDF page 109),
Question 10.2 asks whether an involution on rational functions could map
\(W_G^-\) to \(W_{\bar G}^-\) for all simple graphs. Even determination
of the latter from the former would be necessary. The adjacent
Question 10.1 (joins) was already answered in Rossmann–Voll,
[*Ask zeta functions of joins of graphs*, arXiv:2505.10263v1](https://arxiv.org/html/2505.10263v1),
Theorem A. We use that established theorem; we do not claim a new
solution to Question 10.1. The cograph case suffices and was already
proved by the older Proposition 8.4.

Let \(E_j\) denote an edgeless j-vertex graph and \(K_j\) the
complete one. Write \(\sqcup\) for disjoint union and \(\vee\) for join:
\[
 A=E_3\vee(K_2\sqcup K_3),\qquad
 B=(K_2\sqcup K_2)\vee(E_2\sqcup K_2).
\]
Both have 8 vertices and 19 edges. We prove \(W_A^-=W_B^-\) and
\(W_{\bar A}^-\ne W_{\bar B}^-\), so there is no such map, even
restricted to cographs nor repaired by specifying n,m separately.

For \(K_j\) the root-forest weight is \((j-1)\max b\): use a spanning
star rooted at a maximum-weight vertex. Counting vectors by the max
level gives its kth ask coefficient
\[
 a_j(k)=1+(1-X^{-j})\sum_{t=1}^k X^t
       =L_j X^k+1-L_j,\qquad L_j=1+X^{-1}+\cdots+X^{1-j}.
\]
An edgeless \(E_j\) has coefficient \(X^{jk}\).
For disjoint union the level coefficients multiply. Write
\(F_G(T)=(1-T)(1-XT)W_G^-(X,T)\). For the join of \(G_1,G_2\) of
orders \(n_1,n_2\), the established formula is
\[
 F_{G_1\vee G_2}(T)=
 X^{1-n_1-n_2}T-1+ F_{G_1}(X^{-n_2}T)+F_{G_2}(X^{-n_1}T).
\]
Thus it suffices to compare the two child summands, which have k=0
coefficient 2 on both sides. At k=1 both give
\(z+2z^2-z^3-3z^4-2z^5+z^6\) with \(z=X^{-1}\), by substituting
\(a_{K_j}(1)=X+1-X^{1-j}\).
For \(k\ge2\), a term \(c_j X^{jk}\) in the coefficient of \(W_G^-\)
gives \(c_j(1-X^{-j})(1-X^{1-j})X^{jk}\) in the coefficient of
\(F_G\). This is zero for \(j=0,1\). Hence the two child sums on
both sides are combinations of only \(X^{-k}\) and \(X^{-2k}\).
Apart from a common \(1-X^{-2}\), their coefficients are:
\[
\begin{array}{c|cc}
 &X^{-k}&X^{-2k}\\ \hline
 A&L_2L_3(1-X^{-1})&1-X^{-3}\\
 B&L_2(1-X^{-3})&(L_2^2+1-L_2)(1-X^{-1}).
\end{array}
\]
Both pairs agree because \(L_3(1-X^{-1})=1-X^{-3}\) and
\(L_2^2+1-L_2=L_3\). This proves exact equality.

The complements are \(K_3\sqcup K_{2,3}\) and
\(K_{2,2}\sqcup(K_2\vee E_2)\), respectively. At \(X=2\) their
first level coefficients, from the support formula for a vector over
\(\mathbb F_2\), are
\[
 (11/4)(71/16)=781/64,\qquad(29/8)(13/4)=754/64.
\]
For verification, the support of a vector in \(K_{s,t}\) is either
empty, nonempty in one part, or nonempty on both. Its ask average
is therefore \(1+(2^s-1)2^{-t}+(2^t-1)2^{-s}
 +(2^s-1)(2^t-1)2^{-(s+t-1)}\). In the diamond \(K_2\vee E_2\)
the three nonempty supports only in \(E_2\) have image exponent 2,
and the other twelve nonempty supports have image exponent 3,
so its average is \(13/4\).

The 8-vertex pair was discovered by finite fingerprints over two
inputs X, but the proof above uses no finite fingerprint or presumed
rational-function identity. No minimality assertion is made.
A targeted literature search found the original open question and the settled adjacent join question, but did not find an earlier answer to 10.2. This is not a completeness or minimality claim.

## 8. A graph-theoretic meaning of the leading local pole (Question 1.9)

Let \(\mathcal F(G)\) be the convex hull of characteristic vectors
of (undirected) forests of G. Then the defect maximum introduced in
PROOF.md is
\[
 D(G)=|V(G)|-\max\{\textstyle\sum_e x_e:
       x\in\mathcal F(G),~\sum_{e\ni v}x_e\le2~\text{for all }v\}.
\]
This is the path-partition relaxation obtained by intersecting the
graphic forest polytope with the ordinary degree-two inequalities.

**Proof.** Write \(P\) for the outdegree polytope of rooted forests.
By minimax on compact polytopes,
\[
 D=\max_{b\in[0,1]^V}\min_{p\in P}(1-p)\cdot b
   =\min_{p\in P}\sum_v(1-p_v)_+.
\]
Equivalently maximize the aggregate mass of parent arcs under both
mean-indegree and mean-outdegree at most 1. Indeed a rooted-forest
mixture with mean outdegree exceeding 1 at some vertex can independently
thin all its outbound arcs by the same factor; deletion preserves
the rooted-forest condition, and clipping mean outdegrees to 1 does
not change the displayed objective. Forgetting arc directions projects
a feasible mixture to the forest polytope with mean degree at most 2.
Conversely, given such an undirected x, assign mass \(x_e/2\) in
each direction of edge e. The resulting vector lies in the forest
polytope of the bidirected multigraph (opposite arcs are two
parallel copies of their common underlying edge), and in the
partition matroid polytope selecting at most 1 arc with any given head.
By Edmonds's matroid-intersection polytope theorem it lies in the convex
hull of common independent sets. These sets are precisely the rooted
forests oriented away from their roots: no undirected cycle and each
vertex has at most one parent. Its average outdegree too is at most 1
and its total weight is \(\sum_e x_e\). This proves equality.

Consequently the leading local pole \(m+D(G)\) refines both the
scattering bound and path partition number to the fractional problem
\(\eta(G)\le D(G)\le\operatorname{pathpart}(G)\). The first inequality
also follows from the cube and its {0,1} vertices. The second follows
by taking an integral maximum linear forest (a union of paths and
isolated vertices). In particular a traceable graph has D=1 (and
more generally a connected graph has D=1 exactly when its fractional
spanning-tree polytope contains a point of mean degree at most 2).
This answers one concrete part of Rossmann–Voll Question 1.9, not a
classification of nonleading poles or of possible denominators.
