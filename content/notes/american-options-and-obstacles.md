---
title: "Why American options lead to an obstacle problem"
area: mathematical-finance
summary: "The right to exercise early puts a lower bound on the price and creates an unknown boundary."
references: [american-admm]
---

An American option lets its holder exercise before expiry. If immediate exercise pays $g$, the option value $V$ must satisfy $V\geq g$. Where $V>g$, it is better to wait, and $V$ satisfies the pricing equation there.

Let $\tau$ be time remaining, $\mathcal L$ the generator of the underlying price process under the pricing measure, and $r$ the discount rate. In a smooth region, the two conditions can be written together as

$$
\min\{V-g,\ \partial_\tau V-\mathcal L V+rV\}=0.
$$

## The unknown exercise region

The pricing equation holds in the continuation region, while the value meets the payoff in the exercise region. The equation and the obstacle together determine the value and the exercise boundary.

After a finite element discretization, the equation and the payoff constraint must still hold together. The linked paper studies a splitting method that separates the equation solve from the constrained calculation.
