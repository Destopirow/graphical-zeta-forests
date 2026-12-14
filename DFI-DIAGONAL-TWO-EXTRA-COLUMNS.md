# A diagonal Gröbner classification on two extra columns

Research note, 14 December 2026. Let \(r\ge3\), \(n=r+2\), and \(X\) be a generic \(r\times n\) matrix with its columns ordered \(1,\ldots,n\). For a retained set of maximal minors, define a graph \(H\) on the column labels by putting \(ij\in E(H)\) exactly when the maximal minor **omitting** columns \(i,j\) is retained. The natural generators form a Gröbner basis for a diagonal term order over a field if and only if at least one of the following holds:

1. Their diagonal leading monomials are pairwise coprime (including the empty or one-generator case).
2. They are all maximal minors on one full \(r+1\)-column submatrix (omit a fixed column \(z\)); optionally add one extra facet in the following two cases: if \(z=1\), add the minor omitting \(n-1,n\); if \(z=n\), add the minor omitting \(1,2\).
3. They consist exactly of the union of the full maximal-minor sets on \([1,n-1]\) and \([2,n]\).
4. All maximal minors are retained.

Thus if two facets with overlapping diagonal leading monomials have union of size \(r+2\), all \(r\)-subsets of that union lying within the span of either facet are forced. This is an all-rank, all-field analytic local interval-span rule for exactly two extra columns. It complements the companion \(r+1\)-column lemma and does not address unions of size \(r+3\) or more.

## 1. Degree restrictions from the one-extra-column theorem

An induced column restriction of a natural diagonal Gröbner basis is a natural Gröbner basis: divisions between retained S-pairs use only their original column degrees. Delete a fixed column \(v\). The retained facets on the remaining \(r+1\) columns correspond to the neighbors of \(v\) in \(H\). The [one-extra-column classification](DFI-DIAGONAL-ONE-EXTRA-COLUMN.md) therefore says that the degree of \(v\) is 0, 1, 2 with those neighbors the first and last of \([n]\setminus\{v\}\), or \(n-1\). Call degree-\(n-1\) vertices universal.

If there are at least three universal vertices, every other vertex has degree at least three, hence is universal. Case 4 holds. If there are exactly two, each other vertex has exactly those two as its neighbors. At least one such other vertex is an interior column since \(n\ge5\), so the universal vertices must be \(1,n\). This is case 3.

If there is exactly one universal \(z\), any additional edge between other vertices makes both endpoints degree two. If \(z\) is interior, neither endpoint of that additional edge can be an interior column (its two neighbors would have to be \(1,n\)). The endpoints 1 and \(n\) would require simultaneously \(z=2\) and \(z=n-1\), impossible. If \(z=1\), any nonextreme endpoint of the additional edge must be joined to \(n\), whose other requirement forces that endpoint to be \(n-1\). If \(z=n\) the result is symmetric. This gives exactly the form in case 2.

The only issue is absence of universals, when all degrees in \(H\) are at most two. In that case \(H\) is triangle-free: in a triangle the middle column is interior, so its two triangle neighbors would be \(1,n\). The extreme label 1 would require that middle neighbor to equal 2, while label \(n\) would require it to equal \(n-1\), impossible for \(n\ge5\).

## 2. An Eagon–Northcott obstruction to a full-union overlapping pair

Suppose two retained facets \(F,G\) have union \([n]\) and overlapping diagonal leads. Their omitted pairs are disjoint. Let \(T\) be the columns which occur at different positions in both facets. The column multidegree of the lcm is \(\mathbf1+\mathbf1_T\): each shared column at the same position is duplicated in neither lead-lcm, and shifted shared columns occur in two distinct row variables. The two facets share \(r-2\) columns and at least one same-position column, so \(|T|\le r-3\) and \(W=[n]\setminus T\) has at least five vertices. In particular all four omitted labels of the two facets belong to \(W\).

The retained S-pair, if its natural set is a Gröbner basis, gives a homogeneous syzygy of this multidegree supported on retained facets. Its coefficients at both original pair terms are nonzero because a standard representation of the S-polynomial uses reduction multiples whose leading monomials are strictly smaller than the lcm, hence cannot cancel those original pair multipliers.

Write \(X_i\) for column \(i\). The linear first syzygies of the full generic maximal-minor ideal (Eagon–Northcott) are the row syzygies on \((r+1)\)-column sets. Index such a set by its one omitted column \(i\). After the usual signs on the omitted-pair basis, the coefficient of the minor omitting \(i,j\) in a syzygy is
\[
 c_{ij}= X_j^{\mathsf T}\lambda_i-X_i^{\mathsf T}\lambda_j,
\]
where \(\lambda_i\) is an \(r\)-vector of polynomials, homogeneous of column multidegree \(\mathbf1_T+\mathbf e_i\). To see the signs, in the ordinary increasing-column basis the contributions for \(i<j\) have signs \((-1)^{j-1}\) and \((-1)^i\); multiply the auxiliary vector for \(k\) by \((-1)^k\) and absorb the common factor \((-1)^{i+j-1}\) into the omitted-pair coordinate. The degree assertion follows because the row syzygy on columns \([n]\setminus\{i\}\) has multidegree \(\mathbf1-\mathbf e_i\). We take only the homogeneous piece of that degree from an arbitrary row-syzygy representation.

For \(i\in W\), the vector \(\lambda_i\) is linear in \(X_i\) and otherwise depends only on column variables in \(T\), so \(\lambda_i=A_i(X_T)X_i\) for some matrix \(A_i\). For a pair \(i,j\in W\) **absent** as an edge of \(H\), \(c_{ij}=0\) because the syzygy is supported on retained minors. Coefficient comparison in the independent columns \(X_i,X_j\) gives
\[
 A_j=A_i^{\mathsf T}.
\]
Consequently an odd walk joining \(i,j\in W\) in the **complement** of \(H[W]\) forces the same transpose identity, even if \(ij\) is a retained edge. Its syzygy coefficient \(c_{ij}\) is then zero. This contradicts the nonzero coefficient at an original S-pair member if its omitted endpoints are so joined.

When \(H\) has no universal vertex, \(H[W]\) has maximum degree two and no triangle. Its complement is connected: any disconnecting partition of a set of at least five vertices would give a complete bipartite crossing in \(H[W]\), violating degree two. The complement is not bipartite: if it were, a part of size at least three would be independent in the complement and a triangle in \(H[W]\). In a connected nonbipartite graph any two vertices are joined by an odd walk (start with a path, and use a detour to an odd cycle and back if parity must change). Both original pair coefficients would thus be zero, contradiction. Two retained facets whose union has only \(r+1\) columns also cannot overlap, since that would require the full star of omissions through their common missing column by the one-extra-column theorem, giving a universal. Hence in the no-universal case every pair is coprime as in case 1.

For one universal \(z\), any two disjoint retained omission pairs require the extra edge \(E\) between two nonuniversal columns. The complement restricted to \(W\setminus\{z\}\) is a complete graph with only \(E\) missing and at least four vertices, hence connected and nonbipartite. The endpoints of \(E\) are in \(W\setminus\{z\}\), so their coefficient would vanish, again excluding a full-union overlapping pair. This last argument is an additional direct exclusion, consistent with the explicit coprimality seen in case 2.

## 3. Sufficiency and interval spans

Pairwise coprime leading terms suffice by Buchberger's product criterion. The full set is the standard maximal-minor basis. In case 2 a full \((r+1)\)-column clique is a maximal-minor basis in its own columns. If \(z=1\), the optional facet retains \(1,\ldots,n-2\), whose column in row \(k\) is \(k\), whereas all minors of the other clique omit column 1 and have column greater than \(k\) at that row. Thus the extra leading term is coprime to all the others. The case \(z=n\) is symmetric. In case 3 the cliques are intervals and hence give the known diagonal unit-interval Gröbner basis. Alternatively, for two cross-clique overlapping leads with a column shared at row \(k\), take the right clique's prefix through that row and the left's suffix after it; it is a diagonal divisor from the intersection clique, which witnesses lcm-closedness directly.

For a full-union overlapping pair only cases 3 or 4 can occur: in case 2 only its single old clique has overlapping pairs. Case 4 gives the asserted span rule immediately. In case 3 each facet lies within one of the two intervals, so all \(r\)-sets within its span are likewise retained. An induced column restriction gives the claimed local statement wherever such a pair occurs.

Sources and scope: standard generic Eagon–Northcott first syzygies on maximal minors, with row-cofactor coordinates as in [Gopalakrishnan–Neiger–Safey El Din, §4](https://arxiv.org/html/2402.07353#S4); Almousa–VandeBogert, *Determinantal facet ideals for smaller minors*, Theorems 2.15/2.17 and Question 2.18, https://arxiv.org/html/2006.14434v4 . The separate *one extra column* note supplies the analytic degree restriction in §1. Exploratory complete integer checks on 3 and 4 rows initially found the omission-graph structure, but no finite enumeration is required by the above proof. The argument deliberately does not assume an analogous transpose description for three or more extra columns without further work.

**Independent replay.** `node verify-diagonal-two-extra-columns.js` computes the diagonal Gröbner-basis test for every subset in the 3 × 5 and 4 × 6 examples: 1,024 and 32,768 subsets, respectively. It checks the omission-graph classification against symbolic integer S-division. A separate independent audit also tested the necessary omission-graph degree lists up through rank 5 over Q, F₂ and F₃. The unrestricted-rank and arbitrary-field statement follows from the proof, not from these finite replays.

**Related work.** [Koichiro Tani, *Cartwright–Sturmfelsness of complementary determinantal edge ideals*, Theorem 3.1](https://arxiv.org/html/2610.07812v1) studies precisely this omitted-edge encoding. Tani classifies the column-graded Cartwright–Sturmfels property, equivalently the existence of a multilinear universal Gröbner basis, which may use additional generators. Here the question instead is when the original maximal minors form a Gröbner basis for the specified diagonal order with the column labels fixed.
