# Compatible Frobenius splitting of diagonal lcm-closed maximal DFIs

Research preprint, 14 December 2026 · MSC 13A35, 13C40, 13P10

**Abstract.** Let $X$ be a generic $r\times n$ matrix over a field $k$, with columns given a fixed order and with at least one selected facet. If its maximal-minor determinantal facet ideal is lcm-closed for the corresponding diagonal order, it is Knutson for an explicit product of consecutive-window minors, and is compatibly Frobenius split in positive characteristic over any field. The same conclusion holds for closed simplicial complexes in the sense of Benedetti–Seccia–Varbaro, Definition 29, and for all maximal-minor diagonal Gröbner bases by the companion theorem. The components used in the construction can share columns: it is the disjointness of their diagonal variables that matters.

**中文摘要。** 对角项序下满足 lcm-closed 的最大子式面理想，其商环在任意正特征域上都可作 Frobenius 分裂；本文显式构造分裂并证明这些理想属于 Knutson 族。不同分量可以共用列，只需其对角首项不共用变量。结果也涵盖 Benedetti–Seccia–Varbaro 所定义的 closed 复形的最大子式理想。

**Keywords:** Frobenius splitting, F-purity, Knutson ideals, determinantal facet ideals, lcm-closed, maximal minors, closed simplicial complexes, Benedetti–Seccia–Varbaro Remark 83, disjoint diagonal support.

## Connection to the open question and prior art

Benedetti–Seccia–Varbaro [arXiv:2101.09243v2, Remark 83 (PDF p. 35)](https://arxiv.org/pdf/2101.09243v2) explicitly asked about the F-purity of lcm-closed and closed DFIs after explaining the unit-interval case. The already known unit-interval case follows from Seccia [arXiv:2101.06496, Theorem 2.1 and Corollary 2.4](https://arxiv.org/pdf/2101.06496), whose canonical full-matrix diagonal product includes consecutively indexed maximal minors and boundary minors. This note shows how **components of a possibly non-unit-interval complex** glue, disjoint in diagonal variables rather than necessarily in columns, and supplies an explicit smaller splitting polynomial. We answer the diagonal maximal-minor scope of Remark 83 (hence including the diagonally closed class), not arbitrary non-diagonal orders, nor generally the nonmaximal $r$-DFIs. In particular we do not infer F-purity from a squarefree initial ideal alone (see BSV Remark 80).

## 1. Order structure of the clique components

The lcm-closed condition implies the natural diagonal GB by Almousa–VandeBogert [arXiv:2006.14434v4, Definition 2.10 and Theorem 2.15](https://arxiv.org/html/2006.14434v4). The only additional input for the lcm-closed theorem here is the **one-extra-column** elementary syzygy lemma: two retained aligned facets (their diagonals share a variable) on $r+1$ columns force the full $r$-clique. Its short Hilbert–Burch proof is in the [one-extra-column note](DFI-DIAGONAL-ONE-EXTRA-COLUMN.md). Thus the deep all-rank local span result is unnecessary for this input.

A maximal clique $C$ absorbs: if a facet has $r-1$ columns in $C$ and one column $z$ strictly inside the span of $C$, then $z$ is in $C$. For $r\ge3$ this is the exchange argument from the one-extra-column closure: if the $r-1$ points meet both sides, compare the facet with the one obtained by swapping $z$ for any $w\in C$; these align, making the whole exchanged union a clique. For a one-sided set take $w$ on the other side first. Mixed sets connect by one-element exchanges and each one-sided set is adjacent to one of them, giving $C+z$ if $z$ were outside. For $r=2$, using a neighbor in $C$ on the opposite side of $z$ connects $z$ to both sides by the triangle rule. Rank 1 is a variable ideal and immediate.

Join two distinct maximal cliques by an edge if their intersection has at least $r$ columns, i.e. contains a facet. If $C,D$ are adjacent, they have matching vertex sets in the overlap of their spans: any vertex there from $D$ together with $r-1$ common points is a facet and thus belongs to $C$ by absorption (a span endpoint is already in its own clique). Likewise in the other direction. Their spans cannot be nested, as then the smaller-span clique is contained in the other one. Therefore adjacent cliques have their two endpoints in strict simultaneous order.

In any shortest path of these clique edges, endpoint order moves in a single direction. Otherwise take a consecutive triple $A,B,C$ with a local maximum or minimum at $B$. At a local maximum $B$ is right of both. If $\max A\le\max C$, the $r$ or more points of $A\cap B$ lie in the common spans of $B,C$ and thus in $C$. If $\max C\le\max A$, use $B\cap C$ instead. In either case $A,C$ are adjacent and shorten the path. Reverse the column order for a local minimum. Consequently for any clique $C$ and any column $y$ in the vertex union of its component lying in $\operatorname{span}(C)$, take a clique $D$ containing $y$ and a shortest (monotone) path to it. Every span on this path contains $y$, because the two endpoints move monotonically, so the agreement on consecutive overlaps implies $y\in C$. Each maximal clique is therefore an interval **in its own component's ordered vertex union** $A=(a_1<\cdots<a_t)$.

Distinct cliques in a component can be sorted strictly by both endpoints. Each consecutive pair in that order has intersection of size at least $r$; otherwise every cross pair for the cut at that index would have an interval intersection no larger, contrary to connectedness. Thus every consecutive $r$-window of $A$ is a facet: take the clique with largest left endpoint at or before the start of the window; if the next clique starts later, its overlap of length at least $r$ makes the current clique extend beyond the desired window. If there is no next clique it extends to the last vertex of $A$.

Finally two facets on different clique components have **coprime diagonal monomials**. If not, choose maximal cliques containing them in their respective components. Neither facet can be in the intersection, as those cliques share fewer than $r$ columns, and the lcm-closed clause would force a facet in their intersection, contradiction.

## 2. Explicit product, Knutson family, and Frobenius map

For a clique-component vertex union $A=(a_1,\ldots,a_t)$ define
$$
F_A=\prod_{j=1}^{t-r+1}[a_j,\ldots,a_{j+r-1}],\qquad F=\prod_A F_A .
$$
All the displayed factors are selected. Inside one component, consecutive-window diagonal monomials have disjoint support: the variable in row $i$ is $x_{i,a_{j+i-1}}$, never repeated as $j$ varies. Across components their supports are disjoint by the previous paragraph, even if the column sets intersect. Thus the monic leading monomial $L$ of $F$ is squarefree.

Write $K_C=I_r(X_C)$ for the generic full maximum-minor prime on a maximal clique $C$. It has height $h=|C|-r+1$. Since $C$ is an interval of its component, exactly $h$ of the consecutive-window factors are the windows contained in $C$. The ideal generated by these $h$ factors has height $h$ because their leading terms are pairwise coprime (the Koszul criterion, or the ideal is a complete intersection of monomials after diagonal degeneration). It is contained in $K_C$, which is therefore a minimal prime over it. Each factor's principal ideal belongs to the Knutson family $\mathcal C_F$ by colon of $(F)$ by its complementary product. The family is closed under sums and taking minimal primes (Seccia, Definition 1 and Remark 1; compare the same-height extraction in her Lemma 2.2), so $K_C\in\mathcal C_F$, hence the DFI $\sum_C K_C$ belongs to $\mathcal C_F$. This last operation is a **sum**, not an intersection.

Here is a direct splitting, valid over any positive-characteristic field without an F-finiteness assumption. For a maximal clique $C$, $F\in K_C^h$ from the preceding factors. In the regular local ring $R_{K_C}$ the maximal ideal has $h$ generators; every monomial of degree $h(p-1)+1$ in these generators contains a $p$-th power. Thus
$$
 F^{p-1}K_C R_{K_C}\ \subseteq\ K_C^{[p]}R_{K_C}.
$$
The ideal $K_C^{[p]}$ is $K_C$-primary: the polynomial ring $R$ is free over $R^p$ for any field, using a $k^p$-basis of $k$ and exponent residues. The quotient by $K_C^{[p]}$ is free over the domain $R^p/\{a^p:a\in K_C\}$, so multiplication by $a^p$, and hence by $a$, is injective whenever $a\notin K_C$. Its radical is $K_C$. We can descend the local containment to $F^{p-1}K_C\subseteq K_C^{[p]}$. Consequently $F^{p-1}J\subseteq J^{[p]}$ for $J=\sum_C K_C$, since Frobenius powers commute with sums.

Let $N$ be the number of variables and let $h_0=\prod_{x_i\nmid L}x_i^{p-1}$. The leading term of $g=h_0F^{p-1}$ is $(x_1\cdots x_N)^{p-1}$ with coefficient 1. Since $g$ is homogeneous of total degree $N(p-1)$, this is the only term whose exponents are all $p-1$ modulo $p$. For a chosen $k$-linear functional $\lambda:F_*k\to k$ with $\lambda(F_*1)=1$, use the standard trace-like $R$-linear map $\phi:F_*R\to R$ defined by
$$
 \phi\bigl(F_*(a x^{p\alpha+(p-1)\mathbf1})\bigr)
   =\lambda(F_*a)x^\alpha,
$$
zero on the other exponent classes. Then $F_*u\mapsto\phi(F_*(g u))$ sends $F_*1$ to 1 and sends $F_*J$ into $J$ because $gJ\subset J^{[p]}$. This gives an explicit compatible global Frobenius splitting of the quotient. The statement with a natural diagonal GB in place of lcm-closedness follows from the [companion all-rank theorem](DFI-DIAGONAL-LCM-ALL-RANKS.md). The [extension to smaller minors](DFI-DIAGONAL-R-MINORS-SPLITTING.md) uses the stronger, all-row-subsets lcm-closed hypothesis.

## 3. Closed complexes and an example beyond the unit-interval case

For a labeling satisfying Benedetti–Seccia–Varbaro's Definition 29 of closedness, the two ingredients of §1 hold directly. The closure of an aligned pair to its full union implies the one-extra-column rule. Moreover, if facets from different clique components had a common diagonal variable, their union would be a clique. A maximal clique containing that union shares a facet with each original clique, putting both in the same component, a contradiction. The construction and conclusion therefore apply to closed maximal-minor DFIs without using the all-rank converse.

For a concrete non-unit-interval example, take the maximal minors on column sets $124,347,456$. The three cliques share column $4$, but in rows $3,2,1$ respectively, so the diagonal leading monomials are pairwise coprime. No relabeling makes the complex unit-interval. Indeed, the three maximal cliques, all of size three, would have to become intervals with pairwise intersection exactly the same singleton. Among three distinct equal-length intervals with nonempty common intersection, the middle interval in the order of their left endpoints shares more than this singleton with one of the extremes. The product $[124][347][456]$ gives the splitting construction nonetheless.
