# Vélez Caicedo and Cadavid's numerical-semigroup realizability question: prescribed maxima and reduced spectral data

**Authors:** Haobo Ma, Wenlin Zhang

We answer the realizability question of Vélez Caicedo and Cadavid (§5, p. 17, second paragraph of arXiv:2611.14316v1) by reflecting semigroup generators about a prescribed maximum jump: every numerical semigroup T is realizable, and a positive integer M is an admissible maximum exactly when M belongs to T and every minimal generator h satisfies h<2M and 2M-h belongs to T. The construction gives the unique inclusion-minimal jump set at each admissible maximum and realizes every sufficiently large maximum. Using the source's spectral formulas, we also recover the semigroup from two global dimensions and M-2 restricted dimensions when M>=2. For prime maxima, eventual dimensions at proper-divisor moduli alone need not distinguish semigroups.

- PDF: [frozen public file](paper.pdf)
- DOI: [https://doi.org/10.5281/zenodo.24404958](https://doi.org/10.5281/zenodo.24404958)
- Concept DOI: [https://doi.org/10.5281/zenodo.24404957](https://doi.org/10.5281/zenodo.24404957)
- License: CC-BY-4.0
- Version: 2
- Mathesis record: [velez-cadavid-numerical-semigroup-realizability](https://mathesis-omega-research.apps.chrono-ai.fun/papers/velez-cadavid-numerical-semigroup-realizability?version=2)

## How to cite

Haobo Ma, Wenlin Zhang (2026). Vélez Caicedo and Cadavid's numerical-semigroup realizability question: prescribed maxima and reduced spectral data. Mathesis, version 2. https://doi.org/10.5281/zenodo.24404958

## Statement progress

| Statement | Formalization status | Source | Verification basis |
|---|---|---|---|
| Lemma (s1) | preparing | [Lean source](https://github.com/the-omega-institute/trureturing/blob/8acf7efa41af7fc9ddbbd39571e7ef73462f4509/D5/S3/Arith/Additive/NumericalSemigroupRealizability.lean) | No public receipt |
| Theorem (s2) | preparing | [Lean source](https://github.com/the-omega-institute/trureturing/blob/8acf7efa41af7fc9ddbbd39571e7ef73462f4509/D5/S3/Arith/Additive/NumericalSemigroupRealizability.lean) | No public receipt |
| Corollary (s3) | preparing | [Lean source](https://github.com/the-omega-institute/trureturing/blob/8acf7efa41af7fc9ddbbd39571e7ef73462f4509/D5/S3/Arith/Additive/NumericalSemigroupRealizability.lean) | No public receipt |
| Corollary (s4) | preparing | [Lean source](https://github.com/the-omega-institute/trureturing/blob/8acf7efa41af7fc9ddbbd39571e7ef73462f4509/D5/S3/Arith/Additive/NumericalSemigroupRealizability.lean) | No public receipt |
| Corollary (s5) | preparing | [Lean source](https://github.com/the-omega-institute/trureturing/blob/8acf7efa41af7fc9ddbbd39571e7ef73462f4509/D5/S3/Arith/Additive/NumericalSemigroupRealizability.lean) | No public receipt |
| Corollary (s6) | preparing | [Lean source](https://github.com/the-omega-institute/trureturing/blob/8acf7efa41af7fc9ddbbd39571e7ef73462f4509/D5/S3/Arith/Additive/NumericalSemigroupRealizability.lean) | No public receipt |

## Prove a result from this paper

For a ready paper-owned target, read its statement, mathematical value and source in `lean/targets.json`, then the exact proposition in `lean/targets/TARGET_ID/Target.lean`. In GitHub's browser editor, edit `lean/proofs/TARGET_ID/Solution.lean` and optional helpers under `lean/proofs/TARGET_ID/Modules/`, then open one target per pull request. Read the **Mathesis paper proof** check on that revision. This route needs no local Rust or Lean build, NyxID API token or shared-request registration. See [CONTRIBUTING.md](CONTRIBUTING.md) for the proof declaration, optional local setup and other contribution routes.

Mathesis aggregates paper targets and existing shared requests in one task pool and leaderboard, preserving original proof evidence and existing credit eligibility. Original paper authors and proof contributors remain separate; `formalization/nodes.json` retains the projected statement evidence and attribution. If this repository has no ready paper-owned target, follow the target's linked action in the Mathesis task pool.

<!-- Mathesis generated repository guide; refresh with paper.py front. -->

## Reading and materials

[Paper site](https://papers.trureturing.org/10.5281-zenodo.24404957-velez-caicedo-and-cadavid-s-numerical-semigroup-realizability-question/) · [Frozen PDF](paper.pdf) · [Citation](CITATION.cff)

[中文阅读](https://papers.trureturing.org/10.5281-zenodo.24404957-velez-caicedo-and-cadavid-s-numerical-semigroup-realizability-question/velez-cadavid-numerical-semigroup-realizability/zh/) · [Read in English](https://papers.trureturing.org/10.5281-zenodo.24404957-velez-caicedo-and-cadavid-s-numerical-semigroup-realizability-question/velez-cadavid-numerical-semigroup-realizability/en/)

[Proof contributions · 证明贡献](docs/layer-mathesis/CONTRIBUTE.md) · [Mathesis task pool · 总任务榜](https://mathesis-omega-research.apps.chrono-ai.fun/formalizations?view=list)

[Slides](https://papers.trureturing.org/10.5281-zenodo.24404957-velez-caicedo-and-cadavid-s-numerical-semigroup-realizability-question/velez-cadavid-numerical-semigroup-realizability/slides/) ([sources](books/velez-cadavid-numerical-semigroup-realizability/slides/)) · [Videos](https://papers.trureturing.org/10.5281-zenodo.24404957-velez-caicedo-and-cadavid-s-numerical-semigroup-realizability-question/velez-cadavid-numerical-semigroup-realizability/films/) ([sources](books/velez-cadavid-numerical-semigroup-realizability/films/))

These are publication routes; available built materials are inventoried in [mathesis-materials.json](https://papers.trureturing.org/10.5281-zenodo.24404957-velez-caicedo-and-cadavid-s-numerical-semigroup-realizability-question/mathesis-materials.json).

## Book and formalization

Catalog formalization status above is separate from the statement comparisons below. A nearby declaration does not verify the complete written result.

| Book result | Comparison with formal base | Compared declaration |
|---|---|---|
| `cor-large` | special case | `D5/S3/Arith/Additive/NumericalSemigroupRealizability.result` |
| `cor-ordinary` | none | — |
| `cor-prime` | none | — |
| `cor-recover` | none | — |
| `lem-generators` | none | — |
| `thm-criterion` | variant | `D5/S3/Arith/Additive/NumericalSemigroupRealizability.result` |

Book stage: **complete**; 0 pending claims. [Statement comparisons](.mathesis/review.json).

## Repository map

| Zone | Location |
|---|---|
| Paper record | `paper.json`, `CITATION.cff`, `paper.pdf`, `manuscript/`, `formalization/nodes.json`, `LICENSES/`, `.mathesis/` |
| Content | `books/velez-cadavid-numerical-semigroup-realizability/`: Chinese/English text, figures, visualizations, videos, slides, assets |
| Machinery | Upstream and layer managed paths; update with `tbook template update` |
| Repository front | This README, changelog, contribution guide, licence, project/site/pin configuration, `template.d/` |

See [the enforced layout](docs/layer-mathesis/LAYOUT.md). Preparation run records and built outputs stay outside the committed tree.
