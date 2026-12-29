# 3. Bending and twisting

Most broken shafts were not pulled apart. They were bent a million times.

[lab:concept kind=mecheng-bending]

## The idea

In bending, one side is pulled and the other pressed. In the middle the stress is zero. For a solid round shaft the largest values are at the surface:

$$ \sigma=\frac{32M}{\pi d^3},\qquad \tau=\frac{16T}{\pi d^3} $$

with the bending moment $M$ and the torque $T$. Both at once are joined to one equivalent stress (von Mises): $\sigma_v=\sqrt{\sigma^2+3\tau^2}$.

## Why it breaks although the load is small

A turning shaft with a steady load is bent once per turn. Each point of the surface is pulled and pressed in turn. After many cycles a small crack starts, mostly at a **notch**: a step, a keyway, a scratch, a rust pit. This is **fatigue**. The broken surface shows lines like the rings of a shell and at the end a rough area where the rest broke at once.

A notch factor of 2 to 3 is normal for a sharp corner. **Most fatigue failures could have been avoided with a larger radius.**

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=mecheng-bending]

## Check yourself

[lab:ask kind=mecheng-bending]

Go deeper: [fatigue and cracks, solved](#physics-strength), [damage of materials](#materials-damage).
