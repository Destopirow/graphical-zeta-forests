# Induced holes force iterated-cone determinantal facet ideals to be nonradical

Research note, 14 December 2026. Let \(G\) be a graph. Fix \(r\ge3\), adjoin \(r-2\) cone vertices to its 1-dimensional simplicial complex, and let each facet consist of all cone vertices and one edge of \(G\). Write \(Z\) for the \(r\times(r-2)\) matrix of cone columns and \(v_i\) for each old vertex column. The corresponding **maximal** determinantal facet ideal is
\[
I_r(G) = (d_{ij}:ij\in E(G)),\qquad d_{ij}=\det[Z,v_i,v_j].
\]
Isolated old graph vertices contribute free columns. It is not the generalized binomial edge ideal \(J_{r,G}\) (whose generators are 2-minors instead). 

**Theorem.** If \(G\) has an induced chordless cycle of length \(\ell\ge4\), then \(I_r(G)\) is not radical over **any** field, for every \(r\ge3\). Thus chordality of the underlying graph is necessary for an iterated-cone DFI to be radical, and in particular for its quotient to be \(F\)-pure in positive characteristic. No sufficiency of chordality is asserted. In the \(C_4\) case an explicit nonzero class squares to zero. The original three-row \(C_4\) case was already identified computationally as a nonradical example by Benedetti–Seccia–Varbaro, Example 73; an explicit field-independent certificate, all iterated cones, and all induced holes are the additions here.

## 1. A nilpotent for an induced hole, across all fields

It suffices to work on the hole itself: setting the old columns off the induced cycle to zero maps \(I_r(G)\) onto \(I_r(C_\ell)\); including the cycle variables sends its generators into \(I_r(G)\), with deletion a left inverse. The smaller quotient is thus a subring (an algebra retract), and a nonzero nilpotent survives in the bigger one.

For \(C_\ell\), choose two nonadjacent vertices \(i,j\) and let \(L,R\) be the nonempty sets of internal vertices of the two cycle paths between them. For any \(a\in L,b\in R\) let \(M_{ab}\) be the \((r-1)\)-minor formed by all but a distinguished first cone column together with \(v_a,v_b\), using rows \(1,2,4,5,\ldots,r\). Thus for \(r=3\) it is the \(2\times2\) minor in rows 1,2 on \(v_a,v_b\). The product
\[
 B=d_{ij} \prod_{a\in L,\ b\in R}M_{ab}
\]
belongs to \(\sqrt{I_r(C_\ell)}\). Work first over an algebraic closure and at any common zero of the edge minors. If \(Z\) has rank below \(r-2\), then \(d_{ij}=0\). Otherwise quotient the column space by \(\operatorname{span}Z\), of dimension \(r-2\). If \(d_{ij}\ne0\), the projections of the two endpoints form linearly independent vectors of the two-dimensional quotient; each edge of either path has dependent projections. Along a path on which every projection is nonzero, consecutive dependencies would make all projections proportional. Hence each path has an internal projected zero. For the corresponding \(a,b\), all columns of \(M_{ab}\) belong to \(\operatorname{span}Z\), so \(M_{ab}=0\). This proves pointwise vanishing. The Nullstellensatz supplies a power of \(B\) in the extended ideal, and faithful flatness of a field extension contracts that membership to the given field.

To show \(B\notin I_r(C_\ell)\), use an explicit Artin ring
\[
A_k=k[e,h]/(eh,e^2-h^2),\qquad c=e^2=h^2.
\]
Here \(c\ne0\) over every field: in degree two the defining ideal has exactly the span of \(eh,e^2-h^2\), which does not contain \(e^2\). Both cubes vanish, so this is finite-dimensional. In the first three rows use
\[
z=(e,h,c),\quad
v_i=(1,0,e),\quad v_j=(0,1,h),\quad
v_a=(1,0,0)\ (a\in L),\quad v_b=(0,1,0)\ (b\in R).
\]
Set later rows of these columns to zero, and assign each other cone column its respective coordinate unit vector in rows \(4,\ldots,r\); this is empty for \(r=3\). Multirank expansion then reduces each \(d\) to the corresponding three-row determinant up to the same overall sign. The four possible end-edge minors vanish by \(e^2=c=h^2,\ eh=0\); the internal edges vanish since their two vectors are identical. Every \(M_{ab}\) maps to \(+1\) or \(-1\) (a fixed reorder of unit vectors). The test minor \(d_{ij}\) maps up to the overall sign to \(c-e^2-h^2=-c\ne0\). Consequently the image of \(B\) is nonzero although the image of \(I_r(C_\ell)\) is zero. This supplies a uniform all-characteristic nonmembership witness.

The nilpotence also has a direct polynomial exponent bound. Set \(d=d_{ij}\), \(\alpha_v=\det[Z,v_v,v_j]\), and \(\beta_v=\det[Z,v_i,v_v]\), where \(v_v\) denotes the column at old vertex \(v\). On an edge \(v w\), the two-dimensional Plücker relation gives \(\alpha_v\beta_w-\alpha_w\beta_v=d\,d_{vw}=0\) modulo \(I_r(C_\ell)\). On either path the first internal vertex has \(\beta=0\) and the last has \(\alpha=0\). For any ordered product selecting one of \(\alpha,\beta\) at each internal vertex of one path, move its first \(\beta\) left across adjacent \(\alpha\)'s using that relation; the result vanishes at the first vertex. A product with no \(\beta\) vanishes at the last vertex. Thus every such product on a whole side is zero.

Cramer's column identity gives \(d\,v_v\) as a linear combination of the cone columns plus \(\alpha_v v_i+\beta_v v_j\). In \(d^2M_{ab}\), expand by using this identity in both old columns. Every term surviving that determinant contains at least one \(\alpha\) or \(\beta\) of \(a\) or \(b\), since if both use only the cone span the determinant has \(r-1\) columns in an \(r-2\) column span. In the expansion of \(\prod_{a,b}d^2M_{ab}\), every surviving term has selected one of \(\alpha,\beta\) at every vertex of \(L\), or at every vertex of \(R\): if there were an unselected vertex on both sides, the factor for their particular pair would have selected neither. This term vanishes by the path-product rule. Hence \(d^{2|L||R|}\prod M_{ab}\in I_r(C_\ell)\) and \(B^{2|L||R|}\in I_r(C_\ell)\). Choosing the endpoints at distance exactly two along the circle gives \(|L||R|=\ell-3\), and hence the explicit exponent \(2(\ell-3)\). The earlier geometric proof is an independent verification of radical membership.

## 2. An explicit square-zero class and two-coefficient certificate for the \(C_4\) cone

Take old cyclic labels \(1,2,3,4\), \(i=1,j=3\). Write \(M=M_{24}\) and \(B=d_{13}M\). The alternating dependence relation for \(r+1\) columns \([Z,v_1,v_2,v_3]\) expresses \(d_{13}v_2\) as an \(R\)-linear combination of the cone columns modulo \(I_r(C_4)\): the other two old vector coefficients are up to signs \(d_{12},d_{23}\), both generators. The same relation on \([Z,v_1,v_4,v_3]\) does this for \(d_{13}v_4\), since \(d_{14},d_{34}\) vanish. By multilinearity \(d_{13}^2M\) is a determinant with \(r-1\) columns all in the span of the \(r-2\) cone columns modulo the ideal, so it is zero. Thus \(B^2=0\) in the quotient; §1 already proves the class itself nonzero.

For concreteness here is also a direct coefficient-only proof of the original three-row nonmembership, valid over any field. In three rows let \(Z=z\) and \(M=v_{2,1}v_{4,2}-v_{2,2}v_{4,1}\). Encode a monomial of degree one in each of \(z,v_1,v_2,v_3,v_4\) by its five row indices in that order. Consider the linear functional
\[
\lambda(F)=[23112]F-[12312]F .
\]
In addition to column multidegree \((1,1,1,1,1)\), both monomials have row multidegree \((2,2,1)\). In this homogeneous piece the ideal is spanned by each edge determinant times the two products filling the other two old columns with rows 1,2 or 2,1. In these eight products exactly one, \(d_{12}\,v_{3,1}v_{4,2}\), contributes to either displayed monomial, with coefficient \(+1\) at both (the \(2,3,1\) and \(1,2,3\) terms in \(d_{12}\)); the other seven give zero there. Thus \(\lambda(I_3(C_4))=0\) in this piece. For \(B=d_{13}M\) the first coefficient is \(+1\), the second is zero, since its \(v_2\)-row and \(v_4\)-row contribution must be \(1,2\) or \(2,1\). Hence \(\lambda(B)=1\). This two-entry test is over \(\mathbb Z\), so does not need division or a prime restriction. To lift nonmembership from three rows by a second method, specialize the other \(r-3\) cone columns to distinct coordinate unit vectors in rows \(4,\ldots,r\), and all later coordinates of \(z,v_1,v_2,v_3,v_4\) to zero. The edge ideal maps to the three-row edge ideal, while \(d_{13}M\) maps to the three-row witness, up to sign.

## 3. What this does not claim

The literature's Example 73 has facets \(124,145,234,345\): the cone vertex is \(4\), and the remaining edges form \(1-2-3-5-1\). The same paper's Lemma 46 discusses arbitrary iterated cones \(Q_d\) over the square as weakly-closed but not semi-closed complexes. The above gives an explicit all-field failure of radicality for every one of those \(Q_d\), and the general induced-hole extension is independent of any labeling/weak-closure issue.

For a different necessary condition on these cones, on an open chart on which \(Z\) has rank \(r-2\), ordinary invertible row/column operations exhibit the localized quotient as a polynomial/localized polynomial extension of the **ordinary two-row binomial edge quotient of \(G\)**: write the cone matrix as \(Z=[A;C]\), with \(A\) the invertible \((r-2)\times(r-2)\) pivot, and the old columns as \([U;V]\). In the chart put \(Y=V-CA^{-1}U\). The determinant becomes \(d_{ij}=(\det A)\det[Y_i,Y_j]\), up to an overall row-order sign. Thus the chart ring is \((k[Y]/J_{2,G})[A,C,U,(\det A)^{-1}]\). It retracts onto the ordinary quotient by assigning \(A\) the identity and \(C,U\) zero, so the inverted determinant evaluates to one. Since \(F\)-purity localizes and descends along algebra retracts, an ordinary two-row obstruction to \(F\)-purity transfers to the coned DFI even when no induced hole is available. The open-chart observation alone would not detect the above nilpotents, which vanish on all full-rank-cone charts. Neither condition is asserted to classify DFI radicality or \(F\)-purity.

Sources: Benedetti–Seccia–Varbaro, *Hamiltonian paths, unit-interval complexes, and determinantal facet ideals*, Example 73 and Lemma 46, https://arxiv.org/html/2101.09243v2 ; DOI https://doi.org/10.1016/j.aam.2022.102407 . LaClair–McCullough mention DFIs as a future direction in §11, https://arxiv.org/html/2601.15403v2 . No priority claim is made for the elementary determinant identities or the cited three-row example.

## Independent replay

`node verify-coned-dfi.js` evaluates the Artin-ring construction over the integer structure constants in 315 instances, covering all pairs of nonadjacent endpoints with one endpoint fixed on cycles of lengths 4–12 and row counts 3–9. It checks 2,940 edge determinants, 3,465 smaller minor factors, and the eight coefficient products for the three-row square. The integer calculations specialize in every characteristic. The proof above, not the finite replay, gives the universal statement and explicit nilpotence exponent.
