# Calculus and optimisation

A derivative says how fast something changes. An integral adds up small pieces. Both work in every sensor, and learning is nothing but following a derivative downhill.

[lab:lossball]

## Derivatives in a vibrating machine

For a swing $s(t)=\hat s\sin\omega t$:

$$v=\dot s=\omega\hat s\cos\omega t,\qquad a=\ddot s=-\omega^2\hat s\sin\omega t$$

So the way shows slow faults, the speed shows the middle, the acceleration shows fast knocks. To go from acceleration to speed, integrate, or divide by $\omega$ in the spectrum:

$$V(\omega)=\frac{A(\omega)}{i\omega}$$

Near zero this division blows up small errors, so cut away the lowest frequencies first.

## Downhill

$$w_{t+1}=w_t-\eta\,\nabla L(w_t)$$

- **Too short a step**: it takes for ever. **Too long**: the ball jumps out of the valley. For a bowl with the curvature $\lambda_{\max}$, steps longer than $2/\lambda_{\max}$ fly away.
- **Momentum** remembers the last directions: $m\leftarrow\beta m+g,\ w\leftarrow w-\eta m$. It runs along a narrow valley instead of bouncing between its walls.
- **[Adam](https://arxiv.org/abs/1412.6980)** gives every weight its own length of step: $w\leftarrow w-\eta\,\hat m/(\sqrt{\hat v}+\epsilon)$.
- **Noise** from small batches ([Robbins and Monro 1951](https://doi.org/10.1214/aoms/1177729586)) makes the path shaky, but it can help the ball out of a small hollow.

## The chain rule

$$\frac{dL}{dx}=\frac{dL}{dy}\cdot\frac{dy}{dx}$$

A network is a chain of functions, so its slope is a product of small slopes. See the numbers on [Mathematics of deep learning](#maths-deep).

## Constraints

Cheapest maintenance with a promise of safety: $\min f(w)$ with $g(w)\le0$. Lagrange turns it into one function, $f+\mu\,g$ with $\mu\ge0$. The number $\mu$ is a price: what one unit more of safety costs.
