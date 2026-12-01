---
title: "What changes when diffusion is nonlocal?"
area: scientific-computing
summary: "A tempered fractional operator samples distant points. A numerical method must account for both its singularity and its tail."
references: [fractional-differences]
---

In a local diffusion equation, the spatial operator is determined by derivatives at the point of interest. A fractional diffusion operator can couple that point to other locations through a kernel. As a simple example, a symmetric tempered jump kernel has a weight of the form

$$
w(s)=\frac{e^{-\lambda |s|}}{|s|^{1+\alpha}},
\qquad 0<\alpha<2,\quad \lambda>0,
$$

where $s$ is the jump displacement. The power describes the singularity for small jumps and the exponential reduces the contribution of large ones.

## Discretizing the operator

On a grid this coupling reaches well beyond nearest neighbors. An accurate difference formula must approximate the singular behavior near the origin and the contribution of the rest of the grid. Its use in a time-dependent problem also requires a stability argument.

The linked paper constructs a tempered fractional difference scheme using weighted, shifted formulas. One of its schemes is fourth-order in space and second-order in time under the conditions in the paper. The CGMY option-pricing model gives an application where the nonlocal term arises from price jumps.
