# The co-\(XF_6\) family is never F-pure

Research note, 14 December 2026. LaClair–McCullough, [*F-purity of binomial edge ideals*, JLMS 113 (2026), §11](https://doi.org/10.1112/jlms.70474), ask for the positive characteristics in which their co-regular families have F-pure ordinary binomial edge ideal quotients. For every \(k\ge0\), **\(\mathrm{co}\text{-}XF_6^{2k+2}\) is not F-pure in any positive characteristic**. Characteristic two is their Theorem 9.36 [arXiv:2601.15403v2](https://arxiv.org/html/2601.15403v2). Their Table 1 checked characteristic three for the smallest graph; here all odd primes and all parameters are proved. Together with the separate proofs for [odd antiholes](ODD-ANTIHOLES-F-PURITY.md) and \(\mathrm{co}\text{-}XF_1,\mathrm{co}\text{-}XF_5\), this gives a complete answer for all four co-regular families. No result about numerical F-pure thresholds is asserted here.

## Balanced residues

The following coefficient mechanism is proved in detail in [the companion co-XF1/XF5 note](CO-XF1-XF5-NON-F-PURE.md); the key facts are repeated for self-contained reading. Work over \(\mathbf F_p\) by LaClair–McCullough Lemma 3.1. Let \(p\) be odd and \(A=p-1\). If \(J_G\) had an F-pure quotient, Fedder's criterion gives \(f\in(J_G^{[p]}:J_G)\) with a surviving monomial. Multiply by its complement to the all-top monomial, take the multihomogeneous piece of column degrees \(2A\) and total Y-degree \(|V|A\), and normalize its all-top coefficient to one. Average this piece with its image under the simultaneous swap \(X_v\leftrightarrow Y_v\) on every column. The ideal, its Frobenius colon, the chosen multidegrees and the all-top coefficient are invariant, so this is legitimate and makes the coefficients symmetric under negating all offsets below.

For offsets \(t_v\in[-A,A]\), \(\sum t_v=0\), write \(c(t)\) for the coefficient at \(Y_v\)-exponents \(A+t_v\) and \(X_v\)-exponents \(A-t_v\). Only offset zero is congruent to zero modulo p in the box, and every other residue has one positive and one negative lift. The empty cut prime is the ideal of all two-column minors. For each full residue vector whose residue sum is zero modulo p, the sum of \(c(t)\) for its allowed lifts of total offset zero equals one. Incompatible residue vectors have no allowed lifts. For any other cut-point prime whose survivor set has one nontrivial component B and the remaining singleton components, set all deleted offsets zero. For each fixed choice of **actual singleton offsets**, the coefficient sum over the B-lifts of any prescribed residue vector in B compatible with the fixed total offset and the actual singleton offsets is a scalar independent of those compatible B residues. Equivalently only the nonroot residues are free; the fixed block degree forces the root residue.

Here is the algebra for both statements. Localizing at a minimal prime forces the Fedder element into its Frobenius colon; contracting is valid because its Frobenius power is primary (explicitly, freeness over the p-th-power subring shows multiplication by the p-th power of any element outside the prime is injective on the quotient). After slicing to the balanced omitted columns, other outside monomials already lie in the Frobenius ideal of the deleted variables, by column degree \(2A\). Thus the slice belongs to the colon of the complete-minor ideal on B. Invert only the surviving \(X\)'s and write \(z_v=Y_v/X_v\); with a root \(r\in B\), the Frobenius ideal imposes \((z_i-z_r)^p=0\) for all other columns of B. Annihilation by all these coordinate differences forces the slice inside the product socle \(\prod_{i\ne r}(z_i-z_r)^A\) modulo their p-th powers. At the fixed degree D remaining in B, the homogeneous class is accordingly a scalar multiple of \(z_r^{D-(|B|-1)A}\prod_{i\ne r}(z_i-z_r)^A\), or zero if that exponent is negative. In that product every unrestricted nonroot residue occurs with coefficient one modulo p, after moving its p-th powers into \(z_r\). A residue vector missing from the original box simply has coefficient sum zero. This proves the local statement. The empty cut applies it with one block and no singletons; its constant is one by the all-zero offset vector, which has just that one lift. The symmetry of f gives \(c(t)=c(-t)\).

## The needed primes, including the smallest graph

Use \(L=2k+3\) for the **odd number of base vertices**, and \(N=L+4=2k+7\) for the graph order. By original Definition 9.21, \(H=XF_6^{2k+2}\) has apices \(a=1,b=2\) adjacent to each other and to every base vertex \(v_0=3,\ldots,v_{L-1}=2k+5\). Those base vertices form a path. The extra label \(f=2k+6\) attaches to b and the last base vertex, and \(g=2k+7\) to a and the first base vertex. We study \(G=\overline H\). In G the vertex a is adjacent only to f, b only to g, and f,g are adjacent to each other. Every base vertex sees at least one of f,g, so G is connected.

The following are survivor sets of cut-point primes of G. No list is claimed to be exhaustive.

* \(R_a\) deletes just f. The singleton is a and the rest are one connected component: g sees b and every base vertex except the first, while the first base vertex sees the third one in G, which g sees. The mirror \(R_b\) deletes just g and leaves b isolated. Restoring the deleted vertex reconnects the isolated apex and the main component.
* \(P_j\), \(1\le j\le L-2\), survives on \(\{a,b,v_{j-1},v_j,v_{j+1}\}\) with singleton components \(a,b,v_j\) and edge component \(\{v_{j-1},v_{j+1}\}\). Each omitted base vertex sees \(v_j\) and at least one outer vertex in G; each omitted pendant label sees one apex and \(v_j\). Thus every restoration merges components.
* \(Q_L\) survives on \(\{a,b,v_0,v_1,g\}\) with singleton components a and \(v_0\), and connected triple \(\{b,v_1,g\}\). Omitted base vertices see \(v_0\) and g in G, and f sees a and g. The mirror \(Q_R\) survives on \(\{a,b,v_{L-2},v_{L-1},f\}\) with singleton components b and \(v_{L-1}\), and connected triple \(\{a,v_{L-2},f\}\).

These restoration checks work also when \(k=0,L=3\), when there is just one internal center. Importantly we do not use original \(Q_3\), the cut deleting both f and g with an alleged single base component: the complement of a three-vertex path is not connected at \(k=0\). Cut-point primes and Frobenius inheritance come from original Proposition 2.4 and Theorem 2.2; there is no assumed field-characteristic variation in this graph identification.

## Moving a coefficient along the path

Let \(g_a(s)\) and \(g_b(u)\) be the \(R_a,R_b\) slice parameters for the actual singleton offsets s on a and u on b. For any one base vertex w, the coefficient supported on \((a:s,w:-s)\) is \(g_a(s)\), because all other clique residues freeze their offsets and the sole remaining lift is forced by total degree; similarly for b.

For \(|s|,|u|,|s+u|\le A\), set
\[
      K_i(s,u)=c(a:s,\ b:u,\ v_i:-s-u).
\]
All unmentioned offsets and residues in this proof are zero. Comparing via \(P_j\), fix singleton offsets \(a:s,b:u,v_j:0\), and put the only nonzero outer offset alternatively on \(v_{j-1}\) or \(v_{j+1}\). In each prescribed residue of the outer pair the other offset is fixed zero and the first is forced by total degree. The slice scalars are equal, so \(K_{j-1}(s,u)=K_{j+1}(s,u)\). Because the number L of path vertices is odd, \(K_0=K_{L-1}\); denote this endpoint function by \(K(s,u)\). In particular \(K(s,0)=g_a(s)\), \(K(0,u)=g_b(u)\).

Write \(Q_L(s,z)\) for the slice scalar of the left-end prime with actual singleton offsets a=s and \(v_0=z\). Write \(Q_R(u,z)\) for the corresponding right-end scalar with singleton b=u and \(v_{L-1}=z\). Using a coefficient with only the two apices and that endpoint perturbed (only the other apex nonzero in the clique, so its lift is forced) gives
\[
        Q_L(s,-s-u)=K(s,u)=Q_R(u,-s-u).
\]
Let \(M_j(s,u,t)\) be the \(P_j\) scalar with actual singleton offsets \(a:s,b:u,v_j:t\). For \(z=-s-u-t\) in the box, the coefficient supported on \(a:s,b:u,v_j:t,v_{j+1}:z\) is \(M_j(s,u,t)=M_{j+1}(s,u,z)\), since the other outer column, in either case, is fixed balanced. There are \(L-3\) successive exchanges, an even number (zero when \(k=0\)), so the leftmost and rightmost internal scalar functions agree:
\[
             M_L(s,u,t)=M_R(s,u,t)\qquad (|s+u+t|\le A).
\]
We use only triples with all offsets and the reflected offset in the box.

In the left local monomial supported on \((a:s,v_0:-s-t,v_1:t)\), the Q_L clique has its two other columns b,g balanced, so no second lift is possible. This gives \(M_L(s,0,t)=K(s,t)\). The mirror gives \(M_R(0,u,t)=K(t,u)\). With both apices balanced, equality of the two internal parameters gives \(K(0,t)=K(t,0)\), so \(g_a(t)=g_b(t)\); call this common function \(g(t)\). The swap symmetry at the start makes \(g(t)=g(-t)\), by expressing it as the coefficient supported on the appropriate apex and a base vertex.

## Contradiction from the top coefficient

Take positive integers \(s,t\) with \(R=s+t\le A\).
* On the right, the coefficient with \(a:s,b:0,v_{L-2}:t,v_{L-1}:-R\) is \(M_R(s,0,t)\). In Q_R the fixed singleton offsets are b=0 and \(v_{L-1}=-R\), and f is balanced. The two other clique columns have their positive lifts s and t; switching either to its negative mate subtracts p, with no compensating lift in f. Thus the unique coefficient equals \(Q_R(0,-R)=K(R,0)=g(R)\). By equality of the \(M\)'s and the left local relation, this proves \(K(s,t)=g(R)\).
* In \(R_a\), keep apex singleton a at \(s\), take b balanced, and give the right **internal center** \(v_{L-2}\) and the right **actual path endpoint** \(v_{L-1}\) residues with lifts \((t,-R)\) and \((t-p,p-R)\). Both pairs are in the box and are exactly the two ways to give total offset \(-s\) in those two columns, all others being fixed balanced. Their sum is \(g(s)\); the individual values are \(M_R(s,0,t)=g(R)\) and \(M_R(s,0,t-p)=M_L(s,0,t-p)=K(s,t-p)\), since \(|s+t-p|=p-R\le A\). Thus \(K(s,t-p)=g(s)-g(R)\). The mirror in \(R_b\) gives \(K(s-p,t)=g(t)-g(R)\).
* Finally use the full-graph residue class supported only on a,b and one actual base endpoint, whose three residues occur as \((s,t,-R)\). The negative lifts in all three columns would total \(-2p\), so precisely two of the three must use their positive lifts. These exactly give the coefficients \(K(s,t),K(s,t-p),K(s-p,t)\), all their prescribed endpoint offsets being in the box. The full residue sum is one, hence
\[
                     g(R)=g(s)+g(t)-1.
\]
Iterating with \(t=1\) yields \(g(j)=1+j(g(1)-1)\) for \(1\le j\le p-1\). The full two-column residue class supported on an apex and one base vertex has exactly the two lifts with apex offsets 1 and \(1-p\), so \(g(1)+g(1-p)=1\). Symmetry turns this into \(g(1)+g(p-1)=1\), but the affine formula makes the left side \(2+p(g(1)-1)=2\) in \(\mathbf F_p\). This contradiction settles every odd prime, and the cited characteristic-two theorem finishes the family.

The argument uses only necessary colon tests for explicitly identified primes; it neither presumes that the list of all cut-point sets has a particular form nor calls on an uncomputed coefficient. The earlier direct finite linear-system tests are optional sanity checks, not a proof substitute.

Run `node verify-co-xf.js` for independent cut-point and residue-lift consistency checks, including the smallest graph. The arguments above do not depend on these finite tests.
