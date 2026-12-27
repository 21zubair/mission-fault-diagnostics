# CFD, computational fluid dynamics

The equations of flow are known since 1845. Nobody can solve them on paper for a real blade. So we cut the space into millions of cells and let the computer solve them step by step. The picture is always colourful. Whether it is right is another question.

[lab:eng kind=scheme]

## The equations

Mass is kept, and momentum changes only by forces (Navier and Stokes, constant density):

$$ \nabla\cdot\mathbf u=0,\qquad \frac{\partial\mathbf u}{\partial t}+(\mathbf u\cdot\nabla)\mathbf u=-\frac1\rho\nabla p+\nu\nabla^2\mathbf u $$

## Seven steps of a calculation

1. **Question.** Pressure loss, lift, noise, heat? This decides everything else.
2. **Geometry.** Remove what does not matter: small screws, tiny gaps.
3. **Mesh.** Fine cells at walls, edges and in the wake.
4. **Physics.** Laminar or turbulent, steady or not, with heat, with bubbles?
5. **Boundary conditions.** What comes in, what goes out, what sticks to the wall?
6. **Solve** until nothing changes any more.
7. **Check.** Finer mesh, other model, experiment.

## Ways to cut the equations

| Method | Idea | Used for |
|---|---|---|
| Finite differences | replace slopes by differences on a grid | simple shapes, teaching |
| Finite volumes | what leaves one cell enters the next | most industrial CFD |
| Finite elements | simple functions on every element | strength, flow with structure |
| Spectral methods | waves instead of cells | basic research |
| Lattice Boltzmann | packets move and collide | complex shapes, our [live lab](#physics-flow) |
| Particles (SPH) | no grid at all | splashing oil in a gearbox |

## What to do with turbulence?

| Model | Calculates | Models | Cells for a blade section |
|---|---|---|---|
| RANS (k-ε, k-ω SST) | the mean flow | all swirls | about 100,000 |
| DES | large swirls away from the wall | the rest | millions |
| LES | large swirls everywhere | small ones | tens of millions |
| DNS | everything | nothing | billions, only at low Reynolds number |

The numbers of cells are orders of magnitude, not rules.

## Two numbers you must know

**Courant number** $C=u\,\Delta t/\Delta x$: how many cells the flow crosses in one time step. Explicit methods need $C\le1$.

**Wall distance** $y^+=u_\tau y/\nu$: how close the first cell is to the wall. About 1 if you resolve the layer, 30 to 300 if you use a wall function.

> **Solved example.** Cells of 2 mm, air at 60 m/s, explicit method, $C=0.8$. Largest step: $\Delta t=0.8\cdot0.002/60=0.0000267$ s. One turn of a fan at 3,000 rpm lasts 0.02 s: 750 steps per turn.

## Is it right?

- **Verification:** do we solve the equations correctly? Halve the cells twice. If the result still moves, the mesh is too coarse.
- **Validation:** do we solve the right equations? Compare with a measurement.

## What it gives to fault diagnosis

| Use | State |
|---|---|
| show how ice, erosion or a dent changes lift and noise | done often |
| make data for faults that nobody wants to test | done, needs a check with real data |
| oil flow and heat in gearboxes | growing |
| neural operators that answer in milliseconds | beginning, see the [table](#tools-status) |
| CFD inside a digital twin that runs beside the machine | hardly tried in service |

Public codes: OpenFOAM, SU2 and others in the [list of codes](#code-public).
