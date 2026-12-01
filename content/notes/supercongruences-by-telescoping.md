---
title: "From a telescoping identity to a supercongruence"
area: number-theory
summary: "Exact summation can reduce a long finite sum to a few values whose prime-power divisibility is easier to see."
references: [apery-supercongruences]
---

For a prime $p$, a sum of $p$ terms may be hard to understand modulo $p^k$ if one examines the summands separately. An identity that telescopes can make the divisibility easier to see. A small example is

$$
\sum_{n=0}^{p-1}(2n+1)=\sum_{n=0}^{p-1}\big((n+1)^2-n^2\big)=p^2 .
$$

The endpoint makes the divisibility by $p^2$ immediate.

## When the summands are polynomials

For Apéry-like polynomials, the summand can be a power of $2n+1$ times the square of a polynomial indexed by $n$. Finding a difference that accounts for such a summand uses relations between consecutive polynomials. In some cases a lower weighted sum also appears and must be treated in turn.

The linked preprint derives these exact identities first. Expanding the endpoint values modulo powers of $p$ then gives congruences for the original sums. The exact identity and the arithmetic expansion solve different parts of the problem.
