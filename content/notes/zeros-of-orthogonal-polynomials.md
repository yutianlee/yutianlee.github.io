---
title: "Where do the zeros of orthogonal polynomials come from?"
area: classical-analysis
summary: "A three-term recurrence turns a polynomial root problem into a matrix eigenvalue problem."
featured: true
references: [continuous-hahn, ramanujan-airy]
---

Start with polynomials orthogonal with respect to a positive measure on the real line. Write $p_n$ for the monic polynomial of degree $n$. These polynomials satisfy a recurrence of the form

$$
p_{n+1}(x)=(x-b_n)p_n(x)-a_n^2p_{n-1}(x),
\qquad a_n>0,\quad n\ge 1.
$$

There is a second way to obtain the same recurrence. Take the characteristic polynomials of the leading blocks of a symmetric tridiagonal matrix with diagonal $b_0,b_1,\dots$ and off-diagonal $a_1,a_2,\dots$. Expanding the determinants along the last row gives the formula above. Thus the zeros of $p_n$ are the eigenvalues of the $n\times n$ block. Symmetry gives reality, and the nonzero off-diagonal entries make the eigenvalues simple.

## What changes at large degree?

The matrix representation identifies the zeros. To locate them accurately as $n$ grows, one can analyze the recurrence itself. Near a transition between oscillatory and nonoscillatory behavior, an approximation valid in just one of those regions can break down. A uniform approximation covers the transition too.

The continuous Hahn paper uses the recurrence to obtain large-degree asymptotics for the polynomials and their zeros. The work on Ramanujan’s function treats a related turning-point question using an integral representation.
