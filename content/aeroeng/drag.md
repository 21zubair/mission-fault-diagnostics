# 3. Drag and the best glide

Lift costs drag. The art of aircraft design is to pay as little as possible.

[lab:concept kind=aeroeng-drag]

## The idea

Drag has two main parts:

$$ c_D=c_{D0}+\frac{c_L^2}{\pi A e} $$

The first is friction and shape. The second is the price of lift: at the wing tips air flows round from below to above and forms whirls. It becomes small with a large **aspect ratio** $A=b^2/S$, that is with long, narrow wings. $e$ is about 0.8.

In level flight the first part grows with $v^2$ and the second falls with $v^2$. Where both are equal, the total is smallest and the ratio of lift to drag is best:

$$ E_{max}=\frac{1}{2\sqrt{c_{D0}\,K}},\qquad K=\frac{1}{\pi A e} $$

| Flying thing | Best lift to drag |
|---|---|
| Sparrow | 4 |
| Small propeller aircraft | 10 |
| Airliner | 17 to 20 |
| Albatross | 20 |
| Glider | 40 to 70 |

This number is also the **glide ratio**: from 1 km height an airliner glides about 18 km.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=aeroeng-drag]

## Check yourself

[lab:ask kind=aeroeng-drag]

Go deeper: [CFD](#engineering-cfd), [aeroplane types by name](#world-register).
