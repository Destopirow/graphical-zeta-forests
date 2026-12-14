# Split-prime F-pure thresholds for the arbitrary-denominator graphs

Frozen first result, 2026-12-14 09:25 UTC. Theorem below is in positive characteristic and should be reviewed and distributed separately from the characteristic-zero construction. Matching characteristic-zero result and all graph linear programmes are in denominator-family.md. No claim about other primes is made here.

## Theorem

For every k ≥ 2 and every prime p ≡ 1 (mod k), over any field of characteristic p,
   
    fpt(J_{G_k}) = 7k − 3 − 1/k = lct(J_{G_k in characteristic zero}).
   
For every M ≥ 1 the connected bridged graph H_{k,M} from the same construction has
   
    fpt(J_{H_{k,M}}) = (2M) + M(7k − 3 − 1/k)
   
at the same primes. All thresholds are at the homogeneous origin, using the Frobenius-power ideal definition from LaClair's Definition 2.8. Thus every denominator occurs in positive characteristic at appropriately split primes, even on connected planar bipartite subcubic graphs of treewidth two. All rational fractional parts occur through the corresponding M choice. Here the prime may vary with k: for example, choose a prime divisor of $\Phi_k(k)>1$. It cannot divide k (the constant term is 1 for $k\ge2$), so the cyclotomic factors of $X^k-1$ are separable and pairwise coprime modulo p. Then k has multiplicative order k modulo p and $p\equiv1\pmod k$. This does not assert arbitrary denominators for one fixed prime.

## Graph, earlier LP certificate, and upper bound

G_k is the base 4k-cycle A_i–B_i–C_i–D_i–A_{i+1} (indices modulo k). For each 0 ≤ i < k−1 add an ear B_i–P_i–Q_i–A_{i+1}, and private leaf at each of P_i,Q_i. The undirected optimum in the earlier certificate is the solution x with x(A_iB_i)=1−1/k, all other cycle edges 1, the two end edges of each ear 1/k, each middle edge 1−1/k, and every private leaf edge 1. Its value is 7k−3−1/k. It is feasible for the forest constraints x(E(U)) ≤ |U|−1 and the degree constraints x(δ(v)) ≤ 2. The connected H_{k,M} is the disjoint union of M copies of G_k and a path on 2M+1 new vertices, joined by one bridge from C_0 of each copy to a distinct interior odd-indexed path vertex (number the path 0,…,2M). Its corresponding optimum gives the bridges weight zero and all 2M path edges weight one. Exact primal and dual certificates appear in [the denominator-family proof](DENOMINATORS.md).

**Treewidth.** Start with the cycle on the ports $A_i,B_i$, retaining a temporary edge between $B_i$ and $A_{i+1}$. Use a width-two decomposition of this cycle. To replace a temporary edge $uv$ by a length-three path $u-s-t-v$, attach a bag $\{u,v,s\}$ to a base bag containing $u,v$, followed by $\{v,s,t\}$. If a second path uses the same ports, add its two bags separately. Delete the temporary edges. Leaves, the hub path and bridges require only two-element bags. Both graphs contain cycles, so the width is exactly two.

The finite-field upper bound for both graphs is Adam LaClair, “Invariants of binomial edge ideals via linear programs”, J. Algebr. Comb. 62:16 (2025), https://doi.org/10.1007/s10801-025-01439-x, Proposition 3.12, together with Proposition 3.9 equating the oriented LP and the undirected path-packing LP of equation (4). His F-threshold ft is with respect to the homogeneous maximal ideal and equals the F-pure threshold used here. Extension beyond the prime field does not change monomial coefficients of integral-generator products or whether the power of the ideal is contained in the monomial Frobenius ideal.

## Exact surviving coefficient at q=p

Let A=p−1, h=A/k, and B=A−h. Let D_{uv}=X_uY_v−X_vY_u, with an arbitrary fixed sign convention per edge. Form F=∏_e D_e^{A x_e}; all powers are nonnegative integers. Relative to the orientation described below, choose the term X_vY_w for every occurrence of the edge v→w, thereby defining a particular target monomial T.

Orient the base cycle coherently A_i→B_i→C_i→D_i→A_{i+1}. At each ear orient its edges P_i→B_i, P_i→Q_i, A_{i+1}→Q_i. The leaf at P_i points toward P_i, and Q_i points to its leaf. At each matched B_i, incoming weights B and h total A, while its outgoing weight is A; at each matched A_{i+1}, the incoming weight is A and the outgoing weights B and h total A. P_i has leaf incoming weight A and two outgoing weights h,B; Q_i has two incoming weights B,h and one outgoing leaf weight A. C_i and D_i have one incoming and one outgoing edge each of weight A. At the unmatched A_0 and B_{k−1} the two respective totals are A and B, in some order, and at a leaf one is A and the other zero. Hence every X_v and Y_v exponent in T is at most p−1.

Suppose another choice gives T. For each edge let s_e be the number of occurrences switched to the term pointing opposite the above orientation. Fixed X-exponents impose that the nonnegative s_e form a circulation on the displayed directed graph (the loss on outgoing edges equals the gain on incoming edges), and the Y-exponents then agree automatically. A nonnegative circulation is a nonnegative sum of directed cycle flows by extracting one cycle at a time. The leaves cannot occur on a cycle; after omitting them P_i has no incoming arc and Q_i has no outgoing arc, so no ear can occur either. Therefore only the base cycle carries the switch flow, and it does so by a common integer s ∈ [0,B]. Its length 4k is even, so reversing s terms on each cycle edge does not change the overall sign. Consequently the coefficient of T, up to a global sign, is
   
    ∑_{s=0}^B binom(A,s)^(3k) binom(B,s)^k.
   
Work modulo p. We have binom(p−1,s)=(-1)^s and binom(p−1−h,s)=(-1)^s binom(h+s,h) in the field for 0≤s≤B by the falling-factorial formula (the intermediate factorials are invertible). The net sign is (-1)^(4ks)=1. The polynomial P(S)=((S+1)…(S+h)/h!)^k vanishes at B+1,…,p−1, since each such position has one zero factor. Its degree is kh=p−1 and its leading coefficient is (h!)^(−k). Summing over all of F_p annihilates every term of degree below p−1 (including the constant), and gives −1 on S^(p−1). Thus the target coefficient is nonzero, up to sign −(h!)^(−k).

## A surviving q=p product implies the asserted threshold

For clarity, if a homogeneous F in I^R has a nonzero monomial of exponents ≤ p−1 in N variables, multiply F by the complement monomial to turn those exponents into (p−1) in every variable. Call this homogeneous polynomial L. Its total degree is precisely N(p−1). In L^{1+p+⋯+p^{e−1}}, expand the Frobenius factors L,L^p,…,L^{p^{e−1}}. To reach the exponent vector (p^e−1)1, the monomial chosen from the first factor has every exponent ≡p−1 mod p. All are nonnegative and their sum is exactly N(p−1), so they must all equal p−1. Subtract this vector and divide by p to repeat; there is a unique possible exponent vector at every factor. Thus the target coefficient is the product of nonzero Frobenius powers of the original coefficient, and this polynomial is not in the Frobenius power of the homogeneous maximal ideal. Since it belongs to I^{R(1+p+⋯+p^{e−1})}, the limiting threshold is ≥R/(p−1). Apply with R=A∑x_e and combine with LaClair's upper bound.

For H_{k,M} take the product of the F witnesses in the M disjoint variable sets and of the path-edge minors to power A. Orient the path from one end to the other: the coherent target uses at most A in each variable; all other orientations would require a nonzero nonnegative circulation in a directed path, impossible, so the path coefficient is ±1. Bridge minors have exponent zero and do not participate. The coefficient therefore remains a nonzero product and the same argument applies. No assumption on other positive-characteristic fibres follows from this proof.

### Exact finite-level counts at the split primes

Write $\nu_e(I)=\max\{R:I^R\not\subseteq\mathfrak m^{[p^e]}\}$. The constructions above give
$\nu_e(J)\ge(p^e-1)L$ for both families, where $L$ is the corresponding optimal path-packing value. Conversely, for a homogeneous ideal with a surviving homogeneous product or polynomial at $q=p^e$, apply the same complement-monomial and Frobenius argument with $q$ in place of $p$. All chosen exponents in the first factor must be $q-1$ by their residue and total degree. This gives $\operatorname{fpt}(I)\ge\nu_e(I)/(q-1)$. Since the threshold of these ideals is $L$, at every split prime and every level
$\nu_e(J)=(p^e-1)L.$

## Prior-work boundary

LaClair's Proposition 3.12 is the upper bound cited here. His block-graph and König-type equalities concern other hypotheses, and are not being used to supply our lower bound. LaClair–McCullough, “F-Purity of Binomial Edge Ideals”, https://arxiv.org/abs/2601.15403, concerns F-purity of the quotient by J_G rather than the threshold of the pair (polynomial ring, J_G). The coefficient certificate above is separate from both results. It supplies an explicit family for which the F-pure threshold of the ideal equals its characteristic-zero log canonical threshold for every prime in a specified congruence class.

## Reproduction

Run `node verify-split-prime-fpt.js`. The independent literal Pascal-expansion verifier evaluates nine instances, including two congruence levels and bridge examples. For the $k=2$ graph the level-one surviving coefficients modulo $3,5$ are $2,1$; for $k=3,p=7$ the coefficient is $6$. The nonvanishing proof covers all admissible parameters; the finite checks are regression tests.
