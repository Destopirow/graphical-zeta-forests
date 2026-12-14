# Binomial edge ideals with triangle-free complement, in every characteristic

Research note, 14 December 2026. Extends the [girth-at-least-five theorem](GIRTH-FIVE-COMPLEMENTS-F-PURITY.md) and [odd-antihole result](ODD-ANTIHOLES-F-PURITY.md). The characteristic-two equivalence below is for the triangle-free-complement class. The further substitution and paw-free conclusions concern odd characteristic.

**Theorem.** If \(G\) has independence number at most two (equivalently, its complement \(H\) is triangle-free), then its binomial-edge-ideal quotient is \(F\)-pure over every field of odd characteristic. In characteristic two it is \(F\)-pure exactly when \(H\) is bipartite. In particular, every odd antihole of length at least five is pure precisely in odd characteristic, answering the positive family in LaClair–McCullough §11. Furthermore, the odd-characteristic conclusion holds for the entire substitution closure of the cocomparability graphs and the graphs of independence number at most two, and in particular whenever \(H\) is paw-free (no induced triangle with one pendant edge).

## 1. A sufficient signed ranking condition

For a vertex set \(V\), let \(k[\mathfrak S(V)]\) be the free vector space on total orders, with marginal \(R_U^V\) given on each order by restriction to \(U\). Call an order on \(U\) block-respecting if every connected component of \(G[U]\) is an interval. The condition is the existence of a weight vector \(w\in k[\mathfrak S(V)]\) of total mass one whose \(U\)-marginal has support in block-respecting orders, for all \(U\subseteq V\). This is a signed coefficient condition, not a nonnegative probability assertion.

Write \(a=p-1\), \(D_{ij}=X_iY_j-Y_iX_j\), and for \(\pi=(i_1,\ldots,i_n)\) take
\[
F_\pi=(Y_{i_1}D_{i_1i_2}\cdots D_{i_{n-1}i_n}X_{i_n})^a.
\]
For the empty list set \(F_\emptyset=1\). Each column has total degree \(2a\). Expansion of a bracket to power \(a\) has coefficient one on each term, since \((-1)^t\binom{p-1}{t}=1\) in characteristic \(p\). With \(t\in[0,a]\) the exponent of the left column's \(Y\) in each expanded bracket, the \(Y\)-offset from \(a\) in a column is \(t_{\rm out}-t_{\rm in}\), with external \(t=0\). Hence extracting \(X_i^aY_i^a\) in all omitted columns \(i\notin U\) gives exactly \(F_{\pi|U}\): the bracket parameters are constant across omitted runs, and zero on the two external runs. The all-balanced coefficient in each \(F_\pi\) is one.

Let \(P_S=(X_i,Y_i:i\in S)+\sum_C I_2(C)\) be a minimal prime of \(J_G\), with \(C\) the vertex sets of the components of \(G[U]\), \(U=V\setminus S\); \(I_2(C)\) is the full 2-row minor ideal, of height \(|C|-1\). This standard radical minimal-prime description is Herzog–Hibi–Hreinsdóttir–Kahle–Rauh, as quoted in LaClair–McCullough Prop. 2.4 (for disconnected \(G\) one can apply it separately to the original components). In \(R/P_S^{[p]}\) the terms of \(F_\pi\) in omitted columns vanish unless each such column is balanced, since its degree is \(2a\); thus the image of \(\sum w_\pi F_\pi\) is the image of \((\prod_{i\in S}(X_iY_i)^a)\sum_\tau (R_U^Vw)_\tau F_\tau\).

If \(\tau\) is block-respecting, its bracket product contains \(|C|-1\) consecutive internal brackets from each \(I_2(C)\); transition brackets are just additional factors. Including the omitted-column monomials supplies
\[
\bigl(2|S|+\sum_C(|C|-1)\bigr)a=a\operatorname{ht}(P_S)
\]
factors from \(P_S\), counted with multiplicity. For any prime \(P\) of height \(h\) in this polynomial ring, \(P^{ha}\subseteq(P^{[p]}:P)\): the regular local ring at \(P\) has \(h\) maximal-ideal generators and \(ha+1\) factors force some exponent to be at least \(p\); contract, since \(P^{[p]}\) is \(P\)-primary. The latter follows from flatness of Frobenius (Kunz) preserving associated primes under flat base change, or directly over the prime field: the polynomial ring is free over its p-th-power subring with a bounded-exponent monomial basis; modulo \(P^{[p]}\), any \(s^p\) for \(s\notin P\) acts injectively on the module over the domain of p-th powers of the quotient. Thus so does s. Thus the weighted polynomial is in \((P_S^{[p]}:P_S)\), in particular in \((P_S^{[p]}:J_G)\), for all minimal primes. Frobenius flatness preserves their intersection. The weighted polynomial is therefore in \((J_G^{[p]}:J_G)\) with all-balanced coefficient one; Fedder's criterion gives \(F\)-purity. For an arbitrary nonperfect field the construction already works over \(\mathbb F_p\), and is unchanged on extension: the colon membership holds by base change and the distinguished coefficient remains one (equivalently use the field-extension result of [LaClair–McCullough, Lemma 3.1](https://arxiv.org/html/2601.15403v2)).

## 2. Compatible signed marginals glue over any coefficient ring

If assigned vectors \(\mu_T\) on a family of subsets agree on each overlap, they are the marginals of one vector \(w\) on \(V\). Use the downward closure \(\mathcal D\) of those subsets and induced \(\mu_U\) on each member. If the family is empty, choose any one order with mass one when a mass-one extension is desired. Choose a fixed reference total order once. For \(W\subseteq U\), let \(E_W^U\) prepend an order of \(W\) to the reference order of \(U\setminus W\). The comparison identity is
\[
R_S^U E_W^U=E^S_{W\cap S}R^W_{W\cap S}.
\]
Inductively set \(h_U=\mu_U-\sum_{W\subsetneq U}E_W^U h_W\) (all \(W\) belong to \(\mathcal D\)). Every proper marginal of \(h_U\) is zero: if \(S\subsetneq U\), terms \(W\nsubseteq S\) vanish by induction; terms \(W\subseteq S\) sum exactly to \(\mu_S\) by the definition of \(h_S\). Then \(w=\sum_{W\in\mathcal D}E_W^Vh_W\), with marginal \(\mu_T\) for each \(T\in\mathcal D\). The empty-set marginal gives the common total mass. In particular the extension has mass one when each prescribed marginal does.

The idea of decomposing rankings into projections with proper marginals zero is already present in Clémençon–Jakubowicz–Sibony, arXiv:1403.1994, and Sibony–Clémençon–Jakubowicz, arXiv:1601.00399 Theorem 5 and its proof, Eq. (32); their real-vector-space reconstruction and marginal compatibility already imply real signed gluing. Their symmetric synthesis spreads over all placements of a contiguous subword; see the factorial denominator in Lemma 46 of the 2016 version. The elementary, non-symmetric prefix lifts used here avoid all denominators and supply the required arbitrary-characteristic extension. We do not present real signed gluing as new.

## 3. A biclique's two block orders

Assume \(H=\bar G\) triangle-free. Every disconnected \(G[T]\) has exactly two components, because choosing one vertex from three would give a triangle in \(H\). All cross pairs are \(H\)-edges, so both sides are independent in \(H\) (otherwise use a vertex in the other side to get a triangle). Thus each component of \(G[T]\) is a clique and \(H[T]\) is a complete bipartite graph with nonempty sides \(A_T,B_T\). The same observation holds if \(T=V\) and \(G\) is disconnected.

On each such \(T\), assign half weight to each of the two orders \(A_T B_T\) and \(B_T A_T\), with both internal orders induced by one fixed reference ranking. On an overlap \(I\) of two such contexts, if \(H[I]\) has an edge, both bipartitions restrict to its unique complete-bipartite partition up to exchanging sides. If no edge, all common vertices lie in one side in each context, so both orders restrict to the reference order. Thus overlap marginals agree. Section 2 provides a vector with those local marginals in any odd characteristic, and connected contexts require no constraint. Section 1 now proves \(F\)-purity. In characteristic two LaClair–McCullough Theorem A says that purity is equivalent to cocomparability of \(G\). A triangle-free graph is comparability iff bipartite: a transitive orientation of it cannot have a directed path of length two and hence all nonisolated vertices are sources or sinks; conversely orient across a bipartition. This identifies the two-characteristic boundary.

## 4. Substitution and the paw-free corollary

Substituting nonempty graphs \(G_i\) for the vertices \(i\) of \(G_0\) means keeping each \(G_i\) internally and making all cross pairs between \(G_i,G_j\) edges exactly when \(ij\in E(G_0)\). The signed condition of §1 is closed under this operation: choose a signed base order, and concatenate each module's signed order in base order, multiplying weights. Restrict to \(U\), let \(I\) be the indices with \(U_i=U\cap V(G_i)\ne\emptyset\). The order distribution after restriction comes from the marginals on \(I\) and all \(U_i\); masses remain one. Any nonsingleton connected component of \(G_0[I]\) gives one connected component of the substituted induced graph (each vertex can use one adjacent nonempty module), with its constituent module blocks contiguous. Each isolated base index gives the components of \(G_i[U_i]\), contiguous by the module condition. Thus the full marginal is supported on block-respecting orders, even though individual full orders before taking the marginal need not be.

Any weakly closed (cocomparability) graph has the signed condition in every characteristic: take the point mass on its weakly closed order. If a vertex of the induced set outside that component lay between two vertices of one induced connected component, some edge on an internal connecting path would straddle the outside vertex, contradicting the weakly closed labeling rule. This and §3 establish the substitution statement. In particular joins and disjoint unions are allowed. If \(H\) is paw-free, each component is triangle-free or complete multipartite by Olariu, *Paw-free graphs*, Information Processing Letters 28 (1988), 53–54, DOI 10.1016/0020-0190(88)90143-3. Take complements of the components and join: the complements of complete multipartite components are disjoint unions of cliques. Thus \(\bar H\) is \(F\)-pure in odd characteristic.

## Sources and scope

- LaClair–McCullough, *F-Purity of Binomial Edge Ideals*, JLMS 113 (2026), DOI https://doi.org/10.1112/jlms.70474 ; arXiv v2 https://arxiv.org/html/2601.15403v2 . Theorem A is a used published classification only for characteristic two; §11 Table 1 provides finitely many checked odd-characteristic instances but no family theorem.
- Ranking references: https://arxiv.org/abs/1403.1994 and https://arxiv.org/html/1601.00399 . No dependence on an unverified or conditional result.
- Olariu: https://doi.org/10.1016/0020-0190(88)90143-3 . Used for the paw-free corollary only.
- This proves the positive family of the [§11 four-family classification](CO-REGULAR-CLASSIFICATION.md) independently of its three negative cases. An arbitrary graph whose induced subgraphs avoid the three remaining co-regular families and the asteroidal obstructions is not asserted to be pure.

## Independent replay and examples

Run `node verify-biclique-marginals.js` to construct exact doubled-integer witnesses on small examples with four-cycles, including a grid and the blow-up of a five-cycle. It also checks every induced subset of a ten-vertex substitution example, including partial deletion of modules. The checks illustrate the proof; the result is not inferred from these cases.

中文：只要原图不含三角形，它的补图的二项式边理想商环在每个奇特征下都是 F-pure；四环不再需要排除。这个结论还可用替换操作组合，并推出无 paw 原图的补图也有同样性质。

Keywords: triangle-free complement, independence number two, binomial edge ideal quotient, F-pure odd characteristic, maximal induced biclique, compatible ranking marginals, signed extension, substitution, paw-free.
