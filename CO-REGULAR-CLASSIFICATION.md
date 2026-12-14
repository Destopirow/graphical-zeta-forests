# Classification of the four co-regular families in odd characteristic

The co-regular family question in §11 and Table 1 of
[LaClair–McCullough (2026)](https://doi.org/10.1112/jlms.70474)
has the following answers. Here F-purity is that of the **quotient**
by the ordinary binomial edge ideal, not an F-pure threshold.

| Family (all parameters in the original definitions) | Characteristic 2 | Each odd characteristic |
|---|---|---|
| Odd antiholes `complement(C_{2k+1}), k>=2` | Not F-pure | F-pure |
| `co-XF_1^{2k+3}`, `k>=0` | Not F-pure | Not F-pure |
| `co-XF_5^{2k+3}`, `k>=0` | Not F-pure | Not F-pure |
| `co-XF_6^{2k+2}`, `k>=0` | Not F-pure | Not F-pure |

Theorem 9.7 and the following non-purity results in the original paper
give the characteristic-two column. The odd column is proved here:

- [Odd antiholes](ODD-ANTIHOLES-F-PURITY.md) via eight signed path
  polynomials, and a [generalization](GIRTH-FIVE-COMPLEMENTS-F-PURITY.md)
  to complements of graphs without triangles or four-cycles.
- [co-XF1 and co-XF5](CO-XF1-XF5-NON-F-PURE.md): residue coefficients
  give an obstruction, propagated by graph completion and deletion.
- [co-XF6](CO-XF6-NON-F-PURE.md): a related residue-coefficient
  obstruction, using the symmetry that swaps the two rows.

This answers the question for the four named families. It does **not**
assert that simply dropping the odd-antihole obstruction from Gallai's
list characterizes F-purity of every graph in odd characteristic.
The results for these particular induced graphs give the corresponding
necessary exclusions, not their sufficiency for arbitrary graphs.

中文：2026 年论文第 11 节的四个 co-regular 图族全部分类。奇圈补图在
所有奇特征下是 F-pure；其余三个图族在所有素数特征下都不是。这个结论
不等于任意图在奇特征下的完整分类。

Keywords: LaClair–McCullough Section 11, co-regular families, all prime
characteristics, odd antiholes, co-XF1, co-XF5, co-XF6, Fedder criterion,
F-purity of binomial edge ideal quotients.
