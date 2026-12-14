# Fractional traceability of connected unmixed binomial edge ideal graphs

Research note, 14 December 2026. This answers **Question 6.5** of Adam LaClair, *Invariants of binomial edge ideals via linear programs*, J. Algebr. Comb. **62**, 16 (2025), https://doi.org/10.1007/s10801-025-01439-x, affirmatively. It supersedes the open-status sentence in our earlier bounded note; that note's computations are not used here. The separate [Question 5.11](LACLAIR-QUESTION-5-11.md), without the fractional hypothesis in the bipartite case, has its own proof.

## Theorem and conventions

Let G be a finite, simple, connected graph whose binomial edge ideal is unmixed. If \(\operatorname{PP}_{G,\mathbf Q}=|V(G)|-1\), then G has a Hamiltonian path. Here PP is LaClair's equation (4): maximize total edge weight subject to nonnegative weights, the graphic forest inequalities \(x(E(W))\le|W|-1\) for nonempty \(W\), and weighted degree at most two at each vertex. LaClair Proposition 3.9 identifies this with the oriented LP in his Question 6.5. Thus the fractional criterion and an actual Hamiltonian path coincide in this class.

Write \(c_G(S)=c(G-S)\). A *cut-point set* is \(\varnothing\) or a set S for which restoring any one \(s\in S\) decreases the component count, equivalently \(c_G(S-\{s\})<c_G(S)\) for each s. For connected G the criterion for its binomial edge ideal to be unmixed is \(c_G(S)=|S|+1\) for every cut-point set. See the introduction and §2 of Bolognini–Macchia–Strazzanti, [*Cohen–Macaulay binomial edge ideals and accessible graphs*](https://doi.org/10.1007/s10801-021-01088-w). An *inclusion-minimal separator* below instead means an inclusion-minimal vertex set whose deletion leaves at least two connected components. Such a separator is a cut-point set, but not conversely.

A saturated feasible x belongs to the graphic forest polytope and has mass \(|V|-1\), so it is the average of a finite distribution of spanning trees. Every supported forest must be a spanning tree since all forests have at most \(|V|-1\) edges. Degree deficit means \(2-\deg_x(v)\), with the graph or edge restriction specified; the total deficit is two for a spanning-tree average. The one-vertex graph is traceable, so we work by contradiction with a smallest counterexample G.

## 1. Block reduction

Every supported spanning tree restricts to a spanning tree on each block, because no route outside a block connects two different vertices of that block. Include \(K_2\) as an edge block. If B is an end block with unique articulation v, its private vertices have total deficit \(\deg_{x|B}(v)\ge1\), by summing internal degrees \(2(|B|-1)\). Distinct end blocks have disjoint private vertices. As there are only two total units of deficit, the block–cut tree has at most two leaves and is a path, or a single block. At each articulation of this path both incident blocks need degree at least one in every supported tree; their combined average is at most two. Thus each supported tree has degree exactly one in each block at that port.

For each block B, replace each of its zero, one or two outside sides by a private leaf at the corresponding articulation. Call the result \(\widehat B\). For any vertex deletion inside B, a whole outside side contributes exactly the same as the replacement leaf: it stays joined through the port if the port survives and becomes one component if the port is deleted. Indeed the adjacent side's first block remains connected after removing the port, and later blocks form a path attached to that remainder. Leaves can never be in a cut-point set. Therefore every cut-point set of \(\widehat B\) lifts to G with the same component count, making \(\widehat B\) unmixed. Restricting supported trees and appending the artificial leaves makes \(\widehat B\) saturated, since each restricted-tree port degree is one. If each \(\widehat B\) is traceable, delete the artificial leaves from its Hamiltonian path and concatenate the resulting block paths at the named ports. Thus by minimality a counterexample must itself be one block with at most two private leaves at distinct ports (apart from the trivial edge/singleton cases). Indeed any nontraceable \(\widehat B\) has at most as many vertices as G. In the equality case each replaced side already consists of exactly one true leaf, so G itself has the stated form; otherwise \(\widehat B\) would be a smaller counterexample.

## 2. An inclusion-minimal separator of size at least two cannot occur

Suppose S is an inclusion-minimal separator, of size \(s\ge2\). Restoring any \(v\in S\) connects all remaining components, so each v sees every component of \(G-S\). There are exactly \(s+1\) components by unmixedness. For any supported tree T,
\[
   c_T(S)=1-s+\sum_{v\in S}\deg_T(v)-|E_T(S)|\ge s+1.
\]
Averaging and applying the degree caps makes this an equality throughout: every vertex of S has average degree two, no selected tree uses edges inside S, and each supported tree restricts to a spanning tree of every component C of \(G-S\). Thus each C is saturated. It is also unmixed: if U is a cut-point set in C, then \(S\cup U\) is one in G, because restoring a vertex of S joins at least the s other untouched components (here \(s\ge2\)), while restoring a vertex of U acts within C. Counting gives \(c_C(U)=|U|+1\).

We need a quantitative restriction on unequal attachments. Fix one component C, and a nonempty subset R of S such that
\[
 N=\bigcup_{v\in R}N_C(v)\subsetneq C.
\]
Let \(R'=\{v\in S:N_C(v)\subseteq N\}\) and let \(B\subseteq N\) consist of the vertices that have a neighbor in \(C-N\). Put \(m=|S\setminus R'|\). Deleting \((S\setminus R')\cup B\) leaves one exterior component, containing \(R'\), all untouched components of \(G-S\), and \(N\setminus B\), together with the \(c=c_C(N)\) components of \(C-N\). The exterior is connected as every remaining separator vertex sees every untouched component, and every vertex of \(N\setminus B\) is adjacent to some original vertex in R. Each removed \(v\in S\setminus R'\) sees both the exterior and some component of \(C-N\) by definition; each removed \(b\in B\) sees R and some component of \(C-N\). Thus this is a cut-point set and \(c=|B|+m\).

For any spanning tree of C, weight each edge by the number (zero, one or two) of its endpoints in N. With \(d\) the number of components when all N–N edges are omitted from C, the minimum tree weight is
\[
        |N|+c+d-2.
\]
Indeed Kruskal uses \(|C-N|-c\) weight-zero edges, then \(|N|+c-d\) weight-one edges, then \(d-1\) weight-two edges. Since \(N\setminus B\) is isolated in the graph with N–N edges omitted and \(C-N\ne\varnothing\), we have \(d\ge |N\setminus B|+1\). Consequently the total internal degree deficit on N for the spanning-tree average in C is at most
\[
    2|N|-(|N|+c+d-2)\le 1-m.                     \tag{1}
\]
All individual deficits are nonnegative because the global weighted degrees are at most two. Therefore \(m\le1\). If \(m=1\), every vertex of N is internally saturated, so no selected edge from S meets N.

There are now three types of component.
1. If every vertex of S has neighborhood all of C, call C full. No prescribed local endpoint is needed.
2. If all vertices of S have the same proper neighborhood N in C, (1) with \(m=0\) makes the total cross-edge mass at most one. Every supported tree attaches C at least once, so it attaches exactly once.
3. If neighborhoods are unequal, choose v with an inclusion-minimal neighborhood N among the list. Then \(m=1\) and all neighborhoods except one equal N, by minimality and the bound on m. Write \(v_*\) for the exception. Its neighborhood must contain N: if they were incomparable, applying (1) with \(R=\{v_*\}\) would exclude the other \(s-1\) separator vertices, requiring \(s=2\). In that case both applications would forbid all cross edges, a contradiction. Now every cross edge of positive weight goes to \(v_*\), because all other separator vertices only see the internally saturated N. In every supported tree the restriction to C is a tree, so there cannot be two edges from that tree to \(v_*\), which would close a cycle. Thus C attaches exactly once in every tree, with prescribed port \(v_*\). Moreover the union of all neighborhoods in C equals \(N_C(v_*)\).

Each nonfull C has total degree deficit one in the global x: its internal tree average has degree sum \(2(|C|-1)\) and its external degree is one. There are therefore at most two nonfull components. For each nonfull C create a smaller graph by adding a vertex z connected to the union of the S-neighborhoods, and giving z a private leaf. This graph is saturated: in each supported tree replace its sole cross edge at C by an edge to z and append the leaf. It is unmixed: if z survives, the cut counts and all restorations of vertices of C are exactly those in G with S retained, because outside C is then connected and sees precisely the chosen neighborhood union. If z is deleted in a cut-point set, the remaining deleted C-vertices make a cut-point set in C and the artificial leaf contributes one extra component. C is unmixed as proved above. This new graph is smaller than G since \(s\ge2\) and there are s other components. By minimality it has a Hamiltonian path; deleting z and its leaf gives a C-path with an endpoint in that union. In type 2 any separator vertex can connect to that endpoint, and in type 3 the prescribed \(v_*\) can. A full C is already a smaller saturated unmixed graph, and hence has a Hamiltonian path with both endpoints connectable to every separator vertex.

When two nonfull components prescribe a specific port, the ports are distinct. Otherwise their two cross edges would saturate the common \(v_*\) in every supported tree (each has at least those two edges and its average degree is at most two); the union of the two components and \(v_*\) would then be disconnected from the rest of that tree. Hence put the nonfull components at the ends (filling with full ones if necessary), choose the corresponding distinct terminal separator vertices if prescribed, and alternate the \(s+1\) local component paths with the s separator vertices. Full components can connect both ways, including when a component is a singleton. This is a Hamiltonian path, contradicting minimality. No such S exists.

## 3. The two-port residual form and the removable case

Any disconnecting set of a graph contains an inclusion-minimal separator. We have shown that in the smallest counterexample every inclusion-minimal separator is a cut vertex. In its one-block-with-whiskers form from Section 1, the only cut vertices are the whiskered ports. If there are none, the block is complete: retaining any two nonadjacent vertices while deleting the rest of a noncomplete block would give a separator. With one port a, a must be universal in the block (retain a and a nonneighbor to see otherwise). Deleting a and its private leaf gives a smaller saturated unmixed graph: every supported tree has exactly one remaining attachment from a to the block excluding a, and any cut-point set of that block lifts by additionally deleting a, since restoring a sees the old leaf and some remaining block vertex. A smaller Hamiltonian path extends through a and its leaf.

Thus there are exactly two leaves, at ports a and b. They are adjacent, and every other block vertex is adjacent to at least one of them: otherwise retaining just the ports or the ports with a vertex adjacent to neither would give a separator avoiding both ports. Let C be the block with a and b removed, and \(N_a,N_b\) the respective neighborhoods inside C; \(N_a\cup N_b=C\). Both ports have a neighbor in C by two-connectivity of the block. The set \(\{a,b\}\) is a cut-point set (restoring either sees its leaf plus C), so C is connected by unmixedness. In every supported tree both ports have degree exactly two (at least two to attach the leaf and remain connected, at most two on average). The edge ab cannot be used, because its use would isolate the two ports and their leaves from C. Thus each port attaches to C exactly once in every tree, the restriction to C is a tree, and each private leaf is forced. The two private leaves already consume the two units of global degree deficit. Thus at each vertex of C its internal deficit equals its weight on the edges to a and b. This gives one unit on \(N_a\) from the attachment to a and one on \(N_b\) from the attachment to b.

We may assume neither \(N_a\) nor \(N_b\) is all of C. If, for instance, a is universal in the block, then deleting it and its leaf leaves a saturated unmixed smaller graph H: any cut-point set U of H lifts to \(U\cup\{a\}\) in G, as restoring a sees its own leaf and some remaining nonleaf block vertex. The only possible additional leaf is the one at b; a cut-point set cannot delete all other vertices, because restoring any deleted vertex could not decrease a count of one. The same count works for \(U=\varnothing\). Thus H has a Hamiltonian path, and its endpoint other than the leaf at b is adjacent to a, permitting extension.

A useful fact, for each of the now proper \(N_a,N_b\), is that **every spanning tree on C has total degree deficit at most one on that neighborhood**, even without individual degree caps in the tree. For example, for \(N=N_b\), let B be the boundary inside N toward \(C-N\). Delete \(B\cup\{a\}\) in G. Its components are the main component of b and the retained N vertices, the isolated leaf of a, and the components of \(C-N\). Each removed boundary vertex sees b and one detached component, while a sees b and its own leaf (also every vertex of \(C-N\) by domination). This is a cut-point set, so \(c_C(N)=|B|\). The same Kruskal bound as in (1), now with \(m=0\), proves the fact. In particular no Hamiltonian path in C has both endpoints in \(N_b\), and symmetrically for \(N_a\).

If \(H_a=G-\{a,\ell_a\}\) is unmixed, it is smaller and saturated by trimming that port and leaf from each supported tree. A Hamiltonian path of \(H_a\) starts at \(\ell_b\) and then b. After stripping those two vertices it leaves a Hamiltonian path of C with one endpoint in \(N_b\). The other is outside \(N_b\) by the preceding fact, hence in \(N_a\). Append a and \(\ell_a\) to obtain the required G-path. The same holds with a,b exchanged.

## 4. If neither port is removable, the residual core is bipartite

Suppose \(H_a\) fails to be unmixed. Inspect an offending cut-point set of \(H_a\). If it does not contain b, it lifts by additionally deleting a in G: restoring a sees its own leaf and b, and the other restorations are unchanged. This gives the correct unmixed count, a contradiction. Thus the set has the form \(T_a\cup\{b\}\) for a cut-point set \(T_a\) of C, with a surviving neighbor of b in C. If \(N_a\not\subseteq T_a\), deleting \(T_a\cup\{a,b\}\) is a cut-point set in G (each port sees its own leaf and a surviving C vertex), again giving the correct count in \(H_a\). Therefore \(N_a\subseteq T_a\). In this case \(T_a\cup\{b\}\) itself is a cut-point set of G: a stays joined only to its leaf, b restores between that component and its own leaf, and T restorations merge C components. The unmixed count in G gives
\[
          c_C(T_a)=|T_a|.
\]
Likewise, failure of \(H_b\) produces a cut-point set \(T_b\) of C containing \(N_b\) with \(c_C(T_b)=|T_b|\).

Apply the tree component count within C to \(T_a\) using its spanning-tree distribution. If \(\sigma(T)=\sum_{v\in T}(2-\deg_{x|C}(v))\), then averaging gives
\[
 |T_a|=c_C(T_a)\le
 \mathbb E[c_T(T_a)]=1+|T_a|-\sigma(T_a)-x(E_C(T_a)).
\]
Because \(N_a\subseteq T_a\) contains the entire unit of a-attachment deficit, \(\sigma(T_a)\ge1\); consequently \(x(E_C(T_a))=0\). Similarly \(x(E_C(T_b))=0\). The sets \(T_a,T_b\) cover C. A vertex in their intersection would have no positive-weight incident edge within C, impossible in a spanning-tree distribution on \(|C|\ge2\). Hence \(T_a,T_b\) partition C and, as \(N_a,N_b\) also cover C, they equal \(N_a,N_b\), respectively. Here \(|C|\ge2\), since both named neighborhoods are nonempty proper subsets. Write \(X=N_a,\ Y=N_b\). The equalities \(c(C[Y])=|X|\) and \(c(C[X])=|Y|\) force \(|X|=|Y|\) and both induced graphs edgeless. Thus C is actually bipartite with parts X,Y, a sees exactly X, and b exactly Y.

## 5. The bipartite residual core is ordered, and yields the path

For any \(J\subseteq X\) put \(U=N_C(J)\subseteq Y\). Deleting \(\{a\}\cup U\) in G leaves the isolated leaf of a, the component of b with all surviving Y-vertices and all X-vertices that have a surviving C-neighbor, and isolated X-vertices whose neighborhoods were contained in U. Restoring a merges its leaf with b; restoring any \(u\in U\) merges the b component with a vertex of J. This is a cut-point set. Therefore unmixedness says
\[
   \big|\{x\in X:N_C(x)\subseteq U\}\big|=|U|
       \qquad\text{for every such }U.
\]
This implies Hall's criterion for matching X to Y. Fix a perfect matching and label its pairs \((x_i,y_i)\). For \(U=N_C(x_j)\), the X vertices whose neighborhoods lie in U match bijectively to U, by the displayed equality. Thus
\[
        y_i\in N_C(x_j)\quad\Longleftrightarrow\quad
        N_C(x_i)\subseteq N_C(x_j).
\]
Group the pairs into classes of identical neighborhoods, partially ordered by inclusion. Each class P contains \(m_P\) matched pairs and spans a complete bipartite graph. Cross-class edges run from the Y side of a lower class to the X side of a higher class.

The weighted degree deficit in C is one on X and one on Y, since a attaches exclusively to X and b exclusively to Y. In any minimal class P its X vertices see only the corresponding Y vertices. The forest bound inside P is \(x(E(P))\le2m_P-1\), so its X vertices carry at least one unit of deficit. Thus there is a unique minimal class and it carries the entire X deficit. Dually there is a unique maximal class, carrying the entire Y deficit. If they coincide there is only one class.

Otherwise orient cross-class edges upward from their Y to their X class and give them their weights x as directed flow. At every class the outgoing mass minus incoming mass is its total X deficit minus its total Y deficit, since its internal edge weights affect both sides equally. Thus the flow is of value one, from the unique minimum to the unique maximum. At any intermediate class, the forest row \(x(E(P))\le2m_P-1\) and zero X deficit force incoming flow \(2m_P-x(E(P))\ge1\). A directed acyclic unit flow decomposes into source-to-sink paths with total mass one; hence every positively weighted path visits every intermediate class. A directed path follows strict inclusion, so the classes are totally ordered. List the matched pairs in that order, arbitrarily within each class. The sequence \(x_1,y_1,x_2,y_2,\ldots\) is a Hamiltonian path on C, by the edge characterization. It starts in X and ends in Y, and so extends through the two ports and their leaves. This final contradiction proves the theorem.

### Alternative last step: a cut-point set from a maximal antichain

Once the residual core has the above ordered classes, unmixedness
itself forces the order to be a chain. Take an inclusion-maximal
antichain \(\mathcal A\). Every other class lies either strictly
below some element of \(\mathcal A\) (in \(\mathcal L\)) or strictly
above one (in \(\mathcal U\)); the sets are disjoint by transitivity.
Let \(D\) consist of \(a,b\), all Y-vertices of classes in
\(\mathcal L\), and all X-vertices of classes in \(\mathcal U\).
Deleting \(D\) leaves the two private leaves, isolated X-vertices
from \(\mathcal L\), isolated Y-vertices from \(\mathcal U\), and the
\(|\mathcal A|\) disjoint complete bipartite class components.
For example, an X-vertex in a lower class can only see Y-vertices
of lower classes, all deleted. Restoring a deleted Y-vertex of a
lower class joins its own isolated X-vertices with a strictly
higher \(\mathcal A\) component; the argument for an upper class is
dual. Restoring either port joins its private leaf with an
\(\mathcal A\) component. Thus \(D\) is a cut-point set and
\[
 c_G(D)=2+\sum_{P\in\mathcal L}m_P+\sum_{P\in\mathcal U}m_P+|\mathcal A|.
\]
The unmixed equality \(c_G(D)=|D|+1\) gives \(|\mathcal A|=1\).
An incomparable pair would extend to a larger antichain; hence
the classes are totally ordered, and the same alternating path
conclusion follows. This argument avoids the flow in the last
step; the fractional premise is still used in reaching the
bipartite residual form.

## Prior-work boundary

Williams, [*A Classification of Unmixed Binomial Edge Ideals of König Type*, arXiv:2605.24933, v1, Theorem 3.6](https://arxiv.org/html/2605.24933v1), classifies **integer** König-type saturation among unmixed binomial edge ideals using earlier work of LaClair–McCullough. It does not show that fractional saturation implies König type or traceability. Bolognini–Macchia–Strazzanti, cited above, give a related removable-cut-vertex criterion for **accessible** graphs under an additional block condition (Proposition 6.6); accessibility is not assumed in the present theorem. For instance their Example 4.3 shows the relevant distinctions between unmixed and accessible. This proof uses neither a characteristic comparison nor any of our separate binomial threshold or graphical zeta theorems. The earlier exact checks through eight vertices and in the bipartite class through eleven are only independent sanity checks.

## Reproducibility and further consequences

The small-graph checks are separate from the proof: run
`node verify-unmixed-through-eight.js` and
`node verify-bipartite-unmixed-through-eleven.js`. The
[computational and reduction note](QUESTION-6-5-CHECKS.md) records the
domains of those exact checks. Multiple independent proof inspections
also tested the separator and endpoint-compression cases; no finite
search is a premise of the theorem.

Combining the theorem with the [characteristic-zero threshold identity](LACLAIR.md),
a connected unmixed graph is traceable exactly when its log canonical
threshold is (|V|-1). By LaClair's Proposition 3.12, an F-pure threshold
of (|V|-1) at even one prime also forces the fractional optimum and
hence a Hamiltonian path. LaClair's Proposition 6.1 then gives equality
at every prime. These are consequences, not inputs to the proof.

中文：LaClair 2025 年问题 6.5 的答案为肯定。只要连通图的二项式边理想
是 unmixed，且分数路径打包的线性规划最优值为 (n-1)，图就一定有一条
经过全部顶点而不重复的 Hamilton 路。本证明不靠枚举，不假设 accessibility。

Keywords: LaClair Question 6.5, connected unmixed binomial edge ideals,
fractional traceability, Hamiltonian path, fractional path packing,
block-cut tree, minimal separator, antichain, König type.
