# Flow around blades (CFD)

Engineers calculate air and water with **CFD**, computational fluid dynamics: they cut the space into small cells and let the computer follow the flow from cell to cell. Below runs a real, small CFD in your browser. Damage the blade and watch what the air does.

[lab:flowlab kind=blade]

## Try this

1. Clean blade, 6°. Wait until the numbers for lift and drag appear.
2. Turn the angle to 18°. The flow lets go of the upper side: **stall**.
3. Go back to 6° and choose **Ice on the nose**. Compare with the mark of the clean blade.
4. Put an obstacle in front. The lift begins to shake: this is what a blade feels in the wake of another machine.

## How this CFD works

The air is made of packets on a grid. In every step they move to the next cell and share their momentum there. From this simple rule grow pressure, vortices and lift. The method is called lattice Boltzmann.

$$ f_i(x+e_i,\,t+1)=f_i(x,t)-\frac{1}{\tau}\left[f_i-f_i^{eq}\right],\qquad \nu=\frac{\tau-0.5}{3} $$

We test it with the classic case, a round bar at Reynolds number 100. It gives a drag coefficient of 1.68 and a Strouhal number of 0.18. Textbooks give about 1.3 to 1.4 and 0.16 to 0.17 for a bar far away from walls. Ours is higher mainly because the channel is narrow.

## What it can and cannot show

| It shows | It does not show |
|---|---|
| where the flow separates | exact lift and drag of a real blade |
| how damage changes the direction of an effect | the thin turbulent layer at real speed |
| vortices and their rhythm | the third dimension: tips, twist, rotation |

A real blade has a Reynolds number of several million; ours has 700. Industry uses millions of cells and turbulence models, and checks the result in a wind tunnel.

## Behind a tower

[lab:flowlab kind=tower]

## Solved problems

[lab:solved kind=flow]
