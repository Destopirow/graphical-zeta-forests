# Whiskered antiholes: an infinite family of minimal odd-characteristic obstructions

2026-12-14. Research note and independently checked proof in all positive characteristics. Here \(G_\ell\) consists of the complement of a chordless cycle of length \(\ell\), with one new leaf \(f\) attached to one cycle vertex \(v_0\). The word "whiskered" here means precisely one leaf, not a leaf at every vertex.

**Theorem.** For \(\ell\ge5\), the binomial-edge-ideal quotient of \(G_\ell\) is \(F\)-pure in positive characteristic if and only if \(\ell\) is even. For odd \(\ell\) and odd characteristic, \(G_\ell\) is an induced-minimal obstruction: every proper induced subgraph is \(F\)-pure. It is asteroidal-triple-free for every \(\ell\ge5\). In particular, removing just the odd antiholes from Gallai's minimal non-cocomparability list does not give a sufficient forbidden-induced-subgraph criterion for \(F\)-purity in any odd characteristic. The six-vertex \(G_5\) is a 5-cycle with one leaf; it is not the 5-cycle with a triangle glued along an edge (the latter has an asteroidal triple and is covered by the earlier general theorem).

## 1. Algebraic coefficient rule

Work over \(\mathbb F_p\), which suffices for all fields of characteristic \(p\) by LaClair–McCullough Lemma 3.1. Put \(A=p-1\) and denote the column variables by \(X_v,Y_v\). Suppose \(G_\ell\) were \(F\)-pure. By Fedder's criterion normalize a colon element with coefficient one at \(\prod_v(X_vY_v)^A\), degree \(2A\) in each column and total \(Y\)-degree \((\ell+1)A\). To do this, multiply a monomial surviving modulo the p-th powers of all variables to the indicated top monomial, retain that multigraded component of the product (the colon is homogeneous), and normalize. Write \(c(t)\) for its coefficient at \(Y\)-exponents \(A+t_v\) and \(X\)-exponents \(A-t_v\). Each \(t_v\in[-A,A]\) and \(\sum_vt_v=0\). An omitted vertex or zero residue always has offset zero wherever specified below.

For each cutpoint minimal prime \(P_S\) of \(J_G\), the element lies in \((P_S^{[p]}:P_S)\). Indeed \(J_{G,P_S}=P_SR_{P_S}\) by the radical minimal-prime decomposition (LaClair–McCullough Prop. 2.4); contract the localized statement, since \(P_S^{[p]}\) is \(P_S\)-primary. This follows over \(\mathbb F_p\) directly from the free monomial basis over the subring of \(p\)-th powers: multiplication by the p-th power of an element outside \(P_S\) is injective modulo \(P_S^{[p]}\).

Modulo \(P_S^{[p]}\), all deleted columns must be balanced: every different offset introduces a variable exponent at least \(p\). For our relevant primes the surviving graph has one nontrivial component \(B\) and some singleton components (or one connected component and no singletons for \(S=\emptyset\)). After taking the balanced slice on the deleted columns, invert surviving \(X\)'s and set \(z_v=Y_v/X_v\). With a root \(r\in B\), the full determinantal prime on \(B\) is the difference ideal \((z_v-z_r:v\in B\setminus\{r\})\). Modulo the Frobenius powers of the differences, its colon is the socle \(\prod_{v\ne r}(z_v-z_r)^A\) times polynomials in \(z_r\) and surviving singleton variables. Fix actual singleton exponents; then \(Y\)-degree \(D\) in \(B\) is fixed. In that degree the corresponding socle is zero if \(D<(|B|-1)A\), and otherwise is the one-dimensional space spanned by \(z_r^{D-(|B|-1)A}\prod_{v\ne r}(z_v-z_r)^A\). The coefficients of each expanded difference power are one in characteristic \(p\). With \(z_v^p=z_r^p\), this means for any choices of residues of the nonroot exponents in \(B\), the sum of all admissible lift coefficients is the same scalar. The root residue is fixed by \(D\). If there is no lift for a chosen residue tuple, the scalar is zero. Offsets rather than exponents can be used with the fixed shift \(A\); each nonzero offset residue has one positive and one negative lift, while for zero the only lift is zero. When a particular lift is unique, the single coefficient equals this scalar.

For the empty cut the scalar is one by normalization and the unique all-zero offset lift. Hence for every vector of offset residues summing to zero modulo \(p\), the sum of the coefficients over its lifts of total offset zero is one.

## 2. Primes, transfer, and normalization

Write the base cycle \(v_0,v_1,\ldots,v_{\ell-1},v_0\) in the complement. For \(1\le j\le\ell-1\), the nonempty cut prime \(P_j\) leaves precisely \(f,v_{j-1},v_j,v_{j+1}\) with indices modulo \(\ell\). Its component \(B\) contains the two outer vertices, joined in \(G_\ell\), and also \(f\) if \(j=1\) or \(\ell-1\), since the outer pair then contains \(v_0\). The center \(v_j\) is singleton; \(f\) is singleton in the interior \(2\le j\le\ell-2\). Every omitted vertex is a base vertex distinct from the surviving three; in \(G_\ell\) it sees \(v_j\) and at least one outer vertex, because the only common cycle neighbor of \(v_{j-1},v_{j+1}\) is \(v_j\) when \(\ell\ge5\). Thus every restoration merges components and each \(P_j\) is a genuine minimal prime.

The prime \(Q\) deletes \(v_0\), leaving \(f\) singleton and the entire complement of the path on the other \(\ell-1\) vertices connected. A path of order at least four does not have a complete bipartite crossing separating its vertices: maximum degree two eliminates a part of size at least three, and \(2+2\) would create a 4-cycle. Restoring \(v_0\) sees \(f\) as well as the remaining component. Thus \(Q\) too is a cutpoint minimal prime.

Let \(F(t)\) be the \(Q\)-scalar when \(f\) has actual offset \(t\). Put \(L(s)=F(-s)\). For either endpoint \(j\in\{1,\ell-1\}\), the \(P_j\)-scalar with center offset \(s\) is \(L(s)\): test the two-column monomial \(v_j:s,\ f:-s\) with all other offsets zero. Its lift is unique with the fixed singleton in either prime. The global two-column residue test for \(1\le d\le A\) gives
\[
L(d)+L(d-p)=1. \tag{1}
\]

For an internal center \(j\), write \(M_j(t,u)\) for the \(P_j\)-scalar at actual singleton offsets \(f:t, v_j:u\). For adjacent internal centers, the monomial \(f:t,\ v_j:u,\ v_{j+1}:-t-u\) is the unique lift for the relevant fixed singleton choices (the other outer column is balanced). Hence \(M_j(t,u)=M_{j+1}(t,-t-u)\) whenever all the displayed offsets are in the box. From now on take odd \(\ell\). There are \(\ell-4\) exchanges from \(2\) to \(\ell-2\), an odd number. Thus for \(a+b+t=0\) with offsets in the box, the two (possibly partly zero) three-column monomials
\[
(v_1:a,\ v_2:b,\ f:t),\qquad
(v_{\ell-2}:a,\ v_{\ell-1}:b,\ f:t)
\]
have exactly the same coefficient: by \(P_2\) the first is \(M_2(t,b)\), and by \(P_{\ell-2}\) the second is \(M_{\ell-2}(t,a)\). Use \(t=0,b=-a\) and test in the end primes \(P_1,P_{\ell-1}\); each corresponding singleton fixes the other nonzero column uniquely, yielding \(L(a)=L(-a)\).

## 3. Three lifts contradict normalization

Let \(a,b,t\) be nonzero with \(a+b+t=0\) and all in the box. Exactly two offsets have the same sign. The coefficient of \((v_1:a,v_2:b,f:t)\) equals \(L\) at the offset of the opposite sign:

- If \(b,t\) have the same sign, use \(P_1\) with \(v_1:a\) fixed.
- If \(a,b\) have the same sign, use \(Q\) with \(f:t\) fixed, giving \(F(t)=L(-t)=L(t)\).
- If \(a,t\) have the same sign, transfer to the other end and use \(P_{\ell-1}\) with \(v_{\ell-1}:b\) fixed.

In every case the two unbalanced columns of the nontrivial component have equal sign, so changing either lift alters their sum by a nonzero multiple of \(p\) in the same direction, and no change in a balanced column is allowed. The specified lift is unique.

For \(p\ge3\), choose positive \(a,b\) with \(a+b\le A\). On \(v_1,v_2,f\) prescribe residues \(a,b,p-a-b\). Their ordinary sum is \(p\), so for a lift of sum zero we subtract \(p\) from exactly one of the three columns. The previous case rule and the empty-cut normalization yield
\[
L(a-p)+L(b-p)+L(-a-b)=1.
\]
Using (1) and symmetry, get \(L(a+b)=L(a)+L(b)-1\). Iterating at \(b=1\) yields \(L(d)=1+d(L(1)-1)\) for \(1\le d\le p-1\). But (1) at \(d=1\) gives \(L(1)+L(p-1)=1\) by symmetry, whereas the affine formula gives \(2+p(L(1)-1)=2\). For \(p=2\), (1) and symmetry already give \(2L(1)=1\). This proves non-purity in every positive characteristic for odd \(\ell\).

## 4. Parity, minimality, and prior scope

For even \(\ell\), orient the base cycle in the complement of \(G_\ell\) from one bipartition to the other with \(v_0\) a source; additionally orient \(f\to v_i\) for all \(i\ne0\). The only directed paths of length two begin at \(f\) and end at a base sink \(v_i\ne v_0\), and their shortcuts already exist. Thus the complement is transitively orientable and \(G_\ell\) is \(F\)-pure by Matsuda's theorem (LaClair–McCullough Theorems 5.3–5.4). After deleting any base vertex, its complement base is a path; use the same orientation (with \(v_0\) a source if present, else \(f\) is universal). This gives an explicit transitive orientation for each such deletion. Deleting \(f\) leaves an antihole, pure in odd characteristic by the [triangle-free complement theorem](TRIANGLE-FREE-COMPLEMENTS-F-PURITY.md). Induced-deletion inheritance (LaClair–McCullough Lemma 3.2) gives purity of all proper induced subgraphs when \(p\) is odd. Independently of that upper algebra, the same orientation argument shows the only possible non-cocomparability induced subgraphs are the graph itself and its base odd antihole; in particular it avoids all *minimal* forbidden graphs from Gallai's classification except the odd antiholes.

An asteroidal triple must be independent. The antihole core has independence number two, so any AT must contain \(f\). To connect \(f\) to either other member avoiding the remaining member's neighborhood, \(v_0\) cannot be adjacent in \(G_\ell\) to either. The only two candidates are \(v_1,v_{\ell-1}\), which are adjacent in \(G_\ell\). Thus there is no AT. This distinguishes the result from LaClair–McCullough Theorem B. A triangle fused on a 5-cycle edge is instead an old obstruction by Theorem B (label the cycle \(0,1,2,3,4\) in order and glue the new vertex \(w\) onto edge \(01\); the triple \(\{w,2,4\}\) is asteroidal).

Source: LaClair–McCullough, *F-purity of binomial edge ideals*, JLMS 113 (2026), https://doi.org/10.1112/jlms.70474 ; exact numbering in https://arxiv.org/html/2601.15403v2 . Section 11 asks about the co-regular families, not this larger minimal-obstruction family. The odd-antihole purity needed for minimality is the independently proved positive-family result; the new non-purity proof does not use that result. Prior searches for binomial-edge \(F\)-purity plus pendant/leaf odd antiholes did not find this family theorem; this is not a guarantee of novelty. The statement about Gallai refers to the minimal obstruction list, not to any larger nonminimal list of sufficient exclusions.

## Replay

`node verify-whiskered-antiholes.js` checks 180 named cutpoint primes, the given transitive orientations, and the absence of asteroidal triples on base cycles of lengths 5 through 19. These finite checks supplement the symbolic proof above, which covers every length and every prime.

A broader theorem now [classifies arbitrary additions of one vertex to path and cycle complements](ONE-VERTEX-EXTENSIONS-F-PURITY.md), including this special case and a second induced-minimal family.
