# 用镜像数对造出想要的缺口

只许用 3 和 5 做加法，能凑出哪些数？可以凑出 6、8、9、10，却凑不出 1、2、4、7。8、9、10 是连续的三个数，从它们出发反复加 3，便能得到所有不小于 8 的整数。包含 0、对加法封闭、且只漏掉有限多个非负整数的集合，叫作**数值半群**。我们把这个例子记作 $T=\langle3,5\rangle$。

## 选定最大跳距

想象在编号为 $0$ 到 $n-1$ 的圆环上走，每步可向左或向右跳 $S$ 中任一长度。$S$ 是非空的有限正整数集，最大跳距为 $M$，且 $n>2M$。把每种跳距 $s$ 变成一对数 $M-s,M+s$，再加上 $M$ 本身；这些数的非负整数倍之和组成**亏损半群** $\Sigma_S$。若 $\gcd S=1$ 且 $\Sigma_S=T$，就称 $M$ 对 $T$ **可实现**。

例如，取 $M=8$，就能用跳距 5 和 3 分别产生 3 和 5；它们的镜像伙伴为 13 和 11。因为 $8,11,13$ 都已属于 $T$，加入这些数不会改变我们能凑出的集合。于是 $S=\{3,5,8\}$ 恰好实现 $T$。反观 $M=5$：生成元 3 的镜像是 7，而 7 是缺口，所以任何最大跳距为 5 的跳距集都不能实现这个 $T$。同理，$M=3$ 时 5 的伙伴是 1，$M=6$ 时 5 的伙伴是 7。这三个数是 $T$ 中小于 8 的仅有正数，所以 8 是最小可实现最大值。

::: {.film src="001-mirror-pairs"}
为什么同一个目标集合能接受最大跳距 8，却不能接受 5？看 3 的镜像落在哪里。
:::

## 从例子到判据

令 $c$ 为**导子**，即从 $c$ 开始没有缺口的最小非负整数；令 $m$ 为 $T$ 的最小正数。例中 $c=8,m=3$。如果 $T$ 中的正数 $h$ 不能拆成其中两个正数之和，就称它**不可分解**。这类数有一个用处：不管怎样选择生成元，一个不可分解的数都得直接选入，不能靠拼凑。

::: {.lemma #lem-generators title="最小正生成集" mathesis="collected:velez-cadavid-numerical-semigroup-realizability:2:s1" status="written-proof" proof="pf-generators" doi="10.5281/zenodo.24404958" source="Lemma 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/461"}
不可分解元组成 $T$ 唯一的最小正生成集 $H$。它有限、非空，且 $\gcd H=1$，并满足 $\max H\le\max\{m,c+m-1\}$。
:::

::: {.proof #pf-generators}
$m$ 不可分解。若 $x>m$ 且 $x\ge c+m$，则 $x=m+(x-m)$ 是有效分解，所以不可分解元至多为 $\max\{m,c+m-1\}$。对正数按大小归纳，每个数要么不可分解，要么可以拆成两个更小的正数，最终用不可分解元生成。任何生成集都必须包含它们。公因数整除 $T$ 中的连续正整数 $c+1,c+2$，故最大公因数为 1。
:::

::: {.theorem #thm-criterion title="指定最大跳距与最小跳距集" mathesis="collected:velez-cadavid-numerical-semigroup-realizability:2:s2" status="written-proof" proof="pf-criterion" doi="10.5281/zenodo.24404958" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/461"}
正整数 $M$ 对 $T$ 可实现，当且仅当 $M\in T$，并且每个 $h\in H$ 都满足 $h<2M$ 及 $2M-h\in T$。此时

$$
S_{\min}(T,M)=\{M\}\cup\{|M-h|:h\in H,\ h\ne M\}
$$

实现 $T$，最大公因数为 1，且包含在所有最大跳距为 $M$ 的实现中。因此它是按包含关系唯一极小、且跳距数最少的实现。
:::

::: {.proof #pf-criterion}
若某个 $S$ 实现了 $T$，则 $M\in T$，且 $2M=M+M$ 虽在 $T$ 中，却不是不可分解元。每个 $h\ne M$ 的不可分解元因而只能来自某个 $s<M$ 的 $M-s$ 或 $M+s$；这个 $s=|M-h|$ 被强制选入，镜像 $2M-h$ 也必须属于 $T$。若 $h=M$，它自己的镜像就是 $M$，无需跳距 0。反过来，判据保证构造中的跳距都为正且不超过 $M$；所产生的数都属于 $T$，并包含整个 $H$。因此生成的集合恰好等于 $T$。公因数若整除所有跳距，就整除 $M$ 和两侧的生成数，进而整除 $H$，只能为 1。每项强制跳距都必须保留，从而得到极小性。
:::

::: {.corollary #cor-large title="足够大的最大跳距" mathesis="collected:velez-cadavid-numerical-semigroup-realizability:2:s3" status="written-proof" proof="pf-large" doi="10.5281/zenodo.24404958" source="Corollary 3" request="https://github.com/the-omega-institute/trureturing-requests/issues/461"}
对任意有限非空正生成集 $G$，每个 $M\ge\max\{c,\max G\}$ 都可用 $S_M=\{M\}\cup\{M-h:h\in G,\ h<M\}$ 实现，且 $|S_M|=1+|G|-\mathbf1_{\{M\in G\}}$。特别地，每个数值半群都可实现，且所有 $M\ge B=\max\{1,c+m-1\}$ 均可实现；测试 $1\le M\le B$ 即可找到最小值。
:::

::: {.proof #pf-large}
$M\in T$，而 $h<M$ 时镜像 $2M-h>M\ge c$，自然落在 $T$ 中。两侧生成数包含 $G$，故恰好生成 $T$，且与前述判据一样，公因数只能为 1。不同的 $h<M$ 给出不同且小于 $M$ 的跳距；$h=M$ 不新增跳距。取 $G=H$ 并用 [@lem-generators] 的界；$c>0$ 时 $B\ge m,c$，$c=0$ 时 $T=\mathbb N,m=1,H=\{1\}$，所以 $B=1$ 也适用。
:::

::: {.corollary #cor-ordinary title="普通半群的精确门槛" mathesis="collected:velez-cadavid-numerical-semigroup-realizability:2:s4" status="written-proof" proof="pf-ordinary" doi="10.5281/zenodo.24404958" source="Corollary 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/461"}
对 $T_m=\{0\}\cup\{m,m+1,\ldots\}$（$m\ge1$），可实现的最大跳距恰为 $M\ge\lceil(3m-1)/2\rceil$。
:::

::: {.proof #pf-ordinary}
从 $m$ 到 $2m-1$ 的数都不可分解，更大的数可减去 $m$，所以这些数正好构成 $H$。可实现时 $M\in T_m$，故 $M\ge m$。最难通过判据的是最大的 $h=2m-1$：要有 $2M-(2m-1)\ge m$。这等价于所给门槛；反过来该门槛也保证 $M\ge m$ 且所有镜像至少为 $m$，包括 $m=1$。
:::

## 用余数数缺口

把非负整数按除以 $M$ 的余数排成 $M$ 列。遇到列中第一个属于 $T$ 的数，往下每次加 $M$ 都仍在 $T$；所以该列所有缺口恰是一段开头。图的谱维数为何能帮助我们？对每个 $n>2M$，用邻接矩阵 $A_{n,S}$ 记录哪些点直接相连；$A_{n,S}^h$ 的迹数出走 $h$ 步返回起点的路径。令 $G_h(n)=2^{-h}\operatorname{tr}(A_{n,S}^h)-|S|^h$，把每个 $G_h$ 的权重记为 $h$。考察总权重至多 $D$ 的乘积（含常数）的有理线性张成空间，其维数记为全局维数 $R(D)$；只看 $n\equiv-t\pmod M$ 时，记为 $R_t(D)$。

Vélez Caicedo 和 Cadavid 的原文给出稳定范围内的公式。若 $g$ 为总缺口数，$g_t$ 为余数 $t$ 的缺口数，则

$$
R(D)=MD+\lfloor D/2\rfloor+1-M(M+1)-g,\qquad R_t(D)=D+\lfloor D/2\rfloor-1-g_t.
$$

::: {.corollary #cor-recover title="由较少的谱维数重建" mathesis="collected:velez-cadavid-numerical-semigroup-realizability:2:s5" status="written-proof" proof="pf-recover" doi="10.5281/zenodo.24404958" source="Corollary 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/462"}
若 $M\ge2$，在原文公式的共同稳定范围内，$R(D),R(D+2)$ 和 $R_t(D)$（$1\le t\le M-2$）确定 $M$ 和 $\Sigma_S$。若 $M=1$，则 $\Sigma_S=\mathbb N$。
:::

::: {.proof #pf-recover}
两项全局维数之差是 $2M+1$，于是恢复 $M$，代回任一全局公式得到 $g$。$M$ 的倍数都不是缺口，所以 $g_0=0$。由限制维数求出 $g_1,\dots,g_{M-2}$，最后一列从总数扣除这些数得到。余数 $t$ 列的首个成员为 $t+Mg_t$，这以后每隔 $M$ 都在半群中。$M=2$ 时不需要限制维数；$M=1$ 时生成元 1 已生成整个 $\mathbb N$。
:::

例如 $T=\langle3,5\rangle$、$M=8$ 时，缺口 $1,2,4,7$ 分在不同列；知道总数为 4，且从余数 1 到 6 共找到 3 个缺口，就能找回第 7 列漏掉的那一个。该列的首个成员是 $7+8=15$。

::: {.corollary #cor-prime title="素数最大跳距下的区分障碍" mathesis="collected:velez-cadavid-numerical-semigroup-realizability:2:s6" status="written-proof" proof="pf-prime" doi="10.5281/zenodo.24404958" source="Corollary 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/462"}
对每个素数 $M\ge5$，存在不同的亏损半群，在 $M$ 的所有正真因数模数下有相同的最终维数，全局最终维数也相同。
:::

::: {.proof #pf-prime}
取 $\mathbb N\setminus\{1,2\}=\langle3,4,5\rangle$ 和 $\mathbb N\setminus\{1,3\}=\langle2,5\rangle$。两者的导子分别为 3、4，故 [@cor-large] 保证任意 $M\ge5$ 都能实现它们。两者都有两个缺口，所以全局公式相同。素数的正真因数只有 1，模 1 的限制没有筛去任何 $n$，也就没有提供新信息。
:::

结论说明在稳定范围内有一组较小的充分数据，却没有证明其中每项都不可省。反例只针对最终维数和真因数模数，不涉及低次数信息或任意非因数模数。最小跳距集的唯一性也只针对固定的 $T,M$ 下的极小实现，不是说所有实现都一样。

## 论文与先前工作

- Haobo Ma、Wenlin Zhang，[第 2 版论文](https://doi.org/10.5281/zenodo.24404958)，CC BY 4.0。公开的 Lean 存在性证明允许为每个目标分别选择最大跳距，也涵盖 $\mathbb N$；它并不证明指定最大跳距的判据、数量界或谱结论。上述结论采用论文的书面证明。
- J. D. Vélez Caicedo、C. A. Cadavid，[Reconstructing Numerical Semigroups from Circulant Spectral Dimensions](https://arxiv.org/abs/2611.14316v1)，第 5 节第 17 页第 2 段提出问题；定理 1.1–1.3、推论 3.9–3.10 给出此处所用的谱结果。
- J. C. Rosales、P. A. García-Sánchez，[Numerical Semigroups](https://doi.org/10.1007/978-1-4419-0160-6)，数值半群背景。A. Adeniran 等人的[商半群缺口计数](https://doi.org/10.1007/s00233-018-9989-3)研究给定半群的商，与由任意目标构造跳距集的问题不同。
