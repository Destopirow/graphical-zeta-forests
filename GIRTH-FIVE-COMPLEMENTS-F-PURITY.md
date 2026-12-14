# Frobenius purity of complements of graphs with no triangles or four-cycles

**Extension:** [Triangle-free complements](TRIANGLE-FREE-COMPLEMENTS-F-PURITY.md) removes the no-four-cycle hypothesis for odd-characteristic purity. The proof below supplies a separate linear-size signed witness under the stricter girth condition.

Research note, 14 December 2026. Standalone generalization of [the odd-antihole argument](ODD-ANTIHOLES-F-PURITY.md). It uses the same explicit path polynomials, combined by an exact signed-ranking extension lemma. 

**Theorem.** Let H be a finite simple graph containing no cycle of length three or four, and \(G=\overline H\). The quotient by the ordinary two-row binomial edge ideal \(J_G\) is F-pure in every odd prime characteristic. In characteristic two it is F-pure exactly when H is bipartite (this latter statement also follows from LaClair–McCullough's general classification). No H-connectedness or minimum-degree assumption is needed.

This solves the odd-antihole portion of LaClair–McCullough, *F-purity of binomial edge ideals*, [JLMS 113 (2026), §11](https://doi.org/10.1112/jlms.70474) and also gives complements of arbitrary larger-girth graphs, including nonbipartite ones. It is not a claim about all of their co-\(XF\) families: the complements of the other three co-regular families discussed in that work arise from H with triangles. The 2026 paper already settles characteristic two for every graph. Theorem B there rules out asteroidal triples in F-pure graphs in any characteristic; that is an obstruction, not the construction given here. This result is about the **quotient** being F-pure, not the F-pure threshold of an ideal in the polynomial ring.

## 1. Local signed ranking distributions can be glued

The zero-vertex case gives the ground field and is immediate (its unique empty order has mass one). Otherwise, for every vertex v of H set \(C_v=\{v\}\cup N_H(v)\), and let \(\mathfrak S(T)\) denote the finite set of total orders on T. A signed distribution over a field means a vector indexed by orders, whose entries have the indicated sum, without any positivity assertion. A marginal on T is formed by summing weights of all ambient orders restricting to each chosen order on T.

**Signed-extension lemma.** If H has no triangle or four-cycle, then any choice of local signed distributions on the \(C_v\), each with mass one and with matching two-point relative-order marginals on every pair \(v,w\) that is an H edge, has a signed extension to the vertex set, over the same field.

*Proof.* Consider the finite linear map from global order coefficients to all local marginal coefficient vectors. To verify that the target lies in its image, it suffices to show that the target annihilates the full kernel of the transpose. Thus consider any local test functions \(f_v:\mathfrak S(C_v)\to\mathbf F\) such that
\[
                        \sum_v f_v(\pi|_{C_v})=0
                        \quad\text{for every global order }\pi.
\]
First swap adjacent leaves x,y of the star \(C_v\) in a global ordering. They lie together in no other \(C_w\): they are nonadjacent (triangle-free), and a second common H-neighbor would give a four-cycle. Thus the only affected term is \(f_v\). Such adjacent swaps in a prescribed local order can be lifted to globally adjacent swaps by placing other vertices at the end. Hence \(f_v\) depends only on the subset of H-neighbors before its center v, not their order inside the before/after portions. Denote this set-function by \(g_v\).

Now swap v,w globally adjacent with \(vw\) an H edge. Only \(C_v,C_w\) contain that pair, since a third center would give a triangle. Their private leaf sets \(N_H(v)\setminus\{w\}\) and \(N_H(w)\setminus\{v\}\) are disjoint for the same reason. We may place arbitrary, independently chosen subsets \(A,B\) of the respective private leaves before the pair and all their remaining private leaves after it. The relation before and after the swap gives
\[
 g_v(A\cup\{w\})-g_v(A)=g_w(B\cup\{v\})-g_w(B)
\]
for every such A,B. Both differences equal one constant \(a_{vw}=a_{wv}\). Consequently \(g_v(S)=c_v+\sum_{w\in S}a_{vw}\) on its entire domain. The original global relation is now just \(\sum_vc_v+\sum_{vw\in E(H)}a_{vw}=0\), since each edge contributes for exactly one of its two endpoints. The same identity holds after averaging the local \(g_v\) separately against the proposed marginals, by their mass-one and two-point-agreement assumptions. Thus the target annihilates every transpose-kernel vector, proving the extension. Isolated vertices and degree-one endpoints are included in the same argument; the two identical contexts of an isolated edge cause no difficulty. The global extension has mass one, by summing any one of its local marginals. ∎

In odd characteristic, choose each local distribution to give weight \(1/2\) to a specific order with v first and \(1/2\) to its reversal. Each neighbor pair shares the unbiased comparison, even when the chosen leaf orders are different. Thus the lemma supplies a global signed distribution w having all the prescribed local marginals. This is finite exact linear algebra over the prime field, with no division by an integer other than 2 for the specified marginals. No independence assumption on a genuine probability distribution is made.

## 2. Relevant cut-point sets and colon tests

We use the established primary decomposition of ordinary binomial edge ideals (e.g. LaClair–McCullough Proposition 2.4): for a cut-point set S, its minimal prime P_S has all variables on S and all pair minors within the completed components of \(G-S\). The ideal \(J_G\) is the intersection of those primes. If \(f\in(P_S^{[p]}:P_S)\) for every S, then \(f\in(J_G^{[p]}:J_G)\) by Frobenius flatness and \(J_G\subseteq P_S\). Thus any such f whose all-balanced monomial \(\prod_v(X_vY_v)^{p-1}\) has nonzero coefficient proves F-purity by Fedder's criterion (LaClair–McCullough Theorem 2.2). The coefficients lie in the prime field; the field-extension statement follows from [LaClair–McCullough, Lemma 3.1](https://arxiv.org/html/2601.15403v2).

If G is disconnected, H must be a full star: three components would supply an H triangle, and two components of size at least two would supply an H four-cycle. Hence G is a clique disjoint from a single isolated vertex (including two isolated vertices for the one-edge H case), and its quotient is F-pure in all characteristics by the path splitting of a complete determinantal ideal. We can therefore suppose G is connected. Its empty cut gives the complete-minor ideal \(P_\varnothing\). For any nonempty cut-point set whose survivor set is T, \(G[T]\) must be disconnected. The same no-triangle/no-four-cycle argument proves it has exactly two components, at least one a singleton v; all other survivors are H-neighbors of v. They are independent in H and hence a clique in G. If a neighbor of v in H were deleted, restoring it would not see v in G and could not reconnect the two components. Thus \(T=C_v\). If \(\deg_H(v)\ge2\), conversely every omitted vertex sees v in G and at least one leaf of the star in G, since it has at most one H-neighbor among the leaves (no four-cycle). This does give a cut-point set. For the residual case \(T=\{u,v\}\) two H-adjacent vertices, both are singleton G components; the cut condition holds exactly when this is an isolated H edge. Such a prime has no internal minor constraints. These exhaust the primes.

For every prime P of height h in a polynomial ring, \(P^{h(p-1)}\subseteq(P^{[p]}:P)\). Localizing at P uses the h generators of the regular maximal ideal and the pigeonhole principle for total degree \(h(p-1)+1\). The resulting containment contracts because \(P^{[p]}\) is P-primary, e.g. the explicit free basis over p-th powers makes multiplication by the p-th power of any \(s\notin P\) injective mod \(P^{[p]}\). See also Pandey, [arXiv:2406.05323v4, proof of Lemma 2.10](https://arxiv.org/html/2406.05323v4). This applies both to the full rank-one prime (height \(|V|-1\)) and the prime of the complete minors on \(\deg_H(v)\) leaf columns (height \(\deg_H(v)-1\)). 

## 3. The Fedder element

Put \(A=p-1\). For an order \(\pi=(v_1,\ldots,v_n)\), let
\[
 F_\pi=\big(Y_{v_1}\,D_{v_1v_2}\cdots D_{v_{n-1}v_n}\,X_{v_n}\big)^A,
 \qquad D_{ij}=X_iY_j-X_jY_i.
\]
This has degree \(2A\) in each column, is inside \((P_\varnothing^{[p]}:P_\varnothing)\) by the height-power test, and has all-balanced coefficient one. The coefficient slice \(\rho_T\) requiring all columns outside T to have both exponents A satisfies \(\rho_T(F_\pi)=F_{\pi|_T}\). Indeed, if \(s_i\) is the count of reverse terms on the i-th path edge with \(s_0=s_n=0\), the exponents of \(X_{v_i},Y_{v_i}\) are \(A+s_{i-1}-s_i,A-s_{i-1}+s_i\). An exponent vector determines all \(s_i\), and its coefficient for admissible s is one mod p since \((-1)^s\binom{p-1}{s}=1\). Omitted balanced columns make \(s_{i-1}=s_i\), exactly shortening the order. Every other monomial outside the slice contains a p-th power of a deleted variable and lies in \(P_S^{[p]}\). The one-column contraction for an internal path vertex also appears in [LaClair–McCullough, Lemma 4.3](https://arxiv.org/html/2601.15403v2).

Form \(f=\sum_\pi w_\pi F_\pi\) with the global distribution from Section 1. Its all-balanced coefficient equals the total mass 1. At a star survivor set \(T=C_v\), its coefficient slice uses only the two local orders with v first or last. In either order the leaf clique is contiguous, so the path product within those leaves contributes \((\deg_H(v)-1)A\) factors from the complete-minor prime of the leaves. The height-power test makes each slice term a colon member for that internal ideal, and the sum is too. The outside balanced factor is killed into \(P_S^{[p]}\) by any deleted variable. Multiplying by an internal minor also goes into \(P_S^{[p]}\) by the slice calculation; all other monomials were already there. This is the required \(P_S\)-colon membership. For an isolated H edge there are no internal minor constraints, and the same outside-factor argument suffices. Consequently f proves F-purity in every odd characteristic.

For completeness, if H is bipartite, placing its two bipartition sets in succession gives one global order in which every star center is an extremum, so the one path polynomial proves purity even in characteristic two. Conversely by LaClair–McCullough Theorem A characteristic-two purity implies weak closedness, equivalently by their Theorem 5.4 comparability of H. A triangle-free comparability graph admits no directed two-edge path in its transitive orientation, and thus consists of sources and sinks with no same-side edges: it is bipartite. Equivalently a nonbipartite H has an induced odd cycle and the corresponding induced antihole is excluded by their characterization. This is an application of the published characteristic-two theorem, not an odd-characteristic obstruction.

## Scope

The linear extension argument is existential but exact and is a finite algorithm by solving the restriction matrix over \(\mathbf F_p\). The earlier odd-cycle note gives an explicit eight-polynomial construction for the cyclic case. The graph restriction here is on H, not on G. Other co-regular families in the original question are not covered, nor is there a claim for complements of general graphs with triangles or four-cycles.

## Optional linear-size signed witness

The prescribed extreme/reverse marginals also have a direct sparse
construction. Start with any order and its reversal, each of weight
one half. At center \(v\), write \(A\) for its initial before-neighbor
set and \(B=N_H(v)\setminus A\). For each leaf \(w\) of \(B\), let \(S\)
be the prefix of \(B\) already processed. Swap the globally adjacent
pair \(v,w\), starting with \(w\) just after \(v\), in each of two
orders: one with exactly \(A\cup S\) of the other \(v\)-neighbors
before the pair, the other with exactly \(S\) before it. Keep all
private neighbors of \(w\) after the pair and in the same local order.
Give the first signed swap coefficient \(1/2\) and the second
coefficient \(-1/2\).

No other context contains the pair. The \(C_w\) marginal changes
identically in the two swaps, so cancels. For \(C_v\), the difference
on before-neighbor subsets is
\[
 \tfrac12(e_{A\cup S\cup\{w\}}-e_{A\cup S}
         -e_{S\cup\{w\}}+e_S).
\]
Summing over \(w\in B\) gives the required correction
\(\tfrac12(e_{N_H(v)}+e_\varnothing-e_A-e_B)\). Do this for every \(v\).
Within each before-neighbor subset, move its full local-order mass
to a single canonical ordering. This needs just two global terms: place
each of the old and new local orders first and append the same fixed
external order. A different context contains at most one leaf of the
star. If it also contains the center, their relative order is unchanged
because the before-neighbor subset is fixed. In either case its full
marginal is therefore unchanged. For the two extreme subsets choose the
prescribed mutually reverse orders. The other subsets have total mass
zero, so their canonical terms cancel.

Let $m=|E(H)|$. In the initial total order every H-edge contributes
to exactly one after-neighbor set, so the rectangle count is $m$.
At context $C_v$ the pre-normalization support is at most $2+4r_v$,
where $r_v$ is the number of rectangles made for $v$; other rectangles
do not change it. Only contexts with degree at least two need an order
transfer; there are at most $m$ such contexts. Counting each rectangle
as four orders and each transfer as two gives at most $2+16m$ global
order terms, before cancellations. The weights are all half-integers.
The standalone `verify-signed-rankings.js` performs this construction using
doubled integer weights, including on a 51-cycle and on the Petersen
graph; it checks the full local marginals, not only pairwise
comparisons. The proof above does not rely on running it.
