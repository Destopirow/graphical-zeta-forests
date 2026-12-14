# Complete F-pure-threshold formula for the arbitrary-denominator binomial edge ideals

Frozen 2026-12-14 09:34 UTC. This replaces the preliminary characteristic-classification draft for the main positive-characteristic result. It strengthens specialization-fpt.md (the earlier split-prime result) to **every prime and every finite Frobenius layer**, with a purely symbolic proof. The earlier q=4 characteristic-two DP is only an independent small-case check, and is not used in this result.

## Theorem

For \(k\ge2\), let \(G_k\) have the base cycle \(A_i-B_i-C_i-D_i-A_{i+1}\) with \(0\le i<k\) modulo k. For \(0\le i<k-1\), attach an ear \(B_i-P_i-Q_i-A_{i+1}\) and private leaves \(L_i\) at \(P_i\), \(R_i\) at \(Q_i\). There are \(8k-4\) vertices and \(9k-5\) edges. For any prime p and \(q=p^e\), \(e\ge1\), write \(A=q-1\) and \(r=q/p\). Put
\[
 \nu_q(J_G)=\max\{N\ge0:J_G^N\not\subseteq\mathfrak m^{[q]}\}.
\]
Here \(J_G\) is the two-row binomial edge ideal over any field of characteristic p, and \(\mathfrak m\) is the ideal of all column variables. Then
\[
 \boxed{\ \nu_q(J_{G_k})=
 \begin{cases}
 (7k-3)A-A/k, & p\equiv1\pmod k,\\
 (7k-3)A-\lceil p/k\rceil r,& p\not\equiv1\pmod k.
 \end{cases}}
\]
In particular
\[
 \boxed{\ \operatorname{fpt}(J_{G_k})=
 \begin{cases}
 7k-3-1/k, & p\equiv1\pmod k,\\
 7k-3-\lceil p/k\rceil/p,& p\not\equiv1\pmod k.
 \end{cases}}
\]
The characteristic-zero log canonical threshold is \(7k-3-1/k\) by the previously independently verified characteristic-zero result and primal/dual certificate. Thus equality with the characteristic-zero threshold occurs exactly for \(p\equiv1\pmod k\) or \(p=k\). For \(p\bmod k\in\{2,\ldots,k-1\}\) the exact drop is \((k-(p\bmod k))/(kp)>0\).

Let \(H_{k,M}\) join \(M\ge1\) copies of \(G_k\) to the \(M\) odd vertices of a hub path \(0,1,\ldots,2M\), by one bridge from each odd vertex to \(C_0\) of its copy. Then for **every** p and q,
\[
 \nu_q(J_{H_{k,M}})=M\nu_q(J_{G_k})+2M A,\qquad
 \operatorname{fpt}(J_{H_{k,M}})=M\operatorname{fpt}(J_{G_k})+2M.
\]
These formulas include every finite layer; the threshold is its limit after division by q. The graphs are connected, planar, bipartite, simple, subcubic, and of treewidth two as in the earlier construction.

## 1. Finite feasibility and leading digits

Write \(D_{uv}=X_uY_v-X_vY_u\). The products \(\prod_eD_e^{K_e}\) of total exponent N generate \(J_G^N\), so an exponent vector witnesses \(\nu_q\) if the corresponding product has a nonzero coefficient at some monomial with every variable exponent \(\le q-1\). Call such products survivors. This is unaffected by extending the prime field. In any survivor the weighted degree at vertex v is at most \(2A\) by the total degree in \(X_v,Y_v\).

We use the finite forest inequalities
\[
  \sum_{e\in E(W)}K_e\le (|W|-1)A
\]
for induced vertex sets W of size at least two. Here is the short derivation from the known threshold upper bound. A homogeneous survivor F in \(I^N\) at q implies \(N/(q-1)\le\operatorname{fpt}(I)\): multiply by a monomial so its surviving exponent vector becomes \((q-1)\mathbf1\); the resulting L has total degree \(n(q-1)\) on n variables. In \(L^{1+q+\cdots+q^{j-1}}\), to reach \((q^j-1)\mathbf1\) reduce modulo q. The first monomial must have exponents all \(\equiv q-1\), and its exact total degree forces all equal to \(q-1\). Subtract and divide by q to repeat for each Frobenius factor. The coefficient is a product of nonzero Frobenius powers, proving the bound by the limit. For any induced W, the subproduct on its internal edges survives (otherwise its multiple is in the Frobenius ideal) and lies in the appropriate power of the complete-graph minor ideal on W. LaClair, *Invariants of binomial edge ideals via linear programs*, J. Algebr. Comb. 62:16 (2025), https://doi.org/10.1007/s10801-025-01439-x, Proposition 3.12 followed by Proposition 3.9 and the all-W row of his equation (4), gives \(\operatorname{fpt}(J_{K_W})\le |W|-1\). This proves the finite inequalities. In particular each edge exponent is \(\le A\). Observe also that \((q-1)^{-1}K\) belongs to the exact path-packing polytope used in the characteristic-zero certificate (no asymptotic row slack).

Finally, given a survivor at \(q=p^e\), the exponents \(a_e=\lfloor K_e/r\rfloor\) survive at p. Indeed their \(r\)-th Frobenius power divides the original product; a product lying in \(\mathfrak m^{[p]}\) would thereby force the original into \(\mathfrak m^{[q]}\). With deficiencies \(\Delta_e=A-K_e\), we have the exact digit identity
\[
        p-1-\lfloor K_e/r\rfloor=\lfloor\Delta_e/r\rfloor.
\]

## 2. Upper bounds from the cubic path and the core row

The cubic vertices of \(G_k\) induce the path obtained by concatenating the \(k-1\) four-vertex blocks \((B_j,P_j,Q_j,A_{j+1})\). Within each block \(B_j,P_j,Q_j,A_{j+1}\) are consecutive, and the only between-block cubic edge is \(A_{j+1}B_{j+1}\). For \(i=0,\ldots,k-1\), let \(T_i\) consist of \(B_j,Q_j\) in blocks \(j<i\) and \(P_j,A_{j+1}\) in blocks \(j\ge i\). Each \(T_i\) is independent, even at the cutoff: to select both endpoints of a between-block edge, one would need a block of the second type (selecting its $A$ port) followed by a block of the first type (selecting its $B$ port). Our ordering never does this. Thus its \(2(k-1)\) cubic vertices are incident to \(6(k-1)\) distinct edges. Let \(N_i\) be the set of edges not incident to any vertex of \(T_i\). The degree bounds at \(T_i\), and the edge bounds on \(N_i\), give
\[
          \sum_e K_e
          \ \le\ (7k-3)A-\sum_{e\in N_i}\Delta_e,
          \qquad 0\le i< k.                                  \tag{*}
\]
Indeed the constant is \(2A|T_i|+A(|E|-3|T_i|)=(|E|-|T_i|)A=(7k-3)A\).

Every edge of the core U lies in at least one \(N_i\). The edge \(A_iB_i\) is in \(N_i\); at an end of the index range the unmatched port is noncubic. Every \(B_iC_i\) is in \(N_0\), every \(D_iA_{i+1}\) in \(N_{k-1}\), and every \(C_iD_i\) in every \(N_i\). The ordinary forest row on U gives \(\sum_{E(U)}\Delta_e\ge A\), so some \(N_i\) has deficiency sum at least \(A/k\). This and (*) give the uniform upper bound \((7k-3)A-A/k\), sharp at split primes below.

Apply the same core forest row to the leading digit survivor \(a\) at p. The digit identity gives
\[
             \sum_{e\in E(U)} \lfloor\Delta_e/r\rfloor\ge p-1.
\]
Since the \(N_i\) together cover U and all these floors are nonnegative, at least one \(N_i\) has floor sum at least \(\lceil(p-1)/k\rceil\). Its deficiency sum is at least \(r\lceil(p-1)/k\rceil\). When \(p\not\equiv1\pmod k\), the two ceilings \(\lceil(p-1)/k\rceil=\lceil p/k\rceil\) agree, including the prime case \(p=k\). This proves the second claimed upper bound. This upper-bound step is exact at the finite level and uses no numerical approximation.

## 3. Coherent coefficient witnesses

Use the orientation
\[
 A_i\to B_i\to C_i\to D_i\to A_{i+1},\qquad
 P_i\to B_i,\ P_i\to Q_i,\ A_{i+1}\to Q_i,\ L_i\to P_i,\ Q_i\to R_i.
\]
When defining an edge product with this orientation, target the monomial formed by taking \(X_vY_w\) on every occurrence of arc \(v\to w\). If the incident weighted in- and out-sums are each at most A, the target is in the allowed box. A competing term choice producing that monomial switches a nonnegative number of terms per edge. Equal X-exponents at the vertices require those counts to be a circulation in the displayed directed graph, hence a sum of directed cycle flows. Only U can support a nonzero circulation, regardless of whether some powers are zero: leaves never occur, P has no incoming nonleaf arc, and Q no outgoing nonleaf arc. Thus all switches equal a common s on U and zero elsewhere. Because \(|E(U)|=4k\) is even, every contribution has the same determinant-product sign. Up to a fixed sign, the target coefficient is
\[
       \sum_{s\ge0}\prod_{e\in E(U)}\binom{K_e}{s},
\]
where a binomial coefficient outside its range is zero.

### Split primes

This previously independently verified certificate is reproduced for completeness. At \(q=p\) put \(g=(p-1)/k\) and \(B=p-1-g\). Use power B on \(A_iB_i\) and \(P_iQ_i\), power g on the two ends of each ear, and power \(p-1\) on all remaining edges. Each in/out total is at most \(p-1\) by \(B+g=p-1\). The coefficient is \(\sum_{s=0}^B\binom{p-1}{s}^{3k}\binom{B}{s}^k\). In \(\mathbf F_p\),
\(\binom{p-1}s=(-1)^s\) and \(\binom{p-1-g}s=(-1)^s\binom{g+s}{g}\).
Thus the sign cancels, and the sum extends over \(\mathbf F_p\) because \(\prod_{\ell=1}^g(s+\ell)\) vanishes at the omitted residues. The polynomial \(\binom{g+s}{g}^k\) has degree \(p-1\) and leading coefficient \((g!)^{-k}\). Only the leading power survives summation over the field, with sum \(-1\); therefore the coefficient is nonzero. The total exponent is \((p-1)(7k-3-1/k)\). Frobenius replication by the exact-degree complement argument of Section 1 supplies survivors of total exponent \(A(7k-3-1/k)\) at every \(q=p^e\), matching the upper bound.

### Nonsplit primes

Let \(h=\lceil p/k\rceil\). Choose nonincreasing integers \(d_0,\ldots,d_{k-1}\) between zero and h with sum p by filling in h until only a remainder remains; this is possible since \(kh\ge p\). In fact \(d_0=d_1=h\): if \(d_1<h\) then the sum would be at most \(k(h-1)+1\), whereas \(p>k(h-1)+1\) whenever \(p\not\equiv1\pmod k\). This also follows directly for \(h=1\) from \(p\ge2\). Put \(t_i=d_i r\).

On the core give exponent \(A-t_i\) to \(A_iB_i\), except that \(A_0B_0\) gets \(A-t_0+1\), and put exponent A on the other 3k core edges. On ear i the \(P_iB_i\) exponent is \(\ell_i=t_i-\mathbf1_{i=0}\), the \(A_{i+1}Q_i\) exponent is \(u_i=t_{i+1}\), and the \(P_iQ_i\) exponent is \(A-\max(\ell_i,u_i)\). Both private-leaf exponents are A. Every integer is between zero and A: \(1\le h\le p-1\), and \(t_0\ge1\). At B_i the two incoming weights sum exactly A when the ear is present, including the unit adjustment at B_0; at A_{i+1} the two outgoing weights sum exactly A. P_i and Q_i have the relevant split totals at most A by definition of the middle exponent, and the leaf totals equal A on the opposite side. All other vertices plainly have both totals \(\le A\). Thus the target lies within the box.

The exceptional \(A_0B_0\) power is \((p-d_0)r\), whose lower base-p digits are zero. Lucas's coefficient rule (equivalently, factor the binomial generating polynomial by Frobenius) restricts any nonzero switch term to \(s=j r\), \(0\le j<p\). The remaining variable powers are \((p-1-d_i)r+(r-1)\) with all lower digits \(p-1\), and the fixed core powers have all digits \(p-1\). Set \(D_0=d_0-1,\ D_i=d_i\) for \(i>0\). Then the top-digit factors on the variable edges are \(\binom{p-1-D_i}j=(-1)^j\binom{D_i+j}{D_i}\) in \(\mathbf F_p\). This holds on all \(j=0,\ldots,p-1\), also when the left side is zero, since then some factor \(j+\ell\) with \(1\le\ell\le D_i\) vanishes. The other 3k factors each equal \((-1)^j\), so all signs cancel. The resulting field sum is that of the polynomial
\[
 \prod_{i=0}^{k-1}\frac{(j+1)\cdots(j+D_i)}{D_i!}.
\]
Its degree is \(\sum_iD_i=p-1\), and its leading coefficient is nonzero. As in the split case, the sum is its negative leading coefficient and is nonzero.

It remains to count powers. The core sum is \(4kA-q+1\). Including the two leaves, ear i contributes \(3A+\min(\ell_i,u_i)\). For \(i>0\) the latter minimum is \(t_{i+1}\) by monotonicity; for \(i=0\) it is \(t_1-1\) by \(d_0=d_1\). Thus the total contribution of the ears is \(3(k-1)A+q-t_0-1\). The survivor has total \((7k-3)A-h r\), exactly the upper bound. This includes \(p=k\) and all primes \(p<k\).

## 4. The bridge formula

At a fixed q, any surviving H-product restricts to a survivor in each internal copy, bounding these M parts by \(M\nu_q(J_{G_k})\). Every remaining edge of H, whether path edge or bridge, meets exactly one of the M odd hub vertices. Each such vertex has weighted degree at most \(2A\), so the remaining sum is at most \(2MA\). Conversely choose independently maximal survivors in the copies and a product of all hub-path minors to power A, omitting bridges. The coherently oriented path has target within the box with coefficient \(\pm1\) (no nonnegative circulation on a directed path). The variable sets are disjoint, so these products survive jointly. This gives the exact \(\nu_q\) identity, including when rounding the threshold of the whole graph would give a different answer.

## Scope and reproducibility

Run `node verify-complete-fpt.js` for an exact small coefficient and degree-certificate replay, including both formulas and multiple all-characteristic families. The proof needs no exhaustive search and the general witness is explicit. An older standalone DP corroborates the smallest strict-drop example, \(k=3,p=2\), but is superseded by the general formula. The independently verified characteristic-zero equality and graphical zeta results are different invariants; the present calculation uses LaClair's published upper bound above, not a positive-characteristic comparison conjecture and not the 2026 LaClair–McCullough result on F-purity of the quotient ring. We do not assert a formula for arbitrary graphs outside this family.

Equivalent unified form: subtract \(\max\{\lceil(q-1)/k\rceil,(q/p)\lceil(p-1)/k\rceil\}\) from \((7k-3)(q-1)\). For the threshold, subtract \(\max\{1/k,\lceil(p-1)/k\rceil/p\}\) from \(7k-3\). The companion script checks 325 exact coefficient witnesses (260 nonsplit) and the cubic-set covers for all \(2\le k\le120\). A second script, `verify-complete-fpt-independent.js`, checks the cut covers and performs a literal Pascal expansion with no cycle or Lucas assumption, across 46 cases. Both are finite regression tests, not premises of the general theorem.
