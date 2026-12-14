# Exact Frobenius exponents for LaClair's nontraceable Example 6.3

2026-12-14. This resolves the characteristic-independent F-threshold suggested after Example 6.3 of Adam LaClair, *Invariants of binomial edge ideals via linear programs*, J. Algebr. Comb. **62**, 16 (2025), https://doi.org/10.1007/s10801-025-01439-x. We use the final journal numbering, not a guess about Fig. 7. The example is **not unmixed**, so this is separate from the paper's Question 6.5.

The graph uses the published labels 1,…,10. Its edges are exactly
\[
 12;\quad 23,24,34;\quad 35,57,46,68;\quad 78,79,89;\quad 9\,10 .
\]
This is the list of entries in the displayed bilabeling in Example 6.3 and the edges of Fig. 7. In particular the two triangles have vertices \(2,3,4\) and \(7,8,9\); the rails \(3,5,7\) and \(4,6,8\) each have a degree-two interior; the leaves are 1 and 10. It is nontraceable: both rails would be forced in a Hamilton path from 1 to 10, crossing the left-right separation exactly twice, but the two prescribed endpoints are on opposite sides. It is not unmixed: deleting \(\{3,4\}\) gives two connected components, and restoring either of 3 or 4 connects those two, so this is a cut set with \(2\ne|\{3,4\}|+1\) components.

For an arbitrary prime p and \(q=p^e\) with \(e\ge1\), put \(A=q-1\) and let \(\nu_q\) be the maximal total exponent of a product of edge minors not in the q-th Frobenius power of the homogeneous maximal ideal. Then
\[
      \nu_q=
      \begin{cases}
        9(q-1),&p\text{ odd},\\
        9(q-1)-1,&p=2 .
      \end{cases}
      \qquad\text{Consequently}\qquad \operatorname{fpt}(J_G)=9 .
\]
These are finite-layer identities, not just the asymptotic threshold. The products with a surviving monomial in the exponent box generate the criterion for the ideal power, as in the previous complete F-pure-threshold formula.

## 1. Upper bounds

In a survivor each variable exponent is at most A. Hence the total degree in the two variables at each vertex is at most \(2A\). Every individual edge power is at most A: if its exponent were at least q, its factor \(D_{uv}^q=X_u^qY_v^q-X_v^qY_u^q\) would already lie in the Frobenius ideal. The leaf degrees are therefore at most A. Sum the degree bounds for the two leaves and eight other vertices and divide by two to get \(9A\).

If a product has exponent sum \(9A\) and survives, equality in all these inequalities makes the two leaf powers A and saturates every other vertex to degree \(2A\). In particular vertices 5 and 6 force each rail edge to power A. At every vertex of either triangle the incident triangle powers therefore sum to A, and these three equations force each triangle power \(A/2\). In characteristic two A is odd, so equality is impossible.

## 2. Prescribed exponents and term variables

Both constructions use power A on the leaves and rails. Orient the rails \(3\to5\to7,\ 4\to6\to8\), and orient the leaf edges \(1\to2,\ 9\to10\). The orientation on the triangle edges is \(2\to3,2\to4,3\to4\) and \(7\to9,8\to9,7\to8\). On an oriented arc \(v\to w\), call \(X_vY_w\) the forward term, and allow its number of selections to vary between 0 and the edge power. The other occurrences use the reverse term. The leaf target exponents force their two edges to use all forward terms. Targets at 2 and 9 will always force the four triangle edges \(2\to3,2\to4,7\to9,8\to9\) to use all forward terms as well: at 2 choose X-exponent equal to the sum of its two triangle powers (the leaf is incoming); at 9 choose X-exponent A from its outgoing leaf (the two triangle edges must then point in). At each relay 5 and 6 choose X-exponent A, making the number of forward terms the same on both edges of its rail. Denote those common counts by u and v, respectively. Denote the numbers of forwards on \(3\to4,7\to8\) by z and w. This lists all remaining degrees of freedom.

### Odd p

Use \(g=A/2\) as the power of all six triangle edges. Give X-exponent A to vertices 3,4,7,8. The equations at 3,4 are
\(u=A-z,\ v=g+z\); at 7,8 they give \(w=g-z\).
Thus \(0\le z\le g\) describes all choices producing the target monomial. Every chosen X or Y exponent is at most A. Changes in z switch equally many forward and reverse terms in total across the six varying edges: two counts u change by \(-1\), two counts v by \(1\), and \(z,w\) change by \(1,-1\). All target contributions have one common determinant-product sign. Their coefficient, up to sign, is
\[
 \sum_{z=0}^{g} \binom{g}{z}\binom{g}{g-z}
             \binom A{A-z}^{2}\binom A{g+z}^{2}.
\]
For \(A=q-1\), \(\binom A{s}\equiv(-1)^s\bmod p\) by the base-p binomial rule, or by \((1+X)^{q-1}=(1+X^q)/(1+X)\) in the field. The squared factors equal one, so the coefficient is \(\binom{2g}{g}=\binom Ag\not\equiv0\bmod p\) by Vandermonde. This establishes the paper's suggested nonvanishing at all odd primes and exponents, rather than just tested instances.

### Characteristic two

Let \(r=q/2\) and \(B=r-1\), so \(A=B+r\). On the left triangle use power r on \(3\to4\) and B on the other two. On the right triangle use power r on \(7\to9\) and B on the other two. Give X-exponent A to 3,4,7,8. Then the equations yield
\[
              u=A-z,\qquad v=B+z,\qquad w=B-z.
\]
At vertices 2 and 8 the total degrees are \(2A-1\), with respective X-exponents \(A-1\) and A; the other six nonleaves have degree \(2A\) and X-exponent A. The leaves also fit the box. As \(0\le w\le B\), necessarily \(0\le z\le B\). Since \(r=2^{e-1}\), \(\binom r z\) vanishes mod 2 for \(1\le z\le B\). At \(z=0\) all other factors are odd: the only nontrivial full-power rail binomial is \(\binom A B\), appearing twice, and the two right/left low horizontal selections are full or at endpoints. Thus there is exactly one nonzero contribution to the target. The total edge power is \(6A+2r+4B=9A-1\). This proves the stated exact finite exponent also in characteristic two, where the paper's even-A ansatz cannot directly be used.

## Reproduction

Run `node verify-example-6-3.js`. The verifier uses a literal Pascal expansion of all twelve edge factors with per-vertex exponent constraints. It checks 18 finite layers across five primes, the Hamilton-path impossibility by enumeration, and the cut-point property of $\{3,4\}$. A separate implementation independently rebuilt the published graph and checked 16 finite layers. The formulas above are proved symbolically, not inferred from these replays.
