# Heat engines

Jet engines, gas turbines, steam turbines and car engines all do the same: press, heat, expand, blow out. A worn engine still turns, but it needs more heat for the same power. That is why temperature is the first health number of an aircraft engine.

[lab:eng kind=brayton]

## The gas turbine cycle

| Step | What happens | Formula |
|---|---|---|
| 1 → 2 | the compressor presses the air | $T_{2s}=T_1\,\pi^{(\kappa-1)/\kappa}$ |
| 2 → 3 | fuel burns at nearly constant pressure | $q=c_p(T_3-T_2)$ |
| 3 → 4 | the turbine takes work out | $T_{4s}=T_3\,\pi^{-(\kappa-1)/\kappa}$ |
| 4 → 1 | hot gas leaves | lost, or used for steam |

Real machines lose a part in each step:

$$ \eta_c=\frac{T_{2s}-T_1}{T_2-T_1},\qquad \eta_t=\frac{T_3-T_4}{T_3-T_{4s}} $$

> **Solved example.** Pressure ratio 20, inlet 288 K, compressor efficiency 0.87, $\kappa=1.4$. $T_{2s}=288\cdot20^{0.2857}=678$ K. $T_2=288+(678-288)/0.87=736$ K. A dirty compressor with 0.80 gives $288+390/0.80=775$ K: 39 K hotter air, and more work for the same pressure.

## Reading the health of an engine

| Sign | Points to |
|---|---|
| exhaust temperature rises slowly over months | dirt, wear, larger tip gaps |
| exhaust temperature jumps | damaged blade, stuck valve, broken sensor |
| one probe differs from its neighbours | blocked fuel nozzle, or the probe itself |
| fuel flow up, speeds unchanged | turbine or compressor efficiency |
| temperature falls after a compressor wash | it was only dirt |

The margin to the allowed temperature is called **EGT margin**. When it is used up, the engine goes to the workshop.

## Two laws in one sentence each

- **First law:** energy is not lost. Heat in = work out + heat out.
- **Second law:** not all heat can become work. The best possible share is $1-T_{cold}/T_{hot}$.

Public data for practice: C-MAPSS in the [catalogue](#datasets-catalogue), and [engines with many sensors](#prognosis-engines).
