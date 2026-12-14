# Graphical groups: all-level class counts, Kruskal formulas, and nonintegral zeta exponents

**Answers to Rossmann–Voll Questions 1.7 and 1.8.**
For any finite simple graph, the graphical group’s class-counting polynomials
at **every congruence level** have nonnegative coefficients in q−1, even after
separation by conjugacy class size. An augmented maximum-weight spanning
tree computes the needed exponent. Rational weight-comparison cones give
explicit combinatorial expressions for the alternating and symmetric
adjacency series W⁻ and W⁺ (for the original W⁺ in odd residue
characteristic). Ordinary odd-cycle signless minors are nonzero only
in fraction-field characteristic other than 2. At mixed residue
characteristic 2 they contribute the penalty `vπ(2)` per ordinary odd
cycle; in equal characteristic 2 those cycle contributions disappear.

The same formulas refute the two integrality questions:

| Question | Exact counterexample |
|---|---|
| Is the global convergence abscissa always integral? | A 14-vertex simple graph has abscissa 39/2; adding one bridge gives a connected example with 41/2. |
| Are all real parts of local poles half-integers? | A connected 11-vertex graph has its rightmost local pole at 55/3. |

No numerical optimization is needed to certify either example. A separate supplement gives two eight-vertex cographs with equal W⁻ but different W⁻ after complementing, answering Question 10.2 negatively, and identifies the leading local defect with the fractional path-partition relaxation (part of Question 1.9). The general
abscissa is a maximum over congruence levels, with the prime-divergence
shift applied at the actual level, not always equal to one.

## Exact F-pure thresholds at every prime and every Frobenius layer

[The complete positive-characteristic formula](COMPLETE-FPT.md)
computes the Frobenius survival exponent of the arbitrary-denominator
graph family at every prime and finite level. Writing `q=p^e` with
`e>=1`, for `G_k` it is
`(7k−3)(q−1) − max(ceil((q−1)/k), (q/p)ceil((p−1)/k))`.
The bridged graph's exact exponent is the sum of the copy exponents
plus the hub-path contribution.

中文：同一张 20 顶点图在特征 2、5、7 下的 F-pure 阈值分别为
35/2、88/5、53/3。上述公式说明差异从何而来，并逐层精确给出结果。
这是边理想的 F-pure 阈值，不是商环的 F-purity。

Keywords: complete characteristic dependence, finite Frobenius
survival exponent, binomial edge ideals, exact F-pure threshold,
leading digits, Lucas theorem, cubic path covers.

## LaClair's Question 6.5: affirmative answer

[Fractional traceability of connected unmixed graphs](LACLAIR-QUESTION-6-5.md)
resolves the question in the 2025 paper. If a connected graph's binomial
edge ideal is unmixed and fractional path packing attains `n−1`, the
graph has a Hamiltonian path. The proof is combinatorial, via separator
compression and the order structure of a bipartite residual core. It
does not rely on the optional finite enumerations.

## LaClair's Question 5.11: the bipartite case without fractional saturation

[Hamiltonian paths in unmixed bipartite graphs](LACLAIR-QUESTION-5-11.md)
answers Question 5.11 affirmatively: every connected bipartite graph
with an unmixed binomial edge ideal is traceable. Consequently any
unmixed bipartite binomial edge ideal is of König type. This proof
is separate from the Question 6.5 result and does not require a
fractional path-packing hypothesis.

## Frobenius purity of complements of graphs of girth at least five

[The general Frobenius-purity theorem](GIRTH-FIVE-COMPLEMENTS-F-PURITY.md):
if the graph `H` contains neither a triangle nor a four-cycle, the
quotient by the ordinary binomial edge ideal of its complement is F-pure
in every odd characteristic. In characteristic two this holds exactly
when `H` is bipartite, in line with the published characteristic-two
classification. An [eight-polynomial proof for odd antiholes](ODD-ANTIHOLES-F-PURITY.md)
settles that family in [LaClair–McCullough, §11 and Table 1](https://doi.org/10.1112/jlms.70474).
This concerns F-purity of the **quotient**, not the F-pure threshold of
the ideal. A standalone verifier constructs sparse signed rankings
with the exact local distributions.

中文：原图没有三角形和四环时，其补图对应的二项式边理想商环在每个奇
特征都 F-pure，其中包括所有奇圈补图。结论不是前文讨论的 F-pure 阈值。

Keywords: odd antihole, odd characteristic, Fedder criterion,
F-pure binomial edge ideal quotient, star marginals, signed rankings,
girth, complements, LaClair–McCullough Table 1.

## All four co-regular families classified

[The co-regular classification](CO-REGULAR-CLASSIFICATION.md) answers §11 of LaClair–McCullough for all parameters and all prime characteristics. Odd antiholes are F-pure exactly in odd characteristic. The three co-XF families fail F-purity at every prime. This is a theorem about those four families, not a full arbitrary-graph classification.

## Removing the four-cycle restriction

[Every graph with independence number at most two](TRIANGLE-FREE-COMPLEMENTS-F-PURITY.md)
has an F-pure binomial-edge-ideal quotient in every odd characteristic.
Equivalently the original graph before taking its complement needs only
to be triangle-free. Compatible local order distributions glue without
factorial denominators. The sufficient condition is also stable under
graph substitution and gives a paw-free-complement corollary.

## Single-leaf antiholes: infinite minimal obstructions in odd characteristic

[Whiskered antiholes](WHISKERED-ANTIHOLES-NON-F-PURE.md) exhibit a different
boundary: adding one leaf to an odd antihole gives a graph whose binomial-edge-ideal
quotient fails F-purity at every prime. At every odd prime every proper
induced subgraph is F-pure. These graphs have no asteroidal triples.
Attaching the leaf to an even antihole instead preserves F-purity at all primes.

中文：奇圈补图本身在奇特征下是 F-pure；仅添一个叶子就变成诱导极小反例，
而且不含星状三元组（asteroidal triple）。参见证明及独立复算脚本。

## Adding one arbitrary vertex to any path or cycle complement

[The complete classification](ONE-VERTEX-EXTENSIONS-F-PURITY.md)
decides F-purity in every prime characteristic when one vertex is added
to the complement of a path (at least four vertices) or a cycle (at least
five). In odd characteristic, mark the base vertices not adjacent to the
new vertex in the final graph. Each run of marked vertices bounded on both
sides by unmarked vertices must have odd length, except that a single
bounded pair with no other marked vertex also works. Characteristic two
has a separate boundary bipartition test. An even antihole with the new
vertex attached to two consecutive positions on its original cycle yields
a second infinite asteroidal-triple-free family of minimal obstructions at
every odd prime.

中文：任意给路径或圈的补图加一个点，F-purity 已可在每个特征下直接判定；
奇特征只需看两端被隔开的连续段的长度，特征二另有二分判据。

Keywords: binomial edge ideal, one-vertex extension of an antihole,
complement of a path, Frobenius purity, bounded run parity, asteroidal
triple-free minimal obstruction, characteristic two, Fedder criterion,
signed rank marginals.

## One added vertex over any girth-at-least-five complement

[The complete odd-characteristic classification](ONE-VERTEX-GIRTH-FIVE-F-PURITY.md)
allows any base graph with neither triangles nor four-cycles, with one new
vertex of arbitrary adjacency added to its complement. The criterion depends
only on the bipartitions of the incident components of the marked base
subgraph, with one full-star exception. A separate characteristic-two rule
works even when the triangle-free base contains four-cycles. In the
asteroidal-triple-free subclass there are exactly four families of
induced-minimal odd-characteristic obstructions, including an odd cycle
with an attached path in the underlying base.

中文：把「原图是路径或圈」推广到原图没有三角形和四环的情况；任意加一点后，
奇特征看边界所在的二分位置，特征二另有判据。没有 asteroidal triple 的这一类
中，诱导极小反例恰有四个参数族。不是任意图的分类。

Keywords: girth-five complements, one-vertex extension, Frobenius purity,
minimal forbidden induced subgraph, odd lollipop, asteroidal triples,
signed rankings, cutpoint minimal primes, binomial edge ideals.

## Generalized binomial edge ideals in any row count

[The generalized versions of Theorems A and B](GENERALIZED-ROW-F-PURITY.md)
answer the direction asked in §11 of LaClair–McCullough. For every row
count at least two, characteristic-two F-purity is exactly weak closedness,
and an asteroidal triple obstructs purity at every prime. An exact
column-deletion identity for the standard diagonal splitting polynomial
also lifts the signed-ranking positive certificates to all row counts.
Together with row retraction this transports the stated triangle-free,
co-regular and one-vertex-extension classifications. It does not claim
that every two-row positive result lifts.

中文：广义二项式边理想的两个问题得到解答：特征二下的判据不随行数改变，
含 asteroidal triple 时所有正特征下一律不纯。对前面已有带权排序证书的
正向族，新行列式恒等式给出任意行数的同一结论。

Keywords: generalized binomial edge ideals, arbitrary row count,
F-purity, LaClair–McCullough Theorems A and B, Seccia splitting polynomial,
diagonal minors, column deletion, signed rankings, algebra retract.

## Parity and permanental edge ideals: a separate Frobenius-purity direction

[Odd-cycle domination and windmills](PARITY-PERMANENTAL-F-PURITY.md)
treat two different graph ideals from the ordinary binomial edge ideal.
In odd characteristic, an undominated vertex outside an odd cycle in its
component obstructs F-purity. This criterion alone is not sufficient: a
windmill with two triangles and one center leaf is already a counterexample.
The note completely classifies triangle windmills, proves positivity for
complete multipartite graphs, and separates the characteristic-two
classification for parity and permanental ideals.

中文：奇偶和永久式边理想的商环要和普通二项式边理想区分。
奇特征下，F-pure 要求每个奇圈支配其连通分量；但满足这个必要条件
不一定够。共用中心的三角风车族已完整分类。

Keywords: parity binomial edge ideals, permanental edge ideals,
F-purity, odd-cycle domination, triangle windmills, complete multipartite
graphs, sign-split disconnectors, Kahle–Sarmiento–Windisch.

## Determinantal facet ideals of iterated graph cones

[Induced holes obstruct radicality](CONED-DETERMINANTAL-FACET-IDEALS.md)
for the maximal facet minors on an iterated cone over a graph. An induced
chordless cycle of any length at least four gives a nonzero nilpotent
over every field and for every number of cone vertices at least one.
The certificate has explicit exponent at most twice the cycle length
minus six. The square case was already known computationally; the note
gives a square-zero certificate and the general hole construction.
This gives a necessary chordality condition, not a converse, and is
about maximal facet minors rather than generalized 2-minor ideals.

中文：给图反复取锥后，只要底图含诱导无弦圈，就能显式写出一个非零幂零元。
这在任意域、任意锥层数都成立。已有四圈计算反例在文中明确注明。

Keywords: determinantal facet ideal, iterated cone, induced hole,
chordality, nonradical ideal, square-zero element, Artin-ring certificate,
Benedetti–Seccia–Varbaro Example 73.

## Parity/permanental windmills with arbitrary complete bipartite blocks

[The block windmill classification](PARITY-BIPARTITE-WINDMILL-BLOCKS.md)
replaces each old edge of the triangle windmill by an arbitrary complete
bipartite graph. In odd characteristic, the same decision depends only
on the number of blocks and singleton leaves, not the sizes of the two
parts of a block. This is not a general graph blow-up theorem.

中文：把风车中每个三角形的底边换成任意完全二部图后，奇特征下的判据
仍只取决于二部块数量和单叶数量，不取决于块的大小。

## Two induced-minimal suns and the exact parity/permanental fan criterion

[The suns and fans note](PARITY-SUNS-AND-FANS.md) gives two six-vertex
induced-minimal obstructions in every odd characteristic: the 3-sun
and the graph with one missing core edge. Their odd cycles are all
dominating. The fan over a path is F-pure exactly when the path has
at most six vertices; the bull and house are positive in odd characteristic.
The proof uses signed cycle polynomials and exact balanced deletions.

中文：三日图及删去一条核心边的两个六点图，是奇特征下的诱导极小反例。
在路径上加一个全邻接顶点得到的扇图，恰在原路径至多六点时 F-pure。

Keywords: parity and permanental edge ideals, induced-minimal obstructions,
3-sun, fans, bull graph, house graph, signed cyclic factors.

## Frobenius splitting for diagonal lcm-closed determinantal facet ideals

[The general smaller-minor theorem](DFI-DIAGONAL-R-MINORS-SPLITTING.md)
answers the diagonal lcm-closed part of Benedetti–Seccia–Varbaro
[Remark 83](https://arxiv.org/pdf/2101.09243v2#page=36). For every
minor size and every field, these ideals are Knutson for an explicit
product of diagonal determinants; in positive characteristic the
same construction gives a compatible Frobenius splitting. The new
step is gluing clique components whose columns can overlap but whose
diagonal leading variables are disjoint. For strictly smaller minors,
a direct row-range test characterizes lcm-closedness across maximal
cliques. The [maximal-minor proof](DFI-DIAGONAL-MAXIMAL-SPLITTING.md)
also handles closed complexes in the sense of their Definition 29.

中文：满足对角 lcm-closed 条件的面子式理想在任意正特征域上
都有显式 Frobenius 分裂，结论包括非最大子式。在通常的 closed
复形情形，这里证明的是最大子式版本。

Keywords: Frobenius splitting, F-purity, Knutson, diagonal lcm-closed,
nonmaximal minors, interval component, Benedetti–Seccia–Varbaro Remark 83.

## The diagonal lcm-closed characterization in arbitrary rank

[The all-rank proof](DFI-DIAGONAL-LCM-ALL-RANKS.md) answers the diagonal
restriction of [Almousa–VandeBogert Question 2.18](https://arxiv.org/html/2006.14434v4)
for maximal minors. For a generic matrix over any field and a fixed
column labeling, the natural minors are a Gröbner basis under a
diagonal term order exactly when the facet complex is lcm-closed.
Necessity follows from a stronger forced span-completion rule. The
proof is analytic, including ranks above eight; the finite certificates
below remain available as historical and regression evidence. This
does not change the separate fixed non-diagonal-order counterexample.

中文：对角项序的 lcm-closed 充要判据已推广到任意行数、任意列数、
任意域。证明不依赖计算枚举。固定非对角项序仍有下文的反例。

Keywords: determinantal facet ideals, diagonal Gröbner bases, maximal
minors, lcm-closed, Almousa and VandeBogert Question 2.18, all ranks,
every characteristic, local span closure, cofactor descent.

## A non-lcm-closed maximal-minor Gröbner basis for a fixed term order

[The counterexample](DFI-LCM-CLOSED-COUNTEREXAMPLE.md) addresses
Almousa–VandeBogert's Question 2.18 (v4; Question 2.19 in v3) in its
fixed arbitrary term-order sense. Three maximal minors of a generic 3 × 4 matrix give a reduced Gröbner basis for an explicit
non-diagonal weighted order, although the clique-intersection
condition of lcm-closedness fails in that order. An explicit
nonzero ordinary diagonal remainder shows why this does not settle
the diagonal or universal interpretations.

中文：在一个明确的非对角项序下，三个最大子式组成约化 Gröbner 基，
但不满足 lcm-closed。只否定固定任意项序版本，不否定对角或全项序版本。

Keywords: determinantal facet ideal, lcm-closed, Question 2.18,
Almousa and VandeBogert, Buchberger criterion, maximal minors,
non-diagonal monomial order.

## Diagonal lcm-closed converse for three and four rows

[The diagonal theorem](DFI-DIAGONAL-LCM-THREE-FOUR-ROWS.md) proves, in
every field and with arbitrarily many columns, that lcm-closedness is
necessary for the natural maximal minors to form a Gröbner basis under
a diagonal term order when there are three or four rows. The reverse
direction was known. A finite unit-coefficient certificate on at most
seven columns feeds a general clique-absorption argument. The previous
non-diagonal counterexample remains unaffected. See the separate five-row extension for the next rank.

中文：限制为对角项序后，三行与四行的最大面子式在原判据下都是充要，
任意列数、任意域均成立。前面的非对角反例并不矛盾。

Keywords: determinantal facet ideals, diagonal term order, lcm-closed,
three and four rows, clique absorption, local interval completion,
maximal minors, Gröbner basis, all characteristics.

## Diagonal maximal minors on one extra column, in arbitrary rank

[The one-extra-column classification](DFI-DIAGONAL-ONE-EXTRA-COLUMN.md)
settles every subset of maximal minors of an r-row matrix with
r+1 columns under a diagonal order, over every field. If two
generators share a diagonal lead variable and use exactly r+1
columns together, their entire column-union clique is forced.
The proof uses degrees in the Hilbert–Burch syzygies, not enumeration
over ranks. It does not address wider unions.

中文：任意行数下，若两个最大子式的并集只多一列且其对角首项相交，
则必须补齐这一并集的所有最大子式。更宽并集仍需另证。

## Diagonal maximal minors on two extra columns

[The two-extra-column classification](DFI-DIAGONAL-TWO-EXTRA-COLUMNS.md)
settles natural diagonal Gröbner bases on r+2 columns for every r ≥ 3,
over every field. The omission graph gives four cases: pairwise
coprime leads, one full submatrix with its possible extra minor,
two complete interval cliques, or all minors. It proves local
interval-span closure for an r+2-column union analytically, using
Eagon–Northcott row syzygies. The all-rank proof above extends the local rule to arbitrary unions.

中文：当列数比行数多两列时，所有自然最大子式族已解析分类，
任意域、任意行数（至少三行）成立；不主张适用于更宽并集。

## Diagonal lcm-closed converse in five rows

[The five-row extension](DFI-DIAGONAL-LCM-FIVE-ROWS.md) settles necessity
of lcm-closedness for diagonal maximal-minor Gröbner bases with five
rows, every field, and arbitrarily many columns. The induction closes
forced facets on strictly smaller column unions before branching on a
unit-coefficient irreducible term. It covers all 14, 87, 186, and 128
overlapping configurations on 6–9 columns, then uses clique absorption.
The reverse implication was already known. See the all-rank proof above
for the extension beyond five rows; it still concerns diagonal orders.

中文：对角项序下，五行的最大面子式是否组成 Gröbner 基，现在也有
lcm-closed 的充要判据；任意列数及任意域成立。六行以上未由此证明。

Keywords: determinantal facet ideal, five rows, diagonal Gröbner basis,
lcm-closed converse, finite unit-coefficient certificate, interval closure.

## The diagonal lcm-closed converse through eight rows

[The cofactor certificate](DFI-DIAGONAL-LCM-THROUGH-EIGHT.md) extends the
diagonal theorem to six, seven, and eight rows, so the converse holds
through rank eight over every field and with arbitrary column count.
A unit cofactor head gives full, explicit combinatorial forcing
alternatives; the eight-row last local case checks 8,192 aligned
fifteen-column pairs. This is still a result about diagonal orders and
natural maximal minors. See the all-rank proof above for the extension.

中文：新的余子式规则把对角项序的充要判据推进到八行，任意域、任意列数。
八行的最后一档逐个检查 8,192 对十五列情形；任意行数的解析证明见上文。

Keywords: diagonal determinantal facet ideals, lcm-closed converse,
rank eight, cofactor certificates, strict subunion interval growth,
combinatorial verifier, all fields.

## 中文摘要

这篇笔记用**最大权生成树**计算任意简单图对应图群在每个同余层的
共轭类计数，并证明把计数多项式改用 q−1 作变量时，各项系数都非负。
另给出精确反例：全局收敛临界值不总是整数（连通例为 41/2），
局部最右极点也不总是整数或半整数（连通例为 55/3）。
对称情形里，普通奇圈子式只在分式域特征不为 2 时非零；
混合特征下按 `vπ(2)` 计罚，自环不受此限制。

- [主证明、全层计数公式与全局反例](PROOF.md)
- [局部反例、对称情形及一般谱公式](SUPPLEMENT.md)
- [补图反例与分数路径划分](COMPLEMENTS.md)：`node verify_complements.js`
- [独立有限环核验](verify_graphical_zeta.js)：`node verify_graphical_zeta.js`

## Prior work and exact scope

[Rossmann–Voll’s original questions](https://torossmann.github.io/files/cico.pdf#page=18)
are the point of departure. Their later [Theorem 6.1 and Corollary 6.3](https://arxiv.org/html/2505.10263v1#S6)
already classify the minors through animations. The alternative short
incidence proof here is not claimed as a new minor classification.
The later paper’s Remark 12.2 still distinguishes its W♯ formula from
the question for W⁻. [Rossmann’s 2022 paper](https://arxiv.org/abs/2107.05564)
settled the finite-field layer and explicitly raised higher levels.
[Carnevale–Prosperi–Rossmann](https://arxiv.org/abs/2612.16653v1) identify
the level-one degree with a truncated scattering-number invariant.
The new proofs extend the level and the analytic scope, not those
already known results. No unproved conjecture is used.

The standalone verifier separately enumerates more than 3.3 million
finite-ring vector pairs and checks the exact hand certificates.
The all-graph and all-level statements rest on the proofs, not on the
finite checks. This is a research note, not a journal-refereed paper.

Keywords: graphical groups, class-counting zeta functions, conjugacy classes,
ask zeta functions, Rossmann–Voll, rooted forests, Kruskal, maximum spanning
tree, odd unicyclic pseudoforests, Smith normal form, abscissa of convergence,
nonintegral global abscissa, non-half-integer local pole, q−1 positivity, cograph complements, fractional path partition.

## Reusing the graph result: LaClair's 2025 Conjecture 1.3

[Path packing and binomial edge ideals](LACLAIR.md) proves that the characteristic-zero log canonical threshold equals LaClair's rational path-packing optimum for every finite simple graph (Part 1). Part 2 is **false**: the same 11-vertex graph used above has optimum and threshold **29/3**, certified by an explicit primal/dual pair. Hence the leading local group zeta pole is also `m+n−lct(J_G)`. This does not assert equality of F-thresholds in individual positive characteristics. Replay: `node verify-29over3.js` and `node verify-29over3-independent.js`.

## Arbitrary denominators, even with maximum degree three

[Explicit connected planar bipartite graphs](DENOMINATORS.md) realize
every rational fractional part, separately, for the rightmost local pole,
the global convergence abscissa, and the two-row binomial edge ideal's
log canonical threshold. The leading class-counting exponent has an
exact formula at every congruence level. For example, for each integer
`k>=2`, the global family has a unique maximizing level `k` and
abscissa `10k^2-3k+2+1/k`.

中文：即使限制为连通、平面、二部且最大度为 3 的图，图群共轭类 ζ
的局部最右极点、全局收敛临界值，以及对应边理想的对数典范阈值，
各自也能实现任意有理小数部分。这里不主张得到了全局极点。

Keywords: arbitrary denominator, rational fractional parts, planar bipartite
subcubic graph, class-counting zeta function, finite congruence levels,
fractional path packing, global convergence abscissa.

## Generalized binomial edge ideals and mixed thresholds

[The multirow extension](MULTIROW.md) gives the characteristic-zero
log canonical threshold for a generalized binomial edge ideal with
all row pairs, and the whole log-canonical region for products of such
ideals on the same column set. At three or more rows the single and
mixed capacity polytopes have half-integer vertices, sharply contrasting
with the all-denominator examples for two rows.

Keywords: generalized binomial edge ideals, Rauh, multirow, mixed log
canonical thresholds, LCT-polytope, half-integrality, triangle capacities,
uncrossing, Fulton–MacPherson compactification.

## Positive characteristic: split-prime F-pure thresholds

[The split-prime threshold note](SPLIT-PRIME-FPT.md) gives exact
F-pure thresholds and all finite Frobenius-level witnesses for the
arbitrary-denominator graph family at every prime `p ≡ 1 (mod k)`.
Both thresholds agree with the corresponding characteristic-zero log
canonical thresholds. The prime varies with the denominator; no
claim is made for the other congruence classes.

Keywords: F-pure threshold, Frobenius powers, binomial edge ideal,
positive characteristic, cyclotomic congruence, split prime, exact
coefficient certificate, subcubic treewidth two.

## Order of the rightmost local pole

[The pole-order extension](POLE-ORDERS.md) computes the entire
maximizing defect face of the denominator graphs. The rightmost
local pole has order `2k−1` for `G_k` and `M(2k−2)+1` for
`H_{k,M}`. These orders refer to local conjugacy-class-counting
factors only. The proof uses positive coefficients to rule out
cancellation, and includes exact maximizing lattice-point counts
at levels divisible by `k`.

Keywords: order of the rightmost local pole, maximizing face,
positive Dirichlet series, rooted forests, treewidth two.

## When the finite-characteristic threshold changes

[Complete characteristic classification](FPT-CHARACTERISTICS.md):
for the graph `G_k`, the F-pure threshold equals its characteristic-zero
log canonical threshold if and only if `p ≡ 1 (mod k)` or `p = k`.
The bridged family has the same classification and an exact finite-level
additivity law. For the same 20-vertex graph `G_3`, the threshold is
`35/2` in characteristic 2 and `53/3` in characteristics 3 and
`p ≡ 1 (mod 3)`. This is a difference in thresholds of the **ideal**,
not a claim about F-purity of the quotient.

Keywords: characteristic dependence, binomial edge ideals, exact
F-threshold, Frobenius survival exponent, Lucas theorem, capped bipartite
matching, log canonical threshold, positive characteristic.

## The non-traceable graph in LaClair's Example 6.3

[Exact finite Frobenius exponents](LACLAIR-EXAMPLE-6-3.md) resolve
LaClair's numerical prediction (Example 6.3, Figure 7) for the
published 10-vertex graph. The exponent is `9(q−1)` for odd primes
and `9(q−1)−1` in characteristic two. Therefore the limiting F-pure
threshold is 9 in every characteristic. The graph is not unmixed;
this result does not answer that paper's Question 6.5.
