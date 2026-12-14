# Exact characteristic classification of threshold equality for the denominator family

**Update:** [The complete formula](COMPLETE-FPT.md) now determines every numerical threshold and every finite Frobenius exponent for this family. This independently verified earlier note records the equality classification and a separate characteristic-two proof.

Separate supplement to the [denominator-family proof](DENOMINATORS.md) and the [split-prime coefficient construction](SPLIT-PRIME-FPT.md). Graphs G_k and H_{k,M} use exactly the labeling of those notes. Thresholds in positive characteristic are taken at the homogeneous origin. No external computation is needed; the companion JS is a small exact replay.

## Results

Set \(\lambda_k=7k-3-1/k=\operatorname{lct}(J_{G_k,\mathbf C})\). For every integer \(k\ge2\) and prime \(p\),
\[
 \operatorname{fpt}(J_{G_k,\mathbf F_p})=\lambda_k
 \quad\Longleftrightarrow\quad p\equiv1\pmod k\quad\text{or}\quad p=k.
\]
For both equality cases and every \(q=p^e\) with \(e\ge1\), the finite Frobenius survival exponent is exactly
\(\nu_q(J_{G_k})=\lfloor (q-1)\lambda_k\rfloor\).
For every p and q we also have
\[
 \nu_q(J_{H_{k,M}})=M\nu_q(J_{G_k})+2M(q-1),\qquad
 \operatorname{fpt}(J_{H_{k,M}})=M\operatorname{fpt}(J_{G_k})+2M.
\]
In particular the same equality classification holds for the bridged connected family. A nonsplit exact value is
\[
 \operatorname{fpt}(J_{G_3,\mathbf F_2})=35/2<53/3,\qquad
 \operatorname{fpt}(J_{H_{3,M},\mathbf F_2})=39M/2.
\]
The other nonsplit numerical values are not classified here. These results do not concern F-purity of the quotient by \(J_G\).

## 1. Two finite-product facts

Write \(D_{uv}=X_uY_v-X_vY_u\), let \(\mathfrak m\) be the ideal of all variables, and call an edge product \(\prod_e D_e^{K_e}\) surviving at q when it is not in \(\mathfrak m^{[q]}\). Because the products of specified total exponent generate the ordinary ideal power, \(\nu_q\) is the maximum total exponent of a surviving product. The threshold is \(\lim_{e\to\infty}\nu_{p^e}/p^e\).

First, every nonzero homogeneous survivor F in \(I^R\) implies \(R/(q-1)\le\operatorname{fpt}(I)\). Indeed choose a surviving monomial of F and multiply by the complement monomial to make the chosen exponents \(q-1\) in all N variables. Call the result L; its total degree is \(N(q-1)\). In the Frobenius product \(L^{1+q+\cdots+q^{j-1}}\), reduction of an exponent vector modulo q forces any first-factor monomial contributing to the all-\((q^j-1)\) target to have every exponent congruent \(q-1\). Its total degree then forces all exponents exactly \(q-1\). Repeat after subtracting and dividing by q. The surviving target coefficient is the product of Frobenius powers of the original nonzero one. Taking \(j\to\infty\) gives the stated lower bound.

Consequently, if the edge product K survives at q, \(K/(q-1)\) belongs to LaClair's undirected path-packing polytope, equation (4) of https://doi.org/10.1007/s10801-025-01439-x. The weighted degree bound follows from total degree in \(X_v,Y_v\) at each vertex. For every induced vertex set W, the subproduct of its internal edges also survives; otherwise the original is a multiple of a member of the same Frobenius ideal. The subproduct lies in \((J_{K_W})^{\sum_{e\in E(W)}K_e}\). Apply the preceding homogeneous lower bound and LaClair Proposition 3.12 plus Proposition 3.9, with the all-W forest row giving \(\operatorname{fpt}(J_{K_W})\le |W|-1\). This gives the exact finite forest constraint. This argument uses only the upper bound, not any assertion about a characteristic-zero limit.

Second, for powers \(q_0=p^{e_0}\mid Q=p^e\), the edge product with exponents \(\lfloor K_e/(Q/q_0)\rfloor\) survives at \(q_0\) if K survives at Q. Its \((Q/q_0)\)-th Frobenius power divides the original edge product. If that factor came from \(\mathfrak m^{[q_0]}\), it and its multiple would lie in \(\mathfrak m^{[Q]}\). In particular, if surviving families \(K^{(Q)}/Q\) converge to \(x\) with \(x_e>0\), then for any fixed \(q_0\) the exponents \(\alpha_e=\lceil q_0x_e\rceil-1\) give a survivor at \(q_0\); the quotients just considered are all at least \(\alpha_e\) for sufficiently large Q, as \(q_0x_e>\alpha_e\). If some \(x_e=0\), use \(\alpha_e=0\) at those edges instead. This extraction does not assume that a limit lies on a particular side of a rounding discontinuity.

## 2. The optimum face of the undirected primal, and the nonsplit obstruction

Recall the base 4k-cycle U formed by \(A_i-B_i-C_i-D_i-A_{i+1}\), with indices modulo k. The attached ear for \(0\le i<k-1\) is \(B_i-P_i-Q_i-A_{i+1}\), and the private leaf pairs are \(P_iL_i,Q_iR_i\). Put \(t=1/k\). In the earlier certificate the primal weights were \(1-t\) on \(A_iB_i\), 1 on the other core edges, \(t,1-t,t\) on the three ear edges, and 1 on both leaves. Its optimal dual has positive full-cycle multiplier \(1/k\), positive degree prices exactly at \(A_1,\ldots,A_{k-1}, B_0,\ldots,B_{k-2}\) and all \(P_i,Q_i\), and positive pair prices on all leaves and all fixed-weight core edges except \(B_0C_0,D_{k-2}A_{k-1}\). These are the explicit prices in [the denominator-family proof](DENOMINATORS.md). Thus at every optimum, all the named degree rows equal two, all the named pair rows equal one, and the core has total \(4k-1\).

In an arbitrary optimum let \(b=1-x_{B_0C_0}\) and \(d=1-x_{D_{k-2}A_{k-1}}\). Each leaf-pair edge is fixed at one, so the degree equations at P and Q force the two ends of ear i to have a common weight \(t_i\), and its middle weight to be \(1-t_i\). At internal \(A_i,B_i\) the degree equations give \(t_{i-1}=t_i\) (this concerns \(1\le i\le k-2\)). At the end ports they give \(x_{A_0B_0}=1-t_0+b\) and \(x_{A_{k-1}B_{k-1}}=1-t_{k-2}+d\). All other variable core weights equal \(1-t_i\). The missing weights b,d in those two positions cancel the added b,d in the neighboring variable edges in the full-core sum, giving \(k t_i=1\) and hence \(t_i=t\). By the unit edge caps, \(0\le b,d\le1/k\). These are the only possible optima, with all edges strictly positive. They are all feasible: at each endpoint shift replace, in the corresponding one of the k primal forests, the omitted variable edge by its named neighboring fixed edge. The core remains a tree, so the same ear and leaf choices still make a forest. These independent endpoint choices give each of the four corner configurations, and convexity fills the rectangle. In particular, the deficits \(s_e=1-x_e\) on U consist of \(k-2\) fixed values \(1/k\), two pairs each of sum \(1/k\), and zero otherwise.

Now suppose \(p\bmod k=r\ge2\) but \(\operatorname{fpt}=\lambda_k\). Choose maximizing surviving products along \(Q=p^e\to\infty\) and pass to a convergent subsequence of normalized exponents \(K^{(Q)}/Q\). Finite feasibility and the threshold assumption make its limit x an optimum of the just-described primal. Extract a survivor with \(\alpha_e=\lceil p x_e\rceil-1\) at \(q_0=p\). On U,
\[
 \alpha_e=p-1-\lfloor p s_e\rfloor,\qquad
 \sum_{e\in E(U)}\lfloor p s_e\rfloor\le k\lfloor p/k\rfloor=p-r.
\]
For each split pair use \(\lfloor a\rfloor+\lfloor b\rfloor\le\lfloor a+b\rfloor\), including exact integer parameters. Thus the \(\alpha\)-sum in U is strictly greater than \((p-1)(4k-1)\), a contradiction. The only possible remainder zero for prime p, \(k\ge2\), is \(p=k\).

## 3. The two equality cases and every finite layer

For \(p\equiv1\pmod k\), [the split-prime proof](SPLIT-PRIME-FPT.md) constructs a survivor of total exponent \((p-1)\lambda_k\) at p using a coherently oriented core and a one-variable finite-field coefficient. Frobenius replication as in Section 1 gives survivors of total \((q-1)\lambda_k\) at every q. The finite polytope upper bound proves these exact.

Now let \(p=k\) be prime, \(q=p^e\), \(r=q/p\), \(A=q-1\), and \(B=A-r\). Use exponent A on the nonvariable core edges and on all leaves. On \(A_iB_i\) use B, except \(A_0B_0\) has \(B+1\). Each ear has endpoint powers r and middle power B, except \(P_0B_0\) has power \(r-1\). Orient the core coherently \(A_i\to B_i\to C_i\to D_i\to A_{i+1}\). Orient the ear \(P_i\to B_i,\ P_i\to Q_i,\ A_{i+1}\to Q_i\) and the leaves \(L_i\to P_i,\ Q_i\to R_i\).

Choose the monomial obtained by taking the \(X_vY_w\) term on \(v\to w\). At B_0 its incoming weight \((B+1)+(r-1)=A\); at P_0 its outgoing weight is \(A-1\). Other matched port and ear totals are A because \(B+r=A\), while unmatched terminals and leaves have totals at most A. Thus the target survives if its coefficient is nonzero. Any other choice of terms giving it differs by a nonnegative circulation in this orientation. Only the core can carry a nonzero circulation, so it switches the same \(s\) occurrences on every core edge. All such signs agree since the length \(4k\) is even.

By Lucas's theorem the factor \(\binom{B+1}{s}\) for \(B+1=(p-1)r\) is zero unless \(s=j r\), with \(0\le j\le p-1\). The other small core edges have \(B=(p-2)r+(r-1)\), so they restrict \(j\le p-2\). The A-edges and the exceptional edge contribute \((-1)^j\) each in the surviving terms, and the other \(p-1\) variable edges contribute \((-1)^j(j+1)\) each, using \(\binom{p-2}j=(-1)^j(j+1)\bmod p\). The total sign exponent along the core is even. The target coefficient, up to a fixed sign, is consequently
\[
            \sum_{j=0}^{p-2}(j+1)^{p-1}=p-1\equiv-1\pmod p.
\]
This includes p=2. The total exponent, counting core and ears (including their two leaves), is
\[
 (4kA-kr+1)+\big((k-1)(3A+r)-1\big)
     =(7k-3)A-r=\lfloor A\lambda_k\rfloor.
\]
The finite bound from Section 1 proves equality at every layer, and dividing by q proves equality of the threshold.

## 4. Exact nonsplit value for \(G_3\) in characteristic two

For any survivor at q, extract its leading binary digit at \(q_0=2\). Because the sum of those 12 digit exponents on U is at most 11, there is at least one core edge e with leading digit zero. Its normalized value in \(x=K/(q-1)\) is at most \(1/2\). We now give an upper bound \(35/2\) for every feasible x with this property, not just an optimal primal.

For the five core edges \(C_iD_i\) for \(i=0,1,2\), \(B_2C_2\), and \(D_2A_0\), the earlier optimal dual's pair (edge-box) price is \(2/3\). When its primal bound is replaced by \(1/2\) this same dual gives cost \(53/3-(2/3)/2=52/3<35/2\). For the other seven edges, use one of four independent sets of four cubic vertices: \(T_1=\{A_1,A_2,P_0,P_1\}\), \(T_2=\{A_2,B_0,P_1,Q_0\}\), or their reflections, where reflection interchanges \(A_i\) with \(B_{2-i}\), \(C_i\) with \(D_{1-i\bmod3}\), \(P_i\) with \(Q_{1-i}\), and \(L_i\) with \(R_{1-i}\). The set \(T_1\) misses both endpoints of \(A_0B_0,B_0C_0\); \(T_2\) does so for \(D_0A_1,A_1B_1\); their reflections cover all remaining three possibilities. Thus the four degree bounds cover 12 of the 22 edges with no overlaps, leaving ten including e. The ten are individually at most one, with e at most \(1/2\). Hence the objective is at most \(4\cdot 2+9+1/2=35/2\).

For the lower bound let \(A=q-1,\ h=q/2-1\). Use power \(h+1\) on \(A_0B_0\), power h on \(A_1B_1,B_0P_0,P_0Q_0,Q_0A_1,B_1P_1,P_1L_1\), zero on \(Q_1A_2\), and power A on all other 14 edges. Orient the core as before. In ear 0 use \(P_0\to B_0,P_0\to Q_0,A_1\to Q_0,L_0\to P_0,Q_0\to R_0\). On the positive edges of ear 1 use \(R_1\to Q_1\to P_1\to B_1\), and \(P_1\to L_1\). At every vertex, the total incoming and outgoing exponents are each at most A: at B_0 the small incoming totals are \(h+1+h=A\); at the other split vertices the relevant totals are \(2h=A-1\), and each remaining nonzero total is A or a single smaller power. Only the core can carry a nonzero circulation. Its coherent coefficient has alternate choices indexed by uniform switched count \(s\le h\) on the core. The edge having exponent \(h+1=2^{e-1}\) has \(\binom{h+1}{s}\) even for \(1\le s\le h\); only \(s=0\) contributes, giving coefficient one in characteristic two. Therefore for every q the product survives, and the total exponent \(14(q-1)+7(q/2-1)+1\) divided by q tends to \(35/2\). Together with the upper bound this proves the exact threshold. No claim is made about exact finite \(\nu_q\) in this nonsplit case.

## 5. Exact additivity in the bridged family

For H_{k,M}, the product induced on each copy of G_k must survive at q, contributing at most \(\nu_q(J_{G_k})\). Each remaining edge, whether bridge or hub-path edge, is incident to exactly one of the M odd hub vertices. For each such vertex the weighted degree is at most \(2(q-1)\). Hence the sum of remaining exponents is at most \(2M(q-1)\). For the reverse inequality take maximal survivors inside each copy, and the hub-path minors to power \(q-1\), ignoring bridge minors. The sets of variables are disjoint. A coherent path orientation gives a monomial with all exponents at most \(q-1\) and coefficient \(\pm1\); no alternating term selection preserves its exponents since a directed path supports no nonzero circulation. The product of these survivors survives, proving the exact identity and all stated consequences.

## Reproduction and source boundaries

Run `node verify-fpt-characteristic.js`. It checks the upper certificates for all 12 core edges when \(k=3,p=2\), exactly evaluates the coherent finite-field coefficients at small equality-case and nonsplit layers, and exhausts the four optimal products at \(k=3,q=4\) by a second dynamic check (the latter is not needed for the proof).

LaClair's 2025 upper bound (Propositions 3.12 and 3.9) and the independently verified characteristic-zero equality are the named upstream dependencies. The primary follow-up LaClair–McCullough, “F-Purity of Binomial Edge Ideals”, https://arxiv.org/abs/2601.15403, studies a different quotient-ring invariant. No result of that work is assumed here. The characterization above refers to this specific family, not to arbitrary binomial edge ideals.

The supplemental script `verify-fpt-characteristic-independent.js` uses literal Pascal expansions and an exact cut of capacity 35 in the doubled bipartite network for each of the 12 capped-edge cases. It verifies the coefficient witnesses for p = k at nine small levels and for $(k,p)=(3,2)$ at the first six levels. The proof does not rely on these scripts or on floating-point comparisons.
