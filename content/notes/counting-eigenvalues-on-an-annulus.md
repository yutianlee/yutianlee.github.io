---
title: "Counting eigenvalues on an annulus"
area: spectral-theory
summary: "Weyl’s law predicts how many modes lie below a large energy. Pólya’s inequality asks for a bound at every energy."
featured: true
figure: annulus
references: [polya-shells]
---

Picture a membrane fixed along both edges of a circular annulus. The Dirichlet eigenvalues $\lambda_j$ of its Laplacian are the squares of its angular frequencies after choosing suitable units. Write $\Omega$ for the annulus and count each mode with its multiplicity:

$$
N_\Omega(\Lambda)=\#\{j:\lambda_j\leq \Lambda\}.
$$

For large $\Lambda$, Weyl’s law gives $N_\Omega(\Lambda)\sim |\Omega|\Lambda/(4\pi)$, where $|\Omega|$ is the area. Pólya’s inequality asks whether $N_\Omega(\Lambda)$ stays at or below that line for every positive $\Lambda$.

## Why the annulus is tractable

Separation of variables assigns each mode an angular frequency and a radial index. For example, the figure shows $u(r,\theta)=R(r)\cos(3\theta)$ with $R(0.36)=R(1)=0$ and no interior radial zero. The two colors distinguish the signs of $u$.

The inner boundary changes the radial equation’s boundary conditions, so the disk’s eigenvalue count does not directly give the annulus’s. Radial and angular indices instead turn the counting problem into a lattice-point comparison. The linked preprint proves the strict Dirichlet inequality for spherical shells in every dimension $d\geq 2$ and at every radius ratio.
