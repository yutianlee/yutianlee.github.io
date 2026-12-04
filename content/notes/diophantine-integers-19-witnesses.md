---
title: "Defining the integers with 19 rational witnesses"
area: number-theory
summary: "The current reported variable record for general Diophantine definitions of the integers over the rationals, with its counting convention and arithmetic inputs."
date: 2026-12-04
references: [diophantine-integers-19-witnesses]
---

The [December 1 preprint with Zhi-Wei Sun](https://hexagonmath.org/2612.00115v1) gives a Diophantine definition of the integers among the rational numbers using 19 rational witnesses. Including the input, the defining polynomial has 20 variables.

## The mathematical statement

A Diophantine definition recognizes a rational number as an integer by the existence of a rational solution to a polynomial equation. Theorem 1.1 states that there is a polynomial

$$
F_{19}\in\mathbb Z[X,Y_1,\ldots,Y_{19}]
$$

such that, for every $x\in\mathbb Q$,

$$
x\in\mathbb Z
\quad\Longleftrightarrow\quad
\exists\mathbf y\in\mathbb Q^{19}\;F_{19}(x,\mathbf y)=0.
$$

The coordinates of $\mathbf y$ are the 19 existential witnesses. The input $x$ is a separate variable.

## Current record: December 4, 2026

The [ℤℚ Diophantine Project comparison maintained by Jose Brox](https://github.com/JoseBrox/diophantine-z-q_improvements/blob/234dba486a21d2b83ab5d45f94b4c63096c14e9a/README.md#current-constructions) lists the Sun–Li bound as the **current reported record for the number of variables in a general Diophantine definition of the integers over the rationals**. Its representation table counts the input, so our result appears there as **20 total variables**.

The degree is unrestricted. The comparison's general category retains the arithmetic inputs of each construction but adds no abc or conjectural odd-denominator-mass hypothesis. Its smaller bounds of 11, 16 and 18 total variables require, respectively, rational abc, a weighted odd-denominator-mass hypothesis, or a bounded odd-denominator-mass hypothesis. These belong to different hypothesis regimes.

Quartic constructions are compared separately: the same table records a 161-variable family and a specified 175-variable polynomial. The 19-witness paper does not impose degree four. The comparison is dated and linked to the exact source snapshot; it is an upper-bound record, not a proof that fewer witnesses are impossible.

## Where the 19 witnesses come from

Section 13 gives the count:

| Free rational quantities | Number |
|:--|--:|
| Abscissa components for seven elliptic points | 14 |
| Slope | 1 |
| Covering coordinate | 1 |
| Terminal parameters | 2 |
| Compilation variable | 1 |
| **Total witnesses** | **19** |

The compilation handles the remaining finite algebraic choices and nonzero-denominator guards. The primes and integer indices used to construct solutions do not become additional existential variables.

## Arithmetic inputs

The construction adapts [Sun's shared-carrier method](https://arxiv.org/html/2610.20691v4) and combines a finite Selmer calculation with the [square-denominator criterion of Bhargava and Burungale](https://arxiv.org/html/2611.16130v2). It also uses the cited prime-pattern estimates, a height bound obtained from Shimura curves, and [OpenAI's pointwise 2-converse and finiteness implication](https://github.com/openai/math/tree/main/preprints/A-pointwise-2-converse-for-elliptic-curves-with-rational-two-torsion-October-7-2026).

These inputs are part of the preprint's proof. The record statement retains them. The full argument and its qualifications are in the [42-page paper](https://hexagonmath.org/pdf/2612.00115v1).
