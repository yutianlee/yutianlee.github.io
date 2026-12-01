---
title: "A small proof audit with AI"
area: ai4math
summary: "An exact counterexample shows how an eigenvalue argument can lose a hypothesis."
---

Give a model a precise statement to try to break. For example, on a bounded, connected Lipschitz domain $\Omega$, ask whether the first positive Neumann eigenvalue is the infimum of

$$
\frac{\int_\Omega |\nabla u|^2}{\int_\Omega |u|^2}
$$

over all nonzero $u\in H^1(\Omega)$.

## Check the answer independently

Take the admissible function $u=1$. Its Rayleigh quotient is zero, so the statement as written is false. On a connected domain the constants are exactly the zero eigenspace. The min–max principle gives the first positive eigenvalue when the infimum is restricted to functions with $\int_\Omega u=0$.

## Record the change to the proof

The correction adds an orthogonality constraint, which must also be checked for any trial function used later. In a longer proof, a productive audit records the original claim, the counterexample, the repaired hypotheses, and the steps that depended on the claim. Keep that record with the proof or computation so another reader can check the repair.
