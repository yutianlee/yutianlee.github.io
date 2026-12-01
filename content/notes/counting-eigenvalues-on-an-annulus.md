---
title: "Counting eigenvalues on an annulus"
area: spectral-theory
summary: "Dirichlet and Neumann modes on an annulus have the same leading Weyl count. Their Pólya inequalities bound the count in opposite directions."
featured: true
figure: annulus
references: [polya-shells, neumann-shells]
---

Picture a membrane fixed along both edges of a circular annulus. The Dirichlet eigenvalues $\lambda_j$ of its Laplacian are the squares of its angular frequencies after choosing suitable units. Write $\Omega$ for the annulus and count each mode with its multiplicity:

$$
N_\Omega^{\mathrm D}(\Lambda)=\#\{j:\lambda_j\leq \Lambda\}.
$$

For large $\Lambda$, Weyl’s law gives $N_\Omega^{\mathrm D}(\Lambda)\sim |\Omega|\Lambda/(4\pi)$, where $|\Omega|$ is the area. Pólya’s Dirichlet inequality asks whether $N_\Omega^{\mathrm D}(\Lambda)$ stays at or below that line for every positive $\Lambda$.

## Why the annulus is tractable

Separation of variables assigns each mode an angular frequency and a radial index. For example, the figure shows $u(r,\theta)=R(r)\cos(3\theta)$ with $R(0.36)=R(1)=0$ and no interior radial zero. The two colors distinguish the signs of $u$.

The inner boundary changes the radial equation’s boundary conditions, so the disk’s eigenvalue count does not directly give the annulus’s. Radial and angular indices instead turn the counting problem into a lattice-point comparison. The linked preprint proves the strict Dirichlet inequality for spherical shells in every dimension $d\geq 2$ and at every radius ratio.

## The Neumann count

For the Neumann problem, the normal derivative vanishes on both boundary circles. The separated radial modes therefore have zero radial derivative at both radii. The constant mode has eigenvalue zero.

Let $N_\Omega^{\mathrm N}(\Lambda)$ count the Neumann eigenvalues strictly below $\Lambda$, with multiplicity. This includes the constant mode whenever $\Lambda>0$. The leading Weyl term is again $|\Omega|\Lambda/(4\pi)$. On a circular annulus, the strict Neumann Pólya inequality holds at every positive energy:

$$
N_\Omega^{\mathrm N}(\Lambda)>\frac{|\Omega|}{4\pi}\Lambda,
\qquad \Lambda>0.
$$

Dai and Sun proved the planar annulus inequality. My Neumann shell paper gives an analytic proof for spherical shells in every dimension $d\geq 2$, including circular annuli. It also gives a positive lower bound on the excess over the Weyl term that is uniform in the radius ratio. At high energies, the excess in dimension two grows at least as fast as $\sqrt{\Lambda}$ when the outer radius is fixed. [Dai and Sun’s preprint](https://arxiv.org/abs/2610.05146)
